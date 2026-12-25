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
  for (const [lx, lz] of [[1.6, 46.5], [4.0, 45.2], [2.4, 49.0], [4.8, 47.8], [3.4, 51.0], [5.6, 49.8]]) {
    soffitLights.push({ x: lx, y: 7.63, z: lz });
  }
  addInst(podium, soffitLightGeo, soffitLightMat, soffitLights, false);

  // Tight solid ground core strictly beneath building & stairs
  addPolySlab(plaza, [
    [-31.0, -4.0], [-14.0, -19.5], [20.0, -18.0], [24.0, -4.0],
    [14.0, 12.0], [12.0, 34.0], [7.5, 50.5], [-7.5, 48.5], [-26.0, 26.0], [-33.0, 12.0],
  ], -0.10, 0.015, M.pavingMat, false);

  // Velvety alpha-feathered outer plaza apron melting cleanly into dark map (NO bright glowing cutout!)
  const outerApron = new T.Mesh(new T.PlaneGeometry(102, 92).rotateX(-Math.PI / 2), M.featheredPavingMat);
  outerApron.position.set(1.0, 0.02, 12.0);
  outerApron.name = "studio_only_road_extension";
  plaza.add(outerApron);

  // Yuk Choi Road SE carriageway asphalt strip (feathered smoothly into dark map, ZERO floating yellow lines!)
  const seRoad = new T.Mesh(new T.PlaneGeometry(24, 48).rotateX(-Math.PI / 2), M.featheredAsphaltMat);
  seRoad.position.set(27.5, -0.06, 22.0);
  seRoad.rotation.y = 0.28;
  seRoad.name = "studio_only_road_extension";
  plaza.add(seRoad);

  // Chatham Road South north embankment earth/moss plane + carriageway edge
  const embankPlane = new T.Mesh(new T.PlaneGeometry(92, 19).rotateX(-Math.PI / 2), M.featheredEmbankMat);
  embankPlane.position.set(4.0, 0.05, -27.2);
  embankPlane.name = "studio_only_road_extension";
  landscaping.add(embankPlane);

  const northRoad = new T.Mesh(new T.PlaneGeometry(86, 10).rotateX(-Math.PI / 2), M.featheredAsphaltMat);
  northRoad.position.set(4.0, -0.06, -34.0);
  northRoad.name = "studio_only_road_extension";
  plaza.add(northRoad);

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
  // Terminates cleanly into the SE podium BEFORE the East concrete keel (zero floating wall in 25-deg / 16.jpg!)
  {
    const wallPts = [[18.0, 26.8], [23.6, 18.6], [28.4, 9.6], [29.8, 3.6]];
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
  // 5. ACCURATELY PLACED MAROON POLYU WAYFINDING TOTEMS (03.jpg, 08.jpg, 10.jpg — Finding #14!)
  // REMOVED both misplaced totems blocking SE & South stairs!
  // Geometric chevron/bar graphics ONLY — ZERO unverified text!
  // =========================================================================
  const totemTex = hk.canvas(256, 512, (c, w, h) => {
    c.fillStyle = "#7e1830";
    c.fillRect(0, 0, w, h);
    c.fillStyle = "#520e1e";
    c.fillRect(0, 0, w, 62);
    c.fillStyle = "rgba(255,255,255,0.84)";
    c.fillRect(22, 22, 20, 20);
    c.fillRect(54, 26, 130, 12);
    for (let i = 0; i < 6; i++) {
      const y = 88 + i * 68;
      c.fillStyle = "rgba(255,255,255,0.22)";
      c.fillRect(18, y - 14, w - 36, 2);
      c.fillStyle = "#ffffff";
      c.beginPath(); c.moveTo(26, y + 10); c.lineTo(36, y + 2); c.lineTo(36, y + 18); c.closePath(); c.fill();
      c.fillStyle = "rgba(255,255,255,0.88)";
      c.fillRect(50, y + 2, 132 - (i % 3) * 18, 10);
      c.fillStyle = "rgba(242,220,226,0.68)";
      c.fillRect(50, y + 20, 152 - (i % 2) * 24, 7);
    }
  });
  const totemFaceMat = new T.MeshStandardMaterial({ map: totemTex, roughness: 0.40, metalness: 0.12 });
  const totemBodyMat = new T.MeshStandardMaterial({ color: 0x35393e, roughness: 0.55, metalness: 0.35 });
  // (a) Yuk Choi Rd sidewalk (03.jpg) & (b) SW campus red-brick planter bed (08.jpg, 10.jpg)
  for (const [tx, ty, tz, ry] of [[25.5, 0.0, 21.8, 0.85], [-16.2, 0.0, 50.8, -0.25]]) {
    const grp = new T.Group();
    grp.position.set(tx, ty, tz);
    grp.rotation.y = ry;
    const base = new T.Mesh(new T.BoxGeometry(1.02, 0.24, 0.32), totemBodyMat);
    base.position.y = 0.12;
    const body = new T.Mesh(new T.BoxGeometry(0.92, 2.24, 0.20), [totemBodyMat, totemBodyMat, totemBodyMat, totemBodyMat, totemFaceMat, totemFaceMat]);
    body.position.y = 1.36;
    body.castShadow = true;
    grp.add(base, body);
    plaza.add(grp);
    hk.contact(plaza, tx, 0.03, tz, 1.5, 0.85, 0.40);
  }
  // Authentic PolyU red-brick planter base around the SW campus totem (08.jpg, 10.jpg!)
  const brickMat = new T.MeshStandardMaterial({ color: 0x874538, roughness: 0.86, metalness: 0.02 });
  hk.weathered(brickMat, 0.5, 1.5);
  const swPlanter = new T.Mesh(new T.BoxGeometry(4.2, 0.55, 2.2), brickMat);
  swPlanter.position.set(-16.2, 0.275, 50.8);
  swPlanter.rotation.y = -0.25;
  plaza.add(swPlanter);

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
  // Yuk Choi Road sidewalk granite curb, guard rail & street lamps (03.jpg!)
  addPipe(plaza, [24.2, 0.10, 35.5], [32.5, 0.10, 6.5], 0.16, M.graniteCurbMat);
  rd.rail([[23.4, 34.5], [26.2, 24.5]], { y: 0.02 });
  rd.lamp(24.5, 29.5, Math.PI * 0.5, { y: 0.02, height: 7.4, reach: 1.2 });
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

  // Graceful airy horizontally-tiered yellow-green Madagascar Almond trees (小葉欖仁, 02.jpg, 04.jpg!)
  // Uses HK_PROPS.garden "airy" & "olive" fine sunlit foliage (NOT spherical topiary lollipops & NOT jagged frond cards!)
  const gCampus = P.garden({ group: landscaping, seed: "polyu-jcit-campus-v3" });
  const seAlmonds = [
    // Left green embankment flanking wide SE granite steps (02.jpg, 04.jpg!)
    [ 8.4, 0.48, 35.8, 8.6, 5.6, "airy",  11],
    [11.4, 0.48, 38.2, 7.8, 5.2, "olive", 12],
    [10.2, 0.48, 33.8, 8.2, 5.4, "airy",  21],
    // Right green embankment flanking wide SE granite steps (02.jpg, 04.jpg!)
    [22.2, 0.48, 29.8, 8.8, 6.0, "airy",  13],
    [24.4, 0.48, 25.4, 8.4, 5.6, "olive", 14],
    [23.2, 0.48, 27.6, 8.0, 5.4, "airy",  22],
    // East prow & Yuk Choi Rd wide airy campus tree (16.jpg, 03.jpg!)
    [28.5, 0.04, 14.2, 9.2, 7.8, "olive", 15],
    // SW campus edge trees (08.jpg, 10.jpg — clear of recessed d-cafe sightline in 06.jpg!)
    [-33.5, 0.04, 35.2, 8.4, 6.0, "airy",  16],
    [-22.8, 0.04, 46.8, 7.6, 5.6, "olive", 17],
  ];
  for (const [x, y0, z, h, sp, kind, seed] of seAlmonds) {
    // Tiered umbrella habit: slender tall airy crown + subtle lower olive tier matching real Terminalia mantaly (04.jpg!)
    gCampus.broadleaf(x, y0, z, h, { kind, spread: sp, base: 0.46, seed });
    gCampus.broadleaf(x, y0, z, h * 0.68, { kind: "airy", spread: sp * 0.88, base: 0.56, seed: seed + 100 });
  }

  // Lush continuous shrubs & vibrant red-orange Ixora flower bushes inside the SE beds & Yuk Choi Rd border (03.jpg!)
  const seShrubSpots = [
    [7.8, 0.48, 34.6], [9.5, 0.48, 33.4], [11.2, 0.48, 35.8], [12.0, 0.48, 36.8],
    [20.4, 0.48, 28.4], [21.8, 0.48, 30.8], [23.6, 0.48, 29.6], [24.8, 0.48, 26.8],
    [24.4, 0.48, 24.4], [25.6, 0.04, 19.2], [27.2, 0.04, 15.8], [28.8, 0.04, 12.6],
    [-16.2, 0.54, 50.8], [-17.4, 0.54, 50.5], [-15.0, 0.54, 51.1],
  ];
  for (let i = 0; i < seShrubSpots.length; i++) {
    const [bx, by, bz] = seShrubSpots[i];
    gCampus.broadleaf(bx, by, bz, 1.05 + (i % 3) * 0.25, { kind: "shrub", spread: 1.55, seed: 300 + i });
    if (i % 2 === 0) gCampus.clump(bx + 0.35, by + 0.08, bz + 0.25, "orange", 0.78, { count: 6, seed: 400 + i });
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
    },
  };
};
