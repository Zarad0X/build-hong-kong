// The Henderson, close range: ground floor, second-floor ring walkway, columns, footbridges and signs.
window.buildTheHendersonPodium = function({ T, hk, groups, mats, math, shared }) {
  const { tower, podium, roof, plaza, garden, bridges, nightGroup } = groups;
  const { curtainGlassMat, crownGlassMat, lobbyGlassMat, champagneMetalMat, eastCoreMat, louverBackingMat, darkInteriorMat, terrazzoMat, paverMat, darkGraniteMat, turfMat, shrubMat } = mats;
  const { clamp, smoothstep, basePlanXY, basePlanNormal, lobeStaggerLevels, eastSpineWeight, tierSurfaceXY, tierSurfaceNormal, cloud39DomeY } = math;
  const { mountSculpt, stainlessMat, reflections, glassRailMat } = shared;

  mountSculpt("hendersonPodiumCradles", podium, champagneMetalMat);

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

  return {
    setNight(isNight) {
      northSignMat.emissiveIntensity = isNight ? 1.45 : 0.22;
      neSignMat.emissiveIntensity = isNight ? 1.25 : 0.18;
      totemBodyMat.emissiveIntensity = isNight ? 1.30 : 0.35;
    },
  };
};
