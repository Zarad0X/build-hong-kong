"use strict";
// Planting of Cheung Fat Garden, the pool islands and the lobby, for the map close-up and the viewer.
// Clipped plaza trees and potted balls come from the shared props (HK_PROPS.topiary); everything the
// props do not cover is here: open tiered trees, arching bamboo, clipped beds with red ixora, and
// the large-leaved shrubs of the islands (photographs of 2014-09, 2016 and 2022-08).
// Leaves are drawn one by one on a 2048 px atlas and carried by small cards. Cards of one kind of
// planting are merged into a single mesh.
window.buildTheCenterPlanting = function buildTheCenterPlanting(ctx) {
  const { T, hk } = ctx;
  const V = (x = 0, y = 0, z = 0) => new T.Vector3(x, y, z);
  const TAU = Math.PI * 2;
  const N = 4, SIZE = 2048, S = SIZE / N;

  // One leaf: two halves of unequal light either side of a pale midrib. `slim` is width over length.
  function leaf(c, x, y, a, len, slim, rgb, k, rib = 0.35) {
    c.save(); c.translate(x, y); c.rotate(a);
    for (const side of [-1, 1]) {
      const g = k * (side < 0 ? 1.12 : 0.86);
      c.fillStyle = `rgb(${rgb.map(v => Math.min(255, v * g) | 0)})`;
      c.beginPath(); c.moveTo(0, 0);
      c.bezierCurveTo(len * 0.25, side * len * slim * 0.72, len * 0.68, side * len * slim * 0.66, len, 0);
      c.closePath(); c.fill();
    }
    c.strokeStyle = `rgba(214,222,160,${rib})`; c.lineWidth = Math.max(1, len * 0.014);
    c.beginPath(); c.moveTo(0, 0); c.lineTo(len * 0.9, 0); c.stroke();
    c.restore();
  }
  const pick = (r, list) => list[Math.floor(r() * list.length)];
  // Row 0: clipped face of small leaves (dark, lime, lime, dark with ixora). Row 1: the same as twigs.
  // Row 2: bamboo sprays hanging from the top edge. Row 3: whorls of the tall tree (2), large-leaved
  // shrub (2).
  const LIME = [[86, 126, 28], [72, 112, 26], [102, 140, 38]], DARK = [[52, 92, 38], [64, 106, 44], [44, 80, 36]];
  const BAMBOO = [[88, 112, 44], [70, 97, 36], [106, 126, 58], [54, 78, 30]], TREE = [[46, 80, 28], [60, 97, 33], [36, 66, 25]];
  const SHRUB = [[48, 98, 44], [60, 114, 50], [70, 124, 48]], RED = [[214, 44, 38], [232, 72, 52], [188, 30, 36]];
  const atlas = hk.canvas(SIZE, SIZE, c => {
    c.clearRect(0, 0, SIZE, SIZE);
    c.lineCap = "round";
    const cell = (col, row, paint) => {
      c.save(); c.beginPath(); c.rect(col * S + 3, row * S + 3, S - 6, S - 6); c.clip();
      c.translate(col * S, row * S); paint(hk.rng(9000 + row * 10 + col)); c.restore();
    };
    for (let col = 0; col < 4; col++) {
      const tones = col === 1 || col === 2 ? LIME : DARK, ixora = col === 3;
      cell(col, 0, r => {
        for (let k = 0; k < 150; k++) {
          const a = r() * TAU, d = Math.sqrt(r()) * S * 0.4;
          leaf(c, S / 2 + Math.cos(a) * d, S / 2 + Math.sin(a) * d, r() * TAU, 44 + r() * 22, 0.46, pick(r, tones), 0.38 + r() * 0.22, 0.1);
        }
        for (let k = 0; k < 20; k++) {
          const a = k * 2.4, d = Math.sqrt((k + 0.4) / 20) * S * 0.36, x = S / 2 + Math.cos(a) * d, y = S / 2 + Math.sin(a) * d, n = 6 + Math.floor(r() * 3), a0 = r() * TAU;
          for (let j = 0; j < n; j++) leaf(c, x, y, a0 + j / n * TAU + r() * 0.3, 42 + r() * 24, 0.44, pick(r, tones), 0.78 + r() * 0.42);
          if (ixora && k % 2) for (let j = 0; j < 26; j++) {
            const b = r() * TAU, e = Math.sqrt(r()) * 26;
            c.fillStyle = `rgb(${pick(r, RED)})`; c.beginPath(); c.arc(x + Math.cos(b) * e, y + Math.sin(b) * e, 4 + r() * 4, 0, TAU); c.fill();
          }
        }
      });
      cell(col, 1, r => {
        for (let k = 0; k < 7; k++) {
          const x0 = S * (0.2 + 0.1 * k), lead = -Math.PI / 2 + (k - 3) * 0.16 + (r() - 0.5) * 0.2, len = S * (0.6 + r() * 0.3);
          c.strokeStyle = "#5c5136"; c.lineWidth = 4;
          c.beginPath(); c.moveTo(x0, S); c.lineTo(x0 + Math.cos(lead) * len, S + Math.sin(lead) * len); c.stroke();
          for (let j = 0; j < 14; j++) {
            const t = 0.15 + j / 14 * 0.85;
            leaf(c, x0 + Math.cos(lead) * len * t, S + Math.sin(lead) * len * t, lead + (j % 2 ? 1 : -1) * (0.5 + r() * 0.5), 44 + r() * 22, 0.44, pick(r, tones), 0.6 + 0.5 * t);
          }
          if (ixora && k % 2) for (let j = 0; j < 30; j++) {
            const b = r() * TAU, e = Math.sqrt(r()) * 28;
            c.fillStyle = `rgb(${pick(r, RED)})`; c.beginPath(); c.arc(x0 + Math.cos(lead) * len + Math.cos(b) * e, S + Math.sin(lead) * len + Math.sin(b) * e * 0.7, 4 + r() * 4, 0, TAU); c.fill();
          }
        }
      });
      cell(col, 2, r => {
        // Thin twigs fall from the top edge; blades fan from every node and hang.
        for (let k = 0; k < 5; k++) {
          const x0 = S * (0.26 + 0.12 * k), sway = (k - 2) * 46 + (r() - 0.5) * 50, len = S * (0.55 + r() * 0.25);
          const at = t => [x0 + sway * t * t, len * t];
          c.strokeStyle = "#7d8240"; c.lineWidth = 3;
          c.beginPath(); for (let t = 0; t <= 1; t += 0.1) c.lineTo(...at(t)); c.stroke();
          for (let j = 0; j < 7; j++) {
            const [x, y] = at(0.1 + j / 7 * 0.9), n = 3 + Math.floor(r() * 3);
            for (let q = 0; q < n; q++) leaf(c, x, y, Math.PI / 2 + (q - (n - 1) / 2) * 0.42 + (r() - 0.5) * 0.3, 92 + r() * 48, 0.15, pick(r, BAMBOO), 0.62 + r() * 0.55, 0.3);
          }
        }
      });
      cell(col, 3, r => {
        const shrub = col > 1, whorls = shrub ? 8 : 5;
        for (let k = 0; k < whorls; k++) {
          const a = k * 2.4 + col, d = Math.sqrt((k + 0.3) / whorls) * S * 0.31, x = S / 2 + Math.cos(a) * d, y = S / 2 + Math.sin(a) * d;
          c.strokeStyle = "#6d6248"; c.lineWidth = 5; c.beginPath(); c.moveTo(S / 2, S / 2); c.lineTo(x, y); c.stroke();
          const n = 8, a0 = r() * TAU;
          for (let j = 0; j < n; j++) leaf(c, x, y, a0 + j / n * TAU + (r() - 0.5) * 0.25, (shrub ? 78 : 92) + r() * (shrub ? 30 : 46), shrub ? 0.4 : 0.34, pick(r, shrub ? SHRUB : TREE), 0.55 + r() * 0.75);
        }
      });
    }
  });
  atlas.wrapS = T.ClampToEdgeWrapping;
  atlas.anisotropy = 8;

  // Alpha: small mipmaps lose thin leaves, so coverage is raised with the mip level and the edge kept
  // one pixel wide; the black of clear texels is divided out; a card seen edge-on fades away. Both
  // sides take the light of the crown's surface, not of the card.
  const leafMat = new T.MeshStandardMaterial({ map: atlas, vertexColors: true, alphaTest: 0.5, side: T.DoubleSide, roughness: 0.78, metalness: 0, alphaToCoverage: true });
  leafMat.customProgramCacheKey = () => "tc-planting-v4";
  leafMat.onBeforeCompile = s => {
    s.vertexShader = "attribute vec3 face;varying float tcFace;\n" + s.vertexShader.replace("#include <project_vertex>",
      "#include <project_vertex>\ntcFace=abs(dot(normalize(normalMatrix*face),normalize(-mvPosition.xyz)));");
    s.fragmentShader = "varying float tcFace;\n" + s.fragmentShader
      .replace("#include <normal_fragment_begin>", T.ShaderChunk.normal_fragment_begin.replace(/float faceDirection = [^;]+;/, "float faceDirection = 1.0;"))
      // Leaves on the far side of a crest still catch the sky: no normal turns right away from the eye.
      .replace("#include <normal_fragment_maps>", `#include <normal_fragment_maps>
        vec3 tcEye=normalize(vViewPosition);
        normal=normalize(normal+max(0.,.3-dot(normal,tcEye))*tcEye);`)
      .replace("#include <map_fragment>", "#include <map_fragment>\ndiffuseColor.rgb/=clamp(diffuseColor.a,.2,1.);")
      .replace("#include <alphatest_fragment>", `
        vec2 tcUv=vMapUv*${SIZE}.;
        float tcMip=max(0.,.5*log2(max(dot(dFdx(tcUv),dFdx(tcUv)),dot(dFdy(tcUv),dFdy(tcUv)))));
        diffuseColor.a*=1.+tcMip*.13;
        diffuseColor.a=(diffuseColor.a-.5)/max(fwidth(diffuseColor.a),.0001)+.5;
        diffuseColor.a*=smoothstep(.08,.34,tcFace);
        #include <alphatest_fragment>`);
  };
  const leafDepth = new T.MeshDepthMaterial({ map: atlas, alphaTest: 0.5, depthPacking: T.RGBADepthPacking, side: T.DoubleSide });
  const barkMat = new T.MeshStandardMaterial({ color: 0x8b8174, roughness: 0.92 });
  hk.weathered(barkMat, 1.0, 0.6);
  const caneMat = new T.MeshStandardMaterial({ color: 0x8f8f45, roughness: 0.6 });
  const soilMat = new T.MeshStandardMaterial({ color: 0x24351a, roughness: 1 });

  // A patch of planting collects cards and stems, then becomes one leaf mesh and one stem mesh.
  function patch(parent, seed) {
    const pos = [], nor = [], uv = [], col = [], face = [], stems = [], r = hk.rng(seed);
    const right = V(), p = V();
    // `up` runs from the bottom of the cell to its top; `light` is the normal that shades the card.
    function card(at, f, up, size, column, row, light, tone) {
      right.crossVectors(up, f).normalize();
      const u0 = column / N, v0 = 1 - (row + 1) / N;
      const q = [];
      for (const [x, y] of [[0, 0], [1, 0], [1, 1], [0, 1]]) q.push([p.copy(at).addScaledVector(right, (x - 0.5) * size).addScaledVector(up, (y - 0.5) * size).toArray(), u0 + x / N, v0 + y / N]);
      for (const i of [0, 1, 2, 0, 2, 3]) {
        pos.push(...q[i][0]); uv.push(q[i][1], q[i][2]); nor.push(light.x, light.y, light.z); face.push(f.x, f.y, f.z); col.push(tone, tone, tone);
      }
    }
    const jitter = k => V(r() - 0.5, r() - 0.5, r() - 0.5).multiplyScalar(k);
    // Any unit vector square to `a`, turned at random.
    const across = a => { const v = V().crossVectors(a, V(r() - 0.5, r() - 0.5, r() - 0.5)); return v.lengthSq() < 1e-6 ? V(1, 0, 0) : v.normalize(); };
    function stem(points, r0, r1, sides, mat) {
      const curve = new T.CatmullRomCurve3(points), n = Math.max(2, points.length * 2), g = new T.TubeGeometry(curve, n, 1, sides);
      const a = g.attributes.position, row = sides + 1;
      for (let i = 0; i <= n; i++) {
        const c = curve.getPointAt(i / n), k = r0 + (r1 - r0) * i / n;
        for (let j = 0; j < row; j++) { p.fromBufferAttribute(a, i * row + j).sub(c).multiplyScalar(k).add(c); a.setXYZ(i * row + j, p.x, p.y, p.z); }
      }
      stems.push([g, mat]);
    }
    function done() {
      if (pos.length) {
        const g = new T.BufferGeometry();
        for (const [name, list, n] of [["position", pos, 3], ["normal", nor, 3], ["uv", uv, 2], ["color", col, 3], ["face", face, 3]]) g.setAttribute(name, new T.Float32BufferAttribute(list, n));
        const m = new T.Mesh(g, leafMat);
        m.customDepthMaterial = leafDepth; m.castShadow = m.receiveShadow = true; m.name = "the-center_leaves";
        parent.add(m);
      }
      for (const mat of new Set(stems.map(s => s[1]))) {
        const P = [], Q = [], U = [];
        for (const [g] of stems.filter(s => s[1] === mat)) {
          const flat = g.toNonIndexed();
          for (const [list, a] of [[P, flat.attributes.position], [Q, flat.attributes.normal], [U, flat.attributes.uv]]) for (const v of a.array) list.push(v);
        }
        const g = new T.BufferGeometry();
        g.setAttribute("position", new T.Float32BufferAttribute(P, 3)); g.setAttribute("normal", new T.Float32BufferAttribute(Q, 3)); g.setAttribute("uv", new T.Float32BufferAttribute(U, 2));
        const m = new T.Mesh(g, mat); m.castShadow = true; m.name = "the-center_stems"; parent.add(m);
      }
    }
    return { r, card, stem, jitter, across, done };
  }

  // Clipped planting over a height field: `inside(x, z)` says where, `top(x, z)` how high above y0.
  // Mats lie on the clipped face, twigs break its outline; a dark body beneath closes the gaps.
  function body(parent, { x0, x1, z0, z1, y0, inside, top }, cell, slack) {
    const P = [], q = (...v) => { for (const i of [0, 1, 2, 0, 2, 3]) P.push(...v[i]); };
    const at = (i, j) => [x0 + i * cell, z0 + j * cell], solid = (i, j) => { const [x, z] = at(i, j); const cx = x + cell / 2, cz = z + cell / 2; return [[0, 0], [slack, 0], [-slack, 0], [0, slack], [0, -slack]].every(([a, b]) => inside(cx + a, cz + b)); };
    for (let i = 0; x0 + i * cell < x1; i++) for (let j = 0; z0 + j * cell < z1; j++) {
      if (!solid(i, j)) continue;
      const [x, z] = at(i, j), X = x + cell, Z = z + cell, y = y0 + top(x + cell / 2, z + cell / 2) * 0.72;
      q([x, y, z], [x, y, Z], [X, y, Z], [X, y, z]);
      if (!solid(i - 1, j)) q([x, y0, z], [x, y0, Z], [x, y, Z], [x, y, z]);
      if (!solid(i + 1, j)) q([X, y0, Z], [X, y0, z], [X, y, z], [X, y, Z]);
      if (!solid(i, j - 1)) q([X, y0, z], [x, y0, z], [x, y, z], [X, y, z]);
      if (!solid(i, j + 1)) q([x, y0, Z], [X, y0, Z], [X, y, Z], [x, y, Z]);
    }
    const g = new T.BufferGeometry();
    g.setAttribute("position", new T.Float32BufferAttribute(P, 3));
    g.computeVertexNormals();
    parent.add(new T.Mesh(g, soilMat));
  }
  function clipped(parent, seed, { x0, x1, z0, z1, y0, inside, top, column = () => 1, size = 0.27, step = 0.13 }) {
    body(parent, { x0, x1, z0, z1, y0, inside, top }, step * 1.2, size * 0.55);
    const b = patch(parent, seed), { r } = b, up = V(0, 1, 0);
    for (let x = x0; x <= x1; x += step) for (let z = z0; z <= z1; z += step) {
      const px = x + (r() - 0.5) * step, pz = z + (r() - 0.5) * step;
      if (!inside(px, pz)) continue;
      const h = top(px, pz), e = 0.12, high = (a, c) => inside(a, c) ? top(a, c) : 0;
      const n = V(high(px - e, pz) - high(px + e, pz), 2 * e, high(px, pz - e) - high(px, pz + e)).normalize();
      const edge = n.y < 0.75, light = n.clone().add(V(0, 0.35, 0)).addScaledVector(b.jitter(1), 0.45).normalize();
      const tone = (0.72 + r() * 0.5) * (0.86 + 0.24 * Math.sin(px * 2.1 + Math.sin(pz * 1.7) * 2)), kind = column(px, pz);
      const s = size * (0.85 + r() * 0.35), layers = edge ? Math.max(1, Math.round(h / (size * 0.55))) : 1;
      for (let l = 0; l < layers; l++) {
        const y = y0 + h * (1 - l / layers) - 0.03;
        const f = n.clone().addScaledVector(b.jitter(1), 0.8).normalize();
        b.card(V(px, y, pz), f, b.across(f), s, kind, 0, light, tone * (1 - 0.35 * l / layers));
      }
      if (r() < 0.34) {
        const tip = n.clone().multiplyScalar(0.7).add(up).addScaledVector(b.jitter(1), 0.6).normalize();
        b.card(V(px, y0 + h - 0.02, pz), b.across(tip), tip, s * 0.8, kind, 1, light, tone * 1.06);
      }
    }
    b.done();
  }

  // Arching bamboo: canes leave a tight foot, bow outwards and hang their sprays, so the clump is a
  // shaggy dome over bare yellow-green canes.
  function bamboo(parent, seed, x, y, z, height, spread, cards = 300, canes = 15) {
    const b = patch(parent, seed), { r } = b, down = V(), at = V();
    const tips = [];
    for (let k = 0; k < canes; k++) {
      const a = k * 2.4 + r() * 0.6, foot = 0.12 + r() * 0.26, out = spread * (0.25 + 0.6 * Math.sqrt((k + 0.5) / canes)), h = height * (1 - 0.32 * (k / canes)) * (0.9 + r() * 0.12);
      const c = Math.cos(a), s = Math.sin(a), q = t => V(x + c * (foot + out * t * t), y + h * (1.16 * t - 0.2 * t * t * t), z + s * (foot + out * t * t));
      b.stem([q(0), q(0.35), q(0.7), q(1)], 0.022, 0.006, 5, caneMat);
      tips.push(q);
    }
    for (let i = 0; i < cards; i++) {
      const q = tips[i % canes], t = 0.42 + 0.6 * Math.pow(r(), 0.7);
      at.copy(q(Math.min(1, t))).add(b.jitter(spread * 0.5));
      const ox = at.x - x, oz = at.z - z, d = Math.hypot(ox, oz) || 1, k = Math.min(1, d / spread), hy = (at.y - y) / height;
      const light = V(ox / d * (0.4 + k * 0.5), 0.3 + hy * 0.3, oz / d * (0.4 + k * 0.5)).addScaledVector(b.jitter(1), 0.2).normalize();
      // The spray falls outward from its node: the top of the cell is where it hangs from.
      down.set(-ox / d * (0.25 + k * 0.5), 1, -oz / d * (0.25 + k * 0.5)).addScaledVector(b.jitter(1), 0.5).normalize();
      const s = 0.62 + r() * 0.3, f = V(ox / d, 0.3, oz / d).addScaledVector(b.jitter(1), 1.5).cross(down).cross(down).normalize();
      b.card(at.addScaledVector(down, -s * 0.35), f, down, s, Math.floor(r() * 4), 2, light, (0.6 + 0.5 * Math.min(1, hy * 0.7 + k * 0.4)) * (0.8 + r() * 0.4));
    }
    b.done();
  }

  // Open tree of the garden: a slender stem, limbs in flat tiers, whorls of long leaves at their ends,
  // and sky between the tiers (2016 and 2022-08).
  function tierTree(parent, seed, x, y, z, height, spread, { lean = 0.04, clear = 0.3 } = {}) {
    const b = patch(parent, seed), { r } = b, a0 = r() * TAU, up = V(0, 1, 0);
    const trunk = t => V(x + Math.cos(a0) * lean * height * t + Math.sin(t * 5 + a0) * 0.1, y + height * t, z + Math.sin(a0) * lean * height * t + Math.cos(t * 4 + a0) * 0.1);
    b.stem([0, 0.25, 0.5, 0.75, 0.97].map(trunk), 0.13 * height / 9, 0.03, 9, barkMat);
    const tiers = Math.round(height * (1 - clear) / 0.85);
    for (let k = 0; k <= tiers; k++) {
      const t = clear + (1 - clear) * k / tiers, foot = trunk(Math.min(0.97, t)), arms = k === tiers ? 3 : 4 + Math.floor(r() * 2);
      const reach = spread * 0.5 * (0.35 + 0.75 * Math.sin(Math.PI * Math.min(1, 0.22 + 0.72 * (1 - k / tiers)))) * (k === tiers ? 0.5 : 1);
      for (let j = 0; j < arms; j++) {
        const a = k * 1.1 + j / arms * TAU + (r() - 0.5) * 0.7, l = reach * (0.7 + r() * 0.45), c = Math.cos(a), s = Math.sin(a), rise = 0.12 + r() * 0.3;
        const arm = q => V(foot.x + c * l * q, foot.y + rise * l * Math.sin(q * 2.2), foot.z + s * l * q);
        b.stem([arm(0), arm(0.5), arm(1)], 0.035, 0.009, 5, barkMat);
        const clusters = 4 + Math.round(l * 2.1);
        for (let i = 0; i < clusters; i++) {
          const q = 0.42 + 0.62 * (i + r()) / clusters, side = (r() - 0.5) * l * 0.62 * q, at = arm(Math.min(1.03, q)).add(V(-s * side, (r() - 0.35) * 0.24, c * side));
          const light = V(c * 0.35, 1.3, s * 0.35).addScaledVector(b.jitter(1), 0.7).normalize();
          const tone = (0.62 + 0.42 * k / tiers) * (0.72 + r() * 0.55), col = Math.floor(r() * 2);
          const f = up.clone().addScaledVector(b.jitter(1), 1.1).normalize();
          b.card(at, f, b.across(f), 0.86 + r() * 0.3, col, 3, light, tone);
          const g = V(c, 0.2, s).addScaledVector(b.jitter(1), 1.6).normalize();
          b.card(at.clone().add(V(0, 0.03, 0)), g, b.across(g), 0.74 + r() * 0.26, col, 3, light, tone * 0.9);
        }
      }
    }
    b.done();
  }

  // Rounded shrub of large leaves: islands, tubs and the foot of the bamboo.
  function shrub(parent, seed, x, y, z, rx, h, { cards = 90, row = 3, columns = [2, 3], size = 0.46, core = true } = {}) {
    const b = patch(parent, seed), { r } = b;
    for (let i = 0; i < cards; i++) {
      const u = 1 - 1.02 * (i + 0.5) / cards, a = i * 2.399963, s = Math.sqrt(Math.max(0, 1 - u * u)), k = 0.86 + r() * 0.2;
      const n = V(Math.cos(a) * s, u, Math.sin(a) * s), at = V(x + n.x * rx * k, y + Math.max(0.06, n.y * h * k), z + n.z * rx * k);
      const light = n.clone().add(V(0, 0.8, 0)).addScaledVector(b.jitter(1), 0.5).normalize(), f = n.clone().addScaledVector(b.jitter(1), 1.2).normalize();
      b.card(at, f, b.across(f), size * (0.8 + r() * 0.4), columns[i % columns.length], row, light, (0.55 + 0.5 * Math.max(0, u)) * (0.78 + r() * 0.45));
    }
    b.done();
    if (core) {
      const m = new T.Mesh(new T.SphereGeometry(1, 14, 8, 0, TAU, 0, Math.PI / 2), soilMat);
      m.position.set(x, y, z); m.scale.set(rx * 0.76, h * 0.74, rx * 0.76); parent.add(m);
    }
  }
  return { clipped, bamboo, tierTree, shrub, soilMat };
};
