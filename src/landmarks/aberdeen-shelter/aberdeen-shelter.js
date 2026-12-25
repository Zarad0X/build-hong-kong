// Aberdeen Typhoon Shelter & Aberdeen Promenade (香港仔避風塘與香港仔海濱公園)
// Origin: [114.15320, 22.24739], heading 9.9°:
//   +X = 99.9° ESE along Aberdeen Promenade granite seawall
//   +Z = 189.9° SSW seaward into Aberdeen Typhoon Shelter channel toward Ap Lei Chau
//   -Z = 9.9° NNE landward across Aberdeen Promenade gardens toward Aberdeen Praya Road
window.buildAberdeenShelter = (detail = "studio") => {
  const T = window.THREE;
  const map = detail === "map";
  const root = new T.Group();
  const hk = window.makeHKFinishes(root, detail);
  const connected = hk.atlas;
  const P = window.HK_PROPS;

  const WATER_Y = 0.0;
  const QUAY_Y = 2.2; // Aberdeen Promenade granite deck elevation above harbour water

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

  // Lightweight map-tier textures (close-surfaces.js upgrades every major material with metric shaders & 1024px maps!)
  function mapTex(base, mode, seed = 101) {
    return makeTex(map ? 128 : 256, map ? 128 : 256, (g, w, h) => {
      const r = rng(seed);
      g.fillStyle = base;
      g.fillRect(0, 0, w, h);
      if (mode === "granite") {
        const rows = 8, cols = 4, rh = h / rows, cw = w / cols;
        for (let j = 0; j < rows; j++) {
          for (let i = -1; i <= cols; i++) {
            const x = (i + (j % 2) * 0.5) * cw;
            const d = Math.round((r() - 0.5) * 24);
            g.fillStyle = `rgb(${144 + d},${144 + d},${139 + d})`;
            g.fillRect(x + 1.5, j * rh + 1.5, cw - 3, rh - 3);
          }
        }
      } else if (mode === "boardwalk") {
        const rows = 16, rh = h / rows;
        for (let j = 0; j < rows; j++) {
          const d = Math.round((r() - 0.5) * 20);
          g.fillStyle = `rgb(${124 + d},${102 + Math.round(d * 0.8)},${84 + Math.round(d * 0.6)})`;
          g.fillRect(0, j * rh + 1, w, rh - 1.5);
          g.fillStyle = "rgba(38,26,18,0.42)";
          g.fillRect(0, j * rh, w, 1.5);
        }
      } else if (mode === "darkTile") {
        const cols = 16, cw = w / cols;
        for (let i = 0; i < cols; i++) {
          const x = i * cw;
          const gr = g.createLinearGradient(x, 0, x + cw, 0);
          gr.addColorStop(0.0, "#23282b");
          gr.addColorStop(0.38, "#474e54");
          gr.addColorStop(0.64, "#596166");
          gr.addColorStop(1.0, "#1d2124");
          g.fillStyle = gr;
          g.fillRect(x, 0, cw, h);
        }
      } else if (mode === "corrugatedGreen") {
        const cols = 20, cw = w / cols;
        for (let i = 0; i < cols; i++) {
          const x = i * cw;
          const gr = g.createLinearGradient(x, 0, x + cw, 0);
          gr.addColorStop(0.0, "#46705c");
          gr.addColorStop(0.45, "#6f9c84");
          gr.addColorStop(1.0, "#3d6552");
          g.fillStyle = gr;
          g.fillRect(x, 0, cw, h);
        }
      } else if (mode === "seawall") {
        const rows = 8, cols = 5, rh = h / rows, cw = w / cols;
        for (let j = 0; j < rows; j++) {
          const wet = j > 4 ? (j - 4) * 18 : 0;
          for (let i = -1; i <= cols; i++) {
            const x = (i + (j % 2) * 0.5) * cw;
            const d = Math.round((r() - 0.5) * 20);
            g.fillStyle = `rgb(${132 + d - wet},${128 + d - wet},${118 + d - Math.round(wet * 0.7)})`;
            g.fillRect(x + 1.4, j * rh + 1.4, cw - 2.8, rh - 2.8);
          }
        }
      } else if (mode === "pinkGranite") {
        const cols = 6, rows = 6, cw = w / cols, rh = h / rows;
        for (let j = 0; j < rows; j++) {
          for (let i = 0; i < cols; i++) {
            const d = Math.round((r() - 0.5) * 14);
            g.fillStyle = `rgb(${178 + d},${158 + d},${152 + d})`;
            g.fillRect(i * cw + 1, j * rh + 1, cw - 2, rh - 2);
          }
        }
      } else if (mode === "playground") {
        g.fillStyle = "#1c7da6";
        g.fillRect(0, 0, w, h);
        g.strokeStyle = "#e6d88a";
        g.lineWidth = 14;
        for (const y0 of [68, 178]) {
          g.beginPath();
          for (let x = 0; x <= w; x += 8) g.lineTo(x, y0 + Math.sin((x * Math.PI * 2) / w) * 18);
          g.stroke();
        }
        g.fillStyle = "#48b095";
        g.beginPath(); g.arc(82, 122, 24, 0, Math.PI * 2); g.fill();
        g.fillStyle = "#df8a2d";
        g.fillRect(w * 0.56, h * 0.34, w * 0.32, h * 0.32);
      } else if (mode === "stripeGreen" || mode === "stripeBlue" || mode === "stripeRed") {
        const col = mode === "stripeGreen" ? "#217452" : mode === "stripeBlue" ? "#255e94" : "#a8382f";
        for (let i = 0; i < 8; i++) {
          g.fillStyle = i % 2 === 0 ? col : "#dedad0";
          g.fillRect(i * (w / 8), 0, w / 8, h);
        }
      }
      const dots = map ? 120 : 600;
      for (let i = 0; i < dots; i++) {
        g.fillStyle = i % 2 ? "rgba(255,250,240,0.06)" : "rgba(24,26,24,0.08)";
        g.fillRect(r() * w, r() * h, 1 + r() * 2, 1 + r() * 2);
      }
    });
  }

  // Heritage bronze fishing-junk relief frieze texture (Ref 10)
  function reliefWallTex() {
    return makeTex(512, 128, (g, w, h) => {
      const r = rng(909);
      const gr = g.createLinearGradient(0, 0, 0, h);
      gr.addColorStop(0, "#63563e");
      gr.addColorStop(0.5, "#92805c");
      gr.addColorStop(1, "#4c412d");
      g.fillStyle = gr;
      g.fillRect(0, 0, w, h);
      for (let i = 0; i < 12; i++) {
        const bx = 24 + i * 42;
        g.fillStyle = i % 2 ? "#c2ac7c" : "#aa9466";
        g.beginPath();
        g.moveTo(bx - 16, 102); g.lineTo(bx + 18, 102); g.lineTo(bx + 12, 114); g.lineTo(bx - 12, 114);
        g.closePath(); g.fill();
        g.beginPath();
        g.moveTo(bx - 2, 98); g.lineTo(bx + 18, 32 + (i % 3) * 8); g.lineTo(bx - 12, 24 + (i % 2) * 10); g.lineTo(bx - 14, 90);
        g.closePath(); g.fill();
        g.strokeStyle = "#3f3522"; g.lineWidth = 1.6; g.stroke();
      }
      for (let i = 0; i < 700; i++) {
        g.fillStyle = i % 2 ? "rgba(255,244,210,0.08)" : "rgba(35,28,18,0.10)";
        g.fillRect(r() * w, r() * h, 2, 2);
      }
    }, false);
  }

  const M = (color, roughness = 0.84, extra = {}) => new T.MeshStandardMaterial({ color, roughness, ...extra });
  const graniteTex = mapTex("#8f8e86", "granite", 102);
  const boardwalkTex = mapTex("#7c6652", "boardwalk", 204);
  const darkTileTex = mapTex("#3a4145", "darkTile", 306);
  const fishRoofTex = mapTex("#638f77", "corrugatedGreen", 408);
  const seawallTex = mapTex("#827e74", "seawall", 510);
  const pinkGraniteTex = mapTex("#b49e98", "pinkGranite", 714);
  const playTex = mapTex("#1c7da6", "playground", 816);
  const stripeGreenTex = mapTex("#217452", "stripeGreen", 918);
  const stripeBlueTex = mapTex("#255e94", "stripeBlue", 920);
  const stripeRedTex = mapTex("#a8382f", "stripeRed", 922);

  const m = {
    granite: M("#94938b", 0.90, { map: graniteTex }),
    graniteEdge: M("#9c9b93", 0.86, { map: graniteTex }),
    tactileBand: M("#36312d", 0.90),
    seawall: M("#848076", 0.92, { map: seawallTex }),
    boardwalk: M("#846c57", 0.86, { map: boardwalkTex }),
    pinkGranite: M("#b6a29c", 0.84, { map: pinkGraniteTex }),
    concreteWhite: M("#dad8cf", 0.86),
    concreteWarm: M("#c8c2b6", 0.88),
    stuccoWhite: M("#e2dfd6", 0.86),
    reliefFrieze: M("#d0c29c", 0.58, { map: reliefWallTex(), metalness: 0.38 }),
    darkGranite: M("#363b40", 0.82),
    darkTile: M("#42494e", 0.64, { map: darkTileTex }),
    fishRoof: M("#69957c", 0.70, { map: fishRoofTex, metalness: 0.20, side: T.DoubleSide }),
    fishConcrete: M("#c2ac91", 0.88),
    steel: M("#c6cdd0", 0.26, { metalness: 0.82 }),
    ironDark: M("#2a3030", 0.56, { metalness: 0.42 }),
    bronze: M("#3d3326", 0.40, { metalness: 0.68 }),
    timberWarm: M("#9a6c48", 0.78),
    timberDark: M("#5e3d28", 0.82),
    timberLight: M("#b28b68", 0.78),
    sailWood: M("#b4b8ba", 0.48, { metalness: 0.46 }),
    terracotta: M("#944e38", 0.80),
    courtGreen: M("#3c745b", 0.90),
    courtLine: M("#dcdbd3", 0.88),
    playground: M("#ffffff", 0.92, { map: playTex }),
    whaleBlue: M("#1a7ec0", 0.42, { metalness: 0.18 }),
    tensileWhite: M("#eceae2", 0.64, { side: T.DoubleSide }),
    // Piers & Pontoons
    pontoonGreen: M("#216c48", 0.78),
    pontoonDarkGreen: M("#2c4239", 0.86),
    pontoonRed: M("#b82c29", 0.68),
    pontoonCrimson: M("#882321", 0.70),
    pontoonCream: M("#dfd7bc", 0.84),
    pontoonYellow: M("#d4a828", 0.68),
    pontoonBlue: M("#1f649a", 0.66),
    pierHullDark: M("#282f32", 0.88),
    gangwayWood: M("#726456", 0.90),
    // Harbour Vessels (close-surfaces.js installs rich 1024px UV hull & weathered marine textures!)
    hullWood: M("#7d4d2f", 0.78),
    hullTrawlerWood: M("#74462a", 0.78),
    hullTrawlerDark: M("#283130", 0.80),
    hullSampanWood: M("#845434", 0.78),
    hullSampanPaint: M("#72543a", 0.80),
    hullKaitoWood: M("#744428", 0.76),
    hullDark: M("#2a2f30", 0.82),
    hullGreen: M("#266049", 0.78),
    hullBlue: M("#255278", 0.76),
    hullRed: M("#8d332a", 0.78),
    hullWhite: M("#cccac2", 0.76),
    trawlerRed: M("#c43a24", 0.66),
    kaitoBlueRoof: M("#1e6ec0", 0.56, { side: T.DoubleSide }),
    kaitoRedTrim: M("#b02b24", 0.66),
    houseYellow: M("#cda126", 0.78),
    houseCream: M("#d5ceb8", 0.82),
    canopyGreen: M("#237050", 0.86, { side: T.DoubleSide }),
    canopyTeal: M("#2d5856", 0.86, { side: T.DoubleSide }),
    canopyBlue: M("#2a6494", 0.86, { side: T.DoubleSide }),
    canopyStripeG: M("#ffffff", 0.86, { map: stripeGreenTex, side: T.DoubleSide }),
    canopyStripeB: M("#ffffff", 0.86, { map: stripeBlueTex, side: T.DoubleSide }),
    canopyStripeR: M("#ffffff", 0.86, { map: stripeRedTex, side: T.DoubleSide }),
    tireRubber: M("#232627", 0.94),
    ropeTan: M("#b2986e", 0.92),
    netDark: M("#2c352b", 0.94),
    tarpBlue: M("#2b567a", 0.86, { side: T.DoubleSide }),
    tarpGreen: M("#2d5f44", 0.86, { side: T.DoubleSide }),
    rustMetal: M("#6c4430", 0.88, { metalness: 0.35 }),
    lifebuoyOrange: M("#db5624", 0.70),
    crateYellow: M("#d4b22a", 0.76),
    crateBlue: M("#2a6aa2", 0.76),
    crateRed: M("#b0382c", 0.76),
    soil: M("#56493c", 0.96),
    wakeFoam: M("#dce8eb", 0.90, { transparent: true, opacity: 0.42, depthWrite: false, side: T.DoubleSide }),
    // Deep dark tinted architectural/vessel glass (NO skyscraper reflection stickers!)
    glass: M("#1c2a32", 0.16, { metalness: 0.24 }),
    glassWarm: M("#24333a", 0.20, { metalness: 0.20 }),
    // Emissive Night Materials
    warmLamp: M("#ffe8a6", 0.34, { emissive: "#ffb340", emissiveIntensity: 0.16 }),
    pierTube: M("#eefaff", 0.34, { emissive: "#d4f2ff", emissiveIntensity: 0.12 }),
    lanternRed: M("#d93224", 0.44, { emissive: "#ff4824", emissiveIntensity: 0.25 }),
    navRed: M("#e63928", 0.40, { emissive: "#ff331a", emissiveIntensity: 0.35 }),
    navGreen: M("#2eb85c", 0.40, { emissive: "#28e068", emissiveIntensity: 0.35 }),
    canopyGlow: M("#eeece4", 0.54, { emissive: "#ffc470", emissiveIntensity: 0.0, side: T.DoubleSide }),
    lampPool: new T.MeshBasicMaterial({
      map: makeTex(128, 128, (g, w, h) => {
        const gr = g.createRadialGradient(w / 2, h / 2, 2, w / 2, h / 2, w / 2);
        gr.addColorStop(0.0, "rgba(255,214,126,0.78)");
        gr.addColorStop(0.45, "rgba(255,182,84,0.34)");
        gr.addColorStop(1.0, "rgba(255,160,60,0.0)");
        g.fillStyle = gr;
        g.fillRect(0, 0, w, h);
      }, false),
      transparent: true,
      depthWrite: false,
      blending: T.AdditiveBlending,
    }),
  };

  const cube = new T.BoxGeometry(1, 1, 1);
  const cyl = new T.CylinderGeometry(1, 1, 1, map ? 6 : 12);
  const cone = new T.ConeGeometry(1, 1, map ? 6 : 9);
  const torusGeo = new T.TorusGeometry(1, 0.42, map ? 4 : 6, map ? 6 : 8);
  const ringGeo = new T.TorusGeometry(1, 0.28, 5, 10);
  const floatGeo = new T.SphereGeometry(1, 5, 4);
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
  function tire(g, x, y, z, r = 0.28, rotY = 0, tiltX = 0) {
    inst(g, torusGeo, m.tireRubber, v(x, y, z), v(r, r, r), [tiltX, rotY, 0]);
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

  function poly(g, mat, outline, y, uvScale = 0.25, flip = false) {
    const pts2 = outline.map(([x, z]) => new T.Vector2(x, z));
    for (const tri of T.ShapeUtils.triangulateShape(pts2, [])) {
      const arr = tri.map(i => v(pts2[i].x, y, pts2[i].y));
      const n = arr[1].clone().sub(arr[0]).cross(arr[2].clone().sub(arr[0]));
      if ((!flip && n.y < 0) || (flip && n.y > 0)) arr.reverse();
      quad(g, mat, arr, uvScale, arr.map(p => [p.x * uvScale, p.z * uvScale]));
    }
  }

  function prism(g, mat, outline, y0, y1, topMat = mat, uvScale = 0.24) {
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

  // Helper: place a textured plane (optional back-to-back non-mirrored rear face!)
  function board(g, mat, x, y, z, w, h, rotY = 0, doubleSide = true) {
    if (map || !mat) return null;
    const geo = new T.PlaneGeometry(w, h);
    const o = new T.Mesh(geo, mat);
    o.position.set(x, y, z);
    o.rotation.y = rotY;
    g.add(o);
    if (doubleSide) {
      const b = new T.Mesh(geo, mat);
      const off = 0.025;
      b.position.set(x - Math.sin(rotY) * off, y, z - Math.cos(rotY) * off);
      b.rotation.y = rotY + Math.PI;
      g.add(b);
    }
    return o;
  }

  // Bilingual canvas signboard helper (STRICTLY photo-verified permanent Hong Kong signage ONLY!)
  function sign(g, lines, x, y, z, w, h, {
    rotY = 0, bg = "#f2f0e8", ink = "#1e2a36", border = null, accent = null, doubleSide = true,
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
      signCache.set(key, new T.MeshStandardMaterial({ map: tex, roughness: 0.64, side: T.FrontSide }));
    }
    return board(g, signCache.get(key), x, y, z, w, h, rotY, doubleSide);
  }

  // Upgrade close-tier surfaces & shaders BEFORE building geometry so all meshes receive upgraded materials!
  const k = {
    T, map, detail, connected, hk, P, WATER_Y, QUAY_Y,
    archGroup, pierGroup, groundGroup, seawallGroup, treeGroup, boatGroup, waterGroup, nightGroup,
    m, v, up, clamp, mix, rng, makeTex,
    cube, cyl, cone, torusGeo, ringGeo, floatGeo,
    inst, box, cylinder, beam, tire, mesh, quad, poly, prism, board, sign,
  };
  if (!map && window.buildAberdeenCloseSurfaces) window.buildAberdeenCloseSurfaces(k);

  // =========================================================================
  // 1) PROMENADE DECK & SHORELINE-ONLY STONE SEAWALL (F17: NO north/end brick cliffs!)
  // =========================================================================
  const promOutline = [
    [-136, -34], [-104, -36], [-101, -41.5], [-81, -41.5], [-79, -39],
    [-18, -39.5], [16, -38.8], [48, -32.5], [88, -29.5], [108, -28],
    [138, -24], [140, 18.5], [124, 7.2], [118.3, 2.9], [111.5, 0.0],
    [58.0, 0.0], [58.0, -3.4], [47.0, -3.4], [47.0, 0.0],
    [-136, 0.0],
  ];
  k.promOutline = promOutline;
  // Thin deck surface (level with Aberdeen Praya Rd on north edge — zero 2.5 m landward brick cliff!)
  poly(groundGroup, m.granite, promOutline, QUAY_Y, 0.25);
  poly(seawallGroup, m.pierHullDark, promOutline, QUAY_Y - 0.16, 0.25, true);

  // Vertical ashlar stone seawall ONLY along the actual harbour coastline (south & east curve)!
  const coastPts = [
    [-136.0, 0.0], [47.0, 0.0], [47.0, -3.4], [58.0, -3.4], [58.0, 0.0],
    [111.5, 0.0], [118.3, 2.9], [124.0, 7.2], [140.0, 18.5],
  ];
  for (let i = 0; i < coastPts.length - 1; i++) {
    const [x0, z0] = coastPts[i], [x1, z1] = coastPts[i + 1];
    const len = Math.hypot(x1 - x0, z1 - z0);
    quad(seawallGroup, m.seawall,
      [v(x0, -1.2, z0), v(x1, -1.2, z1), v(x1, QUAY_Y, z1), v(x0, QUAY_Y, z0)],
      0.24, [[0, 0], [len * 0.24, 0], [len * 0.24, 3.4 * 0.24], [0, 3.4 * 0.24]]);
  }
  // Low subtle granite road-edge kerb (0.18 m) along north & end boundaries (blends seamlessly with Praya Rd!)
  const landPts = promOutline.slice(0, 12);
  for (let i = 0; i < landPts.length - 1; i++) {
    const [x0, z0] = landPts[i], [x1, z1] = landPts[i + 1];
    quad(seawallGroup, m.graniteEdge, [v(x1, QUAY_Y - 0.20, z1), v(x0, QUAY_Y - 0.20, z0), v(x0, QUAY_Y, z0), v(x1, QUAY_Y, z1)], 0.25);
  }
  // Small harbour-return cheek walls at far west/east seawall tips ONLY near the water (z = -4..0 / 15..18.5)
  quad(seawallGroup, m.seawall, [v(-136, -1.2, -3.5), v(-136, -1.2, 0.0), v(-136, QUAY_Y, 0.0), v(-136, QUAY_Y, -3.5)], 0.24);
  quad(seawallGroup, m.seawall, [v(140, -1.2, 18.5), v(139.8, -1.2, 13.5), v(139.8, QUAY_Y, 13.5), v(140, QUAY_Y, 18.5)], 0.24);

  // Authentic wide sloped granite seawall glacis coping & SINGLE round brushed-stainless handrail on V-brackets (Ref 10 & 12!)
  function addSlopedCoping(x0, z0, x1, z1, posts = true) {
    const dx = x1 - x0, dz = z1 - z0, len = Math.hypot(dx, dz);
    if (len < 0.2) return;
    const ux = dx / len, uz = dz / len;
    const nx = -uz, nz = ux; // seaward normal (+Z along straight quay)
    const blockL = 1.55, nBlk = Math.max(1, Math.round(len / blockL));
    const gap = map ? 0 : 0.028;
    for (let i = 0; i < nBlk; i++) {
      const t0 = (i / nBlk) * len + gap * 0.5;
      const t1 = ((i + 1) / nBlk) * len - gap * 0.5;
      const a = (s, off, y) => v(x0 + ux * s + nx * off, QUAY_Y + y, z0 + uz * s + nz * off);
      // Wide sloped granite glacis ramp (-1.28 -> -0.26, rising 0.02 -> 0.54 m), flat top lip (-0.26 -> 0.03), seaward face
      quad(seawallGroup, m.graniteEdge, [a(t0, -1.28, 0.02), a(t1, -1.28, 0.02), a(t1, -0.26, 0.54), a(t0, -0.26, 0.54)], 0.45);
      quad(seawallGroup, m.graniteEdge, [a(t0, -0.26, 0.54), a(t1, -0.26, 0.54), a(t1, 0.03, 0.54), a(t0, 0.03, 0.54)], 0.45);
      quad(seawallGroup, m.graniteEdge, [a(t0, 0.03, 0.0), a(t1, 0.03, 0.0), a(t1, 0.03, 0.54), a(t0, 0.03, 0.54)], 0.45);
      if (!map && i < nBlk - 1) {
        // Subtle dark bevel joint cheeks between granite blocks (Ref 10 & 12)
        quad(seawallGroup, m.darkGranite, [a(t1, -1.28, 0.02), a(t1, -0.26, 0.54), a(t1, -0.26, 0.02)], 0.45);
      }
    }
    if (!posts) return;
    // SINGLE round brushed stainless steel tubular handrail on angled V-brace brackets (Ref 10 & 12!)
    const railOff = -0.34;
    const pA = v(x0 + nx * railOff, QUAY_Y + 1.15, z0 + nz * railOff);
    const pB = v(x1 + nx * railOff, QUAY_Y + 1.15, z1 + nz * railOff);
    beam(seawallGroup, m.steel, pA, pB, 0.056, 0.056, cyl);
    if (!map) {
      const count = Math.max(2, Math.round(len / 1.85));
      for (let i = 0; i <= count; i++) {
        const s = mix(0.20, len - 0.20, i / count);
        const top = v(x0 + ux * s + nx * railOff, QUAY_Y + 1.13, z0 + uz * s + nz * railOff);
        // Upright front stainless post seated on upper glacis
        const footF = v(x0 + ux * s + nx * -0.34, QUAY_Y + 0.48, z0 + uz * s + nz * -0.34);
        beam(seawallGroup, m.steel, footF, top, 0.044, 0.044, cyl);
        // Iconic diagonal V-brace stainless strut angling down onto the sloped granite block (Ref 10!)
        if (i < count) {
          const ns = mix(0.20, len - 0.20, (i + 1) / count);
          const midS = (s + ns) * 0.5;
          const vFoot = v(x0 + ux * midS + nx * -0.82, QUAY_Y + 0.24, z0 + uz * midS + nz * -0.82);
          const nTop = v(x0 + ux * ns + nx * railOff, QUAY_Y + 1.10, z0 + uz * ns + nz * railOff);
          beam(seawallGroup, m.steel, vFoot, top, 0.030, 0.030, cyl);
          beam(seawallGroup, m.steel, vFoot, nTop, 0.030, 0.030, cyl);
        }
      }
    }
  }

  const copingSegs = [
    [-96.2, -94.0], [-90.2, -83.6], [-79.2, -74.6],
    [-70.4, 46.8], [58.2, 108.4],
  ];
  for (const [x0, x1] of copingSegs) addSlopedCoping(x0, 0.0, x1, 0.0, true);
  const eastCurve = [[115.6, 1.8], [118.3, 2.9], [124.0, 7.2], [139.2, 18.2]];
  for (let i = 0; i < eastCurve.length - 1; i++) {
    addSlopedCoping(eastCurve[i][0], eastCurve[i][1], eastCurve[i + 1][0], eastCurve[i + 1][1], true);
  }

  // Iconic dark-charcoal tactile drainage border band along granite promenade walk (Ref 10!)
  for (const [x0, x1] of [[-70.4, -22.0], [37.5, 46.6], [58.4, 108.5]]) {
    box(groundGroup, m.tactileBand, (x0 + x1) * 0.5, QUAY_Y + 0.012, -2.25, x1 - x0, 0.018, 0.52);
  }

  // Wide Granite Waterfront Landing Steps (登岸梯級, x = +47.0..+58.0, z = -3.4..+0.0, Ref 07, F10!)
  const stepN = 11;
  for (let i = 0; i < stepN; i++) {
    const t = i / (stepN - 1);
    const sy = mix(QUAY_Y - 0.10, WATER_Y + 0.12, t);
    const sx = mix(47.6, 57.2, t);
    box(pierGroup, m.graniteEdge, sx, sy * 0.5, -1.65, 1.08, sy + 0.4, 3.35);
    // Heavy vertical ribbed black rubber D-fender blocks hugging seaward lip of every step (Ref 07)
    box(pierGroup, m.tireRubber, sx, sy - 0.18, 0.08, 0.96, 0.36, 0.22);
  }
  beam(pierGroup, m.steel, v(47.4, QUAY_Y + 0.96, -3.15), v(57.4, WATER_Y + 1.05, -3.15), 0.048, 0.048, cyl);
  cylinder(pierGroup, m.ironDark, 46.2, QUAY_Y + 0.36, -0.85, 0.22, 0.72);
  cylinder(pierGroup, m.ironDark, 58.8, QUAY_Y + 0.36, -0.85, 0.22, 0.72);

  // Weathered ribbed timber boardwalk deck around Viewing Deck & Chess Pavilion (Ref 03, 09, 14)
  const bwPoly = [[-21.0, -22.0], [37.0, -22.0], [37.0, -1.30], [-21.0, -1.30]];
  poly(groundGroup, m.boardwalk, bwPoly, QUAY_Y + 0.055, 0.45);
  box(groundGroup, m.graniteEdge, 8.0, QUAY_Y + 0.03, -22.08, 58.3, 0.06, 0.22);
  box(groundGroup, m.graniteEdge, -21.08, QUAY_Y + 0.03, -11.65, 0.22, 0.06, 21.0);
  box(groundGroup, m.graniteEdge, 37.08, QUAY_Y + 0.03, -11.65, 0.22, 0.06, 21.0);

  // =========================================================================
  // 2) LUSH MATURE WATERFRONT TREES: 6 HUGE HK_PROPS.tree BANYANS + 18 GARDEN BROADLEAVES (F16, F18!)
  //    Positions carefully preserve ALL 5 spatial probe sightlines!
  // =========================================================================
  const banyans = [
    // Hero gnarled spreading old tree overhanging east roof of Chess Pavilion & giant ship's anchor (Ref 14!)
    { x: 40.2, z: -14.2, height: 11.8, spread: 16.5, form: "spreading", aerialRoots: 0.65, seed: 401 },
    // Huge spreading shade banyan behind & west of Chess Pavilion (Ref 09 canopy!)
    { x: 20.5, z: -26.5, height: 12.2, spread: 16.0, form: "dome", aerialRoots: 0.60, seed: 405 },
    // West promenade mature park banyans (Ref 03, 09 & LandsD orthophoto)
    { x: -66.0, z: -24.5, height: 11.6, spread: 15.2, form: "dome", aerialRoots: 0.62, seed: 402 },
    { x: -42.5, z: -27.5, height: 11.2, spread: 14.8, form: "lopsided", aerialRoots: 0.58, seed: 403 },
    // Mid-east promenade mature banyan behind Relief Wall & Playground (Ref 10 & 04!)
    { x: 54.5, z: -23.5, height: 11.4, spread: 14.6, form: "spreading", aerialRoots: 0.55, seed: 406 },
    // East curved promenade mature shade banyan
    { x: 126.5, z: -10.5, height: 11.0, spread: 14.2, form: "tiered", aerialRoots: 0.52, seed: 404 },
  ];
  for (const b of banyans) {
    const tr = P.tree({
      species: "banyan", height: b.height, spread: b.spread, form: b.form,
      aerialRoots: b.aerialRoots, density: 0.88, seed: b.seed,
    }, detail);
    tr.position.set(b.x, QUAY_Y, b.z);
    treeGroup.add(tr);
  }

  // 18 fuller taller subtropical broadleaf shade trees along promenade & park boundary (Ref 03, 04, 10, 11)
  const parkTrees = [
    { x: -75.0, z: -15.5, h: 9.6,  s: 8.6, kind: "feather", stems: 1, seed: 11 },
    { x: -58.0, z: -12.5, h: 9.2,  s: 8.0, kind: "big",     stems: 2, seed: 12 },
    { x: -54.0, z: -23.5, h: 10.2, s: 8.8, kind: "olive",   stems: 1, seed: 13 },
    { x: -34.0, z: -20.5, h: 9.4,  s: 8.2, kind: "feather", stems: 1, seed: 14 },
    { x: -24.5, z: -27.5, h: 10.4, s: 9.0, kind: "big",     stems: 1, seed: 15 },
    { x: -16.5, z: -31.0, h: 9.8,  s: 8.4, kind: "olive",   stems: 1, seed: 23 },
    { x:  14.8, z: -27.5, h: 9.6,  s: 8.2, kind: "big",     stems: 1, seed: 16 },
    { x:  25.0, z: -30.0, h: 10.6, s: 9.2, kind: "feather", stems: 1, seed: 17 },
    { x:  36.5, z: -28.0, h: 10.4, s: 8.8, kind: "big",     stems: 1, seed: 24 },
    { x:  49.5, z: -24.0, h: 10.2, s: 8.8, kind: "airy",    stems: 2, seed: 18 },
    { x:  59.5, z: -24.5, h: 9.8,  s: 8.4, kind: "feather", stems: 1, seed: 19 },
    { x:  66.5, z: -24.8, h: 9.6,  s: 8.2, kind: "olive",   stems: 1, seed: 25 },
    { x:  76.5, z: -24.5, h: 9.4,  s: 8.0, kind: "feather", stems: 1, seed: 26 },
    { x:  93.5, z: -21.5, h: 9.4,  s: 8.2, kind: "airy",    stems: 1, seed: 20 },
    { x: 103.5, z: -22.5, h: 9.2,  s: 8.0, kind: "big",     stems: 2, seed: 21 },
    { x: 114.0, z: -18.5, h: 9.4,  s: 8.0, kind: "olive",   stems: 1, seed: 27 },
    { x: 121.5, z: -16.0, h: 9.2,  s: 7.8, kind: "feather", stems: 1, seed: 28 },
    { x: 133.2, z:  -2.2, h: 9.2,  s: 7.6, kind: "olive",   stems: 1, seed: 22 },
  ];
  k.parkTrees = parkTrees;

  if (map) {
    const mapCrownGeo = new T.IcosahedronGeometry(1, 1);
    const mapLeafMat = new T.MeshStandardMaterial({ color: "#33582d", roughness: 0.90 });
    const mapBarkMat = new T.MeshStandardMaterial({ color: "#5a4d40", roughness: 0.94 });
    for (const pt of parkTrees) {
      const rd = rng(pt.seed * 37);
      const th = pt.h * 0.42;
      cylinder(treeGroup, mapBarkMat, pt.x, QUAY_Y + th * 0.5, pt.z, 0.24, th);
      for (let i = 0; i < 4; i++) {
        const a = i * 1.7 + rd();
        const d = i ? pt.s * 0.22 : 0;
        const r = pt.s * (i ? 0.36 : 0.46);
        inst(treeGroup, mapCrownGeo, mapLeafMat,
          v(pt.x + Math.cos(a) * d, QUAY_Y + th + r * (0.64 + 0.22 * rd()), pt.z + Math.sin(a) * d),
          v(r * 1.15, r * 0.72, r * 1.10), rd() * 3);
      }
    }
  }

  if (window.buildAberdeenPromenade) window.buildAberdeenPromenade(k);
  if (window.buildAberdeenFleet) window.buildAberdeenFleet(k);
  if (!map && window.buildAberdeenCloseArchitecture) window.buildAberdeenCloseArchitecture(k);
  if (!map && window.buildAberdeenCloseFleet) window.buildAberdeenCloseFleet(k);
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

  // Planar reflective harbour water in single-model studio viewer ONLY (F20: lively harbour ripples, NOT glassy mirror!)
  let waterRef = null;
  if (!map && !connected && window.taiOReflectiveWater) {
    waterRef = window.taiOReflectiveWater(T, waterGroup, WATER_Y, 316, 134, {
      center: [2, 46],
      shoreline: true,
      reflectionStrength: 0.62,
      bodyTint: "#4a7d76",
      rippleStrength: 2.25,
    });
  }

  // 10 calibrated viewer camera views matching landmark.json (including eye-height promenade walk!)
  const day = [1.0, 1.0, 1.0];
  const warm = [1.05, 0.98, 0.90];
  const soft = [0.92, 0.96, 1.00];
  const nightScale = [0.24, 0.22, 0.36];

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
    walk: {
      // Eye-height (~1.72 m above quay, east of hero banyan) framing Heritage Relief Wall on left, granite pavers,
      // dark drainage strip, Victorian twin lanterns, sloped granite coping, V-bracket stainless rail & trawlers (Ref 10!)
      target: [68.0, QUAY_Y + 1.65, -5.6],
      theta: -1.778,
      phi: 1.568,
      distance: 24.3,
      fieldOfView: 56,
      lightScale: day,
      mobile: { distance: 24.5, fieldOfView: 60 },
    },
    pontoons: {
      target: [-86, 4.4, 12],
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
      target: [86.5, 3.4, -11.2],
      theta: 0.38,
      phi: 1.44,
      distance: 11.5,
      fieldOfView: 50,
      lightScale: day,
      mobile: { distance: 14, fieldOfView: 56 },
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
      target: [-32, 3.6, 36],
      theta: 0.64,
      phi: 1.36,
      distance: 58,
      fieldOfView: 50,
      lightScale: soft,
      mobile: { distance: 70, fieldOfView: 56 },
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
      target: [12, 4.4, 8],
      theta: 0.56,
      phi: 1.38,
      distance: 74,
      fieldOfView: 50,
      lightScale: nightScale,
      exposure: 1.42,
      mobile: { distance: 88, fieldOfView: 56 },
    },
  };

  root.userData.mapDatum = -QUAY_Y;
  root.userData.setPreviewView = id => {
    const isNight = id === "night";
    nightGroup.visible = !map && isNight;
    hk.strength.value = isNight ? 0.14 : 1.0;
    m.warmLamp.emissiveIntensity = isNight ? 3.6 : 0.16;
    m.pierTube.emissiveIntensity = isNight ? 3.2 : 0.12;
    m.lanternRed.emissiveIntensity = isNight ? 2.8 : 0.25;
    m.navRed.emissiveIntensity = isNight ? 2.6 : 0.35;
    m.navGreen.emissiveIntensity = isNight ? 2.6 : 0.35;
    m.canopyGlow.emissiveIntensity = isNight ? 1.65 : 0.0;
    m.glass.emissive.setHex(isNight ? 0x8a5e22 : 0x000000);
    m.glassWarm.emissive.setHex(isNight ? 0xc0842e : 0x000000);
    if (m.boatGlass) m.boatGlass.emissive.setHex(isNight ? 0xa87226 : 0x000000);
    if (waterRef) waterRef.setLevel(WATER_Y, isNight);
  };
  root.userData.setPreviewView("orbit");
  hk.finish();
  return root;
};
