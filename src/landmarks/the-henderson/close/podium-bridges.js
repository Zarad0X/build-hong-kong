// The Henderson, close range: footbridges, the south stairs, the name box over the garden entrance,
// the portal leg with its discs and way signs. Lines follow OpenStreetMap ways 107361340, 1304800757-60 and
// 1194282629, corrected by photographs of 2025-03 to 2025-08. The round stair still mapped north of the
// name box (way 242113705) is gone in the photograph of 2025-03-28, so it is not modelled.
window.buildTheHendersonBridges = function(ctx) {
  const { T, hk, groups, shared, kit, m, rings, plain, put, box, bar, many, strip, steel, kitRound } = ctx;
  const { bridges, podium, plaza } = groups, { path, loft, Y } = kit;
  const paint = plain(0xe4e6e4, 0.5, 0.05), concreteTex = hk.canvas(1024, 1024, (c, w, h) => {
    // Smooth grey-brown coating: a few faint water marks and the joints, 3.3 m apart.
    const r = hk.rng(66); c.fillStyle = "#b3aaa0"; c.fillRect(0, 0, w, h);
    c.filter = "blur(5px)";
    for (let i = 0; i < 26; i++) { const x = r() * w, y = r() * h, l = 160 + r() * 420, q = c.createLinearGradient(0, y, 0, y + l), a = 0.03 + r() * 0.05; q.addColorStop(0, `rgba(70,58,46,${a})`); q.addColorStop(1, "rgba(70,58,46,0)"); c.fillStyle = q; c.fillRect(x, y, 3 + r() * 16, l); }
    c.filter = "none";
    for (let i = 0; i < 26000; i++) { c.fillStyle = r() < 0.5 ? "rgba(80,70,60,.05)" : "rgba(238,230,220,.06)"; c.fillRect(r() * w, r() * h, 1 + r() * 2, 1 + r() * 2); }
    c.strokeStyle = "rgba(60,52,44,.6)"; c.lineWidth = 3; c.strokeRect(0, 0, w, h);
  });
  concreteTex.wrapS = concreteTex.wrapT = T.RepeatWrapping; concreteTex.repeat.set(0.3, 0.3);
  const concrete = new T.MeshStandardMaterial({ map: concreteTex, color: 0xf2d9c6, roughness: 0.88, side: T.DoubleSide });
  // Texture coordinates in metres from the dominant face direction, for solids in cast concrete.
  const metres = geometry => {
    const g = geometry.index ? geometry.toNonIndexed() : geometry, p = g.attributes.position, uv = new Float32Array(p.count * 2), a = new T.Vector3(), b = new T.Vector3(), c = new T.Vector3();
    for (let i = 0; i < p.count; i += 3) {
      a.fromBufferAttribute(p, i); b.fromBufferAttribute(p, i + 1).sub(a); c.fromBufferAttribute(p, i + 2).sub(a);
      const n = b.cross(c), x = Math.abs(n.x), y = Math.abs(n.y), z = Math.abs(n.z);
      for (let k = i; k < i + 3; k++) { uv[k * 2] = x > z && x > y ? p.getZ(k) : p.getX(k); uv[k * 2 + 1] = y > x && y > z ? p.getZ(k) : p.getY(k); }
    }
    g.setAttribute("uv", new T.BufferAttribute(uv, 2)); return g;
  };
  const roofGlass = plain(0xcfdcdd, 0.25, 0.05, { transparent: true, opacity: 0.55 });

  // A covered footbridge: arched deck, railings of upright bars, posts and a thin roof.
  function covered(points, { width = 3, body = paint, roof = paint, every = 2.9, deep = 0.85, gaps = [], last = false }) {
    // gaps: [side, from, to] along the bridge where the railing stays open. last: a closed end with its own railing.
    const line = path(points, 0.7), end = line.at(-1).s, half = width / 2, us = line.map(p => p.s);
    const free = (k, s) => gaps.some(([g, a, b]) => g === k && s > a && s < b);
    const cap = (q, p, material) => put(loft(Array.from({ length: Math.floor(q.length / 2) }, (_, i) => [q[i], q[q.length - 1 - i]].map(([o, y]) => [p.x + p.nx * o, y, p.z + p.nz * o]))), material, bridges);
    const shape = q => { if (last) cap(q, line.at(-1), q[0][1] > 7 ? roof : body); return loft(line.map(p => q.map(([o, y]) => [p.x + p.nx * o, y, p.z + p.nz * o])), us); };
    const lo = Y.deck - deep;
    // The concrete deck has square arrises (each corner listed twice) and a narrower beam below.
    const hard = list => list.flatMap(p => [p, p]);
    if (body === concrete) put(shape(hard([[-half, Y.deck + 0.16], [-half, Y.deck - 0.34], [-half + 0.42, Y.deck - 0.42], [-half + 0.5, lo], [half - 0.5, lo], [half - 0.42, Y.deck - 0.42], [half, Y.deck - 0.34], [half, Y.deck + 0.16], [half - 0.16, Y.deck + 0.16], [half - 0.16, Y.deck + 0.02]])), body, bridges);
    else put(shape([[-half, Y.deck + 0.12], [-half - 0.05, Y.deck], [-half - 0.02, Y.deck - 0.3], [-half + 0.35, lo + 0.12], [-half + 0.9, lo], [half - 0.9, lo], [half - 0.35, lo + 0.12], [half + 0.02, Y.deck - 0.3], [half + 0.05, Y.deck], [half, Y.deck + 0.12], [half - 0.16, Y.deck + 0.12], [half - 0.16, Y.deck + 0.02]]), body, bridges);
    put(strip(line, half - 0.16, Y.deck + 0.02, -half, Y.deck + 0.02), m.deck, bridges);
    put(shape([[-half - 0.35, 8.36], [-half - 0.38, 8.46], [-half - 0.3, 8.56], [0, 8.68], [half + 0.3, 8.56], [half + 0.38, 8.46], [half + 0.35, 8.36], [0, 8.4], [-half - 0.35, 8.36]]), roof, bridges);
    if (roof !== paint) for (const o of [-half - 0.36, half + 0.36]) put(bar(line.filter((_, i) => i % 3 === 0 || i === line.length - 1).map(p => [p.x + p.nx * o, 8.46, p.z + p.nz * o]), 0.09), paint, bridges);
    const bars = [], posts = [];
    for (const k of [-1, 1]) {
      const o = k * (half - 0.08), at = (p, y) => [p.x + p.nx * o, y, p.z + p.nz * o];
      const pieces = []; let piece = [];
      for (const p of line) if (free(k, p.s)) { if (piece.length > 1) pieces.push(piece); piece = []; } else piece.push(p);
      if (piece.length > 1) pieces.push(piece);
      for (const y of [Y.deck + 0.26, Y.deck + 1.12]) for (const part of pieces) put(bar(part.filter((_, i) => i % 3 === 0 || i === part.length - 1).map(p => at(p, y)), y > 6.4 ? 0.04 : 0.025, y > 6.4 ? 6 : 4), paint, bridges);
      for (let s = 0.1; s < end; s += 0.135) { if (free(k, s)) continue; const j = line.findIndex(p => p.s >= s), a = line[Math.max(0, j - 1)], b = line[Math.max(1, j)], f = (s - a.s) / (b.s - a.s || 1); bars.push([a.x + (b.x - a.x) * f + a.nx * o, Y.deck + 0.69, a.z + (b.z - a.z) * f + a.nz * o]); }
      const n = Math.max(1, Math.round((end - 0.4) / every));
      for (let i = 0; i <= n; i++) { const p = line.reduce((q, v) => Math.abs(v.s - 0.2 - i / n * (end - 0.4)) < Math.abs(q.s - 0.2 - i / n * (end - 0.4)) ? v : q); posts.push([...at(p, 7.05), -Math.atan2(p.nz, p.nx)]); }
    }
    if (last) {
      const p = line.at(-1), at = (o, y) => [p.x + p.nx * o - p.nz * 0.08, y, p.z + p.nz * o + p.nx * 0.08];
      for (const y of [Y.deck + 0.26, Y.deck + 1.12]) put(bar([at(-half, y), at(0, y), at(half, y)], y > 6.4 ? 0.04 : 0.025), paint, bridges);
      for (let o = -half + 0.15; o < half; o += 0.135) bars.push(at(o, Y.deck + 0.69));
    }
    many(new T.CylinderGeometry(0.0156, 0.0156, 0.86, 3, 1, true), paint, bars, bridges);
    many(new T.BoxGeometry(0.16, 2.8, 0.13), paint, posts, bridges, true);
    // Light fittings under the deck and the roof.
    for (let s = 2; s < end - 1; s += 4.4) { const p = line.find(q => q.s >= s), turn = -Math.atan2(p.nz, p.nx); put(box(0.5, 0.1, 0.24, p.x, lo - 0.04, p.z, turn), paint, bridges, false); put(box(0.14, 0.05, 1.1, p.x, 8.37, p.z, turn), m.glow, bridges, false); }
    return line;
  }
  const pier = (x, z, r, top, material, cap = 0) => {
    put(new T.CylinderGeometry(r, r * 1.02, top, 28).translate(x, top / 2 + 0.02, z), material, bridges);
    if (cap) put(new T.CylinderGeometry(cap, r, 0.55, 28).translate(x, top - 0.27, z), material, bridges);
    put(new T.CylinderGeometry(r * 1.35, r * 1.4, 0.12, 28).translate(x, 0.07, z), ctx.granite(), bridges);
  };
  // Open stairs from the side of a bridge down to the pavement: two flights in direction [dx, dz] from [x, z].
  function descend(x, z, dx, dz, material, width = 2.1) {
    const rise = (Y.deck - 0.02) / 36, tread = 0.28, nose = [[-0.3, Y.deck + 0.02], [0, Y.deck + 0.02]], half = width / 2, bars = [];
    let a = 0, y = Y.deck;
    for (let i = 0; i < 36; i++) { if (i === 18) nose.push([a += 1.3, y]); nose.push([a, y -= rise]); nose.push([a += tread, y]); }
    const at = ([d, h], o) => [x + dx * d - dz * o, Math.max(0.02, h), z + dz * d + dx * o], flat = g => { const q = g.toNonIndexed(); q.computeVertexNormals(); return q; };
    put(flat(loft(nose.map(p => [at(p, -half), at(p, half)]))), m.deck, bridges);
    const slope = [[-0.3, Y.deck], [0, Y.deck], [18 * tread, Y.deck / 2], [18 * tread + 1.3, Y.deck / 2], [a, 0.02]];
    put(flat(loft(slope.map(([d, h]) => [at([d, h - 0.4], -half), at([d, h - 0.4], half)]))), material, bridges);
    for (const o of [-half, half]) {
      put(flat(loft(slope.map(([d, h]) => [[0.2, -0.06], [0.2, 0.06], [-0.42, 0.06], [-0.42, -0.06], [0.2, -0.06]].map(([up, off]) => at([d, h + up], o + off))))), material, bridges);
      for (const [up, r] of [[1.12, 0.04], [0.32, 0.025]]) for (let i = 1; i < slope.length; i++) put(new T.TubeGeometry(new T.LineCurve3(...[slope[i - 1], slope[i]].map(([d, h]) => new T.Vector3(...at([d, h + up], o)))), 1, r, 5, false), paint, bridges);
      for (let d = 0.05; d < a; d += 0.16) { const i = slope.findIndex(p => p[0] >= d), [d0, h0] = slope[i - 1], [d1, h1] = slope[i]; bars.push(at([d, h0 + (h1 - h0) * (d - d0) / (d1 - d0) + 0.7], o)); }
    }
    many(new T.CylinderGeometry(0.0156, 0.0156, 0.84, 3, 1, true), paint, bars, bridges);
    const mid = at([18 * tread + 0.65, 0], 0); put(box(0.5, Y.deck / 2 - 0.4, 0.5, mid[0], Y.deck / 4 - 0.2, mid[2]), material, bridges);
  }
  // The white bridge to Chater Garden, west of the name box; it ends beyond Murray Road, where stairs go down.
  covered([[15.3, 27.7], [20, 27.7], [25.4, 28.2], [31.5, 29.9], [38.6, 32.1]], { deep: 0.95, last: true, gaps: [[1, 21.5, 23.8]] });
  descend(37.0, 33.05, -0.05, 0.9987, paint);
  pier(17.7, 27.7, 0.5, 4.75, paint); pier(25.6, 28.2, 0.5, 4.75, paint); pier(37.4, 31.75, 0.5, 4.75, paint);
  // The older concrete bridge south-west, on fluted round piers, and the arm that crosses Murray Road to its stairs.
  covered([[22.55, -24.9], [24.4, -28.4], [26.2, -32.2], [26.7, -33.2]], { width: 3.1, body: concrete, roof: roofGlass, deep: 1.05 });
  covered([[-2.5, -26.35], [6.6, -33.3], [9, -34.6], [13, -34.95], [22, -34.75], [29.6, -34.6], [38.7, -36.6], [47.6, -39.9]], { width: 2.9, body: concrete, roof: concrete, deep: 1.05, last: true, gaps: [[1, 30.6, 34.0], [1, 52.3, 54.7]] });
  descend(46.5, -38.05, -0.05, 0.9987, concrete);
  const pierMat = new T.MeshStandardMaterial({ map: concreteTex, color: 0xe6d6cb, roughness: 0.9 });
  hk.shader(pierMat, "hd-pier", `
    // Rain has washed rust and dirt down some of the flutes.
    vec2 pc=floor(vMapUv.x*24.+vec2(0.,7.));float pr=hkNoise(vec2(pc.x,3.));
    outgoingLight*=mix(vec3(1.),vec3(.80,.66,.56),step(.62,pr)*smoothstep(4.7,1.2,hkPos.y+pr*2.4)*.55);
    outgoingLight*=.94+.06*smoothstep(0.,.7,hkPos.y);`);
  const fluted = (x, z, top) => {
    const n = 144, rows = [0, 1].map(f => Array.from({ length: n + 1 }, (_, i) => { const a = i / n * Math.PI * 2, q = 0.7 * (1 - 0.13 * (1 - Math.abs(Math.sin(a * 12))) ** 1.6); return [x + Math.cos(a) * q, top * f + 0.02, z + Math.sin(a) * q]; }));
    const g = loft(rows, null, true), uv = g.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, (i % (n + 1)) / n, rows[Math.floor(i / (n + 1))][0][1] / 4);
    put(g, pierMat, bridges);
  };
  fluted(23.1, -25.9, 4.62); fluted(27.2, -36.2, 4.62); fluted(9.4, -36.4, 4.62); fluted(38.9, -36.75, 4.62); fluted(46.4, -39.45, 4.62);
  for (const [x, z] of [[27.2, -35.6], [9.4, -35.7]]) put(metres(box(1.5, 0.5, 3.1, x, 4.38, z)), concrete, bridges);
  // Plain posts where the stainless walkway runs on over the east drive.
  const post = steel("post", 9, [], { tint: [0.5, 0.5, 0.5] });
  for (const [x, z, w] of [[-42.2, 19.3, 0.9], [-30.6, 19.3, 0.9], [-35.7, -23.9, 0.8], [-27.6, -20.1, 0.9], [19.1, -19.2, 0.62]])
    put(new T.ExtrudeGeometry(kitRound(w, w * 0.8, 0.16), { depth: 4.6, bevelEnabled: false, curveSegments: 4 }).rotateX(-Math.PI / 2).translate(x, 0.02, z), post, bridges);

  // ---- South stairs: a flight, a landing, a second flight and the upper landing; mint railings
  {
    const mint = plain(0x9fc9c0, 0.45, 0.15), side = plain(0xcfcdc6, 0.6, 0, { emissive: 0x4a4741, emissiveIntensity: 0.4 }), line = plain(0x8c9598, 0.6), z = -26.35, half = 1.15, rise = (Y.deck - 0.02) / 36, tread = 0.29;
    let x = 14.6, y = 0.02; const nose = [[x, y]], under = [];
    const steps = [], flight = n => { for (let i = 0; i < n; i++) { y += rise; steps.push([x - tread / 2, y - rise / 2, z]); x -= tread; nose.push([x, y]); } };
    flight(14); x -= 1.7; nose.push([x, y]); flight(14); x -= 1.7; nose.push([x, y]); flight(8);
    const top = x; nose.push([-3.6, y]);
    many(new T.BoxGeometry(tread + 0.02, rise, half * 2), concrete, steps, bridges, true);
    const shape = new T.Shape(); shape.moveTo(14.9, 0.02); nose.forEach(([a, b]) => shape.lineTo(a, b - 0.05));
    shape.lineTo(-3.6, Y.deck - 0.5); [...nose].reverse().slice(1).forEach(([a, b]) => shape.lineTo(a - 0.25, Math.max(0.02, b - 0.55))); shape.closePath();
    put(metres(new T.ExtrudeGeometry(shape, { depth: half * 2 - 0.24, bevelEnabled: false }).translate(0, 0, z - half + 0.12)), concrete, bridges);
    // Off-white paint: rain marks that run straight down and a little shade between the flights.
    hk.shader(side, "hd-stringer", `
      float fl=fract(hkPos.x*2.6),id=floor(hkPos.x*2.6),mark=step(.55,hkNoise(vec2(id,4.)))*smoothstep(.5,.1,abs(fl-.5))*(.4+.6*hkNoise(vec2(id,9.)));
      outgoingLight=mix(vec3(dot(outgoingLight,vec3(.3,.5,.2)))*vec3(1.01,1.,.965),outgoingLight,.15)*(1.-.16*mark)*(.9+.1*sin(hkPos.y*1.7+hkPos.x*.92));`);
    // Stringers stand a little above the treads.
    for (const k of [-1, 1]) {
      const zz = z + k * half;
      put(loft(nose.map(([a, b]) => [[a, b + 0.14, zz - k * 0.06], [a, b + 0.14, zz + k * 0.06], [a - 0.1, Math.max(0.02, b - 0.42), zz + k * 0.06], [a - 0.1, Math.max(0.02, b - 0.42), zz - k * 0.06], [a, b + 0.14, zz - k * 0.06]].flatMap(p => [p, p]))), side, bridges);
      // Shadow lines along both arrises of the stringer.
      for (const dy of [0.1, -0.36]) put(new T.TubeGeometry(new T.CatmullRomCurve3(nose.map(([a, b]) => new T.Vector3(a - (dy < 0 ? 0.1 : 0), Math.max(0.06, b + dy), zz + k * 0.06)), false, "centripetal"), nose.length, 0.009, 4, false), line, bridges);
      for (const [dy, r] of [[1.12, 0.032], [0.28, 0.02]]) put(new T.TubeGeometry(new T.CatmullRomCurve3(nose.map(([a, b]) => new T.Vector3(a, b + dy, zz)), false, "centripetal"), nose.length, r, 6, false), mint, bridges);
      put(new T.TubeGeometry(new T.CatmullRomCurve3(nose.map(([a, b]) => new T.Vector3(a, b + 0.92, zz - k * 0.1)), false, "centripetal"), nose.length, 0.026, 6, false), mint, bridges);
      const bars = [], posts = [];
      for (let i = 0; i + 1 < nose.length; i++) { const [a, b] = nose[i], [c, d] = nose[i + 1], n = Math.max(1, Math.round((a - c) / 0.145)); for (let j = 0; j < n; j++) bars.push([a + (c - a) * (j + 0.5) / n, b + (d - b) * (j + 0.5) / n + 0.7, zz]); if (i % 5 === 0) posts.push([a, b + 0.58, zz]); }
      many(new T.CylinderGeometry(0.0127, 0.0127, 0.84, 4, 1, true).rotateY(Math.PI / 4), mint, bars, bridges); many(new T.BoxGeometry(0.05, 1.12, 0.05), mint, posts, bridges);
    }
    // Slim supports, a pale ribbed screen under the first landing and raked granite walls that stop short of them (2025-08-27).
    for (const [a, h] of [[4.0, 3.4], [-1.9, 4.9]]) put(metres(box(0.45, h, half * 1.5, a, h / 2 + 0.02, z)), concrete, bridges);
    put(loft(Array.from({ length: 121 }, (_, i) => { const a = 10.9 - i / 120 * 2.5, w = 0.05 * Math.min(1, Math.max(0, Math.sin(i / 120 * Math.PI * 14) * 2 + 0.6)); return [0.02, 1.6].map(b => [a, b, z - 0.62 - w + b * 0.09]); })), plain(0xecebe6, 0.7), bridges);
    const raked = ctx.granite().clone(); raked.color.set(0xe9e4da); raked.side = T.DoubleSide;
    hk.shader(raked, "hd-raked", `outgoingLight=mix(vec3(dot(outgoingLight,vec3(.3,.5,.2)))*vec3(1.015,1.,.955),outgoingLight,.2);
      float rw=max(fwidth(hkPos.y),1e-4),rh=abs(fract(hkPos.y/.4+.5)-.5)*.4,rx=(hkPos.x+mod(floor(hkPos.y/.4),2.)*.6)/1.2;
      outgoingLight*=1.-.6*(1.-smoothstep(.004,.004+rw,min(rh,abs(fract(rx)-.5)*1.2)))*min(1.,.01/rw);`);
    for (const [x0, x1, h, bow] of [[7.9, 4.5, 1.55, 0.3], [3.5, -1.4, 1.65, 0.45], [-2.4, -6.4, 1.75, 0.4]]) {
      const n = 18;
      put(loft(Array.from({ length: n + 1 }, (_, i) => {
        const f = i / n, a = x0 + (x1 - x0) * f, b = z - 0.2 + bow * Math.sin(f * Math.PI) * 0.6, e = Math.min(1, Math.min(f, 1 - f) * n / 4), top = h * (0.86 + 0.14 * Math.sqrt(1 - (1 - e) ** 2)), q = 0.32 / h;
        return [[b - 0.1, 0.02], [b - 0.1 + top * q, top - 0.09], [b - 0.05 + top * q, top - 0.02], [b + 0.05 + top * q, top], [b + 0.5 + top * q, top], [b + 0.62 + top * q, top - 0.06], [b + 0.75, 0.02]].map(([c, y]) => [a, y, c]);
      }), Array.from({ length: n + 1 }, (_, i) => Math.abs(x1 - x0) * i / n)), raked, bridges);
      for (const a of [x0, x1]) put(new T.ShapeGeometry(new T.Shape([[0.1, 0.02], [-0.24, h * 0.86], [-0.78, h * 0.86], [-0.95, 0.02]].map(q => new T.Vector2(...q)))).rotateY(Math.PI / 2).translate(a, 0, z - 0.2), raked, bridges);
    }
    many(new T.BoxGeometry(0.05, 1.12, 0.05), mint, [[-3.55, Y.deck + 0.56, z - half], [-3.55, Y.deck + 0.56, z], [-3.55, Y.deck + 0.56, z + half]], bridges);
    put(box(0.05, 0.05, half * 2, -3.55, Y.deck + 1.12, z), mint, bridges); put(box(0.05, 0.05, half * 2, -3.55, Y.deck + 0.3, z), mint, bridges);
    void top; void under;
  }

  // ---- The name box over the garden entrance, on dark round columns (2025-05-14; faces north and east)
  const taupe = plain(0x807b76, 0.5, 0.25), low = plain(0x6a6662, 0.5, 0.25);
  const bx = [3.9, 15.4], bz = [26.0, 28.9], by = [4.55, 9.05];
  // Its western end is a room, open to the white bridge and to the neck from the walkway.
  const plate = (y0, y1) => put(new T.ExtrudeGeometry(kitRound(bx[1] - bx[0], bz[1] - bz[0], 0.12), { depth: y1 - y0, bevelEnabled: false, curveSegments: 3 }).rotateX(-Math.PI / 2).translate((bx[0] + bx[1]) / 2, y0, (bz[0] + bz[1]) / 2), taupe);
  plate(by[0] + 0.75, Y.deck); plate(8.72, by[1] + 0.03);
  {
    const [x0, x1] = bx, [z0, z1] = bz, w = new T.Shape(), k = 0.12, p = (x, z) => [x, -z];
    w.moveTo(...p(x0 + k, z0)); w.lineTo(...p(11.7, z0)); w.lineTo(...p(11.7, z1 - 0.2)); w.lineTo(...p(x1, z1 - 0.2)); w.lineTo(...p(x1, z1 - k)); w.quadraticCurveTo(...p(x1, z1), ...p(x1 - k, z1));
    w.lineTo(...p(x0 + k, z1)); w.quadraticCurveTo(...p(x0, z1), ...p(x0, z1 - k)); w.lineTo(...p(x0, z0 + k)); w.quadraticCurveTo(...p(x0, z0), ...p(x0 + k, z0));
    put(new T.ExtrudeGeometry(w, { depth: 8.72 - Y.deck, bevelEnabled: false, curveSegments: 3 }).rotateX(-Math.PI / 2).translate(0, Y.deck, 0), taupe);
    put(loft([z0, z1 - 0.21].map(z => [[11.71, Y.deck, z], [11.71, 8.7, z]]), [0, 2.7]), m.lining);
    put(loft([11.71, x1].map(x => [[x, Y.deck, z1 - 0.21], [x, 8.7, z1 - 0.21]]), [2.7, 6.4]), m.lining);
    put(box(x1 - 11.7, 0.02, z1 - z0, (x1 + 11.7) / 2, Y.deck + 0.012, (z0 + z1) / 2), m.deck);
    put(loft([11.7, x1].map(x => [[x, 8.7, z0], [x, 8.7, z1]]), [0, 3.7]), m.ceiling);
    for (const x of [12.7, 14.4]) put(box(0.09, 0.02, 0.75, x, 8.69, 27.4), m.glow);
  }
  put(box(bx[1] - bx[0] - 0.1, 0.72, bz[1] - bz[0] - 0.1, (bx[0] + bx[1]) / 2, by[0] + 0.36, (bz[0] + bz[1]) / 2), low);
  put(box(bx[1] - bx[0] - 0.02, 0.025, bz[1] - bz[0] + 0.02, (bx[0] + bx[1]) / 2, by[0] + 0.735, (bz[0] + bz[1]) / 2), m.dark);
  // Its lined underside with downlights.
  put(box(bx[1] - bx[0] - 0.3, 0.03, bz[1] - bz[0] - 0.3, (bx[0] + bx[1]) / 2, by[0] - 0.02, (bz[0] + bz[1]) / 2), plain(0x8b8782, 0.6, 0, { emissive: 0x4a4641, emissiveIntensity: 0.6 }));
  many(new T.CylinderGeometry(0.08, 0.08, 0.02, 12), m.glow, [5.3, 8.4, 11, 14].flatMap(x => [26.7, 28.2].map(z => [x, by[0] - 0.045, z])));
  for (const x of [7.75, 11.55]) for (const z of bz) put(box(0.015, 3.72, 0.02, x, 7.2, z), low);
  for (const x of [7.3, 12.6]) put(new T.CylinderGeometry(0.46, 0.46, 4.6, 28).translate(x, 2.3, 27.4), plain(0x6f6d69, 0.55, 0.15));
  // The neck from the walkway's mouth into the box. It starts on the walkway's outer skin and never enters it.
  {
    const { line, S, half } = rings.north, from = S(12.35, 20) - 0.1, to = S(14.75, 19) + 0.1;
    const start = u => {
      const s = from + (to - from) * u, p = line.reduce((a, b) => Math.abs(b.s - s) < Math.abs(a.s - s) ? b : a), o = half(p.s) - 0.05, d = s - p.s;
      return [p.x + p.nx * o + d * p.nz, p.z + p.nz * o - d * p.nx];
    };
    const at = (u, v, y) => { const [x, z] = start(u), f = v * v * (3 - 2 * v); return [x + (12.1 + 3.1 * u - x) * f, y, z + (bz[0] + 0.04 - z) * v]; };
    const side = (u, y0, y1) => loft(Array.from({ length: 9 }, (_, i) => [at(u, i / 8, y0), at(u, i / 8, y1)]), Array.from({ length: 9 }, (_, i) => i / 8 * 5.2));
    const flat = (y, a, b, back = 0) => loft(Array.from({ length: 7 }, (_, i) => Array.from({ length: 7 }, (_, k) => at(a + (b - a) * i / 6, k / 6 * (1 + back) - back, y))), Array.from({ length: 7 }, (_, i) => i * 0.5));
    for (const u of [0, 1]) put(side(u, 5.3, 9.02), taupe);
    for (const y of [5.3, 9.02]) put(flat(y, 0, 1), taupe);
    for (const u of [0.05, 0.95]) put(side(u, Y.deck, 8.7), m.lining);
    put(flat(Y.deck + 0.01, 0.05, 0.95, 0.07), m.deck); put(flat(8.7, 0.05, 0.95), m.ceiling);
    for (const v of [0.3, 0.75]) { const [x, , z] = at(0.5, v, 0); put(box(0.09, 0.02, 0.75, x, 8.69, z), m.glow); }
  }
  const lettering = (text, w, h, size, colour, paintMore) => hk.canvas(w, h, c => {
    c.clearRect(0, 0, w, h); c.fillStyle = colour; c.textAlign = "center"; c.textBaseline = "middle"; c.font = `400 ${size}px "Avenir Next", "Helvetica Neue", Arial, sans-serif`;
    if ("letterSpacing" in c) c.letterSpacing = Math.round(size * 0.045) + "px";
    c.fillText(text, w / 2, h / 2); if (paintMore) paintMore(c, w, h);
  });
  // Letters with real thickness where the shared builder is loaded, else a painted plane.
  const letters = shared.lettering ? null : lettering("The Henderson", 1024, 192, 132, "#fbf8f2");
  const nameMat = letters && new T.MeshStandardMaterial({ map: letters, transparent: true, depthWrite: false, emissive: 0xffffff, emissiveMap: letters, emissiveIntensity: 0.55, polygonOffset: true, polygonOffsetFactor: -2 });
  for (const [h, W, x, z, turn] of [[0.42, 3.75, 9.0, bz[1] + 0.035, 0], [0.25, 2.2, bx[0] - 0.035, 27.45, -Math.PI / 2]]) {
    const sign = letters ? new T.Mesh(new T.PlaneGeometry(W, W * 0.1875).translate(0, h / 2, 0.01), nameMat) : shared.lettering(h, { color: 0xf6f3ec, glow: false, depth: 0.03 });
    sign.position.set(x, 7.35 - h / 2, z); sign.rotation.y = turn; podium.add(sign);
  }

  // ---- Way signs etched into the leg of the portal, which is part of the walkway's skin (podium.js)
  const icons = hk.canvas(512, 1024, (c, w, h) => {
    c.clearRect(0, 0, w, h); c.strokeStyle = c.fillStyle = "rgba(244,244,240,.95)"; c.lineWidth = 11; c.lineJoin = c.lineCap = "round";
    const arrow = (x, y, s, flip = 1) => { c.beginPath(); c.moveTo(x, y + 74 * s * flip); c.lineTo(x, y - 74 * s * flip); c.moveTo(x - 46 * s, y - 26 * s * flip); c.lineTo(x, y - 74 * s * flip); c.lineTo(x + 46 * s, y - 26 * s * flip); c.stroke(); };
    const car = (x, y, taxi) => {
      c.beginPath(); c.moveTo(x - 66, y + 40); c.lineTo(x - 66, y); c.lineTo(x - 42, y - 44); c.lineTo(x + 42, y - 44); c.lineTo(x + 66, y); c.lineTo(x + 66, y + 40); c.closePath(); c.moveTo(x - 60, y); c.lineTo(x + 60, y); c.stroke();
      for (const k of [-38, 38]) { c.beginPath(); c.arc(x + k, y + 20, 9, 0, 7); c.fill(); c.fillRect(x + k - 13, y + 42, 26, 20); }
      if (taxi) c.fillRect(x - 24, y - 66, 48, 15);
    };
    arrow(150, 640, 1); c.globalAlpha = 0.6; arrow(330, 612, 0.62, -1); arrow(400, 612, 0.62); c.globalAlpha = 1; car(150, 800, false); c.globalAlpha = 0.65; car(368, 800, true);
    // Etched marks higher up: a ring and a triangle.
    c.globalAlpha = 0.22; c.lineWidth = 16; c.beginPath(); c.arc(130, 130, 72, 0, 7); c.stroke(); c.beginPath(); c.moveTo(130, 330); c.lineTo(214, 470); c.lineTo(46, 470); c.closePath(); c.stroke();
  });
  const iconMat = new T.MeshBasicMaterial({ map: icons, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 });
  const foot = rings.north.line.reduce((a, b) => Math.abs(b.x + 18.2) < Math.abs(a.x + 18.2) ? b : a);
  const iconMesh = new T.Mesh(new T.PlaneGeometry(1.25, 2.5), iconMat); iconMesh.position.set(...rings.north.sign); iconMesh.rotation.y = Math.atan2(foot.nx, foot.nz); podium.add(iconMesh);
  // Behind it: the black glass entrance to the lifts and the car park, a solid block with rounded corners under a
  // polished rounded hood. It closes the corner between the green wall and the lobby.
  const night = steel("night", 1.4, [], { tint: [0.13, 0.135, 0.145], blur: 0.05 });
  const slab = (w, d, r, y0, y1, bevel, material, x = -17.05, z = 15.35) => put(new T.ExtrudeGeometry(kitRound(w - bevel * 2, d - bevel * 2, Math.max(0.05, r - bevel)), { depth: y1 - y0 - bevel * 2, bevelEnabled: bevel > 0, bevelSize: bevel, bevelThickness: bevel, bevelSegments: 8, curveSegments: 12 }).rotateX(-Math.PI / 2).translate(x, y0 + bevel, z), material);
  slab(6.3, 4.9, 0.55, 0.02, 3.6, 0, night); 
  {
    const rows = Array.from({ length: 65 }, (_, i) => {
      const t = Math.min(3.9999, i / 16), q = Math.floor(t), a = t * Math.PI / 2, sx = q === 0 || q === 3 ? 1 : -1, sz = q < 2 ? 1 : -1;
      return [[-1.6, 0], [0, 0], ...Array.from({ length: 15 }, (_, k) => { const b = Math.PI * k / 14; return [0.52 * Math.sin(b), 0.52 * (1 - Math.cos(b))]; }), [-1.6, 1.04]].map(([o, y]) => [-17.05 + sx * 2.35 + Math.cos(a) * Math.max(0.02, 0.6 + o), 4.6 - y, 15.35 + sz * 1.7 + Math.sin(a) * Math.max(0.02, 0.6 + o)]);
    });
    rows.push(rows[0]);
    put(loft(rows), m.lip);
    for (const y of [4.6, 3.56]) put(new T.PlaneGeometry(4.76, 3.46).rotateX(y > 4 ? -Math.PI / 2 : Math.PI / 2).translate(-17.05, y, 15.35), m.lip);
  }
  // The corner under the ledge of the green wall, solid down to the ground.
  // Its depth offset outweighs that of the light strip on the lobby floor behind, which showed through at a low angle.
  const corner = steel("night", 1.4, [], { tint: [0.13, 0.135, 0.145], blur: 0.05 }); corner.polygonOffset = true; corner.polygonOffsetFactor = corner.polygonOffsetUnits = -12;
  slab(1.4, 4.6, 0.12, 0.02, 2.62, 0, corner, -19.1, 10.85);
  for (const x of [-19.2, -17.9, -16.6, -15.3]) put(box(0.05, 3.3, 0.04, x, 1.7, 17.815), m.dark);
  put(box(0.03, 1.1, 0.05, -16.72, 1.25, 17.86), m.bronze); put(box(0.03, 1.1, 0.05, -16.48, 1.25, 17.86), m.bronze);
  many(new T.BoxGeometry(0.75, 0.02, 0.09), m.glow, [[-18.6, 4.49, 18.6], [-15.6, 4.49, 18.6]]);
  // The directory as photographed on 2025-05-14.
  const board = lettering("", 512, 1024, 44, "#ece6d8", (c, w) => {
    c.fillStyle = c.strokeStyle = "rgba(236,230,216,.45)"; c.lineWidth = 3; c.beginPath(); c.moveTo(40, 40); c.lineTo(380, 40); c.quadraticCurveTo(480, 60, 480, 190); c.lineTo(480, 1010); c.stroke();
    c.font = "400 54px 'Avenir Next', Arial, sans-serif"; c.fillText("The Henderson", w / 2, 170); c.fillRect(80, 226, w - 160, 2);
    [["5", "餐飲", "Food & Beverage"], ["3", "辦公大堂", "Office Lobby"], ["1", "行人天橋", "Pedestrian Footbridge"]].forEach(([n, zh, en], i) => {
      const y = 330 + i * 230; c.fillStyle = "rgba(236,230,216,.45)"; c.font = "400 38px 'Avenir Next', Arial, sans-serif"; c.fillText(n, w / 2, y);
      c.fillStyle = "#ece6d8"; c.font = "500 38px 'PingFang TC', sans-serif"; c.fillText(zh, w / 2, y + 74); c.font = "400 34px 'Avenir Next', Arial, sans-serif"; c.fillText(en, w / 2, y + 122);
    });
  });
  const boardMesh = new T.Mesh(new T.PlaneGeometry(1.1, 2.2), new T.MeshBasicMaterial({ map: board, transparent: true, depthWrite: false })); boardMesh.position.set(-18.55, 1.6, 17.86); podium.add(boardMesh);
  // Small champagne discs in diagonal rows, two on each silver bar, close below the belly (2025-05-14).
  {
    const discs = [], stems = [], ribbed = hk.canvas(128, 128, c => {
      c.fillStyle = "#e6ddcc"; c.fillRect(0, 0, 128, 128);
      for (let q = 6; q < 64; q += 6) { c.strokeStyle = "rgba(96,84,66,.5)"; c.lineWidth = 2; c.beginPath(); c.arc(64, 64, q, 0, 7); c.stroke(); }
    });
    for (let i = 0; i < 9; i++) for (let j = 0; j < 7; j++) {
      const x = -21.6 - i * 0.68 - j * 0.3, z = 20.75 - j * 0.42 + 0.12 * Math.sin(i * 0.9);
      if (z < 17.95 || (i > 6 && j < i - 6) || (i < 1 && j > 4)) continue;
      stems.push([x, 4.27, z]); discs.push([x - 0.15, 4.12, z], [x + 0.15, 4.42, z]);
    }
    many(new T.CylinderGeometry(0.155, 0.155, 0.02, 13), plain(0xf2ecdf, 0.35, 0.35, { map: ribbed, emissive: 0x7c7260, emissiveIntensity: 0.75 }), discs, bridges, true);
    many(new T.BoxGeometry(0.035, 0.44, 0.014).rotateZ(-Math.PI / 4), plain(0xb9bcbe, 0.35, 0.6), stems, bridges);
    many(new T.CylinderGeometry(0.012, 0.012, 0.26, 4, 1, true), plain(0xb9bcbe, 0.35, 0.6), stems.map(([x, , z]) => [x, 4.4, z]), bridges);
  }
  // Low stainless canopy over the steps beside the north-east column (2025-08-27, two views).
  {
    const line = path([[-17.6, 24.2], [-14, 24.4], [-11.4, 24.6], [-10.5, 24.65]], 0.35), end = line.at(-1).s;
    const row = (p, x, z, tx, tz, y, nose) => Array.from({ length: 29 }, (_, k) => { const a = k / 28 * Math.PI * 2, e = 0.6, c = Math.sign(Math.cos(a)) * Math.abs(Math.cos(a)) ** e, s = Math.sign(Math.sin(a)) * Math.abs(Math.sin(a)) ** e; return [x + p.nx * c * 1.05 + tx * s * 0.2, y + s * nose, z + p.nz * c * 1.05 + tz * s * 0.2]; });
    const rows = line.filter(p => p.s < end - 0.75).map(p => row(p, p.x, p.z, 0, 0, 2.45, 0.2)), q = line.at(-1);
    for (let i = 0; i <= 8; i++) { const a = i / 8 * Math.PI / 2, x = q.x - 0.7 + Math.sin(a) * 0.7, y = 2.45 - 0.7 + Math.cos(a) * 0.7; rows.push(row(q, x, q.z, Math.sin(a), 0, y, 0.2 * Math.cos(a) + 0.02)); }
    rows.push(row(q, q.x, q.z, 1, 0, 0.04, 0.02));
    const open = rows[0], mid = [open[0][0], 2.45, 24.2]; // rounded eastern end
    for (let i = 1; i <= 8; i++) { const a = i / 8 * Math.PI / 2, f = Math.cos(a), e = 0.85 + 0.15 * f; rows.unshift(open.map(([x, y, z]) => [x - 0.3 * Math.sin(a), mid[1] + (y - mid[1]) * f, mid[2] + (z - mid[2]) * (i === 8 ? 0.8 : e)])); }
    put(loft(rows), m.lip);
    put(box(6.1, 2.35, 0.32, -14.25, 1.19, 23.45), night);
    for (const z of [23.7, 25.2]) { put(bar([[-17.8, 0.95, z], [-15.6, 0.95, z], [-13, 0.95, z]], 0.028), m.bronze); for (const x of [-17.7, -15.6, -13.2]) put(box(0.04, 0.95, 0.04, x, 0.49, z), m.bronze); }
  }
  return { setNight(isNight) { if (nameMat) nameMat.emissiveIntensity = isNight ? 1.5 : 0.55; } };
};
