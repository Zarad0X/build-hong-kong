// The Henderson, close range: facade lines, petal bands, roof, third-floor lobby and night lighting.
window.buildTheHendersonTower = function({ T, hk, groups, mats, math, shared }) {
  const { tower, podium, roof, plaza, garden, bridges, nightGroup } = groups;
  const { curtainGlassMat, crownGlassMat, lobbyGlassMat, champagneMetalMat, eastCoreMat, louverBackingMat, darkInteriorMat, terrazzoMat, paverMat, darkGraniteMat, turfMat, shrubMat } = mats;
  const { clamp, smoothstep, basePlanXY, basePlanNormal, lobeStaggerLevels, eastSpineWeight, tierSurfaceXY, tierSurfaceNormal, cloud39DomeY } = math;
  const { mountSculpt, stainlessMat, reflections, glassRailMat } = shared;

  mountSculpt("hendersonLowerArcade", tower, champagneMetalMat);
  mountSculpt("hendersonSkyGardenArcade", tower, champagneMetalMat);
  mountSculpt("hendersonCloud39Crown", roof, champagneMetalMat);

  // =========================================================================
  // 2. CURVED VERTICAL LOBE CREASE FINS & FLOOR SPANDREL ACCENT RIBS
  // =========================================================================
  {
    const finMat = new T.MeshStandardMaterial({
      color: 0xaab4bc,
      roughness: 0.28,
      metalness: 0.62,
    });
    hk.satin(finMat, 0.30);

    // Sleek vertical silver spline fins tracing the 5 Bauhinia lobe valleys + mid-lobe vertical ribs
    const valleyUs = [0.0, 0.20, 0.40, 0.60, 0.80];
    const finPos = [], finIdx = [];
    let vBase = 0;

    function addVerticalFin(tier, u, y0, y1, steps, depth, width) {
      for (let s = 0; s <= steps; s++) {
        const y = y0 + (y1 - y0) * (s / steps);
        const [x, z] = tierSurfaceXY(tier, u, y, 0.0);
        const [nx, nz] = tierSurfaceNormal(tier, u, y);
        const tx = nz, tz = -nx;
        const hw = 0.5 * width;
        // 3-pt triangular-chamfered fin standing proud +depth
        finPos.push(
          x - tx * hw, y, z - tz * hw,
          x + nx * depth, y, z + nz * depth,
          x + tx * hw, y, z + tz * hw
        );
      }
      for (let s = 0; s < steps; s++) {
        const r0 = vBase + s * 3, r1 = r0 + 3;
        finIdx.push(r0, r0 + 1, r1 + 1, r0, r1 + 1, r1);
        finIdx.push(r0 + 1, r0 + 2, r1 + 2, r0 + 1, r1 + 2, r1 + 1);
      }
      vBase += (steps + 1) * 3;
    }

    for (const u of valleyUs) {
      const [b1b, b1t, b2b, b2t, ct] = lobeStaggerLevels(u);
      addVerticalFin(1, u, 9.4, b1b, 10, 0.28, 0.34);
      addVerticalFin(2, u, b1t - 0.5, b2b, 10, 0.28, 0.34);
      addVerticalFin(3, u, b2t - 0.6, ct - 1.5, 14, 0.28, 0.34);
    }
    // Fine curved secondary vertical mullions on West/North/South lobes (4 per lobe)
    for (let lobe = 0; lobe < 5; lobe++) {
      for (let k = 1; k <= 4; k++) {
        const u = (lobe + k / 5) / 5;
        if (eastSpineWeight(u) > 0.55) continue;
        const [b1b, b1t, b2b, b2t, ct] = lobeStaggerLevels(u);
        addVerticalFin(1, u, 9.6, b1b, 8, 0.12, 0.14);
        addVerticalFin(2, u, b1t, b2b, 8, 0.12, 0.14);
        addVerticalFin(3, u, b2t, ct - 1.8, 12, 0.12, 0.14);
      }
    }
    const gFins = new T.BufferGeometry();
    gFins.setAttribute("position", new T.Float32BufferAttribute(finPos, 3));
    gFins.setIndex(finIdx);
    gFins.computeVertexNormals();
    tower.add(new T.Mesh(gFins, finMat));
  }

  // =========================================================================
  // 7. TIER 1 TERRACE FOLIAGE, 22/F SKY GARDEN TREES & CLOUD 39 BALCONY (04.jpg, 10.jpg!)
  // =========================================================================
  {
    const leafGeo = new T.IcosahedronGeometry(1.0, 1);
    const leafMat1 = new T.MeshStandardMaterial({ color: 0x39682e, roughness: 0.85 });
    const leafMat2 = new T.MeshStandardMaterial({ color: 0x4c7e38, roughness: 0.84 });
    const rng = hk.rng(2239);

    // Tier 1 coping terrace shrubs (visible peeking above Band 1 collar in 04.jpg & 06.jpg!)
    const t1Mats = [];
    const dummy = new T.Object3D();
    for (let i = 0; i < 48; i++) {
      const u = 0.28 + (i / 48) * 0.54; // NE, NW, Mid-W terrace shoulders
      const b1t = lobeStaggerLevels(u)[1];
      const [x, z] = tierSurfaceXY(1, u, b1t, -1.15);
      dummy.position.set(x, b1t + 0.15, z);
      const s = 0.72 + rng() * 0.48;
      dummy.scale.set(s * 1.15, s * 0.75, s * 1.15);
      dummy.rotation.set(0, rng() * 6.28, 0);
      dummy.updateMatrix();
      t1Mats.push(dummy.matrix.clone());
    }
    const t1ShrubInst = new T.InstancedMesh(leafGeo, leafMat1, t1Mats.length);
    t1Mats.forEach((m, i) => t1ShrubInst.setMatrixAt(i, m));
    tower.add(t1ShrubInst);

    // 22/F Sky Garden terrace trees & shrubs strictly INSIDE the pierced Band 2 almond arches (04.jpg! ZERO outward poke!)
    const sgMats = [];
    for (let i = 0; i < 56; i++) {
      const u = i / 56;
      if (eastSpineWeight(u) > 0.55) continue;
      const [, , b2b] = lobeStaggerLevels(u);
      const [x, z] = tierSurfaceXY(2, u, b2b + 2.5, -1.45);
      dummy.position.set(x, b2b + 2.5 + rng() * 1.9, z);
      const s = 0.58 + rng() * 0.34;
      dummy.scale.set(s, s * 1.25, s);
      dummy.rotation.set(rng(), rng() * 6.28, rng());
      dummy.updateMatrix();
      sgMats.push(dummy.matrix.clone());
    }
    const sgTreeInst = new T.InstancedMesh(leafGeo, leafMat2, sgMats.length);
    sgTreeInst.castShadow = false;
    sgMats.forEach((m, i) => sgTreeInst.setMatrixAt(i, m));
    tower.add(sgTreeInst);

    // Cloud 39 outdoor viewing balcony balustrade & cocktail tables (10.jpg, North-Center rim around x=-3.2, z=+14..+17)
    const tblMat = new T.MeshStandardMaterial({ color: 0x3b3e42, roughness: 0.42, metalness: 0.45 });
    for (const [tx, tz] of [[-2.8, 15.2], [-4.4, 14.5], [-6.0, 13.5], [-3.2, -14.8], [-5.2, -13.8]]) {
      const base = new T.Mesh(new T.CylinderGeometry(0.18, 0.36, 1.05, 10), tblMat);
      base.position.set(tx, 178.95, tz);
      const top = new T.Mesh(new T.CylinderGeometry(0.55, 0.55, 0.06, 12), terrazzoMat);
      top.position.set(tx, 179.50, tz);
      roof.add(base, top);
    }
    // Curved glass balustrade along Cloud 39 North balcony edge (10.jpg!)
    for (let k = 0; k < 12; k++) {
      const a = (k / 11) * 1.1;
      const gx = -2.2 - Math.sin(a) * 8.5;
      const gz = 16.5 - (1 - Math.cos(a)) * 3.8;
      const pane = new T.Mesh(new T.BoxGeometry(1.15, 1.25, 0.06), glassRailMat);
      pane.position.set(gx, 179.2, gz);
      pane.rotation.y = a * 0.42;
      roof.add(pane);
    }
  }

  // =========================================================================
  // 9. SPEIRS MAJOR LIQUID-LIGHT NIGHT FACADE RIM LIGHTING (nightGroup!)
  // =========================================================================
  const rimCoolMat = new T.MeshBasicMaterial({ color: 0xcbe8ff });
  const rimWarmMat = new T.MeshBasicMaterial({ color: 0xffdf9e });
  const rimSoftMat = new T.MeshBasicMaterial({ color: 0x8ec8f6 });

  {
    function addLightRibbon(pts, width, mat) {
      const pos = [], idx = [];
      for (let i = 0; i < pts.length; i++) {
        const [x, y, z, nx, nz] = pts[i];
        pos.push(x, y - width * 0.5, z, x, y + width * 0.5, z);
        if (i < pts.length - 1) {
          const a = i * 2, b = a + 1, c = a + 2, d = a + 3;
          idx.push(a, c, b, b, c, d, a, b, c, b, d, c);
        }
      }
      const g = new T.BufferGeometry();
      g.setAttribute("position", new T.Float32BufferAttribute(pos, 3));
      g.setIndex(idx);
      nightGroup.add(new T.Mesh(g, mat));
    }

    // Flowing vertical liquid-light rim strips along the 5 Bauhinia lobe creases!
    for (const u of [0.0, 0.40, 0.60, 0.80]) {
      const [b1b, b1t, b2b, b2t, ct] = lobeStaggerLevels(u);
      const pts1 = [], pts2 = [], pts3 = [];
      for (let s = 0; s <= 12; s++) {
        const y1 = 10.0 + (b1b - 10.0) * (s / 12);
        const [x1, z1] = tierSurfaceXY(1, u, y1, 0.34);
        pts1.push([x1, y1, z1, 0, 0]);
        const y2 = b1t + (b2b - b1t) * (s / 12);
        const [x2, z2] = tierSurfaceXY(2, u, y2, 0.34);
        pts2.push([x2, y2, z2, 0, 0]);
        const y3 = b2t + (ct - 2.0 - b2t) * (s / 12);
        const [x3, z3] = tierSurfaceXY(3, u, y3, 0.34);
        pts3.push([x3, y3, z3, 0, 0]);
      }
      // Build slender vertical neon tubes along creases
      for (const pts of [pts1, pts2, pts3]) {
        const curve = new T.CatmullRomCurve3(pts.map(([x, y, z]) => new T.Vector3(x, y, z)));
        nightGroup.add(new T.Mesh(new T.TubeGeometry(curve, 14, 0.16, 5, false), rimCoolMat));
      }
    }

    // Horizontal luminous rim collars tracing Band 1 shoulder, Band 2 22/F Sky Garden, and Cloud 39 eaves!
    for (const [tier, fnIdx, dy, mat] of [
      [1, 0, 0.15, rimSoftMat],
      [1, 1, 0.10, rimCoolMat],
      [2, 2, 0.15, rimWarmMat],
      [2, 3, 0.10, rimCoolMat],
      [3, 4, -0.45, rimCoolMat],
    ]) {
      const ring = [];
      const nR = 72;
      for (let i = 0; i <= nR; i++) {
        const u = (i % nR) / nR;
        const y = lobeStaggerLevels(u)[fnIdx] + dy;
        const [x, z] = tierSurfaceXY(tier, u, Math.min(lobeStaggerLevels(u)[4], y), 0.42);
        ring.push([x, y, z, 0, 0]);
      }
      addLightRibbon(ring, 0.38, mat);
    }

    // Backlit warm architectural uplight glow inside Band 1 & Band 2 pierced arcades + Cloud 39 crown glow
    const sgGlow = new T.Mesh(
      new T.CylinderGeometry(16.5, 16.5, 5.2, 32, 1, true),
      new T.MeshBasicMaterial({ color: 0xffd28a, transparent: true, opacity: 0.48, side: T.DoubleSide })
    );
    sgGlow.position.set(0, 113.5, 0);
    nightGroup.add(sgGlow);

    // Warm golden glow inside ground-level VIP drop-off soffit, 3/F main lobby & Breathing Tree uplight!
    const lobbyGlow = new T.Mesh(
      new T.CylinderGeometry(14.5, 14.8, 7.6, 28, 1, true),
      new T.MeshBasicMaterial({ color: 0xffe2a8, transparent: true, opacity: 0.55, side: T.DoubleSide })
    );
    lobbyGlow.position.set(0, 14.4, 0);
    nightGroup.add(lobbyGlow);

    const dropLight = new T.Mesh(new T.BoxGeometry(22.0, 0.12, 0.25), rimWarmMat);
    dropLight.position.set(-1.0, 4.62, -26.2);
    nightGroup.add(dropLight);

    const treeGlow = new T.Mesh(
      new T.CylinderGeometry(2.0, 1.4, 4.2, 16, 1, true),
      new T.MeshBasicMaterial({ color: 0xffe4b2, transparent: true, opacity: 0.42, side: T.DoubleSide })
    );
    treeGlow.position.set(0.0, 2.3, 42.5);
  }
  return {};
};
