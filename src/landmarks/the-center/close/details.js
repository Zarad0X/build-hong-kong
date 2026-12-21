// Close-up & Viewer assembly for The Center (中環中心 · 99 Queen's Road Central):
// Mounts all 5 Blender 5.2.6 sculpted assets identically in BOTH mapExterior and viewer tiers:
//   1. theCenterSpireMast     x 1  (51.5 m cruciform lattice steel spire mast & dish pod)
//   2. theCenterCorbelPyramid x 4  (45-deg cantilevered inverted glass-steel soffit corbels)
//   3. theCenterPodiumChevron x 8  (beveled stainless K/chevron mega-braces around all 4 podium faces)
//   4. theCenterBronzeBulls   x 1  (Samues Leung 2012 cast-bronze oxen sculpture in reflecting pool)
//   5. theCenterRotundaBay    x 28 (circular spider-glass rotunda structural truss bays)
// Plus: visible spider-glass lobby interior, escalators, real permanent bilingual signage, Cheung Fat Garden details,
// and the iconic multicolored progressive-density horizontal neon/LED night lighting matrix!
window.buildTheCenterCloseDetails = function(ctx) {
  const { T, hk, groups, mats, dims } = ctx;
  const { tower, podium, ground, nightGroup } = groups;
  const { HS, TIP, WING, Y_POD, Y_CORB0, Y_CORB1, Y_SQ_A_TOP, Y_CAP_TOP, Y_SHAFT_TOP, Y_ROOF_PIT } = dims;

  const _d = new T.Object3D();
  const bayAngles = [0, Math.PI * 0.5, Math.PI, -Math.PI * 0.5];

  // =========================================================================
  // 1. BLENDER SCULPTED ASSET #1: 54.0m STEEL LATTICE SPIRE MAST (1 instance, 292.0 -> 346.0 m!)
  // =========================================================================
  if (typeof window.theCenterSpireMast === "function") {
    const spireMesh = new T.Mesh(window.theCenterSpireMast(T), mats.spireMat);
    spireMesh.position.set(0, Y_ROOF_PIT, 0);
    spireMesh.scale.set(1.03, (346.0 - Y_ROOF_PIT) / 51.5, 1.03);
    spireMesh.castShadow = spireMesh.receiveShadow = true;
    tower.add(spireMesh);
  }

  // =========================================================================
  // 2. BLENDER SCULPTED ASSET #2: 4x INVERTED CORBEL PYRAMIDS (4 instances)
  // =========================================================================
  if (typeof window.theCenterCorbelPyramid === "function") {
    const corbelGeo = window.theCenterCorbelPyramid(T);
    const corbelInst = new T.InstancedMesh(corbelGeo, mats.corbelGlassMat, 4);
    bayAngles.forEach((ang, k) => {
      _d.position.set(Math.sin(ang) * HS, Y_CORB0, Math.cos(ang) * HS);
      _d.rotation.set(0, ang, 0);
      _d.scale.set(1, 1, 1);
      _d.updateMatrix();
      corbelInst.setMatrixAt(k, _d.matrix);
    });
    corbelInst.instanceMatrix.needsUpdate = true;
    corbelInst.castShadow = corbelInst.receiveShadow = true;
    tower.add(corbelInst);
  }

  // =========================================================================
  // 3. BLENDER SCULPTED ASSET #3: 8x PODIUM K-BRACE CHEVRONS (8 instances)
  // Left bay '>' (scale.x = +1) & right bay '<' (scale.x = -1) on all 4 sides!
  // =========================================================================
  if (typeof window.theCenterPodiumChevron === "function") {
    const chevGeo = window.theCenterPodiumChevron(T);
    const chevInst = new T.InstancedMesh(chevGeo, mats.dimpledSteelMat, 8);
    let idx = 0;
    for (let s = 0; s < 4; s++) {
      const ang = s * Math.PI * 0.5;
      for (const side of [-1, 1]) {
        const u = side * 14.5;
        const rOut = 20.42;
        _d.position.set(Math.cos(ang) * u + Math.sin(ang) * rOut, 0, -Math.sin(ang) * u + Math.cos(ang) * rOut);
        _d.rotation.set(0, ang, 0);
        // side = -1 (left bay): '>' points inward (+x toward center). side = +1 (right bay): '<' points inward (-x).
        _d.scale.set(side === -1 ? 1 : -1, 1, 1);
        _d.updateMatrix();
        chevInst.setMatrixAt(idx++, _d.matrix);
      }
    }
    chevInst.instanceMatrix.needsUpdate = true;
    chevInst.castShadow = chevInst.receiveShadow = true;
    podium.add(chevInst);
  }

  // =========================================================================
  // 4. BLENDER SCULPTED ASSET #4: SAMUES LEUNG'S BRONZE OXEN PAIR (1 instance)
  // =========================================================================
  if (typeof window.theCenterBronzeBulls === "function") {
    const bronzeMat = new T.MeshStandardMaterial({
      color: 0x7e5d3e,
      roughness: 0.28,
      metalness: 0.72,
    });
    hk.satin(bronzeMat, 0.48);
    const bullsMesh = new T.Mesh(window.theCenterBronzeBulls(T), bronzeMat);
    // Seated cleanly atop the semi-circular dark granite pedestal (y = 1.04 m) facing west/SW into the plaza (ref_09/10!)
    bullsMesh.position.set(17.55, 1.04, 41.2);
    bullsMesh.rotation.y = -Math.PI * 0.08;
    bullsMesh.castShadow = bullsMesh.receiveShadow = true;
    ground.add(bullsMesh);

    // 8 small stainless upward pool floodlights along the front rim of the bull plinth (ref_10.jpg!)
    const spotGeo = new T.BoxGeometry(0.24, 0.16, 0.20);
    const spotInst = new T.InstancedMesh(spotGeo, mats.steelMat, 8);
    for (let i = 0; i < 8; i++) {
      const zOff = -2.45 + i * 0.70;
      _d.position.set(15.75, 1.12, 41.2 + zOff);
      _d.rotation.set(0, 0.25, 0);
      _d.scale.set(1, 1, 1);
      _d.updateMatrix();
      spotInst.setMatrixAt(i, _d.matrix);
    }
    spotInst.instanceMatrix.needsUpdate = true;
    ground.add(spotInst);

    // Architectural brushed-aluminum vertical louver panels on the east plaza backdrop wall (ref_09.jpg, NO fake ads!)
    const panelBackMat = new T.MeshStandardMaterial({ color: 0xd4dde2, roughness: 0.32, metalness: 0.24 });
    for (let k = -3; k <= 3; k++) {
      const pan = new T.Mesh(new T.BoxGeometry(0.14, 7.6, 1.85), panelBackMat);
      pan.position.set(21.1, 4.4, 41.2 + k * 2.15);
      const mull = new T.Mesh(new T.BoxGeometry(0.24, 8.2, 0.14), mats.steelMat);
      mull.position.set(21.1, 4.4, 41.2 + k * 2.15 + 1.07);
      ground.add(pan, mull);
    }
    const topBar = new T.Mesh(new T.BoxGeometry(0.45, 0.28, 16.6), mats.steelMat);
    topBar.position.set(21.25, 8.55, 41.2);
    ground.add(topBar);
  }

  // =========================================================================
  // 5. BLENDER SCULPTED ASSET #5: 28x CIRCULAR ROTUNDA STRUCTURAL BAYS
  // =========================================================================
  if (typeof window.theCenterRotundaBay === "function") {
    const rotGeo = window.theCenterRotundaBay(T);
    const rotInst = new T.InstancedMesh(rotGeo, mats.steelMat, 28);
    const a0 = (122.0 * Math.PI) / 180.0;
    const stepA = ((296.0 / 28.0) * Math.PI) / 180.0;
    for (let k = 0; k < 28; k++) {
      // rotunda_canopy.py puts bay center on +X (x = R cos a, z = R sin a).
      // Rotating around Y by -theta maps +X (1,0,0) -> (cos theta, 0, sin theta)!
      const th = a0 + (k + 0.5) * stepA;
      _d.position.set(0, 0, 0);
      _d.rotation.set(0, -th, 0);
      _d.scale.set(1, 1, 1);
      _d.updateMatrix();
      rotInst.setMatrixAt(k, _d.matrix);
    }
    rotInst.instanceMatrix.needsUpdate = true;
    rotInst.castShadow = rotInst.receiveShadow = true;
    podium.add(rotInst);
  }

  // =========================================================================
  // 6. POINT-FIXED SPIDER-GLASS LOBBY MULLIONS, DOORS & VISIBLE INTERIOR CONCOURSE
  // Verified from crop_podium.jpg, ref_07.jpg, ref_11.jpg, ref_12.jpg, ref_13.jpg
  // =========================================================================
  // Subtle polished dark forest-green veined marble concourse floor (strictly INSIDE the enclosed lobby & 296-deg rotunda!)
  const marbleTex = hk.canvas(512, 512, (c, w, h) => {
    c.fillStyle = "#2b433f";
    c.fillRect(0, 0, w, h);
    const rng = hk.rng(2014);
    // Subtle organic mineral patches
    for (let i = 0; i < 120; i++) {
      const shade = 36 + Math.floor(rng() * 34);
      c.fillStyle = `rgba(${shade}, ${shade + 22}, ${shade + 18}, 0.28)`;
      c.fillRect(rng() * w, rng() * h, 24 + rng() * 56, 18 + rng() * 44);
    }
    // Delicate natural stone veins
    for (let i = 0; i < 42; i++) {
      c.strokeStyle = i % 3 === 0 ? "rgba(186,204,198,0.16)" : "rgba(88,122,114,0.22)";
      c.lineWidth = 0.8 + rng() * 1.4;
      c.beginPath();
      const sx = rng() * w, sy = rng() * h;
      c.moveTo(sx, sy);
      c.lineTo(sx + 60 + rng() * 80, sy + (rng() - 0.5) * 35);
      c.stroke();
    }
    // Crisp white inlaid marble slab border strips (ref_07.jpg!)
    c.fillStyle = "rgba(218, 224, 220, 0.42)";
    c.fillRect(0, 128, w, 4);
    c.fillRect(0, 384, w, 4);
    c.strokeStyle = "rgba(25, 38, 36, 0.45)";
    c.lineWidth = 2;
    for (let i = 0; i < w; i += 64) {
      c.beginPath(); c.moveTo(i, 0); c.lineTo(i, h); c.stroke();
      c.beginPath(); c.moveTo(0, i); c.lineTo(w, i); c.stroke();
    }
  });
  marbleTex.wrapS = marbleTex.wrapT = T.RepeatWrapping;
  marbleTex.repeat.set(7, 7);
  const marbleMat = new T.MeshStandardMaterial({
    map: marbleTex,
    roughness: 0.22,
    metalness: 0.14,
  });

  // Interior marble floor strictly confined to Square B footprint (+-20.8m) + 296-deg enclosed rotunda sector!
  // Keeps Queen's Road Central outdoor plaza (z > 20.8, x in [-16..+16]) 100% clean light-grey granite!
  const lobbyFloorSq = new T.Mesh(new T.BoxGeometry(41.6, 0.12, 41.6), marbleMat);
  lobbyFloorSq.position.y = 0.05;
  lobbyFloorSq.receiveShadow = true;
  const rotFloorSector = new T.Mesh(
    new T.CylinderGeometry(32.9, 32.9, 0.10, 48, 1, false, (32 * Math.PI) / 180, (296 * Math.PI) / 180),
    marbleMat
  );
  rotFloorSector.position.y = 0.04;
  rotFloorSector.receiveShadow = true;
  podium.add(lobbyFloorSq, rotFloorSector);

  // Upper 2/F mezzanine slab & warm luminous ceiling soffit visible behind the spider-glass curtain wall (crop_podium.jpg!)
  const warmCeilMat = new T.MeshStandardMaterial({
    color: 0xf0ece0,
    roughness: 0.65,
    emissive: 0xffe6b8,
    emissiveIntensity: 0.52,
  });
  const warmDownlightMat = new T.MeshStandardMaterial({
    color: 0xfff4d6,
    emissive: 0xffe4a8,
    emissiveIntensity: 1.35,
  });
  // Mezzanine gallery slab at y = 6.8 m wrapping the interior core + terrace greenery planters (visible in crop_podium.jpg!)
  const mezzSlab = new T.Mesh(new T.BoxGeometry(38.0, 0.55, 38.0), mats.lightGraniteMat);
  mezzSlab.position.y = 6.65;
  podium.add(mezzSlab);
  const lobbyCeil = new T.Mesh(new T.BoxGeometry(38.8, 0.25, 38.8), warmCeilMat);
  lobbyCeil.position.y = 18.85;
  podium.add(lobbyCeil);
  // Warm recessed ceiling downlight panels above the recessed QRC main entrance portal (y = 5.2 m)
  for (let i = -3; i <= 3; i++) {
    const dl = new T.Mesh(new T.BoxGeometry(0.9, 0.08, 0.9), warmDownlightMat);
    dl.position.set(i * 2.1, 5.18, 18.8);
    podium.add(dl);
  }
  // Indoor greenery planter trough sitting right behind the 2/F spider-glass wall (directly seen in crop_podium.jpg!)
  const inPlanter = new T.Mesh(new T.BoxGeometry(13.4, 0.65, 1.1), mats.darkGraniteMat);
  inPlanter.position.set(0, 7.25, 18.5);
  podium.add(inPlanter);
  for (let i = -4; i <= 4; i++) {
    const plant = new T.Mesh(new T.DodecahedronGeometry(0.55, 0), mats.bushMat);
    plant.position.set(i * 1.45, 7.85, 18.5);
    plant.scale.set(0.85, 1.15, 0.85);
    podium.add(plant);
  }

  // Twin sweeping stainless-steel lobby escalators rising from G/F (z=+15.2) up to 2/F mezzanine (z=+10.2, ref_13.jpg!)
  for (const sx of [-3.6, 3.6]) {
    const escTruss = new T.Mesh(new T.BoxGeometry(1.55, 0.95, 9.6), mats.dimpledSteelMat);
    escTruss.position.set(sx, 3.55, 13.6);
    escTruss.rotation.x = 0.56;
    podium.add(escTruss);
    for (const bs of [-0.72, 0.72]) {
      const bal = new T.Mesh(new T.BoxGeometry(0.08, 1.05, 9.5), mats.lobbyGlassMat);
      bal.position.set(sx + bs, 4.45, 13.6);
      bal.rotation.x = 0.56;
      const rail = new T.Mesh(new T.BoxGeometry(0.11, 0.09, 9.6), mats.darkTrimMat);
      rail.position.set(sx + bs, 4.98, 13.6);
      rail.rotation.x = 0.56;
      podium.add(bal, rail);
    }
  }

  // Point-fixed spider-glass structural grid (vertical fins & horizontal tension rods) on all 4 center grand lobbies!
  const vFinGeo = new T.BoxGeometry(0.09, 12.4, 0.34);
  const hRodGeo = new T.CylinderGeometry(0.04, 0.04, 15.2, 6);
  const vFinInst = new T.InstancedMesh(vFinGeo, mats.steelMat, 28);
  const hRodInst = new T.InstancedMesh(hRodGeo, mats.steelMat, 24);
  let vfi = 0, hri = 0;
  for (let s = 0; s < 4; s++) {
    const ang = s * Math.PI * 0.5;
    for (let j = -3; j <= 3; j++) {
      const u = j * 2.15;
      _d.position.set(Math.cos(ang) * u + Math.sin(ang) * 20.1, 13.0, -Math.sin(ang) * u + Math.cos(ang) * 20.1);
      _d.rotation.set(0, ang, 0);
      _d.scale.set(1, 1, 1);
      _d.updateMatrix();
      vFinInst.setMatrixAt(vfi++, _d.matrix);
    }
    for (let k = 0; k < 6; k++) {
      const yh = 7.6 + k * 2.05;
      _d.position.set(Math.sin(ang) * 20.28, yh, Math.cos(ang) * 20.28);
      _d.rotation.set(0, ang, Math.PI * 0.5);
      _d.scale.set(1, 1, 1);
      _d.updateMatrix();
      hRodInst.setMatrixAt(hri++, _d.matrix);
    }
  }
  vFinInst.instanceMatrix.needsUpdate = true;
  hRodInst.instanceMatrix.needsUpdate = true;
  podium.add(vFinInst, hRodInst);

  // Main QRC double frameless glass entrance doors + vertical tubular stainless handles (ref_11.jpg!)
  for (const dx of [-3.2, 0.0, 3.2]) {
    const doorFrame = new T.Mesh(new T.BoxGeometry(2.6, 0.14, 0.18), mats.steelMat);
    doorFrame.position.set(dx, 2.75, 16.88);
    podium.add(doorFrame);
    for (const hs of [-0.14, 0.14]) {
      const handle = new T.Mesh(new T.CylinderGeometry(0.025, 0.025, 1.45, 8), mats.steelMat);
      handle.position.set(dx + hs, 1.35, 17.02);
      podium.add(handle);
    }
  }

  // =========================================================================
  // 7. REAL PERMANENT BILINGUAL SIGNAGE (verified from ref_06.jpg, ref_11.jpg, ref_12.jpg)
  // Helper draws the authentic 8-pointed star emblem of The Center!
  // =========================================================================
  function drawEightStar(c, cx, cy, r, stroke, fill) {
    c.save();
    c.translate(cx, cy);
    for (const rot of [0, Math.PI * 0.25]) {
      c.save();
      c.rotate(rot);
      if (fill) { c.fillStyle = fill; c.fillRect(-r, -r, r * 2, r * 2); }
      if (stroke) { c.strokeStyle = stroke; c.lineWidth = r * 0.14; c.strokeRect(-r, -r, r * 2, r * 2); }
      c.restore();
    }
    c.restore();
  }

  function makeSignMat(wPx, hPx, paintFn, emissiveHex = 0x000000, emissiveInt = 0.0) {
    const tex = hk.canvas(wPx, hPx, paintFn);
    return new T.MeshStandardMaterial({
      map: tex,
      roughness: 0.28,
      metalness: 0.22,
      emissive: emissiveHex,
      emissiveMap: emissiveInt > 0 ? tex : null,
      emissiveIntensity: emissiveInt,
    });
  }

  // A. Queen's Road Central Main Entrance Overhead Fascia Sign (z = +21.1, y = 6.0 m)
  const qrcSignMat = makeSignMat(1024, 192, (c, w, h) => {
    c.fillStyle = "#2b363c";
    c.fillRect(0, 0, w, h);
    // Pale brushed aluminum inlaid border
    c.strokeStyle = "#a8bcc4";
    c.lineWidth = 4;
    c.strokeRect(8, 8, w - 16, h - 16);
    drawEightStar(c, 96, h * 0.5, 34, "#dff0f4", null);
    c.fillStyle = "#eef5f7";
    c.font = "600 62px 'Noto Sans TC', 'PingFang HK', sans-serif";
    c.textBaseline = "middle";
    c.fillText("中 環 中 心", 168, h * 0.44);
    c.font = "600 44px 'Helvetica Neue', Arial, sans-serif";
    c.fillStyle = "#c8dde4";
    c.fillText("THE CENTER", 535, h * 0.44);
    c.font = "500 26px 'Helvetica Neue', Arial, sans-serif";
    c.fillStyle = "#98b4be";
    c.fillText("99 QUEEN'S ROAD CENTRAL · 皇后大道中 99 號", 168, h * 0.80);
  }, 0x8cc8dc, 0.24);
  const qrcSign = new T.Mesh(new T.BoxGeometry(11.6, 1.35, 0.16), qrcSignMat);
  qrcSign.position.set(0, 6.02, 21.02);
  podium.add(qrcSign);

  // B. East Jubilee Street Podium Frosted-Cyan Illuminated Signboard & Curved Glass Canopy (ref_06.jpg!)
  const jubSignMat = makeSignMat(1024, 160, (c, w, h) => {
    // Pale frosted mint-cyan glass signboard exactly as seen in ref_06.jpg!
    const g = c.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, "#cde4e0");
    g.addColorStop(1, "#a7cbc6");
    c.fillStyle = g;
    c.fillRect(0, 0, w, h);
    c.strokeStyle = "#5c7876";
    c.lineWidth = 5;
    c.strokeRect(4, 4, w - 8, h - 8);
    drawEightStar(c, 74, h * 0.5, 30, "#243b3e", null);
    c.fillStyle = "#1c3336";
    c.font = "600 66px 'Noto Sans TC', 'PingFang HK', sans-serif";
    c.textBaseline = "middle";
    c.fillText("中 環 中 心", 140, h * 0.52);
    c.font = "600 48px 'Helvetica Neue', Arial, sans-serif";
    c.fillText("THE CENTER", 545, h * 0.52);
  }, 0xa4dcd4, 0.22);
  // Perforated bronze wall backing + illuminated cyan signboard on +X face ONLY + tinted glass canopy with steel ribs (ref_06.jpg!)
  const jubWall = new T.Mesh(new T.BoxGeometry(0.45, 5.2, 13.2), mats.darkTrimMat);
  jubWall.position.set(34.2, 2.6, 8.5);
  const jubSign = new T.Mesh(new T.BoxGeometry(0.18, 1.35, 11.4), [
    jubSignMat, mats.darkTrimMat, mats.darkTrimMat, mats.darkTrimMat, mats.darkTrimMat, mats.darkTrimMat,
  ]);
  jubSign.position.set(34.5, 4.35, 8.5);
  const jubCanopy = new T.Mesh(new T.BoxGeometry(2.8, 0.08, 13.8), mats.rotundaGlassMat);
  jubCanopy.position.set(35.6, 5.45, 8.5);
  jubCanopy.rotation.z = -0.14;
  podium.add(jubWall, jubSign, jubCanopy);
  for (let i = -3; i <= 3; i++) {
    const rib = new T.Mesh(new T.BoxGeometry(2.9, 0.14, 0.10), mats.steelMat);
    rib.position.set(35.6, 5.36, 8.5 + i * 2.15);
    rib.rotation.z = -0.14;
    podium.add(rib);
  }

  // C. Queen's Road Central Plaza Low Granite Entry Marker (x = -4.2, z = +56.5)
  const totemSignMat = makeSignMat(512, 256, (c, w, h) => {
    c.fillStyle = "#323c40";
    c.fillRect(0, 0, w, h);
    c.strokeStyle = "#8aa0a8";
    c.lineWidth = 4;
    c.strokeRect(10, 10, w - 20, h - 20);
    drawEightStar(c, 78, 86, 28, "#e6f2f5", null);
    c.fillStyle = "#f2f6f8";
    c.font = "700 54px 'Noto Sans TC', 'PingFang HK', sans-serif";
    c.textBaseline = "middle";
    c.fillText("中環中心", 132, 86);
    c.font = "600 42px 'Helvetica Neue', Arial, sans-serif";
    c.fillStyle = "#d0e2e8";
    c.fillText("THE CENTER", 132, 154);
    c.font = "500 28px 'Helvetica Neue', Arial, sans-serif";
    c.fillStyle = "#a2bcc4";
    c.fillText("99 QUEEN'S ROAD CENTRAL", 48, 212);
  });
  const totem = new T.Mesh(new T.BoxGeometry(2.8, 1.65, 0.45), [
    mats.darkGraniteMat, mats.darkGraniteMat, mats.darkGraniteMat, mats.darkGraniteMat, totemSignMat, totemSignMat,
  ]);
  totem.position.set(-4.2, 0.82, 56.5);
  totem.castShadow = totem.receiveShadow = true;
  ground.add(totem);

  // D. Interior Lobby Directional Sign "往 6 樓升降機大堂 TO 6/F MAIN LIFT LOBBY" (ref_12.jpg!)
  const dirSignMat = makeSignMat(512, 256, (c, w, h) => {
    c.fillStyle = "#e6e8e6";
    c.fillRect(0, 0, w, h);
    c.strokeStyle = "#7a8286";
    c.lineWidth = 8;
    c.strokeRect(4, 4, w - 8, h - 8);
    drawEightStar(c, 52, 52, 18, "#2c4640", null);
    c.fillStyle = "#1c2624";
    c.font = "600 40px 'Noto Sans TC', 'PingFang HK', sans-serif";
    c.textBaseline = "middle";
    c.fillText("往 6 樓升降機大堂", 96, 98);
    c.font = "600 28px 'Helvetica Neue', Arial, sans-serif";
    c.fillText("TO 6/F MAIN LIFT LOBBY", 66, 158);
    c.fillStyle = "#1b543b";
    c.fillRect(72, 200, 320, 12);
  });
  const dirStand = new T.Mesh(new T.BoxGeometry(1.35, 0.72, 0.08), dirSignMat);
  dirStand.position.set(4.8, 1.42, 15.6);
  const dirPost = new T.Mesh(new T.CylinderGeometry(0.035, 0.035, 1.1, 8), mats.steelMat);
  dirPost.position.set(4.8, 0.55, 15.6);
  podium.add(dirStand, dirPost);

  // =========================================================================
  // 8. CHEUNG FAT GARDEN & PLAZA DETAILS (water rill, bamboo, floral beds, flagpole banners!)
  // =========================================================================
  // Flagpole ball finials & sleek architectural banners on the 5 flagpoles (ref_01.jpg & ref_09.jpg!)
  const flagColors = [0xc4363c, 0x3b6096, 0xdedbd2, 0xd9b83e, 0xb83842];
  for (let i = 0; i < 5; i++) {
    const fz = 36.2 + i * 4.1;
    const finial = new T.Mesh(new T.SphereGeometry(0.13, 8, 6), mats.steelMat);
    finial.position.set(-5.2, 16.9, fz);
    const flag = new T.Mesh(
      new T.BoxGeometry(0.03, 1.15, 1.75),
      new T.MeshStandardMaterial({ color: flagColors[i], roughness: 0.78 })
    );
    flag.position.set(-5.2, 15.85, fz + 0.92);
    flag.rotation.y = 0.14 * (i % 2 === 0 ? 1 : -1);
    ground.add(finial, flag);
  }

  // Natural multi-layered leafy foliage helper using hk.spray (replaces smooth egg blobs!)
  const leafDarkMat = new T.MeshStandardMaterial({ color: 0x2e5826, roughness: 0.88, side: T.DoubleSide });
  const leafMidMat  = new T.MeshStandardMaterial({ color: 0x417031, roughness: 0.85, side: T.DoubleSide });
  const leafLiteMat = new T.MeshStandardMaterial({ color: 0x5d8d3c, roughness: 0.84, side: T.DoubleSide });
  const bambooCaneMat = new T.MeshStandardMaterial({ color: 0x62803e, roughness: 0.72 });
  const sprayGeoA = hk.spray(1998, 22);
  const sprayGeoB = hk.spray(2014, 18);

  function addLeafyCanopy(parent, cx, cy, cz, rx, ry, rz, seed) {
    const r = hk.rng(seed);
    const matsArr = [leafDarkMat, leafMidMat, leafLiteMat];
    for (let k = 0; k < 5; k++) {
      const m = new T.Mesh(k % 2 === 0 ? sprayGeoA : sprayGeoB, matsArr[k % 3]);
      m.position.set(
        cx + (r() - 0.5) * rx * 0.75,
        cy + (r() - 0.35) * ry * 0.65,
        cz + (r() - 0.5) * rz * 0.75
      );
      m.rotation.set((r() - 0.5) * 0.4, r() * Math.PI * 2, (r() - 0.5) * 0.4);
      const sc = 0.72 + r() * 0.42;
      m.scale.set(rx * sc, ry * sc, rz * sc);
      m.castShadow = true;
      parent.add(m);
    }
  }

  // Granite tree pit curbs + lush multi-layered Hong Kong ficus/banyan canopies on the 5 verified OSM plaza trees!
  const osmTrees = [[-8.7, 35.6], [-8.7, 39.5], [-8.7, 43.5], [-8.6, 47.4], [-8.6, 55.3]];
  const innerLeafMat = new T.MeshStandardMaterial({ color: 0x356129, roughness: 0.88 });
  const innerCanopyGeo = new T.IcosahedronGeometry(1.55, 1);
  osmTrees.forEach(([tx, tz], i) => {
    const curb = new T.Mesh(new T.BoxGeometry(2.4, 0.28, 2.4), mats.darkGraniteMat);
    curb.position.set(tx, 0.14, tz);
    ground.add(curb);
    // Dense inner foliage volume + layered exterior hk.spray leafy crown for authentic rounded Hong Kong plaza trees (ref_09.jpg!)
    const core = new T.Mesh(innerCanopyGeo, innerLeafMat);
    core.position.set(tx, 4.35, tz);
    core.scale.set(1.22, 0.92, 1.22);
    core.rotation.y = i * 0.8;
    core.castShadow = true;
    ground.add(core);
    addLeafyCanopy(ground, tx, 4.45, tz, 2.25, 1.75, 2.25, 300 + i * 17);
  });

  // Lush leafy shrub clusters on the 2 reflecting pool planter islands (ref_10.jpg!)
  for (const [ix, iz, ir, sd] of [[14.0, 38.4, 1.15, 501], [13.6, 44.6, 1.05, 519]]) {
    addLeafyCanopy(ground, ix, 0.92, iz, ir * 0.92, 0.56, ir * 0.92, sd);
  }

  // Curved Cheung Fat Garden bamboo groves (real slender green canes + airy leafy sprays!) & shrub beds (ref_08/14!)
  const bambooGroves = [
    [-32.8, 12.6, 4.6], [-34.2, 16.4, 5.2], [-33.0, 21.8, 4.5],
    [-29.2, 10.6, 3.8], [-25.6, 25.0, 3.6], [-35.6, 19.6, 4.0],
  ];
  const caneGeo = new T.CylinderGeometry(0.035, 0.055, 1.0, 5);
  bambooGroves.forEach(([bx, bz, bh], gi) => {
    const r = hk.rng(700 + gi * 31);
    for (let c = 0; c < 6; c++) {
      const cane = new T.Mesh(caneGeo, bambooCaneMat);
      const hC = bh * (0.72 + r() * 0.35);
      cane.position.set(bx + (r() - 0.5) * 1.1, 1.0 + hC * 0.5, bz + (r() - 0.5) * 1.1);
      cane.scale.set(1, hC, 1);
      cane.rotation.set((r() - 0.5) * 0.16, 0, (r() - 0.5) * 0.16);
      ground.add(cane);
    }
    addLeafyCanopy(ground, bx, 1.0 + bh * 0.72, bz, 1.65, 1.35, 1.65, 800 + gi * 23);
  });
  // Subtle square granite stepping stones embedded flush in Cheung Fat Garden lawn (verified in ref_08.jpg!)
  const stoneStepGeo = new T.BoxGeometry(0.56, 0.05, 0.56);
  for (let ix = -3; ix <= 2; ix++) {
    for (let iz = -2; iz <= 2; iz++) {
      const sx = -28.0 + ix * 1.15;
      const sz = 18.2 + iz * 1.15;
      if (Math.hypot(sx + 28.5, sz - 18.0) > 6.2) continue;
      const tile = new T.Mesh(stoneStepGeo, mats.lightGraniteMat);
      tile.position.set(sx, 1.09, sz);
      ground.add(tile);
    }
  }
  // Low lush organic shrub mounds with subtle flush floral accents & mossy garden boulders (ref_08.jpg & ref_14.jpg!)
  const rockMat = new T.MeshStandardMaterial({ color: 0x5d625e, roughness: 0.90 });
  const blossomRedMat = new T.MeshStandardMaterial({ color: 0xb83652, roughness: 0.86, side: T.DoubleSide });
  const blossomPinkMat = new T.MeshStandardMaterial({ color: 0xd96e8c, roughness: 0.86, side: T.DoubleSide });
  const shrubClusters = [
    [-31.2, 15.2, 1.45, 0.58, 901, blossomRedMat],
    [-29.4, 21.8, 1.55, 0.62, 913, blossomPinkMat],
    [-25.8, 19.6, 1.30, 0.50, 927, blossomRedMat],
    [-32.5, 19.2, 1.40, 0.55, 941, null],
  ];
  for (const [fx, fz, fr, fh, sd, bMat] of shrubClusters) {
    // Low organic layered greenery shrub mound
    addLeafyCanopy(ground, fx, 1.12 + fh * 0.45, fz, fr, fh, fr, sd);
    // Scattered subtle mossy garden rocks edging the planting bed (ref_08.jpg!)
    const rr = hk.rng(sd + 7);
    for (let rk = 0; rk < 3; rk++) {
      const ang = rr() * Math.PI * 2;
      const rock = new T.Mesh(new T.DodecahedronGeometry(0.32 + rr() * 0.16, 0), rockMat);
      rock.position.set(fx + Math.cos(ang) * fr * 0.88, 1.14, fz + Math.sin(ang) * fr * 0.88);
      rock.scale.set(1.2, 0.65, 0.95);
      ground.add(rock);
    }
    // Delicate flush floral leaf-sprays nestled into the shrub mound (no flat plastic cylinders!)
    if (bMat) {
      for (let fl = 0; fl < 3; fl++) {
        const fm = new T.Mesh(sprayGeoB, bMat);
        fm.position.set(fx + (rr() - 0.5) * fr * 0.7, 1.16 + fh * 0.55, fz + (rr() - 0.5) * fr * 0.7);
        fm.rotation.y = rr() * Math.PI * 2;
        fm.scale.set(fr * 0.42, fh * 0.42, fr * 0.42);
        ground.add(fm);
      }
    }
  }
  // Narrow stepped granite water rill curving along outer west edge of Cheung Fat Garden (ref_08.jpg left!)
  const rill = new T.Mesh(new T.BoxGeometry(2.1, 0.18, 22.0), mats.waterMat);
  rill.position.set(-37.8, 0.10, 16.0);
  ground.add(rill);

  // =========================================================================
  // 9. STUNNING MULTICOLORED NEON/LED NIGHT LIGHTING MATRIX (the-center_night_lights)
  // Verified from night_00.jpg, night_lights.jpg, night_harbour.jpg!
  // =========================================================================
  // Progressive-density horizontal LED chevron bars wrapping ALL 4 protruding Square A bays (40 -> 250 m)!
  const bayBarHeights = [];
  for (let y = 40; y < 108; y += 13.0) bayBarHeights.push(y);
  for (let y = 112; y < 168; y += 9.5) bayBarHeights.push(y);
  for (let y = 172; y < 210; y += 6.2) bayBarHeights.push(y);
  for (let y = 213; y < 231; y += 3.6) bayBarHeights.push(y);
  for (let y = 233; y <= 249.6; y += 1.95) bayBarHeights.push(y);

  // Build one horizontal V-chevron neon bar geometry wrapping the OUTSIDE of both 45-deg faces of a protruding bay (+Z facing)!
  // Left face: (-wProj, 0) -> (0, +wProj), direction (+1, +1) -> rotateY(-PI/4)!
  // Right face: (0, +wProj) -> (+wProj, 0), direction (+1, -1) -> rotateY(+PI/4)!
  function makeChevronBarGeo(wProj, thick = 0.72, outOff = 0.34) {
    const g = new T.BufferGeometry();
    const a = wProj + outOff;
    const len = a * Math.SQRT2 + 0.32;
    const p1 = new T.BoxGeometry(len, thick, 0.48);
    p1.rotateY(-Math.PI * 0.25);
    p1.translate(-a * 0.5, 0, a * 0.5);
    const p2 = new T.BoxGeometry(len, thick, 0.48);
    p2.rotateY(Math.PI * 0.25);
    p2.translate(a * 0.5, 0, a * 0.5);
    const posA = p1.attributes.position.array, posB = p2.attributes.position.array;
    const idxA = p1.index.array, idxB = p2.index.array;
    const pos = new Float32Array(posA.length + posB.length);
    pos.set(posA, 0); pos.set(posB, posA.length);
    const nA = posA.length / 3;
    const idx = new Uint16Array(idxA.length + idxB.length);
    idx.set(idxA, 0);
    for (let i = 0; i < idxB.length; i++) idx[idxA.length + i] = idxB[i] + nA;
    g.setAttribute("position", new T.BufferAttribute(pos, 3));
    g.setIndex(new T.BufferAttribute(idx, 1));
    g.computeVertexNormals();
    return g;
  }

  // Color spectrum along elevation: cyan (0.0) -> electric blue (0.28) -> indigo (0.55) -> violet (0.78) -> neon magenta/pink (1.0)
  function ledColorAt(t) {
    const stops = [
      [0.00, 0x00, 0xe8, 0xff],
      [0.28, 0x26, 0x84, 0xff],
      [0.54, 0x72, 0x38, 0xff],
      [0.78, 0xd8, 0x2e, 0xff],
      [1.00, 0xff, 0x58, 0xd8],
    ];
    for (let i = 0; i < stops.length - 1; i++) {
      const [t0, r0, g0, b0] = stops[i];
      const [t1, r1, g1, b1] = stops[i + 1];
      if (t <= t1 || i === stops.length - 2) {
        const f = Math.max(0, Math.min(1, (t - t0) / (t1 - t0)));
        return new T.Color(
          (r0 + (r1 - r0) * f) / 255,
          (g0 + (g1 - g0) * f) / 255,
          (b0 + (b1 - b0) * f) / 255
        );
      }
    }
    return new T.Color(0xff58d8);
  }

  const chevronGeo = makeChevronBarGeo(WING, 0.72, 0.34);
  const neonBaseMat = new T.MeshBasicMaterial({ color: 0xffffff });
  const totalBars = bayBarHeights.length * 4;
  const bayNeonInst = new T.InstancedMesh(chevronGeo, neonBaseMat, totalBars);
  let bi = 0;
  for (const y of bayBarHeights) {
    const t = (y - 40.0) / (247.0 - 40.0);
    const col = ledColorAt(t);
    for (const ang of bayAngles) {
      _d.position.set(Math.sin(ang) * HS, y, Math.cos(ang) * HS);
      _d.rotation.set(0, ang, 0);
      _d.scale.set(1, 1, 1);
      _d.updateMatrix();
      bayNeonInst.setMatrixAt(bi, _d.matrix);
      bayNeonInst.setColorAt(bi, col);
      bi++;
    }
  }
  bayNeonInst.instanceMatrix.needsUpdate = true;
  if (bayNeonInst.instanceColor) bayNeonInst.instanceColor.needsUpdate = true;
  nightGroup.add(bayNeonInst);

  // Horizontal glowing pink-magenta neon chevron bars climbing all 4 protruding triangular hipped caps (y = 247..255.8 m!)
  for (let step = 1; step <= 4; step++) {
    const frac = step / 5.0;
    const y = Y_SQ_A_TOP + (Y_CAP_TOP - Y_SQ_A_TOP) * frac;
    const wCur = WING * (1.0 - frac);
    const capBarGeo = makeChevronBarGeo(wCur, 0.36, 0.18);
    const capBarMat = new T.MeshBasicMaterial({ color: step >= 3 ? 0xff9ef0 : 0xff52d4 });
    const inst = new T.InstancedMesh(capBarGeo, capBarMat, 4);
    bayAngles.forEach((ang, k) => {
      _d.position.set(Math.sin(ang) * HS, y, Math.cos(ang) * HS);
      _d.rotation.set(0, ang, 0);
      _d.scale.set(1, 1, 1);
      _d.updateMatrix();
      inst.setMatrixAt(k, _d.matrix);
    });
    inst.instanceMatrix.needsUpdate = true;
    nightGroup.add(inst);
  }

  // Square B outer corner edge LED dashes climbing all 4 vertical corners (seen on right edge of night_00.jpg!)
  const dotGeo = new T.BoxGeometry(0.62, 0.95, 0.62);
  const dotYs = [];
  for (let y = 90; y <= 266; y += 7.2) dotYs.push(y);
  const dotInst = new T.InstancedMesh(dotGeo, neonBaseMat, dotYs.length * 4);
  let di = 0;
  for (const y of dotYs) {
    const col = ledColorAt((y - 70) / 200);
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
      _d.position.set(sx * (HS + 0.25), y, sz * (HS + 0.25));
      _d.rotation.set(0, 0, 0);
      _d.scale.set(1, 1, 1);
      _d.updateMatrix();
      dotInst.setMatrixAt(di, _d.matrix);
      dotInst.setColorAt(di, col);
      di++;
    }
  }
  dotInst.instanceMatrix.needsUpdate = true;
  if (dotInst.instanceColor) dotInst.instanceColor.needsUpdate = true;
  nightGroup.add(dotInst);

  // Multicolored glowing horizontal perimeter neon rings wrapping EVERY tier of the stepped pyramidal crown (266..292 m!)
  const crownRings = [
    [266.1, 21.55, 0.65, 0xff3ab8],
    [268.0, 19.95, 0.44, 0xff58cc],
    [270.0, 18.25, 0.44, 0xff7ae0],
    [272.0, 16.55, 0.50, 0xe862ff],
    [275.9, 16.45, 0.58, 0xb858ff],
    [278.2, 14.75, 0.42, 0x7c78ff],
    [280.5, 13.05, 0.48, 0x4aa8ff],
    [285.9, 13.00, 0.55, 0x35d4ff],
    [288.0, 11.15, 0.40, 0x58ecff],
    [290.1,  9.30, 0.40, 0x9cf8ff],
    [292.2,  7.45, 0.52, 0xffe49c],
  ];
  for (const [ry, rw, rh, hex] of crownRings) {
    const rm = new T.MeshBasicMaterial({ color: hex });
    const barW = rw * 2 + 0.4;
    for (const s of [-1, 1]) {
      const m1 = new T.Mesh(new T.BoxGeometry(barW, rh, 0.42), rm);
      m1.position.set(0, ry, s * rw);
      const m2 = new T.Mesh(new T.BoxGeometry(0.42, rh, barW), rm);
      m2.position.set(s * rw, ry, 0);
      nightGroup.add(m1, m2);
    }
  }

  // Iconic glowing golden-amber spire halo ring (y = 310.9 m, night_lights.jpg!) + illuminated mast core + red tip beacon!
  const spireScaleY = (346.0 - Y_ROOF_PIT) / 51.5;
  const spireHaloGlow = new T.Mesh(
    new T.TorusGeometry(2.80, 0.36, 10, 32),
    new T.MeshBasicMaterial({ color: 0xffbe38 })
  );
  spireHaloGlow.rotation.x = Math.PI * 0.5;
  spireHaloGlow.position.y = Y_ROOF_PIT + 18.0 * spireScaleY;
  const spireCoreGlow = new T.Mesh(
    new T.CylinderGeometry(0.42, 0.85, 30.5, 10),
    new T.MeshBasicMaterial({ color: 0xffd278 })
  );
  spireCoreGlow.position.y = Y_ROOF_PIT + 21.0 * spireScaleY;
  const spireUpperGlow = new T.Mesh(
    new T.TorusGeometry(1.30, 0.24, 8, 22),
    new T.MeshBasicMaterial({ color: 0xffe49a })
  );
  spireUpperGlow.rotation.x = Math.PI * 0.5;
  spireUpperGlow.position.y = Y_ROOF_PIT + 34.0 * spireScaleY;
  const tipBeacon = new T.Mesh(
    new T.SphereGeometry(0.45, 10, 8),
    new T.MeshBasicMaterial({ color: 0xff2a38 })
  );
  tipBeacon.position.y = 346.0;
  nightGroup.add(spireHaloGlow, spireCoreGlow, spireUpperGlow, tipBeacon);

  // Scattered warm illuminated office floor pockets behind the dark glass (night_harbour.jpg!)
  const winGlowGeo = new T.BoxGeometry(4.4, 2.0, 0.22);
  const winGlowMat = new T.MeshBasicMaterial({ color: 0xffe2a6 });
  const rng = hk.rng(73);
  const winCoords = [];
  for (let s = 0; s < 4; s++) {
    const ang = s * Math.PI * 0.5;
    for (let k = 0; k < 22; k++) {
      const y = 36 + Math.floor(rng() * 58) * 3.7;
      if ((y > 113 && y < 123) || (y > 231 && y < 240)) continue;
      const side = rng() < 0.5 ? -1 : 1;
      const u = side * (11.5 + rng() * 6.8);
      winCoords.push([ang, u, y]);
    }
  }
  const winInst = new T.InstancedMesh(winGlowGeo, winGlowMat, winCoords.length);
  winCoords.forEach(([ang, u, y], i) => {
    _d.position.set(Math.cos(ang) * u + Math.sin(ang) * (HS + 0.12), y, -Math.sin(ang) * u + Math.cos(ang) * (HS + 0.12));
    _d.rotation.set(0, ang, 0);
    _d.scale.set(0.7 + (i % 3) * 0.35, 1, 1);
    _d.updateMatrix();
    winInst.setMatrixAt(i, _d.matrix);
  });
  winInst.instanceMatrix.needsUpdate = true;
  nightGroup.add(winInst);

  // Warm lobby & pool night illumination
  const lobbyNightGlow = new T.Mesh(
    new T.BoxGeometry(14.5, 4.6, 0.4),
    new T.MeshBasicMaterial({ color: 0xffe6b0 })
  );
  lobbyNightGlow.position.set(0, 2.8, 17.5);
  nightGroup.add(lobbyNightGlow);
};
