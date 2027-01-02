// NW Shing Fung Road entrance, Coach Drop-Off Hall (30.jpg/16.jpg), 3D extruded entrance sign (31.jpg),
// sleek NW frontage & escalator bridge (03.jpg/05.jpg), curved gooseneck streetlamps & lush roundabout.
// Loaded only in close tiers (mapExterior & viewer). Never loaded for distant "map".
// Keeps ALL verified signs verbatim ("啟德郵輪碼頭", "Kai Tak Cruise Terminal", "Cruise Terminal", "郵輪碼頭",
// "貨物裝卸區／停車場", "LOADING AREA / CAR PARK") — zero unverified text!
window.buildKaitakCruiseEntrance = function(ctx, helpers) {
  const { T, hk, groups, mats, consts, nightGroup, streetProps } = ctx;
  const { podium, roof, landscaping, roundabout } = groups;
  const {
    darkPodiumMat, nwDarkCharcoalMat, darkTrimMat, corniceSilverMat,
    pergolaGlassMat, balustradeGlassMat, concreteMat, lawnMat,
  } = mats;
  const { Z_MID, Y_L1, Y_L2 } = consts;
  const { addInst, steelPostMat, stoneCurbMat } = helpers;

  // =========================================================================
  // 1. COACH DROP-OFF HALL INTERIOR (x=-252.5..-212, z=-33..-10.8, 30.jpg & 16.jpg!)
  //    CRITICAL: Keep Spatial Probe #1 ray (-270, 2.8, -22.0) -> +X 100% clear to x=-212.0 (58.0m)!
  //    Orientation looking +X (SE, matching 30.jpg!):
  //      LEFT  (-Z, z=-33.0): white architectural drop-off wall, yellow-curbed sidewalk, red-capped bay pillars & doors
  //      CENTER (z=-22.0):    wide brushed concrete roadway with dashed lanes, yellow coach bays & square iron drain grate
  //      CENTER-RIGHT (z=-17.2): safety-yellow railed ramp rising to L1 carpark (x=-235..-213)
  //      RIGHT (+Z, z=-10.9): rounded warm-beige concrete wall/pier & cylindrical columns opening toward drive bay
  //      CEILING (y=5.68):    SOLID ribbed precast concrete ceiling slab + twin deep box beams + warm hanging pendants!
  // =========================================================================
  const whiteInteriorTex = hk.canvas(512, 256, (c, w, h) => {
    const g = c.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0.0, "#cdc7ba");
    g.addColorStop(0.60, "#beb8aa");
    g.addColorStop(1.0, "#a49e92");
    c.fillStyle = g;
    c.fillRect(0, 0, w, h);
    c.strokeStyle = "rgba(68,64,58,0.34)";
    c.lineWidth = 2;
    for (let x = 0; x < w; x += 64) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, h); c.stroke(); }
    for (let y = 0; y < h; y += 64) { c.beginPath(); c.moveTo(0, y); c.lineTo(w, y); c.stroke(); }
  });
  whiteInteriorTex.wrapS = whiteInteriorTex.wrapT = T.RepeatWrapping;
  whiteInteriorTex.repeat.set(6, 1);

  const warmWallMat = new T.MeshStandardMaterial({
    color: 0xffffff,
    map: whiteInteriorTex,
    emissive: new T.Color(0xffd28a),
    emissiveIntensity: 0.08,
    roughness: 0.72,
    metalness: 0.04,
  });

  // Moody rough warm-grey weathered concrete for drop-off hall columns, girders & ramp (30.jpg — NOT bright cartoonish white!)
  const warmConcreteColMat = new T.MeshStandardMaterial({
    color: 0x7a756b,
    emissive: new T.Color(0xffc978),
    emissiveIntensity: 0.03,
    roughness: 0.90,
    metalness: 0.03,
  });
  hk.weathered(warmConcreteColMat, 1.3, 3.2);

  // Dark rough ribbed precast concrete ceiling soffit texture (30.jpg top — authentic shadowed industrial concrete!)
  const precastCeilTex = hk.canvas(512, 512, (c, w, h) => {
    c.fillStyle = "#48443d";
    c.fillRect(0, 0, w, h);
    // Transverse closely-spaced rough precast concrete coffer ribs
    for (let x = 0; x < w; x += 16) {
      c.fillStyle = "#625d54";
      c.fillRect(x, 0, 7, h);
      c.fillStyle = "#2c2924";
      c.fillRect(x + 7, 0, 9, h);
    }
    c.strokeStyle = "rgba(22,20,18,0.65)";
    c.lineWidth = 4;
    for (let y = 0; y <= h; y += 128) { c.beginPath(); c.moveTo(0, y); c.lineTo(w, y); c.stroke(); }
  });
  precastCeilTex.wrapS = precastCeilTex.wrapT = T.RepeatWrapping;
  precastCeilTex.repeat.set(4, 3);
  const precastCeilMat = new T.MeshStandardMaterial({
    color: 0xffffff,
    map: precastCeilTex,
    emissive: new T.Color(0xffc872),
    emissiveIntensity: 0.03,
    roughness: 0.92,
    metalness: 0.04,
  });

  // High-res warm weathered brushed concrete Coach Drop-Off Hall roadway floor (30.jpg!)
  const hallRoadTex = hk.canvas(1024, 512, (c, w, h) => {
    c.fillStyle = "#766f62";
    c.fillRect(0, 0, w, h);
    const r = hk.rng(3030);
    const cols = 8, rows = 4;
    const sw = w / cols, sh = h / rows;
    for (let j = 0; j < rows; j++) {
      for (let i = 0; i < cols; i++) {
        const v = 112 + Math.floor((r() - 0.5) * 18);
        c.fillStyle = `rgb(${v + 8},${v + 2},${v - 10})`;
        c.fillRect(i * sw + 2, j * sh + 2, sw - 4, sh - 4);
      }
    }
    for (let k = 0; k < 2800; k++) {
      c.fillStyle = r() > 0.5 ? "rgba(190,180,162,0.09)" : "rgba(42,38,32,0.12)";
      c.fillRect(r() * w, r() * h, 14 + r() * 40, 2);
    }
    c.strokeStyle = "rgba(42,38,32,0.58)";
    c.lineWidth = 3;
    for (let i = 0; i <= cols; i++) { c.beginPath(); c.moveTo(i * sw, 0); c.lineTo(i * sw, h); c.stroke(); }
    for (let j = 0; j <= rows; j++) { c.beginPath(); c.moveTo(0, j * sh); c.lineTo(w, j * sh); c.stroke(); }

    // Tire wear & warm garage oil stain bands down lanes
    for (const vy of [0.36, 0.50, 0.64]) {
      const g = c.createLinearGradient(0, (vy - 0.06) * h, 0, (vy + 0.06) * h);
      g.addColorStop(0, "rgba(38,34,28,0)");
      g.addColorStop(0.5, "rgba(38,34,28,0.24)");
      g.addColorStop(1, "rgba(38,34,28,0)");
      c.fillStyle = g;
      c.fillRect(0, (vy - 0.06) * h, w, 0.12 * h);
    }
    // Weathered white dashed drive-lane centerline (v=0.49 -> z~-22.2, 30.jpg center!)
    c.fillStyle = "rgba(210,204,190,0.72)";
    for (let x = 28; x < w - 20; x += 84) c.fillRect(x, Math.round(h * 0.486), 44, 6);

    // Yellow coach drop-off parking bays along LEFT (-Z, top v=0.14..0.34, 30.jpg left!)
    c.strokeStyle = "#cf9d24";
    c.lineWidth = 5;
    for (let bx = 48; bx < w - 80; bx += 150) {
      c.strokeRect(bx, Math.round(h * 0.13), 126, Math.round(h * 0.16));
    }
    c.strokeStyle = "rgba(204,198,186,0.58)";
    c.lineWidth = 4;
    c.beginPath();
    c.moveTo(0, h * 0.64);
    c.quadraticCurveTo(w * 0.42, h * 0.64, w * 0.65, h * 0.54);
    c.stroke();

    // Realistic weathered concrete-inlaid square steel drainage access plate (matches 30.jpg bottom-left subtly!)
    const gx = 92, gy = Math.round(h * 0.36), gw = 98, gh = 84;
    c.fillStyle = "#6c685e";
    c.fillRect(gx, gy, gw, gh);
    c.strokeStyle = "#3c3a34";
    c.lineWidth = 3;
    c.strokeRect(gx, gy, gw, gh);
    c.lineWidth = 1.5;
    for (let x = gx + 24; x < gx + gw; x += 24) { c.beginPath(); c.moveTo(x, gy); c.lineTo(x, gy + gh); c.stroke(); }
    for (let y = gy + 21; y < gy + gh; y += 21) { c.beginPath(); c.moveTo(gx, y); c.lineTo(gx + gw, y); c.stroke(); }
  });
  const hallRoadMat = new T.MeshStandardMaterial({ color: 0xffffff, map: hallRoadTex, roughness: 0.90, metalness: 0.04 });

  // Brushed concrete roadway floor inside drop-off hall (x=-254..-210, z=-33.2..-10.8)
  const tunnelFloor = new T.Mesh(new T.BoxGeometry(44.0, 0.16, 22.8), [
    concreteMat, concreteMat, hallRoadMat, concreteMat, concreteMat, concreteMat,
  ]);
  tunnelFloor.position.set(-232.0, 0.08, -22.0);
  podium.add(tunnelFloor);

  // SOLID full ribbed precast concrete ceiling slab covering the entire drop-off hall (y=5.68 -> ZERO sky gap in 30.jpg!)
  const hallCeilSlab = new T.Mesh(new T.BoxGeometry(42.5, 0.30, 23.4), precastCeilMat);
  hallCeilSlab.position.set(-232.0, 5.68, -22.0);
  podium.add(hallCeilSlab);

  const warmLampMat = new T.MeshStandardMaterial({
    color: 0xfff4d4,
    emissive: new T.Color(0xffd27a),
    emissiveIntensity: 1.4,
    roughness: 0.2,
  });
  const safetyYellowMat = new T.MeshStandardMaterial({ color: 0xe2ad24, roughness: 0.44, metalness: 0.18 });

  const lobbyDoorTex = hk.canvas(512, 256, (c, w, h) => {
    const g = c.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0.0, "#fff0c8");
    g.addColorStop(0.35, "#d8c49a");
    g.addColorStop(0.75, "#7e8a90");
    g.addColorStop(1.0, "#50585e");
    c.fillStyle = g;
    c.fillRect(0, 0, w, h);
    c.fillStyle = "#fff8e2";
    c.fillRect(28, 22, 180, 14);
    c.fillRect(298, 22, 180, 14);
    c.strokeStyle = "#b8c0c6";
    c.lineWidth = 8;
    c.strokeRect(6, 6, w - 12, h - 12);
    for (const x of [128, 256, 384]) { c.beginPath(); c.moveTo(x, 6); c.lineTo(x, h - 6); c.stroke(); }
    c.fillStyle = "#9aa4ac";
    c.fillRect(6, h - 28, w - 12, 22);
  });
  const lobbyDoorMat = new T.MeshStandardMaterial({
    color: 0xffffff,
    map: lobbyDoorTex,
    emissive: new T.Color(0xffd690),
    emissiveMap: lobbyDoorTex,
    emissiveIntensity: 0.38,
    roughness: 0.16,
    metalness: 0.20,
  });

  // LEFT (-Z, z=-33.1) illuminated white passenger drop-off wall + doors + sidewalk + red-capped bay pillars (30.jpg left!)
  const dropoffWall = new T.Mesh(new T.BoxGeometry(39.6, 5.4, 0.24), warmWallMat);
  dropoffWall.position.set(-232.0, 2.8, -33.08);
  podium.add(dropoffWall);

  // Rear portal wall cladding at x=-212.12 (exact Spatial Probe #1 target at 58.0m!)
  const backLobbyWall = new T.Mesh(new T.BoxGeometry(0.18, 5.4, 22.0), warmWallMat);
  backLobbyWall.position.set(-212.12, 2.8, -22.0);
  podium.add(backLobbyWall);

  for (const dx of [-244.0, -231.0, -219.0]) {
    const door = new T.Mesh(new T.PlaneGeometry(5.2, 3.1), lobbyDoorMat);
    door.position.set(dx, 1.95, -32.92);
    podium.add(door);
  }

  // Raised pedestrian drop-off sidewalk on LEFT (-Z, z=-33.0..-30.4) with safety-yellow curb (30.jpg left!)
  const dropWalkMat = streetProps ? streetProps.paving(0xb4b2aa, [0.75, 0.75], 0) : stoneCurbMat;
  const dropWalk = new T.Mesh(new T.BoxGeometry(40.5, 0.24, 2.6), dropWalkMat);
  dropWalk.position.set(-232.2, 0.20, -31.7);
  const dropCurb = new T.Mesh(new T.BoxGeometry(40.5, 0.22, 0.18), safetyYellowMat);
  dropCurb.position.set(-232.2, 0.21, -30.36);
  // Subtle overhead dark service duct & illuminated red-orange bay fascia header on left wall (30.jpg top-left!)
  const leftBayDuct = new T.Mesh(new T.BoxGeometry(40.0, 1.05, 1.2), darkTrimMat);
  leftBayDuct.position.set(-232.0, 4.45, -32.4);
  const redCapMat = new T.MeshStandardMaterial({
    color: 0xd4421e,
    emissive: new T.Color(0xd4421e),
    emissiveIntensity: 0.30,
    roughness: 0.38,
  });
  const leftBaySignStrip = new T.Mesh(new T.BoxGeometry(6.4, 0.72, 0.16), redCapMat);
  leftBaySignStrip.position.set(-245.5, 3.72, -31.6);
  podium.add(dropWalk, dropCurb, leftBayDuct, leftBaySignStrip);

  // Rhythmic silver-steel bay pillars with red-orange top caps along LEFT sidewalk (30.jpg left!)
  const bayPillarList = [];
  const bayCapList = [];
  for (let x = -250; x <= -215; x += 6.2) {
    bayPillarList.push({ x, y: 1.15, z: -30.65, sx: 0.24, sy: 1.75, sz: 0.20 });
    bayCapList.push({ x, y: 2.18, z: -30.65, sx: 0.26, sy: 0.44, sz: 0.22 });
  }
  addInst(podium, new T.BoxGeometry(1, 1, 1), corniceSilverMat, bayPillarList, false);
  addInst(podium, new T.BoxGeometry(1, 1, 1), redCapMat, bayCapList, false);

  // RIGHT (+Z, z=-10.9) rounded warm-beige concrete service wall & massive cylindrical portal columns (30.jpg right!)
  const rightRoundedWall = new T.Mesh(new T.BoxGeometry(22.0, 5.4, 2.2), warmConcreteColMat);
  rightRoundedWall.position.set(-234.0, 2.8, -11.9);
  const rightNoseCyl = new T.Mesh(new T.CylinderGeometry(1.12, 1.12, 5.4, 16), warmConcreteColMat);
  rightNoseCyl.position.set(-245.0, 2.8, -11.9);
  podium.add(rightRoundedWall, rightNoseCyl);

  const portalColList = [];
  for (const cx of [-251.4, -238.5, -225.5, -214.0]) {
    portalColList.push({ x: cx, y: 2.85, z: -14.2, sx: 1.25, sy: 5.7, sz: 1.25 });
    portalColList.push({ x: cx, y: 2.85, z: -32.3, sx: 1.18, sy: 5.7, sz: 1.18 });
  }
  addInst(podium, new T.CylinderGeometry(0.5, 0.5, 1, 14), warmConcreteColMat, portalColList, true);

  // Twin massive sculpted precast concrete longitudinal ceiling girders + transverse cross-beams + hanging warm pendants (30.jpg top!)
  const girderList = [];
  const pendantStemList = [];
  const pendantGlowList = [];
  for (const gz of [-29.6, -24.6, -19.6, -14.4]) {
    girderList.push({ x: -232.2, y: 5.18, z: gz, sx: 41.2, sy: 0.72, sz: 1.05 });
  }
  for (const gx of [-248.0, -235.5, -222.5]) {
    girderList.push({ x: gx, y: 5.26, z: -22.0, sx: 0.85, sy: 0.58, sz: 22.8 });
  }
  for (let x = -249.5; x <= -215.5; x += 6.8) {
    for (const lz of [-27.2, -22.0, -16.8]) {
      pendantStemList.push({ x, y: 5.15, z: lz, sx: 0.08, sy: 0.65, sz: 0.08 });
      pendantGlowList.push({ x, y: 4.82, z: lz, sx: 0.32, sy: 0.14, sz: 0.32 });
    }
  }
  addInst(podium, new T.BoxGeometry(1, 1, 1), warmConcreteColMat, girderList, false);
  addInst(podium, new T.CylinderGeometry(0.5, 0.5, 1, 6), darkTrimMat, pendantStemList, false);
  addInst(podium, new T.CylinderGeometry(0.5, 0.4, 1, 8), warmLampMat, pendantGlowList, false);

  // Two exposed galvanized-grey cylindrical HVAC ventilation ducts tucked cleanly HIGH between precast ceiling girders (above hanging signs -> 30.jpg top!)
  const garageDuctMat = new T.MeshStandardMaterial({ color: 0x7c7870, roughness: 0.50, metalness: 0.38 });
  hk.weathered(garageDuctMat, 0.8, 2.2);
  const ductRingList = [];
  for (const dz of [-26.6, -17.4]) {
    const duct = new T.Mesh(new T.CylinderGeometry(0.36, 0.36, 41.0, 10), garageDuctMat);
    duct.rotation.z = Math.PI / 2;
    duct.position.set(-232.2, 5.26, dz);
    podium.add(duct);
    for (let dx = -250; dx <= -214; dx += 4.5) {
      ductRingList.push({ x: dx, y: 5.26, z: dz, rz: Math.PI / 2, sx: 0.78, sy: 0.08, sz: 0.78 });
    }
  }
  addInst(podium, new T.CylinderGeometry(0.5, 0.5, 1, 8), darkTrimMat, ductRingList, false);

  // CENTER-RIGHT Safety-Yellow Railed Vehicle Ramp rising to L1 carpark (z=-18.6..-15.2, x=-234..-213, 30.jpg center-right!)
  // Stays strictly clear of z=-22.0 Spatial Probe #1!
  const rampDeck = new T.Mesh(new T.BoxGeometry(21.0, 0.42, 3.4), warmConcreteColMat);
  rampDeck.position.set(-223.5, 2.15, -16.9);
  rampDeck.rotation.z = 0.19;
  const rampCurbL = new T.Mesh(new T.BoxGeometry(21.0, 0.52, 0.24), safetyYellowMat);
  rampCurbL.position.set(-223.5, 2.52, -18.55);
  rampCurbL.rotation.z = 0.19;
  const rampCurbR = rampCurbL.clone();
  rampCurbR.position.z = -15.25;
  const rampRailTopL = new T.Mesh(new T.BoxGeometry(21.0, 0.10, 0.10), safetyYellowMat);
  rampRailTopL.position.set(-223.5, 3.25, -18.55);
  rampRailTopL.rotation.z = 0.19;
  const rampRailTopR = rampRailTopL.clone();
  rampRailTopR.position.z = -15.25;
  // Yellow entrance portal frame flanking ramp mouth (30.jpg center-right!)
  const rampPortalColL = new T.Mesh(new T.BoxGeometry(0.32, 3.8, 0.32), safetyYellowMat);
  rampPortalColL.position.set(-234.0, 1.9, -18.55);
  const rampPortalColR = rampPortalColL.clone();
  rampPortalColR.position.z = -15.25;
  const rampPortalBar = new T.Mesh(new T.BoxGeometry(0.34, 0.34, 3.8), safetyYellowMat);
  rampPortalBar.position.set(-234.0, 3.65, -16.9);
  podium.add(rampDeck, rampCurbL, rampCurbR, rampRailTopL, rampRailTopR, rampPortalColL, rampPortalColR, rampPortalBar);

  // SINGLE ROW OF 3 SIDE-BY-SIDE HANGING ORANGE SIGNS at mid-hall x=-234.5, y=4.48 (30.jpg — NOT duplicated!)
  // Middle sign carries ↑ + verbatim "貨物裝卸區／停車場 / LOADING AREA / CAR PARK" + blue P badge!
  // Left & right signs carry authentic orange frames + directional arrows + clean visual graphic blocks (zero unverified text!).
  const midSignTex = hk.canvas(640, 144, (c, w, h) => {
    c.fillStyle = "#ce441c";
    c.fillRect(0, 0, w, h);
    c.fillStyle = "#22262a";
    c.fillRect(0, 0, w, 12);
    c.fillRect(0, h - 12, w, 12);
    // Crisp white UP arrow on left (30.jpg!)
    c.fillStyle = "#ffffff";
    c.beginPath();
    c.moveTo(46, 34); c.lineTo(74, 66); c.lineTo(56, 66); c.lineTo(56, 108);
    c.lineTo(36, 108); c.lineTo(36, 66); c.lineTo(18, 66); c.closePath();
    c.fill();
    // Verbatim verified bilingual text in center
    c.textAlign = "center";
    c.textBaseline = "middle";
    c.font = 'bold 34px "Noto Sans CJK TC","PingFang TC",sans-serif';
    c.fillText("貨物裝卸區／停車場", w * 0.49, h * 0.39);
    c.font = "bold 23px Arial,sans-serif";
    c.fillText("LOADING AREA / CAR PARK", w * 0.49, h * 0.72);
    // Authentic circular blue "P" parking badge on right (30.jpg!)
    c.fillStyle = "#16529a";
    c.beginPath(); c.arc(w - 50, h * 0.5, 34, 0, Math.PI * 2); c.fill();
    c.strokeStyle = "#ffffff"; c.lineWidth = 4; c.stroke();
    c.fillStyle = "#ffffff";
    c.font = "bold 44px Arial,sans-serif";
    c.fillText("P", w - 50, h * 0.53);
  });
  const leftSignTex = hk.canvas(512, 144, (c, w, h) => {
    // Clean backlit orange directional sign with upper-left arrow ONLY (no fake white text-bars, no invented unverified wording!)
    c.fillStyle = "#c8421c";
    c.fillRect(0, 0, w, h);
    c.fillStyle = "#22262a";
    c.fillRect(0, 0, w, 12);
    c.fillRect(0, h - 12, w, 12);
    c.fillStyle = "#ffffff";
    c.save(); c.translate(w * 0.5, h * 0.5); c.rotate(-Math.PI * 0.25);
    c.beginPath();
    c.moveTo(0, -34); c.lineTo(24, -6); c.lineTo(9, -6); c.lineTo(9, 32);
    c.lineTo(-9, 32); c.lineTo(-9, -6); c.lineTo(-24, -6); c.closePath();
    c.fill(); c.restore();
  });
  const rightSignTex = hk.canvas(512, 144, (c, w, h) => {
    // Clean backlit orange directional sign with up-arrow ONLY (no fake white placeholder bars!)
    c.fillStyle = "#c8421c";
    c.fillRect(0, 0, w, h);
    c.fillStyle = "#22262a";
    c.fillRect(0, 0, w, 12);
    c.fillRect(0, h - 12, w, 12);
    c.fillStyle = "#ffffff";
    c.beginPath();
    c.moveTo(w * 0.5, 34); c.lineTo(w * 0.5 + 28, 66); c.lineTo(w * 0.5 + 10, 66); c.lineTo(w * 0.5 + 10, 108);
    c.lineTo(w * 0.5 - 10, 108); c.lineTo(w * 0.5 - 10, 66); c.lineTo(w * 0.5 - 28, 66); c.closePath();
    c.fill();
  });

  const signSpecs = [
    [-234.5, -27.2, 3.4, leftSignTex],
    [-234.5, -22.0, 4.0, midSignTex],
    [-234.5, -16.8, 3.4, rightSignTex],
  ];
  for (const [ox, oz, sw, tex] of signSpecs) {
    const sm = new T.MeshStandardMaterial({
      map: tex,
      emissive: new T.Color(0xff9255),
      emissiveMap: tex,
      emissiveIntensity: 0.58,
      roughness: 0.35,
    });
    const box = new T.Mesh(new T.BoxGeometry(0.22, 0.80, sw), [
      sm, sm, darkTrimMat, darkTrimMat, darkTrimMat, darkTrimMat,
    ]);
    box.position.set(ox, 4.18, oz);
    podium.add(box);
    for (const dz of [-sw * 0.36, sw * 0.36]) {
      const rod = new T.Mesh(new T.BoxGeometry(0.06, 1.05, 0.06), darkTrimMat);
      rod.position.set(ox, 5.05, oz + dz);
      podium.add(rod);
    }
  }

  // =========================================================================
  // 2. NW ENTRANCE FRONTAGE, UNIFORM MATTE DARK-GREY PANEL WALL & TRUE 3D EXTRUDED SIGNAGE!
  //    Verified against 03.jpg, 05.jpg, 31.jpg!
  //    - Uniform matte cool dark-grey aluminum panels (zero bottom discoloration, zero 3 white top blocks!)
  //    - Sleek curved bright silver fascia (y=5.6..7.25) + dark charcoal L1 middle band + curved L2 terrace railing!
  //    - NO protruding white nwBayCanopy block & NO oversized tall blue glass box!
  // =========================================================================
  const signWallTex = hk.canvas(512, 256, (c, w, h) => {
    // Uniform matte cool medium-dark grey architectural aluminum panels (exact 31.jpg tone!)
    c.fillStyle = "#6c7379";
    c.fillRect(0, 0, w, h);
    const r = hk.rng(2024);
    const rows = 4, cols = 4;
    const cw = w / cols, ch = h / rows;
    for (let j = 0; j < rows; j++) {
      for (let i = 0; i < cols; i++) {
        const v = 108 + Math.floor((r() - 0.5) * 6);
        c.fillStyle = `rgb(${v},${v + 3},${v + 6})`;
        c.fillRect(i * cw + 1.5, j * ch + 1.5, cw - 3, ch - 3);
      }
    }
    c.strokeStyle = "rgba(28,32,36,0.72)";
    c.lineWidth = 2.5;
    for (let j = 0; j <= rows; j++) { c.beginPath(); c.moveTo(0, j * ch); c.lineTo(w, j * ch); c.stroke(); }
    for (let i = 0; i <= cols; i++) { c.beginPath(); c.moveTo(i * cw, 0); c.lineTo(i * cw, h); c.stroke(); }
  });
  signWallTex.wrapS = signWallTex.wrapT = T.RepeatWrapping;
  signWallTex.repeat.set(2, 1);

  const signWallMat = new T.MeshStandardMaterial({
    color: 0xffffff,
    map: signWallTex,
    roughness: 0.46,
    metalness: 0.24,
  });

  // Flush matte cool-grey aluminum sign wall beside NW vehicle portal (z=-10.8..+3.5, x=-252.55)
  const signWall = new T.Mesh(new T.BoxGeometry(0.42, 5.6, 14.3), signWallMat);
  signWall.position.set(-252.60, 2.8, -3.65);
  podium.add(signWall);

  // TWO broad sweeping smooth light-grey curved horizontal architectural fascia bands framing a recessed dark-charcoal metal wall (05.jpg & 03.jpg!)
  const nwLightFasciaMat = new T.MeshStandardMaterial({
    color: 0xb6b9bc,
    roughness: 0.36,
    metalness: 0.24,
  });
  hk.satin(nwLightFasciaMat, 0.22);

  // Lower broad sweeping light-grey fascia band (y=5.45..8.15, 2.70m tall — runs continuously across portal, sign wall & open right vehicle bay!)
  const nwHeroFascia = new T.Mesh(new T.BoxGeometry(0.95, 2.70, 71.2), nwLightFasciaMat);
  nwHeroFascia.position.set(-252.88, 6.80, Z_MID);
  const nwHeroReveal = new T.Mesh(new T.BoxGeometry(0.18, 0.16, 71.4), darkTrimMat);
  nwHeroReveal.position.set(-253.30, 5.56, Z_MID);
  // Smooth recessed matte DARK CHARCOAL metal middle wall band (y=8.15..11.45, exact 05.jpg — ZERO bright blue glass grid!)
  const nwDarkMidBand = new T.Mesh(new T.BoxGeometry(0.65, 3.35, 70.6), nwDarkCharcoalMat);
  nwDarkMidBand.position.set(-252.52, 9.80, Z_MID);
  // Upper broad sweeping light-grey L2 North Terrace fascia band (y=11.45..13.55, 2.10m tall, exact 05.jpg!)
  const nwL2Edge = new T.Mesh(new T.BoxGeometry(1.05, 2.10, 70.4), nwLightFasciaMat);
  nwL2Edge.position.set(-252.92, Y_L2 + 0.90, Z_MID);
  const nwL2Groove = new T.Mesh(new T.BoxGeometry(0.18, 0.14, 70.6), darkTrimMat);
  nwL2Groove.position.set(-253.38, Y_L2 + 0.88, Z_MID);
  // Smoked glass safety balustrade with dark posts riding atop the upper sweeping fascia (y=13.55..14.80, 05.jpg!)
  const nwFasciaGlass = new T.Mesh(new T.BoxGeometry(0.08, 1.20, 69.2), balustradeGlassMat);
  nwFasciaGlass.position.set(-253.24, Y_L2 + 2.55, Z_MID);
  const nwFasciaRail = new T.Mesh(new T.BoxGeometry(0.12, 0.09, 69.4), steelPostMat);
  nwFasciaRail.position.set(-253.24, Y_L2 + 3.18, Z_MID);
  podium.add(nwHeroFascia, nwHeroReveal, nwDarkMidBand, nwL2Edge, nwL2Groove, nwFasciaGlass, nwFasciaRail);

  const nwRailPosts = [];
  for (let z = -36; z <= 31; z += 3.2) {
    nwRailPosts.push({ x: -253.24, y: Y_L2 + 2.55, z, sx: 0.09, sy: 1.28, sz: 0.09 });
  }
  addInst(podium, new T.BoxGeometry(1, 1, 1), steelPostMat, nwRailPosts, false);

  // Subtle recessed warm ceiling glow ONLY over vehicle portal opening (z=-32..-12 — NONE above the sign wall!)
  const nwSoffitLights = [];
  for (let z = -31.5; z <= -12.5; z += 4.5) {
    nwSoffitLights.push({ x: -252.7, y: 5.56, z, sx: 0.34, sy: 0.08, sz: 0.58 });
  }
  addInst(podium, new T.BoxGeometry(1, 1, 1), warmLampMat, nwSoffitLights, false);

  // GENUINE THICK 3D EXTRUDED STANDOFF LETTERING: "啟德郵輪碼頭 / Kai Tak Cruise Terminal" (31.jpg!)
  // - Deep blue-grey Chinese letters ("啟德郵輪碼頭") with crisp 3D extrusion sides, ZERO white outline stroke!
  // - Tightly tracked terracotta-orange English ("Kai Tak Cruise Terminal") RIGHT-ALIGNED strictly under "郵輪碼頭"!
  function makeSignLayerTex(cnFill, enFill, shadow = false) {
    return hk.canvas(2048, 640, (c, w, h) => {
      c.clearRect(0, 0, w, h);
      if (shadow) {
        c.shadowColor = "rgba(8,12,18,0.68)";
        c.shadowBlur = 16;
        c.shadowOffsetX = 10;
        c.shadowOffsetY = 12;
      }
      c.textBaseline = "middle";
      c.font = 'bold 242px "Noto Sans CJK TC","PingFang TC","Microsoft JhengHei",sans-serif';
      c.textAlign = "right";
      c.fillStyle = cnFill;
      c.fillText("啟德郵輪碼頭", w * 0.92, h * 0.37);

      // Right-aligned strictly under the 4 characters "郵輪碼頭" (exact 31.jpg proportions!)
      c.font = 'bold 90px "Helvetica Neue",Arial,sans-serif';
      c.textAlign = "right";
      c.fillStyle = enFill;
      c.fillText("Kai Tak Cruise Terminal", w * 0.92, h * 0.72);
    });
  }
  const signFrontTex = makeSignLayerTex("#20344d", "#df4a1e", false);
  const signSideTex = makeSignLayerTex("#0c1828", "#88220a", false);
  const signShadowTex = makeSignLayerTex("rgba(10,14,18,0.52)", "rgba(10,14,18,0.45)", true);

  // Soft warm backlit LED halo on matte grey aluminum wall directly behind the raised 3D letters (31.jpg & 05.jpg!)
  const haloBackTex = hk.canvas(512, 160, (c, w, h) => {
    c.clearRect(0, 0, w, h);
    const g1 = c.createRadialGradient(w * 0.54, h * 0.38, 10, w * 0.54, h * 0.38, w * 0.40);
    g1.addColorStop(0, "rgba(255,244,218,0.34)");
    g1.addColorStop(0.65, "rgba(255,236,200,0.12)");
    g1.addColorStop(1, "rgba(255,235,195,0)");
    c.fillStyle = g1;
    c.fillRect(0, 0, w, h);
    const g2 = c.createRadialGradient(w * 0.68, h * 0.72, 6, w * 0.68, h * 0.72, w * 0.25);
    g2.addColorStop(0, "rgba(255,205,165,0.28)");
    g2.addColorStop(1, "rgba(255,195,155,0)");
    c.fillStyle = g2;
    c.fillRect(0, 0, w, h);
  });
  const signBackGlow = new T.Mesh(
    new T.PlaneGeometry(12.2, 3.8),
    new T.MeshBasicMaterial({ map: haloBackTex, transparent: true, opacity: 0.45, depthWrite: false })
  );
  signBackGlow.position.set(-252.84, 3.32, -3.7);
  signBackGlow.rotation.y = -Math.PI / 2;
  podium.add(signBackGlow);

  // Subtle cast wall shadow directly behind letters
  const signShadowMesh = new T.Mesh(
    new T.PlaneGeometry(11.8, 3.7),
    new T.MeshBasicMaterial({ map: signShadowTex, transparent: true, opacity: 0.65, depthWrite: false })
  );
  signShadowMesh.position.set(-252.86, 3.26, -3.62);
  signShadowMesh.rotation.y = -Math.PI / 2;
  podium.add(signShadowMesh);

  // 7 closely-stacked crisp 3D extrusion planes spanning 0.18m standoff depth -> true sculpted 3D letter thickness at oblique angles!
  const signExtrudeMat = new T.MeshStandardMaterial({
    map: signSideTex, transparent: true, alphaTest: 0.35, roughness: 0.45, metalness: 0.28,
  });
  const signFaceMat = new T.MeshStandardMaterial({
    map: signFrontTex, transparent: true, alphaTest: 0.35, roughness: 0.28, metalness: 0.32,
  });
  const signPlaneGeo = new T.PlaneGeometry(11.8, 3.7);
  for (let k = 0; k < 6; k++) {
    const m = new T.Mesh(signPlaneGeo, signExtrudeMat);
    m.position.set(-252.90 - k * 0.028, 3.32, -3.7);
    m.rotation.y = -Math.PI / 2;
    podium.add(m);
  }
  const signFrontMesh = new T.Mesh(signPlaneGeo, signFaceMat);
  signFrontMesh.position.set(-253.07, 3.32, -3.7);
  signFrontMesh.rotation.y = -Math.PI / 2;
  podium.add(signFrontMesh);

  // Night luminous backlit glow halo (05.jpg right!)
  const signHalo = new T.Mesh(
    new T.PlaneGeometry(12.0, 3.8),
    new T.MeshBasicMaterial({ map: signFrontTex, color: 0xfff5e0, transparent: true, opacity: 0.92, depthWrite: false, toneMapped: false })
  );
  signHalo.position.set(-253.09, 3.32, -3.7);
  signHalo.rotation.y = -Math.PI / 2;
  nightGroup.add(signHalo);

  // =========================================================================
  // 3. SOLIDLY-GROUNDED SLOPED COVERED OUTDOOR ESCALATOR (03.jpg upper-left & 05.jpg right!)
  //    - Climbs tight against NW facade (x=-254.2) from solidly-seated L1 fascia landing (y=8.2, z=+13.8)
  //      straight into solidly-anchored L2 terrace landing (y=12.8, z=-0.8) — ZERO floating platform, ZERO stray diagonal fin!
  //    - Continuous unbroken inclined steel-framed glass canopy roof + solid light-grey side balustrades!
  // =========================================================================
  const escWhiteCladMat = new T.MeshStandardMaterial({
    color: 0xd0d3d6,
    roughness: 0.36,
    metalness: 0.20,
  });
  hk.satin(escWhiteCladMat, 0.20);

  const escGlassRoofMat = new T.MeshStandardMaterial({
    color: 0x6e8494,
    roughness: 0.16,
    metalness: 0.22,
    transparent: true,
    opacity: 0.56,
    side: T.DoubleSide,
  });

  const escGrp = new T.Group();
  // Anchored cleanly proud of NW facade (x=-254.55 -> 15cm clear of nwDarkMidBand -252.85, ZERO flicker!), centered between lower & upper landings!
  escGrp.position.set(-254.55, 10.50, 6.50);
  escGrp.rotation.y = Math.PI / 2;
  const escDx = 14.6, escDy = 4.6;
  const escSlope = Math.atan2(escDy, escDx); // 0.305 rad climbing smoothly up-left (-Z world) into L2 terrace!
  const escLen = Math.hypot(escDx, escDy);   // 15.31 m
  // Crisp solid sloped truss enclosure & waist-height solid light-grey side guards (03.jpg upper-left!)
  const escBody = new T.Mesh(new T.BoxGeometry(escLen, 1.30, 3.10), escWhiteCladMat);
  escBody.rotation.z = escSlope;
  const escGuardL = new T.Mesh(new T.BoxGeometry(escLen, 1.02, 0.14), escWhiteCladMat);
  escGuardL.position.set(0, 1.08, 1.48);
  escGuardL.rotation.z = escSlope;
  const escGuardR = escGuardL.clone();
  escGuardR.position.z = -1.48;
  // Grounded lower landing collar resting SOLIDLY on nwHeroFascia (world y=8.15, z=+14.4)
  const escBotLanding = new T.Mesh(new T.BoxGeometry(3.2, 1.30, 3.80), escWhiteCladMat);
  escBotLanding.position.set(-escDx * 0.5 - 1.2, -escDy * 0.5, 0.35);
  // Solid upper L2 terrace landing penetrating cleanly into L2 deck & nwL2Edge (world x=-254.55..-251.5, y=12.8, z=-1.6 — ZERO floating!)
  const escTopLanding = new T.Mesh(new T.BoxGeometry(3.6, 1.35, 5.60), escWhiteCladMat);
  escTopLanding.position.set(escDx * 0.5 + 1.4, escDy * 0.5, 1.35);
  // Structural vertical gunmetal support piers seated strictly atop lower fascia (world y=8.15..12.8 -> ZERO overhang!)
  const escPierA = new T.Mesh(new T.BoxGeometry(0.36, 4.10, 0.36), steelPostMat);
  escPierA.position.set(escDx * 0.5 + 0.6, -0.30, 0.85);
  const escPierB = new T.Mesh(new T.BoxGeometry(0.36, 4.10, 0.36), steelPostMat);
  escPierB.position.set(escDx * 0.5 + 2.2, -0.30, 0.85);
  // Continuous unbroken inclined glass canopy roof + cleanly-mitered horizontal top & bottom canopy collars (ZERO stray floating fin!)
  const escCanopy = new T.Mesh(new T.BoxGeometry(escLen + 0.4, 0.12, 3.60), escGlassRoofMat);
  escCanopy.position.set(0, 3.22, 0);
  escCanopy.rotation.z = escSlope;
  const escTopCanopy = new T.Mesh(new T.BoxGeometry(3.8, 0.12, 5.60), escGlassRoofMat);
  escTopCanopy.position.set(escDx * 0.5 + 1.5, escDy * 0.5 + 3.22, 1.15);
  const escBotCanopy = new T.Mesh(new T.BoxGeometry(3.4, 0.12, 3.80), escGlassRoofMat);
  escBotCanopy.position.set(-escDx * 0.5 - 1.3, -escDy * 0.5 + 3.22, 0.35);
  escGrp.add(escBody, escGuardL, escGuardR, escBotLanding, escTopLanding, escPierA, escPierB, escCanopy, escTopCanopy, escBotCanopy);

  for (const pz of [-1.52, 0, 1.52]) {
    const purlin = new T.Mesh(new T.BoxGeometry(escLen + 0.4, 0.12, 0.12), steelPostMat);
    purlin.position.set(0, 3.12, pz);
    purlin.rotation.z = escSlope;
    escGrp.add(purlin);
  }
  for (let s = -6.6; s <= 6.6; s += 2.64) {
    const sy = s * Math.tan(escSlope);
    for (const pz of [-1.48, 1.48]) {
      const post = new T.Mesh(new T.BoxGeometry(0.13, 3.20, 0.13), steelPostMat);
      post.position.set(s, sy + 1.58, pz);
      escGrp.add(post);
    }
    const cross = new T.Mesh(new T.BoxGeometry(0.13, 0.16, 3.50), steelPostMat);
    cross.position.set(s, sy + 3.14, 0);
    escGrp.add(cross);
  }
  // Vertical portal posts at top landing framing the glass canopy cleanly down into the landing collar
  for (const pz of [-1.48, 1.48]) {
    const tp = new T.Mesh(new T.BoxGeometry(0.14, 3.20, 0.14), steelPostMat);
    tp.position.set(escDx * 0.5 + 2.8, escDy * 0.5 + 1.60, pz);
    escGrp.add(tp);
  }
  podium.add(escGrp);

  // NW Wing NE rooftop terraced white-concrete planter walls (strictly west of x=-290, aligned to z=14.9..18.7!)
  const nwPlanterCurbList = [];
  for (let x = -464; x <= -296; x += 14.0) {
    nwPlanterCurbList.push({ x, y: 10.18, z: 14.9, sx: 11.5, sy: 0.65, sz: 0.35 });
    nwPlanterCurbList.push({ x, y: 10.18, z: 18.7, sx: 11.5, sy: 0.65, sz: 0.35 });
  }
  addInst(roof, new T.BoxGeometry(1, 1, 1), stoneCurbMat, nwPlanterCurbList, false);

  // =========================================================================
  // 4. SHING FUNG ROAD FORECOURT: CRISP METRIC PAVING, CONCRETE JOINTS, PATCHES,
  //    DRAINAGE TRENCHES, LANE MARKINGS & SEAMLESS OUTER MAP FEATHERING (03.jpg & 05.jpg!)
  // =========================================================================
  const r = window.HK_PROPS.roadside({ hk, group: roundabout, seed: "kaitak-cruise-shing-fung" });
  const brickWalkMat = r.bricks({ from: [0.165, 0.162, 0.155], to: [0.130, 0.128, 0.122], size: [0.22, 0.11] });

  // Custom fine-grained dark Hong Kong asphalt shader (05.jpg & 03.jpg — ZERO large square patch/grid blocks!):
  // Smooth fine mineral aggregate grain, natural subtle weathering mottling, fine tar cracks,
  // crisp cast-iron linear drainage trench grates across portal threshold & curb, and smooth outer edge fade!
  const roadAsphaltMat = new T.MeshStandardMaterial({
    color: 0x484c50,
    roughness: 0.93,
    metalness: 0.04,
    transparent: true,
    depthWrite: false,
    polygonOffset: true,
    polygonOffsetFactor: 2,
    polygonOffsetUnits: 2,
  });
  hk.shader(roadAsphaltMat, "ktct-forecourt-road-v4", `
    vec2 p = hkPos.xz;
    float fw = max(length(fwidth(p)), 0.0002);
    float nearK = 1.0 - smoothstep(0.008, 0.075, fw);
    float midK = 1.0 - smoothstep(0.025, 0.24, fw);
    // Multi-octave fine mineral aggregate asphalt texture (NO large rectangular blocks or grid joints!)
    float nBroad = ktVal(p * 0.18);
    float nMed = ktVal(p * 0.85 + vec2(4.2, 7.1));
    float nFine = ktVal(p * 4.5 + vec2(2.3, 8.7));
    float nMicro = ktVal(p * 18.0 + vec2(5.1, 1.9));
    float grit = ktHash(floor(p * 85.0));

    // Linear PBR fine-grained dark HK weathered asphalt (#44484c), gently brightening into concrete apron strictly inside x > -256
    float isPortal = smoothstep((-258.5), (-255.0), p.x);
    vec3 asphaltCol = vec3(0.055, 0.059, 0.064) * (0.88 + 0.20 * nBroad + 0.10 * (nMed - 0.5) + 0.12 * (nFine - 0.5) * midK);
    vec3 portalCol = vec3(0.115, 0.113, 0.106) * (0.90 + 0.16 * nBroad);
    vec3 baseCol = mix(asphaltCol, portalCol, isPortal);

    // Subtle organic weathered tar-sealant cracks & fine mineral aggregate speckle (zero boxy blocks!)
    float crack = abs(ktVal(p * vec2(0.72, 1.08) + ktVal(p * 2.4) * 0.34) - 0.5);
    baseCol *= 1.0 - 0.18 * (1.0 - smoothstep(0.0, 0.007 + fw * 0.32, crack)) * nearK * step(0.58, ktVal(p * 0.32 + vec2(9.1, 3.4)));
    baseCol *= 1.0 + nearK * ((nMicro - 0.5) * 0.16 + (grit - 0.5) * 0.24);

    // Crisp recessed linear cast-iron drainage trench grates across portal threshold (x=-255.8) & NE curb (z=-37.0)!
    float dThresh = abs(p.x - (-255.8));
    float inDrainX = (1.0 - smoothstep(0.18, 0.22 + fw, dThresh)) * step((-34.0), p.y) * step(p.y, 20.0);
    float dCurb = abs(p.y - (-37.0));
    float inDrainZ = (1.0 - smoothstep(0.16, 0.20 + fw, dCurb)) * step((-328.0), p.x) * step(p.x, (-254.0));
    float grateBarsX = step(0.42, fract(p.y * 8.0));
    float grateBarsZ = step(0.42, fract(p.x * 8.0));
    baseCol = mix(baseCol, mix(vec3(0.022, 0.025, 0.029), vec3(0.15, 0.16, 0.18), grateBarsX), inDrainX);
    baseCol = mix(baseCol, mix(vec3(0.022, 0.025, 0.029), vec3(0.15, 0.16, 0.18), grateBarsZ), inDrainZ);

    float lum = dot(outgoingLight, vec3(0.333)) / max(dot(diffuseColor.rgb, vec3(0.333)), 0.01);
    outgoingLight = baseCol * lum;

    // Seamless outer edge feathering into basemap (ZERO hard-cut slab edges on map-close / map / viewer!)
    float fWest = smoothstep((-341.0), (-320.0), p.x);
    float fNorth = smoothstep((-45.0), (-36.5), p.y);
    float fSouth = 1.0 - smoothstep(10.0, 21.5, p.y);
    float distCenter = length((p - vec2(-296.0, -14.0)) / vec2(45.0, 35.0));
    float fRad = 1.0 - smoothstep(0.84, 1.02, distCenter);
    diffuseColor.a *= fWest * fNorth * fSouth * max(fRad, smoothstep((-276.0), (-260.0), p.x));
  `, {}, `
    float ktHash(vec2 p){vec3 a=fract(p.xyx*vec3(0.1031,0.103,0.0973));a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
    float ktVal(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.0-2.0*f);
      return mix(mix(ktHash(i),ktHash(i+vec2(1.0,0.0)),f.x),mix(ktHash(i+vec2(0.0,1.0)),ktHash(i+vec2(1.0,1.0)),f.x),f.y);}
  `);

  // Flush flat feathered forecourt road sheet with +Y upward normal (renderOrder=-2 so crisp road markings stay cleanly on top!)
  // Shape coords (x, -z) rotated -PI/2 around X map directly to world (x, 0, +z) with normal (0, +1, 0)!
  const fcShape = new T.Shape();
  fcShape.moveTo(-252.5, 45.0);
  fcShape.lineTo(-324.0, 45.0);
  fcShape.quadraticCurveTo(-342.0, 45.0, -342.0, 20.0);
  fcShape.quadraticCurveTo(-342.0, -22.0, -312.0, -22.0);
  fcShape.lineTo(-252.5, -22.0);
  fcShape.closePath();
  const fcGeo = new T.ShapeGeometry(fcShape, 18);
  fcGeo.rotateX(-Math.PI / 2);
  const forecourt = new T.Mesh(fcGeo, roadAsphaltMat);
  forecourt.position.set(0, 0.012, 0);
  forecourt.renderOrder = -2;
  forecourt.receiveShadow = true;
  roundabout.add(forecourt);

  // Brick/paver pedestrian sidewalk running cleanly beneath NW sign wall & western NW wing edge (31.jpg bottom-right!)
  // Western sidewalk feathers gently toward roundabout edge so no abrupt block juts out
  const entranceWalk = new T.Mesh(new T.BoxGeometry(34.0, 0.14, 4.4), brickWalkMat);
  entranceWalk.position.set(-296.0, 0.07, 1.2);
  const entranceWalkCurb = new T.Mesh(new T.BoxGeometry(34.0, 0.16, 0.24), stoneCurbMat);
  entranceWalkCurb.position.set(-296.0, 0.08, -1.05);
  // Narrow clean pedestrian sidewalk directly under the "啟德郵輪碼頭" sign wall (z=-10.8..+2.8, x=-255.6..-252.6)
  const signWalk = new T.Mesh(new T.BoxGeometry(3.2, 0.14, 14.2), brickWalkMat);
  signWalk.position.set(-254.2, 0.07, -3.6);
  roundabout.add(entranceWalk, entranceWalkCurb, signWalk);

  // Central curbed & planted traffic island right outside portal entrance (x=-257.2, z=-17.6 — clear of z=-22.0 Probe #1!)
  const medShape = new T.Shape();
  medShape.absarc(0, 0, 1.55, 0, Math.PI * 2, false);
  const medGeo = new T.ExtrudeGeometry(medShape, { depth: 0.28, bevelEnabled: false });
  medGeo.rotateX(Math.PI / 2);
  medGeo.scale(2.3, 1.0, 1.0);
  const medianCurb = new T.Mesh(medGeo, stoneCurbMat);
  medianCurb.position.set(-257.2, 0.28, -17.6);
  roundabout.add(medianCurb);

  // Dark-blue directional road sign "Cruise Terminal 郵輪碼頭" with white left-arrow (verbatim from 05.jpg & 03.jpg!)
  const dirTex = hk.canvas(512, 256, (c, w, h) => {
    c.fillStyle = "#164684";
    c.fillRect(0, 0, w, h);
    c.strokeStyle = "#ffffff";
    c.lineWidth = 10;
    c.strokeRect(10, 10, w - 20, h - 20);
    c.fillStyle = "#ffffff";
    c.beginPath();
    c.moveTo(42, 128); c.lineTo(84, 92); c.lineTo(84, 114); c.lineTo(122, 114);
    c.lineTo(122, 142); c.lineTo(84, 142); c.lineTo(84, 164); c.closePath();
    c.fill();
    c.textAlign = "left";
    c.font = "bold 44px Arial,sans-serif";
    c.fillText("Cruise Terminal", 138, 100);
    c.font = 'bold 58px "Noto Sans CJK TC",sans-serif';
    c.fillText("郵輪碼頭", 138, 178);
  });
  const dirMat = new T.MeshStandardMaterial({ map: dirTex, roughness: 0.38 });
  const dirSign = new T.Mesh(new T.BoxGeometry(0.16, 1.25, 2.55), [
    dirMat, dirMat, corniceSilverMat, corniceSilverMat, corniceSilverMat, corniceSilverMat,
  ]);
  dirSign.position.set(-255.8, 2.95, -17.6);
  const dirPost = new T.Mesh(new T.CylinderGeometry(0.075, 0.085, 2.5, 8), corniceSilverMat);
  dirPost.position.set(-255.8, 1.35, -17.6);
  roundabout.add(dirSign, dirPost);

  // ENLARGED Raised Circular Planted Shing Fung Road Roundabout Island (r=14.6m, x=-294, z=-22.5, exact 05.jpg foreground!)
  const soilMat = new T.MeshStandardMaterial({ color: 0x3b3328, roughness: 0.96 });
  const islandCurb = new T.Mesh(new T.CylinderGeometry(14.6, 14.9, 0.42, 32), stoneCurbMat);
  islandCurb.position.set(-294.0, 0.21, -22.5);
  const islandSoil = new T.Mesh(new T.CylinderGeometry(14.0, 14.0, 0.34, 32), soilMat);
  islandSoil.position.set(-294.0, 0.34, -22.5);
  const islandGrass = new T.Mesh(new T.CylinderGeometry(13.6, 13.8, 0.22, 32), lawnMat);
  islandGrass.position.set(-294.0, 0.46, -22.5);
  roundabout.add(islandCurb, islandSoil, islandGrass);

  // Clean crisp metric road markings: lane dividers, stop/give-way lines, zebra stripes & double yellow curbs!
  const roadWhiteMat = new T.MeshStandardMaterial({ color: 0xe6e4dc, roughness: 0.85 });
  const roadYellowMat = new T.MeshStandardMaterial({ color: 0xdca828, roughness: 0.82 });
  const dashList = [];
  // Clean single dashed approach centerline & lane dividers into drop-off lanes + loading bay
  for (let x = -278; x <= -255; x += 4.2) {
    dashList.push({ x, y: 0.026, z: -22.2, sx: 2.0, sy: 0.014, sz: 0.15 });
    dashList.push({ x, y: 0.026, z: -28.6, sx: 2.0, sy: 0.014, sz: 0.15 });
    dashList.push({ x, y: 0.026, z: 9.8, sx: 2.0, sy: 0.014, sz: 0.15 });
  }
  // Crisp white stop / give-way lines flanking the pedestrian zebra crossing
  dashList.push({ x: -264.6, y: 0.026, z: -24.8, sx: 0.32, sy: 0.014, sz: 12.6 });
  dashList.push({ x: -259.0, y: 0.026, z: -9.5, sx: 0.32, sy: 0.014, sz: 11.4 });
  // Crisp clean zebra crossing stripes at entrance threshold (03.jpg foreground!)
  for (let z = -31.5; z <= -3.0; z += 1.4) {
    if (z > -19.2 && z < -15.8) continue;
    dashList.push({ x: -261.8, y: 0.026, z, sx: 3.0, sy: 0.014, sz: 0.54 });
  }
  // Crisp circular roundabout yield ring (radius 18.2m around r=14.6m island)
  for (let i = 0; i < 32; i++) {
    const a = (i / 32) * Math.PI * 2;
    dashList.push({
      x: -294.0 + Math.cos(a) * 18.2, y: 0.026, z: -22.5 + Math.sin(a) * 18.2,
      ry: -a, sx: 0.15, sy: 0.014, sz: 1.85,
    });
  }
  addInst(roundabout, new T.BoxGeometry(1, 1, 1), roadWhiteMat, dashList, false);
  // Crisp double yellow no-stopping curb lines along sidewalk & NE portal flank
  for (const dz of [-1.4, -1.72]) {
    const yl = new T.Mesh(new T.BoxGeometry(34.0, 0.014, 0.12), roadYellowMat);
    yl.position.set(-296.0, 0.026, dz);
    roundabout.add(yl);
  }
  for (const dz of [-35.6, -35.92]) {
    const ylN = new T.Mesh(new T.BoxGeometry(66.0, 0.014, 0.12), roadYellowMat);
    ylN.position.set(-286.0, 0.026, dz);
    roundabout.add(ylN);
  }

  // Roadside furniture via HK_PROPS.roadside (railing, hydrant, bin, grates, tactile)
  r.rail([[-314, -0.8], [-282, -0.8]], { y: 0.16 });
  r.tactile(-261.8, -1.0, { y: 0.16, count: 6, turn: 0 });
  r.grate(-259.5, -3.5, { y: 0.02, turn: 0 });
  r.cover(-254.2, -1.2, { y: 0.16, size: 0.68 });
  r.hydrant(-254.2, 2.2, { y: 0.16, color: "red" });
  r.bin(-282.5, 1.2, -Math.PI * 0.5, { y: 0.16, color: 0x267242 });
  r.finish("shing_fung_roadside");

  // GRACEFUL CURVED GOOSENECK SILVER STREETLAMPS (exact match to 03.jpg & 05.jpg — replaces blocky right-angle poles!)
  const lampCurve = new T.CatmullRomCurve3([
    new T.Vector3(0, 0, 0),
    new T.Vector3(0, 4.8, 0),
    new T.Vector3(0, 7.6, 0.25),
    new T.Vector3(0, 9.2, 1.05),
    new T.Vector3(0, 9.75, 2.15),
  ]);
  const gooseneckGeo = new T.TubeGeometry(lampCurve, 18, 0.09, 8, false);
  const lampHeadGeo = new T.BoxGeometry(0.32, 0.14, 0.68);
  const lampLensGeo = new T.BoxGeometry(0.24, 0.08, 0.52);

  const nightStreetBulbMat = new T.MeshBasicMaterial({ color: 0xffe094, toneMapped: false });
  const lampSpecs = [
    [-265.0, -35.5, 0.25],
    [-265.0, -1.5, Math.PI - 0.15],
    [-280.0, -40.5, 0.35],
    [-308.0, -38.5, 0.85],
    [-316.0, -16.0, 1.65],
    [-292.0, -1.0, Math.PI],
  ];
  for (const [lx, lz, head] of lampSpecs) {
    const baseY = (lz > -2.5 && lx < -278) ? 0.16 : 0.0;
    const grp = new T.Group();
    grp.position.set(lx, baseY, lz);
    grp.rotation.y = head;
    const pole = new T.Mesh(gooseneckGeo, corniceSilverMat);
    const headMesh = new T.Mesh(lampHeadGeo, corniceSilverMat);
    headMesh.position.set(0, 9.76, 2.28);
    headMesh.rotation.x = 0.12;
    const lens = new T.Mesh(lampLensGeo, warmLampMat);
    lens.position.set(0, 9.68, 2.28);
    lens.rotation.x = 0.12;
    grp.add(pole, headMesh, lens);
    roundabout.add(grp);
    // Warm glowing night lamp halo at the luminaire head (05.jpg & 07.jpg!)
    const bx = lx + Math.sin(head) * 2.28;
    const bz = lz + Math.cos(head) * 2.28;
    const nBulb = new T.Mesh(new T.SphereGeometry(0.42, 8, 6), nightStreetBulbMat);
    nBulb.position.set(bx, baseY + 9.62, bz);
    nightGroup.add(nBulb);
  }

  // =========================================================================
  // 5. LUSH GROUND-LEVEL BROADLEAF PLANTING VIA HK_PROPS.garden (05.jpg foreground!)
  //    Uses rounded broadleaf "box" cards (ZERO spiky dead grass!) — all below y=16m (terrain 0/0!).
  // =========================================================================
  const gGround = window.HK_PROPS.garden({ group: landscaping, seed: "kaitak-cruise-ground" });
  const rngG = hk.rng(201311);

  function groundShrubMound(x, y, z, rx, rz, h, tintRGB, seed) {
    const rN = gGround.near("gm-" + seed);
    const nCards = Math.min(24, Math.max(10, Math.round(rx * rz * 4.0)));
    for (let i = 0; i < nCards; i++) {
      const a = rN() * Math.PI * 2, d = Math.sqrt(rN());
      const px = Math.cos(a) * rx * d, pz = Math.sin(a) * rz * d;
      const py = h * Math.sqrt(Math.max(0.08, 1 - d * d * 0.82));
      const nrm = new T.Vector3(px / Math.max(0.3, rx), 0.72 + 0.5 * (1 - d), pz / Math.max(0.3, rz)).normalize();
      const jit = new T.Vector3(rN() - 0.5, rN() - 0.5, rN() - 0.5);
      const face = nrm.clone().addScaledVector(jit, 0.8).normalize();
      const up = new T.Vector3(rN() - 0.5, 1.0, rN() - 0.5).cross(face).normalize();
      const k = (0.76 + 0.34 * (1 - d * 0.45)) * (0.88 + rN() * 0.24);
      gGround.card(
        new T.Vector3(x + px, y + py, z + pz), face, up,
        0.72 + rN() * 0.38, 0.72 + rN() * 0.38, "box", nrm,
        [tintRGB[0] * k, tintRGB[1] * k, tintRGB[2] * k], rN
      );
    }
  }

  // Dense lush green & warm bronze-red croton shrub rings filling the enlarged 14.6m roundabout (05.jpg!)
  for (let ring = 0; ring < 3; ring++) {
    const rad = 3.6 + ring * 4.2;
    const count = 8 + ring * 8;
    for (let i = 0; i < count; i++) {
      const a = (i / count) * Math.PI * 2 + ring * 0.35;
      const px = -294.0 + Math.cos(a) * rad + (rngG() - 0.5) * 0.8;
      const pz = -22.5 + Math.sin(a) * rad + (rngG() - 0.5) * 0.8;
      const isBronze = (ring === 2 && i % 3 === 0) || (ring === 1 && i % 4 === 0);
      const tint = isBronze ? [1.22, 0.56, 0.34] : [0.92, 1.12, 0.82];
      groundShrubMound(px, 0.50, pz, 2.2, 2.2, 1.05 + rngG() * 0.35, tint, ring * 100 + i);
    }
  }
  gGround.broadleaf(-294.0, 0.55, -22.5, 4.6, { kind: "shrub", spread: 5.4, base: 0.16, seed: 1, stems: 3 });
  gGround.broadleaf(-289.5, 0.55, -25.0, 4.2, { kind: "olive", spread: 3.8, base: 0.22, seed: 2 });
  gGround.broadleaf(-298.5, 0.55, -20.0, 4.0, { kind: "olive", spread: 3.6, base: 0.22, seed: 3 });

  // Lush compact green & variegated shrubs on central entrance median island (03.jpg & 05.jpg!)
  groundShrubMound(-257.2, 0.28, -17.6, 2.8, 1.25, 0.82, [0.92, 1.12, 0.84], 301);
  groundShrubMound(-258.4, 0.28, -17.6, 1.2, 1.0, 0.72, [1.22, 0.54, 0.36], 302);
  gGround.clump(-256.2, 0.28, -17.6, "white", 0.76, { count: 3, wide: 1.2, seed: 303 });

  // Lush rooftop planter row strictly along western enclosed NW wing terrace (y=10.0m, x=-460..-298, z=16.8!)
  for (let x = -460; x <= -298; x += 16.0) {
    gGround.broadleaf(x, 10.0, 16.8, 3.8 + rngG() * 1.1, {
      kind: (Math.abs(x) % 32 < 16) ? "airy" : "olive",
      spread: 2.8 + rngG() * 0.7,
      base: 0.28,
      seed: Math.round(Math.abs(x)),
    });
    groundShrubMound(x, 10.0, 16.8, 3.0, 1.5, 0.80, [0.90, 1.08, 0.82], 500 + Math.round(Math.abs(x)));
  }
  gGround.plant("entrance_and_nw");
};
