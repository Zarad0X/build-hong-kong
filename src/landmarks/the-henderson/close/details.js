// Close-up & viewer details for The Henderson (2 Murray Road, Central, 2024).
// Loaded identically in mapExterior & viewer (ZERO leakage into distant "map").
// Mounts all 6 Blender 5.2.6 LTS sculpted assets + permanent signage, footbridges,
// 3/F Balloon Swan lobby interior, living green wall, Lambeth Walk Art Garden, and Speirs Major night rim lights.
window.buildTheHendersonCloseDetails = function({ T, hk, groups, mats, math }) {
  const { tower, podium, roof, plaza, garden, bridges, nightGroup } = groups;
  const {
    champagneMetalMat, louverBackingMat, terrazzoMat, paverMat, darkGraniteMat, shrubMat,
  } = mats;
  const { lobeStaggerLevels, eastSpineWeight, tierSurfaceXY, tierSurfaceNormal, cloud39DomeY } = math;

  // =========================================================================
  // 1. MOUNT ALL 6 BLENDER 5.2.6 LTS SCULPTED HERO ASSETS (IDENTICAL IN mapExterior & viewer!)
  // =========================================================================
  function mountSculpt(factoryName, parent, mat, pos = [0, 0, 0], castShadow = true) {
    const fn = window[factoryName];
    if (typeof fn !== "function") return null;
    const m = new T.Mesh(fn(T), mat);
    m.position.set(pos[0], pos[1], pos[2]);
    m.castShadow = castShadow;
    m.receiveShadow = true;
    parent.add(m);
    return m;
  }

  const stainlessMat = new T.MeshStandardMaterial({
    color: 0xd5dade,
    roughness: 0.22,
    metalness: 0.78,
  });
  hk.satin(stainlessMat, 0.42);

  mountSculpt("hendersonLowerArcade", tower, champagneMetalMat);
  mountSculpt("hendersonSkyGardenArcade", tower, champagneMetalMat);
  mountSculpt("hendersonCloud39Crown", roof, champagneMetalMat);
  mountSculpt("hendersonPodiumCradles", podium, champagneMetalMat);
  mountSculpt("hendersonBreathingTree", garden, stainlessMat, [0.0, 0.12, 42.5], true);
  mountSculpt("hendersonArtGardenRibbons", garden, terrazzoMat);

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
  // 3. PERMANENT REAL BUILDING SIGNAGE (04.jpg, garden_01.jpg, sign_01.jpg!)
  // =========================================================================
  const matteTaupeMat = new T.MeshStandardMaterial({
    color: 0x8e8b87,
    roughness: 0.48,
    metalness: 0.32,
  });

  // 3A. North Portal Cantilevered Architectural Fascia with "The Henderson" (04.jpg, garden_01.jpg!)
  const fasciaBox = new T.Mesh(new T.BoxGeometry(13.8, 4.15, 1.15), matteTaupeMat);
  fasciaBox.position.set(-3.2, 7.65, 24.45);
  fasciaBox.castShadow = true; fasciaBox.receiveShadow = true;
  podium.add(fasciaBox);

  // Clean structural twin cylindrical columns supporting fascia portal
  for (const cx of [-8.2, 1.8]) {
    const col = new T.Mesh(new T.CylinderGeometry(0.62, 0.68, 5.6, 16), darkGraniteMat);
    col.position.set(cx, 2.8, 24.1);
    col.castShadow = true; col.receiveShadow = true;
    podium.add(col);
  }

  // Crisp backlit white "The Henderson" sign texture on North fascia (title case per 04.jpg & garden_01.jpg!)
  const northSignTex = hk.canvas(1024, 256, (c, w, h) => {
    c.clearRect(0, 0, w, h);
    c.fillStyle = "#ffffff";
    c.font = "400 110px 'Helvetica Neue', 'Segoe UI', Arial, sans-serif";
    c.textAlign = "center";
    c.textBaseline = "middle";
    c.fillText("The Henderson", w * 0.5, h * 0.52);
  });
  const northSignMat = new T.MeshStandardMaterial({
    map: northSignTex,
    transparent: true,
    roughness: 0.28,
    metalness: 0.12,
    emissive: new T.Color(0xffffff),
    emissiveMap: northSignTex,
    emissiveIntensity: 0.42,
    depthWrite: false,
  });
  const northSignPlane = new T.Mesh(new T.PlaneGeometry(11.6, 2.9), northSignMat);
  northSignPlane.position.set(-3.2, 7.70, 25.06);
  podium.add(northSignPlane);

  // 3B. NE Entrance Carved Rounded Granite Planter Wall with "The Henderson / 2 Murray Road 美利道" (sign_01.jpg!)
  const speckledGraniteTex = hk.canvas(512, 256, (c, w, h) => {
    c.fillStyle = "#9d978e";
    c.fillRect(0, 0, w, h);
    const rng = hk.rng(202405);
    for (let i = 0; i < 6000; i++) {
      const shade = rng() < 0.45 ? "#7a746c" : (rng() < 0.75 ? "#b8b2a8" : "#56514b");
      c.fillStyle = shade;
      c.fillRect(rng() * w, rng() * h, 2 + rng() * 2, 2 + rng() * 2);
    }
    // Ashlar stone joints (sign_01.jpg)
    c.strokeStyle = "rgba(45,42,38,0.45)";
    c.lineWidth = 2;
    for (let x = 64; x < w; x += 64) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, h); c.stroke(); }
    c.beginPath(); c.moveTo(0, h * 0.72); c.lineTo(w, h * 0.72); c.stroke();
  });
  const graniteWallMat = new T.MeshStandardMaterial({
    map: speckledGraniteTex,
    color: 0xc2bcb3,
    roughness: 0.78,
    metalness: 0.05,
  });
  const nePlanter = new T.Mesh(new T.BoxGeometry(6.8, 1.55, 2.2), graniteWallMat);
  nePlanter.position.set(-26.5, 0.78, 23.3);
  nePlanter.castShadow = true; nePlanter.receiveShadow = true;
  podium.add(nePlanter);

  // Raised brushed warm-bronze lettering "The Henderson / 2 Murray Road 美利道" (sign_01.jpg!)
  const neSignTex = hk.canvas(1024, 320, (c, w, h) => {
    c.clearRect(0, 0, w, h);
    c.shadowColor = "rgba(25,20,14,0.65)";
    c.shadowOffsetX = 3; c.shadowOffsetY = 4; c.shadowBlur = 4;
    c.fillStyle = "#e3c594";
    c.font = "500 104px 'Helvetica Neue', 'Segoe UI', Arial, sans-serif";
    c.textAlign = "center"; c.textBaseline = "middle";
    c.fillText("The Henderson", w * 0.5, h * 0.34);
    c.fillStyle = "#d4ba8d";
    c.fillRect(w * 0.16, h * 0.58, w * 0.68, 5);
    c.font = "500 50px 'Helvetica Neue', 'Noto Sans TC', Arial, sans-serif";
    c.fillText("2 Murray Road 美利道", w * 0.5, h * 0.77);
  });
  const neSignMat = new T.MeshStandardMaterial({
    map: neSignTex,
    transparent: true,
    roughness: 0.34,
    metalness: 0.55,
    emissive: new T.Color(0xffdfa8),
    emissiveMap: neSignTex,
    emissiveIntensity: 0.18,
    depthWrite: false,
  });
  const neSignPlane = new T.Mesh(new T.PlaneGeometry(5.6, 1.42), neSignMat);
  neSignPlane.position.set(-26.5, 0.88, 24.43);
  podium.add(neSignPlane);

  // Lush tropical ferns bursting out of the NE granite planter (sign_01.jpg!)
  const fernMat = new T.MeshStandardMaterial({ color: 0x3b6e2f, roughness: 0.84 });
  const fernGeo = new T.DodecahedronGeometry(0.65, 1);
  for (let i = 0; i < 8; i++) {
    const f = new T.Mesh(fernGeo, fernMat);
    f.position.set(-28.9 + i * 0.72, 1.72 + (i % 3) * 0.18, 23.3 + Math.sin(i * 1.7) * 0.35);
    f.scale.set(1.15, 0.78 + (i % 2) * 0.35, 1.05);
    podium.add(f);
  }

  // 3C. NE Glowing Copper-Amber Cylindrical Wayfinding Totem (grounded cleanly to y=-0.015 m, sign_01.jpg!)
  const totemBodyMat = new T.MeshStandardMaterial({
    color: 0xd88c4a,
    roughness: 0.35,
    metalness: 0.25,
    emissive: new T.Color(0xc9732e),
    emissiveIntensity: 0.35,
  });
  const totem = new T.Mesh(new T.CylinderGeometry(0.42, 0.44, 2.55, 16), totemBodyMat);
  totem.position.set(-32.2, 1.26, 23.4);
  totem.castShadow = true;
  podium.add(totem);
  const totemCap = new T.Mesh(new T.CylinderGeometry(0.41, 0.42, 0.42, 16), darkGraniteMat);
  totemCap.position.set(-32.2, 2.74, 23.4);
  podium.add(totemCap);

  // =========================================================================
  // 4. ELEVATED PEDESTRIAN FOOTBRIDGES, SUSPENDED ACOUSTIC DISCS & STAIRS
  // Calibrated to aerial_z19.png, basemap_z19.png, 04.jpg, bridge_24.jpg, sign_01.jpg!
  // =========================================================================
  const glassRailMat = new T.MeshStandardMaterial({
    color: 0xb8d4e6,
    roughness: 0.10,
    metalness: 0.20,
    transparent: true,
    opacity: 0.48,
    side: T.DoubleSide,
  });
  const bronzeRailMat = new T.MeshStandardMaterial({
    color: 0x8a725a,
    roughness: 0.34,
    metalness: 0.65,
  });

  function addFootbridgeSpan(ax, az, bx, bz, width = 3.4, deckY = 5.4, roofH = 2.95, withColumns = true) {
    const dx = bx - ax, dz = bz - az;
    const len = Math.hypot(dx, dz);
    if (len < 0.5) return;
    const ang = Math.atan2(dx, dz);
    const grp = new T.Group();
    grp.position.set(0.5 * (ax + bx), 0, 0.5 * (az + bz));
    grp.rotation.y = ang;

    // Deck slab + matte fascia soffit
    const deck = new T.Mesh(new T.BoxGeometry(width, 0.55, len), champagneMetalMat);
    deck.position.y = deckY;
    deck.castShadow = true; deck.receiveShadow = true;
    grp.add(deck);

    // Sleek cantilevered roof canopy (bridge_24.jpg!)
    const canopy = new T.Mesh(new T.BoxGeometry(width + 0.5, 0.34, len), champagneMetalMat);
    canopy.position.y = deckY + roofH;
    canopy.castShadow = true; canopy.receiveShadow = true;
    grp.add(canopy);

    // Frameless glass balustrades & warm bronze handrails (bridge_24.jpg!)
    for (const s of [-1, 1]) {
      const curb = new T.Mesh(new T.BoxGeometry(0.18, 0.38, len), matteTaupeMat);
      curb.position.set(s * (width * 0.48), deckY + 0.44, 0);
      grp.add(curb);
      const railGlass = new T.Mesh(new T.BoxGeometry(0.05, 0.95, len), glassRailMat);
      railGlass.position.set(s * (width * 0.48), deckY + 1.05, 0);
      grp.add(railGlass);
      const handrail = new T.Mesh(new T.BoxGeometry(0.08, 0.08, len), bronzeRailMat);
      handrail.position.set(s * (width * 0.45), deckY + 1.18, 0);
      grp.add(handrail);
      // Slim roof canopy mullions every 4.2 m
      const nPosts = Math.max(2, Math.round(len / 4.2));
      for (let p = 0; p <= nPosts; p++) {
        const pz = -0.5 * len + (p / nPosts) * len;
        const post = new T.Mesh(new T.BoxGeometry(0.14, roofH, 0.14), champagneMetalMat);
        post.position.set(s * (width * 0.47), deckY + roofH * 0.5, pz);
        grp.add(post);
      }
    }

    if (withColumns) {
      const col = new T.Mesh(new T.CylinderGeometry(0.45, 0.52, deckY + 0.1, 12), matteTaupeMat);
      col.position.set(0, deckY * 0.5 - 0.05, 0);
      col.castShadow = true; col.receiveShadow = true;
      grp.add(col);
      // Grounded stone footing plinth beneath every exterior bridge pier
      const pad = new T.Mesh(new T.CylinderGeometry(1.05, 1.15, 0.22, 12), paverMat);
      pad.position.set(0, 0.05, 0);
      grp.add(pad);
    }
    bridges.add(grp);
  }

  // NW Footbridge arm routed cleanly IN FRONT of the NW cradle pier (pier z_max=22.29; bridge south edge z>=24.55! 04.jpg!)
  addFootbridgeSpan(3.6, 25.8, 33.8, 30.6, 3.2, 5.4, 2.95, true);
  // Covered portal link joining North fascia vestibule (x=+3.4, z=+24.4) cleanly to NW footbridge start (z=+25.8)
  addFootbridgeSpan(3.2, 24.1, 3.8, 26.2, 3.0, 5.4, 2.95, false);

  // NE Footbridge arm riding CLEANLY ON TOP of the rounded aluminum soffit arch (y=4.40..5.42m) with grounded outer pier!
  addFootbridgeSpan(-16.8, 22.4, -39.6, 22.4, 3.4, 5.45, 2.95, false);
  {
    const neOuterCol = new T.Mesh(new T.CylinderGeometry(0.45, 0.52, 5.55, 12), matteTaupeMat);
    neOuterCol.position.set(-38.2, 2.72, 22.4);
    neOuterCol.castShadow = true; neOuterCol.receiveShadow = true;
    const neOuterPad = new T.Mesh(new T.CylinderGeometry(1.05, 1.15, 0.22, 12), paverMat);
    neOuterPad.position.set(-38.2, 0.05, 22.4);
    bridges.add(neOuterCol, neOuterPad);
  }

  // South curved elevated footbridge routed CLEANLY SOUTH of both South cradle piers (pier z_min=-22.22; bridge north edge z=-23.95)
  // and cleanly ABOVE the South VIP drop-off canopy (canopy top y=5.75m; bridge deck bottom y=6.18m)!
  addFootbridgeSpan(12.5, -25.6, 23.2, -28.4, 2.8, 6.45, 2.75, true);
  addFootbridgeSpan(-13.5, -25.6, -28.5, -25.0, 2.8, 6.45, 2.75, true);
  addFootbridgeSpan(-13.5, -25.6, 12.5, -25.6, 2.8, 6.45, 2.75, false);

  // Iconic suspended circular stainless acoustic/light discs hanging directly below NE aluminum arch soffit (y=4.42m, sign_01.jpg!)
  {
    const discGeo = new T.CylinderGeometry(0.24, 0.24, 0.05, 12);
    const stemGeo = new T.CylinderGeometry(0.03, 0.03, 0.28, 6);
    const instD = new T.InstancedMesh(discGeo, stainlessMat, 24);
    const instS = new T.InstancedMesh(stemGeo, stainlessMat, 24);
    const dummy = new T.Object3D();
    let k = 0;
    for (let ix = 0; ix < 8; ix++) {
      for (let iz = 0; iz < 3; iz++) {
        const px = -19.8 - ix * 1.15;
        const pz = 21.5 + iz * 0.90;
        dummy.position.set(px, 4.18, pz);
        dummy.updateMatrix();
        instD.setMatrixAt(k, dummy.matrix);
        dummy.position.set(px, 4.32, pz);
        dummy.updateMatrix();
        instS.setMatrixAt(k, dummy.matrix);
        k++;
      }
    }
    bridges.add(instD, instS);
  }

  // Wide North Entrance Granite Steps descending to Lambeth Walk Art Garden (garden_01.jpg!)
  for (let s = 0; s < 7; s++) {
    const step = new T.Mesh(new T.BoxGeometry(10.6 - s * 0.2, 0.16, 0.45), paverMat);
    step.position.set(-2.5, 1.12 - s * 0.16, 23.4 + s * 0.44);
    step.receiveShadow = true;
    plaza.add(step);
  }

  // Sculptural Circular Spiral Staircase flush against North side of NW footbridge with direct top landing bridge!
  {
    const spGrp = new T.Group();
    spGrp.position.set(12.5, 0, 30.8);
    const spCore = new T.Mesh(new T.CylinderGeometry(0.65, 0.72, 5.65, 16), champagneMetalMat);
    spCore.position.y = 2.80;
    spGrp.add(spCore);
    const treadGeo = new T.BoxGeometry(1.55, 0.12, 0.44);
    const nT = 26;
    const treads = new T.InstancedMesh(treadGeo, paverMat, nT);
    const dummy = new T.Object3D();
    for (let i = 0; i < nT; i++) {
      const a = i * (Math.PI * 1.9 / nT);
      dummy.position.set(Math.cos(a) * 1.45, 0.22 + i * (5.2 / nT), Math.sin(a) * 1.45);
      dummy.rotation.set(0, -a, 0);
      dummy.updateMatrix();
      treads.setMatrixAt(i, dummy.matrix);
    }
    spGrp.add(treads);
    const spRail = new T.Mesh(new T.CylinderGeometry(2.25, 2.25, 5.6, 20, 1, true), glassRailMat);
    spRail.position.y = 3.2;
    spGrp.add(spRail);
    bridges.add(spGrp);

    // Direct covered steel-and-glass landing bridge connecting spiral stair top (12.5, 30.8) onto NW footbridge (12.5, 27.2)!
    const landDeck = new T.Mesh(new T.BoxGeometry(2.6, 0.50, 3.8), champagneMetalMat);
    landDeck.position.set(12.5, 5.4, 29.0);
    landDeck.castShadow = true; landDeck.receiveShadow = true;
    bridges.add(landDeck);
    for (const sx of [-1.22, 1.22]) {
      const lGlass = new T.Mesh(new T.BoxGeometry(0.05, 1.0, 3.2), glassRailMat);
      lGlass.position.set(12.5 + sx, 6.2, 29.1);
      const lRail = new T.Mesh(new T.BoxGeometry(0.08, 0.08, 3.2), bronzeRailMat);
      lRail.position.set(12.5 + sx, 6.65, 29.1);
      bridges.add(lGlass, lRail);
    }
  }

  // =========================================================================
  // 5. LOWER EAST LIVING GREEN WALL (sign_01.jpg background!)
  // =========================================================================
  {
    const greenWallTex = hk.canvas(512, 512, (c, w, h) => {
      c.fillStyle = "#2b4d22";
      c.fillRect(0, 0, w, h);
      const rng = hk.rng(202409);
      for (let i = 0; i < 4500; i++) {
        c.fillStyle = rng() < 0.35 ? "#3f6e2d" : (rng() < 0.7 ? "#20401a" : "#568a38");
        c.fillRect(rng() * w, rng() * h, 4 + rng() * 6, 4 + rng() * 8);
      }
      // Vertical slim reflective glass strips separating green wall bays (sign_01.jpg!)
      for (const bx of [110, 260, 410]) {
        c.fillStyle = "#486a82";
        c.fillRect(bx, 0, 38, h);
        c.fillStyle = "#88aec8";
        c.fillRect(bx + 6, 0, 10, h);
      }
    });
    const greenWallMat = new T.MeshStandardMaterial({
      map: greenWallTex,
      roughness: 0.78,
      metalness: 0.08,
    });
    const gwMesh = new T.Mesh(new T.BoxGeometry(0.45, 12.8, 15.6), greenWallMat);
    gwMesh.position.set(-19.55, 6.6, 11.2);
    gwMesh.castShadow = true; gwMesh.receiveShadow = true;
    podium.add(gwMesh);
  }

  // =========================================================================
  // 6. GROUND VIP DROP-OFF DETAILS (14.jpg) & 3/F LOBBY BALLOON SWAN (13.jpg, 17.jpg)
  // =========================================================================
  // South VIP drop-off circular basalt paving medallion, curved glass vestibule & layered planters (14.jpg!)
  const dropMedallion = new T.Mesh(new T.CylinderGeometry(4.4, 4.4, 0.05, 28), darkGraniteMat);
  dropMedallion.position.set(-2.5, 0.04, -26.4);
  dropMedallion.receiveShadow = true;
  plaza.add(dropMedallion);

  // Warm-lit VIP drop-off ground lobby vestibule & frameless glass double doors visible under mirror soffit (14.jpg!)
  const vipWarmMat = new T.MeshStandardMaterial({
    color: 0xf0e4cf,
    emissive: new T.Color(0xffdfa6),
    emissiveIntensity: 0.42,
    roughness: 0.45,
  });
  const vipInteriorWall = new T.Mesh(new T.CylinderGeometry(13.8, 13.8, 4.8, 24, 1, true, Math.PI * 0.65, Math.PI * 0.70), vipWarmMat);
  vipInteriorWall.position.set(0, 2.4, -7.8);
  podium.add(vipInteriorWall);
  // Recessed linear warm soffit LED strips under South porte-cochere canopy (14.jpg!)
  const soffitLedMat = new T.MeshBasicMaterial({ color: 0xfff0cc });
  for (const lx of [-8.0, -2.5, 3.0, 8.5]) {
    const strip = new T.Mesh(new T.BoxGeometry(2.6, 0.05, 0.16), soffitLedMat);
    strip.position.set(lx, 4.66, -26.2 + Math.abs(lx) * 0.12);
    podium.add(strip);
  }

  // Dark charcoal structural piers along South drop-off outer curb + layered potted evergreens & ferns (14.jpg)
  const potMat = new T.MeshStandardMaterial({ color: 0x242628, roughness: 0.55 });
  const bushGeo = new T.IcosahedronGeometry(0.55, 1);
  for (let i = 0; i < 5; i++) {
    const px = -12.0 + i * 6.0;
    const pz = -28.8 + Math.abs(i - 2) * 0.85;
    const pCol = new T.Mesh(new T.BoxGeometry(1.15, 4.85, 1.35), darkGraniteMat);
    pCol.position.set(px, 2.42, pz);
    pCol.castShadow = true;
    podium.add(pCol);
    const pot = new T.Mesh(new T.CylinderGeometry(0.38, 0.30, 0.52, 10), potMat);
    pot.position.set(px + 1.5, 0.28, pz + 0.55);
    plaza.add(pot);
    for (let t = 0; t < 3; t++) {
      const b = new T.Mesh(bushGeo, shrubMat);
      b.position.set(px + 1.5, 0.92 + t * 0.52, pz + 0.55);
      b.scale.set(0.92 - t * 0.22, 0.82, 0.92 - t * 0.22);
      plaza.add(b);
    }
  }

  // 3/F Main Office Lobby Interior (y = 10.6..19.0m, visible through curved North-West glass wall — 13.jpg & 17.jpg!)
  {
    const marbleMat = new T.MeshStandardMaterial({ color: 0xe6e4df, roughness: 0.22, metalness: 0.08 });
    const lobbyFloor = new T.Mesh(new T.CylinderGeometry(16.0, 16.0, 0.4, 32), marbleMat);
    lobbyFloor.position.set(0, 10.4, 0);
    podium.add(lobbyFloor);

    // Fluted satin-pewter sculptural interior columns (13.jpg & 17.jpg!)
    for (const [cx, cz] of [[8.5, 14.5], [-6.5, 14.8], [11.5, -10.5]]) {
      const col = new T.Mesh(new T.CylinderGeometry(0.95, 1.15, 8.8, 16), champagneMetalMat);
      col.position.set(cx, 14.8, cz);
      podium.add(col);
    }

    // Jeff Koons "Balloon Swan (Red)" on circular matte-white plinth in 3/F NW Lobby (13.jpg!)
    const swanGrp = new T.Group();
    swanGrp.position.set(6.8, 10.6, 13.8);
    swanGrp.rotation.y = 0.45;
    const plinth = new T.Mesh(new T.CylinderGeometry(2.35, 2.45, 0.34, 24), terrazzoMat);
    plinth.position.y = 0.17;
    swanGrp.add(plinth);
    const koonsRedMat = new T.MeshStandardMaterial({
      color: 0xa6091e,
      roughness: 0.08,
      metalness: 0.88,
      emissive: new T.Color(0x280206),
      emissiveIntensity: 0.35,
    });
    // Sculpted glossy balloon-animal lobes (body balloons + graceful curved vertical neck & beak!)
    const bGeo = new T.SphereGeometry(0.68, 16, 12);
    for (const [bx, by, bz, sx, sy, sz, rz] of [
      [-0.55, 0.92, 0.0, 1.15, 0.92, 0.95, 0.25],
      [+0.55, 0.92, 0.0, 1.15, 0.92, 0.95, -0.25],
      [0.0, 0.96, 0.62, 0.95, 0.88, 1.12, 0.0],
      [0.0, 0.96, -0.62, 0.95, 0.88, 1.12, 0.0],
      [0.0, 1.75, 0.10, 0.62, 1.15, 0.62, 0.10],
      [0.08, 2.85, 0.16, 0.48, 1.25, 0.48, -0.14],
      [-0.10, 3.68, 0.22, 0.42, 0.68, 0.42, 0.45],
    ]) {
      const lobe = new T.Mesh(bGeo, koonsRedMat);
      lobe.position.set(bx, by, bz);
      lobe.scale.set(sx, sy, sz);
      lobe.rotation.z = rz;
      swanGrp.add(lobe);
    }
    podium.add(swanGrp);

    // Twin lobby escalators rising from G/F to 3/F (17.jpg)
    const escMat = new T.MeshStandardMaterial({ color: 0x3b4248, roughness: 0.38, metalness: 0.58 });
    for (const ex of [-2.2, 0.2]) {
      const esc = new T.Mesh(new T.BoxGeometry(1.5, 0.9, 13.5), escMat);
      esc.position.set(ex, 6.2, 6.5);
      esc.rotation.x = -0.52;
      podium.add(esc);
    }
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
    nightGroup.add(treeGlow);
  }

  return {
    setNight(isNight) {
      northSignMat.emissiveIntensity = isNight ? 1.45 : 0.22;
      neSignMat.emissiveIntensity = isNight ? 1.25 : 0.18;
      totemBodyMat.emissiveIntensity = isNight ? 1.30 : 0.35;
    },
  };
};
