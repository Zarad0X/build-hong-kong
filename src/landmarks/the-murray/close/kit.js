/* 香港美利酒店近景幾何工具：沿平面折線建牆、欄、帶，同材質的零件合成一個網格。
 * Small geometry helpers for the podium and streets. Everything that shares a parent and a material is
 * collected into one mesh, so long walls and hundreds of railing posts cost a handful of draw calls. */
window.theMurrayKit = C => {
  const {T} = C, bins = new Map();
  const bin = (parent, mat) => {
    const key = parent.uuid + "|" + mat.uuid;
    if (!bins.has(key)) bins.set(key, {parent, mat, p: [], n: [], uv: [], i: []});
    return bins.get(key);
  };
  const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
  const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  const unit = v => { const l = Math.hypot(...v) || 1; return v.map(c => c / l); };
  // Four corners anticlockwise as seen from the front.
  function quad(parent, mat, a, b, c, d, normals, uv = [0, 0, 1, 0, 1, 1, 0, 1]) {
    const s = bin(parent, mat), k = s.p.length / 3, n = unit(cross(sub(c, a), sub(d, b)));
    s.p.push(...a, ...b, ...c, ...d); s.uv.push(...uv);
    (normals ?? [n, n, n, n]).forEach(v => s.n.push(...v));
    s.i.push(k, k + 1, k + 2, k, k + 2, k + 3);
  }
  const val = (y, x, z) => typeof y === "function" ? y(x, z) : y;
  // Offsets of a polyline to its right-hand side, with mitred corners. dirs[i] is the outward normal of piece i.
  function outline(path, closed = false) {
    const n = path.length, dirs = [];
    for (let i = 0; i < n - (closed ? 0 : 1); i++) {
      const a = path[i], b = path[(i + 1) % n], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
      dirs.push([-(b[1] - a[1]) / l, (b[0] - a[0]) / l]);
    }
    const mitre = path.map((_, i) => {
      const u = dirs[closed ? (i - 1 + n) % n : Math.max(0, i - 1)], v = dirs[Math.min(i, dirs.length - 1)];
      const m = [u[0] + v[0], u[1] + v[1]], l = Math.hypot(...m) || 1, c = Math.max(.35, (m[0] * u[0] + m[1] * u[1]) / l);
      return {m: [m[0] / l / c, m[1] / l / c], soft: u[0] * v[0] + u[1] * v[1] > .86, avg: [m[0] / l, m[1] / l]};
    });
    return {dirs, mitre, at: (i, d) => [path[i % n][0] + mitre[i % n].m[0] * d, path[i % n][1] + mitre[i % n].m[1] * d]};
  }
  // A wall along a path of [x, z]. The outer face looks to the side of `dirs`; thickness t goes the other way.
  // y0 and y1 may be functions of x and z. ends: close the two ends.
  function wall(parent, mat, path, y0, y1, t = .3, {closed = false, proud = 0, top = mat, ends = true, bottom = false} = {}) {
    // Heights that vary along the wall need points between the corners, or a long wall would cut across a curved slope.
    if (typeof y0 === "function" || typeof y1 === "function") path = path.flatMap((a, i) => {
      const b = path[(i + 1) % path.length]; if (i === path.length - 1 && !closed) return [a];
      const k = Math.max(1, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 2.5)); return Array.from({length: k}, (_, j) => [a[0] + (b[0] - a[0]) * j / k, a[1] + (b[1] - a[1]) * j / k]);
    });
    const o = outline(path, closed), n = path.length, last = closed ? n : n - 1;
    const pt = (i, d, y) => { const [x, z] = o.at(i, d); return [x, val(y, path[i % n][0], path[i % n][1]), z]; };
    for (let i = 0; i < last; i++) {
      const j = i + 1, a = o.mitre[i], b = o.mitre[j % n], d = o.dirs[i];
      const na = a.soft ? [a.avg[0], 0, a.avg[1]] : [d[0], 0, d[1]], nb = b.soft ? [b.avg[0], 0, b.avg[1]] : [d[0], 0, d[1]];
      const neg = v => v.map(c => -c);
      quad(parent, mat, pt(i, proud, y0), pt(j, proud, y0), pt(j, proud, y1), pt(i, proud, y1), [na, nb, nb, na]);
      if (t > 0) {
        quad(parent, mat, pt(j, proud - t, y0), pt(i, proud - t, y0), pt(i, proud - t, y1), pt(j, proud - t, y1), [neg(nb), neg(na), neg(na), neg(nb)]);
        if (top) quad(parent, top, pt(i, proud, y1), pt(j, proud, y1), pt(j, proud - t, y1), pt(i, proud - t, y1));
        if (bottom) quad(parent, mat, pt(i, proud - t, y0), pt(j, proud - t, y0), pt(j, proud, y0), pt(i, proud, y0));
      }
    }
    if (!closed && ends && t > 0) for (const [i, s] of [[0, 1], [n - 1, -1]]) {
      const c = [pt(i, proud - t, y0), pt(i, proud, y0), pt(i, proud, y1), pt(i, proud - t, y1)];
      quad(parent, mat, ...(s > 0 ? c : [c[1], c[0], c[3], c[2]]));
    }
  }
  // A flat or gently sloping field inside a ring of [x, z] points, with optional holes. down: seen from below.
  function field(parent, mat, ring, y, {holes = [], down = false} = {}) {
    const v2 = r => r.map(q => new T.Vector2(q[0], q[1]));
    const outer = v2(ring), inner = holes.map(v2);
    if (T.ShapeUtils.isClockWise(outer)) outer.reverse();
    inner.forEach(h => { if (!T.ShapeUtils.isClockWise(h)) h.reverse(); });
    const all = [...outer, ...inner.flat()], s = bin(parent, mat), k = s.p.length / 3;
    for (const q of all) { s.p.push(q.x, val(y, q.x, q.y), q.y); s.n.push(0, down ? -1 : 1, 0); s.uv.push(q.x, q.y); }
    // The ring is anticlockwise in x, z, which is clockwise from above: turn the triangles over.
    for (const [a, b, c] of T.ShapeUtils.triangulateShape(outer, inner)) s.i.push(k + a, k + (down ? b : c), k + (down ? c : b));
  }
  // A solid with vertical sides.
  function prism(parent, mat, ring, y0, y1, {top = mat, bottom = false, soft = true} = {}) {
    const area = ring.reduce((s, a, i) => { const b = ring[(i + 1) % ring.length]; return s + a[0] * b[1] - b[0] * a[1]; }, 0);
    // Right-hand side is outside when the ring runs clockwise in x, z.
    const path = area > 0 ? [...ring].reverse() : ring;
    wall(parent, mat, path, y0, y1, 0, {closed: true});
    if (top) field(parent, top, ring, y1);
    if (bottom) field(parent, mat, ring, y0, {down: true});
  }
  // A strip draped over the ground between two paths with the same number of points, cut into short pieces.
  // Its uv is in metres (u along, v across from the left path), or 0..1 with unit.
  function drape(parent, mat, left, right, y, {across = 6, step = 3, unit: whole = false} = {}) {
    const s = bin(parent, mat), k0 = s.p.length / 3;
    const cut = path => {
      const out = [path[0]];
      for (let i = 0; i + 1 < path.length; i++) {
        const n = Math.max(1, Math.round(Math.max(Math.hypot(left[i + 1][0] - left[i][0], left[i + 1][1] - left[i][1]), Math.hypot(right[i + 1][0] - right[i][0], right[i + 1][1] - right[i][1])) / step));
        for (let j = 1; j <= n; j++) out.push([path[i][0] + (path[i + 1][0] - path[i][0]) * j / n, path[i][1] + (path[i + 1][1] - path[i][1]) * j / n]);
      }
      return out;
    };
    const L = cut(left), R = cut(right), e = .05, len = [0];
    for (let i = 1; i < L.length; i++) len.push(len[i - 1] + (Math.hypot(L[i][0] - L[i - 1][0], L[i][1] - L[i - 1][1]) + Math.hypot(R[i][0] - R[i - 1][0], R[i][1] - R[i - 1][1])) / 2);
    for (let i = 0; i < L.length; i++) for (let j = 0; j <= across; j++) {
      const t = j / across, x = L[i][0] + (R[i][0] - L[i][0]) * t, z = L[i][1] + (R[i][1] - L[i][1]) * t;
      s.p.push(x, val(y, x, z), z);
      s.uv.push(...(whole ? [len[i] / len.at(-1), 1 - t] : [len[i], t * Math.hypot(R[i][0] - L[i][0], R[i][1] - L[i][1])])); s.n.push(...unit([-(val(y, x + e, z) - val(y, x - e, z)) / 2 / e, 1, -(val(y, x, z + e) - val(y, x, z - e)) / 2 / e]));
    }
    const area = (L[1][0] - L[0][0]) * (R[0][1] - L[0][1]) - (L[1][1] - L[0][1]) * (R[0][0] - L[0][0]);
    for (let i = 0; i + 1 < L.length; i++) for (let j = 0; j < across; j++) {
      const a = k0 + i * (across + 1) + j, b = a + 1, c = a + across + 1, d = c + 1;
      if (area < 0) s.i.push(a, c, b, b, c, d); else s.i.push(a, b, c, b, d, c);
    }
  }
  // Rounds the corners of a path: radii[i] belongs to point i, 0 or undefined keeps it sharp.
  function round(path, radii, {closed = false, seg = 8} = {}) {
    const out = [], n = path.length;
    path.forEach((p, i) => {
      const r = Array.isArray(radii) ? radii[i] : radii;
      if (!r || (!closed && (i === 0 || i === n - 1))) { out.push(p); return; }
      const a = path[(i - 1 + n) % n], b = path[(i + 1) % n];
      const u = [a[0] - p[0], a[1] - p[1]], v = [b[0] - p[0], b[1] - p[1]], lu = Math.hypot(...u), lv = Math.hypot(...v);
      const ang = Math.acos(Math.max(-1, Math.min(1, (u[0] * v[0] + u[1] * v[1]) / lu / lv))), d = Math.min(r / Math.tan(ang / 2), lu * .49, lv * .49);
      const s = [p[0] + u[0] / lu * d, p[1] + u[1] / lu * d], e = [p[0] + v[0] / lv * d, p[1] + v[1] / lv * d];
      const rr = d * Math.tan(ang / 2), bis = [u[0] / lu + v[0] / lv, u[1] / lu + v[1] / lv], bl = Math.hypot(...bis) || 1, h = rr / Math.sin(ang / 2);
      const c = [p[0] + bis[0] / bl * h, p[1] + bis[1] / bl * h];
      let t0 = Math.atan2(s[1] - c[1], s[0] - c[0]), t1 = Math.atan2(e[1] - c[1], e[0] - c[0]), dt = t1 - t0;
      while (dt > Math.PI) dt -= 2 * Math.PI; while (dt < -Math.PI) dt += 2 * Math.PI;
      for (let k = 0; k <= seg; k++) out.push([c[0] + rr * Math.cos(t0 + dt * k / seg), c[1] + rr * Math.sin(t0 + dt * k / seg)]);
    });
    return out;
  }
  // The same path cut into n equal pieces, so that two edges of a road can be paired.
  function resample(path, n) {
    const l = [0]; for (let i = 1; i < path.length; i++) l.push(l[i - 1] + Math.hypot(path[i][0] - path[i - 1][0], path[i][1] - path[i - 1][1]));
    return Array.from({length: n + 1}, (_, k) => {
      const t = l.at(-1) * k / n; let i = 1; while (i < l.length - 1 && l[i] < t) i++;
      const u = (t - l[i - 1]) / (l[i] - l[i - 1]); return [path[i - 1][0] + (path[i][0] - path[i - 1][0]) * u, path[i - 1][1] + (path[i][1] - path[i - 1][1]) * u];
    });
  }
  // Points every `step` metres along a path, with heading (0 looks along +z).
  function along(path, step, start = 0) {
    const out = []; let next = start, done = 0;
    for (let i = 0; i + 1 < path.length; i++) {
      const [ax, az] = path[i], [bx, bz] = path[i + 1], l = Math.hypot(bx - ax, bz - az);
      while (next <= done + l + 1e-6) { const t = (next - done) / l; out.push({x: ax + (bx - ax) * t, z: az + (bz - az) * t, turn: Math.atan2(-(bz - az), bx - ax)}); next += step; }
      done += l;
    }
    return out;
  }
  function flush() {
    for (const {parent, mat, p, n, uv, i} of bins.values()) {
      const g = new T.BufferGeometry();
      g.setAttribute("position", new T.Float32BufferAttribute(p, 3)); g.setAttribute("normal", new T.Float32BufferAttribute(n, 3)); g.setAttribute("uv", new T.Float32BufferAttribute(uv, 2)); g.setIndex(i);
      parent.add(new T.Mesh(g, mat));
    }
    bins.clear();
  }
  return {quad, wall, field, prism, drape, round, resample, along, outline, flush};
};
