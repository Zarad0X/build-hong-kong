// Grade I Historic Yuk Hui Temple / Pak Tai Temple (玉虛宮／北帝廟, 1783, way/757857001)
// & Pak Tai Temple Playground (北帝廟遊樂場, way/698256300 — Home of the Cheung Chau Bun Festival).
window.buildCheungChauTemple = k => {
  const {
    T, map, QUAY_Y, templeGroup, courtGroup, shopGroup, groundGroup, nightGroup,
    m, v, box, tube, beam, mesh, poly, quad, addSign, frame, addTree, addLamp,
  } = k;

  // =========================================================================
  // 1. YUK HUI TEMPLE / PAK TAI TEMPLE (玉虛宮／北帝廟, 1783)
  // Exact OSM footprint way/757857001: center [-422.99, -11.15], front faces WSW (+0.340 rad from +Z).
  // Local temple frame: +Z = front toward granite stairs & basketball courts, -Z = rear Main Hall,
  // +X = south-east wing, -X = north-west wing.
  // =========================================================================
  const TX = -422.2, TZ = -11.2, TROT = 0.340;
  const TERRACE_H = 1.65; // Elevated granite terrace above courtyard (+2.10 -> +3.75 m)
  const TERRACE_Y = QUAY_Y + TERRACE_H;
  const tf = frame(templeGroup, TX, TERRACE_Y, TZ, TROT);

  // Elevated granite forecourt terrace & temple plinth foundation (y = QUAY_Y .. TERRACE_Y)
  tf.box(m.granite, 0, -TERRACE_H * 0.5, 2.2, 31.4, TERRACE_H, 26.8);
  tf.box(m.graniteDark, 0, -TERRACE_H + 0.12, 2.2, 31.8, 0.24, 27.2);

  // Broad 3-flight grand granite staircase descending from temple terrace to Pak Tai Temple Playground
  // (verified from yuk_hui_stairs.jpg & yuk_hui_court.jpg: 11 broad granite steps + sloped cheek balustrades)
  const nSteps = map ? 5 : 11;
  const stairZ0 = 15.6; // terrace front edge
  const stairDepth = 4.4;
  for (let i = 0; i < nSteps; i++) {
    const t = (i + 0.5) / nSteps;
    const sy = -t * TERRACE_H;
    const sz = stairZ0 + t * stairDepth;
    const stepH = TERRACE_H / nSteps + 0.04;
    tf.box(m.granite, 0, sy, sz, 29.8, stepH, stairDepth / nSteps + 0.08);
  }
  // Sloped granite stair cheek walls with carved lotus-bud finials (yuk_hui_stairs.jpg)
  for (const sx of [-14.8, -5.8, 5.8, 14.8]) {
    tf.beam(m.graniteDark, [sx, 0.18, stairZ0], [sx, -TERRACE_H + 0.32, stairZ0 + stairDepth + 0.15], 0.56, 0.62);
    // Bottom plinth pier & lotus bud finial
    tf.box(m.granite, sx, -TERRACE_H + 0.42, stairZ0 + stairDepth + 0.32, 0.68, 0.84, 0.68);
    tf.tube(m.granite, sx, -TERRACE_H + 0.98, stairZ0 + stairDepth + 0.32, 0.20, 0.34);
  }

  // Helper: pitched Cantonese cylindrical terracotta tiled roof with scalloped black-capped white gables (貓走)
  function addHallRoof(cx, cz, spanX, depthZ, eaveY, ridgeY, opts = {}) {
    const halfW = spanX * 0.5, halfD = depthZ * 0.5;
    const ov = opts.overhang ?? 0.95;
    // Front (+Z) and rear (-Z) pitched terracotta tile slopes (yuk_hui_2023.jpg & aerial_temple.jpg)
    const pFL = tf.pt(cx - halfW, eaveY, cz + halfD + ov);
    const pFR = tf.pt(cx + halfW, eaveY, cz + halfD + ov);
    const pRL = tf.pt(cx - halfW, eaveY, cz - halfD - ov);
    const pRR = tf.pt(cx + halfW, eaveY, cz - halfD - ov);
    const pTL = tf.pt(cx - halfW, ridgeY, cz);
    const pTR = tf.pt(cx + halfW, ridgeY, cz);
    quad(templeGroup, m.templeTile, pFL, pFR, pTR, pTL, [[0, 0], [spanX * 0.38, 0], [spanX * 0.38, 2.2], [0, 2.2]]);
    quad(templeGroup, m.templeTile, pRR, pRL, pTL, pTR, [[0, 0], [spanX * 0.38, 0], [spanX * 0.38, 2.2], [0, 2.2]]);
    // Dark green & gold carved eaves fascia board (封簷板) under front eaves
    tf.box(m.friezeGreen, cx, eaveY - 0.16, cz + halfD + ov - 0.12, spanX - 0.1, 0.34, 0.14);
    tf.box(m.gold, cx, eaveY - 0.32, cz + halfD + ov - 0.12, spanX - 0.1, 0.06, 0.16);
    // Main ceramic roof ridge beam
    tf.box(m.graniteDark, cx, ridgeY + 0.22, cz, spanX - 0.2, 0.46, 0.44);

    // Iconic Cantonese smooth scalloped black-capped white gable walls (貓走／鑊耳山牆, yuk_hui_2023.jpg & yuk_hui_2013.jpg)
    const spanZ = halfD + ov;
    const makeWaveGable = (extraH, thick, mat) => {
      const sh = new T.Shape();
      sh.moveTo(-spanZ, eaveY - 0.12);
      sh.lineTo(-spanZ, eaveY + 0.30 + extraH);
      sh.quadraticCurveTo(-spanZ * 0.72, eaveY + (ridgeY - eaveY) * 0.58 + 0.48 + extraH, -spanZ * 0.42, eaveY + (ridgeY - eaveY) * 0.55 + 0.18 + extraH);
      sh.quadraticCurveTo(-spanZ * 0.18, ridgeY + 0.92 + extraH, 0, ridgeY + 0.96 + extraH);
      sh.quadraticCurveTo(spanZ * 0.18, ridgeY + 0.92 + extraH, spanZ * 0.42, eaveY + (ridgeY - eaveY) * 0.55 + 0.18 + extraH);
      sh.quadraticCurveTo(spanZ * 0.72, eaveY + (ridgeY - eaveY) * 0.58 + 0.48 + extraH, spanZ, eaveY + 0.30 + extraH);
      sh.lineTo(spanZ, eaveY - 0.12);
      sh.closePath();
      const g = new T.ExtrudeGeometry(sh, { depth: thick, bevelEnabled: false, curveSegments: map ? 6 : 12 });
      g.translate(0, 0, -thick * 0.5);
      // Shape X = local Z, Shape Y = local Y, Extrude Z = local X -> rotateY(Math.PI/2) aligns it to the gable plane!
      g.rotateY(Math.PI / 2);
      return g;
    };
    const whiteGableGeo = makeWaveGable(0.0, 0.36, m.gableWhite);
    const blackCapGeo = makeWaveGable(0.18, 0.24, m.gableBlack);
    for (const sx of [-1, 1]) {
      const gx = cx + sx * (halfW + 0.18);
      const gp = tf.pt(gx, 0, cz);
      const mw = mesh(templeGroup, whiteGableGeo, m.gableWhite, true);
      mw.position.copy(gp);
      mw.rotation.y = TROT;
      const mb = mesh(templeGroup, blackCapGeo, m.gableBlack, true);
      mb.position.set(gp.x, gp.y + 0.04, gp.z);
      mb.rotation.y = TROT;
      // Corner terracotta-rose Shiwan roof guardian finials seated cleanly atop front gable eave (yuk_hui_2023.jpg)
      if (!map) {
        const fx = gx, fz = cz + halfD + ov - 0.36;
        tf.box(m.ceramicRose, fx, eaveY + 0.52, fz, 0.24, 0.24, 0.34);
        tf.box(m.ceramicRose, fx, eaveY + 0.72, fz - 0.04, 0.20, 0.22, 0.24);
      }
    }

    // Main Hall & Entrance Hall Shiwan Pottery Twin Dragons + Flaming Pearl Ridge (yuk_hui_dragons.jpg!)
    if (opts.dragonRidge) {
      const rY = ridgeY + 0.44;
      if (map) {
        // Lightweight far dragon crest silhouette (ZERO close/ factory calls in map tier!)
        tf.box(m.dragonEmerald, cx - 1.8, rY + 0.55, cz, 2.8, 0.85, 0.42);
        tf.box(m.dragonEmerald, cx + 1.8, rY + 0.55, cz, 2.8, 0.85, 0.42);
        tf.box(m.flameRed, cx, rY + 0.85, cz, 0.72, 1.15, 0.36);
      } else {
        // 2x Blender makeYukHuiDragonRidge sculpted emerald-green Shiwan ceramic twin dragons!
        const drMesh = mesh(templeGroup, window.makeYukHuiDragonRidge(T), m.dragonEmerald, true);
        const wp = tf.pt(cx, rY, cz);
        drMesh.position.copy(wp);
        drMesh.rotation.y = TROT;
        // Central cobalt-blue pearl & crimson-gold flaming sun-halo (雙龍爭珠, yuk_hui_dragons.jpg)
        tf.tube(m.pearlBlue, cx, rY + 1.05, cz, 0.22, 0.38);
        tf.box(m.flameRed, cx, rY + 1.48, cz, 0.24, 0.56, 0.14);
        tf.box(m.flameRed, cx - 0.28, rY + 1.28, cz, 0.18, 0.42, 0.14, 0.38);
        tf.box(m.flameRed, cx + 0.28, rY + 1.28, cz, 0.18, 0.42, 0.14, -0.38);
        tf.box(m.gold, cx, rY + 0.70, cz, 0.62, 0.26, 0.24);
        // Miniature multi-colored Shiwan ceramic roof pavilions along ridge base
        for (const px of [-2.6, -1.35, 1.35, 2.6]) {
          tf.box(m.templeRed, cx + px, rY + 0.24, cz, 0.72, 0.38, 0.34);
          tf.box(m.friezeGreen, cx + px, rY + 0.46, cz, 0.86, 0.14, 0.42);
        }
      }
    }
  }

  // --- (A) CENTRAL FRONT ENTRANCE HALL (前殿: width 13.0m, z = +1.8..+8.0, eave 5.20m, ridge 7.90m matching yuk_hui_stairs.jpg!) ---
  const EAVE_Y = 5.20;
  const RIDGE_Y = 7.90;
  // Cantonese green-grey brick (青磚) side walls & granite plinth
  for (const sx of [-1, 1]) {
    tf.box(m.qingBrick, sx * 6.35, EAVE_Y * 0.5, 4.9, 0.48, EAVE_Y, 6.2);
    tf.box(m.granite, sx * 6.35, 0.55, 4.9, 0.54, 1.1, 6.3);
  }
  // Recessed Entrance Porch Wall (凹斗式入口) at z = +6.55 WITH GENUINE OPEN CENTRAL DOORWAY (x = -1.15..+1.15, y = 0..3.15!)
  // Left & right brick wall piers flanking the open doorway
  tf.box(m.qingBrick, -3.75, EAVE_Y * 0.5, 6.55, 5.2, EAVE_Y, 0.46);
  tf.box(m.qingBrick, 3.75, EAVE_Y * 0.5, 6.55, 5.2, EAVE_Y, 0.46);
  // Granite lintel & upper wall above the open central doorway (y = 3.15..5.20)
  tf.box(m.granite, 0, 4.18, 6.55, 2.75, 2.06, 0.52);
  // Granite door jambs framing the open entrance
  for (const sx of [-1, 1]) {
    tf.box(m.granite, sx * 1.24, 1.60, 6.58, 0.32, 3.20, 0.56);
    // Low granite porch platforms on left & right of entrance bay (yuk_hui_2023.jpg)
    tf.box(m.granite, sx * 4.15, 0.24, 7.65, 3.8, 0.48, 2.2);
    // Twin square carved granite porch columns (石柱) at z = +8.45 with lotus stone drum bases!
    tf.box(m.granite, sx * 2.15, 2.55, 8.45, 0.40, 4.75, 0.40);
    tf.box(m.graniteDark, sx * 2.15, 0.32, 8.45, 0.62, 0.56, 0.62);
    // Carved granite eaves lintel beams connecting porch columns to side walls
    tf.box(m.granite, sx * 4.25, 3.75, 8.45, 4.1, 0.42, 0.36);
    // Red ceremonial wooden tablets ("玉虛宮", "肅靜", "迴避") standing on porch platforms (yuk_hui_02.jpg)
    tf.box(m.templeRed, sx * 3.85, 1.56, 7.25, 0.58, 1.28, 0.08);
    tf.box(m.templeRed, sx * 4.75, 1.56, 7.25, 0.58, 1.28, 0.08);
    tf.sign(["玉虛宮"], sx * 4.75, 1.62, 7.31, 0.48, 1.08, { bg: "#9f2622", ink: "#1b1612", serif: true, vertical: true });
    tf.sign([sx < 0 ? "迴避" : "肅靜"], sx * 3.85, 1.62, 7.31, 0.48, 1.08, { bg: "#9f2622", ink: "#1b1612", serif: true, vertical: true });
  }
  // Permanent Gilded Granite Plaque "玉虛宮" (read right-to-left: 宮 虛 玉, clearly visible beneath eaves, yuk_hui_door.jpg!)
  tf.sign(["宮 虛 玉"], 0, 3.74, 6.86, 2.50, 0.98, {
    bg: "#c7c0b0", ink: "#d8a322", serif: true, inMap: true,
  });
  // Gilded Vertical Door Couplets flanking the open doorway (yuk_hui_door.jpg)
  tf.sign(["北闕騰輝祥映八方世界"], 1.38, 1.65, 6.88, 0.34, 2.55, { bg: "#5d5a52", ink: "#e8be4a", border: "#d9a83c", serif: true, vertical: true });
  tf.sign(["玄天著德恩覃四海蒼生"], -1.38, 1.65, 6.88, 0.34, 2.55, { bg: "#5d5a52", ink: "#e8be4a", border: "#d9a83c", serif: true, vertical: true });
  // Front Entrance Hall Roof + Sculpted Shiwan Twin Dragons Ridge!
  addHallRoof(0, 5.2, 13.0, 6.6, EAVE_Y, RIDGE_Y, { dragonRidge: true, overhang: 1.05 });

  // --- (B) CENTRAL OPEN COURTYARD & REAR MAIN HALL (正殿: z = -10.0..-2.2, taller ridge 7.8m!) ---
  // Open courtyard floor & flanking moon-gate colonnade walls connecting front hall to main hall (yuk_hui_floorplan.jpg)
  tf.box(m.granite, 0, 0.06, -1.0, 12.6, 0.14, 7.6);
  for (const sx of [-1, 1]) {
    tf.box(m.qingBrick, sx * 6.35, 2.15, -0.8, 0.45, 4.3, 5.8);
    // Iconic 1903 carved granite dragon pillars standing inside the open courtyard (visible right through open doorway! yuk_hui_door.jpg)
    tf.tube(m.granite, sx * 2.1, 2.15, -1.6, 0.28, 4.2);
    if (!map) {
      // Spiral sculpted granite relief collars on the 1903 dragon pillars
      for (let ry = 0.65; ry <= 3.55; ry += 0.58) {
        tf.tube(m.stoneLion, sx * 2.1, ry, -1.6, 0.34, 0.22);
      }
    }
  }
  // Rear Main Hall (正殿) walls, altar chamber & taller twin-dragon roof
  tf.box(m.qingBrick, 0, 2.80, -10.0, 13.0, 5.6, 0.55); // solid rear wall
  for (const sx of [-1, 1]) {
    tf.box(m.qingBrick, sx * 6.35, 2.80, -6.2, 0.48, 5.6, 7.6);
  }
  // Visible gilded Pak Tai Shrine altar & red embroidered canopy inside Main Hall (seen straight through open front doorway!)
  tf.box(m.templeRed, 0, 1.55, -8.2, 4.6, 2.8, 1.6);
  tf.box(m.gold, 0, 1.85, -7.32, 3.2, 2.0, 0.16);
  tf.box(m.templeRed, 0, 1.05, -4.4, 3.6, 1.15, 1.1); // front offering table (#18)
  addHallRoof(0, -6.1, 13.2, 7.8, 5.55, 8.45, { dragonRidge: true, overhang: 1.05 });

  // --- (C) FLANKING LEFT & RIGHT SIDE WINGS (左右偏殿, x = ±10.4, z = -9.6..+6.8, yuk_hui_2013.jpg & aerial_temple.jpg!) ---
  for (const sx of [-1, 1]) {
    const wx = sx * 10.6;
    // Lower side lane arched gate connecting main hall to wing (yuk_hui_2023.jpg)
    tf.box(m.qingBrick, sx * 7.25, 2.05, 6.2, 1.4, 4.1, 0.45);
    tf.box(m.templeTile, sx * 7.25, 4.25, 6.4, 1.85, 0.28, 1.65);
    // Flanking wing building walls (青磚 + granite base)
    tf.box(m.qingBrick, wx, 2.15, -1.2, 5.6, 4.3, 15.8);
    tf.box(m.granite, wx, 0.50, -1.2, 5.7, 1.00, 15.9);
    // Colorful Shiwan glazed ceramic relief mural panel framed in black on front facade of both wings (yuk_hui_2013.jpg!)
    tf.box(m.gableBlack, wx, 2.95, 6.76, 4.4, 1.15, 0.14);
    tf.box(m.friezeGreen, wx, 2.95, 6.82, 4.1, 0.90, 0.08);
    tf.box(m.gold, wx, 2.95, 6.86, 2.4, 0.44, 0.06);
    // Front & rear pitched terracotta tiled roofs with undulating black-capped Cantonese gables!
    addHallRoof(wx, 3.2, 5.8, 7.0, 4.25, 6.30, { overhang: 0.72 });
    addHallRoof(wx, -5.6, 5.8, 7.6, 4.35, 6.45, { overhang: 0.72 });
  }

  // --- (D) FOUR GRANITE GUARDIAN LIONS (石獅子) & TWO CARVED INCENSE BURNERS (香爐) ON TERRACE ---
  // Exact floorplan positions (#32, #34, #35, #37 lions + #33, #36 incense burners, yuk_hui_floorplan.jpg & yuk_hui_lions.jpg!)
  const LION_POS = [
    [-5.2, 10.4], [5.2, 10.4], // inner pair
    [-5.2, 14.0], [5.2, 14.0], // outer pair near stairs
  ];
  for (const [lx, lz] of LION_POS) {
    // Carved square granite pedestal with moulded cap (1.08m tall)
    tf.box(m.graniteDark, lx, 0.16, lz, 1.02, 0.32, 1.18);
    tf.box(m.granite, lx, 0.68, lz, 0.78, 0.76, 0.92);
    tf.box(m.graniteDark, lx, 1.12, lz, 0.94, 0.14, 1.08);
    if (map) {
      tf.box(m.stoneLion, lx, 1.62, lz, 0.56, 0.86, 0.74);
    }
  }
  if (!map) {
    // 4x Blender makeYukHuiStoneLion carved granite guardian lions (identical count in mapExterior & viewer!)
    const lionGeo = window.makeYukHuiStoneLion(T);
    const lionIM = new T.InstancedMesh(lionGeo, m.stoneLion, 4);
    const tmp = new T.Object3D();
    LION_POS.forEach(([lx, lz], i) => {
      const wp = tf.pt(lx, 1.19, lz);
      tmp.position.copy(wp);
      tmp.rotation.set(0, TROT, 0);
      tmp.scale.set(1.05, 1.05, 1.05);
      tmp.updateMatrix();
      lionIM.setMatrixAt(i, tmp.matrix);
    });
    lionIM.instanceMatrix.needsUpdate = true;
    lionIM.castShadow = true;
    lionIM.receiveShadow = true;
    templeGroup.add(lionIM);
  }
  // Twin carved granite tripod incense burners (#33 & #36 on terrace axis)
  for (const iz of [10.3, 13.6]) {
    tf.box(m.graniteDark, 0, 0.22, iz, 1.25, 0.44, 0.92);
    tf.box(m.stoneLion, 0, 0.82, iz, 1.02, 0.78, 0.72);
    tf.box(m.granite, -0.56, 1.28, iz, 0.14, 0.36, 0.28); // carved handles
    tf.box(m.granite, 0.56, 1.28, iz, 0.14, 0.36, 0.28);
  }
  // Night warm lantern glow under Yuk Hui Temple eaves
  if (!map) {
    for (const lx of [-4.0, -1.4, 1.4, 4.0]) {
      const lp = tf.pt(lx, 3.75, 7.6);
      box(nightGroup, m.lanternRed, lp.x, lp.y, lp.z, 0.34, 0.46, 0.34);
    }
    const tp = tf.pt(0, 3.2, 9.5);
    addLamp(tp.x, tp.y, tp.z, "#ffae5c", 28, 22);
  }

  // Giant ancient banyan tree right at the NW corner of Yuk Hui Temple terrace — grounded cleanly at QUAY_Y inside granite planter!
  const banyanPt = tf.pt(-17.8, 0, 9.5);
  tube(templeGroup, m.graniteDark, banyanPt.x, QUAY_Y + 0.34, banyanPt.z, 1.65, 0.68);
  addTree(banyanPt.x, QUAY_Y, banyanPt.z, 10.6, 5.2, 777);

  // =========================================================================
  // 2. PAK TAI TEMPLE PLAYGROUND (北帝廟遊樂場, way/698256300)
  // Home of the annual Cheung Chau Bun Festival (太平清醮搶包山)!
  // =========================================================================
  // Broad concrete courtyard plaza polygon (way/698256300)
  const PLAYGROUND_POLY = [
    [-394.7, 125.3], [-356.4, 110.6], [-341.9, 98.6], [-373.5, 61.8],
    [-385.8, 36.1], [-396.6, 3.7], [-422.6, 11.9], [-435.0, 19.3],
    [-420.3, 49.1], [-418.4, 63.2],
  ];
  poly(courtGroup, m.concrete, PLAYGROUND_POLY, QUAY_Y + 0.02, 0.12);

  // (A) Twin Green-and-Terracotta Basketball Courts directly in front of Yuk Hui Temple stairs
  // (way/698256301 + aerial_temple.jpg + yuk_hui_court.jpg!)
  const bf = frame(courtGroup, -407.8, QUAY_Y + 0.05, 16.9, 0.340);
  // Outer terracotta court apron + twin green playing surfaces
  bf.box(m.courtRed, 0, 0.01, 0, 29.0, 0.04, 21.5);
  bf.box(m.courtGreen, -6.8, 0.03, 0, 12.4, 0.04, 18.6);
  bf.box(m.courtGreen, 6.8, 0.03, 0, 12.4, 0.04, 18.6);
  // Crisp white court perimeter & center lines
  for (const cx of [-6.8, 6.8]) {
    bf.box(m.courtLine, cx, 0.06, 0, 12.4, 0.02, 0.14);
    bf.box(m.courtLine, cx, 0.06, -9.2, 12.4, 0.02, 0.14);
    bf.box(m.courtLine, cx, 0.06, 9.2, 12.4, 0.02, 0.14);
    bf.box(m.courtLine, cx - 6.15, 0.06, 0, 0.14, 0.02, 18.6);
    bf.box(m.courtLine, cx + 6.15, 0.06, 0, 0.14, 0.02, 18.6);
  }

  // (B) 7-a-side Concrete Soccer Pitch / Bun Festival Main Courtyard (way/128251858, aerial_playground.png)
  // Center [-387.3, 86.0], angled along playground axis (~0.36 rad)
  const sf = frame(courtGroup, -387.3, QUAY_Y + 0.05, 86.0, 0.365);
  sf.box(m.courtRed, 0, 0.01, 0, 38.5, 0.04, 63.0);
  sf.box(m.courtGreen, 0, 0.03, 0, 33.6, 0.04, 57.6);
  // White soccer pitch touchlines, halfway line & penalty boxes
  sf.box(m.courtLine, 0, 0.06, 0, 33.6, 0.02, 0.18);
  sf.box(m.courtLine, 0, 0.06, -28.7, 33.6, 0.02, 0.18);
  sf.box(m.courtLine, 0, 0.06, 28.7, 33.6, 0.02, 0.18);
  sf.box(m.courtLine, -16.7, 0.06, 0, 0.18, 0.02, 57.6);
  sf.box(m.courtLine, 16.7, 0.06, 0, 0.18, 0.02, 57.6);
  // Soccer goal frames at both ends
  for (const gz of [-28.8, 28.8]) {
    sf.tube(m.ferryWhite, -2.5, 1.15, gz, 0.06, 2.3);
    sf.tube(m.ferryWhite, 2.5, 1.15, gz, 0.06, 2.3);
    sf.box(m.ferryWhite, 0, 2.30, gz, 5.1, 0.11, 0.11);
  }

  // Iconic blue steel stadium floodlight masts around Pak Tai Temple Playground (yuk_hui_court.jpg!)
  const FLOOD_POLES = [
    [-424.5, 19.5], [-392.5, 11.5], [-416.0, 62.0], [-380.0, 50.0], [-394.0, 121.0], [-359.0, 107.0],
  ];
  for (const [fx, fz] of FLOOD_POLES) {
    tube(courtGroup, m.floodBlue, fx, QUAY_Y + 6.2, fz, 0.16, 12.4);
    box(courtGroup, m.floodBlue, fx, QUAY_Y + 1.4, fz, 0.42, 2.8, 0.42);
    box(courtGroup, m.steel, fx, QUAY_Y + 12.4, fz, 1.8, 0.42, 0.34, 0.35);
    if (!map) {
      box(nightGroup, m.lampWarm, fx, QUAY_Y + 12.25, fz, 1.6, 0.25, 0.36, 0.35);
    }
  }
  // Permanent bilingual LCSD playground sign mounted on twin grounded steel posts with solid backing panel
  const ps = frame(courtGroup, -385.5, QUAY_Y, 35.0, 0.95);
  ps.tube(m.darkSteel, -1.04, 1.32, 0, 0.05, 2.64);
  ps.tube(m.darkSteel, 1.04, 1.32, 0, 0.05, 2.64);
  ps.box(m.friezeGreen, 0, 2.15, 0, 2.46, 1.02, 0.08);
  ps.sign(["北帝廟遊樂場", "Pak Tai Temple Playground"], 0, 2.15, 0.05, 2.38, 0.94, {
    bg: "#225c49", ink: "#f5f4ec", subInk: "#dcece4",
  });
  ps.sign(["北帝廟遊樂場", "Pak Tai Temple Playground"], 0, 2.15, -0.05, 2.38, 0.94, {
    angle: Math.PI, bg: "#225c49", ink: "#f5f4ec", subInk: "#dcece4",
  });

  // =========================================================================
  // 3. ADJACENT OSM-VERIFIED VILLAGE BUILDINGS FRAMING THE TEMPLE COURTYARD
  // Tung Yue House (同裕樓, way/204534878), Pak She Public Toilet (way/204534882),
  // and surrounding 3-storey pastel Cheung Chau village houses (aerial_temple.jpg!)
  // =========================================================================
  const TEMPLE_NEIGHBORS = [
    [-369.7, 15.2, 20.6, 15.6, 0.34, 5, 3],  // 同裕樓 Tung Yue House (way/204534878, cream/ochre 3F)
    [-377.3, -10.1, 28.0, 13.5, 0.34, 0, 3], // way/159936328 village block SE of temple
    [-385.5, -20.8, 20.6, 8.2, 0.34, 1, 3],  // way/216699309
    [-428.7, 50.9, 19.2, 4.2, -1.08, 7, 1],  // 北社街公廁 Pak She Street Public Toilet (way/204534882, 1F)
  ];
  for (const [nx, nz, nw, nd, nrot, ci, fl] of TEMPLE_NEIGHBORS) {
    const nf = frame(shopGroup, nx, QUAY_Y, nz, nrot);
    const nh = fl === 1 ? 3.6 : 3.2 + (fl - 1) * 2.85;
    nf.box(m.pastel[ci], 0, nh * 0.5, 0, nw, nh, nd);
    nf.box(m.roofGrey, 0, nh + 0.12, 0, nw - 0.2, 0.24, nd - 0.2);
    nf.box(m.pastel[ci], 0, nh + 0.42, nd * 0.5 - 0.14, nw, 0.56, 0.24);
    nf.box(m.pastel[ci], -nw * 0.5 + 0.14, nh + 0.42, 0, 0.24, 0.56, nd);
    // Windows & subtle balcony bands on ALL FOUR sides (no blank end walls facing Yuk Hui Temple!)
    const colsZ = Math.max(2, Math.round(nw / 3.6));
    const colsX = Math.max(2, Math.round(nd / 3.6));
    for (let f = 0; f < fl; f++) {
      const wy = f === 0 ? 1.7 : 3.2 + (f - 1) * 2.85 + 1.4;
      for (let c = 0; c < colsZ; c++) {
        const wx = -nw * 0.38 + (colsZ > 1 ? (c / (colsZ - 1)) * nw * 0.76 : 0);
        nf.box(m.glassWarm, wx, wy, nd * 0.5 + 0.05, 1.28, 1.28, 0.08);
        nf.box(m.glassWarm, wx, wy, -nd * 0.5 - 0.05, 1.28, 1.28, 0.08);
      }
      if (nd > 6) {
        for (let c = 0; c < colsX; c++) {
          const wz = -nd * 0.34 + (colsX > 1 ? (c / (colsX - 1)) * nd * 0.68 : 0);
          nf.box(m.glassWarm, -nw * 0.5 - 0.05, wy, wz, 0.08, 1.28, 1.28);
          nf.box(m.glassWarm, nw * 0.5 + 0.05, wy, wz, 0.08, 1.28, 1.28);
        }
      }
      if (f > 0 && fl > 1) {
        nf.box(m.pierCream, -nw * 0.5 - 0.14, wy - 0.75, 0, 0.22, 0.16, nd * 0.92);
        nf.box(m.pierCream, 0, wy - 0.75, nd * 0.5 + 0.14, nw * 0.92, 0.16, 0.22);
      }
    }
  }
  // Additional coastal shade trees bordering Pak Tai Temple Playground
  addTree(-362.0, QUAY_Y, 55.0, 8.2, 4.2, 781);
  addTree(-432.0, QUAY_Y, 32.0, 7.8, 3.8, 782);
  addTree(-396.0, QUAY_Y, -34.0, 8.5, 4.4, 783);
};
