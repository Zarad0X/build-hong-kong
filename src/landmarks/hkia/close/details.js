// Close-up & viewer details for Hong Kong International Airport Terminal 1 (hkia).
// Loaded on demand for mapExterior and viewer only — never loaded for distant "map".
// Attaches all five Blender 5.2.6 sculpted geometries with identical visible instance counts in both close tiers.
window.buildHkiaCloseDetails = function(ctx) {
  const { T, root, hk, groups, mats, geom, nightGroup, dayGlassMats } = ctx;
  const { terminal, skybridge, aerobridges, viaduct, apron, landscaping } = groups;
  const { X_BASE, SPAN, HALF, archY, xC, fixedSegs, cleanArms, gates } = geom;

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

  // Shared close-only architectural finishes (matched cleanly to roofMat so nose-to-vault seam vanishes!)
  const noseMat = new T.MeshStandardMaterial({
    color: 0xd0d7dc,
    roughness: 0.42,
    metalness: 0.34,
  });
  hk.satin(noseMat, 0.32);

  const ribMat = new T.MeshStandardMaterial({
    color: 0xe8ecef,
    roughness: 0.42,
    metalness: 0.22,
    emissive: new T.Color(0x3a3e42),
    emissiveIntensity: 0.35,
  });
  hk.satin(ribMat, 0.18);

  const canopyMat = new T.MeshStandardMaterial({
    color: 0xf1f4f7,
    roughness: 0.36,
    metalness: 0.18,
  });
  hk.satin(canopyMat, 0.16);

  const jetwayMat = new T.MeshStandardMaterial({
    color: 0xd2d9de,
    roughness: 0.44,
    metalness: 0.28,
  });
  hk.satin(jetwayMat, 0.24);

  const colMat = new T.MeshStandardMaterial({
    color: 0xdce1e4,
    roughness: 0.50,
    metalness: 0.16,
  });

  const mullionMat = new T.MeshStandardMaterial({
    color: 0xc8d0d6,
    roughness: 0.36,
    metalness: 0.42,
  });
  hk.satin(mullionMat, 0.26);

  const darkSteelMat = new T.MeshStandardMaterial({
    color: 0x353d46,
    roughness: 0.46,
    metalness: 0.44,
  });

  const vestGlassMat = new T.MeshStandardMaterial({
    color: 0x8db2c9,
    roughness: 0.14,
    metalness: 0.16,
    transparent: true,
    opacity: 0.44,
  });
  hk.glass("hkia_vestibule", vestGlassMat, 0.22, 24, 2.2);
  dayGlassMats.push(vestGlassMat);

  // =========================================================================
  // 1. BLENDER ASSET #1: hkiaVaultNose (9 East Hall cantilevered rounded noses)
  // Plus seamless continuous blue-glass skylight strip tucked right beneath the Blender X-ribs!
  // =========================================================================
  const noseGeo = window.hkiaVaultNose(T);
  const noseList = [];
  const noseSkyList = [];
  for (let k = -4; k <= 4; k++) {
    const xc = xC(k);
    noseList.push({ x: xc, y: 23.8, z: 421.0 });
    noseSkyList.push({ x: xc, y: 30.62, z: 432.5, sx: 5.1, sy: 0.24, sz: 23.2 });
  }
  addInst(terminal, noseGeo, noseMat, noseList, true);
  addInst(terminal, new T.BoxGeometry(1, 1, 1), mats.skylightMat, noseSkyList, false);

  // =========================================================================
  // 2. BLENDER ASSET #2: hkiaVaultRib (diagrid arch truss + skylight reflector)
  // Placed every 36m across East Hall, North/South East Piers, Central Concourse, and NW/SW Y-arms
  // =========================================================================
  const ribGeo = window.hkiaVaultRib(T);
  const ribList = [];
  // East Hall (k = -4..+4): 2 bays along Z (325, 375, 408) -> clearly visible inside checkin & through front glass!
  for (let k = -4; k <= 4; k++) {
    const xc = xC(k);
    for (const zr of [312, 348, 384, 410]) {
      ribList.push({ x: xc, y: 23.8, z: zr });
    }
    // Airside triangular shoulder bays
    if (Math.abs(k) <= 3) {
      const zMin = k === 0 ? 255 : (k > 0 ? Math.min(239.5, 109.5 + xc) : Math.min(239.5, 88.0 - xc));
      if (zMin < 270) ribList.push({ x: xc, y: 23.8, z: Math.max(zMin + 14, 258) });
    }
  }
  // North East Pier (k = +5..+9) & South East Pier (k = -9..-5): 2 bays each
  for (let k = 5; k <= 9; k++) {
    ribList.push({ x: xC(k), y: 17.5, z: 265.0 });
    ribList.push({ x: xC(-k), y: 17.5, z: 264.5 });
  }
  // Central Concourse (k = 0): every 36m along Z = 90 down to -540
  for (let z = 96; z >= -540; z -= 36) {
    ribList.push({ x: xC(0), y: 17.5, z });
  }
  // Northwest Y-arm (k = +1..+9) & Southwest Y-arm (k = -1..-8): 1 rib per stepped vault center!
  for (let k = 1; k <= 9; k++) {
    const xc = xC(k);
    ribList.push({ x: xc, y: 17.5, z: -xc - 491.0 });
  }
  for (let k = -1; k >= -8; k--) {
    const xc = xC(k);
    ribList.push({ x: xc, y: 17.5, z: xc - 475.5 });
  }
  addInst(terminal, ribGeo, ribMat, ribList, false);

  // =========================================================================
  // 3. BLENDER ASSET #3: hkiaDropoffCanopy (24 Cheong Hong Rd butterfly bays in 4 Zones)
  // Plus dark graphite-steel column sleeves & spine fascia (contrasts white tensile pillows as in ref_20/21!)
  // =========================================================================
  const canopyGeo = window.hkiaDropoffCanopy(T);
  const canopyList = [];
  const canopyColSleeves = [];
  const canopySpines = [];
  // Four distinct drop-off canopy zones matching ref_20/21/23 (Z = 454.5, resting on L7 island Y = 15.0)
  const zoneRanges = [
    [-162, -102], // Zone 1
    [-78, -18],   // Zone 2
    [6, 66],      // Zone 3
    [90, 150],    // Zone 4
  ];
  for (const [x0, x1] of zoneRanges) {
    for (let x = x0; x <= x1; x += 12) {
      canopyList.push({ x, y: 15.0, z: 454.5 });
      canopyColSleeves.push({ x: x - 3.0, y: 17.35, z: 454.5, sx: 0.64, sy: 4.7, sz: 0.64 });
      canopyColSleeves.push({ x: x + 3.0, y: 17.35, z: 454.5, sx: 0.64, sy: 4.7, sz: 0.64 });
    }
    canopySpines.push({ x: (x0 + x1) * 0.5, y: 19.38, z: 454.5, sx: (x1 - x0) + 12.1, sy: 0.46, sz: 0.78 });
  }
  addInst(viaduct, canopyGeo, canopyMat, canopyList, true);
  addInst(viaduct, new T.CylinderGeometry(0.5, 0.52, 1, 10), darkSteelMat, canopyColSleeves, true);
  addInst(viaduct, new T.BoxGeometry(1, 1, 1), darkSteelMat, canopySpines, false);

  // =========================================================================
  // 4. BLENDER ASSET #4: hkiaAerobridge (97 verified OSM articulated jetways!)
  // =========================================================================
  const jetGeo = window.hkiaAerobridge(T);
  const jetList = [];
  for (const [rx, rz, len, ang] of cleanArms) {
    jetList.push({ x: rx, y: 0.0, z: rz, ry: ang, sx: 1.0, sy: 1.0, sz: len / 26.0 });
  }
  addInst(aerobridges, jetGeo, jetwayMat, jetList, true);

  // =========================================================================
  // 5. BLENDER ASSET #5: hkiaYColumn (36m structural grid concrete + Y-strut columns!)
  // =========================================================================
  const colGeo = window.hkiaYColumn(T);
  const colList = [];
  // East Hall 36m x 36m valley column grid (Y = 15.0 floor -> Y = 23.8 valley -> sy = 8.8/9.0)
  for (let k = -4; k <= 5; k++) {
    const xv = xC(k) - HALF;
    for (const zc of [288, 324, 360, 396, 419.5]) {
      colList.push({ x: xv, y: 15.0, z: zc, sy: 8.8 / 9.0 });
    }
  }
  // Central Concourse perimeter columns inside glass walls every 36m (Y = 10.0 floor -> 17.5 valley -> sy = 7.5/9.0)
  for (let z = 108; z >= -468; z -= 36) {
    colList.push({ x: xC(0) - HALF + 1.1, y: 10.0, z, sy: 7.5 / 9.0 });
    colList.push({ x: xC(0) + HALF - 1.1, y: 10.0, z, sy: 7.5 / 9.0 });
  }
  addInst(terminal, colGeo, colMat, colList, false);

  // =========================================================================
  // 6. CRISP CURTAIN-WALL MULLIONS & TRANSPARENT ARCS ON EAST HALL & CONCOURSES
  // =========================================================================
  const mullionList = [];
  const transomList = [];
  // East Hall front glass wall mullions (Z = 421.1, X = -170..+153, every 3.6m!)
  for (let k = -4; k <= 4; k++) {
    const xc = xC(k);
    for (let i = 0; i <= 10; i++) {
      const u = -HALF + i * 3.6;
      const topY = 23.8 + archY(u);
      const h = topY - 15.0;
      mullionList.push({ x: xc + u, y: 15.0 + h * 0.5, z: 421.08, sx: 0.16, sy: h, sz: 0.34 });
    }
    // Horizontal transoms across each 36m arched glass bay at Y = 18.2, 21.0, 23.8, 26.6
    for (const ty of [18.2, 21.0, 23.8, 26.6]) {
      let spanW = SPAN;
      if (ty > 23.8) {
        const dy = ty - 23.8;
        const maxU = Math.sqrt(Math.max(0, 900 - (24 + dy) * (24 + dy)));
        spanW = maxU * 2;
      }
      if (spanW > 2.0) {
        transomList.push({ x: xc, y: ty, z: 421.10, sx: spanW, sy: 0.14, sz: 0.24 });
      }
    }
  }
  // South Hall glass facade mullions (X = -176.5, Z = 289..421, every 6m)
  for (let z = 292; z <= 420; z += 6) {
    mullionList.push({ x: -176.55, y: 19.4, z, sx: 0.28, sy: 8.8, sz: 0.16 });
  }
  // North Annex glass mullions (X = 184.4, Z = 292..420 & Z = 421, X = 154..184)
  for (let z = 292; z <= 420; z += 6) {
    mullionList.push({ x: 184.45, y: 19.4, z, sx: 0.28, sy: 8.8, sz: 0.16 });
  }
  for (let x = 156; x <= 184; x += 4) {
    mullionList.push({ x, y: 19.4, z: 421.08, sx: 0.16, sy: 8.8, sz: 0.28 });
  }
  // Central Concourse side curtain wall mullions every 6m (North X = +12.6, South X = -29.8, Y = 5.8..17.5)
  for (let z = 126; z >= -468; z -= 6) {
    mullionList.push({ x: 12.62, y: 11.65, z, sx: 0.22, sy: 11.7, sz: 0.14 });
    mullionList.push({ x: -29.82, y: 11.65, z, sx: 0.22, sy: 11.7, sz: 0.14 });
  }
  // Horizontal concourse transoms (L6 floor spandrel + mid glass transom along full 600m Central Concourse)
  for (const ty of [6.0, 9.8, 13.6, 17.3]) {
    transomList.push({ x: 12.64, y: ty, z: -169, sx: 0.26, sy: ty === 9.8 ? 0.55 : 0.16, sz: 602 });
    transomList.push({ x: -29.84, y: ty, z: -169, sx: 0.26, sy: ty === 9.8 ? 0.55 : 0.16, sz: 602 });
  }
  // North & South East Piers arched curtain wall mullions (East & West ends + apron concrete columns!)
  const pierColList = [];
  for (let k = 5; k <= 9; k++) {
    for (const s of [-1, 1]) {
      const xc = xC(s * k);
      for (const zf of [239.3, s > 0 ? 290.5 : 289.0]) {
        for (let i = 0; i <= 6; i++) {
          const u = -HALF + i * 6.0;
          const topY = 17.5 + archY(u);
          const h = topY - 5.8;
          mullionList.push({ x: xc + u, y: 5.8 + h * 0.5, z: zf, sx: 0.16, sy: h, sz: 0.26 });
        }
        // Lower white concrete apron colonnade piers (visible in ref_07.jpg & ref_17.jpg!)
        for (const u of [-14, 0, 14]) {
          pierColList.push({ x: xc + u, y: 2.9, z: zf + (zf > 260 ? -0.6 : 0.6), sx: 1.1, sy: 5.8, sz: 1.1 });
        }
      }
    }
  }
  // NW & SW Y-arm arched glass mullions along the 45-deg stepped facades (ref_05.jpg!)
  for (let k = 1; k <= 9; k++) {
    const xc = xC(k);
    for (const u of [-12, -6, 0, 6, 12]) {
      const x = xc + u;
      const topY = 17.5 + archY(u);
      const h = topY - 5.8;
      if (x <= 336) {
        mullionList.push({ x, y: 5.8 + h * 0.5, z: -x - 456.8, ry: Math.PI / 4, sx: 0.16, sy: h, sz: 0.26 });
        mullionList.push({ x, y: 5.8 + h * 0.5, z: -x - 525.1, ry: Math.PI / 4, sx: 0.16, sy: h, sz: 0.26 });
      }
    }
  }
  for (let k = -1; k >= -8; k--) {
    const xc = xC(k);
    for (const u of [-12, -6, 0, 6, 12]) {
      const x = xc + u;
      const topY = 17.5 + archY(u);
      const h = topY - 5.8;
      if (x >= -318) {
        mullionList.push({ x, y: 5.8 + h * 0.5, z: x - 441.2, ry: -Math.PI / 4, sx: 0.16, sy: h, sz: 0.26 });
        mullionList.push({ x, y: 5.8 + h * 0.5, z: x - 509.7, ry: -Math.PI / 4, sx: 0.16, sy: h, sz: 0.26 });
      }
    }
  }

  const unitBox = new T.BoxGeometry(1, 1, 1);
  addInst(terminal, unitBox, mullionMat, mullionList, false);
  addInst(terminal, unitBox, mullionMat, transomList, false);
  addInst(terminal, unitBox, colMat, pierColList, true);

  // =========================================================================
  // 7. EAST HALL ENTRANCE VESTIBULES (1-4) & VERIFIED PERMANENT HKIA SIGNAGE
  // =========================================================================
  // Verified OSM entrance nodes: 1: -138.7, 2: -57.2, 3: +22.8, 4: +101.9 at Z = 421.0 (L7 Y = 15.0)
  const entrances = [
    { num: "1", x: -138.7 },
    { num: "2", x: -57.2 },
    { num: "3", x: 22.8 },
    { num: "4", x: 101.9 },
  ];

  function makeSignTex(w, h, paint) {
    const t = hk.canvas(w, h, paint);
    t.wrapS = T.ClampToEdgeWrapping;
    t.wrapT = T.ClampToEdgeWrapping;
    return t;
  }

  // Verified glass-mounted lettering "香港國際機場 Hong Kong International Airport" (ref_19.jpg)
  const glassSignTex = makeSignTex(1024, 256, (c, w, h) => {
    c.clearRect(0, 0, w, h);
    c.fillStyle = "#10326e";
    c.textAlign = "center";
    c.textBaseline = "middle";
    c.font = "700 84px 'Noto Sans CJK TC','PingFang HK','Microsoft JhengHei',sans-serif";
    c.fillText("香港國際機場", w * 0.5, h * 0.31);
    c.font = "600 58px 'Helvetica Neue',Arial,sans-serif";
    c.fillText("Hong Kong International Airport", w * 0.5, h * 0.72);
  });
  const glassSignMat = new T.MeshBasicMaterial({ map: glassSignTex, transparent: true, depthWrite: false });

  // Verified illuminated blue fascia sign "[T1] 一號客運大樓 Terminal 1" (refs/19.jpg)
  const t1SignTex = makeSignTex(1024, 220, (c, w, h) => {
    c.fillStyle = "#0e3c82";
    c.fillRect(0, 0, w, h);
    c.strokeStyle = "#d8e6f8";
    c.lineWidth = 10;
    c.strokeRect(18, 22, 165, h - 44);
    c.fillStyle = "#ffffff";
    c.textAlign = "center";
    c.textBaseline = "middle";
    c.font = "800 108px 'Helvetica Neue',Arial,sans-serif";
    c.fillText("T1", 100, h * 0.52);
    c.textAlign = "left";
    c.font = "700 78px 'Noto Sans CJK TC','PingFang HK','Microsoft JhengHei',sans-serif";
    c.fillText("一號客運大樓", 215, h * 0.36);
    c.font = "600 56px 'Helvetica Neue',Arial,sans-serif";
    c.fillText("Terminal 1  ·  離港 Departures", 215, h * 0.76);
  });
  const t1SignMat = new T.MeshStandardMaterial({
    map: t1SignTex,
    roughness: 0.32,
    metalness: 0.1,
    emissive: new T.Color(0x1f5bb8),
    emissiveMap: t1SignTex,
    emissiveIntensity: 0.38,
  });

  const vestGroup = new T.Group();
  vestGroup.name = "hkia_entrances";
  terminal.add(vestGroup);

  for (const ent of entrances) {
    // Projecting aluminum-and-glass vestibule box (width 14m, height 4.4m, projects 3.6m out from Z=421 to 424.6)
    const roof = new T.Mesh(new T.BoxGeometry(14.4, 0.34, 3.8), mullionMat);
    roof.position.set(ent.x, 19.45, 422.9);
    vestGroup.add(roof);

    // Side glass cheeks & front glass header
    const frontHdr = new T.Mesh(new T.BoxGeometry(14.0, 1.65, 0.14), vestGlassMat);
    frontHdr.position.set(ent.x, 18.50, 424.65);
    vestGroup.add(frontHdr);
    for (const s of [-1, 1]) {
      const sideG = new T.Mesh(new T.BoxGeometry(0.14, 4.3, 3.6), vestGlassMat);
      sideG.position.set(ent.x + s * 7.05, 17.15, 422.9);
      vestGroup.add(sideG);
      // Side solid door jamb framing open sliding doors (clear 7.2m wide entrance!)
      const jamb = new T.Mesh(new T.BoxGeometry(3.2, 2.75, 0.18), vestGlassMat);
      jamb.position.set(ent.x + s * 5.4, 16.38, 424.65);
      vestGroup.add(jamb);
      const post = new T.Mesh(new T.BoxGeometry(0.24, 4.4, 0.24), darkSteelMat);
      post.position.set(ent.x + s * 7.05, 17.2, 424.7);
      vestGroup.add(post);
    }
    // Giant crisp navy-blue glass sign "香港國際機場 Hong Kong International Airport" right across vestibule glass!
    const gs = new T.Mesh(new T.PlaneGeometry(11.8, 2.85), glassSignMat);
    gs.position.set(ent.x, 18.22, 424.78);
    vestGroup.add(gs);

    // Iconic dark-navy square illuminated entrance number box ("1", "2", "3", "4" as in ref_20.jpg & ref_23.jpg!)
    const numTex = makeSignTex(128, 128, (c, w, h) => {
      c.fillStyle = "#142752";
      c.fillRect(0, 0, w, h);
      c.strokeStyle = "#8ea7cf";
      c.lineWidth = 6;
      c.strokeRect(4, 4, w - 8, h - 8);
      c.fillStyle = "#ffffff";
      c.textAlign = "center";
      c.textBaseline = "middle";
      c.font = "700 84px 'Helvetica Neue',Arial,sans-serif";
      c.fillText(ent.num, w * 0.5, h * 0.54);
    });
    const numMat = new T.MeshStandardMaterial({
      map: numTex,
      emissive: new T.Color(0x284d96),
      emissiveMap: numTex,
      emissiveIntensity: 0.45,
      roughness: 0.35,
    });
    const numBox = new T.Mesh(new T.BoxGeometry(1.15, 1.15, 0.26), numMat);
    numBox.position.set(ent.x - 8.2, 18.7, 424.4);
    vestGroup.add(numBox);
    const numPost = new T.Mesh(new T.CylinderGeometry(0.08, 0.08, 3.2, 8), darkSteelMat);
    numPost.position.set(ent.x - 8.2, 16.6, 424.4);
    vestGroup.add(numPost);
  }

  // Two monumental illuminated royal-blue "[T1] 一號客運大樓 Terminal 1 · 離港 Departures" signs
  // Centered cleanly beneath Vault k=-2 (X = -80.56) and Vault k=+2 (X = +63.44) apexes with full arched glass clearance above!
  for (const sx of [xC(-2), xC(2)]) {
    const signBox = new T.Mesh(new T.BoxGeometry(15.6, 3.35, 0.42), [
      darkSteelMat, darkSteelMat, darkSteelMat, darkSteelMat, t1SignMat, darkSteelMat,
    ]);
    signBox.position.set(sx, 22.8, 421.55);
    vestGroup.add(signBox);
  }

  // Drop-off canopy hanging dark-grey signs "T1 Zone 1..4" (ref_20.jpg, ref_21.jpg, ref_23.jpg)
  const zoneCenters = [
    ["1", -132], ["2", -48], ["3", 36], ["4", 120],
  ];
  for (const [zNum, zx] of zoneCenters) {
    const zTex = makeSignTex(512, 128, (c, w, h) => {
      c.fillStyle = "#2b2f35";
      c.fillRect(0, 0, w, h);
      c.strokeStyle = "#c8a368";
      c.lineWidth = 6;
      c.strokeRect(18, 22, 88, 84);
      c.fillStyle = "#e8c488";
      c.font = "700 54px 'Helvetica Neue',Arial,sans-serif";
      c.textAlign = "center";
      c.textBaseline = "middle";
      c.fillText("T1", 62, 66);
      c.fillStyle = "#ffffff";
      c.textAlign = "left";
      c.font = "600 44px 'Noto Sans CJK TC','Helvetica Neue',Arial,sans-serif";
      c.fillText(`區域 Zone ${zNum}  落客 Drop-off`, 124, 66);
    });
    const zMat = new T.MeshStandardMaterial({
      map: zTex,
      emissive: new T.Color(0x554b38),
      emissiveMap: zTex,
      emissiveIntensity: 0.35,
      roughness: 0.4,
    });
    const zSign = new T.Mesh(new T.BoxGeometry(0.28, 0.92, 4.2), [
      zMat, zMat, darkSteelMat, darkSteelMat, darkSteelMat, darkSteelMat,
    ]);
    zSign.position.set(zx, 18.65, 454.5);
    viaduct.add(zSign);
  }

  // =========================================================================
  // 8. EAST HALL LEVEL 7 INTERIOR CHECK-IN AISLES (A-L), FLOOR & MEZZANINE
  // Visible through the soaring front curtain wall AND in dedicated `checkin` view!
  // =========================================================================
  const interior = new T.Group();
  interior.name = "hkia_checkin_interior";
  terminal.add(interior);

  const counterBodyMat = new T.MeshStandardMaterial({ color: 0xe0e4e8, roughness: 0.46, metalness: 0.14 });
  const counterTopMat = new T.MeshStandardMaterial({ color: 0x3b4d63, roughness: 0.34, metalness: 0.28 });
  const screenGlowMat = new T.MeshStandardMaterial({
    color: 0x56a4ff,
    emissive: new T.Color(0x3588f0),
    emissiveIntensity: 0.92,
    roughness: 0.18,
  });

  // 10 parallel double-sided check-in counter islands (Aisles A through K, aligned East-West along Z = 328..398!)
  const aisleLetters = ["A", "B", "C", "D", "E", "F", "G", "H", "J", "K"];
  const islandBodies = [];
  const islandTops = [];
  const screenBars = [];
  for (let i = 0; i < aisleLetters.length; i++) {
    const ax = -142 + i * 31.2;
    // Double-sided check-in desk island (56m long, 5.2m wide, 1.25m high + central baggage conveyor spine 2.3m high)
    islandBodies.push({ x: ax, y: 15.65, z: 364, sx: 5.4, sy: 1.2, sz: 56 });
    islandBodies.push({ x: ax, y: 16.55, z: 364, sx: 2.0, sy: 1.8, sz: 54 });
    islandTops.push({ x: ax, y: 16.30, z: 364, sx: 5.6, sy: 0.14, sz: 56.2 });
    // Continuous overhead backlit airline & flight display canopy beam (ref_16.jpg!)
    islandTops.push({ x: ax, y: 18.65, z: 364, sx: 4.8, sy: 0.32, sz: 52 });
    screenBars.push({ x: ax, y: 18.30, z: 364, sx: 4.9, sy: 0.58, sz: 48 });

    // Aisle letter pylon ("A".."K") at the front (East) end of each check-in island!
    const aTex = makeSignTex(128, 256, (c, w, h) => {
      c.fillStyle = "#102754";
      c.fillRect(0, 0, w, h);
      c.fillStyle = "#ffd633";
      c.font = "800 84px 'Helvetica Neue',Arial,sans-serif";
      c.textAlign = "center";
      c.textBaseline = "middle";
      c.fillText(aisleLetters[i], w * 0.5, 68);
      c.fillStyle = "#5ba4f5";
      c.fillRect(16, 132, w - 32, 98);
    });
    const aMat = new T.MeshStandardMaterial({
      map: aTex,
      emissive: new T.Color(0x1f498f),
      emissiveMap: aTex,
      emissiveIntensity: 0.55,
      roughness: 0.3,
    });
    const totem = new T.Mesh(new T.BoxGeometry(1.1, 3.6, 0.55), aMat);
    totem.position.set(ax, 16.8, 394.5);
    interior.add(totem);
  }
  addInst(interior, unitBox, counterBodyMat, islandBodies, false);
  addInst(interior, unitBox, counterTopMat, islandTops, false);
  addInst(interior, unitBox, screenGlowMat, screenBars, false);

  // Level 8 Upper Catering Mezzanine balcony slab overlooking Check-in Hall (Z = 278..308, Y = 20.0)
  const mezz = new T.Mesh(new T.BoxGeometry(288, 0.65, 28), counterBodyMat);
  mezz.position.set(-8.6, 20.0, 294);
  interior.add(mezz);
  const mezzRail = new T.Mesh(new T.BoxGeometry(288, 1.25, 0.14), vestGlassMat);
  mezzRail.position.set(-8.6, 20.95, 308.0);
  interior.add(mezzRail);

  // =========================================================================
  // 9. AIRSIDE GATE TOTEMS (NAVY & YELLOW, ref_10/11.jpg), CONCOURSE LOUNGE SEATING & APRON MASTS
  // =========================================================================
  const totemNavyMat = new T.MeshStandardMaterial({
    color: 0x102857,
    roughness: 0.35,
    metalness: 0.2,
  });
  const totemGlowMat = new T.MeshStandardMaterial({
    color: 0xf7d336,
    emissive: new T.Color(0xdba814),
    emissiveIntensity: 0.65,
    roughness: 0.25,
  });
  const totemBodies = [];
  const totemCaps = [];
  for (const [, gx, gz] of gates) {
    // Place navy-blue gate pylon just inside the concourse L6 floor (Y = 10.0)
    totemBodies.push({ x: gx, y: 11.9, z: gz, sx: 0.95, sy: 3.8, sz: 0.65 });
    totemCaps.push({ x: gx, y: 13.45, z: gz, sx: 1.0, sy: 0.72, sz: 0.72 });
  }
  addInst(terminal, unitBox, totemNavyMat, totemBodies, false);
  addInst(terminal, unitBox, totemGlowMat, totemCaps, false);

  // Elevated arrivals glass corridor spine running down Central Concourse interior (ref_09.jpg!)
  const arrCorr = new T.Mesh(new T.BoxGeometry(8.5, 3.2, 540), vestGlassMat);
  arrCorr.position.set(-8.56, 14.4, -165);
  terminal.add(arrCorr);

  // Tall slender apron floodlight masts between gate stands (verified from ref_05.jpg! ~28m tall silver poles)
  const mastPoles = [];
  const mastHeads = [];
  const mastCoords = [
    // Central Concourse North & South aprons
    [35, 85], [35, -35], [35, -175], [35, -315], [35, -425],
    [-55, 85], [-55, -35], [-55, -175], [-55, -315], [-55, -425],
    // East North & South Pier aprons
    [220, 212], [305, 212], [-235, 212], [-318, 212],
    // NW Y-arm aprons
    [125, -545], [198, -618], [272, -692], [82, -650], [160, -728], [240, -808],
    // SW Y-arm aprons
    [-115, -528], [-192, -605], [-268, -682], [-95, -640], [-178, -724], [-258, -804],
  ];
  for (const [mx, mz] of mastCoords) {
    mastPoles.push({ x: mx, y: 14.2, z: mz, sx: 0.52, sy: 28.4, sz: 0.52 });
    mastHeads.push({ x: mx, y: 28.6, z: mz, sx: 3.6, sy: 0.85, sz: 1.2 });
  }
  addInst(apron, new T.CylinderGeometry(0.28, 0.58, 1, 8), mullionMat, mastPoles, true);
  addInst(apron, unitBox, darkSteelMat, mastHeads, false);

  // =========================================================================
  // 10. DEPARTURES FORECOURT PLANTERS, BALUSTRADES, STREETLAMPS & 3 FLAGPOLES
  // Verified from ref_20.jpg, ref_22.jpg, ref_23.jpg!
  // =========================================================================
  const planterBoxMat = new T.MeshStandardMaterial({ color: 0xbcb8b0, roughness: 0.72 });
  const shrubMat = new T.MeshStandardMaterial({ color: 0x3b6e3c, roughness: 0.85 });
  const flowerMat = new T.MeshStandardMaterial({ color: 0xd94826, roughness: 0.75 });

  const pBoxes = [];
  const pFoliage = [];
  const pFlowers = [];
  // Planter boxes lining the granite departures sidewalk (Z = 429) and median kerb (Z = 450.5) as in ref_23.jpg!
  for (let x = -152; x <= 148; x += 20) {
    pBoxes.push({ x, y: 15.45, z: 428.5, sx: 4.2, sy: 0.9, sz: 1.8 });
    pFoliage.push({ x, y: 16.25, z: 428.5, sx: 3.8, sy: 1.1, sz: 1.5 });
    pFlowers.push({ x, y: 16.75, z: 428.5, sx: 3.1, sy: 0.45, sz: 0.9 });
  }
  // Curved planter drums at canopy zone ends (ref_20.jpg!)
  for (const x of [-168, -90, -6, 78, 156]) {
    pBoxes.push({ x, y: 15.55, z: 454.5, sx: 3.4, sy: 1.1, sz: 3.4 });
    pFoliage.push({ x, y: 16.55, z: 454.5, sx: 2.9, sy: 1.2, sz: 2.9 });
  }
  addInst(landscaping, unitBox, planterBoxMat, pBoxes, true);
  addInst(landscaping, new T.DodecahedronGeometry(0.55, 1), shrubMat, pFoliage, true);
  addInst(landscaping, new T.DodecahedronGeometry(0.48, 0), flowerMat, pFlowers, false);

  // Stainless glass safety balustrades along Cheong Hong Road viaduct outer edge (Z = 469.5, ref_22.jpg)
  const railPosts = [];
  for (let x = -240; x <= 240; x += 8) {
    railPosts.push({ x, y: 15.65, z: 469.5, sx: 0.14, sy: 1.3, sz: 0.14 });
    // Streetlamp masts every 24m along viaduct outer edge
    if (Math.abs(x) % 24 === 0) {
      railPosts.push({ x, y: 19.8, z: 469.7, sx: 0.18, sy: 9.6, sz: 0.18 });
      railPosts.push({ x, y: 24.5, z: 468.5, sx: 0.22, sy: 0.18, sz: 2.4 });
    }
  }
  addInst(viaduct, unitBox, darkSteelMat, railPosts, false);
  const railGlass = new T.Mesh(new T.BoxGeometry(480, 1.05, 0.08), vestGlassMat);
  railGlass.position.set(0, 15.65, 469.5);
  viaduct.add(railGlass);

  // Three ceremonial flagpoles along the southern viaduct approach (ref_22.jpg: PRC, HKSAR, HKIA flags)
  const flagColors = [0xc9252c, 0xc81f32, 0x269999];
  for (let i = 0; i < 3; i++) {
    const fx = -196 - i * 4.5, fz = 465.5;
    const pole = new T.Mesh(new T.CylinderGeometry(0.08, 0.14, 13.5, 8), mullionMat);
    pole.position.set(fx, 15.0 + 6.75, fz);
    landscaping.add(pole);
    const flag = new T.Mesh(
      new T.BoxGeometry(2.6, 1.6, 0.06),
      new T.MeshStandardMaterial({ color: flagColors[i], roughness: 0.72 })
    );
    flag.position.set(fx + 1.35, 27.2, fz);
    landscaping.add(flag);
  }

  // =========================================================================
  // 11. LUMINOUS NIGHT-MODE LIGHTING (hidden by default, activated in `night` view!)
  // =========================================================================
  const warmGlowMat = new T.MeshBasicMaterial({ color: 0xffe5b0 });
  const coolGlowMat = new T.MeshBasicMaterial({ color: 0x8bc6ff });
  const floodGlowMat = new T.MeshBasicMaterial({ color: 0xfff3d4 });

  // Glowing golden-white linear uplight strips beneath EVERY barrel vault skylight (ref_10.jpg & ref_12.jpg banner!)
  const nightVaults = [];
  for (let k = -4; k <= 4; k++) {
    const xc = xC(k);
    nightVaults.push({ x: xc, y: 28.6, z: 368, sx: 5.4, sy: 0.35, sz: 178 });
    // Warm soffit downlight wash beneath each cantilevered rounded nose (ref_18.jpg!)
    nightVaults.push({ x: xc, y: 29.0, z: 432, sx: 8.5, sy: 0.22, sz: 20 });
  }
  for (let k = 5; k <= 9; k++) {
    nightVaults.push({ x: xC(k), y: 22.3, z: 265, sx: 4.8, sy: 0.30, sz: 46 });
    nightVaults.push({ x: xC(-k), y: 22.3, z: 264.5, sx: 4.8, sy: 0.30, sz: 45 });
  }
  // Continuous Central Concourse warm ceiling glow spine
  nightVaults.push({ x: xC(0), y: 22.3, z: -170, sx: 4.8, sy: 0.30, sz: 620 });
  // NW & SW Y-arms warm vaulted interior glow strips
  for (let k = 1; k <= 9; k++) {
    const xc = xC(k);
    nightVaults.push({ x: xc, y: 22.3, z: -xc - 491, sx: 4.8, sy: 0.30, sz: 56 });
  }
  for (let k = -1; k >= -8; k--) {
    const xc = xC(k);
    nightVaults.push({ x: xc, y: 22.3, z: xc - 475.5, sx: 4.8, sy: 0.30, sz: 56 });
  }
  // Warm interior check-in hall floor light pools shining brightly through the soaring glass facade!
  nightVaults.push({ x: -8.6, y: 15.2, z: 390, sx: 300, sy: 0.2, sz: 54 });
  addInst(nightGroup, unitBox, warmGlowMat, nightVaults, false);

  // Drop-off canopy warm glowing undersides along Cheong Hong Road (ref_18.jpg!)
  const nightCanopies = [];
  for (const [x0, x1] of zoneRanges) {
    nightCanopies.push({ x: (x0 + x1) * 0.5, y: 19.35, z: 454.5, sx: (x1 - x0) + 10, sy: 0.22, sz: 9.2 });
  }
  addInst(nightGroup, unitBox, warmGlowMat, nightCanopies, false);

  // Glowing Sky Bridge panoramic glass band at night
  const skyNight = new T.Mesh(new T.BoxGeometry(238, 4.4, 19.2), coolGlowMat);
  skyNight.position.set(134, 31.6, 6.8);
  nightGroup.add(skyNight);

  // Glowing floodlight heads on all apron floodlight masts + warm streetlight bulbs along Cheong Hong Road
  const floodBars = mastCoords.map(([mx, mz]) => ({ x: mx, y: 28.5, z: mz, sx: 3.6, sy: 0.9, sz: 1.5 }));
  for (let x = -216; x <= 216; x += 24) {
    floodBars.push({ x, y: 24.3, z: 467.5, sx: 0.8, sy: 0.32, sz: 1.4 });
  }
  addInst(nightGroup, unitBox, floodGlowMat, floodBars, false);
};
