// The close tier of HK_PROPS.grove: painted sprays of true-sized leaves on few cards.
// A tree card is about 1.7 m wide and carries some two hundred leaves of 6 to 11 cm, so a crown ten
// metres across needs a few hundred triangles and still reads as leaves from three metres.
// Never enlarge the cards to fill a crown: the leaves grow with them. Ask for a larger spread instead.
window.HK_PROPS.grove.close = function({ group, seed = "grove" }) {
  const { T, rng, noise3, painted, foliage, builder, tube, bezier, clamp, mix, once, TAU } = window.HK_PROPS.lib;
  const { TREES, PALMS, SHRUBS, pick, tinted, along } = window.HK_PROPS.grove;
  const V = (x, y, z) => new T.Vector3(x, y, z), SIZE = 2048, U = 256;
  const smooth = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); };
  // [column, row, width, height] in units of 256 pixels; metres: the width a card of it may have.
  const CELL = {
    broad: { at: [0, 0, 3, 3], metres: 1.7 }, loose: { at: [3, 0, 3, 3], metres: 1.7 },
    feather: { at: [0, 3, 3, 3], metres: 1.7 }, tier: { at: [3, 3, 3, 3], metres: 1.7 },
    bush: { at: [6, 0, 2, 2], metres: .8 }, purple: { at: [6, 2, 2, 2], metres: .8 },
    striped: { at: [6, 4, 2, 2], metres: .8 }, fan: { at: [6, 6, 2, 2], metres: 1.5 },
    // Fronds are stretched across their stalk: these are the widths by area, for leaflets of 0.9 and 0.5 m.
    royal: { at: [0, 6, 6, 1], metres: 6.9 }, date: { at: [0, 7, 6, 1], metres: 4 },
  };
  function draw(c) {
    const r = rng("grove-leaves"); c.clearRect(0, 0, SIZE, SIZE); c.lineCap = "round"; c.lineJoin = "round";
    const css = (col, k) => `rgb(${col.map(v => clamp(v * k, 0, 255) | 0)})`, vary = (col, d) => { const q = (r() - .5) * 2 * d; return [col[0] + q, col[1] + q, col[2] + q * .5]; };
    // Each half of a leaf takes the light differently.
    const leaf = (x, y, a, len, wid, col, k) => {
      c.save(); c.translate(x, y); c.rotate(a);
      for (const s of [-1, 1]) { c.fillStyle = css(col, k * (s < 0 ? 1.12 : .88)); c.beginPath(); c.moveTo(0, 0); c.bezierCurveTo(len * .25, s * wid * .66, len * .7, s * wid * .6, len, 0); c.closePath(); c.fill(); }
      c.restore();
    };
    const line = (pts, w, col, k) => { c.strokeStyle = css(col, k); c.lineWidth = w; c.beginPath(); c.moveTo(...pts[0]); for (let i = 1; i < pts.length; i++) c.lineTo(...pts[i]); c.stroke(); };
    const cell = (name, paint) => { const [x, y, w, h] = CELL[name].at; c.save(); c.beginPath(); c.rect(x * U + 3, y * U + 3, w * U - 6, h * U - 6); c.clip(); c.translate(x * U, y * U); paint(w * U, h * U); c.restore(); };
    // Twigs spread from the middle to an uneven edge; the inner, lower leaves are painted first and darker.
    const spray = (S, twigs, reach, dress, shoots = 0, even = .64) => {
      const grow = (x, y, a, len, k) => { const bend = (r() - .5) * .8, p = u => [x + Math.cos(a + bend * u) * len * u, y + Math.sin(a + bend * u) * len * u]; line([p(0), p(.5), p(.97)], 2, [88, 74, 52], k * .8); dress(p, a, bend, len, k); };
      for (let i = 0; i < twigs; i++) {
        const t = i / twigs, a = i * 2.399963 + (r() - .5) * .5, inner = S * .1 * r(), len = S * reach * (even + (1 - even) * Math.sqrt(r())), bend = (r() - .5) * .7;
        const p = u => [S / 2 + Math.cos(a + bend * u) * (inner + len * u), S / 2 + Math.sin(a + bend * u) * (inner + len * u)];
        line([p(0), p(.35), p(.7), p(.97)], 3, [88, 74, 52], .5 + .3 * t); const k = .44 + .6 * t;
        for (let j = 0; j < shoots; j++) { const u = .3 + .62 * (j + r()) / shoots, q = p(u); grow(q[0], q[1], a + bend * u + (j % 2 ? 1 : -1) * (.6 + .6 * r()), S * reach * (.16 + .2 * r()), k * (.86 + .24 * r())); }
        dress(p, a, bend, len, k);
      }
    };
    cell("broad", S => spray(S, 46, .38, (p, a, bend, len, k) => { const n = Math.round(len / 11); for (let j = 0; j < n; j++) { const u = .15 + .85 * (j + r() * .5) / n, q = p(u), s = j % 2 ? 1 : -1; leaf(q[0], q[1], a + bend * u + s * (.5 + .7 * r()), 21 + 9 * r(), 11.5 + 4 * r(), vary(r() < .16 ? [134, 150, 76] : [84, 110, 58], 12), k * (.8 + .3 * r()) * (.8 + .3 * u)); } }, 2));
    cell("loose", S => spray(S, 38, .39, (p, a, bend, len, k) => { const n = Math.round(len / 12); for (let j = 0; j < n; j++) { const u = .12 + .88 * (j + r() * .5) / n, q = p(u), s = j % 2 ? 1 : -1; leaf(q[0], q[1], a + bend * u + s * (.3 + .6 * r()), 36 + 14 * r(), 9 + 3 * r(), vary([96, 116, 62], 14), k * (.85 + .3 * r()) * (.8 + .3 * u)); } }, 2));
    // Twice-divided leaves of a flame tree: rows of leaflets a few pixels long.
    cell("feather", S => spray(S, 24, .43, (p, a, bend, len, k) => {
      const n = Math.round(len / 19);
      for (let j = 1; j <= n; j++) for (const s of [-1, 1]) {
        if (r() < .42) continue;
        const u = j / n, q = p(u), b = a + bend * u + s * (.75 + .5 * r()), l = 36 * Math.sin(Math.PI * (.16 + .74 * u)), col = vary([92, 124, 60], 12), kk = k * (.8 + .35 * r());
        for (let i = 1; i < 7; i++) { const x = q[0] + Math.cos(b) * l * i / 6, y = q[1] + Math.sin(b) * l * i / 6; for (const s2 of [-1, 1]) leaf(x, y, b + s2 * 1.05, 11, 5, col, kk * (s2 < 0 ? 1.1 : .9)); }
      }
    }, 0, .3));
    // Umbrella pine-like layers of a terminalia, seen from above: rosettes of small leaves along flat twigs.
    cell("tier", S => spray(S, 17, .42, (p, a, bend, len, k) => { const n = Math.round(len / 27); for (let j = 0; j < n; j++) { const u = .14 + .86 * (j + .5) / n, q = p(u), m = 7; for (let i = 0; i < m; i++) leaf(q[0] + (r() - .5) * 10, q[1] + (r() - .5) * 10, i / m * TAU + r(), 20 + 7 * r(), 10, vary([106, 134, 64], 13), k * (.8 + .35 * r())); } }, 3));
    const bush = (S, col, tip, len, wid) => { for (let i = 0; i < 420; i++) { const t = i / 420, a = r() * TAU, d = Math.pow(r(), .62) * S * .42 * (.84 + .16 * Math.sin(a * 5)); leaf(S / 2 + Math.cos(a) * d, S / 2 + Math.sin(a) * d, a + (r() - .5) * 2, len * (.8 + .5 * r()), wid, vary(r() < .2 * t ? tip : col, 11), .4 + .72 * t); } };
    cell("bush", S => bush(S, [82, 108, 56], [140, 158, 80], 32, 17));
    cell("purple", S => bush(S, [98, 48, 60], [140, 70, 78], 34, 16));
    cell("striped", S => { for (let i = 0; i < 130; i++) { const t = i / 130, x = S * (.24 + .52 * r()), a = -Math.PI / 2 + (x / S - .5) * 2 + (r() - .5) * .8, l = S * (.36 + .5 * r()), k = .46 + .64 * t; leaf(x, S - 5, a, l, 20 + 8 * r(), vary([96, 124, 62], 12), k); if (r() < .6) { c.globalAlpha = .75; leaf(x, S - 5, a + .012, l * .95, 7, [206, 208, 138], k); c.globalAlpha = 1; } } });
    // Pinnate fronds: the stalk runs left to right through the middle, leaflets sweep to the tip.
    const frond = (W, H, n, slack, col) => {
      for (const pass of [0, 1]) for (let i = 0; i < n; i++) for (const s of [-1, 1]) {
        const t = (i + r() * .6) / n, x = 40 + t * (W - 130), l = H * .47 * Math.pow(Math.sin(Math.PI * (.12 + .8 * t)), .55) * (.82 + .24 * r());
        if (r() > .06) leaf(x, H / 2, s * (1.02 - .5 * t + slack * (r() - .5)), l / Math.max(.55, Math.sin(1.02 - .5 * t)) * .93, 9.5, vary(col, 13), (pass ? 1 : .62) * (.76 + .4 * r()));
      }
      line([[2, H / 2], [W * .5, H / 2], [W - 60, H / 2]], 7, [132, 138, 78], .95);
    };
    cell("royal", (W, H) => frond(W, H, 58, .5, [78, 108, 52])); cell("date", (W, H) => frond(W, H, 74, .16, [84, 106, 64]));
    cell("fan", S => { const n = 36, o = [S / 2, S * .74]; for (const pass of [0, 1]) for (let i = 0; i < n; i++) { const a = -Math.PI / 2 + (i / (n - 1) - .5) * 4.5 + (r() - .5) * .04, l = S * (.44 + .3 * Math.cos((a + Math.PI / 2) * .5)) * (.9 + .12 * r()); leaf(o[0], o[1], a, l, 22, vary([92, 122, 58], 10), (pass ? 1 : .66) * (.82 + .3 * r())); } });
  }
  // A second sheet, painted only where a tree needs it: sprays that hang. Units of 512 pixels.
  // hang: shoots that end in an umbrella of drooping leaves 12 to 15 cm long (Science Museum Road, 2022-07); narrow: twigs of a paperbark with leaves of 6 to 8 cm by 1 (2019-06).
  const HANG = { hang: { at: [0, 0, 1, 1], metres: 1.3 }, hang2: { at: [1, 0, 1, 1], metres: 1.3 }, narrow: { at: [0, 1, 1, 1], metres: 1.1 }, narrow2: { at: [1, 1, 1, 1], metres: 1.1 } };
  function drawHang(c) {
    const r = rng("grove-hanging"), S = 512; c.clearRect(0, 0, 2 * S, 2 * S); c.lineCap = "round";
    const css = (col, k) => `rgb(${col.map(v => clamp(v * k, 0, 255) | 0)})`;
    const leaf = (x, y, a, len, wid, col, k) => { c.save(); c.translate(x, y); c.rotate(a); for (const q of [-1, 1]) { c.fillStyle = css(col, k * (q < 0 ? 1.14 : .86)); c.beginPath(); c.moveTo(0, 0); c.bezierCurveTo(len * .3, q * wid * .68, len * .7, q * wid * .55, len, 0); c.closePath(); c.fill(); } c.restore(); };
    const twig = (x0, y0, x1, y1, w, k) => { c.strokeStyle = css([92, 80, 60], k); c.lineWidth = w; c.beginPath(); c.moveTo(x0, y0); c.quadraticCurveTo((x0 + x1) / 2, Math.min(y0, y1) - 10, x1, y1); c.stroke(); };
    const inside = (name, paint) => { const [x, y] = HANG[name].at; c.save(); c.beginPath(); c.rect(x * S + 2, y * S + 2, S - 4, S - 4); c.clip(); c.translate(x * S, y * S); paint(); c.restore(); };
    for (const name of ["hang", "hang2"]) inside(name, () => {
      // The lower shoots first: every umbrella hangs over the one below it.
      const tips = Array.from({ length: 17 }, (_, i) => { const a = i * 2.399963 + r(), d = S * .39 * Math.sqrt((i + .5) / 17) * (.7 + .4 * r()); return [S / 2 + Math.cos(a) * d, S * .44 + Math.sin(a) * d * .92]; }).sort((a, b) => b[1] - a[1]);
      for (const [x, y] of tips) twig(S / 2, S * .6, x, y, 2.6, .6);
      tips.forEach(([x, y], i) => { const k = .58 + .46 * i / 17, n = 9 + Math.floor(r() * 4), turn = (r() - .5) * .5; for (let j = 0; j < n; j++) { const t = (j * 7 % n + .5) / n, a = Math.PI / 2 + (t - .5) * 2.9 + turn * .5 + (r() - .5) * .25, side = Math.abs(t - .5) * 2, young = r() < .22; leaf(x + (r() - .5) * 5, y + (r() - .5) * 5, a, 46 + 14 * r() - 8 * side, 16 + 4 * r(), young ? [142, 160, 82] : [88, 116, 56], k * (.78 + .3 * side + .24 * r())); } });
    });
    for (const name of ["narrow", "narrow2"]) inside(name, () => {
      // Short twigs all over the card, each hanging to its own side; no common centre, so that cards do not read as rosettes.
      for (let i = 0; i < 36; i++) {
        const k = .5 + .56 * i / 36, a = i * 2.399963 + r(), d = S * .36 * Math.sqrt((i * 13 % 36 + .5) / 36) * (.7 + .4 * r()), x0 = S / 2 + Math.cos(a) * d, y0 = S * .42 + Math.sin(a) * d * .88, b = Math.PI / 2 + (x0 / S - .5) * 1.9 + (r() - .5) * 1.5, l = 52 + 52 * r(), x1 = x0 + Math.cos(b) * l, y1 = y0 + Math.sin(b) * l, n = 9 + Math.floor(l / 14);
        twig(x0, y0, x1, y1, 1.5, k);
        for (let j = 0; j < n; j++) { const t = .06 + .94 * j / (n - 1); leaf(mix(x0, x1, t), mix(y0, y1, t) - 8 * t * (1 - t), b + (j % 2 ? 1 : -1) * (.3 + .5 * r()), 28 + 12 * r(), 5.6 + 1.2 * r(), r() < .14 ? [132, 150, 92] : [86, 110, 66], k * (.78 + .36 * r())); }
      }
    });
  }
  const sheetMat = (key, name, size, paint, cells, unit) => once(key, () => {
    const map = painted(name, size, size, paint, { repeat: false }), m = foliage(new T.MeshStandardMaterial({ map, alphaTest: .5, side: T.DoubleSide, roughness: .74, metalness: 0, vertexColors: true }), size, size), before = m.onBeforeCompile;
    m.name = "grove_leaves"; m.customProgramCacheKey = () => "hk-prop-grove-v1-" + size;
    m.onBeforeCompile = s => { before(s); s.fragmentShader = s.fragmentShader.replace("#include <map_fragment>", "#include <map_fragment>\ndiffuseColor.rgb/=clamp(diffuseColor.a,.2,1.);").replace("#include <lights_physical_fragment>", "#include <lights_physical_fragment>\nmaterial.specularColor*=.1;material.specularF90*=.1;"); };
    // For tools/leaves.mjs: what one card of each cell may measure.
    m.userData.leafCards = { width: size, height: size, cells: Object.entries(cells).map(([name, { at, metres }]) => ({ name, x: at[0] * unit, y: at[1] * unit, w: at[2] * unit, h: at[3] * unit, metres })) };
    return m;
  });
  const shade = (key, m) => once(key, () => new T.MeshDepthMaterial({ map: m.map, alphaTest: .5, depthPacking: T.RGBADepthPacking, side: T.DoubleSide }));
  const leafMat = sheetMat("grove-leaf-material", "grove-leaves", SIZE, draw, CELL, U), depthMat = shade("grove-leaf-depth", leafMat);
  const hangMat = () => sheetMat("grove-hang-material", "grove-hanging", 1024, drawHang, HANG, 512);
  // Bark of an old paperbark: cream plates lying over each other, loose along one edge, dark clefts between them, rust where a piece has just come off (2019-06).
  const peelMat = () => once("grove-peel", () => {
    const map = painted("grove-peeling-bark", 512, 1024, (c, W, H) => {
      const r = rng("grove-peel"); c.fillStyle = "#8d7a63"; c.fillRect(0, 0, W, H);
      for (let i = 0; i < 620; i++) {
        const x = r() * W, y = r() * H, w = 14 + 62 * r() * r(), h = 60 + 260 * r() * r(), q = r(), col = i < 90 ? [96, 78, 62] : q < .5 ? [222, 211, 190] : q < .82 ? [203, 188, 163] : q < .965 ? [184, 165, 138] : [178, 134, 98], k = .86 + .2 * r(), slant = (r() - .5) * 26, edge = Array.from({ length: 7 }, () => (r() - .5) * 9);
        for (const ox of [0, -W]) for (const oy of [0, -H]) {
          if (x + ox + w + 30 < 0 || y + oy + h < 0) continue;
          const path = (dx, grow) => { c.beginPath(); for (let j = 0; j < 7; j++) c.lineTo(x + ox + dx + edge[j] * .6 + slant * j / 6, y + oy + h * j / 6); for (let j = 6; j >= 0; j--) c.lineTo(x + ox + dx + w * (.55 + .45 * Math.sin(Math.PI * (.1 + .8 * j / 6))) + grow + edge[6 - j] + slant * j / 6, y + oy + h * j / 6); c.closePath(); c.fill(); };
          c.fillStyle = "rgba(66,50,38,.5)"; path(2, 3); c.fillStyle = `rgb(${col.map(v => Math.min(255, v * k) | 0)})`; path(0, 0);
        }
        c.fillStyle = `rgba(92,74,56,${.25 + .3 * r()})`; c.fillRect(x + w * .3, y + h * .1, 1.2, h * .6);
      }
    });
    const m = new T.MeshStandardMaterial({ map, bumpMap: map, bumpScale: 2.6, roughness: .95, side: T.DoubleSide, vertexColors: true }); m.name = "grove_peeling_bark"; return m;
  });
  const barkMap = painted("grove-bark", 128, 512, (c, w, h) => { const r = rng("grove-bark"); c.fillStyle = "#b9b2a6"; c.fillRect(0, 0, w, h); for (let k = 0; k < 1500; k++) { const v = 110 + r() * 120; c.fillStyle = `rgba(${v},${v * .96},${v * .9},.34)`; c.fillRect(r() * w, r() * h, 1 + r() * 3, 6 + r() * 34); } });
  const ringMap = painted("grove-palm-bark", 128, 512, (c, w, h) => { const r = rng("grove-rings"); c.fillStyle = "#c4beb2"; c.fillRect(0, 0, w, h); for (let k = 0; k < 700; k++) { const v = 130 + r() * 110; c.fillStyle = `rgba(${v},${v * .97},${v * .9},.25)`; c.fillRect(r() * w, r() * h, 3 + r() * 9, 2 + r() * 12); } for (let y = 6; y < h; y += 20 + r() * 9) { c.fillStyle = "rgba(60,54,44,.42)"; c.fillRect(0, y, w, 2.4); c.fillStyle = "rgba(240,236,224,.3)"; c.fillRect(0, y + 3, w, 2); } });
  // Bark and the dark inside of a bush do not mirror the sky, however flat the view across them.
  const woodMat = once("grove-wood", () => { const m = new T.MeshStandardMaterial({ map: barkMap, bumpMap: barkMap, bumpScale: 1.4, roughness: .94, vertexColors: true }); m.customProgramCacheKey = () => "hk-prop-grove-wood"; m.onBeforeCompile = s => { s.fragmentShader = s.fragmentShader.replace("#include <lights_physical_fragment>", "#include <lights_physical_fragment>\nmaterial.specularColor*=.1;material.specularF90*=.1;"); }; return m; });
  const palmMat = once("grove-palm-wood", () => new T.MeshStandardMaterial({ map: ringMap, bumpMap: ringMap, bumpScale: 1.4, roughness: .9, vertexColors: true }));

  const leaves = builder(), hung = builder(), wood = builder(), stem = builder(), peel = builder(), near = key => rng(seed + "/" + key);
  const uv = name => { const [x, y, w, h] = (CELL[name] ?? HANG[name]).at, k = CELL[name] ? U / SIZE : .5; return [x * k, 1 - (y + h) * k, w * k, h * k]; };
  function card(centre, face, up, name, size, normal, tint, r) {
    const right = V(0, 0, 0).crossVectors(up, face).normalize(), [u0, v0, du, dv] = uv(name), flip = r() < .5, ids = [], [, , w, h] = (CELL[name] ?? HANG[name]).at, into = CELL[name] ? leaves : hung, high = size * h / w;
    for (const [x, y] of [[0, 0], [1, 0], [1, 1], [0, 1]]) {
      const p = centre.clone().addScaledVector(right, (x - .5) * size).addScaledVector(up, (y - .5) * high);
      ids.push(into.vert(p.x, p.y, p.z, tint, u0 + du * (flip ? 1 - x : x), v0 + dv * y, [normal.x, normal.y, normal.z])); into.attr("card", [face.x, face.y, face.z]);
    }
    into.tri(ids[0], ids[1], ids[2]); into.tri(ids[0], ids[2], ids[3]);
  }
  const limb = (into, pts, r0, r1, sides, col) => tube(into, pts, t => mix(r0, r1, Math.pow(t, .8)), sides, typeof col === "function" ? col : () => col, { uRepeat: Math.max(1, Math.round(r0 * 9)), vScale: 1.8 });
  const jit = r => V(r() - .5, r() - .5, r() - .5);

  function tree(x, y, z, height, { kind = "camphor", spread, lean = .04, thin = 0, leaf = 1, fork, tint, seed: s = 0 } = {}) {
    // leaf: the size of the leaves, 1 = 6 to 11 cm. A closed crown gets more cards to match; an open one stays as airy as it is.
    if (!(leaf >= .4 && leaf <= 1)) throw new Error(`HK_PROPS.grove.tree: leaf is .4 to 1, not ${leaf}.`);
    const K = tinted(pick(TREES, kind, "tree"), tint), r = near("tree" + kind + s), R = (spread ?? height * K.wide * (.88 + .24 * r())) / 2, depth = height * K.crown, y0 = y + height - depth, la = r() * TAU;
    if (fork !== undefined && !(K.grown && fork >= 0 && fork <= .7)) throw new Error("HK_PROPS.grove.tree: fork is the height of the first fork, 0 to .7 of the tree, for the kinds roadside and melaleuca.");
    const hue = [.92 + .16 * r(), .94 + .12 * r(), .86 + .24 * r()], at = t => V(x + Math.cos(la) * lean * height * t * t, y + height * t, z + Math.sin(la) * lean * height * t * t), g = height * .017 + .03;
    const bark = p => { const k = (.72 + .4 * noise3(p.x * 4, p.y * 3, p.z * 4, 3)) * (.7 + .3 * smooth(y, y + .6, p.y)); return K.bark.map(v => v * k); };
    const mid = at(1 - K.crown * .5), leafAt = (p, out, k, cell = K.leaf, flat = 0, scale = 1) => {
      // Light from above and outside; leaves deep in the crown stay dark, which gives the lobes their edges.
      const high = (p.y - y0) / depth, lit = (.44 + .5 * smooth(-.7, .9, out.y) + .22 * clamp(high)) * mix(.55, 1.06, k) * (.86 + .28 * r()), size = CELL[cell].metres * scale * leaf * (.72 + .28 * r());
      const hang = kind === "paperbark", face = flat ? V((r() - .5) * .5, 1, (r() - .5) * .5).normalize() : out.clone().addScaledVector(jit(r), 1.5).add(V(0, .35, 0)).normalize(), up = hang ? V((r() - .5) * .5, -1, (r() - .5) * .5) : jit(r).cross(face).normalize(); if (hang) up.addScaledVector(face, -up.dot(face)).normalize();
      card(p, face, up, cell, size, out.clone().multiplyScalar(.8).add(V(0, .55, 0)).normalize(), K.tone.map((v, i) => v * hue[i] * lit), r);
    };
    if (kind === "terminalia") {
      // A straight mast with level whorls, clear air between them.
      limb(wood, Array.from({ length: 7 }, (_, i) => at(i / 6).add(V(0, i ? 0 : -.2, 0))), g, .02, 7, bark);
      const tiers = Math.max(4, Math.round(depth / 1.05));
      for (let i = 0; i < tiers; i++) {
        const t = i / (tiers - 1), h = y0 + depth * (.04 + .92 * t), ring = R * (1 - .8 * Math.pow(t, 1.3)) * (.85 + .3 * r()), n = Math.max(3, Math.round(5 + ring)), a0 = r() * TAU, c = at((h - y) / height);
        for (let j = 0; j < n; j++) {
          const a = a0 + j / n * TAU + (r() - .5) * .5, out = V(Math.cos(a), 0, Math.sin(a)), len = ring * (.72 + .34 * r()), end = c.clone().addScaledVector(out, len).add(V(0, .12 * len, 0));
          limb(wood, [c, c.clone().lerp(end, .5).add(V(0, .05 * len, 0)), end], g * .3 * (1 - .6 * t), .008, 3, bark);
          for (let d = .55; d < len + .2; d += .62) { const wide = Math.max(1, Math.round(d * TAU / n / .85)); for (let q = 0; q < wide; q++) { if (r() < thin) continue; const b = a + ((q + .5) / wide - .5) * TAU / n, p = c.clone().add(V(Math.cos(b) * d, .12 * d + (r() - .5) * .12, Math.sin(b) * d)); leafAt(p, V(Math.cos(b) * .4, .8, Math.sin(b) * .4), .6 + .4 * d / R, "tier", 1); } }
        }
      }
      return;
    }
    if (K.open) {
      const O = K.open, low = height * (1 - K.crown), base = at(1 - K.crown), slim = kind === "slender";
      if (!slim) limb(wood, [at(0).add(V(0, -.2, 0)), at((1 - K.crown) * .5), base], g * 2.5, g * 1.7, 9, bark);
      for (let i = 0; i < O.limbs; i++) {
        // Limbs leave low, spread, then turn up; each forks into a few shoots that carry the clumps.
        const a = la + (i + .5 * r()) / O.limbs * TAU, out = V(Math.cos(a), 0, Math.sin(a)), inner = i === 0, reach = R * (inner ? .2 : i % 3 === 1 ? .66 + .1 * r() : .5 + .2 * r()), top = depth * (inner ? .68 : i % 3 === 1 ? .24 + .12 * r() : .46 + .28 * r());
        const from = slim ? V(x + out.x * .16, y - .2, z + out.z * .16) : base, end = V(base.x + out.x * reach, y + low + top, base.z + out.z * reach), bow = slim ? V(from.x + out.x * reach * .25, y + low * 1.1, from.z + out.z * reach * .25) : V(from.x + out.x * reach * .75, from.y + top * .3, from.z + out.z * reach * .75);
        const arm = bezier(from, bow, end, 6).map((p, k) => k && k < 6 ? p.addScaledVector(jit(r), R * .05) : p); limb(wood, arm, g * (slim ? .62 : 1.05), g * .3, 5, bark);
        for (let f = 0; f <= O.forks; f++) {
          const q = arm[f === O.forks ? 6 : 3 + f % 4], last = f === O.forks, b = a + (last ? r() - .5 : (f % 2 ? 1 : -1) * (.35 + 1.1 * r())), l = R * (last ? .2 : .3 + .26 * r()), tip = q.clone().add(V(Math.cos(b) * l, l * O.rise * (last ? 1.3 : .35 + .6 * r()), Math.sin(b) * l)); tip.y = Math.min(tip.y, y + height * (.9 + .06 * r()));
          const twig = bezier(q, q.clone().lerp(tip, .5).add(V(Math.cos(b) * l * .14, -l * .08, Math.sin(b) * l * .14)), tip, 3); limb(wood, twig, g * .27, .014, 3, bark);
          for (const [c, size] of [[tip, 1], [twig[2].clone().addScaledVector(jit(r), R * .16), .8]]) {
            const cr = R * O.clump * size * (.8 + .4 * r()), n = Math.max(leaf < 1 ? 1 : 3, Math.round((5 + cr * cr * 6.4) * (1 - thin))), o = V((c.x - mid.x) / R, (c.y - mid.y) / (depth * .5), (c.z - mid.z) / R);
            if (size < 1) limb(wood, [q.clone().lerp(c, .6), c.clone().add(V(0, cr * .3, 0))], .022, .008, 3, bark);
            for (let k = 0; k < n; k++) { const d = jit(r).multiplyScalar(1.35); d.y *= .7; leafAt(c.clone().addScaledVector(d, cr), d.normalize().multiplyScalar(.5).addScaledVector(o, .6).normalize(), .62 + .4 * clamp(o.length()), K.leaf, 0, slim ? .72 : .54); }
          }
        }
      }
      return;
    }
    if (K.grown) return grown({ x, y, z, height, K, R, depth, y0, la, hue, r, s, lean, thin, leaf, fork, bark });
    const low = 1 - K.crown * .92, foot = at(0).add(V(0, -.2, 0)), split = at(low);
    limb(wood, [foot, at(low * .35), at(low * .7).add(V((r() - .5) * g * 2, 0, (r() - .5) * g * 2)), split], g * 1.15, g * .82, 8, bark);
    // Lobes: one on top, the rest around it on a flattened dome.
    const n = K.lobes, lobes = [];
    for (let i = 0; i < n; i++) {
      const a = i * 2.399963 + la + (r() - .5) * .5, column = kind === "paperbark", t = i / (n - 1);
      const d = column ? R * (.3 + .3 * r()) : i ? R * (.5 + .16 * r()) : 0, h = column ? .16 + .74 * t : i ? .34 + .28 * r() : .7, size = column ? R * (.5 + .22 * r()) * (1 - .3 * t) : R * (i ? .46 + .12 * r() : .56);
      lobes.push({ c: V(mid.x + Math.cos(a) * d, y0 + depth * h, mid.z + Math.sin(a) * d), r: size, v: column ? depth * (.09 + .05 * r()) : Math.min(size * K.flat * 1.05, depth * .5) });
    }
    for (const L of lobes) {
      const end = L.c.clone().add(V(0, L.v * .2, 0)), from = kind === "paperbark" ? at(clamp((L.c.y - y) / height - .12, low, .9)) : split, arm = bezier(from, V(mix(from.x, end.x, .45), mix(from.y, end.y, .66), mix(from.z, end.z, .45)), end, 4);
      limb(wood, arm, g * .56, .016, 5, bark);
      for (let k = 0; k < 3; k++) { const q = arm[2 + k % 2], o = jit(r).normalize(); o.y = Math.abs(o.y) * .5 + .1; limb(wood, [q, q.clone().add(V(o.x * L.r * .8, o.y * L.v * .9, o.z * L.r * .8))], g * .2, .008, 3, bark); }
    }
    for (const [i, L] of lobes.entries()) {
      const area = 4 * Math.PI * Math.pow((Math.pow(L.r * L.r, 1.6) + 2 * Math.pow(L.r * L.v, 1.6)) / 3, 1 / 1.6), count = Math.max(8, Math.round(area * (K.leaf === "broad" ? 1.25 : 1.05) * (1 - thin) / (leaf * leaf)));
      for (let j = 0; j < count; j++) {
        const Y = 1 - 2 * (j + .5) / count, a = j * 2.399963 + i, q = Math.sqrt(1 - Y * Y), d = V(Math.cos(a) * q, Y, Math.sin(a) * q), k = .56 + .5 * noise3(d.x * 1.9 + s, d.y * 1.9 + i, d.z * 1.9, 17) + .1 * r(), p = L.c.clone().add(V(d.x * L.r * k, d.y * L.v * k, d.z * L.r * k));
        // Not inside another lobe, and little hangs under the crown.
        if (lobes.some((M, m) => m !== i && Math.hypot((p.x - M.c.x) / M.r, (p.y - M.c.y) / M.v, (p.z - M.c.z) / M.r) < .56) || d.y < -.5 && r() < .55) continue;
        const o = V((p.x - mid.x) / R, (p.y - mid.y) / (depth * .5), (p.z - mid.z) / R); leafAt(p, d.clone().multiplyScalar(.65).addScaledVector(o, .55).normalize(), clamp(o.length()));
      }
    }
  }

  // A tree as it grew beside a road: a bent trunk that forks low into a few limbs, twigs that carry separate clumps of
  // hanging sprays, and an outline with gaps and tufts. Neighbours planted closer than their spread run into one another.
  function grown({ x, y, z, height, K, R, depth, y0, la, hue, r, s, lean, thin, leaf, fork, bark }) {
    const G = K.grown, V3 = (a, d, h) => V(Math.cos(a) * d, h, Math.sin(a) * d), at = mix(...G.fork, r()), high = Math.max(.25, height * (fork ?? at)), thick = height * G.girth + .05, bend = height * G.bend * (.7 + .6 * r()), b1 = la + 1.2 + r() * 2, b2 = r() * TAU;
    const way = t => V(x, y, z).add(V3(la, lean * height * t * t * high / height, t * high)).add(V3(b1, bend * Math.sin(t * 3.3) * Math.min(1, high / height * 3), 0)).add(V3(b2, bend * .4 * Math.sin(t * 6.1), 0));
    // Ribbed wood of a paperbark, round wood of the others; thick parts of a peeling tree also carry loose plates.
    const arm = (pts, r0, r1, sides, flare = 0) => {
      const thickAt = t => mix(r0, r1, Math.pow(t, .8)) + flare * Math.pow(1 - t, 6), rough = (t, a) => G.peel ? 1 + .12 * Math.sin(3 * a + s + t * 3) + .06 * Math.sin(7 * a - t * 5 + s * 2) : 1 + .05 * Math.sin(2 * a + t * 4), peels = G.peel && r0 > .07, closed = flare ? 1 - .9 / (pts.length - 1) : 2;
      tube(peels ? peel : wood, pts, (t, a) => thickAt(t) * rough(t, a) * (t > closed ? .3 : 1), sides, peels ? p => { const k = (.74 + .3 * noise3(p.x * 2, p.y * 1.3, p.z * 2, 3)) * (.72 + .28 * smooth(y, y + .5, p.y)); return [k, k * .98, k * .94]; } : bark, peels ? { uRepeat: Math.max(1, Math.round(r0 * 5)), vScale: 2.1 } : { uRepeat: Math.max(1, Math.round(r0 * 9)), vScale: 1.8 });
      if (!peels) return;
      const long = pts.reduce((v, p, i) => i ? v + p.distanceTo(pts[i - 1]) : 0, 0);
      for (let i = 0, n = Math.round(long * r0 * 26); i < n; i++) {
        const t = r() * .86, f = t * (pts.length - 1), k = Math.floor(f), c = pts[k].clone().lerp(pts[k + 1], f - k), a = r() * TAU, rad = thickAt(t) * rough(t, a) + .006, w = (.05 + .1 * r()) / rad * (r() < .5 ? 1 : -1), l = .12 + .34 * r() * r() + .08, lift = .012 + .03 * r(), tone = .74 + .34 * r(), u = r(), ids = [];
        const along = pts[k + 1].clone().sub(pts[k]).normalize();
        for (let j = 0; j < 3; j++) for (const [q, e] of [[0, 0], [.6, .35], [1, 1]]) { const b = a + w * q * (.7 + .3 * Math.sin(j * 1.57)), out = V(Math.cos(b), 0, -Math.sin(b)), p = c.clone().addScaledVector(along, -l * j / 2).addScaledVector(out, rad + lift * e * (.35 + .5 * j)); ids.push(peel.vert(p.x, p.y, p.z, [tone, tone * .97, tone * .92], u + q * .05, t * long / 2.1 - l * j / 4.2)); }
        for (let j = 0; j < 2; j++) for (let q = 0; q < 2; q++) { const v = j * 3 + q; peel.tri(ids[v], ids[v + 1], ids[v + 3]); peel.tri(ids[v + 1], ids[v + 4], ids[v + 3]); }
      }
    };
    const trunk = Array.from({ length: 8 }, (_, i) => way(i / 7)); trunk[0].y -= .2; trunk.push(trunk[7].clone().add(V(0, thick * .8, 0)));
    const many = (fork ?? at) < .08, limbs = many ? 3 : G.limbs[0] + Math.floor(r() * (G.limbs[1] - G.limbs[0] + 1)), top = trunk[7], mid = V(x, y0 + depth * .5, z).add(V3(la, lean * height * .7, 0)), ends = [];
    arm(trunk, thick, thick * (many ? 1 : .8), G.peel ? 14 : 9, thick * .35);
    for (let i = 0; i < limbs; i++) {
      // Out first, then up; one goes to the top of the crown.
      const a = la + .6 + (i + .5 * r()) / limbs * TAU, lead = i === 0, end = mid.clone().add(V3(a, R * (lead ? .18 : G.reach * (.8 + .4 * r())), depth * (lead ? .26 : -.06 + .24 * r()))), span = end.distanceTo(top);
      const path = bezier(top, top.clone().add(V3(a, span * G.out * (lead ? .5 : 1), span * .42)), end, 7).map((p, k) => k && k < 7 ? p.addScaledVector(jit(r), span * .055) : p);
      arm(path, thick * (many ? .62 : .66 - .05 * limbs + .12 * r()), .035, G.peel ? 10 : 7); ends.push(...path.slice(4));
      for (let k = 0, n = 2 + Math.floor(r() * 2); k < n; k++) {
        const q = path[3 + k], b = a + (k % 2 ? 1 : -1) * (.5 + .9 * r()), l = R * (.3 + .3 * r()), tip = q.clone().add(V3(b, l, l * (.35 + .5 * r()))), side = bezier(q, q.clone().add(V3(b, l * .55, l * .05)), tip, 4).map((p, j) => j && j < 4 ? p.addScaledVector(jit(r), l * .1) : p);
        arm(side, thick * .26, .018, 5); ends.push(...side.slice(1));
      }
    }
    // Clumps over an uneven shell, a few inside; cards enough to cover it once and a half, fewer when the tree is thin.
    const clump = (.30 + .15 * R) * G.clump, v = depth * .5, area = 4 * Math.PI * Math.pow((Math.pow(R * R, 1.6) + 2 * Math.pow(R * v, 1.6)) / 3, 1 / 1.6), N = Math.max(8, Math.round(area / (Math.PI * clump * clump) * 1.5 * (1 - thin * .8))), cell = HANG[K.leaf], cards = Math.max(4, Math.round(area * G.cover * (1 - thin * .55) / (leaf * leaf) / N));
    for (let i = 0; i < N; i++) {
      const Y = 1 - 1.72 * (i + .5) / N, a = i * 2.399963 + la, q = Math.sqrt(Math.max(0, 1 - Y * Y)), loose = 1.04 - G.loose + G.loose * noise3(Math.cos(a) * q * 1.6 + s, Y * 1.6, Math.sin(a) * q * 1.6, 23) + .1 * r(), k = i % 5 === 4 ? loose * .55 : loose, c = V(mid.x + Math.cos(a) * q * R * k, mid.y + Y * v * Math.min(1, k * 1.08), mid.z + Math.sin(a) * q * R * k), cr = clump * (.75 + .5 * r());
      let near = ends[0], best = Infinity; for (const e of ends) { const d = e.distanceTo(c) * (.7 + .6 * r()); if (d < best) { best = d; near = e; } } const gap = near.distanceTo(c);
      limb(wood, bezier(near, near.clone().lerp(c, .5).add(V(0, gap * .16, 0)), c, 2), .022 + .006 * gap, .008, 3, bark);
      for (let j = 0; j < cards; j++) {
        const d = jit(r).multiplyScalar(2); if (d.length() > 1) d.normalize(); d.y = d.y * .62 + .08; const p = c.clone().addScaledVector(d, cr), o = V((p.x - mid.x) / R, (p.y - mid.y) / v, (p.z - mid.z) / R), out = d.clone().multiplyScalar(.5).addScaledVector(o, .7).normalize();
        const light = (.36 + .36 * smooth(-.5, .6, d.y) + .24 * smooth(-.8, .9, o.y) + .1 * clamp(o.y)) * mix(.5, 1.06, clamp(o.length())) * (.84 + .32 * r()), face = V(out.x, out.y * .5 + .18, out.z).addScaledVector(jit(r), 1.1).normalize(), up = V((r() - .5) * .5, 1, (r() - .5) * .5); up.addScaledVector(face, -up.dot(face)).normalize();
        card(p, face, up, r() < .5 ? K.leaf : K.leaf + "2", cell.metres * leaf * (.74 + .26 * r()), out.clone().multiplyScalar(.8).add(V(0, .55, 0)).normalize(), K.tone.map((t, n) => t * hue[n] * light), r);
      }
    }
  }

  function palm(x, y, z, height, { kind = "royal", reach, lean = .02, tint, seed: s = 0 } = {}) {
    const fox = kind === "foxtail", royal = kind === "royal" || fox, oil = kind === "oil", K = tinted(pick(PALMS, kind, "palm"), tint), r = near("palm" + kind + s), L = (reach ?? K.reach) * (.92 + .16 * r()), la = r() * TAU, g = oil ? .25 + .12 * clamp((7.5 - height) / 2) : height * K.girth * .5 + .07, at = t => V(x + Math.cos(la) * lean * height * t * t, y + height * t, z + Math.sin(la) * lean * height * t * t);
    const bark = p => { const k = (.8 + .3 * noise3(p.x * 5, p.y * 3, p.z * 5, 6)) * (.74 + .26 * smooth(y, y + .5, p.y)); return K.bark.map(v => v * k); }, top = at(1);
    // Royal palms swell a little half way up and end in a smooth green crownshaft.
    const girth = t => royal ? g * (.82 + .3 * Math.sin(Math.PI * clamp(t * 1.15)) - .22 * t + .3 * Math.pow(1 - clamp(t * 9), 2)) : g * (1 - .22 * t + .35 * Math.pow(1 - clamp(t * 7), 2));
    // The trunk of a foxtail is smooth, its rings hardly to be seen; the royal palm shows them.
    const trunk = fox ? wood : stem;
    tube(trunk, Array.from({ length: 11 }, (_, i) => at(i / 10).add(V(0, i ? 0 : -.2, 0))), girth, 10, bark, { uRepeat: 2, vScale: fox ? 1.2 : 2.2 });
    if (royal) { const shaft = Math.min(1.5, height * .13); tube(trunk, [0, .2, .6, 1].map(t => top.clone().add(V(0, shaft * t, 0))), t => g * mix(.86, .4, t) * (1 + .2 * Math.sin(Math.PI * clamp(t * 2.2))), 10, () => fox ? [.30, .33, .25] : [.17, .3, .1]); top.y += shaft * .92; }
    // Oil palm: every old frond leaves a stump that points up and out; rough all the way on a young trunk, worn short low down on an old one.
    if (oil) for (let i = 0, m = Math.round(26 + height * 2.6); i < m; i++) {
      const down = Math.pow(i / m, 1.35) * (height - .35), t = clamp(1 - down / height), young = clamp((7.5 - height) / 2), long = mix(.15, .52, Math.max(young * .75, clamp(1 - down / 1.9))) * (.8 + .4 * r()), a = i * 2.399963 + r() * .25, out = V(Math.cos(a), 0, Math.sin(a)), foot = at(t).addScaledVector(out, girth(t) * .82), tip = foot.clone().addScaledVector(out, long * .5).add(V(0, long * .95, 0));
      limb(stem, [foot, tip], .11 + .05 * young, .04, 3, K.bark.map(v => v * (.9 + 2.2 * Math.max(young * .8, clamp(1 - down / 1.6)) * (.35 + .65 * r()))));
    }
    // Four habits of the feathery kinds, by seed: as it grows in shelter; hanging; stiff and upright; swept to one side by the wind.
    const [lift, hang, wind] = royal ? [[1, 1, 0], [.8, 1.4, .1], [1.12, .72, 0], [.95, 1.1, .75]][s % 4] : [1, 1, 0];
    const hue = .9 + .2 * r(), n = Math.round(K.fronds * (.9 + .2 * r()));
    for (let i = 0; i < n; i++) {
      // The youngest stand up in the middle, the oldest hang.
      const age = (i + .5) / n, a0 = i * 2.399963 + r() * .3, a = a0 - wind * Math.sin(a0 - la), out = V(Math.cos(a), 0, Math.sin(a)), side = V(-out.z, 0, out.x), rise = mix(1.35 * lift, fox ? .12 : royal ? -.12 : kind === "fan" ? -.95 : -.62, Math.pow(age, oil ? 1.15 : .8)), len = L * (.84 + .26 * r()) * (kind === "fan" ? .8 : mix(.8, 1, Math.min(1, age * 2.5)));
      const tone = K.tone.map(v => v * hue * mix(1.08, .74, age) * (.88 + .24 * r()));
      if (kind === "fan") {
        const d = out.clone().multiplyScalar(Math.cos(rise)).add(V(0, Math.sin(rise), 0)), p0 = top.clone(), p1 = p0.clone().addScaledVector(d, len * .62).add(V(0, -.08 * len, 0));
        limb(stem, [p0, p0.clone().lerp(p1, .5).add(V(0, .05, 0)), p1], .018, .012, 3, [.2, .24, .09]);
        const up = d.clone().add(V(0, -.45 - .75 * age, 0)).normalize(), face = V(0, 0, 0).crossVectors(up, side).normalize(); if (face.y < 0) face.negate();
        card(p1.clone().addScaledVector(up, len * .25), face, up, "fan", CELL.fan.metres * .74 * (.85 + .3 * r()) * clamp(L / 1.7, .5, 1.15), face.clone().add(V(0, .6, 0)).addScaledVector(out, .4).normalize(), tone, r); continue;
      }
      // Two half-blades folded along the stalk, so that a frond has depth from the side and from below.
      const steps = 7, droop = mix(1, 1.5, r()) * hang * (fox ? 1.2 : royal || oil ? 1 : .72), pts = []; let ang = rise, p = top.clone().addScaledVector(out, g * .3);
      for (let k = 0; k <= steps; k++) { pts.push(p.clone()); p.addScaledVector(out, Math.cos(ang) * len / steps).add(V(0, Math.sin(ang) * len / steps, 0)); ang -= droop * (.5 + k / steps) / steps * 1.5; ang = Math.max(ang, -1.45); }
      const [u0, v0, du, dv] = uv(fox ? "date" : oil ? "royal" : kind), half = len * U / (6 * U) * (fox ? .85 : royal ? 1.35 : oil ? .95 : .9), twist = (r() - .5) * .7;
      // The leaflets of a foxtail stand out all round the stalk, like a brush with an uneven edge; its stalk is hidden among them.
      // Those of an oil palm stand in two planes, the lower one hanging.
      for (const fold of fox ? [.1, .8, -.65, 1.35] : oil ? [.4, 1.25] : [.5]) for (const s2 of [-1, 1]) { let last = null;
        for (let k = 0; k <= steps; k++) {
          const d = pts[Math.min(steps, k + 1)].clone().sub(pts[Math.max(0, k - 1)]).normalize(), nn = V(0, 0, 0).crossVectors(side, d).normalize(); if (nn.y < 0) nn.negate();
          const sd = side.clone().applyAxisAngle(d, twist * k / steps), wide = half * (fox ? .6 + .34 * r() : 1), edge = pts[k].clone().addScaledVector(sd, s2 * wide * Math.cos(fold)).addScaledVector(nn, -wide * Math.sin(fold)), face = nn.clone().multiplyScalar(Math.cos(fold)).addScaledVector(sd, s2 * Math.sin(fold)).normalize(), nrm = face.clone().multiplyScalar(.6).add(V(0, .6, 0)).addScaledVector(out, .3).normalize(), row = [], shade = mix(.72, 1.08, k / steps);
          for (const [q, v] of [[pts[k], fox ? .5 + s2 * .035 : .5], [edge, .5 + s2 * .5]]) { row.push(leaves.vert(q.x, q.y, q.z, tone.map(t => t * shade), u0 + du * k / steps, v0 + dv * v, [nrm.x, nrm.y, nrm.z])); leaves.attr("card", [face.x, face.y, face.z]); }
          if (last) { leaves.tri(last[0], row[0], row[1]); leaves.tri(last[0], row[1], last[1]); } last = row;
        } }
    }
  }

  // A mass of shrubs along a line: a rounded, uneven bank of leaves with no hedge-like top.
  const cellOf = kind => kind === "purple" ? "purple" : kind === "striped" ? "striped" : "bush";
  const body = (x, y, z, w, h, col) => {
    const first = wood.size, n = 7; wood.vert(x, y + h, z, col);
    for (const [k, v] of [[.72, .74], [1, 0]]) for (let i = 0; i < n; i++) { const a = i / n * TAU + v; wood.vert(x + Math.cos(a) * w * k, y + h * v, z + Math.sin(a) * w * k, col); }
    for (let i = 0; i < n; i++) { const j = (i + 1) % n; wood.tri(first, first + 1 + j, first + 1 + i); wood.tri(first + 1 + i, first + 1 + j, first + 1 + n + i); wood.tri(first + 1 + j, first + 1 + n + j, first + 1 + n + i); }
  };
  function shrubs(points, { height = .9, width = 1.2, kind = "green", tint, seed: s = 0 } = {}) {
    const base = tinted(pick(SHRUBS, kind, "shrub"), tint), r = near("shrubs" + kind + s), cell = cellOf(kind);
    along(points, Math.min(.8, width * .55), (x, y, z) => {
      const h = height * (.72 + .5 * noise3(x * .7, s, z * .7, 31)), w = width / 2 * (.85 + .3 * r()), n = Math.max(5, Math.round((w * 2 + h) * 9.5)), hue = .86 + .28 * noise3(x * .5, z * .5, s, 12);
      body(x, y - .02, z, w * .66, h * .56, kind === "purple" ? [.05, .02, .026] : [.036, .06, .022]);
      for (let i = 0; i < n; i++) {
        const a = i * 2.399963 + r(), Y = Math.pow((i + .5) / n, 1.25), q = Math.sqrt(1 - Y * Y * .92), d = V(Math.cos(a) * q, Y, Math.sin(a) * q), k = .74 + .3 * r(), size = Math.min(CELL[cell].metres, .36 + h * .3) * (.8 + .3 * r()), lit = (.4 + .66 * Y) * hue * (.86 + .28 * r());
        const p = V(x + d.x * w * k + (r() - .5) * .3, y + Math.max(size * .3, d.y * h * k), z + d.z * w * k + (r() - .5) * .3), upright = cell === "striped", up = upright ? V(d.x * .5, 1, d.z * .5).normalize() : jit(r).cross(d).normalize(), face = upright ? V(r() - .5, 0, r() - .5).cross(up).normalize() : d.clone().addScaledVector(jit(r), 1.1).normalize();
        card(p, face, up, cell, size, d.clone().add(V(0, .5, 0)).normalize(), base.map(v => v * lit), r);
      }
    });
  }
  // Low planting over a bed given by its outline [[x, z], ...].
  function cover(points, { y = 0, height = .35, kind = "green", density = 1, tint, seed: s = 0 } = {}) {
    const base = tinted(pick(SHRUBS, kind, "shrub"), tint), r = near("cover" + kind + s), cell = cellOf(kind), xs = points.map(p => p[0]), zs = points.map(p => p[1]), step = .27 / Math.sqrt(density);
    const inside = (x, z) => { let on = false; for (let i = 0, j = points.length - 1; i < points.length; j = i++) { const [a, b] = points[i], [c, d] = points[j]; if (b > z !== d > z && x < (c - a) * (z - b) / (d - b) + a) on = !on; } return on; };
    const first = wood.size, soil = kind === "purple" ? [.05, .024, .026] : [.042, .066, .026]; for (const [px, pz] of points) wood.vert(px, y + .015, pz, soil);
    for (const [i, j, k] of T.ShapeUtils.triangulateShape(points.map(q => new T.Vector2(...q)), [])) { const [A, B, C] = [points[i], points[j], points[k]], up = (B[0] - A[0]) * (C[1] - A[1]) - (B[1] - A[1]) * (C[0] - A[0]) < 0; wood.tri(first + i, first + (up ? j : k), first + (up ? k : j)); }
    for (let gx = Math.min(...xs) + step / 2; gx < Math.max(...xs); gx += step) for (let gz = Math.min(...zs) + step / 2; gz < Math.max(...zs); gz += step) {
      const x = gx + (r() - .5) * step, z = gz + (r() - .5) * step; if (!inside(x, z)) continue;
      const h = height * (.7 + .6 * noise3(x * .9, s, z * .9, 41)), size = clamp(h * 1.9, .42, CELL[cell].metres), a = r() * TAU, tilt = cell === "striped" ? .1 : .95 + .45 * r(), up = V(Math.cos(a) * Math.sin(tilt), Math.cos(tilt), Math.sin(a) * Math.sin(tilt)), face = V(-Math.cos(a) * Math.cos(tilt), Math.sin(tilt), -Math.sin(a) * Math.cos(tilt)), lit = (.66 + .5 * noise3(x * .8, z * .8, s, 43)) * (.86 + .28 * r());
      card(V(x, y + size * Math.cos(tilt) * .42 + h * .12, z), face, up, cell, size, V(up.x * .4, 1, up.z * .4).normalize(), base.map(v => v * lit), r);
    }
  }
  // One spray of small leaves on the surface of a clipped ball or hedge.
  function clip(p, normal, size, tint, r) {
    const face = normal.clone().addScaledVector(jit(r), .7).normalize(), up = jit(r).cross(face).normalize();
    card(p, face, up, "bush", Math.min(size, CELL.bush.metres), normal, tint, r);
  }
  function plant(name = "grove") {
    const out = [];
    for (const [b, mat, part] of [[leaves, leafMat, "leaves"], [hung, hangMat, "hanging"], [wood, woodMat, "wood"], [peel, peelMat, "bark"], [stem, palmMat, "stems"]]) {
      if (!b.size) continue;
      const m = typeof mat === "function" ? mat() : mat, o = new T.Mesh(b.geometry(), m); o.name = `${name}_grove_${part}`; o.castShadow = o.receiveShadow = true; if (b === leaves) o.customDepthMaterial = depthMat; if (b === hung) o.customDepthMaterial = shade("grove-hang-depth", m); group.add(o); out.push(o);
    }
    return out;
  }
  return { tree, palm, shrubs, cover, clip, plant };
};
