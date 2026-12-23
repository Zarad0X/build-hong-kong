// The Henderson's own lettering, traced from the granite planter at Murray Road (2025-05-14) and the
// garden wall (2025-08-27): strokes of one width, some of them cut free of their stems, on standoffs
// with a warm light behind. shared.lettering(height, { color, glow, depth }) gives a Group facing +Z,
// centred on x, with its baseline at y = 0 and capitals `height` metres tall.
window.buildTheHendersonLettering = function({ T, hk }) {
  const W = 0.108, X = 0.71, R = 0.2, h = W / 2; // stroke, x-height and corner radius, in cap heights
  const arc = (cx, cy, a0, a1, r = R, n = 5) => Array.from({ length: n + 1 }, (_, i) => {
    const a = (a0 + (a1 - a0) * i / n) * Math.PI / 180;
    return [cx + r * Math.cos(a), cy + r * Math.sin(a)];
  });
  // Centre lines. Each stroke: points, then the slant of its first and last cut (sideways shift per half width).
  const l = h, top = X - h, mid = 0.37;
  const e = w => [[[[w - 0.02, h], ...arc(l + R, h + R, 270, 180), ...arc(l + R, top - R, 180, 90), ...arc(w - h - R, top - R, 90, 0), [w - h, mid - h]]], [[[l, mid], [w - h, mid]]]];
  const n = w => [[[[l, 0], [l, top], ...arc(w - h - R, top - R, 90, 0), [w - h, 0]]]];
  const glyphs = {
    T: w => [[[[0, 1 - h], [w, 1 - h]]], [[[w / 2, 0], [w / 2, 1 - W]]]],
    h: w => [[[[l, 0], [l, 1]]], [[[W + 0.13, top], ...arc(w - h - R, top - R, 90, 0), [w - h, 0]], -1, 0]],
    H: w => [[[[l, 0], [l, 1]]], [[[W + 0.13, 0.52], [w - W, 0.52]], -1, 0], [[[w - h, 0], [w - h, 1]]]],
    d: w => [[[[w - h, 1], [w - h, h], ...arc(l + R, h + R, 270, 180), ...arc(l + R, top - R, 180, 90), [w - W - 0.1, top]], 0, 1]],
    r: w => [[[[l, 0], ...arc(l + R, top - R, 180, 90), [w - 0.05, top]], 0, 1]],
    s: w => {
      const r = (top - mid) / 2, q = (mid - h) / 2;
      return [[[[w - 0.03, top], ...arc(l + r, top - r, 90, 270, r, 8), ...arc(w - h - q, h + q, 90, -90, q, 8), [0.03, h]]]];
    },
    o: w => [[[[w / 2 - 0.045, top], ...arc(l + R, top - R, 90, 180), ...arc(l + R, h + R, 180, 270), [w / 2 - 0.045, h]]],
      [[[w / 2 + 0.045, top], ...arc(w - h - R, top - R, 90, 0), ...arc(w - h - R, h + R, 0, -90), [w / 2 + 0.045, h]]]],
    e, n,
  };
  // Where each letter starts and how wide it is, measured on the planter with its perspective removed.
  const word = [["T", 0, 0.72], ["h", 0.83, 0.69], ["e", 1.7, 0.66], ["H", 2.88, 0.73], ["e", 3.81, 0.64], ["n", 4.64, 0.65], ["d", 5.44, 0.68],
    ["e", 6.28, 0.67], ["r", 7.13, 0.58], ["s", 7.93, 0.65], ["o", 8.76, 0.74], ["n", 9.66, 0.68]];
  const LENGTH = 10.34;
  const strokes = word.flatMap(([c, x, w]) => glyphs[c](w).map(([pts, a = 0, b = 0]) => {
    const p = pts.filter((q, i) => !i || Math.hypot(q[0] - pts[i - 1][0], q[1] - pts[i - 1][1]) > 1e-4).map(q => [q[0] + x - LENGTH / 2, q[1]]);
    return p.map((q, i) => {
      // Mitred offsets to the left and right of the centre line.
      const u = p[Math.max(0, i - 1)], v = p[Math.min(p.length - 1, i + 1)], unit = (s, t) => { const dx = t[0] - s[0], dy = t[1] - s[1], k = Math.hypot(dx, dy) || 1; return [dx / k, dy / k]; };
      const d0 = i ? unit(u, q) : unit(q, v), d1 = i < p.length - 1 ? unit(q, v) : d0;
      let nx = -(d0[1] + d1[1]), ny = d0[0] + d1[0]; const k = Math.hypot(nx, ny); nx /= k; ny /= k;
      const m = h / Math.max(0.35, nx * -d0[1] + ny * d0[0]), cut = (i === 0 ? -a : i === p.length - 1 ? b : 0) * h * 0.8;
      return [[q[0] + nx * m - d0[0] * cut, q[1] + ny * m - d0[1] * cut], [q[0] - nx * m + d0[0] * cut, q[1] - ny * m + d0[1] * cut]];
    });
  }));
  function solid(z0, z1, front) {
    const pos = [], quad = (a, b, c, d) => pos.push(...a, ...b, ...c, ...a, ...c, ...d);
    for (const s of strokes) for (let i = 0; i < s.length; i++) {
      const [L, Q] = s[i], at = (p, z) => [p[0], p[1], z];
      if (i) {
        const [L0, Q0] = s[i - 1];
        if (front) quad(at(L0, z1), at(Q0, z1), at(Q, z1), at(L, z1));
        quad(at(L0, z0), at(L0, z1), at(L, z1), at(L, z0));
        quad(at(Q0, z1), at(Q0, z0), at(Q, z0), at(Q, z1));
      }
      if (i === 0) quad(at(Q, z0), at(Q, z1), at(L, z1), at(L, z0));
      if (i === s.length - 1) quad(at(L, z0), at(L, z1), at(Q, z1), at(Q, z0));
    }
    const g = new T.BufferGeometry();
    g.setAttribute("position", new T.Float32BufferAttribute(pos, 3));
    g.setAttribute("uv", new T.Float32BufferAttribute(new Float32Array(pos.length / 3 * 2), 2));
    g.computeVertexNormals();
    return g;
  }
  // The body stands off the wall; its front 45% is the dark metal, the rest catches the light behind.
  const face = solid(0.62, 1, true), whole = solid(0.2, 1, true), side = solid(0.2, 0.62, false);
  const PAD = 0.55, haloW = LENGTH + PAD * 2, haloH = 1 + PAD * 2;
  let haloMat;
  const halo = () => {
    if (haloMat) return haloMat;
    const k = 2048 / haloW, map = hk.canvas(2048, Math.round(haloH * k), (c, w, H) => {
      c.clearRect(0, 0, w, H); c.fillStyle = "rgb(255,176,84)";
      for (const [blur, alpha] of [[0.17, 0.85], [0.06, 0.9], [0.022, 0.8]]) {
        c.filter = `blur(${blur * k}px)`; c.globalAlpha = alpha;
        for (const s of strokes) {
          c.beginPath();
          for (const [p] of s) c.lineTo((p[0] + haloW / 2) * k, H - (p[1] + PAD) * k);
          for (const [, p] of [...s].reverse()) c.lineTo((p[0] + haloW / 2) * k, H - (p[1] + PAD) * k);
          c.fill();
        }
      }
      c.filter = "none";
    });
    map.wrapS = map.wrapT = T.ClampToEdgeWrapping;
    return haloMat = new T.MeshBasicMaterial({ map, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, toneMapped: false });
  };
  const haloGeo = new T.PlaneGeometry(haloW, haloH).translate(0, haloH / 2 - PAD, 0);
  const lit = new T.MeshBasicMaterial({ color: 0xe89a3c }), metals = new Map();
  return function lettering(height, { color = 0x24221f, glow = true, depth = 0.05 } = {}) {
    if (!metals.has(color)) metals.set(color, new T.MeshStandardMaterial({ color, roughness: 0.35, metalness: 0.5 }));
    const group = new T.Group(), part = (geometry, material) => { const m = new T.Mesh(geometry, material); m.scale.set(height, height, depth); group.add(m); return m; };
    group.name = "the_henderson_lettering";
    group.userData.width = LENGTH * height;
    if (glow) {
      part(face, metals.get(color)); part(side, lit);
      const back = part(haloGeo, halo()); back.scale.z = 1; back.position.z = 0.004; back.renderOrder = 2;
    } else part(whole, metals.get(color));
    return group;
  };
};
