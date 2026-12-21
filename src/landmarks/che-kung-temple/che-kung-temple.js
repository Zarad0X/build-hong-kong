/* Sha Tin Che Kung Temple (沙田車公廟), 7 Che Kung Miu Road, Tai Wai, Sha Tin.
 * Local metres about [114.1829285, 22.3734065], heading 52.75°:
 *   +Z faces SW (232.75°) Main Entrance Gatehouse & Chui Tin St forecourt;
 *   -Z faces NE (52.75°) Main Hall (車公殿) & Grade II Old Che Kung Temple (車公古廟);
 *   -X faces NW (322.75°) Drum Tower (鼓樓) & Che Kung Miu Road;
 *   +X faces SE (142.75°) Bell Tower (鐘樓) & Yuen Shan wooded slope.
 * Footprints derived from OSM way/137331476, 137331553, 137331575, 137331578,
 * 137331587, 137331570 & 137331592; architectural state reflects 2018–2025 photos. */
window.buildCheKungTemple = function buildCheKungTemple(detail) {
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

  // Top-level groups (ground, planting & night are registered as scenery; all temple structures pickable)
  const gGround = grp("ck_ground");
  const gGate = grp("ck_gatehouse");
  const gCloister = grp("ck_cloister");
  const gTowers = grp("ck_bell_drum_towers");
  const gCourt = grp("ck_courtyard");
  const gMain = grp("ck_main_hall");
  const gOld = grp("ck_old_temple");
  const gRear = grp("ck_rear_wings");
  const gPlanting = grp("ck_planting");
  const gNight = grp("ck_night");

  // Deterministic PRNG for procedural textures and foliage
  let seed = 19940203;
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

  // Procedural masonry, courtyard granite, terracotta brick, Lingnan grey brick & emerald ceramic tiles
  function ashlarTex(baseRGB, joint, rows, cols, jitter = 16) {
    return makeTex(256, 256, (c, w, h) => {
      c.fillStyle = joint;
      c.fillRect(0, 0, w, h);
      const cw = w / cols, ch = h / rows;
      for (let j = 0; j < rows; j++) {
        for (let i = -1; i <= cols; i++) {
          const x = (i + (j % 2) * 0.5) * cw;
          const y = j * ch;
          const d = Math.round((rand() - 0.5) * jitter);
          c.fillStyle = `rgb(${baseRGB.map(n => clamp(n + d, 0, 255)).join(",")})`;
          c.fillRect(x + 1.2, y + 1.2, cw - 2.3, ch - 2.3);
          c.fillStyle = "rgba(255,252,244,0.12)";
          c.fillRect(x + 1.2, y + 1.2, cw - 2.3, 1.3);
        }
      }
      for (let k = 0; k < 2200; k++) {
        c.fillStyle = k % 3 ? "rgba(38,40,38,0.12)" : "rgba(255,252,246,0.12)";
        const s = 0.6 + rand() * 1.4;
        c.fillRect(rand() * w, rand() * h, s, s);
      }
    });
  }

  function roofTileTex(palette, baseHex, highlight) {
    return makeTex(256, 256, (c, w, h) => {
      c.fillStyle = baseHex;
      c.fillRect(0, 0, w, h);
      for (let x = 0; x < w; x += 16) {
        c.fillStyle = palette[Math.floor(rand() * palette.length)];
        c.fillRect(x + 1, 0, 13.5, h);
        c.fillStyle = highlight;
        c.fillRect(x + 3.5, 0, 2.8, h);
        c.fillStyle = "rgba(10,32,20,0.34)";
        c.fillRect(x + 13.2, 0, 2.6, h);
        for (let y = 0; y < h; y += 22) {
          c.fillStyle = "rgba(12,34,22,0.28)";
          c.fillRect(x + 1, y + ((x >> 4) % 2) * 3, 14, 1.6);
        }
      }
    });
  }

  const courtPaveTex = ashlarTex([190, 192, 188], "#8d908b", 8, 8, 14);
  courtPaveTex.repeat.set(16, 16);
  const terracePaveTex = ashlarTex([210, 211, 206], "#a4a6a0", 6, 6, 10);
  terracePaveTex.repeat.set(9, 9);
  const foreBrickTex = ashlarTex([174, 120, 102], "#8f7d72", 14, 8, 18);
  foreBrickTex.repeat.set(14, 4);
  const greyBrickTex = ashlarTex([92, 102, 106], "#d2d4ce", 14, 6, 16);
  greyBrickTex.repeat.set(3, 2);
  const graniteBaseTex = ashlarTex([168, 164, 152], "#88847a", 5, 4, 14);
  const pebbleTex = makeTex(256, 256, (c, w, h) => {
    c.fillStyle = "#8a8d86";
    c.fillRect(0, 0, w, h);
    for (let k = 0; k < 420; k++) {
      const px = rand() * w, py = rand() * h;
      const rx = 3 + rand() * 5.5, ry = 2.5 + rand() * 4.5;
      const g = 105 + Math.floor(rand() * 68);
      c.fillStyle = `rgb(${g},${g + 2},${g - 3})`;
      c.beginPath();
      c.ellipse(px, py, rx, ry, rand() * PI, 0, TAU);
      c.fill();
    }
  });
  pebbleTex.repeat.set(8, 6);

  const gardenTex = makeTex(256, 256, (c, w, h) => {
    c.fillStyle = "#526946";
    c.fillRect(0, 0, w, h);
    for (let k = 0; k < 3600; k++) {
      c.fillStyle = k % 3 === 0 ? "rgba(102,130,78,0.22)" : k % 3 === 1 ? "rgba(46,66,40,0.24)" : "rgba(128,120,92,0.14)";
      const s = 1 + rand() * 4.5;
      c.fillRect(rand() * w, rand() * h, s, s);
    }
  });
  gardenTex.repeat.set(14, 16);

  const emeraldTileTex = roofTileTex(
    ["#1e6a49", "#247652", "#1b5f41", "#2a805a", "#216e4c", "#1c6546"],
    "#144831",
    "rgba(180,245,212,0.34)"
  );
  const oldGreenTileTex = roofTileTex(
    ["#2c8669", "#24785d", "#349274", "#288064", "#227258"],
    "#185642",
    "rgba(195,250,232,0.36)"
  );

  // Main Hall signature gilded cloud-scroll medallion relief frieze (main-2018.jpg)
  const goldMedallionTex = makeTex(256, 128, (c, w, h) => {
    c.fillStyle = "#292725";
    c.fillRect(0, 0, w, h);
    // Multi-lobed ornate symmetrical Chinese ruyi cloud-scroll cluster
    const drawCloudLobe = (cx, cy, rx, ry) => {
      c.fillStyle = "#d9a938";
      c.beginPath();
      c.ellipse(cx, cy, rx, ry, 0, 0, TAU);
      c.fill();
      c.strokeStyle = "#f5d774";
      c.lineWidth = 3;
      c.stroke();
      c.strokeStyle = "#3c2a12";
      c.lineWidth = 2.5;
      c.beginPath();
      c.arc(cx, cy, Math.min(rx, ry) * 0.52, 0.4, PI * 1.85);
      c.stroke();
    };
    drawCloudLobe(w * 0.19, h * 0.54, 24, 18);
    drawCloudLobe(w * 0.81, h * 0.54, 24, 18);
    drawCloudLobe(w * 0.34, h * 0.46, 30, 24);
    drawCloudLobe(w * 0.66, h * 0.46, 30, 24);
    drawCloudLobe(w * 0.50, h * 0.48, 36, 32);
    // Central gilded shou / jewel spiral boss
    c.fillStyle = "#f2ce62";
    c.beginPath();
    c.arc(w * 0.5, h * 0.48, 13, 0, TAU);
    c.fill();
    c.strokeStyle = "#5c3f14";
    c.lineWidth = 2.5;
    c.stroke();
    // Delicate filigree border curls beneath cloud
    c.strokeStyle = "#e8c052";
    c.lineWidth = 3;
    c.beginPath();
    c.moveTo(w * 0.14, h * 0.72);
    c.quadraticCurveTo(w * 0.5, h * 0.88, w * 0.86, h * 0.72);
    c.stroke();
  }, false);

  // Circular carved stone dragon medallion on Main Hall front wing walls (main-2018.jpg, shatin-02.jpg)
  const dragonDiscTex = makeTex(256, 256, (c, w, h) => {
    c.fillStyle = "#b42c36";
    c.fillRect(0, 0, w, h);
    // Deep bevelled granite surround ring
    c.fillStyle = "#cfd0c8";
    c.beginPath();
    c.arc(w / 2, h / 2, 122, 0, TAU);
    c.fill();
    c.strokeStyle = "#7e807a";
    c.lineWidth = 10;
    c.stroke();
    c.fillStyle = "#989b94";
    c.beginPath();
    c.arc(w / 2, h / 2, 102, 0, TAU);
    c.fill();
    // Carved radial cloud swirls & coiled dragon body in high relief
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * TAU;
      c.fillStyle = i % 2 ? "#c2c4bc" : "#b3b5ad";
      c.beginPath();
      c.arc(w / 2 + Math.cos(a) * 74, h / 2 + Math.sin(a) * 74, 18, 0, TAU);
      c.fill();
    }
    c.strokeStyle = "#e4e5de";
    c.lineWidth = 14;
    c.lineCap = "round";
    c.beginPath();
    c.arc(w / 2, h / 2, 62, -0.6, PI * 1.45);
    c.stroke();
    c.strokeStyle = "#777a73";
    c.lineWidth = 4;
    c.beginPath();
    c.arc(w / 2, h / 2, 54, -0.5, PI * 1.35);
    c.stroke();
    // Dragon head & carved flaming pearl at center
    c.fillStyle = "#e6e7e0";
    c.beginPath();
    c.ellipse(w / 2 + 44, h / 2 - 34, 22, 15, -0.5, 0, TAU);
    c.fill();
    c.beginPath();
    c.arc(w / 2, h / 2, 16, 0, TAU);
    c.fill();
    c.strokeStyle = "#6d7069";
    c.lineWidth = 3;
    c.stroke();
  }, false);

  // Monumental vertical crimson `車` banner texture (main-2018.jpg)
  const cheBannerTex = makeTex(192, 768, (c, w, h) => {
    c.fillStyle = "#b82a30";
    c.fillRect(0, 0, w, h);
    c.strokeStyle = "#e8be52";
    c.lineWidth = 10;
    c.strokeRect(10, 12, w - 20, h - 24);
    c.strokeStyle = "#f4d478";
    c.lineWidth = 3;
    c.strokeRect(22, 24, w - 44, h - 48);
    // Decorative cloud scroll top & bottom border
    c.fillStyle = "#e8be52";
    c.beginPath();
    c.arc(w / 2, 190, 62, 0, TAU);
    c.strokeStyle = "#f2cf6c";
    c.lineWidth = 5;
    c.stroke();
    c.fillStyle = "#f5dc86";
    c.textAlign = "center";
    c.textBaseline = "middle";
    c.font = "700 92px 'Noto Serif CJK TC','Songti TC','Kaiti TC',serif";
    c.fillText("車", w / 2, 194);
  }, false);

  // Outer perimeter wall recessed green-bordered stone relief plaque (wall-outside.jpg)
  const wallMedallionTex = makeTex(256, 256, (c, w, h) => {
    c.fillStyle = "#3a3d38";
    c.fillRect(0, 0, w, h);
    c.fillStyle = "#c9d4a6";
    c.fillRect(16, 16, w - 32, h - 32);
    c.fillStyle = "#6c7368";
    c.beginPath();
    c.arc(w / 2, h / 2, 82, 0, TAU);
    c.fill();
    c.strokeStyle = "#41473e";
    c.lineWidth = 8;
    c.stroke();
    c.strokeStyle = "#b9c2b2";
    c.lineWidth = 7;
    c.beginPath();
    c.arc(w / 2, h / 2, 54, 0.3, PI * 1.85);
    c.stroke();
    c.beginPath();
    c.arc(w / 2 + 8, h / 2 - 6, 26, 0, TAU);
    c.stroke();
  }, false);

  // Old Che Kung Temple floral bird-and-plum-blossom eaves mural (old-temple-1.jpg)
  const oldMuralTex = makeTex(512, 128, (c, w, h) => {
    c.fillStyle = "#e6e0d2";
    c.fillRect(0, 0, w, h);
    c.strokeStyle = "#cfc8b8";
    c.lineWidth = 6;
    c.strokeRect(4, 4, w - 8, h - 8);
    // Delicate ink plum branches & red blossoms + songbirds
    c.strokeStyle = "#4b3b30";
    c.lineWidth = 4;
    c.beginPath();
    c.moveTo(16, 24);
    c.quadraticCurveTo(160, 92, 340, 58);
    c.quadraticCurveTo(420, 44, 492, 74);
    c.stroke();
    c.beginPath();
    c.moveTo(180, 68);
    c.lineTo(250, 26);
    c.moveTo(310, 62);
    c.lineTo(380, 28);
    c.stroke();
    for (let i = 0; i < 24; i++) {
      const bx = 40 + (i * 19) % 440;
      const by = 24 + ((i * 31) % 72);
      c.fillStyle = i % 3 === 0 ? "#c8464c" : i % 3 === 1 ? "#d87074" : "#567d52";
      c.beginPath();
      c.arc(bx, by, i % 3 === 2 ? 6 : 4.5, 0, TAU);
      c.fill();
    }
    // Two songbirds perched on branch (visible in old-temple-1.jpg)
    for (const [bx, by] of [[192, 42], [248, 38]]) {
      c.fillStyle = "#e2bd46";
      c.beginPath();
      c.ellipse(bx, by, 12, 7, -0.2, 0, TAU);
      c.fill();
      c.fillStyle = "#2e3133";
      c.beginPath();
      c.arc(bx + 9, by - 3, 4.5, 0, TAU);
      c.fill();
    }
  }, false);

  // Coffered wooden ceiling panel inside Main Hall (interior-2018.jpg)
  const cofferTex = makeTex(256, 256, (c, w, h) => {
    c.fillStyle = "#5c3922";
    c.fillRect(0, 0, w, h);
    for (let y = 0; y < h; y += 64) {
      for (let x = 0; x < w; x += 64) {
        c.fillStyle = "#865734";
        c.fillRect(x + 4, y + 4, 56, 56);
        c.fillStyle = "#6c4327";
        c.fillRect(x + 12, y + 12, 40, 40);
        c.strokeStyle = "#b07d4b";
        c.lineWidth = 2;
        c.strokeRect(x + 14, y + 14, 36, 36);
      }
    }
  });
  cofferTex.repeat.set(6, 4);

  const M = {
    courtPave: mat("#c8cac4", 0.90, { map: courtPaveTex }),
    terracePave: mat("#dadbd5", 0.88, { map: terracePaveTex }),
    foreBrick: mat("#be8874", 0.91, { map: foreBrickTex }),
    footpath: mat("#969894", 0.92),
    pebble: mat("#979a93", 0.93, { map: pebbleTex }),
    garden: mat("#5b714d", 0.96, { map: gardenTex }),
    granite: mat("#b6b5ac", 0.88, { map: graniteBaseTex, bumpMap: graniteBaseTex, bumpScale: 0.022 }),
    graniteLight: mat("#d6d5ce", 0.84),
    graniteDark: mat("#4b4d4f", 0.86),
    carvedStone: mat("#a4a8a3", 0.84),
    crimson: mat("#b42c36", 0.68),
    crimsonWall: mat("#9d2c36", 0.74),
    crimsonBright: mat("#c9343e", 0.56),
    crimsonGable: mat("#b6393f", 0.72, { side: T.DoubleSide }),
    darkWood: mat("#5e241f", 0.64),
    doorWood: mat("#541f1c", 0.68),
    timberDark: mat("#3a1b16", 0.70),
    charcoalBeam: mat("#2b2927", 0.62),
    cream: mat("#ebe5d6", 0.84),
    flatRoof: mat("#969891", 0.92, { map: graniteBaseTex }),
    plasterWhite: mat("#f0ede3", 0.86),
    greyBrick: mat("#7b8488", 0.88, { map: greyBrickTex }),
    cofferWood: mat("#8b5a36", 0.72, { map: cofferTex, side: T.DoubleSide }),
    emeraldRoof: mat("#247451", 0.38, { map: emeraldTileTex, bumpMap: emeraldTileTex, bumpScale: 0.028, side: T.DoubleSide }),
    emeraldTile: mat("#216b4a", 0.36, { metalness: 0.08 }),
    emeraldRidge: mat("#1b593d", 0.42, { metalness: 0.06 }),
    oldGreenRoof: mat("#2d8669", 0.40, { map: oldGreenTileTex, bumpMap: oldGreenTileTex, bumpScale: 0.024, side: T.DoubleSide }),
    oldGreenTile: mat("#277c60", 0.38, { metalness: 0.08 }),
    ridgeDragon: mat("#da882c", 0.38, { metalness: 0.16 }),
    ridgeFinial: mat("#e2d7b4", 0.52),
    gold: mat("#dfb144", 0.34, { metalness: 0.52 }),
    brightGold: mat("#efc64e", 0.28, { metalness: 0.64 }),
    brass: mat("#e6ba46", 0.25, { metalness: 0.74 }),
    bronze: mat("#51584c", 0.48, { metalness: 0.52 }),
    bronzeDark: mat("#353b33", 0.56, { metalness: 0.46 }),
    drumSkin: mat("#d6a55e", 0.72),
    drumBody: mat("#2a2220", 0.58),
    darkVoid: mat("#191311", 0.96),
    lampGlow: mat("#ffd984", 0.42, { emissive: "#f5a638", emissiveIntensity: 0.72 }),
    lanternRed: mat("#d42c28", 0.52, { emissive: "#b82218", emissiveIntensity: 0.32 }),
    bannerRed: mat("#b9282c", 0.78, { side: T.DoubleSide }),
    cheBanner: mat("#d64044", 0.72, { map: cheBannerTex, side: T.DoubleSide }),
    bannerGreen: mat("#1f6e4a", 0.78, { side: T.DoubleSide }),
    bannerWhite: mat("#ebe6d8", 0.80, { side: T.DoubleSide }),
    bannerBlack: mat("#222526", 0.80, { side: T.DoubleSide }),
    medallionGold: mat("#e2c87c", 0.44, { map: goldMedallionTex }),
    dragonDisc: mat("#d2d3cc", 0.80, { map: dragonDiscTex }),
    wallMedallion: mat("#b9c0b2", 0.82, { map: wallMedallionTex }),
    oldMural: mat("#eae4d6", 0.84, { map: oldMuralTex }),
    foliage: ["#385a34", "#466a3e", "#547745", "#2d4c2d", "#61824b", "#406138"].map(c => mat(c, 0.94)),
    bark: mat("#5a4d3e", 0.95),
  };

  hk.satin(M.gold, 0.38);
  hk.satin(M.brightGold, 0.48);
  hk.satin(M.brass, 0.56);
  hk.satin(M.bronze, 0.34);
  hk.satin(M.emeraldTile, 0.24);
  hk.masonry(M.granite, 0.88, 0.44, 1);

  // Shared primitive geometries + instanced & faceted mesh batchers
  const boxGeo = new T.BoxGeometry(1, 1, 1);
  const cylGeo = new T.CylinderGeometry(1, 1, 1, far ? 8 : 16);
  const tileGeo = new T.CylinderGeometry(1, 1, 1, far ? 4 : 6);
  const sphereGeo = new T.SphereGeometry(1, far ? 7 : 12, far ? 5 : 8);
  const leafGeo = new T.IcosahedronGeometry(1, far ? 0 : 1);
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

  function quad(p, m, a, b, c, d, u = 1, w = 1) {
    addFace(p, m, [a, b, c, d], [0, 0, u, 0, u, w, 0, w]);
  }

  function frame(p, ox, oz, angle = 0) {
    const ca = Math.cos(angle), sa = Math.sin(angle);
    const pt = (u, y, d) => v(ox + u * ca + d * sa, y, oz - u * sa + d * ca);
    return {
      p, ox, oz, angle, pt,
      box: (m, u, y, d, w, h, dep, a = 0) => {
        const q = pt(u, y, d);
        box(p, m, q.x, q.y, q.z, w, h, dep, angle + a);
      },
      cyl: (m, u, y, d, r, h) => {
        const q = pt(u, y, d);
        cyl(p, m, q.x, q.y, q.z, r, h);
      },
      ball: (m, u, y, d, rx, ry, rz) => {
        const q = pt(u, y, d);
        ball(p, m, q.x, q.y, q.z, rx, ry, rz, angle);
      },
    };
  }

  // Anchors consumed by close/details.js (never read in distant "map")
  const anchors = {
    ridgeDragons: [],
    lions: [],
    warriors: [],
    cauldrons: [],
    windmills: [],
    cheKung: null,
    plaques: [],
    couplets: [],
    windmillRacks: [],
  };

  // Helper: Sweeping concave Chinese pitched gable roof (懸山/硬山翠綠琉璃大屋頂)
  // Width w along local X (ridge runs along X), depth d along local Z, base eave at y, ridge at y+rise.
  function buildPitchedGableRoof(f, {
    w, d, y, rise, roofMat = M.emeraldRoof, tileMat = M.emeraldTile, ridgeMat = M.emeraldRidge,
    gableMat = M.crimsonGable, wallYBot = 0, overhangX = 0.7, curve = 1.45,
    ridgeH = 0.65, ribPitch = 0.75, addDragons = false, dragonScale = 1.0,
    addFinials = true, addVergeBeasts = false, eaveDrips = true, steppedGable = false,
  }) {
    const steps = far ? 4 : 8;
    const hw = w / 2, hd = d / 2;
    const rw = w - 0.35;
    // Concave Chinese pitched roof profile: s in [0..1] from eave (z = +-hd) to ridge (z = 0)
    const profY = s => y + rise * Math.pow(s, curve);
    const profZ = (s, side) => side * hd * (1 - s);

    // Front (+Z) and back (-Z) concave glazed ceramic slopes
    for (const side of [1, -1]) {
      for (let i = 0; i < steps; i++) {
        const s0 = i / steps, s1 = (i + 1) / steps;
        const y0 = profY(s0), y1 = profY(s1);
        const z0 = profZ(s0, side), z1 = profZ(s1, side);
        const a = f.pt(-hw, y0, z0);
        const b = f.pt(hw, y0, z0);
        const c = f.pt(hw, y1, z1);
        const dd = f.pt(-hw, y1, z1);
        const uSpan = w / 2.2, v0 = s0 * (d / 3.0), v1 = s1 * (d / 3.0);
        if (side > 0) addFace(f.p, roofMat, [a, b, c, dd], [0, v0, uSpan, v0, uSpan, v1, 0, v1]);
        else addFace(f.p, roofMat, [b, a, dd, c], [0, v0, uSpan, v0, uSpan, v1, 0, v1]);
      }
      // Solid underside eave soffit lip so looking up never reveals hollow edges
      f.box(M.charcoalBeam, 0, y - 0.14, side * (hd - 0.25), w - 0.08, 0.24, 0.55);

      // Physical 3D bamboo-tile ribs (筒瓦) & circular drip-tile ends (瓦當) in close detail
      if (!far && ribPitch > 0) {
        const nRibs = Math.max(4, Math.round(w / ribPitch));
        for (let k = 0; k <= nRibs; k++) {
          const rx = lerp(-hw + 0.22, hw - 0.22, k / nRibs);
          // 2 segmented ribs follow the concave roof slope accurately without chord-floating
          for (let seg = 0; seg < 2; seg++) {
            const s0 = seg * 0.5, s1 = (seg + 1) * 0.5;
            beam(
              f.p, tileMat,
              f.pt(rx, profY(s0) + 0.05, profZ(s0, side)),
              f.pt(rx, profY(s1) + 0.05, profZ(s1, side)),
              0.085, 0.085, tileGeo
            );
          }
          if (eaveDrips) {
            f.ball(tileMat, rx, y + 0.04, side * (hd + 0.04), 0.095, 0.095, 0.06);
          }
        }
      }
    }

    // End gable walls (either smooth crimson gable or Lingnan stepped gable on Old Temple)
    const gxWall = hw - overhangX;
    for (const sx of [-1, 1]) {
      const xw = sx * gxWall;
      // Fill triangular gable wall with crisp stepped quads matching the concave roof slope!
      for (let i = 0; i < steps; i++) {
        const s0 = i / steps, s1 = (i + 1) / steps;
        const y0 = profY(s0), y1 = profY(s1);
        const z0 = hd * (1 - s0), z1 = hd * (1 - s1);
        const p0 = f.pt(xw, y0, z0), p1 = f.pt(xw, y0, -z0);
        const p2 = f.pt(xw, y1, -z1), p3 = f.pt(xw, y1, z1);
        if (sx > 0) quad(f.p, gableMat, p0, p1, p2, p3, (2 * z0) / 4, (y1 - y0) / 4);
        else quad(f.p, gableMat, p1, p0, p3, p2, (2 * z0) / 4, (y1 - y0) / 4);
      }
      if (wallYBot < y) {
        const gh = y - wallYBot;
        f.box(gableMat, xw, wallYBot + gh / 2, 0, 0.35, gh, d - 0.6);
      }
      // Thick green glazed sloping bargeboard ridges (垂脊) along both edges of gable
      for (const side of [1, -1]) {
        for (let seg = 0; seg < 2; seg++) {
          const s0 = seg * 0.5, s1 = (seg + 1) * 0.5;
          beam(
            f.p, ridgeMat,
            f.pt(sx * (hw - 0.10), profY(s0) + 0.14, profZ(s0, side)),
            f.pt(sx * (hw - 0.10), profY(s1) + 0.14, profZ(s1, side)),
            0.24, 0.24
          );
        }
        // Optional golden/ceramic ridge figurines (脊獸) descending side-wing verges (main-2018.jpg)
        if (!far && addVergeBeasts) {
          for (let b = 0; b < 5; b++) {
            const sb = 0.10 + b * 0.14;
            f.box(M.ridgeDragon, sx * (hw - 0.10), profY(sb) + 0.34, profZ(sb, side), 0.14, 0.24, 0.14);
          }
        }
      }
      if (steppedGable) {
        // Signature Lingnan crimson-red stepped parapet gable (紅抹灰階梯山牆, old-temple-2.jpg)
        const xPar = sx * (hw - 0.12);
        f.box(M.crimsonGable, xPar, y + 0.42, hd - 0.12, 0.34, 0.85, 0.55);
        f.box(M.crimsonGable, xPar, y + 0.42, -hd + 0.12, 0.34, 0.85, 0.55);
        f.box(M.crimsonGable, xPar, y + rise + 0.32, 0, 0.36, 0.72, 1.35);
        f.box(M.crimsonGable, xPar, y + rise + 0.68, 0, 0.38, 0.34, 0.72);
        // White stucco gable frieze chevron below the red stepped gable (old-temple-2.jpg)
        f.box(M.plasterWhite, xPar + sx * 0.16, y - 0.32, 0, 0.08, 0.62, d - 1.2);
      }
    }

    // Prominent sculpted main ridge beam (正脊)
    const yRidge = y + rise;
    f.box(ridgeMat, 0, yRidge + ridgeH * 0.38, 0, rw, ridgeH * 0.78, 0.42);
    f.box(tileMat, 0, yRidge + ridgeH * 0.84, 0, rw + 0.18, ridgeH * 0.24, 0.52);

    // Ornate end finials: cream/gold dragon scrolls on Main Hall or coiled emerald scrolls on Incense Pavilion
    if (addFinials) {
      const finMat = addFinials === "green" ? M.emeraldTile : M.ridgeFinial;
      for (const sx of [-1, 1]) {
        const fx = sx * (hw - (addFinials === "green" ? 0.28 : 0.75));
        if (addFinials === "green") {
          f.box(finMat, fx, yRidge + ridgeH + 0.18, 0, 0.34, 0.34, 0.24);
          f.box(finMat, fx, yRidge + ridgeH + 0.36, 0, 0.22, 0.16, 0.22);
        } else {
          f.box(finMat, fx, yRidge + ridgeH + 0.28, 0, 1.45, 0.46, 0.26);
          f.box(finMat, fx + sx * 0.35, yRidge + ridgeH + 0.58, 0, 0.52, 0.36, 0.22);
          f.ball(finMat, fx - sx * 0.18, yRidge + ridgeH + 0.54, 0, 0.22, 0.22, 0.14);
        }
      }
    }

    // Twin sculpted dragons playing with a central flaming pearl (雙龍戲珠)
    if (addDragons) {
      const yDrag = yRidge + ridgeH * 0.94;
      // Central white-and-gold flaming pearl pedestal (寶珠)
      f.cyl(M.plasterWhite, 0, yDrag + 0.36 * dragonScale, 0, 0.24 * dragonScale, 0.68 * dragonScale);
      f.ball(M.brightGold, 0, yDrag + 0.86 * dragonScale, 0, 0.26 * dragonScale, 0.32 * dragonScale, 0.26 * dragonScale);
      f.ball(M.crimsonBright, 0, yDrag + 1.15 * dragonScale, 0, 0.14 * dragonScale, 0.22 * dragonScale, 0.14 * dragonScale);
      if (far) {
        // Lightweight far-map dragon silhouettes
        for (const sx of [-1, 1]) {
          f.box(M.ridgeDragon, sx * 2.1 * dragonScale, yDrag + 0.55 * dragonScale, 0, 2.5 * dragonScale, 0.78 * dragonScale, 0.34 * dragonScale);
        }
      } else {
        // Left dragon (-X) faces +X toward pearl (rot = 0); right dragon (+X) faces -X (rot = PI)
        anchors.ridgeDragons.push(
          { p: f.p, pos: f.pt(-2.15 * dragonScale, yDrag, 0), rot: f.angle, scale: dragonScale },
          { p: f.p, pos: f.pt(2.15 * dragonScale, yDrag, 0), rot: f.angle + PI, scale: dragonScale }
        );
      }
    }
  }

  // Helper: Green-glazed ceramic eave cornice strip along walls, gatehouse & bell/drum towers
  function addGreenTileCoping(p, a, b, y, width = 0.75, pitchDrop = 0.26) {
    const dir = b.clone().sub(a);
    const L = dir.length();
    if (L < 0.1) return;
    const yaw = Math.atan2(dir.x, dir.z);
    const mid = a.clone().lerp(b, 0.5);
    // Outward normal (to the right of a->b)
    const nx = dir.z / L, nz = -dir.x / L;
    box(p, M.emeraldRidge, mid.x, y + 0.16, mid.z, 0.32, 0.24, L + 0.24, yaw);
    // Double-sided pitched glazed tile coping cap
    for (const s of [-1, 1]) {
      const p0 = a.clone().add(v(nx * s * 0.08, y + 0.24, nz * s * 0.08));
      const p1 = b.clone().add(v(nx * s * 0.08, y + 0.24, nz * s * 0.08));
      const p2 = b.clone().add(v(nx * s * width, y - pitchDrop, nz * s * width));
      const p3 = a.clone().add(v(nx * s * width, y - pitchDrop, nz * s * width));
      if (s > 0) quad(p, M.emeraldRoof, p0, p1, p2, p3, L / 1.4, 0.8);
      else quad(p, M.emeraldRoof, p1, p0, p3, p2, L / 1.4, 0.8);
    }
    if (!far) {
      const n = Math.max(2, Math.round(L / 0.44));
      for (let i = 0; i <= n; i++) {
        const q = a.clone().lerp(b, i / n);
        for (const s of [-1, 1]) {
          ball(p, M.emeraldTile, q.x + nx * s * (width - 0.05), y - pitchDrop + 0.02, q.z + nz * s * (width - 0.05), 0.08, 0.08, 0.08);
        }
      }
    }
  }

  // Helper: Crimson perimeter wall segment with cream top stripe, square vent holes, green coping & exterior relief plaques
  function addPerimeterWall(p, x0, z0, x1, z1, { h = 4.45, thick = 0.56, plaques = true, outSign = 1, vents = true }) {
    const a = v(x0, 0, z0), b = v(x1, 0, z1);
    const dir = b.clone().sub(a);
    const L = dir.length();
    if (L < 0.2) return;
    const mid = a.clone().lerp(b, 0.5);
    const yaw = Math.atan2(dir.x, dir.z);
    // Right-hand normal of a->b scaled by outSign points outward toward street
    const nx = (dir.z / L) * outSign, nz = (-dir.x / L) * outSign;

    // Crimson wall body + moulded brown granite plinth + cream stripe (wall-outside.jpg, side-temple.jpg)
    box(p, M.crimsonWall, mid.x, h / 2, mid.z, thick, h, L, yaw);
    box(p, M.darkWood, mid.x + nx * 0.06, 0.22, mid.z + nz * 0.06, thick + 0.14, 0.44, L + 0.08, yaw);
    box(p, M.cream, mid.x + nx * (thick * 0.5 + 0.015), h - 1.10, mid.z + nz * (thick * 0.5 + 0.015), 0.04, 0.16, L, yaw);
    addGreenTileCoping(p, v(x0, 0, z0), v(x1, 0, z1), h + 0.05, 0.62, 0.22);

    // Repeating square recessed stone relief medallions alternating with tall vertical slits (wall-outside.jpg)
    if (plaques && L >= 3.2) {
      const bay = 3.2;
      const n = Math.floor((L - 1.0) / bay);
      for (let i = 0; i < n; i++) {
        const t = (i + 0.5) / n;
        const q = a.clone().lerp(b, t);
        const ox = q.x + nx * (thick * 0.5 + 0.05), oz = q.z + nz * (thick * 0.5 + 0.05);
        box(p, M.graniteDark, ox, 1.55, oz, 0.12, 1.24, 1.24, yaw);
        box(p, M.wallMedallion, ox + nx * 0.03, 1.55, oz + nz * 0.03, 0.08, 1.12, 1.12, yaw);
        if (i < n - 1) {
          const t2 = (i + 1.0) / n;
          const q2 = a.clone().lerp(b, t2);
          const sx = q2.x + nx * (thick * 0.5 + 0.04), sz = q2.z + nz * (thick * 0.5 + 0.04);
          box(p, M.darkWood, sx, 1.62, sz, 0.12, 2.25, 0.34, yaw);
          box(p, M.darkVoid, sx + nx * 0.03, 1.62, sz + nz * 0.03, 0.08, 2.02, 0.14, yaw);
        }
      }
    }
    if (!far && vents && L >= 3.0) {
      const nv = Math.floor(L / 1.45);
      for (let i = 0; i < nv; i++) {
        const q = a.clone().lerp(b, (i + 0.5) / nv);
        box(p, M.darkVoid, q.x + nx * (thick * 0.5 + 0.01), h - 0.58, q.z + nz * (thick * 0.5 + 0.01), 0.06, 0.14, 0.14, yaw);
      }
    }
  }

  // =========================================================================
  // 1. SITE GROUND, FORECOURT, COURTYARD & YUEN SHAN WOODED VERGE
  // =========================================================================
  {
    // Surrounding wooded hillside green base (NE & SE borders toward Yuen Shan, zero road overlap)
    box(gGround, M.garden, 2.0, -0.14, -4.0, 82.0, 0.24, 84.0);
    // Main temple compound paved granite ground slab (way/137331476 footprint)
    box(gGround, M.courtPave, 0.4, -0.02, 3.0, 64.0, 0.12, 66.0);
    // Rear river-pebble garden courtyard around Old Che Kung Temple (old-temple-1.jpg)
    box(gGround, M.pebble, 0.0, -0.01, -29.8, 52.0, 0.12, 18.0);
    // Terracotta-brick paved forecourt plaza outside Main Gate (z = 36.0 .. 41.8, front-outside.jpg)
    box(gGround, M.foreBrick, 0.0, -0.03, 38.8, 66.0, 0.10, 6.2);
    // NW Che Kung Miu Road paved footpath strip outside crimson wall (x = -38.4 .. -31.8, side-temple.jpg)
    box(gGround, M.footpath, -35.2, -0.03, 4.0, 7.2, 0.10, 74.0);

    // Raised 2-step Central Incense Terrace (點香區, main-2018.jpg, shatin-02.jpg)
    // Main terrace deck y = 0.36 m, x in [-12.6, 12.6], z in [-2.2, 22.0]
    box(gCourt, M.graniteLight, 0, 0.09, 9.9, 26.2, 0.18, 25.0);
    box(gCourt, M.terracePave, 0, 0.27, 9.9, 25.2, 0.18, 24.2);
    // Granite drainage channel kerb framing the terrace perimeter
    box(gCourt, M.graniteDark, 0, 0.05, 22.7, 26.8, 0.04, 0.22);
    for (const sx of [-1, 1]) {
      box(gCourt, M.graniteDark, sx * 13.4, 0.05, 9.9, 0.22, 0.04, 25.6);
    }
  }

  // =========================================================================
  // 2. MAIN ENTRANCE GATEHOUSE (正門牌樓, front-2025-01.jpg, front-2025-04.jpg)
  //    OSM footprint: x in [-6.2, +6.2], z in [26.3, 36.0]; height 6.85 m matching human scale
  // =========================================================================
  {
    const fg = frame(gGate, 0, 31.15, 0);
    const gateW = 12.2, gateD = 9.7, gateH = 6.85;
    const openW = 7.2, openH = 4.65;
    const pierW = (gateW - openW) / 2;

    // Front portal wall (z = +4.85 local -> world z = 36.0)
    for (const sx of [-1, 1]) {
      fg.box(M.crimson, sx * (openW / 2 + pierW / 2), gateH / 2, 4.45, pierW, gateH, 0.85);
      fg.box(M.crimsonBright, sx * (openW / 2 + 0.12), openH / 2, 4.86, 0.28, openH + 0.24, 0.12);
    }
    fg.box(M.crimson, 0, openH + (gateH - openH) / 2, 4.45, gateW, gateH - openH, 0.85);
    // Stepped dark-granite plaque surround holding permanent `車公廟` plaque (front-2025-01.jpg)
    fg.box(M.graniteDark, 0, 5.72, 4.92, 5.2, 1.48, 0.16);
    fg.box(M.charcoalBeam, 0, 5.72, 4.99, 4.4, 1.24, 0.08);
    // Flanking dark granite couplet tablets on front piers
    for (const sx of [-1, 1]) {
      fg.box(M.graniteDark, sx * 4.85, 2.55, 4.94, 0.82, 4.15, 0.12);
    }

    // Iconic crimson-brown square-grid timber lattice screen with wide semicircular/parabolic arch opening!
    // Leaves central arch x in [-2.05, +2.05], y in [0, 3.85] completely open & unobstructed!
    const zLat = 4.35;
    for (const sx of [-1, 1]) {
      fg.box(M.darkWood, sx * 2.82, 0.62, zLat, 1.56, 1.24, 0.16);
      fg.box(M.darkWood, sx * 2.04, 2.32, zLat, 0.16, 4.64, 0.20);
      fg.box(M.darkWood, sx * 3.56, 2.32, zLat, 0.16, 4.64, 0.20);
      if (!far) {
        for (let ix = 1; ix <= 4; ix++) {
          const lx = sx * lerp(2.04, 3.56, ix / 5);
          fg.box(M.darkWood, lx, 2.92, zLat, 0.07, 3.45, 0.10);
        }
        for (let iy = 0; iy < 9; iy++) {
          const ly = 1.32 + iy * 0.36;
          fg.box(M.darkWood, sx * 2.80, ly, zLat, 1.50, 0.07, 0.10);
        }
      }
    }
    // Upper lattice header band above arch crown (y = 3.88 .. 4.64)
    fg.box(M.darkWood, 0, 4.58, zLat, openW, 0.14, 0.16);
    fg.box(M.darkWood, 0, 3.88, zLat, openW, 0.12, 0.16);
    if (!far) {
      for (let ix = -8; ix <= 8; ix++) {
        fg.box(M.darkWood, ix * 0.25, 4.24, zLat, 0.06, 0.72, 0.10);
      }
      fg.box(M.darkWood, 0, 4.24, zLat, 4.10, 0.06, 0.10);
    }
    // Curved arch spandrels bridging from side piers (x = +-2.04, y = 2.15) to crown (x = 0, y = 3.82)
    const archSegs = far ? 6 : 14;
    for (let i = 0; i < archSegs; i++) {
      const a0 = lerp(0, PI, i / archSegs), a1 = lerp(0, PI, (i + 1) / archSegs);
      const rX = 2.04, rY = 1.66, cy = 2.16;
      const p0 = fg.pt(Math.cos(a0) * rX, cy + Math.sin(a0) * rY, zLat);
      const p1 = fg.pt(Math.cos(a1) * rX, cy + Math.sin(a1) * rY, zLat);
      beam(gGate, M.darkWood, p0, p1, 0.14, 0.18);
      const xm = (Math.cos(a0) + Math.cos(a1)) * 0.5 * rX;
      const ym = cy + (Math.sin(a0) + Math.sin(a1)) * 0.5 * rY;
      const spH = Math.max(0.08, 3.88 - ym);
      fg.box(M.darkWood, xm, ym + spH / 2, zLat, (4.08 / archSegs) * 1.15, spH, 0.10);
    }

    // Rear / courtyard-facing crimson portal (z = -4.85 local -> world z = 26.3, front-2025-04.jpg)
    for (const sx of [-1, 1]) {
      fg.box(M.crimson, sx * 4.65, gateH / 2, -4.45, 2.9, gateH, 0.85);
      fg.box(M.crimson, sx * 5.75, 5.45, 0, 0.72, 2.8, gateD - 0.8);
      fg.box(M.cream, sx * 5.55, 5.15, 0, 0.18, 2.3, gateD - 1.6);
      fg.box(M.graniteDark, sx * 4.45, 2.65, -4.92, 0.68, 3.8, 0.10);
    }
    fg.box(M.crimson, 0, 5.72, -4.45, gateW, 2.25, 0.85);
    // Flat weathered grey concrete roof deck + cream interior soffit over entrance pavilion
    fg.box(M.cream, 0, 6.38, 0, gateW - 0.4, 0.26, gateD - 0.4);
    fg.box(M.flatRoof, 0, 6.66, 0, gateW - 0.5, 0.30, gateD - 0.5);
    // Emerald-green glazed ceramic tile cornice wrapping all four sides of gatehouse crown!
    const gx = gateW / 2 + 0.1, gz = gateD / 2 + 0.1;
    addGreenTileCoping(gGate, fg.pt(-gx, 0, gz), fg.pt(gx, 0, gz), gateH + 0.06, 0.70, 0.26);
    addGreenTileCoping(gGate, fg.pt(gx, 0, gz), fg.pt(gx, 0, -gz), gateH + 0.06, 0.70, 0.26);
    addGreenTileCoping(gGate, fg.pt(gx, 0, -gz), fg.pt(-gx, 0, -gz), gateH + 0.06, 0.70, 0.26);
    addGreenTileCoping(gGate, fg.pt(-gx, 0, -gz), fg.pt(-gx, 0, gz), gateH + 0.06, 0.70, 0.26);
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
      fg.box(M.emeraldTile, sx * (gx - 0.05), gateH + 0.36, sz * (gz - 0.05), 0.30, 0.34, 0.30);
    }

    // Permanent plaques on Gatehouse: `車公廟` (front, right-to-left) & `保境安民` (courtyard side)
    anchors.plaques.push(
      { p: gGate, f: fg, u: 0, y: 5.72, d: 5.04, w: 3.5, h: 1.04, text: "車公廟", reverse: true, bg: "#1d1a18", fg: "#edd06a", border: "#d4aa48" },
      { p: gGate, f: fg, u: 0, y: 5.72, d: -4.92, w: 3.0, h: 0.98, text: "保境安民", reverse: true, back: true, bg: "#1d1a18", fg: "#edd06a", border: "#d4aa48" }
    );
    // Real front & courtyard-side couplets on Main Gatehouse
    anchors.couplets.push(
      { p: gGate, f: fg, u: 4.85, y: 2.55, d: 5.01, w: 0.66, h: 3.90, text: "萬載英靈赫濯消磨" },
      { p: gGate, f: fg, u: -4.85, y: 2.55, d: 5.01, w: 0.66, h: 3.90, text: "千秋德澤昭彰蔭佑" },
      { p: gGate, f: fg, u: -4.45, y: 2.65, d: -4.98, w: 0.56, h: 3.55, text: "車轉普天下般般醜心變好", back: true },
      { p: gGate, f: fg, u: 4.45, y: 2.65, d: -4.98, w: 0.56, h: 3.55, text: "公扶九約內事事改禍為祥", back: true }
    );

    // Pair of monumental carved granite Guardian Stone Lions flanking Main Gate outside (front-outside.jpg)
    for (const sx of [-1, 1]) {
      const lp = v(sx * 8.15, 0.0, 35.65);
      if (far) {
        box(gGate, M.carvedStone, lp.x, 0.72, lp.z, 1.65, 1.44, 1.95);
        box(gGate, M.carvedStone, lp.x, 2.25, lp.z, 1.05, 1.65, 1.25);
      } else {
        anchors.lions.push({ p: gGate, pos: lp, rot: sx * -0.06, scale: 1.0 });
      }
    }

    // Forecourt dark bollards & twin-globe traditional streetlamps (front-outside.jpg, shatin-01.jpg)
    for (let i = -8; i <= 8; i++) {
      const bx = i * 2.15;
      cyl(gGate, M.charcoalBeam, bx, 0.42, 37.9, 0.055, 0.84);
      cyl(gGate, M.gold, bx, 0.72, 37.9, 0.060, 0.08);
    }
    for (const lx of [-10.6, 10.6]) {
      cyl(gGate, M.charcoalBeam, lx, 2.15, 37.7, 0.08, 4.3);
      for (const dy of [-0.55, 0.55]) {
        box(gGate, M.charcoalBeam, lx + dy * 0.6, 3.85, 37.7, 0.72, 0.06, 0.06);
        ball(gGate, M.plasterWhite, lx + dy * 0.9, 4.10, 37.7, 0.22, 0.22, 0.22);
      }
    }
  }

  // =========================================================================
  // 3. U-SHAPED PERIMETER CLOISTERS & 4-STEP ZIGZAG FRONT CORNERS (way/137331592)
  // =========================================================================
  {
    const cloH = 4.05;
    // Front crimson perimeter walls flanking Gatehouse
    addPerimeterWall(gCloister, -23.4, 33.4, -6.2, 33.4, { h: cloH, outSign: -1 });
    addPerimeterWall(gCloister, 6.2, 33.4, 23.8, 33.4, { h: cloH, outSign: -1 });

    // Signature 4-step zigzag front corners matching OSM way/137331592 & floorplan-2010.jpg!
    const nwSteps = [[-23.4, 33.4], [-23.4, 30.6], [-25.9, 30.6], [-25.9, 28.1], [-28.5, 28.1], [-28.5, 24.8], [-31.6, 24.8]];
    for (let i = 0; i < nwSteps.length - 1; i++) {
      const [x0, z0] = nwSteps[i], [x1, z1] = nwSteps[i + 1];
      addPerimeterWall(gCloister, x0, z0, x1, z1, { h: cloH, plaques: false, outSign: -1, vents: false });
    }
    const seSteps = [[32.0, 24.0], [29.4, 24.0], [29.4, 27.9], [26.5, 27.9], [26.5, 31.2], [23.8, 31.2], [23.8, 33.4]];
    for (let i = 0; i < seSteps.length - 1; i++) {
      const [x0, z0] = seSteps[i], [x1, z1] = seSteps[i + 1];
      addPerimeterWall(gCloister, x0, z0, x1, z1, { h: cloH, plaques: false, outSign: -1, vents: false });
    }

    // NW (-X) outer crimson perimeter wall along Che Kung Miu Road (split around Drum Tower at z = 7.0 .. 15.2)
    addPerimeterWall(gCloister, -31.6, 24.8, -31.6, 15.2, { h: cloH, outSign: -1 });
    addPerimeterWall(gCloister, -31.6, 7.0, -31.6, -24.2, { h: cloH, outSign: -1 });

    // SE (+X) outer crimson perimeter wall (split around Bell Tower at z = 8.1 .. 16.1)
    addPerimeterWall(gCloister, 32.0, -23.6, 32.0, 8.1, { h: cloH, outSign: -1 });
    addPerimeterWall(gCloister, 32.0, 16.1, 32.0, 24.0, { h: cloH, outSign: -1 });

    // Rear perimeter closure walls behind Main Hall side wings connecting to rear courtyard
    addPerimeterWall(gCloister, -31.6, -24.2, -22.2, -24.2, { h: cloH, plaques: false, outSign: -1 });
    addPerimeterWall(gCloister, 23.6, -23.6, 32.0, -23.6, { h: cloH, plaques: false, outSign: -1 });

    // Covered courtyard cloister walkways (roof slab, cream upper fascia, green coping, dark-red colonnade)
    function buildCloisterWing(xOut, xIn, z0, z1, faceSign) {
      const len = Math.abs(z1 - z0);
      const cz = (z0 + z1) / 2;
      const cx = (xOut + xIn) / 2;
      const w = Math.abs(xOut - xIn);
      // Covered walkway floor platform (raised 0.36 m with 2 tiled steps into courtyard, bell-2018.jpg)
      box(gCloister, M.graniteLight, cx, 0.18, cz, w, 0.36, len);
      box(gCloister, M.granite, xIn + faceSign * 0.25, 0.09, cz, 0.55, 0.18, len);
      // Covered roof deck (weathered concrete top, cream inner parapet & soffit) + green glazed tile cornice
      box(gCloister, M.cream, cx, cloH - 0.58, cz, w - 0.18, 0.52, len);
      box(gCloister, M.flatRoof, cx, cloH - 0.22, cz, w - 0.22, 0.24, len);
      box(gCloister, M.charcoalBeam, xIn, cloH - 0.92, cz, 0.28, 0.16, len);
      addGreenTileCoping(gCloister, v(xIn, 0, Math.min(z0, z1)), v(xIn, 0, Math.max(z0, z1)), cloH + 0.02, 0.56, 0.22);

      // Dark-red cylindrical colonnade columns & warm cream interior back wall tucked INSIDE outer crimson wall!
      const nCols = Math.max(2, Math.round(len / 3.8));
      for (let i = 0; i <= nCols; i++) {
        const pz = lerp(Math.min(z0, z1) + 0.45, Math.max(z0, z1) - 0.45, i / nCols);
        cyl(gCloister, M.darkWood, xIn - faceSign * 0.22, 1.98, pz, 0.16, 3.15);
        cyl(gCloister, M.graniteDark, xIn - faceSign * 0.22, 0.48, pz, 0.24, 0.26);
        // Colourful gilded frieze panel between columns (visible in bell-2018.jpg & front-2025-04.jpg)
        if (!far && i < nCols) {
          const pz2 = lerp(Math.min(z0, z1) + 0.45, Math.max(z0, z1) - 0.45, (i + 0.5) / nCols);
          box(gCloister, M.gold, xIn, 3.36, pz2, 0.14, 0.44, len / nCols - 0.55);
          box(gCloister, M.bronzeDark, xIn + faceSign * 0.04, 3.36, pz2, 0.08, 0.32, len / nCols - 0.72);
        }
      }
      // Interior back wall strictly INSIDE the crimson perimeter wall (+ faceSign moves inward toward courtyard!)
      box(gCloister, M.cream, xOut + faceSign * 0.38, 2.0, cz, 0.20, 3.4, len);
      box(gCloister, M.greyBrick, xOut + faceSign * 0.46, 0.85, cz, 0.12, 1.0, len);
    }

    // NW Cloister (-X side, faceSign = +1 facing into courtyard): Fortune-stick reading arcade (解簽處)
    buildCloisterWing(-31.5, -26.8, -23.8, 7.0, 1);
    buildCloisterWing(-31.5, -26.8, 15.2, 24.8, 1);

    // SE Cloister (+X side, faceSign = -1 facing into courtyard): Yuanchen Hall / Fulu Palace & Windmill arcade
    buildCloisterWing(31.9, 27.2, -23.2, 8.1, -1);
    buildCloisterWing(31.9, 27.2, 16.1, 24.0, -1);

    // Front-inside covered cloisters flanking Main Gatehouse (z = 28.2 .. 33.4)
    for (const [x0, x1] of [[-23.4, -6.2], [6.2, 23.8]]) {
      const w = x1 - x0, cx = (x0 + x1) / 2;
      box(gCloister, M.graniteLight, cx, 0.18, 30.8, w, 0.36, 5.2);
      box(gCloister, M.cream, cx, cloH - 0.58, 30.8, w, 0.52, 5.0);
      box(gCloister, M.flatRoof, cx, cloH - 0.22, 30.8, w, 0.24, 5.0);
      addGreenTileCoping(gCloister, v(x0, 0, 28.2), v(x1, 0, 28.2), cloH + 0.02, 0.56, 0.22);
      const nc = Math.round(w / 3.5);
      for (let i = 0; i <= nc; i++) {
        const px = lerp(x0 + 0.4, x1 - 0.4, i / nc);
        cyl(gCloister, M.darkWood, px, 1.98, 28.45, 0.16, 3.15);
        cyl(gCloister, M.graniteDark, px, 0.48, 28.45, 0.24, 0.26);
      }
    }

    // Stepped corner infill cloisters tucked strictly INSIDE nwSteps & seSteps (zero exterior protrusion!)
    const cornerInfill = [
      // NW corner (inside x=-25.9,z=30.6 and x=-28.5,z=28.1)
      { x0: -25.85, x1: -23.4, z0: 25.8, z1: 30.55 },
      { x0: -28.45, x1: -25.85, z0: 24.4, z1: 28.05 },
      // SE corner (inside x=+26.5,z=31.2 and x=+29.4,z=27.9)
      { x0: 23.8, x1: 26.45, z0: 25.6, z1: 31.15 },
      { x0: 26.45, x1: 29.35, z0: 23.8, z1: 27.85 },
    ];
    for (const ci of cornerInfill) {
      const cw = ci.x1 - ci.x0, cd = ci.z1 - ci.z0;
      const cx = (ci.x0 + ci.x1) / 2, cz = (ci.z0 + ci.z1) / 2;
      box(gCloister, M.graniteLight, cx, 0.18, cz, cw, 0.36, cd);
      box(gCloister, M.cream, cx, cloH - 0.58, cz, cw - 0.12, 0.52, cd - 0.12);
      box(gCloister, M.flatRoof, cx, cloH - 0.22, cz, cw - 0.16, 0.24, cd - 0.16);
    }
    // Courtyard-facing stepped green tile coping & support columns for both front zigzag corners
    const nwInnerCoping = [[-23.4, 28.2], [-23.4, 25.8], [-25.85, 25.8], [-25.85, 24.4], [-26.8, 24.4]];
    for (let i = 0; i < nwInnerCoping.length - 1; i++) {
      const [x0, z0] = nwInnerCoping[i], [x1, z1] = nwInnerCoping[i + 1];
      addGreenTileCoping(gCloister, v(x0, 0, z0), v(x1, 0, z1), cloH + 0.02, 0.52, 0.20);
    }
    const seInnerCoping = [[23.8, 28.2], [23.8, 25.6], [26.45, 25.6], [26.45, 23.8], [27.2, 23.8]];
    for (let i = 0; i < seInnerCoping.length - 1; i++) {
      const [x0, z0] = seInnerCoping[i], [x1, z1] = seInnerCoping[i + 1];
      addGreenTileCoping(gCloister, v(x0, 0, z0), v(x1, 0, z1), cloH + 0.02, 0.52, 0.20);
    }
    for (const [cx, cz] of [[-23.65, 26.05], [-26.1, 24.65], [24.05, 25.85], [26.7, 24.05]]) {
      cyl(gCloister, M.darkWood, cx, 1.98, cz, 0.16, 3.15);
      cyl(gCloister, M.graniteDark, cx, 0.48, cz, 0.24, 0.26);
    }

    // Record festive windmill display racks along SE courtyard cloister railing (front-2025-04.jpg)
    anchors.windmillRacks.push(
      { a: v(26.9, 1.35, 16.8), b: v(26.9, 1.35, 23.6), faceX: -1 },
      { a: v(10.5, 1.35, 27.9), b: v(22.5, 1.35, 27.9), faceZ: -1 }
    );

    // Tall triangular colourful temple banners (令旗) flying along NW crimson perimeter wall (side-temple.jpg)
    const bMats = [M.bannerWhite, M.bannerRed, M.bannerGreen, M.bannerBlack];
    for (let i = 0; i < 8; i++) {
      const bz = -18.0 + i * 5.6;
      if (bz > 6.0 && bz < 16.0) continue;
      cyl(gCloister, M.timberDark, -31.5, 6.2, bz, 0.04, 4.2);
      const bm = bMats[i % bMats.length];
      quad(
        gCloister, bm,
        v(-31.5, 8.2, bz), v(-31.5, 6.3, bz),
        v(-31.5, 6.9, bz + 1.45), v(-31.5, 8.0, bz + 0.85)
      );
    }
  }

  // =========================================================================
  // 4. BELL TOWER (鐘樓, SE +X) & DRUM TOWER (鼓樓, NW -X)
  //    bell-2018.jpg, drum-tower.jpg, ck-shatin-hq.jpg
  // =========================================================================
  function buildBellOrDrumTower(isBell) {
    // Bell Tower at SE (+X): center (28.0, 12.1), faces courtyard -X (angle = -PI/2)
    // Drum Tower at NW (-X): center (-28.3, 11.1), faces courtyard +X (angle = +PI/2)
    const cx = isBell ? 28.0 : -28.3;
    const cz = isBell ? 12.1 : 11.1;
    const angle = isBell ? -PI / 2 : PI / 2;
    const ft = frame(gTowers, cx, cz, angle);
    const W = 8.0, D = 7.4, H = 7.65;
    const openW = 4.65;
    const pierW = (W - openW) / 2;

    // Courtyard-facing grand crimson 2-storey portal frame (bell-2018.jpg)
    const zFront = D / 2 - 0.35;
    for (const sx of [-1, 1]) {
      ft.box(M.crimson, sx * (openW / 2 + pierW / 2), H / 2, zFront, pierW, H, 0.78);
      ft.box(M.crimson, sx * (W / 2 - 0.34), H / 2, 0, 0.68, H, D);
    }
    // Upper portal header above opening (y = 6.35 .. 7.65)
    ft.box(M.crimson, 0, 7.00, zFront, W, 1.30, 0.78);
    // Mid-level gallery floor slab (y = 3.42 .. 3.84) visible inside the open frame!
    ft.box(M.cream, 0, 3.64, 0, openW + 0.3, 0.42, D - 1.0);
    // Flat ceiling + weathered grey concrete roof deck
    ft.box(M.cream, 0, H - 0.46, 0, W - 0.4, 0.24, D - 0.4);
    ft.box(M.flatRoof, 0, H - 0.18, 0, W - 0.45, 0.30, D - 0.45);

    // Upper gallery dark-wood square-lattice balustrade (木花格欄杆, bell-2018.jpg, drum-tower.jpg)
    const zRail = zFront - 0.35;
    ft.box(M.darkWood, 0, 4.78, zRail, openW, 0.10, 0.12);
    ft.box(M.darkWood, 0, 3.88, zRail, openW, 0.08, 0.12);
    const nr = far ? 8 : 18;
    for (let i = 0; i <= nr; i++) {
      ft.box(M.darkWood, lerp(-openW / 2 + 0.1, openW / 2 - 0.1, i / nr), 4.33, zRail, 0.055, 0.88, 0.07);
    }
    if (!far) {
      for (let j = 1; j <= 3; j++) {
        ft.box(M.darkWood, 0, 3.88 + j * 0.22, zRail, openW, 0.045, 0.06);
      }
    }

    // Heavy dark-timber A-frame rack & giant ceremonial Bell (鐘) or Drum (鼓) suspended in upper gallery!
    for (const sx of [-1, 1]) {
      ft.box(M.darkWood, sx * 1.15, 5.25, 0.1, 0.24, 2.75, 0.26);
      ft.box(M.darkWood, sx * 1.32, 4.35, 0.1, 0.18, 1.25, 0.20, sx * 0.22);
    }
    ft.box(M.darkWood, 0, 6.45, 0.1, 3.15, 0.26, 0.28);
    if (isBell) {
      ft.cyl(M.bronze, 0, 6.10, 0.1, 0.26, 0.38);
      ft.cyl(M.bronze, 0, 5.56, 0.1, 0.54, 0.80);
      ft.cyl(M.bronze, 0, 5.02, 0.1, 0.66, 0.42);
      ft.cyl(M.bronzeDark, 0, 4.82, 0.1, 0.70, 0.12);
    } else {
      const q = ft.pt(0, 5.38, 0.1);
      const qRot = new T.Quaternion().setFromEuler(new T.Euler(PI / 2, 0, angle, "YXZ"));
      inst(gTowers, cylGeo, M.drumBody, q.x, q.y, q.z, 0.88, 1.12, 0.88, qRot);
      inst(gTowers, cylGeo, M.drumSkin, q.x, q.y, q.z, 0.82, 1.18, 0.82, qRot);
    }

    // Lower entrance steps with sloping tiled cheeks (bell-2018.jpg, drum-tower.jpg)
    for (let s = 0; s < 5; s++) {
      const sy = 0.08 + s * 0.12;
      const sd = zFront + 1.05 - s * 0.24;
      ft.box(M.graniteLight, 0, sy, sd, openW + 0.2, 0.12, 0.28);
    }
    for (const sx of [-1, 1]) {
      ft.box(M.graniteLight, sx * (openW / 2 + 0.25), 0.34, zFront + 0.52, 0.42, 0.68, 1.25);
    }
    // Lower platform floor (y = 0.62) + recessed rear wall with semicircular arched dark-red doorway!
    ft.box(M.graniteLight, 0, 0.31, 0, openW + 0.6, 0.62, D - 0.5);
    const zBack = -D / 2 + 0.42;
    // Left & right walls framing the arched opening (x in [-1.15, +1.15], y in [0.62, 3.05])
    for (const sx of [-1, 1]) {
      ft.box(M.cream, sx * 1.95, 2.22, zBack + 0.2, 1.65, 3.25, 0.42);
      ft.box(M.crimson, sx * 2.55, H / 2, -D / 2 + 0.22, 3.0, H, 0.45);
    }
    ft.box(M.cream, 0, 3.45, zBack + 0.2, 2.6, 0.85, 0.42);
    ft.box(M.crimson, 0, 5.35, -D / 2 + 0.22, W, 4.60, 0.45);
    if (isBell) {
      // Closed dark-red studded arched double door on Bell Tower (bell-2018.jpg)
      ft.box(M.doorWood, 0, 1.85, zBack + 0.12, 2.30, 2.45, 0.16);
      ft.ball(M.doorWood, 0, 2.45, zBack + 0.12, 1.15, 0.72, 0.08);
    } else {
      // Open arched side-entrance doorway on Drum Tower leading straight to Che Kung Miu Road (drum-tower.jpg, ck-shatin-hq.jpg)!
      for (const sx of [-1, 1]) {
        // Open studded timber double doors swung outward
        ft.box(M.doorWood, sx * 1.22, 1.85, -D / 2 - 0.42, 0.14, 2.45, 1.05, sx * 0.25);
        // Outer couplet pillars on Che Kung Miu Road face (ck-shatin-hq.jpg)
        ft.box(M.graniteDark, sx * 3.05, 3.55, -D / 2 - 0.08, 0.64, 4.8, 0.12);
      }
      anchors.couplets.push(
        { p: gTowers, f: ft, u: -3.05, y: 3.55, d: -D / 2 - 0.16, w: 0.52, h: 4.5, text: "晨鐘振奮工商界", back: true },
        { p: gTowers, f: ft, u: 3.05, y: 3.55, d: -D / 2 - 0.16, w: 0.52, h: 4.5, text: "暮鼓黃昏報平安", back: true }
      );
      // Courtyard-side couplets on Drum Tower (drum-tower.jpg)
      for (const sx of [-1, 1]) {
        ft.box(M.graniteDark, sx * 3.15, 3.75, zFront + 0.42, 0.62, 4.4, 0.10);
      }
      anchors.couplets.push(
        { p: gTowers, f: ft, u: 3.15, y: 3.75, d: zFront + 0.49, w: 0.50, h: 4.15, text: "風調雨順鑑神恩斯民安泰" },
        { p: gTowers, f: ft, u: -3.15, y: 3.75, d: zFront + 0.49, w: 0.50, h: 4.15, text: "國盛物豐得聖朝中華承禧" }
      );
    }

    // Emerald-green glazed ceramic tile cornice around tower crown
    const hx = W / 2 + 0.12, hz = D / 2 + 0.12;
    addGreenTileCoping(gTowers, ft.pt(-hx, 0, hz), ft.pt(hx, 0, hz), H + 0.06, 0.70, 0.26);
    addGreenTileCoping(gTowers, ft.pt(hx, 0, hz), ft.pt(hx, 0, -hz), H + 0.06, 0.70, 0.26);
    addGreenTileCoping(gTowers, ft.pt(hx, 0, -hz), ft.pt(-hx, 0, -hz), H + 0.06, 0.70, 0.26);
    addGreenTileCoping(gTowers, ft.pt(-hx, 0, -hz), ft.pt(-hx, 0, hz), H + 0.06, 0.70, 0.26);
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
      ft.box(M.emeraldTile, sx * (hx - 0.05), H + 0.38, sz * (hz - 0.05), 0.28, 0.34, 0.28);
    }

    // Permanent `鐘樓` / `鼓樓` gold-on-black plaques (right-to-left: 樓鐘 / 樓鼓)
    anchors.plaques.push({
      p: gTowers, f: ft, u: 0, y: 6.95, d: zFront + 0.46, w: 1.85, h: 0.92,
      text: isBell ? "鐘樓" : "鼓樓", reverse: true, bg: "#1c1a18", fg: "#edd06a", border: "#d6ad4a",
    });
  }
  buildBellOrDrumTower(true);   // SE Bell Tower (鐘樓)
  buildBellOrDrumTower(false);  // NW Drum Tower (鼓樓)

  // =========================================================================
  // 5. COURTYARD INCENSE PAVILION (點香亭 way/137331578), CAULDRON, 8 WARRIORS & BANNER
  //    main-2018.jpg, front-2025-02.jpg, shatin-03.jpg, h0575-02.jpg
  // =========================================================================
  {
    const terraceY = 0.36;
    const fp = frame(gCourt, 0, 12.05, 0);
    // 4 stout dark reddish-brown columns on carved round dark-granite drum bases (front-2025-02.jpg)
    for (const sx of [-4.65, 4.65]) {
      for (const sz of [-1.35, 1.35]) {
        fp.cyl(M.darkWood, sx, terraceY + 1.68, sz, 0.22, 3.15);
        fp.cyl(M.graniteDark, sx, terraceY + 0.16, sz, 0.36, 0.32);
        fp.ball(M.graniteDark, sx, terraceY + 0.34, sz, 0.34, 0.16, 0.34);
      }
    }
    // Flat brown timber canopy soffit & beams with recessed warm lights
    fp.box(M.darkWood, 0, terraceY + 3.24, 0, 10.6, 0.26, 3.7);
    // Emerald-green glazed ceramic pitched roof over Incense Pavilion with coiled green scroll finials
    buildPitchedGableRoof(fp, {
      w: 11.4, d: 4.5, y: terraceY + 3.36, rise: 1.55,
      gableMat: M.darkWood, wallYBot: terraceY + 3.36, overhangX: 0.4,
      curve: 1.35, ridgeH: 0.32, ribPitch: 0.46, addDragons: false, addFinials: "green", eaveDrips: true,
    });

    // Long carved granite incense altar table beneath the pavilion (front-2025-02.jpg)
    fp.box(M.granite, 0, terraceY + 0.48, 0.0, 8.6, 0.96, 1.15);
    fp.box(M.graniteLight, 0, terraceY + 0.99, 0.0, 8.95, 0.10, 1.32);
    // Upturned end scroll lips on the stone altar table
    for (const sx of [-4.42, 4.42]) {
      fp.box(M.graniteLight, sx, terraceY + 1.10, 0.0, 0.22, 0.16, 1.32);
    }
    // Three bronze incense urns bristling with glowing red joss sticks
    for (const bx of [-2.8, 0.0, 2.8]) {
      fp.cyl(M.brass, bx, terraceY + 1.24, 0.0, 0.40, 0.42);
      fp.cyl(M.bronzeDark, bx, terraceY + 1.44, 0.0, 0.34, 0.08);
      if (!far) {
        for (let k = 0; k < 7; k++) {
          const a = (k / 7) * TAU;
          fp.cyl(M.crimsonBright, bx + 0.18 * Math.cos(a), terraceY + 1.78, 0.18 * Math.sin(a), 0.018, 0.65);
        }
      }
    }

    // Two-tier Hexagonal Pagoda-Roofed Bronze Incense Cauldron on axis behind Pavilion (z = 5.4, front-2025-02.jpg)
    const cp = v(0, terraceY, 5.4);
    if (far) {
      cyl(gCourt, M.bronze, cp.x, cp.y + 1.2, cp.z, 0.72, 1.6);
      cyl(gCourt, M.bronzeDark, cp.x, cp.y + 2.6, cp.z, 0.92, 0.85);
    } else {
      anchors.cauldrons.push({ p: gCourt, pos: cp, rot: 0, scale: 1.0 });
    }

    // 8 Monumental Courtyard Standing Stone Warrior/General Statues flanking the terrace (shatin-03.jpg, h0575-02.jpg)
    const wzs = [2.2, 8.2, 14.2, 20.2];
    for (const sx of [-1, 1]) {
      for (const wz of wzs) {
        const wp = v(sx * 14.8, 0.0, wz);
        if (far) {
          box(gCourt, M.carvedStone, wp.x, 0.64, wp.z, 1.15, 1.28, 1.15);
          cyl(gCourt, M.carvedStone, wp.x, 2.38, wp.z, 0.36, 2.25);
        } else {
          // Left (-X) row faces +X inward (rot = +PI/2); right (+X) row faces -X inward (rot = -PI/2)
          anchors.warriors.push({ p: gCourt, pos: wp, rot: sx < 0 ? PI / 2 : -PI / 2, scale: 1.0 });
        }
      }
    }

    // Iconic tall flagpole with stepped granite drum base & vertical crimson `車` banner (main-2018.jpg)
    const fx = 11.4, fz = 11.8;
    for (const dx of [-0.75, 0.75]) {
      box(gCourt, M.granite, fx + dx, terraceY + 0.55, fz, 0.28, 1.10, 0.45);
      box(gCourt, M.granite, fx + dx * 1.45, terraceY + 0.34, fz, 0.26, 0.68, 0.40);
    }
    box(gCourt, M.granite, fx, terraceY + 0.24, fz, 2.6, 0.48, 0.72);
    cyl(gCourt, M.charcoalBeam, fx, terraceY + 6.4, fz, 0.11, 12.8);
    box(gCourt, M.charcoalBeam, fx, terraceY + 12.8, fz, 0.75, 0.14, 0.14);
    quad(
      gCourt, M.cheBanner,
      v(fx - 0.48, terraceY + 11.9, fz + 0.12),
      v(fx + 0.48, terraceY + 11.9, fz + 0.12),
      v(fx + 0.42, terraceY + 4.8, fz + 0.26),
      v(fx - 0.42, terraceY + 4.8, fz + 0.26)
    );
  }

  // =========================================================================
  // 6. THE GRAND MAIN HALL (車公殿 / 正殿, OSM way/137331553)
  //    main-2018.jpg, front-2025-02.jpg, shatin-02.jpg, ck-2012.jpg, interior-2018.jpg
  //    Central Hall: 29.1m wide (x in [-14.55, 14.55]) x 18.4m deep (z in [-20.55, -2.15])
  //    Side Wings:   8.0m wide each (x in [-22.55, -14.55] & [14.55, 22.55]) x 13.5m deep (z in [-18.10, -4.60])
  // =========================================================================
  {
    const hallY = 0.72;
    const fm = frame(gMain, 0, -11.35, 0);

    // Granite plinth steps ascending from terrace (y = 0.36) to Main Hall portico (y = 0.72)
    box(gMain, M.graniteLight, 0, 0.45, -1.75, 29.6, 0.18, 1.15);
    box(gMain, M.terracePave, 0, 0.54, -11.35, 29.2, 0.36, 18.4);
    for (const sx of [-1, 1]) {
      box(gMain, M.terracePave, sx * 18.55, 0.54, -11.35, 8.2, 0.36, 13.5);
    }

    // 6 Monumental crimson-red front colonnade columns (x = -12.5, -7.5, -2.5, +2.5, +7.5, +12.5 at z = -2.45)
    const colXs = [-12.5, -7.5, -2.5, 2.5, 7.5, 12.5];
    for (const cx of colXs) {
      cyl(gMain, M.crimsonBright, cx, hallY + 3.25, -2.45, 0.46, 6.25);
      cyl(gMain, M.graniteDark, cx, hallY + 0.14, -2.45, 0.62, 0.28);
      cyl(gMain, M.charcoalBeam, cx, hallY + 0.32, -2.45, 0.54, 0.12);
    }
    // Decorative gilded scroll transoms bridging between the front crimson columns (main-2018.jpg)
    for (let i = 0; i < colXs.length - 1; i++) {
      const mx = (colXs[i] + colXs[i + 1]) / 2;
      const bw = colXs[i + 1] - colXs[i] - 0.85;
      box(gMain, M.charcoalBeam, mx, hallY + 5.65, -2.45, bw, 0.56, 0.42);
      if (i !== 2) {
        // Flanking bays feature crisp gilded filigree beam panels
        box(gMain, M.gold, mx, hallY + 5.15, -2.42, bw - 0.18, 0.38, 0.16);
        box(gMain, M.charcoalBeam, mx, hallY + 5.15, -2.36, bw - 0.36, 0.22, 0.10);
      }
    }

    // Deep iconic charcoal-bronze horizontal entablature & fascia beam spanning the ENTIRE 45.2m width!
    // Top of beam y = 9.25 m; studded with 13 gilded cloud-scroll medallions (main-2018.jpg, front-2025-02.jpg)
    fm.box(M.charcoalBeam, 0, 7.42, 8.92, 45.6, 0.72, 1.35);   // lower stepped soffit cornice
    fm.box(M.charcoalBeam, 0, 8.48, 9.25, 45.8, 1.48, 0.88);   // broad dark upper fascia band
    fm.box(M.charcoalBeam, 0, 9.26, 9.40, 46.2, 0.22, 0.65);   // crisp top drip lip
    // Back entablature matching front
    fm.box(M.charcoalBeam, 0, 8.20, -9.15, 29.8, 1.95, 0.85);
    for (const sx of [-1, 1]) {
      fm.box(M.charcoalBeam, sx * 18.6, 7.80, -6.75, 8.4, 1.65, 0.85);
    }

    // Row of 13 gilded cloud-scroll medallions across the dark front fascia (main-2018.jpg)
    for (let i = 0; i < 13; i++) {
      const mx = lerp(-18.8, 18.8, i / 12);
      box(gMain, M.medallionGold, mx, 8.52, -1.64, 2.25, 1.12, 0.12);
    }

    // Permanent gold-on-black horizontal `車公殿` plaque centered beneath fascia (main-2018.jpg)
    anchors.plaques.push({
      p: gMain, f: fm, u: 0, y: 7.05, d: 9.64, w: 3.85, h: 1.28,
      text: "車公殿", reverse: true, bg: "#1d1a18", fg: "#f0d36e", border: "#d8af4c",
    });

    // Front crimson-red side wing walls flanking the 6 columns + HUGE circular carved stone dragon medallions!
    for (const sx of [-1, 1]) {
      // Crimson front wall of side wing (x = 14.5 .. 22.5, z = -4.60, rising cleanly to roof eave y = 9.25)
      box(gMain, M.crimson, sx * 18.55, hallY + 4.25, -4.65, 8.1, 8.5, 0.65);
      box(gMain, M.charcoalBeam, sx * 18.55, hallY + 0.35, -4.45, 8.2, 0.70, 0.35);
      // Giant circular carved grey-stone dragon relief medallion (main-2018.jpg, shatin-02.jpg)
      const qDisc = v(sx * 18.2, hallY + 3.75, -4.25);
      const qRot = new T.Quaternion().setFromEuler(new T.Euler(PI / 2, 0, 0));
      inst(gMain, cylGeo, M.graniteLight, qDisc.x, qDisc.y, qDisc.z, 1.68, 0.16, 1.68, qRot);
      box(gMain, M.dragonDisc, qDisc.x, qDisc.y, qDisc.z + 0.09, 3.15, 3.15, 0.05);

      // Outer side walls & rear walls of side wings + central-hall setback closure walls at x = +-14.55
      box(gMain, M.crimson, sx * 22.35, hallY + 4.25, -11.35, 0.55, 8.5, 13.5);
      box(gMain, M.crimson, sx * 18.55, hallY + 4.25, -18.05, 8.1, 8.5, 0.55);
      // Full-height setback return walls closing interior sanctuary between Central Hall (z=-20.35..-5.45) & side wings
      box(gMain, M.crimson, sx * 14.55, hallY + 4.35, -19.20, 0.45, 8.7, 2.55);
      box(gMain, M.cream, sx * 14.35, hallY + 4.35, -19.20, 0.14, 8.6, 2.40);
      box(gMain, M.crimson, sx * 14.55, hallY + 4.35, -5.05, 0.45, 8.7, 1.10);
      // Tall lattice windows along outer side walls
      for (const wz of [-14.2, -11.35, -8.5]) {
        box(gMain, M.darkWood, sx * 22.55, hallY + 3.65, wz, 0.18, 3.2, 1.85);
        box(gMain, M.darkVoid, sx * 22.62, hallY + 3.65, wz, 0.10, 2.9, 1.55);
      }
    }

    // Main Hall Inner Front Door Wall (set back at z = -5.45, rising cleanly to eave y = 9.25 m!)
    // Center bay (x in [-2.2, +2.2]) and flanking bays (x in [-7.1, -3.1], [3.1, 7.1]) WIDE OPEN into sanctuary!
    for (const sx of [-1, 1]) {
      box(gMain, M.darkWood, sx * 2.55, hallY + 4.25, -5.45, 0.85, 8.5, 0.45);
      box(gMain, M.darkWood, sx * 7.55, hallY + 4.25, -5.45, 0.85, 8.5, 0.45);
      box(gMain, M.crimson, sx * 11.4, hallY + 4.25, -5.45, 6.6, 8.5, 0.48);
      // Tall dark open lattice doorway transom headers extending up to roof soffit
      box(gMain, M.darkWood, sx * 5.05, hallY + 6.35, -5.45, 4.2, 4.3, 0.35);
      // Swung-open carved lattice timber door leaves tucked cleanly beside jambs
      box(gMain, M.doorWood, sx * 2.38, hallY + 2.1, -5.85, 0.14, 4.1, 0.85);
    }
    box(gMain, M.darkWood, 0, hallY + 6.45, -5.45, 4.6, 4.1, 0.35);

    // Main Hall Rear Wall (z = -20.35, sealed cleanly up to eave y = 9.45 m!) with crimson pilasters & wainscoting
    box(gMain, M.crimson, 0, hallY + 4.38, -20.35, 29.2, 8.75, 0.55);
    box(gMain, M.cream, 0, hallY + 4.38, -19.95, 28.8, 8.70, 0.18);
    box(gMain, M.darkWood, 0, hallY + 0.95, -19.82, 28.4, 1.9, 0.12);
    for (const ix of [-11.5, -7.2, 7.2, 11.5]) {
      cyl(gMain, M.crimsonBright, ix, hallY + 4.32, -19.55, 0.34, 8.6);
    }
    // Grounded Side Rear Connecting Balconies overlooking Old Che Kung Temple (old-temple-2.jpg)
    for (const sx of [-1, 1]) {
      box(gMain, M.graniteLight, sx * 9.8, hallY + 1.85, -21.8, 7.6, 0.28, 2.6);
      // Solid masonry supporting columns down to y = 0 + under-deck beam
      box(gMain, M.granite, sx * 9.8, hallY + 1.56, -22.88, 7.4, 0.32, 0.34);
      for (const px of [6.25, 9.8, 13.35]) {
        box(gMain, M.crimson, sx * px, 1.28, -22.88, 0.38, 2.56, 0.38);
        box(gMain, M.graniteDark, sx * px, 0.16, -22.88, 0.48, 0.32, 0.48);
      }
      // Front edge railing along z = -23.0 + closed side return railings at x = +-6.05 & +-13.55
      box(gMain, M.charcoalBeam, sx * 9.8, hallY + 2.55, -23.0, 7.6, 0.10, 0.10);
      for (let k = 0; k < 10; k++) {
        box(gMain, M.charcoalBeam, sx * (6.2 + k * 0.78), hallY + 2.22, -23.0, 0.06, 0.72, 0.06);
      }
      for (const ex of [6.05, 13.55]) {
        box(gMain, M.charcoalBeam, sx * ex, hallY + 2.55, -21.75, 0.10, 0.10, 2.55);
        for (let k = 0; k < 4; k++) {
          box(gMain, M.charcoalBeam, sx * ex, hallY + 2.22, -20.8 - k * 0.72, 0.06, 0.72, 0.06);
        }
      }
      // Tall exterior rear windows
      for (const wx of [6.5, 10.0]) {
        box(gMain, M.darkWood, sx * wx, hallY + 4.4, -20.65, 2.3, 3.8, 0.18);
        box(gMain, M.darkVoid, sx * wx, hallY + 4.4, -20.72, 2.0, 3.4, 0.10);
      }
    }

    // SOARING EMERALD-GREEN GLAZED CERAMIC ROOF SYSTEM OF THE MAIN HALL (main-2018.jpg, ck-2012.jpg)
    // 1. Towering Central Main Roof (width 30.8m incl eaves, depth 19.8m, eave y = 9.25m, ridge y = 17.85m!)
    buildPitchedGableRoof(fm, {
      w: 30.8, d: 19.8, y: 9.25, rise: 8.60,
      roofMat: M.emeraldRoof, tileMat: M.emeraldTile, ridgeMat: M.emeraldRidge,
      gableMat: M.crimsonGable, wallYBot: 7.5, overhangX: 0.8,
      curve: 1.48, ridgeH: 0.85, ribPitch: 0.72,
      addDragons: true, dragonScale: 1.25, addFinials: true, addVergeBeasts: true, eaveDrips: true,
    });

    // 2. Symmetrical Lower Stepped Side-Wing Roofs (-X and +X, inner edge at x = +-14.95 tucked under central eave +-15.40, 0.35m outside central gable +-14.60!)
    for (const sx of [-1, 1]) {
      const fsw = frame(gMain, sx * 19.05, -11.35, 0);
      buildPitchedGableRoof(fsw, {
        w: 8.2, d: 14.6, y: 9.20, rise: 5.55,
        roofMat: M.emeraldRoof, tileMat: M.emeraldTile, ridgeMat: M.emeraldRidge,
        gableMat: M.crimsonGable, wallYBot: 7.4, overhangX: 0.55,
        curve: 1.42, ridgeH: 0.62, ribPitch: 0.72,
        addDragons: false, addFinials: true, addVergeBeasts: true, eaveDrips: true,
      });
    }

    // MAIN HALL INTERIOR SANCTUARY (visible straight through open grand colonnade & sanctuary view!)
    // Grand stepped granite & crimson altar dais at z = -15.0 (interior-2018.jpg)
    box(gMain, M.granite, 0, hallY + 0.56, -15.2, 8.8, 1.12, 4.4);
    box(gMain, M.crimson, 0, hallY + 0.56, -13.0, 8.4, 1.10, 0.35);
    // Ornate carved wooden back-screen behind General Che Kung
    box(gMain, M.darkWood, 0, hallY + 4.9, -17.1, 6.4, 8.2, 0.35);
    box(gMain, M.gold, 0, hallY + 4.9, -16.9, 5.4, 7.2, 0.10);
    // Flanking towering crimson altar couplet pillars (interior-2018.jpg, interior-2025-03.jpg)
    for (const sx of [-1, 1]) {
      box(gMain, M.crimsonBright, sx * 3.55, hallY + 4.8, -14.2, 0.92, 8.4, 0.32);
    }
    anchors.couplets.push(
      { p: gMain, f: fm, u: 3.55, y: hallY + 4.8, d: -2.66, w: 0.76, h: 7.6, text: "赫赫振聲靈澤遍南邦崇廟宇", bg: "#a42028", fg: "#f2d166" },
      { p: gMain, f: fm, u: -3.55, y: hallY + 4.8, d: -2.66, w: 0.76, h: 7.6, text: "巍巍瞻道範恩流香海沐汪波", bg: "#a42028", fg: "#f2d166" }
    );

    // Towering 27-foot Gilded Statue of General Che Kung (車大元帥金像) centered on altar!
    const deityPos = v(0, hallY + 1.12, -14.8);
    if (far) {
      cyl(gMain, M.brightGold, deityPos.x, deityPos.y + 3.2, deityPos.z, 0.95, 6.4);
    } else {
      anchors.cheKung = { p: gMain, pos: deityPos, scale: 1.0 };
    }

    // Coffered warm timber interior pitched ceiling + cream interior gable walls sealing x = +-14.50 (interior-2018.jpg)
    quad(
      gMain, M.cofferWood,
      v(-14.55, 9.12, -3.2), v(14.55, 9.12, -3.2),
      v(14.55, 15.65, -11.35), v(-14.55, 15.65, -11.35),
      6, 3
    );
    quad(
      gMain, M.cofferWood,
      v(14.55, 9.12, -20.1), v(-14.55, 9.12, -20.1),
      v(-14.55, 15.65, -11.35), v(14.55, 15.65, -11.35),
      6, 3
    );
    for (const sx of [-1, 1]) {
      const gx = sx * 14.48;
      // Inward-facing warm cream plaster gable triangle above mezzanine matching interior-2018.jpg
      const pts = sx < 0
        ? [v(gx, 9.05, -20.1), v(gx, 9.05, -3.2), v(gx, 15.65, -11.35)]
        : [v(gx, 9.05, -3.2), v(gx, 9.05, -20.1), v(gx, 15.65, -11.35)];
      addFace(gMain, M.cream, pts, [0, 0, 1, 0, 0.5, 1]);
      // Dark timber roof-tie crossbeam framing the cream gable (interior-2018.jpg)
      box(gMain, M.darkWood, gx - sx * 0.14, 9.12, -11.35, 0.28, 0.42, 16.8);
    }
    // Grounded Upper Interior Mezzanine Wooden Gallery Balconies supported on crimson columns (interior-2018.jpg)
    for (const sx of [-1, 1]) {
      box(gMain, M.darkWood, sx * 12.45, hallY + 4.6, -12.6, 4.1, 0.45, 13.9);
      box(gMain, M.darkWood, sx * 10.48, hallY + 5.4, -12.6, 0.16, 1.15, 13.9);
      for (const mz of [-18.8, -14.8, -10.6, -6.4]) {
        cyl(gMain, M.crimsonBright, sx * 10.62, hallY + 2.25, mz, 0.28, 4.5);
        cyl(gMain, M.graniteDark, sx * 10.62, hallY + 0.14, mz, 0.36, 0.28);
      }
    }

    // Front Offering Altar Table, Ceremonial Temple Drum & Iconic Golden Brass Fortune Windmills!
    // Carved granite offering altar in front of Che Kung (z = -11.6)
    box(gMain, M.granite, 0, hallY + 0.50, -11.6, 5.2, 1.0, 1.2);
    for (const ax of [-1.4, 0, 1.4]) {
      cyl(gMain, M.bronze, ax, hallY + 1.28, -11.6, 0.34, 0.56);
    }
    // Iconic Golden Brass Fortune Windmills (銅轉運風車) on moulded granite pedestals flanking the threshold & altar!
    // Placed symmetrically at x = +-3.6, z = -7.8 (clearly visible through open doors & sanctuary close-up!)
    // AND x = +-5.2, z = -12.6 right beside Che Kung's altar & donation boxes (ck-windmill-altar.jpg)!
    const wmSpots = [
      [-3.5, -7.8, 0.18],
      [3.5, -7.8, -0.18],
      [-5.1, -12.4, 0.12],
      [5.1, -12.4, -0.12],
    ];
    for (const [wx, wz, wr] of wmSpots) {
      // Stepped carved granite pedestal matching ck-windmill-altar.jpg
      box(gMain, M.granite, wx, hallY + 0.14, wz, 1.06, 0.28, 1.06);
      box(gMain, M.granite, wx, hallY + 0.68, wz, 0.88, 0.84, 0.88);
      box(gMain, M.graniteLight, wx, hallY + 1.14, wz, 0.96, 0.12, 0.96);
      if (far) {
        cyl(gMain, M.brass, wx, hallY + 1.75, wz, 0.32, 0.85);
      } else {
        anchors.windmills.push({ p: gMain, pos: v(wx, hallY + 1.20, wz), rot: wr, scale: 1.0 });
      }
    }
    // Ceremonial floor drum (大鼓) in dark timber stand beside left altar (ck-statue-drum.jpg, interior-2018.jpg)
    const dx = -6.5, dz = -11.4;
    box(gMain, M.drumBody, dx, hallY + 0.48, dz, 1.12, 0.96, 1.12);
    cyl(gMain, M.drumBody, dx, hallY + 0.66, dz, 0.52, 0.64);
    cyl(gMain, M.drumSkin, dx, hallY + 0.99, dz, 0.50, 0.06);
    cyl(gMain, M.crimsonBright, dx, hallY + 0.52, dz, 0.54, 0.14);
  }

  // =========================================================================
  // 7. HISTORIC OLD CHE KUNG TEMPLE (車公古廟, Grade II Historic Building, way/137331575)
  //    old-temple-1.jpg, old-temple-2.jpg
  //    Footprint: x in [-5.85, +5.85] (11.7m wide), z in [-36.75, -24.60] (12.15m deep)
  // =========================================================================
  {
    const fo = frame(gOld, 0, -30.68, 0);
    const oldW = 11.7;

    // Granite plinth footing (麻石腳) split cleanly around recessed front porch threshold (old-temple-1.jpg)
    fo.box(M.granite, 0, 0.12, -0.86, oldW, 0.24, 10.42);
    fo.box(M.graniteLight, 0, 0.09, 5.20, 3.24, 0.18, 1.70); // low 1-step granite threshold in recessed porch
    for (const sx of [-1, 1]) {
      fo.box(M.granite, sx * 3.72, 0.62, 5.20, 4.26, 1.24, 1.70); // front wing granite dadoes
      fo.box(M.granite, sx * 5.62, 0.62, -0.86, 0.50, 1.24, 10.42); // outer side granite dadoes
    }
    fo.box(M.granite, 0, 0.62, -5.85, oldW, 1.24, 0.52);

    // Front Hall (前殿, z_local = +1.7 .. +6.05 -> world z = -29.0 .. -24.6)
    // Recessed front porch doorway (凹肚門) with dressed granite surround & flanking grey-brick walls
    for (const sx of [-1, 1]) {
      fo.box(M.greyBrick, sx * 3.72, 2.38, 5.75, 4.25, 2.45, 0.45);
      // White plaster flower-and-bird eaves mural frieze above the grey-brick facade (old-temple-1.jpg)
      fo.box(M.oldMural, sx * 3.72, 3.82, 5.99, 3.85, 0.66, 0.08);
      // Recessed porch cheek walls
      fo.box(M.greyBrick, sx * 1.62, 2.25, 5.10, 0.35, 4.1, 1.45);
      // Dressed granite doorway jamb piers flanking the exposed wooden double doors
      fo.box(M.granite, sx * 1.16, 1.62, 4.55, 0.90, 2.88, 0.36);
    }
    // Upper granite lintel beam above door + exposed crimson door frame & recessed timber double doors (z_local = 4.44)
    fo.box(M.granite, 0, 3.62, 4.55, 3.24, 1.36, 0.36);
    fo.box(M.doorWood, 0, 1.50, 4.44, 1.42, 2.64, 0.14);
    fo.box(M.crimsonBright, -0.71, 1.50, 4.52, 0.12, 2.64, 0.18);
    fo.box(M.crimsonBright, 0.71, 1.50, 4.52, 0.12, 2.64, 0.18);
    fo.box(M.crimsonBright, 0, 2.86, 4.52, 1.54, 0.12, 0.18);
    // Permanent granite lintel `車公古廟` & historic couplet jambs (old-temple-1.jpg)
    anchors.plaques.push({
      p: gOld, f: fo, u: 0, y: 3.40, d: 4.76, w: 2.45, h: 0.68,
      text: "車公古廟", reverse: true, bg: "#b5a68e", fg: "#d8a434", border: "#8e806b",
    });
    anchors.couplets.push(
      { p: gOld, f: fo, u: 1.16, y: 1.58, d: 4.76, w: 0.34, h: 2.35, text: "車轉普天下般般醜心變好", bg: "#b5a68e", fg: "#d8a434" },
      { p: gOld, f: fo, u: -1.16, y: 1.58, d: 4.76, w: 0.34, h: 2.35, text: "公扶九約內事事改禍為祥", bg: "#b5a68e", fg: "#d8a434" }
    );

    // Side grey-brick walls of Front Hall, Skywell Corridors & Rear Shrine Hall
    for (const sx of [-1, 1]) {
      fo.box(M.greyBrick, sx * 5.62, 2.55, 0, 0.46, 3.85, 12.15);
      // Curved Lingnan wok-ear parapet linking front & rear gable walls across the skywell (old-temple-2.jpg)
      fo.box(M.greyBrick, sx * 5.62, 4.65, 0.15, 0.44, 1.45, 2.4);
      fo.ball(M.crimsonGable, sx * 5.62, 5.45, 0.15, 0.24, 0.48, 0.85);
    }
    // Rear solid grey-brick wall of Main Old Shrine (z_local = -5.85 -> world z = -36.5)
    fo.box(M.greyBrick, 0, 2.55, -5.85, oldW, 3.85, 0.48);

    // Two parallel turquoise/emerald-green glazed ceramic pitched roofs with iconic crimson stepped Lingnan gables!
    // Front Hall roof (z_local = +3.75 -> world z = -26.93)
    const foFront = frame(gOld, 0, -26.93, 0);
    buildPitchedGableRoof(foFront, {
      w: 12.1, d: 5.2, y: 4.32, rise: 2.35,
      roofMat: M.oldGreenRoof, tileMat: M.oldGreenTile, ridgeMat: M.emeraldRidge,
      gableMat: M.greyBrick, wallYBot: 4.0, overhangX: 0.35,
      curve: 1.32, ridgeH: 0.42, ribPitch: 0.48,
      addDragons: true, dragonScale: 0.62, addFinials: false, eaveDrips: true, steppedGable: true,
    });
    // Rear Shrine Hall roof (slightly taller, z_local = -3.45 -> world z = -34.13)
    const foRear = frame(gOld, 0, -34.13, 0);
    buildPitchedGableRoof(foRear, {
      w: 12.1, d: 5.8, y: 4.55, rise: 2.65,
      roofMat: M.oldGreenRoof, tileMat: M.oldGreenTile, ridgeMat: M.emeraldRidge,
      gableMat: M.greyBrick, wallYBot: 4.1, overhangX: 0.35,
      curve: 1.34, ridgeH: 0.46, ribPitch: 0.48,
      addDragons: false, addFinials: true, eaveDrips: true, steppedGable: true,
    });
  }

  // =========================================================================
  // 8. REAR FLANKING ANCILLARY WINGS (way/137331587 NW & way/137331570 SE CTC Office)
  // =========================================================================
  for (const [wx, wz, ww, wd] of [[-18.5, -28.8, 6.9, 11.0], [19.8, -29.1, 6.7, 11.0]]) {
    const fw = frame(gRear, wx, wz, 0);
    fw.box(M.granite, 0, 0.45, 0, ww, 0.90, wd);
    fw.box(M.cream, 0, 2.45, 0, ww - 0.15, 3.25, wd - 0.15);
    fw.box(M.crimsonWall, 0, 4.18, 0, ww + 0.06, 0.36, wd + 0.06);
    for (const iz of [-3.2, 0, 3.2]) {
      for (const sx of [-1, 1]) {
        fw.box(M.darkWood, sx * (ww / 2 - 0.02), 2.55, iz, 0.14, 1.35, 1.65);
        fw.box(M.darkVoid, sx * (ww / 2 + 0.02), 2.55, iz, 0.08, 1.12, 1.38);
      }
    }
    const fwr = frame(gRear, wx, wz, PI / 2);
    buildPitchedGableRoof(fwr, {
      w: wd + 0.9, d: ww + 1.1, y: 4.35, rise: 1.85,
      roofMat: M.emeraldRoof, tileMat: M.emeraldTile, ridgeMat: M.emeraldRidge,
      gableMat: M.crimsonGable, wallYBot: 4.2, overhangX: 0.45,
      curve: 1.30, ridgeH: 0.30, ribPitch: 0.85, addDragons: false, addFinials: false, eaveDrips: false,
    });
  }

  // =========================================================================
  // 9. FAR-MAP TREES vs CLOSE-UP DETAILS & ALL 6 BLENDER SCULPTS
  // =========================================================================
  const treeSpots = [
    // Mature banyan / ficus trees flanking Main Gate forecourt (front-outside.jpg)
    [-14.5, 36.8, 9.2], [-21.5, 35.8, 8.6], [14.8, 36.8, 9.0], [21.8, 35.6, 8.4],
    // Che Kung Miu Road street trees outside NW crimson wall (side-temple.jpg)
    [-35.8, 22.0, 9.5], [-36.0, 1.5, 9.2], [-35.8, -14.0, 8.8], [-35.2, -28.0, 9.0],
    // Courtyard corner ornamental trees (bell-2018.jpg, shatin-03.jpg, front-2025-04.jpg)
    [22.4, 21.8, 6.6], [23.6, 2.5, 6.8], [-23.4, 2.8, 6.4], [-22.4, 21.6, 6.0],
    // Lush Yuen Shan hillside trees framing SE (+X) & rear NE (-Z) perimeter (aerial-2020.jpg, plaza.jpg)
    [35.2, 18.0, 10.5], [35.8, 2.0, 11.2], [35.5, -14.0, 11.0], [34.5, -28.0, 10.8],
    [28.5, -36.5, 11.0], [12.5, -38.5, 10.5], [-12.0, -38.5, 10.2], [-28.5, -36.0, 9.8],
    [25.5, -2.5, 8.5], [-25.5, -2.5, 8.2],
  ];

  if (far) {
    for (const [tx, tz, th] of treeSpots) {
      cyl(gPlanting, M.bark, tx, th * 0.30, tz, 0.30, th * 0.60);
      inst(
        gPlanting, leafGeo, M.foliage[Math.abs(Math.round(tx + tz)) % M.foliage.length],
        tx, th * 0.72, tz, th * 0.44, th * 0.34, th * 0.44
      );
    }
  } else if (typeof window.cheKungCloseDetails === "function") {
    window.cheKungCloseDetails({
      T, root, far, M, hk,
      groups: { gGround, gGate, gCloister, gTowers, gCourt, gMain, gOld, gRear, gPlanting, gNight },
      geos: { boxGeo, cylGeo, tileGeo, sphereGeo, leafGeo },
      inst, box, cyl, ball, beam, quad, addFace, frame, makeTex, rand,
      anchors, treeSpots, v, lerp, clamp, PI, TAU,
    });
  }

  // Finalize all batched InstancedMeshes and merged faceted geometries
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

  // Calibrated viewer cameras (all clear of roofs & columns; night lightScale strictly 3-element [r,g,b])
  root.userData.detailViews = {
    overview: {
      target: [0, 8.2, 2.0], theta: 0.52, phi: 1.04, span: 78, frameWidth: 112,
      mobile: { target: [0, 8.6, 2.0], theta: 0.46, phi: 1.00, span: 96, frameWidth: 96 },
    },
    entrance: {
      target: [0, 4.2, 34.5], theta: 0.20, phi: 1.44, distance: 19.5, fieldOfView: 48,
      mobile: { target: [0, 4.4, 34.5], theta: 0.15, phi: 1.44, distance: 24.0, fieldOfView: 52 },
    },
    courtyard: {
      target: [0, 4.6, 3.5], theta: 0.28, phi: 1.38, distance: 19.5, fieldOfView: 56,
      mobile: { target: [0, 4.8, 3.5], theta: 0.22, phi: 1.38, distance: 22.0, fieldOfView: 60 },
    },
    main: {
      target: [0, 8.2, -5.5], theta: 0.08, phi: 1.42, distance: 26.5, fieldOfView: 50,
      mobile: { target: [0, 8.5, -5.5], theta: 0.06, phi: 1.42, distance: 31.0, fieldOfView: 54 },
    },
    sanctuary: {
      target: [-0.6, 4.1, -14.0], theta: 0.34, phi: 1.44, distance: 8.3, fieldOfView: 60,
      mobile: { target: [-0.4, 4.2, -14.0], theta: 0.28, phi: 1.44, distance: 8.6, fieldOfView: 64 },
    },
    towers: {
      target: [18.5, 4.4, 12.0], theta: -1.18, phi: 1.42, distance: 24.5, fieldOfView: 50,
      mobile: { target: [18.5, 4.6, 12.0], theta: -1.18, phi: 1.42, distance: 28.0, fieldOfView: 54 },
    },
    old: {
      target: [0, 2.25, -26.8], theta: -0.14, phi: 1.47, distance: 5.4, fieldOfView: 64,
      mobile: { target: [0, 2.35, -26.8], theta: -0.10, phi: 1.46, distance: 5.6, fieldOfView: 68 },
    },
    rear: {
      target: [0, 9.5, -14.0], theta: -2.42, phi: 1.08, span: 64, frameWidth: 96,
      mobile: { target: [0, 10.0, -14.0], theta: -2.36, phi: 1.05, span: 78, frameWidth: 84 },
    },
    night: {
      target: [0, 7.6, 4.0], theta: 0.46, phi: 1.16, distance: 64, fieldOfView: 48,
      lightScale: [0.36, 0.30, 0.42], exposure: 1.18,
      mobile: { target: [0, 8.0, 4.0], theta: 0.40, phi: 1.18, distance: 76, fieldOfView: 52 },
    },
  };

  root.userData.setPreviewView = view => {
    gNight.visible = !far && view === "night";
  };
  gNight.visible = false;

  return root;
};
