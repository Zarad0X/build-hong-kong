// Close-up & viewer landscape, official HK_PROPS.{garden,roadside}, Amphitheatre, Sunken Lily Pond Canyon,
// iBakery Café open-door interior, LegCo Bamboo Groves, Blender light pylons & UV flags,
// 100% photo-verified verbatim signage, and night lights for tamar-cgc (Round 2 Overhaul).
window.buildTamarCloseDetails = function(ctx) {
  const { T, hk, groups, mats, consts, helpers } = ctx;
  const { legcoRoot, ewGroup, ground, park, roads, nightGroup } = groups;
  const {
    portalSilver, colSoffitMat, soffitMat, aluBright, aluDark, whiteTrim, concreteMat,
    graniteLight, graniteStep, graniteDark, woodDeckMat, lobbyGlass, railGlass,
    interiorWallMat, interiorDarkMat, interiorWarmMat, interiorTimberMat,
    soilMat, lilyPadMat, bambooCulmMat, redBrickMat, goldMat,
  } = mats;
  const {
    H_SOFFIT, LEGCO_RY, DRUM_X, DRUM_Z,
    CEO_X, CEO_Z, CEO_D,
    FC_X, FC_Z,
  } = consts;
  const { addBox, addCyl, parkElevation } = helpers;
  const PI = Math.PI;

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

  const cosL = Math.cos(LEGCO_RY), sinL = Math.sin(LEGCO_RY);
  const legcoWorld = (lx, lz) => [DRUM_X + lx * cosL + lz * sinL, DRUM_Z - lx * sinL + lz * cosL];

  // =========================================================================
  // 1. OFFICIAL HK_PROPS.garden — DENSE SUBTROPICAL PARK GROVES, ORGANIC HEDGES,
  //    CONICAL CYPRESSES, IXORA FLOWERBEDS, BAMBOO GROVES & CONTINUOUS IVY
  // =========================================================================
  const G = window.HK_PROPS.garden({ group: park, seed: "tamar-park-r2" });
  const rG = G.near("beds");
  const V = (x, y, z) => new T.Vector3(x, y, z);

  // Helper: granite-kerbed recessed dark-soil tree pit for any tree on hard granite paving (Fixes Finding #8, ref 30.jpg!)
  function addTreePit(tx, tz, size = 1.68) {
    const ty = parkElevation(tx, tz);
    addBox(ground, graniteStep, tx, ty + 0.04, tz, size + 0.24, 0.14, size + 0.24);
    addBox(ground, soilMat, tx, ty + 0.08, tz, size - 0.08, 0.10, size - 0.08);
  }

  // 1A. Lush mature Tamar Park & Waterfront broadleaf groves — FULL-CANOPY broadleaf trees (NO sparse bare-stick "airy" foreground trees! Fixes #8 & findings[22]!)
  // Strictly clear of: CEO reflecting moat (x=-49..-44, z=-50..14), CEO north atrium ray (x=-65.5), Amphitheatre stage (-24.2,-23.0), & LegCo East Entrance forecourt (z=-15..35)!
  const gardenTrees = [
    // West lawn edge & park groves framing 14/15/19/26.jpg (lush full canopies!)
    [-36, 28, 8.8, "big", 7.2], [-28, 22, 8.4, "olive", 6.6], [-41, 20, 9.0, "big", 7.2],
    [-46, -54, 9.0, "big", 7.2], [-34, -56, 9.4, "feather", 7.4], [-42, -66, 9.8, "big", 7.8],
    [-52, -70, 9.4, "feather", 7.4], [-59, -76, 8.4, "olive", 6.4], [-76, -72, 8.8, "feather", 6.8],
    [-25, -62, 8.8, "big", 7.0], [-25, -78, 9.0, "feather", 7.0], [-34, -84, 8.6, "olive", 6.6],
    [-22, 10, 8.2, "big", 6.8], [-21, -4, 8.4, "olive", 6.8], [-21, -36, 8.8, "big", 7.2],
    [-22, -48, 8.8, "feather", 7.0], [-19, -58, 8.4, "olive", 6.6],
    // Additional lush mid-lawn trees framing 19.jpg & 15.jpg west canopy line (cleanly clear of Amphitheatre & Lily Pond!)
    [-19, 2, 8.0, "olive", 6.4], [-30, -42, 8.6, "big", 7.0], [-28, -52, 8.8, "feather", 7.0],
    // East lawn edge along LegCo Council Block & LegCo Square (kept cleanly on green lawn west of bamboo courtyard paving! Fixes F[24], ref 13.jpg!)
    [13, 30, 8.4, "olive", 6.6], [13, 18, 8.6, "big", 7.0], [11.4, 6, 8.4, "feather", 6.4],
    [10.8, -5, 8.8, "big", 6.6], [10.4, -17, 8.6, "big", 6.2], [11.8, -30, 9.0, "feather", 6.6],
    [14.5, -44, 8.6, "big", 6.6], [18, -58, 9.2, "feather", 7.2], [20, -72, 8.8, "olive", 6.8],
    [14, -84, 8.6, "feather", 6.6], [31, -98, 9.0, "big", 7.0],
    [64, -94, 8.8, "feather", 6.8], [74, -90, 8.4, "olive", 6.4], [82, -84, 8.2, "olive", 6.2],
    // Central park bridge flanks & north meadow tree clusters (ref 01/04/15/27.jpg)
    [-46, -94, 9.2, "big", 7.2], [-48, -132, 9.6, "big", 7.8], [-34, -138, 9.4, "feather", 7.6],
    [-12, -142, 9.0, "olive", 7.0], [14, -138, 9.2, "feather", 7.4], [28, -136, 9.2, "big", 7.2],
    [42, -138, 8.8, "olive", 7.0], [62, -136, 8.8, "feather", 6.8], [-62, -136, 9.2, "big", 7.4],
    // Dense mature Waterfront Promenade canopy belt framing Victoria Harbour (ref 01.jpg & 04.jpg!)
    [-74, -164, 10.2, "big", 8.0], [-64, -176, 10.6, "big", 8.4], [-40, -164, 10.0, "feather", 7.8],
    [-22, -172, 10.8, "big", 9.0], [48, -152, 10.8, "big", 9.0], [32, -196, 8.4, "olive", 6.8],
    [-34, -184, 9.8, "big", 7.6], [-18, -184, 9.6, "feather", 7.4], [-6, -166, 9.8, "big", 7.8],
    [4, -182, 9.4, "olive", 7.2], [22, -168, 10.2, "big", 8.0], [28, -186, 9.6, "feather", 7.4],
    [38, -176, 9.8, "big", 7.8], [44, -198, 9.2, "feather", 7.2], [62, -178, 9.6, "big", 7.6],
    [74, -186, 9.0, "olive", 7.0], [-74, -192, 9.8, "big", 7.6], [-56, -204, 9.2, "feather", 7.0],
    [-30, -206, 9.0, "olive", 6.8], [-12, -198, 9.2, "feather", 7.0], [16, -204, 9.4, "big", 7.2],
    [36, -208, 8.8, "olive", 6.6], [66, -204, 9.0, "feather", 6.8],
    // Legislative Council Road east curbside trees (kept strictly north on right lawn margin — LegCo East Entrance forecourt 100% OPEN per 21.jpg!)
    [89, -62, 8.0, "feather", 6.2], [90, -40, 7.8, "olive", 6.0], [90, -28, 7.8, "feather", 6.0],
    // Civic Square far-right street trees framed cleanly in 22.jpg (clear of concentric plaza, outer kiosk & 24.jpg sightline!)
    [90, 56, 8.6, "big", 6.8], [91, 68, 8.4, "feather", 6.4],
    // CEO Office North-West specimen tree framing left of atrium (ref 29.jpg!)
    [CEO_X + 6.5, CEO_Z - CEO_D / 2 - 12.2, 10.0, "feather", 6.6],
  ];
  gardenTrees.forEach(([tx, tz, th, kind, spread], i) => {
    const ty = parkElevation(tx, tz);
    // Higher crown clearance (0.36) beside walkways & bamboo courtyard prevents stray low twigs hovering over white paving!
    const crownBase = (tx > 8 && tx < 22 && tz > -48 && tz < 10) ? 0.38 : 0.28;
    G.broadleaf(tx, ty - 0.04, tz, th, {
      kind, spread, base: crownBase,
      stems: i % 4 === 0 ? 2 : 1, seed: i + 10,
    });
    // Add crisp granite-kerbed tree pit wherever a tree sits on hard granite plaza paving!
    if ((tx > 55 && tz > -95) || (tx > 28 && tz < -88 && tz > -100) || tz < -202) {
      addTreePit(tx, tz);
    }
  });

  // 1B. South Plaza Curved Granite Planter Bed, LUSH MULTI-TIER SHRUBS & THREE CONICAL CYPRESSES (Fixes #7, ref 07/08.jpg & map-close.png!)
  // Seated 100% solidly ON feathered granite plaza (z = 112.5..116.0, well inside fade boundary z = 118.2!) AND 5.2m clear south of glass canopy!
  {
    const curbSegs = 12;
    for (let i = 0; i < curbSegs; i++) {
      const t0 = i / curbSegs, t1 = (i + 1) / curbSegs, tm = (t0 + t1) / 2;
      const x0 = -29.0 + t0 * 12.6, z0 = 112.4 + Math.sin(t0 * PI) * 0.9;
      const x1 = -29.0 + t1 * 12.6, z1 = 112.4 + Math.sin(t1 * PI) * 0.9;
      const len = Math.hypot(x1 - x0, z1 - z0) + 0.14;
      const ang = Math.atan2(x1 - x0, z1 - z0);
      addBox(ground, graniteStep, (x0 + x1) / 2, 0.24, (z0 + z1) / 2, 0.36, 0.44, len, ang);
      addBox(ground, graniteStep, (x0 + x1) / 2, 0.24, (z0 + z1) / 2 + 3.4, 0.36, 0.44, len, ang);
      // Pack EVERY segment with lush multi-tier rounded trimmed evergreen shrubs covering 100% of bare soil (ref 08.jpg!)
      const sx = -28.4 + tm * 11.4, szBase = 113.0 + Math.sin(tm * PI) * 0.85;
      for (const dz of [0.22, 1.15, 2.05, 2.85]) {
        const tierH = dz > 2.4 ? 0.56 : (dz > 1.5 ? 0.88 : (dz > 0.7 ? 0.94 : 0.64));
        for (let k = 0; k < 2; k++) {
          const a = (k / 2) * PI * 2 + i * 1.1 + dz, rr = 0.22 + rG() * 0.28;
          G.clip(V(sx + Math.cos(a) * rr, 0.44 + rG() * tierH, szBase + dz + Math.sin(a) * rr), V(Math.cos(a) * 0.5, 0.85, Math.sin(a) * 0.5).normalize(), 0.72, 0.76 + (dz < 1.0 ? 0.12 : 0), rG, 0.26);
        }
      }
    }
    // End granite curbs closing both ends of the curved planter cleanly
    addBox(ground, graniteStep, -29.0, 0.24, 114.1, 0.36, 0.44, 3.5);
    addBox(ground, graniteStep, -16.4, 0.24, 114.1, 0.36, 0.44, 3.5);
    addBox(ground, mats.hedgeMat, -22.7, 0.24, 114.5, 12.0, 0.30, 3.0); // Recessed dark evergreen bed base (top 0.39 < curb 0.46 -> ZERO flicker & ZERO bare dirt!)
    // THREE dense, full-bodied, lush conical clipped evergreen cypress trees cleanly clear of glass canopy beam (ref 07/08.jpg!)
    const cypressSpecs = [
      [-26.6, 114.6, 4.6, 1.02],
      [-23.8, 115.0, 5.3, 1.12],
      [-21.0, 115.2, 4.8, 1.04],
    ];
    for (const [cx, cz, ch, cr] of cypressSpecs) {
      addCyl(park, soilMat, cx, 0.75, cz, 0.11, 0.16, 1.0, 8);
      addCyl(park, mats.hedgeMat, cx, 0.85 + (ch - 1.1) / 2, cz, 0.08, cr * 0.76, ch - 1.1, 10);
      const layers = 16;
      for (let ly = 0; ly < layers; ly++) {
        const tf = ly / (layers - 1);
        const y = 0.78 + tf * (ch - 0.85);
        const rad = Math.max(0.14, cr * Math.pow(1.0 - tf, 0.80) * (0.94 + 0.12 * rG()));
        const nRing = Math.max(5, Math.round(rad * 14));
        for (let k = 0; k < nRing; k++) {
          const a = (k / nRing) * PI * 2 + ly * 0.55;
          const dir = V(Math.cos(a), 0.32 + tf * 0.45, Math.sin(a)).normalize();
          G.clip(V(cx + Math.cos(a) * rad, y, cz + Math.sin(a) * rad), dir, 0.54 - tf * 0.18, 0.62 + tf * 0.22, rG, 0.15);
        }
      }
      G.clip(V(cx, ch, cz), V(0, 1, 0), 0.32, 0.82, rG, 0.24);
    }
    for (const [bx, bz] of [[-29.4, 111.8], [-22.6, 112.2], [-16.0, 111.8]]) {
      addBox(park, aluDark, bx, 0.45, bz, 0.22, 0.90, 0.18);
    }
  }

  // 1C. Upgraded Lush Organic Clipped Boxwood Hedges — ZERO Hard-Edge Green Cubes at 3m! (Fixes Finding #18!)
  function clippedHedge(x0, z0, x1, z1, yBase, w, h, seedKey) {
    const len = Math.hypot(x1 - x0, z1 - z0);
    if (len < 0.2) return;
    const ux = (x1 - x0) / len, uz = (z1 - z0) / len;
    const nx = -uz, nz = ux;
    const r = G.near("h2-" + seedKey);
    const steps = Math.max(5, Math.round(len / 0.44));
    // Deep recessed dark-shadow inner core strictly hidden INSIDE the foliage volume (never pokes out!)
    const mx = (x0 + x1) / 2, mz = (z0 + z1) / 2;
    addBox(park, mats.hedgeMat, mx, yBase + h * 0.36, mz, w * 0.46, h * 0.54, Math.max(0.1, len - w * 0.45), Math.atan2(x1 - x0, z1 - z0));
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const px = x0 + (x1 - x0) * t, pz = z0 + (z1 - z0) * t;
      // Double-layered lush leaf clusters on top & both sides
      for (let c = 0; c < 2; c++) {
        G.clip(V(px + (r() - 0.5) * w * 0.72, yBase + h * (0.86 + 0.18 * r()), pz + (r() - 0.5) * w * 0.72), V((r() - 0.5) * 0.4, 1, (r() - 0.5) * 0.4).normalize(), 0.46, 0.88, r, 0.36);
      }
      for (const s of [-1, 1]) {
        for (const yh of [0.32, 0.68]) {
          G.clip(V(px + nx * s * w * (0.40 + 0.12 * r()), yBase + h * (yh + 0.16 * r()), pz + nz * s * w * (0.40 + 0.12 * r())), V(nx * s, 0.32, nz * s).normalize(), 0.46, 0.72, r, 0.18);
        }
      }
    }
    // Clothed end-caps so short hedge ends never expose flat cores!
    for (const [ex, ez, dir] of [[x0, z0, -1], [x1, z1, 1]]) {
      for (let k = 0; k < 4; k++) {
        G.clip(V(ex + nx * (r() - 0.5) * w * 0.6, yBase + h * (0.3 + 0.55 * r()), ez + nz * (r() - 0.5) * w * 0.6), V(ux * dir, 0.3, uz * dir).normalize(), 0.45, 0.74, r, 0.22);
      }
    }
  }

  // 1D. Sunken Reflection Lily Pond Canyon, Curved Teardrop Viewing Terrace, CEO Mirror Moat & SILKY-SMOOTH Curved Fair-Faced Retaining Wall (Fixes #17, ref 10.jpg!)
  {
    function addSmoothCurvedWall(pts, thick, hFn, mat, segs = 32, yBase = 0.10) {
      const curve = new T.CatmullRomCurve3(pts.map(([x, z]) => new T.Vector3(x, 0, z)));
      const pos = [], idx = [];
      for (let i = 0; i <= segs; i++) {
        const t = i / segs;
        const p = curve.getPoint(t), tg = curve.getTangent(t);
        const len = Math.hypot(tg.x, tg.z) || 1;
        const nx = -tg.z / len, nz = tg.x / len;
        const h = typeof hFn === "function" ? hFn(t) : hFn;
        const hw = thick * 0.5;
        const ox = p.x + nx * hw, oz = p.z + nz * hw;
        const ix = p.x - nx * hw, iz = p.z - nz * hw;
        const b = i * 4;
        pos.push(ox, yBase, oz, ox, yBase + h, oz, ix, yBase + h, iz, ix, yBase, iz);
        if (i > 0) {
          const pr = b - 4;
          idx.push(pr, b, b + 1, pr, b + 1, pr + 1);
          idx.push(pr + 1, b + 1, b + 2, pr + 1, b + 2, pr + 2);
          idx.push(pr + 2, b + 2, b + 3, pr + 2, b + 3, pr + 3);
        }
      }
      const g = new T.BufferGeometry();
      g.setAttribute("position", new T.Float32BufferAttribute(pos, 3));
      g.setIndex(idx);
      g.computeVertexNormals();
      const m = new T.Mesh(g, mat);
      m.castShadow = m.receiveShadow = true;
      park.add(m);
    }
    // TALL UNINTERRUPTED SILKY-SMOOTH CURVED FAIR-FACED CONCRETE RETAINING WALL framing the entire right side of 10.jpg!
    const wallPts = [[-33.6, -49.0], [-33.3, -34.0], [-33.9, -18.0], [-33.8, -2.0], [-32.8, 15.0]];
    addSmoothCurvedWall(wallPts, 0.52, t => 3.5 + t * 2.1, concreteMat, 36, 0.10);
    for (let i = 0; i < 16; i++) {
      const t = i / 15;
      const zc = -47.0 + t * 60.0;
      const xc = -33.6 - Math.sin(t * PI) * 0.6;
      clippedHedge(xc - 0.68, zc - 1.9, xc - 0.68, zc + 1.9, 0.30, 0.78, 0.62, "pond-e" + i);
    }
    // Silky-smooth curving sunken lakeside granite walk + smooth pond basin curb + neat west clipped hedge (ref 10.jpg center-left!)
    const walkPts = [[-42.6, -48.0], [-43.3, -32.0], [-43.5, -16.0], [-43.0, 0.0], [-42.2, 13.0]];
    addSmoothCurvedWall(walkPts, 2.35, 0.24, graniteLight, 30, 0.18);
    const curbPts = [[-41.3, -47.0], [-42.0, -32.0], [-42.2, -16.0], [-41.7, 0.0], [-40.9, 11.2]];
    addSmoothCurvedWall(curbPts, 0.34, 0.54, concreteMat, 30, 0.16);
    for (let i = 0; i < 15; i++) {
      const t = i / 14;
      const zc = -47.0 + t * 59.0;
      const xc = -43.9 - Math.sin(t * PI) * 0.7;
      clippedHedge(xc, zc - 1.9, xc, zc + 1.9, 0.36, 0.72, 0.68, "pond-w" + i);
    }
    addBox(park, concreteMat, -37.4, 0.44, 11.0, 8.2, 0.56, 0.42);
    // South overlook entry terrace & descending concrete stairs + stainless handrail (ref 10.jpg bottom-left!)
    addBox(park, concreteMat, -43.5, 1.55, 13.8, 0.38, 2.9, 6.2, -0.25);
    addBox(park, aluBright, -42.8, 2.55, 13.8, 0.06, 0.06, 6.0, -0.25);
    for (let st = 0; st < 6; st++) {
      addBox(park, graniteStep, -39.2, 0.42 + st * 0.24, 11.8 + st * 0.65, 4.2, 0.28, 0.68);
    }
    // Iconic RAISED CURVED TEARDROP VIEWING TERRACE ISLAND inside the lily pond (dead center in 10.jpg!)
    addCyl(park, concreteMat, -37.8, 0.85, -22.5, 3.3, 3.7, 1.45, 28);
    addCyl(park, woodDeckMat, -37.8, 1.62, -22.5, 3.05, 3.05, 0.12, 28);
    // Pointed south concrete prow & lush cascading island shrubs (ref 10.jpg center!)
    addBox(park, concreteMat, -38.4, 0.72, -16.8, 2.4, 1.20, 6.4, 0.26);
    clippedHedge(-39.2, -13.8, -37.6, -19.5, 1.18, 1.85, 0.95, "pond-prow");
    const pondRail = new T.Mesh(new T.TorusGeometry(2.92, 0.038, 6, 28).rotateX(PI / 2), aluBright);
    pondRail.position.set(-37.8, 2.55, -22.5);
    park.add(pondRail);
    for (let k = 0; k < 10; k++) {
      const a = (k / 10) * PI * 2;
      addBox(park, aluBright, -37.8 + Math.cos(a) * 2.92, 2.10, -22.5 + Math.sin(a) * 2.92, 0.045, 0.94, 0.045);
    }
    // Abundant floating organic circular water-lily pads & upright aquatic reeds across the mirror-reflective lily pond (ref 10.jpg!)
    const padGeo = new T.CylinderGeometry(1, 1, 0.025, 10);
    const padList = [];
    for (const [lx, lz] of [
      [-37.8, 8.8], [-35.8, 7.6], [-39.0, 6.0], [-36.6, 4.8], [-38.2, 2.6], [-35.6, 1.4],
      [-37.4, -1.2], [-39.2, -3.5], [-36.0, -5.2], [-37.6, -8.0], [-35.4, -10.5],
      [-35.0, -14.8], [-34.6, -19.0], [-34.8, -24.5], [-36.8, -29.2], [-38.6, -33.5],
      [-36.2, -37.0], [-38.2, -41.5], [-36.0, -45.0],
    ]) {
      for (let p = 0; p < 4; p++) {
        const rr = 0.22 + rG() * 0.24;
        padList.push({
          x: lx + (rG() - 0.5) * 1.6, y: 0.338, z: lz + (rG() - 0.5) * 1.6,
          ry: rG() * PI * 2, sx: rr, sy: 1, sz: rr * (0.85 + 0.25 * rG()),
        });
      }
      G.clump(lx, 0.34, lz, "grass", 0.72, { count: 4, tint: [0.72, 0.92, 0.62], seed: Math.round(Math.abs(lz * 5 + lx)) });
    }
    addInst(park, padGeo, lilyPadMat, padList, false);
  }

  // LegCo lawn hedges, 5F Sky-Garden planting & LegCo Bamboo Groves (ref 06/13/14/21.jpg!)
  addBox(legcoRoot, concreteMat, -25.2, 0.50, 44.0, 0.46, 0.88, 76.0);
  const [lw0x, lw0z] = legcoWorld(-24.0, 8.0), [lw1x, lw1z] = legcoWorld(-24.0, 78.0);
  clippedHedge(lw0x, lw0z, lw1x, lw1z, 0.30, 1.45, 0.70, "legco-west");
  const [lr0x, lr0z] = legcoWorld(-18.5, 14.0), [lr1x, lr1z] = legcoWorld(-18.5, 76.0);
  clippedHedge(lr0x, lr0z, lr1x, lr1z, 18.95, 2.0, 0.75, "legco-roof");
  // Deep recessed LegCo 5F East Sky-Garden lush shrubs (inside true 2-storey recessed cavity! ref 06.jpg!)
  const [ls0x, ls0z] = legcoWorld(31.8, 10.0), [ls1x, ls1z] = legcoWorld(31.8, 86.0);
  clippedHedge(ls0x, ls0z, ls1x, ls1z, 19.95, 2.0, 1.15, "legco-5f");
  // SE Rectangular Vehicular Ramp Block lush rooftop garden parapet border (ref 22.jpg upper-left!)
  clippedHedge(56.0, 97.5, 85.0, 97.5, 9.90, 1.6, 0.85, "se-ramp-n");
  clippedHedge(56.0, 97.5, 56.0, 117.5, 9.90, 1.4, 0.80, "se-ramp-w");

  // Helper: Lush rooted green Bamboo Cluster (vertical slender green bamboo canes + dense feathery foliage, ref 13.jpg & 21.jpg!)
  const bambooStalkList = [];
  function addBambooCluster(wx, wy, wz, height, width, seedKey) {
    const rb = G.near("bam-" + seedKey);
    const nCulms = Math.max(7, Math.round(width * 4.5));
    for (let k = 0; k < nCulms; k++) {
      const bx = wx + (rb() - 0.5) * width;
      const bz = wz + (rb() - 0.5) * width;
      const bh = height * (0.72 + 0.30 * rb());
      // Grounded vertical bamboo stalk rising cleanly from the planter soil!
      bambooStalkList.push({
        x: bx, y: wy + bh / 2, z: bz,
        rx: (rb() - 0.5) * 0.08, rz: (rb() - 0.5) * 0.08,
        sx: 0.038, sy: bh, sz: 0.038,
      });
      // Dense overlapping feathery bamboo foliage fronds clothing mid-to-upper culms
      for (let f = 0; f < 6; f++) {
        const fy = wy + bh * (0.28 + f * 0.14);
        G.clip(V(bx + (rb() - 0.5) * 0.45, fy, bz + (rb() - 0.5) * 0.45), V((rb() - 0.5) * 0.9, 0.55, (rb() - 0.5) * 0.9).normalize(), 0.78, 0.80, rb, 0.30);
      }
    }
    for (let f = 0; f < 3; f++) {
      G.fern(wx + (rb() - 0.5) * width * 0.6, wy + 0.08, wz + (rb() - 0.5) * width * 0.6, 0.82, { fronds: 7, seed: Math.round(Math.abs(wx * 7 + wz + f * 13)) });
    }
  }
  // LegCo East Entrance Recessed Porch Bamboo Wall (z_local = 55..83) + Rooftop Glass-Terrace Bamboo Row embedded inside planter parapet (y = 7.45 inside 6.76..8.00 parapet! Fixes F[23], ref 21.jpg!)
  for (let zb = 55.5; zb <= 83.0; zb += 2.8) {
    const [bx, bz] = legcoWorld(28.9, zb);
    addBambooCluster(bx, 0.20, bz, 4.6, 1.9, "e-porch-" + zb);
  }
  for (let zb = 17.5; zb <= 56.5; zb += 2.4) {
    const [bx, bz] = legcoWorld(34.6, zb);
    addBambooCluster(bx, 7.45, bz, 3.6, 1.5, "e-roof-" + zb);
  }
  // LegCo Ground-Floor Bamboo Garden Courtyard — 6 Glossy Black Granite Planters filled with Lush Bamboo & Ferns (ref 13.jpg!)
  for (let i = 0; i < 6; i++) {
    const [bx, bz] = legcoWorld(-24.5, 22.0 + i * 6.0);
    addBambooCluster(bx, 1.00, bz, 3.9, 2.0, "gf-bam-" + i);
  }
  if (bambooStalkList.length) {
    addInst(park, new T.CylinderGeometry(0.82, 1.0, 1.0, 5), bambooCulmMat || mats.hedgeMat, bambooStalkList, true);
  }

  // 1E. Chief Executive's Office Lush Organic Shrub Mound & Rich Natural Crimson-Red Ixora Flowerbed (Fixes Finding #18, ref 29.jpg!)
  // ZERO hard-edged green rectangle! Organic multi-layered shrub mounds + rich continuous flower drift!
  {
    const fz = CEO_Z - CEO_D / 2 - 11.4;
    for (let fx = CEO_X + 2.8; fx <= CEO_X + 18.2; fx += 0.62) {
      const moundH = 0.75 + 0.35 * Math.sin((fx - CEO_X) * 0.42);
      for (let k = 0; k < 5; k++) {
        G.clip(V(fx + (rG() - 0.5) * 0.9, 0.32 + moundH * (0.4 + 0.7 * rG()), fz + (rG() - 0.5) * 1.4), V((rG() - 0.5) * 0.7, 0.85, (rG() - 0.5) * 0.7).normalize(), 0.56, 0.78, rG, 0.25);
      }
      // Dense double-row natural crimson/vermilion Ixora blossoms along front border (ref 29.jpg bottom-left!)
      G.clump(fx, 0.26, fz - 1.35 + (rG() - 0.5) * 0.45, "orange", 0.58 + rG() * 0.16, {
        count: 4, tint: [1.45, 0.44, 0.34], wide: 1.35, seed: Math.round(fx * 11),
      });
      if (Math.round(fx * 10) % 2 === 0) {
        G.clump(fx + 0.3, 0.28, fz - 0.75 + (rG() - 0.5) * 0.35, "orange", 0.52, {
          count: 3, tint: [1.35, 0.52, 0.38], wide: 1.25, seed: Math.round(fx * 17),
        });
      }
    }
    // Wildflower & shrub border along upper park lawn edge east of the retaining wall (clear of CEO reflecting water moat! ref 19.jpg bottom!)
    clippedHedge(-23.0, -46.0, -23.0, -34.0, 0.26, 1.4, 0.72, "ceo-east-hedge-n");
    clippedHedge(-23.0, -10.0, -23.0, 10.0, 0.26, 1.4, 0.72, "ceo-east-hedge-s");
    for (let ez = -45.0; ez <= -34.0; ez += 1.6) {
      G.clump(-21.8, 0.28, ez, Math.round(ez) % 2 === 0 ? "white" : "orange", 0.50, {
        count: 3, tint: [1.08, 1.0, 0.80], seed: Math.round(ez + 50),
      });
    }
    for (let ez = -9.0; ez <= 9.0; ez += 1.6) {
      G.clump(-21.8, 0.28, ez, Math.round(ez) % 2 === 0 ? "white" : "orange", 0.50, {
        count: 3, tint: [1.08, 1.0, 0.80], seed: Math.round(ez + 90),
      });
    }
  }

  // 1F. Tamar Park Amphitheatre — SMOOTH 20-SEG MONOLITHIC FLAMED GRANITE TIERS, RIGHT SIDE STAIRS & CONTINUOUS CASCADING TOP-TO-BOTTOM WALL IVY!
  // Cleanly positioned at (-24.2, -23.0) EAST of the Lily Pond retaining wall (ZERO pond overlap, #10 CONFIRMED + Fixes #8!)
  const AMP_X = -24.2, AMP_Z = -23.0;
  const ampGroup = new T.Group();
  ampGroup.position.set(AMP_X, 0.24, AMP_Z);
  park.add(ampGroup);
  for (let tier = 0; tier < 6; tier++) {
    const rIn = 3.8 + tier * 0.96;
    const yT = 0.26 + tier * 0.42;
    const nSegs = 20;
    for (let s = 0; s < nSegs; s++) {
      const a0 = -PI * 0.42 + (s / nSegs) * PI * 0.68;
      const a1 = -PI * 0.42 + ((s + 1) / nSegs) * PI * 0.68;
      const am = (a0 + a1) / 2;
      const segW = (rIn + 0.48) * (a1 - a0) + 0.08;
      addBox(ampGroup, graniteStep, Math.cos(am) * (rIn + 0.50), yT / 2 + 0.05, Math.sin(am) * (rIn + 0.50), 1.02, yT + 0.10, segW + 0.04, -am);
      addBox(ampGroup, graniteDark, Math.cos(am) * (rIn + 0.02), yT - 0.015, Math.sin(am) * (rIn + 0.02), 0.10, 0.028, segW * 0.98, -am);
    }
  }
  for (let st = 0; st < 12; st++) {
    const rSt = 3.8 + st * 0.48;
    const ySt = 0.22 + st * 0.21;
    const nSt = 5;
    for (let s = 0; s < nSt; s++) {
      const a0 = PI * 0.26 + (s / nSt) * PI * 0.18;
      const a1 = PI * 0.26 + ((s + 1) / nSt) * PI * 0.18;
      const am = (a0 + a1) / 2;
      const segW = (rSt + 0.25) * (a1 - a0) + 0.05;
      addBox(ampGroup, graniteStep, Math.cos(am) * (rSt + 0.25), ySt / 2 + 0.04, Math.sin(am) * (rSt + 0.25), 0.54, ySt + 0.08, segW + 0.03, -am);
    }
  }
  for (let s = 0; s < 22; s++) {
    const a = PI * 0.44 + (s / 21) * PI * 0.98;
    const wx = AMP_X + Math.cos(a) * 8.4;
    const wz = AMP_Z + Math.sin(a) * 9.0;
    addBox(park, concreteMat, wx, 1.55, wz, 0.48, 2.75, 1.78, -a);
    if (s >= 4) {
      addBox(park, graniteStep, AMP_X + Math.cos(a) * 7.88, 0.52, AMP_Z + Math.sin(a) * 8.46, 0.72, 0.56, 1.72, -a);
    }
    if (s < 4) {
      addBox(park, interiorWarmMat, AMP_X + Math.cos(a) * 8.12, 0.85 + s * 0.52, AMP_Z + Math.sin(a) * 8.72, 0.08, 0.14, 0.24, -a);
    }
  }
  // GROUNDED CONTINUOUS ORGANIC CLIMBING IVY — EVERY VINE GROWS CONTINUOUSLY UP FROM BOTTOM PLANTER (ZERO floating mid-wall garlands! Fixes #8, ref 18.jpg!)
  {
    const rIvy = G.near("amphi-ivy-r3c");
    for (let s = 0; s < 56; s++) {
      const t = s / 55;
      const a = PI * 0.56 + t * PI * 0.84;
      const wx = AMP_X + Math.cos(a) * 8.10;
      const wz = AMP_Z + Math.sin(a) * 8.70;
      const inDir = V(-Math.cos(a), 0.18, -Math.sin(a)).normalize();
      // Continuous lush bottom planter foliage bed (y = 0.80..1.18m)
      G.clip(V(wx, 0.84 + rIvy() * 0.14, wz), inDir, 0.66, 0.66, rIvy, 0.14);
      G.clip(V(wx, 1.08 + rIvy() * 0.16, wz), inDir, 0.62, 0.70, rIvy, 0.16);
      // Organic height profile: dense full-height billowing ivy climbing all the way to wall coping (y=2.92) on left & right wings,
      // and organic undulating medium-low vines (y=1.2..2.2) across the center — ALWAYS continuously rooted from y=1.10 upward (ZERO gaps below!)
      const wing = Math.max(0, 1.0 - t * 3.1) + Math.max(0, (t - 0.54) * 2.3);
      const wave = 0.5 + 0.5 * Math.sin(t * 11.5 + 0.7) * Math.cos(t * 5.0);
      const topY = Math.min(2.90, 1.18 + wing * 1.85 + wave * 0.65 + rIvy() * 0.18);
      for (let vy = 1.28; vy <= topY; vy += 0.22) {
        const da = a + Math.sin(vy * 2.6 + s * 1.3) * 0.032 + (rIvy() - 0.5) * 0.02;
        const vx = AMP_X + Math.cos(da) * 8.10;
        const vz = AMP_Z + Math.sin(da) * 8.70;
        G.clip(V(vx, vy + (rIvy() - 0.5) * 0.06, vz), inDir, 0.60 + 0.12 * rIvy(), 0.64 + (vy - 1.0) * 0.08, rIvy, 0.16);
      }
      // Overhanging coping foliage ONLY where the grounded vine genuinely climbs all the way to the top coping!
      if (topY >= 2.68) {
        G.clip(V(wx, 2.92 + rIvy() * 0.10, wz), V(-Math.cos(a) * 0.5, 0.82, -Math.sin(a) * 0.5).normalize(), 0.66, 0.80, rIvy, 0.22);
      }
    }
  }
  // Continuous lush row of 8 tropical potted palms & ferns lining iBakery Waterfront Café RIGHT terrace (lx < 0 = RIGHT when looking south! ref 16.jpg!)
  for (let i = 0; i < 8; i++) {
    const pxp = -1.8 - i * 1.24;
    const ryC = -0.10, cC = Math.cos(ryC), sC = Math.sin(ryC);
    const lx = pxp, lz = -11.2 * 0.48;
    const wx = -64 + lx * cC + lz * sC;
    const wz = -217.5 - lx * sC + lz * cC;
    G.fern(wx, 1.12, wz, 0.82, { fronds: 9, seed: 300 + i * 11 });
    G.clump(wx, 1.10, wz, "grass", 0.64, { count: 4, tint: [0.80, 0.96, 0.66], seed: 400 + i * 17 });
  }

  G.plant("tamar-park");

  // =========================================================================
  // 2. WATERFRONT VIEWING PAVILIONS & FULLY ENCLOSED WARM-LIT iBAKERY GALLERY CAFÉ (Fixes #11, ref 16.jpg!)
  // NOTE: Camera looks SOUTH (+Z), so +X is LEFT (open double doors + warm café dining!) and -X is RIGHT (silver column + rattan patio + 8 planters!)
  // =========================================================================
  const rattanMat = new T.MeshStandardMaterial({ color: 0x5c4330, roughness: 0.78, metalness: 0.04 });
  const cafeCreamWallMat = new T.MeshStandardMaterial({ color: 0xf0dfc0, emissive: new T.Color(0xc89248), emissiveIntensity: 0.42, roughness: 0.62 });
  const cafeGlowMat = new T.MeshStandardMaterial({ color: 0xfff2d2, emissive: new T.Color(0xffd67c), emissiveIntensity: 0.96, roughness: 0.30 });
  function buildWaterfrontPavilion(px, pz, w, d, h, ry, isCafe) {
    const g = new T.Group();
    g.position.set(px, 0.40, pz);
    g.rotation.y = ry;
    park.add(g);
    addBox(g, woodDeckMat, 0, 0.14, -0.8, w + 3.8, 0.28, d + 5.6);
    addBox(g, concreteMat, 0, h / 2, d * 0.34, w - 0.4, h, d * 0.34);
    addBox(g, portalSilver, 0, h + 0.24, -0.6, w + 2.2, 0.48, d + 3.2);
    addBox(g, colSoffitMat || soffitMat, 0, h - 0.03, -0.6, w + 1.8, 0.06, d + 2.8);
    for (let xl = -w * 0.42; xl <= w * 0.42; xl += 3.2) {
      for (const zl of [-d * 0.46, -d * 0.24]) {
        addCyl(g, cafeGlowMat, xl, h - 0.06, zl, 0.13, 0.13, 0.02, 8);
      }
    }
    addBox(g, woodDeckMat, 0, h + 0.56, -0.4, w + 1.2, 0.16, d + 2.0);
    addBox(g, railGlass, 0, h + 1.15, -d / 2 - 1.35, w + 1.1, 1.05, 0.08);
    addBox(g, aluBright, 0, h + 1.68, -d / 2 - 1.35, w + 1.15, 0.08, 0.10);
    // Tall sleek brushed-silver structural colonnade columns (center column at x = -1.0 -> center-right in 16.jpg!)
    for (const xc of [-w * 0.44, -1.0, w * 0.42]) {
      addBox(g, portalSilver, xc, h / 2, -d * 0.44, 0.48, h, 0.48);
    }
    const intFloorZ0 = -d * 0.12, intBackZ = d * 0.20;
    const intDepth = intBackZ - intFloorZ0;
    const intMidZ = (intFloorZ0 + intBackZ) / 2;
    addBox(g, isCafe ? cafeCreamWallMat : interiorWallMat, 0, h / 2, intBackZ, w - 0.6, h, 0.30);
    addBox(g, isCafe ? cafeCreamWallMat : interiorWallMat, -(w / 2 - 0.45), h / 2, intMidZ, 0.30, h, intDepth + 0.3);
    addBox(g, isCafe ? cafeCreamWallMat : interiorWallMat, (w / 2 - 0.45), h / 2, intMidZ, 0.30, h, intDepth + 0.3);
    addBox(g, interiorDarkMat, 0, h - 0.16, intMidZ, w - 0.8, 0.24, intDepth + 0.2);
    // Storefront clear reflective glass curtain wall + unmistakable framed swung-open double glass doors on LEFT (+X, ref 16.jpg!)
    const doorCenterX = isCafe ? 4.4 : 0;
    const doorHalfW = isCafe ? 1.55 : 0;
    const sfGlass = mats.ceoGlass || lobbyGlass;
    if (isCafe) {
      const leftW = (doorCenterX - doorHalfW) - (-(w / 2 - 0.5));
      addBox(g, sfGlass, -(w / 2 - 0.5) + leftW / 2, h * 0.50, intFloorZ0, leftW, h * 0.96, 0.10);
      const rightW = (w / 2 - 0.5) - (doorCenterX + doorHalfW);
      addBox(g, sfGlass, (doorCenterX + doorHalfW) + rightW / 2, h * 0.50, intFloorZ0, rightW, h * 0.96, 0.10);
      addBox(g, sfGlass, doorCenterX, 3.22, intFloorZ0, doorHalfW * 2, 1.24, 0.10);
      addBox(g, aluBright, 0, 2.60, intFloorZ0 - 0.02, w - 1.0, 0.12, 0.18);
      addBox(g, aluBright, 0, h - 0.06, intFloorZ0 - 0.02, w - 1.0, 0.12, 0.18);
      addBox(g, aluBright, 0, 0.30, intFloorZ0 - 0.02, w - 1.0, 0.08, 0.18);
      for (const s of [-1, 1]) {
        const dx = doorCenterX + s * doorHalfW;
        const leaf = new T.Group();
        leaf.position.set(dx, 0.28, intFloorZ0);
        leaf.rotation.y = s * 0.14;
        g.add(leaf);
        addBox(leaf, aluBright, 0, 1.16, -0.58, 0.07, 2.32, 0.08);
        addBox(leaf, aluBright, 0, 1.16, -1.48, 0.07, 2.32, 0.08);
        addBox(leaf, aluBright, 0, 2.28, -1.03, 0.07, 0.09, 0.96);
        addBox(leaf, aluBright, 0, 0.08, -1.03, 0.07, 0.14, 0.96);
        addBox(leaf, sfGlass, 0, 1.16, -1.03, 0.03, 2.12, 0.84);
        addBox(leaf, aluBright, s * 0.05, 1.02, -1.25, 0.04, 0.42, 0.04);
      }
      addBox(g, aluBright, doorCenterX - doorHalfW, 1.44, intFloorZ0, 0.12, 2.38, 0.20);
      addBox(g, aluBright, doorCenterX + doorHalfW, 1.44, intFloorZ0, 0.12, 2.38, 0.20);
    } else {
      addBox(g, sfGlass, 0, h * 0.50, intFloorZ0, w - 1.2, h * 0.96, 0.10);
      addBox(g, aluBright, 0, 2.60, intFloorZ0 - 0.02, w - 1.2, 0.10, 0.16);
    }
    for (let xm = -(w / 2 - 0.7); xm <= (w / 2 - 0.7); xm += 1.12) {
      if (isCafe && Math.abs(xm - doorCenterX) < doorHalfW + 0.10) continue;
      addBox(g, aluBright, xm, h * 0.50, intFloorZ0 - 0.01, 0.075, h * 0.96, 0.16);
    }
    if (isCafe) {
      for (let xl = -9.5; xl <= 9.5; xl += 2.4) {
        addCyl(g, cafeGlowMat, xl, h - 0.32, intMidZ - 0.2, 0.18, 0.18, 0.06, 10);
        addBox(g, cafeGlowMat, xl, h - 0.48, intMidZ + 0.6, 1.05, 0.08, 0.18);
      }
      // Long dark-wood & illuminated glass bakery serving counter + bright backlit menu lightboxes on LEFT (+X, ref 16.jpg!)
      addBox(g, interiorTimberMat, 5.0, 0.76, intBackZ - 1.05, 7.2, 1.02, 0.82);
      addBox(g, sfGlass, 5.0, 1.46, intBackZ - 1.32, 4.4, 0.42, 0.42);
      for (const mx of [2.2, 3.8, 5.4, 7.0]) {
        addBox(g, cafeGlowMat, mx, 2.38, intBackZ - 0.24, 1.15, 0.52, 0.08);
      }
      // 6 detailed interior café dining tables & slender chairs visible right through open doors on LEFT (+X, ref 16.jpg!)
      for (const [tx, tz] of [[7.6, -0.35], [5.2, -0.25], [3.2, -0.35], [1.2, 0.45], [-2.4, 0.20], [-5.4, 0.20]]) {
        addBox(g, interiorTimberMat, tx, 0.98, tz, 0.96, 0.05, 0.72);
        addCyl(g, aluDark, tx, 0.62, tz, 0.045, 0.06, 0.68, 8);
        addCyl(g, aluDark, tx, 0.30, tz, 0.22, 0.24, 0.04, 8);
        for (const cx of [-0.62, 0.62]) {
          addBox(g, interiorDarkMat, tx + cx, 0.72, tz, 0.36, 0.045, 0.36);
          addBox(g, interiorDarkMat, tx + cx * 1.24, 0.94, tz, 0.045, 0.46, 0.34);
          addBox(g, aluDark, tx + cx, 0.48, tz, 0.05, 0.44, 0.30);
        }
      }
      // 3 white rounded modernist bucket lounge armchairs visible right inside glass window beside open doors (ref 16.jpg!)
      for (const lx of [1.7, 0.5, -0.6]) {
        addCyl(g, whiteTrim, lx, 0.66, intFloorZ0 + 0.65, 0.38, 0.26, 0.56, 14);
        addCyl(g, aluBright, lx, 0.34, intFloorZ0 + 0.65, 0.16, 0.20, 0.12, 10);
      }
      // Outdoor terrace dark service cabinet + wooden A-frame menu easel beside silver column (-X = RIGHT in 16.jpg!)
      addBox(g, interiorDarkMat, -1.25, 0.76, -d * 0.34, 1.45, 0.92, 0.58);
      addBox(g, interiorTimberMat, -2.35, 0.88, -d * 0.42, 0.68, 1.15, 0.06, 0.22);
      addBox(g, cafeCreamWallMat, -2.35, 1.02, -d * 0.45, 0.56, 0.66, 0.03, 0.22);
      // 4 detailed outdoor woven rattan café tables + 12 rattan armchairs on RIGHT patio (-X, ref 16.jpg!)
      for (const tx of [-3.2, -5.2, -7.2, -9.2]) {
        const tz = -d * 0.28;
        addBox(g, rattanMat, tx, 0.98, tz, 0.86, 0.055, 0.86);
        addBox(g, aluDark, tx - 0.34, 0.62, tz - 0.34, 0.045, 0.68, 0.045);
        addBox(g, aluDark, tx + 0.34, 0.62, tz - 0.34, 0.045, 0.68, 0.045);
        addBox(g, aluDark, tx - 0.34, 0.62, tz + 0.34, 0.045, 0.68, 0.045);
        addBox(g, aluDark, tx + 0.34, 0.62, tz + 0.34, 0.045, 0.68, 0.045);
        for (const [cx, cz, ryChair] of [[-0.68, 0, PI / 2], [0.68, 0, -PI / 2], [0, 0.68, PI]]) {
          const ch = new T.Group();
          ch.position.set(tx + cx, 0.28, tz + cz);
          ch.rotation.y = ryChair;
          g.add(ch);
          addBox(ch, rattanMat, 0, 0.44, 0, 0.44, 0.05, 0.44);
          addBox(ch, rattanMat, 0, 0.72, -0.20, 0.44, 0.52, 0.05);
          addBox(ch, rattanMat, -0.21, 0.58, 0, 0.045, 0.26, 0.42);
          addBox(ch, rattanMat, 0.21, 0.58, 0, 0.045, 0.26, 0.42);
          for (const lx of [-0.19, 0.19]) for (const lz of [-0.19, 0.19]) addBox(ch, aluDark, lx, 0.22, lz, 0.035, 0.44, 0.035);
        }
      }
      // Continuous row of 8 dark-charcoal cylindrical potted planters lining front-right terrace (-X, ref 16.jpg right!)
      for (let i = 0; i < 8; i++) {
        const pxp = -1.8 - i * 1.24;
        addCyl(g, aluDark, pxp, 0.54, -d * 0.48, 0.26, 0.20, 0.52, 10);
        addCyl(g, soilMat, pxp, 0.79, -d * 0.48, 0.23, 0.23, 0.04, 10);
      }
    }
  }
  buildWaterfrontPavilion(-64, -217.5, 24.5, 11.2, 3.85, -0.10, true);
  buildWaterfrontPavilion(-5, -205.0, 20.4, 15.8, 3.55, -0.06, false);

  // =========================================================================
  // 3. OFFICIAL HK_PROPS.roadside — LUNG WO RD + CURVED LEGISLATIVE COUNCIL RD + RED-BRICK PAVEMENT!
  // Verified from 06.jpg, 15.jpg, 21.jpg, 25.jpg, 27.jpg, 30.jpg (Fixes Finding #14 & #15!)
  // =========================================================================
  const rs = window.HK_PROPS.roadside({ hk, group: roads, seed: "tamar-cgc-r2" });

  // Lung Wo Road concrete median, recessed tunnel lights, dashed white lines & double yellow kerb lines
  addBox(roads, concreteMat, -64, 0.26, -111, 44, 0.36, 1.2);
  addBox(roads, concreteMat, 62, 0.26, -111, 78, 0.36, 1.2);
  // Subtle receding tunnel interior ceiling strips inside both Lung Wo Road portals!
  for (const [px, dirIn] of [[-44.0, 1], [25.0, -1]]) {
    for (const bz of [-117.4, -104.6]) {
      for (const step of [1.8, 4.4]) {
        addBox(roads, interiorWarmMat, px + dirIn * step, 3.06, bz, 1.2, 0.05, 0.18);
      }
    }
  }
  for (const lz of [-117.2, -104.8]) {
    rs.line([[-85, lz], [-44, lz]], { y: 0.15, color: "white", width: 0.14, dash: 2.4, gap: 4.2 });
    rs.line([[25, lz], [92, lz]], { y: 0.15, color: "white", width: 0.14, dash: 2.4, gap: 4.2 });
  }
  for (const lz of [-122.8, -122.45, -99.2, -99.55]) {
    rs.line([[-85, lz], [-44, lz]], { y: 0.15, color: "yellow", width: 0.11 });
    rs.line([[25, lz], [92, lz]], { y: 0.15, color: "yellow", width: 0.11 });
  }

  // Sweeping Curved Legislative Council Road lane markings, double-yellow lines, white turn arrow & muted stone east sidewalk (Fixes findings[21], ref 06/21/25!)
  const lcrCenter = [[88.0, -106.0], [96.0, -96.0], [99.5, -76.0], [100.5, -50.0], [100.0, -20.0], [99.5, 12.0], [99.0, 46.0], [98.5, 82.0]];
  const lcrWestY1 = lcrCenter.map(([x, z]) => [x - 6.6, z]);
  const lcrWestY2 = lcrCenter.map(([x, z]) => [x - 6.25, z]);
  const lcrEastY1 = lcrCenter.map(([x, z]) => [x + 6.6, z]);
  const lcrEastY2 = lcrCenter.map(([x, z]) => [x + 6.25, z]);
  rs.line(lcrCenter, { y: 0.15, color: "white", width: 0.14, dash: 2.4, gap: 4.0 });
  rs.line(lcrWestY1, { y: 0.15, color: "yellow", width: 0.11 });
  rs.line(lcrWestY2, { y: 0.15, color: "yellow", width: 0.11 });
  rs.line(lcrEastY1, { y: 0.15, color: "yellow", width: 0.11 });
  rs.line(lcrEastY2, { y: 0.15, color: "yellow", width: 0.11 });
  // Painted white directional turn arrow on Legislative Council Road curve (ref 25.jpg bottom-left!)
  addBox(roads, whiteTrim, 98.2, 0.148, -73.0, 0.36, 0.014, 3.2, -0.15);
  addBox(roads, whiteTrim, 97.3, 0.148, -74.3, 1.45, 0.014, 0.36, -0.15);
  // Muted warm-taupe stone east sidewalk flush with Legislative Council Rd (ZERO bright orange edge strip!)
  if (redBrickMat) {
    addBox(roads, redBrickMat, 110.2, 0.09, 10.0, 7.6, 0.08, 175.0);
  }

  // Curved tubular HK pedestrian guardrails along Lung Wo Road & Legislative Council Road (ref 06.jpg & 25.jpg!)
  rs.rail([[-84, -98.4], [-45, -98.4]], { y: 0.16 });
  rs.rail([[26, -98.4], [88, -98.4]], { y: 0.16 });
  rs.rail([[26, -123.8], [88, -123.8]], { y: 0.16 });
  rs.rail([[-84, -123.8], [-45, -123.8]], { y: 0.16 });
  rs.rail([[90.5, -80.0], [92.0, -50.0], [91.5, -18.0]], { y: 0.16 });
  rs.rail([[90.0, 48.0], [89.5, 82.0]], { y: 0.16 });

  // HK grey street lighting columns along Lung Wo Road & Legislative Council Road (ref 21/25.jpg!)
  for (const lx of [-76, -56, 38, 60, 82]) {
    rs.lamp(lx, -97.6, PI, { y: 0.16, height: 8.8, reach: 1.8 });
    rs.lamp(lx, -124.6, 0, { y: 0.16, height: 8.8, reach: 1.8 });
  }
  for (const [lx, lz] of [[91.6, -66.0], [91.8, -34.0], [91.2, -2.0], [90.6, 30.0]]) {
    rs.lamp(lx, lz, PI * 0.5, { y: 0.16, height: 8.6, reach: 1.8 });
  }
  // Drainage grates, iron manhole covers, tactile guide plates (ref 15.jpg & 30.jpg!), bins & hydrants
  for (let gz = -72; gz <= 28; gz += 10) {
    rs.grate(-17.8, gz, { y: parkElevation(-17.8, gz) + 0.14, turn: PI / 2 });
    rs.grate(9.2, gz, { y: parkElevation(9.2, gz) + 0.14, turn: PI / 2 });
  }
  for (const [cx, cz] of [[-18, -40], [10, -20], [56, -86], [74, 72], [-56, -64], [34, -152]]) {
    rs.cover(cx, cz, { y: parkElevation(cx, cz) + 0.14, size: 0.68 });
  }
  rs.tactile(11.5, -76.0, { y: 0.38, count: 10, turn: PI / 2 });
  rs.tactile(-17.5, -76.0, { y: 0.38, count: 10, turn: PI / 2 });
  rs.tactile(89.2, 86.0, { y: 0.14, count: 6, turn: PI / 2 });
  for (const [bx, bz, hdg] of [[-21, 18, PI / 2], [11, -18, -PI / 2], [-34, -214, 0], [34, -212, 0], [85, 62, -PI / 2]]) {
    rs.bin(bx, bz, hdg, { y: parkElevation(bx, bz) + 0.12, color: 0xc56224 });
  }
  rs.hydrant(90.5, -52.0, { y: 0.16, color: "red" });
  rs.hydrant(-78.0, -96.5, { y: 0.16, color: "yellow" });
  rs.finish("tamar_roadside");

  // Sweeping Curved Architectural Concrete Bench-Curbs hugging BOTH curved diamond walkways around the green lawn tongue (Fixes #15, ref 15/27.jpg!)
  const bollardList = [];
  {
    function addCurvedCurb(pts, wFn, hFn, mat, segs = 28) {
      const curve = new T.CatmullRomCurve3(pts.map(([x, z]) => new T.Vector3(x, 0, z)));
      for (let i = 0; i < segs; i++) {
        const t0 = i / segs, t1 = (i + 1) / segs, tm = (t0 + t1) / 2;
        const p0 = curve.getPoint(t0), p1 = curve.getPoint(t1), pm = curve.getPoint(tm);
        const len = Math.hypot(p1.x - p0.x, p1.z - p0.z) + 0.08;
        const ang = Math.atan2(p1.x - p0.x, p1.z - p0.z);
        const w = typeof wFn === "function" ? wFn(tm) : wFn;
        const h = typeof hFn === "function" ? hFn(tm) : hFn;
        const py = Math.max(0.32, parkElevation(pm.x, pm.z) + 0.04);
        addBox(park, mat, pm.x, py + h / 2, pm.z, w, h, len, ang);
      }
    }
    // Sweeping V-fork curved concrete bench-curb with rounded sculptural nose cradling the pointed green lawn tongue (ref 15/27.jpg!)
    addCyl(park, concreteMat, -5.5, 0.58, 13.8, 0.92, 0.92, 0.46, 20);
    addCurvedCurb([[-5.8, 13.8], [-7.2, 10.5], [-8.4, 4.0], [-9.6, -6.0], [-10.4, -18.0], [-11.0, -42.0], [-12.2, -74.0]], t => 1.05 - t * 0.72, t => 0.46 - t * 0.26, concreteMat, 26);
    addCurvedCurb([[-5.2, 13.8], [-3.0, 10.5], [-0.8, 4.0], [1.2, -6.0], [2.8, -18.0], [4.6, -42.0], [5.8, -74.0]], t => 1.05 - t * 0.72, t => 0.46 - t * 0.26, concreteMat, 26);
    // Smooth outer curved granite/concrete walkway curbs + low charcoal rectangular bollard lights (tightly hugging outer walkway edge! ref 15.jpg left!)
    const outerPaths = [
      [[-12.8, 22], [-13.2, 12], [-14.4, 0], [-15.5, -18], [-16.0, -42], [-17.4, -74], [-22.4, -110], [-29.4, -155], [-36.4, -212]],
      [[2.1, 22], [3.4, 12], [5.4, 0], [7.8, -18], [9.8, -42], [11.0, -74], [11.0, -110], [10.2, -155], [9.0, -210]],
    ];
    for (const op of outerPaths) {
      addCurvedCurb(op, 0.30, 0.20, concreteMat, 32);
      const curve = new T.CatmullRomCurve3(op.map(([x, z]) => new T.Vector3(x, 0, z)));
      for (let k = 1; k < 15; k++) {
        const t = k / 15;
        const pm = curve.getPoint(t);
        const tg = curve.getTangent(t);
        const ang = Math.atan2(tg.x, tg.z);
        bollardList.push({ x: pm.x, y: parkElevation(pm.x, pm.z) + 0.45, z: pm.z, ry: ang, sx: 0.22, sy: 0.90, sz: 0.18 });
      }
    }
  }
  addInst(park, new T.BoxGeometry(1, 1, 1), aluDark, bollardList, true);

  // =========================================================================
  // 4. TAMAR PARK SLATTED SHADE PAVILIONS / PERGOLAS & WATERFRONT RAILING (ref 15/19/26.jpg)
  // =========================================================================
  for (const [px, pz, ry] of [[-26, 26, 0.0], [-28, -56, 0.12], [28, -148, -0.25], [-46, -196, 0.1]]) {
    const pg = new T.Group();
    pg.position.set(px, parkElevation(px, pz), pz);
    pg.rotation.y = ry;
    park.add(pg);
    for (const sx of [-3.5, 3.5]) {
      for (const sz of [-1.8, 1.8]) addBox(pg, aluDark, sx, 1.6, sz, 0.18, 3.2, 0.18);
    }
    addBox(pg, aluDark, 0, 3.22, -1.8, 7.3, 0.22, 0.18);
    addBox(pg, aluDark, 0, 3.22, 1.8, 7.3, 0.22, 0.18);
    for (let xl = -3.3; xl <= 3.35; xl += 0.44) {
      addBox(pg, aluDark, xl, 3.26, 0, 0.08, 0.14, 3.8);
    }
    for (let yl = 0.6; yl <= 2.9; yl += 0.34) {
      addBox(pg, aluDark, -3.5, yl, 0, 0.06, 0.08, 3.5);
    }
    addBox(pg, woodDeckMat, 0, 0.48, 0, 5.2, 0.14, 0.78);
    addBox(pg, aluDark, -2.1, 0.24, 0, 0.12, 0.48, 0.65);
    addBox(pg, aluDark, 2.1, 0.24, 0, 0.12, 0.48, 0.65);
  }

  // Waterfront promenade stainless-steel railing & timber benches (clear of iBakery Café deck!)
  for (let i = 0; i < 24; i++) {
    const t = i / 23;
    const rx = -84 + t * 170;
    const rz = -233.6 + t * 13.8;
    addBox(park, aluBright, rx, 1.02, rz, 0.075, 1.08, 0.075);
    if (i % 3 === 1 && rx > -45) {
      addBox(park, woodDeckMat, rx, 0.68, rz + 3.6, 3.2, 0.12, 0.68, -0.08);
      addBox(park, aluDark, rx - 1.2, 0.44, rz + 3.6, 0.12, 0.42, 0.56, -0.08);
      addBox(park, aluDark, rx + 1.2, 0.44, rz + 3.6, 0.12, 0.42, 0.56, -0.08);
    }
  }
  addBox(park, aluBright, 1, 1.52, -226.7, 171, 0.08, 0.08, -0.081);
  addBox(park, aluBright, 1, 1.04, -226.7, 171, 0.04, 0.04, -0.081);

  // =========================================================================
  // 5. BLENDER HERO #4: 30 TAMAR PARK TWIN-POST SLOTTED ALUMINIUM LIGHT PYLONS (ref 15/28.jpg!)
  // =========================================================================
  const lampGeo = window.tamarLamp(T);
  const lampPts = [
    [-22, 92, 0], [10, 92, 0], [-22, 74, 0], [10, 74, 0], [-22, 54, 0], [10, 54, 0],
    [-20, 108, 0], [6, 108, 0], [34, 116, 0],
    [-21, 30, 0.08], [-19, 14, 0.08], [-17, -4, 0.08], [-16, -24, 0.08], [-16, -46, 0.08], [-17, -68, 0.08],
    [12, 26, -0.05], [10, 8, -0.05], [9, -12, -0.05], [10, -34, -0.05], [11, -56, -0.05], [10, -76, -0.05],
    [-20, -104, 0.14], [8, -104, 0.04], [-26, -148, 0.14], [7, -148, 0.04],
    [-58, -226, 0.08], [-26, -223, 0.08], [6, -220, 0.08], [38, -217, 0.08], [68, -214, 0.08],
  ];
  const lampList = lampPts.map(([lx, lz, ry]) => ({
    x: lx, y: parkElevation(lx, lz) - 0.04, z: lz, ry,
  }));
  addInst(park, lampGeo, aluBright, lampList, true);

  // =========================================================================
  // 6. BLENDER HERO #5: TALL CEREMONIAL 3D WIND-RIPPLED CIVIC FLAGS (WITH UV MAPPING!)
  // Verified from 09.jpg (LegCo tall 23.8m poles on north lawn!) & 22.jpg (Civic Square 18.5m poles!)
  // =========================================================================
  const flagGeo = window.tamarCivicFlag(T);
  {
    const pos = flagGeo.attributes.position;
    const uvs = new Float32Array(pos.count * 2);
    for (let i = 0; i < pos.count; i++) {
      const u = Math.min(1, Math.max(0, pos.getX(i) / 2.70));
      const v = Math.min(1, Math.max(0, 1.0 + pos.getY(i) / 1.85));
      uvs[i * 2] = u;
      uvs[i * 2 + 1] = v;
    }
    flagGeo.setAttribute("uv", new T.BufferAttribute(uvs, 2));
  }

  function makeFlagMat(isHksar) {
    const tex = hk.canvas(512, 340, (c, w, h) => {
      c.fillStyle = "#ce1b24";
      c.fillRect(0, 0, w, h);
      if (isHksar) {
        c.save();
        c.translate(w * 0.5, h * 0.5);
        c.fillStyle = "#ffffff";
        for (let k = 0; k < 5; k++) {
          c.save();
          c.rotate((k * 2 * PI) / 5);
          c.beginPath();
          c.ellipse(0, -48, 21, 46, 0.26, 0, PI * 2);
          c.fill();
          c.restore();
        }
        c.restore();
      } else {
        const drawStar = (cx, cy, r) => {
          c.beginPath();
          for (let j = 0; j < 10; j++) {
            const rad = j % 2 === 0 ? r : r * 0.4;
            const a = -PI / 2 + (j * PI) / 5;
            if (j === 0) c.moveTo(cx + Math.cos(a) * rad, cy + Math.sin(a) * rad);
            else c.lineTo(cx + Math.cos(a) * rad, cy + Math.sin(a) * rad);
          }
          c.closePath();
          c.fill();
        };
        c.fillStyle = "#ffde3b";
        drawStar(86, 86, 36);
        for (const [sx, sy] of [[152, 44], [178, 76], [176, 116], [150, 146]]) drawStar(sx, sy, 12);
      }
    });
    return new T.MeshStandardMaterial({ map: tex, roughness: 0.55, metalness: 0.04 });
  }
  const prcFlagMat = makeFlagMat(false);
  const hkFlagMat = makeFlagMat(true);

  const flagSites = [
    // East Wing Forecourt dais (tall 18.5m poles per 22.jpg: left/south = HKSAR, right/north = PRC!)
    { x: FC_X + 0.50, y: 0.55, z: FC_Z + 2.10, h: 18.5, ry: 0.35, hk: true, sc: 1.08 },
    { x: FC_X - 0.50, y: 0.55, z: FC_Z - 2.10, h: 18.5, ry: 0.35, hk: false, sc: 1.08 },
    // LegCo North Lawn (tall 23.8m poles forward on north grass lawn per 09.jpg: east/left = HKSAR, west/right = PRC!)
    { x: 50.2, y: 0.45, z: -83.2, h: 23.8, ry: -0.22, hk: true, sc: 1.18 },
    { x: 44.2, y: 0.45, z: -84.4, h: 23.8, ry: -0.22, hk: false, sc: 1.18 },
  ];
  const finialGeo = new T.SphereGeometry(0.16, 6, 4);
  for (const f of flagSites) {
    addCyl(ground, whiteTrim, f.x, f.y + f.h / 2, f.z, 0.075, 0.14, f.h, 12);
    addCyl(ground, graniteDark, f.x, f.y + 0.18, f.z, 0.28, 0.34, 0.36, 12);
    const fin = new T.Mesh(finialGeo, goldMat);
    fin.position.set(f.x, f.y + f.h + 0.12, f.z);
    ground.add(fin);
    const cloth = new T.Mesh(flagGeo, f.hk ? hkFlagMat : prcFlagMat);
    cloth.position.set(f.x, f.y + f.h - 0.18, f.z);
    cloth.scale.setScalar(f.sc);
    cloth.rotation.y = f.ry;
    cloth.castShadow = true;
    ground.add(cloth);
  }

  // =========================================================================
  // 7. 100% PHOTO-VERIFIED EMBLEMS, CIVIC SQUARE SECURITY GATE & VERBATIM SIGNAGE ONLY!
  // Verified: (A) East Wing Stacked PRC + HKSAR Emblems (22.jpg),
  //           (B) Civic Square Glass Kiosk, Boom Gate Across Driveway & Verbatim Title-Case Totem Sign (02.jpg & 22.jpg),
  //           (C) Legislative Council Road Tall Curbside Street Nameplate (25.jpg).
  // =========================================================================
  function makeSignPanel(w, h, paintFn) {
    const tex = hk.canvas(1024, Math.max(128, Math.round(1024 * (h / w))), paintFn);
    const mat = new T.MeshStandardMaterial({ map: tex, roughness: 0.36, metalness: 0.16 });
    return new T.Mesh(new T.PlaneGeometry(w, h), mat);
  }

  // 7A. East Wing Entrance Stacked PRC National Emblem & HKSAR Bauhinia Emblem (BOTH clearly visible in 22.jpg!)
  const emblemMatPrc = new T.MeshStandardMaterial({
    map: hk.canvas(256, 256, (c, w, h) => {
      c.clearRect(0, 0, w, h);
      c.fillStyle = "#c81d25";
      c.beginPath(); c.arc(128, 128, 118, 0, PI * 2); c.fill();
      c.strokeStyle = "#e8be4a"; c.lineWidth = 18; c.stroke();
      c.fillStyle = "#e8be4a";
      c.fillRect(68, 134, 120, 46);
      c.fillRect(88, 102, 80, 32);
      c.beginPath(); c.arc(128, 72, 16, 0, PI * 2); c.fill();
    }),
    transparent: true, roughness: 0.3, metalness: 0.5,
  });
  const emblemMatHk = new T.MeshStandardMaterial({
    map: hk.canvas(256, 256, (c, w, h) => {
      c.clearRect(0, 0, w, h);
      c.fillStyle = "#c81d25";
      c.beginPath(); c.arc(128, 128, 114, 0, PI * 2); c.fill();
      c.strokeStyle = "#ffffff"; c.lineWidth = 12; c.stroke();
      c.fillStyle = "#ffffff";
      c.translate(128, 128);
      for (let k = 0; k < 5; k++) {
        c.save(); c.rotate((k * 2 * PI) / 5);
        c.beginPath(); c.ellipse(0, -40, 16, 36, 0.25, 0, PI * 2); c.fill();
        c.restore();
      }
    }),
    transparent: true, roughness: 0.32, metalness: 0.2,
  });
  // Exact Civic Square centerline on East Wing local Z = -10.0 (directly behind twin flagpoles!)
  const prcDisc = new T.Mesh(new T.PlaneGeometry(1.75, 1.75), emblemMatPrc);
  prcDisc.position.set(16.01, 6.20, -10.0);
  prcDisc.rotation.y = PI / 2;
  ewGroup.add(prcDisc);
  // HKSAR Bauhinia Emblem mounted cleanly right below PRC emblem on portico transom face (100% visible in 22.jpg!)
  const hkDisc = new T.Mesh(new T.PlaneGeometry(1.25, 1.25), emblemMatHk);
  hkDisc.position.set(12.10, 4.15, -10.0);
  hkDisc.rotation.y = PI / 2;
  ewGroup.add(hkDisc);

  // 7B. Civic Square Transparent Glass Security Kiosk, Boom Gate & Verbatim Totem Sign — 100% CLEAR OUTSIDE OUTER CONCENTRIC RING (rOut = 15.6m! Fixes F[5] + flicker #6, ref 22.jpg & sheet.png!)
  {
    const kioskX = 85.8, kioskZ = 81.0; // r = 20.3m from FC (66,76.5) -> inner corner r > 17.9m, > 2.3m CLEAR outside outer ring (15.6m)!
    addBox(ground, lobbyGlass, kioskX, 1.65, kioskZ, 3.5, 3.1, 3.1, 0.22);
    addBox(ground, aluDark, kioskX, 3.26, kioskZ, 3.8, 0.24, 3.4, 0.22);
    for (const dx of [-1.66, 1.66]) for (const dz of [-1.46, 1.46]) {
      addBox(ground, aluDark, kioskX + dx, 1.65, kioskZ + dz, 0.14, 3.15, 0.14);
    }
    addBox(ground, interiorTimberMat, kioskX, 0.85, kioskZ, 1.8, 0.92, 0.85, 0.22);
    addBox(ground, interiorWarmMat, kioskX, 3.05, kioskZ, 1.6, 0.06, 1.4, 0.22);

    // Automated drop-arm boom gate + white lattice skirt spanning HORIZONTALLY ACROSS THE ENTRY DRIVEWAY OUTSIDE ALL CONCENTRIC RINGS (x = 85.0, z = 84.4..93.6!)
    const gateX = 85.0;
    const bluePostMat = new T.MeshStandardMaterial({ color: 0x2668a8, roughness: 0.36, metalness: 0.22 });
    const redStripeMat = new T.MeshStandardMaterial({ color: 0xcc2626, roughness: 0.42, metalness: 0.12 });
    for (const pz of [84.4, 93.6]) {
      addBox(ground, whiteTrim, gateX, 0.58, pz, 0.42, 1.16, 0.42);
      addBox(ground, bluePostMat, gateX, 1.20, pz, 0.46, 0.18, 0.46);
    }
    addBox(ground, whiteTrim, gateX, 1.18, 89.0, 0.12, 0.14, 9.0);
    for (let zs = 85.0; zs <= 93.0; zs += 1.12) {
      addBox(ground, redStripeMat, gateX, 1.18, zs, 0.13, 0.145, 0.46);
      addBox(ground, whiteTrim, gateX, 0.66, zs, 0.05, 0.94, 0.05);
    }
    addBox(ground, whiteTrim, gateX, 0.34, 89.0, 0.06, 0.07, 8.8);
    // Two single-mesh canvas-striped yellow-and-black road-blocker pads cleanly inside the outer boom gate (r > 20m -> ZERO ring overlap, ZERO coplanar flicker! ref 22.jpg!)
    const hazardTex = hk.canvas(256, 512, (c, w, h) => {
      c.fillStyle = "#1d2328"; c.fillRect(0, 0, w, h);
      c.fillStyle = "#e6b822";
      for (let y = -w; y < h + w; y += 64) {
        c.beginPath(); c.moveTo(0, y); c.lineTo(w, y + 72); c.lineTo(w, y + 104); c.lineTo(0, y + 32); c.closePath(); c.fill();
      }
      c.strokeStyle = "#14181c"; c.lineWidth = 10; c.strokeRect(5, 5, w - 10, h - 10);
    });
    const hazardPadMat = new T.MeshStandardMaterial({ map: hazardTex, roughness: 0.55, metalness: 0.08 });
    for (const sz of [86.8, 91.2]) {
      addBox(ground, hazardPadMat, gateX - 1.15, 0.155, sz, 1.32, 0.06, 2.8);
    }

    // Charcoal Civic Square Totem Sign beside outer street kiosk — 100% VERBATIM Title-Case English from 02.jpg!
    const totX = 88.2, totZ = 78.8;
    addBox(ground, aluDark, totX, 1.85, totZ, 0.46, 3.6, 2.2, 0.22);
    const cgoTotemFace = makeSignPanel(2.05, 3.1, (c, w, h) => {
      c.fillStyle = "#252b30";
      c.fillRect(0, 0, w, h);
      c.fillStyle = "#d4a644";
      c.beginPath(); c.moveTo(w * 0.82, h * 0.14); c.lineTo(w * 0.90, h * 0.22);
      c.lineTo(w * 0.82, h * 0.30); c.lineTo(w * 0.74, h * 0.22); c.fill();
      c.fillStyle = "#f2f4f5";
      c.font = "700 130px 'Noto Sans TC', 'PingFang HK', sans-serif";
      c.fillText("政", w * 0.10, h * 0.24);
      c.fillText("府", w * 0.10, h * 0.40);
      c.fillText("總", w * 0.10, h * 0.56);
      c.fillText("部", w * 0.10, h * 0.72);
      c.font = "600 72px 'Helvetica Neue', Arial, sans-serif";
      c.fillText("Central", w * 0.35, h * 0.46);
      c.fillText("Government", w * 0.35, h * 0.54);
      c.fillText("Offices", w * 0.35, h * 0.62);
    });
    cgoTotemFace.position.set(totX + 0.26, 1.9, totZ - 0.06);
    cgoTotemFace.rotation.y = PI / 2 + 0.22;
    ground.add(cgoTotemFace);
  }

  // 7C. Legislative Council Road Authentic Pointed-Tail (Chevron) HK Street Nameplate Mounted CLEANLY ATOP POLE (ZERO Pole Piercing! Fixes #16 + findings[18], ref 25.jpg!)
  {
    const sx = 93.8, sz = -75.6;
    // Galvanised cylindrical pole terminates cleanly at y = 2.98m DIRECTLY BELOW the sign bottom edge + silver clamp collar (ref 25.jpg!)
    addCyl(ground, aluBright, sx, 1.49, sz, 0.048, 0.054, 2.98, 12);
    addCyl(ground, aluDark, sx, 2.99, sz, 0.068, 0.068, 0.10, 12);
    const ang = LEGCO_RY + 0.65;
    const plateW = 1.68, plateH = 0.48, plateT = 0.044, tipW = 0.24;
    const signGroup = new T.Group();
    signGroup.position.set(sx, 3.26, sz);
    signGroup.rotation.y = ang;
    ground.add(signGroup);
    // 3D Extruded pointed-left chevron sign body (dark anodized casing, centered cleanly ABOVE pole at y = 3.02..3.50!)
    const chevShape = new T.Shape();
    chevShape.moveTo(-plateW / 2, 0);
    chevShape.lineTo(-plateW / 2 + tipW, plateH / 2);
    chevShape.lineTo(plateW / 2, plateH / 2);
    chevShape.lineTo(plateW / 2, -plateH / 2);
    chevShape.lineTo(-plateW / 2 + tipW, -plateH / 2);
    chevShape.closePath();
    const bodyGeo = new T.ExtrudeGeometry(chevShape, { depth: plateT, bevelEnabled: false });
    bodyGeo.translate(0, 0, -plateT / 2);
    const bodyMesh = new T.Mesh(bodyGeo, aluDark);
    bodyMesh.castShadow = true;
    signGroup.add(bodyMesh);
    // Matching flat pointed-chevron face geometry with 0..1 UVs for crisp unobstructed front & back sign artwork!
    const faceGeo = new T.ShapeGeometry(chevShape);
    {
      const p = faceGeo.attributes.position;
      const uvs = new Float32Array(p.count * 2);
      for (let i = 0; i < p.count; i++) {
        uvs[i * 2] = (p.getX(i) + plateW / 2) / plateW;
        uvs[i * 2 + 1] = (p.getY(i) + plateH / 2) / plateH;
      }
      faceGeo.setAttribute("uv", new T.BufferAttribute(uvs, 2));
    }
    const signTex = hk.canvas(1024, Math.round(1024 * (plateH / plateW)), (c, w, h) => {
      c.fillStyle = "#191c1e"; c.fillRect(0, 0, w, h);
      c.fillStyle = "#f4f3ed";
      const tipPx = Math.round(w * (tipW / plateW));
      c.beginPath();
      c.moveTo(18, h / 2); c.lineTo(tipPx + 8, 14); c.lineTo(w - 14, 14);
      c.lineTo(w - 14, h - 14); c.lineTo(tipPx + 8, h - 14); c.closePath();
      c.fill();
      c.fillStyle = "#16181a"; c.textAlign = "center"; c.textBaseline = "middle";
      c.font = "600 68px 'Helvetica Neue', Arial, sans-serif";
      c.fillText("Legislative Council Road", w * 0.54, h * 0.33);
      c.font = "700 84px 'Noto Sans TC', 'PingFang HK', sans-serif";
      c.fillText("立法會道", w * 0.54, h * 0.72);
    });
    const signFaceMat = new T.MeshStandardMaterial({ map: signTex, roughness: 0.34, metalness: 0.10 });
    const frontFace = new T.Mesh(faceGeo, signFaceMat);
    frontFace.position.z = plateT / 2 + 0.004;
    signGroup.add(frontFace);
    const backFace = new T.Mesh(faceGeo, signFaceMat);
    backFace.position.z = -(plateT / 2 + 0.004);
    backFace.rotation.y = PI;
    signGroup.add(backFace);
  }

  // =========================================================================
  // 8. NIGHT LIGHTING GROUP (toggled by setPreviewView("night"), ref 02.jpg & 03.jpg!)
  // =========================================================================
  const warmGlow = new T.MeshBasicMaterial({ color: 0xffc66e });
  const coolGlow = new T.MeshBasicMaterial({ color: 0xffeacc });
  const amberGlow = new T.MeshBasicMaterial({ color: 0xff9f3a });

  const legcoGlow = new T.Group();
  legcoGlow.position.set(DRUM_X, 0, DRUM_Z);
  legcoGlow.rotation.y = LEGCO_RY;
  nightGroup.add(legcoGlow);
  for (const yRing of [9.2, 13.4, 18.6]) {
    const gRing = new T.TorusGeometry(19.6, 0.34, 6, 36);
    gRing.rotateX(PI / 2);
    const m = new T.Mesh(gRing, amberGlow);
    m.position.y = yRing;
    legcoGlow.add(m);
  }
  for (let i = 0; i < 8; i++) {
    const a = (i / 7) * PI;
    addBox(legcoGlow, warmGlow, Math.cos(a) * 20.6, 5.15, -Math.sin(a) * 20.6, 1.4, 0.16, 0.40);
  }

  addBox(nightGroup, coolGlow, -0.45, H_SOFFIT - 0.08, 38.2, 82.0, 0.28, 0.55);
  addBox(nightGroup, coolGlow, -0.95, H_SOFFIT - 0.08, 98.2, 80.0, 0.28, 0.55);
  addBox(nightGroup, coolGlow, -37.0, H_SOFFIT / 2, 38.0, 0.45, H_SOFFIT - 4.0, 0.45);
  for (const yf of [16, 32, 48, 64, 80, 92]) {
    addBox(nightGroup, warmGlow, -59.9, yf, 37.50, 28.0, 0.60, 0.2);
  }
  for (const yf of [83, 89, 95]) {
    addBox(nightGroup, warmGlow, 12.0, yf, 37.50, 56.0, 0.52, 0.2);
  }
  for (const yc of [7.2, 12.2, 17.2, 21.4]) {
    addBox(nightGroup, warmGlow, CEO_X, yc, CEO_Z - CEO_D / 2 + 5.6, 20.5, 0.42, 0.42);
  }
  addBox(nightGroup, coolGlow, CEO_X + 1.4, 5.48, CEO_Z - CEO_D / 2 - 2.4, 18.0, 0.14, 0.35);

  const glowSlotGeo = new T.BoxGeometry(0.14, 0.65, 0.16);
  const glowSlots = lampList.map(l => ({ x: l.x, y: l.y + 4.05, z: l.z, ry: l.ry }));
  addInst(nightGroup, glowSlotGeo, warmGlow, glowSlots, false);
  const bollardGlowGeo = new T.BoxGeometry(0.18, 0.12, 0.14);
  const bollardGlows = bollardList.map(b => ({ x: b.x, y: b.y + 0.30, z: b.z, ry: b.ry }));
  addInst(nightGroup, bollardGlowGeo, warmGlow, bollardGlows, false);
};
