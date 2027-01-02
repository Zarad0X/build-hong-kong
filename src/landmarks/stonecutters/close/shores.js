// East (Stonecutters Island / Container Terminal 8 West) & West (Tsing Yi South / CT9 & Oil Depots)
// tower bases, OSM-aligned marine seawalls with bold 3-tier sloping concrete armour blocks,
// Kwai Chung Control Station, detailed long-boom STS quay cranes, detailed RTG yard cranes,
// slender lattice floodlight towers, dense 9-colour corrugated container stacks,
// varied weathered Tsing Yi South oil-storage tank farm with spiral stairs, pipe racks & bund walls,
// wide C1-tangent seamless inland HK_PROPS.roadside().fade() aprons covering every approach pier,
// granular weathered Container Port Road South & irregular dense coastal trees + low fence shrubs.
window.stonecuttersShores = kit => {
  const {
    T, hk, detail, onMap, spec, surf,
    shores, portContext,
    m, mat, v, pi, tau, cube, cylGeo, box, beam, face, inst, addMesh
  } = kit;

  const rng = hk.rng(20240630);
  const P = window.HK_PROPS;
  // Cast hexagonal-prism concrete armour units (24 tris) + dodecahedron boulders (36 tris) for realistic
  // interlocking seawalls (ref: 16.jpg) with ZERO pointy low-poly pyramids at 3 m pedestrian eye-level!
  const armourGeo = new T.CylinderGeometry(0.84, 1.0, 0.88, 6);
  const rockGeo = new T.DodecahedronGeometry(1, 0);
  const wheelGeo = new T.CylinderGeometry(1, 1, 1, 12);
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

  // Helper: seawall face + coping + bold 3-tier sloping concrete armour-block / rock embankment (ref: 16.jpg & 09.jpg)
  function seawallEdge(parent, pts, yBot, yTop, withRiprap = false, withBollards = false, { taperStart = false, taperEnd = false } = {}) {
    const segLens = [];
    let totalLen = 0;
    for (let i = 0; i < pts.length - 1; i++) {
      const l = Math.hypot(pts[i + 1][0] - pts[i][0], pts[i + 1][1] - pts[i][1]);
      segLens.push(l);
      totalLen += l;
    }
    let acc = 0;
    for (let i = 0; i < pts.length - 1; i++) {
      const [x0, z0] = pts[i], [x1, z1] = pts[i + 1];
      const dx = x1 - x0, dz = z1 - z0, len = segLens[i];
      if (len < 0.5) continue;
      const nx = dz / len, nz = -dx / len; // outward toward water
      const wall = [v(x0, yBot, z0), v(x1, yBot, z1), v(x1, yTop, z1), v(x0, yTop, z0)];
      const n = wall[1].clone().sub(wall[0]).cross(wall[2].clone().sub(wall[0]));
      face(parent, m.seawall, wall, null, n.x * nx + n.z * nz < 0);
      const yawSeg = Math.atan2(dx, dz);
      const trimStart = (taperStart && i === 0) ? Math.min(26, len * 0.45) : 0;
      const trimEnd = (taperEnd && i === pts.length - 2) ? Math.min(26, len * 0.45) : 0;
      const cLen = len - trimStart - trimEnd;
      if (cLen > 1.0) {
        const tm = (trimStart + cLen * 0.5) / len;
        box(parent, m.concreteDark, x0 + dx * tm - nx * 0.65, yTop + 0.10, z0 + dz * tm - nz * 0.65, 1.35, 0.30, cLen + 0.3, yawSeg);
      }
      if (withRiprap) {
        // Bold chunky 3-tier interlocking concrete armour-block / rock seawall extending 1.4..8.4 m seaward (ref: 16.jpg!)
        const steps = Math.max(2, Math.floor(len / 4.2));
        for (let k = 0; k <= steps; k++) {
          const t = k / steps, dist = acc + t * len;
          let fadeS = 1.0;
          if (taperStart && dist < 38) fadeS = Math.min(fadeS, Math.max(0.25, dist / 38));
          if (taperEnd && totalLen - dist < 38) fadeS = Math.min(fadeS, Math.max(0.25, (totalLen - dist) / 38));
          const bx = x0 + dx * t, bz = z0 + dz * t;
          for (let row = 0; row < 3; row++) {
            const out = (1.35 + row * 2.45 + rng() * 1.10) * (0.45 + 0.55 * fadeS);
            const yH = (row === 0 ? 1.52 : (row === 1 ? 1.12 : 0.72)) * (0.40 + 0.60 * fadeS);
            const sx = (1.55 + rng() * 0.95) * fadeS, sy = (1.02 + rng() * 0.48) * fadeS, sz = (1.50 + rng() * 0.92) * fadeS;
            const gUse = (row === 0 && k % 3 === 0) ? rockGeo : armourGeo;
            inst(parent, surf.riprapMat, gUse, v(bx + nx * out + (rng() - 0.5) * 1.0, yH, bz + nz * out + (rng() - 0.5) * 1.0), v(sx, sy, sz), rng() * tau);
          }
        }
      }
      if (withBollards) {
        const bCount = Math.max(1, Math.floor(len / 14));
        for (let k = 1; k < bCount; k++) {
          const t = k / bCount;
          const bx = x0 + dx * t, bz = z0 + dz * t;
          box(parent, m.darkMetal, bx - nx * 0.9, yTop + 0.38, bz - nz * 0.9, 0.52, 0.46, 0.52);
          box(parent, m.darkMetal, bx + nx * 0.28, yTop - 0.85, bz + nz * 0.28, 0.48, 1.35, 0.55, yawSeg);
        }
      }
      acc += len;
    }
  }

  // Helper: Realistic High-Capacity Kwai Tsing Ship-to-Shore (STS) Container Gantry Crane (ref: 01.jpg, 05.jpg, 10.jpg!)
  // Features tall slender portal + 58 m apex A-frame, LONG slender +62 m horizontal waterside outreach boom,
  // -28 m backreach boom, twin diagonal forestay/backstay tie rods, walkway handrails & weathered steel machinery house!
  // Local +X points out over the water berth; local Z runs along quay crane rails.
  function addSTSCrane(x, z, yaw, paintMat, boomUp = false) {
    const g = new T.Group();
    g.position.set(x, 2.35, z);
    g.rotation.y = yaw;
    portContext.add(g);
    const localBox = (mat0, lx, ly, lz, w, h, d, r = 0) => box(g, mat0, lx, ly, lz, w, h, d, r);
    const localBeam = (mat0, a, b, rx, rz = rx) => beam(g, mat0, a, b, rx, rz);
    const houseMat = surf.controlWhite;
    const boomY = 35.5, apexY = 58.0;
    // Lower bogie sill beams & rail wheel trucks along quay rails
    for (const sx of [-12.5, 12.5]) {
      localBox(paintMat, sx, 1.05, 0, 1.45, 1.55, 22.8);
      localBox(m.darkMetal, sx, 0.28, 0, 1.05, 0.56, 24.0);
      for (const wz of [-9.5, -5.5, 5.5, 9.5]) {
        inst(g, m.darkMetal, wheelGeo, v(sx, 0.42, wz), v(0.42, 0.42, 0.58));
      }
    }
    // 4 slender tapered portal legs + intermediate portal girder + crisp X-bracing
    for (const sx of [-12.5, 12.5]) {
      for (const sz of [-8.2, 8.2]) {
        localBeam(paintMat, v(sx, 1.6, sz), v(sx * 0.76, boomY, sz * 0.80), 0.92, 0.92);
      }
      localBeam(paintMat, v(sx, 15.0, -7.6), v(sx * 0.82, boomY - 0.8, 6.8), 0.38, 0.38);
      localBeam(paintMat, v(sx, 15.0, 7.6), v(sx * 0.82, boomY - 0.8, -6.8), 0.38, 0.38);
      localBeam(paintMat, v(sx, 15.0, -7.6), v(sx, 15.0, 7.6), 0.68, 0.68);
    }
    for (const sz of [-7.6, 7.6]) localBeam(paintMat, v(-11.4, 15.0, sz), v(11.4, 15.0, sz), 1.05, 0.88);
    for (const sz of [-6.6, 6.6]) localBeam(paintMat, v(-10.2, boomY - 0.4, sz), v(10.2, boomY - 0.4, sz), 1.15, 1.00);
    // Tall slender upper A-frame pylon rising to y = 58 m with cross-ties
    for (const sz of [-6.4, 6.4]) {
      localBeam(paintMat, v(-9.4, boomY, sz), v(0.8, apexY, sz * 0.68), 0.82, 0.82);
      localBeam(paintMat, v(9.4, boomY, sz), v(0.8, apexY, sz * 0.68), 0.82, 0.82);
      localBeam(paintMat, v(-4.5, 46.8, sz * 0.84), v(5.2, 46.8, sz * 0.84), 0.44, 0.44);
    }
    localBeam(paintMat, v(0.8, apexY, -4.6), v(0.8, apexY, 4.6), 1.05, 1.05);
    // Detailed weathered steel machinery house (toned industrial off-white, recessed dark vent bands, service doors & catwalk)
    localBox(houseMat, -4.2, boomY + 3.2, 0, 13.8, 4.8, 8.6);
    localBox(paintMat, -4.2, boomY + 0.6, 0, 14.4, 0.65, 9.2);
    localBox(m.darkMetal, -4.2, boomY + 3.9, 4.36, 9.6, 1.15, 0.14);
    localBox(m.darkMetal, -4.2, boomY + 3.9, -4.36, 9.6, 1.15, 0.14);
    localBox(m.darkMetal, 2.75, boomY + 3.0, 0, 0.14, 2.6, 3.2);
    localBox(m.darkMetal, -4.2, boomY + 5.75, 0, 13.4, 0.28, 8.2);
    // Slender backreach boom girder (-X to -28 m) with diagonal backstay tension rods & cross-ties
    for (const sz of [-3.3, 3.3]) {
      localBeam(paintMat, v(-28.0, boomY + 0.2, sz), v(10.5, boomY + 0.2, sz), 0.72, 0.96);
      localBeam(m.darkMetal, v(0.8, apexY, sz * 1.15), v(-26.0, boomY + 0.4, sz), 0.24, 0.24);
      localBeam(m.darkMetal, v(0.8, apexY, sz * 1.15), v(-14.5, boomY + 0.4, sz), 0.20, 0.20);
    }
    for (let bx = -26; bx <= 8; bx += 6.8) localBox(paintMat, bx, boomY + 0.2, 0, 0.36, 0.48, 7.0);

    if (boomUp) {
      // Raised waterside boom at 75° (tall slender skyward mast silhouette seen in 05.jpg!)
      const pStartX = 10.5, pStartY = boomY + 0.2, boomLen = 48.0, ang = 1.30;
      const ex = pStartX + Math.cos(ang) * boomLen, ey = pStartY + Math.sin(ang) * boomLen;
      for (const sz of [-3.2, 3.2]) {
        localBeam(paintMat, v(pStartX, pStartY, sz), v(ex, ey, sz * 0.84), 0.74, 0.96);
        localBeam(m.darkMetal, v(0.8, apexY, sz * 1.15), v(pStartX + Math.cos(ang) * 30, pStartY + Math.sin(ang) * 30, sz * 0.9), 0.24, 0.24);
      }
      for (let k = 1; k <= 7; k++) {
        const t = k / 7.0;
        const bx = pStartX + Math.cos(ang) * boomLen * t, by = pStartY + Math.sin(ang) * boomLen * t;
        localBeam(paintMat, v(bx, by, -3.1), v(bx, by, 3.1), 0.38, 0.38);
        if (k < 7) {
          const t2 = (k + 1) / 7.0;
          const bx2 = pStartX + Math.cos(ang) * boomLen * t2, by2 = pStartY + Math.sin(ang) * boomLen * t2;
          localBeam(paintMat, v(bx, by, -3.0), v(bx2, by2, 3.0), 0.22, 0.22);
        }
      }
    } else {
      // LONG slender horizontal waterside outreach boom (+X to +62 m!) with truss lacing, dual forestays, trolley & spreader
      for (const sz of [-3.3, 3.3]) {
        localBeam(paintMat, v(10.5, boomY + 0.2, sz), v(62.0, boomY + 1.0, sz), 0.72, 1.02);
        // Dual slender diagonal forestay tension tie rods from 58 m apex to mid & outer boom!
        localBeam(m.darkMetal, v(0.8, apexY, sz * 1.15), v(54.0, boomY + 1.1, sz), 0.24, 0.24);
        localBeam(m.darkMetal, v(0.8, apexY, sz * 1.15), v(30.5, boomY + 0.6, sz), 0.20, 0.20);
        // Boom walkway safety rail
        localBeam(m.rail, v(10.5, boomY + 1.45, sz * 1.04), v(58.0, boomY + 2.15, sz * 1.04), 0.06, 0.06);
      }
      for (let bx = 14; bx <= 60; bx += 6.5) {
        localBox(paintMat, bx, boomY + 0.4, 0, 0.36, 0.48, 7.0);
        if (bx + 6.5 <= 60) localBeam(paintMat, v(bx, boomY + 0.5, -3.1), v(bx + 6.5, boomY + 0.6, 3.1), 0.22, 0.22);
      }
      // Trolley + glazed operator cab + hoist wire ropes + container spreader
      const tx = 31.0;
      localBox(m.darkMetal, tx, boomY - 1.4, 0, 4.4, 1.4, 5.8);
      localBox(houseMat, tx, boomY - 3.3, 0.8, 2.3, 1.9, 2.1);
      localBox(surf.controlGlass, tx, boomY - 3.6, 0.8, 2.4, 1.05, 2.2);
      for (const sz of [-1.8, 1.8]) localBeam(m.darkMetal, v(tx, boomY - 2.0, sz), v(tx, 20.4, sz), 0.08, 0.08);
      localBox(surf.rtgRed, tx, 20.0, 0, 2.5, 0.68, 10.8);
    }
  }

  // Helper: Detailed Rubber-Tyred Gantry (RTG) Yard Crane (ref: 05.jpg!)
  // Features multi-part wheel bogies with rubber tyres + metallic steel rims, detailed louvered generator house,
  // vertical caged access ladder, lattice leg bracing, walkway railings, glazed operator cab & spreader!
  function addRTGCrane(x, z, yaw) {
    const g = new T.Group();
    g.position.set(x, 2.35, z);
    g.rotation.y = yaw;
    portContext.add(g);
    const h = 18.4, spanZ = 21.8;
    for (const sz of [-spanZ / 2, spanZ / 2]) {
      // Lower sill girder + dark bogie equalizer housings + rubber tyres with silver wheel hubs/rims!
      box(g, surf.rtgRed, 0, 1.68, sz, 7.8, 0.88, 1.08);
      box(g, m.darkMetal, 0, 1.15, sz, 7.2, 0.42, 0.92);
      // End safety bumpers
      for (const bx of [-4.05, 4.05]) box(g, m.darkMetal, bx, 1.25, sz, 0.28, 0.56, 1.18);
      for (const wx of [-3.1, -1.65, 1.65, 3.1]) {
        inst(g, m.darkMetal, wheelGeo, v(wx, 0.72, sz), v(0.72, 0.72, 0.66));
        inst(g, m.rail, wheelGeo, v(wx, 0.72, sz), v(0.38, 0.38, 0.72));
      }
      // Detailed weathered diesel generator enclosure on -Z sill (dark radiator louvers, doors & exhaust stack!)
      if (sz < 0) {
        box(g, surf.controlWhite, 0, 2.82, sz, 3.8, 1.48, 1.32);
        box(g, m.darkMetal, 0, 3.62, sz, 3.9, 0.16, 1.38);
        box(g, m.slotBack, -0.75, 2.88, sz - 0.68, 1.45, 0.88, 0.08);
        box(g, m.slotBack, 0.95, 2.88, sz - 0.68, 1.05, 0.88, 0.08);
        box(g, m.slotBack, -0.75, 2.88, sz + 0.68, 1.45, 0.88, 0.08);
        beam(g, m.darkMetal, v(1.55, 3.65, sz), v(1.55, 5.15, sz), 0.14, 0.14, cylGeo);
      }
      // Tapered steel A-frame legs + double horizontal struts + crisp diagonal lattice X-bracing
      beam(g, surf.rtgRed, v(-3.0, 2.0, sz), v(-1.12, h, sz), 0.56, 0.56);
      beam(g, surf.rtgRed, v(3.0, 2.0, sz), v(1.12, h, sz), 0.56, 0.56);
      beam(g, surf.rtgRed, v(-2.35, 7.2, sz), v(2.35, 7.2, sz), 0.30, 0.30);
      beam(g, surf.rtgRed, v(-1.78, 12.6, sz), v(1.78, 12.6, sz), 0.30, 0.30);
      beam(g, surf.rtgRed, v(-2.65, 4.4, sz), v(2.05, 10.0, sz), 0.20, 0.20);
      beam(g, surf.rtgRed, v(2.65, 4.4, sz), v(-2.05, 10.0, sz), 0.20, 0.20);
      beam(g, surf.rtgRed, v(-2.05, 10.0, sz), v(1.45, 15.8, sz), 0.18, 0.18);
      beam(g, surf.rtgRed, v(2.05, 10.0, sz), v(-1.45, 15.8, sz), 0.18, 0.18);
      // Steel caged vertical access ladder along one leg
      if (sz > 0) {
        beam(g, m.rail, v(2.45, 2.2, sz + 0.42), v(1.32, h - 0.5, sz + 0.42), 0.05, 0.05);
        beam(g, m.rail, v(2.05, 2.2, sz + 0.42), v(0.92, h - 0.5, sz + 0.42), 0.05, 0.05);
        for (let lr = 3.2; lr < h - 1.0; lr += 2.2) {
          const lt = (lr - 2.2) / (h - 2.7);
          box(g, m.rail, 2.25 - lt * 1.13, lr, sz + 0.56, 0.58, 0.05, 0.32);
        }
      }
    }
    // Twin box top girders + walkway handrails + trolley + glazed operator cab + suspended spreader
    for (const sx of [-1.12, 1.12]) {
      box(g, surf.rtgRed, sx, h, 0, 0.62, 1.38, spanZ + 2.2);
      box(g, m.rail, sx * 1.48, h + 1.15, 0, 0.05, 0.05, spanZ + 1.4);
      box(g, m.rail, sx * 1.48, h + 0.68, 0, 0.04, 0.04, spanZ + 1.4);
    }
    box(g, m.darkMetal, 0, h + 0.92, 2.2, 2.8, 0.72, 3.6);
    box(g, surf.controlWhite, 0, h - 1.45, 2.2, 2.2, 1.80, 2.2);
    box(g, surf.controlGlass, 0, h - 1.50, 2.2, 2.3, 0.98, 2.3);
    for (const sx of [-0.7, 0.7]) beam(g, m.darkMetal, v(sx, h - 0.8, 2.2), v(sx, 11.9, 2.2), 0.055, 0.055);
    box(g, surf.rtgRed, 0, 11.6, 2.2, 2.5, 0.54, 10.4);
  }

  // Helper: Slender Open Steel-Lattice Port Floodlight Mast Tower (ref: 05.jpg)
  const mastHeadGroup = new T.Group();
  mastHeadGroup.name = "port_flood_heads";
  portContext.add(mastHeadGroup);
  function addFloodMast(x, z, height = 33) {
    box(portContext, m.concreteDark, x, 2.75, z, 2.2, 0.95, 2.2);
    const b0 = 0.62, b1 = 0.24, y0 = 3.1, y1 = 2.35 + height;
    const corners = [[-1, -1], [1, -1], [1, 1], [-1, 1]];
    for (const [cx, cz] of corners) {
      beam(portContext, surf.controlWhite, v(x + cx * b0, y0, z + cz * b0), v(x + cx * b1, y1, z + cz * b1), 0.095, 0.095);
    }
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
    const rack = new T.Mesh(cube, surf.controlWhite);
    rack.position.set(x, y1 + 0.5, z); rack.scale.set(0.32, 1.85, 3.8); rack.castShadow = false;
    mastHeadGroup.add(rack);
    const lamps = new T.Mesh(cube, m.darkMetal);
    lamps.position.set(x, y1 + 0.45, z); lamps.scale.set(0.55, 1.45, 3.4); lamps.castShadow = false;
    mastHeadGroup.add(lamps);
    mastPts.push([x, y1 + 0.5, z]);
  }

  // Helper: Dense realistic Kwai Tsing block mixing 40-ft (12.2 m) & paired 20-ft (5.95 m) weathered
  // corrugated containers stacked organically 1 to 5 tiers high (varied bay heights — ref: 05.jpg!)
  function addContainerBlock(x0, z0, colsX, rowsZ, yaw = 0, maxTiers = 5) {
    const slotLen = 12.2, cWid = 2.44, cH = 2.59;
    const gapX = 1.05, gapZ = 0.40;
    const cs = Math.cos(yaw), sn = Math.sin(yaw);
    const placeBox = (lx, lz, len, k) => {
      const wx = x0 + lx * cs - lz * sn;
      const wz = z0 + lx * sn + lz * cs;
      const cm = surf.containers[Math.floor(rng() * surf.containers.length)];
      box(shores, cm, wx, 2.35 + cH * (k + 0.5), wz, len, cH - 0.03, cWid, yaw);
    };
    for (let ix = 0; ix < colsX; ix++) {
      // Smooth bay-level height modulation so stacks rise & dip naturally 1..maxTiers across the yard!
      const bayBias = Math.sin(ix * 1.15 + x0 * 0.04 + z0 * 0.03) * 0.5 + 0.5;
      for (let iz = 0; iz < rowsZ; iz++) {
        if (rng() < 0.07) continue;
        const lx = ix * (slotLen + gapX), lz = iz * (cWid + gapZ);
        // Mix ~38% paired 20-ft container slots with ~62% 40-ft container slots (ref: 05.jpg!)
        if (rng() < 0.38) {
          for (const halfOff of [-3.12, 3.12]) {
            if (rng() < 0.12) continue;
            const tRaw = 1 + Math.floor(rng() * (maxTiers - 0.2) * (0.45 + 0.55 * bayBias));
            const tiers = Math.max(1, Math.min(maxTiers, tRaw));
            for (let k = 0; k < tiers; k++) placeBox(lx + halfOff, lz, 5.95, k);
          }
        } else {
          const tRaw = 1 + Math.floor(rng() * maxTiers * (0.42 + 0.58 * bayBias));
          const tiers = Math.max(1, Math.min(maxTiers, tRaw));
          for (let k = 0; k < tiers; k++) placeBox(lx, lz, slotLen, k);
        }
      }
    }
  }

  // Helper: Detailed tower base compound (plinth, ship-impact fender, architectural service portals)
  function addTowerCompound(tx, side) {
    box(shores, m.concreteDark, tx, 2.45, 0, 26.5, 0.55, 34.0);
    const noseX = side > 0 ? 475.5 : -472.5;
    box(shores, m.seawall, noseX, 1.55, 0, 6.2, 3.1, 32.0);
    for (const sz of [-1, 1]) {
      box(shores, m.concreteDark, tx, 2.80, sz * 13.05, 3.4, 0.78, 1.7);
      box(shores, m.concreteDark, tx, 2.55, sz * 14.05, 3.4, 0.36, 0.7);
      box(shores, m.concretePier, tx, 4.45, sz * 11.90, 2.65, 2.95, 1.45);
      box(shores, m.concreteDark, tx, 5.95, sz * 12.15, 2.95, 0.24, 1.85);
      box(shores, m.slotBack, tx, 4.30, sz * 12.64, 1.62, 2.38, 0.12);
      box(shores, m.rail, tx - 0.38, 4.28, sz * 12.73, 0.68, 2.22, 0.06);
      box(shores, m.rail, tx + 0.38, 4.28, sz * 12.73, 0.68, 2.22, 0.06);
      box(shores, m.darkMetal, tx, 4.28, sz * 12.78, 0.06, 2.24, 0.06);
      for (const sx of [-1, 1]) {
        const lx = tx + sx * 1.36;
        box(shores, m.slotBack, lx, 4.85, sz * 12.02, 0.08, 1.05, 0.92);
        for (let lv = 0; lv < 5; lv++) {
          box(shores, m.rail, lx + sx * 0.065, 4.44 + lv * 0.20, sz * 12.02, 0.05, 0.06, 0.84);
        }
        box(shores, m.darkMetal, lx + sx * 0.02, 3.65, sz * 12.02, 0.08, 0.68, 0.56);
        box(shores, m.rail, lx + sx * 0.085, 3.65, sz * 12.02, 0.05, 0.58, 0.46);
      }
    }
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

  // ---- 1. EAST SHORE: Stonecutters Island & Container Terminal 8 West ----
  // Solid opaque land extends to x = +935 m covering EVERY East approach viaduct pier (+798, +850, +901 m)
  // with zero piers in open sea; real OSM seaward shorelines carry seawalls/armour blocks ONLY along water,
  // while ALL inland boundaries dissolve over a seamless 115 m wide HK_PROPS.roadside().fade() apron
  // sharing the EXACT same HK_PROPS.weather pass so zero sharp boundary crease appears!
  const rs = P.roadside({ hk, group: shores, seed: "stonecutters-shores" });
  const eastQuayMat = surf.makeQuayMat(false, "east");
  const eastFadeMat = surf.makeQuayMat(true, "east");
  const eastPoly = [
    [473, 92], [531, 131], [542, 156], [660, 136], [775, 115], [892, 92],
    [928, 36], [935, -36], [852, -128], [728, -198], [568, -242],
    [522, -172], [470, -98], [473, -86]
  ];
  fillPoly(shores, eastQuayMat, eastPoly, 2.35);
  // Real seaward coastlines ONLY (south harbour headland with bold 3-tier armour blocks + CT8 West berth wall)
  seawallEdge(shores, [[892, 92], [775, 115], [660, 136], [542, 156], [531, 131], [473, 92], [473, -86]], 0, 2.35, true, false, { taperStart: true });
  seawallEdge(shores, [[473, -86], [470, -98], [522, -172], [568, -242]], 0, 2.35, false, true, { taperEnd: true });
  // Wide 115 m C1-tangent seamless inland fade apron (width === out + 2 -> ZERO crease seam!)
  const eastFadeMesh = rs.fade([[568, -242], [728, -198], [852, -128], [935, -36], [928, 36], [892, 92]], {
    surface: eastFadeMat, width: 115, out: 113, ends: 0, side: -1, y: 2.35
  });
  addTowerCompound(spec.eastTower, 1);

  // Kwai Chung Control Station (葵涌海上交通控制站, OSM way/448895716 at x=503.4, z=-64.1)
  {
    const cx = 503.4, cz = -64.1;
    box(portContext, m.concretePier, cx, 4.9, cz, 18.5, 5.1, 19.5);
    box(portContext, m.concreteDark, cx, 7.65, cz, 19.2, 0.45, 20.2);
    inst(portContext, surf.controlWhite, cylGeo, v(cx, 16.2, cz), v(4.4, 17.5, 4.4));
    inst(portContext, m.concreteDark, cylGeo, v(cx, 24.4, cz), v(6.8, 1.2, 6.8));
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

  // Container Terminal 8 West: 5 detailed long-boom deep-blue STS quay cranes aligned cleanly along OSM berth wall
  // (4 working horizontal +62 m outreach booms + 1 raised 75° boom matching refs/05.jpg!)
  {
    const nx = 0.834, nz = 0.551; // inward SE normal from quay wall
    for (const inset of [8, 33]) {
      beam(shores, m.darkMetal, v(470 + nx * inset, 2.40, -98 + nz * inset), v(566 + nx * inset, 2.40, -240 + nz * inset), 0.14, 0.35);
    }
    const berthCranes = [
      [0.09, false], [0.29, false], [0.50, true], [0.71, false], [0.91, false]
    ];
    for (const [t, up] of berthCranes) {
      const qx = 470 + (566 - 470) * t + nx * 20.5;
      const qz = -98 + (-240 - (-98)) * t + nz * 20.5;
      addSTSCrane(qx, qz, 2.559, surf.craneBlue, up);
    }
  }

  // Dense multi-bay 9-colour mixed 20-ft & 40-ft (1–5 tier) container stacks filling CT8 yard across
  // foreground apron, left berth back-up area, central bays, mid aisles & far north-east yard (ref: 05.jpg!),
  // while staying strictly north of z = -54 so the Container Port Rd South pedestrian corridor stays open!
  // Foreground apron rows (z = -61..-55, cleanly south of RTG 1 leg at z = -65.9 and north of trees z = -45!)
  addContainerBlock(534, -61, 7, 3, 0.0, 4);
  addContainerBlock(632, -61, 7, 3, 0.0, 4);
  addContainerBlock(730, -61, 7, 3, 0.0, 3);
  addContainerBlock(828, -61, 4, 3, 0.0, 2);
  // Main front CT8 stack rows (under RTG 1!) + left berth back-up bay behind crane 1
  addContainerBlock(522, -84, 2, 4, 0.0, 4);
  addContainerBlock(554, -84, 7, 6, 0.0, 5);
  addContainerBlock(648, -84, 7, 6, 0.0, 5);
  addContainerBlock(744, -84, 7, 5, 0.0, 4);
  addContainerBlock(838, -84, 4, 4, 0.0, 3);
  // Front-mid CT8 rows (z = -101..-90, cleanly clearing RTG 1 leg -87.7 & RTG 2 leg -105.9!)
  addContainerBlock(528, -104, 3, 4, 0.0, 4);
  addContainerBlock(572, -101, 7, 4, 0.0, 5);
  addContainerBlock(668, -101, 7, 4, 0.0, 5);
  addContainerBlock(764, -101, 5, 4, 0.0, 4);
  // Central CT8 stack rows (under RTG 2!)
  addContainerBlock(578, -124, 7, 6, 0.0, 5);
  addContainerBlock(672, -124, 7, 6, 0.0, 5);
  addContainerBlock(766, -124, 6, 5, 0.0, 4);
  // Mid-rear CT8 rows (z = -142..-131, cleanly clearing RTG 2 leg -127.7 & RTG 3/4 leg -147.3!)
  addContainerBlock(554, -142, 2, 3, 0.0, 4);
  addContainerBlock(584, -142, 7, 4, 0.0, 5);
  addContainerBlock(678, -142, 6, 4, 0.0, 5);
  addContainerBlock(762, -142, 5, 4, 0.0, 4);
  // Rear CT8 stack rows (under RTG 3 & RTG 4!)
  addContainerBlock(600, -164, 6, 5, 0.0, 5);
  addContainerBlock(688, -164, 6, 5, 0.0, 5);
  addContainerBlock(774, -164, 4, 4, 0.0, 4);
  // Upper-rear CT8 rows (z = -184..-173 & far north -230..-200 — fills upper-right concrete yard in 05.jpg!)
  addContainerBlock(578, -184, 2, 4, 0.0, 4);
  addContainerBlock(608, -184, 7, 4, 0.0, 5);
  addContainerBlock(702, -180, 5, 4, 0.0, 4);
  addContainerBlock(625, -200, 5, 4, 0.0, 5);
  addContainerBlock(696, -196, 5, 4, 0.0, 4);
  addContainerBlock(582, -230, 5, 4, 0.0, 5);
  addContainerBlock(648, -214, 5, 4, 0.0, 4);
  // Detailed RTG yard cranes centered cleanly over CT8 container rows (zero clipping -> zero flicker!)
  addRTGCrane(624, -76.8, 0);
  addRTGCrane(706, -116.8, 0);
  addRTGCrane(656, -158.2, 0);
  addRTGCrane(724, -158.2, 0);
  // Slender steel-lattice floodlight towers cleanly in open aisles (zero container overlap!)
  addFloodMast(594, -106.5, 34);
  addFloodMast(688, -50.5, 34);
  addFloodMast(778, -50.5, 34);
  addFloodMast(620, -147.0, 34);

  // South-east Stonecutters Island port container depot yards (staggered cleanly inside solid shore!)
  addContainerBlock(555, 62, 6, 4, 0, 4);
  addContainerBlock(648, 62, 6, 4, 0, 4);
  addContainerBlock(740, 62, 5, 3, 0, 3);
  addContainerBlock(585, 96, 6, 3, 0, 3);
  addContainerBlock(682, 96, 5, 2, 0, 3);
  addFloodMast(590, 86, 30);
  addFloodMast(720, 86, 30);

  // ---- 2. WEST SHORE: Tsing Yi South Oil-Storage Terminals & Container Terminal 9 ----
  // Solid opaque land extends to x = -938 m covering EVERY West approach viaduct pier (-798, -850, -902 m)
  // with zero piers in open water; inland West & North edges dissolve smoothly over a 120 m wide fade apron!
  const westQuayMat = surf.makeQuayMat(false, "west");
  const westFadeMat = surf.makeQuayMat(true, "west");
  const westPoly = [
    [-470, -51], [-440, -52], [-440, -182], [-735, -182],
    [-865, -118], [-938, -12], [-932, 68], [-828, 188],
    [-650, 200], [-552, 208], [-470, 145]
  ];
  fillPoly(shores, westQuayMat, westPoly, 2.35);
  // Real seaward coastlines ONLY (Rambler Channel headland & Tsing Yi oil-terminal shore with bold 3-tier armour blocks!)
  seawallEdge(shores, [[-470, -51], [-470, 145], [-552, 208], [-650, 200], [-828, 188]], 0, 2.35, true, false, { taperEnd: true });
  seawallEdge(shores, [[-440, -182], [-440, -52], [-470, -51]], 0, 2.35, false, true, { taperStart: true });
  // Wide 120 m C1-tangent seamless inland fade apron (sharing exact HK_PROPS.weather -> ZERO seam crease!)
  const westFadeMesh = rs.fade([[-828, 188], [-932, 68], [-938, -12], [-865, -118], [-735, -182], [-440, -182]], {
    surface: westFadeMat, width: 120, out: 118, ends: 0, side: -1, y: 2.35
  });
  addTowerCompound(spec.westTower, -1);

  // Container Terminal 9 (CT9) North Apron: 3 detailed maroon-red STS cranes (2 working horizontal + 1 boomed-up), dense stacks & RTG
  for (const rx of [-446, -471]) {
    beam(shores, m.darkMetal, v(rx, 2.40, -56), v(rx, 2.40, -178), 0.14, 0.35);
  }
  addSTSCrane(-459, -86, 0.0, surf.craneRed, false);
  addSTSCrane(-459, -126, 0.0, surf.craneRed, false);
  addSTSCrane(-459, -164, 0.0, surf.craneRed, true);
  addContainerBlock(-595, -86, 6, 6, 0.0, 5);
  addContainerBlock(-695, -86, 6, 6, 0.0, 4);
  addContainerBlock(-790, -86, 4, 5, 0.0, 3);
  addContainerBlock(-595, -142, 6, 5, 0.0, 4);
  addContainerBlock(-692, -142, 5, 5, 0.0, 4);
  addRTGCrane(-648, -78.8, 0);
  addFloodMast(-512, -56, 34);
  addFloodMast(-640, -56, 34);
  addFloodMast(-765, -56, 34);

  // ---- Iconic West Tsing Yi South Weathered Petroleum Oil-Storage Tank Terminal (Ref: 08.jpg, 10.jpg, 12.jpg!) ----
  // 16 varied-diameter & varied-height weathered industrial tanks (wide dark-rimmed crude tanks + taller refined tanks),
  // wraparound external steel spiral stair ribbons, top wind-girder rims, interconnecting pipe racks, bund walls & pump sheds!
  const oilTanks = [
    // Front row near Rambler Channel headland (varied diameters 10..18 m & heights 10..16 m)
    [-522, 86, 11.4, 14.8, false], [-560, 88, 14.2, 13.4, false], [-604, 92, 17.6, 12.6, true],
    [-654, 92, 14.6, 14.2, false], [-698, 94, 12.8, 15.6, false], [-740, 96, 15.2, 13.0, false],
    [-786, 98, 11.8, 12.4, false], [-828, 92, 13.2, 11.6, false],
    // Rear seaside row along South oil-terminal bund
    [-542, 138, 13.6, 15.2, false], [-586, 146, 18.2, 12.2, true], [-636, 146, 14.4, 14.8, false],
    [-684, 144, 15.8, 13.6, false], [-732, 146, 12.6, 15.4, false], [-774, 144, 14.0, 12.8, false],
    [-816, 138, 10.8, 11.4, false], [-508, 126, 9.2, 12.2, false]
  ];
  // Low concrete secondary containment bund walls dividing tank bays
  box(shores, m.concreteDark, -672, 3.10, 66, 348, 1.5, 0.72);
  box(shores, m.concreteDark, -672, 3.10, 174, 326, 1.5, 0.72);
  box(shores, m.concreteDark, -496, 3.10, 120, 0.72, 1.5, 108);
  box(shores, m.concreteDark, -628, 3.05, 120, 0.62, 1.4, 108);
  box(shores, m.concreteDark, -758, 3.05, 120, 0.62, 1.4, 108);
  // Interconnecting elevated steel transfer pipe racks & manifold sleepers between tank rows (ref: 10.jpg!)
  for (const py of [3.55, 4.15]) {
    beam(shores, m.rail, v(-832, py, 118.4), v(-504, py, 118.4), 0.24, 0.24, cylGeo);
    beam(shores, m.darkMetal, v(-832, py, 119.3), v(-504, py, 119.3), 0.20, 0.20, cylGeo);
  }
  for (let px = -824; px <= -510; px += 18) {
    box(shores, m.concreteDark, px, 2.95, 118.8, 0.48, 1.25, 2.2);
  }
  // Two compact weathered industrial pump / control buildings beside oil depot
  box(shores, m.concretePier, -500, 5.2, 162, 15.5, 5.7, 10.2);
  box(shores, m.concreteDark, -500, 8.2, 162, 16.0, 0.45, 10.7);
  box(shores, m.concretePier, -844, 5.0, 146, 14.0, 5.3, 11.0);
  box(shores, m.concreteDark, -844, 7.8, 146, 14.5, 0.45, 11.5);
  for (const [ox, oz, rad, h, isDark] of oilTanks) {
    const tMat = isDark ? surf.oilTankDarkMat : surf.oilTankMat;
    // Concrete ring plinth + cylindrical weathered steel shell + shallow conical/dome roof
    inst(shores, m.concreteDark, tankCylGeo, v(ox, 2.65, oz), v(rad + 0.55, 0.65, rad + 0.55));
    inst(shores, tMat, tankCylGeo, v(ox, 2.90 + h * 0.5, oz), v(rad, h, rad));
    const roofH = isDark ? 0.95 : 1.75;
    // Offset cone roof base +0.04 m above tank shell & keep wind-girder rim 0.12 m below roof -> ZERO coplanar flicker!
    inst(shores, tMat, tankRoofGeo, v(ox, 2.90 + h + 0.04 + roofH * 0.5, oz), v(rad + 0.14, roofH, rad + 0.14));
    inst(shores, m.darkMetal, tankCylGeo, v(ox, 2.90 + h - 0.24, oz), v(rad + 0.18, 0.24, rad + 0.18));
    inst(shores, m.rail, tankCylGeo, v(ox, 2.90 + h + 0.78, oz), v(rad - 0.15, 0.08, rad - 0.15));
    // Wraparound external steel spiral staircase ribbon climbing around tank shell (ref: 10.jpg!)
    const segs = 5;
    for (let s = 0; s < segs; s++) {
      const a0 = -0.35 + (s / segs) * 1.65, a1 = -0.35 + ((s + 1) / segs) * 1.65;
      const y0 = 3.0 + (s / segs) * (h - 0.4), y1 = 3.0 + ((s + 1) / segs) * (h - 0.4);
      const rOut = rad + 0.42;
      beam(shores, m.darkMetal, v(ox + Math.cos(a0) * rOut, y0, oz + Math.sin(a0) * rOut), v(ox + Math.cos(a1) * rOut, y1, oz + Math.sin(a1) * rOut), 0.22, 0.65);
    }
    // Vertical tank transfer riser pipe
    beam(shores, m.darkMetal, v(ox - rad - 0.32, 2.90, oz), v(ox - rad - 0.32, 2.90 + h - 0.4, oz), 0.28, 0.28, cylGeo);
  }
  // Narrow natural wild coastal scrub strips cleanly inside solid shores (top y = 2.45 -> zero flicker!)
  box(shores, surf.grassMat, -678, 2.41, 22, 290, 0.08, 14);
  box(shores, surf.grassMat, 686, 2.41, 28, 250, 0.08, 16);
  box(shores, surf.grassMat, 686, 2.41, -44, 250, 0.08, 9.5);

  // ---- 3. Granular Weathered Ground Roads (ZERO fake trench rectangle in 03.jpg!), Brick Sidewalks & Faded Ends ----
  const groundRoad = surf.makeGroundRoadMat(false, "solid");
  const groundRoadFade = surf.makeGroundRoadMat(true, "fade");
  const brickWalk = rs.bricks({ from: [0.165, 0.160, 0.152], to: [0.118, 0.115, 0.110], size: [0.22, 0.11] });

  // East: Container Port Road South (貨櫃碼頭南路, z = -28 m) extending seamlessly into inland fade!
  box(shores, groundRoad, 714, 2.38, -28, 438, 0.08, 16.2);
  rs.fade([[932, -36.1], [932, -19.9]], { surface: groundRoadFade, width: 105, out: 102, ends: 0, side: -1, y: 2.42 });
  box(shores, groundRoad, 543, 2.38, 12, 12.2, 0.08, 70);
  // Weathered brick pedestrian sidewalks along BOTH sides of Container Port Road South (ref: 03.jpg & 04.jpg!)
  box(shores, brickWalk, 718, 2.43, -17.6, 350, 0.10, 4.0);
  box(shores, brickWalk, 718, 2.43, -38.4, 350, 0.10, 4.0);
  rs.line([[496, -28], [924, -28]], { y: 2.43, color: "white", width: 0.14, dash: 3.0, gap: 5.0 });
  rs.line([[496, -35.6], [924, -35.6]], { y: 2.43, color: "yellow", width: 0.14 });
  rs.line([[496, -20.4], [924, -20.4]], { y: 2.43, color: "yellow", width: 0.14 });
  // Tubular HK pedestrian railings cleanly at kerb edge (z = -19.5 & -36.5)
  rs.rail([[558, -19.5], [644, -19.5]], { y: 2.47, panel: 2.4 });
  rs.rail([[558, -36.5], [644, -36.5]], { y: 2.47, panel: 2.4 });
  for (const rz of [-19.5, -36.5]) {
    beam(shores, m.rail, v(644, 3.44, rz), v(840, 3.44, rz), 0.08, 0.08);
    beam(shores, m.rail, v(644, 3.00, rz), v(840, 3.00, rz), 0.06, 0.06);
    for (let x = 650; x <= 840; x += 6) box(shores, m.rail, x, 2.98, rz, 0.08, 1.04, 0.08);
  }
  // Neat row of chamfered precast concrete New Jersey barrier blocks along verge (ref: 03.jpg!)
  for (let x = 556; x <= 836; x += 5.2) {
    box(shores, m.concretePier, x, 2.66, -16.4, 2.0, 0.36, 0.62);
    box(shores, m.concretePier, x, 3.06, -16.4, 1.96, 0.48, 0.32);
  }
  // Galvanized wire/chain-link security perimeter fencing behind both verges (ref: 03.jpg & 04.jpg!)
  for (const fz of [-14.8, -40.8]) {
    beam(shores, m.rail, v(552, 4.45, fz), v(840, 4.45, fz), 0.06, 0.06);
    beam(shores, m.rail, v(552, 3.45, fz), v(840, 3.45, fz), 0.05, 0.05);
    for (let x = 554; x <= 840; x += 5.0) box(shores, m.rail, x, 3.55, fz, 0.08, 2.2, 0.08);
  }
  for (let x = 520; x <= 828; x += 38) {
    rs.lamp(x, -19.0, Math.PI, { y: 2.47, height: 9.5, reach: 1.8 });
    rs.grate(x + 8, -20.9, { y: 2.43 });
  }

  // West: Tsing Yi Hong Wan Road (z = +46 m) & CT9 access road (z = -58 m) extending smoothly into inland fade!
  box(shores, groundRoad, -712, 2.38, 46, 430, 0.08, 15.8);
  rs.fade([[-926, 38.1], [-926, 53.9]], { surface: groundRoadFade, width: 110, out: 108, ends: 0, side: 1, y: 2.42 });
  box(shores, groundRoad, -692, 2.38, -58, 408, 0.08, 12.0);
  rs.fade([[-896, -64.0], [-896, -52.0]], { surface: groundRoadFade, width: 110, out: 108, ends: 0, side: 1, y: 2.42 });
  rs.line([[-920, 46], [-498, 46]], { y: 2.43, color: "white", width: 0.14, dash: 3.0, gap: 5.0 });
  rs.line([[-920, 38.4], [-498, 38.4]], { y: 2.43, color: "yellow", width: 0.14 });
  rs.line([[-920, 53.6], [-498, 53.6]], { y: 2.43, color: "yellow", width: 0.14 });
  rs.rail([[-595, 37.5], [-535, 37.5]], { y: 2.44, panel: 2.4 });
  for (const rz of [37.5, 54.5]) {
    const xEnd = rz < 45 ? -595 : -530;
    beam(shores, m.rail, v(-832, 3.40, rz), v(xEnd, 3.40, rz), 0.08, 0.08);
    beam(shores, m.rail, v(-832, 2.96, rz), v(xEnd, 2.96, rz), 0.06, 0.06);
    for (let x = -830; x <= xEnd; x += 6) box(shores, m.rail, x, 2.94, rz, 0.08, 1.04, 0.08);
  }
  for (let x = -828; x <= -518; x += 38) {
    rs.lamp(x, 37.0, 0, { y: 2.44, height: 9.5, reach: 1.8 });
    rs.grate(x + 8, 38.9, { y: 2.43 });
  }
  rs.finish("port_roads");

  // ---- 4. Official HK_PROPS.tree & HK_PROPS.garden — Irregular Tropical Roadside Trees & Low Fence Shrubs ----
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
  // Natural irregular 6–13 m tropical roadside trees & lush low fence-line understorey shrubs (ref: 03.jpg, 04.jpg & 01.jpg!)
  const eastNorthRoadTrees = [
    [555, -42.2, 8.4, "feather", 7.2], [567, -45.2, 11.8, "olive", 9.4], [583, -42.8, 9.2, "big", 7.8],
    [599, -45.4, 12.6, "feather", 10.2], [612, -42.0, 7.6, "airy", 6.8], [629, -44.8, 11.2, "olive", 9.0],
    [643, -42.6, 10.8, "big", 8.8], [662, -45.0, 8.9, "feather", 7.4], [676, -42.4, 11.4, "airy", 8.8],
    [708, -44.2, 12.2, "olive", 9.8], [726, -42.2, 9.1, "feather", 7.6], [744, -45.2, 11.6, "big", 9.4],
    [761, -42.6, 9.6, "airy", 8.0], [782, -44.4, 10.8, "feather", 8.8], [802, -43.2, 8.6, "olive", 7.2]
  ];
  eastNorthRoadTrees.forEach(([x, z, h, kind, sp], i) => {
    gKit.broadleaf(x, 2.42, z, h, { kind, spread: sp, base: 0.30, seed: 10 + i });
    // Irregular low shrubs tucked right behind the z = -40.8 perimeter fence (ref: 03.jpg & 04.jpg!)
    gKit.broadleaf(x + 3.6 + (i % 3) * 1.4, 2.42, -41.6 - (i % 2) * 1.2, 2.2 + (i % 4) * 0.65, { kind: "shrub", spread: 3.6, seed: 110 + i });
  });
  // South verge of Container Port Road South (irregular spacing & dense low fence shrubs along z = -14.0!)
  const eastSouthRoadTrees = [
    [558, -12.4, 7.8, "airy", 6.4], [574, -11.0, 10.2, "feather", 8.4],
    [604, -12.6, 11.2, "olive", 9.0], [625, -10.8, 8.4, "big", 7.2], [641, -12.4, 10.6, "feather", 8.6],
    [674, -11.4, 9.0, "airy", 7.4], [698, -12.6, 11.6, "olive", 9.4], [714, -11.0, 8.2, "feather", 7.0],
    [748, -12.4, 10.8, "big", 8.8], [768, -11.2, 9.2, "olive", 7.6], [790, -12.2, 8.0, "airy", 6.8]
  ];
  eastSouthRoadTrees.forEach(([x, z, h, kind, sp], i) => {
    gKit.broadleaf(x, 2.42, z, h, { kind, spread: sp, base: 0.32, seed: 50 + i });
    gKit.broadleaf(x + 4.4, 2.42, -13.6 + (i % 2) * 0.8, 2.0 + (i % 3) * 0.65, { kind: "shrub", spread: 3.4, seed: 160 + i });
  });
  // South-side under-bridge East verge (irregular organic clustering — breaks up uniform row in 01.jpg!)
  const eastSouthEdge = [
    [588, 27.5, 10.4, "olive", 8.6], [616, 24.0, 7.8, "airy", 6.6], [645, 31.0, 11.4, "big", 9.2],
    [689, 25.5, 8.9, "feather", 7.4], [744, 30.5, 10.8, "olive", 8.8], [784, 25.0, 8.2, "airy", 6.8]
  ];
  eastSouthEdge.forEach(([x, z, h, kind, sp], i) => {
    gKit.broadleaf(x, 2.42, z, h, { kind, spread: sp, base: 0.32, seed: 210 + i });
  });

  // West Tsing Yi roadside & industrial embankment scrub
  const westScrubTrees = [
    [-556, 22, 9.6, "olive", 8.0], [-588, 25, 11.2, "feather", 9.0], [-624, 21, 8.6, "airy", 7.2],
    [-672, 24, 11.6, "big", 9.4], [-710, 22, 9.8, "olive", 8.0], [-748, 24, 10.2, "feather", 8.4],
    [-504, 178, 8.6, "olive", 7.2], [-576, 184, 9.8, "big", 8.2], [-672, 180, 9.2, "feather", 7.6]
  ];
  westScrubTrees.forEach(([x, z, h, kind, sp], i) => {
    gKit.broadleaf(x, 2.42, z, h, { kind, spread: sp, base: 0.30, seed: 300 + i });
    if (i % 2 === 0) gKit.broadleaf(x - 4.5, 2.42, z + 2.2, 2.8 + (i % 3) * 0.7, { kind: "shrub", spread: 3.6, seed: 400 + i });
  });
  for (let x = 562; x <= 790; x += 18) {
    gKit.clump(x, 2.46, -42.2, "grass", 1.1, { count: 3, seed: x + 99 });
    gKit.clump(x + 5, 2.46, -13.8, "grass", 1.0, { count: 3, seed: x + 151 });
    gKit.clump(x + 4, 2.46, 26.5, "grass", 1.1, { count: 3, seed: x + 211 });
  }
  gKit.plant("coastal_woodland");

  return { mastPts, quayMats: [eastQuayMat, westQuayMat, eastFadeMesh.material, westFadeMesh.material] };
};
