/* 香港美利酒店古樹節果決明（Cassia javanica），四月花期：淡粉紅花串裹着外層枝條，嫩綠羽狀複葉在枝端。
 * The old pink-and-white shower tree in flower, after photographs of April 2021 and May 2020: ropes of pale
 * blossom along the outer branches, fresh pinnate leaves at their tips, dark crooked boughs inside.
 * Leaves and flowers are painted here; the skeleton is grown from a fixed seed inside the measured crown. */
window.buildTheMurrayTree = C => {
  const {T, hk, m, gPlant, addBox, addCyl} = C, {rng, painted, foliage, builder, tube, bezier, noise3, mix, clamp} = window.HK_PROPS.lib;
  const V = (x, y, z) => new T.Vector3(x, y, z), S = 512, TAU = Math.PI * 2, r = rng("murray-cassia");

  // ---- Atlas, four cells across: two lengths of flowering branch, two sprays of leaves.
  const draw = normals => (c, w, h) => {
    const q = rng("cassia-atlas"); c.clearRect(0, 0, w, h); if (normals) { c.fillStyle = "rgb(128,128,255)"; c.fillRect(0, 0, w, h); }
    const petal = (x, y, a, l, b, col, k) => {
      const nx = Math.cos(a) * .5 + (q() - .5) * .5, ny = -Math.sin(a) * .5 + (q() - .5) * .5, n = Math.hypot(nx, ny, 1);
      c.fillStyle = normals ? `rgb(${128 + 127 * nx / n | 0},${128 + 127 * ny / n | 0},${128 + 127 / n | 0})` : `rgb(${col.map(v => clamp(v * k, 0, 255) | 0)})`;
      c.beginPath(); c.ellipse(x + Math.cos(a) * l / 2, y + Math.sin(a) * l / 2, l / 2, b / 2, a, 0, 7); c.fill();
    };
    const stroke = (pts, width, col) => { c.strokeStyle = normals ? "rgb(128,128,255)" : `rgb(${col})`; c.lineWidth = width; c.lineCap = "round"; c.beginPath(); c.moveTo(...pts[0]); for (let i = 1; i < pts.length; i++) c.lineTo(...pts[i]); c.stroke(); };
    for (const cell of [0, 1]) {
      const x0 = cell * S; stroke([[x0 + S / 2, S], [x0 + S / 2 + 8, 0]], 9, [84, 58, 52]);
      const flowers = Array.from({length: cell ? 230 : 320}, () => { const y = 26 + q() * (S - 52), side = (q() + q() + q() - 1.5) / 1.5; return [x0 + S / 2 + side * S * (.38 + .05 * Math.sin(y * .06)), y, q()]; }).sort((a, b) => a[2] - b[2]);
      for (const [x, y, d] of flowers) {
        const k = .66 + .38 * d, size = 14 + 7 * q(), turn = q() * TAU, pink = q(), col = [246, mix(188, 224, pink), mix(178, 212, pink)];
        for (let i = 0; i < 5; i++) petal(x, y, turn + i * TAU / 5, size, size * .72, col, k * (.92 + .12 * q()));
        petal(x - 3, y, 0, 7, 7, [214, 168, 92], .95); if (q() < .5) petal(x + (q() - .5) * 40, y + (q() - .5) * 40, q() * TAU, 11, 9, [206, 116, 128], k);
      }
    }
    // A hanging twig with pinnate leaves on either side, and a single pair of longer leaves.
    const frond = (x, y, a, len, sag, col, k) => {
      const p = u => [x + Math.cos(a) * len * u, y + Math.sin(a) * len * u + sag * u * u]; stroke([p(0), p(.3), p(.6), p(1)], 2.5, [120, 128, 62]);
      for (let i = 1; i <= 26; i++) for (const s of [-1, 1]) { const u = i / 26, o = p(u), b = Math.atan2(Math.sin(a) * len + 2 * sag * u, Math.cos(a) * len) + s * (1.22 - .35 * u); petal(o[0], o[1], b, 19 * Math.sin(Math.PI * (.2 + .66 * u)) + 5, 5.6, col.map(v => v + 16 * (q() - .5)), k * (s < 0 ? 1.08 : .86) * (.9 + .2 * q())); }
    };
    { const x0 = 2 * S + S / 2; stroke([[x0, S], [x0 + 10, S * .5], [x0 - 4, S * .12]], 5, [92, 84, 52]);
      for (let k = 0; k < 9; k++) { const t = k / 8, s = k % 2 ? 1 : -1; frond(x0 + 6 * Math.sin(t * 5), S * (.90 - .76 * t), -Math.PI / 2 + s * (1.18 - .55 * t) + (q() - .5) * .2, S * (.42 - .08 * t), 46, k > 6 ? [122, 152, 62] : [78, 104, 52], .72 + .30 * t); } }
    { const x0 = 3 * S + S / 2; for (let k = 0; k < 5; k++) frond(x0, S - 8, -Math.PI / 2 + (k - 2) * .46, S * (.78 - .05 * Math.abs(k - 2)), 30 * Math.abs(k - 2), k % 2 ? [80, 106, 52] : [98, 126, 56], .74 + .06 * k); }
  };
  const map = painted("murray-cassia-colour", S * 4, S, draw(false), {repeat: false}), normalMap = painted("murray-cassia-normal", S * 4, S, draw(true), {srgb: false, repeat: false});
  const mat = foliage(new T.MeshStandardMaterial({map, normalMap, normalScale: new T.Vector2(.5, .5), alphaTest: .5, side: T.DoubleSide, roughness: .8, metalness: 0, vertexColors: true}), S * 4, S);
  { const before = mat.onBeforeCompile, key = mat.customProgramCacheKey(); mat.customProgramCacheKey = () => key + "-cassia"; mat.onBeforeCompile = s => { before(s); s.fragmentShader = s.fragmentShader.replace("#include <map_fragment>", "#include <map_fragment>\ndiffuseColor.rgb/=clamp(diffuseColor.a,.2,1.);"); }; }
  const depth = new T.MeshDepthMaterial({map, alphaTest: .5, depthPacking: T.RGBADepthPacking, side: T.DoubleSide});
  const leaves = builder(), wood = builder(), heart = V(8.8, 12.2, 24.8);
  const card = (centre, up, face, w, h, cell, tint) => {
    const right = V(0, 0, 0).crossVectors(up, face).normalize(), n = centre.clone().sub(heart).multiply(V(.6, 1.3, 1)).normalize().add(V(0, .55, 0)).addScaledVector(face, .35).normalize(), flip = r() < .5, ids = [];
    for (const [x, y] of [[0, 0], [1, 0], [1, 1], [0, 1]]) { const p = centre.clone().addScaledVector(right, (x - .5) * w).addScaledVector(up, (y - .5) * h); ids.push(leaves.vert(p.x, p.y, p.z, tint, (cell + (flip ? 1 - x : x) * .98 + .01) / 4, y, [n.x, n.y, n.z])); leaves.attr("card", [face.x, face.y, face.z]); }
    leaves.tri(ids[0], ids[1], ids[2]); leaves.tri(ids[0], ids[2], ids[3]);
  };

  // ---- Wood: dark, ridged, crooked. The trunk leans towards the south-west and carries a sawn burl.
  const bark = p => { const k = .55 + .5 * noise3(p.x * 5, p.y * 3, p.z * 5, 2) - .12 * clamp((p.y - 6) / 8); return [k * .60, k * .50, k * .43]; };
  const limb = (pts, a, b, sides) => tube(wood, pts, (t, th) => mix(a, b, Math.pow(t, .85)) * (1 + .07 * Math.sin(th * 3 + t * 9)), sides, bark, {uRepeat: Math.max(1, Math.round(a * 9)), vScale: 1.1});
  const crooked = (a, ctrl, z, n, wob) => { const p = bezier(a, ctrl, z, n), o = r() * 9; p.forEach((q, i) => { if (i && i < n) q.add(V((noise3(q.x * .5 + o, q.y * .5, q.z * .5, 1) - .5) * wob, (noise3(q.x * .5, q.y * .5 + o, q.z * .5, 2) - .5) * wob, (noise3(q.x * .5, q.y * .5, q.z * .5 + o, 3) - .5) * wob)); }); return p; };
  const foot = V(13.6, .9, 22.6), fork = V(10.4, 8.7, 23.6);
  const trunk = crooked(foot, V(13.6, 5.6, 22.3), fork, 16, .5);
  tube(wood, trunk, (t, th) => mix(.50, .33, Math.min(1, t * 1.6)) + .42 * Math.exp(-t * 13) * (1 + .55 * Math.sin(th * 5 + .6)) + .03 * Math.sin(th * 7 + t * 5) + .015 * Math.sin(th * 13), 22, bark, {uRepeat: 3, vScale: 1.3});
  const burl = V(13.62, 3.5, 23.0); tube(wood, [burl.clone().add(V(-.1, -.55, -.3)), burl.clone().add(V(0, -.25, .02)), burl, burl.clone().add(V(-.02, .30, .0)), burl.clone().add(V(-.12, .5, -.3))], t => .10 + .34 * Math.sin(Math.PI * clamp(t, .04, .96)), 12, bark);

  // Crown: a lopsided umbrella 26 m by 17 m, low and drooping on the side of Cotton Tree Drive (May 2020, April 2021). shell() is 1 on its surface.
  const inside = p => { const e = V((p.x - 8.2) / (p.x < 8.2 ? 14.4 : 14.0), (p.y - 9.6 + .16 * (p.z - 24)) / 9.4, (p.z - 24) / (p.z < 24 ? 6.6 : 10.4)); return e.length(); };
  const boughs = [], twigs = [];
  const dirs = [[-1, .05, .30], [-.86, .34, .16], [-.45, .72, .55], [.05, .95, .62], [.58, .62, .72], [.98, .18, .36], [.92, -.22, .40], [.35, -.42, .80], [-.40, -.40, .74], [-.20, .14, .79], [.30, .26, .78]];
  dirs.forEach(([x, z, up], i) => {
    const end = V(8.4 + x * 9.6, 10.2 + up * 7.4 + r() * .6 - (z > 0 ? 1.5 * z : 0), 23.8 + z * (z > 0 ? 8.2 : 5.6)), start = trunk[i < 2 ? 14 : i > 6 && i < 9 ? 15 : 16], mid = start.clone().lerp(end, .42).add(V((r() - .5) * 1.5, 1.5 + r() * 1.1, (r() - .5) * 1.4)), p = crooked(start, mid, end, 14, 1.5);
    limb(p, i % 3 ? .20 : .25, .075, 11); boughs.push(p);
  });
  const outward = p => V((p.x - 8.2) / 14, .12, (p.z - 23.6) / 8).normalize();
  for (const b of boughs) for (let j = 0; j < 9; j++) {
    const start = b[Math.round(mix(4, 14, j / 8))], out = outward(start), a = (r() - .5) * 2.4, d = V(out.x * Math.cos(a) - out.z * Math.sin(a), .15 + .75 * r(), out.x * Math.sin(a) + out.z * Math.cos(a)).normalize(), len = 2.6 + 2.6 * r();
    let end = start.clone().addScaledVector(d, len); for (let k = 0; k < 8 && inside(end) > .93; k++) end.lerp(start, .15);
    if (end.z < 16.6) end.z = 16.6 + r();
    const p = crooked(start, start.clone().lerp(end, .5).add(V(0, .7, 0)), end, 9, .8); limb(p, .072, .028, 7);
    for (let k = 0; k < 6; k++) {
      const s = p[Math.round(mix(2, 9, k / 5))], o2 = outward(s), a2 = (r() - .5) * 3.0, d2 = V(o2.x * Math.cos(a2) - o2.z * Math.sin(a2), .35 * r(), o2.x * Math.sin(a2) + o2.z * Math.cos(a2)).normalize(), l2 = 1.5 + 1.9 * r();
      const e = s.clone().addScaledVector(d2, l2).add(V(0, -.4 - 1.6 * r() - 1.5 * clamp(inside(s)) * clamp((14 - s.y) / 5, .15, 1.4), 0)); if (e.z < 16.1) e.z = 16.1; if (e.y < 5.4) e.y = 5.4 + r();
      const t = crooked(s, s.clone().lerp(e, .55).add(V(0, .55, 0)), e, 7, .35); limb(t, .026, .009, 5); twigs.push(t);
    }
  }
  // Long shoots that hang from the rim, the ropes of flowers in the photograph of April 2021.
  for (const t of twigs.slice()) if (r() < (t.at(-1).z > 24 ? .24 : .12) && inside(t.at(-1)) > .62) {
    const s = t[6], e = s.clone().add(V((r() - .5) * 1.1, -1.2 - (s.z > 24 ? 1.9 : 1.1) * r(), (r() - .5) * 1.1)); if (e.y < 5.4) continue;
    const o = outward(s), h = crooked(s, s.clone().addScaledVector(o, .7).add(V(0, -.1, 0)), e, 9, .4); limb(h, .02, .008, 4); twigs.push(h);
  }
  // ---- Flowers clothe about two thirds of the outer twigs, more on the sunny side towards the road.
  const at = (p, t) => { const i = Math.min(p.length - 2, Math.floor(t * (p.length - 1))), f = t * (p.length - 1) - i; return [p[i].clone().lerp(p[i + 1], f), p[i + 1].clone().sub(p[i]).normalize()]; };
  const shadeAt = p => clamp(.52 + .055 * (p.y - 7) + .22 * (inside(p) - .6), .50, 1.0);
  for (const t of twigs) {
    const tip = t.at(-1), len = t.reduce((s, p, i) => i ? s + p.distanceTo(t[i - 1]) : 0, 0), sunny = .88 + .02 * (tip.z - 23) + .035 * (tip.y - 11) + .25 * (inside(tip) - .7);
    const bloom = r() < clamp(sunny, .30, .94);
    if (bloom) { const n = Math.round(len / .105), a0 = .02 + .2 * r(); for (let i = 0; i < n; i++) {
      const u = mix(a0, 1, i / n), [p, g] = at(t, u), face = V(r() - .5, r() - .5, r() - .5).cross(g).normalize(), k = shadeAt(p) * (.86 + .26 * r()), w = (.28 + .16 * r()) * (u > .9 ? .8 : 1), pale = r();
      card(p.add(V((r() - .5) * .10, (r() - .5) * .10, (r() - .5) * .10)), g, face, w, .40 + .16 * r(), r() < .6 ? 0 : 1, [k * 1.04, k * mix(.84, .96, pale), k * mix(.82, .93, pale)]);
    } }
    const sprays = bloom ? 12 : 34; for (let i = 0; i < sprays; i++) {
      const u = bloom ? .82 + .18 * r() : .25 + .75 * Math.sqrt(r()), [p, g] = at(t, u), hang = g.clone().multiplyScalar(.5).add(V((r() - .5) * 1.5, -.55 + .9 * r(), (r() - .5) * 1.5)).normalize(), face = V(r() - .5, .5 + r(), r() - .5).cross(hang).cross(hang).normalize(), s = .38 + .30 * r(), k = shadeAt(p) * (.72 + .45 * r()), fresh = u > .8 ? 1.12 : .86;
      card(p.clone().addScaledVector(hang, s * .42), hang, face, s * .95, s, r() < .5 ? 2 : 3, [k * .92 * fresh, k * fresh, k * (fresh > 1 ? .80 : .96)]);
    }
  }
  const lg = leaves.geometry(), foliageMesh = new T.Mesh(lg, mat); foliageMesh.name = "the_murray_cassia_crown"; foliageMesh.castShadow = foliageMesh.receiveShadow = true; foliageMesh.customDepthMaterial = depth;
  const barkMap = painted("murray-cassia-bark", 256, 512, (c, w, h) => { const q = rng("cassia-bark"); c.fillStyle = "#857a6c"; c.fillRect(0, 0, w, h); for (let k = 0; k < 2400; k++) { const v = 62 + q() * 104; c.fillStyle = `rgba(${v},${v * .92 | 0},${v * .82 | 0},.42)`; const y = q() * h; if (k % 4) c.fillRect(q() * w, y, 2 + q() * 5, 10 + q() * 48); else c.fillRect(q() * w, y, 7 + q() * 26, 1.5 + q() * 2.5); } });
  const woodMesh = new T.Mesh(wood.geometry(), new T.MeshStandardMaterial({map: barkMap, bumpMap: barkMap, bumpScale: 3, roughness: .95, vertexColors: true})); woodMesh.name = "the_murray_cassia_wood"; woodMesh.castShadow = woodMesh.receiveShadow = true;
  gPlant.add(foliageMesh, woodMesh);
  // Two raking steel props under the main fork (April 2021).
  for (const [x, z] of [[9.9, 22.2], [10.4, 24.4]]) { const a = V(x, .98, z), b = trunk[13], d = b.clone().sub(a), l = d.length(), q = new T.Quaternion().setFromUnitVectors(V(0, 1, 0), d.clone().normalize()), o = new T.Mesh(new T.CylinderGeometry(.05, .05, l, 8), m.frame); o.position.copy(a).addScaledVector(d, .5); o.quaternion.copy(q); gPlant.add(o); }
  addBox(gPlant, m.frame, 10.4, 3.4, 23.3, .06, .06, 1.6); hk.contact(gPlant, 13.6, 1.01, 22.6, 3.4, 3.2, .55);
};
