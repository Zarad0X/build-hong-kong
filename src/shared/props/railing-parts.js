// Railings and balustrades, near. railing.js says what a run is given and where its posts stand; see docs/props.md.
// Whatever the runs, they take at most four draws: painted metal, bare steel, wire mesh and glass.
(() => {
  const { piles, rgb, scale3, rng, inked, sheet } = window.HK_PROPS.lib, PI = Math.PI, kits = new WeakMap();
  // Ink of the metal: height above the floor at the face's foot, its height, 0, seed. Dust and wear gather low down.
  const PAINT = `{float px=length(fwidth(hkPos)),low=1.-smoothstep(.0,.16,vInk.x+vUv.y*vInk.y);
    outgoingLight*=.95+.07*hsValue(hkPos.xz*2.1+hkPos.y*1.3);outgoingLight=mix(outgoingLight,outgoingLight*.62+vec3(.05,.047,.04)*.35,low*(.35+.5*hsValue(hkPos.xz*9.+hkPos.y*7.)));
    outgoingLight*=1.-.12*(1.-smoothstep(.01,.05,px))*step(.80,hsValue(hkPos.xz*37.+hkPos.y*29.));}`;
  // Wire: thin lines in squares set on edge or upright; from afar the share of the area they cover.
  const MESH = `{vec2 m=vUv*vInk.zw/vInk.x,w=fwidth(m);float t=.10,px=max(w.x,w.y);vec2 e=abs(fract(m)-.5),l=1.-smoothstep(vec2(t*.5)-w*.5,vec2(t*.5)+w*.5,.5-e);float a=mix(max(l.x,l.y),2.*t,smoothstep(.35,.9,px));if(a<.02)discard;diffuseColor.a=a;outgoingLight*=.9;}`;

  function kit(hk) {
    if (kits.has(hk)) return kits.get(hk);
    const T = window.THREE; if (!window.HK_PROPS.street) throw new Error('HK_PROPS.railing takes its metal and its reflections from HK_PROPS.street: list "street" beside "railing" under "props".');
    const s = window.HK_PROPS.street({ hk }), shade = (m, key, body) => { hk.shader(m, key, body, s.uniforms(), s.STREET); return inked(m); }, steel = new T.MeshStandardMaterial({ color: 0xffffff, vertexColors: true, metalness: .7, roughness: .35 });
    s.steel(steel, { tint: [1, 1, 1], blur: .12, wave: .015, grain: .25, key: "railing-", body: "mir=mir*vColor+.02*mir;" }); steel.userData.mergeable = false;
    const made = { paint: shade(new T.MeshStandardMaterial({ color: 0xffffff, vertexColors: true, roughness: .48, metalness: .15 }), "hk-railing-paint-v1", PAINT), steel,
      mesh: shade(new T.MeshStandardMaterial({ color: 0xffffff, vertexColors: true, roughness: .5, metalness: .3, transparent: true, side: T.DoubleSide, depthWrite: false }), "hk-railing-mesh-v1", MESH), glass: sheet(hk) };
    kits.set(hk, made); return made;
  }

  const add = (a, b, k = 1) => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k], dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], unit = v => { const l = Math.hypot(...v) || 1; return v.map(x => x / l); }, cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  const UV = [[0, 0], [1, 0], [1, 1], [0, 1]], SQUARE = (w, h) => [[-w, -h], [w, -h], [w, h], [-w, h]], ROUND = (r, n) => Array.from({ length: n }, (_, i) => [r * Math.cos((i + .5) / n * 2 * PI), r * Math.sin((i + .5) / n * 2 * PI)]);

  function build(p, B, seed) {
    const r = rng(`${seed}:${p.path}`), M = B.of(p.finish), topM = B.of(p.topFinish ?? p.finish), c = rgb(p.colour), tc = rgb(p.topColour ?? p.colour), low = Math.min(...p.path.map(q => q[1]));
    // A bar of one section along points, mitred where it bends and closed at its ends.
    const sweep = (points, section, colour, { smooth = false, loop = false, caps = true, M: on_ = M } = {}) => {
      const P = points, n = P.length, dirs = P.map((q, i) => unit(add(P[(i + 1) % n], q, -1))), up = d => { const side = Math.abs(d[1]) > .999 ? [1, 0, 0] : unit(cross(d, [0, 1, 0])); return [side, cross(side, d)]; };
      const ring = i => { const before = i > 0 ? dirs[i - 1] : loop ? dirs[n - 1] : dirs[0], after = i < n - 1 || loop ? dirs[i] : dirs[n - 2], N = unit(add(before, after)), [s, u] = up(before), [s2, u2] = up(after);
        return [[before, s, u], [after, s2, u2]].map(([d, a, b]) => section.map(([x, y]) => { const o = add(a.map(v => v * x), b, y); return add(add(P[i], o), d, -dot(o, N) / dot(d, N)); })); };
      const rings = P.map((_, i) => ring(i)), m = section.length, last = loop ? n : n - 1;
      for (let i = 0; i < last; i++) { const A = rings[i][1], C = rings[(i + 1) % n][0], [s, u] = up(dirs[i]), N = section.map(([x, y], k) => { const v = smooth ? [x, y] : [(x + section[(k + 1) % m][0]) / 2, (y + section[(k + 1) % m][1]) / 2]; return unit(add(s.map(q => q * v[0]), u, v[1])); });
        for (let k = 0; k < m; k++) { const l = (k + 1) % m; on_.face([A[k], C[k], C[l], A[l]], smooth ? [N[k], N[k], N[l], N[l]] : N[k], colour, [[0, 1], [0, 1], [0, 1], [0, 1]], [1, 0, 0, 0]); } }
      if (!loop && caps) for (const [R, d] of [[rings[0][1], dirs[0].map(v => -v)], [rings[n - 1][0], dirs[n - 2]]]) for (let k = 1; k < m - 1; k += 2) on_.face(k + 2 < m ? [R[0], R[k], R[k + 1], R[k + 2]] : [R[0], R[k], R[k + 1]], d, colour, UV, [1, 0, 0, 0]);
    };
    // An upright of one section from y0 to y1, `t` the leg's direction.
    const upright = (x, z, y0, y1, w, d, leg, colour, { round = 0, foot = 0, cap = true, top = 0 } = {}) => { const T_ = leg.dir, S = leg.side, at = (a, b, y) => [x + T_[0] * a + S[0] * b, y, z + T_[2] * a + S[2] * b], sec = round ? ROUND(w, round) : SQUARE(w, d), m = sec.length;
      const y = a => y1 + top * a; for (let k = 0; k < m; k++) { const [a, b] = sec[k], [e, f] = sec[(k + 1) % m], n = v => unit(add(T_.map(q => q * v[0]), S, v[1])), N = round ? [n([a, b]), n([e, f]), n([e, f]), n([a, b])] : n([(a + e) / 2, (b + f) / 2]); M.face([at(a, b, y0), at(e, f, y0), at(e, f, y(e)), at(a, b, y(a))], N, colour, UV, [foot, y1 - y0, 0, 0]); }
      if (cap) for (let k = 1; k < m - 1; k += 2) M.face((k + 2 < m ? [0, k, k + 1, k + 2] : [0, k, k + 1]).map(i => at(sec[i][0], sec[i][1], y(sec[i][0]))), [0, 1, 0], colour); };
    const lift = h => p.path.slice(0, p.closed ? -1 : undefined).map(q => add(q, [0, h, 0])), topMid = p.height - p.topH / 2;

    // ---- the top rail, and ends that turn down to the floor
    if (p.topH) { const line = lift(topMid), R = Math.max(.07, p.top * 1.6), down = (first) => { const g = first ? p.legs[0] : p.legs[p.legs.length - 1], s = first ? -1 : 1, d = [g.dir[0] * s, g.slope * s, g.dir[2] * s], e = first ? line[0] : line[line.length - 1], q = p.where(first ? 0 : p.total), a = [];
        for (let i = 0; i <= 4; i++) { const t = i / 4 * PI / 2, back = R * (1 - Math.sin(t)); a.push([e[0] - d[0] * back, e[1] - d[1] * back - R * (1 - Math.cos(t)), e[2] - d[2] * back]); } a.push([e[0], q.floor, e[2]]); return a; };
      let run = line; if (p.ends[0] === "down") run = [...down(true).reverse(), ...run.slice(1)]; if (p.ends[1] === "down") run = [...run.slice(0, -1), ...down(false)];
      sweep(run, p.topShape === "round" ? ROUND(p.top / 2, 10) : SQUARE(p.top / 2, p.topH / 2), tc, { smooth: p.topShape === "round", loop: p.closed, M: topM }); }
    // ---- posts: from the floor or the tread into the top rail
    const [hw, hd] = p.postShape === "flat" ? [.006, p.post / 2] : [p.post / 2, p.post / 2], reach = p.topH ? topMid : p.height;
    for (const q of p.stands) { const [x, , z] = q.at; upright(x, z, q.floor, q.at[1] + reach, hw, hd, q.leg, c, { round: p.postShape === "round" ? 10 : 0, cap: !p.topH, top: q.corner ? 0 : q.leg.slope });
      const f = Math.max(.045, p.post * .5 + .03), y = q.floor + .010, F = q.leg; if (p.fixings.includes("plates")) { const at = (a, b, h) => [x + F.dir[0] * a + F.side[0] * b, h, z + F.dir[2] * a + F.side[2] * b], [fa, fb] = [F.n ? Math.min(f, F.l / F.n / 2 - .01) : f, f], in_ = q.t < fa || q.t > p.total - fa ? 1 : 0, a0 = in_ && q.t < p.total / 2 ? .004 - hw : -fa, a1 = in_ && q.t > p.total / 2 ? hw - .004 : fa;
        M.face([at(a0, -fb, y), at(a1, -fb, y), at(a1, fb, y), at(a0, fb, y)], [0, 1, 0], scale3(c, .85), UV, [0, .02, 0, 0]); for (const [u, v, n] of [[[a0, -fb], [a1, -fb], F.side.map(k => -k)], [[a0, fb], [a1, fb], F.side], [[a0, -fb], [a0, fb], F.dir.map(k => -k)], [[a1, -fb], [a1, fb], F.dir]]) M.face([at(...u, q.floor), at(...v, q.floor), at(...v, y), at(...u, y)], n, scale3(c, .85), UV, [0, .01, 0, 0]); } }

    // ---- pieces between posts, leg by leg
    const cuts = [], marks = [...p.stands.map(q => ({ t: q.t, pad: hw })), ...p.legs.map(g => ({ t: g.s, pad: 0 })), { t: p.total, pad: 0 }].sort((a, b) => a.t - b.t || b.pad - a.pad).filter((q, i, l) => !i || q.t - l[i - 1].t > 1e-4 || (l[i - 1].pad = Math.max(l[i - 1].pad, q.pad), false));
    if (p.closed && p.stands.length) { const e = marks[marks.length - 1]; e.pad = marks[0].pad; }
    const near = marks.filter((q, i) => q.pad || !marks.some(o => o.pad && Math.abs(o.t - q.t) < o.pad + .012));
    for (let i = 0; i + 1 < near.length; i++) { const a = near[i], b = near[i + 1], mid = (a.t + b.t) / 2, g = p.legs.find(k => mid < k.s + k.l) ?? p.legs[p.legs.length - 1]; if (b.t - b.pad - a.t - a.pad > .02) cuts.push({ g, t0: a.t, t1: b.t, p0: a.pad, p1: b.pad }); }
    const on = (g, t, h, o = 0) => { const u = t - g.s; return [g.a[0] + g.dir[0] * u + g.side[0] * o, g.a[1] + g.slope * u + h, g.a[2] + g.dir[2] * u + g.side[2] * o]; };
    // The rails end inside the end posts, not flush with them.
    const inside = line => { if (p.closed || !p.posts) return line; const pull = (q, g, s) => add(q, [g.dir[0], g.slope, g.dir[2]], s * p.inset); return line.map((q, i) => i === 0 && p.ends[0] !== "wall" ? pull(q, p.legs[0], p.ends[0] === "post" ? 1 : 0) : i === line.length - 1 && p.ends[1] !== "wall" ? pull(q, p.legs[p.legs.length - 1], p.ends[1] === "post" ? -1 : 0) : q); };
    for (const h of p.rails) sweep(inside(lift(h)), p.topShape === "round" && p.infill !== "bars" ? ROUND(p.rail / 2, 8) : SQUARE(p.rail / 2 * (p.infill === "bars" ? .8 : 1), p.rail / 2), c, { smooth: p.topShape === "round" && p.infill !== "bars", loop: p.closed });
    const slab = (b, g, t0, t1, h0, h1, d, colour, ink, edges, ec = colour) => { const q = o => [on(g, t0, h0, o), on(g, t1, h0, o), on(g, t1, h1, o), on(g, t0, h1, o)], F = q(d / 2), K = q(-d / 2), back = g.side.map(v => -v); b.face(F, g.side, colour, UV, ink); if (d) b.face(K, back, colour, UV, ink);
      if (edges) { edges.face([F[3], F[2], K[2], K[3]], [-g.slope, 1, 0].map((v, i) => i === 1 ? 1 : 0), ec, UV, [1, 0, 0, 0]); edges.face([F[0], K[0], K[3], F[3]], g.dir.map(v => -v), ec, UV, [1, 0, 0, 0]); edges.face([F[1], K[1], K[2], F[2]], g.dir, ec, UV, [1, 0, 0, 0]); edges.face([F[0], F[1], K[1], K[0]], [0, -1, 0], ec, UV, [1, 0, 0, 0]); } };
    const roof = p.topH ? topMid : p.height, floorGap = p.posts ? p.gap : 0;
    for (const { g, t0, t1, p0, p1 } of cuts) { const a = t0 + p0, b = t1 - p1, l = b - a;
      if (p.infill === "bars") { const lowest = Math.min(...p.rails), n = Math.max(1, Math.round((t1 - t0) / p.bars)); for (let i = p0 ? 1 : 0; i < n; i++) { const t = t0 + (t1 - t0) * i / n; if (t - p.bar < a && p0 || t < p.bar && !p.closed) continue; const q = on(g, t, 0); upright(q[0], q[2], q[1] + lowest, q[1] + roof, p.bar / 2, p.bar / 2, g, c, { foot: lowest, cap: false, top: g.slope }); } }
      else if (p.infill === "mesh") { const d = p.post * .35, y0 = p.gap, y1 = p.topH ? p.under - .03 : p.height; for (const [x0, x1, h0, h1] of [[a + .008, b - .008, y0, y0 + .022], [a + .008, b - .008, y1 - .022, y1], [a + .008, a + .030, y0 + .022, y1 - .022], [b - .030, b - .008, y0 + .022, y1 - .022]]) slab(M, g, x0, x1, h0, h1, d, c, [h0, h1 - h0, 0, 0], M);
        if (p.fixings.includes("clamps")) for (const t of [a, b - .012]) if (t === a ? p0 : p1) for (const h of [y0 + .1, y1 - .14]) slab(M, g, t, t + .012, h, h + .04, d * .6, c, [h, .04, 0, 0], null); slab(B.of("mesh"), g, a + .030, b - .030, y0 + .022, y1 - .022, 0, c, [p.cells, 0, l - .06, y1 - y0 - .044], null); }
      else if (p.infill === "glass" || p.infill === "solid") { const glass = p.infill === "glass", clamps = p.fixings.includes("clamps"), held = clamps ? .012 : p.posts ? -.004 : 0, n = p.posts ? 1 : Math.max(1, Math.round(l / p.pane)), w = l / n, tight = p.posts ? 0 : .006, d = glass ? .012 : Math.min(.03, p.post * .6 || .03), y0 = p.posts ? floorGap : p.fixings.includes("channel") ? .05 : -.01, y1 = p.topH ? roof : p.height, k = rgb(p.panel ?? (glass ? "#6f8f86" : p.colour));
        for (let i = 0; i < n; i++) { const s = a + w * i + Math.max(p0 ? held : 0, tight), e = a + w * (i + 1) - Math.max(p1 ? held : 0, tight); if (glass) slab(B.of("glass"), g, s, e, y0, y1, d, [1, 1, 1], [r() * 9, r() * 9, e - s, y1 - y0], B.of("paint"), rgb("#4f7a6c")); else slab(M, g, s, e, y0, y1, d, k, [y0, y1 - y0, 0, 0], M);
          if (clamps) for (const [t, u] of [[s - held, 1], [e + held, -1]]) if (u > 0 ? p0 : p1) for (const h of [y0 + (y1 - y0) * .16, y0 + (y1 - y0) * .80]) { const x0 = u > 0 ? t : t - .034, x1 = x0 + .034; slab(M, g, x0, x1, h, h + .042, d + .010, c, [h, .042, 0, 0], M); } }
        if (p.fixings.includes("channel")) slab(M, g, t0, t1, 0, .09, .07, c, [0, .09, 0, 0], M); } }

    // ---- a lower rail for the hand, on brackets from the posts or the panels
    if (p.handrail !== null) { const o = (p.posts ? hd : .02) + .065, R = .019, s = p.handrailSide, h = p.handrail - R, line = p.path.slice(0, p.closed ? -1 : undefined).map((q, i) => { const g0 = p.legs[i - 1] ?? (p.closed ? p.legs[p.legs.length - 1] : p.legs[0]), g1 = p.legs[i] ?? g0, m = unit(add(g0.side, g1.side)), k = o * s / Math.max(.3, dot(m, g1.side)); return [q[0] + m[0] * k, q[1] + h, q[2] + m[2] * k]; });
      sweep(line, ROUND(R, 10), tc, { smooth: true, loop: p.closed, M: topM }); const holds = p.stands.length ? p.stands : Array.from({ length: Math.max(2, Math.round(p.total / 1.2)) }, (_, i, l = Math.max(2, Math.round(p.total / 1.2))) => p.where(p.total * (i + .5) / l));
      for (const q of holds) if (!q.corner) { const F = q.leg, a = on(F, q.t, h - .055, 0), b = on(F, q.t, h - .055, s * o), e = on(F, q.t, h - R * .5, s * o); sweep([a, b, e], ROUND(.006, 6), c, { smooth: true }); } }
  }

  window.HK_PROPS.railing.near = (plans, hk, seed) => {
    const B = piles(kit(hk)); for (const p of plans) build(p, B, seed);
    return B.meshes("railing").map(m => { if (m.name === "railing_glass") m.castShadow = false; if (["railing_glass", "railing_mesh"].includes(m.name)) m.renderOrder = 2; return m; });
  };
})();
