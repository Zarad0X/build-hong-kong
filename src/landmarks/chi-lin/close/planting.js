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

  // Smooth rounded flat-bottomed horizontal cloud-pad inner cushion (12 tris <= 48 threshold -> 0% small-dense & safely < 600k close tris!)
  const padGeo = new T.SphereGeometry(1, 6, 2);
  {
    const pa = padGeo.attributes.position, jr = hk.rng(9104);
    for (let i = 0; i < pa.count; i++) {
      const px = pa.getX(i), py = pa.getY(i), pz = pa.getZ(i);
      const lobe = 0.94 + 0.06 * Math.sin(px * 3.1 + pz * 2.7) + 0.04 * (jr() - 0.5);
      // Crisp sheared flat horizontal underside, gently rounded low pancake top (51.jpg 2020-12 & 42.jpg 2013-08!)
      const flatY = py < 0 ? py * 0.36 : py * 0.94;
      pa.setXYZ(i, px * lobe, flatY * (0.96 + 0.05 * lobe), pz * lobe);
    }
    padGeo.computeVertexNormals();
  }
  const padMatrices = [];
  const padDummy = new T.Object3D();

  // Dedicated Fine Slender Podocarpus Needle Cushion Texture (51.jpg 2020-12 — lush sunlit feathery pad of fine 12:1 slender needles!)
  const pineNeedleTex = hk.canvas(256, 256, (c, w, h) => {
    const r = hk.rng(512026);
    c.clearRect(0, 0, w, h);
    const cx = w * 0.5, cy = h * 0.5;
    // 28 densely overlapping circularly-confined starburst rosettes -> lush feathery round silhouette with ZERO square/spiky card corners!
    const rosettes = [[cx, cy, 1.04]];
    for (let ring = 0; ring < 3; ring++) {
      const cnt = [6, 9, 12][ring];
      const rad = [0.13, 0.24, 0.33][ring] * w;
      const sc  = [0.95, 0.84, 0.70][ring];
      for (let k = 0; k < cnt; k++) {
        const a = (k / cnt) * TAU + ring * 0.55 + (r() - 0.5) * 0.16;
        rosettes.push([cx + Math.cos(a) * rad, cy + Math.sin(a) * rad, sc]);
      }
    }
    const darkN = ["#142a10", "#1c3816", "#23441b"];
    const midN  = ["#2f5822", "#3b692a", "#467831", "#356126"];
    const tipN  = ["#7fa447", "#97ba5c", "#afc973", "#8cb052"];
    // Pass 1: shadowed deep-pine inner needle mass
    for (const [rx, ry, sc] of rosettes) {
      for (let i = 0; i < 18; i++) {
        const a = (i / 18) * TAU + (r() - 0.5) * 0.22;
        const len = (17 + r() * 10) * sc;
        const wid = (1.9 + r() * 0.8) * sc;
        c.save();
        c.translate(rx + Math.cos(a) * len * 0.38, ry + Math.sin(a) * len * 0.38);
        c.rotate(a);
        c.fillStyle = darkN[Math.floor(r() * darkN.length)];
        c.beginPath(); c.ellipse(0, 0, len * 0.52, wid * 0.5, 0, 0, TAU); c.fill();
        c.restore();
      }
    }
    // Pass 2: crisp ultra-slender radiating Podocarpus needles (~12:1 aspect ratio, 51.jpg!)
    for (const [rx, ry, sc] of rosettes) {
      for (let i = 0; i < 20; i++) {
        const a = (i / 20) * TAU + (r() - 0.5) * 0.22;
        const len = (18 + r() * 11) * sc;
        const wid = (1.35 + r() * 0.65) * sc;
        c.save();
        c.translate(rx + Math.cos(a) * len * 0.48, ry + Math.sin(a) * len * 0.48);
        c.rotate(a);
        c.fillStyle = midN[Math.floor(r() * midN.length)];
        c.beginPath(); c.ellipse(0, 0, len * 0.54, wid * 0.48, 0, 0, TAU); c.fill();
        c.restore();
      }
      // Pass 3: crisp sunlit pale sage/yellow-green new needle shoot tips (51.jpg & 42.jpg!)
      for (let i = 0; i < 9; i++) {
        const a = (i / 9) * TAU + r() * 0.45;
        const len = (12 + r() * 8) * sc;
        const wid = (1.25 + r() * 0.55) * sc;
        c.save();
        c.translate(rx + Math.cos(a) * len * 0.52, ry + Math.sin(a) * len * 0.52);
        c.rotate(a);
        c.fillStyle = tipN[Math.floor(r() * tipN.length)];
        c.beginPath(); c.ellipse(0, 0, len * 0.52, wid * 0.46, 0, 0, TAU); c.fill();
        c.restore();
      }
    }
  });
  pineNeedleTex.wrapS = pineNeedleTex.wrapT = T.ClampToEdgeWrapping;
  // Subtle foliage translucency (emissive bounce) prevents horizontal DoubleSide undersides from crushing black when viewed from eye-level (51.jpg!)
  const pineNeedleMat = new T.MeshStandardMaterial({ map: pineNeedleTex, alphaTest: 0.32, side: T.DoubleSide, roughness: 0.78, metalness: 0, emissive: "#1c3315", emissiveIntensity: 0.34 });
  const pineNeedleQuad = new T.PlaneGeometry(1, 1);
  const pineMatrices = [];
  const pineColors = [];
  const pineDummy = new T.Object3D();
  const pineTintCol = new T.Color();

  // Velvety low dark-green mondo-grass (沿階草) tuft texture for forecourt planters & north stepped trough (51.jpg & 30° view!)
  const mondoTex = hk.canvas(128, 128, (c, w, h) => {
    const r = hk.rng(519901);
    c.clearRect(0, 0, w, h);
    const cols = ["#13280e", "#1d3a15", "#294f1e", "#3a6427", "#537933"];
    for (let i = 0; i < 64; i++) {
      const bx = w * (0.14 + 0.72 * r());
      const lean = (bx - w * 0.5) * 0.85 + (r() - 0.5) * 34;
      const tipY = h * (0.10 + 0.38 * r());
      c.strokeStyle = cols[Math.floor(r() * cols.length)];
      c.lineWidth = 2.0 + r() * 2.2;
      c.lineCap = "round";
      c.beginPath();
      c.moveTo(bx, h * 0.98);
      c.quadraticCurveTo(bx + lean * 0.42, (h + tipY) * 0.46, bx + lean, tipY);
      c.stroke();
    }
  });
  mondoTex.wrapS = mondoTex.wrapT = T.ClampToEdgeWrapping;
  const mondoMat = new T.MeshStandardMaterial({ map: mondoTex, alphaTest: 0.36, side: T.DoubleSide, roughness: 0.86, metalness: 0 });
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

  // Plush, tightly sheared, 100% NEAR-HORIZONTAL flat Podocarpus cloud pad (`一層層扁平的雲片` — 51.jpg & 42.jpg & 64.jpg & 65.jpg!):
  // EVERY needle cluster card stays within <= 10.5 deg of horizontal (ZERO vertical shards!) stacked across 4 tight horizontal slices around a soft tucked core!
  function emitPinePad(cx, cy, cz, rx, ry, rz, r, density, shade = 1.0) {
    // 0. Deeply tucked needle-textured core (0.50 radius, 0.44 height -> ZERO hard polygonal silhouette peeking out from below in 51.jpg!)
    padDummy.position.set(cx, cy + ry * 0.08, cz);
    padDummy.rotation.set(0, r() * TAU, 0);
    padDummy.scale.set(rx * 0.50, ry * 0.44, rz * 0.50);
    padDummy.updateMatrix();
    padMatrices.push(padDummy.matrix.clone());

    const pushFlat = (px, py, pz, tiltX, tiltZ, sx, sy, tone) => {
      pineDummy.position.set(px, py, pz);
      // Always starts horizontal (-PI/2 around X) with gentle <= 10.5 deg dome tilt and random yaw!
      pineDummy.rotation.set(-PI * 0.5 + tiltX, r() * TAU, tiltZ);
      pineDummy.scale.set(sx, sy, 1);
      pineDummy.updateMatrix();
      pineMatrices.push(pineDummy.matrix.clone());
      pineTintCol.setRGB(0.92 * tone, 1.04 * tone, 0.86 * tone);
      pineColors.push(pineTintCol.r, pineTintCol.g, pineTintCol.b);
    };
    const baseS = Math.pow(rx * rz, 0.46);

    // 1. Crisp flat sheared underside needle blanket (<= 4 deg tilt, softly lit forest-pine underside!)
    const nBot = Math.max(5, Math.round(density * 0.44));
    for (let i = 0; i < nBot; i++) {
      const a = i * 2.399963 + r() * 0.35, rad = i === 0 ? 0.0 : Math.sqrt(i / nBot) * 0.64;
      const sx = (0.52 + 0.10 * r()) * baseS;
      pushFlat(
        cx + Math.cos(a) * rx * rad, cy - ry * (0.40 + 0.07 * r()), cz + Math.sin(a) * rz * rad,
        (r() - 0.5) * 0.07, (r() - 0.5) * 0.07, sx, sx * 0.92, shade * (0.76 + 0.10 * r())
      );
    }

    // 2. Lower-mid plush horizontal perimeter fringe (6-10 deg gentle outward slope — ZERO vertical shards!)
    const nMid1 = Math.max(7, Math.round(density * 0.68));
    for (let i = 0; i < nMid1; i++) {
      const a = (i / nMid1) * TAU + (r() - 0.5) * 0.15;
      const rad = 0.56 + 0.18 * (i % 2) + (r() - 0.5) * 0.05;
      const sx = (0.46 + 0.09 * r()) * baseS;
      const tOut = 0.11 + 0.06 * r();
      pushFlat(
        cx + Math.cos(a) * rx * rad, cy - ry * (0.10 + 0.08 * (i % 2)), cz + Math.sin(a) * rz * rad,
        Math.sin(a) * tOut, -Math.cos(a) * tOut, sx, sx * 0.92, shade * (0.90 + 0.12 * r())
      );
    }

    // 3. Upper-mid interlocking plush horizontal rim (staggered half-step from slice 2, 7-10.5 deg gentle dome slope!)
    const nMid2 = Math.max(7, Math.round(density * 0.66));
    for (let i = 0; i < nMid2; i++) {
      const a = ((i + 0.5) / nMid2) * TAU + (r() - 0.5) * 0.15;
      const rad = 0.46 + 0.20 * ((i + 1) % 2) + (r() - 0.5) * 0.05;
      const sx = (0.45 + 0.09 * r()) * baseS;
      const tOut = 0.13 + 0.05 * r();
      pushFlat(
        cx + Math.cos(a) * rx * rad, cy + ry * (0.22 + 0.09 * r()), cz + Math.sin(a) * rz * rad,
        Math.sin(a) * tOut, -Math.cos(a) * tOut, sx, sx * 0.92, shade * (1.02 + 0.14 * r())
      );
    }

    // 4. Sunlit gently domed top manicured needle cushion (<= 9 deg tilt)
    const nTop = Math.max(6, Math.round(density * 0.54));
    for (let i = 0; i < nTop; i++) {
      const a = i * 2.399963 + r() * 0.35;
      const rad = i === 0 ? 0.0 : Math.sqrt(i / nTop) * 0.56;
      const dome = Math.sqrt(Math.max(0.14, 1 - rad * rad));
      const sx = (0.50 + 0.10 * r()) * baseS;
      const tOut = 0.13 * (1 - dome);
      pushFlat(
        cx + Math.cos(a) * rx * rad, cy + ry * (0.44 + 0.44 * dome + (r() - 0.5) * 0.06), cz + Math.sin(a) * rz * rad,
        Math.sin(a) * tOut, -Math.cos(a) * tOut, sx, sx * 0.92, shade * (1.08 + 0.18 * dome)
      );
    }
  }

  // Dedicated broadleaf inner crown pad helper for Bougainvillea (keeps bougainvilleas 100% lush & untouched!)
  function emitBougPad(cx, cy, cz, rx, ry, rz, r, density, shade = 1.0) {
    padDummy.position.set(cx, cy, cz);
    padDummy.rotation.set((r() - 0.5) * 0.12, r() * TAU, (r() - 0.5) * 0.12);
    padDummy.scale.set(rx * 0.76, ry * 0.74, rz * 0.76);
    padDummy.updateMatrix();
    padMatrices.push(padDummy.matrix.clone());
    const nClip = Math.max(8, Math.round(density * 1.4));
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
      g.clip(V(px, py, pz), norm, s * 1.14, tone * 0.92, r, top > 0.55 ? 0.65 : 0.18);
    }
  }

  // Sculpted gnarled multi-tier cloud-pruned Podocarpus / black-pine bonsai (羅漢松 / 黑松 — 51.jpg 2020-12, 42.jpg, 64.jpg, 65.jpg!)
  // Cleanly separated horizontal flat cloud tiers (`一層層扁平的雲片`) with visible curving dark woody trunk & limbs between tiers!
  function bonsaiPine(x, y, z, scale = 1.0, seedIdx = 1, opts = {}) {
    const r = g.near("bonsai-" + seedIdx);
    const tall = opts.tall ?? 1.0;
    const spread = opts.spread ?? 1.0;
    const tiers = opts.tiers ?? 5;
    const yaw = opts.yaw ?? (r() * TAU);
    const leanAmt = opts.lean ?? 0.24;
    const clamp = opts.clamp ?? null;
    const leanX = Math.cos(yaw) * leanAmt * scale * spread;
    const leanZ = Math.sin(yaw) * leanAmt * scale * spread;
    // Darker weathered grey-brown gnarled Podocarpus bark (51.jpg, 42.jpg!)
    const barkTone = p => {
      const q = 0.23 + 0.11 * g.noise3(p.x * 5, p.y * 5, p.z * 5, seedIdx);
      return [q * 1.04, q * 0.90, q * 0.78];
    };
    const pt = (dx, dy, dz) => V(x + dx * scale, y + dy * scale * tall, z + dz * scale);
    const trunkPts = [
      pt(0, -0.06, 0),
      pt(leanX * 0.44, 0.34, leanZ * 0.38),
      pt(leanX * 0.86, 0.76, leanZ * 0.64),
      pt(leanX * 0.36, 1.18, leanZ * 0.22),
      pt(leanX * 0.08, 1.58, -leanZ * 0.08),
    ];
    const rBase = 0.142 * scale;
    g.limb(trunkPts, rBase, rBase * 0.22, 5, barkTone, 0.78);
    for (let k = 0; k < 3; k++) {
      const ra = yaw + k * 2.1 + r() * 0.5;
      const rEnd = V(x + Math.cos(ra) * 0.28 * scale, y - 0.03, z + Math.sin(ra) * 0.28 * scale);
      g.limb([pt(0, 0.10, 0), rEnd.clone().add(V(0, 0.05 * scale, 0)), rEnd], rBase * 0.48, rBase * 0.14, 4, barkTone);
    }

    // Clamp helper ensuring forecourt bonsai pads fill their black planter rim lushly yet stay STRICTLY inside the rim & >= 0.40 m clear of the front bronze bollard!
    const fitPad = (pos, rx, ry, rz) => {
      let px = pos.x, py = pos.y, pz = pos.z, ax = rx, az = rz;
      if (clamp) {
        // Keep foliage tips strictly inside the black wavy slate planter rim
        const margin = 0.86;
        const maxRx = Math.max(0.28, (clamp.xMax - clamp.xMin) * 0.48);
        const maxRz = Math.max(0.28, (clamp.zMax - clamp.zMin) * 0.48);
        ax = Math.min(ax, maxRx); az = Math.min(az, maxRz);
        px = Math.max(clamp.xMin + ax * margin, Math.min(clamp.xMax - ax * margin, px));
        pz = Math.max(clamp.zMin + az * margin, Math.min(clamp.zMax - az * margin, pz));
        // Enforce generous clear air gap from front bronze lotus bollard (orb radius 0.28 m + >= 0.42 m clearance = 0.70 m!)
        if (clamp.avoidR && py - ry < clamp.avoidMaxY) {
          const dx = px - clamp.avoidX, dz = pz - clamp.avoidZ;
          const d = Math.hypot(dx, dz);
          const minD = clamp.avoidR + Math.max(ax, az) * 0.88;
          if (d < minD) {
            const push = minD - d;
            const nx = d > 1e-4 ? dx / d : 1, nz = d > 1e-4 ? dz / d : -1;
            px = Math.max(clamp.xMin + ax * margin, Math.min(clamp.xMax - ax * margin, px + nx * push));
            pz = Math.max(clamp.zMin + az * margin, Math.min(clamp.zMax - az * margin, pz + nz * push));
            const d2 = Math.hypot(px - clamp.avoidX, pz - clamp.avoidZ);
            const allowR = Math.max(0.28, (d2 - clamp.avoidR) / 0.88);
            ax = Math.min(ax, allowR); az = Math.min(az, allowR);
          }
        }
      }
      return { px, py, pz, ax, az };
    };

    // Distinctly spaced broad flat horizontal cloud tiers (~4.0:1 lush pancake shelves with curving dark trunk & limbs visible between EVERY tier!)
    const branchSpecs = [
      { t: 0.25, ang: 0.14 + r() * 0.22, reach: 0.88, lift: 0.03, rx: 0.72, ry: 0.195 },
      { t: 0.43, ang: 2.30 + r() * 0.22, reach: 0.86, lift: 0.04, rx: 0.70, ry: 0.190 },
      { t: 0.60, ang: 4.30 + r() * 0.22, reach: 0.80, lift: 0.05, rx: 0.67, ry: 0.185 },
      { t: 0.76, ang: 1.20 + r() * 0.22, reach: 0.70, lift: 0.07, rx: 0.62, ry: 0.180 },
      { t: 0.89, ang: 3.40 + r() * 0.22, reach: 0.56, lift: 0.08, rx: 0.58, ry: 0.175 },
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
      const fitted = fitPad(V(rawEnd.x, rawEnd.y + 0.06 * scale, rawEnd.z), bs.rx * scale * spread, ry0, bs.rx * 0.88 * scale * spread);
      const pEnd = V(fitted.px, fitted.py - 0.06 * scale, fitted.pz);
      const pMid = p0.clone().lerp(pEnd, 0.52).add(V(0, -0.04 * scale, 0));
      g.limb([p0, pMid, pEnd], rBase * (0.46 - 0.14 * bs.t), rBase * 0.11, 4, barkTone);
      emitPinePad(fitted.px, fitted.py, fitted.pz, fitted.ax, ry0, fitted.az, r, 10, 0.98);
      if (bs.t < 0.68) {
        const b2 = a + (r() < 0.5 ? 0.72 : -0.72);
        const rawSub = pMid.clone().add(V(Math.cos(b2) * bs.reach * 0.44 * scale * spread, 0.03 * scale, Math.sin(b2) * bs.reach * 0.44 * scale * spread));
        const rySub = ry0 * 0.90;
        const fitSub = fitPad(V(rawSub.x, rawSub.y + 0.05 * scale, rawSub.z), bs.rx * 0.70 * scale * spread, rySub, bs.rx * 0.66 * scale * spread);
        const pSub = V(fitSub.px, fitSub.py - 0.05 * scale, fitSub.pz);
        g.limb([pMid, pSub], rBase * 0.22, rBase * 0.09, 3, barkTone);
        emitPinePad(fitSub.px, fitSub.py, fitSub.pz, fitSub.ax, rySub, fitSub.az, r, 7, 0.94);
      }
    }
    const apex = trunkPts[trunkPts.length - 1];
    const ryTop = 0.21 * scale;
    const fitTop = fitPad(V(apex.x, apex.y + 0.11 * scale, apex.z), 0.76 * scale * spread, ryTop, 0.70 * scale * spread);
    emitPinePad(fitTop.px, fitTop.py, fitTop.pz, fitTop.ax, ryTop, fitTop.az, r, 11, 1.05);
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
    emitBougPad(x, y + 1.02 * scale, z, 0.68 * scale, 0.42 * scale, 0.66 * scale, r, 10, 0.82);
    emitBougPad(top.x, y + 1.56 * scale, top.z, 0.54 * scale, 0.40 * scale, 0.52 * scale, r, 8, 0.86);
    for (let b = 0; b < 6; b++) {
      const a = b * (TAU / 6) + r() * 0.40;
      const dist = (0.58 + r() * 0.48) * scale;
      const h = (0.68 + (b % 3) * 0.42 + r() * 0.18) * scale;
      const bTip = V(x + Math.cos(a) * dist, y + h, z + Math.sin(a) * dist);
      g.limb([V(x, y + h * 0.52, z), bTip], 0.052 * scale, 0.016 * scale, 4, barkTone);
      emitBougPad(bTip.x, bTip.y - 0.05 * scale, bTip.z, 0.48 * scale, 0.30 * scale, 0.46 * scale, r, 5, 0.80);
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
  // Lush sculptural 5-tier Podocarpus strictly inside black wavy slate rim (>= 0.42 m clear of bronze lotus bollard!) + full velvety mondo-grass carpet!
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
      // Continuous plush dark-olive mondo-grass (沿階草) mound filling 100% of the slate planter interior right up to the black rim (51.jpg!)
      const bed = mesh(planting, m.moss, planterBedGeo, true);
      bed.position.set(px, Y_FORE + 0.76, pz);
      // Dense velvety carpet of low arching dark-green mondo-grass rosettes carpeting the entire bed (replaces sparse tall grass spikes!)
      for (let gx = -2; gx <= 2; gx++) {
        for (let gz = -2; gz <= 2; gz++) {
          const ox = gx * 0.42 + (mRng() - 0.5) * 0.12;
          const oz = gz * 0.42 + (mRng() - 0.5) * 0.12;
          const u = ox / 1.14, w = oz / 1.14;
          const by = Y_FORE + 0.82 + 0.14 * Math.max(0, 1 - 0.62 * (u * u + w * w));
          const sw = 0.42 + mRng() * 0.12, sh = 0.15 + mRng() * 0.06;
          mondoDummy.position.set(px + ox, by, pz + oz);
          mondoDummy.rotation.set(0, mRng() * TAU, 0);
          mondoDummy.scale.set(sw, sh, sw);
          mondoDummy.updateMatrix();
          mondoMatrices.push(mondoDummy.matrix.clone());
        }
      }
      // Lush sculptural 5-tier horizontal cloud-pruned Podocarpus filling the planter cleanly inside the 2.28 m slate rim & >= 0.42 m clear of bronze bollard (51.jpg & 64.jpg!)
      bonsaiPine(px + s * 0.06, Y_FORE + 0.92, pz - 0.12, 1.32 + (idx === 2 ? 0.08 : 0), 100 + idx * 7 + (s > 0 ? 31 : 0), {
        tall: 0.92, spread: 1.06, lean: 0.24, tiers: 5,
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
    // Seated cleanly inside the shallow terracotta bonsai tray atop the waisted granite pedestal!
    const topY = Y_L1 + 0.92 * sc;
    if (isBoug) {
      addBougainvilleaBonsai(bx, topY, bz, sc * 1.22, id);
    } else {
      const ewAxis = Math.abs(bz - 41.5) < 2.0;
      bonsaiPine(bx, topY, bz, sc * (ewAxis ? 1.04 : 1.20), 200 + id * 11, {
        tall: ewAxis ? 0.92 : 1.02 + (id % 3) * 0.08,
        spread: ewAxis ? 0.96 : 1.16,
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
      // Shifted 0.75 m cleanly away from the broadleaf tree trunk at (gx + s*0.65, gz + sign(dz)*1.5) (F[26]!)
      addScholarRock(gx + s * 0.18, 2.44, gz + Math.sign(dz) * 0.25, 0.58, 0.40, 0.50, 7680 + (s > 0 ? 10 : 0) + (dz > 0 ? 3 : 0));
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

  if (mondoMatrices.length) {
    const imMondo = new T.InstancedMesh(mondoGeo, mondoMat, mondoMatrices.length);
    mondoMatrices.forEach((mt, i) => imMondo.setMatrixAt(i, mt));
    imMondo.castShadow = true; imMondo.receiveShadow = true;
    planting.add(imMondo);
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
