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
    mTile: mat("#d6d8da", 0.78),
    mTileLight: mat("#e2e4e6", 0.74),
    mTileWarm: mat("#c8cac7", 0.80),
    mTileDark: mat("#5c6166", 0.82),
    mSmoothWhite: mat("#e4e6e6", 0.62),
    mYellowTile: mat("#b7be54", 0.72),
    mSandstoneRelief: mat("#b8a88a", 0.88),
    mIvyWall: mat("#2d4e24", 0.94),
    mPiazzaPave: mat("#beb9af", 0.88),
    mPiazzaBand: mat("#5c5a56", 0.88),
    mPodiumTread: mat("#c4c0b8", 0.86),
    mPodiumRiser: mat("#d4d2cc", 0.78),
    mAtriumFloor: mat("#a5a4a0", 0.80),
    mWaffleSoffit: mat("#c8cacb", 0.88),
    mDriveway: mat("#9a9892", 0.90),
    mRoad: mat("#6d7174", 0.92),
    mSidewalk: mat("#949694", 0.90),
    mConcrete: mat("#909599", 0.90),
    mRetaining: mat("#63686c", 0.94),
    mRoof: mat("#9da2a6", 0.88),
    mDarkRecess: mat("#161d23", 0.92),
    mLouver: mat("#4b555e", 0.66, {metalness: 0.24}),
    mMullion: mat("#242f38", 0.44, {metalness: 0.36}),
    mWindowBlue: mat("#1e3445", 0.42, {metalness: 0.22}),
    mGlassSky: mat("#4a7ea3", 0.20, {metalness: 0.18, transparent: true, opacity: 0.56, side: T.DoubleSide}),
    mGlassCurtain: mat("#5a88aa", 0.18, {metalness: 0.26}),
    mGlassDark: mat("#192834", 0.24, {metalness: 0.22}),
    mGlassInterior: mat("#1c2e3d", 0.30, {metalness: 0.16}),
    mGlassClear: mat("#5a86a4", 0.12, {metalness: 0.18, transparent: true, opacity: 0.36, side: T.DoubleSide}),
    mRedBird: mat("#e43214", 0.22, {metalness: 0.32}),
    mCrimson: mat("#ad1e23", 0.46, {metalness: 0.16}),
    mJadeGreen: mat("#1e7657", 0.44, {metalness: 0.26}),
    mAtriumBlue: mat("#295682", 0.44, {metalness: 0.32}),
    mSteel: mat("#c4ccd2", 0.28, {metalness: 0.78}),
    mGranite: mat("#24211f", 0.42, {metalness: 0.16}),
    mSlateWater: mat("#1c2227", 0.20, {metalness: 0.24}),
    mPoolWater: mat("#22322d", 0.10, {metalness: 0.28, transparent: true, opacity: 0.90}),
    mYellowRail: mat("#9fa63a", 0.58),
    mLawn: mat("#446032", 0.95),
    mHillside: mat("#364f2a", 0.96),
    mSoil: mat("#42382c", 0.98),
  };

  hk.glass("hkust_skylight", mats.mGlassSky, 0.36, 42, 2.8);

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
      vec2 uc = (hkPos.xz - vec2(26.0, -4.0)) / vec2(168.0, 100.0);
      float nEdge = (hkNoise(floor(hkPos.xz * .06)) - .5) * .20;
      float radFade = 1. - smoothstep(.58, .94, length(uc) + nEdge);
      float roadCut = 1. - smoothstep(84.0, 94.5, hkPos.z);
      float fade = clamp(radFade * roadCut, 0., 1.);
      outgoingLight = mix(vec3(.014,.032,.041), outgoingLight * .64, smoothstep(.05, .86, fade));
      diffuseColor.a = smoothstep(.0, .60, fade);`);
    mats.mLawn.transparent = true;
    mats.mLawn.depthWrite = false;
    hk.shader(mats.mLawn, "hkust-far-lawn", `
      vec2 lc = (hkPos.xz - vec2(-22.0, -76.0)) / vec2(100.0, 36.0);
      float fade = 1. - smoothstep(.54, .95, length(lc));
      outgoingLight = mix(vec3(.014,.032,.041), outgoingLight * .68, smoothstep(.05, .86, fade));
      diffuseColor.a = smoothstep(.0, .60, fade);`);
  }

  const {
    mTile, mTileLight, mTileWarm, mTileDark, mSmoothWhite, mYellowTile, mSandstoneRelief,
    mPiazzaPave, mPodiumTread, mPodiumRiser, mAtriumFloor, mWaffleSoffit, mDriveway, mRoad,
    mSidewalk, mConcrete, mRetaining, mRoof, mDarkRecess, mLouver, mMullion, mGlassSky,
    mGlassCurtain, mGlassDark, mGlassClear, mRedBird, mCrimson, mJadeGreen, mAtriumBlue,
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

  // Terrain elevation model shared by hillside mesh & planting placement:
  //   - onMap (far & mapExterior): tightly trimmed inside campus perimeter (z <= 96, y <= 17.8 m < 20 m!),
  //     NEVER cutting across University Road or neighboring OSM blocks!
  //   - viewer (!onMap): natural sculpted Clear Water Bay hillside tucked cleanly behind the West Piazza retaining wall
  //     (x in [-72, +32], z in [94, 114]) while keeping ALL outer building perimeters (0°, 45°, 90°, 135°, 180°, 225°, 270°, 315°)
  //     at clear level campus ground (y = 0) with sidewalks & kerbs — ZERO hillside walls blocking eye-street & ZERO underground voids!
  const xMinT = onMap ? -134 : -156;
  const xMaxT = onMap ? 224 : 242;
  const zMinT = onMap ? -114 : -134;
  const zMaxT = onMap ? 96 : 132;
  function terrainHeight(x, z) {
    if (onMap) {
      let y = 0;
      if (z >= 14) y = Y_PIAZZA - 1.0;
      else if (z >= -52) y = (Y_PIAZZA - 1.0) * (1 - ss(14, -52, z));
      if (z < -42 && x < 24) y *= (1 - ss(-42, -56, z));
      const skirt = Math.min(ss(xMinT, xMinT + 20, x), ss(xMaxT, xMaxT - 20, x), ss(zMaxT, zMaxT - 12, z));
      return Math.max(0, y * skirt);
    }
    // Viewer terrain:
    // 1) Internal campus slope carrying Piazza/Atrium from West Piazza (z >= 14, y = 18.0) down to East LG7 lawn (z <= -52, y = 0)
    //    strictly INSIDE the Piazza/Atrium core (x in [-66, +88]) so outer perimeter facades at 0° (North Academic Link at x=-74),
    //    225° (SW Academic Wing), 90°/135°/180° (East Wings) sit cleanly on paved level sidewalks at y = 0 with ZERO grass cutting walls!
    const inBuildingX = ss(-66, -50, x) * ss(88, 72, x);
    let slopeY = 0;
    if (z >= 14) slopeY = (Y_PIAZZA - 0.85) * ss(95, 86, z);
    else if (z >= -52) slopeY = (Y_PIAZZA - 0.85) * (1 - ss(14, -52, z));
    if (z < -42 && x < 28) slopeY *= (1 - ss(-42, -56, z));
    let y = slopeY * inBuildingX;

    // 2) Scenic forested Clear Water Bay backdrop ridge tucked strictly behind the Piazza retaining wall (x = -44..+28, z = 97.5..116)
    //    Clearly visible behind Red Bird Sundial (02.jpg, 11.jpg, 15.jpg) while keeping 315° (x < -48), 270° (x ≈ 43) & 225° 100% clear!
    const backX = ss(-46, -32, x) * ss(32, 18, x);
    const backZ = ss(97.0, 100.5, z) * ss(120, 108, z);
    const ridgeUndul = 1.1 * Math.sin(x * 0.055 + 0.6) * Math.cos(z * 0.08) + 0.5 * Math.sin(x * 0.12 - z * 0.09);
    const backHill = (22.4 + ridgeUndul) * backX * backZ;
    y = Math.max(y, backHill);

    // 3) Gentle SE hillside terrace strictly beneath the Bridge Link (x = 64..84, z = -60..-98) — NEVER touching x = 96 wing at 135°!
    const seX = ss(62, 68, x) * ss(86, 80, x);
    const seZ = ss(-100, -64, z) * ss(-56, -64, z);
    y = Math.max(y, 8.5 * seX * seZ);

    // Smooth zero-elevation flat outer apron (10 m wide)
    const outer = Math.min(ss(xMinT + 10, xMinT + 22, x), ss(xMaxT - 10, xMaxT - 22, x), ss(zMaxT - 10, zMaxT - 20, z));
    return Math.max(0, y * outer);
  }

  // =========================================================================
  // 1. CLEAR WATER BAY TERRAIN, PERIMETER SIDEWALKS, UNIVERSITY RD & RETAINING WALL
  // =========================================================================
  (function buildTerrain() {
    const cols = far ? 20 : 54;
    const rows = far ? 22 : 56;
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
    if (atlas) hillMesh.renderOrder = -0.2;
    gTerrain.add(hillMesh);

    // LG7 Seaside Lawn & Terrace around One-World-Fountain (y = 0.0..0.14 m)
    // Organic contoured feathering in BOTH mapExterior AND viewer (ZERO sharp bright-green rectangular carpet! Finding #19!)
    if (onMap && !far) {
      const lgGeo = new T.PlaneGeometry(200, 68, 1, 1);
      lgGeo.rotateX(-PI / 2);
      const lgMesh = new T.Mesh(lgGeo, mLawn);
      lgMesh.position.set(-22, 0.09, -78);
      lgMesh.renderOrder = -0.15;
      gPaving.add(lgMesh);
    } else if (!onMap) {
      const lgGeo = new T.PlaneGeometry(394, 260, 1, 1);
      lgGeo.rotateX(-PI / 2);
      const lgMesh = new T.Mesh(lgGeo, mLawn);
      lgMesh.position.set(43, 0.08, -4);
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
      // West University Road lower embankment pedestrian apron & concrete kerb (270° & 315° eye-street/eye-near!)
      addBox(gPaving, mSidewalk, -18.0, 0.14, 100.0, 164.0, 0.28, 9.0);
      addBox(gPaving, mConcrete, -18.0, 0.20, 104.5, 164.0, 0.30, 0.48);
      // North Gate covered bus shelter raised concrete bus-bay curb & pavement slab (06.jpg!)
      addBox(gPaving, mSidewalk, -25.0, Y_PIAZZA - 0.06, 73.8, 28.0, 0.18, 6.2);
      addBox(gPaving, mConcrete, -25.0, Y_PIAZZA - 0.02, 76.85, 28.0, 0.22, 0.36);
      // Library curved colonnade paved concrete apron & kerb framing One-World Fountain (08.jpg, 09.jpg)
      addArcVolume(gPaving, mSidewalk, LX, LZ, 38.0, 42.8, -1.48, 1.02, 0.0, 0.20, 34);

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
      addBox(gPaving, mConcrete, -17.0, 0.46, -56.0, 13.6, 0.72, 0.44);  // 45° East Portal Mushroom N pier
      addBox(gPaving, mConcrete, 16.0, 0.46, -56.0, 13.6, 0.72, 0.44);   // 45° East Portal Mushroom S pier
      addBox(gPaving, mConcrete, -29.2, 0.46, -53.5, 12.0, 0.72, 0.44);  // 45° North linking tower
      addBox(gPaving, mConcrete, -18.0, 0.50, 96.05, 156.6, 0.80, 0.46); // 270°/315° University Road embankment foot
    }

    // Semicircular Entrance Piazza stone deck at exact Y_PIAZZA = 18.8 m
    addArcVolume(gPaving, mPiazzaPave, SUN_X, SUN_Z, 19.6, 51.6, -PI * 0.56, PI * 0.58, Y_PIAZZA - 0.85, Y_PIAZZA, far ? 22 : 48);
    addArcVolume(gTerrain, mRetaining, SUN_X, SUN_Z, 0.1, 51.6, -PI * 0.56, PI * 0.58, 0.0, Y_PIAZZA - 0.85, far ? 16 : 32);
    // Semicircular cobbled drop-off loop & inner Sundial apron (y = Y_PIAZZA - 0.12)
    addArcVolume(gPaving, mDriveway, SUN_X, SUN_Z, 0.1, 20.1, -PI * 0.62, PI * 0.62, Y_PIAZZA - 0.90, Y_PIAZZA - 0.12, far ? 20 : 44);
    addArcVolume(gPaving, mConcrete, SUN_X, SUN_Z, 19.55, 20.05, -PI * 0.52, PI * 0.52, Y_PIAZZA - 0.14, Y_PIAZZA + 0.02, far ? 18 : 42);

    // West University Road carriageway (extending north past the detached Gate Monument island to x = -94!)
    addBox(gPaving, mRoad, -18, Y_PIAZZA - 0.56, 82.0, 156, 0.84, 28.0);
    addBox(gTerrain, mRetaining, -18, (Y_PIAZZA - 0.96) * 0.5, 82.0, 156, Y_PIAZZA - 0.96, 28.0);
    // Raised concrete pedestrian sidewalk along West side of University Road (z = 92.2..96.0)
    addBox(gPaving, mSidewalk, -18, Y_PIAZZA - 0.04, 94.0, 156, 0.24, 3.8);

    // West Hillside Concrete Retaining Wall with TRUE 3D RECESSED TRIANGULAR CUTOUTS (02.jpg — Finding #14!)
    // Built as an extruded concrete front screen with real carved triangular holes (depth 1.2 m) backed by dark concrete wall!
    if (far) {
      addBox(gEntrance, mRetaining, 3, Y_PIAZZA + 3.3, 94.6, 84, 6.8, 2.0);
    } else {
      const rwShape = new T.Shape();
      rwShape.moveTo(-42, 0);
      rwShape.lineTo(42, 0);
      rwShape.lineTo(42, 6.8);
      rwShape.lineTo(-42, 6.8);
      rwShape.closePath();
      for (let tx = -36; tx <= 38; tx += 8.2) {
        const hole = new T.Path();
        hole.moveTo(tx - 2.25, 0.65);
        hole.lineTo(tx + 2.25, 0.65);
        hole.lineTo(tx, 4.75);
        hole.closePath();
        rwShape.holes.push(hole);
      }
      const rwGeo = new T.ExtrudeGeometry(rwShape, {depth: 1.25, bevelEnabled: true, bevelThickness: 0.06, bevelSize: 0.05, bevelSegments: 1});
      const rwMesh = new T.Mesh(rwGeo, mRetaining);
      rwMesh.position.set(2, Y_PIAZZA, 93.4);
      gEntrance.add(rwMesh);
      // Recessed dark interior inside triangular cutouts + weathered concrete back face facing University Road West (02.jpg, map-close!)
      addBox(gEntrance, mDarkRecess, 2, Y_PIAZZA + 3.3, 94.68, 83.2, 6.4, 0.25);
      addBox(gEntrance, mRetaining, 2, Y_PIAZZA + 3.3, 95.18, 84.2, 6.8, 0.78);
      addBox(gEntrance, mConcrete, 2, Y_PIAZZA + 6.95, 94.45, 86.0, 0.55, 2.5);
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
      addArcVolume(gSundial, mPodiumRiser, SUN_X, SUN_Z, r - 1.32, r, -PI * 0.58, PI * 0.58, Y_PIAZZA + y0, Y_PIAZZA + y1 - 0.03, segs);
      addArcVolume(gSundial, mPodiumTread, SUN_X, SUN_Z, r - 1.34, r + 0.01, -PI * 0.58, PI * 0.58, Y_PIAZZA + y1 - 0.03, Y_PIAZZA + y1, segs);
    }
    // Top circular deck under pool (r = 3.7..4.9 full 360°)
    addArcVolume(gSundial, mPodiumTread, SUN_X, SUN_Z, 3.65, 4.92, -PI, PI, Y_PIAZZA + 1.32, Y_PIAZZA + 1.38, segs);

    // B. West Half (facing University Rd drop-off, 17.jpg!):
    //    1) Curved 1.48 m tall sandstone Chinese-science bas-relief wall (r = 4.45..4.95, west center arc!)
    addArcVolume(gSundial, mSandstoneRelief, SUN_X, SUN_Z, 4.45, 4.98, PI - 0.86, PI + 0.86, Y_PIAZZA - 0.10, Y_PIAZZA + 1.34, far ? 12 : 30);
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

    // C. Low Flat Tiled Pool Coping Ring + Dark Shallow Reflection Pool + Low Tiled Island (26.jpg, 27.jpg!)
    addArcVolume(gSundial, mPodiumRiser, SUN_X, SUN_Z, 3.55, 3.88, -PI, PI, Y_PIAZZA + 1.32, Y_PIAZZA + 1.48, segs);
    const basinFloor = new T.Mesh(new T.CylinderGeometry(3.58, 3.58, 0.08, far ? 16 : 36), mSlateWater);
    basinFloor.position.set(SUN_X, Y_PIAZZA + 1.30, SUN_Z);
    gWater.add(basinFloor);
    const pool = new T.Mesh(new T.CylinderGeometry(3.56, 3.56, 0.05, far ? 16 : 36), mPoolWater);
    pool.position.set(SUN_X, Y_PIAZZA + 1.41, SUN_Z);
    gWater.add(pool);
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

    // Ground floor recessed colonnade backing walls:
    // North wing (continuous colonnade) + South wing split around recessed Visitor Center portal (a = 0.24..0.44)!
    addArcVolume(gEntrance, mTileWarm, SUN_X, SUN_Z, R_IN + 3.8, R_OUT, aNorth, -aPortal, Y_PIAZZA, Y_PIAZZA + 10.2, far ? 10 : 22);
    addArcVolume(gEntrance, mTileWarm, SUN_X, SUN_Z, R_IN + 3.8, R_OUT, aPortal, 0.245, Y_PIAZZA, Y_PIAZZA + 10.2, 6);
    // Deep recessed Visitor Information Center chamber (backing at R_IN + 7.2 so interior exhibition room has genuine depth! 12.jpg)
    addArcVolume(gEntrance, mTileWarm, SUN_X, SUN_Z, R_IN + 7.2, R_OUT, 0.245, 0.435, Y_PIAZZA, Y_PIAZZA + 10.2, 8);
    addArcVolume(gEntrance, mTileWarm, SUN_X, SUN_Z, R_IN + 3.8, R_OUT, 0.435, aSouth, Y_PIAZZA, Y_PIAZZA + 10.2, far ? 10 : 20);

    // Circular-coffered colonnade waffle ceiling soffit (y = Y_PIAZZA + 8.75..9.35, matching Atrium colonnade & 11.jpg!)
    addArcVolume(gEntrance, mWaffleSoffit, SUN_X, SUN_Z, R_IN, R_IN + 7.4, aNorth, aSouth, Y_PIAZZA + 8.75, Y_PIAZZA + 9.35, far ? 18 : 36);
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

    // 4 tall flush white-tiled structural piers framing the 3 tall double-height (9.0 m) Central Entrance Portal bays (11.jpg, 20.jpg!)
    for (const ax of [-0.190, -0.068, 0.068, 0.190]) {
      const px = SUN_X + (R_IN + 1.65) * Math.sin(ax);
      const pz = SUN_Z - (R_IN + 1.65) * Math.cos(ax);
      addBox(gEntrance, mTileLight, px, Y_PIAZZA + 4.5, pz, 1.85, 9.0, 3.3, -ax);
    }

    // North & South square-ended wing caps (grounded to y = 0; REMOVED erroneous blue vertical stripe per Finding #8!)
    addBox(gEntrance, mTile, -57.5, Y_PIAZZA + 13.0, 68.2, 16.0, 26.0, 5.2);
    addBox(gEntrance, mConcrete, -57.5, Y_PIAZZA * 0.5, 68.2, 16.0, Y_PIAZZA, 5.2);
    addBox(gEntrance, mTile, 54.0, Y_PIAZZA + 12.4, 75.5, 22.0, 24.8, 16.0, 0.14);
    addBox(gEntrance, mTileWarm, 54.0, Y_PIAZZA * 0.5, 75.5, 22.0, Y_PIAZZA, 16.0, 0.14);
    addBox(gEntrance, mRoof, 54.0, Y_PIAZZA + 24.95, 75.5, 20.4, 0.35, 14.4, 0.14);

    // Integrated Yellow-Green Ceramic-Tiled South Wing Pavilion directly beneath the upward-sloping green canopy (02.jpg, 17.jpg — Finding #10!)
    addBox(gEntrance, mYellowTile, 38.0, Y_PIAZZA + 4.4, 65.8, 11.0, 8.8, 12.8, 0.16);

    // Colonnade piers along North & South Piazza ground-floor arcade (skipping central portal & Visitor Center opening!)
    const colSteps = far ? 10 : 18;
    for (let i = 0; i <= colSteps; i++) {
      const a = aNorth + (aSouth - aNorth) * (i / colSteps);
      if (Math.abs(a) < aPortal + 0.04) continue;
      if (a > 0.255 && a < 0.425) continue;
      const px = SUN_X + (R_IN + 0.65) * Math.sin(a);
      const pz = SUN_Z - (R_IN + 0.65) * Math.cos(a);
      addBox(gEntrance, mTileLight, px, Y_PIAZZA + 5.1, pz, 1.15, 10.2, 1.15, -a);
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

    // Atrium floor slab & full Entry Colonnade striped floor (extends cleanly to z = +22.2 so 11.jpg shows crisp alternating grey stripes!)
    addBox(gAtrium, mAtriumFloor, ATR_X, ATR_Y - 0.18, 7.6, 28.0, 0.40, 29.2);
    addBox(gAtrium, mAtriumFloor, ATR_X, ATR_Y - 0.20, -31.5, 42.0, 0.40, 12.2);
    addBox(gAtrium, mAtriumFloor, -13.0, ATR_Y - 0.20, -19.5, 16.0, 0.40, 12.5);
    addBox(gAtrium, mAtriumFloor, 12.0, ATR_Y - 0.20, -19.5, 16.0, 0.40, 12.5);
    // Sunken LG1 floor & concrete well walls beneath the escalators
    addBox(gAtrium, mAtriumFloor, ATR_X, ATR_Y - 4.70, -19.5, 10.2, 0.35, 13.0);
    addBox(gAtrium, mTileWarm, ATR_X - 4.6, ATR_Y - 2.35, -19.5, 0.45, 4.7, 12.6);
    addBox(gAtrium, mTileWarm, ATR_X + 4.6, ATR_Y - 2.35, -19.5, 0.45, 4.7, 12.6);
    addBox(gAtrium, mTileWarm, ATR_X, ATR_Y - 2.35, -25.7, 9.6, 4.7, 0.45);
    addBox(gAtrium, mTileWarm, ATR_X, ATR_Y - 2.35, -13.3, 9.6, 4.7, 0.45);
    // Solid sub-atrium base down to y = 0
    addBox(gAtrium, mConcrete, ATR_X, (ATR_Y - 4.9) * 0.5, ATR_Z + 4.0, 42.0, ATR_Y - 4.9, 44.0);
    // Colonnade coffered ceiling soffit spanning cleanly from Entrance Arc to Atrium (y = ATR_Y + 8.85, visible in 11.jpg!)
    addBox(gAtrium, mWaffleSoffit, ATR_X, ATR_Y + 8.85, 9.5, 28.0, 0.45, 25.0);
    // East Atrium shaded lower-gallery overhang soffit between smooth round columns and recessed Mushroom archway (10.jpg!)
    addBox(gAtrium, mWaffleSoffit, ATR_X, ATR_Y + 8.35, -39.6, 31.6, 0.40, 6.2);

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
    // East Atrium wall above the open semicircular Mushroom Arch (y = ATR_Y + 8.2..ATR_Y + WALL_H, facing Atrium +Z!)
    addBox(gAtrium, mTile, ATR_X, ATR_Y + 8.2 + (WALL_H - 8.2) * 0.5, ATR_Z - D_IN * 0.5 - 1.2, W_IN + 6.0, WALL_H - 8.2, 2.4);

    // Atrium Roof Terrace Surround:
    //   - EXTERIOR parapet collar is matching white ceramic tile & light-grey roof coping (15.jpg, 16.jpg, 23.jpg — Finding #20!)
    //   - ICONIC CRIMSON-RED ring beam is tucked strictly on the INTERIOR Atrium ceiling lip (visible in 05.jpg, 10.jpg, 19.jpg!)
    addBox(gAtrium, mRoof, ATR_X - W_IN * 0.5 - 3.6, ATR_Y + WALL_H + 0.18, ATR_Z, 7.2, 0.35, D_IN + 8.0);
    addBox(gAtrium, mRoof, ATR_X + W_IN * 0.5 + 3.6, ATR_Y + WALL_H + 0.18, ATR_Z, 7.2, 0.35, D_IN + 8.0);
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

    // Smooth White Monumental Atrium Columns (mSmoothWhite — ZERO tile grid! Full 8.8 m colonnade height! 05.jpg, 10.jpg)
    for (const [cx, cz] of [
      [-14.6, -32.0], [-14.6, -24.5], [-14.6, -16.5], [-14.6, -9.0],
      [13.6, -32.0],  [13.6, -24.5],  [13.6, -16.5],  [13.6, -9.0],
      [-5.6, -34.2],  [4.6, -34.2],
    ]) {
      addCyl(gAtrium, mSmoothWhite, cx, ATR_Y + 4.4, cz, 0.62, 8.8);
    }

    // Translucent Barrel-Vault Glass Skylight Shell (rotateX(-PI/2) faces +Y UPWARD at y = 41.2..45.8 m!)
    const spanX = 31.4, rise = 4.6, lenZ = 31.8;
    const rArch = (spanX * spanX / 4 + rise * rise) / (2 * rise);
    const halfAng = Math.asin((spanX * 0.5) / rArch);
    const vaultGeo = new T.CylinderGeometry(rArch, rArch, lenZ, far ? 12 : 24, 1, true, -halfAng, halfAng * 2);
    vaultGeo.rotateX(-PI / 2);
    const vaultMesh = new T.Mesh(vaultGeo, mGlassSky);
    vaultMesh.position.set(ATR_X, ATR_Y + WALL_H + 1.4 + rise - rArch, ATR_Z);
    gAtrium.add(vaultMesh);
    if (far) {
      for (let i = 0; i <= 6; i++) {
        const rz = ATR_Z - lenZ * 0.5 + lenZ * (i / 6);
        const ribGeo = new T.TorusGeometry(rArch + 0.08, 0.16, 4, 16, halfAng * 2);
        ribGeo.rotateZ(PI * 0.5 - halfAng);
        const rm = new T.Mesh(ribGeo, mAtriumBlue);
        rm.position.set(ATR_X, ATR_Y + WALL_H + 1.4 + rise - rArch, rz);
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

    // Twin monumental white-tiled flank towers (y = 0..55.5 m)
    addBox(gEastPortal, mTile, -17.0, 27.75, ZM, 13.0, 55.5, DEPTH);
    addBox(gEastPortal, mTile, 16.0, 27.75, ZM, 13.0, 55.5, DEPTH);

    // Deeply recessed lower central backing core (recessed back to z = -43.5 so Mushroom overhangs a deep dark cavity! 03.jpg)
    addBox(gEastPortal, mDarkRecess, CX, Y_PIAZZA * 0.5, -40.5, 20.4, Y_PIAZZA, 6.2);

    // Recessed dark-grey tiled semicircular archway at the BACK of the Mushroom deck (z = -38.5..-42.5, visible from Atrium 10.jpg,
    // tucked cleanly BEHIND the curved blue-silver glass curtain wall so ZERO dark-grey box protrudes on 03.jpg!)
    const archWall = new T.Shape();
    archWall.moveTo(-10.2, 0);
    archWall.lineTo(-10.2, 8.6);
    archWall.lineTo(10.2, 8.6);
    archWall.lineTo(10.2, 0);
    archWall.lineTo(6.2, 0);
    archWall.absarc(0, 0.2, 6.2, 0, PI, false);
    archWall.lineTo(-10.2, 0);
    const awMesh = new T.Mesh(new T.ExtrudeGeometry(archWall, {depth: 4.5, bevelEnabled: false}), mTileDark);
    awMesh.position.set(CX, Y_PIAZZA, -42.5);
    gEastPortal.add(awMesh);

    // Upper central backing wall behind curved blue-silver glass & eyebrow crown
    addBox(gEastPortal, mTile, CX, Y_PIAZZA + 18.0, -40.2, 20.4, 20.0, 5.4);
    addBox(gEastPortal, mTileLight, CX, Y_PIAZZA + 30.2, -46.2, 20.4, 13.2, 13.8);
    addBox(gEastPortal, mTileLight, CX, 55.15, ZM, 46.4, 0.7, DEPTH + 0.4);
    addBox(gEastPortal, mRoof, CX, 55.52, ZM, 44.4, 0.22, DEPTH - 1.6);

    // WIDE CURVED BLUE-SILVER GLASS CURTAIN WALL DROPPING DIRECTLY ONTO THE MUSHROOM DECK (y = Y_PIAZZA + 1.2 .. +19.4, 03.jpg!)
    const bigWin = new T.Mesh(new T.CylinderGeometry(14.0, 14.0, 18.2, far ? 12 : 26, 1, true, PI - 0.56, 1.12), mGlassCurtain);
    bigWin.position.set(CX, Y_PIAZZA + 10.3, -42.6);
    gEastPortal.add(bigWin);

    // Upper dark recessed curved window bands between the twin white sweeping eyebrows (03.jpg)
    const bandMid = new T.Mesh(new T.CylinderGeometry(15.6, 15.6, 3.0, far ? 10 : 20, 1, true, PI - 0.52, 1.04), mGlassDark);
    bandMid.position.set(CX, Y_PIAZZA + 21.5, -42.6);
    gEastPortal.add(bandMid);
    const bandTop = new T.Mesh(new T.CylinderGeometry(15.6, 15.6, 3.6, far ? 10 : 20, 1, true, PI - 0.52, 1.04), mGlassDark);
    bandTop.position.set(CX, Y_PIAZZA + 26.2, -42.6);
    gEastPortal.add(bandTop);

    // North linking tower connecting East Portal to Lee Shau Kee Library (with stacked paired small windows in close/details.js, 03.jpg!)
    addBox(gEastPortal, mTile, -29.2, 23.5, -45.5, 11.5, 47.0, 16.0);
    addBox(gEastPortal, mRoof, -29.2, 47.15, -45.5, 10.3, 0.3, 14.8);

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

    // Ground-floor deeply recessed dark colonnade backing (R = 36.2, y = 0..6.4 m) + mezzanine white-tiled spandrel (y = 6.4..11.2 m, R = 40.0)
    libSector(mDarkRecess, 2.0, R_LIB - 2.6, -1.46, 1.00, 0.0, 6.6);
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
    // Full-scale Sports Hall volume (58 m N-S x 46 m E-W, matching 15.jpg left foreground!)
    addBox(gSports, mTile, -105.0, 24.5, 30.0, 56.0, 22.0, 46.0);
    addBox(gSports, mConcrete, -105.0, 6.75, 30.0, 56.0, 13.5, 46.0);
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
    // Multi-storey North Car Park & Podium Terrace (OSM way/315704907, grounded to y = 0!)
    addBox(gSports, mTileWarm, -108.0, 21.5, 60.0, 50.0, 14.0, 16.0);
    addBox(gSports, mConcrete, -108.0, 7.25, 60.0, 50.0, 14.5, 16.0);
    addBox(gSports, mRoof, -108.0, 28.65, 60.0, 48.5, 0.3, 14.6);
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

    // Connected Curved Elevated Covered Walkway landing cleanly along the University Road Retaining Terrace (02.jpg, 15.jpg — Finding #18!)
    // Tighter radius so every pier lands directly on the solid concrete University Road sidewalk / retaining wall (ZERO hanging piers over grass!)
    const wCx = 5.0, wCz = 62.5, rWalk = 35.8;
    const aStart = Math.atan2(37.5 - wCx, -(91.8 - wCz));
    const aEnd = Math.atan2(-26.0 - wCx, -(93.8 - wCz));
    const ang0 = aStart;
    const ang1 = aEnd < 0 ? aEnd + 2 * PI : aEnd;
    const wSegs = far ? 12 : 28;
    addArcVolume(gCanopy, mTileLight, wCx, wCz, rWalk - 1.85, rWalk + 1.85, ang0, ang1, Y_PIAZZA + 6.1, Y_PIAZZA + 6.65, wSegs);
    addArcVolume(gCanopy, mRoof, wCx, wCz, rWalk - 2.05, rWalk + 2.05, ang0, ang1, Y_PIAZZA + 9.4, Y_PIAZZA + 9.85, wSegs);
    addArcVolume(gCanopy, mTileWarm, wCx, wCz, rWalk - 1.80, rWalk - 1.58, ang0, ang1, Y_PIAZZA + 6.65, Y_PIAZZA + 7.65, wSegs);
    addArcVolume(gCanopy, mTileWarm, wCx, wCz, rWalk + 1.58, rWalk + 1.80, ang0, ang1, Y_PIAZZA + 6.65, Y_PIAZZA + 7.65, wSegs);
    for (let i = 1; i < 6; i++) {
      const a = ang0 + (ang1 - ang0) * (i / 6);
      const px = wCx + rWalk * Math.sin(a);
      const pz = wCz - rWalk * Math.cos(a);
      // Extend piers that stand outside the z = 95.5 retaining wall ALL THE WAY DOWN TO y = 0.0 with concrete footings (ZERO floating columns in map-close.png! Finding #19!)
      if (pz > 95.2) {
        const pierH = Y_PIAZZA + 6.2;
        addCyl(gCanopy, mSmoothWhite, px, pierH * 0.5, pz, 0.42, pierH);
        addBox(gCanopy, mConcrete, px, 0.42, pz, 1.45, 0.84, 1.45);
      } else {
        addCyl(gCanopy, mSmoothWhite, px, Y_PIAZZA + 3.08, pz, 0.38, 6.25);
      }
      addCyl(gCanopy, mSmoothWhite, px + 1.45 * Math.sin(a), Y_PIAZZA + 8.0, pz - 1.45 * Math.cos(a), 0.16, 2.8, 0, 0, false);
      addCyl(gCanopy, mSmoothWhite, px - 1.45 * Math.sin(a), Y_PIAZZA + 8.0, pz + 1.45 * Math.cos(a), 0.16, 2.8, 0, 0, false);
      addCyl(gCanopy, mAtriumBlue, px + 1.45 * Math.sin(a), Y_PIAZZA + 9.28, pz - 1.45 * Math.cos(a), 0.12, 0.36, 0, 0, false);
    }
    // North covered walkway stairhead landing cleanly onto University Road sidewalk & North Gate Bus Shelter!
    addBox(gCanopy, mTileWarm, -26.0, Y_PIAZZA + 4.8, 93.8, 5.4, 9.6, 5.0);
    addBox(gCanopy, mConcrete, -26.0, Y_PIAZZA * 0.5, 93.8, 5.4, Y_PIAZZA, 5.0);
    addBox(gCanopy, mRoof, -26.0, Y_PIAZZA + 9.75, 93.8, 5.6, 0.45, 5.2);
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

    // ICONIC WHITE-TILED SQUARE-HOLE GATEHOUSE INTEGRATED INTO STEPPED EAST WING (22.jpg — Finding #13!)
    // Clean white ceramic mosaic cube directly linked to the stepped academic wing (NOT an isolated box on grass!)
    const GHX = 42.0, GHZ = -68.0;
    addBox(gWings, mTileLight, GHX, 9.0, GHZ, 26.0, 18.0, 22.0);
    addBox(gWings, mTileLight, GHX - 9.6, 26.0, GHZ, 6.8, 16.0, 22.0);
    addBox(gWings, mTileLight, GHX + 9.6, 26.0, GHZ, 6.8, 16.0, 22.0);
    addBox(gWings, mTileLight, GHX, 38.2, GHZ, 26.0, 8.4, 22.0);
    addBox(gWings, mRoof, GHX, 42.55, GHZ, 24.4, 0.35, 20.4);
    addBox(gWings, mDarkRecess, GHX, 33.9, GHZ, 12.8, 0.25, 21.4);
    // Low terraced academic annex wrapping beneath the east edge of Square-Hole Gatehouse (22.jpg lower right!)
    addBox(gWings, mTileLight, GHX + 2.0, 6.5, GHZ - 14.0, 28.0, 13.0, 10.0);
    addBox(gWings, mRoof, GHX + 2.0, 13.15, GHZ - 14.0, 26.5, 0.30, 8.6);

    // Landscaped Courtyard 1 & Courtyard 2 green decks (y = 16.0 m)
    addBox(gPaving, mLawn, 72.0, 15.8, -18.0, 34.0, 0.6, 36.0);
    addBox(gPaving, mLawn, 145.2, 15.8, -18.0, 34.0, 0.6, 36.0);
    addBox(gTerrain, mConcrete, 72.0, 7.8, -18.0, 34.0, 15.6, 36.0);
    addBox(gTerrain, mConcrete, 145.2, 7.8, -18.0, 34.0, 15.6, 36.0);

    // =========================================================================
    // RELOCATED SE HILLSIDE CONTINUOUS PITCHED-GABLE GLASS BRIDGE LINK & PROPORTIONED COASTAL LIFT TOWER (21.jpg, 23.jpg — Finding #4!)
    // Continuous sleek white-framed pitched-gable glass skylight tunnel (ZERO chunky red serrated fins!)
    // entering the lowered 26.0 m wide twin-leg white-tiled lift tower at ~2/3 height (y = 13.8..17.6 m)!
    // =========================================================================
    const BLX = 74.0;
    const zTop = -52.0, zBot = -101.0;
    const yTop = 24.8, yBot = 13.8;
    const dZ = zTop - zBot; // 49.0 m
    const dY = yTop - yBot; // 11.0 m
    const bridgeLen = Math.hypot(dZ, dY);
    const slopePitch = Math.atan2(dY, dZ); // smooth continuous incline down toward sea
    const zMid = 0.5 * (zTop + zBot), yMid = 0.5 * (yTop + yBot);
    const bridgeGrp = new T.Group();
    bridgeGrp.position.set(BLX, yMid, zMid);
    bridgeGrp.rotation.x = -slopePitch; // +Z (-52) tilts UP (+Y), -Z (-101) slopes cleanly DOWN to lift tower!
    // Continuous sloped white-tiled walkway deck & clean low white concrete side parapets (NO red serrated fins!)
    const bDeck = new T.Mesh(new T.BoxGeometry(7.0, 0.95, bridgeLen + 0.6), mTileLight);
    bDeck.position.y = -0.45;
    bridgeGrp.add(bDeck);
    for (const sx of [-3.32, 3.32]) {
      const curb = new T.Mesh(new T.BoxGeometry(0.42, 1.35, bridgeLen + 0.4), mTileLight);
      curb.position.set(sx, 0.68, 0);
      bridgeGrp.add(curb);
      const sideGlass = new T.Mesh(new T.BoxGeometry(0.14, 1.10, bridgeLen), mGlassSky);
      sideGlass.position.set(sx * 0.96, 1.85, 0);
      bridgeGrp.add(sideGlass);
      const eave = new T.Mesh(new T.BoxGeometry(0.32, 0.24, bridgeLen + 0.4), mSmoothWhite);
      eave.position.set(sx * 0.98, 2.42, 0);
      bridgeGrp.add(eave);
    }
    // Continuous sleek pitched-gable blue-silver glass skylight planes (21.jpg!)
    const gableAng = 0.62;
    for (const side of [-1, 1]) {
      const pane = new T.Mesh(new T.BoxGeometry(3.85, 0.14, bridgeLen + 0.2), mGlassSky);
      pane.position.set(side * 1.56, 3.52, 0);
      pane.rotation.z = -side * gableAng;
      bridgeGrp.add(pane);
    }
    // Crisp continuous white ridge beam along top apex
    const ridge = new T.Mesh(new T.BoxGeometry(0.28, 0.26, bridgeLen + 0.4), mSmoothWhite);
    ridge.position.set(0, 4.66, 0);
    bridgeGrp.add(ridge);
    // 18 slender white structural chevron gable ribs evenly rhythm-spaced along the smooth incline (21.jpg!)
    const nRibs = far ? 8 : 18;
    for (let i = 0; i <= nRibs; i++) {
      const lz = -bridgeLen * 0.5 + (i / nRibs) * bridgeLen;
      for (const side of [-1, 1]) {
        const rib = new T.Mesh(new T.BoxGeometry(3.96, 0.20, 0.20), mSmoothWhite);
        rib.position.set(side * 1.56, 3.60, lz);
        rib.rotation.z = -side * gableAng;
        bridgeGrp.add(rib);
      }
      if (i % 2 === 0) {
        for (const sx of [-3.22, 3.22]) {
          const post = new T.Mesh(new T.BoxGeometry(0.18, 1.25, 0.18), mSmoothWhite);
          post.position.set(sx, 1.85, lz);
          bridgeGrp.add(post);
        }
      }
    }
    gWings.add(bridgeGrp);
    // Grounded slender twin concrete pier bents supporting the sloped Bridge Link down to y = 0
    for (const t of [0.22, 0.50, 0.78]) {
      const pz = zTop - t * dZ;
      const py = yTop - t * dY - 0.6;
      addBox(gWings, mTileWarm, BLX - 2.4, py * 0.5, pz, 1.2, py, 1.4);
      addBox(gWings, mTileWarm, BLX + 2.4, py * 0.5, pz, 1.2, py, 1.4);
    }

    // WIDE CLEAN FLUSH WHITE-TILED TWIN-LEG COASTAL LIFT TOWER AT FOOT OF BRIDGE LINK (y = 0..26.0 m — Bridge enters ~2/3 up! 21.jpg!)
    const TZ = -106.5;
    // Left & right wide monumental tiled portal legs (y = 0..26.0 m, total width = 22.0 m)
    addBox(gWings, mTileLight, BLX - 7.6, 13.0, TZ, 6.8, 26.0, 11.2);
    addBox(gWings, mTileLight, BLX + 7.6, 13.0, TZ, 6.8, 26.0, 11.2);
    // Clean flush upper portal bridgehead spanning between legs (y = 13.5..26.0 m, ZERO clunky protruding boxes!)
    addBox(gWings, mTileLight, BLX, 19.75, TZ, 9.6, 12.5, 11.2);
    // Lower cross-beam tie across the open twin-leg portal (21.jpg!)
    addBox(gWings, mTileLight, BLX, 6.6, TZ, 9.6, 1.8, 8.8);
    // Clean rooftop parapet & waterproof deck
    addBox(gWings, mRoof, BLX, 26.16, TZ, 20.6, 0.32, 9.8);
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

    // Three tall stainless-steel ceremonial flagpoles (PRC center tallest, HKSAR left, HKUST Blue-Gold right — 18.jpg!)
    const flagDefs = [
      [-1.95, 7.6, "hksar"],
      [0.0,   9.6, "prc"],
      [1.95,  7.6, "hkust"],
    ];
    for (const [dx, fh, kind] of flagDefs) {
      const fx = GX + dx * ca - 0.88 * sa;
      const fz = GZ - dx * sa - 0.88 * ca;
      addCyl(gGate, mSteel, fx, GY + fh * 0.5 + 0.25, fz, 0.068, fh);
      addCyl(gGate, mSteel, fx, GY + fh + 0.30, fz, 0.12, 0.16);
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
          // Authentic HKUST Navy-Blue flag with detailed Golden HKUST Torch / Book / Sun Crest (18.jpg — Finding #8!)
          c.fillStyle = "#123878"; c.fillRect(0, 0, W, H);
          c.strokeStyle = "#e0b034"; c.fillStyle = "#e0b034"; c.lineWidth = 4.5;
          // Sunburst head + sweeping book-wing curves + torch chalice base
          c.beginPath(); c.arc(W * 0.5, H * 0.30, 10, 0, PI * 2); c.fill();
          c.beginPath(); c.moveTo(W * 0.32, H * 0.42); c.quadraticCurveTo(W * 0.42, H * 0.62, W * 0.50, H * 0.72);
          c.quadraticCurveTo(W * 0.58, H * 0.62, W * 0.68, H * 0.42); c.stroke();
          c.beginPath(); c.moveTo(W * 0.36, H * 0.32); c.quadraticCurveTo(W * 0.34, H * 0.64, W * 0.50, H * 0.80);
          c.quadraticCurveTo(W * 0.66, H * 0.64, W * 0.64, H * 0.32); c.stroke();
          c.fillRect(W * 0.47, H * 0.44, W * 0.06, H * 0.36);
          c.fillRect(W * 0.41, H * 0.78, W * 0.18, 5);
        }
      });
      const flg = new T.Mesh(
        new T.PlaneGeometry(2.15, 1.42),
        new T.MeshStandardMaterial({map: tex, roughness: 0.62, side: T.DoubleSide})
      );
      flg.position.set(fx + 1.12 * ca, GY + fh - 0.58, fz - 1.12 * sa);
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
  // 12. KMB ROUTE 91 DOUBLE-DECKER BUS (06.jpg — strictly ad: 0!) & FAR TREE SILHOUETTES
  // =========================================================================
  (function buildContextAndFarTrees() {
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
      // Parked right beside the new North Gate covered bus shelter colonnade! (06.jpg)
      b.position.set(-28.0, Y_PIAZZA - 0.14, 80.2);
      b.rotation.y = PI * 0.5;
      gContext.add(b);
    }
    if (far && P.tree) {
      const farTrees = [
        [-48, -96, 11, 13, 11], [22, -96, 11, 13, 12],
        [108, -82, 11, 13, 13], [164, -76, 10, 12, 14],
        [-72, 74, 10, 12, 15], [20, 62, 9, 11, 16],
      ];
      for (const [tx, tz, h, sp, sd] of farTrees) {
        const ty = Math.min(8.5, terrainHeight(tx, tz));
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
  hk.finish();
  if (!onMap) gTerrain.traverse(o => { if (o.isMesh) o.receiveShadow = true; });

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
      target: [-72.0, Y_PIAZZA + 5.2, 88.5],
      theta: 0.16,
      phi: 1.60,
      distance: 19.5,
      fieldOfView: 44,
      mobile: {distance: 23.5, fieldOfView: 48},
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
