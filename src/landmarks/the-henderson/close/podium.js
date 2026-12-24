// The Henderson, close range: the second-floor stainless walkway, the leaning columns and what they share.
// podium-drive.js: drop-off drive and ceiling. podium-lobby.js: ground lobby. podium-bridges.js: footbridges, stairs, name box.
// podium-planting.js: ferns, vines, green wall and the granite planter with the name.
window.buildTheHendersonPodium = function({ T, hk, groups, mats, math, shared }) {
  const { podium, plaza, bridges } = groups;
  const { podiumKit: kit, smoothstep } = math;
  const { reflections, glassRailMat } = shared;
  const { Y, path, loft, nearest, refine, skins, lines, columns, column, bowl } = kit;

  // ---- Materials
  // A white map makes three.js hand the shader the surface coordinates: u along, v across, in metres.
  const white = hk.canvas(4, 4, (c, w, h) => { c.fillStyle = "#fff"; c.fillRect(0, 0, w, h); });
  // Near-black joints of 12 mm between the pressed sheets, and a slight change of tone from sheet to sheet.
  // Distances along are measured on the plan, distances across from the middle of the belly or of the roof.
  const joints = (along, across, extra = "") => `
    vec2 juv=vec2(vMapUv.x,abs(vMapUv.y));
    vec2 jf=max(vec2(fwidth(juv.x),fwidth(juv.y)),1e-4);
    mir*=.96+.08*hdHash(vec2(floor(juv.x/${along.toFixed(2)}),${across.length ? across.map(v => `step(${v.toFixed(2)},juv.y)`).join("+") : "0."}));
    hdJoint(abs(fract(juv.x/${along.toFixed(2)}+.5)-.5)*${along.toFixed(2)},.012,jf.x)
    ${across.map(v => `hdJoint(abs(juv.y-${v.toFixed(2)}),.012,jf.y)`).join("\n")}
    ${extra}`;
  const steel = (key, along, across, options = {}) => reflections.steel(new T.MeshStandardMaterial({
    color: 0x2c2e30, map: white, roughness: 0.42, metalness: 0.8, side: T.DoubleSide,
  }), { tint: [0.56, 0.56, 0.565], blur: 0.1, wave: 0.03, key: "podium-" + key, body: joints(along, across), ...options });
  const plain = (color, roughness = 0.8, metalness = 0, extra = {}) => new T.MeshStandardMaterial({ color, roughness, metalness, side: T.DoubleSide, ...extra });

  const panel = (color, glow, body) => {
    const p = plain(color, 0.6, 0, { map: white, emissive: glow });
    hk.shader(p, "hd-panel-" + color, `float pw=max(fwidth(vMapUv.x),1e-4);
      outgoingLight*=1.-.85*(1.-smoothstep(.004,.004+pw,abs(fract(vMapUv.x/1.5+.5)-.5)*1.5))*min(1.,.009/pw);${body}`);
    return p;
  };
  const m = {
    ring: steel("ring", 2.2, [0.98, 2.62], { wave: 0.035 }),
    // The leg of the portal is clad in tall sheets with joints that run right round it.
    leg: steel("leg", 9, [], { wave: 0.035, body: joints(9, [], "{float ly=max(fwidth(hkPos.y),1e-4);hdJoint(abs(hkPos.y-.72),.012,ly)hdJoint(abs(hkPos.y-3.5),.012,ly)}") }),
    lip: steel("lip", 2.2, []),
    column: steel("column", 4.2, [], { tint: [0.6, 0.6, 0.6], blur: 0.17, wave: 0.02 }),
    // Painted panels inside the walkway, a joint every 1.5 m that runs on over the perforated ceiling.
    lining: panel(0x86725f, 0x2b2119, "outgoingLight*=hkPos.y<7.5?mix(.5,1.,smoothstep(5.66,6.3,hkPos.y))*(1.-.8*smoothstep(5.71,5.69,hkPos.y)):mix(1.05,.86,smoothstep(8.7,9.1,hkPos.y));"),
    coping: plain(0xa3978a, 0.5, 0, { emissive: 0x3a3129, emissiveIntensity: 0.5 }),
    ceiling: panel(0x8d8682, 0x3d3734, `
      vec2 hq=fract(vMapUv/vec2(.075,.05))-.5;float hw=max(fwidth(vMapUv.x),fwidth(vMapUv.y));
      outgoingLight*=1.-.55*smoothstep(.0075,.0045,length(hq*vec2(.075,.05)))*(1.-smoothstep(.006,.02,hw))-.05*smoothstep(.006,.02,hw);`),
    bronze: plain(0x6f6253, 0.32, 0.7),
    glow: new T.MeshBasicMaterial({ color: 0xffd9a0 }),
    dark: plain(0x1a1e21, 0.5, 0.3),
    clamp: plain(0x8d9092, 0.35, 0.6),
    glassRail: new T.MeshStandardMaterial({ color: 0xdfe9e4, roughness: 0.06, metalness: 0, transparent: true, opacity: 0.1, side: T.DoubleSide, depthWrite: false }),
    glassEdge: plain(0x7fa898, 0.3, 0.1),
  };
  m.frame = steel("frame", 3, [], { tint: [0.68, 0.68, 0.675], blur: 0.16, wave: 0.02 });
  m.recess = steel("recess", 1.6, [], { tint: [0.24, 0.245, 0.25], blur: 0.14 });
  const deckTex = hk.canvas(512, 512, (c, w, h) => {
    const r = hk.rng(77);
    c.fillStyle = "#1d1a18"; c.fillRect(0, 0, w, h);
    for (let j = 0; j < 4; j++) for (let i = -1; i < 2; i++) {
      const v = 60 + r() * 9;
      c.fillStyle = `rgb(${v},${v * 0.92},${v * 0.86})`;
      c.fillRect(i * 512 + [0, 260, 120, 380][j] + 1.5, j * 128 + 1.5, 509, 125);
    }
    c.globalAlpha = 0.08;
    for (let i = 0; i < 5000; i++) { c.fillStyle = r() < 0.5 ? "#000" : "#fff"; c.fillRect(r() * w, r() * h, 2, 2); }
  });
  deckTex.wrapS = deckTex.wrapT = T.RepeatWrapping; deckTex.repeat.set(1 / 1.2, 1 / 2.4);
  m.deck = new T.MeshStandardMaterial({ map: deckTex, color: 0xffffff, roughness: 0.6, side: T.DoubleSide });

  // Without the triangles that have no area: rows and columns that coincide where an opening is closed.
  function solid(g) {
    const p = g.attributes.position, keep = [], a = new T.Vector3(), b = new T.Vector3(), c = new T.Vector3();
    for (let i = 0; i < p.count; i += 3) {
      a.fromBufferAttribute(p, i); b.fromBufferAttribute(p, i + 1).sub(a); c.fromBufferAttribute(p, i + 2).sub(a);
      if (b.cross(c).lengthSq() > 1e-12) keep.push(i, i + 1, i + 2);
    }
    if (keep.length === p.count) return g;
    const out = new T.BufferGeometry();
    for (const [name, q] of Object.entries(g.attributes)) {
      const data = new Float32Array(keep.length * q.itemSize); keep.forEach((k, i) => { for (let e = 0; e < q.itemSize; e++) data[i * q.itemSize + e] = q.array[k * q.itemSize + e]; });
      out.setAttribute(name, new T.BufferAttribute(data, q.itemSize));
    }
    return out;
  }
  // One normal for faces that meet at less than 40 degrees: rounded corners of solids shade as curves.
  function soften(g) {
    const p = g.attributes.position, n = g.attributes.normal, at = new Map(), face = [], a = new T.Vector3(), b = new T.Vector3(), c = new T.Vector3();
    for (let i = 0; i < p.count; i++) {
      if (i % 3 === 0) { a.fromBufferAttribute(p, i); b.fromBufferAttribute(p, i + 1).sub(a); c.fromBufferAttribute(p, i + 2).sub(a); face.push(b.cross(c).clone()); }
      const key = [p.getX(i), p.getY(i), p.getZ(i)].map(v => Math.round(v * 2000)).join(); at.has(key) ? at.get(key).push(i) : at.set(key, [i]);
    }
    const unit = face.map(v => v.clone().normalize());
    for (const list of at.values()) for (const i of list) {
      const k = Math.floor(i / 3); a.set(0, 0, 0);
      for (const j of list) { const f = Math.floor(j / 3); if (unit[k].dot(unit[f]) > 0.76) a.add(face[f]); }
      a.normalize(); n.setXYZ(i, a.x, a.y, a.z);
    }
  }
  // Surfaces of one material and group become one mesh.
  const batches = new Map();
  function put(geometry, material, group = podium, shadow = true) {
    const key = material.uuid + group.uuid + shadow;
    if (!batches.has(key)) batches.set(key, { material, group, shadow, list: [] });
    if (geometry.type === "ExtrudeGeometry") soften(geometry);
    const g = solid(geometry.index ? geometry.toNonIndexed() : geometry);
    batches.get(key).list.push(g);
  }
  function flush() {
    for (const { material, group, shadow, list } of batches.values()) {
      const names = ["position", "normal", "uv"], total = list.reduce((n, g) => n + g.attributes.position.count, 0), out = new T.BufferGeometry();
      for (const name of names) {
        const size = name === "uv" ? 2 : 3, data = new Float32Array(total * size);
        let at = 0;
        for (const g of list) { if (g.attributes[name]) data.set(g.attributes[name].array, at); at += g.attributes.position.count * size; }
        out.setAttribute(name, new T.BufferAttribute(data, size));
      }
      const mesh = new T.Mesh(out, material);
      mesh.castShadow = shadow; mesh.receiveShadow = true;
      group.add(mesh);
    }
    batches.clear();
  }
  const box = (w, h, d, x, y, z, turn = 0) => new T.BoxGeometry(w, h, d).rotateY(turn).translate(x, y, z);
  // A bar along a list of points.
  const bar = (points, radius, sides = 6) => new T.TubeGeometry(new T.CatmullRomCurve3(points.map(p => new T.Vector3(...p)), false, "centripetal"), Math.max(1, points.length * 2 - 2), radius, sides, false);
  // Copies of one small part.
  function many(geometry, material, spots, group = podium, shadow = false) {
    const mesh = new T.InstancedMesh(geometry, material, spots.length), d = new T.Object3D();
    spots.forEach(([x, y, z, turn = 0, sy = 1, tilt = 0], i) => {
      d.position.set(x, y, z); d.rotation.set(tilt, turn, 0); d.scale.set(1, sy, 1); d.updateMatrix(); mesh.setMatrixAt(i, d.matrix);
    });
    mesh.castShadow = shadow; mesh.receiveShadow = true; group.add(mesh);
    return mesh;
  }
  // A strip between two offsets of a path at two heights.
  const strip = (line, o0, y0, o1, y1) => loft(line.map(p => [[p.x + p.nx * o0, y0, p.z + p.nz * o0], [p.x + p.nx * o1, y1, p.z + p.nz * o1]]), line.map(p => p.s));
  const run = (line, from, to) => line.filter(p => p.s >= from - 1e-6 && p.s <= to + 1e-6);

  // ---- Paved ground: the granite setts of the garden (the same shader as in grounds.js), so that no seam
  // shows along z 25.5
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
  {
    const ground = new T.Mesh(new T.ShapeGeometry(new T.Shape(kit.site.map(([x, z]) => new T.Vector2(x, -z)))).rotateX(-Math.PI / 2).translate(0, 0.02, 0), paving(0x9a968f, [0.6, 0.3]));
    ground.receiveShadow = true; plaza.add(ground);
  }

  // ---- The walkway: one flowing form on the north and south, joined by a slimmer link under the tower
  const rings = {};
  const inside = (x, z) => ["north", "south"].some(k => { const { coarse, half } = rings[k], q = nearest(coarse, x, z), r = coarse.reduce((a, b) => Math.abs(b.s - q) < Math.abs(a.s - q) ? b : a); return Math.abs((x - r.x) * r.nx + (z - r.z) * r.nz) < half(r.s) - 0.3; });
  // The link between the two walkways ends at their inner faces: above the floor, points inside them move back along it.
  function mitre(g, line) {
    const p = g.attributes.position, mid = line[line.length >> 1].s;
    for (let i = 0; i < p.count; i++) {
      let x = p.getX(i), z = p.getZ(i); if (p.getY(i) < 5.7) continue;
      const q = line.reduce((a, b) => Math.hypot(b.x - x, b.z - z) < Math.hypot(a.x - x, a.z - z) ? b : a), far = line[line.length >> 1], l = Math.hypot(far.x - q.x, far.z - q.z) || 1;
      if (Math.abs(q.s - mid) < 0.5) continue;
      for (let k = 0; k < 80 && inside(x, z); k++) { x += (far.x - q.x) / l * 0.06; z += (far.z - q.z) / l * 0.06; }
      p.setX(i, x); p.setZ(i, z);
    }
  }
  function walkway(name, half, leftHoles, rightHoles, nosed = false, group = podium) {
    const coarse = path(lines[name], 1.35), end = coarse[coarse.length - 1].s;
    const S = (x, z) => nearest(coarse, x, z);
    const left = leftHoles(S, end), right = rightHoles(S, end), line = refine(coarse, [...left, ...right], [...(nosed ? [0.03, 0.1, 0.2, 0.35, 0.55, 0.8, 1.15, 1.55, 2.05].map(d => end - d) : []),
      // Closer rows where the line turns, so that the long joints stay smooth curves.
      ...coarse.slice(1).flatMap((p, i) => { const q = coarse[i], turn = Math.abs(p.nx * q.nz - p.nz * q.nx), n = turn > 0.24 ? 3 : turn > 0.1 ? 2 : 1; return Array.from({ length: n - 1 }, (_, k) => q.s + (p.s - q.s) * (k + 1) / n); })]);
    const front = Math.sign((line.at(-1).x - line.at(-3).x) * line.at(-1).nz - (line.at(-1).z - line.at(-3).z) * line.at(-1).nx) || 1;
    for (const [side, holes] of [[1, left], [-1, right]]) {
      const parts = skins(line, side, half, holes, false, nosed ? end : undefined);
      // Both halves meet at the nose; there they share one normal, so that no edge shows.
      if (nosed) parts.steel.slice(0, 2).forEach((g, i) => {
        const p = g.attributes.position, n = g.attributes.normal, tip = line.at(-1);
        for (let k = 0; k < p.count; k++) {
          const dx = p.getX(k) - tip.x, dz = p.getZ(k) - tip.z, along = dx * tip.nz - dz * tip.nx;
          if (Math.abs(dx * tip.nx + dz * tip.nz) > 1e-3 || Math.abs(along) > 2.2) continue;
          const d = n.getX(k) * tip.nx + n.getZ(k) * tip.nz, x = n.getX(k) - d * tip.nx, z = n.getZ(k) - d * tip.nz, l = Math.hypot(x, n.getY(k), z);
          if (l > 0.05) n.setXYZ(k, x / l, n.getY(k) / l, z / l); else n.setXYZ(k, tip.nz * front, 0, -tip.nx * front);
        }
      });
      if (name === "link") for (const g of [...parts.steel, ...parts.lining, ...parts.coping, ...parts.ceiling]) mitre(g, line);
      parts.steel.forEach((g, i) => put(g, i < 2 ? m.ring : m.lip, group));
      for (const g of parts.lining) put(g, m.lining, group);
      for (const g of parts.coping) put(g, m.coping, group);
      for (const g of parts.ceiling) put(g, m.ceiling, group, false);
      for (const g of parts.deck) put(g, m.deck, group);
      // Glass balustrade with a lit bronze handrail inside every long opening.
      for (const [from, to, sill = Y.sill] of holes) {
        if (sill !== Y.sill || to - from < 3) continue;
        const o = p => (half(p.s) - 0.21) * side, open = name === "link" ? line.filter(p => !inside(p.x + p.nx * o(p), p.z + p.nz * o(p))) : line;
        const start = Math.max(from + 0.28, open[0].s), stop = Math.min(to - 0.28, open.at(-1).s), span = run(line, start, stop);
        const at = (p, off, y) => [p.x + p.nx * (o(p) - off * side), y, p.z + p.nz * (o(p) - off * side)];
        group.add(new T.Mesh(loft(span.map(p => [at(p, 0, Y.sill - 0.02), at(p, 0, 7.02)])), m.glassRail));
        const every = run(coarse, start + 0.12, stop - 0.12).filter((_, i) => i % 2 === 0 );
        put(loft(every.map(p => Array.from({ length: 11 }, (_, k) => at(p, 0.13 + Math.cos(k * Math.PI / 5) * 0.03, 6.76 + Math.sin(k * Math.PI / 5) * 0.03)))), m.bronze, group, false);
        put(loft(every.map(p => [at(p, 0.118, 6.727), at(p, 0.142, 6.727)])), m.glow, group, false);
        put(loft(span.map(p => [at(p, -0.007, 7.02), at(p, 0.007, 7.02)])), m.glassEdge, group, false);
        put(loft(span.map(p => [at(p, -0.03, Y.sill + 0.012), at(p, 0.03, Y.sill + 0.012)])), m.dark, group, false);
        // Butt joints of the panes and the small brackets that carry the rail.
        for (const p of every) {
          const r = at(p, 0, 6.68), turn = -Math.atan2(p.nz, p.nx);
          put(box(0.014, 0.67, 0.01, r[0], 6.685, r[2], turn), m.glassEdge, group, false);
          for (const [d, y, w, h] of [[0.02, 6.66, 0.05, 0.05], [0.07, 6.655, 0.1, 0.018], [0.125, 6.69, 0.018, 0.08]]) { const q = at(p, d, y); put(box(w, h, 0.022, q[0], y, q[2], turn), m.clamp, group, false); }
        }
      }
    }
    // Slot lights along the ceiling and under the belly.
    for (const [y, off, step] of [[9.11, 0, 3], [4.485, 0.35, 4]])
      for (let s = 1.5; s < end - 1; s += step) { if (y < 5 && name === "north" && Math.abs(s - S(-18.15, 19.7)) < 2.8) continue; const p = coarse.find(q => q.s >= s); put(box(0.75, 0.02, 0.09, p.x + p.nx * off, y, p.z + p.nz * off, -Math.atan2(-p.nx, p.nz)), m.glow, group, false); }
    const width = s => { const w = half(s), c = nosed ? w - end + s : 0; return c > 0 ? Math.sqrt(Math.max(0, w * w - c * c)) : w; };
    return rings[name] = { line, coarse, end, S, half: width };
  }
  const ease = (s, from, to, a, b) => a + (b - a) * smoothstep(from, to, s);
  const nLen = path(lines.north, 0.75).at(-1).s, sLen = path(lines.south, 0.75).at(-1).s;
  const halfN = s => ease(s, 16, 30, 1.8, 2.1);
  walkway("north", halfN,
    S => [[-1.2, S(-31.2, 19.3)], [S(-16.55, 19.8), S(8.6, 22)], [S(12.35, 20), S(14.75, 19), Y.deck]],
    S => [[-1.2, S(-21.5, 19.4)], [S(-17.5, 19.7), S(8.8, 20.3)], [S(10.0, 20.2), S(13.0, 19.8), Y.deck]],
    true);
  // The portal at the north-east entrance (2025-05-14): a leg under the outer edge of the walkway, flush with its side.
  // A ball of radius R rolls round it and leaves the fillet between the leg, the belly and the curl of the edge.
  {
    const { S, line, half } = rings.north, a = S(-19.35, 19.6), b = S(-16.95, 19.8), R = 1.2, curl = 1.4, deep = 1.15, c = 0.24, k = 0.4, rim = [];
    const side = (x0, y0, x1, y1, n) => { for (let i = 0; i < n; i++) rim.push([x0 + (x1 - x0) * i / n, y0 + (y1 - y0) * i / n, (y1 - y0) / Math.hypot(x1 - x0, y1 - y0), -(x1 - x0) / Math.hypot(x1 - x0, y1 - y0)]); };
    const corner = (x, y, from, n = 8, c = 0.24) => { for (let i = 0; i < n; i++) { const q = from + i / n * Math.PI / 2; rim.push([x + c * Math.cos(q), y + c * Math.sin(q), Math.cos(q), Math.sin(q)]); } };
    // Plan: along the walkway and out from its middle, the latter counted from the outer face.
    side(a + c, -deep, b - c, -deep, 6); corner(b - c, -deep + c, -Math.PI / 2); side(b, -deep + c, b, -k, 4); corner(b - k, -k, 0, 16, k);
    side(b - k, 0, a + k, 0, 6); corner(a + k, -k, Math.PI / 2, 16, k); side(a, -k, a, -deep + c, 4); corner(a + c, -deep + c, Math.PI); rim.push(rim[0]);
    const world = (s, o, y) => {
      const p = line.reduce((u, v) => Math.abs(v.s - s) < Math.abs(u.s - s) ? v : u), d = s - p.s, w = half(p.s) + o + 0.004, turn = Math.sign((line[9].x - line[0].x) * line[0].nz - (line[9].z - line[0].z) * line[0].nx);
      return [p.x + p.nx * w + d * p.nz * turn, y, p.z + p.nz * w - d * p.nx * turn];
    };
    const normals = [], rows = rim.map(([s, o, ns, no]) => {
      const e = o + no * R + curl, y = e <= 0 ? Y.under - R : 5.9 - Math.sqrt(Math.max(0, (curl + R) ** 2 - e * e)), up = e <= 0 ? [0, 0, 1] : [0, -e / (curl + R), (5.9 - y) / (curl + R)];
      const list = [[s, o, -0.2], [s, o, y - 0.35]], dirs = [[-ns, -no, 0], [-ns, -no, 0]];
      const dot = Math.min(1, Math.max(-1, -no * up[1])), t = Math.acos(dot);
      for (let i = 0; i <= 10; i++) {
        const f = i / 10, [p, q] = t < 1e-3 ? [1 - f, f] : [Math.sin((1 - f) * t) / Math.sin(t), Math.sin(f * t) / Math.sin(t)], v = [-ns * p, -no * p + up[1] * q, up[2] * q];
        list.push([s + ns * R + v[0] * R, o + no * R + v[1] * R, y + v[2] * R]); dirs.push(v);
      }
      normals.push(dirs); return list.map(([s, o, y]) => world(s, o, y));
    });
    const g = loft(rows, rim.map(q => q[0] - a + 7.05)), n = g.attributes.normal, zero = world((a + b) / 2, 0, 0), ds = world((a + b) / 2 + 0.01, 0, 0).map((v, i) => (v - zero[i]) * 100), dn = world((a + b) / 2, 1, 0).map((v, i) => v - zero[i]);
    normals.flat().forEach(([s, o, y], i) => { const v = [0, 1, 2].map(k => -(ds[k] * s + dn[k] * o) - (k === 1 ? y : 0)), l = Math.hypot(...v) || 1; n.setXYZ(i, v[0] / l, v[1] / l, v[2] / l); });
    put(g, m.leg);
    rings.north.sign = world(a + 0.95, 0.016, 2.15);
  }
  const halfS = s => ease(s, 30, 46, 2.1, 1.8);
  walkway("south", halfS,
    (S, end) => [[S(13.6, -20.4), end + 1.2]],
    (S, end) => [[S(13, -20.4), S(10, -20.5), Y.deck], [S(8.8, -20.5), S(-17.5, -20)], [S(-21.5, -20), end + 1.2]]);
  walkway("link", () => 1.6, (S, end) => [[-1.2, end + 1.2]], (S, end) => [[-1.2, end + 1.2]]);
  // The flared collar at the mouth of the concrete footbridge (south-west corner, 2025-08-27).
  {
    const p = rings.south.line[0], tx = p.nz, tz = -p.nx, rows = [];
    for (let i = 0; i <= 40; i++) {
      const a = i / 40 * Math.PI * 2, e = 0.55, cx = Math.sign(Math.cos(a)) * Math.abs(Math.cos(a)) ** e, cy = Math.sign(Math.sin(a)) * Math.abs(Math.sin(a)) ** e;
      rows.push([[1.72, 1.5, 0], [2.12, 2.42, 0], [2.24, 2.54, 0.12], [2.24, 2.54, 0.5], [2.1, 2.44, 0.75]].map(([rw, rh, back]) => {
        const o = cx * rw, y = 6.95 + cy * rh;
        return [p.x + p.nx * o + tx * back, y, p.z + p.nz * o + tz * back];
      }));
    }
    put(loft(rows), m.lip);
  }

  // ---- Leaning columns, their pale arched frames in the glass and the stone feet
  for (const c of columns) {
    const [fx, fz, hx, side] = c, shaft = column(c, 26, 5), sp = shaft.attributes.position;
    put(shaft, m.column);
    // Where the back of the shaft is, height by height.
    c.back = [];
    for (let i = 0; i <= 26; i++) { const n = sp.count / 27; let z = side * 99; for (let k = 0; k < n; k++) { const v = sp.getZ(i * n + k); z = side > 0 ? Math.min(z, v) : Math.max(z, v); } c.back.push([sp.getY(i * n), z + side * 0.35]); }
    // The shaft slots into the glass bowl. A flat band of the same steel rounds its head, follows both edges
    // down and folds back to the shaft; low down its western side sweeps out along the rim of the bowl.
    const on = (x, y, out) => [x, y, bowl(Math.max(8.86, y), x, side, out)];
    const axis = y => fx + (hx - fx) * y / 17.9, wide = y => 1.18 - 0.33 * y / 17.9, gap = 0.15, crown = 18.12;
    const shaftZ = y => { let z = 0, best = 9; for (const q of c.back) if (Math.abs(q[0] - y) < best) { best = Math.abs(q[0] - y); z = q[1]; } return z; };
    const flare = (y, k) => 0.32 + (k > 0 ? 3.1 : 0.35) * Math.max(0, (12.6 - y) / 3.7) ** 2.3;
    const heights = Array.from({ length: 22 }, (_, i) => 9.16 + (crown - 0.35 - 9.16) * i / 21);
    const edge = (y, k) => axis(y) + k * (wide(y) + gap);
    const path3 = [];
    for (const y of heights) path3.push([edge(y, -1), y, edge(y, -1) - flare(y, -1), y]);
    for (let i = 1; i < 14; i++) {
      const a = Math.PI - i / 14 * Math.PI, e = 0.55, cx = Math.sign(Math.cos(a)) * Math.abs(Math.cos(a)) ** e, cy = Math.sin(a) ** e, y0 = crown - 0.35, W = wide(y0) + gap;
      path3.push([axis(y0) + cx * W, y0 + cy * 0.42, axis(y0) + cx * (W + 0.32), y0 + cy * 0.76]);
    }
    for (const y of [...heights].reverse()) path3.push([edge(y, 1), y, edge(y, 1) + flare(y, 1), y]);
    put(loft(path3.map(([x0, y0, x1, y1]) => {
      const mix = f => [x0 + (x1 - x0) * f, y0 + (y1 - y0) * f], w = Math.hypot(x1 - x0, y1 - y0), r = 0.06 / w;
      return [[0, 0.01], [0, 0.1], [r * 0.4, 0.145], [r, 0.16], [0.35, 0.16], [0.7, 0.16], [1 - r, 0.16], [1 - r * 0.4, 0.145], [1, 0.1], [1, 0]].map(([f, out]) => on(...mix(f), out));
    })), m.frame);
    // Cheeks from the band to the back of the shaft, and a grey plate that closes the slot above.
    for (const k of [-1, 1]) put(loft(heights.map(y => { const x = edge(y, k), z = bowl(Math.max(8.86, y), x, side, 0.1); const zs = side > 0 ? Math.max(z, shaftZ(y)) : Math.min(z, shaftZ(y)); return [0, 0.5, 1].map(f => [x - k * (gap + 0.12) * f, y, z + (zs - z) * f]); }), heights), m.recess);
    put(loft(path3.slice(0, 43).filter((_, i) => i < 30).map(([, y]) => [-1, -0.33, 0.33, 1].map(f => on(axis(y) + f * (wide(y) + gap), y, 0.03)))), m.recess, podium, false);
    put(loft([0, 0.5, 1].map(f => Array.from({ length: 9 }, (_, i) => { const y0 = crown - 0.35, W = (wide(y0) + gap) * (1 - 0.25 * f * f), u = i / 4 - 1; return on(axis(y0) + u * W, y0 + 0.42 * f, 0.03); }))), m.recess, podium, false);
    put(new T.ExtrudeGeometry(kitRound(2.9, 2.5, 0.45), { depth: side > 0 ? 1.5 : 0.35, bevelEnabled: true, bevelSize: 0.06, bevelThickness: 0.06, bevelSegments: 2, curveSegments: 5 })
      .rotateX(-Math.PI / 2).translate(fx, 0, fz), granite());
  }
  function kitRound(w, d, r) {
    const s = new T.Shape(), x = w / 2, y = d / 2;
    s.moveTo(-x + r, -y); s.lineTo(x - r, -y); s.quadraticCurveTo(x, -y, x, -y + r); s.lineTo(x, y - r); s.quadraticCurveTo(x, y, x - r, y);
    s.lineTo(-x + r, y); s.quadraticCurveTo(-x, y, -x, y - r); s.lineTo(-x, -y + r); s.quadraticCurveTo(-x, -y, -x + r, -y);
    return s;
  }
  function granite() {
    return m.granite ??= (() => {
      const tex = hk.canvas(1024, 1024, (c, w, h) => {
        c.fillStyle = "#9c9a95"; c.fillRect(0, 0, w, h);
        const r = hk.rng(4142);
        for (let i = 0; i < 90000; i++) {
          c.fillStyle = ["#7b7975", "#b9b6af", "#545250", "#a7a49e", "#cbc8c0"][Math.floor(r() * 5)];
          const k = 1.4 + r() * 2.8; c.fillRect(r() * w, r() * h, k, k);
        }
      });
      tex.wrapS = tex.wrapT = T.RepeatWrapping; tex.repeat.set(0.95, 0.95);
      const stone = new T.MeshStandardMaterial({ map: tex, color: 0xc4c3c1, roughness: 0.75 });
      // The same grey on upright and flat faces: the warm light from the paving and the blue of the sky are held back.
      hk.shader(stone, "hd-granite", "outgoingLight=mix(vec3(dot(outgoingLight,vec3(.3,.5,.2)))*vec3(1.012,1.,.972),outgoingLight,.25);");
      return stone;
    })();
  }

  const ctx = { T, hk, groups, mats, math, shared, kit, m, steel, plain, put, box, bar, many, strip, run, rings, white, granite, kitRound, plaza, bridges, podium };
  const parts = [window.buildTheHendersonDrive(ctx), window.buildTheHendersonGroundLobby(ctx), window.buildTheHendersonBridges(ctx), window.buildTheHendersonPodiumPlanting(ctx)];
  flush();
  return { setNight(isNight) { for (const part of parts) if (part && part.setNight) part.setNight(isNight); } };
};
