// The Henderson, close range: Lambeth Walk garden, paving, planting and streets.
// Planter outlines come from the 2025 aerial photograph, checked against six photographs of
// March and September 2025 whose cameras were solved from the round pool and the planters.
window.buildTheHendersonGrounds = function({ T, hk, groups, mats, math, shared }) {
  const { garden, nightGroup } = groups;
  const { darkGraniteMat } = mats;
  const { clamp, smoothstep } = math;
  const { stainlessMat, reflections } = shared;
  const plants = window.buildTheHendersonPlants({ T, group: garden });
  const { noise3 } = plants;
  const G = 0.04, V = (x, y, z) => new T.Vector3(x, y, z);
  const mix = (a, b, t) => a + (b - a) * t;
  const add = (geometry, material, name, cast = true) => {
    const m = new T.Mesh(geometry, material); m.name = "garden_" + name; m.castShadow = cast; m.receiveShadow = true; garden.add(m); return m;
  };

  // ---- Outlines (metres, foot of the stone lip), closed curves.
  const PLAN = garden.userData.plan;
  function curve(points, step = 0.3) {
    const c = new T.CatmullRomCurve3(points.map(([x, z]) => V(x, 0, z)), true, "centripetal"), n = Math.round(c.getLength() / step);
    const p = c.getSpacedPoints(n).slice(0, n).map(v => [v.x, v.z]);
    let area = 0; p.forEach(([x, z], i) => { const [a, b] = p[(i + 1) % n]; area += x * b - a * z; });
    return area > 0 ? p : p.reverse(); // interior always on the same side
  }
  const inside = (poly, x, z) => { let hit = false; for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) { const [a, b] = poly[i], [c, d] = poly[j]; if ((b > z) !== (d > z) && x < (c - a) * (z - b) / (d - b) + a) hit = !hit; } return hit; };
  const reach = (poly, x, z) => { let best = 1e9; for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) { const [a, b] = poly[i], [c, d] = poly[j], ex = c - a, ez = d - b, t = clamp(((x - a) * ex + (z - b) * ez) / (ex * ex + ez * ez)); best = Math.min(best, Math.hypot(x - a - ex * t, z - b - ez * t)); } return best; };
  const shape = (pts, y, hole) => {
    const s = new T.Shape(pts.map(([x, z]) => new T.Vector2(x, -z))); if (hole) s.holes.push(new T.Path(hole.map(([x, z]) => new T.Vector2(x, -z))));
    return new T.ShapeGeometry(s, 1).rotateX(-Math.PI / 2).translate(0, y, 0);
  };

  // ---- Paving: pale granite setts in running rows, stepped patches of a second tone.
  const paving = (tint, size, patch = 1) => {
    const m = new T.MeshStandardMaterial({ color: tint, roughness: 0.86, metalness: 0 });
    hk.shader(m, "hd-setts-v1", `
      vec2 p=hkPos.xz;float row=floor(p.y/hdSett.y);
      float off=hkNoise(vec2(row,3.))*.5+mod(row,2.)*.5;
      vec2 q=vec2(p.x/hdSett.x+off,p.y/hdSett.y),id=floor(q),f=fract(q);
      vec2 d=min(f,1.-f)*hdSett,fw=max(fwidth(p),vec2(1e-4));
      vec2 j=(1.-smoothstep(vec2(.003),vec2(.007)+fw,d))*vec2(.007)/(fw*.7+vec2(.007));
      // The darker tone is laid stone by stone, so its patches have stepped edges.
      vec2 z=(id+vec2(-off,0.))*hdSett;
      float zone=sin(z.x*.33+1.3*sin(z.y*.21+1.))+sin(z.y*.41-z.x*.17+2.);
      float dark=step(.35,zone+(hkNoise(id+7.)-.5)*1.5)*hdPatch;
      float far=smoothstep(.15,.5,max(fw.x,fw.y));
      float k=(1.-.13*mix(dark,.35*hdPatch,far))*(.94+.11*mix(hkNoise(id),.5,far));
      k*=1.-.42*clamp(max(j.x,j.y),0.,1.);
      k*=.985+.03*hkNoise(floor(p*170.));
      vec2 b=p*.35;float w=sin(b.x+sin(b.y*1.7))*sin(b.y+sin(b.x*1.3));
      outgoingLight*=k*(.975+.035*w);
    `, { hdSett: { value: new T.Vector2(...size) }, hdPatch: { value: patch } }, "uniform vec2 hdSett;uniform float hdPatch;");
    return m;
  };
  const settMat = paving(0x9a968f, [0.6, 0.3]), footMat = paving(0x94918b, [0.6, 0.4], 0.35), kerbMat = paving(0x9d9a94, [0.9, 0.9], 0);
  // The kerb turns in curves: cut every corner twice.
  const ease = pts => pts.flatMap(([x, z], i) => [pts[(i + pts.length - 1) % pts.length], pts[(i + 1) % pts.length]].map(([a, b]) => { const l = Math.hypot(a - x, b - z), t = Math.min(.25, 1.6 / l); return [x + (a - x) * t, z + (b - z) * t]; }));
  const K = ease(ease(PLAN.kerb)), G0 = 25.5;
  const north = [[25.6, G0], ...K.filter(p => p[1] > G0), [-35.4, G0]];
  add(shape(north, G), settMat, "paving", false);
  add(shape(K, 0.015, PLAN.site), footMat, "pavement", false);

  // Darker crosses of four slabs, set square in the paving (service covers and tree lights).
  const slabMat = new T.MeshStandardMaterial({ color: 0x918d86, roughness: 0.85 }), seamMat = new T.MeshStandardMaterial({ color: 0x4b4946, roughness: 0.9 });
  {
    const slab = [], seam = []; let k = 0;
    const box = (list, x, y, z, w, d) => list.push(new T.PlaneGeometry(w, d).rotateX(-Math.PI / 2).translate(x, y, z));
    for (const [x, z, n = 2, m = 2] of PLAN.squares) { k++; const a = 0.62; box(seam, x, G + 0.004, z, n * a + 0.03, m * a + 0.03); for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) box(slab, x + (i - (n - 1) / 2) * a, G + 0.008, z + (j - (m - 1) / 2) * a, a - 0.028, a - 0.028); }
    add(merge(slab), slabMat, "slabs", false); add(merge(seam), seamMat, "seams", false);
  }
  function merge(list) {
    const pos = [], nor = [], uv = [], idx = [], col = []; let base = 0;
    for (const g of list) { const p = g.attributes.position, n = g.attributes.normal, u = g.attributes.uv, c = g.attributes.color; pos.push(...p.array); nor.push(...n.array); if (u) uv.push(...u.array); if (c) col.push(...c.array); const ix = g.index ? [...g.index.array] : Array.from({ length: p.count }, (_, i) => i); for (const i of ix) idx.push(i + base); base += p.count; }
    const g = new T.BufferGeometry(); g.setAttribute("position", new T.Float32BufferAttribute(pos, 3)); g.setAttribute("normal", new T.Float32BufferAttribute(nor, 3)); if (uv.length === base * 2) g.setAttribute("uv", new T.Float32BufferAttribute(uv, 2)); if (col.length === base * 3) g.setAttribute("color", new T.Float32BufferAttribute(col, 3)); g.setIndex(idx); return g;
  }

  // ---- The stone lips: three rounded courses, each set back from the one below. Round the bays
  // they become a bench with a back; on Lambeth Walk they climb over a panelled wall.
  const lipTex = hk.canvas(512, 512, (c, w, h) => {
    c.fillStyle = "#cfccc6"; c.fillRect(0, 0, w, h); const r = hk.rng(77);
    for (let k = 0; k < 9000; k++) { const v = r(); c.fillStyle = v < .4 ? "rgba(120,118,114,.35)" : v < .8 ? "rgba(240,238,232,.45)" : "rgba(160,150,138,.3)"; c.fillRect(r() * w, r() * h, 1 + r() * 2, 1 + r() * 2); }
    for (let k = 0; k < 26; k++) { const x = r() * w, g = c.createLinearGradient(x, 0, x + 40, 0); g.addColorStop(0, "rgba(110,108,102,0)"); g.addColorStop(.5, "rgba(110,108,102,.07)"); g.addColorStop(1, "rgba(110,108,102,0)"); c.fillStyle = g; c.fillRect(x, 0, 40, h); }
    c.fillStyle = "rgba(70,68,64,.8)"; for (const x of [0, w / 2]) c.fillRect(x, 0, 3.5, h);
    c.fillStyle = "rgba(255,255,250,.25)"; for (const x of [0, w / 2]) c.fillRect(x + 3.5, 0, 2, h);
  });
  lipTex.wrapT = T.RepeatWrapping;
  const lipMat = new T.MeshStandardMaterial({ map: lipTex, color: 0xd2d0cc, vertexColors: true, roughness: 0.62, metalness: 0 });
  const PLAIN = [[0, 0], [-.01, .08], [.03, .16], [.11, .2], [.17, .2], [.17, .27], [.2, .36], [.28, .41], [.35, .41], [.35, .49], [.39, .58], [.49, .63], [.63, .61], [.7, .52], [.7, .25]];
  const BENCH = [[.06, 0], [.03, .2], [0, .33], [.04, .41], [.15, .44], [.4, .44], [.5, .45], [.5, .55], [.53, .64], [.6, .67], [.62, .73], [.66, .82], [.77, .87], [.88, .8], [.88, .4]];
  const WALL = k => [[.02, 0], [.02, k * .2], [.02, k * .4], [.02, k * .6], [.02, k * .8], [.02, k * .99], [.02, k], [-.05, k + .02], [-.1, k + .1], [-.1, k + .23], [-.03, k + .35], [.1, k + .42], [.32, k + .42], [.47, k + .3], [.5, k - .2]];
  const GROOVE = [.55, .9, 1, .9, .42, .72, 1, .95, .42, .75, 1, 1.04, 1, .9, .5];
  const wallAt = (x, z) => x < -26 ? smoothstep(30, 37, z) * (1 - smoothstep(39.4, 44.6, z)) : 0;
  function lip(poly, bays) {
    const n = poly.length, normal = poly.map((p, i) => { const a = poly[(i + n - 1) % n], b = poly[(i + 1) % n], dx = b[0] - a[0], dz = b[1] - a[1], l = Math.hypot(dx, dz); return [-dz / l, dx / l]; });
    const bay = poly.map(([x, z]) => Math.max(0, ...bays.map(([cx, cz, r]) => 1 - smoothstep(r * .8, r * 1.25, Math.hypot(x - cx, z - cz)))));
    const pos = [], uv = [], col = [], idx = [], tops = []; let run = 0;
    for (let i = 0; i <= n; i++) {
      const k = i % n, [x, z] = poly[k], [nx, nz] = normal[k], w = wallAt(x, z), b = bay[k], tall = WALL(mix(.24, 2.2, w));
      if (i) run += Math.hypot(x - poly[i - 1][0], z - poly[i - 1][1]);
      const pr = PLAIN.map((q, j) => { const s = mix(q[0], BENCH[j][0], b), y = mix(q[1], BENCH[j][1], b), t = smoothstep(0, .22, w); return [mix(s, tall[j][0], t), mix(y, tall[j][1], t)]; });
      let v = 0; pr.forEach(([s, y], j) => { if (j) v += Math.hypot(s - pr[j - 1][0], y - pr[j - 1][1]); pos.push(x + nx * s, G + y, z + nz * s); uv.push(run / 2.4, v / 2.4); const g = mix(GROOVE[j], j < 6 ? .96 : 1, smoothstep(0, .22, w)) * mix(.82, 1, clamp(y / .3)); col.push(g, g, g); });
      tops.push(Math.max(...pr.map(q => q[1])));
      if (i) for (let j = 0; j < 14; j++) { const a = (i - 1) * 15 + j, c = a + 15; idx.push(a, a + 1, c, a + 1, c + 1, c); }
    }
    const g = new T.BufferGeometry(); g.setAttribute("position", new T.Float32BufferAttribute(pos, 3)); g.setAttribute("uv", new T.Float32BufferAttribute(uv, 2)); g.setAttribute("color", new T.Float32BufferAttribute(col, 3)); g.setIndex(idx); g.computeVertexNormals();
    return { geometry: g, tops };
  }

  // ---- Clipped mounds: one continuous surface per planter, swelling into cushions that press
  // against each other, with wilder beds between.
  const moundTex = hk.canvas(512, 512, (c, w, h) => {
    c.fillStyle = "#16240f"; c.fillRect(0, 0, w, h); const r = hk.rng(4021);
    for (let k = 0; k < 5200; k++) { const t = k / 5200, x = r() * w, y = r() * h, l = .3 + .8 * t * t, q = r() * 18; c.fillStyle = `rgb(${(52 + q) * l | 0},${(88 + q) * l | 0},${(40 + q * .4) * l | 0})`; const a = r() * 6.283; for (const [ox, oy] of [[0, 0], [w, 0], [0, h]]) { c.save(); c.translate(x - (x > w - 14 ? ox : 0), y - (y > h - 14 ? oy : 0)); c.rotate(a); c.beginPath(); c.ellipse(0, 0, 9 + q * .2, 4.6, 0, 0, 6.283); c.fill(); c.restore(); } }
  });
  moundTex.wrapT = T.RepeatWrapping;
  const moundMat = new T.MeshStandardMaterial({ color: 0x3f5432, vertexColors: true, roughness: 0.95, metalness: 0 });
  hk.shader(moundMat, "hd-mound-v1", `
    vec3 n=abs(normalize(cross(dFdx(hkPos),dFdy(hkPos))));
    vec2 q=n.y>max(n.x,n.z)?hkPos.xz:n.x>n.z?hkPos.zy:hkPos.xy;
    outgoingLight*=mix(vec3(1.),texture2D(hdLeaves,q/.55).rgb/vec3(.045,.11,.027),.75);
  `, { hdLeaves: { value: moundTex } }, "uniform sampler2D hdLeaves;");
  function bed(name, poly, { bays = [], wild = [], soil = 0.42, flush = false, density = 40, hedge = 0, big = 1 }) {
    const r = plants.near("bed-" + name), rim = flush ? { tops: poly.map(() => .1) } : lip(poly, bays);
    if (!flush) add(rim.geometry, lipMat, "lip_" + name);
    const xs = poly.map(p => p[0]), zs = poly.map(p => p[1]), x0 = Math.min(...xs), x1 = Math.max(...xs), z0 = Math.min(...zs), z1 = Math.max(...zs), inset = flush ? .02 : .52;
    // The soil follows the lip, so it climbs behind the tall wall.
    const rimTop = (x, z) => { let s = 0, w = 0; for (let i = 0; i < poly.length; i += 2) { const q = 1 / Math.pow(.15 + (poly[i][0] - x) ** 2 + (poly[i][1] - z) ** 2, 1.6); s += q * rim.tops[i]; w += q; } return s / w; };
    const wildness = (x, z) => Math.max(0, ...wild.map(([a, b, q]) => 1 - smoothstep(q * .75, q * 1.1, Math.hypot(x - a, z - b))));
    const cushions = [];
    for (let k = 0; k < 9000 && !flush; k++) {
      const x = mix(x0, x1, r()), z = mix(z0, z1, r()), R = (.8 + r() * .7) * big; if (!inside(poly, x, z)) continue;
      const edge = reach(poly, x, z); if (edge < .5 + R * .45 || wildness(x, z) > .35) continue;
      if (cushions.some(c => Math.hypot(c.x - x, c.z - z) < (c.R + R) * .62)) continue;
      const a = r() * 3.14; cushions.push({ x, z, R, H: (.5 + .42 * r()) * Math.sqrt(R), ca: Math.cos(a), sa: Math.sin(a), e: 1.04 + r() * .22, tone: .86 + r() * .3, fresh: r() < .2 ? 1 : r() * .4 });
    }
    const at = (x, z) => {
      const edge = reach(poly, x, z), base = Math.max(soil, rimTop(x, z) - .16) + (flush ? 0 : 0);
      let best = 0, next = 0, who = null;
      for (const c of cushions) { const dx = x - c.x, dz = z - c.z, u = (dx * c.ca + dz * c.sa) / c.e, v = (dz * c.ca - dx * c.sa) * c.e, d = (u * u + v * v) / (c.R * c.R * 1.25); if (d >= 1) continue; const h = c.H * Math.pow(1 - d, .5); if (h > best) { next = best; best = h; who = c; } else if (h > next) next = h; }
      const clipped = hedge && !flush ? hedge * (1 - smoothstep(1.1, 1.5, edge)) * (1 - wildness(x, z) * .5) : 0;
      const h = Math.max(best, clipped) * smoothstep(inset + .02, inset + .42, edge);
      return { y: G + base - (flush ? 0 : .34 * (1 - smoothstep(inset - .02, inset + .2, edge))) + h + (flush ? .02 : .05) * (noise3(x * 1.7, 0, z * 1.7, 3) - .5), crease: clamp((best - next) * 4.5) * clamp(.25 + h * 3), h, who, edge };
    };
    // Surface mesh on a grid; cells at the rim hide under the stone.
    const st = .19, nx = Math.ceil((x1 - x0) / st), nz = Math.ceil((z1 - z0) / st), id = new Map(), pos = [], col = [], uv = [], idx = [], grid = [];
    const vert = (i, j) => { const k = i * 4096 + j; if (!id.has(k)) { const x = x0 + i * st, z = z0 + j * st, q = at(x, z), s = q.h > .04 ? (.4 + .66 * q.crease) * (q.who ? q.who.tone : .9) : .42; id.set(k, pos.length / 3); pos.push(x, q.y, z); col.push(s, s, s * .96); uv.push(x / .55, z / .55 + q.y * .9); } return id.get(k); };
    for (let i = 0; i < nx; i++) for (let j = 0; j < nz; j++) { const x = x0 + (i + .5) * st, z = z0 + (j + .5) * st; if (!inside(poly, x, z) || reach(poly, x, z) < inset - .12) continue; const a = vert(i, j), b = vert(i + 1, j), c = vert(i + 1, j + 1), d = vert(i, j + 1); idx.push(a, d, b, b, d, c); grid.push([x, z]); }
    const g = new T.BufferGeometry(); g.setAttribute("position", new T.Float32BufferAttribute(pos, 3)); g.setAttribute("color", new T.Float32BufferAttribute(col, 3)); g.setAttribute("uv", new T.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals();
    add(g, moundMat, "mounds_" + name);
    let owed = 0;
    for (const [gx, gz] of grid) {
      const rimGap = reach(poly, gx, gz); const e = .06, X = gx + (r() - .5) * st, Z = gz + (r() - .5) * st, q = at(X, Z), wildHere = wildness(X, Z);
      if (q.h > .05) {
        const lipside = flush ? 0 : 1 - smoothstep(.75, 1.05, rimGap), nn = V(at(X - e, Z).y - at(X + e, Z).y, 2 * e, at(X, Z - e).y - at(X, Z + e).y).normalize();
        owed += density * (1 + 1.2 * lipside) * st * st / Math.max(.25, nn.y);
        // Loose white and blue flowers come up in the seams between cushions.
        if (q.crease < .3 && rimGap > 1.1 && r() < .2) plants.clump(X, q.y - .12, Z, r() < .78 ? "white" : "blue", .42 + r() * .22, { count: 2, seed: name });
        for (; owed > 1; owed -= 1) { const s = .19 + r() * .1, x = X + (r() - .5) * st, z = Z + (r() - .5) * st, y = at(x, z); plants.clip(V(x, y.y - .015, z), nn, s, (.46 + .66 * y.crease) * (q.who ? q.who.tone : .92), r, q.who ? q.who.fresh : .1); }
      } else if (rimGap > (flush ? .12 : .95) && r() < (flush ? .5 : wildHere > .2 ? .3 : .2)) {
        // Gaps: strappy leaves, white drifts, blue spires.
        const m = noise3(X * .55, 1, Z * .55, 9), v = r(), kind = flush ? (v < .93 ? "grass" : v < .965 ? "white" : m > .56 ? "foxglove" : m < .4 ? "blue" : "grass") : v < .5 ? "grass" : m > .5 ? "white" : v < .64 ? "blue" : "grass";
        plants.clump(X, q.y - .05, Z, kind, (kind === "grass" ? (flush ? .46 : .42) : kind === "white" ? .5 : .72) * (.8 + r() * .5), { count: kind === "grass" ? 3 : 2, seed: name, tint: kind === "grass" ? (flush ? [.62 + .3 * m, .66 + .2 * m, .7] : [.85, .85, .85]) : [1.05, 1.05, 1.05] });
      }
    }
    return at;
  }
  const A = curve(PLAN.A), B = curve(PLAN.B), C = curve(PLAN.C);
  const topA = bed("west", A, { bays: [[14.0, 51.2, 3.1]], wild: [[17.6, 54.6, 3.2], [18.2, 50, 1.6]], hedge: .22 });
  const topB = bed("north", B, { bays: [[-16.8, 51.2, 2.9], [-23.6, 42.6, 3.7]], wild: [[-14.6, 45.6, 3], [-28.6, 34, 2.4], [-28.2, 39.5, 2], [-20.6, 47.2, 1.2]], hedge: .24 });
  const topC = bed("south", C, { bays: [[-18.6, 35.2, 2.6]], wild: [[-18.6, 30.2, 2.4], [-13.6, 31.6, 1.5]], hedge: .2, big: 1.12 });
  const topE = bed("golden", curve(PLAN.E), { flush: true, soil: .1 }), topE2 = bed("golden2", curve(PLAN.E2), { flush: true, soil: .1 }), topF = bed("door", curve(PLAN.F), { flush: true, soil: .1 });
  // Flush beds have a thin stone edge.
  const edgeMat = lipMatPlain();
  for (const key of ["E", "E2", "F"]) { const p = curve(PLAN[key]); add(ribbon(p, [[-.03, 0], [-.03, .13], [.03, .13], [.03, 0]], true, () => G), edgeMat, "edge_" + key, false); }

  // A profile [[offset, height]] swept along a line of [x, z]; positive offsets lie to its left.
  function ribbon(line, profile, closed, ground = () => 0) {
    const n = line.length, m = profile.length, pos = [], idx = [], uv = []; let run = 0;
    for (let i = 0; i < (closed ? n + 1 : n); i++) {
      const k = i % n, a = line[closed ? (k + n - 1) % n : Math.max(0, k - 1)], b = line[closed ? (k + 1) % n : Math.min(n - 1, k + 1)], dx = b[0] - a[0], dz = b[1] - a[1], l = Math.hypot(dx, dz) || 1;
      if (i) run += Math.hypot(line[k][0] - line[(i - 1) % n][0], line[k][1] - line[(i - 1) % n][1]);
      profile.forEach(([s, y], j) => { pos.push(line[k][0] - dz / l * s, ground() + y, line[k][1] + dx / l * s); uv.push(run, j); });
      if (i) for (let j = 0; j < m - 1; j++) { const p = (i - 1) * m + j, q = p + m; idx.push(p, p + 1, q, p + 1, q + 1, q); }
    }
    const g = new T.BufferGeometry(); g.setAttribute("position", new T.Float32BufferAttribute(pos, 3)); g.setAttribute("uv", new T.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals(); return g;
  }

  plants.plant("beds");

  // ---- Trees, each with its own seed, height and habit; positions measured from the photographs.
  const y = (at, x, z) => at(x, z).y - .12;
  plants.hoopPine(-14.9, y(topB, -14.9, 46.4), 46.4, 18.4, { seed: 1 });
  plants.norfolk(-9.6, y(topB, -9.6, 52.4), 52.4, 12, { age: .25, spread: 1.9, seed: 1, bare: .13 });
  plants.norfolk(-23.0, y(topB, -23, 50.4), 50.4, 20, { age: .75, spread: 2.5, seed: 2, bare: .2, lean: .05 });
  plants.norfolk(-27.4, y(topB, -27.4, 38), 38, 22, { age: 1, spread: 3.7, seed: 3, bare: .16 });
  plants.norfolk(-21.4, y(topB, -21.4, 52.2), 52.2, 9, { age: .5, spread: 1.7, seed: 4 });
  plants.norfolk(-27.7, y(topB, -27.7, 46.6), 46.6, 10.5, { age: .45, spread: 2.4, seed: 5 });
  plants.norfolk(-25.0, y(topB, -25, 33.4), 33.4, 9, { age: 0, spread: 2.0, seed: 6, bare: .1 });
  plants.plant("pines");
  for (const [x, z, h, s] of [[-11.8, 31.7, 5], [-13.0, 34, 6.3], [-14.9, 30.8, 6.1], [-17.3, 30.3, 5.6], [-19.4, 30, 5.9]]) plants.broadleaf(x, y(topC, x, z), z, h, { kind: "airy", spread: h * (.42 + .05 * (s ?? 1)), base: .28, seed: x * 7 | 0, stems: x === -13 ? 3 : 1 });
  for (const [x, z, h] of [[-13.2, 54.4, 5], [-16.4, 54.2, 5.4], [-19.4, 53, 4.8]]) plants.broadleaf(x, y(topB, x, z), z, h, { kind: "airy", spread: h * .5, base: .36, seed: x * 5 | 0 });
  plants.broadleaf(-6, y(topB, -6, 53.8), 53.8, 4.8, { kind: "bare", spread: 2.6, base: .3, seed: 9 });
  plants.broadleaf(-28.2, y(topB, -28.2, 32.2), 32.2, 5.6, { kind: "big", spread: 4.3, base: .16, seed: 1 });
  plants.broadleaf(-28.4, y(topB, -28.4, 35.6), 35.6, 5.4, { kind: "big", spread: 3.9, base: .3, seed: 2 });
  plants.broadleaf(-29.1, y(topB, -29.1, 40.8), 40.8, 5, { kind: "feather", spread: 4.4, base: .34, seed: 1, stems: 2 });
  plants.broadleaf(-27.9, y(topB, -27.9, 44.4), 44.4, 4.6, { kind: "feather", spread: 3.6, base: .2, seed: 2 });
  plants.broadleaf(-23.0, y(topB, -23, 36.4), 36.4, 7, { kind: "feather", spread: 4.8, base: .36, seed: 3 });
  plants.broadleaf(-26.2, y(topB, -26.2, 49), 49, 5.2, { kind: "airy", spread: 3.2, base: .25, seed: 31 });
  plants.broadleaf(19.0, y(topA, 19, 52.6), 52.6, 7, { kind: "olive", spread: 3.5, base: .08, seed: 1 });
  plants.broadleaf(18.6, y(topA, 18.6, 50.4), 50.4, 4.4, { kind: "olive", spread: 2.6, base: .06, seed: 2 });
  plants.broadleaf(14.4, y(topA, 14.4, 56), 56, 6.2, { kind: "olive", spread: 3.2, base: .08, seed: 3 });
  plants.broadleaf(11.2, y(topA, 11.2, 55.6), 55.6, 5.8, { kind: "olive", spread: 2.9, base: .1, seed: 4 });
  plants.broadleaf(8.9, y(topA, 8.9, 53.6), 53.6, 3.8, { kind: "olive", spread: 2.8, base: .04, seed: 5 });
  plants.bottleTree(17.0, y(topA, 17, 55.2), 55.2, 5.9, { seed: 1 });
  plants.plant("trees");
  // Shrubs and ferns under the trees, and the bush beside the north door.
  for (const [x, z, h, w] of [[-28.2, 31.6, .9, 1.3], [-26.4, 30.7, 1.1, 1.6], [-26.0, 35.8, 1.2, 1.8], [-29.6, 38.0, .9, 1.5], [-29.3, 43, 1.5, 2.2], [-27.3, 42.6, 1.2, 1.6], [-26.8, 47, 1, 1.4], [-20.8, 47.4, .8, 1.5], [-13.4, 46.8, .8, 1.6], [-15.6, 45, .7, 1.4]]) plants.broadleaf(x, y(topB, x, z), z, h, { kind: "shrub", spread: w, base: .02, seed: x * 11 | 0, stems: 2 });
  for (const [x, z] of [[-2.6, 27.1], [-1.4, 26.9]]) plants.broadleaf(x, .05, z, x < -2 ? 1.7 : 1.2, { kind: "shrub", spread: 2, base: .02, seed: x * 9 | 0, stems: 2 });
  for (const [x, z] of [[-18, 29.6], [-20.2, 30.6], [-16.4, 31.5], [-12.6, 30.4], [-19.2, 31.1]]) plants.clump(x, y(topC, x, z) + .1, z, "hydrangea", .85, { count: 4 });
  for (const [x, z] of [[-29.9, 33.6], [-27, 30], [-25.3, 31.8], [-23.6, 33.2]]) plants.fern(x, y(topB, x, z) + .1, z, .9, { seed: 2 });
  for (const [x, z, n] of [[-.8, 27.2, 5], [-3.9, 26.9, 5], [7.8, 36.6, 2], [10.6, 38.8, 3]]) for (let k = 0; k < n; k++) plants.clump(x + Math.cos(k * 2.4) * .3 * k ** .5, .1, z + Math.sin(k * 2.4) * .3 * k ** .5, "foxglove", .75 + .1 * (k % 3), { count: 2, seed: k });
  plants.plant("shrubs");

  // ---- Ned Kahn's Breathing Tree: thirty bent tubes tied by hoops, and a crown of straight
  // blades hung on the top hoop, over a black pool with a ring of stepping slabs.
  {
    const cx = 0, cz = 41, tubes = [], blades = [], TAU = Math.PI * 2, steel = reflections.steel(new T.MeshStandardMaterial({ color: 0xc4c1ba, roughness: 0.3, metalness: 0.9 }), { tint: [.76, .735, .69], blur: .06, wave: 0, key: "tree" });
    const radius = h => { const P = [[0, 1.77], [.8, 1.5], [1.6, 1.26], [2.4, 1.08], [3.2, 1.0], [3.9, 1.05], [4.5, 1.28], [5.05, 1.75], [5.5, 2.4], [5.9, 3.12], [6.15, 3.6]]; let i = 0; while (i < P.length - 2 && P[i + 1][0] < h) i++; const [a, b] = [P[i], P[i + 1]]; return mix(a[1], b[1], clamp((h - a[0]) / (b[0] - a[0]))); };
    const y0 = .36;
    for (let k = 0; k < 30; k++) {
      const a = k / 30 * TAU, end = k % 3 ? 5.55 : 6.15, pts = Array.from({ length: 9 }, (_, i) => { const h = end * i / 8; return V(cx + Math.cos(a) * radius(h), y0 + h, cz + Math.sin(a) * radius(h)); });
      tubes.push(new T.TubeGeometry(new T.CatmullRomCurve3(pts), 18, .04, 7, false));
    }
    for (const h of [2.05, 2.2, 2.75, 2.92, 3.35, 3.7, 3.88, 4.35, 5.1, 5.95]) tubes.push(new T.TorusGeometry(radius(h) - (h < 5 ? .04 : 0), h > 5.5 ? .034 : .022, 6, 60).rotateX(Math.PI / 2).translate(cx, y0 + h, cz));
    // Blades swing on the hoop, so no two lie at quite the same angle.
    const r = hk.rng(311);
    for (let k = 0; k < 76; k++) {
      const a = k / 76 * TAU, tilt = .62 + (r() - .5) * .12, out = V(Math.cos(a), 0, Math.sin(a)), d = V(out.x * Math.cos(tilt), Math.sin(tilt), out.z * Math.cos(tilt)), side = V(-out.z, 0, out.x), hub = V(cx + out.x * 3.12, y0 + 5.97, cz + out.z * 3.12);
      const pos = [], p = (t, w) => { const q = hub.clone().addScaledVector(d, t).addScaledVector(side, w); pos.push(q.x, q.y, q.z); }, idx = [];
      for (const [t, w] of [[-1.15, .028], [1.35, .022], [1.4, .018], [1.55, .05], [1.68, .042], [1.86, .004]]) { p(t, -w); p(t, w); }
      for (let i = 0; i < 5; i++) { const q = i * 2; idx.push(q, q + 2, q + 1, q + 1, q + 2, q + 3); }
      const g = new T.BufferGeometry(); g.setAttribute("position", new T.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals(); blades.push(g);
      tubes.push(new T.CylinderGeometry(.024, .03, 2.5, 5, 1, true).applyQuaternion(new T.Quaternion().setFromUnitVectors(V(0, 1, 0), d)).translate(...hub.clone().addScaledVector(d, .1).toArray()));
    }
    add(merge(tubes), steel, "breathing_tree"); const blade = steel.clone(); blade.side = T.DoubleSide; blade.onBeforeCompile = steel.onBeforeCompile; blade.customProgramCacheKey = steel.customProgramCacheKey; add(merge(blades), blade, "breathing_blades");
    const pool = reflections.steel(new T.MeshStandardMaterial({ color: 0x0b0d0e, roughness: 0.2, metalness: 0.2 }), { tint: [.2, .215, .22], blur: .03, wave: .035, key: "pool" });
    const stone = new T.MeshStandardMaterial({ color: 0x37383a, roughness: 0.55, metalness: 0.05 });
    add(new T.LatheGeometry([[5.02, 0], [5.06, .04], [5.06, .34], [5.0, .38], [4.92, .37], [4.9, .33]].map(q => new T.Vector2(...q)), 72).translate(cx, G, cz), stone, "pool_rim");
    add(new T.RingGeometry(3.0, 4.95, 72, 1).rotateX(-Math.PI / 2).translate(cx, G + .345, cz), pool, "pool", false);
    add(new T.CircleGeometry(2.2, 48).rotateX(-Math.PI / 2).translate(cx, G + .3, cz), pool, "pool_inner", false);
    const slabs = [], glow = [], bridge = -Math.PI / 2 - .12;
    for (let k = 0; k < 30; k++) { const a = bridge + (k + .5) / 30 * TAU, w = 2.6 * TAU / 30 - .035; { const b = new T.BoxGeometry(.8, .1, w), q = b.attributes.position; for (let i = 0; i < q.count; i++) q.setZ(i, q.getZ(i) * (2.6 + q.getX(i)) / 2.6); slabs.push(b.rotateY(-a).translate(cx + Math.cos(a) * 2.6, G + .37, cz + Math.sin(a) * 2.6)); } glow.push(new T.BoxGeometry(.02, .025, w * .8).rotateY(-a).translate(cx + Math.cos(a) * 2.19, G + .33, cz + Math.sin(a) * 2.19)); }
    slabs.push(new T.BoxGeometry(1.95, .1, 1.0).rotateY(-bridge).translate(cx + Math.cos(bridge) * 4.0, G + .37, cz + Math.sin(bridge) * 4.0));
    add(merge(slabs), stone, "pool_slabs");
    const warm = new T.MeshBasicMaterial({ color: 0xffd9a0 });
    for (let k = 0; k < 9; k++) { const a = k / 9 * TAU, q = k ? .34 : 0; glow.push(new T.CylinderGeometry(.07, .07, .03, 10).translate(cx + Math.cos(a) * q, G + .33, cz + Math.sin(a) * q)); }
    add(merge(glow), warm, "pool_lights", false);
  }

  // ---- Golden trees: laminated timber limbs that curl outwards, set with sawn-off stubs.
  {
    const side = new T.MeshStandardMaterial({ color: 0xcdb193, roughness: 0.62, metalness: 0.05, vertexColors: true }), bars = [];
    const bar = (a, b, w0, w1, gold = true) => {
      const d = b.clone().sub(a), l = d.length(), g = new T.CylinderGeometry(w1 * .707, w0 * .707, l, 4, 1).toNonIndexed().rotateY(Math.PI / 4), q = new T.Quaternion().setFromUnitVectors(V(0, 1, 0), d.normalize()); g.computeVertexNormals();
      const n = g.attributes.normal, col = []; for (let i = 0; i < n.count; i++) { const cap = gold && n.getY(i) > .9, k = .82 + .2 * Math.abs(n.getX(i)); col.push(...(cap ? [1.7, 1.55, 1.2] : [k, k, k])); }
      g.setAttribute("color", new T.Float32BufferAttribute(col, 3)); bars.push(g.applyQuaternion(q).translate(...a.clone().addScaledVector(d, l / 2).toArray()));
    };
    // One limb curls over to the right; the others fan out to the left, each with stubs on its back.
    const tree = (x, z, h, turn, seed) => {
      const r = hk.rng(seed), cu = Math.cos(turn), su = Math.sin(turn), P = (u, v, w = 0, d = w * 2.1) => V(x + (cu * u - su * d) * h, .06 + v * h, z + (su * u + cu * d) * h);
      const g = .046 * h, tip = .036 * h;
      const arm = (pts, w0, w1, stubs, back) => {
        const c = new T.CatmullRomCurve3(pts), n = 10; let last = c.getPoint(0);
        for (let i = 1; i <= n; i++) { const q = c.getPoint(i / n), d = q.clone().sub(last).multiplyScalar(.08); bar(last, q.clone().add(d), mix(w0, w1, (i - 1) / n), mix(w0, w1, i / n), i === n); last = q; }
        for (let i = 0; i < stubs; i++) {
          const t = .34 + .62 * i / Math.max(1, stubs - 1), p = c.getPoint(t), tan = c.getTangent(t), u = tan.x * cu + tan.z * su, v = tan.y;
          // Perpendicular to the limb inside the plane of the fan, leaning towards its tip.
          const pu = -v * back + u * .55, pv = u * back + v * .55, d = V(cu * pu - su * (r() - .5) * .5, pv, su * pu + cu * (r() - .5) * .5).normalize(), l = h * (.1 + .05 * r());
          bar(p, p.clone().addScaledVector(d, l), tip * .95, tip * .85);
        }
      };
      arm([P(.05, 0), P(.03, .2), P(-.01, .4)], g * 1.1, g, 0, 1);
      arm([P(-.01, .36), P(.0, .58), P(.12, .8), P(.32, .92), P(.52, .95)], g, tip, 6, 1);
      arm([P(-.0, .44), P(-.06, .64, .03), P(-.18, .84, .05), P(-.24, 1.04, .06)], g * .85, tip, 5, -1);
      arm([P(-.0, .41), P(-.14, .58, -.04), P(-.34, .76, -.08), P(-.46, .98, -.1)], g * .85, tip, 6, -1);
      arm([P(-.0, .38), P(-.18, .5, .05), P(-.45, .64, .1), P(-.63, .86, .13)], g * .85, tip, 6, -1);
      arm([P(-.0, .36), P(-.2, .42, -.05), P(-.5, .5, -.1), P(-.72, .68, -.13)], g * .85, tip, 6, -1);
      arm([P(-.0, .34), P(-.2, .33, .06), P(-.46, .33, .12), P(-.68, .46, .15)], g * .8, tip, 5, -1);
    };
    tree(13.6, 37.8, 4.9, 2.36, 21); tree(9.0, 35.9, 3.4, 2.2, 22); tree(20.2, 34.2, 4.3, 2.0, 23);
    add(merge(bars), side, "golden_trees");
  }

  // ---- The long rounded stone block between garden and building, and small furniture.
  {
    const w = 11, d = 1.4, hgt = 1.95, rr = .3, s = new T.Shape(); s.moveTo(-w / 2 + rr, 0); s.lineTo(w / 2 - rr, 0); s.lineTo(w / 2, 0); s.lineTo(w / 2, hgt - rr); s.quadraticCurveTo(w / 2, hgt, w / 2 - rr, hgt); s.lineTo(-w / 2 + rr, hgt); s.quadraticCurveTo(-w / 2, hgt, -w / 2, hgt - rr); s.lineTo(-w / 2, 0);
    const m = paving(0xbdbbb5, [1.2, .7], 0); const g = new T.ExtrudeGeometry(s, { depth: d - .3, bevelEnabled: true, bevelThickness: .15, bevelSize: .12, bevelOffset: -.12, bevelSegments: 4, curveSegments: 6 }).translate(-17.9, G, 26.35); add(g, m, "stone_block");
  }
  const dark = new T.MeshStandardMaterial({ color: 0x3a4044, roughness: 0.55, metalness: 0.4 }); hk.satin(dark, .18);
  {
    const parts = [];
    for (const [x, z, h, n, y1 = G] of PLAN.lamps) {
      parts.push(new T.CylinderGeometry(.075, .085, h, 12).translate(x, y1 + h / 2, z), new T.CylinderGeometry(.088, .088, .05, 12).translate(x, y1 + h * .55, z), new T.CylinderGeometry(.14, .16, .1, 12).translate(x, y1 + .05, z));
      for (let k = 0; k < n; k++) { const a = k * 2.1 + x, yy = y1 + h - .25 - k * .5; parts.push(new T.BoxGeometry(.2, .04, .05).rotateY(-a).translate(x + Math.cos(a) * .15, yy, z + Math.sin(a) * .15), new T.CylinderGeometry(.09, .11, .22, 12).rotateZ(.9).rotateY(-a).translate(x + Math.cos(a) * .3, yy + .02, z + Math.sin(a) * .3)); }
    }
    add(merge(parts), dark, "lamps");
  }

  // ---- Lettering on the tall wall: copper-lit letters standing off the stone.
  const wallLine = B.map((p, i) => ({ p, i })).filter(q => q.p[0] < -28 && q.p[1] > 32 && q.p[1] < 47).sort((a, b) => a.p[1] - b.p[1]).map(q => q.p);
  const xAt = z => { let i = 0; while (i < wallLine.length - 2 && wallLine[i + 1][1] < z) i++; const [a, b] = [wallLine[i], wallLine[i + 1]]; return mix(a[0], b[0], clamp((z - a[1]) / (b[1] - a[1]))); };
  const sign = (zc, yc, w, h, W, H, paint, layers) => {
    const map = hk.canvas(W, H, paint); map.wrapS = T.ClampToEdgeWrapping;
    for (let k = 0; k < layers; k++) {
      const g = new T.PlaneGeometry(w, h, 12, 1), p = g.attributes.position;
      for (let i = 0; i < p.count; i++) { const z = zc + p.getX(i); p.setXYZ(i, xAt(z) - .012 - k * .014, yc + p.getY(i), z); }
      g.index.array.reverse(); g.computeVertexNormals();
      const last = k === layers - 1; add(g, new T.MeshStandardMaterial({ map, color: last ? 0xffffff : 0x9a6a3c, transparent: false, alphaTest: .5, roughness: .4, metalness: .35, side: T.DoubleSide, emissive: last ? 0x3a2410 : 0x000000 }), "sign", false);
    }
  };
  sign(37.8, 1.32, 4.1, .62, 1640, 248, (c, w, h) => { c.fillStyle = "#c98d58"; c.font = "600 214px 'Avenir Next','Helvetica Neue',Arial,sans-serif"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("The Henderson", w / 2, h * .52, w * .98); }, 4);
  sign(34.0, .5, 1.15, .4, 460, 160, (c, w, h) => { c.strokeStyle = c.fillStyle = "#d9a04e"; c.lineWidth = 13; c.strokeRect(w - 150, 10, 138, 138); c.font = "700 118px Arial,sans-serif"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("P", w - 81, 84); c.beginPath(); c.moveTo(250, 80); c.lineTo(90, 80); c.moveTo(142, 32); c.lineTo(90, 80); c.lineTo(142, 128); c.stroke(); }, 1);

  // ---- Street edge: kerb, a strip of carriageway, double yellow lines, bollards with chains.
  {
    // Walk the kerb in even steps; the closing side along the road by the bridge pier is included.
    const kerb = curveOpen(K, .8), asphalt = new T.MeshStandardMaterial({ color: 0x4d4e50, roughness: 0.95 });
    hk.shader(asphalt, "hd-asphalt-v1", `
      vec2 p=hkPos.xz;float fw=max(fwidth(p.x),fwidth(p.y));
      float g=mix(hkNoise(floor(p*90.)),.5,smoothstep(.004,.03,fw));
      float w=sin(p.x*.31+sin(p.y*.23))*sin(p.y*.27+sin(p.x*.19));
      outgoingLight*=(.86+.28*g)*(.96+.07*w);`);
    add(ribbon(kerb, [[.0, -.09], [.0, .02], [.02, .045], [.28, .045], [.3, .0]], true, () => 0), kerbMat, "kerb", false);
    add(ribbon(kerb, [[-4.7, -.085], [.02, -.085]], true), asphalt, "road", false);
    const yellow = new T.MeshStandardMaterial({ color: 0xc9a227, roughness: .8 }), white = new T.MeshStandardMaterial({ color: 0xcfd0cc, roughness: .8 });
    add(ribbon(kerb, [[-.36, -.08], [-.26, -.08]], true), yellow, "yellow_a", false); add(ribbon(kerb, [[-.58, -.08], [-.48, -.08]], true), yellow, "yellow_b", false);
    const dash = []; let run = 0;
    for (let i = 1; i < kerb.length; i++) { const [x, z] = kerb[i], [a, b] = kerb[i - 1], l = Math.hypot(x - a, z - b); run += l; if (z > 30 && run % 4 < 2) dash.push(ribbon([[a, b], [x, z]], [[-4.3, -.08], [-4.18, -.08]], false)); }
    add(merge(dash), white, "lane", false);

    const posts = [], chain = [], line = curveOpen(K, 1.5); let prev = null;
    for (let i = 0; i < line.length; i++) {
      const [x, z] = line[i], [a, b] = line[(i + 1) % line.length], l = Math.hypot(a - x, b - z) || 1, px = x - (b - z) / l * .5, pz = z + (a - x) / l * .5;
      const chained = z > 31 && x < 12 || z > 31 && x > 21, south = z < -28 && x < 6 && x > -26;
      if (!chained && !south) { prev = null; continue; }
      const h = south ? 1.05 : .92; posts.push(new T.CylinderGeometry(.045, .05, h, 10).translate(px, .03 + h / 2, pz), new T.SphereGeometry(.047, 10, 5, 0, 6.2832, 0, 1.5708).translate(px, .03 + h, pz));
      if (prev && chained) { const m = V((px + prev[0]) / 2, .5, (pz + prev[1]) / 2); chain.push(new T.TubeGeometry(new T.QuadraticBezierCurve3(V(prev[0], .84, prev[1]), m, V(px, .84, pz)), 7, .012, 4, false)); }
      prev = [px, pz];
    }
    add(merge(posts), stainlessMat, "bollards"); add(merge(chain), stainlessMat, "chains", false);

    // Road signs seen on the bend, and the pipes that carry them.
    const plate = (paint, w, h, x, yy, z, turn, round) => { const map = hk.canvas(256, Math.round(256 * h / w), paint); map.wrapS = T.ClampToEdgeWrapping; const m = add(new T.PlaneGeometry(w, h), new T.MeshStandardMaterial({ map, alphaTest: .5, roughness: .5, side: T.DoubleSide }), "road_sign"); m.position.set(x, yy, z); m.rotation.y = turn; return m; };
    const pipe = [], post = (x, z, h) => pipe.push(new T.CylinderGeometry(.038, .038, h, 10).translate(x, h / 2, z));
    post(-34.2, 40.6, 3.0); post(-32.9, 45.8, 2.7); post(-8.5, -32.3, 2.9);
    plate((c, w, h) => { c.fillStyle = "#c3202c"; c.beginPath(); c.moveTo(4, 6); c.lineTo(w - 4, 6); c.lineTo(w / 2, h - 4); c.fill(); c.fillStyle = "#f3f2ee"; c.beginPath(); c.moveTo(42, 28); c.lineTo(w - 42, 28); c.lineTo(w / 2, h - 46); c.fill(); c.fillStyle = "#222"; c.font = "700 34px Arial"; c.textAlign = "center"; c.fillText("GIVE", w / 2, 66); c.fillText("WAY", w / 2, 100); }, .72, .64, -34.25, 2.72, 40.6, -1.45);
    plate((c, w, h) => { c.fillStyle = "#1c62b0"; c.beginPath(); c.arc(w / 2, h / 2, 124, 0, 7); c.fill(); c.strokeStyle = "#fff"; c.lineWidth = 24; c.beginPath(); c.moveTo(190, 190); c.lineTo(76, 76); c.moveTo(76, 150); c.lineTo(76, 76); c.lineTo(150, 76); c.stroke(); }, .55, .55, -34.25, 2.1, 40.6, -1.45);
    const noStop = (c, w, h) => { c.fillStyle = "#efeee8"; c.fillRect(0, 0, w, h); c.fillStyle = "#e2b81c"; c.fillRect(0, 0, w, h * .4); c.fillStyle = "#1c4fa0"; c.beginPath(); c.arc(w / 2, h * .2, 48, 0, 7); c.fill(); c.strokeStyle = "#c3202c"; c.lineWidth = 11; c.stroke(); c.beginPath(); c.moveTo(w / 2 - 34, h * .2 - 34); c.lineTo(w / 2 + 34, h * .2 + 34); c.stroke(); c.fillStyle = "#222"; c.font = "700 40px Arial"; c.textAlign = "center"; c.fillText("上午 7 am", w / 2, h * .56); c.fillText("下午 7 pm", w / 2, h * .72); };
    plate(noStop, .5, .78, -32.95, 2.3, 45.8, -1.2); plate(noStop, .5, .78, -8.5, 2.5, -32.36, Math.PI);
    add(merge(pipe), dark, "sign_posts");

    // Guard rail on the south-west corner, and the planted verge beside the stairs (2025-08-27).
    const bend = line.filter(([x, z]) => z < -20 && x > 15), rail = bend.map(([x, z], i) => { const [a, b] = bend[Math.min(bend.length - 1, i + 1)], [c, d] = bend[Math.max(0, i - 1)], l = Math.hypot(a - c, b - d) || 1; return [x - (b - d) / l * .55, z + (a - c) / l * .55]; });
    if (rail.length > 2) { const g = ribbon(rail, [[-.02, .44], [-.05, .5], [-.02, .56], [.0, .6], [-.02, .64], [-.05, .7], [-.02, .76]], false), m = stainlessMat.clone(); m.onBeforeCompile = stainlessMat.onBeforeCompile; m.customProgramCacheKey = stainlessMat.customProgramCacheKey; m.side = T.DoubleSide; add(g, m, "guard_rail"); add(merge(rail.map(([x, z]) => new T.BoxGeometry(.08, .74, .08).translate(x, .37, z))), stainlessMat, "guard_posts"); }
    const verge = curve(PLAN.verge), r = plants.near("verge"); add(shape(verge, .05), moundMat, "verge", false);
    add(ribbon(verge, [[-.06, 0], [-.06, .12], [.06, .12], [.06, 0]], true), lipMatPlain(), "verge_kerb", false);
    for (let k = 0; k < 900; k++) { const x = -18.4 + (k % 75) * .28 + r() * .2, z = -33 + Math.floor(k / 75) * .2 + r() * .15; if (!inside(verge, x, z) || reach(verge, x, z) < .13 || r() < .45) continue; if (r() < .7) plants.clump(x, .04, z, "big", .62 + r() * .3, { count: 4, tint: [.8, .9, .8], seed: k }); else plants.fern(x, .06, z, .72, { seed: k }); }
    plants.broadleaf(-4.6, .04, -32, 5, { kind: "airy", spread: 3, base: .36, seed: 77 });
    plants.plant("verge");
  }
  function lipMatPlain() { return new T.MeshStandardMaterial({ map: lipTex, roughness: 0.7 }); }
  function curveOpen(points, step) {
    const out = [], n = points.length; for (let i = 0; i < n; i++) { const [a, b] = points[i], [c, d] = points[(i + 1) % n], l = Math.hypot(c - a, d - b), m = Math.max(1, Math.round(l / step)); for (let k = 0; k < m; k++) out.push([a + (c - a) * k / m, b + (d - b) * k / m]); }
    return out;
  }

  // Warm lights low in the planting at night.
  const night = new T.MeshBasicMaterial({ color: 0xffc878 }), dots = [];
  for (const [x, z, at] of [[-8.2, 33.4, topC], [-10.4, 35.4, topC], [-6.4, 31, topC], [-6, 48.6, topB], [-10.6, 46, topB], [-15.4, 44, topB], [7.8, 48.2, topA], [6.8, 51.6, topA]]) dots.push(new T.SphereGeometry(.07, 8, 6).translate(x, at(x, z).y + .12, z));
  nightGroup.add(new T.Mesh(merge(dots), night));
  return {};
};
