// Sha Tin Racecourse (沙田馬場) — 1:1 OpenStreetMap + LandsD Z17/Z19 coordinate frame.
// Origin: [114.2055, 22.40145], heading: -47.43 deg
//   +X = NE along Grandstand I / Home Straight
//   +Y = Up (metres)
//   +Z = SE across Turf Track, All-Weather Track, Diamond Vision & Penfold Park toward Shing Mun River
//   -Z = NW behind Grandstand I toward Covered Parade Ring, Cable-Stayed Pylons & Tai Po Road
window.buildShatinRacecourse = function (detail) {
  const T = window.THREE;
  const root = new T.Group();
  root.name = "shatin_racecourse";
  const far = detail === "map";
  const atlas = detail === "mapExterior";
  const hk = window.makeHKFinishes(root, detail);
  const rand = hk.rng(19781007); // Opened Oct 7, 1978

  // Semantic top-level groups (tracks, park, floodlights & night lights listed in landmark.json scenery)
  // Frame transform maps internal survey coords (+X NE, +Z SE) cleanly into landmark origin
  // [114.205967, 22.402244] with heading +132.57 deg (+Z faces 313 deg NW Tai Po Road / Parade Ring pylons)
  const OX = 97.2, OZ = -24.0;
  const gGrandstands = new T.Group(); gGrandstands.name = "shatin_grandstands";
  const gParade = new T.Group(); gParade.name = "shatin_parade_ring";
  const gScoreboards = new T.Group(); gScoreboards.name = "shatin_finish_and_tote";
  const gTracks = new T.Group(); gTracks.name = "shatin_tracks_and_infield";
  const gPenfold = new T.Group(); gPenfold.name = "shatin_penfold_park";
  const gFloods = new T.Group(); gFloods.name = "shatin_floodlights";
  const gNight = new T.Group(); gNight.name = "shatin_night_lights";
  gNight.visible = false;
  [gGrandstands, gParade, gScoreboards, gTracks, gPenfold, gFloods, gNight].forEach((g) => {
    g.rotation.y = Math.PI;
    g.position.set(OX, 0, OZ);
  });
  root.add(gGrandstands, gParade, gScoreboards, gTracks, gPenfold, gFloods, gNight);

  // -------------------------------------------------------------------------
  // 1. Shared Materials & Procedural Textures (calibrated from Wikimedia + LandsD)
  // -------------------------------------------------------------------------
  const matConcWhite = new T.MeshStandardMaterial({ color: "#e9ecea", roughness: 0.78, metalness: 0.04 });
  const matConcLight = new T.MeshStandardMaterial({ color: "#d5dbd8", roughness: 0.82, metalness: 0.04 });
  const matConcMid = new T.MeshStandardMaterial({ color: "#9da6a8", roughness: 0.84, metalness: 0.05 });
  const matConcDark = new T.MeshStandardMaterial({ color: "#5e686d", roughness: 0.86, metalness: 0.06 });
  const matSaddleStone = new T.MeshStandardMaterial({ color: "#6e5c52", roughness: 0.86, metalness: 0.03 });
  const matCanopyRoof = new T.MeshStandardMaterial({ color: "#8ba6a8", roughness: 0.62, metalness: 0.24 });
  const matCanopySoffit = new T.MeshStandardMaterial({ color: "#3d4a50", roughness: 0.78, metalness: 0.14 });
  const matCanopySteel = new T.MeshStandardMaterial({ color: "#eef2f4", roughness: 0.38, metalness: 0.42 });
  const matMembrane = new T.MeshStandardMaterial({
    color: "#f6f8f7",
    emissive: "#d8e4e6",
    emissiveIntensity: 0.07,
    roughness: 0.46,
    metalness: 0.02,
  });
  const matConcourseRoof = new T.MeshStandardMaterial({ color: "#e6ebe8", roughness: 0.70, metalness: 0.08 });
  const matApronTeal = new T.MeshStandardMaterial({ color: "#2d6d73", roughness: 0.84, metalness: 0.02 });
  const matRedBrick = new T.MeshStandardMaterial({ color: "#94493c", roughness: 0.86, metalness: 0.02 });
  const matWalkRed = new T.MeshStandardMaterial({ color: "#8c3c31", roughness: 0.82, metalness: 0.02 });
  const matGlass = new T.MeshStandardMaterial({ color: "#213a46", roughness: 0.14, metalness: 0.26 });
  const matDarkGlass = new T.MeshStandardMaterial({ color: "#152833", roughness: 0.16, metalness: 0.24 });
  const matSolar = new T.MeshStandardMaterial({ color: "#1e2e42", roughness: 0.30, metalness: 0.48 });
  const matRailWhite = new T.MeshStandardMaterial({ color: "#f4f6f5", roughness: 0.46, metalness: 0.12 });
  const matSteelGrey = new T.MeshStandardMaterial({ color: "#8d9aa0", roughness: 0.40, metalness: 0.52 });
  const matPatrolGreen = new T.MeshStandardMaterial({ color: "#234433", roughness: 0.56, metalness: 0.34 });
  const matYellowArch = new T.MeshStandardMaterial({ color: "#f2c324", roughness: 0.38, metalness: 0.14 });
  const matHkjcNavy = new T.MeshStandardMaterial({ color: "#18336b", roughness: 0.44, metalness: 0.12 });
  const matSeatBlue = new T.MeshStandardMaterial({ color: "#1f538d", roughness: 0.62, metalness: 0.06 });
  const matSeatYellow = new T.MeshStandardMaterial({ color: "#e5be2c", roughness: 0.60, metalness: 0.06 });
  const matGazeboTile = new T.MeshStandardMaterial({ color: "#d6a428", roughness: 0.48, metalness: 0.16 });
  const matPathCream = new T.MeshStandardMaterial({ color: "#cfc9b8", roughness: 0.90, metalness: 0.0 });
  const matArenaSand = new T.MeshStandardMaterial({ color: "#d9ccb2", roughness: 0.94, metalness: 0.0 });
  const matAsphalt = new T.MeshStandardMaterial({ color: "#505559", roughness: 0.92, metalness: 0.0 });
  const matInfieldLawn = new T.MeshStandardMaterial({ color: "#4e7b38", roughness: 0.92, metalness: 0.0 });
  const matHedge = new T.MeshStandardMaterial({ color: "#265022", roughness: 0.90, metalness: 0.0 });
  const matBark = new T.MeshStandardMaterial({ color: "#5c4a38", roughness: 0.92, metalness: 0.0 });
  const matFoliageFar = new T.MeshStandardMaterial({ color: "#3d6a31", roughness: 0.90, metalness: 0.0 });
  const matFoliageLush = new T.MeshStandardMaterial({ color: "#ffffff", roughness: 0.88, metalness: 0.0, vertexColors: true });
  const matGlowWarm = new T.MeshBasicMaterial({ color: "#ffebb8", toneMapped: false });
  const matGlowFlood = new T.MeshBasicMaterial({ color: "#f2f8ff", toneMapped: false });

  hk.masonry(matConcWhite, 3.0, 1.5, 0);
  hk.masonry(matConcLight, 2.6, 1.3, 0);
  hk.masonry(matSaddleStone, 1.4, 0.9, 1);
  hk.satin(matCanopySteel, 0.28);
  hk.satin(matSteelGrey, 0.34);
  hk.satin(matYellowArch, 0.26);
  hk.glass("shatin_grandstand_glass", matGlass, 0.56, 36, 1.8);
  hk.glass("shatin_box_glass", matDarkGlass, 0.50, 24, 1.4);

  // Mown-stripe emerald turf texture for Sha Tin Outer Turf Track (verified from Grass_Track_2010.jpg & Overview_2009.jpg)
  const texTurf = hk.canvas(256, 256, (c, w, h) => {
    for (let i = 0; i < 8; i++) {
      c.fillStyle = i % 2 === 0 ? "#3c7c2c" : "#468933";
      c.fillRect(0, (i * h) / 8, w, h / 8 + 1);
    }
    for (let i = 0; i < 240; i++) {
      c.fillStyle = i % 2 ? "rgba(255,255,210,0.05)" : "rgba(18,45,12,0.06)";
      c.fillRect((i * 53) % w, (i * 97) % h, 10, 4);
    }
  });
  texTurf.wrapS = texTurf.wrapT = T.RepeatWrapping;
  const matTurf = new T.MeshStandardMaterial({ map: texTurf, roughness: 0.90, metalness: 0.0 });

  // Groomed All-Weather Track (AWT / dirt-sand oval) texture
  const texDirt = hk.canvas(256, 256, (c, w, h) => {
    c.fillStyle = "#6c594c";
    c.fillRect(0, 0, w, h);
    for (let i = 0; i < 16; i++) {
      c.fillStyle = i % 2 === 0 ? "rgba(130,110,94,0.22)" : "rgba(72,58,48,0.20)";
      c.fillRect(0, (i * h) / 16, w, h / 16);
    }
  });
  texDirt.wrapS = texDirt.wrapT = T.RepeatWrapping;
  const matAWT = new T.MeshStandardMaterial({ map: texDirt, roughness: 0.94, metalness: 0.0 });
  const matInnerTrack = new T.MeshStandardMaterial({ color: "#8c7a66", roughness: 0.94, metalness: 0.0 });

  // Seamless reflective calm lake water for Penfold Park (NO hk.glass atan() wrap seam!)
  const texLakeWater = hk.canvas(256, 256, (c, w, h) => {
    const g = c.createLinearGradient(0, 0, w, h);
    g.addColorStop(0, "#295261");
    g.addColorStop(0.5, "#366472");
    g.addColorStop(1, "#224653");
    c.fillStyle = g;
    c.fillRect(0, 0, w, h);
    for (let i = 0; i < 28; i++) {
      c.fillStyle = i % 2 === 0 ? "rgba(195,222,232,0.06)" : "rgba(14,32,40,0.06)";
      c.fillRect(0, (i / 28) * h, w, 4);
    }
  });
  texLakeWater.wrapS = texLakeWater.wrapT = T.RepeatWrapping;
  texLakeWater.repeat.set(0.08, 0.08);
  const matLakeWater = new T.MeshStandardMaterial({ map: texLakeWater, color: "#9dc2cc", roughness: 0.10, metalness: 0.22 });
  hk.satin(matLakeWater, 0.26);

  // Reusable HKJC Blue-and-Gold Circular Medallion painter (permanent racecourse crest)
  function paintHkjcEmblem(c, cx, cy, r) {
    c.save();
    c.beginPath();
    c.arc(cx, cy, r, 0, Math.PI * 2);
    c.fillStyle = "#18336b";
    c.fill();
    c.lineWidth = r * 0.07;
    c.strokeStyle = "#e8c436";
    c.stroke();
    // Stylized intertwined gold horseshoe + riding whip + JC monogram
    c.strokeStyle = "#f0cb38";
    c.lineWidth = r * 0.11;
    c.lineCap = "round";
    // Outer horseshoe arc
    c.beginPath();
    c.arc(cx, cy, r * 0.62, Math.PI * 0.22, Math.PI * 1.78, false);
    c.stroke();
    // Crossed vertical whip + horizontal bar
    c.beginPath();
    c.moveTo(cx, cy - r * 0.66);
    c.lineTo(cx, cy + r * 0.66);
    c.moveTo(cx - r * 0.56, cy);
    c.lineTo(cx + r * 0.56, cy);
    c.stroke();
    // Inner gold ring accent
    c.lineWidth = r * 0.08;
    c.beginPath();
    c.arc(cx, cy, r * 0.30, 0, Math.PI * 2);
    c.stroke();
    c.restore();
  }

  // High-resolution 3-panel Mitsubishi Diamond Vision Infield Tote Scoreboard Canvas
  const texDiamondVision = hk.canvas(1024, 192, (c, w, h) => {
    c.fillStyle = "#0a101b";
    c.fillRect(0, 0, w, h);
    // Panel 1 (Left: WIN/PLACE Odds table — Race 6)
    c.fillStyle = "#143884";
    c.fillRect(8, 8, 290, 24);
    c.fillStyle = "#f5d344";
    c.font = "bold 15px sans-serif";
    c.fillText("場次 RACE 6   獨贏 WIN / 位置 PLACE", 16, 25);
    c.font = "bold 13px monospace";
    const winOdds = [
      ["1  3.0  1.4", "6  7.6  2.7", "11 20  5.0"],
      ["2  6.2  2.1", "7  68   15", "12 22  5.8"],
      ["3  2.8  1.3", "8  4.8  2.2", "13 8.5 2.5"],
      ["4  18   4.2", "9  12   3.6", "14 30  6.6"],
      ["5  9.7  2.9", "10 99   19", "   POOL $18.6M"],
    ];
    winOdds.forEach((row, ri) => {
      const y = 54 + ri * 24;
      row.forEach((cell, ci) => {
        c.fillStyle = ri === 2 && ci === 0 ? "#48f268" : (ri === 0 && ci === 0 ? "#ffea4c" : "#eef4ff");
        c.fillText(cell, 14 + ci * 96, y);
      });
    });
    // Panel 2 (Center: Live emerald turf racecourse video feed)
    const vx = 308, vw = 310;
    const sky = c.createLinearGradient(0, 8, 0, 74);
    sky.addColorStop(0, "#4c8ec9");
    sky.addColorStop(1, "#a2cce6");
    c.fillStyle = sky;
    c.fillRect(vx, 8, vw, 66);
    c.fillStyle = "#3e7e32";
    c.fillRect(vx, 74, vw, 110);
    // White track rail & stylized galloping thoroughbreds with colorful silks
    c.fillStyle = "#f6f8fa";
    c.fillRect(vx, 92, vw, 5);
    const silks = ["#e32b2b", "#f0c826", "#2364d2", "#28a845", "#d94cb8"];
    for (let i = 0; i < 5; i++) {
      const hx = vx + 48 + i * 48, hy = 114 + (i % 2) * 14;
      c.fillStyle = i % 2 ? "#4a2a18" : "#683c20";
      c.fillRect(hx, hy, 26, 12);
      c.fillRect(hx + 22, hy - 8, 7, 10);
      c.fillStyle = silks[i];
      c.fillRect(hx + 7, hy - 11, 11, 10);
    }
    c.fillStyle = "rgba(10,20,40,0.82)";
    c.fillRect(vx, 162, vw, 22);
    c.fillStyle = "#ffffff";
    c.font = "bold 13px sans-serif";
    c.fillText("沙田馬場 SHA TIN  草地 1600M  好地 GOOD", vx + 12, 178);

    // Panel 3 (Right: QUINELLA / QPL Odds matrix)
    const qx = 628;
    c.fillStyle = "#143884";
    c.fillRect(qx, 8, 388, 24);
    c.fillStyle = "#f5d344";
    c.font = "bold 15px sans-serif";
    c.fillText("連贏 QUINELLA / 位置Q QPL ODDS   15:35", qx + 12, 25);
    c.font = "12px monospace";
    for (let r = 0; r < 6; r++) {
      for (let col = 0; col < 10; col++) {
        const val = ((r * 7 + col * 13) % 88) + 4;
        c.fillStyle = val < 12 ? "#54f570" : (val < 22 ? "#ffde42" : "#d8e4f5");
        c.fillText(String(val).padStart(2, " "), qx + 8 + col * 38, 54 + r * 22);
      }
    }
    // Crisp panel dividers
    c.fillStyle = "#2c384a";
    c.fillRect(302, 4, 4, h - 8);
    c.fillRect(621, 4, 4, h - 8);
  });
  const matToteScreen = new T.MeshStandardMaterial({
    map: texDiamondVision,
    emissiveMap: texDiamondVision,
    emissive: "#ffffff",
    emissiveIntensity: 0.42,
    roughness: 0.34,
    metalness: 0.08,
  });

  // Circular HKJC Medallion texture (used on Diamond Vision cheeks, Parade Ring grass, Winning Post)
  const texHkjcMedallion = hk.canvas(256, 256, (c, w, h) => {
    c.clearRect(0, 0, w, h);
    paintHkjcEmblem(c, w / 2, h / 2, w * 0.46);
  });
  const matHkjcMedallion = new T.MeshStandardMaterial({
    map: texHkjcMedallion,
    transparent: true,
    alphaTest: 0.45,
    roughness: 0.42,
    metalness: 0.14,
  });

  // Permanent Grandstand Trackside Fascia Signage ("沙田馬場 SHA TIN RACECOURSE" + HKJC emblem)
  const texMainSign = hk.canvas(1024, 128, (c, w, h) => {
    c.fillStyle = "#163366";
    c.fillRect(0, 0, w, h);
    c.fillStyle = "#e8c234";
    c.fillRect(0, 0, w, 6);
    c.fillRect(0, h - 6, w, 6);
    paintHkjcEmblem(c, 68, h / 2, 40);
    paintHkjcEmblem(c, w - 68, h / 2, 40);
    c.fillStyle = "#ffffff";
    c.textAlign = "center";
    c.textBaseline = "middle";
    c.font = "bold 42px serif";
    c.fillText("沙 田 馬 場   SHA TIN RACECOURSE", w / 2, h / 2 + 2);
  });
  const matMainSign = new T.MeshStandardMaterial({ map: texMainSign, roughness: 0.42, metalness: 0.10 });

  // Permanent Parade Ring HKJC Fascia Sign ("香港賽馬會 The Hong Kong Jockey Club")
  const texHkjcBanner = hk.canvas(1024, 128, (c, w, h) => {
    c.fillStyle = "#163366";
    c.fillRect(0, 0, w, h);
    c.fillStyle = "#e8c234";
    c.fillRect(0, h - 7, w, 7);
    paintHkjcEmblem(c, 82, h / 2, 42);
    c.fillStyle = "#f7f9fc";
    c.textAlign = "center";
    c.textBaseline = "middle";
    c.font = "bold 44px serif";
    c.fillText("香港賽馬會   The Hong Kong Jockey Club", w / 2 + 30, h / 2 + 1);
  });
  const matHkjcBanner = new T.MeshStandardMaterial({ map: texHkjcBanner, roughness: 0.44, metalness: 0.08 });

  // Grandstand II NW White Porthole Concourse Gallery Texture (verified in ShaTinRaceCourse_Front.jpg!)
  const texPortholeWall = hk.canvas(1024, 128, (c, w, h) => {
    c.fillStyle = "#e8eceb";
    c.fillRect(0, 0, w, h);
    c.fillStyle = "#b8c2c4";
    c.fillRect(0, 0, w, 8);
    c.fillRect(0, h - 8, w, 8);
    for (let i = 0; i < 16; i++) {
      const cx = (i + 0.5) * (w / 16);
      c.beginPath();
      c.arc(cx, h / 2, 34, 0, Math.PI * 2);
      c.fillStyle = "#22343d";
      c.fill();
      c.lineWidth = 4;
      c.strokeStyle = "#8a979b";
      c.stroke();
      // Subtle warm interior strip
      c.fillStyle = "rgba(235,210,150,0.22)";
      c.fillRect(cx - 18, h / 2 - 8, 36, 12);
    }
  });
  texPortholeWall.wrapS = T.RepeatWrapping;
  texPortholeWall.repeat.set(3, 1);
  const matPortholeWall = new T.MeshStandardMaterial({ map: texPortholeWall, roughness: 0.72, metalness: 0.06 });

  // -------------------------------------------------------------------------
  // 2. Shared Geometry & Helper Builders (keeps draw calls low for "map" budget!)
  // -------------------------------------------------------------------------
  const unitBox = new T.BoxGeometry(1, 1, 1);
  const unitCyl = new T.CylinderGeometry(1, 1, 1, 12);

  function addBox(parent, sx, sy, sz, x, y, z, mat, ry = 0) {
    const m = new T.Mesh(unitBox, mat);
    m.scale.set(sx, sy, sz);
    m.position.set(x, y, z);
    if (ry) m.rotation.y = ry;
    parent.add(m);
    return m;
  }

  // Extrude or lay flat a closed polygon in XZ (y = top elevation, thickness = depth downward)
  function makePolygonSlab(pts, yTop, thickness, mat, uvScale = 0.05) {
    const shape = new T.Shape();
    pts.forEach(([x, z], i) => {
      if (i === 0) shape.moveTo(x, -z);
      else shape.lineTo(x, -z);
    });
    shape.closePath();
    let geo;
    if (thickness > 0.01) {
      geo = new T.ExtrudeGeometry(shape, { depth: thickness, bevelEnabled: false });
      geo.rotateX(-Math.PI / 2);
      geo.translate(0, yTop - thickness, 0);
    } else {
      geo = new T.ShapeGeometry(shape);
      geo.rotateX(-Math.PI / 2);
      geo.translate(0, yTop, 0);
    }
    const pos = geo.attributes.position;
    const uv = geo.attributes.uv;
    if (uv) {
      for (let i = 0; i < pos.count; i++) {
        uv.setXY(i, pos.getX(i) * uvScale, pos.getZ(i) * uvScale);
      }
      uv.needsUpdate = true;
    }
    return new T.Mesh(geo, mat);
  }

  // Smooth Catmull-Rom closed loop sampler in XZ
  function sampleClosedLoop(pts, totalSteps) {
    const curve = new T.CatmullRomCurve3(pts.map(([x, z]) => new T.Vector3(x, 0, z)), true, "centripetal", 0.5);
    return curve.getSpacedPoints(totalSteps).slice(0, totalSteps);
  }

  // Flat ribbon track around a closed XZ centerline loop (halfWidth in metres, y elevation)
  function makeTrackRibbon(loopPts, halfWidth, y, mat, uRepeat = 48) {
    const n = loopPts.length;
    const positions = [];
    const uvs = [];
    const indices = [];
    let dist = 0;
    for (let i = 0; i <= n; i++) {
      const pPrev = loopPts[(i - 1 + n) % n];
      const pCur = loopPts[i % n];
      const pNext = loopPts[(i + 1) % n];
      if (i > 0) dist += pCur.distanceTo(pPrev);
      const tx = pNext.x - pPrev.x;
      const tz = pNext.z - pPrev.z;
      const len = Math.hypot(tx, tz) || 1;
      // Right-hand outward normal in XZ
      const nx = -tz / len;
      const nz = tx / len;
      positions.push(pCur.x - nx * halfWidth, y, pCur.z - nz * halfWidth);
      positions.push(pCur.x + nx * halfWidth, y, pCur.z + nz * halfWidth);
      const u = dist / 24.0;
      uvs.push(u, 0, u, 1);
      if (i < n) {
        const b = i * 2;
        indices.push(b, b + 1, b + 2, b + 1, b + 3, b + 2);
      }
    }
    const geo = new T.BufferGeometry();
    geo.setAttribute("position", new T.Float32BufferAttribute(positions, 3));
    geo.setAttribute("uv", new T.Float32BufferAttribute(uvs, 2));
    geo.setIndex(indices);
    geo.computeVertexNormals();
    // Ensure upward normal (+Y)
    if (geo.attributes.normal.getY(0) < 0) {
      for (let i = 0; i < indices.length; i += 3) {
        const tmp = indices[i + 1];
        indices[i + 1] = indices[i + 2];
        indices[i + 2] = tmp;
      }
      geo.setIndex(indices);
      geo.computeVertexNormals();
    }
    return new T.Mesh(geo, mat);
  }

  // Continuous running rail fence along a closed XZ centerline loop offset by `offset` metres
  function makeContinuousRail(loopPts, offset, yTop, height, thickness, mat) {
    const n = loopPts.length;
    const positions = [];
    const indices = [];
    const yBot = yTop - height;
    const hT = thickness * 0.5;
    for (let i = 0; i <= n; i++) {
      const pPrev = loopPts[(i - 1 + n) % n];
      const pCur = loopPts[i % n];
      const pNext = loopPts[(i + 1) % n];
      const tx = pNext.x - pPrev.x;
      const tz = pNext.z - pPrev.z;
      const len = Math.hypot(tx, tz) || 1;
      const nx = -tz / len;
      const nz = tx / len;
      const cx = pCur.x + nx * offset;
      const cz = pCur.z + nz * offset;
      positions.push(
        cx - nx * hT, yBot, cz - nz * hT,
        cx + nx * hT, yBot, cz + nz * hT,
        cx + nx * hT, yTop, cz + nz * hT,
        cx - nx * hT, yTop, cz - nz * hT
      );
      if (i < n) {
        const a = i * 4, b = (i + 1) * 4;
        // 4 longitudinal faces of the rectangular white rail beam
        indices.push(
          a + 1, b + 1, b + 2, a + 1, b + 2, a + 2, // outer side
          a + 3, b + 3, b + 0, a + 3, b + 0, a + 0, // inner side
          a + 2, b + 2, b + 3, a + 2, b + 3, a + 3  // top face
        );
      }
    }
    const geo = new T.BufferGeometry();
    geo.setAttribute("position", new T.Float32BufferAttribute(positions, 3));
    geo.setIndex(indices);
    geo.computeVertexNormals();
    return new T.Mesh(geo, mat);
  }

  // -------------------------------------------------------------------------
  // 3. Exact 1:1 OpenStreetMap Track Loops, 1000 m Straight Chute & Penfold Park
  // -------------------------------------------------------------------------
  const OSM_TURF = [
    [151, 67.5], [174, 68.5], [194, 72.5], [217, 80], [240, 91], [260.5, 105.5], [279.5, 123], [294.5, 141],
    [307.5, 162.5], [315.5, 183.5], [321, 204], [324, 227], [322, 251], [317, 276.5], [308.5, 298.5], [295.5, 320],
    [280.5, 339.5], [262.5, 356.5], [242, 370], [222.5, 380.5], [201, 387.5], [180, 392], [162, 393.5], [-342, 407],
    [-365, 406], [-386.5, 400.5], [-406, 392], [-424.5, 380], [-444.5, 364.5], [-461.5, 344.5], [-475, 324.5],
    [-483, 306.5], [-488.5, 287.5], [-491, 267.5], [-491, 246], [-488, 226], [-482.5, 204.5], [-474, 184.5],
    [-463.5, 166.5], [-452, 151.5], [-438.5, 139], [-422, 126], [-407.5, 117], [-390.5, 108.5], [-374, 102],
    [-356, 96], [-340.5, 94], [-322.5, 93],
  ];
  const OSM_AWT = [
    [-271.5, 129.5], [133.5, 106.5], [144, 107], [156.5, 108], [169.5, 110.5], [182.5, 114.5], [195, 120],
    [209, 127.5], [221, 135], [231, 143], [240.5, 152.5], [249.5, 163.5], [257.5, 174], [264, 186], [268.5, 197.5],
    [272, 208.5], [274, 219], [274.5, 230], [274, 242], [271.5, 254.5], [268, 266], [263, 277.5], [257, 288.5],
    [248.5, 301.5], [239.5, 312.5], [230.5, 321], [218.5, 331], [206, 339], [194, 344.5], [179, 350.5], [165.5, 354],
    [153, 356], [142, 356.5], [-275.5, 364.5], [-289, 364], [-302, 362], [-314.5, 357.5], [-325.5, 353], [-337, 347],
    [-348, 339], [-358, 329.5], [-366, 319], [-374.5, 306], [-381.5, 292.5], [-385.5, 279.5], [-387.5, 266.5],
    [-388, 252], [-387, 238], [-384.5, 223.5], [-379, 209.5], [-371.5, 193.5], [-362, 179.5], [-351.5, 167.5],
    [-340.5, 158], [-327, 148.5], [-313, 141], [-300.5, 136], [-286, 131.5],
  ];
  const OSM_INNER = [
    [188, 147.5], [229, 180.5], [244.5, 219.5], [243, 248.5], [234, 275], [213.5, 299.5], [173.5, 328.5],
    [127.5, 343], [42.5, 344], [-39.5, 346.5], [-239, 350.5], [-294.5, 349.5], [-324.5, 335.5], [-345.5, 316.5],
    [-363, 291], [-370.5, 265.5], [-370, 237.5], [-360.5, 208.5], [-347, 187.5], [-324.5, 166], [-292.5, 149.5],
    [-265, 142.5], [-132, 137], [80, 130], [145, 128], [163.5, 132],
  ];
  const OSM_PENFOLD = [
    [154.5, 147], [167.5, 151.5], [189.5, 166.5], [201, 175], [213, 188.5], [225.5, 206.5], [230.5, 221.5],
    [231.5, 237.5], [227.5, 252.5], [218, 271.5], [208, 285], [197, 295.5], [178, 309], [150, 320], [136, 323.5],
    [-228, 333], [-283.5, 332], [-313, 323], [-327.5, 314], [-343, 296], [-352.5, 272.5], [-355, 248.5],
    [-348.5, 220.5], [-338.5, 200.5], [-321, 183.5], [-299, 170.5], [-280.5, 157], [140.5, 144.5],
  ];
  const OSM_LAKE_N = [
    [-5, 187], [-0.5, 183], [5, 179.5], [12, 176.5], [29, 171], [36.5, 169.5], [50.5, 168], [60, 168],
    [69, 169.5], [78.5, 174], [83, 182.5], [82.5, 187.5], [79, 192.5], [71, 196.5], [57, 192], [40, 187],
    [25, 190.5], [13.5, 195], [2, 201.5], [-5.5, 199.5], [-8, 193],
  ];
  // Southern Penfold Park sculpted lake & wooded island traced directly from LandsD Z19 orthophoto
  const LAKE_S = [
    [-156, 260], [-146, 248], [-128, 244], [-108, 249], [-90, 242], [-72, 232], [-56, 234], [-48, 248],
    [-54, 266], [-72, 280], [-95, 288], [-118, 284], [-138, 278], [-154, 272],
  ];
  const LAKE_S_ISLAND = [
    [-98, 254], [-82, 248], [-70, 255], [-74, 268], [-90, 270], [-102, 263],
  ];

  const turfLoop = sampleClosedLoop(OSM_TURF, far ? 96 : 168);
  const awtLoop = sampleClosedLoop(OSM_AWT, far ? 84 : 144);
  const innerLoop = sampleClosedLoop(OSM_INNER, far ? 64 : 108);

  // Full oval infield green meadow underlay inside outer turf perimeter (strictly layered elevations, zero Z-fighting)
  gTracks.add(makePolygonSlab(OSM_TURF, 0.02, 0.0, matInfieldLawn, 0.02));
  // 3 concentric racing track surfaces with clean vertical separation
  gTracks.add(makeTrackRibbon(innerLoop, 5.6, 0.070, matInnerTrack));
  gTracks.add(makeTrackRibbon(turfLoop, 15.25, 0.095, matTurf)); // 30.5 m official Sha Tin turf width!
  gTracks.add(makeTrackRibbon(awtLoop, 11.4, 0.115, matAWT));    // ~22.8 m All-Weather dirt/sand oval!

  // Signature 1,000 m Straight Turf Course Chute extending SW cleanly tangent to the Home Straight!
  // Follows exact straight heading (+0.054 rad) from X=-300 down to X=-505 m
  const STRAIGHT_ROT = 0.054;
  const gChute = new T.Group();
  gChute.position.set(-402, 0.098, 97.2);
  gChute.rotation.y = STRAIGHT_ROT;
  const chuteGeo = new T.PlaneGeometry(210, 29.0);
  chuteGeo.rotateX(-Math.PI / 2);
  const chuteMesh = new T.Mesh(chuteGeo, matTurf);
  gChute.add(chuteMesh);
  // Crisp white straight-course running rails along both sides of the chute
  addBox(gChute, 208, 0.34, 0.24, 0, 1.05, -14.7, matRailWhite);
  addBox(gChute, 208, 0.34, 0.24, 0, 1.05, +14.7, matRailWhite);
  gTracks.add(gChute);

  // Crisp continuous white running rails around BOTH sides of Turf Track & All-Weather Track
  gTracks.add(makeContinuousRail(turfLoop, -15.45, 1.22, 0.30, 0.24, matRailWhite));
  gTracks.add(makeContinuousRail(turfLoop, +15.45, 1.22, 0.30, 0.24, matRailWhite));
  gTracks.add(makeContinuousRail(awtLoop, -11.65, 1.18, 0.28, 0.22, matRailWhite));
  gTracks.add(makeContinuousRail(awtLoop, +11.65, 1.18, 0.28, 0.22, matRailWhite));
  if (!far) {
    // Low manicured dark-green perimeter boxwood hedge inside the home straight rail (Grass_Track_2010.jpg)
    addBox(gTracks, 445, 0.92, 1.15, -70, 0.46, 56.8, matHedge, STRAIGHT_ROT);
    addBox(gTracks, 440, 0.86, 1.05, -70, 0.43, 94.6, matHedge, STRAIGHT_ROT);
  }

  // -------------------------------------------------------------------------
  // 4. Central Infield — Penfold Park (彭福公園: Twin Lakes, Paths, Arenas & Trees)
  // -------------------------------------------------------------------------
  gPenfold.add(makePolygonSlab(OSM_PENFOLD, 0.05, 0.0, matInfieldLawn, 0.025));

  // North Lake (exact OSM way/163970379) & South Lake (with stone rip-rap rim & central wooded island)
  const makeStoneRim = (pts, pad) => {
    const cx = pts.reduce((a, p) => a + p[0], 0) / pts.length;
    const cz = pts.reduce((a, p) => a + p[1], 0) / pts.length;
    return pts.map(([x, z]) => {
      const dx = x - cx, dz = z - cz, d = Math.hypot(dx, dz) || 1;
      return [x + (dx / d) * pad, z + (dz / d) * pad];
    });
  };
  gPenfold.add(makePolygonSlab(makeStoneRim(OSM_LAKE_N, 2.2), 0.125, 0.0, matConcMid, 0.12));
  gPenfold.add(makePolygonSlab(makeStoneRim(LAKE_S, 2.4), 0.125, 0.0, matConcMid, 0.12));
  gPenfold.add(makePolygonSlab(OSM_LAKE_N, 0.155, 0.0, matLakeWater, 0.06));
  gPenfold.add(makePolygonSlab(LAKE_S, 0.155, 0.0, matLakeWater, 0.06));
  gPenfold.add(makePolygonSlab(LAKE_S_ISLAND, 0.45, 0.34, matInfieldLawn, 0.05));

  // Olympic Equestrian Legacy Pale-Cream Sand Arenas (exact OSM ways 1472939033/34/35)
  const ARENA_NE = [[132, 165], [127.5, 176.5], [114, 212.5], [172, 235], [190, 187.5]];
  const ARENA_MW = [[-79, 163], [-109, 217], [-89, 228.5], [-59.5, 173.5]];
  const ARENA_ME = [[-51.5, 169.5], [-81.5, 224], [-62, 234.5], [-32, 180.5]];
  gPenfold.add(makePolygonSlab(ARENA_NE, 0.13, 0.0, matArenaSand, 0.04));
  gPenfold.add(makePolygonSlab(ARENA_MW, 0.13, 0.0, matArenaSand, 0.04));
  gPenfold.add(makePolygonSlab(ARENA_ME, 0.13, 0.0, matArenaSand, 0.04));

  // Signature Circular Walking Plaza in SW Penfold Park (verified on LandsD Z19 at [-228, 272])
  const ringPlazaGeo = new T.RingGeometry(17.5, 23.0, 36);
  ringPlazaGeo.rotateX(-Math.PI / 2);
  const ringPlaza = new T.Mesh(ringPlazaGeo, matPathCream);
  ringPlaza.position.set(-228, 0.13, 272);
  gPenfold.add(ringPlaza);

  // Winding cream pedestrian footpaths linking circular plaza, lakes, and park lawns
  const pathSpines = [
    [[-308, 250], [-270, 268], [-228, 272], [-185, 286], [-145, 294], [-96, 300], [-42, 290], [18, 265], [88, 246], [160, 262]],
    [[-228, 250], [-180, 236], [-132, 224], [-80, 234], [-25, 214], [38, 206], [96, 198], [132, 162]],
  ];
  for (const spine of pathSpines) {
    const curve = new T.CatmullRomCurve3(spine.map(([x, z]) => new T.Vector3(x, 0, z)));
    const pts = curve.getSpacedPoints(far ? 24 : 44);
    const pos = [], idx = [];
    for (let i = 0; i < pts.length; i++) {
      const prev = pts[Math.max(0, i - 1)], next = pts[Math.min(pts.length - 1, i + 1)];
      const dx = next.x - prev.x, dz = next.z - prev.z, l = Math.hypot(dx, dz) || 1;
      const nx = -dz / l, nz = dx / l;
      pos.push(pts[i].x - nx * 2.4, 0.11, pts[i].z - nz * 2.4, pts[i].x + nx * 2.4, 0.11, pts[i].z + nz * 2.4);
      if (i < pts.length - 1) {
        const b = i * 2;
        idx.push(b, b + 2, b + 1, b + 1, b + 2, b + 3);
      }
    }
    const g = new T.BufferGeometry();
    g.setAttribute("position", new T.Float32BufferAttribute(pos, 3));
    g.setIndex(idx);
    g.computeVertexNormals();
    gPenfold.add(new T.Mesh(g, matPathCream));
  }

  // Lush Penfold Park tree canopy clusters (lightweight InstancedMesh for far; lush multi-tone crowns for close!)
  const lushCrownGeo = (() => {
    const g = new T.IcosahedronGeometry(1.0, far ? 0 : 1);
    const p = g.attributes.position;
    const cols = [];
    const colA = new T.Color("#325d27"), colB = new T.Color("#4f8338"), colC = new T.Color("#699a44");
    for (let i = 0; i < p.count; i++) {
      const vx = p.getX(i), vy = p.getY(i), vz = p.getZ(i);
      const bump = 0.88 + 0.24 * Math.sin(vx * 5.2 + vz * 4.1) * Math.cos(vy * 3.7);
      p.setXYZ(i, vx * bump, vy * (0.72 + 0.14 * bump), vz * bump);
      const t = Math.max(0, Math.min(1, (vy + 0.9) / 1.8));
      const c = t < 0.5 ? colA.clone().lerp(colB, t * 2) : colB.clone().lerp(colC, (t - 0.5) * 2);
      cols.push(c.r, c.g, c.b);
    }
    g.setAttribute("color", new T.Float32BufferAttribute(cols, 3));
    g.computeVertexNormals();
    return g;
  })();

  const treeSpecs = [
    // Lush wooded island inside South Lake + weeping willow shore groves
    [-88, 258, 10.5, 7.2], [-80, 260, 9.5, 6.4], [-94, 262, 8.8, 5.8], [-84, 254, 7.5, 5.2],
    [-112, 238, 8.2, 5.4], [-122, 234, 7.4, 4.8], [-128, 236, 7.8, 5.2], [-146, 240, 8.0, 5.2],
    [-154, 252, 7.2, 4.8], [-134, 286, 8.4, 5.6], [-116, 292, 9.0, 6.0], [-92, 294, 8.6, 5.8],
    [-62, 276, 8.8, 5.8], [-52, 282, 7.6, 5.2], [-44, 268, 8.4, 5.6], [-42, 245, 8.0, 5.2],
    // Dense green tree backdrop behind Diamond Vision & surrounding North Lake (matches Display_2014.jpg!)
    [-18, 178, 9.2, 6.4], [-14, 198, 8.4, 5.8], [-4, 162, 9.6, 6.4], [8, 166, 9.0, 6.0],
    [16, 154, 10.2, 6.8], [24, 162, 9.6, 6.4], [36, 152, 10.4, 7.0], [46, 160, 9.4, 6.2],
    [58, 152, 10.0, 6.6], [68, 161, 9.2, 6.0], [82, 154, 9.8, 6.4], [92, 168, 9.4, 6.2],
    [98, 178, 8.8, 5.8], [94, 186, 8.6, 5.8], [84, 202, 8.4, 5.6], [68, 204, 9.2, 6.2],
    [54, 202, 9.0, 6.0], [30, 205, 8.6, 5.8], [6, 212, 9.0, 6.0], [-12, 214, 8.4, 5.6],
    // Central & Eastern Penfold Park lush park groves
    [16, 238, 9.8, 6.6], [26, 244, 8.4, 5.6], [38, 246, 9.4, 6.4], [52, 236, 8.6, 5.8],
    [62, 242, 10.0, 6.8], [74, 254, 8.8, 5.8], [82, 264, 9.2, 6.2], [96, 260, 8.4, 5.6],
    [110, 268, 9.6, 6.4], [122, 258, 8.6, 5.8], [134, 264, 9.0, 6.0], [148, 260, 8.8, 5.8],
    [162, 256, 9.4, 6.2], [176, 252, 8.6, 5.8], [186, 248, 8.8, 5.8], [196, 224, 8.4, 5.6],
    [104, 294, 9.0, 6.0], [122, 296, 8.4, 5.6], [140, 298, 9.4, 6.2], [84, 302, 8.6, 5.8],
    [64, 304, 9.2, 6.0], [42, 300, 8.4, 5.6], [24, 296, 8.8, 5.8], [4, 302, 8.6, 5.8],
    [-18, 298, 9.4, 6.2], [-38, 304, 8.6, 5.8], [-56, 306, 9.6, 6.4],
    // Western & SW Circular Plaza landscaped lawns & perimeter groves
    [-178, 250, 8.8, 5.8], [-194, 268, 8.2, 5.4], [-196, 294, 9.2, 6.0], [-174, 302, 8.6, 5.8],
    [-228, 272, 7.6, 5.0], [-252, 260, 8.2, 5.4], [-264, 252, 9.0, 6.0], [-284, 274, 9.4, 6.2],
    [-264, 306, 9.2, 6.0], [-290, 298, 8.4, 5.6], [-306, 286, 9.0, 6.0], [-324, 256, 9.4, 6.2],
    [-316, 222, 8.6, 5.8], [-298, 210, 8.2, 5.4], [-288, 198, 8.8, 5.8], [-268, 194, 8.4, 5.6],
    [-248, 192, 9.2, 6.0], [-228, 196, 8.4, 5.6], [-208, 196, 8.8, 5.8], [-188, 192, 8.4, 5.6],
    [-168, 190, 9.0, 6.0], [-152, 184, 8.4, 5.6], [-136, 178, 8.4, 5.6],
    // Trackside landscaped trees behind Grandstand flanks & NE Winner's lawn
    [206, 8, 9.4, 6.2], [220, -14, 9.8, 6.4], [218, -36, 9.2, 6.0], [214, -56, 8.4, 5.6],
    [186, -86, 8.8, 5.8], [28, -98, 9.0, 6.0], [-12, -96, 8.6, 5.8],
  ];
  const dummy = new T.Object3D();
  const trunkInst = new T.InstancedMesh(unitCyl, matBark, treeSpecs.length);
  const crownInst = new T.InstancedMesh(lushCrownGeo, far ? matFoliageFar : matFoliageLush, treeSpecs.length);
  treeSpecs.forEach(([tx, tz, h, rad], i) => {
    const jitter = 0.90 + rand() * 0.22;
    dummy.position.set(tx, h * 0.36, tz);
    dummy.scale.set(0.32, h * 0.72, 0.32);
    dummy.rotation.set(0, rand() * Math.PI * 2, 0);
    dummy.updateMatrix();
    trunkInst.setMatrixAt(i, dummy.matrix);

    dummy.position.set(tx, h * 0.84, tz);
    dummy.scale.set(rad * jitter, rad * 0.74 * jitter, rad * jitter);
    dummy.rotation.set(0, rand() * Math.PI * 2, 0);
    dummy.updateMatrix();
    crownInst.setMatrixAt(i, dummy.matrix);
  });
  trunkInst.instanceMatrix.needsUpdate = true;
  crownInst.instanceMatrix.needsUpdate = true;
  gPenfold.add(trunkInst, crownInst);

  // -------------------------------------------------------------------------
  // 5. GRANDSTAND I (第一座看台, opened 1978, 235 m x 77 m, OSM way/775258668)
  //    X in [-51 .. +184], Z rear = -31, front cantilevered roof nose Z = +20, track apron Z = +22..+47
  // -------------------------------------------------------------------------
  const gs1 = new T.Group();
  gs1.name = "grandstand_1";
  gGrandstands.add(gs1);

  // Ground concourse slab + iconic deep teal-green trackside apron (Public_Platform_2014.jpg)
  addBox(gs1, 238, 0.50, 74, 66.5, 0.25, 3.0, matAsphalt);
  addBox(gs1, 212, 0.55, 25.0, 55.0, 0.35, 36.0, matApronTeal);
  // NE Winners' Plaza red-brick apron & manicured green Winners' Circle lawn (verified on LandsD Z19)
  addBox(gs1, 46, 0.58, 27.0, 184.0, 0.34, 34.5, matRedBrick);
  addBox(gs1, 28, 0.62, 13.0, 184.0, 0.36, 36.0, matInfieldLawn);

  // Lower stepped open-air concrete spectator terraces (2F-3F stepping down SE from Z=+9 to Z=+25)
  for (let t = 0; t < 7; t++) {
    const tz = 10.0 + t * 2.25;
    const ty = 8.4 - t * 1.05;
    addBox(gs1, 232, 0.95, 2.45, 66.5, ty, tz, t % 2 === 0 ? matConcLight : matConcMid);
    // Royal-blue spectator seating strips running along the terraces
    addBox(gs1, 224, 0.36, 1.20, 66.5, ty + 0.62, tz + 0.15, matSeatBlue);
  }

  // Main structural core (8 storeys: betting halls, members' dining & corporate boxes, Z=-30..+8)
  addBox(gs1, 234, 27.5, 34.0, 66.5, 13.75, -13.0, matConcLight);

  // 4 stacked cantilevered horizontal glass-fronted viewing decks facing SE (+Z) across the track
  const deckY = [10.4, 14.7, 19.0, 23.3];
  const deckZ = [12.4, 11.6, 10.8, 10.0];
  deckY.forEach((y, idx) => {
    const zFront = deckZ[idx];
    // Recessed dark-tinted continuous curtain glass viewing band
    addBox(gs1, 230, 3.15, 2.2, 66.5, y + 1.65, zFront - 1.6, idx < 2 ? matGlass : matDarkGlass);
    // Crisp projecting cantilevered light-grey concrete balcony spandrel & slab fascia
    addBox(gs1, 234, 1.15, 5.6, 66.5, y, zFront - 0.8, matConcWhite);
    addBox(gs1, 234.4, 0.32, 0.45, 66.5, y + 0.72, zFront + 2.05, matSteelGrey);
  });

  // 6 structural bay dividing shear piers / vertical stair cores (matching OSM way/775258668 notches!)
  const gs1PierXs = [-48, -12, 24, 62, 100, 138, 178];
  gs1PierXs.forEach((px) => {
    addBox(gs1, 3.6, 28.8, 11.5, px, 14.4, 7.6, matConcWhite);
    // Rooftop mechanical / elevator core penthouse rises behind roof edge
    addBox(gs1, 8.2, 5.2, 10.5, px, 30.2, -16.5, matConcLight);
  });

  // Sweeping Cantilevered Main Roof Canopy (teal-grey sloped metal roof + dark underside soffit + crisp white fascia)
  const gs1RoofGroup = new T.Group();
  gs1RoofGroup.position.set(66.5, 29.8, 4.5);
  gs1RoofGroup.rotation.x = -0.062; // gently upswept toward the SE trackside cantilevered nose!
  addBox(gs1RoofGroup, 237, 0.65, 29.0, 0, 0.35, 0, matCanopyRoof);
  addBox(gs1RoofGroup, 236, 0.38, 28.0, 0, -0.15, 0, matCanopySoffit);
  // Crisp white upswept cantilevered front nose fascia beam
  addBox(gs1RoofGroup, 237.6, 1.48, 0.92, 0, 0.42, 14.4, matConcWhite);
  // Dark blue-slate rooftop solar panel arrays (verified on LandsD Z19 orthophoto!)
  for (let s = 0; s < 5; s++) {
    addBox(gs1RoofGroup, 34, 0.14, 10.5, -86 + s * 43, 0.76, 3.8, matSolar);
  }
  gs1.add(gs1RoofGroup);

  // Permanent Trackside Fascia Signage ("沙田馬場 SHA TIN RACECOURSE" + HKJC emblems) mounted proud of white fascia (zero clip!)
  const mainSignBacking = addBox(gs1, 52.8, 4.1, 0.35, 66.5, 31.35, 19.65, matHkjcNavy);
  mainSignBacking.rotation.x = -0.062;
  const mainSignMesh = new T.Mesh(new T.PlaneGeometry(52.0, 3.85), matMainSign);
  mainSignMesh.position.set(66.5, 31.35, 19.88);
  mainSignMesh.rotation.x = -0.062;
  gs1.add(mainSignMesh);

  // Iconic Cantilevered Judges' Box & Photo-Finish Booth aligned dead-on with Winning Post Arch (X = 118.0 m!)
  const gJudges = new T.Group();
  gJudges.position.set(118.0, 15.8, 14.8);
  addBox(gJudges, 9.2, 6.2, 5.6, 0, 0, 0, matConcWhite);
  addBox(gJudges, 8.6, 3.2, 5.9, 0, 0.6, 0.25, matDarkGlass);
  addBox(gJudges, 10.2, 0.55, 6.6, 0, 3.25, 0.35, matConcDark);
  // Angled camera bay underside bracket
  addBox(gJudges, 7.6, 1.8, 3.8, 0, -3.5, -0.6, matConcMid);
  gs1.add(gJudges);

  // Rear Parade-Ring-Facing 4-Storey Tiered Spectator Balconies (X=36..158, Z=-36..-30, Parade_Ring_6834953843.jpg)
  for (let lv = 0; lv < 4; lv++) {
    const by = 5.4 + lv * 4.3;
    const bz = -33.8 + lv * 0.7;
    addBox(gs1, 124, 0.85, 5.4, 97.0, by, bz, matConcWhite);
    addBox(gs1, 120, 2.85, 1.6, 97.0, by + 1.8, bz + 2.2, matGlass);
  }
  // Permanent HKJC banner mounted on Grandstand I Parade-Ring-facing upper fascia (facing -Z into Parade Ring!)
  const prBannerMesh = new T.Mesh(new T.PlaneGeometry(36.0, 3.8), matHkjcBanner);
  prBannerMesh.position.set(97.0, 23.6, -30.55);
  prBannerMesh.rotation.y = Math.PI;
  gs1.add(prBannerMesh);

  // Members Main Entrance Barrel-Vault V-Column Canopy (NE corner, OSM way/775258662)
  const gMemEnt = new T.Group();
  gMemEnt.position.set(192.0, 0, -56.0);
  addBox(gMemEnt, 32, 0.40, 28, 0, 0.20, 0, matAsphalt);
  const vaultGeo = new T.CylinderGeometry(8.5, 8.5, 34, 16, 1, false, 0, Math.PI);
  vaultGeo.rotateZ(Math.PI / 2);
  const vaultMesh = new T.Mesh(vaultGeo, matConcWhite);
  vaultMesh.scale.set(1, 0.32, 1);
  vaultMesh.position.set(0, 7.2, 0);
  gMemEnt.add(vaultMesh);
  for (let vx = -13; vx <= 13; vx += 6.5) {
    addBox(gMemEnt, 0.72, 7.4, 0.72, vx, 3.6, -7.2, matConcLight);
    addBox(gMemEnt, 0.72, 7.4, 0.72, vx, 3.6, +7.2, matConcLight);
  }
  gs1.add(gMemEnt);

  // -------------------------------------------------------------------------
  // 6. GRANDSTAND II (第二座看台, topped out 1985, 245 m x 110 m, OSM way/775258661)
  //    Angled +3.1 deg (+0.054 rad) matching exact OSM Home Straight alignment!
  // -------------------------------------------------------------------------
  const gs2 = new T.Group();
  gs2.name = "grandstand_2";
  gs2.position.set(-48.0, 0, 0.0);
  gs2.rotation.y = STRAIGHT_ROT;
  gGrandstands.add(gs2);

  // Stepped link core tower bridging Grandstand I & Grandstand II (visible in Public_Platform_2014.jpg)
  addBox(gs2, 16.0, 31.2, 42.0, -4.0, 15.6, -12.0, matConcWhite);
  addBox(gs2, 13.0, 22.0, 2.5, -4.0, 14.5, 9.2, matDarkGlass);

  // Teal-green trackside public viewing apron (seamless continuation of Grandstand I)
  addBox(gs2, 244, 0.55, 26.5, -124.0, 0.35, 37.0, matApronTeal);
  addBox(gs2, 246, 0.48, 86.0, -124.0, 0.24, -15.0, matAsphalt);

  // Lower stepped concrete public seating terraces (7 risers with blue & yellow seating blocks!)
  for (let t = 0; t < 7; t++) {
    const tz = 11.2 + t * 2.25;
    const ty = 8.4 - t * 1.05;
    addBox(gs2, 236, 0.95, 2.45, -124.0, ty, tz, t % 2 === 0 ? matConcLight : matConcMid);
    addBox(gs2, 228, 0.36, 1.20, -124.0, ty + 0.62, tz + 0.15, matSeatBlue);
  }

  // Grandstand II main 7-storey trackside core + 4 cantilevered glass betting/viewing decks
  addBox(gs2, 240, 26.8, 34.0, -124.0, 13.4, -12.0, matConcLight);
  deckY.forEach((y, idx) => {
    const zFront = deckZ[idx] + 1.0;
    addBox(gs2, 234, 3.10, 2.2, -124.0, y + 1.62, zFront - 1.6, idx < 2 ? matGlass : matDarkGlass);
    addBox(gs2, 240, 1.15, 5.6, -124.0, y, zFront - 0.8, matConcWhite);
    addBox(gs2, 240.4, 0.32, 0.45, -124.0, y + 0.72, zFront + 2.05, matSteelGrey);
  });

  // Structural vertical stair-core piers & rooftop penthouses along Grandstand II
  for (let i = 0; i < 6; i++) {
    const px = -234 + i * 42;
    addBox(gs2, 3.8, 28.2, 11.5, px, 14.1, 8.6, matConcWhite);
    addBox(gs2, 8.6, 4.8, 10.5, px, 29.4, -16.0, matConcLight);
  }

  // Sweeping Cantilevered Roof Canopy for Grandstand II (with rooftop solar arrays matching LandsD Z19!)
  const gs2RoofGroup = new T.Group();
  gs2RoofGroup.position.set(-124.0, 29.4, 5.5);
  gs2RoofGroup.rotation.x = -0.062;
  addBox(gs2RoofGroup, 244, 0.65, 29.0, 0, 0.35, 0, matCanopyRoof);
  addBox(gs2RoofGroup, 243, 0.38, 28.0, 0, -0.15, 0, matCanopySoffit);
  addBox(gs2RoofGroup, 244.6, 1.48, 0.92, 0, 0.42, 14.4, matConcWhite);
  for (let s = 0; s < 5; s++) {
    addBox(gs2RoofGroup, 35, 0.14, 10.5, -88 + s * 44, 0.76, 3.8, matSolar);
  }
  gs2.add(gs2RoofGroup);

  // Huge Bright-White Public Concourse / Betting Hall Roof behind Grandstand II (verified on LandsD Z19!)
  addBox(gs2, 202, 20.5, 48.0, -144.0, 10.25, -52.0, matConcLight);
  const concourseRoof = new T.Mesh(new T.BoxGeometry(204, 1.4, 50.0), matConcourseRoof);
  concourseRoof.position.set(-144.0, 21.2, -52.0);
  concourseRoof.rotation.x = 0.035;
  gs2.add(concourseRoof);

  // Iconic NW White Circular-Porthole Concourse Gallery overlooking Tai Po Road drop-off (ShaTinRaceCourse_Front.jpg!)
  addBox(gs2, 188, 7.2, 8.5, -144.0, 3.6, -77.5, matConcDark); // recessed open-deck drop-off bays
  for (let cx = -232; cx <= -56; cx += 16) {
    addBox(gs2, 1.3, 7.4, 1.3, cx, 3.7, -81.2, matConcLight);
  }
  const portholeBand = new T.Mesh(new T.BoxGeometry(192, 5.4, 9.6), matPortholeWall);
  portholeBand.position.set(-144.0, 9.9, -77.6);
  gs2.add(portholeBand);
  // Sloped ribbed blue-grey canopy directly over the porthole gallery
  const nwCanopy = new T.Mesh(new T.BoxGeometry(196, 0.75, 13.5), matCanopyRoof);
  nwCanopy.position.set(-144.0, 14.8, -77.0);
  nwCanopy.rotation.x = 0.14;
  gs2.add(nwCanopy);

  // Elevated Covered Pedestrian Footbridge from Sha Tin Racecourse MTR Station across Tai Po Road
  addBox(gs2, 9.2, 4.4, 38.0, -184.0, 10.4, -100.0, matConcWhite);
  addBox(gs2, 9.5, 2.2, 36.0, -184.0, 10.5, -100.0, matGlass);
  addBox(gs2, 1.8, 8.6, 1.8, -184.0, 4.3, -114.0, matConcLight);

  // Public Admission Gate 1 Canopy (SW corner, OSM way/775258663)
  addBox(gs2, 14.0, 0.65, 20.0, -226.0, 5.8, 42.0, matConcWhite);
  addBox(gs2, 0.8, 5.8, 0.8, -231.0, 2.9, 34.0, matSteelGrey);
  addBox(gs2, 0.8, 5.8, 0.8, -221.0, 2.9, 34.0, matSteelGrey);
  addBox(gs2, 0.8, 5.8, 0.8, -231.0, 2.9, 50.0, matSteelGrey);
  addBox(gs2, 0.8, 5.8, 0.8, -221.0, 2.9, 50.0, matSteelGrey);

  // Sha Tin Telebet Annex Building (between Grandstand II & Parade Ring, OSM way/775258667)
  addBox(gGrandstands, 40.0, 18.5, 32.0, -6.0, 9.25, -58.0, matConcLight);
  addBox(gGrandstands, 40.6, 2.2, 32.6, -6.0, 14.2, -58.0, matGlass);
  addBox(gGrandstands, 40.6, 2.2, 32.6, -6.0, 9.4, -58.0, matGlass);

  // -------------------------------------------------------------------------
  // 7. COVERED PARADE RING (馬匹亮相圈, 2004, OSM ways 775258669 / 775262795 / 775262798)
  //    Center: X = 97.2 m, Z = -66.2 m (directly behind Grandstand I)
  // -------------------------------------------------------------------------
  const PR_X = 97.2, PR_Z = -66.2;
  const gParadeBase = new T.Group();
  gParadeBase.position.set(PR_X, 0, PR_Z);
  gParade.add(gParadeBase);

  // Helper for stadium/oval rounded-rectangle shape in XZ
  function makeStadiumShape(halfStraight, radius) {
    const sh = new T.Shape();
    sh.absarc(+halfStraight, 0, radius, -Math.PI / 2, Math.PI / 2, false);
    sh.absarc(-halfStraight, 0, radius, Math.PI / 2, Math.PI * 1.5, false);
    sh.closePath();
    return sh;
  }

  // Full paved Parade Ring concourse deck
  addBox(gParadeBase, 128, 0.40, 88, 0, 0.20, 2.0, matAsphalt);

  // Iconic terracotta-red rubberized horse-walking ring surrounding the emerald paddock lawn
  const walkRingGeo = new T.ShapeGeometry(makeStadiumShape(18.5, 16.5), 24);
  walkRingGeo.rotateX(-Math.PI / 2);
  const walkRing = new T.Mesh(walkRingGeo, matWalkRed);
  walkRing.position.set(1.2, 0.44, 4.4);
  gParadeBase.add(walkRing);

  // Bright emerald-green Parade Ring paddock lawn (57 m x 23 m stadium oval, OSM way/775262795)
  const paddockGeo = new T.ShapeGeometry(makeStadiumShape(17.5, 11.2), 24);
  paddockGeo.rotateX(-Math.PI / 2);
  const paddockLawn = new T.Mesh(paddockGeo, matTurf);
  paddockLawn.position.set(1.2, 0.48, 4.4);
  gParadeBase.add(paddockLawn);

  // Giant circular navy-blue & gold HKJC Emblem inlaid at dead center of the green Parade Ring grass!
  const prMedallion = new T.Mesh(new T.CircleGeometry(5.6, 32), matHkjcMedallion);
  prMedallion.rotation.x = -Math.PI / 2;
  prMedallion.position.set(1.2, 0.52, 4.4);
  gParadeBase.add(prMedallion);

  // NW Saddling Stalls Arcade (dark brown stone piers & stalls facing +Z into Parade Ring, Covered_Parade_Ring_2014.jpg)
  addBox(gParadeBase, 92, 5.2, 11.5, 0, 2.6, -22.5, matSaddleStone);
  addBox(gParadeBase, 94, 4.4, 10.5, 0, 7.4, -22.5, matConcLight);
  addBox(gParadeBase, 88, 2.2, 1.4, 0, 7.4, -17.0, matGlass);
  // Parade Ring Digital LED Tote Screen centered above the NW saddling stalls!
  addBox(gParadeBase, 26.5, 6.2, 2.2, 0, 8.6, -15.8, matConcMid);
  const prTote = new T.Mesh(new T.PlaneGeometry(24.0, 5.0), matToteScreen);
  prTote.position.set(0, 8.6, -14.65);
  gParadeBase.add(prTote);

  // Tiered Parade Ring Spectator Seating Stands flanking SE, SW & NE edges of the walking ring
  for (let s = 0; s < 5; s++) {
    addBox(gParadeBase, 86, 0.72, 1.9, 1.2, 0.8 + s * 0.72, 23.2 + s * 1.85, matConcLight);
    addBox(gParadeBase, 82, 0.34, 1.1, 1.2, 1.26 + s * 0.72, 23.2 + s * 1.85, matSeatBlue);
  }
  // Stepped SW & NE end viewing terraces with royal-blue tiered seating (matching Covered_Parade_Ring_2014.jpg!)
  for (let s = 0; s < 4; s++) {
    addBox(gParadeBase, 2.2, 0.72, 34, -38.5 - s * 2.1, 0.75 + s * 0.72, 4.4, matConcLight);
    addBox(gParadeBase, 1.2, 0.34, 31, -38.5 - s * 2.1, 1.20 + s * 0.72, 4.4, matSeatBlue);
    addBox(gParadeBase, 2.2, 0.72, 34, +40.5 + s * 2.1, 0.75 + s * 0.72, 4.4, matConcLight);
    addBox(gParadeBase, 1.2, 0.34, 31, +40.5 + s * 2.1, 1.20 + s * 0.72, 4.4, matSeatBlue);
  }

  // Distant ("map") simplified Parade Ring 5-bay roof & 6 leaning pylons ONLY when far === true!
  // (In mapExterior & viewer, close/shatin-racecourse-close.js replaces this with our Blender 5.2.6 LTS meshes!)
  if (far) {
    for (let b = 0; b < 5; b++) {
      const bx = -48.8 + b * 24.4;
      const shell = new T.Mesh(new T.CylinderGeometry(11.6, 11.6, 94, 10, 1, false, 0, Math.PI), matMembrane);
      shell.scale.set(1.0, 1.0, 0.28);
      shell.rotation.set(Math.PI / 2 - 0.17, 0, Math.PI / 2);
      shell.position.set(bx, 23.5, 0);
      gParadeBase.add(shell);
    }
    for (let p = 0; p < 6; p++) {
      const px = -61.0 + p * 24.4;
      const pylon = new T.Mesh(unitCyl, matCanopySteel);
      pylon.scale.set(0.62, 47.0, 0.62);
      pylon.position.set(px, 21.8, -52.5);
      pylon.rotation.x = -0.40;
      gParadeBase.add(pylon);
    }
  }

  // -------------------------------------------------------------------------
  // 8. WINNING POST ARCH & GIANT DIAMOND VISION INFIELD TOTE SCOREBOARDS
  //    Aligned cleanly to the Home Straight (+3.1 deg)
  // -------------------------------------------------------------------------
  // Primary 70.4 m Mitsubishi Diamond Vision Infield Scoreboard (world X=77.0, Z=126.5)
  const gDiamond = new T.Group();
  gDiamond.position.set(77.0, 0, 126.5);
  gDiamond.rotation.y = STRAIGHT_ROT;
  gScoreboards.add(gDiamond);

  if (far) {
    // Lightweight far silhouette; replaced identically by Blender makeShatinToteFrame in mapExterior & viewer
    addBox(gDiamond, 74.0, 10.0, 3.2, 0, 7.6, 0, matConcWhite);
    addBox(gDiamond, 68.0, 2.6, 2.2, 0, 1.3, 0, matConcMid);
  }
  // High-resolution 3-panel Diamond Vision LED screen (inset into Blender housing when !far)
  const dvScreen = new T.Mesh(new T.PlaneGeometry(61.0, 7.8), matToteScreen);
  dvScreen.position.set(0, 7.6, -1.24);
  dvScreen.rotation.y = Math.PI; // faces -Z toward Grandstand I!
  gDiamond.add(dvScreen);
  // Twin circular blue-and-gold HKJC Medallions on BOTH white front cheeks of Diamond Vision!
  for (const sx of [-33.9, +33.9]) {
    const med = new T.Mesh(new T.CircleGeometry(1.92, 24), matHkjcMedallion);
    med.position.set(sx, 7.8, -1.78);
    med.rotation.y = Math.PI;
    gDiamond.add(med);
  }

  // Secondary SW Infield Tote & Video Scoreboard (verified in Southeast_Panorama.JPG & JG_HKJC.JPG, X=-72, Z=134.5)
  const gSecBoard = new T.Group();
  gSecBoard.position.set(-72.0, 0, 134.5);
  gSecBoard.rotation.y = STRAIGHT_ROT;
  addBox(gSecBoard, 48.0, 8.6, 2.8, 0, 6.6, 0, matConcWhite);
  addBox(gSecBoard, 48.4, 0.55, 3.2, 0, 11.0, 0, matConcLight);
  for (let i = 0; i < 5; i++) addBox(gSecBoard, 1.3, 2.3, 2.0, -20 + i * 10, 1.15, 0, matConcMid);
  // Rear structural stiffener ribs & service catwalk (so SE view shows real steelwork, not blank box!)
  addBox(gSecBoard, 46.0, 0.24, 1.0, 0, 3.8, 1.85, matSteelGrey);
  addBox(gSecBoard, 46.0, 0.24, 1.0, 0, 7.6, 1.85, matSteelGrey);
  for (let i = 0; i < 7; i++) addBox(gSecBoard, 0.34, 8.2, 0.65, -21 + i * 7, 6.6, 1.65, matConcMid);
  const secScreen = new T.Mesh(new T.PlaneGeometry(43.5, 6.8), matToteScreen);
  secScreen.position.set(0, 6.7, -1.46);
  secScreen.rotation.y = Math.PI;
  gSecBoard.add(secScreen);
  gScoreboards.add(gSecBoard);

  // Winning Post Arch position along inner turf rail (world X=118.0, Z=84.5, aligned dead-on with Judges' Box!)
  const gWinPost = new T.Group();
  gWinPost.position.set(118.0, 0, 84.5);
  gWinPost.rotation.y = STRAIGHT_ROT;
  gScoreboards.add(gWinPost);
  if (far) {
    // Lightweight yellow arch silhouette for distant map; replaced by Blender makeShatinWinningArch in close-up!
    const farArch = new T.Mesh(new T.TorusGeometry(5.1, 0.55, 6, 16, Math.PI), matYellowArch);
    farArch.position.set(0, 1.5, 0);
    gWinPost.add(farArch);
    addBox(gWinPost, 0.4, 6.0, 0.4, 0, 3.0, 0, matYellowArch);
  }

  // -------------------------------------------------------------------------
  // 9. PERIMETER FLOODLIGHT MASTS (28 tall tapered white racing light poles)
  // -------------------------------------------------------------------------
  const floodCoords = [
    // Inner infield ring (visible in Overview_2009.jpg & Penfold_Park_Overview_2009.jpg)
    [-290, 148], [-210, 143], [-130, 138], [-25, 132], [128, 126], [195, 148],
    [244, 200], [244, 264], [195, 318], [110, 342], [20, 344], [-75, 346],
    [-175, 348], [-275, 348], [-350, 310], [-370, 240], [-348, 178],
    // Outer trackside perimeter ring (back straight & bends)
    [295, 105], [344, 225], [295, 355], [160, 412], [35, 415], [-95, 418],
    [-225, 421], [-355, 422], [-485, 355], [-508, 245], [-468, 135],
  ];
  const poleInst = new T.InstancedMesh(unitCyl, matConcWhite, floodCoords.length);
  const headInst = new T.InstancedMesh(unitBox, matSteelGrey, floodCoords.length);
  const nightLampInst = new T.InstancedMesh(unitBox, matGlowFlood, floodCoords.length);
  floodCoords.forEach(([fx, fz], i) => {
    const poleH = 34.0;
    const yaw = Math.atan2(220 - fz, -30 - fx);
    dummy.position.set(fx, poleH / 2, fz);
    dummy.scale.set(0.45, poleH, 0.45);
    dummy.rotation.set(0, 0, 0);
    dummy.updateMatrix();
    poleInst.setMatrixAt(i, dummy.matrix);

    dummy.position.set(fx, poleH + 0.8, fz);
    dummy.scale.set(5.4, 2.4, 0.9);
    dummy.rotation.set(0.22, yaw, 0);
    dummy.updateMatrix();
    headInst.setMatrixAt(i, dummy.matrix);

    dummy.position.set(fx, poleH + 0.7, fz);
    dummy.scale.set(5.0, 2.0, 1.05);
    dummy.rotation.set(0.22, yaw, 0);
    dummy.updateMatrix();
    nightLampInst.setMatrixAt(i, dummy.matrix);
  });
  poleInst.instanceMatrix.needsUpdate = true;
  headInst.instanceMatrix.needsUpdate = true;
  nightLampInst.instanceMatrix.needsUpdate = true;
  gFloods.add(poleInst, headInst);
  gNight.add(nightLampInst);

  // Warm interior glow bands for BOTH Grandstands I & II & Parade Ring in night racing view
  const gNightGs2 = new T.Group();
  gNightGs2.position.set(-48.0, 0, 0.0);
  gNightGs2.rotation.y = STRAIGHT_ROT;
  gNight.add(gNightGs2);
  for (let i = 0; i < 4; i++) {
    addBox(gNight, 226, 2.4, 0.4, 66.5, deckY[i] + 1.65, deckZ[i] - 0.35, matGlowWarm);
    addBox(gNightGs2, 232, 2.4, 0.4, -124.0, deckY[i] + 1.65, deckZ[i] + 0.65, matGlowWarm);
  }
  addBox(gNight, 118, 2.0, 0.4, 97.0, 14.2, -31.8, matGlowWarm);
  addBox(gNight, 118, 2.0, 0.4, 97.0, 18.6, -31.2, matGlowWarm);

  // -------------------------------------------------------------------------
  // 10. CLOSE-UP & VIEWER HYBRID ENHANCEMENTS (All 6 Blender 5.2.6 LTS Meshes + Fine Details)
  //     Identical mounting in mapExterior AND viewer; ZERO leakage into distant "map"!
  // -------------------------------------------------------------------------
  let closeHooks = null;
  if (!far && typeof window.buildShatinRacecourseClose === "function") {
    closeHooks = window.buildShatinRacecourseClose({
      T, root, hk, far, atlas, rand, STRAIGHT_ROT, PR_X, PR_Z,
      groups: { gGrandstands, gs1, gs2, gParade, gParadeBase, gScoreboards, gDiamond, gWinPost, gTracks, gPenfold, gNight },
      mats: {
        matConcWhite, matConcLight, matConcMid, matConcDark, matSaddleStone, matCanopyRoof, matCanopySteel,
        matMembrane, matGlass, matDarkGlass, matRailWhite, matSteelGrey, matPatrolGreen, matYellowArch,
        matHkjcNavy, matHkjcMedallion, matMainSign, matHkjcBanner, matToteScreen, matSeatBlue, matSeatYellow,
        matGazeboTile, matHedge, matBark, matFoliageLush, matGlowWarm,
      },
      helpers: { addBox, unitBox, unitCyl, lushCrownGeo, paintHkjcEmblem },
    });
  }

  // -------------------------------------------------------------------------
  // 11. DEDICATED VIEWER CAMERAS & NIGHT RACING SWITCH
  //     Helper maps survey (x_old, y, z_old, theta_old) into flipped landmark frame (heading +132.57 deg)
  // -------------------------------------------------------------------------
  const cam = (x, y, z, theta, rest) => ({
    target: [+(OX - x).toFixed(2), y, +(OZ - z).toFixed(2)],
    theta: +((((theta + Math.PI) % (Math.PI * 2)) + Math.PI * 3) % (Math.PI * 2) - Math.PI).toFixed(3),
    ...rest,
  });
  const views = {
    orbit: cam(-45, 14, 120, 0.42, {
      phi: 1.04,
      span: 330,
      frameWidth: 850,
      note: "沙田馬場 1:1 實距全景：第一及二座看台、馬匹亮相圈五跨斜拉天幕、雙跑道與彭福公園",
    }),
    grandstands: cam(-22, 15, 8, 0.34, {
      phi: 1.38,
      distance: 205,
      fieldOfView: 48,
      note: "第一及二座看台跑道立面：深青綠公眾平台、階梯藍黃看台、四層玻璃廂房與懸挑鋼桁架天幕",
    }),
    parade: cam(94, 10.5, -62, 1.48, {
      phi: 1.44,
      distance: 84,
      fieldOfView: 58,
      note: "馬匹亮相圈（2004）：步入五跨可開合 PTFE 弧形膜結構、六榀鋼桁架、橢圓草坪馬會徽號與裝鞍格",
    }),
    finish: cam(96, 6.5, 108, 2.74, {
      phi: 1.46,
      distance: 78,
      fieldOfView: 50,
      note: "終點柱黃色拱門、裁判箱與七十米彩色大螢幕（Diamond Vision）實景軸線",
    }),
    penfold: cam(-56, 9, 224, 0.46, {
      phi: 1.33,
      distance: 168,
      fieldOfView: 50,
      note: "跑道內圈彭福公園：南北湖泊、石岸林木、奧運五環雕塑、黃瓦雙涼亭與看台遠景",
    }),
    pylons: cam(-14, 16, -72, 3.66, {
      phi: 1.37,
      distance: 186,
      fieldOfView: 52,
      note: "大埔公路北側立面：六支 43.8 米斜拉雙塔柱、第二座看台圓窗走廊與港鐵馬場站天橋",
    }),
    roofs: cam(-55, 10, 125, 0.0, {
      phi: 0.14,
      span: 520,
      frameWidth: 940,
      note: "正上方鳥瞰對照地政總署 Z17／Z19 數碼正射影像",
    }),
    night: cam(62, 14, 34, 0.48, {
      phi: 1.33,
      distance: 188,
      fieldOfView: 50,
      exposure: 0.86,
      lightScale: [0.34, 0.36, 0.44],
      note: "沙田夜賽燈景：高杆泛光燈陣、彩色大螢幕、亮燈玻璃廂房與馬匹亮相圈透光天幕",
    }),
  };

  root.userData.detailViews = views;
  root.userData.setPreviewView = (id) => {
    const night = id === "night";
    gNight.visible = night;
    hk.strength.value = night ? 0.18 : 1.0;
    matToteScreen.emissiveIntensity = night ? 1.15 : 0.42;
    matMembrane.emissiveIntensity = night ? 0.42 : 0.07;
    closeHooks?.setNight?.(night);
  };

  hk.finish();
  return root;
};
