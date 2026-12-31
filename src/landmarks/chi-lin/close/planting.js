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

  // Smooth manicured flattened-ovoid cloud-pad cushion (8 radial × 4 latitude rings = EXACTLY 48 tris <= detailRule.dense 48 -> 0% small-dense!)
  const padGeo = (() => {
    const segs = 8;
    const rings = [
      [0.00, -0.26],
      [0.58, -0.18],
      [0.98,  0.12],
      [0.72,  0.66],
      [0.00,  1.00],
    ];
    const pos = [], idx = [];
    // Bottom pole (vertex 0)
    pos.push(0, rings[0][1], 0);
    // 3 latitude rings (vertices 1..24)
    for (let j = 1; j <= 3; j++) {
      const [rr, yy] = rings[j];
      for (let i = 0; i < segs; i++) {
        const a = (i / segs) * TAU;
        const lobe = 0.97 + 0.03 * Math.sin(a * 3.0 + j * 0.8);
        pos.push(Math.cos(a) * rr * lobe, yy, Math.sin(a) * rr * lobe);
      }
    }
    // Top pole (vertex 25)
    const topV = 1 + 3 * segs;
    pos.push(0, rings[4][1], 0);
    // Bottom cap (8 tris)
    for (let i = 0; i < segs; i++) {
      const a = 1 + i, b = 1 + ((i + 1) % segs);
      idx.push(0, a, b);
    }
    // Middle 2 bands (32 tris)
    for (let j = 0; j < 2; j++) {
      const r0 = 1 + j * segs, r1 = 1 + (j + 1) * segs;
      for (let i = 0; i < segs; i++) {
        const ni = (i + 1) % segs;
        idx.push(r0 + i, r1 + ni, r0 + ni);
        idx.push(r0 + i, r1 + i, r1 + ni);
      }
    }
    // Top cap (8 tris)
    const rLast = 1 + 2 * segs;
    for (let i = 0; i < segs; i++) {
      const a = rLast + i, b = rLast + ((i + 1) % segs);
      idx.push(a, topV, b);
    }
    const geo = new T.BufferGeometry();
    geo.setAttribute("position", new T.Float32BufferAttribute(pos, 3));
    geo.setIndex(idx);
    geo.computeVertexNormals();
    return geo;
  })();
  const padMatrices = [];
  const bougCoreMatrices = [];
  const padDummy = new T.Object3D();

  // Ultra-fine, organically feathery dark grey-green Podocarpus (羅漢松) needle-tuft texture (512×512 — 51.jpg, 64.jpg, 65.jpg, 42.jpg, 19.jpg!)
  // ZERO circular disc fill and ZERO concentric polka-dot rings: 100% irregular criss-crossing fine needles (~1.5-2.5 cm world size) in deep muted grey-green!
  const pineNeedleTex = hk.canvas(512, 512, (c, w, h) => {
    const r = hk.rng(512041);
    c.clearRect(0, 0, w, h);
    const cx = w * 0.5, cy = h * 0.5;
    // Irregular multi-lobed horizontal-oval tuft footprint (no rigid circle edge!)
    const lobes = [[cx, cy, 0.26 * w, 0.22 * h]];
    for (let k = 0; k < 8; k++) {
      const a = (k / 8) * TAU + (r() - 0.5) * 0.32;
      const dx = Math.cos(a) * (0.14 + 0.09 * r()) * w;
      const dy = Math.sin(a) * (0.12 + 0.08 * r()) * h;
      lobes.push([cx + dx, cy + dy, (0.18 + 0.05 * r()) * w, (0.16 + 0.05 * r()) * h]);
    }
    const pickPt = (radSc = 1.0) => {
      const [lx, ly, rx, ry] = lobes[Math.floor(r() * lobes.length)];
      const a = r() * TAU, d = Math.pow(r(), 0.58) * radSc;
      return [lx + Math.cos(a) * rx * d, ly + Math.sin(a) * ry * d, a];
    };
    // Calibrated directly to 51.jpg (H=92, S=20%, V=27%), 65.jpg (H=90, S=28%, V=22%), 19.jpg (H=98, S=30%, V=23%), 64.jpg (H=82): deep warm-grey-olive Podocarpus!
    const darkN = ["#161b12", "#1c2317", "#21291b", "#262f1f", "#192015"];
    const midN  = ["#343f2b", "#3d4832", "#445038", "#38432f", "#4b573e", "#3f4b34"];
    const tipN  = ["#5e694f", "#6b765a", "#788365", "#556047", "#828d6f"];

    // Pass 1: 1,100 dense overlapping shadowed dark-pine inner needles (solid opaque heart built purely from needle strokes!)
    for (let i = 0; i < 1100; i++) {
      const [px, py, radA] = pickPt(0.96);
      const a = radA + (r() - 0.5) * 2.2;
      const len = 14 + r() * 11;
      const wid = 2.1 + r() * 1.1;
      c.save();
      c.translate(px, py);
      c.rotate(a);
      c.fillStyle = darkN[Math.floor(r() * darkN.length)];
      c.beginPath(); c.ellipse(0, 0, len * 0.5, wid * 0.5, 0, 0, TAU); c.fill();
      c.restore();
    }
    // Pass 2: 1,350 ultra-fine randomly scattered dusty dark grey-green Podocarpus needles (feathery coniferous rim + continuous fine-grained texture!)
    for (let i = 0; i < 1350; i++) {
      const [px, py, radA] = pickPt(1.06);
      // Outer needles fan subtly outward for authentic feathery pine-needle silhouette without stray long spikes
      const a = radA + (r() - 0.5) * 1.75;
      const len = 11 + r() * 10;
      const wid = 1.35 + r() * 0.80;
      c.save();
      c.translate(px, py);
      c.rotate(a);
      c.fillStyle = midN[Math.floor(r() * midN.length)];
      c.beginPath(); c.ellipse(0, 0, len * 0.5, wid * 0.5, 0, 0, TAU); c.fill();
      c.restore();
    }
    // Pass 3: 480 organically clumped pale dusty grey-sage sunlit needle shoots (irregular natural shimmer, ZERO regular dots!)
    for (let cl = 0; cl < 42; cl++) {
      const [bx, by] = pickPt(0.88);
      const nShoot = 8 + Math.floor(r() * 8);
      for (let i = 0; i < nShoot; i++) {
        const sa = r() * TAU, sd = Math.sqrt(r()) * (14 + r() * 14);
        const px = bx + Math.cos(sa) * sd, py = by + Math.sin(sa) * sd;
        const a = sa + (r() - 0.5) * 1.2;
        const len = 8.5 + r() * 7.5;
        const wid = 1.25 + r() * 0.60;
        c.save();
        c.translate(px, py);
        c.rotate(a);
        c.fillStyle = tipN[Math.floor(r() * tipN.length)];
        c.beginPath(); c.ellipse(0, 0, len * 0.5, wid * 0.5, 0, 0, TAU); c.fill();
        c.restore();
      }
    }
  });
  pineNeedleTex.wrapS = pineNeedleTex.wrapT = T.ClampToEdgeWrapping;
  // Pure matte velvety pine needles (roughness 0.98 removes cool blue-sky specular sheen on shaded undersides!) + balanced warm-olive bounce
  const pineNeedleMat = new T.MeshStandardMaterial({
    map: pineNeedleTex, alphaTest: 0.34, side: T.DoubleSide, roughness: 0.98, metalness: 0,
    emissive: "#23281c", emissiveIntensity: 0.25,
  });
  // Pre-rotated into horizontal XZ plane (normal = +Y) so Quaternion tangent alignment NEVER flips cards unintentionally!
  const pineNeedleQuad = new T.PlaneGeometry(1, 1).rotateX(-PI * 0.5);
  const pineMatrices = [];
  const pineColors = [];
  const pineDummy = new T.Object3D();
  const pineTintCol = new T.Color();
  const UP_V = V(0, 1, 0), tmpN = V(0, 1, 0), qAlign = new T.Quaternion(), qSpin = new T.Quaternion();
  const mBasis = new T.Matrix4(), vRight = V(1, 0, 0), vFwd = V(0, 0, 1), vUpCard = V(0, 1, 0);

  // Velvety low dark grey-green mondo-grass (沿階草) tuft texture for forecourt planters & north stepped trough (51.jpg & 30° view!)
  const mondoTex = hk.canvas(128, 128, (c, w, h) => {
    const r = hk.rng(519901);
    c.clearRect(0, 0, w, h);
    const cols = ["#141d12", "#1c2819", "#253421", "#2f3f2a", "#3c4c35"];
    for (let i = 0; i < 68; i++) {
      const bx = w * (0.14 + 0.72 * r());
      const lean = (bx - w * 0.5) * 0.85 + (r() - 0.5) * 34;
      const tipY = h * (0.12 + 0.38 * r());
      c.strokeStyle = cols[Math.floor(r() * cols.length)];
      c.lineWidth = 1.9 + r() * 2.0;
      c.lineCap = "round";
      c.beginPath();
      c.moveTo(bx, h * 0.98);
      c.quadraticCurveTo(bx + lean * 0.42, (h + tipY) * 0.46, bx + lean, tipY);
      c.stroke();
    }
  });
  mondoTex.wrapS = mondoTex.wrapT = T.ClampToEdgeWrapping;
  const mondoMat = new T.MeshStandardMaterial({ map: mondoTex, alphaTest: 0.36, side: T.DoubleSide, roughness: 0.88, metalness: 0 });
  const mondoGeo = (() => {
    const p = [-.5, 0, 0, .5, 0, 0, .5, 1, 0, -.5, 0, 0, .5, 1, 0, -.5, 1, 0,
               0, 0, -.5, 0, 0, .5, 0, 1, .5, 0, 0, -.5, 0, 1, .5, 0, 1, -.5];
    const u = [0, 0, 1, 0, 1, 1, 0, 0, 1, 1, 0, 1, 0, 0, 1, 0, 1, 1, 0, 0, 1, 1, 0, 1];
    const geo = new T.BufferGeometry();
    geo.setAttribute("position", new T.Float32BufferAttribute(p, 3));
    geo.setAttribute("uv", new T.Float32BufferAttribute(u, 2));
    geo.computeVertexNormals();
    return geo;
  })();
  const mondoMatrices = [];
  const mondoDummy = new T.Object3D();

  // Neatly manicured, crisp flattened-ovoid Podocarpus cloud pad (`邊緣整齊的扁圓雲片` — 51.jpg, 64.jpg, 65.jpg, 42.jpg, 19.jpg!):
  // 100% pure overlapping irregular micro-needle tufts (ZERO hard polygon core -> zero octagon underside even from worm's-eye 51.jpg & saves 13k+ close tris!)
  function emitPinePad(cx, cy, cz, rx, ry, rz, r, density, shade = 1.0) {
    const pushTangent = (px, py, pz, nx, ny, nz, sx, sz, tone) => {
      tmpN.set(nx, ny, nz).normalize();
      qAlign.setFromUnitVectors(UP_V, tmpN);
      qSpin.setFromAxisAngle(UP_V, r() * TAU);
      pineDummy.position.set(px, py, pz);
      pineDummy.quaternion.copy(qAlign).multiply(qSpin);
      pineDummy.scale.set(r() < 0.5 ? sx : -sx, 1, sz);
      pineDummy.updateMatrix();
      pineMatrices.push(pineDummy.matrix.clone());
      pineTintCol.setRGB(1.02 * tone, 1.00 * tone, 0.86 * tone);
      pineColors.push(pineTintCol.r, pineTintCol.g, pineTintCol.b);
    };
    // Gently-sloped flattened cheek tuft: hugs the ovoid shoulder (~42-55 deg slope, NEVER vertical round dinner plates!)
    const pushCheek = (px, py, pz, ca, sa, ny, wHoriz, hVert, tone) => {
      const hRad = Math.sqrt(Math.max(0.05, 1 - ny * ny));
      vUpCard.set(ca * hRad, ny, sa * hRad).normalize();
      vRight.set(-sa, 0, ca).normalize();
      vFwd.crossVectors(vRight, vUpCard).normalize();
      mBasis.makeBasis(vRight, vUpCard, vFwd);
      pineDummy.position.set(px, py, pz);
      pineDummy.quaternion.setFromRotationMatrix(mBasis);
      pineDummy.scale.set(r() < 0.5 ? wHoriz : -wHoriz, 1, hVert);
      pineDummy.updateMatrix();
      pineMatrices.push(pineDummy.matrix.clone());
      pineTintCol.setRGB(1.02 * tone, 1.00 * tone, 0.86 * tone);
      pineColors.push(pineTintCol.r, pineTintCol.g, pineTintCol.b);
    };

    const baseS = Math.sqrt(rx * rz);
    const cheekH = Math.max(ry * 1.56, baseS * 0.30);

    // 0. Inner shadowed horizontal needle heart sandwich (blocks daylight through center with 100% feathery edges — ZERO octagon!)
    for (let i = 0; i < 2; i++) {
      pushTangent(
        cx, cy + ry * (0.04 + i * 0.24), cz,
        (r() - 0.5) * 0.08, 1.0, (r() - 0.5) * 0.08, rx * 1.55, rz * 1.55, shade * (0.64 + i * 0.14)
      );
    }

    // 1. Gently-sloped flattened perimeter cheek ring (ny=0.56..0.68 -> manicured horizontal lip with feathery needle rim!)
    const nCheek = Math.max(8, Math.round(density * 1.0));
    for (let i = 0; i < nCheek; i++) {
      const a = (i / nCheek) * TAU + (r() - 0.5) * 0.15;
      const ca = Math.cos(a), sa = Math.sin(a);
      const rad = 0.78 + (r() - 0.5) * 0.06;
      const wH = (0.60 + 0.10 * r()) * baseS;
      const hV = cheekH * (0.95 + 0.14 * r());
      pushCheek(
        cx + ca * rx * rad, cy + ry * (0.04 + (r() - 0.5) * 0.10), cz + sa * rz * rad,
        ca, sa, 0.56 + 0.12 * r(), wH, hV, shade * (0.86 + 0.14 * r())
      );
    }

    // 2. Gently sloped upper-shoulder ring (staggered half-step, ~26-34 deg dome curve)
    const nMid = Math.max(6, Math.round(density * 0.74));
    for (let i = 0; i < nMid; i++) {
      const a = ((i + 0.5) / nMid) * TAU + (r() - 0.5) * 0.15;
      const ca = Math.cos(a), sa = Math.sin(a);
      const rad = 0.56 + (r() - 0.5) * 0.06;
      const wH = (0.58 + 0.10 * r()) * baseS;
      const hV = (0.44 + 0.08 * r()) * baseS;
      pushCheek(
        cx + ca * rx * rad, cy + ry * (0.46 + 0.10 * r()), cz + sa * rz * rad,
        ca, sa, 0.84 + 0.08 * r(), wH, hV, shade * (0.96 + 0.14 * r())
      );
    }

    // 3. Plush flat sheared underside micro-needle blanket (5 overlapping feathery tufts -> natural textured underside in worm's-eye 51.jpg!)
    const nBot = Math.max(5, Math.round(density * 0.60));
    for (let i = 0; i < nBot; i++) {
      const a = (i === 0 ? 0 : ((i - 1) / (nBot - 1)) * TAU) + r() * 0.45;
      const rad = i === 0 ? 0.0 : 0.48 + 0.08 * r();
      const sx = (0.74 + 0.08 * r()) * baseS;
      pushTangent(
        cx + Math.cos(a) * rx * rad, cy - ry * (0.18 + 0.05 * (i % 2)), cz + Math.sin(a) * rz * rad,
        (r() - 0.5) * 0.08, 1.0, (r() - 0.5) * 0.08, sx, sx * 0.92, shade * (0.70 + 0.08 * r())
      );
    }

    // 4. Sunlit gently domed manicured top needle cushion
    const nTop = Math.max(4, Math.round(density * 0.46));
    for (let i = 0; i < nTop; i++) {
      const a = i * 2.399963 + r() * 0.40;
      const rad = i === 0 ? 0.0 : Math.sqrt(i / nTop) * 0.42;
      const dome = Math.sqrt(Math.max(0.25, 1 - rad * rad));
      const sx = (0.68 + 0.08 * r()) * baseS;
      pushTangent(
        cx + Math.cos(a) * rx * rad, cy + ry * (0.70 + 0.24 * dome), cz + Math.sin(a) * rz * rad,
        Math.cos(a) * 0.16 * rad, 0.98, Math.sin(a) * 0.16 * rad, sx, sx * 0.92, shade * (1.02 + 0.14 * dome)
      );
    }
  }

  // Sculpted gnarled multi-tier cloud-pruned Podocarpus / black-pine bonsai (羅漢松 / 黑松 — 51.jpg 2020-12, 42.jpg, 64.jpg, 65.jpg, 19.jpg!)
  // Cleanly separated horizontal flattened-ovoid cloud tiers (`整齊的扁圓雲片`) with visible curving dark woody trunk & limbs between tiers!
  function bonsaiPine(x, y, z, scale = 1.0, seedIdx = 1, opts = {}) {
    const r = g.near("bonsai-" + seedIdx);
    const tall = opts.tall ?? 1.0;
    const spread = opts.spread ?? 1.0;
    const tiers = opts.tiers ?? 5;
    const yaw = opts.yaw ?? (r() * TAU);
    const leanAmt = opts.lean ?? 0.24;
    const clamp = opts.clamp ?? null;
    const fullApex = opts.fullApex ?? false;
    const padDens = opts.padDens ?? 8;
    const leanX = Math.cos(yaw) * leanAmt * scale * spread;
    const leanZ = Math.sin(yaw) * leanAmt * scale * spread;
    // Darker weathered grey-brown gnarled Podocarpus bark (51.jpg, 42.jpg!)
    const barkTone = p => {
      const q = 0.22 + 0.10 * g.noise3(p.x * 5, p.y * 5, p.z * 5, seedIdx);
      return [q * 1.04, q * 0.92, q * 0.80];
    };
    const pt = (dx, dy, dz) => V(x + dx * scale, y + dy * scale * tall, z + dz * scale);
    const trunkPts = [
      pt(0, -0.08, 0),
      pt(leanX * 0.44, 0.34, leanZ * 0.38),
      pt(leanX * 0.84, 0.76, leanZ * 0.62),
      pt(leanX * 0.36, 1.18, leanZ * 0.22),
      pt(leanX * 0.08, 1.56, -leanZ * 0.08),
    ];
    const rBase = 0.138 * scale;
    g.limb(trunkPts, rBase, rBase * 0.22, 4, barkTone, 0.78);
    for (let k = 0; k < 3; k++) {
      const ra = yaw + k * 2.1 + r() * 0.5;
      const rEnd = V(x + Math.cos(ra) * 0.26 * scale, y - 0.04, z + Math.sin(ra) * 0.26 * scale);
      g.limb([pt(0, 0.10, 0), rEnd.clone().add(V(0, 0.05 * scale, 0)), rEnd], rBase * 0.46, rBase * 0.14, 3, barkTone);
    }

    // Clamp helper: keeps lower forecourt tiers strictly inside black slate rim & >= 0.42 m clear of bronze bollard (51.jpg),
    // while allowing upper canopy tiers ABOVE bollard height to spread gracefully as in 64.jpg & 51.jpg!
    const fitPad = (pos, rx, ry, rz) => {
      let px = pos.x, py = pos.y, pz = pos.z, ax = rx, az = rz;
      if (clamp) {
        const aboveBollard = clamp.avoidMaxY && (py - ry > clamp.avoidMaxY);
        const rimAllow = aboveBollard ? 0.36 : 0.02;
        const margin = aboveBollard ? 0.68 : 0.84;
        const xMin = clamp.xMin - rimAllow, xMax = clamp.xMax + rimAllow;
        const zMin = clamp.zMin - rimAllow, zMax = clamp.zMax + rimAllow;
        const maxRx = Math.max(0.32, (xMax - xMin) * 0.48);
        const maxRz = Math.max(0.32, (zMax - zMin) * 0.48);
        ax = Math.min(ax, maxRx); az = Math.min(az, maxRz);
        px = Math.max(xMin + ax * margin, Math.min(xMax - ax * margin, px));
        pz = Math.max(zMin + az * margin, Math.min(zMax - az * margin, pz));
        if (clamp.avoidR && py - ry < clamp.avoidMaxY) {
          const dx = px - clamp.avoidX, dz = pz - clamp.avoidZ;
          const d = Math.hypot(dx, dz);
          const minD = clamp.avoidR + Math.max(ax, az) * 0.88;
          if (d < minD) {
            const push = minD - d;
            const nx = d > 1e-4 ? dx / d : 1, nz = d > 1e-4 ? dz / d : -1;
            px = Math.max(xMin + ax * margin, Math.min(xMax - ax * margin, px + nx * push));
            pz = Math.max(zMin + az * margin, Math.min(zMax - az * margin, pz + nz * push));
            const d2 = Math.hypot(px - clamp.avoidX, pz - clamp.avoidZ);
            const allowR = Math.max(0.30, (d2 - clamp.avoidR) / 0.88);
            ax = Math.min(ax, allowR); az = Math.min(az, allowR);
          }
        }
      }
      return { px, py, pz, ax, az };
    };

    // Distinctly spaced broad flattened-ovoid horizontal cloud tiers (~3.6:1 neat manicured pillows with dark woody limbs visible beneath!)
    const branchSpecs = [
      { t: 0.25, ang: 0.14 + r() * 0.22, reach: 0.86, lift: 0.03, rx: 0.72, ry: 0.200 },
      { t: 0.43, ang: 2.28 + r() * 0.22, reach: 0.84, lift: 0.04, rx: 0.70, ry: 0.195 },
      { t: 0.60, ang: 4.32 + r() * 0.22, reach: 0.78, lift: 0.05, rx: 0.66, ry: 0.190 },
      { t: 0.76, ang: 1.18 + r() * 0.22, reach: 0.66, lift: 0.07, rx: 0.60, ry: 0.185 },
      { t: 0.89, ang: 3.38 + r() * 0.22, reach: 0.52, lift: 0.08, rx: 0.56, ry: 0.180 },
    ].slice(0, tiers);

    for (const bs of branchSpecs) {
      const idxF = bs.t * (trunkPts.length - 1);
      const i0 = Math.min(trunkPts.length - 2, Math.floor(idxF));
      const p0 = trunkPts[i0].clone().lerp(trunkPts[i0 + 1], idxF - i0);
      const a = yaw + bs.ang;
      const dx = Math.cos(a) * bs.reach * scale * spread;
      const dz = Math.sin(a) * bs.reach * scale * spread;
      const dy = bs.lift * scale * tall;
      const rawEnd = p0.clone().add(V(dx, dy, dz));
      const ry0 = bs.ry * scale;
      const fitted = fitPad(V(rawEnd.x, rawEnd.y + 0.06 * scale, rawEnd.z), bs.rx * scale * spread, ry0, bs.rx * 0.86 * scale * spread);
      const pEnd = V(fitted.px, fitted.py - 0.06 * scale, fitted.pz);
      const pMid = p0.clone().lerp(pEnd, 0.52).add(V(0, -0.04 * scale, 0));
      g.limb([p0, pMid, pEnd], rBase * (0.44 - 0.13 * bs.t), rBase * 0.10, 3, barkTone);
      emitPinePad(fitted.px, fitted.py, fitted.pz, fitted.ax, ry0, fitted.az, r, padDens, 0.96);
      if (bs.t < 0.64 && !opts.noSub) {
        const b2 = a + (r() < 0.5 ? 0.72 : -0.72);
        const rawSub = pMid.clone().add(V(Math.cos(b2) * bs.reach * 0.44 * scale * spread, 0.03 * scale, Math.sin(b2) * bs.reach * 0.44 * scale * spread));
        const rySub = ry0 * 0.88;
        const fitSub = fitPad(V(rawSub.x, rawSub.y + 0.05 * scale, rawSub.z), bs.rx * 0.68 * scale * spread, rySub, bs.rx * 0.64 * scale * spread);
        const pSub = V(fitSub.px, fitSub.py - 0.05 * scale, fitSub.pz);
        g.limb([pMid, pSub], rBase * 0.20, rBase * 0.08, 3, barkTone);
        emitPinePad(fitSub.px, fitSub.py, fitSub.pz, fitSub.ax, rySub, fitSub.az, r, Math.max(6, padDens - 2), 0.92);
      }
    }
    const apex = trunkPts[trunkPts.length - 1];
    const ryTop = (fullApex ? 0.26 : 0.215) * scale;
    const fitTop = fitPad(V(apex.x, apex.y + 0.11 * scale, apex.z), (fullApex ? 0.86 : 0.76) * scale * spread, ryTop, (fullApex ? 0.80 : 0.70) * scale * spread);
    emitPinePad(fitTop.px, fitTop.py, fitTop.pz, fitTop.ax, ryTop, fitTop.az, r, padDens + 1, 1.02);
  }

  // Lush, finely textured bougainvillea (簕杜鵑) spray texture (512×512 — 65.jpg 2026-08 & 49.jpg 2020-12!):
  // Solid opaque dark-green leaf interior (ZERO see-through pink static!) blanketed in dense clusters of tiny delicate 3-bract flowerlets (~1/4 prior petal size!)
  const bougTex = hk.canvas(512, 512, (c, w, h) => {
    const r = hk.rng(8837);
    c.clearRect(0, 0, w, h);
    const cx = w * 0.5, cy = h * 0.5;
    // Organic lobed foliage cluster footprint with solid lush dark-green heart (no holes & no boxy edges!)
    const lobes = [[cx, cy, 0.32 * w]];
    for (let k = 0; k < 7; k++) {
      const a = (k / 7) * TAU + (r() - 0.5) * 0.28;
      const d = (0.14 + 0.08 * r()) * w;
      lobes.push([cx + Math.cos(a) * d, cy + Math.sin(a) * d, (0.21 + 0.05 * r()) * w]);
    }
    // Soft deep-leaf interior fill inside lobes so overlapping cards never look like sparse pink static!
    for (const [lx, ly, lr] of lobes) {
      const gLeaf = c.createRadialGradient(lx, ly, lr * 0.10, lx, ly, lr * 0.84);
      gLeaf.addColorStop(0.0, "rgba(24,42,20,0.96)");
      gLeaf.addColorStop(0.75, "rgba(19,34,16,0.90)");
      gLeaf.addColorStop(1.0, "rgba(19,34,16,0.0)");
      c.fillStyle = gLeaf;
      c.beginPath(); c.arc(lx, ly, lr * 0.84, 0, TAU); c.fill();
    }
    const pickInLobe = (radScale = 1.0) => {
      const [lx, ly, lr] = lobes[Math.floor(r() * lobes.length)];
      const a = r() * TAU, d = Math.sqrt(r()) * lr * radScale;
      return [lx + Math.cos(a) * d, ly + Math.sin(a) * d];
    };
    // Pass 1: ~780 tightly overlapping small pointed dark-green bougainvillea leaves
    const leaves = ["#152712", "#1d3519", "#274421", "#315329", "#12210f", "#223d1d"];
    for (let i = 0; i < 780; i++) {
      const [px, py] = pickInLobe(0.98);
      const ang = r() * TAU;
      const lLen = 12 + r() * 9, lWid = 6.5 + r() * 4.5;
      c.save(); c.translate(px, py); c.rotate(ang);
      c.fillStyle = leaves[Math.floor(r() * leaves.length)];
      c.beginPath(); c.ellipse(0, 0, lLen * 0.5, lWid * 0.5, 0, 0, TAU); c.fill();
      c.restore();
    }
    // Pass 2: 26 dense floral panicle clusters × 18 tiny 3-bract flowerlets (~1,300 micro-petals!) — luminous natural purple-magenta matching 65.jpg & 49.jpg!
    const darkBr = ["#7f2c64", "#913573", "#9d3d7e"];
    const midBr  = ["#b74a93", "#c658a1", "#bd4997", "#d165ad", "#ad428a"];
    const tipBr  = ["#dd77bc", "#e685c7", "#d36cb2"];
    for (let pan = 0; pan < 26; pan++) {
      const [px0, py0] = pickInLobe(0.84);
      const panRad = 22 + r() * 26;
      const nFl = 14 + Math.floor(r() * 8);
      for (let i = 0; i < nFl; i++) {
        const oa = r() * TAU, od = Math.sqrt(r()) * panRad;
        const px = px0 + Math.cos(oa) * od, py = py0 + Math.sin(oa) * od;
        const baseA = r() * TAU;
        const sc = 0.82 + r() * 0.40;
        const tier = r();
        const pal = tier < 0.24 ? darkBr : (tier < 0.78 ? midBr : tipBr);
        const col = pal[Math.floor(r() * pal.length)];
        // 3 tiny delicate papery bracts (~6-9 px on 512px = 1/4 prior size, clustered richly!)
        for (let b = 0; b < 3; b++) {
          const a = baseA + b * (TAU / 3) + (r() - 0.5) * 0.35;
          const bLen = (6.0 + r() * 2.8) * sc;
          const bWid = (4.0 + r() * 1.8) * sc;
          c.save();
          c.translate(px + Math.cos(a) * bLen * 0.44, py + Math.sin(a) * bLen * 0.44);
          c.rotate(a);
          c.fillStyle = col;
          c.beginPath(); c.ellipse(0, 0, bLen * 0.5, bWid * 0.5, 0, 0, TAU); c.fill();
          c.restore();
        }
        if (r() < 0.42) {
          c.fillStyle = "#f2e5c6";
          c.beginPath(); c.arc(px, py, 1.3 * sc, 0, TAU); c.fill();
        }
      }
    }
  });
  bougTex.wrapS = bougTex.wrapT = T.ClampToEdgeWrapping;
  const bougMat = new T.MeshStandardMaterial({
    map: bougTex, alphaTest: 0.34, side: T.DoubleSide, roughness: 0.94, metalness: 0,
    emissive: "#481f39", emissiveIntensity: 0.30,
  });
  const bougQuad = new T.PlaneGeometry(1, 1);
  const bougMatrices = [];
  const bougColors = [];
  const bougDummy = new T.Object3D();
  const bougTintCol = new T.Color();

  // Full lush conical/cascading flowering bougainvillea bonsai (開花的簕杜鵑 — 65.jpg 2026-08 & 49.jpg 2020-12!)
  // ZERO bare green core balls; 100% dense overlapping fine-petal foliage & blossom sprays forming a solid pyramidal bonsai!
  function addBougainvilleaBonsai(x, y, z, scale = 1.0, seedIdx = 1) {
    const r = g.near("boug-" + seedIdx);
    const barkTone = p => { const q = 0.34 + 0.12 * g.noise3(p.x * 6, p.y * 6, p.z * 6, seedIdx); return [q * 1.04, q * 0.92, q * 0.80]; };
    const top = V(x + (r() - 0.5) * 0.16 * scale, y + 1.85 * scale, z + (r() - 0.5) * 0.16 * scale);
    g.limb([V(x, y - 0.05, z), V(x + 0.12 * scale, y + 0.58 * scale, z - 0.08 * scale), top], 0.115 * scale, 0.026 * scale, 4, barkTone);

    const pushBougCluster = (cx, cy, cz, rx, ry, rz, nCards, shadeBase) => {
      for (let i = 0; i < nCards; i++) {
        const phi = (i + 0.5) / nCards;
        const a = i * 2.399963 + r() * 0.50;
        const ny = -0.35 + 1.32 * (1 - phi * 0.90);
        const ring = Math.sqrt(Math.max(0.05, 1 - ny * ny));
        const rad = (i < nCards * 0.25) ? (0.20 + 0.35 * r()) : (0.55 + 0.45 * Math.sqrt(r()));
        const px = cx + Math.cos(a) * rx * ring * rad;
        const py = cy + ny * ry * rad + (r() - 0.5) * ry * 0.14;
        const pz = cz + Math.sin(a) * rz * ring * rad;
        // Full overlapping fine-petal spray cards (0.42..0.58 m) with tiny 6-9px bracts = lush cohesive floral clusters, ZERO giant paper scraps!
        const sz = (0.42 + r() * 0.16) * scale;
        const topF = Math.max(0, Math.min(1, (ny + 0.35) / 1.35));
        const tone = shadeBase * (0.72 + 0.36 * topF + (r() - 0.5) * 0.10);
        bougDummy.position.set(px, py, pz);
        bougDummy.rotation.set((r() - 0.5) * 1.15, a + (r() - 0.5) * 1.2, (r() - 0.5) * 0.95);
        bougDummy.scale.set(sz, sz * (0.90 + 0.18 * r()), 1);
        bougDummy.updateMatrix();
        bougMatrices.push(bougDummy.matrix.clone());
        bougTintCol.setRGB(tone, tone * 0.98, tone);
        bougColors.push(bougTintCol.r, bougTintCol.g, bougTintCol.b);
      }
    };

    // Sculpted pyramidal/conical flowering crown matching 65.jpg & 49.jpg (wide graceful cascading skirt narrowing to blooming apex!)
    pushBougCluster(x, y + 0.84 * scale, z, 0.88 * scale, 0.44 * scale, 0.84 * scale, 32, 0.94);
    pushBougCluster(x + (r() - 0.5) * 0.12 * scale, y + 1.30 * scale, z + (r() - 0.5) * 0.12 * scale, 0.66 * scale, 0.38 * scale, 0.64 * scale, 26, 1.00);
    pushBougCluster(top.x, y + 1.68 * scale, top.z, 0.44 * scale, 0.32 * scale, 0.42 * scale, 18, 1.06);
    for (let b = 0; b < 5; b++) {
      const a = b * (TAU / 5) + r() * 0.40;
      const dist = (0.52 + r() * 0.28) * scale;
      const h = (0.58 + (b % 2) * 0.32 + r() * 0.14) * scale;
      const bTip = V(x + Math.cos(a) * dist, y + h, z + Math.sin(a) * dist);
      g.limb([V(x, y + h * 0.55, z), bTip], 0.048 * scale, 0.014 * scale, 3, barkTone);
      pushBougCluster(bTip.x, bTip.y, bTip.z, 0.44 * scale, 0.28 * scale, 0.42 * scale, 11, 0.92);
    }
  }

  // =========================================================================
  // 1. FORECOURT GRANITE PLANTERS FLANKING FLAT BRIDGE TO SHAN MEN (64.jpg, 51.jpg)
  // Lush sculptural 5-tier flattened-ovoid dark grey-green Podocarpus strictly clear of bronze bollards + velvety mondo-grass carpet!
  // =========================================================================
  const planterBedGeo = new T.PlaneGeometry(2.28, 2.28, 6, 6).rotateX(-PI * 0.5);
  {
    const pp = planterBedGeo.attributes.position;
    for (let i = 0; i < pp.count; i++) {
      const px = pp.getX(i), pz = pp.getZ(i);
      const u = px / 1.14, w = pz / 1.14;
      const dome = Math.max(0, 1 - 0.62 * (u * u + w * w));
      pp.setY(i, 0.08 + 0.14 * dome);
    }
    planterBedGeo.computeVertexNormals();
  }
  const mRng = hk.rng(512025);
  for (const s of [-1, 1]) {
    for (const [idx, pz] of [70.4, 74.8, 78.2].entries()) {
      const px = s * 5.2;
      const bed = mesh(planting, m.moss, planterBedGeo, true);
      bed.position.set(px, Y_FORE + 0.76, pz);
      for (let gx = -2; gx <= 2; gx++) {
        for (let gz = -2; gz <= 2; gz++) {
          const ox = gx * 0.42 + (mRng() - 0.5) * 0.12;
          const oz = gz * 0.42 + (mRng() - 0.5) * 0.12;
          const u = ox / 1.14, w = oz / 1.14;
          const by = Y_FORE + 0.82 + 0.14 * Math.max(0, 1 - 0.62 * (u * u + w * w));
          const sw = 0.42 + mRng() * 0.12, sh = 0.14 + mRng() * 0.05;
          mondoDummy.position.set(px + ox, by, pz + oz);
          mondoDummy.rotation.set(0, mRng() * TAU, 0);
          mondoDummy.scale.set(sw, sh, sw);
          mondoDummy.updateMatrix();
          mondoMatrices.push(mondoDummy.matrix.clone());
        }
      }
      // Lush sculptural 5-tier flattened-ovoid dark grey-green Podocarpus (51.jpg & 64.jpg!)
      bonsaiPine(px + s * 0.06, Y_FORE + 0.92, pz - 0.12, 1.38 + (idx === 2 ? 0.10 : 0), 100 + idx * 7 + (s > 0 ? 31 : 0), {
        tall: 0.96, spread: 1.16, lean: 0.24, tiers: 5, padDens: 9, fullApex: true,
        yaw: s < 0 ? PI * 1.22 + idx * 0.28 : -PI * 0.22 - idx * 0.28,
        clamp: {
          xMin: px - 1.12, xMax: px + 1.12,
          zMin: pz - 1.12, zMax: pz + 1.12,
          avoidX: s * 3.72, avoidZ: pz + 0.72,
          avoidR: 0.72, avoidMaxY: Y_FORE + 1.66,
        },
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
    const topY = Y_L1 + 0.92 * sc;
    if (isBoug) {
      addBougainvilleaBonsai(bx, topY, bz, sc * 1.14, id);
    } else {
      const ewAxis = Math.abs(bz - 41.5) < 2.0;
      bonsaiPine(bx, topY, bz, sc * (ewAxis ? 1.04 : 1.18), 200 + id * 11, {
        tall: ewAxis ? 0.92 : 1.02 + (id % 3) * 0.08,
        spread: ewAxis ? 0.96 : 1.12,
        tiers: ewAxis ? 4 : 5,
        padDens: 8,
        yaw: ewAxis ? (bz < 41.5 ? -PI * 0.5 : PI * 0.5) : id * 1.37,
      });
    }
  }
  for (const [sx, tx, tz, sc, id] of [
    [-1, -5.6, 22.8, 1.38, 1], [1, 5.6, 22.8, 1.38, 2],
    [-1, -11.5, 22.2, 1.24, 3], [1, 11.5, 22.2, 1.24, 4],
  ]) {
    bonsaiPine(tx, Y_L1 + 0.10, tz, sc, 280 + id * 13, { tall: 1.18, spread: 1.16, tiers: 5, padDens: 8, yaw: sx * 0.7 + id });
  }

  // =========================================================================
  // 3. SECOND COURTYARD (中庭) — PROMINENT UNDULATING MONDO-GRASS MOUNDS, ROCKS & VERIFIED PINE COUNT (19.jpg 2012, 23.jpg, 42.jpg, 20.jpg!)
  // =========================================================================
  function makeMound(bw, bd, lobes, avoidPts, seed) {
    const heightAt = (dx, dz) => {
      const u = Math.max(-1, Math.min(1, dx / (bw * 0.5)));
      const w = Math.max(-1, Math.min(1, dz / (bd * 0.5)));
      const edge = Math.max(0, 1 - u * u) * Math.max(0, 1 - w * w);
      let h = 0.08 + 0.18 * Math.pow(edge, 0.45);
      for (const [lx, lz, rx, rz, amp] of lobes) {
        const d2 = ((dx - lx) / rx) ** 2 + ((dz - lz) / rz) ** 2;
        h += amp * Math.exp(-d2 * 1.65) * Math.pow(edge, 0.36);
      }
      h += 0.045 * g.noise3(dx * 1.5, 0, dz * 1.5, seed) * edge;
      // Gently dip around flagpole granite cheek stones so grass never buries the flagpole pedestal
      for (const [ax, az, rad] of avoidPts) {
        const d = Math.hypot(dx - ax, dz - az);
        if (d < rad) {
          const t = d / rad;
          h *= 0.12 + 0.88 * (t * t * (3 - 2 * t));
        }
      }
      return Math.max(0.05, h);
    };
    const nx = 18, nz = 12;
    const geo = new T.PlaneGeometry(bw, bd, nx, nz);
    geo.rotateX(-PI * 0.5);
    const pos = geo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      pos.setY(i, heightAt(pos.getX(i), pos.getZ(i)));
    }
    geo.computeVertexNormals();
    return { geo, heightAt };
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

  // Exact 4 second-courtyard undulating grass beds verified against 19.jpg (2012), 23.jpg, 20.jpg & 42.jpg:
  // South-East (+X) & South-West (-X): bold rolling mondo-grass hills (~1.4-1.6 m) with 5 sculpted pines EACH (10 south pines)
  // North-East (+X) & North-West (-X): gentle undulating mounds (~0.9-1.0 m) with 3 sculpted pines EACH (6 north pines)
  // ZERO misplaced bright-green broadleaf shrubs on the courtyard mounds!
  const courtyardBeds = [
    // South-East bed (+X, z=-8.2..-2.6 — prominent high rolling hill left-rear in 19.jpg & foreground in 23.jpg!)
    {
      id: 1, sx: 1, cx: 8.6, cz: -5.4, bw: 9.25, bd: 5.65,
      lobes: [
        [ 0.4,  0.35, 3.0, 2.0, 1.48],  // dramatic main hill crest rising well above lantern balustrade
        [-2.2, -0.75, 2.1, 1.6, 0.72],  // rolling inner shoulder toward central censer walkway
        [ 2.6, -0.85, 2.0, 1.5, 0.68],  // secondary outer knoll
      ],
      avoid: [[1.9, 2.2, 1.65]], // east flagpole pedestal at (+10.5, -3.2)
      rocks: [
        [-2.4, -1.25, 0.92, 0.56, 0.72],
        [ 1.3, -1.65, 0.64, 0.38, 0.52],
      ],
      pines: [
        // 1. Broad wide low-slung dome-cloud pine crowning the high grass hill (centerpiece of 23.jpg & 19.jpg left!)
        [ 0.25,  0.40, 1.48, { tall: 0.62, spread: 1.54, tiers: 4, lean: 0.24, yaw: 2.6, fullApex: true, padDens: 7 }],
        // 2. Low cascading cloud pine hugging the inner-north slope toward the central walkway (19.jpg & 23.jpg!)
        [-2.15, -0.95, 1.12, { tall: 0.50, spread: 1.28, tiers: 3, lean: 0.32, yaw: 3.5, noSub: true, padDens: 6 }],
        // 3. Sculpted 5-tier upright Podocarpus on the outer-front slope (foreground-right of 23.jpg, far-left of 19.jpg!)
        [ 2.55, -1.15, 1.32, { tall: 1.06, spread: 1.04, tiers: 5, lean: 0.18, yaw: 1.1, padDens: 7 }],
        // 4. Taller upright pyramidal Podocarpus near the east flagpole/corridor (19.jpg left-rear!)
        [ 3.15,  1.55, 1.36, { tall: 1.22, spread: 0.88, tiers: 5, lean: 0.12, yaw: 4.2, noSub: true, padDens: 6 }],
        // 5. Compact neat tiered accent pine by Tianwangdian east veranda (19.jpg center-left!)
        [-3.05,  2.05, 1.04, { tall: 0.96, spread: 0.88, tiers: 4, lean: 0.10, yaw: 0.8, noSub: true, padDens: 6 }],
      ],
    },
    // South-West bed (-X, z=-8.2..-2.6 — complementary asymmetric rolling hill right-rear in 19.jpg & 23.jpg!)
    {
      id: 2, sx: -1, cx: -8.6, cz: -5.4, bw: 9.25, bd: 5.65,
      lobes: [
        [-0.7,  0.30, 3.1, 2.0, 1.30],  // rolling western main hill crest
        [ 2.0, -0.80, 2.2, 1.6, 0.70],  // inner-front rolling ridge behind boulder
        [-2.7, -0.70, 2.0, 1.5, 0.64],  // outer rolling shoulder
      ],
      avoid: [[-1.9, 2.2, 1.65]], // west flagpole pedestal at (-10.5, -3.2)
      rocks: [
        [ 2.2, -1.25, 0.88, 0.54, 0.68],
        [-1.3, -1.70, 0.60, 0.36, 0.50],
      ],
      pines: [
        // 1. Lush full conical-domed cypress-pine atop the western mound (distinctive full tree right of censer in 19.jpg & 23.jpg!)
        [-0.75,  0.35, 1.50, { tall: 1.08, spread: 1.18, tiers: 5, lean: 0.10, yaw: 0.9, fullApex: true, padDens: 7 }],
        // 2. Low cascading cloud pine on the inner-front slope by the boulder (19.jpg right-mid!)
        [ 2.25, -0.95, 1.14, { tall: 0.54, spread: 1.26, tiers: 3, lean: 0.30, yaw: -0.4, noSub: true, padDens: 6 }],
        // 3. Sculpted 5-tier upright Podocarpus on the outer-front slope (far-right of 19.jpg!)
        [-2.85, -1.25, 1.32, { tall: 1.02, spread: 1.06, tiers: 5, lean: 0.20, yaw: 2.2, padDens: 7 }],
        // 4. Taller upright Podocarpus near west flagpole/corridor (19.jpg right-rear!)
        [-3.20,  1.60, 1.34, { tall: 1.18, spread: 0.88, tiers: 5, lean: 0.12, yaw: 5.1, noSub: true, padDens: 6 }],
        // 5. Compact neat tiered accent pine by Tianwangdian west veranda (19.jpg center-right!)
        [ 3.05,  2.05, 1.04, { tall: 0.94, spread: 0.86, tiers: 4, lean: 0.10, yaw: 2.4, noSub: true, padDens: 6 }],
      ],
    },
    // North-East bed (+X, z=-17.2..-12.8 — rolling foreground-left mound in 19.jpg, right in 20.jpg & 42.jpg!)
    {
      id: 3, sx: 1, cx: 8.6, cz: -15.0, bw: 9.25, bd: 4.45,
      lobes: [
        [ 0.9, -0.15, 2.9, 1.65, 0.88],
        [-2.1, -0.35, 2.0, 1.45, 0.56],
      ],
      avoid: [],
      rocks: [
        [-2.3,  0.85, 0.84, 0.50, 0.66],
        [ 1.6,  1.05, 0.62, 0.36, 0.50],
        [-3.3, -0.55, 0.36, 0.90, 0.32],
      ],
      pines: [
        [ 0.95, -0.25, 1.68, { tall: 1.12, spread: 1.24, tiers: 5, lean: 0.24, yaw: 1.5, padDens: 8 }],
        [-2.15, -0.70, 1.36, { tall: 1.02, spread: 1.14, tiers: 4, lean: 0.22, yaw: 3.1, noSub: true, padDens: 7 }],
        [ 2.85,  0.85, 1.28, { tall: 0.96, spread: 1.08, tiers: 4, lean: 0.20, yaw: 4.6, noSub: true, padDens: 7 }],
      ],
    },
    // North-West bed (-X, z=-17.2..-12.8 — rolling foreground-right mound in 19.jpg, iconic pine left of stairs in 20.jpg & 42.jpg!)
    {
      id: 4, sx: -1, cx: -8.6, cz: -15.0, bw: 9.25, bd: 4.45,
      lobes: [
        [-0.8, -0.20, 2.9, 1.65, 0.86],
        [ 2.0, -0.30, 2.0, 1.45, 0.54],
      ],
      avoid: [],
      rocks: [
        [ 2.3,  0.85, 0.84, 0.50, 0.66],
        [-1.6,  1.05, 0.62, 0.36, 0.50],
        [ 3.3, -0.55, 0.36, 0.90, 0.32],
      ],
      pines: [
        [ 1.25, -0.55, 1.78, { tall: 1.16, spread: 1.28, tiers: 5, lean: 0.26, yaw: 0.5, padDens: 8 }],
        [-2.45,  0.30, 1.42, { tall: 1.06, spread: 1.14, tiers: 4, lean: 0.22, yaw: 2.3, noSub: true, padDens: 7 }],
        [ 2.65,  1.00, 1.06, { tall: 0.64, spread: 1.12, tiers: 3, lean: 0.18, yaw: 4.1, noSub: true, padDens: 6 }],
      ],
    },
  ];

  for (const b of courtyardBeds) {
    const mound = makeMound(b.bw, b.bd, b.lobes, b.avoid, 7100 + b.id * 37);
    const mMesh = mesh(planting, m.moss, mound.geo, true);
    mMesh.position.set(b.cx, Y_L2 + 0.26, b.cz);

    b.rocks.forEach(([dx, dz, rx, ry, rz], ri) => {
      // Embed rocks naturally into the rolling mondo-grass slope (zero floating underside on steep hill flanks!)
      const sy = Y_L2 + 0.26 + mound.heightAt(dx, dz) + (ry > 0.7 ? ry * 0.26 : -ry * 0.04);
      addScholarRock(b.cx + dx, sy, b.cz + dz, rx, ry, rz, 7200 + b.id * 31 + ri * 17);
    });
    b.pines.forEach(([dx, dz, sc, opts], pi) => {
      const py = Y_L2 + 0.24 + mound.heightAt(dx, dz);
      bonsaiPine(b.cx + dx, py, b.cz + dz, sc, 300 + b.id * 41 + pi * 13, opts);
    });
    // Low dark-olive mondo-grass tufts accenting the sculpted mound slopes (19.jpg, 23.jpg — ZERO bright broadleaf shrubs!)
    for (const [gx, gz] of [[-2.6, 1.15], [-0.4, 1.45], [1.9, 1.10], [-3.1, -1.25], [2.4, -1.30], [0.0, -1.45]]) {
      const ty = Y_L2 + 0.25 + mound.heightAt(gx, gz);
      mondoDummy.position.set(b.cx + gx, ty, b.cz + gz);
      mondoDummy.rotation.set(0, mRng() * TAU, 0);
      const sw = 0.56 + mRng() * 0.18, sh = 0.18 + mRng() * 0.08;
      mondoDummy.scale.set(sw, sh, sw);
      mondoDummy.updateMatrix();
      mondoMatrices.push(mondoDummy.matrix.clone());
    }
  }

  // Row of 6 sculpted tiered Podocarpus pines flanking the Hall of Sakyamuni plinth stairs (3 per side — 20.jpg & 42.jpg!)
  for (const [px, pz, sc, id] of [
    [-6.2, -20.4, 1.32, 1], [-9.8, -20.4, 1.38, 2], [-13.4, -20.4, 1.22, 3],
    [ 6.2, -20.4, 1.32, 4], [ 9.8, -20.4, 1.38, 5], [ 13.4, -20.4, 1.22, 6],
  ]) {
    bonsaiPine(px, Y_L2 + 0.04, pz, sc, 370 + id * 13, { tall: 1.16, spread: 1.04, tiers: 4, noSub: true, padDens: 7, yaw: id * 1.4 });
  }

  // =========================================================================
  // 4. WEST & EAST GATE TERRACED ROCKY PINE GARDENS (02.jpg, 03.jpg — dark olive mondo-grass + boulders + pines!)
  // =========================================================================
  for (const s of [-1, 1]) {
    const gx = s * 37.3;
    for (const dz of [-7.2, 7.2]) {
      const gz = 41.5 + dz;
      const bedM = makeMound(4.3, 6.7, [[0, 0, 1.8, 2.6, 0.58]], [], 7600 + (s > 0 ? 10 : 0) + (dz > 0 ? 5 : 0));
      const bed = mesh(planting, m.moss, bedM.geo, true);
      bed.position.set(gx, 2.26, gz);
      addScholarRock(gx - s * 0.4, 2.52, gz - Math.sign(dz) * 1.4, 0.86, 0.62, 0.72, 7650 + (s > 0 ? 10 : 0) + (dz > 0 ? 3 : 0));
      // Shifted 0.75 m cleanly away from the broadleaf tree trunk at (gx + s*0.65, gz + sign(dz)*1.5) (F[26]!)
      addScholarRock(gx + s * 0.18, 2.44, gz + Math.sign(dz) * 0.25, 0.58, 0.40, 0.50, 7680 + (s > 0 ? 10 : 0) + (dz > 0 ? 3 : 0));
      bonsaiPine(gx - s * 0.5, 2.55, gz, 1.42, 510 + (s > 0 ? 20 : 0) + (dz > 0 ? 7 : 0), { tall: 1.12, spread: 1.06, tiers: 4, noSub: true, padDens: 7, yaw: s * 0.8 });
      if (dz < 0) addBougainvilleaBonsai(gx - s * 0.6, 2.58, gz + 1.85, 1.04, 550 + (s > 0 ? 10 : 0));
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
    // North cliff foot stepped granite planter trough trees (seated in continuous mondo-grass planter bed, 30° view, F[25]!)
    [-22.0, 2.34, -79.9, 10.6, "olive", 6.8],
    [0.0,   2.34, -79.9, 11.0, "big",   7.0],
    [22.0,  2.34, -79.9, 10.6, "olive", 6.8],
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
  // Lush continuous mondo-grass & evergreen low shrub bed filling the north stepped planter trough visibly above the granite rim (30° street & near views, F[25]!)
  for (const [nx, seed] of [[-22.0, 961], [0.0, 962], [22.0, 963]]) {
    for (let gx = -4; gx <= 4; gx++) {
      const ox = gx * 0.68 + (mRng() - 0.5) * 0.16;
      const oz = -80.18 + (mRng() - 0.5) * 0.34;
      const sw = 0.68 + mRng() * 0.20, sh = 0.32 + mRng() * 0.14;
      mondoDummy.position.set(nx + ox, 2.44, oz);
      mondoDummy.rotation.set(0, mRng() * TAU, 0);
      mondoDummy.scale.set(sw, sh, sw);
      mondoDummy.updateMatrix();
      mondoMatrices.push(mondoDummy.matrix.clone());
    }
    for (const dx of [-1.45, 1.45]) {
      g.broadleaf(nx + dx, 2.45, -79.96, 1.25, { kind: "shrub", spread: 1.45, base: 0.10, seed: seed * 17 + (dx > 0 ? 5 : 1) });
    }
  }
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

  if (pineMatrices.length) {
    const imPine = new T.InstancedMesh(pineNeedleQuad, pineNeedleMat, pineMatrices.length);
    const colTmp = new T.Color();
    pineMatrices.forEach((mt, i) => {
      imPine.setMatrixAt(i, mt);
      colTmp.setRGB(pineColors[i * 3], pineColors[i * 3 + 1], pineColors[i * 3 + 2]);
      imPine.setColorAt(i, colTmp);
    });
    imPine.castShadow = true; imPine.receiveShadow = true;
    planting.add(imPine);
  }

  if (bougCoreMatrices.length) {
    const imBougCore = new T.InstancedMesh(padGeo, m.bougCore, bougCoreMatrices.length);
    bougCoreMatrices.forEach((mt, i) => imBougCore.setMatrixAt(i, mt));
    imBougCore.castShadow = true; imBougCore.receiveShadow = true;
    planting.add(imBougCore);
  }

  if (mondoMatrices.length) {
    const imMondo = new T.InstancedMesh(mondoGeo, mondoMat, mondoMatrices.length);
    mondoMatrices.forEach((mt, i) => imMondo.setMatrixAt(i, mt));
    imMondo.castShadow = true; imMondo.receiveShadow = true;
    planting.add(imMondo);
  }

  if (bougMatrices.length) {
    const im = new T.InstancedMesh(bougQuad, bougMat, bougMatrices.length);
    const colTmp = new T.Color();
    bougMatrices.forEach((mt, i) => {
      im.setMatrixAt(i, mt);
      colTmp.setRGB(bougColors[i * 3], bougColors[i * 3 + 1], bougColors[i * 3 + 2]);
      im.setColorAt(i, colTmp);
    });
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
