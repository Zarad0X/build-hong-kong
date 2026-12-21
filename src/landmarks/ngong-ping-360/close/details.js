/* Close-up & Viewer Details for Ngong Ping 360 (昂坪 360).
 * Mounts all 5 Blender 5.2.6 LTS sculpted geometries with identical instance counts
 * in both `mapExterior` and `viewer`, plus real permanent bilingual station/village signage.
 */
window.buildNgongPing360CloseDetails = function buildNgongPing360CloseDetails(ctx) {
  const { T, hk, rand, groups, mats, helpers, geom } = ctx;
  const { gTerminal, gCableway, gStupa, gVillageWest, gVillageMain, gBodhi, gArchway, gNight } = groups;
  const { addBox, addCyl, pushInst, unitSphere } = helpers;
  const PI = Math.PI, TAU = 2 * PI;

  function makeSignPlane(w, h, cw, ch, paint, extraMat = {}) {
    const tex = hk.canvas(cw, ch, paint);
    tex.wrapS = tex.wrapT = T.ClampToEdgeWrapping;
    const mat = new T.MeshBasicMaterial({
      map: tex,
      transparent: !!extraMat.transparent,
      depthWrite: extraMat.depthWrite !== undefined ? extraMat.depthWrite : true,
      toneMapped: false,
      side: extraMat.side || T.FrontSide,
    });
    return new T.Mesh(new T.PlaneGeometry(w, h), mat);
  }

  function placeSign(parent, mesh, x, y, z, ry = 0, rx = 0) {
    mesh.position.set(x, y, z);
    mesh.rotation.set(rx, ry, 0);
    parent.add(mesh);
    return mesh;
  }

  // =========================================================================
  // 1. BLENDER ASSET #1: NGONG PING 360 GONDOLA CABINS (14 instances)
  //    Mix of Standard Cabins (cobalt blue / champagne skirt) & Crystal Cabins (glass floor!)
  // =========================================================================
  if (typeof window.np360GondolaCabin === "function") {
    const cabinGeo = window.np360GondolaCabin(T);
    const placements = geom.gondolaPlacements;
    const imFrame = new T.InstancedMesh(cabinGeo, mats.mCabinSilver, placements.length);
    const dummy = new T.Object3D();

    // Shared cabin glass hull, lower skirt, roof & floor geometries for crisp instancing
    const glassGeo = new T.CylinderGeometry(0.92, 0.96, 1.32, 6);
    glassGeo.rotateY(PI / 6);
    const skirtGeo = new T.CylinderGeometry(0.98, 0.78, 0.72, 6);
    skirtGeo.rotateY(PI / 6);
    const floorGeo = new T.BoxGeometry(1.36, 0.06, 1.44);
    const benchGeo = new T.BoxGeometry(1.18, 0.14, 0.34);

    // Cabin side logo band texture ("昂坪 NGONG PING 360")
    const bandTex = hk.canvas(512, 96, (c, w, h) => {
      c.fillStyle = "#194382";
      c.fillRect(0, 0, w, h);
      c.fillStyle = "#2b86be";
      c.fillRect(0, 68, w, 14);
      c.fillStyle = "#48a846";
      c.fillRect(0, 82, w, 14);
      c.fillStyle = "#ffffff";
      c.font = "bold 38px sans-serif";
      c.textAlign = "center";
      c.textBaseline = "middle";
      c.fillText("昂坪 NGONG PING 360", w / 2, 36);
    });
    const mBand = new T.MeshBasicMaterial({ map: bandTex, toneMapped: false });
    const bandGeo = new T.PlaneGeometry(1.42, 0.28);

    for (let i = 0; i < placements.length; i++) {
      const gp = placements[i];
      const gy = gp.inside ? gp.y : geom.evalTrackY(gp.z);
      // Mirror hanger arm +X offset outward for west vs east track so cabins clear pylon saddles cleanly!
      const ry = gp.x < geom.CX_TERM ? 0 : PI;
      dummy.position.set(gp.x, gy, gp.z);
      dummy.rotation.set(0, ry, 0);
      dummy.scale.set(1, 1, 1);
      dummy.updateMatrix();
      imFrame.setMatrixAt(i, dummy.matrix);

      // Panoramic wrap-around glass cabin body
      pushInst(gCableway, glassGeo, mats.mGlassCabin, gp.x, gy - 3.04, gp.z, 1.0, 1.0, 1.06, 0, ry, 0);
      if (gp.crystal) {
        // Crystal / Crystal+ Cabin: silver lower trim + iconic transparent aquamarine glass floor!
        pushInst(gCableway, skirtGeo, mats.mGlassCabin, gp.x, gy - 4.02, gp.z, 0.99, 0.95, 1.05, 0, ry, 0);
        pushInst(gCableway, floorGeo, mats.mCrystalFloor, gp.x, gy - 4.44, gp.z, 1, 1, 1, 0, ry, 0);
      } else {
        // Standard Cabin: deep cobalt-blue or champagne metallic louvered lower skirt + solid floor
        const skirtMat = i % 3 === 0 ? mats.mCabinChamp : mats.mCabinBlue;
        pushInst(gCableway, skirtGeo, skirtMat, gp.x, gy - 4.04, gp.z, 1.0, 1.0, 1.06, 0, ry, 0);
        pushInst(gCableway, floorGeo, mats.mCabinSilver, gp.x, gy - 4.44, gp.z, 1, 1, 1, 0, ry, 0);
      }
      // Interior passenger benches visible through panoramic glass
      pushInst(gCableway, benchGeo, mats.mGranite, gp.x, gy - 3.92, gp.z - 0.56, 1, 1, 1, 0, ry, 0);
      pushInst(gCableway, benchGeo, mats.mGranite, gp.x, gy - 3.92, gp.z + 0.56, 1, 1, 1, 0, ry, 0);

      // Cabin logo strip on outer side
      const sideSign = gp.x < geom.CX_TERM ? -1 : 1;
      const bm = new T.Mesh(bandGeo, mBand);
      bm.position.set(gp.x + sideSign * 0.96, gy - 3.66, gp.z);
      bm.rotation.y = sideSign * PI * 0.5;
      gCableway.add(bm);

      // Night cabin glow beacon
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

    // Blue-and-white Tower 7 Leitner identification plaque (cabin_standard.jpg, pylon_3.jpg)
    const towerSign = makeSignPlane(1.45, 1.85, 256, 320, (c, w, h) => {
      c.fillStyle = "#165094";
      c.fillRect(0, 0, w, h);
      c.strokeStyle = "#ffffff";
      c.lineWidth = 10;
      c.strokeRect(10, 10, w - 20, h - 20);
      c.fillStyle = "#ffffff";
      c.font = "bold 170px sans-serif";
      c.textAlign = "center";
      c.textBaseline = "middle";
      c.fillText("7", w / 2, h * 0.44);
      c.font = "bold 36px sans-serif";
      c.fillText("LEITNER", w / 2, h * 0.80);
    });
    placeSign(gCableway, towerSign, geom.CX_TERM, geom.ARM_Y - 2.1, geom.Z_TOWER + 1.98, 0);
  }

  // =========================================================================
  // 3. BLENDER ASSET #3: ANCIENT BODHI BANYAN TREE (1 centerpiece instance)
  //    With carved hollow-trunk sandstone Buddha (bodhi_2023_05.jpg), dense canopy & wishing ribbons!
  // =========================================================================
  if (typeof window.np360BodhiTree === "function") {
    const treeGeo = window.np360BodhiTree(T);
    const treeMesh = new T.Mesh(treeGeo, mats.mBark);
    treeMesh.position.set(geom.BODHI_X, geom.Y_PLAZA, geom.BODHI_Z);
    treeMesh.rotation.y = 0.28; // hollow Buddha niche faces SW straight onto Bodhi Courtyard & Main Street!
    gBodhi.add(treeMesh);

    // Carved pale-sandstone meditating Buddha seated inside the hollow trunk alcove (bodhi_2023_05.jpg!)
    const gBud = new T.Group();
    gBud.position.set(geom.BODHI_X + 0.04, geom.Y_PLAZA + 0.56, geom.BODHI_Z + 0.08);
    gBud.rotation.y = 0.28;
    gBodhi.add(gBud);
    const mSandBuddha = new T.MeshStandardMaterial({ color: "#d9c6ad", roughness: 0.78 });
    // Cross-legged lotus base & folded knees
    addCyl(gBud, mSandBuddha, 0, 0.22, 0.06, 0.44, 0.36);
    // Seated torso & draped robe shoulders
    addCyl(gBud, mSandBuddha, 0, 0.68, 0.02, 0.28, 0.62);
    pushInst(gBud, unitSphere, mSandBuddha, 0, 0.88, 0.02, 0.32, 0.22, 0.22);
    // Serene head & coiled ushnisha crown
    pushInst(gBud, unitSphere, mSandBuddha, 0, 1.24, 0.04, 0.19, 0.23, 0.20);
    pushInst(gBud, unitSphere, mSandBuddha, 0, 1.46, 0.04, 0.11, 0.10, 0.11);

    // Lush layered Bodhi Banyan foliage crown (bodhi_2023_02.jpg) + crimson wishing ribbons & orange prayer orbs!
    const leafMats = [mats.mFoliageA, mats.mFoliageB, mats.mFoliageC];
    const crownNodes = [
      [0.0, 6.9, 0.0, 3.6, 2.1], [2.8, 6.2, 1.5, 2.8, 1.8], [-3.0, 6.0, 1.4, 2.9, 1.8],
      [2.6, 6.1, -2.2, 2.7, 1.8], [-2.8, 6.3, -2.0, 2.8, 1.9], [0.4, 7.6, -0.8, 2.6, 1.6],
      [-1.4, 5.4, 3.0, 2.2, 1.4], [1.8, 5.3, 2.9, 2.1, 1.4], [0.0, 5.8, -3.4, 2.4, 1.6],
      [3.8, 5.2, -0.3, 2.2, 1.4], [-3.9, 5.1, -0.2, 2.2, 1.4],
    ];
    for (let i = 0; i < crownNodes.length; i++) {
      const [dx, dy, dz, rx, ry] = crownNodes[i];
      pushInst(gBodhi, unitSphere, leafMats[i % 3], geom.BODHI_X + dx, geom.Y_PLAZA + dy, geom.BODHI_Z + dz, rx, ry, rx);
    }
    // Iconic hanging red wishing ribbons & orange prayer baubles dotted across the Bodhi tree branches!
    for (let k = 0; k < 28; k++) {
      const a = k * 2.39996;
      const rr = 1.6 + (k % 5) * 0.72;
      const hx = geom.BODHI_X + Math.cos(a) * rr;
      const hz = geom.BODHI_Z + Math.sin(a) * rr;
      const hy = geom.Y_PLAZA + 4.35 + (k % 4) * 0.65;
      addBox(gBodhi, mats.mBannerRed, hx, hy, hz, 0.07, 0.34, 0.02, a);
      if (k % 2 === 0) pushInst(gBodhi, unitSphere, mats.mGoldTile, hx, hy + 0.22, hz, 0.11, 0.11, 0.11);
    }
  }

  // =========================================================================
  // 4. BLENDER ASSET #4: CRIMSON CHINESE BLESSING DRUMS (10 instances)
  //    8 at Terminal Entry Steps/Plaza + 2 beside Bodhi Tree (hk2017_185.jpg, bodhi_2023_02.jpg)
  // =========================================================================
  if (typeof window.np360BlessingDrum === "function") {
    const drumGeo = window.np360BlessingDrum(T);
    const dps = geom.drumPlacements;
    const imDrums = new T.InstancedMesh(drumGeo, mats.mDrumCrimson, dps.length);
    const dummy = new T.Object3D();

    const headGeo = new T.CircleGeometry(0.54, 20);
    for (let i = 0; i < dps.length; i++) {
      const dp = dps[i];
      dummy.position.set(dp.x, dp.y, dp.z);
      dummy.rotation.set(0, dp.ry, 0);
      dummy.scale.set(1, 1, 1);
      dummy.updateMatrix();
      imDrums.setMatrixAt(i, dummy.matrix);

      // Authentic white calligraphy drumhead with red border & Chinese/English blessing!
      const headTex = hk.canvas(256, 256, (c, w, h) => {
        c.fillStyle = "#f4efe2";
        c.fillRect(0, 0, w, h);
        c.strokeStyle = "#a61e20";
        c.lineWidth = 14;
        c.beginPath();
        c.arc(w / 2, h / 2, 114, 0, TAU);
        c.stroke();
        c.lineWidth = 4;
        c.beginPath();
        c.arc(w / 2, h / 2, 98, 0, TAU);
        c.stroke();
        c.fillStyle = "#9c1b1d";
        c.font = "bold 76px serif";
        c.textAlign = "center";
        c.textBaseline = "middle";
        c.fillText(dp.zh[0], w / 2, h * 0.36);
        c.fillText(dp.zh[1], w / 2, h * 0.68);
      });
      const mHead = new T.MeshBasicMaterial({ map: headTex, toneMapped: false });
      const parentGrp = i < 8 ? gStupa : gBodhi;
      // Place drumhead on BOTH +Z and -Z faces of drum shell (offset 0.565m along local Z)
      const sinR = Math.sin(dp.ry), cosR = Math.cos(dp.ry);
      for (const s of [-1, 1]) {
        const hm = new T.Mesh(headGeo, mHead);
        hm.position.set(dp.x + sinR * s * 0.568, dp.y + 1.62, dp.z + cosR * s * 0.568);
        hm.rotation.y = dp.ry + (s < 0 ? PI : 0);
        parentGrp.add(hm);
      }
      // Gold horizontal English blessing plaque under front of drum (hk2017_185.jpg!)
      const enPlate = makeSignPlane(1.24, 0.28, 320, 72, (c, w, h) => {
        c.fillStyle = "#b8964c";
        c.fillRect(0, 0, w, h);
        c.fillStyle = "#9e1c1e";
        c.font = "bold 36px sans-serif";
        c.textAlign = "center";
        c.textBaseline = "middle";
        c.fillText(dp.en, w / 2, h / 2);
      });
      placeSign(parentGrp, enPlate, dp.x + sinR * 0.44, dp.y + 0.94, dp.z + cosR * 0.44, dp.ry);

      // Iconic tall crimson swallowtail banner pole behind the 8 Entry Plaza drums (hk2017_185.jpg!)
      if (dp.flag) {
        const px = dp.x - sinR * 0.42, pz = dp.z - cosR * 0.42;
        addCyl(gStupa, mats.mSteelGalv, px, dp.y + 1.95, pz, 0.032, 3.9);
        addBox(gStupa, mats.mBannerRed, px - cosR * 0.34, dp.y + 3.18, pz + sinR * 0.34, 0.68, 1.35, 0.03, dp.ry + 0.15);
      }
    }
    imDrums.instanceMatrix.needsUpdate = true;
    gStupa.add(imDrums);
  }

  // =========================================================================
  // 5. BLENDER ASSET #5: LINGNAN CURLED CERAMIC RIDGE FINIALS (16 instances)
  //    2 on SE Entrance Archway, 8 on Linong Octagonal Pagoda, 4 on Discovery Pavilion, 2 on WwB gable
  // =========================================================================
  if (typeof window.np360ArchwayFinial === "function") {
    const finialGeo = window.np360ArchwayFinial(T);
    const finialTransforms = [];
    const sinA = Math.sin(geom.ARCH_RY), cosA = Math.cos(geom.ARCH_RY);
    // 2 crowning main lintel ends of SE Entrance Archway (village_gate_2023.jpg!)
    for (const sx of [-1, 1]) {
      finialTransforms.push({
        x: geom.ARCH_X + cosA * (sx * 3.18),
        y: geom.Y_PLAZA + 6.46,
        z: geom.ARCH_Z - sinA * (sx * 3.18),
        ry: geom.ARCH_RY + (sx < 0 ? PI : 0),
        s: 1.05,
      });
    }
    // 8 seated flush onto the 8 exact octagonal hip corners of Linong Tea Pavilion (CylinderGeometry vertices at a = k*TAU/8!)
    for (let k = 0; k < 8; k++) {
      const a = k * (TAU / 8);
      finialTransforms.push({
        x: 9.2 + Math.cos(a) * 4.90,
        y: geom.linongRoofY - 0.09,
        z: -16.8 + Math.sin(a) * 4.90,
        ry: -a,
        s: 0.72,
      });
    }
    // 4 seated flush onto the upper golden-orange roof hip corners of Cable Car Discovery Centre (bodhi_2023_02.jpg!)
    const sinD = Math.sin(geom.DISC_RY), cosD = Math.cos(geom.DISC_RY);
    for (let k = 0; k < 4; k++) {
      const a = k * (PI * 0.5) + PI * 0.25;
      const lx = Math.cos(a) * 5.2, lz = Math.sin(a) * 5.2;
      finialTransforms.push({
        x: geom.DISC_X + lx * cosD + lz * sinD,
        y: geom.Y_PLAZA + 8.83,
        z: geom.DISC_Z - lx * sinD + lz * cosD,
        ry: geom.DISC_RY - a,
        s: 0.78,
      });
    }
    // 2 seated flush onto the ceramic ridge crest ends of Walking with Buddha grey-tiled gable (wwb_2023_01.jpg)
    const wwbSin = Math.sin(-0.18), wwbCos = Math.cos(-0.18);
    for (const sx of [-1, 1]) {
      const lu = sx * 4.55, lv = -1.35;
      finialTransforms.push({
        x: 87.6 + lu * wwbCos + lv * wwbSin,
        y: geom.Y_PLAZA + 8.70,
        z: -43.4 - lu * wwbSin + lv * wwbCos,
        ry: -0.18 + (sx < 0 ? PI : 0),
        s: 0.76,
      });
    }

    const imFinials = new T.InstancedMesh(finialGeo, mats.mGraniteDark, finialTransforms.length);
    const dummy = new T.Object3D();
    for (let i = 0; i < finialTransforms.length; i++) {
      const f = finialTransforms[i];
      dummy.position.set(f.x, f.y, f.z);
      dummy.rotation.set(0, f.ry, 0);
      dummy.scale.set(f.s, f.s, f.s);
      dummy.updateMatrix();
      imFinials.setMatrixAt(i, dummy.matrix);
    }
    imFinials.instanceMatrix.needsUpdate = true;
    gArchway.add(imFinials);
  }

  // =========================================================================
  // 6. REAL PERMANENT SIGNAGE (STRICTLY PHOTO-VERIFIED — ZERO FAKE SHOP NAMES!)
  // =========================================================================

  // 6a. Terminal Gable Raised Logo: "昂坪 NGONG PING 360" (term_2018.jpg, hk2017_329.jpg, term_2023_01.jpg)
  // Positioned cleanly below the sloped coping on NNE gable wall Z = 5.26 with generous white margin!
  const np360Logo = makeSignPlane(5.2, 1.56, 1024, 308, (c, w, h) => {
    c.clearRect(0, 0, w, h);
    c.shadowColor = "rgba(0,0,0,0.34)";
    c.shadowBlur = 8;
    c.shadowOffsetX = 4;
    c.shadowOffsetY = 5;
    c.fillStyle = "#1c2226";
    c.font = "900 86px sans-serif";
    c.textAlign = "left";
    c.textBaseline = "middle";
    c.fillText("昂", 36, 102);
    c.fillText("坪", 36, 204);
    c.font = "bold 82px sans-serif";
    c.fillText("NGONG", 136, 102);
    c.font = "bold 104px sans-serif";
    c.fillText("PING", 136, 204);
    c.font = "italic 900 212px sans-serif";
    c.fillStyle = "#1980c2";
    c.fillText("3", 488, 168);
    c.fillStyle = "#13856f";
    c.fillText("6", 624, 174);
    c.fillStyle = "#5aa82c";
    c.fillText("0", 764, 162);
  }, { transparent: true, depthWrite: false });
  placeSign(gTerminal, np360Logo, -23.8, geom.Y_TERM + 3.92, 5.24, PI);

  // 6b. Terminal Covered Passage Hanging Sign: "昂坪360 · 售票處及纜車月台入口" (hk2017_183.jpg!)
  const tickSign = makeSignPlane(3.2, 1.35, 640, 270, (c, w, h) => {
    c.fillStyle = "#1e4b7a";
    c.fillRect(0, 0, w, h);
    c.fillStyle = "#ffffff";
    c.font = "bold 36px sans-serif";
    c.textAlign = "center";
    c.textBaseline = "middle";
    c.fillText("昂坪 NGONG PING 360", w / 2, 54);
    c.font = "bold 48px sans-serif";
    c.fillText("售票處及纜車月台入口", w / 2, 134);
    c.font = "26px sans-serif";
    c.fillText("Ticketing Office and Cable Car Platform Entry", w / 2, 206);
  });
  addBox(gTerminal, mats.mSteelDark, -29.8, geom.Y_TERM + 3.45, 4.32, 3.28, 1.42, 0.14);
  placeSign(gTerminal, tickSign, -29.8, geom.Y_TERM + 3.45, 4.24, PI);

  // 6c. Terminal Exterior Sign facing NNE Departure Bay ("昂坪纜車站 CABLE CAR TERMINAL")
  const baySign = makeSignPlane(10.6, 1.15, 1024, 128, (c, w, h) => {
    c.fillStyle = "#2b3238";
    c.fillRect(0, 0, w, h);
    c.fillStyle = "#f2efe6";
    c.font = "bold 42px sans-serif";
    c.textAlign = "center";
    c.textBaseline = "middle";
    c.fillText("昂坪纜車站  NGONG PING CABLE CAR TERMINAL", w / 2, h / 2);
  });
  placeSign(gTerminal, baySign, geom.CX_TERM, geom.Y_TERM + 11.45, -4.86, PI);

  // 6d. SE Entrance Archway Permanent Bilingual Lintel (BOTH front & back faces! village_gate_2023.jpg!)
  const archTex = hk.canvas(1024, 176, (c, w, h) => {
    c.fillStyle = "#533e33";
    c.fillRect(0, 0, w, h);
    c.fillStyle = "#ecd188";
    c.textBaseline = "middle";
    c.textAlign = "left";
    c.font = "bold 34px sans-serif";
    c.fillText("NGONG PING", 84, 56);
    c.font = "bold 62px sans-serif";
    c.fillText("VILLAGE", 82, 114);
    c.textAlign = "right";
    c.font = "bold 84px serif";
    c.fillText("昂 坪 市 集", w - 76, 90);
  });
  const mArchSign = new T.MeshBasicMaterial({ map: archTex, toneMapped: false });
  const archGeo = new T.PlaneGeometry(5.50, 0.90);
  const sinA = Math.sin(geom.ARCH_RY), cosA = Math.cos(geom.ARCH_RY);
  for (const s of [-1, 1]) {
    const am = new T.Mesh(archGeo, mArchSign);
    am.position.set(geom.ARCH_X + sinA * s * 0.225, geom.Y_PLAZA + 5.62, geom.ARCH_Z + cosA * s * 0.225);
    am.rotation.y = geom.ARCH_RY + (s < 0 ? PI : 0);
    gArchway.add(am);
  }

  // 6e. Linong Tea Pavilion Plaque: "立農茗茶 LINONG TEA" (hk2017_334.jpg!)
  const linongSign = makeSignPlane(2.6, 0.85, 512, 168, (c, w, h) => {
    c.fillStyle = "#4d2f2b";
    c.fillRect(0, 0, w, h);
    c.strokeStyle = "#d9c298";
    c.lineWidth = 6;
    c.strokeRect(8, 8, w - 16, h - 16);
    c.fillStyle = "#efe2c6";
    c.textAlign = "center";
    c.textBaseline = "middle";
    c.font = "bold 62px serif";
    c.fillText("立農茗茶", w / 2, 64);
    c.font = "bold 32px sans-serif";
    c.fillText("LINONG TEA", w / 2, 126);
  });
  placeSign(gStupa, linongSign, 9.2 - 2.35, geom.Y_PLAZA + 4.95, -16.8 + 2.35, -PI * 0.25);

  // 6f. Walking with Buddha (與佛同行) Courtyard Signboard (wwb_2023_01.jpg!)
  const wwbSign = makeSignPlane(6.8, 3.8, 768, 430, (c, w, h) => {
    const g = c.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, "#7c4624");
    g.addColorStop(0.55, "#cf8c42");
    g.addColorStop(1, "#a65432");
    c.fillStyle = g;
    c.fillRect(0, 0, w, h);
    // Warm sunlit halo motif behind title
    const rg = c.createRadialGradient(w * 0.64, h * 0.56, 20, w * 0.64, h * 0.56, 175);
    rg.addColorStop(0, "rgba(255,238,185,0.85)");
    rg.addColorStop(1, "rgba(255,210,120,0)");
    c.fillStyle = rg;
    c.fillRect(0, 0, w, h);
    c.fillStyle = "#fff4d4";
    c.font = "bold 46px serif";
    c.textAlign = "center";
    c.fillText("與 佛 同 行", w * 0.30, 150);
    c.font = "bold 34px sans-serif";
    c.fillText("WALKING WITH BUDDHA", w * 0.50, 260);
    c.font = "28px serif";
    c.fillText("昂坪市集文化展覽", w * 0.50, 336);
  });
  placeSign(gVillageMain, wwbSign, 87.3, geom.Y_PLAZA + 4.8, -42.95, -0.18);

  // 6g. Bodhi Wishing Shrine Carved Wooden Board "菩提許願亭" & Hexagonal Wishing Plaques (bodhi_2016_38.jpg!)
  const bodhiBoard = makeSignPlane(3.8, 0.88, 768, 178, (c, w, h) => {
    c.fillStyle = "#7a5238";
    c.fillRect(0, 0, w, h);
    c.strokeStyle = "#482d1c";
    c.lineWidth = 10;
    c.strokeRect(8, 8, w - 16, h - 16);
    c.fillStyle = "#1d1a18";
    c.font = "bold 104px serif";
    c.textAlign = "center";
    c.textBaseline = "middle";
    c.fillText("菩 提 許 願 亭", w / 2, h / 2);
  });
  placeSign(gBodhi, bodhiBoard, 112.4 + Math.sin(0.32) * 0.26, geom.Y_PLAZA + 2.66, -38.8 + Math.cos(0.32) * 0.26, 0.32);
  // Rows of pale-wood hexagonal wishing plaques ("願") hanging on the rack!
  for (let row = 0; row < 3; row++) {
    for (let col = 0; col < 6; col++) {
      const lx = -1.25 + col * 0.50;
      const ly = 1.15 + row * 0.36;
      const wx = 112.4 + Math.cos(0.32) * lx + Math.sin(0.32) * 0.14;
      const wz = -38.8 - Math.sin(0.32) * lx + Math.cos(0.32) * 0.14;
      addBox(gBodhi, mats.mCreamWall, wx, geom.Y_PLAZA + ly, wz, 0.26, 0.24, 0.03, 0.32);
    }
  }

  // 6h. Cable Car Discovery Centre (纜車探知館) & Motion 360 (360動感影院) Signage (bodhi_2023_02.jpg!)
  const discSign = makeSignPlane(4.4, 1.05, 768, 184, (c, w, h) => {
    c.fillStyle = "#3a434a";
    c.fillRect(0, 0, w, h);
    c.fillStyle = "#f4f2ec";
    c.textAlign = "center";
    c.textBaseline = "middle";
    c.font = "bold 62px sans-serif";
    c.fillText("纜車探知館", w / 2, 62);
    c.font = "bold 36px sans-serif";
    c.fillText("Cable Car Discovery Centre", w / 2, 134);
  });
  const sinD = Math.sin(geom.DISC_RY), cosD = Math.cos(geom.DISC_RY);
  placeSign(gBodhi, discSign, geom.DISC_X + sinD * 5.38 + cosD * 1.4, geom.Y_PLAZA + 3.65, geom.DISC_Z + cosD * 5.38 - sinD * 1.4, geom.DISC_RY);
  // Secondary vertical slate sign facing the Bodhi Tree courtyard (bodhi_2023_02.jpg!)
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
  placeSign(gBodhi, discVert, geom.DISC_X - cosD * 5.38 - sinD * 1.6, geom.Y_PLAZA + 2.35, geom.DISC_Z + sinD * 5.38 - cosD * 1.6, geom.DISC_RY - PI * 0.5);

  const motionSign = makeSignPlane(4.6, 0.92, 768, 154, (c, w, h) => {
    c.fillStyle = "#263850";
    c.fillRect(0, 0, w, h);
    c.fillStyle = "#f4c44e";
    c.textAlign = "center";
    c.textBaseline = "middle";
    c.font = "bold 54px sans-serif";
    c.fillText("360動感影院  Motion 360", w / 2, h / 2);
  });
  placeSign(gBodhi, motionSign, geom.DISC_X + cosD * 5.38 + sinD * 0.2, geom.Y_PLAZA + 3.65, geom.DISC_Z - sinD * 5.38 + cosD * 0.2, geom.DISC_RY + PI * 0.5);

  // 6i. Ngong Ping Nature Centre (昂坪自然中心) Permanent Wall Sign (village_2024_12.jpg!)
  const natSign = makeSignPlane(4.4, 0.85, 768, 148, (c, w, h) => {
    c.fillStyle = "#ecebe4";
    c.fillRect(0, 0, w, h);
    // Green AFCD leaf badge on left
    c.fillStyle = "#2a7b42";
    c.beginPath();
    c.arc(82, h / 2, 46, 0, TAU);
    c.fill();
    c.fillStyle = "#253028";
    c.textAlign = "left";
    c.textBaseline = "middle";
    c.font = "bold 52px sans-serif";
    c.fillText("昂坪自然中心", 150, 56);
    c.font = "bold 28px sans-serif";
    c.fillText("Ngong Ping Nature Centre", 150, 110);
  });
  placeSign(gVillageMain, natSign, 130.6, geom.Y_PLAZA + 3.65, -17.6, -2.84);

  // 6j. Official Ngong Ping Village Map Directory Kiosk (village_map_2023.jpg, wwb_2023_01.jpg!)
  const mapBoard = makeSignPlane(1.75, 1.45, 384, 320, (c, w, h) => {
    c.fillStyle = "#ebe6da";
    c.fillRect(0, 0, w, h);
    c.fillStyle = "#5a9a36";
    c.fillRect(14, 14, w - 28, 36);
    c.fillStyle = "#ffffff";
    c.font = "bold 20px sans-serif";
    c.fillText("昂坪市集 NGONG PING VILLAGE", 26, 38);
    // Stylized village map diagram
    c.fillStyle = "#9dc45c";
    c.fillRect(14, 58, w - 28, 136);
    c.fillStyle = "#d8c9a8";
    c.fillRect(28, 122, w - 56, 26);
    c.fillStyle = "#c83028";
    c.fillRect(182, 86, 62, 34);
    c.fillStyle = "#3a4248";
    c.font = "16px sans-serif";
    c.fillText("1-24 Shops · Bodhi Shrine · Cable Car", 26, 232);
    c.fillText("10:00am - 6:00pm", 26, 268);
  });
  addBox(gVillageMain, mats.mTimberDark, 68.5, geom.Y_PLAZA + 1.15, -49.5, 1.92, 2.30, 0.22, -0.25);
  placeSign(gVillageMain, mapBoard, 68.55, geom.Y_PLAZA + 1.32, -49.36, -0.25);

  // =========================================================================
  // 7. STREET FURNITURE, LANTERNS, PATIO UMBRELLAS, BENCHES & NIGHT LIGHTS
  // =========================================================================
  // Outdoor green & burgundy patio umbrellas in Entry Plaza & Main Street (wwb_2023_01.jpg, village_plaza_2013.jpg)
  const umbrellaSpecs = [
    [22.5, -39.5, false], [28.0, -43.0, true], [14.0, -42.5, false],
    [76.0, -37.2, true], [83.5, -35.0, false], [104.0, -29.5, false],
  ];
  const umbCone = new T.ConeGeometry(1.65, 0.58, 8);
  for (const [ux, uz, burg] of umbrellaSpecs) {
    addCyl(gVillageMain, mats.mTimberDark, ux, geom.Y_PLAZA + 1.15, uz, 0.045, 2.30);
    pushInst(gVillageMain, umbCone, burg ? mats.mUmbrellaBurg : mats.mUmbrellaGreen, ux, geom.Y_PLAZA + 2.38, uz, 1, 1, 1);
    addCyl(gVillageMain, mats.mTimberDark, ux, geom.Y_PLAZA + 0.72, uz, 0.52, 0.06);
  }

  // Dark-wood Chinese park benches flanking Stupa Square, Main Street & SE Entrance Archway (village_gate_2023.jpg)
  const benchSpecs = [
    [-11.2, 11.2, 0.5], [4.2, 12.2, -0.5], [14.5, -34.2, 0.3],
    [136.0, -24.5, -0.4], [186.5, 11.5, geom.ARCH_RY], [199.5, 3.0, geom.ARCH_RY],
  ];
  for (const [bx, bz, ry] of benchSpecs) {
    addBox(gVillageMain, mats.mTimberDark, bx, geom.Y_PLAZA + 0.45, bz, 1.85, 0.09, 0.54, ry);
    addBox(gVillageMain, mats.mSteelDark, bx, geom.Y_PLAZA + 0.22, bz, 1.55, 0.42, 0.44, ry);
  }

  // Traditional Ngong Ping dark-bronze village streetlamps & bracketed crimson lanterns along Main Street!
  // All lamps placed cleanly off archway centerline along street curbs (village_gate_2023.jpg!)
  const lampPts = [
    [-8.0, -16.0], [8.0, -34.0], [32.0, -52.0], [56.0, -47.0],
    [74.0, -42.5], [96.0, -36.5], [119.5, -24.5], [138.0, -21.0],
    [158.0, -11.5], [176.0, -1.5], [187.8, 10.6],
  ];
  for (let i = 0; i < lampPts.length; i++) {
    const [lx, lz] = lampPts[i];
    // Lamp pole with moulded base pedestal
    addCyl(gVillageMain, mats.mSteelDark, lx, geom.Y_PLAZA + 0.22, lz, 0.12, 0.44);
    addCyl(gVillageMain, mats.mSteelDark, lx, geom.Y_PLAZA + 1.72, lz, 0.065, 3.44);
    // Open-framed Chinese bronze lantern head exposing warm glowing mShopGlow glass panes on all 4 sides!
    addBox(gVillageMain, mats.mSteelDark, lx, geom.Y_PLAZA + 3.46, lz, 0.34, 0.08, 0.34);
    addBox(gVillageMain, mats.mShopGlow, lx, geom.Y_PLAZA + 3.68, lz, 0.25, 0.36, 0.25);
    for (const sx of [-0.14, 0.14]) {
      for (const sz of [-0.14, 0.14]) {
        addBox(gVillageMain, mats.mSteelDark, lx + sx, geom.Y_PLAZA + 3.68, lz + sz, 0.04, 0.38, 0.04);
      }
    }
    addBox(gVillageMain, mats.mSteelDark, lx, geom.Y_PLAZA + 3.90, lz, 0.44, 0.07, 0.44);
    addBox(gVillageMain, mats.mSteelDark, lx, geom.Y_PLAZA + 3.98, lz, 0.22, 0.08, 0.22);

    // Bracketed crimson Chinese lantern solidly mounted to pole via horizontal arm, gusset brace & hanger rod!
    addBox(gVillageMain, mats.mSteelDark, lx + 0.24, geom.Y_PLAZA + 3.52, lz, 0.50, 0.045, 0.045);
    helpers.addStrut(gVillageMain, mats.mSteelDark, [lx, geom.Y_PLAZA + 3.24, lz], [lx + 0.28, geom.Y_PLAZA + 3.52, lz], 0.020);
    addCyl(gVillageMain, mats.mSteelDark, lx + 0.42, geom.Y_PLAZA + 3.34, lz, 0.018, 0.38);
    addCyl(gVillageMain, mats.mGoldMetal, lx + 0.42, geom.Y_PLAZA + 3.36, lz, 0.085, 0.05);
    pushInst(gVillageMain, unitSphere, mats.mLanternRed, lx + 0.42, geom.Y_PLAZA + 3.12, lz, 0.22, 0.28, 0.22);
    addCyl(gVillageMain, mats.mGoldMetal, lx + 0.42, geom.Y_PLAZA + 2.86, lz, 0.075, 0.05);
    addCyl(gVillageMain, mats.mLanternRed, lx + 0.42, geom.Y_PLAZA + 2.74, lz, 0.026, 0.18);

    // Warm golden night light pool on cobblestones & overhead halo (toggled in night view)
    addCyl(gNight, mats.mShopGlow, lx, geom.Y_PLAZA + 0.04, lz, 2.2, 0.02);
    pushInst(gNight, unitSphere, mats.mShopGlow, lx, geom.Y_PLAZA + 3.68, lz, 0.44, 0.44, 0.44);
  }

  // Night illumination strips inside Terminal departure soffit, Tower 7 beacons, Stupa Square, Bodhi Tree & Archway
  for (let bz = -2.0; bz <= 22.0; bz += 4.8) {
    addBox(gNight, mats.mShopGlow, geom.CX_TERM - 5.5, geom.Y_TERM + 11.1, bz, 0.32, 0.14, 3.2);
    addBox(gNight, mats.mShopGlow, geom.CX_TERM + 5.5, geom.Y_TERM + 11.1, bz, 0.32, 0.14, 3.2);
  }
  addBox(gNight, mats.mShopGlow, -23.8, geom.Y_TERM + 3.1, 5.0, 4.8, 0.12, 0.18);
  addBox(gNight, mats.mShopGlow, geom.CX_TERM, geom.Y_TERM + 0.8, 14.0, 14.0, 0.05, 18.0);
  // Tower 7 saddle floodlights & red aviation obstruction lights (pylon_3.jpg)
  for (const lx of [geom.LANE_W, geom.LANE_E]) {
    pushInst(gNight, unitSphere, mats.mShopGlow, lx, geom.ARM_Y + 2.8, geom.Z_TOWER, 0.38, 0.38, 0.38);
    pushInst(gNight, unitSphere, mats.mLanternRed, lx, geom.ARM_Y + 3.4, geom.Z_TOWER, 0.24, 0.24, 0.24);
  }
  addCyl(gNight, mats.mShopGlow, geom.STUPA_X, geom.Y_PLAZA + 0.86, geom.STUPA_Z, 5.2, 0.03);
  addCyl(gNight, mats.mShopGlow, geom.BODHI_X, geom.Y_PLAZA + 0.08, geom.BODHI_Z, 4.8, 0.03);
  addBox(gNight, mats.mShopGlow, geom.ARCH_X, geom.Y_PLAZA + 6.1, geom.ARCH_Z, 5.2, 0.12, 0.55, geom.ARCH_RY);
};
