// Close-up & viewer details for Hong Kong West Kowloon Station (west-kowloon-stn).
// Loaded on demand for mapExterior and viewer only — NEVER loaded for distant "map".
// Attaches all five Blender 5.2.6 sculpted geometries with identical visible instance counts in both close tiers.
window.buildWestKowloonCloseDetails = function(ctx) {
  const { T, root, hk, groups, mats, math, dayGlassMats } = ctx;
  const { canopy, curtain, atrium, eastFlank, westWing, plaza, landscaping, nightGroup } = groups;
  const { shellProfileY, catmullRom, interpByZ, SHELL_E2_PTS } = math;

  const dummy = new T.Object3D();
  function addInst(parent, geo, mat, list, shadow = true) {
    if (!list.length) return null;
    const im = new T.InstancedMesh(geo, mat, list.length);
    for (let i = 0; i < list.length; i++) {
      const it = list[i];
      dummy.position.set(it.x, it.y, it.z);
      dummy.rotation.set(it.rx || 0, it.ry || 0, it.rz || 0);
      dummy.scale.set(it.sx ?? 1, it.sy ?? 1, it.sz ?? 1);
      dummy.updateMatrix();
      im.setMatrixAt(i, dummy.matrix);
    }
    im.instanceMatrix.needsUpdate = true;
    im.castShadow = shadow;
    im.receiveShadow = shadow;
    parent.add(im);
    return im;
  }

  // =========================================================================
  // CLOSE-UP ARCHITECTURAL MATERIALS
  // =========================================================================
  const canopyShellMat = new T.MeshStandardMaterial({
    color: 0xd2d9df,
    roughness: 0.34,
    metalness: 0.40,
  });
  hk.satin(canopyShellMat, 0.36);

  const skyDeckMat = new T.MeshStandardMaterial({
    color: 0xc5cdd3,
    roughness: 0.42,
    metalness: 0.28,
  });
  hk.satin(skyDeckMat, 0.24);

  const ribSteelMat = new T.MeshStandardMaterial({
    color: 0xdce2e7,
    roughness: 0.36,
    metalness: 0.34,
    emissive: new T.Color(0x000000),
    emissiveIntensity: 0.0,
  });
  hk.satin(ribSteelMat, 0.26);

  const vColMat = new T.MeshStandardMaterial({
    color: 0xf0f3f5,
    roughness: 0.32,
    metalness: 0.16,
    emissive: new T.Color(0x000000),
    emissiveIntensity: 0.0,
  });
  hk.satin(vColMat, 0.16);

  const brushedSteelMat = new T.MeshStandardMaterial({
    color: 0x9aa3ab,
    roughness: 0.34,
    metalness: 0.68,
  });
  hk.satin(brushedSteelMat, 0.32);

  const timberTex = hk.canvas(256, 256, (c, w, h) => {
    // Warm timber decking boards on the Sightseeing Deck (ref_06_sightseeing_deck.jpg!)
    c.fillStyle = "#7c5b41";
    c.fillRect(0, 0, w, h);
    const r = hk.rng(7018);
    for (let y = 0; y < h; y += 16) {
      const q = Math.floor((r() - 0.5) * 20);
      c.fillStyle = `rgb(${124 + q},${91 + q},${64 + q})`;
      c.fillRect(0, y + 1, w, 14);
    }
    c.strokeStyle = "rgba(42,28,18,0.45)";
    c.lineWidth = 2;
    for (let y = 0; y < h; y += 16) { c.beginPath(); c.moveTo(0, y); c.lineTo(w, y); c.stroke(); }
  });
  timberTex.wrapS = timberTex.wrapT = T.RepeatWrapping;
  timberTex.repeat.set(6, 8);
  const timberMat = new T.MeshStandardMaterial({ color: 0x8e6b4e, map: timberTex, roughness: 0.72, metalness: 0.04 });

  const benchWoodMat = new T.MeshStandardMaterial({ color: 0x5d3d28, roughness: 0.62, metalness: 0.06 });
  const coralRedMat = new T.MeshStandardMaterial({ color: 0xd94b3e, roughness: 0.42, metalness: 0.24 });
  const railGlassMat = new T.MeshStandardMaterial({
    color: 0x9bc0cc,
    roughness: 0.12,
    metalness: 0.14,
    transparent: true,
    opacity: 0.42,
    side: T.DoubleSide,
  });
  hk.glass("wks_balustrade", railGlassMat, 0.16, 12, 1.5);
  dayGlassMats.push(railGlassMat);

  const lanternGlowMat = new T.MeshStandardMaterial({
    color: 0xf7fbff,
    roughness: 0.25,
    metalness: 0.05,
    emissive: new T.Color(0xfff4df),
    emissiveIntensity: 0.42,
  });

  // =========================================================================
  // 1. BLENDER ASSET #1: wksCanopyShells (1 sculpted assembly of all 8 wave shells & V-prows)
  // =========================================================================
  const canopyMesh = new T.Mesh(window.wksCanopyShells(T), canopyShellMat);
  canopyMesh.castShadow = true;
  canopyMesh.receiveShadow = true;
  canopy.add(canopyMesh);

  // =========================================================================
  // 2. BLENDER ASSET #2: wksSkyCorridor (1 sculpted Sky Corridor promenade, deck & SW arch ramp)
  // =========================================================================
  const skyCorridorMesh = new T.Mesh(window.wksSkyCorridor(T), skyDeckMat);
  skyCorridorMesh.castShadow = true;
  skyCorridorMesh.receiveShadow = true;
  canopy.add(skyCorridorMesh);

  // Timber deck surfacing & inclined glass balustrades curved cleanly atop Sightseeing Deck (ZERO Z-fighting!)
  {
    const deckShape = new T.Shape();
    const dPts = [[34.2,-7.6],[52.6,-7.6],[52.4,6.0],[51.2,19.6],[33.2,19.6],[33.8,6.0]];
    dPts.forEach(([x, z], i) => (i === 0 ? deckShape.moveTo(x, -z) : deckShape.lineTo(x, -z)));
    deckShape.closePath();
    const dg = new T.ExtrudeGeometry(deckShape, { depth: 0.14, bevelEnabled: false });
    dg.rotateX(-Math.PI / 2);
    dg.translate(0, 29.06, 0);
    const deckSurf = new T.Mesh(dg, timberMat);
    deckSurf.receiveShadow = true;
    canopy.add(deckSurf);
    // Inclined glass parapet facing Victoria Harbour (south edge of Sightseeing Deck)
    const southBal = new T.Mesh(new T.BoxGeometry(18.0, 1.25, 0.10), railGlassMat);
    southBal.position.set(42.2, 29.68, 19.6);
    southBal.rotation.x = 0.18;
    const southRail = new T.Mesh(new T.BoxGeometry(18.2, 0.10, 0.14), brushedSteelMat);
    southRail.position.set(42.2, 30.30, 19.72);
    const westBal = new T.Mesh(new T.BoxGeometry(0.10, 1.22, 27.0), railGlassMat);
    westBal.position.set(33.7, 29.68, 6.0);
    const eastBal = new T.Mesh(new T.BoxGeometry(0.10, 1.22, 27.0), railGlassMat);
    eastBal.position.set(52.1, 29.45, 6.0);
    canopy.add(southBal, southRail, westBal, eastBal);

    // Rich dark-timber curved viewing benches seated flush on the Sightseeing Deck planks (ref_06!)
    for (const bz of [1.5, 9.0, 15.8]) {
      const b = new T.Mesh(new T.BoxGeometry(7.2, 0.48, 0.86), benchWoodMat);
      b.position.set(42.4, 29.44, bz);
      b.castShadow = true;
      canopy.add(b);
    }

    // Inclined glass balustrades climbing along the Sky Corridor stair spine (ref_05_sky_corridor.jpg!)
    const climbCtrl = [[15.0,9.4,-74.0],[24.5,16.4,-52.0],[32.0,23.0,-30.0],[37.5,27.9,-14.0],[40.2,28.9,-7.6]];
    const postGeo = new T.BoxGeometry(0.10, 1.15, 0.10);
    const posts = [];
    for (let i = 0; i <= 18; i++) {
      const p = catmullRom(climbCtrl, i / 18);
      posts.push({ x: p[0] - 2.35, y: p[1] + 0.62, z: p[2] });
      posts.push({ x: p[0] + 2.35, y: p[1] + 0.62, z: p[2] });
    }
    addInst(canopy, postGeo, brushedSteelMat, posts, false);
  }

  // =========================================================================
  // 3. BLENDER ASSET #3: wksCurtainRibs (17 curved south curtain ribs, ceiling arches & Exit H canopies)
  // =========================================================================
  const curtainRibsMesh = new T.Mesh(window.wksCurtainRibs(T), ribSteelMat);
  curtainRibsMesh.castShadow = true;
  curtainRibsMesh.receiveShadow = true;
  curtain.add(curtainRibsMesh);

  // =========================================================================
  // 4. BLENDER ASSET #4: wksVColumn (10 colossal leaning white V/Y-shaped tree columns in atrium!)
  //    Strictly tucked beneath the soaring 24–28.6m vaults of Shell A, Rib B & Shell C (ZERO roof pokethrough!)
  // =========================================================================
  const vColGeo = window.wksVColumn(T);
  const vColList = [
    // Front showcase row clearly visible through concave south glass curtain wall (ref_09_south_night!)
    { x: 26.5, y: 0.05, z: 48.0, ry:  0.14, sx: 0.82, sy: 0.86, sz: 0.82 },
    { x: 43.0, y: 0.05, z: 46.5, ry: -0.18, sx: 0.84, sy: 0.84, sz: 0.84 },
    // Mid-south grand concourse row (hero Atrium view — ref_07_atrium_1 & ref_08_atrium_2!)
    { x: 30.2, y: 0.05, z: 30.0, ry:  0.18, sx: 0.86, sy: 0.98, sz: 0.86 },
    { x: 45.0, y: 0.05, z: 29.0, ry: -0.20, sx: 0.90, sy: 0.98, sz: 0.90 },
    // Central summit row directly supporting the highest 28.5m vault crest!
    { x: 35.0, y: 0.05, z: 11.0, ry:  0.10, sx: 0.92, sy: 1.08, sz: 0.92 },
    { x: 47.0, y: 0.05, z: 10.0, ry: -0.12, sx: 0.94, sy: 1.04, sz: 0.94 },
    // Mid-north concourse row
    { x: 34.5, y: 0.05, z: -10.0, ry: 0.14, sx: 0.86, sy: 0.98, sz: 0.86 },
    { x: 45.5, y: 0.05, z: -10.0, ry:-0.16, sx: 0.88, sy: 0.94, sz: 0.88 },
    // North descending hall row (scaled down strictly beneath descending north roof arch!)
    { x: 32.0, y: 0.05, z: -30.0, ry: 0.10, sx: 0.78, sy: 0.80, sz: 0.78 },
    { x: 42.5, y: 0.05, z: -30.0, ry:-0.12, sx: 0.78, sy: 0.78, sz: 0.78 },
  ];
  addInst(atrium, vColGeo, vColMat, vColList, true);

  // =========================================================================
  // 5. BLENDER ASSET #5: wksAtriumTotem (16 bespoke brushed-steel air-diffuser & lantern totems)
  //    Verified in ref_07_atrium_1.jpg & ref_08_atrium_2.jpg!
  // =========================================================================
  const totemGeo = window.wksAtriumTotem(T);
  const totemList = [];
  const lanternList = [];
  const totemZ = [52, 42, 32, 22, 12, 2, -8, -18];
  for (const tz of totemZ) {
    for (const tx of [27.0, 38.5]) {
      totemList.push({ x: tx, y: 0.06, z: tz });
      lanternList.push({ x: tx, y: 5.18, z: tz });
    }
  }
  addInst(atrium, totemGeo, brushedSteelMat, totemList, true);
  // Glowing white translucent lantern diffuser cylinders topping each totem
  addInst(atrium, new T.CylinderGeometry(0.245, 0.245, 1.24, 10), lanternGlowMat, lanternList, false);

  // =========================================================================
  // 6. ATRIUM INTERIOR FURNISHINGS (brown waiting benches, living green wall, escalators, glass rails)
  //    Verified in ref_07_atrium_1.jpg & ref_08_atrium_2.jpg!
  // =========================================================================
  {
    const seatGeo = new T.BoxGeometry(3.8, 0.48, 0.62);
    const backGeo = new T.BoxGeometry(3.8, 0.56, 0.12);
    const seats = [], backs = [];
    for (const bz of [44, 36, 26, 18, 8, -2]) {
      for (const bx of [30.5, 35.0]) {
        seats.push({ x: bx, y: 0.52, z: bz });
        backs.push({ x: bx, y: 0.96, z: bz - 0.25 });
      }
    }
    addInst(atrium, seatGeo, benchWoodMat, seats, false);
    addInst(atrium, backGeo, benchWoodMat, backs, false);

    // Iconic indoor vertical living green wall along west concourse wall (ref_07 & ref_08!)
    const greenWallTex = hk.canvas(512, 128, (c, w, h) => {
      c.fillStyle = "#26461f";
      c.fillRect(0, 0, w, h);
      const r = hk.rng(8018);
      for (let i = 0; i < 1400; i++) {
        const g = 75 + Math.floor(r() * 88);
        c.fillStyle = `rgb(${Math.floor(g * 0.48)},${g},${Math.floor(g * 0.34)})`;
        c.beginPath();
        c.arc(r() * w, r() * h, 3 + r() * 7, 0, Math.PI * 2);
        c.fill();
      }
    });
    const livingWallMat = new T.MeshStandardMaterial({ color: 0x4d823b, map: greenWallTex, roughness: 0.86 });
    const livingWall = new T.Mesh(new T.BoxGeometry(0.45, 4.4, 52.0), livingWallMat);
    livingWall.position.set(14.5, 2.6, 14.0);
    atrium.add(livingWall);

    // Glass balustrades along mezzanine gallery balconies (y = 6.2..7.3m)
    const mezGlassW = new T.Mesh(new T.BoxGeometry(0.12, 1.15, 76.0), railGlassMat);
    mezGlassW.position.set(15.2, 6.78, 2.0);
    const mezGlassE = new T.Mesh(new T.BoxGeometry(0.12, 1.15, 76.0), railGlassMat);
    mezGlassE.position.set(53.8, 6.78, 2.0);
    const mezGlassN = new T.Mesh(new T.BoxGeometry(38.0, 1.15, 0.12), railGlassMat);
    mezGlassN.position.set(34.5, 6.78, -48.0);
    atrium.add(mezGlassW, mezGlassE, mezGlassN);

    // Twin brushed-steel escalators descending from G concourse to mezzanine/B1
    for (const ex of [20.5, 49.0]) {
      const esc = new T.Mesh(new T.BoxGeometry(1.8, 0.9, 13.5), brushedSteelMat);
      esc.position.set(ex, 3.1, -38.0);
      esc.rotation.x = 0.44;
      atrium.add(esc);
    }
  }

  // =========================================================================
  // 7. VERIFIED PERMANENT STATION SIGNAGE (ZERO invented signs!)
  //    1) Giant circular crimson MTR logos at Exit H (ref_04, ref_16) & Exit D/M (ref_17)
  //    2) Authentic glossy-black vertical Station Name Boards (ref_20_nameboard.jpg!)
  //    3) Authentic navy-blue "觀景台 Sightseeing Deck" & "天空走廊 Sky Corridor" signs (ref_18!)
  // =========================================================================
  function drawMtrSymbol(c, cx, cy, r) {
    // Crimson circular MTR disc + authentic white symmetrical MTR glyph
    c.fillStyle = "#aa1e2d";
    c.beginPath(); c.arc(cx, cy, r, 0, Math.PI * 2); c.fill();
    c.strokeStyle = "#ffffff";
    c.lineWidth = r * 0.16;
    c.lineCap = "round";
    // Central vertical bar
    c.beginPath(); c.moveTo(cx, cy - r * 0.56); c.lineTo(cx, cy + r * 0.56); c.stroke();
    // Upper inward-curving arc
    c.beginPath();
    c.arc(cx, cy - r * 0.72, r * 0.62, Math.PI * 0.24, Math.PI * 0.76);
    c.stroke();
    // Lower inward-curving arc
    c.beginPath();
    c.arc(cx, cy + r * 0.72, r * 0.62, Math.PI * 1.24, Math.PI * 1.76);
    c.stroke();
  }

  const mtrLogoTex = hk.canvas(256, 256, (c, w, h) => {
    c.clearRect(0, 0, w, h);
    drawMtrSymbol(c, w * 0.5, h * 0.5, w * 0.46);
  });
  const mtrLogoMat = new T.MeshStandardMaterial({
    map: mtrLogoTex,
    transparent: true,
    roughness: 0.28,
    metalness: 0.10,
    emissive: new T.Color(0x881622),
    emissiveIntensity: 0.15,
    side: T.DoubleSide,
  });
  const mtrBackingMat = new T.MeshStandardMaterial({ color: 0x931825, roughness: 0.35, metalness: 0.15 });

  function addMtrRoundel(parent, x, y, z, radius, rotX = 0, rotY = 0) {
    const g = new T.Group();
    const disc = new T.Mesh(new T.CylinderGeometry(radius, radius, 0.24, 24), mtrBackingMat);
    disc.rotation.x = Math.PI * 0.5;
    const face = new T.Mesh(new T.PlaneGeometry(radius * 2.12, radius * 2.12), mtrLogoMat);
    face.position.z = 0.14;
    g.add(disc, face);
    g.position.set(x, y, z);
    g.rotation.set(rotX, rotY, 0);
    parent.add(g);
    return g;
  }

  // Exit H giant circular crimson MTR logo (diameter ~3.4m, ref_04_exit_h & ref_16!)
  addMtrRoundel(eastFlank, 60.4, 7.6, 62.65, 1.70, -0.14, 0.0);
  // West Entrance Pavilion (Exit D/M) giant circular crimson MTR logo (ref_17_west_2021!)
  addMtrRoundel(westWing, -97.5, 6.0, 28.45, 1.48, -0.12, 0.0);

  // Authentic glossy-black Station Name Board (exact layout of ref_20_nameboard.jpg!)
  const nameBoardTex = hk.canvas(256, 640, (c, w, h) => {
    // Deep glossy charcoal-black monolithic glass board
    c.fillStyle = "#111418";
    c.fillRect(0, 0, w, h);
    c.strokeStyle = "#3c434a";
    c.lineWidth = 6;
    c.strokeRect(3, 3, w - 6, h - 6);
    // 1. Top circular red MTR logo
    drawMtrSymbol(c, w * 0.5, 92, 54);
    // 2. Vibrant orange rounded-square High Speed Rail bullet-train icon (ref_20_nameboard.jpg!)
    c.fillStyle = "#ea6820";
    c.beginPath();
    c.roundRect(w * 0.5 - 52, 174, 104, 104, 14);
    c.fill();
    // Sleek white HSR Vibrant Express bullet train nose diagonal graphic
    c.fillStyle = "#ffffff";
    c.beginPath();
    c.moveTo(w * 0.5 - 38, 256);
    c.quadraticCurveTo(w * 0.5 - 32, 206, w * 0.5 + 44, 184);
    c.lineTo(w * 0.5 + 48, 206);
    c.quadraticCurveTo(w * 0.5 + 8, 254, w * 0.5 - 38, 256);
    c.fill();
    c.fillStyle = "#1d2228";
    c.beginPath(); c.ellipse(w * 0.5 + 4, 212, 18, 7, -0.35, 0, Math.PI * 2); c.fill();
    c.strokeStyle = "#1d2228";
    c.lineWidth = 4;
    c.beginPath(); c.moveTo(w * 0.5 - 40, 266); c.lineTo(w * 0.5 + 44, 218); c.stroke();
    // 3. Traditional Chinese name: 香港 / 西九龍站
    c.fillStyle = "#f4f6f8";
    c.textAlign = "center";
    c.font = "600 44px 'Noto Serif CJK TC', 'Songti TC', serif";
    c.fillText("香港", w * 0.5, 344);
    c.fillText("西九龍站", w * 0.5, 404);
    // 4. English name: Hong Kong / West Kowloon / Station
    c.font = "500 28px 'Helvetica Neue', Arial, sans-serif";
    c.fillText("Hong Kong", w * 0.5, 466);
    c.fillText("West Kowloon", w * 0.5, 506);
    c.fillText("Station", w * 0.5, 546);
  });
  const nameBoardMat = new T.MeshStandardMaterial({
    map: nameBoardTex,
    roughness: 0.20,
    metalness: 0.14,
    emissive: new T.Color(0x161a20),
    emissiveIntensity: 0.18,
  });
  const blackCaseMat = new T.MeshStandardMaterial({ color: 0x181c21, roughness: 0.34, metalness: 0.32 });

  function addNameTotem(parent, x, y, z, rotY = 0, scale = 1.0) {
    const g = new T.Group();
    const body = new T.Mesh(new T.BoxGeometry(0.96 * scale, 3.2 * scale, 0.24 * scale), blackCaseMat);
    body.position.y = 1.6 * scale;
    const f1 = new T.Mesh(new T.PlaneGeometry(0.92 * scale, 2.85 * scale), nameBoardMat);
    f1.position.set(0, 1.68 * scale, 0.128 * scale);
    const f2 = new T.Mesh(new T.PlaneGeometry(0.92 * scale, 2.85 * scale), nameBoardMat);
    f2.position.set(0, 1.68 * scale, -0.128 * scale);
    f2.rotation.y = Math.PI;
    g.add(body, f1, f2);
    g.position.set(x, y, z);
    g.rotation.y = rotY;
    parent.add(g);
    return g;
  }

  // Place verified station name totems at Exit H, South Forecourt, Exit J & West Entrance Exit D/M!
  addNameTotem(eastFlank, 61.9, 0.0, 62.3, 0.0, 1.0);
  addNameTotem(plaza, 26.5, 0.0, 75.0, 0.05, 1.18);
  addNameTotem(eastFlank, 75.8, 0.0, 7.2, Math.PI * 0.5, 1.0);
  addNameTotem(westWing, -96.5, 0.0, 29.8, 0.0, 1.05);

  // Authentic navy-blue "觀景台 Sightseeing Deck" sign on rooftop deck (ref_18_deck_2.jpg!)
  const deckSignTex = hk.canvas(512, 256, (c, w, h) => {
    c.fillStyle = "#102840";
    c.fillRect(0, 0, w, h);
    c.fillStyle = "#f2f5f8";
    c.font = "600 66px 'Noto Serif CJK TC', serif";
    c.fillText("觀景台", 34, 96);
    c.font = "500 44px Arial, sans-serif";
    c.fillText("Sightseeing Deck", 34, 158);
    c.fillStyle = "#1e7ae0";
    c.fillRect(34, 184, w - 68, 12);
    c.fillStyle = "#9ab2c8";
    c.font = "400 22px Arial, sans-serif";
    c.fillText("天空走廊 Sky Corridor · 270° 維多利亞港景觀", 34, 228);
  });
  const deckSignMat = new T.MeshStandardMaterial({ map: deckSignTex, roughness: 0.35, metalness: 0.12 });
  const deckSign = new T.Mesh(new T.BoxGeometry(2.2, 1.1, 0.12), [blackCaseMat, blackCaseMat, blackCaseMat, blackCaseMat, deckSignMat, deckSignMat]);
  deckSign.position.set(46.5, 29.95, 18.6);
  deckSign.rotation.x = -0.22;
  canopy.add(deckSign);

  // West Entrance Pavilion crisp architectural vertical curtain-wall mullions & stair handrails (ref_17_west_2021!)
  {
    const wmGeo = new T.BoxGeometry(0.14, 7.4, 0.24);
    const wMullions = [];
    for (let x = -115; x <= -83; x += 2.6) wMullions.push({ x, y: 3.7, z: 28.05 });
    for (let i = 0; i <= 9; i++) {
      const f = i / 9;
      wMullions.push({ x: -82 + 10 * f, y: 3.7, z: 28 - 24 * f, ry: -0.38 });
    }
    addInst(westWing, wmGeo, brushedSteelMat, wMullions, false);
    // Stainless steel stair handrails flanking the curved ceremonial west staircase
    for (const dx of [-5.2, 5.2]) {
      const rail = new T.Mesh(new T.BoxGeometry(0.12, 0.95, 16.8), brushedSteelMat);
      rail.position.set(-76.8 + dx, 2.75, 22.5);
      rail.rotation.set(0.26, 0.28, 0);
      westWing.add(rail);
    }
  }

  // =========================================================================
  // 8. SOUTH FORECOURT CIVIC STREETSCAPE (bollards, coral-red guardrails, lantern poles,
  //    AND twin ceremonial flagpoles with PRC & HKSAR flags — ref_03, ref_09, ref_16!)
  // =========================================================================
  {
    // Brushed stainless-steel cylindrical security bollards across South Forecourt & Exit H (ref_16!)
    const bolGeo = new T.CylinderGeometry(0.14, 0.15, 0.92, 10);
    const bollards = [];
    for (let x = 26; x <= 68; x += 2.6) {
      bollards.push({ x, y: 0.46, z: 68.2 });
    }
    for (let z = -6; z <= 18; z += 2.4) {
      bollards.push({ x: 77.2, y: 0.46, z });
    }
    addInst(plaza, bolGeo, brushedSteelMat, bollards, true);

    // Iconic coral-red tubular pedestrian guardrails on South Forecourt (ref_16 & ref_09!)
    for (const [gx, gz, ry] of [[38.0, 73.5, 0.10], [45.0, 74.2, 0.06], [52.0, 74.6, 0.02]]) {
      const rg = new T.Group();
      const topBar = new T.Mesh(new T.BoxGeometry(5.6, 0.09, 0.09), coralRedMat);
      topBar.position.y = 1.02;
      const botBar = new T.Mesh(new T.BoxGeometry(5.6, 0.09, 0.09), coralRedMat);
      botBar.position.y = 0.42;
      rg.add(topBar, botBar);
      for (const px of [-2.6, 0.0, 2.6]) {
        const leg = new T.Mesh(new T.CylinderGeometry(0.045, 0.045, 1.05, 8), coralRedMat);
        leg.position.set(px, 0.52, 0);
        rg.add(leg);
      }
      rg.position.set(gx, 0.0, gz);
      rg.rotation.y = ry;
      plaza.add(rg);
    }

    // Sleek vertical frosted-glass lantern light columns lining South Forecourt & Green Plaza (ref_09, ref_12, ref_16!)
    const poleGeo = new T.CylinderGeometry(0.11, 0.14, 3.8, 8);
    const lensGeo = new T.CylinderGeometry(0.15, 0.15, 1.4, 8);
    const poleCoords = [
      [-50, 72], [-34, 70], [-18, 72], [0, 72], [16, 73], [32, 72], [48, 72], [65, 70],
      [-70, 56], [-56, 36], [-42, 16], [-24, -10], [-74, 36], [-92, 34],
    ];
    addInst(plaza, poleGeo, brushedSteelMat, poleCoords.map(([x, z]) => ({ x, y: 1.9, z })), true);
    addInst(plaza, lensGeo, lanternGlowMat, poleCoords.map(([x, z]) => ({ x, y: 4.3, z })), false);

    // Twin ceremonial white flagpoles on Southeast Forecourt flying PRC & HKSAR flags (ref_03_se_day.jpg!)
    function makeFlagTex(isHK) {
      return hk.canvas(256, 170, (c, w, h) => {
        c.fillStyle = isHK ? "#d41e2e" : "#de2910";
        c.fillRect(0, 0, w, h);
        if (!isHK) {
          // PRC 5 golden stars in upper-left canton
          c.fillStyle = "#ffde00";
          const star = (sx, sy, r) => {
            c.beginPath();
            for (let i = 0; i < 10; i++) {
              const a = -Math.PI * 0.5 + (i * Math.PI) / 5;
              const rr = i % 2 === 0 ? r : r * 0.42;
              c.lineTo(sx + Math.cos(a) * rr, sy + Math.sin(a) * rr);
            }
            c.closePath(); c.fill();
          };
          star(42, 42, 18);
          star(74, 20, 6); star(86, 36, 6); star(86, 54, 6); star(74, 68, 6);
        } else {
          // HKSAR white five-petal bauhinia blossom centered on crimson field
          c.fillStyle = "#ffffff";
          c.save(); c.translate(w * 0.5, h * 0.5);
          for (let k = 0; k < 5; k++) {
            c.rotate((Math.PI * 2) / 5);
            c.beginPath(); c.ellipse(0, -24, 11, 22, 0.25, 0, Math.PI * 2); c.fill();
          }
          c.restore();
        }
      });
    }
    const prcMat = new T.MeshStandardMaterial({ map: makeFlagTex(false), roughness: 0.65, side: T.DoubleSide });
    const hkMat = new T.MeshStandardMaterial({ map: makeFlagTex(true), roughness: 0.65, side: T.DoubleSide });
    for (const [fx, fz, fMat] of [[71.5, 76.5, prcMat], [76.2, 74.8, hkMat]]) {
      const mast = new T.Mesh(new T.CylinderGeometry(0.08, 0.14, 13.5, 10), mats.steelMat);
      mast.position.set(fx, 6.75, fz);
      mast.castShadow = true;
      const flag = new T.Mesh(new T.PlaneGeometry(3.0, 2.0), fMat);
      flag.position.set(fx + 1.55, 12.1, fz);
      plaza.add(mast, flag);
    }
  }

  // =========================================================================
  // 9. LUSH MULTI-SPECIES LANDSCAPE (ZERO floating — every plant grounded to exact surface!)
  //    Trees across Green Plaza, SW ramp slope & South Forecourt + shrubs on rooftop gardens!
  // =========================================================================
  {
    const rng = hk.rng(9018);
    const trunkGeo = new T.CylinderGeometry(0.13, 0.22, 1.0, 6);
    const leafGeoA = hk.spray(911, 26);
    const leafGeoB = hk.spray(977, 24);
    const trunkMat = new T.MeshStandardMaterial({ color: 0x5c4a3c, roughness: 0.92 });
    const canopyMatA = new T.MeshStandardMaterial({ color: 0x3b6c2e, roughness: 0.86, side: T.DoubleSide });
    const canopyMatB = new T.MeshStandardMaterial({ color: 0x51833c, roughness: 0.84, side: T.DoubleSide });
    const shrubMat = new T.MeshStandardMaterial({ color: 0x457434, roughness: 0.88, side: T.DoubleSide });
    const grassPlumeMat = new T.MeshStandardMaterial({ color: 0x8f7a58, roughness: 0.90, side: T.DoubleSide }); // Pennisetum plumes ref_13!

    const trunks = [], leavesA = [], leavesB = [], shrubs = [], plumes = [];
    function plantTree(x, yGround, z, h = 5.4, rad = 2.6, alt = false) {
      const th = h * 0.54;
      trunks.push({ x, y: yGround + th * 0.5 - 0.1, z, sx: 1.05, sy: th, sz: 1.05 });
      const target = alt ? leavesB : leavesA;
      const other = alt ? leavesA : leavesB;
      // Lush double-layered subtropical HK canopy (two overlapping crowns per tree — ref_02 & ref_11!)
      target.push({ x, y: yGround + th + rad * 0.45, z, ry: rng() * 6.28, sx: rad * 1.18, sy: rad * 0.88, sz: rad * 1.18 });
      other.push({ x: x + (rng() - 0.5) * 0.9, y: yGround + th + rad * 0.82, z: z + (rng() - 0.5) * 0.9, ry: rng() * 6.28, sx: rad * 0.88, sy: rad * 0.72, sz: rad * 0.88 });
    }

    // 1) Mature trees lining the SW Green Plaza curved ramp & terraced lawn (ref_02, ref_11, ref_12!)
    const plazaTrees = [
      // Ground / south planter island (y = 0.95)
      [-30, 0.95, 76, 5.8, 2.8], [-22, 0.95, 77, 6.2, 3.0], [-14, 0.95, 77, 5.4, 2.6],
      [-58, 0.0, 68, 6.0, 2.8], [-72, 0.0, 52, 5.6, 2.7], [-84, 0.0, 42, 6.2, 3.0],
      [-104, 0.0, 38, 6.4, 3.1], [-112, 0.0, 46, 5.8, 2.7],
      // SE forecourt planter (y = 0.82)
      [74, 0.82, 73, 5.2, 2.4], [78, 0.82, 78, 4.8, 2.2],
      // Tier 1 curved teardrop lawn (y = 1.48)
      [-58, 1.48, 44, 5.6, 2.6], [-50, 1.48, 52, 5.4, 2.5], [-38, 1.48, 52, 5.8, 2.7],
      [-26, 1.48, 42, 5.2, 2.4], [-14, 1.48, 28, 5.5, 2.5], [-56, 1.48, 22, 5.8, 2.7],
      [-46, 1.48,  6, 5.4, 2.5], [-34, 1.48,-12, 5.6, 2.6], [-18, 1.48,-24, 5.4, 2.5],
      // Tier 2 upper terraced lawn (y = 3.25)
      [-40, 3.25, 30, 5.2, 2.4], [-28, 3.25, 32, 5.6, 2.6], [-18, 3.25, 20, 5.2, 2.4],
      [-36, 3.25, 14, 5.4, 2.5], [-24, 3.25, -4, 5.0, 2.3], [-12, 3.25,-16, 5.2, 2.4],
      // Tier 3 high upper terrace hugging W1 (y = 5.55)
      [-12, 5.55,  8, 4.8, 2.2], [ -4, 5.55,  6, 5.2, 2.4], [  2, 5.55, -8, 5.0, 2.3],
      [ -8, 5.55,-18, 4.8, 2.2],
    ];
    plazaTrees.forEach(([x, y, z, h, r], i) => plantTree(x, y, z, h, r, i % 2 === 1));

    // Dense clipped hedges & shrubs along Tier 1 & Tier 2 Green Plaza stone borders
    for (let i = 0; i < 42; i++) {
      const a = (i / 42) * Math.PI * 2;
      const sx = -32 + Math.cos(a) * 26;
      const sz = 14 + Math.sin(a) * 34;
      if (sx > -62 && sx < 2 && sz > -24 && sz < 54) {
        shrubs.push({ x: sx, y: 1.85, z: sz, ry: rng() * 6.28, sx: 1.4 + rng() * 0.7, sy: 0.75 + rng() * 0.35, sz: 1.4 + rng() * 0.7 });
      }
    }

    // 2) Lush rooftop gardens on Shell A (z=22..50) & Shell C (z=32..54) — flush to exact shellProfileY!
    for (const [sid, z0, z1, count] of [["A", 22, 50, 26], ["C", 32, 54, 24]]) {
      for (let i = 0; i < count; i++) {
        const fz = (i + 0.5) / count;
        const z = z0 + (z1 - z0) * fz;
        const env = Math.sin(Math.PI * fz);
        for (const u of [-0.42 * env, 0.0, 0.42 * env]) {
          const [px, py] = shellProfileY(sid, z, u);
          const sc = 0.95 + 0.55 * env;
          if ((i + Math.round(u * 10)) % 3 === 0) {
            plumes.push({ x: px, y: py + 0.45, z, ry: rng() * 6.28, sx: sc, sy: sc * 0.72, sz: sc });
          } else {
            shrubs.push({ x: px, y: py + 0.48, z, ry: rng() * 6.28, sx: sc * 1.15, sy: sc * 0.68, sz: sc * 1.15 });
          }
        }
      }
    }

    // 3) SE Sloped Green Roof Wedge shrubs (ref_03_se_day.jpg!)
    for (let i = 0; i < 14; i++) {
      const z = 56 - 26 * (i / 13);
      const [x1, y1] = shellProfileY("E1", z, 0.92);
      const [x2, y2] = interpByZ(SHELL_E2_PTS, z);
      const xm = 0.5 * (x1 + x2 - 1.0);
      const ym = 0.5 * (Math.max(2.5, y1 - 1.6) + Math.max(1.2, y2 + 0.3));
      shrubs.push({ x: xm, y: ym + 0.42, z, ry: rng() * 6.28, sx: 1.5, sy: 0.72, sz: 1.6 });
    }

    addInst(landscaping, trunkGeo, trunkMat, trunks, true);
    addInst(landscaping, leafGeoA, canopyMatA, leavesA, true);
    addInst(landscaping, leafGeoB, canopyMatB, leavesB, true);
    addInst(landscaping, leafGeoB, shrubMat, shrubs, false);
    addInst(landscaping, leafGeoA, grassPlumeMat, plumes, false);
  }

  // =========================================================================
  // 10. ARCHITECTURAL NIGHT LIGHTING (toggled cleanly by setPreviewView("night"))
  //     Reproduces ref_09_south_night, ref_10_se_night, ref_11_sw_night, ref_12_green_plaza_night!
  // =========================================================================
  {
    const coolGlowMat = new T.MeshBasicMaterial({ color: 0xeaf6ff });
    const warmGlowMat = new T.MeshBasicMaterial({ color: 0xffe9bc });

    // Glowing architectural interior skylight strips shining downward through atrium & south glass wall (ref_09!)
    for (const [sid, z0, z1] of [["A", 56, -40], ["B", 54, -40], ["C", 56, -40]]) {
      const stripGeo = new T.BoxGeometry(2.4, 0.22, 10.0);
      for (let z = z0; z >= z1; z -= 14) {
        const [sx, sy] = shellProfileY(sid, z, 0);
        const s = new T.Mesh(stripGeo, coolGlowMat);
        s.position.set(sx, sy - 1.65, z);
        nightGroup.add(s);
      }
    }

    // Glowing warm plaza light-column lanterns & curved Green Plaza wall uplights (ref_09 & ref_12!)
    const bulbGeo = new T.SphereGeometry(0.42, 8, 6);
    const bulbs = [];
    for (const [x, z] of [[-50,72],[-34,70],[-18,72],[0,72],[16,73],[32,72],[48,72],[65,70],[-70,56],[-56,36],[-42,16]]) {
      bulbs.push({ x, y: 4.5, z });
    }
    addInst(nightGroup, bulbGeo, warmGlowMat, bulbs, false);

    // Subtle luminous interior atrium floor bounce lights visible through south curtain wall at night
    const hallGlow = new T.Mesh(new T.PlaneGeometry(54.0, 54.0), new T.MeshBasicMaterial({ color: 0xd9edf7, transparent: true, opacity: 0.24, side: T.DoubleSide }));
    hallGlow.rotation.x = -Math.PI * 0.5;
    hallGlow.position.set(32.0, 0.14, 28.0);
    nightGroup.add(hallGlow);
  }

  return {
    setNight(isNight) {
      // Brighten V-columns, curved curtain steel ribs, crimson MTR logos & lanterns at night (ref_09!)
      vColMat.emissive.setHex(isNight ? 0xd9ecf7 : 0x000000);
      vColMat.emissiveIntensity = isNight ? 0.78 : 0.0;
      ribSteelMat.emissive.setHex(isNight ? 0xb5d0e2 : 0x000000);
      ribSteelMat.emissiveIntensity = isNight ? 0.48 : 0.0;
      mtrLogoMat.emissiveIntensity = isNight ? 1.25 : 0.15;
      lanternGlowMat.emissiveIntensity = isNight ? 1.85 : 0.42;
      nameBoardMat.emissiveIntensity = isNight ? 0.85 : 0.18;
    },
  };
};
