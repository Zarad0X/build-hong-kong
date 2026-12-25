// Garden planting, close tier: HK_PROPS.garden({group, seed}). Needs core.js and garden.js.
// Clipped mounds, flower drifts, ferns, Norfolk and hoop pines, airy young trees, big-leaved evergreens.
// Leaves are painted on cards that carry the normal of the crown they belong to. Everything planted
// between two calls of plant() goes into two meshes (leaves, wood). First made for the Lambeth Walk
// garden of The Henderson, after dated photographs of March, August and September 2025. See docs/props.md.
window.HK_PROPS.garden = function({ group, seed = "garden" }) {
  const { T, rng, noise3, painted, foliage, builder, tube, bezier, clamp, mix, TAU } = window.HK_PROPS.lib;
  const V = (x, y, z) => new T.Vector3(x, y, z);
  const S = 512, W = 2048, H = 2560;
  const smooth = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); };

  // ---- The atlas. Cells in units of S: [column, row, width]. A card's foot is the bottom of its
  // cell; fronds run left (stem) to right (tip).
  const CELL = {
    box: [[0, 0], [1, 0], [2, 0]], grass: [[3, 0]],
    lance: [[0, 1], [1, 1]], big: [[2, 1], [3, 1]],
    frond: [[0, 2, 2]], tuft: [[2, 2]], pinnate: [[3, 2]],
    white: [[0, 3]], blue: [[1, 3]], foxglove: [[2, 3]], hydrangea: [[3, 3]],
    fern: [[0, 4, 2]], olive: [[2, 4]], orange: [[3, 4]],
  };
  function draw(normals) {
    return (c, w, h) => {
      const r = rng("henderson-leaves");
      c.clearRect(0, 0, w, h);
      if (normals) { c.fillStyle = "rgb(128,128,255)"; c.fillRect(0, 0, w, h); }
      c.lineCap = "round"; c.lineJoin = "round";
      const enc = v => Math.round(128 + 127 * v);
      const css = (col, k) => `rgb(${col.map(v => clamp(v * k, 0, 255) | 0)})`;
      const stroke = (pts, width, col, k = 1) => {
        c.strokeStyle = normals ? "rgb(128,128,255)" : css(col, k); c.lineWidth = width;
        c.beginPath(); c.moveTo(...pts[0]);
        if (pts.length === 3) c.quadraticCurveTo(...pts[1], ...pts[2]); else for (const p of pts.slice(1)) c.lineTo(...p);
        c.stroke();
      };
      // One leaf, folded along its midrib: the halves catch the light differently.
      const leaf = (x, y, a, len, wid, col, k = 1, rib = 0) => {
        const tx = (r() - .5) * 1, ty = (r() - .5) * 1;
        c.save(); c.translate(x, y); c.rotate(a);
        for (const side of [-1, 1]) {
          c.beginPath(); c.moveTo(0, 0);
          c.bezierCurveTo(len * .22, side * wid * .62, len * .66, side * wid * .62, len, 0); c.closePath();
          if (normals) {
            const nx = tx - Math.sin(a) * side * .45, ny = ty + Math.cos(a) * side * .45, q = Math.hypot(nx, ny, 1);
            c.fillStyle = `rgb(${enc(nx / q)},${enc(-ny / q)},${enc(1 / q)})`;
          } else c.fillStyle = css(col, k * (side < 0 ? 1.1 : .9));
          c.fill();
        }
        if (rib && !normals) { c.strokeStyle = `rgba(200,214,150,${.5 * Math.min(1, k)})`; c.lineWidth = rib; c.beginPath(); c.moveTo(0, 0); c.lineTo(len * .9, 0); c.stroke(); }
        c.restore();
      };
      const vary = (col, amount = 14) => { const d = (r() - .5) * 2 * amount; return [col[0] + d, col[1] + d * 1.1, col[2] + d * .5]; };
      const cell = (name, i, paint) => {
        const [cx, cy, cw = 1] = CELL[name][i];
        c.save(); c.beginPath(); c.rect(cx * S + 3, cy * S + 3, cw * S - 6, S - 6); c.clip();
        c.translate(cx * S, cy * S); paint(cw * S, S); c.restore();
      };
      // Clipped small-leaved shrub: shaded leaves below, sunlit rosettes on top.
      for (let i = 0; i < 3; i++) cell("box", i, () => {
        const base = [[46, 68, 38], [52, 74, 40], [58, 80, 40]][i];
        for (let k = 0; k < 330; k++) {
          const t = k / 330, a = r() * TAU, d = Math.pow(r(), .6) * S * .43 * (.8 + .2 * Math.sin(a * 5 + i * 2));
          leaf(S / 2 + Math.cos(a) * d, S / 2 + Math.sin(a) * d, r() * TAU, 42 + r() * 18, 25 + r() * 6, vary(base, 9), .4 + .78 * t);
        }
      });
      // Strappy border perennials.
      cell("grass", 0, () => {
        for (let k = 0; k < 150; k++) {
          const x = S * (.2 + .6 * r()), lean = (x / S - .5) * 1.5 + (r() - .5) * .9, len = S * (.4 + .5 * r()), t = k / 150;
          leaf(x, S - 4, -Math.PI / 2 + lean * .7, len, 13 + r() * 9, vary(r() < .3 ? [104, 116, 62] : [66, 88, 48], 16), .4 + .75 * t);
        }
      });
      // A twig seen from the side with alternate leaves up its length.
      const twig = (x, y, a, len, count, leafLen, leafWid, col, k, wood = [96, 78, 56], rib = 0) => {
        const bend = (r() - .5) * .5, at = t => [x + Math.cos(a + bend * t) * len * t, y + Math.sin(a + bend * t) * len * t];
        stroke([at(0), at(.5), at(1)], 5, wood, k);
        for (let j = 0; j < count; j++) {
          const t = .16 + .84 * (j + .5) / count, side = j % 2 ? 1 : -1, q = at(t);
          leaf(q[0], q[1], a + bend * t + side * (.55 + r() * .75) * (t > .93 ? .3 : 1), leafLen * (.75 + r() * .5), leafWid * (.8 + r() * .4), vary(col), k * (.62 + .5 * t) * (.85 + r() * .3), rib);
        }
      };
      // Young street-garden trees: narrow bright leaves, hanging loosely, sky between them.
      for (let i = 0; i < 2; i++) cell("lance", i, () => {
        for (let k = 0; k < 4; k++) twig(S * (.5 + (k - 1.5) * .04), S - 6, -Math.PI / 2 + (k - 1.5) * .46 + (r() - .5) * .16, S * (.6 + r() * .3), 11, 74, 22, i ? [116, 134, 60] : [90, 116, 52], .62 + .09 * k, undefined, 2);
      });
      // Big glossy leaves in whorls at the twig ends.
      for (let i = 0; i < 2; i++) cell("big", i, () => {
        const whorl = (x, y, n, len, k) => { const a0 = r() * TAU; for (let j = 0; j < n; j++) leaf(x, y, a0 + j * 2.4 + (r() - .5) * .3, len * (.72 + .5 * r()), len * .36, vary(i ? [58, 86, 42] : [40, 66, 34], 10), k * (.8 + .4 * r()), 3); };
        for (let j = 0; j < 3; j++) whorl(S * (.28 + .44 * r()), S * (.28 + .44 * r()), 7, 120, .42);
        for (let j = 0; j < 4; j++) { const a = j * 1.57 + r(); whorl(S * (.5 + .25 * Math.cos(a) * (j % 2 ? 1 : .8)), S * (.5 + .25 * Math.sin(a)), 9, 128, 1.05); }
      });
      // Norfolk pine branch from above: a stem with rope-like branchlets sweeping forward.
      cell("frond", 0, w => {
        const y0 = S / 2;
        stroke([[0, y0], [w * .5, y0 + 6], [w - 60, y0]], 8, [72, 62, 44], .8);
        for (let pass = 0; pass < 2; pass++) for (let j = 0; j < 27; j++) {
          // Shoots of uneven length, some lost, all swept towards the tip.
          if (r() < .1) continue;
          const t = (j + r()) / 27, side = (j + pass) % 2 ? 1 : -1, x = 6 + t * (w - 90), len = S * .5 * Math.pow(Math.sin(Math.PI * Math.min(1, .24 + t * .7)), .6) * (.42 + .62 * r());
          const a = side * (.98 - .5 * t + (r() - .5) * .4), k = (pass ? 1 : .55) * (.72 + .5 * r()), bend = -side * (.2 + .5 * r());
          const p = u => [x + Math.cos(a + bend * u) * len * u, y0 + Math.sin(a + bend * u) * len * u];
          stroke([p(0), p(.5), p(1)], 5, [40, 48, 30], k * .8);
          const n = Math.round(len / 5);
          for (let m = 0; m < n; m++) { const u = (m + .5) / n, q = p(u); for (const s of [-1, 1]) leaf(q[0], q[1], a + bend * u + s * (.45 + .4 * r()), 15 + 9 * r(), 4, vary(u > .84 ? [74, 92, 50] : [44, 60, 38], 9), k * (s < 0 ? 1.14 : .84)); }
        }
      });
      // Hoop pine: a cloud of many short needle shoots, open at the edge, darker underneath.
      cell("tuft", 0, () => {
        for (let j = 0; j < 58; j++) {
          const t = j / 58, b = r() * TAU, d = Math.sqrt(r()) * S * .29, x = S / 2 + Math.cos(b) * d * 1.05, y = S * .55 + Math.sin(b) * d * .8;
          // Shoots point away from the middle and lift upwards.
          const a = Math.atan2(y - S * .62 - S * .1, x - S / 2) + (r() - .5) * .8, len = S * (.09 + .1 * r()), k = (.42 + .62 * t) * (1.12 - .55 * (y / S - .3)), p = u => [x + Math.cos(a) * len * u, y + Math.sin(a) * len * u - S * .02 * u * u];
          stroke([p(0), p(.5), p(1)], 3, [56, 54, 34], k);
          const n = Math.round(len / 3.4), col = vary([54, 76, 46], 9), tip = vary([84, 106, 58], 9);
          for (let m = 0; m <= n; m++) { const u = m / n, q = p(u); for (const s of [-1, 1]) leaf(q[0], q[1], a + s * (.75 - .35 * u + .25 * r()), 15 + 7 * r(), 4.2, u > .7 ? tip : col, k * (s < 0 ? 1.15 : .85)); }
        }
      });
      // Feathery compound leaves in flat sprays.
      cell("pinnate", 0, () => {
        for (let k = 0; k < 9; k++) {
          const a = -Math.PI / 2 + (k - 4) * .33 + (r() - .5) * .12, len = S * (.62 + r() * .26), x = S / 2, y = S - 8;
          const p = u => [x + Math.cos(a) * len * u, y + Math.sin(a) * len * u + 46 * u * u * Math.abs(k - 4) / 4];
          stroke([p(0), p(.5), p(1)], 3, [98, 92, 52], .8);
          for (let m = 3; m < 22; m++) { const u = m / 22, q = p(u), l = 64 * Math.sin(Math.PI * (.12 + .84 * u)); for (const s of [-1, 1]) {
            const b = a + s * 1.05, col = vary([64, 90, 44], 12), kk = .58 + .5 * r();
            for (let i = 1; i < 8; i++) { const e = [q[0] + Math.cos(b) * l * i / 8, q[1] + Math.sin(b) * l * i / 8]; for (const s2 of [-1, 1]) leaf(e[0], e[1], b + s2 * 1.1, 13, 6, col, kk * (s2 < 0 ? 1.1 : .9)); }
          } }
        }
      });
      // Flowers above their own foliage. White: a twiggy shrub peppered with small blossoms.
      const stems = (n, col, k) => { for (let j = 0; j < n; j++) { const x = S * (.16 + .68 * r()); leaf(x, S - 4, -Math.PI / 2 + (x / S - .5) + (r() - .5) * .6, S * (.24 + .28 * r()), 26, vary(col), k * (.5 + .6 * r())); } };
      cell("white", 0, () => {
        for (let k = 0; k < 17; k++) {
          const a = -Math.PI / 2 + (r() - .5) * 1.5, len = S * (.5 + .42 * r()), bend = (r() - .5) * .6, x = S * (.42 + .16 * r()), kk = .5 + .035 * k;
          const p = u => [x + Math.cos(a + bend * u) * len * u, S - 6 + Math.sin(a + bend * u) * len * u];
          stroke([p(0), p(.5), p(1)], 3, [92, 82, 58], kk);
          for (let m = 0; m < 26; m++) { const u = .12 + .88 * m / 26, q = p(u), s = m % 2 ? 1 : -1; leaf(q[0], q[1], a + bend * u + s * (.6 + .6 * r()), 26 + 10 * r(), 13, vary([70, 92, 50]), kk * (.8 + .4 * r())); }
          for (let m = 0; m < 13; m++) { const u = .3 + .7 * r(), q = p(u), px = q[0] + (r() - .5) * 44, py = q[1] + (r() - .5) * 34, k2 = .62 + .36 * r(); for (let i = 0; i < 5; i++) leaf(px, py, i * 1.257 + r() * .4, 8.5, 7.5, [214, 211, 194], k2); }
        }
      });
      const spike = (x, top, n, size, colours) => {
        stroke([[S / 2 + (x - S / 2) * .72, S - 6], [x, S * .6], [x, top]], 5, [80, 108, 54], .9);
        for (let j = 0; j < n; j++) { const t = j / n, y = top + t * S * .52, w = size * (.35 + .75 * t); for (const s of [-1, 0, 1]) { const q = x + s * w * .7 + (r() - .5) * 6; for (let i = 0; i < 5; i++) leaf(q, y + Math.abs(s) * 5, i * 1.257 + r(), w * .62, w * .5, vary(colours[Math.floor(r() * colours.length)], 10), .8 + .35 * r()); } }
      };
      cell("blue", 0, () => { stems(60, [70, 104, 50], .9); for (let k = 0; k < 6; k++) spike(S * (.14 + .144 * k), S * (.05 + .16 * r()), 16, 27, [[98, 104, 148], [122, 128, 166], [74, 78, 118]]); });
      cell("foxglove", 0, () => { stems(60, [78, 100, 58], .9); for (let k = 0; k < 6; k++) spike(S * (.14 + .144 * k), S * (.05 + .24 * r()), 14, 26, [[[132, 90, 128], [160, 122, 150]], [[206, 188, 180], [190, 162, 166]], [[208, 200, 164], [214, 208, 188]]][k % 3]); });
      cell("hydrangea", 0, () => {
        for (let k = 0; k < 90; k++) leaf(S * (.12 + .76 * r()), S * (.3 + .66 * r()), r() * TAU, 74, 44, vary([62, 98, 46]), .4 + .7 * k / 90, 2);
        for (let k = 0; k < 7; k++) { const x = S * (.18 + .64 * r()), y = S * (.16 + .4 * r()); for (let j = 0; j < 80; j++) { const a = r() * TAU, d = Math.sqrt(r()) * 44; leaf(x + Math.cos(a) * d, y + Math.sin(a) * d * .85, r() * TAU, 15, 14, vary([96, 112, 172], 18), .62 + .5 * (1 - d / 44) + .2 * r()); } }
      });
      // Tree-fern frond.
      cell("fern", 0, w => {
        const y0 = S / 2; stroke([[0, y0], [w / 2, y0 - 8], [w - 8, y0]], 8, [112, 118, 54], .9);
        for (let j = 2; j < 46; j++) { const t = j / 46, x = t * (w - 16), l = S * .47 * Math.pow(Math.sin(Math.PI * (.14 + .85 * t)), .8); for (const s of [-1, 1]) {
          const a = s * (1.25 - .35 * t), col = vary([54, 82, 36], 10), k = .72 + .4 * r();
          for (let i = 1; i < 16; i++) { const u = i / 16, px = x + Math.cos(a) * l * u, py = y0 - 8 * Math.sin(Math.PI * t) + Math.sin(a) * l * u; for (const s2 of [-1, 1]) leaf(px, py, a + s2 * 1.15, 17 * (1.15 - u * .8), 7, col, k * (s2 < 0 ? 1.1 : .9)); }
        } }
      });
      // Fine yellow-olive foliage of the dense young trees at the Murray Road corner.
      cell("olive", 0, () => { for (let k = 0; k < 15; k++) twig(S * (.5 + (r() - .5) * .34), S - 6 - r() * 90, -Math.PI / 2 + (r() - .5) * 1.7, S * (.44 + r() * .42), 20, 38, 17, r() < .45 ? [108, 110, 60] : [68, 84, 48], .5 + .045 * k); });
      // Orange marigold-like daisies over feathery leaves.
      cell("orange", 0, () => {
        stems(90, [84, 100, 62], .85);
        for (let k = 0; k < 30; k++) { const x = S * (.1 + .8 * r()), y = S * (.14 + .56 * r()), z = 15 + 9 * r(), q = .7 + .4 * r(); stroke([[S / 2 + (x - S / 2) * .6, S - 6], [x, S * .7], [x, y]], 3, [90, 106, 60], .8); for (let i = 0; i < 11; i++) leaf(x, y, i * .571 + r() * .2, z, 9, vary([198, 106, 38], 16), q); }
      });
    };
  }
  const map = painted("garden-leaves-colour", W, H, draw(false), { repeat: false });
  const normalMap = painted("garden-leaves-normal", W, H, draw(true), { srgb: false, repeat: false });
  const leafMat = foliage(new T.MeshStandardMaterial({ map, normalMap, normalScale: new T.Vector2(.65, .65), alphaTest: .5, side: T.DoubleSide, roughness: .68, metalness: 0, vertexColors: true }), W, H);
  // For the leaf-size check (tools/detail.mjs): the widest card of each cell whose leaves are still of a natural size.
  const NATURAL = { box: .9, lance: 1.1, big: 1.1, pinnate: 2, olive: 1.4 };
  leafMat.userData.leafCards = { width: W, height: H, cells: Object.entries(CELL).filter(([name]) => NATURAL[name]).flatMap(([name, at]) => at.map(([x, y, w = 1]) => ({ name, x: x * S, y: y * S, w: w * S, h: S, metres: NATURAL[name] }))) };
  {
    // Clear pixels are black and would darken the smaller mipmaps; shaded leaves lose their gloss.
    const before = leafMat.onBeforeCompile, key = leafMat.customProgramCacheKey();
    leafMat.customProgramCacheKey = () => key + "-garden";
    leafMat.onBeforeCompile = s => {
      before(s);
      s.fragmentShader = s.fragmentShader.replace("#include <map_fragment>", "#include <map_fragment>\ndiffuseColor.rgb/=clamp(diffuseColor.a,.2,1.);")
        .replace("#include <lights_physical_fragment>", "#include <lights_physical_fragment>\nfloat hkGloss=.14*smoothstep(.45,1.25,vColor.g);material.specularColor*=hkGloss;material.specularF90*=hkGloss;");
    };
  }
  const depthMat = new T.MeshDepthMaterial({ map, alphaTest: .5, depthPacking: T.RGBADepthPacking, side: T.DoubleSide });
  const barkMap = painted("garden-bark", 256, 512, (c, w, h) => {
    const r = rng("henderson-bark"); c.fillStyle = "#8d8272"; c.fillRect(0, 0, w, h);
    for (let k = 0; k < 2600; k++) { const v = 84 + r() * 90; c.fillStyle = `rgba(${v},${v * .92},${v * .8},.4)`; const y = r() * h; if (k % 3) c.fillRect(r() * w, y, 2 + r() * 4, 8 + r() * 34); else c.fillRect(r() * w, y, 8 + r() * 30, 1.5 + r() * 2.5); }
  });
  const woodMat = new T.MeshStandardMaterial({ map: barkMap, bumpMap: barkMap, bumpScale: 2, roughness: .93, metalness: 0, vertexColors: true });

  let leaves = builder(), wood = builder(), flush = 0;
  const near = seedKey => rng(seed + "/" + seedKey);
  const uvOf = (name, r) => { const l = CELL[name], [x, y, w = 1] = l[Math.floor(r() * l.length)]; return { u0: x * S / W, u1: (x + w) * S / W, v0: 1 - (y + 1) * S / H, v1: 1 - y * S / H }; };
  // One upright card: `up` runs from the foot of the cell to its top.
  function card(centre, face, up, w, h, name, normal, tint, r, shade = () => 1) {
    const right = V(0, 0, 0).crossVectors(up, face).normalize(), q = uvOf(name, r), flip = r() < .5, ids = [];
    for (const [x, y] of [[0, 0], [1, 0], [1, 1], [0, 1]]) {
      const p = centre.clone().addScaledVector(right, (x - .5) * w).addScaledVector(up, (y - .5) * h), k = shade(p), u = flip ? 1 - x : x;
      ids.push(leaves.vert(p.x, p.y, p.z, [tint[0] * k, tint[1] * k, tint[2] * k], mix(q.u0, q.u1, u), mix(q.v0, q.v1, y), [normal.x, normal.y, normal.z]));
      leaves.attr("card", [face.x, face.y, face.z]);
    }
    leaves.tri(ids[0], ids[1], ids[2]); leaves.tri(ids[0], ids[2], ids[3]);
  }
  // A frond along a curved stem: u runs stem to tip, the card is `width` across `side`.
  function frond(points, side, width, name, tint, r, up = V(0, 1, 0), wide = () => 1) {
    const q = uvOf(name, r), flip = r() < .5, n = points.length - 1; let last = null;
    for (let i = 0; i <= n; i++) {
      const p = points[i], d = V(0, 0, 0).subVectors(points[Math.min(n, i + 1)], points[Math.max(0, i - 1)]).normalize();
      const face = V(0, 0, 0).crossVectors(d, side).normalize(); if (face.y < 0) face.negate();
      const nn = face.clone().multiplyScalar(.55).add(up).normalize(), row = [];
      for (const s of [-.5, .5]) {
        const a = p.clone().addScaledVector(side, s * width * wide(i / n));
        row.push(leaves.vert(a.x, a.y, a.z, tint(i / n), mix(q.u0, q.u1, i / n), mix(q.v0, q.v1, flip ? .5 - s : .5 + s), [nn.x, nn.y, nn.z]));
        leaves.attr("card", [face.x, face.y, face.z]);
      }
      if (last) { leaves.tri(last[0], row[0], row[1]); leaves.tri(last[0], row[1], last[1]); }
      last = row;
    }
  }
  const grey = k => [k, k, k];
  const limb = (pts, r0, r1, sides, tone, power = 1) => tube(wood, pts, t => mix(r0, r1, Math.pow(t, power)), sides, typeof tone === "function" ? tone : () => tone, { uRepeat: Math.max(1, Math.round(r0 * 12)), vScale: 1.6 });
  const wander = (a, b, steps, amount, r) => Array.from({ length: steps + 1 }, (_, i) => { const t = i / steps, w = Math.sin(t * Math.PI) * amount; return a.clone().lerp(b, t).add(V((r() - .5) * w, (r() - .5) * w * .5, (r() - .5) * w)); });

  // ---- Norfolk pine. age 0: young, flat separate tiers. age 1: old, dense, drooping, some whorls gone.
  function norfolk(x, y, z, height, { age = .5, spread = height * .16, seed: s = 0, bare = .12, lean = .02 } = {}) {
    const r = near("norfolk" + s), dir = r() * TAU, at = t => V(x + Math.cos(dir) * lean * height * t * t, y + height * t, z + Math.sin(dir) * lean * height * t * t);
    limb(Array.from({ length: 9 }, (_, i) => i ? at(i / 8) : at(0).add(V(0, -.2, 0))), .035 + height * .0125, .012, 7, p => grey(.5 + .16 * noise3(p.x * 3, p.y * 2, p.z * 3, 5)), .8);
    const gap = mix(.6, .4, age); let h = height * bare;
    while (h < height * .985) {
      const t = h / height, n = 4 + Math.floor(r() * (3 + 2 * age) + (age > .9 ? 1.5 : 0)), a0 = r() * TAU, whorl = .55 + r() * .62;
      const reach = spread * Math.pow(1 - t, mix(.72, .62, age)) * smooth(-.02, bare + .16, t) * whorl + .14;
      if (!(age > .4 && t < .7 && r() < .1)) for (let k = 0; k < n; k++) {
        if (r() < .05 + .1 * age) continue;
        const a = a0 + k / n * TAU + (r() - .5) * .7, out = V(Math.cos(a), 0, Math.sin(a)), side = V(-out.z, 0, out.x), len = reach * (.5 + r() * .68), hh = (r() - .5) * gap * .7;
        // The limb leaves the stem level or a little raised; its soft end hangs 10 to 25 degrees.
        const rise = mix(.2, .04, age) * (.5 + r()) + (t > .8 ? .9 * (t - .8) / .2 : 0), sag = (t > .86 ? .04 : .2) + .16 * r() + .08 * age, p0 = at(t).addScaledVector(out, .03).add(V(0, hh, 0)), sway = (r() - .5) * .3;
        const pts = Array.from({ length: 5 }, (_, i) => { const u = i / 4; return p0.clone().addScaledVector(out, len * u).addScaledVector(side, len * sway * u * u).add(V(0, len * (rise * u - sag * u * u), 0)); });
        limb([pts[0], pts[2], pts[4]], .011 + len * .008, .005, 3, grey(.42));
        const lit = (.6 + .5 * t) * (.8 + r() * .36), tint = u => { const q = lit * mix(.4, 1.16, smooth(0, .8, u)); return [q * .94, q, q * .92]; };
        const w = Math.min(.95, .34 + len * .27) * (.8 + .4 * r()), up = out.clone().multiplyScalar(.45).add(V(0, .85, 0));
        side.applyAxisAngle(out, (r() - .5) * .9);
        frond(pts, side, w, "frond", tint, r, up);
        // Hanging shoots: a second spray turned on its stem gives the limb its body.
        frond(pts.map((q, i) => q.clone().add(V(0, -.05 * i * w, 0))), side.clone().applyAxisAngle(out, 1 + r() * .8), w * .85, "frond", u => tint(u).map(v => v * .82), r, up);
        if (len > .8) for (const s of [-1, 1]) for (const u of len > 1.9 ? [.32, .6] : [.42 + .2 * r()]) {
          if (r() < .12) continue;
          const q0 = pts[Math.floor(u * 4)].clone().lerp(pts[Math.ceil(u * 4)], u * 4 % 1), o = out.clone().applyAxisAngle(V(0, 1, 0), s * (.5 + r() * .5)), l = len * (.3 + r() * .3);
          frond([0, .5, 1].map(v => q0.clone().addScaledVector(o, l * v).add(V(0, l * (-.04 * v - (.22 + .3 * age * r()) * v * v), 0))), V(-o.z, (r() - .5) * 1.2, o.x).normalize(), Math.min(.7, .28 + l * .3), "frond", v => tint(.45 + .55 * v), r, up);
        }
      }
      h += gap * (.5 + r() * 1.05) * mix(1, .62, t);
    }
    for (let k = 0; k < 3; k++) { const a = k * 1.05; card(at(1).add(V(0, .05, 0)), V(Math.cos(a), 0, Math.sin(a)), V(0, 1, 0), .4, .7, "tuft", V(Math.cos(a) * .4, .9, Math.sin(a) * .4), grey(1), r); }
  }
  // ---- Hoop pine: a tall mast, long wandering limbs, soft foliage along their outer halves.
  function hoopPine(x, y, z, height, { seed: s = 0, spread = 3.6 } = {}) {
    const r = near("hoop" + s), at = t => V(x + .25 * Math.sin(t * 2.4), y + height * t, z + .3 * t * t);
    limb(Array.from({ length: 11 }, (_, i) => at(i / 10).add(V(0, i ? 0 : -.2, 0))), .25, .03, 9, p => grey(.36 + .16 * noise3(p.x * 2, p.y * 3, p.z * 2, 8)), .8);
    const clump = (p, size, out, lit) => {
      const a = r() * TAU, tone = lit * (.5 + r() * .5);
      for (let k = 0; k < 2; k++) {
        const b = a + k * 1.45 + r() * .3, up = V((r() - .5) * .9 + out.x * .45, 1, (r() - .5) * .9 + out.z * .45).normalize(), face = V(Math.cos(b), .45 * (r() - .3), Math.sin(b)), w = size * (.85 + r() * .4);
        face.addScaledVector(up, -face.dot(up)).normalize();
        card(p.clone().add(V((r() - .5) * .1, w * .2, (r() - .5) * .1)), face, up, w * 1.15, w, "tuft", V(face.x * .4 + out.x * .5, .8, face.z * .4 + out.z * .5).normalize(), [tone * .96, tone, tone * .93], r, v => mix(.62, 1.1, smooth(p.y - w * .3, p.y + w * .6, v.y)));
      }
    };
    // Clumps follow a limb from `from` to its tip, closer together towards the end.
    const dress = (path, len, from, size, out, lit) => { const n = Math.max(2, Math.round(len * (1 - from) / .27)); for (let i = 0; i < n; i++) { const t = (from + (1 - from) * Math.pow((i + r() * .7) / n, .8)) * (path.length - 1), k = Math.min(path.length - 2, Math.floor(t)); clump(path[k].clone().lerp(path[k + 1], t - k), size * (.75 + .5 * r()), out, lit); } clump(path[path.length - 1], size, out, lit); };
    for (let i = 0; i < 45; i++) {
      const t = .27 + .72 * Math.pow(i / 44, .92), a = i * 2.4 + r() * .7, out = V(Math.cos(a), 0, Math.sin(a)), len = spread * Math.pow(1 - t, .42) * (.5 + r() * .65) + .3, lit = mix(.72, 1.05, t);
      const p = at(t), rise = .04 + .5 * t + r() * .2, end = p.clone().addScaledVector(out, len).add(V(0, len * rise, 0));
      const path = bezier(p, p.clone().addScaledVector(out, len * .55).add(V(0, len * (.02 - .16 * r()), 0)), end, 4);
      limb(path, .018 + len * .011, .008, 3, grey(.36)); dress(path, len, .42, .54, out, lit);
      for (let k = 0; k < 2 + Math.floor(len); k++) { const q = path[1 + Math.floor(r() * 3)], b = a + (k % 2 ? -1 : 1) * (.5 + r() * .6), l = len * (.24 + r() * .26), o = V(Math.cos(b), 0, Math.sin(b)), e = q.clone().addScaledVector(o, l).add(V(0, l * (.05 + r() * .5), 0)); limb([q, e], .011, .005, 3, grey(.36)); dress([q, e], l, .3, .44, o, lit); }
    }
    for (let k = 0; k < 7; k++) clump(at(1 - k * .012), .5, V(Math.cos(k * 2.4) * .6, 0, Math.sin(k * 2.4) * .6), 1.05);
  }
  // ---- Broadleaved trees. kind sets habit and leaf.
  const KINDS = {
    airy: { leaf: "lance", size: .62, per: 5, tone: [1.02, 1.04, .9], bark: .82, open: .5, layers: 0 },
    big: { leaf: "big", size: .95, per: 6, tone: [.7, .76, .7], bark: .5, open: .4, layers: 0 },
    feather: { leaf: "pinnate", size: .95, per: 5, tone: [.84, .9, .86], bark: 1.15, open: .47, layers: 1 },
    olive: { leaf: "olive", size: .56, per: 15, tone: [1, 1, .92], bark: .5, open: .22, layers: 0 },
    slim: { leaf: "olive", size: .52, per: 6.5, tone: [1.12, 1.12, .92], bark: .6, open: .42, layers: 0 },
    shrub: { leaf: "olive", size: .34, per: 26, tone: [.66, .82, .74], bark: .5, open: .05, layers: 0 },
    bare: { leaf: "olive", size: .36, per: 1.2, tone: [1.5, .92, .5], bark: .8, open: .5, layers: 0 },
  };
  function broadleaf(x, y, z, height, { kind = "airy", spread = height * .55, base = .32, seed: s = 0, stems = 1 } = {}) {
    const K = KINDS[kind], r = near(kind + s), lx = (r() - .5) * .3, lz = (r() - .5) * .3, y0 = y + height * base, depth = height * (1 - base), R = spread / 2, mid = V(x + lx, y0 + depth * .5, z + lz);
    const bark = p => grey(K.bark * (.72 + .3 * noise3(p.x * 6, p.y * 5, p.z * 6, 3)) * (.7 + .3 * smooth(y, y + .5, p.y)));
    const tips = [], n = kind === "airy" || kind === "bare" ? 11 : 13;
    for (let k = 0; k < stems; k++) {
      const a = k / stems * TAU + r(), foot = V(x + (stems > 1 ? Math.cos(a) * .14 : 0), y - .15, z + (stems > 1 ? Math.sin(a) * .14 : 0)), top = V(mid.x + Math.cos(a) * R * (stems > 1 ? .4 : .06), y + height * .86, mid.z + Math.sin(a) * R * (stems > 1 ? .4 : .06));
      const g = height * (stems > 1 ? .0095 : .0135), path = wander(foot, top, kind === "shrub" ? 3 : 9, height * .045, r); limb(path, g, .012, stems > 1 ? 5 : 7, bark, .8);
      if (kind === "shrub") { tips.push(top); continue; }
      const m = Math.ceil(n / (stems > 1 ? stems * 1.25 : 1));
      for (let j = 0; j < m; j++) {
        const t = clamp((base * .82 + (1 - base) * .8 * (j + .4) / m) / .86, .1, .96), i = Math.min(8, Math.floor(t * 9)), p = path[i].clone().lerp(path[i + 1], t * 9 - i);
        const b = j * 2.4 + k + r() * .6, v = (p.y - y0) / depth, girth = Math.sqrt(Math.max(.1, 1 - Math.pow(clamp(v * 1.5 - .45, -1, 1), 2))), len = R * girth * (.62 + r() * .4), rise = K.layers ? .1 : .34 + r() * .4;
        const end = p.clone().add(V(Math.cos(b) * len, len * rise + .1, Math.sin(b) * len)), arm = bezier(p, p.clone().lerp(end, .5).add(V(0, len * (K.layers ? .1 : -.06), 0)), end, 3);
        limb(arm, g * (.62 - .3 * t), .007, stems > 1 ? 3 : 4, bark); tips.push(end);
        for (let f = 0; f < 3; f++) { const q = arm[1 + f], c = b + (f % 2 ? 1 : -1) * (.6 + r() * .5), l = len * (.36 + r() * .25), e = q.clone().add(V(Math.cos(c) * l, l * (K.layers ? .08 : .4), Math.sin(c) * l)); limb([q, e], g * .2, .005, 3, bark); tips.push(e); }
      }
      tips.push(top);
    }
    // Leaves gather round the twig tips; a dense crown is also clothed over its outline.
    const place = (p, out, k) => {
      const q = (kind === "airy" ? .82 + .24 * smooth(-.9, .85, out.y) : kind === "feather" ? .66 + .4 * smooth(-.9, .85, out.y) : .5 + .56 * smooth(-.9, .85, out.y)) * mix(.62, 1, smooth(.1, .95, k)) * (K.leaf === "big" ? .6 + r() * .62 : .82 + r() * .34), size = K.size * (K.leaf === "big" ? .62 + r() * .62 : .78 + r() * .46), tint = K.tone.map(v => v * q), jit = V(r() - .5, r() - .5, r() - .5);
      const normal = out.clone().addScaledVector(jit, .5).add(V(0, .4, 0)).normalize();
      let up, face;
      if (K.layers) { up = V(out.x, .12, out.z).addScaledVector(jit, .7).normalize(); face = V(jit.z * .5, 1, jit.x * .5); face.addScaledVector(up, -face.dot(up)).normalize(); }
      else if (K.leaf === "big") { face = out.clone().addScaledVector(jit, 1).normalize(); up = V(r() - .5, 1, r() - .5).cross(face).normalize(); }
      else if (kind === "slim") { up = V(out.x * .45 + jit.x * .5, 1, out.z * .45 + jit.z * .5).normalize(); face = V(r() - .5, 0, r() - .5).cross(up).normalize(); }
      else { up = out.clone().multiplyScalar(.6).addScaledVector(jit, 1.1).add(V(0, .35, 0)).normalize(); face = V(r() - .5, r() - .5, r() - .5).cross(up).normalize(); }
      card(p, face, up, size, size, K.leaf, normal, tint, r);
    };
    const away = p => V((p.x - mid.x) / R, (p.y - mid.y) / (depth * .55), (p.z - mid.z) / R);
    const perTip = kind === "bare" ? 1 : 3;
    for (const p of tips) for (let k = 0; k < perTip; k++) { if (K.leaf === "big" && away(p).length() > 1.05) continue; const o = away(p), q = p.clone().add(V(r() - .5, r() - .4, r() - .5).multiplyScalar(K.size * 1.1)); place(q, o.lengthSq() > .01 ? o.clone().normalize() : V(0, 1, 0), o.length()); }
    if (kind === "airy" || kind === "bare") return;
    const area = 4 * Math.PI * R * depth * .5, total = Math.round(area * K.per);
    for (let i = 0; i < total; i++) {
      const yy = 1 - 2 * (i + .5) / total, a = i * 2.399963, ss = Math.sqrt(1 - yy * yy), d = V(Math.cos(a) * ss, yy, Math.sin(a) * ss);
      const lump = noise3(d.x * 2.1 + s * 3, d.y * 2.1, d.z * 2.1, 11 + s), k = K.layers ? .4 + .66 * r() : (.34 + 1.12 * lump - (r() < .35 ? .3 * r() : 0)) * (kind === "olive" || kind === "slim" ? 1.06 - .5 * Math.max(0, d.y) * Math.max(0, d.y) : 1);
      if (K.leaf === "big" && k > 1.12 || d.y < -.55 && r() < .6 || noise3(d.x * 3.4 + 7, d.y * 3.4 + s, d.z * 3.4, 23) < K.open) continue;
      const tall = kind === "olive" ? 1.12 : 1, p = V(mid.x + d.x * R * k, mid.y + d.y * depth * .53 * Math.max(k, kind === "olive" && d.y < 0 ? .8 : 0) * tall, mid.z + d.z * R * k);
      if (K.layers) p.y = y0 + Math.round((p.y - y0) / .62) * .62 + (r() - .5) * .16;
      place(p, d, k);
    }
  }
  // ---- Swollen, nearly leafless bottle tree at the corner of the west planter.
  function bottleTree(x, y, z, height, { seed: s = 0 } = {}) {
    const r = near("bottle" + s), tone = p => { const k = .2 + .2 * noise3(p.x * 4, p.y * 4, p.z * 4, 4); return [k, k * .93, k * .85]; };
    const path = [0, .1, .22, .34, .44, .54].map((t, i) => V(x + .12 * Math.sin(i), y + height * t - (i ? 0 : .15), z + .1 * Math.cos(i * 1.3)));
    tube(wood, path, (t, a) => [.4, .52, .5, .36, .24, .17][Math.round(t * 5)] * (1 + .07 * Math.cos(a * 3 + t * 5)), 12, tone, { uRepeat: 3, vScale: 1.4 });
    const grow = (p, d, len, g, depth) => {
      const e = p.clone().addScaledVector(d, len), m = p.clone().lerp(e, .5).add(V((r() - .5) * len * .4, len * .05, (r() - .5) * len * .4)); limb(bezier(p, m, e, 4), g, g * .62, 6, tone);
      if (!depth) { for (let k = 0; k < 2; k++) card(e.clone().add(V(0, .1, 0)), V(r() - .5, .2, r() - .5).normalize(), V(0, 1, 0), .4, .4, "olive", V(0, 1, 0), [.7, .8, .6], r); return; }
      const n = 2 + (r() < .5 ? 1 : 0), a0 = r() * TAU; for (let k = 0; k < n; k++) { const a = a0 + k / n * TAU; grow(e, d.clone().multiplyScalar(.7).add(V(Math.cos(a) * .7, .25 + r() * .3, Math.sin(a) * .7)).normalize(), len * (.62 + r() * .2), g * .6, depth - 1); }
    };
    for (let k = 0; k < 4; k++) { const a = k * 1.57 + r(); grow(path[4 + (k % 2)], V(Math.cos(a) * .7, .75, Math.sin(a) * .7).normalize(), height * .17, .11, 2); }
  }
  // ---- Low plants on a surface.
  function clump(x, y, z, name, size, { count = 3, tint = [1, 1, 1], seed: s = 0, wide = 1 } = {}) {
    const r = near(name + s + x.toFixed(2)), a0 = r() * TAU;
    for (let k = 0; k < count; k++) { const a = a0 + k / count * Math.PI, h = size * (.82 + r() * .36), q = .82 + r() * .3, d = V(Math.cos(a), 0, Math.sin(a)); card(V(x + (r() - .5) * size * .2, y + h * .46, z + (r() - .5) * size * .2), d, V((r() - .5) * .25, 1, (r() - .5) * .25).normalize(), h * wide, h, name, V(d.x * .3, 1, d.z * .3).normalize(), tint.map(v => v * q), r, p => mix(.5, 1.05, smooth(y, y + h * .8, p.y))); }
  }
  function fern(x, y, z, size, { fronds = 11, seed: s = 0, trunk = 0 } = {}) {
    const r = near("fern" + s + x.toFixed(2)), top = V(x, y + trunk, z);
    if (trunk) limb([V(x, y - .1, z), top], .09, .07, 7, [.3, .25, .2]);
    for (let k = 0; k < fronds; k++) {
      const a = k * 2.4 + r() * .4, out = V(Math.cos(a), 0, Math.sin(a)), side = V(-out.z, 0, out.x), len = size * (.75 + r() * .4), up = .45 + r() * .5, q = .8 + r() * .35;
      frond(Array.from({ length: 6 }, (_, i) => { const u = i / 5; return top.clone().addScaledVector(out, len * u * (1 - .12 * u)).add(V(0, len * (up * u - (up * .75 + .35) * u * u), 0)); }), side, len * .42, "fern", u => grey(q * mix(.5, 1.08, smooth(0, .5, u))), r);
    }
  }
  // Clothes a surface point with clipped leaves. fresh: share of the paler tips.
  function clip(p, n, size, shade, r, fresh = 0) {
    const jit = V(r() - .5, r() - .5, r() - .5), face = n.clone().addScaledVector(jit, .85).normalize(), up = V(r() - .5, r() - .5, r() - .5).cross(face).normalize(), q = shade * (.86 + r() * .28);
    card(p, face, up, size, size, "box", n.clone().addScaledVector(jit, .35).add(V(0, .2, 0)).normalize(), [q * (1 + fresh * .14), q * (1 + fresh * .06), q], r);
  }
  // Puts what has been planted so far into the scene as two meshes.
  function plant(name) {
    for (const [b, material, depth, kind] of [[leaves, leafMat, depthMat, "leaves"], [wood, woodMat, null, "wood"]]) {
      if (!b.size) continue;
      const m = new T.Mesh(b.geometry(), material); m.name = `garden_${name ?? flush}_${kind}`; m.castShadow = m.receiveShadow = true; if (depth) m.customDepthMaterial = depth; group.add(m);
    }
    leaves = builder(); wood = builder(); flush++;
  }
  return { norfolk, hoopPine, broadleaf, bottleTree, clump, fern, clip, card, plant, limb, near, noise3, map };
};
