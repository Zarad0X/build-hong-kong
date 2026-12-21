// Close-up & viewer architectural details + all 6 Blender 5.2.6 LTS sculpted meshes for Sha Tin Racecourse.
// Loaded on demand only for mapExterior and viewer (never downloaded or invoked for distant "map").
window.buildShatinRacecourseClose = function (ctx) {
  const { T, hk, rand, STRAIGHT_ROT, PR_X, PR_Z, groups, mats, helpers } = ctx;
  const { gGrandstands, gs1, gs2, gParadeBase, gScoreboards, gDiamond, gWinPost, gTracks, gPenfold, gNight } = groups;
  const {
    matConcWhite, matConcLight, matConcMid, matConcDark, matSaddleStone, matCanopySteel,
    matMembrane, matGlass, matDarkGlass, matRailWhite, matSteelGrey, matPatrolGreen, matYellowArch,
    matHkjcNavy, matHkjcMedallion, matHkjcBanner, matSeatBlue, matSeatYellow, matGazeboTile,
    matHedge, matBark, matFoliageLush, matGlowWarm,
  } = mats;
  const { addBox, unitBox, unitCyl, paintHkjcEmblem } = helpers;

  const dummy = new T.Object3D();

  // -------------------------------------------------------------------------
  // 1. BLENDER ASSET #1: Parade Ring 5-Bay Retractable PTFE Barrel-Vault Membrane Roof (x1)
  // -------------------------------------------------------------------------
  const memGeo = window.makeShatinParadeMembrane(T);
  const memMesh = new T.Mesh(memGeo, matMembrane);
  memMesh.name = "shatin_parade_ring_membrane";
  gParadeBase.add(memMesh);

  // -------------------------------------------------------------------------
  // 2. BLENDER ASSET #2: Parade Ring 6 Curved Space-Truss Arch Spines & Cable-Stayed Pylons (x6)
  // -------------------------------------------------------------------------
  const spineGeo = window.makeShatinParadeSpine(T);
  const spineXs = [-61.0, -36.6, -12.2, 12.2, 36.6, 61.0];
  const spineInst = new T.InstancedMesh(spineGeo, matCanopySteel, spineXs.length);
  spineInst.name = "shatin_parade_ring_truss_spines";
  spineXs.forEach((sx, i) => {
    dummy.position.set(sx, 0, 0);
    dummy.rotation.set(0, 0, 0);
    dummy.scale.set(1, 1, 1);
    dummy.updateMatrix();
    spineInst.setMatrixAt(i, dummy.matrix);
  });
  spineInst.instanceMatrix.needsUpdate = true;
  gParadeBase.add(spineInst);

  // Transverse curved steel bay purlin arches inside all 5 barrel-vault bays (matching Parade_Ring_6834953843.jpg)
  const purlinU = [0.06, 0.22, 0.38, 0.54, 0.70, 0.86];
  const spineZ = u => 11.2 + 16.5 * u + 11.5 * Math.pow(Math.sin(Math.PI * u), 0.85);
  const purlinPts = [];
  for (let b = 0; b < 5; b++) {
    const x0 = -61.0 + b * 24.4 + 0.9;
    const x1 = x0 + 22.6;
    for (const u of purlinU) {
      const tz = -48.5 + u * 97.0; // Three.js Z = -Blender Y
      const baseY = spineZ(u) + 0.65;
      const taper = Math.pow(Math.sin(Math.PI * u), 0.25);
      const segs = 6;
      for (let k = 0; k < segs; k++) {
        const va = k / segs, vb = (k + 1) / segs;
        const xa = x0 + va * (x1 - x0), xb = x0 + vb * (x1 - x0);
        const ya = baseY + 2.45 * Math.sin(Math.PI * va) * (0.45 + 0.55 * taper);
        const yb = baseY + 2.45 * Math.sin(Math.PI * vb) * (0.45 + 0.55 * taper);
        purlinPts.push([xa, ya, tz, xb, yb, tz]);
      }
    }
  }
  const purlinInst = new T.InstancedMesh(unitBox, matCanopySteel, purlinPts.length);
  purlinPts.forEach(([x0, y0, z0, x1, y1, z1], i) => {
    const dx = x1 - x0, dy = y1 - y0, len = Math.hypot(dx, dy);
    dummy.position.set(0.5 * (x0 + x1), 0.5 * (y0 + y1), z0);
    dummy.rotation.set(0, 0, Math.atan2(dy, dx));
    dummy.scale.set(len + 0.08, 0.24, 0.22);
    dummy.updateMatrix();
    purlinInst.setMatrixAt(i, dummy.matrix);
  });
  purlinInst.instanceMatrix.needsUpdate = true;
  gParadeBase.add(purlinInst);

  // Parade Ring Interior Details (verified from Covered_Parade_Ring_2014.jpg & Parade_Ring_6834953843.jpg)
  // 18 oval-arranged dark-green boxwood hedge planters around the central HKJC grass medallion
  const planterMatrices = [];
  for (let i = 0; i < 18; i++) {
    const a = (i / 18) * Math.PI * 2;
    const px = 1.2 + Math.cos(a) * 19.5;
    const pz = 4.4 + Math.sin(a) * 7.2;
    dummy.position.set(px, 0.92, pz);
    dummy.rotation.set(0, -a, 0);
    dummy.scale.set(1.6, 0.85, 1.05);
    dummy.updateMatrix();
    planterMatrices.push(dummy.matrix.clone());
  }
  const planterInst = new T.InstancedMesh(unitBox, matHedge, planterMatrices.length);
  planterMatrices.forEach((m, i) => planterInst.setMatrixAt(i, m));
  planterInst.instanceMatrix.needsUpdate = true;
  gParadeBase.add(planterInst);

  // Curved white running rail encircling the Parade Ring terracotta horse-walking track
  const prRailPts = [];
  for (let i = 0; i < 40; i++) {
    const a = (i / 40) * Math.PI * 2;
    const ca = Math.cos(a), sa = Math.sin(a);
    const sx = ca >= 0 ? 18.5 + ca * 16.6 : -18.5 + ca * 16.6;
    const sz = sa * 16.6;
    prRailPts.push([1.2 + sx, 4.4 + sz]);
  }
  const prRailInst = new T.InstancedMesh(unitBox, matRailWhite, prRailPts.length);
  prRailPts.forEach(([x0, z0], i) => {
    const [x1, z1] = prRailPts[(i + 1) % prRailPts.length];
    const len = Math.hypot(x1 - x0, z1 - z0);
    dummy.position.set(0.5 * (x0 + x1), 1.38, 0.5 * (z0 + z1));
    dummy.rotation.set(0, -Math.atan2(z1 - z0, x1 - x0), 0);
    dummy.scale.set(len + 0.06, 0.20, 0.16);
    dummy.updateMatrix();
    prRailInst.setMatrixAt(i, dummy.matrix);
  });
  prRailInst.instanceMatrix.needsUpdate = true;
  gParadeBase.add(prRailInst);

  // 14 individual saddling stall recessed dark bays + stone pilasters along NW wall (Z = -16.8)
  const stallInst = new T.InstancedMesh(unitBox, matConcDark, 14);
  for (let i = 0; i < 14; i++) {
    dummy.position.set(-41.5 + i * 6.4, 2.25, -16.65);
    dummy.rotation.set(0, 0, 0);
    dummy.scale.set(4.1, 3.8, 0.65);
    dummy.updateMatrix();
    stallInst.setMatrixAt(i, dummy.matrix);
  }
  stallInst.instanceMatrix.needsUpdate = true;
  gParadeBase.add(stallInst);

  // Permanent yellow & navy HKJC banners flanking the Parade Ring Tote LED screen (Covered_Parade_Ring_2014.jpg)
  const texYellowHkjc = hk.canvas(512, 128, (c, w, h) => {
    c.fillStyle = "#e8c434";
    c.fillRect(0, 0, w, h);
    paintHkjcEmblem(c, 84, h / 2, 42);
    c.fillStyle = "#163366";
    c.font = "bold 30px serif";
    c.textBaseline = "middle";
    c.fillText("香港賽馬會", 148, h / 2 - 14);
    c.font = "bold 20px sans-serif";
    c.fillText("The Hong Kong Jockey Club", 148, h / 2 + 20);
  });
  const matYellowHkjc = new T.MeshStandardMaterial({ map: texYellowHkjc, roughness: 0.44, metalness: 0.08 });
  const leftPRBanner = new T.Mesh(new T.PlaneGeometry(14.5, 3.8), matYellowHkjc);
  leftPRBanner.position.set(-22.5, 8.6, -16.6);
  gParadeBase.add(leftPRBanner);
  const rightPRBanner = new T.Mesh(new T.PlaneGeometry(14.5, 3.8), matHkjcBanner);
  rightPRBanner.position.set(+22.5, 8.6, -16.6);
  gParadeBase.add(rightPRBanner);

  // Slender aluminum PA/lighting stanchion masts lining the Parade Ring viewing rim
  const stanchionInst = new T.InstancedMesh(unitCyl, matSteelGrey, 14);
  for (let i = 0; i < 14; i++) {
    const px = -39 + i * 6.0;
    dummy.position.set(px, 3.4, 21.8);
    dummy.rotation.set(0, 0, 0);
    dummy.scale.set(0.14, 5.2, 0.14);
    dummy.updateMatrix();
    stanchionInst.setMatrixAt(i, dummy.matrix);
  }
  stanchionInst.instanceMatrix.needsUpdate = true;
  gParadeBase.add(stanchionInst);

  // -------------------------------------------------------------------------
  // 3. BLENDER ASSET #3: Grandstands I & II Cantilevered Steel Roof Truss Ribs (x28)
  //    14 ribs along Grandstand I + 14 ribs along Grandstand II (mounted in one InstancedMesh)
  // -------------------------------------------------------------------------
  const ribGeo = window.makeShatinCanopyRib(T);
  const ribMatrices = [];
  // 14 ribs along Grandstand I (X = -46 .. +176, anchored at Z = -1.6 -> nose projects visibly under cantilevered roof!)
  for (let i = 0; i < 14; i++) {
    const rx = -46.0 + i * 17.08;
    dummy.position.set(rx, 27.05, -1.6);
    dummy.rotation.set(0, 0, 0);
    dummy.scale.set(1, 1, 1);
    dummy.updateMatrix();
    ribMatrices.push(dummy.matrix.clone());
  }
  // 14 ribs along Grandstand II (transformed cleanly into Grandstand II's +3.1 deg straight alignment)
  const gs2Mat = new T.Matrix4().compose(
    new T.Vector3(-48.0, 0, 0),
    new T.Quaternion().setFromAxisAngle(new T.Vector3(0, 1, 0), STRAIGHT_ROT),
    new T.Vector3(1, 1, 1)
  );
  for (let i = 0; i < 14; i++) {
    const localX = -238.0 + i * 17.54;
    dummy.position.set(localX, 26.65, -0.6);
    dummy.rotation.set(0, 0, 0);
    dummy.scale.set(1, 1, 1);
    dummy.updateMatrix();
    ribMatrices.push(gs2Mat.clone().multiply(dummy.matrix));
  }
  const ribInst = new T.InstancedMesh(ribGeo, matCanopySteel, ribMatrices.length);
  ribInst.name = "shatin_grandstand_canopy_ribs";
  ribMatrices.forEach((m, i) => ribInst.setMatrixAt(i, m));
  ribInst.instanceMatrix.needsUpdate = true;
  gGrandstands.add(ribInst);

  // Close-up trackside apron details: Iconic checkered royal-blue & golden-yellow seating blocks (Southeast_Panorama.JPG!)
  // Plus stainless steel perimeter handrails along both Grandstands I & II trackside aprons
  const seatBlocks = [];
  for (let b = 0; b < 8; b++) {
    const bx = -22 + b * 24.5;
    seatBlocks.push([gs1, bx, 1.0, 34.0, b % 3 === 0 ? matSeatYellow : matSeatBlue]);
    seatBlocks.push([gs1, bx + 9.0, 1.0, 34.0, matSeatBlue]);
  }
  for (let b = 0; b < 9; b++) {
    const bx = -224 + b * 24.5;
    seatBlocks.push([gs2, bx, 1.0, 35.0, b % 2 === 0 ? matSeatBlue : matSeatYellow]);
    seatBlocks.push([gs2, bx + 9.5, 1.0, 35.0, matSeatBlue]);
  }
  const blueSeatMats = [], yellowSeatMats = [];
  seatBlocks.forEach(([parent, x, y, z, mat]) => {
    for (let r = 0; r < 4; r++) {
      dummy.position.set(x, y + 0.15, z - 4.5 + r * 2.8);
      dummy.rotation.set(0, 0, 0);
      dummy.scale.set(7.4, 0.72, 1.15);
      dummy.updateMatrix();
      const worldM = parent === gs2 ? gs2Mat.clone().multiply(dummy.matrix) : dummy.matrix.clone();
      (mat === matSeatYellow ? yellowSeatMats : blueSeatMats).push(worldM);
    }
  });
  const blueApronSeats = new T.InstancedMesh(unitBox, matSeatBlue, blueSeatMats.length);
  blueSeatMats.forEach((m, i) => blueApronSeats.setMatrixAt(i, m));
  blueApronSeats.instanceMatrix.needsUpdate = true;
  const yellowApronSeats = new T.InstancedMesh(unitBox, matSeatYellow, yellowSeatMats.length);
  yellowSeatMats.forEach((m, i) => yellowApronSeats.setMatrixAt(i, m));
  yellowApronSeats.instanceMatrix.needsUpdate = true;
  gGrandstands.add(blueApronSeats, yellowApronSeats);

  // Galvanized steel trackside promenade railings along Grandstands I & II apron edge
  addBox(gs1, 212, 0.16, 0.16, 55.0, 1.55, 48.2, matSteelGrey);
  addBox(gs1, 212, 0.12, 0.12, 55.0, 1.05, 48.2, matSteelGrey);
  addBox(gs2, 242, 0.16, 0.16, -124.0, 1.55, 49.8, matSteelGrey);
  addBox(gs2, 242, 0.12, 0.12, -124.0, 1.05, 49.8, matSteelGrey);

  // Subtle vertical curtain-wall mullions across Grandstand I & II cantilevered viewing decks
  const mullionMats = [];
  for (let i = 0; i < 36; i++) {
    const mx = -44 + i * 6.4;
    dummy.position.set(mx, 18.2, 10.6);
    dummy.rotation.set(0, 0, 0);
    dummy.scale.set(0.18, 15.8, 0.24);
    dummy.updateMatrix();
    mullionMats.push(dummy.matrix.clone());
  }
  for (let i = 0; i < 36; i++) {
    const mx = -236 + i * 6.4;
    dummy.position.set(mx, 18.2, 11.6);
    dummy.rotation.set(0, 0, 0);
    dummy.scale.set(0.18, 15.8, 0.24);
    dummy.updateMatrix();
    mullionMats.push(gs2Mat.clone().multiply(dummy.matrix));
  }
  const mullionInst = new T.InstancedMesh(unitBox, matConcMid, mullionMats.length);
  mullionMats.forEach((m, i) => mullionInst.setMatrixAt(i, m));
  mullionInst.instanceMatrix.needsUpdate = true;
  gGrandstands.add(mullionInst);

  // -------------------------------------------------------------------------
  // 4. BLENDER ASSET #4: Iconic Arched Yellow Winning Post Arch & Finish Line Post (x1)
  //    Verified against Sha_Tin_Racecourse_Display_2014.jpg
  // -------------------------------------------------------------------------
  const archGeo = window.makeShatinWinningArch(T);
  const archMesh = new T.Mesh(archGeo, matYellowArch);
  archMesh.name = "shatin_winning_post_arch";
  gWinPost.add(archMesh);

  // Permanent curved bilingual lettering overlaid cleanly on the front (-Z) face of the yellow Winning Post Arch!
  const texWinArchText = hk.canvas(1024, 512, (c, w, h) => {
    c.clearRect(0, 0, w, h);
    const cx = w / 2, cy = h - 28;
    const rad = 398;
    // Draw navy lettering curving cleanly along the semi-circular yellow arch band
    c.fillStyle = "#163366";
    c.font = "bold 46px serif";
    c.textAlign = "center";
    c.textBaseline = "middle";
    const text = "Sha Tin Racecourse   沙 田 馬 場   香 港 賽 馬 會";
    const chars = [...text];
    const startAng = Math.PI * 0.94;
    const endAng = Math.PI * 0.06;
    chars.forEach((ch, idx) => {
      const t = idx / Math.max(1, chars.length - 1);
      const ang = startAng + (endAng - startAng) * t;
      c.save();
      c.translate(cx + Math.cos(ang) * rad, cy - Math.sin(ang) * rad);
      c.rotate(Math.PI / 2 - ang);
      c.fillText(ch, 0, 0);
      c.restore();
    });
  });
  const matWinArchText = new T.MeshStandardMaterial({
    map: texWinArchText,
    transparent: true,
    alphaTest: 0.25,
    roughness: 0.40,
    metalness: 0.08,
  });
  const archTextPlane = new T.Mesh(new T.PlaneGeometry(13.2, 6.6), matWinArchText);
  archTextPlane.position.set(0, 4.45, -0.34);
  archTextPlane.rotation.y = Math.PI; // faces -Z toward Grandstand I!
  gWinPost.add(archTextPlane);

  // Sculpted HKJC Medallion face applied cleanly to both faces of the Winning Post medallion disc (X=-1.55, Y=4.92)
  const wpMedFront = new T.Mesh(new T.CircleGeometry(0.98, 24), matHkjcMedallion);
  wpMedFront.position.set(-1.55, 4.92, -0.23);
  wpMedFront.rotation.y = Math.PI;
  const wpMedBack = new T.Mesh(new T.CircleGeometry(0.98, 24), matHkjcMedallion);
  wpMedBack.position.set(-1.55, 4.92, +0.23);
  gWinPost.add(wpMedFront, wpMedBack);

  // Marigold floral display bed & royal-blue permanent rail signage ("www.hkjc.com") right beside Winning Post!
  const matFloral = new T.MeshStandardMaterial({ color: "#d6522a", roughness: 0.88, metalness: 0.0 });
  addBox(gWinPost, 8.6, 0.52, 1.8, 0, 0.26, -0.95, matFloral);
  const texHkjcRail = hk.canvas(512, 64, (c, w, h) => {
    c.fillStyle = "#1a4ba0";
    c.fillRect(0, 0, w, h);
    c.fillStyle = "#ffffff";
    c.font = "bold 36px sans-serif";
    c.textAlign = "center";
    c.textBaseline = "middle";
    c.fillText("www.hkjc.com", w / 2, h / 2);
  });
  const matHkjcRail = new T.MeshStandardMaterial({ map: texHkjcRail, roughness: 0.45, metalness: 0.08 });
  for (const rx of [-12.0, +12.0]) {
    const rb = new T.Mesh(new T.PlaneGeometry(11.0, 1.15), matHkjcRail);
    rb.position.set(rx, 0.88, -1.6);
    rb.rotation.y = Math.PI;
    gWinPost.add(rb);
  }
  // Crisp white finish line stripe across the 30.5 m Outer Turf Track dead-aligned with Winning Post (X = 118.0 m!)
  const finishLine = new T.Mesh(new T.PlaneGeometry(0.45, 30.5), matRailWhite);
  finishLine.rotation.x = -Math.PI / 2;
  finishLine.position.set(0, 0.14, -15.2);
  gWinPost.add(finishLine);

  // -------------------------------------------------------------------------
  // 5. BLENDER ASSET #5: 70.4 m Mitsubishi Diamond Vision Architectural Monolith (x1)
  //    Verified against Sha_Tin_Racecourse_Display_2014.jpg & HKIR_2023.jpg
  // -------------------------------------------------------------------------
  const toteGeo = window.makeShatinToteFrame(T);
  const toteMesh = new T.Mesh(toteGeo, matConcWhite);
  toteMesh.name = "shatin_diamond_vision_frame";
  gDiamond.add(toteMesh);

  // Ceremonial racecourse flags fluttering atop the 5 sculpted Diamond Vision roof flagpoles
  const flagColors = ["#c8102e", "#18336b", "#e8c234", "#c8102e", "#18336b"];
  [-18, -9, 0, 9, 18].forEach((fx, i) => {
    const fMat = new T.MeshStandardMaterial({ color: flagColors[i], roughness: 0.72, metalness: 0.04, side: T.DoubleSide });
    addBox(gDiamond, 2.6, 1.55, 0.08, fx + 1.35, 18.6, 0.4, fMat);
  });

  // -------------------------------------------------------------------------
  // 6. BLENDER ASSET #6: Dark-Green Steel Lattice Stewards' Patrol / Camera Towers (x4)
  //    Verified against Royal_Ascot.JPG, Sha_Tin_Racecourse_23-10-2022_1_.jpg & Penfold_Park_Overview_2009.jpg
  // -------------------------------------------------------------------------
  const patrolGeo = window.makeShatinPatrolTower(T);
  const patrolSites = [
    [-168, 95, 0.1],    // Home straight SW patrol tower
    [256, 134, -0.75],  // NE bend patrol tower
    [138, 356, 3.1],    // Back straight patrol tower (seen clearly in Penfold_Park_Overview_2009.jpg!)
    [-405, 114, 0.05],  // 1000 m straight course patrol tower (seen in Sha_Tin_Racecourse_23-10-2022_1_.jpg!)
  ];
  const patrolInst = new T.InstancedMesh(patrolGeo, matPatrolGreen, patrolSites.length);
  patrolInst.name = "shatin_stewards_patrol_towers";
  const patrolGlassInst = new T.InstancedMesh(unitBox, matDarkGlass, patrolSites.length);
  patrolSites.forEach(([px, pz, yaw], i) => {
    dummy.position.set(px, 0, pz);
    dummy.rotation.set(0, yaw, 0);
    dummy.scale.set(1, 1, 1);
    dummy.updateMatrix();
    patrolInst.setMatrixAt(i, dummy.matrix);

    dummy.position.set(px, 13.52, pz);
    dummy.rotation.set(0, yaw, 0);
    dummy.scale.set(2.86, 1.28, 2.86);
    dummy.updateMatrix();
    patrolGlassInst.setMatrixAt(i, dummy.matrix);
  });
  patrolInst.instanceMatrix.needsUpdate = true;
  patrolGlassInst.instanceMatrix.needsUpdate = true;
  gScoreboards.add(patrolInst, patrolGlassInst);

  // -------------------------------------------------------------------------
  // 7. 15-Stall Mobile Starting Gate (verified in Sha_Tin_Racecourse_11-03-2023.jpg!)
  //    Parked cleanly on the SW turf straight staging lane (X = -262, Z = 86.5)
  // -------------------------------------------------------------------------
  const gGate = new T.Group();
  gGate.position.set(-262, 0.10, 86.5);
  gGate.rotation.y = STRAIGHT_ROT + Math.PI / 2;
  // White steel gantry frame + navy blue top header reading 香港賽馬會 The Hong Kong Jockey Club
  addBox(gGate, 18.2, 0.95, 2.8, 0, 3.35, 0, matHkjcNavy);
  addBox(gGate, 0.45, 3.6, 2.9, -9.1, 1.8, 0, matRailWhite);
  addBox(gGate, 0.45, 3.6, 2.9, +9.1, 1.8, 0, matRailWhite);
  const gateBanner = new T.Mesh(new T.PlaneGeometry(17.6, 0.86), matHkjcBanner);
  gateBanner.position.set(0, 3.35, 1.44);
  gGate.add(gateBanner);
  // 15 individual dark-green starting stall partitions
  for (let st = 0; st < 15; st++) {
    const sx = -8.4 + st * 1.2;
    addBox(gGate, 0.14, 2.25, 2.5, sx, 1.25, 0, matPatrolGreen);
    addBox(gGate, 1.05, 0.42, 0.14, sx + 0.6, 2.65, 1.35, matRailWhite);
  }
  gTracks.add(gGate);

  // -------------------------------------------------------------------------
  // 8. PENFOLD PARK CLOSE-UP LANDMARKS (verified from Penfold_Park_Lake_View_2010.jpg & Overview_2009.jpg)
  //    - 2008 Beijing Olympic Equestrian Rings sculpture rising above the South Lake
  //    - Twin yellow-tiled Chinese park gazebos along the lakeside promenade
  //    - North Lake glistening fountain spray jet
  //    - White equestrian fencing around the 3 Olympic sand arenas + tall Royal Palms
  // -------------------------------------------------------------------------
  // Iconic 5 interlaced Olympic Rings sculpture standing on white steel pilings in Penfold Park South Lake!
  const gRings = new T.Group();
  gRings.position.set(-108, 0.16, 266);
  gRings.rotation.y = -0.35;
  gRings.scale.set(1.32, 1.32, 1.32);
  const ringSpecs = [
    [-3.3, 4.4, "#0072c6"], // Blue
    [0.0, 4.4, "#1e2226"],  // Black
    [3.3, 4.4, "#df0024"],  // Red
    [-1.65, 2.9, "#f4c300"], // Yellow
    [1.65, 2.9, "#009f3d"],  // Green
  ];
  const oRingGeo = new T.TorusGeometry(1.42, 0.17, 10, 28);
  ringSpecs.forEach(([rx, ry, col]) => {
    const rm = new T.Mesh(oRingGeo, new T.MeshStandardMaterial({ color: col, roughness: 0.34, metalness: 0.25 }));
    rm.position.set(rx, ry, 0);
    gRings.add(rm);
  });
  addBox(gRings, 0.24, 3.0, 0.24, -1.65, 1.5, 0, matRailWhite);
  addBox(gRings, 0.24, 3.0, 0.24, +1.65, 1.5, 0, matRailWhite);
  addBox(gRings, 6.4, 0.22, 1.4, 0, 1.05, 0, matRailWhite);
  gPenfold.add(gRings);

  // Twin Chinese Yellow-Tiled Park Gazebos beside the South Lake (Penfold_Park_Lake_View_2010.jpg)
  const gazeboRoofGeo = new T.ConeGeometry(4.2, 2.2, 4);
  gazeboRoofGeo.rotateY(Math.PI / 4);
  for (const [gx, gz] of [[-144, 232], [-134, 229]]) {
    const gzGrp = new T.Group();
    gzGrp.position.set(gx, 0.12, gz);
    addBox(gzGrp, 5.2, 0.35, 5.2, 0, 0.18, 0, matConcLight);
    for (const sx of [-2.0, 2.0]) {
      for (const sz of [-2.0, 2.0]) {
        addBox(gzGrp, 0.28, 3.2, 0.28, sx, 1.75, sz, matSaddleStone);
      }
    }
    const roof = new T.Mesh(gazeboRoofGeo, matGazeboTile);
    roof.position.set(0, 4.35, 0);
    gzGrp.add(roof);
    gPenfold.add(gzGrp);
  }

  // North Lake Fountain Spray Jet (seen in Penfold_Park_Overview_2009.jpg)
  const matSpray = new T.MeshStandardMaterial({
    color: "#e6f5fa",
    roughness: 0.25,
    metalness: 0.05,
    transparent: true,
    opacity: 0.72,
  });
  const sprayCone = new T.Mesh(new T.CylinderGeometry(0.28, 1.85, 7.2, 12), matSpray);
  sprayCone.position.set(48, 3.7, 179);
  gPenfold.add(sprayCone);

  // Tall Tropical Royal Palms flanking Penfold Park lakeside lawns (Penfold_Park_Lake_View_2010.jpg)
  const palmSpots = [
    [-122, 235], [-114, 232], [-104, 234], [-64, 228], [-52, 232],
    [16, 172], [32, 166], [62, 164], [78, 168], [202, 22], [192, 16],
  ];
  const palmTrunkInst = new T.InstancedMesh(unitCyl, matConcMid, palmSpots.length);
  const palmFrondInst = new T.InstancedMesh(hk.spray(7810, 22), matFoliageLush, palmSpots.length * 2);
  palmSpots.forEach(([px, pz], i) => {
    const ph = 11.0 + (i % 4) * 1.4;
    dummy.position.set(px, ph * 0.5, pz);
    dummy.rotation.set(0.03 * ((i % 3) - 1), i * 1.2, 0.02);
    dummy.scale.set(0.22, ph, 0.22);
    dummy.updateMatrix();
    palmTrunkInst.setMatrixAt(i, dummy.matrix);

    for (let k = 0; k < 2; k++) {
      dummy.position.set(px, ph + 0.2 + k * 0.5, pz);
      dummy.rotation.set(0, i * 1.5 + k * 1.1, 0);
      dummy.scale.set(2.8, 1.5, 2.8);
      dummy.updateMatrix();
      palmFrondInst.setMatrixAt(i * 2 + k, dummy.matrix);
    }
  });
  palmTrunkInst.instanceMatrix.needsUpdate = true;
  palmFrondInst.instanceMatrix.needsUpdate = true;
  gPenfold.add(palmTrunkInst, palmFrondInst);

  // Contact shadows grounding key architectural plinths cleanly
  hk.contact(gDiamond, 0, 0.04, 0, 76, 6.2, 0.34);
  hk.contact(gWinPost, 0, 0.04, 0, 12.6, 3.0, 0.32);

  return {
    setNight(night) {
      // Subtle emissive highlight on Parade Ring overhead light rings during night racing
      matYellowArch.emissive?.set(night ? "#3a2e08" : "#000000");
    },
  };
};
