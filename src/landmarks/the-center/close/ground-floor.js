// Ground floor of The Center (中環中心) for the close exterior and the viewer: the Queen's Road
// entrance portal, the lift-lobby hall behind the glass, the plaza pool with the bronze buffalo,
// the plaza trees, and Cheung Fat Garden. Rebuilt after the first photo match (studio/landmarks/
// the-center.md, 差異清單) against dated photographs:
//   lobby: 2022-01 (gates, concierge counter, oval ceiling, escalators, grey-green stone floor)
//   entrance: 2022-01 and 2022-08; pool and sculpture: 2013-05, 2014-09, 2023-02; garden: 2022-08.
// Detail is carried by painted materials in metres, not by small geometry: the floor veins, the
// ceiling downlights, the speckled pool floor and the hammered bronze are all textures or shaders.
window.buildTheCenterGroundFloor = function(ctx) {
  const { T, hk, env, groups, mats } = ctx;
  const { podium, ground } = groups;
  const _d = new T.Object3D();
  const _q = new T.Quaternion(), _up = new T.Vector3(0, 1, 0), _v = new T.Vector3();

  // Instances from rows of [x, y, z, rotY, sx, sy, sz, rotX, rotZ].
  function inst(geo, mat, rows, parent, shadow = false) {
    const im = new T.InstancedMesh(geo, mat, rows.length);
    rows.forEach((t, i) => {
      _d.position.set(t[0], t[1], t[2]);
      _d.rotation.set(t[7] || 0, t[3] || 0, t[8] || 0);
      _d.scale.set(t[4] ?? 1, t[5] ?? 1, t[6] ?? 1);
      _d.updateMatrix();
      im.setMatrixAt(i, _d.matrix);
    });
    im.instanceMatrix.needsUpdate = true;
    im.castShadow = shadow;
    parent.add(im);
    return im;
  }
  function mesh(parent, geo, mat, x, y, z, ry = 0) {
    const m = new T.Mesh(geo, mat);
    m.position.set(x, y, z);
    m.rotation.y = ry;
    parent.add(m);
    return m;
  }
  function repeatTex(tex, u, v) {
    const t = tex.clone();
    t.needsUpdate = true;
    t.wrapS = t.wrapT = T.RepeatWrapping;
    t.repeat.set(u, v);
    return t;
  }

  // =========================================================================
  // MATERIALS
  // =========================================================================
  // Lobby floor: polished grey-green "cloud" stone with flowing pale veins, in 1.2 m slabs, crossed
  // by bands of two beige granite strips along the gate lanes (2022-01 photographs). One tile is 4.8 m.
  const floorTex = hk.canvas(1024, 1024, (c, w, h) => {
    const r = hk.rng(4302);
    c.fillStyle = "#7f8b85";
    c.fillRect(0, 0, w, h);
    for (let i = 0; i < 70; i++) {
      const x = r() * w, y = r() * h, rad = 60 + r() * 170;
      const k = r() < 0.5 ? "84,96,90" : "160,170,163";
      const g = c.createRadialGradient(x, y, 0, x, y, rad);
      g.addColorStop(0, `rgba(${k},0.32)`);
      g.addColorStop(1, `rgba(${k},0)`);
      c.fillStyle = g;
      c.fillRect(x - rad, y - rad, rad * 2, rad * 2);
    }
    for (let i = 0; i < 300; i++) {
      const y = r() * h, amp = 6 + r() * 34, f = 0.004 + r() * 0.012, ph = r() * 6.3;
      const light = r() < 0.55;
      c.strokeStyle = light ? `rgba(222,228,222,${0.08 + r() * 0.2})` : `rgba(38,50,44,${0.08 + r() * 0.22})`;
      c.lineWidth = 0.7 + r() * 2.8;
      c.beginPath();
      for (let x = -16; x <= w + 16; x += 8) {
        const yy = y + amp * Math.sin(x * f + ph) + 10 * Math.sin(x * f * 3.3 + ph * 1.7);
        if (x === -16) c.moveTo(x, yy); else c.lineTo(x, yy);
      }
      c.stroke();
    }
    c.strokeStyle = "rgba(44,50,48,0.45)";
    c.lineWidth = 1.4;
    for (let i = 0; i <= w; i += 256) {
      c.beginPath(); c.moveTo(i, 0); c.lineTo(i, h); c.stroke();
      c.beginPath(); c.moveTo(0, i); c.lineTo(w, i); c.stroke();
    }
    const band = (x, y, bw, bh) => {
      c.fillStyle = "#cbbfa8"; c.fillRect(x, y, bw, bh);
      c.fillStyle = "rgba(160,150,135,0.25)";
      for (let k = 0; k < bw * bh / 30; k++) c.fillRect(x + r() * bw, y + r() * bh, 1.5, 1.5);
    };
    band(8, 0, 18, h); band(40, 0, 18, h);
    band(0, 8, w, 18); band(0, 40, w, 18);
  });
  const lobbyFloorMat = new T.MeshStandardMaterial({
    map: repeatTex(floorTex, 41.6 / 4.8, 41.6 / 4.8), color: 0xc4ccc6, roughness: 0.16, metalness: 0.0, ...env(0.22),
  });
  const rotundaFloorMat = new T.MeshStandardMaterial({
    map: repeatTex(floorTex, 65.8 / 4.8, 65.8 / 4.8), roughness: 0.14, metalness: 0.0, color: 0x6e7478, ...env(0.3),
  });

  // Lift-core walls: dark grey-green stone in large slabs with white veins (2022-01, behind the gates).
  const coreTex = hk.canvas(512, 512, (c, w, h) => {
    const r = hk.rng(611);
    c.fillStyle = "#4b5652";
    c.fillRect(0, 0, w, h);
    for (let i = 0; i < 40; i++) {
      const x = r() * w, y = r() * h, rad = 30 + r() * 90;
      const g = c.createRadialGradient(x, y, 0, x, y, rad);
      g.addColorStop(0, r() < 0.5 ? "rgba(98,112,106,0.4)" : "rgba(40,48,45,0.4)");
      g.addColorStop(1, "rgba(0,0,0,0)");
      c.fillStyle = g;
      c.fillRect(x - rad, y - rad, rad * 2, rad * 2);
    }
    for (let i = 0; i < 120; i++) {
      c.strokeStyle = `rgba(214,222,218,${0.06 + r() * 0.2})`;
      c.lineWidth = 0.6 + r() * 1.8;
      c.beginPath();
      let x = r() * w, y = r() * h;
      c.moveTo(x, y);
      for (let k = 0; k < 6; k++) { x += (r() - 0.3) * 40; y += 10 + r() * 30; c.lineTo(x, y); }
      c.stroke();
    }
    c.strokeStyle = "rgba(25,30,28,0.7)";
    c.lineWidth = 2;
    for (let x = 0; x <= w; x += w / 5) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, h); c.stroke(); }
    c.beginPath(); c.moveTo(0, h / 2); c.lineTo(w, h / 2); c.stroke();
  });
  coreTex.wrapS = coreTex.wrapT = T.RepeatWrapping;
  const coreMat = new T.MeshStandardMaterial({ map: coreTex, roughness: 0.2, metalness: 0.0, ...env(0.45) });

  // Plaster ceiling with a 2.4 m grid of round downlights. Shape and extrusion UVs are in metres.
  const ceilTex = hk.canvas(256, 256, (c, w, h) => {
    c.fillStyle = "#eeede8"; c.fillRect(0, 0, w, h);
    c.fillStyle = "#cfcfc8"; c.beginPath(); c.arc(128, 128, 13, 0, Math.PI * 2); c.fill();
    c.fillStyle = "#fffdf4"; c.beginPath(); c.arc(128, 128, 9, 0, Math.PI * 2); c.fill();
  });
  const ceilGlow = hk.canvas(256, 256, (c, w, h) => {
    c.fillStyle = "#3a3a3a"; c.fillRect(0, 0, w, h);
    const g = c.createRadialGradient(128, 128, 0, 128, 128, 30);
    g.addColorStop(0, "#ffffff"); g.addColorStop(0.3, "#ffffff"); g.addColorStop(1, "#3a3a3a");
    c.fillStyle = g; c.fillRect(0, 0, w, h);
  });
  for (const t of [ceilTex, ceilGlow]) { t.wrapS = t.wrapT = T.RepeatWrapping; t.repeat.set(1 / 2.4, 1 / 2.4); }
  const ceilMat = new T.MeshStandardMaterial({
    map: ceilTex, emissive: 0xfff3dc, emissiveMap: ceilGlow, emissiveIntensity: 0.9, roughness: 0.85, side: T.DoubleSide,
  });

  // Brushed bronze grille band of the oval ceiling (2022-01).
  const grilleTex = hk.canvas(1024, 64, (c, w, h) => {
    c.fillStyle = "#f0eee8"; c.fillRect(0, 0, w, h);
    c.fillStyle = "#6e5532"; c.fillRect(0, 14, w, 40);
    for (let x = 0; x < w; x += 6.4) {
      c.fillStyle = "#b8935a"; c.fillRect(x, 14, 3, 40);
      c.fillStyle = "#3e2e18"; c.fillRect(x + 3, 14, 1, 40);
    }
  });
  grilleTex.wrapS = T.RepeatWrapping;
  grilleTex.repeat.set(6, 1);
  const grilleMat = new T.MeshStandardMaterial({ map: grilleTex, roughness: 0.45, metalness: 0.3, side: T.BackSide });
  const coveMat = new T.MeshStandardMaterial({ color: 0xfff2d0, emissive: 0xffe2a8, emissiveIntensity: 2.2, side: T.DoubleSide });
  const filmMat = new T.MeshStandardMaterial({ color: 0xe6f6ff, emissive: 0xcfeeff, emissiveIntensity: 1.4, side: T.DoubleSide });

  const clearGlass = new T.MeshStandardMaterial({
    color: 0xe8f0f2, roughness: 0.05, metalness: 0.1, transparent: true, opacity: 0.28, depthWrite: false, side: T.DoubleSide, ...env(0.6),
  });
  const rubberMat = new T.MeshStandardMaterial({ color: 0x111214, roughness: 0.45 });
  const brushedMat = new T.MeshStandardMaterial({ color: 0xc9cfd3, roughness: 0.32, metalness: 0.55, ...env(0.8) });
  hk.satin(brushedMat, 0.38);

  // Leaves: clumps of small oval leaves on a transparent card. One card is about half a metre.
  function leafCard(seed, palette, leafLen = 11, count = 34) {
    return hk.canvas(128, 128, (c, w, h) => {
      const r = hk.rng(seed);
      c.clearRect(0, 0, w, h);
      for (let i = 0; i < count; i++) {
        const a = r() * Math.PI * 2, d = Math.sqrt(r()) * 46;
        const x = 64 + Math.cos(a) * d, y = 64 + Math.sin(a) * d;
        c.save(); c.translate(x, y); c.rotate(r() * Math.PI * 2);
        c.fillStyle = palette[Math.floor(r() * palette.length)];
        c.beginPath(); c.ellipse(0, 0, leafLen * (0.7 + r() * 0.5), leafLen * 0.42, 0, 0, Math.PI * 2); c.fill();
        c.strokeStyle = "rgba(20,40,16,0.35)"; c.lineWidth = 0.8;
        c.beginPath(); c.moveTo(-leafLen * 0.7, 0); c.lineTo(leafLen * 0.7, 0); c.stroke();
        c.restore();
      }
    });
  }
  const ficusCard = leafCard(77, ["#2f5a24", "#3b6c2b", "#4a7d33", "#2a4f20", "#5b8c3c"]);
  const bambooCard = leafCard(91, ["#58803a", "#6b9444", "#4b7230", "#7aa24f"], 15, 24);
  const leafMat = new T.MeshStandardMaterial({ map: ficusCard, alphaTest: 0.45, side: T.DoubleSide, roughness: 0.8 });
  const bambooLeafMat = new T.MeshStandardMaterial({ map: bambooCard, alphaTest: 0.45, side: T.DoubleSide, roughness: 0.8 });
  // Dense crown volume behind the cards: lighter on top, shadowed beneath, speckled with leaves.
  const crownTex = hk.canvas(256, 256, (c, w, h) => {
    const r = hk.rng(313);
    const g = c.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, "#5a8a3c"); g.addColorStop(0.5, "#3c6a2c"); g.addColorStop(1, "#1d3416");
    c.fillStyle = g; c.fillRect(0, 0, w, h);
    for (let i = 0; i < 2600; i++) {
      const y = r() * h, k = 1 - y / h;
      c.fillStyle = r() < 0.5 ? `rgba(${90 + 60 * k},${130 + 50 * k},${60 + 30 * k},0.55)` : "rgba(18,36,14,0.45)";
      c.beginPath(); c.ellipse(r() * w, y, 2.6, 1.3, r() * 3, 0, Math.PI * 2); c.fill();
    }
  });
  const crownMat = new T.MeshStandardMaterial({ map: crownTex, roughness: 0.9 });
  const barkMat = new T.MeshStandardMaterial({ color: 0x8e877b, roughness: 0.92 });
  hk.weathered(barkMat, 1.0, 0.6);

  // Leaf cards scattered over an ellipsoid crown, facing out with some tilt.
  const cardGeo = new T.PlaneGeometry(0.62, 0.62);
  function crownCards(rows, cx, cy, cz, rx, ry, rz, n, seed, scale = 1) {
    const r = hk.rng(seed);
    for (let i = 0; i < n; i++) {
      const u = r() * 2 - 1, a = r() * Math.PI * 2, s = Math.sqrt(1 - u * u);
      const nx = s * Math.cos(a), ny = u * 0.92 + 0.05, nz = s * Math.sin(a);
      const k = 0.96 + r() * 0.12;
      rows.push([cx + nx * rx * k, cy + ny * ry * k, cz + nz * rz * k, Math.atan2(nx, nz) + (r() - 0.5) * 0.9,
        scale * (0.8 + r() * 0.5), scale * (0.8 + r() * 0.5), 1, (r() - 0.5) * 1.2 - ny * 0.9, (r() - 0.5) * 0.8]);
    }
  }
  // Trunks from a base point to a top point, as rows for a unit cylinder.
  function stem(rows, x0, y0, z0, x1, y1, z1, r0) {
    _v.set(x1 - x0, y1 - y0, z1 - z0);
    const len = _v.length();
    _q.setFromUnitVectors(_up, _v.normalize());
    _d.quaternion.copy(_q);
    const e = new T.Euler().setFromQuaternion(_q, "XYZ");
    rows.push([(x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2, e.y, r0, len, r0, e.x, e.z]);
  }

  // =========================================================================
  // 1. LOBBY HALL BEHIND THE QUEEN'S ROAD GLASS
  // =========================================================================
  const lobbyFloor = new T.Mesh(new T.BoxGeometry(41.6, 0.12, 41.6), lobbyFloorMat);
  lobbyFloor.position.y = 0.05;
  lobbyFloor.receiveShadow = true;
  const rotFloor = new T.Mesh(
    new T.CylinderGeometry(32.9, 32.9, 0.1, 64, 1, false, (32 * Math.PI) / 180, (296 * Math.PI) / 180), rotundaFloorMat);
  rotFloor.position.y = 0.04;
  rotFloor.receiveShadow = true;
  podium.add(lobbyFloor, rotFloor);
  ctx.coreMat = coreMat;

  // Dropped ceiling at 6.0 m with an oval coffer over the gates and a void for the escalators.
  const OVAL = { x: 0, z: 13.4, rx: 8.0, rz: 3.0 };
  const ceilShape = new T.Shape();
  ceilShape.moveTo(-20.6, -20.6); ceilShape.lineTo(20.6, -20.6); ceilShape.lineTo(20.6, 20.6); ceilShape.lineTo(-20.6, 20.6); ceilShape.closePath();
  const ovalHole = new T.Path();
  ovalHole.absellipse(OVAL.x, OVAL.z, OVAL.rx, OVAL.rz, 0, Math.PI * 2, true);
  const escHole = new T.Path();
  escHole.moveTo(10.3, 3.5); escHole.lineTo(10.3, 10.6); escHole.lineTo(14.7, 10.6); escHole.lineTo(14.7, 3.5); escHole.closePath();
  ceilShape.holes.push(ovalHole, escHole);
  const ceilGeo = new T.ShapeGeometry(ceilShape, 48);
  ceilGeo.rotateX(Math.PI / 2);
  const ceiling = new T.Mesh(ceilGeo, ceilMat);
  ceiling.position.y = 6.0;
  podium.add(ceiling);
  // Oval coffer: bronze grille band and a warm cove, a white crown and a pale blue light film.
  const ovalWall = new T.Mesh(new T.CylinderGeometry(1, 1, 0.55, 72, 1, true), grilleMat);
  ovalWall.scale.set(OVAL.rx, 1, OVAL.rz);
  ovalWall.position.set(OVAL.x, 6.27, OVAL.z);
  const cove = new T.Mesh(new T.CylinderGeometry(0.985, 0.985, 0.07, 72, 1, true), coveMat);
  cove.scale.set(OVAL.rx, 1, OVAL.rz);
  cove.position.set(OVAL.x, 6.5, OVAL.z);
  const ovalTopGeo = new T.CircleGeometry(1, 72);
  ovalTopGeo.rotateX(Math.PI / 2);
  const ovalTop = new T.Mesh(ovalTopGeo, new T.MeshStandardMaterial({ color: 0xf4f3ee, emissive: 0xfff4e0, emissiveIntensity: 0.35, side: T.DoubleSide }));
  ovalTop.scale.set(OVAL.rx, 1, OVAL.rz);
  ovalTop.position.set(OVAL.x, 6.56, OVAL.z);
  const film = new T.Mesh(ovalTopGeo, filmMat);
  film.scale.set(4.6, 1, 1.45);
  film.position.set(OVAL.x + 1.2, 6.54, OVAL.z);
  podium.add(ovalWall, cove, ovalTop, film);
  // First-floor lift lobby above: speckled granite floor (open over the escalators, with a stainless
  // edge band round the void) and a lit ceiling under the podium roof.
  const upShape = new T.Shape();
  upShape.moveTo(-19.6, -19.6); upShape.lineTo(-19.6, 19.6); upShape.lineTo(19.6, 19.6); upShape.lineTo(19.6, -19.6); upShape.closePath();
  const upHole = new T.Path();
  upHole.moveTo(10.3, -3.5); upHole.lineTo(14.7, -3.5); upHole.lineTo(14.7, -10.6); upHole.lineTo(10.3, -10.6); upHole.closePath();
  upShape.holes.push(upHole);
  const upGeo = new T.ShapeGeometry(upShape);
  upGeo.rotateX(-Math.PI / 2);
  const upFloor = new T.Mesh(upGeo, mats.lightGraniteMat);
  upFloor.position.y = 6.9;
  podium.add(upFloor);
  const edgeRows = [[12.5, 6.45, 3.5, 0, 4.4, 0.9, 0.04], [12.5, 6.45, 10.6, 0, 4.4, 0.9, 0.04], [10.3, 6.45, 7.05, 0, 0.04, 0.9, 7.1], [14.7, 6.45, 7.05, 0, 0.04, 0.9, 7.1]];
  inst(new T.BoxGeometry(1, 1, 1), mats.steelMat, edgeRows, podium);
  for (const s of [-1, 1]) {
    const rail = new T.Mesh(new T.BoxGeometry(0.02, 1.0, 7.1), clearGlass);
    rail.position.set(12.5 + s * 2.2, 7.4, 7.05);
    podium.add(rail);
  }
  const upCeil = new T.Mesh(new T.PlaneGeometry(39, 39), ceilMat);
  upCeil.rotation.x = Math.PI / 2;
  upCeil.position.y = 18.8;
  podium.add(upCeil);
  const dlGeo = new T.CircleGeometry(0.09, 10);
  dlGeo.rotateX(Math.PI / 2);
  const dlRows = [];
  for (let i = 0; i < 26; i++) {
    const a = (i / 26) * Math.PI * 2;
    dlRows.push([OVAL.x + Math.cos(a) * OVAL.rx * 0.8, 6.54, OVAL.z + Math.sin(a) * OVAL.rz * 0.72]);
  }
  inst(dlGeo, new T.MeshBasicMaterial({ color: 0xfffbea, side: T.DoubleSide }), dlRows, podium);

  // Speed gates in front of the lift core: nine stainless cabinets with blue light strips on top,
  // glass wings across the lanes and green arrows at the ends (2022-01).
  const gateRows = [], stripRows = [], arrowRows = [], wingRows = [];
  const GZ = 12.9;
  for (let i = 0; i < 9; i++) {
    const x = -3.6 + i * 0.9;
    gateRows.push([x, 0.52, GZ, 0, 1, 1, 1]);
    stripRows.push([x, 1.045, GZ]);
    arrowRows.push([x, 0.66, GZ + 0.78]);
    if (i < 8) for (const s of [-1, 1]) wingRows.push([x + 0.45 + s * 0.2, 0.78, GZ - 0.1]);
  }
  inst(new T.BoxGeometry(0.24, 1.04, 1.55), brushedMat, gateRows, podium, true);
  inst(new T.BoxGeometry(0.2, 0.02, 1.5), new T.MeshStandardMaterial({ color: 0x7fd6ff, emissive: 0x2fa8ff, emissiveIntensity: 3.0 }), stripRows, podium);
  const arrowTex = hk.canvas(64, 96, (c, w, h) => {
    c.fillStyle = "#06120a"; c.fillRect(0, 0, w, h);
    c.fillStyle = "#39e46e"; c.beginPath(); c.moveTo(18, 48); c.lineTo(46, 30); c.lineTo(46, 66); c.closePath(); c.fill();
  });
  inst(new T.PlaneGeometry(0.1, 0.15), new T.MeshStandardMaterial({ map: arrowTex, emissive: 0xffffff, emissiveMap: arrowTex, emissiveIntensity: 1.2 }), arrowRows, podium);
  inst(new T.BoxGeometry(0.34, 0.5, 0.012), clearGlass, wingRows, podium);

  // Concierge counter: white veined stone, backlit lettering, with a stainless planter of tropical
  // foliage and an etched glass screen behind it (2022-01).
  const whiteStone = hk.canvas(512, 256, (c, w, h) => {
    const r = hk.rng(1207);
    c.fillStyle = "#eeece8"; c.fillRect(0, 0, w, h);
    for (let i = 0; i < 26; i++) {
      c.strokeStyle = `rgba(120,124,128,${0.15 + r() * 0.35})`;
      c.lineWidth = 0.6 + r() * 2.4;
      c.beginPath();
      let x = r() * w, y = r() * h;
      c.moveTo(x, y);
      for (let k = 0; k < 8; k++) { x += 20 + r() * 40; y += (r() - 0.5) * 40; c.lineTo(x, y); }
      c.stroke();
    }
  });
  const whiteStoneMat = new T.MeshStandardMaterial({ map: whiteStone, roughness: 0.18, ...env(0.5) });
  const CX = -6.9, CZ = 15.4;
  const desk = mesh(podium, new T.BoxGeometry(3.2, 1.04, 0.8), whiteStoneMat, CX, 0.52, CZ);
  desk.castShadow = true;
  mesh(podium, new T.BoxGeometry(3.36, 0.06, 0.95), whiteStoneMat, CX, 1.07, CZ - 0.04);
  const concierge = hk.canvas(1024, 128, (c, w, h) => {
    c.clearRect(0, 0, w, h);
    c.font = "600 88px 'Helvetica Neue', Arial, sans-serif";
    c.textAlign = "center"; c.textBaseline = "middle";
    c.fillStyle = "#ffffff"; c.shadowColor = "#ffffff"; c.shadowBlur = 18;
    c.fillText("C O N C I E R G E", w / 2, h / 2);
  });
  mesh(podium, new T.PlaneGeometry(2.4, 0.3), new T.MeshBasicMaterial({ map: concierge, transparent: true, depthWrite: false, toneMapped: false }), CX, 0.5, CZ + 0.405);
  mesh(podium, new T.BoxGeometry(5.2, 0.55, 0.9), brushedMat, CX + 0.2, 0.28, CZ - 1.6);
  const etched = hk.canvas(512, 256, (c, w, h) => {
    const r = hk.rng(88);
    c.fillStyle = "rgba(236,242,244,0.55)"; c.fillRect(0, 0, w, h);
    c.strokeStyle = "rgba(255,255,255,0.9)"; c.lineWidth = 1.2;
    let x = 0;
    while (x < w) {
      const bw = 18 + r() * 40, top = 40 + r() * 150;
      c.strokeRect(x, top, bw, h - top);
      for (let y = top + 8; y < h; y += 9) for (let k = x + 4; k < x + bw - 4; k += 7) c.strokeRect(k, y, 3, 4);
      x += bw + 4;
    }
  });
  mesh(podium, new T.PlaneGeometry(5.4, 3.0), new T.MeshStandardMaterial({ map: etched, transparent: true, depthWrite: false, roughness: 0.4, side: T.DoubleSide }), CX + 0.2, 1.6, CZ - 2.4);
  const plantRows = [];
  {
    const r = hk.rng(4411);
    for (let i = 0; i < 9; i++) crownCards(plantRows, CX - 2.0 + i * 0.5, 1.0 + r() * 0.8, CZ - 1.6, 0.35, 0.55, 0.3, 7, 900 + i, 1.1);
  }
  inst(cardGeo, leafMat, plantRows, podium);
  const orchid = new T.MeshStandardMaterial({ color: 0xd45ba0, roughness: 0.7 });
  inst(new T.SphereGeometry(0.11, 6, 4), orchid, [[CX - 1.4, 1.0, CZ - 1.3], [CX - 1.2, 1.1, CZ - 1.4], [CX + 1.3, 0.95, CZ - 1.3], [CX + 1.5, 1.05, CZ - 1.4]], podium);

  // Escalators to the first-floor lobby: stainless side cladding, clear glass balustrades, black
  // handrails, ribbed steps, rising from the front of the hall towards the core (2022-01).
  const stepTex = hk.canvas(64, 64, (c, w, h) => {
    c.fillStyle = "#3c3f42"; c.fillRect(0, 0, w, h);
    for (let x = 0; x < w; x += 4) { c.fillStyle = "#5a5e62"; c.fillRect(x, 0, 2, h); }
    c.fillStyle = "#c9a52c"; c.fillRect(0, 0, 3, h); c.fillRect(w - 3, 0, 3, h); c.fillRect(0, h - 4, w, 4);
  });
  stepTex.wrapS = stepTex.wrapT = T.RepeatWrapping;
  const ESC_L = 13.3, ESC_A = Math.PI / 6, ESC_Z = 17.4;
  stepTex.repeat.set(1, ESC_L / 0.4);
  const stepMat = new T.MeshStandardMaterial({ map: stepTex, roughness: 0.6, metalness: 0.3 });
  const newelGeo = new T.TorusGeometry(0.47, 0.035, 6, 18, Math.PI);
  newelGeo.rotateY(Math.PI / 2);
  for (const ex of [11.6, 13.4]) {
    const g = new T.Group();
    g.position.set(ex, 0, ESC_Z);
    g.rotation.x = ESC_A;
    mesh(g, new T.BoxGeometry(1.7, 1.0, ESC_L), mats.steelMat, 0, -0.5, -ESC_L / 2).castShadow = true;
    mesh(g, new T.BoxGeometry(1.0, 0.02, ESC_L), stepMat, 0, 0.01, -ESC_L / 2);
    for (const s of [-1, 1]) {
      mesh(g, new T.BoxGeometry(0.02, 0.92, ESC_L), clearGlass, s * 0.56, 0.5, -ESC_L / 2);
      mesh(g, new T.BoxGeometry(0.07, 0.07, ESC_L), rubberMat, s * 0.56, 0.98, -ESC_L / 2);
    }
    podium.add(g);
    // Flat landing and the rounded handrail newels at the foot.
    mesh(podium, new T.BoxGeometry(1.7, 0.16, 1.2), mats.steelMat, ex, 0.08, ESC_Z + 0.6);
    for (const s of [-1, 1]) {
      mesh(podium, new T.BoxGeometry(0.02, 0.9, 1.2), clearGlass, ex + s * 0.56, 0.5, ESC_Z + 0.6);
      mesh(podium, new T.BoxGeometry(0.07, 0.07, 1.2), rubberMat, ex + s * 0.56, 0.98, ESC_Z + 0.6);
      mesh(podium, newelGeo, rubberMat, ex + s * 0.56, 0.51, ESC_Z + 1.2);
    }
  }
  // Bamboo planted under the escalators.
  const caneRows = [], bLeafRows = [];
  {
    const r = hk.rng(3131);
    for (let i = 0; i < 16; i++) {
      const x = 11.0 + r() * 3.0, z = 9.6 + r() * 3.6, hgt = Math.min((ESC_Z - z) * Math.tan(ESC_A) - 0.9, 2.2 + r() * 1.6);
      caneRows.push([x, hgt / 2, z, 0, 1, hgt, 1, (r() - 0.5) * 0.1, (r() - 0.5) * 0.1]);
      crownCards(bLeafRows, x, hgt * 0.75, z, 0.35, hgt * 0.3, 0.35, 6, 5000 + i, 0.9);
    }
  }
  const caneMat = new T.MeshStandardMaterial({ color: 0x6f8f3e, roughness: 0.55 });
  inst(new T.CylinderGeometry(0.025, 0.035, 1, 6), caneMat, caneRows, podium);
  inst(cardGeo, bambooLeafMat, bLeafRows, podium);

  // =========================================================================
  // 2. QUEEN'S ROAD ENTRANCE PORTAL: a recess under a stepped, curved stainless canopy whose soffits
  //    carry downlights, with stainless lettering over the doors (2022-08 photograph from the plaza).
  // =========================================================================
  const steps = [[6.9, 20.5], [6.45, 19.9], [6.0, 19.2], [5.55, 18.4]];
  for (const [y, zf] of steps) {
    const sh = new T.Shape();
    sh.moveTo(-7.5, -16.8);
    for (let i = 0; i <= 24; i++) {
      const a = (i / 24) * Math.PI;
      sh.lineTo(7.5 * Math.cos(a), -(16.8 + (zf - 16.8) * Math.sin(a)));
    }
    sh.closePath();
    const geo = new T.ExtrudeGeometry(sh, { depth: 0.26, bevelEnabled: false, curveSegments: 24 });
    geo.rotateX(-Math.PI / 2);
    const slab = new T.Mesh(geo, mats.steelMat);
    slab.position.y = y;
    slab.castShadow = true;
    // Soffit with downlights, a hair below the stainless slab.
    const soffitGeo = new T.ShapeGeometry(sh, 24);
    soffitGeo.rotateX(-Math.PI / 2);
    const soffit = new T.Mesh(soffitGeo, ceilMat);
    soffit.position.y = y - 0.01;
    podium.add(slab, soffit);
  }
  mesh(podium, new T.BoxGeometry(15.4, 0.62, 0.5), mats.steelMat, 0, 7.55, 20.25);
  mesh(podium, new T.BoxGeometry(15.2, 0.4, 0.16), mats.steelMat, 0, 5.35, 16.92);
  const letters = hk.canvas(1024, 96, (c, w, h) => {
    c.clearRect(0, 0, w, h);
    const g = c.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, "#ffffff"); g.addColorStop(0.5, "#aeb6bb"); g.addColorStop(1, "#e8edf0");
    c.fillStyle = g; c.strokeStyle = g;
    c.textBaseline = "middle";
    c.font = "600 66px 'Noto Sans TC', 'PingFang HK', sans-serif";
    c.fillText("中 環 中 心", 150, h / 2);
    c.font = "600 54px 'Helvetica Neue', Arial, sans-serif";
    c.fillText("THE CENTER", 560, h / 2 + 2);
    c.lineWidth = 6;
    for (const rot of [0, Math.PI / 4]) {
      c.save(); c.translate(80, h / 2); c.rotate(rot); c.strokeRect(-26, -26, 52, 52); c.restore();
    }
  });
  mesh(podium, new T.PlaneGeometry(4.6, 0.43), new T.MeshStandardMaterial({ map: letters, transparent: true, alphaTest: 0.3, metalness: 0.5, roughness: 0.25, ...env(1.0) }), 0, 5.35, 17.01);

  // =========================================================================
  // 3. PLAZA POOL: a rounded overflow lip of grey granite, a dark green speckled floor seen through
  //    clear water, a drum plinth with floodlights for the buffalo, and two hedge islands (2014-09).
  // =========================================================================
  const PX = 15.8, PZ = 41.2, PW = 9.6, PD = 13.8;
  function roundRect(path, w, d, rad, cx, cz) {
    const x0 = cx - w / 2, x1 = cx + w / 2, z0 = cz - d / 2, z1 = cz + d / 2;
    path.moveTo(x0 + rad, -z0);
    path.lineTo(x1 - rad, -z0); path.quadraticCurveTo(x1, -z0, x1, -z0 - rad);
    path.lineTo(x1, -z1 + rad); path.quadraticCurveTo(x1, -z1, x1 - rad, -z1);
    path.lineTo(x0 + rad, -z1); path.quadraticCurveTo(x0, -z1, x0, -z1 + rad);
    path.lineTo(x0, -z0 - rad); path.quadraticCurveTo(x0, -z0, x0 + rad, -z0);
  }
  const rimShape = new T.Shape();
  roundRect(rimShape, PW, PD, 1.4, PX, PZ);
  const rimHole = new T.Path();
  roundRect(rimHole, PW - 0.9, PD - 0.9, 1.0, PX, PZ);
  rimShape.holes.push(rimHole);
  const rimGeo = new T.ExtrudeGeometry(rimShape, { depth: 0.28, bevelEnabled: true, bevelThickness: 0.12, bevelSize: 0.14, bevelSegments: 4, curveSegments: 10 });
  rimGeo.rotateX(-Math.PI / 2);
  const speckle = hk.canvas(256, 256, (c, w, h) => {
    const r = hk.rng(5151);
    c.fillStyle = "#243a32"; c.fillRect(0, 0, w, h);
    for (let i = 0; i < 5000; i++) {
      const k = r();
      c.fillStyle = k < 0.4 ? "#0e1a15" : k < 0.75 ? "#3f5a4c" : k < 0.93 ? "#6f8577" : "#b9c4bc";
      c.fillRect(r() * w, r() * h, 1 + r() * 2, 1 + r() * 2);
    }
  });
  speckle.wrapS = speckle.wrapT = T.RepeatWrapping;
  // The lip, like the pool floor, is dark green speckled granite polished wet (2014-09).
  const rimMat = new T.MeshStandardMaterial({ map: repeatTex(speckle, 1 / 1.2, 1 / 1.2), color: 0xbfc8c2, roughness: 0.2, ...env(0.45) });
  const ringMat = new T.MeshStandardMaterial({ color: 0x8e9192, roughness: 0.3, ...env(0.3) });
  hk.masonry(ringMat, 1.2, 0.6, 1);
  const rim = new T.Mesh(rimGeo, rimMat);
  rim.position.y = 0.06;
  rim.castShadow = rim.receiveShadow = true;
  ground.add(rim);
  speckle.repeat.set((PW - 0.9) / 1.2, (PD - 0.9) / 1.2);
  const poolFloor = new T.Mesh(new T.PlaneGeometry(PW - 0.9, PD - 0.9), new T.MeshStandardMaterial({ map: speckle, roughness: 0.5 }));
  poolFloor.rotation.x = -Math.PI / 2;
  poolFloor.position.set(PX, 0.06, PZ);
  const water = new T.Mesh(new T.PlaneGeometry(PW - 0.7, PD - 0.7), new T.MeshStandardMaterial({
    color: 0x1d3532, roughness: 0.03, metalness: 0.3, transparent: true, opacity: 0.62, depthWrite: false, ...env(1.3),
  }));
  water.rotation.x = -Math.PI / 2;
  water.position.set(PX, 0.4, PZ);
  ground.add(poolFloor, water);

  // Drum plinth (dark polished granite), a step ring at the water line and a pale coping.
  const BX = 17.6, BZ = 41.2, SX = 2.25, SZ = 3.6, TOP = 1.32;
  const drum = new T.Mesh(new T.CylinderGeometry(1, 1, TOP - 0.3, 56), mats.darkGraniteMat);
  drum.scale.set(SX, 1, SZ);
  drum.position.set(BX, 0.3 + (TOP - 0.3) / 2, BZ);
  drum.castShadow = drum.receiveShadow = true;
  const stepRing = new T.Mesh(new T.CylinderGeometry(1, 1, 0.42, 56), mats.darkGraniteMat);
  stepRing.scale.set(SX + 0.4, 1, SZ + 0.4);
  stepRing.position.set(BX, 0.27, BZ);
  const coping = new T.Mesh(new T.CylinderGeometry(1, 1, 0.08, 56), ringMat);
  coping.scale.set(SX + 0.06, 1, SZ + 0.06);
  coping.position.set(BX, TOP - 0.02, BZ);
  ground.add(drum, stepRing, coping);

  if (typeof window.theCenterBronzeBulls === "function") {
    // Cast bronze: dark brown in the hollows, warmer where hands and rain have rubbed it, broken by
    // hammer marks, all painted in the shader from world position (no UVs on the Blender mesh).
    const bronzeMat = new T.MeshStandardMaterial({ color: 0x64503c, roughness: 0.42, metalness: 0.62, ...env(0.9) });
    hk.shader(bronzeMat, "tc-bronze-v1", `
      vec3 bn = normalize((hkLocal*vec4(inverseTransformDirection(normal,viewMatrix),0.)).xyz);
      vec3 p = hkPos*9.;
      float dent = hkValue(p.xy+p.z*.7)*.55+hkValue(p.zy*1.9+3.1)*.45;
      float hammer = smoothstep(.35,.75,dent);
      float rubbed = smoothstep(.35,.95,bn.y)*.55+smoothstep(.55,1.,hkValue(hkPos.xz*2.3))*.25;
      float patina = hkValue(hkPos.xy*1.3+hkPos.z*.4);
      vec3 tone = mix(vec3(.6,.47,.34), vec3(1.2,1.0,.74), rubbed);
      tone = mix(tone, vec3(.42,.36,.26), .25*smoothstep(.6,.9,patina));
      outgoingLight *= tone*(.82+.3*hammer);
    `, {}, `uniform mat4 hkLocal;
      float hkHash(vec2 p){vec3 a=fract(p.xyx*vec3(.1031,.103,.0973));a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
      float hkValue(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
        return mix(mix(hkHash(i),hkHash(i+vec2(1.,0.)),f.x),mix(hkHash(i+vec2(0.,1.)),hkHash(i+vec2(1.,1.)),f.x),f.y);}`);
    const bulls = new T.Mesh(window.theCenterBronzeBulls(T), bronzeMat);
    bulls.position.set(BX, TOP, BZ - 0.25);
    bulls.rotation.y = -Math.PI * 0.06;
    bulls.scale.setScalar(1.5);
    bulls.castShadow = bulls.receiveShadow = true;
    ground.add(bulls);
  }
  // Floodlights round the top of the drum, aimed in at the sculpture.
  const spotRows = [];
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    spotRows.push([BX + Math.cos(a) * SX * 0.9, TOP + 0.07, BZ + Math.sin(a) * SZ * 0.92, -a + Math.PI / 2]);
  }
  inst(new T.BoxGeometry(0.26, 0.13, 0.2), brushedMat, spotRows, ground);

  // Hedge islands: a granite ring with a rounded lip, a clipped dome of small-leaved shrubs.
  const domeGeo = new T.SphereGeometry(1, 28, 12, 0, Math.PI * 2, 0, Math.PI / 2);
  const ringWall = new T.CylinderGeometry(1, 1, 0.5, 40, 1, true);
  const lipGeo = new T.TorusGeometry(1, 0.1, 8, 40);
  lipGeo.rotateX(Math.PI / 2);
  const islandCards = [];
  for (const [ix, iz, ir] of [[13.4, 38.0, 1.3], [13.2, 44.6, 1.2]]) {
    const wall = new T.Mesh(ringWall, ringMat); wall.scale.set(ir, 1, ir); wall.position.set(ix, 0.3, iz);
    const lip = new T.Mesh(lipGeo, ringMat); lip.scale.set(ir, 1, ir); lip.position.set(ix, 0.56, iz);
    const dome = new T.Mesh(domeGeo, crownMat); dome.scale.set(ir * 0.9, 0.62, ir * 0.9); dome.position.set(ix, 0.5, iz);
    dome.castShadow = true;
    ground.add(wall, lip, dome);
    crownCards(islandCards, ix, 0.62, iz, ir * 0.86, 0.48, ir * 0.86, 50, Math.round(ix * 100 + iz), 0.55);
  }
  inst(cardGeo, leafMat, islandCards, ground);

  // Backdrop east of the pool: a tall screen of blue glass on a cable net, its top an arch (2023-02).
  const scr = new T.Shape();
  scr.moveTo(-8.2, 0); scr.lineTo(8.2, 0); scr.lineTo(8.2, 7.6);
  scr.quadraticCurveTo(0, 13.4, -8.2, 7.6); scr.closePath();
  const scrTex = hk.canvas(512, 512, (c, w, h) => {
    const g = c.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, "#2a6bb3"); g.addColorStop(0.45, "#4a93d8"); g.addColorStop(0.62, "#b9d3e6"); g.addColorStop(1, "#e4ecef");
    c.fillStyle = g; c.fillRect(0, 0, w, h);
    c.strokeStyle = "rgba(240,248,255,0.7)"; c.lineWidth = 1.5;
    for (let k = -w; k < w * 2; k += 46) {
      c.beginPath(); c.moveTo(k, h); c.lineTo(k + h * 0.55, 0); c.stroke();
      c.beginPath(); c.moveTo(k, h); c.lineTo(k - h * 0.55, 0); c.stroke();
    }
    c.strokeStyle = "rgba(30,60,90,0.35)"; c.lineWidth = 1;
    for (let x = 0; x < w; x += 31) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, h); c.stroke(); }
  });
  scrTex.wrapT = T.ClampToEdgeWrapping;
  scrTex.repeat.set(1 / 16.4, 1 / 13.4);
  scrTex.offset.set(0.5, 0);
  const scrGeo = new T.ShapeGeometry(scr, 24);
  scrGeo.rotateY(-Math.PI / 2);
  const screen = new T.Mesh(scrGeo, new T.MeshStandardMaterial({ map: scrTex, roughness: 0.1, metalness: 0.2, side: T.DoubleSide, ...env(0.5) }));
  screen.position.set(21.4, 0, PZ);
  ground.add(screen);
  const archPts = [];
  for (let i = 0; i <= 24; i++) {
    const t = i / 24;
    const z = -8.2 + 16.4 * t;
    archPts.push(new T.Vector3(21.38, (1 - t) * (1 - t) * 7.6 + 2 * (1 - t) * t * 13.4 + t * t * 7.6, PZ - z));
  }
  ground.add(new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(archPts), 32, 0.12, 6), mats.steelMat));
  for (const z of [-8.2, 8.2]) mesh(ground, new T.BoxGeometry(0.3, 7.6, 0.3), mats.steelMat, 21.42, 3.8, PZ - z);

  // =========================================================================
  // 4. PLAZA TREES: clipped round-headed fig trees on several slender leaning stems, in granite
  //    pits, and a row of clipped balls in black pots by the pool (2022-08, 2023-02).
  // =========================================================================
  const stemRows = [], cardRows = [], crownRows = [];
  const plazaTrees = [[-8.7, 35.6], [-8.7, 39.5], [-8.7, 43.5], [-8.6, 47.4], [-8.6, 55.3]];
  plazaTrees.forEach(([tx, tz], i) => {
    const r = hk.rng(60 + i * 13);
    mesh(ground, new T.BoxGeometry(2.4, 0.26, 2.4), mats.darkGraniteMat, tx, 0.13, tz);
    const cy = 4.7 + r() * 0.4, rx = 2.3 + r() * 0.3, ry = 1.75 + r() * 0.25;
    for (let k = 0; k < 4; k++) {
      const a = k * 1.7 + r() * 0.8, lean = 0.6 + r() * 0.6;
      stem(stemRows, tx + Math.cos(a) * 0.12, 0, tz + Math.sin(a) * 0.12, tx + Math.cos(a) * lean, cy - ry * 0.55, tz + Math.sin(a) * lean, 0.09 + r() * 0.03);
    }
    crownRows.push([tx, cy, tz, r() * 3, rx * 0.93, ry * 0.93, rx * 0.93]);
    crownCards(cardRows, tx, cy, tz, rx, ry, rx, 360, 700 + i);
  });
  const potRows = [], ballRows = [];
  for (let i = 0; i < 6; i++) {
    const z = 34.6 + i * 2.25;
    potRows.push([9.7, 0.3, z]);
    ballRows.push([9.7, 1.0, z, i, 0.5, 0.46, 0.5]);
    crownCards(cardRows, 9.7, 1.0, z, 0.5, 0.46, 0.5, 40, 1900 + i, 0.5);
  }
  inst(new T.CylinderGeometry(0.34, 0.27, 0.6, 18), new T.MeshStandardMaterial({ color: 0x1a1b1c, roughness: 0.3, ...env(0.4) }), potRows, ground, true);

  // =========================================================================
  // 5. CHEUNG FAT GARDEN: clipped hedge bands and flower beds in curves, a pebble edge, a low rubble
  //    stone wall, tall bamboo along it and mature trees behind (2022-08 from the lobby).
  // =========================================================================
  const GXc = -28.5, GZc = 18.0, GR = 8.8, GY = 1.09;
  const bands = [
    t => [-6.2 + 12.4 * t, 2.6 * Math.sin(t * Math.PI * 1.6) - 2.0],
    t => [-5.8 + 11.0 * t, 2.2 * Math.sin(t * Math.PI * 1.3 + 1.2) + 2.4],
    t => [-3.0 + 7.6 * t, -5.4 + 1.4 * Math.sin(t * Math.PI * 2)],
  ];
  const gardenTex = hk.canvas(1024, 1024, (c, w, h) => {
    const r = hk.rng(5701);
    const P = (dx, dz) => [(dx / GR * 0.5 + 0.5) * w, (dz / GR * 0.5 + 0.5) * h];
    c.fillStyle = "#8c8a82"; c.fillRect(0, 0, w, h);
    c.save(); c.beginPath(); c.arc(w / 2, h / 2, w / 2 - 34, 0, Math.PI * 2); c.clip();
    c.fillStyle = "#4b7134"; c.fillRect(0, 0, w, h);
    for (let i = 0; i < 9000; i++) {
      c.fillStyle = r() < 0.5 ? "rgba(98,140,62,0.6)" : "rgba(30,58,22,0.5)";
      c.fillRect(r() * w, r() * h, 2, 2);
    }
    bands.forEach((f, bi) => {
      c.lineCap = "round";
      c.strokeStyle = "#27471d"; c.lineWidth = 64;
      c.beginPath(); for (let t = 0; t <= 1; t += 0.02) { const [x, y] = P(...f(t)); t ? c.lineTo(x, y) : c.moveTo(x, y); } c.stroke();
      for (let k = 0; k < 220; k++) {
        const t = r(), [x, y] = P(...f(t));
        const off = (r() - 0.5) * 120;
        c.fillStyle = bi === 1 ? (r() < 0.6 ? "#d23a4d" : "#f2a5b8") : (r() < 0.6 ? "#e04a5a" : "#f6d0d8");
        c.beginPath(); c.arc(x + off * 0.3, y + off, 4 + r() * 4, 0, Math.PI * 2); c.fill();
      }
    });
    // Massed red and pink bedding in the pockets between the hedges.
    for (const [dx, dz, rx, rz, col] of [[-1.5, -4.2, 1.5, 0.8, "#c8283e"], [2.6, -3.4, 1.2, 0.7, "#e36d8e"], [-3.2, 0.4, 1.3, 0.9, "#d23a4d"],
      [1.2, 0.6, 1.6, 0.8, "#c8283e"], [3.8, 4.2, 1.1, 0.7, "#e36d8e"], [-1.0, 5.6, 1.4, 0.6, "#d23a4d"]]) {
      const [x, y] = P(dx, dz);
      for (let k = 0; k < 420; k++) {
        const a = r() * Math.PI * 2, d = Math.sqrt(r());
        c.fillStyle = r() < 0.75 ? col : "#3c6a2c";
        c.beginPath(); c.arc(x + Math.cos(a) * d * rx / GR * w / 2, y + Math.sin(a) * d * rz / GR * h / 2, 3 + r() * 3, 0, Math.PI * 2); c.fill();
      }
    }
    c.restore();
    for (let i = 0; i < 7000; i++) {
      const a = r() * Math.PI * 2, d = w / 2 - 6 - r() * 30;
      const k = 120 + r() * 100;
      c.fillStyle = `rgb(${k},${k - 4},${k - 10})`;
      c.beginPath(); c.ellipse(w / 2 + Math.cos(a) * d, h / 2 + Math.sin(a) * d, 3 + r() * 3, 2 + r() * 2, r() * 3, 0, Math.PI * 2); c.fill();
    }
  });
  const bedGeo = new T.CircleGeometry(GR, 72);
  bedGeo.rotateX(-Math.PI / 2);
  const bed = new T.Mesh(bedGeo, new T.MeshStandardMaterial({ map: gardenTex, roughness: 0.92 }));
  bed.position.set(GXc, GY, GZc);
  bed.receiveShadow = true;
  ground.add(bed);
  // Clipped hedges: low continuous rolls along the painted bands, flattened on top.
  bands.forEach(f => {
    const pts = [];
    for (let t = 0; t <= 1.0001; t += 0.04) {
      const [dx, dz] = f(t);
      if (Math.hypot(dx, dz) < GR - 0.8) pts.push(new T.Vector3(GXc + dx, 0, GZc + dz));
    }
    const g = new T.TubeGeometry(new T.CatmullRomCurve3(pts), pts.length * 3, 0.42, 8);
    g.scale(1, 0.62, 1);
    g.translate(0, GY + 0.08, 0);
    const hedge = new T.Mesh(g, crownMat);
    hedge.castShadow = true;
    ground.add(hedge);
  });
  // Low rubble-stone wall round the west of the garden.
  const rubble = hk.canvas(256, 128, (c, w, h) => {
    const r = hk.rng(812);
    c.fillStyle = "#4a4a46"; c.fillRect(0, 0, w, h);
    for (let y = 0; y < h; y += 22) for (let x = -(y % 44); x < w; x += 30 + r() * 20) {
      const k = 110 + r() * 70;
      c.fillStyle = `rgb(${k},${k - 3},${k - 10})`;
      c.beginPath(); c.ellipse(x + 15, y + 11, 13 + r() * 5, 8 + r() * 2, (r() - 0.5) * 0.4, 0, Math.PI * 2); c.fill();
    }
  });
  rubble.wrapS = rubble.wrapT = T.RepeatWrapping;
  rubble.repeat.set(1 / 1.6, 1 / 0.8);
  const wallShape = new T.Shape();
  const a0 = Math.PI * 0.55, a1 = Math.PI * 1.45, R0 = GR + 0.5, R1 = GR + 0.95;
  for (let i = 0; i <= 40; i++) { const a = a0 + (a1 - a0) * i / 40; wallShape[i ? "lineTo" : "moveTo"](Math.cos(a) * R1, -Math.sin(a) * R1); }
  for (let i = 40; i >= 0; i--) { const a = a0 + (a1 - a0) * i / 40; wallShape.lineTo(Math.cos(a) * R0, -Math.sin(a) * R0); }
  wallShape.closePath();
  const wallGeo = new T.ExtrudeGeometry(wallShape, { depth: 0.95, bevelEnabled: false, curveSegments: 40 });
  wallGeo.rotateX(-Math.PI / 2);
  const stoneWall = new T.Mesh(wallGeo, new T.MeshStandardMaterial({ map: rubble, roughness: 0.95 }));
  stoneWall.position.set(GXc, 0.84, GZc);
  stoneWall.castShadow = stoneWall.receiveShadow = true;
  ground.add(stoneWall);
  // Dense bamboo along the inside of the wall.
  const gardenCanes = [], gardenBamboo = [];
  {
    const r = hk.rng(2231);
    for (let k = 0; k < 7; k++) {
      const a = Math.PI * 0.72 + Math.PI * 0.56 * k / 6, d = GR - 0.2;
      const bx = GXc + Math.cos(a) * d, bz = GZc + Math.sin(a) * d;
      const top = 4.2 + r() * 1.8;
      for (let n = 0; n < 10; n++) {
        const x = bx + (r() - 0.5) * 0.9, z = bz + (r() - 0.5) * 0.9, hgt = top * (0.75 + r() * 0.25);
        gardenCanes.push([x, GY + hgt / 2, z, 0, 1, hgt, 1, (r() - 0.5) * 0.12, (r() - 0.5) * 0.12]);
      }
      crownCards(gardenBamboo, bx, GY + top * 0.6, bz, 0.7, top * 0.42, 0.7, 64, 6100 + k, 0.9);
    }
  }
  inst(new T.CylinderGeometry(0.03, 0.045, 1, 6), caneMat, gardenCanes, ground);
  inst(cardGeo, bambooLeafMat, gardenBamboo, ground);
  // Mature trees rising above the rotunda roof on the garden's west side.
  [[-36.8, 6.2, 13.5, 4.2], [-35.6, 30.6, 12.5, 4.0], [-27.5, 30.4, 12.0, 3.6]].forEach(([tx, tz, ht, cr], i) => {
    const r = hk.rng(4400 + i);
    stem(stemRows, tx, 0.8, tz, tx + 0.3, ht * 0.62, tz - 0.2, 0.28);
    for (let k = 0; k < 3; k++) {
      const a = k * 2.1 + r();
      stem(stemRows, tx + 0.2, ht * 0.45, tz, tx + Math.cos(a) * cr * 0.6, ht * 0.72, tz + Math.sin(a) * cr * 0.6, 0.13);
    }
    for (let k = 0; k < 3; k++) {
      const a = k * 2.1 + 0.6 + r(), ox = Math.cos(a) * cr * 0.45, oz = Math.sin(a) * cr * 0.45;
      const cy = ht * 0.78 + (r() - 0.5) * 1.2;
      crownRows.push([tx + ox, cy, tz + oz, r() * 3, cr * 0.62, cr * 0.48, cr * 0.62]);
      crownCards(cardRows, tx + ox, cy, tz + oz, cr * 0.66, cr * 0.52, cr * 0.66, 170, 4500 + i * 10 + k, 1.25);
    }
  });

  // The garden's street boundary: a screen of pale green frosted glass (2022-08).
  const frost = hk.canvas(256, 128, (c, w, h) => {
    const g = c.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, "rgba(206,226,214,0.55)"); g.addColorStop(1, "rgba(186,210,196,0.8)");
    c.fillStyle = g; c.fillRect(0, 0, w, h);
    c.fillStyle = "rgba(90,110,100,0.6)";
    for (let x = 0; x < w; x += 64) c.fillRect(x, 0, 2, h);
  });
  frost.repeat.set(41 / 6, 1);
  const fence = new T.Mesh(new T.PlaneGeometry(41, 2.6), new T.MeshStandardMaterial({
    map: frost, transparent: true, depthWrite: false, roughness: 0.5, side: T.DoubleSide }));
  fence.position.set(-39.3, 1.3, 10.5);
  fence.rotation.y = Math.PI / 2;
  ground.add(fence);

  const crownGeo = new T.SphereGeometry(1, 20, 14);
  inst(crownGeo, crownMat, [...crownRows, ...ballRows], ground, true);
  inst(new T.CylinderGeometry(0.7, 1, 1, 8), barkMat, stemRows, ground, true);
  inst(cardGeo, leafMat, cardRows, ground);

  // =========================================================================
  // 6. ROTUNDA: vertical cable trusses in every bay, crossing in X between spider fittings (2022-08).
  // =========================================================================
  const rodRows = [], nodeRows = [];
  const ra0 = (122.0 * Math.PI) / 180, rStep = ((296.0 / 28.0) * Math.PI) / 180, RR = 32.75;
  for (let k = 0; k < 28; k++) {
    for (const f of [0.25, 0.75]) {
      const th = ra0 + (k + f) * rStep, cx = Math.cos(th), cz = Math.sin(th);
      const levels = [0.4, 3.3, 6.2, 9.1];
      for (let j = 0; j < 3; j++) {
        const y0 = levels[j], y1 = levels[j + 1];
        for (const s of [-1, 1]) {
          const ri0 = RR + s * 0.28, ri1 = RR - s * 0.28;
          stem(rodRows, cx * ri0, y0, cz * ri0, cx * ri1, y1, cz * ri1, 0.014);
        }
      }
      for (const y of levels) nodeRows.push([cx * (RR + 0.32), y, cz * (RR + 0.32), -th, 1, 1, 1]);
    }
  }
  inst(new T.CylinderGeometry(1, 1, 1, 4), mats.steelMat, rodRows, podium);
  inst(new T.BoxGeometry(0.1, 0.1, 0.42), mats.steelMat, nodeRows, podium);
};
