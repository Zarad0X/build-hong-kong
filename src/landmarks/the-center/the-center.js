// The Center (中環中心 · 99 Queen's Road Central, Hong Kong, 1998)
// Designed by Dennis Lau & Ng Chun Man Architects & Engineers (DLN).
// 73-storey, 346 m all-steel skyscraper (no reinforced concrete core), plan formed by two 45-deg rotated
// 42.7 m squares (OSM way/148228888, heading 33.55 deg so +Z faces Queen's Road Central plaza).
// Distant "map" stays lightweight (< 20k tris, < 35 draw calls, ZERO close/ dependencies);
// mapExterior & viewer mount all 5 Blender 5.2.6 sculpted assets, interior lobby, signage & night LEDs via close/details.js.
window.buildTheCenter = function(detail) {
  const T = window.THREE;
  const root = new T.Group();
  root.name = "the-center_root";
  const hk = window.makeHKFinishes(root, detail);
  const far = detail === "map";
  const atlas = detail === "mapExterior";

  const tower = new T.Group(); tower.name = "the-center_tower";
  const podium = new T.Group(); podium.name = "the-center_podium";
  const ground = new T.Group(); ground.name = "the-center_ground";
  const nightGroup = new T.Group(); nightGroup.name = "the-center_night_lights";
  nightGroup.visible = false;
  root.add(tower, podium, ground, nightGroup);

  // Core architectural dimensions (verified from OSM way/148228888, LandsD Z19 aerial, & Wikimedia photos)
  const HS = 21.35;       // Square B half-width (42.70 m x 42.70 m main steel tube)
  const TIP = 30.19;      // Square A 45-deg rotated diamond tip radius (21.35 * sqrt(2))
  const WING = 8.84;      // Protruding triangle half-width & outward projection (30.19 - 21.35)
  const Y_POD = 19.6;     // Top of G/F-5/F stainless mega-colonnade & X/K-brace podium
  const Y_CORB0 = 21.0;   // Apex of 45-deg inverted glass corbel pyramid (flush with lower louver belt)
  const Y_CORB1 = 30.0;   // Base of vertical protruding Square A triangular bays (flush with upper louver belt)
  const Y_B1_0 = 114.0, Y_B1_1 = 122.5;   // Mid-tower champagne-pewter mechanical/refuge louver belt (verified ref_00/02/04!)
  const Y_B2_0 = 232.0, Y_B2_1 = 239.5;   // Upper champagne-pewter mechanical louver belt (3 floors below Square A caps!)
  const Y_SQ_A_TOP = 250.0; // Top of Square A vertical shafts
  const Y_CAP_TOP = 258.6;  // Peak of Square A 45-deg sloping glass hipped roof caps
  const Y_SHAFT_TOP = 266.0;// Top main cornice of Square B vertical shaft
  const Y_ROOF_PIT = 292.0; // Base of 54.0 m steel lattice spire mast (CTBUH 292 m roof -> 346.0 m tip!)

  // =========================================================================
  // PROCEDURAL METRIC TEXTURES (close/viewer only; far uses matched base colors)
  // =========================================================================
  function makeCurtainTex() {
    if (far) return null;
    const t = hk.canvas(512, 512, (c, w, h) => {
      // 8 storeys vertically (64px/floor -> 3.70m), 8 glass bays horizontally (64px/bay -> 1.56m)
      // Alternating deep reflective blue-teal vision glass & crisp light silver-grey spandrel stripes (ref_00.jpg!)
      const rng = hk.rng(1998);
      c.fillStyle = "#5f8296";
      c.fillRect(0, 0, w, h);
      for (let fy = 0; fy < 8; fy++) {
        const y0 = fy * 64;
        // Crisp light brushed silver-blue horizontal spandrel band (high contrast striping like ref_00.jpg)
        const spGrad = c.createLinearGradient(0, y0, 0, y0 + 23);
        spGrad.addColorStop(0, "#c4d2da");
        spGrad.addColorStop(0.55, "#acbec9");
        spGrad.addColorStop(1, "#98adba");
        c.fillStyle = spGrad;
        c.fillRect(0, y0, w, 23);
        // Even light silver-blue vision glass (2024-2025 photographs: a uniform, pale reflective skin;
        // only a faint pane-to-pane tone difference, no blotches)
        for (let bx = 0; bx < 8; bx++) {
          const x0 = bx * 64;
          const v = rng();
          c.fillStyle = v < 0.33 ? "#5f8296" : v < 0.66 ? "#64889c" : "#6a8ea1";
          c.fillRect(x0 + 2, y0 + 24, 60, 38);
        }
        // Bright silver stainless transom bar separating vision glass & spandrel
        c.fillStyle = "#dde6ea";
        c.fillRect(0, y0 + 22, w, 3);
        c.fillStyle = "#1a2d38";
        c.fillRect(0, y0 + 62, w, 2);
      }
      // Crisp vertical stainless glazing mullions
      for (let bx = 0; bx < 8; bx++) {
        c.fillStyle = "rgba(210, 224, 230, 0.78)";
        c.fillRect(bx * 64, 0, 3, h);
        c.fillStyle = "rgba(22, 36, 44, 0.50)";
        c.fillRect(bx * 64 + 3, 0, 1, h);
      }
    });
    t.wrapS = t.wrapT = T.RepeatWrapping;
    return t;
  }

  function makeLouverTex() {
    if (far) return null;
    const t = hk.canvas(256, 256, (c, w, h) => {
      // Cool grey-bronze metal intake louvres on the two podium belts (2022-08 and 2024-11 photographs:
      // dark pewter blades with a faint bronze cast, catching a pale line of sky on each lip)
      c.fillStyle = "#565a5e";
      c.fillRect(0, 0, w, h);
      for (let y = 0; y < h; y += 8) {
        c.fillStyle = "#a4a9ae";
        c.fillRect(0, y, w, 2);
        c.fillStyle = "#73787d";
        c.fillRect(0, y + 2, w, 2);
        c.fillStyle = "#404448";
        c.fillRect(0, y + 4, w, 4);
      }
      c.fillStyle = "rgba(150, 148, 146, 0.55)";
      for (let x = 0; x < w; x += 64) c.fillRect(x, 0, 3, h);
    });
    t.wrapS = t.wrapT = T.RepeatWrapping;
    return t;
  }

  function makeShaftLouverTex() {
    if (far) return null;
    const t = hk.canvas(256, 256, (c, w, h) => {
      // Pale champagne-silver brushed aluminum louvers for the 2 mid/upper shaft belts (lighter than glass in ref_00.jpg!)
      c.fillStyle = "#d9d3c8";
      c.fillRect(0, 0, w, h);
      for (let y = 0; y < h; y += 8) {
        c.fillStyle = "#efeae0";
        c.fillRect(0, y, w, 3);
        c.fillStyle = "#cfc8bc";
        c.fillRect(0, y + 3, w, 2);
        c.fillStyle = "#a39c90";
        c.fillRect(0, y + 5, w, 3);
      }
      c.fillStyle = "rgba(235, 232, 226, 0.65)";
      for (let x = 0; x < w; x += 64) c.fillRect(x, 0, 3, h);
    });
    t.wrapS = t.wrapT = T.RepeatWrapping;
    return t;
  }

  function makeDimpledSteelTex() {
    if (far) return null;
    const t = hk.canvas(256, 256, (c, w, h) => {
      // Mirror-polished perforated stainless cladding of the mega-columns (2022-01 photograph of the
      // Queen's Road entrance): bright panels, each with a grid of round pressed dimples that catch
      // a dark rim and a bright centre, and fine panel joints.
      c.fillStyle = "#e4e9ec";
      c.fillRect(0, 0, w, h);
      const g = c.createLinearGradient(0, 0, w, 0);
      g.addColorStop(0, "rgba(120,132,140,0.16)");
      g.addColorStop(0.35, "rgba(255,255,255,0.10)");
      g.addColorStop(0.7, "rgba(140,150,158,0.12)");
      g.addColorStop(1, "rgba(255,255,255,0.08)");
      c.fillStyle = g;
      c.fillRect(0, 0, w, h);
      c.strokeStyle = "rgba(70, 80, 88, 0.55)";
      c.lineWidth = 2;
      c.strokeRect(1, 1, w - 2, h / 2 - 2);
      c.strokeRect(1, h / 2 + 1, w - 2, h / 2 - 2);
      for (let y = 12; y < h; y += 16) {
        if (Math.abs(y - h / 2) < 6) continue;
        for (let x = 12; x < w; x += 16) {
          c.fillStyle = "rgba(78, 88, 96, 0.55)";
          c.beginPath(); c.arc(x, y, 3.6, 0, Math.PI * 2); c.fill();
          c.fillStyle = "rgba(255, 255, 255, 0.85)";
          c.beginPath(); c.arc(x - 0.8, y - 0.8, 1.6, 0, Math.PI * 2); c.fill();
        }
      }
    });
    t.wrapS = t.wrapT = T.RepeatWrapping;
    return t;
  }

  function makeCrownSlopeTex() {
    if (far) return null;
    const t = hk.canvas(256, 256, (c, w, h) => {
      // Deep reflective blue-teal crown glazing with crisp silver horizontal light-channel ribs (crop_crown.jpg!)
      c.fillStyle = "#1b3647";
      c.fillRect(0, 0, w, h);
      const bands = 5;
      const step = h / bands;
      for (let i = 0; i < bands; i++) {
        const y = i * step;
        c.fillStyle = "#dce7ee";
        c.fillRect(0, y, w, 8);
        c.fillStyle = "#274c62";
        c.fillRect(0, y + 8, w, step - 12);
        c.fillStyle = "#122633";
        c.fillRect(0, y + step - 4, w, 4);
      }
      c.fillStyle = "rgba(190, 210, 222, 0.52)";
      for (let x = 0; x < w; x += 32) c.fillRect(x, 0, 2, h);
    });
    t.wrapS = t.wrapT = T.RepeatWrapping;
    return t;
  }

  function makePlazaTex() {
    if (far) return null;
    const t = hk.canvas(512, 512, (c, w, h) => {
      // Queen's Road Central plaza: mid-grey flamed granite in large slabs (2014-09 and 2015-06
      // photographs), each slab a little different, speckled, with dark joints.
      c.fillStyle = "#5c5f61";
      c.fillRect(0, 0, w, h);
      const rng = hk.rng(99);
      for (let y = 0; y < h; y += 64) {
        for (let x = 0; x < w; x += 128) {
          const off = (y / 64) % 2 ? 64 : 0;
          const d = Math.floor((rng() - 0.5) * 22);
          c.fillStyle = `rgb(${142 + d},${145 + d},${147 + d})`;
          c.fillRect((x + off) % w + 1, y + 1, 126, 62);
          if ((x + off) % w + 128 > w) c.fillRect(0, y + 1, ((x + off) % w + 127) - w, 62);
        }
      }
      for (let i = 0; i < 9000; i++) {
        const k = rng() < 0.5 ? 70 + rng() * 40 : 175 + rng() * 50;
        c.fillStyle = `rgba(${k},${k},${k + 3},0.5)`;
        c.fillRect(rng() * w, rng() * h, 1.4, 1.4);
      }
    });
    t.wrapS = t.wrapT = T.RepeatWrapping;
    t.repeat.set(1 / 4.8, 1 / 4.8); // 1.2 m x 0.6 m slabs (shape UVs are in metres)
    return t;
  }

  // A painted street panorama (sky, the Central skyline, a grey street) that polished stainless,
  // bronze, water and the lobby's polished stone reflect. Viewer only: the map's close exterior
  // relies on the satin shader, so zooming in on the map does not build an environment cube.
  let envTex = null;
  function env(intensity) {
    if (far || atlas) return {};
    envTex ??= hk.canvas(1024, 512, (c, w, h) => {
      const g = c.createLinearGradient(0, 0, 0, h);
      g.addColorStop(0, "#8fb2cc"); g.addColorStop(0.36, "#d8e3e8"); g.addColorStop(0.5, "#eef0ec");
      g.addColorStop(0.52, "#8c9294"); g.addColorStop(1, "#5d6062");
      c.fillStyle = g; c.fillRect(0, 0, w, h);
      const r = hk.rng(5099);
      for (let x = 0; x < w;) {
        const bw = 14 + r() * 46, top = h * (0.2 + r() * 0.26), k = 90 + r() * 90;
        c.fillStyle = `rgb(${k * 0.86},${k * 0.95},${k})`;
        c.fillRect(x, top, bw, h * 0.5 - top);
        c.fillStyle = "rgba(230,238,242,0.18)";
        for (let y = top + 3; y < h * 0.5; y += 5) c.fillRect(x + 1, y, bw - 2, 1);
        x += bw + 2;
      }
    });
    envTex.mapping = T.EquirectangularReflectionMapping;
    return { envMap: envTex, envMapIntensity: intensity };
  }

  // =========================================================================
  // MATERIALS
  // =========================================================================
  const curtainTex = makeCurtainTex();
  const louverTex = makeLouverTex();
  const shaftLouverTex = makeShaftLouverTex();
  const dimpledTex = makeDimpledSteelTex();
  const crownSlopeTex = makeCrownSlopeTex();
  const plazaTex = makePlazaTex();

  const curtainMat = new T.MeshStandardMaterial({
    color: far ? 0x5c8096 : 0xcadce6,
    map: curtainTex,
    roughness: 0.20,
    metalness: 0.34,
  });
  hk.glass("tc_curtain", curtainMat, 0.36, 346, 3.7);

  const bayCurtainMat = new T.MeshStandardMaterial({
    color: far ? 0x7095ab : 0xd8e8f0,
    map: curtainTex,
    roughness: 0.18,
    metalness: 0.36,
  });
  hk.glass("tc_bay_curtain", bayCurtainMat, 0.34, 346, 3.7);

  const crownGlassMat = new T.MeshStandardMaterial({
    color: far ? 0x2e5063 : 0xa5c3d4,
    map: crownSlopeTex,
    roughness: 0.18,
    metalness: 0.38,
  });
  hk.glass("tc_crown_glass", crownGlassMat, 0.34, 346, 2.2);

  const crownDrumGlassMat = new T.MeshStandardMaterial({
    color: 0x254457,
    roughness: 0.16,
    metalness: 0.34,
  });
  hk.glass("tc_crown_drum", crownDrumGlassMat, 0.34, 346, 2.0);

  const louverMat = new T.MeshStandardMaterial({
    color: far ? 0x66686a : 0xbfc4c8,
    map: louverTex,
    roughness: 0.42,
    metalness: 0.3,
  });
  hk.satin(louverMat, 0.24);

  // Lighter brushed champagne-silver louver belt for the two mid/upper shaft mechanical belts (ref_00.jpg!)
  const shaftLouverMat = new T.MeshStandardMaterial({
    color: far ? 0xd0c9be : 0xf2eee6,
    map: shaftLouverTex,
    roughness: 0.36,
    metalness: 0.32,
  });
  hk.satin(shaftLouverMat, 0.30);

  // Polished stainless (K-braces, rods, trims). The 2022 and 2024 photographs show a pale silver,
  // not the blue-grey of painted steel. In the viewer it reflects a painted street panorama.
  const steelMat = new T.MeshStandardMaterial({
    color: 0xe2e7ea,
    roughness: 0.22,
    metalness: 0.55,
    ...env(0.9),
  });
  hk.satin(steelMat, 0.46);

  const dimpledSteelMat = new T.MeshStandardMaterial({
    color: far ? 0xc9d0d4 : 0xf0f3f5,
    map: dimpledTex,
    roughness: 0.16,
    metalness: 0.5,
    ...env(1.0),
  });
  hk.satin(dimpledSteelMat, 0.5);

  const spireMat = new T.MeshStandardMaterial({
    color: 0xe6ebef,
    roughness: 0.34,
    metalness: 0.52,
  });
  hk.satin(spireMat, 0.30);

  const darkTrimMat = new T.MeshStandardMaterial({
    color: 0x3a434a,
    roughness: 0.48,
    metalness: 0.45,
  });

  // The inverted corbels are dark from below (2022-08 photograph): smoked glass over a shadowed
  // stepped soffit, so the Blender ribs read as dark steps rather than a pale crystal.
  const corbelGlassMat = new T.MeshStandardMaterial({
    color: far ? 0x26323a : 0x46525b,
    ...env(0.8),
    roughness: 0.18,
    metalness: 0.5,
  });
  // Registered under its facade name in every tier: the map swaps the distant corbels to this
  // material by name when the close exterior loads.
  hk.glass("tc_corbel", corbelGlassMat, 0.34, 40, 1.5);
  if (!far) {
    // Close: replaces the glass shader. The soffit steps every storey (1.125 m on the Blender corbel). Each step shows a pale
    // steel nosing that catches the plaza light, over a shadowed riser of smoked glass.
    hk.shader(corbelGlassMat, "tc-corbel-steps-v1", `
      float f = fract((hkPos.y - 21.0) / 1.125);
      float lip = smoothstep(.0, .05, f) * (1. - smoothstep(.1, .16, f));
      float shade = mix(.86, 1.1, smoothstep(.15, .95, f));
      outgoingLight = outgoingLight * shade + vec3(.42, .45, .48) * lip * .3;
    `);
  }

  const lobbyGlassMat = new T.MeshStandardMaterial({
    color: far ? 0x6d8590 : 0xd5dde0,
    roughness: 0.06,
    metalness: 0.1,
    transparent: !far,
    opacity: far ? 1.0 : 0.16,
    depthWrite: far,
    side: T.DoubleSide,
  });
  hk.glass("tc_lobby_glass", lobbyGlassMat, 0.18, 22, 2.4);

  const rotundaGlassMat = new T.MeshStandardMaterial({
    color: far ? 0x7b939c : 0xd8e0e2,
    roughness: 0.06,
    metalness: 0.1,
    transparent: !far,
    opacity: far ? 1.0 : 0.18,
    depthWrite: far,
    side: T.DoubleSide,
  });
  hk.glass("tc_rotunda_glass", rotundaGlassMat, 0.16, 12, 2.0);

  const plazaMat = new T.MeshStandardMaterial({
    color: far ? 0x8e9194 : 0xffffff,
    map: plazaTex,
    roughness: 0.78,
    metalness: 0.04,
  });

  const darkGraniteMat = new T.MeshStandardMaterial({
    color: 0x384042,
    roughness: 0.52,
    metalness: 0.14,
  });
  hk.masonry(darkGraniteMat, 1.2, 0.6, 1);

  const lightGraniteMat = new T.MeshStandardMaterial({
    color: 0xc9ccc8,
    roughness: 0.72,
    metalness: 0.04,
  });
  hk.masonry(lightGraniteMat, 1.4, 0.7, 1);

  const waterMat = new T.MeshStandardMaterial({
    color: 0x26595b,
    roughness: 0.08,
    metalness: 0.35,
  });

  const lawnMat = new T.MeshStandardMaterial({ color: 0x567f3a, roughness: 0.90 });
  const bushMat = new T.MeshStandardMaterial({ color: 0x3a642e, roughness: 0.86 });
  const dayGlassMats = [curtainMat, bayCurtainMat, crownGlassMat, crownDrumGlassMat, corbelGlassMat, lobbyGlassMat, rotundaGlassMat];

  // =========================================================================
  // HELPER: UV-SCALED BOX & EXTRUDED FRUSTUM / HIPPED PYRAMID GEOMETRY
  // =========================================================================
  function uvBox(w, h, d, uScale, vScale) {
    const g = new T.BoxGeometry(w, h, d);
    const uv = g.attributes.uv;
    const norm = g.attributes.normal;
    const pos = g.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const nx = Math.abs(norm.getX(i)), ny = Math.abs(norm.getY(i));
      const x = pos.getX(i), y = pos.getY(i), z = pos.getZ(i);
      if (ny > 0.5) {
        uv.setXY(i, x / uScale, z / uScale);
      } else if (nx > 0.5) {
        uv.setXY(i, z / uScale, y / vScale);
      } else {
        uv.setXY(i, x / uScale, y / vScale);
      }
    }
    uv.needsUpdate = true;
    return g;
  }

  // Create a 4-sided truncated square pyramid frustum (half-width r0 at y=0 to r1 at y=h) with metric UVs
  function makeFrustum(r0, r1, h, uRepeat = 3.0, vRepeat = 1.0) {
    const pos = [], uv = [], idx = [];
    const c0 = [[-r0, 0, r0], [r0, 0, r0], [r0, 0, -r0], [-r0, 0, -r0]];
    const c1 = [[-r1, h, r1], [r1, h, r1], [r1, h, -r1], [-r1, h, -r1]];
    for (let s = 0; s < 4; s++) {
      const sn = (s + 1) % 4;
      const base = pos.length / 3;
      pos.push(...c0[s], ...c0[sn], ...c1[sn], ...c1[s]);
      const sideW = r0 * 2;
      const ur = sideW / (uRepeat * 4);
      uv.push(0, 0, ur, 0, ur * (r1 / r0), vRepeat, 0, vRepeat);
      idx.push(base, base + 1, base + 2, base, base + 2, base + 3);
    }
    const g = new T.BufferGeometry();
    g.setAttribute("position", new T.Float32BufferAttribute(pos, 3));
    g.setAttribute("uv", new T.Float32BufferAttribute(uv, 2));
    g.setIndex(idx);
    g.computeVertexNormals();
    return g;
  }

  // Create one protruding 45-deg triangular prism segment (facing +Z, apex at z = +WING, base at z = 0, x in [-WING..+WING])
  function makeTriBayGeo(h, uTile = 12.5, vTile = 29.6) {
    const pos = [], uv = [], idx = [];
    // Left angled face: (-WING, 0, 0) -> (0, 0, WING) -> (0, h, WING) -> (-WING, h, 0)
    // Right angled face: (0, 0, WING) -> (+WING, 0, 0) -> (+WING, h, 0) -> (0, h, WING)
    const faceLen = WING * Math.SQRT2; // 12.50 m
    const uMax = faceLen / uTile;
    const vMax = h / vTile;
    const faces = [
      [[-WING, 0, 0], [0, 0, WING], [0, h, WING], [-WING, h, 0]],
      [[0, 0, WING], [WING, 0, 0], [WING, h, 0], [0, h, WING]],
    ];
    for (const f of faces) {
      const b = pos.length / 3;
      for (const p of f) pos.push(...p);
      uv.push(0, 0, uMax, 0, uMax, vMax, 0, vMax);
      idx.push(b, b + 1, b + 2, b, b + 2, b + 3);
    }
    const g = new T.BufferGeometry();
    g.setAttribute("position", new T.Float32BufferAttribute(pos, 3));
    g.setAttribute("uv", new T.Float32BufferAttribute(uv, 2));
    g.setIndex(idx);
    g.computeVertexNormals();
    return g;
  }

  // Create one 45-deg hipped triangular glass cap (base z=0..WING, x=-WING..+WING, rising to ridge apex at (0, h, 0)!)
  function makeTriCapGeo(h, inverted = false) {
    const pos = [], uv = [], idx = [];
    // Left facet: (-WING, 0, 0), (0, 0, WING), (0, h, 0)
    // Right facet: (0, 0, WING), (WING, 0, 0), (0, h, 0)
    const yBase = inverted ? h : 0;
    const yTip = inverted ? 0 : h;
    if (!inverted) {
      pos.push(-WING, yBase, 0,  0, yBase, WING,  0, yTip, 0);
      uv.push(0, 0, 1, 0, 0.5, 1);
      idx.push(0, 1, 2);
      pos.push(0, yBase, WING,  WING, yBase, 0,  0, yTip, 0);
      uv.push(0, 0, 1, 0, 0.5, 1);
      idx.push(3, 4, 5);
    } else {
      pos.push(-WING, yBase, 0,  0, yTip, 0,  0, yBase, WING);
      uv.push(0, 1, 0.5, 0, 1, 1);
      idx.push(0, 1, 2);
      pos.push(0, yBase, WING,  0, yTip, 0,  WING, yBase, 0);
      uv.push(0, 1, 0.5, 0, 1, 1);
      idx.push(3, 4, 5);
    }
    const g = new T.BufferGeometry();
    g.setAttribute("position", new T.Float32BufferAttribute(pos, 3));
    g.setAttribute("uv", new T.Float32BufferAttribute(uv, 2));
    g.setIndex(idx);
    g.computeVertexNormals();
    return g;
  }

  // =========================================================================
  // 1. MAIN TOWER SHAFT — SQUARE B (42.7 x 42.7 m, y = 19.6 .. 266.0 m)
  // Verified from ref_00_ruler.jpg, ref_02.jpg, ref_04.jpg: base double transfer louvers + 2 shaft belts!
  // =========================================================================
  const sqBSegments = [
    [Y_POD,    21.0, curtainMat,     12.5, 29.6],
    [21.0,     24.0, louverMat,       6.0,  3.2], // Lower podium mechanical louver band (corbel tip meets y=21.0!)
    [24.0,     27.5, curtainMat,     12.5, 29.6], // Transfer glazed band flanking widening corbel
    [27.5,     30.2, louverMat,       6.0,  3.2], // Upper podium mechanical louver band (corbel top meets y=30.0!)
    [30.2,   Y_B1_0, curtainMat,     12.5, 29.6], // Lower unbroken office shaft (~23 storeys)
    [Y_B1_0, Y_B1_1, shaftLouverMat,  6.0,  3.6], // Mid-tower champagne mechanical/refuge belt (114-122.5 m)
    [Y_B1_1, Y_B2_0, curtainMat,     12.5, 29.6], // Long unbroken upper-mid office shaft (~29 storeys!)
    [Y_B2_0, Y_B2_1, shaftLouverMat,  6.0,  3.4], // Upper champagne mechanical belt (232-239.5 m, 3 floors below caps!)
    [Y_B2_1, Y_SHAFT_TOP, curtainMat, 12.5, 29.6],// Top shaft rising past Square A caps to main cornice 266 m!
  ];
  for (const [y0, y1, mat, us, vs] of sqBSegments) {
    const h = y1 - y0;
    const m = new T.Mesh(uvBox(HS * 2, h, HS * 2, us, vs), mat);
    m.position.y = y0 + h * 0.5;
    m.castShadow = m.receiveShadow = true;
    tower.add(m);
  }
  // Crisp stainless horizontal cornice bands framing the mechanical belts & main shaft top
  const corniceYs = [Y_POD, 21.0, 24.0, 27.5, 30.2, Y_B1_0, Y_B1_1, Y_B2_0, Y_B2_1, Y_SHAFT_TOP];
  const sqCorniceGeo = new T.BoxGeometry(HS * 2 + 0.52, 0.42, HS * 2 + 0.52);
  const sqCorniceInst = new T.InstancedMesh(sqCorniceGeo, steelMat, corniceYs.length);
  const _d = new T.Object3D();
  corniceYs.forEach((cy, i) => {
    _d.position.set(0, cy, 0);
    _d.rotation.set(0, 0, 0);
    _d.scale.set(1, cy === Y_SHAFT_TOP ? 1.7 : 1, 1);
    _d.updateMatrix();
    sqCorniceInst.setMatrixAt(i, _d.matrix);
  });
  sqCorniceInst.instanceMatrix.needsUpdate = true;
  tower.add(sqCorniceInst);

  // Corner vertical stainless trim ribs on all 4 corners of Square B (y = 19.6 .. 266.0 m)
  const sqCornerGeo = new T.BoxGeometry(0.56, Y_SHAFT_TOP - Y_POD, 0.56);
  const sqCornerInst = new T.InstancedMesh(sqCornerGeo, steelMat, 4);
  let ci = 0;
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
    _d.position.set(sx * (HS + 0.05), (Y_POD + Y_SHAFT_TOP) * 0.5, sz * (HS + 0.05));
    _d.rotation.set(0, 0, 0);
    _d.scale.set(1, 1, 1);
    _d.updateMatrix();
    sqCornerInst.setMatrixAt(ci++, _d.matrix);
  }
  sqCornerInst.instanceMatrix.needsUpdate = true;
  tower.add(sqCornerInst);

  // =========================================================================
  // 2. FOUR PROTRUDING 45-DEG DIAMOND BAYS — SQUARE A (y = 21.0 .. 258.6 m)
  // Mount symmetrically on +Z (QRC), +X (Jubilee), -Z (Des Voeux), -X (Wing On)
  // =========================================================================
  const baySegs = [
    [Y_CORB1, Y_B1_0,     bayCurtainMat,  12.5, 29.6],
    [Y_B1_0,  Y_B1_1,     shaftLouverMat,  6.0,  3.6],
    [Y_B1_1,  Y_B2_0,     bayCurtainMat,  12.5, 29.6],
    [Y_B2_0,  Y_B2_1,     shaftLouverMat,  6.0,  3.4],
    [Y_B2_1,  Y_SQ_A_TOP, bayCurtainMat,  12.5, 29.6],
  ];
  const bayAngles = [0, Math.PI * 0.5, Math.PI, -Math.PI * 0.5];

  for (const [y0, y1, mat, us, vs] of baySegs) {
    const geo = makeTriBayGeo(y1 - y0, us, vs);
    const inst = new T.InstancedMesh(geo, mat, 4);
    bayAngles.forEach((ang, k) => {
      _d.position.set(Math.sin(ang) * HS, y0, Math.cos(ang) * HS);
      _d.rotation.set(0, ang, 0);
      _d.scale.set(1, 1, 1);
      _d.updateMatrix();
      inst.setMatrixAt(k, _d.matrix);
    });
    inst.instanceMatrix.needsUpdate = true;
    inst.castShadow = inst.receiveShadow = true;
    tower.add(inst);
  }

  // 45-deg sloping glass hipped roof caps topping all 4 protruding Square A bays (y = 247.0 .. 255.8 m)
  const capGeo = makeTriCapGeo(Y_CAP_TOP - Y_SQ_A_TOP, false);
  const capInst = new T.InstancedMesh(capGeo, crownGlassMat, 4);
  bayAngles.forEach((ang, k) => {
    _d.position.set(Math.sin(ang) * HS, Y_SQ_A_TOP, Math.cos(ang) * HS);
    _d.rotation.set(0, ang, 0);
    _d.scale.set(1, 1, 1);
    _d.updateMatrix();
    capInst.setMatrixAt(k, _d.matrix);
  });
  capInst.instanceMatrix.needsUpdate = true;
  capInst.castShadow = capInst.receiveShadow = true;
  tower.add(capInst);

  // Vertical sharp nose spine & cornice ribs on the 4 protruding bays
  const noseGeo = new T.BoxGeometry(0.42, Y_SQ_A_TOP - Y_CORB1, 0.42);
  const noseInst = new T.InstancedMesh(noseGeo, steelMat, 4);
  bayAngles.forEach((ang, k) => {
    _d.position.set(Math.sin(ang) * (TIP + 0.04), (Y_CORB1 + Y_SQ_A_TOP) * 0.5, Math.cos(ang) * (TIP + 0.04));
    _d.rotation.set(0, ang + Math.PI * 0.25, 0);
    _d.scale.set(1, 1, 1);
    _d.updateMatrix();
    noseInst.setMatrixAt(k, _d.matrix);
  });
  noseInst.instanceMatrix.needsUpdate = true;
  tower.add(noseInst);

  // Far-tier ONLY simplified inverted corbels (close tiers swap in Blender sculpted theCenterCorbelPyramid x 4!)
  if (far) {
    const farCorbGeo = makeTriCapGeo(Y_CORB1 - Y_CORB0, true);
    const farCorbInst = new T.InstancedMesh(farCorbGeo, corbelGlassMat, 4);
    bayAngles.forEach((ang, k) => {
      _d.position.set(Math.sin(ang) * HS, Y_CORB0, Math.cos(ang) * HS);
      _d.rotation.set(0, ang, 0);
      _d.scale.set(1, 1, 1);
      _d.updateMatrix();
      farCorbInst.setMatrixAt(k, _d.matrix);
    });
    farCorbInst.instanceMatrix.needsUpdate = true;
    tower.add(farCorbInst);
  }

  // =========================================================================
  // 3. ICONIC 3-TIER STEPPED PYRAMIDAL CROWN (y = 266.0 .. 292.0 m, exact CTBUH 292 m roof!)
  // =========================================================================
  // Tier 1 sloping bevel (266.0 -> 272.2 m: HS 21.35 -> 16.2 m)
  const crT1 = new T.Mesh(makeFrustum(HS, 16.2, 6.2, 2.2, 1.0), crownGlassMat);
  crT1.position.y = 266.0;
  crT1.castShadow = crT1.receiveShadow = true;
  tower.add(crT1);

  // Tier 1 vertical dark glass drum + horizontal stainless lip (272.2 -> 275.8 m)
  const crD1 = new T.Mesh(uvBox(32.4, 3.6, 32.4, 8.0, 3.6), crownDrumGlassMat);
  crD1.position.y = 274.0;
  tower.add(crD1);
  const crLip1 = new T.Mesh(new T.BoxGeometry(33.2, 0.52, 33.2), steelMat);
  crLip1.position.y = 275.8;
  tower.add(crLip1);

  // Tier 2 sloping bevel (275.8 -> 280.6 m: 16.2 -> 12.8 m)
  const crT2 = new T.Mesh(makeFrustum(16.2, 12.8, 4.8, 2.0, 0.85), crownGlassMat);
  crT2.position.y = 275.8;
  tower.add(crT2);

  // Tier 3 crisp vertical mullioned penthouse glass drum (280.6 -> 285.8 m, crop_spire.jpg!)
  const crD2 = new T.Mesh(uvBox(25.6, 5.2, 25.6, 6.4, 5.2), crownDrumGlassMat);
  crD2.position.y = 283.2;
  tower.add(crD2);
  if (!far) {
    // 10 crisp silver vertical mullions around each side of the top penthouse drum (crop_spire.jpg!)
    const mullGeo = new T.BoxGeometry(0.22, 5.2, 0.28);
    const mullInst = new T.InstancedMesh(mullGeo, steelMat, 44);
    let mi = 0;
    for (let s = 0; s < 4; s++) {
      const ang = s * Math.PI * 0.5;
      for (let j = -5; j <= 5; j++) {
        const u = j * 2.52;
        _d.position.set(Math.cos(ang) * u + Math.sin(ang) * 12.85, 283.2, -Math.sin(ang) * u + Math.cos(ang) * 12.85);
        _d.rotation.set(0, ang, 0);
        _d.scale.set(1, 1, 1);
        _d.updateMatrix();
        mullInst.setMatrixAt(mi++, _d.matrix);
      }
    }
    mullInst.instanceMatrix.needsUpdate = true;
    tower.add(mullInst);
  }
  const crLip2 = new T.Mesh(new T.BoxGeometry(26.4, 0.52, 26.4), steelMat);
  crLip2.position.y = 285.8;
  tower.add(crLip2);

  // Tier 3 uppermost sloping glass cap (285.8 -> 292.2 m: 12.8 -> 7.2 m) around recessed mechanical pit
  const crT3 = new T.Mesh(makeFrustum(12.8, 7.2, 6.4, 1.8, 1.0), crownGlassMat);
  crT3.position.y = 285.8;
  tower.add(crT3);

  // Top parapet curb framing the recessed mechanical roof pit at 292.0 m (LandsD Z19 aerial!)
  const roofPitDeck = new T.Mesh(new T.BoxGeometry(14.6, 0.6, 14.6), darkTrimMat);
  roofPitDeck.position.y = 291.8;
  tower.add(roofPitDeck);
  for (const s of [-1, 1]) {
    const pA = new T.Mesh(new T.BoxGeometry(15.0, 0.8, 0.65), steelMat);
    pA.position.set(0, 292.4, s * 7.2);
    const pB = new T.Mesh(new T.BoxGeometry(0.65, 0.8, 15.0), steelMat);
    pB.position.set(s * 7.2, 292.4, 0);
    tower.add(pA, pB);
  }

  // Far-tier ONLY simplified steel spire (292.0 -> 346.0 m; close tiers swap in Blender theCenterSpireMast!)
  if (far) {
    const fBase = new T.Mesh(new T.ConeGeometry(7.2, 7.8, 4), spireMat);
    fBase.position.y = Y_ROOF_PIT + 3.9;
    const fShaft = new T.Mesh(new T.CylinderGeometry(0.6, 1.9, 26.2, 8), spireMat);
    fShaft.position.y = Y_ROOF_PIT + 20.5;
    const fHalo = new T.Mesh(new T.TorusGeometry(2.7, 0.36, 6, 14), spireMat);
    fHalo.rotation.x = Math.PI * 0.5;
    fHalo.position.y = Y_ROOF_PIT + 18.8;
    const fNeedle = new T.Mesh(new T.CylinderGeometry(0.08, 0.55, 21.0, 8), spireMat);
    fNeedle.position.y = Y_ROOF_PIT + 43.5;
    tower.add(fBase, fShaft, fHalo, fNeedle);
  }

  // =========================================================================
  // 4. MONUMENTAL 12-COLUMN STAINLESS MEGA-COLONNADE & PODIUM (y = 0 .. 19.6 m)
  // Verified from crop_podium.jpg, ref_01.jpg, ref_11.jpg:
  // 4 corner mega-columns (+-20.3, +-20.3) + 8 inner flanking columns (+-8.7, +-20.4) = 12 steel box columns!
  // =========================================================================
  const megaCols = [
    [-20.25,  20.25, 2.35, 2.35],
    [ 20.25,  20.25, 2.35, 2.35],
    [ 20.25, -20.25, 2.35, 2.35],
    [-20.25, -20.25, 2.35, 2.35],
    [ -8.70,  20.45, 2.20, 2.00],
    [  8.70,  20.45, 2.20, 2.00],
    [ -8.70, -20.45, 2.20, 2.00],
    [  8.70, -20.45, 2.20, 2.00],
    [ 20.45,  -8.70, 2.00, 2.20],
    [ 20.45,   8.70, 2.00, 2.20],
    [-20.45,  -8.70, 2.00, 2.20],
    [-20.45,   8.70, 2.00, 2.20],
  ];
  const colUnitGeo = uvBox(1.0, Y_POD, 1.0, 2.2, 4.4);
  const colInst = new T.InstancedMesh(colUnitGeo, dimpledSteelMat, megaCols.length);
  megaCols.forEach(([cx, cz, sx, sz], i) => {
    _d.position.set(cx, Y_POD * 0.5, cz);
    _d.rotation.set(0, 0, 0);
    _d.scale.set(sx, 1, sz);
    _d.updateMatrix();
    colInst.setMatrixAt(i, _d.matrix);
  });
  colInst.instanceMatrix.needsUpdate = true;
  colInst.castShadow = colInst.receiveShadow = true;
  podium.add(colInst);

  // Transfer fascia soffit beam wrapping Square B top of podium (y = 19.0 .. 19.8 m)
  const podBeam = new T.Mesh(new T.BoxGeometry(HS * 2 + 0.4, 0.9, HS * 2 + 0.4), steelMat);
  podBeam.position.y = Y_POD - 0.35;
  podium.add(podBeam);

  // Inner structural lift-core dark stainless block (recessed deep inside lobby so spider-glass reads truly deep!)
  const innerCore = new T.Mesh(uvBox(20.0, Y_POD - 0.5, 20.0, 3.0, 4.5), far ? darkTrimMat : dimpledSteelMat);
  innerCore.position.y = (Y_POD - 0.5) * 0.5;
  podium.add(innerCore);

  // Recessed transparent point-fixed spider-glass lobby enclosure on all 4 sides of Square B (y = 0 .. 19.2 m)
  for (let s = 0; s < 4; s++) {
    const ang = s * Math.PI * 0.5;
    // Left & right corner-bay glazing set behind K-braces (z_local = 19.55)
    for (const side of [-1, 1]) {
      const gSide = new T.Mesh(new T.PlaneGeometry(9.6, Y_POD - 0.6), lobbyGlassMat);
      const u = side * 14.5;
      gSide.position.set(Math.cos(ang) * u + Math.sin(ang) * 19.55, (Y_POD - 0.6) * 0.5, -Math.sin(ang) * u + Math.cos(ang) * 19.55);
      gSide.rotation.y = ang;
      podium.add(gSide);
    }
    // Center grand spider-glass curtain wall above recessed entrance portal (y = 6.8 .. 19.2 m, crop_podium.jpg!)
    const gMid = new T.Mesh(new T.PlaneGeometry(15.2, 12.4), lobbyGlassMat);
    gMid.position.set(Math.sin(ang) * 20.2, 13.0, Math.cos(ang) * 20.2);
    gMid.rotation.y = ang;
    podium.add(gMid);

    // Lower recessed grand entrance portal glass wall (set back 3.4 m into the lobby -> real deep entry!)
    // On +Z (Queen's Road Central main entrance) leave double doorway cleanly glazed & recessed at z = +16.8!
    const portalZ = s === 0 ? 16.8 : 18.6;
    const gLow = new T.Mesh(new T.PlaneGeometry(15.2, 5.2), lobbyGlassMat);
    gLow.position.set(Math.sin(ang) * portalZ, 2.6, Math.cos(ang) * portalZ);
    gLow.rotation.y = ang;
    podium.add(gLow);

    // Dark bronze-granite horizontal entrance transom header beam (y = 5.2 .. 6.8 m, crop_podium.jpg!)
    // Close tiers replace the Queen's Road header with the stepped canopy in close/ground-floor.js.
    if (far || s !== 0) {
      const lintel = new T.Mesh(new T.BoxGeometry(15.4, 1.55, s === 0 ? 4.4 : 2.2), darkTrimMat);
      lintel.position.set(Math.sin(ang) * (s === 0 ? 18.8 : 19.6), 6.0, Math.cos(ang) * (s === 0 ? 18.8 : 19.6));
      lintel.rotation.y = ang;
      podium.add(lintel);
    }

    // Far-tier ONLY simplified K-braces (close tiers mount Blender sculpted theCenterPodiumChevron x 8!)
    if (far) {
      for (const side of [-1, 1]) {
        const kb = new T.Mesh(new T.BoxGeometry(9.4, 1.2, 0.8), steelMat);
        const u = side * 14.5;
        kb.position.set(Math.cos(ang) * u + Math.sin(ang) * 20.4, 9.8, -Math.sin(ang) * u + Math.cos(ang) * 20.4);
        kb.rotation.y = ang;
        kb.rotation.z = side * 0.72;
        podium.add(kb);
      }
    }
  }

  // =========================================================================
  // 5. CIRCULAR SPIDER-GLASS ROTUNDA ATRIUM RING (R = 33.2 m, 296-deg arc around W, N, E!)
  // Leaves the Queen's Road Central front (+Z, angles 58..122 deg) cleanly open to the main plaza!
  // =========================================================================
  // Three.js CylinderGeometry theta=0 starts at +Z and sweeps counter-clockwise toward +X.
  // In rotunda_canopy.py: x = R*cos(a), z = R*sin(a), open arc is a in [58..122 deg] (+Z front!).
  // In Three.js CylinderGeometry: x = R*sin(th), z = R*cos(th) -> +Z is th=0, so open arc is th in [-32..+32 deg],
  // meaning solid arc is thStart = 32 deg, thLen = 296 deg!
  const rotStart = (32 * Math.PI) / 180;
  const rotLen = (296 * Math.PI) / 180;
  const rotWall = new T.Mesh(
    new T.CylinderGeometry(33.22, 33.22, 9.5, far ? 24 : 56, 1, true, rotStart, rotLen),
    rotundaGlassMat
  );
  rotWall.position.y = 4.75;
  podium.add(rotWall);

  // Sloped annular spider-glass roof canopy wrapping the 296-deg circular rotunda
  const rotRoofGeo = new T.CylinderGeometry(27.6, 34.4, 1.15, far ? 24 : 56, 1, true, rotStart, rotLen);
  const rotRoof = new T.Mesh(rotRoofGeo, rotundaGlassMat);
  rotRoof.position.y = 10.1;
  podium.add(rotRoof);

  if (far) {
    // Simple outer eaves ring for far map silhouette
    const farRing = new T.Mesh(new T.TorusGeometry(34.2, 0.35, 6, 32, rotLen), steelMat);
    farRing.rotation.x = Math.PI * 0.5;
    farRing.rotation.z = Math.PI * 0.5 - rotStart - rotLen;
    farRing.position.y = 9.55;
    podium.add(farRing);
  }

  // =========================================================================
  // 6. QUEEN'S ROAD CENTRAL PLAZA, CHEUNG FAT GARDEN & WATER POOL (the-center_ground -> scenery!)
  // Tightly fitted to OSM way/148461533 with ZERO overlap into Central Market or Mid-Levels Escalator!
  // =========================================================================
  // Contoured site plaza polygon hugging tower circular base + QRC front plaza (z<=60.5) + Cheung Fat Garden (x>=-41)
  const plazaPts = [
    [-39.5, -24.0], [-24.0, -37.0], [ 24.0, -37.0], [ 37.5, -22.0],
    [ 37.5,  22.0], [ 23.0,  33.0], [ 23.0,  54.0], [ 14.0,  60.5],
    [-12.0,  60.5], [-16.0,  42.0], [-39.5,  31.0],
  ];
  const pShape = new T.Shape();
  pShape.moveTo(plazaPts[0][0], -plazaPts[0][1]);
  for (let i = 1; i < plazaPts.length; i++) pShape.lineTo(plazaPts[i][0], -plazaPts[i][1]);
  pShape.closePath();
  const plazaSlabGeo = new T.ExtrudeGeometry(pShape, { depth: 0.42, bevelEnabled: false });
  plazaSlabGeo.rotateX(-Math.PI * 0.5);
  const plazaMesh = new T.Mesh(plazaSlabGeo, plazaMat);
  plazaMesh.position.y = -0.42;
  plazaMesh.receiveShadow = true;
  ground.add(plazaMesh);

  // Diagonal dark-granite paving accent strips across Queen's Road Central plaza (ref_09.jpg!)
  const stripeGeo = new T.BoxGeometry(28.0, 0.03, 0.55);
  for (let i = 0; i < 6; i++) {
    const st = new T.Mesh(stripeGeo, darkGraniteMat);
    st.position.set(4.5, 0.012, 26.5 + i * 5.6);
    st.rotation.y = (i % 2 === 0 ? 0.16 : -0.10);
    ground.add(st);
  }

  // Pool, plinth, islands and screen for the map; close tiers build them in close/ground-floor.js.
  if (far) {
    // Reflecting Water Pool on east (+X) side of Queen's Road Central plaza (ref_09.jpg & ref_10.jpg!)
    const poolBase = new T.Mesh(new T.BoxGeometry(9.6, 0.42, 13.8), darkGraniteMat);
    poolBase.position.set(15.8, 0.21, 41.2);
    poolBase.receiveShadow = true;
    ground.add(poolBase);
    const poolWater = new T.Mesh(new T.PlaneGeometry(8.6, 12.8), waterMat);
    poolWater.rotation.x = -Math.PI * 0.5;
    poolWater.position.set(15.8, 0.44, 41.2);
    ground.add(poolWater);
    // Semi-circular dark granite pedestal for Samues Leung's bronze oxen sculpture (ref_10.jpg!)
    const oxPlinth = new T.Mesh(new T.CylinderGeometry(2.65, 2.80, 0.72, far ? 12 : 28), darkGraniteMat);
    oxPlinth.position.set(17.6, 0.68, 41.2);
    oxPlinth.scale.set(0.85, 1.0, 1.38);
    oxPlinth.castShadow = oxPlinth.receiveShadow = true;
    ground.add(oxPlinth);
    // Two circular shrub planter islands inside the reflecting pool (ref_10.jpg: textured multi-cluster foliage!)
    for (const [ix, iz, ir] of [[14.0, 38.4, 1.25], [13.6, 44.6, 1.15]]) {
      const rim = new T.Mesh(new T.CylinderGeometry(ir, ir + 0.08, 0.48, 20), lightGraniteMat);
      rim.position.set(ix, 0.48, iz);
      ground.add(rim);
      if (far) {
        const bush = new T.Mesh(new T.DodecahedronGeometry(ir * 0.84, 0), bushMat);
        bush.position.set(ix, 0.85, iz);
        bush.scale.set(1.0, 0.55, 1.0);
        ground.add(bush);
      }
    }
    // Clean architectural granite & stainless screen wall along east side of pool (x = +21.6, NO fake ads!)
    const eastScreen = new T.Mesh(new T.BoxGeometry(0.9, 8.6, 16.5), lightGraniteMat);
    eastScreen.position.set(21.6, 4.3, 41.2);
    eastScreen.castShadow = eastScreen.receiveShadow = true;
    ground.add(eastScreen);
  }

  // Cheung Fat Garden (長發花園, west side of tower, x = -38..-16, z = 4..30, ref_08.jpg!)
  // 4 concentric curved light-granite amphitheater steps opening cleanly toward the SW/QRC plaza!
  for (let st = 0; st < 4; st++) {
    const rad = 11.4 - st * 0.65;
    const stepMesh = new T.Mesh(
      new T.CylinderGeometry(rad, rad + 0.06, 0.24, far ? 16 : 36, 1, false, -Math.PI * 0.15, Math.PI * 1.15),
      lightGraniteMat
    );
    stepMesh.position.set(-28.5, 0.12 + st * 0.24, 18.0);
    stepMesh.receiveShadow = true;
    ground.add(stepMesh);
  }
  const gardenLawn = new T.Mesh(
    new T.CylinderGeometry(8.8, 8.8, 0.14, far ? 14 : 28),
    lawnMat
  );
  gardenLawn.position.set(-28.5, 1.01, 18.0);
  if (far) ground.add(gardenLawn);

  // Five tall silver flagpoles along the west promenade of Queen's Road Central plaza (ref_01.jpg, ref_02.jpg, ref_09.jpg!)
  const fpGeo = new T.CylinderGeometry(0.06, 0.12, 16.8, far ? 6 : 10);
  const fpInst = new T.InstancedMesh(fpGeo, steelMat, 5);
  for (let i = 0; i < 5; i++) {
    _d.position.set(-5.2, 8.4, 36.2 + i * 4.1);
    _d.rotation.set(0, 0, 0);
    _d.scale.set(1, 1, 1);
    _d.updateMatrix();
    fpInst.setMatrixAt(i, _d.matrix);
  }
  fpInst.instanceMatrix.needsUpdate = true;
  ground.add(fpInst);

  // Five verified OSM shade trees along Queen's Road Central plaza edge (exact OSM coordinates from context.json!)
  // Far tier uses compact trunk + dodecahedron; close tiers add lush multi-layered hk.spray canopies in close/details.js!
  const osmTrees = [[-8.7, 35.6], [-8.7, 39.5], [-8.7, 43.5], [-8.6, 47.4], [-8.6, 55.3]];
  const trunkGeo = new T.CylinderGeometry(0.14, 0.24, 3.2, 7);
  const trunkMat = new T.MeshStandardMaterial({ color: 0x56483d, roughness: 0.92 });
  const canopyMat = new T.MeshStandardMaterial({ color: 0x3b682e, roughness: 0.86 });
  const tTrunkInst = new T.InstancedMesh(trunkGeo, trunkMat, osmTrees.length);
  osmTrees.forEach(([tx, tz], i) => {
    _d.position.set(tx, 1.6, tz);
    _d.rotation.set(0, i * 1.1, 0);
    _d.scale.set(1, 1, 1);
    _d.updateMatrix();
    tTrunkInst.setMatrixAt(i, _d.matrix);
  });
  tTrunkInst.instanceMatrix.needsUpdate = true;
  if (far) ground.add(tTrunkInst);
  if (far) {
    const crownTreeGeo = new T.DodecahedronGeometry(2.25, 0);
    const tCrownInst = new T.InstancedMesh(crownTreeGeo, canopyMat, osmTrees.length);
    osmTrees.forEach(([tx, tz], i) => {
      _d.position.set(tx, 4.35, tz);
      _d.rotation.set(0, i * 0.9, 0);
      _d.scale.set(1.0, 0.82, 1.0);
      _d.updateMatrix();
      tCrownInst.setMatrixAt(i, _d.matrix);
    });
    tCrownInst.instanceMatrix.needsUpdate = true;
    ground.add(tCrownInst);
  }

  // =========================================================================
  // 7. LOAD CLOSE-UP & VIEWER BLENDER ASSETS, INTERIOR LOBBY, SIGNAGE & NIGHT LEDS
  // =========================================================================
  if (!far && typeof window.buildTheCenterCloseDetails === "function") {
    window.buildTheCenterCloseDetails({
      T, root, hk, atlas,
      groups: { tower, podium, ground, nightGroup },
      mats: {
        steelMat, dimpledSteelMat, spireMat, corbelGlassMat,
        darkTrimMat, darkGraniteMat, lightGraniteMat, lobbyGlassMat, rotundaGlassMat,
        bushMat, lawnMat, canopyMat, trunkMat, waterMat,
      },
      dims: { HS, TIP, WING, Y_POD, Y_CORB0, Y_CORB1, Y_SQ_A_TOP, Y_CAP_TOP, Y_SHAFT_TOP, Y_ROOF_PIT },
    });
  }
  if (!far && typeof window.buildTheCenterGroundFloor === "function") {
    const gf = { T, hk, env, groups: { podium, ground }, mats: { steelMat, darkGraniteMat, lightGraniteMat } };
    window.buildTheCenterGroundFloor(gf);
    innerCore.material = gf.coreMat;
  }

  hk.finish();

  // =========================================================================
  // 8. VIEWER CAMERAS (8 curated architectural viewpoints; night uses 3-element lightScale array!)
  // =========================================================================
  root.userData.detailViews = {
    orbit: {
      target: [0, 166, 4],
      theta: 0.46, phi: 1.32,
      span: 378, frameWidth: 215,
      mobile: { span: 395, frameWidth: 160 },
      note: "346 米八角星形全鋼摩天大樓全景 · 雙旋轉正方形、倒錐懸挑、階梯塔冠與透空鋼構塔尖",
    },
    podium: {
      target: [0, 19, 21.35],
      theta: 0.14, phi: 1.56,
      distance: 46, fieldOfView: 48,
      note: "皇后大道中 99 號主立面 · 不鏽鋼 K 形斜撐巨柱、拉索玻璃大堂、旗桿陣與懸挑倒錐幕牆",
    },
    corbel: {
      target: [0, 29, 25.0],
      theta: -0.06, phi: 2.02,
      distance: 25, fieldOfView: 54,
      note: "標誌性 45° 懸挑倒金字塔幕牆與雙層青銅百葉機電腰帶仰視",
    },
    crown: {
      target: [0, 290, 0],
      theta: 0.56, phi: 1.24,
      span: 118, frameWidth: 120,
      note: "四角塔斜頂收口、三階退台玻璃塔冠、十字鋼構底座與 54 米透空鋼構塔尖",
    },
    plaza: {
      target: [15.8, 2.0, 41.2],
      theta: -1.16, phi: 1.44,
      distance: 15.5, fieldOfView: 46,
      note: "皇后大道中廣場花崗岩水池與梁巨廷 2012 年《雙牛》鑄銅公共雕塑",
    },
    garden: {
      target: [-26.5, 4.5, 16.5],
      theta: -0.92, phi: 1.38,
      distance: 28, fieldOfView: 48,
      note: "西側長發花園弧形花崗岩台階、圖案花床、卵石帶、矮石牆與密竹，背後為圓形拉索玻璃大堂",
    },
    lobby: {
      target: [0, 2.8, 13.0],
      theta: 0.24, phi: 1.53,
      distance: 21, fieldOfView: 50,
      note: "主入口弧形層疊雨篷與不鏽鋼字、灰綠雲紋石地台、藍燈速通閘、白雲石禮賓台、橢圓燈槽天花與玻璃欄河扶手電梯",
    },
    night: {
      target: [0, 178, 0],
      theta: 0.44, phi: 1.30,
      span: 368, frameWidth: 210,
      mobile: { span: 385, frameWidth: 165 },
      exposure: 0.92,
      lightScale: [0.16, 0.18, 0.24],
      note: "2022 年夜間燈光 · 塔身角窗與階梯塔冠的藍色水平燈帶漸密而上，塔尖通體紫紅",
    },
  };

  root.userData.setPreviewView = function(id) {
    const isNight = id === "night";
    nightGroup.visible = isNight;
    hk.strength.value = isNight ? 0.14 : 1.0;
    for (const m of dayGlassMats) {
      if (m === curtainMat || m === bayCurtainMat) {
        m.emissive.setHex(isNight ? 0x0b1628 : 0x000000);
        m.emissiveIntensity = isNight ? 0.42 : 0.0;
      } else if (m === lobbyGlassMat || m === rotundaGlassMat) {
        m.emissive.setHex(isNight ? 0xffd28c : 0x000000);
        m.emissiveIntensity = isNight ? 0.34 : 0.0;
      } else if (m === crownGlassMat || m === crownDrumGlassMat) {
        m.emissive.setHex(isNight ? 0x160c2a : 0x000000);
        m.emissiveIntensity = isNight ? 0.48 : 0.0;
      }
    }
    spireMat.emissive.setHex(isNight ? 0xb03cff : 0x000000);
    spireMat.emissiveIntensity = isNight ? 0.9 : 0.0;
  };

  return root;
};
