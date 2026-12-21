/* Ten Thousand Buddhas Monastery (萬佛寺), Pai Tau Village, Sha Tin, Hong Kong.
 * Local metres about the central Skanda/Guanyin Pavilion (OSM way/1187508633,
 * coordinates [114.184862, 22.387345], heading -21.71° aligned to Man Fat Din
 * way/329019991):
 *   -Z faces 338° NNW uphill toward Man Fat Din (萬佛殿) & wooded mountain slope,
 *   +Z faces 158° SSE downhill toward 9-Storey Pagoda (萬佛塔) & twin pavilions,
 *   +X faces  68° ENE toward East Arhat Gallery, Canteen & winding Arhat stairs,
 *   -X faces 248° WSW toward West Arhat Gallery, 18-Arhats Corridor & West Gate.
 * Plaza terrace datum sits at y = 12.0 m above the stepped hillside plinth (y = 0). */
window.buildTenThousandBuddhas = function buildTenThousandBuddhas(detail) {
  const T = window.THREE;
  const far = detail === "map";
  const root = new T.Group();
  const hk = window.makeHKFinishes(root, detail);
  const { lerp, clamp } = T.MathUtils;
  const PI = Math.PI, TAU = 2 * PI;
  const PLAZA_Y = 12.0;
  const v = (x, y, z) => new T.Vector3(x, y, z);

  const grp = (name, p = root) => {
    const g = new T.Group();
    g.name = name;
    p.add(g);
    return g;
  };

  // Top-level named groups (terrain, planting & night are registered as scenery)
  const gTerrain = grp("ttb_terrain");
  const gPagoda = grp("ttb_pagoda");
  const gMain = grp("ttb_main_hall");
  const gPavilion = grp("ttb_central_pavilion");
  const gWings = grp("ttb_wings");
  const gSouthPavs = grp("ttb_pavilions");
  const gPlanting = grp("ttb_planting");
  const gNight = grp("ttb_night");

  // Deterministic PRNG for procedural textures and foliage
  let seed = 19491957;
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

  // Procedural textures calibrated to Wikimedia Commons & LandsD aerial evidence
  const redBrickTex = makeTex(256, 256, (c, w, h) => {
    c.fillStyle = "#ece7dc"; // crisp white mortar lines on pagoda brick
    c.fillRect(0, 0, w, h);
    const rows = 16, cols = 6;
    const cw = w / cols, ch = h / rows;
    for (let j = 0; j < rows; j++) {
      for (let i = -1; i <= cols; i++) {
        const x = (i + (j % 2) * 0.5) * cw;
        const y = j * ch;
        const d = Math.round((rand() - 0.5) * 18);
        c.fillStyle = `rgb(${clamp(198 + d, 0, 255)},${clamp(40 + Math.round(d * 0.4), 0, 255)},${clamp(38 + Math.round(d * 0.4), 0, 255)})`;
        c.fillRect(x + 1.4, y + 1.3, cw - 2.8, ch - 2.6);
      }
    }
  });
  redBrickTex.repeat.set(2.2, 2.0);

  const plazaTileTex = makeTex(256, 256, (c, w, h) => {
    c.fillStyle = "#aa8252";
    c.fillRect(0, 0, w, h);
    const step = 16;
    for (let y = 0; y < h; y += step) {
      for (let x = 0; x < w; x += step) {
        const d = Math.round((rand() - 0.5) * 14);
        c.fillStyle = `rgb(${clamp(222 + d, 0, 255)},${clamp(181 + d, 0, 255)},${clamp(124 + Math.round(d * 0.8), 0, 255)})`;
        c.fillRect(x + 0.9, y + 0.9, step - 1.8, step - 1.8);
      }
    }
  });
  plazaTileTex.repeat.set(16, 24);

  const pinkTileTex = makeTex(128, 128, (c, w, h) => {
    c.fillStyle = "#8a5a52";
    c.fillRect(0, 0, w, h);
    for (let y = 0; y < h; y += 16) {
      for (let x = 0; x < w; x += 16) {
        const d = Math.round((rand() - 0.5) * 12);
        c.fillStyle = `rgb(${clamp(202 + d, 0, 255)},${clamp(126 + d, 0, 255)},${clamp(112 + d, 0, 255)})`;
        c.fillRect(x + 0.8, y + 0.8, 14.4, 14.4);
      }
    }
  });
  pinkTileTex.repeat.set(4, 4);

  function roofTileTex(palette, baseHex) {
    return makeTex(256, 256, (c, w, h) => {
      c.fillStyle = baseHex;
      c.fillRect(0, 0, w, h);
      for (let x = 0; x < w; x += 16) {
        c.fillStyle = palette[Math.floor(rand() * palette.length)];
        c.fillRect(x + 1, 0, 13.5, h);
        c.fillStyle = "rgba(255,246,204,0.34)";
        c.fillRect(x + 3.5, 0, 2.6, h);
        c.fillStyle = "rgba(62,24,6,0.28)";
        c.fillRect(x + 13, 0, 2.4, h);
        for (let y = 0; y < h; y += 26) {
          c.fillStyle = "rgba(66,28,10,0.22)";
          c.fillRect(x + 1, y + ((x >> 4) % 2) * 3, 14, 1.5);
        }
      }
    });
  }

  const amberTileTex = roofTileTex(
    ["#e0892a", "#d67d22", "#e89535", "#cc741d", "#e38e30", "#d88125"],
    "#bb6519"
  );
  const wingRoofTex = roofTileTex(
    ["#d16f38", "#c86530", "#d97840", "#bf5e2c"],
    "#a85226"
  );

  const hillSlopeTex = makeTex(256, 256, (c, w, h) => {
    c.fillStyle = "#527044";
    c.fillRect(0, 0, w, h);
    for (let k = 0; k < 4200; k++) {
      c.fillStyle = k % 3 === 0 ? "rgba(116,144,82,0.28)" : k % 3 === 1 ? "rgba(52,78,44,0.26)" : "rgba(128,126,96,0.18)";
      const s = 1.4 + rand() * 5.0;
      c.fillRect(rand() * w, rand() * h, s, s);
    }
  });
  hillSlopeTex.repeat.set(14, 14);

  const retainWallTex = makeTex(256, 256, (c, w, h) => {
    c.fillStyle = "#8a8c82";
    c.fillRect(0, 0, w, h);
    for (let y = 0; y < h; y += 32) {
      c.fillStyle = "rgba(60,64,56,0.28)";
      c.fillRect(0, y, w, 2);
    }
    for (let k = 0; k < 3200; k++) {
      c.fillStyle = k % 2 ? "rgba(52,56,48,0.16)" : "rgba(224,222,210,0.15)";
      const s = 0.8 + rand() * 3.0;
      c.fillRect(rand() * w, rand() * h, s, s);
    }
  });
  retainWallTex.repeat.set(8, 4);

  // Polychrome royal-blue & gold lotus-and-dragon painted veranda frieze (hall-h0990-01.jpg, skanda.jpg)
  const friezeTex = makeTex(512, 128, (c, w, h) => {
    c.fillStyle = "#173c8a";
    c.fillRect(0, 0, w, h);
    c.fillStyle = "#b82328";
    c.fillRect(0, 0, w, 10);
    c.fillRect(0, h - 10, w, 10);
    c.strokeStyle = "#f0c850";
    c.lineWidth = 4;
    c.strokeRect(4, 12, w - 8, h - 24);
    for (let i = 0; i < 6; i++) {
      const cx = 44 + i * 84;
      c.fillStyle = i % 2 === 0 ? "#e29a32" : "#d94a3a";
      c.beginPath();
      c.arc(cx, h / 2, 24, 0, TAU);
      c.fill();
      c.strokeStyle = "#f7d96e";
      c.lineWidth = 3;
      c.stroke();
      c.fillStyle = "#f8e28c";
      c.beginPath();
      c.arc(cx, h / 2, 10, 0, TAU);
      c.fill();
    }
    c.strokeStyle = "#5cb4b0";
    c.lineWidth = 3;
    for (let x = 10; x < w - 10; x += 42) {
      c.beginPath();
      c.arc(x, 22, 10, 0, PI);
      c.stroke();
    }
  });

  // Far-mode facade banner for Man Fat Din twin dragons & 萬佛 (replaced with 3D Blender dragons in close)
  const hallBannerTex = makeTex(512, 192, (c, w, h) => {
    c.fillStyle = "#cc202a";
    c.fillRect(0, 0, w, h);
    c.fillStyle = "#ebb93c";
    for (let x = 16; x < w; x += 36) {
      c.beginPath();
      c.arc(x, h - 14, 24, PI, TAU);
      c.fill();
    }
    c.fillStyle = "#3c78c8";
    for (let x = 34; x < w; x += 36) {
      c.beginPath();
      c.arc(x, h - 8, 16, PI, TAU);
      c.fill();
    }
    c.fillStyle = "#f2c641";
    c.beginPath();
    c.arc(w / 2, 26, 13, 0, TAU);
    c.fill();
    c.fillStyle = "#f7d046";
    c.textAlign = "center";
    c.textBaseline = "middle";
    c.font = "700 58px 'Noto Serif CJK TC','Songti TC',serif";
    c.fillText("萬", w / 2, 78);
    c.fillText("佛", w / 2, 140);
    c.strokeStyle = "#f2c444";
    c.lineWidth = 10;
    for (const s of [-1, 1]) {
      c.beginPath();
      c.moveTo(w / 2 + s * 62, 78);
      c.bezierCurveTo(w / 2 + s * 100, 42, w / 2 + s * 140, 128, w / 2 + s * 208, 62);
      c.stroke();
    }
  }, false);

  const M = {
    plazaTile: mat("#e2bd84", 0.88, { map: plazaTileTex }),
    pinkTile: mat("#cc8474", 0.86, { map: pinkTileTex }),
    hillSlope: mat("#5c7a4a", 0.94, { map: hillSlopeTex }),
    retainWall: mat("#8b8d83", 0.92, { map: retainWallTex }),
    concrete: mat("#aba99e", 0.90),
    concreteDark: mat("#74766e", 0.92),
    granite: mat("#c4c2b8", 0.88),
    graniteLight: mat("#dedcd4", 0.82),
    whitePlaster: mat("#f2efe6", 0.82),
    creamWall: mat("#efe3c4", 0.85),
    yellowWall: mat("#e4bc4e", 0.84),
    vermilion: mat("#cc2329", 0.68),
    vermilionDark: mat("#9d1c22", 0.72),
    redBrick: mat("#d63a35", 0.76, { map: redBrickTex }),
    redCurb: mat("#c8222a", 0.76),
    amberRoof: mat("#e28524", 0.44, { map: amberTileTex, metalness: 0.08 }),
    wingRoof: mat("#d4733a", 0.68, { map: wingRoofTex }),
    eaveSoffit: mat("#f1ead8", 0.80),
    ridgeTrim: mat("#d87e22", 0.46),
    frieze: mat("#e8e4d8", 0.58, { map: friezeTex }),
    hallBanner: mat("#ffffff", 0.62, { map: hallBannerTex }),
    gold: mat("#e5b536", 0.30, { metalness: 0.72 }),
    brightGold: mat("#f4cb48", 0.26, { metalness: 0.76 }),
    bronze: mat("#b48a34", 0.36, { metalness: 0.66 }),
    bronzeDark: mat("#4d3e24", 0.48, { metalness: 0.56 }),
    blackIron: mat("#252728", 0.46, { metalness: 0.58 }),
    steelRail: mat("#b8bec2", 0.40, { metalness: 0.65 }),
    nicheDark: mat("#1d1614", 0.95),
    mahogany: mat("#5c261c", 0.68),
    blueLion: mat("#1846b8", 0.46),
    whiteStatue: mat("#f4f3ee", 0.52),
    emerald: mat("#267a54", 0.62),
    cerulean: mat("#1f57a8", 0.60),
    glass: mat("#3a4850", 0.14, { metalness: 0.28 }),
    bark: mat("#625242", 0.94),
    lampGlow: mat("#ffe49e", 0.30, { emissive: "#ffb844", emissiveIntensity: 1.55 }),
    lanternRed: mat("#d82222", 0.55, { emissive: "#b81c14", emissiveIntensity: 0.35 }),
    foliage: ["#3f6b36", "#4e7c3e", "#315b2d", "#5c8a45", "#3c6533"].map(c => mat(c, 0.88, { side: T.DoubleSide })),
    leafSpray: mat("#4c7a3e", 0.88, { side: T.DoubleSide, vertexColors: true }),
    pineNeedle: mat("#2a4d29", 0.90),
  };

  hk.masonry(M.granite, 2.2, 1.4, "stone");
  hk.masonry(M.retainWall, 3.0, 2.0, "stone");
  hk.satin(M.gold, 0.32);
  hk.satin(M.brightGold, 0.35);
  hk.satin(M.bronze, 0.38);
  hk.satin(M.steelRail, 0.28);
  hk.glass("ttb_windows", M.glass, 0.32, 3.0, 1.5);

  // =========================================================================
  // GEOMETRY & INSTANCING HELPERS
  // =========================================================================
  const boxGeo = new T.BoxGeometry(1, 1, 1);
  const cylGeo = new T.CylinderGeometry(1, 1, 1, far ? 8 : 16);
  const hexGeo = new T.CylinderGeometry(1, 1, 1, 6);
  const coneGeo = new T.ConeGeometry(1, 1, far ? 8 : 14);
  const sphereGeo = new T.SphereGeometry(1, far ? 8 : 14, far ? 6 : 10);
  const crownGeo = new T.IcosahedronGeometry(1, far ? 0 : 1);
  const tileGeo = new T.CylinderGeometry(1, 1, 1, far ? 4 : 6);
  const leafGeo = hk.spray(1957, far ? 8 : 26);
  const upVec = v(0, 1, 0);
  const dummy = new T.Object3D();
  const instMap = new Map();
  const facetMap = new Map();

  function inst(p, g, m, x, y, z, sx, sy, sz, orient = 0) {
    const key = p.id + "/" + g.id + "/" + m.id;
    if (!instMap.has(key)) instMap.set(key, { p, g, m, mats: [] });
    dummy.position.set(x, y, z);
    dummy.scale.set(sx, sy, sz);
    if (typeof orient === "number") dummy.rotation.set(0, orient, 0);
    else dummy.quaternion.copy(orient);
    dummy.updateMatrix();
    instMap.get(key).mats.push(dummy.matrix.clone());
  }

  const box = (p, m, x, y, z, w, h, d, a = 0) => inst(p, boxGeo, m, x, y, z, w, h, d, a);
  const cyl = (p, m, x, y, z, r, h, a = 0) => inst(p, cylGeo, m, x, y, z, r, h, r, a);
  const hex = (p, m, x, y, z, r, h, a = 0) => inst(p, hexGeo, m, x, y, z, r, h, r, a);
  const ball = (p, m, x, y, z, rx, ry = rx, rz = rx) => inst(p, sphereGeo, m, x, y, z, rx, ry, rz);

  function beam(p, m, a, b, w, d = w, g = boxGeo) {
    const delta = b.clone().sub(a);
    const L = delta.length();
    if (L < 1e-4) return;
    const mid = a.clone().lerp(b, 0.5);
    const q = new T.Quaternion().setFromUnitVectors(upVec, delta.divideScalar(L));
    inst(p, g, m, mid.x, mid.y, mid.z, w, L, d, q);
  }

  function face(p, m, pts, uvs) {
    const key = p.id + "/" + m.id;
    if (!facetMap.has(key)) facetMap.set(key, { p, m, pos: [], uv: [], idx: [] });
    const o = facetMap.get(key);
    const base = o.pos.length / 3;
    for (const q of pts) o.pos.push(q.x, q.y, q.z);
    o.uv.push(...uvs);
    for (let i = 2; i < pts.length; i++) o.idx.push(base, base + i - 1, base + i);
  }

  function quad(p, m, a, b, c, d, u = 1, w = 1) {
    face(p, m, [a, b, c, d], [0, 0, u, 0, u, w, 0, w]);
  }

  function quad2(p, m, a, b, c, d, u = 1, w = 1) {
    quad(p, m, a, b, c, d, u, w);
    quad(p, m, d, c, b, a, u, w);
  }

  function surface(p, m, path, y, tile = 4) {
    const poly = path.map(([x, z]) => new T.Vector2(x, -z));
    for (const tri of T.ShapeUtils.triangulateShape(poly, [])) {
      const a = poly[tri[0]], b = poly[tri[1]], c = poly[tri[2]];
      if (b.clone().sub(a).cross(c.clone().sub(a)) < 0) tri.reverse();
      const q = tri.map(i => poly[i]);
      face(p, m, q.map(pt => v(pt.x, y, -pt.y)), q.flatMap(pt => [pt.x / tile, -pt.y / tile]));
    }
  }

  function slab(p, m, path, y0, y1, topMat = m, tile = 4) {
    surface(p, topMat, path, y1, tile);
    for (let i = 0; i < path.length; i++) {
      const [x0, z0] = path[i];
      const [x1, z1] = path[(i + 1) % path.length];
      const len = Math.hypot(x1 - x0, z1 - z0);
      quad2(p, m, v(x0, y0, z0), v(x1, y0, z1), v(x1, y1, z1), v(x0, y1, z0), len / tile, (y1 - y0) / tile);
    }
  }

  function frame(p, cx, cz, angle = 0) {
    const ca = Math.cos(angle), sa = Math.sin(angle);
    return {
      p, cx, cz, angle,
      pt: (u, y, d) => v(cx + u * ca + d * sa, y, cz - u * sa + d * ca),
      box: (m, u, y, d, w, h, dep) => box(p, m, cx + u * ca + d * sa, y, cz - u * sa + d * ca, w, h, dep, angle),
      cyl: (m, u, y, d, r, h) => cyl(p, m, cx + u * ca + d * sa, y, cz - u * sa + d * ca, r, h, angle),
    };
  }

  // Anchor collector passed into close/details.js so mapExterior and viewer mount identical Blender & detail sets
  const anchors = {
    standingArhats: [],
    seatedArhats: [],
    lions: [],
    cauldrons: [],
    dragons: [],
    chiwens: [],
    spires: [],
    plaques: [],
    bells: [],
    lanterns: [],
    murals: [],
    bonsais: [],
  };

  // Helper: concave-curved hexagonal glazed ceramic eave ring / pyramidal roof
  // Fixed CCW upward-facing winding so rich orange-gold ceramic tiles shine upward!
  function addHexRoof(p, cx, cz, yBase, rIn, rOut, hRise, lift, withCap, addBells = false) {
    const segs = 6;
    const rings = far ? 3 : 6;
    const verts = [];
    for (let k = 0; k <= rings; k++) {
      const t = k / rings; // 0 = outer eave tip, 1 = inner/apex
      const rr = lerp(rOut, rIn, t);
      const yConcave = yBase + hRise * Math.pow(t, 1.38);
      const cornerLift = lift * Math.pow(1 - t, 2.2);
      const ring = [];
      for (let i = 0; i < segs; i++) {
        const a = (i / segs) * TAU;
        ring.push(v(cx + rr * Math.cos(a), yConcave + cornerLift, cz + rr * Math.sin(a)));
      }
      verts.push(ring);
    }
    // Outer glazed amber tile slope (normals UP) & cream soffit underside (normals DOWN)
    for (let k = 0; k < rings; k++) {
      const r0 = verts[k], r1 = verts[k + 1];
      for (let i = 0; i < segs; i++) {
        const j = (i + 1) % segs;
        const wSpan = r0[i].distanceTo(r0[j]);
        // (r0[j], r0[i], r1[i], r1[j]) produces outward UP normal (+Y)
        quad(p, M.amberRoof, r0[j], r0[i], r1[i], r1[j], wSpan / 1.3, 0.55);
        const dOff = v(0, -0.15, 0);
        // Underside soffit faces DOWN (-Y)
        quad(p, M.eaveSoffit, r0[i].clone().add(dOff), r0[j].clone().add(dOff), r1[j].clone().add(dOff), r1[i].clone().add(dOff), 1, 1);
      }
    }
    const outer = verts[0], inner = verts[rings];
    for (let i = 0; i < segs; i++) {
      const j = (i + 1) % segs;
      const a0 = outer[i], a1 = outer[j];
      const b0 = a0.clone().add(v(0, -0.15, 0)), b1 = a1.clone().add(v(0, -0.15, 0));
      // Outward facing cream eave fascia rim
      quad(p, M.eaveSoffit, b1, b0, a0, a1, 1, 0.3);
      for (let k = 0; k < rings; k++) {
        beam(p, M.ridgeTrim, verts[k][i].clone().add(v(0, 0.05, 0)), verts[k + 1][i].clone().add(v(0, 0.05, 0)), 0.10, 0.10);
      }
      const dirOut = v(a0.x - cx, 0, a0.z - cz).normalize();
      const curlTip = a0.clone().addScaledVector(dirOut, 0.14).add(v(0, 0.22, 0));
      beam(p, M.ridgeTrim, a0.clone().add(v(0, 0.02, 0)), curlTip, 0.085, 0.085);
      if (addBells) {
        anchors.bells.push({ p, pos: a0.clone().add(v(0, -0.24, 0)) });
      }
      if (!far) {
        const ribs = Math.max(4, Math.round(a0.distanceTo(a1) / 0.42));
        for (let r = 1; r < ribs; r++) {
          const u = r / ribs;
          const pBot = a0.clone().lerp(a1, u).add(v(0, 0.03, 0));
          const pMid = verts[Math.floor(rings / 2)][i].clone().lerp(verts[Math.floor(rings / 2)][j], u).add(v(0, 0.03, 0));
          const pTop = inner[i].clone().lerp(inner[j], u).add(v(0, 0.03, 0));
          beam(p, M.ridgeTrim, pBot, pMid, 0.048, 0.048, tileGeo);
          beam(p, M.ridgeTrim, pMid, pTop, 0.044, 0.044, tileGeo);
        }
      }
    }
    if (withCap) {
      const apex = v(cx, yBase + hRise + 0.05, cz);
      for (let i = 0; i < segs; i++) {
        const j = (i + 1) % segs;
        face(p, M.amberRoof, [inner[j], inner[i], apex], [0, 0, 1, 0, 0.5, 1]);
      }
    }
  }

  // Helper: concave Chinese hip-and-gable (歇山) glazed tile roof for Samantabhadra & Manjusri Pavilions
  function addHipGableRoof(f, yBase, w, d, hRise, overhang = 1.15) {
    const hw = w / 2 + overhang, hd = d / 2 + overhang;
    const rw = w * 0.34;
    const steps = far ? 3 : 5;
    const lift = 0.42;

    function roofPt(sx, sz, t) {
      const rx = sx * lerp(hw, rw, t);
      const rz = sz * lerp(hd, 0, t);
      const y = yBase + hRise * Math.pow(t, 1.35) + lift * Math.pow(1 - t, 2.2) * (Math.abs(sx) * Math.abs(sz));
      return f.pt(rx, y, rz);
    }

    for (const sz of [-1, 1]) {
      for (let k = 0; k < steps; k++) {
        const t0 = k / steps, t1 = (k + 1) / steps;
        const a = roofPt(-1, sz, t0), b = roofPt(1, sz, t0);
        const c = roofPt(1, sz, t1), dd = roofPt(-1, sz, t1);
        if (sz > 0) {
          quad(f.p, M.amberRoof, a, b, c, dd, w / 1.4, 0.7);
          quad(f.p, M.eaveSoffit, dd.clone().add(v(0, -0.14, 0)), c.clone().add(v(0, -0.14, 0)), b.clone().add(v(0, -0.14, 0)), a.clone().add(v(0, -0.14, 0)), 1, 1);
        } else {
          quad(f.p, M.amberRoof, b, a, dd, c, w / 1.4, 0.7);
          quad(f.p, M.eaveSoffit, c.clone().add(v(0, -0.14, 0)), dd.clone().add(v(0, -0.14, 0)), a.clone().add(v(0, -0.14, 0)), b.clone().add(v(0, -0.14, 0)), 1, 1);
        }
      }
    }
    for (const sx of [-1, 1]) {
      for (let k = 0; k < steps; k++) {
        const t0 = k / steps, t1 = (k + 1) / steps;
        const a = roofPt(sx, -1, t0), b = roofPt(sx, 1, t0);
        const c = roofPt(sx, 1, t1), dd = roofPt(sx, -1, t1);
        if (sx > 0) {
          quad(f.p, M.amberRoof, b, a, dd, c, d / 1.4, 0.7);
          quad(f.p, M.eaveSoffit, c.clone().add(v(0, -0.14, 0)), dd.clone().add(v(0, -0.14, 0)), a.clone().add(v(0, -0.14, 0)), b.clone().add(v(0, -0.14, 0)), 1, 1);
        } else {
          quad(f.p, M.amberRoof, a, b, c, dd, d / 1.4, 0.7);
          quad(f.p, M.eaveSoffit, dd.clone().add(v(0, -0.14, 0)), c.clone().add(v(0, -0.14, 0)), b.clone().add(v(0, -0.14, 0)), a.clone().add(v(0, -0.14, 0)), 1, 1);
        }
      }
      const gA = f.pt(sx * rw, yBase + hRise * 0.54, -d * 0.24);
      const gB = f.pt(sx * rw, yBase + hRise * 0.54, d * 0.24);
      const gC = f.pt(sx * rw, yBase + hRise, 0);
      face(f.p, M.vermilion, sx > 0 ? [gB, gA, gC] : [gA, gB, gC], [0, 0, 1, 0, 0.5, 1]);
    }
    const rL = f.pt(-rw, yBase + hRise + 0.10, 0);
    const rR = f.pt(rw, yBase + hRise + 0.10, 0);
    beam(f.p, M.ridgeTrim, rL, rR, 0.20, 0.22);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const corner = roofPt(sx, sz, 0).add(v(0, 0.08, 0));
        const mid = roofPt(sx, sz, 0.5).add(v(0, 0.08, 0));
        const top = roofPt(sx, sz, 1).add(v(0, 0.08, 0));
        beam(f.p, M.ridgeTrim, corner, mid, 0.12, 0.12);
        beam(f.p, M.ridgeTrim, mid, top, 0.12, 0.12);
        const outTip = f.pt(sx * (hw + 0.26), yBase + lift + 0.34, sz * (hd + 0.26));
        beam(f.p, M.ridgeTrim, corner, outTip, 0.10, 0.10);
      }
    }
    anchors.chiwens.push({ p: f.p, pos: rL.clone().add(v(0, 0.04, 0)), scale: 0.72, rot: f.angle + PI, mat: M.ridgeTrim });
    anchors.chiwens.push({ p: f.p, pos: rR.clone().add(v(0, 0.04, 0)), scale: 0.72, rot: f.angle, mat: M.ridgeTrim });
  }

  // =========================================================================
  // 1. STEPPED MOUNTAIN TERRAIN PLINTH & WINDING ARHAT STAIRCASE
  //    (All foundations strictly y >= 0; East slope carefully contoured BELOW
  //     the Lower Vegetarian Canteen & all 5 winding staircase flights!)
  // =========================================================================
  function addSlopeSkirt(polyTop, yTop, polyBot, yBot, m) {
    const n = polyTop.length;
    for (let i = 0; i < n; i++) {
      const j = (i + 1) % n;
      const a = v(polyBot[i][0], yBot, polyBot[i][1]);
      const b = v(polyBot[j][0], yBot, polyBot[j][1]);
      const c = v(polyTop[j][0], yTop, polyTop[j][1]);
      const d = v(polyTop[i][0], yTop, polyTop[i][1]);
      const len = a.distanceTo(b);
      // Winding outward UP/OUT so sunlit slopes illuminate naturally
      quad(gTerrain, m, b, a, d, c, len / 6, Math.max(1, (yTop - yBot) / 4));
    }
  }

  // Main courtyard terrace footprint (y = PLAZA_Y = 12.0 m) — stops at x <= 19.2 on north-east so Canteen sits exposed below!
  const terraceOuter = [
    [-26.5, -45.5], [16.8, -45.5], [17.8, -23.0], [21.5, 4.0],
    [22.2, 33.5], [17.5, 42.5], [-17.5, 42.5], [-26.8, 32.5], [-26.5, -18.0]
  ];
  // Mid retaining wall foot (y = 7.4 m on West/South/North, drops smoothly toward East Canteen apron)
  const terraceFoot = [
    [-29.5, -48.0], [20.0, -48.0], [20.5, -23.5], [24.2, 4.5],
    [25.0, 34.5], [19.8, 43.8], [-19.8, 43.8], [-29.8, 33.5], [-29.5, -19.0]
  ];
  // Broad lush wooded mountainside skirt (y = 0.0 m at outer edges, stays strictly clear of Po Fook Shan z <= 46.2)
  const hillBase = [
    [-36.5, -54.8], [36.0, -54.8], [52.0, -24.0], [53.5, 19.5],
    [29.0, 45.8], [-26.8, 45.8], [-37.2, 35.2], [-36.5, -21.0]
  ];

  // Solid base ground pad at y = 0.02 m
  surface(gTerrain, M.hillSlope, hillBase, 0.02, 10);

  // Build contoured east-sloping mountainside shelves strictly BEHIND/BELOW each stair flight:
  // Flight 1 (y=0.10..2.55) climbs over hillBase (y=0.02) up to L1 atop eastStep1 (y=2.10);
  // Flight 2 (y=2.55..5.10) climbs over eastStep1 (y=2.10) up to L2 atop eastStep2 (y=4.50);
  // Flight 3 (y=5.10..7.60) climbs over eastStep2 (y=4.50) up to L3 atop eastStep3 (y=7.00);
  // Flights 4 & 5 (y=7.60..12.0) climb cleanly over eastStep3 & retaining slope up to PLAZA_Y!
  const eastStep1 = [
    [22.0, -48.0], [49.0, -23.0], [46.5, 2.0], [41.5, 5.5],
    [27.0, 44.0], [21.0, 34.0], [20.5, -23.0]
  ];
  const eastStep2 = [
    [21.5, -47.5], [45.0, -24.5], [43.5, -14.5], [34.0, -5.0],
    [25.5, 3.5], [23.5, 34.0], [20.5, 33.0], [20.0, -23.0]
  ];
  const eastStep3 = [
    [20.5, -47.0], [34.5, -27.5], [42.0, -18.5], [28.5, -18.5],
    [27.5, 5.0], [23.8, 22.0], [20.0, 22.0], [19.5, -23.0]
  ];
  slab(gTerrain, M.hillSlope, eastStep1, 0.0, 2.1, M.hillSlope, 8);
  slab(gTerrain, M.hillSlope, eastStep2, 2.0, 4.5, M.hillSlope, 8);
  slab(gTerrain, M.retainWall, eastStep3, 4.4, 7.0, M.hillSlope, 8);

  // Sloped wooded skirts around West, South & North flanks from y=0 up to mid-retaining toe y=7.2 m
  const westSouthToe = [
    [-35.5, -54.0], [-29.5, -48.0], [-29.5, -19.0], [-29.8, 33.5], [-19.8, 43.8], [19.8, 43.8], [25.0, 34.5]
  ];
  const westSouthBase = [
    [-36.5, -54.8], [-36.5, -21.0], [-37.2, 35.2], [-26.8, 45.8], [29.0, 45.8]
  ];
  // Clean sloped green embankments wrapping South & West edges from y=0 to y=7.2 m
  const fullToe = [
    [-29.5, -48.0], [20.0, -48.0], [20.5, -23.5], [24.2, 4.5],
    [25.0, 34.5], [19.8, 43.8], [-19.8, 43.8], [-29.8, 33.5], [-29.5, -19.0]
  ];
  const fullBase9 = [
    [-36.5, -54.8], [34.0, -54.8], [32.0, -26.0], [30.5, 5.0],
    [29.0, 35.5], [25.5, 45.8], [-26.8, 45.8], [-37.2, 35.2], [-36.5, -21.0]
  ];
  addSlopeSkirt(fullToe, 7.2, fullBase9, 0.0, M.hillSlope);
  // Steep masonry retaining wall from y=7.2 m up to PLAZA_Y=12.0 m
  addSlopeSkirt(terraceOuter, PLAZA_Y - 0.12, fullToe, 7.2, M.retainWall);

  // Main open-air monastery courtyard terrace at y = PLAZA_Y (12.0 m)
  slab(gTerrain, M.retainWall, terraceOuter, PLAZA_Y - 1.2, PLAZA_Y, M.plazaTile, 4);

  // Elevated wooded mountain backdrop ridge rising behind Man Fat Din (z = -45.5 .. -54.8)
  const ridgeTop = [[-26.5, -53.2], [24.5, -53.2], [19.5, -47.6], [-23.5, -47.6]];
  const ridgeFoot = [[-32.5, -54.6], [31.0, -54.6], [20.5, -45.4], [-26.8, -45.4]];
  surface(gTerrain, M.hillSlope, ridgeTop, 18.2, 8);
  addSlopeSkirt(ridgeTop, 18.2, ridgeFoot, PLAZA_Y - 0.1, M.hillSlope);

  // Terrace edge red safety parapet walls & white-capped balustrade along South edge
  const southRailPts = [[-22.0, 42.1], [-17.4, 42.2], [17.4, 42.2], [22.0, 33.5]];
  for (let i = 0; i < southRailPts.length - 1; i++) {
    const [x0, z0] = southRailPts[i], [x1, z1] = southRailPts[i + 1];
    const p0 = v(x0, PLAZA_Y + 0.48, z0), p1 = v(x1, PLAZA_Y + 0.48, z1);
    beam(gTerrain, M.redCurb, p0, p1, 0.26, 0.96);
    beam(gTerrain, M.graniteLight, p0.clone().add(v(0, 0.52, 0)), p1.clone().add(v(0, 0.52, 0)), 0.32, 0.10);
  }
  for (let bx = -7.2; bx <= 6.8; bx += 1.4) {
    box(gTerrain, M.whitePlaster, bx, PLAZA_Y + 0.55, 42.1, 0.14, 0.95, 0.14);
  }
  box(gTerrain, M.whitePlaster, -0.2, PLAZA_Y + 1.05, 42.1, 15.2, 0.12, 0.22);

  // Lower-level Vegetarian Canteen apron terrace at y = 7.4 m along East hillside (fully exposed, canteen.jpg!)
  slab(gTerrain, M.retainWall, [[17.5, -22.5], [28.2, -22.5], [28.2, 4.5], [18.5, 4.5]], 4.6, 7.4, M.concrete, 4);

  // Helper: stepped hillside stair flight with flanking vermilion-red Arhat pedestals & galvanized pipe rails
  // Clamps all masonry foundations strictly to y >= 0.0 so lowest point is never negative!
  function addStairFlight(p0, p1, width, arhatCount, sideMask = 3) {
    const dx = p1.x - p0.x, dy = p1.y - p0.y, dz = p1.z - p0.z;
    const horiz = Math.hypot(dx, dz);
    const yaw = Math.atan2(dx, dz);
    const nx = Math.cos(yaw), nz = -Math.sin(yaw);
    const nSteps = far ? Math.max(4, Math.round(horiz / 1.4)) : Math.max(9, Math.round(horiz / 0.50));
    const stepD = horiz / nSteps;
    const stepH = dy / nSteps;

    for (let i = 0; i < nSteps; i++) {
      const t = (i + 0.5) / nSteps;
      const sx = lerp(p0.x, p1.x, t);
      const sy = lerp(p0.y, p1.y, t);
      const sz = lerp(p0.z, p1.z, t);
      const bot = Math.max(0.0, sy - 1.65);
      const hSub = Math.max(0.24, sy - bot);
      box(gTerrain, M.retainWall, sx, bot + hSub * 0.5, sz, width + 1.4, hSub, stepD + 0.14, yaw);
      box(gTerrain, M.granite, sx, sy - stepH * 0.35, sz, width, Math.abs(stepH) + 0.22, stepD + 0.08, yaw);
    }

    const sides = sideMask === 3 ? [-1, 1] : sideMask === 1 ? [-1] : [1];
    for (const s of sides) {
      const off = s * (width * 0.5 + 0.58);
      const rOff = s * (width * 0.5 + 0.12);
      const rA = v(p0.x + nx * rOff, p0.y + 0.96, p0.z + nz * rOff);
      const rB = v(p1.x + nx * rOff, p1.y + 0.96, p1.z + nz * rOff);
      beam(gTerrain, M.steelRail, rA, rB, 0.055, 0.055, cylGeo);
      const posts = far ? 2 : Math.max(3, Math.round(horiz / 2.8));
      for (let k = 0; k <= posts; k++) {
        const u = k / posts;
        cyl(gTerrain, M.steelRail, lerp(p0.x, p1.x, u) + nx * rOff, lerp(p0.y, p1.y, u) + 0.48, lerp(p0.z, p1.z, u) + nz * rOff, 0.032, 0.96);
      }
      const pedSegs = Math.max(2, arhatCount);
      for (let k = 0; k < pedSegs; k++) {
        const u = (k + 0.5) / pedSegs;
        const px = lerp(p0.x, p1.x, u) + nx * off;
        const py = lerp(p0.y, p1.y, u);
        const pz = lerp(p0.z, p1.z, u) + nz * off;
        const pBot = Math.max(0.0, py - 0.12);
        const pTop = py + 0.90;
        box(gTerrain, M.redCurb, px, (pBot + pTop) * 0.5, pz, 1.04, pTop - pBot, horiz / pedSegs + 0.16, yaw);
        const faceRot = yaw + (s > 0 ? -PI / 2 : PI / 2);
        if (far) {
          cyl(gTerrain, M.gold, px, pTop + 0.56, pz, 0.24, 1.12);
          ball(gTerrain, M.gold, px, pTop + 1.22, pz, 0.17);
        } else {
          anchors.seatedArhats.push({ p: gTerrain, pos: v(px, pTop, pz), scale: 0.98, rot: faceRot });
        }
      }
    }
  }

  // Main East Winding Arhat Staircase (ALL 5 zigzag flights fully visible atop stepped green hillside!)
  const L0 = v(48.8, 0.10, 15.2);
  const L1 = v(44.5, 2.55, 3.2);
  const L2 = v(35.0, 5.10, -4.5);
  const L3 = v(42.5, 7.60, -16.8);
  const L4 = v(31.5, 10.05, -27.0);
  const L5 = v(16.8, PLAZA_Y, -34.0);

  for (const [lp, rad] of [[L0, 2.5], [L1, 2.4], [L2, 2.3], [L3, 2.4], [L4, 2.2], [L5, 2.3]]) {
    const b0 = Math.max(0.0, lp.y - 2.6);
    const bh = Math.max(0.18, lp.y - b0);
    box(gTerrain, M.retainWall, lp.x, b0 + bh * 0.5, lp.z, rad * 2, bh, rad * 2);
    box(gTerrain, M.granite, lp.x, lp.y + 0.05, lp.z, rad * 2 - 0.1, 0.12, rad * 2 - 0.1);
  }
  // Seated golden Guanyin/Buddha centerpiece with trimmed low hedge placed neatly outside the NNE outer turn of Landing L1 (stairs-west.jpg)
  box(gTerrain, M.redCurb, L1.x + 2.1, L1.y + 0.45, L1.z - 1.5, 1.8, 0.9, 1.6);
  box(gPlanting, M.foliage[1], L1.x + 2.8, L1.y + 0.52, L1.z - 2.4, 2.2, 0.95, 0.60);
  if (!far) anchors.seatedArhats.push({ p: gTerrain, pos: v(L1.x + 2.1, L1.y + 0.90, L1.z - 1.5), scale: 1.25, rot: -2.2 });

  addStairFlight(L0, L1, 2.6, 5, 3);
  addStairFlight(L1, L2, 2.5, 5, 3);
  addStairFlight(L2, L3, 2.5, 5, 3);
  addStairFlight(L3, L4, 2.4, 5, 3);
  addStairFlight(L4, L5, 2.4, 5, 3);

  // East Arrival Promenade along Man Fat Din's East Wall (hall-east.jpg)
  box(gTerrain, M.retainWall, 13.8, PLAZA_Y - 1.2, -33.5, 5.8, 2.4, 21.0);
  box(gTerrain, M.pinkTile, 13.8, PLAZA_Y + 0.02, -33.5, 5.6, 0.08, 20.6);
  beam(gTerrain, M.vermilionDark, v(16.4, PLAZA_Y + 1.05, -43.0), v(16.4, PLAZA_Y + 1.05, -23.5), 0.08, 0.08);
  for (let rz = -42.5; rz <= -24.0; rz += 2.3) {
    cyl(gTerrain, M.vermilionDark, 16.4, PLAZA_Y + 0.52, rz, 0.035, 1.05);
  }

  // Upper Northeast Tai Sui Red-Walled Stair Corridor (taisuicorridor.jpg) with solid grounded hillside masonry base
  slab(gTerrain, M.retainWall, [[14.5, -40.5], [31.5, -49.5], [27.5, -53.2], [13.5, -44.2]], 0.0, PLAZA_Y, M.retainWall, 6);
  addStairFlight(v(16.8, PLAZA_Y, -41.8), v(28.5, PLAZA_Y + 3.4, -50.8), 2.2, 4, 3);

  // West Approach Staircase & Iconic Golden '萬佛寺' Arch Gate (pagoda-02.jpg, pagoda-west.jpg)
  const W0 = v(-33.5, 4.4, 29.8);
  const W1 = v(-19.5, PLAZA_Y, 26.8);
  box(gTerrain, M.retainWall, W0.x, 2.2, W0.z, 4.4, 4.4, 4.4);
  addStairFlight(W0, W1, 2.5, 4, 3);

  // Golden Curved Arch Gate '萬佛寺' cleanly placed in open gap framing the 9-Storey Pagoda!
  const gateF = frame(gWings, -17.6, 26.5, 1.48); // faces ENE toward Pagoda
  gateF.cyl(M.gold, -1.65, PLAZA_Y + 1.95, 0, 0.11, 3.9);
  gateF.cyl(M.gold, 1.65, PLAZA_Y + 1.95, 0, 0.11, 3.9);
  for (let i = 0; i < 8; i++) {
    const t0 = i / 8, t1 = (i + 1) / 8;
    const u0 = lerp(-1.78, 1.78, t0), u1 = lerp(-1.78, 1.78, t1);
    const y0 = PLAZA_Y + 3.55 + 0.62 * Math.sin(t0 * PI);
    const y1 = PLAZA_Y + 3.55 + 0.62 * Math.sin(t1 * PI);
    beam(gWings, M.gold, gateF.pt(u0, y0, 0), gateF.pt(u1, y1, 0), 0.14, 0.68);
  }
  for (const s of [-1, 1]) {
    const gp = gateF.pt(s * 1.55, PLAZA_Y, 0);
    const gf = frame(gWings, gp.x, gp.z, gateF.angle + s * 0.65);
    gf.box(M.gold, -s * 0.65, PLAZA_Y + 0.45, 0, 1.25, 0.08, 0.06);
    gf.box(M.gold, -s * 0.65, PLAZA_Y + 1.55, 0, 1.25, 0.07, 0.06);
    for (let p = 0; p < 5; p++) {
      gf.cyl(M.gold, -s * (0.18 + p * 0.24), PLAZA_Y + 1.12, 0, 0.025, 2.05);
    }
  }
  anchors.plaques.push({
    p: gWings, f: gateF, u: 0, y: PLAZA_Y + 4.10, d: 0.06, w: 3.15, h: 0.62,
    text: "萬佛寺", reverse: true, bg: "#e2b84c", fg: "#281e12", border: "#9e7420", doubleSide: true,
  });

  // =========================================================================
  // 2. ICONIC 9-STOREY HEXAGONAL TEN THOUSAND BUDDHAS PAGODA (萬佛塔)
  //    OSM way/1187508634, centered at [0.56, 24.20], base y = PLAZA_Y (12.0 m)
  // =========================================================================
  const pagX = 0.56, pagZ = 24.20;
  const floorHeights = [2.88, 2.02, 1.92, 1.82, 1.72, 1.64, 1.56, 1.48, 1.40];
  let curY = PLAZA_Y;

  hex(gPagoda, M.redCurb, pagX, PLAZA_Y + 0.16, pagZ, 3.25, 0.32, PI / 6);

  for (let fl = 0; fl < 9; fl++) {
    const hFl = floorHeights[fl];
    const t = fl / 8;
    const rWall = lerp(2.68, 1.66, t);
    const rEaveOut = rWall + lerp(1.08, 0.72, t);
    const eaveRise = lerp(0.58, 0.42, t);
    const lift = lerp(0.32, 0.24, t);

    hex(gPagoda, M.redBrick, pagX, curY + hFl * 0.5, pagZ, rWall, hFl, PI / 6);

    if (fl === 0) {
      const flatDist = rWall * Math.cos(PI / 6);
      const entF = frame(gPagoda, pagX, pagZ + flatDist, 0);
      // Recessed open arched sanctuary portal projecting slightly forward so interior seated golden Buddha is genuinely visible!
      entF.box(M.nicheDark, 0, curY + 1.15, 0.04, 1.34, 2.26, 0.08);
      entF.box(M.vermilionDark, 0, curY + 0.36, 0.24, 0.78, 0.72, 0.42);
      if (!far) {
        anchors.seatedArhats.push({ p: gPagoda, pos: entF.pt(0, curY + 0.72, 0.26), scale: 0.60, rot: 0 });
      }
      entF.box(M.graniteLight, -0.74, curY + 1.15, 0.26, 0.16, 2.30, 0.56);
      entF.box(M.graniteLight, 0.74, curY + 1.15, 0.26, 0.16, 2.30, 0.56);
      entF.box(M.graniteLight, 0, curY + 2.26, 0.26, 1.64, 0.16, 0.56);
      for (const s of [-1, 1]) {
        entF.box(M.redCurb, s * 1.48, curY + 0.58, 1.05, 0.88, 1.16, 2.15);
        entF.box(M.gold, s * 1.48, curY + 1.18, 1.05, 0.92, 0.06, 2.20);
        if (far) {
          entF.box(M.gold, s * 1.48, curY + 1.65, 1.45, 0.52, 0.92, 0.75);
        } else {
          anchors.lions.push({ p: gPagoda, pos: entF.pt(s * 1.48, curY + 1.21, 1.45), scale: 0.82, rot: s * 0.25 });
        }
        entF.box(M.blackIron, s * 0.95, curY + 1.25, 0.32, 0.28, 2.15, 0.08);
      }
      anchors.plaques.push({
        p: gPagoda, f: entF, u: 0, y: curY + 2.54, d: 0.32, w: 1.08, h: 0.34,
        text: "萬佛塔", reverse: true, bg: "#1a1816", fg: "#f3c742", border: "#d8a832",
      });
      for (const faceIdx of [1, 2, 3, 4, 5]) {
        const ang = faceIdx * (TAU / 6);
        const fx = pagX + Math.sin(ang) * (flatDist + 0.95);
        const fz = pagZ + Math.cos(ang) * (flatDist + 0.95);
        const pf = frame(gPagoda, fx, fz, ang);
        pf.box(M.redCurb, 0, curY + 0.36, 0, 2.45, 0.72, 1.35);
        for (const u of [-0.72, 0.72]) {
          if (far) {
            pf.cyl(M.gold, u, curY + 1.18, 0.12, 0.22, 0.92);
          } else {
            anchors.seatedArhats.push({ p: gPagoda, pos: pf.pt(u, curY + 0.72, 0.12), scale: 0.92, rot: ang });
          }
        }
      }
    } else {
      const flatDist = rWall * Math.cos(PI / 6);
      const nw = lerp(0.76, 0.52, t);
      const nh = hFl * 0.56;
      for (let faceIdx = 0; faceIdx < 6; faceIdx++) {
        const ang = faceIdx * (TAU / 6);
        const nx = Math.sin(ang), nz = Math.cos(ang);
        const nf = frame(gPagoda, pagX + nx * flatDist, pagZ + nz * flatDist, ang);
        nf.box(M.nicheDark, 0, curY + hFl * 0.42, 0.02, nw, nh, 0.18);
        nf.box(M.gold, 0, curY + hFl * 0.14, 0.12, nw + 0.12, 0.09, 0.24);
        if (far) {
          nf.cyl(M.brightGold, 0, curY + hFl * 0.38, 0.11, nw * 0.28, nh * 0.58);
        } else {
          anchors.seatedArhats.push({
            p: gPagoda,
            pos: nf.pt(0, curY + hFl * 0.18, 0.11),
            scale: lerp(0.46, 0.32, t),
            rot: ang,
          });
        }
      }
    }

    const eaveY = curY + hFl - 0.18;
    addHexRoof(gPagoda, pagX, pagZ, eaveY, rWall * 0.94, rEaveOut, eaveRise, lift, fl === 8, !far);
    curY += hFl;
  }

  const capY = curY + 0.48;
  hex(gPagoda, M.vermilion, pagX, capY + 0.52, pagZ, 0.98, 1.04, PI / 6);
  hex(gPagoda, M.vermilionDark, pagX, capY + 1.18, pagZ, 0.68, 0.28, PI / 6);
  hex(gPagoda, M.vermilion, pagX, capY + 1.56, pagZ, 0.86, 0.48, PI / 6);
  hex(gPagoda, M.vermilionDark, pagX, capY + 1.94, pagZ, 0.48, 0.28, PI / 6);
  const spireBaseY = capY + 2.08;
  if (far) {
    inst(gPagoda, coneGeo, M.brightGold, pagX, spireBaseY + 1.72, pagZ, 0.24, 3.45, 0.24);
  } else {
    anchors.spires.push({ p: gPagoda, pos: v(pagX, spireBaseY, pagZ), scale: 1.0 });
  }

  // =========================================================================
  // 3. MAIN TEMPLE BUILDING — TEN THOUSAND BUDDHAS HALL (萬佛殿, OSM way/329019991)
  // =========================================================================
  const hallX = 0.72, hallZ = -35.22;
  const hallW = 19.0, hallD = 16.2;
  const hallF = frame(gMain, hallX, hallZ, 0);
  const floorY = PLAZA_Y + 0.86;

  hallF.box(M.granite, 0, PLAZA_Y + 0.43, 0, hallW, 0.86, hallD);
  for (let s = 0; s < 4; s++) {
    const sy = PLAZA_Y + (s + 0.5) * (0.86 / 4);
    const sz = hallD / 2 + 1.55 - s * 0.42;
    hallF.box(M.graniteLight, 0, sy, sz, 6.2, 0.22, 0.46);
  }

  for (const side of [-1, 1]) {
    hallF.box(M.graniteLight, side * 6.25, floorY + 0.52, hallD / 2 - 0.16, 6.1, 0.92, 0.24);
    hallF.box(M.granite, side * 6.25, floorY + 1.02, hallD / 2 - 0.16, 6.2, 0.12, 0.30);
    hallF.box(M.graniteLight, side * 3.22, PLAZA_Y + 0.92, hallD / 2 + 0.72, 0.28, 1.15, 1.85);
    if (far) {
      hallF.box(M.gold, side * 3.72, PLAZA_Y + 0.75, hallD / 2 + 1.45, 0.72, 1.50, 0.92);
    } else {
      anchors.lions.push({ p: gMain, pos: hallF.pt(side * 3.72, PLAZA_Y, hallD / 2 + 1.45), scale: 1.04, rot: 0 });
      for (const pu of [3.22, 6.25, 9.20]) {
        anchors.lions.push({ p: gMain, pos: hallF.pt(side * pu, floorY + 1.08, hallD / 2 - 0.16), scale: 0.34, rot: 0 });
      }
      anchors.bonsais.push({ p: gPlanting, pos: hallF.pt(side * 5.2, PLAZA_Y, hallD / 2 + 1.25), scale: 1.35 });
      anchors.bonsais.push({ p: gPlanting, pos: hallF.pt(side * 7.4, PLAZA_Y, hallD / 2 + 1.15), scale: 1.15 });
    }
  }

  const encZ = -1.15, encD = hallD - 2.3;
  hallF.box(M.vermilion, 0, floorY + 5.35, -hallD / 2 + 0.28, hallW, 10.7, 0.56);
  hallF.box(M.vermilion, -hallW / 2 + 0.28, floorY + 5.35, encZ, 0.56, 10.7, encD);
  hallF.box(M.vermilion, hallW / 2 - 0.28, floorY + 5.35, encZ, 0.56, 10.7, encD);
  hallF.box(M.concrete, 0, floorY + 10.55, encZ, hallW - 0.8, 0.42, encD - 0.6);
  hallF.box(M.vermilionDark, 0, floorY + 10.82, -hallD / 2 + 0.28, hallW + 0.2, 0.36, 0.62);
  hallF.box(M.vermilionDark, -hallW / 2 + 0.28, floorY + 10.82, encZ, 0.62, 0.36, encD);
  hallF.box(M.vermilionDark, hallW / 2 - 0.28, floorY + 10.82, encZ, 0.62, 0.36, encD);

  const frontWallZ = hallD / 2 - 2.35;
  hallF.box(M.vermilionDark, -7.85, floorY + 2.15, frontWallZ, 3.2, 4.3, 0.42);
  hallF.box(M.vermilionDark, -3.55, floorY + 2.15, frontWallZ, 1.4, 4.3, 0.42);
  hallF.box(M.vermilionDark, 3.55, floorY + 2.15, frontWallZ, 1.4, 4.3, 0.42);
  hallF.box(M.vermilionDark, 7.85, floorY + 2.15, frontWallZ, 3.2, 4.3, 0.42);
  hallF.box(M.vermilionDark, 0, floorY + 4.15, frontWallZ, hallW, 0.85, 0.48);

  hallF.box(M.creamWall, 0, floorY + 0.04, encZ, hallW - 1.1, 0.08, encD - 0.8);
  hallF.box(M.vermilionDark, 0, floorY + 0.72, -3.2, 6.8, 1.44, 2.2);
  hallF.box(M.gold, 0, floorY + 1.50, -3.2, 7.0, 0.16, 2.35);
  hallF.cyl(M.brightGold, 0, floorY + 2.55, -3.2, 0.72, 1.65);
  ball(gMain, M.brightGold, hallX, floorY + 3.62, hallZ - 3.2, 0.42, 0.48, 0.42);
  for (const ax of [-3.1, -1.6, 1.6, 3.1]) {
    hallF.cyl(M.vermilion, ax, floorY + 2.65, -2.0, 0.14, 5.2);
  }
  hallF.box(M.gold, 0, floorY + 4.95, -2.0, 7.2, 0.42, 0.42);

  for (const cx of [-9.1, -6.1, -3.25, 3.25, 6.1, 9.1]) {
    hallF.cyl(M.vermilion, cx, floorY + 2.05, hallD / 2 - 0.18, 0.24, 4.1);
    hallF.cyl(M.graniteLight, cx, floorY + 0.16, hallD / 2 - 0.18, 0.34, 0.32);
  }
  hallF.box(M.eaveSoffit, 0, floorY + 4.25, hallD / 2 - 1.15, hallW + 0.6, 0.24, 2.55);
  hallF.box(M.frieze, 0, floorY + 4.48, hallD / 2 + 0.16, hallW + 0.85, 0.82, 0.26);
  hallF.box(M.amberRoof, 0, floorY + 4.94, hallD / 2 + 0.32, hallW + 1.0, 0.22, 0.58);

  const pedCenterY = floorY + 7.82;
  const pedH = 5.95;
  hallF.box(M.vermilion, 0, pedCenterY, hallD / 2 - 0.35, hallW, pedH, 0.72);
  hallF.box(M.vermilionDark, 0, floorY + 10.88, hallD / 2 - 0.12, hallW + 0.6, 0.30, 1.05);
  ball(gMain, M.brightGold, hallX, floorY + 10.32, hallZ + hallD / 2 + 0.14, 0.46, 0.46, 0.22);
  inst(gMain, coneGeo, M.brightGold, hallX, floorY + 11.35, hallZ + hallD / 2 + 0.05, 0.26, 0.72, 0.16);

  if (far) {
    const bf = hallF.pt(0, pedCenterY, hallD / 2 + 0.04);
    const pGeo = new T.PlaneGeometry(hallW - 0.4, pedH - 0.2);
    const bm = new T.Mesh(pGeo, M.hallBanner);
    bm.position.copy(bf);
    gMain.add(bm);
  } else {
    anchors.dragons.push({ p: gMain, pos: hallF.pt(-4.85, pedCenterY + 0.22, hallD / 2 + 0.12), sx: 1.08, sy: 1.08, sz: 1.08 });
    anchors.dragons.push({ p: gMain, pos: hallF.pt(4.85, pedCenterY + 0.22, hallD / 2 + 0.12), sx: -1.08, sy: 1.08, sz: 1.08 });
    anchors.plaques.push({
      p: gMain, f: hallF, u: 0, y: pedCenterY - 0.05, d: hallD / 2 + 0.06, w: 2.35, h: 4.10,
      text: "萬佛", vertical: true, bg: "#cc2329", fg: "#f6cf46", border: "#cc2329", frameless: true,
    });
  }

  anchors.plaques.push(
    { p: gMain, f: hallF, u: 0, y: floorY + 3.68, d: frontWallZ + 0.28, w: 3.15, h: 0.76, text: "萬佛殿", reverse: true, bg: "#1a1715", fg: "#f3c742", border: "#d8a832" },
    { p: gMain, f: hallF, u: -6.35, y: floorY + 3.68, d: frontWallZ + 0.28, w: 2.65, h: 0.68, text: "法海慈航", reverse: true, bg: "#1a1715", fg: "#f3c742", border: "#d8a832" },
    { p: gMain, f: hallF, u: 6.35, y: floorY + 3.68, d: frontWallZ + 0.28, w: 2.65, h: 0.68, text: "功德無量", reverse: true, bg: "#1a1715", fg: "#f3c742", border: "#d8a832" }
  );

  // EAST SIDE WALL OF MAN FAT DIN: shifted cleanly south of annex so all 6 characters '南無阿彌陀佛' read unobstructed!
  const eastF = frame(gMain, hallX + hallW / 2 + 0.04, hallZ + 0.45, PI / 2);
  eastF.box(M.redCurb, 0, PLAZA_Y + 0.44, 0.62, 12.6, 0.88, 1.24);
  for (let i = 0; i < 6; i++) {
    const eu = lerp(-5.2, 5.2, i / 5);
    if (far) {
      eastF.cyl(M.gold, eu, PLAZA_Y + 1.35, 0.65, 0.26, 0.95);
    } else {
      anchors.seatedArhats.push({ p: gMain, pos: eastF.pt(eu, PLAZA_Y + 0.88, 0.65), scale: 0.98, rot: PI / 2 });
    }
  }
  anchors.plaques.push(
    { p: gMain, f: eastF, u: 0, y: PLAZA_Y + 3.65, d: 0.08, w: 11.4, h: 1.95, text: "南無阿彌陀佛", reverse: false, bg: "#bf2028", fg: "#f4cb46", border: "#e8bc40" },
    { p: gMain, f: eastF, u: -4.25, y: PLAZA_Y + 7.55, d: 0.08, w: 0.80, h: 4.10, text: "開口便笑笑天下可笑之人", vertical: true, bg: "#b82028", fg: "#f4cb46", border: "#e8bc40" },
    { p: gMain, f: eastF, u: 4.25, y: PLAZA_Y + 7.55, d: 0.08, w: 0.80, h: 4.10, text: "大肚能容容天下難容之事", vertical: true, bg: "#b82028", fg: "#f4cb46", border: "#e8bc40" }
  );

  // Rear/flanking annex structures (way/1187508631 & way/1187508632) cleanly trimmed with pitched glazed roofs
  box(gMain, M.creamWall, 13.0, PLAZA_Y + 1.75, -43.0, 3.4, 3.5, 2.5);
  box(gMain, M.wingRoof, 13.0, PLAZA_Y + 3.65, -43.0, 4.0, 0.30, 3.0);
  box(gMain, M.vermilionDark, 13.0, PLAZA_Y + 1.15, -41.72, 1.15, 2.25, 0.08);
  box(gMain, M.creamWall, -14.1, PLAZA_Y + 1.75, -42.9, 6.9, 3.5, 2.25);
  box(gMain, M.wingRoof, -14.1, PLAZA_Y + 3.65, -42.9, 7.4, 0.32, 2.75);

  // =========================================================================
  // 4. CENTRAL HEXAGONAL SKANDA / GUANYIN PAVILION (韋馱亭／觀音亭, OSM way/1187508633)
  // =========================================================================
  const pavR = 4.35;
  hex(gPavilion, M.granite, 0, PLAZA_Y + 0.14, 0, pavR + 0.42, 0.28, PI / 6);
  hex(gPavilion, M.gold, 0, PLAZA_Y + 0.62, 0, 3.25, 0.72, PI / 6);
  hex(gPavilion, M.vermilionDark, 0, PLAZA_Y + 1.00, 0, 3.08, 0.12, PI / 6);

  for (let i = 0; i < 6; i++) {
    const a0 = (i / 6) * TAU;
    const a1 = ((i + 1) / 6) * TAU;
    const x0 = pavR * Math.cos(a0), z0 = pavR * Math.sin(a0);
    const x1 = pavR * Math.cos(a1), z1 = pavR * Math.sin(a1);
    cyl(gPavilion, M.vermilion, x0, PLAZA_Y + 2.32, z0, 0.21, 4.36);
    cyl(gPavilion, M.emerald, x0, PLAZA_Y + 0.28, z0, 0.32, 0.28);
    const mid = v((x0 + x1) * 0.5, PLAZA_Y + 4.18, (z0 + z1) * 0.5);
    const yaw = Math.atan2(x1 - x0, z1 - z0);
    box(gPavilion, M.frieze, mid.x, mid.y, mid.z, 0.26, 0.68, Math.hypot(x1 - x0, z1 - z0), yaw);
    if (!far) {
      const fx0 = (pavR + 0.24) * Math.cos(a0), fz0 = (pavR + 0.24) * Math.sin(a0);
      const fx1 = (pavR + 0.24) * Math.cos(a1), fz1 = (pavR + 0.24) * Math.sin(a1);
      beam(gPavilion, M.blackIron, v(fx0, PLAZA_Y + 1.15, fz0), v(fx1, PLAZA_Y + 1.15, fz1), 0.055, 0.055);
      beam(gPavilion, M.blackIron, v(fx0, PLAZA_Y + 0.38, fz0), v(fx1, PLAZA_Y + 0.38, fz1), 0.055, 0.055);
      for (let p = 0; p <= 6; p++) {
        const u = p / 6;
        const px = lerp(fx0, fx1, u), pz = lerp(fz0, fz1, u);
        cyl(gPavilion, M.blackIron, px, PLAZA_Y + 0.68, pz, 0.025, 0.96);
        ball(gPavilion, M.gold, px, PLAZA_Y + 1.22, pz, 0.042, 0.065, 0.042);
      }
    }
  }

  addHexRoof(gPavilion, 0, 0, PLAZA_Y + 4.46, 0.22, pavR + 1.45, 3.15, 0.44, true, false);
  if (far) {
    ball(gPavilion, M.ridgeTrim, 0, PLAZA_Y + 7.95, 0, 0.28, 0.42, 0.28);
  } else {
    anchors.spires.push({ p: gPavilion, pos: v(0, PLAZA_Y + 7.62, 0), scale: 0.36 });
  }

  const pavFlat = pavR * Math.cos(PI / 6);
  anchors.plaques.push(
    { p: gPavilion, f: frame(gPavilion, 0, -pavFlat, PI), u: 0, y: PLAZA_Y + 4.02, d: 0.22, w: 1.44, h: 0.52, text: "韋馱亭", reverse: true, bg: "#9e1c22", fg: "#f4cd46", border: "#e2b236" },
    { p: gPavilion, f: frame(gPavilion, 0, pavFlat, 0), u: 0, y: PLAZA_Y + 4.02, d: 0.22, w: 1.44, h: 0.52, text: "觀音亭", reverse: true, bg: "#9e1c22", fg: "#f4cd46", border: "#e2b236" }
  );

  // Sculpted back-to-back Heroic Sanctuary Statues inside Skanda / Guanyin Pavilion
  // Lotus rockery core + white floral halo screen
  cyl(gPavilion, M.whiteStatue, 0, PLAZA_Y + 1.25, 0, 1.55, 0.48);
  box(gPavilion, M.whiteStatue, 0, PLAZA_Y + 2.45, 0.05, 1.95, 2.35, 0.55);
  // North (-Z): Towering Golden Armored Skanda / Weituo (韋馱菩薩, skanda.jpg)
  cyl(gPavilion, M.brightGold, 0, PLAZA_Y + 2.08, -1.05, 0.52, 1.95);
  ball(gPavilion, M.brightGold, 0, PLAZA_Y + 3.16, -1.05, 0.58, 0.42, 0.36);
  for (const s of [-1, 1]) {
    beam(gPavilion, M.gold, v(s * 0.52, PLAZA_Y + 3.20, -1.05), v(s * 0.62, PLAZA_Y + 2.45, -1.25), 0.18, 0.18, cylGeo);
    beam(gPavilion, M.gold, v(s * 0.62, PLAZA_Y + 2.45, -1.25), v(s * 0.16, PLAZA_Y + 2.52, -1.48), 0.15, 0.15, cylGeo);
  }
  ball(gPavilion, M.brightGold, 0, PLAZA_Y + 3.82, -1.05, 0.28, 0.34, 0.28);
  inst(gPavilion, coneGeo, M.gold, 0, PLAZA_Y + 4.24, -1.05, 0.22, 0.44, 0.22);
  cyl(gPavilion, M.gold, 0, PLAZA_Y + 2.15, -1.56, 0.055, 1.75); // vajra pestle
  // South (+Z): Pure-White Seated Guanyin with emerald chest sash, golden face & crown (monastery-05.jpg)
  hex(gPavilion, M.pinkTile, 0, PLAZA_Y + 1.24, 1.05, 1.12, 0.36, PI / 6); // lotus throne
  ball(gPavilion, M.whiteStatue, 0, PLAZA_Y + 1.66, 1.08, 0.94, 0.48, 0.68); // crossed lotus legs
  cyl(gPavilion, M.whiteStatue, 0, PLAZA_Y + 2.45, 1.02, 0.48, 1.18);       // upright robed torso
  box(gPavilion, M.emerald, 0, PLAZA_Y + 2.52, 1.38, 0.38, 0.62, 0.16);     // emerald bodice sash (monastery-05.jpg)
  ball(gPavilion, M.whiteStatue, 0, PLAZA_Y + 2.98, 0.98, 0.52, 0.28, 0.36);// draped white shoulders
  ball(gPavilion, M.brightGold, 0, PLAZA_Y + 3.44, 1.06, 0.25, 0.31, 0.24); // serene golden face
  ball(gPavilion, M.whiteStatue, 0, PLAZA_Y + 3.48, 0.92, 0.32, 0.40, 0.28);// white cowl veil
  inst(gPavilion, coneGeo, M.gold, 0, PLAZA_Y + 3.86, 1.05, 0.18, 0.38, 0.18); // golden crown

  // Giant Courtyard Incense Cauldron on 3-stepped pink-terracotta circular pedestal (burner.jpg)
  const caulX = 0.55, caulZ = -16.2;
  cyl(gPavilion, M.pinkTile, caulX, PLAZA_Y + 0.10, caulZ, 3.25, 0.20);
  cyl(gPavilion, M.pinkTile, caulX, PLAZA_Y + 0.30, caulZ, 2.75, 0.20);
  cyl(gPavilion, M.pinkTile, caulX, PLAZA_Y + 0.50, caulZ, 2.25, 0.20);
  if (far) {
    cyl(gPavilion, M.bronze, caulX, PLAZA_Y + 1.55, caulZ, 1.05, 1.45);
    inst(gPavilion, coneGeo, M.bronzeDark, caulX, PLAZA_Y + 3.45, caulZ, 1.35, 0.65, 1.35);
  } else {
    anchors.cauldrons.push({ p: gPavilion, pos: v(caulX, PLAZA_Y + 0.60, caulZ), scale: 1.06, rot: 0 });
  }
  cyl(gPavilion, M.pinkTile, 0.55, PLAZA_Y + 0.14, 7.6, 1.15, 0.28);
  cyl(gSouthPavs, M.redCurb, -11.8, PLAZA_Y + 0.22, 29.2, 0.72, 0.44);
  if (far) {
    cyl(gPavilion, M.bronze, 0.55, PLAZA_Y + 1.12, 7.6, 0.64, 1.25);
    cyl(gSouthPavs, M.bronze, -11.8, PLAZA_Y + 1.18, 29.2, 0.58, 1.15);
  } else {
    anchors.cauldrons.push(
      { p: gPavilion, pos: v(0.55, PLAZA_Y + 0.28, 7.6), scale: 0.64, rot: PI / 4 },
      { p: gSouthPavs, pos: v(-11.8, PLAZA_Y + 0.44, 29.2), scale: 0.62, rot: -PI / 5 }
    );
  }

  // =========================================================================
  // 5. FLANKING COURTYARD ARHAT GALLERIES, 18-ARHATS CORRIDOR & VEGETARIAN CANTEEN
  // =========================================================================
  // A) West Northern Arhat Gallery (yellow wall, orange roof, 13 standing golden Arhats)
  box(gWings, M.yellowWall, -11.6, PLAZA_Y + 1.90, -14.2, 6.2, 3.8, 19.6);
  box(gWings, M.wingRoof, -11.4, PLAZA_Y + 4.08, -14.2, 7.8, 0.22, 20.4);
  for (let wz = -21.5; wz <= -7.0; wz += 4.6) {
    box(gWings, M.glass, -8.46, PLAZA_Y + 2.15, wz, 0.08, 1.65, 2.25);
    box(gWings, M.blackIron, -8.42, PLAZA_Y + 2.15, wz, 0.05, 1.72, 0.08);
  }
  box(gWings, M.redCurb, -7.85, PLAZA_Y + 0.28, -14.2, 1.35, 0.56, 19.4);
  for (let i = 0; i < 13; i++) {
    const az = lerp(-23.0, -5.4, i / 12);
    if (far) {
      cyl(gWings, M.gold, -7.82, PLAZA_Y + 1.48, az, 0.23, 1.72);
    } else {
      anchors.standingArhats.push({ p: gWings, pos: v(-7.82, PLAZA_Y + 0.56, az), scale: 1.0, rot: PI / 2 });
    }
  }

  // B) West Southern Eighteen-Arhats Colonnade (monastery-04.jpg)
  const wColF = frame(gWings, -14.6, 5.2, 0.08);
  wColF.box(M.creamWall, -1.8, PLAZA_Y + 1.85, 0, 2.4, 3.7, 16.5);
  wColF.box(M.granite, 0.5, PLAZA_Y + 0.22, 0, 3.2, 0.44, 16.6);
  wColF.box(M.frieze, 1.85, PLAZA_Y + 3.45, 0, 0.26, 0.52, 16.4);
  for (let i = 0; i < 5; i++) {
    wColF.cyl(M.vermilion, 1.85, PLAZA_Y + 1.95, lerp(-7.5, 7.5, i / 4), 0.18, 3.2);
  }
  const wRoofTopA = wColF.pt(-0.6, PLAZA_Y + 5.15, -8.6);
  const wRoofTopB = wColF.pt(-0.6, PLAZA_Y + 5.15, 8.6);
  const wRoofEaveA = wColF.pt(2.65, PLAZA_Y + 3.55, -8.6);
  const wRoofEaveB = wColF.pt(2.65, PLAZA_Y + 3.55, 8.6);
  const wRoofBackA = wColF.pt(-3.4, PLAZA_Y + 3.85, -8.6);
  const wRoofBackB = wColF.pt(-3.4, PLAZA_Y + 3.85, 8.6);
  quad2(gWings, M.amberRoof, wRoofEaveA, wRoofEaveB, wRoofTopB, wRoofTopA, 11, 2.5);
  quad2(gWings, M.amberRoof, wRoofTopA, wRoofTopB, wRoofBackB, wRoofBackA, 11, 2.5);
  beam(gWings, M.ridgeTrim, wRoofTopA.clone().add(v(0, 0.08, 0)), wRoofTopB.clone().add(v(0, 0.08, 0)), 0.18, 0.20);
  anchors.chiwens.push(
    { p: gWings, pos: wRoofTopA.clone().add(v(0, 0.10, 0)), scale: 0.72, rot: -PI / 2 + 0.08, mat: M.ridgeTrim },
    { p: gWings, pos: wRoofTopB.clone().add(v(0, 0.10, 0)), scale: 0.72, rot: PI / 2 + 0.08, mat: M.ridgeTrim }
  );
  for (let i = 0; i < 8; i++) {
    if (!far) anchors.standingArhats.push({ p: gWings, pos: wColF.pt(0.25, PLAZA_Y + 0.44, lerp(-6.6, 6.6, i / 7)), scale: 1.0, rot: PI / 2 + 0.08 });
  }

  // C) South-West Temple Hall (OSM way/1187508635) with proper pitched orange tiled roof & barred windows
  const swF = frame(gWings, -23.0, 23.2, 0.05);
  swF.box(M.vermilion, 0, PLAZA_Y + 1.80, 0, 5.4, 3.6, 13.0);
  swF.box(M.frieze, 2.74, PLAZA_Y + 3.35, 0, 0.14, 0.45, 13.0);
  for (let wz = -4.2; wz <= 4.2; wz += 2.8) {
    swF.box(M.glass, 2.72, PLAZA_Y + 1.85, wz, 0.08, 1.45, 1.55);
  }
  const swTopA = swF.pt(0, PLAZA_Y + 4.95, -6.9), swTopB = swF.pt(0, PLAZA_Y + 4.95, 6.9);
  quad2(gWings, M.amberRoof, swF.pt(3.35, PLAZA_Y + 3.48, -6.9), swF.pt(3.35, PLAZA_Y + 3.48, 6.9), swTopB, swTopA, 9, 2.2);
  quad2(gWings, M.amberRoof, swTopA, swTopB, swF.pt(-3.35, PLAZA_Y + 3.48, 6.9), swF.pt(-3.35, PLAZA_Y + 3.48, -6.9), 9, 2.2);
  beam(gWings, M.ridgeTrim, swTopA.clone().add(v(0, 0.08, 0)), swTopB.clone().add(v(0, 0.08, 0)), 0.16, 0.18);

  // D) East Northern Mural & Arhat Gallery (way/435018860 north, hall-arhan.jpg)
  box(gWings, M.creamWall, 12.6, PLAZA_Y + 2.05, -13.0, 6.8, 4.1, 18.8);
  box(gWings, M.wingRoof, 12.2, PLAZA_Y + 4.25, -13.0, 8.6, 0.24, 19.6);
  for (let i = 0; i < 6; i++) {
    const wz = lerp(-20.2, -5.8, i / 5);
    box(gWings, M.glass, 9.16, PLAZA_Y + 1.95, wz, 0.08, 1.85, 2.05);
    box(gWings, M.graniteLight, 9.15, PLAZA_Y + 1.95, wz, 0.10, 1.96, 2.16);
    if (!far) {
      anchors.murals.push({ p: gWings, pos: v(9.12, PLAZA_Y + 3.38, wz), w: 2.35, h: 0.72, rot: -PI / 2, idx: i });
      anchors.lanterns.push({ p: gWings, pos: v(8.25, PLAZA_Y + 3.72, wz) });
    }
  }
  box(gWings, M.redCurb, 8.55, PLAZA_Y + 0.28, -13.0, 1.32, 0.56, 18.6);
  for (let i = 0; i < 14; i++) {
    const az = lerp(-21.4, -4.6, i / 13);
    if (far) {
      cyl(gWings, M.gold, 8.52, PLAZA_Y + 1.48, az, 0.23, 1.72);
    } else {
      anchors.standingArhats.push({ p: gWings, pos: v(8.52, PLAZA_Y + 0.56, az), scale: 1.0, rot: -PI / 2 });
    }
  }

  // E) East Southern Covered Glazed-Tile Colonnade (way/435018860 south)
  const eColF = frame(gWings, 16.4, 15.2, -0.04);
  eColF.box(M.creamWall, 2.2, PLAZA_Y + 1.90, 0, 3.6, 3.8, 30.2);
  eColF.box(M.granite, -0.8, PLAZA_Y + 0.22, 0, 3.2, 0.44, 30.2);
  eColF.box(M.frieze, -2.15, PLAZA_Y + 3.48, 0, 0.26, 0.52, 29.8);
  for (let i = 0; i < 8; i++) {
    eColF.cyl(M.vermilion, -2.15, PLAZA_Y + 1.95, lerp(-13.8, 13.8, i / 7), 0.18, 3.2);
  }
  const eRoofTopA = eColF.pt(0.6, PLAZA_Y + 5.20, -15.4);
  const eRoofTopB = eColF.pt(0.6, PLAZA_Y + 5.20, 15.4);
  const eRoofEaveA = eColF.pt(-2.95, PLAZA_Y + 3.55, -15.4);
  const eRoofEaveB = eColF.pt(-2.95, PLAZA_Y + 3.55, 15.4);
  const eRoofBackA = eColF.pt(4.2, PLAZA_Y + 3.75, -15.4);
  const eRoofBackB = eColF.pt(4.2, PLAZA_Y + 3.75, 15.4);
  quad2(gWings, M.amberRoof, eRoofTopA, eRoofTopB, eRoofEaveB, eRoofEaveA, 18, 2.6);
  quad2(gWings, M.amberRoof, eRoofBackA, eRoofBackB, eRoofTopB, eRoofTopA, 18, 2.6);
  beam(gWings, M.ridgeTrim, eRoofTopA.clone().add(v(0, 0.08, 0)), eRoofTopB.clone().add(v(0, 0.08, 0)), 0.18, 0.20);
  anchors.chiwens.push(
    { p: gWings, pos: eRoofTopA.clone().add(v(0, 0.10, 0)), scale: 0.72, rot: -PI / 2 - 0.04, mat: M.ridgeTrim },
    { p: gWings, pos: eRoofTopB.clone().add(v(0, 0.10, 0)), scale: 0.72, rot: PI / 2 - 0.04, mat: M.ridgeTrim }
  );
  for (let i = 0; i < 11; i++) {
    if (!far) anchors.standingArhats.push({ p: gWings, pos: eColF.pt(-0.35, PLAZA_Y + 0.44, lerp(-12.5, 12.5, i / 10)), scale: 1.0, rot: -PI / 2 - 0.04 });
  }

  // F) Lower-Level Vegetarian Canteen fully visible on East Hillside Cut (y = 7.4 .. 11.4 m, canteen.jpg)
  box(gWings, M.creamWall, 21.8, 9.35, -9.0, 6.8, 3.8, 24.5);
  box(gWings, M.concrete, 22.8, 11.35, -9.0, 9.4, 0.22, 25.8);
  for (let wz = -19.5; wz <= 1.5; wz += 2.6) {
    box(gWings, M.glass, 25.24, 9.55, wz, 0.08, 1.55, 1.55);
    box(gWings, M.graniteLight, 25.26, 9.55, wz, 0.04, 1.65, 0.08);
  }
  beam(gWings, M.vermilionDark, v(27.8, 8.45, -21.5), v(27.8, 8.45, 3.8), 0.08, 0.08);
  for (let rz = -21.0; rz <= 3.5; rz += 3.0) {
    cyl(gWings, M.vermilionDark, 27.8, 7.92, rz, 0.035, 1.05);
  }

  // =========================================================================
  // 6. TWIN SOUTH BODHISATTVA PAVILIONS (OSM way/1187516146 & way/1187516147)
  // =========================================================================
  function buildBodhisattvaPavilion(cx, cz, angle, isElephant) {
    const pf = frame(gSouthPavs, cx, cz, angle);
    const pw = 5.4, pd = 5.0;
    pf.box(M.graniteLight, 0, PLAZA_Y + 0.18, 0, pw + 0.8, 0.36, pd + 0.8);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        pf.cyl(M.vermilion, sx * (pw / 2 - 0.32), PLAZA_Y + 2.28, sz * (pd / 2 - 0.32), 0.20, 4.1);
        pf.cyl(M.granite, sx * (pw / 2 - 0.32), PLAZA_Y + 0.42, sz * (pd / 2 - 0.32), 0.30, 0.22);
      }
    }
    pf.box(M.frieze, 0, PLAZA_Y + 4.02, pd / 2 - 0.32, pw - 0.4, 0.56, 0.26);
    pf.box(M.frieze, 0, PLAZA_Y + 4.02, -(pd / 2 - 0.32), pw - 0.4, 0.56, 0.26);
    pf.box(M.frieze, -(pw / 2 - 0.32), PLAZA_Y + 4.02, 0, 0.26, 0.56, pd - 0.4);
    pf.box(M.frieze, pw / 2 - 0.32, PLAZA_Y + 4.02, 0, 0.26, 0.56, pd - 0.4);
    pf.box(M.eaveSoffit, 0, PLAZA_Y + 4.28, 0, pw - 0.5, 0.14, pd - 0.5);

    addHipGableRoof(pf, PLAZA_Y + 4.30, pw, pd, 2.35, 1.15);

    if (!far) {
      const rw = pw / 2 + 0.28, rd = pd / 2 + 0.28;
      const corners = [pf.pt(-rw, PLAZA_Y, -rd), pf.pt(rw, PLAZA_Y, -rd), pf.pt(rw, PLAZA_Y, rd), pf.pt(-rw, PLAZA_Y, rd)];
      for (let i = 0; i < 4; i++) {
        const a = corners[i], b = corners[(i + 1) % 4];
        beam(gSouthPavs, M.blackIron, a.clone().add(v(0, 1.05, 0)), b.clone().add(v(0, 1.05, 0)), 0.05, 0.05);
        for (let k = 0; k <= 7; k++) {
          const pt = a.clone().lerp(b, k / 7);
          cyl(gSouthPavs, M.blackIron, pt.x, PLAZA_Y + 0.65, pt.z, 0.022, 0.82);
          ball(gSouthPavs, M.gold, pt.x, PLAZA_Y + 1.12, pt.z, 0.036, 0.055, 0.036);
        }
      }
      anchors.bonsais.push({ p: gPlanting, pos: pf.pt(-2.1, PLAZA_Y, 3.2), scale: 1.15 });
      anchors.bonsais.push({ p: gPlanting, pos: pf.pt(2.1, PLAZA_Y, 3.2), scale: 1.15 });
    }

    if (isElephant) {
      const em = M.whiteStatue;
      const bodyP = pf.pt(0, PLAZA_Y + 1.48, 0.1);
      ball(gSouthPavs, em, bodyP.x, bodyP.y, bodyP.z, 0.85, 0.72, 1.12);
      const headP = pf.pt(0, PLAZA_Y + 1.82, -1.05);
      ball(gSouthPavs, em, headP.x, headP.y, headP.z, 0.56, 0.58, 0.58);
      beam(gSouthPavs, em, pf.pt(0, PLAZA_Y + 1.65, -1.45), pf.pt(0, PLAZA_Y + 1.98, -1.98), 0.19, 0.19, cylGeo);
      beam(gSouthPavs, em, pf.pt(0, PLAZA_Y + 1.98, -1.98), pf.pt(0, PLAZA_Y + 2.42, -1.88), 0.13, 0.13, cylGeo);
      for (const s of [-1, 1]) {
        const ear = pf.pt(s * 0.66, PLAZA_Y + 1.88, -0.82);
        ball(gSouthPavs, em, ear.x, ear.y, ear.z, 0.16, 0.46, 0.40);
        pf.cyl(em, s * 0.48, PLAZA_Y + 0.85, -0.58, 0.24, 1.15);
        pf.cyl(em, s * 0.48, PLAZA_Y + 0.85, 0.68, 0.24, 1.15);
        beam(gSouthPavs, M.gold, pf.pt(s * 0.24, PLAZA_Y + 1.56, -1.42), pf.pt(s * 0.34, PLAZA_Y + 1.72, -1.85), 0.055, 0.055, cylGeo);
      }
      pf.box(M.gold, 0, PLAZA_Y + 2.15, 0.1, 1.12, 0.22, 1.12);
      pf.cyl(M.emerald, 0, PLAZA_Y + 2.68, 0.08, 0.38, 1.05);
      const bHead = pf.pt(0, PLAZA_Y + 3.45, 0.02);
      ball(gSouthPavs, M.creamWall, bHead.x, bHead.y, bHead.z, 0.24, 0.28, 0.24);
      const bCrown = pf.pt(0, PLAZA_Y + 3.78, 0.02);
      inst(gSouthPavs, coneGeo, M.gold, bCrown.x, bCrown.y, bCrown.z, 0.20, 0.38, 0.20);
    } else {
      const lm = M.blueLion;
      pf.box(M.concreteDark, 0, PLAZA_Y + 0.56, 0, 2.35, 0.42, 1.85);
      const bodyP = pf.pt(0.15, PLAZA_Y + 1.42, 0.15);
      ball(gSouthPavs, lm, bodyP.x, bodyP.y, bodyP.z, 0.68, 0.58, 0.96);
      const headP = pf.pt(-0.42, PLAZA_Y + 1.85, -0.82);
      ball(gSouthPavs, lm, headP.x, headP.y, headP.z, 0.54, 0.52, 0.54);
      for (const s of [-1, 1]) {
        pf.cyl(lm, s * 0.44, PLAZA_Y + 1.05, -0.45, 0.18, 0.96);
        pf.cyl(lm, s * 0.48, PLAZA_Y + 1.05, 0.68, 0.18, 0.96);
      }
      pf.cyl(M.mahogany, 0.12, PLAZA_Y + 2.52, 0.12, 0.40, 1.08);
      const bHead = pf.pt(0.08, PLAZA_Y + 3.30, 0.06);
      ball(gSouthPavs, M.creamWall, bHead.x, bHead.y, bHead.z, 0.24, 0.28, 0.24);
      const bCrown = pf.pt(0.08, PLAZA_Y + 3.68, 0.06);
      inst(gSouthPavs, coneGeo, M.gold, bCrown.x, bCrown.y, bCrown.z, 0.21, 0.44, 0.21);
    }
  }

  buildBodhisattvaPavilion(-12.2, 37.4, 0.72, true);
  buildBodhisattvaPavilion(11.7, 37.6, -0.72, false);

  // =========================================================================
  // 7. DISTANT MAP LUSH TREES vs CLOSE-UP FULL DETAILS
  // =========================================================================
  if (far) {
    const farTrees = [
      [-22, -48, 15.5, 9.5], [-10, -50, 17.5, 10.5], [4, -50, 18.0, 10.0], [18, -48, 15.5, 9.5],
      [-29, -28, 7.0, 9.0], [-30, -8, 6.8, 8.8], [-31, 12, 6.5, 8.6], [-29, 34, 6.0, 8.4],
      [30, -34, 8.0, 9.0], [45, -26, 4.5, 8.6], [47, -8, 3.2, 8.8], [50, 6, 1.5, 8.4],
      [34, 24, 3.8, 8.6], [26, 38, 4.2, 8.2],
    ];
    for (const [tx, tz, ty, th] of farTrees) {
      cyl(gPlanting, M.bark, tx, ty + th * 0.28, tz, 0.30, th * 0.56);
      inst(gPlanting, crownGeo, M.foliage[Math.abs(Math.round(tx + tz)) % M.foliage.length], tx, ty + th * 0.72, tz, th * 0.40, th * 0.30, th * 0.40, tx * 0.3);
    }
  } else {
    window.tenThousandBuddhasCloseDetails({
      T, M, hk, PLAZA_Y,
      groups: { gTerrain, gPagoda, gMain, gPavilion, gWings, gSouthPavs, gPlanting, gNight },
      geos: { boxGeo, cylGeo, coneGeo, sphereGeo, crownGeo, tileGeo, leafGeo },
      inst, box, cyl, hex, ball, beam, quad, frame, makeTex, rand, anchors,
      hallF, eastF, v, lerp, clamp, PI, TAU,
    });
  }

  // =========================================================================
  // FLUSH BATCHED FACETS & INSTANCED MESHES
  // =========================================================================
  for (const { p, m, pos, uv, idx } of facetMap.values()) {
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

  for (const { p, g, m, mats } of instMap.values()) {
    const im = new T.InstancedMesh(g, m, mats.length);
    for (let i = 0; i < mats.length; i++) im.setMatrixAt(i, mats[i]);
    im.instanceMatrix.needsUpdate = true;
    im.castShadow = !far && !m.transparent;
    im.receiveShadow = !far;
    p.add(im);
  }

  gNight.visible = false;

  // =========================================================================
  // CURATED VIEWER CAMERAS & NIGHT TOGGLE
  // =========================================================================
  root.userData.detailViews = {
    overview: {
      target: [4, 17, 2],
      theta: 0.62,
      phi: 1.06,
      distance: 112,
      fieldOfView: 38,
      mobile: { distance: 136, fieldOfView: 42 },
      note: "依萬佛山勢抬升的沙田萬佛寺建築群，前排九層六角萬佛塔、韋馱觀音亭、大香爐及雙龍萬佛殿與五百羅漢登山天梯一脈相連。",
    },
    pagoda: {
      target: [0.56, 22.4, 24.2],
      theta: 0.28,
      phi: 1.44,
      distance: 28,
      fieldOfView: 46,
      mobile: { distance: 35, fieldOfView: 50 },
      note: "九層朱紅白縫六角萬佛塔（三級歷史建築，曾印於港幣百元紙幣），各層拱龕供奉坐佛，底層「萬佛塔」拱門兩側守金獅羅漢。",
    },
    hall: {
      target: [0.7, 17.6, -27.5],
      theta: 0.05,
      phi: 1.48,
      distance: 22.5,
      fieldOfView: 52,
      mobile: { distance: 27, fieldOfView: 56 },
      note: "1957 年落成的萬佛殿（三級歷史建築）：朱紅立面高浮雕雙龍戲珠與「萬佛」金字，前設龍耳大香爐、石欄金獅與兩翼立姿羅漢廊。",
    },
    courtyard: {
      target: [0.2, 16.6, 8.0],
      theta: 3.04,
      phi: 1.48,
      distance: 21.5,
      fieldOfView: 50,
      mobile: { distance: 26, fieldOfView: 54 },
      note: "自大香爐望向中庭六角「韋馱亭／觀音亭」、東翼彩繪壁畫羅漢廊與後方高聳的九層朱紅萬佛塔。",
    },
    stairs: {
      target: [38.0, 6.2, -7.0],
      theta: 1.15,
      phi: 1.24,
      distance: 36,
      fieldOfView: 46,
      mobile: { distance: 44, fieldOfView: 50 },
      note: "沿萬佛山東坡之字形盤升的五百金羅漢登山天梯，五段石階夾道列坐真人比例金身羅漢，經齋堂直上萬佛殿東側入口。",
    },
    pavilions: {
      target: [-3.5, 18.2, 29.0],
      theta: -0.78,
      phi: 1.32,
      distance: 39,
      fieldOfView: 48,
      mobile: { distance: 46, fieldOfView: 52 },
      note: "南台左右對峙的普賢菩薩亭（白象）與文殊菩薩亭（青獅），西側階頂金色「萬佛寺」拱門直望九層萬佛塔。",
    },
    east: {
      target: [15.0, 15.2, -23.0],
      theta: 1.38,
      phi: 1.36,
      distance: 34,
      fieldOfView: 46,
      mobile: { distance: 41, fieldOfView: 50 },
      note: "萬佛殿東牆巨幅金身彌勒佛浮雕、對聯與「南無阿彌陀佛」金字，下方依山築設齋堂與東坡之字形羅漢天梯。",
    },
    roofs: {
      target: [4, 14, -2],
      theta: 0.42,
      phi: 0.62,
      distance: 116,
      fieldOfView: 38,
      mobile: { distance: 138, fieldOfView: 42 },
      note: "高空俯瞰全寺佈局：萬佛殿平頂、東西羅漢廊與十八羅漢閣、六角韋馱觀音亭、九層萬佛塔及普賢文殊二亭依中軸展開。",
    },
    night: {
      target: [3, 17.5, 6],
      theta: 0.56,
      phi: 1.16,
      distance: 92,
      fieldOfView: 40,
      mobile: { distance: 112, fieldOfView: 44 },
      lightScale: [0.22, 0.24, 0.34],
      exposure: 1.05,
      note: "夜幕下的萬佛寺暖金燈影，照亮九層萬佛塔各層佛龕、萬佛殿雙龍立面與殿內萬尊金佛。",
    },
  };

  root.userData.setPreviewView = (viewId) => {
    const isNight = viewId === "night";
    gNight.visible = isNight;
    if (hk.strength) hk.strength.value = isNight ? 0.12 : 1.0;
  };

  hk.finish();
  return root;
};
