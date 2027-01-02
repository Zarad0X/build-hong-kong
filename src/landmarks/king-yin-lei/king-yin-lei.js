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

  const gTerrain   = grp("kyl_terrain");
  const gMain      = grp("kyl_main_mansion");
  const gForecourt = grp("kyl_forecourt");
  const gCorridor  = grp("kyl_corridor_pavilion");
  const gWestWings = grp("kyl_garage_annex");
  const gEastPool  = grp("kyl_pool_interior_gate");
  const gPavilion  = grp("kyl_hex_pavilion");
  const gGatehouse = grp("kyl_exterior_gatehouse");
  const gHeritagePine = grp("kyl_heritage_pine");
  const gPlanting  = grp("kyl_planting");
  const gNight     = grp("kyl_night");
  gNight.visible = false;

  const POOL_Y   = 1.40;
  const PLAT_Y   = 6.20;
  const GF_Y     = PLAT_Y + 0.50;
  const Y_GF_BAL = GF_Y + 0.88;
  const Y_GF_TOP = GF_Y + 4.59;
  const Y_F1     = GF_Y + 4.80;
  const Y_F1_BAL = GF_Y + 5.61;
  const Y_EAV_B  = GF_Y + 8.33;
  const Y_EAVE   = GF_Y + 9.01;
  const Y_RIDGE  = GF_Y + 12.20;
  const Y_PAV_EV = GF_Y + 13.51;
  const Y_PAV_RG = GF_Y + 15.80;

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

  const redBrickTex = makeTex(256, 256, (c, w, h) => {
    c.fillStyle = "#b5aca0"; c.fillRect(0, 0, w, h);
    const ch = h / 16, cw = w / 8, tn = [[152, 88, 72], [142, 80, 66], [162, 96, 78], [134, 75, 62], [148, 84, 69], [138, 78, 65], [158, 92, 74]];
    for (let j = 0; j < 16; j++) for (let i = -1; i <= 8; i++) {
      const b = tn[Math.floor(rand() * 7)], d = Math.round((rand() - 0.5) * 16), x = (i + (j % 2) * 0.5) * cw + 1.1;
      c.fillStyle = `rgb(${clamp(b[0] + d, 0, 255)},${clamp(b[1] + d, 0, 255)},${clamp(b[2] + d, 0, 255)})`;
      c.fillRect(x, j * ch + 1.1, cw - 2.2, ch - 2.1);
      c.fillStyle = "rgba(235,218,205,0.08)"; c.fillRect(x, j * ch + 1.1, cw - 2.2, 1.4);
    }
    for (let k = 0; k < 2200; k++) { c.fillStyle = k % 2 ? "rgba(42,24,18,0.12)" : "rgba(220,206,192,0.09)"; c.fillRect(rand() * w, rand() * h, 1.4, 1.4); }
  });
  redBrickTex.repeat.set(3, 3);
  const greenTileTex = makeTex(256, 256, (c, w, h) => {
    c.fillStyle = "#112e21"; c.fillRect(0, 0, w, h);
    const pal = ["#1f4e37", "#19432f", "#275b41", "#153a28", "#30664b", "#22533b"];
    for (let x = 0; x < w; x += 16) {
      c.fillStyle = pal[Math.floor(rand() * 6)]; c.fillRect(x + 1.2, 0, 13.4, h);
      c.fillStyle = "rgba(195,226,210,0.30)"; c.fillRect(x + 4.2, 0, 2.6, h);
      c.fillStyle = "rgba(12,38,24,0.44)"; c.fillRect(x + 13, 0, 2.4, h);
      for (let y = 0; y < h; y += 22) { c.fillStyle = "rgba(10,34,22,0.34)"; c.fillRect(x + 1, y + ((x >> 4) % 2) * 3, 14, 1.8); }
    }
    for (let k = 0; k < 700; k++) { c.fillStyle = k % 2 ? "rgba(182,212,196,0.11)" : "rgba(14,42,28,0.15)"; c.fillRect(rand() * w, rand() * h, 2.4, 5); }
  });
  const friezeTex = makeTex(512, 128, (c, w, h) => {
    c.fillStyle = "#9fa3a1"; c.fillRect(0, 0, w, h);
    c.fillStyle = "#877f71"; c.fillRect(0, 0, w, 10); c.fillRect(0, h - 10, w, 10);
    for (let sx = 0; sx < w; sx += 128) {
      c.fillStyle = "#827870"; c.fillRect(sx + 2, 16, 20, h - 32);
      c.fillStyle = "#56686c"; c.beginPath(); c.arc(sx + 12, h / 2, 7, 0, TAU); c.fill();
      c.fillStyle = "#627174"; c.fillRect(sx + 26, 16, 98, h - 32);
      c.strokeStyle = "#adb2b0"; c.lineWidth = 2; c.strokeRect(sx + 29, 20, 92, h - 40);
      c.beginPath();
      c.moveTo(sx + 34, 30); c.lineTo(sx + 44, h / 2); c.lineTo(sx + 34, h - 30);
      c.moveTo(sx + 116, 30); c.lineTo(sx + 106, h / 2); c.lineTo(sx + 116, h - 30); c.stroke();
    }
  });
  const graniteTex = makeTex(256, 256, (c, w, h) => {
    c.fillStyle = "#4c4a44"; c.fillRect(0, 0, w, h);
    const ch = h / 8, cw = w / 6;
    for (let j = 0; j < 8; j++) for (let i = -1; i <= 6; i++) {
      const x = (i + (j % 2) * 0.5) * cw, d = Math.round((rand() - 0.5) * 24);
      c.fillStyle = `rgb(${136 + d},${132 + d},${122 + d})`; c.fillRect(x + 1.8, j * ch + 1.8, cw - 3.6, ch - 3.6);
      c.fillStyle = "rgba(230,224,210,0.12)"; c.fillRect(x + 1.8, j * ch + 1.8, cw - 3.6, 2);
    }
  });
  graniteTex.repeat.set(4, 2);
  const lawnTex = makeTex(256, 256, (c, w, h) => {
    c.fillStyle = "#485834"; c.fillRect(0, 0, w, h);
    for (let k = 0; k < 3600; k++) {
      c.fillStyle = k % 3 === 0 ? "rgba(96,110,64,0.26)" : k % 3 === 1 ? "rgba(40,52,28,0.28)" : "rgba(104,94,64,0.22)";
      const s = 1 + rand() * 4.2; c.fillRect(rand() * w, rand() * h, s, s);
    }
  });
  lawnTex.repeat.set(10, 10);

  const hillMapTex = makeTex(256, 256, (c, w, h) => {
    c.fillStyle = "#233122"; c.fillRect(0, 0, w, h);
    for (let k = 0; k < 2400; k++) {
      c.fillStyle = k % 3 === 0 ? "rgba(54,70,44,0.28)" : k % 3 === 1 ? "rgba(20,34,34,0.32)" : "rgba(66,62,44,0.22)";
      const s = 2 + rand() * 6.5; c.fillRect(rand() * w, rand() * h, s, s);
    }
  });
  const hillFadeTex = makeTex(256, 256, (c, w, h) => {
    for (let y = 0; y < h; y++) {
      const vn = 1 - y / (h - 1);
      for (let x = 0; x < w; x += 2) {
        const un = x / w, wb = 0.08 * Math.sin(un * TAU * 3) + 0.05 * Math.sin(un * TAU * 7 + 1.4) + (rand() - 0.5) * 0.04;
        const t = clamp((vn + wb - 0.22) / 0.72, 0, 1), a = Math.round((1 - t * t * (3 - 2 * t)) * 255);
        c.fillStyle = `rgb(${a},${a},${a})`; c.fillRect(x, y, 2, 1);
      }
    }
  }, false);
  hillFadeTex.wrapS = T.RepeatWrapping; hillFadeTex.wrapT = T.ClampToEdgeWrapping;
  const roadEndFadeTex = makeTex(128, 32, (c, w, h) => {
    const g = c.createLinearGradient(0, 0, w, 0);
    g.addColorStop(0, "#fff"); g.addColorStop(0.28, "#e8e8e8"); g.addColorStop(0.75, "#404040"); g.addColorStop(1, "#000");
    c.fillStyle = g; c.fillRect(0, 0, w, h);
  }, false);
  roadEndFadeTex.wrapS = roadEndFadeTex.wrapT = T.ClampToEdgeWrapping;

  const poolTileTex = makeTex(256, 256, (c, w, h) => {
    c.fillStyle = "#cad8dc"; c.fillRect(0, 0, w, h);
    for (let y = 0; y < h; y += 16) for (let x = 0; x < w; x += 16) {
      const d = Math.round((rand() - 0.5) * 20); c.fillStyle = `rgb(${78 + d},${148 + d},${182 + d})`; c.fillRect(x + 1, y + 1, 14, 14);
    }
  });
  poolTileTex.repeat.set(6, 3);

  const latticeWinTex = makeTex(256, 384, (c, w, h) => {
    c.fillStyle = "#241610"; c.fillRect(0, 0, w, h);
    const g = c.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, "#447894"); g.addColorStop(0.5, "#366682"); g.addColorStop(1, "#2a546d");
    c.fillStyle = g; c.fillRect(14, 14, w - 28, h - 28);
    c.strokeStyle = "#22140e"; c.lineWidth = 12; c.strokeRect(6, 6, w - 12, h - 12);
    c.lineWidth = 8; c.beginPath(); c.moveTo(w / 2, 10); c.lineTo(w / 2, h - 10); c.moveTo(10, h * 0.28); c.lineTo(w - 10, h * 0.28); c.stroke();
    c.strokeStyle = "#3a251b"; c.lineWidth = 4.5;
    for (const sx of [16, w / 2 + 6]) {
      const pw = w / 2 - 22;
      c.strokeRect(sx + 6, 20, pw - 12, h * 0.28 - 28); c.strokeRect(sx + 16, 30, pw - 32, h * 0.28 - 48);
      for (let yy = h * 0.32; yy < h - 28; yy += 44) { c.strokeRect(sx + 6, yy, pw - 12, 34); c.strokeRect(sx + 16, yy + 8, pw - 32, 18); }
    }
  }, false);
  const winGlowTex = makeTex(256, 384, (c, w, h) => {
    c.fillStyle = "#000"; c.fillRect(0, 0, w, h);
    const g = c.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, "#ffe09a"); g.addColorStop(0.55, "#ffb84d"); g.addColorStop(1, "#d97c24");
    c.fillStyle = g; c.fillRect(16, 16, w - 32, h - 32);
    c.strokeStyle = "#000"; c.lineWidth = 14; c.strokeRect(7, 7, w - 14, h - 14);
    c.lineWidth = 9; c.beginPath(); c.moveTo(w / 2, 10); c.lineTo(w / 2, h - 10); c.moveTo(10, h * 0.28); c.lineTo(w - 10, h * 0.28); c.stroke();
    c.lineWidth = 5;
    for (const sx of [16, w / 2 + 6]) {
      const pw = w / 2 - 22; c.strokeRect(sx + 6, 20, pw - 12, h * 0.28 - 28);
      for (let yy = h * 0.32; yy < h - 28; yy += 44) c.strokeRect(sx + 6, yy, pw - 12, 34);
    }
  }, false);

  const parapetPanelTex = makeTex(256, 128, (c, w, h) => {
    c.fillStyle = "#bda886"; c.fillRect(0, 0, w, h);
    c.strokeStyle = "#8d7b5e"; c.lineWidth = 8; c.strokeRect(8, 10, w - 16, h - 20);
    c.fillStyle = "#463d33"; c.fillRect(24, 28, 72, 72); c.fillRect(160, 28, 72, 72);
    c.strokeStyle = "#bda886"; c.lineWidth = 6; c.beginPath();
    c.moveTo(24, 64); c.lineTo(96, 64); c.moveTo(60, 28); c.lineTo(60, 100);
    c.moveTo(160, 64); c.lineTo(232, 64); c.moveTo(196, 28); c.lineTo(196, 100); c.stroke();
    c.fillStyle = "#b09c7b"; c.beginPath(); c.arc(w * 0.5, h * 0.5, 24, 0, TAU); c.fill();
    c.strokeStyle = "#847256"; c.lineWidth = 4; c.stroke();
  }, false);

  const M = {
    redBrick:      mat("#cc856d", 0.89, { map: redBrickTex, bumpMap: redBrickTex, bumpScale: 0.020 }),
    redBrickDim:   mat("#985644", 0.90),
    greenRoof:     mat("#285942", 0.24, { map: greenTileTex, bumpMap: greenTileTex, bumpScale: 0.024, metalness: 0.06, side: T.DoubleSide }),
    greenRidge:    mat("#1b4632", 0.24, { metalness: 0.08 }),
    greenTile:     mat("#22503a", 0.24, { metalness: 0.06 }),
    greenAccent:   mat("#1e4a36", 0.26, { metalness: 0.06 }),
    finialGate:    mat("#1a4733", 0.24, { metalness: 0.08 }),
    eaveLime:      mat("#bdb4a2", 0.84),
    greenGate:     mat("#245846", 0.38, { metalness: 0.54 }),
    terrazzo:      mat("#b49e7b", 0.80),
    terrazzoDk:    mat("#927d5c", 0.84),
    swastikaDado:  mat("#b09a76", 0.82),
    stoneTrim:     mat("#bab2a2", 0.85),
    plinthGranite: mat("#8c887e", 0.88),
    plinthYellow:  mat("#b8a36c", 0.90),
    graniteStep:   mat("#a49f94", 0.82),
    shanghaiPl:    mat("#9e9f9a", 0.88),
    shanghaiDk:    mat("#7e7f7a", 0.90),
    granite:       mat("#8c8679", 0.92, { map: graniteTex, bumpMap: graniteTex, bumpScale: 0.030 }),
    concrete:      mat("#86837a", 0.92),
    forecourtPave: mat("#646564", 0.90),
    asphalt:       mat("#525456", 0.94),
    stubbsAsphalt: mat("#3a3e42", 0.94),
    stubbsEnd:     mat("#3a3e42", 0.94, { alphaMap: roadEndFadeTex, transparent: true, depthWrite: false }),
    stubbsStepEnd: mat("#7e7d78", 0.86, { alphaMap: roadEndFadeTex, transparent: true, depthWrite: false }),
    stubbsGranEnd: mat("#6d6b64", 0.92, { alphaMap: roadEndFadeTex, transparent: true, depthWrite: false }),
    paveGrey:      mat("#969289", 0.88),
    courtFloor:    mat("#b4ae9f", 0.76),
    chromeSteel:   mat("#aeb3b6", 0.30, { metalness: 0.86 }),
    terraDeck:     mat("#6c4b3f", 0.92),
    frieze:        mat("#adb2b0", 0.82, { map: friezeTex }),
    parapetPan:    mat("#b29d7a", 0.84, { map: parapetPanelTex }),
    eaveTimber:    mat("#6a5846", 0.86),
    bracketDk:     mat("#4e4032", 0.88),
    darkWood:      mat("#352219", 0.54),
    winLattice:    mat("#ffffff", 0.24, { map: latticeWinTex, emissive: "#e8983a", emissiveMap: winGlowTex, emissiveIntensity: 0.0, metalness: 0.14 }),
    winGlass:      mat("#2d4049", 0.10, { metalness: 0.10, transparent: true, opacity: 0.26 }),
    darkVoid:      mat("#1c1512", 0.95),
    hallRug:       mat("#7e1e1c", 0.88),
    gold:          mat("#cba344", 0.34, { metalness: 0.64 }),
    blackIron:     mat("#202324", 0.40, { metalness: 0.62 }),
    lampGlobe:     mat("#f0ece0", 0.26, { emissive: "#ffe2a8", emissiveIntensity: 0.16 }),
    lampWarm:      mat("#ffe09e", 0.30, { emissive: "#ffbe55", emissiveIntensity: 0.95 }),
    lawn:          mat("#485834", 0.96, { map: lawnTex }),
    hillSlope:     mat("#ffffff", 0.98, { map: hillMapTex, alphaMap: hillFadeTex, transparent: true, depthWrite: false }),
    poolTile:      mat("#649eb8", 0.36, { map: poolTileTex }),
    poolWater:     mat("#247c9e", 0.06, { metalness: 0.10, transparent: true, opacity: 0.56 }),
    poolWall:      mat("#aba69a", 0.91),
    potGreen:      mat("#5f7e72", 0.46),
    potTerra:      mat("#985840", 0.84),
    bloomRed:      mat("#a2383d", 0.84),
    foliage:       ["#344a2c", "#3f5834", "#4a633b", "#2a3e24", "#526a40", "#395030"].map(c => mat(c, 0.94)),
    pineNeedle:    mat("#243923", 0.94),
    bark:          mat("#524538", 0.95),
  };

  let matCtrl = null;
  if (!far && typeof window.kingYinLeiMaterials === "function") {
    matCtrl = window.kingYinLeiMaterials({ T, hk, M, detail, PLAT_Y, POOL_Y, GF_Y, Y_F1, Y_EAVE, gTerrain });
  } else {
    hk.glass("kyl_win", M.winGlass, 0.32, 3.0, 1.5);
    hk.glass("kyl_water", M.poolWater, 0.38, 4.0, 2.0);
  }

  const boxGeo   = new T.BoxGeometry(1, 1, 1);
  const cylGeo   = new T.CylinderGeometry(1, 1, 1, far ? 8 : 14);
  const hexGeo   = new T.CylinderGeometry(1, 1, 1, 6);
  const tileGeo  = new T.CylinderGeometry(1, 1, 1, far ? 4 : 6);
  const lampGeo  = new T.SphereGeometry(1, far ? 7 : 10, far ? 5 : 7);
  const knobGeo  = new T.SphereGeometry(1, 6, 4);
  const leafGeo  = new T.IcosahedronGeometry(1, 0);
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
  const ball = (p, m, x, y, z, rx, ry, rz, a = 0) => inst(p, lampGeo, m, x, y, z, rx, ry, rz, a);
  const knob = (p, m, x, y, z, rx, ry, rz, a = 0) => inst(p, knobGeo, m, x, y, z, rx, ry, rz, a);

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
      knob: (m, u, y, d, rx, ry, rz) => knob(p, m, x + u * c + d * s, y, z - u * s + d * c, rx, ry, rz, angle),
    };
  }

  const anchors = {
    ridgeOrnaments: [],
    pearlFinials: [],
    screenMedallion: null,
    scrollBrackets: [],
    gardenUrns: [],
    dougongBands: [],
    cornerDougong: [],
    hipBeasts: [],
    swastikaRails: [],
    pottedShrubs: [],
    wallLanterns: [],
    nightLamps: [],
    gatehouseFrame: null,
    interiorGateFrame: null,
  };

  function addWindow(f, u, yBot, d, w, h, faceSign = 1) {
    const yc = yBot + h / 2;
    const s = faceSign;
    const frameW = 0.14;
    for (const sx of [-1, 1]) {
      f.box(M.stoneTrim, u + sx * (w * 0.5 + frameW * 0.5), yc, d + s * 0.04, frameW, h + frameW * 2, 0.14);
    }
    f.box(M.stoneTrim, u, yBot + h + frameW * 0.5, d + s * 0.05, w + frameW * 2.2, frameW, 0.16);
    f.box(M.stoneTrim, u, yBot - frameW * 0.55, d + s * 0.08, w + frameW * 2.6, frameW * 1.1, 0.24);
    f.box(M.winLattice, u, yc, d + s * 0.045, w + 0.02, h + 0.02, 0.07);
    if (!far) {
      f.box(M.darkWood, u, yc, d + s * 0.085, 0.065, h, 0.04);
      f.box(M.darkWood, u, yBot + h * 0.72, d + s * 0.085, w, 0.065, 0.04);
      f.box(M.darkWood, u, yBot + h * 0.36, d + s * 0.085, w, 0.045, 0.035);
      f.box(M.winGlass, u, yc, d + s * 0.075, w - 0.06, h - 0.06, 0.02);
    }
  }

  function addHexWindow(f, u, yc, d, r, faceSign = 1) {
    const s = faceSign;
    const q = new T.Quaternion().setFromEuler(new T.Euler(PI / 2, f.angle, 0, "YXZ"));
    const p1 = f.pt(u, yc, d + s * 0.045);
    inst(f.p, hexGeo, M.stoneTrim, p1.x, p1.y, p1.z, r + 0.19, 0.16, r + 0.19, q);
    const p2 = f.pt(u, yc, d + s * 0.085);
    inst(f.p, hexGeo, M.darkWood, p2.x, p2.y, p2.z, r, 0.13, r, q);
    const p3 = f.pt(u, yc, d + s * 0.115);
    inst(f.p, hexGeo, M.winLattice, p3.x, p3.y, p3.z, r * 0.86, 0.08, r * 0.86, q);
    if (!far) {
      f.box(M.darkWood, u, yc, d + s * 0.14, r * 1.62, 0.055, 0.04);
      f.box(M.darkWood, u, yc, d + s * 0.14, 0.055, r * 1.48, 0.04);
      f.box(M.darkWood, u, yc + r * 0.34, d + s * 0.14, r * 1.05, 0.04, 0.035);
      f.box(M.darkWood, u, yc - r * 0.34, d + s * 0.14, r * 1.05, 0.04, 0.035);
      f.box(M.darkWood, u + r * 0.36, yc, d + s * 0.14, 0.04, r * 0.92, 0.035);
      f.box(M.darkWood, u - r * 0.36, yc, d + s * 0.14, 0.04, r * 0.92, 0.035);
    }
  }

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

  function addArchWindow(f, u, yBot, d, w, h, faceSign = 1) {
    const s = faceSign;
    const rectH = h - w * 0.5;
    const yc = yBot + rectH * 0.5;
    const frameW = 0.13;
    for (const sx of [-1, 1]) {
      f.box(M.stoneTrim, u + sx * (w * 0.5 + frameW * 0.5), yc, d + s * 0.04, frameW, rectH + frameW, 0.14);
    }
    f.box(M.stoneTrim, u, yBot - frameW * 0.55, d + s * 0.08, w + frameW * 2.5, frameW * 1.1, 0.22);
    f.box(M.winLattice, u, yc + 0.02, d + s * 0.045, w + 0.02, rectH + 0.04, 0.07);
    const archY = yBot + rectH;
    const q = new T.Quaternion().setFromEuler(new T.Euler(PI / 2, f.angle, 0, "YXZ"));
    const pS = f.pt(u, archY, d + s * 0.035);
    inst(f.p, cylGeo, M.stoneTrim, pS.x, pS.y, pS.z, w * 0.5 + 0.13, 0.12, w * 0.5 + 0.13, q);
    const pW = f.pt(u, archY, d + s * 0.055);
    inst(f.p, cylGeo, M.darkWood, pW.x, pW.y, pW.z, w * 0.5 + 0.02, 0.10, w * 0.5 + 0.02, q);
    const pG = f.pt(u, archY, d + s * 0.075);
    inst(f.p, cylGeo, M.winLattice, pG.x, pG.y, pG.z, w * 0.45, 0.07, w * 0.45, q);
    if (!far) {
      f.box(M.darkWood, u, yc + w * 0.22, d + s * 0.085, 0.06, rectH + w * 0.42, 0.04);
      f.box(M.darkWood, u, archY, d + s * 0.088, w, 0.06, 0.04);
    }
  }

  function addColonnade(f, colUs, dLine, yBot, yTop, {
    colR = 0.22, hasBal = true, balH = 0.90, skipBalBay = -1, friezeH = 0.44, bracketScale = 1.0
  } = {}) {
    const colH = yTop - yBot - friezeH;
    const lintelY = yTop - friezeH / 2;
    for (let i = 0; i < colUs.length; i++) {
      const u = colUs[i];
      f.box(M.stoneTrim, u, yBot + 0.14, dLine, colR * 2.45, 0.28, colR * 2.45);
      f.cyl(M.terrazzo, u, yBot + 0.28 + (colH - 0.28) / 2, dLine, colR, colH - 0.28);
      f.cyl(M.terrazzoDk, u, yTop - friezeH - 0.06, dLine, colR * 1.18, 0.12);
      if (!far && bracketScale > 0) {
        if (i < colUs.length - 1) {
          anchors.scrollBrackets.push({
            p: f.p, pos: f.pt(u + colR * 0.85, yTop - friezeH, dLine),
            rot: f.angle, scale: bracketScale, mat: M.terrazzo,
          });
        }
        if (i > 0) {
          anchors.scrollBrackets.push({
            p: f.p, pos: f.pt(u - colR * 0.85, yTop - friezeH, dLine),
            rot: f.angle + PI, scale: bracketScale, mat: M.terrazzo,
          });
        }
      }
    }
    const uMin = colUs[0], uMax = colUs[colUs.length - 1];
    f.box(M.frieze, (uMin + uMax) / 2, lintelY, dLine, (uMax - uMin) + 0.68, Math.max(0.16, friezeH - 0.12), 0.40);
    f.box(M.terrazzoDk, (uMin + uMax) / 2, yTop - 0.03, dLine, (uMax - uMin) + 0.72, 0.06, 0.48);
    f.box(M.terrazzoDk, (uMin + uMax) / 2, yTop - friezeH + 0.03, dLine, (uMax - uMin) + 0.70, 0.06, 0.48);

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
          f.knob(M.stoneTrim, um, yBot + balH + 0.08, dLine, 0.085, 0.11, 0.085);
        }
      }
    }
  }

  function addHipBeasts(p, a, b, count, scale = 1.0, angle = 0) {
    if (!far) anchors.hipBeasts.push({ p, a, b, count, scale, angle });
  }

  function buildEmeraldHipGable(f, {
    w, d, y, rise, hip = 0.54, inset = w * 0.16, upturn = 0.58, cornerPow = 4.2, cornerFlare = 0.0,
    chiwenScale = 0.95, hasPearl = false, pearlScale = 0.85, pearlMat = M.greenRidge, roofTiles = true,
    gableOpen = true, hasBeasts = true, beastCount = 7, beastScale = 1.0, hasDougong = true, hasCornerDougong = false
  }) {
    const X = w / 2, Z = d / 2;
    const top = t => y + rise * (0.32 * t + 0.68 * t * t);
    const xAt = t => X - inset * Math.min(1, t / hip);
    const zAt = t => Z * (1 - t);
    const lift = t => t < hip ? Math.pow(1 - t / hip, 1.75) : 0;
    const cPow = u => Math.pow(Math.abs(u), cornerPow);
    const front = (u, t, s) => {
      const k = cPow(u) * lift(t);
      const flX = Math.sign(u) * cornerFlare * k;
      const flZ = s * cornerFlare * 0.72 * k;
      return f.pt(u * xAt(t) + flX, top(t) + upturn * k, s * zAt(t) + flZ);
    };
    const end = (u, t, s) => {
      const k = lift(t);
      const eU = Math.pow(Math.abs(u), Math.max(2.6, cornerPow * 0.75));
      const flX = s * cornerFlare * eU * k;
      const flZ = Math.sign(u) * cornerFlare * 0.72 * eU * k;
      return f.pt(s * xAt(t) + flX, top(t) + upturn * eU * k, u * zAt(t) + flZ);
    };
    const rows = far ? 4 : 7;
    const cols = far ? 8 : 16;

    for (const s of [-1, 1]) {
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
      if (gableOpen) {
        const ga0 = end(-1, hip, s), gb0 = end(1, hip, s);
        const peak0 = f.pt(s * (X - inset), top(1) + 0.04, 0);
        const rec = f.pt(-s * 0.22, 0, 0).sub(f.pt(0, 0, 0));
        const ga = ga0.clone().add(rec), gb = gb0.clone().add(rec), peak = peak0.clone().add(rec);
        addFace(f.p, M.stoneTrim, [ga, gb, peak], [0, 0, 1, 0, 0.5, 1]);
        addFace(f.p, M.stoneTrim, [gb, ga, peak], [1, 0, 0, 0, 0.5, 1]);
        beam(f.p, M.greenRidge, ga0, gb0, 0.17, 0.17);
        beam(f.p, M.stoneTrim, ga, peak, 0.12, 0.12);
        beam(f.p, M.stoneTrim, gb, peak, 0.12, 0.12);
        const vc = ga.clone().lerp(gb, 0.5).lerp(peak, 0.38);
        const va = ga.clone().lerp(vc, 0.30), vb = gb.clone().lerp(vc, 0.30), vp = peak.clone().lerp(vc, 0.24);
        const nOff = f.pt(s * 0.07, 0, 0).sub(f.pt(0, 0, 0));
        const vaO = va.clone().add(nOff), vbO = vb.clone().add(nOff), vpO = vp.clone().add(nOff);
        addFace(f.p, M.shanghaiPl, [vaO, vbO, vpO], [0, 0, 1, 0, 0.5, 1]);
        addFace(f.p, M.shanghaiPl, [vbO, vaO, vpO], [1, 0, 0, 0, 0.5, 1]);
        if (!far) {
          beam(f.p, M.terrazzoDk, vaO, vbO, 0.075, 0.075);
          beam(f.p, M.terrazzoDk, vaO, vpO, 0.075, 0.075);
          beam(f.p, M.terrazzoDk, vbO, vpO, 0.075, 0.075);
          const midBase = vaO.clone().lerp(vbO, 0.5);
          const subPeak = midBase.clone().lerp(vpO, 0.62);
          beam(f.p, M.terrazzo, midBase, subPeak, 0.07, 0.06);
          beam(f.p, M.terrazzo, vaO.clone().lerp(vpO, 0.36), vbO.clone().lerp(vpO, 0.36), 0.06, 0.06);
        }
      }
      for (const sideX of [-1, 1]) {
        const pStart = front(sideX, 0, s).add(v(0, 0.08, 0));
        const pHip   = front(sideX, hip, s).add(v(0, 0.08, 0));
        let prev = pStart;
        for (let k = 1; k <= rows; k++) {
          const cur = front(sideX, k / rows, s).add(v(0, 0.08, 0));
          beam(f.p, M.greenRidge, prev, cur, 0.16, 0.17, tileGeo);
          prev = cur;
        }
        if (!far && hasBeasts) addHipBeasts(f.p, pStart, pHip, beastCount, beastScale, f.angle);
        if (!far && hasCornerDougong) {
          const cPos = f.pt(sideX * (X - 1.50), y - 0.16, s * (Z - 1.35));
          const cRot = f.angle + Math.atan2(sideX, s);
          anchors.cornerDougong.push({ p: f.p, pos: cPos, rot: cRot, scale: Math.min(1.05, w / 18 + 0.32) });
        }
      }
      for (let i = 0; i < cols; i++) {
        const u0 = lerp(-1, 1, i / cols), u1 = lerp(-1, 1, (i + 1) / cols);
        beam(f.p, M.eaveLime, front(u0, 0, s).add(v(0, -0.02, 0)), front(u1, 0, s).add(v(0, -0.02, 0)), 0.13, 0.15);
        beam(f.p, M.eaveTimber, front(u0, 0, s).add(v(0, -0.17, 0)), front(u1, 0, s).add(v(0, -0.17, 0)), 0.19, 0.24);
      }
      for (let i = 0; i < eCols; i++) {
        const u0 = lerp(-1, 1, i / eCols), u1 = lerp(-1, 1, (i + 1) / eCols);
        beam(f.p, M.eaveLime, end(u0, 0, s).add(v(0, -0.02, 0)), end(u1, 0, s).add(v(0, -0.02, 0)), 0.13, 0.15);
        beam(f.p, M.eaveTimber, end(u0, 0, s).add(v(0, -0.17, 0)), end(u1, 0, s).add(v(0, -0.17, 0)), 0.19, 0.24);
      }
      if (!far && hasDougong) {
        anchors.dougongBands.push({
          p: f.p, a: f.pt(-(X - 1.2), y - 0.22, s * (Z - 1.15)),
          b: f.pt((X - 1.2), y - 0.22, s * (Z - 1.15)), y: y - 0.22, step: 0.72, depth: 0.36,
        });
      }
      if (!far && roofTiles) {
        const nTiles = Math.min(54, Math.max(14, Math.round(w / 0.44)));
        const tPts = [0, hip * 0.25, hip * 0.55, hip, lerp(hip, 0.99, 0.5), 0.99];
        for (let i = 0; i <= nTiles; i++) {
          const u = lerp(-1, 1, i / nTiles);
          let prev = front(u, tPts[0], s).add(v(0, 0.045, 0));
          for (let k = 1; k < tPts.length; k++) {
            const cur = front(u, tPts[k], s).add(v(0, 0.048, 0));
            beam(f.p, M.greenTile, prev, cur, k <= 2 ? 0.068 : 0.058, k <= 2 ? 0.068 : 0.058, tileGeo);
            prev = cur;
          }
        }
        const nEndTiles = Math.min(28, Math.max(8, Math.round(d / 0.44)));
        const tEndPts = [0, hip * 0.25, hip * 0.55, hip * 0.80, hip];
        for (let i = 1; i < nEndTiles; i++) {
          const u = lerp(-1, 1, i / nEndTiles);
          let prev = end(u, tEndPts[0], s).add(v(0, 0.045, 0));
          for (let k = 1; k < tEndPts.length; k++) {
            const cur = end(u, tEndPts[k], s).add(v(0, 0.048, 0));
            beam(f.p, M.greenTile, prev, cur, k <= 2 ? 0.065 : 0.056, k <= 2 ? 0.065 : 0.056, tileGeo);
            prev = cur;
          }
        }
      }
    }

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
        ball(f.p, pearlMat, midTop.x, midTop.y + 0.50 * pearlScale, midTop.z, 0.22 * pearlScale, 0.34 * pearlScale, 0.22 * pearlScale);
      } else {
        anchors.pearlFinials.push({ p: f.p, pos: midTop, scale: pearlScale, mat: pearlMat });
      }
    }
  }

  function buildPentEave(f, w, dOut, yBot, yTop, upturn = 0.24, wrapSides = true, cornerFlare = 0.0, cornerPow = 8.0, cornerBeasts = 0) {
    const X = w / 2, cols = far ? 6 : 16;
    const lip = u => {
      const k = Math.pow(Math.abs(u), cornerPow);
      return f.pt(u * X + Math.sign(u) * cornerFlare * k, yBot + upturn * k, dOut + cornerFlare * 0.65 * k);
    };
    const back = u => f.pt(u * (X - (wrapSides ? 0.35 : 0.0)), yTop, 0);
    for (let i = 0; i < cols; i++) {
      const u0 = lerp(-1, 1, i / cols), u1 = lerp(-1, 1, (i + 1) / cols);
      quad(f.p, M.greenRoof, lip(u0), lip(u1), back(u1), back(u0), (w / cols) / 1.8, dOut / 1.4);
      beam(f.p, M.eaveLime, lip(u0).add(v(0, -0.02, -0.02)), lip(u1).add(v(0, -0.02, -0.02)), 0.12, 0.14);
      beam(f.p, M.eaveTimber, lip(u0).add(v(0, -0.14, -0.06)), lip(u1).add(v(0, -0.14, -0.06)), 0.16, 0.18);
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
        const cLip = lip(s), cBack = back(s), sBack = f.pt(s * (X - 0.35), yTop, -0.35), sLip = f.pt(s * (X + cornerFlare * 0.25), yBot + upturn * 0.24, -0.35);
        quad(f.p, M.greenRoof, s > 0 ? cLip : sLip, s > 0 ? sLip : cLip, s > 0 ? sBack : cBack, s > 0 ? cBack : sBack, 0.6, 0.6);
        beam(f.p, M.greenRidge, cLip.add(v(0, 0.08, 0)), cBack.add(v(0, 0.08, 0)), 0.14, 0.14, tileGeo);
        if (!far && cornerBeasts > 0) addHipBeasts(f.p, cLip.add(v(0, 0.08, 0)), cBack.add(v(0, 0.08, 0)), cornerBeasts, 0.64, f.angle);
      }
    }
  }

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
          quad(p, M.greenRoof, ringPt(s, u1, t0), ringPt(s, u0, t0), ringPt(s, u0, t1), ringPt(s, u1, t1), 0.45, 0.5);
        }
      }
      let prev = ringPt(s, 0, 0).add(v(0, 0.07, 0));
      for (let j = 1; j <= rows; j++) {
        const cur = ringPt(s, 0, j / rows).add(v(0, 0.07, 0));
        beam(p, M.greenRidge, prev, cur, 0.13, 0.13, tileGeo);
        prev = cur;
      }
      for (let i = 0; i < sub; i++) {
        beam(p, M.eaveLime, ringPt(s, i / sub, 0).add(v(0, -0.02, 0)), ringPt(s, (i + 1) / sub, 0).add(v(0, -0.02, 0)), 0.09, 0.11);
        beam(p, M.eaveTimber, ringPt(s, i / sub, 0).add(v(0, -0.12, 0)), ringPt(s, (i + 1) / sub, 0).add(v(0, -0.12, 0)), 0.14, 0.16);
      }
      if (!far) {
        const nRib = Math.max(sub, Math.round((2 * rOut * Math.sin(PI / sides)) / 0.46));
        for (let i = 1; i < nRib; i++) {
          const u = i / nRib;
          const p0 = ringPt(s, u, 0).add(v(0, 0.045, 0));
          const p1 = ringPt(s, u, 0.34).add(v(0, 0.045, 0));
          const p2 = ringPt(s, u, 0.68).add(v(0, 0.045, 0));
          const p3 = ringPt(s, u, 0.98).add(v(0, 0.045, 0));
          beam(p, M.greenTile, p0, p1, 0.056, 0.056, tileGeo);
          beam(p, M.greenTile, p1, p2, 0.050, 0.050, tileGeo);
          beam(p, M.greenTile, p2, p3, 0.044, 0.044, tileGeo);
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

  function buildTruncatedRoof(f, w, d, yBot, yTop, skirtW = 1.15, upturn = 0.28) {
    const X = w / 2, Z = d / 2;
    const xi = Math.max(0.4, X - skirtW), zi = Math.max(0.4, Z - skirtW);
    const out = [f.pt(-X, yBot, Z), f.pt(X, yBot, Z), f.pt(X, yBot, -Z), f.pt(-X, yBot, -Z)];
    const inn = [f.pt(-xi, yTop, zi), f.pt(xi, yTop, zi), f.pt(xi, yTop, -zi), f.pt(-xi, yTop, -zi)];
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
      beam(f.p, M.eaveLime, a0.clone().add(v(0, -0.02, 0)), am.clone().add(v(0, -0.02, 0)), 0.09, 0.11);
      beam(f.p, M.eaveLime, am.clone().add(v(0, -0.02, 0)), a1.clone().add(v(0, -0.02, 0)), 0.09, 0.11);
      beam(f.p, M.eaveTimber, a0.clone().add(v(0, -0.11, 0)), am.clone().add(v(0, -0.11, 0)), 0.14, 0.14);
      beam(f.p, M.eaveTimber, am.clone().add(v(0, -0.11, 0)), a1.clone().add(v(0, -0.11, 0)), 0.14, 0.14);
    }
  }

  // 1. HILLSIDE TERRAIN, RETAINING WALL PLATFORM & SEMICIRCULAR FORECOURT (前院)
  const platPoly = [];
  for (let i = 0; i <= 18; i++) {
    const a = lerp(PI * 0.14, PI * 0.86, i / 18);
    platPoly.push([16.8 * Math.cos(a), 16.8 + 16.8 * Math.sin(a)]);
  }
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
    [ 43.4, -18.4],
    [ 45.6, -15.4],
    [ 44.6, -12.2],
    [ 34.0,  -2.0],
    [ 25.0,   7.5]
  );
  addPolySlab(gTerrain, M.lawn, M.granite, platPoly, 0.0, PLAT_Y);
  // Solid granite coping cap, corner piers & stepped SW return wing-wall closing West 278° retaining wall seamlessly into Stubbs Rd
  const wCap = [[25.0, 7.5], [34.0, -2.0], [44.6, -12.2], [45.6, -15.4], [43.4, -18.4], [27.5, -24.5]];
  for (let i = 0; i < wCap.length - 1; i++) {
    const a = wCap[i], b = wCap[i + 1], L = Math.hypot(b[0] - a[0], b[1] - a[1]), ang = Math.atan2(b[0] - a[0], b[1] - a[1]) + PI / 2;
    box(gTerrain, M.graniteStep, (a[0] + b[0]) * 0.5, PLAT_Y + 0.08, (a[1] + b[1]) * 0.5, L + 0.35, 0.22, 0.72, ang);
  }
  for (const [px, pz] of [[44.6, -12.2], [45.6, -15.4], [43.4, -18.4]]) {
    box(gTerrain, M.granite, px, PLAT_Y * 0.5, pz, 1.15, PLAT_Y, 1.15, 0.45);
    box(gTerrain, M.graniteStep, px, PLAT_Y + 0.10, pz, 1.32, 0.26, 1.32, 0.45);
  }
  for (const [ax, az, bx, bz, h] of [
    [43.4, -18.4, 38.6, -21.8, 4.7], [38.6, -21.8, 34.0, -25.0, 3.4], [34.0, -25.0, 29.8, -27.4, 2.3],
  ]) {
    const L = Math.hypot(bx - ax, bz - az), ang = Math.atan2(bx - ax, bz - az) + PI / 2;
    box(gTerrain, M.granite, (ax + bx) * 0.5, h * 0.5, (az + bz) * 0.5, L + 0.4, h, 1.10, ang);
    box(gTerrain, M.graniteStep, (ax + bx) * 0.5, h + 0.10, (az + bz) * 0.5, L + 0.5, 0.22, 1.24, ang);
  }

  function buildFeatheredSkirt(ctrlPts, rings) {
    const N = ctrlPts.length, sm = [], nm = [];
    for (let i = 0; i < N; i++) {
      const p0 = ctrlPts[(i - 1 + N) % N], p1 = ctrlPts[i], p2 = ctrlPts[(i + 1) % N], p3 = ctrlPts[(i + 2) % N];
      for (let s = 0; s < 3; s++) {
        const t = s / 3, t2 = t * t, t3 = t2 * t;
        sm.push([
          0.5 * (2 * p1[0] + (-p0[0] + p2[0]) * t + (2 * p0[0] - 5 * p1[0] + 4 * p2[0] - p3[0]) * t2 + (-p0[0] + 3 * p1[0] - 3 * p2[0] + p3[0]) * t3),
          0.5 * (2 * p1[1] + (-p0[1] + p2[1]) * t + (2 * p0[1] - 5 * p1[1] + 4 * p2[1] - p3[1]) * t2 + (-p0[1] + 3 * p1[1] - 3 * p2[1] + p3[1]) * t3),
        ]);
      }
    }
    const Mlen = sm.length;
    for (let i = 0; i < Mlen; i++) {
      const a = sm[(i - 1 + Mlen) % Mlen], b = sm[(i + 1) % Mlen], dx = b[0] - a[0], dz = b[1] - a[1], l = Math.hypot(dx, dz) || 1;
      nm.push([-dz / l, dx / l]);
    }
    let ds = 0; for (let i = 0; i < Mlen; i++) ds += (sm[i][0] + 5) * nm[i][0] + (sm[i][1] + 8) * nm[i][1];
    const sg = ds >= 0 ? 1 : -1, pos = [], uv = [], idx = [], R = rings.length, st = Mlen + 1;
    for (let r = 0; r < R; r++) {
      const [dist, yb, vf] = rings[r];
      for (let i = 0; i <= Mlen; i++) {
        const ii = i % Mlen, wb = dist > 0.5 ? (1 + 0.14 * Math.sin(ii * 0.48 + r) + 0.08 * Math.cos(ii * 1.1)) : 1;
        pos.push(sm[ii][0] + sg * nm[ii][0] * dist * wb, yb, sm[ii][1] + sg * nm[ii][1] * dist * wb);
        uv.push((i / Mlen) * 8, vf);
      }
    }
    for (let r = 0; r < R - 1; r++) for (let i = 0; i < Mlen; i++) {
      const a = r * st + i, b = a + 1, c = (r + 1) * st + i, d = c + 1;
      if (sg > 0) idx.push(a, c, b, b, c, d); else idx.push(a, b, c, b, d, c);
    }
    const g = new T.BufferGeometry();
    g.setAttribute("position", new T.Float32BufferAttribute(pos, 3)); g.setAttribute("uv", new T.Float32BufferAttribute(uv, 2));
    g.setIndex(idx); g.computeVertexNormals();
    const m = new T.Mesh(g, M.hillSlope); m.renderOrder = -1; gTerrain.add(m);
  }
  buildFeatheredSkirt([
    [16.5, 29], [0, 34.5], [-16.5, 29], [-29, 14], [-36, -5], [-55, -24], [-65, -34],
    [-56, -45], [-26, -44], [10, -43], [34, -30], [47.2, -16], [36, -1], [27, 12],
  ], [[-7, 0.36, 0], [4, 0.28, 0.06], [9.5, 0.14, 0.40], [16, 0.05, 0.76], [23, 0.02, 1]]);
  function buildSlopedBank(pts, topYs, outW, flip = 1) {
    const N = pts.length, rows = 5, pos = [], uv = [], idx = [];
    for (let i = 0; i < N; i++) {
      const a = pts[Math.max(0, i - 1)], b = pts[Math.min(N - 1, i + 1)], dx = b[0] - a[0], dz = b[1] - a[1], l = Math.hypot(dx, dz) || 1;
      const nx = flip * (-dz / l), nz = flip * (dx / l), yt = topYs[i], ef = (i === 0 || i === N - 1) ? 0.55 : 1;
      for (let r = 0; r < rows; r++) {
        const f = r / (rows - 1), s = 1 - f, d = outW * f * (1 + 0.08 * Math.sin(i * 1.7 + r));
        pos.push(pts[i][0] + nx * d, Math.max(0.02, yt * s * s * (3 - 2 * s)), pts[i][1] + nz * d);
        uv.push(i * 0.7, Math.min(1, f * 0.92 + (1 - ef) * 0.45));
      }
    }
    for (let i = 0; i < N - 1; i++) for (let r = 0; r < rows - 1; r++) {
      const a = i * rows + r, b = a + 1, c = (i + 1) * rows + r, d = c + 1;
      idx.push(a, c, b, b, c, d);
    }
    const g = new T.BufferGeometry();
    g.setAttribute("position", new T.Float32BufferAttribute(pos, 3)); g.setAttribute("uv", new T.Float32BufferAttribute(uv, 2));
    g.setIndex(idx); g.computeVertexNormals();
    const m = new T.Mesh(g, M.hillSlope); m.renderOrder = -1; gTerrain.add(m);
  }
  buildSlopedBank([[34.0, -25.0], [43.4, -18.4], [45.6, -15.4], [44.6, -12.2], [34.0, -2.0], [25.0, 7.5]], [2.2, 2.6, 2.6, 2.3, 1.9, 1.4], 15.5, -1);

  for (let i = 0; i <= 16; i++) {
    const a = lerp(PI * 0.12, PI * 0.88, i / 16);
    const px = 17.15 * Math.cos(a), pz = 16.8 + 17.15 * Math.sin(a);
    box(gForecourt, M.concrete, px, PLAT_Y * 0.5, pz, 0.72, PLAT_Y, 0.95, -a);
    if (i < 16) {
      const a2 = lerp(PI * 0.12, PI * 0.88, (i + 1) / 16);
      const qx = 17.15 * Math.cos(a2), qz = 16.8 + 17.15 * Math.sin(a2);
      beam(gForecourt, M.stoneTrim, v(px, PLAT_Y - 0.32, pz), v(qx, PLAT_Y - 0.32, qz), 0.65, 0.65);
    }
  }

  const drivePts = [];
  for (let i = 0; i <= 18; i++) {
    const a = lerp(-0.08, PI + 0.08, i / 18);
    drivePts.push([12.6 * Math.cos(a), 17.2 + 12.6 * Math.sin(a)]);
  }
  drivePts.push([-22.0, 12.2], [-22.0, -3.5], [-16.0, -3.5], [-13.0, 11.8], [13.5, 11.8], [14.5, 16.5]);
  addPolySlab(gForecourt, M.forecourtPave, M.graniteStep, drivePts, PLAT_Y, PLAT_Y + 0.05);
  const lawnPts = [];
  for (let i = 0; i <= 16; i++) {
    const a = lerp(0, PI, i / 16);
    lawnPts.push([7.15 * Math.cos(a), 19.3 + 7.15 * Math.sin(a)]);
  }
  addPolySlab(gForecourt, M.lawn, M.graniteStep, lawnPts, PLAT_Y + 0.04, PLAT_Y + 0.17);
  for (let i = 0; i < 16; i++) {
    const a0 = lerp(0, PI, i / 16), a1 = lerp(0, PI, (i + 1) / 16);
    beam(gForecourt, M.graniteStep, v(7.20 * Math.cos(a0), PLAT_Y + 0.12, 19.3 + 7.20 * Math.sin(a0)), v(7.20 * Math.cos(a1), PLAT_Y + 0.12, 19.3 + 7.20 * Math.sin(a1)), 0.22, 0.16);
    const o0 = lerp(0.10, PI - 0.10, i / 16), o1 = lerp(0.10, PI - 0.10, (i + 1) / 16);
    beam(gForecourt, M.graniteStep, v(12.65 * Math.cos(o0), PLAT_Y + 0.10, 17.2 + 12.65 * Math.sin(o0)), v(12.65 * Math.cos(o1), PLAT_Y + 0.10, 17.2 + 12.65 * Math.sin(o1)), 0.24, 0.16);
  }
  beam(gForecourt, M.graniteStep, v(-7.20, PLAT_Y + 0.12, 19.3), v(7.20, PLAT_Y + 0.12, 19.3), 0.22, 0.16);
  if (!far) {
    for (let i = 0; i <= 14; i += 2) {
      const a = lerp(0.06, PI - 0.06, i / 14);
      anchors.pottedShrubs.push({ p: gForecourt, pos: v(6.62 * Math.cos(a), PLAT_Y + 0.17, 19.3 + 6.62 * Math.sin(a)), r: 0.46, potMat: M.potGreen });
    }
    for (let ix = -5.9; ix <= 5.91; ix += 1.96) {
      anchors.pottedShrubs.push({ p: gForecourt, pos: v(ix, PLAT_Y + 0.17, 19.82), r: 0.46, potMat: M.potGreen });
    }
    for (let i = 0; i <= 10; i++) {
      const a = lerp(PI * 0.17, PI * 0.83, i / 10);
      anchors.pottedShrubs.push({ p: gForecourt, pos: v(13.85 * Math.cos(a), PLAT_Y + 0.05, 17.0 + 13.85 * Math.sin(a)), r: 0.46, potMat: M.potGreen });
    }
    for (const bx of [-6.2, -4.4, -2.5, 2.5, 4.4, 6.2]) {
      anchors.pottedShrubs.push({ p: gForecourt, pos: v(bx, PLAT_Y + 0.05, 13.35), r: 0.34, potMat: M.potTerra, bloom: true });
    }
  }

  const nArc = 16;
  for (let i = 0; i <= nArc; i++) {
    const a = lerp(PI * 0.15, PI * 0.85, i / nArc);
    const px = 16.55 * Math.cos(a), pz = 16.8 + 16.55 * Math.sin(a);
    box(gForecourt, M.terrazzo, px, PLAT_Y + 0.62, pz, 0.42, 1.24, 0.42, -a);
    box(gForecourt, M.stoneTrim, px, PLAT_Y + 1.27, pz, 0.48, 0.08, 0.48, -a);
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

  // 2. MAIN 3-STOREY CHINESE RENAISSANCE MANSION (主樓 · 23.56 m North Facade)
  const fMain = frame(gMain, 0, 0, 0);

  fMain.box(M.plinthGranite, 0, PLAT_Y + 0.25, 5.95, 23.90, 0.50, 10.90);
  fMain.box(M.plinthGranite, 0, PLAT_Y + 0.25, 11.40, 14.20, 0.50, 3.30);
  for (let s = 0; s < 3; s++) {
    fMain.box(M.graniteStep, 0, PLAT_Y + 0.08 + s * 0.16, 13.72 - s * 0.30, 3.30, 0.16, 0.34);
  }
  for (const sx of [-1, 1]) {
    fMain.box(M.terrazzo,   sx * 4.35, GF_Y + 0.10, 12.82, 5.20, 0.20, 0.24);
    fMain.box(M.parapetPan, sx * 4.35, GF_Y + 0.48, 12.82, 5.10, 0.68, 0.16);
    fMain.box(M.terrazzo,   sx * 4.35, Y_GF_BAL - 0.04, 12.82, 5.26, 0.10, 0.26);
    for (const px of [1.75, 4.35, 6.85]) {
      fMain.box(M.terrazzo, sx * px, GF_Y + 0.48, 12.82, 0.28, 0.96, 0.28);
      fMain.knob(M.stoneTrim, sx * px, Y_GF_BAL + 0.12, 12.82, 0.11, 0.16, 0.11);
    }
    fMain.box(M.parapetPan, sx * 6.85, GF_Y + 0.46, 12.10, 0.16, 0.72, 1.45);
    fMain.box(M.terrazzo,   sx * 6.85, Y_GF_BAL - 0.04, 12.10, 0.26, 0.10, 1.55);
  }

  // Proud East & West flanking red-brick side bays (z=11.40) boxing in the deep 3.85 m North 1F/2F colonnade (04.jpg, 43.jpg!)
  for (const sx of [-1, 1]) {
    const cx = sx * 9.112;
    fMain.box(M.redBrick, cx, (GF_Y + Y_EAVE) / 2, 6.225, 5.335, Y_EAVE - GF_Y, 10.35);
    fMain.box(M.plinthGranite, cx, GF_Y + 0.30, 11.42, 5.38, 0.62, 0.10);
    fMain.box(M.frieze, cx, 14.71, 11.46, 5.44, 0.50, 0.18);
    fMain.box(M.terrazzoDk, cx, 15.00, 11.48, 5.48, 0.07, 0.24);
    fMain.box(M.terrazzoDk, cx, 14.42, 11.48, 5.48, 0.07, 0.24);
    addWindow(fMain, cx, GF_Y + 0.88, 11.41, 1.82, 2.80, 1);
    addWindow(fMain, cx, Y_F1 + 0.64, 11.41, 1.88, 1.88, 1);
  }

  // Deeply recessed 1F colonnade back wall (z=8.35 -> 3.85 m behind free-standing front columns at z=12.20! 04.jpg, 43.jpg!)
  for (const sx of [-1, 1]) {
    fMain.box(M.redBrick, sx * 3.77, (GF_Y + Y_F1) / 2, 7.99, 5.34, Y_F1 - GF_Y, 0.72);
    addWindow(fMain, sx * 2.55, GF_Y + 1.18, 8.35, 0.94, 1.82, 1);
    addWindow(fMain, sx * 4.38, GF_Y + 1.18, 8.35, 0.94, 1.82, 1);
  }
  fMain.box(M.redBrick, 0, GF_Y + 3.45 + (Y_F1 - (GF_Y + 3.45)) / 2, 7.99, 2.28, Y_F1 - (GF_Y + 3.45), 0.72);
  // North Main Entrance deeply shaded behind veranda: granite casing + dark wood double doors + carved pierced lattice transom (Probe 1 y=8.2 clear!)
  for (const sx of [-1, 1]) {
    fMain.box(M.plinthGranite, sx * 1.21, GF_Y + 1.75, 8.38, 0.20, 3.55, 0.22);
    fMain.box(M.darkWood, sx * 1.07, GF_Y + 1.72, 8.36, 0.10, 3.46, 0.24);
    const leafA = sx * 1.28;
    box(gMain, M.darkWood, sx * 0.96, GF_Y + 1.28, 7.88, 0.94, 2.56, 0.08, leafA);
  }
  fMain.box(M.plinthGranite, 0, GF_Y + 3.54, 8.38, 2.62, 0.20, 0.22);
  fMain.box(M.darkVoid, 0, GF_Y + 2.98, 8.22, 2.16, 0.90, 0.14);
  fMain.box(M.darkWood, 0, GF_Y + 2.54, 8.38, 2.22, 0.13, 0.18);
  fMain.box(M.darkWood, 0, GF_Y + 3.42, 8.38, 2.22, 0.12, 0.18);
  fMain.box(M.darkWood, 0, GF_Y + 2.98, 8.37, 2.16, 0.07, 0.12);
  fMain.box(M.darkWood, 0, GF_Y + 2.76, 8.36, 2.12, 0.05, 0.10);
  fMain.box(M.darkWood, 0, GF_Y + 3.20, 8.36, 2.12, 0.05, 0.10);
  for (let tu = -0.88; tu <= 0.89; tu += 0.293) {
    fMain.box(M.darkWood, tu, GF_Y + 2.98, 8.37, 0.065, 0.86, 0.11);
  }
  if (!far) {
    fMain.box(M.terrazzoDk, 0, GF_Y + 2.98, 8.40, 0.66, 0.44, 0.04);
    fMain.box(M.darkVoid,   0, GF_Y + 2.98, 8.41, 0.50, 0.28, 0.04);
    fMain.box(M.darkWood,   0, GF_Y + 2.98, 8.42, 0.54, 0.05, 0.04);
    fMain.box(M.darkWood,   0, GF_Y + 2.98, 8.42, 0.05, 0.34, 0.04);
    for (const sx of [-1, 1]) {
      fMain.box(M.terrazzoDk, sx * 0.72, GF_Y + 2.98, 8.40, 0.42, 0.44, 0.04);
      fMain.box(M.darkVoid,   sx * 0.72, GF_Y + 2.98, 8.41, 0.28, 0.28, 0.04);
      fMain.box(M.darkWood,   sx * 0.72, GF_Y + 2.98, 8.42, 0.30, 0.05, 0.04);
    }
  }

  fMain.box(M.terrazzoDk, 0, GF_Y + 0.04, 5.20, 12.60, 0.12, 7.60);
  fMain.box(M.hallRug, 0, GF_Y + 0.12, 5.40, 5.40, 0.04, 4.20);
  fMain.box(M.shanghaiDk, 0, GF_Y + 2.35, 1.50, 12.40, 4.70, 0.40);
  fMain.box(M.darkWood, 0, GF_Y + 2.15, 2.15, 5.40, 3.80, 0.18);
  for (const sx of [-1, 1]) {
    fMain.box(M.darkWood, sx * 2.75, GF_Y + 2.15, 5.10, 0.18, 3.80, 5.40);
    fMain.box(M.darkWood, sx * 1.45, GF_Y + 3.75, 5.70, 2.40, 0.48, 0.16);
  }
  fMain.box(M.darkVoid, 0, Y_F1 - 0.10, 5.10, 12.60, 0.24, 7.00);
  fMain.ball(M.lampWarm, 0, GF_Y + 3.55, 5.50, 0.34, 0.24, 0.34);

  // Deeply recessed 2F colonnade back wall (z=8.35 -> 3.85 m behind free-standing front columns at z=12.20! 04.jpg, 43.jpg!)
  fMain.box(M.redBrick, 0, (Y_F1 + Y_EAVE) / 2, 4.70, 12.90, Y_EAVE - Y_F1, 7.30);
  addWindow(fMain, 0, Y_F1 + 0.12, 8.35, 1.52, 2.66, 1);
  for (const sx of [-1, 1]) {
    addWindow(fMain, sx * 2.15, Y_F1 + 0.38, 8.35, 0.94, 2.28, 1);
    addWindow(fMain, sx * 3.70, Y_F1 + 0.38, 8.35, 0.94, 2.28, 1);
    addWindow(fMain, sx * 5.20, Y_F1 + 0.38, 8.35, 0.94, 2.28, 1);
  }

  const frontCols = [-6.445, -4.425, -1.705, 1.705, 4.425, 6.445];
  // Freestanding round terrazzo columns at z=12.20 standing 3.85 m proud of recessed shaded walls, with dark veranda soffits & full continuous 2F balustrade!
  addColonnade(fMain, frontCols, 12.20, GF_Y, 11.20, { colR: 0.27, hasBal: false, friezeH: 0.54, bracketScale: 1.26 });
  fMain.box(M.terrazzo, 0, Y_F1 - 0.12, 10.35, 13.70, 0.24, 4.10);
  fMain.box(M.darkVoid, 0, Y_F1 - 0.25, 10.15, 12.90, 0.08, 3.60);
  fMain.box(M.darkVoid, 0, Y_EAV_B + 0.18, 10.15, 12.90, 0.16, 3.60);
  const fPentN = frame(gMain, 0, 12.20, 0);
  buildPentEave(fPentN, 15.10, 1.30, 11.44, 11.82, 0.72, true, 0.30, 7.5, 4);
  addColonnade(fMain, frontCols, 12.20, Y_F1, 14.98, { colR: 0.24, hasBal: false, friezeH: 0.54, bracketScale: 1.22 });
  fMain.box(M.terrazzo,   0, Y_F1 + 0.28, 12.30, 13.38, 0.22, 0.24);
  fMain.box(M.parapetPan, 0, Y_F1 + 0.70, 12.30, 13.28, 0.66, 0.16);
  fMain.box(M.terrazzo,   0, Y_F1 + 1.09, 12.30, 13.48, 0.13, 0.30);
  if (!far) {
    anchors.dougongBands.push(
      { p: gMain, a: v(-6.7, 11.34, 12.24), b: v(6.7, 11.34, 12.24), y: 11.34, step: 0.64, depth: 0.30 },
      { p: gMain, a: v(-6.35, 15.26, 12.14), b: v(6.35, 15.26, 12.14), y: 15.26, step: 0.64, depth: 0.36 },
      { p: gMain, a: v(-11.25, 15.16, 11.58), b: v(-6.75, 15.16, 11.58), y: 15.16, step: 0.62, depth: 0.34 },
      { p: gMain, a: v(6.75, 15.16, 11.58), b: v(11.25, 15.16, 11.58), y: 15.16, step: 0.62, depth: 0.34 }
    );
  }

  const fMainRoof = frame(gMain, 0, 6.50, 0);
  buildEmeraldHipGable(fMainRoof, {
    w: 27.20, d: 14.20, y: Y_EAVE, rise: Y_RIDGE - Y_EAVE,
    hip: 0.52, inset: 4.10, upturn: 1.18, cornerPow: 4.8, cornerFlare: 0.38,
    chiwenScale: 1.14, hasPearl: true, pearlScale: 0.48, hasBeasts: true, beastCount: 7, beastScale: 1.04, hasDougong: false, hasCornerDougong: true,
  });

  const fPav3 = frame(gMain, 0, 5.40, 0);
  fPav3.box(M.redBrick, 0, 18.60, 0, 7.60, 3.00, 5.40);
  for (const s of [-1, 1]) {
    for (const wx of [-1.36, 0, 1.36]) addWindow(fPav3, wx, 17.52, s * 2.70, 0.96, 1.44, s);
    for (const sx of [-1, 1]) {
      fPav3.box(M.terrazzoDk, sx * 2.86, 18.30, s * 2.72, 0.96, 1.08, 0.05);
      fPav3.box(M.redBrickDim, sx * 2.86, 18.30, s * 2.76, 0.80, 0.92, 0.04);
    }
    fPav3.box(M.frieze, 0, 19.57, s * 2.74, 7.80, 0.54, 0.16);
    fPav3.box(M.eaveTimber, 0, 19.96, s * 2.90, 8.10, 0.20, 0.42);
  }
  for (const sx of [-1, 1]) {
    addWindow(fPav3, sx * 3.80, 17.58, 0, 1.16, 1.38, 1);
    fPav3.box(M.frieze, sx * 3.83, 19.57, 0, 0.16, 0.54, 5.60);
  }
  if (!far) {
    for (const s of [-1, 1]) {
      anchors.dougongBands.push({ p: gMain, a: fPav3.pt(-3.8, 19.98, s * 2.88), b: fPav3.pt(3.8, 19.98, s * 2.88), y: 19.98, step: 0.58, depth: 0.34 });
    }
  }
  buildEmeraldHipGable(fPav3, {
    w: 11.45, d: 8.65, y: Y_PAV_EV, rise: Y_PAV_RG - Y_PAV_EV,
    hip: 0.54, inset: 1.75, upturn: 1.16, cornerPow: 3.8, cornerFlare: 0.34,
    chiwenScale: 0.98, hasPearl: true, pearlScale: 0.78, hasBeasts: true, beastCount: 7, beastScale: 0.96, hasDougong: false, hasCornerDougong: true,
  });

  // 3. SPLAYED EAST & WEST SANHEYUAN WINGS, OCTAGONAL END BAYS (HEX WINDOWS) & CURVED 2F BALCONY (41.jpg, 05.jpg!)
  function buildOctagonalWingRoof(poly, yBot, yTop, skirtOut, upturn, beasts = 0) {
    const N = poly.length; let cx = 0, cz = 0;
    for (const [px, pz] of poly) { cx += px; cz += pz; }
    cx /= N; cz /= N;
    const out = poly.map(([px, pz]) => {
      const dx = px - cx, dz = pz - cz, l = Math.hypot(dx, dz) || 1;
      return v(px + (dx / l) * skirtOut, yBot + (pz < -9 ? upturn : upturn * 0.28), pz + (dz / l) * skirtOut);
    });
    const inn = poly.map(([px, pz]) => v(lerp(px, cx, 0.34), yTop, lerp(pz, cz, 0.34)));
    const sh = new T.Shape(); inn.forEach((p, i) => i ? sh.lineTo(p.x, -p.z) : sh.moveTo(p.x, -p.z)); sh.closePath();
    const gCap = new T.ExtrudeGeometry(sh, { depth: 0.08, bevelEnabled: false });
    gCap.rotateX(-PI / 2); gCap.translate(0, yTop - 0.04, 0); gMain.add(new T.Mesh(gCap, M.terraDeck));
    for (let k = 0; k < N; k++) {
      const k2 = (k + 1) % N, a0 = out[k], a1 = out[k2], am = v((a0.x + a1.x) / 2, yBot, (a0.z + a1.z) / 2), bm = inn[k].clone().lerp(inn[k2], 0.5);
      quad(gMain, M.greenRoof, am, a0, inn[k], bm, 1.1, 0.8); quad(gMain, M.greenRoof, a1, am, bm, inn[k2], 1.1, 0.8);
      if (!far) {
        for (const fRib of [0.25, 0.5, 0.75]) {
          const pOut = fRib <= 0.5 ? a0.clone().lerp(am, fRib * 2) : am.clone().lerp(a1, (fRib - 0.5) * 2);
          const pIn  = fRib <= 0.5 ? inn[k].clone().lerp(bm, fRib * 2) : bm.clone().lerp(inn[k2], (fRib - 0.5) * 2);
          beam(gMain, M.greenTile, pOut.add(v(0, 0.045, 0)), pIn.add(v(0, 0.045, 0)), 0.056, 0.056, tileGeo);
        }
      }
      beam(gMain, M.greenRidge, a0.clone().add(v(0, 0.07, 0)), inn[k].clone().add(v(0, 0.07, 0)), 0.14, 0.14, tileGeo);
      beam(gMain, M.greenRidge, inn[k].clone().add(v(0, 0.07, 0)), inn[k2].clone().add(v(0, 0.07, 0)), 0.14, 0.14);
      beam(gMain, M.eaveLime, a0.clone().add(v(0, -0.02, 0)), am.clone().add(v(0, -0.02, 0)), 0.1, 0.12);
      beam(gMain, M.eaveLime, am.clone().add(v(0, -0.02, 0)), a1.clone().add(v(0, -0.02, 0)), 0.1, 0.12);
      beam(gMain, M.eaveTimber, a0.clone().add(v(0, -0.13, 0)), am.clone().add(v(0, -0.13, 0)), 0.16, 0.16);
      beam(gMain, M.eaveTimber, am.clone().add(v(0, -0.13, 0)), a1.clone().add(v(0, -0.13, 0)), 0.16, 0.16);
      if (beasts > 0 && poly[k][1] < -9.5) addHipBeasts(gMain, a0.clone().add(v(0, 0.07, 0)), inn[k].clone().add(v(0, 0.07, 0)), beasts, 0.62, 0);
    }
  }

  for (const sx of [-1, 1]) {
    const splay = sx * 0.148;
    const fWing = frame(gMain, sx * 9.45, -2.50, splay);
    fWing.box(M.plinthGranite, sx * 0.42, PLAT_Y + 0.25, 0, 5.60, 0.50, 11.60);
    fWing.box(M.redBrick, sx * 0.42, (GF_Y + Y_EAVE) / 2, 0, 5.36, Y_EAVE - GF_Y, 11.40);
    fWing.box(M.frieze, sx * 0.42, 14.71, 0, 5.48, 0.54, 11.50);

    const fWingRoof = frame(gMain, sx * 9.45, -2.10, splay + PI / 2);
    buildEmeraldHipGable(fWingRoof, {
      w: 14.40, d: 9.80, y: Y_EAVE, rise: Y_RIDGE - Y_EAVE - 0.10,
      hip: 0.54, inset: 2.35, upturn: 1.05, cornerPow: 4.4, cornerFlare: 0.32,
      chiwenScale: 0.90, hasPearl: false, hasBeasts: true, beastCount: 6, beastScale: 0.92,
    });

    const sideAng = splay + sx * (PI / 2);
    const outX = sx * 3.10;
    const sideOrigin = fWing.pt(outX, 0, 0.40);
    const fSideVer = frame(gMain, sideOrigin.x, sideOrigin.z, sideAng);
    const sideColUs = [-4.25, -1.45, 1.45, 4.25];
    fSideVer.box(M.plinthGranite, 0, PLAT_Y + 0.25, 1.25, 9.20, 0.50, 2.55);
    fSideVer.box(M.terrazzo, 0, Y_F1 - 0.14, 1.20, 9.10, 0.28, 2.45);
    for (const wu of [-2.85, 0, 2.85]) {
      addWindow(fSideVer, wu, GF_Y + 0.72, 0.0, 1.38, 2.45, 1);
      addWindow(fSideVer, wu, Y_F1 + 0.35, 0.0, 1.38, 2.35, 1);
    }
    addColonnade(fSideVer, sideColUs, 2.25, GF_Y, Y_GF_TOP, { colR: 0.22, hasBal: true, balH: 0.88, friezeH: 0.46, bracketScale: 0.90 });
    addColonnade(fSideVer, sideColUs, 2.25, Y_F1, Y_EAV_B + 0.35, { colR: 0.20, hasBal: true, balH: 0.86, friezeH: 0.46, bracketScale: 0.86 });
    const fSidePent = frame(gMain, fSideVer.pt(0, 0, 2.25).x, fSideVer.pt(0, 0, 2.25).z, sideAng);
    buildPentEave(fSidePent, 10.20, 1.15, Y_GF_TOP - 0.10, Y_F1 + 0.26, 0.42, true, 0.18, 7.5);
    buildPentEave(fSidePent, 10.60, 1.35, Y_EAVE - 0.25, Y_EAVE + 0.72, 0.52, true, 0.22, 7.5);

    // Authentic Semi-Octagonal South Flanking Wing (八角形翼樓 · 41.jpg, 05.jpg; inner edge |x|>=5.78 -> Probe 2 100% clear!):
    // South front face carries ONLY ONE big centered HEXAGONAL window (2F) + arched window (1F); inner canted face carries twin narrow windows!
    const octBase = [
      [sx * 5.78, -7.25], [sx * 5.78, -9.10], [sx * 6.72, -11.88],
      [sx * 10.18, -11.88], [sx * 11.12, -9.10], [sx * 11.12, -7.25],
    ];
    const octPoly = sx > 0 ? octBase : octBase.slice().reverse();
    addPolySlab(gMain, M.plinthGranite, M.plinthGranite, octPoly, PLAT_Y, GF_Y + 0.62);
    addPolySlab(gMain, M.redBrick, M.redBrick, octPoly, GF_Y + 0.62, Y_EAV_B - 0.24);
    addPolySlab(gMain, M.eaveTimber, M.terrazzoDk, octPoly, Y_EAV_B - 0.24, Y_EAV_B + 0.04);

    const fOctS = frame(gMain, sx * 8.45, -11.88, PI);
    addHexWindow(fOctS, 0, Y_F1 + 1.56, 0.0, 0.88, 1);
    addArchWindow(fOctS, 0, GF_Y + 0.66, 0.0, 1.34, 2.60, 1);
    buildPentEave(fOctS, 3.85, 0.90, Y_GF_TOP - 0.16, Y_F1 + 0.18, 0.18, false);
    const inA = v(sx * 5.78, 0, -9.10), inB = v(sx * 6.72, 0, -11.88), inMid = inA.clone().lerp(inB, 0.5);
    const fOctIn = frame(gMain, inMid.x, inMid.z, Math.atan2(inB.x - inA.x, inB.z - inA.z) + (sx > 0 ? PI / 2 : -PI / 2));
    addWindow(fOctIn, -0.56, Y_F1 + 0.96, 0.0, 0.48, 1.24, 1);
    addWindow(fOctIn,  0.56, Y_F1 + 0.96, 0.0, 0.48, 1.24, 1);
    buildPentEave(fOctIn, 3.05, 0.84, Y_GF_TOP - 0.16, Y_F1 + 0.18, 0.16, false);
    const outA = v(sx * 10.18, 0, -11.88), outB = v(sx * 11.12, 0, -9.10), outMid = outA.clone().lerp(outB, 0.5);
    const fOctOut = frame(gMain, outMid.x, outMid.z, Math.atan2(outB.x - outA.x, outB.z - outA.z) + (sx > 0 ? PI / 2 : -PI / 2));
    addWindow(fOctOut, 0, Y_F1 + 0.88, 0.0, 1.05, 1.56, 1);
    addWindow(fOctOut, 0, GF_Y + 0.72, 0.0, 1.05, 2.35, 1);
    buildPentEave(fOctOut, 3.10, 0.86, Y_GF_TOP - 0.16, Y_F1 + 0.18, 0.18, false);
    buildOctagonalWingRoof(octPoly, Y_EAV_B - 0.14, Y_EAVE - 0.18, 1.12, 0.52, 4);

    // Flush inner-courtyard wing gallery (tucked 100% flush behind octagonal wing -> clear of Probe 2 x=5.15!)
    const inOrigin = fWing.pt(-sx * 2.26, 0, -1.35);
    const fInGal = frame(gMain, inOrigin.x, inOrigin.z, splay - sx * PI / 2);
    const inUs = [-3.0, -1.0, 1.0, 3.0];
    fInGal.box(M.terrazzo, 0, Y_F1 - 0.12, 0.56, 6.90, 0.24, 1.16);
    fInGal.box(M.eaveTimber, 0, Y_EAV_B + 0.14, 0.56, 6.90, 0.22, 1.16);
    for (const wu of [-2.0, 0, 2.0]) {
      addWindow(fInGal, wu, GF_Y + 0.72, 0.0, 1.06, 2.22, 1);
      addWindow(fInGal, wu, Y_F1 + 0.38, 0.0, 1.06, 2.12, 1);
    }
    addColonnade(fInGal, inUs, 0.98, GF_Y, 11.20, { colR: 0.185, hasBal: false, friezeH: 0.50, bracketScale: 0.78 });
    addColonnade(fInGal, inUs, 0.98, Y_F1, 14.98, { colR: 0.175, hasBal: true, balH: 0.88, friezeH: 0.50, bracketScale: 0.76 });
    const fInPent = frame(gMain, fInGal.pt(0, 0, 0.98).x, fInGal.pt(0, 0, 0.98).z, splay - sx * PI / 2);
    buildPentEave(fInPent, 7.20, 0.78, Y_GF_TOP - 0.16, Y_F1 + 0.18, 0.04, false);
    buildPentEave(fInPent, 7.35, 0.90, Y_EAV_B + 0.06, Y_EAVE - 0.18, 0.06, false);
  }

  fMain.box(M.courtFloor, 0, PLAT_Y + 0.12, -5.00, 12.40, 0.24, 12.80);
  fMain.box(M.eaveTimber, 0, Y_EAV_B + 0.15, -0.35, 12.20, 0.24, 2.95);
  fMain.box(M.plinthGranite, 0, PLAT_Y + 0.25, -0.35, 12.00, 0.50, 2.90);
  const arcPts = [
    [-5.68, -2.02], [-4.56, -3.18], [-2.56, -3.92], [0, -4.18], [2.56, -3.92], [4.56, -3.18], [5.68, -2.02],
  ];
  addPolySlab(gMain, M.terrazzo, M.terrazzo, [[5.68, 1.05], [-5.68, 1.05], ...arcPts], Y_F1 - 0.26, Y_F1);
  for (let i = 0; i < arcPts.length - 1; i++) {
    const a = v(arcPts[i][0], 0, arcPts[i][1]), b = v(arcPts[i + 1][0], 0, arcPts[i + 1][1]);
    const mid = a.clone().lerp(b, 0.5), span = a.distanceTo(b), segAng = Math.atan2(b.x - a.x, b.z - a.z) + PI / 2;
    box(gMain, M.terrazzo, mid.x, Y_F1 + 0.11, mid.z, span + 0.08, 0.22, 0.24, segAng);
    box(gMain, M.parapetPan, mid.x, Y_F1 + 0.52, mid.z, span, 0.64, 0.16, segAng);
    box(gMain, M.terrazzo, mid.x, Y_F1 + 0.90, mid.z, span + 0.12, 0.13, 0.28, segAng);
    box(gMain, M.terrazzo, a.x, Y_F1 + 0.50, a.z, 0.26, 1.00, 0.26, segAng);
    knob(gMain, M.stoneTrim, a.x, Y_F1 + 1.08, a.z, 0.10, 0.14, 0.10);
    buildPentEave(frame(gMain, mid.x, mid.z, segAng), span + 0.34, 0.92, Y_GF_TOP - 0.22, Y_F1 - 0.14, 0.04, false);
    if (!far && i >= 1 && i <= 4) anchors.pottedShrubs.push({ p: gMain, pos: v(mid.x * 0.90, Y_F1 + 0.02, mid.z + 0.38), r: 0.28, potMat: M.potGreen });
  }
  {
    const lastA = arcPts[arcPts.length - 1];
    box(gMain, M.terrazzo,   lastA[0], Y_F1 + 0.50, lastA[1], 0.26, 1.00, 0.26);
    knob(gMain, M.stoneTrim, lastA[0], Y_F1 + 1.08, lastA[1], 0.10, 0.14, 0.10);
  }
  const fSouthGal = frame(gMain, 0, -1.65, PI);
  const southCols = [-5.65, -3.45, -1.30, 1.30, 3.45, 5.65];
  addColonnade(fSouthGal, southCols, 0, GF_Y, 11.20, { colR: 0.21, hasBal: false, friezeH: 0.50, bracketScale: 0.86 });
  addColonnade(fSouthGal, southCols, 0, Y_F1, 14.98, { colR: 0.20, hasBal: false, friezeH: 0.50, bracketScale: 0.84 });
  buildPentEave(fSouthGal, 12.40, 1.08, Y_EAV_B + 0.06, Y_EAVE - 0.18, 0.06, false);
  // Green-tiled 1F courtyard side-cloister roofs & columns (02.jpg, 41.jpg!)
  for (const sx of [-1, 1]) {
    const fClois = frame(gMain, sx * 5.45, -7.80, sx > 0 ? -PI / 2 : PI / 2);
    buildPentEave(fClois, 5.60, 1.35, PLAT_Y + 3.50, PLAT_Y + 4.18, 0.03, false);
    fMain.box(M.frieze,   sx * 4.28, PLAT_Y + 3.24, -7.80, 0.22, 0.40, 5.40);
    fMain.cyl(M.terrazzo, sx * 4.28, PLAT_Y + 1.62, -5.80, 0.16, 3.10);
    fMain.cyl(M.terrazzo, sx * 4.28, PLAT_Y + 1.62, -9.20, 0.16, 3.10);
  }
  addWindow(fMain, 0, Y_F1 + 0.12, 1.05, 1.65, 2.65, -1);
  for (const sx of [-1, 1]) {
    addWindow(fMain, sx * 2.55, Y_F1 + 0.35, 1.05, 1.12, 2.25, -1);
    addWindow(fMain, sx * 4.85, Y_F1 + 0.35, 1.05, 1.08, 2.20, -1);
    addWindow(fMain, sx * 2.55, GF_Y + 0.65, 1.05, 1.12, 2.50, -1);
  }
  fMain.box(M.darkVoid, 5.15, GF_Y + 1.25, 1.05, 1.80, 2.85, 0.08);

  const fScreen = frame(gMain, 0, -11.40, PI);
  const swY0 = PLAT_Y, swY1 = PLAT_Y + 4.45;
  const medY = PLAT_Y + 2.55;
  const medHalf = 1.21;
  fScreen.box(M.plinthGranite, 0, swY0 + 0.45, 0, 7.50, 0.90, 0.48);
  fScreen.box(M.redBrick, 0, (swY0 + 0.90 + (medY - medHalf)) / 2, 0, 7.40, (medY - medHalf) - (swY0 + 0.90), 0.42);
  for (const sx of [-1, 1]) {
    fScreen.box(M.redBrick, sx * 2.46, medY, 0, 2.48, medHalf * 2.02, 0.42);
  }
  fScreen.box(M.redBrick, 0, (medY + medHalf + swY1) / 2, 0, 7.40, swY1 - (medY + medHalf), 0.42);
  fScreen.box(M.frieze, 0, swY1 - 0.18, 0.22, 7.50, 0.38, 0.08);
  // Crisp straight screen-wall roof with upturned Lingnan corner tips (41.jpg!)
  buildEmeraldHipGable(fScreen, {
    w: 8.60, d: 2.70, y: swY1 + 0.04, rise: 1.08,
    hip: 0.45, inset: 0.90, upturn: 0.30, cornerPow: 6.5, cornerFlare: 0.14,
    chiwenScale: 0.58, hasPearl: false, gableOpen: false, hasBeasts: true, beastCount: 4, beastScale: 0.56, hasDougong: false,
  });
  if (far) {
    const qMed = new T.Quaternion().setFromEuler(new T.Euler(PI / 2, 0, 0));
    inst(gMain, cylGeo, M.terrazzo, 0, medY, -11.40, 1.42, 0.26, 1.42, qMed);
  } else {
    anchors.screenMedallion = { p: gMain, pos: v(0, medY, -11.40), rot: 0, mat: M.terrazzo };
  }
  const fGateS = frame(gMain, 5.25, -10.80, PI);
  fGateS.box(M.plinthGranite, -1.10, swY0 + 0.42, 0, 0.92, 0.84, 0.46);
  fGateS.box(M.plinthGranite,  1.25, swY0 + 0.42, 0, 0.88, 0.84, 0.46);
  fGateS.box(M.redBrick, -1.10, swY0 + 2.25, 0, 0.90, 2.90, 0.42);
  fGateS.box(M.redBrick,  1.25, swY0 + 2.25, 0, 0.85, 2.90, 0.42);
  fGateS.box(M.redBrick,  0.10, swY0 + 3.15, 0, 1.65, 1.15, 0.42);
  fGateS.box(M.shanghaiDk, -0.62, swY0 + 1.32, 0.02, 0.22, 2.64, 0.62);
  fGateS.box(M.shanghaiDk,  0.82, swY0 + 1.32, 0.02, 0.22, 2.64, 0.62);
  fGateS.box(M.shanghaiDk,  0.10, swY0 + 2.64, 0.02, 1.68, 0.22, 0.64);
  fGateS.box(M.darkWood,   -0.46, swY0 + 1.28, -0.22, 0.14, 2.52, 0.56);
  fGateS.box(M.darkWood,    0.66, swY0 + 1.28, -0.22, 0.14, 2.52, 0.56);
  fGateS.box(M.darkWood,    0.10, swY0 + 2.48, -0.22, 1.26, 0.14, 0.56);
  // Deeply shadowed 3.6 m covered passage vestibule behind South left doorway (02.jpg, 41.jpg; Probe 2 x=5.15 y=7.6 100% clear!)
  fGateS.box(M.darkVoid,    0.10, swY0 + 0.14, -1.95, 1.48, 0.28, 3.60);
  fGateS.box(M.darkVoid,    0.10, swY0 + 2.62, -1.95, 1.64, 0.18, 3.60);
  fGateS.box(M.darkVoid,   -0.60, swY0 + 1.38, -1.95, 0.16, 2.56, 3.60);
  fGateS.box(M.darkVoid,    0.78, swY0 + 1.38, -1.95, 0.16, 2.56, 3.60);
  fGateS.box(M.darkWood,   -0.42, swY0 + 1.26, -0.78, 0.08, 2.46, 0.96);
  buildPentEave(fGateS, 3.60, 1.10, swY0 + 3.55, swY0 + 4.10, 0.02, true);
  const fConnE = frame(gMain, -5.25, -10.80, PI);
  fConnE.box(M.plinthGranite, 0, swY0 + 0.45, 0, 3.40, 0.90, 0.46);
  fConnE.box(M.redBrick, 0, swY0 + 2.25, 0, 3.40, 2.75, 0.42);
  buildPentEave(fConnE, 3.75, 1.10, swY0 + 3.55, swY0 + 4.10, 0.02, true);

  // 4. NW CORRIDOR GALLERY & SQUARE CORNER PAVILION (廊屋與方亭 · 06.jpg)
  const corrAng = Math.atan2(26.2 - 15.8, 6.2 - 18.8) + PI / 2;
  const fSqPav = frame(gCorridor, 15.8, 18.8, corrAng);
  fSqPav.box(M.plinthGranite, 0, PLAT_Y + 0.12, 0, 4.75, 0.24, 4.75);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      fSqPav.box(M.stoneTrim, sx * 2.12, PLAT_Y + 0.24, sz * 2.12, 0.50, 0.24, 0.50);
      fSqPav.cyl(M.terrazzo, sx * 2.12, PLAT_Y + 1.98, sz * 2.12, 0.22, 3.55);
      fSqPav.cyl(M.terrazzoDk, sx * 2.12, PLAT_Y + 3.55, sz * 2.12, 0.27, 0.16);
      if (!far) {
        anchors.scrollBrackets.push(
          { p: gCorridor, pos: fSqPav.pt(sx * 1.92, PLAT_Y + 3.58, sz * 2.12), rot: corrAng + (sx > 0 ? PI : 0), scale: 0.78, mat: M.terrazzo },
          { p: gCorridor, pos: fSqPav.pt(sx * 2.12, PLAT_Y + 3.58, sz * 1.92), rot: corrAng + (sz > 0 ? -PI / 2 : PI / 2), scale: 0.78, mat: M.terrazzo }
        );
      }
    }
  }
  fSqPav.box(M.swastikaDado, 0, PLAT_Y + 0.80, 0, 4.28, 1.14, 4.28);
  fSqPav.box(M.terrazzo, 0, PLAT_Y + 1.38, 0, 4.38, 0.10, 4.38);
  fSqPav.box(M.darkVoid, 0, PLAT_Y + 2.38, 0, 3.85, 2.04, 3.85);
  for (const s of [-1, 1]) {
    for (let u = -1.5; u <= 1.51; u += 1.0) {
      fSqPav.box(M.winLattice, u, PLAT_Y + 2.38, s * 2.02, 0.90, 2.02, 0.08);
      fSqPav.box(M.winLattice, s * 2.02, PLAT_Y + 2.38, u, 0.08, 2.02, 0.90);
    }
  }
  fSqPav.box(M.frieze, 0, PLAT_Y + 3.68, 0, 4.54, 0.52, 4.54);
  if (!far) {
    anchors.pottedShrubs.push({ p: gCorridor, pos: fSqPav.pt(1.95, PLAT_Y, 2.75), r: 0.42, potMat: M.potTerra });
    anchors.swastikaRails.push(
      { p: gCorridor, a: fSqPav.pt(-2.05, PLAT_Y + 0.26, 2.16), b: fSqPav.pt(2.05, PLAT_Y + 0.26, 2.16), y: PLAT_Y + 0.26, h: 1.08, mat: M.terrazzoDk },
      { p: gCorridor, a: fSqPav.pt(2.16, PLAT_Y + 0.26, -2.05), b: fSqPav.pt(2.16, PLAT_Y + 0.26, 2.05), y: PLAT_Y + 0.26, h: 1.08, mat: M.terrazzoDk }
    );
    fSqPav.box(M.darkWood, 2.48, PLAT_Y + 2.35, 0.65, 0.72, 1.85, 0.06);
    fSqPav.box(M.darkWood, 2.48, PLAT_Y + 2.35, -0.55, 0.72, 1.85, 0.06);
  }
  buildPolygonalRoof(gCorridor, 15.8, 18.8, PLAT_Y + 4.08, 3.85, 0.06, 2.45, 4, corrAng + PI / 4, {
    upturn: 0.54, hasPearl: true, pearlScale: 0.80,
  });

  const galMid = fSqPav.pt(-9.05, 0, 0);
  const fGal = frame(gCorridor, galMid.x, galMid.z, corrAng);
  fGal.box(M.plinthGranite, 0, PLAT_Y + 0.12, 0, 14.00, 0.24, 3.95);
  fGal.box(M.swastikaDado, 0, PLAT_Y + 0.78, 0, 13.82, 1.10, 3.74);
  fGal.box(M.terrazzo, 0, PLAT_Y + 1.34, 0, 13.92, 0.10, 3.84);
  fGal.box(M.darkVoid, 0, PLAT_Y + 2.24, 0, 13.40, 1.82, 3.40);
  for (let u = -6.0; u <= 6.01; u += 1.0) {
    fGal.box(M.winLattice, u, PLAT_Y + 2.24,  1.76, 0.92, 1.84, 0.08);
    fGal.box(M.winLattice, u, PLAT_Y + 2.24, -1.76, 0.92, 1.84, 0.08);
  }
  fGal.box(M.frieze, 0, PLAT_Y + 3.40, 0, 14.00, 0.48, 3.90);
  for (let u = -6.4; u <= 6.41; u += 2.13) {
    fGal.cyl(M.terrazzo, u, PLAT_Y + 1.82, 1.88, 0.17, 3.34);
    fGal.cyl(M.terrazzoDk, u, PLAT_Y + 3.24, 1.88, 0.21, 0.14);
  }
  if (!far) {
    anchors.swastikaRails.push({
      p: gCorridor, a: fGal.pt(-6.6, PLAT_Y + 0.26, 1.90), b: fGal.pt(6.6, PLAT_Y + 0.26, 1.90),
      y: PLAT_Y + 0.26, h: 1.04, mat: M.terrazzoDk,
    });
  }
  buildEmeraldHipGable(fGal, {
    w: 14.60, d: 5.30, y: PLAT_Y + 3.72, rise: 1.75,
    hip: 0.45, inset: 1.25, upturn: 0.34, chiwenScale: 0.56, hasPearl: false, gableOpen: false, hasBeasts: false, hasDougong: false,
  });

  // 5. WEST 2-STOREY GARAGE (車庫 · 51.jpg) & ANNEX BLOCK (副樓 · 4 圓窗) & BRIDGE
  const garAng = corrAng;
  const fGar = frame(gWestWings, 35.8, -9.6, garAng);
  fGar.box(M.plinthGranite, 0, PLAT_Y + 0.16, 0, 14.40, 0.32, 6.40);
  fGar.box(M.redBrick, -1.8, PLAT_Y + 1.85, 0, 10.60, 3.35, 6.10);
  fGar.box(M.shanghaiDk, 5.20, PLAT_Y + 1.72, 0, 3.36, 3.12, 5.65);
  fGar.box(M.darkWood,   5.20, PLAT_Y + 1.56, 0, 3.10, 2.82, 5.35);
  for (const s of [-1, 1]) {
    fGar.box(M.terrazzoDk, 5.20, PLAT_Y + 2.98, s * 2.90, 3.85, 0.22, 0.20);
    for (const dx of [3.75, 5.25, 6.75]) fGar.box(M.terrazzoDk, dx, PLAT_Y + 1.56, s * 2.86, 0.12, 2.84, 0.14);
  }
  for (const sz of [-1, 1]) fGar.box(M.redBrick, 6.85, PLAT_Y + 1.85, sz * 2.65, 0.50, 3.35, 0.80);
  fGar.box(M.redBrick, 0, PLAT_Y + 5.15, 0.45, 14.20, 3.25, 5.20);
  fGar.box(M.frieze, 0, PLAT_Y + 6.62, 0.22, 14.32, 0.40, 5.76);
  const fGarNE = frame(gWestWings, fGar.pt(7.10, 0, 0).x, fGar.pt(7.10, 0, 0).z, garAng + PI / 2);
  addHexWindow(fGarNE, 0, PLAT_Y + 5.05, 0.0, 0.56, 1);
  for (const sx of [-1, 1]) fGarNE.box(M.stoneTrim, sx * 1.76, PLAT_Y + 1.56, 0.06, 0.20, 2.92, 0.18);
  fGarNE.box(M.stoneTrim, 0, PLAT_Y + 3.04, 0.06, 3.72, 0.20, 0.18);
  fGarNE.box(M.darkWood,  0, PLAT_Y + 1.54, 0.07, 3.32, 2.82, 0.10);
  for (const gu of [-1.1, 0, 1.1]) fGarNE.box(M.bracketDk, gu, PLAT_Y + 1.54, 0.15, 0.08, 2.76, 0.04);
  for (const gy of [0.85, 1.65, 2.45]) fGarNE.box(M.bracketDk, 0, PLAT_Y + gy, 0.15, 3.30, 0.07, 0.04);
  const fGarNW = frame(gWestWings, fGar.pt(0, 0, -3.05).x, fGar.pt(0, 0, -3.05).z, garAng + PI);
  addColonnade(fGarNW, [-4.8, -2.2, 0.4, 3.0], 0, PLAT_Y + 3.52, PLAT_Y + 6.55, { colR: 0.18, hasBal: true, balH: 0.82, friezeH: 0.38, bracketScale: 0.65 });
  addRoundWindow(fGarNW, 5.15, PLAT_Y + 5.05, 0.0, 0.58, 1);
  for (const wu of [-4.2, -1.6, 1.0, 3.6]) addWindow(fGarNW, wu, PLAT_Y + 1.05, 0.0, 0.92, 1.10, 1);
  buildTruncatedRoof(fGar, 15.90, 7.90, PLAT_Y + 6.80, PLAT_Y + 8.35, 2.25, 0.44);

  const fAnn = frame(gWestWings, 27.6, -12.6, garAng);
  fAnn.box(M.plinthGranite, 0, PLAT_Y + 0.16, 0, 13.80, 0.32, 5.20);
  fAnn.box(M.redBrick, 0, PLAT_Y + 3.35, 0, 13.60, 6.25, 5.00);
  fAnn.box(M.frieze, 0, PLAT_Y + 6.32, 0, 13.70, 0.36, 5.10);
  for (let i = 0; i < 4; i++) {
    const u = lerp(-4.5, 4.5, i / 3);
    addRoundWindow(fAnn, u, PLAT_Y + 4.88, 2.50, 0.56, 1);
    addWindow(fAnn, u, PLAT_Y + 0.92, 2.50, 1.05, 1.75, 1);
    addWindow(fAnn, u, PLAT_Y + 4.25, -2.50, 0.98, 1.45, -1);
  }
  buildEmeraldHipGable(fAnn, {
    w: 14.80, d: 6.40, y: PLAT_Y + 6.55, rise: 1.95,
    hip: 0.48, inset: 1.45, upturn: 0.36, chiwenScale: 0.56, hasPearl: false, gableOpen: false, hasBeasts: false, hasDougong: false,
  });

  const fLink = frame(gWestWings, 18.8, -6.2, -0.34);
  fLink.box(M.plinthGranite, 0, PLAT_Y + 0.16, 0, 10.60, 0.32, 5.00);
  fLink.box(M.redBrick, 0, PLAT_Y + 1.85, 0, 10.40, 3.25, 4.80);
  fLink.box(M.redBrick, 0, PLAT_Y + 4.90, -0.55, 10.40, 2.95, 3.70);
  fLink.box(M.terrazzo, 0, PLAT_Y + 3.48, 0.15, 10.55, 0.22, 4.95);
  fLink.box(M.frieze,   0, PLAT_Y + 6.24, -0.22, 10.55, 0.36, 4.50);
  addColonnade(fLink, [-4.2, -1.4, 1.4, 4.2], 2.32, PLAT_Y + 3.55, PLAT_Y + 6.38, { colR: 0.165, hasBal: true, balH: 0.80, friezeH: 0.36, bracketScale: 0.62 });
  for (const u of [-2.8, 0, 2.8]) {
    addWindow(fLink, u, PLAT_Y + 0.95, 2.40, 1.08, 1.75, 1);
    addWindow(fLink, u, PLAT_Y + 4.15, 1.30, 1.05, 1.55, 1);
  }
  for (const u of [-2.4, 2.4]) {
    addWindow(fLink, u, PLAT_Y + 4.35, -2.40, 1.05, 1.35, -1);
    addWindow(fLink, u, PLAT_Y + 0.95, -2.40, 1.05, 1.70, -1);
  }
  buildTruncatedRoof(fLink, 11.60, 6.10, PLAT_Y + 6.45, PLAT_Y + 7.75, 1.75, 0.32);

  // 6. EAST INTERIOR GATEWAY (內門樓 · 07.jpg) & SUNKEN SWIMMING POOL COMPLEX
  const fIntGate = frame(gEastPool, -22.2, -3.4, 0);
  anchors.interiorGateFrame = fIntGate;
  for (const [u, len] of [[5.20, 5.60], [-5.00, 5.20]]) {
    fIntGate.box(M.plinthYellow, u, PLAT_Y + 0.42, 0, len, 0.84, 0.46);
    fIntGate.box(M.redBrick, u, PLAT_Y + 1.68, 0, len, 1.74, 0.40);
    fIntGate.box(M.frieze, u, PLAT_Y + 2.66, 0, len + 0.06, 0.32, 0.44);
    fIntGate.box(M.stoneTrim, u, PLAT_Y + 1.72, 0, 1.65, 0.56, 0.48);
    fIntGate.box(M.darkVoid, u, PLAT_Y + 1.72, 0, 1.40, 0.34, 0.50);
    for (let k = -2; k <= 2; k++) fIntGate.box(M.stoneTrim, u + k * 0.26, PLAT_Y + 1.72, 0, 0.07, 0.36, 0.52);
    fIntGate.box(M.greenTile, u, PLAT_Y + 2.94, 0, len + 0.14, 0.24, 0.74);
  }
  for (const sx of [-1, 1]) {
    fIntGate.box(M.plinthYellow, sx * 2.28, PLAT_Y + 0.42, 0, 0.88, 0.84, 0.64);
    fIntGate.box(M.redBrick, sx * 2.28, PLAT_Y + 2.55, 0, 0.85, 3.48, 0.62);
    fIntGate.box(M.stoneTrim, sx * 1.94, PLAT_Y + 1.68, 0, 0.22, 3.36, 0.68);
  }
  fIntGate.box(M.stoneTrim, 0, PLAT_Y + 3.32, 0, 4.20, 0.24, 0.68);
  fIntGate.box(M.redBrick, 0, PLAT_Y + 3.72, 0, 5.40, 0.65, 0.62);
  fIntGate.box(M.shanghaiPl, 0, PLAT_Y + 3.72, 0, 1.65, 0.46, 0.68);
  fIntGate.box(M.frieze, 0, PLAT_Y + 4.18, 0, 5.55, 0.40, 0.70);
  buildEmeraldHipGable(fIntGate, {
    w: 6.50, d: 2.35, y: PLAT_Y + 4.44, rise: 1.15,
    hip: 0.42, inset: 0.85, upturn: 0.28, chiwenScale: 0.58, hasPearl: false, gableOpen: false, hasBeasts: false, hasDougong: false,
  });
  if (!far) {
    anchors.pottedShrubs.push(
      { p: gEastPool, pos: fIntGate.pt(-2.55, PLAT_Y, -0.75), r: 0.38, potMat: M.potTerra },
      { p: gEastPool, pos: fIntGate.pt( 2.55, PLAT_Y, -0.75), r: 0.38, potMat: M.potTerra }
    );
  }
  const gA = -PI / 2 - 0.426;
  const gThrL = [-52.2 - 2.4 * Math.cos(gA), -31.6 + 2.4 * Math.sin(gA)];
  const gThrR = [-52.2 + 2.4 * Math.cos(gA), -31.6 - 2.4 * Math.sin(gA)];
  const eDrive = [
    [-20.2,  3.5], [-24.4,  3.5], [-24.6, -5.0], [-36.0, -23.5], gThrL,
    gThrR, [-41.8, -24.6], [-27.8, -5.5], [-20.2, -5.5]
  ];
  addPolySlab(gEastPool, M.forecourtPave, M.graniteStep, eDrive, PLAT_Y, PLAT_Y + 0.05);

  const poolAng = 0.670;
  const fPool = frame(gEastPool, -41.7, -14.5, poolAng);
  anchors.poolFrame = fPool;
  const poolBaseH = POOL_Y - 0.14, poolTopY = POOL_Y - 0.07;
  fPool.box(M.granite,  4.65, poolBaseH * 0.5, -0.50, 3.00, poolBaseH, 26.00);
  fPool.box(M.granite, -4.65, poolBaseH * 0.5, -0.50, 3.00, poolBaseH, 26.00);
  fPool.box(M.granite,  0.00, poolBaseH * 0.5,  10.00, 6.40, poolBaseH, 5.20);
  fPool.box(M.granite,  0.00, poolBaseH * 0.5, -11.65, 6.40, poolBaseH, 3.70);
  fPool.cyl(M.granite,  0.00, poolBaseH * 0.5,  12.50, 6.10, poolBaseH);
  fPool.box(M.paveGrey,  4.65, poolTopY, -0.50, 3.02, 0.14, 26.02);
  fPool.box(M.paveGrey, -4.65, poolTopY, -0.50, 3.02, 0.14, 26.02);
  fPool.box(M.paveGrey,  0.00, poolTopY,  10.00, 6.42, 0.14, 5.22);
  fPool.box(M.paveGrey,  0.00, poolTopY, -11.65, 6.42, 0.14, 3.72);
  fPool.cyl(M.paveGrey,  0.00, poolTopY,  12.50, 6.12, 0.14);
  for (const sx of [-1, 1]) fPool.box(M.graniteStep, sx * 3.36, POOL_Y + 0.06, -1.20, 0.44, 0.14, 18.08);
  for (const sz of [-1, 1]) fPool.box(M.graniteStep, 0, POOL_Y + 0.06, -1.20 + sz * 8.82, 7.16, 0.14, 0.44);
  fPool.box(M.poolTile, 0, 0.28, -1.20, 6.32, 0.18, 17.22);
  for (const sx of [-1, 1]) fPool.box(M.poolTile, sx * 3.16, 0.84, -1.20, 0.14, 1.12, 17.22);
  for (const sz of [-1, 1]) fPool.box(M.poolTile, 0, 0.84, -1.20 + sz * 8.61, 6.44, 1.12, 0.14);
  fPool.box(M.poolWater, 0, 1.24, -1.20, 6.26, 0.05, 17.16);
  fPool.box(M.poolWall, 5.75, (POOL_Y + PLAT_Y) / 2, 1.15, 1.30, PLAT_Y - POOL_Y, 22.20);
  fPool.box(M.graniteStep, 5.06, POOL_Y + 0.16, 1.15, 0.18, 0.32, 22.10);
  for (let i = 0; i < 4; i++) {
    const uz = lerp(-5.8, 7.2, i / 3);
    fPool.box(M.shanghaiDk, 5.12, POOL_Y + 1.48, uz, 0.16, 2.70, 2.40);
    fPool.box(M.darkWood,   4.98, POOL_Y + 1.18, uz, 0.08, 2.12, 1.82);
    fPool.box(M.bracketDk,  4.91, POOL_Y + 1.18, uz, 0.04, 2.08, 0.08);
    fPool.box(M.winLattice, 4.98, POOL_Y + 2.48, uz, 0.08, 0.44, 1.82);
    fPool.box(M.stoneTrim,  4.94, POOL_Y + 2.84, uz, 0.30, 0.22, 2.75);
    for (const sz of [-1, 1]) fPool.box(M.stoneTrim, 4.94, POOL_Y + 1.50, uz + sz * 1.24, 0.28, 2.65, 0.24);
  }
  fPool.box(M.parapetPan, 5.95, PLAT_Y + 0.48, 1.20, 0.22, 0.88, 20.60);
  fPool.box(M.terrazzo,   5.95, PLAT_Y + 0.96, 1.20, 0.30, 0.12, 20.70);
  fPool.box(M.terrazzo,   5.95, PLAT_Y + 0.56, -9.15, 0.44, 1.12, 0.44);
  fPool.box(M.stoneTrim,  5.95, PLAT_Y + 1.15, -9.15, 0.50, 0.08, 0.50);
  const nArcStair = 18;
  for (let i = 0; i <= nArcStair; i++) {
    const t = i / nArcStair;
    const ang = lerp(0.02, PI * 0.92, t);
    const sx = 6.25 * Math.cos(ang), sz = 12.50 + 6.25 * Math.sin(ang);
    const pW = fPool.pt(sx * 1.03, PLAT_Y * 0.5, sz);
    box(gEastPool, M.granite, pW.x, pW.y, pW.z, 1.38, PLAT_Y, 0.56, poolAng - ang + PI / 2);
    if (i < nArcStair) {
      const stepY = lerp(PLAT_Y - 0.14, POOL_Y + 0.18, t);
      const pS = fPool.pt(sx * 0.84, stepY - 0.14, sz - 0.05);
      box(gEastPool, M.graniteStep, pS.x, pS.y, pS.z, 1.35, 0.28, 1.30, poolAng - ang + PI / 2);
      box(gEastPool, M.granite, pS.x, (POOL_Y + stepY - 0.28) / 2, pS.z, 1.30, Math.max(0.12, stepY - 0.28 - POOL_Y), 1.18, poolAng - ang + PI / 2);
      const pIn = fPool.pt(sx * 0.72, stepY + 0.42, sz - 0.05);
      box(gEastPool, M.parapetPan, pIn.x, pIn.y, pIn.z, 1.18, 0.76, 0.16, poolAng - ang + PI / 2);
      box(gEastPool, M.terrazzo,   pIn.x, stepY + 0.84, pIn.z, 1.24, 0.10, 0.24, poolAng - ang + PI / 2);
      if (i % 5 === 2) {
        box(gEastPool, M.terrazzo, pIn.x, stepY + 0.48, pIn.z, 0.28, 0.92, 0.28, poolAng - ang + PI / 2);
        knob(gEastPool, M.stoneTrim, pIn.x, stepY + 1.00, pIn.z, 0.10, 0.14, 0.10);
      }
    }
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
  fPool.box(M.granite,     -5.95, POOL_Y + 0.44, -1.0, 0.46, 0.88, 25.0);
  fPool.box(M.graniteStep, -5.95, POOL_Y + 0.92, -1.0, 0.54, 0.10, 25.1);
  fPool.box(M.granite,     -5.70, POOL_Y * 0.5, 11.40, 0.90, POOL_Y + 0.88, 2.80);

  // 7. HEXAGONAL DOUBLE-EAVE GARDEN PAVILION (六角重簷攢尖亭 · DM085_5.jpg)
  const hexX = -20.2, hexZ = -24.6;
  const hexR = 2.95, hexPlinthH = 0.44, hexColH = 3.45;
  hex(gPavilion, M.graniteStep, hexX, PLAT_Y + hexPlinthH / 2, hexZ, hexR + 0.35, hexPlinthH, PI / 6);
  hex(gPavilion, M.courtFloor,  hexX, PLAT_Y + hexPlinthH + 0.015, hexZ, hexR + 0.05, 0.03, PI / 6);
  for (const ang of [PI / 6, PI / 6 + PI]) {
    const sx = hexX + (hexR + 0.48) * Math.cos(ang), sz = hexZ + (hexR + 0.48) * Math.sin(ang);
    box(gPavilion, M.graniteStep, sx, PLAT_Y + 0.12, sz, 1.55, 0.24, 0.65, -ang + PI / 2);
    const sx2 = hexX + (hexR + 0.26) * Math.cos(ang), sz2 = hexZ + (hexR + 0.26) * Math.sin(ang);
    box(gPavilion, M.graniteStep, sx2, PLAT_Y + 0.30, sz2, 1.55, 0.20, 0.42, -ang + PI / 2);
  }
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
    box(gPavilion, M.frieze, mid.x, PLAT_Y + hexPlinthH + hexColH - 0.22, mid.z, span, 0.44, 0.26, ang);
    if (!far) {
      anchors.scrollBrackets.push(
        { p: gPavilion, pos: pa.clone().lerp(pb, 0.08).add(v(0, hexColH - 0.44, 0)), rot: ang, scale: 0.68, mat: M.terrazzo },
        { p: gPavilion, pos: pb.clone().lerp(pa, 0.08).add(v(0, hexColH - 0.44, 0)), rot: ang + PI, scale: 0.68, mat: M.terrazzo }
      );
    }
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
  const hexEv1 = PLAT_Y + hexPlinthH + hexColH + 0.22;
  hex(gPavilion, M.bracketDk, hexX, hexEv1 - 0.34, hexZ, hexR + 0.18, 0.22, PI / 6);
  hex(gPavilion, M.eaveTimber, hexX, hexEv1 - 0.16, hexZ, hexR + 0.35, 0.26, PI / 6);
  if (!far) {
    for (let k = 0; k < 6; k++) {
      const pa = hexCols[k], pb = hexCols[(k + 1) % 6];
      anchors.dougongBands.push({
        p: gPavilion, a: pa.clone().add(v(0, hexColH + 0.02, 0)), b: pb.clone().add(v(0, hexColH + 0.02, 0)),
        y: PLAT_Y + hexPlinthH + hexColH + 0.02, step: 0.62, depth: 0.32,
      });
    }
  }
  buildPolygonalRoof(gPavilion, hexX, hexZ, hexEv1, 4.35, 2.05, 1.42, 6, 0, {
    upturn: 0.56, hasPearl: false, isDoubleLower: true,
  });
  hex(gPavilion, M.frieze, hexX, hexEv1 + 1.68, hexZ, 2.15, 0.85, PI / 6);
  hex(gPavilion, M.eaveTimber, hexX, hexEv1 + 2.18, hexZ, 2.35, 0.28, PI / 6);
  buildPolygonalRoof(gPavilion, hexX, hexZ, hexEv1 + 2.30, 3.05, 0.05, 1.72, 6, 0, {
    upturn: 0.50, hasPearl: true, pearlScale: 0.88,
  });

  // 8. EXTERIOR ENTRANCE GATEHOUSE (外門樓「景賢里」· 07_032, DM085_2, DM085_3)
  const gateAng = -PI / 2 - 0.426;
  const fGate = frame(gGatehouse, -52.2, -31.6, gateAng);
  anchors.gatehouseFrame = fGate;

  fGate.box(M.asphalt, 0, PLAT_Y + 0.025, 4.35, 4.76, 0.05, 8.66);
  fGate.box(M.graniteStep, -2.74, PLAT_Y + 0.10, 4.40, 0.26, 0.20, 8.55);
  fGate.box(M.darkVoid,    -2.51, PLAT_Y + 0.045, 4.40, 0.20, 0.08, 8.55);
  fGate.box(M.shanghaiDk,  -2.34, PLAT_Y + 0.06, 4.40, 0.14, 0.12, 8.55);
  for (const sx of [-1, 1]) {
    fGate.box(M.shanghaiDk, sx * 2.48, PLAT_Y + 0.38, 0, 1.06, 0.76, 0.94);
    fGate.box(M.shanghaiPl, sx * 2.48, PLAT_Y + 2.95, 0, 0.92, 4.45, 0.82);
    fGate.box(M.shanghaiDk, sx * 2.48, PLAT_Y + 4.95, 0, 1.04, 0.24, 0.94);
    fGate.box(M.shanghaiDk, sx * 2.48, PLAT_Y + 3.85, 0, 1.02, 0.18, 0.90);
    anchors.wallLanterns.push({ p: gGatehouse, pos: fGate.pt(sx * 2.48, PLAT_Y + 2.85, 0.50), rot: gateAng });
    anchors.nightLamps.push({ pos: fGate.pt(sx * 2.48, PLAT_Y + 2.85, 0.56), r: 0.16 });
  }
  fGate.box(M.shanghaiPl, 0, PLAT_Y + 4.65, 0, 5.88, 1.56, 0.74);
  fGate.box(M.shanghaiDk, 0, PLAT_Y + 3.92, 0, 5.96, 0.14, 0.90);
  fGate.box(M.shanghaiDk, 0, PLAT_Y + 5.38, 0, 6.04, 0.18, 0.94);
  fGate.box(M.eaveTimber, 0, PLAT_Y + 5.56, 0, 6.20, 0.22, 1.45);
  buildEmeraldHipGable(fGate, {
    w: 6.95, d: 2.65, y: PLAT_Y + 5.68, rise: 1.05,
    hip: 0.42, inset: 0.92, upturn: 0.68, cornerPow: 3.6, cornerFlare: 0.24,
    chiwenScale: 0.72, hasPearl: true, pearlScale: 0.92, pearlMat: M.finialGate,
    gableOpen: false, hasBeasts: true, beastCount: 4, beastScale: 0.56, hasDougong: false,
  });

  const fWallR = frame(gGatehouse, fGate.pt(3.15, 0, 4.40).x, fGate.pt(3.15, 0, 4.40).z, gateAng - PI / 2);
  fWallR.box(M.graniteStep, 0, PLAT_Y + 0.11, 0.30, 8.80, 0.22, 0.28);
  fWallR.box(M.darkVoid,    0, PLAT_Y + 0.045, 0.54, 8.80, 0.08, 0.20);
  fWallR.box(M.shanghaiDk,  0, PLAT_Y + 0.06, 0.71, 8.80, 0.12, 0.14);
  fWallR.box(M.shanghaiPl, 0, PLAT_Y + 1.24, 0, 8.80, 2.48, 0.42);
  fWallR.box(M.shanghaiDk, 0, PLAT_Y + 0.92, 0, 8.82, 0.08, 0.50);
  fWallR.box(M.redBrick,   0, PLAT_Y + 2.61, 0, 8.80, 0.26, 0.44);
  fWallR.box(M.eaveTimber, 0, PLAT_Y + 2.82, 0, 8.88, 0.14, 0.68);
  fWallR.box(M.eaveLime,   0, PLAT_Y + 2.90, 0.38, 8.92, 0.12, 0.14);
  quad(gGatehouse, M.greenRoof, fWallR.pt(-4.45, PLAT_Y + 2.88, 0.48), fWallR.pt(4.45, PLAT_Y + 2.88, 0.48), fWallR.pt(4.45, PLAT_Y + 3.24, 0), fWallR.pt(-4.45, PLAT_Y + 3.24, 0), 5.0, 0.7);
  quad(gGatehouse, M.greenRoof, fWallR.pt(4.45, PLAT_Y + 2.88, -0.48), fWallR.pt(-4.45, PLAT_Y + 2.88, -0.48), fWallR.pt(-4.45, PLAT_Y + 3.24, 0), fWallR.pt(4.45, PLAT_Y + 3.24, 0), 5.0, 0.7);
  beam(gGatehouse, M.greenRidge, fWallR.pt(-4.45, PLAT_Y + 3.28, 0), fWallR.pt(4.45, PLAT_Y + 3.28, 0), 0.16, 0.16);
  for (const vu of [-2.4, -0.35]) {
    fWallR.box(M.shanghaiDk, vu, PLAT_Y + 1.54, 0.24, 0.58, 0.44, 0.06);
    fWallR.box(M.darkVoid,   vu, PLAT_Y + 1.54, 0.28, 0.46, 0.32, 0.04);
    fWallR.box(M.greenAccent, vu, PLAT_Y + 1.54, 0.31, 0.44, 0.04, 0.02);
    fWallR.box(M.greenAccent, vu, PLAT_Y + 1.54, 0.31, 0.04, 0.30, 0.02);
    fWallR.box(M.greenAccent, vu - 0.12, PLAT_Y + 1.54, 0.31, 0.035, 0.30, 0.02);
    fWallR.box(M.greenAccent, vu + 0.12, PLAT_Y + 1.54, 0.31, 0.035, 0.30, 0.02);
  }
  fGate.box(M.shanghaiPl, -3.75, PLAT_Y + 1.24, 0, 1.75, 2.48, 0.42);
  fGate.box(M.redBrick,   -3.75, PLAT_Y + 2.61, 0, 1.75, 0.26, 0.44);
  fGate.box(M.greenTile,  -3.75, PLAT_Y + 2.95, 0, 1.95, 0.26, 0.80);

  // 9. STUBBS ROAD PARAPET, SIDEWALK, PLANTED SLOPED BANK & FEATHERED ROAD ENDS (ZERO exposed slab walls!)
  const stubbsPts = [
    [-64.0, -40.8], [-53.5, -36.5], [-47.5, -34.0], [-30.0, -34.2], [-10.0, -34.2], [8.5, -34.0], [19.5, -29.2], [29.0, -23.5], [41.5, -16.8]
  ];
  const outerBankPts = [], outerBankYs = [];
  for (let i = 0; i < stubbsPts.length - 1; i++) {
    const a = v(stubbsPts[i][0], PLAT_Y, stubbsPts[i][1]);
    const b = v(stubbsPts[i + 1][0], PLAT_Y, stubbsPts[i + 1][1]);
    const L = a.distanceTo(b), mid = a.clone().lerp(b, 0.5);
    const ang = Math.atan2(b.x - a.x, b.z - a.z) + PI / 2;
    const rise = i >= 5 ? (i - 4) * 0.52 : 0;
    const outDir = v(Math.sin(ang), 0, Math.cos(ang));
    const roadTop = PLAT_Y + rise * 0.5;
    const isEnd = i === 0 || i === stubbsPts.length - 2;
    if (i === 0) {
      outerBankPts.push([a.x + outDir.x * 6.8, a.z + outDir.z * 6.8]);
      outerBankYs.push(roadTop * 0.78);
    }
    outerBankPts.push([b.x + outDir.x * 6.8, b.z + outDir.z * 6.8]);
    outerBankYs.push(i === stubbsPts.length - 2 ? roadTop * 0.74 : roadTop + 0.06);

    const mAsph = isEnd ? M.stubbsEnd : M.stubbsAsphalt;
    const mStep = isEnd ? M.stubbsStepEnd : M.graniteStep;
    const mGran = isEnd ? M.stubbsGranEnd : M.granite;

    if (i >= 2 && i <= stubbsPts.length - 3) {
      box(gTerrain, M.granite,     mid.x, PLAT_Y + 0.52 + rise * 0.5, mid.z, L + 0.2, 1.05 + rise, 0.56, ang);
      box(gTerrain, M.graniteStep, mid.x, PLAT_Y + 1.08 + rise, mid.z, L + 0.26, 0.16, 0.68, ang);
    }
    const fpPos = mid.clone().addScaledVector(outDir, 0.85);
    if (!isEnd) {
      box(gTerrain, M.granite, fpPos.x, roadTop * 0.5, fpPos.z, L + 1.2, roadTop, 2.00, ang);
      box(gTerrain, mStep,     fpPos.x, roadTop + 0.12, fpPos.z, L + 1.0, 0.24, 1.55, ang);
    }
    const rPos = mid.clone().addScaledVector(outDir, 4.4);
    if (isEnd) {
      const p0 = i === 0 ? b : a, p1 = i === 0 ? a : b;
      const y0 = roadTop + 0.14, y1 = roadTop * 0.86;
      const qL0 = p0.clone().addScaledVector(outDir, 1.3), qR0 = p0.clone().addScaledVector(outDir, 7.5);
      const qL1 = p1.clone().addScaledVector(outDir, 1.3), qR1 = p1.clone().addScaledVector(outDir, 7.5);
      qL0.y = qR0.y = y0; qL1.y = qR1.y = y1;
      const pts = i === 0 ? [qR0, qR1, qL1, qL0] : [qL0, qL1, qR1, qR0];
      addFace(gTerrain, mAsph, pts, [0, 0, 1, 0, 1, 1, 0, 1]);
    } else {
      box(gTerrain, mGran, rPos.x, roadTop * 0.5, rPos.z, L + 1.0, roadTop, 5.20, ang);
      box(gTerrain, mAsph, rPos.x, roadTop + 0.08, rPos.z, L + 1.2, 0.16, 6.00, ang);
    }
    if (i >= 2 && i <= stubbsPts.length - 3) {
      const owPos = mid.clone().addScaledVector(outDir, 7.55);
      box(gTerrain, M.granite,     owPos.x, roadTop + 0.44, owPos.z, L + 0.5, 0.88, 0.44, ang);
      box(gTerrain, M.graniteStep, owPos.x, roadTop + 0.92, owPos.z, L + 0.55, 0.12, 0.54, ang);
    }
  }
  // Smooth planted hillside slope dropping from outer Stubbs Road edge gracefully down to y=0.02 and fading into dark basemap!
  buildSlopedBank(outerBankPts, outerBankYs, 17.5, -1);
  beam(gTerrain, M.paveGrey, v(5.2, PLAT_Y + 0.04, -11.6), v(1.5, PLAT_Y + 0.04, -32.8), 2.10, 0.08);
  beam(gTerrain, M.paveGrey, v(3.6, PLAT_Y + 0.04, -21.2), v(-16.8, PLAT_Y + 0.04, -24.4), 1.65, 0.08);

  // 10. MATURE HILLSIDE BANYANS (HK_PROPS.tree), NORFOLK PINE & GARDEN PLANTING
  if (window.HK_PROPS && typeof window.HK_PROPS.tree === "function") {
    const banyans = [
      { pos: [-15.5, 0.25,  32.5], height: 12.6, spread: 16.5, aerialRoots: 0.35, form: "spreading", seed: 11 },
      { pos: [ 16.5, 0.25,  31.5], height: 11.8, spread: 14.5, aerialRoots: 0.30, form: "dome",      seed: 23 },
      { pos: [-30.8, PLAT_Y, -25.8], height: 10.6, spread: 13.0, aerialRoots: 0.38, form: "spreading", seed: 37 },
      { pos: [ 39.2, 0.25,   4.0], height: 12.2, spread: 15.0, aerialRoots: 0.35, form: "tiered",    seed: 49 },
    ];
    for (const bt of banyans) {
      const tr = window.HK_PROPS.tree({
        species: "banyan", height: bt.height, spread: bt.spread,
        aerialRoots: bt.aerialRoots, form: bt.form, seed: bt.seed,
      }, detail);
      tr.position.set(bt.pos[0], bt.pos[1], bt.pos[2]);
      gPlanting.add(tr);
    }
  }

  if (far) {
    function addFarTree(x, y, z, r, h, shade = 0) {
      cyl(gPlanting, M.bark, x, y + h * 0.28, z, r * 0.12, h * 0.56);
      for (let k = 0; k < 4; k++) {
        const a = k * 2.399 + x * 0.3;
        const rad = k === 0 ? 0 : r * (0.34 + (k % 2) * 0.18);
        const cr = r * (k === 0 ? 0.65 : 0.46 + (k % 3) * 0.08);
        const cy = y + h * (k === 0 ? 0.72 : 0.56 + (k % 3) * 0.10);
        inst(gPlanting, leafGeo, M.foliage[(shade + k) % M.foliage.length], x + Math.cos(a) * rad, cy, z + Math.sin(a) * rad, cr * 1.05, cr * 0.78, cr * 1.0, a);
      }
    }
    {
      const px = -11.4, pz = -19.2, ph = 26.5;
      cyl(gHeritagePine, M.bark, px, PLAT_Y + ph * 0.48, pz, 0.28, ph * 0.96);
      for (let t = 0; t < 12; t++) {
        const f = t / 11;
        const ty = PLAT_Y + 2.8 + f * (ph - 3.2);
        const tr = lerp(1.95, 0.85, Math.pow(f, 0.72));
        inst(gHeritagePine, leafGeo, M.pineNeedle, px, ty, pz, tr * 0.85, 0.72, tr * 0.85, t * 0.9);
      }
    }
    const farTrees = [
      [ 13.6, PLAT_Y, -16.2, 3.0, 7.6, 1], [ 18.8, PLAT_Y, -23.6, 3.2, 8.2, 2],
      [ 26.2, PLAT_Y, -19.8, 3.0, 7.8, 0], [-11.8, PLAT_Y, -29.2, 2.8, 7.2, 3],
      [-34.2, PLAT_Y, -30.2, 3.0, 7.6, 1], [-13.0, PLAT_Y, -15.4, 2.4, 5.4, 2],
      [ 22.8, 0.25,  24.5, 3.8, 9.6, 0], [-25.5, 0.25,  22.0, 3.8, 9.4, 3],
      [-34.8, 0.25,  11.8, 3.6, 9.0, 4], [-55.2, 0.25, -14.8, 3.6, 9.2, 2],
      [-42.6, PLAT_Y, -31.8, 2.6, 6.8, 1], [ 29.5, 0.25,  14.8, 3.8, 9.6, 1],
      [ 46.8, 0.25,  -7.2, 3.8, 9.4, 2],
    ];
    for (const [tx, ty, tz, tr, th, sh] of farTrees) addFarTree(tx, ty, tz, tr, th, sh);
  }

  // 11. CLOSE-UP HERITAGE DETAILS, BLENDER ASSETS, GARDEN & ROADSIDE CONTEXT
  if (!far && typeof window.kingYinLeiDetails === "function") {
    window.kingYinLeiDetails({
      T, root, M, anchors, inst, box, cyl, ball, knob, beam, makeTex,
      groups: { gMain, gForecourt, gCorridor, gWestWings, gEastPool, gPavilion, gGatehouse, gNight },
      PLAT_Y, POOL_Y, GF_Y, Y_F1, Y_EAVE, Y_PAV_EV,
    });
  }
  if (!far && typeof window.kingYinLeiLandscape === "function") {
    window.kingYinLeiLandscape({
      T, hk, M, anchors, PLAT_Y, POOL_Y, stubbsPts,
      groups: { gTerrain, gPlanting, gHeritagePine, gForecourt, gGatehouse, gEastPool },
    });
  }

  for (const nl of anchors.nightLamps) {
    ball(gNight, M.lampWarm, nl.pos.x, nl.pos.y, nl.pos.z, nl.r, nl.r, nl.r);
  }
  for (const ux of [-5.4, -3.0, 0, 3.0, 5.4]) {
    ball(gNight, M.lampWarm, ux, GF_Y + 3.85, 11.15, 0.22, 0.16, 0.22);
    ball(gNight, M.lampWarm, ux, Y_F1 + 3.25, 11.15, 0.20, 0.15, 0.20);
  }
  ball(gNight, M.lampWarm, hexX, PLAT_Y + 3.35, hexZ, 0.30, 0.26, 0.30);
  ball(gNight, M.lampWarm, 15.8, PLAT_Y + 3.10, 18.8, 0.34, 0.26, 0.34);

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

  root.userData.detailViews = {
    overview: {
      target: [-4, 11.5, -2],
      theta: 0.56, phi: 1.06, distance: 84, fieldOfView: 40,
      mobile: { distance: 102, fieldOfView: 44 },
      note: "1937 年中國文藝復興法定古蹟：北面半圓前院與十餘米擋土牆、三層綠瓦紅磚主樓、南面三合院、六角涼亭、下沉泳池與外門樓",
    },
    front: {
      target: [0, 13.0, 7.5],
      theta: 0.04, phi: 1.51, distance: 34, fieldOfView: 44,
      mobile: { distance: 42, fieldOfView: 46 },
      note: "北面主立面（23.56 米）：五開間雙層水磨石柱廊、蘇式彩畫額枋、多層斗拱、腰簷飛角與三樓閣樓歇山頂",
    },
    courtyard: {
      target: [0, 12.2, -5.2],
      theta: 3.14, phi: 1.43, distance: 32, fieldOfView: 44,
      mobile: { distance: 39, fieldOfView: 46 },
      note: "南面三合院內庭：大型圓形雕花回紋照壁漏窗、八角翼樓六角窗、弧形二樓陽台與庭前南洋杉",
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
      target: [18.5, 9.6, 13.5],
      theta: 0.72, phi: 1.38, distance: 22, fieldOfView: 44,
      mobile: { distance: 28, fieldOfView: 46 },
      note: "西北側廊屋與方亭（卍字水磨石雕花矮牆、彩繪圓花額枋、中式格窗）、雙層盝頂紅磚車庫及四圓窗副樓",
    },
    roofs: {
      target: [0, 16.5, 2.0],
      theta: 2.68, phi: 1.34, distance: 25, fieldOfView: 40,
      mobile: { distance: 31, fieldOfView: 42 },
      note: "南面重簷綠琉璃筒瓦歇山頂、三層閣樓多層斗拱、斜脊走獸、正脊龍吻鴟吻與中央寶珠頂",
    },
    night: {
      target: [-2, 12.2, 5.0],
      theta: 0.36, phi: 1.34, distance: 48, fieldOfView: 42,
      mobile: { distance: 58, fieldOfView: 45 },
      exposure: 0.86,
      lightScale: [0.32, 0.36, 0.56],
      note: "半山夜色：前院球形路燈、外門樓壁燈與主樓錯落暖光映照橄欖翡翠綠瓦",
    },
  };

  root.userData.setPreviewView = (id) => {
    const isNight = id === "night";
    gNight.visible = isNight;
    M.lampGlobe.emissiveIntensity = isNight ? 1.55 : 0.16;
    M.winLattice.emissiveIntensity = (isNight && far) ? 0.55 : 0.0;
    M.winGlass.opacity = isNight ? 0.10 : 0.26;
    if (matCtrl) matCtrl.setNight(isNight);
    if (hk.strength) hk.strength.value = isNight ? 0.16 : 1.0;
  };

  hk.finish();
  return root;
};
