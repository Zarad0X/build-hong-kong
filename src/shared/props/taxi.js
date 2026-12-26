// Hong Kong taxi: HK_PROPS.taxi({livery, plate, seats, dirt, forHire, driver, seed}, detail).
// The Toyota Crown Comfort (4.695 m long, 1.695 m wide, wheelbase 2.785 m), the taxi of the city since the
// late 1990s. The nose points to +X and the driver sits on the right, at +Z; metres, wheels on y = 0.
//
// Two skins make the car: the body up to the waist, and the cabin above it. Each is one ring seen from
// above, from the middle of the nose round to the middle of the tail, raised through a side profile and
// closed over the top. Doors, windows, lamps and lettering are painted on the skins; windows and wheel
// arches are cut out of them. Sources and measurements: docs/props.md.
window.HK_PROPS = window.HK_PROPS || {};
window.HK_PROPS.taxi = window.HK_PROPS.taxi || (() => {
  const P = window.HK_PROPS, { T, TAU, clamp, mix, rng, once, painted, contact } = P.lib, PI = Math.PI;
  const HL = 4.695 / 2, HW = .8475, FRONT = 1.55, REAR = -1.235, WHEEL = .312, ARCH = .352, LOW = .21;
  const V = (x, y, z) => new T.Vector3(x, y, z);
  // red: urban. green: New Territories. blue: Lantau.
  const LIVERIES = { red: { body: "#b3131c", roof: "#8b8e90", metal: .3 }, green: { body: "#168058", roof: "#eeeeea", metal: 0 }, blue: { body: "#2f93c9", roof: "#eeeeea", metal: 0 } };

  // ---- Lines of the car, read off photographs: x along, then height.
  const line = pts => x => {
    let i = 0; while (i < pts.length - 2 && x < pts[i + 1][0]) i++;
    const [a, p] = pts[i], [b, q] = pts[i + 1], t = clamp((x - a) / (b - a)), g = (m, n) => { const u = pts[m], w = pts[n]; return u && w ? (w[1] - u[1]) / (w[0] - u[0]) : (q - p) / (b - a); }, d = b - a, s = t * t, c = s * t;
    return (2 * c - 3 * s + 1) * p + (c - 2 * s + t) * d * g(i - 1, i + 1) + (3 * s - 2 * c) * q + (c - s) * d * g(i, i + 2);
  };
  const waist = line([[2.35, .795], [2.1, .832], [1.5, .885], [.9, .922], [0, .942], [-1, .955], [-1.8, .962], [-2.2, .94], [-2.36, .905]]);
  const crown = line([[2.35, .012], [1.6, .045], [.9, .068], [-1.6, .055], [-2.36, .018]]);
  const deck = (x, z) => waist(x) + crown(x) * (1 - Math.abs(clamp(z / .76, -1, 1)) ** 2.4);
  const cant = line([[.25, 1.375], [0, 1.4], [-.5, 1.417], [-.95, 1.4], [-1.2, 1.365]]);
  const roof = (x, z) => cant(x) + mix(.05, .092, clamp(1 - Math.abs(x + .48) / .7)) * (1 - Math.abs(clamp(z / .575, -1, 1)) ** 2.4);

  // ---- A ring from above: rounded corners, bowed ends. Returned as points with the way they face.
  function ring({ front, rear, half, bow, back, r0, r1 }, n) {
    const p = [], z0 = half - r0, z1 = half - r1, x0 = front - bow - r0, x1 = rear + back + r1;
    for (let i = 0; i <= n[0]; i++) { const z = z0 * i / n[0]; p.push([front - bow * (z / z0) ** 2, z]); }
    for (let i = 1; i <= n[1]; i++) { const a = PI / 2 * i / n[1]; p.push([x0 + r0 * Math.cos(a), z0 + r0 * Math.sin(a)]); }
    for (let i = 1; i <= n[2]; i++) p.push([mix(x0, x1, i / n[2]), half]);
    for (let i = 1; i <= n[1]; i++) { const a = PI / 2 * i / n[1]; p.push([x1 - r1 * Math.sin(a), z1 + r1 * Math.cos(a)]); }
    for (let i = 1; i <= n[0]; i++) { const z = z1 * (1 - i / n[0]); p.push([rear + back * (z / z1) ** 2, z]); }
    return p.map(([x, z], i) => { const a = p[Math.max(0, i - 1)], b = p[Math.min(p.length - 1, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]); let nx = (b[1] - a[1]) / l, nz = -(b[0] - a[0]) / l; if (z < 1e-6) { nz = 0; nx = Math.sign(x); } return { x, z, nx, nz }; });
  }
  // Side profile of the body: how far up from sill to waist, then how far out at the sides, the nose and the tail.
  const PROFILE = [[0, -.07, -.1, -.1], [.06, -.02, -.03, -.03], [.25, 0, 0, 0], [.47, 0, -.012, -.006], [.55, -.001, -.045, -.03], [.72, -.005, -.06, -.04], [.86, -.018, -.083, -.055], [.935, -.034, -.1, -.07], [.978, -.056, -.125, -.092], [1, -.09, -.17, -.135]];
  const swell = (f, q) => {
    let i = 0; while (i < PROFILE.length - 2 && f > PROFILE[i + 1][0]) i++;
    const a = PROFILE[i], b = PROFILE[i + 1], t = clamp((f - a[0]) / (b[0] - a[0])), k = q.nx * q.nx, end = q.x > 0 ? 2 : 3;
    return mix(mix(a[1], b[1], t), mix(a[end], b[end], t), k);
  };
  const BODY = { front: HL, rear: -HL, half: HW, bow: .085, back: .05, r0: .19, r1: .15 };
  // A point of the body at ring point q and height y, `out` metres proud of the paint.
  const skin = (q, y, out = 0) => { const top = waist(q.x), s = swell((y - LOW) / (top - LOW), q) + out; return V(q.x + q.nx * s, y, q.z + q.nz * s); };

  // ---- Pictures. One sheet for the body: both sides, the top, nose and tail; another for the cabin.
  const S = 430, E = 560, AW = 2048, AH = 1900, Y0 = .18, SIDE = .83 * S, TOP = 1.72 * S;
  const uvBody = {
    right: p => [(p.x + 2.38) * S, SIDE - (p.y - Y0) * S], left: p => [AW - (p.x + 2.38) * S, SIDE * 2 - (p.y - Y0) * S],
    top: p => [(p.x + 2.38) * S, SIDE * 2 + (p.z + .86) * S],
    front: p => [(.86 - p.z) * E, SIDE * 2 + TOP + 460 - (p.y - Y0) * E], rear: p => [1000 + (.86 + p.z) * E, SIDE * 2 + TOP + 460 - (p.y - Y0) * E],
  };
  const C = 500, CW = 1664, CH = 700, uvCabin = {
    right: p => [(p.x + 1.9) * C, 330 - (p.y - .9) * C], front: p => [(.8 - p.z) * C, 690 - (p.y - .9) * C], rear: p => [830 + (.8 + p.z) * C, 690 - (p.y - .9) * C], top: () => [1600, 100],
  };
  uvCabin.left = uvCabin.right;
  const poly = (c, pts) => { c.beginPath(); pts.forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y)); c.closePath(); };
  const cut = (c, fn) => { c.save(); c.globalCompositeOperation = "destination-out"; c.fillStyle = "#000"; fn(); c.restore(); };
  const CJK = "'PingFang HK','Noto Sans CJK TC','Microsoft JhengHei',sans-serif";
  // The statutory plate of the number of seats.
  function seatsPlate(c, x, y, r, seats) {
    c.save(); c.translate(x, y); c.fillStyle = "#f4f4ee"; c.beginPath(); c.arc(0, 0, r, PI, 0); c.lineTo(r, r * .12); c.lineTo(-r, r * .12); c.fill();
    c.fillStyle = "#0f6b43"; c.beginPath(); c.arc(0, 0, r * .94, PI, 0); c.lineTo(r * .94, r * .07); c.lineTo(-r * .94, r * .07); c.fill();
    c.fillStyle = "#fff"; c.textAlign = "center"; c.font = `700 ${r * .23}px Arial,sans-serif`; c.fillText("TAXI", 0, -r * .66); c.fillText("S E A T S", 0, -r * .02); c.font = `700 ${r * .46}px Arial,sans-serif`; c.fillText(seats, 0, -r * .24); c.restore();
  }
  function bodySheet(livery, seats, map) {
    const k = map ? .25 : 1, paint = LIVERIES[livery].body;
    return painted(`taxi-body/${livery}/${seats}/${map}`, AW * k, AH * k, c => {
      c.scale(k, k); c.fillStyle = paint; c.fillRect(0, 0, AW, AH);
      for (const left of [false, true]) {
        c.save(); const X = x => left ? AW - (x + 2.38) * S : (x + 2.38) * S, Y = y => (left ? SIDE * 2 : SIDE) - (y - Y0) * S, d = left ? -1 : 1;
        c.beginPath(); c.rect(0, left ? SIDE : 0, AW, SIDE); c.clip();
        const seam = (pts, w = 3) => { for (const [o, col] of [[1.6, "rgba(255,255,255,.16)"], [0, "rgba(12,8,8,.8)"]]) { c.strokeStyle = col; c.lineWidth = w; c.lineJoin = "round"; c.beginPath(); pts.forEach(([x, y], i) => i ? c.lineTo(X(x) + o, Y(y) + o) : c.moveTo(X(x) + o, Y(y) + o)); c.stroke(); } };
        // The crease below the waist catches the sky; the flank below it turns away.
        let g = c.createLinearGradient(0, Y(.93), 0, Y(.22)); g.addColorStop(0, "rgba(255,255,255,.10)"); g.addColorStop(.18, "rgba(255,255,255,.03)"); g.addColorStop(.6, "rgba(0,0,0,0)"); g.addColorStop(1, "rgba(0,0,0,.28)"); c.fillStyle = g; c.fillRect(0, Y(1.02), AW, SIDE);
        // Doors, wing and sill.
        seam([[.83, .95], [.835, .7], [.80, .42], [.78, .29], [-.2, .285]]); seam([[-.245, .96], [-.24, .285], [-.84, .285]]);
        seam([[-.84, .285], [-.87, .42], [-.95, .58], [-1.06, .7], [-1.19, .79], [-1.2, .96]]); seam([[1.18, .27], [-.86, .27]], 2);
        seam([[2.02, .84], [1.98, .6]], 2); if (!left) seam([[-1.86, .3], [-1.84, .58]], 2);
        // Rubbing strip between the arches, bright line under the windows, handles in dark pockets.
        for (const [a, b] of [[1.15, .85], [.815, -.225], [-.26, -.93]]) { c.fillStyle = "#17181a"; c.fillRect(Math.min(X(a), X(b)), Y(.605), Math.abs(X(a) - X(b)), .058 * S); c.fillStyle = "rgba(190,195,200,.5)"; c.fillRect(Math.min(X(a), X(b)), Y(.6), Math.abs(X(a) - X(b)), 3); }
        for (const h of [-.1, -1.06]) { c.fillStyle = "rgba(10,10,10,.75)"; c.beginPath(); c.roundRect(X(h) - .085 * S, Y(.84), .17 * S, .062 * S, 6); c.fill(); }
        c.fillStyle = "#e8941f"; c.fillRect(X(1.22) - 13, Y(.79), 26, 12); c.fillStyle = "rgba(0,0,0,.35)"; c.fillRect(X(1.22) - 13, Y(.79) + 12, 26, 2);
        if (left) seam([[-1.4, .75], [-1.4, .89], [-1.56, .89], [-1.56, .75], [-1.4, .75]], 2);
        // 的士 TAXI on the rear door, and the pale sticker of an LPG taxi on the wing.
        c.fillStyle = "#f3f3ef"; c.textAlign = "center"; c.font = `600 46px ${CJK}`; c.fillText("的士", X(-.6), Y(.765)); c.font = "600 41px 'Arial Narrow',Arial,sans-serif"; c.fillText("TAXI", X(-.6), Y(.67));
        c.fillStyle = "#eef0e4"; c.beginPath(); c.roundRect(X(1.0) - 24, Y(.79), 48, 62, 5); c.fill(); c.fillStyle = "#86a9c9"; c.fillRect(X(1.0) - 18, Y(.79) + 6, 36, 9);
        c.fillStyle = "#d9c022"; for (let i = 0; i < 6; i++) { c.beginPath(); c.arc(X(1.0) + 7 * Math.cos(i * TAU / 6) + 6, Y(.79) + 38 + 7 * Math.sin(i * TAU / 6), 5.5, 0, 7); c.fill(); } c.fillStyle = "#fff"; c.beginPath(); c.arc(X(1.0) + 6, Y(.79) + 38, 4, 0, 7); c.fill();
        // Wheel arches: a rolled lip, then nothing.
        for (const a of [FRONT, REAR]) {
          c.strokeStyle = "rgba(0,0,0,.35)"; c.lineWidth = 10; c.beginPath(); c.arc(X(a), Y(WHEEL), (ARCH + .022) * S, 0, 7); c.stroke(); c.strokeStyle = "rgba(255,255,255,.18)"; c.lineWidth = 3; c.beginPath(); c.arc(X(a), Y(WHEEL), (ARCH + .038) * S, 0, 7); c.stroke();
          const hole = () => { c.beginPath(); c.arc(X(a), Y(WHEEL), ARCH * S, 0, 7); c.fill(); }; if (map) { c.fillStyle = "#0d0d0e"; hole(); } else cut(c, hole);
        }
        c.restore();
      }
      // Bonnet and boot lid, and the opening under the cabin.
      const X = x => (x + 2.38) * S, Z = z => SIDE * 2 + (z + .86) * S;
      c.strokeStyle = "rgba(10,6,6,.75)"; c.lineWidth = 3.5; for (const s of [-1, 1]) { c.beginPath(); c.moveTo(X(2.1), Z(s * .62)); c.lineTo(X(1.5), Z(s * .7)); c.lineTo(X(.92), Z(s * .73)); c.stroke(); c.beginPath(); c.moveTo(X(-1.75), Z(s * .66)); c.lineTo(X(-2.1), Z(s * .67)); c.stroke(); }
      c.fillStyle = "rgba(255,255,255,.05)"; for (const s of [-1, 1]) { poly(c, [[X(2.2), Z(s * .3)], [X(.95), Z(s * .42)], [X(.95), Z(s * .5)], [X(2.2), Z(s * .36)]]); c.fill(); }
      c.fillStyle = "#101113"; c.fillRect(X(.78), Z(-.66), .16 * S, 1.32 * S);
      const open = () => { c.beginPath(); c.roundRect(X(-1.62), Z(-.69), (1.62 + .78) * S, 1.38 * S, 40); c.fill(); }; if (map) { c.fillStyle = "#0d0e10"; open(); } else cut(c, open);
      // Nose and tail below the lamps: bumper in black, air intake, fog lamps, boot lid, stickers.
      const FY = y => SIDE * 2 + TOP + 460 - (y - Y0) * E, F = z => (.86 - z) * E, B = z => 1000 + (.86 + z) * E;
      c.fillStyle = "#19191b"; c.fillRect(0, FY(.585), 1000, .165 * E); c.fillRect(1000, FY(.585), 1048, .175 * E);
      c.fillStyle = "#0c0c0d"; for (const s of [-1, 1]) for (const y of [.375, .32]) { c.beginPath(); c.roundRect(Math.min(F(s * .16), F(s * .46)), FY(y), .3 * E, .035 * E, 5); c.fill(); }
      for (const s of [-1, 1]) { c.fillStyle = "#0c0c0d"; c.beginPath(); c.roundRect(F(s * .62) - 48, FY(.375), 96, 44, 6); c.fill(); c.fillStyle = "#cfd0c4"; c.beginPath(); c.roundRect(F(s * .62) - 40, FY(.367), 80, 34, 5); c.fill(); c.strokeStyle = "rgba(90,90,80,.6)"; c.lineWidth = 2; for (let i = 1; i < 8; i++) { c.beginPath(); c.moveTo(F(s * .62) - 40 + i * 10, FY(.367)); c.lineTo(F(s * .62) - 40 + i * 10, FY(.367) + 34); c.stroke(); } }
      c.strokeStyle = "rgba(10,6,6,.75)"; c.lineWidth = 4; c.beginPath(); c.moveTo(B(-.5), FY(.9)); c.lineTo(B(-.5), FY(.6)); c.lineTo(B(.5), FY(.6)); c.lineTo(B(.5), FY(.9)); c.stroke();
      c.fillStyle = "rgba(0,0,0,.35)"; c.fillRect(B(-.2), FY(.78), .4 * E, .175 * E);
      seatsPlate(c, B(-.36), FY(.625), .1 * E, seats); c.fillStyle = "#e9efef"; c.beginPath(); c.roundRect(B(.33), FY(.73), 44, 56, 5); c.fill(); c.fillStyle = "#5d8fc0"; c.fillRect(B(.33) + 7, FY(.73) + 8, 30, 9); c.fillStyle = "#d9c022"; c.beginPath(); c.arc(B(.33) + 24, FY(.73) + 36, 9, 0, 7); c.fill();
      if (map) {
        for (const s of [-1, 1]) { c.fillStyle = "#c9ccca"; c.fillRect(Math.min(F(s * .42), F(s * .84)), FY(.785), .42 * E, .185 * E); c.fillStyle = "#7d1417"; c.fillRect(Math.min(B(s * .54), B(s * .84)), FY(.88), .3 * E, .28 * E); c.fillStyle = "#d98a2a"; c.fillRect(Math.min(B(s * .54), B(s * .84)), FY(.88), .3 * E, .1 * E); }
        c.fillStyle = "#2b2d30"; c.fillRect(F(.41), FY(.785), .82 * E, .185 * E); c.fillStyle = "#f3f3ee"; c.fillRect(F(.14), FY(.47), .28 * E, .17 * E); c.fillStyle = "#e8c21c"; c.fillRect(B(-.14), FY(.77), .28 * E, .15 * E);
      }
    }, { repeat: false });
  }
  // Windows, in metres: front door, rear door with its quarter light; then the two screens.
  const LIGHTS = [[[.585, .985], [.07, 1.368], [-.195, 1.378], [-.205, .982]], [[-.285, .982], [-.275, 1.378], [-.84, 1.366], [-.955, 1.31], [-1.215, .995]]];
  function cabinSheet(livery, map) {
    const k = map ? .25 : 1, L = LIVERIES[livery];
    return painted(`taxi-cabin/${livery}/${map}`, CW * k, CH * k, c => {
      c.scale(k, k); c.fillStyle = L.roof; c.fillRect(0, 0, CW, CH);
      const X = x => (x + 1.9) * C, Y = y => 330 - (y - .9) * C;
      const pane = (pts, rim, band) => {
        c.lineJoin = "round"; if (band) { poly(c, pts); c.strokeStyle = band; c.lineWidth = rim * 2 + 7; c.stroke(); } poly(c, pts); c.strokeStyle = "#141516"; c.lineWidth = rim * 2; c.stroke();
        poly(c, pts); if (map) { c.fillStyle = "#1b2226"; c.fill(); } else cut(c, () => c.fill());
      };
      // Door frames, then the glass with its rubber; a bright strip along the waist.
      c.strokeStyle = "rgba(20,20,20,.7)"; c.lineWidth = 2.5; for (const q of [[[.7, .95], [.07, 1.412], [-.235, 1.42], [-.245, .95]], [[-.25, .95], [-.24, 1.42], [-.88, 1.405], [-1.0, 1.35], [-1.3, .95]]]) { poly(c, q.map(([x, y]) => [X(x), Y(y)])); c.stroke(); }
      LIGHTS.forEach(q => pane(q.map(([x, y]) => [X(x), Y(y)]), 6));
      c.fillStyle = "#141516"; c.fillRect(X(-.925), Y(1.37), .03 * C, .4 * C);
      c.fillStyle = "#c9cdd0"; c.fillRect(X(-1.24), Y(.972), 1.86 * C, 5);
      const F = z => (.8 - z) * C, B = z => 830 + (.8 + z) * C, H = y => 690 - (y - .9) * C, arc = (M, w0, y0, sag, w1, y1, rise) => [...Array.from({ length: 13 }, (_, i) => { const t = i / 6 - 1; return [M(t * w0), H(y0 + sag * (1 - t * t))]; }), ...Array.from({ length: 13 }, (_, i) => { const t = 1 - i / 6; return [M(t * w1), H(y1 + rise * (1 - t * t))]; })];
      pane(arc(F, .655, .985, .035, .485, 1.372, .035), 9); pane(arc(B, .6, 1.015, .02, .455, 1.355, .035), 9, "#b9bdbf");
      // Sun strip printed along the head of the windscreen.
    }, { repeat: false });
  }

  // ---- Skins. `rows` give the points of one half, sill first; from row `cap` on they run over the top.
  function shell(rows, cap, split, uv, W, H) {
    const n = rows[0].length, m = rows.length, N = [], d = new T.Vector3(), e = new T.Vector3();
    for (let j = 0; j < m; j++) { N.push([]); for (let i = 0; i < n; i++) {
      d.subVectors(rows[j][Math.min(n - 1, i + 1)], rows[j][Math.max(0, i - 1)]); e.subVectors(rows[Math.min(m - 1, j + 1)][i], rows[Math.max(0, j - 1)][i]);
      const v = d.clone().cross(e); if (v.lengthSq() < 1e-14) v.set(j >= cap ? 0 : Math.sign(rows[j][i].x), j >= cap ? 1 : 0, 0); if (i === 0 || i === n - 1 || j === m - 1 && cap < m) v.z = 0; v.normalize();
      const p = rows[j][i]; if (j >= cap ? v.y < 0 : v.x * (i < split[0] ? 1 : i > split[1] ? -1 : 0) + v.z * (i >= split[0] && i <= split[1] ? 1 : 0) < 0) v.negate(); N[j].push(v);
    } }
    const pos = [], nor = [], tex = [], ix = [];
    for (const s of [1, -1]) for (const [i0, i1, j0, j1, name] of [[0, split[0], 0, cap, "front"], [split[0], split[1], 0, cap, s > 0 ? "right" : "left"], [split[1], n - 1, 0, cap, "rear"], ...(cap < m - 1 ? [[0, n - 1, cap, m - 1, "top"]] : [])]) {
      const w = i1 - i0 + 1, at = pos.length / 3;
      for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) { const p = rows[j][i], q = N[j][i], [u, v] = uv[name]({ x: p.x, y: p.y, z: p.z * s }); pos.push(p.x, p.y, p.z * s); nor.push(q.x, q.y, q.z * s); tex.push(u / W, 1 - v / H); }
      for (let j = 0; j < j1 - j0; j++) for (let i = 0; i < w - 1; i++) { const a = at + j * w + i, b = a + 1, c = a + w, f = c + 1; ix.push(...(s > 0 ? [a, c, b, b, c, f] : [a, b, c, b, f, c])); }
    }
    const g = new T.BufferGeometry(); g.setAttribute("position", new T.Float32BufferAttribute(pos, 3)); g.setAttribute("normal", new T.Float32BufferAttribute(nor, 3)); g.setAttribute("uv", new T.Float32BufferAttribute(tex, 2)); g.setIndex(ix); return g;
  }
  const count = map => map ? [1, 1, 5] : [8, 7, 22];
  const middle = n => [n[0] + (n[1] >> 1), n[0] + n[1] + n[2] + ((n[1] + 1) >> 1)];
  const bodyRing = map => once("taxi-ring/" + map, () => ring(BODY, count(map)));
  const bodyShape = map => once("taxi-shape/" + map, () => {
    const q = bodyRing(map), // The rim meets the bonnet and the boot lid where they are crowned, not a step below them.
    rows = PROFILE.filter((_, i) => !map || [0, 2, 5, 9].includes(i)).map(([f]) => q.map(p => { const o = skin(p, mix(LOW, waist(p.x), f)); o.y += (deck(o.x, o.z) - waist(p.x)) * clamp((f - .93) / .07); return o; })), cap = rows.length - 1, edge = rows[cap];
    for (const t of map ? [.5, 0] : [.94, .8, .55, .28, 0]) rows.push(edge.map(p => V(p.x, deck(p.x, p.z * t), p.z * t)));
    return shell(rows, cap, middle(count(map)), uvBody, AW, AH);
  });
  function cabinRows(map, inset = 0) {
    const n = count(map), base = ring({ front: .93, rear: -1.8, half: .752 - inset, bow: .2, back: .13, r0: .07, r1: .1 }, n), top = ring({ front: .24, rear: -1.19, half: .572 - inset, bow: .12, back: .07, r0: .07, r1: .1 }, n);
    return (map ? [0, 1] : [0, .2, .4, .6, .8, .94, 1]).map(v => base.map((b, i) => { const a = top[i], y0 = deck(b.x, b.z) - .015, out = .022 * Math.sin(PI * v) - .02 * v ** 10; return V(mix(b.x, a.x, v) + b.nx * out, mix(y0, roof(a.x, a.z), v), mix(b.z, a.z, v) + b.nz * out); }));
  }
  const cabinShape = map => once("taxi-cabin-shape/" + map, () => {
    const rows = cabinRows(map), cap = rows.length - 1, edge = rows[cap];
    for (const t of map ? [.5, 0] : [.965, .88, .7, .45, .2, 0]) rows.push(edge.map(p => V(p.x, roof(p.x, p.z * t), p.z * t)));
    return shell(rows, cap, middle(count(map)), uvCabin, CW, CH);
  });

  // ---- Something to mirror: sky, blocks and road, as the street gives them.
  const street = () => once("taxi-env", () => {
    const t = painted("taxi-env", 512, 256, (c, W, H) => {
      const r = rng("taxi-env"), g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, "#8aa6bf"); g.addColorStop(.46, "#e9eff1"); g.addColorStop(.52, "#85847f"); g.addColorStop(1, "#444341"); c.fillStyle = g; c.fillRect(0, 0, W, H);
      for (let x = 0; x < W;) { const w = 16 + r() * 44, y = H * (.2 + r() * .24); c.fillStyle = `hsl(${30 + r() * 180},${5 + r() * 9}%,${40 + r() * 28}%)`; c.fillRect(x, y, w, H * .5 - y); x += w + r() * 14; }
    }); t.mapping = T.EquirectangularReflectionMapping; return t;
  });
  const std = (key, o) => once("taxi-mat/" + key, () => new T.MeshStandardMaterial({ envMap: street(), envMapIntensity: .5, ...o }));

  function plateText(r) { const L = "ABCDEFGHJKLMNPRSTUVWXYZ", a = () => L[Math.floor(r() * L.length)]; return a() + a() + " " + String(1000 + Math.floor(r() * 8999)); }
  return function taxi(options = {}, detail) {
    const map = detail === "map", seed = options.seed ?? 0, r = name => rng(`taxi/${seed}/${name}`), pick = (name, list) => list[Math.floor(r(name)() * list.length)];
    const livery = options.livery ?? pick("livery", ["red", "red", "red", "green"]); if (!LIVERIES[livery]) throw new Error(`HK_PROPS.taxi: no livery "${livery}". Known: ${Object.keys(LIVERIES).join(", ")}.`);
    const seats = options.seats ?? pick("seats", [4, 5, 5]), plate = options.plate ?? plateText(r("plate")), dirt = options.dirt ?? .1 + .4 * r("dirt")(), forHire = options.forHire ?? r("hire")() < .5, driver = options.driver ?? true, tone = new T.Color(.88 + .16 * r("tone")(), .9 + .14 * r("fade")(), .9 + .14 * r("fade")());
    const car = new T.Group(); car.name = "prop_taxi"; car.userData.prop = { kind: "taxi", seed, livery, seats, plate, dirt, forHire, driver };
    const add = (name, geometry, material, at) => { const m = new T.Mesh(geometry, material); m.name = name; m.castShadow = !map && !material.transparent; m.receiveShadow = !map; if (at) m.position.set(...at); car.add(m); return m; };
    const L = LIVERIES[livery];
    const body = new T.MeshPhysicalMaterial({ map: bodySheet(livery, seats, map), color: tone.clone(), roughness: .42, metalness: .05, clearcoat: map ? 0 : .9, clearcoatRoughness: .12, envMap: street(), envMapIntensity: .55, alphaTest: map ? 0 : .5 });
    const cabin = new T.MeshPhysicalMaterial({ map: cabinSheet(livery, map), color: tone.clone(), roughness: .4, metalness: L.metal, clearcoat: map ? 0 : .8, clearcoatRoughness: .14, envMap: street(), envMapIntensity: .55, alphaTest: map ? 0 : .5, side: map ? T.FrontSide : T.DoubleSide });
    add("prop_taxi_body", bodyShape(map), body); add("prop_taxi_cabin", cabinShape(map), cabin);
    const sign = map ? null : P.taxiParts; if (!map && !sign) throw new Error("HK_PROPS.taxi: the close tier (taxi-parts.js) is not loaded.");
    if (map) {
      const g = new T.InstancedMesh(once("taxi-disc", () => new T.CylinderGeometry(WHEEL, WHEEL, .2, 8).rotateX(PI / 2)), std("tyre-far", { color: 0x2a2a2b, roughness: .8 }), 4), M = new T.Matrix4();
      [[FRONT, 1], [FRONT, -1], [REAR, 1], [REAR, -1]].forEach(([x, s], i) => g.setMatrixAt(i, M.makeTranslation(x, WHEEL, s * .735))); g.name = "prop_taxi_wheels"; car.add(g);
      add("prop_taxi_sign", once("taxi-sign-far", () => new T.BoxGeometry(.12, .13, .42)), std("sign-far", { color: 0xf3efe9, roughness: .5 }), [-.12, 1.565, 0]);
    } else sign({ T, P, car, add, std, once, painted, V, PI, TAU, mix, clamp, rng: r, skin, ring: bodyRing(false), cabinRows, shell, waist, deck, roof, seatsPlate, CJK, livery, seats, plate, dirt, forHire, driver, HW, HL, FRONT, REAR, WHEEL, ARCH, LOW, materials: [body, cabin] });
    car.add(contact(5.1, 2.1, map ? .4 : .62, false));
    return car;
  };
})();
