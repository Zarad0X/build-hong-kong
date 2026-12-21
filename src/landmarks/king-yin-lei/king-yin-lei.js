/* King Yin Lei (景賢里 · 45 Stubbs Road, Mid-Levels, Hong Kong, 1937, Declared Monument 2008).
 * Architect: A.R.F. Raven (厘份則師樓), restored 2008–2010 with Guangzhou Univ. Lingnan Arch. Inst.
 * Coordinate frame (heading -171.96°, origin [114.180909, 22.266748] at Main Building axis):
 *   +Z = 8.04° NNE (Grand 5-bay North Front Facade & Semicircular Front Garden overlooking Happy Valley)
 *   -Z = 188.04° SSW (Sanheyuan Courtyard, Circular-Medallion Screen Wall, Hexagonal Pavilion & Stubbs Rd)
 *   -X = 98.04° ESE (Interior Gateway, Curved Staircase, Sunken Swimming Pool & Exterior Gatehouse)
 *   +X = 278.04° WNW (Corridor Gallery & Square Pavilion, 2-storey Garage & Porthole Annex Block)
 * Elevations: Y=0.00 base (+141.8 mPD), POOL_Y=1.40 (+143.2 mPD), PLAT_Y=6.20 (+148.0 mPD),
 *             GF_Y=6.70 (Prof. Tang drawing ±0.000 = +148.5 mPD), Rooftop Finial = 23.27 m (+16.57 m).
 * Distant "map" stays lightweight (< 90k tris, < 95 draw calls, < 65 KB root script);
 * mapExterior & viewer mount all 5 Blender 5.2.6 LTS sculpted assets & close details identically. */
window.buildKingYinLei = function buildKingYinLei(detail) {
  const T = window.THREE;
  const far = detail === "map";
  const root = new T.Group();
  root.name = "king_yin_lei_root";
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

  // Top-level named groups (terrain, planting & night registered as scenery)
  const gTerrain   = grp("kyl_terrain");
  const gMain      = grp("kyl_main_mansion");
  const gForecourt = grp("kyl_forecourt");
  const gCorridor  = grp("kyl_corridor_pavilion");
  const gWestWings = grp("kyl_garage_annex");
  const gEastPool  = grp("kyl_pool_interior_gate");
  const gPavilion  = grp("kyl_hex_pavilion");
  const gGatehouse = grp("kyl_exterior_gatehouse");
  const gPlanting  = grp("kyl_planting");
  const gNight     = grp("kyl_night");
  gNight.visible = false;

  // Key vertical elevations calibrated to Prof. Tang Guohua drawings (2008.07) & plan_85.pdf
  const POOL_Y   = 1.40;            // +143.2 mPD sunken pool deck
  const PLAT_Y   = 6.20;            // +148.0 mPD main platform / driveway / gardens
  const GF_Y     = PLAT_Y + 0.50;   //  6.70 m (Tang ±0.000; driveway = -0.495 m)
  const Y_GF_BAL = GF_Y + 0.88;     //  7.58 m G/F terrace balustrade coping
  const Y_GF_TOP = GF_Y + 4.59;     // 11.29 m G/F lintel / pent roof eave underside
  const Y_F1     = GF_Y + 4.80;     // 11.50 m 1/F floor slab
  const Y_F1_BAL = GF_Y + 5.61;     // 12.31 m 1/F veranda balustrade coping
  const Y_EAV_B  = GF_Y + 8.33;     // 15.03 m main frieze / bracket underside
  const Y_EAVE   = GF_Y + 9.01;     // 15.71 m main roof eaves lip
  const Y_RIDGE  = GF_Y + 12.20;    // 18.90 m main & wing roof ridge
  const Y_PAV_EV = GF_Y + 13.51;    // 20.21 m 3/F rooftop pavilion eaves
  const Y_PAV_RG = GF_Y + 15.80;    // 22.50 m 3/F rooftop pavilion ridge

  // Deterministic PRNG
  let seed = 19372010;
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

  // Procedural textures calibrated to 2011–2013 & AMO restoration photography
  const redBrickTex = makeTex(256, 256, (c, w, h) => {
    c.fillStyle = "#c9bfb2"; // warm pale lime mortar
    c.fillRect(0, 0, w, h);
    const rows = 16, cols = 8;
    const ch = h / rows, cw = w / cols;
    const tones = [
      [198, 108, 80], [186, 98, 72], [206, 118, 88], [176, 90, 66],
      [192, 104, 76], [182, 95, 70], [202, 112, 84]
    ];
    for (let j = 0; j < rows; j++) {
      const off = (j % 2) * 0.5;
      for (let i = -1; i <= cols; i++) {
        const base = tones[Math.floor(rand() * tones.length)];
        const d = Math.round((rand() - 0.5) * 18);
        c.fillStyle = `rgb(${clamp(base[0] + d, 0, 255)},${clamp(base[1] + d, 0, 255)},${clamp(base[2] + d, 0, 255)})`;
        c.fillRect((i + off) * cw + 1.1, j * ch + 1.1, cw - 2.2, ch - 2.1);
        c.fillStyle = "rgba(255,235,215,0.10)";
        c.fillRect((i + off) * cw + 1.1, j * ch + 1.1, cw - 2.2, 1.4);
      }
    }
    for (let k = 0; k < 2200; k++) {
      c.fillStyle = k % 2 ? "rgba(48,24,16,0.10)" : "rgba(245,220,200,0.08)";
      c.fillRect(rand() * w, rand() * h, 1.2, 1.2);
    }
  });
  redBrickTex.repeat.set(3, 3);

  const greenTileTex = makeTex(256, 256, (c, w, h) => {
    c.fillStyle = "#184936";
    c.fillRect(0, 0, w, h);
    const pal = ["#20684c", "#1c5e44", "#277355", "#19563e", "#246e50", "#1e6348"];
    for (let x = 0; x < w; x += 16) {
      c.fillStyle = pal[Math.floor(rand() * pal.length)];
      c.fillRect(x + 1.2, 0, 13.4, h);
      // Glazed ceramic ridge specular streak
      c.fillStyle = "rgba(182,240,214,0.34)";
      c.fillRect(x + 4.0, 0, 2.6, h);
      c.fillStyle = "rgba(10,36,26,0.34)";
      c.fillRect(x + 13.0, 0, 2.4, h);
      for (let y = 0; y < h; y += 22) {
        c.fillStyle = "rgba(12,42,30,0.28)";
        c.fillRect(x + 1, y + ((x >> 4) % 2) * 3, 14, 1.7);
      }
    }
  });

  // Lingnan sage-green, dusty-pink & cream painted architrave frieze (05_Main_Building, 11_076)
  const friezeTex = makeTex(512, 128, (c, w, h) => {
    c.fillStyle = "#c9b59d"; // warm terrazzo plaster ground
    c.fillRect(0, 0, w, h);
    c.fillStyle = "#a58e78";
    c.fillRect(0, 0, w, 10);
    c.fillRect(0, h - 10, w, 10);
    // Repeated stylized Lingnan chevron & lotus-boss frieze panels
    const segW = 128;
    for (let sx = 0; sx < w; sx += segW) {
      // Dusty rose square boss plaque
      c.fillStyle = "#c99690";
      c.fillRect(sx + 4, 18, 34, h - 36);
      c.strokeStyle = "#f0e8da";
      c.lineWidth = 2.5;
      c.strokeRect(sx + 7, 21, 28, h - 42);
      c.fillStyle = "#5c8678";
      c.beginPath();
      c.arc(sx + 21, h / 2, 11, 0, TAU);
      c.fill();
      c.stroke();
      // Sage-green chamfered hex/chevron cartouche
      c.fillStyle = "#628b7f";
      c.beginPath();
      c.moveTo(sx + 44, h / 2);
      c.lineTo(sx + 56, 22);
      c.lineTo(sx + segW - 16, 22);
      c.lineTo(sx + segW - 4, h / 2);
      c.lineTo(sx + segW - 16, h - 22);
      c.lineTo(sx + 56, h - 22);
      c.closePath();
      c.fill();
      c.strokeStyle = "#ede6d8";
      c.lineWidth = 3;
      c.stroke();
      // Cream inner zig-zag chevron motif
      c.strokeStyle = "#dfd7c7";
      c.lineWidth = 2.5;
      c.beginPath();
      c.moveTo(sx + 58, 36);
      c.lineTo(sx + 70, h / 2);
      c.lineTo(sx + 58, h - 36);
      c.moveTo(sx + segW - 18, 36);
      c.lineTo(sx + segW - 30, h / 2);
      c.lineTo(sx + segW - 18, h - 36);
      c.stroke();
    }
  });

  // Granite ashlar retaining wall / Stubbs Rd parapet texture (03_King_Yin_Lei.JPG)
  const graniteTex = makeTex(256, 256, (c, w, h) => {
    c.fillStyle = "#6e6c64";
    c.fillRect(0, 0, w, h);
    const rows = 8, cols = 6;
    const ch = h / rows, cw = w / cols;
    for (let j = 0; j < rows; j++) {
      for (let i = -1; i <= cols; i++) {
        const x = (i + (j % 2) * 0.5) * cw, y = j * ch;
        const d = Math.round((rand() - 0.5) * 24);
        c.fillStyle = `rgb(${164 + d},${159 + d},${148 + d})`;
        c.fillRect(x + 1.6, y + 1.6, cw - 3.2, ch - 3.2);
        c.fillStyle = "rgba(255,252,242,0.14)";
        c.fillRect(x + 1.6, y + 1.6, cw - 3.2, 2.0);
      }
    }
  });
  graniteTex.repeat.set(4, 2);

  // Lawn & hillside grass texture
  const lawnTex = makeTex(256, 256, (c, w, h) => {
    c.fillStyle = "#5c7d42";
    c.fillRect(0, 0, w, h);
    for (let k = 0; k < 3600; k++) {
      c.fillStyle = k % 3 === 0 ? "rgba(116,148,76,0.24)" : k % 3 === 1 ? "rgba(54,78,38,0.24)" : "rgba(145,146,96,0.14)";
      const s = 1 + rand() * 3.8;
      c.fillRect(rand() * w, rand() * h, s, s);
    }
  });
  lawnTex.repeat.set(10, 10);

  // Pool blue mosaic tile texture
  const poolTileTex = makeTex(256, 256, (c, w, h) => {
    c.fillStyle = "#d8e6ea";
    c.fillRect(0, 0, w, h);
    for (let y = 0; y < h; y += 16) {
      for (let x = 0; x < w; x += 16) {
        const d = Math.round((rand() - 0.5) * 20);
        c.fillStyle = `rgb(${82 + d},${158 + d},${196 + d})`;
        c.fillRect(x + 1, y + 1, 14, 14);
      }
    }
  });
  poolTileTex.repeat.set(6, 3);

  // Dark Chinese lattice casement window texture (08_070, 11_076)
  const latticeWinTex = makeTex(256, 384, (c, w, h) => {
    c.fillStyle = "#3a241b";
    c.fillRect(0, 0, w, h);
    // Warm slate-teal reflective glass panes behind dark Chinese wooden fretwork
    const grad = c.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0, "#4b626c");
    grad.addColorStop(0.5, "#364952");
    grad.addColorStop(1, "#27353c");
    c.fillStyle = grad;
    c.fillRect(14, 14, w - 28, h - 28);
    // Crisp espresso-bronze timber outer frame & inner Chinese geometric key-fretwork muntins
    c.strokeStyle = "#2c1b14";
    c.lineWidth = 12;
    c.strokeRect(6, 6, w - 12, h - 12);
    c.lineWidth = 8;
    c.beginPath();
    c.moveTo(w / 2, 10); c.lineTo(w / 2, h - 10);
    c.moveTo(10, h * 0.28); c.lineTo(w - 10, h * 0.28);
    c.stroke();
    c.strokeStyle = "#7a5844";
    c.lineWidth = 4.5;
    for (const sx of [16, w / 2 + 6]) {
      const pw = w / 2 - 22;
      c.strokeRect(sx + 6, 20, pw - 12, h * 0.28 - 28);
      c.strokeRect(sx + 15, 29, pw - 30, h * 0.28 - 46);
      for (let yy = h * 0.32; yy < h - 28; yy += 44) {
        c.strokeRect(sx + 6, yy, pw - 12, 34);
        c.strokeRect(sx + 16, yy + 8, pw - 32, 18);
      }
    }
  }, false);

  // Nighttime golden-amber interior window emissive mask (glowing glass panes, black timber Chinese fretwork!)
  const winGlowTex = makeTex(256, 384, (c, w, h) => {
    c.fillStyle = "#000000";
    c.fillRect(0, 0, w, h);
    const g = c.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, "#ffe09a");
    g.addColorStop(0.55, "#ffb84d");
    g.addColorStop(1, "#d97c24");
    c.fillStyle = g;
    c.fillRect(16, 16, w - 32, h - 32);
    c.strokeStyle = "#000000";
    c.lineWidth = 14;
    c.strokeRect(7, 7, w - 14, h - 14);
    c.lineWidth = 9;
    c.beginPath();
    c.moveTo(w / 2, 10); c.lineTo(w / 2, h - 10);
    c.moveTo(10, h * 0.28); c.lineTo(w - 10, h * 0.28);
    c.stroke();
    c.lineWidth = 5;
    for (const sx of [16, w / 2 + 6]) {
      const pw = w / 2 - 22;
      c.strokeRect(sx + 6, 20, pw - 12, h * 0.28 - 28);
      for (let yy = h * 0.32; yy < h - 28; yy += 44) {
        c.strokeRect(sx + 6, yy, pw - 12, 34);
      }
    }
  }, false);

  // Swastika/key-fret balustrade relief texture (for distant/parapet panels)
  const parapetPanelTex = makeTex(256, 128, (c, w, h) => {
    c.fillStyle = "#c8b8a2";
    c.fillRect(0, 0, w, h);
    c.strokeStyle = "#948470";
    c.lineWidth = 7;
    c.strokeRect(10, 12, w - 20, h - 24);
    c.fillStyle = "#6e6254";
    // Sculpted bat/cloud recessed cartouche (04_King_Yin_Lei_Garden.jpg)
    c.beginPath();
    c.ellipse(w * 0.5, h * 0.5, 42, 22, 0, 0, TAU);
    c.fill();
    c.beginPath();
    c.ellipse(w * 0.24, h * 0.5, 24, 15, 0, 0, TAU);
    c.ellipse(w * 0.76, h * 0.5, 24, 15, 0, 0, TAU);
    c.fill();
    c.fillStyle = "#b8a790";
    c.beginPath();
    c.arc(w * 0.5, h * 0.5, 13, 0, TAU);
    c.fill();
  }, false);

  // Material palette calibrated to King Yin Lei 2010 restored reality
  const M = {
    redBrick:    mat("#e29880", 0.88, { map: redBrickTex, bumpMap: redBrickTex, bumpScale: 0.024 }),
    redBrickDim: mat("#b05842", 0.90),
    greenRoof:   mat("#2a7e5c", 0.34, { map: greenTileTex, bumpMap: greenTileTex, bumpScale: 0.028, metalness: 0.08, side: T.DoubleSide }),
    greenRidge:  mat("#217554", 0.30, { metalness: 0.12 }),
    greenTile:   mat("#298260", 0.32, { metalness: 0.10 }),
    greenAccent: mat("#185a40", 0.36, { metalness: 0.14 }),
    greenGate:   mat("#1e6e54", 0.42, { metalness: 0.48 }),
    terrazzo:    mat("#c8b196", 0.80),   // warm beige-pink terrazzo columns, balustrades & dado
    terrazzoDk:  mat("#a68e74", 0.84),
    stoneTrim:   mat("#d4cec0", 0.82),   // subtle warm limestone window surrounds & coping
    shanghaiPl:  mat("#aeb0ad", 0.86),   // grey washed-granite plaster (Outer Gatehouse 水刷石)
    shanghaiDk:  mat("#8c8f8c", 0.88),
    granite:     mat("#a8a397", 0.90, { map: graniteTex, bumpMap: graniteTex, bumpScale: 0.03 }),
    concrete:    mat("#96948c", 0.90),
    asphalt:     mat("#5c5f60", 0.92),
    paveGrey:    mat("#929089", 0.90),
    terraDeck:   mat("#aa5d46", 0.86),   // terracotta flat terrace inside wing-end & garage roofs
    frieze:      mat("#e8e0d0", 0.72, { map: friezeTex }),
    parapetPan:  mat("#cbbba4", 0.82, { map: parapetPanelTex }),
    eaveTimber:  mat("#c2a47d", 0.78),   // warm ochre-beige rafter & bracket underside
    bracketDk:   mat("#9a7d5c", 0.82),
    darkWood:    mat("#322018", 0.62),
    winLattice:  mat("#ffffff", 0.36, { map: latticeWinTex, emissive: "#ffb347", emissiveMap: winGlowTex, emissiveIntensity: 0.0, metalness: 0.12 }),
    winGlass:    mat("#354c56", 0.16, { metalness: 0.14, transparent: true, opacity: 0.42 }),
    darkVoid:    mat("#1c1512", 0.95),
    hallRug:     mat("#9e221e", 0.85),
    gold:        mat("#e8be52", 0.34, { metalness: 0.56 }),
    blackIron:   mat("#252829", 0.48, { metalness: 0.62 }),
    lampGlobe:   mat("#f5f2e6", 0.24, { emissive: "#ffe2a8", emissiveIntensity: 0.18 }),
    lampWarm:    mat("#ffe09e", 0.30, { emissive: "#ffbe55", emissiveIntensity: 0.95 }),
    lawn:        mat("#638446", 0.95, { map: lawnTex }),
    hillSlope:   mat("#4a6638", 0.96),
    poolTile:    mat("#88cae6", 0.42, { map: poolTileTex }),
    poolWater:   mat("#2fa4d4", 0.12, { metalness: 0.14, transparent: true, opacity: 0.72 }),
    poolWall:    mat("#e2ded2", 0.85),
    potGreen:    mat("#5f8376", 0.62),
    potTerra:    mat("#b5674b", 0.78),
    bloomRed:    mat("#b8353c", 0.82),
    foliage:     ["#345730", "#416838", "#4d7440", "#2a4928", "#587e47", "#3a5e34"].map(c => mat(c, 0.94)),
    pineNeedle:  mat("#264327", 0.94),
    bark:        mat("#5a4a3a", 0.95),
  };

  hk.masonry(M.redBrick, 0.55, 0.28, 1);
  hk.masonry(M.granite, 0.85, 0.45, 1);
  hk.masonry(M.shanghaiPl, 1.20, 0.60, 0);
  hk.glass("kyl_win", M.winGlass, 0.34, 3.0, 1.5);
  hk.glass("kyl_water", M.poolWater, 0.42, 4.0, 2.0);
  hk.satin(M.greenRidge, 0.24);
  hk.satin(M.greenGate, 0.36);
  hk.satin(M.gold, 0.48);
  hk.satin(M.blackIron, 0.30);

  // Shared primitive geometries + instanced & faceted batchers
  const boxGeo   = new T.BoxGeometry(1, 1, 1);
  const cylGeo   = new T.CylinderGeometry(1, 1, 1, far ? 8 : 14);
  const hexGeo   = new T.CylinderGeometry(1, 1, 1, 6);
  const tileGeo  = new T.CylinderGeometry(1, 1, 1, far ? 4 : 6);
  const sphereGeo = new T.SphereGeometry(1, far ? 7 : 12, far ? 5 : 8);
  const leafGeo  = new T.IcosahedronGeometry(1, 0);
  const coneGeo  = new T.ConeGeometry(1, 1, far ? 6 : 9);
  const up = v(0, 1, 0);
  const dummy = new T.Object3D();
  const instances = new Map();
  const facets = new Map();

  function inst(p, g, m, x, y, z, sx, sy, sz, rot = 0) {
    const key = p.id + "|" + g.id + "|" + m.id;
    let b = instances.get(key);
    if (!b) {
      b = { p, g, m, mats: [] };
      instances.set(key, b);
    }
    dummy.position.set(x, y, z);
    dummy.scale.set(sx, sy, sz);
    if (typeof rot === "number") dummy.rotation.set(0, rot, 0);
    else dummy.quaternion.copy(rot);
    dummy.updateMatrix();
    b.mats.push(dummy.matrix.clone());
  }

  const box  = (p, m, x, y, z, w, h, d, a = 0) => inst(p, boxGeo, m, x, y, z, w, h, d, a);
  const cyl  = (p, m, x, y, z, r, h, a = 0) => inst(p, cylGeo, m, x, y, z, r, h, r, a);
  const hex  = (p, m, x, y, z, r, h, a = 0) => inst(p, hexGeo, m, x, y, z, r, h, r, a);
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

  function addPolySlab(p, mTop, mSide, pts2D, yBot, yTop) {
    const sh = new T.Shape();
    pts2D.forEach(([x, z], i) => {
      if (i === 0) sh.moveTo(x, -z);
      else sh.lineTo(x, -z);
    });
    sh.closePath();
    const g = new T.ExtrudeGeometry(sh, { depth: yTop - yBot, bevelEnabled: false });
    g.rotateX(-PI / 2);
    g.translate(0, yBot, 0);
    // Planar UVs in metres for crisp texture scaling
    const pos = g.attributes.position, uv = g.attributes.uv;
    for (let i = 0; i < pos.count; i++) {
      uv.setXY(i, pos.getX(i) / 6.0, pos.getZ(i) / 6.0);
    }
    const mesh = new T.Mesh(g, mSide === mTop ? mTop : [mTop, mSide]);
    p.add(mesh);
    return mesh;
  }

  function frame(p, x, z, angle = 0) {
    const c = Math.cos(angle), s = Math.sin(angle);
    return {
      p, x, z, angle,
      pt:   (u, y, d = 0) => v(x + u * c + d * s, y, z - u * s + d * c),
      box:  (m, u, y, d, w, h, dep) => box(p, m, x + u * c + d * s, y, z - u * s + d * c, w, h, dep, angle),
      cyl:  (m, u, y, d, r, h) => cyl(p, m, x + u * c + d * s, y, z - u * s + d * c, r, h, angle),
      hex:  (m, u, y, d, r, h) => hex(p, m, x + u * c + d * s, y, z - u * s + d * c, r, h, angle),
      ball: (m, u, y, d, rx, ry, rz) => ball(p, m, x + u * c + d * s, y, z - u * s + d * c, rx, ry, rz, angle),
    };
  }

  // Anchors consumed identically by close/details.js in mapExterior & viewer (ZERO leakage in far "map")
  const anchors = {
    ridgeOrnaments: [], // { p, pos, rot, scale, mat }
    pearlFinials: [],   // { p, pos, scale, mat }
    screenMedallion: null,
    scrollBrackets: [], // { p, pos, rot, scale, mat }
    gardenUrns: [],     // { p, pos, rot, scale, mat }
    dougongBands: [],   // { p, a, b, y, step, depth }
    swastikaRails: [],  // { p, a, b, y, h, mat }
    pottedShrubs: [],   // { p, pos, r, potMat }
    wallLanterns: [],   // { p, pos, rot }
    nightLamps: [],     // { pos, r }
    gatehouseFrame: null,
    interiorGateFrame: null,
  };

  // Helper: Carved Window in frame (4-bar limestone surround + proud dark Chinese lattice casement + mullions)
  function addWindow(f, u, yBot, d, w, h, faceSign = 1) {
    const yc = yBot + h / 2;
    const s = faceSign;
    const frameW = 0.14;
    // 4-sided pale limestone surround (jambs + lintel + projecting sill) — NEVER occluding the glass!
    for (const sx of [-1, 1]) {
      f.box(M.stoneTrim, u + sx * (w * 0.5 + frameW * 0.5), yc, d + s * 0.04, frameW, h + frameW * 2, 0.14);
    }
    f.box(M.stoneTrim, u, yBot + h + frameW * 0.5, d + s * 0.05, w + frameW * 2.2, frameW, 0.16);
    f.box(M.stoneTrim, u, yBot - frameW * 0.55, d + s * 0.08, w + frameW * 2.6, frameW * 1.1, 0.24);
    // Crisp dark Chinese lattice window recessed nicely inside the stone surround (proud of wall face d)
    f.box(M.winLattice, u, yc, d + s * 0.045, w + 0.02, h + 0.02, 0.07);
    if (!far) {
      // 3D espresso timber perimeter & cross-muntins catching daylight cleanly (08_070!)
      f.box(M.darkWood, u, yc, d + s * 0.085, 0.065, h, 0.04);
      f.box(M.darkWood, u, yBot + h * 0.72, d + s * 0.085, w, 0.065, 0.04);
      f.box(M.darkWood, u, yBot + h * 0.36, d + s * 0.085, w, 0.045, 0.035);
      f.box(M.winGlass, u, yc, d + s * 0.075, w - 0.06, h - 0.06, 0.02);
    }
  }

  // Helper: Hexagonal Window (iconic on South wing ends & Garage facade!)
  function addHexWindow(f, u, yc, d, r, faceSign = 1) {
    const s = faceSign;
    const q = new T.Quaternion().setFromEuler(new T.Euler(PI / 2, f.angle, 0, "YXZ"));
    const p1 = f.pt(u, yc, d + s * 0.04);
    inst(f.p, hexGeo, M.stoneTrim, p1.x, p1.y, p1.z, r + 0.18, 0.14, r + 0.18, q);
    const p2 = f.pt(u, yc, d + s * 0.075);
    inst(f.p, hexGeo, M.darkWood, p2.x, p2.y, p2.z, r, 0.11, r, q);
    const p3 = f.pt(u, yc, d + s * 0.105);
    inst(f.p, hexGeo, M.winLattice, p3.x, p3.y, p3.z, r * 0.86, 0.07, r * 0.86, q);
  }

  // Helper: Circular Porthole Window (iconic 4 portholes on Annex Block 1/F!)
  function addRoundWindow(f, u, yc, d, r, faceSign = 1) {
    const s = faceSign;
    const q = new T.Quaternion().setFromEuler(new T.Euler(PI / 2, f.angle, 0, "YXZ"));
    const p1 = f.pt(u, yc, d + s * 0.04);
    inst(f.p, cylGeo, M.stoneTrim, p1.x, p1.y, p1.z, r + 0.15, 0.14, r + 0.15, q);
    const p2 = f.pt(u, yc, d + s * 0.075);
    inst(f.p, cylGeo, M.darkWood, p2.x, p2.y, p2.z, r, 0.11, r, q);
    const p3 = f.pt(u, yc, d + s * 0.105);
    inst(f.p, cylGeo, M.winLattice, p3.x, p3.y, p3.z, r * 0.84, 0.07, r * 0.84, q);
  }

  // Helper: Tall Arched Window (South wing ends G/F, 02_SingChiu.jpg)
  function addArchWindow(f, u, yBot, d, w, h, faceSign = 1) {
    const s = faceSign;
    const rectH = h - w * 0.5;
    addWindow(f, u, yBot, d, w, rectH, faceSign);
    const yc = yBot + rectH;
    const q = new T.Quaternion().setFromEuler(new T.Euler(PI / 2, f.angle, 0, "YXZ"));
    const p1 = f.pt(u, yc, d + s * 0.04);
    inst(f.p, cylGeo, M.stoneTrim, p1.x, p1.y, p1.z, w * 0.5 + 0.14, 0.14, w * 0.5 + 0.14, q);
    const p2 = f.pt(u, yc, d + s * 0.08);
    inst(f.p, cylGeo, M.winLattice, p2.x, p2.y, p2.z, w * 0.5, 0.10, w * 0.5, q);
  }

  // Helper: Veranda Column + Painted Frieze + Opposing Scroll Brackets
  function addColonnade(f, colUs, dLine, yBot, yTop, {
    colR = 0.22, hasBal = true, balH = 0.90, skipBalBay = -1, friezeH = 0.44, bracketScale = 1.0
  } = {}) {
    const colH = yTop - yBot - friezeH;
    const lintelY = yTop - friezeH / 2;
    for (let i = 0; i < colUs.length; i++) {
      const u = colUs[i];
      // Base plinth & round beige terrazzo shaft
      f.box(M.stoneTrim, u, yBot + 0.14, dLine, colR * 2.45, 0.28, colR * 2.45);
      f.cyl(M.terrazzo, u, yBot + 0.28 + (colH - 0.28) / 2, dLine, colR, colH - 0.28);
      // Column capital ring
      f.cyl(M.terrazzoDk, u, yTop - friezeH - 0.06, dLine, colR * 1.18, 0.12);
      // Scroll brackets (Que-ti) reaching into adjacent spans
      if (!far && bracketScale > 0) {
        if (i < colUs.length - 1) {
          anchors.scrollBrackets.push({
            p: f.p, pos: f.pt(u + colR * 0.85, yTop - friezeH, dLine),
            rot: f.angle, scale: bracketScale, mat: M.stoneTrim,
          });
        }
        if (i > 0) {
          anchors.scrollBrackets.push({
            p: f.p, pos: f.pt(u - colR * 0.85, yTop - friezeH, dLine),
            rot: f.angle + PI, scale: bracketScale, mat: M.stoneTrim,
          });
        }
      }
    }
    // Continuous Lingnan sage-green/pink painted frieze beam above columns
    const uMin = colUs[0], uMax = colUs[colUs.length - 1];
    f.box(M.frieze, (uMin + uMax) / 2, lintelY, dLine, (uMax - uMin) + 0.65, friezeH, 0.36);
    f.box(M.terrazzoDk, (uMin + uMax) / 2, yTop - 0.04, dLine, (uMax - uMin) + 0.72, 0.09, 0.44);
    f.box(M.terrazzoDk, (uMin + uMax) / 2, yTop - friezeH + 0.04, dLine, (uMax - uMin) + 0.68, 0.08, 0.40);

    // Carved stone balustrades between columns
    if (hasBal) {
      for (let i = 0; i < colUs.length - 1; i++) {
        if (i === skipBalBay) continue;
        const ua = colUs[i], ub = colUs[i + 1], span = ub - ua - colR * 2.1;
        if (span < 0.2) continue;
        const um = (ua + ub) / 2;
        f.box(M.terrazzo, um, yBot + 0.10, dLine, span, 0.20, 0.22);
        f.box(M.parapetPan, um, yBot + balH * 0.52, dLine, span - 0.06, balH * 0.56, 0.14);
        f.box(M.terrazzo, um, yBot + balH - 0.06, dLine, span + 0.08, 0.12, 0.28);
        if (!far && span > 1.8) {
          f.box(M.stoneTrim, um, yBot + balH * 0.52, dLine, 0.18, balH * 0.94, 0.24);
          f.ball(M.stoneTrim, um, yBot + balH + 0.08, dLine, 0.085, 0.11, 0.085);
        }
      }
    }
  }

  // Curved Emerald-Green Chinese Hip-and-Gable Roof (歇山頂綠琉璃瓦) with segmented barrel-tile ribs
  function buildEmeraldHipGable(f, {
    w, d, y, rise, hip = 0.54, inset = w * 0.16, upturn = 0.58,
    chiwenScale = 0.95, hasPearl = false, pearlScale = 0.85, roofTiles = true,
    gableOpen = true, hasBeasts = true, hasDougong = true
  }) {
    const X = w / 2, Z = d / 2;
    const top = t => y + rise * (0.32 * t + 0.68 * t * t);
    const xAt = t => X - inset * Math.min(1, t / hip);
    const zAt = t => Z * (1 - t);
    const lift = t => t < hip ? Math.pow(1 - t / hip, 1.85) : 0;
    const front = (u, t, s) => f.pt(u * xAt(t), top(t) + upturn * Math.pow(Math.abs(u), 4.2) * lift(t), s * zAt(t));
    const end   = (u, t, s) => f.pt(s * xAt(t), top(t) + upturn * lift(t), u * zAt(t));
    const rows = far ? 4 : 7;
    const cols = far ? 8 : 16;

    for (const s of [-1, 1]) {
      // Main North/South concave pitched slopes
      for (let j = 0; j < rows; j++) {
        for (let i = 0; i < cols; i++) {
          const t0 = j / rows, t1 = (j + 1) / rows;
          const u0 = lerp(-1, 1, i / cols), u1 = lerp(-1, 1, (i + 1) / cols);
          const tu0 = i * (w / cols) / 2.0, tu1 = (i + 1) * (w / cols) / 2.0;
          const tv0 = j * (Z / rows) / 1.8, tv1 = (j + 1) * (Z / rows) / 1.8;
          const pts = s > 0
            ? [front(u0, t0, s), front(u1, t0, s), front(u1, t1, s), front(u0, t1, s)]
            : [front(u1, t0, s), front(u0, t0, s), front(u0, t1, s), front(u1, t1, s)];
          addFace(f.p, M.greenRoof, pts, [tu0, tv0, tu1, tv0, tu1, tv1, tu0, tv1]);
        }
      }
      // Lower hip slopes on East/West ends
      const eCols = Math.max(4, Math.ceil(cols * 0.5));
      for (let j = 0; j < rows - 1; j++) {
        const t0 = (j / (rows - 1)) * hip, t1 = ((j + 1) / (rows - 1)) * hip;
        for (let i = 0; i < eCols; i++) {
          const u0 = lerp(-1, 1, i / eCols), u1 = lerp(-1, 1, (i + 1) / eCols);
          const pts = s > 0
            ? [end(u1, t0, s), end(u0, t0, s), end(u0, t1, s), end(u1, t1, s)]
            : [end(u0, t0, s), end(u1, t0, s), end(u1, t1, s), end(u0, t1, s)];
          quad(f.p, M.greenRoof, pts[0], pts[1], pts[2], pts[3], 0.65, 0.55);
        }
      }
      // Gable tympanum (山花) in pale cream stone/plaster with dark triangular louver vent (02_SingChiu, 13_景賢里)
      if (gableOpen) {
        const ga = end(-1, hip, s), gb = end(1, hip, s);
        const peak = f.pt(s * (X - inset), top(1) + 0.04, 0);
        addFace(f.p, M.stoneTrim, [ga, gb, peak], [0, 0, 1, 0, 0.5, 1]);
        addFace(f.p, M.stoneTrim, [gb, ga, peak], [1, 0, 0, 0, 0.5, 1]);
        beam(f.p, M.greenRidge, ga, gb, 0.16, 0.16);
        // Dark triangular gable attic vent seen on King Yin Lei wings!
        const vc = ga.clone().lerp(gb, 0.5).lerp(peak, 0.42);
        const va = ga.clone().lerp(vc, 0.42), vb = gb.clone().lerp(vc, 0.42), vp = peak.clone().lerp(vc, 0.34);
        const nOff = f.pt(s * 0.06, 0, 0).sub(f.pt(0, 0, 0));
        addFace(f.p, M.darkWood, [va.add(nOff), vb.add(nOff), vp.add(nOff)], [0, 0, 1, 0, 0.5, 1]);
      }
      // Flush curved hip & gable verge ridges + ceramic roof beasts (仙人走獸)
      for (const sideX of [-1, 1]) {
        let prev = front(sideX, 0, s).add(v(0, 0.08, 0));
        for (let k = 1; k <= rows; k++) {
          const cur = front(sideX, k / rows, s).add(v(0, 0.08, 0));
          beam(f.p, M.greenRidge, prev, cur, 0.14, 0.15, tileGeo);
          if (!far && hasBeasts && k <= 3) {
            for (const frac of [0.25, 0.65]) {
              const pb = prev.clone().lerp(cur, frac).add(v(0, 0.14, 0));
              box(f.p, M.greenTile, pb.x, pb.y, pb.z, 0.10, 0.22, 0.10, f.angle);
            }
          }
          prev = cur;
        }
      }
      // Warm beige-ochre rafter tail fascia & upturned eave soffit
      for (let i = 0; i < cols; i++) {
        const u0 = lerp(-1, 1, i / cols), u1 = lerp(-1, 1, (i + 1) / cols);
        beam(f.p, M.eaveTimber, front(u0, 0, s).add(v(0, -0.13, 0)), front(u1, 0, s).add(v(0, -0.13, 0)), 0.18, 0.22);
      }
      for (let i = 0; i < eCols; i++) {
        const u0 = lerp(-1, 1, i / eCols), u1 = lerp(-1, 1, (i + 1) / eCols);
        beam(f.p, M.eaveTimber, end(u0, 0, s).add(v(0, -0.13, 0)), end(u1, 0, s).add(v(0, -0.13, 0)), 0.18, 0.22);
      }
      if (!far && hasDougong) {
        anchors.dougongBands.push({
          p: f.p, a: f.pt(-(X - 1.1), y - 0.42, s * (Z - 0.85)),
          b: f.pt((X - 1.1), y - 0.42, s * (Z - 0.85)), y: y - 0.42, step: 0.78, depth: 0.62,
        });
      }
      // Close-up segmented 3D emerald barrel-tile ribs flush along concave slope & hip break
      if (!far && roofTiles) {
        const nTiles = Math.min(54, Math.max(14, Math.round(w / 0.44)));
        const tPts = [0, hip * 0.48, hip, lerp(hip, 0.99, 0.5), 0.99];
        for (let i = 0; i <= nTiles; i++) {
          const u = lerp(-1, 1, i / nTiles);
          let prev = front(u, tPts[0], s).add(v(0, 0.045, 0));
          for (let k = 1; k < tPts.length; k++) {
            const cur = front(u, tPts[k], s).add(v(0, 0.048, 0));
            beam(f.p, M.greenTile, prev, cur, k === 1 ? 0.068 : 0.058, k === 1 ? 0.068 : 0.058, tileGeo);
            prev = cur;
          }
        }
      }
    }

    // Main horizontal emerald ridge beam (正脊) + Blender Ridge Dragon Ornaments + Optional Pearl Finial
    const rHalf = Math.max(0.6, X - inset);
    const rY = top(1) + 0.16;
    beam(f.p, M.greenRidge, f.pt(-rHalf, rY, 0), f.pt(rHalf, rY, 0), 0.28, 0.26);
    beam(f.p, M.greenTile, f.pt(-rHalf + 0.12, rY + 0.18, 0), f.pt(rHalf - 0.12, rY + 0.18, 0), 0.14, 0.14);
    if (chiwenScale > 0) {
      for (const s of [-1, 1]) {
        const cp = f.pt(s * (rHalf - 0.12), rY + 0.06, 0);
        if (far) {
          box(f.p, M.greenRidge, cp.x, cp.y + 0.36 * chiwenScale, cp.z, 0.32 * chiwenScale, 0.72 * chiwenScale, 0.22 * chiwenScale, f.angle);
        } else {
          anchors.ridgeOrnaments.push({
            p: f.p, pos: cp, rot: f.angle + (s > 0 ? PI : 0), scale: chiwenScale, mat: M.greenRidge,
          });
        }
      }
    }
    if (hasPearl) {
      const midTop = f.pt(0, rY + 0.16, 0);
      if (far) {
        ball(f.p, M.greenRidge, midTop.x, midTop.y + 0.50 * pearlScale, midTop.z, 0.22 * pearlScale, 0.34 * pearlScale, 0.22 * pearlScale);
      } else {
        anchors.pearlFinials.push({ p: f.p, pos: midTop, scale: pearlScale, mat: M.greenRidge });
      }
    }
  }

  // Curved Pent-Roof Eave Canopy (腰簷 — projecting from wall with upturned corners)
  function buildPentEave(f, w, dOut, yBot, yTop, upturn = 0.42, wrapSides = true) {
    const X = w / 2, cols = far ? 6 : 14;
    const lip = u => f.pt(u * X, yBot + upturn * Math.pow(Math.abs(u), 4.0), dOut);
    const back = u => f.pt(u * (X - (wrapSides ? 0.55 : 0.0)), yTop, 0);
    for (let i = 0; i < cols; i++) {
      const u0 = lerp(-1, 1, i / cols), u1 = lerp(-1, 1, (i + 1) / cols);
      quad(f.p, M.greenRoof, lip(u0), lip(u1), back(u1), back(u0), (w / cols) / 1.8, dOut / 1.4);
      beam(f.p, M.eaveTimber, lip(u0).add(v(0, -0.10, -0.05)), lip(u1).add(v(0, -0.10, -0.05)), 0.14, 0.16);
    }
    if (!far) {
      const nRibs = Math.max(10, Math.round(w / 0.42));
      for (let i = 0; i <= nRibs; i++) {
        const u = lerp(-1, 1, i / nRibs);
        beam(f.p, M.greenTile, lip(u).add(v(0, 0.04, 0)), back(u).add(v(0, 0.04, 0)), 0.058, 0.058, tileGeo);
      }
    }
    if (wrapSides) {
      for (const s of [-1, 1]) {
        const cLip = lip(s), cBack = back(s), sBack = f.pt(s * (X - 0.55), yTop, -0.30), sLip = f.pt(s * X, yBot + upturn * 0.25, -0.30);
        quad(f.p, M.greenRoof, s > 0 ? cLip : sLip, s > 0 ? sLip : cLip, s > 0 ? sBack : cBack, s > 0 ? cBack : sBack, 0.6, 0.6);
        beam(f.p, M.greenRidge, cLip.add(v(0, 0.08, 0)), cBack.add(v(0, 0.08, 0)), 0.13, 0.13, tileGeo);
      }
    }
  }

  // Pyramidal / Polygonal Upturned Pavilion Roof (攢尖頂 — 4-sided Square Pavilion & 6-sided Hex Pavilion)
  function buildPolygonalRoof(p, cx, cz, yEave, rOut, rIn, rise, sides, rot0 = 0, {
    upturn = 0.56, hasPearl = true, pearlScale = 0.90, isDoubleLower = false
  } = {}) {
    const rows = far ? 4 : 6;
    const sub = far ? 3 : 6;
    const ringPt = (sIdx, u, t) => {
      const a0 = rot0 + (sIdx * TAU) / sides;
      const a1 = rot0 + ((sIdx + 1) * TAU) / sides;
      const r = lerp(rOut, rIn, t);
      const y = yEave + rise * (0.28 * t + 0.72 * t * t) + upturn * Math.pow(Math.abs(2 * u - 1), 3.6) * Math.pow(1 - t, 1.8);
      const x0 = cx + r * Math.cos(a0), z0 = cz + r * Math.sin(a0);
      const x1 = cx + r * Math.cos(a1), z1 = cz + r * Math.sin(a1);
      return v(lerp(x0, x1, u), y, lerp(z0, z1, u));
    };
    for (let s = 0; s < sides; s++) {
      for (let j = 0; j < rows; j++) {
        const t0 = j / rows, t1 = (j + 1) / rows;
        for (let i = 0; i < sub; i++) {
          const u0 = i / sub, u1 = (i + 1) / sub;
          quad(p, M.greenRoof, ringPt(s, u0, t0), ringPt(s, u1, t0), ringPt(s, u1, t1), ringPt(s, u0, t1), 0.45, 0.5);
        }
      }
      // Corner hip ridge
      let prev = ringPt(s, 0, 0).add(v(0, 0.07, 0));
      for (let j = 1; j <= rows; j++) {
        const cur = ringPt(s, 0, j / rows).add(v(0, 0.07, 0));
        beam(p, M.greenRidge, prev, cur, 0.13, 0.13, tileGeo);
        prev = cur;
      }
      // Eave rafter beam
      for (let i = 0; i < sub; i++) {
        beam(p, M.eaveTimber, ringPt(s, i / sub, 0).add(v(0, -0.11, 0)), ringPt(s, (i + 1) / sub, 0).add(v(0, -0.11, 0)), 0.14, 0.16);
      }
      // Close-up radial tile ribs
      if (!far) {
        for (let i = 1; i < sub; i++) {
          const u = i / sub;
          const p0 = ringPt(s, u, 0).add(v(0, 0.04, 0));
          const pm = ringPt(s, u, 0.5).add(v(0, 0.04, 0));
          const p1 = ringPt(s, u, 0.98).add(v(0, 0.04, 0));
          beam(p, M.greenTile, p0, pm, 0.055, 0.055, tileGeo);
          beam(p, M.greenTile, pm, p1, 0.048, 0.048, tileGeo);
        }
      }
    }
    if (!isDoubleLower && hasPearl) {
      const topPos = v(cx, yEave + rise + 0.05, cz);
      if (far) {
        ball(p, M.greenRidge, topPos.x, topPos.y + 0.45 * pearlScale, topPos.z, 0.22 * pearlScale, 0.36 * pearlScale, 0.22 * pearlScale);
      } else {
        anchors.pearlFinials.push({ p, pos: topPos, scale: pearlScale, mat: M.greenRidge });
      }
    }
  }

  // Truncated Flat-Topped Roof (盝頂 — green glazed tile skirt around terracotta flat deck: Garage & Wing Ends!)
  function buildTruncatedRoof(f, w, d, yBot, yTop, skirtW = 1.15, upturn = 0.28) {
    const X = w / 2, Z = d / 2;
    const xi = Math.max(0.4, X - skirtW), zi = Math.max(0.4, Z - skirtW);
    const out = [f.pt(-X, yBot, Z), f.pt(X, yBot, Z), f.pt(X, yBot, -Z), f.pt(-X, yBot, -Z)];
    const inn = [f.pt(-xi, yTop, zi), f.pt(xi, yTop, zi), f.pt(xi, yTop, -zi), f.pt(-xi, yTop, -zi)];
    // Terracotta flat central deck
    quad(f.p, M.terraDeck, inn[0], inn[1], inn[2], inn[3], xi, zi);
    for (let k = 0; k < 4; k++) {
      const k2 = (k + 1) % 4;
      const a0 = out[k].clone().add(v(0, upturn, 0));
      const a1 = out[k2].clone().add(v(0, upturn, 0));
      const am = out[k].clone().lerp(out[k2], 0.5);
      const bm = inn[k].clone().lerp(inn[k2], 0.5);
      quad(f.p, M.greenRoof, a0, am, bm, inn[k], 1.2, 0.8);
      quad(f.p, M.greenRoof, am, a1, inn[k2], bm, 1.2, 0.8);
      beam(f.p, M.greenRidge, a0.clone().add(v(0, 0.06, 0)), inn[k].clone().add(v(0, 0.06, 0)), 0.12, 0.12, tileGeo);
      beam(f.p, M.greenRidge, inn[k].clone().add(v(0, 0.06, 0)), inn[k2].clone().add(v(0, 0.06, 0)), 0.13, 0.13);
      beam(f.p, M.eaveTimber, out[k].clone().add(v(0, -0.09, 0)), out[k2].clone().add(v(0, -0.09, 0)), 0.14, 0.14);
    }
  }

  // ===========================================================================
  // 1. HILLSIDE TERRAIN, RETAINING WALL PLATFORM & SEMICIRCULAR FORECOURT (前院)
  // ===========================================================================
  // Main raised hillside platform contour calibrated to plan_85.pdf (+148.0 mPD = PLAT_Y 6.20 m)
  const platPoly = [];
  // Semicircular North front garden arc (center (0, 16.8), R=16.8 from NW join to NE drop)
  for (let i = 0; i <= 18; i++) {
    const a = lerp(PI * 0.14, PI * 0.86, i / 18); // +X (NW) around +Z (N) to -X (NE)
    platPoly.push([16.8 * Math.cos(a), 16.8 + 16.8 * Math.sin(a)]);
  }
  // Sweep along NE boundary flush behind curved pool staircase & pool arcade, down to SE outer gatehouse + approach pad, along Stubbs Rd, up NW boundary
  platPoly.push(
    [-22.5,  11.0],
    [-29.2,   2.2],
    [-28.8,  -8.3],
    [-43.7, -26.3],
    [-53.2, -26.8],
    [-62.4, -31.0],
    [-58.4, -39.6],
    [-48.0, -35.8],
    [-22.0, -34.2],
    [  8.0, -34.2],
    [ 27.5, -24.5],
    [ 44.5, -14.5],
    [ 34.0,  -2.0],
    [ 25.0,   7.5]
  );
  addPolySlab(gTerrain, M.lawn, M.granite, platPoly, 0.0, PLAT_Y);

  // Broad terraced green hillside skirt grounding all retaining walls & Stubbs Rd smoothly onto map Y = 0
  const hillSkirt = [
    [ 24, 34], [  0, 41], [-22, 34], [-40, 14], [-58, -14], [-66, -30],
    [-66, -42], [-24, -43], [ 14, -42], [ 40, -32], [ 52, -16], [ 42,  6]
  ];
  addPolySlab(gTerrain, M.hillSlope, M.hillSlope, hillSkirt, 0.0, 0.35);

  // Exposed dramatic concrete/stone arched stilt colonnade supporting the semicircular front retaining wall (19_1971.jpg!)
  for (let i = 0; i <= 16; i++) {
    const a = lerp(PI * 0.12, PI * 0.88, i / 16);
    const px = 17.15 * Math.cos(a), pz = 16.8 + 17.15 * Math.sin(a);
    box(gForecourt, M.concrete, px, PLAT_Y * 0.5, pz, 0.72, PLAT_Y, 0.95, -a);
    if (i < 16) {
      const a2 = lerp(PI * 0.12, PI * 0.88, (i + 1) / 16);
      const qx = 17.15 * Math.cos(a2), qz = 16.8 + 17.15 * Math.sin(a2);
      // Upper cantilever edge beam & lower recessed shadow wall
      beam(gForecourt, M.stoneTrim, v(px, PLAT_Y - 0.32, pz), v(qx, PLAT_Y - 0.32, qz), 0.65, 0.65);
      beam(gForecourt, M.granite, v(px * 0.96, PLAT_Y * 0.45, 16.8 + (pz - 16.8) * 0.96), v(qx * 0.96, PLAT_Y * 0.45, 16.8 + (qz - 16.8) * 0.96), PLAT_Y * 0.86, 0.45);
    }
  }

  // Semicircular Front Garden asphalt driveway loop + central semicircular lawn (前院半月草坪, 04_Garden.jpg)
  const drivePts = [];
  for (let i = 0; i <= 18; i++) {
    const a = lerp(-0.08, PI + 0.08, i / 18);
    drivePts.push([12.6 * Math.cos(a), 17.2 + 12.6 * Math.sin(a)]);
  }
  drivePts.push([-22.0, 12.2], [-22.0, -3.5], [-16.0, -3.5], [-13.0, 11.8], [13.5, 11.8], [14.5, 16.5]);
  addPolySlab(gForecourt, M.asphalt, M.stoneTrim, drivePts, PLAT_Y, PLAT_Y + 0.05);
  // Central semicircular green lawn island (radius 7.1 m) with raised stone curb
  const lawnPts = [];
  for (let i = 0; i <= 16; i++) {
    const a = lerp(0, PI, i / 16);
    lawnPts.push([7.15 * Math.cos(a), 19.3 + 7.15 * Math.sin(a)]);
  }
  addPolySlab(gForecourt, M.lawn, M.stoneTrim, lawnPts, PLAT_Y + 0.04, PLAT_Y + 0.16);
  // Curb segments + close-up green glazed ceramic potted shrubs ringing the lawn (DM085_1, 04_Garden)
  for (let i = 0; i <= 14; i++) {
    const a = lerp(0.06, PI - 0.06, i / 14);
    const px = 6.65 * Math.cos(a), pz = 19.3 + 6.65 * Math.sin(a);
    if (!far && i % 2 === 0) {
      anchors.pottedShrubs.push({ p: gForecourt, pos: v(px, PLAT_Y + 0.16, pz), r: 0.42, potMat: M.potGreen });
    }
  }
  for (let ix = -5.8; ix <= 5.81; ix += 2.32) {
    if (!far) {
      anchors.pottedShrubs.push({ p: gForecourt, pos: v(ix, PLAT_Y + 0.16, 19.85), r: 0.42, potMat: M.potGreen });
    }
  }

  // Sweeping Semicircular Parapet Balustrade with alternating Blender Garden Urns & White Globe Lamps (04_Garden.jpg)
  const nArc = 16;
  for (let i = 0; i <= nArc; i++) {
    const a = lerp(PI * 0.15, PI * 0.85, i / nArc);
    const px = 16.55 * Math.cos(a), pz = 16.8 + 16.55 * Math.sin(a);
    // Square balustrade pier
    box(gForecourt, M.terrazzo, px, PLAT_Y + 0.62, pz, 0.42, 1.24, 0.42, -a);
    box(gForecourt, M.stoneTrim, px, PLAT_Y + 1.27, pz, 0.48, 0.08, 0.48, -a);
    // Alternate tall white globe lamppost (every 3rd pier) and Blender fluted Garden Urn (remaining piers!)
    if (i % 3 === 1) {
      cyl(gForecourt, M.stoneTrim, px, PLAT_Y + 1.85, pz, 0.055, 1.12);
      ball(gForecourt, M.lampGlobe, px, PLAT_Y + 2.52, pz, 0.17, 0.17, 0.17);
      anchors.nightLamps.push({ pos: v(px, PLAT_Y + 2.52, pz), r: 0.24 });
    } else if (far) {
      cyl(gForecourt, M.terrazzo, px, PLAT_Y + 1.56, pz, 0.20, 0.56);
    } else {
      anchors.gardenUrns.push({ p: gForecourt, pos: v(px, PLAT_Y + 1.31, pz), rot: -a, scale: 1.0, mat: M.terrazzo });
    }
    if (i < nArc) {
      const a2 = lerp(PI * 0.15, PI * 0.85, (i + 1) / nArc);
      const qx = 16.55 * Math.cos(a2), qz = 16.8 + 16.55 * Math.sin(a2);
      const mid = v((px + qx) / 2, PLAT_Y + 0.58, (pz + qz) / 2);
      const span = Math.hypot(qx - px, qz - pz) - 0.36;
      const ang = Math.atan2(px - qx, qz - pz) + PI / 2;
      box(gForecourt, M.parapetPan, mid.x, mid.y, mid.z, span, 0.84, 0.20, ang);
      box(gForecourt, M.terrazzo, mid.x, PLAT_Y + 1.08, mid.z, span + 0.08, 0.14, 0.30, ang);
      box(gForecourt, M.stoneTrim, mid.x, PLAT_Y + 0.10, mid.z, span + 0.08, 0.20, 0.28, ang);
    }
  }
  // Straight NE parapet return running from arc end (-14.7, 24.4) down toward East pool terrace (-27.8, 3.8)
  {
    const a = v(-14.7, PLAT_Y, 24.4), b = v(-27.8, PLAT_Y, 3.8);
    const nSeg = 7;
    const ang = Math.atan2(b.x - a.x, b.z - a.z) + PI / 2;
    for (let i = 0; i <= nSeg; i++) {
      const p = a.clone().lerp(b, i / nSeg);
      box(gForecourt, M.terrazzo, p.x, PLAT_Y + 0.62, p.z, 0.42, 1.24, 0.42, ang);
      if (i % 2 === 1) {
        cyl(gForecourt, M.stoneTrim, p.x, PLAT_Y + 1.85, p.z, 0.055, 1.12);
        ball(gForecourt, M.lampGlobe, p.x, PLAT_Y + 2.52, p.z, 0.17, 0.17, 0.17);
        anchors.nightLamps.push({ pos: v(p.x, PLAT_Y + 2.52, p.z), r: 0.22 });
      }
      if (i < nSeg) {
        const p2 = a.clone().lerp(b, (i + 1) / nSeg);
        const m = p.clone().lerp(p2, 0.5);
        const sp = p.distanceTo(p2) - 0.36;
        box(gForecourt, M.parapetPan, m.x, PLAT_Y + 0.58, m.z, sp, 0.84, 0.20, ang);
        box(gForecourt, M.terrazzo, m.x, PLAT_Y + 1.08, m.z, sp + 0.08, 0.14, 0.30, ang);
      }
    }
  }

  // ===========================================================================
  // 2. MAIN 3-STOREY CHINESE RENAISSANCE MANSION (主樓 · 23.56 m North Facade)
  // ===========================================================================
  const fMain = frame(gMain, 0, 0, 0);

  // Raised stone plinth under Main Building & Front Terrace (PLAT_Y 6.20 -> GF_Y 6.70)
  fMain.box(M.stoneTrim, 0, PLAT_Y + 0.25, 5.65, 23.90, 0.50, 9.60);
  // Projecting front veranda terrace deck (x in [-6.9, +6.9], z in [10.1, 12.75])
  fMain.box(M.stoneTrim, 0, PLAT_Y + 0.25, 11.40, 14.00, 0.50, 2.75);
  // Central 3 grand entrance steps ascending from forecourt driveway (z=12.75..13.65)
  for (let s = 0; s < 3; s++) {
    fMain.box(M.stoneTrim, 0, PLAT_Y + 0.08 + s * 0.16, 13.45 - s * 0.30, 3.30, 0.16, 0.34);
  }
  // Low carved stone front terrace balustrade flanking the entrance steps (08_070, 16_景賢里1)
  for (const sx of [-1, 1]) {
    fMain.box(M.parapetPan, sx * 4.35, GF_Y + 0.44, 12.55, 5.15, 0.82, 0.18);
    fMain.box(M.stoneTrim, sx * 4.35, Y_GF_BAL - 0.04, 12.55, 5.25, 0.10, 0.26);
    for (const px of [1.75, 4.35, 6.85]) {
      fMain.box(M.stoneTrim, sx * px, GF_Y + 0.48, 12.55, 0.28, 0.96, 0.28);
      fMain.ball(M.stoneTrim, sx * px, Y_GF_BAL + 0.10, 12.55, 0.11, 0.14, 0.11);
    }
    // Side returns of front terrace balustrade
    fMain.box(M.parapetPan, sx * 6.85, GF_Y + 0.44, 11.40, 0.18, 0.82, 2.20);
    fMain.box(M.stoneTrim, sx * 6.85, Y_GF_BAL - 0.04, 11.40, 0.26, 0.10, 2.30);
  }

  // Main North Block Solid Red-Brick Mass (23.56 m wide, split around open central entrance doorway!)
  // Flanking East & West 5.335 m solid red-brick wings (z in [1.05, 10.25], height GF_Y to Y_EAVE)
  for (const sx of [-1, 1]) {
    const cx = sx * 9.112; // 6.445 + 5.335/2 = 9.1125
    fMain.box(M.redBrick, cx, (GF_Y + Y_EAVE) / 2, 5.65, 5.335, Y_EAVE - GF_Y, 9.20);
    // Light grey granite water-table base band along north face
    fMain.box(M.stoneTrim, cx, GF_Y + 0.30, 10.28, 5.38, 0.62, 0.10);
    // Sage-green/pink frieze band beneath main brackets
    fMain.box(M.frieze, cx, Y_EAV_B + 0.26, 10.29, 5.38, 0.46, 0.12);
    // Flanking wing windows (G/F tall lattice window + 1/F wider lattice window, 08_070 & 21_Px3_07)
    addWindow(fMain, cx, GF_Y + 0.78, 10.26, 1.86, 2.95, 1);
    addWindow(fMain, cx, Y_F1 + 1.02, 10.26, 1.92, 2.02, 1);
  }

  // Central North Block Recessed Core behind the 5-bay Front Veranda (x in [-6.445, +6.445], north wall z = 9.90)
  // Left & Right G/F wall piers flanking the OPEN Main Entrance Doorway (door width 2.20 m, height 3.45 m!)
  for (const sx of [-1, 1]) {
    fMain.box(M.redBrick, sx * 3.77, (GF_Y + Y_F1) / 2, 9.55, 5.34, Y_F1 - GF_Y, 0.72);
    // 2 narrow tall Chinese lattice windows per side inside the G/F veranda (08_070, 21_Px3_07)
    addWindow(fMain, sx * 2.55, GF_Y + 0.78, 9.90, 0.96, 2.25, 1);
    addWindow(fMain, sx * 4.35, GF_Y + 0.78, 9.90, 0.96, 2.25, 1);
  }
  // Lintel wall above open G/F main entrance doorway (z = 9.55, y = GF_Y+3.45 to Y_F1)
  fMain.box(M.redBrick, 0, GF_Y + 3.45 + (Y_F1 - (GF_Y + 3.45)) / 2, 9.55, 2.24, Y_F1 - (GF_Y + 3.45), 0.72);
  // Crisp white stone doorway architrave & transom grille around open entrance
  for (const sx of [-1, 1]) fMain.box(M.stoneTrim, sx * 1.18, GF_Y + 1.75, 9.92, 0.18, 3.55, 0.18);
  fMain.box(M.stoneTrim, 0, GF_Y + 3.50, 9.92, 2.54, 0.18, 0.18);
  fMain.box(M.darkWood, 0, GF_Y + 3.05, 9.78, 2.18, 0.72, 0.10);
  // Real recessed Main Reception Hall interior visible straight through the open front doorway! (15_景賢里2.JPG)
  fMain.box(M.stoneTrim, 0, GF_Y + 0.04, 5.40, 12.60, 0.12, 8.20); // marble floor
  fMain.box(M.hallRug, 0, GF_Y + 0.12, 6.20, 5.80, 0.04, 4.60);    // iconic red-gold carpet
  fMain.box(M.poolWall, 0, GF_Y + 2.35, 1.45, 12.40, 4.70, 0.45);  // cream plaster rear hall wall
  fMain.box(M.darkWood, 0, GF_Y + 2.10, 2.00, 4.20, 3.40, 0.18);   // carved dark timber screen / shrine frame
  fMain.box(M.poolWall, 0, Y_F1 - 0.10, 5.50, 12.60, 0.24, 8.20);  // coffered ceiling slab
  // Warm glowing interior chandelier/sconces visible inside the main hall
  fMain.ball(M.lampWarm, 0, GF_Y + 3.65, 6.20, 0.36, 0.26, 0.36);

  // 1/F Central Block above Reception Hall (z in [1.05, 9.90], y = Y_F1 to Y_EAVE)
  fMain.box(M.redBrick, 0, (Y_F1 + Y_EAVE) / 2, 5.45, 12.90, Y_EAVE - Y_F1, 8.85);
  // 1/F central balcony doorway + 3 windows per side (08_070, 05_Main_Building)
  addWindow(fMain, 0, Y_F1 + 0.10, 9.90, 1.56, 2.72, 1);
  for (const sx of [-1, 1]) {
    addWindow(fMain, sx * 2.15, Y_F1 + 0.32, 9.90, 0.96, 2.38, 1);
    addWindow(fMain, sx * 3.70, Y_F1 + 0.32, 9.90, 0.96, 2.38, 1);
    addWindow(fMain, sx * 5.20, Y_F1 + 0.32, 9.90, 0.96, 2.38, 1);
  }

  // Exact Prof. Tang 5-Bay Double-Storey North Front Veranda (col X = ±6.445, ±4.425, ±1.705)
  const frontCols = [-6.445, -4.425, -1.705, 1.705, 4.425, 6.445];
  // G/F Veranda Colonnade (open at z = 11.85, no rail between columns because low terrace rail sits at z = 12.55!)
  addColonnade(fMain, frontCols, 11.85, GF_Y, Y_GF_TOP, { colR: 0.225, hasBal: false, friezeH: 0.48, bracketScale: 1.0 });
  // 1/F Veranda floor deck slab & ceiling soffit
  fMain.box(M.terrazzo, 0, Y_F1 - 0.14, 10.95, 13.55, 0.28, 2.35);
  fMain.box(M.eaveTimber, 0, Y_EAV_B + 0.22, 10.95, 13.70, 0.28, 2.45);
  // Intermediate G/F Green Glazed Pent Roof (腰簷) wrapping the 5-bay front veranda!
  const fPentN = frame(gMain, 0, 11.85, 0);
  buildPentEave(fPentN, 14.95, 1.38, Y_GF_TOP - 0.12, Y_F1 + 0.28, 0.44, true);
  // 1/F Veranda Colonnade + continuous carved terrazzo balcony railing
  addColonnade(fMain, frontCols, 11.85, Y_F1, Y_EAV_B + 0.42, { colR: 0.205, hasBal: true, balH: Y_F1_BAL - Y_F1, friezeH: 0.46, bracketScale: 0.95 });

  // Main North Block Sweeping Emerald-Green Hip-and-Gable Roof (主樓歇山頂)
  const fMainRoof = frame(gMain, 0, 6.20, 0);
  buildEmeraldHipGable(fMainRoof, {
    w: 26.80, d: 13.50, y: Y_EAVE, rise: Y_RIDGE - Y_EAVE,
    hip: 0.52, inset: 4.10, upturn: 0.62, chiwenScale: 1.05, hasPearl: false,
  });

  // 3rd-Storey Rooftop Pavilion (閣樓 / 頂樓小殿 · Y_PAV_EV 20.21, Y_PAV_RG 22.50, Finial 23.27)
  const fPav3 = frame(gMain, 0, 5.40, 0);
  fPav3.box(M.redBrick, 0, 18.65, 0, 7.60, 3.10, 5.40);
  for (const s of [-1, 1]) {
    // 3 central Chinese lattice windows on BOTH North & South facades (21_Px3_07, 09_004)
    for (const wx of [-1.42, 0, 1.42]) {
      addWindow(fPav3, wx, 17.65, s * 2.70, 1.04, 1.82, s);
    }
    // Flanking decorative carved brick relief medallions on outer piers
    for (const sx of [-1, 1]) {
      fPav3.box(M.terrazzo, sx * 2.86, 18.58, s * 2.74, 1.05, 1.18, 0.08);
      fPav3.box(M.redBrickDim, sx * 2.86, 18.58, s * 2.77, 0.82, 0.94, 0.05);
    }
    // Sage-green/pink frieze & heavy eave collar beneath rooftop pavilion brackets
    fPav3.box(M.frieze, 0, 19.86, s * 2.74, 7.75, 0.40, 0.14);
  }
  for (const sx of [-1, 1]) {
    addWindow(fPav3, sx * 3.80, 17.75, 0, 1.25, 1.65, 1); // side window
    fPav3.box(M.frieze, sx * 3.83, 19.86, 0, 0.14, 0.40, 5.55);
  }
  buildEmeraldHipGable(fPav3, {
    w: 10.65, d: 8.10, y: Y_PAV_EV, rise: Y_PAV_RG - Y_PAV_EV,
    hip: 0.54, inset: 1.75, upturn: 0.62, chiwenScale: 0.92, hasPearl: true, pearlScale: 0.72,
  });

  // ===========================================================================
  // 3. SPLAYED EAST & WEST SANHEYUAN WINGS, SIDE VERANDAS & COURTYARD (三合院)
  // ===========================================================================
  // Splayed symmetrically outward by ~8.5° toward South (-Z), framing the inner courtyard!
  for (const sx of [-1, 1]) {
    // sx = -1 is East Wing (-X), sx = +1 is West Wing (+X)
    const splay = sx * 0.148; // 8.5° outward splay toward South (-Z)
    // Wing body center: x = sx * 9.35, z = -2.80
    const fWing = frame(gMain, sx * 9.45, -2.50, splay);
    // Raised stone plinth + 2-storey red brick wing core (6.20 m wide × 11.40 m deep along wing)
    fWing.box(M.stoneTrim, 0, PLAT_Y + 0.25, 0, 6.45, 0.50, 11.60);
    fWing.box(M.redBrick, 0, (GF_Y + Y_EAVE) / 2, 0, 6.20, Y_EAVE - GF_Y, 11.40);
    fWing.box(M.frieze, 0, Y_EAV_B + 0.26, 0, 6.32, 0.44, 11.50);

    // Wing pitched emerald-green Hip-and-Gable Roof (ridge runs along the wing axis -> rotated ±PI/2)
    const fWingRoof = frame(gMain, sx * 9.45, -2.10, splay + PI / 2);
    buildEmeraldHipGable(fWingRoof, {
      w: 14.40, d: 9.80, y: Y_EAVE, rise: Y_RIDGE - Y_EAVE - 0.10,
      hip: 0.54, inset: 2.35, upturn: 0.56, chiwenScale: 0.85, hasPearl: false,
    });

    // Outer 3-Bay 2-Storey Projecting Side Veranda (2.32 m deep per Prof. Tang Section 3-3!)
    // Outer side of East Wing faces -X (angle = splay - PI/2); West Wing faces +X (angle = splay + PI/2)
    const sideAng = splay + sx * (PI / 2);
    const outX = sx * 3.10; // outer brick wall of wing
    const sideOrigin = fWing.pt(outX, 0, 0.40);
    const fSideVer = frame(gMain, sideOrigin.x, sideOrigin.z, sideAng);
    const sideColUs = [-4.25, -1.45, 1.45, 4.25];
    // Plinth & 1/F veranda slab
    fSideVer.box(M.stoneTrim, 0, PLAT_Y + 0.25, 1.25, 9.20, 0.50, 2.55);
    fSideVer.box(M.terrazzo, 0, Y_F1 - 0.14, 1.20, 9.10, 0.28, 2.45);
    // Outer side veranda windows in wing brick wall (z = 0 in fSideVer)
    for (const wu of [-2.85, 0, 2.85]) {
      addWindow(fSideVer, wu, GF_Y + 0.72, 0.0, 1.38, 2.45, 1);
      addWindow(fSideVer, wu, Y_F1 + 0.35, 0.0, 1.38, 2.35, 1);
    }
    addColonnade(fSideVer, sideColUs, 2.25, GF_Y, Y_GF_TOP, { colR: 0.20, hasBal: true, balH: 0.88, friezeH: 0.44, bracketScale: 0.90 });
    addColonnade(fSideVer, sideColUs, 2.25, Y_F1, Y_EAV_B + 0.35, { colR: 0.185, hasBal: true, balH: 0.86, friezeH: 0.42, bracketScale: 0.85 });
    // Intermediate & upper pent eaves on side veranda
    const fSidePent = frame(gMain, fSideVer.pt(0, 0, 2.25).x, fSideVer.pt(0, 0, 2.25).z, sideAng);
    buildPentEave(fSidePent, 10.20, 1.15, Y_GF_TOP - 0.10, Y_F1 + 0.26, 0.38, true);
    buildPentEave(fSidePent, 10.60, 1.35, Y_EAVE - 0.25, Y_EAVE + 0.72, 0.44, true);

    // Projecting South Wing-End 2-Storey Corner Room with Iconic HEXAGONAL Window & Flat 盝頂 Roof! (02_SingChiu, 09_004, DM085_6)
    const endTip = fWing.pt(-sx * 0.45, 0, -7.25);
    const fEndRm = frame(gMain, endTip.x, endTip.z, splay);
    fEndRm.box(M.stoneTrim, 0, PLAT_Y + 0.25, 0, 5.10, 0.50, 4.70);
    fEndRm.box(M.redBrick, 0, (GF_Y + Y_EAV_B) / 2, 0, 4.90, Y_EAV_B - GF_Y, 4.50);
    fEndRm.box(M.stoneTrim, 0, GF_Y + 0.30, -2.28, 4.94, 0.62, 0.08);
    // Iconic South-facing 1/F HEXAGONAL window & G/F arched window!
    addHexWindow(fEndRm, 0, Y_F1 + 1.65, -2.26, 0.68, -1);
    addArchWindow(fEndRm, 0, GF_Y + 0.62, -2.26, 1.24, 2.55, -1);
    // Two small vertical white-framed windows facing inward toward courtyard on 1/F (10_160, 09_004)
    const fEndIn = frame(gMain, fEndRm.pt(-sx * 2.45, 0, 0).x, fEndRm.pt(-sx * 2.45, 0, 0).z, splay - sx * PI / 2);
    addWindow(fEndIn, -0.78, Y_F1 + 1.05, 0.0, 0.68, 1.25, 1);
    addWindow(fEndIn,  0.78, Y_F1 + 1.05, 0.0, 0.68, 1.25, 1);
    // Mid-level pent eave & crowned truncated flat-deck green-tile roof (盝頂, DM085_6)
    const fEndPent = frame(gMain, fEndRm.pt(0, 0, -2.25).x, fEndRm.pt(0, 0, -2.25).z, splay + PI);
    buildPentEave(fEndPent, 5.85, 0.95, Y_GF_TOP - 0.15, Y_F1 + 0.18, 0.28, true);
    buildTruncatedRoof(fEndRm, 6.45, 6.05, Y_EAV_B - 0.18, Y_EAVE - 0.28, 1.25, 0.28);

    // Inner Courtyard 2-Storey Open Gallery flanking East & West sides of the courtyard (Section 3-3: 2.275 m deep)
    const inOrigin = fWing.pt(-sx * 3.10, 0, -0.50);
    const fInGal = frame(gMain, inOrigin.x, inOrigin.z, splay - sx * PI / 2);
    const inUs = [-3.6, -1.2, 1.2, 3.6];
    fInGal.box(M.terrazzo, 0, Y_F1 - 0.12, 1.15, 7.60, 0.24, 2.30);
    addColonnade(fInGal, inUs, 2.15, GF_Y, Y_GF_TOP, { colR: 0.175, hasBal: false, friezeH: 0.38, bracketScale: 0.78 });
    addColonnade(fInGal, inUs, 2.15, Y_F1, Y_EAV_B + 0.15, { colR: 0.165, hasBal: true, balH: 0.85, friezeH: 0.38, bracketScale: 0.75 });
    const fInPent = frame(gMain, fInGal.pt(0, 0, 2.15).x, fInGal.pt(0, 0, 2.15).z, splay - sx * PI / 2);
    buildPentEave(fInPent, 8.20, 0.95, Y_GF_TOP - 0.18, Y_F1 + 0.18, 0.22, false);
    buildPentEave(fInPent, 8.40, 1.05, Y_EAV_B + 0.05, Y_EAVE - 0.20, 0.24, false);
  }

  // Inner Courtyard Paved Mosaic Floor (Y = 6.32 m) & Projecting Semi-Octagonal Bay (八角形陽台 · 10_160.jpg)
  fMain.box(M.paveGrey, 0, PLAT_Y + 0.12, -5.00, 11.40, 0.24, 12.60);
  // Semi-octagonal 1/F balcony projecting South into the courtyard (z = +1.05 to -1.75)
  const octPts = [
    [-4.20,  1.05], [-4.20, -0.55], [-2.05, -1.95], [ 2.05, -1.95], [ 4.20, -0.55], [ 4.20,  1.05]
  ];
  addPolySlab(gMain, M.terrazzo, M.terrazzoDk, octPts, Y_F1 - 0.26, Y_F1);
  addPolySlab(gMain, M.stoneTrim, M.stoneTrim, octPts, PLAT_Y, GF_Y);
  // Semi-octagonal colonnade & ornate carved balustrade along the 3 faceted South edges
  const octEdges = [
    [v(-4.20, 0, -0.55), v(-2.05, 0, -1.95)],
    [v(-2.05, 0, -1.95), v( 2.05, 0, -1.95)],
    [v( 2.05, 0, -1.95), v( 4.20, 0, -0.55)],
  ];
  for (const [pa, pb] of octEdges) {
    const mid = pa.clone().lerp(pb, 0.5);
    const L = pa.distanceTo(pb);
    const ang = Math.atan2(pa.x - pb.x, pb.z - pa.z) + PI / 2; // faces outward South into courtyard
    const fe = frame(gMain, mid.x, mid.z, ang);
    const us = L > 3.2 ? [-L * 0.44, 0, L * 0.44] : [-L * 0.42, L * 0.42];
    addColonnade(fe, us, 0, GF_Y, Y_GF_TOP, { colR: 0.175, hasBal: false, friezeH: 0.38, bracketScale: 0.76 });
    addColonnade(fe, us, 0, Y_F1, Y_EAV_B + 0.15, { colR: 0.165, hasBal: true, balH: 0.88, friezeH: 0.38, bracketScale: 0.74 });
    buildPentEave(fe, L + 0.10, 0.62, Y_GF_TOP - 0.16, Y_F1 + 0.02, 0.06, false);
    buildPentEave(fe, L + 0.16, 0.68, Y_EAV_B + 0.06, Y_EAVE - 0.22, 0.08, false);
  }
  // North courtyard wall doors & windows behind semi-octagonal veranda
  addWindow(fMain, 0, Y_F1 + 0.12, 1.05, 1.75, 2.75, -1);
  for (const sx of [-1, 1]) {
    addWindow(fMain, sx * 2.55, Y_F1 + 0.35, 1.05, 1.15, 2.30, -1);
    addWindow(fMain, sx * 2.55, GF_Y + 0.65, 1.05, 1.15, 2.55, -1);
  }

  // South Courtyard Screen Wall (照壁 / 影壁) with Giant 2.86m Circular Pierced Medallion & West Doorway!
  // Positioned at z = -11.40 (matching plan_85.pdf & 06_018, 02_SingChiu, 09_004)
  const fScreen = frame(gMain, 0, -11.40, PI); // +Z of fScreen faces South (-Z global)!
  // Build the red-brick Screen Wall with a TRUE pierced square aperture (2.46m × 2.46m) in the center
  // so our Blender kylScreenMedallion shows authentic open lattice depth straight through into the courtyard!
  const swY0 = PLAT_Y, swY1 = PLAT_Y + 4.45; // 6.20 -> 10.65 m
  const medY = PLAT_Y + 2.55;                // 8.75 m medallion center
  const medHalf = 1.21;
  // Lower wall below medallion (full width 7.40 m) + granite plinth
  fScreen.box(M.stoneTrim, 0, swY0 + 0.45, 0, 7.50, 0.90, 0.48);
  fScreen.box(M.redBrick, 0, (swY0 + 0.90 + (medY - medHalf)) / 2, 0, 7.40, (medY - medHalf) - (swY0 + 0.90), 0.42);
  // Left & Right red-brick panels flanking the pierced circular medallion aperture
  for (const sx of [-1, 1]) {
    fScreen.box(M.redBrick, sx * 2.46, medY, 0, 2.48, medHalf * 2.02, 0.42);
  }
  // Upper lintel above medallion + sage-green frieze + emerald green tiled roof
  fScreen.box(M.redBrick, 0, (medY + medHalf + swY1) / 2, 0, 7.40, swY1 - (medY + medHalf), 0.42);
  fScreen.box(M.frieze, 0, swY1 - 0.18, 0.22, 7.50, 0.34, 0.08);
  buildEmeraldHipGable(fScreen, {
    w: 8.60, d: 2.85, y: swY1 + 0.04, rise: 1.25,
    hip: 0.45, inset: 0.95, upturn: 0.32, chiwenScale: 0.52, hasPearl: false, gableOpen: false, hasBeasts: false, hasDougong: false,
  });
  // Mount the Giant Circular Pierced Medallion (Blender kylScreenMedallion in close/viewer, stone ring in far)
  if (far) {
    const qMed = new T.Quaternion().setFromEuler(new T.Euler(PI / 2, 0, 0));
    inst(gMain, cylGeo, M.terrazzo, 0, medY, -11.40, 1.42, 0.26, 1.42, qMed);
  } else {
    anchors.screenMedallion = { p: gMain, pos: v(0, medY, -11.40), rot: 0, mat: M.terrazzo };
  }
  // West Courtyard Passage Wall (x in [+3.7, +7.0]) with REAL OPEN Rectangular Doorway (02_SingChiu, DM085_4)!
  // Note: viewing from South (-Z looking +Z), West (+X) is on the LEFT side of the photo!
  const fGateS = frame(gMain, 5.25, -10.80, PI);
  // Wall piers flanking open doorway (doorway centered at u = +0.10 -> global x = +5.15, w = 1.40 m, h = 2.55 m!)
  fGateS.box(M.redBrick, -1.10, swY0 + 1.85, 0, 0.90, 3.70, 0.42);
  fGateS.box(M.redBrick,  1.25, swY0 + 1.85, 0, 0.85, 3.70, 0.42);
  fGateS.box(M.redBrick,  0.10, swY0 + 3.15, 0, 1.65, 1.15, 0.42);
  // Crisp white stone doorway frame
  fGateS.box(M.stoneTrim, -0.62, swY0 + 1.30, 0.04, 0.16, 2.60, 0.48);
  fGateS.box(M.stoneTrim,  0.82, swY0 + 1.30, 0.04, 0.16, 2.60, 0.48);
  fGateS.box(M.stoneTrim,  0.10, swY0 + 2.60, 0.04, 1.60, 0.16, 0.48);
  // Lower stepped green glazed roof cap over the courtyard doorway wing
  buildPentEave(fGateS, 3.60, 1.15, swY0 + 3.55, swY0 + 4.10, 0.18, true);
  // East Courtyard Connector Wall (x in [-7.0, -3.7])
  const fConnE = frame(gMain, -5.25, -10.80, PI);
  fConnE.box(M.stoneTrim, 0, swY0 + 0.45, 0, 3.40, 0.90, 0.46);
  fConnE.box(M.redBrick, 0, swY0 + 2.25, 0, 3.40, 2.75, 0.42);
  buildPentEave(fConnE, 3.75, 1.15, swY0 + 3.55, swY0 + 4.10, 0.18, true);

  // ===========================================================================
  // 4. NW CORRIDOR GALLERY & SQUARE CORNER PAVILION (廊屋與方亭 · 11_076.JPG)
  // ===========================================================================
  // Runs along NW edge from Square Pavilion (15.8, 18.8) SW to (26.2, 6.2) -> angle ~49.6°
  const corrAng = Math.atan2(26.2 - 15.8, 6.2 - 18.8) + PI / 2; // +Z faces SE into front courtyard
  const fSqPav = frame(gCorridor, 15.8, 18.8, corrAng);
  // Square Corner Pavilion (4.5 m × 4.5 m) with swastika terrazzo dado, stained glass casements & pyramidal emerald roof
  fSqPav.box(M.stoneTrim, 0, PLAT_Y + 0.12, 0, 4.75, 0.24, 4.75);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      fSqPav.cyl(M.terrazzo, sx * 2.12, PLAT_Y + 1.95, sz * 2.12, 0.17, 3.60);
      if (!far) {
        anchors.scrollBrackets.push({ p: gCorridor, pos: fSqPav.pt(sx * 1.96, PLAT_Y + 3.62, sz * 2.12), rot: corrAng + (sx > 0 ? PI : 0), scale: 0.72, mat: M.stoneTrim });
      }
    }
  }
  // Carved swastika terrazzo dado (y = 6.44..7.56), dark Chinese lattice casements (y = 7.56..9.62), painted frieze (y = 9.62..10.12)
  fSqPav.box(M.terrazzo, 0, PLAT_Y + 0.80, 0, 4.25, 1.12, 4.25);
  fSqPav.box(M.darkVoid, 0, PLAT_Y + 2.38, 0, 3.85, 2.04, 3.85);
  for (const s of [-1, 1]) {
    for (let u = -1.5; u <= 1.51; u += 1.0) {
      fSqPav.box(M.winLattice, u, PLAT_Y + 2.38, s * 2.02, 0.90, 2.02, 0.08);
      fSqPav.box(M.winLattice, s * 2.02, PLAT_Y + 2.38, u, 0.08, 2.02, 0.90);
    }
  }
  fSqPav.box(M.frieze, 0, PLAT_Y + 3.68, 0, 4.50, 0.50, 4.50);
  if (!far) {
    // 3D Swastika terrazzo dado bars along visible SE & NE faces (11_076.JPG!)
    anchors.swastikaRails.push(
      { p: gCorridor, a: fSqPav.pt(-2.05, PLAT_Y + 0.26, 2.14), b: fSqPav.pt(2.05, PLAT_Y + 0.26, 2.14), y: PLAT_Y + 0.26, h: 1.05, mat: M.terrazzoDk },
      { p: gCorridor, a: fSqPav.pt(2.14, PLAT_Y + 0.26, -2.05), b: fSqPav.pt(2.14, PLAT_Y + 0.26, 2.05), y: PLAT_Y + 0.26, h: 1.05, mat: M.terrazzoDk }
    );
    // Two dark Chinese casement windows swung open outward on NE face (just like 11_076.JPG!)
    fSqPav.box(M.darkWood, 2.48, PLAT_Y + 2.35, 0.65, 0.72, 1.85, 0.06);
    fSqPav.box(M.darkWood, 2.48, PLAT_Y + 2.35, -0.55, 0.72, 1.85, 0.06);
  }
  // Square Pyramidal Upturned Emerald-Green Glazed Roof + Blender Lotus Pearl Finial (11_076.JPG)
  buildPolygonalRoof(gCorridor, 15.8, 18.8, PLAT_Y + 4.08, 3.85, 0.06, 2.45, 4, corrAng + PI / 4, {
    upturn: 0.54, hasPearl: true, pearlScale: 0.78,
  });

  // Long Corridor Gallery extending 13.8 m SW from Square Pavilion along NW boundary
  const galMid = fSqPav.pt(-9.05, 0, 0);
  const fGal = frame(gCorridor, galMid.x, galMid.z, corrAng);
  fGal.box(M.stoneTrim, 0, PLAT_Y + 0.12, 0, 14.00, 0.24, 3.95);
  fGal.box(M.terrazzo, 0, PLAT_Y + 0.78, 0, 13.80, 1.08, 3.70);
  fGal.box(M.darkVoid, 0, PLAT_Y + 2.24, 0, 13.40, 1.82, 3.40);
  for (let u = -6.0; u <= 6.01; u += 1.0) {
    fGal.box(M.winLattice, u, PLAT_Y + 2.24,  1.76, 0.92, 1.84, 0.08);
    fGal.box(M.winLattice, u, PLAT_Y + 2.24, -1.76, 0.92, 1.84, 0.08);
  }
  fGal.box(M.frieze, 0, PLAT_Y + 3.40, 0, 13.95, 0.44, 3.85);
  // Rhythm of round terrazzo columns along SE courtyard-facing side of gallery
  for (let u = -6.4; u <= 6.41; u += 2.13) {
    fGal.cyl(M.terrazzo, u, PLAT_Y + 1.82, 1.86, 0.145, 3.32);
  }
  if (!far) {
    anchors.swastikaRails.push({
      p: gCorridor, a: fGal.pt(-6.6, PLAT_Y + 0.26, 1.88), b: fGal.pt(6.6, PLAT_Y + 0.26, 1.88),
      y: PLAT_Y + 0.26, h: 1.02, mat: M.terrazzoDk,
    });
  }
  buildEmeraldHipGable(fGal, {
    w: 14.60, d: 5.30, y: PLAT_Y + 3.72, rise: 1.75,
    hip: 0.45, inset: 1.25, upturn: 0.34, chiwenScale: 0.55, hasPearl: false, gableOpen: false, hasBeasts: false, hasDougong: false,
  });

  // ===========================================================================
  // 5. WEST 2-STOREY GARAGE (車庫 · 盝頂) & ANNEX BLOCK (副樓 · 4 圓窗)
  // ===========================================================================
  // Garage (車庫, 19_1971.jpg & DM085_1 right edge & plan_85.pdf): 14.2m × 6.2m, 2 storeys
  const garAng = corrAng;
  const fGar = frame(gWestWings, 35.8, -9.6, garAng);
  fGar.box(M.stoneTrim, 0, PLAT_Y + 0.16, 0, 14.40, 0.32, 6.40);
  // Ground floor red brick with open NE car garage portal (visible on right edge of DM085_1.jpg!)
  fGar.box(M.redBrick, -1.8, PLAT_Y + 1.85, 0, 10.60, 3.35, 6.10);
  fGar.box(M.darkVoid, 5.25, PLAT_Y + 1.65, 0, 3.60, 2.95, 5.40);
  for (const sz of [-1, 1]) fGar.box(M.redBrick, 6.85, PLAT_Y + 1.85, sz * 2.65, 0.50, 3.35, 0.80);
  // 1/F residential floor with 3-bay open NW balcony & circular window (19_1971.jpg) + NE hexagonal window (DM085_1)
  fGar.box(M.redBrick, 0, PLAT_Y + 5.15, 0.45, 14.20, 3.25, 5.20);
  fGar.box(M.frieze, 0, PLAT_Y + 6.62, 0, 14.32, 0.36, 6.22);
  // NE end wall hexagonal window above garage opening (DM085_1 far right!)
  const fGarNE = frame(gWestWings, fGar.pt(7.10, 0, 0).x, fGar.pt(7.10, 0, 0).z, garAng + PI / 2);
  addHexWindow(fGarNE, 0, PLAT_Y + 5.05, 0.0, 0.56, 1);
  // NW 3-bay open 1/F balcony + round window (seen clearly in 19_1971.jpg!)
  const fGarNW = frame(gWestWings, fGar.pt(0, 0, -3.05).x, fGar.pt(0, 0, -3.05).z, garAng + PI);
  addColonnade(fGarNW, [-4.8, -2.2, 0.4, 3.0], 0, PLAT_Y + 3.52, PLAT_Y + 6.55, { colR: 0.16, hasBal: true, balH: 0.82, friezeH: 0.34, bracketScale: 0.62 });
  addRoundWindow(fGarNW, 5.15, PLAT_Y + 5.05, 0.0, 0.58, 1);
  for (const wu of [-4.2, -1.6, 1.0, 3.6]) addWindow(fGarNW, wu, PLAT_Y + 1.05, 0.0, 0.92, 1.10, 1);
  // Distinctive Chinese flat-topped green-glazed truncated roof (盝頂, 19_1971.jpg & DM085_6)
  buildTruncatedRoof(fGar, 15.60, 7.60, PLAT_Y + 6.82, PLAT_Y + 8.15, 1.55, 0.32);

  // Annex Block (副樓 · 2-storey red-brick servant/kitchen wing with 4 iconic circular porthole windows on 1/F, DM085_6!)
  const fAnn = frame(gWestWings, 27.6, -12.6, garAng);
  fAnn.box(M.stoneTrim, 0, PLAT_Y + 0.16, 0, 13.80, 0.32, 5.20);
  fAnn.box(M.redBrick, 0, PLAT_Y + 3.35, 0, 13.60, 6.25, 5.00);
  fAnn.box(M.frieze, 0, PLAT_Y + 6.32, 0, 13.70, 0.32, 5.10);
  // 4 Iconic circular white-framed porthole windows along SE 1/F facade (DM085_6 left!)
  for (let i = 0; i < 4; i++) {
    const u = lerp(-4.5, 4.5, i / 3);
    addRoundWindow(fAnn, u, PLAT_Y + 4.88, 2.50, 0.56, 1);
    addWindow(fAnn, u, PLAT_Y + 0.92, 2.50, 1.05, 1.75, 1);
  }
  buildEmeraldHipGable(fAnn, {
    w: 14.80, d: 6.40, y: PLAT_Y + 6.55, rise: 1.95,
    hip: 0.48, inset: 1.45, upturn: 0.32, chiwenScale: 0.52, hasPearl: false, gableOpen: false, hasBeasts: false, hasDougong: false,
  });

  // 2-Storey Red-Brick Kitchen Bridge linking Main Building West Wing to Annex Block (DM085_6 & plan_85)
  const fLink = frame(gWestWings, 18.8, -6.2, -0.34);
  fLink.box(M.stoneTrim, 0, PLAT_Y + 0.16, 0, 10.60, 0.32, 5.00);
  fLink.box(M.redBrick, 0, PLAT_Y + 3.30, 0, 10.40, 6.15, 4.80);
  for (const u of [-2.4, 2.4]) {
    addWindow(fLink, u, PLAT_Y + 4.35, -2.40, 1.05, 1.35, -1);
    addWindow(fLink, u, PLAT_Y + 0.95, -2.40, 1.05, 1.70, -1);
  }
  buildTruncatedRoof(fLink, 11.40, 5.90, PLAT_Y + 6.45, PLAT_Y + 7.55, 1.15, 0.22);

  // ===========================================================================
  // 6. EAST INTERIOR GATEWAY (內門樓) & SUNKEN SWIMMING POOL COMPLEX (下沉泳池)
  // ===========================================================================
  // Red-brick dividing wall & Interior Gateway spanning East driveway at z = -3.4 (13_景賢里.JPG, DM085_6)
  const fIntGate = frame(gEastPool, -22.2, -3.4, 0);
  anchors.interiorGateFrame = fIntGate;
  // Flanking red-brick dividing walls with cream plaster dado, pierced horizontal vents & green tile coping
  // West segment: x = -14.2 to -19.8 (length 5.6 m)
  // East segment: x = -24.6 to -29.8 (length 5.2 m), then bends NE to meet curved pool stair parapet
  for (const [u, len] of [[5.20, 5.60], [-5.00, 5.20]]) {
    fIntGate.box(M.stoneTrim, u, PLAT_Y + 0.38, 0, len, 0.76, 0.44);
    fIntGate.box(M.redBrick, u, PLAT_Y + 1.65, 0, len, 1.82, 0.40);
    fIntGate.box(M.frieze, u, PLAT_Y + 2.66, 0, len + 0.06, 0.28, 0.44);
    // Horizontal cream-framed pierced vent slot (13_景賢里.JPG!)
    fIntGate.box(M.stoneTrim, u, PLAT_Y + 1.72, 0, 1.65, 0.56, 0.48);
    fIntGate.box(M.darkVoid, u, PLAT_Y + 1.72, 0, 1.40, 0.34, 0.50);
    for (let k = -2; k <= 2; k++) fIntGate.box(M.stoneTrim, u + k * 0.26, PLAT_Y + 1.72, 0, 0.07, 0.36, 0.52);
    // Emerald-green glazed tile wall coping
    fIntGate.box(M.greenTile, u, PLAT_Y + 2.94, 0, len + 0.14, 0.24, 0.74);
  }
  // Interior Gateway Portal (OPEN 3.85 m wide × 3.25 m tall rectangular white-framed driveway gate!)
  for (const sx of [-1, 1]) {
    fIntGate.box(M.redBrick, sx * 2.28, PLAT_Y + 2.15, 0, 0.85, 4.30, 0.62);
    fIntGate.box(M.stoneTrim, sx * 1.94, PLAT_Y + 1.68, 0, 0.22, 3.36, 0.68);
  }
  fIntGate.box(M.stoneTrim, 0, PLAT_Y + 3.32, 0, 4.20, 0.24, 0.68);
  fIntGate.box(M.redBrick, 0, PLAT_Y + 3.72, 0, 5.40, 0.65, 0.62);
  fIntGate.box(M.frieze, 0, PLAT_Y + 4.18, 0, 5.55, 0.36, 0.68);
  buildEmeraldHipGable(fIntGate, {
    w: 6.50, d: 2.35, y: PLAT_Y + 4.44, rise: 1.15,
    hip: 0.42, inset: 0.85, upturn: 0.32, chiwenScale: 0.56, hasPearl: false, gableOpen: false, hasBeasts: false, hasDougong: false,
  });
  // Driveway paving connecting Outer Gatehouse threshold (-52.2, -31.6) cleanly past Pool & Interior Gateway to Forecourt (zero diagonal overlap!)
  const gA = -PI / 2 - 0.426;
  const gThrL = [-52.2 - 2.4 * Math.cos(gA), -31.6 + 2.4 * Math.sin(gA)];
  const gThrR = [-52.2 + 2.4 * Math.cos(gA), -31.6 - 2.4 * Math.sin(gA)];
  const eDrive = [
    [-20.2,  3.5], [-24.4,  3.5], [-24.6, -5.0], [-36.0, -23.5], gThrL,
    gThrR, [-41.8, -24.6], [-27.8, -5.5], [-20.2, -5.5]
  ];
  addPolySlab(gEastPool, M.asphalt, M.concrete, eDrive, PLAT_Y, PLAT_Y + 0.05);

  // Sunken Swimming Pool Complex (+143.0 mPD -> POOL_Y = 1.40 m, 4.80 m lower than upper driveway!)
  // Calibrated to plan_85.pdf (NW -33.3,-9.0 to SE -49.9,-19.9 -> center (-41.7, -14.5), poolAng = +0.670 rad = +38.4°)
  // +u points WSW flush against upper terrace & eDrive; +d points NNW into the curved grand staircase landing!
  const poolAng = 0.670;
  const fPool = frame(gEastPool, -41.7, -14.5, poolAng);
  // Lower sunken pool terrace apron SPLIT around the TRUE OPEN 17.2 m × 6.3 m SUNKEN SWIMMING POOL BASIN!
  fPool.box(M.paveGrey,  4.65, POOL_Y * 0.5, -0.50, 3.00, POOL_Y, 26.00); // West deck strip
  fPool.box(M.paveGrey, -4.65, POOL_Y * 0.5, -0.50, 3.00, POOL_Y, 26.00); // East deck strip
  fPool.box(M.paveGrey,  0.00, POOL_Y * 0.5,  10.00, 6.40, POOL_Y, 5.20); // North deck strip
  fPool.box(M.paveGrey,  0.00, POOL_Y * 0.5, -11.65, 6.40, POOL_Y, 3.70); // South deck strip
  fPool.cyl(M.paveGrey,  0.00, POOL_Y * 0.5,  12.50, 6.10, POOL_Y);       // Semicircular north apron
  // Raised white stone pool coping rim (4 separate strips so the blue basin is 100% OPEN!)
  for (const sx of [-1, 1]) fPool.box(M.stoneTrim, sx * 3.36, POOL_Y + 0.06, -1.20, 0.44, 0.14, 18.08);
  for (const sz of [-1, 1]) fPool.box(M.stoneTrim, 0, POOL_Y + 0.06, -1.20 + sz * 8.82, 7.16, 0.14, 0.44);
  // Recessed Blue-Mosaic Swimming Pool Basin Floor & Walls (visible cleanly through shimmering turquoise water!)
  fPool.box(M.poolTile, 0, 0.28, -1.20, 6.32, 0.18, 17.22);
  for (const sx of [-1, 1]) fPool.box(M.poolTile, sx * 3.16, 0.84, -1.20, 0.14, 1.12, 17.22);
  for (const sz of [-1, 1]) fPool.box(M.poolTile, 0, 0.84, -1.20 + sz * 8.61, 6.44, 1.12, 0.14);
  // Shimmering sky-blue reflective pool water surface (Y = 1.24 m — cleanly recessed 0.16 m below coping!)
  fPool.box(M.poolWater, 0, 1.24, -1.20, 6.26, 0.05, 17.16);
  // Chrome pool ladders at north & south corners
  if (!far) {
    for (const lz of [-8.2, 6.2]) {
      fPool.cyl(M.stoneTrim, 2.95, POOL_Y + 0.35, lz - 0.25, 0.032, 1.10);
      fPool.cyl(M.stoneTrim, 2.95, POOL_Y + 0.35, lz + 0.25, 0.032, 1.10);
    }
  }
  // White-plastered changing-room / pump-room arcade tucked FLUSH under upper driveway terrace (u = +5.75 aligns with platPoly!)
  fPool.box(M.poolWall, 5.75, (POOL_Y + PLAT_Y) / 2, 1.00, 1.30, PLAT_Y - POOL_Y, 23.00);
  for (let i = 0; i < 4; i++) {
    const uz = lerp(-6.2, 7.0, i / 3);
    fPool.box(M.darkVoid, 5.06, POOL_Y + 1.45, uz, 0.24, 2.65, 2.35);
    fPool.box(M.stoneTrim, 5.04, POOL_Y + 2.86, uz, 0.32, 0.22, 2.65);
  }
  // Upper driveway parapet edge overlooking the pool along the top of the changing-room arcade
  fPool.box(M.parapetPan, 5.95, PLAT_Y + 0.48, 0.50, 0.22, 0.88, 22.00);
  fPool.box(M.terrazzo,   5.95, PLAT_Y + 0.96, 0.50, 0.30, 0.12, 22.10);
  // Hollow Curved Granite Retaining Wall Arc & Grand Stepped Staircase descending directly from upper terrace (-28.8,-8.3) to Pool Deck!
  const nArcStair = 18;
  for (let i = 0; i <= nArcStair; i++) {
    const t = i / nArcStair;
    const ang = lerp(0.02, PI * 0.92, t);
    const sx = 6.25 * Math.cos(ang), sz = 12.50 + 6.25 * Math.sin(ang);
    // Smooth overlapping thin curved retaining wall panels (hollow inside, grounded to Y=0!)
    const pW = fPool.pt(sx * 1.03, PLAT_Y * 0.5, sz);
    box(gEastPool, M.granite, pW.x, pW.y, pW.z, 1.38, PLAT_Y, 0.52, poolAng - ang + PI / 2);
    // Descending curved stone stair steps clinging inside the curved retaining wall from PLAT_Y down to POOL_Y
    if (i < nArcStair) {
      const stepY = lerp(PLAT_Y - 0.14, POOL_Y + 0.18, t);
      const pS = fPool.pt(sx * 0.84, stepY - 0.14, sz - 0.05);
      box(gEastPool, M.stoneTrim, pS.x, pS.y, pS.z, 1.35, 0.28, 1.30, poolAng - ang + PI / 2);
      box(gEastPool, M.granite, pS.x, (POOL_Y + stepY - 0.28) / 2, pS.z, 1.30, Math.max(0.12, stepY - 0.28 - POOL_Y), 1.18, poolAng - ang + PI / 2);
    }
    // Continuous upper balustrade parapet along curved stair crest with alternating globe lamps & Blender garden urns
    const pTop = fPool.pt(sx * 1.03, PLAT_Y + 0.50, sz);
    box(gEastPool, M.parapetPan, pTop.x, pTop.y, pTop.z, 1.34, 0.90, 0.22, poolAng - ang + PI / 2);
    box(gEastPool, M.terrazzo, pTop.x, PLAT_Y + 0.98, pTop.z, 1.38, 0.12, 0.30, poolAng - ang + PI / 2);
    if (i % 4 === 1 && i < 16) {
      cyl(gEastPool, M.stoneTrim, pTop.x, PLAT_Y + 1.48, pTop.z, 0.048, 0.90);
      ball(gEastPool, M.lampGlobe, pTop.x, PLAT_Y + 2.04, pTop.z, 0.15, 0.15, 0.15);
      anchors.nightLamps.push({ pos: v(pTop.x, PLAT_Y + 2.04, pTop.z), r: 0.20 });
    } else if (!far && i % 4 === 3 && i < 16) {
      anchors.gardenUrns.push({ p: gEastPool, pos: v(pTop.x, PLAT_Y + 1.04, pTop.z), rot: poolAng - ang + PI / 2, scale: 0.82, mat: M.terrazzo });
    }
  }
  // Low stone retaining balustrade along East edge of pool terrace
  fPool.box(M.stoneTrim, -5.95, POOL_Y + 0.48, -1.0, 0.28, 0.96, 25.0);

  // ===========================================================================
  // 7. HEXAGONAL DOUBLE-EAVE GARDEN PAVILION (六角重簷攢尖亭 · DM085_5.jpg)
  // ===========================================================================
  // Positioned at (-20.2, -24.6) in the South Rear Garden (plan_85.pdf labeled "P")
  const hexX = -20.2, hexZ = -24.6;
  const hexR = 2.95, hexPlinthH = 0.44, hexColH = 3.45;
  // Hexagonal stone plinth + 2 opposite stone entrance steps (DM085_5.jpg)
  hex(gPavilion, M.stoneTrim, hexX, PLAT_Y + hexPlinthH / 2, hexZ, hexR + 0.35, hexPlinthH, PI / 6);
  for (const ang of [PI / 6, PI / 6 + PI]) {
    const sx = hexX + (hexR + 0.48) * Math.cos(ang), sz = hexZ + (hexR + 0.48) * Math.sin(ang);
    box(gPavilion, M.stoneTrim, sx, PLAT_Y + 0.12, sz, 1.55, 0.24, 0.65, -ang + PI / 2);
    const sx2 = hexX + (hexR + 0.26) * Math.cos(ang), sz2 = hexZ + (hexR + 0.26) * Math.sin(ang);
    box(gPavilion, M.stoneTrim, sx2, PLAT_Y + 0.30, sz2, 1.55, 0.20, 0.42, -ang + PI / 2);
  }
  // 6 cylindrical beige terrazzo columns + sage-green/pink lintel friezes + carved swastika railings on 4 closed sides
  const hexCols = [];
  for (let k = 0; k < 6; k++) {
    const a = k * PI / 3;
    const cx = hexX + (hexR - 0.18) * Math.cos(a), cz = hexZ + (hexR - 0.18) * Math.sin(a);
    hexCols.push(v(cx, PLAT_Y + hexPlinthH, cz));
    cyl(gPavilion, M.terrazzo, cx, PLAT_Y + hexPlinthH + hexColH / 2, cz, 0.165, hexColH);
    cyl(gPavilion, M.stoneTrim, cx, PLAT_Y + hexPlinthH + 0.12, cz, 0.21, 0.24);
  }
  for (let k = 0; k < 6; k++) {
    const pa = hexCols[k], pb = hexCols[(k + 1) % 6];
    const mid = pa.clone().lerp(pb, 0.5);
    const span = pa.distanceTo(pb);
    const ang = Math.atan2(pa.x - pb.x, pb.z - pa.z) + PI / 2;
    // Upper sage-green & pink painted frieze beam
    box(gPavilion, M.frieze, mid.x, PLAT_Y + hexPlinthH + hexColH - 0.22, mid.z, span, 0.44, 0.26, ang);
    if (!far) {
      anchors.scrollBrackets.push(
        { p: gPavilion, pos: pa.clone().lerp(pb, 0.08).add(v(0, hexColH - 0.44, 0)), rot: ang, scale: 0.68, mat: M.stoneTrim },
        { p: gPavilion, pos: pb.clone().lerp(pa, 0.08).add(v(0, hexColH - 0.44, 0)), rot: ang + PI, scale: 0.68, mat: M.stoneTrim }
      );
    }
    // 2 opposite sides (k=0, k=3) have open central entrance gap flanked by short swastika railings; other 4 closed!
    if (k === 0 || k === 3) {
      for (const endP of [pa, pb]) {
        const q = endP.clone().lerp(mid, 0.52);
        box(gPavilion, M.terrazzo, q.x, PLAT_Y + hexPlinthH + 0.46, q.z, span * 0.24, 0.92, 0.18, ang);
        box(gPavilion, M.stoneTrim, q.x, PLAT_Y + hexPlinthH + 0.94, q.z, span * 0.26, 0.09, 0.24, ang);
      }
    } else if (far) {
      box(gPavilion, M.terrazzo, mid.x, PLAT_Y + hexPlinthH + 0.46, mid.z, span - 0.25, 0.92, 0.18, ang);
    } else {
      anchors.swastikaRails.push({
        p: gPavilion, a: pa.clone().lerp(pb, 0.07), b: pb.clone().lerp(pa, 0.07),
        y: PLAT_Y + hexPlinthH, h: 0.92, mat: M.terrazzo,
      });
    }
  }
  // Double-tier bracket collar + Lower Hexagonal Upturned Roof + Upper Drum + Upper Hexagonal Roof + Pearl Finial! (DM085_5)
  const hexEv1 = PLAT_Y + hexPlinthH + hexColH + 0.22; // 10.31 m
  hex(gPavilion, M.eaveTimber, hexX, hexEv1 - 0.16, hexZ, hexR + 0.35, 0.32, PI / 6);
  buildPolygonalRoof(gPavilion, hexX, hexZ, hexEv1, 4.35, 2.05, 1.42, 6, 0, {
    upturn: 0.56, hasPearl: false, isDoubleLower: true,
  });
  // Recessed upper hexagonal drum with painted frieze & bracket cornice
  hex(gPavilion, M.frieze, hexX, hexEv1 + 1.68, hexZ, 2.15, 0.85, PI / 6);
  hex(gPavilion, M.eaveTimber, hexX, hexEv1 + 2.18, hexZ, 2.35, 0.28, PI / 6);
  buildPolygonalRoof(gPavilion, hexX, hexZ, hexEv1 + 2.30, 3.05, 0.05, 1.72, 6, 0, {
    upturn: 0.50, hasPearl: true, pearlScale: 0.88,
  });

  // ===========================================================================
  // 8. EXTERIOR ENTRANCE GATEHOUSE (外門樓「景賢里」· 07_032, DM085_2, DM085_3)
  // ===========================================================================
  // Located at SE corner on Stubbs Road (-52.5, -31.8), facing ~32.4° south of east (紫氣東來!)
  // Local -X is 98° E, -Z is 188° S -> 122.4° ESE faces direction (-cos 24.4°, -sin 24.4°),
  // so frame angle = -PI/2 - 0.426 rad -> +Z of fGate faces 122.4° ESE toward Stubbs Rd approach!
  const gateAng = -PI / 2 - 0.426;
  const fGate = frame(gGatehouse, -52.2, -31.6, gateAng);
  anchors.gatehouseFrame = fGate;

  // Approach asphalt ramp seated cleanly atop extended granite platPoly (starts flush at d=0.02 -> zero overlap seam with eDrive!)
  fGate.box(M.asphalt, 0, PLAT_Y + 0.025, 4.35, 8.80, 0.05, 8.66);
  // Grey washed-granite (上海批盪/水刷石) twin pilasters & molded architrave (DM085_2.jpg!)
  for (const sx of [-1, 1]) {
    fGate.box(M.shanghaiDk, sx * 2.48, PLAT_Y + 0.38, 0, 1.06, 0.76, 0.94); // base plinth
    fGate.box(M.shanghaiPl, sx * 2.48, PLAT_Y + 2.95, 0, 0.92, 4.45, 0.82); // main pilaster shaft
    fGate.box(M.shanghaiDk, sx * 2.48, PLAT_Y + 4.95, 0, 1.04, 0.24, 0.94); // upper capital molding
    fGate.box(M.shanghaiDk, sx * 2.48, PLAT_Y + 3.85, 0, 1.02, 0.18, 0.90); // architrave necking
    // Wall lantern anchors on front face of both gate piers (07_032.JPG!)
    anchors.wallLanterns.push({ p: gGatehouse, pos: fGate.pt(sx * 2.48, PLAT_Y + 2.85, 0.50), rot: gateAng });
    anchors.nightLamps.push({ pos: fGate.pt(sx * 2.48, PLAT_Y + 2.85, 0.56), r: 0.16 });
  }
  // Upper grey washed-granite architrave frieze panel (clear opening underneath: w = 4.04 m, h = 3.85 m!)
  fGate.box(M.shanghaiPl, 0, PLAT_Y + 4.65, 0, 5.88, 1.56, 0.74);
  fGate.box(M.shanghaiDk, 0, PLAT_Y + 3.92, 0, 5.96, 0.14, 0.82);
  fGate.box(M.shanghaiDk, 0, PLAT_Y + 5.38, 0, 6.04, 0.18, 0.86);
  // Warm beige cantilevered eaves rafter cornice + Upturned Emerald-Green Glazed Ceramic Roof + Dragons + Pearl-Lotus Finial! (DM085_2)
  fGate.box(M.eaveTimber, 0, PLAT_Y + 5.56, 0, 6.20, 0.22, 1.45);
  buildEmeraldHipGable(fGate, {
    w: 6.95, d: 2.65, y: PLAT_Y + 5.68, rise: 1.05,
    hip: 0.42, inset: 0.92, upturn: 0.44, chiwenScale: 0.72, hasPearl: true, pearlScale: 0.92,
    gableOpen: false, hasBeasts: false, hasDougong: false,
  });

  // Flanking Perimeter Approach Wall (Right side extending SE along driveway: grey plaster + red brick frieze + sloped green glazed tile coping + "45" plaque! DM085_3)
  const fWallR = frame(gGatehouse, fGate.pt(3.15, 0, 4.40).x, fGate.pt(3.15, 0, 4.40).z, gateAng - PI / 2);
  fWallR.box(M.shanghaiPl, 0, PLAT_Y + 1.15, 0, 8.80, 2.30, 0.42);
  fWallR.box(M.redBrick,   0, PLAT_Y + 2.52, 0, 8.80, 0.46, 0.44);
  fWallR.box(M.eaveTimber, 0, PLAT_Y + 2.82, 0, 8.88, 0.14, 0.68);
  // Sloped pitched green glazed ceramic coping tiles along wall crest (DM085_3!)
  quad(gGatehouse, M.greenRoof, fWallR.pt(-4.45, PLAT_Y + 2.88, 0.48), fWallR.pt(4.45, PLAT_Y + 2.88, 0.48), fWallR.pt(4.45, PLAT_Y + 3.24, 0), fWallR.pt(-4.45, PLAT_Y + 3.24, 0), 5.0, 0.7);
  quad(gGatehouse, M.greenRoof, fWallR.pt(4.45, PLAT_Y + 2.88, -0.48), fWallR.pt(-4.45, PLAT_Y + 2.88, -0.48), fWallR.pt(-4.45, PLAT_Y + 3.24, 0), fWallR.pt(4.45, PLAT_Y + 3.24, 0), 5.0, 0.7);
  beam(gGatehouse, M.greenRidge, fWallR.pt(-4.45, PLAT_Y + 3.28, 0), fWallR.pt(4.45, PLAT_Y + 3.28, 0), 0.16, 0.16);
  // Recessed dark green ceramic lattice vents in approach wall (DM085_3)
  for (const vu of [-2.4, 0.4, 2.8]) {
    fWallR.box(M.greenAccent, vu, PLAT_Y + 1.38, 0, 0.78, 0.50, 0.46);
  }
  // Left flanking stub return wall joining Stubbs Rd stone parapet
  fGate.box(M.shanghaiPl, -3.75, PLAT_Y + 1.15, 0, 1.75, 2.30, 0.42);
  fGate.box(M.redBrick,   -3.75, PLAT_Y + 2.52, 0, 1.75, 0.46, 0.44);
  fGate.box(M.greenTile,  -3.75, PLAT_Y + 2.95, 0, 1.95, 0.26, 0.80);

  // ===========================================================================
  // 9. STUBBS ROAD DRESSED GRANITE PARAPET WALL & REAR GARDEN PATHS (後院)
  // ===========================================================================
  // Runs along South boundary from SE gatehouse (-48, -34) to SW curve (+28, -24) (03_King_Yin_Lei.JPG, DM085_6)
  const stubbsPts = [
    [-47.5, -34.0], [-30.0, -34.2], [-10.0, -34.2], [8.5, -34.0], [19.5, -29.2], [29.0, -23.5], [40.0, -17.5]
  ];
  for (let i = 0; i < stubbsPts.length - 1; i++) {
    const a = v(stubbsPts[i][0], PLAT_Y, stubbsPts[i][1]);
    const b = v(stubbsPts[i + 1][0], PLAT_Y, stubbsPts[i + 1][1]);
    const L = a.distanceTo(b), mid = a.clone().lerp(b, 0.5);
    const ang = Math.atan2(b.x - a.x, b.z - a.z) + PI / 2;
    // Roadside embankment & Stubbs Road dressed granite block parapet wall (03_King_Yin_Lei.JPG)
    const rise = i >= 3 ? (i - 2) * 0.55 : 0;
    box(gTerrain, M.granite, mid.x, PLAT_Y + 0.65 + rise * 0.5, mid.z, L + 0.2, 1.35 + rise, 0.55, ang);
    box(gTerrain, M.stoneTrim, mid.x, PLAT_Y + 1.38 + rise, mid.z, L + 0.25, 0.16, 0.68, ang);
    // Stubbs Road carriageway apron grounded solidly from Y = 0.0 with full-height granite hillside embankment!
    const outDir = v(Math.sin(ang), 0, Math.cos(ang)); // outward South
    const rPos = mid.clone().addScaledVector(outDir, -3.4);
    const roadTop = PLAT_Y + rise * 0.5;
    box(gTerrain, M.granite, rPos.x, roadTop * 0.5, rPos.z, L + 1.2, roadTop, 6.20, ang);
    box(gTerrain, M.asphalt, rPos.x, roadTop + 0.08, rPos.z, L + 1.2, 0.16, 6.20, ang);
  }
  // Diagonal Rear Garden stone walkway from Courtyard Doorway (5.2, -11.6) to Rear Garden & Pavilion (DM085_6)
  beam(gTerrain, M.paveGrey, v(5.2, PLAT_Y + 0.04, -11.6), v(1.5, PLAT_Y + 0.04, -32.8), 1.85, 0.08);
  beam(gTerrain, M.paveGrey, v(3.6, PLAT_Y + 0.04, -21.2), v(-16.8, PLAT_Y + 0.04, -24.4), 1.55, 0.08);

  // ===========================================================================
  // 10. ICONIC NORFOLK ISLAND PINE & MID-LEVELS HILLSIDE PLANTING (景賢里南洋杉)
  // ===========================================================================
  function addTree(x, y, z, r, h, shade = 0) {
    cyl(gPlanting, M.bark, x, y + h * 0.28, z, r * 0.13, h * 0.56);
    const clusters = far ? 3 : 6;
    for (let k = 0; k < clusters; k++) {
      const a = k * 2.399 + x * 0.3;
      const rad = k === 0 ? 0 : r * (0.34 + (k % 2) * 0.20);
      const cr = r * (k === 0 ? 0.68 : 0.48 + (k % 3) * 0.08);
      const cy = y + h * (k === 0 ? 0.72 : 0.54 + (k % 3) * 0.11);
      inst(gPlanting, leafGeo, M.foliage[(shade + k) % M.foliage.length], x + Math.cos(a) * rad, cy, z + Math.sin(a) * rad, cr * 1.08, cr * 0.82, cr * 1.02, a);
    }
  }

  // Iconic towering single Norfolk Island Pine (南洋杉) in South Rear Garden (03_, 06_, DM085_4, DM085_6!)
  // Positioned east of the screen wall center (x = -7.2, z = -18.6) with feathered branch whorls so South Courtyard stays crisp!
  {
    const px = -7.2, pz = -18.6, ph = 18.2;
    cyl(gPlanting, M.bark, px, PLAT_Y + ph * 0.48, pz, 0.24, ph * 0.96);
    const tiers = far ? 8 : 14;
    for (let t = 0; t < tiers; t++) {
      const f = t / (tiers - 1);
      const ty = PLAT_Y + 3.4 + f * (ph - 3.9);
      const tr = lerp(1.95, 0.42, Math.pow(f, 0.82));
      inst(gPlanting, leafGeo, M.pineNeedle, px, ty, pz, tr * 0.78, 0.48, tr * 0.78, t * 0.9);
      if (!far && t < tiers - 1) {
        for (let b = 0; b < 5; b++) {
          const ba = b * (TAU / 5) + t * 0.65;
          inst(gPlanting, leafGeo, M.pineNeedle, px + Math.cos(ba) * tr * 0.62, ty - 0.12, pz + Math.sin(ba) * tr * 0.62, tr * 0.50, 0.28, tr * 0.34, ba);
        }
      }
    }
  }

  // Curated Mid-Levels trees matching DM085_6 & plan_85 (framing perimeter slopes while keeping all facades, pavilion & pool clear!)
  const trees = [
    // South Rear Garden perimeter framing
    [ 14.5, PLAT_Y, -16.8, 3.4, 8.5, 1],
    [ 18.5, PLAT_Y, -24.2, 3.6, 8.8, 2],
    [ 26.2, PLAT_Y, -21.2, 3.3, 8.0, 0],
    [-11.2, PLAT_Y, -30.4, 3.0, 7.2, 3],
    [-33.5, PLAT_Y, -30.5, 3.2, 7.8, 1],
    [-12.8, PLAT_Y, -15.2, 2.4, 5.8, 2],
    // Northern & Eastern hillside slope trees anchored at Y = 0.2 below retaining wall
    [ 21.5, 0.3,  26.0, 4.6, 9.5, 0],
    [ 14.0, 0.3,  34.5, 4.4, 8.6, 2],
    [-15.5, 0.3,  33.0, 4.5, 8.8, 1],
    [-26.0, 0.3,  22.5, 4.8, 9.8, 3],
    [-34.5, 0.3,  12.5, 4.4, 8.8, 4],
    [-56.2, 0.3, -15.5, 4.2, 8.8, 2],
    [-42.2, PLAT_Y, -31.2, 2.5, 6.0, 1],
    // Western slope behind Corridor Gallery & Garage
    [ 28.0, 0.3,  16.0, 4.4, 9.8, 1],
    [ 38.5, 0.3,   5.5, 4.5, 10.2, 3],
    [ 46.5, 0.3,  -6.5, 4.2, 9.4, 2],
  ];
  for (const [tx, ty, tz, tr, th, sh] of trees) addTree(tx, ty, tz, tr, th, sh);

  // ===========================================================================
  // 11. CLOSE-UP HERITAGE DETAILS & ALL 5 BLENDER 5.2.6 LTS ASSETS (close/details.js)
  // ===========================================================================
  if (!far && typeof window.kingYinLeiDetails === "function") {
    window.kingYinLeiDetails({
      T, root, M, anchors, inst, box, cyl, ball, beam, makeTex,
      groups: { gMain, gForecourt, gCorridor, gWestWings, gEastPool, gPavilion, gGatehouse, gNight },
      PLAT_Y, GF_Y, Y_F1, Y_EAVE, Y_PAV_EV,
    });
  }

  // Night lighting accents (visible only when switching to "night" view)
  for (const nl of anchors.nightLamps) {
    ball(gNight, M.lampWarm, nl.pos.x, nl.pos.y, nl.pos.z, nl.r, nl.r, nl.r);
  }
  // Warm facade & pavilion ceiling lantern accents for night view (all cleanly visible outside masonry!)
  for (const ux of [-5.4, -3.0, 0, 3.0, 5.4]) {
    ball(gNight, M.lampWarm, ux, GF_Y + 3.85, 11.15, 0.22, 0.16, 0.22);
    ball(gNight, M.lampWarm, ux, Y_F1 + 3.25, 11.15, 0.20, 0.15, 0.20);
  }
  ball(gNight, M.lampWarm, hexX, PLAT_Y + 3.35, hexZ, 0.30, 0.26, 0.30);
  ball(gNight, M.lampWarm, 15.8, PLAT_Y + 3.10, 18.8, 0.34, 0.26, 0.34);

  // Bake all batched instances & faceted custom geometries
  for (const b of instances.values()) {
    const im = new T.InstancedMesh(b.g, b.m, b.mats.length);
    for (let i = 0; i < b.mats.length; i++) im.setMatrixAt(i, b.mats[i]);
    im.instanceMatrix.needsUpdate = true;
    b.p.add(im);
  }
  for (const b of facets.values()) {
    const g = new T.BufferGeometry();
    g.setAttribute("position", new T.Float32BufferAttribute(b.pos, 3));
    g.setAttribute("uv", new T.Float32BufferAttribute(b.uv, 2));
    g.setIndex(b.idx);
    g.computeVertexNormals();
    b.p.add(new T.Mesh(g, b.m));
  }

  // Viewer camera presets (lightScale on night is strictly a 3-element [r, g, b] array!)
  root.userData.detailViews = {
    overview: {
      target: [-4, 11.5, -2],
      theta: 0.56, phi: 1.06, distance: 84, fieldOfView: 40,
      mobile: { distance: 102, fieldOfView: 44 },
      note: "1937 年中國文藝復興法定古蹟：北面半圓前院與十餘米擋土牆、三層綠瓦紅磚主樓、南面三合院、六角涼亭、下沉泳池與外門樓",
    },
    front: {
      target: [0, 13.8, 7.5],
      theta: 0.04, phi: 1.44, distance: 34, fieldOfView: 44,
      mobile: { distance: 42, fieldOfView: 46 },
      note: "北面主立面（23.56 米）：五開間雙層水磨石柱廊、蘇式彩畫額枋、腰簷飛角與三樓閣樓歇山頂",
    },
    courtyard: {
      target: [0, 12.2, -5.0],
      theta: 3.12, phi: 1.36, distance: 32, fieldOfView: 44,
      mobile: { distance: 39, fieldOfView: 46 },
      note: "南面三合院內庭：大型圓形雕花回紋照壁漏窗、張開式東西翼六角窗、二樓八角陽台與庭前南洋杉",
    },
    gatehouse: {
      target: [-51.8, 9.6, -31.2],
      theta: -2.02, phi: 1.45, distance: 13.5, fieldOfView: 42,
      mobile: { distance: 16.5, fieldOfView: 45 },
      note: "司徒拔道 45 號水刷石外門樓：「景賢里」金字石額、綠鐵花大門、琉璃龍吻與寶珠蓮花頂",
    },
    garden: {
      target: [-35.5, 6.8, -14.5],
      theta: -1.62, phi: 1.04, distance: 46, fieldOfView: 44,
      mobile: { distance: 56, fieldOfView: 46 },
      note: "東側外院：重簷六角攢尖涼亭、弧形花缽球燈石梯、下沉藍色馬賽克泳池與紅磚內門樓",
    },
    corridor: {
      target: [21.5, 10.4, 5.0],
      theta: 0.42, phi: 1.24, distance: 38, fieldOfView: 44,
      mobile: { distance: 46, fieldOfView: 46 },
      note: "西北側廊屋與方亭（卍字水磨石矮牆、彩繪額枋）、雙層盝頂紅磚車庫及四圓窗副樓",
    },
    roofs: {
      target: [0, 17.5, 4.0],
      theta: 0.42, phi: 1.24, distance: 26, fieldOfView: 40,
      mobile: { distance: 32, fieldOfView: 42 },
      note: "翡翠綠琉璃筒瓦重簷歇山頂、三層閣樓多層斗拱、正脊龍吻鴟吻與中央寶珠頂",
    },
    night: {
      target: [-2, 12.2, 5.0],
      theta: 0.36, phi: 1.34, distance: 48, fieldOfView: 42,
      mobile: { distance: 58, fieldOfView: 45 },
      exposure: 0.86,
      lightScale: [0.32, 0.36, 0.56],
      note: "半山夜色：前院球形路燈、外門樓壁燈與主樓遊廊暖光映照翡翠綠瓦",
    },
  };

  root.userData.setPreviewView = (id) => {
    const isNight = id === "night";
    gNight.visible = isNight;
    M.lampGlobe.emissiveIntensity = isNight ? 1.55 : 0.18;
    M.winLattice.emissiveIntensity = isNight ? 0.92 : 0.0;
    M.winGlass.opacity = isNight ? 0.14 : 0.42;
    if (hk.strength) hk.strength.value = isNight ? 0.16 : 1.0;
  };

  hk.finish();
  return root;
};
