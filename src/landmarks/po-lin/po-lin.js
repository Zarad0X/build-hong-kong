/* Po Lin Monastery (寶蓮禪寺), Ngong Ping, Lantau Island.
 * Local metres about Main Shrine Hall (OSM way/46486825, heading 86.95°):
 * +Z faces W (267°) toward Ngong Ping Piazza, -Z faces E toward Grand Hall of
 * Ten Thousand Buddhas (way/486775882), -X is N (Drum Tower / Restaurant),
 * +X is S (Bell Tower / South Wing). Zero overlap with neighbour `tian`. */
window.buildPoLin = function buildPoLin(detail) {
  const T = window.THREE;
  const far = detail === "map";
  const root = new T.Group();
  const hk = window.makeHKFinishes(root, detail);
  const { lerp, clamp } = T.MathUtils;
  const PI = Math.PI, TAU = 2 * PI;
  const v = (x, y, z) => new T.Vector3(x, y, z);

  const grp = (name, p = root) => {
    const g = new T.Group();
    g.name = name;
    p.add(g);
    return g;
  };

  // Top-level named groups (ground, planting & night are registered as scenery)
  const gGround = grp("po_lin_ground");
  const gArchway = grp("po_lin_archway");
  const gWeituo = grp("po_lin_weituo");
  const gCourt = grp("po_lin_courtyard");
  const gMain = grp("po_lin_main_hall");
  const gWanfo = grp("po_lin_wanfo_hall");
  const gWings = grp("po_lin_wings");
  const gPlanting = grp("po_lin_planting");
  const gNight = grp("po_lin_night");

  // Deterministic PRNG for procedural textures and foliage
  let seed = 19062014;
  function rand() {
    seed = (Math.imul(1664525, seed) + 1013904223) >>> 0;
    return seed / 4294967296;
  }

  function makeTex(w, h, draw, repeat = true) {
    const c = document.createElement("canvas");
    c.width = w;
    c.height = h;
    draw(c.getContext("2d"), w, h);
    const tex = new T.CanvasTexture(c);
    tex.colorSpace = T.SRGBColorSpace;
    tex.anisotropy = far ? 2 : 8;
    if (repeat) tex.wrapS = tex.wrapT = T.RepeatWrapping;
    return tex;
  }

  const mat = (color, roughness = 0.82, extra = {}) =>
    new T.MeshStandardMaterial({ color, roughness, ...extra });

  // Procedural masonry, courtyard grid & glazed ceramic tile textures
  function ashlarTex(baseRGB, joint, rows, cols) {
    return makeTex(256, 256, (c, w, h) => {
      c.fillStyle = joint;
      c.fillRect(0, 0, w, h);
      const cw = w / cols, ch = h / rows;
      for (let j = 0; j < rows; j++) {
        for (let i = -1; i <= cols; i++) {
          const x = (i + (j % 2) * 0.5) * cw;
          const y = j * ch;
          const d = Math.round((rand() - 0.5) * 20);
          c.fillStyle = `rgb(${baseRGB.map(n => clamp(n + d, 0, 255)).join(",")})`;
          c.fillRect(x + 1.1, y + 1.1, cw - 2.1, ch - 2.1);
          c.fillStyle = "rgba(255,250,238,0.14)";
          c.fillRect(x + 1.1, y + 1.1, cw - 2.1, 1.3);
        }
      }
      for (let k = 0; k < 2800; k++) {
        c.fillStyle = k % 3 ? "rgba(42,40,36,0.13)" : "rgba(255,252,240,0.14)";
        const s = 0.5 + rand() * 1.4;
        c.fillRect(rand() * w, rand() * h, s, s);
      }
    });
  }

  const courtGridTex = makeTex(256, 256, (c, w, h) => {
    c.fillStyle = "#c0bfb8";
    c.fillRect(0, 0, w, h);
    for (let y = 0; y < h; y += 32) {
      for (let x = 0; x < w; x += 32) {
        const d = Math.round((rand() - 0.5) * 14);
        c.fillStyle = `rgb(${188 + d},${186 + d},${180 + d})`;
        c.fillRect(x + 1, y + 1, 30, 30);
      }
    }
    // Signature dark charcoal granite grid bands seen across Po Lin courtyard
    c.fillStyle = "#5c605e";
    c.fillRect(0, 0, w, 12);
    c.fillRect(0, 0, 12, h);
    c.fillStyle = "#484c4a";
    c.fillRect(0, 12, w, 2);
    c.fillRect(12, 0, 2, h);
  });

  const groundGardenTex = makeTex(256, 256, (c, w, h) => {
    c.fillStyle = "#586a4e";
    c.fillRect(0, 0, w, h);
    for (let k = 0; k < 4200; k++) {
      c.fillStyle = k % 3 === 0 ? "rgba(112,130,88,0.22)" : k % 3 === 1 ? "rgba(56,74,48,0.24)" : "rgba(130,122,96,0.14)";
      const s = 1 + rand() * 4.5;
      c.fillRect(rand() * w, rand() * h, s, s);
    }
  });
  groundGardenTex.repeat.set(16, 20);

  function roofTileTex(palette, baseHex) {
    return makeTex(256, 256, (c, w, h) => {
      c.fillStyle = baseHex;
      c.fillRect(0, 0, w, h);
      for (let x = 0; x < w; x += 16) {
        c.fillStyle = palette[Math.floor(rand() * palette.length)];
        c.fillRect(x + 1, 0, 13.5, h);
        c.fillStyle = "rgba(255,244,200,0.34)";
        c.fillRect(x + 3.5, 0, 2.5, h);
        c.fillStyle = "rgba(48,22,8,0.28)";
        c.fillRect(x + 13, 0, 2.5, h);
        for (let y = 0; y < h; y += 26) {
          c.fillStyle = "rgba(58,28,12,0.22)";
          c.fillRect(x + 1, y + ((x >> 4) % 2) * 3, 14, 1.5);
        }
      }
    });
  }

  const goldTileTex = roofTileTex(
    ["#db852c", "#d07822", "#e29034", "#c96e1c", "#de8a30", "#d47d26"],
    "#b8621a"
  );
  const stoneTileTex = roofTileTex(
    ["#b8b7b0", "#aeaea6", "#c0bfb8", "#a4a49c"],
    "#8e8e87"
  );
  const terraTileTex = roofTileTex(
    ["#b65e44", "#a9543c", "#c0684c", "#9c4c36"],
    "#89422e"
  );

  const friezeTex = makeTex(512, 128, (c, w, h) => {
    c.fillStyle = "#183e56";
    c.fillRect(0, 0, w, h);
    c.fillStyle = "#1f6152";
    c.fillRect(0, 14, w, h - 28);
    c.strokeStyle = "#e0b752";
    c.lineWidth = 4;
    c.strokeRect(5, 8, w - 10, h - 16);
    c.fillStyle = "#1c4a82";
    c.beginPath();
    c.moveTo(46, h / 2);
    c.lineTo(86, 22);
    c.lineTo(w - 86, 22);
    c.lineTo(w - 46, h / 2);
    c.lineTo(w - 86, h - 22);
    c.lineTo(86, h - 22);
    c.closePath();
    c.fill();
    c.stroke();
    c.strokeStyle = "#ecc45e";
    c.lineWidth = 5;
    for (let i = 0; i < 4; i++) {
      const cx = 128 + i * 85;
      c.beginPath();
      c.arc(cx, h / 2, 20, 0.2, PI * 1.65);
      c.stroke();
      c.beginPath();
      c.arc(cx + 18, h / 2 - 4, 11, PI * 0.6, TAU);
      c.stroke();
    }
    c.fillStyle = "#9e2722";
    c.fillRect(0, 0, w, 7);
    c.fillRect(0, h - 7, w, 7);
  });

  const latticeDoorTex = makeTex(256, 512, (c, w, h) => {
    c.fillStyle = "#6c3024";
    c.fillRect(0, 0, w, h);
    c.strokeStyle = "#481c14";
    c.lineWidth = 10;
    c.strokeRect(6, 6, w - 12, h - 12);
    c.fillStyle = "#2b1610";
    c.fillRect(22, 68, w - 44, 236);
    c.strokeStyle = "#914d36";
    c.lineWidth = 4;
    for (let y = 78; y < 298; y += 26) {
      for (let x = 32; x < w - 32; x += 26) {
        c.strokeRect(x, y, 22, 22);
        c.beginPath();
        c.moveTo(x, y);
        c.lineTo(x + 22, y + 22);
        c.moveTo(x + 22, y);
        c.lineTo(x, y + 22);
        c.stroke();
      }
    }
    c.fillStyle = "#7a3b2b";
    c.fillRect(22, 326, w - 44, 152);
    c.strokeStyle = "#522217";
    c.lineWidth = 5;
    c.strokeRect(26, 330, w - 52, 144);
    c.strokeStyle = "#9e5940";
    c.lineWidth = 3;
    c.beginPath();
    c.arc(w / 2, 405, 36, 0, TAU);
    c.stroke();
  }, false);

  const stoneReliefTex = makeTex(256, 256, (c, w, h) => {
    c.fillStyle = "#aba99f";
    c.fillRect(0, 0, w, h);
    c.strokeStyle = "#7f7e76";
    c.lineWidth = 8;
    c.strokeRect(10, 10, w - 20, h - 20);
    c.fillStyle = "#bab8ae";
    c.beginPath();
    c.ellipse(w / 2, 92, 48, 56, 0, 0, TAU);
    c.fill();
    c.strokeStyle = "#8a8980";
    c.lineWidth = 3;
    c.stroke();
    c.beginPath();
    c.ellipse(w / 2, 175, 58, 42, 0, 0, TAU);
    c.fill();
    c.stroke();
  }, false);

  const ashlarMap = ashlarTex([168, 165, 156], "#7a7870", 8, 6);
  const finePaveMap = ashlarTex([192, 190, 182], "#a2a098", 12, 12);
  finePaveMap.repeat.set(14, 18);
  const brickMap = ashlarTex([154, 86, 72], "#c5b7ac", 12, 8);

  const M = {
    courtPave: mat("#d6d5ce", 0.90, { map: courtGridTex }),
    forePave: mat("#d4d3cb", 0.90, { map: courtGridTex.clone() }),
    plazaStone: mat("#c8c6be", 0.91, { map: finePaveMap }),
    gardenGround: mat("#627356", 0.96, { map: groundGardenTex }),
    granite: mat("#b9b7ae", 0.90, { map: ashlarMap, bumpMap: ashlarMap, bumpScale: 0.025 }),
    graniteLight: mat("#dcdbd3", 0.85),
    marble: mat("#e6e5de", 0.80),
    marbleRail: mat("#dcdbd4", 0.82),
    stoneDark: mat("#76766f", 0.92),
    stoneCarved: mat("#b6b5ac", 0.83),
    stoneRelief: mat("#b9b8af", 0.85, { map: stoneReliefTex }),
    plasterWhite: mat("#eae8e0", 0.86),
    plasterCream: mat("#e3d6ad", 0.86),
    imperialYellow: mat("#d8b654", 0.82),
    coralPink: mat("#d48a7f", 0.84),
    terraBrick: mat("#b56452", 0.88, { map: brickMap }),
    vermilion: mat("#a42822", 0.58),
    darkRed: mat("#6d1e1a", 0.68),
    mahogany: mat("#5a2018", 0.60),
    doorWood: mat("#9c5840", 0.72, { map: latticeDoorTex }),
    dougongGreen: mat("#1e6450", 0.68),
    dougongBlue: mat("#293d72", 0.68),
    frieze: mat("#ece6d0", 0.66, { map: friezeTex }),
    gold: mat("#dfb14b", 0.40, { metalness: 0.42 }),
    brightGold: mat("#f0c659", 0.34, { metalness: 0.52 }),
    bronze: mat("#4b5449", 0.52, { metalness: 0.46 }),
    bronzeDark: mat("#333a33", 0.58, { metalness: 0.42 }),
    steel: mat("#b8bec2", 0.32, { metalness: 0.78 }),
    darkVoid: mat("#1e1511", 0.95),
    water: mat("#2f635c", 0.22, { metalness: 0.15 }),
    lampGlow: mat("#ffd98a", 0.45, { emissive: "#f2a43b", emissiveIntensity: 0.65 }),
    roofGold: mat("#ea9c48", 0.44, { map: goldTileTex, bumpMap: goldTileTex, bumpScale: 0.03, side: T.DoubleSide }),
    roofGoldRidge: mat("#d6842c", 0.48, { metalness: 0.08 }),
    roofGoldTile: mat("#dc862d", 0.46, { metalness: 0.06 }),
    roofStone: mat("#c4c3bc", 0.82, { map: stoneTileTex, side: T.DoubleSide }),
    roofStoneRidge: mat("#9d9d96", 0.85),
    roofTerra: mat("#bf6c50", 0.76, { map: terraTileTex, side: T.DoubleSide }),
    roofTerraRidge: mat("#9a4d36", 0.78),
    gableCrimson: mat("#8f241f", 0.72),
    foliage: ["#3b5c37", "#4a6c40", "#587946", "#314e31", "#65844e", "#44623a"].map(c => mat(c, 0.94)),
    flowerPink: mat("#c96b96", 0.82),
    bark: mat("#5c4e3e", 0.95),
  };
  M.forePave.map.needsUpdate = true;
  M.forePave.map.repeat.set(9, 5);
  hk.satin(M.gold, 0.32);
  hk.satin(M.brightGold, 0.42);
  hk.satin(M.bronze, 0.30);
  hk.satin(M.bronzeDark, 0.25);
  hk.satin(M.steel, 0.48);
  hk.masonry(M.granite, 0.90, 0.42, 1);

  // Shared primitive geometries + instanced & faceted mesh batchers
  const boxGeo = new T.BoxGeometry(1, 1, 1);
  const cylGeo = new T.CylinderGeometry(1, 1, 1, far ? 8 : 16);
  const octGeo = new T.CylinderGeometry(1, 1, 1, 8);
  const tileGeo = new T.CylinderGeometry(1, 1, 1, far ? 4 : 6);
  const sphereGeo = new T.SphereGeometry(1, far ? 7 : 12, far ? 5 : 8);
  // Crisp faceted icosahedron (detail=0) gives natural irregular subtropical canopies rather than smooth spheres
  const leafGeo = new T.IcosahedronGeometry(1, 0);
  const up = v(0, 1, 0);
  const dummy = new T.Object3D();
  const instances = new Map();
  const facets = new Map();

  function inst(p, g, m, x, y, z, sx, sy, sz, rot = 0) {
    const key = p.id + "|" + g.id + "|" + m.id;
    let bucket = instances.get(key);
    if (!bucket) {
      bucket = { p, g, m, mats: [] };
      instances.set(key, bucket);
    }
    dummy.position.set(x, y, z);
    dummy.scale.set(sx, sy, sz);
    if (typeof rot === "number") dummy.rotation.set(0, rot, 0);
    else dummy.quaternion.copy(rot);
    dummy.updateMatrix();
    bucket.mats.push(dummy.matrix.clone());
  }

  const box = (p, m, x, y, z, w, h, d, a = 0) => inst(p, boxGeo, m, x, y, z, w, h, d, a);
  const cyl = (p, m, x, y, z, r, h, a = 0) => inst(p, cylGeo, m, x, y, z, r, h, r, a);
  const oct = (p, m, x, y, z, r, h, a = 0) => inst(p, octGeo, m, x, y, z, r, h, r, a);
  const ball = (p, m, x, y, z, rx, ry, rz, a = 0) => inst(p, sphereGeo, m, x, y, z, rx, ry, rz, a);

  function beam(p, m, a, b, w, d = w, g = boxGeo) {
    const q = b.clone().sub(a);
    const L = q.length();
    if (L < 1e-4) return;
    const mid = a.clone().lerp(b, 0.5);
    const quat = new T.Quaternion().setFromUnitVectors(up, q.divideScalar(L));
    inst(p, g, m, mid.x, mid.y, mid.z, w, L, d, quat);
  }

  function addFace(p, m, pts, uvs) {
    const key = p.id + "|" + m.id;
    let b = facets.get(key);
    if (!b) {
      b = { p, m, pos: [], uv: [], idx: [] };
      facets.set(key, b);
    }
    const base = b.pos.length / 3;
    for (const q of pts) b.pos.push(q.x, q.y, q.z);
    b.uv.push(...uvs);
    for (let i = 2; i < pts.length; i++) b.idx.push(base, base + i - 1, base + i);
  }

  function quad(p, m, a, b, c, d, u = 1, vv = 1) {
    addFace(p, m, [a, b, c, d], [0, 0, u, 0, u, vv, 0, vv]);
  }

  function frame(p, x, z, angle = 0) {
    const c = Math.cos(angle), s = Math.sin(angle);
    return {
      p, x, z, angle,
      pt: (u, y, d = 0) => v(x + u * c + d * s, y, z - u * s + d * c),
      box: (m, u, y, d, w, h, dep) => box(p, m, x + u * c + d * s, y, z - u * s + d * c, w, h, dep, angle),
      cyl: (m, u, y, d, r, h) => cyl(p, m, x + u * c + d * s, y, z - u * s + d * c, r, h, angle),
      oct: (m, u, y, d, r, h) => oct(p, m, x + u * c + d * s, y, z - u * s + d * c, r, h, angle),
      ball: (m, u, y, d, rx, ry, rz) => ball(p, m, x + u * c + d * s, y, z - u * s + d * c, rx, ry, rz, angle),
    };
  }

  // Track close-up hook positions (populated identically for mapExterior & viewer)
  const anchors = {
    chiwens: [],
    cauldrons: [],
    dragonPillars: [],
    lions: [],
    lotusPosts: [],
    dougongBands: [],
    plaques: [],
    pendants: [],
  };

  // Curved Chinese Hip-and-Gable Roof (歇山頂) — watertight corner ridges & gable verges
  function buildHipGableRoof(f, {
    w, d, y, rise, tone = "gold", hip = 0.56, inset = w * 0.17,
    upturn = 0.48, chiwenScale = 1.0, roofTiles = true, hasRidge = true
  }) {
    const roofM = tone === "stone" ? M.roofStone : tone === "terra" ? M.roofTerra : M.roofGold;
    const ridgeM = tone === "stone" ? M.roofStoneRidge : tone === "terra" ? M.roofTerraRidge : M.roofGoldRidge;
    const tileM = tone === "stone" ? M.roofStoneRidge : tone === "terra" ? M.roofTerraRidge : M.roofGoldTile;
    const soffitM = tone === "stone" ? M.stoneDark : M.darkRed;
    const X = w / 2, Z = d / 2;
    const top = t => y + rise * (0.34 * t + 0.66 * t * t);
    const xAt = t => X - inset * Math.min(1, t / hip);
    const zAt = t => Z * (1 - t);
    // Upturn smoothly fades to 0 at t = hip so hip ridge and gable verge sit completely flush on roof
    const lift = t => t < hip ? Math.pow(1 - t / hip, 1.8) : 0;
    const front = (u, t, s) => f.pt(u * xAt(t), top(t) + upturn * Math.abs(u) ** 5 * lift(t), s * zAt(t));
    const end = (u, t, s) => f.pt(s * xAt(t), top(t) + upturn * lift(t), u * zAt(t));
    const rows = far ? 4 : 7;
    const cols = far ? 8 : 16;

    for (const s of [-1, 1]) {
      for (let j = 0; j < rows; j++) {
        for (let i = 0; i < cols; i++) {
          const t0 = j / rows, t1 = (j + 1) / rows;
          const u0 = lerp(-1, 1, i / cols), u1 = lerp(-1, 1, (i + 1) / cols);
          const tu0 = i * (w / cols) / 2.2, tu1 = (i + 1) * (w / cols) / 2.2;
          const tv0 = j * (Z / rows) / 2.0, tv1 = (j + 1) * (Z / rows) / 2.0;
          const pts = s > 0
            ? [front(u0, t0, s), front(u1, t0, s), front(u1, t1, s), front(u0, t1, s)]
            : [front(u1, t0, s), front(u0, t0, s), front(u0, t1, s), front(u1, t1, s)];
          addFace(f.p, roofM, pts, [tu0, tv0, tu1, tv0, tu1, tv1, tu0, tv1]);
        }
      }
      const eCols = Math.max(4, Math.ceil(cols * 0.5));
      for (let j = 0; j < rows - 1; j++) {
        const t0 = (j / (rows - 1)) * hip, t1 = ((j + 1) / (rows - 1)) * hip;
        for (let i = 0; i < eCols; i++) {
          const u0 = lerp(-1, 1, i / eCols), u1 = lerp(-1, 1, (i + 1) / eCols);
          const pts = s > 0
            ? [end(u1, t0, s), end(u0, t0, s), end(u0, t1, s), end(u1, t1, s)]
            : [end(u0, t0, s), end(u1, t0, s), end(u1, t1, s), end(u0, t1, s)];
          quad(f.p, roofM, pts[0], pts[1], pts[2], pts[3], 0.65, 0.55);
        }
      }
      // Gable tympanum (山花) & flush bargeboard verges
      const ga = end(-1, hip, s), gb = end(1, hip, s);
      const peak = f.pt(s * (X - inset), top(1) + 0.04, 0);
      const gableMat = tone === "stone" ? M.graniteLight : M.gableCrimson;
      addFace(f.p, gableMat, [ga, gb, peak], [0, 0, 1, 0, 0.5, 1]);
      addFace(f.p, gableMat, [gb, ga, peak], [1, 0, 0, 0, 0.5, 1]);
      beam(f.p, ridgeM, ga, gb, 0.16, 0.16);
      if (tone === "gold") {
        const gc = ga.clone().lerp(gb, 0.5).lerp(peak, 0.38);
        ball(f.p, M.gold, gc.x, gc.y, gc.z, 0.16, 0.34, 0.34, f.angle);
      }

      // Flush curved hip & gable ridges
      for (const sideX of [-1, 1]) {
        let prev = front(sideX, 0, s).add(v(0, 0.07, 0));
        for (let k = 1; k <= rows; k++) {
          const tk = k / rows;
          const cur = front(sideX, tk, s).add(v(0, 0.07, 0));
          beam(f.p, ridgeM, prev, cur, 0.13, 0.14, tileGeo);
          if (!far && tone === "gold" && k <= 2 && chiwenScale >= 0.7) {
            const pBeast = prev.clone().lerp(cur, 0.35).add(v(0, 0.14, 0));
            box(f.p, M.gold, pBeast.x, pBeast.y, pBeast.z, 0.11, 0.19, 0.13, f.angle);
          }
          prev = cur;
        }
      }

      // Eave soffit fascia beams
      for (let i = 0; i < cols; i++) {
        const u0 = lerp(-1, 1, i / cols), u1 = lerp(-1, 1, (i + 1) / cols);
        beam(f.p, soffitM, front(u0, 0, s).add(v(0, -0.11, 0)), front(u1, 0, s).add(v(0, -0.11, 0)), 0.18, 0.20);
      }
      for (let i = 0; i < eCols; i++) {
        const u0 = lerp(-1, 1, i / eCols), u1 = lerp(-1, 1, (i + 1) / eCols);
        beam(f.p, soffitM, end(u0, 0, s).add(v(0, -0.11, 0)), end(u1, 0, s).add(v(0, -0.11, 0)), 0.18, 0.20);
      }

      // Close-up 3D glazed barrel-tile ribs following the concave curve & hip break flush
      if (!far && roofTiles && tone !== "terra") {
        const nTiles = Math.min(72, Math.max(18, Math.round(w / 0.42)));
        const tPts = [0, hip * 0.45, hip, lerp(hip, 0.99, 0.5), 0.99];
        for (let i = 0; i <= nTiles; i++) {
          const u = lerp(-1, 1, i / nTiles);
          let prev = front(u, tPts[0], s).add(v(0, 0.042, 0));
          for (let k = 1; k < tPts.length; k++) {
            const cur = front(u, tPts[k], s).add(v(0, 0.048, 0));
            beam(f.p, tileM, prev, cur, k === 1 ? 0.068 : 0.060, k === 1 ? 0.068 : 0.060, tileGeo);
            prev = cur;
          }
        }
      }
    }

    // Main horizontal roof ridge beam (正脊) + Chiwen dragons
    if (hasRidge) {
      const rHalf = Math.max(0.5, X - inset);
      const rY = top(1) + 0.15;
      const trimM = tone === "stone" ? M.stoneCarved : M.gold;
      beam(f.p, ridgeM, f.pt(-rHalf, rY, 0), f.pt(rHalf, rY, 0), 0.28, 0.24);
      beam(f.p, trimM, f.pt(-rHalf + 0.15, rY + 0.18, 0), f.pt(rHalf - 0.15, rY + 0.18, 0), 0.13, 0.13);
      if (tone !== "stone") {
        const midTop = f.pt(0, rY + 0.30, 0);
        ball(f.p, M.gold, midTop.x, midTop.y, midTop.z, 0.18 * chiwenScale, 0.26 * chiwenScale, 0.18 * chiwenScale);
      }
      if (chiwenScale > 0) {
        for (const s of [-1, 1]) {
          const cp = f.pt(s * (rHalf - 0.12), rY + 0.05, 0);
          if (far) {
            box(f.p, ridgeM, cp.x, cp.y + 0.42 * chiwenScale, cp.z, 0.36 * chiwenScale, 0.85 * chiwenScale, 0.24 * chiwenScale, f.angle);
          } else {
            anchors.chiwens.push({
              p: f.p,
              pos: cp,
              rot: f.angle + (s > 0 ? PI : 0),
              scale: chiwenScale,
              mat: tone === "stone" ? M.stoneCarved : M.roofGoldRidge,
            });
          }
        }
      }
    }
  }

  // Perimeter Lower Hip Eave Skirt (重簷腰簷)
  function buildPerimeterEave(f, { wOut, dOut, wIn, dIn, yBot, yTop, upturn = 0.42, tone = "gold" }) {
    const roofM = tone === "stone" ? M.roofStone : M.roofGold;
    const ridgeM = tone === "stone" ? M.roofStoneRidge : M.roofGoldRidge;
    const tileM = M.roofGoldTile;
    const rows = far ? 2 : 4;
    const colsX = far ? 8 : 16;
    const colsZ = far ? 6 : 12;

    const ptSide = (side, u, t) => {
      const y = lerp(yBot, yTop, 0.38 * t + 0.62 * t * t) + upturn * Math.abs(u) ** 5 * (1 - t) ** 1.6;
      const hx = lerp(wOut / 2, wIn / 2, t);
      const hz = lerp(dOut / 2, dIn / 2, t);
      if (side === 0) return f.pt(u * hx, y, hz);
      if (side === 1) return f.pt(u * hx, y, -hz);
      if (side === 2) return f.pt(hx, y, u * hz);
      return f.pt(-hx, y, u * hz);
    };

    for (let side = 0; side < 4; side++) {
      const cols = side < 2 ? colsX : colsZ;
      const span = side < 2 ? wOut : dOut;
      for (let j = 0; j < rows; j++) {
        const t0 = j / rows, t1 = (j + 1) / rows;
        for (let i = 0; i < cols; i++) {
          const u0 = lerp(-1, 1, i / cols), u1 = lerp(-1, 1, (i + 1) / cols);
          const p00 = ptSide(side, u0, t0), p10 = ptSide(side, u1, t0);
          const p11 = ptSide(side, u1, t1), p01 = ptSide(side, u0, t1);
          const flip = side === 1 || side === 2;
          const pts = flip ? [p10, p00, p01, p11] : [p00, p10, p11, p01];
          const tu0 = i * (span / cols) / 2.2, tu1 = (i + 1) * (span / cols) / 2.2;
          addFace(f.p, roofM, pts, [tu0, t0 * 1.4, tu1, t0 * 1.4, tu1, t1 * 1.4, tu0, t1 * 1.4]);
        }
      }
      for (let i = 0; i < cols; i++) {
        const u0 = lerp(-1, 1, i / cols), u1 = lerp(-1, 1, (i + 1) / cols);
        beam(f.p, M.darkRed, ptSide(side, u0, 0).add(v(0, -0.10, 0)), ptSide(side, u1, 0).add(v(0, -0.10, 0)), 0.16, 0.18);
      }
      if (!far) {
        const nT = Math.min(56, Math.max(14, Math.round(span / 0.55)));
        for (let i = 0; i <= nT; i++) {
          const u = lerp(-1, 1, i / nT);
          beam(f.p, tileM, ptSide(side, u, 0).add(v(0, 0.04, 0)), ptSide(side, u, 0.98).add(v(0, 0.05, 0)), 0.06, 0.06, tileGeo);
        }
      }
    }
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        let prev = f.pt(sx * wOut / 2, yBot + upturn + 0.06, sz * dOut / 2);
        for (let k = 1; k <= rows; k++) {
          const t = k / rows;
          const yy = lerp(yBot, yTop, 0.38 * t + 0.62 * t * t) + upturn * (1 - t) ** 1.6 + 0.06;
          const cur = f.pt(sx * lerp(wOut / 2, wIn / 2, t), yy, sz * lerp(dOut / 2, dIn / 2, t));
          beam(f.p, ridgeM, prev, cur, 0.13, 0.13, tileGeo);
          if (!far && k === 1) {
            const pB = prev.clone().lerp(cur, 0.35).add(v(0, 0.14, 0));
            box(f.p, M.gold, pB.x, pB.y, pB.z, 0.11, 0.18, 0.13, f.angle);
          }
          prev = cur;
        }
      }
    }
  }

  // Granite staircase helper
  function buildStairs(f, { u = 0, z0, z1, y0, y1, width, count, stepMat = M.granite, sideRails = true }) {
    const dir = z1 < z0 ? -1 : 1;
    const run = Math.abs(z1 - z0);
    const tread = run / count;
    const rise = (y1 - y0) / count;
    for (let i = 0; i < count; i++) {
      const h = rise * (i + 1);
      const zz = z0 + dir * (i + 0.5) * tread;
      f.box(stepMat, u, y0 + h / 2, zz, width, h + 0.02, tread + 0.03);
      if (!far) {
        f.box(M.graniteLight, u, y0 + h - 0.015, zz - dir * tread * 0.44, width + 0.04, 0.04, 0.05);
      }
    }
    if (sideRails) {
      for (const s of [-1, 1]) {
        const rx = u + s * (width / 2 + 0.18);
        beam(f.p, M.marble, f.pt(rx, y0 + 0.52, z0), f.pt(rx, y1 + 0.52, z1), 0.30, 0.78);
        beam(f.p, M.graniteLight, f.pt(rx, y0 + 0.94, z0), f.pt(rx, y1 + 0.94, z1), 0.36, 0.12);
        if (!far) {
          beam(f.p, M.steel, f.pt(rx - s * 0.22, y0 + 0.95, z0), f.pt(rx - s * 0.22, y1 + 0.95, z1), 0.045, 0.045, tileGeo);
          anchors.lotusPosts.push({ p: f.p, pos: f.pt(rx, y0 + 1.00, z0), scale: 0.95 });
          anchors.lotusPosts.push({ p: f.p, pos: f.pt(rx, y1 + 1.00, z1), scale: 0.95 });
        }
      }
    }
  }

  // White granite lotus balustrade helper (registers Blender lotus finials in close-up)
  function buildBalustrade(p, a, b, { h = 1.08, pitch = 2.05, style = "marble", posts = true } = {}) {
    const dist = a.distanceTo(b);
    if (dist < 0.3) return;
    const n = Math.max(1, Math.round(dist / pitch));
    const railM = style === "red" ? M.vermilion : M.marbleRail;
    const capM = style === "red" ? M.darkRed : M.marble;
    const yaw = Math.atan2(b.x - a.x, b.z - a.z);
    for (let i = 0; i <= n; i++) {
      const q = a.clone().lerp(b, i / n);
      if (posts) {
        box(p, railM, q.x, q.y + h * 0.50, q.z, 0.24, h, 0.24, yaw);
        box(p, capM, q.x, q.y + 0.08, q.z, 0.30, 0.16, 0.30, yaw);
        if (style === "marble") {
          if (far) {
            ball(p, M.marble, q.x, q.y + h + 0.14, q.z, 0.11, 0.16, 0.11);
          } else {
            anchors.lotusPosts.push({ p, pos: v(q.x, q.y + h, q.z), scale: 0.92 });
          }
        } else {
          ball(p, M.gold, q.x, q.y + h + 0.10, q.z, 0.09, 0.12, 0.09);
        }
      }
      if (i === n) continue;
      const r = a.clone().lerp(b, (i + 1) / n);
      const mid = q.clone().lerp(r, 0.5);
      const segL = q.distanceTo(r) - 0.18;
      beam(p, capM, q.clone().add(v(0, 0.11, 0)), r.clone().add(v(0, 0.11, 0)), 0.18, 0.22);
      beam(p, capM, q.clone().add(v(0, h * 0.88, 0)), r.clone().add(v(0, h * 0.88, 0)), 0.14, 0.18);
      if (style === "marble") {
        box(p, railM, mid.x, mid.y + 0.38, mid.z, 0.11, 0.38, segL, yaw);
        beam(p, capM, q.clone().add(v(0, 0.58, 0)), r.clone().add(v(0, 0.58, 0)), 0.14, 0.14);
        if (!far) {
          for (const t of [0.28, 0.5, 0.72]) {
            const c = q.clone().lerp(r, t);
            box(p, M.marble, c.x, c.y + 0.73, c.z, 0.09, 0.26, 0.12, yaw);
            ball(p, M.marble, c.x, c.y + 0.76, c.z, 0.08, 0.08, 0.14, yaw);
          }
        }
      } else {
        beam(p, railM, q.clone().add(v(0, 0.48, 0)), r.clone().add(v(0, 0.48, 0)), 0.08, 0.08);
        for (const t of [0.25, 0.5, 0.75]) {
          const c = q.clone().lerp(r, t);
          box(p, railM, c.x, c.y + 0.48, c.z, 0.07, 0.72, 0.07, yaw);
        }
      }
    }
  }

  function addDougong(p, a, b, y, outDir, { style = "qing", tiers = 2 } = {}) {
    const mid = a.clone().lerp(b, 0.5);
    const L = a.distanceTo(b);
    const yaw = Math.atan2(b.x - a.x, b.z - a.z);
    if (far) {
      box(p, M.dougongGreen, mid.x + outDir.x * 0.22, y, mid.z + outDir.z * 0.22, 0.48, 0.52, L, yaw);
      box(p, M.frieze, mid.x + outDir.x * 0.06, y - 0.46, mid.z + outDir.z * 0.06, 0.24, 0.48, L, yaw);
    } else {
      anchors.dougongBands.push({ p, a, b, y, outDir, style, tiers });
    }
  }

  // =========================================================================
  // 1. COMPOUND GROUND, LUSH NGONG PING GARDEN MARGINS, COURTYARD & LOTUS POND
  // =========================================================================
  // Natural green Ngong Ping plateau ground bed matching surrounding mountain forest
  box(gGround, M.gardenGround, 1.5, -0.22, 13.5, 97, 0.44, 131);
  // Paved monastery terrace precinct & walkways (stone flags calibrated in real metres)
  const precinctPlane = new T.Mesh(new T.PlaneGeometry(88, 120), M.plazaStone);
  precinctPlane.rotation.x = -PI / 2;
  precinctPlane.position.set(1.5, 0.008, 13.0);
  precinctPlane.receiveShadow = !far;
  gGround.add(precinctPlane);

  // Gridded main courtyard paving (way/46486831)
  const courtPlane = new T.Mesh(new T.PlaneGeometry(74, 34), M.courtPave);
  courtPlane.rotation.x = -PI / 2;
  courtPlane.position.set(2, 0.018, 26);
  courtPlane.receiveShadow = !far;
  gGround.add(courtPlane);
  M.courtPave.map.repeat.set(15, 7);

  // Gridded Worship Plaza forecourt in front of Wei Tuo Hall & Stone Archway
  const forePlane = new T.Mesh(new T.PlaneGeometry(46, 26), M.forePave);
  forePlane.rotation.x = -PI / 2;
  forePlane.position.set(0, 0.016, 65);
  forePlane.receiveShadow = !far;
  gGround.add(forePlane);

  // Soft perimeter garden beds framing the monastery edges (like hk2017-234.jpg)
  box(gGround, M.gardenGround, -32.5, 0.04, -27.0, 22, 0.08, 44);
  box(gGround, M.gardenGround, 34.5, 0.04, -27.0, 24, 0.08, 44);
  box(gGround, M.gardenGround, -34.0, 0.04, 68.0, 20, 0.08, 16);
  box(gGround, M.gardenGround, 35.0, 0.04, 64.0, 22, 0.08, 26);

  // Po Lin Lotus Pond (七寶蓮池, OSM way/700634978, circular pool S of Wei Tuo Hall)
  cyl(gGround, M.graniteLight, 23.0, 0.24, 51.1, 3.25, 0.48);
  cyl(gGround, M.water, 23.0, 0.36, 51.1, 2.86, 0.28);
  cyl(gGround, M.stoneCarved, 23.0, 0.55, 51.1, 0.55, 0.65);

  // Contact shadows under key halls (active in mapExterior & viewer via makeHKFinishes)
  hk.contact(gGround, 0, 0.025, 0.15, 34.6, 19.4, 0.26);
  hk.contact(gGround, 0, 0.025, -33.1, 42.2, 36.6, 0.28);
  hk.contact(gGround, -0.7, 0.025, 46.36, 15.6, 11.2, 0.24);

  // =========================================================================
  // 2. MOUNTAIN GATE CHONGTIAN STONE ARCHWAY (山門石牌坊, 寶蓮禪寺 / 弘傳不朽)
  //    Straddles real OSM approach avenue way/46486829 at (-1.0, 0, 73.5), 43 m clear of `tian`
  // =========================================================================
  {
    const f = frame(gArchway, -1.0, 73.5, 0);
    const cols = [
      { u: -6.15, h: 10.1 },
      { u: -2.85, h: 11.55 },
      { u: 2.85, h: 11.55 },
      { u: 6.15, h: 10.1 },
    ];
    for (const c of cols) {
      f.box(M.granite, c.u, 0.42, 0, 1.18, 0.84, 1.38);
      f.box(M.marble, c.u, 0.88, 0, 1.02, 0.16, 1.16);
      for (const s of [-1, 1]) {
        f.box(M.stoneCarved, c.u, 0.52, s * 0.96, 0.52, 0.96, 0.64);
        f.box(M.graniteLight, c.u, 0.14, s * 1.10, 0.60, 0.28, 0.88);
        if (far) {
          f.box(M.marble, c.u, 1.24, s * 0.96, 0.36, 0.48, 0.42);
        } else {
          anchors.lions.push({
            p: gArchway,
            pos: f.pt(c.u, 0.98, s * 0.96),
            rot: s > 0 ? 0 : PI,
            scale: 0.42,
          });
        }
      }
      f.cyl(M.stoneCarved, c.u, 0.96 + (c.h - 0.96) / 2, 0, 0.35, c.h - 0.96);
      f.cyl(M.marble, c.u, c.h - 0.22, 0, 0.42, 0.16);
      f.cyl(M.stoneDark, c.u, c.h + 0.18, 0, 0.35, 0.50);
      // Circular carved medallions atop Chongtian columns (stone-gate-ditan.jpg)
      const discQ = new T.Quaternion().setFromAxisAngle(v(1, 0, 0), PI / 2);
      inst(gArchway, cylGeo, M.gold, f.x + c.u, c.h + 0.22, f.z, 0.23, 0.74, 0.23, discQ);
    }

    // Center bay lintels with REAL open flanking apertures around the central tablet (stone-gate-ditan.jpg)
    f.box(M.stoneCarved, 0, 5.45, 0, 5.5, 0.48, 0.66);
    f.box(M.stoneCarved, 0, 7.36, 0, 5.6, 0.40, 0.70);
    // Central carved tablet housing (between u = -1.55 .. +1.55), leaving real sky apertures at u = ±2.05!
    f.box(M.graniteLight, 0, 6.42, 0, 3.15, 1.48, 0.52);
    for (const s of [-1, 1]) {
      // Narrow vertical stone mullions framing the open flanking windows
      f.box(M.graniteLight, s * 2.48, 6.42, 0, 0.32, 1.48, 0.46);
      f.box(M.graniteLight, s * 2.02, 7.02, 0, 0.92, 0.30, 0.46);
      f.box(M.graniteLight, s * 2.02, 5.82, 0, 0.92, 0.30, 0.46);
      // Corner stone brackets (雀替)
      f.box(M.marble, s * 2.18, 4.98, 0, 0.88, 0.46, 0.32);
    }
    // Side bays with REAL openwork lintel cutouts (upper/lower crossbeams + slender center mullion -> open sky!)
    for (const s of [-1, 1]) {
      const cu = s * 4.50;
      f.box(M.stoneCarved, cu, 4.68, 0, 3.1, 0.42, 0.58);
      f.box(M.stoneCarved, cu, 6.32, 0, 3.2, 0.36, 0.62);
      f.box(M.graniteLight, cu, 5.52, 0, 0.34, 1.24, 0.44);
      f.box(M.graniteLight, cu, 6.02, 0, 3.0, 0.24, 0.44);
      f.box(M.graniteLight, cu, 5.02, 0, 3.0, 0.24, 0.44);
      f.box(M.marble, cu, 6.62, 0, 3.5, 0.24, 1.12);
    }
    f.box(M.marble, 0, 7.66, 0, 5.9, 0.28, 1.30);

    // Three carved granite hip-and-gable pavilion roofs (stone tone matching stone-gate-ditan.jpg!)
    buildHipGableRoof(frame(gArchway, -1.0, 73.5, 0), {
      w: 5.5, d: 2.35, y: 7.75, rise: 1.95, tone: "stone", hip: 0.52, inset: 0.95, upturn: 0.32, chiwenScale: 0.52,
    });
    for (const s of [-1, 1]) {
      buildHipGableRoof(frame(gArchway, -1.0 + s * 4.50, 73.5, 0), {
        w: 3.35, d: 1.95, y: 6.72, rise: 1.48, tone: "stone", hip: 0.52, inset: 0.65, upturn: 0.26, chiwenScale: 0.38,
      });
    }

    // Plaques on front (+Z: 寶蓮禪寺) and back (-Z: 弘傳不朽) with high-contrast carved recessed tone
    anchors.plaques.push(
      { p: gArchway, f, u: 0, y: 6.42, d: 0.28, w: 2.65, h: 0.94, text: "寶蓮禪寺", reverse: true, bg: "#6c675a", fg: "#f5cd58", border: "#b8b4a6" },
      { p: gArchway, f, u: 0, y: 6.42, d: -0.28, w: 2.65, h: 0.94, text: "弘傳不朽", reverse: true, back: true, bg: "#6c675a", fg: "#f5cd58", border: "#b8b4a6" }
    );
  }

  // =========================================================================
  // 3. WEI TUO HALL (韋馱殿, OSM way/46486833)
  //    Center (-0.7, 46.36), width 14.8 m, depth 10.4 m. TRUE OPEN ARCH PASSAGE!
  // =========================================================================
  {
    const f = frame(gWeituo, -0.7, 46.36, 0);
    const W = 14.8, D = 10.4;
    const archHalf = 1.68, archSpring = 1.85, archCrown = 3.42;

    for (const s of [-1, 1]) {
      f.box(M.granite, s * 4.54, 2.08, D / 2 - 0.38, 5.72, 4.16, 0.76);
      f.box(M.granite, s * 4.54, 2.08, -D / 2 + 0.38, 5.72, 4.16, 0.76);
      f.box(M.granite, s * (W / 2 - 0.38), 2.08, 0, 0.76, 4.16, D - 1.4);
      // Semicircular red-lattice lunar windows on front & back facades (weituo-01.jpg)
      for (const faceZ of [-1, 1]) {
        const wz = faceZ * (D / 2 + 0.04);
        f.box(M.plasterWhite, s * 4.75, 1.92, wz, 2.55, 2.15, 0.14);
        f.box(M.darkVoid, s * 4.75, 1.88, wz + faceZ * 0.03, 2.08, 1.72, 0.12);
        for (const ox of [-0.62, 0, 0.62]) f.box(M.vermilion, s * 4.75 + ox, 1.88, wz + faceZ * 0.07, 0.09, 1.68, 0.08);
        for (const oy of [-0.45, 0.05, 0.55]) f.box(M.vermilion, s * 4.75, 1.88 + oy, wz + faceZ * 0.07, 2.05, 0.09, 0.08);
      }
      if (far) {
        f.box(M.stoneCarved, s * 2.58, 0.56, D / 2 + 0.72, 0.66, 1.12, 0.78);
      } else {
        anchors.lions.push({ p: gWeituo, pos: f.pt(s * 2.58, 0, D / 2 + 0.75), rot: 0, scale: 0.72 });
      }
    }

    // Spandrels & arched white-plastered archivolts above open front & rear doorways
    for (const faceZ of [-1, 1]) {
      const fz = faceZ * (D / 2 - 0.38);
      f.box(M.granite, 0, 3.78, fz, archHalf * 2 + 0.4, 0.78, 0.76);
      const nArch = far ? 8 : 16;
      for (let i = 0; i < nArch; i++) {
        const a0 = PI * i / nArch, a1 = PI * (i + 1) / nArch;
        const am = (a0 + a1) / 2;
        const rIn = archHalf, rOut = archHalf + 0.42;
        const px = Math.cos(am) * ((rIn + rOut) / 2);
        const py = archSpring + Math.sin(am) * ((rIn + rOut) / 2) * ((archCrown - archSpring) / archHalf);
        const segW = PI * rOut / nArch + 0.06;
        const rotQ = new T.Quaternion().setFromAxisAngle(v(0, 0, 1), am - PI / 2);
        inst(gWeituo, boxGeo, M.plasterWhite, f.x + px, py, f.z + faceZ * (D / 2 + 0.03), segW, 0.38, 0.16, rotQ);
        const rRed = archHalf - 0.04;
        const rx = Math.cos(am) * rRed;
        const ry = archSpring + Math.sin(am) * rRed * ((archCrown - archSpring) / archHalf);
        inst(gWeituo, boxGeo, M.vermilion, f.x + rx, ry, f.z + faceZ * (D / 2 - 0.25), segW, 0.14, 0.62, rotQ);
      }
      for (const s of [-1, 1]) f.box(M.granite, s * 1.48, 3.22, fz, 0.76, 0.78, 0.76);
    }

    // Ground interior & central Wei Tuo / Maitreya altar (visible through open arch!)
    f.box(M.plazaStone, 0, 0.04, 0, W - 0.9, 0.08, D - 0.8);
    f.box(M.plasterCream, 0, 3.98, 0, W - 0.9, 0.26, D - 0.9);
    f.box(M.darkRed, 0, 0.65, -0.35, 2.25, 1.22, 1.15);
    f.box(M.gold, 0, 1.32, -0.35, 2.38, 0.16, 1.24);
    f.box(M.imperialYellow, 0, 2.35, -0.45, 2.10, 1.95, 0.85);
    f.box(M.brightGold, 0, 2.15, -0.35, 0.95, 1.35, 0.72);
    f.box(M.gold, 0, 0.48, 0.65, 0.58, 0.88, 0.42);

    // Upper floor cornice slab, white granite balustrade, coral-pink walls & vermilion columns
    f.box(M.plasterWhite, 0, 4.22, 0, W + 0.95, 0.42, D + 1.05);
    buildBalustrade(gWeituo, f.pt(-W / 2 - 0.3, 4.43, D / 2 + 0.35), f.pt(W / 2 + 0.3, 4.43, D / 2 + 0.35), { h: 1.05, pitch: 2.1 });
    buildBalustrade(gWeituo, f.pt(-W / 2 - 0.3, 4.43, -D / 2 - 0.35), f.pt(W / 2 + 0.3, 4.43, -D / 2 - 0.35), { h: 1.05, pitch: 2.1 });
    buildBalustrade(gWeituo, f.pt(-W / 2 - 0.3, 4.43, -D / 2 - 0.35), f.pt(-W / 2 - 0.3, 4.43, D / 2 + 0.35), { h: 1.05, pitch: 2.4 });
    buildBalustrade(gWeituo, f.pt(W / 2 + 0.3, 4.43, -D / 2 - 0.35), f.pt(W / 2 + 0.3, 4.43, D / 2 + 0.35), { h: 1.05, pitch: 2.4 });

    f.box(M.coralPink, 0, 6.35, 0, W - 1.1, 3.92, D - 2.1);
    for (const faceZ of [-1, 1]) {
      f.box(M.doorWood, 0, 6.10, faceZ * (D / 2 - 1.00), 6.2, 3.25, 0.16);
      for (const s of [-1, 1]) {
        f.box(M.gold, s * 5.0, 6.25, faceZ * (D / 2 - 1.02), 2.55, 2.35, 0.08);
        f.box(M.coralPink, s * 5.0, 6.25, faceZ * (D / 2 - 0.98), 2.25, 2.05, 0.09);
      }
      for (const cx of [-6.5, -3.5, -1.65, 1.65, 3.5, 6.5]) {
        f.cyl(M.vermilion, cx, 6.35, faceZ * (D / 2 - 0.62), 0.24, 3.88);
        f.cyl(M.marble, cx, 4.52, faceZ * (D / 2 - 0.62), 0.30, 0.22);
      }
      addDougong(gWeituo, f.pt(-7.0, 8.05, faceZ * (D / 2 - 0.55)), f.pt(7.0, 8.05, faceZ * (D / 2 - 0.55)), 8.05, v(0, 0, faceZ), { style: "qing", tiers: 2 });
    }
    for (const s of [-1, 1]) {
      addDougong(gWeituo, f.pt(s * (W / 2 - 0.55), 8.05, -4.4), f.pt(s * (W / 2 - 0.55), 8.05, 4.4), 8.05, v(s, 0, 0), { style: "qing", tiers: 2 });
    }

    buildHipGableRoof(f, {
      w: 18.6, d: 13.8, y: 8.32, rise: 3.75, tone: "gold", hip: 0.56, inset: 3.1, upturn: 0.52, chiwenScale: 0.95,
    });

    // Iconic vertical royal-blue plaque `寶蓮禪寺` cleanly clear of the overhanging eave (weituo-02.jpg)
    anchors.plaques.push({
      p: gWeituo, f, u: 0, y: 6.82, d: D / 2 + 0.06, w: 0.96, h: 1.98,
      text: "寶蓮禪寺", vertical: true, bg: "#154185", fg: "#f2ca58", border: "#b52822",
    });

    // Forecourt bronze tripod incense cauldrons (weituo-01.jpg, incense.jpg)
    anchors.cauldrons.push(
      { p: gCourt, pos: f.pt(2.3, 0, D / 2 + 5.6), rot: 0, scale: 0.88 },
      { p: gCourt, pos: f.pt(-3.2, 0, D / 2 + 9.2), rot: 0.35, scale: 0.74 }
    );
  }

  // =========================================================================
  // 4. COURTYARD BELL TOWER (鐘樓 / 地藏殿) & DRUM TOWER (鼓樓 / 彌陀殿)
  // =========================================================================
  function buildCourtyardPavilion(cx, cz, angle, plaqueText) {
    const f = frame(gCourt, cx, cz, angle);
    const W = 10.6, D = 8.4;
    f.box(M.granite, 0, 0.45, 0, W + 1.8, 0.90, D + 2.2);
    f.box(M.marble, 0, 0.94, 0, W + 2.0, 0.12, D + 2.4);
    buildStairs(f, { u: 0, z0: D / 2 + 2.55, z1: D / 2 + 1.15, y0: 0, y1: 0.96, width: 3.4, count: 6 });
    buildBalustrade(gCourt, f.pt(-W / 2 - 0.8, 1.0, D / 2 + 1.05), f.pt(-1.9, 1.0, D / 2 + 1.05), { h: 1.0, pitch: 1.7 });
    buildBalustrade(gCourt, f.pt(1.9, 1.0, D / 2 + 1.05), f.pt(W / 2 + 0.8, 1.0, D / 2 + 1.05), { h: 1.0, pitch: 1.7 });

    f.box(M.plasterCream, 0, 2.96, 0, W - 0.8, 4.0, D - 0.8);
    f.box(M.darkVoid, 0, 2.45, D / 2 - 0.36, 2.15, 2.90, 0.22);
    f.box(M.doorWood, -2.55, 2.45, D / 2 - 0.36, 1.95, 2.85, 0.16);
    f.box(M.doorWood, 2.55, 2.45, D / 2 - 0.36, 1.95, 2.85, 0.16);
    for (const s of [-1, 1]) {
      for (const u of [-4.6, -1.7, 1.7, 4.6]) {
        f.cyl(M.vermilion, u, 2.96, s * (D / 2 - 0.18), 0.22, 3.96);
        f.cyl(M.marble, u, 1.08, s * (D / 2 - 0.18), 0.28, 0.20);
      }
    }
    const nFwd = v(Math.sin(angle), 0, Math.cos(angle));
    addDougong(gCourt, f.pt(-4.8, 4.68, D / 2 - 0.1), f.pt(4.8, 4.68, D / 2 - 0.1), 4.68, nFwd, { style: "qing", tiers: 2 });

    buildPerimeterEave(f, {
      wOut: W + 3.4, dOut: D + 3.2, wIn: W - 1.4, dIn: D - 1.4, yBot: 4.90, yTop: 6.32, upturn: 0.42,
    });

    const uW = W - 1.8, uD = D - 1.8;
    f.box(M.plasterCream, 0, 7.88, 0, uW - 0.5, 3.35, uD - 0.5);
    for (const s of [-1, 1]) {
      for (const u of [-3.9, -1.45, 1.45, 3.9]) {
        f.cyl(M.vermilion, u, 7.88, s * (uD / 2 - 0.08), 0.19, 3.32);
      }
    }
    const by = 6.30, bx = uW / 2 + 0.25, bz = uD / 2 + 0.25;
    buildBalustrade(gCourt, f.pt(-bx, by, bz), f.pt(bx, by, bz), { h: 1.05, pitch: 1.9, style: "red" });
    buildBalustrade(gCourt, f.pt(-bx, by, -bz), f.pt(bx, by, -bz), { h: 1.05, pitch: 1.9, style: "red" });
    buildBalustrade(gCourt, f.pt(-bx, by, -bz), f.pt(-bx, by, bz), { h: 1.05, pitch: 1.9, style: "red" });
    buildBalustrade(gCourt, f.pt(bx, by, -bz), f.pt(bx, by, bz), { h: 1.05, pitch: 1.9, style: "red" });

    addDougong(gCourt, f.pt(-uW / 2, 9.25, uD / 2), f.pt(uW / 2, 9.25, uD / 2), 9.25, nFwd, { style: "qing", tiers: 2 });

    anchors.plaques.push({
      p: gCourt, f, u: 0, y: 7.35, d: uD / 2 + 0.36, w: 2.35, h: 0.96,
      text: plaqueText, reverse: true, bg: "#2b6aa8", fg: "#f2ce64", border: "#d8a840",
    });

    buildHipGableRoof(f, {
      w: uW + 3.4, d: uD + 3.2, y: 9.50, rise: 3.15, tone: "gold", hip: 0.56, inset: 1.95, upturn: 0.44, chiwenScale: 0.72,
    });
  }
  buildCourtyardPavilion(23.2, 33.2, -PI / 2, "地藏殿");
  buildCourtyardPavilion(-23.6, 33.4, PI / 2, "彌陀殿");

  anchors.cauldrons.push({ p: gCourt, pos: v(-0.2, 0, 27.5), rot: 0, scale: 1.08 });

  // =========================================================================
  // 5. MAIN SHRINE HALL OF BUDDHA (大雄寶殿 & 下層羅漢堂, OSM way/46486825)
  // =========================================================================
  {
    const f = frame(gMain, 0, 0, 0);
    const podW = 33.6, podD = 18.4, podH = 4.10;
    const hallW = 26.8, hallD = 12.6;

    f.box(M.granite, 0, podH / 2, 0.15, podW, podH, podD);
    f.box(M.plasterWhite, 0, podH - 0.14, 0.15, podW + 0.42, 0.30, podD + 0.42);
    f.box(M.graniteLight, 0, podH + 0.04, 0.15, podW + 0.54, 0.12, podD + 0.54);

    // Arhat Hall (羅漢堂) vertical semicircular arched doorways flush on front granite podium (main-02.jpg)
    const archDiscQ = new T.Quaternion().setFromAxisAngle(v(1, 0, 0), PI / 2);
    for (const sx of [-9.8, 9.8]) {
      const fz = podD / 2 + 0.16;
      f.box(M.plasterWhite, sx, 1.15, fz, 2.38, 2.30, 0.14);
      inst(gMain, cylGeo, M.plasterWhite, sx, 2.30, fz, 1.19, 0.14, 1.19, archDiscQ);
      f.box(M.darkVoid, sx, 1.12, fz + 0.04, 1.88, 2.24, 0.14);
      inst(gMain, cylGeo, M.darkVoid, sx, 2.24, fz + 0.04, 0.94, 0.14, 0.94, archDiscQ);
      f.box(M.doorWood, sx, 1.10, fz + 0.08, 1.72, 2.16, 0.08);
    }

    buildStairs(f, { u: 0, z0: 19.8, z1: 9.35, y0: 0, y1: podH, width: 6.8, count: 24 });
    f.box(M.marble, 0, 2.45, 13.0, 1.45, 0.55, 1.45);
    anchors.cauldrons.push({ p: gMain, pos: v(0, 2.72, 13.0), rot: 0, scale: 0.66 });

    for (const s of [-1, 1]) {
      if (far) {
        f.box(M.marble, s * 6.35, 0.8, 20.6, 1.0, 1.6, 1.2);
      } else {
        anchors.lions.push({ p: gMain, pos: v(s * 6.35, 0, 20.6), rot: 0, scale: 1.0 });
      }
      const lx = s * 4.55, lz = 20.6;
      f.cyl(M.marble, lx, 0.22, lz, 0.52, 0.44);
      f.cyl(M.vermilion, lx, 0.46, lz, 0.48, 0.08);
      f.cyl(M.marble, lx, 1.05, lz, 0.42, 1.12);
      f.cyl(M.dougongGreen, lx, 1.65, lz, 0.36, 0.08);
      f.cyl(M.marble, lx, 2.02, lz, 0.34, 0.68);
      const discQ = new T.Quaternion().setFromAxisAngle(v(1, 0, 0), PI / 2);
      inst(gMain, cylGeo, M.vermilion, lx, 2.95, lz, 0.72, 0.20, 0.72, discQ);
      inst(gMain, cylGeo, M.marble, lx, 2.95, lz, 0.64, 0.24, 0.64, discQ);
      for (const [ox, oy] of [[0, 0.24], [-0.24, -0.18], [0.24, -0.18]]) {
        inst(gMain, cylGeo, M.gold, lx + ox, 2.95 + oy, lz, 0.19, 0.27, 0.19, discQ);
      }
    }

    const pX = podW / 2 - 0.18, pZf = podD / 2 + 0.15 - 0.18, pZb = -podD / 2 + 0.15 + 0.18;
    buildBalustrade(gMain, v(-pX, podH, pZf), v(-3.65, podH, pZf), { h: 1.12, pitch: 2.15 });
    buildBalustrade(gMain, v(3.65, podH, pZf), v(pX, podH, pZf), { h: 1.12, pitch: 2.15 });
    buildBalustrade(gMain, v(-pX, podH, pZb), v(-3.3, podH, pZb), { h: 1.12, pitch: 2.15 });
    buildBalustrade(gMain, v(3.3, podH, pZb), v(pX, podH, pZb), { h: 1.12, pitch: 2.15 });
    buildBalustrade(gMain, v(-pX, podH, pZb), v(-pX, podH, pZf), { h: 1.12, pitch: 2.25 });
    buildBalustrade(gMain, v(pX, podH, pZb), v(pX, podH, pZf), { h: 1.12, pitch: 2.25 });

    const colY = podH, colH = 4.45;
    const frontColX = [-13.0, -9.3, -5.6, -1.9, 1.9, 5.6, 9.3, 13.0];
    for (const cx of frontColX) {
      if (far) {
        f.oct(M.stoneCarved, cx, colY + colH / 2, hallD / 2 - 0.22, 0.34, colH);
      } else {
        anchors.dragonPillars.push({ p: gMain, pos: v(cx, colY, hallD / 2 - 0.22), rot: 0, scaleY: colH / 4.40 });
      }
    }
    for (const cx of frontColX) {
      f.cyl(M.vermilion, cx, colY + colH / 2, -hallD / 2 + 0.22, 0.28, colH);
      f.cyl(M.marble, cx, colY + 0.16, -hallD / 2 + 0.22, 0.36, 0.32);
    }
    for (const s of [-1, 1]) {
      for (const cz of [-2.1, 2.1]) f.cyl(M.vermilion, s * (hallW / 2 - 0.3), colY + colH / 2, cz, 0.28, colH);
    }

    const wallZ = hallD / 2 - 1.45;
    for (const s of [-1, 1]) {
      f.box(M.imperialYellow, s * 9.35, colY + colH / 2, wallZ, 7.4, colH, 0.45);
      f.box(M.doorWood, s * 11.15, colY + 1.95, wallZ + 0.20, 2.75, 3.65, 0.14);
      f.box(M.doorWood, s * 7.45, colY + 1.95, wallZ + 0.20, 2.75, 3.65, 0.14);
      f.box(M.doorWood, s * 5.25, colY + 1.95, wallZ + 0.45, 0.14, 3.65, 0.85);
      f.box(M.doorWood, s * 2.05, colY + 1.95, wallZ + 0.45, 0.14, 3.65, 0.85);
    }
    f.box(M.vermilion, 0, colY + colH - 0.38, wallZ, 11.2, 0.78, 0.45);
    for (const s of [-1, 1]) {
      f.box(M.imperialYellow, s * (hallW / 2 - 0.85), colY + colH / 2, -0.4, 0.55, colH, hallD - 1.9);
      f.box(M.stoneRelief, s * (hallW / 2 - 0.56), colY + 1.15, -0.4, 0.12, 2.1, hallD - 2.6);
    }
    f.box(M.imperialYellow, 0, colY + colH / 2, -hallD / 2 + 0.55, hallW - 1.4, colH, 0.55);
    f.box(M.stoneDark, 0, colY + 0.06, -0.5, hallW - 1.8, 0.12, hallD - 2.0);
    f.box(M.vermilion, 0, colY + colH - 0.08, -0.5, hallW - 1.8, 0.20, hallD - 2.0);

    // Three Golden Buddhas (三寶佛) inside Main Hall visible through open front doors!
    f.box(M.darkRed, 0, colY + 0.72, -3.2, 11.4, 1.35, 2.6);
    f.box(M.gold, 0, colY + 1.44, -3.2, 11.7, 0.16, 2.75);
    for (const bx of [-3.3, 0, 3.3]) {
      f.cyl(M.brightGold, bx, colY + 1.72, -3.35, 0.92, 0.46);
      f.ball(M.brightGold, bx, colY + 2.22, -3.35, 0.86, 0.42, 0.65);
      f.cyl(M.brightGold, bx, colY + 2.78, -3.40, 0.46, 0.95);
      f.ball(M.brightGold, bx, colY + 3.48, -3.40, 0.30, 0.34, 0.30);
      f.cyl(M.gold, bx, colY + 2.85, -3.95, 1.12, 0.12);
    }
    addDougong(gMain, v(-13.2, colY + colH + 0.28, hallD / 2 - 0.15), v(13.2, colY + colH + 0.28, hallD / 2 - 0.15), colY + colH + 0.28, v(0, 0, 1), { style: "qing", tiers: 2 });
    addDougong(gMain, v(-13.2, colY + colH + 0.28, -hallD / 2 + 0.15), v(13.2, colY + colH + 0.28, -hallD / 2 + 0.15), colY + colH + 0.28, v(0, 0, -1), { style: "qing", tiers: 2 });
    addDougong(gMain, v(-hallW / 2 + 0.15, colY + colH + 0.28, -6.1), v(-hallW / 2 + 0.15, colY + colH + 0.28, 6.1), colY + colH + 0.28, v(-1, 0, 0), { style: "qing", tiers: 2 });
    addDougong(gMain, v(hallW / 2 - 0.15, colY + colH + 0.28, -6.1), v(hallW / 2 - 0.15, colY + colH + 0.28, 6.1), colY + colH + 0.28, v(1, 0, 0), { style: "qing", tiers: 2 });

    buildPerimeterEave(f, {
      wOut: 32.8, dOut: 18.6, wIn: 24.4, dIn: 10.6, yBot: 8.95, yTop: 11.45, upturn: 0.56,
    });

    f.box(M.vermilion, 0, 11.95, 0, 23.8, 1.55, 10.2);
    addDougong(gMain, v(-11.8, 12.42, 5.15), v(11.8, 12.42, 5.15), 12.42, v(0, 0, 1), { style: "qing", tiers: 2 });
    addDougong(gMain, v(-11.8, 12.42, -5.15), v(11.8, 12.42, -5.15), 12.42, v(0, 0, -1), { style: "qing", tiers: 2 });

    anchors.plaques.push({
      p: gMain, f, u: 0, y: 11.12, d: 7.45, w: 4.85, h: 1.65,
      text: "大雄寶殿", reverse: true, bg: "#174d94", fg: "#f5cb52", border: "#e2b144",
    });

    buildHipGableRoof(f, {
      w: 29.6, d: 14.8, y: 12.65, rise: 5.15, tone: "gold", hip: 0.56, inset: 4.8, upturn: 0.66, chiwenScale: 1.45,
    });
  }

  // =========================================================================
  // 6. GRAND HALL OF TEN THOUSAND BUDDHAS (萬佛寶殿, OSM way/486775882)
  // =========================================================================
  {
    const wz = -33.34;
    const f = frame(gWanfo, 0, wz, 0);
    const terY = 6.20;
    const terW = 41.2, terD = 35.6;

    buildStairs(frame(gWanfo, 0, 0, 0), { u: 0, z0: -9.05, z1: -15.55, y0: 4.10, y1: terY, width: 6.4, count: 14 });
    box(gWanfo, M.granite, 0, 2.05, -12.3, 14.5, 4.10, 6.6);

    f.box(M.granite, 0, terY / 2, 0.2, terW, terY, terD);
    f.box(M.plasterWhite, 0, terY - 0.16, 0.2, terW + 0.45, 0.34, terD + 0.45);
    f.box(M.graniteLight, 0, terY + 0.04, 0.2, terW + 0.60, 0.12, terD + 0.60);

    const tx = terW / 2 - 0.25, tzf = terD / 2 + 0.2 - 0.25, tzb = -terD / 2 + 0.2 + 0.25;
    buildBalustrade(gWanfo, f.pt(-tx, terY, tzf), f.pt(-3.5, terY, tzf), { h: 1.12, pitch: 2.25 });
    buildBalustrade(gWanfo, f.pt(3.5, terY, tzf), f.pt(tx, terY, tzf), { h: 1.12, pitch: 2.25 });
    buildBalustrade(gWanfo, f.pt(-tx, terY, tzb), f.pt(tx, terY, tzb), { h: 1.12, pitch: 2.5 });
    buildBalustrade(gWanfo, f.pt(-tx, terY, tzb), f.pt(-tx, terY, tzf), { h: 1.12, pitch: 2.5 });
    buildBalustrade(gWanfo, f.pt(tx, terY, tzb), f.pt(tx, terY, tzf), { h: 1.12, pitch: 2.5 });

    for (const s of [-1, 1]) {
      f.oct(M.graniteLight, s * 11.4, terY + 0.42, 16.5, 1.55, 0.84);
      f.cyl(M.steel, s * 6.8, terY + 7.4, 16.7, 0.085, 14.8);
      f.ball(M.steel, s * 6.8, terY + 14.85, 16.7, 0.14, 0.14, 0.14);
      f.box(M.vermilion, s * 6.8 + 0.72, terY + 14.0, 16.7, 1.35, 0.88, 0.05);
    }

    const W1 = 34.9, D1 = 30.4, h1 = 5.65;
    const w1FrontZ = D1 / 2 - 1.85;
    for (const s of [-1, 1]) {
      f.box(M.stoneRelief, s * 11.2, terY + h1 / 2, w1FrontZ, 11.2, h1, 0.65);
      f.box(M.doorWood, s * 13.0, terY + 2.0, w1FrontZ + 0.30, 2.4, 3.85, 0.16);
      f.box(M.doorWood, s * 7.6, terY + 2.0, w1FrontZ + 0.30, 2.4, 3.85, 0.16);
    }
    f.box(M.vermilion, 0, terY + h1 - 0.55, w1FrontZ, 11.6, 1.15, 0.65);
    for (const s of [-1, 1]) f.box(M.stoneRelief, s * (W1 / 2 - 1.5), terY + h1 / 2, -0.5, 0.65, h1, D1 - 2.6);
    f.box(M.stoneRelief, 0, terY + h1 / 2, -D1 / 2 + 1.5, W1 - 2.8, h1, 0.65);

    f.box(M.marble, 0, terY + 0.06, -1.0, W1 - 3.6, 0.12, D1 - 3.6);
    f.box(M.gold, 0, terY + h1 / 2, -D1 / 2 + 2.2, W1 - 5.2, h1 - 0.5, 0.35);
    f.box(M.darkRed, 0, terY + 0.80, -3.5, 16.5, 1.50, 3.2);
    f.box(M.gold, 0, terY + 1.60, -3.5, 16.9, 0.18, 3.35);
    for (const bx of [-5.8, -2.9, 0, 2.9, 5.8]) {
      f.cyl(M.brightGold, bx, terY + 1.92, -3.6, 0.92, 0.48);
      f.ball(M.brightGold, bx, terY + 2.42, -3.6, 0.84, 0.42, 0.62);
      f.cyl(M.brightGold, bx, terY + 2.98, -3.65, 0.44, 0.92);
      f.ball(M.brightGold, bx, terY + 3.66, -3.65, 0.28, 0.32, 0.28);
      f.cyl(M.gold, bx, terY + 3.02, -4.20, 1.05, 0.10);
    }

    const wfFrontX = [-16.6, -12.9, -9.2, -5.5, -1.85, 1.85, 5.5, 9.2, 12.9, 16.6];
    for (const cx of wfFrontX) {
      if (far) {
        f.oct(M.stoneCarved, cx, terY + h1 / 2, D1 / 2 - 0.35, 0.38, h1);
      } else {
        anchors.dragonPillars.push({ p: gWanfo, pos: f.pt(cx, terY, D1 / 2 - 0.35), rot: 0, scaleY: h1 / 4.40 });
        anchors.pendants.push({ p: gWanfo, pos: f.pt(cx, terY + h1 - 0.65, D1 / 2 + 0.28) });
      }
    }
    const wfSideZ = [10.0, 5.0, 0.0, -5.0, -10.0];
    for (const s of [-1, 1]) {
      for (const cz of wfSideZ) {
        if (far) {
          f.oct(M.stoneCarved, s * (W1 / 2 - 0.35), terY + h1 / 2, cz, 0.38, h1);
        } else {
          anchors.dragonPillars.push({ p: gWanfo, pos: f.pt(s * (W1 / 2 - 0.35), terY, cz), rot: s > 0 ? PI / 2 : -PI / 2, scaleY: h1 / 4.40 });
        }
      }
      f.oct(M.stoneCarved, s * (W1 / 2 - 0.35), terY + h1 / 2, -D1 / 2 + 0.35, 0.38, h1);
    }
    for (const cx of [-12.9, -7.4, -1.85, 1.85, 7.4, 12.9]) {
      f.oct(M.stoneCarved, cx, terY + h1 / 2, -D1 / 2 + 0.35, 0.38, h1);
    }

    // Permanent plaques: exterior grand `萬佛寶殿` on upper balcony face + doorway mahogany `萬佛寶殿` & `佛法金城`
    anchors.plaques.push(
      { p: gWanfo, f, u: 0, y: 15.85, d: 14.95, w: 5.20, h: 1.65, text: "萬佛寶殿", reverse: true, bg: "#6c2419", fg: "#f4cb59", border: "#dfb14b" },
      { p: gWanfo, f, u: 0, y: terY + 4.45, d: w1FrontZ + 0.42, w: 3.85, h: 1.32, text: "萬佛寶殿", reverse: true, bg: "#6c2419", fg: "#f2c85b", border: "#b8842e" },
      { p: gWanfo, f, u: -3.7, y: terY + 4.35, d: w1FrontZ + 0.40, w: 2.55, h: 0.96, text: "佛法金城", reverse: true, bg: "#762a1d", fg: "#e8be56", border: "#9c6c28" },
      { p: gWanfo, f, u: 3.7, y: terY + 4.35, d: w1FrontZ + 0.40, w: 2.55, h: 0.96, text: "佛法金城", reverse: true, bg: "#762a1d", fg: "#e8be56", border: "#9c6c28" }
    );

    const addRingDougong = (w, d, y) => {
      addDougong(gWanfo, f.pt(-w / 2, y, d / 2), f.pt(w / 2, y, d / 2), y, v(0, 0, 1), { style: "song", tiers: 3 });
      addDougong(gWanfo, f.pt(-w / 2, y, -d / 2), f.pt(w / 2, y, -d / 2), y, v(0, 0, -1), { style: "song", tiers: 3 });
      addDougong(gWanfo, f.pt(-w / 2, y, -d / 2), f.pt(-w / 2, y, d / 2), y, v(-1, 0, 0), { style: "song", tiers: 3 });
      addDougong(gWanfo, f.pt(w / 2, y, -d / 2), f.pt(w / 2, y, d / 2), y, v(1, 0, 0), { style: "song", tiers: 3 });
    };
    addRingDougong(W1 - 0.5, D1 - 0.5, terY + h1 + 0.15);
    buildPerimeterEave(f, {
      wOut: W1 + 5.2, dOut: D1 + 5.0, wIn: W1 - 2.0, dIn: D1 - 2.0, yBot: 12.25, yTop: 14.35, upturn: 0.56,
    });

    const upperTiers = [
      { yBase: 14.15, h: 4.35, w: 32.4, d: 28.0, eaveBot: 18.35, eaveTop: 20.25 },
      { yBase: 20.05, h: 4.35, w: 30.6, d: 26.2, eaveBot: 24.25, eaveTop: 26.15 },
    ];
    for (const tr of upperTiers) {
      f.box(M.stoneCarved, 0, tr.yBase + tr.h / 2, 0, tr.w - 1.2, tr.h, tr.d - 1.2);
      f.box(M.vermilion, 0, tr.yBase + tr.h - 0.35, 0, tr.w - 0.4, 0.65, tr.d - 0.4);
      const nx = 9, nz = 7;
      for (let i = 0; i <= nx; i++) {
        const cx = lerp(-tr.w / 2 + 0.5, tr.w / 2 - 0.5, i / nx);
        for (const s of [-1, 1]) {
          f.cyl(M.vermilion, cx, tr.yBase + tr.h / 2, s * (tr.d / 2 - 0.35), 0.24, tr.h - 0.2);
          if (i < nx) {
            const mx = lerp(-tr.w / 2 + 0.5, tr.w / 2 - 0.5, (i + 0.5) / nx);
            f.box(M.doorWood, mx, tr.yBase + tr.h * 0.48, s * (tr.d / 2 - 0.54), 1.85, 2.35, 0.14);
          }
        }
      }
      for (let j = 1; j < nz; j++) {
        const cz = lerp(-tr.d / 2 + 0.5, tr.d / 2 - 0.5, j / nz);
        for (const s of [-1, 1]) f.cyl(M.vermilion, s * (tr.w / 2 - 0.35), tr.yBase + tr.h / 2, cz, 0.24, tr.h - 0.2);
      }
      const bx = tr.w / 2 + 0.55, bz = tr.d / 2 + 0.55, by = tr.yBase + 0.15;
      buildBalustrade(gWanfo, f.pt(-bx, by, bz), f.pt(bx, by, bz), { h: 1.02, pitch: 2.8, posts: false });
      buildBalustrade(gWanfo, f.pt(-bx, by, -bz), f.pt(bx, by, -bz), { h: 1.02, pitch: 2.8, posts: false });
      buildBalustrade(gWanfo, f.pt(-bx, by, -bz), f.pt(-bx, by, bz), { h: 1.02, pitch: 2.8, posts: false });
      buildBalustrade(gWanfo, f.pt(bx, by, -bz), f.pt(bx, by, bz), { h: 1.02, pitch: 2.8, posts: false });
      addRingDougong(tr.w - 0.3, tr.d - 0.3, tr.eaveBot - 0.28);
      buildPerimeterEave(f, {
        wOut: tr.w + 5.2, dOut: tr.d + 5.0, wIn: tr.w - 1.6, dIn: tr.d - 1.6, yBot: tr.eaveBot, yTop: tr.eaveTop, upturn: 0.56,
      });
    }

    f.box(M.vermilion, 0, 27.35, 0, 28.8, 2.75, 24.4);
    f.box(M.plasterCream, 0, 26.85, 0, 29.0, 0.95, 24.6);
    addRingDougong(28.8, 24.4, 28.35);
    buildHipGableRoof(f, {
      w: 37.8, d: 33.0, y: 28.65, rise: 7.55, tone: "gold", hip: 0.56, inset: 6.4, upturn: 0.82, chiwenScale: 2.15,
    });
  }

  // =========================================================================
  // 7. FLANKING COURTYARD WINGS (北廂齋堂 way/46486830 & 南廂紀公紀念堂 way/114127045)
  // =========================================================================
  {
    const fn = frame(gWings, -38.9, 18.8, 0);
    fn.box(M.plasterCream, 0, 3.85, 0, 9.0, 7.7, 36.4);
    fn.box(M.terraBrick, 0, 2.15, 0, 9.12, 3.8, 36.5);
    fn.box(M.plasterWhite, 5.4, 3.35, 0, 2.6, 0.25, 35.8);
    for (let i = 0; i < 11; i++) {
      const cz = lerp(-17.0, 17.0, i / 10);
      fn.cyl(M.vermilion, 6.45, 1.68, cz, 0.14, 3.32);
      fn.box(M.plasterWhite, 4.62, 5.65, cz, 0.14, 1.45, 2.2);
      fn.box(M.darkVoid, 4.66, 5.65, cz, 0.10, 1.25, 1.95);
    }
    buildHipGableRoof(frame(gWings, -38.9, 18.8, PI / 2), {
      w: 38.4, d: 11.4, y: 7.72, rise: 2.55, tone: "terra", hip: 0.52, inset: 3.4, upturn: 0.22, chiwenScale: 0, roofTiles: false,
    });

    const fa = frame(gWings, -18.9, 53.2, 0);
    fa.box(M.plasterCream, 0, 3.4, 0, 21.2, 6.8, 10.2);
    fa.box(M.granite, 0, 1.3, 0, 21.4, 2.6, 10.4);
    for (let i = 0; i < 6; i++) {
      const wx = lerp(-8.4, 8.4, i / 5);
      fa.box(M.plasterWhite, wx, 4.8, 5.15, 1.85, 1.45, 0.12);
      fa.box(M.darkVoid, wx, 4.8, 5.18, 1.55, 1.20, 0.10);
    }
    buildHipGableRoof(fa, {
      w: 22.8, d: 11.8, y: 6.82, rise: 2.35, tone: "terra", hip: 0.52, inset: 2.4, upturn: 0.20, chiwenScale: 0, roofTiles: false,
    });

    const fs = frame(gWings, 43.6, 19.1, 0);
    fs.box(M.terraBrick, 0, 4.15, 0, 7.0, 8.3, 36.4);
    fs.box(M.plasterWhite, 0, 4.15, 0, 7.22, 0.32, 36.6);
    fs.box(M.plasterWhite, 0, 8.20, 0, 7.35, 0.34, 36.8);
    for (let i = 0; i < 12; i++) {
      const wz = lerp(-16.2, 16.2, i / 11);
      for (const s of [-1, 1]) {
        for (const wy of [2.15, 6.05]) {
          fs.box(M.plasterWhite, s * 3.55, wy, wz, 0.16, 1.72, 2.15);
          fs.box(M.darkVoid, s * 3.59, wy, wz, 0.12, 1.42, 1.82);
        }
      }
    }
    buildHipGableRoof(frame(gWings, 43.6, 19.1, PI / 2), {
      w: 38.2, d: 9.2, y: 8.35, rise: 2.25, tone: "terra", hip: 0.52, inset: 2.6, upturn: 0.18, chiwenScale: 0, roofTiles: false,
    });
    for (const ez of [-14.2, 14.2]) {
      const fc = frame(gWings, 43.6, 19.1 + ez, 0);
      fc.box(M.terraBrick, 0, 10.65, 0, 4.4, 2.2, 4.4);
      buildHipGableRoof(fc, {
        w: 5.4, d: 5.4, y: 11.75, rise: 1.65, tone: "terra", hip: 0.65, inset: 1.2, upturn: 0.24, chiwenScale: 0, roofTiles: false,
      });
    }
  }

  // Far-map simplified cauldrons & trees vs close-up sculpted details
  if (far) {
    for (const c of anchors.cauldrons) {
      cyl(c.p, M.marble, c.pos.x, c.pos.y + 0.18 * c.scale, c.pos.z, 1.1 * c.scale, 0.36 * c.scale);
      cyl(c.p, M.bronze, c.pos.x, c.pos.y + 1.45 * c.scale, c.pos.z, 0.78 * c.scale, 1.4 * c.scale);
      cyl(c.p, M.bronzeDark, c.pos.x, c.pos.y + 2.85 * c.scale, c.pos.z, 1.05 * c.scale, 0.65 * c.scale);
    }
    const treeSpots = [
      [-18, 22, 7.5], [18, 22, 7.2], [-27, 43, 8.0], [27, 43, 7.8],
      [-26, -12, 8.5], [26, -12, 8.2], [-26, -42, 9.0], [26, -42, 9.0],
      [-14, 64, 6.8], [14, 64, 6.8],
    ];
    for (const [tx, tz, th] of treeSpots) {
      cyl(gPlanting, M.bark, tx, th * 0.32, tz, 0.28, th * 0.64);
      inst(gPlanting, leafGeo, M.foliage[Math.abs(tx + tz) % M.foliage.length], tx, th * 0.74, tz, th * 0.42, th * 0.34, th * 0.42);
    }
  } else if (typeof window.poLinCloseDetails === "function") {
    window.poLinCloseDetails({
      T, root, far, M, hk,
      groups: { gGround, gArchway, gWeituo, gCourt, gMain, gWanfo, gWings, gPlanting, gNight },
      geos: { boxGeo, cylGeo, octGeo, tileGeo, sphereGeo, leafGeo },
      inst, box, cyl, oct, ball, beam, quad, addFace, frame, makeTex, rand,
      anchors, v, lerp, clamp, PI, TAU,
    });
  }

  // Finalize all batched InstancedMeshes and merged faceted meshes
  for (const { p, g, m, mats } of instances.values()) {
    if (!mats.length) continue;
    const im = new T.InstancedMesh(g, m, mats.length);
    for (let i = 0; i < mats.length; i++) im.setMatrixAt(i, mats[i]);
    im.instanceMatrix.needsUpdate = true;
    im.computeBoundingBox();
    im.castShadow = !far && !m.transparent;
    im.receiveShadow = !far;
    p.add(im);
  }
  for (const { p, m, pos, uv, idx } of facets.values()) {
    if (!idx.length) continue;
    const g = new T.BufferGeometry();
    g.setAttribute("position", new T.Float32BufferAttribute(pos, 3));
    g.setAttribute("uv", new T.Float32BufferAttribute(uv, 2));
    g.setIndex(idx);
    g.computeVertexNormals();
    const o = new T.Mesh(g, m);
    o.castShadow = !far && !m.transparent;
    o.receiveShadow = !far;
    p.add(o);
  }

  hk.finish();

  // Calibrated viewer cameras (overview frames archway through Wanfo ridge cleanly; courtyard stands inside court!)
  root.userData.detailViews = {
    overview: {
      target: [0, 14.0, 2.5], theta: 0.56, phi: 1.06, span: 88, frameWidth: 136,
      mobile: { target: [0, 14.5, 4.0], theta: 0.48, phi: 1.02, span: 112, frameWidth: 116 },
    },
    archway: {
      target: [-1.0, 5.6, 73.5], theta: 0.22, phi: 1.44, distance: 22.0, fieldOfView: 48,
      mobile: { target: [-1.0, 5.8, 73.5], theta: 0.16, phi: 1.45, distance: 26.5, fieldOfView: 52 },
    },
    weituo: {
      target: [-0.7, 5.2, 48.2], theta: 0.14, phi: 1.46, distance: 23.5, fieldOfView: 50,
      mobile: { target: [-0.7, 5.4, 48.2], theta: 0.10, phi: 1.46, distance: 28.0, fieldOfView: 54 },
    },
    courtyard: {
      target: [0, 7.6, 12.0], theta: 0.20, phi: 1.38, distance: 27.5, fieldOfView: 54,
      mobile: { target: [0, 8.0, 12.0], theta: 0.15, phi: 1.38, distance: 31.0, fieldOfView: 58 },
    },
    main: {
      target: [0, 7.9, 4.2], theta: 0.12, phi: 1.46, distance: 26.5, fieldOfView: 48,
      mobile: { target: [0, 8.2, 4.2], theta: 0.08, phi: 1.46, distance: 32.0, fieldOfView: 52 },
    },
    wanfo: {
      target: [0, 17.6, -24.5], theta: 0.34, phi: 1.34, distance: 47.0, fieldOfView: 52,
      mobile: { target: [0, 18.2, -24.5], theta: 0.28, phi: 1.34, distance: 56.0, fieldOfView: 56 },
    },
    roofs: {
      target: [0, 18.5, -14.0], theta: 0.72, phi: 0.88, span: 62, frameWidth: 94,
      mobile: { target: [0, 19.0, -14.0], theta: 0.64, phi: 0.85, span: 78, frameWidth: 84 },
    },
    rear: {
      target: [2, 15.0, -12.0], theta: 2.52, phi: 1.12, span: 72, frameWidth: 112,
      mobile: { target: [2, 15.5, -12.0], theta: 2.46, phi: 1.08, span: 92, frameWidth: 98 },
    },
    night: {
      target: [0, 13.0, 4.0], theta: 0.48, phi: 1.18, distance: 80, fieldOfView: 48,
      lightScale: [0.30, 0.24, 0.36], exposure: 1.12,
      mobile: { target: [0, 13.5, 4.0], theta: 0.40, phi: 1.20, distance: 94, fieldOfView: 52 },
    },
  };

  root.userData.setPreviewView = view => {
    gNight.visible = !far && view === "night";
  };
  gNight.visible = false;

  return root;
};
