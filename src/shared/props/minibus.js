// Hong Kong public light bus: HK_PROPS.minibus({roof, route, to, plate, seats, wrap, dirt, driver, seed}, detail).
// The long Toyota Coaster of 2017 with 19 seats (about 6.99 m by 2.08 m, wheelbase 3.935 m). Red roofs run where
// they like, green roofs on numbered routes. The nose points to +X, the driver sits on the right at +Z and the
// folding door is on the left at -Z; metres, wheels on y = 0.
//
// One skin makes the bus: rings seen from above, raised through the list ROWS and closed over the roof. Everything flat
// on it (seams, bands, lettering, grille, bumpers) is painted on one sheet; windows and arches are cut out.
window.HK_PROPS = window.HK_PROPS || {};
window.HK_PROPS.minibus = window.HK_PROPS.minibus || (() => {
  const P = window.HK_PROPS, { T, clamp, mix, rng, once, painted, contact } = P.lib, PI = Math.PI;
  const FRONT = 2.4, REAR = -1.535, WHEEL = .37, ARCH = .455, CREAM = "#e0cf94";
  const ROOFS = { red: "#a5141f", green: "#0f8a50" };
  // Height, nose, tail, half width; read off photographs.
  const ROWS = [[.3, 3.4, -3.4, .985], [.37, 3.47, -3.47, 1.025], [.6, 3.495, -3.495, 1.04], [.95, 3.475, -3.49, 1.04], [1.2, 3.42, -3.485, 1.036], [1.3, 3.39, -3.478, 1.03], [1.7, 3.27, -3.455, 1.01], [2.08, 3.12, -3.425, .982], [2.24, 3.04, -3.4, .966], [2.37, 2.93, -3.35, .935], [2.46, 2.79, -3.27, .88], [2.52, 2.6, -3.15, .79]];
  const TOP = 2.52, crown = t => TOP + .085 * (1 - t * t);
  const at = y => { let i = 0; while (i < ROWS.length - 2 && y > ROWS[i + 1][0]) i++; const a = ROWS[i], b = ROWS[i + 1], t = clamp((y - a[0]) / (b[0] - a[0])); return a.map((v, k) => mix(v, b[k], t)); };
  // One ring from the middle of the nose round the +Z side to the middle of the tail. n: across, round a corner, along.
  function ring(y, n, inset = 0) {
    const [, x0, x1, w] = at(y), half = w - inset, front = x0 - inset, rear = x1 + inset, r0 = .3, r1 = .17, bow = mix(.1, .2, clamp((y - .9) / .8)), z0 = half - r0, z1 = half - r1, p = [];
    for (let i = 0; i <= n[0]; i++) { const t = i / n[0]; p.push([front - bow * t * t, z0 * t]); }
    for (let i = 1; i <= n[1]; i++) { const a = PI / 2 * i / n[1]; p.push([front - bow - r0 * 1.15 * (1 - Math.cos(a)) - .1 * Math.sin(a), z0 + r0 * Math.sin(a)]); }
    const from = p.at(-1)[0]; for (let i = 1; i <= n[2]; i++) p.push([mix(from, rear + .04 + r1, i / n[2]), half]);
    for (let i = 1; i <= n[1]; i++) { const a = PI / 2 * i / n[1]; p.push([rear + .04 + r1 * (1 - Math.sin(a)), z1 + r1 * Math.cos(a)]); }
    for (let i = 1; i <= n[0]; i++) { const t = 1 - i / n[0]; p.push([rear + .04 * t * t, z1 * t]); }
    return p.map(([x, z]) => new T.Vector3(x, y, z));
  }

  // ---- The sheet: right side, left side, then nose and tail side by side.
  const S = 280, W = 2048, H = 2080, SIDE = 650, E = 300, X0 = 3.62;
  const uv = {
    right: p => [(p.x + X0) * S, SIDE - (p.y - .26) * S], left: p => [W - (p.x + X0) * S, 2 * SIDE - (p.y - .26) * S],
    front: p => [(1.06 - p.z) * E, H - 20 - (p.y - .26) * E], rear: p => [680 + (1.06 + p.z) * E, H - 20 - (p.y - .26) * E], top: () => [1500, 1700],
  };
  const CJK = "'PingFang HK','Noto Sans CJK TC','Microsoft JhengHei',sans-serif", NUMERAL = { 16: "十六", 19: "十九" };
  const poly = (c, q) => { c.beginPath(); q.forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y)); c.closePath(); };
  // Windows on the sides in metres, with the driver's side first: [corners], then the frame's colour.
  const flat = (a, b, y0 = 1.27, y1 = 2.1) => [[a, y0], [a, y1], [b, y1], [b, y0]];
  const RIGHT = [[[[2.9, 1.24], [2.62, 1.98], [2.55, 2.03], [1.86, 2.03], [1.86, 1.2], [2.9, 1.2]], "#1a1b1c"], [flat(1.66, .42), "#c3c7c8"], [flat(.34, -.9), "#c3c7c8"], [flat(-.98, -2.22), "#c3c7c8"], [flat(-2.3, -3.12), "#1a1b1c"]];
  const LEFT = [[[[2.94, 1.2], [2.66, 2.02], [2.58, 2.08], [1.86, 2.08], [1.86, 1.2]], "#1a1b1c"], [flat(1.62, 1.39, .72, 2.06), "#1a1b1c"], [flat(1.29, 1.06, .72, 2.06), "#1a1b1c"], [flat(.82, -.38), "#c3c7c8"], [flat(-.46, -1.66), "#c3c7c8"], [flat(-1.74, -3.12), "#1a1b1c"]];
  function sheet({ roof, seats, wrap, dirt }, map) {
    const k = map ? .25 : 1, top = ROOFS[roof], body = wrap ?? CREAM, soil = Math.round(dirt * 5) / 5;
    return painted(`minibus/${roof}/${seats}/${body}/${soil}/${map}`, W * k, H * k, c => {
      c.scale(k, k); c.fillStyle = top; c.fillRect(0, 0, W, H);
      const glass = (q, rim, w = 9) => { c.lineJoin = "round"; poly(c, q); c.strokeStyle = rim; c.lineWidth = w * 2; c.stroke(); poly(c, q); if (map) { c.fillStyle = "#20282c"; c.fill(); } else { c.save(); c.globalCompositeOperation = "destination-out"; c.fillStyle = "#000"; c.fill(); c.restore(); } };
      const grime = (Y, x0, x1) => { const g = c.createLinearGradient(0, Y(.28), 0, Y(1.0)); g.addColorStop(0, `rgba(58,50,40,${.75 * soil})`); g.addColorStop(.35, `rgba(70,61,49,${.34 * soil})`); g.addColorStop(1, "rgba(70,61,49,0)"); c.fillStyle = g; c.fillRect(x0, Y(1), x1 - x0, Y(.26) - Y(1)); };
      for (const left of [false, true]) {
        const X = x => left ? W - (x + X0) * S : (x + X0) * S, Y = y => (left ? 2 : 1) * SIDE - (y - .26) * S, d = left ? -1 : 1;
        c.save(); c.beginPath(); c.rect(0, left ? SIDE : 0, W, SIDE); c.clip();
        c.fillStyle = body; c.fillRect(0, Y(2.17), W, SIDE);
        // The A pillar and the door frames stay cream under any advertisement.
        if (wrap) { c.fillStyle = CREAM; c.fillRect(0, Y(2.17), W, (2.17 - 1.24) * S); if (left) c.fillRect(X(1.76), Y(2.17), .82 * S, 1.86 * S); }
        let g = c.createLinearGradient(0, Y(1.24), 0, Y(.36)); g.addColorStop(0, "rgba(255,255,255,.12)"); g.addColorStop(.42, "rgba(255,255,255,.02)"); g.addColorStop(.47, "rgba(0,0,0,.10)"); g.addColorStop(.56, "rgba(0,0,0,.02)"); g.addColorStop(1, "rgba(0,0,0,.16)"); c.fillStyle = g; c.fillRect(0, Y(1.24), W, SIDE);
        c.fillStyle = "rgba(0,0,0,.32)"; c.fillRect(0, Y(2.17), W, 3); c.fillStyle = "rgba(255,255,255,.25)"; c.fillRect(0, Y(2.17) + 3, W, 2);
        const seam = q => { for (const [o, col] of [[1.5, "rgba(255,255,255,.35)"], [0, "rgba(40,30,20,.72)"]]) { c.strokeStyle = col; c.lineWidth = 3; c.lineJoin = "round"; c.beginPath(); q.forEach(([x, y], i) => i ? c.lineTo(X(x) + o, Y(y) + o) : c.moveTo(X(x) + o, Y(y) + o)); c.stroke(); } };
        c.fillStyle = "#f4f2ea"; c.textAlign = "center"; c.textBaseline = "middle"; c.font = `600 34px Arial,${CJK}`; c.fillText(`PUBLIC LIGHT BUS  ${seats}  SEATS  公 共 小 型 巴 士 ${[...NUMERAL[seats] ?? String(seats)].join(" ")} 座 位`, X(left ? -.75 : .35), Y(2.255), 1010);
        if (left) {
          // Folding door in two leaves, its step, and the low quarter light ahead of the front wheel.
          c.fillStyle = "rgba(0,0,0,.12)"; c.fillRect(X(1.72), Y(2.13), .76 * S, 1.75 * S); seam([[1.72, .38], [1.72, 2.13], [.96, 2.13], [.96, .38], [1.72, .38]]); seam([[1.34, .38], [1.34, 2.13]]); c.fillStyle = "#33332f"; c.fillRect(X(1.72), Y(.44), .76 * S, .06 * S);
          c.fillStyle = "#cfc493"; c.fillRect(X(1.68), Y(.68), .3 * S, .2 * S); c.fillRect(X(1.3), Y(.68), .3 * S, .2 * S);
          poly(c, [[2.96, 1.1], [2.02, 1.1], [2.02, 1.0], [2.36, .9], [2.8, .86], [3.0, .92]].map(([x, y]) => [X(x), Y(y)])); c.fillStyle = "#17191a"; c.fill();
        } else {
          seam([[2.98, 1.16], [2.94, .92], [2.88, .78]]); seam([[1.78, 2.1], [1.78, .5], [1.9, .42]]); seam([[2.98, 1.16], [2.66, 2.1], [1.78, 2.1]]);
          c.fillStyle = "#1b1c1d"; c.beginPath(); c.roundRect(X(1.98) - 26, Y(1.08), 52, 17, 7); c.fill();
          c.fillStyle = "rgba(20,18,14,.8)"; for (let i = 0; i < 6; i++) for (const q of [0, 1]) c.fillRect(X(.52) + q * 38, Y(.76) + i * 12, 32, 6);
          seam([[.1, .74], [-.42, .74], [-.42, .46], [.1, .46], [.1, .74]]);
        }
        seam([[1.72 - (left ? .8 : 0), .9], [-3.3, .9]]);
        c.fillStyle = "#d8851c"; c.fillRect(X(1.92) - 12, Y(.88), 24, 12);
        for (const [q, rim] of left ? LEFT : RIGHT) { glass(q.map(([x, y]) => [X(x), Y(y)]), rim); }
        // Sliding panes: the bar half way along each long window, and the meeting rail.
        c.fillStyle = "#b9bdbe"; for (const [q] of left ? LEFT.slice(3, 5) : RIGHT.slice(1, 4)) { const m = (q[0][0] + q[2][0]) / 2; c.fillRect(X(m) - 4, Y(2.1), 8, .83 * S); }
        grime(Y, 0, W);
        for (const a of [FRONT, REAR]) {
          c.strokeStyle = "rgba(0,0,0,.28)"; c.lineWidth = 9; c.beginPath(); c.arc(X(a), Y(WHEEL + .02), (ARCH + .03) * S, 0, 7); c.stroke(); c.strokeStyle = "rgba(255,255,255,.28)"; c.lineWidth = 3; c.beginPath(); c.arc(X(a), Y(WHEEL + .02), (ARCH + .05) * S, 0, 7); c.stroke();
          c.beginPath(); c.arc(X(a), Y(WHEEL + .02), ARCH * S, 0, 7); if (map) { c.fillStyle = "#0d0d0e"; c.fill(); } else { c.save(); c.globalCompositeOperation = "destination-out"; c.fillStyle = "#000"; c.fill(); c.restore(); }
        }
        c.restore();
      }
      const Y = y => H - 20 - (y - .26) * E, F = z => (1.06 - z) * E, B = z => 680 + (1.06 + z) * E, bar = (M, z0, z1, y0, y1, color, r = 5) => { c.fillStyle = color; c.beginPath(); c.roundRect(Math.min(M(z0), M(z1)), Y(y1), Math.abs(M(z0) - M(z1)), (y1 - y0) * E, r); c.fill(); };
      const line = (M, q, w = 3) => { c.strokeStyle = "rgba(40,30,20,.7)"; c.lineWidth = w; c.beginPath(); q.forEach(([z, y], i) => i ? c.lineTo(M(z), Y(y)) : c.moveTo(M(z), Y(y))); c.stroke(); };
      c.fillStyle = body; c.fillRect(0, Y(1.27), 660, 600); c.fillStyle = body; c.fillRect(670, Y(2.17), 670, 1000);
      // Nose: screen in its black rubber, thin bright-less grille, bumper with its three openings, stickers of a gas-driven bus.
      const arc = (w0, y0, s0, w1, y1, s1) => [...Array.from({ length: 11 }, (_, i) => { const t = i / 5 - 1; return [F(t * w0), Y(y0 - s0 * (1 - t * t))]; }), ...Array.from({ length: 11 }, (_, i) => { const t = 1 - i / 5; return [F(t * w1), Y(y1 + s1 * (1 - t * t))]; })];
      glass(arc(.965, 1.33, .05, .9, 2.14, .04), "#141516", 11);
      bar(F, -.52, .52, .985, 1.03, "#1b1c1d", 6); bar(F, -.56, .56, .74, .87, "#151617", 10); bar(F, -.5, .5, .795, .81, "#4a4d4f", 2);
      line(F, [[-.98, .7], [-.6, .7], [-.56, .72], [.56, .72], [.6, .7], [.98, .7]]); bar(F, -.24, .24, .5, .62, "#1d1e1f", 4); for (const s of [-1, 1]) { poly(c, [[F(s * .3), Y(.63)], [F(s * .62), Y(.64)], [F(s * .74), Y(.5)], [F(s * .3), Y(.5)]]); c.fillStyle = "#17181a"; c.fill(); }
      for (const s of [-1, 1]) { bar(F, s * .58, s * .8, 1.1, 1.27, "#eef0e6", 8); bar(F, s * .6, s * .78, 1.215, 1.255, "#6f93bd", 4); c.fillStyle = "#dcb91d"; for (let i = 0; i < 6; i++) { c.beginPath(); c.arc(F(s * .69) + 11 * Math.cos(i * PI / 3), Y(1.155) + 11 * Math.sin(i * PI / 3), 8, 0, 7); c.fill(); } }
      // Tail: black glass from side to side, three panes, engine-free door seams, striped bumper, lamps low at the corners.
      c.save(); poly(c, [[B(-1), Y(1.31)], [B(1), Y(1.31)], [B(.94), Y(2.1)], [B(-.94), Y(2.1)]]); c.fillStyle = "#121415"; c.fill(); c.restore();
      for (const [a, b] of [[-.86, -.5], [-.42, .42], [.5, .86]]) glass([[B(a), Y(1.4)], [B(b), Y(1.4)], [B(b), Y(2.02)], [B(a), Y(2.02)]], "#0c0d0e", 3);
      line(B, [[-.72, 2.12], [-.72, .66]]); line(B, [[.72, 2.12], [.72, .66]]); line(B, [[-1, .66], [1, .66]]);
      c.save(); c.beginPath(); c.rect(B(-1.05), Y(.6), 2.1 * E, .17 * E); c.clip(); c.fillStyle = "#e2b81b"; c.fillRect(B(-1.05), Y(.6), 2.1 * E, .17 * E); c.fillStyle = "#1a1a1a"; for (let i = -1; i < 16; i++) poly(c, [[B(-1.05) + i * 44, Y(.43)], [B(-1.05) + i * 44 + 22, Y(.43)], [B(-1.05) + i * 44 + 58, Y(.6)], [B(-1.05) + i * 44 + 36, Y(.6)]]), c.fill(); c.restore();
      grime(Y, 0, 660); grime(Y, 670, 1340); if (soil > .15) { c.fillStyle = `rgba(70,61,49,${.12 * soil})`; c.fillRect(670, Y(1.25), 670, .8 * E); }
      if (map) for (const s of [-1, 1]) { bar(F, s * .64, s * .98, .74, .96, "#c9ccca"); bar(B, s * .8, s * 1.02, .68, .9, "#8c1418"); } if (map) { bar(F, -.16, .16, .46, .57, "#f3f3ee"); bar(B, -.15, .15, .72, .9, "#e8c21c"); }
    }, { repeat: false });
  }

  // Skins a list of rings: nose and tail from their own pictures, sides from theirs, the roof plain.
  function skin(rows, cap, [i0, i1]) {
    const n = rows[0].length, pos = [], tex = [], ix = [];
    for (const s of [1, -1]) for (const [a, b, j0, j1, name] of [[0, i0, 0, cap, "front"], [i0, i1, 0, cap, s > 0 ? "right" : "left"], [i1, n - 1, 0, cap, "rear"], [0, n - 1, cap, rows.length - 1, "top"]]) {
      const w = b - a + 1, base = pos.length / 3; if (j1 === j0) continue;
      for (let j = j0; j <= j1; j++) for (let i = a; i <= b; i++) { const p = rows[j][i], [u, v] = uv[name]({ x: p.x, y: p.y, z: p.z * s }); pos.push(p.x, p.y, p.z * s); tex.push(u / W, 1 - v / H); }
      for (let j = 0; j < j1 - j0; j++) for (let i = 0; i < w - 1; i++) { const q = base + j * w + i, r = q + 1, t = q + w, f = t + 1; ix.push(...(s > 0 ? [q, t, r, r, t, f] : [q, r, t, r, f, t])); }
    }
    const g = new T.BufferGeometry(); g.setAttribute("position", new T.Float32BufferAttribute(pos, 3)); g.setAttribute("uv", new T.Float32BufferAttribute(tex, 2)); g.setIndex(ix);
    // Smooth across the pictures' edges: corners that stand on one place share their normal.
    g.computeVertexNormals(); const N = g.attributes.normal, sum = new Map(), key = i => [0, 1, 2].map(k => Math.round(pos[i * 3 + k] * 1e4)).join();
    for (let i = 0; i < N.count; i++) { const k = key(i), v = sum.get(k) ?? new T.Vector3(); v.x += N.getX(i); v.y += N.getY(i); v.z += N.getZ(i); sum.set(k, v); }
    for (let i = 0; i < N.count; i++) { const v = sum.get(key(i)).clone().normalize(); N.setXYZ(i, v.x, v.y, v.z); } return g;
  }
  const CLOSE = [7, 6, 14], FAR = [1, 1, 1], levels = map => map ? [.3, .9, 1.3, 2.2, 2.52] : [...ROWS.map(r => r[0]), .45, .78, 1.1, 1.5, 1.9, 2.31, 2.42].sort((a, b) => a - b);
  const shape = map => once("minibus-shape/" + map, () => {
    const n = map ? FAR : CLOSE, rows = levels(map).map(y => ring(y, n)), cap = rows.length - 1, edge = rows[cap];
    for (const t of map ? [0] : [.9, .7, .4, 0]) rows.push(edge.map(p => new T.Vector3(p.x - Math.sign(p.x) * (1 - t) * .55, crown(t), p.z * t)));
    return skin(rows, cap, map ? [2, 3] : [n[0] + 4, n[0] + n[1] + n[2] + 3]);
  });
  // The sign box: a hood that swells out of the roof over the windscreen. `face` is where the picture goes.
  const hood = map => once("minibus-hood/" + map, () => {
    const cols = map ? 4 : 14, steps = map ? [0, 1] : [0, .08, .3, .6, .85, 1], pos = [], ix = [];
    // From its face, flush with the windscreen's head, back to where it dies into the roof. The face leans back a little.
    for (const t of steps) for (let i = 0; i <= cols; i++) {
      const a = PI * i / cols, up = Math.sin(a) ** .3, y = 2.27 + up * mix(.57, .33, t ** .75);
      pos.push(mix(2.98, 1.6, t) - (1 - t) * ((y - 2.27) * .2 + .03 * Math.cos(a) ** 2), y, mix(.6, .5, t) * Math.sign(Math.cos(a)) * Math.abs(Math.cos(a)) ** .3);
    }
    for (let j = 0; j < steps.length - 1; j++) for (let i = 0; i < cols; i++) { const a = j * (cols + 1) + i, b = a + 1, c = a + cols + 1; ix.push(a, b, c, b, c + 1, c); }
    const mid = pos.length / 3; pos.push(2.92, 2.55, 0); for (let i = 0; i < cols; i++) ix.push(mid, i + 1, i);
    const g = new T.BufferGeometry(); g.setAttribute("position", new T.Float32BufferAttribute(pos, 3)); g.setIndex(ix); const out = g.toNonIndexed(); out.computeVertexNormals(); return map ? out : g.computeVertexNormals() ?? g;
  });
  // Routes and places seen in the photographs listed in docs/props.md.
  const PLACES = { red: [["", "旺角", "MONG KOK"], ["", "西環", "SAI WAN"], ["", "荃灣", "TSUEN WAN"]], green: [["22", "薄扶林花園", "PFL GARDEN"], ["31", "銅鑼灣", "CAUSEWAY BAY"]] };
  const blind = (route, to) => painted(`minibus-blind/${route}/${to}`, 512, 224, (c, w, h) => {
    c.fillStyle = "#0b0c0d"; c.fillRect(0, 0, w, h); c.fillStyle = "#ff9d2e"; c.textBaseline = "middle"; c.textAlign = "center"; const x = route ? w * .63 : w / 2, m = route ? w * .66 : w * .9;
    if (route) { c.font = "700 130px Arial,sans-serif"; c.fillText(route, w * .16, h * .52, w * .27); } c.font = `700 112px ${CJK}`; c.fillText(to[0], x, h * .4, m); c.font = "700 46px Arial,sans-serif"; c.fillText(to[1], x, h * .82, m);
    c.fillStyle = "rgba(0,0,0,.34)"; for (let i = 0; i < w; i += 5) c.fillRect(i, 0, 1.5, h); for (let i = 0; i < h; i += 5) c.fillRect(0, i, w, 1.5);
  }, { repeat: false });
  const street = () => once("minibus-env", () => { const t = painted("minibus-env", 256, 128, (c, w, h) => { const g = c.createLinearGradient(0, 0, 0, h), r = rng("minibus-env"); g.addColorStop(0, "#8aa6bf"); g.addColorStop(.46, "#e9eff1"); g.addColorStop(.52, "#85847f"); g.addColorStop(1, "#444341"); c.fillStyle = g; c.fillRect(0, 0, w, h); for (let x = 0; x < w;) { const q = 8 + r() * 22, y = h * (.2 + r() * .24); c.fillStyle = `hsl(${30 + r() * 180},8%,${40 + r() * 28}%)`; c.fillRect(x, y, q, h * .5 - y); x += q + r() * 7; } }); t.mapping = T.EquirectangularReflectionMapping; return t; });
  const std = (key, o) => once("minibus-mat/" + key, () => new T.MeshStandardMaterial({ envMap: street(), envMapIntensity: .5, ...o }));

  return function minibus(options = {}, detail) {
    const map = detail === "map", seed = options.seed ?? 0, r = name => rng(`minibus/${seed}/${name}`), pick = (name, list) => list[Math.floor(r(name)() * list.length)];
    const roof = options.roof ?? pick("roof", ["red", "red", "green"]); if (!ROOFS[roof]) throw new Error(`HK_PROPS.minibus: no roof "${roof}". Known: ${Object.keys(ROOFS).join(", ")}.`);
    const usual = pick("place", PLACES[roof]), to = options.to ?? usual.slice(1), route = String(options.route ?? (options.to ? "" : usual[0])), seats = options.seats ?? 19, wrap = options.wrap, dirt = clamp(options.dirt ?? .15 + .6 * r("dirt")()), driver = options.driver ?? true;
    const L = "ABCDEFGHJKLMNPRSTUVWXYZ", a = r("plate"), plate = options.plate ?? L[Math.floor(a() * 23)] + L[Math.floor(a() * 23)] + " " + (1000 + Math.floor(a() * 8999)), tone = new T.Color().setScalar(.9 + .14 * r("tone")());
    const bus = new T.Group(); bus.name = "prop_minibus"; bus.userData.prop = { kind: "minibus", seed, roof, route, to, plate, seats, wrap, dirt, driver };
    const add = (name, geometry, material, at) => { const m = new T.Mesh(geometry, material); m.name = "prop_minibus_" + name; m.castShadow = !map && !material.transparent; m.receiveShadow = !map; if (at) m.position.set(...at); bus.add(m); return m; };
    const paint = o => new T.MeshPhysicalMaterial({ color: tone.clone(), roughness: .45, clearcoat: map ? 0 : .6, clearcoatRoughness: .2, envMap: street(), envMapIntensity: .45, ...o });
    add("body", shape(map), paint({ map: sheet({ roof, seats, wrap, dirt }, map), alphaTest: map ? 0 : .5, side: map ? T.FrontSide : T.DoubleSide }));
    add("hood", hood(map), paint({ color: new T.Color(ROOFS[roof]).multiply(tone), side: T.DoubleSide }));
    add("blind", once("minibus-blind-plane", () => new T.PlaneGeometry(1.0, .34).rotateY(PI / 2).rotateZ(.197)), once(`minibus-blind-mat/${route}/${to}`, () => new T.MeshStandardMaterial({ map: blind(route, to), emissiveMap: blind(route, to), emissive: 0xffffff, emissiveIntensity: .75, roughness: .3 })), [2.933, 2.57, 0]);
    const parts = map ? null : P.minibusParts; if (!map && !parts) throw new Error("HK_PROPS.minibus: the close tier (minibus-parts.js) is not loaded.");
    if (map) {
      const g = new T.InstancedMesh(once("minibus-disc", () => new T.CylinderGeometry(WHEEL, WHEEL, .24, 8).rotateX(PI / 2)), std("tyre-far", { color: 0x2a2a2b, roughness: .8 }), 4), M = new T.Matrix4();
      [[FRONT, 1], [FRONT, -1], [REAR, 1], [REAR, -1]].forEach(([x, s], i) => g.setMatrixAt(i, M.makeTranslation(x, WHEEL, s * .9))); g.name = "prop_minibus_wheels"; bus.add(g);
    } else parts({ T, PI, add, bus, std, once, painted, rng: r, ring, at, CLOSE, clamp, mix, plate, seats, driver, FRONT, REAR, WHEEL, ARCH });
    bus.add(contact(7.5, 2.6, map ? .4 : .62, false));
    return bus;
  };
})();
