/* Close-up heritage details & Blender 5.2.6 LTS sculpted asset mounting for King Yin Lei (景賢里).
 * Loaded ONLY in mapExterior & viewer (ZERO distant "map" leakage).
 * Mounts all 5 deterministic Blender geometries identically in mapExterior and viewer:
 *   1. kylRidgeOrnament   (屋脊捲草龍吻 / 鴟吻)
 *   2. kylLotusPearlFinial (寶珠蓮花頂)
 *   3. kylScreenMedallion  (照壁 2.86 米圓形回紋漏窗)
 *   4. kylScrollBracket    (水磨石雀替 / 捲雲托架)
 *   5. kylGardenUrn        (前院欄杆雕花石缽)
 * Plus authentic permanent heritage signage (「景賢里」金字石額、45 號門牌、古蹟銘牌),
 * wrought-iron emerald geometric Chinese gates, 3D swastika terrazzo railings, multi-tier dougong brackets,
 * wall lanterns, potted shrubs, and pool ladders. */
window.kingYinLeiDetails = function kingYinLeiDetails(ctx) {
  const { T, M, anchors, inst, box, cyl, ball, beam, makeTex, groups, PLAT_Y } = ctx;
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

  // 1. Mount Blender Ridge Dragon Ornaments (kylRidgeOrnament)
  if (typeof window.kylRidgeOrnament === "function") {
    mountInstanced(window.kylRidgeOrnament(T), anchors.ridgeOrnaments);
  }

  // 2. Mount Blender Lotus-and-Pearl Rooftop Finials (kylLotusPearlFinial)
  if (typeof window.kylLotusPearlFinial === "function") {
    mountInstanced(window.kylLotusPearlFinial(T), anchors.pearlFinials);
  }

  // 3. Mount Blender Hero South Screen Wall Circular Pierced Medallion (kylScreenMedallion)
  if (typeof window.kylScreenMedallion === "function" && anchors.screenMedallion) {
    const sm = anchors.screenMedallion;
    const mesh = new T.Mesh(window.kylScreenMedallion(T), sm.mat);
    mesh.position.copy(sm.pos);
    mesh.rotation.y = sm.rot ?? 0;
    sm.p.add(mesh);
  }

  // 4. Mount Blender Carved Cloud-Scroll Column Brackets (kylScrollBracket)
  if (typeof window.kylScrollBracket === "function") {
    mountInstanced(window.kylScrollBracket(T), anchors.scrollBrackets);
  }

  // 5. Mount Blender Fluted Parapet Garden Urns (kylGardenUrn) + sculpted floral mounds inside each urn!
  if (typeof window.kylGardenUrn === "function") {
    mountInstanced(window.kylGardenUrn(T), anchors.gardenUrns);
    for (let i = 0; i < anchors.gardenUrns.length; i++) {
      const u = anchors.gardenUrns[i];
      const sc = u.scale ?? 1.0;
      const top = u.pos.clone().add(new T.Vector3(0, 0.72 * sc, 0));
      ball(u.p, i % 2 === 0 ? M.bloomRed : M.foliage[1], top.x, top.y, top.z, 0.24 * sc, 0.18 * sc, 0.24 * sc);
    }
  }

  // 6. Multi-tier Cantilevered Lingnan Dougong Bracket Clusters (斗拱) along main & pavilion eaves
  for (const db of anchors.dougongBands) {
    const dir = db.b.clone().sub(db.a);
    const L = dir.length();
    const n = Math.max(2, Math.floor(L / db.step));
    const ang = Math.atan2(dir.x, dir.z) + PI / 2;
    for (let i = 0; i <= n; i++) {
      const p = db.a.clone().lerp(db.b, i / n);
      box(db.p, M.bracketDk, p.x, db.y - 0.16, p.z, 0.16, 0.22, db.depth * 0.65, ang);
      box(db.p, M.eaveTimber, p.x, db.y + 0.04, p.z, 0.24, 0.16, db.depth * 0.92, ang);
      box(db.p, M.eaveTimber, p.x, db.y + 0.20, p.z, 0.34, 0.14, db.depth * 1.18, ang);
    }
  }

  // 7. Authentic 3D Swastika / Key-Fret Terrazzo Railings (卍字紋矮牆 · Corridor Pavilion & Hexagonal Pavilion!)
  for (const sr of anchors.swastikaRails) {
    const dir = sr.b.clone().sub(sr.a);
    const L = dir.length();
    const ang = Math.atan2(dir.x, dir.z) + PI / 2;
    const mid = sr.a.clone().lerp(sr.b, 0.5);
    // Top handrail coping & bottom sill plinth
    box(sr.p, sr.mat, mid.x, sr.y + 0.07, mid.z, L, 0.14, 0.20, ang);
    box(sr.p, sr.mat, mid.x, sr.y + sr.h - 0.06, mid.z, L + 0.06, 0.12, 0.24, ang);
    // Repeated interlocking fretwork panels
    const cells = Math.max(2, Math.round(L / 0.62));
    const cw = L / cells;
    const innerH = sr.h - 0.26;
    const cy = sr.y + 0.14 + innerH * 0.5;
    for (let i = 0; i < cells; i++) {
      const p0 = sr.a.clone().lerp(sr.b, (i + 0.5) / cells);
      const pm = sr.a.clone().lerp(sr.b, i / cells);
      // Vertical post between cells
      box(sr.p, sr.mat, pm.x, cy, pm.z, 0.075, innerH, 0.14, ang);
      // Interlocking swastika-fret crossbars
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

  // 8. Potted Green Glazed Ceramic Shrubs ringing the Front Garden Lawn (04_Garden, DM085_1)
  for (const ps of anchors.pottedShrubs) {
    cyl(ps.p, ps.potMat, ps.pos.x, ps.pos.y + 0.24, ps.pos.z, ps.r * 0.72, 0.48);
    cyl(ps.p, ps.potMat, ps.pos.x, ps.pos.y + 0.48, ps.pos.z, ps.r * 0.82, 0.07);
    ball(ps.p, M.foliage[0], ps.pos.x, ps.pos.y + 0.74, ps.pos.z, ps.r * 1.05, ps.r * 0.82, ps.r * 1.05);
  }

  // 9. Black Hexagonal Heritage Wall Lanterns on Exterior Gatehouse Piers (07_032, DM085_2)
  for (const wl of anchors.wallLanterns) {
    const p = wl.pos;
    box(wl.p, M.blackIron, p.x, p.y - 0.24, p.z, 0.12, 0.16, 0.22, wl.rot);
    cyl(wl.p, M.lampGlobe, p.x, p.y, p.z, 0.14, 0.34, wl.rot);
    cyl(wl.p, M.blackIron, p.x, p.y + 0.24, p.z, 0.19, 0.14, wl.rot);
    ball(wl.p, M.blackIron, p.x, p.y + 0.35, p.z, 0.05, 0.07, 0.05);
  }

  // 10. Permanent Authentic Heritage Signage & Wrought-Iron Emerald Lattice Gates (07_032, DM085_2, DM085_3)
  if (anchors.gatehouseFrame) {
    const fGate = anchors.gatehouseFrame;

    // (a) Gilded stone calligraphy plaque 「景賢里」 (right-to-left: 里賢景, matching DM085_2.jpg!)
    const plaqueTex = makeTex(512, 224, (c, w, h) => {
      c.fillStyle = "#c8c5bc"; // bright washed grey-cream stone tablet
      c.fillRect(0, 0, w, h);
      // Ornate gold double-line & corner-fret border (DM085_2)
      c.strokeStyle = "#e6bc4a";
      c.lineWidth = 10;
      c.strokeRect(10, 10, w - 20, h - 20);
      c.lineWidth = 4;
      c.strokeRect(22, 22, w - 44, h - 44);
      // Crisp dark shadow + bright gilded calligraphy characters right-to-left: 里 賢 景
      c.textAlign = "center";
      c.textBaseline = "middle";
      c.font = "bold 108px 'Noto Serif TC','Songti TC','PMingLiU','SimSun',serif";
      const chars = [["里", w * 0.25], ["賢", w * 0.50], ["景", w * 0.75]];
      for (const [ch, cx] of chars) {
        c.fillStyle = "rgba(42,28,8,0.62)";
        c.fillText(ch, cx + 4, h * 0.53 + 4);
        c.fillStyle = "#f5cb52";
        c.fillText(ch, cx, h * 0.53);
      }
      // Small vertical gilded date/signature inscriptions flanking right & left (DM085_2)
      c.font = "bold 18px 'Noto Serif TC',serif";
      c.fillStyle = "#d6ab42";
      const rCol = ["戊", "午", "年", "秋", "月"];
      const lCol = ["邱", "子", "文", "題"];
      rCol.forEach((ch, idx) => c.fillText(ch, w * 0.915, 52 + idx * 28));
      lCol.forEach((ch, idx) => c.fillText(ch, w * 0.085, 68 + idx * 28));
    }, false);
    const plaqueMat = new T.MeshStandardMaterial({ map: plaqueTex, roughness: 0.42, metalness: 0.36 });
    const pPlaq = fGate.pt(0, PLAT_Y + 4.66, 0.40);
    const plaqMesh = new T.Mesh(new T.BoxGeometry(1.96, 0.86, 0.07), plaqueMat);
    plaqMesh.position.copy(pPlaq);
    plaqMesh.rotation.y = fGate.angle;
    groups.gGatehouse.add(plaqMesh);

    // 8 Carved circular stone floral medallions flanking the 「景賢里」 plaque (DM085_2!)
    const medCoords = [
      [-1.50, 4.66], [1.50, 4.66],
      [-1.12, 5.18], [0.0, 5.18], [1.12, 5.18],
      [-1.12, 4.14], [0.0, 4.14], [1.12, 4.14],
    ];
    const qMed = new T.Quaternion().setFromEuler(new T.Euler(PI / 2, fGate.angle, 0, "YXZ"));
    for (const [mu, my] of medCoords) {
      const mp = fGate.pt(mu, PLAT_Y + my, 0.39);
      inst(groups.gGatehouse, new T.CylinderGeometry(0.15, 0.16, 0.06, 10), M.stoneTrim, mp.x, mp.y, mp.z, 1, 1, 1, qMed);
    }

    // (b) Permanent House Number 「45」 plaque on approach wall right of gatehouse (DM085_3.jpg!)
    const num45Tex = makeTex(256, 160, (c, w, h) => {
      c.fillStyle = "#8a322d"; // deep terracotta red tablet
      c.fillRect(0, 0, w, h);
      c.strokeStyle = "#c86c5a";
      c.lineWidth = 10;
      c.strokeRect(8, 8, w - 16, h - 16);
      c.font = "bold 104px Georgia,serif";
      c.textAlign = "center";
      c.textBaseline = "middle";
      c.lineWidth = 5;
      c.strokeStyle = "#d9d2be";
      c.strokeText("45", w / 2, h / 2 + 4);
      c.fillStyle = "#1b6e50"; // crisp emerald green raised numerals (DM085_3!)
      c.fillText("45", w / 2, h / 2 + 4);
    }, false);
    const num45Mat = new T.MeshStandardMaterial({ map: num45Tex, roughness: 0.56 });
    const fWallR = {
      pt: (u, y, d) => {
        const base = fGate.pt(3.15, 0, 4.40);
        const a = fGate.angle - PI / 2;
        return new T.Vector3(base.x + u * Math.cos(a) + d * Math.sin(a), y, base.z - u * Math.sin(a) + d * Math.cos(a));
      },
      angle: fGate.angle - PI / 2,
    };
    const m45 = new T.Mesh(new T.BoxGeometry(0.86, 0.54, 0.06), num45Mat);
    m45.position.copy(fWallR.pt(-0.85, PLAT_Y + 1.88, 0.24));
    m45.rotation.y = fWallR.angle;
    groups.gGatehouse.add(m45);

    // Small pier 「45」 house number on left gate pier (07_032.JPG)
    const m45Small = new T.Mesh(new T.BoxGeometry(0.26, 0.16, 0.04), num45Mat);
    m45Small.position.copy(fGate.pt(-2.48, PLAT_Y + 2.22, 0.43));
    m45Small.rotation.y = fGate.angle;
    groups.gGatehouse.add(m45Small);

    // (c) Permanent AMO Declared Monument bilingual heritage plaque inside gate approach (45 STUBBS ROAD)
    const amoTex = makeTex(384, 256, (c, w, h) => {
      c.fillStyle = "#3a3228";
      c.fillRect(0, 0, w, h);
      c.strokeStyle = "#cfa95a";
      c.lineWidth = 8;
      c.strokeRect(10, 10, w - 20, h - 20);
      c.fillStyle = "#e8cf86";
      c.textAlign = "center";
      c.font = "bold 34px 'Noto Serif TC',serif";
      c.fillText("法定古蹟 · 景賢里", w / 2, 62);
      c.font = "bold 24px Georgia,serif";
      c.fillText("DECLARED MONUMENT", w / 2, 112);
      c.font = "bold 28px Georgia,serif";
      c.fillText("KING YIN LEI", w / 2, 148);
      c.font = "20px sans-serif";
      c.fillText("司徒拔道 45 號 · 45 STUBBS ROAD", w / 2, 198);
      c.font = "16px sans-serif";
      c.fillText("古物古蹟辦事處 · Antiquities & Monuments Office", w / 2, 228);
    }, false);
    const amoMesh = new T.Mesh(new T.BoxGeometry(0.76, 0.52, 0.05), new T.MeshStandardMaterial({ map: amoTex, roughness: 0.45, metalness: 0.45 }));
    amoMesh.position.copy(fGate.pt(-2.95, PLAT_Y + 1.55, 0.44));
    amoMesh.rotation.y = fGate.angle;
    groups.gGatehouse.add(amoMesh);

    // (d) Intricate Emerald-Green Wrought-Iron Chinese Lattice Double Gates (07_032.JPG: left closed, right swung open!)
    function addLatticeGateLeaf(hingePos, leafAng, w, h) {
      const ca = Math.cos(leafAng), sa = Math.sin(leafAng);
      const pt = (u, y) => new T.Vector3(hingePos.x + u * ca, hingePos.y + y, hingePos.z - u * sa);
      // Outer iron frame
      box(groups.gGatehouse, M.greenGate, pt(w / 2, h - 0.04).x, hingePos.y + h - 0.04, pt(w / 2, h - 0.04).z, w, 0.08, 0.07, leafAng);
      box(groups.gGatehouse, M.greenGate, pt(w / 2, 0.06).x, hingePos.y + 0.06, pt(w / 2, 0.06).z, w, 0.10, 0.07, leafAng);
      box(groups.gGatehouse, M.greenGate, pt(0.04, h / 2).x, hingePos.y + h / 2, pt(0.04, h / 2).z, 0.08, h, 0.08, leafAng);
      box(groups.gGatehouse, M.greenGate, pt(w - 0.04, h / 2).x, hingePos.y + h / 2, pt(w - 0.04, h / 2).z, 0.08, h, 0.08, leafAng);
      // Horizontal mid-rails & vertical stiles forming Chinese geometric key-fretwork
      for (const yf of [0.24, 0.52, 0.78]) {
        const p = pt(w / 2, h * yf);
        box(groups.gGatehouse, M.greenGate, p.x, p.y, p.z, w - 0.08, 0.055, 0.055, leafAng);
      }
      for (let i = 1; i <= 5; i++) {
        const p = pt((w * i) / 6, h / 2);
        box(groups.gGatehouse, M.greenGate, p.x, p.y, p.z, 0.042, h - 0.10, 0.048, leafAng);
      }
      // Brass ring-pull handle
      const hp = pt(w - 0.22, h * 0.44);
      ball(groups.gGatehouse, M.gold, hp.x, hp.y, hp.z, 0.055, 0.055, 0.055);
    }
    // Fixed upper wrought-iron Chinese lattice transom grille spanning the gateway header (07_032.JPG!)
    fGate.box(M.greenGate, 0, PLAT_Y + 3.12, 0, 4.02, 0.08, 0.07);
    for (let u = -1.70; u <= 1.71; u += 0.425) {
      fGate.box(M.greenGate, u, PLAT_Y + 3.48, 0, 0.045, 0.72, 0.05);
    }
    fGate.box(M.greenGate, 0, PLAT_Y + 3.48, 0, 3.96, 0.045, 0.05);
    // Left gate leaf closed (-2.00 -> 0.00), Right gate leaf swung open inward ~82° so driveway stays passable!
    addLatticeGateLeaf(fGate.pt(-2.00, PLAT_Y + 0.06, 0), fGate.angle, 1.98, 2.98);
    addLatticeGateLeaf(fGate.pt( 2.00, PLAT_Y + 0.06, 0), fGate.angle - PI * 0.56, 1.98, 2.98);
  }

  // (e) Interior Gateway swung-open emerald wrought-iron double gates (13_景賢里.JPG!)
  if (anchors.interiorGateFrame) {
    const fIG = anchors.interiorGateFrame;
    for (const sx of [-1, 1]) {
      const hp = fIG.pt(sx * 1.86, PLAT_Y + 0.08, 0);
      const leafA = fIG.angle + sx * PI * 0.52;
      const ca = Math.cos(leafA), sa = Math.sin(leafA);
      const mid = new T.Vector3(hp.x + sx * -0.92 * ca, PLAT_Y + 1.56, hp.z - sx * -0.92 * sa);
      box(groups.gEastPool, M.greenGate, mid.x, mid.y, mid.z, 1.82, 2.92, 0.06, leafA);
    }
  }
};
