/* Close-up and viewer details for Ten Thousand Buddhas Monastery (萬佛寺).
 * Loaded on demand for mapExterior and viewer only — never by distant map.
 * Mounts all seven Blender 5.2.6 sculpted meshes identically in both close tiers. */
window.tenThousandBuddhasCloseDetails = function tenThousandBuddhasCloseDetails(api) {
  const {
    T, M, PLAZA_Y, groups, geos, inst, box, cyl, hex, ball, beam, quad, frame,
    makeTex, rand, anchors, hallF, eastF, v, lerp, PI, TAU,
  } = api;
  const { gTerrain, gPagoda, gMain, gPavilion, gWings, gSouthPavs, gPlanting, gNight } = groups;
  const { boxGeo, cylGeo, coneGeo, sphereGeo, crownGeo, leafGeo } = geos;

  // =========================================================================
  // 1. MOUNT ALL SEVEN BLENDER 5.2.6 LTS SCULPTED GEOMETRIES
  //    (Identical visible instances in BOTH mapExterior and viewer)
  // =========================================================================
  const standGeo = window.ttbArhatStanding(T);
  for (const a of anchors.standingArhats) {
    inst(a.p, standGeo, M.brightGold, a.pos.x, a.pos.y, a.pos.z, a.scale, a.scale, a.scale, a.rot);
  }

  const seatGeo = window.ttbArhatSeated(T);
  for (const a of anchors.seatedArhats) {
    inst(a.p, seatGeo, M.brightGold, a.pos.x, a.pos.y, a.pos.z, a.scale, a.scale, a.scale, a.rot);
  }

  const lionGeo = window.ttbGuardianLion(T);
  for (const l of anchors.lions) {
    inst(l.p, lionGeo, M.brightGold, l.pos.x, l.pos.y, l.pos.z, l.scale, l.scale, l.scale, l.rot);
  }

  const cauldronGeo = window.ttbCauldron(T);
  for (const c of anchors.cauldrons) {
    inst(c.p, cauldronGeo, M.gold, c.pos.x, c.pos.y, c.pos.z, c.scale, c.scale, c.scale, c.rot);
    for (let i = 0; i < 9; i++) {
      const a = (i / 9) * TAU;
      const r = (0.14 + (i % 3) * 0.10) * c.scale;
      cyl(
        c.p, M.brightGold,
        c.pos.x + r * Math.cos(a),
        c.pos.y + 1.98 * c.scale,
        c.pos.z + r * Math.sin(a),
        0.018 * c.scale, 0.54 * c.scale
      );
    }
  }

  const dragonGeo = window.ttbDragonRelief(T);
  for (const d of anchors.dragons) {
    const dm = d.sx < 0
      ? new T.MeshStandardMaterial({ color: "#f4cb48", roughness: 0.26, metalness: 0.74, side: T.DoubleSide })
      : M.brightGold;
    const mesh = new T.Mesh(dragonGeo, dm);
    mesh.position.copy(d.pos);
    mesh.scale.set(d.sx, d.sy, d.sz);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    d.p.add(mesh);
  }

  const chiwenGeo = window.ttbChiwen(T);
  for (const c of anchors.chiwens) {
    inst(c.p, chiwenGeo, c.mat, c.pos.x, c.pos.y, c.pos.z, c.scale, c.scale, c.scale, c.rot);
  }

  const spireGeo = window.ttbPagodaSpire(T);
  for (const s of anchors.spires) {
    inst(s.p, spireGeo, M.brightGold, s.pos.x, s.pos.y, s.pos.z, s.scale, s.scale, s.scale, 0);
  }

  // =========================================================================
  // 2. HIGH-RESOLUTION PERMANENT CALLIGRAPHY PLAQUES, CLOUD WAVE FRIEZE & MAITREYA RELIEF
  //    萬佛寺, 萬佛殿, 萬佛塔, 萬佛, 法海慈航, 功德無量, 韋馱亭, 觀音亭, 南無阿彌陀佛
  // =========================================================================
  const planeGeo = new T.PlaneGeometry(1, 1);
  for (const q of anchors.plaques) {
    const {
      p, f, u, y, d, w, h, text,
      vertical = false, reverse = false, bg, fg, border,
      frameless = false, doubleSide = false,
    } = q;
    if (!frameless) {
      f.box(M.gold, u, y, d, w + 0.10, h + 0.10, 0.10);
      f.box(M.mahogany, u, y, d, w + 0.03, h + 0.03, 0.13);
    }
    const cw = vertical ? 224 : Math.max(512, text.length * 140);
    const ch = vertical ? Math.max(512, text.length * 88) : 224;
    const tex = makeTex(cw, ch, (c, W, H) => {
      c.fillStyle = bg;
      c.fillRect(0, 0, W, H);
      if (!frameless) {
        c.strokeStyle = border;
        c.lineWidth = vertical ? 12 : 14;
        c.strokeRect(8, 8, W - 16, H - 16);
        c.strokeStyle = fg;
        c.lineWidth = 3;
        c.strokeRect(20, 20, W - 40, H - 40);
      }
      c.fillStyle = fg;
      c.textAlign = "center";
      c.textBaseline = "middle";
      const fontStack = "'Noto Serif CJK TC','Songti TC','Kaiti TC','AR PL UKai TW','PMingLiU',serif";
      if (vertical) {
        const chars = [...text];
        const pad = frameless ? 40 : 62;
        const step = (H - pad * 2) / chars.length;
        c.font = `700 ${Math.round(Math.min(step * 0.82, W * 0.72))}px ${fontStack}`;
        chars.forEach((chStr, idx) => {
          c.fillText(chStr, W * 0.54, pad + (idx + 0.5) * step, W - 36);
        });
        if (text === "萬佛") {
          c.font = `600 24px ${fontStack}`;
          ["黃", "維", "琯", "題"].forEach((sCh, i) => {
            c.fillText(sCh, W * 0.16, H * 0.54 + i * 32);
          });
        }
      } else {
        const shown = reverse ? [...text].reverse().join("") : text;
        const chars = [...shown];
        const pad = 48;
        const step = (W - pad * 2) / chars.length;
        c.font = `700 ${Math.round(Math.min(H * 0.62, step * 0.84))}px ${fontStack}`;
        chars.forEach((chStr, idx) => {
          c.fillText(chStr, pad + (idx + 0.5) * step, H * 0.52, step * 0.92);
        });
        if (text === "萬佛寺") {
          c.fillStyle = "#b02020";
          c.fillRect(26, H * 0.56, 26, 56);
        }
      }
    }, false);
    const faceMat = new T.MeshStandardMaterial({ map: tex, roughness: 0.42, metalness: 0.18 });
    const pt = f.pt(u, y, d + (frameless ? 0.04 : 0.08));
    const fm = new T.Mesh(planeGeo, faceMat);
    fm.position.copy(pt);
    fm.scale.set(w, h, 1);
    fm.rotation.y = f.angle;
    p.add(fm);
    if (doubleSide) {
      const bm = new T.Mesh(planeGeo, faceMat);
      bm.position.copy(f.pt(u, y, d - 0.10));
      bm.scale.set(w, h, 1);
      bm.rotation.y = f.angle + PI;
      p.add(bm);
    }
  }

  // Painted & raised sculptural cloud-and-wave frieze along bottom of Man Fat Din's crimson pediment (hall-main-full.jpg)
  const floorY = PLAZA_Y + 0.86;
  const waveTex = makeTex(1024, 160, (c, w, h) => {
    c.fillStyle = "#cc2329";
    c.fillRect(0, 0, w, h);
    // Layered gilded rolling cloud & lotus-wave crests (hall-main-full.jpg 2014 repaint)
    for (let layer = 0; layer < 3; layer++) {
      const yBase = h - 18 - layer * 28;
      const rWave = 36 + layer * 10;
      c.fillStyle = layer === 0 ? "#d49824" : layer === 1 ? "#f2c644" : "#e5b030";
      c.strokeStyle = "#8a4e0c";
      c.lineWidth = 3;
      for (let x = 20 + layer * 26; x < w; x += 64) {
        const boost = 24 * Math.exp(-Math.pow((x - w / 2) / 260, 2));
        c.beginPath();
        c.arc(x, yBase - boost, rWave, PI, TAU);
        c.fill();
        c.stroke();
      }
    }
    // Delicate swirling cloud highlight strokes
    c.strokeStyle = "#fff0a8";
    c.lineWidth = 4;
    for (let x = 44; x < w - 44; x += 88) {
      c.beginPath();
      c.arc(x, h - 38, 18, PI * 1.1, PI * 1.9);
      c.stroke();
    }
  }, false);
  const waveMesh = new T.Mesh(planeGeo, new T.MeshStandardMaterial({ map: waveTex, roughness: 0.62, metalness: 0.12 }));
  waveMesh.position.copy(hallF.pt(0, floorY + 5.56, 8.15));
  waveMesh.scale.set(18.5, 1.38, 1);
  gMain.add(waveMesh);

  // Detailed Golden Laughing Maitreya Buddha Relief Panel + Subtle Sculpted Depth on East Wall (hall-east.jpg)
  const maitreyaTex = makeTex(512, 448, (c, w, h) => {
    c.fillStyle = "#cc2329";
    c.fillRect(0, 0, w, h);
    // Cloth treasure sack at left
    c.fillStyle = "#dfbc58";
    c.strokeStyle = "#7a4c14";
    c.lineWidth = 6;
    c.beginPath();
    c.ellipse(122, 266, 78, 92, -0.18, 0, TAU);
    c.fill();
    c.stroke();
    // Reclining broad golden Maitreya torso, draped shoulder & joyful smiling belly
    c.fillStyle = "#f2c642";
    c.beginPath();
    c.ellipse(268, 250, 118, 108, 0.08, 0, TAU);
    c.fill();
    c.stroke();
    // Flowing kasaya robe folds & crossed legs
    c.fillStyle = "#d9a22c";
    c.beginPath();
    c.ellipse(256, 350, 152, 54, 0, 0, TAU);
    c.fill();
    c.stroke();
    // Raised knee & sweeping robe hem
    c.fillStyle = "#ebc03d";
    c.beginPath();
    c.ellipse(362, 272, 62, 76, 0.35, 0, TAU);
    c.fill();
    c.stroke();
    // Prayer beads draped over left hand
    c.fillStyle = "#c48418";
    for (let i = 0; i < 10; i++) {
      c.beginPath();
      c.arc(366 + Math.sin(i * 0.5) * 18, 250 + i * 16, 8, 0, TAU);
      c.fill();
    }
    // Cheerful round bald Laughing Buddha head & long ears
    c.fillStyle = "#f6d052";
    c.beginPath();
    c.ellipse(256, 116, 46, 52, 0, 0, TAU);
    c.fill();
    c.stroke();
    // Joyful eyes & broad laughing smile
    c.strokeStyle = "#6e3810";
    c.lineWidth = 5;
    c.beginPath();
    c.arc(238, 108, 9, PI, TAU);
    c.stroke();
    c.beginPath();
    c.arc(274, 108, 9, PI, TAU);
    c.stroke();
    c.beginPath();
    c.arc(256, 128, 18, 0.15 * PI, 0.85 * PI);
    c.stroke();
  }, false);
  const maitreyaMesh = new T.Mesh(planeGeo, new T.MeshStandardMaterial({ map: maitreyaTex, roughness: 0.65, metalness: 0.08 }));
  maitreyaMesh.position.copy(eastF.pt(0, PLAZA_Y + 7.55, 0.10));
  maitreyaMesh.scale.set(6.2, 5.1, 1);
  maitreyaMesh.rotation.y = eastF.angle;
  gMain.add(maitreyaMesh);

  // =========================================================================
  // 3. PAGODA HANGING WIND BELLS, COURTYARD LANTERNS & GALLERY BUDDHIST MURALS
  // =========================================================================
  for (const b of anchors.bells) {
    cyl(b.p, M.bronzeDark, b.pos.x, b.pos.y + 0.14, b.pos.z, 0.012, 0.18);
    inst(b.p, coneGeo, M.gold, b.pos.x, b.pos.y, b.pos.z, 0.068, 0.14, 0.068);
  }

  for (const l of anchors.lanterns) {
    cyl(l.p, M.bronzeDark, l.pos.x, l.pos.y + 0.24, l.pos.z, 0.016, 0.36);
    ball(l.p, M.lanternRed, l.pos.x, l.pos.y, l.pos.z, 0.22, 0.25, 0.22);
    cyl(l.p, M.gold, l.pos.x, l.pos.y + 0.22, l.pos.z, 0.10, 0.05);
    cyl(l.p, M.gold, l.pos.x, l.pos.y - 0.24, l.pos.z, 0.09, 0.05);
  }

  const muralTex = makeTex(256, 96, (c, w, h) => {
    c.fillStyle = "#f2e5be";
    c.fillRect(0, 0, w, h);
    c.strokeStyle = "#8a3c28";
    c.lineWidth = 6;
    c.strokeRect(3, 3, w - 6, h - 6);
    c.fillStyle = "#c8dff0";
    c.fillRect(8, 8, w - 16, h * 0.45);
    c.fillStyle = "#76985e";
    c.fillRect(8, h * 0.52, w - 16, h * 0.40);
    for (let i = 0; i < 4; i++) {
      const mx = 42 + i * 56;
      c.fillStyle = i % 2 ? "#e2a232" : "#cc5238";
      c.beginPath();
      c.ellipse(mx, h * 0.62, 12, 22, 0, 0, TAU);
      c.fill();
      c.fillStyle = "#f4cb58";
      c.beginPath();
      c.arc(mx, h * 0.36, 9, 0, TAU);
      c.fill();
    }
  }, false);
  const muralMat = new T.MeshStandardMaterial({ map: muralTex, roughness: 0.75 });
  for (const mu of anchors.murals) {
    const mm = new T.Mesh(planeGeo, muralMat);
    mm.position.copy(mu.pos);
    mm.scale.set(mu.w, mu.h, 1);
    mm.rotation.y = mu.rot;
    mu.p.add(mm);
  }

  // =========================================================================
  // 4. MAN FAT DIN INTERIOR: TEN THOUSAND MINIATURE BUDDHA WALLS, CHANDELIERS & LAMP TOWERS
  // =========================================================================
  const shelfTex = makeTex(256, 256, (c, w, h) => {
    c.fillStyle = "#482118";
    c.fillRect(0, 0, w, h);
    for (let y = 0; y < h; y += 16) {
      c.fillStyle = "#6e3424";
      c.fillRect(0, y, w, 3);
      for (let x = 4; x < w; x += 12) {
        c.fillStyle = "#e8bc3e";
        c.fillRect(x + 1, y + 5, 7, 9);
        c.fillStyle = "#fbe078";
        c.fillRect(x + 3, y + 3, 3, 3);
      }
    }
  });
  shelfTex.repeat.set(6, 4);
  const shelfMat = new T.MeshStandardMaterial({ map: shelfTex, roughness: 0.45, metalness: 0.25 });
  const sBack = new T.Mesh(planeGeo, shelfMat);
  sBack.position.copy(hallF.pt(0, floorY + 3.4, -7.48));
  sBack.scale.set(17.6, 6.4, 1);
  gMain.add(sBack);
  for (const s of [-1, 1]) {
    const sSide = new T.Mesh(planeGeo, shelfMat);
    sSide.position.copy(hallF.pt(s * 8.85, floorY + 3.4, -0.9));
    sSide.scale.set(13.0, 6.4, 1);
    sSide.rotation.y = -s * PI / 2;
    gMain.add(sSide);
  }
  for (const tx of [-5.2, -3.9, 3.9, 5.2]) {
    const tp = hallF.pt(tx, floorY + 1.85, -1.6);
    inst(gMain, coneGeo, M.brightGold, tp.x, tp.y, tp.z, 0.52, 2.85, 0.52);
  }
  for (const lx of [-2.4, 0, 2.4]) {
    const lp = hallF.pt(lx, floorY + 4.35, 1.4);
    cyl(gMain, M.bronzeDark, lp.x, lp.y + 0.65, lp.z, 0.03, 1.3);
    ball(gMain, M.lampGlow, lp.x, lp.y, lp.z, 0.42, 0.48, 0.42);
  }
  hallF.box(M.mahogany, 0, floorY + 0.52, 3.2, 4.2, 0.96, 0.92);
  hallF.box(M.redCurb, 0, floorY + 0.56, 4.15, 0.95, 1.10, 0.68);
  ball(gMain, M.brightGold, hallF.cx, floorY + 1.42, hallF.cz + 3.2, 0.34, 0.44, 0.30);

  // =========================================================================
  // 5. LUSH SUBTROPICAL HILLSIDE WOODLAND, NORFOLK PINES & MANICURED BONSAI
  // =========================================================================
  function addNorfolkPine(x, z, y0, h) {
    cyl(gPlanting, M.bark, x, y0 + h * 0.45, z, h * 0.024, h * 0.90);
    const tiers = 7;
    for (let k = 0; k < tiers; k++) {
      const t = k / (tiers - 1);
      const ty = y0 + h * lerp(0.28, 0.96, t);
      const tr = h * lerp(0.21, 0.045, t);
      inst(gPlanting, coneGeo, M.pineNeedle, x, ty, z, tr, h * 0.14, tr);
    }
  }

  // Lush full-bodied subtropical Hong Kong hillside banyan/camphor canopy (crown clusters + double-sided leaf sprays)
  function addHillTree(x, z, y0, h, w, s0) {
    const top = v(x + 0.04 * h, y0 + h * 0.54, z - 0.04 * h);
    beam(gPlanting, M.bark, v(x, y0, z), top, h * 0.046, h * 0.046, cylGeo);
    for (let j = 0; j < 7; j++) {
      const a = j * 2.39996 + s0 * 0.6;
      const r = j === 0 ? 0.0 : w * (0.20 + rand() * 0.28);
      const sx = w * (j === 0 ? 0.48 : 0.32 + rand() * 0.14);
      const sy = sx * (0.64 + rand() * 0.20);
      const sz = sx * (0.85 + rand() * 0.22);
      const p = v(x + r * Math.cos(a), y0 + h * (j === 0 ? 0.78 : 0.60 + rand() * 0.26), z + r * Math.sin(a));
      if (j > 0 && j < 5) beam(gPlanting, M.bark, top, p, h * 0.018, h * 0.018, cylGeo);
      const rotQ = new T.Quaternion().setFromEuler(new T.Euler((rand() - 0.5) * 0.6, a, (rand() - 0.5) * 0.6));
      inst(gPlanting, crownGeo, M.foliage[(s0 + j) % M.foliage.length], p.x, p.y, p.z, sx, sy, sz, rotQ);
      inst(gPlanting, leafGeo, M.leafSpray, p.x, p.y + sy * 0.22, p.z, sx * 1.15, sy * 1.05, sz * 1.15, rotQ);
    }
  }

  // Signature Norfolk Island pines (shifted clear of the West '萬佛寺' Golden Gate!)
  const pines = [
    [-12.2, -45.5, 13.0, 17.5],
    [-16.8, -42.5, 12.2, 14.5],
    [15.8, -45.5, 12.8, 16.5],
    [-24.2, 33.0, 10.5, 12.8],
    [19.5, 34.0, 10.5, 13.5],
  ];
  for (const [px, pz, py, ph] of pines) addNorfolkPine(px, pz, py, ph);

  // Lush wooded subtropical canopy framing the rear ridge, west flank, and east winding Arhat staircase
  const hillTrees = [
    [-24.5, -48.0, 14.2, 9.8, 5.4], [-4.5, -51.0, 17.8, 10.8, 5.8], [8.5, -51.2, 17.8, 10.4, 5.6],
    [22.5, -48.5, 14.2, 9.8, 5.4], [-29.0, -34.0, 7.2, 9.4, 5.0], [-30.0, -16.0, 6.8, 9.2, 4.8],
    [-31.0, 2.0, 6.8, 9.6, 5.0], [-31.0, 16.0, 6.4, 9.0, 4.8], [-29.5, 37.0, 6.0, 8.6, 4.6],
    [35.0, -38.0, 6.8, 9.4, 5.0], [46.5, -26.5, 4.2, 9.0, 4.8], [50.2, -16.5, 2.2, 9.2, 5.0],
    [31.5, 14.0, 4.2, 8.8, 4.8], [46.0, 22.5, 1.2, 8.8, 4.8], [32.5, 26.0, 3.8, 8.8, 4.8],
    [26.5, 36.5, 4.2, 8.4, 4.6], [22.0, 43.2, 4.2, 7.8, 4.4], [-18.5, 43.2, 4.2, 8.0, 4.4],
    [-2.0, 43.8, 4.0, 7.6, 4.2], [38.5, 24.0, 2.2, 8.6, 4.6], [42.5, 21.5, 1.8, 8.2, 4.4],
  ];
  hillTrees.forEach(([x, z, y0, h, w], i) => addHillTree(x, z, y0, h, w, i + 1));

  // Potted manicured courtyard bonsai trees (full leafy tiered pads matching hall-h0990-01.jpg & monastery-05.jpg)
  const extraBonsais = [
    [-4.8, PLAZA_Y, 4.5, 1.15], [4.8, PLAZA_Y, 4.5, 1.15],
    [-4.8, PLAZA_Y, -4.5, 1.15], [4.8, PLAZA_Y, -4.5, 1.15],
    [-3.4, PLAZA_Y, 21.8, 1.05], [4.6, PLAZA_Y, 21.8, 1.05],
    [-4.6, PLAZA_Y, 26.8, 1.10], [5.4, PLAZA_Y, 26.8, 1.10],
  ];
  for (const [bx, by, bz, bs] of extraBonsais) {
    anchors.bonsais.push({ p: gPlanting, pos: v(bx, by, bz), scale: bs });
  }
  for (const [i, bn] of anchors.bonsais.entries()) {
    const s = bn.scale;
    box(bn.p, M.bronzeDark, bn.pos.x, bn.pos.y + 0.24 * s, bn.pos.z, 0.72 * s, 0.48 * s, 0.72 * s);
    cyl(bn.p, M.bark, bn.pos.x, bn.pos.y + 0.76 * s, bn.pos.z, 0.085 * s, 0.72 * s);
    for (let k = 0; k < 4; k++) {
      const a = k * 1.65 + i * 0.7;
      const offR = k === 0 ? 0 : 0.34 * s;
      const py = bn.pos.y + (1.16 + (k === 0 ? 0.30 : 0.08 * k)) * s;
      inst(bn.p, crownGeo, M.foliage[(i + k) % 4], bn.pos.x + offR * Math.cos(a), py, bn.pos.z + offR * Math.sin(a), 0.48 * s, 0.26 * s, 0.44 * s, a);
    }
  }

  // =========================================================================
  // 6. NIGHT ILLUMINATION (Visible ONLY when view === "night")
  // =========================================================================
  const nightLights = [
    [0.56, 17.5, 29.0, "#ffcf76", 145, 38],
    [0.56, 26.5, 28.5, "#ffbd58", 130, 42],
    [0.72, 18.8, -22.5, "#ffd27a", 150, 42],
    [0.0, 15.8, 0.0, "#ffca70", 95, 28],
    [-12.2, 15.6, 37.4, "#ffcb72", 65, 20],
    [11.7, 15.6, 37.6, "#ffcb72", 65, 20],
    [38.0, 7.5, -11.0, "#ffc468", 90, 34],
  ];
  for (const [x, y, z, col, intensity, dist] of nightLights) {
    const ptL = new T.PointLight(col, intensity, dist, 1.65);
    ptL.position.set(x, y, z);
    gNight.add(ptL);
  }
};
