// Close-up & viewer architectural details + all 5 Blender 5.2.6 LTS sculpted meshes for CUHK.
// Loaded on demand only for mapExterior and viewer (never downloaded for distant "map").
window.buildCUHKClose = function (ctx) {
  const { T, hk, fx, fz, groups, mats, constants, addBox, boxGeo, lushCrownGeo } = ctx;
  const { gTerrain, gMall, gForum, gHarmLocal, gNight } = groups;
  const {
    matConcLight, matGranite, matBronze, matSteel, matGlass, matCanopyGlass,
    matHarmonyWater, matFoliageLush, matBark, matGlowWarm, matGlowCool,
  } = mats;
  const { FORUM_Y, GATE_X, GATE_Z, LIB_X, LIB_Z, SCI_X, SCI_Z } = constants;

  // -------------------------------------------------------------------------
  // 1. BLENDER SCULPTURE #1: Ju Ming's "Gate of Wisdom" (仲門, 1986/1987)
  // -------------------------------------------------------------------------
  const PODIUM_TOP = FORUM_Y + 0.68;
  const gateGeo = window.makeCuhkGateOfWisdom(T);
  const gateMesh = new T.Mesh(gateGeo, matBronze);
  gateMesh.name = "cuhk_gate_of_wisdom_bronze";
  gateMesh.position.set(GATE_X, PODIUM_TOP, GATE_Z);
  gForum.add(gateMesh);
  hk.contact(gForum, GATE_X, PODIUM_TOP + 0.015, GATE_Z - 1.95, 2.2, 2.2, 0.36);
  hk.contact(gForum, GATE_X, PODIUM_TOP + 0.015, GATE_Z + 1.95, 2.2, 2.2, 0.36);

  // Bronze title plaque pedestal beside Gate of Wisdom
  addBox(gForum, 0.42, 0.78, 0.68, GATE_X + 2.8, PODIUM_TOP + 0.39, GATE_Z + 4.4, matGranite);
  hk.lettering(gForum, "仲 門  GATE OF WISDOM", 0.62, 0.14, GATE_X + 3.03, PODIUM_TOP + 0.62, GATE_Z + 4.4, Math.PI / 2, "#f0d696", "Georgia");

  // -------------------------------------------------------------------------
  // 2. BLENDER SCULPTURE #2: University Library Cantilevered Trapezoidal Sun-Breaker Fins (96 instances)
  //    Calibrated 1:1 against compare-library-gate.jpg (height 1.34x -> 10.88 m tall crown!)
  // -------------------------------------------------------------------------
  const finGeo = window.makeCuhkLibraryFin(T);
  const lx = LIB_X, lz = LIB_Z, finY = FORUM_Y + 10.95;
  const finMatrices = [];
  const dummy = new T.Object3D();

  for (let i = 0; i < 22; i++) {
    const fzOff = lz - 18.06 + i * 1.72;
    dummy.position.set(lx + 22.0, finY, fzOff);
    dummy.rotation.set(0, -Math.PI / 2, 0);
    dummy.scale.set(1, 1.34, 1);
    dummy.updateMatrix();
    finMatrices.push(dummy.matrix.clone());
    dummy.position.set(lx - 22.0, finY, fzOff);
    dummy.rotation.set(0, Math.PI / 2, 0);
    dummy.updateMatrix();
    finMatrices.push(dummy.matrix.clone());
  }
  for (let i = 0; i < 26; i++) {
    const fxOff = lx - 21.50 + i * 1.72;
    dummy.position.set(fxOff, finY, lz - 18.7);
    dummy.rotation.set(0, 0, 0);
    dummy.scale.set(1, 1.34, 1);
    dummy.updateMatrix();
    finMatrices.push(dummy.matrix.clone());
    dummy.position.set(fxOff, finY, lz + 18.7);
    dummy.rotation.set(0, Math.PI, 0);
    dummy.updateMatrix();
    finMatrices.push(dummy.matrix.clone());
  }
  const finInst = new T.InstancedMesh(finGeo, matConcLight, finMatrices.length);
  finInst.name = "cuhk_library_sun_fins";
  finMatrices.forEach((m, idx) => finInst.setMatrixAt(idx, m));
  finInst.instanceMatrix.needsUpdate = true;
  gMall.add(finInst);

  // Permanent red-brown University Library facade lettering centered cleanly on the wide solid concrete pier (zero window overlap!)
  hk.lettering(gMall, "大 學 圖 書 館", 4.6, 0.78, fx(-213.70), FORUM_Y + 4.45, lz + 7.25, Math.PI / 2, "#6d2e28", "serif");
  hk.lettering(gMall, "UNIVERSITY LIBRARY", 4.6, 0.40, fx(-213.70), FORUM_Y + 3.72, lz + 7.25, Math.PI / 2, "#542a25", "sans-serif");

  // -------------------------------------------------------------------------
  // 3. BLENDER SCULPTURE #3: Science Centre Radial Folded-Plate Lecture Theatre Fan Roof ("飯煲")
  // -------------------------------------------------------------------------
  const fanGeo = window.makeCuhkScienceFan(T);
  const fanMesh = new T.Mesh(fanGeo, matConcLight);
  fanMesh.name = "cuhk_science_fan_roof";
  fanMesh.position.set(SCI_X, 4.55, SCI_Z);
  gMall.add(fanMesh);

  // -------------------------------------------------------------------------
  // 4. BLENDER SCULPTURE #4: Pavilion of Harmony Ancient Multi-Stem Banyan Trunk & Aerial Roots
  //    Seated inside the semicircular tree-pit integrated into the southern walkway (pitCZ = 2.05)
  // -------------------------------------------------------------------------
  const pitCX = 1.15, pitCZ = 2.05;
  const banyanGeo = window.makeCuhkHarmonyBanyan(T);
  const banyanMesh = new T.Mesh(banyanGeo, matBark);
  banyanMesh.name = "cuhk_harmony_banyan_trunk";
  banyanMesh.position.set(pitCX, 0.0, pitCZ);
  gHarmLocal.add(banyanMesh);

  const banyanLeafClusters = [
    [pitCX - 1.4, 6.7, pitCZ - 1.6, 3.4, 2.2, 3.0],
    [pitCX + 1.4, 7.1, pitCZ - 2.2, 3.6, 2.3, 3.2],
    [pitCX - 3.6, 6.3, pitCZ - 1.2, 3.0, 1.9, 2.6],
    [pitCX + 3.4, 6.5, pitCZ - 0.5, 3.0, 1.9, 2.6],
    [pitCX + 0.1, 8.3, pitCZ - 0.7, 3.5, 2.2, 3.2],
    [pitCX - 1.8, 6.1, pitCZ + 1.4, 2.8, 1.8, 2.6],
    [pitCX + 2.0, 6.2, pitCZ + 2.0, 2.8, 1.8, 2.6],
  ];
  const banyanCanopy = new T.InstancedMesh(lushCrownGeo, matFoliageLush, banyanLeafClusters.length);
  banyanLeafClusters.forEach(([x, y, z, sx, sy, sz], i) => {
    dummy.position.set(x, y, z);
    dummy.scale.set(sx, sy, sz);
    dummy.rotation.set(0, i * 1.1, 0);
    dummy.updateMatrix();
    banyanCanopy.setMatrixAt(i, dummy.matrix);
  });
  banyanCanopy.instanceMatrix.needsUpdate = true;
  gHarmLocal.add(banyanCanopy);

  // -------------------------------------------------------------------------
  // 5. BLENDER SCULPTURE #5: Pavilion of Harmony Cantilevered Steel Pergola Frame
  //    Open 5-column steel shelter; bamboo sits strictly BEHIND the rear fascia (bx <= -9.85, zero clipping!)
  // -------------------------------------------------------------------------
  const pavGeo = window.makeCuhkHarmonyPavilion(T);
  const pavMesh = new T.Mesh(pavGeo, matSteel);
  pavMesh.name = "cuhk_harmony_pavilion_frame";
  pavMesh.position.set(-7.95, 0.0, 0.4);
  gHarmLocal.add(pavMesh);

  const glassCanopy = new T.Mesh(boxGeo(2.85, 0.04, 11.45), matCanopyGlass);
  glassCanopy.position.set(-7.80, 3.16, 0.4);
  glassCanopy.rotation.z = 0.055;
  gHarmLocal.add(glassCanopy);

  // Feathery Asian bamboo grove strictly behind the rear eaves fascia (x <= -9.85 -> 1.1 m clear of H-columns & bench!)
  const bambooCount = 32;
  const stalkGeo = new T.CylinderGeometry(0.025, 0.035, 3.8, 5);
  const stalkMat = new T.MeshStandardMaterial({ color: "#5e8040", roughness: 0.70, metalness: 0.02 });
  const bambooLeafMat = new T.MeshStandardMaterial({ color: "#446e33", roughness: 0.86, metalness: 0.0, vertexColors: true, side: T.DoubleSide });
  const bambooStalks = new T.InstancedMesh(stalkGeo, stalkMat, bambooCount);
  const bambooLeaves = new T.InstancedMesh(hk.spray(8801, 26), bambooLeafMat, bambooCount * 2);
  for (let i = 0; i < bambooCount; i++) {
    const bz = -5.0 + (i / (bambooCount - 1)) * 10.8;
    const bx = -10.35 + ((i * 37) % 4) * 0.14; // strictly in [-10.35, -9.93] behind rear fascia (-9.17)!
    const bh = 2.9 + ((i * 19) % 7) * 0.22;
    dummy.position.set(bx, bh / 2, bz);
    dummy.scale.set(1, bh / 3.8, 1);
    dummy.rotation.set(((i % 3) - 1) * 0.04, i * 0.8, 0.02);
    dummy.updateMatrix();
    bambooStalks.setMatrixAt(i, dummy.matrix);

    dummy.position.set(bx, bh * 0.64, bz);
    dummy.scale.set(0.36, 0.78, 0.56);
    dummy.rotation.set(0, i * 1.4, 0);
    dummy.updateMatrix();
    bambooLeaves.setMatrixAt(i * 2, dummy.matrix);

    dummy.position.set(bx - 0.04, bh * 0.90, bz);
    dummy.scale.set(0.40, 0.86, 0.62);
    dummy.rotation.set(0, i * 2.1 + 1.0, 0);
    dummy.updateMatrix();
    bambooLeaves.setMatrixAt(i * 2 + 1, dummy.matrix);
  }
  bambooStalks.instanceMatrix.needsUpdate = true;
  bambooLeaves.instanceMatrix.needsUpdate = true;
  gHarmLocal.add(bambooStalks, bambooLeaves);

  // Double-faced engraved 合一亭 stele lettering (visible from BOTH the pool/NE view and SW entry path!)
  const steleAngle = -0.35;
  const sn = Math.sin(steleAngle), cs = Math.cos(steleAngle);
  // Pool-facing (-Z local, rotated by -0.35 -> facing NNE toward pool & camera!)
  hk.lettering(gHarmLocal, "合 一 亭", 1.5, 0.36, -7.6 - 0.23 * sn, 1.08, 5.8 - 0.23 * cs, steleAngle + Math.PI, "#e5e1d5", "serif");
  hk.lettering(gHarmLocal, "PAVILION OF HARMONY", 1.6, 0.16, -7.6 - 0.23 * sn, 0.72, 5.8 - 0.23 * cs, steleAngle + Math.PI, "#cfcbb8", "sans-serif");
  // Entry-facing (+Z local)
  hk.lettering(gHarmLocal, "合 一 亭", 1.5, 0.36, -7.6 + 0.23 * sn, 1.08, 5.8 + 0.23 * cs, steleAngle, "#e5e1d5", "serif");
  hk.lettering(gHarmLocal, "PAVILION OF HARMONY", 1.6, 0.16, -7.6 + 0.23 * sn, 0.72, 5.8 + 0.23 * cs, steleAngle, "#cfcbb8", "sans-serif");

  // -------------------------------------------------------------------------
  // 6. EXTRA ARCHITECTURAL DETAILS: Sui Loong Pao slit windows, Forum & Mall lamp posts, Night lighting
  // -------------------------------------------------------------------------
  const slpWinPositions = [];
  for (let i = 0; i < 10; i++) {
    if (i === 5) continue;
    slpWinPositions.push([fx(-157.7), 5.8, fz(53.5 + i * 1.95), 0.45, 1.9, 0.68]);
  }
  for (let i = 0; i < 8; i++) {
    slpWinPositions.push([fx(-157.7), 9.4, fz(54.0 + i * 2.25), 0.45, 1.9, 0.78]);
  }
  for (let i = 0; i < 5; i++) {
    slpWinPositions.push([fx(-157.7), 12.9, fz(55.0 + i * 3.6), 0.45, 1.85, 1.55]);
  }
  for (const [x, y, z, w, h, d] of slpWinPositions) {
    addBox(gMall, w, h, d, x, y, z, matGlass);
    addBox(gMall, 0.35, 0.25, d + 0.35, x - 0.12, y + h / 2 + 0.12, z, matConcLight);
  }

  // Modernist twin-globe black lamp posts flanking University Forum & Gate of Wisdom
  const forumLamps = [
    [fx(-198.5), FORUM_Y, fz(80.5)], [fx(-198.5), FORUM_Y, fz(99.5)],
    [fx(-175.5), FORUM_Y, fz(79.0)], [fx(-175.5), FORUM_Y, fz(100.5)],
  ];
  const globeGeo = new T.SphereGeometry(0.24, 10, 8);
  const poleGeo = new T.CylinderGeometry(0.06, 0.08, 4.2, 8);
  const matPole = new T.MeshStandardMaterial({ color: "#222528", roughness: 0.55, metalness: 0.6 });
  const matGlobeDay = new T.MeshStandardMaterial({ color: "#ecebe4", roughness: 0.22, metalness: 0.05 });

  for (const [px, py, pz] of forumLamps) {
    const pole = new T.Mesh(poleGeo, matPole);
    pole.position.set(px, py + 2.1, pz);
    gForum.add(pole);
    addBox(gForum, 0.08, 0.08, 0.88, px, py + 4.18, pz, matPole);
    for (const off of [-0.42, 0.42]) {
      const g = new T.Mesh(globeGeo, matGlobeDay);
      g.position.set(px, py + 4.44, pz + off);
      gForum.add(g);
      const gn = new T.Mesh(globeGeo, matGlowWarm);
      gn.position.set(px, py + 4.44, pz + off);
      gn.scale.setScalar(1.06);
      gNight.add(gn);
    }
  }

  // Single-globe modernist lamp posts lining both sides of University Mall
  const mallLampCoords = [];
  for (let mx = -152; mx <= 56; mx += 18) {
    mallLampCoords.push([fx(mx), 0.14, fz(77.6)], [fx(mx), 0.14, fz(99.2)]);
  }
  const mPoleInst = new T.InstancedMesh(new T.CylinderGeometry(0.05, 0.07, 3.7, 6), matPole, mallLampCoords.length);
  const mGlobeInst = new T.InstancedMesh(globeGeo, matGlobeDay, mallLampCoords.length);
  const mGlowInst = new T.InstancedMesh(globeGeo, matGlowWarm, mallLampCoords.length);
  mallLampCoords.forEach(([x, y, z], i) => {
    dummy.position.set(x, y + 1.85, z);
    dummy.scale.set(1, 1, 1);
    dummy.rotation.set(0, 0, 0);
    dummy.updateMatrix();
    mPoleInst.setMatrixAt(i, dummy.matrix);
    dummy.position.set(x, y + 3.82, z);
    dummy.updateMatrix();
    mGlobeInst.setMatrixAt(i, dummy.matrix);
    dummy.scale.setScalar(1.08);
    dummy.updateMatrix();
    mGlowInst.setMatrixAt(i, dummy.matrix);
  });
  mPoleInst.instanceMatrix.needsUpdate = true;
  mGlobeInst.instanceMatrix.needsUpdate = true;
  mGlowInst.instanceMatrix.needsUpdate = true;
  gTerrain.add(mPoleInst, mGlobeInst);
  gNight.add(mGlowInst);

  // Warm illuminated architectural windows & reading floors for the dedicated "night" view
  addBox(gNight, 0.35, 4.3, 10.2, fx(-217.65), FORUM_Y + 2.55, LIB_Z, matGlowWarm);
  for (let i = 0; i < 21; i++) {
    const wz = LIB_Z - 17.20 + i * 1.72;
    addBox(gNight, 0.16, 3.1, 0.34, LIB_X + 22.05, FORUM_Y + 13.9, wz, matGlowWarm);
    addBox(gNight, 0.16, 3.1, 0.34, LIB_X + 22.05, FORUM_Y + 18.8, wz, matGlowWarm);
  }
  addBox(gNight, 72.4, 2.0, 17.85, fx(-250.3), FORUM_Y + 6.0, fz(62.8), matGlowWarm);
  addBox(gNight, 72.4, 2.0, 17.85, fx(-250.3), FORUM_Y + 10.1, fz(62.8), matGlowCool);
  addBox(gNight, 72.4, 2.0, 17.85, fx(-250.3), FORUM_Y + 14.2, fz(62.8), matGlowWarm);
  addBox(gNight, 32.7, 1.9, 29.8, fx(-270.7), FORUM_Y + 33.8, fz(89.66), matGlowWarm);
  const harmNightBar = new T.Mesh(boxGeo(0.22, 0.08, 10.2), matGlowWarm);
  harmNightBar.position.set(-7.9, 3.04, 0.4);
  harmNightBar.visible = false;
  gHarmLocal.add(harmNightBar);

  return {
    setNight(night) {
      harmNightBar.visible = night;
      matHarmonyWater.color.set(night ? "#466375" : "#c6dce8");
    },
  };
};
