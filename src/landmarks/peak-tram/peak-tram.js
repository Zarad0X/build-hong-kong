/* 山頂纜車中環總站 · Peak Tram Central Terminus (33 Garden Road, Central, Hong Kong)
 * St. John's Building (1983, Kwan Ng Wong & Associates) + 2022 Central Terminus Expansion (AGC Design & Arup)
 * + 'Eye of Infinity' (2022, Lindy Lee, 10 m cast bronze) + 6th-Generation Peak Tram (CWA/Garaventa, 2022).
 * Origin: [114.15889, 22.27740], heading: 317.0 deg (+X=47 deg NE toward Eye of Infinity / Garden Rd,
 *         -X=227 deg SW uphill along Travelator -> Platform -> Steep Viaduct Track, +Z=137 deg SE Tramway Ln).
 * Datum: y = 0.0 m at NE Entrance Plaza & Tramway Lane (~33 mPD).
 */
window.buildPeakTram = function buildPeakTram(detail) {
  const T = window.THREE;
  const root = new T.Group();
  const far = detail === "map";
  const hk = window.makeHKFinishes(root, detail);
  const PI = Math.PI;

  let seed = 18880530;
  const rand = () => ((seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296);

  function mkGroup(name, parent = root) {
    const g = new T.Group();
    g.name = name;
    parent.add(g);
    return g;
  }

  // Clickable architectural groups (tight along corridor Z in [-12, +12] so zero neighbor suppression)
  const gTower = mkGroup("peak_tram_st_johns_bldg");
  const gPortal = mkGroup("peak_tram_entrance_portal");
  const gEye = mkGroup("peak_tram_eye_of_infinity");
  const gTravelator = mkGroup("peak_tram_travelator_hall");
  const gPlatform = mkGroup("peak_tram_boarding_platform");
  const gTram = mkGroup("peak_tram_6th_gen_cars");
  const gTrack = mkGroup("peak_tram_inclined_track");

  // Non-clickable scenery groups (matching landmark.json scenery)
  const gPlaza = mkGroup("peak_tram_ground_and_plaza");
  const gRoads = mkGroup("peak_tram_flyover_and_roads");
  const gHill = mkGroup("peak_tram_hillside_and_planting");
  const gNight = mkGroup("peak_tram_night_glow");

  // Shared instancing helper to keep distant map draw calls super lean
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
  // 1. EXACT OSM-DERIVED COORDINATE CONSTANTS & TRACK SPLINE
  // =========================================================================
  const SJB_CX = 49.44, SJB_CZ = -0.17, SJB_RY = -0.3255;
  const SJB_L = 31.10, SJB_W = 13.30, SJB_R = 1.90;
  const SJB_Y_PODIUM = 4.80;
  const SJB_Y_LOBBY = 11.40;
  const SJB_Y_SHAFT0 = 14.00;
  const SJB_FLOORS = 21;
  const SJB_FH = 3.25;
  const SJB_Y_CROWN0 = SJB_Y_SHAFT0 + SJB_FLOORS * SJB_FH; // 82.25 m
  const SJB_Y_TOP = 89.80;

  // Eye of Infinity reflecting pool center (HK LandsD Z20 cadastral circle)
  const EYE_X = 75.5, EYE_Z = 2.0, EYE_Y0 = 0.24;

  // Continuous Peak Tram funicular track polyline NE -> SW (exact OSM ways 85404150..1046739316)
  const TRACK_KNOTS = [
    {s:  0.0, x: -41.05, y:  7.20, z: -3.25}, // NE track buffer stop inside platform
    {s: 32.8, x: -73.46, y: 11.40, z:  1.52}, // SW mouth of covered platform (7.3 deg)
    {s: 39.7, x: -80.29, y: 12.65, z:  2.73}, // Viaduct bridge 1 (10.3 deg)
    {s: 47.2, x: -87.68, y: 14.40, z:  4.02}, // Stream culvert bridge (13.1 deg)
    {s: 56.6, x: -96.81, y: 17.05, z:  6.23}, // Hillside viaduct climb (15.8 deg)
    {s: 70.0, x: -109.70, y: 21.65, z: 9.40}, // Steep hillside climb (18.9 deg)
  ];

  function sampleTrack(s) {
    const sc = Math.max(0, Math.min(TRACK_KNOTS[TRACK_KNOTS.length - 1].s, s));
    let i = 0;
    while (i < TRACK_KNOTS.length - 2 && sc > TRACK_KNOTS[i + 1].s) i++;
    const a = TRACK_KNOTS[i], b = TRACK_KNOTS[i + 1];
    const t = (sc - a.s) / Math.max(1e-6, b.s - a.s);
    const x = a.x + (b.x - a.x) * t;
    const y = a.y + (b.y - a.y) * t;
    const z = a.z + (b.z - a.z) * t;
    const dx = a.x - b.x, dy = a.y - b.y, dz = a.z - b.z;
    const horiz = Math.hypot(dx, dz) || 1;
    const len = Math.hypot(dx, dy, dz) || 1;
    return {
      x, y, z,
      tx: dx / len, ty: dy / len, tz: dz / len,
      fx: dx / horiz, fz: dz / horiz,
      rx: -dz / horiz, rz: dx / horiz,
      yaw: Math.atan2(-dz, dx),
      pitch: Math.atan2(dy, horiz),
    };
  }

  // =========================================================================
  // 2. CALIBRATED MATERIALS (Bright neutral tint where canvas maps attach!)
  // =========================================================================
  const mat = (color, roughness = 0.78, extra = {}) => new T.MeshStandardMaterial({color, roughness, ...extra});

  const mAlum = mat("#c8cdd2", 0.32, {metalness: 0.50});                          // St. John's Building brushed aluminum
  const mAlumDark = mat("#7b8289", 0.44, {metalness: 0.44});                      // Panel seams & crown trim
  const mChrome = mat("#eef3f7", 0.12, {metalness: 0.72});                        // Gleaming mirror-chrome megacolumns
  const mSplitGranite = mat(far ? "#6b737b" : "#dde2e6", 0.86, {metalness: 0.04});// 2022 medium-slate split-face granite
  const mDarkStone = mat("#444a50", 0.78, {metalness: 0.06});                     // Pool rim & plinth stone
  const mGraniteSteps = mat("#949a9f", 0.84);                                     // Garden Rd granite steps
  const mPlazaGrey = mat("#bcc0c4", 0.86);                                        // Grey granite forecourt paving
  const mBrickRed = mat("#ad6557", 0.88);                                         // HK red brick curved sidewalk
  const mAsphalt = mat("#4b5158", 0.94);                                          // Tramway Lane & Cotton Tree Dr deck
  const mConcrete = mat("#bfc1bd", 0.86);                                         // Flyover & viaduct concrete
  const mWhiteClad = mat("#eef0eb", 0.40, {metalness: 0.16});                     // 2022 AGC Design white aluminum cladding
  const mWhiteSoffit = mat("#e4e8eb", 0.44, {metalness: 0.20});                   // Canopy curved underside soffit
  const mOakWood = mat(far ? "#c69666" : "#f0dec8", 0.66, {metalness: 0.04});     // Warm oak boarding wall & travelator lining
  const mSeatWood = mat("#be8148", 0.60, {metalness: 0.04});                      // 6th-gen tram warm slatted timber benches
  const mTilePlat = mat(far ? "#6c7278" : "#dce0e4", 0.74, {metalness: 0.06});    // Platform ceramic tiles
  const mYellowEdge = mat("#e6ba32", 0.62);                                       // Platform tactile safety strip
  const mRedBooth = mat("#bd1b21", 0.52, {metalness: 0.08});                      // Madame Tussauds ticket booth inside portal
  const mDarkInterior = mat("#1b2026", 0.90);                                     // Deep recessed lobby & concourse interior
  const mBronzeEye = mat(far ? "#2d3034" : "#d8d8dc", 0.34, {metalness: 0.62});   // Lindy Lee cast silicon bronze
  const mTramGreen = mat("#124b31", 0.26, {metalness: 0.24});                     // Signature 6th-gen Peak Tram Green!
  const mTramRoof = mat("#f0efe8", 0.36, {metalness: 0.10});                      // Cream-white vaulted tram roof
  const mGoldTrim = mat("#cfa94e", 0.28, {metalness: 0.72});                      // Gold pinstripes & PEAK TRAMWAYS lettering
  const mCharcoal = mat("#2a3037", 0.54, {metalness: 0.42});                      // Rail fence, tram bumpers, frames, bellows
  const mSteelRail = mat("#929ba3", 0.28, {metalness: 0.80});                     // 1520 mm steel rails & braided haulage cable
  const mPulleyTeal = mat("#16a47e", 0.42, {metalness: 0.32});                    // Signature turquoise-green cable pulley housings!
  const mPoolWater = mat("#20323a", 0.08, {metalness: 0.42});                     // Dark reflecting pool under Eye of Infinity
  const mStreamWater = mat("#3b646c", 0.14, {metalness: 0.28});                   // Shadowed hillside nullah creek water
  const mHillSoil = mat("#4a623c", 0.94);                                         // Sloped hillside embankment turf
  const mRetainWall = mat("#7b7d77", 0.90);                                       // Hillside stone retaining wall
  const mLeafDark = mat("#2a5129", 0.92);
  const mLeafMid = mat("#3d6e34", 0.90);
  const mLeafBright = mat("#568940", 0.88);
  const mBougain = mat("#d43b7e", 0.74);                                          // Pink bougainvillea beside track (20251024 photo!)
  const mTrunk = mat("#5c4a3a", 0.94);

  // Reflective glass (identical registered names across all 3 tiers!)
  const mSjbGlass = mat("#345978", 0.16, {metalness: 0.30});
  const mLobbyGlass = mat("#182834", 0.18, {metalness: 0.28});
  const mSkyGlass = mat("#5b89a6", 0.16, {metalness: 0.22, transparent: true, opacity: far ? 0.84 : 0.52, side: T.DoubleSide});
  const mTramGlass = mat("#263d4a", 0.12, {metalness: 0.18, transparent: true, opacity: far ? 0.82 : 0.32, side: T.DoubleSide});
  const mBarrierGlass = mat("#86aec2", 0.14, {metalness: 0.16, transparent: true, opacity: far ? 0.76 : 0.40, side: T.DoubleSide});

  hk.glass("pt_sjb_glass", mSjbGlass, 0.58, 84, 3.25);
  hk.glass("pt_lobby_glass", mLobbyGlass, 0.42, 14, 3.0);
  hk.glass("pt_skylight_glass", mSkyGlass, 0.62, 24, 2.2);
  hk.glass("pt_tram_glass", mTramGlass, 0.28, 10, 1.5);
  hk.glass("pt_barrier_glass", mBarrierGlass, 0.34, 8, 1.4);

  hk.satin(mAlum, 0.50);
  hk.satin(mChrome, 0.86);
  hk.satin(mBronzeEye, 0.56);
  hk.satin(mTramGreen, 0.46);
  hk.satin(mSteelRail, 0.65);
  hk.masonry(mPlazaGrey, 1.2, 1.2, 1);
  hk.masonry(mBrickRed, 0.36, 0.22, 1);
  hk.masonry(mGraniteSteps, 1.4, 0.5, 1);
  hk.masonry(mRetainWall, 1.2, 0.6, 1);

  // Emissive lighting materials (boosted dynamically in night view!)
  const mWarmGlow = mat("#ffe9bd", 0.22, {emissive: "#ffbe58", emissiveIntensity: 0.42});
  const mSignGlow = mat("#fff4d6", 0.20, {emissive: "#ffd57e", emissiveIntensity: 0.60});
  const mTramHeadGlow = mat("#fff8e0", 0.14, {emissive: "#ffe49a", emissiveIntensity: 0.88});
  const mTramGreenLight = mat("#42ff96", 0.14, {emissive: "#1ae874", emissiveIntensity: 0.98});
  const mEyeStarGlow = mat("#ffe098", 0.20, {emissive: "#ffb340", emissiveIntensity: 0.25});
  const mOfficeLit = mat("#ffdfa8", 0.28, {emissive: "#f5bd62", emissiveIntensity: 1.25});

  // Helper: rounded-rectangle extruded prism for St. John's Building massing
  function makeRoundedRectGeo(len, wid, rad, height, segs = 6) {
    const hw = len * 0.5, hd = wid * 0.5, r = Math.min(rad, hw - 0.1, hd - 0.1);
    const sh = new T.Shape();
    sh.moveTo(-hw + r, -hd);
    sh.lineTo(hw - r, -hd);
    sh.absarc(hw - r, -hd + r, r, -PI / 2, 0, false);
    sh.lineTo(hw, hd - r);
    sh.absarc(hw - r, hd - r, r, 0, PI / 2, false);
    sh.lineTo(-hw + r, hd);
    sh.absarc(-hw + r, hd - r, r, PI / 2, PI, false);
    sh.lineTo(-hw, -hd + r);
    sh.absarc(-hw + r, -hd + r, r, PI, 1.5 * PI, false);
    const geo = new T.ExtrudeGeometry(sh, {depth: height, bevelEnabled: false, curveSegments: segs});
    geo.rotateX(-PI / 2);
    return geo;
  }

  // Helper: orient an object along a track sample s
  function placeOnTrack(obj, s, lateralZ = 0, upY = 0, reverseCar = false) {
    const p = sampleTrack(s);
    obj.position.set(p.x + p.rx * lateralZ, p.y + upY, p.z + p.rz * lateralZ);
    const dir = reverseCar ? -1 : 1;
    const xAxis = new T.Vector3(p.tx * dir, p.ty * dir, p.tz * dir).normalize();
    const worldUp = new T.Vector3(0, 1, 0);
    const zAxis = new T.Vector3().crossVectors(xAxis, worldUp).normalize();
    const yAxis = new T.Vector3().crossVectors(zAxis, xAxis).normalize();
    const m4 = new T.Matrix4().makeBasis(xAxis, yAxis, zAxis);
    obj.quaternion.setFromRotationMatrix(m4);
  }

  // =========================================================================
  // 3. ST. JOHN'S BUILDING (33 GARDEN ROAD, 1983) — CORE STRUCTURE
  // =========================================================================
  const sjbRoot = new T.Group();
  sjbRoot.position.set(SJB_CX, 0, SJB_CZ);
  sjbRoot.rotation.y = SJB_RY;
  gTower.add(sjbRoot);

  // Recessed sky-reflective glass core behind squircle windows
  const coreGeo = makeRoundedRectGeo(SJB_L - 0.56, SJB_W - 0.56, SJB_R - 0.28, SJB_Y_CROWN0 - SJB_Y_SHAFT0, far ? 4 : 8);
  const coreMesh = new T.Mesh(coreGeo, mSjbGlass);
  coreMesh.position.y = SJB_Y_SHAFT0;
  sjbRoot.add(coreMesh);

  // Podium recessed dark lobby core (y = 4.6 .. 11.4 m)
  const lobbyCoreGeo = makeRoundedRectGeo(SJB_L - 3.0, SJB_W - 3.0, 1.2, SJB_Y_LOBBY - SJB_Y_PODIUM + 0.4, 5);
  const lobbyCore = new T.Mesh(lobbyCoreGeo, mLobbyGlass);
  lobbyCore.position.y = SJB_Y_PODIUM - 0.2;
  sjbRoot.add(lobbyCore);

  // Lower ground concourse stone podium under SJB (ends cleanly at x=+11.5 so NE curved portal opens straight inside!)
  addBox(sjbRoot, mSplitGranite, -2.0, 2.38, 0, SJB_L - 4.2, 4.76, SJB_W - 0.5);

  // Transfer metallic rounded-corner spandrel band above chrome columns (y = 11.4 .. 14.0 m)
  const spandrelGeo = makeRoundedRectGeo(SJB_L, SJB_W, SJB_R, SJB_Y_SHAFT0 - SJB_Y_LOBBY, far ? 5 : 10);
  const spandrelMesh = new T.Mesh(spandrelGeo, mAlum);
  spandrelMesh.position.y = SJB_Y_LOBBY;
  sjbRoot.add(spandrelMesh);

  // Solid metallic rounded-corner mechanical crown parapet (y = 82.25 .. 89.80 m)
  const crownGeo = makeRoundedRectGeo(SJB_L, SJB_W, SJB_R, SJB_Y_TOP - SJB_Y_CROWN0, far ? 5 : 10);
  const crownMesh = new T.Mesh(crownGeo, mAlum);
  crownMesh.position.y = SJB_Y_CROWN0;
  sjbRoot.add(crownMesh);

  // Recessed rooftop concrete deck
  const roofDeckGeo = makeRoundedRectGeo(SJB_L - 1.2, SJB_W - 1.2, SJB_R - 0.5, 0.35, 5);
  const roofDeck = new T.Mesh(roofDeckGeo, mConcrete);
  roofDeck.position.y = SJB_Y_TOP - 0.9;
  sjbRoot.add(roofDeck);

  // Polished mirror-chrome cylindrical megacolumns supporting the tower (10 columns around perimeter)
  const colPositions = [
    [-13.4, -4.8], [-4.5, -4.8], [4.5, -4.8], [13.4, -4.8],
    [-13.4,  4.8], [-4.5,  4.8], [4.5,  4.8], [13.4,  4.8],
    [13.8, -1.8], [13.8, 1.8],
  ];
  for (const [cx, cz] of colPositions) {
    addCyl(sjbRoot, mChrome, cx, 0.5 * (SJB_Y_PODIUM + SJB_Y_LOBBY), cz, 0.64, SJB_Y_LOBBY - SJB_Y_PODIUM + 0.3);
  }

  // SW Semicircular Podium Apse (HK LandsD Z20 feature extending ~10.5 m SW of SJB)
  const apseCyl = new T.Mesh(new T.CylinderGeometry(5.1, 5.1, 10.6, far ? 12 : 28), mAlum);
  apseCyl.position.set(-SJB_L * 0.5 - 4.8, 5.3, 0.0);
  sjbRoot.add(apseCyl);
  addBox(sjbRoot, mAlum, -SJB_L * 0.5 - 2.4, 5.3, 0.0, 5.0, 10.6, 10.2);
  const apseGlass = new T.Mesh(new T.CylinderGeometry(5.18, 5.18, 2.4, far ? 12 : 28), mLobbyGlass);
  apseGlass.position.set(-SJB_L * 0.5 - 4.8, 6.8, 0.0);
  sjbRoot.add(apseGlass);

  // Far LOD simplified shaft banding (in close tiers, replaced by 84 Blender curved corners + 672 recessed squircle bays)
  if (far) {
    const shaftGeo = makeRoundedRectGeo(SJB_L, SJB_W, SJB_R, SJB_Y_CROWN0 - SJB_Y_SHAFT0, 5);
    const shaftMesh = new T.Mesh(shaftGeo, mAlum);
    shaftMesh.position.y = SJB_Y_SHAFT0;
    sjbRoot.add(shaftMesh);
    for (let fl = 0; fl < SJB_FLOORS; fl++) {
      const fy = SJB_Y_SHAFT0 + fl * SJB_FH + 1.62;
      addBox(sjbRoot, mSjbGlass, 0, fy, SJB_W * 0.5 + 0.04, SJB_L - 3.2, 1.85, 0.08);
      addBox(sjbRoot, mSjbGlass, 0, fy, -SJB_W * 0.5 - 0.04, SJB_L - 3.2, 1.85, 0.08);
      addBox(sjbRoot, mSjbGlass, SJB_L * 0.5 + 0.04, fy, 0, 0.08, 1.85, SJB_W - 3.2);
      addBox(sjbRoot, mSjbGlass, -SJB_L * 0.5 - 0.04, fy, 0, 0.08, 1.85, SJB_W - 3.2);
    }
  }

  // =========================================================================
  // 4. 2022 CURVED SPLIT-FACE GRANITE ENTRANCE PORTAL & FORECOURT PLAZA
  // =========================================================================
  // Mounted flush on St. John's Building NE short end (world midpoint 64.18, 4.81; ry = +PI/2 + SJB_RY = +1.2453 rad)
  // so local +Z faces ENE straight out into the arrival plaza & Eye of Infinity forecourt (exact match to 202610.jpg!)
  const portalRoot = new T.Group();
  portalRoot.position.set(64.18, 0, 4.81);
  portalRoot.rotation.y = PI * 0.5 + SJB_RY; // +1.2453 rad -> +Z faces ENE arrival plaza!
  gPortal.add(portalRoot);

  // Broad sweeping 3-tier curved split-face granite fascia lintel (r = 14.3 / 14.65 / 15.02 m, matching 202610.jpg!)
  // Completely unobstructed across the wide open entrance doorway (X_p in [-5.2, +5.2], y = 0 .. 3.35 m)!
  const tierSpecs = [
    {y0: 3.32, h: 0.44, rOut: 14.30, rIn: 12.60},
    {y0: 3.76, h: 0.48, rOut: 14.65, rIn: 12.75},
    {y0: 4.24, h: 0.94, rOut: 15.02, rIn: 12.90},
  ];
  for (const ts of tierSpecs) {
    const sh = new T.Shape();
    const a0 = -0.45, a1 = 0.45, segs = far ? 12 : 32;
    for (let k = 0; k <= segs; k++) {
      const a = a0 + (a1 - a0) * (k / segs);
      const px = ts.rOut * Math.sin(a), pz = ts.rOut * Math.cos(a) - 13.0;
      if (k === 0) sh.moveTo(px, -pz); else sh.lineTo(px, -pz);
    }
    for (let k = segs; k >= 0; k--) {
      const a = a0 + (a1 - a0) * (k / segs);
      const px = ts.rIn * Math.sin(a), pz = ts.rIn * Math.cos(a) - 13.0;
      sh.lineTo(px, -pz);
    }
    sh.closePath();
    const geo = new T.ExtrudeGeometry(sh, {depth: ts.h, bevelEnabled: false});
    geo.rotateX(-PI / 2);
    const m = new T.Mesh(geo, mSplitGranite);
    m.position.y = ts.y0;
    portalRoot.add(m);
  }

  // Recessed flanking doorway jamb walls tucked CLEANLY UNDER the 3-tier curved fascia (y=0..3.35 m, ZERO sign blocking!)
  addBox(portalRoot, mSplitGranite, -5.65, 1.68, -0.6, 2.2, 3.36, 3.8, 0.24);
  addBox(portalRoot, mSplitGranite,  5.65, 1.68, -0.6, 2.2, 3.36, 3.8, -0.24);

  // Curved split-face charcoal granite retaining wall sweeping NE behind Eye of Infinity reflecting pool
  const wallPts = [
    [66.4, -1.3, 4.95],
    [70.0, -3.1, 4.45],
    [74.0, -3.7, 3.85],
    [78.0, -3.5, 3.10],
    [81.4, -2.0, 2.30],
  ];
  for (let i = 0; i < wallPts.length - 1; i++) {
    const [x0, z0, h0] = wallPts[i], [x1, z1, h1] = wallPts[i + 1];
    const len = Math.hypot(x1 - x0, z1 - z0);
    const ang = -Math.atan2(z1 - z0, x1 - x0);
    const hm = 0.5 * (h0 + h1);
    addBox(gPortal, mSplitGranite, 0.5 * (x0 + x1), hm * 0.5, 0.5 * (z0 + z1), len + 0.45, hm, 1.35, ang);
  }

  // Deep recessed open concourse interior floor, ceiling, and back exhibition wall (y = 0 .. 3.4 m)
  addBox(portalRoot, mTilePlat, -0.2, 0.06, -5.5, 10.6, 0.12, 11.5);
  addBox(portalRoot, mDarkInterior, -0.2, 3.38, -5.5, 10.6, 0.16, 11.5);
  addBox(portalRoot, mDarkInterior, -0.2, 1.72, -10.8, 10.8, 3.4, 0.4);
  addBox(portalRoot, mRedBooth, -3.65, 1.55, -2.6, 1.35, 3.1, 3.8);

  // Eye of Infinity shallow curved reflecting pool & dark granite seating rim
  const poolGeo = new T.CylinderGeometry(4.6, 4.7, 0.28, far ? 16 : 36);
  const poolRim = new T.Mesh(poolGeo, mDarkStone);
  poolRim.position.set(EYE_X, 0.14, EYE_Z);
  poolRim.scale.set(1.18, 1.0, 0.88);
  gPlaza.add(poolRim);
  const poolWater = new T.Mesh(new T.CylinderGeometry(4.25, 4.25, 0.06, far ? 16 : 36), mPoolWater);
  poolWater.position.set(EYE_X, 0.28, EYE_Z);
  poolWater.scale.set(1.18, 1.0, 0.88);
  gPlaza.add(poolWater);
  addBox(gPlaza, mDarkStone, EYE_X, 0.24, EYE_Z, 1.8, 0.46, 2.2, -0.18);
  addBox(gPlaza, mSplitGranite, EYE_X + 0.6, 0.34, EYE_Z + 3.8, 3.4, 0.68, 0.65, -0.22);

  // Far LOD simplified Eye of Infinity ovoid (close tiers mount Blender peakTramEyeOfInfinity!)
  if (far) {
    const farEye = new T.Mesh(new T.TorusGeometry(2.1, 0.65, 8, 18), mBronzeEye);
    farEye.position.set(EYE_X, EYE_Y0 + 5.0, EYE_Z);
    farEye.scale.set(0.55, 1.82, 0.72);
    farEye.rotation.y = PI * 0.5 - 0.18;
    gEye.add(farEye);
  }

  // =========================================================================
  // 5. 2022 EXTENDED TERMINUS: SPIRAL-PORTAL TRAVELATOR HALL (X = -41 .. +23)
  // =========================================================================
  // Seamless covered link tunnel under Link Road connecting SJB SW apse into travelator hall
  addBox(gTravelator, mWhiteClad, 14.2, 2.35, -7.2, 18.8, 4.4, 6.8, 0.22);

  // Iconic 2022 AGC Design Spiral-Portal folded white aluminum travelator hall (extends seamlessly into platform head!)
  const travLen = 47.6;
  const travCenter = {x: -18.2, y: 4.35, z: -8.35};
  const travYaw = -0.105;
  const travPitch = -Math.atan2(6.5, 47.6);
  const travGroup = new T.Group();
  travGroup.position.set(travCenter.x, travCenter.y, travCenter.z);
  travGroup.rotation.order = "YXZ";
  travGroup.rotation.y = travYaw;
  travGroup.rotation.z = travPitch;
  gTravelator.add(travGroup);

  addBox(travGroup, mConcrete, 0, -0.40, 0, travLen, 0.8, 7.6);
  addBox(travGroup, mWhiteClad, 0, 2.1, -3.55, travLen, 4.2, 0.45);
  addBox(travGroup, mWhiteClad, 0, 2.1,  3.55, travLen, 4.2, 0.45);
  addBox(travGroup, mWhiteClad, 0, 4.45, -2.35, travLen, 0.42, 2.95, 0, 0.34, 0);
  addBox(travGroup, mWhiteClad, 0, 4.45,  2.35, travLen, 0.42, 2.95, 0, -0.34, 0);
  addBox(travGroup, mSkyGlass, 0, 4.92, 0, travLen - 1.2, 0.10, 2.45);

  // =========================================================================
  // 6. 2022 BOARDING & ALIGHTING PLATFORM (OSM way/1046739314, s = 0 .. 33 m)
  // =========================================================================
  const platGroup = new T.Group();
  placeOnTrack(platGroup, 16.4, 0, 0, false);
  gPlatform.add(platGroup);

  const PLAT_LEN = 34.0;
  // Grounded platform foundation plinth (top tracks 7.3 deg slope, bottom dead-flat at y=-0.35 m!)
  {
    const pMid = sampleTrack(16.4);
    const platBaseSh = new T.Shape();
    platBaseSh.moveTo(-18.0, -0.35);
    platBaseSh.lineTo( 18.0, -0.35);
    platBaseSh.lineTo( 18.0,  6.95);
    platBaseSh.lineTo(-18.0, 11.50);
    platBaseSh.closePath();
    const platBaseGeo = new T.ExtrudeGeometry(platBaseSh, {depth: 12.6, bevelEnabled: false});
    const platBaseMesh = new T.Mesh(platBaseGeo, mConcrete);
    const platBaseG = new T.Group();
    platBaseG.position.set(pMid.x, 0, pMid.z);
    platBaseG.rotation.y = pMid.yaw;
    platBaseMesh.position.z = -6.7;
    platBaseG.add(platBaseMesh);
    gPlatform.add(platBaseG);
  }
  addBox(platGroup, mDarkStone, 0, -0.18, 0, PLAT_LEN + 1.0, 0.36, 3.2);
  // SE Alighting Platform deck (+Z = +1.45 .. +5.45 m)
  addBox(platGroup, mTilePlat, 0, 0.32, 3.55, PLAT_LEN, 0.64, 4.10);
  addBox(platGroup, mYellowEdge, 0, 0.65, 1.56, PLAT_LEN, 0.03, 0.16);
  // NW Boarding Platform deck (-Z = -1.45 .. -6.20 m)
  addBox(platGroup, mTilePlat, 0, 0.32, -3.85, PLAT_LEN, 0.64, 4.65);
  addBox(platGroup, mYellowEdge, 0, 0.65, -1.56, PLAT_LEN, 0.03, 0.16);
  // Warm oak-timber paneled boarding back wall (-Z = -6.10 m) + NE boarding portal junction
  addBox(platGroup, mOakWood, 0, 2.85, -6.10, PLAT_LEN + 1.5, 4.8, 0.45);
  addBox(platGroup, mWhiteClad, 3.5, 4.95, -5.65, PLAT_LEN - 5.0, 1.35, 0.55, 0, 0.24, 0);
  addBox(platGroup, mTilePlat, 17.5, 0.32, 0, 2.6, 0.64, 10.6);

  // SE Alighting platform canopy columns (7 bays)
  for (let b = 0; b <= 7; b++) {
    const cx = -17.0 + b * 4.86;
    addBox(platGroup, mCharcoal, cx, 2.25, 5.25, 0.24, 3.45, 0.28);
  }
  if (far) {
    addBox(platGroup, mWhiteClad, 0, 4.45, 3.10, PLAT_LEN + 1.0, 0.48, 4.90, 0, 0.12, 0);
    addBox(platGroup, mWhiteClad, 0, 5.05, -4.10, PLAT_LEN, 0.40, 4.20, 0, -0.08, 0);
  }

  // =========================================================================
  // 7. STEEP INCLINED DUAL-RAIL TRACK VIADUCT & HAULAGE CABLE (s = 0 .. 70 m)
  // =========================================================================
  const N_SEG = far ? 16 : 36;
  const S_MAX = 70.0;
  for (let i = 0; i < N_SEG; i++) {
    const s0 = (i / N_SEG) * S_MAX;
    const s1 = ((i + 1) / N_SEG) * S_MAX;
    const sm = 0.5 * (s0 + s1);
    const p0 = sampleTrack(s0), p1 = sampleTrack(s1);
    const segLen = Math.hypot(p1.x - p0.x, p1.y - p0.y, p1.z - p0.z);
    const segObj = new T.Group();
    placeOnTrack(segObj, sm, 0, 0, false);
    gTrack.add(segObj);

    if (sm > 32.0) {
      addBox(segObj, mConcrete, 0, -0.35, 0, segLen + 0.12, 0.72, 3.85);
      addBox(segObj, mConcrete, 0, 0.18, -1.82, segLen + 0.08, 0.40, 0.22);
      addBox(segObj, mConcrete, 0, 0.18,  1.82, segLen + 0.08, 0.40, 0.22);
    }
    addBox(segObj, mSteelRail, 0, 0.08, -0.76, segLen + 0.06, 0.16, 0.10);
    addBox(segObj, mSteelRail, 0, 0.08,  0.76, segLen + 0.06, 0.16, 0.10);
    addBox(segObj, mSteelRail, 0, 0.11,  0.00, segLen + 0.06, 0.06, 0.06);
  }

  // Concrete viaduct piers grounded cleanly down to y=-0.35 m inside sloped hillside terrain
  for (const sp of [37, 44, 52, 60, 68]) {
    const p = sampleTrack(sp);
    const yBot = -0.35;
    const pierH = Math.max(2.0, (p.y - 0.55) - yBot);
    addBox(gTrack, mConcrete, p.x, yBot + pierH * 0.5, p.z, 1.35, pierH, 3.3, p.yaw);
  }

  if (far) {
    for (const [sc, rev] of [[25.0, false], [41.9, true]]) {
      const carG = new T.Group();
      placeOnTrack(carG, sc, 0, 0.14, rev);
      gTram.add(carG);
      addBox(carG, mTramGreen, 0, 1.78, 0, 16.0, 2.62, 2.54);
      addBox(carG, mTramRoof, 0, 3.24, 0, 16.1, 0.36, 2.58);
      addBox(carG, mTramGlass, 0, 2.15, 0, 14.8, 1.25, 2.58);
    }
  }

  // =========================================================================
  // 8. SITE SCENERY: PLAZA, COTTON TREE FLYOVER, SMOOTH HILLSIDE & ORGANIC TREES
  // =========================================================================
  const islandPts = [
    [85.5, 2.0], [83.5, 8.2], [75.0, 12.6], [62.0, 13.8], [40.0, 7.2],
    [20.0, -2.5], [16.5, -8.5], [22.5, -13.5], [45.0, -11.8], [67.0, -5.8], [80.0, -3.5],
  ];
  const islSh = new T.Shape();
  islSh.moveTo(islandPts[0][0], -islandPts[0][1]);
  for (let i = 1; i < islandPts.length; i++) islSh.lineTo(islandPts[i][0], -islandPts[i][1]);
  islSh.closePath();
  const islGeo = new T.ExtrudeGeometry(islSh, {depth: 0.44, bevelEnabled: false});
  islGeo.rotateX(-PI / 2);
  const islMesh = new T.Mesh(islGeo, mPlazaGrey);
  islMesh.position.y = -0.42;
  gPlaza.add(islMesh);

  // Curved HK red-brick pedestrian sidewalk edging along Tramway Lane & Garden Road
  const brickPts = [
    [84.5, 3.2], [81.5, 8.6], [73.5, 11.8], [62.5, 12.5], [52.0, 9.8],
    [53.5, 7.2], [63.0, 9.8], [72.0, 8.8], [79.0, 6.2], [81.8, 2.5],
  ];
  const brSh = new T.Shape();
  brSh.moveTo(brickPts[0][0], -brickPts[0][1]);
  for (let i = 1; i < brickPts.length; i++) brSh.lineTo(brickPts[i][0], -brickPts[i][1]);
  brSh.closePath();
  const brGeo = new T.ExtrudeGeometry(brSh, {depth: 0.06, bevelEnabled: false});
  brGeo.rotateX(-PI / 2);
  const brMesh = new T.Mesh(brGeo, mBrickRed);
  brMesh.position.y = 0.01;
  gPlaza.add(brMesh);

  // Street asphalt ribbons along Tramway Lane & Garden Rd edge (grounded cleanly at y >= -0.40)
  addBox(gRoads, mAsphalt, 56.0, -0.24, 15.2, 68.0, 0.28, 6.2, -0.22);
  addBox(gRoads, mAsphalt, 52.0, 0.55, -14.2, 70.0, 0.28, 6.8, -0.24, 0, -0.045);

  // Short Link Road overpass bridge grounded cleanly on solid concrete abutments!
  addBox(gRoads, mConcrete, 11.5, 4.95, -6.2, 7.2, 0.65, 17.5, 0.16);
  addBox(gRoads, mAsphalt,  11.5, 5.30, -6.2, 6.4, 0.08, 17.3, 0.16);
  addBox(gRoads, mConcrete, 11.5, 5.55, -14.7, 7.2, 0.60, 0.32, 0.16);
  addBox(gRoads, mConcrete, 11.5, 5.55,   2.3, 7.2, 0.60, 0.32, 0.16);
  addBox(gRoads, mConcrete, 13.0, 2.35, -14.2, 6.8, 5.1, 2.4, 0.16);
  addBox(gRoads, mConcrete, 10.2, 2.35,   1.8, 6.8, 5.1, 2.4, 0.16);

  // Cotton Tree Drive elevated flyover span soaring cleanly ABOVE the platform canopy!
  // Piers sit OUTSIDE platform edges (z = -7.6 m behind oak wall & z = +7.2 m outside heritage rail fence)
  const flySpan = new T.Group();
  flySpan.position.set(-43.0, 18.6, -4.6);
  flySpan.rotation.order = "YXZ";
  flySpan.rotation.y = -0.14;
  flySpan.rotation.z = -0.115;
  gRoads.add(flySpan);
  addBox(flySpan, mConcrete, 0, 0, 0, 44.0, 1.15, 12.2);
  addBox(flySpan, mAsphalt, 0, 0.60, 0, 44.0, 0.08, 11.2);
  addBox(flySpan, mConcrete, 0, 1.05, -5.9, 44.0, 0.95, 0.36);
  addBox(flySpan, mConcrete, 0, 1.05,  5.9, 44.0, 0.95, 0.36);
  // Plumb vertical structural piers & pier cap beams grounded cleanly to y=-0.35 m outside platform & travelator!
  // West zS=+12.8 clears SE heritage rail fence (Z_plat=+6.7 m > +5.48 m); East zN=-11.8 clears travelator hall!
  flySpan.updateMatrix();
  for (const [px, zN, zS] of [[-13.5, -7.2, 12.8], [13.5, -11.8, 8.2]]) {
    const zMid = 0.5 * (zN + zS), capLen = (zS - zN) + 1.6;
    addBox(flySpan, mWhiteClad, px, -1.25, zMid, 1.75, 1.35, capLen);
    for (const pz of [zN, zS]) {
      const topW = new T.Vector3(px, -1.25, pz).applyMatrix4(flySpan.matrix);
      const yBot = -0.35;
      const ph = topW.y - yBot;
      addBox(gRoads, mWhiteClad, topW.x, yBot + ph * 0.5, topW.z, 1.45, ph, 1.40, flySpan.rotation.y);
      addBox(gRoads, mConcrete,  topW.x, yBot + 0.40,     topW.z, 2.05, 0.80, 2.00, flySpan.rotation.y);
    }
  }

  // Smooth continuous sculpted hillside terrain slope (upward-facing normals + shared sampleHill grounding!)
  const HILL_S0 = 28.0, HILL_S1 = 72.0;
  const HILL_LAT_OFFS = [-11.5, -7.6, -4.0, 0.0, 4.0, 7.8, 11.5];
  const HILL_LAT_DY   = [  2.2,  0.8, -1.2, -2.8, -3.6, -5.8, -9.2];

  function interpHillDy(dz) {
    if (dz <= HILL_LAT_OFFS[0]) return HILL_LAT_DY[0];
    const last = HILL_LAT_OFFS.length - 1;
    if (dz >= HILL_LAT_OFFS[last]) return HILL_LAT_DY[last];
    for (let j = 0; j < last; j++) {
      if (dz <= HILL_LAT_OFFS[j + 1]) {
        const u = (dz - HILL_LAT_OFFS[j]) / (HILL_LAT_OFFS[j + 1] - HILL_LAT_OFFS[j]);
        return HILL_LAT_DY[j] + (HILL_LAT_DY[j + 1] - HILL_LAT_DY[j]) * u;
      }
    }
    return HILL_LAT_DY[last];
  }

  function sampleHill(s, dz) {
    const sc = Math.max(HILL_S0, Math.min(HILL_S1, s));
    const t = (sc - HILL_S0) / (HILL_S1 - HILL_S0);
    const p = sampleTrack(Math.min(70.0, sc));
    const extraS = Math.max(0, sc - 70.0);
    const cx = p.x - p.fx * extraS, cz = p.z - p.fz * extraS;
    const cy = p.y + extraS * 0.34;
    const fade = Math.min(1.0, t * 2.8);
    const streamDip = Math.exp(-((sc - 47.2) ** 2) / 14.0) * 2.4;
    const vy = Math.max(0.0, (cy + interpHillDy(dz) - streamDip) * fade);
    return {x: cx + p.rx * dz, y: vy, z: cz + p.rz * dz, p};
  }

  function buildSmoothHillside() {
    const segs = 16;
    const verts = [];
    const indices = [];
    const cols = HILL_LAT_OFFS.length;

    for (let i = 0; i <= segs; i++) {
      const s = HILL_S0 + (HILL_S1 - HILL_S0) * (i / segs);
      for (let j = 0; j < cols; j++) {
        const hp = sampleHill(s, HILL_LAT_OFFS[j]);
        verts.push(hp.x, hp.y, hp.z);
      }
    }
    // Top hill surface (CCW upward-facing +Y normals!)
    for (let i = 0; i < segs; i++) {
      for (let j = 0; j < cols - 1; j++) {
        const a = i * cols + j, b = (i + 1) * cols + j, c = (i + 1) * cols + j + 1, d = i * cols + j + 1;
        indices.push(a, b, c, a, c, d);
      }
    }
    // Solid skirt down to y = -0.35 m along all 4 perimeter edges so zero floating underside!
    const baseOff = verts.length / 3;
    const perim = [];
    for (let j = 0; j < cols; j++) perim.push(j);
    for (let i = 1; i <= segs; i++) perim.push(i * cols + (cols - 1));
    for (let j = cols - 2; j >= 0; j--) perim.push(segs * cols + j);
    for (let i = segs - 1; i >= 1; i--) perim.push(i * cols);
    for (const idx of perim) {
      verts.push(verts[idx * 3], -0.35, verts[idx * 3 + 2]);
    }
    const pn = perim.length;
    for (let k = 0; k < pn; k++) {
      const kn = (k + 1) % pn;
      const t0 = perim[k], t1 = perim[kn], b0 = baseOff + k, b1 = baseOff + kn;
      indices.push(t0, t1, b1, t0, b1, b0);
    }

    const geo = new T.BufferGeometry();
    geo.setAttribute("position", new T.Float32BufferAttribute(verts, 3));
    geo.setIndex(indices);
    geo.computeVertexNormals();
    gHill.add(new T.Mesh(geo, mHillSoil));
  }
  buildSmoothHillside();

  // Stepped granite retaining toe wall grounded cleanly along the SE hillside base (y = -0.35 m up to slope toe)
  for (const [s0, s1] of [[34, 46], [46, 58], [58, 71]]) {
    const a = sampleHill(s0, 11.4), b = sampleHill(s1, 11.4);
    const len = Math.hypot(b.x - a.x, b.z - a.z);
    const ang = -Math.atan2(b.z - a.z, b.x - a.x);
    const topY = Math.max(1.2, 0.5 * (a.y + b.y) + 0.45);
    const h = topY + 0.35;
    addBox(gHill, mRetainWall, 0.5 * (a.x + b.x), -0.35 + h * 0.5, 0.5 * (a.z + b.z), len + 0.4, h, 1.15, ang);
  }

  // Grounded sloped hillside stream culvert channel under viaduct (s = 47.2, embedded solidly into slope!)
  {
    const dzStops = [-7.5, -3.5, 0.0, 4.0, 7.8, 11.2];
    for (let k = 0; k < dzStops.length - 1; k++) {
      const a = sampleHill(47.2, dzStops[k]);
      const b = sampleHill(47.2, dzStops[k + 1]);
      const dx = b.x - a.x, dy = b.y - a.y, dz = b.z - a.z;
      const horiz = Math.hypot(dx, dz), len = Math.hypot(dx, dy, dz);
      const yaw = -Math.atan2(dz, dx);
      const pitch = Math.atan2(dy, horiz);
      const cg = new T.Group();
      cg.position.set(0.5 * (a.x + b.x), 0.5 * (a.y + b.y) + 0.05, 0.5 * (a.z + b.z));
      cg.rotation.order = "YXZ";
      cg.rotation.y = yaw;
      cg.rotation.z = pitch;
      gHill.add(cg);
      // Deep solid concrete channel trough embedded 2.2 m into hillside slope (zero floating void!)
      addBox(cg, mConcrete,    0, -1.05,  0.00, len + 0.25, 2.15, 3.60);
      addBox(cg, mConcrete,    0,  0.24, -1.62, len + 0.25, 0.56, 0.36);
      addBox(cg, mConcrete,    0,  0.24,  1.62, len + 0.25, 0.56, 0.36);
      addBox(cg, mStreamWater, 0,  0.08,  0.00, len + 0.12, 0.10, 2.86);
    }
  }

  // Organic multi-tuft subtropical trees (every trunk embedded 1.2 m into sampleHill; view-tram foreground clear!)
  const tuftGeo = new T.DodecahedronGeometry(1, far ? 0 : 1);
  function addOrganicTree(x, y, z, scale, height, matA, matB) {
    if (height > 2.6) {
      const trunkH = height * 0.72 + 1.2;
      addCyl(gHill, mTrunk, x, y + height * 0.34 - 0.6, z, 0.16 * scale, trunkH, 0.04, -0.03, true);
    }
    const tufts = far ? 3 : 6;
    for (let k = 0; k < tufts; k++) {
      const a = (k / tufts) * PI * 2 + rand() * 0.7;
      const rad = (k === 0 ? 0.0 : (0.55 + rand() * 0.45)) * scale;
      const rSub = (k === 0 ? 1.05 : 0.62 + rand() * 0.32) * scale;
      const ty = y + height * 0.66 + (k === 0 ? 0.35 : (rand() - 0.35) * 0.65) * scale;
      pushInst(gHill, tuftGeo, k % 2 ? matB : matA, x + Math.cos(a) * rad, ty, z + Math.sin(a) * rad, rSub * 1.15, rSub * 0.72, rSub * 1.05, rand() * 0.4, rand() * PI, rand() * 0.4);
    }
  }

  // NW backdrop subtropical banyan canopy + uphill SE trees grounded strictly inside hillside terrain (view-tram left edge clear!)
  const hillsideTreeSpecs = [
    [35.5, -7.2, 2.2, 5.4, mLeafDark, mLeafMid],
    [43.0, -7.6, 2.4, 6.2, mLeafMid, mLeafBright],
    [51.5, -7.4, 2.6, 6.8, mLeafDark, mLeafMid],
    [60.5, -7.2, 2.5, 6.6, mLeafMid, mLeafBright],
    [68.0, -7.0, 2.3, 6.0, mLeafDark, mLeafMid],
    // Uphill SE slope trees well inside terrain (dz=+7.2/+7.8 < 11.5) & outside view-tram left border
    [60.0,  7.2, 2.2, 5.6, mLeafDark, mLeafMid],
    [68.0,  7.8, 2.3, 6.0, mLeafMid, mLeafBright],
  ];
  for (const [s, dz, sc, h, mA, mB] of hillsideTreeSpecs) {
    const hp = sampleHill(s, dz);
    addOrganicTree(hp.x, hp.y, hp.z, sc, h, mA, mB);
  }

  // Delicate layered greenery & shrubs crowning the curved split-face granite entrance terrace (202610.jpg)
  const terraceShrubs = [
    [62.8, 5.15,  5.6, 0.95, 1.3, mLeafMid, mLeafBright],
    [65.4, 5.15,  2.8, 1.05, 1.6, mLeafDark, mLeafMid],
    [67.8, 4.95, -0.8, 1.20, 2.4, mLeafMid, mLeafBright],
    [71.6, 4.45, -3.2, 1.45, 3.2, mLeafDark, mLeafMid],
    [76.4, 3.65, -3.6, 1.35, 3.0, mLeafMid, mLeafBright],
    [80.4, 2.65, -2.5, 1.15, 2.4, mLeafDark, mLeafMid],
  ];
  for (const s of terraceShrubs) addOrganicTree(...s);

  // =========================================================================
  // 9. CLOSE TIER DELEGATION (mapExterior & viewer: 5 Blender sculpts + full detail)
  // =========================================================================
  let closeApi = null;
  if (!far && window.peakTramCloseDetails) {
    closeApi = window.peakTramCloseDetails({
      T, root, hk, rand, far,
      gTower, gPortal, gEye, gTravelator, gPlatform, gTram, gTrack, gPlaza, gRoads, gHill, gNight,
      sjbRoot, portalRoot, travGroup, platGroup, flySpan,
      addBox, addCyl, pushInst, sampleTrack, placeOnTrack, sampleHill,
      SJB_CX, SJB_CZ, SJB_RY, SJB_L, SJB_W, SJB_R, SJB_Y_PODIUM, SJB_Y_LOBBY, SJB_Y_SHAFT0, SJB_FLOORS, SJB_FH, SJB_Y_CROWN0, SJB_Y_TOP,
      EYE_X, EYE_Z, EYE_Y0, PLAT_LEN, S_MAX,
      mAlum, mAlumDark, mChrome, mSplitGranite, mDarkStone, mGraniteSteps, mPlazaGrey, mBrickRed,
      mAsphalt, mConcrete, mWhiteClad, mWhiteSoffit, mOakWood, mSeatWood, mTilePlat, mYellowEdge,
      mRedBooth, mDarkInterior, mBronzeEye, mTramGreen, mTramRoof, mGoldTrim, mCharcoal, mSteelRail,
      mPulleyTeal, mPoolWater, mStreamWater, mLeafDark, mLeafMid, mLeafBright, mBougain, mTrunk,
      mSjbGlass, mLobbyGlass, mSkyGlass, mTramGlass, mBarrierGlass,
      mWarmGlow, mSignGlow, mTramHeadGlow, mTramGreenLight, mEyeStarGlow, mOfficeLit,
    });
  }

  flushBatches();

  // =========================================================================
  // 10. CURATED DETAIL VIEWS & DYNAMIC NIGHT MODE
  // =========================================================================
  root.userData.detailViews = {
    orbit: {
      target: [0, 26, 2],
      theta: 0.42,
      phi: 1.08,
      span: 142,
      frameWidth: 210,
      mobile: {span: 158, frameWidth: 170},
      note: "花園道 33 號聖約翰大廈、無限之眼入口廣場、螺旋天幕月台及第六代纜車攀坡全貌",
    },
    plaza: {
      target: [67.8, 3.6, 3.8],
      theta: 0.98,
      phi: 1.49,
      distance: 21,
      fieldOfView: 48,
      mobile: {distance: 26, fieldOfView: 52},
      note: "2022 年翻新弧形深灰花崗岩總站門廊、《THE PEAK TRAM 山頂纜車》常設招牌與入口大堂",
    },
    eye: {
      target: [75.0, 5.2, 2.0],
      theta: 1.42,
      phi: 1.46,
      distance: 18,
      fieldOfView: 44,
      mobile: {distance: 22, fieldOfView: 48},
      note: "李林迪（Lindy Lee，2022）10 米鑄青銅雕塑《無限之眼》與入口廣場倒影水池",
    },
    tram: {
      target: [-82.5, 14.5, 2.6],
      theta: -0.36,
      phi: 1.34,
      distance: 24,
      fieldOfView: 44,
      mobile: {distance: 30, fieldOfView: 48},
      note: "第六代「纜車綠」33 米雙卡纜車、弧形全景玻璃天窗與碧綠牽引纜索滑輪組",
    },
    platform: {
      target: [-61.5, 10.3, -0.6],
      theta: 1.38,
      phi: 1.52,
      distance: 13.8,
      fieldOfView: 52,
      mobile: {distance: 16.5, fieldOfView: 56},
      note: "2022 年擴建登車／落車月台、懸挑弧形白鋁天幕、原木牆身與紅棉路高架天橋底",
    },
    travelator: {
      target: [-17.5, 7.2, -7.8],
      theta: 0.58,
      phi: 1.04,
      distance: 46,
      fieldOfView: 44,
      mobile: {distance: 56, fieldOfView: 48},
      note: "AGC Design 螺旋摺面鋁板自動行人道通道與貫通中脊線性採光天窗",
    },
    tower: {
      target: [49.4, 46.0, 0.0],
      theta: 0.56,
      phi: 1.32,
      distance: 142,
      fieldOfView: 46,
      mobile: {distance: 162, fieldOfView: 48},
      note: "1983 年聖約翰大廈（關吳黃建築師事務所）：圓角鋁板幕牆、圓角矩形窗與鏡面鋼圓柱",
    },
    night: {
      target: [0, 27, 2],
      theta: 0.48,
      phi: 1.12,
      span: 146,
      frameWidth: 215,
      mobile: {span: 162, frameWidth: 175},
      exposure: 1.24,
      lightScale: [0.34, 0.36, 0.46],
      note: "中環總站夜景：《無限之眼》星孔內光、背光招牌、月台暖光與第六代纜車翠綠號誌燈",
    },
  };

  root.userData.setPreviewView = id => {
    const isNight = id === "night";
    if (hk.strength) hk.strength.value = isNight ? 0.14 : 1.0;
    mWarmGlow.emissiveIntensity = isNight ? 1.85 : 0.42;
    mSignGlow.emissiveIntensity = isNight ? 2.20 : 0.60;
    mTramHeadGlow.emissiveIntensity = isNight ? 2.60 : 0.88;
    mTramGreenLight.emissiveIntensity = isNight ? 2.80 : 0.98;
    mEyeStarGlow.emissiveIntensity = isNight ? 2.40 : 0.25;
    gNight.visible = isNight;
    if (closeApi && closeApi.setNight) closeApi.setNight(isNight);
  };
  gNight.visible = false;

  hk.finish();
  return root;
};
