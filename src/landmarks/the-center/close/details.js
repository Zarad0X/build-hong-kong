// Close-up & Viewer assembly for The Center (中環中心 · 99 Queen's Road Central):
// Mounts all 5 Blender 5.2.6 sculpted assets identically in BOTH mapExterior and viewer tiers:
//   1. theCenterSpireMast     x 1  (51.5 m cruciform lattice steel spire mast & dish pod)
//   2. theCenterCorbelPyramid x 4  (45-deg cantilevered inverted glass-steel soffit corbels)
//   3. theCenterPodiumChevron x 8  (beveled stainless K/chevron mega-braces around all 4 podium faces)
//   4. theCenterBronzeBulls   x 1  (mounted in close/ground-floor.js with the pool)
//   5. theCenterRotundaBay    x 28 (circular spider-glass rotunda structural truss bays)
// Plus: lobby glazing fins and doors, bilingual signage, flags, and the night lighting.
// The lobby interior, pool, sculpture, trees and garden are built by close/ground-floor.js.
window.buildTheCenterCloseDetails = function(ctx) {
  const { T, hk, groups, mats, dims } = ctx;
  const { tower, podium, ground, nightGroup } = groups;
  const { HS, TIP, WING, Y_POD, Y_CORB0, Y_CORB1, Y_SQ_A_TOP, Y_CAP_TOP, Y_SHAFT_TOP, Y_ROOF_PIT } = dims;

  const _d = new T.Object3D();
  const bayAngles = [0, Math.PI * 0.5, Math.PI, -Math.PI * 0.5];

  // =========================================================================
  // 1. BLENDER SCULPTED ASSET #1: 54.0m STEEL LATTICE SPIRE MAST (1 instance, 292.0 -> 346.0 m!)
  // =========================================================================
  if (typeof window.theCenterSpireMast === "function") {
    const spireMesh = new T.Mesh(window.theCenterSpireMast(T), mats.spireMat);
    spireMesh.position.set(0, Y_ROOF_PIT, 0);
    spireMesh.scale.set(1.03, (346.0 - Y_ROOF_PIT) / 51.5, 1.03);
    spireMesh.castShadow = spireMesh.receiveShadow = true;
    tower.add(spireMesh);
  }

  // =========================================================================
  // 2. BLENDER SCULPTED ASSET #2: 4x INVERTED CORBEL PYRAMIDS (4 instances)
  // =========================================================================
  if (typeof window.theCenterCorbelPyramid === "function") {
    const corbelGeo = window.theCenterCorbelPyramid(T);
    const corbelInst = new T.InstancedMesh(corbelGeo, mats.corbelGlassMat, 4);
    bayAngles.forEach((ang, k) => {
      _d.position.set(Math.sin(ang) * HS, Y_CORB0, Math.cos(ang) * HS);
      _d.rotation.set(0, ang, 0);
      _d.scale.set(1, 1, 1);
      _d.updateMatrix();
      corbelInst.setMatrixAt(k, _d.matrix);
    });
    corbelInst.instanceMatrix.needsUpdate = true;
    corbelInst.castShadow = corbelInst.receiveShadow = true;
    tower.add(corbelInst);
  }

  // =========================================================================
  // 3. BLENDER SCULPTED ASSET #3: 8x PODIUM K-BRACE CHEVRONS (8 instances)
  // Left bay '>' & right bay '<' on all 4 sides. An InstancedMesh does not flip its winding for a
  // negative scale, so the right bays use a mirrored copy: x negated, triangles turned round.
  // =========================================================================
  if (typeof window.theCenterPodiumChevron === "function") {
    const leftGeo = window.theCenterPodiumChevron(T), rightGeo = window.theCenterPodiumChevron(T);
    for (const name of ["position", "normal"]) {
      const a = rightGeo.attributes[name];
      for (let i = 0; i < a.count; i++) a.setX(i, -a.getX(i));
    }
    const turn = rightGeo.index;
    for (let i = 0; i < turn.count; i += 3) {
      const q = turn.getX(i + 1);
      turn.setX(i + 1, turn.getX(i + 2));
      turn.setX(i + 2, q);
    }
    for (const [side, geo] of [[-1, leftGeo], [1, rightGeo]]) {
      const chevInst = new T.InstancedMesh(geo, mats.braceMat, 4);
      for (let s = 0; s < 4; s++) {
        const ang = s * Math.PI * 0.5, u = side * 14.5, rOut = 20.42;
        _d.position.set(Math.cos(ang) * u + Math.sin(ang) * rOut, 0, -Math.sin(ang) * u + Math.cos(ang) * rOut);
        _d.rotation.set(0, ang, 0);
        _d.scale.set(1, 1, 1);
        _d.updateMatrix();
        chevInst.setMatrixAt(s, _d.matrix);
      }
      chevInst.instanceMatrix.needsUpdate = true;
      chevInst.castShadow = chevInst.receiveShadow = true;
      podium.add(chevInst);
    }
  }

  // 4. The bronze buffalo pair (theCenterBronzeBulls) is mounted in close/ground-floor.js with the pool.

  // =========================================================================
  // 5. BLENDER SCULPTED ASSET #5: 28x CIRCULAR ROTUNDA STRUCTURAL BAYS
  // =========================================================================
  if (typeof window.theCenterRotundaBay === "function") {
    const rotGeo = window.theCenterRotundaBay(T);
    const rotInst = new T.InstancedMesh(rotGeo, mats.columnMat, 28);
    const a0 = (122.0 * Math.PI) / 180.0;
    const stepA = ((296.0 / 28.0) * Math.PI) / 180.0;
    for (let k = 0; k < 28; k++) {
      // rotunda_canopy.py puts bay center on +X (x = R cos a, z = R sin a).
      // Rotating around Y by -theta maps +X (1,0,0) -> (cos theta, 0, sin theta)!
      const th = a0 + (k + 0.5) * stepA;
      _d.position.set(0, 0, 0);
      _d.rotation.set(0, -th, 0);
      _d.scale.set(1, 1, 1);
      _d.updateMatrix();
      rotInst.setMatrixAt(k, _d.matrix);
    }
    rotInst.instanceMatrix.needsUpdate = true;
    rotInst.castShadow = rotInst.receiveShadow = true;
    podium.add(rotInst);
  }

  // =========================================================================
  // 6. POINT-FIXED SPIDER-GLASS LOBBY MULLIONS, DOORS & VISIBLE INTERIOR CONCOURSE
  // Verified from crop_podium.jpg, ref_07.jpg, ref_11.jpg, ref_12.jpg, ref_13.jpg
  // =========================================================================
  // The lobby floor, ceilings, gates, counter and escalators are in close/ground-floor.js.

  // Point-fixed spider-glass structural grid (vertical fins & horizontal tension rods) on all 4 center grand lobbies!
  const vFinGeo = new T.BoxGeometry(0.09, 12.4, 0.34);
  const hRodGeo = new T.CylinderGeometry(0.04, 0.04, 15.2, 6);
  const vFinInst = new T.InstancedMesh(vFinGeo, mats.steelMat, 28);
  const hRodInst = new T.InstancedMesh(hRodGeo, mats.steelMat, 24);
  let vfi = 0, hri = 0;
  for (let s = 0; s < 4; s++) {
    const ang = s * Math.PI * 0.5;
    for (let j = -3; j <= 3; j++) {
      const u = j * 2.15;
      // The Queen's Road window (s = 0) is only 6 m high, above the porch.
      _d.position.set(Math.cos(ang) * u + Math.sin(ang) * 20.1, s ? 13.0 : 16.2, -Math.sin(ang) * u + Math.cos(ang) * 20.1);
      _d.rotation.set(0, ang, 0);
      _d.scale.set(1, s ? 1 : 0.49, 1);
      _d.updateMatrix();
      vFinInst.setMatrixAt(vfi++, _d.matrix);
    }
    for (let k = 0; k < 6; k++) {
      const yh = s ? 7.6 + k * 2.05 : 13.5 + k * 1.1;
      _d.position.set(Math.sin(ang) * 20.28, yh, Math.cos(ang) * 20.28);
      _d.rotation.set(0, ang, Math.PI * 0.5);
      _d.scale.set(1, 1, 1);
      _d.updateMatrix();
      hRodInst.setMatrixAt(hri++, _d.matrix);
    }
  }
  vFinInst.instanceMatrix.needsUpdate = true;
  hRodInst.instanceMatrix.needsUpdate = true;
  podium.add(vFinInst, hRodInst);

  // The Queen's Road doors belong to the porch in close/ground-floor.js.

  // =========================================================================
  // 7. REAL PERMANENT BILINGUAL SIGNAGE (verified from ref_06.jpg, ref_11.jpg, ref_12.jpg)
  // Helper draws the authentic 8-pointed star emblem of The Center!
  // =========================================================================
  function drawEightStar(c, cx, cy, r, stroke, fill) {
    c.save();
    c.translate(cx, cy);
    for (const rot of [0, Math.PI * 0.25]) {
      c.save();
      c.rotate(rot);
      if (fill) { c.fillStyle = fill; c.fillRect(-r, -r, r * 2, r * 2); }
      if (stroke) { c.strokeStyle = stroke; c.lineWidth = r * 0.14; c.strokeRect(-r, -r, r * 2, r * 2); }
      c.restore();
    }
    c.restore();
  }

  function makeSignMat(wPx, hPx, paintFn, emissiveHex = 0x000000, emissiveInt = 0.0) {
    const tex = hk.canvas(wPx, hPx, paintFn);
    return new T.MeshStandardMaterial({
      map: tex,
      roughness: 0.28,
      metalness: 0.22,
      emissive: emissiveHex,
      emissiveMap: emissiveInt > 0 ? tex : null,
      emissiveIntensity: emissiveInt,
    });
  }

  // A. The Queen's Road canopy carries no lettering or fascia board in the 2022 photographs.

  // B. East Jubilee Street Podium Frosted-Cyan Illuminated Signboard & Curved Glass Canopy (ref_06.jpg!)
  const jubSignMat = makeSignMat(1024, 160, (c, w, h) => {
    // Pale frosted mint-cyan glass signboard exactly as seen in ref_06.jpg!
    const g = c.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, "#cde4e0");
    g.addColorStop(1, "#a7cbc6");
    c.fillStyle = g;
    c.fillRect(0, 0, w, h);
    c.strokeStyle = "#5c7876";
    c.lineWidth = 5;
    c.strokeRect(4, 4, w - 8, h - 8);
    drawEightStar(c, 74, h * 0.5, 30, "#243b3e", null);
    c.fillStyle = "#1c3336";
    c.font = "600 66px 'Noto Sans TC', 'PingFang HK', sans-serif";
    c.textBaseline = "middle";
    c.fillText("中 環 中 心", 140, h * 0.52);
    c.font = "600 48px 'Helvetica Neue', Arial, sans-serif";
    c.fillText("THE CENTER", 545, h * 0.52);
  }, 0xa4dcd4, 0.22);
  // Pressed-metal wall, sign, blade canopy, planter and ramp of the Jubilee Street side (2021-09-12).
  // The wall is a grid of dark bronze sheets with small raised pads between slim steel posts.
  // It backs on to the north wall of the Haleson Building (OSM way/948571334), from the street at local +z
  // to the plaza, and faces the ramp beside it, not the street.
  const JX = 34.2, JZ0 = -6.9, JZ1 = 15.1, JL = JZ1 - JZ0, JZ = (JZ0 + JZ1) / 2, BAYS = 13;
  const jubilee = new T.Group();
  jubilee.position.set(27.18, 0, 59.53);
  jubilee.rotation.y = Math.atan2(24, 8);
  podium.add(jubilee);
  const pressedMat = new T.MeshStandardMaterial({
    color: 0xffffff, roughness: 0.42, metalness: 0.35,
    map: hk.canvas(1024, 1024, (c, w, h) => {
      // 4 sheets wide (1.65 m) by 5 courses (1.04 m): 155 px and 197 px to the metre.
      const r = hk.rng(4099), pw = w / 4, ph = h / 5;
      for (let j = 0; j < 5; j++) for (let i = 0; i < 4; i++) {
        const k = 0.86 + r() * 0.26, x = i * pw, y = j * ph, lift = 1.18 - j * 0.1;
        const g = c.createLinearGradient(x, y, x + pw * (0.3 + r() * 0.7), y + ph);
        const tone = q => `rgb(${170 * q | 0},${147 * q | 0},${128 * q | 0})`;
        g.addColorStop(0, tone(k * lift)); g.addColorStop(0.3 + r() * 0.3, tone(k * lift * (0.74 + r() * 0.2))); g.addColorStop(1, tone(k * lift * 1.06));
        c.fillStyle = g; c.fillRect(x, y, pw, ph);
        for (let v = 7; v < ph - 5; v += 9) for (let u = 7; u < pw - 5; u += 8) {
          c.fillStyle = "rgba(24,20,17,0.5)"; c.fillRect(x + u, y + v + 1, 5, 5);
          c.fillStyle = "rgba(226,216,205,0.34)"; c.fillRect(x + u, y + v, 4, 2);
        }
        c.fillStyle = "rgba(18,15,13,0.9)"; c.fillRect(x, y, pw, 3); c.fillRect(x, y, 3, ph);
        c.fillStyle = "rgba(214,206,196,0.4)"; c.fillRect(x + 3, y + 3, pw - 3, 1.5);
      }
    }),
  });
  pressedMat.map.wrapT = T.RepeatWrapping;
  pressedMat.map.repeat.set(JL / 6.6, 1);
  hk.satin(pressedMat, 0.42);
  const add = (geo, mat, x, y, z) => { const m = new T.Mesh(geo, mat); m.position.set(x, y, z); m.castShadow = m.receiveShadow = true; jubilee.add(m); return m; };
  add(new T.BoxGeometry(0.45, 5.2, JL), [pressedMat, pressedMat, mats.steelMat, mats.darkTrimMat, mats.darkTrimMat, mats.darkTrimMat], JX, 2.6, JZ);
  const jubSign = new T.Mesh(new T.BoxGeometry(0.18, 1.35, 11.4), [
    jubSignMat, mats.darkTrimMat, mats.darkTrimMat, mats.darkTrimMat, mats.darkTrimMat, mats.darkTrimMat,
  ]);
  jubSign.position.set(34.5, 4.35, JZ1 - 6.3);
  jubilee.add(jubSign);
  // Posts run up the wall, past a strip of frosted glass, and through the blade-shaped canopy.
  const post = new T.InstancedMesh(new T.BoxGeometry(1, 1, 1), mats.steelMat, BAYS * 2 + 6);
  let pn = 0;
  const bar = (x, y, z, sx, sy, sz) => { _d.position.set(x, y, z); _d.rotation.set(0, 0, 0); _d.scale.set(sx, sy, sz); _d.updateMatrix(); post.setMatrixAt(pn++, _d.matrix); };
  for (let i = 0; i <= BAYS; i++) {
    const z = JZ0 + 0.03 + i * (JL - 0.06) / BAYS;
    bar(JX + 0.25, 1.84, z, 0.06, 3.66, 0.07);
    bar(JX - 0.1, 5.95, z, 0.1, 1.5, 0.05);
  }
  bar(JX, 5.9, JZ, 0.06, 0.05, JL); bar(JX + 0.24, 5.2, JZ, 0.07, 0.06, JL); bar(JX + 0.24, 3.64, JZ, 0.07, 0.05, JL); bar(JX, 5.24, JZ, 0.12, 0.08, JL);
  post.instanceMatrix.needsUpdate = true;
  jubilee.add(post);
  add(new T.BoxGeometry(0.03, 0.62, JL - 0.06), new T.MeshStandardMaterial({ color: 0x8d8f8c, roughness: 0.55, metalness: 0.05 }), JX, 5.56, JZ);
  const blade = new T.Shape();
  blade.moveTo(-0.75, 0.02); blade.quadraticCurveTo(0.2, 0.3, 2.1, 0.1); blade.quadraticCurveTo(0.6, -0.04, -0.75, 0.02);
  const canopy = new T.ExtrudeGeometry(blade, { depth: JL + 1.4, bevelEnabled: false, curveSegments: 6 });
  add(canopy, mats.steelMat, JX + 0.2, 6.14, JZ0 - 0.7);

  // Ramp: rises northwards between the planter and the street to a landing with five steps beyond.
  // Real levels are not surveyed; the 0.8 m rise is judged against the people in the photograph.
  const RISE = 0.8, ZF = 14.2, ZT = -5.0, ZL = -7.0;
  const paleStone = new T.MeshStandardMaterial({ color: 0xa79d8f, roughness: 0.8, metalness: 0.03 });
  hk.masonry(paleStone, 1.2, 0.6, 1);
  const sideways = (points, x0, x1, mat) => { // a (z, y) outline carried from x0 to x1
    const s = new T.Shape(points.map(([z, y]) => new T.Vector2(-z, y)));
    const g = new T.ExtrudeGeometry(s, { depth: x1 - x0, bevelEnabled: false });
    g.rotateY(Math.PI / 2);
    return add(g, mat, x0, 0, 0);
  };
  const rampPts = [[ZF, 0], [ZT, RISE], [ZL, RISE]];
  for (let k = 1; k < 5; k++) rampPts.push([ZL - (k - 1) * 0.32, RISE - k * 0.16], [ZL - k * 0.32, RISE - k * 0.16]);
  rampPts.push([ZL - 1.28, 0]);
  sideways(rampPts, 35.55, 37.3, paleStone);
  const rimAt = z => 0.42 + RISE * Math.max(0, Math.min(1, (ZF - z) / (ZF - ZT)));
  const zs = [JZ1, ZF, ZT, JZ0];
  const planter = (y0, drop) => [[JZ1, y0], ...zs.map(z => [z, rimAt(z) - drop]), [JZ0, y0]];
  sideways(planter(0, 0), 35.4, 35.55, paleStone);
  sideways(planter(0, 0.07), 34.43, 35.4, new T.MeshStandardMaterial({ color: 0x2c2a20, roughness: 0.95 }));
  add(new T.BoxGeometry(1.12, rimAt(JZ0), 0.14), paleStone, 34.99, rimAt(JZ0) / 2, JZ0 - 0.07);
  add(new T.BoxGeometry(1.12, rimAt(JZ1), 0.14), paleStone, 34.99, rimAt(JZ1) / 2, JZ1 + 0.07);
  // Tubular handrail on the street side of the ramp.
  const railPts = [[13.9, 0.02], [ZT, RISE], [ZL, RISE]], rail = [];
  const rod = (a, b, r) => {
    const d = new T.Vector3().subVectors(b, a), g = new T.CylinderGeometry(r, r, d.length(), 8, 1, true);
    g.applyQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0, 1, 0), d.clone().normalize()));
    g.translate((a.x + b.x) / 2, (a.y + b.y) / 2, (a.z + b.z) / 2); rail.push(g);
  };
  const at = (z, y, up) => new T.Vector3(37.18, y + up, z);
  for (const up of [0.55, 0.95]) for (let i = 0; i < 2; i++) rod(at(...railPts[i], up), at(...railPts[i + 1], up), 0.022);
  for (let k = 0; k <= BAYS; k++) {
    const z = 13.9 - k * (13.9 - ZL) / BAYS, y = RISE * Math.max(0, Math.min(1, (ZF - z) / (ZF - ZT)));
    rod(at(z, y, -0.02), at(z, y, 0.95), 0.025);
  }
  for (const g of rail) add(g, mats.steelMat, 0, 0, 0);

  // Planting: a clipped lime strip along the rim, dark and golden cones behind it. Leaf cards carry a
  // painted twig; a dark core closes the view between them.
  const twigTex = hk.canvas(256, 256, (c, w) => {
    const r = hk.rng(611);
    c.clearRect(0, 0, w, w);
    for (let i = 0; i < 74; i++) {
      const a = r() * Math.PI * 2, d = Math.sqrt(r()) * w * 0.38, len = 24 + r() * 20, k = 165 + r() * 80;
      c.save(); c.translate(w / 2 + Math.cos(a) * d, w / 2 + Math.sin(a) * d); c.rotate(a + (r() - 0.5) * 1.6);
      for (const side of [-1, 1]) {
        const q = side < 0 ? k : k * 0.8;
        c.fillStyle = `rgb(${q * 0.86 | 0},${q | 0},${q * 0.6 | 0})`;
        c.beginPath(); c.moveTo(-len / 2, 0); c.quadraticCurveTo(0, side * len * 0.44, len / 2, 0); c.fill();
      }
      c.restore();
    }
  });
  const leafMat = new T.MeshStandardMaterial({ map: twigTex, alphaTest: 0.42, side: T.DoubleSide, vertexColors: true, roughness: 0.86 });
  const lp = [], ln = [], lu = [], lc = [], lr = hk.rng(1207);
  const n = new T.Vector3(), t1 = new T.Vector3(), t2 = new T.Vector3(), v = new T.Vector3();
  const card = (x, y, z, nx, ny, nz, size, rgb) => {
    n.set(nx, ny, nz).normalize();
    v.set(lr() - 0.5, lr() - 0.5, lr() - 0.5).multiplyScalar(1.1).add(n).normalize();
    t1.set(lr() - 0.5, lr() - 0.5, lr() - 0.5).cross(v).normalize(); t2.crossVectors(v, t1);
    const k = 0.72 + lr() * 0.5;
    for (const [a, b] of [[-1, -1], [1, -1], [1, 1], [-1, -1], [1, 1], [-1, 1]]) {
      lp.push(x + (t1.x * a + t2.x * b) * size / 2, y + (t1.y * a + t2.y * b) * size / 2, z + (t1.z * a + t2.z * b) * size / 2);
      ln.push(n.x, n.y, n.z); lu.push(a / 2 + 0.5, b / 2 + 0.5); lc.push(rgb[0] * k, rgb[1] * k, rgb[2] * k);
    }
  };
  const LIME = [0.30, 0.47, 0.10], DARK = [0.10, 0.20, 0.075], GOLD = [0.36, 0.33, 0.10];
  for (let i = 0; i < 1030; i++) {
    const z = JZ0 + 0.1 + (JL - 0.2) * ((i * 0.6180340) % 1), q = lr(), front = q < 0.4;
    card(front ? 35.5 : 35.02 + lr() * 0.46, rimAt(z) + (front ? 0.02 + lr() * 0.16 : 0.2), z, front ? 1 : 0.15, front ? 0.45 : 1, 0, 0.17 + lr() * 0.08, LIME);
  }
  const coreMat = new T.MeshStandardMaterial({ color: 0x141d0b, roughness: 1 });
  sideways([[JZ1 - 0.06, rimAt(JZ1) - 0.07], ...zs.map((z, i) => [i ? (i === 3 ? z + 0.06 : z) : z - 0.06, rimAt(z) + 0.15]), [JZ0 + 0.06, rimAt(JZ0) - 0.07]], 35.05, 35.44, coreMat);
  const cones = new T.InstancedMesh(new T.ConeGeometry(0.8, 1, 9), coreMat, 20);
  for (let i = 0; i < 20; i++) {
    const z = JZ0 + 0.55 + i * (JL - 1.1) / 19, h = 0.95 + lr() * 0.5, R = 0.36 + lr() * 0.08, y0 = rimAt(z) - 0.06, x = 34.86;
    _d.position.set(x, y0 + h * 0.47, z); _d.rotation.set(0, i, 0); _d.scale.set(R, h * 0.94, R); _d.updateMatrix(); cones.setMatrixAt(i, _d.matrix);
    const rgb = i % 4 === 2 ? GOLD : DARK;
    for (let k = 0; k < 130; k++) {
      const f = 1 - Math.sqrt(1 - (k + 0.5) / 130 * 0.985), a = k * 2.399963, rad = R * Math.pow(1 - f, 0.75);
      card(Math.max(34.5, x + Math.cos(a) * rad), y0 + 0.04 + h * f, z + Math.sin(a) * rad, Math.cos(a), 0.45, Math.sin(a), 0.2 + lr() * 0.09, rgb);
    }
  }
  cones.instanceMatrix.needsUpdate = true;
  jubilee.add(cones);
  const leaves = new T.BufferGeometry();
  leaves.setAttribute("position", new T.Float32BufferAttribute(lp, 3));
  leaves.setAttribute("normal", new T.Float32BufferAttribute(ln, 3));
  leaves.setAttribute("uv", new T.Float32BufferAttribute(lu, 2));
  leaves.setAttribute("color", new T.Float32BufferAttribute(lc, 3));
  add(leaves, leafMat, 0, 0, 0);
  hk.contact(jubilee, 36.4, 0.012, JZ, 3.4, JL + 3.8, 0.35);

  // C. Queen's Road Central Plaza Low Granite Entry Marker (x = -4.2, z = +56.5)
  const totemSignMat = makeSignMat(512, 256, (c, w, h) => {
    c.fillStyle = "#323c40";
    c.fillRect(0, 0, w, h);
    c.strokeStyle = "#8aa0a8";
    c.lineWidth = 4;
    c.strokeRect(10, 10, w - 20, h - 20);
    drawEightStar(c, 78, 86, 28, "#e6f2f5", null);
    c.fillStyle = "#f2f6f8";
    c.font = "700 54px 'Noto Sans TC', 'PingFang HK', sans-serif";
    c.textBaseline = "middle";
    c.fillText("中環中心", 132, 86);
    c.font = "600 42px 'Helvetica Neue', Arial, sans-serif";
    c.fillStyle = "#d0e2e8";
    c.fillText("THE CENTER", 132, 154);
    c.font = "500 28px 'Helvetica Neue', Arial, sans-serif";
    c.fillStyle = "#a2bcc4";
    c.fillText("99 QUEEN'S ROAD CENTRAL", 48, 212);
  });
  const totem = new T.Mesh(new T.BoxGeometry(2.8, 1.65, 0.45), [
    mats.darkGraniteMat, mats.darkGraniteMat, mats.darkGraniteMat, mats.darkGraniteMat, totemSignMat, totemSignMat,
  ]);
  totem.position.set(-4.2, 0.82, 56.5);
  totem.castShadow = totem.receiveShadow = true;
  ground.add(totem);

  // D. Interior Lobby Directional Sign "往 6 樓升降機大堂 TO 6/F MAIN LIFT LOBBY" (ref_12.jpg!)
  const dirSignMat = makeSignMat(512, 256, (c, w, h) => {
    c.fillStyle = "#e6e8e6";
    c.fillRect(0, 0, w, h);
    c.strokeStyle = "#7a8286";
    c.lineWidth = 8;
    c.strokeRect(4, 4, w - 8, h - 8);
    drawEightStar(c, 52, 52, 18, "#2c4640", null);
    c.fillStyle = "#1c2624";
    c.font = "600 40px 'Noto Sans TC', 'PingFang HK', sans-serif";
    c.textBaseline = "middle";
    c.fillText("往 6 樓升降機大堂", 96, 98);
    c.font = "600 28px 'Helvetica Neue', Arial, sans-serif";
    c.fillText("TO 6/F MAIN LIFT LOBBY", 66, 158);
    c.fillStyle = "#1b543b";
    c.fillRect(72, 200, 320, 12);
  });
  const dirStand = new T.Mesh(new T.BoxGeometry(1.35, 0.72, 0.08), dirSignMat);
  dirStand.position.set(-3.2, 1.42, 14.2);
  const dirPost = new T.Mesh(new T.CylinderGeometry(0.035, 0.035, 1.1, 8), mats.steelMat);
  dirPost.position.set(-3.2, 0.55, 14.2);
  podium.add(dirStand, dirPost);

  // =========================================================================
  // 8. CHEUNG FAT GARDEN & PLAZA DETAILS (water rill, bamboo, floral beds, flagpole banners!)
  // =========================================================================
  // Flagpole ball finials & sleek architectural banners on the 5 flagpoles (ref_01.jpg & ref_09.jpg!)
  const flagColors = [0xc4363c, 0x3b6096, 0xdedbd2, 0xd9b83e, 0xb83842];
  for (let i = 0; i < 5; i++) {
    const fz = 36.2 + i * 4.1;
    const finial = new T.Mesh(new T.SphereGeometry(0.13, 8, 6), mats.steelMat);
    finial.position.set(-5.2, 16.9, fz);
    const flag = new T.Mesh(
      new T.BoxGeometry(0.03, 1.15, 1.75),
      new T.MeshStandardMaterial({ color: flagColors[i], roughness: 0.78 })
    );
    flag.position.set(-5.2, 15.85, fz + 0.92);
    flag.rotation.y = 0.14 * (i % 2 === 0 ? 1 : -1);
    ground.add(finial, flag);
  }

  // Plaza trees, pool islands and Cheung Fat Garden planting are in close/ground-floor.js.

  // =========================================================================
  // 9. STUNNING MULTICOLORED NEON/LED NIGHT LIGHTING MATRIX (the-center_night_lights)
  // Verified from night_00.jpg, night_lights.jpg, night_harbour.jpg!
  // =========================================================================
  // Progressive-density horizontal LED chevron bars wrapping ALL 4 protruding Square A bays (40 -> 250 m)!
  const bayBarHeights = [];
  for (let y = 40; y < 108; y += 13.0) bayBarHeights.push(y);
  for (let y = 112; y < 168; y += 9.5) bayBarHeights.push(y);
  for (let y = 172; y < 210; y += 6.2) bayBarHeights.push(y);
  for (let y = 213; y < 231; y += 3.6) bayBarHeights.push(y);
  for (let y = 233; y <= 249.6; y += 1.95) bayBarHeights.push(y);

  // Build one horizontal V-chevron neon bar geometry wrapping the OUTSIDE of both 45-deg faces of a protruding bay (+Z facing)!
  // Left face: (-wProj, 0) -> (0, +wProj), direction (+1, +1) -> rotateY(-PI/4)!
  // Right face: (0, +wProj) -> (+wProj, 0), direction (+1, -1) -> rotateY(+PI/4)!
  function makeChevronBarGeo(wProj, thick = 0.72, outOff = 0.34) {
    const g = new T.BufferGeometry();
    const a = wProj + outOff;
    const len = a * Math.SQRT2 + 0.32;
    const p1 = new T.BoxGeometry(len, thick, 0.48);
    p1.rotateY(-Math.PI * 0.25);
    p1.translate(-a * 0.5, 0, a * 0.5);
    const p2 = new T.BoxGeometry(len, thick, 0.48);
    p2.rotateY(Math.PI * 0.25);
    p2.translate(a * 0.5, 0, a * 0.5);
    const posA = p1.attributes.position.array, posB = p2.attributes.position.array;
    const idxA = p1.index.array, idxB = p2.index.array;
    const pos = new Float32Array(posA.length + posB.length);
    pos.set(posA, 0); pos.set(posB, posA.length);
    const nA = posA.length / 3;
    const idx = new Uint16Array(idxA.length + idxB.length);
    idx.set(idxA, 0);
    for (let i = 0; i < idxB.length; i++) idx[idxA.length + i] = idxB[i] + nA;
    g.setAttribute("position", new T.BufferAttribute(pos, 3));
    g.setIndex(new T.BufferAttribute(idx, 1));
    g.computeVertexNormals();
    return g;
  }

  // 2022 scheme (night photograph 2022-09): the bay and corner bands burn a steady blue, a little
  // paler low down and deepening towards the caps; only the spire turns purple-magenta.
  function ledColorAt(t) {
    const stops = [
      [0.00, 0x5a, 0xb4, 0xff],
      [0.40, 0x34, 0x8c, 0xff],
      [0.75, 0x24, 0x64, 0xff],
      [1.00, 0x3a, 0x4c, 0xff],
    ];
    for (let i = 0; i < stops.length - 1; i++) {
      const [t0, r0, g0, b0] = stops[i];
      const [t1, r1, g1, b1] = stops[i + 1];
      if (t <= t1 || i === stops.length - 2) {
        const f = Math.max(0, Math.min(1, (t - t0) / (t1 - t0)));
        return new T.Color(
          (r0 + (r1 - r0) * f) / 255,
          (g0 + (g1 - g0) * f) / 255,
          (b0 + (b1 - b0) * f) / 255
        );
      }
    }
    return new T.Color(0x3a4cff);
  }

  const chevronGeo = makeChevronBarGeo(WING, 0.72, 0.34);
  const neonBaseMat = new T.MeshBasicMaterial({ color: 0xffffff });
  const totalBars = bayBarHeights.length * 4;
  const bayNeonInst = new T.InstancedMesh(chevronGeo, neonBaseMat, totalBars);
  let bi = 0;
  for (const y of bayBarHeights) {
    const t = (y - 40.0) / (247.0 - 40.0);
    const col = ledColorAt(t);
    for (const ang of bayAngles) {
      _d.position.set(Math.sin(ang) * HS, y, Math.cos(ang) * HS);
      _d.rotation.set(0, ang, 0);
      _d.scale.set(1, 1, 1);
      _d.updateMatrix();
      bayNeonInst.setMatrixAt(bi, _d.matrix);
      bayNeonInst.setColorAt(bi, col);
      bi++;
    }
  }
  bayNeonInst.instanceMatrix.needsUpdate = true;
  if (bayNeonInst.instanceColor) bayNeonInst.instanceColor.needsUpdate = true;
  nightGroup.add(bayNeonInst);

  // Horizontal glowing pink-magenta neon chevron bars climbing all 4 protruding triangular hipped caps (y = 247..255.8 m!)
  for (let step = 1; step <= 4; step++) {
    const frac = step / 5.0;
    const y = Y_SQ_A_TOP + (Y_CAP_TOP - Y_SQ_A_TOP) * frac;
    const wCur = WING * (1.0 - frac);
    const capBarGeo = makeChevronBarGeo(wCur, 0.36, 0.18);
    const capBarMat = new T.MeshBasicMaterial({ color: step >= 3 ? 0x6a8cff : 0x3a6cff });
    const inst = new T.InstancedMesh(capBarGeo, capBarMat, 4);
    bayAngles.forEach((ang, k) => {
      _d.position.set(Math.sin(ang) * HS, y, Math.cos(ang) * HS);
      _d.rotation.set(0, ang, 0);
      _d.scale.set(1, 1, 1);
      _d.updateMatrix();
      inst.setMatrixAt(k, _d.matrix);
    });
    inst.instanceMatrix.needsUpdate = true;
    nightGroup.add(inst);
  }

  // Square B outer corner edge LED dashes climbing all 4 vertical corners (seen on right edge of night_00.jpg!)
  const dotGeo = new T.BoxGeometry(0.62, 0.95, 0.62);
  const dotYs = [];
  for (let y = 90; y <= 266; y += 7.2) dotYs.push(y);
  const dotInst = new T.InstancedMesh(dotGeo, neonBaseMat, dotYs.length * 4);
  let di = 0;
  for (const y of dotYs) {
    const col = ledColorAt((y - 70) / 200);
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
      _d.position.set(sx * (HS + 0.25), y, sz * (HS + 0.25));
      _d.rotation.set(0, 0, 0);
      _d.scale.set(1, 1, 1);
      _d.updateMatrix();
      dotInst.setMatrixAt(di, _d.matrix);
      dotInst.setColorAt(di, col);
      di++;
    }
  }
  dotInst.instanceMatrix.needsUpdate = true;
  if (dotInst.instanceColor) dotInst.instanceColor.needsUpdate = true;
  nightGroup.add(dotInst);

  // Multicolored glowing horizontal perimeter neon rings wrapping EVERY tier of the stepped pyramidal crown (266..292 m!)
  const crownRings = [
    [266.1, 21.55, 0.65, 0x2f6cff],
    [268.0, 19.95, 0.44, 0x3a7cff],
    [270.0, 18.25, 0.44, 0x468cff],
    [272.0, 16.55, 0.50, 0x3a7cff],
    [275.9, 16.45, 0.58, 0x2f6cff],
    [278.2, 14.75, 0.42, 0x3a7cff],
    [280.5, 13.05, 0.48, 0x468cff],
    [285.9, 13.00, 0.55, 0x3a7cff],
    [288.0, 11.15, 0.40, 0x5a78ff],
    [290.1,  9.30, 0.40, 0x7a5cff],
    [292.2,  7.45, 0.52, 0xa040ff],
  ];
  for (const [ry, rw, rh, hex] of crownRings) {
    const rm = new T.MeshBasicMaterial({ color: hex });
    const barW = rw * 2 + 0.4;
    for (const s of [-1, 1]) {
      const m1 = new T.Mesh(new T.BoxGeometry(barW, rh, 0.42), rm);
      m1.position.set(0, ry, s * rw);
      const m2 = new T.Mesh(new T.BoxGeometry(0.42, rh, barW), rm);
      m2.position.set(s * rw, ry, 0);
      nightGroup.add(m1, m2);
    }
  }

  // Spire lit purple-magenta from base to tip in 2022, with a red aircraft beacon on the tip.
  const spireScaleY = (346.0 - Y_ROOF_PIT) / 51.5;
  const spireHaloGlow = new T.Mesh(
    new T.TorusGeometry(2.80, 0.36, 10, 32),
    new T.MeshBasicMaterial({ color: 0xe040ff })
  );
  spireHaloGlow.rotation.x = Math.PI * 0.5;
  spireHaloGlow.position.y = Y_ROOF_PIT + 18.0 * spireScaleY;
  const spireCoreGlow = new T.Mesh(
    new T.CylinderGeometry(0.42, 0.85, 30.5, 10),
    new T.MeshBasicMaterial({ color: 0xc23cff })
  );
  spireCoreGlow.position.y = Y_ROOF_PIT + 21.0 * spireScaleY;
  const spireUpperGlow = new T.Mesh(
    new T.TorusGeometry(1.30, 0.24, 8, 22),
    new T.MeshBasicMaterial({ color: 0xff5ce6 })
  );
  spireUpperGlow.rotation.x = Math.PI * 0.5;
  spireUpperGlow.position.y = Y_ROOF_PIT + 34.0 * spireScaleY;
  const tipBeacon = new T.Mesh(
    new T.SphereGeometry(0.45, 10, 8),
    new T.MeshBasicMaterial({ color: 0xff2a38 })
  );
  tipBeacon.position.y = 346.0;
  nightGroup.add(spireHaloGlow, spireCoreGlow, spireUpperGlow, tipBeacon);

  // Scattered warm illuminated office floor pockets behind the dark glass (night_harbour.jpg!)
  const winGlowGeo = new T.BoxGeometry(4.4, 2.0, 0.22);
  const winGlowMat = new T.MeshBasicMaterial({ color: 0xffe2a6 });
  const rng = hk.rng(73);
  const winCoords = [];
  for (let s = 0; s < 4; s++) {
    const ang = s * Math.PI * 0.5;
    for (let k = 0; k < 22; k++) {
      const y = 36 + Math.floor(rng() * 58) * 3.7;
      if ((y > 113 && y < 123) || (y > 231 && y < 240)) continue;
      const side = rng() < 0.5 ? -1 : 1;
      const u = side * (11.5 + rng() * 6.8);
      winCoords.push([ang, u, y]);
    }
  }
  const winInst = new T.InstancedMesh(winGlowGeo, winGlowMat, winCoords.length);
  winCoords.forEach(([ang, u, y], i) => {
    _d.position.set(Math.cos(ang) * u + Math.sin(ang) * (HS + 0.12), y, -Math.sin(ang) * u + Math.cos(ang) * (HS + 0.12));
    _d.rotation.set(0, ang, 0);
    _d.scale.set(0.7 + (i % 3) * 0.35, 1, 1);
    _d.updateMatrix();
    winInst.setMatrixAt(i, _d.matrix);
  });
  winInst.instanceMatrix.needsUpdate = true;
  nightGroup.add(winInst);

  // The lobby itself glows at night through its lit ceilings (close/ground-floor.js).
};
