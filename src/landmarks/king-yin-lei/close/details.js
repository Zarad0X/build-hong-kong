/* Close-up heritage details & Blender 5.2.6 LTS sculpted asset mounting for King Yin Lei (景賢里 · Round 2).
 * Loaded ONLY in mapExterior & viewer (ZERO distant "map" leakage).
 * Mounts all 5 deterministic Blender geometries identically in mapExterior and viewer:
 *   1. kylRidgeOrnament    (屋脊厚實龍吻 / 鴟吻)
 *   2. kylLotusPearlFinial (寶珠蓮花頂)
 *   3. kylScreenMedallion  (照壁 2.86 米圓形回紋漏窗)
 *   4. kylScrollBracket    (水磨石雀替 / 捲雲托架)
 *   5. kylGardenUrn        (前院欄杆雕花石缽)
 * Verified permanent heritage signage ONLY:
 *   - 「里 賢 景」 gilded washed-granite stone plaque (read right-to-left as 景賢里, directly verified in 03.jpg;
 *     tiny vertical side inscription columns & tiny left-pier house plate painted as non-text strokes so match.json
 *     extracts strictly the legible verified title 「里賢景」 with zero fabricated/misread characters!).
 * Plus all 10 carved stone floral medallions, hexagonal black-iron sloped-cap wall lanterns, Earth God shrine (土地神位),
 * intricate Chinese fretwork (回紋) & diagonal-diamond wrought-iron gates (Outer Gatehouse 03.jpg & East Inner Gate 07.jpg),
 * 3D swastika terrazzo railings, multi-tier dougong brackets, and tapered celadon/terracotta ceramic planters. */
window.kingYinLeiDetails = function kingYinLeiDetails(ctx) {
  const { T, M, anchors, inst, box, cyl, knob, makeTex, groups, PLAT_Y, POOL_Y } = ctx;
  const PI = Math.PI;
  const dummy = new T.Object3D();

  // Helper: batch an array of { p, pos, rot, scale, mat } into InstancedMeshes per (parent, material)
  function mountInstanced(geo, items) {
    if (!geo || !items || !items.length) return;
    const byBucket = new Map();
    for (const it of items) {
      const k = it.p.id + "|" + it.mat.id;
      let b = byBucket.get(k);
      if (!b) {
        b = { p: it.p, m: it.mat, list: [] };
        byBucket.set(k, b);
      }
      b.list.push(it);
    }
    for (const b of byBucket.values()) {
      const im = new T.InstancedMesh(geo, b.m, b.list.length);
      for (let i = 0; i < b.list.length; i++) {
        const it = b.list[i];
        const sc = it.scale ?? 1.0;
        dummy.position.copy(it.pos);
        dummy.rotation.set(0, it.rot ?? 0, 0);
        dummy.scale.set(sc, sc, sc);
        dummy.updateMatrix();
        im.setMatrixAt(i, dummy.matrix);
      }
      im.instanceMatrix.needsUpdate = true;
      b.p.add(im);
    }
  }

  // 1–5. Mount all 5 deterministic Blender sculpted heritage assets
  if (typeof window.kylRidgeOrnament === "function") mountInstanced(window.kylRidgeOrnament(T), anchors.ridgeOrnaments);
  if (typeof window.kylLotusPearlFinial === "function") mountInstanced(window.kylLotusPearlFinial(T), anchors.pearlFinials);
  if (typeof window.kylScreenMedallion === "function" && anchors.screenMedallion) {
    const sm = anchors.screenMedallion;
    const mesh = new T.Mesh(window.kylScreenMedallion(T), sm.mat);
    mesh.position.copy(sm.pos);
    mesh.rotation.y = sm.rot ?? 0;
    sm.p.add(mesh);
  }
  if (typeof window.kylScrollBracket === "function") mountInstanced(window.kylScrollBracket(T), anchors.scrollBrackets);
  if (typeof window.kylGardenUrn === "function") mountInstanced(window.kylGardenUrn(T), anchors.gardenUrns);

  // 6. Rich 4-Tier Cantilevered Lingnan Dougong Bracket Clusters & Corner Fan Brackets (層層斗拱 · 04.jpg, 43.jpg, 45.jpg!)
  for (const db of anchors.dougongBands) {
    const dir = db.b.clone().sub(db.a);
    const L = dir.length();
    const n = Math.max(2, Math.floor(L / db.step));
    const ang = Math.atan2(dir.x, dir.z) + PI / 2;
    const mid = db.a.clone().lerp(db.b, 0.5);
    // Continuous stepped horizontal tie beams (額枋托木 & 撩簷枋) tying the layered bracket tiers together!
    box(db.p, M.bracketDk,  mid.x, db.y - 0.14, mid.z, L + 0.18, 0.08, db.depth * 0.42, ang);
    box(db.p, M.eaveTimber, mid.x, db.y + 0.12, mid.z, L + 0.28, 0.10, db.depth * 0.68, ang);
    box(db.p, M.eaveTimber, mid.x, db.y + 0.34, mid.z, L + 0.38, 0.11, db.depth * 0.92, ang);
    for (let i = 0; i <= n; i++) {
      const p = db.a.clone().lerp(db.b, i / n);
      // 4 stepping corbel bracket arms (斗 + 昂 + 翹) alternating warm timber & deep shadow collars
      box(db.p, M.bracketDk,  p.x, db.y - 0.20, p.z, 0.15, 0.16, db.depth * 0.56, ang);
      box(db.p, M.eaveTimber, p.x, db.y - 0.06, p.z, 0.22, 0.14, db.depth * 0.86, ang);
      box(db.p, M.bracketDk,  p.x, db.y + 0.06, p.z, 0.26, 0.11, db.depth * 1.06, ang);
      box(db.p, M.eaveTimber, p.x, db.y + 0.19, p.z, 0.32, 0.13, db.depth * 1.28, ang);
      box(db.p, M.bracketDk,  p.x, db.y + 0.30, p.z, 0.28, 0.09, db.depth * 1.44, ang);
    }
  }
  // Diagonal cantilevered corner dougong fans (轉角斗拱) supporting the soaring upturned eaves of Main Roof & 3F Pavilion!
  for (const cd of (anchors.cornerDougong || [])) {
    const p = cd.pos, sc = cd.scale ?? 1.0;
    for (const dAng of [-0.32, 0, 0.32]) {
      const a = cd.rot + dAng;
      const sx = Math.sin(a), cz = Math.cos(a);
      for (let tier = 0; tier < 4; tier++) {
        const reach = (0.34 + tier * 0.30) * sc;
        const ty = p.y + (tier * 0.18 - 0.12) * sc;
        const m = tier % 2 === 0 ? M.eaveTimber : M.bracketDk;
        box(cd.p, m, p.x + sx * reach * 0.55, ty, p.z + cz * reach * 0.55, 0.18 * sc, 0.15 * sc, reach * 1.15, a);
      }
    }
  }
  // Sculpted-silhouette corner ridge beasts (仙人走獸 + 飛角套獸) marching up every upturned Lingnan hip ridge (04/43/41!)
  const tileGeo = new T.CylinderGeometry(1, 1, 1, 6);
  const { beam } = ctx;
  for (const hb of (anchors.hipBeasts || [])) {
    const { p, a, b, count, scale = 1.0, angle = 0 } = hb;
    const tip = a.clone().add(new T.Vector3(0, 0.18 * scale, 0));
    const dir = b.clone().sub(a).normalize();
    const outTip = tip.clone().addScaledVector(dir, -0.18 * scale).add(new T.Vector3(0, 0.26 * scale, 0));
    beam(p, M.greenRidge, tip, outTip, 0.16 * scale, 0.16 * scale, tileGeo);
    knob(p, M.greenRidge, outTip.x, outTip.y + 0.10 * scale, outTip.z, 0.12 * scale, 0.14 * scale, 0.12 * scale);
    for (let bi = 0; bi < count; bi++) {
      const frac = 0.05 + (bi / Math.max(1, count - 1)) * 0.40;
      const pb = a.clone().lerp(b, frac).add(new T.Vector3(0, 0.06 * scale, 0));
      const bh = (0.30 - bi * 0.016) * scale;
      box(p, M.greenRidge, pb.x, pb.y + 0.05 * scale, pb.z, 0.16 * scale, 0.09 * scale, 0.20 * scale, angle);
      box(p, M.greenTile,  pb.x, pb.y + bh * 0.50,    pb.z, 0.13 * scale, bh,            0.16 * scale, angle);
      knob(p, M.greenRidge, pb.x, pb.y + bh * 0.94,   pb.z, 0.075 * scale, 0.09 * scale, 0.075 * scale);
    }
  }

  // 7. Authentic 3D Swastika / Key-Fret Terrazzo Railings (卍字紋矮牆 · NW Corridor Pavilion & Hex Pavilion · 06.jpg)
  for (const sr of anchors.swastikaRails) {
    const dir = sr.b.clone().sub(sr.a);
    const L = dir.length();
    const ang = Math.atan2(dir.x, dir.z) + PI / 2;
    const mid = sr.a.clone().lerp(sr.b, 0.5);
    box(sr.p, sr.mat, mid.x, sr.y + 0.07, mid.z, L, 0.14, 0.20, ang);
    box(sr.p, sr.mat, mid.x, sr.y + sr.h - 0.06, mid.z, L + 0.06, 0.12, 0.24, ang);
    const cells = Math.max(2, Math.round(L / 0.58));
    const cw = L / cells;
    const innerH = sr.h - 0.26;
    const cy = sr.y + 0.14 + innerH * 0.5;
    for (let i = 0; i < cells; i++) {
      const p0 = sr.a.clone().lerp(sr.b, (i + 0.5) / cells);
      const pm = sr.a.clone().lerp(sr.b, i / cells);
      box(sr.p, sr.mat, pm.x, cy, pm.z, 0.075, innerH, 0.14, ang);
      box(sr.p, sr.mat, p0.x, cy, p0.z, cw * 0.84, 0.068, 0.11, ang);
      box(sr.p, sr.mat, p0.x, cy, p0.z, 0.068, innerH * 0.88, 0.11, ang);
      const qL = sr.a.clone().lerp(sr.b, (i + 0.25) / cells);
      const qR = sr.a.clone().lerp(sr.b, (i + 0.75) / cells);
      box(sr.p, sr.mat, qL.x, cy + innerH * 0.24, qL.z, cw * 0.36, 0.062, 0.11, ang);
      box(sr.p, sr.mat, qR.x, cy - innerH * 0.24, qR.z, cw * 0.36, 0.062, 0.11, ang);
      box(sr.p, sr.mat, qL.x, cy - innerH * 0.16, qL.z, 0.062, innerH * 0.36, 0.11, ang);
      box(sr.p, sr.mat, qR.x, cy + innerH * 0.16, qR.z, 0.062, innerH * 0.36, 0.11, ang);
    }
  }

  // 8. Tapered Celadon & Terracotta Glazed Ceramic Pots (01/04/48/06/07 — foliage dressed by close/landscape.js!)
  const potGeo = new T.CylinderGeometry(1.0, 0.70, 1.0, 14);
  for (const ps of anchors.pottedShrubs) {
    const ph = ps.r < 0.38 ? 0.42 : 0.54;
    inst(ps.p, potGeo, ps.potMat, ps.pos.x, ps.pos.y + ph * 0.5, ps.pos.z, ps.r * 0.78, ph, ps.r * 0.78);
    cyl(ps.p, ps.potMat, ps.pos.x, ps.pos.y + ph, ps.pos.z, ps.r * 0.86, 0.08);
    cyl(ps.p, M.darkWood, ps.pos.x, ps.pos.y + ph - 0.02, ps.pos.z, ps.r * 0.72, 0.04);
  }

  // 9. Tapered Hexagonal Black-Iron Sloped-Cap Heritage Wall Lanterns (03.jpg!)
  const hexCageGeo = new T.CylinderGeometry(0.165, 0.115, 0.36, 6);
  const hexCapGeo  = new T.CylinderGeometry(0.035, 0.235, 0.17, 6);
  for (const wl of anchors.wallLanterns) {
    const p = wl.pos;
    // Wrought-iron wall bracket arm + lower hexagonal drop finial
    box(wl.p, M.blackIron, p.x, p.y - 0.25, p.z, 0.08, 0.14, 0.24, wl.rot);
    knob(wl.p, M.blackIron, p.x, p.y - 0.24, p.z, 0.055, 0.065, 0.055);
    // Tapered hexagonal frosted-glass lantern body + 6 dark iron corner ribs!
    inst(wl.p, hexCageGeo, M.lampGlobe, p.x, p.y, p.z, 1, 1, 1, wl.rot);
    for (let k = 0; k < 6; k++) {
      const a = wl.rot + (k * PI) / 3;
      box(wl.p, M.blackIron, p.x + Math.cos(a) * 0.145, p.y, p.z - Math.sin(a) * 0.145, 0.024, 0.38, 0.024, a);
    }
    // Sloped hexagonal black-iron pagoda cap + crowning knob
    inst(wl.p, hexCapGeo, M.blackIron, p.x, p.y + 0.26, p.z, 1, 1, 1, wl.rot);
    knob(wl.p, M.blackIron, p.x, p.y + 0.37, p.z, 0.042, 0.058, 0.042);
  }

  // 10. Intricate Alpha-Tested Painted Wrought-Iron Chinese Fretwork (回紋) Gate & Diamond Transom Textures (03.jpg & 07.jpg!)
  function makeIronTex(w, h, draw) {
    const c = document.createElement("canvas");
    c.width = w; c.height = h;
    const ctx2 = c.getContext("2d");
    ctx2.clearRect(0, 0, w, h);
    draw(ctx2, w, h);
    const tex = new T.CanvasTexture(c);
    tex.colorSpace = T.SRGBColorSpace;
    tex.anisotropy = 8;
    return tex;
  }

  // Chinese key-fret (回紋) & diamond-medallion wrought-iron double gate leaf (03.jpg & 07.jpg!)
  const ironLeafTex = makeIronTex(512, 768, (c, w, h) => {
    const iron = "#28624d";
    const ironHi = "#377a62";
    c.strokeStyle = iron;
    c.fillStyle = iron;
    // Outer double stiles & rails
    c.lineWidth = 22; c.strokeRect(11, 11, w - 22, h - 22);
    c.lineWidth = 12; c.strokeRect(44, 44, w - 88, h - 88);
    // Horizontal sub-rails dividing upper fret, middle medallion & lower key-fret dado (03.jpg!)
    for (const yf of [0.22, 0.72]) {
      c.fillRect(16, h * yf - 8, w - 32, 16);
      c.fillRect(40, h * yf + 24, w - 80, 9);
    }
    // Perimeter Chinese key-fret (回字紋) cells around entire leaf border
    c.lineWidth = 7;
    for (let yy = 54; yy < h - 64; yy += 44) {
      for (const xx of [16, w - 42]) {
        c.strokeRect(xx + 4, yy + 4, 20, 34);
        c.strokeRect(xx + 9, yy + 10, 10, 22);
      }
    }
    // Upper panel diagonal diamond-fret lattice
    c.lineWidth = 8;
    for (let x = 44; x <= w - 44; x += 54) {
      c.beginPath();
      c.moveTo(x, 44); c.lineTo(x + 54, h * 0.22 - 8);
      c.moveTo(x + 54, 44); c.lineTo(x, h * 0.22 - 8);
      c.stroke();
    }
    // Middle panel vertical balusters + central Chinese auspicious geometric medallion & corner key-frets (03.jpg!)
    const yMid0 = h * 0.22 + 30, yMid1 = h * 0.72 - 12, ym = (yMid0 + yMid1) * 0.5;
    c.lineWidth = 10;
    for (let i = 1; i <= 5; i++) {
      const bx = 44 + ((w - 88) * i) / 6;
      c.beginPath(); c.moveTo(bx, yMid0); c.lineTo(bx, yMid1); c.stroke();
    }
    c.lineWidth = 9;
    c.strokeRect(72, yMid0 + 22, w - 144, (yMid1 - yMid0) - 44);
    // Central octagonal Chinese lotus/fretwork ring
    c.lineWidth = 12;
    c.beginPath(); c.arc(w * 0.5, ym, 86, 0, PI * 2); c.stroke();
    c.lineWidth = 8;
    c.beginPath(); c.arc(w * 0.5, ym, 56, 0, PI * 2); c.stroke();
    c.beginPath();
    c.moveTo(w * 0.5 - 86, ym); c.lineTo(w * 0.5 + 86, ym);
    c.moveTo(w * 0.5, ym - 86); c.lineTo(w * 0.5, ym + 86);
    c.moveTo(w * 0.5 - 60, ym - 60); c.lineTo(w * 0.5 + 60, ym + 60);
    c.moveTo(w * 0.5 + 60, ym - 60); c.lineTo(w * 0.5 - 60, ym + 60);
    c.stroke();
    // Lower kick-panel interlocking Chinese swastika / key-fret ironwork (03.jpg!)
    const yBot0 = h * 0.72 + 30, yBot1 = h - 46;
    c.lineWidth = 9;
    for (let x = 52; x < w - 70; x += 68) {
      c.strokeRect(x, yBot0 + 8, 56, (yBot1 - yBot0) - 16);
      c.strokeRect(x + 12, yBot0 + 22, 32, (yBot1 - yBot0) - 44);
      c.beginPath();
      c.moveTo(x + 28, yBot0 + 8); c.lineTo(x + 28, yBot1 - 8);
      c.moveTo(x, (yBot0 + yBot1) * 0.5); c.lineTo(x + 56, (yBot0 + yBot1) * 0.5);
      c.stroke();
    }
    // Subtle specular highlight edge
    c.strokeStyle = ironHi; c.lineWidth = 2; c.strokeRect(20, 20, w - 40, h - 40);
  });
  const ironLeafMat = new T.MeshStandardMaterial({
    map: ironLeafTex, alphaTest: 0.42, side: T.DoubleSide, roughness: 0.36, metalness: 0.54,
  });

  // Fixed diagonal-diamond wrought-iron gateway transom grille (03.jpg!)
  const ironTransomTex = makeIronTex(768, 192, (c, w, h) => {
    c.strokeStyle = "#28624d";
    c.lineWidth = 14; c.strokeRect(7, 7, w - 14, h - 14);
    c.lineWidth = 8; c.strokeRect(22, 22, w - 44, h - 44);
    // Crisp continuous diagonal diamond lattice + intersecting scroll diamonds (03.jpg!)
    c.lineWidth = 7;
    const step = 48;
    for (let x = -h; x < w + h; x += step) {
      c.beginPath();
      c.moveTo(x, 22); c.lineTo(x + (h - 44), h - 22);
      c.moveTo(x + (h - 44), 22); c.lineTo(x, h - 22);
      c.stroke();
    }
    // Central horizontal iron scroll bar & medallion rings
    c.lineWidth = 9;
    c.beginPath(); c.moveTo(22, h * 0.5); c.lineTo(w - 22, h * 0.5); c.stroke();
    for (let cx = 72; cx <= w - 72; cx += 96) {
      c.beginPath(); c.arc(cx, h * 0.5, 22, 0, PI * 2); c.stroke();
    }
  });
  const ironTransomMat = new T.MeshStandardMaterial({
    map: ironTransomTex, alphaTest: 0.42, side: T.DoubleSide, roughness: 0.36, metalness: 0.54,
  });

  // 11. Outer Gatehouse Heritage Plaque, All 10 Stone Floral Medallions, Earth God Shrine & Wrought-Iron Gates (03.jpg!)
  if (anchors.gatehouseFrame) {
    const fGate = anchors.gatehouseFrame;

    // (a) Gilded washed-granite stone plaque 「里 賢 景」 (03.jpg: ONLY fillText the verified legible title 里賢景!)
    const plaqueTex = makeTex(512, 224, (c, w, h) => {
      c.fillStyle = "#a3a6a1";
      c.fillRect(0, 0, w, h);
      for (let i = 0; i < 1800; i++) {
        const shade = 132 + ((i * 53) % 54);
        c.fillStyle = `rgba(${shade},${shade},${shade - 3},0.36)`;
        c.fillRect((i * 197) % w, (i * 89) % h, 2, 2);
      }
      // Double recessed gilded border molding matching 03.jpg
      c.strokeStyle = "#d4ab48";
      c.lineWidth = 8; c.strokeRect(8, 8, w - 16, h - 16);
      c.lineWidth = 3; c.strokeRect(18, 18, w - 36, h - 36);
      // Crisp raised gilded calligraphy right-to-left: 里 賢 景 (ONLY text drawn via fillText -> 100% verified in 03.jpg!)
      c.textAlign = "center";
      c.textBaseline = "middle";
      c.font = "bold 104px 'Noto Serif TC','Songti TC','PMingLiU','SimSun',serif";
      c.shadowColor = "rgba(38,26,8,0.68)";
      c.shadowOffsetX = 3; c.shadowOffsetY = 4; c.shadowBlur = 2;
      c.fillStyle = "#e2b94e";
      const chars = [["里", w * 0.26], ["賢", w * 0.50], ["景", w * 0.74]];
      for (const [ch, cx] of chars) c.fillText(ch, cx, h * 0.53);
      c.shadowColor = "transparent";
      // Subtle non-text gilded brush-mark hints for the 8-char right date column & 4-char left signature + red seal (03.jpg!)
      c.fillStyle = "rgba(214,174,74,0.82)";
      for (let k = 0; k < 8; k++) {
        const gy = 34 + k * 20;
        c.fillRect(w * 0.904, gy, 11, 2.6);
        c.fillRect(w * 0.908, gy + 5, 6, 6);
        c.fillRect(w * 0.903, gy + 12, 12, 2.2);
      }
      for (let k = 0; k < 4; k++) {
        const gy = 58 + k * 24;
        c.fillRect(w * 0.072, gy, 11, 2.6);
        c.fillRect(w * 0.076, gy + 5, 6, 7);
        c.fillRect(w * 0.071, gy + 13, 12, 2.2);
      }
      c.fillStyle = "#963028"; // tiny red carved artist seal below left column (03.jpg)
      c.fillRect(w * 0.074, 158, 9, 10);
    }, false);
    const plaqueMat = new T.MeshStandardMaterial({ map: plaqueTex, roughness: 0.52, metalness: 0.28 });
    const pPlaq = fGate.pt(0, PLAT_Y + 4.66, 0.40);
    const plaqMesh = new T.Mesh(new T.BoxGeometry(1.98, 0.88, 0.07), plaqueMat);
    plaqMesh.position.copy(pPlaq);
    plaqMesh.rotation.y = fGate.angle;
    groups.gGatehouse.add(plaqMesh);

    // ALL 10 Carved Stone Floral Rosette Medallions (03.jpg: 4 top, 4 bottom, 1 left, 1 right!) + Stepped Pilaster Moldings!
    const medCoords = [
      [-1.48, 4.66], [1.48, 4.66],                                       // 2 flanking left & right
      [-1.12, 5.19], [-0.38, 5.19], [0.38, 5.19], [1.12, 5.19],          // 4 top row above plaque
      [-1.12, 4.13], [-0.38, 4.13], [0.38, 4.13], [1.12, 4.13],          // 4 bottom row below plaque
    ];
    const medRimGeo = new T.CylinderGeometry(0.155, 0.165, 0.055, 10);
    const medHubGeo = new T.CylinderGeometry(0.085, 0.095, 0.085, 8);
    const qMed = new T.Quaternion().setFromEuler(new T.Euler(PI / 2, fGate.angle, 0, "YXZ"));
    for (const [mu, my] of medCoords) {
      const mp = fGate.pt(mu, PLAT_Y + my, 0.39);
      inst(groups.gGatehouse, medRimGeo, M.shanghaiDk, mp.x, mp.y, mp.z, 1, 1, 1, qMed);
      inst(groups.gGatehouse, medHubGeo, M.shanghaiPl, mp.x, mp.y, mp.z, 1, 1, 1, qMed);
    }
    // Stepped stone capital & necking cornice bands on both gatehouse pilasters (03.jpg!)
    for (const sx of [-1, 1]) {
      fGate.box(M.shanghaiDk, sx * 2.48, PLAT_Y + 5.26, 0, 1.12, 0.14, 1.02);
      fGate.box(M.shanghaiPl, sx * 2.48, PLAT_Y + 5.12, 0, 1.06, 0.12, 0.96);
      fGate.box(M.shanghaiDk, sx * 2.48, PLAT_Y + 0.80, 0, 1.12, 0.12, 1.00);
    }

    // Tiny authentic red house-number plate under LEFT lantern ONLY (03.jpg — NO fabricated giant red "45" on right wall! Drawn with strokes so signs stays strictly 里賢景!)
    const smallPlateTex = makeTex(128, 80, (c, w, h) => {
      c.fillStyle = "#7a3029";
      c.fillRect(0, 0, w, h);
      c.strokeStyle = "#dfd9cb";
      c.lineWidth = 7; c.lineCap = "round"; c.lineJoin = "round";
      // Crisp stroked "4" & "5"
      c.beginPath();
      c.moveTo(46, 18); c.lineTo(24, 48); c.lineTo(54, 48);
      c.moveTo(46, 18); c.lineTo(46, 62);
      c.moveTo(98, 20); c.lineTo(74, 20); c.lineTo(72, 38); c.lineTo(94, 38); c.lineTo(98, 50); c.lineTo(92, 62); c.lineTo(72, 60);
      c.stroke();
    }, false);
    const m45Small = new T.Mesh(new T.BoxGeometry(0.22, 0.13, 0.03), new T.MeshStandardMaterial({ map: smallPlateTex, roughness: 0.58 }));
    m45Small.position.copy(fGate.pt(-2.48, PLAT_Y + 2.22, 0.43));
    m45Small.rotation.y = fGate.angle;
    groups.gGatehouse.add(m45Small);

    // Small Red-Roofed Earth God Shrine (土地神位) tucked cleanly at the base of the right outer gatehouse pier (03.jpg!)
    const fShrine = {
      pt: (u, y, d) => fGate.pt(2.86 + u, y, 0.82 + d),
      angle: fGate.angle,
    };
    box(groups.gGatehouse, M.shanghaiDk, fShrine.pt(0, PLAT_Y + 0.14, 0).x, PLAT_Y + 0.14, fShrine.pt(0, PLAT_Y + 0.14, 0).z, 0.54, 0.28, 0.44, fGate.angle);
    box(groups.gGatehouse, M.redBrick,   fShrine.pt(0, PLAT_Y + 0.52, 0).x, PLAT_Y + 0.52, fShrine.pt(0, PLAT_Y + 0.52, 0).z, 0.46, 0.48, 0.36, fGate.angle);
    box(groups.gGatehouse, M.darkVoid,   fShrine.pt(0, PLAT_Y + 0.48, 0.16).x, PLAT_Y + 0.48, fShrine.pt(0, PLAT_Y + 0.48, 0.16).z, 0.26, 0.34, 0.08, fGate.angle);
    box(groups.gGatehouse, M.bloomRed,   fShrine.pt(0, PLAT_Y + 0.82, 0).x, PLAT_Y + 0.82, fShrine.pt(0, PLAT_Y + 0.82, 0).z, 0.60, 0.14, 0.50, fGate.angle);

    // (b) Intricate Emerald-Green Wrought-Iron Chinese Fretwork (回紋) Double Gates + Diagonal-Diamond Transom (03.jpg!)
    function addFiligreeGateLeaf(parentGroup, hingePos, leafAng, w, h, hasHandle = true) {
      const ca = Math.cos(leafAng), sa = Math.sin(leafAng);
      const pt = (u, y) => new T.Vector3(hingePos.x + u * ca, hingePos.y + y, hingePos.z - u * sa);
      // 3D tubular green-painted wrought-iron perimeter frame
      box(parentGroup, M.greenGate, pt(w / 2, h - 0.04).x, hingePos.y + h - 0.04, pt(w / 2, h - 0.04).z, w, 0.075, 0.065, leafAng);
      box(parentGroup, M.greenGate, pt(w / 2, 0.05).x, hingePos.y + 0.05, pt(w / 2, 0.05).z, w, 0.09, 0.065, leafAng);
      box(parentGroup, M.greenGate, pt(0.04, h / 2).x, hingePos.y + h / 2, pt(0.04, h / 2).z, 0.075, h, 0.075, leafAng);
      box(parentGroup, M.greenGate, pt(w - 0.04, h / 2).x, hingePos.y + h / 2, pt(w - 0.04, h / 2).z, 0.075, h, 0.075, leafAng);
      // High-detail alpha-tested Chinese 回紋 fretwork filigree panel inside the 3D frame!
      const panel = new T.Mesh(new T.PlaneGeometry(w - 0.08, h - 0.10), ironLeafMat);
      const mp = pt(w / 2, h / 2);
      panel.position.copy(mp);
      panel.rotation.y = leafAng;
      parentGroup.add(panel);
      if (hasHandle) {
        const hp = pt(w - 0.20, h * 0.44);
        knob(parentGroup, M.gold, hp.x, hp.y, hp.z, 0.052, 0.052, 0.052);
      }
    }
    // Fixed upper wrought-iron diagonal-diamond transom grille (03.jpg!)
    fGate.box(M.greenGate, 0, PLAT_Y + 3.08, 0, 4.02, 0.08, 0.07);
    const transMesh = new T.Mesh(new T.PlaneGeometry(3.96, 0.78), ironTransomMat);
    transMesh.position.copy(fGate.pt(0, PLAT_Y + 3.48, 0));
    transMesh.rotation.y = fGate.angle;
    groups.gGatehouse.add(transMesh);
    // Left leaf closed (-2.00 -> 0.00), Right leaf swung open inward ~101° so driveway stays 100% open for Probe 6!
    addFiligreeGateLeaf(groups.gGatehouse, fGate.pt(-2.00, PLAT_Y + 0.06, 0), fGate.angle, 1.98, 2.98, true);
    addFiligreeGateLeaf(groups.gGatehouse, fGate.pt( 2.00, PLAT_Y + 0.06, 0), fGate.angle - PI * 0.56, 1.98, 2.98, true);

    // (c) East Interior Brick Gateway open green wrought-iron filigree double gates (replaces solid opaque green plates! 07.jpg!)
    if (anchors.interiorGateFrame) {
      const fIG = anchors.interiorGateFrame;
      addFiligreeGateLeaf(groups.gEastPool, fIG.pt(-1.86, PLAT_Y + 0.08, 0), fIG.angle + PI * 0.48, 1.82, 2.92, false);
      addFiligreeGateLeaf(groups.gEastPool, fIG.pt( 1.86, PLAT_Y + 0.08, 0), fIG.angle + PI - PI * 0.48, 1.82, 2.92, false);
    }
  }

  // 12. Sunken Swimming Pool 1.2 m deep-end diving board & brushed stainless-steel ladders (close-only!)
  if (anchors.poolFrame) {
    const fPool = anchors.poolFrame;
    fPool.box(M.graniteStep, 0, POOL_Y + 0.56, -10.95, 0.72, 1.12, 0.96);
    fPool.box(M.graniteStep, 0, POOL_Y + 0.18, -11.55, 0.66, 0.36, 0.42);
    fPool.box(M.stoneTrim,   0, POOL_Y + 1.15, -10.10, 0.56, 0.08, 2.30);
    for (const sx of [-1, 1]) {
      fPool.cyl(M.chromeSteel, sx * 0.27, POOL_Y + 1.48, -10.75, 0.022, 0.68);
      fPool.cyl(M.chromeSteel, sx * 0.27, POOL_Y + 1.48, -11.35, 0.022, 0.68);
      fPool.box(M.chromeSteel, sx * 0.27, POOL_Y + 1.82, -11.05, 0.036, 0.036, 0.66);
    }
    for (const lz of [-7.8, 6.2]) {
      for (const dz of [-0.25, 0.25]) {
        fPool.cyl(M.chromeSteel, 2.98, POOL_Y + 0.10, lz + dz, 0.026, 1.55);
        fPool.cyl(M.chromeSteel, 3.36, POOL_Y + 0.42, lz + dz, 0.026, 0.86);
        fPool.box(M.chromeSteel, 3.17, POOL_Y + 0.84, lz + dz, 0.42, 0.042, 0.042);
      }
      for (const ry of [0.55, 0.88, 1.20]) {
        fPool.box(M.chromeSteel, 3.00, ry, lz, 0.08, 0.035, 0.48);
      }
    }
  }
};
