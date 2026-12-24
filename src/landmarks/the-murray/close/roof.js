/* 香港美利酒店近景天台：Popinjays 餐廳。平屋面、銅柱、落地玻璃、室內桌椅與吊燈、露台植物，
 * 依據地政總署航拍與 2018 年開業室內照片。
 * Roof restaurant, close range. The terrace floor lies 1.65 m below the parapet, as the 2018 interiors show;
 * plan of roof, dome, skylights and planters from the aerial photograph. */
window.buildTheMurrayRoof = C => {
  const {T, hk, m, K, gRooftop, gPlant, gNight, addBox, addCyl, pushInst, plants, makeChamferedPrism, HX, HZ} = C, PI = Math.PI;
  const F = 90.75, SOFFIT = 93.05, cx = .7, cz = 1.3, gx = 17.6, gz = 7.7, r = hk.rng(2618);
  gRooftop.add(new T.Mesh(makeChamferedPrism(HX - .4, HZ - .4, 1.75, F - .35, F), m.roofDeck));
  const crown = new T.Mesh(window.theMurrayPopinjaysCrown(T), m.roofTop); crown.position.set(cx, SOFFIT, cz); gRooftop.add(crown);
  addCyl(gRooftop, m.linen, -.3, 94.055, 3.7, 1.3, .03);
  for (const [x, z, w, d] of [[-9.4, -3.1, 2.6, 1.9], [-1.4, -3.3, 2.2, 1.9], [10.1, -4.1, 2.5, 1.9], [10.6, 4.4, 2.1, 1.7]]) addBox(gRooftop, m.skylightGlass, cx + x, SOFFIT + .90, cz + z, w, .05, d);
  // Bronze edge of the roof, white ceiling inside.
  const ring = (a, b) => [[cx - a, cz + b], [cx + a, cz + b], [cx + a, cz - b], [cx - a, cz - b]];
  K.wall(gRooftop, m.bronze, ring(19.42, 9.42), SOFFIT + .30, SOFFIT + .70, 0, {closed: true, proud: .5}); K.field(gRooftop, m.linen, ring(gx, gz), SOFFIT - .01, {down: true});
  // Glass walls between broad bronze posts, about 3.5 m apart.
  const walls = ring(gx, gz); K.wall(gRooftop, m.glassClear, walls, F, SOFFIT, 0, {closed: true}); K.wall(gRooftop, m.bronze, walls, F, F + .12, .16, {closed: true, proud: .05}); K.wall(gRooftop, m.bronze, walls, SOFFIT - .16, SOFFIT, .16, {closed: true, proud: .05});
  for (let i = 0; i <= 10; i++) for (const s of [-1, 1]) addBox(gRooftop, m.bronze, cx - gx + 2 * gx * i / 10, (F + SOFFIT) / 2, cz + s * gz, .22, SOFFIT - F, .34);
  for (let i = 1; i < 5; i++) for (const s of [-1, 1]) addBox(gRooftop, m.bronze, cx + s * gx, (F + SOFFIT) / 2, cz - gz + 2 * gz * i / 5, .34, SOFFIT - F, .22);
  K.field(gRooftop, m.carpet, ring(gx, gz), F + .015);
  // Bar and service core towards Garden Road, in timber and marble.
  addBox(gRooftop, m.timberWall, -4.5, F + 1.1, -2.6, 11, 2.2, 4.4); addBox(gRooftop, m.lobbyDark, -4.5, F + .55, .35, 9, 1.1, .6); addBox(gRooftop, m.lobbyMarble, -4.5, F + 1.12, .35, 9.2, .06, .8);
  // Round-backed grey chairs at round marble tables, a curved blue banquette, clusters of slim pendant lamps.
  const back = new T.CylinderGeometry(.29, .25, .42, 12, 1, true, -PI * .62, PI * 1.24), chair = (x, z, a, mat = m.fabric) => { pushInst(gRooftop, back, mat, x, F + .62, z, 1, 1, 1, 0, a + PI, 0); addCyl(gRooftop, mat, x, F + .44, z, .25, .09); addCyl(gRooftop, m.frame, x, F + .2, z, .035, .4, 0, 0, true); };
  const top = (x, z, n, rad = .52) => { addCyl(gRooftop, m.lobbyMarble, x, F + .74, z, rad, .035); addCyl(gRooftop, m.frame, x, F + .37, z, .035, .72, 0, 0, true); addCyl(gRooftop, m.frame, x, F + .02, z, .28, .03); for (let i = 0; i < n; i++) { const a = i * 2 * PI / n + x; chair(x - Math.sin(a) * .88, z - Math.cos(a) * .88, a + 0, m.fabric); } };
  for (let i = 0; i < 10; i++) for (const z of [7.2, 4.2]) if (!(z < 5 && i > 2 && i < 6)) top(-15 + i * 3.4, z + (r() - .5) * .3, 4);
  for (const [x, z] of [[8.2, -.5], [12, -1.5], [15.6, .2], [8.6, -4.3], [12.4, -4.6], [16, -3.6], [-14.6, .4], [-14.8, -3.4]]) top(x, z, 4);
  const sofa = new T.CylinderGeometry(1.5, 1.4, .82, 28, 1, true, -.9, 1.8); pushInst(gRooftop, sofa, m.fabricBlue, 2.6, F + .5, 5.6, 1, 1, 1, 0, 0, 0); pushInst(gRooftop, sofa, m.fabricBlue, 2.6, F + .5, 5.5, .93, 1, .93, 0, 0, 0);
  const shade = new T.ConeGeometry(.17, .07, 14, 1, true);
  for (const [x, z] of [[-10, 5.4], [1, 5.2], [8, 4.8], [13, -2]]) for (let i = 0; i < 7; i++) { const a = i * 2.4, d = .3 + .14 * i, y = SOFFIT - .45 - .1 * (i % 4); pushInst(gRooftop, shade, m.lampWarm, x + Math.cos(a) * d, y, z + Math.sin(a) * d, 1, 1, 1); addCyl(gRooftop, m.frame, x + Math.cos(a) * d, (y + SOFFIT) / 2, z + Math.sin(a) * d, .007, SOFFIT - y, 0, 0, true); }

  // ---- Service strips behind the parapet, roofed with flat white panels (north-west and south-west).
  addBox(gRooftop, m.pavRoof, -.6, 92.0, -11.55, 44, .5, 4.9); addBox(gRooftop, m.pavRoof, -22.2, 92.0, 1.6, 4.7, .5, 21); K.wall(gRooftop, m.bronze, [[21.4, -9.08], [-19.82, -9.08], [-19.82, 12.1]].reverse(), 91.72, 92.28, .06, {proud: .03});
  K.wall(gRooftop, m.wallPlain, [[-19.9, 12.1], [-19.9, -9.1], [21.4, -9.1]], F, 91.75, 0);
  // Parapet capping, and planters with loose shrubs along the south-east and north-east terraces.
  K.wall(gRooftop, m.wallPlain, [[-HX + 1.9, HZ], [HX - 1.9, HZ], [HX, HZ - 1.9], [HX, -HZ + 1.9], [HX - 1.9, -HZ], [-HX + 1.9, -HZ], [-HX, -HZ + 1.9], [-HX, HZ - 1.9]], 92.38, 92.43, .5, {closed: true, proud: .015});
  const box = (x, z, w, d) => { addBox(gRooftop, m.graniteDark, x, F + .28, z, w, .56, d); addBox(gPlant, m.soil, x, F + .56, z, w - .12, .03, d - .12); const n = Math.round(w * d * 1.5); for (let i = 0; i < n; i++) { const px = x + (r() - .5) * (w - .5), pz = z + (r() - .5) * (d - .4), h = .8 + r() * .9; if (r() < .42) plants.broadleaf(px, F + .5, pz, h, {kind: "shrub", spread: .75 + r() * .4, base: .1, seed: i + x}); else plants.clump(px, F + .56, pz, r() < .3 ? "white" : "grass", .55 + r() * .3, {seed: i + z}); } };
  for (const x of [-15.5, -8.2, -.9, 6.4, 13.7]) box(x, 13.55, 5.4, .95); for (const z of [-5.2, 1.4, 8]) box(24.4, z, .95, 4.6);
  plants.plant("roof");
  // Terrace tables on the two open sides, with dark woven chairs.
  const out = (x, z) => { addCyl(gRooftop, m.lobbyMarble, x, F + .74, z, .42, .03); addCyl(gRooftop, m.frame, x, F + .37, z, .03, .72, 0, 0, true); for (const a of [.4, .4 + PI]) chair(x - Math.sin(a) * .74, z - Math.cos(a) * .74, a, m.rattan); };
  for (let i = 0; i < 8; i++) out(-15.4 + i * 4.3, 11.95); for (const z of [-6.8, -3, .8, 4.6, 8.4]) out(22.6, z);
  addBox(gNight, m.nightWarm, cx, SOFFIT - .10, cz, gx * 2 - .6, .05, gz * 2 - .6); addBox(gNight, m.nightSoft, -4.5, F + 1.3, -.32, 10.6, 1.8, .05);
};
