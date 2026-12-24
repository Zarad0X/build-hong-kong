/* 香港美利酒店近景塔身：924 個斜向深凹窗格（Blender 模組）、窗框、轉角牆與頂部牆身。
 * The tower, close range. Bays come from window-bay.js and window-bay-short.js; glass, frames and louvres
 * are placed on the slanted opening of each. */
window.buildTheMurrayTower = C => {
  const {T, hk, m, gTower, gNight, pushInst, addBox, makeChamferedPrism,
    HX, HZ, CHAM, CORNER_SPAN, BAY_L, BAY_S, Y_ARCH_TOP, FLOORS, FH, Y_SHAFT_TOP, Y_CROWN_TOP} = C;
  const PI = Math.PI, rng = hk.rng(19692018);
  gTower.add(new T.Mesh(makeChamferedPrism(HX - 1.95, HZ - 1.95, 1.45, Y_ARCH_TOP, 90), m.roomBack));

  // Corner piers with a 45-degree chamfer, from the arcade to the crown.
  const s = new T.Shape([[-CORNER_SPAN, 0], [-CHAM, 0], [0, CHAM], [0, CORNER_SPAN], [-2.15, CORNER_SPAN], [-2.15, 2.15], [-CORNER_SPAN, 2.15]].map(q => new T.Vector2(...q)));
  const corner = new T.ExtrudeGeometry(s, {depth: Y_CROWN_TOP - Y_ARCH_TOP, bevelEnabled: false, curveSegments: 1}).rotateX(-PI / 2);
  for (const [x, z, ry] of [[HX, HZ, 0], [HX, -HZ, PI / 2], [-HX, -HZ, PI], [-HX, HZ, -PI / 2]]) pushInst(gTower, corner, m.tower, x, Y_ARCH_TOP, z, 1, 1, 1, 0, ry, 0);

  // Bays that carry louvres instead of a window: face-floor-bay, read off the photographs of January 2021
  // (Garden Road), May 2020 (Cotton Tree Drive) and October 2021 (north-east end).
  const louvres = new Set(["1-0-0", "1-1-1", "1-1-3", "1-1-5", "1-1-7", "1-1-10", "1-1-11", "0-1-11", "0-1-12", "2-1-5", "2-1-6"]);
  const long = {geo: window.theMurrayWindowBay(T), w: BAY_L, n: 14, e: 22.61, g0: [1.38, -.16], g1: [.20, -1.66]};
  const short = {geo: window.theMurrayWindowBayShort(T), w: BAY_S, n: 8, e: 11.76, g0: [-1.25, -.16], g1: [-.19, -1.54]};
  const faces = [{f: long, x: 0, z: HZ, ry: 0}, {f: long, x: 0, z: -HZ, ry: PI}, {f: short, x: HX, z: 0, ry: PI / 2}, {f: short, x: -HX, z: 0, ry: -PI / 2}];
  faces.forEach(({f, x: fx, z: fz, ry}, id) => {
    const c = Math.cos(ry), sn = Math.sin(ry), at = (lx, lz) => [fx + lx * c + lz * sn, fz - lx * sn + lz * c];
    const dx = f.g1[0] - f.g0[0], dz = f.g1[1] - f.g0[1], len = Math.hypot(dx, dz), hand = dx < 0 ? 1 : -1;
    const nx = dz / len * hand, nz = -dx / len * hand, turn = ry + Math.atan2(nx, nz);
    const mid = [(f.g0[0] + f.g1[0]) / 2, (f.g0[1] + f.g1[1]) / 2];
    // along: metres along the pane from its middle; out: metres in front of it.
    const pane = (bx, along, out) => at(bx + mid[0] + dx / len * along + nx * out, mid[1] + dz / len * along + nz * out);
    for (let fl = 0; fl < FLOORS; fl++) for (let b = 0; b < f.n; b++) {
      const y = Y_ARCH_TOP + fl * FH, bx = -f.e + (b + .5) * f.w, [wx, wz] = at(bx, 0);
      pushInst(gTower, f.geo, m.tower, wx, y, wz, 1, 1, 1, 0, ry, 0);
      const put = (mat, along, out, cy, w, h, d) => { const [x, z] = pane(bx, along, out); addBox(gTower, mat, x, y + cy, z, w, h, d, turn); };
      const glow = rng();
      if (louvres.has(`${id}-${fl}-${b}`)) { put(m.louverDark, 0, .02, 1.79, len - .06, 2.54, .14); continue; }
      put(m.glass, 0, .01, 1.76, len - .08, 2.54, .04);
      // Dark frame, heavier along the sill.
      put(m.frame, 0, .04, .46, len, .13, .13); put(m.frame, 0, .02, 3.03, len, .09, .11);
      put(m.frame, -len / 2 + .035, .02, 1.79, .07, 2.5, .11); put(m.frame, len / 2 - .035, .02, 1.79, .07, 2.5, .11);
      if (glow > .5) { const [x, z] = pane(bx, 0, .05); addBox(gNight, glow > .74 ? m.nightWarm : m.nightSoft, x, y + 1.80, z, len - .16, 2.36, .02, turn); }
    }
  });

  // Crown: a plain parapet that screens the roof terrace. The ribs between the bays run 2.1 m up into it.
  const h = Y_CROWN_TOP - Y_SHAFT_TOP, y = (Y_SHAFT_TOP + Y_CROWN_TOP) / 2, t = .46;
  addBox(gTower, m.tower, 0, y, HZ - t / 2, 45.22, h, t); addBox(gTower, m.tower, 0, y, -HZ + t / 2, 45.22, h, t);
  addBox(gTower, m.tower, HX - t / 2, y, 0, t, h, 23.52); addBox(gTower, m.tower, -HX + t / 2, y, 0, t, h, 23.52);
  for (let i = 0; i <= 14; i++) for (const side of [-1, 1]) addBox(gTower, m.tower, -22.61 + i * BAY_L, Y_SHAFT_TOP + 1.06, side * (HZ + .05), .42, 2.12, .12);
  for (let j = 0; j <= 8; j++) for (const side of [-1, 1]) addBox(gTower, m.tower, side * (HX + .05), Y_SHAFT_TOP + 1.06, -11.76 + j * BAY_S, .12, 2.12, .42);
  // Two louvred openings near the Garden Road end of the crown (north-east face, October 2021).
  for (const z of [-8.8, -5.6]) addBox(gTower, m.louverDark, HX + .01, Y_CROWN_TOP - 1.25, z, .06, .72, 2.45);
};
