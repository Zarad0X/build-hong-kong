// Cheung Chau Waterfront (長洲海傍): Ferry Pier, Public Pier, Praya Street, Typhoon Shelter & Yuk Hui Temple.
// Coordinates origin: Cheung Chau Ferry Pier [114.0283421, 22.208584], heading 82°:
//   +Z = seaward (262° W into Cheung Chau Typhoon Shelter), -Z = landward (82° E Praya Street shophouses),
//   -X = north along San Hing Praya St & Pak She Praya Rd to Yuk Hui Temple, +X = south to Public Pier.
window.buildCheungChau = (detail = "studio") => {
  const T = window.THREE;
  const map = detail === "map";
  const root = new T.Group();
  const hk = window.makeHKFinishes(root, detail);
  const connected = hk.atlas;

  const WATER_Y = 0.0;
  const QUAY_Y = 2.1; // Praya Street promenade & pier deck datum above calm harbour water

  const area = (name, parent = root) => {
    const g = new T.Group();
    g.name = name;
    parent.add(g);
    return g;
  };
  const pierGroup = area("cc_pier");
  const pubPierGroup = area("cc_public_pier");
  const ferryGroup = area("cc_ferries");
  const shopGroup = area("cc_shophouses");
  const templeGroup = area("cc_temple");
  const courtGroup = area("cc_courtyard");
  const groundGroup = area("cc_ground");
  const seawallGroup = area("cc_seawall");
  const boatGroup = area("cc_boats");
  const treeGroup = area("cc_trees");
  const waterGroup = area("cc_water");
  const nightGroup = area("cc_night");

  const v = (x, y, z) => new T.Vector3(x, y, z);
  const up = v(0, 1, 0);
  const clamp = T.MathUtils.clamp;
  const mix = T.MathUtils.lerp;

  const rng = seed => {
    let s = seed >>> 0;
    return () => {
      s = (Math.imul(1664525, s) + 1013904223) >>> 0;
      return s / 4294967296;
    };
  };

  function makeTex(w, h, paint, repeat = true) {
    const c = document.createElement("canvas");
    c.width = w;
    c.height = h;
    paint(c.getContext("2d"), w, h);
    const t = new T.CanvasTexture(c);
    t.colorSpace = T.SRGBColorSpace;
    t.anisotropy = map ? 2 : 8;
    if (repeat) t.wrapS = t.wrapT = T.RepeatWrapping;
    return t;
  }

  function wallTex(base, mode = "plaster", seed = 101) {
    return makeTex(256, 256, (g, w, h) => {
      const r = rng(seed);
      g.fillStyle = base;
      g.fillRect(0, 0, w, h);
      if (mode === "brick") {
        // Cantonese green-grey fired clay bricks (青磚)
        const rows = 16, cols = 8;
        const rh = h / rows, cw = w / cols;
        for (let j = 0; j < rows; j++) {
          for (let i = -1; i <= cols; i++) {
            const x = (i + (j % 2) * 0.5) * cw;
            const d = Math.round((r() - 0.5) * 20);
            g.fillStyle = `rgb(${112 + d},${119 + d},${112 + d})`;
            g.fillRect(x + 1.2, j * rh + 1.2, cw - 2.4, rh - 2.4);
          }
        }
        g.strokeStyle = "rgba(218,214,202,0.42)";
        g.lineWidth = 1.2;
        for (let j = 0; j <= rows; j++) {
          g.beginPath(); g.moveTo(0, j * rh); g.lineTo(w, j * rh); g.stroke();
        }
      } else if (mode === "paver") {
        // Praya Street warm terracotta interlocking bricks
        const rows = 16, cols = 8;
        const rh = h / rows, cw = w / cols;
        for (let j = 0; j < rows; j++) {
          for (let i = -1; i <= cols; i++) {
            const x = (i + (j % 2) * 0.5) * cw;
            const d = Math.round((r() - 0.5) * 22);
            g.fillStyle = `rgb(${168 + d},${118 + Math.round(d * 0.7)},${98 + Math.round(d * 0.6)})`;
            g.fillRect(x + 1, j * rh + 1, cw - 2, rh - 2);
          }
        }
      } else if (mode === "tileRoof") {
        // Cantonese orange-terracotta cylindrical tiles (筒瓦)
        const cols = 16;
        const cw = w / cols;
        for (let i = 0; i < cols; i++) {
          const x = i * cw;
          const gr = g.createLinearGradient(x, 0, x + cw, 0);
          gr.addColorStop(0.0, "#8f3c1e");
          gr.addColorStop(0.28, "#de6f3a");
          gr.addColorStop(0.55, "#ee854d");
          gr.addColorStop(0.84, "#b84e27");
          gr.addColorStop(1.0, "#6d2b14");
          g.fillStyle = gr;
          g.fillRect(x, 0, cw, h);
        }
        g.strokeStyle = "rgba(74,28,12,0.35)";
        g.lineWidth = 1.4;
        for (let y = 0; y < h; y += 24) {
          g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke();
        }
      } else if (mode === "mosaic") {
        const step = 16;
        g.strokeStyle = "rgba(72,74,70,0.16)";
        g.lineWidth = 1;
        for (let x = 0; x <= w; x += step) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h); g.stroke(); }
        for (let y = 0; y <= h; y += step) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); }
      } else if (mode === "stripeRed" || mode === "stripeBlue" || mode === "stripeGreen") {
        const col = mode === "stripeRed" ? "#b63c32" : mode === "stripeBlue" ? "#286291" : "#2f7d58";
        for (let i = 0; i < 8; i++) {
          g.fillStyle = i % 2 === 0 ? col : "#f2eee2";
          g.fillRect(i * (w / 8), 0, w / 8, h);
        }
      } else if (mode === "gingham") {
        // Classic Cheung Chau seafood terrace checkered tablecloth (pak_she_praya.jpg)
        const s = 16;
        g.fillStyle = "#f4f6f4";
        g.fillRect(0, 0, w, h);
        for (let j = 0; j < h / s; j++) {
          for (let i = 0; i < w / s; i++) {
            const p = (i + j) % 2;
            if (i % 2 === 0 && j % 2 === 0) g.fillStyle = "#2ba49a";
            else if (p === 1) g.fillStyle = "#9bdad2";
            else continue;
            g.fillRect(i * s, j * s, s, s);
          }
        }
      }
      // Subtle coastal weathering grain
      const speckles = map ? 450 : 2400;
      for (let i = 0; i < speckles; i++) {
        g.fillStyle = r() > 0.5 ? "rgba(255,250,238,0.09)" : "rgba(42,38,32,0.09)";
        g.fillRect(r() * w, r() * h, 1 + r() * 2.2, 1 + r() * 2.8);
      }
    });
  }

  const M = (color, roughness = 0.84, extra = {}) => new T.MeshStandardMaterial({ color, roughness, ...extra });
  const coated = (color, mode, roughness = 0.86, seed = 101, bump = 0.025) => {
    if (map) return M(color, roughness);
    const tex = wallTex(color, mode, seed);
    return M("#ffffff", roughness, { map: tex, bumpMap: tex, bumpScale: bump });
  };

  const m = {
    // Pier & marine concrete (verified from pier_2026.jpg & pier_panoramio.jpg)
    pierCream: coated("#ebe8dc", "plaster", 0.85, 11, 0.018),
    pierSage: coated("#85b5a8", "plaster", 0.80, 12, 0.018),
    pierTeal: coated("#42887d", "plaster", 0.76, 13, 0.02),
    concrete: coated("#c6c3b8", "plaster", 0.90, 14, 0.032),
    seawall: coated("#8d8b80", "plaster", 0.92, 15, 0.048),
    wetWall: M("#565e53", 0.94),
    fenderDark: M("#2a2f2e", 0.92),
    steel: M("#aeb4b0", 0.48, { metalness: 0.48 }),
    darkSteel: M("#3f494b", 0.52, { metalness: 0.45 }),
    canopyWhite: M("#f6f5ee", 0.62, { side: T.DoubleSide }),
    canopyGlow: M("#fcf7e6", 0.52, { emissive: "#ffe9bc", emissiveIntensity: 0.0 }),
    rampBlue: M("#2c5b82", 0.64, { metalness: 0.25 }),
    rampOrange: M("#c4582f", 0.72),
    // Promenade & street
    paver: coated("#b88069", "paver", 0.92, 21, 0.035),
    granite: coated("#cec8bc", "plaster", 0.84, 22, 0.028),
    graniteDark: coated("#9d988c", "plaster", 0.88, 23, 0.036),
    asphalt: M("#6e7372", 0.94),
    railBlue: M("#6aa8d6", 0.52, { metalness: 0.28 }),
    // Sun Ferry livery (verified from ferry_xin_chao.jpg & ferry_new_ferry_ii.jpg)
    ferryWhite: M("#f3f2eb", 0.55),
    ferryTeal: M("#1c8c9c", 0.48, { metalness: 0.14 }),
    ferryNavy: M("#1c2732", 0.74),
    ferryOrange: M("#d8692c", 0.62),
    ferryDeck: M("#7a837e", 0.86),
    // Glass (registered with hk.glass)
    glass: M("#44606b", 0.22, { metalness: 0.16 }),
    glassWarm: M("#567074", 0.26, { metalness: 0.14 }),
    // Pastel island Tong Lau / village shophouses (verified from praya_2026.jpg, praya_2019.jpg, praya_2018_01.jpg)
    pastel: [
      coated("#e8e4d8", "mosaic", 0.86, 31, 0.015),
      coated("#d2e3dc", "plaster", 0.86, 32, 0.015),
      coated("#d5e2eb", "plaster", 0.86, 33, 0.015),
      coated("#ebd3bc", "plaster", 0.86, 34, 0.015),
      coated("#e5c4be", "plaster", 0.86, 35, 0.015),
      coated("#ebdea9", "plaster", 0.86, 36, 0.015),
      coated("#d49b7b", "plaster", 0.86, 37, 0.018),
      coated("#dde0d4", "mosaic", 0.86, 38, 0.015),
    ],
    roofGrey: M("#8d918c", 0.90),
    roofOrangeTile: coated("#d46a34", "tileRoof", 0.72, 41, 0.045),
    awningRed: coated("#b83e34", "stripeRed", 0.82, 42, 0.01),
    awningBlue: coated("#2b6694", "stripeBlue", 0.82, 43, 0.01),
    awningGreen: coated("#2f7e58", "stripeGreen", 0.82, 44, 0.01),
    awningYellow: M("#d9a93d", 0.82),
    tableGingham: coated("#3cb3a8", "gingham", 0.85, 45, 0.01),
    // Yuk Hui Temple (verified from yuk_hui_2023.jpg, yuk_hui_dragons.jpg, yuk_hui_lions.jpg, yuk_hui_stairs.jpg)
    qingBrick: coated("#788078", "brick", 0.90, 51, 0.036),
    templeTile: coated("#d96b34", "tileRoof", 0.64, 52, 0.052),
    gableWhite: M("#efe9dc", 0.86),
    gableBlack: M("#262b2d", 0.78),
    dragonEmerald: M("#218a57", 0.28, { metalness: 0.14 }), // Vivid glazed Shiwan ceramic green
    pearlBlue: M("#2249b5", 0.22, { metalness: 0.20 }),
    flameRed: M("#cc3226", 0.42),
    gold: M("#d9a83c", 0.34, { metalness: 0.58 }),
    templeRed: M("#9f2622", 0.74),
    stoneLion: coated("#cfc9bc", "plaster", 0.84, 53, 0.035),
    friezeGreen: M("#2a6f59", 0.64),
    ceramicRose: M("#c98b80", 0.56),
    // Pak Tai Temple Playground courts (verified from yuk_hui_court.jpg & aerial_temple.jpg)
    courtGreen: M("#3f8b6d", 0.90),
    courtRed: M("#a95552", 0.90),
    courtLine: M("#f0efe8", 0.85),
    floodBlue: M("#2f68a6", 0.56, { metalness: 0.30 }),
    // Boats & fishing shelter (verified from cc_panoramio_1.jpg, boats_shelter.jpg, approach.jpg)
    sampanGreen: M("#2c8559", 0.76),
    sampanBlue: M("#26679e", 0.76),
    sampanRed: M("#a83b2c", 0.78),
    sampanTeal: M("#2c8a92", 0.76),
    sampanWood: M("#876345", 0.86),
    trawlerHull: M("#2c3438", 0.86),
    trawlerWood: M("#694a34", 0.88),
    tarpGreen: M("#306948", 0.88, { side: T.DoubleSide }),
    tarpBlue: M("#2b5d8c", 0.88, { side: T.DoubleSide }),
    // Welcome monument
    sailGreen: M("#1f6e49", 0.46, { metalness: 0.22 }),
    sailSteel: M("#cfd4d0", 0.34, { metalness: 0.62 }),
    // Trees & lighting
    bark: M("#5e4b3c", 0.94),
    foliage: ["#3d693e", "#4a7846", "#355c37", "#59834d"].map(c => M(c, 0.90)),
    lampWarm: M("#ffdf94", 0.40, { emissive: "#ffca6a", emissiveIntensity: 0.95 }),
    lanternRed: M("#d93624", 0.45, { emissive: "#ff4824", emissiveIntensity: 0.85 }),
    interiorGlow: M("#ffe5a8", 0.65, { emissive: "#ffcf73", emissiveIntensity: 0.12 }),
    bikeColors: ["#2d5e8c", "#a83d38", "#3a7d5c", "#c99636", "#5a6368"].map(c => M(c, 0.55, { metalness: 0.35 })),
  };

  hk.glass("pier_glass", m.glass, 0.36, 12, 1.15);
  hk.glass("shop_glass", m.glassWarm, 0.32, 12, 1.15);
  hk.masonry(m.granite, 1.2, 0.6, 1);
  hk.masonry(m.seawall, 1.6, 0.8, 2);
  hk.satin(m.steel, 0.55);
  hk.satin(m.sailSteel, 0.65);

  const cube = new T.BoxGeometry(1, 1, 1);
  const cyl = new T.CylinderGeometry(1, 1, 1, map ? 6 : 12);
  const cone = new T.ConeGeometry(1, 1, map ? 6 : 12);
  const sphere = new T.IcosahedronGeometry(1, map ? 0 : 1);
  const stamp = new T.Object3D();
  const batches = new Map();
  const quads = new Map();
  const signCache = new Map();

  function inst(group, geo, mat, pos, scale, rot = 0) {
    const key = `${group.id}:${geo.id}:${mat.id}`;
    if (!batches.has(key)) batches.set(key, { group, geo, mat, list: [] });
    stamp.position.copy(pos);
    stamp.scale.copy(scale);
    if (typeof rot === "number") stamp.rotation.set(0, rot, 0);
    else if (Array.isArray(rot)) stamp.rotation.set(rot[0], rot[1], rot[2]);
    else stamp.quaternion.copy(rot);
    stamp.updateMatrix();
    batches.get(key).list.push(stamp.matrix.clone());
  }
  const box = (g, mat, x, y, z, w, h, d, rot = 0) => {
    if (Math.min(w, h, d) > 0.001) inst(g, cube, mat, v(x, y, z), v(w, h, d), rot);
  };
  const tube = (g, mat, x, y, z, r, h, rot = 0) => {
    if (r > 0.001 && h > 0.001) inst(g, cyl, mat, v(x, y, z), v(r, h, r), rot);
  };
  const beam = (g, mat, a, b, w, d = w, geo = cube) => {
    const dir = b.clone().sub(a), len = dir.length();
    if (len < 0.001) return;
    const q = new T.Quaternion().setFromUnitVectors(up, dir.divideScalar(len));
    inst(g, geo, mat, a.clone().lerp(b, 0.5), v(w, len, d), q);
  };
  function mesh(g, geo, mat, cast = true) {
    const o = new T.Mesh(geo, mat);
    o.castShadow = cast && !map && !mat.transparent;
    o.receiveShadow = !map;
    g.add(o);
    return o;
  }
  function poly(g, mat, pts, y, uvScale = 0.2, flip = false) {
    const verts = pts.map(([x, z]) => new T.Vector2(x, -z));
    const tris = T.ShapeUtils.triangulateShape(verts, []);
    if (!tris.length) return null;
    const geo = new T.BufferGeometry();
    geo.setAttribute("position", new T.Float32BufferAttribute(pts.flatMap(([x, z]) => [x, y, z]), 3));
    geo.setAttribute("uv", new T.Float32BufferAttribute(pts.flatMap(([x, z]) => [x * uvScale, z * uvScale]), 2));
    const idx = [];
    for (const tri of tris) {
      const [a, b, c] = tri.map(i => verts[i]);
      const cross = (b.x - a.x) * (c.y - a.y) - (b.y - a.y) * (c.x - a.x);
      const pos = cross > 0 ? tri : [tri[0], tri[2], tri[1]];
      idx.push(...(flip ? [pos[0], pos[2], pos[1]] : pos));
    }
    geo.setIndex(idx);
    geo.computeVertexNormals();
    return mesh(g, geo, mat, false);
  }
  function quad(g, mat, a, b, c, d, uv = null) {
    const key = `${g.id}:${mat.id}`;
    if (!quads.has(key)) quads.set(key, { g, mat, xyz: [], uv: [] });
    const q = quads.get(key);
    const pts = [a, b, c, d];
    for (const i of [0, 1, 2, 0, 2, 3]) {
      q.xyz.push(pts[i].x, pts[i].y, pts[i].z);
      q.uv.push(...(uv ? uv[i] : [pts[i].x * 0.25, pts[i].z * 0.25]));
    }
  }
  function addSign(g, lines, x, y, z, w, h, opts = {}) {
    if (map && !opts.inMap) return null;
    const {
      angle = 0, bg = "#f3f0e4", ink = "#1e3d38", border = null,
      serif = false, vertical = false, doubleSide = false, hex = false,
      subInk = null,
    } = opts;
    const arr = Array.isArray(lines) ? lines : [lines];
    const key = JSON.stringify([arr, bg, ink, border, serif, vertical, hex, subInk, (w / h).toFixed(2)]);
    if (!signCache.has(key)) {
      const H = 192;
      const W = Math.round(clamp(H * (w / h), 96, 1024));
      const tex = makeTex(W, H, (c, width, height) => {
        if (bg) {
          c.fillStyle = bg;
          c.fillRect(0, 0, width, height);
        }
        if (hex) {
          // Authentic Hong Kong black-bordered hexagonal street nameplate
          c.fillStyle = "#191c1e";
          c.fillRect(0, 0, width, height);
          const pad = Math.round(height * 0.08);
          const tip = Math.round(height * 0.28);
          c.fillStyle = "#f5f4ee";
          c.beginPath();
          c.moveTo(tip, pad);
          c.lineTo(width - tip, pad);
          c.lineTo(width - pad, height / 2);
          c.lineTo(width - tip, height - pad);
          c.lineTo(tip, height - pad);
          c.lineTo(pad, height / 2);
          c.closePath();
          c.fill();
        } else if (border) {
          c.strokeStyle = border;
          c.lineWidth = Math.max(4, Math.round(height * 0.04));
          c.strokeRect(c.lineWidth / 2, c.lineWidth / 2, width - c.lineWidth, height - c.lineWidth);
        }
        c.textAlign = "center";
        c.textBaseline = "middle";
        const fam = serif
          ? "'Noto Serif TC', 'Songti TC', Georgia, serif"
          : "'PingFang TC', 'Noto Sans TC', 'Microsoft JhengHei', Arial, sans-serif";
        if (vertical) {
          c.fillStyle = ink;
          const chars = [...arr.join("")];
          const fs = Math.round(Math.min(width * 0.68, (height * 0.84) / Math.max(1, chars.length)));
          c.font = `700 ${fs}px ${fam}`;
          chars.forEach((ch, i) => {
            c.fillText(ch, width / 2, height * (i + 0.5) / chars.length, width * 0.88);
          });
        } else {
          arr.forEach((line, i) => {
            c.fillStyle = i > 0 && subInk ? subInk : ink;
            const ratio = arr.length === 1 ? 0.56 : i === 0 ? 0.44 : 0.25;
            c.font = `700 ${Math.round(height * ratio)}px ${fam}`;
            const yy = arr.length === 1 ? height * 0.52 : height * (0.33 + i * 0.38);
            c.fillText(line, width / 2, yy, width * 0.88);
          });
        }
      }, false);
      signCache.set(key, new T.MeshBasicMaterial({
        map: tex,
        transparent: !bg,
        depthWrite: !!bg,
        alphaTest: bg ? 0 : 0.05,
        side: doubleSide ? T.DoubleSide : T.FrontSide,
      }));
    }
    const o = mesh(g, new T.PlaneGeometry(w, h), signCache.get(key), false);
    o.position.set(x, y, z);
    o.rotation.y = angle;
    return o;
  }

  function frame(g, ox, oy, oz, rotY = 0) {
    const c = Math.cos(rotY), s = Math.sin(rotY);
    const pt = (lx, ly, lz) => v(ox + c * lx + s * lz, oy + ly, oz - s * lx + c * lz);
    const qBase = new T.Quaternion().setFromAxisAngle(up, rotY);
    const composeRot = extra => {
      if (!extra) return rotY;
      if (typeof extra === "number") return rotY + extra;
      return qBase.clone().multiply(new T.Quaternion().setFromEuler(new T.Euler(extra[0], extra[1], extra[2])));
    };
    return {
      g, ox, oy, oz, rotY, pt,
      box: (mat, lx, ly, lz, w, h, d, extraRot = 0) => box(g, mat, ox + c * lx + s * lz, oy + ly, oz - s * lx + c * lz, w, h, d, composeRot(extraRot)),
      tube: (mat, lx, ly, lz, r, h, extraRot = 0) => tube(g, mat, ox + c * lx + s * lz, oy + ly, oz - s * lx + c * lz, r, h, composeRot(extraRot)),
      beam: (mat, a, b, w, d = w, geo = cube) => beam(g, mat, pt(...a), pt(...b), w, d, geo),
      sign: (lines, lx, ly, lz, w, h, opts = {}) => addSign(g, lines, ox + c * lx + s * lz, oy + ly, oz - s * lx + c * lz, w, h, { ...opts, angle: rotY + (opts.angle ?? 0) }),
    };
  }

  function addTree(x, y, z, h = 6.5, rad = 3.2, seed = 1) {
    const r = rng(seed);
    tube(treeGroup, m.bark, x, y + h * 0.28, z, rad * 0.085, h * 0.56);
    if (!map) {
      // Subtle flared root buttresses & fork branches for coastal banyans
      for (let b = 0; b < 3; b++) {
        const ba = b * 2.1 + r() * 0.5;
        beam(treeGroup, m.bark, v(x, y + h * 0.48, z), v(x + Math.cos(ba) * rad * 0.45, y + h * 0.72, z + Math.sin(ba) * rad * 0.45), rad * 0.045, rad * 0.045, cyl);
      }
    }
    const blobs = map ? 4 : 13;
    for (let i = 0; i < blobs; i++) {
      const a = (i / blobs) * Math.PI * 2 + r() * 0.9;
      const layer = i < 3 ? 0 : i < 8 ? 1 : 2;
      const dist = layer === 0 ? rad * (0.12 + r() * 0.18) : rad * (0.32 + r() * 0.42);
      const ry = y + h * (layer === 0 ? 0.84 : layer === 1 ? 0.69 + r() * 0.12 : 0.58 + r() * 0.10);
      const sr = rad * (layer === 0 ? 0.46 : layer === 1 ? 0.34 + r() * 0.14 : 0.26 + r() * 0.12);
      inst(treeGroup, sphere, m.foliage[i % m.foliage.length], v(x + Math.cos(a) * dist, ry, z + Math.sin(a) * dist), v(sr, sr * 0.68, sr));
    }
  }

  function addLamp(x, y, z, color = "#ffd082", intensity = 22, dist = 16) {
    if (map || connected) return;
    const lt = new T.PointLight(color, intensity, dist, 1.8);
    lt.position.set(x, y, z);
    nightGroup.add(lt);
  }

  const k = {
    T, map, connected, hk, root, WATER_Y, QUAY_Y,
    pierGroup, pubPierGroup, ferryGroup, shopGroup, templeGroup, courtGroup,
    groundGroup, seawallGroup, boatGroup, treeGroup, waterGroup, nightGroup,
    v, up, clamp, mix, rng, M, m, cube, cyl, cone, sphere,
    inst, box, tube, beam, mesh, poly, quad, addSign, frame, addTree, addLamp,
  };

  // Build all 3 primary architectural ensembles (every root script contributes to map + close!)
  window.buildCheungChauPier(k);
  window.buildCheungChauWaterfront(k);
  window.buildCheungChauTemple(k);

  // Close-only rich street/harbour/temple detail pass (only loaded in mapExterior & viewer)
  if (!map && window.buildCheungChauCloseDetails) {
    window.buildCheungChauCloseDetails(k);
  }

  // Finalize batched quads
  for (const { g, mat, xyz, uv } of quads.values()) {
    const geo = new T.BufferGeometry();
    geo.setAttribute("position", new T.Float32BufferAttribute(xyz, 3));
    geo.setAttribute("uv", new T.Float32BufferAttribute(uv, 2));
    geo.computeVertexNormals();
    mesh(g, geo, mat, g !== groundGroup && g !== seawallGroup && g !== waterGroup);
  }

  // Finalize instanced meshes
  for (const { group, geo, mat, list } of batches.values()) {
    const im = new T.InstancedMesh(geo, mat, list.length);
    for (let i = 0; i < list.length; i++) im.setMatrixAt(i, list[i]);
    im.instanceMatrix.needsUpdate = true;
    im.computeBoundingBox();
    im.castShadow = !map && !mat.transparent && group !== nightGroup && group !== waterGroup && group !== groundGroup;
    im.receiveShadow = !map;
    group.add(im);
  }

  // Reflective harbour water in studio viewer only (map uses MapLibre basemap water!)
  let waterRef = null;
  if (!map && !connected && window.taiOReflectiveWater) {
    waterRef = window.taiOReflectiveWater(T, waterGroup, WATER_Y, 640, 260, {
      center: [-175, 58],
      shoreline: true,
      reflectionStrength: 0.92,
      bodyTint: "#8dc6c2",
      rippleStrength: 0.9,
    });
  }

  // Views: all 9 views matching landmark.json
  const day = [1.0, 1.0, 1.0];
  const warm = [1.04, 0.98, 0.90];
  const soft = [0.92, 0.95, 0.98];
  const nightScale = [0.20, 0.22, 0.36];

  root.userData.detailViews = {
    orbit: {
      target: [-155, 5.5, 6],
      theta: 0.46,
      phi: 1.04,
      span: 225,
      frameWidth: 385,
      lightScale: day,
      mobile: { target: [-145, 5.5, 6], theta: 0.44, phi: 1.00, span: 265, frameWidth: 275 },
    },
    pier: {
      target: [2, 5.8, 7],
      theta: 0.94,
      phi: 1.34,
      distance: 64,
      fieldOfView: 48,
      lightScale: day,
      mobile: { distance: 74, fieldOfView: 54 },
    },
    entrance: {
      target: [6.0, 4.3, -30.4],
      theta: 2.86,
      phi: 1.48,
      distance: 17.8,
      fieldOfView: 64,
      lightScale: warm,
      mobile: { target: [5.5, 4.3, -30.4], theta: 2.84, distance: 19.5, fieldOfView: 68 },
    },
    praya: {
      target: [-56, 4.8, -32.5],
      theta: -0.92,
      phi: 1.48,
      distance: 44,
      fieldOfView: 54,
      lightScale: warm,
      mobile: { distance: 50, fieldOfView: 60 },
    },
    shelter: {
      target: [-105, 3.8, 34],
      theta: 0.64,
      phi: 1.38,
      distance: 78,
      fieldOfView: 50,
      lightScale: soft,
      mobile: { distance: 88, fieldOfView: 56 },
    },
    temple: {
      target: [-421.5, 6.8, -5.5],
      theta: 0.34,
      phi: 1.45,
      distance: 29.5,
      fieldOfView: 49,
      lightScale: day,
      mobile: { distance: 34.5, fieldOfView: 55 },
    },
    courtyard: {
      target: [-406, 5.8, 24],
      theta: 0.66,
      phi: 1.24,
      distance: 74,
      fieldOfView: 50,
      lightScale: day,
      mobile: { distance: 86, fieldOfView: 56 },
    },
    aerial: {
      target: [-175, 4, 14],
      theta: 0.25,
      phi: 0.34,
      span: 420,
      frameWidth: 590,
      lightScale: soft,
      mobile: { span: 480, frameWidth: 460 },
    },
    night: {
      target: [-14, 5.8, -2],
      theta: 0.88,
      phi: 1.32,
      distance: 76,
      fieldOfView: 50,
      lightScale: nightScale,
      exposure: 1.28,
      mobile: { distance: 88, fieldOfView: 56 },
    },
  };

  root.userData.mapDatum = -QUAY_Y;
  root.userData.setPreviewView = id => {
    const isNight = id === "night";
    nightGroup.visible = !map && isNight;
    hk.strength.value = isNight ? 0.12 : 1.0;
    m.canopyGlow.emissiveIntensity = isNight ? 0.95 : 0.0;
    m.interiorGlow.emissiveIntensity = isNight ? 1.15 : 0.12;
    m.glass.emissive.setHex(isNight ? 0xc28632 : 0x000000);
    m.glass.emissiveIntensity = isNight ? 0.72 : 0.0;
    m.glassWarm.emissive.setHex(isNight ? 0xe6a13c : 0x000000);
    m.glassWarm.emissiveIntensity = isNight ? 0.88 : 0.0;
    if (waterRef) waterRef.setLevel(WATER_Y, isNight);
  };
  root.userData.setPreviewView("orbit");
  hk.finish();
  return root;
};
