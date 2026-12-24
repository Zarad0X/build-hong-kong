/* 香港美利酒店近景拱廊：22 道深拱、四個內凹轉角、井字斜格天花與吊扇、斜道、大堂玻璃與室內。
 * The arcade, close range. Arches and corners are Blender parts; behind them a gallery 4 m deep runs round
 * the core, with a ramp on the Cotton Tree Drive side climbing from the deck (3.85) to the hall above the lobby. */
window.buildTheMurrayArcade = C => {
  const {T, hk, m, K, gArches, gNight, pushInst, addBox, addCyl, ARCH_L, ARCH_S, EL, ES} = C, PI = Math.PI;
  const FX = 26.2, FZ = 15.35, DECK = 3.85, TOP = 16.90;
  const arch = window.theMurrayColonnadeArch(T), corner = window.theMurrayCornerArch(T);
  for (let i = 0; i < 7; i++) for (const s of [1, -1]) pushInst(gArches, arch, m.arch, -EL + (i + .5) * ARCH_L, DECK, s * FZ, 1, 1, 1, 0, s > 0 ? 0 : PI, 0);
  for (let j = 0; j < 4; j++) for (const s of [1, -1]) pushInst(gArches, arch, m.arch, s * FX, DECK, -ES + (j + .5) * ARCH_S, ARCH_S / ARCH_L, 1, 1, 0, s * PI / 2, 0);
  for (const [x, z, ry] of [[FX, FZ, 0], [FX, -FZ, PI / 2], [-FX, -FZ, PI], [-FX, FZ, -PI / 2]]) pushInst(gArches, corner, m.arch, x, DECK, z, 1, 1, 1, 0, ry, 0);
  // On the court side the piers run down to the ground.
  for (let i = 1; i < 7; i++) addBox(gArches, m.arch, -EL + i * ARCH_L, DECK / 2, FZ - 1.35, .98, DECK + .02, 2.7);
  for (const s of [1, -1]) K.prism(gArches, m.arch, [[s * 23.17, FZ], [s * 24.11, FZ], [s * 24.11, FZ - 2.09], [s * 26.2, FZ - 2.09], [s * 26.2, FZ - 3.0], [s * 23.17, FZ - 3.0]], 0, DECK + .01, {top: null});
  // Ledge between arcade and tower.
  K.wall(gArches, m.arch, [[-FX, FZ], [FX, FZ], [FX, -FZ], [-FX, -FZ]], TOP - .4, TOP + .001, 2.2, {closed: true});

  // ---- Ceiling: a flat pale slab with thin ribs at 45 degrees, 1.9 m apart measured square to them (July 2018).
  const IN = {x: 23.5, z: 12.65}, CORE = {x: 19.1, z: 8.5}, Y = 16.0, RAMP = 9.5;
  const rib = (ax, az, bx, bz) => { const l = Math.hypot(bx - ax, bz - az); if (l > .4) addBox(gArches, m.rib, (ax + bx) / 2, Y - .17, (az + bz) / 2, l, .34, .08, Math.atan2(-(bz - az), bx - ax)); };
  // Clip each diagonal to a rectangle.
  const lattice = (x0, x1, z0, z1, pitch = 2.7) => { for (const s of [1, -1]) for (let c = -90; c < 90; c++) { const k = c * pitch; // z = s*x + k
    let a = x0, b = x1; const xa = (z0 - k) / s, xb = (z1 - k) / s; a = Math.max(a, Math.min(xa, xb)); b = Math.min(b, Math.max(xa, xb)); if (b > a) rib(a, s * a + k, b, s * b + k); } };
  lattice(-IN.x, IN.x, 6.9, IN.z); lattice(-IN.x, IN.x, -IN.z, -CORE.z); lattice(CORE.x, IN.x, -CORE.z, 6.9); lattice(-IN.x, -CORE.x, -CORE.z, 6.9);
  K.field(gArches, m.ceiling, [[-IN.x - .3, -IN.z - .3], [IN.x + .3, -IN.z - .3], [IN.x + .3, IN.z + .3], [-IN.x - .3, IN.z + .3]], Y, {down: true});
  // Ceiling fans, one to a bay: a ring on three rods round red-brown blades, lit along its lower edge
  // (July 2018; across Garden Road, July 2022: 2.4 m wide, 13.35 m above the lane).
  const ring = new T.TorusGeometry(1.18, .038, 6, 36).rotateX(PI / 2), lit = new T.TorusGeometry(1.15, .024, 4, 36).rotateX(PI / 2).translate(0, -.035, 0), blade = new T.BoxGeometry(1.04, .02, .20).rotateX(.22).translate(.62, 0, 0);
  const fan = (x, z, k) => {
    const y = 13.35, top = 14.95; pushInst(gArches, ring, m.bronzeDark, x, y, z, 1, 1, 1); pushInst(gArches, lit, m.ember, x, y, z, 1, 1, 1); addCyl(gArches, m.bronzeDark, x, (y + Y) / 2, z, .024, Y - y); addCyl(gArches, m.bronzeDark, x, y + .03, z, .10, .18);
    for (let i = 0; i < 3; i++) { const a = k + i * 2 * PI / 3; pushInst(gArches, blade, m.timber, x, y, z, 1, 1, 1, 0, a, 0); const l = Math.hypot(1.18, top - y); addBox(gArches, m.frame, x + Math.cos(a) * .59, (y + top) / 2, z - Math.sin(a) * .59, l, .018, .018, a, 0, -Math.atan2(top - y, 1.18)); }
  };
  for (let i = 0; i < 7; i++) { const x = -EL + (i + .5) * ARCH_L; fan(x, RAMP, i); fan(x, -10.6, i * 1.7); }
  for (let j = 0; j < 4; j++) { const z = -ES + (j + .5) * ARCH_S; if (z < 3 && z > -8) { fan(21.3, z, j); fan(-21.3, z, j * 1.3); } }

  // ---- Core. Levels and joints solved on the photograph taken straight on from Garden Road in July 2022: glass
  // to 7.66, a gold transom, louvres, a gold line at 9.34, white panels, a bronze cap at 11.95; above it a
  // set-back wall of tall bronze panels, washed with light from the ceiling. Three panels to an arch.
  const S = 6.9, P = ARCH_L / 3, face = [[-CORE.x, S], [CORE.x, S], [CORE.x, -CORE.z], [-CORE.x, -CORE.z]];
  K.wall(gArches, m.innerBand, face, 9.58, 11.95, .3, {closed: true, top: m.innerBand}); K.wall(gArches, m.gold, face, 11.95, 12.25, .34, {closed: true, proud: .03}); K.wall(gArches, m.gold, face, 9.34, 9.58, .34, {closed: true, proud: .03});
  K.wall(gArches, m.bronzeWall, [[-17.6, 5.6], [17.6, 5.6], [17.6, -6.9], [-17.6, -6.9]], 12, Y, 0, {closed: true}); K.field(gArches, m.lobbyDark, [[-19, -8.4], [19, -8.4], [19, 6.8], [-19, 6.8]], 12.2);
  const glazed = (a, b, y0, y1, step = 1.62) => {
    const l = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.round(l / step), ry = Math.atan2(-(b[1] - a[1]), b[0] - a[0]);
    K.wall(gArches, m.lobbyGlass, [a, b], y0, y1, 0);
    for (let i = 0; i <= n; i++) addBox(gArches, m.bronzeDark, a[0] + (b[0] - a[0]) * i / n, (y0 + y1) / 2, a[1] + (b[1] - a[1]) * i / n, .07, y1 - y0, .16, ry);
    K.wall(gArches, m.bronzeDark, [a, b], y0, y0 + .14, .12, {proud: .06}); K.wall(gArches, m.bronzeDark, [a, b], y1 - .12, y1, .12, {proud: .06});
  };
  // Garden Road and the short sides: glazing below, louvres with thin gold lines above.
  const sides = [[[CORE.x, -CORE.z], [-CORE.x, -CORE.z]], [[CORE.x, S], [CORE.x, -CORE.z]], [[-CORE.x, -CORE.z], [-CORE.x, S]]];
  for (const [a, b] of sides) {
    const l = Math.hypot(b[0] - a[0], b[1] - a[1]), ry = Math.atan2(-(b[1] - a[1]), b[0] - a[0]);
    K.wall(gArches, a[1] === b[1] ? m.entryGlass : m.lobbyGlass, [a, b], DECK, 7.66, 0); K.wall(gArches, m.louverDark, [a, b], 7.88, 9.34, 0); K.wall(gArches, m.gold, [a, b], 7.66, 7.88, .14, {proud: .06}); K.wall(gArches, m.gold, [a, b], DECK, DECK + .12, .12, {proud: .04});
    for (const y of [8.45, 8.90]) K.wall(gArches, m.gold, [a, b], y, y + .035, .05, {proud: .05});
    for (let u = P / 2; u < l / 2; u += P) for (const k of [-1, 1]) { const t = .5 + k * u / l; addBox(gArches, m.gold, a[0] + (b[0] - a[0]) * t, (DECK + 9.34) / 2, a[1] + (b[1] - a[1]) * t, .055, 9.34 - DECK, .12, ry); }
  }
  // Behind the glass: floor, dark back wall, a timber slat ceiling and warm lamps; sheer curtains in some bays.
  K.wall(gArches, m.room, [[3.32, -3.4], [15, -3.4], [15, 5.4], [-15, 5.4], [-15, -3.4], [-3.32, -3.4]].reverse(), DECK, 7.7, 0); K.field(gArches, m.lobbyFloor, [[-19, -8.4], [19, -8.4], [19, 6.7], [-19, 6.7]], DECK + .02); K.field(gArches, m.slats, [[-19, -8.4], [19, -8.4], [19, 6.8], [-19, 6.8]], 7.60, {down: true});
  for (const [a, b] of [[17.6, 13.8], [9.0, 7.2], [-9.4, -12.6], [-16, -18.4]]) K.wall(gArches, m.curtain, [[a, -7.9], [b, -7.9]], DECK + .05, 7.55, 0);
  // The entrance in the middle arch: a gold-framed door, a lit niche in depth, and a gold lattice in the next bay.
  for (const x of [.70, -.56]) addBox(gArches, m.gold, x, DECK + 1.42, -CORE.z - .04, .09, 2.84, .14); addBox(gArches, m.gold, .07, DECK + 2.82, -CORE.z - .04, 1.34, .09, .14);
  // The hall runs back between boarded walls under a lower ceiling of red-brown slats, with shelves glowing at the
  // far end and small lamps on the way (July 2022).
  { const w0 = -3.32, w1 = 3.32, z0 = -8.25, z1 = 2.6, top = 7.25;
    K.wall(gArches, m.hall, [[w1, z0], [w1, z1], [w0, z1], [w0, z0]], DECK, top, 0); K.field(gArches, m.hallFloor, [[w0, z0], [w1, z0], [w1, z1], [w0, z1]], DECK + .04);
    K.field(gArches, m.hallSlats, [[w0, z0], [w1, z0], [w1, z1], [w0, z1]], top, {down: true}); K.wall(gArches, m.hall, [[w1, z0 - .02], [w0, z0 - .02]], top, 7.66, 0);
    for (const [x, y, w] of [[1.5, 5.05, 1.9], [1.5, 5.5, 1.9], [1.5, 5.95, 1.9], [-1.7, 5.05, 1.3], [-1.7, 5.5, 1.3]]) addBox(gArches, m.hallGlow, x, y, z1 - .1, w, .10, .06);
    addBox(gArches, m.timber, 1.5, DECK + .5, .9, 2.2, 1.0, .6); addBox(gArches, m.hallGlow, 1.5, DECK + 1.02, .62, 2.1, .04, .05); addBox(gArches, m.hall, -.75, DECK + 1.5, -2.4, .16, 3.0, 2.2);
    for (const [x, z] of [[2.1, -6.2], [1.0, -4.1], [2.2, -1.9], [-2.3, -5.1], [-1.9, -1.2]]) addCyl(gArches, m.hallGlow, x, top - .03, z, .07, .05, 0, 0, true);
    for (const [x, y, z] of [[2.5, 6.15, -3.4], [-2.4, 6.35, -3.0]]) { addCyl(gArches, m.hallGlow, x, y, z, .085, .15, 0, 0, true); addCyl(gArches, m.frame, x, (y + top) / 2, z, .012, top - y, 0, 0, true); } }
  for (let i = 0; i <= 6; i++) addBox(gArches, m.goldLit, -5.0 - i * .36, 5.72, -7.7, .035, 1.62, .05); for (let j = 0; j <= 7; j++) addBox(gArches, m.goldLit, -6.08, 4.92 + j * .23, -7.7, 2.2, .03, .05);
  // White podium wall that closes the arcade behind the outer piers on the short sides stays open to the deck.

  // ---- Ramp behind the court piers. Its parapet tops were solved along the photograph of May 2020:
  // 8.86 m at x = -2.8, 10.03 at 3.6, 11.17 at 10.2, level at 11.8 from x = 13.8.
  const y = x => Math.min(10.35, 3.85 + .1785 * Math.max(0, x + 23)), xs = [-23, 13.41, 22.2];
  const run = z => xs.map(x => [x, z]), z1 = 12.0, z0 = 7.0;
  K.wall(gArches, m.rampWall, run(z1), x => y(x) - .64, x => y(x) + 1.22, .3, {top: null}); K.wall(gArches, m.bronze, run(z1), x => y(x) + 1.22, x => y(x) + 1.44, .36, {proud: .03}); K.wall(gArches, m.bronze, run(z1), x => y(x) - .9, x => y(x) - .64, .36, {proud: .03, bottom: true});
  // Inner side: the panelled wall of the core with a bronze line that climbs with the ramp.
  K.wall(gArches, m.innerWall, run(z0), x => y(x) - .1, 12.25, 0); K.wall(gArches, m.bronze, run(z0), x => y(x) + 1.22, x => y(x) + 1.40, .1, {proud: .12}); K.wall(gArches, m.wallPlain, run(z0 + .32), x => y(x), x => y(x) + 1.22, .3);
  K.drape(gArches, m.ramp, run(z1 - .3), run(z0 + .3), x => y(x) + .01, {across: 2, step: 2}); K.drape(gArches, m.soffit, run(z0 + .3), run(z1), x => y(x) - .86, {across: 1, step: 9});
  // Foot of the ramp: thick white ends on a bronze plinth, then glass.
  for (const z of [z1 - .15, z0 + .5]) { addBox(gArches, m.wallPlain, -25.1, DECK + .62, z, 4.4, 1.0, .5); addBox(gArches, m.bronze, -25.1, DECK + 1.18, z, 4.46, .14, .56); addBox(gArches, m.bronze, -25.1, DECK + .08, z, 4.46, .16, .56); }
  for (const z of [z1 + .95, z0 - .6]) { addBox(gArches, m.glassRail, -26.4, DECK + .55, z, .02, 1.05, 1.7); addBox(gArches, m.bronze, -26.4, DECK + 1.09, z, .06, .04, 1.7); }
  // Bronze door portal in the core wall beside the ramp.
  addBox(gArches, m.bronze, -19.8, DECK + 2.0, z0 + .06, 1.5, 2.9, .16); addBox(gArches, m.lobbyDark, -19.8, DECK + 1.95, z0 + .15, 1.1, 2.7, .02);

  // ---- Lobby front below the ramp: a lower hall level with the court, an upper one level with the deck and bridge.
  const G = 11.0, top = x => y(x) - .92, W0 = -23.17, W1 = 23.17;
  K.wall(gArches, m.bronze, [[W0, G], [W1, G]], 3.42, 3.90, .3, {proud: .08}); glazed([W0, G], [W1, G], .02, 3.42, 1.55);
  K.wall(gArches, m.lobbyGlass, [[-16.5, G], [13.41, G], [W1, G]], 3.9, top, 0); for (let x = -15; x <= 21.6; x += 1.55) addBox(gArches, m.bronzeDark, x, (3.9 + top(x)) / 2, G + .02, .07, top(x) - 3.9, .14);
  // Doors on the axis of the court, framed in lighter bronze.
  for (const x of [-9.7, -3.2, 9.7]) { for (const k of [-1.55, 0, 1.55]) addBox(gArches, m.bronze, x + k, 1.5, G + .08, .12, 3.0, .16); addBox(gArches, m.bronze, x, 2.95, G + .08, 3.2, .14, .16); for (const k of [-.9, .9]) addBox(gArches, m.bronze, x + k * .18, 1.2, G + .12, .04, 1.3, .06); }
  // Inside: black marble floor, ribbed curtains, stone desk, timber wall and lamps in depth.
  K.field(gArches, m.lobbyFloor, [[-23.1, -2], [23.1, -2], [23.1, G], [-23.1, G]], .03); K.wall(gArches, m.timberWall, [[23.1, 1.2], [-23.1, 1.2]].reverse(), .03, 3.4, 0); K.field(gArches, m.ceilingWarm, [[-23.1, 1.2], [23.1, 1.2], [23.1, G], [-23.1, G]], 3.38, {down: true});
  K.field(gArches, m.lobbyFloor, [[-19, 4.8], [23.1, 4.8], [23.1, G], [-19, G]], 3.92); K.wall(gArches, m.room, [[-19, 6.95], [23.1, 6.95]], 3.92, 9.3, 0);
  K.wall(gArches, m.wallPlain, [[-23.1, 1.2], [-23.1, G]].reverse(), 0, 3.4, 0); K.wall(gArches, m.wallPlain, [[23.1, G], [23.1, 1.2]].reverse(), 0, 3.4, 0);
  for (const [a, b] of [[-21.5, -15.5], [2.5, 6.4], [14, 21.5]]) K.wall(gArches, m.curtain, [[a, 10.3], [b, 10.3]], .05, 3.35, 0);
  addBox(gArches, m.lobbyMarble, -6.4, .62, 4.2, 5.2, 1.15, .9); addBox(gArches, m.lobbyDark, -6.4, 1.22, 4.2, 5.4, .06, 1.05);
  for (let i = 0; i < 8; i++) { addBox(gArches, m.lampWarm, -18.5 + i * 5.2, 2.2, 1.3, .16, 1.0, .08); addCyl(gArches, m.lampWarm, -17 + i * 4.9, 3.36, 8.4, .11, .02); }
  for (let i = 0; i < 6; i++) addBox(gArches, m.lampWarm, -9 + i * 5.4, 6.4, 7.0, .2, .9, .08);
  // Evening light on the soffits and in the halls. Washes brighten what is behind them, strongest at the top.
  const beam = hk.canvas(8, 128, (c, w, h) => { const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, "#fff"); g.addColorStop(.35, "#8a8a8a"); g.addColorStop(1, "#000"); c.fillStyle = g; c.fillRect(0, 0, w, h); });
  const wash = new T.MeshBasicMaterial({color: 0x8a5c2c, map: beam, transparent: true, depthWrite: false, blending: T.AdditiveBlending, side: T.DoubleSide}), sky = wash.clone(); sky.map = null; sky.color.set(0x4a3118);
  const veil = (w, y0, y1, x, z, ry) => { const o = new T.Mesh(new T.PlaneGeometry(w, y1 - y0), wash); o.position.set(x, (y0 + y1) / 2, z); o.rotation.y = ry; gNight.add(o); };
  veil(38.8, 4, 12.9, 0, -CORE.z - .42, PI); veil(38.8, 5, 12.9, 0, S + .42, 0); for (const s of [1, -1]) veil(S + CORE.z + .8, 4, 12.9, s * (CORE.x + .42), (S - CORE.z) / 2, s * PI / 2);
  for (const [x0, x1, za, zb] of [[-23.4, 23.4, 6.5, 12.6], [-23.4, 23.4, -12.6, -9], [19.6, 23.4, -9, 6.5], [-23.4, -19.6, -9, 6.5]]) K.field(gNight, sky, [[x0, za], [x1, za], [x1, zb], [x0, zb]], 15.15, {down: true});
  // The faces of the piers that look into the arcade.
  for (const s of [1, -1]) for (let i = 1; i < 7; i++) veil(1.3, 4.2, 12.9, -EL + i * ARCH_L, s * 12.55, 0);
  addBox(gNight, m.nightWarm, 0, 1.75, G - .3, 43, 3.1, .04); addBox(gNight, m.nightWarm, 0, 5.6, -CORE.z + .3, 37, 3.2, .04); addBox(gNight, m.nightSoft, 0, 12.92, -CORE.z + .6, 37, .1, .3); 
};
