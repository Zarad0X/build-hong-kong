// The Henderson, close range: the six glass petals, their two bands of pointed openings, the pale
// edge frames, and night lighting. tower-lobby.js and tower-roof.js add the third floor and the roof.
window.buildTheHendersonTower = function(kit) {
  const { T, hk, groups, mats, petals, shared } = kit;
  const { tower, nightGroup } = groups;
  const { curtainGlassMat } = mats;
  const { reflections } = shared;
  const { STOREY, FLOOR3, BAND1, BAND2, PETALS, petalPoint, petalTop, petalSheet, joinSheets, openingHalf, addPolySlab } = petals;
  const glass = window.buildTheHendersonGlass({ T, petals, reflections });
  glass.facade(hk, curtainGlassMat);
  const bowlMat = glass.bowl(hk, new T.MeshStandardMaterial({ color: 0x9fb3be, roughness: 0.1, transparent: true, side: T.DoubleSide, forceSinglePass: true }));
  const BOWL_TOP = FLOOR3 + STOREY * 2;

  const add = (parent, geometry, material, shadow = true) => {
    const m = new T.Mesh(geometry, material);
    m.castShadow = shadow; m.receiveShadow = shadow;
    parent.add(m);
    return m;
  };
  const steps = (a, b, size) => {
    const n = Math.max(1, Math.round((b - a) / size));
    return Array.from({ length: n + 1 }, (_, i) => a + (b - a) * i / n);
  };

  // ---- Glass ----
  const shaft = [], lower = [];
  const heights = (a, b) => steps(a, b, STOREY / 2);
  for (const petal of PETALS) for (const piece of petal.pieces) {
    const n = petal.panes, sheet = (ys, list = shaft) => list.push(petalSheet(petal, piece, 0, n, n * 2, ys, 0, true));
    const banded = petal.id !== "E", first = piece.bottom < 9;
    if (first) {
      sheet([8.8, 9.3, 9.9, ...steps(FLOOR3, FLOOR3 + STOREY, 0.9), ...steps(FLOOR3 + STOREY, BOWL_TOP, 1.35).slice(1)], lower);
      sheet(heights(BOWL_TOP, banded ? BAND1.bottom : piece.top));
    }
    const second = banded && piece.bottom < BAND2.bottom && piece.top > BAND2.bottom;
    if (second) sheet(heights(first ? BAND1.top : piece.bottom, BAND2.bottom));
    if (banded && piece.top > BAND2.top) sheet(heights(second ? BAND2.top : piece.bottom, piece.top));
    // The side a petal shows where its neighbour stands back: dark glass running in from the crease.
    if (banded) for (const [s, flip] of [[0, false], [n, true]]) {
      const ys = heights(Math.max(piece.bottom, 30), petalTop(petal, piece, s)), g = { pos: [], uv: [], idx: [] };
      ys.forEach((y, r) => {
        for (const inward of y > 175 ? [0, -0.4, -0.9] : [0, -1.6, -3.4]) { g.pos.push(...petalPoint(petal, piece, s, y, inward)); g.uv.push(PETALS.indexOf(petal) * 100 + n * 0.5 - inward / 2.14, y); }
        if (r) for (const c of [0, 1]) { const a = r * 3 - 3 + c, b = a + 3; g.idx.push(...(flip ? [a, a + 1, b, a + 1, b + 1, b] : [a, b, a + 1, a + 1, b, b + 1])); }
      });
      shaft.push(g);
    }
  }
  add(tower, joinSheets(shaft), curtainGlassMat);
  add(tower, joinSheets(lower), bowlMat, false).renderOrder = 2;

  // ---- Petal bands ----
  const pewter = new T.MeshStandardMaterial({ color: 0x3a3c3e, roughness: 0.35, metalness: 0.6 });
  pewter.defines = { USE_UV: "" };
  reflections.steel(pewter, { key: "petal", tint: [0.30, 0.302, 0.305], blur: 0.2, wave: 0.03, body: `
    // Panel joints: from the tip of each opening to the band's edge, and level ones across the stems.
    float ps=vUv.x-100.*floor(vUv.x/100.),jy=vUv.y,low=step(jy,80.);
    vec2 jw=max(fwidth(vUv),vec2(1e-4))*vec2(2.14,1.);
    float cope=mix(${BAND2.coping.toFixed(2)},${BAND1.coping.toFixed(2)},low);
    float jx=abs(fract(ps+(jy>cope?.5:0.))-.5)*2.14;
    float dy=abs(jy-cope);
    vec3 at=low>.5?vec3(46.30,49.18,51.86):vec3(101.09,104.60,200.);
    dy=min(dy,min(abs(jy-at.x),min(abs(jy-at.y),abs(jy-at.z))));
    float pj=max((1.-smoothstep(.02,.02+jw.x,jx))*.03/(.03+jw.x*.5),(1.-smoothstep(.02,.02+jw.y,dy))*.03/(.03+jw.y*.5));
    // Grey daylight runs over the swell of the coping and dies away under it.
    mir=mix(vec3(dot(mir,vec3(.3,.6,.1))),mir,.55)*mix(.42,1.05,smoothstep(-.12,.5,mn.y));
    mir+=vec3(.95,.97,1.)*.55*pow(max(dot(reflect(ray,mn),normalize(vec3(.62,.62,-.35))),0.),9.);
    mir*=.95+.1*hdHash(floor(vec2(ps+.5,jy*.4)));
    mir*=1.-.8*pj;` });
  const metal = [], reveal = [], backing1 = [], backing2 = [];
  function band(petal, piece, b) {
    const n = petal.panes, k = PETALS.indexOf(petal) * 100;
    const ys = [b.bottom], a = b.bottom + (b === BAND1 ? 0.55 : 0.4), z = b.neck, tip = b === BAND1 ? 2.7 : 1.7;
    const curve = b === BAND1 ? [0, 0.1, 0.22, 0.38, 0.55, 0.75, 1] : [0, 0.2, 0.41, 0.45, 0.55, 0.75, 1];
    for (const f of curve) ys.push(a + f * tip);
    ys.push(...steps(a + tip, z - tip, 1.6).slice(1, -1));
    for (const f of [...curve].reverse()) ys.push(z - f * tip);
    ys.push(b.coping);
    // Each stem of metal spans from the middle of one pane to the middle of the next, round a joint.
    for (let i = 0; i <= n; i++) {
      const g = { pos: [], uv: [], idx: [] }, dark = { pos: g.pos, uv: g.uv, idx: [] };
      ys.forEach((y, r) => {
        const half = openingHalf(b, y), left = i ? i - 0.5 + half : 0, right = i < n ? i + 0.5 - half : n;
        const cut = half > 0 ? 1 : 0, edge = Math.min(0.05, (right - left) * 0.2);
        const row = [[left, -0.42 * cut], [left, -0.07 * cut], [left + edge, 0], [(left + right) / 2, 0.03 * cut], [right - edge, 0], [right, -0.07 * cut], [right, -0.42 * cut]];
        for (const [s, out] of row) { g.pos.push(...petalPoint(petal, piece, s, y, out)); g.uv.push(k + s, y); }
        if (r) for (let c = 0; c < 6; c++) {
          if (!cut && (c === 0 || c === 5) && !openingHalf(b, ys[r - 1])) continue;
          const p = (r - 1) * 7 + c, q = p + 7;
          (c === 0 || c === 5 ? dark : g).idx.push(p, p + 1, q, p + 1, q + 1, q);
        }
      });
      metal.push(g); reveal.push(dark);
    }
    metal.push(petalSheet(petal, piece, 0, n, n * 2, [b.coping, b.coping + 0.4, b.coping + 0.8, b.coping + 1.2, b.coping + 1.6, b.top], 0, piece.top === b.top));
    (b === BAND1 ? backing1 : backing2).push(petalSheet(petal, piece, 0, n, n, steps(b.bottom, b.coping, b === BAND1 ? 2 : 3), b === BAND1 ? -0.4 : -1.3));
  }
  for (const petal of PETALS) if (petal.id !== "E") {
    band(petal, petal.pieces[0], BAND1);
    band(petal, petal.pieces.find(p => p.bottom < BAND2.bottom && p.top > BAND2.bottom), BAND2);
  }
  add(tower, joinSheets(metal), pewter);
  // The cut edges of the openings are black.
  add(tower, joinSheets(reveal), new T.MeshStandardMaterial({ color: 0x08090a, roughness: 0.6 }), false);
  // Fine louvres in changing greens, blues and ochres behind the tall openings (2025-09-18).
  const louvre = new T.MeshStandardMaterial({ color: 0x39474a, roughness: 0.6 });
  hk.shader(louvre, "hd-louvre-v1", `
    float ly=hkPos.y*5.5,fy=fwidth(ly),row=floor(ly);
    float az=atan(hkPos.x,hkPos.z);
    float t=hdValue(vec2(row*.37,az*2.)),v=hdHash(vec2(row,3.));
    vec3 lc=mix(vec3(.050,.085,.080),vec3(.055,.10,.13),smoothstep(.45,.75,t));
    lc=mix(lc,vec3(.13,.115,.045),smoothstep(.62,.9,hdValue(vec2(row*.61+9.,az*5.))));
    lc*=.65+.7*v;
    float gap=mix(smoothstep(.0,.35,abs(fract(ly)-.5)),.7,smoothstep(.4,1.2,fy));
    lc=mix(vec3(dot(lc,vec3(.3,.6,.1))),lc,.62)*.85;
    outgoingLight=lc*(.45+.75*gap)*mix(1.,.35,hdNight);`, { ...reflections.uniforms(), hdNight: glass.night }, reflections.STREET + "uniform float hdNight;");
  add(tower, joinSheets(backing1), louvre, false);
  // The sky garden: a dark open storey with planting along the parapet and small ceiling lights.
  const skyGarden = new T.MeshStandardMaterial({ color: 0x20261f, roughness: 0.9 });
  hk.shader(skyGarden, "hd-skygarden-v1", `
    float az=atan(hkPos.x,hkPos.z)*20.,h=(hkPos.y-99.23)/6.;
    vec3 gc=mix(vec3(.030,.027,.024),vec3(.012),h);
    float leaf=hdValue(vec2(az*3.1,hkPos.y*3.3))*.6+hdValue(vec2(az*7.,hkPos.y*8.))*.4;
    float edge=.38+.42*hdValue(vec2(az*.55,2.));
    gc=mix(gc,mix(vec3(.015,.03,.01),vec3(.13,.19,.06),smoothstep(.35,.8,leaf)),smoothstep(edge+.05,edge-.08,h));
    vec2 lp=vec2(fract(az*.8)-.5,(fract(h*3.)-.5)*1.6);
    gc+=vec3(1.,.8,.55)*(1.-smoothstep(.02,.05,length(lp)))*step(.6,h)*(.35+1.5*hdNight);
    gc=mix(gc,gc*1.4+vec3(.32,.20,.09),hdNight);
    outgoingLight=gc;`, { ...reflections.uniforms(), hdNight: glass.night }, reflections.STREET + "uniform float hdNight;");
  add(tower, joinSheets(backing2), skyGarden, false);

  // ---- Pale metal frames round each petal: up one crease, over the rounded top, down the other ----
  const frame = new T.MeshStandardMaterial({ color: 0x6b6c6e, roughness: 0.3, metalness: 0.6, side: T.DoubleSide });
  reflections.steel(frame, { key: "plain", tint: [0.68, 0.665, 0.64], blur: 0.12, wave: 0 });
  const frames = [], glowing = [];
  function ribbon(path, half, proud, list) {
    // path: [petal, piece, s, y, sideways in panes, up]; a shallow box along the edge.
    const g = { pos: [], uv: [], idx: [] };
    path.forEach(([petal, piece, s, y, ds, dy], r) => {
      const w = petal.length / petal.panes, a = [s - ds * half / w, y - dy * half], b = [s + ds * half / w, y + dy * half];
      for (const [q, out] of [[a, -0.12], [a, proud], [b, proud], [b, -0.12]]) { g.pos.push(...petalPoint(petal, piece, q[0], q[1], out)); g.uv.push(0, 0); }
      if (r) for (let c = 0; c < 3; c++) { const p = (r - 1) * 4 + c, q = p + 4; g.idx.push(p, p + 1, q, p + 1, q + 1, q); }
    });
    list.push(g);
  }
  for (const petal of PETALS) for (const piece of petal.pieces) {
    const n = petal.panes, w = petal.length / n, path = [], low = Math.max(piece.bottom, 8.8), R = piece.step ? 1.95 : 1.3;
    const inset = 0.11 / w;
    for (const y of steps(low, piece.top - R, 2.6)) path.push([petal, piece, inset, y, 1, 0]);
    const top = [];
    if (petal.edge[0]) for (const a of [20, 45, 70]) { const q = a * Math.PI / 180; top.push([petal, piece, (R - R * Math.cos(q)) / w + inset * Math.cos(q), piece.top - R + R * Math.sin(q), Math.cos(q), -Math.sin(q)]); }
    for (const s of steps(petal.edge[0] ? R / w : inset, petal.edge[1] ? n - R / w : n - inset, 0.5)) top.push([petal, piece, s, piece.top, 0, -1]);
    if (petal.edge[1]) for (const a of [70, 45, 20]) { const q = a * Math.PI / 180; top.push([petal, piece, n - (R - R * Math.cos(q)) / w - inset * Math.cos(q), piece.top - R + R * Math.sin(q), -Math.cos(q), -Math.sin(q)]); }
    path.push(...top);
    for (const y of steps(low, piece.top - R, 2.6).reverse()) path.push([petal, piece, n - inset, y, -1, 0]);
    ribbon(path, 0.09, 0.1, frames);
    if (petal.id !== "E") ribbon(path.map(p => [...p]), 0.05, 0.16, glowing);
  }
  add(tower, joinSheets(frames), frame);

  // ---- Terraces behind the copings, planted along the edge ----
  const outline = (pick, y, out) => PETALS.flatMap(petal => {
    const piece = pick(petal);
    return Array.from({ length: 10 }, (_, i) => { const p = petalPoint(petal, piece, petal.panes * i / 10, Math.min(y, piece.top), typeof out === "function" ? out(petal) : out); return [p[0], p[2]]; });
  });
  // Where a petal does not step back its edge of the terrace lies well inside the glass.
  const soil = new T.MeshStandardMaterial({ color: 0x12170f, roughness: 1 });
  addPolySlab(tower, outline(p => p.pieces[0], BAND1.top - 0.95, p => p.pieces[0].top < 80 ? -1 : -4.6), BAND1.top - 1.45, BAND1.top - 0.95, soil, false);
  addPolySlab(tower, outline(p => p.pieces.find(q => q.top > 110), BAND2.top - 0.95, p => p.pieces.some(q => q.step && q.top > 80) ? -1 : -4.6), BAND2.top - 1.45, BAND2.top - 0.95, soil, false);
  const leafMat = new T.MeshStandardMaterial({ color: 0xffffff, roughness: 0.85, side: T.DoubleSide, vertexColors: true });
  const rand = hk.rng(6622), leaves = { pos: [], col: [] };
  // Tufts of arching blades: fern and bromeliad clumps that lean over the coping.
  function tuft(x, y, z, size, blades) {
    for (let i = 0; i < blades; i++) {
      const a = rand() * Math.PI * 2, reach = size * (0.6 + rand() * 0.6), rise = size * (0.5 + rand() * 0.9), w = size * 0.05;
      const dx = Math.cos(a), dz = Math.sin(a), k = 0.6 + rand() * 0.7;
      const p = [[0, 0, 0], [reach * 0.5, rise, w], [reach, rise * 0.7, 0], [reach * 0.5, rise, -w]].map(([r, h, o]) => [x + dx * r - dz * o, y + h, z + dz * r + dx * o]);
      for (const j of [0, 1, 2, 0, 2, 3]) { leaves.pos.push(...p[j]); leaves.col.push(0.026 * k, 0.052 * k, 0.016 * k); }
    }
  }
  for (const petal of PETALS) for (const piece of petal.pieces) if (piece.step) {
    const lowBand = piece.top < 80, count = petal.panes * (lowBand ? 5 : 2);
    for (let i = 0; i < count; i++) {
      const s = (i + rand()) / count * petal.panes, end = Math.min(s, petal.panes - s);
      // Thick in the notches beside the creases, thin along the middle (2025-09-18).
      if (rand() > (end < 1.6 ? 0.85 : lowBand ? 0.4 : 0.05)) continue;
      const [x, , z] = petalPoint(petal, piece, s, piece.top, -0.35 - rand() * 0.6);
      tuft(x, piece.top - (end < 1 ? 1.3 : 0.55), z, (end < 1.6 ? 0.95 : 0.6) * (0.55 + rand() * 0.5), 26);
    }
  }
  const leafGeo = new T.BufferGeometry();
  leafGeo.setAttribute("position", new T.Float32BufferAttribute(leaves.pos, 3));
  leafGeo.setAttribute("color", new T.Float32BufferAttribute(leaves.col, 3));
  leafGeo.computeVertexNormals();
  add(tower, leafGeo, leafMat, false);

  const parts = ["buildTheHendersonLobby", "buildTheHendersonRoof"].map(name => window[name]?.({ ...kit, glass, steps, add }));

  // ---- Night: light runs down the frames and round the rims ----
  const glow = new T.MeshBasicMaterial({ color: 0xcfe6ff, side: T.DoubleSide });
  add(nightGroup, joinSheets(glowing), glow, false);
  return { setNight(on) { glass.night.value = on ? 1 : 0; for (const part of parts) part?.setNight?.(on); } };
};
