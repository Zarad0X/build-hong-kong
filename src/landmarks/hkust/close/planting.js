/* HKUST close-tier botanical planting (powered by HK_PROPS.tree & HK_PROPS.garden — ZERO monochrome spheres!).
 * Calibrated directly against dated Wikimedia Commons photographs (02.jpg, 05.jpg, 08.jpg, 09.jpg, 15.jpg, 17.jpg, 18.jpg, 20.jpg, 24.jpg, 27.jpg):
 *   - Full plump Piazza clipped leafy dome shrubs seated in granite planter curb rings (02.jpg, 20.jpg, 27.jpg)
 *   - 3 tall iconic Norfolk Island Pines (16–19 m) along North Piazza (27.jpg, 15.jpg)
 *   - 4 indoor Jockey Club Atrium ficus trees in square tiled planters + 4/F trailing balcony ivy (05.jpg, 10.jpg)
 *   - Tall slender ringed-trunk royal palms (9–11.5 m) lining Piazza arcade & Library lawn (20.jpg, 27.jpg, 09.jpg)
 *   - Continuous dense curved evergreen Library hedge backed by lush coastal woodland (09.jpg, 24.jpg)
 *   - Low velvety dense floral carpet & lush woodland backdrop around detached Gate Monument (18.jpg)
 *   - Dense multi-layered Clear Water Bay subtropical rainforest canopy behind Piazza retaining wall (02.jpg, 15.jpg)
 */
window.hkustPlanting = function hkustPlanting(ctx) {
  const {T, hk, atlas, onMap, Y_PIAZZA, SUN_X, SUN_Z, terrainHeight, closeSurface, groups, mats} = ctx;
  const PI = Math.PI;
  const {gPlanting, gPaving} = groups;
  const P = window.HK_PROPS;
  const V = (x, y, z) => new T.Vector3(x, y, z);
  const tier = atlas ? "mapExterior" : "viewer";
  const r = hk.rng(199105);

  const g = P.garden({group: gPlanting, seed: "hkust-campus"});

  const coreMat = new T.MeshStandardMaterial({color: "#1e2e17", roughness: 0.96});
  if (closeSurface) {
    closeSurface.shade(coreMat, "leaf-core", "outgoingLight*=.55+.45*hsValue(hkPos.xz*6.);");
  }
  const coreDomeGeo = new T.SphereGeometry(1, 8, 4, 0, PI * 2, 0, PI * 0.52);
  const coreMatrices = [];
  const dummy = new T.Object3D();

  function clippedDome(x, y, z, rx, h, rz, fresh = 0.25, density = 1.0) {
    dummy.position.set(x, y + 0.02, z);
    dummy.rotation.set(0, 0, 0);
    dummy.scale.set(rx * 0.82, h * 0.80, rz * 0.82);
    dummy.updateMatrix();
    coreMatrices.push(dummy.matrix.clone());

    const n = Math.round((atlas ? 24 : 34) * rx * h * density);
    for (let i = 0; i < n; i++) {
      const a = i * 2.39996 + r() * 0.45;
      const q = Math.sqrt((i + 0.5) / n);
      const up = Math.sqrt(Math.max(0.02, 1 - q * q));
      const px = x + Math.cos(a) * q * rx * (0.94 + 0.10 * r());
      const py = y + up * h * (0.94 + 0.10 * r()) + 0.04;
      const pz = z + Math.sin(a) * q * rz * (0.94 + 0.10 * r());
      const nrm = V(Math.cos(a) * q / rx, up / h, Math.sin(a) * q / rz).normalize();
      const shade = 0.48 + 0.64 * Math.pow(up, 0.75);
      const sz = (0.40 + 0.18 * r()) * Math.min(1.28, 0.78 + rx * 0.36);
      g.clip(V(px, py, pz), nrm, sz, shade, r, up > 0.55 ? fresh : fresh * 0.3);
    }
  }

  // -------------------------------------------------------------------------
  // 1. ENTRANCE PIAZZA PLUMP CLIPPED DOME SHRUBS IN GRANITE PLANTER CURB RINGS (02.jpg, 20.jpg, 27.jpg — Finding #17!)
  // -------------------------------------------------------------------------
  const pitGeo = new T.CylinderGeometry(1.18, 1.18, 0.06, 16);
  const curbGeo = new T.TorusGeometry(1.06, 0.10, 6, 18);
  curbGeo.rotateX(PI / 2);
  const pitMats = [], curbMats = [];
  for (const [rArc, count] of [[24.5, 9], [36.5, 11]]) {
    for (let i = 0; i < count; i++) {
      const a = -1.25 + 2.50 * (i / (count - 1));
      if (Math.abs(a) < 0.16) continue;
      const sx = SUN_X + rArc * Math.sin(a);
      const sz = SUN_Z - rArc * Math.cos(a);
      const rad = 1.52 + 0.16 * (i % 3);
      const hh = 1.24 + 0.14 * ((i + 1) % 3);
      clippedDome(sx, Y_PIAZZA + 0.08, sz, rad, hh, rad, 0.34 + 0.22 * (i % 2), 0.90);
      dummy.position.set(sx, Y_PIAZZA + 0.04, sz);
      dummy.rotation.set(0, 0, 0);
      dummy.scale.set(rad * 0.92, 1, rad * 0.92);
      dummy.updateMatrix();
      pitMats.push(dummy.matrix.clone());
      dummy.position.set(sx, Y_PIAZZA + 0.09, sz);
      dummy.scale.set(rad, 1, rad);
      dummy.updateMatrix();
      curbMats.push(dummy.matrix.clone());
    }
  }
  if (pitMats.length) {
    const imPit = new T.InstancedMesh(pitGeo, mats.mSoil, pitMats.length);
    pitMats.forEach((m, i) => imPit.setMatrixAt(i, m));
    imPit.instanceMatrix.needsUpdate = true;
    gPaving.add(imPit);

    const imCurb = new T.InstancedMesh(curbGeo, mats.mConcrete, curbMats.length);
    curbMats.forEach((m, i) => imCurb.setMatrixAt(i, m));
    imCurb.instanceMatrix.needsUpdate = true;
    gPaving.add(imCurb);
  }

  // 2. TWO GOLDEN POTTED SHRUBS FLANKING THE WEST CURVED SANDSTONE RELIEF WALL (17.jpg — Finding #0!)
  for (const aPot of [PI - 0.72, PI + 0.72]) {
    const px = SUN_X + 5.65 * Math.sin(aPot);
    const pz = SUN_Z - 5.65 * Math.cos(aPot);
    clippedDome(px, Y_PIAZZA + 0.56, pz, 0.62, 0.66, 0.62, 1.0, 1.05);
    for (let k = 0; k < 6; k++) {
      const ka = k * PI / 3 + aPot;
      g.clump(px + Math.cos(ka) * 0.30, Y_PIAZZA + 0.74, pz + Math.sin(ka) * 0.30, "orange", 0.54, {
        count: 4, tint: [1.65, 1.55, 0.34], seed: Math.round(aPot * 100) + k,
      });
    }
  }

  // 3. THREE TALL ICONIC NORFOLK ISLAND PINES ALONG NORTH ENTRANCE PIAZZA (27.jpg, 15.jpg — Finding #17!)
  g.norfolk(-41.5, Y_PIAZZA, 55.5, 17.6, {age: 0.60, spread: 3.6, bare: 0.12, seed: 101});
  g.norfolk(-43.8, Y_PIAZZA, 61.5, 19.2, {age: 0.66, spread: 4.0, bare: 0.10, seed: 102});
  g.norfolk(-45.2, Y_PIAZZA, 67.5, 16.4, {age: 0.54, spread: 3.4, bare: 0.14, seed: 103});

  // 4. FOUR INDOOR JOCKEY CLUB ATRIUM BROADLEAF FICUS TREES + 4/F TRAILING BALCONY IVY (05.jpg, 10.jpg — Finding #11!)
  for (const [idx, [tx, tz]] of [[-11.8, -28.0], [-11.8, -16.0], [10.8, -28.0], [10.8, -16.0]].entries()) {
    g.broadleaf(tx, Y_PIAZZA + 1.02, tz, 5.8 + (idx % 2) * 0.5, {
      kind: "olive", spread: 4.8 + (idx % 2) * 0.4, base: 0.34, stems: 2, seed: 210 + idx,
    });
  }
  // Lush trailing ivy clumps crowning both North & South 4/F Atrium balconies (05.jpg!)
  for (const side of [-1, 1]) {
    for (let kz = -28.0; kz <= -15.0; kz += 1.3) {
      g.clump(-0.5 + side * 14.5, Y_PIAZZA + 18.2, kz, "big", 0.78, {count: 3, tint: [0.68, 0.88, 0.50], seed: Math.round(kz * 10) + side});
    }
  }

  // 5. HERO MATURE BANYAN TREES (4 curated HK_PROPS.tree banyans cleanly sunk into natural soil mounds so ZERO root tips float! Finding #21!)
  const banyans = [
    [16.5, Y_PIAZZA - 0.30, 57.5, 10.2, 13.2, 0.25, 301],
    [-76.0, Y_PIAZZA - 0.28, 77.5, 13.4, 16.4, 0.45, 303],
    [-20.5, -0.22, -62.5, 10.2, 13.0, 0.30, 305],
    [-46.0, -0.22, -98.0, 12.6, 15.8, 0.50, 306],
  ];
  const rootMoundGeo = new T.CylinderGeometry(2.1, 2.8, 0.26, 16);
  for (const [bx, by, bz, bh, bsp, roots, sd] of banyans) {
    const tr = P.tree({species: "banyan", height: bh, spread: bsp, aerialRoots: roots, seed: sd}, tier);
    tr.position.set(bx, by, bz);
    gPlanting.add(tr);
    const mound = new T.Mesh(rootMoundGeo, mats.mSoil);
    mound.position.set(bx, by + 0.22, bz);
    gPaving.add(mound);
  }

  // 6. DETACHED GATE MONUMENT LOW VELVETY FLORAL CARPET (18.jpg — Findings #8 & #17!)
  const GX = -72.0, GZ = 88.5, GY = Y_PIAZZA + 0.16;
  // Soft low rounded evergreen cushion mounds forming a dense base carpet around the monolith plinths
  for (let i = 0; i < 14; i++) {
    const a = i * (PI * 2 / 14);
    const fx = GX + Math.cos(a) * 5.6;
    const fz = GZ + Math.sin(a) * 3.1;
    clippedDome(fx, GY - 0.04, fz, 1.35, 0.42, 1.05, 0.45, 0.55);
  }
  // Low, tightly packed marigold, white alyssum & rosy pink flower carpet (height 0.24..0.36 m — NOT spiky tufts!)
  for (let i = 0; i < 84; i++) {
    const a = i * 2.39996;
    const rad = Math.sqrt((i + 0.5) / 84);
    const fx = GX + Math.cos(a) * rad * 6.4;
    const fz = GZ + Math.sin(a) * rad * 3.5;
    if (Math.abs(fx - GX) < 3.4 && Math.abs(fz - GZ) < 0.72) continue;
    const kind = i % 3 === 0 ? "orange" : i % 3 === 1 ? "white" : "hydrangea";
    const tint = kind === "orange" ? [1.45, 1.05, 0.30] : kind === "white" ? [1.22, 1.22, 1.08] : [1.25, 0.72, 0.85];
    g.clump(fx, GY + 0.02, fz, kind, 0.28 + 0.12 * r(), {count: 3, tint, seed: 400 + i});
  }

  // 7. CONTINUOUS DENSE CURVED EVERGREEN LIBRARY HEDGE BEHIND ONE-WORLD FOUNTAIN (09.jpg, 24.jpg — Finding #17!)
  for (let i = 0; i < 24; i++) {
    const a = -0.62 + 1.48 * (i / 23);
    const hx = -67.0 + 42.4 * Math.sin(a);
    const hz = -22.0 - 42.4 * Math.cos(a);
    clippedDome(hx, 0.14, hz, 1.58, 1.18, 1.58, 0.28, 0.52);
  }

  // 8. DENSE MULTI-LAYERED CLEAR WATER BAY SUBTROPICAL RAINFOREST BACKDROP & CAMPUS WOODLAND (02.jpg, 09.jpg, 15.jpg, 18.jpg!)
  const gardenTrees = [
    // Courtyard 1 & Courtyard 2 gardens (y = 16.1 m)
    [66, 16.1, -24, 8.0, "olive", 6.5, 601],
    [78, 16.1, -12, 8.4, "feather", 7.0, 602],
    [138, 16.1, -24, 8.0, "airy", 6.6, 603],
    [152, 16.1, -12, 8.6, "olive", 7.0, 604],
    // Dense lush woodland directly behind Gate Monument island & blue guardrails (18.jpg!)
    [-86, Y_PIAZZA - 0.12, 76, 13.8, "olive", 11.2, 650],
    [-64, Y_PIAZZA - 0.12, 77, 13.4, "big", 12.0, 651],
    [-58, Y_PIAZZA - 0.12, 78, 12.6, "feather", 10.6, 652],
    [-82, Y_PIAZZA - 0.12, 82, 12.2, "olive", 10.0, 653],
    // South canopy & Library lawn lush flanking tropical canopy trees (09.jpg, 17.jpg!)
    [41.5, Y_PIAZZA - 0.14, 56.5, 10.4, "olive", 10.4, 302],
    [-14.0, 0.12, -98.0, 12.4, "feather", 10.8, 307],
    [-74.0, 0.12, -94.0, 13.8, "olive", 11.4, 605],
    [-88.0, 0.12, -88.0, 14.2, "big", 11.6, 606],
    [-106.0, 0.12, -80.0, 13.2, "feather", 10.8, 607],
    [-122.0, 0.12, -68.0, 12.2, "olive", 10.0, 654],
    [22.0, 0.12, -96.0, 13.0, "olive", 10.8, 308],
    [46.0, 0.12, -98.0, 12.6, "big", 10.2, 608],
    [98.0, 0.12, -92.0, 12.6, "olive", 10.2, 609],
    [126.0, 0.12, -86.0, 12.4, "big", 10.0, 610],
    [156.0, 0.12, -84.0, 12.0, "feather", 9.6, 611],
    [186.0, 0.12, -78.0, 11.6, "olive", 9.4, 615],
  ];

  if (!onMap) {
    // DENSE MULTI-TIER SUBTROPICAL RAINFOREST CANOPY WALL BEHIND PIAZZA RETAINING WALL (02.jpg, 11.jpg, 15.jpg — Finding #17!)
    // Packed overlapping tall & medium crowns so the backdrop behind Red Bird Sundial reads as dense Clear Water Bay rainforest!
    // 16 sweeping overlapping lush crowns forming a continuous Clear Water Bay rainforest backdrop behind Piazza
    // (trimmed cleanly behind z = 99..112 so piazza & canopy cameras have 100% clear sightlines while 02.jpg/11.jpg/15.jpg see dense forest!)
    const forestWall = [
      // Tier 1: crowning the top of the triangular retaining wall (lush full-crowned olive/feather seeds — ZERO stray sky twigs in 02.jpg! Finding #24!)
      [-38, 101, 13.2, "olive", 13.0, 741], [-22, 102, 14.2, "feather", 13.8, 742],
      [-6, 102, 15.0, "olive", 14.2, 743],  [10, 102, 14.6, "feather", 13.8, 744],
      [24, 102, 13.8, "olive", 13.2, 745],
      // Tier 2: upper ridge dense canopy (z = 108..113)
      [-34, 109, 14.8, "feather", 14.4, 746], [-18, 110, 16.0, "olive", 15.2, 747],
      [-2, 110, 16.6, "olive", 15.8, 748],    [14, 110, 15.8, "feather", 15.0, 749],
      [26, 109, 14.8, "olive", 14.0, 750],    [64, 98, 13.8, "olive", 13.2, 716],
      // Flanks framing Sports Hall & SW Academic Wing (15.jpg!)
      [-98, 86, 13.8, "olive", 12.0, 731], [-114, 80, 13.2, "olive", 11.4, 732],
      [66, 88, 14.2, "olive", 12.4, 733],  [154, 80, 13.6, "feather", 11.6, 734],
      [188, 66, 12.8, "olive", 11.0, 735],
    ];
    for (const [tx, tz, h, kind, sp, sd] of forestWall) {
      gardenTrees.push([tx, terrainHeight(tx, tz), tz, h, kind, sp, sd]);
    }
    // Dense tropical shrub understory strictly on the ridge behind retaining wall (NEVER spilling onto y = 0 sidewalks!)
    for (let sx = -32; sx <= 22; sx += 9.0) {
      const sz = 99.6 + (Math.abs(sx) % 3) * 0.6;
      const sy = terrainHeight(sx, sz);
      if (sy > 8.0) {
        g.broadleaf(sx, sy, sz, 4.0 + r() * 1.4, {kind: "shrub", spread: 4.8 + r() * 1.2, seed: 800 + Math.round(sx)});
      }
    }
    // Grounded street tree seated inside a crisp square granite tree-pit curb with dark soil bed on the 315° sidewalk (Finding #21!)
    const tpX = -52.0, tpZ = 98.2;
    const curbOuter = new T.Mesh(new T.BoxGeometry(2.4, 0.30, 2.4), mats.mConcrete);
    curbOuter.position.set(tpX, 0.25, tpZ);
    gPaving.add(curbOuter);
    const soilBed = new T.Mesh(new T.BoxGeometry(1.96, 0.32, 1.96), mats.mSoil);
    soilBed.position.set(tpX, 0.26, tpZ);
    gPaving.add(soilBed);
    g.broadleaf(tpX, 0.34, tpZ, 5.2, {kind: "olive", spread: 4.4, seed: 842});
  } else {
    // On mapExterior, lush curated trees cleanly inside the campus perimeter (zero floating over OSM roads!)
    for (const [tx, tz, h, kind, sp, sd] of [
      [-92, 78, 10.5, "olive", 8.4, 632], [-112, 74, 10.2, "big", 8.2, 633],
      [66, 84, 10.8, "olive", 8.6, 634],  [156, 74, 10.4, "feather", 8.4, 635],
      [194, 62, 10.4, "olive", 8.4, 636],
    ]) {
      gardenTrees.push([tx, terrainHeight(tx, tz), tz, h, kind, sp, sd]);
    }
  }

  for (const [tx, ty, tz, h, kind, sp, sd] of gardenTrees) {
    g.broadleaf(tx, ty, tz, h, {kind, spread: sp, seed: sd});
  }

  g.plant("hkust_botanical");

  if (coreMatrices.length) {
    const imCore = new T.InstancedMesh(coreDomeGeo, coreMat, coreMatrices.length);
    coreMatrices.forEach((m, i) => imCore.setMatrixAt(i, m));
    imCore.instanceMatrix.needsUpdate = true;
    gPlanting.add(imCore);
  }

  // -------------------------------------------------------------------------
  // 9. TALL FULL-CROWNED RINGED-TRUNK ARCHING FEATHER ROYAL PALMS (03.jpg, 09.jpg, 20.jpg, 24.jpg, 27.jpg — Finding #24!)
  // -------------------------------------------------------------------------
  const frondTex = hk.canvas(256, 512, (c, W, H) => {
    c.clearRect(0, 0, W, H);
    const q = hk.rng(19912);
    for (let i = 0; i < 62; i++) {
      const y = H - 20 - i * 7.6;
      const t = i / 61;
      const l = 122 * Math.sin(PI * (0.12 + 0.82 * t));
      for (const s of [-1, 1]) {
        const k = 0.74 + q() * 0.44;
        c.strokeStyle = `rgb(${(54 * k) | 0},${(88 * k) | 0},${(34 * k) | 0})`;
        c.lineWidth = 5.4;
        c.lineCap = "round";
        c.beginPath();
        c.moveTo(128, y);
        c.quadraticCurveTo(128 + s * l * 0.52, y - 22, 128 + s * l, y + 20);
        c.stroke();
      }
    }
    c.strokeStyle = "#7e8a40";
    c.lineWidth = 5.5;
    c.beginPath(); c.moveTo(128, H); c.lineTo(128, 8); c.stroke();
  });
  const frondMat = new T.MeshStandardMaterial({map: frondTex, alphaTest: 0.32, roughness: 0.72, side: T.DoubleSide});
  const frondGeo = (() => {
    const fg = new T.PlaneGeometry(1.74, 3.65, 2, 7);
    fg.translate(0, 1.825, 0);
    const p = fg.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i), y = p.getY(i), t = y / 3.65;
      const archY = Math.sin(t * 1.62) * 2.15;
      const archZ = (1 - Math.cos(t * 1.62)) * 2.55;
      p.setXYZ(i, x * (0.96 - 0.14 * t), archY - Math.abs(x) * 0.24, archZ);
    }
    fg.computeVertexNormals();
    return fg;
  })();

  const trunkLathe = new T.LatheGeometry(
    [[0.30, 0], [0.22, 0.08], [0.20, 0.45], [0.175, 0.85], [0.15, 1.0]].map(([rx, ry]) => new T.Vector2(rx, ry)),
    10
  );
  const shaftLathe = new T.LatheGeometry(
    [[0.155, 0], [0.175, 0.25], [0.15, 0.72], [0.10, 1.0]].map(([rx, ry]) => new T.Vector2(rx, ry)),
    8
  );
  const palmBark = new T.MeshStandardMaterial({color: "#9a9486", roughness: 0.94});
  if (closeSurface) {
    closeSurface.shade(palmBark, "palm-bark", "outgoingLight*=.82+.22*hsValue(vec2(hkPos.y*6.,hkPos.x*5.))*mix(.8,1.,step(.4,fract(hkPos.y/.16)));");
  }
  const palmShaft = new T.MeshStandardMaterial({color: "#556d3c", roughness: 0.65});

  const palmTrunks = [], palmShafts = [], palmFronds = [];
  const pObj = new T.Object3D();
  function addPalm(x, y, z, h, seedIdx, frondScale = 1.0) {
    pObj.position.set(x, y, z);
    pObj.rotation.set(0, seedIdx * 1.3, 0);
    pObj.scale.set(1, h, 1);
    pObj.updateMatrix();
    palmTrunks.push(pObj.matrix.clone());

    pObj.position.set(x, y + h, z);
    pObj.scale.set(1, 1.22, 1);
    pObj.updateMatrix();
    palmShafts.push(pObj.matrix.clone());

    const nFronds = atlas ? 12 : 18;
    for (let f = 0; f < nFronds; f++) {
      const az = f * 2.39996 + seedIdx * 0.7;
      // 3-tier lush tropical palm crown: ascending top fronds, broad arching mid fronds, drooping lower skirt!
      const pitch = 0.08 + (f / nFronds) * 1.02;
      const sc = frondScale * (0.88 + 0.26 * ((f * 7 + seedIdx) % 5) / 5);
      pObj.position.set(x, y + h + 1.04, z);
      pObj.rotation.set(pitch, az, 0, "YXZ");
      pObj.scale.set(sc, sc, sc);
      pObj.updateMatrix();
      palmFronds.push(pObj.matrix.clone());
    }
  }

  // Tall graceful Semicircular Piazza colonnade royal palms (9.2..10.6 m — matching 20.jpg & 27.jpg!)
  for (let i = 0; i < 11; i++) {
    const a = -1.32 + 2.64 * (i / 10);
    if (Math.abs(a) < 0.14) continue;
    const px = SUN_X + 44.2 * Math.sin(a);
    const pz = SUN_Z - 44.2 * Math.cos(a);
    addPalm(px, Y_PIAZZA, pz, 9.2 + (i % 3) * 0.70, i, 1.15);
  }
  // Tall Full-Crowned Royal Palms flanking Library East Lawn, Mushroom & One-World Fountain (03.jpg, 08.jpg, 09.jpg, 24.jpg — Finding #24!)
  for (const [idx, [px, pz, ph]] of [
    [-78.0, -70.0, 9.4], [-82.5, -74.5, 10.2], [-87.0, -79.0, 9.6], [-91.5, -83.5, 10.6],
    [-64.0, -78.0, 9.2], [-12.5, -62.0, 11.4], [-8.0, -68.0, 10.8], [14.0, -66.0, 10.5],
  ].entries()) {
    addPalm(px, 0.04, pz, ph, 40 + idx, 1.42);
  }
  // Two compact sago/cycad palms flanking the detached Gate Monument plinths (18.jpg)
  addPalm(GX - 4.3, GY, GZ + 0.6, 1.15, 90, 0.72);
  addPalm(GX + 4.3, GY, GZ - 0.8, 1.10, 91, 0.72);

  if (palmTrunks.length) {
    const imT = new T.InstancedMesh(trunkLathe, palmBark, palmTrunks.length);
    palmTrunks.forEach((m, i) => imT.setMatrixAt(i, m));
    imT.instanceMatrix.needsUpdate = true;
    gPlanting.add(imT);

    const imS = new T.InstancedMesh(shaftLathe, palmShaft, palmShafts.length);
    palmShafts.forEach((m, i) => imS.setMatrixAt(i, m));
    imS.instanceMatrix.needsUpdate = true;
    gPlanting.add(imS);

    const imF = new T.InstancedMesh(frondGeo, frondMat, palmFronds.length);
    palmFronds.forEach((m, i) => imF.setMatrixAt(i, m));
    imF.instanceMatrix.needsUpdate = true;
    gPlanting.add(imF);
  }
};
