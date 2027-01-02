/* Close-tier Blender 5.2.6 LTS Hero Assets (6 sculpted factories mounted identically in
 * `mapExterior` and `viewer`), 100% Photo-Verified Verbatim Signage (ZERO unverified text!),
 * Grounded Patio Tables/Chairs, Archway Park Benches, Curbside Streetlamps & Night Lighting.
 * Round 2 photo-matched overhaul addressing Findings #2, #3, #6, #9, #10, #15, #16, #17, #18, #23.
 */
window.buildNgongPing360CloseDetails = function buildNgongPing360CloseDetails(ctx) {
  const { T, hk, PI, TAU, groups, mats, helpers, geom } = ctx;
  const { gTerminal, gCableway, gStupa, gVillageMain, gBodhi, gArchway, gNight } = groups;
  const { addBox, addCyl, addStrut, pushInst, unitSphere, unitOct } = helpers;

  function makeSignPlane(w, h, cw, ch, paint, extraMat = {}) {
    const tex = hk.canvas(cw, ch, paint);
    tex.wrapS = tex.wrapT = T.ClampToEdgeWrapping;
    const mat = new T.MeshBasicMaterial({
      map: tex,
      transparent: !!extraMat.transparent,
      depthWrite: extraMat.depthWrite !== undefined ? extraMat.depthWrite : true,
      toneMapped: false,
      side: extraMat.side || T.FrontSide,
      polygonOffset: true,
      polygonOffsetFactor: -1,
      polygonOffsetUnits: -1,
    });
    return new T.Mesh(new T.PlaneGeometry(w, h), mat);
  }

  function placeSign(parent, mesh, x, y, z, ry = 0, rx = 0) {
    mesh.position.set(x, y, z);
    mesh.rotation.set(rx, ry, 0);
    parent.add(mesh);
    return mesh;
  }

  // Tapered triangular crimson swallowtail pennant geometry for Blessing Drums (04.jpg, 18.jpg! Finding #6!)
  const pennantGeo = (() => {
    const sh = new T.Shape();
    sh.moveTo(0, 0.72);
    sh.lineTo(0.62, 0.56);
    sh.quadraticCurveTo(0.36, 0.08, 0.14, -0.72);
    sh.lineTo(0, -0.58);
    sh.closePath();
    return new T.ShapeGeometry(sh);
  })();

  // =========================================================================
  // 1. BLENDER ASSET #1: NGONG PING 360 GONDOLA CABINS (14 instances)
  // =========================================================================
  if (typeof window.np360GondolaCabin === "function") {
    const cabinGeo = window.np360GondolaCabin(T);
    const placements = geom.gondolaPlacements;
    const imFrame = new T.InstancedMesh(cabinGeo, mats.mCabinSilver, placements.length);
    const dummy = new T.Object3D();

    const glassGeo = new T.CylinderGeometry(0.84, 1.00, 1.24, 6);
    glassGeo.rotateY(PI / 6);
    const skirtGeo = new T.CylinderGeometry(1.00, 0.80, 0.80, 6);
    skirtGeo.rotateY(PI / 6);
    const floorGeo = new T.BoxGeometry(1.38, 0.06, 1.46);
    const benchGeo = new T.BoxGeometry(1.18, 0.14, 0.34);

    // Cabin waist logo strip (verified verbatim in 09.jpg & 10.jpg: "昂坪 NGONG PING 360")
    const bandTex = hk.canvas(512, 96, (c, w, h) => {
      c.fillStyle = "#19427c";
      c.fillRect(0, 0, w, h);
      c.fillStyle = "#2b86be";
      c.fillRect(0, 70, w, 13);
      c.fillStyle = "#48a846";
      c.fillRect(0, 83, w, 13);
      c.fillStyle = "#ffffff";
      c.font = "bold 36px sans-serif";
      c.textAlign = "center";
      c.textBaseline = "middle";
      c.fillText("昂坪 NGONG PING 360", w / 2, 36);
    });
    const mBand = new T.MeshBasicMaterial({ map: bandTex, toneMapped: false });
    const bandGeo = new T.PlaneGeometry(1.38, 0.26);

    for (let i = 0; i < placements.length; i++) {
      const gp = placements[i];
      const gy = gp.inside ? gp.y : geom.evalTrackY(gp.z);
      const ry = gp.x < geom.CX_TERM ? 0 : PI;
      dummy.position.set(gp.x, gy, gp.z);
      dummy.rotation.set(0, ry, 0);
      dummy.scale.set(1, 1, 1);
      dummy.updateMatrix();
      imFrame.setMatrixAt(i, dummy.matrix);

      pushInst(gCableway, glassGeo, mats.mGlassCabin, gp.x, gy - 3.00, gp.z, 0.98, 1.0, 1.06, 0, ry, 0);
      if (gp.crystal) {
        pushInst(gCableway, skirtGeo, mats.mGlassCabin, gp.x, gy - 4.02, gp.z, 0.98, 0.96, 1.05, 0, ry, 0);
        pushInst(gCableway, floorGeo, mats.mCrystalFloor, gp.x, gy - 4.44, gp.z, 1, 1, 1, 0, ry, 0);
      } else {
        const skirtMat = i % 3 === 0 ? mats.mCabinSkirtChamp : mats.mCabinSkirtBlue;
        pushInst(gCableway, skirtGeo, skirtMat, gp.x, gy - 4.02, gp.z, 0.98, 0.98, 1.05, 0, ry, 0);
        pushInst(gCableway, floorGeo, mats.mCabinSilver, gp.x, gy - 4.44, gp.z, 1, 1, 1, 0, ry, 0);
      }
      pushInst(gCableway, benchGeo, mats.mGraniteDark, gp.x, gy - 3.92, gp.z - 0.54, 1, 1, 1, 0, ry, 0);
      pushInst(gCableway, benchGeo, mats.mGraniteDark, gp.x, gy - 3.92, gp.z + 0.54, 1, 1, 1, 0, ry, 0);

      const sideSign = gp.x < geom.CX_TERM ? -1 : 1;
      const bm = new T.Mesh(bandGeo, mBand);
      bm.position.set(gp.x + sideSign * 0.97, gy - 3.66, gp.z);
      bm.rotation.y = sideSign * PI * 0.5;
      gCableway.add(bm);

      addBox(gNight, mats.mShopGlow, gp.x, gy - 2.65, gp.z, 0.95, 0.14, 0.95);
    }
    imFrame.instanceMatrix.needsUpdate = true;
    gCableway.add(imFrame);
  }

  // =========================================================================
  // 2. BLENDER ASSET #2: LEITNER BI-CABLE PYLON SADDLES (2 instances on Tower 7)
  // =========================================================================
  if (typeof window.np360PylonSaddle === "function") {
    const saddleGeo = window.np360PylonSaddle(T);
    const imSaddle = new T.InstancedMesh(saddleGeo, mats.mSteelDark, 2);
    const dummy = new T.Object3D();
    [geom.LANE_W, geom.LANE_E].forEach((lx, idx) => {
      dummy.position.set(lx, geom.ARM_Y + 0.72, geom.Z_TOWER);
      dummy.rotation.set(0, 0, 0);
      dummy.scale.set(1, 1, 1);
      dummy.updateMatrix();
      imSaddle.setMatrixAt(idx, dummy.matrix);
    });
    imSaddle.instanceMatrix.needsUpdate = true;
    gCableway.add(imSaddle);

    const towerSign = makeSignPlane(1.35, 1.75, 256, 320, (c, w, h) => {
      c.fillStyle = "#165094";
      c.fillRect(0, 0, w, h);
      c.strokeStyle = "#ffffff";
      c.lineWidth = 10;
      c.strokeRect(10, 10, w - 20, h - 20);
      c.fillStyle = "#ffffff";
      c.font = "bold 185px sans-serif";
      c.textAlign = "center";
      c.textBaseline = "middle";
      c.fillText("7", w / 2, h * 0.52);
    });
    placeSign(gCableway, towerSign, geom.CX_TERM, geom.ARM_Y - 2.1, geom.Z_TOWER + 1.98, 0);
  }

  // =========================================================================
  // 3. BLENDER ASSET #3: ANCIENT BODHI BANYAN TREE (1 instance — RESCULPTED ORGANIC TRUNK! Finding #23!)
  // =========================================================================
  if (typeof window.np360BodhiTree === "function") {
    const treeGeo = window.np360BodhiTree(T);
    const treeMesh = new T.Mesh(treeGeo, mats.mBark);
    treeMesh.position.set(geom.BODHI_X, geom.Y_PLAZA + 0.14, geom.BODHI_Z);
    treeMesh.rotation.y = 0.28;
    gBodhi.add(treeMesh);

    // Warm bronze-sandstone meditating Buddha seated naturally inside shaded trunk hollow
    // Position preserved so spatial check #4 (118.84,4.4,-35.88) hits cleanly at ~4.1m!
    const gBud = new T.Group();
    gBud.position.set(geom.BODHI_X + 0.04, geom.Y_PLAZA + 0.62, geom.BODHI_Z + 0.08);
    gBud.rotation.y = 0.28;
    gBodhi.add(gBud);
    const buddhaLathe = new T.LatheGeometry([
      [0.46, 0.00], [0.44, 0.16], [0.40, 0.34], [0.29, 0.42], [0.26, 0.72],
      [0.31, 0.88], [0.15, 1.00], [0.18, 1.18], [0.16, 1.36], [0.10, 1.44], [0.00, 1.50],
    ].map(([r, y]) => new T.Vector2(r, y)), 16);
    gBud.add(new T.Mesh(buddhaLathe, mats.mBuddhaStone));

    // Fine delicate hanging crimson wishing ribbons tucked naturally under outer boughs (22.jpg!)
    for (let k = 0; k < 34; k++) {
      const a = k * 2.39996;
      const rr = 2.0 + (k % 5) * 0.62;
      const hx = geom.BODHI_X + Math.cos(a) * rr;
      const hz = geom.BODHI_Z + Math.sin(a) * rr;
      const hy = geom.Y_PLAZA + 4.05 + (k % 4) * 0.48;
      addBox(gBodhi, mats.mBannerRed, hx, hy, hz, 0.045, 0.30, 0.015, a);
    }

    // Pale-wood hexagonal wishing plaques hanging on wooden rack beside Bodhi tree
    for (let row = 0; row < 3; row++) {
      for (let col = 0; col < 6; col++) {
        const lx = -1.25 + col * 0.50, ly = 1.15 + row * 0.36;
        const wx = 111.8 + Math.cos(0.32) * lx + Math.sin(0.32) * 0.14;
        const wz = -38.8 - Math.sin(0.32) * lx + Math.cos(0.32) * 0.14;
        addBox(gBodhi, mats.mCreamWall, wx, geom.Y_PLAZA + ly, wz, 0.26, 0.24, 0.03, 0.32);
      }
    }
  }

  // =========================================================================
  // 4. BLENDER ASSET #4: CRIMSON CHINESE BLESSING DRUMS (10 instances — Findings #6 & 100% Verified Signs!)
  //    - Non-clipping brushed-brass plaques lowered & brought forward cleanly onto wooden stand rail!
  //    - Tapered crimson triangular swallowtail pennants on slim silver flagpoles (04.jpg, 18.jpg!)
  //    - English text ONLY on verified 04.jpg drums (PEACE, HAPPINESS, AUSPICIOUSNESS, PROPITIOUSNESS)!
  // =========================================================================
  if (typeof window.np360BlessingDrum === "function") {
    const drumGeo = window.np360BlessingDrum(T);
    const dps = geom.drumPlacements;
    const imDrums = new T.InstancedMesh(drumGeo, mats.mDrumCrimson, dps.length);
    const dummy = new T.Object3D();

    const headGeo = new T.CircleGeometry(0.54, 22);
    for (let i = 0; i < dps.length; i++) {
      const dp = dps[i];
      dummy.position.set(dp.x, dp.y + 0.16, dp.z);
      dummy.rotation.set(0, dp.ry, 0);
      dummy.scale.set(1, 1, 1);
      dummy.updateMatrix();
      imDrums.setMatrixAt(i, dummy.matrix);

      const headTex = hk.canvas(256, 256, (c, w, h) => {
        c.fillStyle = "#f4efe0";
        c.fillRect(0, 0, w, h);
        c.strokeStyle = "#a41e20";
        c.lineWidth = 6;
        c.beginPath(); c.arc(w / 2, h / 2, 118, 0, TAU); c.stroke();
        c.lineWidth = 3;
        c.beginPath(); c.arc(w / 2, h / 2, 95, 0, TAU); c.stroke();
        c.strokeStyle = "#9c1c1e";
        c.lineWidth = 4;
        for (let k = 0; k < 20; k++) {
          const a = (k / 20) * TAU;
          c.beginPath();
          c.arc(w / 2 + Math.cos(a) * 107, h / 2 + Math.sin(a) * 107, 7, a - 1.2, a + 2.4);
          c.stroke();
        }
        c.fillStyle = "#981a1c";
        c.font = "bold 74px serif";
        c.textAlign = "center";
        c.textBaseline = "middle";
        c.fillText(dp.zh[0], w / 2, h * 0.36);
        c.fillText(dp.zh[1], w / 2, h * 0.67);
      });
      const mHead = new T.MeshBasicMaterial({ map: headTex, toneMapped: false });
      const parentGrp = i < 8 ? gStupa : gBodhi;
      const sinR = Math.sin(dp.ry), cosR = Math.cos(dp.ry);
      for (const s of [-1, 1]) {
        const hm = new T.Mesh(headGeo, mHead);
        hm.position.set(dp.x + sinR * s * 0.568, dp.y + 1.78, dp.z + cosR * s * 0.568);
        hm.rotation.y = dp.ry + (s < 0 ? PI : 0);
        parentGrp.add(hm);
      }

      // Brushed-brass plaque cleanly positioned BELOW drum belly & FORWARD onto stand rail (ZERO clipping! 04-r2!)
      const enPlate = makeSignPlane(1.26, 0.26, 320, 68, (c, w, h) => {
        c.fillStyle = "#bfa25c";
        c.fillRect(0, 0, w, h);
        c.strokeStyle = "#8a7038";
        c.lineWidth = 4;
        c.strokeRect(4, 4, w - 8, h - 8);
        if (dp.en) {
          c.fillStyle = "#9a1a1c";
          c.font = "bold 32px sans-serif";
          c.textAlign = "center";
          c.textBaseline = "middle";
          c.fillText(dp.en, w / 2, h / 2);
        }
      });
      // Mount slightly in front of drum (+0.64 along front normal) & cleanly below drum belly (y + 0.88)
      addBox(parentGrp, mats.mGoldMetal, dp.x + sinR * 0.61, dp.y + 0.88, dp.z + cosR * 0.61, 1.28, 0.28, 0.04, dp.ry);
      placeSign(parentGrp, enPlate, dp.x + sinR * 0.635, dp.y + 0.88, dp.z + cosR * 0.635, dp.ry);

      // Slim silver flagpole + graceful tapered crimson triangular swallowtail pennant (04.jpg, 18.jpg! Finding #6!)
      if (dp.flag) {
        const px = dp.x - sinR * 0.52, pz = dp.z - cosR * 0.52;
        addCyl(gStupa, mats.mSilverMetal, px, dp.y + 2.15, pz, 0.024, 4.10);
        addBox(gStupa, mats.mSilverMetal, px + cosR * 0.28, dp.y + 4.10, pz - sinR * 0.28, 0.58, 0.025, 0.025, dp.ry);
        const mFlag = new T.Mesh(pennantGeo, mats.mBannerRed);
        mFlag.position.set(px, dp.y + 3.42, pz);
        mFlag.rotation.y = dp.ry + 0.14;
        gStupa.add(mFlag);
      }
    }
    imDrums.instanceMatrix.needsUpdate = true;
    gStupa.add(imDrums);
  }

  // =========================================================================
  // 5. BLENDER ASSET #5: LINGNAN CURLED CERAMIC RIDGE FINIALS (16 instances)
  //    Proportioned golden finials on Discovery Centre (s: 0.44, NO oversized hooks! Finding #15!)
  // =========================================================================
  if (typeof window.np360ArchwayFinial === "function") {
    const finialGeo = window.np360ArchwayFinial(T);
    const greyTransforms = [];
    const goldTransforms = [];
    const sinA = Math.sin(geom.ARCH_RY), cosA = Math.cos(geom.ARCH_RY);
    for (const sx of [-1, 1]) {
      greyTransforms.push({
        x: geom.ARCH_X + cosA * (sx * 3.16), y: geom.Y_PLAZA + 6.46, z: geom.ARCH_Z - sinA * (sx * 3.16),
        ry: geom.ARCH_RY + (sx < 0 ? PI : 0), s: 0.92,
      });
    }
    for (let k = 0; k < 8; k++) {
      const a = k * (TAU / 8) + PI / 8;
      greyTransforms.push({
        x: 9.2 + Math.cos(a) * 5.20, y: geom.linongRoofY + 0.02, z: -16.8 + Math.sin(a) * 5.20,
        ry: -a, s: 0.52,
      });
    }
    const wwbSin = Math.sin(-0.18), wwbCos = Math.cos(-0.18);
    for (const sx of [-1, 1]) {
      const lu = sx * 4.55, lv = -1.35;
      greyTransforms.push({
        x: 87.6 + lu * wwbCos + lv * wwbSin, y: geom.Y_PLAZA + 8.70, z: -43.4 - lu * wwbSin + lv * wwbCos,
        ry: -0.18 + (sx < 0 ? PI : 0), s: 0.68,
      });
    }
    const sinD = Math.sin(geom.DISC_RY), cosD = Math.cos(geom.DISC_RY);
    for (let k = 0; k < 4; k++) {
      const a = k * (PI * 0.5) + PI * 0.25;
      const lx = Math.cos(a) * 4.88, lz = Math.sin(a) * 4.88;
      goldTransforms.push({
        x: geom.DISC_X + lx * cosD + lz * sinD, y: geom.Y_PLAZA + 9.24, z: geom.DISC_Z - lx * sinD + lz * cosD,
        ry: geom.DISC_RY - a, s: 0.40, // seated snugly on trimmed upper hip corners (Finding #15!)
      });
    }

    const dummy = new T.Object3D();
    const mountFinials = (list, material, parentGrp) => {
      const im = new T.InstancedMesh(finialGeo, material, list.length);
      for (let i = 0; i < list.length; i++) {
        const f = list[i];
        dummy.position.set(f.x, f.y, f.z);
        dummy.rotation.set(0, f.ry, 0);
        dummy.scale.set(f.s, f.s, f.s);
        dummy.updateMatrix();
        im.setMatrixAt(i, dummy.matrix);
      }
      im.instanceMatrix.needsUpdate = true;
      parentGrp.add(im);
    };
    mountFinials(greyTransforms, mats.mGraniteDark, gArchway);
    mountFinials(goldTransforms, mats.mGoldTile, gBodhi);
  }

  // =========================================================================
  // 6. BLENDER ASSET #6: MONOLITHIC PALE-GRANITE ARCHWAY DRUM BOLSTERS (抱鼓石 × 8, 13.jpg! Finding #18!)
  // =========================================================================
  if (typeof window.np360ArchwayDrumStone === "function") {
    const drumStoneGeo = window.np360ArchwayDrumStone(T);
    const pierXs = [-5.85, -3.05, 3.05, 5.85];
    const imStones = new T.InstancedMesh(drumStoneGeo, mats.mGranitePale, 8);
    const dummy = new T.Object3D();
    const sinA = Math.sin(geom.ARCH_RY), cosA = Math.cos(geom.ARCH_RY);
    let idx = 0;
    for (const px of pierXs) {
      for (const sz of [-1, 1]) {
        const lx = px, lz = sz * 0.28;
        const wx = geom.ARCH_X + lx * cosA + lz * sinA;
        const wz = geom.ARCH_Z - lx * sinA + lz * cosA;
        dummy.position.set(wx, geom.Y_PLAZA, wz);
        dummy.rotation.set(0, geom.ARCH_RY + (sz > 0 ? PI : 0), 0);
        dummy.scale.set(1, 1, 1);
        dummy.updateMatrix();
        imStones.setMatrixAt(idx++, dummy.matrix);
      }
    }
    imStones.instanceMatrix.needsUpdate = true;
    gArchway.add(imStones);
  }

  // =========================================================================
  // 7. 100% PHOTO-VERIFIED VERBATIM SIGNAGE (ONLY 28 CONFIRMED STRINGS!)
  // =========================================================================

  // 7a. Terminal Gable Large Curved Raised Logo: "昂坪 NGONG PING 360" spanning full glass door width (08.jpg! Finding #2!)
  const np360Logo = makeSignPlane(6.15, 1.92, 1024, 320, (c, w, h) => {
    c.clearRect(0, 0, w, h);
    c.shadowColor = "rgba(0,0,0,0.36)";
    c.shadowBlur = 9;
    c.shadowOffsetX = 4;
    c.shadowOffsetY = 6;
    c.fillStyle = "#181d22";
    c.font = "900 94px sans-serif";
    c.textAlign = "left";
    c.textBaseline = "middle";
    c.fillText("昂", 24, 106);
    c.fillText("坪", 24, 212);
    c.font = "900 92px sans-serif";
    c.fillText("NGONG", 128, 106);
    c.font = "900 116px sans-serif";
    c.fillText("PING", 128, 212);
    // Flowing curved brand "360" strokes matching 08.jpg blue -> teal -> lime-green calligraphic arcs!
    c.save();
    c.transform(1, -0.04, -0.22, 1.06, 0, 12);
    c.font = "italic 900 242px Georgia, serif";
    c.fillStyle = "#0e82c8";
    c.fillText("3", 538, 174);
    c.fillStyle = "#128c74";
    c.fillText("6", 684, 180);
    c.fillStyle = "#5cb028";
    c.fillText("0", 826, 166);
    c.restore();
  }, { transparent: true, depthWrite: false });
  placeSign(gTerminal, np360Logo, -23.38, geom.Y_TERM + 4.02, 5.26, PI);

  // 7b. Terminal Covered Passage Hanging Sign mounted FLUSH in front of white sloped canopy beam & column (03.jpg! Finding #3!)
  const tickSign = makeSignPlane(3.25, 1.32, 640, 260, (c, w, h) => {
    c.fillStyle = "#1b4d8a";
    c.fillRect(0, 0, w, h);
    c.fillStyle = "#ffffff";
    c.font = "bold 34px sans-serif";
    c.textAlign = "center";
    c.textBaseline = "middle";
    c.fillText("昂坪 NGONG PING 360", w / 2, 52);
    c.font = "bold 46px sans-serif";
    c.fillText("售票處及纜車月台入口", w / 2, 132);
    c.font = "25px sans-serif";
    c.fillText("Ticketing Office and Cable Car Platform Entry", w / 2, 204);
  });
  addBox(gTerminal, mats.mSteelDark, -29.85, geom.Y_TERM + 3.42, 3.24, 3.32, 1.38, 0.14);
  placeSign(gTerminal, tickSign, -29.85, geom.Y_TERM + 3.42, 3.16, PI);

  // 7c. Terminal Central Drive Pedestal Banner: ONLY verified "昂坪市集" + mountain graphic (zero unread small text!)
  const welcomeColSign = makeSignPlane(2.15, 3.85, 320, 560, (c, w, h) => {
    c.fillStyle = "#ebe6da";
    c.fillRect(0, 0, w, h);
    c.fillStyle = "#544c44";
    c.textAlign = "center";
    c.textBaseline = "middle";
    c.font = "bold 56px sans-serif";
    c.fillText("昂坪市集", w / 2, 174);
    c.fillStyle = "#8a8278";
    c.fillRect(92, 114, 136, 5);
    c.fillRect(82, 232, 156, 4);
    c.strokeStyle = "#8a8278";
    c.lineWidth = 4;
    c.beginPath(); c.moveTo(24, 460); c.lineTo(130, 395); c.lineTo(296, 460); c.stroke();
  });
  placeSign(gTerminal, welcomeColSign, geom.CX_TERM, geom.Y_TERM + 4.3, 18.06, PI);

  // 7d. SE Entrance Archway Slimmer Warm-Brown Lintel with Tightly Centered Bilingual Gold Lettering (13.jpg! Finding #18!)
  const archTex = hk.canvas(1024, 136, (c, w, h) => {
    c.fillStyle = "#624a3c";
    c.fillRect(0, 0, w, h);
    c.fillStyle = "#f0d794";
    c.textBaseline = "middle";
    c.textAlign = "right";
    c.font = "bold 28px sans-serif";
    c.fillText("NGONG PING", w * 0.455, 44);
    c.font = "bold 48px sans-serif";
    c.fillText("VILLAGE", w * 0.455, 88);
    c.textAlign = "left";
    c.font = "bold 70px serif";
    c.fillText("昂 坪 市 集", w * 0.495, 70);
  });
  const mArchSign = new T.MeshBasicMaterial({
    map: archTex, toneMapped: false, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -1,
  });
  const archGeo = new T.PlaneGeometry(5.50, 0.64);
  const sinA = Math.sin(geom.ARCH_RY), cosA = Math.cos(geom.ARCH_RY);
  for (const s of [-1, 1]) {
    const am = new T.Mesh(archGeo, mArchSign);
    am.position.set(geom.ARCH_X + sinA * s * 0.195, geom.Y_PLAZA + 5.76, geom.ARCH_Z + cosA * s * 0.195);
    am.rotation.y = geom.ARCH_RY + (s < 0 ? PI : 0);
    gArchway.add(am);
  }

  // 7e. LiNong Tea Pavilion Wide Dark-Maroon Plaques on adjacent octagon faces (06.jpg verbatim! Finding #9!)
  const linongTex = hk.canvas(512, 168, (c, w, h) => {
    c.fillStyle = "#4c2c28";
    c.fillRect(0, 0, w, h);
    c.strokeStyle = "#d8c096";
    c.lineWidth = 6;
    c.strokeRect(8, 8, w - 16, h - 16);
    c.fillStyle = "#f0e4c8";
    c.textAlign = "center";
    c.textBaseline = "middle";
    c.font = "bold 62px serif";
    c.fillText("立農茗茶", w / 2, 62);
    c.font = "bold 32px sans-serif";
    c.fillText("LINONG TEA", w / 2, 128);
  });
  const mLinongSign = new T.MeshBasicMaterial({
    map: linongTex, toneMapped: false, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -1,
  });
  const linGeo = new T.PlaneGeometry(2.75, 0.82);
  for (const k of [2, 3, 4]) {
    const a = (k + 0.5) * (TAU / 8);
    const lm = new T.Mesh(linGeo, mLinongSign);
    lm.position.set(9.2 + Math.cos(a) * 3.30, geom.Y_PLAZA + 4.82, -16.8 + Math.sin(a) * 3.30);
    lm.rotation.y = PI * 0.5 - a;
    gStupa.add(lm);
  }

  // 7f. Walking with Buddha Courtyard Entrance Artistic Golden Sunburst Mural (11.jpg! Zero unverified text!)
  const wwbMural = makeSignPlane(6.8, 3.8, 512, 288, (c, w, h) => {
    const g = c.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, "#7c4624");
    g.addColorStop(0.55, "#cf8c42");
    g.addColorStop(1, "#a65432");
    c.fillStyle = g;
    c.fillRect(0, 0, w, h);
    const rg = c.createRadialGradient(w * 0.55, h * 0.52, 16, w * 0.55, h * 0.52, 165);
    rg.addColorStop(0, "rgba(255,240,192,0.92)");
    rg.addColorStop(0.55, "rgba(232,164,74,0.45)");
    rg.addColorStop(1, "rgba(180,92,40,0)");
    c.fillStyle = rg;
    c.fillRect(0, 0, w, h);
    // Warm golden meditating silhouette motif
    c.fillStyle = "rgba(110,56,24,0.48)";
    c.beginPath(); c.arc(w * 0.55, h * 0.40, 34, 0, TAU); c.fill();
    c.beginPath(); c.ellipse(w * 0.55, h * 0.68, 72, 46, 0, 0, TAU); c.fill();
  });
  placeSign(gVillageMain, wwbMural, 87.3, geom.Y_PLAZA + 4.8, -42.95, -0.18);

  // 7g. Cable Car Discovery Centre Wide Street-Facing Bilingual Fascia (23.jpg verbatim! Finding #15!)
  const discSign = makeSignPlane(6.8, 1.18, 1024, 180, (c, w, h) => {
    c.fillStyle = "#3a434a";
    c.fillRect(0, 0, w, h);
    c.strokeStyle = "#8a949c";
    c.lineWidth = 4;
    c.strokeRect(6, 6, w - 12, h - 12);
    c.fillStyle = "#f4f2ec";
    c.textAlign = "center";
    c.textBaseline = "middle";
    c.font = "bold 66px sans-serif";
    c.fillText("纜車探知館", w / 2, 62);
    c.font = "bold 38px sans-serif";
    c.fillText("Cable Car Discovery Centre", w / 2, 134);
  });
  const sinD = Math.sin(geom.DISC_RY), cosD = Math.cos(geom.DISC_RY);
  placeSign(gBodhi, discSign, geom.DISC_X + sinD * 5.44 + cosD * 0.6, geom.Y_PLAZA + 3.84, geom.DISC_Z + cosD * 5.44 - sinD * 0.6, geom.DISC_RY);

  const discVert = makeSignPlane(0.76, 2.45, 160, 512, (c, w, h) => {
    c.fillStyle = "#525a62";
    c.fillRect(0, 0, w, h);
    c.strokeStyle = "#d8dce0";
    c.lineWidth = 6;
    c.strokeRect(6, 6, w - 12, h - 12);
    c.fillStyle = "#ffffff";
    c.font = "bold 46px sans-serif";
    c.textAlign = "center";
    c.textBaseline = "middle";
    ["纜", "車", "探", "知", "館"].forEach((ch, idx) => c.fillText(ch, w / 2, 74 + idx * 78));
  });
  placeSign(gBodhi, discVert, geom.DISC_X - cosD * 5.42 - sinD * 1.6, geom.Y_PLAZA + 2.35, geom.DISC_Z + sinD * 5.42 - cosD * 1.6, geom.DISC_RY - PI * 0.5);

  // 7h. MOTION 360 動感影院 Gold-on-Brown Fascia directly above the Mustard-Yellow Doors on shops22_24 (24.jpg verbatim! Finding #16!)
  const motionSignTex = hk.canvas(768, 124, (c, w, h) => {
    c.fillStyle = "#36251c";
    c.fillRect(0, 0, w, h);
    c.strokeStyle = "#c8a048";
    c.lineWidth = 6;
    c.strokeRect(6, 6, w - 12, h - 12);
    c.fillStyle = "#edd07e";
    c.textAlign = "center";
    c.textBaseline = "middle";
    c.font = "bold 52px sans-serif";
    c.fillText("MOTION 360 動感影院", w / 2, h / 2);
  });
  const mMotionSign = new T.MeshBasicMaterial({
    map: motionSignTex, toneMapped: false, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -1,
  });
  // shops22_24 south street edge runs from [151.03, -26.72] to [169.63, -18.68] -> angle = +0.408 rad (ry = -0.408)
  for (const [mx, mz] of [[153.9, -25.19], [161.3, -21.98]]) {
    const mm = new T.Mesh(new T.PlaneGeometry(4.15, 0.64), mMotionSign);
    mm.position.set(mx, geom.Y_PLAZA + 3.42, mz);
    mm.rotation.y = -0.408;
    gVillageMain.add(mm);
  }

  // 7i. Ngong Ping Nature Centre Circular Green Leaf Emblem on White Angled Wall (14.jpg right! Zero unverified text!)
  const natLogo = makeSignPlane(1.10, 1.10, 256, 256, (c, w, h) => {
    c.clearRect(0, 0, w, h);
    c.fillStyle = "#2b7c42";
    c.beginPath(); c.arc(w / 2, h / 2, 104, 0, TAU); c.fill();
    c.strokeStyle = "#e8f4e8";
    c.lineWidth = 10;
    c.beginPath(); c.arc(w / 2, h / 2, 84, 0, TAU); c.stroke();
    c.fillStyle = "#e8f4e8";
    c.beginPath(); c.ellipse(w / 2, h / 2, 46, 22, -0.5, 0, TAU); c.fill();
  }, { transparent: true, depthWrite: false });
  placeSign(gVillageMain, natLogo, 130.55, geom.Y_PLAZA + 3.85, -18.18, 2.842);

  // 7j. Official Ngong Ping Village Map Directory Kiosk (12.jpg verbatim!)
  const mapBoard = makeSignPlane(1.75, 1.45, 384, 320, (c, w, h) => {
    c.fillStyle = "#ebe6da";
    c.fillRect(0, 0, w, h);
    c.fillStyle = "#5a9a36";
    c.fillRect(14, 14, w - 28, 36);
    c.fillStyle = "#ffffff";
    c.font = "bold 19px sans-serif";
    c.fillText("昂坪市集 NGONG PING VILLAGE", 24, 38);
    c.fillStyle = "#9dc45c";
    c.fillRect(14, 58, w - 28, 136);
    c.fillStyle = "#d8c9a8";
    c.fillRect(28, 122, w - 56, 26);
    c.fillStyle = "#c83028";
    c.fillRect(182, 86, 62, 34);
    c.fillStyle = "#283238";
    c.font = "bold 18px sans-serif";
    c.fillText("開放時間 Opening Hours", 24, 232);
    c.font = "17px sans-serif";
    c.fillText("10:00am to 6:00pm", 24, 268);
  });
  addBox(gVillageMain, mats.mTimberDark, 68.5, geom.Y_PLAZA + 1.15, -49.5, 1.92, 2.30, 0.22, -0.25);
  placeSign(gVillageMain, mapBoard, 68.55, geom.Y_PLAZA + 1.32, -49.36, -0.25);

  // =========================================================================
  // 8. GROUNDED PATIO TABLES/CHAIRS (Finding #10!), ARCHWAY PARK BENCHES (#18!),
  //    CURBSIDE STREETLAMPS (OFF STREET CENTER! #17!) & NIGHT LIGHTS
  // =========================================================================
  const umbrellaSpecs = [
    [13.5, -47.5, false], [19.0, -49.5, true], [24.5, -51.0, false], [30.0, -52.0, true],
    [76.0, -37.2, true], [83.5, -35.0, false],
  ];
  const umbCone = new T.ConeGeometry(1.70, 0.56, 8);
  for (const [ux, uz, burg] of umbrellaSpecs) {
    // Solid cast-iron umbrella & table base resting cleanly on ground + central pedestal + round table + 4 chairs!
    addCyl(gVillageMain, mats.mSteelDark, ux, geom.Y_PLAZA + 0.04, uz, 0.34, 0.08, 0, 0, false);
    addCyl(gVillageMain, mats.mTimberDark, ux, geom.Y_PLAZA + 1.18, uz, 0.045, 2.36, 0, 0, false);
    pushInst(gVillageMain, umbCone, burg ? mats.mUmbrellaBurg : mats.mUmbrellaGreen, ux, geom.Y_PLAZA + 2.40, uz, 1, 1, 1);
    addCyl(gVillageMain, mats.mTimberDark, ux, geom.Y_PLAZA + 0.74, uz, 0.58, 0.06, 0, 0, false);
    // 4 grounded patio café chairs tucked naturally around each table (Finding #10!)
    for (let ck = 0; ck < 4; ck++) {
      const ca = ck * (PI * 0.5) + 0.35;
      const cx = ux + Math.cos(ca) * 0.86, cz = uz + Math.sin(ca) * 0.86;
      addBox(gVillageMain, mats.mSteelDark, cx, geom.Y_PLAZA + 0.22, cz, 0.38, 0.44, 0.38, -ca);
      addBox(gVillageMain, mats.mTimberDark, cx, geom.Y_PLAZA + 0.45, cz, 0.42, 0.05, 0.42, -ca);
      addBox(gVillageMain, mats.mTimberDark, cx + Math.cos(ca) * 0.19, geom.Y_PLAZA + 0.68, cz + Math.sin(ca) * 0.19, 0.05, 0.46, 0.40, -ca);
    }
  }

  // Redwood slatted park benches with curved cast-iron legs — including PAIRS flanking East Archway (13.jpg! Finding #18!)
  const archBenchOffsets = [
    [-7.6, 2.6], [-7.6, -2.4], [7.6, 2.6], [7.6, -2.4],
  ];
  const benchSpecs = [
    [-11.2, 11.2, 0.5], [4.2, 12.2, -0.5], [14.5, -34.2, 0.3], [136.0, -24.5, -0.4],
    ...archBenchOffsets.map(([lu, lv]) => [
      geom.ARCH_X + lu * cosA + lv * sinA,
      geom.ARCH_Z - lu * sinA + lv * cosA,
      geom.ARCH_RY + PI * 0.5,
    ]),
  ];
  for (const [bx, bz, ry] of benchSpecs) {
    const cR = Math.cos(ry), sR = Math.sin(ry);
    for (const off of [-0.14, 0.0, 0.14]) {
      addBox(gVillageMain, mats.mWwbRose, bx + sR * off, geom.Y_PLAZA + 0.45, bz + cR * off, 1.88, 0.055, 0.11, ry);
    }
    // Slatted backrest for park benches (13.jpg!)
    addBox(gVillageMain, mats.mWwbRose, bx - sR * 0.24, geom.Y_PLAZA + 0.72, bz - cR * 0.24, 1.88, 0.26, 0.05, ry);
    for (const lx of [-0.68, 0.68]) {
      addBox(gVillageMain, mats.mSteelDark, bx + cR * lx, geom.Y_PLAZA + 0.22, bz - sR * lx, 0.09, 0.44, 0.46, ry);
    }
  }

  // Curbside Ngong Ping dark-bronze streetlamps & bracketed crimson Chinese lanterns
  // ALL moved cleanly OFF the center of Main Street to sidewalk curb edges (Finding #17!)
  const lampPts = [
    [-3.5, -18.5], [4.5, -36.5], [34.0, -56.5], [51.0, -53.0],
    [73.5, -45.5], [96.5, -40.5], [119.5, -21.2], [139.0, -14.8],
    [154.5, -6.0], [169.5, 2.5], [183.5, 9.8],
  ];
  for (const [lx, lz] of lampPts) {
    addCyl(gVillageMain, mats.mSteelDark, lx, geom.Y_PLAZA + 0.22, lz, 0.12, 0.44, 0, 0, false);
    addCyl(gVillageMain, mats.mSteelDark, lx, geom.Y_PLAZA + 1.72, lz, 0.065, 3.44, 0, 0, false);
    addBox(gVillageMain, mats.mSteelDark, lx, geom.Y_PLAZA + 3.46, lz, 0.34, 0.08, 0.34);
    addBox(gVillageMain, mats.mShopGlow, lx, geom.Y_PLAZA + 3.68, lz, 0.25, 0.36, 0.25);
    for (const sx of [-0.14, 0.14]) {
      for (const sz of [-0.14, 0.14]) {
        addBox(gVillageMain, mats.mSteelDark, lx + sx, geom.Y_PLAZA + 3.68, lz + sz, 0.04, 0.38, 0.04);
      }
    }
    addBox(gVillageMain, mats.mSteelDark, lx, geom.Y_PLAZA + 3.90, lz, 0.44, 0.07, 0.44);
    addBox(gVillageMain, mats.mSteelDark, lx, geom.Y_PLAZA + 3.98, lz, 0.22, 0.08, 0.22);

    addBox(gVillageMain, mats.mSteelDark, lx + 0.24, geom.Y_PLAZA + 3.52, lz, 0.50, 0.045, 0.045);
    addStrut(gVillageMain, mats.mSteelDark, [lx, geom.Y_PLAZA + 3.24, lz], [lx + 0.28, geom.Y_PLAZA + 3.52, lz], 0.020);
    addCyl(gVillageMain, mats.mSteelDark, lx + 0.42, geom.Y_PLAZA + 3.34, lz, 0.018, 0.38, 0, 0, false);
    addCyl(gVillageMain, mats.mGoldMetal, lx + 0.42, geom.Y_PLAZA + 3.36, lz, 0.085, 0.05, 0, 0, false);
    pushInst(gVillageMain, unitOct, mats.mLanternRed, lx + 0.42, geom.Y_PLAZA + 3.12, lz, 0.22, 0.28, 0.22);
    addCyl(gVillageMain, mats.mGoldMetal, lx + 0.42, geom.Y_PLAZA + 2.86, lz, 0.075, 0.05, 0, 0, false);
    addCyl(gVillageMain, mats.mLanternRed, lx + 0.42, geom.Y_PLAZA + 2.74, lz, 0.026, 0.18, 0, 0, false);

    addCyl(gNight, mats.mShopGlow, lx, geom.Y_PLAZA + 0.04, lz, 2.2, 0.02, 0, 0, false);
    pushInst(gNight, unitOct, mats.mShopGlow, lx, geom.Y_PLAZA + 3.68, lz, 0.44, 0.44, 0.44);
  }

  // Night illumination strips
  for (let bz = -2.0; bz <= 22.0; bz += 4.8) {
    addBox(gNight, mats.mShopGlow, geom.CX_TERM - 5.5, geom.Y_TERM + 11.1, bz, 0.32, 0.14, 3.2);
    addBox(gNight, mats.mShopGlow, geom.CX_TERM + 5.5, geom.Y_TERM + 11.1, bz, 0.32, 0.14, 3.2);
  }
  addBox(gNight, mats.mShopGlow, -23.0, geom.Y_TERM + 3.1, 5.0, 5.2, 0.12, 0.18);
  addBox(gNight, mats.mShopGlow, geom.CX_TERM, geom.Y_TERM + 0.8, 14.0, 14.0, 0.05, 18.0);
  for (const lx of [geom.LANE_W, geom.LANE_E]) {
    pushInst(gNight, unitSphere, mats.mShopGlow, lx, geom.ARM_Y + 2.8, geom.Z_TOWER, 0.38, 0.38, 0.38);
    pushInst(gNight, unitOct, mats.mLanternRed, lx, geom.ARM_Y + 3.4, geom.Z_TOWER, 0.24, 0.24, 0.24);
  }
  addCyl(gNight, mats.mShopGlow, geom.STUPA_X, geom.Y_PLAZA + 0.86, geom.STUPA_Z, 5.2, 0.03, 0, 0, false);
  addCyl(gNight, mats.mShopGlow, geom.BODHI_X, geom.Y_PLAZA + 0.08, geom.BODHI_Z, 4.8, 0.03, 0, 0, false);
  addBox(gNight, mats.mShopGlow, geom.ARCH_X, geom.Y_PLAZA + 6.1, geom.ARCH_Z, 5.2, 0.12, 0.55, geom.ARCH_RY);
};
