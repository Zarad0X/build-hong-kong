/* Ten Thousand Buddhas Monastery (萬佛寺), Pai Tau Village, Sha Tin, Hong Kong.
 * Local metres about the central Skanda/Guanyin Square Pavilion (OSM way/1187508633,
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

  // CALIBRATED PROCEDURAL TEXTURES & WORLD-SPACE METRIC FINISHES

  // Warm golden-buff 25 cm square courtyard floor tiles (15, 17, 20, 21, 27.jpg)
  const plazaTileTex = makeTex(256, 256, (c, w, h) => {
    c.fillStyle = "#7c6850";
    c.fillRect(0, 0, w, h);
    const step = 16;
    for (let y = 0; y < h; y += step) {
      for (let x = 0; x < w; x += step) {
        const d = Math.round((rand() - 0.5) * 16);
        c.fillStyle = `rgb(${clamp(218 + d, 0, 255)},${clamp(180 + Math.round(d * 0.9), 0, 255)},${clamp(132 + Math.round(d * 0.7), 0, 255)})`;
        c.fillRect(x + 1.1, y + 1.1, step - 2.2, step - 2.2);
      }
    }
    for (let k = 0; k < 220; k++) {
      c.fillStyle = k % 2 ? "rgba(88,68,46,0.08)" : "rgba(244,228,196,0.07)";
      c.fillRect(rand() * w, rand() * h, 6 + rand() * 20, 6 + rand() * 20);
    }
  });
  plazaTileTex.repeat.set(1, 1);

  // Dark weathered grey-slate courtyard walkway paving strip (17.jpg left foreground)
  const slateWalkTex = makeTex(256, 256, (c, w, h) => {
    c.fillStyle = "#4c4a46";
    c.fillRect(0, 0, w, h);
    const cols = 8, rows = 16;
    const cw = w / cols, ch = h / rows;
    for (let j = 0; j < rows; j++) {
      for (let i = -1; i <= cols; i++) {
        const x = (i + (j % 2) * 0.5) * cw;
        const y = j * ch;
        const d = Math.round((rand() - 0.5) * 16);
        c.fillStyle = `rgb(${clamp(108 + d, 0, 255)},${clamp(104 + d, 0, 255)},${clamp(98 + d, 0, 255)})`;
        c.fillRect(x + 1.2, y + 1.1, cw - 2.4, ch - 2.2);
      }
    }
  });
  slateWalkTex.repeat.set(1, 1);

  // Crisp pink-terracotta square tile grid for the 3-tier round cauldron pedestal (17.jpg)
  const pinkTileTex = makeTex(256, 256, (c, w, h) => {
    c.fillStyle = "#7a5e58";
    c.fillRect(0, 0, w, h);
    const step = 16;
    for (let y = 0; y < h; y += step) {
      for (let x = 0; x < w; x += step) {
        const d = Math.round((rand() - 0.5) * 16);
        c.fillStyle = `rgb(${clamp(192 + d, 0, 255)},${clamp(132 + Math.round(d * 0.8), 0, 255)},${clamp(124 + Math.round(d * 0.8), 0, 255)})`;
        c.fillRect(x + 1.1, y + 1.1, step - 2.2, step - 2.2);
      }
    }
  });
  pinkTileTex.repeat.set(3, 1.5);

  // Warm cream-beige circular eave drip-cap edge trim (瓦當／滴水, 2014-08 pagoda-south/west.jpg)
  const eaveDripTex = makeTex(256, 64, (c, w, h) => {
    c.fillStyle = "#9c3824";
    c.fillRect(0, 0, w, h);
    c.fillStyle = "#e4d6bc";
    c.fillRect(0, h * 0.56, w, h * 0.44);
    const n = 8, step = w / n;
    for (let i = 0; i < n; i++) {
      const cx = (i + 0.5) * step;
      c.fillStyle = "#d27428";
      c.beginPath();
      c.arc(cx, h * 0.34, step * 0.45, PI, TAU);
      c.fill();
      c.fillStyle = "#ece0c8";
      c.beginPath();
      c.arc(cx, h * 0.38, step * 0.36, 0, TAU);
      c.fill();
      c.strokeStyle = "#a4743e";
      c.lineWidth = 2;
      c.stroke();
      c.fillStyle = "#c48c38";
      c.beginPath();
      c.arc(cx, h * 0.38, step * 0.14, 0, TAU);
      c.fill();
    }
  });
  eaveDripTex.repeat.set(2, 1);

  // Rich royal-blue & golden dragon/phoenix painted veranda frieze (15, 20, 21, 27.jpg)
  const friezeTex = makeTex(512, 128, (c, w, h) => {
    c.fillStyle = "#1f4284";
    c.fillRect(0, 0, w, h);
    c.fillStyle = "#94282b";
    c.fillRect(0, 0, w, 12);
    c.fillRect(0, h - 10, w, 10);
    c.strokeStyle = "#d8b24c";
    c.lineWidth = 4;
    c.strokeRect(4, 14, w - 8, h - 26);
    // Painted sinuous golden dragon/phoenix scrolls & turquoise-white auspicious clouds
    c.strokeStyle = "#d6b048";
    c.lineWidth = 10;
    c.beginPath();
    for (let x = 22; x < w - 20; x += 12) {
      const yy = h * 0.52 + Math.sin(x * 0.045) * 24;
      if (x === 22) c.moveTo(x, yy);
      else c.lineTo(x, yy);
    }
    c.stroke();
    c.strokeStyle = "#3f8a78";
    c.lineWidth = 4;
    for (let i = 0; i < 6; i++) {
      const cx = 44 + i * 84;
      c.fillStyle = i % 2 === 0 ? "#c89634" : "#b84434";
      c.beginPath();
      c.arc(cx, h * 0.52, 18, 0, TAU);
      c.fill();
      c.strokeStyle = "#e6ca6e";
      c.lineWidth = 3;
      c.stroke();
      // White/blue cloud curls flanking each motif
      c.fillStyle = "#dce6ef";
      c.beginPath();
      c.arc(cx - 26, h * 0.72, 10, PI, TAU);
      c.arc(cx + 26, h * 0.72, 10, PI, TAU);
      c.fill();
    }
  });

  // Far-mode facade banner for Man Fat Din — 2014-08 pure vermilion red with ALL-GOLD twin dragons, golden clouds & 萬佛
  const hallBannerTex = makeTex(512, 192, (c, w, h) => {
    c.fillStyle = "#bd2428";
    c.fillRect(0, 0, w, h);
    // Golden auspicious swirling clouds behind & below the twin dragons (2014-08!)
    for (const [cx, cy, r] of [[72, 56, 26], [134, 118, 22], [190, 62, 20], [322, 62, 20], [378, 118, 22], [440, 56, 26]]) {
      c.fillStyle = "#b57e1c";
      c.beginPath(); c.arc(cx + 2, cy + 3, r, 0, TAU); c.arc(cx + r * 0.72, cy + 6, r * 0.7, 0, TAU); c.fill();
      c.fillStyle = "#ebd062";
      c.beginPath(); c.arc(cx, cy, r * 0.88, 0, TAU); c.arc(cx + r * 0.68, cy + 3, r * 0.62, 0, TAU); c.fill();
    }
    // Lower all-gold sculpted rolling cloud-wave band (2014-08, zero blue-white waves!)
    c.fillStyle = "#b07a1a";
    for (let x = 16; x < w; x += 30) { c.beginPath(); c.arc(x, h - 8, 22, PI, TAU); c.fill(); }
    c.fillStyle = "#e8c452";
    for (let x = 28; x < w; x += 30) { c.beginPath(); c.arc(x, h - 6, 15, PI, TAU); c.fill(); }
    c.fillStyle = "#f2d66a";
    c.beginPath(); c.arc(w / 2, 26, 13, 0, TAU); c.fill();
    c.textAlign = "center"; c.textBaseline = "middle";
    c.font = "700 58px 'Kaiti TC','Noto Serif CJK TC','Songti TC',serif";
    c.fillText("萬", w / 2, 76);
    c.fillText("佛", w / 2, 138);
    c.strokeStyle = "#f0cc5c";
    c.lineWidth = 10;
    for (const s of [-1, 1]) {
      c.beginPath();
      c.moveTo(w / 2 + s * 62, 78);
      c.bezierCurveTo(w / 2 + s * 100, 38, w / 2 + s * 145, 130, w / 2 + s * 208, 60);
      c.stroke();
    }
  }, false);

  // Far-mode warm orange-red pagoda glazed brick texture with crisp cream-white mortar (2014-08 pagoda-south/west.jpg)
  const farRedTileTex = makeTex(256, 256, (c, w, h) => {
    c.fillStyle = "#ece4d6";
    c.fillRect(0, 0, w, h);
    const rows = 20, cols = 8;
    const cw = w / cols, ch = h / rows;
    for (let j = 0; j < rows; j++) {
      for (let i = -1; i <= cols; i++) {
        const x = (i + (j % 2) * 0.5) * cw, y = j * ch;
        const d = Math.round((rand() - 0.5) * 18);
        c.fillStyle = `rgb(${clamp(212 + d, 0, 255)},${clamp(68 + Math.round(d * 0.4), 0, 255)},${clamp(38 + Math.round(d * 0.3), 0, 255)})`;
        c.fillRect(x + 1.1, y + 1.0, cw - 2.2, ch - 2.0);
      }
    }
  });
  farRedTileTex.repeat.set(2.4, 2.0);

  const M = {
    plazaTile: mat("#ffffff", 0.88, { map: plazaTileTex }),
    slateWalk: mat("#ffffff", 0.86, { map: slateWalkTex }),
    pinkTile: mat("#ffffff", 0.84, { map: pinkTileTex }),
    hillSlope: mat(far ? "#4d6d36" : "#ffffff", 0.96),
    hillSlopeFade: mat(far ? "#4d6d36" : "#ffffff", 0.96, { vertexColors: true, transparent: true, depthWrite: false, side: T.DoubleSide }),
    hillFeather: mat(far ? "#4d6d36" : "#ffffff", 0.96, { vertexColors: true, transparent: true, depthWrite: false }),
    retainWall: mat("#7b7b70", 0.94),
    concrete: mat("#89887d", 0.92),
    concreteDark: mat("#4b4e48", 0.93),
    granite: mat("#9a968b", 0.88),
    graniteLight: mat("#c0bbb0", 0.85),
    whitePlaster: mat("#d6cfc0", 0.88),
    creamWall: mat("#cfc09d", 0.88),
    yellowCanteen: mat("#dbd09e", 0.88),
    yellowWall: mat("#c4a45a", 0.88),
    vermilion: mat("#ae282a", 0.82),
    vermilionDark: mat("#7d2124", 0.85),
    redBrick: far ? mat("#ffffff", 0.48, { map: farRedTileTex }) : mat("#d44426", 0.38, { metalness: 0.06 }),
    redCurb: mat("#9c3234", 0.88),
    amberRoof: mat("#d27226", 0.34, { metalness: 0.10 }),
    wingRoof: mat("#b66030", 0.50, { metalness: 0.08 }),
    greenTileRoof: mat("#165838", 0.30, { metalness: 0.14 }),
    corrugatedRoof: mat("#969082", 0.46, { metalness: 0.44 }),
    eaveSoffit: mat("#efe0c4", 0.84, { emissive: "#6b5436", emissiveIntensity: 0.22 }),
    eaveRafter: mat("#ffffff", 0.78),
    eaveDripWhite: mat("#ffffff", 0.62, { map: eaveDripTex }),
    ridgeTrim: mat("#c26a26", 0.42, { metalness: 0.10 }),
    frieze: mat("#ffffff", 0.64, { map: friezeTex }),
    hallBanner: mat("#ffffff", 0.72, { map: hallBannerTex }),
    gold: mat("#d89e2c", 0.30, { metalness: 0.66 }),
    brightGold: mat("#e2ab36", 0.26, { metalness: 0.70 }),
    bronze: mat("#b8842a", 0.32, { metalness: 0.68 }),
    bronzeDark: mat("#382e20", 0.44, { metalness: 0.62 }),
    blackIron: mat("#242628", 0.42, { metalness: 0.64 }),
    steelRail: mat("#9ea4a6", 0.38, { metalness: 0.64 }),
    nicheDark: mat("#181210", 0.96),
    mahogany: mat("#56241c", 0.64),
    blueLion: mat("#2250b4", 0.46),
    whiteStatue: mat("#ebe8df", 0.54),
    emerald: mat("#1d6846", 0.58),
    cerulean: mat("#224e90", 0.58),
    terracottaPot: mat("#7d4c36", 0.78),
    glazedPotGreen: mat("#224a38", 0.36, { metalness: 0.10 }),
    glass: mat(far ? "#18242e" : "#ffffff", 0.08, { metalness: 0.24 }),
    lampGlow: mat("#ffe098", 0.32, { emissive: "#e8a43c", emissiveIntensity: 1.45 }),
    lanternRed: mat("#a82424", 0.58, { emissive: "#7c1e18", emissiveIntensity: 0.26 }),
    foliageDeep: mat("#4b7632", 0.88, { vertexColors: true, side: T.DoubleSide }),
    foliageLush: mat("#65923e", 0.86, { vertexColors: true, side: T.DoubleSide }),
    pineNeedle: mat("#3f6832", 0.88, { vertexColors: true, side: T.DoubleSide }),
    barkDark: mat("#4c3c2e", 0.92),
    awnyYellow: mat("#d8b848", 0.74),
  };

  hk.weathered(M.plazaTile, 0.35, 4.2);
  hk.weathered(M.slateWalk, 0.35, 3.0);
  hk.weathered(M.pinkTile, 0.45, 2.0);
  hk.weathered(M.concrete, 1.1, 2.4);
  hk.weathered(M.concreteDark, 1.2, 1.8);
  hk.masonry(M.granite, 1.2, 0.60, 1);
  hk.masonry(M.graniteLight, 0.9, 0.45, 1);
  hk.weathered(M.yellowWall, 1.2, 2.2);
  hk.tiles(M.greenTileRoof, 0.16, 0.22);
  hk.weathered(M.eaveSoffit, 0.5, 1.8);
  hk.weathered(M.ridgeTrim, 0.5, 1.6);
  hk.weathered(M.frieze, 0.35, 2.0);
  hk.weathered(M.blackIron, 0.6, 1.5);
  hk.weathered(M.nicheDark, 0.4, 1.0);
  hk.weathered(M.mahogany, 0.7, 1.6);
  hk.weathered(M.blueLion, 0.4, 1.2);
  hk.weathered(M.whiteStatue, 0.5, 1.4);
  hk.weathered(M.emerald, 0.5, 1.2);
  hk.weathered(M.cerulean, 0.5, 1.2);
  hk.weathered(M.terracottaPot, 0.4, 1.0);
  hk.weathered(M.glazedPotGreen, 0.3, 1.0);
  hk.weathered(M.barkDark, 0.6, 1.5);
  hk.weathered(M.awnyYellow, 0.4, 1.4);
  hk.weathered(M.lanternRed, 0.3, 1.0);
  hk.satin(M.gold, 0.48);
  hk.satin(M.brightGold, 0.52);
  hk.satin(M.bronze, 0.48);
  hk.satin(M.bronzeDark, 0.36);
  hk.satin(M.steelRail, 0.34);
  hk.glass("ttb_windows", M.glass, 0.075, 5.0, 1.1);

  // GEOMETRY & INSTANCING HELPERS
  const boxGeo = new T.BoxGeometry(1, 1, 1);
  const cylGeo = new T.CylinderGeometry(1, 1, 1, far ? 8 : 16);
  const thinCylGeo = new T.CylinderGeometry(1, 1, 1, 8);
  const hexGeo = new T.CylinderGeometry(1, 1, 1, 6);
  const coneGeo = new T.ConeGeometry(1, 1, far ? 8 : 12);
  const sphereGeo = new T.SphereGeometry(1, far ? 8 : 12, far ? 6 : 8);
  const smallBallGeo = new T.SphereGeometry(1, 6, 4);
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

  // Anchor collector passed into close/details.js so mapExterior & viewer stay 100% identical
  const anchors = {
    standingArhats: [],
    seatedArhats: [],
    paintedSeated: [],
    paintedStanding: [],
    haloBuddhas: [],
    lions: [],
    cauldrons: [],
    tripodCensers: [],
    dragons: [],
    chiwens: [],
    spires: [],
    plaques: [],
    bells: [],
    lanterns: [],
    murals: [],
    bonsais: [],
    pines: [],
    stairShrubs: [],
    hillCrowns: [],
    donationBoxes: [],
    galleryFurnish: [],
    pavilionFrames: {},
    towerRedDoor: null,
  };

  // Helper: concave-curved hexagonal glazed ceramic eave ring / pyramidal pavilion roof
  // Pagoda: thick projecting eaves with stepped warm beige soffits & corner bells (pagoda-south/west.jpg)
  // Pavilion (isPavilion=true): 6-slope sweeping orange tiled pyramidal roof with gourd finial (monastery-05/skanda.jpg)
  function addHexRoof(p, cx, cz, yBase, rIn, rOut, hRise, lift, withCap, addBells = false, isPavilion = false, eaveThick = 0.28) {
    const segs = 6;
    const rings = far ? 3 : 5;
    const verts = [];
    for (let k = 0; k <= rings; k++) {
      const t = k / rings;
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
    const soffitMat = isPavilion ? M.vermilionDark : M.eaveSoffit;
    for (let k = 0; k < rings; k++) {
      const r0 = verts[k], r1 = verts[k + 1];
      for (let i = 0; i < segs; i++) {
        const j = (i + 1) % segs;
        const wSpan = r0[i].distanceTo(r0[j]);
        quad(p, M.amberRoof, r0[j], r0[i], r1[i], r1[j], wSpan / 1.2, 0.55);
        // Flat thick beige soffit on pagoda eaves (pagoda-south.jpg), sloped dark-red soffit on pavilion
        if (isPavilion) {
          const dOff = v(0, -0.18, 0);
          quad(p, soffitMat, r0[i].clone().add(dOff), r0[j].clone().add(dOff), r1[j].clone().add(dOff), r1[i].clone().add(dOff), 1, 1);
        }
      }
    }
    const outer = verts[0], inner = verts[rings];
    if (!isPavilion) {
      // Stepped thick warm beige underside soffit + inner cornice moulding hugging the pagoda brick wall (pagoda-south.jpg!)
      const ySof = yBase - eaveThick + 0.04;
      const yStep = ySof - 0.10;
      const rMid = lerp(rOut, rIn, 0.72);
      for (let i = 0; i < segs; i++) {
        const j = (i + 1) % segs;
        const a0 = (i / segs) * TAU, a1 = (j / segs) * TAU;
        const o0 = v(cx + rOut * Math.cos(a0), outer[i].y - eaveThick, cz + rOut * Math.sin(a0));
        const o1 = v(cx + rOut * Math.cos(a1), outer[j].y - eaveThick, cz + rOut * Math.sin(a1));
        const m0 = v(cx + rMid * Math.cos(a0), ySof, cz + rMid * Math.sin(a0));
        const m1 = v(cx + rMid * Math.cos(a1), ySof, cz + rMid * Math.sin(a1));
        const s0 = v(cx + rMid * Math.cos(a0), yStep, cz + rMid * Math.sin(a0));
        const s1 = v(cx + rMid * Math.cos(a1), yStep, cz + rMid * Math.sin(a1));
        const n0 = v(cx + rIn * Math.cos(a0), yStep, cz + rIn * Math.sin(a0));
        const n1 = v(cx + rIn * Math.cos(a1), yStep, cz + rIn * Math.sin(a1));
        quad(p, M.eaveSoffit, o0, o1, m1, m0, 1, 1);
        quad(p, M.eaveSoffit, s0, s1, m1, m0, 1, 1);
        quad(p, M.eaveSoffit, s0, s1, n1, n0, 1, 1);
      }
    }
    for (let i = 0; i < segs; i++) {
      const j = (i + 1) % segs;
      const a0 = outer[i], a1 = outer[j];
      const wSpan = a0.distanceTo(a1);
      const b0 = a0.clone().add(v(0, -eaveThick, 0)), b1 = a1.clone().add(v(0, -eaveThick, 0));
      quad(p, far ? M.eaveSoffit : M.eaveDripWhite, b1, b0, a0, a1, Math.max(1, wSpan / 0.78), 1);
      const rW = isPavilion ? 0.13 : 0.10;
      for (let k = 0; k < rings; k++) {
        beam(p, M.ridgeTrim, verts[k][i].clone().add(v(0, 0.055, 0)), verts[k + 1][i].clone().add(v(0, 0.055, 0)), rW, rW);
      }
      const dirOut = v(a0.x - cx, 0, a0.z - cz).normalize();
      const curlTip = a0.clone().addScaledVector(dirOut, isPavilion ? 0.24 : 0.18).add(v(0, isPavilion ? 0.38 : 0.26, 0));
      beam(p, M.ridgeTrim, a0.clone().add(v(0, 0.03, 0)), curlTip, isPavilion ? 0.10 : 0.085, isPavilion ? 0.10 : 0.085);
      if (addBells) {
        anchors.bells.push({ p, pos: a0.clone().add(v(0, -eaveThick - 0.07, 0)) });
      }
    }
    if (withCap) {
      const apex = v(cx, yBase + hRise + 0.05, cz);
      for (let i = 0; i < segs; i++) {
        const j = (i + 1) % segs;
        face(p, M.amberRoof, [inner[j], inner[i], apex], [0, 0, 1, 0, 0.5, 1]);
      }
      if (isPavilion) {
        cyl(p, M.ridgeTrim, cx, yBase + hRise + 0.15, cz, 0.34, 0.18);
        cyl(p, M.ridgeTrim, cx, yBase + hRise + 0.32, cz, 0.22, 0.18);
        ball(p, M.amberRoof, cx, yBase + hRise + 0.56, cz, 0.25, 0.29, 0.25);
      }
    }
  }

  // Helper: TRUE sweeping upturned curved Chinese hip-and-gable (歇山) glazed tile roof with timber rafter soffit & ridge beasts (15.jpg)
  function addHipGableRoof(f, yBase, w, d, hRise, overhang = 1.18) {
    const hw = w / 2 + overhang, hd = d / 2 + overhang;
    const rw = w * 0.34;
    const steps = far ? 3 : 6;
    const uSteps = far ? 2 : 8;
    const lift = 0.78;

    function roofPt(ux, uz, t) {
      const rx = ux * lerp(hw, rw, t);
      const rz = uz * lerp(hd, 0, t);
      const cornerCurve = Math.pow(Math.max(0, Math.abs(ux) * Math.abs(uz)), 2.2);
      const y = yBase + hRise * Math.pow(t, 1.42) + lift * Math.pow(1 - t, 2.0) * cornerCurve;
      return f.pt(rx, y, rz);
    }

    const soffitM = far ? M.emerald : M.eaveRafter;
    for (const sz of [-1, 1]) {
      for (let k = 0; k < steps; k++) {
        const t0 = k / steps, t1 = (k + 1) / steps;
        for (let ui = 0; ui < uSteps; ui++) {
          const u0 = lerp(-1, 1, ui / uSteps), u1 = lerp(-1, 1, (ui + 1) / uSteps);
          const a = roofPt(u0, sz, t0), b = roofPt(u1, sz, t0);
          const c = roofPt(u1, sz, t1), dd = roofPt(u0, sz, t1);
          const uw = (w / uSteps) / 1.15;
          if (sz > 0) {
            quad(f.p, M.amberRoof, a, b, c, dd, uw, 0.62);
            quad(f.p, soffitM, dd.clone().add(v(0, -0.15, 0)), c.clone().add(v(0, -0.15, 0)), b.clone().add(v(0, -0.15, 0)), a.clone().add(v(0, -0.15, 0)), 1, 1);
            if (k === 0) quad(f.p, far ? M.eaveSoffit : M.eaveDripWhite, a.clone().add(v(0, -0.17, 0)), b.clone().add(v(0, -0.17, 0)), b, a, (w / uSteps) / 0.82, 1);
          } else {
            quad(f.p, M.amberRoof, b, a, dd, c, uw, 0.62);
            quad(f.p, soffitM, c.clone().add(v(0, -0.15, 0)), dd.clone().add(v(0, -0.15, 0)), a.clone().add(v(0, -0.15, 0)), b.clone().add(v(0, -0.15, 0)), 1, 1);
            if (k === 0) quad(f.p, far ? M.eaveSoffit : M.eaveDripWhite, b.clone().add(v(0, -0.17, 0)), a.clone().add(v(0, -0.17, 0)), a, b, (w / uSteps) / 0.82, 1);
          }
        }
      }
    }
    for (const sx of [-1, 1]) {
      for (let k = 0; k < steps; k++) {
        const t0 = k / steps, t1 = (k + 1) / steps;
        for (let ui = 0; ui < uSteps; ui++) {
          const u0 = lerp(-1, 1, ui / uSteps), u1 = lerp(-1, 1, (ui + 1) / uSteps);
          const a = roofPt(sx, u0, t0), b = roofPt(sx, u1, t0);
          const c = roofPt(sx, u1, t1), dd = roofPt(sx, u0, t1);
          const dw = (d / uSteps) / 1.15;
          if (sx > 0) {
            quad(f.p, M.amberRoof, b, a, dd, c, dw, 0.62);
            quad(f.p, soffitM, c.clone().add(v(0, -0.15, 0)), dd.clone().add(v(0, -0.15, 0)), a.clone().add(v(0, -0.15, 0)), b.clone().add(v(0, -0.15, 0)), 1, 1);
            if (k === 0) quad(f.p, far ? M.eaveSoffit : M.eaveDripWhite, b.clone().add(v(0, -0.17, 0)), a.clone().add(v(0, -0.17, 0)), a, b, (d / uSteps) / 0.82, 1);
          } else {
            quad(f.p, M.amberRoof, a, b, c, dd, dw, 0.62);
            quad(f.p, soffitM, dd.clone().add(v(0, -0.15, 0)), c.clone().add(v(0, -0.15, 0)), b.clone().add(v(0, -0.15, 0)), a.clone().add(v(0, -0.15, 0)), 1, 1);
            if (k === 0) quad(f.p, far ? M.eaveSoffit : M.eaveDripWhite, a.clone().add(v(0, -0.17, 0)), b.clone().add(v(0, -0.17, 0)), b, a, (d / uSteps) / 0.82, 1);
          }
        }
      }
      const gA = f.pt(sx * rw, yBase + hRise * 0.54, -d * 0.24);
      const gB = f.pt(sx * rw, yBase + hRise * 0.54, d * 0.24);
      const gC = f.pt(sx * rw, yBase + hRise, 0);
      face(f.p, M.vermilion, sx > 0 ? [gB, gA, gC] : [gA, gB, gC], [0, 0, 1, 0, 0.5, 1]);
    }
    const rL = f.pt(-rw, yBase + hRise + 0.11, 0);
    const rR = f.pt(rw, yBase + hRise + 0.11, 0);
    beam(f.p, M.ridgeTrim, rL, rR, 0.22, 0.24);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        for (let rk = 0; rk < 4; rk++) {
          const p0 = roofPt(sx, sz, rk / 4).add(v(0, 0.07, 0));
          const p1 = roofPt(sx, sz, (rk + 1) / 4).add(v(0, 0.07, 0));
          beam(f.p, M.ridgeTrim, p0, p1, 0.13, 0.13);
        }
        const corner = roofPt(sx, sz, 0).add(v(0, 0.07, 0));
        const outTip = f.pt(sx * (hw + 0.38), yBase + lift + 0.54, sz * (hd + 0.38));
        beam(f.p, M.ridgeTrim, corner, outTip, 0.11, 0.11);
        // Sculpted miniature ridge beasts (仙人走獸, 15.jpg) marching up each upturned hip ridge
        if (!far) {
          for (let bi = 0; bi < 5; bi++) {
            const bp = roofPt(sx, sz, 0.05 + bi * 0.11).add(v(0, 0.22, 0));
            box(f.p, M.brightGold, bp.x, bp.y, bp.z, 0.09, 0.20 + (bi === 0 ? 0.09 : 0), 0.14, f.angle);
            inst(f.p, smallBallGeo, M.ridgeTrim, bp.x, bp.y + 0.11 + (bi === 0 ? 0.04 : 0), bp.z, 0.055, 0.07, 0.065);
          }
        }
      }
    }
    anchors.chiwens.push({ p: f.p, pos: rL.clone().add(v(0, 0.04, 0)), scale: 0.78, rot: f.angle + PI, mat: M.ridgeTrim });
    anchors.chiwens.push({ p: f.p, pos: rR.clone().add(v(0, 0.04, 0)), scale: 0.78, rot: f.angle, mat: M.ridgeTrim });
  }

  // 1. SOLID SEALED MOUNTAIN TERRAIN PLINTH, FEATHERED BASEMAP SKIRTS & WINDING STAIRCASE
  function addSlopeSkirt(polyTop, yTop, polyBot, yBot, m) {
    const n = polyTop.length;
    for (let i = 0; i < n; i++) {
      const j = (i + 1) % n;
      const a = v(polyBot[i][0], yBot, polyBot[i][1]);
      const b = v(polyBot[j][0], yBot, polyBot[j][1]);
      const c = v(polyTop[j][0], yTop, polyTop[j][1]);
      const d = v(polyTop[i][0], yTop, polyTop[i][1]);
      const len = a.distanceTo(b);
      quad2(gTerrain, m, b, a, d, c, len / 6, Math.max(1, (yTop - yBot) / 4));
    }
  }

  // Feathered slope skirt whose bottom band smoothly fades vertex alpha 1 -> 0 into basemap (works in map, mapExterior & viewer!)
  function addFeatheredSlope(polyTop, yTop, polyBot, yBot, topA = 1.0, botA = 0.0, midFrac = 0.25, closed = true) {
    const n = polyTop.length, lim = closed ? n : n - 1;
    const pos = [], uv = [], col = [];
    const tri = (a, b, c) => {
      for (const q of [a, b, c]) { pos.push(q[0], q[1], q[2]); uv.push(q[0] * 0.15, q[1] * 0.15); col.push(q[3], q[4], q[5], q[6]); }
    };
    for (let i = 0; i < lim; i++) {
      const j = (i + 1) % n;
      const t0 = [polyTop[i][0], yTop, polyTop[i][1], 1, 1, 1, topA];
      const t1 = [polyTop[j][0], yTop, polyTop[j][1], 1, 1, 1, topA];
      const m0 = [lerp(polyBot[i][0], polyTop[i][0], midFrac), lerp(yBot, yTop, midFrac), lerp(polyBot[i][1], polyTop[i][1], midFrac), 0.96, 0.98, 0.96, topA];
      const m1 = [lerp(polyBot[j][0], polyTop[j][0], midFrac), lerp(yBot, yTop, midFrac), lerp(polyBot[j][1], polyTop[j][1], midFrac), 0.96, 0.98, 0.96, topA];
      const b0 = [polyBot[i][0], yBot, polyBot[i][1], 0.62, 0.72, 0.68, botA];
      const b1 = [polyBot[j][0], yBot, polyBot[j][1], 0.62, 0.72, 0.68, botA];
      tri(m1, m0, t0); tri(m1, t0, t1);
      tri(b1, b0, m0); tri(b1, m0, m1);
    }
    const g = new T.BufferGeometry();
    g.setAttribute("position", new T.Float32BufferAttribute(pos, 3));
    g.setAttribute("uv", new T.Float32BufferAttribute(uv, 2));
    g.setAttribute("color", new T.Float32BufferAttribute(col, 4));
    g.computeVertexNormals();
    const o = new T.Mesh(g, M.hillSlopeFade);
    o.renderOrder = -0.1;
    gTerrain.add(o);
  }

  // Smoothly feathered RGBA vertex-alpha ground apron expanding OUTWARD into the dark basemap (ZERO hard-cut slab!)
  function addFeatheredGround(ctrlPts, d1, d2) {
    let ring = ctrlPts;
    for (let pass = 0; pass < 2; pass++) {
      const next = [];
      for (let i = 0; i < ring.length; i++) {
        const [x0, z0] = ring[i], [x1, z1] = ring[(i + 1) % ring.length];
        next.push([lerp(x0, x1, 0.25), lerp(z0, z1, 0.25)], [lerp(x0, x1, 0.75), lerp(z0, z1, 0.75)]);
      }
      ring = next;
    }
    const n = ring.length;
    let cx = 0, cz = 0;
    for (const [x, z] of ring) { cx += x / n; cz += z / n; }
    const expand = (dist, wave) => ring.map(([x, z], i) => {
      const [px, pz] = ring[(i - 1 + n) % n], [nx, nz] = ring[(i + 1) % n];
      // Outward normal for CW ring in (x, z): (+dz, -dx)
      let ox = (nz - pz), oz = -(nx - px);
      const L = Math.hypot(ox, oz) || 1;
      ox /= L; oz /= L;
      const dd = dist * (1 + wave * Math.sin(i * 1.7 + 0.4));
      return [x + ox * dd, Math.min(47.8, z + oz * dd)];
    });
    const r0 = ring, r1 = expand(d1, 0.16), r2 = expand(d2, 0.22);
    const pos = [], uv = [], col = [];
    const pushTri = (a, b, c) => {
      for (const q of [a, b, c]) { pos.push(q[0], q[1], q[2]); uv.push(q[0] * 0.1, q[2] * 0.1); col.push(q[3], q[4], q[5], q[6]); }
    };
    const ctr = [cx, 0.03, cz, 1, 1, 1, 1];
    for (let i = 0; i < n; i++) {
      const j = (i + 1) % n;
      const a0 = [r0[i][0], 0.03, r0[i][1], 1, 1, 1, 1];
      const b0 = [r0[j][0], 0.03, r0[j][1], 1, 1, 1, 1];
      const a1 = [r1[i][0], 0.015, r1[i][1], 0.80, 0.86, 0.82, 0.46];
      const b1 = [r1[j][0], 0.015, r1[j][1], 0.80, 0.86, 0.82, 0.46];
      const a2 = [r2[i][0], 0.002, r2[i][1], 0.42, 0.54, 0.54, 0.0];
      const b2 = [r2[j][0], 0.002, r2[j][1], 0.42, 0.54, 0.54, 0.0];
      pushTri(ctr, b0, a0);
      pushTri(a0, b0, a1); pushTri(b0, b1, a1);
      pushTri(a1, b1, a2); pushTri(b1, b2, a2);
    }
    const g = new T.BufferGeometry();
    g.setAttribute("position", new T.Float32BufferAttribute(pos, 3));
    g.setAttribute("uv", new T.Float32BufferAttribute(uv, 2));
    g.setAttribute("color", new T.Float32BufferAttribute(col, 4));
    g.computeVertexNormals();
    const msh = new T.Mesh(g, M.hillFeather);
    msh.renderOrder = -0.3;
    gTerrain.add(msh);
  }

  // Main courtyard terrace footprint (y = PLAZA_Y = 12.0 m) — stops at x <= 19.2 on NE so Canteen sits exposed below!
  const terraceOuter = [
    [-26.5, -45.5], [16.8, -45.5], [17.8, -23.0], [21.5, 4.0],
    [22.2, 33.5], [17.5, 42.5], [-17.5, 42.5], [-26.8, 32.5], [-26.5, -18.0]
  ];
  // Organic outward-expanding alpha-feathered ground apron melting smoothly into basemap (z <= 47.8 clear of Po Fook Shan!)
  const hillBase = [
    [-35.0, -51.5], [-21.0, -54.8], [0.0, -55.8], [20.0, -54.2], [31.5, -48.5],
    [47.5, -22.0], [49.0, 18.0], [30.5, 42.2], [-30.5, 42.2],
    [-36.5, 32.5], [-38.5, 11.0], [-36.5, -14.0], [-38.8, -36.0],
  ];
  addFeatheredGround(hillBase, 7.5, 18.0);

  // SOLID FULL-HEIGHT TERRACE RETAINING CORE (y = 0.0 .. PLAZA_Y = 12.0 m)
  slab(gTerrain, M.retainWall, terraceOuter, 0.0, PLAZA_Y, M.plazaTile, 4);

  // Stepped retaining benches + smoothly feathered South/SW green embankment down to y = 0 (ZERO boxy edge on map!)
  const benchMid = [
    [-28.0, -47.0], [18.2, -47.0], [19.0, -23.5], [22.8, 4.2],
    [23.4, 34.0], [18.5, 43.2], [-18.5, 43.2], [-28.2, 33.4], [-28.0, -18.5]
  ];
  const benchLow = [
    [-29.5, -48.4], [19.6, -48.4], [20.4, -23.8], [24.0, 4.6],
    [24.6, 34.6], [19.5, 43.9], [-19.5, 43.9], [-29.6, 34.0], [-29.5, -19.2]
  ];
  slab(gTerrain, M.retainWall, benchMid, 0.0, 6.0, M.hillSlope, 6);
  slab(gTerrain, M.retainWall, benchLow, 0.0, 2.6, M.hillSlope, 6);
  addFeatheredSlope(
    [[24.6, 34.6], [19.5, 43.9], [-19.5, 43.9], [-29.6, 34.0]], 2.55,
    [[31.5, 38.2], [23.5, 47.6], [-23.5, 47.6], [-36.5, 37.5]], 0.01,
    1.0, 0.0, 0.35, false
  );

  // Contoured east-sloping mountainside shelves + feathered natural East toe fading smoothly into basemap!
  const eastStep1 = [
    [22.0, -48.0], [49.0, -23.0], [46.5, 2.0], [41.5, 5.5],
    [27.0, 42.5], [21.0, 34.0], [20.5, -23.0]
  ];
  const eastStep1Foot = [
    [24.0, -55.0], [58.0, -24.5], [55.0, 4.5], [48.5, 10.5],
    [34.0, 46.8], [21.0, 34.0], [20.5, -23.0]
  ];
  const eastStep2 = [
    [21.5, -47.5], [45.0, -24.5], [43.5, -14.5], [34.0, -5.0],
    [25.5, 3.5], [23.5, 34.0], [20.5, 33.0], [20.0, -23.0]
  ];
  const eastStep3 = [
    [20.5, -47.0], [34.5, -27.5], [42.0, -18.5], [28.5, -18.5],
    [27.5, 4.4], [22.2, 16.0], [19.5, 16.0], [19.5, -23.0]
  ];
  surface(gTerrain, M.hillSlope, eastStep1, 2.1, 8);
  addFeatheredSlope(eastStep1, 2.1, eastStep1Foot, 0.01, 1.0, 0.0, 0.35);
  slab(gTerrain, M.retainWall, eastStep2, 0.0, 4.5, M.hillSlope, 8);
  slab(gTerrain, M.retainWall, eastStep3, 0.0, 7.0, M.hillSlope, 8);

  // Distant-only Pai Tau mountain backdrop ridge behind Man Fat Din (close/details.js builds the seamless continuous organic curved hillside!)
  if (far) {
    const ridgeFoot = [[-37.5, -56.0], [-20.0, -60.5], [0.0, -61.8], [20.0, -59.8], [32.5, -54.0], [26.5, -46.2], [-28.5, -46.2]];
    const ridgeBase = [[-33.5, -52.5], [-18.0, -55.0], [0.0, -56.0], [18.0, -54.6], [28.5, -51.2], [24.0, -46.2], [-28.5, -46.2]];
    const ridgeTop = [[-28.5, -51.8], [-14.0, -53.8], [0.0, -54.4], [14.0, -53.4], [24.0, -50.8], [20.5, -47.6], [-24.5, -47.6]];
    const ridgePeak = [[-18.0, -52.2], [-6.0, -53.2], [6.0, -53.2], [15.5, -52.0], [12.5, -49.2], [-14.5, -49.2]];
    addFeatheredSlope(ridgeBase, 7.4, ridgeFoot, 0.01, 1.0, 0.0, 0.35);
    addSlopeSkirt(ridgeTop, 18.0, ridgeBase, 7.2, M.hillSlope);
    surface(gTerrain, M.hillSlope, ridgeTop, 18.0, 8);
    addSlopeSkirt(ridgePeak, 21.5, ridgeTop, 17.9, M.hillSlope);
    surface(gTerrain, M.hillSlope, ridgePeak, 21.5, 8);
  }

  // Dark weathered grey-slate main courtyard walkway strip (17.jpg left foreground!)
  surface(gTerrain, M.slateWalk, [[3.8, -24.5], [6.4, -24.5], [6.4, 33.5], [3.8, 33.5]], PLAZA_Y + 0.014, 3);
  surface(gTerrain, M.slateWalk, [[-6.5, -25.2], [6.4, -25.2], [6.4, -22.8], [-6.5, -22.8]], PLAZA_Y + 0.014, 3);

  // Terrace edge red safety parapet walls, coping & white-capped balustrade along South edge
  const southRailPts = [[-22.0, 42.1], [-17.4, 42.2], [17.4, 42.2], [22.0, 33.5]];
  for (let i = 0; i < southRailPts.length - 1; i++) {
    const [x0, z0] = southRailPts[i], [x1, z1] = southRailPts[i + 1];
    const p0 = v(x0, PLAZA_Y + 0.48, z0), p1 = v(x1, PLAZA_Y + 0.48, z1);
    beam(gTerrain, M.redCurb, p0, p1, 0.28, 0.96);
    beam(gTerrain, M.graniteLight, p0.clone().add(v(0, 0.52, 0)), p1.clone().add(v(0, 0.52, 0)), 0.34, 0.10);
  }
  for (let bx = -7.2; bx <= 6.8; bx += 1.4) {
    box(gTerrain, M.whitePlaster, bx, PLAZA_Y + 0.55, 42.1, 0.14, 0.95, 0.14);
  }
  box(gTerrain, M.whitePlaster, -0.2, PLAZA_Y + 1.05, 42.1, 15.2, 0.12, 0.22);

  // Courtyard perimeter haloed standing golden Bodhisattvas & wall-top Arhats (15.jpg background!)
  const southWallArhats = [
    [-19.2, 39.2, 0.45], [-16.6, 41.2, 0.10], [-10.2, 41.4, 0.0], [-7.2, 41.4, 0.0],
    [6.8, 41.4, 0.0], [9.8, 41.4, 0.0], [15.4, 41.0, -0.25], [18.0, 38.6, -0.58], [19.8, 35.4, -0.78],
  ];
  for (const [ax, az, arot] of southWallArhats) {
    box(gTerrain, M.redCurb, ax, PLAZA_Y + 0.46, az, 1.05, 0.92, 0.95, arot);
    if (far) {
      cyl(gTerrain, M.gold, ax, PLAZA_Y + 1.72, az, 0.22, 1.60);
    } else {
      anchors.haloBuddhas.push({ p: gTerrain, pos: v(ax, PLAZA_Y + 0.92, az), scale: 0.96, rot: arot + PI });
    }
  }

  // Lower-level Vegetarian Canteen apron terrace grounded solidly to y = 0 (25.jpg)
  slab(gTerrain, M.retainWall, [[17.5, -22.5], [28.2, -22.5], [28.2, 4.5], [18.5, 4.5]], 0.0, 7.4, M.concrete, 4);

  // Helper: dense shoulder-to-shoulder hillside stair flight with red Arhat/Tai Sui pedestals,
  // concrete coping, shrubs planted between statues (14.jpg), and galvanized pipe handrails
  function addStairFlight(p0, p1, width, arhatCount, sideMask = 3, paintedRight = false) {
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
      const hSub = Math.max(0.24, sy + 0.16);
      box(gTerrain, M.retainWall, sx, hSub * 0.5, sz, width + 2.86, hSub, stepD + 0.36, yaw);
      box(gTerrain, M.granite, sx, sy - stepH * 0.35, sz, width, Math.abs(stepH) + 0.22, stepD + 0.08, yaw);
    }

    const sides = sideMask === 3 ? [-1, 1] : sideMask === 1 ? [-1] : [1];
    for (const s of sides) {
      const off = s * (width * 0.5 + 0.52);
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
        const u = lerp(0.08, 0.92, (k + 0.5) / pedSegs);
        const px = lerp(p0.x, p1.x, u) + nx * off;
        const py = lerp(p0.y, p1.y, u);
        const pz = lerp(p0.z, p1.z, u) + nz * off;
        // Ground red pedestal cleanly down into concrete stair body (ZERO floating red edge at 203°!)
        const pBot = Math.max(0.02, py - Math.abs(dy / pedSegs) * 0.65);
        const pTop = py + 0.88;
        const segLen = (horiz * 0.84) / pedSegs;
        box(gTerrain, M.redCurb, px, (pBot + pTop) * 0.5, pz, 0.86, pTop - pBot, segLen + 0.02, yaw);
        box(gTerrain, M.graniteLight, px, pTop + 0.025, pz, 0.90, 0.05, segLen + 0.04, yaw);
        const faceRot = yaw + (s > 0 ? -PI / 2 : PI / 2);
        // Climbing UP from p0 to p1: s < 0 is RIGHT side (polychrome Tai Sui in 14.jpg!), s > 0 is LEFT side (golden Arhats!)
        const isPainted = paintedRight && s < 0;
        if (far) {
          cyl(gTerrain, isPainted ? M.whiteStatue : M.gold, px, pTop + 0.56, pz, 0.24, 1.12);
          ball(gTerrain, isPainted ? M.creamWall : M.gold, px, pTop + 1.22, pz, 0.17);
        } else if (isPainted) {
          anchors.paintedSeated.push({ p: gTerrain, pos: v(px, pTop + 0.05, pz), scale: 1.0, rot: faceRot, variant: k });
        } else {
          anchors.seatedArhats.push({ p: gTerrain, pos: v(px, pTop + 0.05, pz), scale: 1.0, rot: faceRot });
        }
        // Leafy green shrubs planted between statues in the red planter beds (14.jpg!)
        if (!far && k < pedSegs - 1) {
          const uMid = (k + 1.0) / pedSegs;
          anchors.stairShrubs.push({
            pos: v(lerp(p0.x, p1.x, uMid) + nx * (off + s * 0.08), lerp(p0.y, p1.y, uMid) + 1.15, lerp(p0.z, p1.z, uMid) + nz * (off + s * 0.08)),
            scale: 0.58 + (k % 3) * 0.10,
          });
        }
      }
    }
  }

  // Main East Winding Arhat Staircase (all 5 zigzag flights fully exposed atop stepped hillside!)
  const L0 = v(48.8, 0.10, 15.2);
  const L1 = v(44.5, 2.55, 3.2);
  const L2 = v(35.0, 5.10, -4.5);
  const L3 = v(42.5, 7.60, -16.8);
  const L4 = v(31.5, 10.05, -27.0);
  const L5 = v(16.8, PLAZA_Y, -34.0);

  // Feathered tapering stone approach path extending smoothly from stair foot L0 into basemap (zero hard rectangular slab!)
  {
    const pPos = [], pUv = [], pCol = [];
    const segs = 5;
    for (let s = 0; s < segs; s++) {
      const t0 = s / segs, t1 = (s + 1) / segs;
      const a0 = Math.pow(1 - t0, 1.35), a1 = Math.pow(1 - t1, 1.35);
      const y0 = lerp(0.08, 0.015, t0), y1 = lerp(0.08, 0.015, t1);
      const lx0 = lerp(46.8, 50.6, t0), lz0 = lerp(15.6, 22.6, t0);
      const rx0 = lerp(51.0, 54.8, t0), rz0 = lerp(14.2, 21.2, t0);
      const lx1 = lerp(46.8, 50.6, t1), lz1 = lerp(15.6, 22.6, t1);
      const rx1 = lerp(51.0, 54.8, t1), rz1 = lerp(14.2, 21.2, t1);
      const pts = [
        [lx0, y0, lz0, a0], [rx0, y0, rz0, a0], [rx1, y1, rz1, a1],
        [lx0, y0, lz0, a0], [rx1, y1, rz1, a1], [lx1, y1, lz1, a1],
      ];
      for (const [px, py, pz, al] of pts) {
        pPos.push(px, py, pz); pUv.push(px * 0.3, pz * 0.3); pCol.push(0.62, 0.60, 0.56, al);
      }
    }
    const pg = new T.BufferGeometry();
    pg.setAttribute("position", new T.Float32BufferAttribute(pPos, 3));
    pg.setAttribute("uv", new T.Float32BufferAttribute(pUv, 2));
    pg.setAttribute("color", new T.Float32BufferAttribute(pCol, 4));
    pg.computeVertexNormals();
    const pm = new T.MeshStandardMaterial({ color: "#ffffff", roughness: 0.90, vertexColors: true, transparent: true, depthWrite: false });
    const pMesh = new T.Mesh(pg, pm);
    pMesh.renderOrder = -0.15;
    gTerrain.add(pMesh);
  }

  for (const [lp, rad] of [[L0, 2.5], [L1, 2.4], [L2, 2.3], [L3, 2.4], [L4, 2.2], [L5, 2.3]]) {
    const bh = Math.max(0.18, lp.y);
    box(gTerrain, M.retainWall, lp.x, bh * 0.5, lp.z, rad * 2, bh, rad * 2);
    box(gTerrain, M.granite, lp.x, lp.y + 0.05, lp.z, rad * 2 - 0.1, 0.12, rad * 2 - 0.1);
  }
  // Seated golden Guanyin/Buddha centerpiece at the NNE outer turn of Landing L1
  box(gTerrain, M.retainWall, L1.x + 2.1, L1.y * 0.5, L1.z - 1.5, 2.0, Math.max(0.2, L1.y), 1.8);
  box(gTerrain, M.redCurb, L1.x + 2.1, L1.y + 0.45, L1.z - 1.5, 1.8, 0.9, 1.6);
  if (!far) anchors.seatedArhats.push({ p: gTerrain, pos: v(L1.x + 2.1, L1.y + 0.90, L1.z - 1.5), scale: 1.25, rot: -2.2 });

  // Flights 1–5 (dense shoulder-to-shoulder rows; flights 4–5 carry golden left / painted Tai Sui right!)
  addStairFlight(L0, L1, 2.6, 6, 3, false);
  addStairFlight(L1, L2, 2.5, 6, 3, false);
  addStairFlight(L2, L3, 2.5, 6, 3, false);
  addStairFlight(L3, L4, 2.4, 7, 3, true);
  addStairFlight(L4, L5, 2.4, 8, 3, true);

  // East Arrival Promenade & Real Dark-Red Metal-Railed Ramp + Stepped Concrete Bank + Covered Walkway (16.jpg left!)
  box(gTerrain, M.retainWall, 13.8, PLAZA_Y * 0.5, -33.5, 5.8, PLAZA_Y, 21.0);
  box(gTerrain, M.pinkTile, 13.8, PLAZA_Y + 0.02, -33.5, 5.6, 0.08, 20.6);
  // Dark-red tubular vertical-picket safety rail along east promenade & curving ramp (16.jpg)
  beam(gTerrain, M.vermilionDark, v(16.4, PLAZA_Y + 1.06, -42.5), v(16.4, PLAZA_Y + 1.06, -23.0), 0.075, 0.075);
  beam(gTerrain, M.vermilionDark, v(16.4, PLAZA_Y + 0.55, -42.5), v(16.4, PLAZA_Y + 0.55, -23.0), 0.048, 0.048);
  beam(gTerrain, M.vermilionDark, v(16.4, PLAZA_Y + 1.06, -23.0), v(13.2, PLAZA_Y + 1.06, -23.0), 0.075, 0.075);
  for (let rz = -42.4; rz <= -23.0; rz += (far ? 2.4 : 0.70)) {
    cyl(gTerrain, M.vermilionDark, 16.4, PLAZA_Y + 0.54, rz, 0.026, 1.04);
  }
  // Stepped weathered granite/concrete slope terraces descending east & south of the promenade rail (16.jpg left!)
  for (let st = 0; st < 6; st++) {
    const sh = PLAZA_Y - 0.55 - st * 0.72;
    box(gTerrain, M.retainWall, 17.2 + st * 0.74, sh * 0.5, -26.5, 0.82, sh, 9.6);
  }
  // Low covered corrugated-roof walkway & open portal descending south along the ramp toward Canteen & courtyard (16.jpg left!)
  const wkP0 = v(13.8, 13.65, -23.0), wkP1 = v(19.6, 12.15, -23.0);
  const wkP2 = v(19.6, 12.15, -15.6), wkP3 = v(13.8, 13.65, -15.6);
  quad2(gTerrain, M.corrugatedRoof, wkP0, wkP1, wkP2, wkP3, 3, 4);
  box(gTerrain, M.vermilionDark, 13.85, 13.52, -19.3, 0.14, 0.24, 7.5);
  for (const sx of [14.0, 16.8, 19.3]) {
    for (const sz of [-22.6, -19.3, -16.0]) {
      cyl(gTerrain, M.vermilionDark, sx, 10.6, sz, 0.065, 5.2);
    }
  }

  // Upper Northeast Tai Sui Red-Walled Stair Corridor (14.jpg — gold left, polychrome Tai Sui right!)
  slab(gTerrain, M.retainWall, [[14.5, -40.5], [31.5, -49.5], [27.5, -53.2], [13.5, -44.2]], 0.0, PLAZA_Y, M.retainWall, 6);
  addStairFlight(v(16.8, PLAZA_Y, -41.8), v(28.5, PLAZA_Y + 3.4, -50.8), 2.2, 8, 3, true);

  // West Approach Staircase & Iconic Golden '萬佛寺' Arch Gate — lands cleanly OUTSIDE terraceOuter (ZERO buried arhats or floating fragments!)
  const W0 = v(-35.6, 4.4, 31.4);
  const W1 = v(-27.0, PLAZA_Y, 29.8);
  const wYaw = Math.atan2(W1.x - W0.x, W1.z - W0.z);
  box(gTerrain, M.retainWall, W0.x, 2.2, W0.z, 6.2, 4.4, 6.0, wYaw);
  box(gTerrain, M.granite, W0.x, 4.44, W0.z, 6.0, 0.10, 5.8, wYaw);
  // Top landing slab connecting W1 seamlessly onto the main courtyard terrace
  box(gTerrain, M.retainWall, -26.8, PLAZA_Y * 0.5, 29.75, 1.6, PLAZA_Y, 3.6);
  box(gTerrain, M.granite, -26.8, PLAZA_Y + 0.02, 29.75, 1.8, 0.10, 3.4);
  addStairFlight(W0, W1, 2.5, 4, 3, false);
  // Solid outer stone cheek walls along both edges of W0->W1 shielding stair red curbs from exterior 203° view!
  const wNx = Math.cos(wYaw), wNz = -Math.sin(wYaw);
  for (const s of [-1, 1]) {
    for (let ck = 0; ck < 6; ck++) {
      const t = (ck + 0.5) / 6;
      const cx = lerp(W0.x, W1.x, t) + wNx * s * 2.38;
      const cz = lerp(W0.z, W1.z, t) + wNz * s * 2.38;
      const ch = lerp(W0.y, W1.y, t) + 1.05;
      box(gTerrain, M.retainWall, cx, ch * 0.5, cz, 0.58, ch, 1.85, wYaw);
    }
  }

  // Golden Curved Arch Gate '萬佛寺' framing the 9-Storey Pagoda (with spear-tip finials on vertical pickets, 30.jpg!)
  const gateF = frame(gWings, -17.6, 26.5, 1.48);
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
    gf.box(M.gold, -s * 0.68, PLAZA_Y + 0.45, 0, 1.32, 0.08, 0.06);
    gf.box(M.gold, -s * 0.68, PLAZA_Y + 1.32, 0, 1.32, 0.07, 0.06);
    gf.box(M.gold, -s * 0.68, PLAZA_Y + 2.12, 0, 1.32, 0.045, 0.045);
    for (let p = 0; p < 6; p++) {
      const pu = -s * (0.14 + p * 0.215);
      const ph = 2.28 + 0.28 * Math.sin((p / 5) * PI);
      gf.cyl(M.gold, pu, PLAZA_Y + 0.12 + ph * 0.5, 0, 0.024, ph);
      const spPt = gf.pt(pu, PLAZA_Y + 0.12 + ph + 0.12, 0);
      inst(gWings, coneGeo, M.brightGold, spPt.x, spPt.y, spPt.z, 0.052, 0.26, 0.032, gf.angle);
    }
  }
  anchors.plaques.push({
    p: gWings, f: gateF, u: 0, y: PLAZA_Y + 4.10, d: 0.06, w: 3.15, h: 0.62,
    text: "萬佛寺", reverse: true, bg: "#c59e48", fg: "#2e2014", border: "#8e6a24", doubleSide: true,
  });

  // 2. ICONIC 9-STOREY HEXAGONAL TEN THOUSAND BUDDHAS PAGODA (萬佛塔, 2014-08)
  const pagX = 0.56, pagZ = 23.85;
  const floorHeights = [3.15, 2.22, 2.08, 1.94, 1.82, 1.72, 1.62, 1.52, 1.44];
  let curY = PLAZA_Y;

  // Clean flush low red hexagonal plinth hugging the wide ground floor (pagoda-west.jpg)
  hex(gPagoda, M.redCurb, pagX, PLAZA_Y + 0.24, pagZ, 4.02, 0.48, PI / 6);
  hex(gPagoda, M.vermilionDark, pagX, PLAZA_Y + 0.50, pagZ, 4.08, 0.05, PI / 6);

  for (let fl = 0; fl < 9; fl++) {
    const hFl = floorHeights[fl];
    const t = fl / 8;
    // Pronounced base-to-top taper (3.14 m -> 1.58 m) matching pagoda-south.jpg & pagoda-west.jpg!
    const rWall = lerp(3.14, 1.58, Math.pow(t, 0.92));
    // Thick, generously projecting eaves with stepped beige soffits
    const rEaveOut = rWall + lerp(1.18, 0.72, t);
    const eaveRise = lerp(0.62, 0.44, t);
    const lift = lerp(0.32, 0.22, t);
    const eaveThick = lerp(0.34, 0.22, t);

    hex(gPagoda, M.redBrick, pagX, curY + hFl * 0.5, pagZ, rWall, hFl, PI / 6);

    if (fl === 0) {
      const flatDist = rWall * Math.cos(PI / 6);
      const entF = frame(gPagoda, pagX, pagZ + flatDist, 0);
      // Semicircular arched open sanctuary doorway (29.jpg!) preserving Spatial Probe #2 (0.56,13.1,28.5 -> [1.3, 2.0])
      const archR = 0.66, springY = curY + 1.54;
      entF.box(M.nicheDark, 0, curY + 0.77, 0.04, archR * 2.0, 1.54, 0.08);
      const qDoorArch = new T.Quaternion().setFromAxisAngle(v(1, 0, 0), PI / 2);
      const archCtr = entF.pt(0, springY, 0.04);
      inst(gPagoda, cylGeo, M.nicheDark, archCtr.x, archCtr.y, archCtr.z, archR, 0.08, archR, qDoorArch);
      // Shadowed sanctuary altar & seated golden Buddha clearly visible inside the arched doorway (29.jpg!)
      entF.box(M.vermilionDark, 0, curY + 0.36, 0.22, 0.78, 0.72, 0.42);
      if (!far) {
        anchors.seatedArhats.push({ p: gPagoda, pos: entF.pt(0, curY + 0.72, 0.24), scale: 0.64, rot: 0 });
      }
      // Pale-stone arched jambs, curved semicircular arch surround & red brick upper spandrels (NO flat square grey lintel!)
      for (const s of [-1, 1]) {
        entF.box(M.graniteLight, s * 0.71, curY + 0.77, 0.20, 0.12, 1.54, 0.36);
        entF.box(M.redBrick, s * 0.72, springY + 0.56, 0.20, 0.32, 0.54, 0.32);
      }
      const nArchSeg = far ? 6 : 12;
      for (let ai = 0; ai < nArchSeg; ai++) {
        const a0 = (ai / nArchSeg) * PI, a1 = ((ai + 1) / nArchSeg) * PI;
        const p0 = entF.pt(Math.cos(a0) * 0.71, springY + Math.sin(a0) * 0.71, 0.22);
        const p1 = entF.pt(Math.cos(a1) * 0.71, springY + Math.sin(a1) * 0.71, 0.22);
        beam(gPagoda, M.graniteLight, p0, p1, 0.12, 0.36);
      }
      for (const s of [-1, 1]) {
        entF.box(M.redCurb, s * 1.48, curY + 0.48, 0.92, 0.78, 0.96, 1.72);
        entF.box(M.gold, s * 1.48, curY + 0.98, 0.92, 0.82, 0.05, 1.76);
        if (far) {
          entF.box(M.gold, s * 1.48, curY + 1.45, 1.28, 0.48, 0.88, 0.70);
        } else {
          anchors.lions.push({ p: gPagoda, pos: entF.pt(s * 1.48, curY + 1.00, 1.28), scale: 0.82, rot: s * 0.25 });
        }
      }
      // Verified black-and-gold Pagoda plaque + doorway vertical couplets (29.jpg 2014-08-06!)
      anchors.plaques.push(
        { p: gPagoda, f: entF, u: 0, y: curY + 2.66, d: 0.28, w: 1.08, h: 0.35, text: "萬佛塔", reverse: true, bg: "#201c1a", fg: "#d6b252", border: "#b58f38" },
        { p: gPagoda, f: entF, u:  1.00, y: curY + 1.32, d: 0.26, w: 0.32, h: 2.12, text: "運轉鴻鈞福星照", vertical: true, bg: "#1c1a18", fg: "#e2be56", border: "#9a7c34" },
        { p: gPagoda, f: entF, u: -1.00, y: curY + 1.32, d: 0.26, w: 0.32, h: 2.12, text: "登塔轉運運亨通", vertical: true, bg: "#1c1a18", fg: "#e2be56", border: "#9a7c34" }
      );
      // Clean flush-plinth golden Arhats & bonsai around faces 1..5 (keep west probe #5 clear!)
      for (const faceIdx of [1, 2, 3, 4, 5]) {
        const ang = faceIdx * (TAU / 6);
        const fx = pagX + Math.sin(ang) * (flatDist + 0.48);
        const fz = pagZ + Math.cos(ang) * (flatDist + 0.48);
        const pf = frame(gPagoda, fx, fz, ang);
        const slots = faceIdx === 4 ? [-0.95, 0.98] : [-0.95, 0.0, 0.95];
        for (const u of slots) {
          if (far) {
            pf.cyl(M.gold, u, curY + 1.00, 0.06, 0.22, 0.92);
          } else {
            anchors.seatedArhats.push({ p: gPagoda, pos: pf.pt(u, curY + 0.50, 0.06), scale: 0.92, rot: ang });
          }
        }
        if (!far && (faceIdx === 2 || faceIdx === 3)) {
          anchors.bonsais.push({ pos: pf.pt(0, PLAZA_Y, 1.00), rot: ang, scale: 0.86, greenPot: false });
        }
      }
    } else {
      const flatDist = rWall * Math.cos(PI / 6);
      const nw = lerp(0.80, 0.48, t);
      const nh = hFl * 0.52;
      for (let faceIdx = 0; faceIdx < 6; faceIdx++) {
        const ang = faceIdx * (TAU / 6);
        const nx = Math.sin(ang), nz = Math.cos(ang);
        const nf = frame(gPagoda, pagX + nx * flatDist, pagZ + nz * flatDist, ang);
        const archY = curY + hFl * 0.36;
        nf.box(M.nicheDark, 0, archY, 0.02, nw, nh * 0.76, 0.14);
        const qArch = new T.Quaternion().setFromAxisAngle(upVec, ang)
          .multiply(new T.Quaternion().setFromAxisAngle(v(1, 0, 0), PI / 2));
        const crownPt = nf.pt(0, archY + nh * 0.38, 0.02);
        inst(gPagoda, cylGeo, M.nicheDark, crownPt.x, crownPt.y, crownPt.z, nw * 0.50, 0.14, nw * 0.50, qArch);
        nf.box(M.gold, 0, curY + hFl * 0.14, 0.10, nw + 0.10, 0.08, 0.20);
        if (far) {
          nf.cyl(M.brightGold, 0, curY + hFl * 0.40, 0.12, nw * 0.32, nh * 0.68);
        } else {
          anchors.seatedArhats.push({
            p: gPagoda,
            pos: nf.pt(0, curY + hFl * 0.18, 0.12),
            scale: lerp(0.58, 0.38, t),
            rot: ang,
          });
        }
      }
    }

    const eaveY = curY + hFl - 0.12;
    addHexRoof(gPagoda, pagX, pagZ, eaveY, rWall * 0.92, rEaveOut, eaveRise, lift, fl === 8, !far, false, eaveThick);
    curY += hFl;
  }

  // Compact stepped orange-red hexagonal top cap + small gourd + slender golden needle spire (pagoda-west.jpg)
  const capY = curY + 0.40;
  hex(gPagoda, M.redBrick, pagX, capY + 0.22, pagZ, 0.72, 0.44, PI / 6);
  hex(gPagoda, M.vermilionDark, pagX, capY + 0.54, pagZ, 0.34, 0.20, PI / 6);
  hex(gPagoda, M.vermilion, pagX, capY + 0.80, pagZ, 0.48, 0.34, PI / 6);
  const spireBaseY = capY + 0.97;
  if (far) {
    inst(gPagoda, coneGeo, M.brightGold, pagX, spireBaseY + 1.29, pagZ, 0.11, 2.58, 0.11);
  } else {
    anchors.spires.push({ p: gPagoda, pos: v(pagX, spireBaseY, pagZ), scale: 1.0 });
  }

  // 3. MAIN TEMPLE BUILDING — TEN THOUSAND BUDDHAS HALL (萬佛殿, OSM way/329019991)
  const hallX = 0.72, hallZ = -35.22;
  const hallW = 19.0, hallD = 16.2;
  const hallF = frame(gMain, hallX, hallZ, 0);
  const floorY = PLAZA_Y + 0.86;

  hallF.box(M.granite, 0, PLAZA_Y + 0.43, 1.49, hallW, 0.86, 13.22);
  hallF.box(M.granite, -0.26, PLAZA_Y + 0.43, -6.61, hallW - 0.52, 0.86, 2.98);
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
    }
  }

  // SOLID SEALED MAN FAT DIN ENCLOSURE — lower East wall split around the 0.26 m physically recessed red door under '佛' (16.jpg!)
  const encZ = -1.15, encD = hallD - 2.3;
  hallF.box(M.vermilion, 0, floorY + 5.35, -hallD / 2 + 0.28, hallW, 10.7, 0.56);
  hallF.box(M.vermilion, -hallW / 2 + 0.28, floorY + 2.15, encZ, 0.56, 4.3, encD);
  // East lower wall (local z = -8.1 .. +5.8) split cleanly around recessed doorway opening (local z = -6.72 .. -5.12, y = PLAZA_Y .. PLAZA_Y + 2.95)
  hallF.box(M.vermilion, hallW / 2 - 0.28, PLAZA_Y + 2.58,  0.34, 0.56, 5.16, 10.92);
  hallF.box(M.vermilion, hallW / 2 - 0.28, PLAZA_Y + 2.58, -7.41, 0.56, 5.16,  1.38);
  hallF.box(M.vermilion, hallW / 2 - 0.28, PLAZA_Y + 4.06, -5.92, 0.56, 2.22,  1.60);
  hallF.box(M.vermilionDark, hallW / 2 - 0.44, PLAZA_Y + 1.48, -5.92, 0.24, 2.96, 1.62);
  // Full-depth upper side walls (z = -8.1 .. +8.1) sealing 100% flush into the front '萬佛' facade at BOTH corners!
  hallF.box(M.vermilion, -hallW / 2 + 0.28, floorY + 7.50, 0, 0.56, 6.45, hallD);
  hallF.box(M.vermilion,  hallW / 2 - 0.28, floorY + 7.50, 0, 0.56, 6.45, hallD);
  hallF.box(M.concrete, 0, floorY + 10.55, 0, hallW - 0.6, 0.42, hallD - 0.5);
  hallF.box(M.vermilionDark, 0, floorY + 10.82, -hallD / 2 + 0.28, hallW + 0.2, 0.36, 0.62);
  hallF.box(M.vermilionDark, -hallW / 2 + 0.28, floorY + 10.82, 0, 0.62, 0.36, hallD + 0.16);
  hallF.box(M.vermilionDark,  hallW / 2 - 0.28, floorY + 10.82, 0, 0.62, 0.36, hallD + 0.16);

  // Recessed porch back wall & dark shadowed crimson double-leaf temple doors (21.jpg)
  // Center opening (u = -2.2 .. +2.2) remains cleanly open for Spatial Probe #1!
  const frontWallZ = hallD / 2 - 2.65;
  hallF.box(M.vermilionDark, -7.85, floorY + 2.15, frontWallZ, 3.2, 4.3, 0.46);
  hallF.box(M.vermilionDark, -3.55, floorY + 2.15, frontWallZ, 1.5, 4.3, 0.46);
  hallF.box(M.vermilionDark, 3.55, floorY + 2.15, frontWallZ, 1.5, 4.3, 0.46);
  hallF.box(M.vermilionDark, 7.85, floorY + 2.15, frontWallZ, 3.2, 4.3, 0.46);
  hallF.box(M.vermilionDark, 0, floorY + 4.15, frontWallZ, hallW, 0.90, 0.52);
  // Dark porch ceiling shadow soffit & open swinging crimson door leaves flanking center doorway
  hallF.box(M.nicheDark, 0, floorY + 4.02, hallD / 2 - 1.38, hallW - 0.6, 0.14, 2.35);
  for (const s of [-1, 1]) {
    hallF.box(M.mahogany, s * 2.42, floorY + 1.82, frontWallZ + 0.45, 0.12, 3.55, 0.92);
    hallF.box(M.mahogany, s * 5.25, floorY + 1.82, frontWallZ - 0.10, 1.85, 3.45, 0.16);
    hallF.box(M.gold, s * 2.42, floorY + 1.82, frontWallZ + 0.72, 0.16, 0.16, 0.16);
  }

  // Deep shadowed sanctuary floor, ceiling & rear main Shakyamuni altar (31.jpg; Probe #1 hits main Buddha at ~13.7 m!)
  hallF.box(M.nicheDark, 0, floorY + 0.04, encZ, hallW - 1.1, 0.08, encD - 0.8);
  hallF.box(M.nicheDark, 0, floorY + 4.35, encZ, hallW - 1.1, 0.18, encD - 0.6);
  hallF.box(M.vermilionDark, 0, floorY + 0.68, -2.95, 6.2, 1.36, 2.1);
  hallF.box(M.gold, 0, floorY + 1.40, -2.95, 6.4, 0.12, 2.25);
  if (far) {
    hallF.cyl(M.gold, 0, floorY + 2.35, -2.95, 0.62, 1.55);
    ball(gMain, M.gold, hallX, floorY + 3.35, hallZ - 2.95, 0.34, 0.38, 0.34);
  }
  for (const ax of [-3.1, -1.6, 1.6, 3.1]) {
    hallF.cyl(M.vermilionDark, ax, floorY + 2.25, -2.0, 0.13, 4.4);
  }
  hallF.box(M.gold, 0, floorY + 4.22, -2.0, 6.8, 0.32, 0.32);

  for (const cx of [-9.1, -6.1, -3.25, 3.25, 6.1, 9.1]) {
    hallF.cyl(M.vermilion, cx, floorY + 2.05, hallD / 2 - 0.18, 0.24, 4.1);
    hallF.cyl(M.graniteLight, cx, floorY + 0.16, hallD / 2 - 0.18, 0.34, 0.32);
  }
  hallF.box(M.eaveSoffit, 0, floorY + 4.25, hallD / 2 - 1.15, hallW + 0.6, 0.24, 2.55);
  hallF.box(M.frieze, 0, floorY + 4.48, hallD / 2 + 0.16, hallW + 0.85, 0.84, 0.28);
  hallF.box(M.amberRoof, 0, floorY + 4.96, hallD / 2 + 0.32, hallW + 1.0, 0.24, 0.62);

  const pedCenterY = floorY + 7.82;
  const pedH = 5.95;
  hallF.box(M.vermilion, 0, pedCenterY, hallD / 2 - 0.35, hallW, pedH, 0.72);
  hallF.box(M.vermilionDark, 0, floorY + 10.88, hallD / 2 - 0.12, hallW + 0.6, 0.30, 1.05);
  ball(gMain, M.brightGold, hallX, floorY + 10.32, hallZ + hallD / 2 + 0.18, 0.46, 0.46, 0.22);
  inst(gMain, coneGeo, M.brightGold, hallX, floorY + 11.35, hallZ + hallD / 2 + 0.05, 0.26, 0.72, 0.16);

  if (far) {
    const bf = hallF.pt(0, pedCenterY, hallD / 2 + 0.04);
    const pGeo = new T.PlaneGeometry(hallW - 0.4, pedH - 0.2);
    const bm = new T.Mesh(pGeo, M.hallBanner);
    bm.position.copy(bf);
    gMain.add(bm);
  } else {
    anchors.dragons.push({ p: gMain, pos: hallF.pt(-4.85, pedCenterY + 0.22, hallD / 2 + 0.16), sx: 1.08, sy: 1.08, sz: 1.08 });
    anchors.dragons.push({ p: gMain, pos: hallF.pt(4.85, pedCenterY + 0.22, hallD / 2 + 0.16), sx: -1.08, sy: 1.08, sz: 1.08 });
    anchors.plaques.push({
      p: gMain, f: hallF, u: 0, y: pedCenterY - 0.05, d: hallD / 2 + 0.12, w: 2.35, h: 4.10,
      text: "萬佛", vertical: true, bg: "#a4242a", fg: "#dfb952", border: "#a4242a", frameless: true,
    });
  }

  anchors.plaques.push(
    { p: gMain, f: hallF, u: 0, y: floorY + 3.68, d: frontWallZ + 0.30, w: 3.15, h: 0.76, text: "萬佛殿", reverse: true, bg: "#201c1a", fg: "#d6b252", border: "#b58f38" },
    { p: gMain, f: hallF, u: -6.35, y: floorY + 3.68, d: frontWallZ + 0.30, w: 2.65, h: 0.68, text: "法海慈航", reverse: true, bg: "#201c1a", fg: "#d6b252", border: "#b58f38" },
    { p: gMain, f: hallF, u: 6.35, y: floorY + 3.68, d: frontWallZ + 0.30, w: 2.65, h: 0.68, text: "功德無量", reverse: true, bg: "#201c1a", fg: "#d6b252", border: "#b58f38" }
  );

  // EAST SIDE GABLE OF MAN FAT DIN (16.jpg — 3 top vents, sculpted 2.5D Maitreya, couplets,
  // 6 huge full-width gold-bordered '南無阿彌陀佛' panels, recessed red panel door, 6 Arhats + 5 bonsai!)
  const eastF = frame(gMain, hallX + hallW / 2 + 0.04, hallZ - 0.2, PI / 2);
  // 3 dark recessed top ventilation slots near gable parapet (16.jpg!)
  for (const vu of [-4.6, 0.0, 4.6]) {
    eastF.box(M.nicheDark, vu, PLAZA_Y + 10.65, 0.02, 2.35, 0.24, 0.14);
    eastF.box(M.vermilionDark, vu, PLAZA_Y + 10.80, 0.05, 2.48, 0.10, 0.18);
  }
  // Stepped red base plinth grouped cleanly beneath '南 無 阿 彌 陀' (stops at u = +4.10, leaving full 2.6 m open door bay under '佛'!)
  eastF.box(M.redCurb, -1.25, PLAZA_Y + 0.38, 0.62, 10.7, 0.76, 1.24);
  eastF.box(M.vermilionDark, -1.25, PLAZA_Y + 0.78, 0.62, 10.8, 0.05, 1.28);
  for (let i = 0; i < 6; i++) {
    const eu = lerp(-6.05, 3.25, i / 5);
    eastF.box(M.vermilionDark, eu, PLAZA_Y + 0.96, 0.56, 0.86, 0.34, 0.76);
    if (far) {
      eastF.cyl(M.gold, eu, PLAZA_Y + 1.56, 0.58, 0.25, 0.95);
    } else {
      anchors.seatedArhats.push({ p: gMain, pos: eastF.pt(eu, PLAZA_Y + 1.13, 0.58), scale: 0.95, rot: PI / 2 });
      if (i < 5) {
        const bu = lerp(-6.05, 3.25, (i + 0.5) / 5);
        anchors.bonsais.push({ pos: eastF.pt(bu, PLAZA_Y + 0.78, 0.72), rot: PI / 2, scale: 0.56, greenPot: false });
      }
    }
  }
  // Recessed matching crimson panelled door under '佛' (16.jpg)
  eastF.box(M.graniteLight, 5.72, PLAZA_Y + 0.05, -0.02, 1.62, 0.10, 0.42);
  eastF.box(M.vermilionDark, 5.72, PLAZA_Y + 2.93, -0.14, 1.60, 0.08, 0.24);
  eastF.box(M.vermilionDark, 4.94, PLAZA_Y + 1.50, -0.14, 0.08, 2.92, 0.24);
  eastF.box(M.vermilionDark, 6.50, PLAZA_Y + 1.50, -0.14, 0.08, 2.92, 0.24);
  eastF.box(M.vermilion, 5.72, PLAZA_Y + 1.48, -0.25, 1.48, 2.84, 0.06);
  eastF.box(M.vermilionDark, 5.72, PLAZA_Y + 2.38, -0.21, 1.46, 0.06, 0.04);
  eastF.box(M.vermilionDark, 5.72, PLAZA_Y + 1.18, -0.21, 1.46, 0.06, 0.04);
  eastF.box(M.vermilionDark, 5.72, PLAZA_Y + 1.48, -0.21, 0.045, 2.84, 0.03);
  for (const dx of [-0.36, 0.36]) {
    eastF.box(M.vermilionDark, 5.72 + dx, PLAZA_Y + 1.78, -0.22, 0.56, 1.02, 0.03);
    eastF.box(M.vermilion, 5.72 + dx, PLAZA_Y + 1.78, -0.20, 0.48, 0.94, 0.03);
    eastF.box(M.vermilionDark, 5.72 + dx, PLAZA_Y + 0.62, -0.22, 0.56, 0.96, 0.03);
    eastF.box(M.vermilion, 5.72 + dx, PLAZA_Y + 0.62, -0.20, 0.48, 0.88, 0.03);
  }
  eastF.box(M.gold, 5.56, PLAZA_Y + 1.24, -0.19, 0.06, 0.16, 0.05);
  // Six HUGE individual gold-bordered relief panels spanning almost full gable width (16.jpg!)
  const namoChars = ["南", "無", "阿", "彌", "陀", "佛"];
  for (let i = 0; i < 6; i++) {
    const cu = lerp(-5.75, 5.75, i / 5);
    anchors.plaques.push({
      p: gMain, f: eastF, u: cu, y: PLAZA_Y + 4.18, d: 0.08, w: 2.12, h: 2.48,
      text: namoChars[i], reverse: false, bg: "#9e2428", fg: "#e2be58", border: "#caa03c",
    });
  }
  anchors.plaques.push(
    { p: gMain, f: eastF, u: -4.85, y: PLAZA_Y + 8.05, d: 0.08, w: 0.72, h: 3.95, text: "大肚能容容天下難容之事", vertical: true, bg: "#9c2428", fg: "#e2be58", border: "#caa03c" },
    { p: gMain, f: eastF, u: 4.85, y: PLAZA_Y + 8.05, d: 0.08, w: 0.72, h: 3.95, text: "開口便笑笑天下可笑之人", vertical: true, bg: "#9c2428", fg: "#e2be58", border: "#caa03c" }
  );

  // Rear west annex structure (way/1187508632) — PHANTOM east white corner shed (13.0, -43.0) REMOVED!
  box(gMain, M.creamWall, -14.1, PLAZA_Y + 1.75, -42.9, 6.9, 3.5, 2.25);
  box(gMain, M.wingRoof, -14.1, PLAZA_Y + 3.65, -42.9, 7.4, 0.32, 2.75);

  // 4. CENTRAL 6-PILLAR HEXAGONAL SKANDA / GUANYIN PAVILION (六角亭: 韋馱亭／觀音亭)
  const pavR = 3.56;
  const pavApothem = pavR * Math.cos(PI / 6);
  // Hexagonal stepped granite plinth & gold-fluted inner hexagonal pedestal (skanda.jpg!)
  hex(gPavilion, M.granite, 0, PLAZA_Y + 0.14, 0, pavR + 0.72, 0.28, PI / 6);
  hex(gPavilion, M.gold, 0, PLAZA_Y + 0.54, 0, 2.52, 0.56, PI / 6);
  hex(gPavilion, M.vermilionDark, 0, PLAZA_Y + 0.85, 0, 2.44, 0.08, PI / 6);
  if (!far) {
    const pedFlat = 2.52 * Math.cos(PI / 6);
    for (let sideIdx = 0; sideIdx < 6; sideIdx++) {
      const ang = sideIdx * (TAU / 6);
      const pf = frame(gPavilion, Math.sin(ang) * pedFlat, Math.cos(ang) * pedFlat, ang);
      for (let u = -1.04; u <= 1.05; u += 0.35) {
        pf.box(M.brightGold, u, PLAZA_Y + 0.54, 0.03, 0.07, 0.50, 0.05);
      }
    }
  }

  // 6 Vermilion Hexagonal Pavilion Columns at 0°, 60°, 120°, 180°, 240°, 300° (flat bays facing +Z & -Z!)
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * TAU;
    const cx = pavR * Math.cos(a), cz = pavR * Math.sin(a);
    cyl(gPavilion, M.vermilion, cx, PLAZA_Y + 2.38, cz, 0.23, 4.42);
    cyl(gPavilion, M.emerald, cx, PLAZA_Y + 0.32, cz, 0.35, 0.22);
    cyl(gPavilion, M.gold, cx, PLAZA_Y + 0.48, cz, 0.30, 0.12);
    cyl(gPavilion, M.emerald, cx, PLAZA_Y + 0.58, cz, 0.27, 0.10);
    if (far) {
      const na = ((i + 1) / 6) * TAU;
      const mx = (cx + pavR * Math.cos(na)) * 0.5, mz = (cz + pavR * Math.sin(na)) * 0.5;
      box(gPavilion, M.frieze, mx, PLAZA_Y + 4.18, mz, pavR + 0.1, 0.70, 0.24, -a - PI / 6);
    }
  }

  // Sweeping 6-Slope Hexagonal Pyramidal Orange Glazed Tile Roof (六坡攢尖頂, monastery-05.jpg & skanda.jpg!)
  addHexRoof(gPavilion, 0, 0, PLAZA_Y + 4.54, 0.16, pavR + 1.12, 3.28, 0.56, true, false, true, 0.20);

  // Authentic plaques: 韋馱亭 facing -Z (Man Fat Din & Cauldron, skanda.jpg), 觀音亭 facing +Z (Pagoda, monastery-05.jpg)
  anchors.plaques.push(
    { p: gPavilion, f: frame(gPavilion, 0, -pavApothem, PI), u: 0, y: PLAZA_Y + 4.18, d: 0.24, w: 1.50, h: 0.56, text: "韋馱亭", reverse: true, bg: "#8c2226", fg: "#e2be56", border: "#c69e3c" },
    { p: gPavilion, f: frame(gPavilion, 0, pavApothem, 0), u: 0, y: PLAZA_Y + 4.18, d: 0.24, w: 1.50, h: 0.56, text: "觀音亭", reverse: true, bg: "#8c2226", fg: "#e2be56", border: "#c69e3c" }
  );

  // Central Sanctuary Statues (far-mode clean silhouettes; close/details.js mounts sculpted Blender Weituo & Guanyin!)
  if (far) {
    cyl(gPavilion, M.whiteStatue, 0, PLAZA_Y + 1.25, 0, 1.45, 0.48);
    cyl(gPavilion, M.brightGold, 0, PLAZA_Y + 2.35, -1.05, 0.48, 2.25);
    cyl(gPavilion, M.whiteStatue, 0, PLAZA_Y + 2.25, 1.05, 0.56, 1.85);
    ball(gPavilion, M.brightGold, 0, PLAZA_Y + 3.45, 1.05, 0.25, 0.30, 0.24);
  }
  // Red wooden '廣種福田' donation box in front of Weituo Pavilion (27.jpg!)
  anchors.donationBoxes.push({ p: gPavilion, pos: v(-0.95, PLAZA_Y, -3.95), rot: PI });
  // Slender unroofed 3-legged bronze censer prominently visible in bottom-left foreground of 27.jpg!
  anchors.tripodCensers.push({ p: gPavilion, pos: v(2.55, PLAZA_Y, -6.15), scale: 1.0 });

  // Giant Courtyard Incense Cauldron on 3-stepped pink-terracotta circular pedestal (17.jpg)
  const caulX = 0.55, caulZ = -16.2;
  cyl(gPavilion, M.pinkTile, caulX, PLAZA_Y + 0.10, caulZ, 3.25, 0.20);
  cyl(gPavilion, M.pinkTile, caulX, PLAZA_Y + 0.30, caulZ, 2.75, 0.20);
  cyl(gPavilion, M.pinkTile, caulX, PLAZA_Y + 0.50, caulZ, 2.25, 0.20);
  if (far) {
    cyl(gPavilion, M.bronze, caulX, PLAZA_Y + 1.55, caulZ, 1.05, 1.45);
    inst(gPavilion, coneGeo, M.greenTileRoof, caulX, PLAZA_Y + 3.45, caulZ, 1.38, 0.65, 1.38);
  } else {
    anchors.cauldrons.push({ p: gPavilion, pos: v(caulX, PLAZA_Y + 0.60, caulZ), scale: 1.06, rot: 0 });
  }
  // Smaller green-canopy cauldron in front of Guanyin Pavilion (21.jpg!) & Samantabhadra cauldron
  cyl(gPavilion, M.pinkTile, 0.55, PLAZA_Y + 0.14, 7.6, 1.12, 0.28);
  cyl(gSouthPavs, M.redCurb, -11.8, PLAZA_Y + 0.22, 29.2, 0.72, 0.44);
  if (far) {
    cyl(gPavilion, M.bronze, 0.55, PLAZA_Y + 1.12, 7.6, 0.64, 1.25);
    inst(gPavilion, coneGeo, M.greenTileRoof, 0.55, PLAZA_Y + 2.25, 7.6, 0.85, 0.42, 0.85);
    cyl(gSouthPavs, M.bronze, -11.8, PLAZA_Y + 1.18, 29.2, 0.58, 1.15);
  } else {
    anchors.cauldrons.push(
      { p: gPavilion, pos: v(0.55, PLAZA_Y + 0.28, 7.6), scale: 0.64, rot: PI / 4 },
      { p: gSouthPavs, pos: v(-11.8, PLAZA_Y + 0.44, 29.2), scale: 0.62, rot: -PI / 5 }
    );
  }

  // 5. FLANKING COURTYARD WINGS, OPEN BUDDHA SHELTER, ARHAT GALLERY, TOWER RED HALL & CANTEEN
  // A) West Northern Arhat Gallery (pale weathered ochre-cream wall, TRUE 0.18 m recessed barred windows, 13 standing Arhats — 17, 21.jpg)
  box(gWings, M.creamWall, -11.7, PLAZA_Y + 1.90, -14.2, 5.96, 3.8, 19.6);
  // Projecting front facade frame creating real physical 0.18 m window reveals around glass
  box(gWings, M.creamWall, -8.62, PLAZA_Y + 0.68, -14.2, 0.20, 1.36, 19.6);
  box(gWings, M.creamWall, -8.62, PLAZA_Y + 3.38, -14.2, 0.20, 0.84, 19.6);
  for (let pz = -23.8; pz <= -4.5; pz += 4.6) {
    box(gWings, M.creamWall, -8.62, PLAZA_Y + 2.16, pz, 0.20, 1.62, 2.40);
  }
  box(gWings, M.corrugatedRoof, -11.2, PLAZA_Y + 4.02, -14.2, 8.2, 0.20, 20.4);
  for (let wz = -21.5; wz <= -7.0; wz += 4.6) {
    box(gWings, M.nicheDark, -8.72, PLAZA_Y + 2.15, wz, 0.08, 1.60, 2.20);
    box(gWings, M.glass, -8.67, PLAZA_Y + 2.15, wz, 0.04, 1.56, 2.14);
    box(gWings, M.whitePlaster, -8.52, PLAZA_Y + 2.96, wz, 0.18, 0.09, 2.28);
    box(gWings, M.whitePlaster, -8.52, PLAZA_Y + 1.34, wz, 0.18, 0.09, 2.28);
    for (let bx = -0.8; bx <= 0.81; bx += 0.4) {
      box(gWings, M.blackIron, -8.56, PLAZA_Y + 2.15, wz + bx, 0.04, 1.62, 0.04);
    }
  }
  box(gWings, M.redCurb, -7.85, PLAZA_Y + 0.32, -14.2, 1.35, 0.64, 19.4);
  for (let i = 0; i < 13; i++) {
    const az = lerp(-23.0, -5.4, i / 12);
    if (far) {
      cyl(gWings, M.gold, -7.82, PLAZA_Y + 1.54, az, 0.23, 1.72);
    } else {
      anchors.standingArhats.push({ p: gWings, pos: v(-7.82, PLAZA_Y + 0.64, az), scale: 1.0, rot: PI / 2 });
    }
  }

  // B) West Southern Colonnade (closed pitched gables + vermilion-trimmed rear wall -> ZERO bare white/yellow box!)
  const wColF = frame(gWings, -14.6, 5.2, 0.08);
  wColF.box(M.creamWall, -1.65, PLAZA_Y + 1.85, 0, 2.2, 3.7, 16.4);
  wColF.box(M.vermilion, -2.78, PLAZA_Y + 0.48, 0, 0.08, 0.96, 16.4);
  wColF.box(M.frieze, -2.78, PLAZA_Y + 3.42, 0, 0.10, 0.42, 16.4);
  wColF.box(M.granite, 0.5, PLAZA_Y + 0.22, 0, 3.2, 0.44, 16.6);
  wColF.box(M.frieze, 1.85, PLAZA_Y + 3.45, 0, 0.26, 0.52, 16.4);
  for (let i = 0; i < 5; i++) {
    wColF.cyl(M.vermilion, 1.85, PLAZA_Y + 1.95, lerp(-7.5, 7.5, i / 4), 0.18, 3.2);
  }
  const wRoofTopA = wColF.pt(-0.5, PLAZA_Y + 5.15, -8.6);
  const wRoofTopB = wColF.pt(-0.5, PLAZA_Y + 5.15, 8.6);
  const wRoofEaveA = wColF.pt(2.65, PLAZA_Y + 3.55, -8.6);
  const wRoofEaveB = wColF.pt(2.65, PLAZA_Y + 3.55, 8.6);
  const wRoofBackA = wColF.pt(-3.35, PLAZA_Y + 3.55, -8.6);
  const wRoofBackB = wColF.pt(-3.35, PLAZA_Y + 3.55, 8.6);
  quad2(gWings, M.amberRoof, wRoofEaveA, wRoofEaveB, wRoofTopB, wRoofTopA, 11, 2.5);
  quad2(gWings, M.amberRoof, wRoofTopA, wRoofTopB, wRoofBackB, wRoofBackA, 11, 2.5);
  quad(gWings, far ? M.eaveSoffit : M.eaveDripWhite, wRoofEaveA.clone().add(v(0, -0.18, 0)), wRoofEaveB.clone().add(v(0, -0.18, 0)), wRoofEaveB, wRoofEaveA, 16, 1);
  // Closed triangular vermilion gables on north & south ends so roof sits neatly over wall
  for (const gz of [-8.2, 8.2]) {
    const gL = wColF.pt(-2.75, PLAZA_Y + 3.65, gz), gR = wColF.pt(1.90, PLAZA_Y + 3.65, gz), gT = wColF.pt(-0.5, PLAZA_Y + 5.08, gz);
    face(gWings, M.vermilion, gz > 0 ? [gL, gR, gT] : [gR, gL, gT], [0, 0, 1, 0, 0.5, 1]);
  }
  beam(gWings, M.ridgeTrim, wRoofTopA.clone().add(v(0, 0.08, 0)), wRoofTopB.clone().add(v(0, 0.08, 0)), 0.18, 0.20);
  anchors.chiwens.push(
    { p: gWings, pos: wRoofTopA.clone().add(v(0, 0.10, 0)), scale: 0.72, rot: -PI / 2 + 0.08, mat: M.ridgeTrim },
    { p: gWings, pos: wRoofTopB.clone().add(v(0, 0.10, 0)), scale: 0.72, rot: PI / 2 + 0.08, mat: M.ridgeTrim }
  );
  for (let i = 0; i < 8; i++) {
    if (!far) anchors.standingArhats.push({ p: gWings, pos: wColF.pt(0.25, PLAZA_Y + 0.44, lerp(-6.6, 6.6, i / 7)), scale: 1.0, rot: PI / 2 + 0.08 });
  }

  // C) South-West Temple Hall (OSM way/1187508635) with recessed barred windows & pitched orange tiled roof
  const swF = frame(gWings, -23.0, 23.2, 0.05);
  swF.box(M.vermilion, 0, PLAZA_Y + 1.80, 0, 5.4, 3.6, 13.0);
  swF.box(M.frieze, 2.74, PLAZA_Y + 3.35, 0, 0.14, 0.45, 13.0);
  for (let wz = -4.2; wz <= 4.2; wz += 2.8) {
    swF.box(M.nicheDark, 2.66, PLAZA_Y + 1.85, wz, 0.14, 1.45, 1.55);
    swF.box(M.glass, 2.72, PLAZA_Y + 1.85, wz, 0.04, 1.40, 1.50);
    swF.box(M.whitePlaster, 2.75, PLAZA_Y + 2.58, wz, 0.08, 0.08, 1.62);
    swF.box(M.whitePlaster, 2.75, PLAZA_Y + 1.12, wz, 0.08, 0.08, 1.62);
    swF.box(M.blackIron, 2.75, PLAZA_Y + 1.85, wz, 0.05, 1.44, 0.05);
  }
  const swTopA = swF.pt(0, PLAZA_Y + 4.95, -6.9), swTopB = swF.pt(0, PLAZA_Y + 4.95, 6.9);
  quad2(gWings, M.amberRoof, swF.pt(3.35, PLAZA_Y + 3.48, -6.9), swF.pt(3.35, PLAZA_Y + 3.48, 6.9), swTopB, swTopA, 9, 2.2);
  quad2(gWings, M.amberRoof, swTopA, swTopB, swF.pt(-3.35, PLAZA_Y + 3.48, 6.9), swF.pt(-3.35, PLAZA_Y + 3.48, -6.9), 9, 2.2);
  beam(gWings, M.ridgeTrim, swTopA.clone().add(v(0, 0.08, 0)), swTopB.clone().add(v(0, 0.08, 0)), 0.16, 0.18);

  // D) East Northern Mural & Arhat Gallery (way/435018860 north, recessed barred windows & dressed east rear facade — ZERO blank white box in 25.jpg!)
  box(gWings, M.creamWall, 12.6, PLAZA_Y + 2.05, -14.2, 6.56, 4.1, 16.0);
  // Courtyard-facing (-X) projecting frame around recessed windows
  box(gWings, M.creamWall, 9.24, PLAZA_Y + 0.54, -14.2, 0.18, 1.08, 16.0);
  box(gWings, M.creamWall, 9.24, PLAZA_Y + 3.48, -14.2, 0.18, 1.24, 16.0);
  box(gWings, M.corrugatedRoof, 12.2, PLAZA_Y + 4.22, -14.2, 8.4, 0.20, 16.8);
  // Dress East exterior face (x = 15.88) & North passage end wall (z = -22.2, visible in 16.jpg left!) with red trim & portal!
  box(gWings, M.vermilionDark, 15.92, PLAZA_Y + 0.45, -14.2, 0.10, 0.90, 16.05);
  box(gWings, M.vermilion, 15.94, PLAZA_Y + 3.88, -14.2, 0.14, 0.34, 16.10);
  box(gWings, M.vermilionDark, 12.6, PLAZA_Y + 3.88, -22.24, 6.70, 0.36, 0.16);
  box(gWings, M.vermilionDark, 12.6, PLAZA_Y + 0.45, -22.24, 6.70, 0.90, 0.12);
  box(gWings, M.mahogany, 12.6, PLAZA_Y + 1.55, -22.24, 2.20, 2.55, 0.16);
  box(gWings, M.frieze, 12.6, PLAZA_Y + 3.22, -22.26, 5.80, 0.56, 0.12);
  for (let i = 0; i < 5; i++) {
    const wz = lerp(-20.2, -8.2, i / 4);
    box(gWings, M.nicheDark, 9.31, PLAZA_Y + 1.95, wz, 0.08, 1.80, 2.00);
    box(gWings, M.glass, 9.26, PLAZA_Y + 1.95, wz, 0.04, 1.76, 1.94);
    box(gWings, M.whitePlaster, 9.16, PLAZA_Y + 2.86, wz, 0.16, 0.09, 2.12);
    box(gWings, M.whitePlaster, 9.16, PLAZA_Y + 1.04, wz, 0.16, 0.09, 2.12);
    box(gWings, M.blackIron, 9.18, PLAZA_Y + 1.95, wz, 0.04, 1.82, 0.05);
    // East rear facade recessed dark glass window & pilaster
    box(gWings, M.nicheDark, 15.90, PLAZA_Y + 2.25, wz, 0.10, 1.22, 1.38);
    box(gWings, M.glass, 15.94, PLAZA_Y + 2.25, wz, 0.04, 1.18, 1.34);
    box(gWings, M.whitePlaster, 15.98, PLAZA_Y + 2.88, wz, 0.12, 0.08, 1.48);
    box(gWings, M.whitePlaster, 15.98, PLAZA_Y + 1.62, wz, 0.12, 0.08, 1.48);
    box(gWings, M.vermilionDark, 15.93, PLAZA_Y + 2.05, wz + 1.5, 0.12, 4.10, 0.24);
    if (!far) {
      anchors.murals.push({ p: gWings, pos: v(9.13, PLAZA_Y + 3.42, wz), w: 2.35, h: 0.72, rot: -PI / 2, idx: i });
      anchors.lanterns.push({ p: gWings, pos: v(8.25, PLAZA_Y + 3.74, wz) });
    }
  }
  box(gWings, M.redCurb, 8.55, PLAZA_Y + 0.30, -14.2, 1.32, 0.60, 15.8);
  for (let i = 0; i < 12; i++) {
    const az = lerp(-21.2, -7.2, i / 11);
    if (far) {
      cyl(gWings, M.gold, 8.52, PLAZA_Y + 1.50, az, 0.23, 1.72);
    } else {
      anchors.standingArhats.push({ p: gWings, pos: v(8.52, PLAZA_Y + 0.60, az), scale: 1.0, rot: -PI / 2 });
    }
  }

  // D2) Open Dark-Red Steel-Framed Corrugated-Roof Buddha Shelter visibly positioned right of Guanyin Pavilion (21.jpg right, 27.jpg left!)
  const shF = frame(gWings, 11.4, -3.6, 0);
  shF.box(M.vermilionDark, 1.1, PLAZA_Y + 0.42, 0, 2.2, 0.84, 7.6);
  for (const sx of [-2.4, 2.4]) {
    for (const sz of [-3.6, 0.0, 3.6]) {
      shF.cyl(M.vermilionDark, sx, PLAZA_Y + 1.98, sz, 0.075, 3.96);
    }
    beam(gWings, M.vermilionDark, shF.pt(sx, PLAZA_Y + 3.92, -3.7), shF.pt(sx, PLAZA_Y + 3.92, 3.7), 0.11, 0.11);
  }
  for (const sz of [-3.6, 0.0, 3.6]) {
    beam(gWings, M.vermilionDark, shF.pt(-2.5, PLAZA_Y + 3.92, sz), shF.pt(2.5, PLAZA_Y + 3.92, sz), 0.10, 0.10);
    beam(gWings, M.vermilionDark, shF.pt(-2.5, PLAZA_Y + 3.92, sz), shF.pt(0, PLAZA_Y + 4.58, sz), 0.09, 0.09);
    beam(gWings, M.vermilionDark, shF.pt(2.5, PLAZA_Y + 3.92, sz), shF.pt(0, PLAZA_Y + 4.58, sz), 0.09, 0.09);
  }
  quad2(gWings, M.corrugatedRoof, shF.pt(-2.8, PLAZA_Y + 3.95, -4.0), shF.pt(-2.8, PLAZA_Y + 3.95, 4.0), shF.pt(0, PLAZA_Y + 4.66, 4.0), shF.pt(0, PLAZA_Y + 4.66, -4.0), 4, 2);
  quad2(gWings, M.corrugatedRoof, shF.pt(0, PLAZA_Y + 4.66, -4.0), shF.pt(0, PLAZA_Y + 4.66, 4.0), shF.pt(2.8, PLAZA_Y + 3.95, 4.0), shF.pt(2.8, PLAZA_Y + 3.95, -4.0), 4, 2);
  for (let i = 0; i < 6; i++) {
    const sz = lerp(-3.0, 3.0, i / 5);
    if (far) {
      shF.cyl(M.gold, 0.85, PLAZA_Y + 1.65, sz, 0.25, 1.55);
    } else {
      anchors.seatedArhats.push({ p: gWings, pos: shF.pt(0.85, PLAZA_Y + 0.84, sz), scale: 1.15, rot: -PI / 2 });
    }
  }

  // E) East Southern Open 18-Arhats Gallery (way/435018860 south — 20.jpg & 27.jpg!)
  const eColF = frame(gWings, 15.8, 13.0, -0.04);
  // Shadowed interior back wall + warm dressed exterior east face (25.jpg & 20.jpg!)
  eColF.box(M.creamWall, 2.25, PLAZA_Y + 1.95, 0, 2.3, 3.9, 23.8);
  eColF.box(M.concrete, 0.96, PLAZA_Y + 2.02, 0, 0.28, 3.6, 23.6);
  eColF.box(M.vermilionDark, 3.44, PLAZA_Y + 0.45, 0, 0.12, 0.90, 23.85);
  eColF.box(M.vermilion, 3.45, PLAZA_Y + 3.68, 0, 0.14, 0.36, 23.90);
  eColF.box(M.vermilionDark, 2.1, PLAZA_Y + 1.95, 11.95, 2.65, 3.90, 0.12);
  for (let ez = -9.6; ez <= 9.61; ez += 3.84) {
    eColF.box(M.vermilionDark, 3.45, PLAZA_Y + 1.95, ez, 0.14, 3.90, 0.26);
    eColF.box(M.nicheDark, 3.42, PLAZA_Y + 2.35, ez + 1.92, 0.10, 1.05, 1.48);
    eColF.box(M.glass, 3.46, PLAZA_Y + 2.35, ez + 1.92, 0.04, 1.00, 1.44);
    eColF.box(M.whitePlaster, 3.49, PLAZA_Y + 2.89, ez + 1.92, 0.12, 0.08, 1.58);
    eColF.box(M.whitePlaster, 3.49, PLAZA_Y + 1.81, ez + 1.92, 0.12, 0.08, 1.58);
  }
  // 2-tier brown-grey tiled step platform (20.jpg!)
  eColF.box(M.granite, -1.25, PLAZA_Y + 0.16, 0, 3.2, 0.32, 23.8);
  eColF.box(M.concreteDark, 0.05, PLAZA_Y + 0.56, 0, 1.85, 0.48, 23.4);
  eColF.box(M.frieze, -2.25, PLAZA_Y + 3.55, 0, 0.26, 0.54, 23.6);
  // Dark shadowed gallery ceiling soffit under roof (20.jpg!)
  eColF.box(M.concreteDark, -0.55, PLAZA_Y + 3.68, 0, 3.4, 0.14, 23.6);
  for (let i = 0; i < 6; i++) {
    const cz = lerp(-10.8, 10.8, i / 5);
    eColF.cyl(M.vermilion, -2.25, PLAZA_Y + 1.98, cz, 0.19, 3.30);
    eColF.cyl(M.granite, -2.25, PLAZA_Y + 0.42, cz, 0.28, 0.22);
  }
  const eRoofTopA = eColF.pt(0.4, PLAZA_Y + 5.25, -12.4);
  const eRoofTopB = eColF.pt(0.4, PLAZA_Y + 5.25, 12.4);
  const eRoofEaveA = eColF.pt(-3.15, PLAZA_Y + 3.55, -12.4);
  const eRoofEaveB = eColF.pt(-3.15, PLAZA_Y + 3.55, 12.4);
  const eRoofBackA = eColF.pt(3.8, PLAZA_Y + 3.80, -12.4);
  const eRoofBackB = eColF.pt(3.8, PLAZA_Y + 3.80, 12.4);
  quad2(gWings, M.amberRoof, eRoofTopA, eRoofTopB, eRoofEaveB, eRoofEaveA, 15, 2.6);
  quad2(gWings, M.amberRoof, eRoofBackA, eRoofBackB, eRoofTopB, eRoofTopA, 15, 2.6);
  // FIXED outward-facing (-X) scalloped white circular drip-cap eave trim (瓦當／滴水, 20.jpg!)
  quad2(gWings, far ? M.eaveSoffit : M.eaveDripWhite, eRoofEaveA.clone().add(v(0, -0.22, 0)), eRoofEaveB.clone().add(v(0, -0.22, 0)), eRoofEaveB, eRoofEaveA, 26, 1);
  beam(gWings, M.ridgeTrim, eRoofTopA.clone().add(v(0, 0.08, 0)), eRoofTopB.clone().add(v(0, 0.08, 0)), 0.18, 0.20);
  anchors.chiwens.push(
    { p: gWings, pos: eRoofTopA.clone().add(v(0, 0.10, 0)), scale: 0.72, rot: -PI / 2 - 0.04, mat: M.ridgeTrim },
    { p: gWings, pos: eRoofTopB.clone().add(v(0, 0.10, 0)), scale: 0.72, rot: PI / 2 - 0.04, mat: M.ridgeTrim }
  );
  // 12 Polychrome painted standing 18 Arhats on upper step + furnishings (20.jpg!)
  for (let i = 0; i < 12; i++) {
    const az = lerp(-10.2, 10.2, i / 11);
    if (far) {
      eColF.cyl(i % 2 ? M.cerulean : M.amberRoof, 0.05, PLAZA_Y + 1.65, az, 0.24, 1.72);
    } else {
      anchors.paintedStanding.push({ p: gWings, pos: eColF.pt(0.05, PLAZA_Y + 0.80, az), scale: 1.0, rot: -PI / 2 - 0.04, variant: i % 4, idx: i });
      anchors.galleryFurnish.push({ f: eColF, az, idx: i });
    }
  }
  // 3 red donation boxes on lower step + 3 slender unroofed 3-legged bronze censers & rectangular bonsai in front (20.jpg!)
  for (const dz of [-6.8, 0.0, 6.8]) {
    anchors.donationBoxes.push({ p: gWings, pos: eColF.pt(-1.15, PLAZA_Y + 0.32, dz), rot: -PI / 2 - 0.04 });
    anchors.tripodCensers.push({ p: gWings, pos: eColF.pt(-4.2, PLAZA_Y, dz + 0.8), scale: 0.94 });
    if (!far) anchors.bonsais.push({ pos: eColF.pt(-2.85, PLAZA_Y, dz - 1.4), rot: -PI / 2 - 0.04, scale: 0.92, greenPot: false });
  }
  // Adjacent corrugated-metal side room & dark iron barred gate cleanly abutting south end of East Arhat Gallery (20.jpg far right!)
  eColF.box(M.corrugatedRoof, 1.05, PLAZA_Y + 1.78, 13.4, 4.4, 3.56, 3.8);
  eColF.box(M.corrugatedRoof, 0.65, PLAZA_Y + 3.68, 13.4, 5.6, 0.16, 4.4);
  eColF.box(M.nicheDark, -1.16, PLAZA_Y + 1.25, 13.2, 0.12, 2.40, 1.56);
  eColF.box(M.blackIron, -1.22, PLAZA_Y + 2.45, 13.2, 0.08, 0.08, 1.62);
  eColF.box(M.blackIron, -1.22, PLAZA_Y + 1.25, 13.2, 0.06, 0.06, 1.62);
  for (let gi = -3; gi <= 3; gi++) {
    eColF.box(M.blackIron, -1.22, PLAZA_Y + 1.25, 13.2 + gi * 0.23, 0.04, 2.38, 0.04);
  }

  // E2) Tower-Side Red Glazed-Tile Building with Ornate Blue-Gold Arched Plaque, Scalloped Yellow Awning & Recessed Timber Door (28.jpg bottom-left!)
  const trF = frame(gWings, 12.6, 28.6, -0.62);
  trF.box(M.redBrick, 0, PLAZA_Y + 1.95, 0, 5.2, 3.9, 5.4);
  trF.box(M.concrete, 0, PLAZA_Y + 3.96, 0, 5.5, 0.16, 5.7);
  // Granite doorstep, recessed wooden doorframe & warm interior panelled doors (NO black void!)
  trF.box(M.graniteLight, -2.72, PLAZA_Y + 0.09, 0, 0.56, 0.18, 2.65);
  trF.box(M.mahogany, -2.62, PLAZA_Y + 2.42, 0, 0.22, 0.16, 2.44);
  trF.box(M.mahogany, -2.62, PLAZA_Y + 1.28, -1.14, 0.22, 2.36, 0.16);
  trF.box(M.mahogany, -2.62, PLAZA_Y + 1.28,  1.14, 0.22, 2.36, 0.16);
  trF.box(M.vermilionDark, -2.48, PLAZA_Y + 1.26, 0, 0.12, 2.28, 2.12);
  trF.box(M.mahogany, -2.54, PLAZA_Y + 1.26, -0.52, 0.06, 2.16, 0.96);
  trF.box(M.mahogany, -2.54, PLAZA_Y + 1.26,  0.52, 0.06, 2.16, 0.96);
  trF.box(M.gold, -2.58, PLAZA_Y + 1.24, -0.08, 0.04, 0.18, 0.06);
  trF.box(M.gold, -2.58, PLAZA_Y + 1.24,  0.08, 0.04, 0.18, 0.06);
  // Yellow rain awning over doorway (scalloped fringe valance added in close/details.js!)
  const awnA = trF.pt(-2.62, PLAZA_Y + 2.68, -1.55), awnB = trF.pt(-2.62, PLAZA_Y + 2.68, 1.55);
  const awnC = trF.pt(-4.15, PLAZA_Y + 2.12, 1.55), awnD = trF.pt(-4.15, PLAZA_Y + 2.12, -1.55);
  quad2(gWings, M.awnyYellow, awnA, awnB, awnC, awnD, 2, 1);
  anchors.towerRedDoor = trF;
  anchors.tripodCensers.push({ p: gWings, pos: trF.pt(-4.6, PLAZA_Y, -1.5), scale: 0.92 });

  // F) Lower-Level Pale-Yellow Vegetarian Canteen on East Hillside Cut (25.jpg, 113°!)
  box(gWings, M.yellowCanteen, 21.7, 9.35, -9.0, 6.60, 3.8, 24.5);
  // Projecting front yellow facade spandrel, header & vertical piers (east face x = 25.22 -> real 0.22 m reveal shadow!)
  box(gWings, M.yellowCanteen, 25.11, 8.12, -9.0, 0.22, 1.38, 24.5);
  box(gWings, M.yellowCanteen, 25.11, 10.84, -9.0, 0.22, 0.84, 24.5);
  box(gWings, M.yellowCanteen, 25.11, 9.62, -20.78, 0.22, 1.66, 0.96);
  box(gWings, M.yellowCanteen, 25.11, 9.62, 2.78, 0.22, 1.66, 0.96);
  for (let wz = -19.5; wz <= 1.5; wz += 2.6) {
    if (wz < 1.4) box(gWings, M.yellowCanteen, 25.11, 9.62, wz + 1.3, 0.22, 1.66, 1.04);
    box(gWings, M.nicheDark, 24.99, 9.62, wz, 0.06, 1.58, 1.52);
    box(gWings, M.glass, 25.04, 9.62, wz, 0.04, 1.54, 1.48);
    box(gWings, M.whitePlaster, 25.16, 10.42, wz, 0.18, 0.08, 1.62);
    box(gWings, M.whitePlaster, 25.16, 8.82, wz, 0.20, 0.08, 1.64);
    box(gWings, M.whitePlaster, 25.14, 9.62, wz - 0.76, 0.14, 1.62, 0.08);
    box(gWings, M.whitePlaster, 25.14, 9.62, wz + 0.76, 0.14, 1.62, 0.08);
    box(gWings, M.whitePlaster, 25.11, 9.62, wz, 0.07, 1.56, 0.05);
    box(gWings, M.whitePlaster, 25.11, 9.95, wz, 0.06, 0.045, 1.50);
    box(gWings, M.whitePlaster, 25.11, 9.28, wz, 0.06, 0.045, 1.50);
    if (!far && Math.abs(Math.round(wz)) % 2 === 1) {
      box(gWings, M.vermilion, 25.065, 9.52, wz + 0.34, 0.02, 0.20, 0.20, 0);
    }
  }
  box(gWings, M.corrugatedRoof, 22.8, 11.35, -9.0, 9.6, 0.18, 26.2);
  box(gWings, M.concreteDark, 22.8, 11.24, -9.0, 9.7, 0.10, 26.3);
  box(gWings, M.corrugatedRoof, 26.8, 8.95, -9.0, 3.4, 0.12, 23.0);
  beam(gWings, M.vermilionDark, v(27.8, 8.45, -21.5), v(27.8, 8.45, 3.8), 0.08, 0.08);
  for (let rz = -21.0; rz <= 3.5; rz += 3.0) {
    cyl(gWings, M.vermilionDark, 27.8, 7.92, rz, 0.035, 1.05);
  }

  // 6. TWIN SOUTH BODHISATTVA PAVILIONS (普賢亭 & 文殊亭, 15.jpg & samantabhadra.jpg)
  function buildBodhisattvaPavilion(cx, cz, angle, isElephant) {
    const pf = frame(gSouthPavs, cx, cz, angle);
    const pw = 5.4, pd = 5.0;
    pf.box(M.graniteLight, 0, PLAZA_Y + 0.18, 0, pw + 0.85, 0.36, pd + 0.85);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const ux = sx * (pw / 2 - 0.32), uz = sz * (pd / 2 - 0.32);
        pf.cyl(M.vermilion, ux, PLAZA_Y + 2.28, uz, 0.20, 4.10);
        pf.cyl(M.granite, ux, PLAZA_Y + 0.42, uz, 0.30, 0.22);
        // Painted green-white-gold geometric column capital bands (15.jpg — ornate openwork 雀替 added in close/details.js!)
        pf.cyl(M.emerald, ux, PLAZA_Y + 3.86, uz, 0.225, 0.34);
        pf.cyl(M.gold, ux, PLAZA_Y + 3.66, uz, 0.22, 0.07);
        pf.cyl(M.whitePlaster, ux, PLAZA_Y + 4.06, uz, 0.23, 0.09);
      }
    }
    pf.box(M.vermilion, 0, PLAZA_Y + 4.04, pd / 2 - 0.32, pw - 0.4, 0.56, 0.26);
    pf.box(M.vermilion, 0, PLAZA_Y + 4.04, -(pd / 2 - 0.32), pw - 0.4, 0.56, 0.26);
    pf.box(M.vermilion, -(pw / 2 - 0.32), PLAZA_Y + 4.04, 0, 0.26, 0.56, pd - 0.4);
    pf.box(M.vermilion, pw / 2 - 0.32, PLAZA_Y + 4.04, 0, 0.26, 0.56, pd - 0.4);
    pf.box(M.whitePlaster, 0, PLAZA_Y + 4.30, 0, pw - 0.5, 0.12, pd - 0.5);

    addHipGableRoof(pf, PLAZA_Y + 4.30, pw, pd, 2.42, 1.18);

    if (!far) {
      // Flanking rectangular terracotta-pot cloud-pruned banyan bonsai at front corners (15.jpg; ornate black-gold railings added in close/details.js!)
      const rw = pw / 2 + 0.30, rd = pd / 2 + 0.30;
      anchors.bonsais.push(
        { pos: pf.pt(-rw + 0.15, PLAZA_Y, -(rd + 0.72)), rot: angle, scale: 1.08, greenPot: false },
        { pos: pf.pt(rw - 0.15, PLAZA_Y, -(rd + 0.72)), rot: angle, scale: 1.08, greenPot: false }
      );
    }

    if (far) {
      if (isElephant) {
        const bp = pf.pt(0, PLAZA_Y + 1.48, 0.1);
        ball(gSouthPavs, M.whiteStatue, bp.x, bp.y, bp.z, 0.85, 0.72, 1.12);
        pf.cyl(M.emerald, 0, PLAZA_Y + 2.68, 0.08, 0.38, 1.05);
      } else {
        pf.box(M.concreteDark, 0, PLAZA_Y + 0.56, 0, 2.35, 0.42, 1.85);
        const bp = pf.pt(0.15, PLAZA_Y + 1.42, 0.15);
        ball(gSouthPavs, M.blueLion, bp.x, bp.y, bp.z, 0.68, 0.58, 0.96);
        pf.cyl(M.mahogany, 0.12, PLAZA_Y + 2.52, 0.12, 0.40, 1.08);
      }
    }
    return pf;
  }

  anchors.pavilionFrames.samantabhadra = buildBodhisattvaPavilion(-12.2, 37.4, -0.68, true);
  anchors.pavilionFrames.manjusri = buildBodhisattvaPavilion(11.7, 37.6, 0.68, false);

  // 7. SHARED HK_PROPS WILD HILLSIDE BANYANS, TAPERED NORFOLK PINES, BONSAI & HILLSIDE FOREST
  const P = window.HK_PROPS;
  const banyanSpecs = [
    [-16.5, 20.5, -52.0, 14.0, 16.5, "dome",      0.16, 0.14, "spring", 5801],
    [ 15.2, 20.0, -51.8, 14.0, 16.0, "tiered",    0.16, 0.14, "spring", 5803],
    [-33.0, 19.5, -24.5, 13.8, 15.5, "tiered",    0.17, 0.14, "summer", 5804],
    [-32.8, 19.2,   5.0, 14.2, 15.8, "spreading", 0.20, 0.14, "spring", 5805],
    [ 29.5, 10.8,  24.0, 16.5, 15.5, "spreading", 0.20, 0.14, "spring", 5807],
  ];
  for (const [x, y, z, height, spread, form, density, aerialRoots, season, s] of banyanSpecs) {
    const tr = P.tree({ species: "banyan", height, spread, form, density, aerialRoots, season, seed: s }, detail);
    tr.position.set(x, y, z);
    gPlanting.add(tr);
  }

  // 3 compact HK_PROPS potted topiaries flanking L1 landing & secondary entrance (keeps "topiary" prop active!)
  const potSpots = [
    [v(L1.x + 2.5, L1.y, L1.z - 2.35), 1.18, 0.88, 6011],
    [v(L1.x + 3.4, L1.y, L1.z - 2.10), 1.15, 0.86, 6012],
    [v(-15.8, PLAZA_Y, 24.4), 1.38, 0.92, 6013],
  ];
  for (const [pt, height, spread, s] of potSpots) {
    const pot = P.topiary({ form: "pot", height, spread, seed: s }, detail);
    pot.position.copy(pt);
    gPlanting.add(pot);
  }

  // Courtyard rectangular glazed/terracotta-pot cloud-pruned banyan bonsai (15, 17, 20, 21, 27, 28.jpg!)
  const courtyardBonsais = [
    [v(-3.8, PLAZA_Y,  4.2),  0.15, 1.06, true],
    [v(-4.2, PLAZA_Y,  2.1),  0.10, 1.02, true],
    [v(-4.2, PLAZA_Y, -0.4),  0.00, 0.98, true],
    [v( 3.9, PLAZA_Y,  4.2), -0.15, 1.04, true],
    [v(-3.9, PLAZA_Y, -4.1),  0.10, 0.98, true],
    [v( 3.9, PLAZA_Y, -4.1), -0.10, 0.98, true],
    [v(-2.8, PLAZA_Y, -12.6), 0.25, 1.12, false],
    [v(-4.4, PLAZA_Y, 21.8),  0.40, 0.96, false],
    [v( 5.4, PLAZA_Y, 21.8), -0.40, 0.96, false],
    [hallF.pt(-5.2, PLAZA_Y, hallD / 2 + 1.35), 0.0, 1.08, true],
    [hallF.pt( 5.2, PLAZA_Y, hallD / 2 + 1.35), 0.0, 1.08, true],
  ];
  for (const [pos, rot, scale, greenPot] of courtyardBonsais) {
    if (far) {
      box(gPlanting, greenPot ? M.glazedPotGreen : M.terracottaPot, pos.x, pos.y + 0.18, pos.z, 0.9, 0.34, 0.65, rot);
      ball(gPlanting, M.foliageDeep, pos.x, pos.y + 1.05 * scale, pos.z, 0.68 * scale, 0.38 * scale, 0.62 * scale);
    } else {
      anchors.bonsais.push({ pos, rot, scale, greenPot });
    }
  }

  // Tall conical Norfolk Island Pines (南洋杉) rooted ONLY on courtyard rim & rising hillside slopes (ZERO smooth poles in eye-street/near!)
  const pineSpecs = [
    [  8.6, PLAZA_Y, -23.6, 14.0, 2.5], // Iconic tall pine framing 14.jpg & beside Pagoda in 16.jpg!
    [ 12.2, PLAZA_Y, -45.6, 14.6, 2.6], // Behind NE gable corner (clear BEHIND 16.jpg camera, visible in 14.jpg!)
    [-12.2, PLAZA_Y + 0.2, -44.2, 15.2, 2.8],
    [ 27.5, 11.4,  16.0, 18.0, 2.6],    // Rising from East mountain slope behind Arhat Gallery (20, 27.jpg!)
    [ 27.2, 11.4,  32.5, 17.5, 2.6],    // SE slope behind Manjusri & Pagoda (15, 17, 28.jpg!)
    [-29.5, 11.5,  37.5, 13.5, 2.5],    // SW slope behind Samantabhadra
    [-32.5, 22.0,  -8.5, 14.8, 2.8],    // West mountain slope crest (25.jpg!)
    [  0.5, 26.5, -53.2, 13.5, 2.6],    // North mountain ridge crest
  ];
  for (const [x, y, z, h, r] of pineSpecs) {
    if (far) {
      const fy = Math.min(y, 12.5);
      cyl(gPlanting, M.barkDark, x, fy + h * 0.25, z, 0.16, h * 0.50);
      for (let t = 0; t < 4; t++) {
        const ty = fy + lerp(h * 0.18, h * 0.58, t / 3);
        const tr = r * lerp(1.0, 0.28, t / 3);
        inst(gPlanting, coneGeo, M.pineNeedle, x, ty, z, tr, h * 0.20, tr);
      }
    } else {
      anchors.pines.push({ pos: v(x, y, z), h, r });
    }
  }

  // Organic staggered subtropical canopy domes across the rising hillside (varied heights/sizes -> natural forest, NO flat black wall!)
  const woodlandSpots = [
    [-31, 16.0, -52.5, 5.4], [-22, 22.0, -53.0, 5.8], [-12, 25.0, -53.2, 6.2], [ -3, 24.5, -53.4, 5.8],
    [  7, 25.2, -53.2, 6.0], [ 15, 23.5, -52.8, 5.6], [ 23, 21.0, -52.0, 5.4], [ 30, 15.5, -51.5, 5.0],
    [-25, 13.5, -48.2, 4.8], [-13, 16.8, -49.2, 5.2], [  1, 18.2, -49.5, 5.4], [ 14, 16.5, -49.2, 5.2], [ 24, 13.5, -48.2, 4.8],
    [-34.5, 21.5, -44.0, 5.8], [-34.0, 22.8, -32.0, 6.0], [-34.5, 21.8, -19.5, 5.8], [-34.0, 23.2,  -7.5, 6.2],
    [-34.5, 21.6,   4.5, 5.8], [-33.8, 22.4,  15.5, 6.0], [-32.5, 21.0,  24.0, 5.6],
    [-30.5, 15.0, -39.0, 5.0], [-30.0, 16.2, -26.5, 5.2], [-30.5, 15.6, -13.5, 5.2], [-30.0, 16.4,  -1.5, 5.2], [-30.5, 15.2,  10.5, 5.0],
    [-31.0, 11.8,  36.5, 5.4], [-26.5, 11.2,  38.5, 4.8],
    [ 28.5, 13.2,  18.5, 5.4], [ 29.0, 13.8,  26.0, 5.8], [ 28.0, 13.4,  33.5, 5.4],
    [ 38.5,  7.0, -33.0, 4.6], [ 33.0,  9.2, -42.5, 4.8],
  ];
  for (const [x, y, z, r] of woodlandSpots) {
    if (far) {
      const fy = Math.min(y, 13.8);
      ball(gPlanting, (x + z) % 2 === 0 ? M.foliageLush : M.foliageDeep, x, fy + r * 0.45, z, r * 0.85, r * 0.55, r * 0.85);
    } else {
      anchors.hillCrowns.push({ pos: v(x, y, z), r });
    }
  }

  // Ground contact shadows under major courtyard plinths, cauldron, and pagoda
  hk.contact(gPavilion, caulX, PLAZA_Y + 0.015, caulZ, 7.2, 7.2, 0.42);
  hk.contact(gPavilion, 0, PLAZA_Y + 0.015, 0, 9.6, 9.6, 0.36);
  hk.contact(gPagoda, pagX, PLAZA_Y + 0.015, pagZ, 8.8, 8.8, 0.40);

  if (!far) {
    window.tenThousandBuddhasCloseDetails({
      T, M, hk, PLAZA_Y,
      groups: { gTerrain, gPagoda, gMain, gPavilion, gWings, gSouthPavs, gPlanting, gNight },
      geos: { boxGeo, cylGeo, thinCylGeo, coneGeo, sphereGeo, smallBallGeo },
      inst, box, cyl, hex, ball, beam, quad, quad2, surface, addSlopeSkirt, addFeatheredSlope, frame, makeTex, rand, anchors,
      hallF, eastF, pavR, pagX, pagZ, v, lerp, clamp, PI, TAU,
    });
  }

  // FLUSH BATCHED FACETS & INSTANCED MESHES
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

  // CURATED VIEWER CAMERAS & EYE-LEVEL MATCH CAMERAS (y = 1.6 m above terrace/steps!)
  root.userData.detailViews = {
    overview: {
      target: [4, 17, 2],
      theta: 0.62,
      phi: 1.06,
      distance: 112,
      fieldOfView: 38,
      mobile: { distance: 136, fieldOfView: 42 },
      note: "依萬佛山勢抬升的沙田萬佛寺建築群，前排九層橙紅收分六角萬佛塔、六柱六角韋馱觀音亭、大香爐及 2014 年全金雙龍萬佛殿與五百羅漢登山天梯一脈相連。",
    },
    pagoda: {
      target: [0.56, 22.0, 23.85],
      theta: 0.28,
      phi: 1.44,
      distance: 28,
      fieldOfView: 46,
      mobile: { distance: 35, fieldOfView: 50 },
      note: "九層橙紅磚收分六角萬佛塔（三級歷史建築，2014-08 狀態），由下至上明顯收窄，圓拱佛龕供奉金佛、厚實外伸飛簷配米色簷底、掛角風鈴及緊湊細針塔剎。",
    },
    hall: {
      target: [0.7, 17.6, -27.5],
      theta: 0.05,
      phi: 1.48,
      distance: 22.5,
      fieldOfView: 52,
      mobile: { distance: 27, fieldOfView: 56 },
      note: "1957 年落成的萬佛殿（2014-08 狀態，三級歷史建築）：朱紅立面高浮雕全金雙龍祥雲、金雲浪底帶與「萬佛」金字，前設綠瓦頂大香爐與金獅。",
    },
    courtyard: {
      target: [0.2, 16.2, 7.5],
      theta: 3.04,
      phi: 1.48,
      distance: 21.5,
      fieldOfView: 50,
      mobile: { distance: 26, fieldOfView: 54 },
      note: "自大香爐望向中庭六柱六角「韋馱亭／觀音亭」、東翼彩繪十八羅漢廊、紅架金像棚與後方九層橙紅收分萬佛塔。",
    },
    stairs: {
      target: [38.0, 6.2, -7.0],
      theta: 1.15,
      phi: 1.24,
      distance: 36,
      fieldOfView: 46,
      mobile: { distance: 44, fieldOfView: 50 },
      note: "沿萬佛山東坡之字形盤升的五百羅漢登山天梯，五段石階夾道密排金羅漢與彩繪坐像、灌木及綠林山坡。",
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
      note: "萬佛殿東牆立體金身彌勒佛浮雕、對聯與六塊巨型「南無阿彌陀佛」金字，下方依山築設淺黃色齋堂與紅欄杆斜道。",
    },
    roofs: {
      target: [4, 14, -2],
      theta: 0.42,
      phi: 0.62,
      distance: 116,
      fieldOfView: 38,
      mobile: { distance: 138, fieldOfView: 42 },
      note: "高空俯瞰全寺佈局：萬佛殿平頂、東西羅漢廊與紅架金像棚、六柱六角韋馱觀音亭、九層萬佛塔及普賢文殊二亭依中軸展開。",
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
    // Standing eye-level terrace & staircase comparison cameras (eye = 1.6 m above courtyard / steps!)
    m_stairs:      { target: [16.8, 14.5, -34.2], theta:  1.12, phi: 1.70, distance: 15.8, fieldOfView: 56 }, // 14.jpg: climbing stairs (gold left, painted right!)
    m_manjusri:    { target: [11.7, 14.8,  37.6], theta: -2.46, phi: 1.70, distance:  9.4, fieldOfView: 56 }, // 15.jpg: open courtyard looking SE straight into Manjusri Pavilion!
    m_gable:       { target: [10.0, 16.5, -33.2], theta:  2.61, phi: 1.79, distance: 12.8, fieldOfView: 68 }, // 16.jpg: unobstructed NE corner -> HUGE 佛 + tall recessed red door right, full Maitreya center, ramp/walkway/Pagoda left!
    m_cauldron:    { target: [ 0.2, 15.0,  -9.5], theta:  2.88, phi: 1.68, distance: 13.5, fieldOfView: 58 }, // 17.jpg: eye-level 13.6 m across pink round cauldron -> Weituo -> Pagoda
    m_arhat_close: { target: [10.8, 13.8, -35.2], theta:  1.15, phi: 1.60, distance:  4.2, fieldOfView: 46 }, // 18/19.jpg: eye-level close-up of sculpted golden Arhats
    m_gallery:     { target: [15.6, 14.5,  19.0], theta: -1.30, phi: 1.64, distance: 11.2, fieldOfView: 60 }, // 20.jpg: East 18-Arhats Gallery + unobstructed corrugated side room & iron gate + mountain forest!
    m_guanyin:     { target: [ 0.6, 15.8,  -4.2], theta: -0.34, phi: 1.71, distance: 16.5, fieldOfView: 60 }, // 21.jpg: SW looking NE -> Guanyin Pavilion, FULL Man Fat Din front facade & Red-Steel Shelter!
    m_canteen:     { target: [10.0, 15.8,   9.5], theta:  2.36, phi: 1.63, distance: 34.5, fieldOfView: 50 }, // 25.jpg: NE-to-SW across yellow Canteen recessed windows -> Square Pavilion, Pagoda & Mountain Forest!
    m_weituo:      { target: [ 0.2, 15.2,   0.4], theta:  2.72, phi: 1.72, distance: 11.5, fieldOfView: 58 }, // 27.jpg: eye-level facing Weituo Pavilion, foreground tripod censer, gallery & Pagoda!
    m_pagoda:      { target: [ 2.8, 19.2,  24.5], theta:  3.08, phi: 1.82, distance: 20.5, fieldOfView: 60 }, // 28.jpg: eye-level looking SSE at Pagoda, ornate Golden Dragon Shrine & Red Hall!
  };

  root.userData.setPreviewView = (viewId) => {
    const isNight = viewId === "night";
    gNight.visible = isNight;
    if (hk.strength) hk.strength.value = isNight ? 0.12 : 1.0;
  };

  hk.finish();
  return root;
};
