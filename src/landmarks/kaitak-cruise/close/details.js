// Close-up & viewer details for Kai Tak Cruise Terminal (kaitak-cruise).
// Loaded on demand for mapExterior and viewer only — never loaded for distant "map".
// Mounts all five Blender 5.2.6 LTS sculpted geometries with identical visible instance counts in both close tiers:
//   ktctSeProwArch x 1, ktctNwProwLoop x 1, ktctRadarTower x 1, ktctFacadeRibBay x 84, ktctBoardingGangway x 6.
window.buildKaitakCruiseCloseDetails = function(ctx) {
  const { T, root, hk, groups, mats, consts, nightGroup, dayGlassMats } = ctx;
  const { podium, shell, roof, gangways, apron, landscaping, roundabout } = groups;
  const {
    silverShellMat, silverPanelMat, darkPodiumMat, darkTrimMat, corniceSilverMat,
    orangeAccentMat, curtainMat, concourseGlassMat, skylightMat, pergolaGlassMat,
    balustradeGlassMat, concreteMat, parkPaveMat, lawnMat, waterPoolMat, radomeMat,
  } = mats;
  const { Z_NE, Z_SW, Z_MID, HALF_W, Y_L1, Y_L2, Y_ROOF, BAY_W, BAY_START, BAY_COUNT, ATRIUM_XS, PBB_XS } = consts;

  const dummy = new T.Object3D();
  function addInst(parent, geo, mat, list, shadow = true) {
    if (!list.length) return null;
    const im = new T.InstancedMesh(geo, mat, list.length);
    for (let i = 0; i < list.length; i++) {
      const it = list[i];
      dummy.position.set(it.x, it.y, it.z);
      dummy.rotation.set(it.rx || 0, it.ry || 0, it.rz || 0);
      dummy.scale.set(it.sx ?? 1, it.sy ?? 1, it.sz ?? 1);
      dummy.updateMatrix();
      im.setMatrixAt(i, dummy.matrix);
    }
    im.instanceMatrix.needsUpdate = true;
    im.castShadow = shadow;
    im.receiveShadow = shadow;
    parent.add(im);
    return im;
  }

  // Close-only specialty finishes
  const gangwayMat = new T.MeshStandardMaterial({
    color: 0x58626b,
    roughness: 0.44,
    metalness: 0.42,
  });
  hk.satin(gangwayMat, 0.22);

  const timberMat = new T.MeshStandardMaterial({
    color: 0x9c673b,
    roughness: 0.64,
    metalness: 0.04,
  });

  const steelPostMat = new T.MeshStandardMaterial({
    color: 0x3b434a,
    roughness: 0.42,
    metalness: 0.48,
  });

  const bollardYellowMat = new T.MeshStandardMaterial({
    color: 0xd9a82b,
    roughness: 0.46,
    metalness: 0.24,
  });

  const rubberMat = new T.MeshStandardMaterial({
    color: 0x1e2226,
    roughness: 0.86,
    metalness: 0.05,
  });

  const stoneCurbMat = new T.MeshStandardMaterial({
    color: 0xc8c7c0,
    roughness: 0.72,
    metalness: 0.04,
  });

  const trunkMat = new T.MeshStandardMaterial({
    color: 0x5c4734,
    roughness: 0.88,
  });

  const foliageA = new T.MeshStandardMaterial({
    color: 0x3a6e32,
    vertexColors: true,
    roughness: 0.84,
    side: T.DoubleSide,
  });
  const foliageB = new T.MeshStandardMaterial({
    color: 0x50843c,
    vertexColors: true,
    roughness: 0.82,
    side: T.DoubleSide,
  });
  const shrubBurgundy = new T.MeshStandardMaterial({
    color: 0x5c2d3a,
    vertexColors: true,
    roughness: 0.86,
    side: T.DoubleSide,
  });

  // =========================================================================
  // 1. BLENDER ASSET #1: ktctSeProwArch (x 1) — Soaring SE Lei Yue Mun Prow Arch
  // =========================================================================
  const seProwMesh = new T.Mesh(window.ktctSeProwArch(T), silverShellMat);
  seProwMesh.position.set(282.0, Y_L2, Z_MID);
  seProwMesh.castShadow = seProwMesh.receiveShadow = true;
  shell.add(seProwMesh);

  // =========================================================================
  // 2. BLENDER ASSET #2: ktctNwProwLoop (x 1) — Sweeping NW Rounded Terminal Loop
  // =========================================================================
  const nwLoopMesh = new T.Mesh(window.ktctNwProwLoop(T), silverShellMat);
  nwLoopMesh.position.set(-192.0, Y_L2, Z_MID);
  nwLoopMesh.castShadow = nwLoopMesh.receiveShadow = true;
  shell.add(nwLoopMesh);

  // =========================================================================
  // 3. BLENDER ASSET #3: ktctRadarTower (x 1) — Marine Dept VTS Egg Radar Tower
  // =========================================================================
  const radarMesh = new T.Mesh(window.ktctRadarTower(T), radomeMat);
  radarMesh.position.set(327.0, Y_ROOF, 18.5);
  radarMesh.castShadow = radarMesh.receiveShadow = true;
  shell.add(radarMesh);

  // =========================================================================
  // 4. BLENDER ASSET #4: ktctFacadeRibBay (x 84) — Curved Silver Triangular-Cutout Promenade Arcade
  //    42 continuous bays along SW harbour flank + 42 bays along NE Kwun Tong flank (x=-192..+282.6)!
  // =========================================================================
  const ribBayGeo = window.ktctFacadeRibBay(T);
  const ribBayList = [];
  for (let i = 0; i < BAY_COUNT; i++) {
    const cx = BAY_START + (i + 0.5) * BAY_W;
    ribBayList.push({ x: cx, y: Y_L2, z: Z_SW, ry: 0 });
    ribBayList.push({ x: cx, y: Y_L2, z: Z_NE, ry: Math.PI });
  }
  addInst(shell, ribBayGeo, silverShellMat, ribBayList, true);

  // =========================================================================
  // 5. BLENDER ASSET #5: ktctBoardingGangway (x 6) — Articulated Rail-Mounted Cruise PBB Gantries
  //    3 on Berth 1 (NW) + 3 on Berth 2 (SE), aligned to LandsD Z18 orthophoto & ref_04!
  // =========================================================================
  const pbbGeo = window.ktctBoardingGangway(T);
  const pbbList = PBB_XS.map(x => ({ x, y: 0.0, z: Z_SW }));
  addInst(gangways, pbbGeo, gangwayMat, pbbList, true);

  // =========================================================================
  // 6. LEVEL 2 OPEN-AIR PROMENADE BALUSTRADES, CEILING BAFFLES & CONCOURSE MULLIONS (ref_09!)
  // =========================================================================
  // Continuous stainless-steel & clear-glass safety balustrades inside both curved promenades
  const baffleCeilingMat = new T.MeshStandardMaterial({ color: 0x767f87, roughness: 0.56, metalness: 0.24 });
  for (const sgn of [-1, 1]) {
    const zBal = sgn > 0 ? Z_SW - 2.3 : Z_NE + 2.3;
    const balGlass = new T.Mesh(new T.BoxGeometry(476.0, 1.25, 0.08), balustradeGlassMat);
    balGlass.position.set(45.3, Y_L2 + 0.95, zBal);
    const balRail = new T.Mesh(new T.BoxGeometry(476.0, 0.12, 0.14), corniceSilverMat);
    balRail.position.set(45.3, Y_L2 + 1.60, zBal);
    podium.add(balGlass, balRail);

    // Medium-grey slatted ceiling acoustic baffles overhead along Level 2 promenade (ref_09_level2_2016.jpg!)
    const zBaf = sgn > 0 ? Z_SW - 6.8 : Z_NE + 6.8;
    const baffle = new T.Mesh(new T.BoxGeometry(476.0, 0.25, 4.4), baffleCeilingMat);
    baffle.position.set(45.3, Y_ROOF - 0.85, zBaf);
    podium.add(baffle);
  }

  // Promenade balustrade stanchion posts & waiting benches along L2 deck (ref_09!)
  const postList = [];
  const promBenchList = [];
  for (let x = -188; x <= 278; x += 4.5) {
    postList.push({ x, y: Y_L2 + 0.95, z: Z_SW - 2.3, sx: 0.09, sy: 1.35, sz: 0.10 });
    postList.push({ x, y: Y_L2 + 0.95, z: Z_NE + 2.3, sx: 0.09, sy: 1.35, sz: 0.10 });
  }
  for (let x = -160; x <= 260; x += 28.0) {
    promBenchList.push({ x, y: Y_L2 + 0.62, z: Z_SW - 9.2, sx: 3.4, sy: 0.52, sz: 0.65 });
    promBenchList.push({ x, y: Y_L2 + 0.62, z: Z_NE + 9.2, sx: 3.4, sy: 0.52, sz: 0.65 });
  }
  addInst(podium, new T.BoxGeometry(1, 1, 1), corniceSilverMat, postList, false);
  addInst(podium, new T.BoxGeometry(1, 1, 1), timberMat, promBenchList, false);

  // Subtle interior waiting hall floor & structural transverse ribs behind L2 glass so close views have real depth!
  const hallRibList = [];
  for (let x = -210; x <= 298; x += 22.6) {
    hallRibList.push({ x, y: Y_ROOF - 1.1, z: Z_MID, sx: 0.9, sy: 1.1, sz: 46.5 });
  }
  addInst(podium, new T.BoxGeometry(1, 1, 1), corniceSilverMat, hallRibList, false);

  // =========================================================================
  // 7. KAI TAK CRUISE TERMINAL PARK: SWEEPING LENTICULAR SHADED PERGOLAS,
  //    SKYLIGHT LANTERNS, WATER GARDEN BRIDGE, AMPHITHEATRE STEPS, FLAGPOLES & BENCHES!
  //    Verified 1:1 from ref_11_park_aerial_2020.jpg, ref_13, ref_14, ref_15, ref_26!
  // =========================================================================
  const pergolaColList = [];
  const pergolaBeamList = [];
  const pergolaGlassList = [];
  const parkBenchList = [];
  const curbList = [];

  // Helper to build a gracefully arcing Foster steel-and-glass shaded pergola walkway (ref_14_park_walkway.jpg!)
  function addCurvedPergola(xStart, xEnd, zBase, zArchAmp, width = 3.8, segs = 14) {
    const pts = [];
    for (let i = 0; i <= segs; i++) {
      const t = i / segs;
      const x = xStart + (xEnd - xStart) * t;
      const z = zBase + zArchAmp * Math.sin(t * Math.PI);
      pts.push([x, z]);
    }
    for (let i = 0; i < segs; i++) {
      const [x0, z0] = pts[i], [x1, z1] = pts[i + 1];
      const mx = (x0 + x1) * 0.5, mz = (z0 + z1) * 0.5;
      const len = Math.hypot(x1 - x0, z1 - z0);
      const ang = -Math.atan2(z1 - z0, x1 - x0);
      // Tinted cantilevered glass canopy roof (y = Y_ROOF + 3.45m)
      pergolaGlassList.push({ x: mx, y: Y_ROOF + 3.45, z: mz, ry: ang, sx: len + 0.15, sy: 0.10, sz: width });
      // Dark steel longitudinal roof fascia beams
      pergolaBeamList.push({ x: mx, y: Y_ROOF + 3.30, z: mz, ry: ang, sx: len + 0.12, sy: 0.24, sz: 0.36 });
      // Cylindrical steel columns spaced along spine + warm timber benches underneath (ref_14!)
      if (i % 2 === 0) {
        pergolaColList.push({ x: x0, y: Y_ROOF + 1.65, z: z0, sx: 0.28, sy: 3.30, sz: 0.28 });
        // Transverse cantilevered steel cross-arm supporting glass roof
        pergolaBeamList.push({ x: x0, y: Y_ROOF + 3.32, z: z0, ry: ang, sx: 0.22, sy: 0.22, sz: width * 0.96 });
      }
      if (i % 3 === 1) {
        parkBenchList.push({ x: mx, y: Y_ROOF + 0.48, z: mz, ry: ang, sx: 2.6, sy: 0.48, sz: 0.62 });
      }
    }
    pergolaColList.push({ x: pts[segs][0], y: Y_ROOF + 1.65, z: pts[segs][1], sx: 0.28, sy: 3.30, sz: 0.28 });
  }

  // Build sweeping lenticular eye-shaped shaded pergolas in all 3 Park Courts (LandsD Z18 + ref_11!)
  const courtSpans = [
    [-147, -40],   // Court A: Botanical & Water Garden
    [-2, 105],     // Court B: Central Event Lawn & Amphitheatre
    [143, 250],    // Court C: Park Plaza & Rain Plaza
  ];
  for (const [x0, x1] of courtSpans) {
    // SW inner sweeping eye-curve pergola
    addCurvedPergola(x0, x1, Z_MID + 6.5, +12.5, 3.8, 14);
    // NE inner sweeping eye-curve pergola
    addCurvedPergola(x0, x1, Z_MID - 6.5, -11.5, 3.8, 14);
    // Outer NE arched promenade pergola along Kwun Tong side (clearly visible in landsd_strip_mid.png!)
    addCurvedPergola(x0 + 18, x1 - 18, Z_MID - 18.0, -9.0, 3.4, 10);
  }

  // Timber park benches also placed under all 4 Atrium skylight canopies (ref_13_park_skylight.jpg!)
  for (const ax of ATRIUM_XS) {
    for (const dx of [-8.0, 0.0, 8.0]) {
      parkBenchList.push({ x: ax + dx, y: Y_ROOF + 0.48, z: Z_MID - 12.2, sx: 2.8, sy: 0.50, sz: 0.68 });
      parkBenchList.push({ x: ax + dx, y: Y_ROOF + 0.48, z: Z_MID + 12.2, sx: 2.8, sy: 0.50, sz: 0.68 });
    }
  }

  addInst(roof, new T.CylinderGeometry(0.5, 0.5, 1, 10), steelPostMat, pergolaColList, true);
  addInst(roof, new T.BoxGeometry(1, 1, 1), steelPostMat, pergolaBeamList, true);
  addInst(roof, new T.BoxGeometry(1, 1, 1), pergolaGlassMat, pergolaGlassList, false);
  addInst(roof, new T.BoxGeometry(1, 1, 1), timberMat, parkBenchList, true);

  // 6 Rectangular Pitched Glass Skylight Lanterns (2 per court, ref_11_park_aerial_2020.jpg!)
  const lanternXs = [-121.0, -66.0, 32.0, 72.0, 168.0, 224.0];
  const lanternFrameList = [];
  const lanternGlassList = [];
  for (const lx of lanternXs) {
    // Low raised granite skylight curb + dark-steel mullioned glazed skylight dome
    lanternFrameList.push({ x: lx, y: Y_ROOF + 0.65, z: Z_MID, sx: 14.5, sy: 1.30, sz: 10.6 });
    lanternGlassList.push({ x: lx, y: Y_ROOF + 1.48, z: Z_MID, sx: 13.8, sy: 0.42, sz: 9.8 });
  }
  addInst(roof, new T.BoxGeometry(1, 1, 1), darkTrimMat, lanternFrameList, true);
  addInst(roof, new T.BoxGeometry(1, 1, 1), skylightMat, lanternGlassList, false);

  // Water Garden (Court A): iconic diagonal granite pedestrian bridge & pool curbing (ref_11!)
  const wgBridge = new T.Mesh(new T.BoxGeometry(41.0, 0.28, 3.2), stoneCurbMat);
  wgBridge.position.set(-93.5, Y_ROOF + 0.26, Z_MID);
  wgBridge.rotation.y = 0.38;
  roof.add(wgBridge);
  // Stepping pier square in center of Water Garden (visible in ref_11!)
  const wgPier = new T.Mesh(new T.BoxGeometry(5.5, 0.30, 5.5), stoneCurbMat);
  wgPier.position.set(-93.5, Y_ROOF + 0.26, Z_MID);
  roof.add(wgPier);
  // Water Garden perimeter stone edge curbs
  for (const dz of [-9.0, 9.0]) {
    curbList.push({ x: -93.5, y: Y_ROOF + 0.25, z: Z_MID + dz, sx: 45.0, sy: 0.45, sz: 0.55 });
  }

  // Central Event Lawn (Court B): Curved Terraced Green-and-Granite Amphitheatre Steps (ref_15_park_amphitheatre.jpg!)
  for (let tier = 0; tier < 4; tier++) {
    const stepH = 0.42;
    const zPos = Z_MID + 12.2 + tier * 1.45;
    const len = 56.0 - tier * 5.0;
    // White granite step riser edge + stepped lawn terrace behind it
    const stepGrass = new T.Mesh(new T.BoxGeometry(len, stepH * (4 - tier), 1.35), lawnMat);
    stepGrass.position.set(51.5, Y_ROOF + stepH * (4 - tier) * 0.5, zPos);
    landscaping.add(stepGrass);
    curbList.push({ x: 51.5, y: Y_ROOF + stepH * (4 - tier) - 0.12, z: zPos + 0.68, sx: len + 0.3, sy: 0.28, sz: 0.26 });
  }
  addInst(roof, new T.BoxGeometry(1, 1, 1), stoneCurbMat, curbList, false);

  // Flagpole Plaza (x=+294): semicircular paved podium & 3 tall stainless flagpoles (ref_11!)
  const flagPoleList = [];
  for (const dz of [-5.2, 0.0, 5.2]) {
    flagPoleList.push({ x: 294.5, y: Y_ROOF + 5.8, z: Z_MID + dz, sx: 0.16, sy: 11.6, sz: 0.16 });
  }
  addInst(roof, new T.CylinderGeometry(0.35, 0.55, 1, 8), corniceSilverMat, flagPoleList, true);

  // SE Prow glazed panoramic viewing pavilion / upper lounge tucked neatly at SE deck (ref_02 & ref_05!)
  const sePavGlass = new T.Mesh(new T.BoxGeometry(16.0, 3.4, 24.0), concourseGlassMat);
  sePavGlass.position.set(300.0, Y_ROOF + 1.7, Z_MID);
  const sePavRoof = new T.Mesh(new T.BoxGeometry(17.2, 0.35, 25.2), corniceSilverMat);
  sePavRoof.position.set(300.0, Y_ROOF + 3.55, Z_MID);
  roof.add(sePavGlass, sePavRoof);

  // Rooftop lift / service kiosks (dark charcoal glazed boxes flanking Atrium decks, ref_11 & ref_24!)
  const kioskList = [
    { x: -232.0, y: Y_ROOF + 2.1, z: Z_MID + 14.0, sx: 9.0, sy: 4.2, sz: 6.5 },
    { x: -143.0, y: Y_ROOF + 2.0, z: Z_MID - 22.0, sx: 10.5, sy: 4.0, sz: 6.0 },
    { x: -45.0,  y: Y_ROOF + 2.0, z: Z_MID - 22.0, sx: 9.0,  sy: 4.0, sz: 5.5 },
    { x: 102.0,  y: Y_ROOF + 2.0, z: Z_MID - 22.0, sx: 9.5,  sy: 4.0, sz: 5.5 },
    { x: 244.0,  y: Y_ROOF + 2.0, z: Z_MID - 22.0, sx: 10.0, sy: 4.0, sz: 6.0 },
  ];
  addInst(roof, new T.BoxGeometry(1, 1, 1), darkPodiumMat, kioskList, true);

  // Slanted perimeter rooftop viewing balustrades along open viewing terraces (ref_26_apron_close1.jpg!)
  const viewBalGlass = [];
  const viewBalPost = [];
  for (const [x0, x1] of [[-244, -196], [-145, -42], [-2, 104], [142, 248], [286, 336]]) {
    const cx = (x0 + x1) * 0.5, len = x1 - x0;
    for (const sgn of [-1, 1]) {
      const zb = Z_MID + sgn * 23.2;
      viewBalGlass.push({ x: cx, y: Y_ROOF + 0.72, z: zb, rx: sgn * 0.22, sx: len, sy: 1.35, sz: 0.08 });
      for (let xp = x0; xp <= x1; xp += 4.0) {
        viewBalPost.push({ x: xp, y: Y_ROOF + 0.72, z: zb, rx: sgn * 0.22, sx: 0.10, sy: 1.40, sz: 0.12 });
      }
    }
  }
  addInst(roof, new T.BoxGeometry(1, 1, 1), balustradeGlassMat, viewBalGlass, false);
  addInst(roof, new T.BoxGeometry(1, 1, 1), corniceSilverMat, viewBalPost, false);

  // =========================================================================
  // 8. LUSH ROOFTOP & NW WING TROPICAL LANDSCAPING (hk.spray instanced trees & shrubs!)
  //    Verified against ref_11, ref_12, ref_15 & landsd_strip_nw.png!
  // =========================================================================
  const rng = hk.rng(20130612);
  const trunkList = [];
  const canopyAList = [];
  const canopyBList = [];
  const shrubList = [];

  function plantTree(x, y, z, scale = 1.0) {
    const h = (2.8 + rng() * 2.2) * scale;
    const r = (2.2 + rng() * 1.4) * scale;
    trunkList.push({ x, y: y + h * 0.42, z, sx: 0.24 * scale, sy: h * 0.85, sz: 0.24 * scale });
    const entry = { x, y: y + h * 0.92, z, ry: rng() * Math.PI * 2, sx: r, sy: r * 0.78, sz: r };
    if (rng() > 0.45) canopyAList.push(entry); else canopyBList.push(entry);
  }

  function plantShrub(x, y, z, scale = 1.0) {
    const r = (1.3 + rng() * 1.1) * scale;
    const entry = { x, y: y + r * 0.42, z, ry: rng() * Math.PI * 2, sx: r * 1.3, sy: r * 0.62, sz: r * 1.1 };
    if (rng() > 0.72) shrubList.push(entry); else canopyBList.push(entry);
  }

  // Plant rich organic groves along the 3 rooftop park courts' flanking garden beds (ref_11, ref_12, ref_15!)
  for (const [x0, x1] of courtSpans) {
    for (let x = x0 + 6; x <= x1 - 6; x += 6.5) {
      // NE garden berm
      plantTree(x + (rng() - 0.5) * 2.4, Y_ROOF + 0.55, Z_MID - 21.5 + (rng() - 0.5) * 3.5, 0.95);
      plantShrub(x + (rng() - 0.5) * 3.0, Y_ROOF + 0.55, Z_MID - 17.0 + (rng() - 0.5) * 2.2, 1.0);
      // SW garden berm (slightly lower near amphitheatre to preserve Victoria Harbour sightline!)
      const isAmph = (x > 22 && x < 80);
      if (!isAmph) {
        plantTree(x + (rng() - 0.5) * 2.4, Y_ROOF + 0.55, Z_MID + 20.5 + (rng() - 0.5) * 3.0, 0.85);
      }
      plantShrub(x + (rng() - 0.5) * 3.0, Y_ROOF + 0.55, Z_MID + 17.5 + (rng() - 0.5) * 2.0, 0.95);
    }
  }
  // North Terrace & SE Viewing Lawn border clusters (ref_11 foreground & background!)
  for (let x = -238; x <= -196; x += 8.0) {
    plantTree(x, Y_ROOF + 0.25, Z_MID - 17.5, 0.9);
    plantTree(x, Y_ROOF + 0.25, Z_MID + 17.5, 0.85);
  }
  for (const [tx, tz] of [[292, -17], [300, -18], [308, -16], [292, 16], [302, 17]]) {
    plantTree(tx, Y_ROOF + 0.25, Z_MID + tz, 0.9);
  }
  // Linear row of rooftop planter trees along the NW 224m service wing (landsd_strip_nw.png!)
  for (let x = -460; x <= -264; x += 12.0) {
    plantTree(x, 10.0, 8.4, 0.82);
  }

  const sprayGeo = hk.spray(2013, 28);
  addInst(landscaping, new T.CylinderGeometry(0.42, 0.58, 1, 6), trunkMat, trunkList, true);
  addInst(landscaping, sprayGeo, foliageA, canopyAList, true);
  addInst(landscaping, sprayGeo, foliageB, canopyBList, true);
  addInst(landscaping, sprayGeo, shrubBurgundy, shrubList, false);

  // =========================================================================
  // 9. NW SHING FUNG ROAD ENTRANCE, ROUNDABOUT, COVERED ESCALATOR & PERMANENT SIGNAGE!
  //    Verified 1:1 from ref_17_night_roundabout.jpg, ref_20_name_sign.jpg, ref_21, ref_22, landsd_strip_nw.png!
  // =========================================================================
  // Shing Fung Road forecourt & circular landscaped roundabout (landsd_strip_nw.png: center x=-288, z=-24!)
  const roadMat = new T.MeshStandardMaterial({ color: 0x4a4f54, roughness: 0.90 });
  const forecourt = new T.Mesh(new T.BoxGeometry(88.0, 0.16, 48.0), roadMat);
  forecourt.position.set(-296.0, -0.08, -22.0);
  roundabout.add(forecourt);

  // Raised circular planted roundabout island (ref_17 foreground!)
  const islandCurb = new T.Mesh(new T.CylinderGeometry(11.5, 11.8, 0.45, 24), stoneCurbMat);
  islandCurb.position.set(-289.0, 0.22, -23.5);
  const islandLawn = new T.Mesh(new T.CylinderGeometry(10.8, 10.8, 0.28, 24), lawnMat);
  islandLawn.position.set(-289.0, 0.48, -23.5);
  roundabout.add(islandCurb, islandLawn);
  // Lush roundabout shrubs matching ref_17 foreground
  const rbShrubs = [];
  for (let k = 0; k < 14; k++) {
    const a = (k / 14) * Math.PI * 2;
    rbShrubs.push({ x: -289.0 + Math.cos(a) * 7.2, y: 1.05, z: -23.5 + Math.sin(a) * 7.2, ry: a, sx: 2.2, sy: 1.0, sz: 2.2 });
  }
  addInst(roundabout, sprayGeo, foliageA, rbShrubs, false);

  // Satin pewter-grey aluminum entrance signage backing wall right beside NW vehicle portal (z=-10.8..+3.2, 100% clear of NW wing!)
  const signWallMat = new T.MeshStandardMaterial({ color: 0x7a848e, roughness: 0.42, metalness: 0.30 });
  hk.satin(signWallMat, 0.22);
  const signWall = new T.Mesh(new T.BoxGeometry(0.42, 5.6, 14.0), signWallMat);
  signWall.position.set(-252.62, 2.8, -3.8);
  podium.add(signWall);

  // Exterior slanted covered escalator & stair bridge positioned cleanly SW of the entrance sign (ref_22!)
  const escGrp = new T.Group();
  escGrp.position.set(-256.8, 6.2, 16.5);
  escGrp.rotation.y = Math.PI / 2;
  const escBody = new T.Mesh(new T.BoxGeometry(22.0, 1.4, 3.2), corniceSilverMat);
  escBody.rotation.z = -0.44;
  const escCanopy = new T.Mesh(new T.BoxGeometry(22.5, 0.22, 3.6), pergolaGlassMat);
  escCanopy.position.set(0, 3.2, 0);
  escCanopy.rotation.z = -0.44;
  const escSide = new T.Mesh(new T.BoxGeometry(21.8, 1.1, 3.0), balustradeGlassMat);
  escSide.position.set(0, 1.15, 0);
  escSide.rotation.z = -0.44;
  escGrp.add(escBody, escCanopy, escSide);
  podium.add(escGrp);

  // Drop-off interior concrete ceiling ribs & warm orange wayfinding signs visible inside NW portal (ref_08!)
  const ribInsideList = [];
  for (let z = -31; z <= -8; z += 5.5) {
    ribInsideList.push({ x: -232.0, y: 5.45, z, sx: 38.0, sy: 0.55, sz: 0.8 });
  }
  addInst(podium, new T.BoxGeometry(1, 1, 1), stoneCurbMat, ribInsideList, false);

  // PERMANENT REAL ENTRANCE SIGNAGE: "啟德郵輪碼頭 / Kai Tak Cruise Terminal" (ref_20, ref_21, ref_22!)
  // Mounted prominently & unobstructed on the satin pewter wall beside the Shing Fung Rd vehicle portal (x=-252.9, z=-0.8)!
  const signTex = hk.canvas(1024, 320, (c, w, h) => {
    c.clearRect(0, 0, w, h);
    c.shadowColor = "rgba(10,16,22,0.55)";
    c.shadowBlur = 8;
    c.shadowOffsetX = 4;
    c.shadowOffsetY = 5;
    // Bold deep navy-charcoal 3D channel letters "啟德郵輪碼頭" with crisp white-silver rim (ref_20!)
    c.font = 'bold 132px "Noto Sans CJK TC","PingFang TC","Microsoft JhengHei",sans-serif';
    c.textAlign = "center";
    c.textBaseline = "middle";
    c.fillStyle = "#182436";
    c.fillText("啟德郵輪碼頭", w * 0.5, h * 0.37);
    c.strokeStyle = "rgba(232,240,248,0.85)";
    c.lineWidth = 3;
    c.strokeText("啟德郵輪碼頭", w * 0.5, h * 0.37);
    // Bold terracotta-orange English lettering "Kai Tak Cruise Terminal" right below (ref_20 & ref_21!)
    c.font = 'bold 64px "Helvetica Neue",Arial,sans-serif';
    c.fillStyle = "#e05226";
    c.fillText("Kai Tak Cruise Terminal", w * 0.55, h * 0.77);
  });
  const signMat = new T.MeshStandardMaterial({
    map: signTex,
    transparent: true,
    roughness: 0.30,
    metalness: 0.20,
    depthWrite: false,
  });
  const mainSign = new T.Mesh(new T.PlaneGeometry(12.6, 3.9), signMat);
  mainSign.position.set(-252.92, 3.45, -3.8);
  mainSign.rotation.y = -Math.PI / 2;
  podium.add(mainSign);

  // Subtle dark-blue road directional sign "Cruise Terminal 郵輪碼頭" at portal entry (ref_17 & ref_22!)
  const dirTex = hk.canvas(512, 256, (c, w, h) => {
    c.fillStyle = "#184785";
    c.fillRect(0, 0, w, h);
    c.strokeStyle = "#ffffff";
    c.lineWidth = 10;
    c.strokeRect(10, 10, w - 20, h - 20);
    c.fillStyle = "#ffffff";
    c.textAlign = "center";
    c.font = "bold 54px Arial,sans-serif";
    c.fillText("Cruise Terminal", w * 0.5, 92);
    c.font = 'bold 66px "Noto Sans CJK TC",sans-serif';
    c.fillText("郵輪碼頭", w * 0.5, 182);
  });
  const dirSign = new T.Mesh(new T.BoxGeometry(0.18, 1.35, 2.7), new T.MeshStandardMaterial({ map: dirTex, roughness: 0.4 }));
  dirSign.position.set(-254.0, 3.1, -18.5);
  podium.add(dirSign);
  const dirPost = new T.Mesh(new T.CylinderGeometry(0.08, 0.08, 2.6, 8), corniceSilverMat);
  dirPost.position.set(-254.0, 1.3, -18.5);
  podium.add(dirPost);

  // Official LCSD terracotta-orange rooftop park directory totems "啟德郵輪碼頭公園 Kai Tak Cruise Terminal Park" (ref_10 & ref_14!)
  const parkTotemTex = hk.canvas(256, 512, (c, w, h) => {
    c.fillStyle = "#d95628";
    c.fillRect(0, 0, w, h);
    c.fillStyle = "#3a4248";
    c.fillRect(20, 24, w - 40, h - 48);
    c.fillStyle = "#f2f4f6";
    c.textAlign = "center";
    c.font = 'bold 26px "Noto Sans CJK TC",sans-serif';
    c.fillText("啟德郵輪碼頭公園", w * 0.5, 86);
    c.font = "bold 16px Arial,sans-serif";
    c.fillText("Kai Tak Cruise Terminal Park", w * 0.5, 118);
    c.fillStyle = "#5c8c4a";
    c.fillRect(42, 148, w - 84, 290);
  });
  const parkTotemMat = new T.MeshStandardMaterial({ map: parkTotemTex, roughness: 0.44 });
  const totemPositions = [[-165, 14], [-21, 14], [124, 14], [267, 14]];
  for (const [tx, tz] of totemPositions) {
    const totem = new T.Mesh(new T.BoxGeometry(1.05, 2.35, 0.24), [
      orangeAccentMat, orangeAccentMat, orangeAccentMat, orangeAccentMat, parkTotemMat, parkTotemMat,
    ]);
    totem.position.set(tx, Y_ROOF + 1.18, Z_MID + tz);
    roof.add(totem);
  }

  // Waterside permanent fascia plaque "啟德郵輪碼頭 KAI TAK CRUISE TERMINAL" along SW Berth 2 apron wall
  const quaySignTex = hk.canvas(1024, 160, (c, w, h) => {
    c.fillStyle = "#263544";
    c.fillRect(0, 0, w, h);
    c.strokeStyle = "#9fb3c4";
    c.lineWidth = 4;
    c.strokeRect(6, 6, w - 12, h - 12);
    c.fillStyle = "#f0f4f8";
    c.textAlign = "center";
    c.textBaseline = "middle";
    c.font = 'bold 54px "Noto Sans CJK TC",Arial,sans-serif';
    c.fillText("啟德郵輪碼頭  KAI TAK CRUISE TERMINAL", w * 0.5, h * 0.52);
  });
  const quaySign = new T.Mesh(
    new T.PlaneGeometry(26.0, 3.6),
    new T.MeshStandardMaterial({ map: quaySignTex, roughness: 0.36, metalness: 0.2 })
  );
  quaySign.position.set(258.0, 8.75, Z_SW + 0.24);
  podium.add(quaySign);

  // =========================================================================
  // 10. QUAY APRON MARINE HARDWARE: MOORING BOLLARDS, RUBBER FENDERS, WHARF PILES & FLOODLIGHT MASTS!
  //     Verified against ref_02, ref_05, ref_16 & landsd_strip_se.png!
  // =========================================================================
  const bollardBaseList = [];
  const bollardPostList = [];
  const fenderList = [];
  const pileList = [];
  const lampPostList = [];

  for (let x = -485; x <= 345; x += 18.0) {
    // Double-bitt mooring bollards along quay coping edge (z=+59.5)
    bollardBaseList.push({ x, y: 0.14, z: 59.5, sx: 1.55, sy: 0.28, sz: 0.90 });
    bollardPostList.push({ x: x - 0.38, y: 0.58, z: 59.5, sx: 0.36, sy: 0.65, sz: 0.36 });
    bollardPostList.push({ x: x + 0.38, y: 0.58, z: 59.5, sx: 0.36, sy: 0.65, sz: 0.36 });
    // Heavy black marine rubber dock fenders & wharf support pier caps along z=+61.0 (ref_05 & ref_16!)
    fenderList.push({ x, y: -0.58, z: 61.1, sx: 2.2, sy: 1.05, sz: 0.65 });
    pileList.push({ x: x + 9.0, y: -0.62, z: 60.5, sx: 1.35, sy: 1.15, sz: 1.25 });
  }
  // Curved roundabout streetlamps + quay apron floodlight masts (ref_02, ref_17!)
  for (let x = -440; x <= 340; x += 55.0) {
    lampPostList.push({ x, y: 5.5, z: 34.4, sx: 0.24, sy: 11.0, sz: 0.24 });
  }
  for (const [lx, lz] of [[-266, -35], [-266, 2.5], [-282, -37], [-302, -35], [-302, -12]]) {
    lampPostList.push({ x: lx, y: 4.6, z: lz, sx: 0.20, sy: 9.2, sz: 0.20 });
  }
  addInst(apron, new T.BoxGeometry(1, 1, 1), darkTrimMat, bollardBaseList, false);
  addInst(apron, new T.CylinderGeometry(0.45, 0.52, 1, 8), bollardYellowMat, bollardPostList, true);
  addInst(apron, new T.BoxGeometry(1, 1, 1), rubberMat, fenderList, false);
  addInst(apron, new T.BoxGeometry(1, 1, 1), concreteMat, pileList, false);
  addInst(apron, new T.CylinderGeometry(0.35, 0.55, 1, 8), corniceSilverMat, lampPostList, true);

  // =========================================================================
  // 11. DRAMATIC DUSK / NIGHT ILLUMINATION (ref_19_dusk_2016.png, ref_01_aerial_2016.jpg, ref_21!)
  //     Blue-violet LED facade grazing strips, warm golden atrium lanterns, rooftop bollard stars,
  //     halo-backlit entrance sign & red VTS radar aviation warning beacon!
  // =========================================================================
  const blueLedMat = new T.MeshBasicMaterial({ color: 0x5688ff, toneMapped: false });
  const warmGlowMat = new T.MeshBasicMaterial({ color: 0xffd284, toneMapped: false });
  const redBeaconMat = new T.MeshBasicMaterial({ color: 0xff2b22, toneMapped: false });

  // Signature sapphire-blue LED architectural wash ribbons grazing BOTH flanks & prow underside (ref_19!)
  for (const sgn of [-1, 1]) {
    const strip = new T.Mesh(new T.BoxGeometry(530.0, 0.36, 0.36), blueLedMat);
    strip.position.set(50.0, Y_L2 + 0.35, sgn > 0 ? Z_SW - 0.5 : Z_NE + 0.5);
    nightGroup.add(strip);
  }
  // Sparkling warm-gold rooftop park bollard lamps tracing the sweeping lenticular curves (ref_01_aerial_2016.jpg!)
  const bollardLightList = [];
  for (const [x0, x1] of courtSpans) {
    for (let i = 0; i <= 10; i++) {
      const t = i / 10;
      const x = x0 + (x1 - x0) * t;
      const s = Math.sin(t * Math.PI);
      bollardLightList.push({ x, y: Y_ROOF + 0.95, z: Z_MID + 6.5 + 12.5 * s, sx: 0.42, sy: 0.85, sz: 0.42 });
      bollardLightList.push({ x, y: Y_ROOF + 0.95, z: Z_MID - 6.5 - 11.5 * s, sx: 0.42, sy: 0.85, sz: 0.42 });
    }
  }
  // Warm drop-off tunnel & apron uplights (ref_17 & ref_19)
  for (let x = -245; x <= 335; x += 28.0) {
    bollardLightList.push({ x, y: 5.1, z: Z_SW + 0.35, sx: 1.4, sy: 0.35, sz: 0.35 });
    bollardLightList.push({ x, y: 5.1, z: Z_NE - 0.35, sx: 1.4, sy: 0.35, sz: 0.35 });
  }
  addInst(nightGroup, new T.BoxGeometry(1, 1, 1), warmGlowMat, bollardLightList, false);

  // Halo-backlit entrance sign glow backing at night (ref_21_name_sign_night.jpg!)
  const signHalo = new T.Mesh(
    new T.PlaneGeometry(12.9, 4.1),
    new T.MeshBasicMaterial({ map: signTex, color: 0xfff3dc, transparent: true, opacity: 0.92, depthWrite: false, toneMapped: false })
  );
  signHalo.position.set(-252.98, 3.45, -3.8);
  signHalo.rotation.y = -Math.PI / 2;
  nightGroup.add(signHalo);

  // Iconic red aviation warning beacon glowing atop the VTS egg radome (ref_19_dusk_2016.png!)
  const beacon = new T.Mesh(new T.SphereGeometry(0.65, 10, 8), redBeaconMat);
  beacon.position.set(327.0, Y_ROOF + 25.1, 18.5);
  nightGroup.add(beacon);
};
