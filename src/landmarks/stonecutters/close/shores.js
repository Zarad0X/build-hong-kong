// East (Stonecutters Island / Container Terminal 8 West) & West (Tsing Yi South / CT9 & Oil Depots)
// tower bases, OSM-aligned marine seawalls with 3-tier sloping concrete armour blocks,
// Kwai Chung Control Station, sea-facing STS cranes (with boomed-up profiles), detailed RTGs,
// slender lattice floodlight towers, dense corrugated container stacks, West Tsing Yi white oil tanks,
// weathered roads/paving, roadside concrete jersey blocks & dense Container Port Road South trees.
window.stonecuttersShores = kit => {
  const {
    T, hk, detail, onMap, spec, surf,
    shores, portContext,
    m, mat, v, pi, tau, cube, cylGeo, box, beam, face, inst, addMesh
  } = kit;

  const rng = hk.rng(20240630);
  const P = window.HK_PROPS;
  // Mix 8-tri octahedra & 36-tri dodecahedra for thick 3-tier armour-block seawalls within budget
  const armourGeo = new T.OctahedronGeometry(1, 0);
  const rockGeo = new T.DodecahedronGeometry(1, 0);
  const wheelGeo = new T.CylinderGeometry(1, 1, 1, 10);
  wheelGeo.rotateX(pi / 2);
  const tankCylGeo = new T.CylinderGeometry(1, 1, 1, 28);
  const tankRoofGeo = new T.ConeGeometry(1, 1, 28);
  const mastPts = [];

  function fillPoly(parent, material, poly, y) {
    const pts2 = poly.map(([x, z]) => new T.Vector2(x, -z));
    const tris = T.ShapeUtils.triangulateShape(pts2, []);
    for (const tri of tris) {
      const ps = tri.map(i => v(poly[i][0], y, poly[i][1]));
      const cross = ps[1].clone().sub(ps[0]).cross(ps[2].clone().sub(ps[0]));
      face(parent, material, ps, ps.map(q => [q.x * 0.08, q.z * 0.08]), cross.y < 0);
    }
  }

  // Helper: seawall face + coping + thick 3-tier sloping concrete armour-block embankment (ref: 16.jpg & 09.jpg)
  function seawallEdge(parent, pts, yBot, yTop, withRiprap = false, withBollards = false) {
    for (let i = 0; i < pts.length - 1; i++) {
      const [x0, z0] = pts[i], [x1, z1] = pts[i + 1];
      const dx = x1 - x0, dz = z1 - z0, len = Math.hypot(dx, dz);
      if (len < 0.5) continue;
      const nx = dz / len, nz = -dx / len; // outward toward water
      const wall = [v(x0, yBot, z0), v(x1, yBot, z1), v(x1, yTop, z1), v(x0, yTop, z0)];
      const n = wall[1].clone().sub(wall[0]).cross(wall[2].clone().sub(wall[0]));
      face(parent, m.seawall, wall, null, n.x * nx + n.z * nz < 0);
      beam(parent, m.concreteDark, v(x0 - nx * 0.65, yTop + 0.06, z0 - nz * 0.65), v(x1 - nx * 0.65, yTop + 0.06, z1 - nz * 0.65), 1.45, 0.36);
      if (withRiprap) {
        // Thick 3-tier sloping interlocking concrete armour-block / tetrapod seawall extending 1..6.6 m seaward!
        const steps = Math.max(2, Math.floor(len / 3.0));
        for (let k = 0; k <= steps; k++) {
          const t = k / steps;
          const bx = x0 + dx * t, bz = z0 + dz * t;
          for (let row = 0; row < 3; row++) {
            const out = 1.2 + row * 2.15 + rng() * 1.1;
            const yH = row === 0 ? 1.65 : (row === 1 ? 1.02 : 0.42);
            const sx = 1.45 + rng() * 1.05, sy = 1.15 + rng() * 0.55, sz = 1.40 + rng() * 1.0;
            const gUse = (row === 0 && k % 2 === 0) ? rockGeo : armourGeo;
            inst(parent, surf.riprapMat, gUse, v(bx + nx * out + (rng() - 0.5) * 1.1, yH, bz + nz * out + (rng() - 0.5) * 1.1), v(sx, sy, sz), rng() * tau);
          }
        }
      }
      if (withBollards) {
        const bCount = Math.max(1, Math.floor(len / 14));
        for (let k = 1; k < bCount; k++) {
          const t = k / bCount;
          const bx = x0 + dx * t, bz = z0 + dz * t;
          box(parent, m.darkMetal, bx - nx * 0.9, yTop + 0.36, bz - nz * 0.9, 0.52, 0.46, 0.52);
          box(parent, m.darkMetal, bx + nx * 0.28, yTop - 0.85, bz + nz * 0.28, 0.48, 1.35, 0.55, Math.atan2(dx, dz));
        }
      }
    }
  }

  // Helper: Detailed Ship-to-Shore (STS) Container Gantry Crane (ref: 01.jpg, 05.jpg, 09.jpg, 10.jpg)
  // Supports both working horizontal outreach boom AND raised 74° boom-up silhouette!
  // Local +X points out over the water berth; local Z runs along quay rails.
  function addSTSCrane(x, z, yaw, paintMat, boomUp = false) {
    const g = new T.Group();
    g.position.set(x, 2.35, z);
    g.rotation.y = yaw;
    portContext.add(g);
    const localBox = (mat0, lx, ly, lz, w, h, d, r = 0) => box(g, mat0, lx, ly, lz, w, h, d, r);
    const localBeam = (mat0, a, b, rx, rz = rx) => beam(g, mat0, a, b, rx, rz);
    const cabinWhite = surf.controlWhite;
    // Lower bogie sill beams & wheel sets on quay crane rails
    for (const sx of [-12.5, 12.5]) {
      localBox(paintMat, sx, 0.95, 0, 1.55, 1.65, 22.0);
      localBox(m.darkMetal, sx, 0.28, 0, 1.15, 0.56, 23.4);
    }
    // 4 tapered portal legs + cross-bracing
    for (const sx of [-12.5, 12.5]) {
      for (const sz of [-8.0, 8.0]) {
        localBeam(paintMat, v(sx, 1.5, sz), v(sx * 0.72, 33.5, sz * 0.82), 1.05, 1.05);
      }
      localBeam(paintMat, v(sx, 14.5, -7.4), v(sx * 0.78, 32.5, 6.8), 0.48, 0.48);
      localBeam(paintMat, v(sx, 14.5, 7.4), v(sx * 0.78, 32.5, -6.8), 0.48, 0.48);
      localBeam(paintMat, v(sx, 14.5, -7.4), v(sx, 14.5, 7.4), 0.72, 0.72);
    }
    for (const sz of [-7.4, 7.4]) localBeam(paintMat, v(-11.2, 14.5, sz), v(11.2, 14.5, sz), 1.15, 0.95);
    for (const sz of [-6.5, 6.5]) localBeam(paintMat, v(-10.5, 33.0, sz), v(10.5, 33.0, sz), 1.25, 1.10);
    // Upper A-frame apex pylon rising to y = 52 m
    for (const sz of [-6.4, 6.4]) {
      localBeam(paintMat, v(-9.0, 33.2, sz), v(0.0, 52.5, sz * 0.72), 0.95, 0.95);
      localBeam(paintMat, v(9.0, 33.2, sz), v(0.0, 52.5, sz * 0.72), 0.95, 0.95);
      // Mid-pylon horizontal tie
      localBeam(paintMat, v(-4.5, 42.8, sz * 0.86), v(4.5, 42.8, sz * 0.86), 0.52, 0.52);
    }
    localBeam(paintMat, v(0, 52.5, -4.8), v(0, 52.5, 4.8), 1.15, 1.15);
    // Detailed machinery house on upper boom girder (with dark ventilation bands & roof rail)
    localBox(cabinWhite, -3.5, 36.6, 0, 12.6, 5.2, 9.0);
    localBox(m.darkMetal, -3.5, 37.8, 4.55, 8.2, 1.2, 0.14);
    localBox(m.darkMetal, -3.5, 37.8, -4.55, 8.2, 1.2, 0.14);
    localBox(m.darkMetal, -3.5, 39.4, 0, 12.2, 0.25, 8.6);
    // Backreach girder (-X to -23 m)
    for (const sz of [-3.6, 3.6]) {
      localBeam(paintMat, v(-23.0, 33.6, sz), v(10.5, 33.8, sz), 0.92, 1.15);
      localBeam(m.darkMetal, v(0, 52.5, sz * 1.15), v(-21.5, 33.8, sz), 0.28, 0.28);
    }
    for (let bx = -20; bx <= 8; bx += 7.0) localBox(paintMat, bx, 33.8, 0, 0.42, 0.55, 7.6);

    if (boomUp) {
      // Raised waterside boom at 74° (iconic tall double-tower silhouette seen in 01.jpg & 05.jpg!)
      const pStartX = 10.5, pStartY = 33.8, boomLen = 40.0, ang = 1.28; // ~73.3°
      const ex = pStartX + Math.cos(ang) * boomLen, ey = pStartY + Math.sin(ang) * boomLen;
      for (const sz of [-3.5, 3.5]) {
        localBeam(paintMat, v(pStartX, pStartY, sz), v(ex, ey, sz * 0.85), 0.92, 1.10);
        // Tension stay to apex
        localBeam(m.darkMetal, v(0, 52.5, sz * 1.15), v(pStartX + Math.cos(ang) * 26, pStartY + Math.sin(ang) * 26, sz * 0.9), 0.26, 0.26);
      }
      // Cross-lacing & X-truss ties along raised boom
      for (let k = 1; k <= 6; k++) {
        const t = k / 6.0;
        const bx = pStartX + Math.cos(ang) * boomLen * t, by = pStartY + Math.sin(ang) * boomLen * t;
        localBeam(paintMat, v(bx, by, -3.4), v(bx, by, 3.4), 0.45, 0.45);
        if (k < 6) {
          const t2 = (k + 1) / 6.0;
          const bx2 = pStartX + Math.cos(ang) * boomLen * t2, by2 = pStartY + Math.sin(ang) * boomLen * t2;
          localBeam(paintMat, v(bx, by, -3.3), v(bx2, by2, 3.3), 0.28, 0.28);
        }
      }
    } else {
      // Horizontal working outreach waterside boom (+X to +48 m) with truss cross-lacing, trolley cab & spreader
      for (const sz of [-3.6, 3.6]) {
        localBeam(paintMat, v(10.5, 33.8, sz), v(48.0, 34.6, sz), 0.92, 1.22);
        localBeam(m.darkMetal, v(0, 52.5, sz * 1.15), v(42.0, 35.0, sz), 0.28, 0.28);
        localBeam(m.darkMetal, v(0, 52.5, sz * 1.15), v(24.5, 34.4, sz), 0.24, 0.24);
      }
      for (let bx = 14; bx <= 46; bx += 6.4) {
        localBox(paintMat, bx, 34.4, 0, 0.44, 0.56, 7.6);
        if (bx + 6.4 <= 46) localBeam(paintMat, v(bx, 34.5, -3.4), v(bx + 6.4, 34.6, 3.4), 0.26, 0.26);
      }
      // Trolley + glazed operator cab + hoist cables + yellow/orange container spreader
      localBox(m.darkMetal, 24.0, 32.2, 0, 4.2, 1.6, 6.2);
      localBox(cabinWhite, 24.0, 30.2, 0.8, 2.4, 2.0, 2.2);
      localBox(surf.controlGlass, 24.0, 29.9, 0.8, 2.5, 1.1, 2.3);
      for (const sz of [-1.8, 1.8]) localBeam(m.darkMetal, v(24.0, 31.6, sz), v(24.0, 19.8, sz), 0.09, 0.09);
      localBox(surf.rtgRed, 24.0, 19.5, 0, 2.6, 0.72, 10.6);
    }
  }

  // Helper: Detailed Rubber-Tyred Gantry (RTG) Yard Crane with rubber wheels, diagonal bracing, glazed cab & spreader
  function addRTGCrane(x, z, yaw) {
    const g = new T.Group();
    g.position.set(x, 2.35, z);
    g.rotation.y = yaw;
    portContext.add(g);
    const h = 18.2, spanZ = 20.4;
    for (const sz of [-spanZ / 2, spanZ / 2]) {
      // Lower sill beam + 4 realistic rubber-tyred bogie wheels touching concrete!
      box(g, surf.rtgRed, 0, 1.55, sz, 7.6, 1.05, 1.15);
      for (const wx of [-3.1, -1.6, 1.6, 3.1]) {
        inst(g, m.darkMetal, wheelGeo, v(wx, 0.72, sz), v(0.72, 0.72, 0.65));
      }
      // Diesel generator pack on one sill
      if (sz < 0) box(g, surf.controlWhite, 0, 2.65, sz, 3.4, 1.35, 1.35);
      // Tapered A-frame steel legs + horizontal & diagonal X-bracing
      beam(g, surf.rtgRed, v(-3.0, 1.9, sz), v(-1.15, h, sz), 0.62, 0.62);
      beam(g, surf.rtgRed, v(3.0, 1.9, sz), v(1.15, h, sz), 0.62, 0.62);
      beam(g, surf.rtgRed, v(-2.1, 9.8, sz), v(2.1, 9.8, sz), 0.36, 0.36);
      beam(g, surf.rtgRed, v(-2.5, 5.5, sz), v(1.6, 14.0, sz), 0.24, 0.24);
      beam(g, surf.rtgRed, v(2.5, 5.5, sz), v(-1.6, 14.0, sz), 0.24, 0.24);
    }
    // Twin top girder beams + walkway railings + trolley + glazed operator cab + suspended spreader
    for (const sx of [-1.15, 1.15]) {
      box(g, surf.rtgRed, sx, h, 0, 0.68, 1.45, spanZ + 2.2);
      box(g, m.rail, sx * 1.45, h + 1.15, 0, 0.06, 0.06, spanZ + 1.4);
    }
    box(g, m.darkMetal, 0, h + 0.95, 2.2, 2.8, 0.75, 3.6);
    box(g, surf.controlWhite, 0, h - 1.5, 2.2, 2.2, 1.85, 2.2);
    box(g, surf.controlGlass, 0, h - 1.55, 2.2, 2.3, 1.0, 2.3);
    for (const sx of [-0.7, 0.7]) beam(g, m.darkMetal, v(sx, h - 0.8, 2.2), v(sx, 11.8, 2.2), 0.06, 0.06);
    box(g, surf.rtgRed, 0, 11.5, 2.2, 2.5, 0.55, 10.2);
  }

  // Helper: Slender Open Steel-Lattice Port Floodlight Mast Tower (ref: 05.jpg — NOT a solid white pole!)
  // Uses a dedicated non-shadow-casting head frame so no floating oval shadow smudges the apron in 05-r2!
  const mastHeadGroup = new T.Group();
  mastHeadGroup.name = "port_flood_heads";
  portContext.add(mastHeadGroup);
  function addFloodMast(x, z, height = 33) {
    box(portContext, m.concreteDark, x, 2.75, z, 2.2, 0.95, 2.2);
    // 4 slender corner lattice chords tapering from 0.85 m square at base to 0.36 m at top
    const b0 = 0.62, b1 = 0.24, y0 = 3.1, y1 = 2.35 + height;
    const corners = [[-1, -1], [1, -1], [1, 1], [-1, 1]];
    for (const [cx, cz] of corners) {
      beam(portContext, surf.controlWhite, v(x + cx * b0, y0, z + cz * b0), v(x + cx * b1, y1, z + cz * b1), 0.095, 0.095);
    }
    // Horizontal & diagonal X-bracing bays every 4.5 m up the slender steel lattice
    const bays = Math.floor(height / 4.5);
    for (let k = 0; k < bays; k++) {
      const t0 = k / bays, t1 = (k + 1) / bays;
      const ya = y0 + (y1 - y0) * t0, yb = y0 + (y1 - y0) * t1;
      const ra = b0 + (b1 - b0) * t0, rb = b0 + (b1 - b0) * t1;
      for (let i = 0; i < 4; i++) {
        const [ax, az] = corners[i], [bx, bz] = corners[(i + 1) % 4];
        beam(portContext, surf.controlWhite, v(x + ax * ra, ya, z + az * ra), v(x + bx * ra, ya, z + bz * ra), 0.055, 0.055);
        beam(portContext, surf.controlWhite, v(x + ax * ra, ya, z + az * ra), v(x + bx * rb, yb, z + bz * rb), 0.045, 0.045);
      }
    }
    // Slender multi-tier floodlight lamp bank rack (castShadow=false via dedicated mesh -> zero stray blob shadow!)
    const rack = new T.Mesh(cube, surf.controlWhite);
    rack.position.set(x, y1 + 0.5, z); rack.scale.set(0.32, 1.85, 3.8); rack.castShadow = false;
    mastHeadGroup.add(rack);
    const lamps = new T.Mesh(cube, m.darkMetal);
    lamps.position.set(x, y1 + 0.45, z); lamps.scale.set(0.55, 1.45, 3.4); lamps.castShadow = false;
    mastHeadGroup.add(lamps);
    mastPts.push([x, y1 + 0.5, z]);
  }

  // Helper: Dense realistic block of stacked 40 ft corrugated weathered shipping containers
  function addContainerBlock(x0, z0, colsX, rowsZ, yaw = 0, maxTiers = 5) {
    const cLen = 12.2, cWid = 2.44, cH = 2.59;
    const gapX = 1.1, gapZ = 0.42;
    const cs = Math.cos(yaw), sn = Math.sin(yaw);
    for (let ix = 0; ix < colsX; ix++) {
      for (let iz = 0; iz < rowsZ; iz++) {
        if (rng() < 0.08) continue;
        const tiers = 2 + Math.floor(rng() * (maxTiers - 1));
        const lx = ix * (cLen + gapX), lz = iz * (cWid + gapZ);
        const wx = x0 + lx * cs - lz * sn;
        const wz = z0 + lx * sn + lz * cs;
        for (let k = 0; k < tiers; k++) {
          const cm = surf.containers[Math.floor(rng() * surf.containers.length)];
          box(shores, cm, wx, 2.35 + cH * (k + 0.5), wz, cLen, cH - 0.03, cWid, yaw);
        }
      }
    }
  }

  // Helper: Detailed tower base compound (plinth, ship-impact fender, architectural service portals with
  // recessed door frames, metal doors, & slatted side ventilation louvers visible in eye-near-r2!)
  function addTowerCompound(tx, side) {
    box(shores, m.concreteDark, tx, 2.45, 0, 26.5, 0.55, 34.0);
    const noseX = side > 0 ? 475.5 : -472.5;
    box(shores, m.seawall, noseX, 1.55, 0, 6.2, 3.1, 32.0);
    // Detailed concrete maintenance service portals recessed cleanly on +/-Z flanks of tower foot
    for (const sz of [-1, 1]) {
      // Concrete landing & steps
      box(shores, m.concreteDark, tx, 2.80, sz * 13.05, 3.4, 0.78, 1.7);
      box(shores, m.concreteDark, tx, 2.55, sz * 14.05, 3.4, 0.36, 0.7);
      // Weathered concrete portal chamber + projecting drip canopy hood
      box(shores, m.concretePier, tx, 4.45, sz * 11.90, 2.65, 2.95, 1.45);
      box(shores, m.concreteDark, tx, 5.95, sz * 12.15, 2.95, 0.24, 1.85);
      // Recessed front dark doorframe + double-leaf galvanized maintenance steel door + center mullion
      box(shores, m.slotBack, tx, 4.30, sz * 12.60, 1.62, 2.38, 0.14);
      box(shores, m.rail, tx - 0.38, 4.28, sz * 12.66, 0.68, 2.22, 0.06);
      box(shores, m.rail, tx + 0.38, 4.28, sz * 12.66, 0.68, 2.22, 0.06);
      box(shores, m.darkMetal, tx, 4.28, sz * 12.68, 0.06, 2.24, 0.07);
      // Slatted ventilation louver grilles & recessed service hatches on BOTH +/-X side faces!
      // (Clearly visible in eye-near-r2 & eye-street-r2 from 130° & 310° — NO blank grey blocks!)
      for (const sx of [-1, 1]) {
        const lx = tx + sx * 1.33;
        box(shores, m.slotBack, lx, 4.85, sz * 12.02, 0.08, 1.05, 0.92);
        for (let lv = 0; lv < 5; lv++) {
          box(shores, m.rail, lx + sx * 0.03, 4.44 + lv * 0.20, sz * 12.02, 0.05, 0.06, 0.84);
        }
        // Lower galvanized steel conduit & inspection panel box on side wall
        box(shores, m.darkMetal, lx + sx * 0.02, 3.65, sz * 12.02, 0.08, 0.68, 0.56);
        box(shores, m.rail, lx + sx * 0.05, 3.65, sz * 12.02, 0.04, 0.58, 0.46);
      }
    }
    // Galvanized perimeter security fencing around tower base compound
    const fx0 = tx - 17, fx1 = tx + 17, fz = 21.5;
    for (const sz of [-1, 1]) {
      beam(shores, m.rail, v(fx0, 4.4, sz * fz), v(fx1, 4.4, sz * fz), 0.08, 0.08);
      beam(shores, m.rail, v(fx0, 3.3, sz * fz), v(fx1, 3.3, sz * fz), 0.06, 0.06);
      for (let x = fx0; x <= fx1 + 0.1; x += 4.25) box(shores, m.rail, x, 3.45, sz * fz, 0.10, 2.1, 0.10);
    }
    hk.contact(shores, tx, 2.74, 0, 30, 38, 0.45);
    for (const off of spec.backPierOffsets) {
      hk.contact(shores, side * (spec.eastTower + off), 2.42, 0, 15, 18, 0.36);
    }
    hk.contact(shores, side * spec.eastEnd, 2.42, 15.2, 11, 12, 0.34);
    hk.contact(shores, side * spec.eastEnd, 2.42, -15.2, 11, 12, 0.34);
  }

  // ---- 1. EAST SHORE: Stonecutters Island & Container Terminal 8 West (x = +458..+842 m) ----
  const eastQuayMat = surf.makeFeatheredQuay(1, onMap);
  const eastPoly = [
    [473, 92], [531, 131], [542, 156], [660, 136], [842, 104],
    [842, -210], [528, -210], [458, -104], [473, -86]
  ];
  fillPoly(shores, eastQuayMat, eastPoly, 2.35);
  seawallEdge(shores, [[792, 112], [660, 136], [542, 156], [531, 131], [473, 92], [473, -86]], 0, 2.35, true, false);
  seawallEdge(shores, [[473, -86], [458, -104], [528, -210], [790, -210]], 0, 2.35, false, true);
  addTowerCompound(spec.eastTower, 1);

  // Kwai Chung Control Station (葵涌海上交通控制站, OSM way/448895716 at x=503.4, z=-64.1)
  // Upgraded with dark interior operations core + vertical window mullions behind translucent reflective glass!
  {
    const cx = 503.4, cz = -64.1;
    box(portContext, m.concretePier, cx, 4.9, cz, 18.5, 5.1, 19.5);
    box(portContext, m.concreteDark, cx, 7.65, cz, 19.2, 0.45, 20.2);
    inst(portContext, surf.controlWhite, cylGeo, v(cx, 16.2, cz), v(4.4, 17.5, 4.4));
    inst(portContext, m.concreteDark, cylGeo, v(cx, 24.4, cz), v(6.8, 1.2, 6.8));
    // Dark recessed operations interior core + 12 crisp vertical mullions behind translucent controlGlass!
    inst(portContext, m.slotBack, cylGeo, v(cx, 26.8, cz), v(5.4, 3.5, 5.4));
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * tau;
      box(portContext, m.darkMetal, cx + Math.cos(a) * 6.38, 26.8, cz + Math.sin(a) * 6.38, 0.18, 3.6, 0.18, -a);
    }
    const ctrlGlass = new T.Mesh(new T.CylinderGeometry(6.42, 6.42, 3.55, 24, 1, true), surf.controlGlass);
    ctrlGlass.position.set(cx, 26.8, cz);
    portContext.add(ctrlGlass);
    inst(portContext, surf.controlWhite, cylGeo, v(cx, 29.2, cz), v(7.4, 1.3, 7.4));
    inst(portContext, m.rail, cylGeo, v(cx, 30.2, cz), v(7.1, 0.85, 7.1));
    beam(portContext, surf.controlWhite, v(cx, 29.8, cz), v(cx, 38.5, cz), 0.42, 0.42, cylGeo);
    box(portContext, surf.controlWhite, cx, 36.2, cz, 3.6, 0.42, 0.52);
    hk.contact(shores, cx, 2.38, cz, 23, 24, 0.42);
  }

  // Container Terminal 8 West: 2 West-berth cranes (angled out over channel) + 3 North-berth cranes
  // rotated 90° perpendicularly OUT OVER THE NORTHERN SEA (with raised boom-up profiles matching 01.jpg & 05.jpg!)
  for (const inset of [6, 31]) {
    const nx = 0.834, nz = 0.551;
    beam(shores, m.darkMetal, v(458 + nx * inset, 2.40, -104 + nz * inset), v(528 + nx * inset, 2.40, -210 + nz * inset), 0.35, 0.14);
  }
  for (const rz of [-182, -206]) {
    beam(shores, m.darkMetal, v(542, 2.40, rz), v(785, 2.40, rz), 0.35, 0.14);
  }
  addSTSCrane(486.0, -116.0, 2.56, surf.craneBlue, false);
  addSTSCrane(515.0, -160.0, 2.56, surf.craneBlue, true);
  // North sea-facing berth cranes: yaw = PI/2 -> local +X points directly (0, 0, -1) OVER THE SEA!
  addSTSCrane(574.0, -194.0, pi / 2, surf.craneBlue, true);
  addSTSCrane(642.0, -194.0, pi / 2, surf.craneBlue, false);
  addSTSCrane(712.0, -194.0, pi / 2, surf.craneBlue, false);

  // Dense multi-bay corrugated container stacks filling CT8 yard with crisp RTG aisles (ref: 05.jpg!)
  addContainerBlock(548, -78, 6, 6, 0.0, 5);
  addContainerBlock(632, -78, 6, 6, 0.0, 5);
  addContainerBlock(716, -78, 6, 6, 0.0, 4);
  addContainerBlock(562, -118, 6, 6, 0.0, 5);
  addContainerBlock(648, -118, 6, 6, 0.0, 5);
  addContainerBlock(734, -118, 5, 6, 0.0, 4);
  addContainerBlock(536, -158, 3, 5, 0.0, 4);
  addContainerBlock(585, -158, 6, 5, 0.0, 5);
  addContainerBlock(672, -158, 6, 5, 0.0, 5);
  addRTGCrane(608, -73, 0);
  addRTGCrane(696, -114, 0);
  addRTGCrane(638, -154, 0);
  // Slender steel-lattice floodlight towers (relocated well clear of Kwai Chung Control Station silhouette!)
  addFloodMast(594, -98, 34);
  addFloodMast(682, -56, 34);
  addFloodMast(762, -56, 34);
  addFloodMast(665, -142, 34);

  // South-east Stonecutters Island port container depot yards (x = 545..795, z = 56..118)
  addContainerBlock(555, 62, 5, 4, 0, 4);
  addContainerBlock(645, 62, 5, 4, 0, 4);
  addContainerBlock(730, 62, 4, 3, 0, 3);
  addContainerBlock(585, 96, 5, 3, 0, 3);
  addContainerBlock(680, 96, 5, 3, 0, 3);
  addFloodMast(590, 86, 30);
  addFloodMast(720, 86, 30);

  // ---- 2. WEST SHORE: Tsing Yi South Oil-Storage Terminals & Container Terminal 9 (x = -842..-440 m) ----
  const westQuayMat = surf.makeFeatheredQuay(-1, onMap);
  const westPoly = [
    [-470, -51], [-440, -52], [-440, -210], [-842, -210],
    [-842, 168], [-620, 192], [-567, 232], [-470, 145]
  ];
  fillPoly(shores, westQuayMat, westPoly, 2.35);
  seawallEdge(shores, [[-470, -51], [-470, 145], [-567, 232], [-620, 192], [-792, 173]], 0, 2.35, true, false);
  seawallEdge(shores, [[-440, -210], [-440, -52], [-470, -51]], 0, 2.35, false, true);
  addTowerCompound(spec.westTower, -1);

  // Container Terminal 9 (CT9) North Apron: 2 iconic MAROON-RED STS cranes, dense containers, RTG & lattice masts
  for (const rx of [-446, -471]) {
    beam(shores, m.darkMetal, v(rx, 2.40, -58), v(rx, 2.40, -206), 0.35, 0.14);
  }
  addSTSCrane(-459, -98, 0.0, surf.craneRed, false);
  addSTSCrane(-459, -158, 0.0, surf.craneRed, true);
  addContainerBlock(-595, -82, 5, 6, 0.0, 4);
  addContainerBlock(-690, -82, 6, 6, 0.0, 5);
  addContainerBlock(-788, -82, 5, 6, 0.0, 4);
  addContainerBlock(-595, -142, 5, 6, 0.0, 5);
  addContainerBlock(-695, -142, 6, 6, 0.0, 4);
  addRTGCrane(-635, -76, 0);
  addFloodMast(-512, -56, 34);
  addFloodMast(-628, -56, 34);
  addFloodMast(-745, -56, 34);

  // ---- Iconic West Tsing Yi South White Cylindrical Oil-Storage Tank Terminal (Ref: 08.jpg, 10.jpg, 12.jpg!) ----
  // Replaces manicured park lawn with authentic industrial petroleum depot (all roofs < 19 m -> terrain 0/0!).
  const oilTanks = [
    [-535, 92, 13.5, 13.2], [-578, 92, 14.8, 14.0], [-626, 94, 15.6, 14.5],
    [-678, 94, 14.2, 13.6], [-728, 96, 15.2, 14.2], [-776, 96, 12.8, 12.6],
    [-552, 138, 14.2, 13.8], [-604, 144, 15.8, 14.6], [-658, 144, 15.0, 14.0],
    [-712, 142, 13.8, 13.4], [-764, 138, 12.5, 12.4]
  ];
  // Concrete secondary containment bund walls around the oil tank depot
  box(shores, m.concreteDark, -655, 3.25, 66, 268, 1.8, 0.75);
  box(shores, m.concreteDark, -655, 3.25, 166, 260, 1.8, 0.75);
  box(shores, m.concreteDark, -512, 3.25, 116, 0.75, 1.8, 100);
  box(shores, m.concreteDark, -796, 3.25, 116, 0.75, 1.8, 100);
  box(shores, m.concreteDark, -650, 3.15, 116, 0.65, 1.6, 100);
  for (const [ox, oz, rad, h] of oilTanks) {
    // Concrete ring foundation + cylindrical weathered white steel tank wall + shallow conical roof
    inst(shores, m.concreteDark, tankCylGeo, v(ox, 2.65, oz), v(rad + 0.55, 0.65, rad + 0.55));
    inst(shores, surf.oilTankMat, tankCylGeo, v(ox, 2.90 + h * 0.5, oz), v(rad, h, rad));
    inst(shores, surf.oilTankMat, tankRoofGeo, v(ox, 2.90 + h + 0.95, oz), v(rad + 0.15, 1.9, rad + 0.15));
    // Dark steel top wind-girder rim & exterior stair/pipe riser along tank flank
    inst(shores, m.darkMetal, tankCylGeo, v(ox, 2.90 + h - 0.12, oz), v(rad + 0.16, 0.24, rad + 0.16));
    box(shores, m.darkMetal, ox + rad + 0.35, 2.90 + h * 0.5, oz, 0.65, h, 1.15);
  }
  // Narrow natural wild coastal scrub strip only along outer slope margin (NO manicured park lawn!)
  box(shores, surf.grassMat, -648, 2.40, 22, 245, 0.08, 14);
  box(shores, surf.grassMat, 676, 2.40, 28, 235, 0.08, 16);
  box(shores, surf.grassMat, 676, 2.40, -44, 235, 0.08, 9.5);

  // ---- 3. Official HK_PROPS.roadside Roads, Weathered Brick Sidewalks, Jersey Blocks & Fencing ----
  const rs = P.roadside({ hk, group: shores, seed: "stonecutters-shores" });
  const roadAsphalt = rs.asphalt({ along: "x", tone: 1.04, lane: 3.8 });
  const brickWalk = rs.bricks({ from: [0.165, 0.160, 0.152], to: [0.118, 0.115, 0.110], size: [0.22, 0.11] });

  // East: Container Port Road South (貨櫃碼頭南路, z = -28 m) — real coarse HK_PROPS.roadside asphalt & brick pavements!
  box(shores, roadAsphalt, 646, 2.38, -28, 304, 0.08, 16.2);
  box(shores, roadAsphalt, 543, 2.38, 12, 12.2, 0.08, 70);
  // Weathered brick pedestrian sidewalks along BOTH sides of Container Port Road South (ref: 03.jpg & 04.jpg!)
  box(shores, brickWalk, 668, 2.43, -17.6, 250, 0.10, 4.0);
  box(shores, brickWalk, 668, 2.43, -38.4, 250, 0.10, 4.0);
  rs.line([[496, -28], [790, -28]], { y: 2.43, color: "white", width: 0.14, dash: 3.0, gap: 5.0 });
  rs.line([[496, -35.6], [790, -35.6]], { y: 2.43, color: "yellow", width: 0.14 });
  rs.line([[496, -20.4], [790, -20.4]], { y: 2.43, color: "yellow", width: 0.14 });
  // Tubular HK pedestrian railings cleanly at kerb edge (z = -19.5 & -36.5) — ZERO blocks clipping rails!
  rs.rail([[558, -19.5], [644, -19.5]], { y: 2.47, panel: 2.4 });
  rs.rail([[558, -36.5], [644, -36.5]], { y: 2.47, panel: 2.4 });
  for (const rz of [-19.5, -36.5]) {
    beam(shores, m.rail, v(644, 3.44, rz), v(790, 3.44, rz), 0.08, 0.08);
    beam(shores, m.rail, v(644, 3.00, rz), v(790, 3.00, rz), 0.06, 0.06);
    for (let x = 650; x <= 790; x += 6) box(shores, m.rail, x, 2.98, rz, 0.08, 1.04, 0.08);
  }
  // Neat row of chamfered precast concrete New Jersey barrier blocks along verge (ref: 03.jpg, cleanly at z=-16.4!)
  for (let x = 556; x <= 784; x += 5.2) {
    box(shores, m.concretePier, x, 2.66, -16.4, 2.0, 0.36, 0.62);
    box(shores, m.concretePier, x, 3.06, -16.4, 1.96, 0.48, 0.32);
  }
  // Galvanized wire/chain-link security perimeter fencing behind both verges (z = -14.8 & -40.8, ref: 03.jpg & 04.jpg!)
  for (const fz of [-14.8, -40.8]) {
    beam(shores, m.rail, v(552, 4.45, fz), v(790, 4.45, fz), 0.06, 0.06);
    beam(shores, m.rail, v(552, 3.45, fz), v(790, 3.45, fz), 0.05, 0.05);
    for (let x = 554; x <= 790; x += 5.0) box(shores, m.rail, x, 3.55, fz, 0.08, 2.2, 0.08);
  }
  for (let x = 520; x <= 784; x += 38) {
    rs.lamp(x, -19.0, Math.PI, { y: 2.47, height: 9.5, reach: 1.8 });
    rs.grate(x + 8, -20.9, { y: 2.43 });
  }

  // West: Tsing Yi Hong Wan Road (z = +46 m) & CT9 access road (z = -58 m) with real coarse roadside asphalt!
  box(shores, roadAsphalt, -645, 2.38, 46, 300, 0.08, 15.8);
  box(shores, roadAsphalt, -640, 2.38, -58, 304, 0.08, 12.0);
  rs.line([[-792, 46], [-498, 46]], { y: 2.43, color: "white", width: 0.14, dash: 3.0, gap: 5.0 });
  rs.line([[-792, 38.4], [-498, 38.4]], { y: 2.43, color: "yellow", width: 0.14 });
  rs.line([[-792, 53.6], [-498, 53.6]], { y: 2.43, color: "yellow", width: 0.14 });
  rs.rail([[-595, 37.5], [-535, 37.5]], { y: 2.44, panel: 2.4 });
  for (const rz of [37.5, 54.5]) {
    const xEnd = rz < 45 ? -595 : -530;
    beam(shores, m.rail, v(-790, 3.40, rz), v(xEnd, 3.40, rz), 0.08, 0.08);
    beam(shores, m.rail, v(-790, 2.96, rz), v(xEnd, 2.96, rz), 0.06, 0.06);
    for (let x = -788; x <= xEnd; x += 6) box(shores, m.rail, x, 2.94, rz, 0.08, 1.04, 0.08);
  }
  for (let x = -782; x <= -518; x += 38) {
    rs.lamp(x, 37.0, 0, { y: 2.44, height: 9.5, reach: 1.8 });
    rs.grate(x + 8, 38.9, { y: 2.43 });
  }
  rs.finish("port_roads");

  // ---- 4. Official HK_PROPS.tree & HK_PROPS.garden — Dense Container Port Rd South Tropical Trees ----
  // 2 mature HK banyans (HK_PROPS.tree) anchoring key East Container Port Road South verges
  const banyans = [
    [568, 2.42, 26, 11.5, 14.0, 313],
    [688, 2.42, -45, 11.0, 13.5, 419]
  ];
  for (const [bx, by, bz, h, sp, seed] of banyans) {
    const tr = P.tree({ species: "banyan", height: h, spread: sp, aerialRoots: 0.42, seed }, detail);
    tr.position.set(bx, by, bz);
    shores.add(tr);
  }

  const gKit = P.garden({ group: shores, seed: "stonecutters-shores" });
  // Dense 6–13 m tropical roadside trees & wild shrubs lining BOTH sides of Container Port Rd South (ref: 03.jpg & 04.jpg!)
  const eastNorthRoadTrees = [
    [556, -42.5, 8.8, "feather", 7.6], [568, -44.5, 11.2, "olive", 9.0], [582, -43.0, 9.6, "big", 8.2],
    [596, -45.0, 12.0, "feather", 9.6], [610, -42.5, 8.4, "airy", 7.4], [624, -44.2, 10.8, "olive", 8.8],
    [640, -43.0, 11.6, "big", 9.4], [656, -44.5, 9.5, "feather", 8.0], [672, -42.8, 10.4, "airy", 8.4],
    [706, -43.5, 11.8, "olive", 9.4], [722, -42.5, 9.8, "feather", 8.2], [738, -44.5, 11.4, "big", 9.2],
    [754, -42.8, 10.2, "airy", 8.4], [770, -44.0, 11.0, "feather", 9.0], [786, -43.0, 9.4, "olive", 7.8]
  ];
  eastNorthRoadTrees.forEach(([x, z, h, kind, sp], i) => {
    gKit.broadleaf(x, 2.42, z, h, { kind, spread: sp, base: 0.30, seed: 10 + i });
    gKit.broadleaf(x + 4.8, 2.42, z + 1.8, 3.2 + (i % 3) * 0.8, { kind: "shrub", spread: 4.0, seed: 110 + i });
  });
  // South verge of Container Port Road South (z = -12.5..-10.5, clearing pier footprints at x=589, 659, 729!)
  const eastSouthRoadTrees = [
    [560, -12.2, 8.2, "airy", 6.8], [573, -11.5, 9.6, "feather", 7.8],
    [606, -12.0, 10.5, "olive", 8.6], [622, -11.2, 9.0, "big", 7.6], [638, -12.2, 10.2, "feather", 8.4],
    [676, -11.8, 9.4, "airy", 7.8], [694, -12.0, 11.0, "olive", 9.0], [711, -11.4, 8.8, "feather", 7.4],
    [746, -12.2, 10.4, "big", 8.6], [762, -11.5, 9.6, "olive", 8.0], [778, -12.0, 8.6, "airy", 7.2]
  ];
  eastSouthRoadTrees.forEach(([x, z, h, kind, sp], i) => {
    gKit.broadleaf(x, 2.42, z, h, { kind, spread: sp, base: 0.32, seed: 50 + i });
    if (i % 2 === 0) gKit.broadleaf(x + 4.2, 2.42, z - 1.4, 2.8 + (i % 3) * 0.6, { kind: "shrub", spread: 3.4, seed: 160 + i });
  });
  // South-side under-bridge East verge (natural irregular clusters, NOT evenly spaced park balls!)
  const eastSouthEdge = [
    [592, 27, 9.8, "olive", 8.2], [612, 25, 8.4, "airy", 7.0], [648, 30, 10.8, "big", 8.8],
    [694, 27, 9.6, "feather", 8.0], [748, 29, 10.2, "olive", 8.4], [776, 26, 8.8, "airy", 7.2]
  ];
  eastSouthEdge.forEach(([x, z, h, kind, sp], i) => {
    gKit.broadleaf(x, 2.42, z, h, { kind, spread: sp, base: 0.32, seed: 210 + i });
  });

  // West Tsing Yi roadside & industrial embankment scrub (strictly along roadside verges — NO park lawn over oil depot!)
  const westScrubTrees = [
    [-556, 22, 9.6, "olive", 8.0], [-584, 24, 10.8, "feather", 8.8], [-624, 21, 9.2, "airy", 7.6],
    [-668, 24, 11.4, "big", 9.2], [-702, 22, 10.2, "olive", 8.4], [-774, 23, 9.8, "feather", 8.0],
    [-504, 178, 8.6, "olive", 7.2], [-576, 186, 9.8, "big", 8.2], [-668, 174, 9.2, "feather", 7.6], [-782, 158, 10.4, "olive", 8.6]
  ];
  westScrubTrees.forEach(([x, z, h, kind, sp], i) => {
    gKit.broadleaf(x, 2.42, z, h, { kind, spread: sp, base: 0.30, seed: 300 + i });
    if (i % 2 === 0) gKit.broadleaf(x - 4.5, 2.42, z + 2.2, 3.2 + (i % 3) * 0.7, { kind: "shrub", spread: 3.8, seed: 400 + i });
  });
  // Grass tufts strictly inside planted roadside verges (|x| >= 560 — ZERO stray tuft in eye-near-r2!)
  for (let x = 562; x <= 786; x += 16) {
    gKit.clump(x, 2.44, -43.5, "grass", 1.1, { count: 3, seed: x + 99 });
    gKit.clump(x + 4, 2.44, 26.5, "grass", 1.1, { count: 3, seed: x + 211 });
  }
  gKit.plant("coastal_woodland");

  return { mastPts };
};
