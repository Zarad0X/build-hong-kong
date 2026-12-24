/* 香港美利酒店近景拱廊：22 道深拱、四個內凹轉角、井字斜格天花與吊扇、斜道、大堂玻璃與室內。
 * The arcade, close range. Arches and corners are Blender parts; behind them a gallery 4 m deep runs round
 * the core, with a ramp on the Cotton Tree Drive side climbing from the deck (3.85) to the hall above the lobby. */
window.buildTheMurrayArcade = C => {
  const {T, hk, m, K, gArches, gNight, pushInst, addBox, addCyl, ARCH_L, ARCH_S} = C, PI = Math.PI;
  const FX = 26.2, FZ = 15.35, DECK = 3.85, TOP = 16.35;
  const arch = window.theMurrayColonnadeArch(T), corner = window.theMurrayCornerArch(T);
  for (let i = 0; i < 7; i++) for (const s of [1, -1]) pushInst(gArches, arch, m.arch, -22.61 + (i + .5) * ARCH_L, DECK, s * FZ, 1, 1, 1, 0, s > 0 ? 0 : PI, 0);
  for (let j = 0; j < 4; j++) for (const s of [1, -1]) pushInst(gArches, arch, m.arch, s * FX, DECK, -11.76 + (j + .5) * ARCH_S, ARCH_S / ARCH_L, 1, 1, 0, s * PI / 2, 0);
  for (const [x, z, ry] of [[FX, FZ, 0], [FX, -FZ, PI / 2], [-FX, -FZ, PI], [-FX, FZ, -PI / 2]]) pushInst(gArches, corner, m.arch, x, DECK, z, 1, 1, 1, 0, ry, 0);
  // On the court side the piers run down to the ground.
  for (let i = 1; i < 7; i++) addBox(gArches, m.arch, -22.61 + i * ARCH_L, DECK / 2, FZ - 1.35, 1.12, DECK + .02, 2.7);
  for (const s of [1, -1]) K.prism(gArches, m.arch, [[s * 22.05, FZ], [s * 23.15, FZ], [s * 23.15, FZ - 3.05], [s * 26.2, FZ - 3.05], [s * 26.2, FZ - 4.15], [s * 22.05, FZ - 4.15]], 0, DECK + .01, {top: null});
  // Ledge between arcade and tower.
  K.wall(gArches, m.arch, [[-FX, FZ], [FX, FZ], [FX, -FZ], [-FX, -FZ]], TOP - .4, TOP + .001, 2.2, {closed: true});

  // ---- Ceiling: a flat slab with ribs at 45 degrees, 0.5 m deep, about 1.35 m apart.
  const IN = {x: 23.5, z: 12.65}, CORE = {x: 19.1, z: 8.5}, Y = 15.45;
  const rib = (ax, az, bx, bz) => { const l = Math.hypot(bx - ax, bz - az); if (l > .4) addBox(gArches, m.rib, (ax + bx) / 2, Y - .25, (az + bz) / 2, l, .5, .11, Math.atan2(-(bz - az), bx - ax)); };
  // Clip each diagonal to a rectangle.
  const lattice = (x0, x1, z0, z1, pitch = 1.9) => { for (const s of [1, -1]) for (let c = -90; c < 90; c++) { const k = c * pitch; // z = s*x + k
    let a = x0, b = x1; const xa = (z0 - k) / s, xb = (z1 - k) / s; a = Math.max(a, Math.min(xa, xb)); b = Math.min(b, Math.max(xa, xb)); if (b > a) rib(a, s * a + k, b, s * b + k); } };
  lattice(-IN.x, IN.x, 6, IN.z); lattice(-IN.x, IN.x, -IN.z, -CORE.z); lattice(CORE.x, IN.x, -CORE.z, 6); lattice(-IN.x, -CORE.x, -CORE.z, 6);
  K.field(gArches, m.ceiling, [[-IN.x - .3, -IN.z - .3], [IN.x + .3, -IN.z - .3], [IN.x + .3, IN.z + .3], [-IN.x - .3, IN.z + .3]], Y, {down: true});
  // Ceiling fans, one to a bay: a bronze ring on three wires round red-brown blades (July 2018).
  const ring = new T.TorusGeometry(.80, .035, 6, 28).rotateX(PI / 2), blade = new T.BoxGeometry(.68, .02, .16).rotateX(.22).translate(.42, 0, 0);
  const fan = (x, z, k) => {
    const y = 13.05; pushInst(gArches, ring, m.bronzeDark, x, y, z, 1, 1, 1); addCyl(gArches, m.bronzeDark, x, (y + Y) / 2, z, .022, Y - y); addCyl(gArches, m.bronzeDark, x, y + .03, z, .09, .16);
    for (let i = 0; i < 3; i++) { const a = k + i * 2 * PI / 3; pushInst(gArches, blade, m.timber, x, y, z, 1, 1, 1, 0, a, 0); const l = Math.hypot(.8, 1.1); addBox(gArches, m.frame, x + Math.cos(a) * .4, y + .55, z - Math.sin(a) * .4, l, .008, .008, a, 0, -Math.atan2(1.1, .8)); }
  };
  for (let i = 0; i < 7; i++) { const x = -22.61 + (i + .5) * ARCH_L; fan(x, 8.82, i); fan(x, -10.6, i * 1.7); }
  for (let j = 0; j < 4; j++) { const z = -11.76 + (j + .5) * ARCH_S; if (z < 3 && z > -8) { fan(21.3, z, j); fan(-21.3, z, j * 1.3); } }

  // ---- Core: white panels between bronze lines, dark glazing below, a set-back wall in shadow above.
  const S = 6, face = [[-CORE.x, S], [CORE.x, S], [CORE.x, -CORE.z], [-CORE.x, -CORE.z]];
  K.wall(gArches, m.innerBand, face, 10.42, 12.62, .3, {closed: true, top: m.innerBand}); K.wall(gArches, m.bronze, face, 12.62, 12.86, .34, {closed: true, proud: .03}); K.wall(gArches, m.bronze, face, 10.18, 10.42, .34, {closed: true, proud: .03});
  K.wall(gArches, m.innerBack, [[-17, 5.4], [17, 5.4], [17, -6], [-17, -6]], 12.6, Y, 0, {closed: true}); K.field(gArches, m.lobbyDark, [[-19, -8.4], [19, -8.4], [19, 4.9], [-19, 4.9]], 12.5);
  // Lower storeys. Garden Road and the short sides: glazing with bronze mullions; louvres at the first floor.
  const glazed = (a, b, y0, y1, step = 1.62) => {
    const l = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.round(l / step), ry = Math.atan2(-(b[1] - a[1]), b[0] - a[0]);
    K.wall(gArches, m.lobbyGlass, [a, b], y0, y1, 0);
    for (let i = 0; i <= n; i++) addBox(gArches, m.bronzeDark, a[0] + (b[0] - a[0]) * i / n, (y0 + y1) / 2, a[1] + (b[1] - a[1]) * i / n, .07, y1 - y0, .16, ry);
    K.wall(gArches, m.bronzeDark, [a, b], y0, y0 + .14, .12, {proud: .06}); K.wall(gArches, m.bronzeDark, [a, b], y1 - .12, y1, .12, {proud: .06});
  };
  const sides = [[[CORE.x, -CORE.z], [-CORE.x, -CORE.z]], [[CORE.x, S], [CORE.x, -CORE.z]], [[-CORE.x, -CORE.z], [-CORE.x, S]]];
  for (const [a, b] of sides) { glazed(a, b, DECK, 7.3); K.wall(gArches, m.louverDark, [a, b], 7.42, 10.18, 0); K.wall(gArches, m.bronze, [a, b], 7.3, 7.42, .1, {proud: .05}); }
  // Rooms behind the glass on those sides: floor, pale back wall with doors, lamps.
  K.wall(gArches, m.room, [[-15, 4.4], [15, 4.4], [15, -4.6], [-15, -4.6]], DECK, 7.4, 0, {closed: true}); K.field(gArches, m.lobbyFloor, [[-19, -8.4], [19, -8.4], [19, 4.8], [-19, 4.8]], DECK + .02); K.field(gArches, m.ceilingWarm, [[-19, -8.4], [19, -8.4], [19, 4.9], [-19, 4.9]], 7.28, {down: true});
  for (let i = 0; i < 9; i++) addBox(gArches, m.lampWarm, -16 + i * 4, 6.2, -4.72, .5, .9, .05);
  // White podium wall that closes the arcade behind the outer piers on the short sides stays open to the deck.

  // ---- Ramp behind the court piers. Its parapet tops were solved along the photograph of May 2020:
  // 8.86 m at x = -2.8, 10.03 at 3.6, 11.17 at 10.2, level at 11.8 from x = 13.8.
  const y = x => Math.min(10.35, 3.85 + .1785 * Math.max(0, x + 23)), xs = [-23, 13.41, 22.2];
  const run = z => xs.map(x => [x, z]), z1 = 11.30, z0 = 6.05;
  K.wall(gArches, m.rampWall, run(z1), x => y(x) - .64, x => y(x) + 1.22, .3, {top: null}); K.wall(gArches, m.bronze, run(z1), x => y(x) + 1.22, x => y(x) + 1.44, .36, {proud: .03}); K.wall(gArches, m.bronze, run(z1), x => y(x) - .9, x => y(x) - .64, .36, {proud: .03, bottom: true});
  // Inner side: the panelled wall of the core with a bronze line that climbs with the ramp.
  K.wall(gArches, m.innerWall, run(z0), x => y(x) - .1, 12.7, 0); K.wall(gArches, m.bronze, run(z0), x => y(x) + 1.22, x => y(x) + 1.40, .1, {proud: .12}); K.wall(gArches, m.wallPlain, run(z0 + .32), x => y(x), x => y(x) + 1.22, .3);
  K.drape(gArches, m.ramp, run(z1 - .3), run(z0 + .3), x => y(x) + .01, {across: 2, step: 2}); K.drape(gArches, m.soffit, run(z0 + .3), run(z1), x => y(x) - .86, {across: 1, step: 9});
  // Foot of the ramp: thick white ends on a bronze plinth, then glass.
  for (const z of [z1 - .15, z0 + .5]) { addBox(gArches, m.wallPlain, -25.1, DECK + .62, z, 4.4, 1.0, .5); addBox(gArches, m.bronze, -25.1, DECK + 1.18, z, 4.46, .14, .56); addBox(gArches, m.bronze, -25.1, DECK + .08, z, 4.46, .16, .56); }
  for (const z of [z1 + .95, z0 - .6]) { addBox(gArches, m.glassRail, -26.4, DECK + .55, z, .02, 1.05, 1.7); addBox(gArches, m.bronze, -26.4, DECK + 1.09, z, .06, .04, 1.7); }
  // Bronze door portal in the core wall beside the ramp.
  addBox(gArches, m.bronze, -19.8, DECK + 2.0, z0 + .06, 1.5, 2.9, .16); addBox(gArches, m.lobbyDark, -19.8, DECK + 1.95, z0 + .15, 1.1, 2.7, .02);

  // ---- Lobby front below the ramp: a lower hall level with the court, an upper one level with the deck and bridge.
  const G = 11.0, top = x => y(x) - .92, W0 = -22.05, W1 = 22.05;
  K.wall(gArches, m.bronze, [[W0, G], [W1, G]], 3.42, 3.90, .3, {proud: .08}); glazed([W0, G], [W1, G], .02, 3.42, 1.55);
  K.wall(gArches, m.lobbyGlass, [[-16.5, G], [13.41, G], [W1, G]], 3.9, top, 0); for (let x = -15; x <= 21.6; x += 1.55) addBox(gArches, m.bronzeDark, x, (3.9 + top(x)) / 2, G + .02, .07, top(x) - 3.9, .14);
  // Doors on the axis of the court, framed in lighter bronze.
  for (const x of [-9.7, -3.2, 9.7]) { for (const k of [-1.55, 0, 1.55]) addBox(gArches, m.bronze, x + k, 1.5, G + .08, .12, 3.0, .16); addBox(gArches, m.bronze, x, 2.95, G + .08, 3.2, .14, .16); for (const k of [-.9, .9]) addBox(gArches, m.bronze, x + k * .18, 1.2, G + .12, .04, 1.3, .06); }
  // Inside: black marble floor, ribbed curtains, stone desk, timber wall and lamps in depth.
  K.field(gArches, m.lobbyFloor, [[-22, -2], [22, -2], [22, G], [-22, G]], .03); K.wall(gArches, m.timberWall, [[22, 1.2], [-22, 1.2]].reverse(), .03, 3.4, 0); K.field(gArches, m.ceilingWarm, [[-22, 1.2], [22, 1.2], [22, G], [-22, G]], 3.38, {down: true});
  K.field(gArches, m.lobbyFloor, [[-19, 4.8], [22, 4.8], [22, G], [-19, G]], 3.92); K.wall(gArches, m.room, [[-19, 6.0], [22, 6.0]], 3.92, 9.4, 0);
  K.wall(gArches, m.wallPlain, [[-22, 1.2], [-22, G]].reverse(), 0, 3.4, 0); K.wall(gArches, m.wallPlain, [[22, G], [22, 1.2]].reverse(), 0, 3.4, 0);
  for (const [a, b] of [[-21.5, -15.5], [2.5, 6.4], [14, 21.5]]) K.wall(gArches, m.curtain, [[a, 10.3], [b, 10.3]], .05, 3.35, 0);
  addBox(gArches, m.lobbyMarble, -6.4, .62, 4.2, 5.2, 1.15, .9); addBox(gArches, m.lobbyDark, -6.4, 1.22, 4.2, 5.4, .06, 1.05);
  for (let i = 0; i < 8; i++) { addBox(gArches, m.lampWarm, -18.5 + i * 5.2, 2.2, 1.3, .16, 1.0, .08); addCyl(gArches, m.lampWarm, -17 + i * 4.9, 3.36, 8.4, .11, .02); }
  for (let i = 0; i < 6; i++) addBox(gArches, m.lampWarm, -9 + i * 5.4, 6.4, 6.05, .2, .9, .08);
  // Evening light on the soffits and in the halls. Washes brighten what is behind them, strongest at the top.
  const beam = hk.canvas(8, 128, (c, w, h) => { const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, "#fff"); g.addColorStop(.35, "#8a8a8a"); g.addColorStop(1, "#000"); c.fillStyle = g; c.fillRect(0, 0, w, h); });
  const wash = new T.MeshBasicMaterial({color: 0x8a5c2c, map: beam, transparent: true, depthWrite: false, blending: T.AdditiveBlending, side: T.DoubleSide}), sky = wash.clone(); sky.map = null; sky.color.set(0x4a3118);
  const veil = (w, y0, y1, x, z, ry) => { const o = new T.Mesh(new T.PlaneGeometry(w, y1 - y0), wash); o.position.set(x, (y0 + y1) / 2, z); o.rotation.y = ry; gNight.add(o); };
  veil(38.8, 4, 12.9, 0, -CORE.z - .42, PI); veil(38.8, 5, 12.9, 0, S + .42, 0); for (const s of [1, -1]) veil(S + CORE.z + .8, 4, 12.9, s * (CORE.x + .42), (S - CORE.z) / 2, s * PI / 2);
  for (const [x0, x1, za, zb] of [[-23.4, 23.4, 6.5, 12.6], [-23.4, 23.4, -12.6, -9], [19.6, 23.4, -9, 6.5], [-23.4, -19.6, -9, 6.5]]) K.field(gNight, sky, [[x0, za], [x1, za], [x1, zb], [x0, zb]], 14.62, {down: true});
  // The faces of the piers that look into the arcade.
  for (const s of [1, -1]) for (let i = 1; i < 7; i++) veil(1.5, 4.2, 12.9, -22.61 + i * ARCH_L, s * 12.55, 0);
  addBox(gNight, m.nightWarm, 0, 1.75, G - .3, 43, 3.1, .04); addBox(gNight, m.nightWarm, 0, 5.6, -CORE.z + .3, 37, 3.2, .04); addBox(gNight, m.nightSoft, 0, 12.92, -CORE.z + .6, 37, .1, .3); 
};
