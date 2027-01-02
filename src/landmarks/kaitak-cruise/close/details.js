// Close-up & viewer master assembly for Kai Tak Cruise Terminal (kaitak-cruise).
// Loaded on demand for mapExterior and viewer only — never loaded for distant "map".
// Mounts all five Blender 5.2.6 LTS sculpted geometries with identical visible instance counts in both close tiers:
//   ktctSeProwArch x 1, ktctNwProwLoop x 1, ktctRadarTower x 1, ktctFacadeRibBay x 78 (39+39), ktctBoardingGangway x 5 (2 NW + 3 SE).
// Builds Level 2 Promenade (32.jpg), Waiting Hall B interior (17.jpg), Radar Tower deck hardware (08.jpg/37.jpg),
// SW piled marine quay & repositioned bollards (29.jpg), NE tower louvers & security wire fence (14.jpg).
// Delegates NW entrance/roundabout/drop-off hall to close/entrance.js and 2.3 ha rooftop park to close/park.js.
window.buildKaitakCruiseCloseDetails = function(ctx) {
  const { T, root, hk, detail, atlas, clad, onRooms, groups, mats, consts, nightGroup } = ctx;
  const { podium, shell, roof, gangways, apron } = groups;
  const {
    silverShellMat, corniceSilverMat, darkTrimMat, balustradeGlassMat,
    concreteMat, radomeMat, darkPodiumMat, swConcreteWallMat,
    seCurtainMat, parkPaveMat, promFloorMat, nwWallMat, l2InnerWallMat,
  } = mats;
  const { Z_NE, Z_SW, Z_MID, Y_L1, Y_L2, Y_ROOF, BAY_W, BAY_START, BAY_COUNT, PBB_XS } = consts;

  // Upgrade SE continuous deep blue-grey smoked reflective glass with HK_PROPS.rooms + HK_PROPS.cladding.glass (29.jpg & 37.jpg!)
  // Calibrated sleek smoked tone (L~24 matching 29.jpg swatch, ZERO FIX!), crisp sky reflection, silver mullions & warm night illumination!
  let rooms = null;
  if (seCurtainMat && window.HK_PROPS && typeof window.HK_PROPS.rooms === "function") {
    rooms = window.HK_PROPS.rooms({ hk, seed: "kaitak-cruise" });
    rooms(seCurtainMat, "hall", {
      lit: 0.56, cell: [4.4, 5.4], depth: 11.0, fill: 0.46,
      lamp: [1.0, 0.78, 0.44], power: 1.65, mirror: 0.06,
      wall: [0.22, 0.24, 0.26], floor: [0.11, 0.13, 0.15], glass: [0.09, 0.13, 0.17],
    });
    if (clad) {
      clad.glass(seCurtainMat, {
        sky: "#283742", town: "#090e12", up: "#121a20",
        mirror: 0.34, pane: [2.2, 5.4], joint: 16, line: "#687a87", tilt: 0.55, bow: 0.65,
      });
    }
    if (typeof onRooms === "function") onRooms(rooms);
  }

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

  // Physical crisp silver-grey curtain-wall vertical mullions across SE end L1 & L2 glass (29.jpg & 37.jpg!)
  const seMullionList = [];
  for (let x = 272; x <= 352; x += 4.4) {
    seMullionList.push({ x, y: 8.58, z: Z_SW + 0.12, sx: 0.09, sy: 5.32, sz: 0.10 });
    if (x >= 308) {
      seMullionList.push({ x, y: 15.04, z: Z_MID + 34.53, sx: 0.09, sy: 6.08, sz: 0.10 });
      seMullionList.push({ x, y: 15.04, z: Z_MID - 34.53, sx: 0.09, sy: 6.08, sz: 0.10 });
    }
    if (x >= 314) {
      seMullionList.push({ x, y: 8.58, z: Z_NE - 0.12, sx: 0.09, sy: 5.32, sz: 0.10 });
    }
  }
  for (let z = Z_NE + 2.2; z <= Z_SW - 2.2; z += 4.4) {
    seMullionList.push({ x: 354.22, y: 8.58,  z, sx: 0.10, sy: 5.32, sz: 0.09 });
    seMullionList.push({ x: 354.22, y: 15.04, z, sx: 0.10, sy: 6.08, sz: 0.09 });
  }
  addInst(podium, new T.BoxGeometry(1, 1, 1), corniceSilverMat, seMullionList, false);

  // Crisp clear glass perimeter balustrade riding atop the light-silver SE roof parapet (y=18.67..19.85, 29.jpg & 37.jpg!)
  const seParapetGlassSw = new T.Mesh(new T.BoxGeometry(44.5, 1.12, 0.06), balustradeGlassMat);
  seParapetGlassSw.position.set(331.8, 19.24, Z_MID + 34.48);
  const seParapetGlassSe = new T.Mesh(new T.BoxGeometry(0.06, 1.12, 68.9), balustradeGlassMat);
  seParapetGlassSe.position.set(354.15, 19.24, Z_MID);
  const seParapetGlassNe = new T.Mesh(new T.BoxGeometry(44.5, 1.12, 0.06), balustradeGlassMat);
  seParapetGlassNe.position.set(331.8, 19.24, Z_MID - 34.48);
  const seParapetRailSw = new T.Mesh(new T.BoxGeometry(44.6, 0.08, 0.11), corniceSilverMat);
  seParapetRailSw.position.set(331.8, 19.82, Z_MID + 34.48);
  const seParapetRailSe = new T.Mesh(new T.BoxGeometry(0.11, 0.08, 69.0), corniceSilverMat);
  seParapetRailSe.position.set(354.15, 19.82, Z_MID);
  const seParapetRailNe = new T.Mesh(new T.BoxGeometry(44.6, 0.08, 0.11), corniceSilverMat);
  seParapetRailNe.position.set(331.8, 19.82, Z_MID - 34.48);
  roof.add(seParapetGlassSw, seParapetGlassSe, seParapetGlassNe, seParapetRailSw, seParapetRailSe, seParapetRailNe);

  // Sleek light-grey architectural metallic finish for the 5 telescopic boarding bridges (02.jpg & 29.jpg!)
  const gangwayMat = new T.MeshStandardMaterial({
    color: 0xaab2b8,
    roughness: 0.38,
    metalness: 0.44,
  });
  hk.satin(gangwayMat, 0.24);

  const gangwayGlassMat = new T.MeshStandardMaterial({
    color: 0x3a4d5c,
    roughness: 0.16,
    metalness: 0.30,
  });

  const timberTex = hk.canvas(256, 128, (c, w, h) => {
    c.fillStyle = "#b47842";
    c.fillRect(0, 0, w, h);
    const r = hk.rng(2031);
    for (let y = 0; y < h; y += 16) {
      const d = Math.floor((r() - 0.5) * 18);
      c.fillStyle = `rgb(${178 + d},${116 + Math.floor(d * 0.7)},${62 + Math.floor(d * 0.5)})`;
      c.fillRect(0, y + 1, w, 13);
      c.fillStyle = "rgba(44,28,16,0.52)";
      c.fillRect(0, y + 14, w, 2);
    }
  });
  timberTex.wrapS = timberTex.wrapT = T.RepeatWrapping;
  const timberMat = new T.MeshStandardMaterial({
    color: 0xffffff,
    map: timberTex,
    roughness: 0.62,
    metalness: 0.04,
  });

  // Satin gunmetal-grey metallic paint for park pergolas, atrium frames & bench legs (06.jpg, 09.jpg, 10.jpg, 35.jpg!)
  const steelPostMat = new T.MeshStandardMaterial({
    color: 0x676f77,
    roughness: 0.36,
    metalness: 0.44,
  });
  hk.satin(steelPostMat, 0.28);

  const bollardYellowMat = new T.MeshStandardMaterial({
    color: 0xdeae2c,
    roughness: 0.46,
    metalness: 0.22,
  });

  const rubberMat = new T.MeshStandardMaterial({
    color: 0x202428,
    roughness: 0.88,
    metalness: 0.05,
  });
  hk.weathered(rubberMat, 0.8, 1.8);

  const stoneCurbMat = ctx.streetProps
    ? ctx.streetProps.granite()
    : new T.MeshStandardMaterial({ color: 0xbcbab2, roughness: 0.74, metalness: 0.04 });

  const helpers = { addInst, steelPostMat, stoneCurbMat, timberMat, bollardYellowMat, rubberMat };

  // =========================================================================
  // 1. ALL FIVE BLENDER 5.2.6 LTS SCULPTED ASSETS (86 VISIBLE INSTANCES!)
  // =========================================================================
  // #1: ktctSeProwArch (x 1) — Upward-Sweeping SE Lei Yue Mun Prow Arch (mounted flush at x=+268.25!)
  const seProwMesh = new T.Mesh(window.ktctSeProwArch(T), silverShellMat);
  seProwMesh.position.set(268.25, Y_L2, Z_MID);
  seProwMesh.castShadow = seProwMesh.receiveShadow = true;
  shell.add(seProwMesh);

  // #2: ktctNwProwLoop (x 1) — Low-Profile NW Rounded Terminal Loop (mounted flush at x=-190.0!)
  const nwLoopMesh = new T.Mesh(window.ktctNwProwLoop(T), silverShellMat);
  nwLoopMesh.position.set(-190.0, Y_L2, Z_MID);
  nwLoopMesh.castShadow = nwLoopMesh.receiveShadow = true;
  shell.add(nwLoopMesh);

  // #3: ktctRadarTower (x 1) — Marine Dept VTS Paneled Shaft & Forward-Tilted Elongated Egg Radome
  const radarMesh = new T.Mesh(window.ktctRadarTower(T), radomeMat);
  radarMesh.position.set(327.0, Y_ROOF, 18.5);
  radarMesh.castShadow = radarMesh.receiveShadow = true;
  shell.add(radarMesh);

  // Radar Tower Open Dark-Gunmetal Pipe Railing + Microwave Dish Antennas + Brackets (08.jpg & 37.jpg!)
  const radarHw = new T.Group();
  radarHw.position.set(327.0, Y_ROOF, 18.5);
  for (const ry of [16.18, 16.78]) {
    const ring = new T.Mesh(new T.TorusGeometry(4.20, 0.045, 6, 32), steelPostMat);
    ring.rotation.x = Math.PI / 2;
    ring.position.y = ry;
    radarHw.add(ring);
  }
  const radarPostList = [];
  for (let k = 0; k < 16; k++) {
    const a = (k / 16) * Math.PI * 2;
    radarPostList.push({ x: Math.cos(a) * 4.20, y: 16.25, z: Math.sin(a) * 4.20, sx: 0.07, sy: 1.15, sz: 0.07 });
  }
  addInst(radarHw, new T.CylinderGeometry(0.5, 0.5, 1, 6), steelPostMat, radarPostList, false);
  // 2 Parabolic White/Grey Microwave Antenna Dishes & Steel Sensor Masts on Gallery Deck (08.jpg!)
  for (const [dx, dz, rotY] of [[-2.95, 1.85, -2.35], [2.95, -1.65, 0.65]]) {
    const mast = new T.Mesh(new T.CylinderGeometry(0.08, 0.09, 1.75, 8), steelPostMat);
    mast.position.set(dx, 16.55, dz);
    const dish = new T.Mesh(new T.CylinderGeometry(0.68, 0.42, 0.24, 14), corniceSilverMat);
    dish.position.set(dx * 1.06, 17.05, dz * 1.06);
    dish.rotation.set(0, rotY, Math.PI / 2);
    const feed = new T.Mesh(new T.CylinderGeometry(0.05, 0.05, 0.45, 6), steelPostMat);
    feed.position.set(dx * 1.10, 17.05, dz * 1.10);
    feed.rotation.set(0, rotY, Math.PI / 2);
    radarHw.add(mast, dish, feed);
  }
  // Dark equipment cabinets tucked around upper radome neck (08.jpg!)
  for (const [ex, ez] of [[1.95, 2.35], [-2.25, -2.10]]) {
    const eq = new T.Mesh(new T.BoxGeometry(0.95, 1.15, 0.68), darkTrimMat);
    eq.position.set(ex, 16.30, ez);
    radarHw.add(eq);
  }
  shell.add(radarHw);

  // #4: ktctFacadeRibBay (x 78) — 39 SW + 39 NE Wide Bottom-Hugging Rounded-Triangle Bays (36.jpg & 29.jpg!)
  const ribBayGeo = window.ktctFacadeRibBay(T);
  const ribBayList = [];
  for (let i = 0; i < BAY_COUNT; i++) {
    const cx = BAY_START + (i + 0.5) * BAY_W;
    ribBayList.push({ x: cx, y: Y_L2, z: Z_SW, ry: 0 });
    ribBayList.push({ x: cx, y: Y_L2, z: Z_NE, ry: Math.PI });
  }
  addInst(shell, ribBayGeo, silverShellMat, ribBayList, true);

  // #5: ktctBoardingGangway (x 5: 2 NW + 3 SE) — Sleek Light-Grey Telescopic Glazed Boarding Bridges (02.jpg & 29.jpg!)
  const pbbGeo = window.ktctBoardingGangway(T);
  const pbbList = PBB_XS.map(x => ({ x, y: 0.0, z: Z_SW }));
  addInst(gangways, pbbGeo, gangwayMat, pbbList, true);

  // Continuous recessed dark-tinted glazed tunnel window bands + yellow bogie bumpers on all 5 PBBs!
  const pbbGlazeList = [];
  const pbbBumperList = [];
  for (const px of PBB_XS) {
    // Glazed side strips along the 4 folded telescopic corridors + seaward arm
    pbbGlazeList.push({ x: px, y: 11.08, z: Z_SW + 6.2, rz: -0.064, sx: 11.8, sy: 1.05, sz: 2.38 });
    pbbGlazeList.push({ x: px, y: 10.22, z: Z_SW + 10.6, rz: 0.056, sx: 11.8, sy: 1.02, sz: 2.28 });
    pbbGlazeList.push({ x: px, y: 9.96,  z: Z_SW + 14.8, rz: 0.024, sx: 11.8, sy: 1.02, sz: 2.32 });
    pbbGlazeList.push({ x: px + 3.1, y: 10.55, z: Z_SW + 19.2, rz: -0.095, sx: 5.6, sy: 1.00, sz: 2.24 });
    pbbGlazeList.push({ x: px, y: 11.00, z: Z_SW + 24.3, rx: -0.075, sx: 2.02, sy: 0.96, sz: 3.4 });
    for (const dx of [-8.28, 8.28]) {
      for (const rz of [3.2, 22.6]) {
        pbbBumperList.push({ x: px + dx, y: 0.56, z: Z_SW + rz, sx: 0.24, sy: 0.54, sz: 0.96 });
      }
    }
  }
  addInst(gangways, new T.BoxGeometry(1, 1, 1), gangwayGlassMat, pbbGlazeList, false);
  addInst(gangways, new T.BoxGeometry(1, 1, 1), bollardYellowMat, pbbBumperList, false);

  // =========================================================================
  // 2. LEVEL 2 OPEN-AIR PROMENADE (32.jpg!)
  //    Full-length stainless-framed clear glass seaward railing + recessed silver drainage gutter,
  //    dark charcoal flamed granite pavers + dark border strip, fine linear metallic strip ceiling
  //    with tiny crisp pin downlights, large smooth silver aluminum wall panels & 6-seat curved-leg benches!
  // =========================================================================
  const baffleTex = hk.canvas(512, 256, (c, w, h) => {
    // Fine dense parallel neutral metallic silver-grey linear ceiling louver strips (32.jpg top — zero blue tint!)
    c.fillStyle = "#1e2020";
    c.fillRect(0, 0, w, h);
    for (let y = 0; y < h; y += 6) {
      c.fillStyle = "#848584";
      c.fillRect(0, y, w, 2.2);
      c.fillStyle = "#525352";
      c.fillRect(0, y + 2.2, w, 1.0);
    }
    // Tiny crisp pin LED downlights recessed neatly between linear strips (NO big yellow pancakes!)
    c.fillStyle = "#fff4d8";
    for (const x of [64, 192, 320, 448]) {
      for (const y of [63, 189]) {
        c.beginPath(); c.arc(x, y, 2.8, 0, Math.PI * 2); c.fill();
      }
    }
  });
  baffleTex.wrapS = baffleTex.wrapT = T.RepeatWrapping;
  baffleTex.repeat.set(92, 1);

  const baffleEmissiveTex = hk.canvas(512, 256, (c, w, h) => {
    c.fillStyle = "#000000";
    c.fillRect(0, 0, w, h);
    c.fillStyle = "#fff2cc";
    for (const x of [64, 192, 320, 448]) {
      for (const y of [63, 189]) {
        c.beginPath(); c.arc(x, y, 3.2, 0, Math.PI * 2); c.fill();
      }
    }
  });
  baffleEmissiveTex.wrapS = baffleEmissiveTex.wrapT = T.RepeatWrapping;
  baffleEmissiveTex.repeat.set(92, 1);

  const baffleCeilingMat = new T.MeshStandardMaterial({
    color: 0xffffff,
    map: baffleTex,
    emissive: new T.Color(0xffe8b8),
    emissiveMap: baffleEmissiveTex,
    emissiveIntensity: 1.0,
    roughness: 0.44,
    metalness: 0.48,
  });

  const seatShellMat = new T.MeshStandardMaterial({ color: 0x3a302b, roughness: 0.38, metalness: 0.20 });
  const darkTileBorderMat = new T.MeshStandardMaterial({ color: 0x3b3936, roughness: 0.80, metalness: 0.05 });
  const stainlessMat = new T.MeshStandardMaterial({ color: 0xd8d5ce, roughness: 0.26, metalness: 0.62 });
  hk.satin(stainlessMat, 0.22);
  // Warm neutral precast concrete cross-beams & brushed paneled silver gutter deck (32.jpg — held pure neutral via HK_PROPS.weather!)
  const promBeamMat = new T.MeshStandardMaterial({ color: 0xa49e93, roughness: 0.82, metalness: 0.02 });
  const gutterTex = hk.canvas(512, 128, (c, w, h) => {
    c.fillStyle = "#b9b6af";
    c.fillRect(0, 0, w, h);
    const r = hk.rng(3232);
    for (let x = 0; x < w; x += 64) {
      const v = 180 + Math.floor((r() - 0.5) * 14);
      c.fillStyle = `rgb(${v + 3},${v + 1},${v - 3})`;
      c.fillRect(x + 2, 2, 60, h - 4);
    }
    c.strokeStyle = "rgba(56,53,49,0.58)";
    c.lineWidth = 2.5;
    for (let x = 0; x <= w; x += 64) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, h); c.stroke(); }
    c.beginPath(); c.moveTo(0, h * 0.52); c.lineTo(w, h * 0.52); c.stroke();
  });
  gutterTex.wrapS = gutterTex.wrapT = T.RepeatWrapping;
  gutterTex.repeat.set(38, 1);
  const gutterMat = new T.MeshStandardMaterial({ color: 0xffffff, map: gutterTex, roughness: 0.42, metalness: 0.28 });
  const warmDownMat = new T.MeshStandardMaterial({
    color: 0xfff4d8,
    emissive: new T.Color(0xffd98a),
    emissiveIntensity: 1.15,
    roughness: 0.2,
  });

  for (const sgn of [-1, 1]) {
    const zBal = sgn > 0 ? Z_SW - 2.35 : Z_NE + 2.35;
    // Crisp stainless-steel-framed clear glass seaward railing (32.jpg left!)
    const balGlass = new T.Mesh(new T.BoxGeometry(460.0, 1.12, 0.06), balustradeGlassMat);
    balGlass.position.set(39.0, Y_L2 + 0.96, zBal);
    const balTopRail = new T.Mesh(new T.BoxGeometry(460.0, 0.09, 0.11), stainlessMat);
    balTopRail.position.set(39.0, Y_L2 + 1.56, zBal);
    const balMidRail = new T.Mesh(new T.BoxGeometry(460.0, 0.04, 0.08), stainlessMat);
    balMidRail.position.set(39.0, Y_L2 + 0.40, zBal);
    // Recessed brushed neutral-silver aluminum gutter/drainage panel deck between railing & curved shell (32.jpg bottom-left!)
    const gutterDeck = new T.Mesh(new T.BoxGeometry(460.0, 0.08, 1.85), gutterMat);
    gutterDeck.position.set(39.0, Y_L2 + 0.36, zBal + sgn * 0.98);
    // Darker charcoal flamed-granite accent border strip running along walkway (32.jpg!)
    const borderStrip = new T.Mesh(new T.BoxGeometry(460.0, 0.03, 0.78), darkTileBorderMat);
    borderStrip.position.set(39.0, Y_L2 + 0.35, zBal - sgn * 1.15);
    const innerBorderStrip = new T.Mesh(new T.BoxGeometry(460.0, 0.03, 0.88), darkTileBorderMat);
    innerBorderStrip.position.set(39.0, Y_L2 + 0.35, Z_MID + sgn * 24.0);
    // Longitudinal warm-concrete ceiling edge beam cleanly framing outer edge of linear metal baffles (32.jpg top-center!)
    const edgeBeam = new T.Mesh(new T.BoxGeometry(460.0, 0.42, 0.68), promBeamMat);
    edgeBeam.position.set(39.0, Y_ROOF - 0.72, sgn > 0 ? Z_SW - 4.0 : Z_NE + 4.0);
    podium.add(balGlass, balTopRail, balMidRail, gutterDeck, borderStrip, innerBorderStrip, edgeBeam);

    // Fine linear metal strip ceiling panel recessed cleanly flush between transverse concrete beams (32.jpg top!)
    const zBaf = sgn > 0 ? Z_SW - 6.75 : Z_NE + 6.75;
    const baffle = new T.Mesh(new T.BoxGeometry(460.0, 0.14, 4.9), baffleCeilingMat);
    baffle.position.set(39.0, Y_ROOF - 0.78, zBaf);
    podium.add(baffle);
  }

  // Stainless balustrade posts every 2.4m, flush transverse precast ceiling beams, upper structural piers,
  // clean uninterrupted aluminum wall rhythm & sleek 6-seat curved-leg waiting benches (32.jpg!)
  const postList = [];
  const promBeamList = [];
  const promSeatList = [];
  const promBackList = [];
  const promLegList = [];
  const promBarList = [];
  const promDoorList = [];
  for (let x = -188; x <= 266; x += 2.4) {
    postList.push({ x, y: Y_L2 + 0.96, z: Z_SW - 2.35, sx: 0.075, sy: 1.24, sz: 0.095 });
    postList.push({ x, y: Y_L2 + 0.96, z: Z_NE + 2.35, sx: 0.075, sy: 1.24, sz: 0.095 });
  }
  for (let x = -184; x <= 264; x += BAY_W) {
    // Flush full-span transverse precast ceiling beams anchored solidly into outer shell & inner structural piers (32.jpg ceiling — NO floating hanging bars!)
    promBeamList.push({ x, y: Y_ROOF - 0.72, z: Z_SW - 6.9, sx: 0.68, sy: 0.44, sz: 8.6 });
    promBeamList.push({ x, y: Y_ROOF - 0.72, z: Z_NE + 6.9, sx: 0.68, sy: 0.44, sz: 8.6 });
    // Structural precast concrete piers rising through recessed upper shadow plenum above opaque 4.5m panel wall (32.jpg top-right!)
    promBeamList.push({ x, y: Y_L2 + 5.75, z: Z_MID + 24.30, sx: 0.66, sy: 2.55, sz: 0.72 });
    promBeamList.push({ x, y: Y_L2 + 5.75, z: Z_MID - 24.30, sx: 0.66, sy: 2.55, sz: 0.72 });
  }
  for (let x = -168; x <= 254; x += BAY_W) {
    for (const sgn of [-1, 1]) {
      // Sleek long 6-seat dark-bronze contoured terminal benches aligned cleanly against solid light-grey wall (32.jpg right!)
      const zSeat = Z_MID + sgn * 25.32;
      const zBack = Z_MID + sgn * 25.04;
      promBarList.push({ x, y: Y_L2 + 0.62, z: zSeat, sx: 4.05, sy: 0.07, sz: 0.10 });
      for (let s = 0; s < 6; s++) {
        const sx = x - 1.70 + s * 0.68;
        promSeatList.push({ x: sx, y: Y_L2 + 0.71, z: zSeat, sx: 0.56, sy: 0.06, sz: 0.46 });
        promBackList.push({ x: sx, y: Y_L2 + 1.03, z: zBack, rx: sgn * 0.16, sx: 0.56, sy: 0.45, sz: 0.06 });
      }
      // Splayed brushed-stainless arched leg pairs (32.jpg right!)
      for (const lx of [-1.62, -0.54, 0.54, 1.62]) {
        promLegList.push({ x: x + lx, y: Y_L2 + 0.48, z: zSeat - sgn * 0.17, rx: sgn * 0.46, sx: 0.065, sy: 0.36, sz: 0.08 });
        promLegList.push({ x: x + lx, y: Y_L2 + 0.48, z: zSeat + sgn * 0.17, rx: -sgn * 0.46, sx: 0.065, sy: 0.36, sz: 0.08 });
      }
      // Occasional subtle recessed exit doorway every 4th bay (keeps foreground bays clean seamless panels per 32.jpg!)
      if (Math.round((x + 168) / BAY_W) % 4 === 1) {
        promDoorList.push({ x: x + 5.8, y: Y_L2 + 1.55, z: Z_MID + sgn * 24.94, sx: 1.50, sy: 2.50, sz: 0.06 });
      }
    }
  }
  addInst(podium, new T.BoxGeometry(1, 1, 1), stainlessMat, postList, false);
  addInst(podium, new T.BoxGeometry(1, 1, 1), promBeamMat, promBeamList, false);
  addInst(podium, new T.BoxGeometry(1, 1, 1), seatShellMat, promSeatList, false);
  addInst(podium, new T.BoxGeometry(1, 1, 1), seatShellMat, promBackList, false);
  addInst(podium, new T.BoxGeometry(1, 1, 1), stainlessMat, promBarList, false);
  addInst(podium, new T.BoxGeometry(1, 1, 1), stainlessMat, promLegList, false);
  addInst(podium, new T.BoxGeometry(1, 1, 1), corniceSilverMat, promDoorList, false);

  // =========================================================================
  // 3. LEVEL 2 WAITING HALL B INTERIOR (exact match to 17.jpg!)
  //    - High soaring two-bay curved precast concrete arch vault (left 15.1m dramatic arch + right vault)
  //      with every rib springing solidly out of the left concrete lintel beam & central spine girder (ZERO floating ends!)
  //    - Fine, soft desaturated steel-blue acoustic louvers + gentle diffused daylight skylight bays & bright rib-edge skylight coves
  //    - Gleaming brushed silver-aluminum cylindrical HVAC spine duct with circumferential flange seams & hanger rods
  //    - Narrower glossy reflective dark-charcoal granite walkway (~4.5m) with bright sunlit arcade reflections
  //    - Crisp procedural granite-speckled, tile-jointed warm mauve-grey seating floor with cool-grey aisle strips
  //    - Ergonomic curved-shell foreground airport benches with brushed-silver outer backs, swept silver armrests & arched Y-legs!
  // =========================================================================
  const hallBlueLouverTex = hk.canvas(512, 1024, (c, w, h) => {
    // One texture tile = 1 structural bay (11.75m along X = u, left/right arch arc = v)
    // Gentle desaturated steel-blue acoustic louvers with soft diffused skylight glow (ZERO harsh black/white zebra stripes!)
    c.fillStyle = "#2b4568";
    c.fillRect(0, 0, w, h);
    // Soft diffused daylight skylight panels behind louvers across the curved vault bays
    const drawSkylightBand = (y0, y1) => {
      for (const [x0, x1] of [[42, 174], [188, 324], [338, 470]]) {
        const sg = c.createLinearGradient(0, y0, 0, y1);
        sg.addColorStop(0.0, "#8eb4d8");
        sg.addColorStop(0.5, "#b8d4ee");
        sg.addColorStop(1.0, "#88aed2");
        c.fillStyle = sg;
        c.fillRect(x0, y0, x1 - x0, y1 - y0);
      }
      // Crisp bright unobstructed daylight skylight coves hugging the concrete arch ribs (exact 17.jpg!)
      c.fillStyle = "#dcecf8";
      c.fillRect(28, y0, 14, y1 - y0);
      c.fillRect(w - 42, y0, 14, y1 - y0);
    };
    drawSkylightBand(26, 488);
    drawSkylightBand(540, 998);
    // Ultra-fine, dense, soft desaturated steel-blue acoustic louver slats (every 3px -> ~340 gentle slats, NO zebra contrast!)
    for (let y = 0; y < h; y += 3) {
      c.fillStyle = "rgba(52,82,120,0.82)";
      c.fillRect(42, y, w - 84, 1.8);
      c.fillStyle = "rgba(34,56,84,0.48)";
      c.fillRect(42, y + 1.8, w - 84, 0.5);
    }
    // Slender steel transverse purlins & muted warm-grey rib-edge soffit coves
    c.fillStyle = "#56606a";
    for (const px of [40, 178, 328, 468]) c.fillRect(px, 0, 6, h);
    c.fillStyle = "#424c58";
    c.fillRect(0, 0, 28, h);
    c.fillRect(w - 28, 0, 28, h);
    // Small recessed warm-white pin-downlights hugging each concrete arch rib (17.jpg!)
    c.fillStyle = "#fff8e8";
    for (let y = 44; y < h - 24; y += 68) {
      c.beginPath(); c.arc(14, y, 3.6, 0, Math.PI * 2); c.fill();
      c.beginPath(); c.arc(w - 14, y, 3.6, 0, Math.PI * 2); c.fill();
    }
  });
  hallBlueLouverTex.wrapS = hallBlueLouverTex.wrapT = T.RepeatWrapping;
  hallBlueLouverTex.anisotropy = 8;

  const hallBlueEmissiveTex = hk.canvas(512, 1024, (c, w, h) => {
    // Emissive map: soft diffused cool daylight behind louvers + bright rib-edge skylight strips (gentle contrast, NO harsh black stripes!)
    c.fillStyle = "#121d2c";
    c.fillRect(0, 0, w, h);
    const drawSkyGlow = (y0, y1) => {
      for (const [x0, x1] of [[42, 174], [188, 324], [338, 470]]) {
        const g = c.createLinearGradient(x0, 0, x1, 0);
        g.addColorStop(0.0, "#5c82ac");
        g.addColorStop(0.5, "#86aed6");
        g.addColorStop(1.0, "#5c82ac");
        c.fillStyle = g;
        c.fillRect(x0, y0, x1 - x0, y1 - y0);
      }
      // Bright luminous daylight cove edges hugging the curved concrete arch ribs (exact 17.jpg!)
      c.fillStyle = "#d8ecfc";
      c.fillRect(28, y0, 14, y1 - y0);
      c.fillRect(w - 42, y0, 14, y1 - y0);
    };
    drawSkyGlow(26, 488);
    drawSkyGlow(540, 998);
    // Soft steel-blue louver blades gently modulate skylight (not dead black -> eliminates zebra striping!)
    c.fillStyle = "rgba(32,54,84,0.68)";
    for (let y = 0; y < h; y += 3) c.fillRect(42, y, w - 84, 1.9);
    c.fillStyle = "#18202a";
    for (const px of [40, 178, 328, 468]) c.fillRect(px, 0, 6, h);
    c.fillStyle = "#fff0cc";
    for (let y = 44; y < h - 24; y += 68) {
      c.beginPath(); c.arc(14, y, 4.2, 0, Math.PI * 2); c.fill();
      c.beginPath(); c.arc(w - 14, y, 4.2, 0, Math.PI * 2); c.fill();
    }
  });
  hallBlueEmissiveTex.wrapS = hallBlueEmissiveTex.wrapT = T.RepeatWrapping;
  hallBlueEmissiveTex.anisotropy = 8;

  const hallCeilingMat = new T.MeshStandardMaterial({
    color: 0xffffff,
    map: hallBlueLouverTex,
    emissive: new T.Color(0xffffff),
    emissiveMap: hallBlueEmissiveTex,
    emissiveIntensity: 0.72,
    roughness: 0.46,
    metalness: 0.14,
    side: T.DoubleSide,
  });

  // Base floor material (refined by metric procedural granite mineral speckle, crisp tile joints & glossy reflections in ktct-hall-floor-v4!)
  const hallFloorMat = new T.MeshStandardMaterial({
    color: 0xffffff,
    roughness: 0.12,
    metalness: 0.14,
  });
  hk.shader(hallFloorMat, "ktct-hall-floor-v4", `
    vec3 ray = isOrthographic ? vec3(0.0, (-1.0), 0.0) : normalize(hkWorld - (hkAtlas ? hkEye : cameraPosition));
    float fres = pow(1.0 - clamp(abs(ray.y), 0.0, 1.0), 2.6);
    // Narrower left dark-charcoal polished granite walkway (~4.5m wide: z < -22.55) + crisp border strip (-22.55..-22.30) + right mauve-grey granite seating field!
    float isWalk = 1.0 - smoothstep((-22.62), (-22.46), hkPos.z);
    float isBorder = smoothstep((-22.66), (-22.56), hkPos.z) * (1.0 - smoothstep((-22.34), (-22.24), hkPos.z));
    // Crisp metric 1.15m x 1.15m granite slab tile grid (razor-sharp at ANY distance — ZERO texture blur!)
    vec2 tileUv = hkPos.xz / 1.15;
    vec2 tileId = floor(tileUv);
    vec2 tf = fract(tileUv);
    float edgeDist = min(min(tf.x, 1.0 - tf.x), min(tf.y, 1.0 - tf.y));
    float grout = smoothstep(0.006, 0.022, edgeDist);
    float tileTone = 0.92 + 0.16 * hkNoise(tileId);
    // Multi-scale procedural granite mineral speckle (fine quartz/feldspar/mica flecks at 3cm, 7cm & 16cm scales — exact 17.jpg right foreground!)
    float sp1 = hkNoise(floor(hkPos.xz * 34.0));
    float sp2 = hkNoise(floor(hkPos.xz * 15.0 + vec2(11.3, 7.1)));
    float sp3 = hkNoise(floor(hkPos.xz * 6.5 + vec2(3.7, 19.4)));
    float speckle = 0.80 + 0.24 * sp1 + 0.12 * (sp2 - 0.5) + 0.08 * (sp3 - 0.5);
    float darkMica = 1.0 - 0.28 * step(0.84, sp1) - 0.18 * step(0.86, sp2);
    float quartzFlecks = 0.14 * step(0.86, hkNoise(floor(hkPos.xz * 28.0 + vec2(5.2, 13.7))));
    // Subtle lighter cool-grey longitudinal granite aisle strips between seating row pairs (exact 17.jpg center-right!)
    float zRel = hkPos.z - (-2.47);
    float isAisle = (smoothstep((-17.6), (-17.4), zRel) * (1.0 - smoothstep((-16.2), (-16.0), zRel)))
                  + (smoothstep((-13.6), (-13.4), zRel) * (1.0 - smoothstep((-12.0), (-11.8), zRel)))
                  + (smoothstep((-9.3),  (-9.1),  zRel) * (1.0 - smoothstep((-7.7),  (-7.5),  zRel)));
    isAisle = clamp(isAisle, 0.0, 1.0);
    // Polished dark charcoal walkway granite vs warm speckled rose/mauve-grey seating granite
    vec3 walkGranite = vec3(0.11, 0.13, 0.16) * tileTone * (0.90 + 0.16 * sp2);
    vec3 seatBase = mix(vec3(0.71, 0.56, 0.58), vec3(0.65, 0.64, 0.66), isAisle);
    vec3 seatGranite = (seatBase * tileTone * speckle * darkMica + vec3(quartzFlecks)) * mix(0.56, 1.0, grout);
    vec3 borderGranite = vec3(0.18, 0.20, 0.23) * (0.90 + 0.16 * sp1);
    vec3 stoneCol = mix(seatGranite, walkGranite * mix(0.45, 1.0, grout), isWalk);
    stoneCol = mix(stoneCol, borderGranite, isBorder);
    // Selective sunlit arcade & skylight reflections across DEEP POLISHED CHARCOAL walkway tiles (keeps rich dark stone between reflections, exact 17.jpg!)
    float bayPhase = fract((hkPos.x + 153.25) / 11.75);
    float winReflect = smoothstep(0.24, 0.38, bayPhase) * (1.0 - smoothstep(0.62, 0.76, bayPhase));
    float mullGrid = smoothstep(0.05, 0.14, abs(fract(hkPos.x / 2.6) - 0.5)) * smoothstep(0.06, 0.16, abs(fract(hkPos.z * 0.48) - 0.5));
    float arcadeEdge = smoothstep((-22.4), (-26.9), hkPos.z);
    float tileMirror = 0.74 + 0.38 * hkNoise(tileId + vec2(4.1, 9.7));
    float specMask = clamp(winReflect * (0.42 + 0.58 * arcadeEdge) * mullGrid, 0.0, 1.0);
    vec3 reflCol = mix(vec3(0.28, 0.38, 0.50), vec3(0.84, 0.90, 0.96), specMask);
    float walkRefl = clamp((0.05 + 0.34 * fres) * (0.14 + 0.86 * specMask) * tileMirror * grout, 0.0, 0.42);
    float seatRefl = clamp((0.02 + 0.06 * fres) * tileMirror * grout, 0.0, 0.09);
    // Keep soft daylight bounce on warm speckled mauve-grey seating tiles while preserving rich dark-charcoal contrast on walkway!
    vec3 litStone = stoneCol * mix(0.58 + 0.42 * clamp(dot(outgoingLight, vec3(0.30, 0.55, 0.15)), 0.48, 1.20), 0.46 + 0.36 * clamp(dot(outgoingLight, vec3(0.30, 0.55, 0.15)), 0.35, 1.05), isWalk);
    outgoingLight = mix(litStone, reflCol, mix(seatRefl, walkRefl, isWalk));
  `, { hkEye: { value: hk.view.eye }, hkAtlas: hk.view.onMap }, "uniform vec3 hkEye; uniform bool hkAtlas;");

  const hallRibMat = new T.MeshStandardMaterial({
    color: 0xc2bcb2,
    emissive: new T.Color(0x201e1a),
    emissiveIntensity: 0.12,
    roughness: 0.64,
    metalness: 0.04,
  });
  hk.weathered(hallRibMat, 0.4, 3.5);

  // Gleaming brushed silver-aluminum cylindrical central HVAC spine duct with crisp CIRCUMFERENTIAL flange ring seams (17.jpg top-center!)
  // NOTE: CylinderGeometry UV.y (canvas y) runs ALONG cylinder length (126m), UV.x wraps around circumference!
  const hallDuctTex = hk.canvas(256, 512, (c, w, h) => {
    const r = hk.rng(1788);
    // Brushed satin silver-aluminum base with subtle longitudinal sheet-panel variation
    c.fillStyle = "#cfd2d5";
    c.fillRect(0, 0, w, h);
    const rings = 8;
    const rh = h / rings;
    for (let i = 0; i < rings; i++) {
      const v = 200 + Math.floor((r() - 0.5) * 16);
      c.fillStyle = `rgb(${v + 2},${v + 2},${v})`;
      c.fillRect(0, i * rh + 3, w, rh - 5);
    }
    // Fine circumferential brushed-metal sheen lines
    for (let k = 0; k < 280; k++) {
      const y = r() * h;
      c.fillStyle = r() > 0.5 ? "rgba(255,255,255,0.12)" : "rgba(70,74,80,0.08)";
      c.fillRect(0, y, w, 1.5);
    }
    // Refined circumferential sheet-metal ring seams + bright brushed-aluminum highlight lip around every drum segment!
    for (let i = 0; i <= rings; i++) {
      const y = i * rh;
      c.fillStyle = "rgba(46,50,56,0.48)";
      c.fillRect(0, y, w, 2.4);
      c.fillStyle = "rgba(246,248,250,0.68)";
      c.fillRect(0, y + 2.4, w, 1.8);
    }
  });
  hallDuctTex.wrapS = hallDuctTex.wrapT = T.RepeatWrapping;
  hallDuctTex.repeat.set(1, 7); // 7 * 8 = 56 circumferential flange rings over 126m (~2.25m spacing, exact 17.jpg!)
  hallDuctTex.anisotropy = 8;
  const hallDuctMat = new T.MeshStandardMaterial({
    color: 0xffffff,
    map: hallDuctTex,
    roughness: 0.22,
    metalness: 0.62,
  });
  // Synthetic brushed-aluminum specular sky/skylight reflection so the overhead HVAC duct gleams silver (NOT flat matte grey!)
  hk.shader(hallDuctMat, "ktct-hall-duct-v1", `
    vec3 wn = inverseTransformDirection(normal, viewMatrix);
    vec3 ray = isOrthographic ? vec3(0.0, 0.0, (-1.0)) : normalize(hkWorld - (hkAtlas ? hkEye : cameraPosition));
    vec3 r = reflect(ray, wn);
    float fres = pow(1.0 - abs(dot(wn, ray)), 2.2);
    float sheen = smoothstep((-0.35), 0.55, r.y * 0.65 - r.z * 0.55);
    float highlight = pow(max(0.0, dot(normalize(vec3(-0.25, -0.55, -0.78)), r)), 6.0);
    vec3 metalRefl = mix(vec3(0.46, 0.47, 0.46), vec3(0.95, 0.94, 0.90), sheen) + vec3(0.26, 0.25, 0.22) * highlight;
    outgoingLight = mix(outgoingLight * 1.15, diffuseColor.rgb * metalRefl * (0.95 + 0.35 * fres), 0.72);
  `, { hkEye: { value: hk.view.eye }, hkAtlas: hk.view.onMap }, "uniform vec3 hkEye; uniform bool hkAtlas;");

  // Hall B polished granite floor slabs (spanning x=-220..-40 & +10..+240, clear of open atrium wells!)
  for (const [hx0, hx1] of [[-220, -174], [-156, -30], [-12, 115], [133, 258]]) {
    const hw = hx1 - hx0;
    const hcx = (hx0 + hx1) * 0.5;
    const hf = new T.Mesh(new T.PlaneGeometry(hw, 49.0), hallFloorMat);
    hf.rotation.x = -Math.PI / 2;
    hf.position.set(hcx, Y_L2 + 0.36, Z_MID);
    podium.add(hf);
    if (hx0 !== -156) {
      const hc = new T.Mesh(new T.PlaneGeometry(hw, 48.0), hallCeilingMat);
      hc.rotation.x = Math.PI / 2;
      hc.position.set(hcx, Y_ROOF - 0.78, Z_MID);
      podium.add(hc);
    }
  }

  // Soaring Two-Bay Arched Vault Profile over Waiting Hall B (x=-156..-30, max y = 17.80m strictly < roofDeck bottom 17.88m -> ZERO dark slab clip!)
  // Left Main Arch spans 15.1m from left lintel (zRel=-24.5, y=14.90m) up to soaring 17.80m crown (+2.90m rise!) & down to central spine girder (zRel=-9.4, y=15.42m)!
  // Right Arch spans from central spine girder (zRel=-9.4, y=15.42m) across right seating hall to SW wall (zRel=+24.5, y=15.42m)!
  const Z_SPINE_REL = -9.4;
  const vaultYAtZRel = zRel => {
    if (zRel <= Z_SPINE_REL) {
      const tL = Math.max(0, Math.min(1, (zRel + 24.5) / (Z_SPINE_REL + 24.5)));
      return Y_L2 + 3.30 + 2.62 * Math.pow(Math.sin(tL * Math.PI), 0.62) + 0.52 * tL; // 14.90m -> 17.80m -> 15.42m (< 17.88m roofDeck bottom!)
    }
    const tR = Math.max(0, Math.min(1, (zRel - Z_SPINE_REL) / (24.5 - Z_SPINE_REL)));
    return Y_L2 + 3.82 + 2.34 * Math.pow(Math.sin(tR * Math.PI), 0.64); // 15.42m -> 17.76m -> 15.42m (< 17.88m roofDeck bottom!)
  };

  // Sample left main arch (10 segs) + right arch (8 segs) with clean UV mapping (v=0..0.5 left arch, v=0.5..1.0 right arch -> fine louvers!)
  const vaultSamples = [];
  for (let i = 0; i <= 10; i++) {
    const f = i / 10;
    vaultSamples.push({ zRel: -24.5 + f * (Z_SPINE_REL + 24.5), v: f * 0.50 });
  }
  for (let i = 1; i <= 8; i++) {
    const f = i / 8;
    vaultSamples.push({ zRel: Z_SPINE_REL + f * (24.5 - Z_SPINE_REL), v: 0.50 + f * 0.50 });
  }
  const vPos = [], vUv = [], vIdx = [];
  const u0Vault = (-156.0 + 153.25) / BAY_W;
  const u1Vault = (-30.0 + 153.25) / BAY_W;
  for (const s of vaultSamples) {
    const y = vaultYAtZRel(s.zRel);
    const z = Z_MID + s.zRel;
    vPos.push(-156.0, y, z, -30.0, y, z);
    vUv.push(u0Vault, s.v, u1Vault, s.v);
  }
  for (let i = 0; i < vaultSamples.length - 1; i++) {
    const a = i * 2, b = a + 1, c = a + 2, d = a + 3;
    vIdx.push(a, c, d, a, d, b);
  }
  const hallVaultGeo = new T.BufferGeometry();
  hallVaultGeo.setAttribute("position", new T.Float32BufferAttribute(vPos, 3));
  hallVaultGeo.setAttribute("uv", new T.Float32BufferAttribute(vUv, 2));
  hallVaultGeo.setIndex(vIdx);
  hallVaultGeo.computeVertexNormals();
  podium.add(new T.Mesh(hallVaultGeo, hallCeilingMat));

  // Full-height transparent mullioned glass curtain wall on Hall B left (-Z, x=-156..-30) + SOLID horizontal concrete lintel beam
  // directly supporting every arch rib springing (y=14.38..15.26m -> ZERO floating cut-off rib ends!)
  const hallGlassMat = new T.MeshStandardMaterial({
    color: 0xd4e4f0, roughness: 0.10, metalness: 0.14, transparent: true, opacity: 0.16, side: T.DoubleSide,
  });
  const hallNeGlass = new T.Mesh(new T.PlaneGeometry(126.0, 2.86), hallGlassMat);
  hallNeGlass.position.set(-93.0, Y_L2 + 1.80, Z_MID - 24.75);
  const hallNeLintel = new T.Mesh(new T.BoxGeometry(126.0, 0.88, 1.35), hallRibMat);
  hallNeLintel.position.set(-93.0, Y_L2 + 3.22, Z_MID - 24.25); // y=14.38..15.26, zRel=-24.92..-23.57 -> embeds every rib springing cleanly!
  podium.add(hallNeGlass, hallNeLintel);
  const hallMullionList = [];
  for (let x = -156; x <= -30; x += 2.6) {
    hallMullionList.push({ x, y: Y_L2 + 1.80, z: Z_MID - 24.75, sx: 0.08, sy: 2.86, sz: 0.12 });
  }
  for (const hy of [Y_L2 + 0.42, Y_L2 + 1.48, Y_L2 + 2.48, Y_L2 + 3.18]) {
    hallMullionList.push({ x: -93.0, y: hy, z: Z_MID - 24.75, sx: 126.0, sy: 0.09, sz: 0.14 });
  }
  // Structural vertical mullions / piers directly beneath each rib springing tying lintel down to floor (17.jpg left!)
  const hallRibPierList = [];
  for (let x = -153.25; x <= -35.0; x += BAY_W) {
    hallRibPierList.push({ x, y: Y_L2 + 1.80, z: Z_MID - 24.55, sx: 0.34, sy: 2.88, sz: 0.46 });
  }
  addInst(podium, new T.BoxGeometry(1, 1, 1), steelPostMat, hallMullionList, false);
  addInst(podium, new T.BoxGeometry(1, 1, 1), hallRibMat, hallRibPierList, false);

  // Sculpted two-bay warm-grey precast concrete arched roof ribs following vaultYAtZRel exactly:
  // Left ends embed solidly into hallNeLintel (-24.55); center embeds solidly into longitudinal spine girder (-9.4)!
  const hallRibShape = new T.Shape();
  const ribZList = [];
  for (let i = 0; i <= 8; i++) ribZList.push(-24.55 + (i / 8) * (Z_SPINE_REL + 24.55));
  for (let i = 1; i <= 6; i++) ribZList.push(Z_SPINE_REL + (i / 6) * (24.5 - Z_SPINE_REL));
  for (let i = 0; i < ribZList.length; i++) {
    const zLoc = ribZList[i];
    const yTop = (vaultYAtZRel(zLoc) - Y_L2) - 0.03;
    if (i === 0) hallRibShape.moveTo(zLoc, yTop);
    else hallRibShape.lineTo(zLoc, yTop);
  }
  for (let i = ribZList.length - 1; i >= 0; i--) {
    const zLoc = ribZList[i];
    // Deeper structural haunch at lintel & spine girder, graceful tapered crown (~0.68m) matching 17.jpg!
    const distSpine = Math.abs(zLoc - Z_SPINE_REL);
    const nearSupport = Math.max(Math.exp(-Math.abs(zLoc + 24.55) * 0.35), Math.exp(-distSpine * 0.35));
    const depth = 0.68 + 0.24 * nearSupport;
    const yBot = (vaultYAtZRel(zLoc) - Y_L2) - 0.03 - depth;
    hallRibShape.lineTo(zLoc, yBot);
  }
  hallRibShape.closePath();
  const hallRibGeo = new T.ExtrudeGeometry(hallRibShape, { depth: 0.88, bevelEnabled: false });
  hallRibGeo.translate(0, 0, -0.44);
  // Rotate -PI/2 around Y so shape +X (zLoc) maps cleanly to world +Z (Z_MID + zLoc)!
  hallRibGeo.rotateY(-Math.PI / 2);

  // Signature gleaming brushed silver-aluminum cylindrical HVAC spine duct + longitudinal concrete spine girder + steel hanger rods (17.jpg top-center/right!)
  const hallSpine = new T.Mesh(new T.CylinderGeometry(1.10, 1.10, 126.0, 14), hallDuctMat);
  hallSpine.rotation.z = Math.PI / 2;
  hallSpine.scale.set(1, 0.86, 1.24);
  hallSpine.position.set(-93.0, Y_L2 + 4.46, Z_MID + Z_SPINE_REL - 1.35); // gleaming cylindrical duct sweeping right beside spine girder!
  const hallSpineBeam = new T.Mesh(new T.BoxGeometry(126.0, 1.10, 1.10), hallRibMat);
  hallSpineBeam.position.set(-93.0, Y_L2 + 3.62, Z_MID + Z_SPINE_REL); // solid longitudinal concrete girder receiving every left & right arch rib!
  podium.add(hallSpine, hallSpineBeam);

  const hallRibInst = [];
  const hallHangerList = [];
  for (let x = -153.25; x <= -35.0; x += BAY_W) {
    hallRibInst.push({ x, y: Y_L2, z: Z_MID });
    hallHangerList.push({ x: x + BAY_W * 0.5, y: Y_L2 + 5.38, z: Z_MID + Z_SPINE_REL - 1.35, sx: 0.07, sy: 1.45, sz: 0.07 });
  }
  addInst(podium, hallRibGeo, hallRibMat, hallRibInst, false);
  addInst(podium, new T.CylinderGeometry(0.5, 0.5, 1, 6), steelPostMat, hallHangerList, false);

  // Background boarding-gate counter kiosks & signage pods at far end of Waiting Hall B (17.jpg mid-background!)
  const hallGateKioskMat = new T.MeshStandardMaterial({ color: 0xd0d3d6, roughness: 0.42, metalness: 0.16 });
  const hallGateRedMat = new T.MeshStandardMaterial({ color: 0xb8382c, roughness: 0.46, metalness: 0.10 });
  for (const [kx, kz, kw, kd] of [[-58.0, Z_MID - 10.2, 5.2, 3.8], [-46.0, Z_MID - 17.8, 5.6, 2.8]]) {
    const kiosk = new T.Mesh(new T.BoxGeometry(kw, 3.2, kd), hallGateKioskMat);
    kiosk.position.set(kx, Y_L2 + 1.96, kz);
    const kTop = new T.Mesh(new T.BoxGeometry(kw + 0.14, 0.22, kd + 0.14), darkTrimMat);
    kTop.position.set(kx, Y_L2 + 3.60, kz);
    const kAccent = new T.Mesh(new T.BoxGeometry(0.08, 1.05, 0.82), hallGateRedMat);
    kAccent.position.set(kx - kw * 0.5 - 0.02, Y_L2 + 2.15, kz);
    podium.add(kiosk, kTop, kAccent);
  }

  // Ergonomic curved-shell foreground airport benches (with swept silver aluminum armrests & curved arched Y-legs)
  // + lean background banks so ALL 7 dense continuous rows stay cleanly under 600k close budget!
  function buildLeanBoxes(specs) {
    const pos = [], nrm = [], idx = [];
    let vOff = 0;
    const m4 = new T.Matrix4(), n3 = new T.Matrix3(), v = new T.Vector3(), n = new T.Vector3();
    const FACES = {
      px: [[1,0,0],  [[.5,-.5,.5],[.5,-.5,-.5],[.5,.5,-.5],[.5,.5,.5]]],
      nx: [[-1,0,0], [[-.5,-.5,-.5],[-.5,-.5,.5],[-.5,.5,.5],[-.5,.5,-.5]]],
      py: [[0,1,0],  [[-.5,.5,.5],[.5,.5,.5],[.5,.5,-.5],[-.5,.5,-.5]]],
      pz: [[0,0,1],  [[-.5,-.5,.5],[.5,-.5,.5],[.5,.5,.5],[-.5,.5,.5]]],
      nz: [[0,0,-1], [[.5,-.5,-.5],[-.5,-.5,-.5],[-.5,.5,-.5],[.5,.5,-.5]]],
    };
    for (const s of specs) {
      dummy.position.set(s.x, s.y, s.z);
      dummy.rotation.set(s.rx || 0, s.ry || 0, s.rz || 0);
      dummy.scale.set(s.sx, s.sy, s.sz);
      dummy.updateMatrix();
      m4.copy(dummy.matrix);
      n3.getNormalMatrix(m4);
      for (const fk of (s.f || ["px", "nx", "py", "pz", "nz"])) {
        const [fn, pts] = FACES[fk];
        n.set(fn[0], fn[1], fn[2]).applyMatrix3(n3).normalize();
        for (const p of pts) {
          v.set(p[0], p[1], p[2]).applyMatrix4(m4);
          pos.push(v.x, v.y, v.z);
          nrm.push(n.x, n.y, n.z);
        }
        idx.push(vOff, vOff + 1, vOff + 2, vOff, vOff + 2, vOff + 3);
        vOff += 4;
      }
    }
    const geo = new T.BufferGeometry();
    geo.setAttribute("position", new T.Float32BufferAttribute(pos, 3));
    geo.setAttribute("normal", new T.Float32BufferAttribute(nrm, 3));
    geo.setIndex(idx);
    return geo;
  }

  // FOREGROUND ERGONOMIC 4-SEAT AIRPORT BENCH (curved 2-segment shell backrest + waterfall seat + 5 swept silver loop armrests + 2-segment arched chrome Y-legs!)
  const fgFrameSpecs = [
    { x: 0, y: 0.34, z: -0.02, sx: 3.16, sy: 0.06, sz: 0.08, f: ["py", "pz", "nz"] }, // horizontal brushed-silver spine beam
  ];
  const fgCushionSpecs = [];
  for (let s = 0; s < 4; s++) {
    const sx = -1.14 + s * 0.76;
    // Gently curved 2-segment brushed-silver outer backrest shell (lower lumbar -11 deg + upper shoulder curve -24 deg)
    fgFrameSpecs.push({ x: sx, y: 0.56, z: -0.20, rx: -0.19, sx: 0.57, sy: 0.25, sz: 0.025, f: ["nz", "px", "nx"] });
    fgFrameSpecs.push({ x: sx, y: 0.80, z: -0.27, rx: -0.40, sx: 0.55, sy: 0.25, sz: 0.025, f: ["nz", "py", "px", "nx"] });
    // Contoured 2-segment chocolate-brown seat pan (rear seat + gently rolled front waterfall lip) & curved backrest leather cushions!
    fgCushionSpecs.push({ x: sx, y: 0.41, z: -0.02, rx: -0.06, sx: 0.56, sy: 0.055, sz: 0.34, f: ["py", "px", "nx"] });
    fgCushionSpecs.push({ x: sx, y: 0.385, z: 0.19, rx: 0.38, sx: 0.56, sy: 0.055, sz: 0.13, f: ["py", "pz", "px", "nx"] });
    fgCushionSpecs.push({ x: sx, y: 0.57, z: -0.165, rx: -0.19, sx: 0.53, sy: 0.24, sz: 0.04, f: ["pz", "px", "nx"] });
    fgCushionSpecs.push({ x: sx, y: 0.80, z: -0.235, rx: -0.40, sx: 0.51, sy: 0.24, sz: 0.04, f: ["pz", "py", "px", "nx"] });
  }
  // 5 sleek swept brushed-silver curved aluminum armrests dividing & flanking the 4 seats (iconic silhouette in 17.jpg!)
  for (let a = 0; a < 5; a++) {
    const ax = -1.52 + a * 0.76;
    fgFrameSpecs.push({ x: ax, y: 0.55, z: 0.01, rx: -0.10, sx: 0.04, sy: 0.035, sz: 0.36, f: ["py", "px", "nx"] }); // swept horizontal arm top
    fgFrameSpecs.push({ x: ax, y: 0.45, z: 0.15, rx: -0.34, sx: 0.038, sy: 0.20, sz: 0.035, f: ["pz", "px", "nx"] }); // curved front riser strut
  }
  // 2 pairs of sleek 2-segment arched/swept chrome Y-legs curving smoothly outward to the floor (17.jpg foreground!)
  for (const lx of [-1.06, 1.06]) {
    // Upper splayed leg arms
    fgFrameSpecs.push({ x: lx, y: 0.25, z: -0.12, rx: 0.44, sx: 0.048, sy: 0.20, sz: 0.055, f: ["px", "nx", "nz"] });
    fgFrameSpecs.push({ x: lx, y: 0.25, z: 0.10, rx: -0.44, sx: 0.048, sy: 0.20, sz: 0.055, f: ["px", "nx", "pz"] });
    // Lower wider-flared swept leg feet curving outward gracefully
    fgFrameSpecs.push({ x: lx, y: 0.09, z: -0.24, rx: 0.72, sx: 0.042, sy: 0.21, sz: 0.048, f: ["px", "nx", "nz"] });
    fgFrameSpecs.push({ x: lx, y: 0.09, z: 0.22, rx: -0.72, sx: 0.042, sy: 0.21, sz: 0.048, f: ["px", "nx", "pz"] });
  }
  const hallBenchFgFrameGeo = buildLeanBoxes(fgFrameSpecs);
  const hallBenchFgCushionGeo = buildLeanBoxes(fgCushionSpecs);

  // FAR-HALL LEAN 4-SEAT BENCH (for distant rows x > -106 so total close budget stays comfortably < 598k!)
  const bgFrameSpecs = [
    { x: 0, y: 0.34, z: 0, sx: 3.16, sy: 0.06, sz: 0.08, f: ["py", "pz", "nz"] },
  ];
  const bgCushionSpecs = [];
  for (let s = 0; s < 4; s++) {
    const sx = -1.14 + s * 0.76;
    bgFrameSpecs.push({ x: sx, y: 0.71, z: -0.23, rx: -0.26, sx: 0.56, sy: 0.46, sz: 0.025, f: ["nz", "py"] });
    bgCushionSpecs.push({ x: sx, y: 0.41, z: 0.02, sx: 0.56, sy: 0.06, sz: 0.42, f: ["py", "pz"] });
    bgCushionSpecs.push({ x: sx, y: 0.72, z: -0.195, rx: -0.26, sx: 0.54, sy: 0.44, sz: 0.04, f: ["pz", "py"] });
  }
  for (const lx of [-1.05, 1.05]) {
    bgFrameSpecs.push({ x: lx, y: 0.18, z: -0.16, rx: 0.52, sx: 0.05, sy: 0.38, sz: 0.055, f: ["px", "nx", "nz"] });
    bgFrameSpecs.push({ x: lx, y: 0.18, z: 0.16, rx: -0.52, sx: 0.05, sy: 0.38, sz: 0.055, f: ["px", "nx", "pz"] });
  }
  const hallBenchBgFrameGeo = buildLeanBoxes(bgFrameSpecs);
  const hallBenchBgCushionGeo = buildLeanBoxes(bgCushionSpecs);

  const hallChairMat = new T.MeshStandardMaterial({ color: 0x5c3c31, roughness: 0.32, metalness: 0.14 });
  const hallChairSilverMat = new T.MeshStandardMaterial({ color: 0xd0d4d8, roughness: 0.18, metalness: 0.80 });

  // 7 long continuous rows starting RIGHT at the narrower glossy dark walkway border (z = -21.9 -> Z_MID - 19.4) across the hall!
  // Row 1 (z = -21.9): gleaming silver curved backs & armrests facing left walkway (-Z), brown seats facing right (+Z) -> exact 17.jpg foreground-left!
  // Rows 2/3, 4/5, 6/7: dense back-to-back continuous pairs filling the speckled warm mauve-grey granite seating field!
  const hallRowSpecs = [
    { cz: -19.4, ry: 0 },
    { cz: -16.0, ry: Math.PI },
    { cz: -15.0, ry: 0 },
    { cz: -11.4, ry: Math.PI },
    { cz: -10.4, ry: 0 },
    { cz: -6.8,  ry: Math.PI },
    { cz: -5.8,  ry: 0 },
  ];
  const hallFgBanks = [];
  const hallBgBanks = [];
  for (let x = -140.0; x <= -82.0; x += 3.35) {
    if (Math.abs(x + 106.5) < 2.2) continue;
    const dst = x < -121.0 ? hallFgBanks : hallBgBanks;
    for (const row of hallRowSpecs) {
      dst.push({ x, y: Y_L2 + 0.36, z: Z_MID + row.cz, ry: row.ry });
    }
  }
  addInst(podium, hallBenchFgFrameGeo, hallChairSilverMat, hallFgBanks, false);
  addInst(podium, hallBenchFgCushionGeo, hallChairMat, hallFgBanks, false);
  addInst(podium, hallBenchBgFrameGeo, hallChairSilverMat, hallBgBanks, false);
  addInst(podium, hallBenchBgCushionGeo, hallChairMat, hallBgBanks, false);

  // =========================================================================
  // 4. SW QUAY APRON 3D HARDWARE, RECESSED PILED MARINE WHARF, REPOSITIONED BOLLARDS & FLOODLIGHTS!
  //    Verified against 29.jpg, 37.jpg, 02.jpg!
  // =========================================================================
  const steelRailMat = new T.MeshStandardMaterial({ color: 0x525a62, roughness: 0.34, metalness: 0.65 });
  for (const rz of [35.9, 55.3]) {
    const rail = new T.Mesh(new T.BoxGeometry(844.0, 0.08, 0.22), steelRailMat);
    rail.position.set(-70.0, 0.03, rz);
    apron.add(rail);
  }
  const quayCurb = new T.Mesh(new T.BoxGeometry(850.5, 0.16, 0.56), stoneCurbMat);
  quayCurb.position.set(-70.0, 0.07, 60.75);
  apron.add(quayCurb);

  // Deep dark recessed under-wharf cavity beneath cantilevered concrete deck edge (29.jpg & 37.jpg!)
  const wharfShadowMat = new T.MeshStandardMaterial({ color: 0x101519, roughness: 0.96 });
  const wharfVoid = new T.Mesh(new T.BoxGeometry(850.0, 1.32, 3.2), wharfShadowMat);
  wharfVoid.position.set(-70.0, -1.04, 58.6);
  apron.add(wharfVoid);

  const bollardBaseList = [];
  const bollardPostList = [];
  const fenderList = [];
  const fenderYellowList = [];
  const pileList = [];
  const utilityHatchList = [];
  const swBollardGuardList = [];
  const swOverhangLightList = [];

  // Dense rhythmic concrete wharf piles receding into deep tidal shadow (every 8m along SW berth + SE corner wrap in viewer, 29.jpg!)
  for (let x = -490; x <= 372; x += 8.0) {
    pileList.push({ x, y: -0.96, z: 60.25, sx: 1.05, sy: 1.28, sz: 1.05 });
  }
  if (!atlas) {
    // Dark recessed marine seawall skirting along SE runway tip edge (eliminates bright white shelf floating over water in 29.jpg!)
    const seWharfVoid = new T.Mesh(new T.BoxGeometry(2.2, 1.42, 128.0), wharfShadowMat);
    seWharfVoid.position.set(375.8, -0.82, -2.0);
    const seSeawallEdge = new T.Mesh(new T.BoxGeometry(1.4, 0.44, 128.0), concreteMat);
    seSeawallEdge.position.set(376.4, -0.22, -2.0);
    const swCornerSkirt = new T.Mesh(new T.BoxGeometry(30.0, 1.42, 2.2), wharfShadowMat);
    swCornerSkirt.position.set(362.0, -0.82, 59.6);
    apron.add(seWharfVoid, seSeawallEdge, swCornerSkirt);
    for (let z = -62; z <= 58; z += 8.0) {
      pileList.push({ x: 376.2, y: -0.96, z, sx: 1.05, sy: 1.28, sz: 1.05 });
    }
  }
  for (let x = -485; x <= 345; x += 18.0) {
    bollardBaseList.push({ x, y: 0.14, z: 59.75, sx: 1.58, sy: 0.28, sz: 0.92 });
    bollardPostList.push({ x: x - 0.38, y: 0.58, z: 59.75, sx: 0.36, sy: 0.66, sz: 0.36 });
    bollardPostList.push({ x: x + 0.38, y: 0.58, z: 59.75, sx: 0.36, sy: 0.66, sz: 0.36 });
    // Tall black vertical marine rubber dock fenders projecting past quay lip (29.jpg & 37.jpg!)
    fenderList.push({ x, y: -0.78, z: 61.18, sx: 1.65, sy: 1.38, sz: 0.72 });
    if (Math.round((x + 485) / 18) % 3 === 0) {
      fenderYellowList.push({ x: x + 4.5, y: -0.24, z: 61.12, sx: 1.05, sy: 0.42, sz: 0.14 });
    }
    utilityHatchList.push({ x: x + 6.0, y: 0.04, z: 57.6, sx: 1.4, sy: 0.08, sz: 0.9 });
  }
  // CRITICAL FIX (eye-street/near): Yellow protective bollards placed FLANKING THE PILASTERS between shutters (NEVER blocking doorway centers!)
  for (let i = 0; i < 44; i++) {
    const x = -238.0 + i * 11.2;
    if (x > 256.0) break;
    // Place pairs of yellow bollards at x - 3.35 and x + 3.35 (strictly beside shutter frames!)
    swBollardGuardList.push({ x: x - 3.45, y: 0.45, z: Z_SW + 0.58, sx: 0.20, sy: 0.90, sz: 0.20 });
    swBollardGuardList.push({ x: x + 3.45, y: 0.45, z: Z_SW + 0.58, sx: 0.20, sy: 0.90, sz: 0.20 });
    swOverhangLightList.push({ x, y: Y_L1 - 0.24, z: Z_SW + 0.32, sx: 0.90, sy: 0.10, sz: 0.26 });
  }
  // Warm recessed soffit downlights glowing underneath the recessed SE G/F colonnade overhang (29.jpg & 37.jpg!)
  for (let x = 276; x <= 350; x += 12.2) {
    swOverhangLightList.push({ x, y: 5.48, z: Z_SW - 1.15, sx: 0.85, sy: 0.08, sz: 0.42 });
  }
  for (let z = Z_NE + 5.0; z <= Z_SW - 5.0; z += 11.2) {
    swOverhangLightList.push({ x: 352.9, y: 5.48, z, sx: 0.42, sy: 0.08, sz: 0.85 });
  }

  // Horizontal dark mechanical louver bands, cantilevered side grilles, recessed doorways & upper transom louvers on NE east side (14.jpg!)
  const neLouverTex = hk.canvas(256, 128, (c, w, h) => {
    c.fillStyle = "#161d24";
    c.fillRect(0, 0, w, h);
    for (let y = 0; y < h; y += 6) {
      c.fillStyle = "#4c5a66";
      c.fillRect(0, y, w, 2.2);
    }
    c.strokeStyle = "#263038";
    c.lineWidth = 4;
    for (let x = 0; x <= w; x += 64) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, h); c.stroke(); }
  });
  const neLouverMat = new T.MeshStandardMaterial({ map: neLouverTex, roughness: 0.48, metalness: 0.34 });
  // Framed recessed double-leaf steel service door texture (14.jpg & eye-near 89° — replaces frameless black box!)
  const neDoorTex = hk.canvas(256, 320, (c, w, h) => {
    // Metallic outer frame jamb & header
    c.fillStyle = "#525e68";
    c.fillRect(0, 0, w, h);
    // Dark shadow reveal recess
    c.fillStyle = "#182028";
    c.fillRect(14, 14, w - 28, h - 18);
    // Double-leaf painted slate-grey flush steel doors
    c.fillStyle = "#34424e";
    c.fillRect(22, 22, w * 0.5 - 25, h - 30);
    c.fillRect(w * 0.5 + 3, 22, w * 0.5 - 25, h - 30);
    // Center astragal seam & horizontal transom bar
    c.fillStyle = "#161d24";
    c.fillRect(w * 0.5 - 2, 20, 4, h - 26);
    c.fillRect(22, 66, w - 44, 5);
    // Lower intake louver grilles on both leaves
    for (let y = h - 92; y < h - 32; y += 6) {
      c.fillStyle = "#1d262e";
      c.fillRect(36, y, w * 0.5 - 52, 3);
      c.fillRect(w * 0.5 + 16, y, w * 0.5 - 52, 3);
    }
    // Brushed stainless push-bar / lever handles
    c.fillStyle = "#b8c0c8";
    c.fillRect(w * 0.5 - 22, Math.round(h * 0.54), 14, 6);
    c.fillRect(w * 0.5 + 8, Math.round(h * 0.54), 14, 6);
    c.fillRect(w * 0.5 - 12, Math.round(h * 0.52), 4, 14);
    c.fillRect(w * 0.5 + 8, Math.round(h * 0.52), 4, 14);
  });
  const neDoorRecessMat = new T.MeshStandardMaterial({ map: neDoorTex, roughness: 0.44, metalness: 0.36 });
  const neTowerXs = [-204, -146, -88, -30, 28, 86, 144, 202, 260, 304];
  const nePierLouverList = [];
  const neTowerDoorList = [];
  const neDoorFrameList = [];
  for (let idx = 0; idx < neTowerXs.length; idx++) {
    const tx = neTowerXs[idx];
    const tw = idx === neTowerXs.length - 1 ? 14.0 : 15.0;
    // Wide crisp louver ribbon cleanly proud (+4cm) of each cool dark blue-grey NE tower face (-37.64 -> ZERO flicker!)
    nePierLouverList.push({ x: tx, y: 5.9, z: Z_NE - 0.08, sx: 11.8, sy: 2.55, sz: 0.08 });
    // Framed recessed metal double-leaf service doorway with 3D metallic perimeter surround (14.jpg & eye-near 89°!)
    const dx = tx + 1.8;
    neTowerDoorList.push({ x: dx, y: 1.56, z: Z_NE - 0.06, sx: 2.04, sy: 2.66, sz: 0.08 });
    neDoorFrameList.push({ x: dx - 1.07, y: 1.56, z: Z_NE - 0.11, sx: 0.12, sy: 2.82, sz: 0.14 });
    neDoorFrameList.push({ x: dx + 1.07, y: 1.56, z: Z_NE - 0.11, sx: 0.12, sy: 2.82, sz: 0.14 });
    neDoorFrameList.push({ x: dx,        y: 2.94, z: Z_NE - 0.11, sx: 2.26, sy: 0.12, sz: 0.14 });
    // Cantilevered upper louver box grilles on BOTH front (-Z) AND side (+X) faces + gallery upper transom louver band (14.jpg center!)
    if (idx < neTowerXs.length - 1) {
      const nextX = neTowerXs[idx + 1];
      const gap = nextX - tx - tw;
      if (gap > 20) {
        nePierLouverList.push({ x: tx + tw * 0.5 + 3.4, y: 8.35, z: Z_NE - 0.68, sx: 6.0, sy: 3.7, sz: 0.08 });
        nePierLouverList.push({ x: tx + tw * 0.5 + 6.68, y: 8.35, z: Z_NE + 2.2, sx: 0.08, sy: 3.7, sz: 5.2 });
      }
      if (gap > 14) {
        const midX = (tx + nextX) * 0.5;
        // Continuous dark architectural transom louver strip directly beneath silver shell above recessed opening (14.jpg!)
        nePierLouverList.push({ x: midX, y: 11.12, z: Z_NE - 0.02, sx: gap - 0.2, sy: 0.88, sz: 0.08 });
      }
    }
  }
  addInst(podium, new T.BoxGeometry(1, 1, 1), neLouverMat, nePierLouverList, false);
  addInst(podium, new T.BoxGeometry(1, 1, 1), neDoorRecessMat, neTowerDoorList, false);
  addInst(podium, new T.BoxGeometry(1, 1, 1), steelPostMat, neDoorFrameList, false);

  // NE Landside Fine Sharp Galvanized Chain-Link Security Fence & Slim Silver Streetlights (14.jpg & eye-near 89°!)
  if (!atlas) {
    const wireTex = hk.canvas(512, 512, (c, w, h) => {
      c.clearRect(0, 0, w, h);
      // Crisp fine 6cm diamond galvanized wire mesh (32 diamonds per 2.0m repeat -> razor-sharp at 3m eye-near!)
      c.strokeStyle = "rgba(196,204,210,0.84)";
      c.lineWidth = 1.8;
      for (let i = -h; i < w + h; i += 16) {
        c.beginPath(); c.moveTo(i, 0); c.lineTo(i + h, h); c.stroke();
        c.beginPath(); c.moveTo(i + h, 0); c.lineTo(i, h); c.stroke();
      }
      // Fine galvanized horizontal tension wires (top, mid, bottom)
      c.strokeStyle = "rgba(176,184,192,0.92)";
      c.lineWidth = 4;
      for (const y of [6, Math.round(h * 0.5), h - 6]) {
        c.beginPath(); c.moveTo(0, y); c.lineTo(w, y); c.stroke();
      }
    });
    wireTex.wrapS = wireTex.wrapT = T.RepeatWrapping;
    wireTex.repeat.set(304, 1);
    wireTex.anisotropy = 8;
    const wireMat = new T.MeshStandardMaterial({
      map: wireTex, transparent: true, alphaTest: 0.24, side: T.DoubleSide, roughness: 0.42, metalness: 0.52,
    });
    const neFence = new T.Mesh(new T.PlaneGeometry(608.0, 2.05), wireMat);
    neFence.position.set(54.0, 1.12, Z_NE - 4.1);
    apron.add(neFence);

    const fencePostList = [];
    const neLampPoleList = [];
    const neLampArmList = [];
    for (let x = -248; x <= 356; x += 4.2) {
      fencePostList.push({ x, y: 1.15, z: Z_NE - 4.1, sx: 0.08, sy: 2.20, sz: 0.08 });
    }
    for (let x = -232; x <= 344; x += 32.0) {
      neLampPoleList.push({ x, y: 4.4, z: Z_NE - 4.35, sx: 0.16, sy: 8.8, sz: 0.16 });
      neLampArmList.push({ x, y: 8.65, z: Z_NE - 5.15, sx: 0.12, sy: 0.14, sz: 1.65 });
    }
    addInst(apron, new T.CylinderGeometry(0.5, 0.5, 1, 6), corniceSilverMat, fencePostList, false);
    addInst(apron, new T.CylinderGeometry(0.36, 0.55, 1, 8), corniceSilverMat, neLampPoleList, false);
    addInst(apron, new T.BoxGeometry(1, 1, 1), corniceSilverMat, neLampArmList, false);
  }

  // Tapered twin-head apron floodlight masts along SW facade edge (capped cleanly below L2 promenade balustrade at y=9.4m!)
  const mastPoleList = [];
  const mastBarList = [];
  const mastHeadList = [];
  const mastLampList = [];
  for (let x = -440; x <= 340; x += 52.0) {
    mastPoleList.push({ x, y: 4.7, z: 34.4, sx: 0.24, sy: 9.4, sz: 0.24 });
    mastBarList.push({ x, y: 9.45, z: 34.4, sx: 1.80, sy: 0.16, sz: 0.20 });
    for (const dx of [-0.62, 0.62]) {
      mastHeadList.push({ x: x + dx, y: 9.64, z: 34.62, rx: 0.38, sx: 0.46, sy: 0.22, sz: 0.52 });
      mastLampList.push({ x: x + dx, y: 9.52, z: 34.72, rx: 0.38, sx: 0.36, sy: 0.08, sz: 0.36 });
    }
  }
  addInst(apron, new T.BoxGeometry(1, 1, 1), darkTrimMat, bollardBaseList, false);
  addInst(apron, new T.CylinderGeometry(0.45, 0.52, 1, 8), bollardYellowMat, bollardPostList, true);
  addInst(apron, new T.BoxGeometry(1, 1, 1), rubberMat, fenderList, false);
  addInst(apron, new T.BoxGeometry(1, 1, 1), bollardYellowMat, fenderYellowList, false);
  addInst(apron, new T.BoxGeometry(1, 1, 1), concreteMat, pileList, false);
  addInst(apron, new T.BoxGeometry(1, 1, 1), steelPostMat, utilityHatchList, false);
  addInst(apron, new T.CylinderGeometry(0.5, 0.5, 1, 8), bollardYellowMat, swBollardGuardList, false);
  addInst(podium, new T.BoxGeometry(1, 1, 1), warmDownMat, swOverhangLightList, false);
  addInst(apron, new T.CylinderGeometry(0.32, 0.56, 1, 8), corniceSilverMat, mastPoleList, true);
  addInst(apron, new T.BoxGeometry(1, 1, 1), corniceSilverMat, mastBarList, false);
  addInst(apron, new T.BoxGeometry(1, 1, 1), steelPostMat, mastHeadList, false);
  addInst(apron, new T.BoxGeometry(1, 1, 1), warmDownMat, mastLampList, false);

  // =========================================================================
  // 5. MOUNT NW ENTRANCE / DROP-OFF HALL & ROOFTOP KAI TAK CRUISE TERMINAL PARK!
  // =========================================================================
  if (typeof window.buildKaitakCruiseEntrance === "function") {
    window.buildKaitakCruiseEntrance(ctx, helpers);
  }
  if (typeof window.buildKaitakCruisePark === "function") {
    window.buildKaitakCruisePark(ctx, helpers);
  }

  // =========================================================================
  // 6. DUSK / NIGHT ARCHITECTURAL ILLUMINATION (07.jpg & 35.jpg!)
  //    - Continuous blazing warm golden interior terminal bays along BOTH G/F-1/F & all 39 2/F triangular arcade openings!
  //    - Vibrant electric blue-violet architectural LED shell wash along both flanks & soaring SE prow arch!
  //    - Glowing warm-amber streetlamps + soft warm radial ground light pools along SW apron, NE Shing Fung Rd,
  //      and the iconic illuminated SE Kai Tak Runway Park waterfront promenade loop (07.jpg foreground!)
  // =========================================================================
  const blueLedMat = new T.MeshBasicMaterial({ color: 0x5c8cff, toneMapped: false });
  const warmGlowMat = new T.MeshBasicMaterial({ color: 0xffd27a, toneMapped: false });
  const warmAmberWindowMat = new T.MeshBasicMaterial({ color: 0xffbc58, toneMapped: false });
  const redBeaconMat = new T.MeshBasicMaterial({ color: 0xff2b22, toneMapped: false });

  // Soft radial warm amber light-pool disc cast beneath streetlamps & floodlights at night (07.jpg!)
  const glowPoolTex = hk.canvas(128, 128, (c, w, h) => {
    c.clearRect(0, 0, w, h);
    const g = c.createRadialGradient(w * 0.5, h * 0.5, 2, w * 0.5, h * 0.5, w * 0.48);
    g.addColorStop(0.0, "rgba(255,214,126,0.72)");
    g.addColorStop(0.35, "rgba(255,178,76,0.34)");
    g.addColorStop(0.75, "rgba(235,140,42,0.10)");
    g.addColorStop(1.0, "rgba(220,120,30,0)");
    c.fillStyle = g;
    c.fillRect(0, 0, w, h);
  });
  const glowPoolMat = new T.MeshBasicMaterial({
    map: glowPoolTex,
    transparent: true,
    blending: T.AdditiveBlending,
    depthWrite: false,
    toneMapped: false,
  });

  // Electric blue-violet LED architectural wash focused strictly along the upper roof spine rim (07.jpg!)
  for (const sgn of [-1, 1]) {
    const topStrip = new T.Mesh(new T.BoxGeometry(492.0, 0.52, 0.44), blueLedMat);
    topStrip.position.set(44.0, Y_ROOF + 2.38, sgn > 0 ? Z_SW - 10.6 : Z_NE + 10.6);
    const spineEdge = new T.Mesh(new T.BoxGeometry(486.0, 0.30, 0.28), blueLedMat);
    spineEdge.position.set(42.0, Y_ROOF + 3.45, sgn > 0 ? Z_SW - 12.2 : Z_NE + 12.2);
    nightGroup.add(topStrip, spineEdge);
  }

  // Varied warm golden interior arcade light strips recessed INSIDE the 39 2/F triangular openings & NE galleries (07.jpg!)
  // Leaves SE prow & L1 curtain walls to show textured multi-bay curtainEmissiveTex with realistic lit/dim/dark bays (NO uniform orange blocks!)
  const interiorGlowList = [];
  const interiorSoftList = [];
  const warmSoftMat = new T.MeshBasicMaterial({ color: 0xc88838, toneMapped: false });
  for (let i = 0; i < BAY_COUNT; i++) {
    const cx = BAY_START + (i + 0.5) * BAY_W;
    // Skip ~18% of bays & dim ~30% for authentic occupied/unoccupied terminal bay rhythm (07.jpg!)
    const h = (i * 37 + 11) % 13;
    if (h >= 2) {
      const targetList = h < 6 ? interiorSoftList : interiorGlowList;
      // Recessed warm ceiling light strip shining softly out through the 2/F triangular arcade openings
      targetList.push({ x: cx, y: Y_L2 + 5.1, z: Z_SW - 5.2, sx: BAY_W * 0.72, sy: 1.55, sz: 0.22 });
      targetList.push({ x: cx, y: Y_L2 + 5.1, z: Z_NE + 5.2, sx: BAY_W * 0.72, sy: 1.55, sz: 0.22 });
    }
    // Warm golden glow deep inside NE recessed drive-through galleries (07.jpg & 14.jpg!)
    if (i % 2 === 0 && h >= 3) {
      interiorSoftList.push({ x: cx, y: 3.1, z: Z_NE + 7.4, sx: BAY_W * 0.82, sy: 2.2, sz: 0.22 });
      interiorSoftList.push({ x: cx, y: 8.8, z: Z_NE + 7.4, sx: BAY_W * 0.82, sy: 1.8, sz: 0.22 });
    }
  }
  addInst(nightGroup, new T.BoxGeometry(1, 1, 1), warmAmberWindowMat, interiorGlowList, false);
  addInst(nightGroup, new T.BoxGeometry(1, 1, 1), warmSoftMat, interiorSoftList, false);

  // Glowing warm rooftop park bollards, sunken atrium light shafts, SW apron floodlight heads, NE Shing Fung Rd lamps,
  // and SE Kai Tak Runway Park promenade lamps (07.jpg!)
  const nightStarList = [];
  const nightPoolList = [];
  // Rooftop park path lights & sunken atrium warm glow
  for (const [x0, x1] of [[-147, -40], [-2, 105], [143, 250]]) {
    for (let i = 0; i <= 10; i++) {
      const t = i / 10;
      const x = x0 + (x1 - x0) * t;
      const s = Math.sin(t * Math.PI);
      nightStarList.push({ x, y: Y_ROOF + 0.92, z: Z_MID + 6.5 + 12.0 * s, sx: 0.42, sy: 0.72, sz: 0.42 });
      nightStarList.push({ x, y: Y_ROOF + 0.92, z: Z_MID - 6.5 - 11.2 * s, sx: 0.42, sy: 0.72, sz: 0.42 });
    }
  }
  for (const ax of [-165.0, -21.0, 124.0, 267.5]) {
    nightStarList.push({ x: ax, y: Y_ROOF + 0.35, z: Z_MID, sx: 13.0, sy: 0.35, sz: 11.0 });
  }
  // SW ground overhang lights & twin-head apron floodlight luminaires + warm apron glow pools (every 26m/52m!)
  for (let x = -440; x <= 340; x += 26.0) {
    nightStarList.push({ x, y: 5.3, z: Z_SW + 0.45, sx: 1.8, sy: 0.34, sz: 0.34 });
    nightPoolList.push({ x, y: 0.08, z: Z_SW + 4.8, sx: 14.0, sy: 1.0, sz: 12.0 });
  }
  for (let x = -440; x <= 340; x += 52.0) {
    nightStarList.push({ x: x - 0.62, y: 9.50, z: 34.82, sx: 0.78, sy: 0.42, sz: 0.78 });
    nightStarList.push({ x: x + 0.62, y: 9.50, z: 34.82, sx: 0.78, sy: 0.42, sz: 0.78 });
    nightPoolList.push({ x, y: 0.08, z: 46.5, sx: 26.0, sy: 1.0, sz: 22.0 });
  }
  // NE Shing Fung Road streetlamp luminaires & warm road glow pools (viewer & map!)
  for (let x = -232; x <= 344; x += 32.0) {
    nightStarList.push({ x, y: 8.58, z: Z_NE - 5.95, sx: 0.68, sy: 0.36, sz: 0.68 });
    nightPoolList.push({ x, y: 0.08, z: Z_NE - 8.5, sx: 18.0, sy: 1.0, sz: 14.0 });
  }
  // SE Kai Tak Runway Park illuminated promenade lamp loop (viewer only — iconic glowing golden loop in 07.jpg foreground!)
  if (!atlas) {
    const seParkLampPts = [];
    for (let z = -88; z <= 52; z += 14.0) seParkLampPts.push([372.0, z]);
    for (let x = 324; x <= 372; x += 14.0) seParkLampPts.push([x, -88.0]);
    for (let x = 324; x <= 372; x += 16.0) seParkLampPts.push([x, -52.0]);
    for (const [lx, lz] of seParkLampPts) {
      nightStarList.push({ x: lx, y: 4.2, z: lz, sx: 0.56, sy: 0.56, sz: 0.56 });
      nightPoolList.push({ x: lx, y: 0.08, z: lz, sx: 14.0, sy: 1.0, sz: 14.0 });
    }
  }
  addInst(nightGroup, new T.BoxGeometry(1, 1, 1), warmGlowMat, nightStarList, false);
  const poolGeo = new T.PlaneGeometry(1, 1);
  poolGeo.rotateX(-Math.PI / 2);
  addInst(nightGroup, poolGeo, glowPoolMat, nightPoolList, false);

  // Authentic small crisp red aviation warning beacon atop the VTS radome spire (08.jpg & 07.jpg — NOT oversized globe!)
  const beacon = new T.Mesh(new T.SphereGeometry(0.28, 10, 8), redBeaconMat);
  beacon.position.set(327.0, Y_ROOF + 25.48, 18.5);
  nightGroup.add(beacon);

  // =========================================================================
  // 7. SHARED HK_PROPS.weather + HK_PROPS.rooms FINISH PASS (runs cleanly after all close geometry!)
  //    - Adds authentic ledge rainwater streaks on NE slate-blue cladding (14.jpg) & concrete
  //    - Holds true neutral/warm albedo inside shaded L2 promenade (eliminates sky-blue shadow tint in 32.jpg!)
  // =========================================================================
  if (rooms) rooms.finish(root);
  if (window.HK_PROPS && typeof window.HK_PROPS.weather === "function") {
    const aged = window.HK_PROPS.weather({ hk, ground: 0, seed: "kaitak-cruise" });
    aged(darkPodiumMat, "paint", { runs: 0.54, broad: 0.10, patch: 0.03, foot: 0.30, top: 0.22, hold: 0.36, stain: [0.50, 0.56, 0.62] });
    aged(swConcreteWallMat, "concrete", { runs: 0.65, broad: 0.10, foot: 0.42, hold: 0.62 });
    aged(concreteMat, "concrete", { runs: 0.55, broad: 0.10, foot: 0.40, hold: 0.72 });
    aged(l2InnerWallMat, "paint", { runs: 0.04, broad: 0.03, patch: 0.0, foot: 0.10, top: 0.0, hold: 0.94 });
    aged(promFloorMat, "stone", { runs: 0.0, broad: 0.05, foot: 0.0, top: 0.08, hold: 0.90 });
    aged(promBeamMat, "concrete", { runs: 0.06, broad: 0.05, foot: 0.0, top: 0.0, hold: 0.92 });
    aged(gutterMat, "paint", { runs: 0.04, broad: 0.03, foot: 0.0, top: 0.10, hold: 0.90 });
    aged(darkTileBorderMat, "stone", { runs: 0.0, broad: 0.04, foot: 0.0, top: 0.08, hold: 0.90 });
    aged(parkPaveMat, "stone", { runs: 0.0, broad: 0.06, foot: 0.0, top: 0.14, hold: 0.78 });
    aged(nwWallMat, "paint", { runs: 0.40, broad: 0.08, foot: 0.32, hold: 0.70 });
    aged.finish(root);
  }
};
