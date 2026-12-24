/* 香港美利酒店近景基座：環島白牆與兩道銅線、上層平台、紅棉路下沉前庭、行人橋、園亭、綠籬和招牌。
 * The podium, close range. Levels in metres above the lane beside Three Garden Road (y = 0):
 *   0      drop-off court, open under the edge of the deck, level with the lane
 *   2.29   lower bronze line     2.57-4.66 white panels     4.90 top of the parapet, bronze
 *   3.85   deck around the tower  6.95 garden pavilion
 * Plan from the Lands Department map; heights solved from photographs of May 2020 and January 2021. */
window.buildTheMurrayPodium = C => {
  const {T, hk, m, K, gPodium, gPlant, gSignage, gRooftop, addBox, addCyl, H} = C, PI = Math.PI;
  const DECK = 3.85, B0 = 2.29, B1 = 2.57, B2 = 4.66, B3 = 4.90;
  const plants = C.plants;

  // ---- The band that ties everything together: bronze, white panels, bronze.
  const band = (path, {t = .34, low = B0, high = B3, wall = m.wallUpper, inner = m.wallPlain, ends = true} = {}) => {
    K.wall(gPodium, m.bronze, path, low, B1, t + .03, {proud: .03, ends, bottom: true});
    K.wall(gPodium, wall, path, B1, B2, t, {top: null, ends});
    K.wall(gPodium, m.bronze, path, B2, high, t + .05, {proud: .025, ends});
  };
  // Lane side: a straight run from the Garden Road corner to the rounded corner on Cotton Tree Drive.
  const ring = K.round([[7.85, 47.75], [28.32, 52.72], [28.95, -23.4], [2.95, -23.4]], [0, 3.1, 2.4, 0], {seg: 12});
  band(ring);
  // Garden Road, west of the steps: the wall climbs with the street.
  const west = [[-2.25, -23.25], [-6.9, -23.35], [-7, -28.05], [-33, -28.2], [-35.2, -22.5], [-38.7, -17], [-38.75, -12.2]];
  const crest = x => Math.max(B3, H(x) + .95);
  K.wall(gPodium, m.wallUpper, west, 0, x => crest(x) - .24, .34, {top: null});
  K.wall(gPodium, m.bronze, west, x => crest(x) - .24, x => crest(x), .39, {proud: .025});
  // Cotton Tree Drive, west of the corner: terraces step back from the road.
  const south = [[-38.9, -7.4], [-38.9, 17.6], [-35.8, 20], [-23.5, 31], [-10.7, 30.95], [-10.7, 37], [-2.8, 37.3], [-2.8, 42.2], [7.8, 42.3], [7.85, 47.75]];
  K.wall(gPodium, m.wallUpper, south, 0, x => crest(x) - .24, .34, {top: null});
  K.wall(gPodium, m.bronze, south, x => crest(x) - .24, x => crest(x), .39, {proud: .025});

  // Below the band. Solid white from the corner to the court entrance; ribbed panels along Cotton Tree Drive.
  const sEdge = K.round([[7.9, 47.55], [28.18, 52.48], [28.35, 34.9]], [0, 2.9, 0], {seg: 12});
  const turn = sEdge.findIndex(q => q[1] < 50.4);
  K.wall(gPodium, m.wallRib, sEdge.slice(0, 5), 0, B0, 0);
  K.wall(gPodium, m.wallLower, sEdge.slice(4), 0, B0, 0);
  K.wall(gPodium, m.graniteDark, sEdge.slice(0, Math.max(turn, 6) + 4), 0, .16, .3, {proud: .28});
  // Garden Road, January 2021: the white wall below the band turns inwards in a slow curve beside the opening for
  // vehicles at the corner. Its foot was solved on the photograph: x = 25.1, z = -15.7 at the inner end.
  const bend = K.round([[25.0, -15.4], [25.75, -23.2], [2.95, -23.2]], [0, 5.2, 0], {seg: 16});
  K.wall(gPodium, m.wallLower, bend, 0, B0, .3);
  // ---- Deck: granite with darker bands, cut open over the court.
  const court = K.round([[-23.6, 15.35], [-23.6, 26.6], [20, 26.6], [20, 15.35]], [0, 7.6, 5.6, 0], {seg: 12});
  const deck = [...K.round([[7.7, 47.6], [28.0, 52.4], [28.6, -23.1], [2.95, -23.1]], [0, 2.9, 2.2, 0], {seg: 10}), [-6.8, -23.1],
    [-6.8, -27.8], [-32.8, -27.9], [-35, -22.3], [-38.5, -17], [-38.5, -12], [-25.6, -11.9], [-25.6, -7.5], [-38.6, -7.5], [-38.6, 17.4], [-35.6, 19.7], [-23.3, 30.7], [-10.5, 30.7], [-10.5, 36.8], [-2.6, 37.1], [-2.6, 42], [7.7, 42.1]];
  // Inside the arcade the court runs on to the lobby front; the tower's core needs no floor.
  const hole = [...court, [20, 11.2], [-22.6, 11.2], [-22.6, 15.35]];
  K.field(gPodium, m.deck, deck, DECK, {holes: [hole]});
  K.field(gPodium, m.soffit, deck, 3.02, {holes: [hole], down: true});
  // Parapet round the opening, the same band, seen from below as well as from the deck.
  const rim = court.map(([x, z]) => [x, z]).reverse();
  const gap = rim.filter(q => q[1] > 15.4);
  K.wall(gPodium, m.bronze, gap, 2.86, 3.14, .40, {proud: .03, bottom: true});
  K.wall(gPodium, m.wallTierLow ??= C.panels("rim", 0xd9d7d2, 2.2, [4.0]), gap, 3.14, B2, .34, {top: null});
  K.wall(gPodium, m.bronze, gap, B2, B3, .40, {proud: .03});

  // ---- Bridge from the arcade to the garden, with a round white column near its far end.
  const bx = 2.5, bw = 2.9, z0 = 15.0, z1 = 26.4;
  addBox(gPodium, m.bronze, bx, 3.40, (z0 + z1) / 2, bw + .3, .86, z1 - z0);
  addBox(gPodium, m.soffit, bx, 2.95, (z0 + z1) / 2, bw - .5, .06, z1 - z0);
  addBox(gPodium, m.deck, bx, DECK, (z0 + z1) / 2, bw, .05, z1 - z0);
  for (const s of [-1, 1]) {
    const x = bx + s * bw / 2;
    addBox(gPodium, m.glassRail, x, DECK + .55, (z0 + z1) / 2, .02, .95, z1 - z0 - .1);
    addBox(gPodium, m.bronze, x, DECK + 1.06, (z0 + z1) / 2, .07, .05, z1 - z0);
    for (let i = 0; i <= 8; i++) addBox(gPodium, m.frame, x - s * .05, DECK + .5, z0 + .1 + (z1 - z0 - .2) * i / 8, .05, 1.1, .02);
  }
  addCyl(gPodium, m.wallPlain, bx, 1.5, 23.6, .42, 3.0);
  // Columns that carry the edge of the deck over the driveway.
  for (const [x, z, r] of [[23.4, 28.4, .56], [13.6, 30.2, .46], [25.9, 20.2, .46]]) { addCyl(gPodium, m.wallPlain, x, 1.55, z, r, 3.1); hk.contact(gPodium, x, .02, z, r * 4.4, r * 4.4, .5); }
  // Back wall of the space under the garden, with a dark service door and a planter in front.
  K.wall(gPodium, m.wallPlain, [[28.35, 34.9], [6.0, 34.9], [6.0, 30.6], [-23.5, 30.6], [-23.5, 11.0]], 0, 3.02, 0);
  addBox(gPodium, m.frame, 11.5, 1.2, 34.86, 2.4, 2.4, .08); addBox(gPodium, m.graniteDark, 19.5, .45, 33.9, 9, .9, 1.1);

  // ---- The tree stands in a long planter of light grey granite with round ends, which runs on under the deck (July 2018).
  const oval = (cx, cz, l, w, n = 14) => { const o = []; for (const s of [1, -1]) for (let i = 0; i <= n; i++) { const a = -PI / 2 + PI * i / n; o.push([cx + s * (l / 2 - w / 2 + Math.cos(a) * w / 2), cz + s * Math.sin(a) * w / 2]); } return o; };
  const bed = oval(13.9, 23.9, 17.0, 8.2), lawn = oval(13.9, 23.9, 16.2, 7.4);
  K.prism(gPodium, m.graniteLight, bed, 0, .98, {top: m.graniteLight}); K.wall(gPodium, m.graniteDark, [...bed].reverse(), 0, .10, .05, {closed: true, proud: .04});
  K.field(gPlant, m.lawn, lawn, .995);

  // ---- Garden pavilion: bronze frame, white roof panels, glass to the north, white ends.
  const P0 = 35.4, P1 = 41.5, L = -2.8, R = 27.75, TOP = 6.95;
  const roof = [[L, P1], [L, 31.3], [4, 31.3], [4, P0], [17.5, P0], [17.5, 31.7], [R, 31.7], [R, P1]];
  K.prism(gPodium, m.pavRoof, roof, TOP - .02, TOP + .02);
  K.wall(gPodium, m.bronze, [...roof].reverse(), TOP - .52, TOP + .10, .24, {closed: true, proud: .23, bottom: true});
  K.field(gPodium, m.timber, roof.map(q => q), TOP - .5, {down: true});
  // Glazed front: posts every 2.2 m, a transom at door height, glass set back 6 cm.
  const glazed = (path, step = 2.2) => {
    K.wall(gPodium, m.glassClear, path, DECK + .05, TOP - .5, 0, {proud: -.06});
    K.wall(gPodium, m.bronzeDark, path, DECK, DECK + .10, .12); K.wall(gPodium, m.bronzeDark, path, 6.05, 6.13, .10);
    for (let i = 0; i + 1 < path.length; i++) {
      const [ax, az] = path[i], [ex, ez] = path[i + 1], l = Math.hypot(ex - ax, ez - az), n = Math.max(1, Math.round(l / step));
      for (let k = 0; k <= n; k++) addBox(gPodium, m.bronzeDark, ax + (ex - ax) * k / n, (DECK + TOP - .5) / 2, az + (ez - az) * k / n, .09, TOP - .5 - DECK, .16, Math.atan2(-(ez - az), ex - ax));
    }
  };
  glazed([[17.5, P0 + .2], [4.2, P0 + .2]]); glazed([[4, P0], [4, 31.5]], 1.9); glazed([[3.9, 31.5], [L + .2, 31.5]], 1.7);
  // Under the paler roof bay stands an open terrace; its three posts are bronze.
  for (const x of [17.7, 22.5, 27.4]) addBox(gPodium, m.bronzeDark, x, 5.1, 31.9, .12, 2.6, .12);
  glazed([[R - .2, P0 + .2], [17.5, P0 + .2]]);
  // Back of the rooms: panelled wall, bar, warm lamps.
  K.wall(gPodium, m.timberWall, [[27.3, 39.6], [-2.4, 39.6]], DECK, TOP - .5, .1);
  addBox(gPodium, m.shelfWarm, 11, 5.35, 39.5, 6.6, .9, .06); for (let i = 0; i < 24; i++) addBox(gPodium, i % 3 ? m.bronzeDark : m.fabricBlue, 7.9 + i * .27, 5.06 + (i % 2) * .42, 39.4, .07, .24 + (i % 4) * .04, .07);
  K.field(gPodium, m.lobbyFloor, [[L, 39.6], [L, 31.6], [4, 31.6], [4, P0], [R, P0], [R, 39.6]], DECK + .02);
  addBox(gPodium, m.lobbyDark, 11, DECK + .55, 38.4, 7.4, 1.1, .7); addBox(gPodium, m.lobbyMarble, 11, DECK + 1.12, 38.4, 7.6, .06, .85);
  for (let i = 0; i < 9; i++) addBox(gPodium, m.lampWarm, -1.4 + i * 3.4, 5.9, 39.45, .12, .34, .12);
  // Solid ends and the south side, in white panels with a bronze cap.
  const tier = (path, y1 = TOP) => { K.wall(gPodium, m.wallTier, path, B3 - .05, y1 - .16, .26, {top: null}); K.wall(gPodium, m.bronze, path, y1 - .16, y1, .31, {proud: .025}); };
  tier([[27.9, 41.3], [27.9, 30.8]]); K.wall(gPodium, m.wallTier, [[27.88, 41.3], [27.88, 30.8]], DECK, B3, .24, {top: null});
  K.wall(gPodium, m.wallTier, [[L, 31.5], [L, 41.4]], DECK, TOP - .4, .24, {top: null});
  glazed([[L, 41.3], [27.6, 41.3]]);
  // Raised lawn beside the pavilion (its sculptures change, so none is shown).
  K.prism(gPodium, m.wallPlain, [[-10.5, 36.7], [-10.5, 31.1], [-3.1, 31.1], [-3.1, 37]], DECK, 4.72, {top: m.kerb});
  K.field(gPlant, m.lawn, [[-10.2, 36.4], [-10.2, 31.4], [-3.4, 31.4], [-3.4, 36.7]], 4.74);

  // ---- South terrace: four square parasols, rattan armchairs and low tables.
  const seat = (x, z, a, s = 1) => {
    const c = Math.cos(a), sn = Math.sin(a), p = (dx, dz) => [x + dx * c + dz * sn, z - dx * sn + dz * c];
    addBox(gPodium, m.rattan, x, DECK + .33, z, .60 * s, .05, .58, a); addBox(gPodium, m.linen, x, DECK + .42, z, .54 * s, .13, .52, a);
    const [qx, qz] = p(0, -.27), [cx, cz] = p(0, -.20); addBox(gPodium, m.rattan, qx, DECK + .58, qz, .60 * s, .50, .03, a, -.12); addBox(gPodium, m.linen, cx, DECK + .64, cz, .52 * s, .36, .11, a, -.14);
    for (const k of [-1, 1]) {
      const [ax, az] = p(k * .29 * s, .02); addBox(gPodium, m.rattan, ax, DECK + .60, az, .05, .035, .54, a);
      for (const j of [-1, 1]) { const [lx, lz] = p(k * .28 * s, j * .26); addBox(gPodium, m.rattan, lx, DECK + .30, lz, .03, .60, .03, a); }
    }
  };
  C.seat = seat;
  const table = (x, z, r = .36, h = .62) => { addCyl(gPodium, m.graniteDark, x, DECK + h, z, r, .03); addCyl(gPodium, m.frame, x, DECK + h / 2, z, .03, h); addCyl(gPodium, m.frame, x, DECK + .02, z, r * .7, .03); };
  C.table = table;
  const rib = new T.BoxGeometry(.03, .03, 2.7).rotateX(.222).translate(0, 0, 1.35);
  const canopy = new T.ConeGeometry(1, 1, 4, 1, true).rotateY(PI / 4);
  for (const [x, z] of [[11.2, 45.2], [15.6, 45.9], [20, 46.6], [24.2, 47.2]]) {
    C.pushInst(gPodium, canopy, m.canvas, x, DECK + 2.99, z, 2.75, .62, 2.75);
    for (let k = 0; k < 4; k++) C.pushInst(gPodium, rib, m.frame, x, DECK + 2.94, z, 1, 1, 1, 0, PI / 4 + k * PI / 2);
    for (const [dx, dz, ry] of [[0, 1.945, 0], [0, -1.945, 0], [1.945, 0, PI / 2], [-1.945, 0, PI / 2]]) addBox(gPodium, m.canvas, x + dx, DECK + 2.60, z + dz, 3.9, .18, .015, ry);
    addCyl(gPodium, m.frame, x, DECK + 1.6, z, .035, 3.2); addBox(gPodium, m.graniteDark, x, DECK + .06, z, .8, .12, .8);
    table(x + 1.1, z + .2); for (const a of [0, PI / 2, PI, -PI / 2]) seat(x + 1.1 + Math.sin(a) * -.95, z + .2 - Math.cos(a) * .95, a);
  }
  // Tables outside the pavilion (July 2018).
  for (const [x, z] of [[7.4, 33.2], [10.4, 32.7], [13.4, 33.3], [16, 32.6]]) { table(x, z, .38, .72); for (const a of [.6, .6 + PI]) seat(x + Math.sin(a) * -.9, z - Math.cos(a) * .9, a, .9); }

  // ---- Hedges, clipped flat. The faces carry small leaves drawn in metres; loose leaves only soften the edges.
  const r = window.HK_PROPS.lib.rng("murray-hedge"), V = (...a) => new T.Vector3(...a);
  const hedge = (path, y0, y1, w, {density = 26, fresh = .10, tone = 1.6, rough = .05} = {}) => {
    K.wall(gPlant, m.hedgeCore, path, y0, typeof y1 === "function" ? (x, z) => y1(x, z) - .03 : y1 - .03, w - .06, {proud: -.03});
    const top = typeof y1 === "function" ? y1 : () => y1, low = typeof y0 === "function" ? y0 : () => y0;
    for (let i = 0; i + 1 < path.length; i++) {
      const [ax, az] = path[i], [ex, ez] = path[i + 1], l = Math.hypot(ex - ax, ez - az), n = [-(ez - az) / l, (ex - ax) / l];
      for (const [side, share] of [[0, 1], [1, .7], [2, 1]]) {
        const hh = side === 2 ? w : top(ax, az) - low(ax, az), count = Math.round(l * hh * density * share * 1.35);
        for (let k = 0; k < count; k++) {
          const t = r() * l, u = r(), x = ax + (ex - ax) * t / l, z = az + (ez - az) * t / l, wob = (window.HK_PROPS.lib.noise3(x * 1.3, u * 3, z * 1.3, 4) - .5) * rough * 2;
          const yy = side === 2 ? top(x, z) + wob : low(x, z) + (top(x, z) - low(x, z)) * u, off = side === 0 ? wob : side === 1 ? -w - wob : -w * u;
          const nn = side === 2 ? V(0, 1, 0) : V(n[0] * (side ? -1 : 1), 0, n[1] * (side ? -1 : 1));
          const f = (yy - low(x, z)) / (top(x, z) - low(x, z));
          plants.clip(V(x + n[0] * off, yy, z + n[1] * off), nn, .072 + .045 * r(), tone * (.5 + .5 * f) * (.74 + .5 * r()), r, r() < fresh ? 1 : 0);
        }
      }
    }
  };
  // Short ends of a hedge, which face people walking along it.
  const ends = (path, y0, y1, w, density, tone) => {
    for (const [p, q] of [[path[0], path[1]], [path.at(-1), path.at(-2)]]) {
      const l = Math.hypot(p[0] - q[0], p[1] - q[1]), d = [(p[0] - q[0]) / l, (p[1] - q[1]) / l], s = p === path[0] ? 1 : -1, n = [d[1] * s, -d[0] * s];
      const lo = typeof y0 === "function" ? y0(...p) : y0, hi = typeof y1 === "function" ? y1(...p) : y1;
      for (let k = Math.round(w * (hi - lo) * density); k-- > 0;) { const u = r(), f = r(); plants.clip(V(p[0] - n[0] * w * u + d[0] * .06, lo + (hi - lo) * f, p[1] - n[1] * w * u + d[1] * .06), V(d[0], 0, d[1]), .072 + .045 * r(), tone * (.5 + .5 * f) * (.74 + .5 * r()), r, 0); }
    }
  };
  C.hedge = (path, y0, y1, w, o = {}) => { hedge(path, y0, y1, w, o); ends(path, y0, y1, w, (o.density ?? 26) * 1.3, o.tone ?? 1.6); };
  // Garden Road, solved on the photograph of July 2022: a hedge either side of the steps and a small one between them.
  C.hedge([[23.2, -22.7], [2.9, -22.7]], DECK, x => 7.12 - (23.2 - x) * .004, 1.15);
  C.hedge([[-2.95, -22.7], [-6.4, -22.7]], DECK, 6.86, 1.1); C.hedge([[-7.5, -27.3], [-32, -27.4]], DECK, x => Math.max(6.95, H(x) + 1.5), 1.1, {density: 16});
  addBox(gPodium, m.wallPlain, .33, 3.55, -23.5, 1.34, 1.2, 1.1); C.hedge([[.92, -22.98], [-.28, -22.98]], 4.1, 6.17, 1.0);
  C.hedge(K.round([[8.6, 46.9], [27.4, 51.35], [27.5, 42.3]], [0, 2.4, 0], {seg: 5}), DECK, 6.72, 1.0, {fresh: .22, rough: .2});
  // Planting between the terraces and the road: a tall clipped bank.
  C.hedge([[-23.0, 32.0], [-11.6, 38.3], [-3.6, 41.9], [6.6, 46.0]], x => H(x), x => Math.max(5.3, H(x) + 1.7), 1.6, {density: 14, tone: 1.45, rough: .2});
  plants.plant("hedges");
  // The shared leaves are a deeper green than these; a little brighter here.
  { const o = gPlant.children.find(q => q.name === "garden_hedges_leaves"), a = o.material, b = a.clone(); b.onBeforeCompile = a.onBeforeCompile; b.customProgramCacheKey = a.customProgramCacheKey; b.color.setRGB(1.16, 1.00, .86); o.material = b; }

  // ---- Name: dark letters on the lane side, gold ones on Garden Road.
  const name = (color, w, x, y, z, ry) => {
    const map = hk.canvas(1024, 128, (c, W, h) => {
      c.clearRect(0, 0, W, h); c.fillStyle = color; c.font = "500 104px 'Futura','Avenir Next','Century Gothic','Helvetica Neue',sans-serif"; c.textBaseline = "middle"; c.textAlign = "center";
      const text = "THE MURRAY", widths = [...text].map(t => c.measureText(t).width), gapw = (W * .97 - widths.reduce((a, b) => a + b, 0)) / (text.length - 1);
      let at = W * .015; [...text].forEach((t, i) => { c.fillText(t, at + widths[i] / 2, h * .54); at += widths[i] + gapw; });
    });
    const o = new T.Mesh(new T.PlaneGeometry(w, w / 8), new T.MeshStandardMaterial({map, transparent: true, roughness: .5, metalness: .1, polygonOffset: true, polygonOffsetFactor: -2}));
    o.position.set(x, y, z); o.rotation.y = ry; gSignage.add(o);
  };
  name("#453c33", 2.25, 28.42, 3.80, 45.25, PI / 2); name("#d2a052", 2.75, 21.65, 3.93, -23.43, PI);

  // ---- Under the rounded corner by Garden Road: vehicles pass below the band into deep shade, past a row of tall
  // white planters that recedes along the lane; dark timber only shows far inside (January 2021).
  K.wall(gPodium, m.timberDeep, [[28.5, -5.4], [24.8, -5.6], [24.7, -15.6]], 0, 3.02, 0); K.field(gPodium, m.laneDeep, [[28.3, -5.4], [28.3, -14], [27.2, -23.0], [24.8, -20], [24.6, -5.5]], .02); K.field(gPodium, m.timberDeep, [[24.6, -5.4], [28.5, -5.4], [28.5, -21.5], [26.5, -23.1], [23.5, -23.1]], 3.0, {down: true});
  for (let i = 0; i < 5; i++) { const x = 27.35 + i * .20, z = -14.3 + i * 1.75; addBox(gPodium, m.wallPlain, x, .43, z, 1.25, .86, .62); plants.broadleaf(x, .84, z, .36, {kind: "shrub", spread: .9, seed: i, base: .1}); }
  plants.plant("boxes");
  // Lane side north of the court: bronze doors in white panels below the band.
  K.wall(gPodium, m.wallLower, [[28.55, 15.4], [28.7, -8]], 0, B0, .3);
  for (const z of [12.2, 9.4]) { addBox(gPodium, m.glassClear, 28.66, 1.12, z, .05, 2.1, 1.9); addBox(gPodium, m.lobbyDark, 28.60, 1.12, z, .04, 2.2, 2.1); for (const dz of [-.98, 0, .98]) addBox(gPodium, m.bronze, 28.68, 1.12, z + dz, .09, 2.24, .08); addBox(gPodium, m.bronze, 28.68, 2.2, z, .09, .1, 2.04); }
  // Two rows of four small bronze studs on the side of the second pier along the court (July 2018), and the drains at the pier feet.
  for (let i = 0; i < 2; i++) for (let j = 0; j < 4; j++) addCyl(gPodium, m.gold, -C.EL + 3 * C.ARCH_L - .50, 4.50 + j * .15, 14.9 + i * .15, .034, .03, 0, PI / 2);
  for (let i = 1; i < 7; i++) addBox(gPodium, m.graniteDark, -C.EL + i * C.ARCH_L, .03, 15.52, 1.7, .03, .16);
  K.wall(gPodium, m.wallPlain, [[20.5, 15.6], [28.35, 15.6]], 0, 3.02, 0);
};
