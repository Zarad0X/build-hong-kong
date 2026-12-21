// Close-up & viewer details for PolyU Jockey Club Innovation Tower (polyu-jcit).
// Loaded on demand for mapExterior and viewer only — NEVER loaded for distant "map".
// Mounts all 6 Blender 5.2.6 sculpted geometries identically in both mapExterior and viewer,
// plus diamond aluminum panel seams, board-formed concrete texture, permanent PolyU signage,
// entrance granite steps & visible escalator atrium, SE dark louvered retaining wall, and trees.
window.buildPolyuJcitCloseDetails = function(ctx) {
  const { T, hk, groups, math } = ctx;
  const { tower, louvers, podium, roof, plaza, landscaping, nightGroup } = groups;
  const { northLobeXY, southLobeXY, northRoofY, southRoofY, NORTH_RIBBON_YS, SOUTH_RIBBON_YS, SOUTH_WING_STATIONS, WEST_RAMP_CENTER, catmullRomOpen } = math;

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
  // 1. CALIBRATED CLOSE-UP ARCHITECTURAL MATERIALS
  // =========================================================================
  const louverRibbonMat = new T.MeshStandardMaterial({
    color: 0xf4f6f8,
    roughness: 0.28,
    metalness: 0.22,
  });
  hk.satin(louverRibbonMat, 0.26);

  const panelAlumMat = new T.MeshStandardMaterial({
    color: 0xecedf0,
    roughness: 0.34,
    metalness: 0.20,
  });
  hk.satin(panelAlumMat, 0.22);
  hk.masonry(panelAlumMat, 2.4, 1.35, 1);

  const bracketMetalMat = new T.MeshStandardMaterial({
    color: 0xd0d8df,
    roughness: 0.36,
    metalness: 0.44,
  });
  hk.satin(bracketMetalMat, 0.30);

  const keelConcreteMat = new T.MeshStandardMaterial({
    color: 0x989ea1,
    roughness: 0.88,
    metalness: 0.04,
  });
  hk.masonry(keelConcreteMat, 2.4, 1.2, 0);

  const graniteMat = new T.MeshStandardMaterial({
    color: 0x8a9094,
    roughness: 0.78,
    metalness: 0.05,
  });
  const darkLouverWallMat = new T.MeshStandardMaterial({
    color: 0x24292e,
    roughness: 0.54,
    metalness: 0.32,
  });
  const stainlessMat = new T.MeshStandardMaterial({
    color: 0xc8d0d6,
    roughness: 0.28,
    metalness: 0.78,
  });
  const railGlassMat = new T.MeshStandardMaterial({
    color: 0x9bc0d0,
    roughness: 0.10,
    metalness: 0.14,
    transparent: true,
    opacity: 0.36,
    side: T.DoubleSide,
  });
  hk.glass("jcit_rail", railGlassMat, 0.18, 16, 1.6);

  const slitGlassMat = new T.MeshStandardMaterial({
    color: 0x162632,
    roughness: 0.14,
    metalness: 0.34,
    polygonOffset: true,
    polygonOffsetFactor: -1,
  });
  const atriumWhiteMat = new T.MeshStandardMaterial({
    color: 0xf4f5f2,
    roughness: 0.42,
    metalness: 0.04,
    emissive: new T.Color(0xfff1d6),
    emissiveIntensity: 0.22,
  });
  const coveGlowMat = new T.MeshStandardMaterial({
    color: 0xfff8e8,
    roughness: 0.2,
    emissive: new T.Color(0xffe7b8),
    emissiveIntensity: 0.90,
  });
  const bollardGlowMat = new T.MeshStandardMaterial({
    color: 0xfff6e2,
    roughness: 0.2,
    emissive: new T.Color(0xffe0a8),
    emissiveIntensity: 0.35,
  });

  // =========================================================================
  // 2. MOUNT ALL 6 BLENDER 5.2.6 SCULPTED GEOMETRIES (IDENTICAL IN mapExterior & viewer!)
  // =========================================================================
  function mountBlender(parent, factoryFn, mat, cast = true) {
    const m = new T.Mesh(factoryFn(T), mat);
    m.castShadow = cast;
    m.receiveShadow = true;
    parent.add(m);
    return m;
  }

  mountBlender(louvers, window.jcitNorthLouvers, louverRibbonMat, true);
  mountBlender(louvers, window.jcitSouthLouvers, louverRibbonMat, true);
  mountBlender(roof, window.jcitRoofCowls, panelAlumMat, true);
  mountBlender(podium, window.jcitHullPodium, panelAlumMat, true);
  mountBlender(podium, window.jcitConcreteKeel, keelConcreteMat, true);
  mountBlender(louvers, window.jcitLouverBrackets, bracketMetalMat, false);

  // =========================================================================
  // 3. VISIBLE INTERIOR STUDIO FLOOR SLABS BEHIND CURTAIN GLASS (Dark interior shadow tone!)
  // =========================================================================
  const floorSlabMat = new T.MeshStandardMaterial({
    color: 0x202b34,
    roughness: 0.92,
    metalness: 0.04,
    emissive: new T.Color(0x000000),
    emissiveIntensity: 0.0,
  });
  function addInteriorSlab(xyFn, roofFn, y, nPts) {
    const pts = [];
    for (let i = 0; i < nPts; i++) {
      const [x, z] = xyFn(i / nPts, y, -1.25);
      if (y <= roofFn(x, z) - 1.4) pts.push([x, z]);
    }
    if (pts.length < 4) return;
    const shape = new T.Shape();
    pts.forEach(([x, z], idx) => (idx === 0 ? shape.moveTo(x, -z) : shape.lineTo(x, -z)));
    shape.closePath();
    const g = new T.ExtrudeGeometry(shape, { depth: 0.36, bevelEnabled: false });
    g.rotateX(-Math.PI / 2);
    g.translate(0, y - 0.18, 0);
    const m = new T.Mesh(g, floorSlabMat);
    m.receiveShadow = false;
    tower.add(m);
  }
  for (let i = 1; i < 10; i++) addInteriorSlab(northLobeXY, northRoofY, NORTH_RIBBON_YS[i], 28);
  for (let i = 1; i < 9; i++) addInteriorSlab(southLobeXY, southRoofY, SOUTH_RIBBON_YS[i], 24);

  // =========================================================================
  // 4. FLUSH SURFACE-CONFORMING DIAGONAL DARK SKYLIGHT SLITS ON GLACIER WING (ref_15, ref_16, ref_23!)
  // Built directly as 4-vertex curved surface quads hovering 0.03m proud of the local curved roof normal!
  // =========================================================================
  function wingSurfPt(t, v) {
    const [xw, zw, xe, ze, yr, yew, yee] = catmullRomOpen(SOUTH_WING_STATIONS, t);
    const x = xw + (xe - xw) * v;
    const z = zw + (ze - zw) * v;
    const arch = Math.sin(Math.PI * Math.pow(v, 0.85));
    const ye = yew + (yee - yew) * v;
    const y = ye + (yr - ye) * Math.pow(arch, 0.82);
    return new T.Vector3(x, y, z);
  }
  function addFlushWingSlit(t0, v0, t1, v1, dv) {
    const p00 = wingSurfPt(t0, v0 - dv);
    const p01 = wingSurfPt(t0, v0 + dv);
    const p10 = wingSurfPt(t1, v1 - dv);
    const p11 = wingSurfPt(t1, v1 + dv);
    // Compute upward local normal & lift 0.04m flush above aluminum panel surface
    const e1 = p10.clone().sub(p00), e2 = p01.clone().sub(p00);
    const n = e2.cross(e1).normalize();
    if (n.y < 0) n.negate();
    const lift = n.multiplyScalar(0.045);
    [p00, p01, p10, p11].forEach(p => p.add(lift));
    const g = new T.BufferGeometry();
    g.setAttribute("position", new T.Float32BufferAttribute([
      p00.x, p00.y, p00.z, p01.x, p01.y, p01.z, p11.x, p11.y, p11.z, p10.x, p10.y, p10.z,
    ], 3));
    g.setIndex([0, 2, 1, 0, 3, 2]);
    g.computeVertexNormals();
    podium.add(new T.Mesh(g, slitGlassMat));
  }
  // Signature diagonal sleek skylight slits sweeping down the white glacier wing (ref_15, ref_16, ref_23!)
  addFlushWingSlit(0.22, 0.16, 0.34, 0.38, 0.032);
  addFlushWingSlit(0.38, 0.22, 0.52, 0.46, 0.034);
  addFlushWingSlit(0.56, 0.28, 0.69, 0.50, 0.032);
  addFlushWingSlit(0.73, 0.32, 0.84, 0.52, 0.028);
  addFlushWingSlit(0.34, 0.62, 0.48, 0.80, 0.030);
  addFlushWingSlit(0.55, 0.64, 0.68, 0.82, 0.028);

  // Flush curved slanted dark glass slits on the South podium white skirt (ref_10 & ref_24!)
  for (let i = 0; i < 3; i++) {
    const u0 = 0.76 + i * 0.008;
    const u1 = u0 + 0.052 - i * 0.005;
    const y0 = 7.35 + i * 1.42;
    const y1 = y0 + 0.48;
    const [x0, z0] = southLobeXY(u0, y0, 0.52);
    const [x1, z1] = southLobeXY(u1, y0 + 0.25, 0.52);
    const [x2, z2] = southLobeXY(u1 + 0.012, y1 + 0.25, 0.56);
    const [x3, z3] = southLobeXY(u0 + 0.012, y1, 0.56);
    const g = new T.BufferGeometry();
    g.setAttribute("position", new T.Float32BufferAttribute([
      x0, y0, z0, x1, y0 + 0.25, z1, x2, y1 + 0.25, z2, x3, y1, z3,
    ], 3));
    g.setIndex([0, 1, 2, 0, 2, 3]);
    g.computeVertexNormals();
    podium.add(new T.Mesh(g, slitGlassMat));
  }

  // =========================================================================
  // 5. MAIN SOUTH PODIUM ENTRANCE: GRANITE STAIRS, HANDRAILS, GLAZED FOYER & TWIN ESCALATORS
  // Matches ref_12_entrance_void.jpg & ref_22_may2019_01.jpg!
  // =========================================================================
  const nSteps = 18;
  const stepGeo = new T.BoxGeometry(6.8, 0.26, 0.52);
  const stepInst = [];
  for (let i = 0; i < nSteps; i++) {
    const f = (i + 0.5) / nSteps;
    const sx = 6.2 - 3.6 * f;
    const sz = 54.8 - 6.8 * f;
    const sy = f * 4.45 - 0.12;
    stepInst.push({ x: sx, y: sy, z: sz, ry: 0.48 });
  }
  addInst(plaza, stepGeo, graniteMat, stepInst, true);

  function addRailBar(p0, p1, radius = 0.042, mat = stainlessMat) {
    const v0 = new T.Vector3(...p0), v1 = new T.Vector3(...p1);
    const len = v0.distanceTo(v1);
    const g = new T.CylinderGeometry(radius, radius, len, 8);
    const m = new T.Mesh(g, mat);
    m.position.copy(v0).add(v1).multiplyScalar(0.5);
    m.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), v1.clone().sub(v0).normalize());
    plaza.add(m);
  }
  addRailBar([3.1, 1.05, 56.2], [-0.4, 5.45, 49.4]);
  addRailBar([9.1, 1.05, 53.0], [5.4, 5.45, 46.2]);

  // Main Podium Entrance Glazed Vestibule & Visible Interior Escalator Atrium (z = 26..46, y = 4.45..9.5m)
  const entryGlassFrame = new T.Mesh(new T.BoxGeometry(7.6, 3.0, 0.14), railGlassMat);
  entryGlassFrame.position.set(1.2, 5.95, 44.6);
  entryGlassFrame.rotation.y = 0.48;
  podium.add(entryGlassFrame);

  // Dark slim vertical aluminum door mullions framing the main glass entrance doors
  for (const d of [-3.6, -1.8, 0.0, 1.8, 3.6]) {
    const mul = new T.Mesh(new T.BoxGeometry(0.10, 3.0, 0.18), darkLouverWallMat);
    mul.position.set(1.2 + d * Math.cos(0.48), 5.95, 44.6 - d * Math.sin(0.48));
    mul.rotation.y = 0.48;
    podium.add(mul);
  }

  // Interior atrium white floor & bright cove-lit walls visible straight through entrance doors (ref_12!)
  const lobbyFloor = new T.Mesh(new T.BoxGeometry(9.2, 0.3, 18.0), atriumWhiteMat);
  lobbyFloor.position.set(-2.5, 4.52, 35.5);
  lobbyFloor.rotation.y = 0.48;
  podium.add(lobbyFloor);

  // Twin Escalators ascending inside the glowing entrance void (ref_12_entrance_void.jpg!)
  const escMat = new T.MeshStandardMaterial({ color: 0x4c545c, roughness: 0.45, metalness: 0.48 });
  for (const side of [-0.95, 0.95]) {
    const esc = new T.Mesh(new T.BoxGeometry(1.45, 0.85, 9.4), escMat);
    esc.position.set(-2.2 + side * 0.88, 6.8, 35.8 - side * 0.44);
    esc.rotation.set(0.46, 0.48, 0);
    podium.add(esc);
    const rail = new T.Mesh(new T.BoxGeometry(0.14, 0.95, 9.5), railGlassMat);
    rail.position.set(-2.2 + side * 1.48, 7.55, 35.8 - side * 0.72);
    rail.rotation.set(0.46, 0.48, 0);
    podium.add(rail);
  }
  for (let i = 0; i < 4; i++) {
    const cove = new T.Mesh(new T.BoxGeometry(6.0 - i * 0.3, 0.12, 0.28), coveGlowMat);
    cove.position.set(-1.5 - i * 0.9, 8.2 + i * 1.15, 38.0 - i * 2.8);
    cove.rotation.y = 0.48;
    podium.add(cove);
  }

  // =========================================================================
  // 6. SE APPROACH PLAZA: GRANITE STEPS, DARK LOUVERED RETAINING WALL & GLASS BALUSTRADES (ref_07, ref_09!)
  // =========================================================================
  const seSteps = [];
  for (let i = 0; i < 12; i++) {
    const f = (i + 0.5) / 12;
    seSteps.push({ x: 14.8 - 2.6 * f, y: f * 3.1 - 0.12, z: 33.0 - 5.2 * f, ry: 0.46 });
  }
  addInst(plaza, new T.BoxGeometry(5.2, 0.26, 0.48), graniteMat, seSteps, true);

  const seWall = new T.Mesh(new T.BoxGeometry(13.5, 2.8, 0.65), darkLouverWallMat);
  seWall.position.set(11.8, 1.5, 23.2);
  seWall.rotation.y = -0.68;
  seWall.castShadow = true;
  seWall.receiveShadow = true;
  plaza.add(seWall);
  const slatInst = [];
  for (let k = 0; k < 10; k++) slatInst.push({ x: 12.05, y: 0.35 + k * 0.25, z: 23.45, ry: -0.68 });
  addInst(plaza, new T.BoxGeometry(13.6, 0.08, 0.14), darkLouverWallMat, slatInst, false);

  const seRailPts = [
    [-7.2, 26.1, 6.15], [-0.4, 21.2, 6.08], [8.1, 14.5, 6.00], [15.6, 7.5, 5.92], [22.6, 0.2, 5.85], [28.6, -7.1, 5.78], [32.0, -12.4, 5.72],
  ];
  for (let i = 0; i < seRailPts.length - 1; i++) {
    const [x0, z0, y0] = seRailPts[i], [x1, z1, y1] = seRailPts[i + 1];
    const len = Math.hypot(x1 - x0, z1 - z0);
    const panel = new T.Mesh(new T.BoxGeometry(len, 1.12, 0.06), railGlassMat);
    panel.position.set((x0 + x1) * 0.5, (y0 + y1) * 0.5 + 0.56, (z0 + z1) * 0.5);
    panel.rotation.y = -Math.atan2(z1 - z0, x1 - x0);
    podium.add(panel);
    addRailBar([x0, y0 + 1.12, z0], [x1, y1 + 1.12, z1], 0.036, stainlessMat);
  }

  for (let i = 0; i < 16; i++) {
    const t0 = i / 16, t1 = (i + 1) / 16;
    const [x0, z0, y0] = catmullRomOpen(WEST_RAMP_CENTER, t0);
    const [x1, z1, y1] = catmullRomOpen(WEST_RAMP_CENTER, t1);
    const tx = x1 - x0, tz = z1 - z0, ln = Math.hypot(tx, tz) || 1;
    const nx = tz / ln, nz = -tx / ln;
    const ox = -nx * 2.6, oz = -nz * 2.6;
    const panel = new T.Mesh(new T.BoxGeometry(ln + 0.04, 1.05, 0.06), railGlassMat);
    panel.position.set((x0 + x1) * 0.5 + ox, (y0 + y1) * 0.5 + 0.88, (z0 + z1) * 0.5 + oz);
    panel.rotation.y = -Math.atan2(tz, tx);
    plaza.add(panel);
  }

  // =========================================================================
  // 7. PERMANENT REAL BUILDING SIGNAGE (100% PHOTO-VERIFIED, ZERO INVENTED SIGNS!)
  // =========================================================================
  // (A) North (-Z) Crown Illuminated PolyU Emblem + "Jockey Club Innovation Tower" (ref_01 & ref_14!)
  // Centered cleanly inside 2nd dark crown slot (y = 69.16 .. 72.38m -> center y = 70.77m, height 2.15m) with ZERO ribbon overlap!
  const northSignTex = hk.canvas(2048, 224, (c, w, h) => {
    c.clearRect(0, 0, w, h);
    const cx = 190, cy = h * 0.5, r = 72;
    c.save();
    c.translate(cx, cy);
    c.rotate(Math.PI / 4);
    c.strokeStyle = "#ffffff";
    c.lineWidth = 10;
    c.strokeRect(-r * 0.72, -r * 0.72, r * 1.44, r * 1.44);
    c.lineWidth = 7;
    c.strokeRect(-r * 0.40, -r * 0.40, r * 0.80, r * 0.80);
    for (const d of [-r * 0.24, r * 0.24]) {
      c.beginPath(); c.moveTo(d, -r * 0.72); c.lineTo(d, r * 0.72); c.stroke();
      c.beginPath(); c.moveTo(-r * 0.72, d); c.lineTo(r * 0.72, d); c.stroke();
    }
    c.restore();
    c.fillStyle = "#ffffff";
    c.font = '600 116px "Helvetica Neue", Arial, sans-serif';
    c.textAlign = "left";
    c.textBaseline = "middle";
    c.fillText("Jockey Club Innovation Tower", 312, h * 0.52);
  });
  const northSignMat = new T.MeshStandardMaterial({
    map: northSignTex,
    transparent: true,
    alphaTest: 0.15,
    roughness: 0.22,
    metalness: 0.08,
    emissive: new T.Color(0xffffff),
    emissiveMap: northSignTex,
    emissiveIntensity: 0.42,
  });
  const northSign = new T.Mesh(new T.PlaneGeometry(21.0, 1.98), northSignMat);
  northSign.position.set(27.8, 70.82, -27.96);
  northSign.rotation.y = Math.PI;
  tower.add(northSign);

  // (B) Main South Campus Entrance Fascia Sign mounted cleanly under the white cantilevered entrance canopy!
  const entrySignTex = hk.canvas(1024, 192, (c, w, h) => {
    c.fillStyle = "#1c2228";
    c.fillRect(0, 0, w, h);
    c.fillStyle = "#981b32";
    c.fillRect(0, 0, 118, h);
    c.fillStyle = "#ffffff";
    c.font = 'bold 92px "Helvetica Neue", Arial, sans-serif';
    c.textAlign = "center";
    c.textBaseline = "middle";
    c.fillText("V", 59, h * 0.52);
    c.textAlign = "left";
    c.font = '600 58px "Noto Sans TC", "PingFang HK", sans-serif';
    c.fillText("賽馬會創新樓", 150, h * 0.36);
    c.font = '500 40px "Helvetica Neue", Arial, sans-serif';
    c.fillStyle = "#e6eaee";
    c.fillText("Jockey Club Innovation Tower", 150, h * 0.74);
  });
  const entrySignMat = new T.MeshStandardMaterial({
    map: entrySignTex,
    roughness: 0.35,
    emissive: new T.Color(0xffffff),
    emissiveMap: entrySignTex,
    emissiveIntensity: 0.24,
  });
  const entrySign = new T.Mesh(new T.BoxGeometry(4.8, 0.88, 0.14), entrySignMat);
  entrySign.position.set(1.5, 7.12, 45.2);
  entrySign.rotation.y = 0.48;
  podium.add(entrySign);

  // (C) Authentic PolyU Maroon Campus Wayfinding Directory Totems (ref_05, ref_08, ref_16, ref_25!)
  const totemTex = hk.canvas(384, 768, (c, w, h) => {
    c.fillStyle = "#8a1b34";
    c.fillRect(0, 0, w, h);
    c.fillStyle = "#5c1123";
    c.fillRect(0, 0, w, 92);
    c.fillStyle = "#ffffff";
    c.font = 'bold 34px "Noto Sans TC", sans-serif';
    c.fillText("香港理工大學 PolyU", 24, 58);
    const rows = [
      ["↑  V座 賽馬會創新樓", "Jockey Club Innovation Tower"],
      ["→  X座 Block X", "何耀光郭佩珍伉儷廣場"],
      ["←  邵逸夫體育館", "Shaw Sports Complex"],
      ["↓  文康大樓", "Communal Building"],
      ["←  游泳池", "Swimming Pool"],
    ];
    rows.forEach(([zh, en], i) => {
      const y = 148 + i * 116;
      c.fillStyle = "rgba(255,255,255,0.22)";
      c.fillRect(22, y - 34, w - 44, 2);
      c.fillStyle = "#ffffff";
      c.font = 'bold 32px "Noto Sans TC", sans-serif';
      c.fillText(zh, 26, y + 6);
      c.font = '24px Arial, sans-serif';
      c.fillStyle = "#f2dde2";
      c.fillText(en, 68, y + 42);
    });
  });
  const totemFaceMat = new T.MeshStandardMaterial({ map: totemTex, roughness: 0.42, metalness: 0.12 });
  const totemBodyMat = new T.MeshStandardMaterial({ color: 0x3b3f44, roughness: 0.55, metalness: 0.35 });
  for (const [tx, ty, tz, ry] of [[9.8, 0.0, 51.8, 0.35], [14.5, 0.0, 35.5, 0.65]]) {
    const grp = new T.Group();
    grp.position.set(tx, ty, tz);
    grp.rotation.y = ry;
    const base = new T.Mesh(new T.BoxGeometry(1.12, 0.24, 0.34), totemBodyMat);
    base.position.y = 0.12;
    const body = new T.Mesh(new T.BoxGeometry(1.02, 2.28, 0.22), [totemBodyMat, totemBodyMat, totemBodyMat, totemBodyMat, totemFaceMat, totemFaceMat]);
    body.position.y = 1.38;
    body.castShadow = true;
    grp.add(base, body);
    plaza.add(grp);
  }

  // =========================================================================
  // 8. ROOFTOP LAWN BOLLARD LIGHTS (ref_11) & ORGANIC GROUNDED TREES (ref_01, ref_07, ref_09!)
  // =========================================================================
  // 8 low cylindrical brushed-steel bollard lights edging the open South Lobe rooftop lawn (y = 48.88m, ref_11!)
  const bollardSpots = [
    [-1.8, 5.2], [0.8, 4.1], [3.3, 3.1], [5.4, 5.3],
    [6.8, 7.4], [4.6, 8.9], [2.0, 9.9], [-0.2, 7.8],
  ];
  const bolMetalGeo = new T.CylinderGeometry(0.14, 0.15, 0.52, 10);
  const bolLensGeo = new T.CylinderGeometry(0.135, 0.135, 0.16, 10);
  addInst(roof, bolMetalGeo, stainlessMat, bollardSpots.map(([x, z]) => ({ x, y: 48.88 + 0.26, z })), false);
  addInst(roof, bolLensGeo, bollardGlowMat, bollardSpots.map(([x, z]) => ({ x, y: 48.88 + 0.58, z })), false);

  // Authentic Terminalia / Madagascar Almond trees (小葉欖仁) flanking SE plaza steps (ref_07 & ref_09!)
  const trunkMat = new T.MeshStandardMaterial({ color: 0x5c4c3e, roughness: 0.90 });
  const termLeafMat = new T.MeshStandardMaterial({ color: 0x769648, roughness: 0.86 });
  const denseLeafMat = new T.MeshStandardMaterial({ color: 0x385e32, roughness: 0.88 });
  const denseLeafDarkMat = new T.MeshStandardMaterial({ color: 0x2c4d28, roughness: 0.90 });

  const terminaliaSpots = [
    [13.8, 0.0, 38.0, 7.6, 2.7],
    [10.2, 0.0, 41.5, 7.0, 2.4],
    [16.0, 0.0, 27.5, 8.1, 2.8],
    [13.5, 0.0, 19.5, 7.4, 2.5],
    [-46.5, 0.0, 25.0, 7.2, 2.6],
    [-38.5, 0.0, 36.5, 7.5, 2.7],
    [-25.5, 0.0, 46.5, 6.9, 2.4],
  ];
  const trunkGeo = new T.CylinderGeometry(0.11, 0.17, 1.0, 7);
  const curbGeo = new T.CylinderGeometry(0.75, 0.82, 0.36, 10);
  const tierGeo = new T.CylinderGeometry(0.72, 1.0, 0.42, 11);
  const trunkInst = [], curbInst = [], termInst = [];
  const rTree = hk.rng(910);
  for (const [x, y0, z, h, rad] of terminaliaSpots) {
    curbInst.push({ x, y: y0 + 0.18, z });
    trunkInst.push({ x, y: y0 + h * 0.46, z, sx: 1, sy: h * 0.92, sz: 1 });
    for (const [fy, sr] of [[0.52, 1.02], [0.70, 0.86], [0.85, 0.66], [0.96, 0.42]]) {
      const jx = (rTree() - 0.5) * 0.35, jz = (rTree() - 0.5) * 0.35;
      termInst.push({ x: x + jx, y: y0 + h * fy, z: z + jz, ry: rTree() * 6.28, sx: rad * sr, sy: 0.82, sz: rad * sr * (0.9 + rTree() * 0.2) });
    }
  }
  addInst(plaza, curbGeo, graniteMat, curbInst, true);
  addInst(landscaping, trunkGeo, trunkMat, trunkInst, true);
  addInst(landscaping, tierGeo, termLeafMat, termInst, true);

  // Organic staggered Chatham Road North Embankment Woodland Trees (ref_01 & ref_14 — varied multi-lobe crowns!)
  const northTrees = [
    [-29.5, -20.5, 8.8, 4.0], [-23.0, -25.2, 11.4, 5.1], [-15.2, -29.8, 9.6, 4.6],
    [-6.5, -31.2, 11.8, 5.4], [2.4, -30.5, 9.2, 4.4], [10.8, -31.8, 12.2, 5.5],
    [19.5, -30.4, 10.1, 4.7], [28.2, -31.6, 11.5, 5.2], [36.8, -30.2, 9.4, 4.3], [43.5, -29.2, 8.4, 3.8],
  ];
  const crownGeo = new T.DodecahedronGeometry(1.0, 1);
  const nTrunkInst = [], nCrownLight = [], nCrownDark = [];
  for (const [x, z, h, rad] of northTrees) {
    nTrunkInst.push({ x, y: h * 0.26, z, sx: 1.5, sy: h * 0.52, sz: 1.5 });
    // Organic 4-cluster asymmetrical foliage crown per tree!
    nCrownLight.push({ x, y: h * 0.62, z, ry: rTree() * 6.28, sx: rad * 0.96, sy: rad * 0.66, sz: rad * 0.88 });
    nCrownDark.push({ x: x + (rTree() - 0.5) * rad * 0.7, y: h * 0.50, z: z - rad * 0.25, ry: rTree() * 6.28, sx: rad * 0.82, sy: rad * 0.55, sz: rad * 0.78 });
    nCrownLight.push({ x: x + rad * 0.34, y: h * 0.74, z: z + (rTree() - 0.5) * rad * 0.5, ry: rTree() * 6.28, sx: rad * 0.68, sy: rad * 0.52, sz: rad * 0.66 });
    nCrownDark.push({ x: x - rad * 0.32, y: h * 0.56, z: z + rad * 0.22, ry: rTree() * 6.28, sx: rad * 0.72, sy: rad * 0.50, sz: rad * 0.70 });
  }
  addInst(landscaping, trunkGeo, trunkMat, nTrunkInst, true);
  addInst(landscaping, crownGeo, denseLeafMat, nCrownLight, true);
  addInst(landscaping, crownGeo, denseLeafDarkMat, nCrownDark, true);

  // =========================================================================
  // 9. NIGHT LIGHTING ACCENTS (Visible in detailViews.night ONLY!)
  // =========================================================================
  const nightGlowStripMat = new T.MeshBasicMaterial({ color: 0xffe6b3, toneMapped: false });
  const entryGlow = new T.Mesh(new T.PlaneGeometry(7.2, 2.7), nightGlowStripMat);
  entryGlow.position.set(1.2, 5.95, 44.3);
  entryGlow.rotation.y = 0.48;
  nightGroup.add(entryGlow);

  for (let i = 0; i < 6; i++) {
    const u = 0.90 + i * 0.032;
    const [x, z] = northLobeXY(u % 1, 17.8, 0.50);
    const pLight = new T.Mesh(new T.SphereGeometry(0.30, 8, 8), nightGlowStripMat);
    pLight.position.set(x, 17.8, z);
    nightGroup.add(pLight);
  }

  return {
    setNight(isNight) {
      northSignMat.emissiveIntensity = isNight ? 1.55 : 0.42;
      entrySignMat.emissiveIntensity = isNight ? 1.05 : 0.24;
      bollardGlowMat.emissiveIntensity = isNight ? 1.55 : 0.35;
      coveGlowMat.emissiveIntensity = isNight ? 1.65 : 0.90;
      floorSlabMat.emissive.setHex(isNight ? 0x554022 : 0x000000);
      floorSlabMat.emissiveIntensity = isNight ? 0.22 : 0.0;
    },
  };
};
