/* Close-up and viewer details for Po Lin Monastery (寶蓮禪寺).
 * Loaded on demand for mapExterior and viewer only — never by distant map.
 * Mounts all five Blender 5.2.6 sculpted geometries identically in both close tiers. */
window.poLinCloseDetails = function poLinCloseDetails(api) {
  const {
    T, M, groups, geos, inst, box, cyl, oct, ball, beam, makeTex, rand,
    anchors, v, lerp, PI, TAU,
  } = api;
  const { gGround, gArchway, gWeituo, gCourt, gMain, gWanfo, gPlanting, gNight } = groups;
  const { boxGeo, cylGeo, tileGeo, sphereGeo, leafGeo } = geos;

  // =========================================================================
  // 1. MOUNT ALL FIVE BLENDER 5.2.6 SCULPTED MESHES (IDENTICAL IN MAP-CLOSE & VIEWER)
  // =========================================================================
  const chiwenGeo = window.poLinChiwen(T);
  for (const c of anchors.chiwens) {
    inst(c.p, chiwenGeo, c.mat, c.pos.x, c.pos.y, c.pos.z, c.scale, c.scale, c.scale, c.rot);
  }

  const cauldronGeo = window.poLinCauldron(T);
  for (const c of anchors.cauldrons) {
    inst(c.p, cauldronGeo, M.bronze, c.pos.x, c.pos.y, c.pos.z, c.scale, c.scale, c.scale, c.rot);
    // Bundle of glowing golden incense sticks rising inside the open hexagonal burner cage
    for (let i = 0; i < 9; i++) {
      const a = (i / 9) * TAU;
      const r = (0.14 + (i % 3) * 0.09) * c.scale;
      cyl(
        c.p, M.brightGold,
        c.pos.x + r * Math.cos(a),
        c.pos.y + 2.18 * c.scale,
        c.pos.z + r * Math.sin(a),
        0.018 * c.scale, 0.56 * c.scale
      );
    }
  }

  const dragonPillarGeo = window.poLinDragonPillar(T);
  for (const d of anchors.dragonPillars) {
    inst(d.p, dragonPillarGeo, M.stoneCarved, d.pos.x, d.pos.y, d.pos.z, 1.0, d.scaleY, 1.0, d.rot);
  }

  const lionGeo = window.poLinGuardianLion(T);
  for (const l of anchors.lions) {
    inst(l.p, lionGeo, M.marble, l.pos.x, l.pos.y, l.pos.z, l.scale, l.scale, l.scale, l.rot);
  }

  const lotusGeo = window.poLinLotusFinial(T);
  for (const p of anchors.lotusPosts) {
    inst(p.p, lotusGeo, M.marble, p.pos.x, p.pos.y, p.pos.z, p.scale, p.scale, p.scale, 0);
  }

  // =========================================================================
  // 2. HIGH-RESOLUTION PERMANENT CALLIGRAPHY PLAQUES
  //    寶蓮禪寺 (Archway & Wei Tuo Hall), 弘傳不朽, 大雄寶殿, 萬佛寶殿, 佛法金城, 地藏殿, 彌陀殿
  // =========================================================================
  const planeGeo = new T.PlaneGeometry(1, 1);
  for (const q of anchors.plaques) {
    const { p, f, u, y, d, w, h, text, vertical = false, reverse = false, back = false, bg, fg, border } = q;
    // Carved wooden / stone backing frame
    f.box(M.gold, u, y, d, w + 0.14, h + 0.14, 0.14);
    f.box(M.mahogany, u, y, d, w + 0.04, h + 0.04, 0.17);
    const cw = vertical ? 256 : 768;
    const ch = vertical ? 640 : 256;
    const tex = makeTex(cw, ch, (c, W, H) => {
      c.fillStyle = bg;
      c.fillRect(0, 0, W, H);
      // Outer ornate frame + inner gilded hairline border
      c.strokeStyle = border;
      c.lineWidth = vertical ? 16 : 14;
      c.strokeRect(8, 8, W - 16, H - 16);
      c.strokeStyle = fg;
      c.lineWidth = 4;
      c.strokeRect(22, 22, W - 44, H - 44);
      // Subtle corner cloud-scroll accents
      for (const sx of [30, W - 30]) {
        for (const sy of [30, H - 30]) {
          c.fillStyle = fg;
          c.beginPath();
          c.arc(sx, sy, 6, 0, TAU);
          c.fill();
        }
      }
      c.fillStyle = fg;
      c.textAlign = "center";
      c.textBaseline = "middle";
      const fontStack = "'Noto Serif CJK TC','Songti TC','Kaiti TC','AR PL UKai TW','PMingLiU',serif";
      if (vertical) {
        const chars = [...text];
        const step = (H - 110) / chars.length;
        c.font = `700 ${Math.round(Math.min(step * 0.78, 112))}px ${fontStack}`;
        chars.forEach((chStr, idx) => {
          c.fillText(chStr, W * 0.52, 65 + (idx + 0.5) * step, W - 64);
        });
        // Signature `筏可` at lower left on Wei Tuo Hall vertical plaque (weituo-02.jpg)
        c.font = `600 28px ${fontStack}`;
        c.fillText("筏", W * 0.22, H - 115);
        c.fillText("可", W * 0.22, H - 80);
      } else {
        const shown = reverse ? [...text].reverse().join("") : text;
        c.font = `700 ${Math.round(H * 0.58)}px ${fontStack}`;
        // Spaced monumental calligraphy across board
        const chars = [...shown];
        const span = W - 110;
        const step = span / chars.length;
        chars.forEach((chStr, idx) => {
          c.fillText(chStr, 55 + (idx + 0.5) * step, H * 0.52, step * 0.92);
        });
      }
    }, false);
    const faceMat = new T.MeshStandardMaterial({ map: tex, roughness: 0.45, metalness: 0.14 });
    const pt = f.pt(u, y, d + (back ? -0.095 : 0.095));
    const faceMesh = new T.Mesh(planeGeo, faceMat);
    faceMesh.position.copy(pt);
    faceMesh.scale.set(w, h, 1);
    faceMesh.rotation.y = f.angle + (back ? PI : 0);
    p.add(faceMesh);
  }

  // =========================================================================
  // 3. MULTI-TIER SONG & QING DOUGONG BRACKETS (青綠藍紫斗拱) & PAINTED FRIEZES
  // =========================================================================
  for (const band of anchors.dougongBands) {
    const { p, a, b, y, outDir, style, tiers } = band;
    const L = a.distanceTo(b);
    const mid = a.clone().lerp(b, 0.5);
    const yaw = Math.atan2(b.x - a.x, b.z - a.z);
    // Polychrome dragon-scroll lintel architrave beneath the bracket band
    box(p, M.frieze, mid.x + outDir.x * 0.10, y - 0.52, mid.z + outDir.z * 0.10, 0.28, 0.56, L, yaw);
    box(p, M.vermilion, mid.x + outDir.x * 0.14, y - 0.16, mid.z + outDir.z * 0.14, 0.34, 0.18, L, yaw);
    // Repeating stepped emerald-green & indigo-blue dougong bracket clusters
    const pitch = style === "song" ? 1.05 : 1.15;
    const count = Math.max(3, Math.round(L / pitch));
    for (let i = 0; i <= count; i++) {
      const t = i / count;
      const q = a.clone().lerp(b, t);
      const bm = i % 2 === 0 ? M.dougongGreen : M.dougongBlue;
      // Stepped outward-cantilevering bracket arms (華栱 / 昂)
      for (let k = 0; k < tiers; k++) {
        const reach = 0.28 + k * 0.20;
        const py = y + k * 0.17;
        const bx = q.x + outDir.x * (0.14 + reach * 0.5);
        const bz = q.z + outDir.z * (0.14 + reach * 0.5);
        box(p, bm, bx, py, bz, 0.26 + reach, 0.13, 0.16 + k * 0.08, yaw);
        // Cross arm (泥道栱 / 瓜子栱) with crisp gold/white cap
        box(p, k === tiers - 1 ? M.gold : bm, q.x + outDir.x * (0.12 + reach), py + 0.06, q.z + outDir.z * (0.12 + reach), 0.14, 0.09, 0.44 + k * 0.14, yaw);
      }
    }
  }

  // Hanging ornate lotus pendants (垂蓮柱) along Wanfo Hall front veranda (wanfo-03.jpg, wanfo-04.jpg)
  for (const pd of anchors.pendants) {
    cyl(pd.p, M.vermilion, pd.pos.x, pd.pos.y + 0.35, pd.pos.z, 0.10, 0.72);
    ball(pd.p, M.plasterWhite, pd.pos.x, pd.pos.y - 0.06, pd.pos.z, 0.16, 0.22, 0.16);
    ball(pd.p, M.gold, pd.pos.x, pd.pos.y - 0.24, pd.pos.z, 0.08, 0.10, 0.08);
  }

  // =========================================================================
  // 4. INTERIOR SANCTUARY DETAILS, CHANDELIERS & STAIR FLOWER BORDERS
  // =========================================================================
  // Main Shrine Hall interior: ornate gilded shrine canopy columns, lotus chandeliers & pink altar railings (main-08.jpg, main-12.jpg)
  const mainFloorY = 4.16;
  for (const sx of [-5.2, -1.75, 1.75, 5.2]) {
    cyl(gMain, M.mahogany, sx, mainFloorY + 2.1, -1.9, 0.12, 4.1);
    cyl(gMain, M.gold, sx, mainFloorY + 2.1, -1.82, 0.05, 3.6);
  }
  box(gMain, M.gold, 0, mainFloorY + 3.95, -1.9, 10.8, 0.32, 0.32);
  // Glowing golden lotus chandeliers visible through open doors (main-08.jpg)
  for (const lx of [-3.4, 0, 3.4]) {
    cyl(gMain, M.bronzeDark, lx, mainFloorY + 3.55, 1.1, 0.03, 1.2);
    cyl(gMain, M.gold, lx, mainFloorY + 2.90, 1.1, 0.62, 0.08);
    for (let k = 0; k < 6; k++) {
      const a = (k / 6) * TAU;
      ball(gMain, M.lampGlow, lx + 0.52 * Math.cos(a), mainFloorY + 2.98, 1.1 + 0.52 * Math.sin(a), 0.11, 0.14, 0.11);
    }
  }
  // Pink-and-gold carved wooden altar railings inside Main Hall (main-12.jpg)
  box(gMain, M.coralPink, 0, mainFloorY + 0.55, 0.2, 7.6, 0.92, 0.12);
  box(gMain, M.gold, 0, mainFloorY + 1.02, 0.2, 7.7, 0.10, 0.16);

  // Main Hall central staircase potted green shrubs & flowering pink hydrangeas (main-02.jpg, np2019-19.jpg)
  for (let i = 0; i < 11; i++) {
    const t = i / 10;
    const sz = lerp(19.2, 10.2, t);
    if (Math.abs(sz - 13.0) < 1.15) continue; // Leave room for mid-stair bronze cauldron
    const sy = lerp(0.18, 3.88, t);
    cyl(gPlanting, M.stoneDark, 0, sy + 0.16, sz, 0.34, 0.32);
    inst(gPlanting, leafGeo, M.foliage[i % M.foliage.length], 0, sy + 0.56, sz, 0.58, 0.44, 0.52, i * 0.7);
    if (i % 2 === 0) {
      ball(gPlanting, M.flowerPink, 0.22, sy + 0.76, sz + 0.12, 0.16, 0.14, 0.16);
      ball(gPlanting, M.flowerPink, -0.20, sy + 0.72, sz - 0.10, 0.15, 0.13, 0.15);
    }
  }

  // Hanging red temple lanterns under Main Hall, Wei Tuo Hall & Wanfo Hall verandas
  const lanternPts = [
    [-11.1, 8.15, 5.6], [-3.7, 8.15, 5.6], [3.7, 8.15, 5.6], [11.1, 8.15, 5.6],
    [-2.75, 3.35, 51.8], [1.35, 3.35, 51.8],
    [-7.4, 11.4, -18.5], [7.4, 11.4, -18.5],
  ];
  for (const [lx, ly, lz] of lanternPts) {
    cyl(gMain, M.bronzeDark, lx, ly + 0.32, lz, 0.025, 0.45);
    ball(gMain, M.vermilion, lx, ly, lz, 0.22, 0.28, 0.22);
    cyl(gMain, M.gold, lx, ly + 0.24, lz, 0.12, 0.06);
    cyl(gMain, M.gold, lx, ly - 0.26, lz, 0.11, 0.06);
  }

  // Po Lin Lotus Pond (七寶蓮池) floating lotus pads & blossoms
  for (let i = 0; i < 16; i++) {
    const a = i * 2.39996;
    const r = 0.85 + (i % 5) * 0.36;
    const lx = 23.0 + r * Math.cos(a), lz = 51.1 + r * Math.sin(a);
    cyl(gPlanting, M.foliage[i % 3], lx, 0.51, lz, 0.26 + (i % 3) * 0.06, 0.03);
    if (i % 4 === 0) ball(gPlanting, M.flowerPink, lx, 0.62, lz, 0.11, 0.13, 0.11);
  }

  // =========================================================================
  // 5. COURTYARD BANYAN, CYPRESS & PLANTER TREES (Positioned strictly off central sightlines)
  // =========================================================================
  function addTree(x, z, y0, h, w, s0) {
    const top = v(x + 0.06 * h, y0 + h * 0.56, z - 0.05 * h);
    beam(gPlanting, M.bark, v(x, y0, z), top, h * 0.042, h * 0.042, cylGeo);
    for (let j = 0; j < 14; j++) {
      const a = j * 2.39996 + s0 * 0.45;
      const r = w * (0.14 + rand() * 0.38);
      const sx = w * (0.18 + rand() * 0.18);
      const sy = sx * (0.64 + rand() * 0.28);
      const sz = sx * (0.76 + rand() * 0.32);
      const p = v(x + r * Math.cos(a), y0 + h * (0.55 + rand() * 0.38), z + r * Math.sin(a));
      if (j < 5) beam(gPlanting, M.bark, top, p, h * 0.016, h * 0.016, cylGeo);
      const rotQ = new T.Quaternion().setFromEuler(new T.Euler((rand() - 0.5) * 0.8, a, (rand() - 0.5) * 0.8));
      inst(gPlanting, leafGeo, M.foliage[(s0 + j) % M.foliage.length], p.x, p.y, p.z, sx, sy, sz, rotQ);
    }
  }

  // Flanking banyan trees around Bell & Drum Towers, Main Hall edges, Wanfo planters & garden borders
  const trees = [
    [-17.2, 23.8, 0, 7.2, 3.8],
    [17.5, 24.0, 0, 7.4, 3.9],
    [18.2, 40.2, 0, 8.2, 4.2],
    [-28.5, 42.5, 0, 7.8, 4.0],
    [-26.5, -13.5, 0, 9.2, 4.8],
    [26.5, -13.5, 0, 8.8, 4.6],
    [-33.5, -24.0, 0, 9.8, 5.2],
    [34.5, -24.0, 0, 9.6, 5.0],
    [-27.5, -43.5, 0, 10.2, 5.4],
    [28.5, -43.5, 0, 10.0, 5.2],
    [-35.0, -40.0, 0, 8.8, 4.6],
    [36.5, -39.0, 0, 9.0, 4.6],
    [0.0, -50.8, 0, 9.2, 4.8],
    [-11.4, -16.84, 7.0, 4.2, 2.3],
    [11.4, -16.84, 7.0, 4.2, 2.3],
    [-13.5, 65.0, 0, 7.0, 3.6],
    [14.5, 65.5, 0, 7.2, 3.8],
    [-34.0, 68.5, 0, 7.6, 4.2],
    [34.5, 65.0, 0, 7.8, 4.4],
  ];
  trees.forEach(([x, z, y0, h, w], i) => addTree(x, z, y0, h, w, i + 1));

  // Potted cypresses flanking Wei Tuo Hall front wall (positioned clear of arch & lanterns, weituo-01.jpg)
  for (const [idx, cx] of [-6.9, -5.2, 3.7, 5.4].entries()) {
    cyl(gPlanting, M.stoneDark, cx, 0.24, 52.3, 0.34, 0.48);
    for (let k = 0; k < 6; k++) {
      const r = lerp(0.76, 0.18, k / 5);
      const q = new T.Quaternion().setFromEuler(new T.Euler(0.15 * k, idx + k * 1.1, 0.1 * k));
      inst(gPlanting, leafGeo, M.foliage[(idx + k) % 4], cx + (k % 2 ? 0.06 : -0.06), 0.92 + k * 0.56, 52.3, r, 0.54, r * 0.9, q);
    }
  }

  // =========================================================================
  // 6. NIGHT ILLUMINATION (Visible ONLY when view === "night")
  // =========================================================================
  const nightLights = [
    [0, 7.2, 2.0, "#ffcf78", 120, 36],     // Main Hall warm sanctuary glow
    [0, 10.5, -18.5, "#ffd07a", 160, 48],  // Wanfo Hall front veranda glow
    [0, 21.0, -16.0, "#ffbb66", 110, 45],  // Wanfo Hall upper eaves warm uplight
    [-0.7, 3.2, 48.0, "#ffcb75", 75, 24],  // Wei Tuo Hall arched passage warm interior
    [-1.0, 6.2, 74.5, "#ffd990", 65, 22],  // Mountain Gate archway uplight
  ];
  for (const [x, y, z, col, intensity, dist] of nightLights) {
    const ptL = new T.PointLight(col, intensity, dist, 1.7);
    ptL.position.set(x, y, z);
    gNight.add(ptL);
  }
};
