// Street and park planting for whole sites: palms, crowns of fine leaves, shrub masses and ground cover.
// HK_PROPS.grove({group, seed}, detail). Plant everything, then call plant(): it all goes into two
// meshes. The map tier is here; grove-leaves.js holds the close one. See docs/props.md.
window.HK_PROPS = window.HK_PROPS || {};
window.HK_PROPS.grove = window.HK_PROPS.grove || (() => {
  const { T, rng, noise3, builder, clamp, mix, once, TAU } = window.HK_PROPS.lib;
  // Habit by species. crown: share of the height; wide: spread per metre of height; tone: leaf colour, linear.
  const TREES = {
    camphor: { height: [8, 14], wide: .82, crown: .68, flat: .8, lobes: 7, leaf: "broad", tone: [.86, .95, .74], bark: [.3, .26, .21] },
    acacia: { height: [6, 11], wide: .8, crown: .66, flat: .74, lobes: 6, leaf: "loose", tone: [.98, .98, .66], bark: [.31, .27, .23] },
    flame: { height: [6, 10], wide: 1.35, crown: .46, flat: .42, lobes: 8, leaf: "feather", tone: [.92, 1.02, .72], bark: [.4, .36, .31] },
    terminalia: { height: [7, 13], wide: .6, crown: .74, flat: 1, lobes: 6, leaf: "tier", tone: [1.02, 1.08, .74], bark: [.42, .39, .34] },
    paperbark: { height: [8, 14], wide: .36, crown: .74, flat: 1.5, lobes: 11, leaf: "loose", tone: [.98, 1.04, .86], bark: [.72, .68, .6] },
    // Open crowns: the limbs show, the leaves sit in clumps at their ends and the sky comes through.
    veteran: { height: [8, 14], wide: 1.15, crown: .86, flat: .8, open: { limbs: 7, forks: 5, rise: .72, clump: .22 }, leaf: "broad", tone: [.62, .72, .56], bark: [.22, .2, .18] },
    slender: { height: [8, 14], wide: .62, crown: .7, flat: 1, open: { limbs: 5, forks: 5, rise: 1.5, clump: .3 }, leaf: "feather", tone: [.74, .8, .6], bark: [.3, .27, .23] },
    // Trees as they grew: bent trunks that fork low, separate clumps of hanging sprays. girth, bend: shares of the height; fork: where the trunk divides; cover: cards a square metre of crown.
    // roadside by a photograph in Science Museum Road, 2022-07; melaleuca, the paperbark of full age with its peeling bark, by two in Chatham Road South, 2019-06.
    roadside: { height: [8, 18], wide: .66, crown: .66, grown: { girth: .0115, bend: .024, fork: [.24, .38], limbs: [2, 4], reach: .5, out: .5, clump: 1.15, loose: .5, cover: 3.9 }, leaf: "hang", tone: [.82, .84, .66], bark: [.23, .205, .18] },
    melaleuca: { height: [9, 17], wide: .46, crown: .76, grown: { girth: .016, bend: .014, fork: [.2, .34], limbs: [2, 3], reach: .36, out: .22, clump: .92, loose: .72, cover: 5.4, peel: true }, leaf: "narrow", tone: [.74, .8, .68], bark: [.56, .5, .42] },
  };
  const PALMS = {
    // Leaves and trunk of the royal palm by two photographs in Gloucester Road, 2024-04 and 2024-07: a dark greyish green, the trunk grey-brown.
    royal: { height: [8, 14], fronds: 21, reach: 3.9, girth: .026, bark: [.23, .21, .185], tone: [.64, .52, .82] },
    foxtail: { height: [5, 10], fronds: 10, reach: 2.75, girth: .017, bark: [.27, .245, .215], tone: [.54, .44, .66] },
    fan: { height: [4, 9], fronds: 34, reach: 1.7, girth: .02, bark: [.3, .26, .21], tone: [.66, .66, .56] },
    date: { height: [5, 10], fronds: 34, reach: 3.1, girth: .036, bark: [.27, .23, .18], tone: [.72, .82, .66] },
    // African oil palm by two photographs in Chatham Road South, 2022-02 and 2026-07: a thick trunk black with the stumps of old fronds, a full dark crown, leaflets that hang.
    oil: { height: [5, 13], fronds: 38, reach: 4, girth: .03, stumps: true, bark: [.085, .07, .055], tone: [.40, .35, .60] },
  };
  const SHRUBS = { green: [.8, .9, .66], light: [1.1, 1.14, .62], dark: [.5, .62, .5], purple: [1, 1, 1], striped: [1, 1, 1] };
  const pick = (kinds, kind, what) => { if (!kinds[kind]) throw new Error(`HK_PROPS.grove: no ${what} "${kind}". Known: ${Object.keys(kinds).join(", ")}.`); return kinds[kind]; };

  // Colour of one plant after a dated photograph: [red, green, blue] factors on the kind's own tone. [1.2, .95, .95] greys a green.
  const tinted = (K, tint) => !tint ? K : Array.isArray(K) ? K.map((v, i) => v * tint[i]) : { ...K, tone: K.tone.map((v, i) => v * tint[i]) };

  // The far tier: solid lumps in the crown's own colours, 30 to 120 triangles a plant.
  const unit = (x, y, z) => { const n = Math.hypot(x, y, z) || 1; return [x / n, y / n, z / n]; };
  const GREEN = [.078, .125, .043], PLUM = [.1, .035, .05];
  function far({ group, seed = "grove" }) {
    const b = builder(), r0 = key => rng(seed + "/" + key);
    const paint = (tone, k, base = GREEN) => [base[0] * tone[0] * k, base[1] * tone[1] * k, base[2] * tone[2] * k];
    const lump = (x, y, z, rx, ry, rz, tone, s, base, fine = 1) => {
      const g = once("grove-lump-" + fine, () => new T.IcosahedronGeometry(1, fine)), p = g.attributes.position, first = b.size;
      for (let i = 0; i < p.count; i++) {
        const X = p.getX(i), Y = p.getY(i), Z = p.getZ(i), k = .84 + .32 * noise3(X * 1.7 + s, Y * 1.7, Z * 1.7, 5), lit = (.5 + .62 * (Y * .5 + .5)) * (.84 + .32 * noise3(X * 2.6, Y * 2.6 + s, Z * 2.6, 9));
        b.vert(x + X * rx * k, y + Y * ry * k, z + Z * rz * k, paint(tone, lit, base), 0, 0, unit(X / rx, Y / ry, Z / rz));
      }
      for (let i = 0; i < p.count; i += 3) b.tri(first + i, first + i + 1, first + i + 2);
    };
    const post = (x, y0, y1, z, r, c) => {
      const first = b.size;
      for (const y of [y0, y1]) for (let i = 0; i < 4; i++) b.vert(x + Math.cos(i * TAU / 4) * r, y, z + Math.sin(i * TAU / 4) * r, c, 0, 0, [Math.cos(i * TAU / 4), 0, Math.sin(i * TAU / 4)]);
      for (let i = 0; i < 4; i++) { const a = first + i, d = first + (i + 1) % 4; b.tri(a, a + 4, d); b.tri(d, a + 4, d + 4); }
    };
    return {
      tree(x, y, z, height, { kind = "camphor", spread, tint, seed: s = 0 } = {}) {
        const K = tinted(pick(TREES, kind, "tree"), tint), r = r0("tree" + s), R = (spread ?? height * K.wide) / 2, depth = height * K.crown, y0 = y + height - depth;
        post(x, y, y0 + depth * .4, z, height * .02 + .05, K.bark.map(v => v * .5));
        if (kind === "terminalia") { for (let i = 0; i < 3; i++) lump(x, y0 + depth * (.16 + i * .3), z, R * (1 - i * .24), depth * .13, R * (1 - i * .24), K.tone, s + i); return; }
        const n = R > 3 ? 3 : 2, a0 = r() * TAU;
        for (let i = 0; i < n; i++) { const a = a0 + i / n * TAU, d = R * .32; lump(x + Math.cos(a) * d, y0 + depth * (.52 + .1 * (r() - .5)), z + Math.sin(a) * d, R * .68, depth * .49, R * .68, K.tone, s * 3 + i); }
      },
      palm(x, y, z, height, { kind = "royal", reach, tint, seed: s = 0 } = {}) {
        const K = tinted(pick(PALMS, kind, "palm"), tint), r = r0("palm" + s), L = reach ?? K.reach, a0 = r() * TAU, n = K.stumps ? 12 : 9;
        post(x, y, y + height, z, K.stumps ? .27 : height * K.girth * .5 + .05, K.bark.map(v => v * .6));
        for (let i = 0; i < n; i++) {
          const a = a0 + i / n * TAU, c = Math.cos(a), q = Math.sin(a), lift = K.stumps ? [.42, .22, .04][i % 3] : i % 2 ? .34 : .08, drop = K.stumps ? [.12, -.2, -.5][i % 3] : i % 2 ? .1 : -.42, w = kind === "fan" ? .5 : .26, col = paint(K.tone, .8 + .5 * r());
          const m = [x + c * L * .52, y + height + L * lift, z + q * L * .52], at = [[x, y + height, z], [m[0] - q * L * w, m[1] - .1, m[2] + c * L * w], [m[0] + q * L * w, m[1] - .1, m[2] - c * L * w], [x + c * L * .96, y + height + L * drop, z + q * L * .96]];
          // Both faces carry an upward normal: seen from below a frond is lit through, not black.
          for (const under of [0, 1]) { const v = at.map(t => b.vert(...t, under ? col.map(k => k * .72) : col, 0, 0, [0, 1, 0])), [i1, i2] = under ? [2, 1] : [1, 2]; b.tri(v[0], v[i1], v[i2]); b.tri(v[3], v[i2], v[i1]); }
        }
      },
      shrubs(points, { height = .9, width = 1.2, kind = "green", tint, seed: s = 0 } = {}) {
        const tone = tinted(pick(SHRUBS, kind, "shrub"), tint), base = kind === "purple" ? PLUM : GREEN;
        along(points, Math.max(1.6, width * 1.4), (x, y, z, i) => lump(x, y + height * .4, z, width * .8, height * .62, width * .8, tone, s + i * 7, base, 0));
      },
      cover(points, { y = 0, height = .35, kind = "green", tint, seed: s = 0 } = {}) {
        const tone = tinted(pick(SHRUBS, kind, "shrub"), tint), base = kind === "purple" ? PLUM : GREEN, shape = T.ShapeUtils.triangulateShape(points.map(([px, pz]) => new T.Vector2(px, pz)), []), first = b.size;
        for (const [px, pz] of points) b.vert(px, y + height * .7, pz, paint(tone, .8 + .3 * noise3(px, s, pz, 3), base), 0, 0, [0, 1, 0]);
        for (const [i, j, k] of shape) { const [A, B, C] = [points[i], points[j], points[k]], up = (B[0] - A[0]) * (C[1] - A[1]) - (B[1] - A[1]) * (C[0] - A[0]) < 0; b.tri(first + i, first + (up ? j : k), first + (up ? k : j)); }
      },
      plant(name = "grove") {
        if (!b.size) return [];
        const g = b.geometry(), m = once("grove-far", () => new T.MeshStandardMaterial({ vertexColors: true, roughness: .95 })), o = new T.Mesh(g, m);
        o.name = name + "_grove"; o.castShadow = o.receiveShadow = true; group.add(o); return [o];
      },
    };
  }
  // Even steps along a line of [x, y, z] or [x, z] points.
  function along(points, step, visit) {
    const p = points.map(q => q.length === 3 ? new T.Vector3(...q) : new T.Vector3(q[0], 0, q[1])); let count = 0;
    if (p.length === 1) return visit(p[0].x, p[0].y, p[0].z, 0);
    for (let i = 0; i + 1 < p.length; i++) {
      const n = Math.max(1, Math.round(p[i].distanceTo(p[i + 1]) / step));
      for (let k = 0; k < n + (i + 2 === p.length ? 1 : 0); k++) { const q = p[i].clone().lerp(p[i + 1], k / n); visit(q.x, q.y, q.z, count++); }
    }
  }
  const make = (options, detail) => {
    if (detail === "map") return far(options);
    if (!make.close) throw new Error("HK_PROPS.grove: the close plants are not loaded. Call it with detail \"map\" in a map script.");
    return make.close(options);
  };
  return Object.assign(make, { TREES, PALMS, SHRUBS, pick, tinted, along });
})();
