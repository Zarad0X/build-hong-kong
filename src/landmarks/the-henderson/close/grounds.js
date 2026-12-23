// The Henderson, close range: Lambeth Walk garden, paving, planting and streets.
window.buildTheHendersonGrounds = function({ T, hk, groups, mats, math, shared }) {
  const { tower, podium, roof, plaza, garden, bridges, nightGroup } = groups;
  const { curtainGlassMat, crownGlassMat, lobbyGlassMat, champagneMetalMat, eastCoreMat, louverBackingMat, darkInteriorMat, terrazzoMat, paverMat, darkGraniteMat, turfMat, shrubMat } = mats;
  const { clamp, smoothstep, basePlanXY, basePlanNormal, lobeStaggerLevels, eastSpineWeight, tierSurfaceXY, tierSurfaceNormal, cloud39DomeY } = math;
  const { mountSculpt, stainlessMat, reflections } = shared;

  mountSculpt("hendersonBreathingTree", garden, stainlessMat, [0.0, 0.12, 42.5], true);
  mountSculpt("hendersonArtGardenRibbons", garden, terrazzoMat);

  // =========================================================================
  // 8. LAMBETH WALK ART GARDEN LANDSCAPING, GOLDEN CORAL TREES & NORFOLK PINES (09.jpg, garden_01.jpg, bridge_21.jpg!)
  // =========================================================================
  {
    const rng = hk.rng(202509);
    const trunkMat = new T.MeshStandardMaterial({ color: 0x524538, roughness: 0.90 });
    const moundGeo = new T.IcosahedronGeometry(1.0, 1);
    const moundDarkMat = new T.MeshStandardMaterial({ color: 0x264b22, roughness: 0.90 });
    const moundMidMat = new T.MeshStandardMaterial({ color: 0x38662c, roughness: 0.88 });
    const moundBrightMat = new T.MeshStandardMaterial({ color: 0x4e7c34, roughness: 0.86 });

    // Sculpted mounded boxwood shrub pillows filling every ZHA white-terrazzo island (09.jpg!)
    const pillowBeds = [
      // Island 1: East-South kidney (foreground right in 09.jpg)
      { cx: -19.5, cz: 38.0, rx: 7.5, rz: 4.8, count: 28, y: 0.92 },
      // Island 2: East-North organic S-island (back in 09.jpg)
      { cx: -15.5, cz: 51.0, rx: 8.2, rz: 3.6, count: 24, y: 0.88 },
      // Island 3: North-West island
      { cx: +12.5, cz: 50.0, rx: 5.5, rz: 3.8, count: 18, y: 0.86 },
      // Island 4 & 5: North forecourt planters
      { cx: -12.5, cz: 29.0, rx: 4.2, rz: 1.6, count: 10, y: 0.78 },
      { cx: +9.2, cz: 29.8, rx: 4.0, rz: 1.8, count: 10, y: 0.78 },
    ];
    const mDark = [], mMid = [], mBright = [];
    const dummy = new T.Object3D();
    for (const bed of pillowBeds) {
      for (let i = 0; i < bed.count; i++) {
        const a = rng() * Math.PI * 2;
        const r = Math.sqrt(rng()) * 0.86;
        const px = bed.cx + Math.cos(a) * bed.rx * r;
        const pz = bed.cz + Math.sin(a) * bed.rz * r;
        const sc = 0.85 + rng() * 0.95;
        dummy.position.set(px, bed.y + sc * 0.28, pz);
        dummy.scale.set(sc * 1.25, sc * 0.62, sc * 1.15);
        dummy.rotation.set(0, rng() * 6.28, 0);
        dummy.updateMatrix();
        const bucket = i % 3 === 0 ? mDark : (i % 3 === 1 ? mMid : mBright);
        bucket.push(dummy.matrix.clone());
      }
    }
    for (const [arr, mat] of [[mDark, moundDarkMat], [mMid, moundMidMat], [mBright, moundBrightMat]]) {
      const im = new T.InstancedMesh(moundGeo, mat, arr.length);
      im.castShadow = true; im.receiveShadow = true;
      arr.forEach((m, i) => im.setMatrixAt(i, m));
      garden.add(im);
    }

    // Tall slender feathery Norfolk Island Pines / Araucaria conifers strictly INSIDE terrazzo islands & rooted solidly to y=0.0!
    const pineSpots = [
      [-12.5, 51.5, 13.5], [-21.2, 51.6, 15.2], [-23.8, 39.8, 14.4],
      [-17.2, 49.4, 11.8], [-22.6, 35.8, 10.5], [14.8, 51.5, 12.2],
    ];
    const pineBoughMat = new T.MeshStandardMaterial({ color: 0x203f21, roughness: 0.90 });
    const pineTiers = [];
    for (const [tx, tz, th] of pineSpots) {
      const trunkH = th * 0.95;
      const tr = new T.Mesh(new T.CylinderGeometry(0.11, 0.22, trunkH, 8), trunkMat);
      tr.position.set(tx, trunkH * 0.5 - 0.02, tz);
      tr.castShadow = true;
      garden.add(tr);
      const nWhorls = 9;
      for (let w = 0; w < nWhorls; w++) {
        const fw = w / (nWhorls - 1);
        const wy = 3.0 + fw * (th - 2.6);
        const wr = (1.85 - fw * 1.25) * (0.88 + 0.16 * ((w * 3) % 2));
        // 5 radially splayed feathery branches per whorl (realistic airy Araucaria silhouette from 09.jpg!)
        for (let b = 0; b < 5; b++) {
          const ang = b * (Math.PI * 2 / 5) + w * 0.62;
          const dist = wr * 0.56;
          dummy.position.set(tx + Math.cos(ang) * dist, wy, tz + Math.sin(ang) * dist);
          dummy.scale.set(wr * 0.52, 0.26 + (1 - fw) * 0.14, wr * 0.34);
          dummy.rotation.set(0.12, -ang, 0.18);
          dummy.updateMatrix();
          pineTiers.push(dummy.matrix.clone());
        }
      }
    }
    const pineInst = new T.InstancedMesh(moundGeo, pineBoughMat, pineTiers.length);
    pineInst.castShadow = true; pineInst.receiveShadow = true;
    pineTiers.forEach((m, i) => pineInst.setMatrixAt(i, m));
    garden.add(pineInst);

    // Broadleaf sculptural canopy trees strictly INSIDE terrazzo islands & rooted solidly down to y=0.0!
    for (const [tx, tz, th] of [[-16.8, 35.8, 6.2], [9.8, 49.2, 6.8], [15.4, 48.2, 5.8]]) {
      const trunkH = th * 0.72;
      const tr = new T.Mesh(new T.CylinderGeometry(0.12, 0.18, trunkH, 8), trunkMat);
      tr.position.set(tx, trunkH * 0.5 - 0.02, tz);
      garden.add(tr);
      for (let c = 0; c < 4; c++) {
        const a = c * 1.57 + 0.4;
        const cl = new T.Mesh(moundGeo, c % 2 ? moundMidMat : moundBrightMat);
        cl.position.set(tx + Math.cos(a) * 1.1, 0.85 + th * 0.66 + (c % 2) * 0.55, tz + Math.sin(a) * 1.1);
        cl.scale.set(1.65, 1.15, 1.55);
        cl.castShadow = true;
        garden.add(cl);
      }
    }

    // Two Iconic Golden-Illuminated Sculptural Branching Coral/Tree Art Totems (rooted cleanly down to y=0.0, garden_01.jpg!)
    const coralFrameMat = new T.MeshStandardMaterial({ color: 0x7a654a, roughness: 0.38, metalness: 0.62 });
    const coralGlowMat = new T.MeshStandardMaterial({
      color: 0xf7d294,
      emissive: new T.Color(0xffb85c),
      emissiveIntensity: 0.55,
      roughness: 0.25,
    });
    function addCoralArtTree(cx, cz, scale = 1.0, rotY = 0) {
      const grp = new T.Group();
      grp.position.set(cx, 0.0, cz);
      grp.rotation.y = rotY;
      grp.scale.setScalar(scale);
      const branches = [
        [0, 0, 0, 0, 3.0, 0, 0.32],
        [0, 2.2, 0, -1.25, 4.1, 0.25, 0.22],
        [0, 2.4, 0, +1.15, 4.3, -0.20, 0.22],
        [-0.7, 3.2, 0.15, -1.75, 5.1, 0.35, 0.17],
        [-0.5, 3.3, 0.10, -0.25, 5.4, 0.40, 0.18],
        [+0.6, 3.4, -0.10, +1.70, 5.2, -0.30, 0.17],
        [+0.4, 3.6, -0.10, +0.45, 5.5, -0.35, 0.17],
      ];
      for (const [x0, y0, z0, x1, y1, z1, th] of branches) {
        const a = new T.Vector3(x0, y0, z0), b = new T.Vector3(x1, y1, z1);
        const dir = b.clone().sub(a);
        const len = dir.length();
        const bar = new T.Mesh(new T.BoxGeometry(th, len, th * 0.72), coralFrameMat);
        bar.position.copy(a).lerp(b, 0.5);
        bar.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), dir.clone().normalize());
        bar.castShadow = true;
        grp.add(bar);
        // Illuminated amber sculptural leaf node at tip
        const tip = new T.Mesh(new T.BoxGeometry(th * 1.45, th * 1.45, th * 0.85), coralGlowMat);
        tip.position.copy(b);
        grp.add(tip);
      }
      garden.add(grp);
    }
    addCoralArtTree(-10.5, 29.0, 1.05, 0.25);
    addCoralArtTree(8.5, 29.8, 0.88, -0.35);

    // Dark architectural garden light poles solidly grounded to y=-0.02 m with base collars (09.jpg)
    const poleMat = new T.MeshStandardMaterial({ color: 0x2c3035, roughness: 0.42, metalness: 0.55 });
    for (const [lx, lz] of [[-17.0, 39.2], [-11.5, 46.5], [-4.8, 35.0], [7.2, 41.0], [13.5, 48.5]]) {
      const pole = new T.Mesh(new T.CylinderGeometry(0.08, 0.10, 4.2, 8), poleMat);
      pole.position.set(lx, 2.08, lz);
      const collar = new T.Mesh(new T.CylinderGeometry(0.16, 0.19, 0.14, 10), poleMat);
      collar.position.set(lx, 0.06, lz);
      garden.add(pole, collar);
    }
  }

  return {};
};
