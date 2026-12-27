// Hong Kong double-deck tram: HK_PROPS.tram({number, to, wrap, duty, dirt, driver, riders, wire, seed}, detail).
// The aluminium car of 2011 on: 9 m long, 2 m wide, axles 2.6 m apart, trolley pole on the roof. The nose points to
// +X and the pole trails to -X. Passengers board at the back and leave at the front on the left, -Z; the right side,
// +Z, has the same two doors and only three windows below, because both stairs stand there. Metres, rails on y = 0.
//
// One skin makes the car: a plan outline raised to the roof. Everything flat on it is painted on one sheet; windows,
// doors and the opening over the truck are cut out. Nose and tail are alike but for the white curve on the bumper.
window.HK_PROPS = window.HK_PROPS || {};
window.HK_PROPS.tram = window.HK_PROPS.tram || (() => {
  const P = window.HK_PROPS, { T, clamp, mix, rng, once, painted, contact } = P.lib, PI = Math.PI;
  const GREEN = "#18332f", HX = 4.45, HALF = 1, BOW = .2, FLOOR = .3, BUMPER = .73, EAVE = 4.3, AXLE = 1.3, WHEEL = .38;
  // One outline from the middle of the nose round the +Z side to the middle of the tail. n: across, round a corner.
  function ring(y, n, inset = 0, nose = 0) {
    const r = .09, hx = HX - inset + nose, z0 = HALF - inset - r, p = [];
    for (let i = 0; i <= n[0]; i++) { const t = i / n[0]; p.push([hx - BOW * t * t, z0 * t]); }
    for (let i = 1; i <= n[1]; i++) { const a = PI / 2 * i / n[1]; p.push([hx - BOW - r * (1 - Math.cos(a)), z0 + r * Math.sin(a)]); }
    return [...p, ...p.slice().reverse().map(([x, z]) => [-x, z])].map(([x, z]) => new T.Vector3(x, y, z));
  }
  const crown = t => EAVE + .06 + .1 * (1 - t * t);

  // ---- The sheet: right side, left side under it, nose and tail in the column beside them. S pixels to a metre.
  const S = 220, SIDE = 2010, W = 2490, ROW = 910, H = ROW * 2, Y0 = .24;
  const v = (y, row) => (row + 1) * ROW - (y - Y0) * S, uv = {
    right: p => [(p.x + 4.56) * S, v(p.y, 0)], left: p => [SIDE - (p.x + 4.56) * S, v(p.y, 1)],
    front: p => [SIDE + 4 + (1.07 - p.z) * S, v(p.y, 0)], rear: p => [SIDE + 4 + (1.07 + p.z) * S, v(p.y, 1)], top: () => [SIDE + 200, 4],
  };
  const SANS = "'DIN Alternate','Bahnschrift','Arial Narrow',Arial,sans-serif", CJK = "'PingFang HK','Noto Sans CJK TC','Microsoft JhengHei',sans-serif";
  // Openings read off photographs, in metres: [from, to, bottom, top, height of the bar across].
  const row = (from, to, n, gap, ...rest) => Array.from({ length: n }, (_, i) => { const w = (from - to + gap) / n; return [from - i * w, from - i * w - w + gap, ...rest]; });
  const UPPER = row(4.24, -4.24, 8, .075, 3.31, 4.1, 3.88);
  const LOWER = { left: row(3.36, -2.2, 5, .08, 1.54, 2.34, 2.12), right: [...row(1.84, -.94, 3, .075, 1.54, 2.34, 2.12), [-4.02, -4.34, 1.54, 2.34, 2.12]] };
  const DOORS = { left: [[4.3, 3.5], [-3.42, -4.3]], right: [[4.3, 3.56], [-3.1, -3.92]] };
  const PANES = [[-.37, .37, 3.38, 4.1], [-.87, -.45, 3.38, 4.1], [.45, .87, 3.38, 4.1], [-.28, .28, 1.61, 2.41], [-.89, -.36, 1.61, 2.41], [.36, .89, 1.61, 2.41]];
  const luma = hex => { const c = new T.Color(hex); return .3 * c.r + .6 * c.g + .1 * c.b; };
  function sheet({ number, colours, duty, dirt }, map) {
    const k = map ? .25 : 1, [body, second] = colours, soil = Math.round(dirt * 5) / 5, ink = luma(body) > .3 ? "#17191b" : "#eef1ee";
    return painted(`tram/${number}/${colours}/${duty}/${soil}/${map}`, W * k, H * k, (c) => {
      c.scale(k, k); c.fillStyle = body; c.fillRect(0, 0, W, H); c.fillStyle = "#" + new T.Color(body).lerp(new T.Color("#6e6d67"), .45).getHexString(); c.fillRect(SIDE + 120, 0, 160, 10);
      const cut = (path, glass = "#1c2529") => { c.beginPath(); path(); if (map) { c.fillStyle = glass; c.fill(); } else { c.save(); c.globalCompositeOperation = "destination-out"; c.fillStyle = "#000"; c.fill(); c.restore(); } };
      const noise = rng(`tram-sheet/${number}`);
      for (const r of [0, 1]) {
        const left = r === 1, X = x => left ? SIDE - (x + 4.56) * S : (x + 4.56) * S, Y = y => v(y, r), side = left ? "left" : "right";
        const rect = (x0, x1, y0, y1, colour, q = 0) => { c.fillStyle = colour; c.beginPath(); c.roundRect(Math.min(X(x0), X(x1)), Y(y1), Math.abs(X(x0) - X(x1)), (y1 - y0) * S, q); c.fill(); };
        const pane = (x0, x1, y0, y1, bar, q = 5) => { rect(x0 + .02, x1 - .02, y0 - .02, y1 + .02, "#15181a", q + 3); cut(() => c.roundRect(Math.min(X(x0), X(x1)), Y(y1), Math.abs(X(x0) - X(x1)), (y1 - y0) * S, q)); if (bar) rect(x0, x1, bar - .02, bar + .02, luma(body) > .3 ? "#3b4042" : "#121517"); };
        c.save(); c.beginPath(); c.rect(0, r * ROW, SIDE, ROW); c.clip();
        if (second) { // The lower colour climbs towards the tail in one long curve.
          c.fillStyle = second; c.beginPath(); c.moveTo(X(4.6), Y(1.15)); c.bezierCurveTo(X(1.8), Y(.78), X(-1.4), Y(1.0), X(-4.6), Y(1.5)); c.lineTo(X(-4.6), Y(0)); c.lineTo(X(4.6), Y(0)); c.closePath(); c.fill();
        }
        // Thin sheet metal: broad soft bands of light and dark between the frames, joints, the gutter between the decks.
        for (let i = 0; i < 26; i++) { const x = mix(-4.4, 4.4, noise()), w = mix(.15, .6, noise()), y = noise() < .5 ? .7 : 2.5, g = c.createRadialGradient(0, 0, 0, 0, 0, 1), a = noise() < .5 ? "255,255,255" : "0,0,0"; g.addColorStop(0, `rgba(${a},${.04 + .06 * noise()})`); g.addColorStop(1, `rgba(${a},0)`); c.save(); c.translate(X(x), Y(y + .39)); c.scale(w * S, .46 * S); c.fillStyle = g; c.fillRect(-1, -1, 2, 2); c.restore(); }
        for (const x of [3.42, 2.3, 1.18, .06, -1.06, -2.18, -3.02]) { rect(x + .004, x - .004, 2.46, 3.28, "rgba(0,0,0,.3)"); rect(x - .004, x - .009, 2.46, 3.28, "rgba(255,255,255,.12)"); }
        for (const x of [3.0, .5, -2.6]) rect(x + .004, x - .004, .66, 1.5, "rgba(0,0,0,.26)");
        rect(4.6, -4.6, 2.415, 2.45, "rgba(0,0,0,.28)"); rect(4.6, -4.6, 2.45, 2.462, "rgba(255,255,255,.2)"); rect(4.6, -4.6, 3.25, 3.262, "rgba(0,0,0,.25)"); rect(4.6, -4.6, 4.16, 4.17, "rgba(0,0,0,.22)");
        c.fillStyle = "rgba(0,0,0,.35)"; for (let x = -4.35; x < 4.4; x += .16) c.fillRect(X(x), Y(.42), 3, 3);
        for (const w of UPPER) pane(...w); for (const w of LOWER[side]) pane(...w);
        for (const [a, b] of DOORS[side]) { // Two folding leaves of glass in black frames, a bright sill.
          rect(a, b, .4, 2.4, "#111415", 3); const n = a - b > .85 ? 3 : 2, w = (a - b - .06) / n; for (let i = 0; i < n; i++) pane(a - .03 - i * w - .035, a - .03 - i * w - w + .035, .66, 2.32, 0, 2);
          rect(a, b, .385, .42, "#a7aaa6");
        }
        if (left) { // The route sign beside the way in, the yellow stickers at both doors.
          rect(-2.42, -3.04, 1.86, 2.08, "#131516", 8);
          for (const [x, word] of [[3.44, "EXIT"], [-3.36, "IN"]]) { rect(x + .035, x - .05, 1.24, 1.42, "#e4c81c"); rect(x + .035, x - .05, 1.43, 1.53, "#eceae2"); c.fillStyle = "#1a1a1a"; c.textAlign = "center"; c.textBaseline = "middle"; c.font = `700 9px ${SANS}`; c.fillText(word, X(x - .008), Y(1.29)); }
        } else { c.fillStyle = "rgba(0,0,0,.6)"; for (let i = 0; i < 3; i++) c.fillRect(X(-4.3), Y(1.36 - i * .05), .1 * S, 5), c.fillRect(X(-4.17), Y(1.36 - i * .05), .1 * S, 5); }
        // Road dirt along the foot and under the doors.
        const g = c.createLinearGradient(0, Y(.3), 0, Y(1.1)); g.addColorStop(0, `rgba(62,52,40,${.7 * soil})`); g.addColorStop(.4, `rgba(70,60,48,${.3 * soil})`); g.addColorStop(1, "rgba(70,60,48,0)"); c.save(); c.globalCompositeOperation = "source-atop"; c.fillStyle = g; c.fillRect(0, Y(1.1), SIDE, .9 * S);
        for (let i = 0; i < 46; i++) { const x = mix(-4.4, 4.4, noise()), top = noise() < .6 ? 3.26 : 1.5, d = mix(.12, .6, noise()), h = c.createLinearGradient(0, Y(top), 0, Y(top - d)); h.addColorStop(0, `rgba(38,33,27,${.3 * soil})`); h.addColorStop(1, "rgba(38,33,27,0)"); c.fillStyle = h; c.fillRect(X(x), Y(top), 2 + 5 * noise(), d * S); } c.restore();
        // The skirt steps up over the truck.
        cut(() => { const q = [[2.34, .2], [2.28, .34], [2.12, .52], [1.98, .63], [-1.92, .63], [-2.06, .52], [-2.22, .34], [-2.28, .2]]; q.forEach(([x, y], i) => i ? c.lineTo(X(x), Y(y)) : c.moveTo(X(x), Y(y))); }, "#0e0f10");
        for (const s of [1, -1]) rect(s * 4.6, s * 4.32, .2, BUMPER, "#131415"); c.restore();
        // An end, seen from outside: u runs from -1 at the viewer's left to 1.
        const U = u => SIDE + 4 + (1.07 + u) * S, bar = (u0, u1, y0, y1, colour, q = 0) => { c.fillStyle = colour; c.beginPath(); c.roundRect(U(u0), Y(y1), (u1 - u0) * S, (y1 - y0) * S, q); c.fill(); }, disc = (u, y, r0, colour) => { c.fillStyle = colour; c.beginPath(); c.arc(U(u), Y(y), r0 * S, 0, 7); c.fill(); };
        const pane2 = ([a, b, y0, y1]) => { bar(a - .025, b + .025, y0 - .025, y1 + .025, "#121517", 24); cut(() => c.roundRect(U(a), Y(y1), (b - a) * S, (y1 - y0) * S, 19)); };
        if (second) bar(-1.07, 1.07, .2, 1.13, second); PANES.forEach(pane2);
        bar(-1.07, 1.07, 2.47, 2.476, "rgba(0,0,0,.25)"); bar(-1.07, 1.07, 3.25, 3.256, "rgba(0,0,0,.2)");
        const foot = c.createLinearGradient(0, Y(.7), 0, Y(1.3)); foot.addColorStop(0, `rgba(62,52,40,${.4 * soil})`); foot.addColorStop(1, "rgba(62,52,40,0)"); c.save(); c.globalCompositeOperation = "source-atop"; c.fillStyle = foot; c.fillRect(SIDE + 4, Y(1.3), W - SIDE - 4, .6 * S); c.restore();
        bar(-1.07, 1.07, .2, BUMPER, "#131415"); bar(-1.07, 1.07, .705, .715, "rgba(255,255,255,.22)"); bar(-.86, -.6, .5, .6, "#050505", 5); bar(-.08, .08, .625, .645, "#050505", 2);
        c.fillStyle = "rgba(150,140,125,.35)"; for (let i = 0; i < 30; i++) c.fillRect(U(mix(-1, 1, noise())), Y(mix(.3, .7, noise())), 2 + 5 * noise(), 2);
        c.textAlign = "center"; c.textBaseline = "middle"; c.font = `600 38px ${SANS}`; c.fillStyle = ink; for (const s of [-1, 1]) c.fillText(number, U(s * .68), Y(4.21));
        c.fillStyle = "#f1f2ee"; c.font = `600 34px ${SANS}`; c.fillText(number, U(.86), Y(.6), 40);
        if (!left) { c.strokeStyle = "#e9ebe7"; c.lineWidth = 11; c.lineCap = "round"; c.beginPath(); for (let i = 0; i <= 20; i++) { const t = i / 10 - 1; c.lineTo(U(t * .6), Y(.455 + .055 * t * t)); } c.stroke(); }
        bar(-.35, .35, 2.6, 2.91, "#0d0e0f", 12); if (map) { bar(-.24, .24, 2.78, 2.84, "#c9782a"); bar(-.2, .2, 2.67, 2.73, "#c9782a"); }
        if (duty) { bar(-.065, .065, 1.5, 1.58, "#14724f", 2); c.fillStyle = "#e8efe9"; c.font = `600 13px ${SANS}`; c.fillText(duty, U(0), Y(1.538)); }
        disc(0, .98, .155, "#8f918d"); disc(0, .98, .125, left ? "#a9aca8" : "#ffe9b0");
        for (const [u, y, colour] of [[-.84, 1.41, "#c21a16"], [-.84, 1.3, "#c21a16"], [-.84, .93, "#f3ead2"], [-.84, .815, "#d9691a"], [-.72, .815, "#c21a16"], [.84, .93, "#f3ead2"], [.84, .815, "#d9691a"], [.72, .815, "#c21a16"]]) { disc(u, y, .043, "rgba(0,0,0,.5)"); disc(u, y, .035, colour); }
      }
    }, { repeat: false });
  }
  // Skins a list of rings: nose, side, tail from their own pictures, the roof in one plain colour.
  function skin(rows, cap, [i0, i1]) {
    const n = rows[0].length, pos = [], tex = [], ix = [];
    for (const s of [1, -1]) for (const [a, b, j0, j1, name] of [[0, i0, 0, cap, "front"], [i0, i1, 0, cap, s > 0 ? "right" : "left"], [i1, n - 1, 0, cap, "rear"], [0, n - 1, cap, rows.length - 1, "top"]]) {
      const w = b - a + 1, base = pos.length / 3;
      for (let j = j0; j <= j1; j++) for (let i = a; i <= b; i++) { const p = rows[j][i], [x, y] = uv[name]({ x: p.x, y: p.y, z: p.z * s }); pos.push(p.x, p.y, p.z * s); tex.push(clamp(x / W), clamp(1 - y / H)); }
      for (let j = 0; j < j1 - j0; j++) for (let i = 0; i < w - 1; i++) { const q = base + j * w + i, r = q + 1, t = q + w, f = t + 1; ix.push(...(s > 0 ? [q, t, r, r, t, f] : [q, r, t, r, f, t])); }
    }
    const g = new T.BufferGeometry(); g.setAttribute("position", new T.Float32BufferAttribute(pos, 3)); g.setAttribute("uv", new T.Float32BufferAttribute(tex, 2)); g.setIndex(ix);
    g.computeVertexNormals(); const N = g.attributes.normal, sum = new Map(), key = i => [0, 1, 2].map(q => Math.round(pos[i * 3 + q] * 1e4)).join();
    for (let i = 0; i < N.count; i++) { const q = key(i), a = sum.get(q) ?? new T.Vector3(); a.x += N.getX(i); a.y += N.getY(i); a.z += N.getZ(i); sum.set(q, a); }
    for (let i = 0; i < N.count; i++) { const a = sum.get(key(i)).clone().normalize(); N.setXYZ(i, a.x, a.y, a.z); } return g;
  }
  const CLOSE = [10, 5], FAR = [2, 1];
  const shape = map => once("tram-shape/" + map, () => {
    const n = map ? FAR : CLOSE, rows = map ? [ring(FLOOR, n, 0, .05), ring(4.2, n), ring(EAVE, n, .03)] : [[FLOOR, 0, .05], [.7, 0, .05], [BUMPER, 0, .045], [BUMPER + .004, 0, 0], [.8, 0, 0], [2.4, 0, 0], [4.2, 0, 0], [4.26, .008, 0], [EAVE, .03, 0]].map(([y, a, b]) => ring(y, n, a, b)), cap = rows.length - 1;
    const top = map ? rows[2] : ring(EAVE + .035, n, .08); if (!map) rows.push(top);
    for (const t of map ? [0] : [.94, .8, .5, 0]) rows.push(top.map(p => new T.Vector3(p.x - Math.sign(p.x) * (1 - t) * .3, crown(t), p.z * t)));
    const half = n[0] + Math.ceil(n[1] / 2); return skin(rows, cap, [half, rows[0].length - 1 - half]);
  });
  // The number box over the driver: louvred sides, a leaning white face.
  const BOX = { x0: 3.98, x1: 2.86, y0: 4.43, y1: 4.74 };
  const crate = once("tram-crate", () => {
    const { x0, x1, y0, y1 } = BOX, a = [[x0, y0, .66], [x1, y0, .66], [x0 - .17, y1, .53], [x1 + .12, y1, .53]].map(([x, y, z]) => [new T.Vector3(x, y, z), new T.Vector3(x, y, -z)]), pos = [], tex = [];
    const quad = (p, q, r, s, u) => { for (const [e, i] of [[p, 0], [q, 1], [r, 2], [p, 0], [r, 2], [s, 3]]) { pos.push(e.x, e.y, e.z); tex.push(u[i][0], u[i][1]); } }, face = (y, h) => [[0, y], [1, y], [1, y + h], [0, y + h]];
    quad(a[0][0], a[0][1], a[2][1], a[2][0], [[0, .52], [1, .52], [.89, 1], [.11, 1]]); quad(a[1][1], a[1][0], a[3][0], a[3][1], face(.02, .02)); quad(a[1][0], a[0][0], a[2][0], a[3][0], [[0, 0], [1, 0], [.85, .48], [.11, .48]]); quad(a[0][1], a[1][1], a[3][1], a[2][1], [[0, 0], [1, 0], [.89, .48], [.15, .48]]); quad(a[2][0], a[2][1], a[3][1], a[3][0], face(.02, .02));
    const g = new T.BufferGeometry(); g.setAttribute("position", new T.Float32BufferAttribute(pos, 3)); g.setAttribute("uv", new T.Float32BufferAttribute(tex, 2)); g.computeVertexNormals(); return g;
  });
  const crateSheet = number => painted("tram-crate/" + number, 512, 256, (c, w, h) => {
    c.fillStyle = "#d3d5d1"; c.fillRect(0, 0, w, h); c.fillStyle = "#e6e8e4"; c.fillRect(6, 5, w - 12, 118); c.fillStyle = "#26292b"; c.textAlign = "center"; c.textBaseline = "middle"; c.font = `500 112px ${SANS}`; c.fillText(number, w / 2, 70);
    c.fillStyle = "#4d5253"; for (let i = 0; i < 11; i++) { c.beginPath(); c.roundRect(52 + i * 38, 150, 17, 78, 7); c.fill(); } c.fillStyle = "#b9bcb7"; c.fillRect(0, 246, w, 10);
  }, { repeat: false });
  // Destinations and car numbers seen in the photographs listed in docs/props.md.
  const PLACES = [["跑馬地", "Happy Valley"], ["上環街市", "Western Market"], ["堅尼地城", "Kennedy Town"], ["筲箕灣", "Shau Kei Wan"], ["北角", "North Point"]], NUMBERS = [25, 60, 157, 145, 74, 12, 80, 41], WRAPS = [["#45214a"], ["#d9a90f"], ["#dcdfdd"], ["#a81526"], ["#93b4ca", "#dda513"]];
  const words = (text, chinese) => painted(`tram-led/${text}`, 384, 180, (c, w, h) => {
    c.fillStyle = "#0b0c0d"; c.fillRect(0, 0, w, h); c.fillStyle = "#ff9a2b"; c.textAlign = "center"; c.textBaseline = "middle"; const part = !chinese && text.length > 12 ? text.split(" ") : [text], lines = part.length > 2 ? [part.slice(0, 2).join(" "), part.slice(2).join(" ")] : part;
    lines.forEach((l, i) => { c.font = `700 ${chinese ? 104 : lines.length > 1 ? 74 : 76}px ${chinese ? CJK : "'Courier New',monospace"}`; c.fillText(l, w / 2, h * (lines.length > 1 ? .28 + i * .46 : .52), w * .95); });
    c.fillStyle = "rgba(0,0,0,.5)"; for (let i = 0; i < w; i += 5) c.fillRect(i, 0, 1.6, h); for (let i = 0; i < h; i += 5) c.fillRect(0, i, w, 1.6);
  }, { repeat: false });
  const street = () => once("tram-env", () => { const t = painted("tram-env", 256, 128, (c, w, h) => { const g = c.createLinearGradient(0, 0, 0, h), r = rng("tram-env"); g.addColorStop(0, "#8aa6bf"); g.addColorStop(.46, "#e9eff1"); g.addColorStop(.52, "#85847f"); g.addColorStop(1, "#444341"); c.fillStyle = g; c.fillRect(0, 0, w, h); for (let x = 0; x < w;) { const q = 8 + 22 * r(), y = h * (.18 + .26 * r()), l = 90 + 100 * r(); c.fillStyle = `rgb(${l},${l},${l * .96})`; c.fillRect(x, y, q, h * .52 - y); x += q + 5 * r(); } }); t.mapping = T.EquirectangularReflectionMapping; return t; });
  const std = (key, o) => once("tram-mat/" + key, () => new T.MeshStandardMaterial({ envMap: street(), envMapIntensity: .5, ...o }));

  return function tram(options = {}, detail) {
    const map = detail === "map", seed = options.seed ?? 0, r = name => rng(`tram/${seed}/${name}`), pick = (name, list) => list[Math.floor(r(name)() * list.length)];
    const wrap = options.wrap === undefined ? (r("dressed")() < .5 ? null : pick("wrap", WRAPS)) : options.wrap, colours = wrap ? [].concat(wrap) : [GREEN];
    const number = String(options.number ?? pick("number", NUMBERS)), to = options.to ?? pick("place", PLACES), duty = options.duty ?? pick("duty", ["033", "S05"]), dirt = clamp(options.dirt ?? .15 + .6 * r("dirt")()), driver = options.driver ?? true, riders = clamp(options.riders ?? .15 + .5 * r("riders")()), wire = options.wire ?? 5.65;
    if (!(wire >= 5 && wire <= 6.5)) throw new Error("HK_PROPS.tram: wire is the height of the overhead wire, 5 to 6.5 m.");
    const tram = new T.Group(); tram.name = "prop_tram"; tram.userData.prop = { kind: "tram", seed, number, to, wrap, duty, dirt, driver, riders, wire };
    const tone = new T.Color().setScalar(.92 + .12 * r("tone")()), add = (name, geometry, material, at) => { const m = new T.Mesh(geometry, material); m.name = "prop_tram_" + name; m.castShadow = !map && !material.transparent; m.receiveShadow = !map; if (at) m.position.set(...at); tram.add(m); return m; };
    add("body", shape(map), new T.MeshPhysicalMaterial({ map: sheet({ number, colours, duty, dirt }, map), color: tone, roughness: .36, metalness: .12, clearcoat: map ? 0 : .8, clearcoatRoughness: .16, envMap: street(), envMapIntensity: .75, alphaTest: map ? 0 : .5, side: map ? T.FrontSide : T.DoubleSide }));
    add("number_box", crate, once("tram-crate-mat/" + number, () => new T.MeshStandardMaterial({ map: crateSheet(number), roughness: .5, envMap: street(), envMapIntensity: .3 })));
    // The pole: from its turntable ahead of the middle back to the wire over the tail.
    const foot = new T.Vector3(1.05, 4.64, 0), tip = new T.Vector3(-4.5, wire, 0), long = tip.distanceTo(foot);
    const pole = add("pole", once("tram-pole/" + map, () => new T.CylinderGeometry(.018, .032, 1, map ? 3 : 10).rotateZ(PI / 2).translate(-.5, 0, 0)), std("iron", { color: 0x25282a, roughness: .55, metalness: .3 }), foot.toArray()); pole.scale.x = long; pole.rotation.z = -Math.atan2(tip.y - foot.y, foot.x - tip.x);
    if (map) add("truck", once("tram-truck-far", () => new T.BoxGeometry(3.5, .5, 1.5).translate(0, .3, 0)), std("iron", {}));
    else { const parts = P.tramParts; if (!parts) throw new Error("HK_PROPS.tram: the close tier (tram-parts.js) is not loaded."); parts({ T, PI, add, tram, std, once, painted, words, rng: r, ring, mix, clamp, to, driver, riders, tip, foot, HX, AXLE, WHEEL, FLOOR, LOWER, UPPER, DOORS, body: colours[0] }); }
    tram.add(contact(9.6, 2.9, map ? .4 : .62, false));
    return tram;
  };
})();
