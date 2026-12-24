/* 香港美利酒店近景塔身：880 個斜向深凹窗格（Blender 模組）、貫通直肋、窗框、轉角柱與頂部牆身。
 * The tower, close range. Bays come from window-bay.js and window-bay-short.js: a broad band over a recess.
 * The ribs stand proud of the bands and run through all storeys; glass, frames and louvres are placed on the
 * slanted opening of each bay. */
window.buildTheMurrayTower = C => {
  const {T, hk, m, gTower, gNight, pushInst, addBox, makeChamferedPrism,
    HX, HZ, CHAM, BAY_L, BAY_S, EL, ES, Y_ARCH_TOP, FLOORS, FH, OPEN, PROUD, RIB, Y_RIB_TOP, Y_CROWN_TOP} = C;
  const PI = Math.PI, rng = hk.rng(19692018), BX = HX - PROUD, BZ = HZ - PROUD;
  gTower.add(new T.Mesh(makeChamferedPrism(HX - 1.95, HZ - 1.95, 1.45, Y_ARCH_TOP - .2, 90), m.roomBack));

  // Corner piers with a 45-degree chamfer, in the plane of the ribs; above them the crown, set back to the bands.
  const pier = (cham, wing, h) => new T.ExtrudeGeometry(new T.Shape([[-wing, 0], [-cham, 0], [0, cham], [0, wing], [-1.7, wing], [-1.7, 1.7], [-wing, 1.7]].map(q => new T.Vector2(...q))), {depth: h, bevelEnabled: false, curveSegments: 1}).rotateX(-PI / 2);
  const low = pier(CHAM, HX - EL + .30, Y_RIB_TOP - Y_ARCH_TOP), top = pier(1.85, BX - EL + .02, Y_CROWN_TOP - Y_RIB_TOP + .4);
  for (const [sx, sz, ry] of [[1, 1, 0], [1, -1, PI / 2], [-1, -1, PI], [-1, 1, -PI / 2]]) {
    pushInst(gTower, low, m.tower, sx * HX, Y_ARCH_TOP, sz * HZ, 1, 1, 1, 0, ry, 0);
    pushInst(gTower, top, m.tower, sx * BX, Y_RIB_TOP - .4, sz * BZ, 1, 1, 1, 0, ry, 0);
  }

  // Bays that carry louvres instead of a window: face-floor-bay, read off the photographs of July 2022
  // (Garden Road), May 2020 (Cotton Tree Drive) and October 2021 (north-east end).
  const louvres = new Set(["1-0-0", "1-1-1", "1-1-3", "1-1-5", "1-1-8", "1-1-11", "1-1-12", "0-1-11", "0-1-12", "2-1-5", "2-1-6"]);
  // Slots in the crown just above the ribs: eight on Garden Road in a symmetrical row, two at the north-east end.
  const slots = {1: [1, 2, 4, 6, 7, 9, 11, 12], 2: [6, 7]};
  const long = {geo: window.theMurrayWindowBay(T), w: BAY_L, n: 14, e: EL, g0: [1.41, -.14], g1: [.08, -1.30]};
  const short = {geo: window.theMurrayWindowBayShort(T), w: BAY_S, n: 8, e: ES, g0: [-1.32, -.14], g1: [-.08, -1.24]};
  const faces = [{f: long, x: 0, z: BZ, ry: 0}, {f: long, x: 0, z: -BZ, ry: PI}, {f: short, x: BX, z: 0, ry: PI / 2}, {f: short, x: -BX, z: 0, ry: -PI / 2}];
  faces.forEach(({f, x: fx, z: fz, ry}, id) => {
    const c = Math.cos(ry), sn = Math.sin(ry), at = (lx, lz) => [fx + lx * c + lz * sn, fz - lx * sn + lz * c];
    const wall = (mat, lx, lz, y0, y1, w, d) => { const [x, z] = at(lx, lz); addBox(gTower, mat, x, (y0 + y1) / 2, z, w, y1 - y0, d, ry); };
    const dx = f.g1[0] - f.g0[0], dz = f.g1[1] - f.g0[1], len = Math.hypot(dx, dz), hand = dx < 0 ? 1 : -1;
    const nx = dz / len * hand, nz = -dx / len * hand, turn = ry + Math.atan2(nx, nz);
    const mid = [(f.g0[0] + f.g1[0]) / 2, (f.g0[1] + f.g1[1]) / 2];
    // along: metres along the pane from its middle; out: metres in front of it.
    const pane = (bx, along, out) => at(bx + mid[0] + dx / len * along + nx * out, mid[1] + dz / len * along + nz * out);
    for (let i = 1; i < f.n; i++) wall(m.tower, i * f.w - f.e, (PROUD - .18) / 2, Y_ARCH_TOP, Y_RIB_TOP, RIB, PROUD + .18);
    wall(m.tower, 0, -.23, Y_ARCH_TOP + FLOORS * FH, Y_CROWN_TOP, 2 * f.e, .46);
    for (const b of slots[id] || []) wall(m.slot, (b + .5) * f.w - f.e, 0, Y_RIB_TOP + .10, Y_RIB_TOP + .62, f.w - RIB - .1, .03);
    for (let fl = 0; fl < FLOORS; fl++) for (let b = 0; b < f.n; b++) {
      const y = Y_ARCH_TOP + fl * FH, bx = -f.e + (b + .5) * f.w, [wx, wz] = at(bx, 0);
      pushInst(gTower, f.geo, m.tower, wx, y, wz, 1, 1, 1, 0, ry, 0);
      const put = (mat, along, out, y0, y1, w, d) => { const [x, z] = pane(bx, along, out); addBox(gTower, mat, x, y + (y0 + y1) / 2, z, w, y1 - y0, d, turn); };
      const glow = rng();
      if (louvres.has(`${id}-${fl}-${b}`)) { put(m.louverDark, 0, .02, .08, OPEN, len, .14); continue; }
      put(m.glass, 0, .01, .12, OPEN - .04, len - .06, .04);
      // Deep black frame of equal width all round, square in the corners.
      for (const [y0, y1] of [[.08, .22], [OPEN - .15, OPEN]]) put(m.frame, 0, .03, y0, y1, len, .13);
      for (const k of [-1, 1]) put(m.frame, k * (len / 2 - .07), .03, .2, OPEN - .13, .14, .13);
      if (glow > .5) put2(glow > .74 ? m.nightWarm : m.nightSoft);
      function put2(mat) { const [x, z] = pane(bx, 0, .05); addBox(gNight, mat, x, y + 1.2, z, len - .28, 2.0, .02, turn); }
    }
  });
};
