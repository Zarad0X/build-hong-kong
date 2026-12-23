// The Henderson, close range: the second-floor stainless walkway, the leaning columns and what they share.
// podium-lobby.js: drive, ground lobby and soffits. podium-bridges.js: footbridges, stairs, name box.
// podium-planting.js: ferns, vines, green wall and the granite planter with the name.
window.buildTheHendersonPodium = function({ T, hk, groups, mats, math, shared }) {
  const { podium, plaza, bridges } = groups;
  const { podiumKit: kit, smoothstep } = math;
  const { reflections, glassRailMat } = shared;
  const { Y, path, loft, nearest, refine, skins, lines, columns, column, bowl } = kit;

  // ---- Materials
  // A white map makes three.js hand the shader the surface coordinates: u along, v across, in metres.
  const white = hk.canvas(4, 4, (c, w, h) => { c.fillStyle = "#fff"; c.fillRect(0, 0, w, h); });
  // Fine dark joints between the pressed sheets, and a slight change of tone from sheet to sheet.
  // Rolled sheet smears what it mirrors, and the paving under the belly lies in shade.
  const joints = (along, across) => `
    vec3 dg=normalize(tx+ty)*hdBlur*1.7,dh=normalize(tx-ty)*hdBlur*1.7;
    mir=mir*.5+.125*(hdStreet(hkPos,reflect(ray,normalize(mn+dg)))+hdStreet(hkPos,reflect(ray,normalize(mn-dg)))
      +hdStreet(hkPos,reflect(ray,normalize(mn+dh)))+hdStreet(hkPos,reflect(ray,normalize(mn-dh))));
    // Undersides are never quite flat: long streaks of sky and trees run through them.
    mir=mix(mir,mix(vec3(.60,.66,.70),vec3(.12,.19,.06),smoothstep(.35,.7,hdValue(hkPos.zx*vec2(.55,.12)+9.))),
      .5*smoothstep(-.55,-.95,mn.y)*smoothstep(.45,.75,hdValue(vec2(hkPos.x*.16+hkPos.z*.3,hkPos.z*.85-hkPos.x*.1))));
    mir*=mix(.6,1.08,smoothstep(-1.,.55,mn.y));
    vec2 juv=vMapUv;
    float jw=max(fwidth(juv.x),fwidth(juv.y));
    float ju=abs(fract(juv.x/${along.toFixed(2)}+.5)-.5)*${along.toFixed(2)},jv=9.;
    ${across.map(v => `jv=min(jv,abs(juv.y-${v.toFixed(2)}));`).join("")}
    mir*=.95+.1*hdHash(vec2(floor(juv.x/${along.toFixed(2)}),${across.length ? across.map(v => `step(${v.toFixed(2)},juv.y)`).join("+") : "0."}));
    mir*=1.-.82*(1.-smoothstep(.009,.013+jw,min(ju,jv)))*.022/(.022+jw);`;
  const steel = (key, along, across, options = {}) => reflections.steel(new T.MeshStandardMaterial({
    color: 0x4a4c4e, map: white, roughness: 0.42, metalness: 0.8, side: T.DoubleSide,
  }), { tint: [0.62, 0.615, 0.605], blur: 0.12, wave: 0.03, key: "podium-" + key, body: joints(along, across), ...options });
  const plain = (color, roughness = 0.8, metalness = 0, extra = {}) => new T.MeshStandardMaterial({ color, roughness, metalness, side: T.DoubleSide, ...extra });

  const m = {
    ring: steel("ring", 2.2, [1.32, 2.7], { wave: 0.1 }),
    lip: steel("lip", 2.2, []),
    column: steel("column", 4.2, [], { tint: [0.56, 0.56, 0.565], blur: 0.16 }),
    frame: plain(0xaeb1b2, 0.4, 0.35),
    lining: plain(0xb7b1a8, 0.55),
    // Perforated ceiling panels and brown-grey stone underfoot (photograph of 2025-03-28 from the walkway).
    ceiling: plain(0xd2cec7, 0.7, 0, { emissive: 0x6b6255, emissiveIntensity: 0.35 }),
    bronze: plain(0x6f6253, 0.32, 0.7),
    glow: new T.MeshBasicMaterial({ color: 0xffd9a0 }),
    dark: plain(0x1a1e21, 0.5, 0.3),
    glassRail: glassRailMat,
  };
  m.recess = steel("recess", 1.6, [], { tint: [0.13, 0.14, 0.15], blur: 0.08 });
  const deckTex = hk.canvas(512, 512, (c, w, h) => {
    const r = hk.rng(77);
    c.fillStyle = "#4a443e"; c.fillRect(0, 0, w, h);
    for (let j = 0; j < 4; j++) for (let i = -1; i < 3; i++) {
      const v = 104 + r() * 16;
      c.fillStyle = `rgb(${v},${v * 0.94},${v * 0.87})`;
      c.fillRect(i * 256 + (j % 2) * 128, j * 128, 254, 126);
    }
    c.globalAlpha = 0.08;
    for (let i = 0; i < 5000; i++) { c.fillStyle = r() < 0.5 ? "#000" : "#fff"; c.fillRect(r() * w, r() * h, 2, 2); }
  });
  deckTex.wrapS = deckTex.wrapT = T.RepeatWrapping; deckTex.repeat.set(1 / 2.4, 1 / 2.4);
  m.deck = new T.MeshStandardMaterial({ map: deckTex, color: 0xffffff, roughness: 0.6, side: T.DoubleSide });

  // Surfaces of one material and group become one mesh.
  const batches = new Map();
  function put(geometry, material, group = podium, shadow = true) {
    const key = material.uuid + group.uuid + shadow;
    if (!batches.has(key)) batches.set(key, { material, group, shadow, list: [] });
    const g = geometry.index ? geometry.toNonIndexed() : geometry;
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
  function walkway(name, half, leftHoles, rightHoles, group = podium) {
    const coarse = path(lines[name], 0.75), end = coarse[coarse.length - 1].s;
    const S = (x, z) => nearest(coarse, x, z);
    const left = leftHoles(S, end), right = rightHoles(S, end), line = refine(coarse, [...left, ...right]);
    for (const [side, holes] of [[1, left], [-1, right]]) {
      const parts = skins(line, side, half, holes);
      parts.steel.forEach((g, i) => put(g, i < 2 ? m.ring : m.lip, group));
      for (const g of parts.lining) put(g, m.lining, group);
      for (const g of parts.ceiling) put(g, m.ceiling, group, false);
      for (const g of parts.deck) put(g, m.deck, group);
      // Glass balustrade with a lit bronze handrail inside every long opening.
      for (const [from, to, sill = Y.sill] of holes) {
        if (sill !== Y.sill || to - from < 3) continue;
        const span = run(line, from + 0.28, to - 0.28), o = p => (half(p.s) - 0.21) * side;
        const at = (p, off, y) => [p.x + p.nx * (o(p) - off * side), y, p.z + p.nz * (o(p) - off * side)];
        const glass = new T.Mesh(loft(span.map(p => [at(p, 0, Y.sill - 0.02), at(p, 0, 7.02)])), glassRailMat);
        group.add(glass);
        const every = run(coarse, from + 0.4, to - 0.4).filter((_, i) => i % 2 === 0);
        put(loft(every.map(p => Array.from({ length: 7 }, (_, k) => at(p, 0.13 + Math.cos(k * Math.PI / 3) * 0.034, 6.72 + Math.sin(k * Math.PI / 3) * 0.034)))), m.bronze, group, false);
        put(loft(every.map(p => [at(p, 0.115, 6.683), at(p, 0.145, 6.683)])), m.glow, group, false);
        put(loft(span.map(p => [at(p, -0.012, 7.03), at(p, 0.012, 7.03)])), m.bronze, group, false);
        for (const p of every) { const q = at(p, 0.05, 6.68), r = at(p, 0, 6.68); put(box(0.035, 0.68, 0.035, r[0], 6.69, r[2]), m.bronze, group, false); put(box(0.12, 0.03, 0.03, q[0], 6.67, q[2], -Math.atan2(p.nz, p.nx)), m.bronze, group, false); }
      }
    }
    // Slot lights along the ceiling and under the belly.
    for (const [y, off, step] of [[8.585, 0, 3], [4.485, 0.35, 4]])
      for (let s = 1.5; s < end - 1; s += step) { const p = coarse.find(q => q.s >= s); put(box(0.75, 0.02, 0.09, p.x + p.nx * off, y, p.z + p.nz * off, -Math.atan2(-p.nx, p.nz)), m.glow, group, false); }
    return rings[name] = { line, coarse, end, S, half };
  }
  const ease = (s, from, to, a, b) => a + (b - a) * smoothstep(from, to, s);
  // Rounded nose where the north walkway ends at the building's north-west corner.
  const nLen = path(lines.north, 0.75).at(-1).s, sLen = path(lines.south, 0.75).at(-1).s;
  const halfN = s => Math.min(ease(s, 16, 30, 1.8, 2.1), 0.45 + 1.65 * Math.sqrt(Math.max(0, 1 - Math.max(0, 1 - (nLen - s) / 1.7) ** 2)));
  walkway("north", halfN,
    S => [[-1.2, S(8.6, 22)], [S(12.35, 20), S(14.75, 19), Y.deck]],
    S => [[-1.2, S(-21.5, 19.4)], [S(-17.5, 19.7), S(8.8, 20.3)], [S(10.0, 20.2), S(13.0, 19.8), Y.deck]]);
  const halfS = s => ease(s, 30, 46, 2.1, 1.8);
  walkway("south", halfS,
    (S, end) => [[S(13.6, -20.4), end + 1.2]],
    (S, end) => [[S(13, -20.4), S(10, -20.5), Y.deck], [S(8.8, -20.5), S(-17.5, -20)], [S(-21.5, -20), end + 1.2]]);
  walkway("link", () => 1.6, (S, end) => [[-1.2, end + 1.2]], (S, end) => [[-1.2, end + 1.2]]);
  // End pieces: the closed nose, and the cut faces of the open ends.
  {
    const p = rings.north.line.at(-1), w = halfN(nLen);
    put(loft([-1, 1].map(k => [4.5, 5.2, 6, 9, 9.4].map((y, i) => { const o = k * (w - [0.4, 0.05, 0, 0, 0.1][i]); return [p.x + p.nx * o, y, p.z + p.nz * o]; }))), m.lip);
  }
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
    put(column(c, 24, 4), m.column);
    const [fx, fz, hx, side] = c;
    // The frame: a round-headed arch on the glass whose western leg sweeps out to the lower edge of the bowl.
    const half = (y, west) => 1.24 + (west ? 3.0 : 0.25) * Math.max(0, (13 - y) / 4) ** 2.4;
    const outline = [];
    for (let i = 0; i <= 26; i++) { const y = 9.05 + (17.7 - 9.05) * i / 26; outline.push([-half(y, false), y]); }
    for (let i = 1; i < 12; i++) { const a = Math.PI - i / 12 * Math.PI; outline.push([(1.24 - 0.62) * Math.sign(Math.cos(a)) * Math.min(1, Math.abs(Math.cos(a)) * 2.2) + 0.62 * Math.cos(a), 17.7 + 0.62 * Math.sin(a)]); }
    for (let i = 26; i >= 0; i--) { const y = 9.05 + (17.7 - 9.05) * i / 26; outline.push([half(y, true), y]); }
    const inner = 0.02, on = (a, y, out) => { const x = hx + a; return [x, y, bowl(Math.max(8.85, y), x, side, out)]; };
    put(loft(outline.map(([a, y], i) => {
      const [pa, py] = outline[Math.max(0, i - 1)], [na, ny] = outline[Math.min(outline.length - 1, i + 1)];
      const l = Math.hypot(na - pa, ny - py) || 1, ox = -(ny - py) / l, oy = (na - pa) / l;
      return [[0, inner], [0, 0.16], [0.09, 0.2], [0.3, 0.16], [0.38, inner]].map(([w, out]) => on(a + ox * w, y + oy * w, out));
    })), m.frame);
    // Shadowed recess behind the shaft.
    const left = outline.slice(0, 32), right = [...outline].reverse().slice(0, 32);
    put(loft(left.map(([a, y], i) => { const [b, by] = right[i]; return [0, 0.25, 0.5, 0.75, 1].map(f => on(a + (b - a) * f, y + (by - y) * f, 0.035)); })), m.recess, podium, false);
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
      const tex = hk.canvas(512, 512, (c, w, h) => {
        c.fillStyle = "#a69c90"; c.fillRect(0, 0, w, h);
        const r = hk.rng(4142);
        for (let i = 0; i < 26000; i++) {
          c.fillStyle = ["#7d746b", "#c4bbae", "#5b544d", "#b3a698", "#d2cabe"][Math.floor(r() * 5)];
          const k = 1 + r() * 2.4; c.fillRect(r() * w, r() * h, k, k);
        }
      });
      tex.wrapS = tex.wrapT = T.RepeatWrapping; tex.repeat.set(0.9, 0.9);
      return new T.MeshStandardMaterial({ map: tex, color: 0xdcd6cd, roughness: 0.72 });
    })();
  }

  const ctx = { T, hk, groups, mats, math, shared, kit, m, steel, plain, put, box, bar, many, strip, run, rings, white, granite, kitRound, plaza, bridges, podium };
  const parts = [window.buildTheHendersonGroundLobby(ctx), window.buildTheHendersonBridges(ctx), window.buildTheHendersonPodiumPlanting(ctx)];
  flush();
  return { setNight(isNight) { for (const part of parts) if (part && part.setNight) part.setNight(isNight); } };
};
