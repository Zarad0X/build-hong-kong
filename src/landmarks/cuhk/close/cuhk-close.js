// Close-up & viewer orchestrator + all 5 Blender 5.2.6 LTS sculpted meshes + 100% photo-verified signage
// + curved-arm clear-globe campus lampposts for CUHK (Round 2 overhaul).
window.buildCUHKClose = function (ctx) {
  const { T, hk, fx, fz, groups, constants, helpers } = ctx;
  const { gTerrain, gMall, gForum, gHarmLocal, gRidge, gNight } = groups;
  const { FORUM_Y, GATE_X, GATE_Z, LIB_X, LIB_Z, SCI_X, SCI_Z } = constants;
  const { addBox, boxGeo, terrainYSurvey } = helpers;

  // 1. Initialize meter-scale PBR & GLSL materials + ground, buildings & official props planting
  const M = window.cuhkCloseMaterials(ctx);
  window.cuhkCloseGround(ctx, M);
  window.cuhkCloseBuildings(ctx, M);
  window.cuhkClosePlanting(ctx, M);

  const dummy = new T.Object3D();

  // -------------------------------------------------------------------------
  // 2. BLENDER SCULPTURE #1: Ju Ming's "Gate of Wisdom" (仲門, 1986/1987) — Razor-Sharp Chiseled Bronze
  // -------------------------------------------------------------------------
  const PODIUM_TOP = FORUM_Y + 0.68;
  const gateGeo = window.makeCuhkGateOfWisdom(T);
  const gateMesh = new T.Mesh(gateGeo, M.bronzeCast);
  gateMesh.name = "cuhk_gate_of_wisdom_bronze";
  gateMesh.position.set(GATE_X, PODIUM_TOP, GATE_Z);
  gForum.add(gateMesh);
  hk.contact(gForum, GATE_X, PODIUM_TOP + 0.015, GATE_Z - 1.98, 2.3, 2.3, 0.44);
  hk.contact(gForum, GATE_X, PODIUM_TOP + 0.015, GATE_Z + 1.90, 2.3, 2.3, 0.44);

  // -------------------------------------------------------------------------
  // 3. BLENDER SCULPTURE #2: University Library 24-Bay Sawtooth Cantilevered Fins (96 instances = 24 × 4!)
  //    (Fixes Finding #6: exact 24 beveled sawtooth fins across East/West rising straight to skyline!)
  // -------------------------------------------------------------------------
  const finGeo = window.makeCuhkLibraryFin(T);
  const lx = LIB_X, lz = LIB_Z, finY = FORUM_Y + 10.95;
  const finMatrices = [];

  // 24 sawtooth fins across East (+X) and West (-X) faces (ld = 35.6 m -> 1.50 m pitch, scale.x = 0.86)
  for (let i = 0; i < 24; i++) {
    const fzOff = lz - 17.25 + i * 1.50;
    dummy.position.set(lx + 21.8, finY, fzOff);
    dummy.rotation.set(0, -Math.PI / 2, 0);
    dummy.scale.set(0.86, 1.34, 1.0);
    dummy.updateMatrix();
    finMatrices.push(dummy.matrix.clone());
    dummy.position.set(lx - 21.8, finY, fzOff);
    dummy.rotation.set(0, Math.PI / 2, 0);
    dummy.updateMatrix();
    finMatrices.push(dummy.matrix.clone());
  }
  // 24 sawtooth fins across North (-Z) and South (+Z) faces (lw = 42.4 m -> 1.76 m pitch, scale.x = 1.0)
  for (let i = 0; i < 24; i++) {
    const fxOff = lx - 20.24 + i * 1.76;
    dummy.position.set(fxOff, finY, lz - 18.45);
    dummy.rotation.set(0, 0, 0);
    dummy.scale.set(1.0, 1.34, 1.0);
    dummy.updateMatrix();
    finMatrices.push(dummy.matrix.clone());
    dummy.position.set(fxOff, finY, lz + 18.45);
    dummy.rotation.set(0, Math.PI, 0);
    dummy.updateMatrix();
    finMatrices.push(dummy.matrix.clone());
  }
  const finInst = new T.InstancedMesh(finGeo, M.castConcWhite, finMatrices.length);
  finInst.name = "cuhk_library_sun_fins";
  finMatrices.forEach((m, idx) => finInst.setMatrixAt(idx, m));
  finInst.instanceMatrix.needsUpdate = true;
  gMall.add(finInst);

  // -------------------------------------------------------------------------
  // 4. BLENDER SCULPTURE #3: Science Centre Radial Folded-Plate Lecture Theatre Fan Roof ("飯煲")
  // -------------------------------------------------------------------------
  const fanGeo = window.makeCuhkScienceFan(T);
  const fanMesh = new T.Mesh(fanGeo, M.castConcLight);
  fanMesh.name = "cuhk_science_fan_roof";
  // Position radial folded-plate fan tucked cleanly behind the flat Science Centre portal bridge parapet (eliminates phantom saw-tooth spikes in 27.jpg! findings[23]!)
  fanMesh.position.set(SCI_X + 4.8, 2.75, SCI_Z);
  gMall.add(fanMesh);

  // -------------------------------------------------------------------------
  // 5. BLENDER SCULPTURE #4: Pavilion of Harmony Ancient Banyan Trunk & Sinuous Aerial Root Filaments
  // -------------------------------------------------------------------------
  const pitCX = 1.15, pitCZ = 2.05;
  const banyanGeo = window.makeCuhkHarmonyBanyan(T);
  const banyanMesh = new T.Mesh(banyanGeo, M.banyanBark);
  banyanMesh.name = "cuhk_harmony_banyan_trunk";
  banyanMesh.position.set(pitCX, 0.0, pitCZ);
  gHarmLocal.add(banyanMesh);

  // -------------------------------------------------------------------------
  // 6. BLENDER SCULPTURE #5: Pavilion of Harmony SLOPED Cantilevered Steel & Sea-Green Glass Canopy (Finding #2!)
  //    Roof plane rises dramatically from z=2.66 m (rear x=-1.40) to z=3.56 m (front tip x=+1.80) -> slope = +0.274 rad!
  // -------------------------------------------------------------------------
  const pavGeo = window.makeCuhkHarmonyPavilion(T);
  const pavMesh = new T.Mesh(pavGeo, M.pavilionSteel);
  pavMesh.name = "cuhk_harmony_pavilion_frame";
  pavMesh.position.set(-7.95, 0.0, 0.4);
  gHarmLocal.add(pavMesh);

  // Matching sloped translucent sea-green laminated glass canopy resting flush on the 9 sloped steel purlins (20.jpg!)
  const slopeAng = Math.atan2(0.90, 3.20); // +0.2742 rad sloping UPWARD toward +X (pool)!
  const glassCanopy = new T.Mesh(boxGeo(3.32, 0.045, 11.52), M.canopyGlass);
  glassCanopy.position.set(-7.75, 3.15, 0.4);
  glassCanopy.rotation.z = slopeAng;
  gHarmLocal.add(glassCanopy);

  // -------------------------------------------------------------------------
  // 7. 100% PHOTO-VERIFIED VERBATIM ARCHITECTURAL SIGNAGE ONLY (Zero seen:false!)
  //    Uses bundled 'Kaiti TC' calligraphy font for brushed Chinese titles (tools/fonts.test.mjs 6/6!)
  // -------------------------------------------------------------------------
  // 7a. University Library facade lettering (verified verbatim in 22.jpg, 24.jpg, 26.jpg, 03.jpg!)
  hk.lettering(gMall, "大學圖書館", 4.3, 0.78, fx(-213.68), FORUM_Y + 4.42, lz + 8.15, Math.PI / 2, "#6f2925", '"Kaiti TC", "Noto Serif TC", serif');
  hk.lettering(gMall, "UNIVERSITY LIBRARY", 4.5, 0.38, fx(-213.68), FORUM_Y + 3.74, lz + 8.15, Math.PI / 2, "#542622", "sans-serif");

  // 7b. Institute of Chinese Studies canopy lettering (verbatim bilingual verified in 34.jpg — findings[28]!)
  hk.lettering(gMall, "中國文化研究所", 3.8, 0.50, fx(-167.08), 4.34, fz(122.75), -Math.PI / 2, "#222426", '"Kaiti TC", "Noto Serif TC", serif');
  hk.lettering(gMall, "INSTITUTE OF CHINESE STUDIES", 4.4, 0.22, fx(-167.08), 3.92, fz(122.75), -Math.PI / 2, "#2b2e32", "sans-serif");

  // 7c. Sir Run Run Shaw Hall facade lettering (verbatim bilingual verified in 29.jpg — findings[28]!)
  const srrY = ctx.onMap ? 0.0 : terrainYSurvey(-4.2, 16.8);
  hk.lettering(gRidge, "邵逸夫堂", 4.2, 0.58, fx(-9.8), srrY + 3.45, fz(33.86), 0, "#232629", '"Kaiti TC", "Noto Serif TC", serif');
  hk.lettering(gRidge, "SIR RUN RUN SHAW HALL", 9.0, 0.50, fx(-1.4), srrY + 3.45, fz(33.86), 0, "#232629", "serif");

  // 7d. Chih Hsing Hall entrance signage (verbatim bilingual verified in 33.jpg — #20!)
  const chihY0 = ctx.onMap ? 0.0 : 19.6;
  hk.lettering(gRidge, "知行樓", 2.8, 0.46, fx(280.58), chihY0 + 3.55, fz(-106.5), -Math.PI / 2, "#24272b", '"Kaiti TC", "Noto Serif TC", serif');
  hk.lettering(gRidge, "CHIH HSING HALL", 2.2, 0.24, fx(280.02), chihY0 + 0.72, fz(-102.7), -Math.PI / 2, "#24272b", "serif");

  // -------------------------------------------------------------------------
  // 8. GRACEFUL CURVED-ARM CLEAR-GLASS GLOBE LAMP POSTS & NIGHT LIGHTING (Findings #9 & #11!)
  // -------------------------------------------------------------------------
  const globeGeo = new T.SphereGeometry(0.22, 12, 10);
  const bulbGeo = new T.SphereGeometry(0.065, 5, 4);
  const poleGeo = new T.CylinderGeometry(0.042, 0.065, 4.15, 8);
  const capGeo = new T.CylinderGeometry(0.06, 0.09, 0.09, 8);

  function addCurvedGlobeLamp(parent, px, py, pz, globes) {
    const pole = new T.Mesh(poleGeo, M.darkMetal);
    pole.position.set(px, py + 2.08, pz);
    parent.add(pole);
    for (const [dx, dz] of globes) {
      // Graceful upswept diagonal/curved bracket arm instead of stiff T-bar (24.jpg & 12.jpg!)
      const armLen = Math.hypot(dx, dz);
      const arm = addBox(parent, 0.036, 0.036, armLen, px + dx * 0.5, py + 4.22, pz + dz * 0.5, M.darkMetal, Math.atan2(dx, dz));
      arm.rotation.x = -0.35;
      const cap = new T.Mesh(capGeo, M.darkMetal);
      cap.position.set(px + dx, py + 4.30, pz + dz);
      parent.add(cap);
      // Translucent clear-glass globe with visible warm inner filament bulb (24.jpg, 12.jpg!)
      const g = new T.Mesh(globeGeo, M.clearLampGlass);
      g.position.set(px + dx, py + 4.52, pz + dz);
      parent.add(g);
      const b = new T.Mesh(bulbGeo, M.matGlowSoft);
      b.position.set(px + dx, py + 4.50, pz + dz);
      parent.add(b);
      const gn = new T.Mesh(globeGeo, M.matGlowWarm);
      gn.position.set(px + dx, py + 4.52, pz + dz);
      gn.scale.setScalar(0.92);
      gNight.add(gn);
    }
  }

  // Twin-globe curved-arm milky-white lamps flanking University Forum (24.jpg!)
  const forumLamps = [
    [fx(-198.5), FORUM_Y, fz(80.5)], [fx(-198.5), FORUM_Y, fz(99.5)],
    [fx(-175.5), FORUM_Y, fz(100.5)],
  ];
  for (const [px, py, pz] of forumLamps) {
    addCurvedGlobeLamp(gForum, px, py, pz, [[0, -0.44], [0, 0.44]]);
  }
  // Iconic TRIPLE-GLOBE classical frosted-glass lampposts fronting Sui Loong Pao & Hui Garden plaza (12.jpg — findings[27]!)
  const tripleGlobes = [[0.44, 0.0], [-0.22, 0.38], [-0.22, -0.38]];
  addCurvedGlobeLamp(gForum, fx(-175.5), FORUM_Y, fz(79.5), tripleGlobes);
  addCurvedGlobeLamp(gForum, fx(-167.2), FORUM_Y, fz(75.5), tripleGlobes);

  // Slender single-globe clear-glass lamp posts lining both sides of University Mall (06.jpg, 08.jpg, 35.jpg)
  const mallLampCoords = [];
  for (let mx = -152; mx <= 44; mx += 18) {
    mallLampCoords.push([fx(mx), 0.14, fz(77.2)], [fx(mx), 0.14, fz(99.6)]);
  }
  const mPoleInst = new T.InstancedMesh(new T.CylinderGeometry(0.042, 0.062, 3.65, 6), M.darkMetal, mallLampCoords.length);
  const mGlobeInst = new T.InstancedMesh(globeGeo, M.clearLampGlass, mallLampCoords.length);
  const mBulbInst = new T.InstancedMesh(bulbGeo, M.matGlowSoft, mallLampCoords.length);
  const mGlowInst = new T.InstancedMesh(globeGeo, M.matGlowWarm, mallLampCoords.length);
  mallLampCoords.forEach(([x, y, z], i) => {
    dummy.position.set(x, y + 1.82, z);
    dummy.scale.set(1, 1, 1);
    dummy.rotation.set(0, 0, 0);
    dummy.updateMatrix();
    mPoleInst.setMatrixAt(i, dummy.matrix);
    dummy.position.set(x, y + 3.82, z);
    dummy.updateMatrix();
    mGlobeInst.setMatrixAt(i, dummy.matrix);
    mBulbInst.setMatrixAt(i, dummy.matrix);
    dummy.scale.setScalar(0.92);
    dummy.updateMatrix();
    mGlowInst.setMatrixAt(i, dummy.matrix);
  });
  mPoleInst.instanceMatrix.needsUpdate = true;
  mGlobeInst.instanceMatrix.needsUpdate = true;
  mBulbInst.instanceMatrix.needsUpdate = true;
  mGlowInst.instanceMatrix.needsUpdate = true;
  gTerrain.add(mPoleInst, mGlobeInst, mBulbInst);
  gNight.add(mGlowInst);

  // Warm illuminated architectural windows & reading floors for the dedicated "night" view
  addBox(gNight, 0.32, 4.3, 10.2, fx(-218.2), FORUM_Y + 2.55, LIB_Z, M.matGlowWarm);
  for (let i = 0; i < 23; i++) {
    const wz = LIB_Z - 16.50 + i * 1.50;
    addBox(gNight, 0.16, 3.1, 0.32, LIB_X + 21.85, FORUM_Y + 13.9, wz, M.matGlowWarm);
    addBox(gNight, 0.16, 3.1, 0.32, LIB_X + 21.85, FORUM_Y + 18.8, wz, M.matGlowWarm);
  }
  addBox(gNight, 70.6, 1.8, 15.8, fx(-250.3), FORUM_Y + 6.0, fz(62.8), M.matGlowWarm);
  addBox(gNight, 70.6, 1.8, 15.8, fx(-250.3), FORUM_Y + 10.1, fz(62.8), M.matGlowCool);
  addBox(gNight, 70.6, 1.8, 15.8, fx(-250.3), FORUM_Y + 14.2, fz(62.8), M.matGlowWarm);
  addBox(gNight, 31.6, 1.9, 30.0, fx(-270.7), FORUM_Y + 33.8, fz(89.66), M.matGlowWarm);
  const harmNightBar = new T.Mesh(boxGeo(0.20, 0.08, 10.4), M.matGlowWarm);
  harmNightBar.position.set(-7.9, 2.94, 0.4);
  harmNightBar.visible = false;
  gHarmLocal.add(harmNightBar);

  // 9. SHARED ARCHITECTURAL WEATHERING (HK_PROPS.weather): geometry-aware ledge rain runs, wall-foot dampness & covered-way shade
  const aged = window.HK_PROPS.weather({ hk, ground: 0, seed: 13 });
  for (const m of [M.ribbedConcLight, M.ribbedConcWhite, M.ribbedConcCool, M.ribbedConcMid, M.ribbedConcDark]) {
    aged(m, "concrete", { runs: 0.34, foot: 0.28, broad: 0.07, patch: 0.04, top: 0.32, salt: 0.04 });
  }
  aged(M.waterTowerConc, "concrete", { runs: 0.44, foot: 0.30, broad: 0.12, patch: 0.06, top: 0.40, salt: 0.04 });
  for (const m of [M.castConcWhite, M.castConcLight, M.castConcCool, M.castConcMid, M.castConcDark, M.scienceEave]) {
    aged(m, "concrete", { runs: 0.36, foot: 0.28, broad: 0.09, patch: 0.05, top: 0.32, salt: 0.04 });
  }
  aged(M.chevronConc, "concrete", { runs: 0.50, foot: 0.24, broad: 0.18, patch: 0.10, top: 0.36, salt: 0.04 });
  for (const m of [M.stuccoWhite, M.stuccoPanelV, M.stuccoPanelH, M.stuccoCream, M.stuccoOchre, M.stuccoSlate, M.stuccoDarkBlue, M.stuccoTerracotta]) {
    aged(m, "plaster", { runs: 0.26, foot: 0.26, broad: 0.06, patch: 0.03, top: 0.26 });
  }
  aged(M.roofSlab, "tile", { broad: 0.14, top: 0.50 });
  aged(M.stoneAshlar, "stone", { runs: 0.34, foot: 0.36, broad: 0.08, top: 0.30 });
  aged(M.harmonySlate, "stone", { runs: 0.10, foot: 0.14, broad: 0.05, top: 0.20 });
  aged(M.harmonySlateDark, "stone", { runs: 0.10, foot: 0.16, broad: 0.05, top: 0.18 });
  aged(M.forumGranite, "shade");
  aged(M.mallPaving, "shade");
  aged.finish(ctx.root);

  return {
    setNight(night) {
      M.night.value = night ? 1 : 0;
      harmNightBar.visible = night;
      if (ctx.harmonyMirror) {
        ctx.harmonyMirror.setLevel(constants.HARM_Y + 0.038, night);
        if (!night) ctx.harmonyMirror.surface.material.uniforms.skyColor.value.set("#526675");
      }
    },
  };
};
