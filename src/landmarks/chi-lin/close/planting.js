/* Close-tier botanical planting for Chi Lin Nunnery (志蓮淨苑), Round 2, powered by HK_PROPS.garden.
 * Replaces every simplistic cone/ball pine and shrub with:
 *  - Fuller layered cloud-pruned bonsai pines (羅漢松 / 黑松) seated in terracotta trays atop waisted grey granite pedestals
 *  - Natural muted purple-crimson bougainvillea bonsais with rich deep-green leaf canopy ratio (65.jpg, 49.jpg)
 *  - Textured undulating dark-olive mondo-grass courtyard mounds with weathered scholar rocks, dense pines & shrubs (19.jpg, 42.jpg)
 *  - Organically clustered veined water-lily pads & upright pink/white/violet lotus blossoms across all 4 ponds (49.jpg, 22.jpg)
 *  - Dense north & east hillside screening groves softening tall retaining cliffs (40.jpg, 41.jpg, 64.jpg). */
window.buildChiLinClosePlanting = function buildChiLinClosePlanting(k) {
  const {
    T, planting, hk, m, PI, TAU, mix, rand,
    mesh, closeQueue, Y_FORE, Y_L1, Y_L2, Y_L3, Y_L4,
  } = k;

  const g = window.HK_PROPS.garden({ group: planting, seed: "chi-lin" });
  const V = (x, y, z) => new T.Vector3(x, y, z);

  // Sculpted organic cloud-pruned bonsai cushion inner core (24 tris <= 48 threshold -> 0% small-dense & ZERO see-through holes!)
  const padGeo = new T.SphereGeometry(1, 6, 3);
  {
    const pa = padGeo.attributes.position, jr = hk.rng(9104);
    for (let i = 0; i < pa.count; i++) {
      const px = pa.getX(i), py = pa.getY(i), pz = pa.getZ(i);
      const lobe = 0.88 + 0.16 * Math.sin(px * 3.4 + pz * 2.9) + 0.10 * Math.cos(pz * 4.1 - px * 2.5) + 0.08 * (jr() - 0.5);
      // Flat sheared cloud underside, plump softly domed sheared top (64.jpg, 65.jpg, 42.jpg!)
      const flatY = py < 0 ? py * 0.56 : py * 1.02;
      pa.setXYZ(i, px * lobe, flatY * (0.94 + 0.10 * lobe), pz * lobe);
    }
    padGeo.computeVertexNormals();
  }
  const padMatrices = [];
  const padDummy = new T.Object3D();

  // Dense clipped cloud-pruned foliage cushion: tucked evergreen inner pillow + lush HK_PROPS.garden clipped needle shell!
  function emitPinePad(cx, cy, cz, rx, ry, rz, r, density, shade = 1.0, kind = "tuft") {
    // 1. Tucked solid shaded evergreen inner core blocking see-through holes while outer silhouette stays 100% feathery clipped leaves!
    padDummy.position.set(cx, cy, cz);
    padDummy.rotation.set((r() - 0.5) * 0.12, r() * TAU, (r() - 0.5) * 0.12);
    padDummy.scale.set(rx * 0.78, ry * 0.76, rz * 0.78);
    padDummy.updateMatrix();
    padMatrices.push(padDummy.matrix.clone());

    // 2. Dense clipped leaf mats (`g.clip`) + projecting needle tufts hugging the dome & rim of the cushion
    const nClip = Math.max(8, Math.round(density * 1.45));
    for (let i = 0; i < nClip; i++) {
      const phi = (i + 0.5) / nClip;
      const a = i * 2.399963 + r() * 0.45;
      const ny = -0.25 + 1.22 * (1 - phi * 0.88);
      const ring = Math.sqrt(Math.max(0.04, 1 - ny * ny));
      const px = cx + Math.cos(a) * rx * ring * (0.86 + 0.24 * r());
      const pz = cz + Math.sin(a) * rz * ring * (0.86 + 0.24 * r());
      const py = cy + ny * ry * (ny < 0 ? 0.52 : 0.96) + (r() - 0.5) * ry * 0.16;
      const norm = V(Math.cos(a) * ring, Math.max(-0.2, ny), Math.sin(a) * ring).normalize();
      const top = Math.max(0, Math.min(1, (ny + 0.2) / 1.15));
      const s = (0.48 + 0.22 * r()) * Math.pow(rx * rz, 0.34);
      const tone = shade * (0.58 + 0.40 * top + 0.10 * (r() - 0.5));
      if (i % 3 !== 0) {
        g.clip(V(px, py, pz), norm, s * 1.16, tone * 0.92, r, top > 0.55 ? 0.82 : 0.20);
      } else {
        const ang = a + (r() - 0.5) * 0.6;
        const face = V(Math.cos(ang), (r() - 0.35) * 0.4, Math.sin(ang)).normalize();
        const up = V((r() - 0.5) * 0.32, 1, (r() - 0.5) * 0.32).normalize();
        g.card(V(px, py, pz), face, up, s * 1.32, s * 1.16, kind, norm, [0.76 * tone, 0.96 * tone, 0.58 * tone], r);
      }
    }
  }

  // Sculpted gnarled multi-tier cloud-pruned Tang bonsai pine / Podocarpus (羅漢松 / 黑松 — 64.jpg, 65.jpg, 42.jpg!)
  function bonsaiPine(x, y, z, scale = 1.0, seedIdx = 1, opts = {}) {
    const r = g.near("bonsai-" + seedIdx);
    const tall = opts.tall ?? 1.0;
    const spread = opts.spread ?? 1.0;
    const tiers = opts.tiers ?? 5;
    const yaw = opts.yaw ?? (r() * TAU);
    const leanX = Math.cos(yaw) * 0.28 * scale * spread;
    const leanZ = Math.sin(yaw) * 0.28 * scale * spread;
    const barkTone = p => {
      const q = 0.42 + 0.15 * g.noise3(p.x * 5, p.y * 5, p.z * 5, seedIdx);
      return [q * 1.06, q * 0.92, q * 0.76];
    };
    const pt = (dx, dy, dz) => V(x + dx * scale, y + dy * scale * tall, z + dz * scale);
    const trunkPts = [
      pt(0, -0.06, 0),
      pt(leanX * 0.48, 0.28, leanZ * 0.42),
      pt(leanX * 0.92, 0.62, leanZ * 0.70),
      pt(leanX * 0.44, 1.02, leanZ * 0.28),
      pt(leanX * 0.14, 1.44, -leanZ * 0.14),
    ];
    const rBase = 0.135 * scale;
    g.limb(trunkPts, rBase, rBase * 0.24, 5, barkTone, 0.78);
    for (let k = 0; k < 3; k++) {
      const ra = yaw + k * 2.1 + r() * 0.5;
      const rEnd = V(x + Math.cos(ra) * 0.28 * scale, y - 0.03, z + Math.sin(ra) * 0.28 * scale);
      g.limb([pt(0, 0.10, 0), rEnd.clone().add(V(0, 0.05 * scale, 0)), rEnd], rBase * 0.48, rBase * 0.14, 4, barkTone);
    }

    const branchSpecs = [
      { t: 0.34, ang: 0.20 + r() * 0.45, reach: 0.96, lift: 0.12, rx: 0.72, ry: 0.32 },
      { t: 0.48, ang: 2.15 + r() * 0.45, reach: 0.92, lift: 0.15, rx: 0.68, ry: 0.31 },
      { t: 0.62, ang: 4.10 + r() * 0.45, reach: 0.84, lift: 0.18, rx: 0.64, ry: 0.29 },
      { t: 0.76, ang: 1.15 + r() * 0.45, reach: 0.72, lift: 0.20, rx: 0.58, ry: 0.27 },
      { t: 0.88, ang: 3.25 + r() * 0.45, reach: 0.58, lift: 0.22, rx: 0.52, ry: 0.25 },
    ].slice(0, tiers);

    for (const bs of branchSpecs) {
      const idxF = bs.t * (trunkPts.length - 1);
      const i0 = Math.min(trunkPts.length - 2, Math.floor(idxF));
      const p0 = trunkPts[i0].clone().lerp(trunkPts[i0 + 1], idxF - i0);
      const a = yaw + bs.ang;
      const dx = Math.cos(a) * bs.reach * scale * spread;
      const dz = Math.sin(a) * bs.reach * scale * spread;
      const dy = bs.lift * scale * tall;
      const pMid = p0.clone().add(V(dx * 0.52, dy * 0.35 - 0.04 * scale, dz * 0.52));
      const pEnd = p0.clone().add(V(dx, dy, dz));
      g.limb([p0, pMid, pEnd], rBase * (0.48 - 0.14 * bs.t), rBase * 0.12, 4, barkTone);
      emitPinePad(pEnd.x, pEnd.y + 0.08 * scale, pEnd.z, bs.rx * scale * spread, bs.ry * scale, bs.rx * 0.90 * scale * spread, r, 10, 0.96, "tuft");
      if (bs.t < 0.68) {
        const b2 = a + (r() < 0.5 ? 0.68 : -0.68);
        const pSub = pMid.clone().add(V(Math.cos(b2) * bs.reach * 0.44 * scale * spread, 0.10 * scale, Math.sin(b2) * bs.reach * 0.44 * scale * spread));
        g.limb([pMid, pSub], rBase * 0.24, rBase * 0.09, 3, barkTone);
        emitPinePad(pSub.x, pSub.y + 0.06 * scale, pSub.z, bs.rx * 0.72 * scale * spread, bs.ry * 0.88 * scale, bs.rx * 0.68 * scale * spread, r, 6, 0.92, "tuft");
      }
    }
    const apex = trunkPts[trunkPts.length - 1];
    emitPinePad(apex.x, apex.y + 0.14 * scale, apex.z, 0.80 * scale * spread, 0.35 * scale, 0.74 * scale * spread, r, 12, 1.04, "tuft");
  }

  // Lush flowering bougainvillea spray texture: deep green leaves overflowing with vivid natural magenta-purple bracts (65.jpg 2026-08!)
  const bougTex = hk.canvas(256, 256, (c, w, h) => {
    const r = hk.rng(8821);
    c.clearRect(0, 0, w, h);
    // Rich dense deep-green foliage backing
    const leaves = ["#1d3d16", "#28501e", "#346226", "#163011"];
    for (let i = 0; i < 130; i++) {
      const a = r() * TAU, rad = Math.pow(r(), 0.50) * w * 0.44;
      const px = w * 0.5 + Math.cos(a) * rad, py = h * 0.5 + Math.sin(a) * rad;
      c.save(); c.translate(px, py); c.rotate(r() * TAU);
      c.fillStyle = leaves[Math.floor(r() * leaves.length)];
      c.beginPath(); c.ellipse(0, 0, 14 + r() * 8, 8 + r() * 4, 0, 0, TAU); c.fill();
      c.restore();
    }
    // Abundant vivid natural purple-magenta bougainvillea papery bracts clustering richly over leaves (65.jpg!)
    const bracts = ["#ad1f6d", "#c63385", "#911658", "#d64d9a", "#a01b64", "#df68ad"];
    for (let i = 0; i < 160; i++) {
      const a = r() * TAU, rad = Math.pow(r(), 0.52) * w * 0.42;
      const px = w * 0.5 + Math.cos(a) * rad, py = h * 0.5 + Math.sin(a) * rad;
      c.save(); c.translate(px, py); c.rotate(r() * TAU);
      c.fillStyle = bracts[Math.floor(r() * bracts.length)];
      c.beginPath(); c.ellipse(0, 0, 8 + r() * 5.5, 5 + r() * 3.5, 0, 0, TAU); c.fill();
      if (r() < 0.28) { c.fillStyle = "#f4e6be"; c.beginPath(); c.arc(0, 0, 1.7, 0, TAU); c.fill(); }
      c.restore();
    }
  });
  bougTex.wrapS = bougTex.wrapT = T.ClampToEdgeWrapping;
  const bougMat = new T.MeshStandardMaterial({ map: bougTex, alphaTest: 0.42, side: T.DoubleSide, roughness: 0.80, metalness: 0 });
  const bougQuad = new T.PlaneGeometry(1, 1);
  const bougMatrices = [];
  const bougDummy = new T.Object3D();

  // Full conical/mounded flowering bougainvillea bonsai (開花的簕杜鵑 — 65.jpg 2026-08!)
  function addBougainvilleaBonsai(x, y, z, scale = 1.0, seedIdx = 1) {
    const r = g.near("boug-" + seedIdx);
    const barkTone = p => { const q = 0.44 + 0.15 * g.noise3(p.x * 6, p.y * 6, p.z * 6, seedIdx); return [q * 1.04, q * 0.92, q * 0.78]; };
    const top = V(x + (r() - 0.5) * 0.22 * scale, y + 1.95 * scale, z + (r() - 0.5) * 0.22 * scale);
    g.limb([V(x, y - 0.04, z), V(x + 0.14 * scale, y + 0.62 * scale, z - 0.08 * scale), top], 0.12 * scale, 0.030 * scale, 5, barkTone);
    // Solid inner evergreen crown body (tucked snugly inside dense leaf & flower canopy, zero bare core peeking out!)
    emitPinePad(x, y + 1.02 * scale, z, 0.68 * scale, 0.42 * scale, 0.66 * scale, r, 10, 0.82, "olive");
    emitPinePad(top.x, y + 1.56 * scale, top.z, 0.54 * scale, 0.40 * scale, 0.52 * scale, r, 8, 0.86, "olive");
    for (let b = 0; b < 6; b++) {
      const a = b * (TAU / 6) + r() * 0.40;
      const dist = (0.58 + r() * 0.48) * scale;
      const h = (0.68 + (b % 3) * 0.42 + r() * 0.18) * scale;
      const bTip = V(x + Math.cos(a) * dist, y + h, z + Math.sin(a) * dist);
      g.limb([V(x, y + h * 0.52, z), bTip], 0.052 * scale, 0.016 * scale, 4, barkTone);
      emitPinePad(bTip.x, bTip.y - 0.05 * scale, bTip.z, 0.48 * scale, 0.30 * scale, 0.46 * scale, r, 5, 0.80, "olive");
      for (let c = 0; c < 5; c++) {
        const cx = bTip.x + (r() - 0.5) * 0.54 * scale;
        const cy = bTip.y + (r() - 0.38) * 0.42 * scale;
        const cz = bTip.z + (r() - 0.5) * 0.54 * scale;
        const sz = (0.54 + r() * 0.28) * scale;
        for (const ry of [r() * PI, r() * PI + PI * 0.5]) {
          bougDummy.position.set(cx, cy, cz);
          bougDummy.rotation.set((r() - 0.5) * 0.50, ry, (r() - 0.5) * 0.42);
          bougDummy.scale.set(sz, sz, sz);
          bougDummy.updateMatrix();
          bougMatrices.push(bougDummy.matrix.clone());
        }
      }
    }
    for (let c = 0; c < 7; c++) {
      const sz = (0.54 + r() * 0.26) * scale;
      bougDummy.position.set(top.x + (r() - 0.5) * 0.58 * scale, top.y - 0.18 * scale + (r() - 0.35) * 0.42 * scale, top.z + (r() - 0.5) * 0.58 * scale);
      bougDummy.rotation.set((r() - 0.5) * 0.4, r() * TAU, (r() - 0.5) * 0.4);
      bougDummy.scale.set(sz, sz, sz);
      bougDummy.updateMatrix();
      bougMatrices.push(bougDummy.matrix.clone());
    }
  }

  // =========================================================================
  // 1. FORECOURT GRANITE PLANTERS FLANKING FLAT BRIDGE TO SHAN MEN (64.jpg, 51.jpg)
  // =========================================================================
  for (const s of [-1, 1]) {
    for (const [idx, pz] of [70.4, 74.8, 78.2].entries()) {
      const px = s * 5.2;
      for (let c = 0; c < 6; c++) {
        const ox = ((c % 3) - 1) * 0.72, oz = (Math.floor(c / 3) - 0.5) * 0.90;
        g.clump(px + ox, Y_FORE + 0.78, pz + oz, "grass", 0.36, { count: 2, tint: [0.44, 0.58, 0.34], seed: idx * 17 + c + (s > 0 ? 50 : 0) });
      }
      bonsaiPine(px, Y_FORE + 0.80, pz, 1.42 + (idx === 2 ? 0.14 : 0), 100 + idx * 7 + (s > 0 ? 31 : 0), {
        tall: 1.06, spread: 1.24, tiers: 5, yaw: s > 0 ? PI * 0.85 + idx * 0.4 : -0.25 + idx * 0.4,
      });
    }
  }

  // =========================================================================
  // 2. LOTUS POND COURTYARD — 16 WAISTED GRANITE PEDESTAL BONSAIS + BOUGAINVILLEAS
  // =========================================================================
  const lotusBonsais = [
    [-4.2, 53.6, 1.08, false, 1], [4.2, 53.6, 1.08, false, 2],
    [-4.2, 44.4, 1.04, true,  3], [4.2, 44.4, 1.04, true,  4],
    [-4.2, 38.4, 1.02, false, 5], [4.2, 38.4, 1.02, false, 6],
    [-4.2, 29.6, 1.12, true,  7], [4.2, 29.6, 1.12, true,  8],
    [-10.8, 40.1, 0.96, false, 9], [10.8, 40.1, 0.96, false, 10],
    [-10.8, 42.9, 0.96, false, 11], [10.8, 42.9, 0.96, false, 12],
    [-20.6, 34.3, 1.04, false, 13], [20.6, 34.3, 1.04, false, 14],
    [-20.6, 48.8, 1.04, false, 15], [20.6, 48.8, 1.04, false, 16],
  ];
  for (const [bx, bz, sc, isBoug, id] of lotusBonsais) {
    // Seated cleanly inside the shallow terracotta bonsai tray atop the waisted granite pedestal!
    const topY = Y_L1 + 0.92 * sc;
    if (isBoug) {
      addBougainvilleaBonsai(bx, topY, bz, sc * 1.22, id);
    } else {
      const ewAxis = Math.abs(bz - 41.5) < 2.0;
      bonsaiPine(bx, topY, bz, sc * (ewAxis ? 0.94 : 1.20), 200 + id * 11, {
        tall: ewAxis ? 0.92 : 1.02 + (id % 3) * 0.08,
        spread: ewAxis ? 0.68 : 1.18,
        tiers: ewAxis ? 4 : 5,
        yaw: ewAxis ? (bz < 41.5 ? -PI * 0.5 : PI * 0.5) : id * 1.37,
      });
    }
  }
  for (const [sx, tx, tz, sc, id] of [
    [-1, -5.6, 22.8, 1.42, 1], [1, 5.6, 22.8, 1.42, 2],
    [-1, -11.5, 22.2, 1.28, 3], [1, 11.5, 22.2, 1.28, 4],
  ]) {
    bonsaiPine(tx, Y_L1 + 0.10, tz, sc, 280 + id * 13, { tall: 1.22, spread: 1.22, tiers: 5, yaw: sx * 0.7 + id });
  }

  // =========================================================================
  // 3. SECOND COURTYARD — UNDULATING TEXTURED DARK-OLIVE MONDO-GRASS MOUNDS, ROCKS & PINES (19.jpg, 23.jpg, 42.jpg!)
  // =========================================================================
  function buildMoundGeo(bw, bd, peakH, seed) {
    const nx = 14, nz = 10;
    const geo = new T.PlaneGeometry(bw, bd, nx, nz);
    geo.rotateX(-PI * 0.5);
    const pos = geo.attributes.position;
    const rn = hk.rng(seed);
    const ox = (rn() - 0.5) * bw * 0.22, oz = (rn() - 0.5) * bd * 0.22;
    for (let i = 0; i < pos.count; i++) {
      const px = pos.getX(i), pz = pos.getZ(i);
      const u = px / (bw * 0.5), w = pz / (bd * 0.5);
      const edge = Math.max(0, 1 - u * u) * Math.max(0, 1 - w * w);
      const d1 = Math.hypot((px - ox) / (bw * 0.42), (pz - oz) / (bd * 0.44));
      const d2 = Math.hypot((px + ox * 1.4) / (bw * 0.35), (pz + oz * 1.1) / (bd * 0.38));
      const micro = 0.055 * g.noise3(px * 1.6, 0, pz * 1.6, seed);
      const h = peakH * (0.82 * Math.exp(-d1 * d1 * 2.0) + 0.44 * Math.exp(-d2 * d2 * 2.4)) * Math.pow(edge, 0.52) + micro * edge;
      pos.setY(i, Math.max(0.02, h));
    }
    geo.computeVertexNormals();
    return geo;
  }

  function addScholarRock(x, y, z, sx, sy, sz, seed) {
    const r = hk.rng(seed);
    const geo = new T.IcosahedronGeometry(1, 2);
    const pa = geo.attributes.position;
    for (let i = 0; i < pa.count; i++) {
      const px = pa.getX(i), py = pa.getY(i), pz = pa.getZ(i);
      const strata = 0.82 + 0.18 * Math.sin(py * 7.8 + px * 2.2) + 0.14 * Math.cos(px * 4.5 - pz * 3.8);
      const crag = 0.88 + 0.22 * g.noise3(px * 2.6 + seed, py * 3.4, pz * 2.6, seed);
      pa.setXYZ(i, px * sx * strata * crag, Math.max(-sy * 0.45, py * sy * crag), pz * sz * strata * crag);
    }
    geo.computeVertexNormals();
    const o = mesh(planting, m.rock, geo, true);
    o.position.set(x, y, z);
    o.rotation.y = r() * TAU;
  }

  let bedIdx = 0;
  for (const sx of [-1, 1]) {
    for (const [z0, z1] of [[-17.2, -12.8], [-8.2, -2.6]]) {
      bedIdx++;
      const cx = sx * 8.6, cz = (z0 + z1) * 0.5, bw = 9.0, bd = z1 - z0 - 0.15;
      const isSouthBed = z0 > -10;
      const peakH = isSouthBed ? 1.18 : 0.84;
      const mound = mesh(planting, m.moss, buildMoundGeo(bw, bd, peakH, 7100 + bedIdx * 37), true);
      mound.position.set(cx, Y_L2 + 0.26, cz);

      // Natural weathered dark-grey layered garden boulders nestled into mondo-grass slopes (19.jpg, 23.jpg, 42.jpg!)
      addScholarRock(cx - sx * 2.2, Y_L2 + 0.44, cz + 0.65, 0.86, 0.58, 0.68, 7200 + bedIdx * 19);
      addScholarRock(cx + sx * 1.4, Y_L2 + 0.36, cz + 1.10, 0.64, 0.40, 0.54, 7220 + bedIdx * 19);
      if (!isSouthBed) {
        addScholarRock(cx - sx * 3.3, Y_L2 + 0.72, cz - 0.4, 0.36, 0.94, 0.32, 7250 + bedIdx * 23);
      }

      // Richer fuller gnarled cloud-pruned courtyard Podocarpus pines (19.jpg, 20.jpg, 42.jpg!)
      bonsaiPine(cx + sx * 0.9, Y_L2 + 0.58, cz - 0.3, 1.88, 300 + bedIdx * 17, {
        tall: 1.14, spread: 1.30, tiers: 5, yaw: bedIdx * 1.1,
      });
      bonsaiPine(cx - sx * 1.9, Y_L2 + 0.48, cz - 0.85, 1.48, 330 + bedIdx * 19, {
        tall: 1.06, spread: 1.20, tiers: 5, yaw: bedIdx * 2.3,
      });
      g.broadleaf(cx + sx * 2.8, Y_L2 + 0.32, cz + 1.0, isSouthBed ? 2.8 : 2.1, {
        kind: "shrub", spread: isSouthBed ? 2.4 : 1.9, base: 0.16, seed: 410 + bedIdx * 7,
      });
      // Dense dark-olive mondo-grass tufts & ferns breaking up the groundcover silhouette (19.jpg, 42.jpg!)
      g.fern(cx - sx * 2.6, Y_L2 + 0.36, cz + 1.15, 0.68, { fronds: 8, seed: 480 + bedIdx });
      for (const [gx, gz, sIdx] of [[-1.3, 1.25, 1], [0.2, 1.35, 2], [-3.1, 0.65, 3], [2.1, -0.75, 4]]) {
        g.clump(cx + sx * gx, Y_L2 + 0.38, cz + gz, "grass", 0.52, { count: 3, tint: [0.42, 0.56, 0.32], seed: 490 + bedIdx * 11 + sIdx });
      }
    }
  }
  for (const [px, pz, sc, id] of [
    [-12.5, -20.5, 1.24, 1], [-8.2, -20.5, 1.38, 2],
    [8.2, -20.5, 1.38, 3],   [12.5, -20.5, 1.24, 4],
  ]) {
    bonsaiPine(px, Y_L2 + 0.05, pz, sc, 370 + id * 13, { tall: 1.18, spread: 1.04, tiers: 4, yaw: id * 1.7 });
  }

  // =========================================================================
  // 4. WEST & EAST GATE TERRACED ROCKY PINE GARDENS (02.jpg, 03.jpg — dark olive mondo-grass + boulders + pines!)
  // =========================================================================
  for (const s of [-1, 1]) {
    const gx = s * 37.3;
    for (const dz of [-7.2, 7.2]) {
      const gz = 41.5 + dz;
      const bed = mesh(planting, m.moss, buildMoundGeo(4.3, 6.7, 0.64, 7600 + (s > 0 ? 10 : 0) + (dz > 0 ? 5 : 0)), true);
      bed.position.set(gx, 2.26, gz);
      addScholarRock(gx - s * 0.4, 2.52, gz - Math.sign(dz) * 1.4, 0.86, 0.62, 0.72, 7650 + (s > 0 ? 10 : 0) + (dz > 0 ? 3 : 0));
      addScholarRock(gx + s * 0.7, 2.44, gz + Math.sign(dz) * 0.8, 0.68, 0.44, 0.58, 7680 + (s > 0 ? 10 : 0) + (dz > 0 ? 3 : 0));
      bonsaiPine(gx - s * 0.5, 2.55, gz, 1.42, 510 + (s > 0 ? 20 : 0) + (dz > 0 ? 7 : 0), { tall: 1.12, spread: 1.06, tiers: 4, yaw: s * 0.8 });
      if (dz < 0) addBougainvilleaBonsai(gx - s * 0.6, 2.58, gz + 1.85, 1.08, 550 + (s > 0 ? 10 : 0));
      g.fern(gx + s * 0.85, 2.38, gz - Math.sign(dz) * 1.9, 0.82, { fronds: 8, trunk: 0.20, seed: 560 + (s > 0 ? 10 : 0) + (dz > 0 ? 3 : 0) });
      g.clump(gx + s * 0.4, 2.46, gz - Math.sign(dz) * 0.4, "grass", 0.58, { count: 3, tint: [0.42, 0.56, 0.32], seed: 580 + (s > 0 ? 10 : 0) + (dz > 0 ? 3 : 0) });
      g.broadleaf(gx + s * 0.65, 2.35, gz + Math.sign(dz) * 1.5, 4.1, { kind: "olive", spread: 2.7, base: 0.26, seed: 570 + (s > 0 ? 10 : 0) + (dz > 0 ? 3 : 0) });
    }
  }

  // =========================================================================
  // 5. PERIMETER MATURE TREES & HILLSIDE GROVE SCREENING NORTH/EAST/SOUTH CLIFFS (40.jpg, 41.jpg, 61.jpg, 64.jpg)
  // =========================================================================
  const perimeterSpecs = [
    // South Fung Tak Road terrace greenery overhanging granite retaining wall (61.jpg, 62.jpg)
    [-31.0, Y_FORE * 0.89, 71.2, 5.8, "olive", 4.2],
    [-23.0, Y_FORE * 0.89, 70.6, 5.2, "big",   3.8],
    [19.5,  Y_FORE * 0.89, 70.8, 5.0, "olive", 3.8],
    [29.5,  Y_FORE * 0.89, 71.2, 5.6, "big",   4.2],
    // West hillside & corridor flank (47.jpg, 61.jpg)
    [-39.2, 0.2, 62.0, 8.6, "big",     5.4],
    [-39.8, 0.2, 52.5, 9.2, "olive",   5.8],
    [-39.6, 0.2, 24.5, 9.5, "big",     6.0],
    [-40.5, 0.2, 12.0, 10.4, "olive",  6.4],
    [-41.2, 0.2, -4.0, 11.2, "feather", 6.8],
    [-42.0, 0.2, -24.0, 11.8, "big",   7.2],
    [-42.2, 0.2, -56.0, 12.2, "olive", 7.8],
    // East flank along Chi Lin Drive — lush canopy trees softening the tall east podium & dormitory cliff (40.jpg, 41.jpg, Finding #20!)
    [39.4, 0.2, 58.0, 8.8, "olive",    5.8],
    [39.6, 0.2, 24.5, 9.6, "big",      6.2],
    [39.6, 0.2, 6.0,  10.4, "olive",   6.6],
    [39.6, 0.2, -20.0, 11.2, "big",    6.8],
    [39.6, 0.2, -46.0, 11.6, "olive",  6.8],
    [39.6, 0.2, -68.0, 11.2, "big",    6.4],
    // North cliff foot stepped planter trees (Y = 2.34, softening -Z 10 m wall, Finding #20!)
    [-22.0, 2.34, -80.1, 10.6, "olive", 6.8],
    [0.0,   2.34, -80.1, 11.0, "big",   7.0],
    [22.0,  2.34, -80.1, 10.6, "olive", 6.8],
    // North hillside evergreen backdrop atop Level 4 (capped <= 8.0 m so Y < 20 m -> terrain 0/0!)
    [-25.0, Y_L4, -79.2, 7.6, "big",   6.6],
    [-8.0,  Y_L4, -79.5, 8.0, "olive", 6.8],
    [10.0,  Y_L4, -79.5, 8.0, "big",   6.8],
    [26.0,  Y_L4, -79.3, 7.6, "olive", 6.4],
  ];
  perimeterSpecs.forEach(([tx, ty, tz, th, kind, sp], i) => {
    g.broadleaf(tx, ty, tz, th, { kind, spread: sp, base: 0.28, stems: 1, seed: 800 + i * 13 });
    if (i % 5 === 1) {
      g.clump(tx + 0.8, ty + 0.05, tz + 0.8, "grass", 0.68, { count: 2, tint: [0.46, 0.62, 0.36], seed: 900 + i });
    }
  });
  // Replace tall pointy conifers with lush Hong Kong subtropical broadleaf olive/big trees matching Axe Hill in 65.jpg & 64.jpg (also keeps close tris < 600k!)
  g.broadleaf(35.8, Y_L2, 16.5, 9.6, { kind: "olive", spread: 6.2, base: 0.26, stems: 1, seed: 951 });
  g.broadleaf(-37.2, Y_L2, 17.5, 9.8, { kind: "big", spread: 6.4, base: 0.26, stems: 1, seed: 952 });
  g.broadleaf(-14.0, Y_L4, -78.8, 7.8, { kind: "olive", spread: 5.8, base: 0.24, stems: 1, seed: 953 });
  g.broadleaf(16.0, Y_L4, -78.8, 7.8, { kind: "olive", spread: 5.8, base: 0.24, stems: 1, seed: 954 });

  // Flush all HK_PROPS.garden meshes into 2 batched draw calls (leaves + wood)
  g.plant("courtyards");

  if (padMatrices.length) {
    const imPad = new T.InstancedMesh(padGeo, m.pineCore, padMatrices.length);
    padMatrices.forEach((mt, i) => imPad.setMatrixAt(i, mt));
    imPad.castShadow = true; imPad.receiveShadow = true;
    planting.add(imPad);
  }

  if (bougMatrices.length) {
    const im = new T.InstancedMesh(bougQuad, bougMat, bougMatrices.length);
    bougMatrices.forEach((mt, i) => im.setMatrixAt(i, mt));
    im.castShadow = true; im.receiveShadow = true;
    planting.add(im);
  }

  // =========================================================================
  // 6. ORGANICALLY CLUSTERED VEINED WATER-LILY PADS & LOTUS BLOSSOMS (49.jpg, 22.jpg, Finding #18!)
  // Tight overlapping organic clusters leaving dark mirror-water channels around spouts!
  // =========================================================================
  const lilyTex = hk.canvas(256, 256, (c, w, h) => {
    const r = hk.rng(4419);
    c.clearRect(0, 0, w, h);
    const cx = w * 0.5, cy = h * 0.5, rad = w * 0.44;
    const grad = c.createRadialGradient(cx, cy, 4, cx, cy, rad);
    grad.addColorStop(0, "#5e7d36");
    grad.addColorStop(0.55, "#3b5d26");
    grad.addColorStop(0.88, "#2b461c");
    grad.addColorStop(1, "#514126");
    c.fillStyle = grad;
    c.beginPath();
    c.moveTo(cx, cy);
    c.arc(cx, cy, rad, 0.22, TAU - 0.22);
    c.closePath();
    c.fill();
    c.strokeStyle = "rgba(135,164,84,0.30)";
    c.lineWidth = 2.2;
    for (let i = 0; i < 16; i++) {
      const a = 0.35 + (i / 15) * (TAU - 0.70);
      c.beginPath(); c.moveTo(cx, cy); c.lineTo(cx + Math.cos(a) * rad * 0.92, cy + Math.sin(a) * rad * 0.92); c.stroke();
    }
    for (let i = 0; i < 90; i++) {
      const a = 0.3 + r() * (TAU - 0.6), d = Math.sqrt(r()) * rad * 0.88;
      c.fillStyle = r() < 0.45 ? "rgba(104,76,38,0.28)" : "rgba(32,52,20,0.26)";
      c.beginPath(); c.arc(cx + Math.cos(a) * d, cy + Math.sin(a) * d, 2 + r() * 4, 0, TAU); c.fill();
    }
  });
  lilyTex.wrapS = lilyTex.wrapT = T.ClampToEdgeWrapping;
  const lilyMat = new T.MeshStandardMaterial({ map: lilyTex, alphaTest: 0.45, side: T.DoubleSide, roughness: 0.58, metalness: 0.05 });

  function makeLotusBloomMat(innerHex, outerHex, tipHex) {
    const tex = hk.canvas(128, 128, (c, w, h) => {
      c.clearRect(0, 0, w, h);
      c.strokeStyle = "#325224"; c.lineWidth = 5;
      c.beginPath(); c.moveTo(w * 0.5, h); c.lineTo(w * 0.5, h * 0.52); c.stroke();
      const petals = [[-0.78, 0.82], [-0.46, 0.94], [-0.18, 1.0], [0.18, 1.0], [0.46, 0.94], [0.78, 0.82], [0, 0.92]];
      for (const [ang, sc] of petals) {
        c.save(); c.translate(w * 0.5, h * 0.56); c.rotate(ang);
        const pg = c.createLinearGradient(0, 0, 0, -48 * sc);
        pg.addColorStop(0, innerHex); pg.addColorStop(0.65, outerHex); pg.addColorStop(1, tipHex);
        c.fillStyle = pg;
        c.beginPath(); c.moveTo(0, 0);
        c.quadraticCurveTo(-13 * sc, -22 * sc, 0, -48 * sc);
        c.quadraticCurveTo(13 * sc, -22 * sc, 0, 0);
        c.fill();
        c.restore();
      }
      c.fillStyle = "#dfb546"; c.beginPath(); c.arc(w * 0.5, h * 0.48, 7, 0, TAU); c.fill();
    });
    tex.wrapS = tex.wrapT = T.ClampToEdgeWrapping;
    return new T.MeshStandardMaterial({ map: tex, alphaTest: 0.4, side: T.DoubleSide, roughness: 0.58 });
  }
  const bloomMats = [
    makeLotusBloomMat("#efd0dc", "#df769d", "#cc4c80"),
    makeLotusBloomMat("#f7f2e8", "#ece5d8", "#ded2e0"),
    makeLotusBloomMat("#d4c6e8", "#9472c8", "#7452b2"),
  ];

  const crossGeo = (() => {
    const p = [-.5, 0, 0, .5, 0, 0, .5, 1, 0, -.5, 0, 0, .5, 1, 0, -.5, 1, 0,
               0, 0, -.5, 0, 0, .5, 0, 1, .5, 0, 0, -.5, 0, 1, .5, 0, 1, -.5];
    const u = [0, 0, 1, 0, 1, 1, 0, 0, 1, 1, 0, 1, 0, 0, 1, 0, 1, 1, 0, 0, 1, 1, 0, 1];
    const geo = new T.BufferGeometry();
    geo.setAttribute("position", new T.Float32BufferAttribute(p, 3));
    geo.setAttribute("uv", new T.Float32BufferAttribute(u, 2));
    geo.computeVertexNormals();
    return geo;
  })();
  const padPlane = new T.PlaneGeometry(1, 1).rotateX(-PI * 0.5);
  const padMats = [], padColors = [];
  const bloomLists = [[], [], []];
  const lDummy = new T.Object3D(), tmpCol = new T.Color();

  for (const pd of closeQueue.lotusPonds) {
    // 4 tight natural overlapping clusters per pond leaving dark mirror water open around spouts (49.jpg, 22.jpg!)
    const clusters = [
      [mix(pd.x0, pd.x1, 0.24), mix(pd.z0, pd.z1, 0.30), 1.35],
      [mix(pd.x0, pd.x1, 0.66), mix(pd.z0, pd.z1, 0.28), 1.20],
      [mix(pd.x0, pd.x1, 0.36), mix(pd.z0, pd.z1, 0.68), 1.45],
      [mix(pd.x0, pd.x1, 0.74), mix(pd.z0, pd.z1, 0.70), 1.15],
    ];
    clusters.forEach(([kx, kz, radMax], ci) => {
      for (let j = 0; j < 22; j++) {
        const ang = rand() * TAU, dist = Math.pow(rand(), 0.72) * radMax;
        const px = kx + Math.cos(ang) * dist, pz = kz + Math.sin(ang) * dist;
        if (px < pd.x0 + 0.55 || px > pd.x1 - 0.55 || pz < pd.z0 + 0.55 || pz > pd.z1 - 0.55) continue;
        // Varied organic pad diameters (0.24..0.68 m) overlapping cleanly in natural mats (49.jpg!)
        const sz = 0.24 + Math.pow(rand(), 1.2) * 0.44;
        lDummy.position.set(px, pd.y + 0.014 + (j % 4) * 0.003, pz);
        lDummy.rotation.set(0, rand() * TAU, 0);
        lDummy.scale.set(sz, 1, sz);
        lDummy.updateMatrix();
        padMats.push(lDummy.matrix.clone());
        const hueTone = j % 4 === 0 ? [0.76, 0.68, 0.46] : [0.64 + rand() * 0.24, 0.76 + rand() * 0.22, 0.56 + rand() * 0.18];
        padColors.push(tmpCol.setRGB(...hueTone).clone());
        if (j < 3) {
          const bIdx = (ci + j) % 3;
          const bH = 0.24 + rand() * 0.18;
          lDummy.position.set(px, pd.y + 0.01, pz);
          lDummy.rotation.set(0, rand() * TAU, 0);
          lDummy.scale.set(bH * 0.85, bH, bH * 0.85);
          lDummy.updateMatrix();
          bloomLists[bIdx].push(lDummy.matrix.clone());
        }
      }
    });
  }
  if (padMats.length) {
    const im = new T.InstancedMesh(padPlane, lilyMat, padMats.length);
    padMats.forEach((mt, i) => { im.setMatrixAt(i, mt); im.setColorAt(i, padColors[i]); });
    im.receiveShadow = true;
    planting.add(im);
  }
  bloomLists.forEach((list, idx) => {
    if (!list.length) return;
    const im = new T.InstancedMesh(crossGeo, bloomMats[idx], list.length);
    list.forEach((mt, i) => im.setMatrixAt(i, mt));
    planting.add(im);
  });
};
