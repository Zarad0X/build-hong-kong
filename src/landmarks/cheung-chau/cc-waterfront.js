// Curved Cheung Chau Waterfront Promenade (Praya St / San Hing Praya St / Pak She Praya Rd),
// Seawall & Powder-Blue Railings, 3-Storey Pastel Tong Lau Shophouses, and Typhoon Shelter Fleet.
window.buildCheungChauWaterfront = k => {
  const {
    T, map, QUAY_Y, WATER_Y, shopGroup, groundGroup, seawallGroup, boatGroup, nightGroup,
    m, v, box, tube, beam, mesh, poly, quad, addSign, frame, addTree, addLamp, rng, mix,
  } = k;

  // =========================================================================
  // 1. EXACT OSM COASTLINE SEAWALL & CURVED BRICK PROMENADE (x = +96 .. -365)
  // Points converted directly from OSM coastline way/9561116 (heading 82°).
  // =========================================================================
  const SEAWALL_SOUTH = [
    [97.5, -22.2], [75.1, -25.4], [63.6, -26.3], [37.3, -28.6], [13.7, -29.8],
  ];
  const SEAWALL_NORTH = [
    [-13.7, -27.1], [-42.2, -29.0], [-78.9, -28.3], [-103.5, -27.7],
    [-122.9, -26.6], [-152.0, -23.8], [-179.1, -14.4], [-205.7, -2.2],
    [-256.3, 39.6], [-289.0, 68.9], [-333.5, 103.9], [-361.9, 128.7],
  ];

  function buildSeawallPolyline(pts, skipPierGap = false) {
    for (let i = 0; i < pts.length - 1; i++) {
      const [x0, z0] = pts[i], [x1, z1] = pts[i + 1];
      // Skip across Public Pier root (x=63.6..75.1)
      if (skipPierGap && x0 > 62 && x1 > 62 && x0 < 76) continue;
      const dx = x1 - x0, dz = z1 - z0, len = Math.hypot(dx, dz);
      const cx = (x0 + x1) * 0.5, cz = (z0 + z1) * 0.5;
      const rot = -Math.atan2(dz, dx);
      // Concrete granite-coped seawall dropping below waterline (y = -1.1 .. QUAY_Y)
      box(seawallGroup, m.seawall, cx, (QUAY_Y - 1.1) * 0.5, cz, len + 0.35, QUAY_Y + 1.1, 1.45, rot);
      box(seawallGroup, m.wetWall, cx, -0.35, cz, len + 0.35, 1.5, 1.55, rot);
      box(seawallGroup, m.granite, cx, QUAY_Y + 0.06, cz, len + 0.4, 0.16, 1.62, rot);

      // Iconic Cheung Chau powder-blue painted steel filigree railings along the seawall (praya_shelter_1.jpg)
      const railH = 1.06;
      const nx = -dz / len, nz = dx / len; // normal pointing slightly seaward (+Z or +X/+Z)
      const offS = (nx * 0 + nz * 1) >= 0 ? 0.52 : -0.52;
      const rx0 = x0 + nx * offS, rz0 = z0 + nz * offS;
      const rx1 = x1 + nx * offS, rz1 = z1 + nz * offS;
      const rcx = (rx0 + rx1) * 0.5, rcz = (rz0 + rz1) * 0.5;
      for (const h of [0.18, railH - 0.16, railH]) {
        box(seawallGroup, m.railBlue, rcx, QUAY_Y + h, rcz, len, 0.055, 0.055, rot);
      }
      const postStep = map ? 6.0 : 2.1;
      const nPosts = Math.max(2, Math.round(len / postStep));
      for (let j = 0; j <= nPosts; j++) {
        const t = j / nPosts;
        const px = mix(rx0, rx1, t), pz = mix(rz0, rz1, t);
        box(seawallGroup, m.railBlue, px, QUAY_Y + railH * 0.5, pz, 0.06, railH, 0.06, rot);
      }
    }
  }
  buildSeawallPolyline(SEAWALL_SOUTH, true);
  buildSeawallPolyline(SEAWALL_NORTH, false);

  // Continuous warm terracotta-brick paved promenade + inland land pad following the real curved coastline
  const PROM_OUTER = [
    [97.5, -22.2], [75.1, -25.4], [63.6, -26.3], [37.3, -28.6], [13.7, -29.8],
    [-13.7, -27.1], [-42.2, -29.0], [-78.9, -28.3], [-103.5, -27.7],
    [-122.9, -26.6], [-152.0, -23.8], [-179.1, -14.4], [-205.7, -2.2],
    [-256.3, 39.6], [-289.0, 68.9], [-333.5, 103.9], [-361.9, 128.7],
  ];
  // Tightly tailored promenade + shophouse + Pak Tai Temple Playground apron (grounds Public Toilet, tree_782 & banyan cleanly!)
  const landPoly = [
    ...PROM_OUTER,
    [-395.0, 126.0], [-436.0, 74.0], [-443.0, 44.0], [-444.0, 16.0], [-444.0, -24.0],
    [-410.0, -39.0], [-366.0, -28.0], [-348.0, 18.0], [-292.0, -8.0], [-242.0, -24.0],
    [-214.0, -33.0], [-158.0, -56.0], [-92.0, -63.0], [20.0, -67.0], [97.5, -60.0],
  ];
  poly(groundGroup, m.paver, landPoly, QUAY_Y - 0.02, 0.16);
  // Under-apron concrete skirt so no gap ever shows at map edges
  poly(groundGroup, m.concrete, landPoly, QUAY_Y - 0.55, 0.1, true);

  // =========================================================================
  // 2. CURVED PRAYA STREET & SAN HING PRAYA STREET 3-STOREY PASTEL TONG LAU SHOPHOUSES
  // Lined continuously behind the brick promenade from Public Pier (x=+90) past Ferry Pier to x=-210!
  // =========================================================================
  const awnings = [m.awningRed, m.awningBlue, m.awningGreen, m.awningYellow];

  // Helper: construct one authentic 3-storey Cheung Chau island Tong Lau / village shophouse (real island height limit!)
  function addShophouse(cx, cz, width, depth, rotY, idx, opts = {}) {
    const f = frame(shopGroup, cx, QUAY_Y, cz, rotY);
    const floors = opts.floors ?? 3;
    const flH = 3.05;
    const h = 3.55 + (floors - 1) * flH + (idx % 3 === 0 ? 0.55 : 0);
    const wallMat = m.pastel[idx % m.pastel.length];
    const hasTileRoof = idx % 3 === 1;
    const hasBalcony = !opts.plain && idx % 4 !== 3;

    // Main masonry block (front faces +Z in local frame -> toward harbour!)
    f.box(wallMat, 0, h * 0.5, 0, width - 0.12, h, depth);
    // Roof slab & parapet
    f.box(m.roofGrey, 0, h + 0.12, 0, width - 0.16, 0.24, depth - 0.16);
    f.box(wallMat, 0, h + 0.45, depth * 0.5 - 0.16, width - 0.12, 0.66, 0.28);
    f.box(wallMat, 0, h + 0.40, -depth * 0.5 + 0.16, width - 0.12, 0.56, 0.26);

    // Classic Cheung Chau pitched orange ceramic-tile parapet eave (praya_2018_01.jpg)
    if (hasTileRoof) {
      f.box(m.roofOrangeTile, 0, h + 0.58, depth * 0.5 + 0.28, width - 0.04, 0.32, 0.88, 0);
    }
    // Lightweight metal rooftop shade pergola (seen across every roof in praya_2026.jpg & aerial_pier_east.png!)
    if (!map && idx % 2 === 0) {
      const py = h + 1.85;
      f.box(m.roofGrey, 0, py, -0.4, width * 0.84, 0.10, depth * 0.68);
      for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
          f.tube(m.steel, sx * width * 0.38, h + 0.96, -0.4 + sz * depth * 0.30, 0.045, 1.75);
        }
      }
    }

    // Ground floor open shopfront recess + glass display + colorful striped/solid canvas awning
    f.box(m.glassWarm, 0, 1.55, depth * 0.5 + 0.02, width * 0.82, 2.75, 0.10);
    // Shopfront structural piers flanking opening
    for (const sx of [-1, 1]) {
      f.box(wallMat, sx * (width * 0.45), 1.82, depth * 0.5 + 0.06, width * 0.10, 3.64, 0.24);
    }
    if (!opts.noAwning) {
      const awMat = awnings[idx % awnings.length];
      // Sloped canvas awning projecting out over Praya Street promenade
      const awD = 2.45;
      const p0 = f.pt(-width * 0.48, 3.32, depth * 0.5 + 0.05);
      const p1 = f.pt(width * 0.48, 3.32, depth * 0.5 + 0.05);
      const p2 = f.pt(width * 0.48, 2.52, depth * 0.5 + awD);
      const p3 = f.pt(-width * 0.48, 2.52, depth * 0.5 + awD);
      quad(shopGroup, awMat, p0, p1, p2, p3, [[0, 0], [1, 0], [1, 1], [0, 1]]);
      f.box(awMat, 0, 2.38, depth * 0.5 + awD, width * 0.96, 0.30, 0.05); // valance skirt
      if (!map) {
        // Supporting steel awning poles
        for (const sx of [-1, 1]) {
          f.tube(m.steel, sx * width * 0.44, 1.25, depth * 0.5 + awD - 0.12, 0.035, 2.5);
        }
        // Night warm shopfront awning glow
        const wp = f.pt(0, 2.85, depth * 0.5 + 0.95);
        box(nightGroup, m.lampWarm, wp.x, wp.y, wp.z, width * 0.55, 0.12, 0.22, rotY);
      }
    }

    // Upper floor cantilevered balconies, iron grilles & aluminum-framed windows
    const nWin = Math.max(2, Math.round(width / 2.6));
    for (let fl = 1; fl < floors; fl++) {
      const fy = 3.65 + (fl - 1) * flH;
      if (hasBalcony) {
        // Cantilevered concrete balcony deck
        f.box(m.concrete, 0, fy + 0.08, depth * 0.5 + 0.58, width * 0.88, 0.16, 1.15);
        // Balcony parapet / dark iron railing
        f.box(wallMat, 0, fy + 0.52, depth * 0.5 + 1.12, width * 0.88, 0.78, 0.12);
        if (!map) {
          f.box(m.darkSteel, 0, fy + 1.02, depth * 0.5 + 1.12, width * 0.88, 0.06, 0.06);
        }
      }
      // Windows across facade (+Z front and -Z rear so back never looks blank!)
      for (let wi = 0; wi < nWin; wi++) {
        const wx = -width * 0.34 + (nWin > 1 ? (wi / (nWin - 1)) * width * 0.68 : 0);
        f.box(m.glassWarm, wx, fy + 1.65, depth * 0.5 + 0.05, 1.28, 1.48, 0.08);
        f.box(m.pierCream, wx, fy + 2.42, depth * 0.5 + 0.14, 1.42, 0.12, 0.24); // window sunhood
        if (!map) {
          f.box(m.glassWarm, wx, fy + 1.65, -depth * 0.5 - 0.05, 1.15, 1.32, 0.08); // back facade windows!
          if ((wi + fl + idx) % 3 === 0) {
            // Window-mounted AC unit
            f.box(m.pierCream, wx + 0.42, fy + 1.08, depth * 0.5 + 0.28, 0.56, 0.42, 0.42);
          }
        }
      }
    }

    // Verified permanent parapet sign on San Hing Praya St ("蔡昇記" photographed in praya_2019.jpg!)
    if (opts.signText) {
      f.sign(opts.signText, 0, h + 0.52, depth * 0.5 + 0.04, Math.min(width * 0.72, 4.4), 0.78, {
        bg: "#f4efe0", ink: "#241d18", serif: true,
      });
    }
  }

  // Place continuous curved frontage of shophouses along Praya St & San Hing Praya St (exact strip between promenade & San Hing St!)
  const SH_SEGMENTS = [
    // South of Ferry Pier Square (Praya Street, x=+88 .. +22, z ≈ -48)
    { a: [88, -46], b: [22, -49], depth: 11.5, n: 9 },
    // Ferry Pier Square setback (open piazza behind Ferry Pier with shade banyan tree, aerial_pier_east.png!)
    { a: [14, -56], b: [-14, -56], depth: 10.5, n: 4, setback: true },
    // North of Ferry Pier along San Hing Praya Street (x=-18 .. -152, z ≈ -47 .. -41)
    { a: [-18, -49], b: [-92, -47], depth: 11.5, n: 10, caiIdx: 2 },
    { a: [-95, -47], b: [-156, -40], depth: 11.5, n: 8 },
    // Curve into Pak She Praya Road (x=-160 .. -218, z curving from -38 to -16)
    { a: [-160, -37], b: [-216, -15], depth: 11.0, n: 8 },
  ];
  let shopCounter = 0;
  for (const seg of SH_SEGMENTS) {
    const dx = seg.b[0] - seg.a[0], dz = seg.b[1] - seg.a[1];
    const totalLen = Math.hypot(dx, dz);
    // Outward normal toward harbour (+Z / +X+Z)
    const dirX = dx / totalLen, dirZ = dz / totalLen;
    // If traversing from +X to -X (dirX < 0), harbour (+Z) is to the RIGHT -> rotY = Math.atan2(dirZ, -dirX)
    const rotY = Math.atan2(-dirZ, -dirX);
    const slotW = totalLen / seg.n;
    for (let i = 0; i < seg.n; i++) {
      const t = (i + 0.5) / seg.n;
      const cx = mix(seg.a[0], seg.b[0], t);
      const cz = mix(seg.a[1], seg.b[1], t);
      // Offset center slightly inland so front facade sits cleanly at the promenade back edge
      const nx = -dirZ, nz = dirX; // toward -Z inland when dirX < 0
      const signX = nz < 0 ? 1 : -1;
      const bx = cx + nx * signX * (seg.depth * 0.5);
      const bz = cz + nz * signX * (seg.depth * 0.5);
      const signText = seg.caiIdx === i ? ["蔡昇記"] : null;
      addShophouse(bx, bz, slotW - 0.16, seg.depth, rotY, shopCounter++, {
        signText,
        noAwning: !!seg.setback,
      });
    }
  }

  // Exact OSM-mapped 3-storey village / seafood shophouse blocks along Pak She Praya Road
  // rotY = +0.70 aligns local +X parallel to Pak She Praya Rd and local +Z facing straight SW over Cheung Chau Typhoon Shelter!
  const PAK_SHE_BLOCKS = [
    [-236.0, 2.5, 23.0, 10.6, 0.70],
    [-254.0, 17.8, 22.8, 10.6, 0.70],
    [-271.5, 32.8, 22.4, 10.4, 0.70],
    [-290.5, 48.2, 23.8, 10.4, 0.70],
    [-311.5, 65.5, 23.8, 10.4, 0.70],
    [-332.5, 83.2, 23.4, 10.2, 0.70],
    // Second inland row along San Pak She Street behind Pak She Praya Road (exact OSM grid!)
    [-248.0, -11.5, 22.0, 10.2, 0.70],
    [-267.0, 4.5, 22.0, 10.2, 0.70],
    [-286.0, 20.0, 23.0, 10.2, 0.70],
    [-306.5, 36.8, 23.4, 10.2, 0.70],
    [-327.0, 53.5, 23.4, 10.2, 0.70],
    [-346.5, 69.5, 22.5, 10.0, 0.70],
  ];
  for (let i = 0; i < PAK_SHE_BLOCKS.length; i++) {
    const [cx, cz, w, d, rot] = PAK_SHE_BLOCKS[i];
    const isFront = i < 6;
    const sub = 3;
    const sw = w / sub;
    const cosR = Math.cos(rot), sinR = Math.sin(rot);
    for (let j = 0; j < sub; j++) {
      const off = (j - (sub - 1) * 0.5) * sw;
      addShophouse(cx + cosR * off, cz - sinR * off, sw - 0.14, d, rot, shopCounter++, {
        floors: 3,
        noAwning: !isFront,
        plain: !isFront,
      });
    }
  }

  // Verified Permanent Hong Kong Bilingual Street Signs on Twin Galvanized Poles (praya_2026.jpg & praya_shelter_1.jpg)
  const STREET_SIGNS = [
    ["San Hing Praya Street", "新興海傍街", -54.0, -30.5, 0.08],
    ["San Hing Praya Street", "新興海傍街", -142.0, -26.5, 0.25],
    ["Pak She Praya Road", "北社海傍路", -278.0, 56.5, 0.70],
    ["Praya Street", "海傍街", 44.0, -30.2, -0.05],
  ];
  for (const [en, zh, sx, sz, ang] of STREET_SIGNS) {
    const sf = frame(seawallGroup, sx, QUAY_Y, sz, ang);
    sf.tube(m.steel, -0.42, 1.38, 0, 0.045, 2.76);
    sf.tube(m.steel, 0.42, 1.38, 0, 0.045, 2.76);
    sf.sign([en, zh], 0, 2.48, 0.05, 1.48, 0.56, { hex: true, ink: "#191c1e", subInk: "#191c1e", doubleSide: true });
  }

  // =========================================================================
  // 3. COASTAL SHADE TREES ALONG PRAYA STREET & FERRY PIER SQUARE (aerial_pier_east.png & praya_2026.jpg)
  // =========================================================================
  const TREES = [
    [6.5, -50.2, 8.2, 4.2], [-22.5, -31.8, 7.2, 3.6], [-48.5, -31.5, 7.8, 3.8],
    [-76.0, -31.0, 7.4, 3.5], [-108.0, -30.2, 7.6, 3.7], [-140.0, -27.5, 7.0, 3.4],
    [-172.0, -18.5, 7.5, 3.6], [-202.0, -6.5, 7.2, 3.5], [-244.0, 27.5, 7.6, 3.7],
    [-280.0, 59.0, 7.4, 3.6], [-324.0, 94.5, 7.8, 3.9], [36.0, -31.5, 7.2, 3.4],
    [52.5, -30.5, 6.8, 3.2],
  ];
  TREES.forEach(([x, z, h, r], i) => addTree(x, QUAY_Y, z, h, r, 300 + i));

  // =========================================================================
  // 4. CHEUNG CHAU TYPHOON SHELTER FLEET: 24 SCULPTED SAMPANS + 7 TIMBER FISHING TRAWLERS
  // Verified from aerial_praya_mid.png, cc_panoramio_1.jpg, boats_shelter.jpg, approach.jpg!
  // =========================================================================
  const SAMPANS = [
    // Clustered moored sampans along San Hing Praya Street seawall (north of Ferry Pier)
    [-34, -14, 0.22, 0], [-42, -16, 0.14, 1], [-50, -12, -0.18, 2], [-58, -16, 0.30, 3],
    [-68, -14, 0.08, 4], [-78, -15, -0.12, 0], [-88, -12, 0.25, 1], [-98, -16, 0.10, 2],
    [-112, -13, -0.22, 3], [-126, -11, 0.18, 0], [-142, -8, 0.35, 1], [-158, -2, 0.42, 4],
    [-175, 6, 0.55, 2], [-192, 16, 0.62, 0], [-212, 30, 0.72, 3], [-234, 48, 0.76, 1],
    [-256, 66, 0.74, 2], [-278, 84, 0.78, 0], [-302, 102, 0.75, 4], [-326, 120, 0.72, 1],
    // Sampans & kaidos near Public Pier and inner Typhoon Shelter
    [42, -6, -0.15, 0], [48, 12, 0.20, 2], [82, -4, -0.25, 1], [86, 14, 0.15, 3],
  ];
  const sampanMats = [m.sampanGreen, m.sampanBlue, m.sampanRed, m.sampanTeal, m.sampanWood];

  if (map) {
    // Lightweight far silhouettes (ZERO close/ factory calls in map tier!)
    for (const [bx, bz, ang, ci] of SAMPANS) {
      box(boatGroup, sampanMats[ci], bx, WATER_Y + 0.32, bz, 1.8, 0.68, 5.4, ang);
    }
  } else {
    // 24x Blender makeSampanHull sculpted wooden sampans (identical count in mapExterior & viewer!)
    const hullGeo = window.makeSampanHull(T);
    // Group by hull paint material using 5 InstancedMeshes whose total count === 24
    const byMat = sampanMats.map(() => []);
    const tmp = new T.Object3D();
    for (let i = 0; i < SAMPANS.length; i++) {
      const [bx, bz, ang, ci] = SAMPANS[i];
      tmp.position.set(bx, WATER_Y + 0.04, bz);
      tmp.rotation.set(0, ang, 0);
      const sc = 0.94 + (i % 4) * 0.06;
      tmp.scale.set(sc, sc, sc);
      tmp.updateMatrix();
      byMat[ci].push(tmp.matrix.clone());
      // Canvas shade canopy over half of the sampans (cc_panoramio_1.jpg & boats_shelter.jpg)
      if (i % 2 === 0) {
        const sf = frame(boatGroup, bx, WATER_Y + 0.55, bz, ang);
        const tarp = i % 4 === 0 ? m.tarpGreen : m.tarpBlue;
        sf.box(tarp, 0, 1.18, 0.25, 1.72, 0.06, 2.65);
        for (const px of [-0.78, 0.78]) {
          for (const pz of [-0.92, 1.38]) {
            sf.tube(m.steel, px, 0.58, pz, 0.028, 1.18);
          }
        }
      }
    }
    byMat.forEach((mats, ci) => {
      if (!mats.length) return;
      const im = new T.InstancedMesh(hullGeo, sampanMats[ci], mats.length);
      mats.forEach((mtx, j) => im.setMatrixAt(j, mtx));
      im.instanceMatrix.needsUpdate = true;
      im.castShadow = true;
      im.receiveShadow = true;
      boatGroup.add(im);
    });
  }

  // 7 Iconic Cheung Chau Wooden Fishing Trawlers moored in outer Typhoon Shelter (approach.jpg & pier_2026.jpg)
  const TRAWLERS = [
    [-55, 58, 0.35, 18.5, 5.0, m.ferryTeal, m.trawlerHull],
    [-76, 66, 0.30, 17.0, 4.7, m.sampanBlue, m.trawlerWood],
    [-112, 48, 0.42, 19.5, 5.2, m.sampanGreen, m.trawlerHull],
    [-136, 58, 0.38, 16.5, 4.6, m.ferryWhite, m.sampanRed],
    [-178, 72, 0.55, 19.0, 5.1, m.sampanBlue, m.trawlerHull],
    [-215, 92, 0.62, 17.5, 4.8, m.ferryTeal, m.trawlerWood],
    [36, 46, -0.25, 16.8, 4.7, m.sampanGreen, m.trawlerHull],
  ];
  for (const [tx, tz, ang, len, beamW, cabMat, hullMat] of TRAWLERS) {
    const tf = frame(boatGroup, tx, WATER_Y, tz, ang);
    const hw = beamW * 0.5, zMid = len * 0.26, zBow = len * 0.56, zStern = -len * 0.44;
    // Main hull midbody + smoothly tapered upswept prow (replaces boxy barge bow!)
    tf.box(hullMat, 0, 0.62, (zStern + zMid) * 0.5, beamW, 1.85, zMid - zStern);
    tf.box(m.pierCream, 0, 1.66, (zStern + zMid) * 0.5, beamW + 0.14, 0.34, zMid - zStern + 0.1);
    const pBow = (y0, y1, wA, wB, mat) => {
      const a0 = tf.pt(-wA, y0, zMid), a1 = tf.pt(wA, y0, zMid), a2 = tf.pt(wB, y0 + 0.32, zBow), a3 = tf.pt(-wB, y0 + 0.32, zBow);
      const b0 = tf.pt(-wA, y1, zMid), b1 = tf.pt(wA, y1, zMid), b2 = tf.pt(wB, y1 + 0.52, zBow + 0.45), b3 = tf.pt(-wB, y1 + 0.52, zBow + 0.45);
      quad(boatGroup, mat, a0, a3, b3, b0);
      quad(boatGroup, mat, a1, b1, b2, a2);
      quad(boatGroup, mat, a3, a2, b2, b3);
      quad(boatGroup, mat, b0, b3, b2, b1);
    };
    pBow(-0.30, 1.50, hw, 0.18, hullMat);
    pBow(1.50, 1.86, hw + 0.07, 0.22, m.pierCream);
    tf.box(m.trawlerWood, 0, 1.52, -len * 0.08, beamW - 0.3, 0.14, len * 0.68);
    // Two-level painted timber deckhouse & pilothouse cabin
    tf.box(cabMat, 0, 2.55, -len * 0.14, beamW * 0.72, 1.90, len * 0.40);
    tf.box(m.ferryWhite, 0, 3.98, -len * 0.04, beamW * 0.54, 1.25, len * 0.20);
    tf.box(m.glass, 0, 4.08, len * 0.065, beamW * 0.46, 0.56, 0.08);
    // Iconic twin A-frame trawling outrigger derricks & central mast (pier_2026.jpg & approach.jpg)
    tf.tube(m.steel, 0, 5.8, len * 0.08, 0.085, 5.0);
    tf.beam(m.trawlerWood, [-beamW * 0.34, 2.1, len * 0.14], [0, 7.1, len * 0.22], 0.10, 0.10);
    tf.beam(m.trawlerWood, [beamW * 0.34, 2.1, len * 0.14], [0, 7.1, len * 0.22], 0.10, 0.10);
    if (!map) {
      // Green waterproof tarpaulin stretched over working aft deck + red fishing flag (pier_2026.jpg!)
      tf.box(m.tarpGreen, 0, 3.72, -len * 0.28, beamW * 0.80, 0.10, len * 0.26);
      tf.box(m.templeRed, 0, 5.85, -len * 0.38, 0.05, 0.68, 1.05);
      tf.tube(m.steel, 0, 4.95, -len * 0.42, 0.03, 2.5);
      // Black rubber tyre fenders along hull flanks
      for (const fz of [-len * 0.25, 0, len * 0.18]) {
        for (const sx of [-1, 1]) {
          tf.tube(m.fenderDark, sx * (beamW * 0.52), 1.02, fz, 0.30, 0.16, [0, 0, Math.PI / 2]);
        }
      }
      // Warm night masthead / cabin glow
      const np = tf.pt(0, 4.0, 0);
      box(nightGroup, m.lampWarm, np.x, np.y, np.z, 0.45, 0.45, 0.45);
    }
  }
};
