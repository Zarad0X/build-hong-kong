// CUHK close-tier botanical planting built 100% with official HK_PROPS.{tree, topiary, garden} (Round 2 overhaul).
// Fixes Findings #2, #3, #7, #8, #10, #11, #13, #18, #22 while staying comfortably below 600k triangles!
// - Tall lush 2–3 storey Mall broadleaf avenues + mature tree fronting Library 2012 Glass Extension (03.jpg)
// - Neat low conical cypress row along Library podium wall feet (24.jpg, 26.jpg) — signage unobstructed!
// - 4 sharp conical cypresses fronting Sui Loong Pao (12.jpg) — giant round topiary ball REMOVED!
// - 15 dense dark-emerald pyramidal dragon junipers (龍柏) fronting Cheng Ming Building (31.jpg)
// - Dense multi-layered Asian bamboo grove behind Pavilion of Harmony low black-slate wall (18.jpg, 20.jpg)
// - Clear unobstructed Tolo Harbour infinity horizon (cliff shrubs kept strictly below pool rim!)
// - Dense subtropical hillside woodland carpeting New Asia slope (05.jpg)
window.cuhkClosePlanting = function (ctx, M) {
  const { T, onMap, fx, fz, groups, constants, helpers } = ctx;
  const { gTrees, gHarmLocal } = groups;
  const { FORUM_Y, LIB_Z, HARM_Y } = constants;
  const { terrainYSurvey, loopRoadInfo, diagMinX } = helpers;
  const P = window.HK_PROPS;
  const detail = ctx.atlas ? "mapExterior" : undefined;
  const V = (x, y, z) => new T.Vector3(x, y, z);

  // Reusable sharp dense dark-emerald conical cypress / dragon juniper spire (龍柏 — 12.jpg, 24.jpg, 31.jpg!)
  // Uses layered dark-green box/tuft foliage cards tapering right to the ground + inner textured shade core so close-up views never gap!
  const cypressCoreMat = M.shade(M.std("#142810", 0.94, 0.0), "cypress-core", `outgoingLight*=.78+.38*hsValue(q*6.5);`);
  const cypressCoreGeo = new T.ConeGeometry(1, 1, 7);
  function addConicalCypress(garden, r, cx, cy, cz, height, baseRad, seed) {
    const core = new T.Mesh(cypressCoreGeo, cypressCoreMat);
    core.scale.set(baseRad * 0.56, height * 0.88, baseRad * 0.56);
    core.position.set(cx, cy + height * 0.44, cz);
    gTrees.add(core);
    const layers = Math.max(5, Math.round(height * 1.9));
    for (let lv = 0; lv < layers; lv++) {
      const t = lv / (layers - 1);
      const y = cy + 0.18 + t * (height - 0.25);
      const rad = baseRad * Math.pow(1 - t * 0.90, 0.85);
      const count = t > 0.85 ? 2 : Math.max(5, Math.round(rad * 8.2));
      for (let k = 0; k < count; k++) {
        const a = (k / count) * Math.PI * 2 + lv * 1.15 + seed * 0.7;
        const px = cx + Math.cos(a) * rad * (0.72 + 0.34 * r());
        const pz = cz + Math.sin(a) * rad * (0.72 + 0.34 * r());
        const out = V(Math.cos(a), 0.38 + 0.35 * t, Math.sin(a)).normalize();
        const face = V(-Math.sin(a) + (r() - 0.5) * 0.4, 0.25, Math.cos(a) + (r() - 0.5) * 0.4).normalize();
        const up = V((r() - 0.5) * 0.3, 1, (r() - 0.5) * 0.3).normalize();
        const sz = Math.min(0.84, Math.max(0.44, (0.64 + 0.28 * (1 - t)) * (baseRad / 0.85)));
        const shade = (0.36 + 0.34 * t) * (0.85 + 0.28 * r());
        garden.card(V(px, y, pz), face, up, sz, sz * 1.06, "box", out, [shade * 0.74, shade * 0.96, shade * 0.66], r);
      }
    }
  }

  // -------------------------------------------------------------------------
  // 1. OFFICIAL HK_PROPS.tree OLD BANYANS AT SIGNATURE FOCAL SPOTS
  //    (Includes mature tree right in front of 2012 Library Glass Extension — 03.jpg!)
  // -------------------------------------------------------------------------
  const heroBanyans = [
    // Grand spreading shade trees framing Science Centre steps & Art Museum East Wing (04.jpg, 08.jpg, 10.jpg!)
    [40, 74.5, 12.2, 15.0, 0.55, 33],
    [44, 102.5, 12.0, 14.8, 0.50, 44],
    [-86, 102.2, 12.0, 14.5, 0.45, 55],
  ];
  for (const [sx, sz, h, sp, roots, seed] of heroBanyans) {
    const ty = onMap ? 0.0 : terrainYSurvey(sx, sz);
    const tree = P.tree({ species: "banyan", height: h, spread: sp, aerialRoots: roots, seed }, detail);
    tree.position.set(fx(sx), ty, fz(sz));
    gTrees.add(tree);
  }

  // Official HK_PROPS.topiary clipped specimen trees (removed the erroneous ball blocking Sui Loong Pao!)
  const topiaries = [
    [-212, 128, 6.2, 5.2, 101],
    [125, -118, 6.0, 5.0, 103],
    [160, -124, 6.2, 5.2, 104],
  ];
  for (const [sx, sz, h, sp, seed] of topiaries) {
    const ty = onMap ? 0.0 : terrainYSurvey(sx, sz);
    const top = P.topiary({ form: "tree", height: h, spread: sp, seed }, detail);
    top.position.set(fx(sx), ty, fz(sz));
    gTrees.add(top);
  }

  // -------------------------------------------------------------------------
  // 2. PAVILION OF HARMONY POOL BANYAN LEAF CANOPY + DENSE LAYERED BAMBOO GROVE (Findings #2 & #3!)
  // -------------------------------------------------------------------------
  const harmGarden = P.garden({ group: gHarmLocal, seed: "cuhk-harmony" });
  const rH = harmGarden.near("banyan-canopy");
  const pitCX = 1.15, pitCZ = 2.05;

  // Full lush contiguous overhanging Pavilion of Harmony ancient banyan crown hugging EVERY Blender bough & aerial root origin (01/09/18/20/21.jpg! F[2]!)
  // Compact cohesive radii (dist 0.22..0.82) eliminate isolated floating black leaf confetti & guarantee every aerial root drops from lush foliage!
  // Every leaf card stays strictly <= 0.84 m (natural <= 0.90 m -> ZERO detail warning!)
  const banyanCanopyCenters = [
    // Low weeping overhanging pool-side bough veil (y = 3.8..5.6 m) directly framing top of 09/20/21.jpg & projecting north over pool so REAL 3D banyan leaves reflect clearly in 01.jpg & 09.jpg!
    [pitCX - 0.6, 4.1, pitCZ - 1.2, 1.55, 0.72],
    [pitCX - 1.8, 4.3, pitCZ - 2.6, 1.65, 0.78],
    [pitCX - 3.0, 4.7, pitCZ - 3.4, 1.70, 0.80],
    [pitCX - 0.8, 5.2, pitCZ - 3.6, 1.75, 0.85],
    [pitCX + 0.8, 5.0, pitCZ - 3.2, 1.65, 0.80],
    [pitCX + 2.4, 4.4, pitCZ - 2.6, 1.70, 0.82],
    [pitCX + 3.6, 3.8, pitCZ - 3.0, 1.65, 0.85],
    [pitCX - 1.7, 4.3, pitCZ - 1.7, 1.65, 0.78],
    [pitCX - 2.9, 4.4, pitCZ - 2.2, 1.65, 0.78],
    [pitCX - 4.1, 4.4, pitCZ - 2.6, 1.60, 0.76],
    [pitCX - 5.1, 4.5, pitCZ - 2.5, 1.50, 0.72],
    [pitCX - 1.8, 4.0, pitCZ - 0.7, 1.50, 0.70],
    [pitCX - 3.3, 4.2, pitCZ - 0.9, 1.55, 0.74],
    [pitCX + 0.9, 4.2, pitCZ - 1.4, 1.55, 0.74],
    [pitCX + 1.2, 4.6, pitCZ - 2.7, 1.65, 0.78],
    [pitCX - 2.1, 4.5, pitCZ - 3.1, 1.60, 0.76],
    [pitCX - 0.3, 4.4, pitCZ - 2.9, 1.60, 0.76],
    // Mid bough canopy clusters directly crowning EVERY Blender bough & aerial root anchor (az = 4.65..6.66)
    [pitCX - 0.7, 5.3, pitCZ - 1.0, 1.75, 0.90],
    [pitCX - 1.6, 5.9, pitCZ - 1.5, 1.85, 0.95],
    [pitCX - 2.5, 6.2, pitCZ - 2.0, 1.90, 0.95],
    [pitCX - 3.4, 6.5, pitCZ - 2.4, 1.85, 0.95],
    [pitCX - 4.4, 6.6, pitCZ - 2.7, 1.85, 0.95],
    [pitCX - 5.4, 6.5, pitCZ - 2.8, 1.75, 0.90],
    [pitCX - 2.4, 5.4, pitCZ - 0.8, 1.80, 0.90],
    [pitCX - 3.7, 5.6, pitCZ - 1.0, 1.80, 0.90],
    [pitCX - 5.0, 5.8, pitCZ - 1.0, 1.70, 0.85],
    [pitCX + 0.9, 5.3, pitCZ - 1.1, 1.75, 0.90],
    [pitCX + 1.1, 6.2, pitCZ - 2.8, 1.85, 0.95],
    [pitCX + 1.4, 6.8, pitCZ - 4.0, 1.90, 0.95],
    [pitCX + 1.6, 7.1, pitCZ - 4.9, 1.75, 0.90],
    [pitCX - 2.2, 6.2, pitCZ - 2.9, 1.85, 0.95],
    [pitCX - 2.9, 7.0, pitCZ - 3.9, 1.90, 0.95],
    [pitCX - 3.8, 7.2, pitCZ - 3.5, 1.85, 0.95],
    [pitCX + 2.5, 5.8, pitCZ - 0.9, 1.80, 0.90],
    [pitCX + 3.8, 6.3, pitCZ - 1.3, 1.85, 0.95],
    [pitCX + 4.8, 6.5, pitCZ - 1.4, 1.75, 0.90],
    [pitCX + 2.5, 6.8, pitCZ - 3.3, 1.80, 0.90],
    // Lower drooping east-north overhanging boughs framing right edge & casting dark reflection in 01/09.jpg (#36!)
    [pitCX + 3.8, 4.4, pitCZ - 2.6, 1.85, 1.05],
    [pitCX + 4.8, 4.6, pitCZ - 3.6, 1.80, 1.00],
    // Rich dense upper & south-facing spreading crown dome bridging all main boughs seamlessly
    [pitCX - 0.4, 7.0, pitCZ - 1.3, 2.25, 1.15],
    [pitCX - 1.8, 7.4, pitCZ - 2.2, 2.20, 1.15],
    [pitCX + 0.2, 8.2, pitCZ - 1.4, 2.35, 1.20],
    [pitCX + 0.8, 6.2, pitCZ + 1.5, 1.95, 1.00],
    [pitCX + 2.2, 6.1, pitCZ + 1.4, 1.90, 0.95],
    [pitCX - 1.9, 5.8, pitCZ + 1.3, 1.90, 0.95],
    [pitCX + 0.1, 6.4, pitCZ + 0.2, 2.00, 1.05],
  ];
  for (const [cx, cy, cz, rad, hRad] of banyanCanopyCenters) {
    const cards = 32;
    for (let i = 0; i < cards; i++) {
      const yy = 1 - (2 * (i + 0.5)) / cards;
      const phi = i * 2.399963;
      const sr = Math.sqrt(Math.max(0, 1 - yy * yy));
      const dx = Math.cos(phi) * sr, dz = Math.sin(phi) * sr;
      const dist = 0.20 + 0.56 * rH();
      const px = cx + dx * rad * dist, py = cy + yy * hRad * dist, pz = cz + dz * rad * dist;
      const out = V(dx, yy * 0.75 + 0.30, dz).normalize();
      const jit = V(rH() - 0.5, rH() - 0.5, rH() - 0.5);
      const up = out.clone().multiplyScalar(0.55).addScaledVector(jit, 0.85).add(V(0, 0.35, 0)).normalize();
      const face = V(rH() - 0.5, rH() - 0.5, rH() - 0.5).cross(up).normalize();
      const shade = (0.44 + 0.48 * Math.max(0, Math.min(1, (yy + 0.85) / 1.6))) * (0.82 + 0.28 * rH());
      const fresh = yy > 0.25 && rH() < 0.32 ? 1.10 : 1.0;
      const sz = 0.56 + 0.26 * rH();
      harmGarden.card(V(px, py, pz), face, up, sz, sz * 1.05, "box", out, [shade * 0.76 * fresh, shade * 0.98 * fresh, shade * 0.60], rH);
    }
  }
  // Delicate natural cliffside treetops tucked STRICTLY BELOW the central infinity weir horizon (01/09/20/21.jpg!)
  // ZERO solid spheres poking above the pool rim! Only natural wispy outer leaves peek slightly at the far west corner behind the glass pavilion (20.jpg far left)!
  const cliffClusters = [
    [-10.4, -0.4, -6.9, 2.2, 1.3], [-7.8, -1.2, -7.2, 2.0, 1.1],
    [-4.2, -1.8, -7.4, 2.0, 1.0], [0.2, -1.9, -7.5, 2.0, 1.0], [4.2, -1.9, -7.6, 1.9, 1.0],
  ];
  for (const [cx, cy, cz, rad, hRad] of cliffClusters) {
    for (let i = 0; i < 24; i++) {
      const yy = 1 - (2 * (i + 0.5)) / 24;
      const phi = i * 2.399963;
      const sr = Math.sqrt(Math.max(0, 1 - yy * yy));
      const dx = Math.cos(phi) * sr, dz = Math.sin(phi) * sr;
      const px = cx + dx * rad * (0.35 + 0.50 * rH()), py = cy + yy * hRad * (0.35 + 0.48 * rH()), pz = cz + dz * rad * (0.35 + 0.45 * rH());
      const out = V(dx, yy * 0.7 + 0.3, dz).normalize();
      const up = V((rH() - 0.5) * 0.3, 1, (rH() - 0.5) * 0.3).normalize();
      const face = V(rH() - 0.5, 0.2, rH() - 0.5).normalize();
      const shade = 0.34 + 0.42 * Math.max(0, (yy + 0.8) / 1.6);
      const sz = 0.58 + 0.24 * rH(); // strictly <= 0.84 m (ZERO detail leaf-size warning!)
      harmGarden.card(V(px, py, pz), face, up, sz, sz * 1.04, "box", out, [shade * 0.70, shade * 0.92, shade * 0.58], rH);
    }
  }

  // DENSE MULTI-LAYERED ASIAN BAMBOO GROVE strictly behind the rear black-slate seating wall & roof eaves (x <= -9.55, 18.jpg & 20.jpg!)
  const bambooCount = 54;
  const stalkGeo = new T.CylinderGeometry(0.022, 0.032, 4.0, 5);
  const stalkMat = M.shade(M.std("#4c6c32", 0.74, 0.02), "bamboo-culm", `
    float node=1.-.38*(1.-smoothstep(.008,.024,abs(fract(hkPos.y/0.34)-.5)*0.34));
    outgoingLight*=node*(.88+.22*hsValue(q*4.));
  `);
  const bambooStalks = new T.InstancedMesh(stalkGeo, stalkMat, bambooCount);
  const dummy = new T.Object3D();
  for (let i = 0; i < bambooCount; i++) {
    const row = i % 3;
    const bz = -5.2 + (i / (bambooCount - 1)) * 11.2;
    const bx = -9.75 - row * 0.34 + ((i * 37) % 5 - 2) * 0.06;
    const bh = 3.2 + ((i * 19) % 7) * 0.28;
    dummy.position.set(bx, bh / 2, bz);
    dummy.scale.set(1, bh / 4.0, 1);
    dummy.rotation.set(((i % 3) - 1) * 0.04, i * 0.9, 0.04 + row * 0.02);
    dummy.updateMatrix();
    bambooStalks.setMatrixAt(i, dummy.matrix);
    // Rich multi-tiered feathery lanceolate bamboo leaf clouds from mid-height to crown (18.jpg!)
    for (const hFrac of [0.36, 0.55, 0.74, 0.92]) {
      const a = i * 1.85 + hFrac * 5.2;
      const shade = 0.58 + 0.34 * hFrac;
      harmGarden.card(
        V(bx - 0.05 + (rH() - 0.5) * 0.25, bh * hFrac, bz + (rH() - 0.5) * 0.22),
        V(Math.cos(a), 0.14, Math.sin(a)).normalize(),
        V((rH() - 0.5) * 0.25, 1, (rH() - 0.5) * 0.25).normalize(),
        0.92, 1.05, "lance", V(0.35, 0.85, 0.15).normalize(), [shade * 0.76, shade * 0.98, shade * 0.64], rH
      );
    }
  }
  bambooStalks.instanceMatrix.needsUpdate = true;
  gHarmLocal.add(bambooStalks);
  for (let i = 0; i < 8; i++) harmGarden.fern(-9.9, 0.05, -4.4 + i * 1.3, 0.82, { fronds: 7, seed: 300 + i });
  harmGarden.plant("harmony_banyan_bamboo");

  // -------------------------------------------------------------------------
  // 3. TALL LUSH UNIVERSITY MALL AVENUES + LIBRARY/SUI LOONG PAO CYPRESSES + ICS MAZE HEDGES
  //    (Findings #7, #10, #11, #13!)
  // -------------------------------------------------------------------------
  const mallGarden = P.garden({ group: gTrees, seed: "cuhk-mall" });
  const rM = mallGarden.near("mall-hedges");
  const kinds = ["big", "feather", "big", "airy"];
  // Mature tall broadleaf fronting 2012 Li Dak Sum Glass Extension (03.jpg right) & Science Centre courtyard shade tree (04.jpg!)
  mallGarden.broadleaf(fx(-204), FORUM_Y, fz(67.5), 11.8, { kind: "big", spread: 12.2, base: 0.32, seed: 288 });
  mallGarden.broadleaf(fx(108), 0.14, fz(86.5), 12.6, { kind: "big", spread: 14.0, base: 0.30, seed: 289 });

  // Tall mature 2–3 storey shade avenues flanking BOTH sides of University Mall (06.jpg, 11.jpg, 35.jpg — Finding #10!)
  let idx = 0;
  for (let tx = -152; tx <= 30; tx += 11.4) {
    const kN = kinds[idx % kinds.length];
    const kS = kinds[(idx + 2) % kinds.length];
    mallGarden.broadleaf(fx(tx + ((idx * 17) % 5 - 2) * 0.35), 0.14, fz(74.4), 10.6 + (idx % 3) * 1.3, {
      kind: kN, spread: 9.8 + (idx % 3) * 1.1, base: 0.32, seed: 200 + idx,
    });
    if (Math.abs(tx - (-86)) > 7) {
      mallGarden.broadleaf(fx(tx + ((idx * 13) % 5 - 2) * 0.35), 0.14, fz(102.4), 10.6 + ((idx + 1) % 3) * 1.3, {
        kind: kS, spread: 9.8 + ((idx + 1) % 3) * 1.1, base: 0.32, seed: 300 + idx,
      });
    }
    idx++;
  }

  // Neat low trimmed dark-green conical cypress row hugging University Library East podium base (24.jpg, 26.jpg — Finding #7!)
  // Kept at height 1.9..2.2 m so 大學圖書館 / UNIVERSITY LIBRARY at y = 4.5 m remains 100% crisp and clear!
  for (const side of [-1, 1]) {
    for (let k = 0; k < 8; k++) {
      const cz = LIB_Z + side * (6.2 + k * 1.48);
      addConicalCypress(mallGarden, rM, fx(-212.85), FORUM_Y + 0.05, cz, 1.95 + (k % 2) * 0.25, 0.62, 400 + k + (side > 0 ? 20 : 0));
    }
  }

  // Four sharp conical dark-green dragon cypresses fronting Sui Loong Pao West terrace (12.jpg — Finding #11!)
  for (let k = 0; k < 4; k++) {
    addConicalCypress(mallGarden, rM, fx(-160.2), FORUM_Y + 0.08, fz(59.5 + k * 2.55), 4.6 + (k % 2) * 0.45, 1.05, 460 + k);
  }
  // Low yellow-green trimmed shrubs in Sui Loong Pao's white stepped terraced planters (12.jpg center!)
  for (let ix = -4.6; ix <= 4.6; ix += 0.9) {
    mallGarden.clip(V(fx(-157.5 + ix), FORUM_Y + 0.92, fz(74.4)), V(0, 1, 0), 0.78, 0.92, rM, 0.45);
  }
  for (let ix = -2.8; ix <= 2.8; ix += 0.9) {
    mallGarden.clip(V(fx(-155.5 + ix), FORUM_Y + 1.56, fz(71.8)), V(0, 1, 0), 0.72, 0.88, rM, 0.35);
  }

  // 16 Dense Symmetrical Trimmed Boxwood Maze Hedges filling BOTH flanks of the ICS Central Avenue (34.jpg — #13, findings[26]!)
  const icsPlanters = [
    [-203, 113.4, 5.6, 5.2], [-195, 113.4, 5.6, 5.2], [-187, 113.4, 5.6, 5.2], [-178, 113.4, 5.6, 5.2],
    [-203, 132.2, 5.6, 5.2], [-195, 132.2, 5.6, 5.2], [-187, 132.2, 5.6, 5.2], [-178, 132.2, 5.6, 5.2],
    [-203, 106.8, 5.6, 4.2], [-195, 106.8, 5.6, 4.2], [-187, 106.8, 5.6, 4.2], [-178, 106.8, 5.6, 4.2],
    [-203, 138.8, 5.6, 4.2], [-195, 138.8, 5.6, 4.2], [-187, 138.8, 5.6, 4.2], [-178, 138.8, 5.6, 4.2],
  ];
  for (const [bx0, bz0, pw, pd] of icsPlanters) {
    const bx = fx(bx0), bz = fz(bz0), hy = FORUM_Y + 0.96;
    const hw = (pw - 0.65) / 2, hd = (pd - 0.65) / 2;
    for (let ix = -hw; ix <= hw + 0.05; ix += 0.76) {
      for (let iz = -hd; iz <= hd + 0.05; iz += 0.76) {
        mallGarden.clip(V(bx + ix, hy, bz + iz), V(0, 1, 0), 0.72, 0.82, rM, 0.24);
      }
    }
  }
  // Framing lush dark-green trees at left & right outer edges of ICS facade (34.jpg left & right!)
  mallGarden.broadleaf(fx(-168), FORUM_Y, fz(101.0), 10.2, { kind: "big", spread: 9.2, base: 0.30, seed: 391 });
  mallGarden.broadleaf(fx(-168), FORUM_Y, fz(143.5), 9.6, { kind: "big", spread: 8.6, base: 0.30, seed: 392 });

  // Tin Ka Ping Curved Flowering Leafy Hedge Beds + Official HK_PROPS.grove Shrubs & Royal Palms (30.jpg — F[34], NO bare red balls!)
  const campusGrove = P.grove({ group: gTrees, seed: "cuhk-campus-grove" }, detail);
  const tkpY0 = ctx.atlas ? 0.30 : 0.36;
  const outerHedgePts = [], innerHedgePts = [];
  for (let k = 0; k <= 12; k++) {
    const a = -0.35 + (k / 12) * Math.PI * 1.15;
    outerHedgePts.push([fx(-283 + Math.cos(a) * 14.2), tkpY0, fz(116 + Math.sin(a) * 7.4)]);
    innerHedgePts.push([fx(-283 + Math.cos(a) * 8.6), tkpY0, fz(116 + Math.sin(a) * 4.2)]);
  }
  campusGrove.shrubs(outerHedgePts, { height: 0.78, width: 1.15, kind: "dark", seed: 701 });
  campusGrove.shrubs(innerHedgePts, { height: 0.68, width: 0.95, kind: "green", seed: 702 });
  // Natural leafy flowering rose/hibiscus clumps nestled inside the green Tin Ka Ping garden island (30.jpg!)
  for (let k = 2; k <= 10; k += 2) {
    const a = -0.25 + (k / 12) * Math.PI * 1.05;
    const fx1 = fx(-283 + Math.cos(a) * 10.6), fz1 = fz(116 + Math.sin(a) * 5.2);
    mallGarden.clump(fx1, tkpY0 + 0.05, fz1, k % 4 === 0 ? "orange" : "white", 0.72, { count: 5, seed: 720 + k });
    mallGarden.clip(V(fx1, tkpY0 + 0.38, fz1), V(0, 1, 0), 0.72, 0.80, rM, 0.25);
  }

  // Official HK_PROPS.grove Royal & Fan Palms fronting Tin Ka Ping curved drive (30.jpg!) & Sir Run Run Shaw forecourt (29.jpg!)
  campusGrove.palm(fx(-297), 0.12, fz(106.5), 8.2, { kind: "royal", reach: 2.6, seed: 741 });
  campusGrove.palm(fx(-302), 0.12, fz(112.0), 7.2, { kind: "royal", reach: 2.4, seed: 742 });
  campusGrove.palm(fx(-266), 0.12, fz(114.5), 6.2, { kind: "fan", reach: 2.0, seed: 743 });
  // Low compact desaturated palms & trimmed dark-green boxwood hedge inside the DETACHED outer parking green-island planter (29.jpg! #39!)
  const srrIslY0 = onMap ? 0.08 : 0.14;
  campusGrove.palm(fx(-15.0), srrIslY0 + 0.42, fz(55.8), 1.75, { kind: "fan", reach: 0.95, tint: [0.64, 0.46, 1.04], seed: 744 });
  campusGrove.palm(fx(-10.5), srrIslY0 + 0.42, fz(55.8), 1.90, { kind: "fan", reach: 1.00, tint: [0.62, 0.44, 1.02], seed: 745 });
  campusGrove.palm(fx(-6.0), srrIslY0 + 0.42, fz(55.8), 1.70, { kind: "fan", reach: 0.92, tint: [0.64, 0.46, 1.04], seed: 746 });
  campusGrove.shrubs([[fx(-16.8), srrIslY0 + 0.42, fz(56.5)], [fx(-10.5), srrIslY0 + 0.42, fz(56.5)], [fx(-4.2), srrIslY0 + 0.42, fz(56.5)]], { height: 0.56, width: 0.95, kind: "dark", tint: [0.62, 0.42, 1.24], seed: 747 });
  // Lush hillside trees wrapping Tin Ka Ping left/rear slope (30.jpg left!)
  campusGrove.tree(fx(-310), 0.12, fz(96.0), 12.2, { kind: "camphor", spread: 12.0, tint: [0.68, 0.41, 1.32], seed: 748 });
  campusGrove.tree(fx(-306), 0.12, fz(78.0), 12.6, { kind: "acacia", spread: 12.4, tint: [0.58, 0.43, 1.48], seed: 749 });
  mallGarden.plant("mall_avenue_hedges");

  // -------------------------------------------------------------------------
  // 4. CHENG MING 15 DRAGON JUNIPERS, NORFOLK PINE & DENSE HK_PROPS.grove SUBTROPICAL HILLSIDE FOREST (05.jpg — F[21]!)
  // -------------------------------------------------------------------------
  const hillGarden = P.garden({ group: gTrees, seed: "cuhk-hillside" });
  const rHill = hillGarden.near("hill-junipers");

  // Tall Norfolk pine beside Chih Hsing Hall South-West pure-white stairwell block (33.jpg right — clears 13.jpg left!)
  const chihPineY = onMap ? 0.0 : terrainYSurvey(280, -89);
  hillGarden.norfolk(fx(280), chihPineY, fz(-89), 15.5, { age: 0.72, spread: 4.2, seed: 501 });
  // Mature broadleaf tree shading the left-front lawn of Chih Hsing Hall (33.jpg left!)
  const chihTreeY = onMap ? 0.0 : terrainYSurvey(273, -120);
  campusGrove.tree(fx(273), chihTreeY, fz(-120), 11.4, { kind: "camphor", spread: 11.0, seed: 502 });

  // FIFTEEN dense dark-emerald sharp conical dragon junipers (龍柏) lining Cheng Ming Building (31.jpg — Finding #18!)
  for (let k = 0; k < 15; k++) {
    const cx = 56.5 + k * 3.72, cz = -100.2;
    const cy = onMap ? 0.0 : terrainYSurvey(cx, cz);
    addConicalCypress(hillGarden, rHill, fx(cx), cy, fz(cz), 5.6 + (k % 3) * 0.45, 1.05, 520 + k);
  }
  hillGarden.plant("hillside_junipers");

  // DENSE CONTINUOUS DESATURATED DARK GREY-OLIVE SUBTROPICAL HILLSIDE FOREST via official HK_PROPS.grove (05.jpg, 29.jpg! #38, #39!)
  // Multi-strata overlapping irregular canopies (emergent 15-18m + dense mid-story 11-14m + low 7-9m cushions) targeting swatch saturation ~5-7 (#29302a)!
  const groveKinds = ["acacia", "flame", "camphor", "acacia", "flame"];
  const speciesTint = {
    acacia: [0.58, 0.42, 1.56],
    flame: [0.66, 0.39, 1.54],
    camphor: [0.70, 0.41, 1.38],
  };
  const forestCoords = [
    // Low cliff-edge shrubs tucked strictly below Pavilion of Harmony infinity rim (y_top <= HARM_Y - 1.2!)
    [275, -163, 5.4], [285, -164, 5.2],
    // Overhanging cliff trees west of Pavilion walkway (13.jpg left!) & NE east cliff flank reflecting cleanly into 01/09/20.jpg right pool WITHOUT touching harmony camera at (290.6,-144.5)!
    [250, -154, 13.4], [264, -156, 14.4], [269, -157, 13.6], [295.5, -154.5, 19.6], [297, -159, 14.2], [305, -161, 14.4], [312, -158, 13.2],
    [318, -146, 12.8], [200, -138, 12.4], [262, -110, 11.8],
    // Dense wooded North/NE/NW lower slope apron framing 0°/45°/315° eye-level hillside views (keeps 45° camera [189.9,-168.8]/[186.4,-165.2] clear while blanketing its target slope! #38!)
    [82, -166, 13.0], [108, -167, 13.2], [134, -166, 13.4], [158, -164, 13.2],
    [172, -156, 13.4], [164, -146, 13.2], [176, -154, 13.0], [181, -158, 12.2], [189, -156, 12.6], [182, -150, 13.2],
    [198, -163, 13.0], [216, -165, 13.0], [238, -165, 12.8], [320, -138, 13.0],
    // VOLUMETRIC DENSE BROADLEAF FOREST behind & right of Sir Run Run Shaw Hall (kind="camphor", thin=0.70, spread=0.96 -> solid multi-tier woodland silhouette under 600k budget! 29.jpg #45!)
    [-26, -10, 21.5], [-10, -10, 22.8], [6, -10, 23.2], [22, -10, 23.0], [38, -8, 22.6], [56, -10, 23.2], [74, -14, 23.2],
    [32, 14, 26.5], [46, 14, 27.5], [60, 14, 27.0], [44, 4, 26.2], [58, 4, 26.8],
    [36, 24, 9.6], [52, 24, 10.0], [68, 24, 9.8], [46, 18, 12.2], [62, 18, 12.4],
    [-18, -24, 22.0], [0, -24, 22.8], [18, -22, 23.0], [36, -20, 22.6], [56, -22, 22.2],
    // DENSE THREE-TIER OUTER-LEFT CLIFF FOREST blanketing 100% of the far-left & lower-left outer-road triangular wedge (z=-54..-158) in 05.jpg! (#38!)
    // Outer rim stays strictly inside diagMinX(sz)+7.2 m (zero site holes!) with dense camphor crowns; mid & inner rows open to full interlocking crowns!
    [-38, -54, 13.4], [-35, -58, 14.0], [-30, -62, 14.6], [-23, -68, 15.2], [-16, -74, 15.8], [-8, -82, 16.4],
    [2, -88, 16.6], [10, -96, 16.8], [18, -104, 17.0], [26, -112, 17.0], [33, -120, 17.0],
    [39, -128, 16.8], [43, -138, 16.6], [46, -148, 16.2], [47, -156, 15.8],
    // Mid-wedge full-crown interlocking tier
    [-21, -66, 15.2], [-10, -72, 15.8], [0, -78, 16.4], [10, -84, 16.8], [20, -90, 17.0],
    [28, -98, 17.0], [34, -108, 16.8], [39, -118, 16.6], [43, -130, 16.2],
    // Inner-wedge full-crown tier right up to the curved loop road & Cheng Ming west hillside
    [12, -88, 16.6], [22, -87, 16.8], [33, -90, 16.8], [42, -93, 16.6], [42, -102, 16.4], [43, -112, 16.2], [44, -122, 16.0],
    // Lower-left curved Campus Circuit Road OUTER arc wooded embankment (strictly clear of 270° corridor z=[6..22] & 315° corridor [-60..-46, -54..-40]! 05.jpg #38!)
    [-106, 27, 11.4], [-104, 2, 12.2], [-99, -8, 12.6], [-92, -18, 13.0], [-81, -28, 13.2], [-69, -36, 13.4],
    // Bottom-left Campus Circuit Road outer north verge dense avenue (continuous leafy belt north of Sui Loong Pao / Library! 05.jpg bottom-left #38!)
    [-240, 37.5, 11.2], [-226, 37.5, 11.6], [-212, 37.5, 11.8], [-198, 37.5, 12.0], [-184, 37.5, 12.0],
    [-170, 37.5, 12.0], [-156, 37.5, 11.8], [-142, 37.5, 11.8], [-128, 37.5, 11.6], [-116, 37.0, 11.2],
    // Dense inner-bend forest hugging the Campus Circuit Road bend & framing the narrow dark weathered rock-cut retaining band (05.jpg! #38, #22!)
    [-82, -10, 13.0], [-68, -16, 13.8], [-64, -4, 14.2], [-56, -24, 14.0], [-54, 4, 14.4], [-46, -26, 14.4],
    [-44, 8, 14.4], [-40, -14, 14.8], [-34, 4, 15.0], [-32, -26, 14.8], [-24, 0, 15.2], [-22, -36, 14.6],
    [-10, -46, 14.8], [4, -54, 15.0], [18, -64, 15.0], [12, -2, 15.4], [24, -2, 15.4],
    // Dense multi-layered woodland blanketing NW/N slopes behind the retaining wall & loop road (05.jpg, 0°, 315°!)
    [20, -80, 14.0], [16, -68, 14.4], [38, -56, 15.0], [52, -66, 14.8],
    // Dense continuous multi-strata interlocking forest blanketing central, mid & lower New Asia hillside (spread 1.56×h -> solid zero-gap canopy under 600k budget! #38!)
    [32, 22, 13.0], [62, 16, 14.8], [94, 16, 15.0], [128, 16, 14.4], [164, 14, 14.8],
    [34, 2, 15.0], [82, -18, 15.6], [114, -20, 15.4], [148, -20, 14.8], [184, -22, 15.0], [220, -26, 14.6],
    [36, -40, 15.4], [64, -34, 15.6], [96, -34, 15.6], [130, -34, 15.2], [164, -36, 15.4], [200, -38, 15.2],
    [54, -52, 15.8], [84, -48, 15.6], [116, -48, 15.6], [150, -50, 15.4], [182, -52, 14.6], [230, -54, 15.2],
    [62, -68, 15.0], [96, -66, 15.6], [132, -68, 15.4], [168, -68, 14.6],
    [62, -82, 14.6], [96, -80, 14.8], [134, -82, 14.8], [170, -84, 14.8],
    [62, -128, 14.0], [104, -130, 13.8], [142, -156, 13.6],
    [168, -114, 13.8], [184, -140, 13.8], [204, -150, 13.4],
    // Southern campus wooded screen & Lady Shaw foreground greenery — set cleanly clear of 225° white wall corner & 180° window corner! (#43!)
    [-168, 140, 11.2], [-116, 144, 10.6], [-62, 142, 10.4],
    [22.5, 179.0, 9.4], [24.0, 188.0, 8.4], [13.0, 198.5, 8.6],
    [27.5, 148.0, 8.6], [33.5, 132.0, 11.0], [62, 136, 12.2], [98, 136, 12.0],
    [134, 138, 11.8], [188, 128, 11.4], [-242, 124, 11.0],
  ];
  forestCoords.forEach(([sx, sz, h], i) => {
    // Keep the winding Campus Circuit Road cleanly unobstructed & continuous in 05.jpg while letting lush canopy hug BOTH sides! (#22, #38!)
    if (!onMap) {
      const ri = loopRoadInfo(sx, sz);
      const roadClear = ri.side < -4.2 ? 4.8 : (sz < -56 ? 8.8 : 7.0);
      if (ri.dist < roadClear) return;
      // Keep only a realistic narrow weathered dark rock-cut strip exposed right beside the climbing road!
      if (sx > -38 && sx < 26 && sz > -70 && sz < -34 && ri.side > 0 && ri.dist < 8.6) return;
    }
    const ty = onMap ? 0.0 : terrainYSurvey(sx, sz);
    const kind = groveKinds[i % groveKinds.length];
    const baseT = speciesTint[kind];
    // Natural subtropical sunlit-grove vs shaded-hollow canopy clusters matching 05.jpg macro relief (~8.9) & low saturation (#29302a)!
    const groveWave = Math.sin((sx - 92) * 0.058 + (sz + 48) * 0.028);
    const isHillCore = !onMap && sz < 10 && sx > 10 && sx < 245 && !(sx > 270 && sz < -158);
    const lum = isHillCore
      ? (groveWave > 0.0 ? 1.38 + groveWave * 0.48 : 0.48 + (groveWave + 1) * 0.24)
      : Math.max(0.55, Math.min(1.45, 0.96 + groveWave * 0.34));
    const hRelief = isHillCore ? groveWave * 2.4 : 0.0;
    const treeH = onMap ? Math.min(h, 17.5) : Math.max(9.5, h + hRelief); // keep mapExterior scenery strictly <= 20 m (terrain = 0 m²!)
    const nearHarmNE = sx > 290 && sz < -150;
    const isShawBack = sx >= -30 && sx <= 86 && sz >= -32 && sz <= 26;
    const is45Slope = sx >= 166 && sx <= 196 && sz >= -164 && sz <= -146;
    const isOuterRoadArc = sz >= -44 && sz <= 30 && sx < -64;
    const isBottomVerge = sx <= -110 && sz >= 32 && sz <= 44;
    const isSouthWall = sz > 120 || isBottomVerge; // keep southern & SW verge canopies compact so ZERO leaves clip 225°/180° facades or outer edge (#43!)
    const pxS = (!onMap && sz < -52 && sx < diagMinX(sz) + 7.6)
      ? diagMinX(sz) + 7.6
      : (!onMap && isOuterRoadArc && sx < diagMinX(sz) + 5.8) ? diagMinX(sz) + 5.8 : sx;
    const nearOuterRim = (sz < -10 && pxS < diagMinX(sz) + 12.6) || sz < -154 || isOuterRoadArc; // outermost rim stays strictly inside diagMinX -> ZERO site holes!
    const midOuterRim = !nearOuterRim && sz < -10 && pxS < diagMinX(sz) + 21.0; // mid-wedge lush 1.15×h crowns (zero overhang past diagMinX!)
    const tyS = onMap ? 0.0 : terrainYSurvey(pxS, sz);
    // On steep slopes/cliff rims, root trunks down to the minimum of surrounding terrain grid cells so ZERO trunks ever float above triangulated cliff faces (0°/45° eye-level!)
    let tyRoot = tyS, treeHAdj = treeH;
    if (!onMap && tyS > 0.5 && !(sx > 270 && sz < -158)) {
      const tyMin = Math.min(
        tyS,
        terrainYSurvey(pxS - 5.8, sz),
        terrainYSurvey(pxS + 5.8, sz),
        terrainYSurvey(pxS, sz - 5.2),
        terrainYSurvey(pxS, sz + 5.2)
      );
      const drop = Math.min(4.2, Math.max(0.25, tyS - tyMin + 0.5));
      tyRoot = Math.max(0.0, tyS - drop);
      treeHAdj = nearOuterRim ? Math.min(16.0, treeH + drop * 0.35) : (treeH + drop * 0.65);
    }
    // Use solid dense 7-lobe broadleaf "camphor" with balanced thin (0.72–0.82) wherever silhouetted against sky (29.jpg #45) or framing 05.jpg/45°/0° outer slopes (#38), keeping close < 600k!
    const useSolidBroad = isShawBack || is45Slope || isOuterRoadArc || isBottomVerge;
    const leafThin = isShawBack ? 0.72 : (is45Slope || isOuterRoadArc || isBottomVerge) ? 0.80 : nearOuterRim ? 0.82 : 0.92;
    const treeKind = useSolidBroad ? "camphor" : nearOuterRim ? "camphor" : kind;
    campusGrove.tree(fx(pxS), tyRoot, fz(sz), treeHAdj, {
      kind: treeKind,
      spread: treeH * (nearHarmNE ? 0.62 : isSouthWall ? 0.82 : nearOuterRim ? 0.62 : midOuterRim ? 1.15 : isShawBack ? 0.94 : 1.54),
      thin: leafThin,
      tint: [baseT[0] * lum, baseT[1] * lum, baseT[2] * lum],
      seed: 800 + i,
    });
  });
  // Lush low-saturation subtropical hillside understory shrubs carpeting 0°, 45° (full foot-to-ridge!), 315° terraces, Shaw Hall right slope foot (#45) & ENTIRE outer-left cliff + road arc (#38!)
  if (!onMap) {
    const shrubBands = [
      // 0° north-facing exact target slope directly facing 0° 8m camera [13.5,-100.4] -> [13.5,-92.4] & 0° 3m! (#38!)
      [[0, -93.5], [8, -93.0], [16, -92.5], [24, -91.5]],
      [[3, -88.5], [12, -88.0], [22, -87.0]],
      // 45° NE-facing exact target slope from foot to ridge directly facing 45° 8m [189.9,-168.8] & 45° 3m [186.4,-165.2] -> [184.2,-163.1]! (#38!)
      [[177, -166.0], [181.5, -164.8], [185.0, -163.6], [190.5, -163.0], [195, -162.5]],
      [[175, -162.4], [181, -161.6], [187, -160.8], [194, -160.0]],
      [[171, -158.0], [178, -157.0], [185, -156.0], [193, -155.0]],
      [[168, -153.2], [176, -152.2], [184, -151.2], [191, -150.2]],
      // 315° stepped granite rock-cut terrace coping greenery (seated solidly into Terrace 1 & 2 coping -> ZERO floating!)
      [[-42.0, -33.0], [-34.0, -38.0], [-26.0, -43.0]],
      [[-37.5, -26.0], [-29.6, -30.8], [-21.5, -36.0]],
      // Shaw Auditorium ENTIRE right-flank slope foot hiding bare slope & skinny trunks in 29.jpg! (#39, #45!)
      [[24, 29], [44, 29], [64, 29], [82, 29]],
      [[28, 22], [54, 22]],
      // ENTIRE far-left cliff skirt outer-edge dense cascading shrub wall (diagMinX+3.2 m, z=-52..-156! 05.jpg! #38!)
      [[-44, -52], [-34, -58], [-26, -66], [-14, -78], [-2, -88], [10, -98], [22, -108], [32, -120], [39, -134], [43, -146], [45, -156]],
      // Lower-left curved Campus Circuit Road OUTER embankment continuous shrub belts (taller 2.8m between 270° & 315°, low 1.65m across 270° & 315° corridors! 05.jpg #38!)
      [[-107, 30], [-107, 20], [-106, 10]],
      [[-103, 4], [-97, -10], [-87, -24], [-73, -36]],
      [[-61, -43], [-48, -50]],
    ];
    shrubBands.forEach((pts, bi) => {
      const is0Slope = bi === 0 || bi === 1;
      const is45Slope = bi >= 2 && bi <= 5;
      const is315Terrace = bi === 6 || bi === 7;
      const isShawFoot = bi === 8 || bi === 9;
      const isOuterEdge = bi === 10;
      const isRoadArcLow = bi === 11 || bi === 13;
      const isRoadArcMid = bi === 12;
      const worldPts = pts.map(([sx, sz]) => {
        const sxS = isOuterEdge ? Math.max(sx, diagMinX(sz) + 3.2) : (isRoadArcLow || isRoadArcMid) ? Math.max(sx, diagMinX(sz) + 2.8) : sx;
        let baseY;
        if (is315Terrace) {
          baseY = bi === 6 ? 4.32 : 8.32;
        } else if (is0Slope) {
          const tMin = Math.min(terrainYSurvey(sxS, sz), terrainYSurvey(sxS - 2.5, sz), terrainYSurvey(sxS, sz - 2.5));
          baseY = Math.max(0.0, tMin - 0.35);
        } else if (is45Slope) {
          baseY = Math.max(0.0, terrainYSurvey(sxS, sz) - 0.45);
        } else if (isOuterEdge) {
          baseY = Math.max(0.0, terrainYSurvey(sxS, sz) - 0.45);
        } else {
          baseY = terrainYSurvey(sxS, sz) - 0.25;
        }
        return [fx(sxS), baseY, fz(sz)];
      });
      campusGrove.shrubs(worldPts, {
        height: isOuterEdge ? 3.4 : isShawFoot ? (bi === 8 ? 3.2 : 2.8) : is0Slope ? 3.4 : is45Slope ? 3.0 : isRoadArcMid ? 2.8 : isRoadArcLow ? 1.65 : 1.85,
        width: isOuterEdge ? 3.2 : isShawFoot ? 3.6 : (is0Slope || is45Slope) ? 3.4 : isRoadArcMid ? 3.2 : isRoadArcLow ? 2.8 : 2.1,
        kind: bi % 2 === 0 ? "dark" : "green",
        tint: [0.64, 0.40, 1.44],
        seed: 940 + bi,
      });
    });
  }
  campusGrove.plant("hillside_grove");
};
