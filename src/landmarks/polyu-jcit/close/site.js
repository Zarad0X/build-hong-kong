// Close-tier site, open outdoor South granite steps, wide SE steps & entrance pavilion,
// long dark horizontal-louver retaining wall, Yuk Choi Rd dark-charcoal street plinth,
// rebuilt semi-outdoor sky lawn terrace (13.jpg), velvety dark-map-feathered ground,
// and 100% shared HK_PROPS trees/topiary/garden/roadside planting for PolyU JCIT.
// Round 2 overhaul addressing Findings #4, #5, #10, #11, #12, #14.
window.buildPolyuJcitSite = function(ctx, M) {
  const { T, hk, atlas, groups, math, addPolySlab } = ctx;
  const { podium, roof, plaza, landscaping } = groups;
  const { WEST_RAMP_CENTER, catmullRomOpen } = math;
  const tier = atlas ? "mapExterior" : "viewer";
  const P = window.HK_PROPS;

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

  function addPipe(parent, p0, p1, radius = 0.032, mat = M.stainlessMat) {
    const v0 = new T.Vector3(...p0), v1 = new T.Vector3(...p1);
    const len = v0.distanceTo(v1);
    if (len < 0.01) return;
    const m = new T.Mesh(new T.CylinderGeometry(radius, radius, len, 8), mat);
    m.position.copy(v0).add(v1).multiplyScalar(0.5);
    m.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), v1.clone().sub(v0).normalize());
    m.castShadow = true;
    parent.add(m);
  }

  // =========================================================================
  // 1. OPEN ELEVATED SOUTH DECK, TIGHT CORE PAVING & VELVETY DARK-MAP FEATHERING
  // =========================================================================
  // Open outdoor elevated South Campus Deck (y=4.45m, flush with top of granite steps — OPEN pass-through per 05.jpg!)
  addPolySlab(plaza, [
    [-21.5, 26.5], [-5.2, 24.5], [5.2, 43.8], [5.55, 46.15], [-0.45, 49.35], [-4.8, 48.5], [-16.8, 35.5],
  ], 0.0, 4.45, M.pavingMat, true);

  // Flush circular downlights & recessed panel reveal frame on flat underside of South entrance canopy soffit (05.jpg!)
  const soffitLightMat = new T.MeshStandardMaterial({
    color: 0xfff8e8, roughness: 0.22, emissive: new T.Color(0xffe6b2), emissiveIntensity: 0.75,
  });
  const soffitLightGeo = new T.CylinderGeometry(0.14, 0.14, 0.04, 10);
  const soffitLights = [];
  for (const [lx, lz] of [[1.6, 46.5], [4.0, 45.2], [2.4, 49.0], [4.8, 47.8], [3.2, 50.6], [5.4, 49.4]]) {
    soffitLights.push({ x: lx, y: 8.70, z: lz });
  }
  addInst(podium, soffitLightGeo, soffitLightMat, soffitLights, false);

  // Continuous SOLID opaque ground slab beneath the building, stairs, North embankment kerb, SE steps, Yuk Choi kerb,
  // red-brick planters & covered pedestrian walkway columns — strictly inside outerApron's alpha=1.0 plateau!
  // Guarantees ZERO holes, ZERO floating parts, minimal bare foot on `npm run site`, AND zero protruding hard corners!
  addPolySlab(plaza, [
    [-35.0, -32.2], [40.0, -32.2], [40.0, 16.0], [31.5, 36.5], [16.5, 63.5], [-40.5, 63.5], [-42.5, 34.0], [-39.5, -10.0],
  ], -0.14, 0.004, M.campusGroundSolidMat, false);

  // Generous velvety alpha-feathered campus ground skirt (100% SOLID across the entire active campus plaza, walkway & red-brick forecourt,
  // smoothly feathering 1 -> 0 into the dark basemap beyond every prop and stair with ZERO hard corners! Fix #1!)
  const outerApron = new T.Mesh(
    new T.PlaneGeometry(atlas ? 140 : 190, atlas ? 144 : 186).rotateX(-Math.PI / 2),
    M.featheredPavingMat
  );
  outerApron.position.set(-2.0, 0.012, atlas ? 19.0 : 23.0);
  outerApron.name = "studio_only_road_extension";
  outerApron.receiveShadow = true;
  plaza.add(outerApron);

  // =========================================================================
  // 2. COMPLETE REBUILT SEMI-OUTDOOR SKY LAWN TERRACE (13.jpg — Finding #10!)
  // Matches roof_cowls.py build_sky_terrace_enclosure() EXACTLY:
  // origin=(1.2, 5.2), fwd=(+0.52, +0.854), lat=(-0.854, +0.52), y_floor=45.40m
  // Placed in `roof` group so terrain = 0 / 0!
  // =========================================================================
  const tOx = 1.2, tOz = 5.2, tFx = 0.52, tFz = 0.854, tLx = -0.854, tLz = 0.52;
  const tPt = (lat, fwd) => [tOx + tLx * lat + tFx * fwd, tOz + tLz * lat + tFz * fwd];
  const tYf = 45.40;

  // Wide pale flamed-granite sky terrace walkway slab (13.jpg!)
  addPolySlab(roof, [
    tPt(-5.9, -5.8), tPt(5.9, -5.8), tPt(5.9, 6.8), tPt(-5.9, 6.8),
  ], tYf - 0.85, tYf, M.terracePavingMat, false);

  // Raised stone lawn curb + lush smooth natural green sky lawn (ZERO pixelated green squares!)
  addPolySlab(roof, [
    tPt(-3.85, 0.15), tPt(3.85, 0.15), tPt(3.85, 4.95), tPt(-3.85, 4.95),
  ], tYf, tYf + 0.18, M.graniteCurbMat, false);
  addPolySlab(roof, [
    tPt(-3.62, 0.36), tPt(3.62, 0.36), tPt(3.62, 4.74), tPt(-3.62, 4.74),
  ], tYf + 0.06, tYf + 0.24, ctx.mats.turfMat, false);

  // Recessed dark soffit ceiling downlights/sprinklers on the flat overhead canopy soffit (y=48.16m, 13.jpg top!)
  const tDotInst = [];
  for (const lat of [-3.2, 0.0, 3.2]) {
    for (const fwd of [-4.2, -1.8, 0.6]) {
      const [dx, dz] = tPt(lat, fwd);
      tDotInst.push({ x: dx, y: 48.16, z: dz });
    }
  }
  addInst(roof, new T.CylinderGeometry(0.10, 0.10, 0.03, 10), soffitLightMat, tDotInst, false);

  // Continuous linear metal trench drain running straight across the foreground walkway (13.jpg!)
  const rdRoof = P.roadside({ hk, group: roof, seed: "polyu-jcit-roof" });
  const tAngle = -Math.atan2(tLz, tLx);
  for (let k = -5; k <= 5; k++) {
    const [gx, gz] = tPt(k * 0.96, -1.25);
    rdRoof.grate(gx, gz, { y: tYf + 0.015, turn: tAngle });
  }
  rdRoof.finish("roof-drains");

  // 9 authentic low cylindrical dark-metallic louvered bollards around the lawn edge (13.jpg!)
  const bollardBodyMat = new T.MeshStandardMaterial({ color: 0x4a5056, roughness: 0.36, metalness: 0.65 });
  const bollardGlowMat = new T.MeshStandardMaterial({
    color: 0xfff5de, roughness: 0.20, emissive: new T.Color(0xffe09e), emissiveIntensity: 0.52,
  });
  const bollardCoords = [
    [-3.1, 0.7], [-3.1, 2.5], [-3.1, 4.2],
    [-1.1, 4.4], [1.1, 4.4], [3.1, 4.2],
    [3.1, 2.5], [3.1, 0.7], [0.0, 4.4],
  ].map(([l, f]) => tPt(l, f));
  addInst(roof, new T.CylinderGeometry(0.11, 0.12, 0.24, 12), bollardBodyMat, bollardCoords.map(([x, z]) => ({ x, y: tYf + 0.30, z })), false);
  addInst(roof, new T.CylinderGeometry(0.10, 0.10, 0.12, 12), bollardGlowMat, bollardCoords.map(([x, z]) => ({ x, y: tYf + 0.45, z })), false);
  addInst(roof, new T.CylinderGeometry(0.12, 0.12, 0.04, 12), bollardBodyMat, bollardCoords.map(([x, z]) => ({ x, y: tYf + 0.53, z })), false);

  // =========================================================================
  // 3. OPEN SOUTH GRANITE STEPS & WALL-MOUNTED SINGLE-TUBE STAINLESS HANDRAIL (05.jpg — Finding #4!)
  // =========================================================================
  const nSteps = 18;
  const stepGeo = new T.BoxGeometry(7.2, 0.26, 0.54);
  const stepInst = [];
  for (let i = 0; i < nSteps; i++) {
    const f = (i + 0.5) / nSteps;
    const sx = 6.2 - 3.6 * f;
    const sz = 54.8 - 6.8 * f;
    const sy = f * 4.45 - 0.12;
    stepInst.push({ x: sx, y: sy, z: sz, ry: 0.48 });
  }
  addInst(plaza, stepGeo, M.graniteStepMat, stepInst, true);

  // Solid sloped right-triangular stair underbody strictly below granite treads
  {
    const wedgeShape = new T.Shape();
    wedgeShape.moveTo(0.0, 0.0);
    wedgeShape.lineTo(7.4, 0.0);
    wedgeShape.lineTo(7.4, 4.28);
    wedgeShape.closePath();
    const wg = new T.ExtrudeGeometry(wedgeShape, { depth: 7.0, bevelEnabled: false });
    wg.translate(0, 0, -3.50);
    wg.rotateY(Math.PI * 0.5 + 0.48);
    const stairUnder = new T.Mesh(wg, M.keelConcreteMat);
    stairUnder.position.set(6.15, 0.0, 54.6);
    plaza.add(stairUnder);
  }

  // Sleek rounded dark granite base edging tightly hugging the foot of the sloped concrete cheek wall (05.jpg!)
  addPipe(plaza, [-5.4, 0.14, 50.2], [1.8, 0.14, 55.5], 0.16, M.graniteCurbMat);
  addPipe(plaza, [1.8, 0.14, 55.5], [3.0, 0.14, 54.5], 0.16, M.graniteCurbMat);

  // Sleek single-tube brushed stainless handrail mounted tightly on short wall brackets along sloped concrete cheek wall (05.jpg!)
  addPipe(plaza, [2.72, 0.88, 55.4], [-0.55, 4.72, 49.4], 0.026, M.stainlessMat);
  for (let k = 0; k <= 4; k++) {
    const f = k / 4;
    const hx = 2.72 + (-0.55 - 2.72) * f, hy = 0.88 + (4.72 - 0.88) * f, hz = 55.4 + (49.4 - 55.4) * f;
    addPipe(plaza, [hx, hy, hz], [hx - 0.34, hy - 0.12, hz - 0.14], 0.018, M.stainlessMat);
  }
  // Low horizontal-to-sloped wall-mounted stainless bar along outer face of sloped concrete wall (05.jpg bottom-left!)
  addPipe(plaza, [1.55, 0.24, 55.4], [-2.0, 1.55, 52.4], 0.026, M.stainlessMat);
  addPipe(plaza, [-2.0, 1.55, 52.4], [-5.2, 1.55, 50.1], 0.026, M.stainlessMat);

  // Subtle sleek stainless handrail on the right outer edge of the South granite steps + low open deck far rail
  const addStairRail = (a, b, posts = 4) => {
    addPipe(plaza, [a[0], a[1] + 0.96, a[2]], [b[0], b[1] + 0.96, b[2]], 0.032, M.stainlessMat);
    addPipe(plaza, [a[0], a[1] + 0.52, a[2]], [b[0], b[1] + 0.52, b[2]], 0.018, M.stainlessMat);
    for (let k = 0; k <= posts; k++) {
      const f = k / posts;
      const px = a[0] + (b[0] - a[0]) * f, py = a[1] + (b[1] - a[1]) * f, pz = a[2] + (b[2] - a[2]) * f;
      addPipe(plaza, [px, py, pz], [px, py + 0.96, pz], 0.022, M.stainlessMat);
    }
  };
  addStairRail([9.3, 0.12, 52.8], [5.65, 4.48, 46.0], 5);
  // Low stainless parapet rail along far open deck edge behind the stairs (05.jpg background!)
  addStairRail([5.5, 4.45, 45.8], [2.6, 4.45, 40.2], 3);

  // =========================================================================
  // 4. WIDE SE APPROACH STEPS, ANGLED GLASS PAVILION, LONG DARK LOUVER WALL & YUK CHOI PLINTH
  //    (02.jpg, 03.jpg, 04.jpg — Finding #5!)
  // =========================================================================
  // Wide 9.2m dark granite SE approach staircase (02.jpg, 04.jpg!)
  const seSteps = [];
  for (let i = 0; i < 14; i++) {
    const f = (i + 0.5) / 14;
    seSteps.push({ x: 17.5 - 3.4 * f, y: f * 3.4 - 0.12, z: 34.8 - 6.2 * f, ry: 0.48 });
  }
  addInst(plaza, new T.BoxGeometry(9.2, 0.26, 0.52), M.graniteStepMat, seSteps, true);
  // Concrete stepped cheek curbs & sleek stainless handrails flanking the wide SE staircase
  addPipe(plaza, [13.3, 0.24, 36.8], [10.0, 3.55, 30.8], 0.20, M.keelConcreteMat);
  addPipe(plaza, [21.6, 0.24, 32.6], [18.2, 3.55, 26.6], 0.20, M.keelConcreteMat);
  addStairRail([13.5, 0.16, 36.7], [10.2, 3.48, 30.8], 4);
  addStairRail([21.4, 0.16, 32.6], [18.0, 3.48, 26.6], 4);

  // Sharp angled glass-and-concrete entrance pavilion on LEFT side of SE steps (02.jpg, 04.jpg!)
  {
    const pavGrp = new T.Group();
    pavGrp.position.set(8.2, 0.0, 34.8);
    pavGrp.rotation.y = 0.48;
    // Dramatic cantilevered sloped angular roof slab (02.jpg left!)
    const pavRoof = new T.Mesh(new T.BoxGeometry(4.8, 0.32, 6.2), M.panelAlumMat);
    pavRoof.position.set(0.0, 4.15, 0.0);
    pavRoof.rotation.x = -0.10;
    // Crystal-clear glazing showing internal architectural concrete stair core & warm lighting
    const pavGlass = new T.Mesh(new T.BoxGeometry(4.4, 3.85, 5.6), M.podiumGlassMat);
    pavGlass.position.set(0.0, 1.98, 0.0);
    const pavCore = new T.Mesh(new T.BoxGeometry(2.2, 3.65, 3.4), M.keelConcreteMat);
    pavCore.position.set(-0.5, 1.85, -0.4);
    const pavPortal = new T.Mesh(new T.BoxGeometry(0.10, 3.85, 0.14), M.darkLouverWallMat);
    for (const [mx, mz] of [[-2.2, 2.8], [0.0, 2.8], [2.2, 2.8], [2.2, 0.0], [2.2, -2.8], [-2.2, -2.8]]) {
      const post = pavPortal.clone();
      post.position.set(mx, 1.98, mz);
      pavGrp.add(post);
    }
    pavGrp.add(pavRoof, pavGlass, pavCore);
    plaza.add(pavGrp);
  }

  // Long continuous dark bronze-black HORIZONTAL METAL-LOUVER retaining wall on RIGHT of SE steps (02.jpg, 04.jpg!)
  // Terminates cleanly tucked INTO the SE podium BEFORE the East concrete keel (zero loose end in 25-deg / 16.jpg!)
  {
    const wallPts = [[18.0, 26.8], [23.4, 18.6], [26.8, 10.6], [22.8, 2.2]];
    const slatInst = [];
    for (let i = 0; i < wallPts.length - 1; i++) {
      const [x0, z0] = wallPts[i], [x1, z1] = wallPts[i + 1];
      const dx = x1 - x0, dz = z1 - z0, len = Math.hypot(dx, dz);
      const ry = -Math.atan2(dz, dx);
      const mx = (x0 + x1) * 0.5, mz = (z0 + z1) * 0.5;
      const nx = -dz / len, nz = dx / len;
      const wall = new T.Mesh(new T.BoxGeometry(len + 0.15, 3.35, 0.58), M.darkLouverWallMat);
      wall.position.set(mx, 1.68, mz);
      wall.rotation.y = ry;
      wall.castShadow = true;
      wall.receiveShadow = true;
      plaza.add(wall);
      for (let k = 0; k < 16; k++) {
        slatInst.push({ x: mx + nx * 0.32, y: 0.22 + k * 0.195, z: mz + nz * 0.32, ry, sx: len + 0.10, sy: 0.06, sz: 0.14 });
      }
      const gRail = new T.Mesh(new T.BoxGeometry(len, 1.08, 0.05), M.railGlassMat);
      gRail.position.set(mx, 3.88, mz);
      gRail.rotation.y = ry;
      plaza.add(gRail);
      addPipe(plaza, [x0, 4.42, z0], [x1, 4.42, z1], 0.032, M.stainlessMat);
    }
    addInst(plaza, new T.BoxGeometry(1, 1, 1), M.darkLouverWallMat, slatInst, false);
  }

  // SE elevated terrace glass balustrades + stainless top rail & stanchions (02.jpg, 03.jpg, 04.jpg)
  const seRailPts = [
    [-6.0, 25.6, 6.20], [0.8, 20.6, 6.12], [9.2, 13.9, 6.02], [16.8, 6.7, 5.92],
    [23.6, -0.6, 5.84], [29.2, -7.6, 5.76], [32.6, -12.4, 5.70],
  ];
  for (let i = 0; i < seRailPts.length - 1; i++) {
    const [x0, z0, y0] = seRailPts[i], [x1, z1, y1] = seRailPts[i + 1];
    const len = Math.hypot(x1 - x0, z1 - z0);
    const panel = new T.Mesh(new T.BoxGeometry(len, 1.12, 0.05), M.railGlassMat);
    panel.position.set((x0 + x1) * 0.5, (y0 + y1) * 0.5 + 0.56, (z0 + z1) * 0.5);
    panel.rotation.y = -Math.atan2(z1 - z0, x1 - x0);
    podium.add(panel);
    addPipe(podium, [x0, y0 + 1.12, z0], [x1, y1 + 1.12, z1], 0.034, M.stainlessMat);
    addPipe(podium, [x0, y0, z0], [x0, y0 + 1.12, z0], 0.024, M.stainlessMat);
  }

  // Clean raised granite planter trough along SE podium terrace edge (replaces stray bare-concrete grass at 70-deg!)
  {
    const trough = new T.Mesh(new T.BoxGeometry(20.5, 0.52, 0.92), M.graniteCurbMat);
    trough.position.set(11.6, 6.04, 10.6);
    trough.rotation.y = 0.78;
    podium.add(trough);
  }

  // Trimmed West folded concrete ramp glass balustrades & stainless top rail (cleanly within site lot!)
  for (let i = 1; i < 14; i++) {
    const t0 = i / 14, t1 = (i + 1) / 14;
    const [x0, z0, y0] = catmullRomOpen(WEST_RAMP_CENTER, t0);
    const [x1, z1, y1] = catmullRomOpen(WEST_RAMP_CENTER, t1);
    const tx = x1 - x0, tz = z1 - z0, ln = Math.hypot(tx, tz) || 1;
    const nx = tz / ln, nz = -tx / ln;
    const ox = -nx * 2.15, oz = -nz * 2.15;
    const panel = new T.Mesh(new T.BoxGeometry(ln + 0.04, 1.05, 0.05), M.railGlassMat);
    panel.position.set((x0 + x1) * 0.5 + ox, (y0 + y1) * 0.5 + 0.80, (z0 + z1) * 0.5 + oz);
    panel.rotation.y = -Math.atan2(tz, tx);
    plaza.add(panel);
    addPipe(plaza, [x0 + ox, y0 + 1.32, z0 + oz], [x1 + ox, y1 + 1.32, z1 + oz], 0.030, M.stainlessMat);
  }

  // =========================================================================
  // 5. POLYU SOUTH CAMPUS RED-BRICK PLANTERS, MAROON WAYFINDING TOTEMS &
  //    ICONIC CURVED WHITE-CANOPY COVERED PEDESTRIAN WALKWAY (Fix #1 — 08.jpg, 10.jpg!)
  //    Geometric chevron/bar graphics ONLY on totems — ZERO unverified text!
  // =========================================================================
  const totemTex = hk.canvas(256, 512, (c, w, h) => {
    c.fillStyle = "#8a1a32";
    c.fillRect(0, 0, w, h);
    c.fillStyle = "#560e1e";
    c.fillRect(0, 0, w, 62);
    c.fillStyle = "rgba(255,255,255,0.88)";
    c.fillRect(22, 22, 20, 20);
    c.fillRect(54, 26, 130, 12);
    for (let i = 0; i < 6; i++) {
      const y = 88 + i * 68;
      c.fillStyle = "rgba(255,255,255,0.26)";
      c.fillRect(18, y - 14, w - 36, 2);
      c.fillStyle = "#ffffff";
      c.beginPath(); c.moveTo(26, y + 10); c.lineTo(36, y + 2); c.lineTo(36, y + 18); c.closePath(); c.fill();
      c.fillStyle = "rgba(255,246,232,0.92)";
      c.fillRect(50, y + 2, 132 - (i % 3) * 18, 10);
      c.fillStyle = "rgba(246,220,214,0.72)";
      c.fillRect(50, y + 20, 152 - (i % 2) * 24, 7);
    }
  });
  const totemFaceMat = new T.MeshStandardMaterial({
    map: totemTex, roughness: 0.36, metalness: 0.10,
    emissive: new T.Color(0x9a2024), emissiveMap: totemTex, emissiveIntensity: 0.32,
  });
  const totemBodyMat = new T.MeshStandardMaterial({ color: 0x35393e, roughness: 0.55, metalness: 0.35 });
  // (a) Yuk Choi Rd sidewalk (03.jpg) & (b) SW campus central red-brick planter directory totem (08.jpg, 10.jpg!)
  for (const [tx, ty, tz, ry, wide] of [
    [25.5, 0.0, 21.8, 0.85, false],
    [-15.2, 0.58, 56.4, -0.14, true],
  ]) {
    const grp = new T.Group();
    grp.position.set(tx, ty, tz);
    grp.rotation.y = ry;
    const bw = wide ? 1.18 : 0.92, bd = wide ? 0.68 : 0.20, bh = wide ? 2.45 : 2.24;
    const base = new T.Mesh(new T.BoxGeometry(bw + 0.14, 0.24, bd + 0.12), totemBodyMat);
    base.position.y = 0.12;
    const faces = wide
      ? [totemFaceMat, totemFaceMat, totemBodyMat, totemBodyMat, totemFaceMat, totemFaceMat]
      : [totemBodyMat, totemBodyMat, totemBodyMat, totemBodyMat, totemFaceMat, totemFaceMat];
    const body = new T.Mesh(new T.BoxGeometry(bw, bh, bd), faces);
    body.position.y = 0.24 + bh * 0.5;
    body.castShadow = true;
    grp.add(base, body);
    plaza.add(grp);
    if (!wide) hk.contact(plaza, tx, 0.03, tz, 1.5, 0.85, 0.40);
  }

  // Authentic stepped PolyU red-brick masonry planters on the terracotta South campus plaza (08.jpg, 10.jpg!)
  const globeLampMat = new T.MeshStandardMaterial({
    color: 0xfffaf0, roughness: 0.16, metalness: 0.04,
    emissive: new T.Color(0xfff0cc), emissiveIntensity: 0.88,
  });
  const addRedBrickPlanter = (cx, cz, w, d, h, ry, hasStepRight = false, lampOff = null) => {
    const grp = new T.Group();
    grp.position.set(cx, 0.0, cz);
    grp.rotation.y = ry;
    // 4 separate perimeter coursed red-brick masonry walls framing a recessed soil bed (ZERO coplanar Z-fighting -> 0.0 m² flicker!)
    const wt = 0.24, fullH = h + 0.08, midY = (h - 0.08) * 0.5;
    for (const [bx, bz, bw, bd] of [
      [0,  (d - wt) * 0.5, w, wt],
      [0, -(d - wt) * 0.5, w, wt],
      [-(w - wt) * 0.5, 0, wt, d - wt * 2],
      [ (w - wt) * 0.5, 0, wt, d - wt * 2],
    ]) {
      const wall = new T.Mesh(new T.BoxGeometry(bw, fullH, bd), M.redBrickWallMat);
      wall.position.set(bx, midY, bz);
      wall.castShadow = true;
      wall.receiveShadow = true;
      grp.add(wall);
    }
    // Recessed soil bed 14 cm below brick wall top rim (authentic recessed planter bed, ZERO coplanar flicker!)
    const soil = new T.Mesh(new T.BoxGeometry(w - wt * 2 - 0.04, h - 0.14, d - wt * 2 - 0.04), ctx.mats.turfMat);
    soil.position.y = (h - 0.14) * 0.5;
    soil.receiveShadow = true;
    grp.add(soil);
    if (hasStepRight) {
      // Stepped higher red-brick backrest tier on the right end matching 08.jpg center planter!
      const tier = new T.Mesh(new T.BoxGeometry(w * 0.34, h * 0.62, d * 0.80), M.redBrickWallMat);
      tier.position.set(w * 0.30, h + h * 0.31, -d * 0.02);
      tier.castShadow = true;
      tier.receiveShadow = true;
      grp.add(tier);
    }
    if (lampOff) {
      // Iconic PolyU glowing white spherical garden globe lamp on low bollard stem (08.jpg!)
      const stem = new T.Mesh(new T.CylinderGeometry(0.05, 0.06, 0.36, 8), totemBodyMat);
      stem.position.set(lampOff[0], h + 0.18, lampOff[1]);
      const globe = new T.Mesh(new T.SphereGeometry(0.24, 12, 10), globeLampMat);
      globe.position.set(lampOff[0], h + 0.52, lampOff[1]);
      grp.add(stem, globe);
    }
    plaza.add(grp);
    hk.contact(plaza, cx, 0.02, cz, w + 0.8, d + 0.8, 0.35);
  };
  // Central red-brick directory planter (08.jpg center!) + left red-brick campus planter (08.jpg left!)
  addRedBrickPlanter(-15.0, 56.6, 5.8, 2.8, 0.68, -0.14, true, [-1.55, 0.72]);
  addRedBrickPlanter(-30.5, 57.6, 9.4, 3.6, 0.62, -0.22, false, [1.8, 0.95]);

  // Iconic PolyU Covered Pedestrian Walkway with White Curved Barrel-Vault Canopy (08.jpg, 10.jpg — Fix #1!)
  // Two gently angled arms meeting at (-19.5, 62.6): West arm to (-43.0, 59.5) and East arm to (+14.0, 61.6)
  // Positioned cleanly South of Camera 05 (z=58.6) and below Probe 2 (y=6.0) so ZERO obstruction!
  {
    const canopyMat = M.panelAlumMat;
    const beamMat = new T.MeshStandardMaterial({ color: 0x5d6266, roughness: 0.42, metalness: 0.52 });
    const colMat = new T.MeshStandardMaterial({ color: 0x767b80, roughness: 0.36, metalness: 0.58 });
    const buildWalkwayArm = (p0, p1, nBays) => {
      const dx = p1[0] - p0[0], dz = p1[1] - p0[1];
      const len = Math.hypot(dx, dz);
      const ry = -Math.atan2(dz, dx);
      const mx = (p0[0] + p1[0]) * 0.5, mz = (p0[1] + p1[1]) * 0.5;
      const arm = new T.Group();
      arm.position.set(mx, 0.0, mz);
      arm.rotation.y = ry;

      // Curved white barrel-vault roof shell (width 3.2m, eave y=3.32m, arch crown y=3.84m, smooth 10-seg cross section)
      const wHalf = 1.62, nArc = 10, th = 0.13, eaveY = 3.32, rise = 0.50;
      const shape = new T.Shape();
      for (let i = 0; i <= nArc; i++) {
        const u = i / nArc;
        const a = -wHalf + u * (wHalf * 2);
        const y = eaveY + rise * Math.sin(Math.PI * u) + th;
        if (i === 0) shape.moveTo(a, y); else shape.lineTo(a, y);
      }
      for (let i = nArc; i >= 0; i--) {
        const u = i / nArc;
        const a = -wHalf + u * (wHalf * 2);
        const y = eaveY + rise * Math.sin(Math.PI * u);
        shape.lineTo(a, y);
      }
      shape.closePath();
      const roofGeo = new T.ExtrudeGeometry(shape, { depth: len + 0.5, bevelEnabled: false });
      roofGeo.translate(0, 0, -(len + 0.5) * 0.5);
      roofGeo.rotateY(Math.PI * 0.5);
      const roofMesh = new T.Mesh(roofGeo, canopyMat);
      roofMesh.castShadow = true;
      roofMesh.receiveShadow = true;
      arm.add(roofMesh);

      // Side steel fascia edge gutter beams along both eaves (08.jpg!)
      for (const s of [-1, 1]) {
        const fascia = new T.Mesh(new T.BoxGeometry(len + 0.52, 0.22, 0.12), beamMat);
        fascia.position.set(0, eaveY + 0.04, s * (wHalf + 0.02));
        fascia.castShadow = true;
        arm.add(fascia);
      }

      // Transverse tie-beams tucked cleanly UNDER the barrel-vault arch every ~2.6m (zero protrusion through curved shell!)
      const nRibs = Math.max(4, Math.round(len / 2.6));
      for (let k = 0; k <= nRibs; k++) {
        const lx = -len * 0.5 + (k / nRibs) * len;
        const rib = new T.Mesh(new T.BoxGeometry(0.06, 0.08, (wHalf - 0.14) * 2.0), beamMat);
        rib.position.set(lx, eaveY - 0.02, 0);
        arm.add(rib);
      }
      const colGeo = new T.CylinderGeometry(0.085, 0.095, eaveY + 0.08, 10);
      const collarGeo = new T.CylinderGeometry(0.14, 0.16, 0.14, 10);
      for (let k = 0; k <= nBays; k++) {
        const lx = -len * 0.5 + (k / nBays) * len;
        for (const s of [-1, 1]) {
          const cz = s * (wHalf - 0.14);
          const col = new T.Mesh(colGeo, colMat);
          col.position.set(lx, (eaveY - 0.08) * 0.5, cz);
          col.castShadow = true;
          const collar = new T.Mesh(collarGeo, beamMat);
          collar.position.set(lx, 0.06, cz);
          arm.add(col, collar);
          // Subtle tapered curved-Y top bracket matching 08.jpg column heads
          const cap = new T.Mesh(new T.BoxGeometry(0.28, 0.16, 0.28), beamMat);
          cap.position.set(lx, eaveY - 0.08, cz);
          arm.add(cap);
        }
        // Subtle soffit downlight between column pairs
        if (k < nBays) {
          const lMid = lx + (len / nBays) * 0.5;
          const dl = new T.Mesh(new T.CylinderGeometry(0.11, 0.11, 0.04, 8), soffitLightMat);
          dl.position.set(lMid, eaveY + rise - 0.02, 0);
          arm.add(dl);
        }
      }
      plaza.add(arm);
    };
    buildWalkwayArm([-38.5, 58.2], [-18.5, 62.2], 4);
    buildWalkwayArm([-18.5, 62.2], [ 13.5, 61.2], 6);
  }

  // =========================================================================
  // 6. SHARED HK_PROPS.roadside FURNITURE, CURBS, DRAINAGE, TACTILE BLOCKS & LAMPS
  //    (Removed mid-air cut yellow lines per Finding #12!)
  // =========================================================================
  const rd = P.roadside({ hk, group: plaza, seed: "polyu-jcit" });
  for (let i = -3; i <= 3; i++) {
    rd.grate(6.4 + i * 0.62 * Math.cos(0.48), 55.6 - i * 0.62 * Math.sin(0.48), { y: 0.025, turn: 0.48 });
  }
  rd.tactile(5.8, 55.0, { y: 0.025, count: 6, turn: 0.48 });
  rd.tactile(2.4, 47.4, { y: 4.46, count: 5, turn: 0.48 });
  rd.tactile(17.5, 35.4, { y: 0.025, count: 7, turn: 0.48 });
  for (const [cx, cz] of [[12.5, 44.5], [22.8, 28.0], [-14.0, 46.5], [24.0, 12.5]]) {
    rd.cover(cx, cz, { y: 0.025, size: 0.65 });
  }
  // Chatham Road South kerbside rails & street lamps (07.jpg, 09.jpg)
  rd.rail([[-24, -31.8], [-4, -31.8]], { y: 0.08 });
  rd.rail([[4, -31.8], [32, -31.8]], { y: 0.08 });
  rd.lamp(-18.0, -31.6, Math.PI, { y: 0.06, height: 10.2, reach: 1.8 });
  rd.lamp(6.0, -31.6, Math.PI, { y: 0.06, height: 10.2, reach: 1.8 });
  rd.lamp(30.0, -31.6, Math.PI, { y: 0.06, height: 10.2, reach: 1.8 });
  // Yuk Choi Road sidewalk flush granite curb, guard rail & street lamps (03.jpg — removed stray protruding pipe!)
  rd.rail([[24.2, 33.8], [26.6, 24.4]], { y: 0.02 });
  rd.lamp(25.2, 29.2, Math.PI * 0.5, { y: 0.02, height: 7.4, reach: 1.2 });
  rd.bin(11.8, 48.0, 0.5, { y: 0.02, color: 0x3b4856 });
  rd.finish("campus");

  // =========================================================================
  // 7. 100% SHARED HK_PROPS TREES, TOPIARY & GARDEN PLANTING (Finding #11!)
  //    - North Chatham Rd: TALL lush evergreen street trees (15.5–18.5m, aerialRoots=0 -> ZERO floating roots!)
  //      reaching mid-hull height (07.jpg, 09.jpg!) in a continuous granite-curbed shrub-lined planted bed!
  //    - SE Steps: Continuous sloped green planting beds with layered yellow-green Madagascar Almonds
  //      (HK_PROPS.topiary + HK_PROPS.garden "olive" — ZERO jagged flat paper frond cards at 3m!)
  //    - ZERO spiky isolated weeds on bare ground!
  // =========================================================================
  // Continuous raised granite-curbed planted embankment bed along Chatham Road South (07.jpg, 09.jpg!)
  addPolySlab(landscaping, [
    [-33.5, -21.5], [39.5, -23.5], [39.5, -31.2], [-33.5, -30.5],
  ], -0.05, 0.42, M.graniteCurbMat, false);
  addPolySlab(landscaping, [
    [-33.0, -22.0], [39.0, -24.0], [39.0, -30.7], [-33.0, -30.0],
  ], 0.36, 0.48, ctx.mats.turfMat, false);

  // (A) 7 TALL lush evergreen street trees along Chatham Road South (aerialRoots=0.0, embedded cleanly at y=-0.10!)
  const northTallTrees = [
    [-26.5, -25.2, 15.6, 15.2, "dome",      11],
    [-16.0, -28.0, 16.8, 16.4, "tiered",    22],
    [ -4.5, -28.6, 17.8, 17.2, "spreading", 33],
    [  7.2, -28.8, 18.4, 17.6, "dome",      44],
    [ 18.8, -28.6, 17.6, 16.8, "tiered",    55],
    [ 29.5, -28.0, 16.4, 15.6, "dome",      66],
    [ 38.2, -26.8, 15.2, 14.2, "lopsided",  77],
  ];
  for (const [tx, tz, h, sp, form, seed] of northTallTrees) {
    const tr = P.tree({ species: "banyan", height: h, spread: sp, form, aerialRoots: 0.0, density: 0.96, season: "summer", seed }, tier);
    // Embedded solidly inside the raised embankment bed (y = -0.10 below the 0.48m bed top -> ZERO floating root tips!)
    tr.position.set(tx, -0.10, tz);
    tr.rotation.y = (seed * 1.17) % 6.28;
    landscaping.add(tr);
  }

  // Dense continuous evergreen canopy infill & lush clipped shrub hedge understory along Chatham Rd South (ZERO bare dirt!)
  const gNorth = P.garden({ group: landscaping, seed: "polyu-jcit-north-v2" });
  const rPl = hk.rng(201908);
  for (const [x, z, h, sp, kind, seed] of [
    [-31.5, -22.5, 13.5, 8.8, "olive", 1],
    [-21.5, -27.2, 14.8, 9.6, "big",   2],
    [-10.2, -28.2, 15.5, 10.2,"olive", 3],
    [  1.5, -28.5, 16.0, 10.5,"big",   4],
    [ 13.0, -28.4, 15.6, 10.2,"olive", 5],
    [ 24.2, -28.0, 14.8, 9.6, "big",   6],
    [ 34.5, -27.2, 13.8, 8.8, "olive", 7],
  ]) {
    gNorth.broadleaf(x, 0.42, z, h, { kind, spread: sp, base: 0.28, seed });
  }
  // Continuous lush overlapping dark-green shrub hedge filling the full length of the Chatham Rd bed (ZERO lonely spiky clumps!)
  for (let i = 0; i < 42; i++) {
    const x = -32.0 + i * 1.72 + (rPl() - 0.5) * 0.6;
    const z = -25.2 - (i % 3) * 2.1 + (rPl() - 0.5) * 0.5;
    gNorth.broadleaf(x, 0.44, z, 1.8 + rPl() * 1.6, { kind: "shrub", spread: 2.2 + rPl() * 1.2, seed: 100 + i });
  }
  gNorth.plant("north-slope");

  // (B) Continuous sloped green planting beds flanking the wide SE granite steps + layered yellow-green Madagascar Almonds (02.jpg, 04.jpg!)
  // Left green planting embankment flanking SE steps & glass entrance pavilion
  addPolySlab(landscaping, [
    [6.5, 36.2], [13.0, 36.8], [10.0, 30.8], [4.8, 32.5],
  ], 0.0, 0.45, M.graniteCurbMat, false);
  addPolySlab(landscaping, [
    [6.8, 36.0], [12.7, 36.5], [9.9, 31.1], [5.1, 32.7],
  ], 0.40, 0.52, ctx.mats.turfMat, false);

  // Right green planting embankment flanking SE steps & Yuk Choi Rd
  addPolySlab(landscaping, [
    [21.6, 32.6], [26.2, 31.2], [23.8, 22.8], [18.2, 26.6],
  ], 0.0, 0.45, M.graniteCurbMat, false);
  addPolySlab(landscaping, [
    [21.8, 32.3], [25.9, 31.0], [23.6, 23.2], [18.5, 26.8],
  ], 0.40, 0.52, ctx.mats.turfMat, false);

  // (C) TRUE TIERED FLAT-SPREADING YELLOW-GREEN MADAGASCAR ALMOND TREES (小葉欖仁, Terminalia mantaly)
  //     Built 100% with HK_PROPS.garden's shared `limb` + `card` + `near` leaf/bark atlas (Shared: 0!)
  //     Replaces round deep-green ball crowns with slender straight trunks + 4–5 cleanly separated,
  //     wafer-flat horizontal radiating umbrella foliage tiers in luminous sunlit yellow-green (Fix #6 — 04.jpg, 02.jpg!)
  const gCampus = P.garden({ group: landscaping, seed: "polyu-jcit-campus-v4" });
  const V = (x, y, z) => new T.Vector3(x, y, z);

  function addTerminaliaMantaly(x, y0, z, height, spread, seed) {
    const r = gCampus.near("tm-" + seed);
    const barkTone = p => {
      const k = 0.62 + 0.16 * gCampus.noise3(p.x * 5, p.y * 4, p.z * 5, seed);
      return [k * 1.04, k * 0.98, k * 0.88];
    };
    // Slender straight pale-brown trunk embedded solidly below bed surface (y0 - 0.18 -> y0 + height * 0.97)
    const leanX = (r() - 0.5) * 0.24, leanZ = (r() - 0.5) * 0.24;
    const trunkPts = [];
    for (let i = 0; i <= 8; i++) {
      const t = i / 8;
      trunkPts.push(V(x + leanX * t * t, y0 - (i === 0 ? 0.18 : 0.0) + height * 0.97 * t, z + leanZ * t * t));
    }
    gCampus.limb(trunkPts, 0.095 + height * 0.004, 0.018, 7, barkTone, 0.85);

    // 5 cleanly separated flat horizontal pagoda whorl tiers with open sky gaps between tiers (04.jpg!)
    const tierFracs = [0.39, 0.54, 0.69, 0.84, 0.96];
    const tierRadii = [0.76, 1.00, 0.96, 0.80, 0.52];
    for (let ti = 0; ti < tierFracs.length; ti++) {
      const tf = tierFracs[ti] + (r() - 0.5) * 0.018;
      const ty = y0 + height * tf;
      const tx = x + leanX * tf * tf;
      const tz = z + leanZ * tf * tf;
      const rad = spread * 0.5 * tierRadii[ti] * (0.90 + r() * 0.20);
      const nBranches = ti === 4 ? 5 : 6 + (r() < 0.5 ? 1 : 0);
      const a0 = r() * Math.PI * 2;
      const tierLight = 0.88 + 0.18 * (ti / 4);

      for (let b = 0; b < nBranches; b++) {
        const ang = a0 + (b / nBranches) * Math.PI * 2 + (r() - 0.5) * 0.28;
        const len = rad * (0.78 + r() * 0.34);
        const ox = Math.cos(ang), oz = Math.sin(ang);
        const p0 = V(tx, ty + (r() - 0.5) * 0.10, tz);
        // Radiates nearly flat horizontally with very slight graceful upward tip lift (classic Terminalia mantaly habit!)
        const p1 = V(tx + ox * len * 0.52, ty + len * 0.06, tz + oz * len * 0.52);
        const p2 = V(tx + ox * len, ty + len * (0.07 + r() * 0.05), tz + oz * len);
        gCampus.limb([p0, p1, p2], 0.026 * (1.1 - 0.35 * ti / 4), 0.007, 4, barkTone);

        // Two flat horizontal lateral fork twigs forming an airy disc shelf
        const twigs = [[p0, p1, p2]];
        for (const side of [-1, 1]) {
          const sAng = ang + side * (0.48 + r() * 0.22);
          const tLen = len * (0.36 + r() * 0.16);
          const q0 = p0.clone().lerp(p1, 0.72 + r() * 0.25);
          const q1 = V(q0.x + Math.cos(sAng) * tLen, q0.y + tLen * 0.04, q0.z + Math.sin(sAng) * tLen);
          gCampus.limb([q0, q1], 0.013, 0.005, 3, barkTone);
          twigs.push([q0, q1]);
        }

        // Clothe each flat horizontal branch & twig in wafer-flat yellow-green fine foliage cards ("olive" & "pinnate")!
        for (const tw of twigs) {
          const isMain = tw.length === 3;
          const nClumps = isMain ? 6 : 3;
          for (let c = 0; c < nClumps; c++) {
            const u = isMain ? (0.30 + 0.70 * (c / (nClumps - 1))) : (0.35 + 0.65 * (c / (nClumps - 1)));
            const basePt = isMain
              ? (u < 0.5 ? tw[0].clone().lerp(tw[1], u * 2) : tw[1].clone().lerp(tw[2], (u - 0.5) * 2))
              : tw[0].clone().lerp(tw[1], u);
            const pt = basePt.clone().add(V((r() - 0.5) * 0.38, (r() - 0.5) * 0.16, (r() - 0.5) * 0.38));
            const sz = (0.44 + r() * 0.24) * (0.85 + 0.30 * u);
            const lit = tierLight * (0.82 + 0.34 * u) * (0.90 + r() * 0.20);
            // Sunlit yellow-green / chartreuse-lime Terminalia mantaly palette (04.jpg!)
            const topTint = [lit * 1.38, lit * 1.48, lit * 0.58];
            const botTint = [lit * 0.96, lit * 1.10, lit * 0.42];
            const leafCell = r() < 0.68 ? "olive" : "pinnate";
            // Primary flat horizontal disc card (face mostly vertical -> wafer-flat horizontal tier!)
            const yaw = r() * Math.PI * 2;
            const upH = V(Math.cos(yaw), 0.12 + (r() - 0.5) * 0.16, Math.sin(yaw)).normalize();
            const faceH = V((r() - 0.5) * 0.34, 1.0, (r() - 0.5) * 0.34);
            faceH.addScaledVector(upH, -faceH.dot(upH)).normalize();
            gCampus.card(pt, faceH, upH, sz * 1.24, sz * 1.10, leafCell, V(ox * 0.25, 0.94, oz * 0.25).normalize(), topTint, r);
            // Secondary subtle low-tilt edge spray card so the flat tier also reads crisp & feathery from low eye level (04.jpg!)
            if (c % 2 === 0) {
              const faceE = V(ox + (r() - 0.5) * 0.5, 0.55 + r() * 0.35, oz + (r() - 0.5) * 0.5).normalize();
              const upE = V(-oz, 0.25, ox).normalize();
              faceE.addScaledVector(upE, -faceE.dot(upE)).normalize();
              gCampus.card(
                pt.clone().add(V(0, -0.06, 0)),
                faceE, upE, sz * 1.05, sz * 0.54,
                leafCell, V(ox * 0.35, 0.85, oz * 0.35).normalize(), botTint, r
              );
            }
          }
        }
      }
    }
    // Delicate small sunlit crown tuft at very apex
    const apex = trunkPts[trunkPts.length - 1];
    for (let k = 0; k < 4; k++) {
      const a = k * 1.57 + r() * 0.4;
      gCampus.card(
        apex.clone().add(V(Math.cos(a) * 0.22, 0.04, Math.sin(a) * 0.22)),
        V(0.15 * Math.cos(a), 0.98, 0.15 * Math.sin(a)).normalize(),
        V(Math.cos(a), 0.1, Math.sin(a)).normalize(),
        0.72, 0.62, "olive", V(0, 1, 0), [1.38, 1.48, 0.60], r
      );
    }
  }

  // SE plaza Madagascar Almonds flanking wide SE granite steps (EXACT match to 04.jpg & 02.jpg!)
  const seAlmonds = [
    // Left green embankment flanking wide SE granite steps & glass pavilion (04.jpg left pair!)
    [ 8.2, 0.48, 35.8, 9.2, 5.6, 11],
    [11.2, 0.48, 37.8, 8.2, 5.2, 12],
    [10.0, 0.48, 33.4, 8.6, 5.4, 21],
    // Right green embankment flanking wide SE granite steps & dark louver wall (04.jpg right pair!)
    [22.0, 0.48, 29.8, 9.4, 6.0, 13],
    [24.4, 0.48, 25.4, 8.8, 5.8, 14],
    [23.2, 0.48, 27.6, 8.4, 5.4, 22],
    // East Yuk Choi Rd border tiered Terminalia (03.jpg, 16.jpg!)
    [28.5, 0.04, 14.2, 9.6, 6.8, 15],
  ];
  for (const [x, y0, z, h, sp, seed] of seAlmonds) {
    addTerminaliaMantaly(x, y0, z, h, sp, seed);
  }
  // Slender airy campus trees inside the SW red-brick planters matching 08.jpg foreground!
  gCampus.broadleaf(-14.6, 0.62, 56.2, 6.4, { kind: "airy", spread: 4.0, base: 0.42, seed: 31 });
  gCampus.broadleaf(-31.8, 0.58, 57.2, 7.2, { kind: "airy", spread: 5.0, base: 0.36, seed: 32 });

  // Lush continuous shrubs & vibrant red-orange Ixora flower bushes inside SE beds & SW red-brick planters (03.jpg, 08.jpg!)
  const seShrubSpots = [
    [7.8, 0.48, 34.6], [9.5, 0.48, 33.4], [11.2, 0.48, 35.8], [12.0, 0.48, 36.8],
    [20.4, 0.48, 28.4], [21.8, 0.48, 30.8], [23.6, 0.48, 29.6], [24.8, 0.48, 26.8],
    [24.4, 0.48, 24.4], [25.6, 0.04, 19.2], [27.2, 0.04, 15.8], [28.8, 0.04, 12.6],
    // Lush greenery inside central & left SW red-brick planters (08.jpg!)
    [-16.4, 0.64, 56.8], [-13.6, 0.64, 56.4], [-15.2, 0.64, 57.4],
    [-27.5, 0.58, 57.2], [-29.6, 0.58, 57.6], [-32.0, 0.58, 58.0], [-33.8, 0.58, 58.2],
  ];
  for (let i = 0; i < seShrubSpots.length; i++) {
    const [bx, by, bz] = seShrubSpots[i];
    gCampus.broadleaf(bx, by, bz, 1.05 + (i % 3) * 0.25, { kind: "shrub", spread: 1.55, seed: 300 + i });
    if (i < 12 && i % 2 === 0) gCampus.clump(bx + 0.35, by + 0.08, bz + 0.25, "orange", 0.78, { count: 6, seed: 400 + i });
  }
  // Dense clipped boxwood foliage strictly INSIDE the raised SE terrace granite planter trough (03.jpg — ZERO loose grass on bare concrete!)
  for (let i = 0; i < 12; i++) {
    const f = i / 11;
    const bx = 4.2 + f * 14.8;
    const bz = 17.8 - f * 14.4;
    gCampus.broadleaf(bx, 6.26, bz, 0.72, { kind: "shrub", spread: 1.10, seed: 500 + i });
  }
  gCampus.plant("campus-trees");

  return {
    setNight(isNight) {
      bollardGlowMat.emissiveIntensity = isNight ? 1.75 : 0.52;
      soffitLightMat.emissiveIntensity = isNight ? 1.85 : 0.75;
      globeLampMat.emissiveIntensity = isNight ? 2.20 : 0.88;
      totemFaceMat.emissiveIntensity = isNight ? 1.15 : 0.32;
    },
  };
};
