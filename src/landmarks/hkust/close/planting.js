/* HKUST close-tier botanical planting (powered by HK_PROPS.tree & HK_PROPS.garden — ZERO monochrome spheres!).
 * Calibrated directly against dated Wikimedia Commons photographs (02.jpg, 03.jpg, 05.jpg, 08.jpg, 09.jpg, 12.jpg, 15.jpg, 17.jpg, 18.jpg, 20.jpg, 24.jpg, 27.jpg):
 *   - Open uncluttered Entrance Piazza paving: clipped dome shrubs strictly along outer driveway rim curb planters (02.jpg, 20.jpg, 27.jpg — #45!)
 *   - Tall slender organically leaning ringed-trunk feather palms tucked naturally along outer Piazza flanks & Library lawn (ZERO trunk blocking 12.jpg Visitor Center! #30, #45)
 *   - 4 tall iconic Norfolk Island Pines along North Piazza + lush broadleaf framing trees (27.jpg, 15.jpg)
 *   - 4 indoor Jockey Club Atrium ficus trees in generous ceramic-tiled planters + 4/F trailing balcony ivy (05.jpg, 10.jpg)
 *   - Continuous dense curved evergreen Library hedge seated cleanly in concrete planter curb (09.jpg, 24.jpg, 45° eye-near — #50!)
 *   - Low velvety dense floral carpet around detached dark-brown granite Gate Monument (18.jpg)
 *   - Calm desaturated subtropical olive-green palette matching Clear Water Bay coastal woodland (#2b422a, sat ~18! #46)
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

  const coreMat = new T.MeshStandardMaterial({color: "#2b3622", roughness: 0.96});
  if (closeSurface) {
    closeSurface.shade(coreMat, "leaf-core", "outgoingLight*=.58+.42*hsValue(hkPos.xz*6.);");
  }
  const coreDomeGeo = new T.SphereGeometry(1, 10, 5, 0, PI * 2, 0, PI * 0.52);
  const coreMatrices = [];
  const dummy = new T.Object3D();

  function clippedDome(x, y, z, rx, h, rz, fresh = 0.22, density = 1.0) {
    dummy.position.set(x, y + 0.02, z);
    dummy.rotation.set(0, 0, 0);
    dummy.scale.set(rx * 0.84, h * 0.82, rz * 0.84);
    dummy.updateMatrix();
    coreMatrices.push(dummy.matrix.clone());

    const n = Math.round((atlas ? 24 : 38) * rx * h * density);
    for (let i = 0; i < n; i++) {
      const a = i * 2.39996 + r() * 0.45;
      const q = Math.sqrt((i + 0.5) / n);
      const up = Math.sqrt(Math.max(0.02, 1 - q * q));
      const px = x + Math.cos(a) * q * rx * (0.94 + 0.08 * r());
      const py = y + up * h * (0.94 + 0.08 * r()) + 0.03;
      const pz = z + Math.sin(a) * q * rz * (0.94 + 0.08 * r());
      const nrm = V(Math.cos(a) * q / rx, up / h, Math.sin(a) * q / rz).normalize();
      const shade = 0.48 + 0.56 * Math.pow(up, 0.75);
      const sz = (0.36 + 0.16 * r()) * Math.min(1.20, 0.74 + rx * 0.34);
      g.clip(V(px, py, pz), nrm, sz, shade, r, up > 0.55 ? fresh : fresh * 0.28);
    }
  }

  // -------------------------------------------------------------------------
  // 1. ENTRANCE PIAZZA PERIMETER DRIVEWAY-RIM CLIPPED DOME SHRUBS ONLY (02.jpg, 20.jpg, 27.jpg — #45!)
  //    Main semicircular Piazza pedestrian plaza is 100% OPEN & UNCLUTTERED (zero gridded shrubs across open paving!)
  // -------------------------------------------------------------------------
  const pitGeo = new T.CylinderGeometry(1.14, 1.14, 0.06, 16);
  const curbGeo = new T.TorusGeometry(1.04, 0.10, 6, 18);
  curbGeo.rotateX(PI / 2);
  const pitMats = [], curbMats = [];
  // Strictly positioned along the outer driveway curb perimeter flanking the roundabout entrance (matching 02.jpg foreground!)
  const piazzaRimShrubs = [
    [-19.8, 63.0, 1.65, 1.28], [-15.2, 56.5, 1.55, 1.22],
    [15.6,  56.8, 1.60, 1.25], [20.4,  63.4, 1.72, 1.32],
    [-40.5, 49.5, 1.48, 1.18], [39.5,  50.0, 1.50, 1.20],
  ];
  for (let i = 0; i < piazzaRimShrubs.length; i++) {
    const [sx, sz, rad, hh] = piazzaRimShrubs[i];
    clippedDome(sx, Y_PIAZZA + 0.08, sz, rad, hh, rad, 0.22 + 0.14 * (i % 2), 0.95);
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

  // 2. TWO GOLDEN POTTED SHRUBS FLANKING THE WEST CURVED SANDSTONE RELIEF WALL (17.jpg)
  for (const aPot of [PI - 0.72, PI + 0.72]) {
    const px = SUN_X + 5.65 * Math.sin(aPot);
    const pz = SUN_Z - 5.65 * Math.cos(aPot);
    clippedDome(px, Y_PIAZZA + 0.56, pz, 0.62, 0.66, 0.62, 0.9, 1.05);
    for (let k = 0; k < 6; k++) {
      const ka = k * PI / 3 + aPot;
      g.clump(px + Math.cos(ka) * 0.30, Y_PIAZZA + 0.74, pz + Math.sin(ka) * 0.30, "orange", 0.54, {
        count: 4, tint: [1.55, 1.42, 0.34], seed: Math.round(aPot * 100) + k,
      });
    }
  }

  // 3. FOUR TALL ICONIC NORFOLK ISLAND PINES ALONG NORTH ENTRANCE PIAZZA (27.jpg, 15.jpg, 20.jpg — #45!)
  g.norfolk(-39.5, Y_PIAZZA, 51.0, 16.2, {age: 0.56, spread: 3.5, bare: 0.12, seed: 100});
  g.norfolk(-41.5, Y_PIAZZA, 55.8, 18.2, {age: 0.62, spread: 3.8, bare: 0.10, seed: 101});
  g.norfolk(-43.8, Y_PIAZZA, 61.5, 19.6, {age: 0.66, spread: 4.1, bare: 0.10, seed: 102});
  g.norfolk(-45.2, Y_PIAZZA, 67.5, 16.8, {age: 0.54, spread: 3.5, bare: 0.14, seed: 103});

  // 4. FOUR INDOOR JOCKEY CLUB ATRIUM BROADLEAF FICUS TREES + 4/F TRAILING BALCONY IVY (05.jpg, 10.jpg)
  for (const [idx, [tx, tz]] of [[-11.8, -28.0], [-11.8, -16.0], [10.8, -28.0], [10.8, -16.0]].entries()) {
    g.broadleaf(tx, Y_PIAZZA + 1.08, tz, 5.9 + (idx % 2) * 0.5, {
      kind: "olive", spread: 5.0 + (idx % 2) * 0.4, base: 0.34, stems: 2, seed: 210 + idx,
    });
  }
  for (const side of [-1, 1]) {
    for (let kz = -28.0; kz <= -15.0; kz += 1.3) {
      g.clump(-0.5 + side * 14.5, Y_PIAZZA + 18.2, kz, "big", 0.78, {count: 3, tint: [0.68, 0.76, 0.54], seed: Math.round(kz * 10) + side});
    }
  }

  // 5. HERO MATURE BANYAN TREES (2 close-range HK_PROPS.tree banyans cleanly sunk into soil mounds; peripheral woods use HK_PROPS.grove!)
  const banyans = [
    [18.5, Y_PIAZZA - 0.30, 56.5, 10.4, 13.4, 0.25, 301],
    [-20.5, -0.22, -62.5, 10.2, 13.0, 0.30, 305],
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

  // 6. DETACHED GATE MONUMENT LOW VELVETY FLORAL CARPET (18.jpg — #32)
  const GX = -72.0, GZ = 88.5, GY = Y_PIAZZA + 0.16;
  for (let i = 0; i < 14; i++) {
    const a = i * (PI * 2 / 14);
    const fx = GX + Math.cos(a) * 5.6;
    const fz = GZ + Math.sin(a) * 3.1;
    clippedDome(fx, GY - 0.04, fz, 1.35, 0.42, 1.05, 0.35, 0.55);
  }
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

  // 7. CONTINUOUS DENSE CURVED EVERGREEN LIBRARY HEDGE SEATED IN RAISED CONCRETE PLANTER CURB (09.jpg, 24.jpg, 45° eye-near — #50!)
  //    Concrete curb grounds the hedge seamlessly onto the lawn/sidewalk with ZERO floating jagged shrubs!
  const hedgeCurb = new T.Mesh(new T.TorusGeometry(42.4, 0.26, 6, 36, 1.54), mats.mConcrete);
  hedgeCurb.rotation.set(PI / 2, 0, -PI * 0.5 - 0.65);
  hedgeCurb.position.set(-67.0, 0.16, -22.0);
  gPaving.add(hedgeCurb);
  for (let i = 0; i < 24; i++) {
    const a = -0.62 + 1.48 * (i / 23);
    const hx = -67.0 + 42.4 * Math.sin(a);
    const hz = -22.0 - 42.4 * Math.cos(a);
    clippedDome(hx, 0.16, hz, 1.52, 1.12, 1.52, 0.20, 0.62);
  }

  g.plant("hkust_botanical");

  if (coreMatrices.length) {
    const imCore = new T.InstancedMesh(coreDomeGeo, coreMat, coreMatrices.length);
    coreMatrices.forEach((m, i) => imCore.setMatrixAt(i, m));
    imCore.instanceMatrix.needsUpdate = true;
    gPlanting.add(imCore);
  }

  // -------------------------------------------------------------------------
  // 8. TALL SLENDER NATURAL FEATHER PALMS WITH SUBTLE ORGANIC TRUNK LEAN (03.jpg, 09.jpg, 20.jpg, 24.jpg, 27.jpg — #30, #45!)
  //    Slender ringed warm-tan trunks + delicate multi-toned calm-olive feathery fronds; ZERO rigid pole row blocking facade or 12.jpg!
  // -------------------------------------------------------------------------
  const frondTex = hk.canvas(256, 512, (c, W, H) => {
    c.clearRect(0, 0, W, H);
    const q = hk.rng(19912);
    // Fine dense feathery palm leaflets in calm subtropical olive-green (NOT loud plastic spinach green!)
    for (let i = 0; i < 82; i++) {
      const y = H - 18 - i * 5.8;
      const t = i / 81;
      const l = 120 * Math.sin(PI * (0.08 + 0.86 * t));
      for (const s of [-1, 1]) {
        const k = 0.72 + q() * 0.42;
        c.strokeStyle = `rgb(${(64 * k) | 0},${(82 * k) | 0},${(42 * k) | 0})`;
        c.lineWidth = 3.2;
        c.lineCap = "round";
        c.beginPath();
        c.moveTo(128, y);
        c.quadraticCurveTo(128 + s * l * 0.56, y - 24, 128 + s * l, y + 26);
        c.stroke();
      }
    }
    c.strokeStyle = "#7a7e4a";
    c.lineWidth = 4.2;
    c.beginPath(); c.moveTo(128, H); c.lineTo(128, 6); c.stroke();
  });
  const frondMat = new T.MeshStandardMaterial({map: frondTex, alphaTest: 0.28, roughness: 0.76, side: T.DoubleSide});
  const frondGeo = (() => {
    const fg = new T.PlaneGeometry(1.88, 4.10, 2, 8);
    fg.translate(0, 2.05, 0);
    const p = fg.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i), y = p.getY(i), t = y / 4.10;
      const archY = Math.sin(t * 1.72) * 2.25;
      const archZ = (1 - Math.cos(t * 1.72)) * 2.85;
      p.setXYZ(i, x * (0.94 - 0.16 * t), archY - Math.abs(x) * 0.28, archZ);
    }
    fg.computeVertexNormals();
    return fg;
  })();

  // Slender naturally tapered ringed palm trunk (NOT chunky thick straight grey pipe!)
  const trunkLathe = new T.LatheGeometry(
    [[0.22, 0], [0.165, 0.08], [0.142, 0.48], [0.118, 0.86], [0.098, 1.0]].map(([rx, ry]) => new T.Vector2(rx, ry)),
    10
  );
  const shaftLathe = new T.LatheGeometry(
    [[0.105, 0], [0.125, 0.28], [0.108, 0.74], [0.075, 1.0]].map(([rx, ry]) => new T.Vector2(rx, ry)),
    8
  );
  const palmBark = new T.MeshStandardMaterial({color: "#988e7c", roughness: 0.94});
  if (closeSurface) {
    closeSurface.shade(palmBark, "palm-bark", "outgoingLight*=.80+.24*hsValue(vec2(hkPos.y*7.,hkPos.x*5.))*mix(.76,1.,step(.38,fract(hkPos.y/.14)));");
  }
  const palmShaft = new T.MeshStandardMaterial({color: "#5b6a42", roughness: 0.68});

  const palmTrunks = [], palmShafts = [], palmFronds = [];
  const pObj = new T.Object3D();
  function addPalm(x, y, z, h, seedIdx, frondScale = 1.0) {
    // Subtle natural organic trunk lean (±2.5°..4°) so palms feel genuinely botanical, never stiff identical poles!
    const leanAng = seedIdx * 2.1;
    const leanMag = h > 3.0 ? (0.032 + (seedIdx % 3) * 0.014) : 0.0;
    const leanX = Math.sin(leanAng) * leanMag;
    const leanZ = Math.cos(leanAng) * leanMag;
    const topX = x + Math.sin(leanZ) * h;
    const topZ = z - Math.sin(leanX) * h;

    pObj.position.set(x, y, z);
    pObj.rotation.set(leanX, seedIdx * 1.3, -leanZ);
    pObj.scale.set(1, h, 1);
    pObj.updateMatrix();
    palmTrunks.push(pObj.matrix.clone());

    pObj.position.set(topX, y + h * Math.cos(leanMag), topZ);
    pObj.rotation.set(leanX * 0.6, seedIdx * 1.3, -leanZ * 0.6);
    pObj.scale.set(1, 1.25, 1);
    pObj.updateMatrix();
    palmShafts.push(pObj.matrix.clone());

    const nFronds = atlas ? 12 : 19;
    const crownY = y + h * Math.cos(leanMag) + 1.08;
    for (let f = 0; f < nFronds; f++) {
      const az = f * 2.39996 + seedIdx * 0.7;
      const pitch = 0.06 + (f / nFronds) * 1.08;
      const sc = frondScale * (0.86 + 0.28 * ((f * 7 + seedIdx) % 5) / 5);
      pObj.position.set(topX, crownY, topZ);
      pObj.rotation.set(pitch, az, 0, "YXZ");
      pObj.scale.set(sc, sc, sc);
      pObj.updateMatrix();
      palmFronds.push(pObj.matrix.clone());
    }
  }

  // Graceful tall slender palms tucked organically along outer Piazza North & South arcade wings (20.jpg, 27.jpg — ZERO blocking 12.jpg Visitor Center or central facade! #30, #45)
  const piazzaPalms = [
    [-1.18, 11.4, 1.18], [-0.94, 12.2, 1.22], [-0.70, 10.8, 1.14], [-0.46, 11.6, 1.18],
    [0.56,  11.8, 1.18], [0.80,  10.9, 1.15], [1.06,  12.0, 1.20],
  ];
  for (let i = 0; i < piazzaPalms.length; i++) {
    const [a, ph, sc] = piazzaPalms[i];
    const px = SUN_X + 44.4 * Math.sin(a);
    const pz = SUN_Z - 44.4 * Math.cos(a);
    addPalm(px, Y_PIAZZA, pz, ph, i + 1, sc);
  }
  // Tall Full-Crowned Slender Royal Palms framing Library East Lawn, Mushroom & One-World Fountain (03.jpg, 08.jpg, 09.jpg, 24.jpg)
  for (const [idx, [px, pz, ph]] of [
    [-78.0, -70.0, 10.6], [-82.5, -74.5, 11.6], [-87.0, -79.0, 10.8], [-91.5, -83.5, 11.8],
    [-64.0, -78.0, 10.4], [-12.5, -62.0, 12.2], [-8.0, -68.0, 11.6], [14.0, -66.0, 11.4],
  ].entries()) {
    addPalm(px, 0.04, pz, ph, 40 + idx, 1.38);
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

  // -------------------------------------------------------------------------
  // 9. CRISP JAGGED-LEAF ALPHA-CUTOUT SUBTROPICAL FOLIAGE CANOPY CLUSTERS (ONLY 6 TRIS/CLUSTER — ZERO SMOOTH BALLS!)
  //    Seals 100% of West mountain sky gaps behind retaining wall (02/11.jpg #44) & carpets 23.jpg right coastal slope (#46, #55)
  //    while staying strictly clear of viewer.png (z>=117.5), 45° (|x-z-18|>=16), 90° (x∉[24,54]), 135° (|x+z-60|>=20) & Fountain!
  // -------------------------------------------------------------------------
  if (!onMap && typeof terrainHeight === "function") {
    const rCl = hk.rng(8802);
    const leafTex = hk.canvas(512, 512, (c, W, H) => {
      c.clearRect(0, 0, W, H);
      const cols = ["#1c2d18", "#23361d", "#2c4123", "#364d28", "#42592e", "#283a1e", "#4e6434"];
      for (let i = 0; i < 420; i++) {
        const ang = rCl() * PI * 2;
        const rad = Math.pow(rCl(), 0.56) * (W * 0.43);
        const cx = W * 0.5 + Math.cos(ang) * rad * (1.02 + 0.14 * Math.sin(ang * 3.0));
        const sinY = Math.sin(ang);
        const cy = H * 0.54 + sinY * rad * (sinY > 0 ? 0.82 : 1.04);
        const lw = 14 + rCl() * 22;
        const lh = 7 + rCl() * 11;
        const shadeIdx = Math.min(cols.length - 1, Math.floor(((1 - cy / H) * 0.65 + rCl() * 0.55) * cols.length));
        c.save();
        c.translate(cx, cy);
        c.rotate(ang + (rCl() - 0.5) * 1.4);
        c.fillStyle = cols[shadeIdx];
        c.beginPath();
        c.ellipse(0, 0, lw, lh, 0, 0, PI * 2);
        c.fill();
        c.restore();
      }
    });
    const mLeafCluster = new T.MeshStandardMaterial({
      map: leafTex, alphaTest: 0.44, roughness: 0.92, metalness: 0.0, side: T.DoubleSide,
    });
    const p0 = new T.PlaneGeometry(1, 1);
    p0.translate(0, 0.48, 0);
    const pos = [], norm = [], uv = [], idx = [];
    let vOff = 0;
    for (const ang of [0, PI / 3, (2 * PI) / 3]) {
      const gPl = p0.clone();
      gPl.rotateY(ang);
      const pa = gPl.attributes.position.array, na = gPl.attributes.normal.array, ua = gPl.attributes.uv.array;
      for (let k = 0; k < pa.length; k++) pos.push(pa[k]);
      for (let k = 0; k < na.length; k++) norm.push(na[k]);
      for (let k = 0; k < ua.length; k++) uv.push(ua[k]);
      for (const ii of gPl.index.array) idx.push(ii + vOff);
      vOff += gPl.attributes.position.count;
    }
    const crossGeo = new T.BufferGeometry();
    crossGeo.setAttribute("position", new T.Float32BufferAttribute(pos, 3));
    crossGeo.setAttribute("normal", new T.Float32BufferAttribute(norm, 3));
    crossGeo.setAttribute("uv", new T.Float32BufferAttribute(uv, 2));
    crossGeo.setIndex(idx);

    const clusters = [];
    // 1A) Low/Mid leafy slope-curtain RIGHT BEHIND white elevated walkway railing (z = 99.5..112.5) sealing 100% of bare dark-green slope in 02/11.jpg (#44!)
    //     STRICT #63 GUARD: keep x0 = -48 (and px >= -46 for pz < 122) so 18.jpg Gate camera at (-68.9, 107.7) is 100% CLEAR!
    //     Extended right (+X = left side of 02.jpg!) to x1 = 112 so ZERO blue sky leaks behind the left bridge/building!
    for (const [dz, x0, x1, step, wS, hS] of [
      [99.5,  -48, 108, 5.8, 13.5, 12.5],
      [105.5, -48, 112, 5.8, 14.5, 14.5],
      [111.5, -48, 114, 6.0, 15.5, 16.5],
    ]) {
      for (let dx = x0; dx <= x1; dx += step) {
        const px = dx + (rCl() - 0.5) * 1.8;
        const pz = dz + (rCl() - 0.5) * 1.6;
        if (px < -46.0 && pz < 122.0) continue;
        const ty = terrainHeight(px, pz);
        const py = Math.max(0.2, ty - 2.0);
        const inFrontViewer = px > -16.0 && px < 42.0 && pz < 105.0;
        const maxTop = inFrontViewer ? 36.5 : 56.0;
        const hh = Math.min(hS * (0.88 + rCl() * 0.22), Math.max(6.0, maxTop - py));
        if (py + hh > maxTop + 0.6) continue;
        clusters.push([px, py, pz, wS * (0.90 + rCl() * 0.22), hh, rCl() * PI]);
      }
    }
    // 1A-bridge) Low lush clusters tucked right beneath/behind the green Warren-truss bridge & tall continuous forest wall behind left bridge & South Academic Wing (seals 100% of 02.jpg left blue-sky gap! #44)
    for (const [bx, bz, bw, bh, yFloor] of [
      [35.5, 95.5, 12.5, 12.0, 0], [43.5, 95.0, 13.5, 13.0, 0], [52.0, 95.5, 14.0, 14.0, 0],
      [60.5, 96.0, 14.5, 15.0, 0], [69.0, 97.0, 15.0, 16.0, 0], [78.0, 98.0, 15.5, 16.5, 0],
      // Towering upper hillside forest wall directly along 02.jpg left-bridge & behind-South-Wing rays (x = 42..106, z = 96..126 -> tops at y = 50..57 m, strictly clear of 225° SW Wing & viewer.png!)
      [42.0, 108.0, 17.0, 23.0, 32.0], [50.0, 107.0, 18.0, 24.0, 33.0], [58.0, 105.0, 18.5, 24.0, 33.0],
      [66.0, 103.0, 19.0, 24.0, 33.0], [74.0, 101.0, 19.0, 24.0, 33.0], [82.0, 99.0,  19.0, 24.0, 33.0],
      [90.0, 98.0,  19.0, 24.0, 33.0], [98.0, 97.0,  18.5, 23.0, 33.0],
      [54.0, 114.0, 19.0, 24.0, 34.0], [64.0, 114.0, 19.5, 24.0, 34.0], [74.0, 114.0, 19.5, 24.0, 34.0],
      [84.0, 112.0, 19.5, 24.0, 34.0], [94.0, 110.0, 19.0, 24.0, 34.0], [104.0, 108.0, 18.5, 23.0, 33.0],
      // Mid-tier fill directly beneath elevated crowns so zero sky gaps appear between ground and tall crowns!
      [66.0, 104.0, 18.0, 21.0, 18.0], [76.0, 102.0, 18.0, 21.0, 18.0], [86.0, 100.0, 18.0, 21.0, 18.0], [96.0, 98.0, 18.0, 21.0, 18.0],
    ]) {
      const ty = terrainHeight(bx, bz);
      const py = Math.max(yFloor > 0 ? Math.max(ty - 1.5, yFloor) : 0.2, ty - 1.8);
      const hh = Math.min(bh, Math.max(8.0, 57.4 - py));
      clusters.push([bx, py, bz, bw, hh, rCl() * PI]);
    }
    // 1A-wall) Low broad foliage canopy skirts softly veiling West retaining wall lower half & dark triangular cutouts in 02.jpg & 11.jpg (strictly >= 14 m CLEAR of 26.jpg lens (10.3, 87.4)! #44, #49)
    for (const [wx, wz, ww, wh] of [
      [-23.5, 91.6, 10.5, 7.6], [-15.5, 91.8, 10.0, 7.2], [-7.2, 91.8, 9.6, 7.0],
      [23.5,  91.8, 9.2,  6.8], [30.5,  91.6, 10.2, 7.4],
    ]) {
      clusters.push([wx, Y_PIAZZA + 0.15, wz, ww, wh, rCl() * PI]);
    }
    // 1B) Solid 4-row overlapping jagged-leaf forest curtain behind West retaining wall AND across 315° NW hilltop crest (z >= 117.5 is 100% BEHIND 18.jpg Gate camera at z = 107.7 -> restores 315° 8 m hilltop canopy #66 with ZERO 18.jpg occlusion!)
    for (const [dz, x0, x1, step, baseOff, wS, hS] of [
      [117.5, -104, 114, 6.2, -1.5, 14.5, 16.5],
      [122.5, -108, 116, 6.4,  0.5, 16.5, 18.5],
      [128.5, -106, 114, 7.0,  1.5, 17.5, 19.0],
      [135.5, -100, 108, 8.0,  1.5, 18.0, 19.0],
    ]) {
      for (let dx = x0; dx <= x1; dx += step) {
        const px = dx + (rCl() - 0.5) * 2.4;
        const pz = dz + (rCl() - 0.5) * 2.0;
        const ty = terrainHeight(px, pz);
        const py = Math.max(0.1, ty + baseOff);
        const hh = Math.min(hS * (0.86 + rCl() * 0.24), Math.max(7.0, 57.6 - py));
        clusters.push([px, py, pz, wS * (0.88 + rCl() * 0.24), hh, rCl() * PI]);
      }
    }
    // 1C) Lush woodland filling 15.jpg corner pocket (x=54..84, z=42..84 #46)
    for (const [cx, cz] of [
      [58, 46], [68, 44], [78, 48], [62, 58], [74, 58], [82, 62], [60, 72], [72, 72], [80, 76], [64, 84], [76, 84],
    ]) {
      const px = cx + (rCl() - 0.5) * 2.0, pz = cz + (rCl() - 0.5) * 2.0;
      const ty = terrainHeight(px, pz);
      clusters.push([px, Math.max(0.1, ty - 0.2), pz, 13.0 + rCl() * 3.5, 11.0 + rCl() * 3.0, rCl() * PI]);
    }
    // 2) Dense continuous leafy coastal woodland carpeting 23.jpg right slope ONLY for px >= 6.0 (100% CLEAR of One-World Fountain & 08/09/24/25.jpg cameras! Fixes #61!)
    //    Also analytically guarded against 45°, 90° & 135° pedestrian eye rays!
    const coastGrid = [
      [8, -76], [18, -77], [26, -79],
      [10, -86], [18, -87], [26, -89],
      [10, -96], [18, -97], [26, -99],
      [12, -106], [22, -108],
      [50, -96], [58, -94], [64, -84], [68, -74], [78, -74], [74, -86], [72, -96], [52, -106], [62, -108],
      [86, -96], [96, -96], [108, -96], [120, -96], [132, -97],
      [86, -106], [98, -106], [110, -106], [122, -106], [134, -106],
      [74, -116], [88, -115], [102, -115], [116, -115], [130, -114],
      [180, -96], [192, -92], [184, -106], [198, -100],
    ];
    for (const [cx, cz] of coastGrid) {
      const px = cx + (rCl() - 0.5) * 2.2;
      const pz = cz + (rCl() - 0.5) * 2.0;
      // Strict #61 guard: ZERO clusters anywhere near One-World Fountain or 08/09/24/25.jpg camera cones (x < 6.0)!
      if (px < 6.0) continue;
      if (Math.abs((px - pz) - 18.0) < 16.0) continue;
      if (px > 24.0 && px < 54.0 && pz > -106.0) continue;
      if (px > 30.5 && px < 47.5) continue;
      if (Math.abs((px + pz) - 60.0) < 20.0) continue;
      const ty = terrainHeight(px, pz);
      const ww = 12.5 + rCl() * 4.5;
      const hh = 9.5 + rCl() * 4.0;
      clusters.push([px, Math.max(0.05, ty - 0.15), pz, ww, hh, rCl() * PI]);
    }
    const imLeaf = new T.InstancedMesh(crossGeo, mLeafCluster, clusters.length);
    for (let i = 0; i < clusters.length; i++) {
      const [px, py, pz, ww, hh, rot] = clusters[i];
      pObj.position.set(px, py, pz);
      pObj.rotation.set(0, rot, 0);
      pObj.scale.set(ww, hh, ww);
      pObj.updateMatrix();
      imLeaf.setMatrixAt(i, pObj.matrix);
    }
    imLeaf.instanceMatrix.needsUpdate = true;
    gPlanting.add(imLeaf);

    // 3) Dedicated ULTRA-FINE-LEAVED (1,800 tiny 10–18 cm leaves!) inner canopy core tucked strictly inside the 6 fine-leaved HK_PROPS.grove trees behind 18.jpg Gate Monument (#67!)
    //    Top height calibrated STRICTLY below the 3 flags (+8.2..+9.4 m at center/left; gently rising to +13.5..14.8 m ONLY on far right x=-60..-52 to screen right wall corner!)
    const rFg = hk.rng(8812);
    const fineLeafTex = hk.canvas(512, 512, (c, W, H) => {
      c.clearRect(0, 0, W, H);
      const cols = ["#192a15", "#21351b", "#2a4120", "#334c26", "#3d572b", "#25381c", "#476030"];
      for (let i = 0; i < 2300; i++) {
        const ang = rFg() * PI * 2;
        const rad = Math.pow(rFg(), 0.58) * (W * 0.45);
        const cx = W * 0.5 + Math.cos(ang) * rad * (1.04 + 0.14 * Math.sin(ang * 4.0));
        const sinY = Math.sin(ang);
        const cy = H * 0.54 + sinY * rad * (sinY > 0 ? 0.78 : 1.02);
        const lw = 3.5 + rFg() * 5.0;
        const lh = 2.0 + rFg() * 3.0;
        const shadeIdx = Math.min(cols.length - 1, Math.floor(((1 - cy / H) * 0.65 + rFg() * 0.55) * cols.length));
        c.save();
        c.translate(cx, cy);
        c.rotate(ang + (rFg() - 0.5) * 1.8);
        c.fillStyle = cols[shadeIdx];
        c.beginPath();
        c.ellipse(0, 0, lw, lh, 0, 0, PI * 2);
        c.fill();
        c.restore();
      }
    });
    const mFineLeaf = new T.MeshStandardMaterial({
      map: fineLeafTex, alphaTest: 0.42, roughness: 0.90, metalness: 0.0, side: T.DoubleSide,
    });
    const gateCores = [
      // Far-left low & tall cores sealing the bottom-left louvered wall edge completely
      [-103.0, Y_PIAZZA + 0.5, 76.2, 13.2, 14.8],
      [-100.0, Y_PIAZZA + 0.0, 78.6, 13.5, 8.2],
      // Left & center undulating ultra-fine-leaved canopy cores rising to Y_PIAZZA + 14.8..15.4 m (visual leaf top ~14.1..14.6 m):
      // 100% covers the entire left Sports Hall parapet while staying strictly BELOW all 3 raised flags (+14.84 m proj)!
      [-97.5, Y_PIAZZA + 0.6, 75.5, 13.0, 14.8],
      [-90.5, Y_PIAZZA + 0.6, 75.8, 12.6, 14.7],
      [-83.5, Y_PIAZZA + 0.6, 76.2, 12.4, 14.5],
      [-77.2, Y_PIAZZA + 0.5, 76.0, 12.0, 14.4],
      [-71.2, Y_PIAZZA + 0.5, 75.8, 11.8, 14.3],
      [-66.5, Y_PIAZZA + 0.6, 75.8, 11.4, 14.5],
      // Right flank naturally rising ONLY strictly right of the HKUST blue flag (wall left edge -65.6, flag right tip -68.9) -> 100% covers right grey wall!
      [-62.4, Y_PIAZZA + 1.0, 74.8, 12.6, 19.4],
      [-56.8, Y_PIAZZA + 1.2, 74.6, 13.0, 20.2],
      [-51.4, Y_PIAZZA + 1.4, 74.4, 13.2, 20.6],
      [-46.2, Y_PIAZZA + 1.4, 74.2, 12.8, 20.6],
      // Upper-right crown fill reaching Y_PIAZZA + 29.0..29.3 m strictly right of the blue flag (left solid edge -67.0 < -65.6 wall edge, feathery -68.1 > -68.9 flag)!
      [-62.4, Y_PIAZZA + 13.0, 74.2, 12.8, 16.0],
      [-55.5, Y_PIAZZA + 13.5, 74.0, 12.8, 15.8],
      [-48.8, Y_PIAZZA + 13.2, 73.8, 12.8, 15.6],
    ];
    const imFine = new T.InstancedMesh(crossGeo, mFineLeaf, gateCores.length);
    for (let i = 0; i < gateCores.length; i++) {
      const [px, py, pz, ww, hh] = gateCores[i];
      pObj.position.set(px, py, pz);
      pObj.rotation.set(0, rFg() * PI, 0);
      pObj.scale.set(ww, hh, ww);
      pObj.updateMatrix();
      imFine.setMatrixAt(i, pObj.matrix);
    }
    imFine.instanceMatrix.needsUpdate = true;
    gPlanting.add(imFine);
  }
};
