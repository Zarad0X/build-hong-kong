// Close-only terrain enrichment, photographic Kowloon Granite & subtropical woodland finishes,
// world-space UV projection for Blender crag & AFCD trail geometries, verified permanent AFCD
// signage, hand-laid summit granite steps, and dense montane forest for Lion Rock (獅子山).
// Never loaded by the distant "map" tier.
window.lrCloseDetails = (kit, cfg) => {
  const T = window.THREE;
  const {hk, root, terrain, crags, trails, signage, woodland, lighting} = kit;
  const {yAt, inPoly, polyDist, segDist, makeMat, buildTerrainMesh, makeCanopyGeo} = cfg;
  const d5 = window.LION_ROCK_DTM5;
  const {lerp, clamp, smoothstep} = T.MathUtils;
  const PI = Math.PI;
  const v = (x, y, z) => new T.Vector3(x, y, z);

  function makeTex(w, h, paint, rx = 1, ry = 1, isColor = true) {
    const tex = hk.canvas(w, h, paint);
    tex.wrapS = tex.wrapT = T.RepeatWrapping;
    tex.repeat.set(rx, ry);
    tex.anisotropy = 8;
    if (!isColor) tex.colorSpace = T.NoColorSpace;
    return tex;
  }

  // World-space box-projected UVs mutated IN PLACE on Blender BufferGeometry so
  // hybrid.mjs geometry identity tracking remains exact across mapExterior and viewer.
  function addBoxUV(geo, scale = 0.08, offset = [0, 0, 0]) {
    const pos = geo.attributes.position;
    let norm = geo.attributes.normal;
    if (!norm) { geo.computeVertexNormals(); norm = geo.attributes.normal; }
    const uv = new Float32Array(pos.count * 2);
    const [ox, oy, oz] = offset;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i) + ox, y = pos.getY(i) + oy, z = pos.getZ(i) + oz;
      const nx = Math.abs(norm.getX(i)), ny = Math.abs(norm.getY(i)), nz = Math.abs(norm.getZ(i));
      if (ny >= nx && ny >= nz) { uv[i * 2] = x * scale; uv[i * 2 + 1] = z * scale; }
      else if (nx >= nz) { uv[i * 2] = z * scale; uv[i * 2 + 1] = y * scale; }
      else { uv[i * 2] = x * scale; uv[i * 2 + 1] = y * scale; }
    }
    geo.setAttribute("uv", new T.BufferAttribute(uv, 2));
    return geo;
  }

  // Cool silver-grey / weathered charcoal-buff Kowloon Granite vertex shading IN PLACE on
  // Blender crag geometry — calibrated to fuse seamlessly with the 5 m DTM bare-rock massif!
  function addRockVertexTint(geo, ox = 0, oy = 0, oz = 0, crownY = 175) {
    const pos = geo.attributes.position;
    const norm = geo.attributes.normal;
    const col = new Float32Array(pos.count * 3);
    const cSun  = new T.Color("#aba59a");   // sunlit silver-buff Hong Kong Kowloon Granite
    const cMid  = new T.Color("#848078");   // cool weathered grey rock face
    const cDark = new T.Color("#4f4c46");   // dark vertical rain-weathering & joint shadow
    const cMoss = new T.Color("#526243");   // subtle montane lichen/moss on upper flat shelves
    const tmp = new T.Color();
    for (let i = 0; i < pos.count; i++) {
      const wx = pos.getX(i) + ox, wy = pos.getY(i) + oy, wz = pos.getZ(i) + oz;
      const ny = norm.getY(i), nz = norm.getZ(i);
      const patch = 0.5 + 0.5 * Math.sin(wx * 0.11 + wy * 0.09) * Math.cos(wz * 0.13 - wx * 0.07);
      const streak = 0.5 + 0.5 * Math.sin(wx * 0.27 - wz * 0.21 + Math.sin(wx * 0.08 + wz * 0.06) * 2.2);
      tmp.copy(cMid).lerp(cSun, clamp(0.24 + 0.44 * patch + 0.18 * Math.max(0, nz), 0, 1));
      // Natural vertical rain-streaks on sheer cliffs (File:Lion_Rock,_Hong_Kong.jpg & from_east.jpg)
      const verticalFace = smoothstep(0.62, 0.12, Math.abs(ny));
      tmp.lerp(cDark, verticalFace * smoothstep(0.56, 0.92, streak) * 0.48);
      // Olive lichen/moss on upper ledges & north-facing facets
      const ledge = smoothstep(0.56, 0.88, ny) * smoothstep(crownY - 55, crownY + 8, wy);
      tmp.lerp(cMoss, ledge * (nz < 0 ? 0.46 : 0.20));
      const hi = smoothstep(crownY - 14, crownY + 10, wy) * (0.45 + 0.55 * Math.max(0, ny));
      tmp.multiplyScalar(0.92 + 0.14 * hi);
      col[i * 3] = tmp.r; col[i * 3 + 1] = tmp.g; col[i * 3 + 2] = tmp.b;
    }
    geo.setAttribute("color", new T.BufferAttribute(col, 3));
    return geo;
  }

  // ── 1. Photographic Kowloon Granite, Ground & Timber Canvas Textures (zero corduroy stripes!) ──
  const rngG = hk.rng(49501);
  const graniteMap = makeTex(512, 512, (ctx, w, h) => {
    ctx.fillStyle = "#9d988e"; ctx.fillRect(0, 0, w, h);
    // Soft organic mineral blotches & weathered lichen clouds (cool silver-grey / warm buff / charcoal)
    for (let i = 0; i < 240; i++) {
      const cx = rngG() * w, cy = rngG() * h, rad = 10 + rngG() * 44;
      const t = rngG();
      ctx.fillStyle = t < 0.34 ? "rgba(74,72,67,0.16)" : t < 0.68 ? "rgba(186,180,168,0.16)" : "rgba(136,126,112,0.15)";
      ctx.beginPath();
      ctx.ellipse(cx, cy, rad, rad * (0.45 + rngG() * 0.85), rngG() * PI, 0, PI * 2);
      ctx.fill();
    }
    // Irregular angular granite fracture cracks (polygonal jagged paths, zero straight grid lines)
    ctx.lineCap = "round";
    for (let i = 0; i < 42; i++) {
      let px = rngG() * w, py = rngG() * h;
      const ang0 = rngG() * PI * 2;
      ctx.strokeStyle = rngG() > 0.35 ? "rgba(44,42,38,0.28)" : "rgba(212,206,194,0.22)";
      ctx.lineWidth = 0.8 + rngG() * 2.2;
      ctx.beginPath(); ctx.moveTo(px, py);
      for (let s = 0; s < 5; s++) {
        const a = ang0 + (rngG() - 0.5) * 0.85;
        const step = 12 + rngG() * 28;
        px += Math.cos(a) * step; py += Math.sin(a) * step;
        ctx.lineTo(px, py);
      }
      ctx.stroke();
    }
    // Fine salt-and-pepper Kowloon Granite quartz / feldspar / biotite crystal speckles
    for (let i = 0; i < 26000; i++) {
      const t = rngG();
      ctx.fillStyle = t < 0.30 ? "rgba(50,48,44,0.30)" : t < 0.68 ? "rgba(218,214,204,0.28)" : "rgba(148,140,126,0.24)";
      ctx.fillRect(rngG() * w, rngG() * h, 1 + rngG() * 2.3, 1 + rngG() * 2.2);
    }
  }, 1, 1, true);

  const graniteBump = makeTex(256, 256, (ctx, w, h) => {
    ctx.fillStyle = "#868686"; ctx.fillRect(0, 0, w, h);
    const rb = hk.rng(49502);
    for (let i = 0; i < 120; i++) {
      const g = 96 + Math.floor(rb() * 68);
      ctx.fillStyle = `rgba(${g},${g},${g},0.28)`;
      ctx.beginPath();
      ctx.ellipse(rb() * w, rb() * h, 6 + rb() * 22, 4 + rb() * 18, rb() * PI, 0, PI * 2);
      ctx.fill();
    }
    for (let i = 0; i < 34; i++) {
      let px = rb() * w, py = rb() * h;
      const a0 = rb() * PI * 2;
      ctx.strokeStyle = "rgba(28,28,28,0.48)";
      ctx.lineWidth = 1.0 + rb() * 2.0;
      ctx.beginPath(); ctx.moveTo(px, py);
      for (let s = 0; s < 4; s++) {
        const a = a0 + (rb() - 0.5) * 0.9;
        px += Math.cos(a) * (10 + rb() * 20); py += Math.sin(a) * (10 + rb() * 20);
        ctx.lineTo(px, py);
      }
      ctx.stroke();
    }
    for (let i = 0; i < 7000; i++) {
      const g = 74 + Math.floor(rb() * 135);
      ctx.fillStyle = `rgb(${g},${g},${g})`;
      ctx.fillRect(rb() * w, rb() * h, 1 + rb() * 2.4, 1 + rb() * 2.4);
    }
  }, 1, 1, false);

  const groundDetail = makeTex(512, 512, (ctx, w, h) => {
    ctx.fillStyle = "#dcdcd4"; ctx.fillRect(0, 0, w, h);
    const rg = hk.rng(49503);
    for (let i = 0; i < 180; i++) {
      const t = rg();
      ctx.fillStyle = t < 0.45 ? "rgba(86,98,74,0.16)" : "rgba(182,178,166,0.15)";
      ctx.beginPath();
      ctx.ellipse(rg() * w, rg() * h, 8 + rg() * 28, 6 + rg() * 24, rg() * PI, 0, PI * 2);
      ctx.fill();
    }
    for (let i = 0; i < 18000; i++) {
      const t = rg();
      ctx.fillStyle = t < 0.38 ? "rgba(68,82,58,0.22)" : t < 0.72 ? "rgba(222,220,208,0.18)" : "rgba(104,98,86,0.20)";
      ctx.fillRect(rg() * w, rg() * h, 1.5 + rg() * 4.5, 1.5 + rg() * 4.2);
    }
  }, 1, 1, true);

  const timberTex = makeTex(256, 256, (ctx, w, h) => {
    ctx.fillStyle = "#5c4a38"; ctx.fillRect(0, 0, w, h);
    const rt = hk.rng(49504);
    for (let y = 0; y < h; y += 2) {
      const shade = 74 + Math.floor(Math.sin(y * 0.14) * 12 + rt() * 18);
      ctx.fillStyle = `rgb(${shade + 12},${shade - 2},${shade - 16})`;
      ctx.fillRect(0, y, w, 2);
    }
    for (let i = 0; i < 1800; i++) {
      ctx.fillStyle = rt() > 0.5 ? "rgba(210,198,176,0.12)" : "rgba(32,24,18,0.18)";
      ctx.fillRect(rt() * w, rt() * h, 8 + rt() * 34, 1.2);
    }
  }, 1, 1, true);

  const fauxLogTex = makeTex(256, 256, (ctx, w, h) => {
    ctx.fillStyle = "#5b554c"; ctx.fillRect(0, 0, w, h);
    const rl = hk.rng(49505);
    for (let i = 0; i < 90; i++) {
      ctx.fillStyle = rl() > 0.5 ? "rgba(42,38,34,0.30)" : "rgba(132,126,114,0.22)";
      ctx.fillRect(rl() * w, 0, 2 + rl() * 5, h);
    }
    for (let i = 0; i < 3200; i++) {
      ctx.fillStyle = rl() > 0.5 ? "rgba(162,158,144,0.18)" : "rgba(36,34,30,0.22)";
      ctx.fillRect(rl() * w, rl() * h, 1.5 + rl() * 2.5, 4 + rl() * 14);
    }
  }, 1, 1, true);

  const concreteTex = makeTex(256, 256, (ctx, w, h) => {
    ctx.fillStyle = "#b8b4a8"; ctx.fillRect(0, 0, w, h);
    const rc = hk.rng(49506);
    for (let i = 0; i < 5500; i++) {
      const g = 148 + Math.floor(rc() * 58);
      ctx.fillStyle = `rgba(${g},${g - 2},${g - 6},0.32)`;
      ctx.fillRect(rc() * w, rc() * h, 1 + rc() * 3, 1 + rc() * 3);
    }
  }, 1, 1, true);

  const cragMat = makeMat(0xffffff, 0.92, {
    vertexColors: true, map: graniteMap, bumpMap: graniteBump, bumpScale: 0.24,
  });
  const boulderMat = makeMat(0xffffff, 0.91, {
    vertexColors: true, map: graniteMap, bumpMap: graniteBump, bumpScale: 0.16,
  });
  const timberMat = makeMat("#8a745c", 0.86, {map: timberTex, bumpMap: graniteBump, bumpScale: 0.015});
  const fauxLogMat = makeMat("#746e63", 0.92, {map: fauxLogTex, bumpMap: graniteBump, bumpScale: 0.022});
  const concreteMat = makeMat("#c8c4b8", 0.90, {map: concreteTex});
  const steelPostMat = makeMat("#2f3335", 0.48, {metalness: 0.42});
  hk.satin(steelPostMat, 0.35);

  // ── 2. High-Resolution Official HK LandsD 5 m DTM Terrain Mesh (Organic Trimmed Footprint) ──
  buildTerrainMesh(terrain, d5, 128, 97, groundDetail);

  // ── 3. Mount All 6 Original Blender 5.2.6 LTS Sculpted Assets ──
  // (Identical counts & visibility in mapExterior and viewer — verified by hybrid.mjs!)

  // 3a. Lion Head overhanging granite monolith & sheer cliff crag (anchor: -142, 160, 0)
  const headGeo = addRockVertexTint(addBoxUV(window.lrLionHeadCrag(T), 0.055, [-142, 160, 0]), -142, 160, 0, 178);
  const headMesh = new T.Mesh(headGeo, cragMat);
  headMesh.position.set(-142, 160, 0);
  headMesh.castShadow = headMesh.receiveShadow = true;
  crags.add(headMesh);

  // 3b. Middle Peak cliff, Hind Paw Buttress & Lion's Belly Granite Slab (anchor: 0, 120, 40)
  const bellyGeo = addRockVertexTint(addBoxUV(window.lrBellyCliffs(T), 0.050, [0, 120, 40]), 0, 120, 40, 174);
  const bellyMesh = new T.Mesh(bellyGeo, cragMat);
  bellyMesh.position.set(0, 120, 40);
  bellyMesh.castShadow = bellyMesh.receiveShadow = true;
  crags.add(bellyMesh);

  // 3c. Weathered Kowloon Granite Summit & Slope Tor Boulders (InstancedMesh × 20)
  //     Covers Lion Head crown, Middle Peak crest, East Peak warning sign tors (summit_10.jpg),
  //     Lion's Tail Ridge, AND rocky lower south hillside outcrops visible in map-close!
  const torGeo = addRockVertexTint(addBoxUV(window.lrSummitBoulders(T), 0.28), 0, 178, 0, 180);
  const torSpecs = [
    // Lion Head asymmetric embedded shoulder & NW brow rocks (no paired "ears" silhouette!)
    [-133.8, -3.2, 1.38, 1.02, 1.24,  0.42, -1.35],
    [-149.2, -5.8, 1.18, 0.88, 1.10, -0.78, -1.45],
    // Middle Peak viewing crest rocks (lionrock_view1_2016.jpg foreground)
    [ -85.0, 13.5, 1.55, 1.22, 1.35,  0.22, -0.6],
    [ -68.0, 15.0, 1.45, 1.15, 1.30,  1.10, -0.5],
    [ -48.0, 16.5, 1.40, 1.18, 1.25, -0.80, -0.5],
    // Saddle / mid-ridge rock outcrops (summit_12.jpg central crag)
    [  32.0,  2.5, 1.65, 1.32, 1.40,  0.48, -0.7],
    [  55.0,  0.5, 1.50, 1.25, 1.32, -0.35, -0.6],
    // East Peak (495 m) perched boulders right behind cliff warning sign (summit_10.jpg!)
    [ 127.6, -4.0, 1.25, 1.20, 1.15,  0.15, -0.25],
    [ 123.5,  2.8, 1.18, 0.96, 1.14,  1.45, -0.45],
    [ 111.5, -7.2, 1.08, 0.90, 1.04, -1.10, -0.40],
    // Lion's Tail Ridge (獅尾脊) prominent rocky knolls
    [ 152.0,  0.5, 1.75, 1.35, 1.50,  0.65, -0.7],
    [ 185.0, 34.0, 1.85, 1.40, 1.60, -0.40, -0.8],
    [ 222.0, 84.0, 1.90, 1.45, 1.65,  0.90, -0.8],
    // Western approach outcrop below Lion Head
    [-186.0, -18.0, 1.60, 1.28, 1.45, -0.25, -0.7],
    // Lower south hillside weathered granite boulders (visible at close range in map-close!)
    [ -18.0, 148.0, 2.10, 1.45, 1.80,  0.35, -0.9],
    [   6.0, 156.0, 1.90, 1.35, 1.70, -0.82, -0.9],
    [  24.0, 144.0, 2.25, 1.50, 1.85,  1.20, -1.0],
    [ -36.0, 158.0, 1.85, 1.30, 1.65, -0.45, -0.8],
    [  -6.0, 166.0, 1.70, 1.18, 1.55,  0.75, -0.8],
    [  18.0, 168.0, 1.75, 1.22, 1.50, -1.30, -0.8],
  ];
  const torInst = new T.InstancedMesh(torGeo, boulderMat, torSpecs.length);
  const shim = new T.Object3D();
  torSpecs.forEach(([x, z, sx, sy, sz, rot, dy], idx) => {
    shim.position.set(x, yAt(x, z) + dy, z);
    shim.rotation.set(0, rot, 0);
    shim.scale.set(sx, sy, sz);
    shim.updateMatrix();
    torInst.setMatrixAt(idx, shim.matrix);
  });
  torInst.instanceMatrix.needsUpdate = true;
  torInst.castShadow = torInst.receiveShadow = true;
  crags.add(torInst);

  // 3d. AFCD 495 m East Peak Wooden Elevation Lectern Plaque (summit_2019.jpg, summit_plate.jpg)
  const PLAQUE_X = 117.2, PLAQUE_Z = -3.8;
  const PLAQUE_Y = yAt(PLAQUE_X, PLAQUE_Z);
  const PLAQUE_YAW = 0.08;
  const plaqueGeo = addBoxUV(window.lrSummitPlaque(T), 1.6);
  const plaqueMesh = new T.Mesh(plaqueGeo, timberMat);
  plaqueMesh.position.set(PLAQUE_X, PLAQUE_Y, PLAQUE_Z);
  plaqueMesh.rotation.y = PLAQUE_YAW;
  plaqueMesh.castShadow = plaqueMesh.receiveShadow = true;
  signage.add(plaqueMesh);

  // 3e. AFCD Molded Faux-Timber Concrete Safety Railing (from_east.jpg, trail_rocky.jpg, ridge_east.jpg)
  const railGeo = addBoxUV(window.lrTrailRailing(T), 1.4);
  const railPaths = [
    [
      [-122.0, -2.0], [-120.2, -1.5], [-118.4, -1.1], [-116.6, -0.7],
      [-114.8, -0.3], [-113.0,  0.1], [-111.2,  0.5], [-109.4,  0.9],
      [-107.6,  1.2], [-105.8,  1.4], [-104.0,  1.6], [-102.2,  1.8],
    ],
    [
      [108.5, -24.0], [109.6, -22.2], [110.7, -20.5], [111.8, -18.8],
      [112.9, -17.1], [114.0, -15.4], [115.1, -13.7],
    ],
  ];
  const railMats = [];
  for (const pts of railPaths) {
    for (let i = 0; i < pts.length - 1; i++) {
      const [x0, z0] = pts[i], [x1, z1] = pts[i + 1];
      const y0 = yAt(x0, z0), y1 = yAt(x1, z1);
      const dx = x1 - x0, dz = z1 - z0, dy = y1 - y0;
      const horiz = Math.hypot(dx, dz);
      const yaw = Math.atan2(-dz, dx);
      const pitch = Math.atan2(dy, horiz);
      const qYaw = new T.Quaternion().setFromAxisAngle(v(0, 1, 0), yaw);
      const qSlope = new T.Quaternion().setFromAxisAngle(v(0, 0, 1), clamp(pitch, -0.42, 0.42));
      shim.position.set(x0, y0, z0);
      shim.quaternion.copy(qYaw).multiply(qSlope);
      shim.scale.set(horiz / 1.85, 1, 1);
      shim.updateMatrix();
      railMats.push(shim.matrix.clone());
    }
  }
  const railInst = new T.InstancedMesh(railGeo, fauxLogMat, railMats.length);
  railMats.forEach((m, i) => railInst.setMatrixAt(i, m));
  railInst.instanceMatrix.needsUpdate = true;
  railInst.castShadow = railInst.receiveShadow = true;
  trails.add(railInst);

  // 3f. AFCD MacLehose Trail Section 5 Concrete Distance Post M105 (OSM node 1102084615)
  //     Faces NNW toward hikers walking MacLehose Trail Section 5 beside the west spur!
  const M105_X = -132.5, M105_Z = -196.0;
  const M105_Y = yAt(M105_X, M105_Z);
  const M105_YAW = PI - 0.16;
  const m105Geo = addBoxUV(window.lrDistancePost(T), 2.2);
  const m105Mesh = new T.Mesh(m105Geo, concreteMat);
  m105Mesh.position.set(M105_X, M105_Y, M105_Z);
  m105Mesh.rotation.y = M105_YAW;
  m105Mesh.castShadow = m105Mesh.receiveShadow = true;
  signage.add(m105Mesh);

  // ── 4. High-Resolution Vector Canvas Permanent AFCD Signage (100% Photo-Verified) ──

  // 4a. Front carved wooden faceplate on the 495 m Summit Lectern Plaque (summit_2019.jpg)
  const plaqueTex = hk.canvas(1024, 580, (ctx, w, h) => {
    ctx.fillStyle = "#6c5944"; ctx.fillRect(0, 0, w, h);
    const r = hk.rng(49510);
    for (let y = 0; y < h; y += 2) {
      const n = Math.floor(Math.sin(y * 0.11) * 8 + r() * 14);
      ctx.fillStyle = `rgb(${102 + n},${86 + n},${66 + n})`;
      ctx.fillRect(0, y, w, 2);
    }
    for (let i = 0; i < 4000; i++) {
      ctx.fillStyle = r() > 0.5 ? "rgba(218,208,186,0.10)" : "rgba(38,28,20,0.14)";
      ctx.fillRect(r() * w, r() * h, 14 + r() * 54, 1.5);
    }
    ctx.fillStyle = "rgba(32,24,18,0.82)";
    ctx.fillRect(0, 204, w, 6);
    ctx.fillRect(0, 386, w, 6);
    ctx.strokeStyle = "#f1eee6"; ctx.lineWidth = 10;
    ctx.strokeRect(26, 22, w - 52, h - 44);
    // Bottom-left circular AFCD Country Parks pine emblem
    const ex = 118, ey = 468, er = 54;
    ctx.save();
    ctx.beginPath(); ctx.arc(ex, ey, er, 0, PI * 2); ctx.fillStyle = "#527d55"; ctx.fill();
    ctx.lineWidth = 5; ctx.strokeStyle = "#1b3324"; ctx.stroke();
    ctx.beginPath(); ctx.arc(ex, ey, er - 9, 0, PI * 2); ctx.fillStyle = "#8ab485"; ctx.fill();
    ctx.beginPath(); ctx.arc(ex, ey, er - 9, 0.25, PI - 0.25); ctx.fillStyle = "#3f87b4"; ctx.fill();
    ctx.fillStyle = "#183c26";
    ctx.beginPath();
    ctx.moveTo(ex, ey - 38); ctx.lineTo(ex + 22, ey - 8); ctx.lineTo(ex + 10, ey - 8);
    ctx.lineTo(ex + 28, ey + 18); ctx.lineTo(ex - 28, ey + 18); ctx.lineTo(ex - 10, ey - 8);
    ctx.lineTo(ex - 22, ey - 8); ctx.closePath(); ctx.fill();
    ctx.fillRect(ex - 5, ey + 18, 10, 12);
    ctx.restore();
    function drawText(txt, x, y, font, align = "center") {
      ctx.font = font; ctx.textAlign = align; ctx.textBaseline = "middle";
      ctx.fillStyle = "rgba(28,22,16,0.72)"; ctx.fillText(txt, x + 3, y + 3);
      ctx.fillStyle = "#f7f5ee"; ctx.fillText(txt, x, y);
    }
    drawText("獅   子   山", w * 0.51, 114, "700 116px 'Noto Serif TC', 'PMingLiU', serif");
    drawText("LION    ROCK", w * 0.51, 296, "700 84px 'Arial', sans-serif");
    drawText("高 度", 320, 434, "700 44px 'Noto Sans TC', sans-serif");
    drawText("Altitude", 320, 496, "700 48px 'Arial', sans-serif");
    drawText("495", 585, 466, "700 94px 'Arial', sans-serif");
    drawText("米", 760, 434, "700 44px 'Noto Sans TC', sans-serif");
    drawText("M", 760, 496, "700 50px 'Arial', sans-serif");
  });
  plaqueTex.anisotropy = 8;
  const plaqueFace = new T.Mesh(
    new T.PlaneGeometry(1.18, 0.65),
    new T.MeshStandardMaterial({map: plaqueTex, roughness: 0.82})
  );
  const TILT = -42 * PI / 180;
  const pGroup = new T.Group();
  pGroup.position.set(PLAQUE_X, PLAQUE_Y, PLAQUE_Z);
  pGroup.rotation.y = PLAQUE_YAW;
  plaqueFace.position.set(0, 1.18 + 0.038 * Math.sin(-TILT), 0.02 + 0.038 * Math.cos(-TILT));
  plaqueFace.rotation.x = TILT;
  pGroup.add(plaqueFace);
  signage.add(pGroup);

  // 4b. Authentic AFCD Red-Bordered Cliff Warning Signs (懸崖危險 切勿前進)
  const warnTex = hk.canvas(512, 384, (ctx, w, h) => {
    ctx.fillStyle = "#b82c25"; ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = "#f2efe8"; ctx.lineWidth = 6; ctx.strokeRect(8, 8, w - 16, h - 16);
    ctx.fillStyle = "#f4f2ec"; ctx.fillRect(28, 28, 304, 248);
    ctx.fillStyle = "#1c1e1f"; ctx.fillRect(42, 42, 276, 220);
    ctx.fillStyle = "#f4f2ec";
    ctx.beginPath();
    ctx.moveTo(42, 42); ctx.lineTo(158, 42); ctx.lineTo(168, 92);
    ctx.lineTo(148, 128); ctx.lineTo(132, 178); ctx.lineTo(140, 262);
    ctx.lineTo(42, 262); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = "#f4f2ec"; ctx.lineWidth = 8; ctx.lineCap = "round";
    ctx.beginPath(); ctx.arc(212, 114, 14, 0, PI * 2); ctx.fill();
    ctx.beginPath();
    ctx.moveTo(205, 130); ctx.lineTo(188, 174);
    ctx.moveTo(198, 144); ctx.lineTo(234, 132);
    ctx.moveTo(198, 144); ctx.lineTo(174, 124);
    ctx.moveTo(188, 174); ctx.lineTo(220, 206);
    ctx.moveTo(188, 174); ctx.lineTo(170, 212);
    ctx.stroke();
    ctx.lineWidth = 4;
    ctx.beginPath(); ctx.arc(228, 152, 24, -0.6, 0.7); ctx.stroke();
    ctx.fillStyle = "#f8f6f0";
    ctx.font = "700 34px 'Noto Sans TC', sans-serif";
    ctx.textAlign = "center"; ctx.textBaseline = "middle";
    ["懸", "崖", "危", "險"].forEach((ch, i) => ctx.fillText(ch, 444, 64 + i * 54));
    ["切", "勿", "前", "進"].forEach((ch, i) => ctx.fillText(ch, 384, 64 + i * 54));
    ctx.fillStyle = "#f4f2ec"; ctx.fillRect(28, 288, 456, 68);
    ctx.fillStyle = "#b82c25"; ctx.font = "800 30px Arial, sans-serif";
    ctx.textAlign = "left"; ctx.fillText("DANGER", 44, 314);
    ctx.fillStyle = "#1c1e1f"; ctx.font = "700 22px Arial, sans-serif";
    ctx.fillText("Steep Cliff. Do Not Proceed.", 44, 342);
  });
  const afcdSubTex = hk.canvas(512, 96, (ctx, w, h) => {
    ctx.fillStyle = "#eceae2"; ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = "#4c544e"; ctx.lineWidth = 4; ctx.strokeRect(4, 4, w - 8, h - 8);
    ctx.fillStyle = "#243b2c"; ctx.textAlign = "center"; ctx.textBaseline = "middle";
    ctx.font = "700 28px 'Noto Sans TC', sans-serif";
    ctx.fillText("漁農自然護理署 · 郊野公園及海岸公園管理局", w / 2, 34);
    ctx.font = "600 18px Arial, sans-serif";
    ctx.fillText("Agriculture, Fisheries and Conservation Department", w / 2, 70);
  });

  function addCliffWarningSign(x, z, yaw, scale = 1.0) {
    const g = new T.Group();
    const y = yAt(x, z);
    g.position.set(x, y, z);
    g.rotation.y = yaw;
    const h = 1.65 * scale, bw = 0.86 * scale, bh = 0.64 * scale;
    const postGeo = new T.CylinderGeometry(0.028 * scale, 0.030 * scale, h + 0.45, 8);
    for (const sx of [-bw * 0.44, bw * 0.44]) {
      const p = new T.Mesh(postGeo, steelPostMat);
      p.position.set(sx, (h - 0.35) * 0.5, 0);
      p.castShadow = p.receiveShadow = true;
      g.add(p);
    }
    const board = new T.Mesh(new T.BoxGeometry(bw, bh, 0.024 * scale), steelPostMat);
    board.position.set(0, h - bh * 0.52, 0);
    board.castShadow = board.receiveShadow = true;
    g.add(board);
    const faceMat = new T.MeshStandardMaterial({map: warnTex, roughness: 0.45});
    for (const side of [1, -1]) {
      const face = new T.Mesh(new T.PlaneGeometry(bw * 0.96, bh * 0.95), faceMat);
      face.position.set(0, h - bh * 0.52, side * (0.014 * scale));
      if (side < 0) face.rotation.y = PI;
      g.add(face);
    }
    const sub = new T.Mesh(new T.BoxGeometry(bw * 0.92, 0.17 * scale, 0.018 * scale), steelPostMat);
    sub.position.set(0, h - bh - 0.14 * scale, 0);
    g.add(sub);
    const subFace = new T.Mesh(new T.PlaneGeometry(bw * 0.90, 0.16 * scale), new T.MeshStandardMaterial({map: afcdSubTex, roughness: 0.55}));
    subFace.position.set(0, h - bh - 0.14 * scale, 0.011 * scale);
    g.add(subFace);
    signage.add(g);
  }
  addCliffWarningSign(-115.2, -0.2, 1.38, 1.0);
  addCliffWarningSign(122.4, -4.1, -0.35, 1.24);

  // 4c. MacLehose Trail Sec. 5 Distance Post M105 Faceplate & Number Band (OSM node 1102084615)
  const m105TopTex = hk.canvas(256, 256, (ctx, w, h) => {
    ctx.fillStyle = "#3a403c"; ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = "#e8c448"; ctx.lineWidth = 8; ctx.strokeRect(10, 10, w - 20, h - 20);
    ctx.fillStyle = "#f4d24e"; ctx.font = "800 66px Arial, sans-serif";
    ctx.textAlign = "center"; ctx.textBaseline = "middle";
    ctx.fillText("M105", w / 2, 76);
    ctx.fillStyle = "#f2efe8"; ctx.font = "700 26px 'Noto Sans TC', sans-serif";
    ctx.fillText("麥理浩徑", w / 2, 136);
    ctx.font = "600 20px Arial, sans-serif";
    ctx.fillText("MacLehose Trail", w / 2, 168);
    ctx.fillStyle = "#d8d6ce"; ctx.font = "700 22px monospace";
    ctx.fillText("KK 099 747", w / 2, 212);
  });
  const m105SideTex = hk.canvas(128, 384, (ctx, w, h) => {
    ctx.fillStyle = "#b8b4a8"; ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = "#2b302e"; ctx.fillRect(10, 14, w - 20, h - 28);
    ctx.fillStyle = "#f4d24e"; ctx.font = "800 56px Arial, sans-serif";
    ctx.textAlign = "center"; ctx.textBaseline = "middle";
    ["M", "1", "0", "5"].forEach((ch, i) => ctx.fillText(ch, w / 2, 72 + i * 80));
  });
  const m105Group = new T.Group();
  m105Group.position.set(M105_X, M105_Y, M105_Z);
  m105Group.rotation.y = M105_YAW;
  const m105Plate = new T.Mesh(new T.PlaneGeometry(0.195, 0.215), new T.MeshStandardMaterial({map: m105TopTex, roughness: 0.55}));
  m105Plate.position.set(0, 1.135, 0.008);
  m105Plate.rotation.x = -PI / 2 + 32 * PI / 180;
  m105Group.add(m105Plate);
  const m105Front = new T.Mesh(new T.PlaneGeometry(0.145, 0.50), new T.MeshStandardMaterial({map: m105SideTex, roughness: 0.65}));
  m105Front.position.set(0, 0.61, 0.128);
  m105Group.add(m105Front);
  signage.add(m105Group);

  // 4d. AFCD Lion Rock Country Park Wooden Directional Signposts & Rugged-Trail Caution Boards
  //     Placed at BOTH verified MacLehose Trail Sec. 5 summit approaches:
  //     (1) West Approach right beside M105 (-129.8, -195.0): 0.4 km to Lion Rock West Cliff
  //     (2) East Spur above Garter Pass (148.0, -94.0): 0.5 km stone steps to Lion Rock Summit
  const ruggedTex = hk.canvas(512, 320, (ctx, w, h) => {
    ctx.fillStyle = "#f3efe6"; ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = "#b82c25"; ctx.fillRect(0, 0, w, 66);
    ctx.strokeStyle = "#b82c25"; ctx.lineWidth = 8; ctx.strokeRect(4, 4, w - 8, h - 8);
    ctx.fillStyle = "#ffffff"; ctx.textAlign = "center"; ctx.textBaseline = "middle";
    ctx.font = "800 34px 'Noto Sans TC', sans-serif";
    ctx.fillText("警告  WARNING", w / 2, 34);
    ctx.fillStyle = "#1c1e1f";
    ctx.font = "700 28px 'Noto Sans TC', sans-serif";
    ctx.fillText("此段路艱險難行，只宜有經驗", w / 2, 118);
    ctx.fillText("及裝備良好的人士前往。", w / 2, 158);
    ctx.font = "600 20px Arial, sans-serif";
    ctx.fillText("Rugged & Steep Trail. Experienced &", w / 2, 214);
    ctx.fillText("Well-Equipped Hikers Only.", w / 2, 244);
    ctx.fillStyle = "#2b4d37"; ctx.font = "700 18px 'Noto Sans TC', sans-serif";
    ctx.fillText("漁農自然護理署 · 獅子山郊野公園", w / 2, 290);
  });

  function addTrailSignpostCluster(sx, sz, distSummit, rot1, rot2, warnOffX, warnOffZ, warnYaw) {
    const sy = yAt(sx, sz);
    const g = new T.Group();
    g.position.set(sx, sy, sz);
    const spPost = new T.Mesh(new T.BoxGeometry(0.16, 2.55, 0.16), timberMat);
    spPost.position.set(0, 1.10, 0); spPost.castShadow = spPost.receiveShadow = true;
    g.add(spPost);
    const spCap = new T.Mesh(new T.ConeGeometry(0.115, 0.11, 4), timberMat);
    spCap.position.set(0, 2.43, 0); spCap.rotation.y = PI / 4;
    g.add(spCap);
    function addFinger(labelZh, labelEn, distText, yH, rotY) {
      const fg = new T.Group();
      fg.position.set(0, yH, 0); fg.rotation.y = rotY;
      const arm = new T.Mesh(new T.BoxGeometry(1.14, 0.24, 0.042), timberMat);
      arm.position.set(0.47, 0, 0); arm.castShadow = arm.receiveShadow = true;
      fg.add(arm);
      const tex = hk.canvas(512, 128, (ctx, w, h) => {
        ctx.fillStyle = "#594534"; ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = "#eae5d9"; ctx.lineWidth = 5; ctx.strokeRect(6, 6, w - 12, h - 12);
        ctx.fillStyle = "#f7f4ec"; ctx.textAlign = "left"; ctx.textBaseline = "middle";
        ctx.font = "700 44px 'Noto Sans TC', sans-serif"; ctx.fillText(labelZh, 26, 44);
        ctx.font = "700 28px Arial, sans-serif"; ctx.fillText(labelEn, 26, 92);
        ctx.textAlign = "right"; ctx.font = "700 34px Arial, sans-serif";
        ctx.fillText(distText, w - 26, 66);
      });
      for (const s of [1, -1]) {
        const f = new T.Mesh(new T.PlaneGeometry(1.08, 0.21), new T.MeshStandardMaterial({map: tex, roughness: 0.78}));
        f.position.set(0.47, 0, s * 0.023);
        if (s < 0) f.rotation.y = PI;
        fg.add(f);
      }
      g.add(fg);
    }
    addFinger("獅子山", "Lion Rock", distSummit, 2.12, rot1);
    addFinger("麥理浩徑五段", "MacLehose Trail Sec. 5", "← 500 m", 1.80, rot2);

    const rwGroup = new T.Group();
    rwGroup.position.set(warnOffX, yAt(sx + warnOffX, sz + warnOffZ) - sy, warnOffZ);
    rwGroup.rotation.y = warnYaw;
    for (const px of [-0.36, 0.36]) {
      const p = new T.Mesh(new T.CylinderGeometry(0.026, 0.028, 1.55, 8), steelPostMat);
      p.position.set(px, 0.65, 0); rwGroup.add(p);
    }
    const rwBox = new T.Mesh(new T.BoxGeometry(0.84, 0.54, 0.028), steelPostMat);
    rwBox.position.set(0, 1.22, 0); rwGroup.add(rwBox);
    const rwFace = new T.Mesh(new T.PlaneGeometry(0.80, 0.50), new T.MeshStandardMaterial({map: ruggedTex, roughness: 0.52}));
    rwFace.position.set(0, 1.22, 0.016); rwGroup.add(rwFace);
    g.add(rwGroup);
    signage.add(g);
  }
  const SPUR_X = 148.0, SPUR_Z = -94.0;
  addTrailSignpostCluster(SPUR_X, SPUR_Z, "0.5 km →", -2.15, 0.98, 2.2, -1.2, 0.45);
  // West MacLehose Trail Sec. 5 junction on the south verge beside M105 (1.8 m clear of stepping stones!)
  addTrailSignpostCluster(-130.0, -194.8, "0.4 km →", -1.45, 0.14, 1.9, 1.1, PI - 0.12);

  // ── 5. Hand-Laid Granite Stone Steps & Summit Ridge Footpath Ribbon ──
  const pathMat = makeMat("#b4a895", 0.96, {map: graniteMap});
  const stepMat = makeMat("#948d82", 0.92, {map: graniteMap, bumpMap: graniteBump, bumpScale: 0.04});

  function buildPathRibbon(pts, halfW, lift = 0.14) {
    if (pts.length < 2) return;
    const dense = [pts[0]];
    for (let i = 0; i < pts.length - 1; i++) {
      const [ax, az] = pts[i], [bx, bz] = pts[i + 1];
      const n = Math.max(1, Math.ceil(Math.hypot(bx - ax, bz - az) / 3.2));
      for (let k = 1; k <= n; k++) dense.push([lerp(ax, bx, k / n), lerp(az, bz, k / n)]);
    }
    const pos = [], uv = [], idx = [];
    let arc = 0;
    const valid = new Array(dense.length);
    for (let i = 0; i < dense.length; i++) {
      const [x, z] = dense[i];
      if (i > 0) arc += Math.hypot(x - dense[i - 1][0], z - dense[i - 1][1]);
      const prev = dense[Math.max(0, i - 1)], next = dense[Math.min(dense.length - 1, i + 1)];
      let tx = next[0] - prev[0], tz = next[1] - prev[1];
      const len = Math.hypot(tx, tz) || 1;
      tx /= len; tz /= len;
      const nx = -tz * halfW, nz = tx * halfW;
      const yc = yAt(x, z);
      const yl = yAt(x - nx, z - nz) + lift;
      const yr = yAt(x + nx, z + nz) + lift;
      valid[i] = yc >= 2.2 && (yl - lift) >= 1.2 && (yr - lift) >= 1.2;
      pos.push(x - nx, yl, z - nz, x + nx, yr, z + nz);
      uv.push(0, arc * 0.25, 1, arc * 0.25);
    }
    for (let i = 0; i < dense.length - 1; i++) {
      if (!valid[i] || !valid[i + 1]) continue;
      const k = i * 2;
      // Counter-clockwise winding from above (+Y upward normals so trail bed renders upward!)
      idx.push(k, k + 1, k + 2, k + 1, k + 3, k + 2);
    }
    const g = new T.BufferGeometry();
    g.setAttribute("position", new T.Float32BufferAttribute(pos, 3));
    g.setAttribute("uv", new T.Float32BufferAttribute(uv, 2));
    g.setIndex(idx); g.computeVertexNormals();
    const m = new T.Mesh(g, pathMat);
    m.receiveShadow = true;
    trails.add(m);
  }
  buildPathRibbon(d5.summitTrail, 1.35, 0.16);
  buildPathRibbon(d5.headSpur, 1.05, 0.18);
  buildPathRibbon(d5.maclehoseTrail, 1.65, 0.15);

  const stepGeo = new T.BoxGeometry(1.0, 1.0, 1.0);
  const stepMats = [];
  const rngS = hk.rng(49520);
  function populateSteps(pts, spacing = 1.55) {
    let rem = 0;
    for (let i = 0; i < pts.length - 1; i++) {
      const [ax, az] = pts[i], [bx, bz] = pts[i + 1];
      const segLen = Math.hypot(bx - ax, bz - az);
      if (segLen < 0.2) continue;
      const yaw = Math.atan2(bx - ax, bz - az);
      for (let d = rem; d < segLen; d += spacing) {
        const t = d / segLen;
        const x = lerp(ax, bx, t), z = lerp(az, bz, t);
        const y0 = yAt(x, z);
        if (y0 < 2.4) continue;
        const slope = Math.abs(yAt(x + (bx - ax) / segLen * 2, z + (bz - az) / segLen * 2) - y0) * 0.5;
        if (slope < 0.13 && x < 70 && x > -20) continue;
        const w = 1.45 + rngS() * 0.55;
        const depth = 0.54 + rngS() * 0.26;
        const h = 0.68 + rngS() * 0.14;
        // Deeply embedded horizontal granite block (-0.50 m below grade, +0.18 m tread top -> zero air gaps!)
        shim.position.set(x + (rngS() - 0.5) * 0.16, y0 - 0.14, z + (rngS() - 0.5) * 0.16);
        shim.rotation.set((rngS() - 0.5) * 0.04, yaw + (rngS() - 0.5) * 0.16, (rngS() - 0.5) * 0.04);
        shim.scale.set(w, h, depth);
        shim.updateMatrix();
        stepMats.push(shim.matrix.clone());
      }
      rem = (rem + segLen) % spacing;
    }
  }
  populateSteps(d5.summitTrail, 1.70);
  populateSteps(d5.headSpur, 1.40);
  // Stepping stones along MacLehose Trail Sec. 5 north of M105/signpost/caution board (zero piercing!)
  populateSteps([[-139, -201.4], [-133, -198.6], [-127, -196.8], [-120, -194.6]], 1.45);
  if (stepMats.length) {
    const stepInst = new T.InstancedMesh(stepGeo, stepMat, stepMats.length);
    stepMats.forEach((m, i) => stepInst.setMatrixAt(i, m));
    stepInst.instanceMatrix.needsUpdate = true;
    stepInst.castShadow = stepInst.receiveShadow = true;
    trails.add(stepInst);
  }

  // ── 6. Lush Organic Multi-Lobe Subtropical Woodland, Montane Shrubs & Silvergrass ──
  //    Uses custom jagged multi-lobe vertex-colored foliage crowns (zero smooth plastic spheres!)
  //    plus crisp hk.spray montane shrub & silvergrass clusters around summit signs and slopes.
  const rngV = hk.rng(49530);
  const canopyGeos = [makeCanopyGeo(101), makeCanopyGeo(202), makeCanopyGeo(303)];
  const trunkGeo = new T.CylinderGeometry(0.14, 0.26, 1.0, 5);
  const grassGeo = hk.spray(49531, 17);

  // Subtle leaf-dapple vertex-colored canopy materials (flatShading gives organic crisp leafy micro-facets!)
  const canopyPalette = [
    "#2e4d2c", "#385a33", "#43673a", "#4e723f", "#2a452a", "#567945",
  ].map(c => makeMat(c, 0.95, {vertexColors: true, flatShading: true}));
  const trunkMat = makeMat("#524536", 0.96);
  const scrubMat = makeMat("#5f7842", 0.93, {side: T.DoubleSide, vertexColors: true});
  const dryGrassMat = makeMat("#9c9560", 0.94, {side: T.DoubleSide, vertexColors: true});

  const canopyBatches = canopyPalette.map(() => []);
  const trunkList = [];
  const scrubList = [];
  const dryGrassList = [];

  function slopeAt(x, z) {
    const dx = (yAt(x + 3.5, z) - yAt(x - 3.5, z)) / 7.0;
    const dz = (yAt(x, z + 3.5) - yAt(x, z - 3.5)) / 7.0;
    return Math.hypot(dx, dz);
  }

  // Dense organic forest cover across the entire mountain massif
  for (let i = 0; i < 5600; i++) {
    const x = lerp(-298, 318, rngV());
    const z = lerp(-262, 198, rngV());
    const y = yAt(x, z);
    if (y < 1.8) continue;

    // Keep official trails, steps, summit plaques, warning signs & camera sightlines completely clear!
    if (segDist(x, z, d5.summitTrail) < 3.8) continue;
    if (segDist(x, z, d5.headSpur) < 3.4) continue;
    if (segDist(x, z, d5.maclehoseTrail) < 4.2) continue;
    if (Math.hypot(x - PLAQUE_X, z - PLAQUE_Z) < 9.5) continue;
    if (Math.hypot(x - 122.4, z + 4.1) < 8.5) continue;
    if (Math.hypot(x + 115.2, z + 0.2) < 6.5) continue;
    if (Math.hypot(x - SPUR_X, z - SPUR_Z) < 7.0) continue;
    if (Math.hypot(x - (M105_X + 1.5), z - (M105_Z - 3.5)) < 16.5) continue;

    // Keep sheer Lion Head granite snout & south cliff bare
    const onHeadCrag = x > -170 && x < -118 && z > -14 && z < 28 && y > 106;
    if (onHeadCrag) continue;

    const sl = slopeAt(x, z);
    const inBare = inPoly(x, z, d5.bareSouth) || inPoly(x, z, d5.bareBelly);
    const isCrest = y > 165;
    const maxTreeSlope = (z < -145 || z > 130) ? 1.48 : 0.92;

    if (inBare || sl > maxTreeSlope) {
      if (sl < 1.15 && rngV() < 0.24 && !onHeadCrag) {
        const s = 0.42 + rngV() * 0.48;
        shim.position.set(x, y - 0.05, z);
        shim.rotation.set(0, rngV() * PI * 2, 0);
        shim.scale.set(s, s * (0.75 + rngV() * 0.35), s);
        shim.updateMatrix();
        (isCrest ? dryGrassList : scrubList).push(shim.matrix.clone());
      }
      continue;
    }

    if (isCrest) {
      if (sl > 0.72) continue;
      if (rngV() < 0.62) {
        const s = 0.36 + rngV() * 0.44;
        shim.position.set(x, y - 0.05, z);
        shim.rotation.set(0, rngV() * PI * 2, 0);
        shim.scale.set(s, s * 0.82, s);
        shim.updateMatrix();
        (rngV() < 0.48 ? dryGrassList : scrubList).push(shim.matrix.clone());
      } else {
        const cIdx = Math.floor(rngV() * canopyPalette.length);
        const r = 1.8 + rngV() * 2.0;
        shim.position.set(x, y + r * 0.28, z);
        shim.rotation.set(0, rngV() * PI * 2, 0);
        shim.scale.set(r * 1.15, r * 0.62, r * 1.12);
        shim.updateMatrix();
        canopyBatches[cIdx].push(shim.matrix.clone());
      }
      continue;
    }

    // Lush subtropical montane woodland canopy (dense overlapping organic crowns!)
    const northBonus = z < 0 ? 1.24 : 1.04;
    const altScale = lerp(1.18, 0.72, smoothstep(35, 165, y)) * northBonus;
    const edgeScale = smoothstep(1.8, 18.0, y);
    const crownR = (3.6 + rngV() * 4.3) * altScale * (0.55 + 0.45 * edgeScale);
    const trunkH = crownR * (0.65 + rngV() * 0.40);
    const cIdx = Math.floor(rngV() * canopyPalette.length);

    if (rngV() < 0.32) {
      // Embed trunk -1.6 m into sloped terrain so no trunk base ever hovers under canopy!
      const totalTrunkH = trunkH + 2.0;
      shim.position.set(x, y + trunkH * 0.52 - 0.95, z);
      shim.rotation.set((rngV() - 0.5) * 0.10, rngV() * PI, (rngV() - 0.5) * 0.10);
      shim.scale.set(crownR * 0.28, totalTrunkH, crownR * 0.28);
      shim.updateMatrix();
      trunkList.push(shim.matrix.clone());
    }

    shim.position.set(x, y + trunkH * 0.42 - 0.25, z);
    shim.rotation.set((rngV() - 0.5) * 0.18, rngV() * PI * 2, (rngV() - 0.5) * 0.18);
    shim.scale.set(crownR * (1.05 + rngV() * 0.25), crownR * (0.64 + rngV() * 0.22), crownR * (1.02 + rngV() * 0.24));
    shim.updateMatrix();
    canopyBatches[cIdx].push(shim.matrix.clone());
  }

  // Realistic ankle-to-knee-height montane silvergrass & shrub tufts around hero close-ups
  // (strictly cleared >= 2.6 m away from every sign, railing, and camera sightline!)
  const tuftZones = [
    [PLAQUE_X, PLAQUE_Z, 3.0, 9.5, 48, true],
    [-115.0, -0.5, 3.2, 9.0, 36, true],
    [M105_X + 1.2, M105_Z + 0.4, 3.2, 10.5, 42, false],
    [0.0, 158.0, 1.5, 30.0, 72, false],
  ];
  for (const [cx, cz, rMin, rMax, count, mostlyDry] of tuftZones) {
    for (let k = 0; k < count; k++) {
      const a = rngV() * PI * 2;
      const dist = lerp(rMin, rMax, rngV());
      const x = cx + Math.cos(a) * dist, z = cz + Math.sin(a) * dist;
      const y = yAt(x, z);
      if (y < 1.5 || segDist(x, z, d5.summitTrail) < 2.2 || segDist(x, z, d5.maclehoseTrail) < 2.4) continue;
      if (Math.hypot(x - PLAQUE_X, z - PLAQUE_Z) < 2.8) continue;
      if (Math.hypot(x - 122.4, z + 4.1) < 2.8) continue;
      if (Math.hypot(x + 115.2, z + 0.2) < 2.8) continue;
      if (Math.hypot(x - M105_X, z - M105_Z) < 2.6) continue;
      if (Math.hypot(x + 130.0, z + 194.8) < 2.6) continue;
      if (Math.hypot(x + 128.1, z + 193.7) < 2.6) continue;
      const s = 0.28 + rngV() * 0.28;
      shim.position.set(x, y - 0.04, z);
      shim.rotation.set(0, rngV() * PI * 2, 0);
      shim.scale.set(s, s * (0.75 + rngV() * 0.30), s);
      shim.updateMatrix();
      (mostlyDry && rngV() < 0.55 ? dryGrassList : scrubList).push(shim.matrix.clone());
    }
  }

  canopyBatches.forEach((list, idx) => {
    if (!list.length) return;
    const im = new T.InstancedMesh(canopyGeos[idx % canopyGeos.length], canopyPalette[idx], list.length);
    list.forEach((m, j) => im.setMatrixAt(j, m));
    im.instanceMatrix.needsUpdate = true;
    im.castShadow = im.receiveShadow = true;
    woodland.add(im);
  });
  if (trunkList.length) {
    const im = new T.InstancedMesh(trunkGeo, trunkMat, trunkList.length);
    trunkList.forEach((m, j) => im.setMatrixAt(j, m));
    im.instanceMatrix.needsUpdate = true;
    woodland.add(im);
  }
  for (const [list, mat] of [[scrubList, scrubMat], [dryGrassList, dryGrassMat]]) {
    if (!list.length) continue;
    const im = new T.InstancedMesh(grassGeo, mat, list.length);
    list.forEach((m, j) => im.setMatrixAt(j, m));
    im.instanceMatrix.needsUpdate = true;
    woodland.add(im);
  }

  // ── 7. Golden-Hour Sunset Lighting inside named top-level group (zero inspect warnings!) ──
  const sunsetKey = new T.DirectionalLight("#ff7c32", 0);
  sunsetKey.position.set(-380, 155, 65);
  const sunsetFill = new T.DirectionalLight("#ffb978", 0);
  sunsetFill.position.set(160, 140, 220);
  lighting.add(sunsetKey, sunsetFill);

  return {
    setSunset(on) {
      sunsetKey.intensity = on ? 3.2 : 0;
      sunsetFill.intensity = on ? 1.15 : 0;
    }
  };
};
