// The Henderson, close range: planting around the ground floor (2024-09, 2025-05-14, 2025-08-27).
// Tree ferns, bird's nest ferns, trailing creeper, clipped cone trees, the green wall and the granite
// planter with the name. Fronds and leaves are painted on one atlas and carried by bent cards.
window.buildTheHendersonPodiumPlanting = function(ctx) {
  const { T, hk, groups, math, kit, m, plain, put, box, bar, many, detail } = ctx;
  const { podium, plaza } = groups, { tierSurfaceXY, eastSpineWeight } = math, { path, loft } = kit;
  const TAU = Math.PI * 2, S = 512;

  // ---- Atlas, 4 x 2 cells: tree-fern frond, bird's nest leaf, creeper strand, broad-leaved twig;
  // small-leaved clump, conifer clump, green wall foliage, palm-like fern
  const leaf = (c, x, y, a, len, slim, rgb, k, rib = 0.3) => {
    c.save(); c.translate(x, y); c.rotate(a);
    for (const s of [-1, 1]) {
      const g = k * (s < 0 ? 1.12 : 0.86); c.fillStyle = `rgb(${rgb.map(v => Math.min(255, v * g) | 0)})`;
      c.beginPath(); c.moveTo(0, 0); c.bezierCurveTo(len * 0.25, s * len * slim * 0.72, len * 0.68, s * len * slim * 0.66, len, 0); c.closePath(); c.fill();
    }
    if (rib) { c.strokeStyle = `rgba(206,220,140,${rib})`; c.lineWidth = Math.max(1, len * 0.016); c.beginPath(); c.moveTo(0, 0); c.lineTo(len * 0.9, 0); c.stroke(); }
    c.restore();
  };
  const pick = (r, list) => list[Math.floor(r() * list.length)];
  const FERN = [[92, 142, 44], [76, 126, 38], [108, 156, 56]], NEST = [[104, 150, 48], [86, 134, 42]], VINE = [[118, 160, 44], [94, 140, 36], [140, 176, 62], [72, 114, 32]], DARK = [[52, 84, 24], [66, 102, 28], [42, 70, 20]], CONE = [[58, 84, 40], [46, 70, 34], [74, 100, 48]], WALL = [[104, 128, 42], [82, 108, 36], [132, 146, 56], [66, 92, 34]];
  const atlas = hk.canvas(S * 4, S * 2, c => {
    c.clearRect(0, 0, S * 4, S * 2); c.lineCap = "round";
    const cell = (i, j, paint) => { c.save(); c.beginPath(); c.rect(i * S + 3, j * S + 3, S - 6, S - 6); c.clip(); c.translate(i * S, j * S); paint(hk.rng(700 + i + j * 4)); c.restore(); };
    // Fronds stand with the stalk at the foot of the cell.
    cell(0, 0, r => {
      c.strokeStyle = "#8c8a3e"; c.lineWidth = 5; c.beginPath(); c.moveTo(S / 2, S); c.lineTo(S / 2, 8); c.stroke();
      for (let k = 0; k < 24; k++) {
        const t = k / 24, y = S * (0.95 - 0.92 * t), len = S * 0.47 * Math.sin(Math.PI * Math.min(1, 0.2 + t * 0.82)) ** 0.8;
        for (const s of [-1, 1]) {
          const a = s < 0 ? Math.PI + 0.36 : -0.36, n = Math.max(4, Math.floor(len / 8.5)), tone = pick(r, FERN);
          c.strokeStyle = "rgba(150,164,70,.9)"; c.lineWidth = 1.6; c.beginPath(); c.moveTo(S / 2, y); c.lineTo(S / 2 + Math.cos(a) * len, y + Math.sin(a) * len); c.stroke();
          leaf(c, S / 2, y, a, len, 0.085, tone, 0.8, 0);
          for (let q = 1; q <= n; q++) { const f = q / n, w = 14 * Math.sin(Math.PI * Math.min(1, 0.25 + f * 0.72)); for (const e of [-1, 1]) leaf(c, S / 2 + Math.cos(a) * len * f, y + Math.sin(a) * len * f, a + e * 1.15, w, 0.42, tone, 0.78 + r() * 0.4, 0); }
        }
      }
    });
    cell(1, 0, r => { // two strap leaves
      for (const [x, k] of [[S * 0.27, 0.95], [S * 0.73, 1.1]]) {
        const tone = pick(r, NEST); c.fillStyle = `rgb(${tone.map(v => v * k | 0)})`; c.beginPath(); c.moveTo(x - 9, S);
        for (let i = 0; i <= 26; i++) { const t = i / 26; c.lineTo(x - (12 + 70 * Math.sin(Math.PI * Math.min(1, t * 0.86 + 0.08)) ** 0.8) - (i % 2) * 6, S * (1 - 0.98 * t)); }
        for (let i = 26; i >= 0; i--) { const t = i / 26; c.lineTo(x + (12 + 70 * Math.sin(Math.PI * Math.min(1, t * 0.86 + 0.08)) ** 0.8) + (i % 2) * 6, S * (1 - 0.98 * t)); }
        c.closePath(); c.fill(); c.strokeStyle = "rgba(60,50,24,.85)"; c.lineWidth = 7; c.beginPath(); c.moveTo(x, S); c.lineTo(x, 26); c.stroke();
        c.strokeStyle = "rgba(190,214,120,.22)"; c.lineWidth = 2; for (let i = 2; i < 40; i++) { const y = S - i * 12; for (const s of [-1, 1]) { c.beginPath(); c.moveTo(x, y); c.lineTo(x + s * 66, y - 22); c.stroke(); } }
      }
    });
    cell(2, 0, r => { // creeper hangs from the top edge
      for (let k = 0; k < 7; k++) {
        const x0 = S * (0.1 + 0.133 * k), len = S * (0.62 + r() * 0.36), sway = (r() - 0.5) * 60;
        c.strokeStyle = "#6d6a34"; c.lineWidth = 2; c.beginPath(); c.moveTo(x0, 0); c.quadraticCurveTo(x0 + sway, len / 2, x0 + sway * 0.5, len); c.stroke();
        for (let y = 4; y < len; y += 11) { const t = y / len, x = x0 + sway * 2 * t * (1 - t) + sway * 0.5 * t * t; leaf(c, x, y, Math.PI / 2 + (r() - 0.5) * 2.6, 20 + r() * 17, 0.72, pick(r, VINE), 0.66 + r() * 0.55, 0.15); }
      }
    });
    cell(3, 0, r => {
      for (let k = 0; k < 6; k++) { const a = -Math.PI / 2 + (k - 2.5) * 0.3, len = S * (0.62 + r() * 0.3); c.strokeStyle = "#5e5636"; c.lineWidth = 4; c.beginPath(); c.moveTo(S / 2, S); c.lineTo(S / 2 + Math.cos(a) * len, S + Math.sin(a) * len); c.stroke();
        for (let j = 2; j < 13; j++) leaf(c, S / 2 + Math.cos(a) * len * j / 12, S + Math.sin(a) * len * j / 12, a + (j % 2 ? 1 : -1) * (0.55 + r() * 0.4), 66 + r() * 34, 0.42, pick(r, DARK), 0.72 + r() * 0.55); }
    });
    const clump = (tones, n, len, slim, edge) => r => { for (let k = 0; k < n; k++) { const a = r() * TAU, d = Math.sqrt(r()) * S * edge, f = k / n; leaf(c, S / 2 + Math.cos(a) * d, S / 2 + Math.sin(a) * d, a + (r() - 0.5) * 2.2, len * (0.7 + r() * 0.6), slim, pick(r, tones), 0.42 + 0.7 * f, 0.12); } };
    cell(0, 1, clump(VINE, 420, 44, 0.6, 0.4)); cell(1, 1, clump(CONE, 900, 34, 0.24, 0.41)); 
    cell(2, 1, r => { c.fillStyle = "#33421c"; c.fillRect(0, 0, S, S); for (let k = 0; k < 1500; k++) leaf(c, r() * S, r() * S, r() * TAU, 18 + r() * 24, 0.55, pick(r, WALL), 0.5 + 0.75 * k / 1500, 0.1); });
    cell(3, 1, clump(DARK, 300, 62, 0.42, 0.38));
  });
  atlas.wrapS = atlas.wrapT = T.ClampToEdgeWrapping; atlas.anisotropy = 8;
  const green = new T.MeshStandardMaterial({ map: atlas, alphaTest: 0.42, side: T.DoubleSide, roughness: 0.72, vertexColors: true, color: 0xeaf0c4, emissive: 0x1c2608, emissiveIntensity: 0.35 });
  const P = [], N = [], UV = [], C = [];
  // A bent card: `mid(t)` gives its spine, `across` its half-width vector. Normals lean outwards and up so that
  // crossing cards shade as one plant.
  const V = (x, y, z) => new T.Vector3(x, y, z);
  function card(i, j, spine, across, lean, tone = 1, hang = false) {
    const n = spine.length - 1, u0 = (i + 0.008) / 4, u1 = (i + 0.992) / 4, v = t => { const q = 0.006 + 0.988 * (hang ? 1 - t : t); return (1 - j) / 2 + q / 2; };
    const vert = (k, s) => { const p = spine[k], a = across(k / n); P.push(p.x + a.x * s, p.y + a.y * s, p.z + a.z * s); N.push(lean.x, lean.y, lean.z); UV.push(s < 0 ? u0 : u1, v(k / n)); C.push(tone, tone, tone); };
    for (let k = 0; k < n; k++) for (const [a, s] of [[k, -1], [k, 1], [k + 1, -1], [k + 1, -1], [k, 1], [k + 1, 1]]) vert(a, s);
  }
  const r = hk.rng(5150);
  // Arching frond from (x,y,z) in direction a.
  function frond(cell, x, y, z, a, len, width, rise, droop, tone) {
    const spine = Array.from({ length: 6 }, (_, k) => { const t = k / 5; return V(x + Math.cos(a) * len * t * (1 - 0.12 * t), y + rise * t - droop * t * t, z + Math.sin(a) * len * t * (1 - 0.12 * t)); });
    const roll = (r() - 0.5) * 0.5;
    card(cell[0], cell[1], spine, () => V(-Math.sin(a) * width / 2, roll * width / 2, Math.cos(a) * width / 2), V(Math.cos(a) * 0.35, 0.92, Math.sin(a) * 0.35).normalize(), tone);
  }
  const trunks = plain(0x4e3f2c, 0.95);
  function treeFern(x, z, base, height, size) {
    const lx = (r() - 0.5) * 0.4, lz = (r() - 0.5) * 0.4;
    put(bar([[x, base - 0.1, z], [x + lx * 0.4, base + height * 0.5, z + lz * 0.4], [x + lx, base + height, z + lz]], 0.075, 7), trunks, plaza);
    const n = 9 + Math.floor(r() * 4), a0 = r() * TAU;
    for (let k = 0; k < n; k++) frond([0, 0], x + lx, base + height, z + lz, a0 + k / n * TAU + (r() - 0.5) * 0.4, size * (0.8 + r() * 0.35), size * 0.52, size * (0.42 + r() * 0.3), size * (0.6 + r() * 0.35), 0.8 + r() * 0.4);
  }
  function groundFern(x, z, base, size) { const n = 8, a0 = r() * TAU; for (let k = 0; k < n; k++) frond([0, 0], x, base, z, a0 + k / n * TAU + r() * 0.5, size * (0.7 + r() * 0.5), size * 0.36, size * (0.7 + r() * 0.3), size * (0.6 + r() * 0.4), 0.72 + r() * 0.4); }
  function nest(x, z, base, size) { const n = 22; for (let k = 0; k < n; k++) { const inner = k % 2; frond([1, 0], x, base, z, k / n * TAU + r() * 0.2, size * (inner ? 0.7 : 1.15), size * 0.4, size * (inner ? 1.25 : 1.15), size * (inner ? 0.5 : 1.25), 0.85 + r() * 0.35); } }
  function shrub(x, z, base, size, cell = [3, 0]) {
    for (let k = 0; k < 9; k++) { const a = k * 2.4 + r(), out = size * (0.25 + 0.55 * r()), h = size * (0.55 + r() * 0.6), q = size * (0.34 + r() * 0.16), dx = Math.cos(a) * out, dz = Math.sin(a) * out, b = a + Math.PI / 2 + (r() - 0.5); card(cell[0], cell[1], [V(x + dx * 0.15, base - 0.05, z + dz * 0.15), V(x + dx * 0.55, base + h * 0.7, z + dz * 0.55), V(x + dx * 1.2, base + h, z + dz * 1.2)], () => V(Math.cos(b) * q, (r() - 0.5) * 0.04, Math.sin(b) * q), V(dx * 0.6, 0.8, dz * 0.6).normalize(), 0.62 + r() * 0.6); }
  }
  // Creeper falling over an edge; out is the outward direction.
  function creeper(x, y, z, out, length, width) {
    const [ox, oz] = out, l = length * (0.55 + r() * 0.6), j = (r() - 0.5) * 0.12;
    card(2, 0, [V(x, y, z), V(x + ox * (0.09 + j), y - l * 0.3, z + oz * (0.09 + j)), V(x + ox * (0.14 + j), y - l, z + oz * (0.14 + j))], () => V(-oz * width / 2, 0, ox * width / 2), V(ox * 0.8, 0.6, oz * 0.8).normalize(), 0.8 + r() * 0.45, true);
  }

  // ---- Granite planter: a rounded wall along a line, filled with soil
  const soil = plain(0x2c241b, 1);
  function planter(points, height, material, closed = true) {
    const s = new T.Shape(new T.CatmullRomCurve3(points.map(([x, z]) => V(x, 0, z)), closed, "catmullrom", 0.35).getPoints(70).map(p => new T.Vector2(p.x, -p.z)));
    put(new T.ExtrudeGeometry(s, { depth: height - 0.1, bevelEnabled: true, bevelSize: 0.07, bevelThickness: 0.07, bevelSegments: 3 }).rotateX(-Math.PI / 2).translate(0, 0.02, 0), material, plaza);
    put(new T.ShapeGeometry(s).rotateX(-Math.PI / 2).translate(0, height + 0.012, 0).scale(1, 1, 1), soil, plaza, false);
  }
  // South-west bed between the drive and the stairs: tree ferns above a wall hidden by creeper.
  const bed = [[20.2, -23.3], [18.6, -22.7], [16, -23.0], [12.8, -23.15], [6, -23.05], [1.8, -23.2], [1.5, -24.8], [8, -25.05], [14.2, -25.0], [17.8, -24.9], [19.8, -24.4]];
  const cast = plain(0x4b4d4b, 0.8);
  planter(bed, 1.05, cast);
  for (const [x, z, h, size] of [[19.2, -23.6, 0.9, 1.7], [17.4, -24.2, 1.3, 2.0], [15.7, -23.8, 0.7, 1.7], [13.9, -24.4, 1.1, 1.8], [12.6, -23.8, 0.5, 1.5], [7.2, -24.1, 0.8, 1.6], [5.2, -24.3, 1.0, 1.7], [3.2, -23.9, 0.6, 1.5]]) treeFern(x, z, 1.05, h, size);
  for (let i = 0; i < 26; i++) { const x = 2 + 17.6 * r(), z = -24.5 + 1.2 * r(); if (Math.abs(x - 10.2) < 1.6) continue; r() < 0.6 ? groundFern(x, z, 1.05, 0.75 + r() * 0.5) : shrub(x, z, 1.05, 0.6 + r() * 0.5); }
  {
    const rim = path([...bed, bed[0]], 0.22);
    for (const p of rim) { const out = [p.nx, p.nz], cx = 11, cz = -24, k = (p.x - cx) * out[0] + (p.z - cz) * out[1] < 0 ? -1 : 1; if (Math.abs(p.x - 10.2) < 1.5 && p.z < -24.5) continue; for (const layer of [0.03, 0.09, 0.16]) if (r() < 0.85) creeper(p.x + out[0] * k * layer, 1.14 + layer * 0.5, p.z + out[1] * k * layer, [out[0] * k, out[1] * k], 1.05, 0.46); }
  }
  for (let i = 0; i < 60; i++) { const x = 1.9 + 17.4 * r(), z = -24.6 + 1.3 * r(); if (Math.abs(x - 10.2) > 1.5) shrub(x, z, 1.05, 0.4 + r() * 0.25, [0, 1]); }
  // West garden strip beside the drive.
  const west = [[25.1, -20.6], [22.3, -20.4], [21.6, -16.5], [21.7, -11], [22.4, -5.2], [25, -2.2]];
  planter(west, 0.55, ctx.granite());
  for (let i = 0; i < 46; i++) { const z = -19.6 + 15.5 * r(), lo = z < -8 ? 22.2 : 22.2 + (z + 8) * 0.3, x = lo + (24.7 - lo) * r(); r() < 0.35 ? groundFern(x, z, 0.55, 0.9 + r() * 0.6) : shrub(x, z, 0.55, 0.7 + r() * 0.7, r() < 0.5 ? [3, 0] : [3, 1]); }
  for (let i = 0; i < 90; i++) { const z = -19.9 + 16.5 * r(), lo = z < -8 ? 21.9 : 21.9 + (z + 8) * 0.3; shrub(lo + (24.9 - lo) * r(), z, 0.55, 0.38 + r() * 0.3, [0, 1]); }
  for (const [x, z] of [[23.4, -17.6], [23.8, -13], [23.6, -9]]) treeFern(x, z, 0.55, 1.7, 2.1);

  // ---- Creeper along the lip where the low soffit opens (2024-09)
  for (let i = 0; i < 66; i++) { const x = 8.4 + 12.8 * i / 65, z = -8.4 - 3 * math.smoothstep(12, 21.6, x) ** 2 + 0.55; creeper(x, 5.1, z, [0, 1], 1.2 + 1.7 * Math.max(0, Math.sin(i * 0.33)), 0.7); if (i % 2) creeper(x, 5.0, z - 0.25, [0, -1], 0.8 + 1.0 * Math.max(0, Math.sin(i * 0.33)), 0.65); }

  // ---- Clipped cone trees in dark tubs, and three clipped balls from the shared props
  const tub = plain(0x3b3e42, 0.5, 0.2), coneCore = plain(0x1d2814, 1);
  for (const [x, z, h] of [[20.6, -17.6, 2.5], [20.3, -16.6, 2.55], [19.9, -15.65, 2.5], [19.2, -12.0, 2.4]]) {
    put(new T.LatheGeometry([[0, 0], [0.3, 0], [0.36, 0.1], [0.4, 0.5], [0.43, 0.52], [0.43, 0.56], [0.36, 0.56], [0.36, 0.5], [0, 0.5]].map(p => new T.Vector2(...p)), 22).translate(x, 0.03, z), tub, plaza);
    const R = 0.54, base = 0.62; put(new T.ConeGeometry(R * 0.84, h * 0.93, 14).translate(x, base + h * 0.47, z), coneCore, plaza);
    for (let k = 0; k < 300; k++) {
      const t = 1 - Math.sqrt(1 - r() * 0.985), a = r() * TAU, rad = R * (1 - t) * (0.93 + r() * 0.1) * Math.min(1, 0.72 + t * 6), y = base + h * t, n = V(Math.cos(a), 0.22, Math.sin(a)).normalize(), size = 0.12 + 0.09 * (1 - t), tilt = r() * TAU, e = V(-Math.sin(a), 0, Math.cos(a)), f = V().crossVectors(n, e);
      const g = e.clone().multiplyScalar(Math.cos(tilt)).add(f.clone().multiplyScalar(Math.sin(tilt))), q = V().crossVectors(n, g).add(n.clone().multiplyScalar((r() - 0.3) * 0.7)), o = V(x + Math.cos(a) * rad, y, z + Math.sin(a) * rad);
      card(1, 1, [o.clone().addScaledVector(q, -size), o.clone().addScaledVector(q, size)], () => g.clone().multiplyScalar(size), n, 0.7 + r() * 0.6);
    }
  }
  if (window.HK_PROPS?.topiary) [[13.4, -15.6], [12.4, -14.6], [11.9, -15.7]].forEach(([x, z], i) => { const pot = window.HK_PROPS.topiary({ form: "pot", height: 1.02, spread: 0.72, seed: "henderson-" + i }, "viewer"); pot.position.set(x, 0.035, z); plaza.add(pot); });

  // ---- Green wall on the east service core: planted strips with glass between them (2025-05-14)
  {
    const rows = 30, y0 = 2.7, y1 = 17.4, at = (z, y, out) => { // x of the building face at this z and height
      let lo = 0.1, hi = 0.31; const yy = Math.max(9.2, y);
      for (let i = 0; i < 22; i++) { const u = (lo + hi) / 2; if (tierSurfaceXY(1, u, yy, 0)[1] < z) lo = u; else hi = u; }
      return Math.min(-18.85, tierSurfaceXY(1, lo, yy, 0)[0]) - out;
    };
    const wallMat = new T.MeshStandardMaterial({ map: atlas, color: 0xb9b98c, roughness: 0.9, side: T.DoubleSide, vertexColors: true });
    const p = [], n = [], uv = [], c = [], glass = plain(0x8fb0c4, 0.12, 0.6);
    const quad = (z0, z1, ya, yb, out, cell, tone) => {
      const v = [[z0, ya, 0, 0], [z1, ya, 1, 0], [z0, yb, 0, 1], [z0, yb, 0, 1], [z1, ya, 1, 0], [z1, yb, 1, 1]];
      for (const [z, y, a, b] of v) { p.push(at(z, y, out), y, z); n.push(-1, 0.12, 0); uv.push((cell[0] + 0.01 + 0.98 * a) / 4, (1 - cell[1]) / 2 + (0.01 + 0.98 * b) / 2); c.push(tone, tone, tone); }
    };
    const bands = [[13.2, 3], [8.6, 4], [2.6, 4], [-3.4, 3], [-8.0, 3]], step = (y1 - y0) / rows;
    for (const [z0, count] of bands) {
      for (let k = 0; k < count; k++) {
        const a = z0 - k * 1.12;
        for (let i = 0; i < rows; i++) { const y = y0 + i * step; quad(a, a - 0.94, y, y + step, 0.3, [2, 1], 0.78 + r() * 0.45); }
        for (let i = 0; i < 380; i++) { const y = y0 + (y1 - y0) * r(), z = a - 0.06 - 0.82 * r(), size = 0.1 + 0.12 * r(), x = at(z, y, 0.36), t = r() * Math.PI; card(r() < 0.6 ? 0 : 3, 1, [V(x - 0.04, y - size, z), V(x - 0.18 * r(), y + size, z)], () => V(-0.5 * size * Math.cos(t), size * 0.4 * Math.sin(t * 5), size * (0.6 + 0.6 * r())), V(-0.9, 0.45, 0), 0.46 + r() * 0.26); }
        put(box(0.3, y1 - y0, 0.05, at(a + 0.05, 9, 0.18), (y0 + y1) / 2, a + 0.05), m.dark, podium, false);
        for (let y = 4.4; y < y1; y += 3.1) put(box(0.5, 0.06, 0.2, at(a - 0.47, y, 0.5), y, a - 0.47), m.dark, podium, false);
      }
      const e = z0 - count * 1.12; put(loft([e, e - 1.2].map(z => Array.from({ length: 9 }, (_, i) => { const y = y0 + (y1 - y0) * i / 8; return [at(z, y, 0.16), y, z]; }))), glass, podium, false);
    }
    const g = new T.BufferGeometry(); g.setAttribute("position", new T.Float32BufferAttribute(p, 3)); g.setAttribute("normal", new T.Float32BufferAttribute(n, 3)); g.setAttribute("uv", new T.Float32BufferAttribute(uv, 2)); g.setAttribute("color", new T.Float32BufferAttribute(c, 3));
    const mesh = new T.Mesh(g, wallMat); mesh.receiveShadow = true; podium.add(mesh);
    put(loft([13.4, -13].map(z => [[-18.5, y0 - 0.08, z], [-19.6, y0 - 0.08, z], [-19.6, y0, z]])), m.lip);
  }

  // ---- North-east planter with the name in raised bronze (2025-05-14)
  let glowMat;
  {
    const g = new T.Group(); g.position.set(-25.4, 0, 24.0); g.rotation.y = -0.31; podium.add(g);
    const stone = ctx.granite(), mk = (geo, mat, shadow = true) => { const q = new T.Mesh(geo, mat); q.castShadow = shadow; q.receiveShadow = true; g.add(q); return q; };
    const plan = (x0, x1, z0, z1, k) => { const s = new T.Shape(); s.moveTo(x1, -z0); s.lineTo(x1, -z1); s.lineTo(x0 + k, -z1); s.quadraticCurveTo(x0, -z1, x0, -(z1 - k)); s.lineTo(x0, -(z0 + k)); s.quadraticCurveTo(x0, -z0, x0 + k, -z0); s.closePath(); return s; };
    const solid = (s, h, y) => new T.ExtrudeGeometry(s, { depth: h - 0.12, bevelEnabled: true, bevelSize: 0.06, bevelThickness: 0.06, bevelSegments: 3, curveSegments: 10 }).rotateX(-Math.PI / 2).translate(0, y + 0.06, 0);
    mk(solid(plan(-2.4, 2.35, -1.3, 0.42, 0.55), 1.16, 0.02), stone);
    mk(solid(plan(-2.55, 3.6, -1.1, 0.72, 0.5), 0.4, 0.02), stone); mk(solid(plan(2.4, 3.5, -1.1, 0.3, 0.08), 1.06, 0.02), stone);
    mk(new T.ShapeGeometry(plan(-2.25, 2.2, -1.15, 0.27, 0.5)).rotateX(-Math.PI / 2).translate(0, 1.195, 0), soil, false);
    for (const x of [-1.55, -0.7, 0.15, 1.0, 1.8]) mk(new T.BoxGeometry(0.008, 0.76, 0.004).translate(x, 0.79, 0.4835), m.dark, false);
    // Raised letters: dark faces standing off the stone with lit bronze sides, from a stack of thin cut-outs.
    const cut = (text, w, h, size, colour) => hk.canvas(w, h, c => { c.clearRect(0, 0, w, h); c.fillStyle = colour; c.textAlign = "center"; c.textBaseline = "middle"; c.font = `400 ${size}px "Avenir Next", "Helvetica Neue", "PingFang TC", Arial, sans-serif`; c.fillText(text, w / 2, h / 2); });
    const sign = (text, w, h, size, W, x, y, colours) => {
      const mats = colours.map(col => new T.MeshStandardMaterial({ map: cut(text, w, h, size, col), alphaTest: 0.5, roughness: 0.35, metalness: 0.5 }));
      const layers = 7; for (let i = 0; i < layers; i++) { const q = mk(new T.PlaneGeometry(W, W * h / w).translate(x, y, 0.49 + i * 0.0065), mats[i === layers - 1 ? 1 : 0], false); void q; }
      mats[0].emissive.set(0xe0912f); mats[0].emissiveMap = mats[0].map; mats[0].emissiveIntensity = 0.55; return mats[0];
    };
    glowMat = sign("The Henderson", 1024, 192, 142, 1.95, 0.25, 0.93, ["#d99a48", "#3b2c1c"]);
    mk(new T.BoxGeometry(2.05, 0.016, 0.02).translate(0.25, 0.755, 0.495), m.bronze, false);
    sign("2 Murray Road 美利道", 1024, 128, 82, 1.35, 0.25, 0.62, ["#6b5138", "#4a3b2b"]);
    g.updateMatrix(); const w = (x, z) => { const v = V(x, 0, z).applyMatrix4(g.matrix); return [v.x, v.z]; };
    nest(...w(-1.25, -0.15), 1.2, 0.95); treeFern(...w(0.7, -0.6), 1.2, 0.85, 1.55); treeFern(...w(1.8, -0.75), 1.2, 1.15, 1.7); treeFern(...w(-0.1, -0.9), 1.2, 0.5, 1.2);
    for (let i = 0; i < 15; i++) { const [x, z] = w(-1.9 + 3.9 * r(), -0.95 + 0.95 * r()); r() < 0.55 ? groundFern(x, z, 1.18, 0.55 + r() * 0.35) : shrub(x, z, 1.18, 0.45 + r() * 0.35); }
    for (let i = 0; i < 9; i++) { const [x, z] = w(-2.45, -0.72 + 0.56 * i / 8); creeper(x, 1.2, z, [-0.95, -0.3], 0.8, 0.4); }
    // Copper way cylinder with a dark cap, on a low planted base further east.
    const [cx, cz] = [-28.6, 21.9], copper = hk.canvas(1024, 512, (c, W, H) => { const q = c.createLinearGradient(0, 0, W, 0); [["0", "#b0612c"], ["0.2", "#d98a4c"], ["0.42", "#b8662f"], ["0.6", "#c97a40"], ["0.8", "#a9592a"], ["1", "#b0612c"]].forEach(([a, b]) => q.addColorStop(+a, b)); c.fillStyle = q; c.fillRect(0, 0, W, H);
      c.fillStyle = "#fbf3e6"; for (const x of [250, 760]) { c.save(); c.translate(x, 40); c.rotate(Math.PI / 2); c.font = "400 74px 'Avenir Next', Arial, sans-serif"; c.textBaseline = "middle"; c.fillText("The Henderson", 0, 0); c.font = "400 26px 'Avenir Next', Arial, sans-serif"; c.fillText("AN ICON AMONGST ICONS", 0, 62); c.restore(); } });
    const drum = new T.Mesh(new T.CylinderGeometry(0.36, 0.36, 1.5, 36, 1, true).rotateY(2.4).translate(cx, 1.62, cz), new T.MeshStandardMaterial({ map: copper, roughness: 0.4, metalness: 0.35, emissive: 0x5a2c10, emissiveIntensity: 0.4 })); drum.castShadow = true; podium.add(drum);
    put(new T.LatheGeometry([[0, 0.34], [0.2, 0.33], [0.34, 0.27], [0.385, 0.16], [0.385, 0]].map(q => new T.Vector2(...q)), 30).translate(cx, 2.36, cz), m.dark); put(new T.CylinderGeometry(0.3, 0.32, 0.36, 28).translate(cx, 0.72, cz), m.dark);
    const tubRim = [[-27.9, 22.7], [-30, 22.9], [-30.6, 21.6], [-29.6, 20.9], [-27.9, 21.1]];
    planter(tubRim, 0.56, stone);
    const rimCurve = new T.CatmullRomCurve3(tubRim.map(([x, z]) => V(x, 0, z)), true, "catmullrom", 0.35);
    for (let i = 0; i < 26; i++) { const p = rimCurve.getPointAt(i / 26), t = rimCurve.getTangentAt(i / 26), k = (p.x + 29.2) * t.z - (p.z - 21.9) * t.x > 0 ? 1 : -1, out = [t.z * k, -t.x * k]; creeper(p.x + out[0] * 0.09, 0.6, p.z + out[1] * 0.09, out, 0.5, 0.45); }
    for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; shrub(cx - 0.4 + Math.cos(a) * 0.85, cz + Math.sin(a) * 0.55, 0.56, 0.5, i % 2 ? [3, 0] : [0, 1]); }
  }
  // Planting on the shaded ground under the north walkway.
  planter([[-9.5, 19.2], [-2, 19.4], [2.2, 19.2], [2.4, 21.9], [-2, 22.6], [-6.4, 22.6], [-10, 21.6]], 0.5, ctx.granite());
  for (let i = 0; i < 26; i++) { const x = -9.3 + 11.2 * r(), z = 19.6 + 2.2 * r(); r() < 0.5 ? groundFern(x, z, 0.5, 0.7 + r() * 0.5) : shrub(x, z, 0.5, 0.6 + r() * 0.5); }

  const g = new T.BufferGeometry();
  for (const [name, list, size] of [["position", P, 3], ["normal", N, 3], ["uv", UV, 2], ["color", C, 3]]) g.setAttribute(name, new T.Float32BufferAttribute(list, size));
  const leaves = new T.Mesh(g, green); leaves.castShadow = leaves.receiveShadow = true; plaza.add(leaves);
  return { setNight(isNight) { glowMat.emissiveIntensity = isNight ? 1.6 : 0.55; } };
};
