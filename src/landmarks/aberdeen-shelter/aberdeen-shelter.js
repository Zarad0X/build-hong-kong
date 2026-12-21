// Aberdeen Typhoon Shelter & Aberdeen Promenade (香港仔避風塘與香港仔海濱公園)
// Origin: [114.15320, 22.24739], heading 9.9°:
//   +X = 99.9° ESE along Aberdeen Promenade granite seawall (West Fish Market -> Pontoons -> Viewing Deck -> Chess Pavilion -> Fisherman Sculpture -> Tsui Wah Ferry Pier)
//   +Z = 189.9° SSW seaward into Aberdeen Typhoon Shelter channel toward Ap Lei Chau
//   -Z = 9.9° NNE landward across Aberdeen Promenade gardens toward Aberdeen Praya Road
window.buildAberdeenShelter = (detail = "studio") => {
  const T = window.THREE;
  const map = detail === "map";
  const root = new T.Group();
  const hk = window.makeHKFinishes(root, detail);
  const connected = hk.atlas;

  const WATER_Y = 0.0;
  const QUAY_Y = 2.2; // Aberdeen Promenade granite deck elevation above calm harbour water

  const area = (name, parent = root) => {
    const g = new T.Group();
    g.name = name;
    parent.add(g);
    return g;
  };

  // Clickable architectural groups (main promenade structures & ferry/sampan piers)
  const archGroup = area("ab_promenade_arch");
  const pierGroup = area("ab_piers");
  // Scenery groups (drawn on map, non-clickable, do not suppress nearby Aberdeen Centre towers)
  const groundGroup = area("ab_ground");
  const seawallGroup = area("ab_seawall");
  const treeGroup = area("ab_trees");
  const boatGroup = area("ab_boats");
  const waterGroup = area("ab_water");
  const nightGroup = area("ab_night");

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

  function surfaceTex(base, mode = "granite", seed = 101) {
    return makeTex(256, 256, (g, w, h) => {
      const r = rng(seed);
      g.fillStyle = base;
      g.fillRect(0, 0, w, h);
      if (mode === "granite") {
        // Light grey Aberdeen Promenade granite slabs (Ref 09)
        const rows = 8, cols = 8, rh = h / rows, cw = w / cols;
        for (let j = 0; j < rows; j++) {
          for (let i = -1; i <= cols; i++) {
            const x = (i + (j % 2) * 0.5) * cw;
            const d = Math.round((r() - 0.5) * 16);
            g.fillStyle = `rgb(${194 + d},${194 + d},${188 + d})`;
            g.fillRect(x + 1, j * rh + 1, cw - 2, rh - 2);
          }
        }
      } else if (mode === "boardwalk") {
        // Warm teak timber promenade decking around Viewing Deck & Chess Pavilion (Ref 21 & 08)
        const rows = 16, rh = h / rows;
        for (let j = 0; j < rows; j++) {
          const d = Math.round((r() - 0.5) * 20);
          g.fillStyle = `rgb(${164 + d},${116 + Math.round(d * 0.7)},${82 + Math.round(d * 0.5)})`;
          g.fillRect(0, j * rh + 1, w, rh - 1.6);
          g.fillStyle = "rgba(42,26,14,0.35)";
          g.fillRect(0, j * rh, w, 1.4);
          const seam = Math.floor(r() * w);
          g.fillRect(seam, j * rh, 1.5, rh);
        }
      } else if (mode === "darkTile") {
        // Cantonese charcoal-grey barrel tiles on Chess Pavilion roof (Ref 14)
        const cols = 16, cw = w / cols;
        for (let i = 0; i < cols; i++) {
          const x = i * cw;
          const gr = g.createLinearGradient(x, 0, x + cw, 0);
          gr.addColorStop(0.0, "#23282b");
          gr.addColorStop(0.32, "#464d52");
          gr.addColorStop(0.58, "#596166");
          gr.addColorStop(0.86, "#32383c");
          gr.addColorStop(1.0, "#1d2124");
          g.fillStyle = gr;
          g.fillRect(x, 0, cw, h);
        }
        g.strokeStyle = "rgba(18,22,24,0.45)";
        g.lineWidth = 1.6;
        for (let y = 0; y < h; y += 22) {
          g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke();
        }
      } else if (mode === "corrugatedGreen") {
        // Wholesale Fish Market mint-green corrugated steel roof (Ref 06 & orthophoto)
        const cols = 24, cw = w / cols;
        for (let i = 0; i < cols; i++) {
          const x = i * cw;
          const gr = g.createLinearGradient(x, 0, x + cw, 0);
          gr.addColorStop(0.0, "#4f7c66");
          gr.addColorStop(0.42, "#7aa88f");
          gr.addColorStop(0.75, "#67947c");
          gr.addColorStop(1.0, "#436d59");
          g.fillStyle = gr;
          g.fillRect(x, 0, cw, h);
        }
      } else if (mode === "seawall") {
        // Ashlar granite block seawall with tidal moisture stain near waterline (Ref 20)
        const rows = 10, cols = 6, rh = h / rows, cw = w / cols;
        for (let j = 0; j < rows; j++) {
          const wet = j > 6 ? (j - 6) * 14 : 0;
          for (let i = -1; i <= cols; i++) {
            const x = (i + (j % 2) * 0.5) * cw;
            const d = Math.round((r() - 0.5) * 18);
            g.fillStyle = `rgb(${150 + d - wet},${146 + d - wet},${135 + d - Math.round(wet * 0.7)})`;
            g.fillRect(x + 1.2, j * rh + 1.2, cw - 2.4, rh - 2.4);
          }
        }
      } else if (mode === "timberHull") {
        // Varnished mahogany / teak boat hull planking (Ref 05 & 28)
        const rows = 14, rh = h / rows;
        for (let j = 0; j < rows; j++) {
          const d = Math.round((r() - 0.5) * 18);
          g.fillStyle = `rgb(${128 + d},${74 + Math.round(d * 0.6)},${42 + Math.round(d * 0.4)})`;
          g.fillRect(0, j * rh, w, rh - 1.2);
          g.fillStyle = "rgba(38,20,10,0.42)";
          g.fillRect(0, j * rh + rh - 1.2, w, 1.2);
        }
      } else if (mode === "pinkGranite") {
        // Pinkish-beige granite wall cladding around Fisherman Sculpture & planters (Ref 12)
        const cols = 12, cw = w / cols;
        for (let i = 0; i < cols; i++) {
          const d = Math.round((r() - 0.5) * 14);
          g.fillStyle = `rgb(${182 + d},${155 + d},${148 + d})`;
          g.fillRect(i * cw + 1, 0, cw - 2, h);
        }
      } else if (mode === "stripeGreen" || mode === "stripeBlue" || mode === "stripeRed") {
        // Traditional Hong Kong sampan waterproof tarpaulin striped canopy
        const col = mode === "stripeGreen" ? "#217a57" : mode === "stripeBlue" ? "#26649c" : "#b23c32";
        for (let i = 0; i < 8; i++) {
          g.fillStyle = i % 2 === 0 ? col : "#e9e6da";
          g.fillRect(i * (w / 8), 0, w / 8, h);
        }
      } else if (mode === "playground") {
        // Blue & yellow wave rubber playground mat (Ref 22)
        g.fillStyle = "#1d84ad";
        g.fillRect(0, 0, w, h);
        g.strokeStyle = "#f2df82";
        g.lineWidth = 14;
        for (const y0 of [68, 178]) {
          g.beginPath();
          for (let x = 0; x <= w; x += 8) g.lineTo(x, y0 + Math.sin(x * Math.PI * 2 / w) * 18);
          g.stroke();
        }
        g.fillStyle = "#48b69d";
        g.beginPath(); g.arc(82, 122, 24, 0, Math.PI * 2); g.fill();
        g.beginPath(); g.arc(196, 130, 18, 0, Math.PI * 2); g.fill();
      }
      // Subtle maritime grain
      const dots = map ? 280 : 1200;
      for (let i = 0; i < dots; i++) {
        g.fillStyle = i % 2 ? "rgba(255,250,240,0.06)" : "rgba(26,28,26,0.07)";
        g.fillRect(r() * w, r() * h, 1 + r() * 2, 1 + r() * 2);
      }
    });
  }

  // Chess Pavilion iconic Xiangqi mural texture (320×400 portrait matching wall aspect so discs stay circular! Ref 08 & 14)
  function chessWallTex(sideVariant = false) {
    return makeTex(320, 400, (g, w, h) => {
      g.fillStyle = "#f1efe7";
      g.fillRect(0, 0, w, h);
      // Diagonal chessboard grid lines
      g.save();
      g.strokeStyle = "#4c504e";
      g.lineWidth = 1.6;
      g.translate(sideVariant ? w * 0.56 : w * 0.34, h * 0.50);
      g.rotate(sideVariant ? 0.58 : -0.60);
      for (let i = -4; i <= 4; i++) {
        g.beginPath(); g.moveTo(i * 22, -98); g.lineTo(i * 22, 98); g.stroke();
        g.beginPath(); g.moveTo(-98, i * 22); g.lineTo(98, i * 22); g.stroke();
      }
      g.restore();
      // Circular Chinese chess piece medallions (車 馬 炮 象 帥 將) positioned cleanly around windows
      const pieces = sideVariant
        ? [[68, 224, "砲", "#9d2d27"], [158, 306, "象", "#222526"], [252, 86, "車", "#222526"], [256, 242, "馬", "#9d2d27"]]
        : [[64, 96, "卒", "#222526"], [118, 178, "兵", "#9d2d27"], [174, 88, "將", "#222526"], [238, 178, "車", "#222526"], [246, 252, "馬", "#9d2d27"], [244, 326, "砲", "#222526"]];
      for (const [cx, cy, ch, col] of pieces) {
        g.fillStyle = "#d0cdc4";
        g.beginPath(); g.arc(cx, cy, 26, 0, Math.PI * 2); g.fill();
        g.strokeStyle = col;
        g.lineWidth = 1.8;
        g.stroke();
        g.fillStyle = col;
        g.font = 'bold 30px "Noto Serif TC","PingFang HK",serif';
        g.textAlign = "center";
        g.textBaseline = "middle";
        g.fillText(ch, cx, cy + 2);
      }
      g.fillStyle = "#2b2f30";
      g.font = 'bold 20px "Noto Serif TC",serif';
      g.textAlign = "center";
      g.fillText("楚河", sideVariant ? 215 : 108, 134);
    }, false);
  }

  // Heritage bronze fishing-junk relief frieze texture (Ref 09)
  function reliefWallTex() {
    return makeTex(512, 128, (g, w, h) => {
      const r = rng(909);
      const gr = g.createLinearGradient(0, 0, 0, h);
      gr.addColorStop(0, "#75674c");
      gr.addColorStop(0.5, "#9c8a66");
      gr.addColorStop(1, "#5c503a");
      g.fillStyle = gr;
      g.fillRect(0, 0, w, h);
      // Stylized raised brass/bronze junk sail silhouettes in relief
      for (let i = 0; i < 11; i++) {
        const bx = 28 + i * 44;
        g.fillStyle = i % 2 ? "#c7b284" : "#b39d70";
        g.beginPath();
        g.moveTo(bx - 16, 102); g.lineTo(bx + 18, 102); g.lineTo(bx + 12, 114); g.lineTo(bx - 12, 114);
        g.closePath(); g.fill();
        // Batten sail
        g.beginPath();
        g.moveTo(bx - 2, 98); g.lineTo(bx + 18, 34 + (i % 3) * 8); g.lineTo(bx - 12, 26 + (i % 2) * 10); g.lineTo(bx - 14, 90);
        g.closePath(); g.fill();
        g.strokeStyle = "#483e2b";
        g.lineWidth = 1.6;
        g.stroke();
      }
      for (let i = 0; i < 900; i++) {
        g.fillStyle = i % 2 ? "rgba(255,244,210,0.08)" : "rgba(35,28,18,0.10)";
        g.fillRect(r() * w, r() * h, 2, 2);
      }
    }, false);
  }

  const M = (color, roughness = 0.84, extra = {}) => new T.MeshStandardMaterial({ color, roughness, ...extra });
  const graniteTex = surfaceTex("#c4c4be", "granite", 102);
  const boardwalkTex = surfaceTex("#a87854", "boardwalk", 204);
  const darkTileTex = surfaceTex("#3c4347", "darkTile", 306);
  const fishRoofTex = surfaceTex("#69957d", "corrugatedGreen", 408);
  const seawallTex = surfaceTex("#938f84", "seawall", 510);
  const hullWoodTex = surfaceTex("#824c2c", "timberHull", 612);
  const pinkGraniteTex = surfaceTex("#b69b94", "pinkGranite", 714);
  const playTex = surfaceTex("#1d84ad", "playground", 816);
  const stripeGreenTex = surfaceTex("#217a57", "stripeGreen", 918);
  const stripeBlueTex = surfaceTex("#26649c", "stripeBlue", 920);
  const stripeRedTex = surfaceTex("#b23c32", "stripeRed", 922);

  const m = {
    granite: M("#d0cfc8", 0.90, { map: graniteTex }),
    graniteEdge: M("#b8b7b0", 0.86, { map: graniteTex }),
    seawall: M("#99958b", 0.92, { map: seawallTex }),
    boardwalk: M("#ba8a64", 0.84, { map: boardwalkTex }),
    pinkGranite: M("#c2a8a0", 0.88, { map: pinkGraniteTex }),
    concreteWhite: M("#e7e5dd", 0.84),
    concreteWarm: M("#d8d3c6", 0.86),
    stuccoWhite: M("#f0eee6", 0.86),
    chessFront: M("#ffffff", 0.85, { map: chessWallTex(false) }),
    chessSide: M("#ffffff", 0.85, { map: chessWallTex(true) }),
    reliefFrieze: M("#d8caa4", 0.62, { map: reliefWallTex(), metalness: 0.34 }),
    darkGranite: M("#363a3c", 0.84),
    darkTile: M("#4a5156", 0.80, { map: darkTileTex }),
    fishRoof: M("#75a289", 0.68, { map: fishRoofTex, metalness: 0.20, side: T.DoubleSide }),
    fishConcrete: M("#c8b69c", 0.88),
    steel: M("#b6bec0", 0.34, { metalness: 0.72 }),
    ironDark: M("#2a3130", 0.56, { metalness: 0.42 }),
    bronze: M("#3f3528", 0.48, { metalness: 0.62 }),
    timberWarm: M("#be7b4a", 0.74, { map: hullWoodTex }),
    timberDark: M("#694028", 0.80, { map: hullWoodTex }),
    timberLight: M("#cc986a", 0.76),
    sailWood: M("#c4a17a", 0.72),
    terracotta: M("#9e563f", 0.78),
    courtGreen: M("#3d7d63", 0.90),
    courtLine: M("#ecebe3", 0.88),
    playground: M("#ffffff", 0.92, { map: playTex }),
    whaleBlue: M("#1c83c6", 0.42, { metalness: 0.16 }),
    tensileWhite: M("#f1efe8", 0.68, { side: T.DoubleSide }),
    // Piers & Pontoons (verified in Ref 01, 02, 03, 15, 19, 24)
    pontoonGreen: M("#1f744c", 0.74),
    pontoonDarkGreen: M("#285341", 0.82),
    pontoonRed: M("#c42d2a", 0.66),
    pontoonCrimson: M("#8f2422", 0.68),
    pontoonCream: M("#ece5c9", 0.82),
    pontoonYellow: M("#e2b426", 0.66),
    pontoonBlue: M("#1e6ca8", 0.64),
    pierHullDark: M("#2c3437", 0.88),
    gangwayWood: M("#7b6d5d", 0.88),
    // Harbour Vessels (verified in Ref 05, 11, 16, 18, 28)
    hullWood: M("#875230", 0.76, { map: hullWoodTex }),
    hullDark: M("#2d3233", 0.82),
    hullGreen: M("#286a52", 0.76),
    hullBlue: M("#285b86", 0.74),
    hullRed: M("#94342b", 0.78),
    hullWhite: M("#ebeae4", 0.66),
    trawlerRed: M("#d43c24", 0.62),
    kaitoBlueRoof: M("#2275c9", 0.56),
    kaitoRedTrim: M("#b82a24", 0.64),
    houseYellow: M("#deb028", 0.74),
    houseCream: M("#e6e0cc", 0.80),
    canopyGreen: M("#1d7b57", 0.84, { side: T.DoubleSide }),
    canopyTeal: M("#1e5b59", 0.86, { side: T.DoubleSide }),
    canopyBlue: M("#296b9e", 0.84, { side: T.DoubleSide }),
    canopyStripeG: M("#ffffff", 0.84, { map: stripeGreenTex, side: T.DoubleSide }),
    canopyStripeB: M("#ffffff", 0.84, { map: stripeBlueTex, side: T.DoubleSide }),
    canopyStripeR: M("#ffffff", 0.84, { map: stripeRedTex, side: T.DoubleSide }),
    tireRubber: M("#242728", 0.94),
    lifebuoyOrange: M("#e55a24", 0.68),
    crateYellow: M("#dfbc2e", 0.72),
    crateBlue: M("#2c74b0", 0.72),
    wakeFoam: M("#dce8eb", 0.90, { transparent: true, opacity: 0.42, depthWrite: false }),
    // Vegetation & Glass
    bark: M("#5a4d3f", 0.94),
    foliage1: M("#3a6434", 0.92),
    foliage2: M("#49753c", 0.91),
    foliage3: M("#2f552d", 0.93),
    shrub: M("#4f7c3b", 0.92),
    soil: M("#4a3e31", 0.95),
    glass: M("#4b6c73", 0.24, { metalness: 0.18 }),
    glassWarm: M("#5c7474", 0.28, { metalness: 0.14 }),
    // Emissive Night Materials
    warmLamp: M("#ffe8a6", 0.34, { emissive: "#ffb340", emissiveIntensity: 0.16 }),
    pierTube: M("#eefaff", 0.34, { emissive: "#d4f2ff", emissiveIntensity: 0.12 }),
    lanternRed: M("#d93224", 0.44, { emissive: "#ff4824", emissiveIntensity: 0.25 }),
    navRed: M("#e63928", 0.40, { emissive: "#ff331a", emissiveIntensity: 0.35 }),
    navGreen: M("#2eb85c", 0.40, { emissive: "#28e068", emissiveIntensity: 0.35 }),
    canopyGlow: M("#fff4dd", 0.56, { emissive: "#ffc470", emissiveIntensity: 0.0, side: T.DoubleSide }),
    lampPool: new T.MeshBasicMaterial({
      map: makeTex(128, 128, (g, w, h) => {
        const gr = g.createRadialGradient(w / 2, h / 2, 2, w / 2, h / 2, w / 2);
        gr.addColorStop(0.0, "rgba(255,210,120,0.68)");
        gr.addColorStop(0.45, "rgba(255,180,82,0.28)");
        gr.addColorStop(1.0, "rgba(255,160,60,0.0)");
        g.fillStyle = gr;
        g.fillRect(0, 0, w, h);
      }, false),
      transparent: true,
      depthWrite: false,
      blending: T.AdditiveBlending,
    }),
  };

  hk.glass("ab_cabin_glass", m.glass, 0.44, 14, 1.35);
  hk.glass("ab_warm_glass", m.glassWarm, 0.36, 12, 1.25);
  hk.satin(m.steel, 0.56);
  hk.satin(m.bronze, 0.38);
  hk.masonry(m.granite, 0.80, 0.80, 0);
  hk.masonry(m.seawall, 1.20, 0.55, 1);

  const cube = new T.BoxGeometry(1, 1, 1);
  const cyl = new T.CylinderGeometry(1, 1, 1, map ? 7 : 12);
  const cone = new T.ConeGeometry(1, 1, map ? 6 : 10);
  const crownGeo = new T.IcosahedronGeometry(1, map ? 0 : 1);
  const torusGeo = new T.TorusGeometry(1, 0.38, map ? 5 : 8, map ? 8 : 14);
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

  function box(g, mat, x, y, z, w, h, d, rot = 0) {
    if (Math.min(w, h, d) > 0.001) inst(g, cube, mat, v(x, y, z), v(w, h, d), rot);
  }
  function cylinder(g, mat, x, y, z, r, h, rot = 0) {
    if (r > 0.001 && h > 0.001) inst(g, cyl, mat, v(x, y, z), v(r, h, r), rot);
  }
  function beam(g, mat, a, b, w, d = w, geo = cube) {
    const dir = b.clone().sub(a);
    const len = dir.length();
    if (len > 0.002) {
      const q = new T.Quaternion().setFromUnitVectors(up, dir.divideScalar(len));
      inst(g, geo, mat, a.clone().lerp(b, 0.5), v(w, len, d), q);
    }
  }
  function tire(g, x, y, z, r = 0.30, rotY = 0) {
    inst(g, torusGeo, m.tireRubber, v(x, y, z), v(r, r, r), [0, rotY, 0]);
  }
  function mesh(g, geo, mat, cast = true) {
    const o = new T.Mesh(geo, mat);
    o.castShadow = cast && !map && !mat.transparent;
    o.receiveShadow = !map;
    g.add(o);
    return o;
  }

  function quad(g, mat, pts, uvScale = 0.35, customUv = null) {
    const key = `${g.id}:${mat.id}`;
    if (!quads.has(key)) quads.set(key, { g, mat, xyz: [], uv: [] });
    const q = quads.get(key);
    const order = pts.length === 3 ? [0, 1, 2] : [0, 1, 2, 0, 2, 3];
    for (const i of order) {
      const p = pts[i];
      q.xyz.push(p.x, p.y, p.z);
      if (customUv) q.uv.push(customUv[i][0], customUv[i][1]);
      else q.uv.push(p.x * uvScale, p.z * uvScale + p.y * uvScale);
    }
  }

  function poly(g, mat, outline, y, uvScale = 0.22, flip = false) {
    const pts2 = outline.map(([x, z]) => new T.Vector2(x, z));
    for (const tri of T.ShapeUtils.triangulateShape(pts2, [])) {
      const arr = tri.map(i => v(pts2[i].x, y, pts2[i].y));
      // Ensure upward normal (+Y) unless flip
      const n = arr[1].clone().sub(arr[0]).cross(arr[2].clone().sub(arr[0]));
      if ((!flip && n.y < 0) || (flip && n.y > 0)) arr.reverse();
      quad(g, mat, arr, uvScale, arr.map(p => [p.x * uvScale, p.z * uvScale]));
    }
  }

  function prism(g, mat, outline, y0, y1, topMat = mat, uvScale = 0.22) {
    poly(g, topMat, outline, y1, uvScale, false);
    poly(g, mat, outline, y0, uvScale, true);
    const cw = T.ShapeUtils.isClockWise(outline.map(([x, z]) => new T.Vector2(x, z)));
    for (let i = 0; i < outline.length; i++) {
      const [x0, z0] = outline[i];
      const [x1, z1] = outline[(i + 1) % outline.length];
      const pts = cw
        ? [v(x0, y0, z0), v(x1, y0, z1), v(x1, y1, z1), v(x0, y1, z0)]
        : [v(x1, y0, z1), v(x0, y0, z0), v(x0, y1, z0), v(x1, y1, z1)];
      const len = Math.hypot(x1 - x0, z1 - z0);
      const h = y1 - y0;
      quad(g, mat, pts, uvScale, [[0, 0], [len * uvScale, 0], [len * uvScale, h * uvScale], [0, h * uvScale]]);
    }
  }

  // Bilingual canvas signboard helper (only crisp verified permanent Hong Kong signage)
  function sign(g, lines, x, y, z, w, h, {
    rotY = 0, bg = "#f4f2ea", ink = "#1e2a36", border = null, accent = null, doubleSide = true,
  } = {}) {
    if (map) return null;
    const key = JSON.stringify([lines, w.toFixed(2), h.toFixed(2), bg, ink, border, accent]);
    if (!signCache.has(key)) {
      const W = Math.round(clamp((w / h) * 160, 256, 1024));
      const H = 200;
      const tex = makeTex(W, H, (c, width, height) => {
        c.fillStyle = bg;
        c.fillRect(0, 0, width, height);
        if (accent) {
          c.fillStyle = accent.color;
          c.fillRect(0, height * accent.y0, width, height * accent.h);
        }
        if (border) {
          c.strokeStyle = border;
          c.lineWidth = 8;
          c.strokeRect(4, 4, width - 8, height - 8);
        }
        c.textAlign = "center";
        c.textBaseline = "middle";
        const arr = Array.isArray(lines) ? lines : [{ text: lines }];
        arr.forEach((item, idx) => {
          const obj = typeof item === "string" ? { text: item } : item;
          const frac = obj.y ?? (idx + 0.5) / arr.length;
          const sz = Math.round(height * (obj.size ?? (arr.length === 1 ? 0.44 : 0.28)));
          c.fillStyle = obj.color ?? ink;
          c.font = `${obj.weight ?? "bold"} ${sz}px "Noto Sans TC","PingFang HK","Helvetica Neue",sans-serif`;
          c.fillText(obj.text, width * (obj.x ?? 0.5), height * frac, width * 0.92);
        });
      }, false);
      signCache.set(key, new T.MeshStandardMaterial({
        map: tex,
        roughness: 0.62,
        side: doubleSide ? T.DoubleSide : T.FrontSide,
      }));
    }
    const o = new T.Mesh(new T.PlaneGeometry(w, h), signCache.get(key));
    o.position.set(x, y, z);
    o.rotation.y = rotY;
    g.add(o);
    return o;
  }

  // Lush Cantonese Chinese Banyan & waterfront shade trees (OSM & orthophoto verified locations)
  function addTree(x, z, r = 4.2, h = 8.2, seed = 1) {
    const rd = rng(seed);
    const trunkH = h * 0.42;
    cylinder(treeGroup, m.bark, x, QUAY_Y + trunkH * 0.5, z, r * 0.085, trunkH);
    const mats = [m.foliage1, m.foliage2, m.foliage3];
    const puffs = map ? 3 : 6;
    for (let i = 0; i < puffs; i++) {
      const ang = (i / puffs) * Math.PI * 2 + rd() * 0.6;
      const dist = i === 0 ? 0 : r * (0.28 + rd() * 0.34);
      const pr = r * (i === 0 ? 0.68 : 0.45 + rd() * 0.24);
      const py = QUAY_Y + trunkH + pr * (0.52 + rd() * 0.35);
      inst(treeGroup, crownGeo, mats[i % 3], v(x + Math.cos(ang) * dist, py, z + Math.sin(ang) * dist), v(pr * 1.15, pr * 0.78, pr * 1.08), rd() * 3);
    }
  }

  // =========================================================================
  // 1) GRANITE SEAWALL & ABERDEEN PROMENADE GROUND SLAB (OSM way/51801673 & 1046799722)
  // =========================================================================
  // Straight seawall runs x = -136..+112 at z = 0.0 (with recessed landing steps slot at x = +48..+57),
  // then curves gracefully seaward along real OSM coastline: (112,0) -> (118,2.9) -> (124,7.2) -> (138,19.0)
  const promOutline = [
    [-136, -34], [-104, -36], [-101, -41.5], [-81, -41.5], [-79, -39],
    [-18, -39.5], [16, -38.8], [48, -32.5], [88, -29.5], [108, -28],
    [138, -24], [140, 18.5], [124, 7.2], [118.3, 2.9], [111.5, 0.0],
    [57.2, 0.0], [57.2, -2.6], [47.8, -2.6], [47.8, 0.0],
    [-136, 0.0],
  ];
  prism(seawallGroup, m.seawall, promOutline, -1.2, QUAY_Y - 0.18, m.granite, 0.24);
  // Crisp top granite deck surface
  poly(groundGroup, m.granite, promOutline, QUAY_Y, 0.22);

  // Subtle recessed dark-granite tactile strip & angled granite seawall coping blocks (Ref 09 & Ref 27)
  // Along straight seawall segments (leaving openings at the 3 West Pontoons, Landing Steps, and Tsui Wah Pier)
  const copingSegs = [
    [-96.2, -94.0], [-90.2, -83.6], [-79.2, -74.6],
    [-70.4, 47.6], [57.4, 108.4],
  ];
  for (const [x0, x1] of copingSegs) {
    const cx = (x0 + x1) * 0.5, len = x1 - x0;
    box(seawallGroup, m.graniteEdge, cx, QUAY_Y + 0.16, -0.34, len, 0.32, 0.68);
    // Brushed stainless steel waterfront handrail with posts (Ref 09 & Ref 27)
    box(seawallGroup, m.steel, cx, QUAY_Y + 1.06, -0.42, len, 0.065, 0.075);
    if (!map) {
      box(seawallGroup, m.steel, cx, QUAY_Y + 0.64, -0.42, len, 0.032, 0.032);
      const count = Math.max(2, Math.round(len / 2.2));
      for (let i = 0; i <= count; i++) {
        const px = mix(x0 + 0.15, x1 - 0.15, i / count);
        box(seawallGroup, m.steel, px, QUAY_Y + 0.68, -0.42, 0.05, 0.78, 0.05);
        if (i < count) {
          const nx = mix(x0 + 0.15, x1 - 0.15, (i + 1) / count);
          beam(seawallGroup, m.steel, v(px, QUAY_Y + 0.34, -0.42), v(nx, QUAY_Y + 1.02, -0.42), 0.025, 0.025);
        }
      }
    }
  }
  // Curved east seawall coping & handrail (x = 115..139 following OSM bend)
  const eastCurve = [[115.6, 1.8], [118.3, 2.9], [124.0, 7.2], [139.0, 18.2]];
  for (let i = 0; i < eastCurve.length - 1; i++) {
    const [ax, az] = eastCurve[i], [bx, bz] = eastCurve[i + 1];
    const len = Math.hypot(bx - ax, bz - az), ang = -Math.atan2(bz - az, bx - ax);
    const mx = (ax + bx) * 0.5, mz = (az + bz) * 0.5;
    box(seawallGroup, m.graniteEdge, mx, QUAY_Y + 0.16, mz - 0.25, len, 0.32, 0.66, ang);
    box(seawallGroup, m.steel, mx, QUAY_Y + 1.06, mz - 0.32, len, 0.065, 0.075, ang);
  }

  // Granite Landing Steps (登岸梯級, x = +47.8..+57.2, z = -2.6..+0.0, Ref 05)
  // Open stepped treads descending cleanly to water with stepped black rubber edge fenders (NOT a flat blocking wall!)
  const stepN = 9;
  for (let i = 0; i < stepN; i++) {
    const t = i / (stepN - 1);
    const sy = mix(QUAY_Y - 0.12, WATER_Y + 0.14, t);
    const sx = mix(48.3, 56.4, t);
    box(pierGroup, m.graniteEdge, sx, sy * 0.5, -1.25, 1.15, sy + 0.4, 2.55);
    // Stepped black rubber edge bumper pads hugging each step lip (Ref 05)
    box(pierGroup, m.tireRubber, sx, sy - 0.18, 0.06, 1.02, 0.36, 0.18);
  }
  // Stainless steel handrail down the landing steps
  beam(pierGroup, m.steel, v(48.2, QUAY_Y + 0.95, -2.35), v(56.6, WATER_Y + 1.05, -2.35), 0.055, 0.055);
  cylinder(pierGroup, m.ironDark, 46.8, QUAY_Y + 0.34, -0.95, 0.22, 0.68);
  cylinder(pierGroup, m.ironDark, 58.2, QUAY_Y + 0.34, -0.95, 0.22, 0.68);
  // Brown heritage signpost at top of landing steps (verified in Ref 05: "Sightseeing Sampan 觀光舢舨")
  box(pierGroup, m.timberDark, 46.2, QUAY_Y + 1.25, -1.55, 0.14, 2.5, 0.14);
  sign(pierGroup, [{ text: "觀光舢舨", size: 0.36 }, { text: "Sightseeing Sampan", size: 0.24 }],
    46.2, QUAY_Y + 2.15, -1.46, 1.25, 0.46, { bg: "#5a3d2a", ink: "#f6efe2", border: "#b89b72" });

  // Warm timber boardwalk zone around Viewing Deck & Chess Pavilion (Ref 21 & Ref 08)
  box(groundGroup, m.boardwalk, 8.0, QUAY_Y + 0.035, -11.5, 58.0, 0.07, 21.0);

  // =========================================================================
  // 2) PROMENADE TREES (OSM nodes & LandsD orthophoto verified canopy clusters)
  // =========================================================================
  const treeList = [
    [-75, -15, 5.4, 9.5, 11], [-66, -24, 5.8, 10.2, 12], [-58, -11.5, 4.6, 8.8, 13],
    [-54, -22, 5.2, 9.4, 14], [-44, -28, 4.9, 9.0, 15], [-34, -20, 4.5, 8.4, 16],
    [-25, -26, 4.8, 8.8, 17], [15, -26, 4.4, 8.2, 18], [22, -28, 4.8, 9.0, 19],
    [40, -19, 5.8, 10.6, 20], [49, -22, 5.4, 9.8, 21], [56, -24, 5.0, 9.2, 22],
    [94, -21, 4.8, 9.0, 23], [103, -22, 4.6, 8.6, 24], [126, -10, 5.2, 9.6, 25],
    [133, -2, 4.8, 8.8, 26],
  ];
  for (const [tx, tz, tr, th, sd] of treeList) addTree(tx, tz, tr, th, sd);

  // Shared context kit passed to sub-modules
  const k = {
    T, map, connected, WATER_Y, QUAY_Y,
    archGroup, pierGroup, groundGroup, seawallGroup, treeGroup, boatGroup, waterGroup, nightGroup,
    m, v, up, clamp, mix, rng,
    cube, cyl, cone, crownGeo, torusGeo,
    inst, box, cylinder, beam, tire, mesh, quad, poly, prism, sign,
  };

  if (window.buildAberdeenPromenade) window.buildAberdeenPromenade(k);
  if (window.buildAberdeenFleet) window.buildAberdeenFleet(k);
  if (!map && window.buildAberdeenCloseDetails) window.buildAberdeenCloseDetails(k);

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

  // Planar reflective harbour water in single-model studio viewer ONLY (map uses MapLibre basemap water)
  let waterRef = null;
  if (!map && !connected && window.taiOReflectiveWater) {
    waterRef = window.taiOReflectiveWater(T, waterGroup, WATER_Y, 306, 128, {
      center: [2, 46],
      shoreline: true,
      reflectionStrength: 0.95,
      bodyTint: "#74b0ab",
      rippleStrength: 0.82,
    });
  }

  // 9 calibrated viewer camera views matching landmark.json
  const day = [1.0, 1.0, 1.0];
  const warm = [1.05, 0.98, 0.90];
  const soft = [0.92, 0.96, 1.00];
  const nightScale = [0.22, 0.20, 0.34];

  root.userData.detailViews = {
    orbit: {
      target: [2, 5.2, 10],
      theta: 0.42,
      phi: 1.06,
      span: 132,
      frameWidth: 252,
      lightScale: day,
      mobile: { target: [2, 5.2, 10], theta: 0.40, phi: 1.02, span: 168, frameWidth: 205 },
    },
    pontoons: {
      target: [-84, 4.4, 12],
      theta: 0.54,
      phi: 1.32,
      distance: 44,
      fieldOfView: 48,
      lightScale: warm,
      mobile: { distance: 52, fieldOfView: 54 },
    },
    deck: {
      target: [0, 6.4, -14],
      theta: 0.34,
      phi: 1.38,
      distance: 34,
      fieldOfView: 50,
      lightScale: day,
      mobile: { distance: 40, fieldOfView: 56 },
    },
    chess: {
      target: [31.5, 4.5, -16.5],
      theta: -0.58,
      phi: 1.46,
      distance: 18.5,
      fieldOfView: 52,
      lightScale: warm,
      mobile: { distance: 22, fieldOfView: 58 },
    },
    fisherman: {
      target: [84.5, 3.6, -10.5],
      theta: 0.42,
      phi: 1.44,
      distance: 16.5,
      fieldOfView: 52,
      lightScale: day,
      mobile: { distance: 20, fieldOfView: 58 },
    },
    tsuiwah: {
      target: [110, 4.8, 12],
      theta: -0.56,
      phi: 1.34,
      distance: 40,
      fieldOfView: 48,
      lightScale: day,
      mobile: { distance: 46, fieldOfView: 54 },
    },
    fleet: {
      target: [-32, 4.0, 38],
      theta: 0.64,
      phi: 1.34,
      distance: 66,
      fieldOfView: 50,
      lightScale: soft,
      mobile: { distance: 78, fieldOfView: 56 },
    },
    aerial: {
      target: [0, 3.5, 14],
      theta: 0.14,
      phi: 0.36,
      span: 215,
      frameWidth: 315,
      lightScale: soft,
      mobile: { span: 265, frameWidth: 255 },
    },
    night: {
      target: [12, 4.6, 10],
      theta: 0.60,
      phi: 1.36,
      distance: 78,
      fieldOfView: 50,
      lightScale: nightScale,
      exposure: 1.28,
      mobile: { distance: 92, fieldOfView: 56 },
    },
  };

  root.userData.mapDatum = -QUAY_Y;
  root.userData.setPreviewView = id => {
    const isNight = id === "night";
    nightGroup.visible = !map && isNight;
    hk.strength.value = isNight ? 0.14 : 1.0;
    m.warmLamp.emissiveIntensity = isNight ? 2.6 : 0.16;
    m.pierTube.emissiveIntensity = isNight ? 2.2 : 0.12;
    m.lanternRed.emissiveIntensity = isNight ? 2.2 : 0.25;
    m.navRed.emissiveIntensity = isNight ? 2.2 : 0.35;
    m.navGreen.emissiveIntensity = isNight ? 2.2 : 0.35;
    m.canopyGlow.emissiveIntensity = isNight ? 1.05 : 0.0;
    m.glass.emissive.setHex(isNight ? 0x62451c : 0x000000);
    m.glassWarm.emissive.setHex(isNight ? 0x986926 : 0x000000);
    if (waterRef) waterRef.setLevel(WATER_Y, isNight);
  };
  root.userData.setPreviewView("orbit");
  hk.finish();
  return root;
};
