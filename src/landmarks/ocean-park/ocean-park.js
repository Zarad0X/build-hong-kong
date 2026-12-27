/* Ocean Park Hong Kong (香港海洋公園 · The Waterfront & Cable Car Station)
 * 180 Wong Chuk Hang Road, Southern District, Hong Kong Island.
 * Opened 1977; Aqua City Master Redevelopment opened Jan 2011 (PGAV Destinations / Aedas / Leighton Asia).
 * Target visual state: 2023-2025 (verified against dated Wikimedia Commons photographs of 2023-04, 2024-04, 2025-06).
 * Coordinates: [114.174595, 22.24645], heading = 180° (+Z North/Main Entrance, -Z South/Grand Aquarium & Brick Hill,
 * +X West, -X East/Aqua City Lagoon & Cable Car Waterfront Station).
 * X = 0 aligns strictly with the Main Entrance Plaza & Wave Canopy ceremonial North-South axis.
 * Elevation datum: y = 0.00 m at surrounding Wong Chuk Hang / Ocean Park Rd street level (MapLibre basemap);
 *                  y = 0.92 m at Aqua City Plaza deck (with 0.56 m recessed Lagoon basin y = 0.06..0.62 m);
 *                  y = 0.16 m at East Waterfront Plaza / Old Hong Kong / Sea Life Carousel ground level.
 * Outer perimeter slopes and vertex-alpha feathers seamlessly to y = 0.015 m over 16 m into the basemap.
 */
window.buildOceanPark = function buildOceanPark(detail) {
  const T = window.THREE;
  const root = new T.Group();
  root.name = "ocean_park_root";
  const far = detail === "map";
  const isViewer = detail === undefined;
  const hk = window.makeHKFinishes(root, detail);
  const P = window.HK_PROPS;
  const PI = Math.PI;

  const Y_LAGOON_FLOOR = 0.06;
  const Y_WATER = 0.62;
  const Y_PLAZA = 0.92;
  const Y_WF = 0.16;

  // Origin X shift: places Main Entrance Wave Canopy centerline (114.174595°E) strictly on X = 0.
  const OX = -77.9;
  const sx = x => x + OX;
  const shiftPoly = pts => pts.map(([x, z]) => [x + OX, z]);

  // Deterministic PRNG
  let seed = 19770110;
  const rand = () => ((seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296);

  function mkGroup(name, parent = root) {
    const g = new T.Group();
    g.name = name;
    parent.add(g);
    return g;
  }

  // Clickable architectural groups
  const gEntrance = mkGroup("ocean_park_entrance");
  const gArcades = mkGroup("ocean_park_arcades");
  const gAquarium = mkGroup("ocean_park_aquarium");
  const gPavCarousel = mkGroup("ocean_park_applause_carousel");
  const gCableStation = mkGroup("ocean_park_cable_car_station");

  // Non-clickable scenery groups (matching landmark.json scenery)
  const gPodium = mkGroup("ocean_park_podium_and_plazas");
  const gLagoon = mkGroup("ocean_park_lagoon_water");
  const gHillCable = mkGroup("ocean_park_hillside_and_cable");

  // Night illumination overlay (toggled in setPreviewView)
  const gNight = mkGroup("ocean_park_night_lights");
  gNight.visible = false;

  // Shared instancing helper for lean draw calls
  const unitBox = new T.BoxGeometry(1, 1, 1);
  const unitCyl = new T.CylinderGeometry(1, 1, 1, 14);
  const unitCyl8 = new T.CylinderGeometry(1, 1, 1, 8);
  const dummy = new T.Object3D();
  const batches = new Map();

  function pushInst(parent, geo, mat, x, y, z, scaleX, scaleY, scaleZ, rx = 0, ry = 0, rz = 0) {
    const key = parent.uuid + "|" + geo.uuid + "|" + mat.uuid;
    let b = batches.get(key);
    if (!b) { b = { parent, geo, mat, mats: [] }; batches.set(key, b); }
    dummy.position.set(x, y, z);
    dummy.rotation.set(rx, ry, rz);
    dummy.scale.set(scaleX, scaleY, scaleZ);
    dummy.updateMatrix();
    b.mats.push(dummy.matrix.clone());
  }

  function addBox(parent, mat, x, y, z, w, h, d, ry = 0, rx = 0, rz = 0) {
    pushInst(parent, unitBox, mat, x, y, z, w, h, d, rx, ry, rz);
  }

  function addCyl(parent, mat, x, y, z, r, h, rx = 0, rz = 0, hiRes = true) {
    pushInst(parent, hiRes && !far ? unitCyl : unitCyl8, mat, x, y, z, r, h, r, rx, 0, rz);
  }

  function flushBatches() {
    for (const { parent, geo, mat, mats } of batches.values()) {
      if (mats.length === 1) {
        const m = new T.Mesh(geo, mat);
        m.applyMatrix4(mats[0]);
        parent.add(m);
      } else {
        const im = new T.InstancedMesh(geo, mat, mats.length);
        for (let i = 0; i < mats.length; i++) im.setMatrixAt(i, mats[i]);
        im.instanceMatrix.needsUpdate = true;
        parent.add(im);
      }
    }
    batches.clear();
  }

  // Polygon extrusion helper (supports hole polygons so Aqua City Lagoon is truly recessed)
  function extrudePoly(pts, yBase, height, bevel = 0, holes = []) {
    const sh = new T.Shape();
    sh.moveTo(pts[0][0], -pts[0][1]);
    for (let i = 1; i < pts.length; i++) sh.lineTo(pts[i][0], -pts[i][1]);
    sh.closePath();
    for (const hPts of holes) {
      const hp = new T.Path();
      hp.moveTo(hPts[0][0], -hPts[0][1]);
      for (let i = 1; i < hPts.length; i++) hp.lineTo(hPts[i][0], -hPts[i][1]);
      hp.closePath();
      sh.holes.push(hp);
    }
    const g = new T.ExtrudeGeometry(sh, {
      depth: height,
      bevelEnabled: bevel > 0,
      bevelThickness: bevel,
      bevelSize: bevel,
      bevelSegments: bevel > 0 ? 2 : 0,
    });
    g.rotateX(-PI / 2);
    g.translate(0, yBase, 0);
    return g;
  }

  function addPoly(parent, mat, pts, yBase, height, bevel = 0, holes = []) {
    const m = new T.Mesh(extrudePoly(pts, yBase, height, bevel, holes), mat);
    parent.add(m);
    return m;
  }

  // Flat top-only polygon surface (zero thick extruded perimeter side slab!)
  function addPolyTop(parent, mat, pts, yTop, holes = []) {
    const sh = new T.Shape();
    sh.moveTo(pts[0][0], -pts[0][1]);
    for (let i = 1; i < pts.length; i++) sh.lineTo(pts[i][0], -pts[i][1]);
    sh.closePath();
    for (const hPts of holes) {
      const hp = new T.Path();
      hp.moveTo(hPts[0][0], -hPts[0][1]);
      for (let i = 1; i < hPts.length; i++) hp.lineTo(hPts[i][0], -hPts[i][1]);
      hp.closePath();
      sh.holes.push(hp);
    }
    const g = new T.ShapeGeometry(sh);
    g.rotateX(-PI / 2);
    g.translate(0, yTop, 0);
    const m = new T.Mesh(g, mat);
    parent.add(m);
    return m;
  }

  // Vertical wall strip along an open or closed polyline (used ONLY for the interior recessed Lagoon basin wall and internal Aqua City -> East Waterfront step!)
  function addWallStrip(parent, mat, pts, yBot, yTop, closed = false, flip = false) {
    const segs = closed ? pts.length : pts.length - 1;
    const pos = [], uvs = [], idx = [];
    let uAcc = 0;
    for (let i = 0; i < segs; i++) {
      const [x0, z0] = pts[i];
      const [x1, z1] = pts[(i + 1) % pts.length];
      const len = Math.hypot(x1 - x0, z1 - z0);
      const base = i * 4;
      pos.push(x0, yBot, z0, x1, yBot, z1, x1, yTop, z1, x0, yTop, z0);
      uvs.push(uAcc, 0, uAcc + len, 0, uAcc + len, yTop - yBot, uAcc, yTop - yBot);
      if (flip) idx.push(base, base + 2, base + 1, base, base + 3, base + 2);
      else idx.push(base, base + 1, base + 2, base, base + 2, base + 3);
      uAcc += len;
    }
    const g = new T.BufferGeometry();
    g.setAttribute("position", new T.Float32BufferAttribute(pos, 3));
    g.setAttribute("uv", new T.Float32BufferAttribute(uvs, 2));
    g.setIndex(idx);
    g.computeVertexNormals();
    const m = new T.Mesh(g, mat);
    parent.add(m);
    return m;
  }

  // Seamless 2-band RGBA vertex-alpha feathered ground apron around the outer boundary of the park.
  // Eliminates ANY hard cut-slab edge on map.png / map-top.png / map-close.png by sloping gently to y = 0.015 m
  // and fading vertex alpha smoothly from 1.0 -> 0.42 -> 0.0 over 16 m into the basemap!
  function buildFeatheredSkirt(pts, yInnerFn, yMid, yOut, dMid, dOut, baseMat, outwardSign) {
    const n = pts.length;
    const pos = [], norm = [], uvs = [], col = [], idx = [];
    const normals = [];
    for (let i = 0; i < n; i++) {
      const hasPrev = i > 0;
      const hasNext = i < n - 1;
      let nx = 0, nz = 0;
      if (hasPrev) {
        const dx = pts[i][0] - pts[i - 1][0], dz = pts[i][1] - pts[i - 1][1];
        const l = Math.hypot(dx, dz) || 1;
        nx += outwardSign * (dz / l); nz += outwardSign * (-dx / l);
      }
      if (hasNext) {
        const dx = pts[i + 1][0] - pts[i][0], dz = pts[i + 1][1] - pts[i][1];
        const l = Math.hypot(dx, dz) || 1;
        nx += outwardSign * (dz / l); nz += outwardSign * (-dx / l);
      }
      const nl = Math.hypot(nx, nz) || 1;
      const miter = (hasPrev && hasNext) ? Math.min(1.38, 1.0 / Math.max(0.55, nl * 0.5)) : 1.0;
      normals.push([(nx / nl) * miter, (nz / nl) * miter]);
    }
    for (let i = 0; i < n; i++) {
      const [x, z] = pts[i];
      const [nx, nz] = normals[i];
      const y0 = typeof yInnerFn === "function" ? yInnerFn(i) : yInnerFn;
      const xm = x + nx * dMid, zm = z + nz * dMid;
      const xo = x + nx * dOut, zo = z + nz * dOut;
      pos.push(x, y0, z, xm, yMid, zm, xo, yOut, zo);
      // Force strictly upward (0,1,0) vertex normals so daylight shading matches the flat deck 100% seamlessly with ZERO seam line!
      norm.push(0, 1, 0, 0, 1, 0, 0, 1, 0);
      uvs.push(x, -z, xm, -zm, xo, -zo);
      if (far) {
        col.push(1, 1, 1, 1.0, 0.78, 0.80, 0.84, 0.34, 0.56, 0.60, 0.66, 0.0);
      } else {
        col.push(1, 1, 1, 1.0, 1, 1, 1, 0.38, 1, 1, 1, 0.0);
      }
    }
    for (let i = 0; i < n - 1; i++) {
      const a0 = i * 3, a1 = a0 + 1, a2 = a0 + 2;
      const b0 = (i + 1) * 3, b1 = b0 + 1, b2 = b0 + 2;
      idx.push(a0, a1, b1, a0, b1, b0);
      idx.push(a1, a2, b2, a1, b2, b1);
    }
    const g = new T.BufferGeometry();
    g.setAttribute("position", new T.Float32BufferAttribute(pos, 3));
    g.setAttribute("normal", new T.Float32BufferAttribute(norm, 3));
    g.setAttribute("uv", new T.Float32BufferAttribute(uvs, 2));
    g.setAttribute("color", new T.Float32BufferAttribute(col, 4));
    g.setIndex(idx);
    const mFade = baseMat.clone();
    mFade.vertexColors = true;
    mFade.transparent = true;
    mFade.depthWrite = false;
    mFade.side = T.DoubleSide;
    const mesh = new T.Mesh(g, mFade);
    mesh.renderOrder = -1;
    gPodium.add(mesh);
    return mesh;
  }

  // -------------------------------------------------------------------------
  // TEXTURES & MATERIALS (verified from 2023-2025 Ocean Park photos)
  // -------------------------------------------------------------------------
  function mkTex(w, h, draw, repX = 1, repY = 1, allowFar = false) {
    if (far && !allowFar) return null;
    const t = hk.canvas(w, h, draw);
    t.wrapS = t.wrapT = T.RepeatWrapping;
    t.repeat.set(repX, repY);
    return t;
  }

  // Aerial & roof procedural weathering textures (active in BOTH far & close so ZERO roofs or grounds ever read as flat single-color slabs!)
  const plazaAerialTex = mkTex(256, 256, (c, w, h) => {
    const r = hk.rng(197701);
    c.fillStyle = "#988470"; c.fillRect(0, 0, w, h);
    for (let y = 0; y < h; y += 16) {
      for (let x = 0; x < w; x += 16) {
        const k = r();
        c.fillStyle = k < 0.35 ? "#8b7663" : k < 0.72 ? "#a28d78" : "#806c5b";
        c.fillRect(x, y, 15, 15);
      }
    }
    // Subtle multi-tone wave-brick & stone patina streaks
    c.strokeStyle = "rgba(88,62,52,0.22)"; c.lineWidth = 4;
    for (let y = 24; y < h; y += 64) {
      c.beginPath();
      for (let x = 0; x <= w; x += 12) c.lineTo(x, y + Math.sin(x / w * PI * 4) * 14);
      c.stroke();
    }
    for (let i = 0; i < 900; i++) {
      c.fillStyle = r() < 0.5 ? "rgba(40,32,26,0.10)" : "rgba(235,220,200,0.08)";
      c.fillRect(r() * w, r() * h, 3 + r() * 6, 3 + r() * 6);
    }
  }, 0.055, 0.055, true);

  const plazaEastAerialTex = mkTex(256, 256, (c, w, h) => {
    const r = hk.rng(197702);
    c.fillStyle = "#5f5b55"; c.fillRect(0, 0, w, h);
    for (let y = 0; y < h; y += 16) {
      for (let x = 0; x < w; x += 24) {
        const v = 78 + Math.floor(r() * 34);
        c.fillStyle = `rgb(${v + 4},${v + 1},${v - 4})`;
        c.fillRect(x + ((y / 16) % 2) * 12, y, 22, 15);
      }
    }
    for (let i = 0; i < 800; i++) {
      c.fillStyle = r() < 0.5 ? "rgba(25,28,30,0.14)" : "rgba(180,174,164,0.08)";
      c.fillRect(r() * w, r() * h, 4 + r() * 8, 3 + r() * 5);
    }
  }, 0.06, 0.06, true);

  const roofMembraneTex = mkTex(256, 256, (c, w, h) => {
    const r = hk.rng(197703);
    c.fillStyle = "#98938b"; c.fillRect(0, 0, w, h);
    for (let y = 0; y < h; y += 32) {
      for (let x = 0; x < w; x += 32) {
        const v = 134 + Math.floor(r() * 28);
        c.fillStyle = `rgb(${v + 4},${v + 1},${v - 4})`;
        c.fillRect(x + 1, y + 1, 30, 30);
      }
    }
    // Expansion joints, gravel weathering & subtle water-runoff stains
    c.strokeStyle = "rgba(58,56,52,0.42)"; c.lineWidth = 2;
    for (let g = 0; g <= w; g += 32) {
      c.beginPath(); c.moveTo(g, 0); c.lineTo(g, h); c.stroke();
      c.beginPath(); c.moveTo(0, g); c.lineTo(w, g); c.stroke();
    }
    for (let i = 0; i < 1200; i++) {
      c.fillStyle = r() < 0.55 ? "rgba(42,40,36,0.12)" : "rgba(225,222,216,0.10)";
      c.fillRect(r() * w, r() * h, 2 + r() * 7, 2 + r() * 6);
    }
  }, 0.08, 0.08, true);

  const applauseRoofTex = mkTex(256, 256, (c, w, h) => {
    const r = hk.rng(197704);
    c.fillStyle = "#5a8c7e"; c.fillRect(0, 0, w, h);
    for (let x = 0; x < w; x += 16) {
      const v = Math.floor((r() - 0.5) * 18);
      c.fillStyle = `rgb(${86 + v},${136 + v},${122 + v})`;
      c.fillRect(x + 1, 0, 14, h);
      c.fillStyle = "rgba(28,52,46,0.42)";
      c.fillRect(x, 0, 2, h);
    }
    for (let y = 0; y < h; y += 48) {
      c.fillStyle = "rgba(24,46,40,0.28)";
      c.fillRect(0, y, w, 2);
    }
    for (let i = 0; i < 700; i++) {
      c.fillStyle = r() < 0.5 ? "rgba(20,40,34,0.10)" : "rgba(190,224,212,0.08)";
      c.fillRect(r() * w, r() * h, 3 + r() * 6, 3 + r() * 8);
    }
  }, 0.09, 0.09, true);

  const terracottaRoofTex = mkTex(256, 256, (c, w, h) => {
    const r = hk.rng(197705);
    c.fillStyle = "#b57a5a"; c.fillRect(0, 0, w, h);
    for (let y = 0; y < h; y += 16) {
      for (let x = 0; x < w; x += 16) {
        const d = Math.floor((r() - 0.5) * 26);
        c.fillStyle = `rgb(${182 + d},${120 + Math.round(d * 0.7)},${88 + Math.round(d * 0.6)})`;
        c.fillRect(x + 1, y + 1, 14, 14);
      }
      c.fillStyle = "rgba(68,36,24,0.34)";
      c.fillRect(0, y, w, 2);
    }
  }, 3, 3, true);

  const yellowDrumTex = mkTex(256, 128, (c, w, h) => {
    c.fillStyle = "#dad094"; c.fillRect(0, 0, w, h);
    for (let x = 0; x < w; x += 8) {
      c.fillStyle = x % 16 === 0 ? "rgba(255,252,235,0.24)" : "rgba(110,96,52,0.22)";
      c.fillRect(x, 0, 4, h);
    }
  }, 4, 1, true);

  const wavePierTex = mkTex(256, 256, (c, w, h) => {
    c.fillStyle = "#eef1f4";
    c.fillRect(0, 0, w, h);
    c.fillStyle = "#194d96";
    for (let band = 0; band < 6; band++) {
      const y0 = band * 42 + 6;
      c.beginPath();
      c.moveTo(0, y0);
      for (let x = 0; x <= w; x += 8) c.lineTo(x, y0 + Math.sin(x / w * PI * 4) * 5.5);
      for (let x = w; x >= 0; x -= 8) c.lineTo(x, y0 + 20 + Math.sin(x / w * PI * 4 + 0.5) * 5.5);
      c.closePath();
      c.fill();
    }
    // Subtle weathering speckle
    for (let i = 0; i < 600; i++) {
      c.fillStyle = `rgba(30,40,55,${(rand() * 0.06).toFixed(3)})`;
      c.fillRect(rand() * w, rand() * h, 3, 2);
    }
  }, 1, 1);

  const solarTex = mkTex(256, 256, (c, w, h) => {
    c.fillStyle = "#486382";
    c.fillRect(0, 0, w, h);
    for (let y = 0; y < h; y += 64) {
      for (let x = 0; x < w; x += 32) {
        const g = c.createLinearGradient(x, y, x + 32, y + 64);
        g.addColorStop(0, "#56799e");
        g.addColorStop(1, "#3b5676");
        c.fillStyle = g;
        c.fillRect(x + 2, y + 2, 28, 60);
      }
    }
    c.strokeStyle = "rgba(208,224,240,0.68)";
    c.lineWidth = 2.5;
    for (let x = 0; x <= w; x += 32) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, h); c.stroke(); }
    for (let y = 0; y <= h; y += 64) { c.beginPath(); c.moveTo(0, y); c.lineTo(w, y); c.stroke(); }
  }, 4, 4);

  const mat = (color, roughness = 0.72, extra = {}) => new T.MeshStandardMaterial({ color, roughness, ...extra });

  // Architectural surfaces: realistic weathered colours verified against 2023-2025 photos (F6, F7, F8, F11, F19)
  const mCanopyPTFE = mat("#f3f1ea", 0.44, { metalness: 0.04, side: T.DoubleSide });
  const mSteelWhite = mat("#e3e6e8", 0.34, { metalness: 0.46 });
  const mSteelTrussBlue = mat("#86add0", 0.40, { metalness: 0.44 });
  const mSteelDark = mat("#2e3740", 0.44, { metalness: 0.58 });
  const mWavePier = mat("#ffffff", 0.46, wavePierTex ? { map: wavePierTex } : { color: "#1d5299" });
  const mSandstone = mat("#dca86a", 0.78);        // Warm apricot stucco calibrated to 18.jpg & 19.jpg!
  const mSandstoneWarm = mat("#ccae88", 0.80);
  const mOceanBlue = mat("#15589e", 0.42, { metalness: 0.14 });
  const mTealTrim = mat("#198594", 0.44, { metalness: 0.14 });
  const mPodiumWall = mat("#646a6e", 0.88);
  const mPlazaPave = mat("#ffffff", 0.88, plazaAerialTex ? { map: plazaAerialTex } : { color: "#b59f88" });
  const mPlazaDark = mat("#ffffff", 0.90, plazaEastAerialTex ? { map: plazaEastAerialTex } : { color: "#65615b" });
  const mArcadeWall = mat("#dfd4c4", 0.76);
  const mArcadeLavender = mat("#9680b8", 0.72);   // Soft lilac stucco matching Waterfront Gifts 04.jpg!
  const mPearlDome = mat("#eceff2", 0.34, { metalness: 0.14 });
  const mYellowDrum = mat("#ffffff", 0.72, yellowDrumTex ? { map: yellowDrumTex } : { color: "#dcd094" });
  const mTerracottaDome = mat("#ffffff", 0.72, terracottaRoofTex ? { map: terracottaRoofTex } : { color: "#bd8464" });
  const mKioskDark = mat("#343c44", 0.76);
  const mUmbrellaBlue = mat("#1550a6", 0.62, { side: T.DoubleSide });
  const mTaupeHall = mat("#574f4a", 0.80);        // Deep warm-grey chocolate stucco calibrated to 08.jpg & 09.jpg!
  const mTaupeRoof = mat("#ffffff", 0.86, roofMembraneTex ? { map: roofMembraneTex } : { color: "#9e9991" });
  const mSolar = mat("#4e6d90", 0.34, { metalness: 0.38, ...(solarTex ? { map: solarTex } : {}) });
  // Reflective sapphire-cobalt glass egg dome (08.jpg, 22.jpg, 28.jpg)
  const mAquariumGlass = mat("#2b6ca8", 0.10, {
    metalness: 0.44, transparent: true, opacity: 0.96, side: T.DoubleSide,
  });
  const mAquariumGold = mat("#d4a22a", 0.54, { metalness: 0.08 });
  const mEscalatorBlue = mat("#1d7ed6", 0.16, { metalness: 0.22, transparent: true, opacity: 0.74, side: T.DoubleSide });
  // Translucent emerald-green lagoon water (09.jpg 2025-06 & 28.jpg 2013-08)
  const mLagoonWater = mat("#1d927a", 0.10, {
    metalness: 0.14, transparent: true, opacity: 0.72,
  });
  const mLagoonFloor = mat("#165246", 0.90);
  const mRock = mat("#7b7166", 0.92);
  const mApplauseRoof = mat("#ffffff", 0.56, { metalness: 0.24, ...(applauseRoofTex ? { map: applauseRoofTex } : { color: "#5b8d80" }) });
  const mApplauseWall = mat("#7a9f92", 0.76);
  const mStationPink = mat("#d5b7af", 0.76);      // Soft pastel dusty-rose pink Art Deco stucco calibrated to 24.jpg!
  const mStationRoof = mat("#e6e3dc", 0.78, roofMembraneTex ? { map: roofMembraneTex } : { color: "#b4b0a8" });
  const mVintageGreen = mat("#1d6b4c", 0.66);
  const mClockWhite = mat("#eeede6", 0.72);
  const mPylonWhite = mat("#b8c0c4", 0.42, { metalness: 0.54 });
  const mPylonOlive = mat("#566654", 0.54, { metalness: 0.42 });
  const mSheaveOrange = mat("#d46622", 0.46, { metalness: 0.30 });
  const mCableRope = mat("#24282c", 0.40, { metalness: 0.72 });
  const mGlassWindow = mat("#2b5670", 0.12, { metalness: 0.34, transparent: true, opacity: 0.48, side: T.DoubleSide });
  const mGlassCanopy = mat("#b2d2e2", 0.16, { metalness: 0.16, transparent: true, opacity: 0.58, side: T.DoubleSide });
  const mGreenRoof = mat("#3c5c2a", 0.94);        // Deep mossy bed beneath roof shrubs (never flat lime plastic!)
  const mTrellisGreen = mat("#1f543e", 0.22, { metalness: 0.22, transparent: true, opacity: 0.82, side: T.DoubleSide });
  const mHillGreen = mat("#2b4b22", 0.96, { vertexColors: true, side: T.DoubleSide });
  const mGoldTrim = mat("#d8ae32", 0.36, { metalness: 0.40 });

  // Apply makeHKFinishes procedural shaders on close tier so zero large surfaces read as bare flat color!
  hk.glass("op_aquarium_dome", mAquariumGlass, 0.38, 28, 2.2);
  hk.glass("op_windows", mGlassWindow, 0.24, 10, 2.4);
  if (!far) {
    hk.weathered(mCanopyPTFE, 0.4, 3.8);
    hk.satin(mSteelWhite, 0.24);
    hk.satin(mSteelTrussBlue, 0.26);
    hk.satin(mSteelDark, 0.22);
    hk.weathered(mSandstone, 1.3, 2.4);
    hk.masonry(mSandstoneWarm, 0.9, 0.45, 1);
    hk.weathered(mOceanBlue, 1.1, 2.6);
    hk.weathered(mTealTrim, 1.0, 2.6);
    hk.masonry(mPodiumWall, 1.2, 0.6, 1);
    hk.weathered(mArcadeWall, 1.4, 2.6);
    hk.weathered(mArcadeLavender, 1.2, 2.2);
    hk.satin(mPearlDome, 0.22);
    hk.weathered(mYellowDrum, 0.9, 1.8);
    hk.tiles(mTerracottaDome, 0.32, 0.36);
    hk.weathered(mKioskDark, 0.9, 2.0);
    hk.weathered(mTaupeHall, 1.3, 2.2);           // Smooth fine chocolate-brown stucco, ZERO coarse masonry blocks (F8)!
    hk.weathered(mTaupeRoof, 0.8, 3.6);
    hk.weathered(mRock, 0.9, 1.4);
    hk.satin(mApplauseRoof, 0.28);
    hk.weathered(mApplauseWall, 1.5, 3.0);
    hk.weathered(mStationPink, 1.3, 2.6);
    hk.weathered(mStationRoof, 0.8, 3.8);
    hk.weathered(mVintageGreen, 1.0, 1.8);
    hk.weathered(mClockWhite, 1.4, 2.4);
    hk.satin(mPylonWhite, 0.28);
    hk.satin(mPylonOlive, 0.26);
    hk.weathered(mGreenRoof, 0.6, 2.0);
    hk.satin(mGoldTrim, 0.32);
    hk.weathered(mUmbrellaBlue, 0.5, 1.4);
    hk.weathered(mHillGreen, 0.9, 2.4);
  }

  // -------------------------------------------------------------------------
  // EXACT 1:1 OPENSTREETMAP POLYGONS (shifted by OX=-77.9 so Main Entrance = X 0)
  // -------------------------------------------------------------------------
  const polyTicketWest = shiftPoly([
    [84.03, 97.29], [93.5, 107.74], [103.98, 107.62], [103.64, 80.23],
    [89.85, 80.28], [88.15, 91.51], [83.98, 92.32],
  ]);
  const polyTicketEast = shiftPoly([
    [72.39, 97.71], [63.15, 108.35], [50.1, 108.48], [49.83, 83.12],
    [60.87, 80.89], [66.22, 80.85], [68.16, 92.01], [72.34, 92.73],
  ]);
  const polyWestArcade = shiftPoly([
    [102.97, 40.5], [100.74, 36.91], [103.79, 34.01], [107.07, 35.14],
    [109.75, 29.78], [109.71, 21.67], [112.38, 20.34], [112.17, 10.21],
    [121.84, 10.05], [122.87, 27.13], [122.83, 34.11], [103.61, 73.18],
    [103.64, 80.23], [95.2, 80.26], [91.16, 72.1], [93.26, 63.65],
    [91.95, 55.11], [94.06, 50.44], [98.25, 49.97],
  ]);
  // Ground-floor notch behind Waterfront Gifts doorway ([102.97,40.5]..[98.25,49.97]) so glass doors open into real 3D interior! (F6, F15)
  const polyWestArcadeGround = shiftPoly([
    [102.97, 40.5], [100.74, 36.91], [103.79, 34.01], [107.07, 35.14],
    [109.75, 29.78], [109.71, 21.67], [112.38, 20.34], [112.17, 10.21],
    [121.84, 10.05], [122.87, 27.13], [122.83, 34.11], [103.61, 73.18],
    [103.64, 80.23], [95.2, 80.26], [91.16, 72.1], [93.26, 63.65],
    [91.95, 55.11], [94.06, 50.44], [98.25, 49.97],
    [98.92, 48.63], [105.72, 52.02], [109.11, 45.22], [102.30, 41.84],
  ]);
  const polyEastArcade = shiftPoly([
    [58.35, 49.25], [63.79, 49.64], [67.89, 56.41], [65.68, 61.38],
    [60.65, 63.44], [62.34, 71.45], [59.49, 73.87], [49.74, 74.01],
    [46.84, 59.68], [-11.26, 26.96], [-11.33, 7.79], [-0.9, 6.3],
    [4.72, 11.23], [6.57, 19.81], [12.01, 26.74], [51.0, 48.67],
  ]);
  const polyLagoon = shiftPoly([
    [88.03, 26.09], [72.5, 24.45], [68.56, 26.13], [64.72, 16.04],
    [42.15, 6.53], [34.74, 0.02], [29.8, -10.99], [12.68, -12.08],
    [5.27, -18.87], [8.65, -24.71], [16.49, -32.26], [14.38, -41.67],
    [22.06, -45.15], [21.98, -59.59], [15.85, -70.57], [25.94, -63.93],
    [34.73, -44.61], [68.18, -25.23], [81.52, -19.5], [87.48, -16.73],
    [88.61, -6.71], [92.95, -2.52], [90.06, 12.16], [86.13, 18.18],
  ]);
  const polyGrandAquarium = shiftPoly([
    [42.66, -78.36], [40.9, -89.87], [35.66, -100.27], [60.91, -111.78],
    [63.28, -106.57], [78.97, -113.71], [83.27, -107.76], [87.67, -110.94],
    [121.53, -64.1], [102.19, -40.33], [94.18, -46.35], [88.14, -42.71],
    [80.6, -46.25], [79.26, -50.36], [68.59, -48.7], [57.07, -52.92],
    [53.68, -49.38], [46.05, -59.62], [42.66, -71.95],
  ]);
  // Smooth curved NE Lagoon-facing front wall on Grand Aquarium (F8: zero sharp blocky corners!)
  const polyAquariumHall = shiftPoly([
    [42.66, -78.36], [40.9, -89.87], [35.66, -100.27], [60.91, -111.78],
    [63.28, -106.57], [78.97, -113.71], [83.27, -107.76], [87.67, -110.94],
    [121.53, -64.1], [104.5, -45.0], [95.0, -54.0], [83.0, -57.5],
    [76.5, -54.5], [70.0, -52.5], [63.2, -52.2], [56.5, -53.5],
    [51.2, -56.8], [47.0, -61.5], [44.4, -66.6], [43.0, -72.0],
  ]);
  const polyApplause = shiftPoly([
    [6.6, -60.88], [-28.68, -39.33], [-44.5, -65.23], [-9.21, -86.79],
  ]);
  // Unified Aqua City Podium Deck enclosing Entrance Forecourt + Arcades + Lagoon + Grand Aquarium
  const polyAquaCityDeck = shiftPoly([
    [75.02, 184.11], [89.12, 183.03], [106.14, 191.36], [117.67, 171.01],
    [108.55, 158.53], [108.33, 79.86], [125.84, 37.34], [126.8, -32.6],
    [124.0, -116.5], [34.0, -116.0], [10.0, -75.0], [-2.0, -24.0],
    [-17.6, 1.2], [-17.88, 33.82], [-3.98, 36.19], [38.53, 67.68],
    [38.47, 103.37], [34.49, 153.8], [40.97, 164.86], [55.96, 178.94],
  ]);
  // Lower East Waterfront Plaza ground pad (trimmed cleanly to meet polyAquaCityDeck along shared internal seam — ZERO overlap!)
  const polyWaterfrontPad = shiftPoly([
    [34.0, -116.0], [-48.0, -92.0], [-112.0, -72.0],
    [-145.0, -35.0], [-142.0, 38.0], [-64.0, 38.0], [-17.88, 33.82],
    [-17.6, 1.2], [-2.0, -24.0], [10.0, -75.0],
  ]);
  // Shared internal terrace seam separating Upper Aqua City (Y_PLAZA=0.92) from Lower East Waterfront (Y_WF=0.16)
  const seamInternal = shiftPoly([
    [34.0, -116.0], [10.0, -75.0], [-2.0, -24.0], [-17.6, 1.2], [-17.88, 33.82],
  ]);
  // Exterior boundary polylines ONLY (so 16m vertex-alpha feathering dissolves smoothly into dark basemap with ZERO internal overlap!)
  const upperOuterEdge = shiftPoly([
    [-17.88, 33.82], [-3.98, 36.19], [38.53, 67.68], [38.47, 103.37],
    [34.49, 153.8], [40.97, 164.86], [55.96, 178.94], [75.02, 184.11],
    [89.12, 183.03], [106.14, 191.36], [117.67, 171.01], [108.55, 158.53],
    [108.33, 79.86], [125.84, 37.34], [126.8, -32.6], [124.0, -116.5],
    [34.0, -116.0],
  ]);
  const lowerOuterEdge = shiftPoly([
    [34.0, -116.0], [-48.0, -92.0], [-112.0, -72.0],
    [-145.0, -35.0], [-142.0, 38.0], [-64.0, 38.0], [-17.88, 33.82],
  ]);

  // Key landmark anchors (shifted so Main Entrance Canopy = X 0.0)
  const CANOPY_X = sx(77.9), CANOPY_Z = 113.7;
  const PLAZA_X = sx(77.9), PLAZA_Z = 150.5;
  const DOME_X = sx(88.5), DOME_Z = -52.5;
  const LAGOON_X = sx(48.0), LAGOON_Z = -22.0;
  const CAROUSEL_X = sx(-76.3), CAROUSEL_Z = -32.0;
  const CC_X = sx(-113.5), CC_Z = -6.0;
  const CC_AZ = 0.285;

  // On the flat map (map & mapExterior), Pylon Pair 2 is grounded cleanly at street level (y=0)
  // so ZERO scenery terrain floats >20m above the map (npm run terrain -> 0/0)!
  // In the single-model viewer (isViewer), Nam Long Shan hillside rises to ~28m under Pylon Pair 2!
  const PYLON2_BASE_Y = isViewer ? 27.6 : 0.0;
  const PYLON2_HEIGHT = isViewer ? 21.4 : 36.0;
  const PYLON2_TOP_Y = isViewer ? 49.0 : 36.0;

  const CABLE_TRACKS = [
    [[sx(-105.23), Y_WF + 14.8, -1.11], [sx(-93.20), Y_WF + 24.8, -44.67], [sx(-57.43), PYLON2_TOP_Y, -166.68]],
    [[sx(-108.04), Y_WF + 14.8, -1.74], [sx(-96.03), Y_WF + 24.8, -45.26], [sx(-60.25), PYLON2_TOP_Y, -167.27]],
    [[sx(-118.37), Y_WF + 14.8, -4.10], [sx(-104.88), Y_WF + 24.8, -47.21], [sx(-68.18), PYLON2_TOP_Y, -169.91]],
    [[sx(-121.19), Y_WF + 14.8, -4.93], [sx(-107.75), Y_WF + 24.8, -47.88], [sx(-71.05), PYLON2_TOP_Y, -170.58]],
  ];
  const PYLON1_CENTERS = [[sx(-94.62), Y_WF, -44.97], [sx(-106.32), Y_WF, -47.55]];
  const PYLON2_CENTERS = [[sx(-58.84), PYLON2_BASE_Y, -166.98], [sx(-69.62), PYLON2_BASE_Y, -170.25]];

  // =========================================================================
  // 1. FEATHERED GROUND DECKS (ZERO CUT-SLAB SIDE WALLS!) & RECESSED LAGOON BASIN
  // =========================================================================
  const upperDeckMesh = addPolyTop(gPodium, mPlazaPave, polyAquaCityDeck, Y_PLAZA, [polyLagoon]);
  upperDeckMesh.name = "ocean_park_upper_plaza_deck";
  const lowerDeckMesh = addPolyTop(gPodium, mPlazaDark, polyWaterfrontPad, Y_WF);
  lowerDeckMesh.name = "ocean_park_lower_waterfront_deck";

  // Solid interior stone retaining wall ONLY around the recessed Lagoon cutout (y = 0.02..Y_PLAZA)
  // and neat 0.76 m granite step riser ONLY along the internal Aqua City -> East Waterfront seam!
  addWallStrip(gPodium, mPodiumWall, polyLagoon, 0.02, Y_PLAZA, true, false);
  addWallStrip(gPodium, mSandstoneWarm, seamInternal, Y_WF, Y_PLAZA, false, false);

  // Seamless 16m RGBA vertex-alpha feathered skirts around ALL exterior edges sloping gently down to y = 0.015 m (ZERO cut-slab edge on map!)
  // Check outward normal sign dynamically for upperOuterEdge (CCW around North->West->South => outward = +1 or -1)
  // From [-17.88, 33.82] -> [-3.98, 36.19]: dx > 0, dz > 0; outward is roughly North (+Z, -X) => (-dz, +dx) => outwardSign = -1!
  const upperSkirtMesh = buildFeatheredSkirt(
    upperOuterEdge,
    i => (i === 0 || i === upperOuterEdge.length - 1) ? Y_WF : Y_PLAZA,
    0.10, 0.015, 6.2, 16.0, mPlazaPave, -1,
  );
  upperSkirtMesh.name = "ocean_park_upper_plaza_skirt";
  // From [34.0, -116.0] -> [-48.0, -92.0]: dx < 0, dz > 0; outward is South (-Z) => (-dz, +dx) = (-24, -82) => outwardSign = -1!
  const lowerSkirtMesh = buildFeatheredSkirt(
    lowerOuterEdge,
    Y_WF,
    0.06, 0.015, 6.5, 16.5, mPlazaDark, -1,
  );
  lowerSkirtMesh.name = "ocean_park_lower_waterfront_skirt";

  // Distant-tier concentric rings only (in close tier, the custom world-space GLSL paving shader renders crisp flush granite bands!)
  if (far) {
    for (const [rIn, rOut] of [[26.8, 28.6], [15.4, 17.0]]) {
      const rg = new T.RingGeometry(rIn, rOut, 20);
      rg.rotateX(-PI / 2);
      const rm = new T.Mesh(rg, mPlazaDark);
      rm.position.set(PLAZA_X, Y_PLAZA + 0.035, PLAZA_Z);
      gPodium.add(rm);
    }
  }

  // Broad granite plaza steps connecting upper Aqua City promenade (0.92 m) down to East Waterfront Plaza (0.16 m)
  for (let s = 0; s < 3; s++) {
    addBox(gPodium, mSandstone, sx(-2.5) - s * 0.90, Y_WF + (2 - s) * 0.25 + 0.125, -32.0, 1.05, 0.25, 34.0, 0.25);
  }

  // Continuous Stepped Curved Translucent Dark-Green Glass MTR Escalator Canopies (verified 15.jpg & 21.jpg! F4)
  // Overlapping curved ribbed-glass vaults + continuous white soffit + sealed stepped vertical fascia risers + grounded support frame (ZERO sky gaps or floating ribs!)
  function buildEscalatorCanopy(cx, cz, ry) {
    const g = new T.Group();
    g.position.set(cx, 0, cz);
    g.rotation.y = ry;
    const steps = [
      { r: 4.55, y0: 3.10, z: -2.4, d: 3.5 },
      { r: 4.35, y0: 2.35, z:  0.6, d: 3.3 },
      { r: 4.10, y0: 1.65, z:  3.4, d: 3.0 },
      { r: 3.80, y0: 1.00, z:  5.8, d: 2.7 },
    ];
    for (let i = 0; i < steps.length; i++) {
      const st = steps[i];
      // Continuous curved translucent dark-green ribbed-glass outer vault sweeping from -X ground wall cleanly across escalator
      const shell = new T.Mesh(
        new T.CylinderGeometry(st.r, st.r, st.d, far ? 8 : 20, 1, true, -PI * 0.50, PI * 0.86),
        mTrellisGreen,
      );
      shell.rotation.set(-PI / 2, 0, 0);
      shell.scale.set(1.0, 1.0, 0.72);
      shell.position.set(0, Y_PLAZA + st.y0, st.z);
      g.add(shell);
      // Continuous warm-white interior soffit lining matching 15.jpg curved white underside
      const liner = new T.Mesh(
        new T.CylinderGeometry(st.r - 0.14, st.r - 0.14, st.d * 0.98, far ? 8 : 18, 1, true, -PI * 0.48, PI * 0.82),
        mClockWhite,
      );
      liner.rotation.set(-PI / 2, 0, 0);
      liner.scale.set(1.0, 1.0, 0.71);
      liner.position.set(0, Y_PLAZA + st.y0 - 0.04, st.z);
      g.add(liner);
      // Crisp white stepped cantilevered fascia crescent sealing the vertical step riser between tiers (15.jpg!)
      const fascia = new T.Mesh(
        new T.RingGeometry(st.r - 0.95, st.r + 0.05, far ? 10 : 20, 1, PI * 0.04, PI * 0.86),
        mClockWhite,
      );
      fascia.scale.set(1.0, 0.72, 1.0);
      fascia.position.set(0, Y_PLAZA + st.y0, st.z + st.d * 0.495);
      g.add(fascia);
      // Continuous grounded white structural back wall on outer (-X) side running down to Y_PLAZA
      addBox(g, mClockWhite, -st.r + 0.24, Y_PLAZA + st.y0 * 0.52, st.z, 0.52, st.y0 + 0.18, st.d + 0.12);
      // Sleek white steel raking support strut grounding the right (+X) cantilevered tip cleanly to the escalator curb!
      const tipX = st.r * Math.cos(PI * 0.14);
      const tipY = st.y0 + st.r * 0.72 * Math.sin(PI * 0.14);
      addBox(g, mClockWhite, tipX - 0.45, Y_PLAZA + tipY * 0.5, st.z + st.d * 0.25, 0.22, tipY, 0.24, 0, 0, -0.18);
    }
    // Sealed rear end crescent at the top (-Z) of the vaulted canopy
    const rearCap = new T.Mesh(
      new T.RingGeometry(3.4, 4.6, far ? 10 : 18, 1, PI * 0.04, PI * 0.86),
      mClockWhite,
    );
    rearCap.scale.set(1.0, 0.72, 1.0);
    rearCap.rotation.y = PI;
    rearCap.position.set(0, Y_PLAZA + 3.10, -4.12);
    g.add(rearCap);
    // Low stone curb & open sloped stainless-steel escalator trusses + glass balustrades descending into podium
    addBox(g, mSandstoneWarm, 0, Y_PLAZA + 0.16, 1.4, 6.4, 0.32, 11.4);
    for (const ex of [-1.85, -0.35, 0.35, 1.85]) {
      addBox(g, mSteelWhite, ex, Y_PLAZA + 0.72, 1.6, 0.16, 0.95, 9.6, 0, 0.14, 0);
      addBox(g, mGlassCanopy, ex, Y_PLAZA + 1.26, 1.6, 0.06, 0.62, 9.4, 0, 0.14, 0);
    }
    addBox(g, mPodiumWall, 0, Y_PLAZA + 0.42, 1.0, 3.3, 0.18, 8.8, 0, 0.14, 0);
    gPodium.add(g);
  }
  buildEscalatorCanopy(sx(108.5), 161.5, -0.52);
  buildEscalatorCanopy(sx(43.5), 160.5, 0.46);

  // =========================================================================
  // 2. MAIN ENTRANCE WAVE CANOPY, SIGNAGE & TICKETING PAVILIONS
  // =========================================================================
  if (far) {
    const canopyGeo = new T.SphereGeometry(1, 20, 10, 0, PI * 2, 0, PI * 0.44);
    canopyGeo.scale(25.2, 5.2, 10.6);
    const canopyMesh = new T.Mesh(canopyGeo, mCanopyPTFE);
    canopyMesh.position.set(CANOPY_X, Y_PLAZA + 7.4, CANOPY_Z);
    gEntrance.add(canopyMesh);
    for (const px of [-19.6, -12.4, -4.2, 4.2, 12.4, 19.6]) {
      const cone = new T.Mesh(new T.ConeGeometry(3.2, 2.6, 8), mCanopyPTFE);
      const u = px / 25.15;
      cone.position.set(CANOPY_X + px, Y_PLAZA + 11.4 + 2.0 * (1 - u * u), CANOPY_Z);
      gEntrance.add(cone);
    }
    addBox(gEntrance, mOceanBlue, CANOPY_X, Y_PLAZA + 14.4, CANOPY_Z + 9.8, 17.5, 4.2, 0.9);
  }

  for (const dx of [-23.1, 23.1]) {
    addCyl(gEntrance, mWavePier, CANOPY_X + dx, Y_PLAZA + 3.85, CANOPY_Z, 1.18, 7.7, 0, 0, true);
    addCyl(gEntrance, mSandstone, CANOPY_X + dx, Y_PLAZA + 0.35, CANOPY_Z, 2.05, 0.70, 0, 0, true);
  }
  // Four characteristically raked (tilted outward/forward) white tubular steel columns supporting the space-frame truss (02.jpg, 20.jpg! F1)
  for (const [ox, oz, h, rx, rz] of [
    [-12.6, -3.6, 10.7,  0.12, -0.14],
    [ 12.6, -3.6, 10.7,  0.12,  0.14],
    [-12.6,  4.4, 10.4, -0.14, -0.14],
    [ 12.6,  4.4, 10.4, -0.14,  0.14],
  ]) {
    addCyl(gEntrance, mSteelWhite, CANOPY_X + ox, Y_PLAZA + h * 0.48, CANOPY_Z + oz, 0.28, h, rx, rz, true);
  }

  // East & West Ticketing Pavilions
  addPoly(gEntrance, mSandstone, polyTicketWest, Y_PLAZA, 4.8);
  addPoly(gEntrance, mOceanBlue, polyTicketWest, Y_PLAZA + 4.8, 0.75);
  addPoly(gEntrance, mGreenRoof, polyTicketWest, Y_PLAZA + 5.55, 0.35);

  addPoly(gEntrance, mSandstone, polyTicketEast, Y_PLAZA, 4.8);
  addPoly(gEntrance, mOceanBlue, polyTicketEast, Y_PLAZA + 4.8, 0.75);
  addPoly(gEntrance, mGreenRoof, polyTicketEast, Y_PLAZA + 5.55, 0.35);

  // Central turnstile glass canopy (open central sightline preserved!)
  addBox(gEntrance, mGlassCanopy, CANOPY_X, Y_PLAZA + 5.65, 94.8, 13.8, 0.14, 11.2);
  for (const gz of [89.6, 92.2, 94.8, 97.4, 100.0]) {
    addBox(gEntrance, mSteelWhite, CANOPY_X, Y_PLAZA + 5.46, gz, 14.2, 0.28, 0.26);
  }
  // Core structural piers for the two living-plant vertical garden columns (clothed in HK_PROPS.garden ferns in close tier!)
  for (const gx of [sx(71.8), sx(84.4)]) {
    addCyl(gEntrance, mGreenRoof, gx, Y_PLAZA + 2.75, 94.8, far ? 1.1 : 0.72, 5.5, 0, 0, false);
  }

  // Distant-tier simple oval fountain basin (close tier builds the full shimmering mosaic oval basin + wet gutter + reflective water!)
  if (far) {
    const ftnBase = new T.Mesh(new T.CylinderGeometry(7.0, 7.4, 0.52, 16), mTealTrim);
    ftnBase.scale.set(1.20, 1.0, 0.84);
    ftnBase.position.set(PLAZA_X, Y_PLAZA + 0.26, PLAZA_Z - 2.0);
    gEntrance.add(ftnBase);
    const ftnWater = new T.Mesh(new T.CylinderGeometry(6.5, 6.5, 0.12, 16), mLagoonWater);
    ftnWater.scale.set(1.20, 1.0, 0.84);
    ftnWater.position.set(PLAZA_X, Y_PLAZA + 0.48, PLAZA_Z - 2.0);
    gEntrance.add(ftnWater);
  }

  // =========================================================================
  // 3. WATERFRONT RETAIL & PAVILION ARCADES (West & East OSM footprints)
  // =========================================================================
  addPoly(gArcades, mArcadeWall, far ? polyWestArcade : polyWestArcadeGround, Y_PLAZA, 4.45);
  addPoly(gArcades, mArcadeWall, polyWestArcade, Y_PLAZA + 4.45, 1.95);
  addPoly(gArcades, mTealTrim, polyWestArcade, Y_PLAZA + 6.4, 0.55);
  addPoly(gArcades, mTaupeRoof, polyWestArcade, Y_PLAZA + 6.95, 0.25);

  // Pale butter-yellow textured corrugated drum rising above Waterfront Gifts (verified 04.jpg! F6)
  addCyl(gArcades, mYellowDrum, sx(102.2), Y_PLAZA + 8.3, 44.5, 6.2, 3.2);
  addCyl(gArcades, mTaupeRoof, sx(102.2), Y_PLAZA + 9.95, 44.5, 6.3, 0.18);
  const wDome = new T.Mesh(new T.SphereGeometry(4.8, far ? 14 : 26, far ? 8 : 14, 0, PI * 2, 0, PI * 0.55), mPearlDome);
  wDome.position.set(sx(108.5), Y_PLAZA + 6.8, 29.0);
  gArcades.add(wDome);
  addCyl(gArcades, mTealTrim, sx(108.5), Y_PLAZA + 6.65, 29.0, 4.95, 0.55);

  addPoly(gArcades, mArcadeWall, polyEastArcade, Y_PLAZA, 6.4);
  addPoly(gArcades, mOceanBlue, polyEastArcade, Y_PLAZA + 6.4, 0.55);
  addPoly(gArcades, mTaupeRoof, polyEastArcade, Y_PLAZA + 6.95, 0.25);

  addCyl(gArcades, mSandstoneWarm, sx(60.5), Y_PLAZA + 3.70, 56.2, 7.4, 7.40);
  addCyl(gArcades, mGreenRoof, sx(60.5), Y_PLAZA + 7.58, 56.2, 7.1, 0.32);

  const eDome = new T.Mesh(new T.SphereGeometry(4.5, far ? 14 : 26, far ? 8 : 14, 0, PI * 2, 0, PI * 0.55), mPearlDome);
  eDome.position.set(sx(35.5), Y_PLAZA + 6.8, 43.0);
  gArcades.add(eDome);
  addCyl(gArcades, mOceanBlue, sx(35.5), Y_PLAZA + 6.65, 43.0, 4.65, 0.55);

  // Ginger Grill Grand Circular Terracotta-Domed Pavilion
  addCyl(gArcades, mArcadeWall, sx(-3.0), Y_PLAZA + 3.5, 16.5, 9.2, 7.0);
  addCyl(gArcades, mTealTrim, sx(-3.0), Y_PLAZA + 7.1, 16.5, 9.5, 0.50);
  const gDome = new T.Mesh(new T.SphereGeometry(9.0, far ? 16 : 32, far ? 8 : 16, 0, PI * 2, 0, PI * 0.52), mTerracottaDome);
  gDome.scale.set(1.0, 0.72, 1.0);
  gDome.position.set(sx(-3.0), Y_PLAZA + 7.2, 16.5);
  gArcades.add(gDome);
  addCyl(gArcades, mGoldTrim, sx(-3.0), Y_PLAZA + 13.7, 16.5, 0.75, 1.1);

  for (const [kx, kz, kw, kd, ry] of [
    [sx(46.0), 22.0, 8.5, 6.2, -0.50],
    [sx(35.0), 17.5, 9.0, 6.5, -0.50],
    [sx(22.5), 11.0, 8.5, 6.0, -0.45],
  ]) {
    addBox(gArcades, mKioskDark, kx, Y_PLAZA + 2.1, kz, kw, 4.2, kd, ry);
    addBox(gArcades, mTealTrim, kx, Y_PLAZA + 4.3, kz, kw + 0.5, 0.25, kd + 0.5, ry);
  }

  // =========================================================================
  // 4. AQUA CITY LAGOON (way/96936294) — RECESSED EMERALD-GREEN BASIN
  // =========================================================================
  const lagoonFloorMesh = addPolyTop(gLagoon, mLagoonFloor, polyLagoon, Y_LAGOON_FLOOR);
  lagoonFloorMesh.name = "ocean_park_lagoon_floor";
  const lagoonWaterMesh = addPolyTop(gLagoon, mLagoonWater, polyLagoon, Y_WATER);
  lagoonWaterMesh.name = "ocean_park_lagoon_surface";

  // Symbio central fountain ring structure
  const symOuter = new T.Mesh(new T.TorusGeometry(9.6, 0.72, 8, far ? 20 : 36), mRock);
  symOuter.rotation.x = PI / 2;
  symOuter.position.set(LAGOON_X, Y_WATER + 0.10, LAGOON_Z);
  gLagoon.add(symOuter);

  const symInner = new T.Mesh(new T.TorusGeometry(5.2, 0.55, 8, far ? 16 : 28), mSandstoneWarm);
  symInner.rotation.x = PI / 2;
  symInner.position.set(LAGOON_X, Y_WATER + 0.22, LAGOON_Z);
  gLagoon.add(symInner);

  addCyl(gLagoon, mKioskDark, LAGOON_X, Y_WATER + 0.22, LAGOON_Z, 2.0, 0.55);
  // Subtle dark submerged service causeways tucked cleanly on lagoon floor so translucent emerald water reads naturally
  const mSubCauseway = mat("#14463c", 0.92);
  addBox(gLagoon, mSubCauseway, LAGOON_X + 18.0, Y_LAGOON_FLOOR + 0.04, LAGOON_Z + 5.0, 24.0, 0.08, 2.2, -0.30);
  addBox(gLagoon, mSubCauseway, LAGOON_X - 14.0, Y_LAGOON_FLOOR + 0.04, LAGOON_Z - 4.0, 18.0, 0.08, 2.0, -0.25);

  // =========================================================================
  // 5. GRAND AQUARIUM (海洋奇觀 · way/96936293)
  // =========================================================================
  addPoly(gAquarium, mTaupeHall, polyAquariumHall, Y_PLAZA, 16.4);
  addPoly(gAquarium, mTaupeRoof, polyAquariumHall, Y_PLAZA + 16.4, 0.45);
  // Flat top-only green terrace shelf (no side walls coplanar with mTaupeHall -> zero z-fighting!)
  addPolyTop(gAquarium, mGreenRoof, polyGrandAquarium, Y_PLAZA + 4.46);

  addBox(gAquarium, mTaupeHall, sx(76.0), Y_PLAZA + 18.0, -84.0, 24.0, 2.8, 22.0, -0.58);
  addBox(gAquarium, mSolar, sx(93.0), Y_PLAZA + 17.15, -75.0, 22.0, 0.35, 16.0, -0.58);
  addBox(gAquarium, mSolar, sx(70.0), Y_PLAZA + 17.15, -96.0, 24.0, 0.35, 14.0, -0.58);
  addBox(gAquarium, mSolar, sx(58.0), Y_PLAZA + 17.15, -78.0, 16.0, 0.35, 12.0, -0.58);

  addPoly(gAquarium, mTaupeHall, polyGrandAquarium, Y_PLAZA, 4.4);

  // Both flanking diagonal translucent blue-glass covered outdoor escalators (28.jpg! F7)
  // West flank escalator
  addBox(gAquarium, mTaupeHall, sx(105.0), Y_PLAZA + 5.2, -52.5, 4.4, 3.2, 22.0, 0.24, 0.46, 0);
  addBox(gAquarium, mEscalatorBlue, sx(105.0), Y_PLAZA + 7.2, -52.5, 4.6, 2.4, 22.2, 0.24, 0.46, 0);
  // East flank escalator sweeping up beside the lower-east wave crescent (sleek & translucent — 28.jpg!)
  addBox(gAquarium, mTaupeHall, sx(45.5), Y_PLAZA + 3.6, -48.5, 3.0, 1.8, 16.5, -0.52, 0.42, 0);
  addBox(gAquarium, mEscalatorBlue, sx(45.5), Y_PLAZA + 4.9, -48.5, 3.2, 1.5, 16.7, -0.52, 0.42, 0);

  if (far) {
    const eggGeo = new T.SphereGeometry(10.5, 16, 12);
    eggGeo.scale(0.95, 1.42, 1.02);
    const egg = new T.Mesh(eggGeo, mAquariumGlass);
    egg.position.set(DOME_X, Y_PLAZA + 11.4, DOME_Z);
    gAquarium.add(egg);
    for (const [ry, yOff, r, tube] of [[-0.5, 11.6, 12.2, 1.4], [-0.2, 6.4, 12.6, 1.4]]) {
      const arc = new T.Mesh(new T.TorusGeometry(r, tube, 6, 16, PI * 1.15), mAquariumGold);
      arc.rotation.set(PI / 2 - 0.36, ry, 0.26);
      arc.position.set(DOME_X - 4.0, Y_PLAZA + yOff, DOME_Z + 1.5);
      gAquarium.add(arc);
    }
    addBox(gAquarium, mAquariumGold, DOME_X - 24.0, Y_PLAZA + 9.8, DOME_Z - 6.0, 30.0, 2.4, 1.6, -0.58);
    addBox(gAquarium, mAquariumGold, DOME_X - 20.0, Y_PLAZA + 4.8, DOME_Z - 3.5, 26.0, 2.2, 1.6, -0.58);
  }

  // =========================================================================
  // 6. APPLAUSE PAVILION (way/657693886) & SEA LIFE CAROUSEL (way/301326730)
  // =========================================================================
  addPoly(gPavCarousel, mApplauseWall, polyApplause, Y_WF, 9.5);
  addPoly(gPavCarousel, mApplauseRoof, polyApplause, Y_WF + 9.5, 1.4, 0.35);
  const appRidge = new T.Mesh(new T.CylinderGeometry(12.5, 12.5, 40.5, 16, 1, false, 0, PI), mApplauseRoof);
  appRidge.rotation.set(0, -0.54, PI / 2);
  appRidge.scale.set(0.28, 1.0, 1.0);
  appRidge.position.set(sx(-18.9), Y_WF + 10.6, -63.1);
  gPavCarousel.add(appRidge);

  // Sea Life Carousel (verified 2025-06-22 photo 10.jpg: ocean-blue curved plinth, yellow upper deck & columns, blue-white star tent!)
  addCyl(gPavCarousel, mOceanBlue, CAROUSEL_X, Y_WF + 1.4, CAROUSEL_Z, 11.4, 2.8);
  addCyl(gPavCarousel, mGoldTrim, CAROUSEL_X, Y_WF + 2.95, CAROUSEL_Z, 11.6, 0.45);
  for (let i = 0; i < 8; i++) {
    const a = (i + 0.5) * PI / 4;
    addCyl(gPavCarousel, mGoldTrim, CAROUSEL_X + Math.cos(a) * 9.8, Y_WF + 5.7, CAROUSEL_Z + Math.sin(a) * 9.8, 0.26, 5.2);
  }
  addCyl(gPavCarousel, mArcadeLavender, CAROUSEL_X, Y_WF + 5.4, CAROUSEL_Z, 4.6, 4.6);
  addCyl(gPavCarousel, mGoldTrim, CAROUSEL_X, Y_WF + 8.3, CAROUSEL_Z, 11.7, 0.65);
  const cRoofTex = mkTex(256, 256, (c, w, h) => {
    c.fillStyle = "#1e8cd0";
    c.fillRect(0, 0, w, h);
    c.fillStyle = "#f2f5f8";
    for (let i = 0; i < 8; i++) {
      const x0 = i * (w / 8);
      c.beginPath(); c.moveTo(x0, h); c.lineTo(x0 + w / 16, h * 0.22); c.lineTo(x0 + w / 8, h); c.closePath(); c.fill();
    }
    c.fillStyle = "#e4b62e";
    c.fillRect(0, h - 18, w, 18);
  });
  const mCarouselRoof = mat("#2892d4", 0.48, cRoofTex ? { map: cRoofTex } : {});
  const cCone = new T.Mesh(new T.ConeGeometry(11.8, 5.8, 16), mCarouselRoof);
  cCone.position.set(CAROUSEL_X, Y_WF + 11.5, CAROUSEL_Z);
  gPavCarousel.add(cCone);
  addCyl(gPavCarousel, mOceanBlue, CAROUSEL_X, Y_WF + 14.8, CAROUSEL_Z, 0.65, 1.4);

  // =========================================================================
  // 7. CABLE CAR WATERFRONT STATION (way/92191878) & OLD HONG KONG CLOCK TOWER
  // =========================================================================
  const ccGroup = new T.Group();
  ccGroup.position.set(CC_X, Y_WF, CC_Z);
  ccGroup.rotation.y = -CC_AZ;
  gCableStation.add(ccGroup);

  // Cable Car Waterfront Station (verified 24.jpg 2023-04):
  // Tall wide deeply-recessed central machinery hall (29.2m wide x 9.6m tall x 22.8m deep!) showing dark shadow cavity + blue machinery & exiting red/green cabins,
  // slim pastel blush-pink Art Deco corner towers, raised upper powder-blue V-truss fascia (leaving wide clear opening below!),
  // symmetric left & right exterior concrete staircases, and densely packed green corrugated dai pai dong stalls across the forecourt!
  const mHallShadow = mat("#1b222a", 0.90);
  addBox(ccGroup, mStationPink, 0, 4.2, 1.5, 43.2, 8.4, 25.2);
  addBox(ccGroup, mClockWhite, 0, 18.6, -0.8, 47.6, 1.4, 30.0);
  addBox(ccGroup, mStationRoof, 0, 19.38, 0.0, 45.6, 0.18, 28.0);
  addBox(ccGroup, mSolar, -10.5, 19.56, 1.5, 15.0, 0.24, 16.5);
  addBox(ccGroup, mSolar,  10.5, 19.56, 1.5, 15.0, 0.24, 16.5);

  // Slimmer pastel-pink flanking Art Deco wings so central open machinery hall spans a dramatic 29.2 m! (24.jpg!)
  addBox(ccGroup, mStationPink, -18.1, 13.2, 0.2, 7.0, 9.6, 25.0);
  addBox(ccGroup, mStationPink,  18.1, 13.2, 0.2, 7.0, 9.6, 25.0);
  // Deep recessed dark-charcoal machinery hall rear & inner side shadow walls (z = +11.6 -> 22.8 m real interior depth!)
  addBox(ccGroup, mHallShadow, 0, 13.2, 11.8, 29.4, 9.6, 2.4);
  addBox(ccGroup, mHallShadow, -14.55, 13.2, 0.4, 0.24, 9.6, 22.8);
  addBox(ccGroup, mHallShadow,  14.55, 13.2, 0.4, 0.24, 9.6, 22.8);
  addBox(ccGroup, mHallShadow, 0, 17.85, 0.4, 29.2, 0.22, 22.8);
  addBox(ccGroup, mPlazaDark, 0, 8.55, -1.6, 29.4, 0.40, 21.0);
  // 3 slender white structural columns creating 4 wide lofty cable-car bays (24.jpg!)
  for (const bx of [-7.2, 0.0, 7.2]) addBox(ccGroup, mClockWhite, bx, 13.2, -10.6, 0.68, 9.6, 1.10);
  // Raised upper powder-blue front steel chord beams (y = 15.2 & 17.7 -> leaves 6.6 m clear unobstructed vertical opening!)
  addBox(ccGroup, mSteelTrussBlue, 0, 17.65, -11.4, 29.0, 0.48, 0.52);
  addBox(ccGroup, mSteelTrussBlue, 0, 15.20, -11.4, 29.0, 0.44, 0.48);

  // Symmetric Left & Right Exterior Concrete Staircases descending from concourse (y=8.4) to street (y=0) (24.jpg!)
  for (const stx of [-17.4, 17.4]) {
    const sgn = Math.sign(stx);
    addBox(ccGroup, mStationPink, stx, 8.2, -12.6, 3.4, 0.6, 3.2);
    addBox(ccGroup, mStationPink, stx, 4.2, -17.4, 3.2, 0.72, 11.4, 0, 0.66, 0);
    addBox(ccGroup, mStationPink, stx + sgn * 1.48, 5.0, -17.4, 0.28, 1.42, 11.4, 0, 0.66, 0);
    addBox(ccGroup, mStationPink, stx - sgn * 1.48, 5.0, -17.4, 0.28, 1.42, 11.4, 0, 0.66, 0);
    addBox(ccGroup, mClockWhite, stx + sgn * 1.48, 5.75, -17.4, 0.34, 0.14, 11.4, 0, 0.66, 0);
    addBox(ccGroup, mStationPink, stx, 2.1, -17.0, 2.6, 4.2, 0.9);
  }
  // Far-tier dense green dai pai dong forecourt massing (close tier clothes them in corrugated iron, striped awnings, tents & canopies!)
  if (far) {
    for (const [kx, kz, kw, kd] of [
      [11.4, -14.8, 6.4, 4.4], [3.8, -14.8, 6.4, 4.4], [-3.8, -14.8, 6.4, 4.4], [-11.4, -14.8, 6.4, 4.4],
      [10.2, -21.2, 5.8, 4.4], [3.2, -21.2, 5.8, 4.4], [-3.6, -21.2, 5.8, 4.4], [-10.8, -21.2, 5.8, 4.4],
    ]) {
      addBox(ccGroup, mVintageGreen, kx, 1.9, kz, kw, 3.8, kd);
    }
  }

  // Old Hong Kong Clock Tower & Entrance Colonnade (way/783608765, verified 26.jpg & 27.jpg! F12)
  // Oriented 1:1 with 26.jpg & 27.jpg: Colonnade extends to viewer LEFT (local -X), Clock Tower rises on right end (local 0),
  // and 2-storey Old Hong Kong Tong Lau shophouses attach flush on viewer RIGHT (local +X)!
  const TOWER_X = sx(-81.5), TOWER_Z = -1.0;
  const towerGrp = new T.Group();
  towerGrp.position.set(TOWER_X, Y_WF, TOWER_Z);
  towerGrp.rotation.y = -CC_AZ;
  gCableStation.add(towerGrp);

  addBox(towerGrp, mClockWhite, 0, 7.4, 0, 4.6, 14.8, 4.6);
  const tCap = new T.Mesh(new T.ConeGeometry(3.8, 1.35, 4), mClockWhite);
  tCap.rotation.y = PI / 4;
  tCap.position.set(0, 15.45, 0);
  towerGrp.add(tCap);
  // Recessed belfry louver & 5x7 window cores on street-facing +Z (front) and -Z (back) faces
  addBox(towerGrp, mVintageGreen, 0, 13.0, 0, 3.3, 2.6, 4.66);
  addBox(towerGrp, mGlassWindow,  0,  8.0, 0, 2.7, 5.2, 4.66);
  // Continuous colonnade canopy wrapping from local x = -10.4 (left edge) across Clock Tower front to +2.35 (26.jpg, 27.jpg!)
  addBox(towerGrp, mKioskDark,  -4.0, 4.35, 1.4, 12.8, 0.58, 6.4);
  addBox(towerGrp, mClockWhite, -4.0, 4.00, 1.4, 12.6, 0.16, 6.2);
  // 2 rows of 4 white columns with flared trumpet capitals supporting the colonnade soffit (26.jpg, 27.jpg! F12)
  for (const lx of [-9.4, -6.0, -2.6, 0.8]) {
    for (const lz of [-0.9, 3.6]) {
      addCyl(towerGrp, mClockWhite, lx, 1.92, lz, 0.24, 3.84);
      const cap = new T.Mesh(new T.CylinderGeometry(0.56, 0.24, 0.46, far ? 8 : 14), mClockWhite);
      cap.position.set(lx, 3.74, lz);
      towerGrp.add(cap);
    }
  }

  // =========================================================================
  // 8. CABLE CAR X-BRACED STEEL PYLONS, TWIN-LOOP HAUL ROPES, GONDOLAS & VIEWER-ONLY NAM LONG SHAN
  // =========================================================================
  function buildPylon(parent, x, yBase, z, height, matTower, matRoller) {
    const g = new T.Group();
    g.position.set(x, yBase, z);
    g.rotation.y = -CC_AZ;
    const bHalf = 1.65, tHalf = 0.72;
    for (const sgnX of [-1, 1]) {
      for (const sgnZ of [-1, 1]) {
        const dx = (tHalf - bHalf) * sgnX, dz = (tHalf - bHalf) * sgnZ;
        const len = Math.hypot(dx, height, dz);
        const leg = new T.Mesh(new T.CylinderGeometry(0.14, 0.20, len, 6), matTower);
        leg.position.set((bHalf + tHalf) * 0.5 * sgnX, height * 0.5, (bHalf + tHalf) * 0.5 * sgnZ);
        leg.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), new T.Vector3(dx, height, dz).normalize());
        g.add(leg);
      }
    }
    const levels = Math.max(4, Math.floor(height / 3.4));
    const addDiag = (p0, p1) => {
      const a = new T.Vector3(...p0), b = new T.Vector3(...p1);
      const d = b.clone().sub(a);
      const m = new T.Mesh(new T.BoxGeometry(0.09, d.length(), 0.09), matTower);
      m.position.copy(a).add(b).multiplyScalar(0.5);
      m.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), d.normalize());
      g.add(m);
    };
    for (let i = 1; i <= levels; i++) {
      const f0 = (i - 1) / levels, f1 = i / levels;
      const hw0 = bHalf + (tHalf - bHalf) * f0;
      const hw1 = bHalf + (tHalf - bHalf) * f1;
      const y0 = f0 * height, y1 = f1 * height;
      // Horizontal perimeter tie girts
      addBox(g, matTower, 0, y1,  hw1, hw1 * 2.0, 0.13, 0.13);
      addBox(g, matTower, 0, y1, -hw1, hw1 * 2.0, 0.13, 0.13);
      addBox(g, matTower,  hw1, y1, 0, 0.13, 0.13, hw1 * 2.0);
      addBox(g, matTower, -hw1, y1, 0, 0.13, 0.13, hw1 * 2.0);
      // Full cross X-bracing on all 4 faces (verified 11.jpg & 30.jpg! F16)
      if (!far) {
        addDiag([-hw0, y0,  hw0], [ hw1, y1,  hw1]);
        addDiag([ hw0, y0,  hw0], [-hw1, y1,  hw1]);
        addDiag([-hw0, y0, -hw0], [ hw1, y1, -hw1]);
        addDiag([ hw0, y0, -hw0], [-hw1, y1, -hw1]);
        addDiag([ hw0, y0, -hw0], [ hw1, y1,  hw1]);
        addDiag([ hw0, y0,  hw0], [ hw1, y1, -hw1]);
        addDiag([-hw0, y0, -hw0], [-hw1, y1,  hw1]);
        addDiag([-hw0, y0,  hw0], [-hw1, y1, -hw1]);
      }
    }
    // Cross-arm truss head & twin 6-roller overhead sheave trains (30.jpg! F16)
    addBox(g, matTower, 0, height - 0.15, 0, 5.6, 0.55, 0.90);
    addBox(g, matTower, 0, height + 0.72, 0, 4.6, 0.32, 0.55);
    addBox(g, matTower, -2.1, height + 0.30, 0, 0.14, 0.90, 0.14, 0, 0, -0.32);
    addBox(g, matTower,  2.1, height + 0.30, 0, 0.14, 0.90, 0.14, 0, 0,  0.32);
    for (const rx of [-1.52, 1.52]) {
      addBox(g, matTower, rx, height + 0.05, 0, 0.44, 0.48, 5.0);
      for (let w = -2.0; w <= 2.05; w += 0.68) {
        addCyl(g, matRoller, rx, height + 0.08, w, 0.28, 0.20, 0, PI / 2, false);
      }
    }
    addBox(g, mPodiumWall, 0, 0.45, 0, 4.0, 0.9, 4.0);
    parent.add(g);
  }

  for (const [px, py, pz] of PYLON1_CENTERS) buildPylon(gCableStation, px, py, pz, 24.8, mPylonWhite, mSheaveOrange);
  for (const [px, py, pz] of PYLON2_CENTERS) buildPylon(gCableStation, px, py, pz, PYLON2_HEIGHT, mPylonOlive, mSheaveOrange);
  addBox(gCableStation, mPylonOlive, sx(-64.2), PYLON2_BASE_Y + PYLON2_HEIGHT * 0.64, -168.6, 11.4, 0.42, 0.42, -CC_AZ);

  function evalCable(track, spanIdx, t) {
    const a = track[spanIdx], b = track[spanIdx + 1];
    const sag = spanIdx === 0 ? 1.15 : 4.2;
    return new T.Vector3(
      a[0] + (b[0] - a[0]) * t,
      a[1] + (b[1] - a[1]) * t - 4 * sag * t * (1 - t),
      a[2] + (b[2] - a[2]) * t,
    );
  }

  for (const track of CABLE_TRACKS) {
    for (let sp = 0; sp < 2; sp++) {
      const segs = far ? 4 : 10;
      const pts = [];
      for (let i = 0; i <= segs; i++) pts.push(evalCable(track, sp, i / segs));
      const tube = new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts), far ? 8 : 20, 0.09, 5, false), mCableRope);
      gCableStation.add(tube);
    }
  }

  const mGondolaRoofs = [
    mat("#cc242c", 0.36, { metalness: 0.14 }),
    mat("#e8b61a", 0.36, { metalness: 0.14 }),
    mat("#7e3ea8", 0.36, { metalness: 0.14 }),
    mat("#22947e", 0.36, { metalness: 0.14 }),
  ];

  const gondolaPlacements = [];
  const sampleFracs = [[0, 0.30], [0, 0.72], [1, 0.24], [1, 0.56], [1, 0.84]];
  for (let ti = 0; ti < 4; ti++) {
    for (let si = 0; si < sampleFracs.length; si++) {
      const [sp, baseT] = sampleFracs[si];
      const t = Math.max(0.14, Math.min(0.88, baseT + ((ti % 2) ? 0.08 : -0.05) + (ti >= 2 ? 0.03 : 0)));
      gondolaPlacements.push({ pos: evalCable(CABLE_TRACKS[ti], sp, t), sp, colorIdx: (ti + si) % 4 });
    }
  }

  if (far) {
    const farGondGeo = new T.SphereGeometry(0.95, 8, 6);
    farGondGeo.scale(1.0, 1.15, 1.0);
    for (const gp of gondolaPlacements) {
      addCyl(gCableStation, mSteelWhite, gp.pos.x, gp.pos.y - 0.8, gp.pos.z, 0.07, 1.5, 0, 0, false);
      const m = new T.Mesh(farGondGeo, mGondolaRoofs[gp.colorIdx]);
      m.position.set(gp.pos.x, gp.pos.y - 2.55, gp.pos.z);
      gCableStation.add(m);
    }
  }

  // Continuous grounded Nam Long Shan (Brick Hill) fore-slope rising seamlessly from the southern plaza boundary — VIEWER ONLY (terrain: 0/0 on map!)
  // Keeps HILL_CX/HILL_RX tight to the park footprint while extending HILL_CZ/HILL_RZ north under the cable car lines (x = -169.9, z = -96.2) -> 0 holes!
  const HILL_CX = sx(-12.0), HILL_CZ = -150.0, HILL_RX = 158.0, HILL_RZ = 78.0;
  function zSouthPad(wx) {
    const ox = wx - OX;
    if (ox >= 34.0) return -116.0;
    if (ox >= -48.0) return -116.0 + ((34.0 - ox) / 82.0) * 24.0;
    if (ox >= -112.0) return -92.0 + ((-48.0 - ox) / 64.0) * 20.0;
    return -72.0;
  }
  function hillHeight(wx, wz) {
    const dx = (wx - HILL_CX) / HILL_RX;
    const dz = (wz - HILL_CZ) / HILL_RZ;
    const r2 = dx * dx + dz * dz;
    if (r2 >= 1.0) return 0.0;
    // Keep grassy apron flat at y = 0.0 wherever it tucks under the paved plaza / buildings, then ramp smoothly up the hillside!
    const clear = Math.max(0.0, Math.min(1.0, (zSouthPad(wx) - 2.0 - wz) / 24.0));
    const ramp = clear * clear * (3.0 - 2.0 * clear);
    if (ramp <= 0.0) return 0.0;
    const falloff = (1.0 - r2) ** 1.35;
    const px = (wx - sx(-64.2)) / 42.0;
    const pz = (wz + 168.6) / 34.0;
    const pBoost = 13.5 * Math.exp(-(px * px + pz * pz));
    const ridge = 2.6 * Math.sin(wx * 0.038 + 0.4) * Math.cos(wz * 0.048) * falloff
                + 1.3 * Math.sin(wx * 0.095 - wz * 0.075) * falloff;
    return Math.max(0.0, (36.0 * falloff + pBoost * (1.0 - r2) + ridge) * ramp);
  }

  if (isViewer) {
    const nRad = 18, nAng = 48;
    const posArr = [HILL_CX, hillHeight(HILL_CX, HILL_CZ), HILL_CZ];
    const colArr = [0.34, 0.48, 0.26];
    const idxArr = [];
    for (let ir = 1; ir <= nRad; ir++) {
      const fr = ir / nRad;
      for (let ia = 0; ia < nAng; ia++) {
        const a = (ia / nAng) * PI * 2;
        const jitter = 1.0 + 0.07 * Math.sin(a * 3.0 + 0.4) + 0.05 * Math.cos(a * 5.0);
        const wx = HILL_CX + Math.cos(a) * HILL_RX * fr * jitter;
        const wz = HILL_CZ + Math.sin(a) * HILL_RZ * fr * jitter;
        const wy = ir === nRad ? 0.0 : hillHeight(wx, wz);
        posArr.push(wx, wy, wz);
        // Deep mottled Hong Kong rainforest ridge foliage hues (never flat cartoon green!)
        const m1 = 0.72 + 0.28 * Math.sin(wx * 0.09 + wz * 0.07) * Math.cos(wx * 0.06 - wz * 0.11);
        const m2 = 0.85 + 0.18 * Math.sin(wx * 0.22 - wz * 0.19);
        const alt = 0.78 + 0.28 * Math.min(1.0, wy / 38.0);
        colArr.push(0.26 * m1 * m2 * alt, 0.42 * m1 * m2 * alt, 0.20 * m1 * m2 * alt);
      }
    }
    for (let ia = 0; ia < nAng; ia++) {
      const ian = (ia + 1) % nAng;
      idxArr.push(0, 1 + ian, 1 + ia);
    }
    for (let ir = 1; ir < nRad; ir++) {
      const r0 = 1 + (ir - 1) * nAng;
      const r1 = 1 + ir * nAng;
      for (let ia = 0; ia < nAng; ia++) {
        const ian = (ia + 1) % nAng;
        idxArr.push(r0 + ia, r0 + ian, r1 + ian);
        idxArr.push(r0 + ia, r1 + ian, r1 + ia);
      }
    }
    const hGeo = new T.BufferGeometry();
    hGeo.setAttribute("position", new T.Float32BufferAttribute(posArr, 3));
    hGeo.setAttribute("color", new T.Float32BufferAttribute(colArr, 3));
    hGeo.setIndex(idxArr);
    hGeo.computeVertexNormals();
    gHillCable.add(new T.Mesh(hGeo, mHillGreen));
  }

  // =========================================================================
  // 9. DISTANT MAP-TIER LUSH SUBTROPICAL CANOPY ENVELOPING THE VISITOR ZONE
  // =========================================================================
  if (far && P && typeof P.topiary === "function") {
    // 32 wide, rich overlapping canopies blanketing the visitor zone & rear hillside edge while keeping map drawCalls well under 125!
    const mapTreeSpots = [
      [sx(112), Y_PLAZA, 142, 9.6, 10.6, 11],
      [sx(110), Y_PLAZA, 104, 9.2, 10.2, 13],
      [sx(121), Y_PLAZA,  52, 10.2, 11.8, 32],
      [sx(124), Y_PLAZA,  10, 10.6, 12.2, 34],
      [sx(122), Y_PLAZA, -30, 10.4, 12.0, 35],
      [sx(41),  Y_PLAZA, 140, 9.6, 10.6, 12],
      [sx(42),  Y_PLAZA, 100, 9.2, 10.2, 14],
      [sx(24),  Y_PLAZA,  54, 10.0, 11.6, 39],
      [sx(102), Y_PLAZA, -22, 9.4, 10.4, 41],
      [sx(44),  Y_PLAZA, -52, 11.2, 12.6, 15],
      [sx(24),  Y_PLAZA, -78, 11.4, 13.0, 44],
      [sx(8),   Y_PLAZA, -42, 9.8, 11.0, 46],
      // Continuous dense rear hillside woodland rim
      [sx(112), Y_PLAZA, -96, 12.4, 14.2, 48],
      [sx(78),  Y_PLAZA, -114, 12.6, 14.4, 50],
      [sx(40),  Y_PLAZA, -110, 12.2, 14.0, 51],
      [sx(0),   Y_WF,    -94, 12.0, 13.8, 52],
      [sx(-38), Y_WF,    -86, 12.2, 14.0, 54],
      [sx(-78), Y_WF,    -74, 12.0, 13.6, 55],
      [sx(-114), Y_WF,   -60, 11.8, 13.4, 56],
      // East Waterfront, Applause Pavilion, Carousel, Old HK & Cable Car dense park canopy
      [sx(-16), Y_WF,    -16, 10.2, 11.4, 16],
      [sx(-46), Y_WF,    -26, 10.6, 11.8, 17],
      [sx(-58), Y_WF,    -52, 10.8, 12.0, 18],
      [sx(-92), Y_WF,    -48, 10.4, 11.6, 19],
      [sx(-128), Y_WF,   -30, 10.6, 11.8, 20],
      [sx(-138), Y_WF,     4, 10.8, 12.2, 61],
      [sx(-132), Y_WF,    28, 10.4, 11.8, 62],
      [sx(-102), Y_WF,    24, 10.4, 12.0, 22],
      [sx(-72),  Y_WF,    24, 10.6, 12.4, 21],
      [sx(-44),  Y_WF,    22, 10.4, 12.0, 25],
      [sx(-24),  Y_WF,    30, 9.8, 11.2, 28],
    ];
    // Far-tier Old Hong Kong Tong Lau roof massing beside Clock Tower so East Plaza reads warm & authentic on dark map (F19!)
    addBox(gCableStation, mTerracottaDome, TOWER_X + 11.0, Y_WF + 5.0, TOWER_Z + 1.6, 18.2, 9.8, 10.4, -CC_AZ);
    for (const [tx, ty, tz, h, sp, s] of mapTreeSpots) {
      const tr = P.topiary({ form: "tree", height: h, spread: sp, seed: s }, detail);
      tr.position.set(tx, ty, tz);
      gHillCable.add(tr);
    }
  }

  // =========================================================================
  // 10. CLOSE-UP & VIEWER DETAILS + SUBTROPICAL LANDSCAPING
  // =========================================================================
  const sharedMats = {
    mCanopyPTFE, mSteelWhite, mSteelTrussBlue, mSteelDark, mSandstone, mSandstoneWarm,
    mOceanBlue, mTealTrim, mArcadeWall, mArcadeLavender, mAquariumGlass, mAquariumGold,
    mEscalatorBlue, mLagoonWater, mLagoonFloor, mRock, mClockWhite, mVintageGreen, mGlassWindow,
    mGlassCanopy, mGoldTrim, mGondolaRoofs, mGreenRoof, mTrellisGreen,
    mKioskDark, mUmbrellaBlue, mStationPink, mPylonWhite, mPodiumWall, mPearlDome, mTerracottaDome,
    mPlazaPave, mPlazaDark, mApplauseWall, mApplauseRoof, mTaupeHall, mTaupeRoof, mStationRoof,
  };

  const closeCtx = {
    T, root, hk, P, detail, isViewer, rand,
    groups: { gEntrance, gArcades, gAquarium, gPavCarousel, gCableStation, gPodium, gLagoon, gHillCable, gNight },
    mats: sharedMats,
    meshes: { upperDeckMesh, lowerDeckMesh, upperSkirtMesh, lowerSkirtMesh, lagoonFloorMesh, lagoonWaterMesh },
    helpers: { addBox, addCyl, pushInst, extrudePoly, addPoly, sx, hillHeight },
    geom: {
      Y_LAGOON_FLOOR, Y_PLAZA, Y_WATER, Y_WF, CANOPY_X, CANOPY_Z, PLAZA_X, PLAZA_Z,
      DOME_X, DOME_Z, LAGOON_X, LAGOON_Z, CAROUSEL_X, CAROUSEL_Z,
      CC_X, CC_Z, CC_AZ, CABLE_TRACKS, PYLON1_CENTERS, PYLON2_CENTERS,
      polyLagoon, gondolaPlacements, evalCable,
    },
  };

  if (!far && typeof window.buildOceanParkCloseDetails === "function") {
    window.buildOceanParkCloseDetails(closeCtx);
  }
  if (!far && typeof window.buildOceanParkLandscaping === "function") {
    window.buildOceanParkLandscaping(closeCtx);
  }

  flushBatches();
  if (typeof closeCtx.finishWeather === "function") closeCtx.finishWeather();
  hk.finish();

  // =========================================================================
  // 11. VIEWER CAMERAS (8 curated architectural viewpoints)
  // =========================================================================
  root.userData.detailViews = {
    entrance: {
      target: [CANOPY_X, Y_PLAZA + 6.9, CANOPY_Z - 2.0],
      theta: 0.02, phi: 1.46,
      distance: 40.5, fieldOfView: 48,
      mobile: { distance: 54, fieldOfView: 52 },
      note: "正門入口廣場 · 六峰張拉膜波浪雨篷、海獅招牌、雙彩瓷海馬雕塑與透視海洋奇觀",
    },
    aquarium: {
      target: [DOME_X - 13.0, Y_PLAZA + 10.2, DOME_Z + 2.0],
      theta: -0.58, phi: 1.40,
      distance: 70, fieldOfView: 46,
      mobile: { distance: 84, fieldOfView: 50 },
      note: "海洋奇觀 · 240 片多面鈷藍玻璃蛋形穹頂、金色馬賽克波浪鰭翼與碧藍夢幻水都人工湖",
    },
    lagoon: {
      target: [LAGOON_X - 4.0, Y_PLAZA + 4.0, LAGOON_Z + 8.0],
      theta: -0.78, phi: 1.18,
      distance: 118, fieldOfView: 46,
      mobile: { distance: 138, fieldOfView: 50 },
      note: "夢幻水都人工湖 · 透徹碧藍倒影湖面、層疊砂岩礁岸、中央水幕噴泉環與海洋奇觀全景",
    },
    cablecar: {
      target: [CC_X + 10.0, Y_WF + 11.5, CC_Z - 24.0],
      theta: -2.62, phi: 1.37,
      distance: 84, fieldOfView: 46,
      mobile: { distance: 98, fieldOfView: 50 },
      note: "登山纜車海濱樂園站 · 雙迴路發車大堂、老大街鐘樓、環迴水世界、白色纜塔與彩色吊廂",
    },
    plaza: {
      target: [PLAZA_X + 1.0, Y_PLAZA + 3.0, PLAZA_Z - 4.0],
      theta: 0.38, phi: 1.42,
      distance: 36, fieldOfView: 48,
      mobile: { distance: 46, fieldOfView: 52 },
      note: "正門噴泉與海洋雕塑廣場 · 雕刻彩瓷海魚噴泉、黃色拱門海洋雕塑、藍色波浪雕塑與放射花崗石鋪地",
    },
    arcades: {
      target: [sx(54.0), Y_PLAZA + 5.2, 30.0],
      theta: -2.42, phi: 1.40,
      distance: 62, fieldOfView: 50,
      mobile: { distance: 76, fieldOfView: 54 },
      note: "海濱禮品廊與夢幻水都大道 · 多色波浪磚鋪地、海濱禮品廊、珠白圓穹館與爐炭燒紅瓦穹頂",
    },
    aerial: {
      target: [sx(16.0), 10.0, 8.0],
      theta: 0.44, phi: 1.02,
      span: 235, frameWidth: 335,
      mobile: { span: 310, frameWidth: 245 },
      note: "香港海洋公園海濱樂園鳥瞰 · 正門雨篷、碧藍人工湖、海洋奇觀、登山纜車站與南朗山海馬標誌",
    },
    night: {
      target: [LAGOON_X + 10.0, Y_PLAZA + 9.0, LAGOON_Z - 14.0],
      theta: -0.58, phi: 1.34,
      distance: 92, fieldOfView: 46,
      exposure: 0.80,
      lightScale: [0.24, 0.28, 0.44],
      note: "夢幻水都夜景 · 海洋奇觀藍光蛋穹、金色波浪光帶、人工湖水幕噴泉環與纜車燈影",
    },
  };

  root.userData.setPreviewView = function setPreviewView(id) {
    const isNight = id === "night";
    gNight.visible = isNight;
    hk.strength.value = isNight ? 0.15 : 1.0;
    mAquariumGlass.emissive.setHex(isNight ? 0x1874e6 : 0x000000);
    mAquariumGlass.emissiveIntensity = isNight ? 0.68 : 0.0;
    mAquariumGold.emissive.setHex(isNight ? 0xc88218 : 0x000000);
    mAquariumGold.emissiveIntensity = isNight ? 0.30 : 0.0;
    mCanopyPTFE.emissive.setHex(isNight ? 0x5c8ad0 : 0x000000);
    mCanopyPTFE.emissiveIntensity = isNight ? 0.28 : 0.0;
    mLagoonWater.emissive.setHex(isNight ? 0x168ca8 : 0x000000);
    mLagoonWater.emissiveIntensity = isNight ? 0.42 : 0.0;
    mGlassWindow.emissive.setHex(isNight ? 0xffcb78 : 0x000000);
    mGlassWindow.emissiveIntensity = isNight ? 0.55 : 0.0;
  };

  return root;
};
