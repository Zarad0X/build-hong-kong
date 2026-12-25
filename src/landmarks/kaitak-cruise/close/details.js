// Close-up & viewer master assembly for Kai Tak Cruise Terminal (kaitak-cruise).
// Loaded on demand for mapExterior and viewer only — never loaded for distant "map".
// Mounts all five Blender 5.2.6 LTS sculpted geometries with identical visible instance counts in both close tiers:
//   ktctSeProwArch x 1, ktctNwProwLoop x 1, ktctRadarTower x 1, ktctFacadeRibBay x 78 (39+39), ktctBoardingGangway x 5 (2 NW + 3 SE).
// Builds Level 2 Promenade (32.jpg), Waiting Hall B interior (17.jpg), Radar Tower deck hardware (08.jpg/37.jpg),
// SW piled marine quay & repositioned bollards (29.jpg), NE tower louvers & security wire fence (14.jpg).
// Delegates NW entrance/roundabout/drop-off hall to close/entrance.js and 2.3 ha rooftop park to close/park.js.
window.buildKaitakCruiseCloseDetails = function(ctx) {
  const { T, hk, atlas, groups, mats, consts, nightGroup } = ctx;
  const { podium, shell, gangways, apron } = groups;
  const {
    silverShellMat, corniceSilverMat, darkTrimMat, balustradeGlassMat,
    concreteMat, radomeMat, darkPodiumMat,
  } = mats;
  const { Z_NE, Z_SW, Z_MID, Y_L1, Y_L2, Y_ROOF, BAY_W, BAY_START, BAY_COUNT, PBB_XS } = consts;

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
    // Fine dense parallel metallic silver-grey linear ceiling louver strips (32.jpg top!)
    c.fillStyle = "#1d2126";
    c.fillRect(0, 0, w, h);
    for (let y = 0; y < h; y += 6) {
      c.fillStyle = "#7a828a";
      c.fillRect(0, y, w, 2.2);
      c.fillStyle = "#485058";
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

  const seatShellMat = new T.MeshStandardMaterial({ color: 0x42352f, roughness: 0.38, metalness: 0.22 });
  const darkTileBorderMat = new T.MeshStandardMaterial({ color: 0x383d42, roughness: 0.80, metalness: 0.06 });
  const stainlessMat = new T.MeshStandardMaterial({ color: 0xd4dae0, roughness: 0.22, metalness: 0.72 });
  hk.satin(stainlessMat, 0.30);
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
    // Recessed brushed-silver aluminum gutter/drainage channel between railing and curved shell (32.jpg bottom-left!)
    const gutterDeck = new T.Mesh(new T.BoxGeometry(460.0, 0.08, 1.85), corniceSilverMat);
    gutterDeck.position.set(39.0, Y_L2 + 0.36, zBal + sgn * 0.98);
    // Darker charcoal flamed-granite accent border strip running along walkway (32.jpg!)
    const borderStrip = new T.Mesh(new T.BoxGeometry(460.0, 0.03, 0.78), darkTileBorderMat);
    borderStrip.position.set(39.0, Y_L2 + 0.35, zBal - sgn * 1.15);
    const innerBorderStrip = new T.Mesh(new T.BoxGeometry(460.0, 0.03, 0.88), darkTileBorderMat);
    innerBorderStrip.position.set(39.0, Y_L2 + 0.35, Z_MID + sgn * 24.0);
    podium.add(balGlass, balTopRail, balMidRail, gutterDeck, borderStrip, innerBorderStrip);

    // Fine linear metal strip ceiling panel recessed cleanly between concrete cross-beams (32.jpg top!)
    const zBaf = sgn > 0 ? Z_SW - 6.6 : Z_NE + 6.6;
    const baffle = new T.Mesh(new T.BoxGeometry(460.0, 0.14, 4.4), baffleCeilingMat);
    baffle.position.set(39.0, Y_ROOF - 0.76, zBaf);
    podium.add(baffle);
  }

  // Stainless balustrade posts every 2.4m, transverse precast beams, recessed service doors & 6-seat curved-leg benches (32.jpg!)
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
    promBeamList.push({ x, y: Y_ROOF - 0.92, z: Z_SW - 6.6, sx: 0.72, sy: 0.56, sz: 5.4 });
    promBeamList.push({ x, y: Y_ROOF - 0.92, z: Z_NE + 6.6, sx: 0.72, sy: 0.56, sz: 5.4 });
  }
  for (let x = -162; x <= 252; x += 15.5) {
    for (const sgn of [-1, 1]) {
      // Place 6-seat curved-leg terminal waiting benches OUTSIDE the L2 silver inner wall (zFace = Z_MID ± 24.75 -> bench on promenade at ±25.45, 32.jpg!)
      const zSeat = Z_MID + sgn * 25.48;
      const zBack = Z_MID + sgn * 25.18;
      // 6-seat contoured dark bronze-brown airport bench row on sleek curved aluminum legs (32.jpg right!)
      promBarList.push({ x, y: Y_L2 + 0.62, z: zSeat, sx: 3.65, sy: 0.08, sz: 0.11 });
      for (let s = 0; s < 6; s++) {
        const sx = x - 1.55 + s * 0.62;
        promSeatList.push({ x: sx, y: Y_L2 + 0.72, z: zSeat, sx: 0.52, sy: 0.07, sz: 0.48 });
        promBackList.push({ x: sx, y: Y_L2 + 1.04, z: zBack, rx: sgn * 0.16, sx: 0.52, sy: 0.46, sz: 0.07 });
      }
      // Curved splayed aluminum leg pairs (4 open leg brackets along the 6-seat beam!)
      for (const lx of [-1.45, -0.48, 0.48, 1.45]) {
        promLegList.push({ x: x + lx, y: Y_L2 + 0.48, z: zSeat - sgn * 0.18, rx: sgn * 0.48, sx: 0.07, sy: 0.36, sz: 0.09 });
        promLegList.push({ x: x + lx, y: Y_L2 + 0.48, z: zSeat + sgn * 0.18, rx: -sgn * 0.48, sx: 0.07, sy: 0.36, sz: 0.09 });
      }
      // Subtle flush silver service door recess on promenade face of inner wall
      promDoorList.push({ x: x + 7.6, y: Y_L2 + 1.55, z: Z_MID + sgn * 24.94, sx: 1.7, sy: 2.65, sz: 0.08 });
    }
  }
  addInst(podium, new T.BoxGeometry(1, 1, 1), stainlessMat, postList, false);
  addInst(podium, new T.BoxGeometry(1, 1, 1), concreteMat, promBeamList, false);
  addInst(podium, new T.BoxGeometry(1, 1, 1), seatShellMat, promSeatList, false);
  addInst(podium, new T.BoxGeometry(1, 1, 1), seatShellMat, promBackList, false);
  addInst(podium, new T.BoxGeometry(1, 1, 1), stainlessMat, promBarList, false);
  addInst(podium, new T.BoxGeometry(1, 1, 1), stainlessMat, promLegList, false);
  addInst(podium, new T.BoxGeometry(1, 1, 1), corniceSilverMat, promDoorList, false);

  // =========================================================================
  // 3. SIMPLIFIED LEVEL 2 WAITING HALL B INTERIOR (17.jpg!)
  //    White curved precast concrete roof arch ribs, deep-blue linear louver ceiling bays,
  //    polished dark-charcoal & light-speckled floor strips, curved-leg brown waiting chairs!
  //    Provides authentic translucent depth behind exterior curtain walls AND crisp 17.jpg match!
  // =========================================================================
  const hallBlueLouverTex = hk.canvas(256, 256, (c, w, h) => {
    // Signature deep-blue linear acoustic louver ceiling bays in Hall B (17.jpg top!)
    c.fillStyle = "#163058";
    c.fillRect(0, 0, w, h);
    for (let y = 0; y < h; y += 7) {
      c.fillStyle = "#2b5692";
      c.fillRect(0, y, w, 3.2);
    }
    c.fillStyle = "#fff2cc";
    for (const x of [48, 128, 208]) {
      for (const y of [64, 192]) { c.beginPath(); c.arc(x, y, 4.0, 0, Math.PI * 2); c.fill(); }
    }
  });
  hallBlueLouverTex.wrapS = hallBlueLouverTex.wrapT = T.RepeatWrapping;
  hallBlueLouverTex.repeat.set(36, 4);
  const hallBlueEmissiveTex = hk.canvas(256, 256, (c, w, h) => {
    c.fillStyle = "#122648";
    c.fillRect(0, 0, w, h);
    c.fillStyle = "#264d84";
    for (let y = 0; y < h; y += 7) c.fillRect(0, y, w, 2.5);
    c.fillStyle = "#fff2cc";
    for (const x of [48, 128, 208]) {
      for (const y of [64, 192]) { c.beginPath(); c.arc(x, y, 4.5, 0, Math.PI * 2); c.fill(); }
    }
  });
  hallBlueEmissiveTex.wrapS = hallBlueEmissiveTex.wrapT = T.RepeatWrapping;
  hallBlueEmissiveTex.repeat.set(36, 4);
  const hallCeilingMat = new T.MeshStandardMaterial({
    color: 0xffffff,
    map: hallBlueLouverTex,
    emissive: new T.Color(0xffffff),
    emissiveMap: hallBlueEmissiveTex,
    emissiveIntensity: 0.42,
    roughness: 0.44,
    metalness: 0.22,
    side: T.DoubleSide,
  });

  const hallFloorTex = hk.canvas(512, 512, (c, w, h) => {
    // Polished dark-charcoal & pale grey-beige speckled terrazzo strips (17.jpg bottom!)
    c.fillStyle = "#c8c5be";
    c.fillRect(0, 0, w, h);
    c.fillStyle = "#3a4046";
    c.fillRect(0, 0, w, 130);
    c.fillRect(0, 382, w, 130);
    const r = hk.rng(1717);
    for (let k = 0; k < 2400; k++) {
      c.fillStyle = r() > 0.5 ? "rgba(255,255,255,0.10)" : "rgba(40,44,48,0.10)";
      c.fillRect(r() * w, r() * h, 2, 2);
    }
    c.strokeStyle = "rgba(80,82,84,0.28)";
    c.lineWidth = 2;
    for (let x = 0; x < w; x += 64) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, h); c.stroke(); }
    for (let y = 0; y < h; y += 64) { c.beginPath(); c.moveTo(0, y); c.lineTo(w, y); c.stroke(); }
  });
  hallFloorTex.wrapS = hallFloorTex.wrapT = T.RepeatWrapping;
  hallFloorTex.repeat.set(32, 3);
  const hallFloorMat = new T.MeshStandardMaterial({
    color: 0xffffff,
    map: hallFloorTex,
    roughness: 0.28,
    metalness: 0.12,
  });
  const hallRibMat = new T.MeshStandardMaterial({
    color: 0xe6e4de,
    emissive: new T.Color(0xfff0d0),
    emissiveIntensity: 0.10,
    roughness: 0.58,
  });

  // Hall B polished terrazzo floor & deep-blue linear louver ceiling slab (spanning x=-220..-40 & +10..+240, clear of open atrium wells!)
  for (const [hx0, hx1] of [[-220, -174], [-156, -30], [-12, 115], [133, 258]]) {
    const hw = hx1 - hx0;
    const hcx = (hx0 + hx1) * 0.5;
    const hf = new T.Mesh(new T.PlaneGeometry(hw, 47.0), hallFloorMat);
    hf.rotation.x = -Math.PI / 2;
    hf.position.set(hcx, Y_L2 + 0.36, Z_MID);
    const hc = new T.Mesh(new T.PlaneGeometry(hw, 47.0), hallCeilingMat);
    hc.rotation.x = Math.PI / 2;
    hc.position.set(hcx, Y_ROOF - 0.78, Z_MID);
    podium.add(hf, hc);
  }

  // Iconic curved white precast concrete arched roof ribs + longitudinal spine beam in Hall B (17.jpg!)
  const hallRibShape = new T.Shape();
  hallRibShape.moveTo(-23.5, 0);
  hallRibShape.quadraticCurveTo(0, 2.25, 23.5, 0);
  hallRibShape.lineTo(23.5, 1.25);
  hallRibShape.quadraticCurveTo(0, 2.85, -23.5, 1.25);
  hallRibShape.closePath();
  const hallRibGeo = new T.ExtrudeGeometry(hallRibShape, { depth: 0.92, bevelEnabled: false });
  hallRibGeo.translate(0, 0, -0.46);
  hallRibGeo.rotateY(Math.PI / 2);

  // Signature rounded white longitudinal HVAC/structural ceiling spine beam running down Hall B (17.jpg top-right!)
  const hallSpine = new T.Mesh(new T.CylinderGeometry(1.15, 1.15, 126.0, 12), hallRibMat);
  hallSpine.rotation.z = Math.PI / 2;
  hallSpine.scale.set(1, 1, 1.5);
  hallSpine.position.set(-93.0, Y_ROOF - 1.55, Z_MID - 6.5);
  podium.add(hallSpine);

  const hallRibInst = [];
  for (let x = -212; x <= 254; x += BAY_W) {
    if (Math.abs(x + 165) < 7.5 || Math.abs(x + 21) < 7.5 || Math.abs(x - 124) < 7.5) continue;
    hallRibInst.push({ x, y: Y_ROOF - 2.6, z: Z_MID });
  }
  addInst(podium, hallRibGeo, hallRibMat, hallRibInst, false);

  // Rows of brown waiting hall chairs inside Hall B (around x=-145..-45 for 17.jpg interior match!)
  const hallChairSeat = [];
  const hallChairBack = [];
  const hallChairLeg = [];
  const hallWarmStrip = [];
  for (let x = -148; x <= -42; x += 6.5) {
    hallWarmStrip.push({ x, y: Y_ROOF - 0.84, z: Z_MID - 14.0, sx: 4.0, sy: 0.08, sz: 0.35 });
    hallWarmStrip.push({ x, y: Y_ROOF - 0.84, z: Z_MID + 14.0, sx: 4.0, sy: 0.08, sz: 0.35 });
    for (const cz of [-12.0, -6.0, 6.0, 12.0]) {
      for (let s = 0; s < 5; s++) {
        const sx = x - 1.3 + s * 0.65;
        hallChairSeat.push({ x: sx, y: Y_L2 + 0.80, z: Z_MID + cz, sx: 0.54, sy: 0.07, sz: 0.48 });
        hallChairBack.push({ x: sx, y: Y_L2 + 1.12, z: Z_MID + cz - 0.22, sx: 0.54, sy: 0.46, sz: 0.07 });
      }
      hallChairLeg.push({ x: x - 1.1, y: Y_L2 + 0.56, z: Z_MID + cz, sx: 0.08, sy: 0.42, sz: 0.48 });
      hallChairLeg.push({ x: x + 1.1, y: Y_L2 + 0.56, z: Z_MID + cz, sx: 0.08, sy: 0.42, sz: 0.48 });
    }
  }
  addInst(podium, new T.BoxGeometry(1, 1, 1), seatShellMat, hallChairSeat, false);
  addInst(podium, new T.BoxGeometry(1, 1, 1), seatShellMat, hallChairBack, false);
  addInst(podium, new T.BoxGeometry(1, 1, 1), stainlessMat, hallChairLeg, false);
  addInst(podium, new T.BoxGeometry(1, 1, 1), warmDownMat, hallWarmStrip, false);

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

  // Dense rhythmic concrete wharf piles receding into deep tidal shadow (every 8m, 29.jpg & 37.jpg!)
  for (let x = -490; x <= 356; x += 8.0) {
    pileList.push({ x, y: -0.96, z: 60.25, sx: 1.05, sy: 1.28, sz: 1.05 });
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
  const neDoorRecessMat = new T.MeshStandardMaterial({ color: 0x161c22, roughness: 0.85, metalness: 0.15 });
  const neTowerXs = [-204, -146, -88, -30, 28, 86, 144, 202, 260, 318, 347];
  const nePierLouverList = [];
  const neTowerDoorList = [];
  for (let idx = 0; idx < neTowerXs.length; idx++) {
    const tx = neTowerXs[idx];
    const tw = idx === neTowerXs.length - 1 ? 14.0 : 15.0;
    // Wide crisp louver ribbon across each cool dark blue-grey NE tower face (14.jpg right!)
    nePierLouverList.push({ x: tx, y: 5.9, z: Z_NE - 0.14, sx: 11.8, sy: 2.55, sz: 0.12 });
    // Deep recessed dark ground-floor service doorway on tower face (14.jpg bottom-right!)
    neTowerDoorList.push({ x: tx + 1.8, y: 1.45, z: Z_NE - 0.14, sx: 2.1, sy: 2.85, sz: 0.14 });
    // Cantilevered upper louver box grilles on BOTH front (-Z) AND side (+X) faces + gallery upper transom louver band (14.jpg center!)
    if (idx < neTowerXs.length - 1) {
      const nextX = neTowerXs[idx + 1];
      const gap = nextX - tx - tw;
      if (gap > 20) {
        nePierLouverList.push({ x: tx + tw * 0.5 + 3.2, y: 8.35, z: Z_NE - 0.64, sx: 6.2, sy: 3.7, sz: 0.12 });
        nePierLouverList.push({ x: tx + tw * 0.5 + 6.54, y: 8.35, z: Z_NE + 2.2, sx: 0.12, sy: 3.7, sz: 5.2 });
      }
      if (gap > 14) {
        const midX = (tx + nextX) * 0.5;
        // Continuous dark architectural transom louver strip directly beneath silver shell above recessed opening (14.jpg!)
        nePierLouverList.push({ x: midX, y: 10.95, z: Z_NE + 0.08, sx: gap + 0.6, sy: 1.08, sz: 0.16 });
      }
    }
  }
  addInst(podium, new T.BoxGeometry(1, 1, 1), neLouverMat, nePierLouverList, false);
  addInst(podium, new T.BoxGeometry(1, 1, 1), neDoorRecessMat, neTowerDoorList, false);

  // NE Landside Security Wire Fence & Slim Silver Roadside Streetlights (14.jpg foreground, viewer only!)
  if (!atlas) {
    const wireTex = hk.canvas(128, 128, (c, w, h) => {
      c.clearRect(0, 0, w, h);
      c.strokeStyle = "rgba(182,190,196,0.58)";
      c.lineWidth = 2;
      for (let i = -h; i < w + h; i += 16) {
        c.beginPath(); c.moveTo(i, 0); c.lineTo(i + h, h); c.stroke();
        c.beginPath(); c.moveTo(i + h, 0); c.lineTo(i, h); c.stroke();
      }
      c.strokeStyle = "rgba(148,156,162,0.75)";
      c.lineWidth = 4;
      c.beginPath(); c.moveTo(0, 4); c.lineTo(w, 4); c.stroke();
      c.beginPath(); c.moveTo(0, h - 4); c.lineTo(w, h - 4); c.stroke();
    });
    wireTex.wrapS = wireTex.wrapT = T.RepeatWrapping;
    wireTex.repeat.set(180, 1);
    const wireMat = new T.MeshStandardMaterial({
      map: wireTex, transparent: true, alphaTest: 0.08, side: T.DoubleSide, roughness: 0.5, metalness: 0.4,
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

  // Tapered twin-head apron floodlight masts along SW facade edge
  const mastPoleList = [];
  const mastBarList = [];
  const mastHeadList = [];
  const mastLampList = [];
  for (let x = -440; x <= 340; x += 52.0) {
    mastPoleList.push({ x, y: 5.5, z: 34.4, sx: 0.24, sy: 11.0, sz: 0.24 });
    mastBarList.push({ x, y: 11.05, z: 34.4, sx: 1.80, sy: 0.16, sz: 0.20 });
    for (const dx of [-0.62, 0.62]) {
      mastHeadList.push({ x: x + dx, y: 11.24, z: 34.62, rx: 0.38, sx: 0.46, sy: 0.22, sz: 0.52 });
      mastLampList.push({ x: x + dx, y: 11.12, z: 34.72, rx: 0.38, sx: 0.36, sy: 0.08, sz: 0.36 });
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
    nightStarList.push({ x: x - 0.62, y: 11.10, z: 34.82, sx: 0.78, sy: 0.42, sz: 0.78 });
    nightStarList.push({ x: x + 0.62, y: 11.10, z: 34.82, sx: 0.78, sy: 0.42, sz: 0.78 });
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
};
