// Letters cut out of sheet, near. The typeface is drawn once in a canvas, its outline followed between the pixels and given a
// depth, so that the edges stay sharp however near one stands. lettering.js lays the text out; see docs/props.md.
// Whatever the lines, they take at most four draws: paint, bare steel, lit faces, and the shade or glow on the surface behind.
(() => {
  const { pile, rgb, scale3, inked } = window.HK_PROPS.lib, kits = new WeakMap(), PI = Math.PI;
  const PAINT = `{float n=hsValue(hkPos.xy*3.1+hkPos.z*2.3);outgoingLight*=.95+.09*n;outgoingLight*=1.-.10*smoothstep(.55,.95,hsValue(vec2((hkPos.x+hkPos.z)*14.,hkPos.y*1.7)));}`;

  function kit(hk) {
    if (kits.has(hk)) return kits.get(hk);
    const T = window.THREE; if (!window.HK_PROPS.street) throw new Error('HK_PROPS.lettering takes its metal from HK_PROPS.street: list "street" beside "lettering" under "props".');
    const s = window.HK_PROPS.street({ hk }), steel = new T.MeshStandardMaterial({ color: 0xffffff, vertexColors: true, metalness: .7, roughness: .35 }), paint = new T.MeshStandardMaterial({ color: 0xffffff, vertexColors: true, roughness: .45 });
    s.steel(steel, { tint: [1, 1, 1], blur: .14, wave: .015, grain: .25, key: "lettering-", body: "mir=mir*vColor+.02*mir;" }); hk.shader(paint, "hk-lettering-paint-v1", PAINT, s.uniforms(), s.STREET);
    const made = { paint: inked(paint), steel, lit: new T.MeshBasicMaterial({ color: 0xffffff, vertexColors: true }) }; steel.userData.mergeable = made.lit.userData.mergeable = false; kits.set(hk, made); return made;
  }

  // The outlines of what is more than half covered, between the pixels: closed loops with the ink on their left as one looks at
  // them, so that holes run the other way round. a: cover 0 to 255, row by row from the top.
  const CASES = [[], ["LT"], ["TR"], ["LR"], ["RB"], null, ["TB"], ["LB"], ["BL"], ["BT"], null, ["BR"], ["RL"], ["RT"], ["TL"], []];
  function trace(a, w, h) {
    const next = new Map(), at = (x, y) => a[y * w + x], cut = 127.5;
    for (let y = 0; y + 1 < h; y++) for (let x = 0; x + 1 < w; x++) { const v = [at(x, y), at(x + 1, y), at(x + 1, y + 1), at(x, y + 1)], bits = (v[0] > cut) + 2 * (v[1] > cut) + 4 * (v[2] > cut) + 8 * (v[3] > cut); if (!bits || bits === 15) continue;
      const E = { T: 2 * (y * w + x), B: 2 * ((y + 1) * w + x), L: 2 * (y * w + x) + 1, R: 2 * (y * w + x + 1) + 1 }, full = (v[0] + v[1] + v[2] + v[3]) / 4 > cut; for (const [p, q] of CASES[bits] ?? (bits === 5 ? full ? ["RT", "LB"] : ["LT", "RB"] : full ? ["TL", "BR"] : ["TR", "BL"])) next.set(E[p], E[q]); }
    const spot = key => { const i = key >> 1, x = i % w, y = (i - x) / w, p = at(x, y), q = key & 1 ? at(x, y + 1) : at(x + 1, y), t = (cut - p) / (q - p); return key & 1 ? [x, y + t] : [x + t, y]; }, loops = [];
    for (const first of [...next.keys()]) { if (!next.has(first)) continue; const loop = []; let k = first; while (next.has(k)) { loop.push(spot(k)); const n = next.get(k); next.delete(k); k = n; } if (loop.length > 5) loops.push(loop); }
    return loops;
  }
  // Fewer points where the outline runs straight: none is left out that lies more than `slack` pixels from the line.
  function thin(loop, slack) {
    const n = loop.length, keep = new Uint8Array(n), far = (i, j) => { const a = loop[i % n], b = loop[j % n], l = Math.hypot(b[0] - a[0], b[1] - a[1]); let best = 0, k = -1; for (let m = i + 1; m < j; m++) { const p = loop[m % n], d = l < 1e-6 ? Math.hypot(p[0] - a[0], p[1] - a[1]) : Math.abs((b[0] - a[0]) * (p[1] - a[1]) - (b[1] - a[1]) * (p[0] - a[0])) / l; if (d > best) { best = d; k = m; } } return [best, k]; };
    const [, o] = far(0, n), work = [[0, o], [o, n]]; keep[0] = keep[o] = 1; while (work.length) { const [i, j] = work.pop(), [d, k] = far(i, j); if (d > slack) { keep[k % n] = 1; work.push([i, k], [k, j]); } } return loop.filter((_, i) => keep[i]);
  }
  const area = l => l.reduce((s, p, i) => { const q = l[(i + 1) % l.length]; return s + p[0] * q[1] - q[0] * p[1]; }, 0) / 2;
  const within = (p, l) => { let c = false; for (let i = 0, j = l.length - 1; i < l.length; j = i++) if ((l[i][1] > p[1]) !== (l[j][1] > p[1]) && p[0] < (l[j][0] - l[i][0]) * (p[1] - l[i][1]) / (l[j][1] - l[i][1]) + l[i][0]) c = !c; return c; };

  // The cover of the ink. Without a browser: a frame for each sign, so that whatever is built round it can still be tested.
  function cover(p, high) {
    const L = window.HK_PROPS.lettering; if (L.draws()) { const { x, W, H, m } = L.ink(p, high), w = W + 2 * m, h = H + 2 * m, d = x.getImageData(0, 0, w, h).data, a = new Uint8Array(w * h); for (let i = 0; i < a.length; i++) a[i] = d[i * 4 + 3]; return { a, w, h, W, H, m }; }
    const n = [...p.text].length, H = 48, W = Math.max(8 * n, Math.round(H * p.width / p.height)), m = 2, w = W + 4, h = H + 4, a = new Uint8Array(w * h), [cw, ch] = p.vertical ? [W, H / n] : [W / n, H];
    [...p.text].forEach((s, i) => { if (!s.trim()) return; const [x0, y0] = p.vertical ? [0, ch * i] : [cw * i, 0], t = Math.min(cw, ch) * .22; for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const u = x - m - x0, v = y - m - y0; if (u >= 0 && v >= 0 && u < cw - 2 && v < ch - (p.vertical ? 2 : 0) && !(u > t && v > t && u < cw - 2 - t && v < ch - 2 - t)) a[y * w + x] = 255; } }); return { a, w, h, W, H, m };
  }

  function build(p, B) {
    const T = window.THREE, L = cover(p, Math.min(200, Math.max(90, Math.round(p.height * 260)))), k = p.height / L.H, kx = p.width / L.W, out = q => [(q[0] - L.m + .5) * kx - p.width / 2, p.height / 2 - (q[1] - L.m + .5) * k];
    const loops = trace(L.a, L.w, L.h).map(l => thin(l, .28)).filter(l => l.length > 2).map(l => l.map(out)), outer = loops.filter(l => area(l) > 0).map(l => ({ l, holes: [], size: area(l) })).filter(o => o.size > p.height * p.height * 2e-5).sort((a, b) => a.size - b.size);
    for (const h of loops) if (area(h) < 0) outer.find(o => within(h[0], o.l))?.holes.push(h);
    const M = p.finish === "steel" ? B.steel : B.paint, c = rgb(p.colour), side = rgb(p.sideColour), lit = p.light === "face" || p.light === "both", F = lit ? B.lit : M, z0 = p.depth ? p.off : 0, z1 = p.depth ? p.off + p.depth : .004, glow = lit ? scale3(c, 1.12) : c;
    const draw = (place, base) => { B.paint.place(...place); B.steel.place(...place); B.lit.place(...place); const at = (q, z) => [q[0], q[1], base + z];
      for (const o of outer) { const V = q => new T.Vector2(q[0], q[1]), all = [o.l, ...o.holes].flat(); let best = null, wide = 0;
        for (const t of T.ShapeUtils.triangulateShape(o.l.map(V), o.holes.map(h => h.map(V)))) { const q = t.map(i => all[i]); F.face(q.map(v => at(v, z1)), [0, 0, 1], glow, q.map(v => [v[0], v[1]]), [0, 0, 0, 0]);
          const s = Math.abs(area(q)) / Math.max(...q.map((v, i) => Math.hypot(v[0] - q[(i + 1) % 3][0], v[1] - q[(i + 1) % 3][1]))); if (s > wide) { wide = s; best = q; } }
        if (p.depth) for (const l of [o.l, ...o.holes]) { const n = l.length, N = l.map((a, i) => { const b = l[(i + 1) % n], d = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [(b[1] - a[1]) / d, -(b[0] - a[0]) / d, 0]; }), soft = (i, j) => { const a = N[i], b = N[j]; if (a[0] * b[0] + a[1] * b[1] < .82) return a; const v = [a[0] + b[0], a[1] + b[1], 0], d = Math.hypot(v[0], v[1]); return [v[0] / d, v[1] / d, 0]; };
          l.forEach((a, i) => { const j = (i + 1) % n, b = l[j], u = soft(i, (i + n - 1) % n), v = soft(i, j); M.face([at(a, z0), at(b, z0), at(b, z1), at(a, z1)], [u, v, v, u], side, [[0, 0], [1, 0], [1, 1], [0, 1]], [0, 0, 0, 0]); }); }
        // What holds a letter off the wall: a pin behind the broadest part of each piece.
        if (z0 > .001 && best) { const mid = [0, 1].map(i => (best[0][i] + best[1][i] + best[2][i]) / 3), r = Math.min(.012, Math.max(.0015, wide * .5)); for (let i = 0; i < 6; i++) { const e = i / 6 * 2 * PI, f = (i + 1) / 6 * 2 * PI, v = (t, z) => [mid[0] + r * Math.cos(t), mid[1] + r * Math.sin(t), base + z], n = t => [Math.cos(t), Math.sin(t), 0]; M.face([v(e, 0), v(f, 0), v(f, z1 - .003), v(e, z1 - .003)], [n(e), n(f), n(f), n(e)], scale3(side, .6)); } } } };
    if (p.board) { const { width: w, height: h, depth: d, colour, lit: on, both } = p.board, C = rgb(colour), front = (z, n) => (on ? B.lit : B.paint).face([[-w / 2, -h / 2, z], [w / 2, -h / 2, z], [w / 2, h / 2, z], [-w / 2, h / 2, z]], n, C); for (const b of [B.paint, B.lit]) b.place(p.at, p.turn); front(d, [0, 0, 1]); if (both) front(0, [0, 0, -1]);
      const S = on ? scale3(C, .55) : C; for (const s of [-1, 1]) { B.paint.face([[s * w / 2, -h / 2, 0], [s * w / 2, -h / 2, d], [s * w / 2, h / 2, d], [s * w / 2, h / 2, 0]], [s, 0, 0], S); B.paint.face([[-w / 2, s * h / 2, 0], [w / 2, s * h / 2, 0], [w / 2, s * h / 2, d], [-w / 2, s * h / 2, d]], [0, s, 0], S); } }
    draw([p.at, p.turn], p.base); if (p.board?.both) { const s = Math.sin(p.turn), e = Math.cos(p.turn), d = p.board.depth; draw([[p.at[0] + s * d, p.at[1], p.at[2] + e * d], p.turn + PI], d); }
  }

  // On the surface behind: the letters' light, or the shade they throw on it, soft and read from one picture for all lines.
  function behind(plans) {
    const list = plans.filter(p => p.depth && (p.light === "halo" || p.light === "both" || p.depth + p.off >= .015)); if (!list.length) return null;
    const T = window.THREE, L = window.HK_PROPS.lettering, b = pile(), WIDE = 1024; let X = 0, y = 0, row = 0; const cells = list.map(p => { const high = Math.min(90, (WIDE - 90) * p.height / p.width), pad = 26, W = Math.ceil(high * p.width / p.height) + 2 * pad, H = Math.ceil(high) + 2 * pad; if (X + W > WIDE) { y += row; X = row = 0; } const cell = { p, high, pad, W, H, x: X, y }; X += W; row = Math.max(row, H); return cell; });
    const high = 2 ** Math.ceil(Math.log2(Math.max(4, y + row))), [c, x] = L.canvas(WIDE, high);
    for (const { p, high: h, pad, W, H, x: u, y: v } of cells) { const lit = p.light === "halo" || p.light === "both", m = p.height / h, blur = Math.min(pad * .8, Math.max(2, (lit ? .05 + 1.6 * p.off : .010 + .30 * (p.depth + p.off)) / m)), drop = lit ? 0 : Math.min(pad * .3, .35 * (p.depth + p.off) / m), inkW = h * p.width / p.height;
      x.save(); x.beginPath(); x.rect(u, v, W, H); x.clip(); x.filter = `blur(${(blur / 2).toFixed(1)}px)`; const tone = lit ? p.lightColour : "#0b0a09"; for (let i = 0; i < (lit ? 2 : 1); i++) L.ink(p, h, 0, tone, [c, x, [u + (W - inkW) / 2, v + (H - h) / 2 + drop]]); x.restore();
      b.place(p.at, p.turn); const w = W * m / 2, t = H * m / 2, z = p.base + .003, [bw, bh] = p.board ? [Math.min(w, p.board.width / 2), Math.min(t, p.board.height / 2)] : [w, t], uv = (a, d) => [(u + W / 2 + a / m) / WIDE, 1 - (v + H / 2 - d / m) / high];
      b.face([[-bw, -bh, z], [bw, -bh, z], [bw, bh, z], [-bw, bh, z]], [0, 0, 1], lit ? [1, 1, 1] : [.6, .6, .6], [uv(-bw, -bh), uv(bw, -bh), uv(bw, bh), uv(-bw, bh)]); }
    const map = new T.CanvasTexture(c); map.colorSpace = T.SRGBColorSpace; const m = new T.Mesh(b.geometry(), new T.MeshBasicMaterial({ map, vertexColors: true, transparent: true, opacity: .62, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 })); m.material.userData.mergeable = false; m.name = "lettering_shade"; m.renderOrder = 1; return m;
  }

  window.HK_PROPS.lettering.trace = trace;
  window.HK_PROPS.lettering.near = (plans, hk) => {
    const T = window.THREE, M = kit(hk), B = { paint: pile(), steel: pile(), lit: pile() }; for (const p of plans) build(p, B);
    const out = Object.entries(B).filter(([, b]) => b.size).map(([k, b]) => { const m = new T.Mesh(b.geometry(), M[k]); m.name = "lettering_" + k; m.castShadow = true; m.receiveShadow = k !== "lit"; return m; }), shade = behind(plans); if (shade) out.push(shade); return out;
  };
})();
