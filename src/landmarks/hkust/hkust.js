/* HKUST (Red Bird Sundial & Seaside Campus) · Clear Water Bay (1991)
 * Architects: Simon Kwan & Associates / Percy Thomas Partnership.
 * 'Circle of Time' (Red Bird Sundial): Charles & Joan Walsh-Smith (1991).
 * Coordinates: [114.26365, 22.3374255], heading = 90° (+X South, -X North, +Z West/Piazza, -Z East/Port Shelter).
 * Elevation datum: y = 0.0 m at LG7 Sea-View Terrace / One-World-Fountain (~100 mPD);
 *                  y = 20.0 m at Entrance Piazza / Red Bird Sundial / Jockey Club Atrium G/F (~120 mPD).
 */
window.buildHKUST = function buildHKUST(detail) {
  const T = window.THREE;
  const root = new T.Group();
  const far = detail === "map";
  const hk = window.makeHKFinishes(root, detail);
  const PI = Math.PI;

  const Y_PIAZZA = 20.0;
  const SUN_X = 0.0;
  const SUN_Z = 71.0;

  let seed = 19911008;
  const rand = () => ((seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296);

  function mkGroup(name, parent = root) {
    const g = new T.Group();
    g.name = name;
    parent.add(g);
    return g;
  }

  // Clickable architectural groups
  const gSundial = mkGroup("hkust_sundial_and_podium");
  const gEntrance = mkGroup("hkust_entrance_arc");
  const gAtrium = mkGroup("hkust_atrium_and_skylight");
  const gEastPortal = mkGroup("hkust_east_portal_mushroom");
  const gLibrary = mkGroup("hkust_library_wing");
  const gCanopy = mkGroup("hkust_canopy_and_walkway");
  const gSports = mkGroup("hkust_sports_hall");
  const gWings = mkGroup("hkust_academic_wings");
  const gGate = mkGroup("hkust_entry_sign_and_flags");

  // Non-clickable scenery groups (matching landmark.json scenery)
  const gTerrain = mkGroup("hkust_hillside_terrain");
  const gPaving = mkGroup("hkust_piazza_paving");
  const gPlanting = mkGroup("hkust_planting");
  const gContext = mkGroup("hkust_roads_and_context");
  const gWater = mkGroup("hkust_fountain_and_water");

  // Shared instancing helper for lean draw calls across map & close tiers
  const unitBox = new T.BoxGeometry(1, 1, 1);
  const unitCyl = new T.CylinderGeometry(1, 1, 1, 16);
  const unitCyl8 = new T.CylinderGeometry(1, 1, 1, 8);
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

  function addBox(parent, mat, x, y, z, w, h, d, ry = 0) {
    pushInst(parent, unitBox, mat, x, y, z, w, h, d, 0, ry, 0);
  }

  function addCyl(parent, mat, x, y, z, r, h, rx = 0, rz = 0, hiRes = true) {
    pushInst(parent, hiRes && !far ? unitCyl : unitCyl8, mat, x, y, z, r, h, r, rx, 0, rz);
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

  function mkTileTex(base, grout, px, py, dots) {
    const tex = hk.canvas(256, 256, (c, w, h) => {
      c.fillStyle = base;
      c.fillRect(0, 0, w, h);
      for (let y = 0; y < h; y += py) {
        for (let x = 0; x < w; x += px) {
          const v = (rand() - 0.5) * 9;
          c.fillStyle = v > 0 ? `rgba(255,255,255,${(v / 92).toFixed(3)})` : `rgba(58,68,78,${(-v / 105).toFixed(3)})`;
          c.fillRect(x + 1, y + 1, px - 1, py - 1);
        }
      }
      c.strokeStyle = grout;
      c.lineWidth = 1;
      for (let y = 0; y <= h; y += py) {
        c.beginPath(); c.moveTo(0, y + 0.5); c.lineTo(w, y + 0.5); c.stroke();
      }
      for (let x = 0; x <= w; x += px) {
        c.beginPath(); c.moveTo(x + 0.5, 0); c.lineTo(x + 0.5, h); c.stroke();
      }
      if (dots) {
        for (let i = 0; i < dots; i++) {
          c.fillStyle = i % 2 ? "rgba(255,255,255,0.06)" : "rgba(50,60,70,0.05)";
          c.fillRect(rand() * w, rand() * h, 1.5, 1.5);
        }
      }
    });
    tex.wrapS = tex.wrapT = T.RepeatWrapping;
    return tex;
  }

  const tileMap = far ? null : mkTileTex("#dde0e4", "rgba(122,130,138,0.38)", 16, 16, 1800);
  if (tileMap) tileMap.repeat.set(3, 3);
  const podiumMap = far ? null : mkTileTex("#d0d4d8", "rgba(98,105,112,0.44)", 16, 8, 1600);
  if (podiumMap) podiumMap.repeat.set(4, 4);

  const mat = (color, roughness = 0.78, extra = {}) => new T.MeshStandardMaterial({color, roughness, ...extra});
  const mTile = mat("#e0e3e6", 0.72, tileMap ? {map: tileMap} : {});
  const mTileLight = mat("#eaedf0", 0.68);
  const mTileWarm = mat("#d3d7db", 0.78, podiumMap ? {map: podiumMap} : {});
  const mConcrete = mat("#a4aaaf", 0.88);
  const mRetaining = mat("#7b8186", 0.92);
  const mRoad = mat("#8a9096", 0.90);
  const mRoof = mat("#c5cacf", 0.84);
  const mDarkRecess = mat("#1c242b", 0.88);
  const mLouver = mat("#4e5862", 0.64, {metalness: 0.25});
  const mMullion = mat("#2c3842", 0.48, {metalness: 0.38});
  const mWindowBlue = mat("#1d3242", 0.42, {metalness: 0.22});
  const mGlassSky = mat("#3b6e94", 0.22, {metalness: 0.20, transparent: true, opacity: 0.56, side: T.DoubleSide});
  // Clean coastal sky-blue curtain glass with gentle reflection (zero Central Hong Kong skyscraper artifacts!)
  const mGlassCurtain = mat("#5886a6", 0.22, {metalness: 0.24});
  const mGlassDark = mat("#16232e", 0.26, {metalness: 0.24});
  const mGlassInterior = mat("#182734", 0.36, {metalness: 0.14});
  const mRedBird = mat("#d82218", 0.22, {metalness: 0.30});
  const mCrimson = mat("#b41e22", 0.48, {metalness: 0.14});
  const mJadeGreen = mat("#20785a", 0.44, {metalness: 0.26});
  const mAtriumBlue = mat("#2a5784", 0.44, {metalness: 0.34});
  const mBannerBlue = mat("#1a4c8c", 0.54);
  const mSteel = mat("#ccd4da", 0.26, {metalness: 0.80});
  const mGranite = mat("#322d2a", 0.52, {metalness: 0.14});
  const mSlateWater = mat("#2a3e48", 0.14, {metalness: 0.32});
  const mPoolWater = mat("#3f7476", 0.12, {metalness: 0.28, transparent: true, opacity: 0.86});
  const mYellowRail = mat("#c8ba3a", 0.56);
  const mLawn = mat("#587840", 0.94);
  const mHillside = mat("#426234", 0.96);
  const mShrub = mat("#33572a", 0.92);
  const mFoliageA = mat("#355a2d", 0.94);
  const mFoliageB = mat("#486d38", 0.94);
  const mFoliageC = mat("#2c4c26", 0.94);
  const mTrunk = mat("#6b5d4e", 0.94);

  // Subtle coastal reflection on curtain glass (0.18) so Clearwater Bay Library reflects sky rather than skyscrapers!
  hk.glass("hkust_curtain", mGlassCurtain, 0.18, 36, 3.2);
  hk.glass("hkust_windows", mGlassDark, 0.20, 24, 3.4);
  hk.glass("hkust_skylight", mGlassSky, 0.65, 42, 2.8);
  hk.satin(mRedBird, 0.55);
  hk.satin(mSteel, 0.65);
  hk.satin(mAtriumBlue, 0.38);
  hk.satin(mJadeGreen, 0.35);
  hk.masonry(mTileLight, 2.4, 2.4, 1);

  function extrudeFootprint(parent, matUse, ptsXZ, y0, y1, bevel = false) {
    if (ptsXZ.length < 3) return null;
    const shape = new T.Shape();
    shape.moveTo(ptsXZ[0][0], -ptsXZ[0][1]);
    for (let i = 1; i < ptsXZ.length; i++) shape.lineTo(ptsXZ[i][0], -ptsXZ[i][1]);
    shape.closePath();
    const geo = new T.ExtrudeGeometry(shape, {depth: y1 - y0, bevelEnabled: bevel, bevelThickness: 0.08, bevelSize: 0.08, bevelSegments: 1});
    geo.rotateX(-PI / 2);
    const mesh = new T.Mesh(geo, matUse);
    mesh.position.y = y0;
    parent.add(mesh);
    return mesh;
  }

  function addArcVolume(parent, matUse, cx, cz, rIn, rOut, a0, a1, y0, y1, segs = 28) {
    const shape = new T.Shape();
    for (let i = 0; i <= segs; i++) {
      const a = a0 + (a1 - a0) * (i / segs);
      const px = cx + rOut * Math.sin(a);
      const pz = cz - rOut * Math.cos(a);
      if (i === 0) shape.moveTo(px, -pz); else shape.lineTo(px, -pz);
    }
    for (let i = segs; i >= 0; i--) {
      const a = a0 + (a1 - a0) * (i / segs);
      const px = cx + rIn * Math.sin(a);
      const pz = cz - rIn * Math.cos(a);
      shape.lineTo(px, -pz);
    }
    shape.closePath();
    const geo = new T.ExtrudeGeometry(shape, {depth: y1 - y0, bevelEnabled: false});
    geo.rotateX(-PI / 2);
    const mesh = new T.Mesh(geo, matUse);
    mesh.position.y = y0;
    parent.add(mesh);
    return mesh;
  }

  // Organic multi-lobe botanical tree helper
  const lobeGeo = new T.IcosahedronGeometry(1, far ? 0 : 1);
  function addOrganicTree(x, y, z, r, matMain) {
    const hTrunk = r * 0.82;
    addCyl(gPlanting, mTrunk, x, y + hTrunk * 0.5, z, r * 0.10, hTrunk, 0, 0, false);
    const lobes = far ? 2 : 4;
    for (let i = 0; i < lobes; i++) {
      const a = i * 2.1 + x * 0.13 + z * 0.09;
      const ox = i === 0 ? 0 : Math.cos(a) * r * 0.42;
      const oz = i === 0 ? 0 : Math.sin(a) * r * 0.42;
      const oy = hTrunk + r * (i === 0 ? 0.56 : 0.34 + (i % 2) * 0.18);
      const sr = r * (i === 0 ? 0.78 : 0.54 + (i % 2) * 0.10);
      const mUse = i === 0 ? matMain : (i % 2 ? mFoliageB : mFoliageC);
      pushInst(gPlanting, lobeGeo, mUse, x + ox, y + oy, z + oz, sr * 1.12, sr * 0.72, sr * 1.05, 0, a, 0);
    }
  }

  // Terrain height function shared by hillside mesh & woodland tree placement so ZERO tree ever floats!
  const xMinT = -140, xMaxT = 228, zMinT = -124, zMaxT = 116;
  function terrainHeight(x, z) {
    let y = 0;
    if (z >= 93) {
      const t = Math.min(1, (z - 93) / 18);
      y = 19.6 + 8.5 * (t * t * (3 - 2 * t));
    } else if (z >= 14) {
      y = 19.25;
    } else if (z >= -52) {
      const t = (14 - z) / 66;
      y = 19.25 * (1 - t * t * (3 - 2 * t));
    } else {
      y = 0.0;
    }
    if (z < -42 && x < 24) {
      const t = Math.min(1, (-42 - z) / 14);
      y *= (1 - t);
    }
    const edgeN = Math.min(1, Math.max(0, (x - xMinT) / 22));
    const edgeS = Math.min(1, Math.max(0, (xMaxT - x) / 22));
    const edgeW = Math.min(1, Math.max(0, (zMaxT - z) / 16));
    const skirt = Math.min(edgeN, edgeS, edgeW);
    if (skirt < 1) y *= skirt * skirt * (3 - 2 * skirt);
    return Math.max(0, y);
  }

  // =========================================================================
  // 1. CLEAR WATER BAY TERRACED HILLSIDE TERRAIN
  // =========================================================================
  (function buildTerrain() {
    const cols = far ? 20 : 38;
    const rows = far ? 24 : 44;
    const geo = new T.PlaneGeometry(xMaxT - xMinT, zMaxT - zMinT, cols, rows);
    geo.rotateX(-PI / 2);
    const pos = geo.attributes.position;
    const cx = 0.5 * (xMinT + xMaxT);
    const cz = 0.5 * (zMinT + zMaxT);

    for (let i = 0; i < pos.count; i++) {
      const wx = pos.getX(i) + cx;
      const wz = pos.getZ(i) + cz;
      pos.setXYZ(i, wx, terrainHeight(wx, wz), wz);
    }
    geo.computeVertexNormals();
    gTerrain.add(new T.Mesh(geo, mHillside));

    // LG7 Sea-View Lawn & Terrace around One-World-Fountain (y = 0.0..0.16 m)
    const lawnPts = [[-130, -116], [84, -116], [84, -48], [-130, -48]];
    extrudeFootprint(gPaving, mLawn, lawnPts, 0.0, 0.16);

    // SOLID Entrance Piazza stone deck at exact Y_PIAZZA = 20.0 m
    addArcVolume(gPaving, mTileWarm, SUN_X, SUN_Z, 0.1, 51.5, -PI * 0.56, PI * 0.58, Y_PIAZZA - 0.85, Y_PIAZZA, far ? 22 : 44);
    // West semicircular driveway, drop-off loop & North-West entry plaza
    addBox(gPaving, mRoad, -6, Y_PIAZZA - 0.48, 74, 128, 0.86, 38);
    addBox(gTerrain, mRetaining, -6, Y_PIAZZA * 0.5 - 0.5, 74, 124, Y_PIAZZA - 0.8, 34);

    // West Hillside Concrete Retaining Wall with signature geometric TRIANGULAR openings (File:HKUST 廣場 2022-11-05.jpg)
    addBox(gContext, mRetaining, 3, Y_PIAZZA + 3.4, 93.8, 82, 6.8, 2.0);
    addBox(gContext, mConcrete, 3, Y_PIAZZA + 7.0, 93.5, 84, 0.55, 2.6);
    if (!far) {
      for (let tx = -32; tx <= 38; tx += 8.8) {
        const triShape = new T.Shape();
        triShape.moveTo(-2.2, 0);
        triShape.lineTo(2.2, 0);
        triShape.lineTo(0, 4.0);
        triShape.closePath();
        const tMesh = new T.Mesh(new T.ShapeGeometry(triShape), mDarkRecess);
        tMesh.position.set(tx, Y_PIAZZA + 0.8, 92.72);
        tMesh.rotation.y = PI;
        gContext.add(tMesh);
      }
    }
  })();

  // =========================================================================
  // 2. RED BIRD SUNDIAL ('CIRCLE OF TIME') & CONCENTRIC STEPPED PODIUM
  // =========================================================================
  (function buildSundialPodium() {
    const tiers = [
      [11.4, 0.0, 0.24],
      [9.6, 0.24, 0.48],
      [7.9, 0.48, 0.72],
      [6.3, 0.72, 0.96],
      [4.7, 0.96, 1.24],
    ];
    for (const [r, y0, y1] of tiers) {
      const m = new T.Mesh(new T.CylinderGeometry(r, r + 0.06, y1 - y0, far ? 20 : 48), mTileWarm);
      m.position.set(SUN_X, Y_PIAZZA + 0.5 * (y0 + y1), SUN_Z);
      gSundial.add(m);
    }
    const rim = new T.Mesh(new T.TorusGeometry(3.72, 0.20, 8, far ? 20 : 44), mTileLight);
    rim.rotation.x = PI / 2;
    rim.position.set(SUN_X, Y_PIAZZA + 1.38, SUN_Z);
    gSundial.add(rim);
    const basinFloor = new T.Mesh(new T.CylinderGeometry(3.62, 3.62, 0.08, far ? 16 : 36), mSlateWater);
    basinFloor.position.set(SUN_X, Y_PIAZZA + 1.26, SUN_Z);
    gWater.add(basinFloor);
    const pool = new T.Mesh(new T.CylinderGeometry(3.60, 3.60, 0.06, far ? 16 : 36), mPoolWater);
    pool.position.set(SUN_X, Y_PIAZZA + 1.44, SUN_Z);
    gWater.add(pool);
    const plinth = new T.Mesh(new T.CylinderGeometry(1.16, 1.24, 0.46, far ? 14 : 28), mTileWarm);
    plinth.position.set(SUN_X, Y_PIAZZA + 1.50, SUN_Z);
    gSundial.add(plinth);

    if (far) {
      const flame = new T.Shape();
      flame.moveTo(2.3, 2.9);
      flame.quadraticCurveTo(1.5, 0.0, 0.0, 0.0);
      flame.quadraticCurveTo(-2.1, 0.8, -1.9, 3.6);
      flame.quadraticCurveTo(-1.2, 6.2, -1.75, 8.5);
      flame.quadraticCurveTo(-0.9, 5.4, -0.7, 2.6);
      flame.quadraticCurveTo(0.2, 1.1, 2.3, 2.9);
      const fg = new T.ExtrudeGeometry(flame, {depth: 0.38, bevelEnabled: false});
      fg.translate(0, 0, -0.19);
      const fm = new T.Mesh(fg, mRedBird);
      fm.position.set(SUN_X, Y_PIAZZA + 1.72, SUN_Z);
      gSundial.add(fm);

      const wing = new T.Shape();
      wing.moveTo(-2.4, 4.1);
      wing.quadraticCurveTo(-1.3, 0.2, 0.0, 0.2);
      wing.quadraticCurveTo(1.3, 0.2, 2.4, 4.1);
      wing.quadraticCurveTo(1.1, 1.7, 0.0, 1.7);
      wing.quadraticCurveTo(-1.1, 1.7, -2.4, 4.1);
      const wg = new T.ExtrudeGeometry(wing, {depth: 0.44, bevelEnabled: false});
      wg.translate(0, 0, -0.22);
      wg.rotateY(PI / 2);
      const wm = new T.Mesh(wg, mRedBird);
      wm.position.set(SUN_X, Y_PIAZZA + 1.72, SUN_Z);
      gSundial.add(wm);
    }
  })();

  // =========================================================================
  // 3. SEMICIRCULAR CURVED ENTRANCE WING (R_in=48.3 m, R_out=64.5 m, y=20..44.5 m)
  // =========================================================================
  (function buildEntranceArc() {
    const R_IN = 48.3;
    const R_OUT = 64.5;
    const aPortal = 0.188;
    const aNorth = -PI * 0.505;
    const aSouth = PI * 0.545;

    addArcVolume(gEntrance, mTile, SUN_X, SUN_Z, R_IN + 3.4, R_OUT, aNorth, -aPortal, Y_PIAZZA, Y_PIAZZA + 8.6, far ? 12 : 24);
    addArcVolume(gEntrance, mTile, SUN_X, SUN_Z, R_IN + 3.4, R_OUT, aPortal, aSouth, Y_PIAZZA, Y_PIAZZA + 8.6, far ? 12 : 24);
    addArcVolume(gEntrance, mTileWarm, SUN_X, SUN_Z, R_IN + 4.0, R_OUT, aNorth, aSouth, 8.0, Y_PIAZZA, far ? 14 : 26);

    addArcVolume(gEntrance, mTile, SUN_X, SUN_Z, R_IN, R_OUT, aNorth, aSouth, Y_PIAZZA + 8.6, Y_PIAZZA + 20.8, far ? 22 : 44);
    addArcVolume(gEntrance, mGlassDark, SUN_X, SUN_Z, R_IN - 0.18, R_IN + 0.35, aNorth + 0.012, aSouth - 0.012, Y_PIAZZA + 18.6, Y_PIAZZA + 20.3, far ? 22 : 44);

    addArcVolume(gEntrance, mTileLight, SUN_X, SUN_Z, R_IN + 0.2, R_OUT - 0.5, aNorth, aSouth, Y_PIAZZA + 20.8, Y_PIAZZA + 24.6, far ? 22 : 44);
    addArcVolume(gEntrance, mRoof, SUN_X, SUN_Z, R_IN + 1.2, R_OUT - 1.2, aNorth + 0.02, aSouth - 0.02, Y_PIAZZA + 24.2, Y_PIAZZA + 24.7, far ? 18 : 32);

    // Monumental 4 piers framing the 3 tall double-height Central Entrance Portal bays
    for (const ax of [-0.185, -0.068, 0.068, 0.185]) {
      const px = SUN_X + (R_IN + 1.8) * Math.sin(ax);
      const pz = SUN_Z - (R_IN + 1.8) * Math.cos(ax);
      addBox(gEntrance, mTileLight, px, Y_PIAZZA + 4.3, pz, 1.9, 8.6, 3.6, -ax);
    }

    // North & South square-ended wing caps
    addBox(gEntrance, mTile, -57.5, Y_PIAZZA + 12.2, 68.2, 16.0, 24.4, 5.2);
    addBox(gEntrance, mBannerBlue, -50.1, Y_PIAZZA + 8.2, 70.75, 3.2, 11.8, 0.45);
    addBox(gEntrance, mTile, 54.0, Y_PIAZZA + 11.6, 75.5, 22.0, 23.2, 16.0, 0.14);

    // Colonnade columns along North & South Piazza ground-floor arcade
    const colSteps = far ? 10 : 18;
    for (let i = 0; i <= colSteps; i++) {
      const a = aNorth + (aSouth - aNorth) * (i / colSteps);
      if (Math.abs(a) < aPortal + 0.04) continue;
      const px = SUN_X + (R_IN + 0.65) * Math.sin(a);
      const pz = SUN_Z - (R_IN + 0.65) * Math.cos(a);
      addBox(gEntrance, mTileLight, px, Y_PIAZZA + 4.3, pz, 1.15, 8.6, 1.15, -a);
    }

    if (far) {
      addArcVolume(gEntrance, mGlassDark, SUN_X, SUN_Z, R_IN - 0.14, R_IN + 0.1, aNorth + 0.04, aSouth - 0.04, Y_PIAZZA + 10.0, Y_PIAZZA + 12.4, 18);
      addArcVolume(gEntrance, mGlassDark, SUN_X, SUN_Z, R_IN - 0.14, R_IN + 0.1, aNorth + 0.04, aSouth - 0.04, Y_PIAZZA + 14.0, Y_PIAZZA + 16.4, 18);
    }
  })();

  // =========================================================================
  // 4. HONG KONG JOCKEY CLUB ATRIUM & BARREL-VAULT GLASS SKYLIGHT
  // =========================================================================
  (function buildAtrium() {
    const ATR_X = -0.5;
    const ATR_Z = -19.3;
    const ATR_Y = Y_PIAZZA;

    addBox(gAtrium, mTileWarm, ATR_X, ATR_Y - 0.5, ATR_Z + 12.5, 44.0, 1.0, 18.0);
    addBox(gAtrium, mTileWarm, ATR_X, ATR_Y - 0.5, ATR_Z - 14.5, 44.0, 1.0, 8.0);
    addBox(gAtrium, mTileWarm, ATR_X - 15.0, ATR_Y - 0.5, ATR_Z - 3.5, 16.0, 1.0, 16.0);
    addBox(gAtrium, mTileWarm, ATR_X + 15.0, ATR_Y - 0.5, ATR_Z - 3.5, 16.0, 1.0, 16.0);
    addBox(gAtrium, mConcrete, ATR_X, ATR_Y - 6.0, ATR_Z - 3.5, 20.0, 0.8, 16.0);
    addBox(gAtrium, mTile, ATR_X - 21.0, 10.0, ATR_Z, 12.0, 20.0, 38.0);
    addBox(gAtrium, mTile, ATR_X + 21.0, 10.0, ATR_Z, 12.0, 20.0, 38.0);

    addBox(gAtrium, mTile, ATR_X - 21.5, ATR_Y + 17.7, ATR_Z + 3.0, 11.0, 18.2, 42.0);
    addBox(gAtrium, mTile, ATR_X + 21.5, ATR_Y + 17.7, ATR_Z + 3.0, 11.0, 18.2, 42.0);
    addBox(gAtrium, mTile, ATR_X, ATR_Y + 17.7, 3.5, 34.0, 18.2, 12.0);
    addBox(gAtrium, mRoof, ATR_X - 21.5, ATR_Y + 26.9, ATR_Z + 3.0, 10.2, 0.4, 41.0);
    addBox(gAtrium, mRoof, ATR_X + 21.5, ATR_Y + 26.9, ATR_Z + 3.0, 10.2, 0.4, 41.0);

    for (const px of [-15.8, -6.2, 5.2, 14.8]) {
      addCyl(gAtrium, mTileLight, px, ATR_Y + 4.3, -34.2, 0.88, 8.6);
      addCyl(gAtrium, mTileLight, px, ATR_Y + 4.3, -2.5, 0.88, 8.6);
    }
    for (const pz of [-26.0, -18.5, -11.0]) {
      addCyl(gAtrium, mTileLight, -15.8, ATR_Y + 4.3, pz, 0.85, 8.6);
      addCyl(gAtrium, mTileLight, 14.8, ATR_Y + 4.3, pz, 0.85, 8.6);
    }

    const fY = ATR_Y + 26.2;
    addBox(gAtrium, mCrimson, ATR_X - 16.0, fY, ATR_Z, 1.3, 2.1, 34.6);
    addBox(gAtrium, mCrimson, ATR_X + 16.0, fY, ATR_Z, 1.3, 2.1, 34.6);
    addBox(gAtrium, mCrimson, ATR_X, fY, ATR_Z - 16.8, 33.4, 2.1, 1.3);
    addBox(gAtrium, mCrimson, ATR_X, fY, ATR_Z + 16.8, 33.4, 2.1, 1.3);

    const spanX = 31.6, lenZ = 33.4, rise = 7.2;
    const rArch = (0.25 * spanX * spanX + rise * rise) / (2 * rise);
    const halfAng = Math.asin((0.5 * spanX) / rArch);
    const vaultGeo = new T.CylinderGeometry(rArch, rArch, lenZ, far ? 16 : 32, 1, true, -halfAng, halfAng * 2);
    vaultGeo.rotateX(PI / 2);
    const vaultMesh = new T.Mesh(vaultGeo, mGlassSky);
    vaultMesh.position.set(ATR_X, ATR_Y + 26.8 + rise - rArch, ATR_Z);
    gAtrium.add(vaultMesh);

    const gableShape = new T.Shape();
    const gSegs = far ? 12 : 24;
    for (let i = 0; i <= gSegs; i++) {
      const a = -halfAng + (2 * halfAng) * (i / gSegs);
      const gx = rArch * Math.sin(a);
      const gy = (rise - rArch) + rArch * Math.cos(a);
      if (i === 0) gableShape.moveTo(gx, gy); else gableShape.lineTo(gx, gy);
    }
    gableShape.closePath();
    const gableGeo = new T.ShapeGeometry(gableShape);
    for (const gz of [ATR_Z - lenZ * 0.5, ATR_Z + lenZ * 0.5]) {
      const gm = new T.Mesh(gableGeo, mGlassSky);
      gm.position.set(ATR_X, ATR_Y + 26.8, gz);
      gAtrium.add(gm);
    }

    if (far) {
      for (let i = 0; i <= 6; i++) {
        const rz = ATR_Z - lenZ * 0.5 + lenZ * (i / 6);
        const ribGeo = new T.TorusGeometry(rArch + 0.08, 0.16, 4, 16, halfAng * 2);
        ribGeo.rotateZ(PI * 0.5 - halfAng);
        const rm = new T.Mesh(ribGeo, mAtriumBlue);
        rm.position.set(ATR_X, ATR_Y + 26.8 + rise - rArch, rz);
        gAtrium.add(rm);
      }
    }
  })();

  // =========================================================================
  // 5. MONUMENTAL EAST SEA-VIEW PORTAL TOWER ('THE MUSHROOM', y = 0..55.5 m)
  // =========================================================================
  (function buildEastPortal() {
    const CX = -0.5, Z_WEST = -36.0, Z_EAST = -56.0, DEPTH = 20.0, ZM = 0.5 * (Z_WEST + Z_EAST);

    addBox(gEastPortal, mTile, -17.0, 27.75, ZM, 13.0, 55.5, DEPTH);
    addBox(gEastPortal, mTile, 16.0, 27.75, ZM, 13.0, 55.5, DEPTH);
    addBox(gEastPortal, mTileWarm, CX, 10.0, ZM + 1.5, 20.4, 20.0, DEPTH - 3.0);

    // GENUINE OPEN SEMICIRCULAR SEA-VIEW ARCHWAY ('THE MUSHROOM' ARCH, y = 20.0..27.6 m)
    const archWall = new T.Shape();
    archWall.moveTo(-10.2, 0);
    archWall.lineTo(-10.2, 9.2);
    archWall.lineTo(10.2, 9.2);
    archWall.lineTo(10.2, 0);
    archWall.lineTo(6.4, 0);
    archWall.absarc(0, 0.2, 6.4, 0, PI, false);
    archWall.lineTo(-10.2, 0);
    const awMesh = new T.Mesh(new T.ExtrudeGeometry(archWall, {depth: DEPTH, bevelEnabled: false}), mTile);
    awMesh.position.set(CX, Y_PIAZZA, Z_EAST);
    gEastPortal.add(awMesh);

    addBox(gEastPortal, mTile, CX, 38.2, -39.5, 20.4, 18.0, 7.0);
    addBox(gEastPortal, mTileLight, CX, 49.35, -45.2, 20.4, 12.3, 14.5);
    addBox(gEastPortal, mTileLight, CX, 55.15, ZM, 46.4, 0.7, DEPTH + 0.4);

    const bigWin = new T.Mesh(new T.CylinderGeometry(13.4, 13.4, 13.6, far ? 12 : 24, 1, true, PI - 0.56, 1.12), mGlassCurtain);
    bigWin.position.set(CX, 35.6, -42.5);
    gEastPortal.add(bigWin);

    const eyeWin = new T.Mesh(new T.CylinderGeometry(15.6, 15.6, 6.4, far ? 10 : 20, 1, true, PI - 0.52, 1.04), mGlassDark);
    eyeWin.position.set(CX, 46.8, -42.5);
    gEastPortal.add(eyeWin);

    addBox(gEastPortal, mTile, -29.2, 23.5, -45.5, 11.5, 47.0, 16.0);

    if (far) {
      const mush = new T.Mesh(new T.CylinderGeometry(11.4, 10.6, 1.6, 16, 1, false, PI * 0.5, PI), mTileLight);
      mush.position.set(CX, Y_PIAZZA - 0.6, -51.4);
      gEastPortal.add(mush);
    }
  })();

  // =========================================================================
  // 6. SWEEPING CURVED LEE SHAU KEE LIBRARY (File:HKUSTlibraryfront.JPG)
  // =========================================================================
  (function buildLibrary() {
    const LX = -67.0, LZ = -22.0, R_LIB = 39.0;
    const segs = far ? 14 : 32;

    function libSector(matUse, rIn, rOut, a0, a1, y0, y1) {
      const s = new T.Shape();
      for (let i = 0; i <= segs; i++) {
        const a = a0 + (a1 - a0) * (i / segs);
        const px = LX + rOut * Math.sin(a);
        const pz = LZ - rOut * Math.cos(a);
        if (i === 0) s.moveTo(px, -pz); else s.lineTo(px, -pz);
      }
      for (let i = segs; i >= 0; i--) {
        const a = a0 + (a1 - a0) * (i / segs);
        const px = LX + rIn * Math.sin(a);
        const pz = LZ - rIn * Math.cos(a);
        s.lineTo(px, -pz);
      }
      s.closePath();
      const geo = new T.ExtrudeGeometry(s, {depth: y1 - y0, bevelEnabled: false});
      geo.rotateX(-PI / 2);
      const m = new T.Mesh(geo, matUse);
      m.position.y = y0;
      gLibrary.add(m);
    }

    libSector(mTile, 2.0, R_LIB + 1.2, -1.48, 1.02, 0.0, 10.5);
    libSector(mTile, 2.0, R_LIB - 1.2, -1.48, 0.96, 10.5, 38.0);

    const curMesh = new T.Mesh(new T.CylinderGeometry(R_LIB - 0.85, R_LIB - 0.85, 21.4, far ? 14 : 28, 1, true, PI - 0.72, 1.48), mGlassCurtain);
    curMesh.position.set(LX, 21.9, LZ);
    gLibrary.add(curMesh);

    // Projecting Lower Glazed Corner Cube built cleanly in a rotated local group (close/details.js adds flush mullions!)
    const cubeGrp = new T.Group();
    cubeGrp.position.set(-68.5, 11.2, -62.2);
    cubeGrp.rotation.y = -0.14;
    const cubeGlass = new T.Mesh(new T.BoxGeometry(11.4, 16.0, 8.2), mGlassCurtain);
    cubeGrp.add(cubeGlass);
    const cubeCap = new T.Mesh(new T.BoxGeometry(11.9, 0.82, 8.6), mTileLight);
    cubeCap.position.y = 8.35;
    cubeGrp.add(cubeCap);
    gLibrary.add(cubeGrp);
    gLibrary.userData.cubeGrp = cubeGrp;

    // Iconic Crimson-Red Cylindrical Corner Pier beneath glazed cube (fountain-1.jpg!)
    addCyl(gLibrary, mCrimson, -73.0, 5.2, -63.5, 0.78, 10.4);

    libSector(mRoof, 4.0, R_LIB - 2.2, -1.42, 0.90, 38.0, 38.6);
    addBox(gLibrary, mTile, -122.0, 14.5, -37.0, 38.0, 29.0, 28.0);
    addBox(gLibrary, mRoof, -122.0, 29.2, -37.0, 36.5, 0.5, 26.5);
    addBox(gLibrary, mTile, -52.0, 29.0, -10.0, 44.0, 16.0, 22.0);
  })();

  // =========================================================================
  // 7. S H HO SPORTS HALL (OSM way/1561053186: 5 parallel vaulted roof ridges + wall articulation)
  // =========================================================================
  (function buildSportsHall() {
    addBox(gSports, mTile, -102.5, 24.5, 31.0, 49.0, 21.0, 40.0);
    addBox(gSports, mConcrete, -102.5, 7.0, 31.0, 49.0, 14.0, 40.0);
    for (let i = 0; i < 5; i++) {
      const rx = -121.0 + i * 9.2;
      addBox(gSports, mTileLight, rx, 36.4, 31.0, 7.2, 2.8, 37.5);
      addBox(gSports, mGlassSky, rx + 3.6, 36.3, 31.0, 0.4, 2.4, 36.0);
    }
    // North multi-storey car park terrace wing (OSM way/315704907) with open parking deck louver strips
    addBox(gSports, mTileWarm, -108.0, 22.0, 56.0, 42.0, 14.0, 14.0);
    for (const ly of [18.2, 21.6, 25.0]) {
      addBox(gSports, mLouver, -108.0, ly, 63.06, 36.0, 1.35, 0.20);
      addBox(gSports, mLouver, -86.94, ly, 56.0, 0.20, 1.35, 10.5);
    }
    // Crisp high clerestory windows & pilasters on S H Ho Sports Hall West & South walls (no blank white box!)
    for (let sx = -122; sx <= -84; sx += 9.5) {
      addBox(gSports, mTileLight, sx, 24.5, 51.12, 1.1, 21.0, 0.36);
      addBox(gSports, mGlassDark, sx + 4.75, 31.5, 51.08, 6.2, 2.3, 0.20);
    }
    addBox(gSports, mGlassDark, -102.5, 31.5, 10.92, 42.0, 2.2, 0.20);
    addBox(gSports, mLouver, -77.92, 26.0, 31.0, 0.20, 2.4, 32.0);
  })();

  // =========================================================================
  // 8. JADE-GREEN PIAZZA CANOPY, OPEN WARREN-TRUSS BRIDGE & CONNECTED CURVED WALKWAY
  //    Zero floating mid-air ends & zero tree clipping!
  // =========================================================================
  (function buildCanopyAndWalkway() {
    const cx = 30.1, cz = 65.6;
    for (const [dx, dz] of [[-4.8, -4.8], [4.8, -4.8], [-4.8, 4.8], [4.8, 4.8]]) {
      addCyl(gCanopy, mTileLight, cx + dx, Y_PIAZZA + 4.3, cz + dz, 0.46, 8.6);
    }
    if (far) {
      addBox(gCanopy, mJadeGreen, cx, Y_PIAZZA + 9.0, cz, 14.2, 1.1, 14.2);
    }

    // Authentic OPEN Jade-Green Steel Warren-Truss Footbridge spanning University Rd into South Wing
    const bx = 37.5, bz0 = 72.5, bz1 = 88.8, bLen = bz1 - bz0, bMid = 0.5 * (bz0 + bz1);
    const bY = Y_PIAZZA + 6.2;
    addBox(gCanopy, mTileLight, bx, bY + 0.15, bMid, 4.2, 0.35, bLen);
    addBox(gCanopy, mTileLight, bx, bY + 3.45, bMid, 4.6, 0.38, bLen);
    for (const dx of [-2.15, 2.15]) {
      addBox(gCanopy, mJadeGreen, bx + dx, bY - 0.15, bMid, 0.22, 0.24, bLen);
      addBox(gCanopy, mJadeGreen, bx + dx, bY + 1.15, bMid, 0.22, 0.24, bLen);
      for (let z = bz0 + 1.0; z <= bz1 - 0.5; z += 3.6) {
        addBox(gCanopy, mTileLight, bx + dx * 0.92, bY + 1.8, z, 0.24, 3.1, 0.24);
      }
      for (let i = 0; i < 8; i++) {
        const zA = bz0 + (i + 0.5) * (bLen / 8);
        const tilt = i % 2 === 0 ? 0.72 : -0.72;
        pushInst(gCanopy, unitBox, mJadeGreen, bx + dx, bY + 0.50, zA, 0.16, 1.55, 0.16, tilt, 0, 0);
      }
    }
    // Bridge landing pier & covered transition tower connecting Warren Truss Bridge cleanly to the Curved Walkway!
    addBox(gCanopy, mTileWarm, bx, Y_PIAZZA + 3.1, bz1 + 1.0, 5.2, 6.2, 4.2);
    addBox(gCanopy, mTileLight, bx, Y_PIAZZA + 9.65, bz1 + 1.0, 5.4, 0.45, 4.4);

    // Connected Curved Elevated Covered Walkway:
    // Sweeps continuously from South-West Warren Bridge tower (37.5, 89.8) -> West arc (5, 105.8) ->
    // North-West hillside retaining wall abutment (-25.0, 93.0)! ZERO abrupt mid-air ends!
    const wCx = 5.0, wCz = 64.5, rWalk = 41.3;
    const aStart = Math.atan2(37.5 - wCx, -(89.8 - wCz));
    const aEnd = Math.atan2(-25.0 - wCx, -(93.0 - wCz));
    const ang0 = aStart;
    const ang1 = aEnd < 0 ? aEnd + 2 * PI : aEnd;
    const wSegs = far ? 12 : 26;
    addArcVolume(gCanopy, mTileLight, wCx, wCz, rWalk - 1.8, rWalk + 1.8, ang0, ang1, Y_PIAZZA + 6.1, Y_PIAZZA + 6.65, wSegs);
    addArcVolume(gCanopy, mTileLight, wCx, wCz, rWalk - 2.0, rWalk + 2.0, ang0, ang1, Y_PIAZZA + 9.4, Y_PIAZZA + 9.85, wSegs);
    addArcVolume(gCanopy, mConcrete, wCx, wCz, rWalk - 1.75, rWalk - 1.55, ang0, ang1, Y_PIAZZA + 6.65, Y_PIAZZA + 7.65, wSegs);
    addArcVolume(gCanopy, mConcrete, wCx, wCz, rWalk + 1.55, rWalk + 1.75, ang0, ang1, Y_PIAZZA + 6.65, Y_PIAZZA + 7.65, wSegs);
    for (let i = 1; i < 6; i++) {
      const a = ang0 + (ang1 - ang0) * (i / 6);
      const px = wCx + rWalk * Math.sin(a);
      const pz = wCz - rWalk * Math.cos(a);
      const gy = terrainHeight(px, pz);
      const hCol = (Y_PIAZZA + 6.15) - gy;
      addCyl(gCanopy, mTileLight, px, gy + hCol * 0.5, pz, 0.36, hCol);
      addCyl(gCanopy, mTileLight, px + 1.4 * Math.sin(a), Y_PIAZZA + 8.0, pz - 1.4 * Math.cos(a), 0.16, 2.8, 0, 0, false);
      addCyl(gCanopy, mTileLight, px - 1.4 * Math.sin(a), Y_PIAZZA + 8.0, pz + 1.4 * Math.cos(a), 0.16, 2.8, 0, 0, false);
    }
    // North-West solid concrete stairwell/retaining wall landing abutment anchoring the North end of walkway!
    addBox(gCanopy, mTileWarm, -25.0, Y_PIAZZA + 3.2, 93.2, 5.2, 6.4, 4.8);
    addBox(gCanopy, mTileLight, -25.0, Y_PIAZZA + 9.65, 93.2, 5.4, 0.45, 5.0);
  })();

  // =========================================================================
  // 9. TERRACED SOUTH ACADEMIC BUILDING WINGS, COURTYARDS 1 & 2, & LG3 BRIDGE LINK
  // =========================================================================
  (function buildAcademicWings() {
    // Chia-Wei Woo Academic Concourse spine (x = 26..218, z = 0..31, y = 10..42 m)
    addBox(gWings, mTile, 122.0, 26.0, 15.5, 192.0, 32.0, 30.5);
    addBox(gWings, mRoof, 122.0, 42.2, 15.5, 189.0, 0.4, 28.5);
    addBox(gWings, mGlassSky, 122.0, 43.2, 14.0, 178.0, 1.4, 5.5);

    // West Academic Wings facing University Road
    addBox(gWings, mTile, 111.5, 30.5, 60.5, 45.0, 23.0, 59.0);
    addBox(gWings, mTileWarm, 111.5, 14.0, 60.5, 45.0, 12.0, 59.0);
    addBox(gWings, mRoof, 111.5, 42.2, 60.5, 43.0, 0.4, 57.0);
    addBox(gWings, mTile, 180.0, 30.5, 42.0, 38.0, 23.0, 23.0);
    addBox(gWings, mRoof, 180.0, 42.2, 42.0, 36.0, 0.4, 21.0);
    addBox(gWings, mTile, 210.0, 25.0, 9.5, 22.0, 34.0, 42.0);
    addBox(gWings, mRoof, 210.0, 42.2, 9.5, 20.0, 0.4, 40.0);

    // Transverse Academic Wings framing Courtyard 1 & Courtyard 2
    addBox(gWings, mTile, 40.5, 20.5, -26.0, 29.0, 41.0, 52.0);
    addBox(gWings, mRoof, 40.5, 41.2, -26.0, 27.0, 0.4, 50.0);
    addBox(gWings, mTile, 108.6, 20.5, -26.0, 39.5, 41.0, 52.0);
    addBox(gWings, mRoof, 108.6, 41.2, -26.0, 37.5, 0.4, 50.0);
    addBox(gWings, mTile, 180.5, 20.5, -26.0, 37.0, 41.0, 52.0);
    addBox(gWings, mRoof, 180.5, 41.2, -26.0, 35.0, 0.4, 50.0);

    // East Sea-View Spine & Stepped Pavilion Fingers cascading to y = 0.0 m
    addBox(gWings, mTile, 122.0, 20.5, -44.0, 134.0, 41.0, 16.0);
    addBox(gWings, mRoof, 122.0, 41.2, -44.0, 132.0, 0.4, 14.0);
    for (const [px, h] of [[96.3, 39.0], [120.7, 39.0], [169.6, 37.0]]) {
      addBox(gWings, mTile, px, h * 0.5, -57.5, 15.2, h, 12.0);
      addBox(gWings, mRoof, px, h + 0.2, -57.5, 13.8, 0.4, 10.6);
    }

    // Iconic South Sea-View Monumental Portal Block with crisp open giant square cutout (acad-wings.jpg & campus-water.jpg!)
    // Clearly open along East-West (-Z..+Z) AND articulated with stair/ribbon fenestration on South (+X) & East (-Z) faces!
    addBox(gWings, mTileLight, 45.0, 9.0, -76.0, 24.0, 18.0, 22.0);
    addBox(gWings, mTileLight, 35.8, 27.0, -76.0, 5.6, 18.0, 22.0);
    addBox(gWings, mTileLight, 54.2, 27.0, -76.0, 5.6, 18.0, 22.0);
    addBox(gWings, mTileLight, 45.0, 39.5, -76.0, 24.0, 7.0, 22.0);
    // Dark recessed interior soffit inside the square portal opening so the cutout reads sharply from SE!
    addBox(gWings, mDarkRecess, 45.0, 35.85, -76.0, 12.8, 0.3, 21.4);

    // Landscaped Courtyard 1 & Courtyard 2 green decks at y = 16.0 m
    addBox(gPaving, mLawn, 72.0, 15.8, -18.0, 34.0, 0.6, 36.0);
    addBox(gPaving, mLawn, 145.2, 15.8, -18.0, 34.0, 0.6, 36.0);
    addBox(gTerrain, mConcrete, 72.0, 7.8, -18.0, 34.0, 15.6, 36.0);
    addBox(gTerrain, mConcrete, 145.2, 7.8, -18.0, 34.0, 15.6, 36.0);

    // East Stepped Sea-View Amphitheater Terrace
    for (let s = 0; s < 5; s++) {
      addBox(gPaving, mTileWarm, 26.0, 0.8 + s * 1.4, -92.0 + s * 3.6, 22.0, 1.4, 3.8);
    }

    // ELEVATED GLAZED BRIDGE LINK seated cleanly at LG3 level (y = 7.4 m, roof crown y = 12.2 m)!
    // Leaves 2.0 m clear vertical white masonry separation BELOW the crimson Mushroom undercroft lattice arch (y=14.2..18.4 m)!
    const Y_BL = 7.4;
    const blStart = -54.5;
    const blEnd = -114.0;
    const blMid = 0.5 * (blStart + blEnd);
    const blLen = blStart - blEnd;
    addBox(gWings, mTileLight, -0.5, Y_BL - 0.35, blMid, 5.8, 0.75, blLen);
    addBox(gWings, mTileLight, -0.5, Y_BL + 3.55, blMid, 6.2, 0.42, blLen);
    addBox(gWings, mGlassSky, -3.25, Y_BL + 1.65, blMid, 0.16, 3.3, blLen);
    addBox(gWings, mGlassSky, 2.25, Y_BL + 1.65, blMid, 0.16, 3.3, blLen);
    addBox(gWings, mGlassSky, -0.5, Y_BL + 4.35, blMid, 4.2, 1.25, blLen - 1.0);
    for (const pz of [-72, -86, -100]) {
      addBox(gWings, mTileWarm, -0.5, Y_BL * 0.5, pz, 3.2, Y_BL, 1.3);
    }
    // East Bridge Link Glazed Lookout Lift Tower (y = 0..34 m, directly on ceremonial axis — Probe 1 target!)
    addBox(gWings, mTileLight, -0.5, 17.0, -118.0, 11.5, 34.0, 9.0);
    addBox(gWings, mGlassCurtain, -0.5, 22.5, -113.4, 6.6, 10.0, 0.4);

    // Distant map window striping on Academic Wings
    for (const [wx, wy, wz, ww, wd] of [
      [111.5, 34.0, 90.1, 41.0, 0.2],
      [111.5, 28.0, 90.1, 41.0, 0.2],
      [180.0, 34.0, 53.6, 34.0, 0.2],
      [122.0, 32.0, -52.1, 128.0, 0.2],
      [122.0, 24.0, -52.1, 128.0, 0.2],
      [122.0, 16.0, -52.1, 128.0, 0.2],
    ]) {
      addBox(gWings, mWindowBlue, wx, wy, wz, ww, 2.1, wd);
    }
  })();

  // =========================================================================
  // 10. ICONIC HKUST CAMPUS ENTRY MONOLITH SIGN & THREE FLAGPOLES (File:Gate of HKUST.jpg)
  // =========================================================================
  (function buildEntryMonolith() {
    const GX = -58.0, GZ = 82.0, GY = Y_PIAZZA;
    const bed = new T.Mesh(new T.CylinderGeometry(6.4, 6.8, 0.42, far ? 12 : 24), mLawn);
    bed.scale.set(1.25, 1, 0.72);
    bed.position.set(GX, GY + 0.21, GZ);
    gPaving.add(bed);
    addBox(gGate, mGranite, GX, GY + 1.62, GZ, 6.6, 2.0, 0.48, 0.20);
    addBox(gGate, mConcrete, GX - 1.7, GY + 0.50, GZ + 0.34, 0.68, 0.62, 0.56, 0.20);
    addBox(gGate, mConcrete, GX + 1.7, GY + 0.50, GZ - 0.34, 0.68, 0.62, 0.56, 0.20);

    const poles = [
      [GX - 2.3, GZ - 1.4, 11.2, "hk"],
      [GX, GZ - 2.0, 13.5, "prc"],
      [GX + 2.3, GZ - 2.5, 11.2, "ust"],
    ];
    for (const [px, pz, ph, kind] of poles) {
      addCyl(gGate, mSteel, px, GY + ph * 0.5, pz, 0.085, ph, 0, 0, false);
      addCyl(gGate, mSteel, px, GY + ph + 0.14, pz, 0.13, 0.22, 0, 0, false);
      let fMat;
      if (far) {
        fMat = mat(kind === "ust" ? "#164382" : "#cf2024", 0.72);
      } else {
        const fTex = hk.canvas(192, 128, (c, w, h) => {
          if (kind === "ust") {
            c.fillStyle = "#164282"; c.fillRect(0, 0, w, h);
            c.strokeStyle = "#e0b848"; c.lineWidth = 6;
            c.beginPath(); c.arc(w * 0.5, h * 0.5, 28, 0, PI * 2); c.stroke();
            c.fillStyle = "#e0b848"; c.fillRect(w * 0.44, h * 0.30, w * 0.12, h * 0.40);
          } else if (kind === "prc") {
            c.fillStyle = "#d41e22"; c.fillRect(0, 0, w, h);
            c.fillStyle = "#f7d438";
            c.beginPath(); c.arc(38, 36, 13, 0, PI * 2); c.fill();
            for (const [sx, sy] of [[62, 18], [72, 30], [72, 46], [62, 58]]) {
              c.beginPath(); c.arc(sx, sy, 4.5, 0, PI * 2); c.fill();
            }
          } else {
            c.fillStyle = "#cf1f2c"; c.fillRect(0, 0, w, h);
            c.fillStyle = "#ffffff";
            for (let k = 0; k < 5; k++) {
              const a = k * 2 * PI / 5;
              c.beginPath();
              c.ellipse(w * 0.5 + Math.cos(a) * 18, h * 0.5 + Math.sin(a) * 18, 12, 6, a, 0, PI * 2);
              c.fill();
            }
          }
        });
        fMat = new T.MeshStandardMaterial({map: fTex, roughness: 0.72});
      }
      const fm = new T.Mesh(new T.BoxGeometry(2.1, 1.35, 0.04), fMat);
      fm.position.set(px + 1.1, GY + ph - 0.95, pz);
      gGate.add(fm);
    }
  })();

  // =========================================================================
  // 11. ONE-WORLD-FOUNTAIN (天一泉, OSM node/2439978557: x=-31.5, z=-81.9, y=0.0)
  // =========================================================================
  (function buildOneWorldFountain() {
    const FX = -31.5, FZ = -81.9;
    const basin = new T.Mesh(new T.CylinderGeometry(11.6, 11.8, 0.32, far ? 16 : 36), mSlateWater);
    basin.position.set(FX, 0.22, FZ);
    gWater.add(basin);
    const ring = new T.Mesh(new T.TorusGeometry(11.6, 0.18, 6, far ? 16 : 36), mConcrete);
    ring.rotation.x = PI / 2;
    ring.position.set(FX, 0.36, FZ);
    gWater.add(ring);
  })();

  // =========================================================================
  // 12. PIAZZA HEMISPHERICAL SHRUBS & LUSH CLEAR WATER BAY WOODLAND (ZERO WALKWAY CLIPPING!)
  // =========================================================================
  (function buildBasicPlanting() {
    const shrubGeo = new T.SphereGeometry(1, far ? 7 : 12, far ? 5 : 8, 0, PI * 2, 0, PI * 0.55);
    for (const [rArc, count] of [[24.5, 9], [36.5, 11]]) {
      for (let i = 0; i < count; i++) {
        const a = -1.25 + 2.50 * (i / (count - 1));
        if (Math.abs(a) < 0.16) continue;
        const sx = SUN_X + rArc * Math.sin(a);
        const sz = SUN_Z - rArc * Math.cos(a);
        pushInst(gPlanting, shrubGeo, mShrub, sx, Y_PIAZZA, sz, 1.45, 1.15, 1.45);
      }
    }
    // Lush Clear Water Bay hillside woodland seated directly on terrainHeight(tx, tz),
    // strictly OUTSIDE the curved walkway arc (r_from_(5,62) > 46.5 m -> ZERO clipping!)
    const woodland = [
      // West hillside woodland strictly outside curved walkway arc (r_from_(5,64.5) >= 48 m -> ZERO clipping!)
      [-44, 102, 4.0], [-36, 110, 4.0], [-18, 113, 4.2], [2, 114, 4.2],
      [22, 113, 4.2], [40, 110, 4.2], [54, 104, 4.5], [64, 98, 4.5],
      // South-West wooded slope alongside Academic Wings (fills bare green foreground in aerial!)
      [74, 86, 4.4], [78, 100, 4.8], [94, 104, 4.6], [112, 104, 4.8],
      [134, 102, 4.6], [152, 92, 4.8], [168, 80, 4.6], [186, 72, 4.4],
      [204, 60, 4.2], [216, 46, 4.0],
      // North-West hillside flank (clear of Gate monolith at -58, 82!)
      [-76, 88, 4.0], [-88, 76, 4.4], [-104, 78, 4.2], [-120, 74, 4.0],
      // East seaside wooded slope below Library, Mushroom & Academic Wings
      [-64, -98, 4.2], [-46, -104, 4.4], [-18, -102, 3.8], [18, -104, 4.2],
      [48, -106, 4.4], [76, -96, 4.6], [108, -88, 4.5], [140, -84, 4.6],
      [178, -82, 4.4], [-96, -88, 4.2], [-114, -74, 4.0], [-126, -98, 4.2],
      // Courtyard 1 & Courtyard 2 landscaped garden trees
      [66, -24, 2.8], [78, -12, 3.0], [138, -24, 2.8], [152, -12, 3.0],
    ];
    for (const [tx, tz, r] of woodland) {
      const inCourt = (tz > -36 && tz < 0) && ((tx > 55 && tx < 89) || (tx > 128 && tx < 162));
      const ty = inCourt ? 16.1 : terrainHeight(tx, tz);
      addOrganicTree(tx, ty, tz, r, rand() > 0.5 ? mFoliageA : mFoliageB);
    }
  })();

  // Attach close-up Blender sculptures, high-res facades, Atrium interior & signage ONLY when detail !== "map"
  if (!far && typeof window.buildHKUSTCloseDetails === "function") {
    window.buildHKUSTCloseDetails({
      T, root, hk, Y_PIAZZA, SUN_X, SUN_Z, rand,
      groups: {gSundial, gEntrance, gAtrium, gEastPortal, gLibrary, gCanopy, gSports, gWings, gGate, gTerrain, gPaving, gPlanting, gContext, gWater},
      mats: {mTile, mTileLight, mTileWarm, mConcrete, mRetaining, mRoof, mDarkRecess, mLouver, mMullion, mWindowBlue, mGlassSky, mGlassCurtain, mGlassDark, mGlassInterior, mRedBird, mCrimson, mJadeGreen, mAtriumBlue, mBannerBlue, mSteel, mGranite, mSlateWater, mPoolWater, mYellowRail, mLawn, mShrub, mFoliageA, mFoliageB, mTrunk},
      addBox, addCyl, pushInst, addArcVolume, extrudeFootprint,
    });
  }

  flushBatches();
  hk.finish();

  // Concise 8-view camera suite (clean 2-row mobile button bar!)
  root.userData.detailViews = {
    piazza: {
      target: [0, 27.5, 44],
      theta: 0.36,
      phi: 1.32,
      distance: 84,
      fieldOfView: 42,
      mobile: {distance: 102, fieldOfView: 46},
      note: "入口廣場與 8.5 米紅鳥日晷《時間之輪》（Charles & Joan Walsh-Smith，1991）",
    },
    sundial: {
      target: [0, 25.0, 71.0],
      theta: 0.56,
      phi: 1.44,
      distance: 19.5,
      fieldOfView: 40,
      mobile: {distance: 23.5, fieldOfView: 44},
      note: "《時間之輪》鋼製紅鳥日晷、22.34° 日晷針、赤道刻度弧與中國科技浮雕牆",
    },
    atrium: {
      target: [-0.5, 31.0, -25.0],
      theta: 0.06,
      phi: 1.50,
      distance: 27.0,
      fieldOfView: 56,
      mobile: {distance: 31.0, fieldOfView: 60},
      note: "香港賽馬會大堂 · 藍色筒形空間網架天幕與直望牛尾海之「蘑菇」拱門",
    },
    seaside: {
      target: [-32.0, 22.5, -54.0],
      theta: 3.55,
      phi: 1.36,
      distance: 82.0,
      fieldOfView: 44,
      mobile: {distance: 98.0, fieldOfView: 48},
      note: "海景門樓「蘑菇」懸挑露台、弧形李兆基圖書館幕牆與天一泉水景",
    },
    canopy: {
      target: [28.0, 26.5, 68.0],
      theta: -0.66,
      phi: 1.38,
      distance: 42.0,
      fieldOfView: 42,
      mobile: {distance: 50.0, fieldOfView: 46},
      note: "南翼翠綠色空間網架雨篷、開放式華倫桁架橋與弧形高架有蓋天橋",
    },
    wings: {
      target: [68.0, 23.0, -26.0],
      theta: 2.38,
      phi: 1.24,
      distance: 172.0,
      fieldOfView: 42,
      mobile: {distance: 200.0, fieldOfView: 46},
      note: "學術大樓沿清水灣山坡梯級式層疊而下，設兩座中庭、方洞門樓與海景天橋",
    },
    gate: {
      target: [-58.0, 24.5, 82.0],
      theta: 0.14,
      phi: 1.44,
      distance: 21.0,
      fieldOfView: 42,
      mobile: {distance: 25.0, fieldOfView: 46},
      note: "香港科技大學黑色花崗岩入口石碑、三支典禮旗桿與何善衡體育館",
    },
    aerial: {
      target: [18.0, 22.0, 8.0],
      theta: 0.62,
      phi: 1.06,
      distance: 230.0,
      fieldOfView: 42,
      mobile: {distance: 268.0, fieldOfView: 46},
      note: "清水灣海景校園鳥瞰 · 半圓入口廣場、大堂天幕、圖書館與梯級學術大樓",
    },
  };

  return root;
};
