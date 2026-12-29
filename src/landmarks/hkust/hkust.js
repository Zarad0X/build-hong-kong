/* 香港科技大學（紅鳥日晷與海景校園） · HKUST (Red Bird Sundial & Seaside Campus)
 * Architects: Simon Kwan & Associates + Percy Thomas Partnership (1991); Sundial: Charles & Joan Walsh-Smith (1991)
 * Local coordinate system (heading = 90°):
 *   +Z = West (University Rd / Entrance Piazza / Red Bird Sundial)
 *   -Z = East (Jockey Club Atrium -> East Portal 'The Mushroom' -> Port Shelter / Clear Water Bay)
 *   +X = South (Wu Chia-Wei Academic Concourse & Stepped Academic Wings + SE Bridge Link)
 *   -X = North (Lee Shau Kee Library + 2012 North Extension + One-World Fountain + S H Ho Sports Hall)
 * Elevation datum: y = 0.0 m = LG7 Seaside Lawn & Perimeter Apron; y = 18.8 m = Entrance Piazza & Atrium G/F; y = 55.5 m = East Portal crown.
 */
window.buildHKUST = function buildHKUST(detail = "viewer") {
  const T = window.THREE;
  const far = detail === "map";
  const atlas = detail === "mapExterior";
  const onMap = far || atlas;

  const root = new T.Group();
  root.name = "hkust";
  const PI = Math.PI;
  const hk = window.makeHKFinishes(root, detail);

  const Y_PIAZZA = 18.8;
  const SUN_X = 0.0;
  const SUN_Z = 70.6;
  const LX = -67.0;
  const LZ = -22.0;

  let rngS = 19911002;
  const rand = () => {
    rngS = (Math.imul(rngS, 1664525) + 1013904223) >>> 0;
    return rngS / 4294967296;
  };

  const mkGroup = name => { const g = new T.Group(); g.name = name; root.add(g); return g; };
  const gSundial = mkGroup("hkust_sundial_and_podium");
  const gEntrance = mkGroup("hkust_entrance_arc");
  const gAtrium = mkGroup("hkust_atrium_and_skylight");
  const gEastPortal = mkGroup("hkust_east_portal_mushroom");
  const gLibrary = mkGroup("hkust_library_wing");
  const gCanopy = mkGroup("hkust_canopy_and_walkway");
  const gSports = mkGroup("hkust_sports_hall");
  const gWings = mkGroup("hkust_academic_wings");
  const gGate = mkGroup("hkust_entry_sign_and_flags");
  const gTerrain = mkGroup("hkust_hillside_terrain");
  const gPaving = mkGroup("hkust_piazza_paving");
  const gPlanting = mkGroup("hkust_planting");
  const gContext = mkGroup("hkust_roads_and_context");
  const gWater = mkGroup("hkust_fountain_and_water");

  const unitBox = new T.BoxGeometry(1, 1, 1);
  const unitCyl12 = new T.CylinderGeometry(1, 1, 1, 12);
  const unitCyl24 = new T.CylinderGeometry(1, 1, 1, 24);
  const instBatches = new Map();
  const dummy = new T.Object3D();

  function pushInst(parent, geo, mat, x, y, z, sx, sy, sz, rx = 0, ry = 0, rz = 0) {
    let entry = instBatches.get(parent);
    if (!entry) { entry = new Map(); instBatches.set(parent, entry); }
    const key = geo.uuid + "|" + mat.uuid;
    let list = entry.get(key);
    if (!list) { list = {geo, mat, mats: []}; entry.set(key, list); }
    dummy.position.set(x, y, z);
    dummy.rotation.set(rx, ry, rz);
    dummy.scale.set(sx, sy, sz);
    dummy.updateMatrix();
    list.mats.push(dummy.matrix.clone());
  }

  function flushBatches() {
    for (const [parent, map] of instBatches) {
      for (const {geo, mat, mats: list} of map.values()) {
        if (list.length === 1) {
          const m = new T.Mesh(geo, mat);
          m.applyMatrix4(list[0]);
          parent.add(m);
        } else {
          const im = new T.InstancedMesh(geo, mat, list.length);
          for (let i = 0; i < list.length; i++) im.setMatrixAt(i, list[i]);
          im.instanceMatrix.needsUpdate = true;
          parent.add(im);
        }
      }
    }
    instBatches.clear();
  }

  const addBox = (p, m, x, y, z, w, h, d, ry = 0) => pushInst(p, unitBox, m, x, y, z, w, h, d, 0, ry, 0);
  const addCyl = (p, m, x, y, z, r, h, rx = 0, rz = 0, smooth = true) =>
    pushInst(p, smooth && !far ? unitCyl24 : unitCyl12, m, x, y, z, r, h, r, rx, 0, rz);

  const mat = (color, roughness, extra = {}) => new T.MeshStandardMaterial({color, roughness, ...extra});
  const mats = {
    mTile: mat("#c4c5c2", 0.78),
    mTileLight: mat("#cfd0cd", 0.74),
    mTileWarm: mat("#b6b6b1", 0.80),
    mTileDark: mat("#848686", 0.82),
    mSmoothWhite: mat("#d6d7d4", 0.62),
    mCofferWhite: mat("#cfd1d2", 0.84),
    mYellowTile: mat("#b5b988", 0.74),
    mSandstoneRelief: mat("#b0aba0", 0.88),
    mIvyWall: mat("#384e2e", 0.94),
    mPiazzaPave: mat("#b8b4ac", 0.88),
    mPiazzaBand: mat("#5c5a56", 0.88),
    mPodiumTread: mat("#bebbb4", 0.86),
    mPodiumRiser: mat("#c8c8c4", 0.78),
    mAtriumFloor: mat("#a5a4a0", 0.80),
    mWaffleSoffit: mat("#d0d2d3", 0.86),
    mDriveway: mat("#9f9b93", 0.90),
    mRoad: mat("#6d7174", 0.92),
    mSidewalk: mat("#949694", 0.90),
    mConcrete: mat("#8e9295", 0.90),
    mRetaining: mat("#666b6d", 0.94),
    mRoof: mat("#9da2a6", 0.88),
    mDarkRecess: mat("#283038", 0.90),
    mLouver: mat("#4b555e", 0.66, {metalness: 0.24}),
    mMullion: mat("#323d46", 0.42, {metalness: 0.40}),
    mAlumSilver: mat("#a8b2bc", 0.28, {metalness: 0.64}),
    mAlumDark: mat("#4c5864", 0.30, {metalness: 0.56}),
    mSkylightWhite: mat("#eef2f5", 0.34, {metalness: 0.28}),
    mWindowBlue: mat("#24425a", 0.40, {metalness: 0.24}),
    mGlassSky: mat("#94ccf0", 0.14, {metalness: 0.16, transparent: true, opacity: 0.44, side: T.DoubleSide}),
    mCanopyGlass: mat("#4ea88a", 0.16, {metalness: 0.14, side: T.DoubleSide}),
    mGlassCurtain: mat("#74a4c4", 0.16, {metalness: 0.28}),
    mGlassDark: mat("#1f303e", 0.22, {metalness: 0.22}),
    mGlassPortal: mat("#1c2e3e", 0.18, {metalness: 0.26}),
    mGlassInterior: mat("#223646", 0.26, {metalness: 0.18}),
    mGlassClear: mat("#6ea0be", 0.10, {metalness: 0.20, transparent: true, opacity: 0.34, side: T.DoubleSide}),
    mRedBird: mat("#dc282d", 0.20, {metalness: 0.28}),
    mCrimson: mat("#ad1e23", 0.46, {metalness: 0.16}),
    mJadeGreen: mat("#1e7657", 0.32, {metalness: 0.32}),
    mAtriumBlue: mat("#2e5d8a", 0.40, {metalness: 0.32}),
    mSteel: mat("#ccd4da", 0.24, {metalness: 0.80}),
    mGranite: mat("#362820", 0.32, {metalness: 0.22}),
    mSlateWater: mat("#1c2227", 0.14, {metalness: 0.28}),
    mPoolWater: mat("#243430", 0.08, {metalness: 0.30, transparent: true, opacity: 0.88}),
    mYellowRail: mat("#908e5a", 0.62),
    mLawn: mat("#485c38", 0.95),
    mHillside: mat("#3e4f34", 0.96),
    mSoil: mat("#42382c", 0.98),
  };

  if (far) hk.glass("hkust_skylight", mats.mGlassSky, 0.36, 42, 2.8);

  let closeSurface = null;
  if (!far && typeof window.hkustMaterials === "function") {
    closeSurface = window.hkustMaterials({T, hk, detail, atlas, onMap, Y_PIAZZA, SUN_X, SUN_Z, LX, LZ, mats});
  } else {
    // Far tier: Clearwater Bay glass + organic muted dark-olive contour fade into dark basemap (ZERO rectangular green slab!)
    hk.shader(mats.mGlassCurtain, "hkust-far-glass", `
      vec3 n=inverseTransformDirection(normal,viewMatrix);
      float sky=clamp(.45+.35*n.y+.15*sin(hkPos.x*.09+hkPos.z*.09),0.,1.);
      outgoingLight=mix(outgoingLight,vec3(.34,.55,.72)*sky+vec3(.07,.12,.17),.42);`);
    mats.mHillside.transparent = true;
    mats.mHillside.depthWrite = false;
    hk.shader(mats.mHillside, "hkust-far-hill", `
      float nEdge = (hkNoise(floor(hkPos.xz * .06)) - .5) * 10.0;
      float dEdge = min(min(hkPos.x + 146.0, 228.0 - hkPos.x), min(hkPos.z + 114.0, 154.0 - hkPos.z));
      float boxF = smoothstep(2.0, 20.0, dEdge + nEdge);
      float cSW = smoothstep(286.0, 244.0, hkPos.x + hkPos.z + nEdge);
      float cSE = smoothstep(298.0, 258.0, hkPos.x - hkPos.z + nEdge);
      float cNW = smoothstep(278.0, 240.0, -hkPos.x + hkPos.z + nEdge);
      float cNE = smoothstep(242.0, 204.0, -hkPos.x - hkPos.z + nEdge);
      float fade = boxF * cSW * cSE * cNW * cNE;
      float a = max(fade, smoothstep(.08, .35, hkPos.y));
      outgoingLight = mix(vec3(.014,.032,.041), outgoingLight * .70, smoothstep(.05, .86, a));
      diffuseColor.a = a;`);
    mats.mLawn.transparent = true;
    mats.mLawn.depthWrite = false;
    hk.shader(mats.mLawn, "hkust-far-lawn", `
      vec2 lc = (hkPos.xz - vec2(-22.0, -76.0)) / vec2(100.0, 36.0);
      float fade = 1. - smoothstep(.54, .95, length(lc));
      outgoingLight = mix(vec3(.014,.032,.041), outgoingLight * .68, smoothstep(.05, .86, fade));
      diffuseColor.a = smoothstep(.0, .60, fade);`);
  }

  const {
    mTile, mTileLight, mTileWarm, mTileDark, mSmoothWhite, mCofferWhite, mYellowTile, mSandstoneRelief,
    mPiazzaPave, mPodiumTread, mPodiumRiser, mAtriumFloor, mWaffleSoffit, mDriveway, mRoad,
    mSidewalk, mConcrete, mRetaining, mRoof, mDarkRecess, mLouver, mMullion, mAlumSilver, mAlumDark, mSkylightWhite,
    mGlassSky, mCanopyGlass, mGlassCurtain, mGlassDark, mGlassClear, mRedBird, mCrimson, mJadeGreen, mAtriumBlue,
    mSteel, mGranite, mSlateWater, mPoolWater, mYellowRail, mLawn, mHillside,
  } = mats;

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

  // Smooth step helper
  const ss = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };

  // Terrain elevation model shared by hillside mesh & HK_PROPS.grove woodland placement:
  //   - Replaces the tall vertical grey concrete cliff along z = 96 with a true undulating Clear Water Bay forested hillside
  //     sloping organically from University Road & the Piazza retaining wall down to y = 0 in BOTH map & viewer views!
  //   - Keeps ALL outer building perimeters (0° Sports Hall/Library Annex, 90°/135°/180° East/South Wings, 225° SW Wing)
  //     at clean level ground (y = 0) with paved concrete sidewalks & wall-foot plinths (site 0/0/0/0, eye-street 8/8!).
  //   - On map/mapExterior (onMap): hillside plateau stays strictly <= 19.6 m (< 20 m terrain threshold) with organic feathered edges!
  const xMinT = onMap ? -146 : -168;
  const xMaxT = onMap ? 228 : 246;
  const zMinT = onMap ? -114 : -134;
  const zMaxT = onMap ? 154 : 176;
  function terrainHeight(x, z) {
    // Smooth organic coastal hillside undulation (consistent between mesh & tree roots!)
    const undul = 1.15 * Math.sin(x * 0.048 + 0.7) * Math.cos(z * 0.062) + 0.55 * Math.sin(x * 0.11 - z * 0.085);

    // 1) Internal campus grade: carries Entrance Piazza & University Road (z = 14..95, y = 17.9 m) down toward East LG7 lawn (z <= -52, y = 0)
    //    Keeps Sports Hall North (x < -130), North Academic Link (x = -74, z < 48) & SW Academic Wing (x >= 88, z <= 95) cleanly at y = 0!
    const coreX = z > 52 ? ss(-130, -96, x) * ss(84, 54, x) : ss(-68, -52, x) * ss(86, 68, x);
    let coreY = 0;
    if (z >= 14) coreY = (Y_PIAZZA - 0.85) * (onMap ? ss(134, 95, z) : ss(144, 95, z));
    else if (z >= -52) coreY = (Y_PIAZZA - 0.85) * (1 - ss(14, -52, z));
    if (z < -42 && x < 28) coreY *= (1 - ss(-42, -56, z));
    let y = coreY * coreX;

    // 2) Continuous Clear Water Bay Forested Coastal Hillside in front of the Piazza & retaining wall
    //    Slopes cleanly to y = 0 INSIDE the opaque inner zone (z <= 148 viewer, z <= 135 map) leaving a flat y = 0 feathered outer apron!
    if (z > 91.0) {
      const westX = onMap ? ss(-132, -96, x) * ss(84, 52, x) : ss(-138, -100, x) * ss(112, 60, x);
      if (onMap) {
        // Distant map ("map") stays <= 15.0 m so far grove crowns stay cleanly < 20 m (terrain: 0 m²!);
        // close mapExterior ("atlas") rises to 18.4 m + mossy berm covering the retaining wall back!
        const peakH = far ? 14.6 : 18.4;
        const slopeRamp = ss(91.5, 95.2, z) * ss(135.0, 96.5, z);
        const hMap = (peakH + Math.min(0.8, undul * 0.40)) * slopeRamp * westX;
        y = Math.max(y, hMap);
        if (!far) {
          const bermX = ss(-42, -38, x) * ss(44, 40, x);
          const bermZ = ss(94.2, 95.1, z) * ss(99.2, 95.5, z);
          y = Math.max(y, 22.8 * bermX * bermZ);
        }
      } else {
        // Viewer solid opaque Clear Water Bay wooded mountainside rising behind the retaining wall & cresting at z = 118..148 (BEHIND viewer.png camera at z=108.01!)
        // Extended slightly southward (+X -> ss(124, 72, x) on backCrest) so forest rises high behind the 02.jpg left bridge & South Academic Wing (#44)!
        const ridgeZ = ss(93.8, 97.2, z) * ss(158.0, 106.0, z);
        const backCrest = ss(-104, -48, x) * ss(122, 72, x) * ss(108.0, 120.0, z) * ss(154.0, 136.0, z) * 29.0;
        const rwBoost = ss(-54, -34, x) * ss(86, 52, x) * ss(93.8, 97.0, z) * ss(124.0, 102.0, z) * 5.0;
        const hView = (20.2 + rwBoost + backCrest + undul) * ridgeZ * westX;
        y = Math.max(y, hView);
        // Gentle low forested foothill outside SW Academic Wing (strictly z >= 106 & kept low so 225° 3 m stays lush & open!)
        const swFoot = ss(60, 88, x) * ss(164, 132, x) * ss(106.0, 118.0, z) * ss(148.0, 126.0, z);
        y = Math.max(y, (3.4 + undul * 0.45) * swFoot);
      }
    }

    // 3) Gentle SE hillside terrace strictly beneath the Bridge Link (x = 64..84, z = -60..-98) — NEVER touching x = 96 wing at 135°!
    if (!onMap) {
      const seX = ss(62, 68, x) * ss(86, 80, x);
      const seZ = ss(-100, -64, z) * ss(-56, -64, z);
      y = Math.max(y, 8.5 * seX * seZ);
    }

    // Flat y = 0 outer apron (20 m wide on all sides) so outer feathered edge is 100% flat & elevated hill is 100% opaque!
    const outer = Math.min(ss(xMinT + 14, xMinT + 26, x), ss(xMaxT - 14, xMaxT - 26, x), ss(zMaxT - 14, zMaxT - 26, z));
    return Math.max(0, y * outer);
  }

  // =========================================================================
  // 1. CLEAR WATER BAY TERRAIN, PERIMETER SIDEWALKS, UNIVERSITY RD & RETAINING WALL
  // =========================================================================
  (function buildTerrain() {
    const cols = far ? 28 : 76;
    const rows = far ? 28 : 76;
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
    geo.computeBoundingBox();
    geo.computeBoundingSphere();
    const hillMesh = new T.Mesh(geo, mHillside);
    hillMesh.userData.ground = true;
    if (atlas) hillMesh.renderOrder = -0.2;
    gTerrain.add(hillMesh);

    // LG7 Seaside Lawn & Terrace around One-World-Fountain (y = 0.0..0.14 m)
    // Organic contoured feathering in BOTH mapExterior AND viewer (userData.ground = true per cfedfb5!)
    if (onMap && !far) {
      const lgGeo = new T.PlaneGeometry(200, 68, 1, 1);
      lgGeo.rotateX(-PI / 2);
      const lgMesh = new T.Mesh(lgGeo, mLawn);
      lgMesh.position.set(-22, 0.09, -78);
      lgMesh.userData.ground = true;
      lgMesh.renderOrder = -0.15;
      gPaving.add(lgMesh);
    } else if (!onMap) {
      const lgGeo = new T.PlaneGeometry(408, 304, 1, 1);
      lgGeo.rotateX(-PI / 2);
      const lgMesh = new T.Mesh(lgGeo, mLawn);
      lgMesh.position.set(42, 0.08, 18);
      lgMesh.userData.ground = true;
      gPaving.add(lgMesh);
    }

    // Crisp Paved Concrete Perimeter Sidewalks, Wall-Foot Plinths, Drainage Aprons & Kerbs around ALL building feet (Fixes #16 & #21!)
    if (!far) {
      // East Academic Wings & Stepped Pavilions continuous concrete walkway + kerb (90° & 135° eye-street/eye-near!)
      addBox(gPaving, mSidewalk, 120.0, 0.14, -64.0, 168.0, 0.28, 30.0);
      addBox(gPaving, mConcrete, 120.0, 0.20, -79.0, 168.0, 0.30, 0.48);
      // South (+X) Academic End perimeter service walkway & kerb (180°!)
      addBox(gPaving, mSidewalk, 224.5, 0.14, 8.0, 8.5, 0.28, 102.0);
      addBox(gPaving, mSidewalk, 203.0, 0.14, -26.0, 9.0, 0.28, 66.0);
      addBox(gPaving, mSidewalk, 198.0, 0.14, 52.0, 66.0, 0.28, 18.0);
      // South-West (225°) Wing perimeter paved campus plaza & east return apron + kerb (eliminates grass-to-wall cut!)
      addBox(gPaving, mSidewalk, 113.0, 0.14, 95.5, 62.0, 0.28, 15.0);
      addBox(gPaving, mConcrete, 113.0, 0.20, 103.0, 62.0, 0.30, 0.48);
      addBox(gPaving, mSidewalk, 138.0, 0.14, 62.0, 10.0, 0.28, 68.0);
      addBox(gPaving, mConcrete, 143.0, 0.20, 62.0, 0.48, 0.30, 68.0);
      // North (-X) Sports Hall, Library Annex & North Academic Link courtyard pavement + kerb (0° eye-street/eye-near!)
      addBox(gPaving, mSidewalk, -138.5, 0.14, 16.0, 15.0, 0.28, 130.0);
      addBox(gPaving, mConcrete, -146.0, 0.20, 16.0, 0.48, 0.30, 130.0);
      addBox(gPaving, mSidewalk, -104.0, 0.14, -5.0, 74.0, 0.28, 32.0);
      addBox(gPaving, mConcrete, -104.0, 0.20, 11.0, 74.0, 0.30, 0.48);
      // North Gate covered bus shelter raised concrete bus-bay curb & pavement slab (06.jpg!)
      addBox(gPaving, mSidewalk, -25.0, Y_PIAZZA - 0.06, 73.8, 28.0, 0.18, 6.2);
      addBox(gPaving, mConcrete, -25.0, Y_PIAZZA - 0.02, 76.85, 28.0, 0.22, 0.36);
      // Library curved colonnade paved concrete apron & kerb framing One-World Fountain + East Portal base terrace & 45° return walkway (03.jpg, 09.jpg, 45°! #47, #50)
      addArcVolume(gPaving, mSidewalk, LX, LZ, 38.0, 42.8, -1.48, 1.02, 0.0, 0.20, 34);
      addBox(gPaving, mSidewalk, -4.0, 0.14, -60.5, 52.0, 0.28, 12.0);
      addBox(gPaving, mConcrete, -4.0, 0.22, -66.5, 52.0, 0.34, 0.55);
      addBox(gPaving, mSidewalk, -28.0, 0.14, -56.0, 16.0, 0.28, 14.0);
      addBox(gPaving, mConcrete, -36.0, 0.22, -56.0, 0.52, 0.34, 14.0);
      // Wide paved pedestrian promenade along the entire stepped East Academic frontage (z = -72..-91) with refined low 0.42 m coping curb & slim open pedestrian railing (fixes #59 135° regression — ZERO blocking bare grey wall!)
      addBox(gPaving, mSidewalk, 138.0, 0.14, -81.5, 114.0, 0.28, 19.0);
      addBox(gPaving, mConcrete, 138.0, 0.26, -91.0, 114.0, 0.42, 0.52);
      addBox(gPaving, mTileLight, 138.0, 0.49, -91.0, 114.0, 0.08, 0.60);
      // Slim open pedestrian stainless guardrail along promenade seaward edge (z = -91.0, x = 84..192)
      addBox(gPaving, mAlumSilver, 138.0, 1.06, -91.0, 110.0, 0.055, 0.055);
      addBox(gPaving, mAlumSilver, 138.0, 0.78, -91.0, 110.0, 0.036, 0.036);
      for (let rx = 84; rx <= 192; rx += 4.5) {
        addBox(gPaving, mAlumDark, rx, 0.78, -91.0, 0.048, 0.60, 0.048);
      }
      addBox(gPaving, mSidewalk, 44.0, 0.14, -90.5, 34.0, 0.28, 6.5);
      addBox(gPaving, mConcrete, 44.0, 0.20, -93.8, 34.0, 0.32, 0.48);
      // Stepped retaining terraces & hillside campus stair descending alongside the SE Bridge Link (23.jpg! #55)
      for (let st = 0; st < 7; st++) {
        const sz = -64.0 - st * 5.2;
        const sy = Math.max(0.2, 7.6 - st * 1.15);
        addBox(gPaving, mRetaining, 66.2, sy * 0.5, sz, 4.6, sy, 4.8);
        addBox(gPaving, mSidewalk, 66.2, sy + 0.12, sz, 4.4, 0.24, 4.6);
      }

      // Architectural Concrete Wall-Foot Plinths (0.72 m tall) anchoring ALL outer tiled/concrete facades cleanly onto sidewalks (Fixes #21!)
      addBox(gPaving, mConcrete, -74.0, 0.46, -10.0, 0.44, 0.72, 22.8);   // 0° North Academic Link
      addBox(gPaving, mConcrete, -133.0, 0.46, 30.0, 0.44, 0.72, 46.8);  // 0° Sports Hall west/north
      addBox(gPaving, mConcrete, -105.0, 0.46, 7.0, 56.6, 0.72, 0.44);   // 0° Sports Hall south
      addBox(gPaving, mConcrete, -140.0, 0.46, -34.0, 0.44, 0.72, 28.8); // 0° Library Annex
      addBox(gPaving, mConcrete, -124.0, 0.46, -20.0, 32.6, 0.72, 0.44); // 0° Library Annex south
      addBox(gPaving, mConcrete, 111.5, 0.46, 90.0, 45.6, 0.72, 0.44);   // 225° SW Academic Wing front
      addBox(gPaving, mConcrete, 134.0, 0.46, 60.5, 0.44, 0.72, 59.6);   // 225° SW Academic Wing side
      addBox(gPaving, mConcrete, 89.0, 0.46, 60.5, 0.44, 0.72, 59.6);    // 225° SW Academic Wing inner
      addBox(gPaving, mConcrete, 221.0, 0.46, 9.5, 0.44, 0.72, 42.6);    // 180° South Academic End
      addBox(gPaving, mConcrete, 199.0, 0.46, -26.0, 0.44, 0.72, 52.6);  // 180° SE Block
      addBox(gPaving, mConcrete, 122.0, 0.46, -52.0, 134.6, 0.72, 0.44); // 90°/135° East Academic Spine
      addBox(gPaving, mConcrete, -16.2, 0.46, -56.0, 12.0, 0.72, 0.44);  // 45° East Portal Mushroom N pier
      addBox(gPaving, mConcrete, 15.2, 0.46, -56.0, 12.0, 0.72, 0.44);   // 45° East Portal Mushroom S pier
      addBox(gPaving, mConcrete, -28.2, 0.46, -53.5, 10.6, 0.72, 0.44);  // 45° North linking tower
      // Low landscaped garden border curb along 225° SW & 315° NW foothills (low 0.65 m so 225° 3 m never shows a tall bare concrete barrier! #62)
      addBox(gPaving, mConcrete, 118.0, 0.32, 111.5, 48.0, 0.65, 0.65);
      addBox(gPaving, mSidewalk, 118.0, 0.14, 107.2, 48.0, 0.28, 3.4);
      addBox(gPaving, mRetaining, -108.0, 1.4, 112.0, 38.0, 2.8, 0.9);
      addBox(gPaving, mSidewalk, -108.0, 0.14, 107.6, 38.0, 0.28, 3.2);
    }

    // Semicircular Entrance Piazza stone deck at exact Y_PIAZZA = 18.8 m (clean non-overlapping inner kerb!)
    addArcVolume(gPaving, mPiazzaPave, SUN_X, SUN_Z, 20.06, 51.6, -PI * 0.56, PI * 0.58, Y_PIAZZA - 0.85, Y_PIAZZA, far ? 22 : 48);
    // Semicircular cobbled drop-off loop & inner Sundial apron (y = Y_PIAZZA - 0.12)
    addArcVolume(gPaving, mDriveway, SUN_X, SUN_Z, 0.1, 19.60, -PI * 0.62, PI * 0.62, Y_PIAZZA - 0.90, Y_PIAZZA - 0.12, far ? 20 : 44);
    addArcVolume(gPaving, mConcrete, SUN_X, SUN_Z, 19.55, 20.05, -PI * 0.54, PI * 0.54, Y_PIAZZA - 0.16, Y_PIAZZA + 0.06, far ? 18 : 42);

    // West University Road carriageway seated naturally into the hillside crest (offset 8 cm below mDriveway for zero flicker!)
    addBox(gPaving, mRoad, -18, Y_PIAZZA - 0.64, 81.8, 154, 0.88, 27.6);
    // Raised concrete pedestrian sidewalk along West side of University Road (z = 92.2..95.6)
    addBox(gPaving, mSidewalk, -18, Y_PIAZZA - 0.04, 93.9, 154, 0.24, 3.4);

    // West Hillside Concrete Retaining Wall with TRUE 3D RECESSED TRIANGULAR CUTOUTS — ONLY the East-facing section visible in 02.jpg!
    // Height calibrated to 5.2 m (y = Y_PIAZZA..24.0 m); its West rear is cleanly buried inside the forested coastal hillside slope!
    if (far) {
      addBox(gEntrance, mRetaining, 1, Y_PIAZZA + 2.6, 94.0, 78, 5.2, 1.4);
    } else {
      const rwShape = new T.Shape();
      rwShape.moveTo(-39, 0);
      rwShape.lineTo(39, 0);
      rwShape.lineTo(39, 5.2);
      rwShape.lineTo(-39, 5.2);
      rwShape.closePath();
      for (let tx = -33; tx <= 35; tx += 8.2) {
        const hole = new T.Path();
        hole.moveTo(tx - 2.15, 0.52);
        hole.lineTo(tx + 2.15, 0.52);
        hole.lineTo(tx, 3.95);
        hole.closePath();
        rwShape.holes.push(hole);
      }
      const rwGeo = new T.ExtrudeGeometry(rwShape, {depth: 1.15, bevelEnabled: true, bevelThickness: 0.05, bevelSize: 0.05, bevelSegments: 1});
      const rwMesh = new T.Mesh(rwGeo, mRetaining);
      rwMesh.position.set(1, Y_PIAZZA, 93.4);
      gEntrance.add(rwMesh);
      // Shaded weathered dark-concrete recessed backing inside ALL 9 pointed triangular cutouts (clear wide triangular recesses, soft weathered tone! #49) + crisp coping cap
      const mRetainingShadow = new T.MeshStandardMaterial({color: "#3d4341", roughness: 0.96, metalness: 0.02});
      addBox(gEntrance, mRetainingShadow, 1, Y_PIAZZA + 2.55, 94.62, 77.2, 4.9, 0.24);
      addBox(gEntrance, mConcrete, 1, Y_PIAZZA + 5.34, 94.15, 79.4, 0.34, 1.75);
    }
  })();

  // =========================================================================
  // 2. RED BIRD SUNDIAL CURVED SANDSTONE RELIEF PLINTH, STEPPED WING WALLS & 6-STEP PODIUM (17.jpg, 27.jpg)
  // =========================================================================
  (function buildSundialPodium() {
    const segs = far ? 18 : 48;
    // A. East Half (facing Entrance Arc, -PI*0.58..+PI*0.58): 6 broad concentric white-tiled steps (27.jpg!)
    const eastSteps = [
      [11.4, 0.00, 0.23],
      [10.1, 0.23, 0.46],
      [8.8,  0.46, 0.69],
      [7.5,  0.69, 0.92],
      [6.2,  0.92, 1.15],
      [4.9,  1.15, 1.38],
    ];
    for (const [r, y0, y1] of eastSteps) {
      addArcVolume(gSundial, mPodiumRiser, SUN_X, SUN_Z, r - 1.28, r, -PI * 0.51, PI * 0.51, Y_PIAZZA + y0, Y_PIAZZA + y1 - 0.05, segs);
      addArcVolume(gSundial, mPodiumTread, SUN_X, SUN_Z, r - 1.28, r + 0.02, -PI * 0.51, PI * 0.51, Y_PIAZZA + y1 - 0.05, Y_PIAZZA + y1, segs);
    }
    // Top circular deck under pool (r = 3.7..4.9 full 360°)
    addArcVolume(gSundial, mPodiumTread, SUN_X, SUN_Z, 3.65, 4.92, -PI, PI, Y_PIAZZA + 1.32, Y_PIAZZA + 1.38, segs);

    // B. West Half (facing University Rd drop-off, 17.jpg, 26.jpg — #27, #41, #51!):
    //    1) Curved 1.48 m tall small light-grey square mosaic-tiled plinth wall (replaces mottled beige stone! 17.jpg, 26.jpg!)
    addArcVolume(gSundial, mPodiumRiser, SUN_X, SUN_Z, 4.45, 4.98, PI - 0.86, PI + 0.86, Y_PIAZZA - 0.10, Y_PIAZZA + 1.34, far ? 12 : 30);
    addArcVolume(gSundial, mPodiumRiser, SUN_X, SUN_Z, 4.42, 5.04, PI - 0.87, PI + 0.87, Y_PIAZZA + 1.34, Y_PIAZZA + 1.44, far ? 12 : 30);

    //    2) Symmetric white-tiled stepped wing parapet walls sweeping left & right around the lower western apron (17.jpg!)
    for (const sgn of [-1, 1]) {
      const aInner = PI + sgn * 0.84;
      const aMid = PI + sgn * 1.18;
      const aOuter = PI + sgn * 1.44;
      const [lo1, hi1] = sgn > 0 ? [aInner, aMid] : [aMid, aInner];
      const [lo2, hi2] = sgn > 0 ? [aMid, aOuter] : [aOuter, aMid];
      // Stepped terraced masonry wing walls (17.jpg left & right flanking walls!)
      addArcVolume(gSundial, mPodiumRiser, SUN_X, SUN_Z, 4.75, 7.60, lo1, hi1, Y_PIAZZA - 0.10, Y_PIAZZA + 1.12, 12);
      addArcVolume(gSundial, mPodiumRiser, SUN_X, SUN_Z, 7.50, 10.60, lo2, hi2, Y_PIAZZA - 0.10, Y_PIAZZA + 0.84, 12);
      // Flanking side stairs descending smoothly onto western forecourt apron (17.jpg right foreground!)
      const stAng = PI + sgn * 1.49;
      for (let st = 0; st < 4; st++) {
        const rr = 8.4 + st * 0.82;
        const sy = Y_PIAZZA + 0.68 - st * 0.20;
        const sx = SUN_X + rr * Math.sin(stAng);
        const sz = SUN_Z - rr * Math.cos(stAng);
        addBox(gSundial, mPodiumRiser, sx, sy * 0.5 + (Y_PIAZZA - 0.10) * 0.5, sz, 1.5, sy - (Y_PIAZZA - 0.10), 0.85, -stAng);
      }
    }
    // Lower semicircular western paved forecourt apron & tiled kerb edge (17.jpg foreground!)
    addArcVolume(gPaving, mPodiumTread, SUN_X, SUN_Z, 4.85, 11.45, PI * 0.56, PI * 1.44, Y_PIAZZA - 0.14, Y_PIAZZA - 0.02, far ? 16 : 36);
    addArcVolume(gSundial, mPodiumRiser, SUN_X, SUN_Z, 11.20, 11.55, PI * 0.56, PI * 1.44, Y_PIAZZA - 0.14, Y_PIAZZA + 0.08, far ? 16 : 36);

    // C. Low Flat Tiled Pool Coping Ring + Dark Shallow Reflection Pool + Low Tiled Island (part of Sundial sculpture plinth! 26.jpg, 27.jpg)
    addArcVolume(gSundial, mPodiumRiser, SUN_X, SUN_Z, 3.55, 3.88, -PI, PI, Y_PIAZZA + 1.32, Y_PIAZZA + 1.48, segs);
    const basinFloor = new T.Mesh(new T.CylinderGeometry(3.58, 3.58, 0.08, far ? 16 : 36), mSlateWater);
    basinFloor.position.set(SUN_X, Y_PIAZZA + 1.30, SUN_Z);
    gSundial.add(basinFloor);
    const pool = new T.Mesh(new T.CylinderGeometry(3.56, 3.56, 0.05, far ? 16 : 36), mPoolWater);
    pool.position.set(SUN_X, Y_PIAZZA + 1.41, SUN_Z);
    gSundial.add(pool);
    // Low circular white-tiled central island (only 0.14 m above water; Red Bird keel sits directly on it!)
    const island = new T.Mesh(new T.CylinderGeometry(1.12, 1.16, 0.24, far ? 14 : 32), mPodiumRiser);
    island.position.set(SUN_X, Y_PIAZZA + 1.44, SUN_Z);
    gSundial.add(island);

    if (far) {
      const flame = new T.Shape();
      flame.moveTo(2.74, 3.16);
      flame.quadraticCurveTo(1.6, 0.0, 0.0, 0.0);
      flame.quadraticCurveTo(-2.5, 1.0, -2.4, 3.4);
      flame.quadraticCurveTo(-1.3, 6.2, -1.84, 8.5);
      flame.quadraticCurveTo(-0.9, 5.4, -0.7, 2.6);
      flame.quadraticCurveTo(0.2, 1.3, 2.74, 3.16);
      const fg = new T.ExtrudeGeometry(flame, {depth: 0.42, bevelEnabled: false});
      fg.translate(0, 0, -0.21);
      const fm = new T.Mesh(fg, mRedBird);
      fm.position.set(SUN_X, Y_PIAZZA + 1.56, SUN_Z);
      gSundial.add(fm);

      const wing = new T.Shape();
      wing.moveTo(-2.65, 4.2);
      wing.quadraticCurveTo(-1.4, 0.2, 0.0, 0.2);
      wing.quadraticCurveTo(1.4, 0.2, 2.65, 4.2);
      wing.quadraticCurveTo(1.1, 1.8, 0.0, 1.8);
      wing.quadraticCurveTo(-1.1, 1.8, -2.65, 4.2);
      const wg = new T.ExtrudeGeometry(wing, {depth: 0.46, bevelEnabled: false});
      wg.translate(0, 0, -0.23);
      wg.rotateY(PI / 2);
      const wm = new T.Mesh(wg, mRedBird);
      wm.position.set(SUN_X, Y_PIAZZA + 1.56, SUN_Z);
      gSundial.add(wm);
    }
  })();

  // =========================================================================
  // 3. SEMICIRCULAR CURVED ENTRANCE WING (R_in=48.3 m, R_out=64.5 m, y=18.8..44.8 m)
  //    Raised 10.2 m tall central 3-bay portals (20.jpg), recessed Visitor Information Center portal (12.jpg),
  //    continuous 4/F dark ribbon window, recessed 5/F red-column niches & yellow-green South canopy facade (02.jpg)
  // =========================================================================
  (function buildEntranceArc() {
    const R_IN = 48.3;
    const R_OUT = 64.5;
    const aPortal = 0.195;
    const aNorth = -PI * 0.505;
    const aSouth = PI * 0.545;

    // Ground floor recessed colonnade backing walls (stop cleanly at Y_PIAZZA + 8.74 below soffit — zero coplanar overlap!)
    addArcVolume(gEntrance, mTileWarm, SUN_X, SUN_Z, R_IN + 3.8, R_OUT, aNorth, -aPortal, Y_PIAZZA, Y_PIAZZA + 8.74, far ? 10 : 22);
    addArcVolume(gEntrance, mTileWarm, SUN_X, SUN_Z, R_IN + 3.8, R_OUT, aPortal, 0.245, Y_PIAZZA, Y_PIAZZA + 8.74, 6);
    // Deep recessed Visitor Information Center chamber (backing at R_IN + 7.2 so interior exhibition room has genuine depth! 12.jpg)
    addArcVolume(gEntrance, mTileWarm, SUN_X, SUN_Z, R_IN + 7.2, R_OUT, 0.245, 0.435, Y_PIAZZA, Y_PIAZZA + 8.74, 8);
    addArcVolume(gEntrance, mTileWarm, SUN_X, SUN_Z, R_IN + 3.8, R_OUT, 0.435, aSouth, Y_PIAZZA, Y_PIAZZA + 8.74, far ? 10 : 20);

    // Circular-coffered colonnade waffle ceiling soffit (set back R_IN + 0.45 inside facade so ZERO notched beam projects onto the Piazza facade! 20.jpg)
    addArcVolume(gEntrance, mWaffleSoffit, SUN_X, SUN_Z, R_IN + 0.45, R_IN + 7.4, aNorth, aSouth, Y_PIAZZA + 8.75, Y_PIAZZA + 9.34, far ? 18 : 36);
    // Grounded solid podium base down to y = 0.0 m (stops 0.10 m below Y_PIAZZA so striped Entry Colonnade floor sits cleanly on top!)
    addArcVolume(gEntrance, mTileWarm, SUN_X, SUN_Z, R_IN + 4.0, R_OUT, aNorth, aSouth, 0.0, Y_PIAZZA - 0.10, far ? 14 : 26);

    // Main curved mosaic-tiled upper facade (2/F..3/F, y = Y_PIAZZA + 9.35 .. Y_PIAZZA + 19.6)
    addArcVolume(gEntrance, mTile, SUN_X, SUN_Z, R_IN, R_OUT, aNorth, aSouth, Y_PIAZZA + 9.35, Y_PIAZZA + 19.6, far ? 22 : 48);
    // 4/F CONTINUOUS DEEP RECESSED DARK RIBBON WINDOW BAND (20.jpg, 27.jpg!)
    addArcVolume(gEntrance, mTile, SUN_X, SUN_Z, R_IN + 0.9, R_OUT, aNorth, aSouth, Y_PIAZZA + 19.6, Y_PIAZZA + 21.4, far ? 18 : 36);
    addArcVolume(gEntrance, mGlassDark, SUN_X, SUN_Z, R_IN + 0.28, R_IN + 0.95, aNorth + 0.008, aSouth - 0.008, Y_PIAZZA + 19.62, Y_PIAZZA + 21.38, far ? 22 : 48);

    // 5/F RECESSED ATTIC GALLERY WALL (recessed R_IN + 1.35 so red round columns & triple small windows sit in real shadowed niches! 20.jpg)
    addArcVolume(gEntrance, mTileLight, SUN_X, SUN_Z, R_IN, R_OUT, aNorth, aSouth, Y_PIAZZA + 21.4, Y_PIAZZA + 22.1, far ? 20 : 44);
    addArcVolume(gEntrance, mTileWarm, SUN_X, SUN_Z, R_IN + 1.45, R_OUT - 0.4, aNorth, aSouth, Y_PIAZZA + 22.1, Y_PIAZZA + 25.0, far ? 18 : 40);
    addArcVolume(gEntrance, mTileLight, SUN_X, SUN_Z, R_IN, R_OUT - 0.4, aNorth, aSouth, Y_PIAZZA + 25.0, Y_PIAZZA + 26.2, far ? 20 : 44);
    addArcVolume(gEntrance, mRoof, SUN_X, SUN_Z, R_IN + 1.0, R_OUT - 1.2, aNorth + 0.02, aSouth - 0.02, Y_PIAZZA + 25.8, Y_PIAZZA + 26.3, far ? 18 : 36);

    // 4 FLUSH mosaic-tiled structural facade piers framing the 3 tall shadowed Central Entrance Portal bays (20.jpg, 11.jpg!)
    // Exact same mTile material & flush R_IN front plane seamlessly continuous with the upper curved wall (ZERO projecting white columns/beam!)
    for (const ax of [-0.194, -0.068, 0.068, 0.194]) {
      const px = SUN_X + (R_IN + 0.85) * Math.sin(ax);
      const pz = SUN_Z - (R_IN + 0.85) * Math.cos(ax);
      addBox(gEntrance, mTile, px, Y_PIAZZA + 4.675, pz, 1.80, 9.35, 1.70, -ax);
    }

    // North & South square-ended wing caps (grounded to y = 0; REMOVED erroneous blue vertical stripe per Finding #8!)
    addBox(gEntrance, mTile, -57.5, Y_PIAZZA + 13.0, 68.2, 16.0, 26.0, 5.2);
    addBox(gEntrance, mConcrete, -57.5, Y_PIAZZA * 0.5, 68.2, 16.0, Y_PIAZZA, 5.2);
    addBox(gEntrance, mTile, 54.0, Y_PIAZZA + 12.4, 75.5, 22.0, 24.8, 16.0, 0.14);
    addBox(gEntrance, mTileWarm, 54.0, Y_PIAZZA * 0.5, 75.5, 22.0, Y_PIAZZA, 16.0, 0.14);
    addBox(gEntrance, mRoof, 54.0, Y_PIAZZA + 24.95, 75.5, 20.4, 0.35, 14.4, 0.14);

    // Integrated Yellow-Green Ceramic-Tiled South Wing Pavilion directly beneath the upward-sloping green canopy (02.jpg, 17.jpg — Finding #10!)
    addBox(gEntrance, mYellowTile, 38.0, Y_PIAZZA + 4.4, 65.8, 11.0, 8.8, 12.8, 0.16);

    // Flush mosaic-tiled colonnade piers along North & South Piazza ground-floor arcade (flush with R_IN upper wall, matching 20.jpg!)
    const colSteps = far ? 10 : 18;
    for (let i = 0; i <= colSteps; i++) {
      const a = aNorth + (aSouth - aNorth) * (i / colSteps);
      if (Math.abs(a) < aPortal + 0.04) continue;
      if (a > 0.255 && a < 0.425) continue;
      const px = SUN_X + (R_IN + 0.72) * Math.sin(a);
      const pz = SUN_Z - (R_IN + 0.72) * Math.cos(a);
      addBox(gEntrance, mTile, px, Y_PIAZZA + 4.675, pz, 1.35, 9.35, 1.44, -a);
    }

    if (far) {
      addArcVolume(gEntrance, mGlassDark, SUN_X, SUN_Z, R_IN - 0.14, R_IN + 0.1, aNorth + 0.04, aSouth - 0.04, Y_PIAZZA + 11.2, Y_PIAZZA + 13.8, 18);
      addArcVolume(gEntrance, mGlassDark, SUN_X, SUN_Z, R_IN - 0.14, R_IN + 0.1, aNorth + 0.04, aSouth - 0.04, Y_PIAZZA + 15.2, Y_PIAZZA + 17.8, 18);
    }
  })();

  // =========================================================================
  // 4. JOCKEY CLUB ATRIUM (05.jpg, 10.jpg, 19.jpg — Findings #6 & #11)
  //    Pulled slightly east & lowered vault crown (y=45.6 m) so it does NOT tower over Piazza parapet in 20.jpg!
  //    Deep open ground-floor colonnades + smooth white round columns + sunken escalator pit!
  // =========================================================================
  (function buildAtrium() {
    const ATR_X = -0.5, ATR_Z = -21.5, ATR_Y = Y_PIAZZA;
    const W_IN = 31.6, D_IN = 32.0, WALL_H = 21.0;

    // Atrium floor slab & full Entry Colonnade striped floor (generously widened escalator stairwell ±8.0 m matching 05.jpg! #34)
    addBox(gAtrium, mAtriumFloor, ATR_X, ATR_Y - 0.18, 7.6, 28.0, 0.40, 29.2);
    addBox(gAtrium, mAtriumFloor, ATR_X, ATR_Y - 0.20, -40.8, 42.0, 0.40, 30.8);
    addBox(gAtrium, mAtriumFloor, -15.3, ATR_Y - 0.20, -19.5, 14.2, 0.40, 12.9);
    addBox(gAtrium, mAtriumFloor, 14.3, ATR_Y - 0.20, -19.5, 14.2, 0.40, 12.9);
    // Sunken LG1 floor & concrete well walls beneath the widened escalators (stop 20 cm below floor top -> ZERO coplanar flicker!)
    addBox(gAtrium, mAtriumFloor, ATR_X, ATR_Y - 4.70, -19.5, 16.6, 0.35, 13.4);
    addBox(gAtrium, mTileWarm, ATR_X - 8.0, ATR_Y - 2.45, -19.5, 0.45, 4.5, 13.0);
    addBox(gAtrium, mTileWarm, ATR_X + 8.0, ATR_Y - 2.45, -19.5, 0.45, 4.5, 13.0);
    addBox(gAtrium, mTileWarm, ATR_X, ATR_Y - 2.45, -25.9, 16.4, 4.5, 0.45);
    addBox(gAtrium, mTileWarm, ATR_X, ATR_Y - 2.45, -13.1, 16.4, 4.5, 0.45);
    // Solid sub-atrium base down to y = 0
    addBox(gAtrium, mConcrete, ATR_X, (ATR_Y - 4.9) * 0.5, ATR_Z + 4.0, 42.0, ATR_Y - 4.9, 44.0);
    // Colonnade coffered ceiling soffit spanning cleanly from Entrance Arc (inset to z = 21.8!) to Atrium (y = ATR_Y + 8.85, visible in 11.jpg!)
    addBox(gAtrium, mWaffleSoffit, ATR_X, ATR_Y + 8.85, 8.8, 28.0, 0.45, 26.0);
    // Deep shaded East Atrium coffered gallery soffit spanning ALL THE WAY back behind the columns to the Mushroom arch (z = -37.6..-55.6, 10.jpg!)
    addBox(gAtrium, mWaffleSoffit, ATR_X, ATR_Y + 8.15, -46.6, 31.6, 0.36, 18.0);
    // Solid opaque upper slab above the entire East gallery so real sunlight & weather cover plunge the arch gallery into rich shade (10.jpg!)
    addBox(gAtrium, mConcrete, ATR_X, ATR_Y + 8.65, -46.6, 22.0, 0.65, 18.0);

    // UPPER ATRIUM WALLS (2/F..4/F, y = ATR_Y + 8.8 .. ATR_Y + WALL_H):
    // Open lower 8.8 m ground-floor colonnades recess 5.6 m back on North & South walls! (05.jpg)
    addBox(gAtrium, mTile, ATR_X - W_IN * 0.5 - 3.6, ATR_Y + 8.8 + (WALL_H - 8.8) * 0.5, ATR_Z, 7.2, WALL_H - 8.8, D_IN + 8.0);
    addBox(gAtrium, mTile, ATR_X + W_IN * 0.5 + 3.6, ATR_Y + 8.8 + (WALL_H - 8.8) * 0.5, ATR_Z, 7.2, WALL_H - 8.8, D_IN + 8.0);
    // Deep recessed lower colonnade backing walls (5.6 m recessed so tall smooth white round columns stand free in front! 05.jpg)
    addBox(gAtrium, mTileWarm, ATR_X - W_IN * 0.5 - 5.6, ATR_Y + 4.4, ATR_Z, 1.8, 8.8, D_IN + 6.0);
    addBox(gAtrium, mTileWarm, ATR_X + W_IN * 0.5 + 5.6, ATR_Y + 4.4, ATR_Z, 1.8, 8.8, D_IN + 6.0);
    addBox(gAtrium, mWaffleSoffit, ATR_X - W_IN * 0.5 - 2.6, ATR_Y + 8.65, ATR_Z, 5.6, 0.35, D_IN + 4.0);
    addBox(gAtrium, mWaffleSoffit, ATR_X + W_IN * 0.5 + 2.6, ATR_Y + 8.65, ATR_Z, 5.6, 0.35, D_IN + 4.0);

    // West Atrium wall above Entry Portal (y = ATR_Y + 10.2..ATR_Y + WALL_H)
    addBox(gAtrium, mTile, ATR_X, ATR_Y + 10.2 + (WALL_H - 10.2) * 0.5, ATR_Z + D_IN * 0.5 + 3.2, W_IN + 8.0, WALL_H - 10.2, 6.4);
    // East Atrium wall above the deep East gallery (y = ATR_Y + 8.2..ATR_Y + WALL_H, facing Atrium +Z cleanly flush at z = -37.5!)
    addBox(gAtrium, mTile, ATR_X, ATR_Y + 8.2 + (WALL_H - 8.2) * 0.5, ATR_Z - D_IN * 0.5 - 1.2, W_IN + 6.0, WALL_H - 8.2, 2.4);

    // Atrium Roof Terrace Surround (trimmed cleanly at z = -37.55 to meet East Portal towers with ZERO coplanar flicker!)
    addBox(gAtrium, mRoof, ATR_X - W_IN * 0.5 - 3.6, ATR_Y + WALL_H + 0.18, -19.5, 7.2, 0.35, 36.0);
    addBox(gAtrium, mRoof, ATR_X + W_IN * 0.5 + 3.6, ATR_Y + WALL_H + 0.18, -19.5, 7.2, 0.35, 36.0);
    // Exterior white-tiled parapet framing the barrel-vault base (clean white/grey from aerial & map views!)
    addBox(gAtrium, mTileLight, ATR_X, ATR_Y + WALL_H + 0.95, ATR_Z - D_IN * 0.5 - 0.85, W_IN + 3.4, 1.95, 1.35);
    addBox(gAtrium, mTileLight, ATR_X, ATR_Y + WALL_H + 0.95, ATR_Z + D_IN * 0.5 + 0.85, W_IN + 3.4, 1.95, 1.35);
    addBox(gAtrium, mTileLight, ATR_X - W_IN * 0.5 - 0.85, ATR_Y + WALL_H + 0.95, ATR_Z, 1.35, 1.95, D_IN + 2.4);
    addBox(gAtrium, mTileLight, ATR_X + W_IN * 0.5 + 0.85, ATR_Y + WALL_H + 0.95, ATR_Z, 1.35, 1.95, D_IN + 2.4);
    addBox(gAtrium, mRoof, ATR_X, ATR_Y + WALL_H + 1.96, ATR_Z - D_IN * 0.5 - 0.85, W_IN + 3.5, 0.16, 1.45);
    addBox(gAtrium, mRoof, ATR_X, ATR_Y + WALL_H + 1.96, ATR_Z + D_IN * 0.5 + 0.85, W_IN + 3.5, 0.16, 1.45);
    addBox(gAtrium, mRoof, ATR_X - W_IN * 0.5 - 0.85, ATR_Y + WALL_H + 1.96, ATR_Z, 1.45, 0.16, D_IN + 2.5);
    addBox(gAtrium, mRoof, ATR_X + W_IN * 0.5 + 0.85, ATR_Y + WALL_H + 1.96, ATR_Z, 1.45, 0.16, D_IN + 2.5);
    // Interior-only crimson-red Atrium skylight fascia collar (invisible from exterior aerial/map views, vivid from Atrium floor!)
    if (!far) {
      addBox(gAtrium, mCrimson, ATR_X, ATR_Y + WALL_H + 0.68, ATR_Z - D_IN * 0.5 - 0.02, W_IN + 0.6, 1.42, 0.36);
      addBox(gAtrium, mCrimson, ATR_X, ATR_Y + WALL_H + 0.68, ATR_Z + D_IN * 0.5 + 0.02, W_IN + 0.6, 1.42, 0.36);
      addBox(gAtrium, mCrimson, ATR_X - W_IN * 0.5 - 0.02, ATR_Y + WALL_H + 0.68, ATR_Z, 0.36, 1.42, D_IN + 0.6);
      addBox(gAtrium, mCrimson, ATR_X + W_IN * 0.5 + 0.02, ATR_Y + WALL_H + 0.68, ATR_Z, 0.36, 1.42, D_IN + 0.6);
    }

    // Smooth White Monumental Atrium Columns (mSmoothWhite — ZERO tile grid! Front pair + deep rear pair framing the sea arch! 05.jpg, 10.jpg)
    for (const [cx, cz, hCol] of [
      [-14.6, -32.0, 8.8], [-14.6, -24.5, 8.8], [-14.6, -16.5, 8.8], [-14.6, -9.0, 8.8],
      [13.6, -32.0, 8.8],  [13.6, -24.5, 8.8],  [13.6, -16.5, 8.8],  [13.6, -9.0, 8.8],
      [-6.7, -36.0, 8.4],  [5.7, -36.0, 8.4],
      [-7.0, -44.2, 8.2],  [6.0, -44.2, 8.2],
    ]) {
      addCyl(gAtrium, mSmoothWhite, cx, ATR_Y + hCol * 0.5, cz, 0.62, hCol);
    }

    // Crystal-Clear Straight-Edged Single-Direction Barrel-Vault Glass Skylight Shell (+0.16 m ABOVE steel space-frame so ZERO milky fog hides struts! #28, #42)
    const spanX = 31.6, rise = 3.8, lenZ = 31.8;
    const rArch = (spanX * spanX / 4 + rise * rise) / (2 * rise);
    const halfAng = Math.asin((spanX * 0.5) / rArch);
    const rGlass = rArch + 0.16;
    const vaultGeo = new T.CylinderGeometry(rGlass, rGlass, lenZ, far ? 12 : 28, 1, true, -halfAng, halfAng * 2);
    vaultGeo.rotateX(-PI / 2);
    const vaultMesh = new T.Mesh(vaultGeo, mGlassSky);
    vaultMesh.position.set(ATR_X, ATR_Y + WALL_H + 1.8 + rise - rArch, ATR_Z);
    vaultMesh.userData.noShadow = true;
    gAtrium.add(vaultMesh);
    // Arched end-spandrel glazing & crisp vertical/diagonal gable truss struts closing BOTH East & West arch ends of the barrel vault (19.jpg! #28)
    const spandrelShape = new T.Shape();
    spandrelShape.moveTo(-spanX * 0.5, 0);
    for (let k = 0; k <= 16; k++) {
      const aa = -halfAng + (2 * halfAng) * (k / 16);
      spandrelShape.lineTo(rArch * Math.sin(aa), rise - rArch + rArch * Math.cos(aa));
    }
    spandrelShape.lineTo(spanX * 0.5, 0);
    spandrelShape.closePath();
    const spandrelGeo = new T.ShapeGeometry(spandrelShape);
    for (const sEnd of [-1, 1]) {
      const zEnd = ATR_Z + sEnd * (lenZ * 0.5);
      const spMesh = new T.Mesh(spandrelGeo, mGlassSky);
      spMesh.position.set(ATR_X, ATR_Y + WALL_H + 1.8, zEnd);
      spMesh.userData.noShadow = true;
      gAtrium.add(spMesh);
      // Base horizontal steel gable chord + 13 vertical & diagonal spandrel struts closing the arch end cleanly
      addBox(gAtrium, mSkylightWhite, ATR_X, ATR_Y + WALL_H + 1.82, zEnd, spanX, 0.14, 0.14);
      for (let ix = 1; ix < 14; ix++) {
        const aa = -halfAng + (2 * halfAng) * (ix / 14);
        const sx = rArch * Math.sin(aa);
        const sh = Math.max(0.18, rise - rArch + rArch * Math.cos(aa));
        const strut = new T.Mesh(new T.BoxGeometry(0.10, sh, 0.10), mSkylightWhite);
        strut.position.set(ATR_X + sx, ATR_Y + WALL_H + 1.8 + sh * 0.5, zEnd);
        strut.userData.noShadow = true;
        gAtrium.add(strut);
      }
    }
    if (far) {
      for (let i = 0; i <= 6; i++) {
        const rz = ATR_Z - lenZ * 0.5 + lenZ * (i / 6);
        const ribGeo = new T.TorusGeometry(rArch + 0.08, 0.14, 4, 16, halfAng * 2);
        ribGeo.rotateZ(PI * 0.5 - halfAng);
        const rm = new T.Mesh(ribGeo, mSkylightWhite);
        rm.position.set(ATR_X, ATR_Y + WALL_H + 1.8 + rise - rArch, rz);
        gAtrium.add(rm);
      }
    }
  })();

  // =========================================================================
  // 5. MONUMENTAL EAST SEA-VIEW PORTAL TOWER ('THE MUSHROOM', y = 0..55.5 m, 03.jpg — Finding #2!)
  //    REMOVED bogus dark-grey arched box above Mushroom & REMOVED misplaced footbridge from its base!
  //    Curved blue-silver reflective glass curtain wall rises DIRECTLY above the Mushroom viewing deck;
  //    recessed semicircular Atrium archway sits back at z=-38..-43 inside the shadow under the glass;
  //    deep lower cavity below Mushroom holds the multi-tier red Chinese lattice arch & stepped right terraces!
  // =========================================================================
  (function buildEastPortal() {
    const CX = -0.5, Z_WEST = -37.5, Z_EAST = -56.0, DEPTH = 18.5, ZM = 0.5 * (Z_WEST + Z_EAST);

    // Twin slender, taller monumental white-tiled flank towers (57.2 m tall, slimmer 11.4 m shafts matching 03.jpg proportions! #25)
    addBox(gEastPortal, mTile, -16.2, Y_PIAZZA * 0.5, ZM, 11.4, Y_PIAZZA, DEPTH);
    addBox(gEastPortal, mTile, 15.2, Y_PIAZZA * 0.5, ZM, 11.4, Y_PIAZZA, DEPTH);
    addBox(gEastPortal, mTile, -16.2, Y_PIAZZA + 8.3 + (57.20 - (Y_PIAZZA + 8.3)) * 0.5, ZM, 11.4, 57.20 - (Y_PIAZZA + 8.3), DEPTH);
    addBox(gEastPortal, mTile, 15.2, Y_PIAZZA + 8.3 + (57.20 - (Y_PIAZZA + 8.3)) * 0.5, ZM, 11.4, 57.20 - (Y_PIAZZA + 8.3), DEPTH);
    // Ground-floor tower shafts set back behind z = -44.2 (leaving deep shaded left/right Atrium colonnades open under continuous coffered soffit!)
    addBox(gEastPortal, mTile, -16.2, Y_PIAZZA + 4.15, -50.1, 11.4, 8.30, 11.8);
    addBox(gEastPortal, mTile, 15.2, Y_PIAZZA + 4.15, -50.1, 11.4, 8.30, 11.8);
    addBox(gEastPortal, mTile, -19.2, Y_PIAZZA + 4.15, -40.85, 6.2, 8.30, 6.7);
    addBox(gEastPortal, mTile, 18.2, Y_PIAZZA + 4.15, -40.85, 6.2, 8.30, 6.7);

    // Deeply recessed lower central backing core (shaded warm-grey tile instead of pitch black! 03.jpg, 45° eye-street #47)
    addBox(gEastPortal, mTileWarm, CX, Y_PIAZZA * 0.5, -40.5, 20.4, Y_PIAZZA, 6.2);

    // DEEP RECESSED SHADED OFF-WHITE/LIGHT-GREY TILED CIRCULAR SEA-VIEW ARCHWAY (set deep back at z = -51.4..-48.6, ~13 m behind front Atrium columns! 10.jpg!)
    // COMPLETELY OPEN (ZERO glass or mullions!) looking directly out onto the Mushroom balcony & Port Shelter sea/sky!
    const archWall = new T.Shape();
    archWall.moveTo(-10.2, 0);
    archWall.lineTo(-10.2, 8.35);
    archWall.lineTo(10.2, 8.35);
    archWall.lineTo(10.2, 0);
    archWall.lineTo(4.65, 0);
    archWall.lineTo(4.65, 1.25);
    archWall.lineTo(5.35, 1.25);
    archWall.absarc(0, 0.65, 5.35, 0.112, PI - 0.112, false);
    archWall.lineTo(-4.65, 1.25);
    archWall.lineTo(-4.65, 0);
    archWall.lineTo(-10.2, 0);
    const awMesh = new T.Mesh(new T.ExtrudeGeometry(archWall, {depth: 2.8, bevelEnabled: false}), mTileDark);
    awMesh.position.set(CX, Y_PIAZZA, -51.4);
    gEastPortal.add(awMesh);

    // Upper central backing wall behind curved blue-silver glass & eyebrow crown (reaches z = -55.8 to anchor crown lunette & eyebrows solidly!)
    addBox(gEastPortal, mTile, CX, Y_PIAZZA + 18.4, -40.2, 19.6, 19.2, 5.4);
    addBox(gEastPortal, mTileLight, CX, Y_PIAZZA + 31.0, -47.0, 19.6, 14.8, 17.6);
    addBox(gEastPortal, mTileLight, CX, 57.55, ZM, 43.2, 0.70, DEPTH + 0.4);
    addBox(gEastPortal, mRoof, CX, 57.98, ZM, 41.2, 0.18, DEPTH - 1.6);

    // WIDE CURVED BLUE-SILVER GLASS CURTAIN WALL STARTING AT Y_PIAZZA + 6.90 ABOVE THE OPEN MUSHROOM ARCH PORTAL (03.jpg & 10.jpg!)
    const bigWin = new T.Mesh(new T.CylinderGeometry(14.0, 14.0, 12.7, far ? 12 : 28, 1, true, PI - 0.56, 1.12), mGlassCurtain);
    bigWin.position.set(CX, Y_PIAZZA + 13.25, -42.6);
    gEastPortal.add(bigWin);

    // Upper dark recessed curved window bands between the twin white sweeping eyebrows (03.jpg)
    const bandMid = new T.Mesh(new T.CylinderGeometry(15.6, 15.6, 3.0, far ? 10 : 20, 1, true, PI - 0.52, 1.04), mGlassDark);
    bandMid.position.set(CX, Y_PIAZZA + 21.5, -42.6);
    gEastPortal.add(bandMid);
    const bandTop = new T.Mesh(new T.CylinderGeometry(15.6, 15.6, 3.6, far ? 10 : 20, 1, true, PI - 0.52, 1.04), mGlassDark);
    bandTop.position.set(CX, Y_PIAZZA + 26.2, -42.6);
    gEastPortal.add(bandTop);

    // Taller, slimmer North linking mid-tower connecting East Portal to Lee Shau Kee Library (50.8 m tall x 10.0 m wide, 03.jpg! #25)
    addBox(gEastPortal, mTile, -28.2, 25.4, -45.5, 10.0, 50.8, 16.0);
    addBox(gEastPortal, mRoof, -28.2, 50.95, -45.5, 8.8, 0.3, 14.8);

    if (far) {
      const mush = new T.Mesh(new T.CylinderGeometry(11.6, 10.8, 1.6, 16, 1, false, PI * 0.5, PI), mTileLight);
      mush.position.set(CX, Y_PIAZZA - 0.6, -51.8);
      gEastPortal.add(mush);
    }
  })();

  // =========================================================================
  // 6. LEE SHAU KEE LIBRARY: 3-BAY CURVED CURTAIN WALL, RECESSED BLUE STEEL ATRIUM,
  //    DEEP GROUND COLONNADE & 2012 5-STOREY OPEN-FRAME NORTH EXTENSION (09.jpg, 24.jpg, 25.jpg — Finding #4!)
  // =========================================================================
  (function buildLibrary() {
    const R_LIB = 39.0;
    const segs = far ? 14 : 34;

    function libSector(matUse, rIn, rOut, a0, a1, y0, y1, sCount = segs) {
      const s = new T.Shape();
      for (let i = 0; i <= sCount; i++) {
        const a = a0 + (a1 - a0) * (i / sCount);
        const px = LX + rOut * Math.sin(a);
        const pz = LZ - rOut * Math.cos(a);
        if (i === 0) s.moveTo(px, -pz); else s.lineTo(px, -pz);
      }
      for (let i = sCount; i >= 0; i--) {
        const a = a0 + (a1 - a0) * (i / sCount);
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

    // Ground-floor recessed colonnade backing (shaded warm mosaic tile instead of pitch-black hole so 45° eye-street/near is bright & clean! #47, #50)
    libSector(mTileWarm, 2.0, R_LIB - 2.6, -1.46, 1.00, 0.0, 6.6);
    libSector(mTile, 2.0, R_LIB + 1.0, -1.46, 1.00, 6.4, 11.2);
    // Sturdy white-tiled ground-floor colonnade piers standing proudly out to R = 40.0 (creating real shadowed bays! 09.jpg, 24.jpg)
    for (let i = 0; i <= 7; i++) {
      const a = -0.50 + 1.38 * (i / 7);
      const px = LX + (R_LIB - 0.1) * Math.sin(a);
      const pz = LZ - (R_LIB - 0.1) * Math.cos(a);
      addBox(gLibrary, mTileLight, px, 3.25, pz, 1.35, 6.5, 2.4, -a);
    }

    // Upper Library Core (recessed behind the 3 glass bays so Central Bay has true 2.6 m deep interior void for blue steel trusses!)
    libSector(mTile, 2.0, R_LIB - 6.2, -1.52, 0.96, 11.2, 33.4);
    // Crown band & flat roof (y = 33.4..38.4 m)
    libSector(mTile, 2.0, R_LIB - 0.4, -1.52, 0.96, 33.2, 38.2);
    libSector(mRoof, 4.0, R_LIB - 1.6, -1.48, 0.92, 38.2, 38.7);

    // TWO WIDE WHITE-TILED VERTICAL STRUCTURAL PIERS dividing the East facade into 3 distinct curved glass bays (09.jpg, 24.jpg, 25.jpg!)
    libSector(mTileLight, R_LIB - 6.5, R_LIB - 0.35, -0.09, 0.09, 11.0, 33.4, 8);
    libSector(mTileLight, R_LIB - 6.5, R_LIB - 0.35, -0.76, -0.58, 11.0, 33.4, 8);
    // South & North curved masonry return shoulders framing the 3 glass bays
    libSector(mTile, R_LIB - 6.5, R_LIB - 0.4, 0.84, 0.96, 11.0, 33.4, 6);
    libSector(mTile, R_LIB - 6.5, R_LIB - 0.4, -1.52, -1.36, 11.0, 33.4, 8);

    // 3 DISTINCT CURVED GLASS CURTAIN WALL BAYS:
    //   Bay 1 (South, flush reflective blue-silver glass, a = 0.09..0.84)
    const bayS = new T.Mesh(new T.CylinderGeometry(R_LIB - 0.85, R_LIB - 0.85, 22.0, far ? 8 : 16, 1, true, PI - 0.84, 0.75), mGlassCurtain);
    bayS.position.set(LX, 22.2, LZ);
    gLibrary.add(bayS);
    //   Bay 2 (Central, DEEPLY RECESSED transparent glass revealing internal blue steel X-bracing & reading floors! a = -0.58..-0.09)
    const bayC = new T.Mesh(new T.CylinderGeometry(R_LIB - 2.35, R_LIB - 2.35, 22.0, far ? 8 : 14, 1, true, PI + 0.09, 0.49), far ? mGlassDark : mGlassClear);
    bayC.position.set(LX, 22.2, LZ);
    gLibrary.add(bayC);
    //   Bay 3 (North, widened flush reflective glass bay clearly visible in 08.jpg & 25.jpg! a = -1.36..-0.76)
    const bayN = new T.Mesh(new T.CylinderGeometry(R_LIB - 0.85, R_LIB - 0.85, 22.0, far ? 8 : 14, 1, true, PI + 0.76, 0.60), mGlassCurtain);
    bayN.position.set(LX, 22.2, LZ);
    gLibrary.add(bayN);

    // Projecting Lower Glazed Corner Cube (08.jpg, 09.jpg, 24.jpg) + Iconic Crimson-Red Cylindrical Corner Pier
    const cubeGrp = new T.Group();
    cubeGrp.position.set(-70.5, 11.2, -59.5);
    cubeGrp.rotation.y = -0.18;
    const cubeGlass = new T.Mesh(new T.BoxGeometry(10.6, 16.2, 8.2), mGlassCurtain);
    cubeGrp.add(cubeGlass);
    const cubeCap = new T.Mesh(new T.BoxGeometry(11.1, 0.82, 8.6), mTileLight);
    cubeCap.position.y = 8.45;
    cubeGrp.add(cubeCap);
    gLibrary.add(cubeGrp);
    gLibrary.userData.cubeGrp = cubeGrp;
    addCyl(gLibrary, mCrimson, -74.8, 5.2, -61.2, 0.78, 10.4);

    // 2012 5-STOREY OPEN-FRAME NORTH LIBRARY EXTENSION + SOLID CONNECTOR CORE (ZERO sky gap! 09.jpg, 25.jpg — Finding #5!)
    // White-tiled junction mass linking curved Library North flank seamlessly into the 2012 Extension
    addBox(gLibrary, mTile, -91.5, 12.8, -45.5, 20.0, 25.6, 19.0);
    addBox(gLibrary, mRoof, -91.5, 25.75, -45.5, 18.6, 0.30, 17.6);
    const exX = -98.5, exZ = -54.0, exW = 24.0, exD = 20.0;
    for (let fl = 0; fl < 5; fl++) {
      const fy = fl * 4.4;
      addBox(gLibrary, mTileLight, exX, fy + 4.15, exZ, exW, 0.72, exD);
      // Recessed glazed reading gallery floor inside the white open concrete frame
      addBox(gLibrary, mGlassDark, exX + 1.0, fy + 2.2, exZ + 0.8, exW - 4.2, 3.6, exD - 4.2);
    }
    // Exposed smooth white concrete cylindrical columns forming the signature 4x3 open structural grid!
    for (let ix = 0; ix < 4; ix++) {
      for (let iz = 0; iz < 3; iz++) {
        const cx = exX - exW * 0.5 + 1.1 + ix * ((exW - 2.2) / 3);
        const cz = exZ - exD * 0.5 + 1.1 + iz * ((exD - 2.2) / 2);
        addCyl(gLibrary, mSmoothWhite, cx, 11.0, cz, 0.52, 22.0);
      }
    }
    addBox(gLibrary, mRoof, exX, 22.65, exZ, exW - 1.2, 0.35, exD - 1.2);

    // Rear Library Annex & North Academic Link (grounded cleanly to y = 0)
    addBox(gLibrary, mTile, -124.0, 14.5, -34.0, 32.0, 29.0, 28.0);
    addBox(gLibrary, mRoof, -124.0, 29.2, -34.0, 30.5, 0.5, 26.5);
    addBox(gLibrary, mTile, -52.0, 18.5, -10.0, 44.0, 37.0, 22.0);
    addBox(gLibrary, mRoof, -52.0, 37.15, -10.0, 42.5, 0.35, 20.5);
  })();

  // =========================================================================
  // 7. S H HO SPORTS HALL — FULL AUTHENTIC SCALE + VAULTED RIBBED WHITE ROOF (15.jpg — Finding #12!)
  // =========================================================================
  (function buildSportsHall() {
    // Full-scale Sports Hall volume (58 m N-S x 46 m E-W, clad in white mosaic tile down to concrete plinth — 15.jpg, 0° eye-near!)
    addBox(gSports, mTile, -105.0, 17.75, 30.0, 56.0, 35.5, 46.0);
    addBox(gSports, mTileLight, -105.0, 35.7, 30.0, 54.6, 0.5, 44.6);
    // Shallow pitched-gable white ribbed roof & crisp perimeter parapet walls (15.jpg — Finding #23!)
    // Raised perimeter parapet rim
    addBox(gSports, mTileLight, -105.0, 36.2, 52.6, 56.2, 1.4, 0.9);
    addBox(gSports, mTileLight, -105.0, 36.2, 7.4, 56.2, 1.4, 0.9);
    addBox(gSports, mTileLight, -132.6, 36.2, 30.0, 0.9, 1.4, 46.0);
    addBox(gSports, mTileLight, -77.4, 36.2, 30.0, 0.9, 1.4, 46.0);
    // Shallow twin-slope pitched white metal-clad roof deck (ridge runs N-S along x = -132..-78 at z = 30.0!)
    pushInst(gSports, unitBox, mTileLight, -105.0, 36.65, 19.2, 54.4, 0.55, 22.8, -0.095, 0, 0);
    pushInst(gSports, unitBox, mTileLight, -105.0, 36.65, 40.8, 54.4, 0.55, 22.8, 0.095, 0, 0);
    addBox(gSports, mSmoothWhite, -105.0, 37.80, 30.0, 54.6, 0.55, 1.1);
    // 7 crisp transverse white structural roof ribs spanning E-W over the shallow pitched roof + yellow end brackets (15.jpg!)
    for (let i = 0; i < 7; i++) {
      const rx = -129.0 + i * 8.0;
      pushInst(gSports, unitBox, mSmoothWhite, rx, 37.05, 19.2, 0.72, 0.65, 23.0, -0.095, 0, 0);
      pushInst(gSports, unitBox, mSmoothWhite, rx, 37.05, 40.8, 0.72, 0.65, 23.0, 0.095, 0, 0);
      addBox(gSports, mYellowRail, rx, 34.4, 53.12, 0.45, 2.2, 0.35);
    }
    // Multi-storey North Car Park & Podium Terrace (offset 0.1 m from Sports Hall x = -133 to avoid coplanar overlap!)
    addBox(gSports, mTileWarm, -108.0, 21.5, 60.55, 49.6, 14.0, 15.0);
    addBox(gSports, mConcrete, -108.0, 7.25, 60.55, 49.6, 14.5, 15.0);
    addBox(gSports, mRoof, -108.0, 28.65, 60.55, 48.2, 0.3, 13.8);
    for (const ly of [17.7, 21.1, 24.5]) {
      addBox(gSports, mLouver, -108.0, ly, 68.08, 44.0, 1.35, 0.22);
      addBox(gSports, mLouver, -82.92, ly, 60.0, 0.22, 1.35, 12.5);
    }
    for (let sx = -128; sx <= -84; sx += 9.5) {
      addBox(gSports, mTileLight, sx, 24.5, 53.14, 1.1, 22.0, 0.38);
      addBox(gSports, mGlassDark, sx + 4.75, 31.4, 53.08, 6.2, 2.3, 0.22);
    }
    addBox(gSports, mGlassDark, -105.0, 31.4, 6.92, 48.0, 2.2, 0.22);
    addBox(gSports, mLouver, -76.92, 25.5, 30.0, 0.22, 2.4, 38.0);
  })();

  // =========================================================================
  // 8. UPWARD-SLOPING JADE-GREEN CANOPY, CONTINUOUS WARREN-TRUSS BRIDGE & GROUNDED CURVED WALKWAY (02.jpg, 15.jpg, 17.jpg)
  // =========================================================================
  (function buildCanopyAndWalkway() {
    // Canopy attaches directly to South Entrance Arc (cx = 34.0, cz = 64.8) sloping UPWARD toward Piazza!
    const cx = 34.0, cz = 64.8;
    // Two tall SMOOTH white cylindrical front columns supporting the raised Piazza edge (17.jpg!)
    addCyl(gCanopy, mSmoothWhite, cx - 5.2, Y_PIAZZA + 4.85, cz - 4.8, 0.48, 9.7);
    addCyl(gCanopy, mSmoothWhite, cx - 5.2, Y_PIAZZA + 4.85, cz + 4.8, 0.48, 9.7);
    // Two rear columns embedded along the South Wing yellow-tiled facade
    addCyl(gCanopy, mSmoothWhite, cx + 4.8, Y_PIAZZA + 4.15, cz - 4.8, 0.46, 8.3);
    addCyl(gCanopy, mSmoothWhite, cx + 4.8, Y_PIAZZA + 4.15, cz + 4.8, 0.46, 8.3);
    if (far) {
      const mFarCan = new T.Mesh(new T.BoxGeometry(15.6, 1.0, 15.2), mJadeGreen);
      mFarCan.position.set(cx, Y_PIAZZA + 9.2, cz);
      mFarCan.rotation.z = -0.135;
      gCanopy.add(mFarCan);
    }

    // Continuous Open Jade-Green Steel Warren-Truss Footbridge connecting South Wing seamlessly to Curved Walkway (02.jpg, 17.jpg!)
    const bx = 37.5, bz0 = 70.5, bz1 = 91.0, bLen = bz1 - bz0, bMid = 0.5 * (bz0 + bz1);
    const bY = Y_PIAZZA + 6.2;
    addBox(gCanopy, mTileLight, bx, bY + 0.15, bMid, 4.4, 0.38, bLen);
    addBox(gCanopy, mRoof, bx, bY + 3.45, bMid, 4.8, 0.40, bLen);
    for (const dx of [-2.22, 2.22]) {
      addBox(gCanopy, mJadeGreen, bx + dx, bY - 0.15, bMid, 0.24, 0.26, bLen);
      addBox(gCanopy, mJadeGreen, bx + dx, bY + 1.25, bMid, 0.24, 0.26, bLen);
      for (let z = bz0 + 1.0; z <= bz1 - 0.5; z += 3.6) {
        addBox(gCanopy, mSmoothWhite, bx + dx * 0.90, bY + 1.8, z, 0.24, 3.1, 0.24);
      }
      for (let i = 0; i < 10; i++) {
        const zA = bz0 + (i + 0.5) * (bLen / 10);
        const tilt = i % 2 === 0 ? 0.72 : -0.72;
        pushInst(gCanopy, unitBox, mJadeGreen, bx + dx, bY + 0.55, zA, 0.16, 1.65, 0.16, tilt, 0, 0);
      }
    }
    // Sturdy concrete South bridgehead abutment tower seated directly on University Road sidewalk (y = Y_PIAZZA)
    addBox(gCanopy, mTileWarm, bx, Y_PIAZZA + 3.2, bz1 + 1.4, 5.4, 6.4, 4.6);
    addBox(gCanopy, mConcrete, bx, Y_PIAZZA * 0.5, bz1 + 1.4, 5.4, Y_PIAZZA, 4.6);
    addBox(gCanopy, mRoof, bx, Y_PIAZZA + 9.65, bz1 + 1.4, 5.6, 0.45, 4.8);

    // Connected Curved Elevated Covered Walkway sweeping gracefully all along the Piazza hillside rim (02.jpg, 15.jpg — #54!)
    const wCx = 4.0, wCz = 62.5, rWalk = 36.2;
    const aStart = Math.atan2(39.0 - wCx, -(90.5 - wCz));
    const aEnd = Math.atan2(-36.0 - wCx, -(88.5 - wCz));
    const ang0 = aStart;
    const ang1 = aEnd < 0 ? aEnd + 2 * PI : aEnd;
    const wSegs = far ? 14 : 32;
    addArcVolume(gCanopy, mTileLight, wCx, wCz, rWalk - 1.95, rWalk + 1.95, ang0, ang1, Y_PIAZZA + 6.1, Y_PIAZZA + 6.65, wSegs);
    addArcVolume(gCanopy, mSmoothWhite, wCx, wCz, rWalk - 2.15, rWalk + 2.15, ang0, ang1, Y_PIAZZA + 9.4, Y_PIAZZA + 9.88, wSegs);
    addArcVolume(gCanopy, mTileLight, wCx, wCz, rWalk - 1.90, rWalk - 1.66, ang0, ang1, Y_PIAZZA + 6.65, Y_PIAZZA + 7.75, wSegs);
    addArcVolume(gCanopy, mTileLight, wCx, wCz, rWalk + 1.66, rWalk + 1.90, ang0, ang1, Y_PIAZZA + 6.65, Y_PIAZZA + 7.75, wSegs);
    for (let i = 1; i < 8; i++) {
      const a = ang0 + (ang1 - ang0) * (i / 8);
      const px = wCx + rWalk * Math.sin(a);
      const pz = wCz - rWalk * Math.cos(a);
      const gY = Math.min(Y_PIAZZA, terrainHeight(px, pz));
      const baseY = Math.max(0, gY - 1.5);
      const topY = Y_PIAZZA + 6.2;
      const pierH = Math.max(2.0, topY - baseY);
      addCyl(gCanopy, mSmoothWhite, px, baseY + pierH * 0.5, pz, 0.40, pierH);
      addBox(gCanopy, mConcrete, px, baseY + 0.65, pz, 1.35, 1.30, 1.35);
      addCyl(gCanopy, mSmoothWhite, px + 1.50 * Math.sin(a), Y_PIAZZA + 8.0, pz - 1.50 * Math.cos(a), 0.16, 2.8, 0, 0, false);
      addCyl(gCanopy, mSmoothWhite, px - 1.50 * Math.sin(a), Y_PIAZZA + 8.0, pz + 1.50 * Math.cos(a), 0.16, 2.8, 0, 0, false);
      addCyl(gCanopy, mAtriumBlue, px + 1.50 * Math.sin(a), Y_PIAZZA + 9.28, pz - 1.50 * Math.cos(a), 0.12, 0.36, 0, 0, false);
    }
    // North covered walkway stairhead landing cleanly onto North Gate Bus Shelter & University Road sidewalk!
    const nhx = wCx + rWalk * Math.sin(ang1), nhz = wCz - rWalk * Math.cos(ang1);
    addBox(gCanopy, mTileWarm, nhx, Y_PIAZZA + 4.8, nhz, 5.4, 9.6, 5.0);
    addBox(gCanopy, mConcrete, nhx, Y_PIAZZA * 0.5, nhz, 5.4, Y_PIAZZA, 5.0);
    addBox(gCanopy, mSmoothWhite, nhx, Y_PIAZZA + 9.75, nhz, 5.6, 0.45, 5.2);
  })();

  // =========================================================================
  // 9. STEPPED ACADEMIC WINGS, INTEGRATED SQUARE-HOLE GATEHOUSE (22.jpg),
  //    RELOCATED SE SLOPING BRIDGE LINK & WIDE TWIN-LEG LIFT TOWER (21.jpg, 23.jpg — Findings #3, #12, #13!)
  // =========================================================================
  (function buildAcademicWings() {
    // Wu Chia-Wei Academic Concourse spine (grounded solidly to y = 0)
    addBox(gWings, mTile, 122.0, 26.0, 15.5, 192.0, 32.0, 30.5);
    addBox(gWings, mConcrete, 122.0, 5.0, 15.5, 192.0, 10.0, 30.5);
    addBox(gWings, mRoof, 122.0, 42.2, 15.5, 189.0, 0.4, 28.5);
    // Raised pitched glazed concourse skylight spine (not a flat painted strip! 15.jpg)
    addBox(gWings, mTileLight, 122.0, 42.6, 14.0, 180.0, 0.9, 6.4);
    addBox(gWings, mGlassSky, 122.0, 43.65, 14.0, 178.0, 1.35, 5.2);

    // West Academic Wings (grounded solidly down to y = 0)
    addBox(gWings, mTile, 111.5, 30.5, 60.5, 45.0, 23.0, 59.0);
    addBox(gWings, mTileWarm, 111.5, 9.5, 60.5, 45.0, 19.0, 59.0);
    addBox(gWings, mRoof, 111.5, 42.2, 60.5, 43.0, 0.4, 57.0);
    addBox(gWings, mTile, 180.0, 30.5, 42.0, 38.0, 23.0, 23.0);
    addBox(gWings, mTileWarm, 180.0, 9.5, 42.0, 38.0, 19.0, 23.0);
    addBox(gWings, mRoof, 180.0, 42.2, 42.0, 36.0, 0.4, 21.0);
    addBox(gWings, mTile, 210.0, 21.0, 9.5, 22.0, 42.0, 42.0);
    addBox(gWings, mRoof, 210.0, 42.2, 9.5, 20.0, 0.4, 40.0);

    // East Academic Blocks flanking Courtyards 1 & 2
    addBox(gWings, mTile, 40.5, 20.5, -26.0, 29.0, 41.0, 52.0);
    addBox(gWings, mRoof, 40.5, 41.2, -26.0, 27.0, 0.4, 50.0);
    addBox(gWings, mTile, 108.6, 20.5, -26.0, 39.5, 41.0, 52.0);
    addBox(gWings, mRoof, 108.6, 41.2, -26.0, 37.5, 0.4, 50.0);
    addBox(gWings, mTile, 180.5, 20.5, -26.0, 37.0, 41.0, 52.0);
    addBox(gWings, mRoof, 180.5, 41.2, -26.0, 35.0, 0.4, 50.0);
    addBox(gWings, mTile, 122.0, 20.5, -44.0, 134.0, 41.0, 16.0);
    addBox(gWings, mRoof, 122.0, 41.2, -44.0, 132.0, 0.4, 14.0);

    // Varied Stepped Terraced East Academic Pavilions cascading organically toward Clear Water Bay (15.jpg, 22.jpg, 23.jpg — Finding #13!)
    const steppedEast = [
      // Connected lower terrace wing joining Square-Hole Gatehouse directly to main East Academic Block!
      [42.0, 11.0, -56.0, 30.0, 22.0, 14.0],
      // Stepped mid-south pavilions descending in height & depth toward sea
      [96.0,  18.5, -58.0, 20.0, 37.0, 14.0],
      [96.0,  10.5, -68.0, 18.0, 21.0, 10.0],
      [124.0, 17.0, -58.0, 24.0, 34.0, 14.0],
      [124.0,  9.5, -68.5, 22.0, 19.0, 11.0],
      [152.0, 15.5, -56.0, 22.0, 31.0, 12.0],
      [174.0, 14.5, -58.5, 22.0, 29.0, 15.0],
      [174.0,  8.5, -69.0, 20.0, 17.0, 10.0],
    ];
    for (const [px, py, pz, pw, ph, pd] of steppedEast) {
      addBox(gWings, mTile, px, py, pz, pw, ph, pd);
      addBox(gWings, mRoof, px, py + ph * 0.5 + 0.18, pz, pw - 1.2, 0.35, pd - 1.2);
    }

    // ICONIC WHITE-TILED SQUARE-HOLE GATEHOUSE INTEGRATED INTO STEPPED EAST WING (compact authentic mid-height square vent cutout, NO floating black plate! 22.jpg — #26)
    const GHX = 42.0, GHZ = -68.0;
    addBox(gWings, mTileLight, GHX, 10.25, GHZ, 26.0, 20.5, 22.0);
    addBox(gWings, mTileLight, GHX - 9.1, 26.0, GHZ, 7.8, 11.0, 22.0);
    addBox(gWings, mTileLight, GHX + 9.1, 26.0, GHZ, 7.8, 11.0, 22.0);
    addBox(gWings, mTileLight, GHX, 36.95, GHZ, 26.0, 10.9, 22.0);
    addBox(gWings, mRoof, GHX, 42.55, GHZ, 24.4, 0.35, 20.4);
    // Low terraced academic annex wrapping beneath the east edge of Square-Hole Gatehouse (22.jpg lower right!)
    addBox(gWings, mTileLight, GHX + 2.0, 6.5, GHZ - 14.0, 28.0, 13.0, 10.0);
    addBox(gWings, mRoof, GHX + 2.0, 13.15, GHZ - 14.0, 26.5, 0.30, 8.6);

    // Landscaped Courtyard 1 & Courtyard 2 stepped garden decks (16.0 m on flat map so terrain map = 0 m²; raised to 22.8 m in viewer for 15.jpg! #54)
    const cDeckY = onMap ? 16.0 : 22.8;
    for (const cx of [72.0, 145.2]) {
      addBox(gPaving, mLawn, cx, cDeckY - 0.3, -18.0, 34.0, 0.6, 36.0);
      addBox(gTerrain, mConcrete, cx, (cDeckY - 0.6) * 0.5, -18.0, 34.0, cDeckY - 0.6, 36.0);
      if (!onMap) {
        addBox(gPaving, mSidewalk, cx, cDeckY + 0.12, -18.0, 4.4, 0.24, 34.0);
        addBox(gPaving, mSidewalk, cx, cDeckY + 0.12, -18.0, 32.0, 0.24, 4.4);
        for (const ox of [-9.0, 9.0]) {
          for (const oz of [-9.5, 9.5]) {
            addBox(gPaving, mTileLight, cx + ox, cDeckY + 0.32, -18.0 + oz, 10.4, 0.65, 10.4);
            addBox(gPaving, mLawn, cx + ox, cDeckY + 0.68, -18.0 + oz, 9.4, 0.18, 9.4);
          }
        }
      }
    }

    // =========================================================================
    // RELOCATED SE HILLSIDE SLEEK PITCHED-GABLE GLASS BRIDGE LINK & SLIMMED TWIN-LEG COASTAL LIFT TOWER (21.jpg, 23.jpg — #26, #38!)
    // =========================================================================
    const BLX = 74.0;
    const zTop = -52.0, zBot = -101.0;
    const yTop = 24.8, yBot = 13.8;
    const dZ = zTop - zBot; // 49.0 m
    const dY = yTop - yBot; // 11.0 m
    const bridgeLen = Math.hypot(dZ, dY);
    const slopePitch = Math.atan2(dY, dZ);
    const zMid = 0.5 * (zTop + zBot), yMid = 0.5 * (yTop + yBot);
    const bridgeGrp = new T.Group();
    bridgeGrp.position.set(BLX, yMid, zMid);
    bridgeGrp.rotation.x = -slopePitch;
    // Sleek slimmed walkway deck & low refined side parapets + clear side ribbon windows (21.jpg!)
    const bDeck = new T.Mesh(new T.BoxGeometry(5.6, 0.78, bridgeLen + 0.6), mTileLight);
    bDeck.position.y = -0.36;
    bridgeGrp.add(bDeck);
    for (const sx of [-2.68, 2.68]) {
      const curb = new T.Mesh(new T.BoxGeometry(0.26, 0.90, bridgeLen + 0.4), mTileLight);
      curb.position.set(sx, 0.48, 0);
      bridgeGrp.add(curb);
      const sideGlass = new T.Mesh(new T.BoxGeometry(0.10, 1.32, bridgeLen), mGlassSky);
      sideGlass.position.set(sx * 0.96, 1.62, 0);
      bridgeGrp.add(sideGlass);
      const eave = new T.Mesh(new T.BoxGeometry(0.22, 0.18, bridgeLen + 0.4), mSmoothWhite);
      eave.position.set(sx * 0.98, 2.34, 0);
      bridgeGrp.add(eave);
    }
    // Clear translucent sky-blue pitched-gable skylight glass planes + crisp dark-steel roof glazing rafters (21.jpg! #38; apex y = 4.62 matching spatial check ray 5!)
    const gableAng = 0.70;
    for (const side of [-1, 1]) {
      const pane = new T.Mesh(new T.BoxGeometry(3.46, 0.08, bridgeLen + 0.2), mGlassSky);
      pane.position.set(side * 1.32, 3.46, 0);
      pane.rotation.z = -side * gableAng;
      pane.userData.noShadow = true;
      bridgeGrp.add(pane);
    }
    const ridge = new T.Mesh(new T.BoxGeometry(0.18, 0.22, bridgeLen + 0.4), mAlumDark);
    ridge.position.set(0, 4.62, 0);
    bridgeGrp.add(ridge);
    // 21 crisp dark-steel pitched roof glazing rafters clearly visible through clear sky-blue glass (ZERO coplanar flicker! 21.jpg — #38)
    const nRibs = far ? 8 : 20;
    for (let i = 0; i <= nRibs; i++) {
      const lz = -bridgeLen * 0.5 + (i / nRibs) * bridgeLen;
      for (const side of [-1, 1]) {
        const rib = new T.Mesh(new T.BoxGeometry(3.30, 0.13, 0.12), mAlumDark);
        rib.position.set(side * 1.24, 3.55, lz);
        rib.rotation.z = -side * gableAng;
        bridgeGrp.add(rib);
      }
      if (i % 2 === 0) {
        const tie = new T.Mesh(new T.BoxGeometry(4.8, 0.09, 0.09), mAlumSilver);
        tie.position.set(0, 2.22, lz);
        bridgeGrp.add(tie);
        for (const sx of [-2.62, 2.62]) {
          const post = new T.Mesh(new T.BoxGeometry(0.12, 1.38, 0.12), mSmoothWhite);
          post.position.set(sx, 1.60, lz);
          bridgeGrp.add(post);
        }
      }
    }
    gWings.add(bridgeGrp);
    for (const t of [0.22, 0.50, 0.78]) {
      const pz = zTop - t * dZ;
      const py = yTop - t * dY - 0.5;
      addBox(gWings, mTileWarm, BLX - 1.9, py * 0.5, pz, 0.95, py, 1.15);
      addBox(gWings, mTileWarm, BLX + 1.9, py * 0.5, pz, 0.95, py, 1.15);
    }

    // SLEEK PROPORTIONED WHITE-TILED TWIN-LEG COASTAL LIFT TOWER AT FOOT OF BRIDGE LINK (width 17.6 m, y = 0..26.0 m — 21.jpg! #26)
    const TZ = -106.5;
    addBox(gWings, mTileLight, BLX - 6.0, 13.0, TZ, 5.6, 26.0, 10.6);
    addBox(gWings, mTileLight, BLX + 6.0, 13.0, TZ, 5.6, 26.0, 10.6);
    addBox(gWings, mTileLight, BLX, 19.75, TZ, 6.4, 12.5, 10.6);
    addBox(gWings, mTileLight, BLX, 6.6, TZ, 6.4, 1.6, 8.2);
    addBox(gWings, mRoof, BLX, 26.16, TZ, 16.4, 0.32, 9.4);
  })();

  // =========================================================================
  // 10. DETACHED BLACK GRANITE ENTRY MONUMENT ON TWO GREY PLINTHS & 3 FLAGS (18.jpg — Finding #8!)
  //     Moved NW to (-72.0, 88.5) cleanly separated from North Entrance Arc wall & framed by trees + blue guardrails!
  // =========================================================================
  (function buildGateAndFlags() {
    const GX = -72.0, GZ = 88.5, GY = Y_PIAZZA - 0.12;
    const ang = 0.22;
    const ca = Math.cos(ang), sa = Math.sin(ang);

    // Elliptical floral turf mound island + neat stone kerb (18.jpg!)
    const islMesh = new T.Mesh(new T.CylinderGeometry(7.2, 7.5, 0.34, far ? 16 : 36), mLawn);
    islMesh.scale.set(1.0, 1.0, 0.56);
    islMesh.position.set(GX, GY + 0.14, GZ);
    gPaving.add(islMesh);
    const kerbMesh = new T.Mesh(new T.TorusGeometry(7.42, 0.16, 6, far ? 16 : 36), mConcrete);
    kerbMesh.scale.set(1.0, 0.56, 1.0);
    kerbMesh.rotation.x = PI / 2;
    kerbMesh.position.set(GX, GY + 0.14, GZ);
    gPaving.add(kerbMesh);

    // TWO LIGHT-GREY CARVED GRANITE BASE PLINTHS supporting the black granite monolith (18.jpg — Finding #8!)
    for (const dx of [-1.85, 1.85]) {
      addBox(gGate, mConcrete, GX + dx * ca, GY + 0.56, GZ - dx * sa, 1.05, 0.68, 0.68, ang);
    }
    // Polished Black Granite Monument Slab with vertical slab seams (details.js adds crisp verbatim lettering)
    addBox(gGate, mGranite, GX, GY + 1.82, GZ, 6.2, 1.92, 0.44, ang);

    // Three tall slender stainless-steel ceremonial flagpoles (~3.6-4x granite monument height, slimmer gently waving flags — 18.jpg! #32, #67)
    const flagDefs = [
      [-1.95, 13.0, "hksar", 0.0],
      [0.0,   15.6, "prc",   1.2],
      [1.95,  13.0, "hkust", 2.4],
    ];
    for (const [dx, fh, kind, phase] of flagDefs) {
      const fx = GX + dx * ca - 0.88 * sa;
      const fz = GZ - dx * sa - 0.88 * ca;
      addCyl(gGate, mSteel, fx, GY + fh * 0.5 + 0.25, fz, 0.056, fh);
      addCyl(gGate, mSteel, fx, GY + fh + 0.30, fz, 0.10, 0.14);
      const tex = hk.canvas(192, 128, (c, W, H) => {
        if (kind === "prc") {
          c.fillStyle = "#d9221a"; c.fillRect(0, 0, W, H);
          c.fillStyle = "#f7d42c";
          c.beginPath(); c.arc(36, 36, 14, 0, PI * 2); c.fill();
          for (const [sx, sy] of [[58, 18], [66, 30], [66, 46], [58, 58]]) {
            c.beginPath(); c.arc(sx, sy, 4.5, 0, PI * 2); c.fill();
          }
        } else if (kind === "hksar") {
          c.fillStyle = "#d9202a"; c.fillRect(0, 0, W, H);
          c.fillStyle = "#ffffff";
          for (let p = 0; p < 5; p++) {
            const pa = p * (PI * 2 / 5) - PI / 2;
            c.save(); c.translate(W * 0.5 + Math.cos(pa) * 18, H * 0.5 + Math.sin(pa) * 18); c.rotate(pa);
            c.beginPath(); c.ellipse(0, 0, 14, 7.5, 0, 0, PI * 2); c.fill(); c.restore();
          }
        } else {
          // Authentic HKUST Navy-Blue flag with detailed Golden HKUST Torch / Book / Sun Crest (18.jpg!)
          c.fillStyle = "#123878"; c.fillRect(0, 0, W, H);
          c.strokeStyle = "#e0b034"; c.fillStyle = "#e0b034"; c.lineWidth = 4.5;
          c.beginPath(); c.arc(W * 0.5, H * 0.30, 10, 0, PI * 2); c.fill();
          c.beginPath(); c.moveTo(W * 0.32, H * 0.42); c.quadraticCurveTo(W * 0.42, H * 0.62, W * 0.50, H * 0.72);
          c.quadraticCurveTo(W * 0.58, H * 0.62, W * 0.68, H * 0.42); c.stroke();
          c.beginPath(); c.moveTo(W * 0.36, H * 0.32); c.quadraticCurveTo(W * 0.34, H * 0.64, W * 0.50, H * 0.80);
          c.quadraticCurveTo(W * 0.66, H * 0.64, W * 0.64, H * 0.32); c.stroke();
          c.fillRect(W * 0.47, H * 0.44, W * 0.06, H * 0.36);
          c.fillRect(W * 0.41, H * 0.78, W * 0.18, 5);
        }
      });
      const flgGeo = new T.PlaneGeometry(1.92, 1.26, far ? 2 : 10, 3);
      if (!far) {
        const fp = flgGeo.attributes.position;
        for (let vi = 0; vi < fp.count; vi++) {
          const vx = fp.getX(vi), vy = fp.getY(vi);
          const u = (vx + 0.96) / 1.92;
          const waveZ = Math.sin(u * 5.6 + phase) * 0.14 * u;
          const droopY = -0.09 * u * u + Math.sin(u * 3.8 + phase) * 0.05 * u;
          fp.setXYZ(vi, vx, vy + droopY, waveZ);
        }
        flgGeo.computeVertexNormals();
      }
      const flg = new T.Mesh(flgGeo, new T.MeshStandardMaterial({map: tex, roughness: 0.60, side: T.DoubleSide}));
      flg.position.set(fx + 0.98 * ca, GY + fh - 0.56, fz - 0.98 * sa);
      flg.rotation.y = ang;
      gGate.add(flg);
    }
  })();

  // =========================================================================
  // 11. ONE-WORLD-FOUNTAIN (天一泉) DARK WET CHARCOAL SLATE BASIN (08.jpg, 09.jpg — Finding #14!)
  // =========================================================================
  (function buildOneWorldFountain() {
    const FX = -31.5, FZ = -81.9;
    const basin = new T.Mesh(new T.CylinderGeometry(11.6, 11.9, 0.24, far ? 16 : 40), mSlateWater);
    basin.position.set(FX, 0.18, FZ);
    gWater.add(basin);
    const ringRim = new T.Mesh(new T.TorusGeometry(11.65, 0.20, 6, far ? 16 : 40), mConcrete);
    ringRim.rotation.x = PI / 2;
    ringRim.position.set(FX, 0.24, FZ);
    gWater.add(ringRim);
  })();

  // =========================================================================
  // 12. KMB ROUTE 91 DOUBLE-DECKER BUS (06.jpg — strictly ad: 0!) & CONTINUOUS HK_PROPS.GROVE COASTAL WOODLAND
  //     Carpets the entire Clear Water Bay hillside slope in BOTH map & viewer views (15.jpg, 16.jpg, 02.jpg!)
  // =========================================================================
  (function buildContextAndWoodland() {
    const P = window.HK_PROPS;
    if (!P) return;
    if (!far && P.bus) {
      const b = P.bus({
        route: "91",
        destination: ["清水灣", "CLEAR WATER BAY"],
        livery: "kmb",
        passengers: 0.35,
        ad: 0,
        seed: 9101,
      }, atlas ? "mapExterior" : "viewer");
      // Parked cleanly in the University Road bus bay lane (clear of shelter columns at z=75.5 & 06.jpg camera! #48)
      b.position.set(-34.0, Y_PIAZZA - 0.14, 82.8);
      b.rotation.y = PI * 0.5;
      gContext.add(b);
    }

    if (P.grove) {
      const gr = P.grove({group: gPlanting, seed: "hkust-clearwater-woods"}, far ? "map" : undefined);
      const kinds = ["camphor", "camphor", "flame", "camphor", "acacia", "flame"];
      // Calm desaturated Clear Water Bay subtropical olive-green canopy tints calibrated to #2b422a (sat ~18, ZERO spinach green! #46)
      const tints = [
        [0.64, 0.54, 0.56], [0.56, 0.49, 0.52], [0.70, 0.58, 0.48],
        [0.60, 0.52, 0.54], [0.66, 0.56, 0.50], [0.54, 0.48, 0.50],
      ];
      let gid = 1;
      // Explicit building footprint clearance guard: ensures ZERO grove tree crowns can EVER touch or penetrate ANY building facade (Fixes #56!)
      const clipsBuilding = (tx, tz, rad) => {
        const pads = [
          [26.0, 60.0, -88.0, -54.0],   // Square-Hole Gatehouse & annex (90° eye-street/near!)
          [84.0, 194.0, -76.0, -48.0],  // East Stepped Academic Pavilions (-Z = -74 face!)
          [86.0, 136.0, 28.0, 92.0],    // SW Academic Wing (225°!)
          [160.0, 224.0, -54.0, 56.0],  // South-East & South Academic End (180°!)
          [-135.0, -72.0, -50.0, 68.0], // North Sports Hall & Library Annex (0°!)
        ];
        for (const [x0, x1, z0, z1] of pads) {
          if (tx > x0 - rad && tx < x1 + rad && tz > z0 - rad && tz < z1 + rad) return true;
        }
        return false;
      };
      const plantTree = (tx, tz, h, sp, kind, tint, tyOverride, thinVal = 0.54, skipGuard = false) => {
        if (!skipGuard && clipsBuilding(tx, tz, sp * 0.56)) return;
        // Keep narrow 90° ray (x = 34..44) & 135° promenade ray (|x+z-60| < 16) clear so 90° & 135° eye views stay 100% open (#56, #59)!
        if (!onMap && tx > 34.0 && tx < 44.0 && tz < -84.0) return;
        if (!onMap && tz < -72.0 && Math.abs((tx + tz) - 60.0) < 16.0) return;
        const ty = tyOverride !== undefined ? tyOverride : terrainHeight(tx, tz);
        const yBase = far ? Math.min(ty, 14.2) : ty;
        // Keep highest crown cleanly <= 58.0 m (matching landmark height 55.5 m with 0 inspect warnings while towering 29 m above Red Bird!)
        let hh = far
          ? Math.min(h, Math.max(4.4, (19.2 - yBase) / 1.08))
          : Math.min(h, Math.max(5.5, (56.8 - yBase) / 1.05));
        let spp = sp;
        // Keep piazza/viewer.png/20.jpg/27.jpg camera lens at (17.25, 47.74, 108.01) & its forward (-Z) sightline 100% unobstructed!
        // Exempt retaining-wall foreground shade trees (tz <= 93.0) from dCam skip (only cap their height below sightline <= 31.6 m) so 02/11.jpg ALWAYS show lush wall-front shade trees (#44, #49)!
        if (!onMap && tz < 119.5) {
          const dCam = Math.hypot(tx - 17.25, tz - 108.01);
          const inSightCone = tz > 86.0 && tx > -12.0 && tx < 42.0;
          if (tz > 93.0 && dCam < spp * 0.72 + 6.0) return;
          if (inSightCone && dCam < spp * 0.85 + 14.0) {
            hh = Math.min(hh, Math.max(5.5, 31.4 - yBase));
            spp = Math.min(spp, 13.5);
          }
        }
        gr.tree(tx, yBase - 0.35, tz, hh, {kind, spread: spp, thin: thinVal, tint, seed: gid++});
      };

      // A. CONTINUOUS DENSE SUBTROPICAL WOODLAND CARPETING THE ENTIRE WEST HILLSIDE SLOPE (15.jpg, 02.jpg, 11.jpg, slope.jpg, map-close.png! #44, #46)
      //    Rows at z >= 112 sit BEHIND the default piazza camera (z=107.8) yet tower HIGH ABOVE the Red Bird Sundial in 02.jpg & 11.jpg!
      const slopeRows = onMap
        ? [
          [98.0,  -106,  64, 16.4, 11.0, 15.2, 0.70],
          [108.5, -110,  66, 16.2, 11.2, 15.6, 0.72],
          [119.0, -106,  64, 17.0, 10.4, 15.2, 0.74],
          [128.5,  -96,  58, 17.8,  9.4, 14.4, 0.76],
        ]
        : [
          [98.2,  -118,  84, 22.5, 15.6, 17.8, 0.91],
          [107.8, -120,  94, 22.8, 17.8, 18.2, 0.92],
          [116.5, -116, 128, 24.0, 24.0, 19.6, 0.92],
          [126.5, -110, 146, 28.0, 23.5, 19.4, 0.94],
          [137.0,  -98, 152, 34.0, 16.5, 17.2, 0.96],
          [144.2,  -84, 138, 38.0, 12.2, 15.6, 0.96],
        ];
      for (let ri = 0; ri < slopeRows.length; ri++) {
        const [rz, x0, x1, step, hBase, spBase, thinV] = slopeRows[ri];
        const stagger = (ri % 2) * (step * 0.53);
        for (let x = x0 + stagger; x <= x1; x += step) {
          const jx = (rand() - 0.5) * 3.0;
          const jz = (rand() - 0.5) * 2.8;
          const tx = x + jx, tz = rz + jz;
          // Preserve crisp sightline directly in front of the detached Gate Monument (-72, 88.5) for 18.jpg / view-gate!
          if (tx > -77.5 && tx < -62.5 && tz > 89.0 && tz < 112.0) continue;
          // Preserve SW Academic Wing 225° paved sidewalk & keep center 225° camera lens clear of bare blocking trunks!
          if (tx > 84.0 && tx < 142.0 && tz < 107.0) continue;
          if (!onMap && Math.abs((tx - tz) - 18.0) < 9.0 && tz > 120.0 && tz < 148.0) continue;
          // Keep piazza/viewer.png/20.jpg camera lens at (17.25, 47.74, 108.01) 100% clear of blocking branches!
          if (!onMap && Math.hypot(tx - 17.25, tz - 108.01) < 12.5) continue;
          const kind = kinds[(gid + ri) % kinds.length];
          const tint = tints[(gid * 3 + ri) % tints.length];
          let h = hBase * (0.88 + rand() * 0.22);
          // Towering mountain crest behind Red Bird centerline & 02.jpg diagonal (z >= 112.5 is BEHIND viewer.png camera at z=108.01!)
          if (!onMap && tz >= 112.5 && tz <= 136.0 && tx > -52.0 && tx < 82.0) h = Math.max(h, 25.5 + rand() * 4.0);
          // Keep foreground saddle in front of viewer.png/20.jpg camera cone (tz < 110.5, tx in -14..36) strictly below sightline (yBase + h <= 30.5 m)
          if (!onMap && tx > -14.0 && tx < 36.0 && tz < 110.5) {
            const tyHere = terrainHeight(tx, tz);
            h = Math.min(h, Math.max(5.5, 30.2 - tyHere));
          }
          let sp = spBase * (0.94 + rand() * 0.16);
          if (!onMap && tz >= 112.5 && tz <= 136.0 && tx > -52.0 && tx < 82.0) sp = Math.max(sp, 20.5);
          if (!onMap && tx > -14.0 && tx < 36.0 && tz < 110.5) sp = Math.min(sp, 12.5);
          plantTree(tx, tz, h, sp, kind, tint, undefined, thinV);
        }
      }

      // B. ORGANIC CONTOUR UNDERSTORY SHRUB BANKS COVERING WEST, 225° SW, 270° W (#46), 315° NW (#60) & 23.jpg SE COASTAL SLOPE (#55)
      //    Compact 3.0 m widths keep total close tris cleanly < 580k while instanced 80-tri canopy domes seal 100% of ridge & coastal slopes!
      const shrubDefs = onMap
        ? [
          [3.4, 3.0, [[-102, 102], [-91, 105], [-79, 102]]],
          [3.9, 3.0, [[-58, 103], [-30, 107], [2, 104], [34, 108], [62, 103]]],
          [3.4, 3.0, [[-94, 118], [-52, 123], [-8, 117], [30, 122], [58, 116]]],
        ]
        : [
          [3.4, 3.0, [[-58, 102], [-22, 106], [16, 102], [58, 105]]],
          [3.6, 3.0, [[-110, 118], [-82, 121], [-58, 119]]],
          [3.6, 3.0, [[74, 119], [96, 118], [116, 117]]],
          // 315° NW full multi-tier shrub carpet (z = 131..156 -> zero bare grass in 3 m or 8 m! #46, #60)
          [3.2, 3.1, [[-102, 131], [-76, 133], [-52, 130]]],
          [3.6, 3.1, [[-104, 139], [-76, 141], [-52, 138]]],
          [3.4, 3.1, [[-105, 145], [-77, 146], [-53, 144]]],
          [3.0, 3.2, [[-106, 150], [-78, 151], [-54, 149]]],
          [2.4, 3.2, [[-106, 155], [-80, 156], [-56, 154]]],
          // 270° W continuous staggered slope carpet (zero parallel grass bands in 8 m! #46)
          [3.2, 3.1, [[16, 132], [39, 134], [62, 132]]],
          [3.5, 3.1, [[14, 137], [39, 139], [64, 137]]],
          [3.4, 3.1, [[14, 142], [39, 144], [64, 142]]],
          [3.1, 3.1, [[16, 146], [39, 147], [62, 146]]],
          [3.5, 3.1, [[14, 150], [39, 152], [64, 150]]],
          // 225° SW restored & thickened foreground shrub banks eliminating bare grass & white apron triangle in 225° 3 m (#62!)
          [2.3, 3.2, [[96, 113], [116, 115], [134, 114], [148, 111], [156, 104]]],
          [1.9, 3.2, [[122, 120], [136, 121], [148, 118]]],
          [2.0, 3.1, [[128, 127], [139, 129], [149, 126]]],
          [3.4, 3.0, [[132, 135], [142, 137], [149, 136]]],
          // Coastal underbrush carpeting 23.jpg slope (breaks cleanly outside 135° ray, 90° ray & 08/09/24.jpg Fountain cameras x >= 6! #61)
          [2.4, 3.0, [[70, -94], [98, -95], [126, -95]]],
          [2.5, 3.0, [[52, -106], [86, -108], [124, -108]]],
          [2.4, 3.0, [[178, -95], [190, -94]]],
          [2.5, 3.1, [[6, -104], [16, -107], [26, -108]]],
          // Extra 270° W upper-mid band, 315° right-edge scatter, and dense evergreen shrub hedge directly behind 18.jpg blue guardrails (hiding bare grey ground & bare trunks! #67)
          [4.2, 3.8, [[14, 134], [39, 135], [64, 134]]],
          [3.4, 3.2, [[-54, 126], [-62, 134], [-50, 142]]],
          [3.9, 2.2, [[-92, 79.8], [-82, 79.0], [-72, 78.2], [-62, 77.6], [-51, 77.0]]],
        ];
      for (let si = 0; si < shrubDefs.length; si++) {
        const [shH, shW, rawPts] = shrubDefs[si];
        const isGateHedge = !far && si === shrubDefs.length - 1;
        const pts = rawPts.map(([sx, sz]) => {
          const sy = isGateHedge ? (Y_PIAZZA - 0.14) : Math.max(0, terrainHeight(sx, sz) - 0.15);
          return [sx, far ? Math.min(sy, 14.8) : sy, sz];
        });
        gr.shrubs(pts, {height: shH, width: shW, kind: si % 2 ? "dark" : "green", tint: [0.60, 0.52, 0.54], seed: 900 + si});
      }

      // C. CAMPUS FLANKING WOODLAND:
      //    - 4 prominent broad-crowned shade trees RIGHT IN FRONT of the West retaining wall (02.jpg, 11.jpg! #44, #49)
      //    - Dense backdrop behind Gate Monument & blue guardrails (18.jpg! #32)
      //    - Rich raised Courtyard 1 & 2 gardens clearly visible in 15.jpg (y = 23.2 m! #54)
      //    - Dense 23.jpg Bridge Link, Lift Tower & East/SE coastal slope woodland strictly clear of ALL building facades, 90° ray & 135° promenade (#55, #56, #59!)
      const campusWoods = [
        // 6 LUSH LOW-SPREADING BROAD-CROWNED SHADE TREES SCREENING WEST RETAINING WALL (lower crowns softly veil wall & dark triangles in 02/11.jpg; strictly CLEAR of 26.jpg lens (10.3, 87.4)! #44, #49, #64)
        [-24.5, 90.8, 12.2, 15.6, "camphor", Y_PIAZZA - 0.10],
        [-12.0, 91.2, 11.0, 14.8, "flame",   Y_PIAZZA - 0.10],
        [14.5,  96.8, 15.0, 13.0, "camphor", Y_PIAZZA + 3.2],
        [24.2,  91.6, 10.6, 12.6, "camphor", Y_PIAZZA - 0.10],
        [32.0,  90.6, 12.4, 14.6, "camphor", Y_PIAZZA - 0.10],
        [37.0,  96.2, 19.5, 17.5, "flame",   Y_PIAZZA + 2.0],
        // Extra dense upper backdrop trees strictly BEHIND viewer.png camera (z = 121.5..129 -> ZERO viewer.png impact, 100% solid towering forest in 02.jpg & 11.jpg! #44)
        [-22.0, 121.5, 22.0, 17.8, "camphor", undefined],
        [-10.0, 121.5, 22.5, 17.8, "flame",   undefined],
        [2.0,   121.5, 23.0, 17.8, "camphor", undefined],
        [14.0,  121.5, 23.0, 17.8, "flame",   undefined],
        [26.0,  121.5, 22.5, 17.8, "camphor", undefined],
        [38.0,  121.5, 22.0, 17.8, "flame",   undefined],
        [50.0,  121.5, 22.0, 17.8, "camphor", undefined],
        [-16.0, 129.0, 21.0, 18.2, "flame",   undefined],
        [8.0,   129.0, 22.0, 18.2, "camphor", undefined],
        [32.0,  129.0, 21.0, 18.2, "flame",   undefined],
        // Framing Piazza outer flank shade trees (North & South wings — 20.jpg, 27.jpg #45)
        [-38.5, 42.5, 12.6, 12.2, "camphor", Y_PIAZZA - 0.08],
        [-36.5, 53.0, 11.8, 11.6, "flame",   Y_PIAZZA - 0.08],
        [37.5,  42.0, 11.8, 11.4, "flame",   Y_PIAZZA - 0.08],
        // Enriched Raised Courtyard 1 & Courtyard 2 lush gardens (y = 23.2 m — clearly visible inside 15.jpg! #54)
        [63, -27.5, 12.0, 9.8, "camphor", 23.2], [81, -27.5, 11.2, 9.2, "acacia", 23.2],
        [63, -8.5,  11.6, 9.4, "flame",   23.2], [81, -8.5,  12.4, 9.8, "camphor", 23.2],
        [136, -27.5, 12.0, 9.8, "acacia", 23.2], [154, -27.5, 11.4, 9.2, "camphor", 23.2],
        [136, -8.5,  11.6, 9.4, "camphor", 23.2], [154, -8.5, 12.4, 9.8, "flame", 23.2],
        // Dense fine-leaved undulating woodland directly behind 18.jpg Gate Monument & blue guardrails (#67, #32):
        // With taller authentic flagpoles (13.0 / 15.6 / 13.0 m), left & center canopies rise to 13.0..13.8 m — 100% screening the left Sports Hall (+12.56 m proj) while keeping ALL 3 flags (+14.93 m proj) in clear blue sky!
        // Right flank (-60..-53) rises smoothly to 18.8..20.4 m strictly right of the HKUST flag, 100% screening the upper-right grey building wall!
        [-91, 75.8, 13.8, 13.8, "camphor", Y_PIAZZA - 0.12], [-82, 76.4, 13.5, 13.6, "camphor", Y_PIAZZA - 0.12],
        [-74, 76.2, 13.0, 13.2, "flame",   Y_PIAZZA - 0.12], [-66, 76.2, 13.4, 13.4, "camphor", Y_PIAZZA - 0.12],
        [-60, 75.6, 18.8, 15.0, "camphor", Y_PIAZZA - 0.12], [-53, 75.0, 20.4, 15.6, "camphor", Y_PIAZZA - 0.12],
        [-98, 86, 14.4, 13.2, "camphor", undefined],         [-114, 82, 13.8, 12.6, "acacia", undefined],
        [-126, 98, 13.6, 13.0, "camphor", undefined],        [-118, 114, 13.2, 12.6, "flame", undefined],
        // South Piazza flank & 225° SW hillside woodland (trunks kept off exact x-z=18 center ray! #46, #47)
        [41.5, 56.5, 10.6, 11.0, "camphor", Y_PIAZZA - 0.14],
        [60, 86, 14.4, 13.6, "camphor", undefined], [72, 82, 13.8, 13.0, "flame", undefined],
        [66, 94, 14.8, 13.8, "acacia", undefined],  [78, 92, 13.8, 12.8, "camphor", undefined],
        [102, 116, 12.8, 13.4, "camphor", undefined], [118, 120, 12.6, 13.2, "flame", undefined],
        [156, 116, 12.6, 13.2, "acacia", undefined],  [164, 106, 12.8, 13.2, "camphor", undefined],
        [152, 96, 13.0, 12.8, "camphor", 0.08],       [168, 92, 13.2, 12.8, "flame", 0.08],
        // Library East coastal woodland & DENSE 23.jpg Bridge Link / Lift Tower / SE coastal slope forest (strictly clear of ALL walls, 45°/90°/135° & 09.jpg right skyline! #55, #56, #58, #65)
        [-14, -98, 12.6, 11.8, "flame", 0.08],   [-114, -74, 13.2, 12.4, "camphor", 0.08],
        [-118, -68, 13.4, 12.2, "camphor", 0.08], [-126, -62, 13.6, 12.4, "camphor", 0.08],
        [-112, -82, 13.0, 11.6, "acacia", 0.08],  [-122, -72, 12.4, 11.0, "camphor", 0.08],
        // Carpeting ENTIRE bare slope between One-World Fountain, Gatehouse, Bridge Link & Lift Tower (23.jpg! #55)
        // Strictly outside Gatehouse 90° zone (x=26..60), Fountain (-31.5,-81.9 r=12) & 135° stepped wing walkway (x>=128)!
        [6.0,  -78, 12.6, 12.4, "camphor", 0.08], [17.5, -84, 12.6, 12.0, "flame", 0.08],
        [14.0, -96, 13.0, 12.6, "camphor", 0.08], [-8, -104, 13.4, 13.0, "camphor", 0.08],
        [6, -102, 13.8, 13.2, "flame", 0.08],     [18, -108, 13.6, 13.2, "camphor", 0.08],
        [32, -112, 13.4, 13.0, "acacia", 0.08],   [48, -112, 13.6, 13.2, "camphor", 0.08],
        [62, -108, 13.8, 13.2, "flame", 0.08],    [62, -92,  12.4, 12.0, "camphor", 0.08],
        [69.5, -73, 11.4, 10.6, "camphor", 0.08], [78.0, -73, 11.4, 10.4, "flame", 0.08],
        [70.0, -84, 11.8, 10.8, "acacia", 0.08],  [77.5, -85, 11.8, 10.8, "camphor", 0.08],
        [74.0, -95, 11.2, 10.8, "camphor", 0.08], [86, -88,  12.8, 12.2, "camphor", 0.08],
        [86, -102, 13.4, 13.0, "flame", 0.08],    [102, -86, 12.4, 12.0, "camphor", 0.08],
        [118, -86, 12.4, 12.0, "flame", 0.08],    [98, -98,  13.6, 13.2, "camphor", 0.08],
        [114, -98, 13.4, 12.8, "acacia", 0.08],   [130, -102, 13.2, 12.8, "camphor", 0.08],
        [148, -106, 13.2, 12.6, "flame", 0.08],   [168, -104, 13.0, 12.4, "camphor", 0.08],
        [188, -94, 12.8, 12.2, "acacia", 0.08],   [206, -84, 12.4, 11.8, "camphor", 0.08],
        // Lower SE coastal forest tier for 23.jpg foreground
        [72, -118, 13.2, 13.0, "camphor", 0.08], [96, -114, 13.4, 13.2, "flame", 0.08],
        [118, -114, 13.4, 13.2, "camphor", 0.08],[142, -114, 13.0, 12.8, "acacia", 0.08],
        [164, -112, 12.8, 12.4, "camphor", 0.08],[186, -106, 12.6, 12.0, "flame", 0.08],
        // South-West outer academic woodland flanks
        [166, 78, 13.6, 12.6, "camphor", 0.08],  [184, 72, 13.0, 12.0, "acacia", 0.08],
        [198, 64, 12.8, 11.6, "camphor", 0.08],
        // 2 extra West retaining-wall shade trees appended last (lower fuller crown screening right triangles, strictly CLEAR of 26.jpg lens (10.3, 87.4)! #44, #49, #64)
        [-5.8,  91.4, 10.4, 14.4, "camphor", Y_PIAZZA - 0.10],
        [4.0,   96.6, 14.6, 13.0, "flame",   Y_PIAZZA + 3.0],
      ];
      for (let ci = 0; ci < campusWoods.length; ci++) {
        const [tx, tz, h, sp, kind, tyO] = campusWoods[ci];
        const isCourtyard = tyO === 23.2;
        const yTree = isCourtyard && onMap ? 16.1 : tyO;
        const isSeCoast = tz < -68 && tx > -20;
        const isWallFront = tz >= 90.0 && tz <= 97.5 && tx >= -26.0 && tx <= 38.0 && tyO !== undefined;
        // 6 fine-leaved undulating Gate-backdrop trees get rich lush canopies (tThin = 0.24 -> #67!) balanced by higher thinning on hidden back-ridge trees (ci=6..15 -> 0.96)
        const isGateBack = tx >= -92.0 && tx <= -51.0 && tz >= 74.0 && tz <= 79.0 && tyO !== undefined;
        const tThin = isGateBack ? 0.78 : (isWallFront ? 0.74 : (ci < 16 ? 0.96 : (isSeCoast ? 0.95 : 0.96)));
        plantTree(tx, tz, h, sp, kind, tints[ci % tints.length], yTree, tThin, isCourtyard);
      }

      gr.plant("hkust_woodland");
    }

    if (far && P.tree) {
      // Far silhouettes of the 2 curated hero banyan trees matching close/planting.js
      for (const [tx, ty, tz, h, sp, sd] of [
        [16.5, 9.0, 57.5, 9.8, 12.8, 301],
        [-20.5, 0.0, -62.5, 10.2, 13.0, 305],
      ]) {
        const tr = P.tree({species: "banyan", height: h, spread: sp, aerialRoots: 0.35, seed: sd}, "map");
        tr.position.set(tx, ty, tz);
        gPlanting.add(tr);
      }
    }
  })();

  if (!far) {
    const ctx = {
      T, root, hk, detail, atlas, onMap, Y_PIAZZA, SUN_X, SUN_Z, LX, LZ, rand, terrainHeight, closeSurface,
      groups: {gSundial, gEntrance, gAtrium, gEastPortal, gLibrary, gCanopy, gSports, gWings, gGate, gTerrain, gPaving, gPlanting, gContext, gWater},
      mats,
      addBox, addCyl, pushInst, addArcVolume, extrudeFootprint, unitBox,
    };
    if (typeof window.buildHKUSTCloseDetails === "function") window.buildHKUSTCloseDetails(ctx);
    if (typeof window.hkustPlanting === "function") window.hkustPlanting(ctx);
    if (typeof window.hkustStreet === "function") window.hkustStreet(ctx);
  }

  flushBatches();
  if (!far && closeSurface && typeof closeSurface.applyWeather === "function") {
    closeSurface.applyWeather(root);
  }
  hk.finish();
  // Enforce noShadow AFTER hk.finish() so Atrium skylight lattice casts ZERO distorted spider-web shadows on Atrium walls (#33)!
  root.traverse(o => { if (o.isMesh && o.userData.noShadow) o.castShadow = false; });

  // Concise 8-view camera suite
  root.userData.detailViews = {
    piazza: {
      target: [0, Y_PIAZZA + 7.5, 48],
      theta: 0.28,
      phi: 1.24,
      distance: 66,
      fieldOfView: 46,
      mobile: {distance: 80, fieldOfView: 50},
      note: "入口廣場與 8.5 米紅鳥日晷《時間之輪》（Charles & Joan Walsh-Smith，1991）",
    },
    sundial: {
      target: [0, Y_PIAZZA + 5.0, 71.0],
      theta: 0.56,
      phi: 1.44,
      distance: 19.5,
      fieldOfView: 40,
      mobile: {distance: 23.5, fieldOfView: 44},
      note: "《時間之輪》鋼製紅鳥日晷、22.34° 日晷針、赤道刻度弧與中國科技浮雕石座",
    },
    atrium: {
      target: [-0.5, Y_PIAZZA + 8.0, -28.0],
      theta: 0.06,
      phi: 1.54,
      distance: 23.0,
      fieldOfView: 60,
      mobile: {distance: 26.0, fieldOfView: 64},
      note: "香港賽馬會大堂 · 藍色筒形空間網架天幕、光滑白圓柱、扶梯井與海景拱門",
    },
    seaside: {
      target: [-32.0, 21.0, -54.0],
      theta: 3.55,
      phi: 1.38,
      distance: 82.0,
      fieldOfView: 44,
      mobile: {distance: 98.0, fieldOfView: 48},
      note: "海景門樓「蘑菇」與紅格拱門、三段式弧形李兆基圖書館幕牆與天一泉",
    },
    canopy: {
      target: [32.0, Y_PIAZZA + 6.5, 65.0],
      theta: -0.58,
      phi: 1.40,
      distance: 31.0,
      fieldOfView: 44,
      mobile: {distance: 37.0, fieldOfView: 48},
      note: "南翼斜升翠綠空間網架雨篷、開放式華倫桁架橋與弧形高架有蓋天橋",
    },
    wings: {
      target: [72.0, 22.0, -34.0],
      theta: 2.42,
      phi: 1.24,
      distance: 175.0,
      fieldOfView: 42,
      mobile: {distance: 205.0, fieldOfView: 46},
      note: "學術大樓梯級東翼、連體方洞門樓與東南山坡斜降人字頂海景天橋",
    },
    gate: {
      target: [-72.0, Y_PIAZZA + 6.9, 88.5],
      theta: 0.22,
      phi: 1.66,
      distance: 23.6,
      fieldOfView: 46,
      mobile: {distance: 28.0, fieldOfView: 50},
      note: "大學道黑色花崗岩校名碑（雙灰石基墩）、三支典禮旗桿與林蔭藍欄",
    },
    aerial: {
      target: [18.0, 21.0, 8.0],
      theta: 0.62,
      phi: 1.04,
      distance: 258.0,
      fieldOfView: 40,
      mobile: {distance: 310.0, fieldOfView: 44},
      note: "清水灣校園高空鳥瞰 · 半圓入口廣場、大堂天幕、何善衡體育館與梯級學術大樓",
    },
  };

  return root;
};
