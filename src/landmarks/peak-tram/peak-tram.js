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

  // Clickable architectural groups (tight along corridor so zero neighbor suppression)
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
  const unitCyl = new T.CylinderGeometry(1, 1, 1, far ? 8 : 20);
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
  // 1. EXACT OSM-DERIVED COORDINATE CONSTANTS & SMOOTH TRACK SPLINE
  // =========================================================================
  const SJB_CX = 49.44, SJB_CZ = -0.17, SJB_RY = -0.3255;
  const SJB_L = 31.10, SJB_W = 13.30, SJB_R = 1.90;
  const SJB_Y_PODIUM = 4.80;
  const SJB_Y_LOBBY = 11.40;
  const SJB_Y_SHAFT0 = 14.00;
  const SJB_FLOORS = 21;
  const SJB_FH = 3.25;
  const SJB_Y_CROWN0 = SJB_Y_SHAFT0 + SJB_FLOORS * SJB_FH; // 82.25 m
  const SJB_Y_TOP = 90.60; // Sleek tall anodized silver mechanical crown (04.jpg!)

  // Eye of Infinity flush reflecting pool center (HK LandsD Z20 cadastral circle)
  const EYE_X = 75.5, EYE_Z = 2.0, EYE_Y0 = 0.08;

  // Continuous Peak Tram funicular track NE -> SW:
  // s in [0.0, 40.0] is ONE exact uniform 7.3 deg straight 2022 expanded platform so the 33 m 2-car train sits with ZERO V-kink!
  // s in [40.0, 70.0] transitions via smooth C1 quadratic/cubic curvature onto the steep hillside incline (09.jpg)!
  const PLAT_S_END = 40.0;
  const P0 = {x: -41.05, y: 7.20, z: -3.25};
  // Unit horizontal direction going SW uphill along platform (exact OSM way 1046739314)
  const PLAT_UX = -0.9893, PLAT_UZ = 0.1456;
  const PLAT_SLOPE = 0.1282; // tan(7.3 deg)

  function trackPos(s) {
    const sc = Math.max(0, Math.min(70.0, s));
    if (sc <= PLAT_S_END) {
      return {
        x: P0.x + PLAT_UX * sc,
        y: P0.y + PLAT_SLOPE * sc,
        z: P0.z + PLAT_UZ * sc,
      };
    }
    // Smooth C1 tangent-continuous curved climb uphill beyond platform mouth (s > 40.0 m)
    const u = sc - PLAT_S_END; // 0 .. 30.0 m
    const t = u / 30.0;
    const xEnd = P0.x + PLAT_UX * PLAT_S_END;
    const yEnd = P0.y + PLAT_SLOPE * PLAT_S_END;
    const zEnd = P0.z + PLAT_UZ * PLAT_S_END;
    const curveZ = 3.10 * (t * t) * (1.0 + 0.12 * t);
    const curveX = -0.40 * (t * t);
    const climbExtra = 4.95 * (t * t) * (1.0 - 0.10 * t);
    return {
      x: xEnd + PLAT_UX * u + curveX,
      y: yEnd + PLAT_SLOPE * u + climbExtra,
      z: zEnd + PLAT_UZ * u + curveZ,
    };
  }

  function sampleTrack(s) {
    const sc = Math.max(0, Math.min(70.0, s));
    const p = trackPos(sc);
    const eps = 0.25;
    const pa = trackPos(Math.max(0, sc - eps));
    const pb = trackPos(Math.min(70.0, sc + eps));
    // Forward direction (+X of local frame) points downhill NE (from pb -> pa), matching car orientation
    const dx = pa.x - pb.x, dy = pa.y - pb.y, dz = pa.z - pb.z;
    const horiz = Math.hypot(dx, dz) || 1;
    const len = Math.hypot(dx, dy, dz) || 1;
    return {
      x: p.x, y: p.y, z: p.z,
      tx: dx / len, ty: dy / len, tz: dz / len,
      fx: dx / horiz, fz: dz / horiz,
      rx: -dz / horiz, rz: dx / horiz,
      yaw: Math.atan2(-dz, dx),
      pitch: Math.atan2(dy, horiz),
    };
  }

  // =========================================================================
  // 2. CALIBRATED MATERIALS (Upgraded with metric shaders & HK_PROPS in close tier!)
  // =========================================================================
  const mat = (color, roughness = 0.78, extra = {}) => new T.MeshStandardMaterial({color, roughness, ...extra});

  const mAlum = mat(far ? "#b4bec8" : "#9ca6b0", far ? 0.34 : 0.24, {metalness: far ? 0.30 : 0.74}); // Reflective silver-grey SJB aluminum (06/10/17.jpg)
  const mAlumDark = mat("#3d444c", 0.42, {metalness: 0.52});                      // Panel seams, gaskets & dark anodized trim
  const mChrome = mat("#e8eef4", 0.06, {metalness: 0.94});                        // Mirror-polished stainless steel megacolumns (06/18/19.jpg)
  const mSplitGranite = mat(far ? "#8f959b" : "#959ba1", 0.88, {metalness: 0.03});// Cool medium-light silver-grey rough-chiselled granite (02/07/11.jpg)
  const mDarkStone = mat("#404448", 0.76, {metalness: 0.06});                     // Dark slate lobby floor, trackbed, curbs
  const mGraniteSteps = mat("#9ca0a4", 0.82);                                     // Garden Rd granite steps & flush pool ring
  const mPlazaGrey = mat("#92979c", 0.86);                                        // Medium-grey square granite sett plaza paving (02/11.jpg)
  const mBrickRed = mat("#ad695c", 0.88);                                         // Crisp herringbone HK terracotta-red brick sidewalk
  const mWalkFade = mat("#ad695c", 0.88, {vertexColors: true, transparent: true, alphaTest: 0.015, depthWrite: true}); // Feathered NW footpath
  const mAsphalt = mat("#464b52", 0.94);                                          // Elevated flyover carriageway asphalt
  const mRoadFade = mat("#464b52", 0.94, {vertexColors: true, transparent: true, alphaTest: 0.015, depthWrite: true}); // Feathered ground roads
  const mCorridorGround = mat("#ffffff", 0.94, {vertexColors: true, transparent: true, alphaTest: 0.015, depthWrite: true}); // Feathered under-flyover & corridor site ground
  const mConcrete = mat("#b4b7b2", 0.88);                                         // Weathered architectural concrete viaducts & flyover
  const mFlyConcrete = mat("#b4b7b2", 0.88, {transparent: true, alphaTest: 0.015, depthWrite: true}); // Flyover deck with feathered SW/NE ends
  const mFlyAsphalt = mat("#464b52", 0.94, {transparent: true, alphaTest: 0.015, depthWrite: true});  // Flyover road with feathered SW/NE ends
  const mWhiteClad = mat("#eeefec", 0.40, {metalness: 0.16});                     // 2022 AGC Design satin white PVDF aluminum cladding
  const mWhiteSoffit = mat("#e8ecef", 0.36, {metalness: 0.22});                   // S-curved canopy soffit
  const mOakWood = mat(far ? "#d2b898" : "#dfc6a6", 0.62, {metalness: 0.04});     // Pale warm natural honey-ash oak boarding wall (05/13/14.jpg)
  const mSeatWood = mat("#c48f56", 0.56, {metalness: 0.04});                      // 6th-gen tram warm oak interior trim & benches
  const mTilePlat = mat(far ? "#8e9398" : "#d4d3cf", 0.86, {metalness: 0.02});    // Platform calm matte warm-neutral medium grey stone tiles (05/08/12/13.jpg)
  const mYellowEdge = mat("#ebd042", 0.56, {emissive: "#6b5a14", emissiveIntensity: far ? 0.0 : 0.28}); // Crisp safety yellow platform edge & roller brackets
  const mRedBooth = mat("#b41c22", 0.46, {metalness: 0.08});                      // Recessed red ticket booth & red gallery wash
  const mDarkInterior = mat("#15191e", 0.90);                                     // Deep recessed dark-charcoal exhibition gallery
  const mBronzeEye = mat(far ? "#222529" : "#2b2e33", 0.24, {metalness: 0.76});   // Deep satin dark patinated silicon bronze (10/16.jpg)
  const mTramGreen = mat("#0b3d26", 0.14, {metalness: 0.36});                     // Deep glossy clearcoat Peak Tram Green (08/09/12.jpg)
  const mTramRoof = mat("#f1f0e8", 0.30, {metalness: 0.12});                      // Cream-white vaulted tram roof
  const mGoldTrim = mat("#d4ae52", 0.24, {metalness: 0.80});                      // Gold pinstripes & PEAK TRAMWAYS lettering
  const mCharcoal = mat("#2c3239", 0.48, {metalness: 0.46});                      // Under-platform steel frame, tram bumpers, bellows
  const mBronzeGrate = mat("#55504a", 0.38, {metalness: 0.62});                   // Translucent dark bronze-grey platform rail grating (05.jpg!)
  const mSteelRail = mat("#929ba3", 0.24, {metalness: 0.84});                     // 1520 mm steel rails, braided cable, stainless handrails
  const mRailWeb = mat("#4d3e33", 0.74, {metalness: 0.46});                       // Weathered iron rail web & tie plates
  const mPulleyTeal = mat("#169b78", 0.38, {metalness: 0.34});                    // Turquoise-green cable pulley housings (09.jpg!)
  const mPoolWater = mat("#0d151b", 0.03, {metalness: 0.62});                     // High-mirror dark reflecting water pool (10/16.jpg!)
  const mHillCore = mat("#ffffff", 0.94, {vertexColors: true});                  // Solid opaque sloped hillside mound (full shadows & occlusion!)
  const mHillSoil = mat("#ffffff", 0.94, {vertexColors: true, transparent: true, alphaTest: 0.015, depthWrite: false}); // Flat feathered outer hillside skirt
  const mHillBase = mat("#1f2e18", 0.96);                                         // Buried opaque earth floor sealing hillside base (site: 0 no-floor)
  const mRetainWall = mat("#9ca2a6", 0.88);                                       // Light-medium neutral-grey split granite retaining wall
  const mLeafDark = mat("#244823", 0.92);
  const mLeafMid = mat("#33602d", 0.90);
  const mLeafBright = mat("#497938", 0.88);
  const mBougain = mat("#d43b7e", 0.74);
  const mTrunk = mat("#5c4a3a", 0.94);

  // Reflective glass (identical registered names across all 3 tiers!)
  const mSjbGlass = mat("#1d4e86", 0.06, {metalness: 0.44});                      // Blue-tinted reflective St. John's Building glazing (06/10.jpg!)
  const mLobbyGlass = mat("#0a1118", 0.08, {metalness: 0.40});
  const mSkyGlass = mat("#4b7896", 0.12, {metalness: 0.26, transparent: true, opacity: far ? 0.84 : 0.50, side: T.DoubleSide});
  const mTramGlass = mat("#1c3240", 0.08, {metalness: 0.24, transparent: true, opacity: far ? 0.82 : 0.28, side: T.DoubleSide});
  const mBarrierGlass = mat("#9cb9c6", 0.08, {metalness: 0.16, transparent: true, opacity: far ? 0.65 : 0.22, side: T.DoubleSide});

  hk.glass("pt_sjb_glass", mSjbGlass, 0.72, 86, 3.25);
  hk.glass("pt_lobby_glass", mLobbyGlass, 0.45, 12, 2.4);
  hk.glass("pt_skylight_glass", mSkyGlass, 0.62, 24, 2.2);
  hk.glass("pt_tram_glass", mTramGlass, 0.30, 10, 1.5);
  hk.glass("pt_barrier_glass", mBarrierGlass, 0.22, 8, 1.4);

  // Flyover SW/NE end-feathering shader (works in ALL tiers so highway spans fade seamlessly into basemap!)
  const FLY_END_FADE_GLSL = `
    float flyFadeSW = smoothstep(-76.5, -62.0, hkPos.x);
    float flyFadeNE = 1.0 - smoothstep(58.0, 72.0, hkPos.x);
    diffuseColor.a *= clamp(flyFadeSW * flyFadeNE, 0.0, 1.0);
    if (diffuseColor.a < 0.015) discard;
  `;
  hk.shader(mFlyConcrete, "pt-fly-end-conc-v1", FLY_END_FADE_GLSL);
  hk.shader(mFlyAsphalt,  "pt-fly-end-asph-v1", FLY_END_FADE_GLSL);

  // Subtle base finishes (close tier upgrades mAlum, mChrome, mSplitGranite, mRetainWall, mPlazaGrey, mBrickRed, mRoadFade, mConcrete, mWhiteClad, mBronzeEye)
  if (!far) {
    hk.weathered(mAlumDark, 1.6, 3.2);
    hk.weathered(mCharcoal, 1.4, 2.6);
    hk.weathered(mTramRoof, 0.5, 2.2);
    hk.weathered(mPulleyTeal, 0.5, 1.8);
    hk.weathered(mDarkInterior, 1.4, 2.8);
    hk.weathered(mRedBooth, 0.6, 2.0);
    hk.weathered(mYellowEdge, 0.4, 1.6);
    hk.weathered(mSeatWood, 0.4, 1.8);
    hk.weathered(mRailWeb, 0.4, 1.5);
    hk.masonry(mDarkStone, 0.9, 0.45, 1);
  }

  // Emissive lighting materials (boosted dynamically in night view!)
  const mWarmGlow = mat("#ffebc2", 0.22, {emissive: "#ffbe58", emissiveIntensity: 0.48});
  const mRedGlow = mat("#ff4238", 0.28, {emissive: "#e01b16", emissiveIntensity: 0.78});
  const mSignGlow = mat("#fff4d6", 0.20, {emissive: "#ffd57e", emissiveIntensity: 0.62});
  const mTramHeadGlow = mat("#fff8e0", 0.14, {emissive: "#ffe49a", emissiveIntensity: 0.90});
  const mTramGreenLight = mat("#42ff96", 0.14, {emissive: "#1ae874", emissiveIntensity: 0.98});
  const mEyeStarGlow = mat("#ffe098", 0.20, {emissive: "#ffb340", emissiveIntensity: 0.0});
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

  // Recessed sky-reflective glass core behind horizontal capsule windows
  const coreGeo = makeRoundedRectGeo(SJB_L - 0.56, SJB_W - 0.56, SJB_R - 0.28, SJB_Y_CROWN0 - SJB_Y_SHAFT0, far ? 4 : 8);
  const coreMesh = new T.Mesh(coreGeo, mSjbGlass);
  coreMesh.position.y = SJB_Y_SHAFT0;
  sjbRoot.add(coreMesh);

  // Podium recessed deep dark glossy lobby core (y = 4.6 .. 11.4 m) matching 06/10.jpg
  const lobbyCoreGeo = makeRoundedRectGeo(SJB_L - 3.2, SJB_W - 3.2, 1.2, SJB_Y_LOBBY - SJB_Y_PODIUM + 0.4, 5);
  const lobbyCore = new T.Mesh(lobbyCoreGeo, mLobbyGlass);
  lobbyCore.position.y = SJB_Y_PODIUM - 0.2;
  sjbRoot.add(lobbyCore);

  // Dark glossy metallic lobby soffit underside above the mirror-chrome columns (02/11.jpg!)
  const mLobbySoffit = mat("#20262c", 0.22, {metalness: 0.58});
  if (!far) hk.weathered(mLobbySoffit, 0.5, 2.2);
  const lobbySoffitGeo = makeRoundedRectGeo(SJB_L - 0.4, SJB_W - 0.4, SJB_R - 0.1, 0.22, far ? 4 : 8);
  const lobbySoffit = new T.Mesh(lobbySoffitGeo, mLobbySoffit);
  lobbySoffit.position.y = SJB_Y_LOBBY - 0.18;
  sjbRoot.add(lobbySoffit);

  // Lower ground concourse stone podium under SJB (ends cleanly at x=+3.4 so Beating Heart gallery stays open,
  // plus flush NW outer split-face granite flank wall closing the NW stairs backdrop without blocking the gallery!)
  addBox(sjbRoot, mSplitGranite, -6.0, 2.38, 0, SJB_L - 12.2, 4.76, SJB_W - 0.6);
  addBox(sjbRoot, mSplitGranite,  8.8, 2.38, -SJB_W * 0.5 + 0.35, 13.8, 4.76, 0.55);

  // Transfer metallic rounded-corner spandrel band above chrome columns (y = 11.4 .. 14.0 m)
  const spandrelGeo = makeRoundedRectGeo(SJB_L, SJB_W, SJB_R, SJB_Y_SHAFT0 - SJB_Y_LOBBY, far ? 5 : 10);
  const spandrelMesh = new T.Mesh(spandrelGeo, mAlum);
  spandrelMesh.position.y = SJB_Y_LOBBY;
  sjbRoot.add(spandrelMesh);

  // Tall clean silver-white rounded-corner mechanical crown parapet (y = 82.25 .. 90.60 m, matching 04.jpg!)
  const crownGeo = makeRoundedRectGeo(SJB_L, SJB_W, SJB_R, SJB_Y_TOP - SJB_Y_CROWN0, far ? 5 : 10);
  const crownMesh = new T.Mesh(crownGeo, mAlum);
  crownMesh.position.y = SJB_Y_CROWN0;
  sjbRoot.add(crownMesh);

  // Clean recessed rooftop concrete deck tucked neatly inside the parapet (NO bulky protruding dark roof boxes!)
  const roofDeckGeo = makeRoundedRectGeo(SJB_L - 1.2, SJB_W - 1.2, SJB_R - 0.5, 0.35, 5);
  const roofDeck = new T.Mesh(roofDeckGeo, mConcrete);
  roofDeck.position.y = SJB_Y_TOP - 1.05;
  sjbRoot.add(roofDeck);

  // Polished mirror-chrome cylindrical megacolumns supporting the tower (10 columns around perimeter)
  const colPositions = [
    [-13.4, -4.8], [-4.5, -4.8], [4.5, -4.8], [13.4, -4.8],
    [-13.4,  4.8], [-4.5,  4.8], [4.5,  4.8], [13.4,  4.8],
    [13.8, -1.8], [13.8, 1.8],
  ];
  for (const [cx, cz] of colPositions) {
    addCyl(sjbRoot, mChrome, cx, 0.5 * (SJB_Y_PODIUM + SJB_Y_LOBBY), cz, 0.66, SJB_Y_LOBBY - SJB_Y_PODIUM + 0.3);
  }

  // SW Semicircular Podium Apse (HK LandsD Z20 feature extending ~10.5 m SW of SJB)
  const apseCyl = new T.Mesh(new T.CylinderGeometry(5.1, 5.1, 10.6, far ? 12 : 28), mAlum);
  apseCyl.position.set(-SJB_L * 0.5 - 4.8, 5.3, 0.0);
  sjbRoot.add(apseCyl);
  addBox(sjbRoot, mAlum, -SJB_L * 0.5 - 2.4, 5.3, 0.0, 5.0, 10.6, 10.2);
  const apseGlass = new T.Mesh(new T.CylinderGeometry(5.18, 5.18, 2.4, far ? 12 : 28), mLobbyGlass);
  apseGlass.position.set(-SJB_L * 0.5 - 4.8, 6.8, 0.0);
  sjbRoot.add(apseGlass);

  // Far LOD simplified shaft banding (in close tiers, replaced by 84 Blender curved corners + 588 recessed horizontal capsule bays!)
  if (far) {
    const shaftGeo = makeRoundedRectGeo(SJB_L, SJB_W, SJB_R, SJB_Y_CROWN0 - SJB_Y_SHAFT0, 5);
    const shaftMesh = new T.Mesh(shaftGeo, mAlum);
    shaftMesh.position.y = SJB_Y_SHAFT0;
    sjbRoot.add(shaftMesh);
    for (let fl = 0; fl < SJB_FLOORS; fl++) {
      const fy = SJB_Y_SHAFT0 + fl * SJB_FH + 1.63;
      addBox(sjbRoot, mSjbGlass, 0, fy, SJB_W * 0.5 + 0.04, SJB_L - 3.2, 1.50, 0.08);
      addBox(sjbRoot, mSjbGlass, 0, fy, -SJB_W * 0.5 - 0.04, SJB_L - 3.2, 1.50, 0.08);
      addBox(sjbRoot, mSjbGlass, SJB_L * 0.5 + 0.04, fy, 0, 0.08, 1.50, SJB_W - 3.2);
      addBox(sjbRoot, mSjbGlass, -SJB_L * 0.5 - 0.04, fy, 0, 0.08, 1.50, SJB_W - 3.2);
    }
  }

  // =========================================================================
  // 4. 2022 CURVED 3-TIER CANTILEVERED SPLIT-FACE GRANITE ENTRANCE PORTAL
  //    (Matching 02.jpg, 07.jpg, 10.jpg, 11.jpg: NO left box pier, smooth curve
  //     wrapping to mirror-chrome corner column on left & sloped stone cheek on right!)
  // =========================================================================
  const portalRoot = new T.Group();
  portalRoot.position.set(64.18, 0, 4.81);
  portalRoot.rotation.y = PI * 0.5 + SJB_RY; // +1.2453 rad -> +Z faces ENE arrival plaza, -X=left(SE), +X=right(NW)
  gPortal.add(portalRoot);

  // Far-LOD curved 3-tier stepped cantilevered granite fascia & right cheek
  // (In close tiers, replaced by sculpted Blender 5.2.6 LTS peakTramPortalStone with real 3D rough-chiselled courses & irregular megalithic rock cheek!)
  if (far) {
    const tierSpecs = [
      {y0: 3.04, h: 0.38, rOut: 7.42, rIn: 5.10, a0: -1.34, a1: 0.56},
      {y0: 3.42, h: 0.76, rOut: 7.68, rIn: 5.20, a0: -1.36, a1: 0.58},
      {y0: 4.18, h: 1.30, rOut: 7.96, rIn: 5.30, a0: -1.38, a1: 0.60},
    ];
    for (const ts of tierSpecs) {
      const sh = new T.Shape();
      const segs = 18;
      for (let k = 0; k <= segs; k++) {
        const a = ts.a0 + (ts.a1 - ts.a0) * (k / segs);
        const px = ts.rOut * Math.sin(a), pz = ts.rOut * Math.cos(a) - 5.20;
        if (k === 0) sh.moveTo(px, -pz); else sh.lineTo(px, -pz);
      }
      for (let k = segs; k >= 0; k--) {
        const a = ts.a0 + (ts.a1 - ts.a0) * (k / segs);
        const px = ts.rIn * Math.sin(a), pz = ts.rIn * Math.cos(a) - 5.20;
        sh.lineTo(px, -pz);
      }
      sh.closePath();
      const geo = new T.ExtrudeGeometry(sh, {depth: ts.h, bevelEnabled: false});
      geo.rotateX(-PI / 2);
      const m = new T.Mesh(geo, mSplitGranite);
      m.position.y = ts.y0;
      portalRoot.add(m);
    }
    const cheekSh = new T.Shape();
    cheekSh.moveTo(4.48, 0.0);
    cheekSh.lineTo(10.60, 0.0);
    cheekSh.lineTo(10.60, 7.85);
    cheekSh.lineTo(4.24, 6.90);
    cheekSh.lineTo(3.86, 3.04);
    cheekSh.closePath();
    const cheekGeo = new T.ExtrudeGeometry(cheekSh, {depth: 3.27, bevelEnabled: false});
    const cheekMesh = new T.Mesh(cheekGeo, mSplitGranite);
    cheekMesh.position.set(0.0, 0.0, -2.65);
    cheekMesh.rotation.y = -0.18;
    portalRoot.add(cheekMesh);
  }

  // Left corner: iconic mirror-chrome cylindrical column tucked smoothly directly under the sweeping left stone curve (02.jpg, 07.jpg!)
  addCyl(portalRoot, mChrome, -5.65, 1.56, -1.55, 0.62, 3.12);
  addBox(portalRoot, mDarkStone, -6.20, 1.56, -3.4, 0.65, 3.12, 3.6, 0.28);

  // Seamless curved neutral-grey split-face granite retaining wall sweeping NE behind Eye of Infinity reflecting pool (10.jpg, 11.jpg, 16.jpg!)
  // Begins seamlessly tucked behind the rising 7.85 m right monolith cheek (far-right drop-off pushed well past 02.jpg behind sculpture!)
  const wallPts = [
    [67.2, -2.0, 7.45],
    [71.5, -3.4, 6.20],
    [75.8, -3.8, 4.65],
    [79.5, -3.4, 3.15],
    [82.0, -2.0, 2.25],
  ];
  for (let i = 0; i < wallPts.length - 1; i++) {
    const [x0, z0, h0] = wallPts[i], [x1, z1, h1] = wallPts[i + 1];
    const len = Math.hypot(x1 - x0, z1 - z0);
    const ang = -Math.atan2(z1 - z0, x1 - x0);
    const hm = 0.5 * (h0 + h1);
    addBox(gPortal, mSplitGranite, 0.5 * (x0 + x1), hm * 0.5, 0.5 * (z0 + z1), len + 0.55, hm, 1.35, ang);
  }

  // Deep recessed exhibition concourse interior floor, warm-lit architectural upper ceiling backing, and back gallery wall (07.jpg, 15.jpg!)
  // Ceiling slab spans x in [-4.0, +4.4], z in [-11.3, -0.3]: tucked >1.1 m INSIDE curved left stone eave (ZERO stray protrusion!) AND seals overhead void 100%!
  const lobbyFloorMesh = new T.Mesh(new T.BoxGeometry(9.6, 0.10, 10.2), mDarkStone);
  lobbyFloorMesh.position.set(-0.2, 0.05, -6.4);
  portalRoot.add(lobbyFloorMesh);
  const lobbyCeilMesh = new T.Mesh(new T.BoxGeometry(8.4, 0.14, 11.0), mDarkInterior);
  lobbyCeilMesh.position.set(0.2, 3.32, -5.8);
  portalRoot.add(lobbyCeilMesh);
  addBox(portalRoot, mDarkInterior, -0.3, 1.68, -11.4, 12.2, 3.35, 0.4);
  // Inner architectural dark-charcoal side gallery walls enclosing the recessed Beating Heart exhibition hall cleanly (07.jpg, 15.jpg!)
  const rightJambWall = new T.Mesh(new T.BoxGeometry(0.35, 3.35, 9.6), mDarkInterior);
  rightJambWall.position.set(4.85, 1.68, -6.6);
  portalRoot.add(rightJambWall);
  addBox(portalRoot, mDarkInterior, -5.25, 1.68, -7.8, 0.35, 3.35, 7.6);

  // SOLID ENCLOSED FRONT-FACING Red Ticketing Pavilion inside left of portal (02.jpg, 07.jpg, 11.jpg!)
  // Oriented directly toward front plaza (+Z rotated +0.28 rad) with solid back/side walls (ZERO hollow transparent Π-frame!),
  // crimson showcase niche on left, recessed ticketing counter window on right, and crisp front-facing gold '售票處 / TICKETS' header!
  {
    const boothG = new T.Group();
    boothG.position.set(-3.55, 0, -1.85);
    boothG.rotation.y = 0.28;
    portalRoot.add(boothG);
    // Solid enclosed red back wall, left & right side walls, and upper frieze header (y = 2.40 .. 3.12)
    addBox(boothG, mRedBooth,  0.00, 1.56, -0.82, 3.24, 3.12, 0.18); // Solid rear wall
    addBox(boothG, mRedBooth, -1.52, 1.56,  0.00, 0.20, 3.12, 1.76); // Solid left side wall
    addBox(boothG, mRedBooth,  1.52, 1.56,  0.00, 0.20, 3.12, 1.76); // Solid right side wall
    addBox(boothG, mRedBooth,  0.00, 2.76,  0.04, 3.24, 0.72, 1.72); // Upper red frieze carrying front-facing gold '售票處 / TICKETS'
    // Center mullion dividing left crimson showcase alcove from right ticketing counter window
    addBox(boothG, mRedBooth, -0.06, 1.22,  0.78, 0.24, 2.44, 0.24);
    // Left crimson showcase bay (x in [-1.40, -0.18]): solid dark-red velvet backdrop, warm spotlight, low plinth & glass front
    addBox(boothG, mDarkInterior, -0.80, 1.22, -0.58, 1.28, 2.38, 0.24);
    addBox(boothG, mRedBooth,     -0.80, 1.22, -0.44, 1.22, 2.32, 0.08);
    addBox(boothG, mDarkStone,    -0.80, 0.18,  0.10, 0.96, 0.36, 0.84);
    addBox(boothG, mWarmGlow,     -0.80, 2.34,  0.22, 0.92, 0.06, 0.42);
    addBox(boothG, mBarrierGlass, -0.80, 1.24,  0.84, 1.22, 2.28, 0.03);
    // Right recessed ticketing service counter (x in [+0.06, +1.42]): lower red apron, granite counter shelf, solid dark interior & glass screen
    addBox(boothG, mRedBooth,      0.74, 0.52,  0.78, 1.38, 1.04, 0.24);
    addBox(boothG, mDarkStone,     0.74, 1.06,  0.74, 1.40, 0.08, 0.46);
    addBox(boothG, mDarkInterior,  0.74, 1.74, -0.10, 1.36, 1.36, 1.26);
    addBox(boothG, mWarmGlow,      0.74, 2.32,  0.34, 1.24, 0.08, 0.22);
    addBox(boothG, mBarrierGlass,  0.74, 1.88,  0.84, 1.32, 0.92, 0.03);
  }

  // Eye of Infinity COMPLETE UNBROKEN 360-DEGREE sleek low granite reflecting pool rim + obsidian mirror water (02.jpg, 10.jpg, 16.jpg!)
  {
    const rxOut = 5.36, rzOut = 4.18, rxIn = 4.62, rzIn = 3.58;
    const rSh = new T.Shape();
    rSh.absellipse(0, 0, rxOut, rzOut, 0, PI * 2, false, 0);
    const rHole = new T.Path();
    rHole.absellipse(0, 0, rxIn, rzIn, 0, PI * 2, true, 0);
    rSh.holes.push(rHole);
    const ringGeo = new T.ExtrudeGeometry(rSh, {depth: 0.10, bevelEnabled: false, curveSegments: far ? 20 : 48});
    ringGeo.rotateX(-PI / 2);
    const poolRing = new T.Mesh(ringGeo, mGraniteSteps);
    poolRing.position.set(EYE_X, -0.022, EYE_Z); // Sleek low 7.8 cm flush architectural pool rim (ZERO chunky dwarf walls!)
    gPlaza.add(poolRing);

    const wSh = new T.Shape();
    wSh.absellipse(0, 0, rxIn + 0.04, rzIn + 0.04, 0, PI * 2, false, 0);
    const wGeo = new T.ExtrudeGeometry(wSh, {depth: 0.07, bevelEnabled: false, curveSegments: far ? 20 : 48});
    wGeo.rotateX(-PI / 2);
    const poolWater = new T.Mesh(wGeo, mPoolWater);
    poolWater.position.set(EYE_X, 0.002, EYE_Z); // Mirror water flush at y = +0.072 m inside sleek 6 mm stone rim!
    gPlaza.add(poolWater);
  }

  // Sleek modern outdoor light wooden-slat curved benches on slim dark-charcoal metal legs beside the open reflecting pool (02.jpg, 16.jpg!)
  for (const [bx, bz, bl, ry] of [
    [EYE_X - 3.35, EYE_Z + 4.35, 2.25,  0.44],
    [EYE_X + 0.55, EYE_Z + 4.82, 2.30, -0.08],
  ]) {
    const bG = new T.Group();
    bG.position.set(bx, 0.02, bz);
    bG.rotation.y = ry;
    gPlaza.add(bG);
    // 5 crisp spaced light natural oak timber slats forming an open slatted seat (y = 0.45 m)
    for (let sl = -2; sl <= 2; sl++) {
      addBox(bG, mOakWood, 0, 0.45, sl * 0.115, bl, 0.036, 0.088);
    }
    // Slim dark-charcoal steel under-frame rails & 3 pairs of slim open metal legs (daylight passes cleanly beneath!)
    addBox(bG, mCharcoal, 0, 0.405, -0.18, bl - 0.18, 0.042, 0.042);
    addBox(bG, mCharcoal, 0, 0.405,  0.18, bl - 0.18, 0.042, 0.042);
    for (const lx of [-bl * 0.36, 0, bl * 0.36]) {
      addBox(bG, mCharcoal, lx, 0.405, 0, 0.045, 0.045, 0.50);
      addBox(bG, mCharcoal, lx, 0.21, -0.21, 0.045, 0.42, 0.045, 0,  0.12, 0);
      addBox(bG, mCharcoal, lx, 0.21,  0.21, 0.045, 0.42, 0.045, 0, -0.12, 0);
      addBox(bG, mCharcoal, lx, 0.015, 0,    0.065, 0.03, 0.52);
    }
  }

  // Far LOD simplified slender Eye of Infinity ovoid (close tiers mount Blender peakTramEyeOfInfinity!)
  if (far) {
    const farEye = new T.Mesh(new T.TorusGeometry(2.1, 0.58, 8, 18), mBronzeEye);
    farEye.position.set(EYE_X, EYE_Y0 + 5.1, EYE_Z);
    farEye.scale.set(0.42, 1.92, 0.56);
    farEye.rotation.y = PI * 0.5 - 0.18;
    gEye.add(farEye);
  }

  // =========================================================================
  // 5. 2022 EXTENDED TERMINUS: SPIRAL-PORTAL TRAVELATOR HALL (X = -41 .. +26)
  //    (Connector hall embeds cleanly into SJB SW semicircular apse -> 0 slits!)
  // =========================================================================
  addBox(gTravelator, mWhiteClad, 15.8, 2.25, -7.0, 22.8, 4.70, 7.2, 0.22);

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
  addBox(travGroup, mWhiteClad, 0, 4.74, -2.52, travLen, 0.22, 2.38, 0, -0.34, 0);
  addBox(travGroup, mWhiteClad, 0, 4.74,  2.52, travLen, 0.22, 2.38, 0,  0.34, 0);
  addBox(travGroup, mSkyGlass, 0, 4.96, 0, travLen - 1.2, 0.10, 2.75);

  // Grounded concrete foundation substructure & architectural concrete pilasters under travelator hall
  // (Clean light-grey chamfered concrete plinth collars — NO black LEGO shoeboxes sticking into empty ground!)
  travGroup.updateMatrix();
  for (let tx = -20.0; tx <= 18.0; tx += 9.5) {
    const botW = new T.Vector3(tx, -0.75, 0).applyMatrix4(travGroup.matrix);
    const yBot = -0.35;
    const hSup = Math.max(0.4, botW.y - yBot);
    addBox(gTravelator, mConcrete, botW.x, yBot + hSup * 0.5, botW.z, 1.45, hSup, 6.2, travYaw);
    if (!far) {
      addBox(gTravelator, mGraniteSteps, botW.x, yBot + 0.22, botW.z, 1.72, 0.44, 6.55, travYaw);
    }
  }
  {
    const trBaseSh = new T.Shape();
    trBaseSh.moveTo(-23.8, -0.35);
    trBaseSh.lineTo( 23.8, -0.35);
    trBaseSh.lineTo( 23.8,  0.55);
    trBaseSh.lineTo(-23.8,  6.95);
    trBaseSh.closePath();
    const trBaseGeo = new T.ExtrudeGeometry(trBaseSh, {depth: 5.6, bevelEnabled: false});
    const trBaseMesh = new T.Mesh(trBaseGeo, mConcrete);
    const trBaseG = new T.Group();
    trBaseG.position.set(travCenter.x, 0, travCenter.z);
    trBaseG.rotation.y = travYaw;
    trBaseMesh.position.z = -2.8;
    trBaseG.add(trBaseMesh);
    gTravelator.add(trBaseG);
    // Ground-level concrete curb plinth running smoothly along both flanks of the retaining wall
    if (!far) {
      addBox(trBaseG, mGraniteSteps, 0, -0.14,  2.95, 47.6, 0.42, 0.36);
      addBox(trBaseG, mGraniteSteps, 0, -0.14, -2.95, 47.6, 0.42, 0.36);
    }
  }

  // =========================================================================
  // 6. 2022 BOARDING & ALIGHTING PLATFORM (s = 0 .. 38.0 m, uniform 7.3 deg grade!)
  // =========================================================================
  const PLAT_LEN = 38.0;
  const platGroup = new T.Group();
  placeOnTrack(platGroup, 18.5, 0, 0, false);
  gPlatform.add(platGroup);

  // Grounded platform foundation plinth (top tracks 7.3 deg slope, bottom dead-flat at y=-0.35 m)
  {
    const pMid = sampleTrack(18.5);
    const platBaseSh = new T.Shape();
    platBaseSh.moveTo(-19.5, -0.35);
    platBaseSh.lineTo( 19.5, -0.35);
    platBaseSh.lineTo( 19.5,  6.95);
    platBaseSh.lineTo(-19.5, 12.05);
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
  // SE Alighting Platform deck (+Z = +1.55 .. +5.01 m) with flush non-overlapping yellow edge (+1.435..+1.545) & outer strip (+5.21..+5.55) -> ZERO flicker!
  addBox(platGroup, mTilePlat,   0, 0.32,  3.28, PLAT_LEN, 0.64, 3.46);
  addBox(platGroup, mTilePlat,   0, 0.32,  5.38, PLAT_LEN, 0.64, 0.34);
  addBox(platGroup, mYellowEdge, 0, 0.32,  1.49, PLAT_LEN, 0.64, 0.11);
  // NW Boarding Platform deck (-Z = -1.56 .. -6.20 m) with flush non-overlapping yellow edge (-1.555..-1.445) -> ZERO flicker!
  addBox(platGroup, mTilePlat,   0, 0.32, -3.88, PLAT_LEN, 0.64, 4.64);
  addBox(platGroup, mYellowEdge, 0, 0.32, -1.50, PLAT_LEN, 0.64, 0.11);
  // Pale natural oak boarding back wall stopping cleanly below white roof soffit cap (ZERO coplanar flicker with white fascia!)
  addBox(platGroup, mOakWood,   -5.1, 2.66, -6.10, 27.8, 4.38, 0.45);
  addBox(platGroup, mWhiteClad, 14.0, 2.66, -6.10, 10.6, 4.38, 0.45);
  addBox(platGroup, mWhiteClad,  0.0, 5.26, -4.95, PLAT_LEN + 1.2, 0.44, 3.10);
  addBox(platGroup, mWhiteClad,  0.0, 5.18, -6.28, PLAT_LEN + 1.2, 0.72, 0.34);
  addBox(platGroup, mWhiteClad, -19.0, 2.85, -5.05, 0.48, 4.95, 2.65);
  addBox(platGroup, mTilePlat, 19.5, 0.32, 0, 2.6, 0.64, 10.6);

  // SE Alighting platform sleek slender metallic bronze-grey canopy columns (7 bays — NOT thick black blocks!)
  for (let b = 0; b <= 7; b++) {
    const cx = -18.2 + b * 5.2;
    addBox(platGroup, mBronzeGrate, cx, 2.22, 5.25, 0.16, 3.38, 0.18);
  }
  if (far) {
    addBox(platGroup, mWhiteClad, 0, 4.35, 3.55, PLAT_LEN + 1.0, 0.42, 3.60, 0, 0.08, 0);
  }

  // =========================================================================
  // 7. STEEP INCLINED DUAL-RAIL TRACK VIADUCT & HAULAGE CABLE (s = 0 .. 70 m)
  // =========================================================================
  const N_SEG = far ? 16 : 44;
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

    if (sm > 37.5) {
      // Deck slab + side curbs + twin deep longitudinal box girders under the viaduct (taper deep girders before SW hillside crest!)
      addBox(segObj, mConcrete, 0, -0.26, 0, segLen + 0.14, 0.46, 4.10);
      if (sm <= 66.5) {
        addBox(segObj, mConcrete, 0, -0.78, -1.05, segLen + 0.14, 0.64, 0.52);
        addBox(segObj, mConcrete, 0, -0.78,  1.05, segLen + 0.14, 0.64, 0.52);
      }
      addBox(segObj, mConcrete, 0, 0.14, -1.92, segLen + 0.08, 0.36, 0.26);
      addBox(segObj, mConcrete, 0, 0.14,  1.92, segLen + 0.08, 0.36, 0.26);
    }
    if (far) {
      addBox(segObj, mSteelRail, 0, 0.08, -0.76, segLen + 0.06, 0.16, 0.10);
      addBox(segObj, mSteelRail, 0, 0.08,  0.76, segLen + 0.06, 0.16, 0.10);
      addBox(segObj, mSteelRail, 0, 0.11,  0.00, segLen + 0.06, 0.06, 0.06);
    } else {
      for (const rz of [-0.76, 0.76]) {
        addBox(segObj, mRailWeb,   0, 0.02, rz, segLen + 0.06, 0.04, 0.14);
        addBox(segObj, mRailWeb,   0, 0.08, rz, segLen + 0.06, 0.10, 0.045);
        addBox(segObj, mSteelRail, 0, 0.14, rz, segLen + 0.06, 0.045, 0.078);
      }
      addCyl(segObj, mSteelRail, 0, 0.15, 0.00, 0.026, segLen + 0.06, 0, PI * 0.5, true);
    }
  }

  // Structural concrete viaduct piers rooted cleanly INTO the hillside slope (zero piers hanging beneath feathered hill!)
  // (Placed after sampleHill helper below via pierSpecs -> deferred cleanly below buildSmoothHillside!)

  // Far LOD 2-car 6th-gen Peak Tram docked smoothly along the uniform-grade platform (ZERO V-kink!)
  if (far) {
    for (const [sc, rev] of [[16.0, false], [32.7, true]]) {
      const carG = new T.Group();
      placeOnTrack(carG, sc, 0, 0.14, rev);
      gTram.add(carG);
      addBox(carG, mTramGreen, 0, 1.78, 0, 16.0, 2.62, 2.54);
      addBox(carG, mTramRoof, 0, 3.24, 0, 16.1, 0.36, 2.58);
      addBox(carG, mTramGlass, 0, 2.15, 0, 14.8, 1.25, 2.58);
    }
  }

  // =========================================================================
  // 8. SITE SCENERY: PLAZA, FEATHERED GROUND ROADS, CONTINUOUS COTTON TREE
  //    DRIVE FLYOVER & ORGANIC FEATHERED HILLSIDE (ZERO HARD CUT-SLAB EDGES!)
  // =========================================================================
  const smoothstep = (e0, e1, x) => {
    const t = Math.max(0, Math.min(1, (x - e0) / (e1 - e0)));
    return t * t * (3 - 2 * t);
  };

  // Helper: build a ground-hugging subdivided ribbon with smooth RGBA vertex-alpha edge feathering (ZERO exposed slab side walls!)
  function makeFeatheredRibbon(uCount, vCount, evalPt) {
    const verts = [], cols = [], uvs = [], idx = [];
    const stride = vCount + 1;
    for (let i = 0; i <= uCount; i++) {
      const fu = i / uCount;
      for (let j = 0; j <= vCount; j++) {
        const fv = j / vCount;
        const pt = evalPt(fu, fv);
        verts.push(pt.x, pt.y, pt.z);
        cols.push(pt.r ?? 1, pt.g ?? 1, pt.b ?? 1, pt.a);
        uvs.push(fu, fv);
      }
    }
    for (let i = 0; i < uCount; i++) {
      for (let j = 0; j < vCount; j++) {
        const a = i * stride + j, b = (i + 1) * stride + j, c = (i + 1) * stride + j + 1, d = i * stride + j + 1;
        idx.push(a, d, c, a, c, b);
      }
    }
    const geo = new T.BufferGeometry();
    geo.setAttribute("position", new T.Float32BufferAttribute(verts, 3));
    geo.setAttribute("color", new T.Float32BufferAttribute(cols, 4));
    geo.setAttribute("uv", new T.Float32BufferAttribute(uvs, 2));
    geo.setIndex(idx);
    geo.computeVertexNormals();
    return geo;
  }

  // Plaza island flush with street grade (thin 0.06 m lip completely enclosed by kerbs & feathered roads -> ZERO exposed concrete side wall!)
  const islandPts = [
    [85.0, 2.0], [83.0, 8.2], [75.0, 12.2], [62.0, 13.0], [40.0, 6.8],
    [22.0, -2.5], [18.5, -8.0], [24.0, -11.4], [45.0, -11.0], [67.0, -5.8], [80.0, -3.5],
  ];
  const islSh = new T.Shape();
  islSh.moveTo(islandPts[0][0], -islandPts[0][1]);
  for (let i = 1; i < islandPts.length; i++) islSh.lineTo(islandPts[i][0], -islandPts[i][1]);
  islSh.closePath();
  const islGeo = new T.ExtrudeGeometry(islSh, {depth: 0.06, bevelEnabled: false});
  islGeo.rotateX(-PI / 2);
  const islMesh = new T.Mesh(islGeo, mPlazaGrey);
  islMesh.position.y = -0.04;
  gPlaza.add(islMesh);

  // Smooth curved HK herringbone red-brick pedestrian sidewalk edging along Tramway Lane & Garden Road (24-seg smooth Catmull-Rom curve — ZERO jagged kinks! 02.jpg!)
  const sampleSmooth2D = (ctrl, segs = 24) => {
    const c = new T.CatmullRomCurve3(ctrl.map(([x, z]) => new T.Vector3(x, 0, z)), false, "centripetal");
    return c.getPoints(segs).map(p => [p.x, p.z]);
  };
  const smoothOuterKerbPts = sampleSmooth2D([[84.8, 3.2], [81.8, 8.8], [73.8, 12.0], [62.5, 12.6], [52.0, 9.8]], far ? 12 : 24);
  const smoothInnerKerbPts = sampleSmooth2D([[82.2, 2.6], [79.4, 6.7], [72.2, 9.3], [63.2, 9.8], [53.5, 7.2]], far ? 12 : 24);
  const brickPts = [...smoothOuterKerbPts, ...smoothInnerKerbPts.slice().reverse()];
  const brSh = new T.Shape();
  brSh.moveTo(brickPts[0][0], -brickPts[0][1]);
  for (let i = 1; i < brickPts.length; i++) brSh.lineTo(brickPts[i][0], -brickPts[i][1]);
  brSh.closePath();
  const brGeo = new T.ExtrudeGeometry(brSh, {depth: 0.045, bevelEnabled: false});
  brGeo.rotateX(-PI / 2);
  const brMesh = new T.Mesh(brGeo, mBrickRed);
  brMesh.position.y = 0.015; // Top at +0.060 m (4.0 cm above islMesh +0.020, 2.5 cm below smooth inner kerb -> ZERO flicker!)
  gPlaza.add(brMesh);

  // CONTINUOUS FEATHERED UNDER-FLYOVER & CORRIDOR SITE GROUND (closes 520 m² hole, grounds ALL travelator/platform/flyover pier bases,
  // and feathers 100% of outer edges cleanly into the dark Hong Kong basemap -> site: 0 holes, 0% bare foot, ~0% hard edge!)
  {
    const corridorGround = new T.Mesh(makeFeatheredRibbon(far ? 24 : 52, far ? 10 : 20, (fu, fv) => {
      const wx = -88.0 + fu * 168.0; // -88 (blends into SW hillside) .. +80 (blends under NE Tramway Ln / flyover piers)
      // Smooth corridor spine following travelator/platform/SJB + Cotton Tree Drive flyover piers
      const tX = Math.max(0, Math.min(1, (wx + 88.0) / 168.0));
      const zMin = -18.5 + 3.0 * smoothstep(-30.0, 30.0, wx) + 6.5 * smoothstep(35.0, 76.0, wx);
      const zMax =  16.5 + 14.5 * smoothstep(-58.0, 55.0, wx);
      const wz = zMin + fv * (zMax - zMin);
      const aSW = smoothstep(-88.0, -76.0, wx);
      const aNE = 1.0 - smoothstep(66.0, 80.0, wx);
      const aNW = smoothstep(0.0, 0.22, fv);
      const aSE = 1.0 - smoothstep(0.78, 1.0, fv);
      const alpha = aSW * aNE * aNW * aSE;
      // Approximate Cotton Tree Drive flyover z-centerline for authentic under-flyover asphalt vs HK Park verge shading
      const zFly = -9.2 + 30.6 * Math.pow(tX, 0.78);
      const underFly = Math.exp(-Math.pow((wz - zFly) / 7.2, 2.0));
      const alongRoad = Math.exp(-Math.pow((wz - (-5.0 + 18.0 * tX)) / 9.5, 2.0));
      const mottle = 0.5 + 0.5 * Math.sin(wx * 0.22 + wz * 0.31) * Math.cos(wx * 0.13 - wz * 0.19);
      // Linear RGB weathered dark Hong Kong asphalt under Cotton Tree Drive flyover & dark mossy HK Park verge beside travelator/platform
      const r = 0.038 + 0.024 * underFly + 0.010 * alongRoad + 0.008 * mottle;
      const g = 0.048 + 0.014 * underFly + 0.008 * alongRoad + 0.008 * mottle;
      const b = 0.038 + 0.026 * underFly + 0.012 * alongRoad + 0.006 * mottle;
      return {x: wx, y: -0.075, z: wz, r, g, b, a: alpha};
    }), mCorridorGround);
    corridorGround.renderOrder = -2;
    corridorGround.userData.ground = true;
    gPlaza.add(corridorGround);

    // Soft elliptical feathered road/junction collar wrapping ALL outer edges of the NE plaza tip (Garden Rd / Tramway Ln junction!)
    const neCollar = new T.Mesh(makeFeatheredRibbon(far ? 18 : 34, far ? 10 : 18, (fu, fv) => {
      const ang = fu * PI * 2;
      const rad = 0.15 + fv * 0.85;
      const rx = 21.5, rz = 17.5;
      const wx = 73.5 + Math.cos(ang) * rx * rad;
      const wz =  2.2 + Math.sin(ang) * rz * rad;
      const alpha = 1.0 - smoothstep(0.60, 1.0, rad);
      const mottle = 0.5 + 0.5 * Math.sin(wx * 0.35 + wz * 0.42);
      return {x: wx, y: -0.085, z: wz, r: 0.056 + 0.010 * mottle, g: 0.060 + 0.010 * mottle, b: 0.066 + 0.010 * mottle, a: alpha};
    }), mCorridorGround);
    neCollar.renderOrder = -2;
    neCollar.userData.ground = true;
    gRoads.add(neCollar);
  }

  // SE Tramway Lane & Entrance Junction feathered ground-flush asphalt apron (ZERO vertical box walls, ZERO hard cut edge!)
  // Inner core is 100% opaque (seals bottom-left plaza gap in 02/07/10.jpg); outer SE, SW, and NE borders smoothly alpha-feather into basemap!
  const tramwayApron = new T.Mesh(makeFeatheredRibbon(far ? 18 : 34, far ? 8 : 14, (fu, fv) => {
    const u = -34.0 + fu * 70.0; // -34 .. +36 along Tramway Lane
    const v = -7.5 + fv * 21.5;  // -7.5 (tucked under curved brick kerb) .. +14.0 (outer SE road fade)
    const ang = -0.22;
    const ca = Math.cos(ang), sa = Math.sin(ang);
    const wx = 55.5 + u * ca + v * sa;
    const wz = 14.5 - u * sa + v * ca;
    const aSW = smoothstep(-34.0, -21.0, u);
    const aNE = 1.0 - smoothstep(24.0, 36.0, u);
    const aSE = 1.0 - smoothstep(4.2, 13.8, v);
    const aNW = smoothstep(-7.5, -5.0, v);
    const alpha = aSW * aNE * aSE * aNW;
    const y = -0.05 * alpha + 0.01 * (1.0 - alpha);
    return {x: wx, y, z: wz, a: alpha};
  }), mRoadFade);
  tramwayApron.renderOrder = -1;
  tramwayApron.userData.ground = true;
  gRoads.add(tramwayApron);

  // NW Garden Road feathered ground-flush asphalt ribbon (ZERO concrete slab block / grBase side wall!)
  const gardenRoad = new T.Mesh(makeFeatheredRibbon(far ? 18 : 34, far ? 6 : 12, (fu, fv) => {
    const u = -36.0 + fu * 72.0; // -36 (SW uphill) .. +36 (NE downhill toward plaza)
    const v = -5.8 + fv * 9.8;   // -5.8 (outer NW basemap fade) .. +4.0 (tucked cleanly under NW brick footpath kerb)
    const ang = -0.24;
    const ca = Math.cos(ang), sa = Math.sin(ang);
    const wx = 52.0 + u * ca + v * sa;
    const wz = -14.2 - u * sa + v * ca;
    const aSW = smoothstep(-36.0, -22.0, u);
    const aNE = 1.0 - smoothstep(24.0, 36.0, u);
    const aNW = smoothstep(-5.8, -0.6, v);
    const alpha = aSW * aNE * aNW;
    // Matches gentle Garden Road uphill grade beside SJB, dropping smoothly to y = 0.01 along outer NW & end fringes!
    const roadGradeY = Math.max(0.02, 0.56 - u * 0.036);
    const y = roadGradeY * (0.25 + 0.75 * aNW) * (0.15 + 0.85 * aSW * aNE) + 0.01;
    return {x: wx, y, z: wz, a: alpha};
  }), mRoadFade);
  gardenRoad.renderOrder = -1;
  gardenRoad.userData.ground = true;
  gRoads.add(gardenRoad);

  // Ground-hugging NW Garden Road herringbone red-brick pedestrian footpath (feathers smoothly at SW & NE ends, ZERO floating concrete slab!)
  const nwWalkMesh = new T.Mesh(makeFeatheredRibbon(far ? 16 : 32, 4, (fu, fv) => {
    const u = -34.0 + fu * 68.0; // -34 .. +34 along SJB NW facade
    const v = -1.9 + fv * 3.8;   // -1.9 (outer kerb lip) .. +1.9 (against granite stairs & retaining wall)
    const ang = -0.24;
    const ca = Math.cos(ang), sa = Math.sin(ang);
    const wx = 52.6 + u * ca + v * sa;
    const wz = -9.25 - u * sa + v * ca;
    const aSW = smoothstep(-34.0, -22.0, u);
    const aNE = 1.0 - smoothstep(25.0, 34.0, u);
    const alpha = aSW * aNE;
    const walkY = Math.max(0.07, 0.72 - u * 0.036);
    const y = walkY * (0.15 + 0.85 * alpha) + 0.01;
    return {x: wx, y, z: wz, a: alpha};
  }), mWalkFade);
  nwWalkMesh.renderOrder = -1;
  nwWalkMesh.userData.ground = true;
  gPlaza.add(nwWalkMesh);

  // CONTINUOUS COTTON TREE DRIVE ELEVATED FLYOVER VIADUCT:
  // Raised +1.15 m over platform (max top 18.12 m < 20 m -> terrain 0/0!) so T-girders clear the sleek S-curved canopy by >1.4 m!
  // Uses mFlyConcrete / mFlyAsphalt so extreme SW & NE ends smoothly feather out into the map road network!
  const flyCurve = new T.CatmullRomCurve3([
    new T.Vector3(-76.5, 17.2, -9.2),
    new T.Vector3(-55.5, 16.4, -1.6), // Clearly overhead above platform & sleek S-curved white canopy (05/12/13.jpg!)
    new T.Vector3(-40.0, 14.8,  3.2),
    new T.Vector3(-16.0, 11.6,  9.6), // Sweeping smoothly past travelator SE edge
    new T.Vector3( 18.0,  8.6, 15.8), // Past SJB SE flank
    new T.Vector3( 50.0,  6.5, 20.0), // Visible right on the left side of Garden Rd entrance plaza (02/06/10/16.jpg!)
    new T.Vector3( 72.0,  5.8, 21.4), // Open twin-pier highway span feathering smoothly past Tramway Lane (10/16.jpg!)
  ]);

  const flySpan = new T.Group();
  gRoads.add(flySpan);
  const FLY_SEGS = far ? 16 : 36;
  const flySegData = [];
  for (let i = 0; i < FLY_SEGS; i++) {
    const t0 = i / FLY_SEGS, t1 = (i + 1) / FLY_SEGS, tm = 0.5 * (t0 + t1);
    const a = flyCurve.getPoint(t0), b = flyCurve.getPoint(t1), m = flyCurve.getPoint(tm);
    const dx = b.x - a.x, dy = b.y - a.y, dz = b.z - a.z;
    const horiz = Math.hypot(dx, dz) || 1;
    const len = Math.hypot(dx, dy, dz) || 1;
    const yaw = -Math.atan2(dz, dx);
    const pitch = Math.atan2(dy, horiz);
    const sg = new T.Group();
    sg.position.copy(m);
    sg.rotation.order = "YXZ";
    sg.rotation.y = yaw;
    sg.rotation.z = pitch;
    flySpan.add(sg);

    // Wide precast concrete box-deck + asphalt carriageway + side concrete crash parapets (feathered smoothly at ends!)
    const deckW = 11.6;
    addBox(sg, mFlyConcrete, 0, -0.34, 0, len + 0.35, 0.72, deckW);
    addBox(sg, mFlyAsphalt,  0,  0.06, 0, len + 0.30, 0.09, deckW - 1.0);
    addBox(sg, mFlyConcrete, 0,  0.46, -deckW * 0.5 + 0.22, len + 0.35, 0.92, 0.38);
    addBox(sg, mFlyConcrete, 0,  0.46,  deckW * 0.5 - 0.22, len + 0.35, 0.92, 0.38);
    flySegData.push({sg, len, deckW, tm, m, yaw, pitch});
  }

  // Grounded hillside pier + open twin bridge piers tucked cleanly inside the opaque core of the flyover (open NE underside: 10/16.jpg!)
  for (const pt of [0.16, 0.34, 0.56, 0.78, 0.90]) {
    const p = flyCurve.getPoint(pt);
    const tan = flyCurve.getTangent(pt);
    const yaw = -Math.atan2(tan.z, tan.x);
    const rx = -tan.z / Math.hypot(tan.x, tan.z);
    const rz =  tan.x / Math.hypot(tan.x, tan.z);
    const yBot = -0.05;
    if (pt < 0.20) {
      // Wide portal frame straddling the Peak Tram boarding/alighting platform (05/12/13.jpg!)
      addBox(gRoads, mWhiteClad, p.x, p.y - 1.24, p.z, 1.85, 1.12, 18.2, yaw);
      for (const side of [-8.2, 8.2]) {
        const px = p.x + rx * side, pz = p.z + rz * side;
        const ph = (p.y - 1.24) - yBot;
        addBox(gRoads, mWhiteClad, px, yBot + ph * 0.5, pz, 1.40, ph, 1.35, yaw);
        addBox(gRoads, mConcrete,  px, yBot + 0.36,     pz, 1.88, 0.72, 1.85, yaw);
      }
    } else {
      // Open twin highway concrete piers + crosshead beam (keeps underside open & airy at NE entrance plaza: 10/16.jpg!)
      addBox(gRoads, mConcrete, p.x, p.y - 1.12, p.z, 1.60, 0.90, 10.6, yaw);
      for (const side of [-3.6, 3.6]) {
        const px = p.x + rx * side, pz = p.z + rz * side;
        const ph = Math.max(1.5, (p.y - 1.12) - yBot);
        addBox(gRoads, mConcrete, px, yBot + ph * 0.5, pz, 1.20, ph, 1.20, yaw);
        if (!far) {
          addBox(gRoads, mGraniteSteps, px, yBot + 0.30, pz, 1.55, 0.60, 1.55, yaw);
        }
      }
    }
  }

  // =========================================================================
  // 8B. ORGANIC FEATHERED VICTORIA PEAK HILLSIDE (ZERO CUT-SLAB SIDES / CLIFFS!)
  //     Entire sloped hill (y > 0.01 m) stays 100% OPAQUE (alpha = 1.0) all the way
  //     to ground level so ZERO piers, foundations, or roots ever show through;
  //     ONLY the dead-flat y = 0.01 m ground apron feathers alpha 1 -> 0 into basemap!
  //     Strictly capped < 16.0 m so terrain = 0/0!
  // =========================================================================
  const HILL_S0 = 26.0, HILL_S1 = 81.0;
  const HILL_LAT_OFFS = [-17.5, -15.6, -13.8, -12.0, -10.2, -8.2, -5.6, -2.8, 0.0, 2.8, 5.6, 8.2, 10.2, 12.0, 13.8, 15.6, 17.5];
  const HILL_LAT_DY   = [ -6.0,  -4.4,  -2.9,  -1.4,  -0.4,  0.2, -0.9, -1.8, -2.2, -3.1, -4.4, -6.0,  -7.3,  -8.4,  -9.3, -10.1, -10.8];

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

  function hillMask(s, dz) {
    // Organic non-rectangular hillside contour guaranteed 0.0 strictly inside all outer boundaries!
    const waveS = 1.4 * Math.sin(dz * 0.23 + 0.7) + 0.7 * Math.cos(dz * 0.51);
    const waveZ = 1.6 * Math.sin(s * 0.17 - 0.5) + 0.8 * Math.cos(s * 0.37);
    const fStart = smoothstep(HILL_S0 + 1.5, HILL_S0 + 10.5, s + waveS * 0.50);
    const fEnd   = 1.0 - smoothstep(68.5, HILL_S1 - 2.0, s + waveS * 0.55);
    const fLat   = 1.0 - smoothstep(8.2, 16.0, Math.abs(dz + waveZ * 0.42));
    return fStart * fEnd * fLat;
  }

  function sampleHill(s, dz) {
    const sc = Math.max(HILL_S0, Math.min(HILL_S1, s));
    const p = sampleTrack(Math.min(70.0, sc));
    const extraS = Math.max(0, sc - 70.0);
    const cx = p.x - p.fx * extraS, cz = p.z - p.fz * extraS;
    const cy = p.y + extraS * 0.20;
    const mask = hillMask(sc, dz);
    // Terrain height rolls smoothly to flat y = 0.015 m by mask = 0.38 BEFORE core/skirt seam at mask = 0.16!
    // Guarantees 100% of elevated hill quads are inside opaque hillCore + hillBase (site: 0 no-floor) & skirt is dead-flat!
    const hMask = Math.pow(smoothstep(0.38, 1.0, mask), 0.72);
    const undul = 0.30 * Math.sin(sc * 0.33 + dz * 0.41) + 0.18 * Math.cos(sc * 0.72 - dz * 0.58);
    const rawY = Math.max(0.0, cy + interpHillDy(dz) + undul) * hMask;
    const clampedY = rawY > 13.5 ? 13.5 + 2.4 * Math.tanh((rawY - 13.5) / 4.2) : rawY;
    const vy = Math.max(0.015, clampedY);
    const alpha = smoothstep(0.01, 0.16, mask);
    return {x: cx + p.rx * dz, y: vy, z: cz + p.rz * dz, p, mask, alpha};
  }

  function buildSmoothHillside() {
    const segs = far ? 24 : 52;
    const verts = [];
    const baseVerts = [];
    const colsRgb = [];
    const colsRgba = [];
    const masks = [];
    const ys = [];
    const coreIdx = [];
    const skirtIdx = [];
    const baseIdx = [];
    const cols = HILL_LAT_OFFS.length;

    for (let i = 0; i <= segs; i++) {
      const s = HILL_S0 + (HILL_S1 - HILL_S0) * (i / segs);
      for (let j = 0; j < cols; j++) {
        const dz = HILL_LAT_OFFS[j];
        const hp = sampleHill(s, dz);
        verts.push(hp.x, hp.y, hp.z);
        baseVerts.push(hp.x, -0.10, hp.z);
        masks.push(hp.mask);
        ys.push(hp.y);
        // Deep natural dark Victoria Peak forest-floor humus & moss coloration + smooth RGBA alpha edge feathering!
        const underTrack = Math.exp(-(dz * dz) / 10.5);
        const rocky = Math.max(0, (Math.abs(dz) - 9.0) / 6.0);
        const mottle = 0.5 + 0.5 * Math.sin(s * 0.45 + dz * 0.75) * Math.cos(s * 0.25 - dz * 0.38);
        const r = 0.11 + 0.05 * mottle + 0.07 * rocky + 0.04 * underTrack;
        const g = 0.18 + 0.07 * mottle + 0.03 * rocky - 0.04 * underTrack;
        const b = 0.09 + 0.04 * mottle + 0.06 * rocky + 0.03 * underTrack;
        colsRgb.push(r, g, b);
        colsRgba.push(r, g, b, hp.alpha);
      }
    }
    for (let i = 0; i < segs; i++) {
      for (let j = 0; j < cols - 1; j++) {
        const a = i * cols + j, b = (i + 1) * cols + j, c = (i + 1) * cols + j + 1, d = i * cols + j + 1;
        const mMin = Math.min(masks[a], masks[b], masks[c], masks[d]);
        const mMax = Math.max(masks[a], masks[b], masks[c], masks[d]);
        const yMax = Math.max(ys[a], ys[b], ys[c], ys[d]);
        if (mMin >= 0.16 || yMax > 0.04) {
          coreIdx.push(a, b, c, a, c, d);
          baseIdx.push(a, b, c, a, c, d);
        } else if (mMax > 0.005) {
          skirtIdx.push(a, b, c, a, c, d);
        }
      }
    }
    // 1) Solid opaque hillside earth mound (casts/receives full shadows & occlusion, zero transparent hollow tent!)
    const coreGeo = new T.BufferGeometry();
    coreGeo.setAttribute("position", new T.Float32BufferAttribute(verts, 3));
    coreGeo.setAttribute("color", new T.Float32BufferAttribute(colsRgb, 3));
    coreGeo.setIndex(coreIdx);
    coreGeo.computeVertexNormals();
    const hillCore = new T.Mesh(coreGeo, mHillCore);
    hillCore.userData.ground = true;
    gHill.add(hillCore);

    // 2) Buried opaque ground floor cap strictly underneath opaque mound at y = -0.10 m (seals mound base -> site: 0 no-floor!)
    const baseGeo = new T.BufferGeometry();
    baseGeo.setAttribute("position", new T.Float32BufferAttribute(baseVerts, 3));
    baseGeo.setIndex(baseIdx);
    baseGeo.computeVertexNormals();
    const hillBase = new T.Mesh(baseGeo, mHillBase);
    gHill.add(hillBase);

    // 3) Seamless flat feathered outer skirt (shares exact alpha=1.0 y=0.015 boundary with hillCore -> zero seam, zero flicker!)
    const skirtGeo = new T.BufferGeometry();
    skirtGeo.setAttribute("position", new T.Float32BufferAttribute(verts, 3));
    skirtGeo.setAttribute("color", new T.Float32BufferAttribute(colsRgba, 4));
    skirtGeo.setIndex(skirtIdx);
    skirtGeo.computeVertexNormals();
    const hillSkirt = new T.Mesh(skirtGeo, mHillSoil);
    hillSkirt.renderOrder = -1;
    hillSkirt.userData.ground = true;
    gHill.add(hillSkirt);
  }
  buildSmoothHillside();

  // Structural concrete viaduct piers with cap beams & bearings seated cleanly atop the opaque hillside (ZERO piers poking out 227 deg back slope!)
  for (const sp of [40, 48, 56, 63]) {
    const p = sampleTrack(sp);
    const hpC = sampleHill(sp, 0);
    const hpR = sampleHill(sp, 1.4);
    const yBot = Math.max(0.25, Math.min(hpC.y, hpR.y) - 0.22);
    const capY = p.y - 1.24;
    const pierH = Math.max(1.2, capY - yBot);
    addBox(gTrack, mConcrete, p.x, yBot + pierH * 0.5, p.z, 1.28, pierH, 2.75, p.yaw);
    if (!far) {
      addBox(gTrack, mConcrete, p.x, capY + 0.12, p.z, 1.65, 0.46, 3.65, p.yaw);
      addBox(gTrack, mCharcoal, p.x + p.rx * -1.05, capY + 0.42, p.z + p.rz * -1.05, 0.56, 0.14, 0.62, p.yaw);
      addBox(gTrack, mCharcoal, p.x + p.rx *  1.05, capY + 0.42, p.z + p.rz *  1.05, 0.56, 0.14, 0.62, p.yaw);
      addCyl(gTrack, mAlumDark, p.x - p.fx * 0.68 + p.rx * 1.10, yBot + pierH * 0.5, p.z - p.fz * 0.68 + p.rz * 1.10, 0.045, pierH + 0.15, 0, 0, true);
    }
  }

  // Authentic mature Chinese Banyan trees via shared HK_PROPS.tree (both map far LOD & Blender-trunk close LOD!)
  // Verified from 06.jpg (huge mature banyan overhanging NW corner of SJB!), 19.jpg (Garden Rd colonnade), 04.jpg (hillside)!
  if (window.HK_PROPS && window.HK_PROPS.tree) {
    const banyanSpecs = [
      // Tall iconic mature Chinese Banyan right beside SJB NW Garden Road colonnade & steps (06.jpg, 19.jpg! top ~15.8 m < 20 m!)
      {pos: [57.8, 0.62, -10.4], height: 15.2, spread: 16.2, form: "spreading", aerialRoots: 0.82, seed: 19},
      // Mature banyan on SW/NW Garden Road flank beside St. John's Building apse (19.jpg)
      {pos: [27.5, 0.35, -10.0], height: 11.6, spread: 14.2, form: "spreading", aerialRoots: 0.78, seed: 33},
      // Mature hillside banyan clothing the lower NW wooded slope behind platform (top < 18.5 m -> terrain 0/0!)
      {pos: (() => { const h = sampleHill(36.0, -9.0); return [h.x, h.y - 0.5, h.z]; })(), height: 8.2, spread: 11.6, form: "dome", aerialRoots: 0.65, seed: 59},
      // Mature hillside banyan on lower SE embankment beside viaduct (y ~ 2.4 m -> top ~ 13.4 m -> terrain 0/0!)
      {pos: (() => { const h = sampleHill(44.5, 9.4); return [h.x, h.y - 0.5, h.z]; })(), height: 9.6, spread: 12.4, form: "tiered", aerialRoots: 0.60, seed: 88},
    ];
    for (const bs of banyanSpecs) {
      const tr = window.HK_PROPS.tree({
        species: "banyan",
        height: bs.height,
        spread: bs.spread,
        form: bs.form,
        aerialRoots: bs.aerialRoots,
        seed: bs.seed,
      }, detail);
      tr.position.set(bs.pos[0], bs.pos[1], bs.pos[2]);
      gHill.add(tr);
    }
  }

  // Far-LOD-only lightweight canopy fill for hillside & entrance terrace (close tiers replace 100% with HK_PROPS.garden!)
  if (far) {
    const farCrownGeo = new T.IcosahedronGeometry(1, 0);
    const farCanopies = [
      [sampleHill(44.0, -7.8), 3.0, 4.2, mLeafDark],
      [sampleHill(56.0, -7.4), 2.8, 3.8, mLeafMid],
      [sampleHill(66.5, -6.8), 2.7, 3.4, mLeafDark],
      [sampleHill(55.0,  7.2), 2.8, 3.8, mLeafDark],
      [sampleHill(66.5,  7.4), 2.8, 3.6, mLeafMid],
      [{x: 66.0, y: 5.2, z: 2.4}, 1.2, 1.5, mLeafMid],
      [{x: 72.0, y: 4.4, z: -3.2}, 1.6, 2.2, mLeafDark],
      [{x: 78.5, y: 3.0, z: -3.1}, 1.5, 2.0, mLeafMid],
    ];
    for (const [pt, sc, h, mL] of farCanopies) {
      const cy = Math.min(pt.y + h * 0.42, 16.8);
      pushInst(gHill, farCrownGeo, mL, pt.x, cy, pt.z, sc * 1.15, sc * 0.68, sc * 1.05, 0, rand() * PI, 0);
    }
  }

  // =========================================================================
  // 9. CLOSE TIER DELEGATION (mapExterior & viewer: 5 Blender sculpts + HK_PROPS)
  // =========================================================================
  let closeApi = null;
  if (!far && window.peakTramCloseDetails) {
    closeApi = window.peakTramCloseDetails({
      T, root, hk, rand, far, detail,
      gTower, gPortal, gEye, gTravelator, gPlatform, gTram, gTrack, gPlaza, gRoads, gHill, gNight,
      sjbRoot, portalRoot, travGroup, platGroup, flySpan, flySegData,
      islMesh, brMesh, nwWalkMesh, tramwayApron, gardenRoad, lobbyFloorMesh, lobbyCeilMesh, rightJambWall,
      smoothOuterKerbPts, smoothInnerKerbPts,
      addBox, addCyl, pushInst, sampleTrack, placeOnTrack, sampleHill,
      SJB_CX, SJB_CZ, SJB_RY, SJB_L, SJB_W, SJB_R, SJB_Y_PODIUM, SJB_Y_LOBBY, SJB_Y_SHAFT0, SJB_FLOORS, SJB_FH, SJB_Y_CROWN0, SJB_Y_TOP,
      EYE_X, EYE_Z, EYE_Y0, PLAT_LEN, S_MAX,
      mAlum, mAlumDark, mChrome, mSplitGranite, mDarkStone, mGraniteSteps, mPlazaGrey, mBrickRed, mWalkFade,
      mAsphalt, mRoadFade, mCorridorGround, mConcrete, mFlyConcrete, mFlyAsphalt, mWhiteClad, mWhiteSoffit, mOakWood, mSeatWood, mTilePlat, mYellowEdge,
      mRedBooth, mDarkInterior, mBronzeEye, mTramGreen, mTramRoof, mGoldTrim, mCharcoal, mBronzeGrate, mSteelRail, mRailWeb,
      mPulleyTeal, mPoolWater, mHillCore, mHillSoil, mRetainWall, mLeafDark, mLeafMid, mLeafBright, mBougain, mTrunk,
      mSjbGlass, mLobbyGlass, mSkyGlass, mTramGlass, mBarrierGlass,
      mWarmGlow, mRedGlow, mSignGlow, mTramHeadGlow, mTramGreenLight, mEyeStarGlow, mOfficeLit,
    });
  }

  flushBatches();
  if (closeApi && closeApi.finishWeather) closeApi.finishWeather();

  // =========================================================================
  // 10. CURATED DETAIL VIEWS & DYNAMIC NIGHT MODE
  // =========================================================================
  root.userData.detailViews = {
    orbit: {
      target: [0, 26, 2],
      theta: 0.42,
      phi: 1.08,
      span: 144,
      frameWidth: 215,
      mobile: {span: 160, frameWidth: 175},
      note: "花園道 33 號聖約翰大廈、無限之眼入口廣場、螺旋天幕月台及第六代纜車攀坡全貌",
    },
    plaza: {
      target: [67.6, 3.4, 4.4],
      theta: 0.98,
      phi: 1.50,
      distance: 20.2,
      fieldOfView: 52,
      mobile: {distance: 24, fieldOfView: 56},
      note: "2022 年翻新弧形三層深灰花崗岩總站門廊、《THE PEAK TRAM 山頂纜車》常設招牌、售票處與紅棉路天橋",
    },
    eye: {
      target: [74.6, 4.8, 2.2],
      theta: 1.38,
      phi: 1.48,
      distance: 17.5,
      fieldOfView: 48,
      mobile: {distance: 21.5, fieldOfView: 52},
      note: "李林迪（Lindy Lee，2022）10 米鑄青銅雕塑《無限之眼》與鏡面黑水池",
    },
    gallery: {
      target: [56.18, 1.24, 2.52],
      theta: 2.04,
      phi: 1.54,
      distance: 5.55,
      fieldOfView: 56,
      mobile: {distance: 6.1, fieldOfView: 60},
      note: "總站入口大堂 1926 年歷史曳引機大齒輪展廳、紅色氛圍洗牆燈與歷史投影壁畫",
    },
    travelator: {
      target: [-29.63, 8.69, -9.86],
      theta: 1.436,
      phi: 1.744,
      distance: 16.0,
      fieldOfView: 58,
      mobile: {distance: 17.5, fieldOfView: 62},
      note: "AGC Design 自動行人道室內：白色斜縫摺紙鋁板牆、三角暖光暗槽、原木護牆與條紋天窗",
    },
    platform: {
      target: [-55.6, 10.5, -2.2],
      theta: 1.41,
      phi: 1.63,
      distance: 15.0,
      fieldOfView: 58,
      mobile: {distance: 17.2, fieldOfView: 62},
      note: "2022 年擴建登車／落車月台、3D 百葉白色懸挑天幕、紅棉路高架縱肋橋底、淺橡木牆與透明玻璃安全閘門",
    },
    tram: {
      target: [-80.0, 13.6, 2.55],
      theta: -1.32,
      phi: 1.32,
      distance: 13.2,
      fieldOfView: 44,
      mobile: {distance: 16.0, fieldOfView: 48},
      note: "從上坡俯望第六代「纜車綠」雙卡纜車進站、碧綠牽引纜索滑輪組、黑網圍欄與繁盛九重葛",
    },
    garden: {
      target: [57.5, 9.2, -3.5],
      theta: 2.373,
      phi: 1.894,
      distance: 22.0,
      fieldOfView: 52,
      mobile: {distance: 26.0, fieldOfView: 56},
      note: "花園道 33 號聖約翰大廈西北側鏡面不鏽鋼圓柱、花崗岩階梯、紅磚行人路與高大成熟細葉榕",
    },
    tower: {
      target: [49.4, 46.5, 0.0],
      theta: 0.56,
      phi: 1.32,
      distance: 138,
      fieldOfView: 46,
      mobile: {distance: 158, fieldOfView: 48},
      note: "1983 年聖約翰大廈（關吳黃建築師事務所）：銀白陽極氧化鋁板幕牆、4×10 橫扁圓角膠囊窗與鏡面圓柱",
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
    mWarmGlow.emissiveIntensity = isNight ? 1.85 : 0.48;
    mSignGlow.emissiveIntensity = isNight ? 2.20 : 0.62;
    mTramHeadGlow.emissiveIntensity = isNight ? 2.60 : 0.90;
    mTramGreenLight.emissiveIntensity = isNight ? 2.80 : 0.98;
    mEyeStarGlow.emissiveIntensity = isNight ? 2.40 : 0.0;
    gNight.visible = isNight;
    if (closeApi && closeApi.setNight) closeApi.setNight(isNight);
  };
  gNight.visible = false;

  hk.finish();
  return root;
};
