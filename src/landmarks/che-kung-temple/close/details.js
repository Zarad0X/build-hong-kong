/* Close-up and viewer details for Sha Tin Che Kung Temple (沙田車公廟).
 * Loaded on demand for mapExterior and viewer only — never by distant map.
 * Mounts all six Blender 5.2.6 LTS sculpted geometries identically in both close tiers. */
window.cheKungCloseDetails = function cheKungCloseDetails(api) {
  const {
    T, M, groups, geos, inst, box, cyl, ball, makeTex, rand,
    anchors, treeSpots, lerp, PI, TAU,
  } = api;
  const { gGate, gCloister, gCourt, gMain, gOld, gPlanting, gNight } = groups;
  const { leafGeo } = geos;

  // =========================================================================
  // 1. MOUNT ALL SIX BLENDER 5.2.6 SCULPTED MESHES (IDENTICAL IN MAP-CLOSE & VIEWER)
  // =========================================================================
  const ridgeDragonGeo = window.cheKungRidgeDragon(T);
  for (const d of anchors.ridgeDragons) {
    inst(d.p, ridgeDragonGeo, M.ridgeDragon, d.pos.x, d.pos.y, d.pos.z, d.scale, d.scale, d.scale, d.rot);
  }

  const lionGeo = window.cheKungGuardianLion(T);
  for (const l of anchors.lions) {
    inst(l.p, lionGeo, M.carvedStone, l.pos.x, l.pos.y, l.pos.z, l.scale, l.scale, l.scale, l.rot);
  }

  const warriorGeo = window.cheKungWarriorStatue(T);
  for (const w of anchors.warriors) {
    inst(w.p, warriorGeo, M.carvedStone, w.pos.x, w.pos.y, w.pos.z, w.scale, w.scale, w.scale, w.rot);
  }

  const cauldronGeo = window.cheKungIncenseCauldron(T);
  for (const c of anchors.cauldrons) {
    inst(c.p, cauldronGeo, M.bronze, c.pos.x, c.pos.y, c.pos.z, c.scale, c.scale, c.scale, c.rot);
    // Glowing bundles of red & gold joss sticks rising inside the pagoda cauldron
    for (let i = 0; i < 9; i++) {
      const a = (i / 9) * TAU;
      const r = (0.12 + (i % 3) * 0.08) * c.scale;
      cyl(
        c.p, i % 2 ? M.crimsonBright : M.brightGold,
        c.pos.x + r * Math.cos(a),
        c.pos.y + 1.98 * c.scale,
        c.pos.z + r * Math.sin(a),
        0.016 * c.scale, 0.54 * c.scale
      );
    }
  }

  const windmillGeo = window.cheKungFortuneWindmill(T);
  for (const wm of anchors.windmills) {
    inst(wm.p, windmillGeo, M.brass, wm.pos.x, wm.pos.y, wm.pos.z, wm.scale, wm.scale, wm.scale, wm.rot);
  }

  if (anchors.cheKung) {
    const ckGeo = window.cheKungDeityStatue(T);
    const d = anchors.cheKung;
    inst(d.p, ckGeo, M.brightGold, d.pos.x, d.pos.y, d.pos.z, d.scale, d.scale, d.scale, 0);
  }

  // =========================================================================
  // 2. PERMANENT CALLIGRAPHY PLAQUES & HISTORIC COUPLETS
  //    車公廟, 保境安民, 車公殿, 鐘樓, 鼓樓, 車公古廟, 車大元帥 & verified couplets
  // =========================================================================
  const planeGeo = new T.PlaneGeometry(1, 1);
  const fontStack = "'Noto Serif CJK TC','Songti TC','Kaiti TC','AR PL UKai TW','PMingLiU',serif";

  for (const q of anchors.plaques) {
    const { p, f, u, y, d, w, h, text, reverse = false, back = false, bg, fg, border } = q;
    f.box(M.gold, u, y, d, w + 0.14, h + 0.14, 0.12);
    f.box(M.charcoalBeam, u, y, d, w + 0.04, h + 0.04, 0.15);
    const tex = makeTex(768, 256, (c, W, H) => {
      c.fillStyle = bg;
      c.fillRect(0, 0, W, H);
      c.strokeStyle = border;
      c.lineWidth = 14;
      c.strokeRect(8, 8, W - 16, H - 16);
      c.strokeStyle = fg;
      c.lineWidth = 4;
      c.strokeRect(24, 24, W - 48, H - 48);
      for (const sx of [34, W - 34]) {
        for (const sy of [34, H - 34]) {
          c.fillStyle = fg;
          c.beginPath();
          c.arc(sx, sy, 6, 0, TAU);
          c.fill();
        }
      }
      c.fillStyle = fg;
      c.textAlign = "center";
      c.textBaseline = "middle";
      const shown = reverse ? [...text].reverse().join("") : text;
      const chars = [...shown];
      c.font = `700 ${Math.round(H * 0.56)}px ${fontStack}`;
      const span = W - 120;
      const step = span / chars.length;
      chars.forEach((chStr, idx) => {
        c.fillText(chStr, 60 + (idx + 0.5) * step, H * 0.52, step * 0.90);
      });
    }, false);
    const faceMat = new T.MeshStandardMaterial({ map: tex, roughness: 0.42, metalness: 0.18 });
    const pt = f.pt(u, y, d + (back ? -0.09 : 0.09));
    const faceMesh = new T.Mesh(planeGeo, faceMat);
    faceMesh.position.copy(pt);
    faceMesh.scale.set(w, h, 1);
    faceMesh.rotation.y = f.angle + (back ? PI : 0);
    p.add(faceMesh);
  }

  for (const cp of anchors.couplets) {
    const { p, f, u, y, d, w, h, text, back = false, bg = "#1c1b19", fg = "#e9ca62" } = cp;
    const tex = makeTex(192, 1024, (c, W, H) => {
      c.fillStyle = bg;
      c.fillRect(0, 0, W, H);
      c.strokeStyle = fg;
      c.lineWidth = 5;
      c.strokeRect(10, 10, W - 20, H - 20);
      c.fillStyle = fg;
      c.textAlign = "center";
      c.textBaseline = "middle";
      const chars = [...text];
      const pad = 44;
      const step = (H - pad * 2) / chars.length;
      c.font = `700 ${Math.round(Math.min(step * 0.78, 108))}px ${fontStack}`;
      chars.forEach((chStr, idx) => {
        c.fillText(chStr, W * 0.5, pad + (idx + 0.5) * step, W - 36);
      });
    }, false);
    const faceMat = new T.MeshStandardMaterial({ map: tex, roughness: 0.46, metalness: 0.16 });
    const pt = f.pt(u, y, d + (back ? -0.02 : 0.02));
    const faceMesh = new T.Mesh(planeGeo, faceMat);
    faceMesh.position.copy(pt);
    faceMesh.scale.set(w, h, 1);
    faceMesh.rotation.y = f.angle + (back ? PI : 0);
    p.add(faceMesh);
  }

  // =========================================================================
  // 3. MAIN HALL SANCTUARY DETAILS: `車大元帥` GOLDEN TABLET RACK, LAMP TOWERS,
  //    WEAPON RACKS & HANGING PALACE LANTERNS (interior-2018.jpg, ck-windmill-altar.jpg)
  // =========================================================================
  const hallY = 0.72;

  // Permanent golden prayer tablet board `車大元帥` standing left of Che Kung altar (interior-2018.jpg)
  {
    const tabTex = makeTex(384, 512, (c, W, H) => {
      c.fillStyle = "#e8c456";
      c.fillRect(0, 0, W, H);
      c.strokeStyle = "#7c521c";
      c.lineWidth = 8;
      c.strokeRect(6, 6, W - 12, H - 12);
      const cols = 4, rows = 4;
      const cw = (W - 24) / cols, ch = (H - 24) / rows;
      c.font = `700 22px ${fontStack}`;
      c.textAlign = "center";
      c.textBaseline = "middle";
      for (let r = 0; r < rows; r++) {
        for (let col = 0; col < cols; col++) {
          const x = 12 + col * cw, y = 12 + r * ch;
          c.strokeStyle = "#9c6d24";
          c.lineWidth = 2;
          c.strokeRect(x + 3, y + 3, cw - 6, ch - 6);
          c.fillStyle = "#5a2414";
          c.fillText("車", x + cw / 2, y + ch * 0.22);
          c.fillText("大", x + cw / 2, y + ch * 0.44);
          c.fillText("元", x + cw / 2, y + ch * 0.66);
          c.fillText("帥", x + cw / 2, y + ch * 0.86);
        }
      }
    }, false);
    box(gMain, M.darkWood, -7.8, hallY + 1.42, -13.2, 1.95, 2.55, 0.16, 0.35);
    const tabMat = new T.MeshStandardMaterial({ map: tabTex, roughness: 0.42, metalness: 0.32 });
    const tabMesh = new T.Mesh(planeGeo, tabMat);
    tabMesh.position.set(-7.75, hallY + 1.44, -13.10);
    tabMesh.scale.set(1.80, 2.35, 1);
    tabMesh.rotation.y = 0.35;
    gMain.add(tabMesh);
  }

  // Conical golden prayer-lamp pagodas (祈福光明燈塔) & ceremonial weapon racks (儀仗兵器架) flanking Che Kung
  for (const sx of [-1, 1]) {
    // Two glowing golden lamp pagodas per side
    for (const [ox, oz, h] of [[sx * 4.5, -14.0, 2.6], [sx * 5.8, -14.2, 1.85]]) {
      box(gMain, M.granite, ox, hallY + 0.56, oz, 1.05, 1.12, 1.05);
      cyl(gMain, M.lampGlow, ox, hallY + 1.12 + h / 2, oz, 0.38, h);
      cyl(gMain, M.emeraldTile, ox, hallY + 1.24 + h, oz, 0.52, 0.24);
      ball(gMain, M.brightGold, ox, hallY + 1.48 + h, oz, 0.14, 0.18, 0.14);
    }
    // Traditional dark-bronze ceremonial halberd / spear rack (ck-windmill-altar.jpg)
    box(gMain, M.darkWood, sx * 7.8, hallY + 0.62, -8.2, 2.6, 0.14, 0.32);
    box(gMain, M.darkWood, sx * 7.8, hallY + 1.75, -8.2, 2.6, 0.10, 0.22);
    for (let k = -2; k <= 2; k++) {
      cyl(gMain, M.bronzeDark, sx * 7.8 + k * 0.48, hallY + 1.85, -8.2, 0.032, 3.4);
      ball(gMain, M.brightGold, sx * 7.8 + k * 0.48, hallY + 3.65, -8.2, 0.08, 0.22, 0.04);
    }
  }

  // Hanging ornate crimson-and-gold palace lanterns inside Main Hall (interior-2018.jpg, interior-2025-03.jpg)
  for (const [lx, lz] of [[-5.2, -9.2], [5.2, -9.2], [-2.8, -8.4], [2.8, -8.4], [0, -7.6]]) {
    cyl(gMain, M.charcoalBeam, lx, 10.6, lz, 0.025, 3.6);
    cyl(gMain, M.lanternRed, lx, 8.2, lz, 0.42, 1.25);
    cyl(gMain, M.gold, lx, 8.86, lz, 0.48, 0.12);
    cyl(gMain, M.gold, lx, 7.54, lz, 0.48, 0.12);
    cyl(gMain, M.crimsonBright, lx, 7.12, lz, 0.08, 0.65);
  }

  // Painted hanging traditional lanterns flanking Old Che Kung Temple doorway (old-temple-1.jpg)
  for (const sx of [-1, 1]) {
    cyl(gOld, M.charcoalBeam, sx * 1.15, 3.15, -25.85, 0.02, 0.75);
    ball(gOld, M.lampGlow, sx * 1.15, 2.48, -25.85, 0.38, 0.42, 0.38);
    cyl(gOld, M.crimsonBright, sx * 1.15, 2.92, -25.85, 0.24, 0.08);
    cyl(gOld, M.crimsonBright, sx * 1.15, 2.04, -25.85, 0.22, 0.08);
  }

  // Festive rows of shimmering red-gold windmills displayed along SE cloister (front-2025-04.jpg)
  for (const rk of anchors.windmillRacks) {
    const L = rk.a.distanceTo(rk.b);
    const n = Math.max(4, Math.round(L / 1.15));
    for (let i = 0; i <= n; i++) {
      const p = rk.a.clone().lerp(rk.b, i / n);
      cyl(gCloister, M.darkWood, p.x, p.y - 0.38, p.z, 0.025, 0.95);
      // Sparkling red & gold pinwheel rosette clusters
      const ox = (rk.faceX || 0) * 0.12, oz = (rk.faceZ || 0) * 0.12;
      ball(gCloister, i % 2 ? M.crimsonBright : M.brightGold, p.x + ox, p.y + 0.14, p.z + oz, 0.26, 0.26, 0.08);
      ball(gCloister, i % 2 ? M.brightGold : M.crimsonBright, p.x + ox, p.y + 0.48, p.z + oz, 0.20, 0.20, 0.07);
    }
  }

  // =========================================================================
  // 4. MULTI-CROWN SUBTROPICAL BANYAN & FICUS TREES (ROOTED AT Y = 0)
  // =========================================================================
  for (const [tx, tz, th] of treeSpots) {
    const trunkH = th * 0.40;
    cyl(gPlanting, M.bark, tx, trunkH * 0.48, tz, 0.22, trunkH);
    // Low granite planter kerb for courtyard trees inside walls
    if (Math.abs(tx) < 25 && tz > 0 && tz < 25) {
      box(gPlanting, M.granite, tx, 0.16, tz, 1.9, 0.32, 1.9);
    }
    const baseY = th * 0.62;
    const clusters = 7;
    for (let c = 0; c < clusters; c++) {
      const a = (c / clusters) * TAU + rand() * 0.45;
      const rad = c === 0 ? 0 : th * (0.14 + rand() * 0.11);
      const cx = tx + Math.cos(a) * rad;
      const cz = tz + Math.sin(a) * rad;
      const cy = baseY + (c === 0 ? th * 0.16 : (rand() - 0.32) * th * 0.16);
      const sx = th * (0.24 + rand() * 0.10);
      const sy = th * (0.17 + rand() * 0.08);
      const fm = M.foliage[Math.floor(rand() * M.foliage.length)];
      inst(gPlanting, leafGeo, fm, cx, cy, cz, sx, sy, sx, rand() * TAU);
    }
  }

  // =========================================================================
  // 5. WARM NIGHT ILLUMINATION (VISIBLE ONLY IN VIEWER `night` VIEW)
  // =========================================================================
  {
    const glowMat = new T.MeshBasicMaterial({ color: "#ffd884" });
    const warmWash = new T.MeshBasicMaterial({ color: "#ffbe58", transparent: true, opacity: 0.42, depthWrite: false });
    const redGlow = new T.MeshBasicMaterial({ color: "#ff5c38" });
    // Glowing Main Hall colonnade lanterns, fascia uplights & warm sanctuary doorway glow
    for (const cx of [-10, -5, 0, 5, 10]) {
      ball(gNight, glowMat, cx, 6.45, -2.5, 0.26, 0.26, 0.26);
    }
    for (let i = 0; i < 13; i++) {
      box(gNight, warmWash, lerp(-18.8, 18.8, i / 12), 8.52, -1.58, 2.35, 1.18, 0.08);
    }
    box(gNight, warmWash, 0, 2.8, -5.8, 12.0, 4.4, 0.2);
    for (const [lx, lz] of [[-5.2, -9.2], [5.2, -9.2], [-2.8, -8.4], [2.8, -8.4], [0, -7.6]]) {
      cyl(gNight, redGlow, lx, 8.2, lz, 0.45, 1.28);
    }
    // Glowing Incense Pavilion soffit lamps, cloister corridor lights & Bell/Drum Tower interior glow
    for (const px of [-3.4, 0, 3.4]) {
      ball(gNight, glowMat, px, 3.50, 12.05, 0.28, 0.12, 0.28);
    }
    box(gNight, warmWash, 26.8, 5.2, 12.1, 0.4, 2.3, 4.0);
    box(gNight, warmWash, -27.1, 5.2, 11.1, 0.4, 2.3, 4.0);
    for (const cz of [-16, -8, 0, 19]) {
      ball(gNight, glowMat, 27.6, 3.0, cz, 0.20, 0.14, 0.20);
      ball(gNight, glowMat, -27.2, 3.0, cz, 0.20, 0.14, 0.20);
    }
    // Glowing Main Gate twin-globe lamps, plaque uplight & passage glow
    box(gNight, warmWash, 0, 5.72, 36.22, 3.7, 1.12, 0.08);
    box(gNight, warmWash, 0, 2.3, 31.2, 4.2, 3.4, 0.2);
    for (const lx of [-10.6, 10.6]) {
      for (const dy of [-0.55, 0.55]) {
        ball(gNight, glowMat, lx + dy * 0.9, 4.10, 37.7, 0.26, 0.26, 0.26);
      }
    }
    for (const sx of [-1, 1]) {
      ball(gNight, redGlow, sx * 1.15, 2.48, -25.85, 0.42, 0.46, 0.42);
    }
  }
};
