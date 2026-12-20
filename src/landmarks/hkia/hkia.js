// Hong Kong International Airport Terminal 1 (香港國際機場一號客運大樓 · Chek Lap Kok, 1998)
// Designed by Foster + Partners with Ove Arup & Partners (roof) and Mott MacDonald.
// 1:1 OpenStreetMap footprint (way/772085062, ~1.31 km Y-plan) + Sky Bridge (way/765431137) + verified OSM gates/aerobridges.
// Distant "map" stays lightweight (< 40k tris, < 35 draws); mapExterior & viewer load close/ Blender sculpted assets & interiors.
window.buildHkia = function(detail) {
  const T = window.THREE;
  const root = new T.Group();
  root.name = "hkia_root";
  const hk = window.makeHKFinishes(root, detail);
  const far = detail === "map";
  const atlas = detail === "mapExterior";

  const terminal = new T.Group(); terminal.name = "hkia_terminal";
  const skybridge = new T.Group(); skybridge.name = "hkia_skybridge";
  const aerobridges = new T.Group(); aerobridges.name = "hkia_aerobridges";
  const viaduct = new T.Group(); viaduct.name = "hkia_viaduct";
  const apron = new T.Group(); apron.name = "hkia_apron";
  const landscaping = new T.Group(); landscaping.name = "hkia_landscaping";
  const nightGroup = new T.Group(); nightGroup.name = "hkia_night_lights";
  nightGroup.visible = false;
  root.add(terminal, skybridge, aerobridges, viaduct, apron, landscaping, nightGroup);

  // Exact unified 36m barrel-vault grid (3-4-5 Pythagorean 1:6 arch: half-span 18m, rise 6m, radius 30m)
  // Verified against OSM way/772085062 and HK LandsD Z16-Z20 orthophotos.
  const X_BASE = -8.56;
  const SPAN = 36.0;
  const HALF = 18.0;
  const xC = k => X_BASE + k * SPAN;
  const archY = u => {
    const c = Math.max(-HALF, Math.min(HALF, u));
    return Math.sqrt(Math.max(0, 900 - c * c)) - 24.0;
  };

  // =========================================================================
  // PROCEDURAL METRIC TEXTURES (standing-seam silver roof, Foster diagrid soffit,
  // X-braced skylight, curtain wall, terrazzo floor, Cheong Hong Rd viaduct asphalt)
  // =========================================================================
  function makeRoofTex() {
    if (far) return null;
    const t = hk.canvas(512, 512, (c, w, h) => {
      c.fillStyle = "#cfd6db";
      c.fillRect(0, 0, w, h);
      // Standing-seam transverse roof panel joints (every 6m along Z)
      c.strokeStyle = "rgba(88,100,110,0.34)";
      c.lineWidth = 2;
      for (let y = 0; y < h; y += 32) {
        c.beginPath(); c.moveTo(0, y); c.lineTo(w, y); c.stroke();
      }
      // Subtle longitudinal panel seams & weather patina bands
      c.strokeStyle = "rgba(110,122,132,0.22)";
      for (let x = 0; x < w; x += 64) {
        c.beginPath(); c.moveTo(x, 0); c.lineTo(x, h); c.stroke();
      }
      const r = hk.rng(1998);
      for (let i = 0; i < 400; i++) {
        const g = 195 + Math.floor(r() * 30);
        c.fillStyle = `rgba(${g},${g+4},${g+8},0.12)`;
        c.fillRect(r() * w, r() * h, 18 + r() * 34, 8 + r() * 14);
      }
    });
    t.wrapS = t.wrapT = T.RepeatWrapping;
    return t;
  }

  function makeDiagridTex() {
    if (far) return null;
    const t = hk.canvas(512, 512, (c, w, h) => {
      // Foster + Partners iconic white triangular acoustic ceiling cassettes (ref_09/10/16)
      c.fillStyle = "#eceff2";
      c.fillRect(0, 0, w, h);
      c.strokeStyle = "#626d77";
      c.lineWidth = 3.5;
      const s = 64;
      for (let y = 0; y < h; y += s) {
        c.beginPath(); c.moveTo(0, y); c.lineTo(w, y); c.stroke();
      }
      for (let x = 0; x < w; x += s) {
        c.beginPath(); c.moveTo(x, 0); c.lineTo(x, h); c.stroke();
      }
      c.lineWidth = 2.5;
      for (let x = -h; x < w + h; x += s) {
        c.beginPath(); c.moveTo(x, 0); c.lineTo(x + h, h); c.stroke();
        c.beginPath(); c.moveTo(x, 0); c.lineTo(x - h, h); c.stroke();
      }
    });
    t.wrapS = t.wrapT = T.RepeatWrapping;
    return t;
  }

  function makeSkylightTex() {
    if (far) return null;
    const t = hk.canvas(256, 256, (c, w, h) => {
      // X-braced linear skylight glass strip (t1_dropoff_z20.png & ref_06.jpg)
      c.fillStyle = "#6b8ba3";
      c.fillRect(0, 0, w, h);
      c.fillStyle = "rgba(215,232,244,0.38)";
      c.fillRect(16, 0, w - 32, h);
      c.strokeStyle = "#dce3e8";
      c.lineWidth = 9;
      c.strokeRect(4, 0, w - 8, h);
      for (let y = 0; y < h; y += 64) {
        c.beginPath();
        c.moveTo(12, y); c.lineTo(w - 12, y + 64);
        c.moveTo(w - 12, y); c.lineTo(12, y + 64);
        c.moveTo(12, y); c.lineTo(w - 12, y);
        c.stroke();
      }
    });
    t.wrapS = t.wrapT = T.RepeatWrapping;
    return t;
  }

  function makeCurtainTex() {
    if (far) return null;
    const t = hk.canvas(512, 512, (c, w, h) => {
      c.fillStyle = "#567588";
      c.fillRect(0, 0, w, h);
      c.strokeStyle = "rgba(210,224,234,0.55)";
      c.lineWidth = 3;
      for (let x = 0; x < w; x += 64) {
        c.beginPath(); c.moveTo(x, 0); c.lineTo(x, h); c.stroke();
      }
      c.lineWidth = 2.5;
      for (let y = 0; y < h; y += 85) {
        c.beginPath(); c.moveTo(0, y); c.lineTo(w, y); c.stroke();
      }
    });
    t.wrapS = t.wrapT = T.RepeatWrapping;
    return t;
  }

  function makeRoadTex() {
    if (far) return null;
    const t = hk.canvas(512, 256, (c, w, h) => {
      // Elevated Cheong Hong Road drop-off asphalt + white lane markings + yellow kerb stripes (ref_23.jpg)
      c.fillStyle = "#484c52";
      c.fillRect(0, 0, w, h);
      // Granite sidewalk strip along top (building side)
      c.fillStyle = "#b8b4aa";
      c.fillRect(0, 0, w, 92);
      c.strokeStyle = "rgba(80,78,74,0.35)";
      for (let x = 0; x < w; x += 32) {
        c.beginPath(); c.moveTo(x, 0); c.lineTo(x, 92); c.stroke();
      }
      // Median drop-off island
      c.fillStyle = "#a8a59c";
      c.fillRect(0, 146, w, 34);
      // Crisp dashed white traffic lane lines
      c.fillStyle = "#e6e8ea";
      for (let x = 8; x < w; x += 48) {
        c.fillRect(x, 118, 24, 3);
        c.fillRect(x, 206, 24, 3);
      }
      // Yellow no-stopping drop-off kerb lines
      c.fillStyle = "#d9a932";
      c.fillRect(0, 94, w, 4);
      c.fillRect(0, 142, w, 3);
      c.fillRect(0, 181, w, 3);
    });
    t.wrapS = t.wrapT = T.RepeatWrapping;
    return t;
  }

  function makePierTex() {
    if (far) return null;
    const t = hk.canvas(256, 128, (c, w, h) => {
      // HKIA enclosed fixed boarding connector bridge: aluminum cladding + diagonal-braced glass ribbon (ref_14.jpg!)
      c.fillStyle = "#cfd6dc";
      c.fillRect(0, 0, w, h);
      c.fillStyle = "#486378";
      c.fillRect(0, 26, w, 58);
      c.strokeStyle = "#d5dce2";
      c.lineWidth = 4;
      for (let x = 0; x < w; x += 32) {
        c.beginPath();
        c.moveTo(x, 26); c.lineTo(x, 84);
        c.moveTo(x, 84); c.lineTo(x + 32, 26);
        c.stroke();
      }
      c.fillStyle = "#8a949e";
      c.fillRect(0, 0, w, 10);
      c.fillRect(0, h - 12, w, 12);
    });
    t.wrapS = T.RepeatWrapping;
    t.wrapT = T.ClampToEdgeWrapping;
    return t;
  }

  // Materials
  const roofTex = makeRoofTex();
  const diagridTex = makeDiagridTex();
  const skyTex = makeSkylightTex();
  const curtainTex = makeCurtainTex();
  const roadTex = makeRoadTex();
  const pierTex = makePierTex();

  const roofMat = new T.MeshStandardMaterial({
    color: 0xd0d7dc,
    map: roofTex,
    roughness: 0.42,
    metalness: 0.34,
  });
  hk.satin(roofMat, 0.32);

  const soffitMat = new T.MeshStandardMaterial({
    color: 0xf4f6f8,
    map: diagridTex,
    roughness: 0.48,
    metalness: 0.10,
    emissive: new T.Color(0x6c7278),
    emissiveIntensity: far ? 0.0 : 0.54,
  });

  const skylightMat = new T.MeshStandardMaterial({
    color: 0x8fb0c7,
    map: skyTex,
    roughness: 0.18,
    metalness: 0.24,
  });
  hk.glass("hkia_skylight", skylightMat, 0.28, 35, 2.8);

  const curtainMat = new T.MeshStandardMaterial({
    color: far ? 0x5c7c92 : 0x7699af,
    map: curtainTex,
    roughness: 0.16,
    metalness: 0.18,
    transparent: !far,
    opacity: far ? 1.0 : 0.44,
    side: T.DoubleSide,
  });
  hk.glass("hkia_curtain", curtainMat, 0.14, 35, 3.2);

  const podiumMat = new T.MeshStandardMaterial({
    color: 0xa2abb2,
    roughness: 0.72,
    metalness: 0.10,
  });

  const darkPodiumMat = new T.MeshStandardMaterial({
    color: 0x58626b,
    roughness: 0.76,
    metalness: 0.14,
  });

  const floorMat = new T.MeshStandardMaterial({
    color: 0xd6d3ca,
    roughness: 0.46,
    metalness: 0.10,
    emissive: new T.Color(0x2d2d2a),
    emissiveIntensity: far ? 0.0 : 0.22,
  });

  const fasciaMat = new T.MeshStandardMaterial({
    color: 0xdce2e6,
    roughness: 0.36,
    metalness: 0.38,
  });
  hk.satin(fasciaMat, 0.26);

  const roadMat = new T.MeshStandardMaterial({
    color: roadTex ? 0xffffff : 0x595e64,
    map: roadTex,
    roughness: 0.84,
    metalness: 0.05,
  });

  const concreteMat = new T.MeshStandardMaterial({
    color: 0xb7b9b5,
    roughness: 0.78,
    metalness: 0.06,
  });

  const pierBridgeMat = new T.MeshStandardMaterial({
    color: pierTex ? 0xffffff : 0xcdd4d9,
    map: pierTex,
    roughness: 0.44,
    metalness: 0.24,
  });
  hk.satin(pierBridgeMat, 0.18);

  const skyBridgeGlassMat = new T.MeshStandardMaterial({
    color: 0x6c90aa,
    roughness: 0.16,
    metalness: 0.20,
    transparent: !far,
    opacity: far ? 1.0 : 0.62,
  });
  hk.glass("hkia_skybridge_glass", skyBridgeGlassMat, 0.32, 36, 2.5);

  const dayGlassMats = [skylightMat, curtainMat, skyBridgeGlassMat];

  // =========================================================================
  // GEOMETRY MERGING BUFFERS (keeps distant "map" < 35 draw calls!)
  // =========================================================================
  function makeBuf() { return { pos: [], uv: [], idx: [] }; }
  function pushQuad(buf, a, b, c, d, ua, ub, uc, ud) {
    const i = buf.pos.length / 3;
    buf.pos.push(a[0], a[1], a[2], b[0], b[1], b[2], c[0], c[1], c[2], d[0], d[1], d[2]);
    buf.uv.push(ua[0], ua[1], ub[0], ub[1], uc[0], uc[1], ud[0], ud[1]);
    buf.idx.push(i, i + 1, i + 2, i, i + 2, i + 3);
  }
  function pushTri(buf, a, b, c, ua, ub, uc) {
    const i = buf.pos.length / 3;
    buf.pos.push(a[0], a[1], a[2], b[0], b[1], b[2], c[0], c[1], c[2]);
    buf.uv.push(ua[0], ua[1], ub[0], ub[1], uc[0], uc[1]);
    buf.idx.push(i, i + 1, i + 2);
  }
  function toMesh(buf, mat, name, shadow = true) {
    if (!buf.idx.length) return null;
    const g = new T.BufferGeometry();
    g.setAttribute("position", new T.Float32BufferAttribute(buf.pos, 3));
    g.setAttribute("uv", new T.Float32BufferAttribute(buf.uv, 2));
    g.setIndex(buf.idx);
    g.computeVertexNormals();
    const m = new T.Mesh(g, mat);
    m.name = name;
    m.castShadow = shadow;
    m.receiveShadow = shadow;
    return m;
  }

  const roofBuf = makeBuf();
  const soffitBuf = makeBuf();
  const skyBuf = makeBuf();
  const curtainBuf = makeBuf();
  const fasciaBuf = makeBuf();
  const floorBuf = makeBuf();
  const podiumBuf = makeBuf();

  // Core 36m barrel-vault strip builder!
  // Supports arbitrary clipped zMinFn(x) and zMaxFn(x) (straight or 45-deg diagonal) and optional sloping valley yBaseFn(z)!
  function addVaultBay(xc, uMin, uMax, zMinFn, zMaxFn, yBaseFn, opts = {}) {
    const segU = opts.segU || (far ? 8 : 16);
    const segZ = opts.segZ || 1;
    const thick = opts.thick ?? 0.68;
    const floorY = opts.floorY ?? 5.8;
    const capMin = opts.capMin !== false;
    const capMax = opts.capMax !== false;
    const glassMin = opts.glassMin !== false;
    const glassMax = opts.glassMax !== false;
    const hasSkylight = opts.skylight !== false;
    const skylightW = 2.55;
    const podiumInset = opts.podiumInset ?? 1.4;

    const us = [];
    for (let i = 0; i <= segU; i++) us.push(uMin + (uMax - uMin) * (i / segU));

    // Top roof shell + underside diagrid soffit + floor slab
    for (let i = 0; i < segU; i++) {
      const u0 = us[i], u1 = us[i + 1];
      const x0 = xc + u0, x1 = xc + u1;
      const za0 = zMinFn(x0), zb0 = zMaxFn(x0);
      const za1 = zMinFn(x1), zb1 = zMaxFn(x1);
      if (zb0 - za0 < 0.5 && zb1 - za1 < 0.5) continue;
      const ya0 = archY(u0), ya1 = archY(u1);

      for (let iz = 0; iz < segZ; iz++) {
        const f0 = iz / segZ, f1 = (iz + 1) / segZ;
        const z00 = za0 + (zb0 - za0) * f0, z01 = za0 + (zb0 - za0) * f1;
        const z10 = za1 + (zb1 - za1) * f0, z11 = za1 + (zb1 - za1) * f1;
        const yb00 = yBaseFn(z00), yb01 = yBaseFn(z01);
        const yb10 = yBaseFn(z10), yb11 = yBaseFn(z11);

        // Top exterior aluminum shell (CCW from above: +Y normal)
        pushQuad(
          roofBuf,
          [x0, yb00 + ya0 + thick, z00],
          [x0, yb01 + ya0 + thick, z01],
          [x1, yb11 + ya1 + thick, z11],
          [x1, yb10 + ya1 + thick, z10],
          [u0 / 36, z00 / 36], [u0 / 36, z01 / 36], [u1 / 36, z11 / 36], [u1 / 36, z10 / 36]
        );
        // Underside white triangular diagrid soffit (CCW from below: -Y normal)
        if (!far || opts.keepSoffit) {
          pushQuad(
            soffitBuf,
            [x0, yb00 + ya0, z00],
            [x1, yb10 + ya1, z10],
            [x1, yb11 + ya1, z11],
            [x0, yb01 + ya0, z01],
            [u0 / 18, z00 / 18], [u1 / 18, z10 / 18], [u1 / 18, z11 / 18], [u0 / 18, z01 / 18]
          );
        }
      }

      // Interior passenger floor slab (L7 at 15.0m for East Hall, L6 at 9.8m for Concourses)
      if (!opts.skipFloor) {
        const pfY = opts.passengerFloorY ?? (floorY > 12 ? floorY : 9.8);
        pushQuad(
          floorBuf,
          [x0, pfY, za0], [x0, pfY, zb0], [x1, pfY, zb1], [x1, pfY, za1],
          [x0 / 24, za0 / 24], [x0 / 24, zb0 / 24], [x1 / 24, zb1 / 24], [x1 / 24, za1 / 24]
        );
      }

      // End fascia rim & arched glass curtain wall at zMin (airside / -Z end)
      if (capMin) {
        const y0 = yBaseFn(za0) + ya0, y1 = yBaseFn(za1) + ya1;
        // Overhanging curved aluminum fascia lip
        pushQuad(
          fasciaBuf,
          [x0, y0, za0], [x0, y0 + thick, za0], [x1, y1 + thick, za1], [x1, y1, za1],
          [0, 0], [0, 1], [1, 1], [1, 0]
        );
        if (glassMin) {
          pushQuad(
            curtainBuf,
            [x0, floorY, za0], [x0, y0, za0], [x1, y1, za1], [x1, floorY, za1],
            [x0 / 24, floorY / 16], [x0 / 24, y0 / 16], [x1 / 24, y1 / 16], [x1 / 24, floorY / 16]
          );
        }
        // Lower recessed apron concrete podium wall (Y = 0..floorY)
        if (floorY > 0.5) {
          const za0p = za0 + podiumInset, za1p = za1 + podiumInset;
          pushQuad(
            podiumBuf,
            [x0, 0, za0p], [x0, floorY, za0p], [x1, floorY, za1p], [x1, 0, za1p],
            [0, 0], [0, 1], [1, 1], [1, 0]
          );
          // Underside soffit ledge between curtain wall & recessed podium
          pushQuad(
            podiumBuf,
            [x0, floorY, za0], [x1, floorY, za1], [x1, floorY, za1p], [x0, floorY, za0p],
            [0, 0], [1, 0], [1, 1], [0, 1]
          );
        }
      }

      // End fascia rim & arched glass curtain wall at zMax (landside / +Z end)
      if (capMax) {
        const y0 = yBaseFn(zb0) + ya0, y1 = yBaseFn(zb1) + ya1;
        pushQuad(
          fasciaBuf,
          [x0, y0, zb0], [x1, y1, zb1], [x1, y1 + thick, zb1], [x0, y0 + thick, zb0],
          [0, 0], [1, 0], [1, 1], [0, 1]
        );
        if (glassMax) {
          pushQuad(
            curtainBuf,
            [x0, floorY, zb0], [x1, floorY, zb1], [x1, y1, zb1], [x0, y0, zb0],
            [x0 / 24, floorY / 16], [x1 / 24, floorY / 16], [x1 / 24, y1 / 16], [x0 / 24, y0 / 16]
          );
        }
        if (floorY > 0.5 && opts.podiumMax !== false) {
          const zb0p = zb0 - podiumInset, zb1p = zb1 - podiumInset;
          pushQuad(
            podiumBuf,
            [x0, 0, zb0p], [x1, 0, zb1p], [x1, floorY, zb1p], [x0, floorY, zb0p],
            [0, 0], [1, 0], [1, 1], [0, 1]
          );
          pushQuad(
            podiumBuf,
            [x0, floorY, zb0p], [x1, floorY, zb1p], [x1, floorY, zb1], [x0, floorY, zb0],
            [0, 0], [1, 0], [1, 1], [0, 1]
          );
        }
      }
    }

    // Raised central X-braced linear skylight spine running along vault crest u = 0!
    if (hasSkylight && uMin <= -skylightW && uMax >= skylightW) {
      const xL = xc - skylightW, xR = xc + skylightW;
      const z0L = zMinFn(xL) + 1.2, z1L = zMaxFn(xL) - 1.2;
      const z0R = zMinFn(xR) + 1.2, z1R = zMaxFn(xR) - 1.2;
      const z0C = (z0L + z0R) * 0.5, z1C = (z1L + z1R) * 0.5;
      if (z1C - z0C > 4.0) {
        const yEdge = archY(skylightW) + thick + 0.24;
        const yApex = archY(0) + thick + 0.62;
        const len = z1C - z0C;
        const repZ = Math.max(1, len / 18);
        for (let iz = 0; iz < segZ; iz++) {
          const f0 = iz / segZ, f1 = (iz + 1) / segZ;
          const zaL = z0L + (z1L - z0L) * f0, zbL = z0L + (z1L - z0L) * f1;
          const zaR = z0R + (z1R - z0R) * f0, zbR = z0R + (z1R - z0R) * f1;
          const zaC = z0C + (z1C - z0C) * f0, zbC = z0C + (z1C - z0C) * f1;
          const v0 = f0 * repZ, v1 = f1 * repZ;
          // Left & right pitched skylight glazing planes
          pushQuad(
            skyBuf,
            [xL, yBaseFn(zaL) + yEdge, zaL], [xL, yBaseFn(zbL) + yEdge, zbL],
            [xc, yBaseFn(zbC) + yApex, zbC], [xc, yBaseFn(zaC) + yApex, zaC],
            [0, v0], [0, v1], [0.5, v1], [0.5, v0]
          );
          pushQuad(
            skyBuf,
            [xc, yBaseFn(zaC) + yApex, zaC], [xc, yBaseFn(zbC) + yApex, zbC],
            [xR, yBaseFn(zbR) + yEdge, zbR], [xR, yBaseFn(zaR) + yEdge, zaR],
            [0.5, v0], [0.5, v1], [1, v1], [1, v0]
          );
          // Side curb walls under skylight
          pushQuad(
            fasciaBuf,
            [xL, yBaseFn(zaL) + archY(skylightW) + thick - 0.1, zaL],
            [xL, yBaseFn(zbL) + archY(skylightW) + thick - 0.1, zbL],
            [xL, yBaseFn(zbL) + yEdge, zbL], [xL, yBaseFn(zaL) + yEdge, zaL],
            [0, 0], [1, 0], [1, 1], [0, 1]
          );
          pushQuad(
            fasciaBuf,
            [xR, yBaseFn(zaR) + yEdge, zaR], [xR, yBaseFn(zbR) + yEdge, zbR],
            [xR, yBaseFn(zbR) + archY(skylightW) + thick - 0.1, zbR],
            [xR, yBaseFn(zaR) + archY(skylightW) + thick - 0.1, zaR],
            [0, 1], [1, 1], [1, 0], [0, 0]
          );
        }
      }
    }
  }

  // Helper for rectangular glazed wall + lower podium
  function addSideWall(x0, z0, x1, z1, y0, y1, floorY, hasPodium = true) {
    const L = Math.hypot(x1 - x0, z1 - z0);
    pushQuad(
      curtainBuf,
      [x0, floorY, z0], [x1, floorY, z1], [x1, y1, z1], [x0, y1, z0],
      [0, floorY / 16], [L / 24, floorY / 16], [L / 24, y1 / 16], [0, y1 / 16]
    );
    if (hasPodium && floorY > 0.5) {
      pushQuad(
        podiumBuf,
        [x0, 0, z0], [x1, 0, z1], [x1, floorY, z1], [x0, floorY, z0],
        [0, 0], [L / 24, 0], [L / 24, 1], [0, 1]
      );
    }
  }

  // =========================================================================
  // 1. EAST HALL / CHECK-IN HALL (9 vaults: k = -4..+4, Y_valley = 23.8m)
  // =========================================================================
  const yEast = () => 23.8;
  for (let k = -4; k <= 4; k++) {
    const xc = xC(k);
    if (k === 0) {
      // Main East Hall center bay (Z = 239.5..421.0 at Y_valley = 23.8)
      addVaultBay(xc, -HALF, HALF, () => 239.5, () => 421.0, yEast, {
        floorY: 15.0, passengerFloorY: 15.0, capMin: false, capMax: true, glassMax: true, podiumMax: true, podiumInset: 2.0,
      });
      // Smooth architectural transition roof from East Hall (23.8 at Z=239.5) down to Central Concourse (17.5 at Z=132.0)!
      addVaultBay(xc, -HALF, HALF, () => 132.0, () => 239.5, z => 17.5 + 6.3 * Math.max(0, Math.min(1, (z - 132.0) / 107.5)), {
        segZ: 4, floorY: 5.8, passengerFloorY: 9.8, capMin: false, capMax: false,
      });
    } else if (k > 0) {
      // North side of East Hall + 45-deg airside transition shoulder!
      const zMinFn = x => Math.min(239.5, Math.max(122.0, 109.5 + x));
      addVaultBay(xc, -HALF, HALF, zMinFn, () => 421.0, yEast, {
        floorY: 15.0, passengerFloorY: 15.0, capMin: true, glassMin: true, capMax: true, glassMax: true, podiumInset: 2.0,
      });
    } else {
      // South side of East Hall + 45-deg airside transition shoulder!
      const zMinFn = x => Math.min(239.5, Math.max(118.0, 88.0 - x));
      addVaultBay(xc, -HALF, HALF, zMinFn, () => 421.0, yEast, {
        floorY: 15.0, passengerFloorY: 15.0, capMin: true, glassMin: true, capMax: true, glassMax: true, podiumInset: 2.0,
      });
    }

    // Far-only simplified cantilevered rounded noses (close tiers swap in Blender hkiaVaultNose!)
    if (far) {
      const zNoseFn = x => {
        const t = Math.min(1, Math.abs(x - xc) / HALF);
        return 421.0 + 12.5 + 16.0 * Math.sqrt(Math.max(0, 1 - t * t));
      };
      addVaultBay(xc, -HALF, HALF, () => 421.0, zNoseFn, yEast, {
        segU: 6, floorY: 0, skipFloor: true, capMin: false, capMax: true, glassMax: false, podiumMax: false, keepSoffit: true,
      });
    }
  }
  // Remove dummy floorBuf from far nose? Better: skip floorBuf in far nose by setting y below? No, let's build far nose cleanly without floor!
  // Wait: clean South East Hall outer facade & cantilevered eaves (X = -176.5..-170.6, Z = 289..446.5)
  pushQuad(roofBuf, [-176.5, 24.48, 289], [-176.5, 24.48, 446.5], [-170.56, 24.48, 446.5], [-170.56, 24.48, 289], [0,0],[0,4],[0.2,4],[0.2,0]);
  pushQuad(soffitBuf, [-176.5, 23.8, 289], [-170.56, 23.8, 289], [-170.56, 23.8, 446.5], [-176.5, 23.8, 446.5], [0,0],[0.2,0],[0.2,4],[0,4]);
  pushQuad(fasciaBuf, [-176.5, 23.8, 289], [-176.5, 23.8, 446.5], [-176.5, 24.48, 446.5], [-176.5, 24.48, 289], [0,0],[4,0],[4,1],[0,1]);
  pushQuad(fasciaBuf, [-176.5, 23.8, 446.5], [-170.56, 23.8, 446.5], [-170.56, 24.48, 446.5], [-176.5, 24.48, 446.5], [0,0],[1,0],[1,1],[0,1]);
  addSideWall(-176.5, 289.0, -176.5, 421.0, 15.0, 23.8, 15.0, true);
  // Clerestory step wall between East Hall (23.8) and lower North/South East Piers (17.5) at X = +153.44 and X = -170.56 (Z = 239.5..289.6)
  addSideWall(153.44, 239.5, 153.44, 289.6, 17.5, 23.8, 17.5, false);
  addSideWall(-170.56, 289.0, -170.56, 239.5, 17.5, 23.8, 17.5, false);

  // =========================================================================
  // 2. EAST HALL NORTH ANNEX (2019 T1 Extension / Aisle L, X = 153.44..184.4, Z = 289.6..448.5)
  // Verified from LandsD Z18 orthophoto (flat silver roof + 2x7 pyramidal diamond skylights!)
  // =========================================================================
  const annexRoof = new T.Mesh(new T.BoxGeometry(31.0, 0.85, 158.9), roofMat);
  annexRoof.position.set(168.92, 24.05, 369.05);
  annexRoof.castShadow = annexRoof.receiveShadow = true;
  terminal.add(annexRoof);
  addSideWall(184.4, 421.0, 184.4, 289.6, 15.0, 23.8, 15.0, true);
  addSideWall(153.44, 421.0, 184.4, 421.0, 15.0, 23.8, 15.0, true);
  // Two rows x 7 sculptural diamond skylight pyramids on North Annex roof (easthall_grid_check.png!)
  const dSkyGeo = new T.ConeGeometry(4.4, 1.8, 4);
  const dSkyInst = new T.InstancedMesh(dSkyGeo, skylightMat, 14);
  const _d = new T.Object3D();
  let di = 0;
  for (const ax of [162.2, 176.2]) {
    for (let j = 0; j < 7; j++) {
      _d.position.set(ax, 25.3, 304 + j * 21.0);
      _d.rotation.set(0, 0, 0);
      _d.scale.set(1, 1, 1);
      _d.updateMatrix();
      dSkyInst.setMatrixAt(di++, _d.matrix);
    }
  }
  dSkyInst.instanceMatrix.needsUpdate = true;
  terminal.add(dSkyInst);

  // =========================================================================
  // 3. NORTH EAST PIER (k = +5..+9, Gates 5-9) & SOUTH EAST PIER (k = -9..-5, Gates 1-4)
  // =========================================================================
  const yLow = () => 17.5;
  for (let k = 5; k <= 9; k++) {
    addVaultBay(xC(k), -HALF, HALF, () => 239.1, () => 290.6, yLow, {
      floorY: 5.8, passengerFloorY: 9.8, capMin: true, capMax: true,
    });
  }
  addSideWall(336.1, 290.6, 336.1, 239.1, 5.8, 17.5, 5.8, true);

  for (let k = -9; k <= -5; k++) {
    addVaultBay(xC(k), -HALF, HALF, () => 239.5, () => 289.0, yLow, {
      floorY: 5.8, passengerFloorY: 9.8, capMin: true, capMax: true,
    });
  }
  addSideWall(-353.8, 239.5, -353.8, 289.0, 5.8, 17.5, 5.8, true);

  // =========================================================================
  // 4. CENTRAL CONCOURSE (k = 0, Z = -470..+132, 602m long single continuous barrel vault!)
  // =========================================================================
  addVaultBay(xC(0), -HALF, HALF, () => -470.0, () => 132.0, yLow, {
    segZ: 4, floorY: 5.8, passengerFloorY: 9.8, capMin: false, capMax: false,
  });
  // Cantilevered side eaves extending 3.2m outside the 36m barrel vault to OSM width [-29.8, +12.6]
  for (const [ex0, ex1] of [[-29.8, -26.56], [9.44, 12.6]]) {
    pushQuad(roofBuf, [ex0, 18.18, -470], [ex0, 18.18, 132], [ex1, 18.18, 132], [ex1, 18.18, -470], [0,0],[0,16],[0.1,16],[0.1,0]);
    pushQuad(soffitBuf, [ex0, 17.5, -470], [ex1, 17.5, -470], [ex1, 17.5, 132], [ex0, 17.5, 132], [0,0],[0.1,0],[0.1,16],[0,16]);
  }
  pushQuad(fasciaBuf, [-29.8, 17.5, -470], [-29.8, 17.5, 132], [-29.8, 18.18, 132], [-29.8, 18.18, -470], [0,0],[16,0],[16,1],[0,1]);
  pushQuad(fasciaBuf, [12.6, 17.5, 132], [12.6, 17.5, -470], [12.6, 18.18, -470], [12.6, 18.18, 132], [0,0],[16,0],[16,1],[0,1]);
  // Full-length North & South glazed curtain walls along Central Concourse (recessed concrete apron podium underneath!)
  addSideWall(12.6, 132.0, 12.6, -470.0, 5.8, 17.5, 5.8, false);
  addSideWall(-29.8, -470.0, -29.8, 132.0, 5.8, 17.5, 5.8, false);
  // Central Concourse recessed lower apron service podium (X = -28.0..+10.8, Y = 0..5.8, Z = -470..+132)
  const ccPodium = new T.Mesh(new T.BoxGeometry(38.8, 5.8, 602), darkPodiumMat);
  ccPodium.position.set(-8.6, 2.9, -169);
  ccPodium.receiveShadow = true;
  terminal.add(ccPodium);

  // =========================================================================
  // 5. WEST HALL Y-JUNCTION & NORTHWEST / SOUTHWEST Y-ARMS (stepped parallel 36m vaults!)
  // Verified from westy_grid_check.png & ref_04.jpg & ref_05.jpg!
  // =========================================================================
  // West Hall center vault (k = 0, Z = -569.7..-470.0, arched West glazed gable at Z = -569.7!)
  addVaultBay(xC(0), -HALF, HALF, () => -569.7, () => -470.0, yLow, {
    floorY: 5.8, passengerFloorY: 9.8, capMin: true, glassMin: true, capMax: false,
  });

  // Northwest Y-Arm (k = +1 .. +9, 9 stepped parallel barrel vaults clipped along 45-deg OSM lines!)
  for (let k = 1; k <= 9; k++) {
    const xc = xC(k);
    const uMax = Math.min(HALF, 336.9 - xc);
    const zMinFn = x => Math.max(-861.3, Math.min(-569.5, -x - 525.1));
    const zMaxFn = x => Math.min(-469.9, -x - 456.8);
    addVaultBay(xc, -HALF, uMax, zMinFn, zMaxFn, yLow, {
      floorY: 5.8, passengerFloorY: 9.8, capMin: true, glassMin: true, capMax: true, glassMax: true,
    });
  }
  // NW tip end wall at X = +336.9 (Z = -861.3..-793.5)
  addSideWall(336.9, -793.5, 336.9, -861.3, 5.8, 17.5, 5.8, true);

  // Southwest Y-Arm (k = -1 .. -8 + tip -9, 8.5 stepped parallel barrel vaults clipped along 45-deg OSM lines!)
  for (let k = -1; k >= -9; k--) {
    const xc = xC(k);
    const uMin = Math.max(-HALF, -318.2 - xc);
    if (HALF - uMin < 1.5) continue;
    const zMinFn = x => Math.max(-825.3, Math.min(-570.0, x - 509.7));
    const zMaxFn = x => Math.min(-470.1, x - 441.2);
    addVaultBay(xc, uMin, HALF, zMinFn, zMaxFn, yLow, {
      floorY: 5.8, passengerFloorY: 9.8, capMin: true, glassMin: true, capMax: true, glassMax: true,
    });
  }
  // SW tip end wall at X = -318.2 (Z = -825.3..-758.5)
  addSideWall(-318.2, -825.3, -318.2, -758.5, 5.8, 17.5, 5.8, true);

  // Flush merged architectural meshes into terminal group!
  for (const [buf, mat, nm, sh] of [
    [roofBuf, roofMat, "hkia_vault_roofs", true],
    [soffitBuf, soffitMat, "hkia_vault_soffits", false],
    [skyBuf, skylightMat, "hkia_skylights", false],
    [curtainBuf, curtainMat, "hkia_curtain_walls", false],
    [fasciaBuf, fasciaMat, "hkia_fascias", true],
    [floorBuf, floorMat, "hkia_floors", true],
    [podiumBuf, podiumMat, "hkia_podium_walls", true],
  ]) {
    const m = toMesh(buf, mat, nm, sh);
    if (m) terminal.add(m);
  }

  // East Hall lower ground/arrivals concrete podium core (Y = 0..14.9, inset behind L7 Departures curtain wall!)
  const ehCore = new T.Mesh(new T.BoxGeometry(312, 14.9, 172), darkPodiumMat);
  ehCore.position.set(-8.6, 7.45, 329.5);
  ehCore.receiveShadow = true;
  terminal.add(ehCore);
  // Broad L7 Departures sidewalk terrace extending seamlessly out from Z=421 to Z=444 (Y=14.4..15.0)
  const ehTerrace = new T.Mesh(new T.BoxGeometry(364, 0.75, 24.5), concreteMat);
  ehTerrace.position.set(4.0, 14.62, 432.5);
  ehTerrace.castShadow = ehTerrace.receiveShadow = true;
  terminal.add(ehTerrace);

  // =========================================================================
  // 6. SKY BRIDGE (天際走廊, OSM way/765431137 — 200m+ span, 28m A380 clearance!)
  // =========================================================================
  // Main clear aerial span over taxiway: X = 12.5..257.0, Z = -3.4..+17.2, Y = 28.0..35.0 (open underneath!)
  const sbLen = 244.5, sbW = 20.4, sbCX = 134.75, sbCZ = 6.9;
  const sbFloor = new T.Mesh(new T.BoxGeometry(sbLen, 1.25, sbW), fasciaMat);
  sbFloor.position.set(sbCX, 28.62, sbCZ);
  sbFloor.castShadow = sbFloor.receiveShadow = true;
  skybridge.add(sbFloor);

  const sbRoof = new T.Mesh(new T.BoxGeometry(sbLen + 2, 1.15, sbW + 1.2), roofMat);
  sbRoof.position.set(sbCX, 34.45, sbCZ);
  sbRoof.castShadow = sbRoof.receiveShadow = true;
  skybridge.add(sbRoof);

  // Panoramic tinted glass walls along North & South sides of Sky Bridge (Y = 29.25..33.9)
  const sbGlass = new T.Mesh(new T.BoxGeometry(sbLen - 2, 4.65, sbW - 0.6), skyBridgeGlassMat);
  sbGlass.position.set(sbCX, 31.58, sbCZ);
  skybridge.add(sbGlass);

  // Diagonal white steel Warren truss struts along both sides of Sky Bridge
  const sbStrutGeo = new T.BoxGeometry(0.42, 6.2, 0.42);
  const sbStruts = [];
  for (let x = 22; x <= 248; x += 12) {
    for (const sz of [sbCZ - sbW * 0.5 + 0.2, sbCZ + sbW * 0.5 - 0.2]) {
      sbStruts.push({ x, y: 31.6, z: sz, rz: 0.62 });
      sbStruts.push({ x: x + 6, y: 31.6, z: sz, rz: -0.62 });
    }
  }
  const sbTrussInst = new T.InstancedMesh(sbStrutGeo, fasciaMat, sbStruts.length);
  for (let i = 0; i < sbStruts.length; i++) {
    const s = sbStruts[i];
    _d.position.set(s.x, s.y, s.z);
    _d.rotation.set(0, 0, s.rz);
    _d.scale.set(1, 1, 1);
    _d.updateMatrix();
    sbTrussInst.setMatrixAt(i, _d.matrix);
  }
  sbTrussInst.instanceMatrix.needsUpdate = true;
  skybridge.add(sbTrussInst);

  // Two sculptural escalator/lift support towers at T1 Central Concourse junction (X=18) & North pier (X=250)
  for (const [tx, tz, tw, td] of [[18.5, 7.8, 12.5, 20.8], [250.5, 5.2, 14.0, 21.0]]) {
    const twr = new T.Mesh(new T.BoxGeometry(tw, 28.0, td), podiumMat);
    twr.position.set(tx, 14.0, tz);
    twr.castShadow = twr.receiveShadow = true;
    skybridge.add(twr);
    const twrGlass = new T.Mesh(new T.BoxGeometry(tw + 0.3, 18.0, td - 3.0), skyBridgeGlassMat);
    twrGlass.position.set(tx, 17.0, tz);
    skybridge.add(twrGlass);
  }
  // North elbow connector wing heading toward T1 Satellite Concourse (OSM way/765431137 north leg)
  // Fully glazed panoramic corridor with roof cornice & grounded North Satellite interface pier!
  const sbElbowGrp = new T.Group();
  sbElbowGrp.position.set(261.0, 0, -23.0);
  sbElbowGrp.rotation.y = -0.34;
  const sbElbFloor = new T.Mesh(new T.BoxGeometry(16.0, 1.25, 56.0), fasciaMat);
  sbElbFloor.position.y = 28.62;
  const sbElbRoof = new T.Mesh(new T.BoxGeometry(17.0, 1.15, 57.0), roofMat);
  sbElbRoof.position.y = 34.45;
  const sbElbGlass = new T.Mesh(new T.BoxGeometry(15.4, 4.65, 54.8), skyBridgeGlassMat);
  sbElbGlass.position.y = 31.58;
  sbElbFloor.castShadow = sbElbRoof.castShadow = true;
  sbElbowGrp.add(sbElbFloor, sbElbRoof, sbElbGlass);
  skybridge.add(sbElbowGrp);

  // Grounded North Satellite interface pier supporting the far end of Sky Bridge elbow (no floating cantilever!)
  const sbEndPier = new T.Mesh(new T.BoxGeometry(15.0, 28.0, 14.0), podiumMat);
  sbEndPier.position.set(270.0, 14.0, -47.5);
  sbEndPier.castShadow = sbEndPier.receiveShadow = true;
  skybridge.add(sbEndPier);
  const sbEndGlass = new T.Mesh(new T.BoxGeometry(15.3, 18.0, 10.0), skyBridgeGlassMat);
  sbEndGlass.position.set(270.0, 17.0, -47.5);
  skybridge.add(sbEndGlass);

  // =========================================================================
  // 7. VERIFIED OSM FIXED CONNECTOR PIERS & AEROBRIDGES (233 piers + 97 arms!)
  // =========================================================================
  const fixedSegs = [[-353.8,256.2,-407,255.4],[-407,255.4,-415.5,217.9],[-415.5,217.9,-415.3,206.7],[-343.1,239.5,-342.7,205.9],[-270.9,239.5,-270.8,207.7],[-198.9,239.6,-198.9,207.8],[-30.4,112,-82.2,110.3],[-82.2,110.3,-108.3,136.1],[-108.3,136.1,-118.8,126.6],[-30.1,13.4,-76.4,11.3],[139.4,239.5,140.2,208.5],[140.2,208.5,129.4,192.1],[129.4,192.1,140.4,180.9],[234.9,239.3,235.6,203.8],[307.3,239.1,307.8,206],[335.7,261.4,365.3,261],[365.3,261,380.3,246.3],[380.3,246.3,380.9,206.2],[335.4,279,366.1,278.5],[366.1,278.5,451.9,222.1],[451.9,222.1,452.5,206.2],[12.1,110.4,41.3,109.8],[41.3,109.8,56.4,123],[56.4,123,66.1,115.3],[12.2,66,41.7,65.4],[12.3,-6.7,41.9,-6.4],[12.4,-77.4,43.2,-77.9],[-30,-58.8,-76.6,-60.5],[-29.8,-130.8,-75.7,-132.3],[12.6,-149.4,43.4,-149.6],[-29.5,-230.1,-76.2,-231.5],[335.5,275.6,364.6,275.5],[364.6,275.5,448.6,221.8],[448.6,221.8,450.5,205.4],[450.5,205.4,454.6,205.7],[454.6,205.7,453.9,222.8],[453.9,222.8,367.3,281.4],[367.3,281.4,335.4,281.7],[335.4,281.7,335.5,275.6],[335.7,259.2,364.8,258],[364.8,258,377.2,246.1],[377.2,246.1,378,206.1],[378,206.1,383.1,206],[383.1,206,382.9,247.5],[382.9,247.5,367,263],[367,263,335.7,263.5],[335.7,263.5,335.7,259.2],[135.1,239.6,136.7,210.3],[136.7,210.3,126.1,191.2],[126.1,191.2,140.2,177.1],[140.2,177.1,143.6,182.2],[143.6,182.2,132.9,193.6],[132.9,193.6,144.8,210.9],[144.8,210.9,144,239.5],[144,239.5,135.1,239.6],[-353.8,253.8,-405.2,253],[-405.2,253,-413.1,219.6],[-413.1,219.6,-413.5,205.4],[-413.5,205.4,-418.9,205.3],[-418.9,205.3,-417.9,221.3],[-417.9,221.3,-408.5,257.6],[-408.5,257.6,-353.7,258.6],[-353.7,258.6,-353.8,253.8],[-340.6,239.5,-347.2,239.5],[-347.2,239.5,-347.3,202.7],[-347.3,202.7,-340.7,202.7],[-340.7,202.7,-340.6,239.5],[-267.5,239.5,-274,239.6],[-274,239.6,-274.2,207.4],[-274.2,207.4,-267.6,207.3],[-267.6,207.3,-267.5,239.5],[12.1,107.7,12.1,112.8],[12.1,112.8,40.6,113.2],[40.6,113.2,40.7,107.1],[40.7,107.1,12.1,107.7],[12.6,-152.2,12.5,-146.2],[12.5,-146.2,50.4,-145.7],[50.4,-145.7,50.5,-151.8],[50.5,-151.8,12.6,-152.2],[12.2,62.8,12.2,68.8],[12.2,68.8,49.9,69.3],[49.9,69.3,50,63.2],[50,63.2,12.2,62.8],[12.3,-9.8,12.3,-3.7],[12.3,-3.7,50.2,-3.3],[50.2,-3.3,50.2,-9.3],[50.2,-9.3,12.3,-9.8],[12.4,-80.5,12.4,-74.4],[12.4,-74.4,50.3,-73.9],[50.3,-73.9,50.4,-80],[50.4,-80,12.4,-80.5],[12.7,-230.7,44.5,-232.1],[-29.4,-301.8,-76.2,-303.3],[12.8,-302.8,43.4,-303.4],[13,-374.5,42.8,-374.9],[12.6,-445.9,43.5,-447.5],[43.5,-447.5,71.9,-474.9],[71.9,-474.9,57.9,-488.5],[-29.2,-374.8,-76.7,-376.5],[-83.1,-593.7,-62.3,-615.4],[-137.5,-647.2,-116.8,-668.6],[-137.5,-578,-167.9,-549.5],[-188.9,-630.3,-219.8,-600.1],[-192,-701,-167.1,-727.4],[-243.3,-684.7,-271.1,-656.7],[-245.7,-753.9,-220.6,-780.7],[-297.1,-738.6,-328.4,-707.8],[-317.2,-769.2,-368.9,-771.2],[-368.9,-771.2,-383.3,-756.6],[-300,-807.5,-275.7,-832.9],[-317.5,-787.5,-341.1,-788.7],[-341.1,-788.7,-341,-870.4],[-341,-870.4,-326.6,-884.4],[95,-620,66.2,-649.5],[102.5,-559.3,129.6,-533.9],[163.4,-620.1,189.3,-595],[147.2,-672,120.3,-699.1],[201.1,-725.8,174.3,-752.7],[248.6,-773.2,220.9,-800.7],[298.7,-823.2,271.2,-851.6],[227.5,-684.2,254.8,-658.4],[288.2,-744.9,315.7,-719.9],[336.9,-804.2,364.1,-804.2],[364.1,-804.2,370.1,-799.9],[370.1,-799.9,385.3,-810.2],[336.9,-839.8,353.5,-865.9],[353.5,-865.9,352.4,-870.7],[352.4,-870.7,363.5,-888.1],[363.5,-888.1,378.6,-898.1],[305.8,-830.3,318.3,-870.7],[318.3,-870.7,321.9,-872.9],[321.9,-872.9,325,-882.6],[325,-882.6,318.8,-895.5],[336.9,-842.4,350,-864.8],[350,-864.8,349.2,-870.5],[349.2,-870.5,362,-890],[362,-890,378.8,-901.6],[378.8,-901.6,380.9,-896.5],[380.9,-896.5,365.5,-886.3],[365.5,-886.3,355.8,-870.5],[355.8,-870.5,356,-864.1],[356,-864.1,336.9,-836.2],[336.9,-836.2,336.9,-842.4],[300.8,-825.3,296.2,-820.7],[296.2,-820.7,267.1,-850.1],[267.1,-850.1,271.6,-854.7],[271.6,-854.7,300.8,-825.3],[251.1,-775.7,246.5,-771.1],[246.5,-771.1,217.2,-800.7],[217.2,-800.7,221.8,-805.3],[221.8,-805.3,251.1,-775.7],[203.6,-728.3,199,-723.7],[199,-723.7,169.6,-753.4],[169.6,-753.4,174.2,-758],[174.2,-758,203.6,-728.3],[149,-673.9,144.4,-669.3],[144.4,-669.3,115,-699.1],[115,-699.1,119.6,-703.7],[119.6,-703.7,149,-673.9],[97.3,-622.2,92.7,-617.6],[92.7,-617.6,62.7,-648],[62.7,-648,67.2,-652.6],[67.2,-652.6,97.3,-622.2],[-85.2,-595.8,-80.7,-591.3],[-80.7,-591.3,-54.6,-618.8],[-54.6,-618.8,-59.3,-623.2],[-59.3,-623.2,-85.2,-595.8],[-139.8,-649.6,-135.3,-645.1],[-135.3,-645.1,-109.2,-672.6],[-109.2,-672.6,-113.8,-677.1],[-113.8,-677.1,-139.8,-649.6],[-195.1,-704.1,-190.6,-699.6],[-190.6,-699.6,-164.4,-727.3],[-164.4,-727.3,-169,-731.7],[-169,-731.7,-195.1,-704.1],[-248.5,-756.7,-244,-752.2],[-244,-752.2,-218,-779.7],[-218,-779.7,-222.6,-784.1],[-222.6,-784.1,-248.5,-756.7],[-302.7,-810.1,-298.1,-805.6],[-298.1,-805.6,-271.9,-833.2],[-271.9,-833.2,-276.6,-837.7],[-276.6,-837.7,-302.7,-810.1],[-317.2,-773,-370,-774.6],[-370,-774.6,-388.4,-755.4],[-388.4,-755.4,-383.1,-751],[-383.1,-751,-367,-768.2],[-367,-768.2,-317.1,-765.9],[-317.1,-765.9,-317.2,-773],[-299.3,-740.8,-294.2,-735.7],[-294.2,-735.7,-318.2,-712.3],[-319.5,-713.7,-331.6,-701.9],[-331.6,-701.9,-334.2,-704.6],[-334.2,-704.6,-322.1,-716.4],[-323.2,-717.5,-299.3,-740.8],[-246,-687.4,-240.9,-682.3],[-240.9,-682.3,-265.7,-658.3],[-266.9,-659.7,-278.6,-648.2],[-278.6,-648.2,-281.2,-650.9],[-281.2,-650.9,-269.1,-662.7],[-270.2,-663.8,-246,-687.4],[-191.3,-632.7,-186.2,-627.6],[-186.2,-627.6,-210.4,-604.1],[-211.6,-605.5,-223.7,-593.7],[-223.7,-593.7,-226.3,-596.4],[-226.3,-596.4,-214.2,-608.2],[-215.3,-609.3,-191.3,-632.7],[-140.3,-580.8,-135.2,-575.7],[-135.2,-575.7,-159.4,-552.1],[-160.7,-553.5,-172.8,-541.7],[-172.8,-541.7,-175.4,-544.4],[-175.4,-544.4,-163.3,-556.1],[-164.4,-557.3,-140.3,-580.8],[12.5,-449.4,12.6,-443.1],[12.6,-443.1,43.5,-443.5],[43.5,-443.5,74.5,-475.5],[74.5,-475.5,59.6,-490.1],[59.6,-490.1,56.4,-486.8],[56.4,-486.8,66.8,-476.2],[66.8,-476.2,41.3,-450.7],[41.3,-450.7,12.5,-449.4],[13,-376.8,13,-370.7],[13,-370.7,50.7,-370.2],[50.7,-370.2,50.8,-376.3],[50.8,-376.3,13,-376.8],[12.8,-304.8,12.8,-298.8],[12.8,-298.8,50.7,-298.3],[50.7,-298.3,50.8,-304.4],[50.8,-304.4,12.8,-304.8],[12.7,-233.3,12.7,-227.3],[12.7,-227.3,50.7,-226.8],[50.7,-226.8,50.8,-232.9],[50.8,-232.9,12.7,-233.3]];
  const cleanArms = [[-415.4,211.5,28.1,-1.819],[-415.5,217.9,28.5,-1.606],[-342.7,210.7,28.7,-1.707],[-342.8,218.6,28.6,-1.581],[-270.8,219.2,27.1,-1.634],[-270.8,211.4,26.4,-1.828],[-198.9,219.4,21.5,-1.561],[-198.9,211.1,21.1,-1.604],[-111.7,133.1,27,-0.825],[-116.4,128.8,25.4,-1.047],[-66,11.7,28.7,-0.052],[-72.3,11.5,27,-0.24],[132.7,188.7,28.9,-2.354],[137.8,183.6,28.7,-2.472],[235.3,219.3,28.1,-1.585],[235.5,210.6,27.2,-1.608],[307.6,218.9,26.3,-1.59],[307.7,212,26.1,-1.791],[380.7,218.3,23.1,-1.597],[380.8,211.5,22.5,-1.602],[452.1,218.2,26.4,-1.541],[452.3,211.3,25.2,-1.718],[60.1,120,18.9,-2.735],[39.6,65.5,18.2,2.512],[40.2,-6.5,23,-3.094],[32.5,-6.5,23,-3.081],[40.5,-77.8,23.5,-3.086],[33.4,-77.7,25.3,-3.051],[-65.5,-60.1,25.2,0.02],[-72.5,-60.4,24.7,-0.208],[-65.9,-131.9,20.4,0.034],[-73.2,-132.2,19.8,0.03],[40.5,-149.6,23.4,-3.103],[33,-149.5,23.5,-3.056],[-66,-231.2,24.8,0.024],[-72.3,-231.4,25.1,-0.208],[33.9,-231.6,26.3,-3.081],[41,-231.9,25.3,3.13],[-64,-302.9,25.3,-0.036],[-70.7,-303.2,24.7,-0.216],[33,-303.2,24.1,-3.054],[40.4,-303.3,22.6,-3.093],[33.9,-374.8,24.5,-3.06],[40.6,-374.9,23.7,-3.099],[65.6,-481.1,26.6,2.06],[60.9,-485.6,27.7,2.31],[-66,-376.1,23.6,0.085],[-72.6,-376.4,23.3,-0.256],[-63.9,-427,20.1,-3.092],[-71.5,-427.1,20.4,-3.083],[-66.2,-611.3,21.9,-2.327],[-71.1,-606.3,21.1,-2.289],[-120.1,-665.2,23.8,-2.437],[-124.5,-660.6,22.5,-2.284],[-160.6,-556.3,28.9,0.834],[-165.3,-551.9,28.1,0.649],[-211.3,-608.4,21.2,0.899],[-216.1,-603.8,20.9,0.867],[-171.9,-722.2,25,-2.614],[-178.2,-715.6,25.5,-2.431],[-262.9,-664.9,23.6,0.797],[-267.4,-660.4,23.5,0.665],[-223.4,-777.7,22.3,-2.328],[-230.7,-769.9,21.7,-2.304],[-317.3,-718.7,22.6,0.792],[-324.2,-711.9,22.1,0.795],[-372.6,-767.4,24.6,0.823],[-378.2,-761.8,24.5,0.803],[-287.2,-820.9,26.8,-2.38],[-281,-827.4,25.4,-2.454],[-338,-873.3,21.2,-2.336],[-332.2,-878.9,21.9,-2.321],[75.5,-640,24.4,-0.84],[69.9,-645.7,23.3,-1.034],[120.7,-542.3,28,2.452],[124.8,-538.4,27.1,2.286],[185,-599.2,28,2.409],[180.5,-603.5,28.2,2.386],[127.6,-691.7,23.8,-0.845],[122.8,-696.6,25.3,-1.026],[181.2,-745.8,26.5,-0.799],[176.6,-750.4,27.1,-0.98],[228.7,-792.9,23.1,-0.804],[223.8,-797.9,23.8,-1.032],[278.4,-844.1,21,-0.762],[274,-848.7,23.4,-0.983],[244.5,-668.2,26,2.614],[250.1,-662.9,24.9,2.39],[253.1,-660.1,24.2,2.227],[306.5,-728.2,28.9,2.533],[311.6,-723.5,26.7,2.428],[375,-803.3,23.8,-2.454],[380.3,-806.9,21.8,-2.666],[369.1,-891.8,24.3,-2.429],[374.2,-895.2,23.5,-2.678],[323.7,-885.4,21.7,-0.975],[320.6,-891.9,23.3,-1.128]];
  const gates = [[1,-190.1,245.2],[2,-262.4,245.1],[3,-335.3,245.1],[4,-348,256.8],[5,143.4,243.7],[6,244.3,243.4],[7,313,243.3],[8,330.2,252],[9,329.8,275.1],[10,3.7,108.3],[11,-27.4,108.7],[12,3.8,61.7],[23,-27.1,8.2],[24,4,-9.6],[25,-26.9,-63.5],[26,6.4,-80.9],[27,-26.8,-134.7],[29,-26.5,-232.8],[30,6.7,-234.3],[31,-26.4,-306.9],[32,6.8,-306.2],[33,-26.2,-378.2],[34,6.9,-377.5],[35,-25.7,-447.8],[36,6.5,-450.5],[40,-82.9,-589.4],[41,-130.8,-577.8],[42,-137.7,-643.5],[43,-184.6,-631.7],[44,-190.9,-695.9],[45,-237.2,-684.3],[46,-245.1,-749.4],[47,-292.3,-739.5],[48,-299.2,-802.6],[49,-315.2,-775.7],[50,-315.5,-795.1],[60,106.5,-567],[61,103.5,-624.2],[62,167.6,-628.1],[63,154.5,-676.3],[64,232.4,-692.9],[65,208.3,-730],[66,292.1,-752.5],[67,255.3,-776.8],[68,333.3,-803.6],[69,300.1,-821.5],[70,333.4,-839.3],[71,321.6,-843.1]];

  // All 233 fixed enclosed connector bridge segments (single InstancedMesh -> 1 draw call!)
  const pierGeo = new T.BoxGeometry(3.0, 2.75, 1.0);
  const pierInst = new T.InstancedMesh(pierGeo, [
    pierBridgeMat, pierBridgeMat, fasciaMat, concreteMat, fasciaMat, fasciaMat,
  ], fixedSegs.length);
  const pierPostGeo = new T.CylinderGeometry(0.40, 0.46, 5.4, 6);
  const pierPostInst = new T.InstancedMesh(pierPostGeo, concreteMat, fixedSegs.length);
  for (let i = 0; i < fixedSegs.length; i++) {
    const [x0, z0, x1, z1] = fixedSegs[i];
    const len = Math.hypot(x1 - x0, z1 - z0);
    const ang = Math.atan2(x1 - x0, z1 - z0);
    _d.position.set((x0 + x1) * 0.5, 6.55, (z0 + z1) * 0.5);
    _d.rotation.set(0, ang, 0);
    _d.scale.set(1, 1, len + 0.5);
    _d.updateMatrix();
    pierInst.setMatrixAt(i, _d.matrix);

    _d.position.set(x1, 2.7, z1);
    _d.rotation.set(0, 0, 0);
    _d.scale.set(1, 1, 1);
    _d.updateMatrix();
    pierPostInst.setMatrixAt(i, _d.matrix);
  }
  pierInst.instanceMatrix.needsUpdate = true;
  pierInst.castShadow = pierInst.receiveShadow = true;
  pierPostInst.instanceMatrix.needsUpdate = true;
  aerobridges.add(pierInst, pierPostInst);

  // In distant "map" mode only: lightweight single-box InstancedMesh aerobridges (1 draw call!)
  // In mapExterior & viewer: close/details.js swaps in all 97 Blender-sculpted hkiaAerobridge instances!
  if (far) {
    const farJetGeo = new T.BoxGeometry(2.6, 2.5, 1.0);
    const farJetInst = new T.InstancedMesh(farJetGeo, pierBridgeMat, cleanArms.length);
    for (let i = 0; i < cleanArms.length; i++) {
      const [rx, rz, len, ang] = cleanArms[i];
      _d.position.set(rx + Math.sin(ang) * len * 0.5, 6.0, rz + Math.cos(ang) * len * 0.5);
      _d.rotation.set(0, ang, 0);
      _d.scale.set(1, 1, len);
      _d.updateMatrix();
      farJetInst.setMatrixAt(i, _d.matrix);
    }
    farJetInst.instanceMatrix.needsUpdate = true;
    aerobridges.add(farJetInst);
  }

  // =========================================================================
  // 8. ELEVATED DEPARTURES DROP-OFF VIADUCT (暢航路 Cheong Hong Road, L7 Y = 15.0m)
  // =========================================================================
  const vDeck = new T.Mesh(new T.BoxGeometry(520, 1.35, 31.0), [
    concreteMat, concreteMat, roadMat, concreteMat, concreteMat, concreteMat,
  ]);
  vDeck.position.set(0, 14.32, 455.5);
  vDeck.castShadow = vDeck.receiveShadow = true;
  if (roadTex) { roadTex.repeat.set(12, 1); }
  viaduct.add(vDeck);

  // Concrete side parapet along outer viaduct edge (Z = 470.5) & elevated median drop-off island (Z = 454.5)
  const vParapet = new T.Mesh(new T.BoxGeometry(520, 1.05, 0.7), concreteMat);
  vParapet.position.set(0, 15.5, 470.6);
  viaduct.add(vParapet);
  const vIsland = new T.Mesh(new T.BoxGeometry(360, 0.25, 4.4), concreteMat);
  vIsland.position.set(-4, 15.12, 454.5);
  viaduct.add(vIsland);

  // Sculpted tapered viaduct support piers descending to ground (Y = 0..13.7, every 26m along X)
  const vPierGeo = new T.CylinderGeometry(1.15, 0.85, 13.7, 10);
  const vPiers = [];
  for (let x = -234; x <= 234; x += 26) {
    vPiers.push([x, 444.5], [x, 464.5]);
  }
  const vPierInst = new T.InstancedMesh(vPierGeo, concreteMat, vPiers.length);
  for (let i = 0; i < vPiers.length; i++) {
    _d.position.set(vPiers[i][0], 6.85, vPiers[i][1]);
    _d.rotation.set(0, 0, 0);
    _d.scale.set(1, 1, 1);
    _d.updateMatrix();
    vPierInst.setMatrixAt(i, _d.matrix);
  }
  vPierInst.instanceMatrix.needsUpdate = true;
  vPierInst.castShadow = vPierInst.receiveShadow = true;
  viaduct.add(vPierInst);

  // Sloped North & South approach viaduct ramps descending gently toward airport road network
  for (const s of [-1, 1]) {
    const ramp = new T.Mesh(new T.BoxGeometry(92, 1.25, 22), concreteMat);
    ramp.position.set(s * 304, 10.6, 455.5);
    ramp.rotation.z = -s * 0.08;
    viaduct.add(ramp);
  }

  // Far-only simplified drop-off canopy strip (close tiers load Blender hkiaDropoffCanopy!)
  if (far) {
    const farCanopy = new T.Mesh(new T.BoxGeometry(320, 0.6, 10.2), fasciaMat);
    farCanopy.position.set(-6, 19.6, 454.5);
    viaduct.add(farCanopy);
  }

  // =========================================================================
  // 9. VIEWER-ONLY CONTOURED AIRSIDE APRON TARMAC & LANDSIDE LOWER ROADWAY GROUND
  // Tight contoured shape keeps viewer bounding box faithful to T1 (~860 x 1420m) & avoids blank grey desert east of viaduct!
  // =========================================================================
  if (!far && !atlas) {
    const apronTex = hk.canvas(512, 512, (c, w, h) => {
      c.fillStyle = "#8a8f92";
      c.fillRect(0, 0, w, h);
      c.strokeStyle = "rgba(65,68,72,0.22)";
      c.lineWidth = 2;
      for (let i = 0; i < w; i += 32) {
        c.beginPath(); c.moveTo(i, 0); c.lineTo(i, h); c.stroke();
        c.beginPath(); c.moveTo(0, i); c.lineTo(w, i); c.stroke();
      }
      c.strokeStyle = "rgba(218,176,52,0.48)";
      c.lineWidth = 4;
      for (let i = 128; i < w; i += 256) {
        c.beginPath(); c.moveTo(0, i); c.lineTo(w, i); c.stroke();
      }
    });
    apronTex.wrapS = apronTex.wrapT = T.RepeatWrapping;
    apronTex.repeat.set(0.012, 0.012);

    // Contoured Y-shaped airside tarmac apron polygon hugging T1 gates & Sky Bridge taxiway cleanly!
    const apronShape = new T.Shape();
    const apPts = [
      [-430, 325], [-430, 175], [-165, 130], [-145, -455],
      [-405, -720], [-405, -905], [-260, -905], [-12, -650],
      [285, -935], [415, -935], [415, -720], [160, -455],
      [155, -145], [325, -145], [325, 115], [415, 175],
      [415, 325], [225, 325], [225, 425], [-225, 425], [-225, 325],
    ];
    apronShape.moveTo(apPts[0][0], -apPts[0][1]);
    for (let i = 1; i < apPts.length; i++) apronShape.lineTo(apPts[i][0], -apPts[i][1]);
    apronShape.closePath();
    const apronGeo = new T.ShapeGeometry(apronShape);
    apronGeo.rotateX(-Math.PI / 2);
    const apronMesh = new T.Mesh(
      apronGeo,
      new T.MeshStandardMaterial({ map: apronTex, roughness: 0.90, metalness: 0.02 })
    );
    apronMesh.position.y = -0.04;
    apronMesh.receiveShadow = true;
    apron.add(apronMesh);

    // Landside lower Cheong Tat Road & landscaped forecourt strip strictly beneath the elevated L7 Departures Viaduct
    const landRoad = new T.Mesh(
      new T.PlaneGeometry(660, 72),
      new T.MeshStandardMaterial({ color: 0x454a50, roughness: 0.90 })
    );
    landRoad.rotation.x = -Math.PI / 2;
    landRoad.position.set(0, -0.04, 456);
    landRoad.receiveShadow = true;
    apron.add(landRoad);
  }

  // =========================================================================
  // 10. LOAD CLOSE-UP & VIEWER BLENDER ASSETS + INTERIOR + SIGNAGE + NIGHT LIGHTS
  // =========================================================================
  if (!far && typeof window.buildHkiaCloseDetails === "function") {
    window.buildHkiaCloseDetails({
      T, root, hk,
      groups: { terminal, skybridge, aerobridges, viaduct, apron, landscaping },
      mats: { roofMat, soffitMat, skylightMat, curtainMat, fasciaMat, concreteMat },
      geom: { X_BASE, SPAN, HALF, archY, xC, fixedSegs, cleanArms, gates },
      nightGroup,
      dayGlassMats,
    });
  }

  hk.finish();

  // =========================================================================
  // 11. VIEWER CAMERAS (8 curated architectural viewpoints; wide views use Orthographic far=4200!)
  // =========================================================================
  root.userData.detailViews = {
    orbit: {
      target: [-8, 14, -180],
      theta: 0.62, phi: 1.02,
      span: 820, frameWidth: 1180,
      mobile: { span: 1180, frameWidth: 780 },
      note: "1.31 公里 Y 形客運大樓全景 · 129 組 36 米跨桶形拱頂與天際走廊",
    },
    dropoff: {
      target: [-8, 22, 434],
      theta: -1.14, phi: 1.46,
      distance: 132, fieldOfView: 40,
      note: "暢航路 L7 離港高架落客區 · 懸挑圓鼻拱頂、張拉膜蝶形雨棚與入口招牌",
    },
    canopy: {
      target: [22.8, 20.2, 424.5],
      theta: -0.44, phi: 1.50,
      distance: 46, fieldOfView: 44,
      note: "3 號離港入口玻璃門廳、「香港國際機場」標牌與 28 米懸挑拱底鋼網",
    },
    checkin: {
      target: [-8.6, 20.8, 358],
      theta: 0.08, phi: 1.51,
      distance: 52, fieldOfView: 54,
      note: "L7 離境登記大堂內部 · 登記行段 A–K、拱形鋼格桁架與 Y 形柱頭",
    },
    concourse: {
      target: [56, 18, -50],
      theta: 0.85, phi: 1.18,
      span: 290, frameWidth: 480,
      note: "中央客運廊與 28 米淨空「天際走廊」跨滑行道全景",
    },
    westy: {
      target: [-8, 14, -615],
      theta: -0.78, phi: 1.06,
      span: 430, frameWidth: 680,
      note: "西大堂 Y 形分叉與西北／西南客運廊階梯式平行桶形拱頂",
    },
    gates: {
      target: [-178, 13, -648],
      theta: -0.78, phi: 1.47,
      distance: 145, fieldOfView: 40,
      note: "西南客運廊 40–48 號閘口 · 弧形玻璃幕牆、雙臂登機橋與停機坪燈塔",
    },
    night: {
      target: [-12, 21, 412],
      theta: -0.76, phi: 1.41,
      distance: 195, fieldOfView: 42,
      exposure: 0.72,
      lightScale: [0.22, 0.25, 0.28],
      note: "東大堂與高架落客區夜景 · 拱頂反射燈槽與玻璃幕牆暖光透射",
    },
  };

  root.userData.setPreviewView = function(id) {
    const isNight = id === "night";
    nightGroup.visible = isNight;
    hk.strength.value = isNight ? 0.15 : 1.0;
    soffitMat.emissive.setHex(isNight ? 0xffdfa0 : 0x6c7278);
    soffitMat.emissiveIntensity = far ? 0.0 : (isNight ? 0.78 : 0.54);
    for (const m of dayGlassMats) {
      if (m === curtainMat) {
        m.emissive.setHex(isNight ? 0xffcb78 : 0x000000);
        m.emissiveIntensity = isNight ? 0.56 : 0.0;
      } else if (m === skylightMat) {
        m.emissive.setHex(isNight ? 0xffd28a : 0x000000);
        m.emissiveIntensity = isNight ? 0.52 : 0.0;
      } else if (m === skyBridgeGlassMat) {
        m.emissive.setHex(isNight ? 0x62a8f5 : 0x000000);
        m.emissiveIntensity = isNight ? 0.48 : 0.0;
      }
    }
  };

  return root;
};
