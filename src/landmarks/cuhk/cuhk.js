// CUHK Central Campus (University Mall, Library, Gate of Wisdom, Science Centre)
// & New Asia College Pavilion of Harmony (天人合一池), 1:1 OSM + LandsD Z20 coordinate frame.
// Origin: [114.20535, 22.42015], heading 0 (+X East, +Y Up, +Z South, -Z North).
// Map tiers ("map" & "mapExterior") stay flat at street level (0 m² > 20 m) with smooth dark
// alpha-feathered edges (zero slab side walls); standalone viewer models the real +22 m wooded hillside.
window.buildCUHK = function (detail) {
  const T = window.THREE;
  const root = new T.Group();
  root.name = "cuhk_campus";
  const far = detail === "map";
  const atlas = detail === "mapExterior";
  const onMap = far || atlas;
  const hk = window.makeHKFinishes(root, detail);
  const rand = hk.rng(19631017);

  // Offset from [114.20720, 22.42030] survey frame to [114.20535, 22.42015] origin
  const OX = 190.37, OZ = -16.59;
  const fx = x => x + OX;
  const fz = z => z + OZ;

  // Top-level semantic groups (scenery listed in landmark.json)
  const gTerrain = new T.Group(); gTerrain.name = "cuhk_terrain_and_paving";
  const gMall = new T.Group(); gMall.name = "cuhk_university_mall_buildings";
  const gForum = new T.Group(); gForum.name = "cuhk_forum_and_gate";
  const gHarmony = new T.Group(); gHarmony.name = "cuhk_pavilion_of_harmony";
  const gRidge = new T.Group(); gRidge.name = "cuhk_new_asia_ridge";
  const gTrees = new T.Group(); gTrees.name = "cuhk_trees_and_planting";
  const gNight = new T.Group(); gNight.name = "cuhk_night_lights";
  gNight.visible = false;
  root.add(gTerrain, gMall, gForum, gHarmony, gRidge, gTrees, gNight);

  const FORUM_Y = 1.10;
  const GATE_X = fx(-187.24), GATE_Z = fz(89.91);
  const LIB_X = fx(-233.34), LIB_Z = fz(89.51);
  const SCI_X = fx(81.32), SCI_Z = fz(87.2);
  const HARM_X = fx(280.69), HARM_Z = fz(-143.15);
  const HARM_Y = onMap ? 1.8 : 22.0;
  const HARM_ROT = -13.5 * Math.PI / 180;

  const gHarmLocal = new T.Group();
  gHarmLocal.name = "cuhk_harmony_terrace_local";
  gHarmLocal.position.set(HARM_X, HARM_Y, HARM_Z);
  gHarmLocal.rotation.y = HARM_ROT;
  gHarmony.add(gHarmLocal);

  function smoothstep(e0, e1, x) {
    const t = Math.max(0, Math.min(1, (x - e0) / (e1 - e0)));
    return t * t * (3 - 2 * t);
  }
  function boxBlend(x, z, cx, cz, hw, hd, margin) {
    const dx = Math.max(0, Math.abs(x - cx) - hw);
    const dz = Math.max(0, Math.abs(z - cz) - hd);
    return 1 - smoothstep(0, margin, Math.hypot(dx, dz));
  }

  // Winding Campus Circuit Road spline: runs flush at ground level west of Y.C. Liang Hall (270° 100% open!),
  // hugs low contour across 315° (open terraced roadway + rock-cut slope!), climbs past the exposed granite rock-cut embankment,
  // and connects continuously across New Asia College concourse right into Xuesi Hall (05.jpg! #22, #42!)
  const LOOP_ANCHORS = [
    [-112, 44.5, 0.16], [-102, 28.0, 0.22], [-98, 12.0, 0.32], [-92, -6.0, 1.15],
    [-76, -24.0, 2.20], [-44, -46.0, 2.50], [-10, -64.0, 8.20], [24, -80.0, 15.60],
    [56, -88.0, 21.40], [94, -90.0, 21.80], [136, -96.0, 21.80], [178, -108.0, 21.80],
    [218, -118.0, 21.80], [258, -121.5, 21.80],
  ];
  const LOOP_ROAD_PTS = [];
  for (let i = 0; i < LOOP_ANCHORS.length - 1; i++) {
    const p0 = LOOP_ANCHORS[Math.max(0, i - 1)];
    const p1 = LOOP_ANCHORS[i];
    const p2 = LOOP_ANCHORS[i + 1];
    const p3 = LOOP_ANCHORS[Math.min(LOOP_ANCHORS.length - 1, i + 2)];
    const steps = 4;
    for (let s = 0; s < steps; s++) {
      const t = s / steps, t2 = t * t, t3 = t2 * t;
      const cr = (a, b, c, d) => 0.5 * ((2 * b) + (-a + c) * t + (2 * a - 5 * b + 4 * c - d) * t2 + (-a + 3 * b - 3 * c + d) * t3);
      LOOP_ROAD_PTS.push([cr(p0[0], p1[0], p2[0], p3[0]), cr(p0[1], p1[1], p2[1], p3[1]), Math.max(0.14, cr(p0[2], p1[2], p2[2], p3[2]))]);
    }
  }
  LOOP_ROAD_PTS.push(LOOP_ANCHORS[LOOP_ANCHORS.length - 1]);

  function loopRoadInfo(x, z) {
    let bestD2 = Infinity, bestY = 0, bestSide = 0;
    for (let i = 0; i < LOOP_ROAD_PTS.length - 1; i++) {
      const [x0, z0, y0] = LOOP_ROAD_PTS[i], [x1, z1, y1] = LOOP_ROAD_PTS[i + 1];
      const dx = x1 - x0, dz = z1 - z0, l2 = dx * dx + dz * dz || 1;
      const u = Math.max(0, Math.min(1, ((x - x0) * dx + (z - z0) * dz) / l2));
      const px = x0 + dx * u, pz = z0 + dz * u;
      const d2 = (x - px) ** 2 + (z - pz) ** 2;
      if (d2 < bestD2) {
        bestD2 = d2;
        bestY = y0 + (y1 - y0) * u;
        const len = Math.sqrt(l2);
        bestSide = ((x - px) * (-dz) + (z - pz) * dx) / len; // >0 SE (campus side), <0 NW (outer retaining wall side)
      }
    }
    return { dist: Math.sqrt(bestD2), y: bestY, side: bestSide };
  }

  // Full hillside elevation in viewer with crisp level building pads, smooth loop-road shelf & flat NW retaining-wall apron (315° 3m clear! #22!);
  // strictly 0 on map ("map" & "mapExterior") per docs/architecture.md「地圖是平的」!
  function terrainYSurvey(x, z) {
    if (onMap || z >= 35) return 0.0;
    const riseNorth = smoothstep(35, -68, z);
    const eastRidge = 0.56 + 0.44 * smoothstep(-15, 110, x);
    const naWestPlateau = smoothstep(26, 48, x) * (1 - smoothstep(130, 165, x)) * smoothstep(-168, -158, z) * (1 - smoothstep(-105, -76, z));
    // Keep Harmony deck strictly south of the lower cliffside walkway (z_local = -4.56 -> z ≈ -147.6 + 0.233*(x-280.7))!
    const harmWalkZ = -146.2 + 0.233 * (x - 280.7);
    const harmonyDeck = smoothstep(200, 224, x) * (1 - smoothstep(296, 322, x)) * smoothstep(harmWalkZ - 2.0, harmWalkZ + 2.5, z) * (1 - smoothstep(-116, -86, z));
    const northCliffMask = x > 140 ? smoothstep(-168, -148.0, z) : smoothstep(-168, -156.0, z);
    // Keep outer cliff rising cleanly into dense cliff-foot forest (zero bare dark skirt in 05.jpg!)
    const westSkirt = smoothstep(diagMinX(z) + 1.5, diagMinX(z) + 12.0, x) * smoothstep(-286, -242, x);
    const eastSkirt = 1 - smoothstep(312, 328, x);
    let h = 22.0 * riseNorth * eastRidge * northCliffMask * westSkirt * eastSkirt;
    // Natural wooded mountain ridge rising directly behind & east of Sir Run Run Shaw Hall toward United/New Asia ridge (29.jpg mountain forest skyline! #39, #45!)
    const shawRidgeMask = smoothstep(-38, -16, x) * (1 - smoothstep(64, 96, x)) * smoothstep(-76, -46, z) * (1 - smoothstep(-10, -1, z));
    h = Math.max(h, 26.8 * shawRidgeMask * westSkirt * eastSkirt);
    const naPlateau = smoothstep(32, 62, x) * (1 - smoothstep(298, 322, x)) * smoothstep(-168, -148, z) * (1 - smoothstep(-105, -72, z));
    h = Math.max(h, 21.8 * Math.max(naPlateau, naWestPlateau) * northCliffMask * eastSkirt * westSkirt);
    if (harmonyDeck > 0.01) h = h * (1 - harmonyDeck) + 21.85 * harmonyDeck;

    // Smooth graded bench carved along the winding Campus Circuit Road (flush at y=0 past Y.C. Liang Hall for 270°,
    // clean level bench under road & Terrace 1 at 315° so ZERO terrain bulges over Terrace 1 face, and natural wooded hillside outside the climbing road north of z=-54! #22, #38, #42!)
    if (x > -118 && x < 268 && z > -134 && z < 48) {
      const ri = loopRoadInfo(x, z);
      if (z > 2 && ri.side < 5.5 && x < -84) {
        // Keep ground cleanly flat around ground-level road west of Y.C. Liang Hall -> ZERO dirt mound in 270°!
        h = 0.0;
      } else {
        if (ri.dist < 13.5 && ri.side >= 3.0) {
          const rw = 1 - smoothstep(8.2, 13.5, ri.dist);
          h = h * (1 - rw) + Math.max(0.0, ri.y - 0.16) * rw;
        }
        if (ri.side < 3.0 && z > -58 && z < 34) {
          const dropOut = smoothstep(3.0, 1.0, ri.side) * smoothstep(-58, -50, z);
          h *= (1 - dropOut);
        }
      }
    }

    // Level architectural building pads so the hillside NEVER cuts through any facade or window (Finding #22!)
    const pads = [
      // [cx, cz, halfW, halfD, margin, targetY]
      [-4.2, 20.5, 29.0, 19.0, 6.0, 0.48],    // Sir Run Run Shaw Hall + solidly grounded forecourt (3 low steps above plaza, zero black void! 29.jpg #44!)
      [-67.5, 25.2, 18.0, 18.0, 8.0, 1.8],    // Y.C. Liang Hall
      [207.6, 28.0, 21.0, 40.0, 10.0, 1.2],   // Mong Man Wai Building (eliminates 90° window clip!)
      [123.7, -0.5, 52.0, 12.5, 9.0, 8.4],    // Mei Yun Tang terraced dorm
      [207.4, -70.5, 27.5, 23.0, 9.0, 17.5],  // Staff Student Centre
      [83.0, -109.4, 34.0, 16.0, 8.0, 21.8],  // Cheng Ming Building + forecourt avenue
      [138.3, -127.8, 20.0, 20.0, 8.0, 21.8], // Ch'ien Mu Library
      [81.6, -150.5, 36.0, 11.5, 6.0, 21.8],  // Humanities Building (clears north cliff edge cleanly!)
      [242.0, -128.0, 36.0, 20.0, 7.5, 21.8], // Xuesi Hall + full flat parking terrace & driveway (zero grass clip! 32.jpg!)
      [282.0, -110.5, 36.0, 22.0, 7.5, 19.6], // Chih Hsing Hall + WIDE clear level forecourt pad for accessible ramp (33.jpg!)
    ];
    for (const [cx, cz, hw, hd, m, ty] of pads) {
      const w = boxBlend(x, z, cx, cz, hw, hd, m);
      if (w > 0.001) h = h * (1 - w) + ty * w;
    }
    // Crisp cliff drop directly north of Pavilion of Harmony infinity weir wall so green slope NEVER clips lower cliff walkway or east pool corner (18.jpg, 13.jpg, 21.jpg!)
    const inHarmCliffX = smoothstep(262, 270, x) * (1 - smoothstep(310, 322, x));
    if (inHarmCliffX > 0.001 && z < harmWalkZ + 1.4) {
      const dropW = inHarmCliffX * smoothstep(harmWalkZ + 1.4, harmWalkZ - 0.8, z);
      const targetCliffY = Math.min(h, 19.2 * smoothstep(-171, harmWalkZ - 0.6, z));
      h = h * (1 - dropW) + targetCliffY * dropW;
    }
    return Math.max(0.0, h);
  }

  // Geometry helpers shared across distant & close tiers
  const boxCache = new Map();
  function boxGeo(w, h, d) {
    const k = `${w.toFixed(2)},${h.toFixed(2)},${d.toFixed(2)}`;
    if (!boxCache.has(k)) boxCache.set(k, new T.BoxGeometry(w, h, d));
    return boxCache.get(k);
  }
  function addBox(parent, w, h, d, x, y, z, mat, ry = 0) {
    const m = new T.Mesh(boxGeo(w, h, d), mat);
    m.position.set(x, y, z);
    if (ry) m.rotation.y = ry;
    parent.add(m);
    return m;
  }
  function polyExtrude(pts, height, holes = []) {
    const shape = new T.Shape();
    pts.forEach(([x, z], i) => {
      if (i === 0) shape.moveTo(x, -z);
      else shape.lineTo(x, -z);
    });
    shape.closePath();
    for (const hPts of holes) {
      const hole = new T.Path();
      hPts.forEach(([x, z], i) => {
        if (i === 0) hole.moveTo(x, -z);
        else hole.lineTo(x, -z);
      });
      hole.closePath();
      shape.holes.push(hole);
    }
    const geo = new T.ExtrudeGeometry(shape, { depth: height, bevelEnabled: false });
    geo.rotateX(-Math.PI / 2);
    return geo;
  }
  function addPoly(parent, pts, baseY, height, mat, holes = []) {
    const m = new T.Mesh(polyExtrude(pts, height, holes), mat);
    m.position.y = baseY;
    parent.add(m);
    return m;
  }

  function diagMinX(sz) {
    const base = -110 + smoothstep(42, -156, sz) * 138 + smoothstep(-46, -148, sz) * 20;
    const roadBulge = -6 * smoothstep(32, 18, sz) * (1 - smoothstep(-36, -52, sz));
    return base + roadBulge;
  }
  function inCampusMask(sx, sz) {
    if (sz >= 32 && sz <= 146 && sx >= -292 && sx <= 206) {
      if (sx < -244 && sz > 122) return false;
      return true;
    }
    if (sz > 146 && sz <= 168 && sx >= -236 && sx <= -166) return true;
    if (sz > 146 && sz <= 186 && sx >= -106 && sx <= -68) return true;
    if (sz > 146 && sz <= 202 && sx >= -66 && sx <= 44) return true;
    if (sz > 146 && sz <= 152 && sx >= 146 && sx <= 180) return true;
    if (sz >= -174 && sz <= 46 && sx >= diagMinX(sz) && sx <= 334) {
      if (sx > 266 && sz > -14) return false;
      return true;
    }
    return false;
  }

  // -------------------------------------------------------------------------
  // DISTANT MAP MODEL ("map"): lightweight, flat at y = 0, ZERO skyscraper glass,
  // smooth dark alpha-feathered perimeter (zero slab edges), official HK_PROPS
  // -------------------------------------------------------------------------
  if (far) {
    buildDistant();
  } else if (typeof window.buildCUHKClose === "function") {
    var closeHooks = window.buildCUHKClose({
      T, root, hk, far, atlas, onMap, fx, fz, OX, OZ, rand,
      groups: { gTerrain, gMall, gForum, gHarmony, gHarmLocal, gRidge, gTrees, gNight },
      constants: { FORUM_Y, GATE_X, GATE_Z, LIB_X, LIB_Z, SCI_X, SCI_Z, HARM_X, HARM_Z, HARM_Y, HARM_ROT },
      helpers: { smoothstep, boxBlend, terrainYSurvey, boxGeo, addBox, polyExtrude, addPoly, diagMinX, inCampusMask, LOOP_ROAD_PTS, loopRoadInfo },
    });
  }

  function buildDistant() {
    const texConc = hk.canvas(256, 256, (c, w, h) => {
      c.fillStyle = "#bcbab2"; c.fillRect(0, 0, w, h);
      for (let x = 0; x < w; x += 8) {
        c.fillStyle = x % 16 === 0 ? "rgba(60,64,66,0.09)" : "rgba(255,255,250,0.05)";
        c.fillRect(x, 0, 3, h);
      }
      for (let y = 0; y < h; y += 64) {
        c.fillStyle = "rgba(45,48,50,0.16)"; c.fillRect(0, y, w, 3);
      }
    });
    texConc.wrapS = texConc.wrapT = T.RepeatWrapping; texConc.repeat.set(3, 2);

    const texWinBand = hk.canvas(512, 128, (c, w, h) => {
      c.fillStyle = "#a3a7aa"; c.fillRect(0, 0, w, h);
      c.fillStyle = "#243139"; c.fillRect(0, 30, w, 64);
      c.fillStyle = "#525e66";
      for (let x = 0; x < w; x += 32) {
        c.fillRect(x, 30, 5, 64);
        c.fillStyle = (x / 32) % 3 === 0 ? "rgba(170,180,176,0.24)" : "rgba(110,126,134,0.14)";
        c.fillRect(x + 6, 34, 24, 28);
        c.fillStyle = "#525e66";
      }
      c.fillStyle = "#c8c7bf"; c.fillRect(0, 0, w, 28); c.fillRect(0, 96, w, 32);
    });
    texWinBand.wrapS = texWinBand.wrapT = T.RepeatWrapping; texWinBand.repeat.set(4, 1);

    const texMallFar = hk.canvas(512, 256, (c, w, h) => {
      // Warm weathered medium-grey washed-aggregate granite + subtle ivory 回字紋 meander border (matches 06.jpg & 11.jpg!)
      c.fillStyle = "#6f6e68"; c.fillRect(0, 0, w, h);
      c.strokeStyle = "#595853"; c.lineWidth = 2;
      for (let x = 0; x <= w; x += 32) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, h); c.stroke(); }
      for (let y = 0; y <= h; y += 32) { c.beginPath(); c.moveTo(0, y); c.lineTo(w, y); c.stroke(); }
      c.fillStyle = "#b8b6ad";
      c.fillRect(0, 20, w, 24); c.fillRect(0, h - 44, w, 24); c.fillRect(0, 44, 18, h - 88);
      c.strokeStyle = "#6f6e68"; c.lineWidth = 3;
      for (let x = 4; x < w; x += 22) { c.strokeRect(x, 23, 16, 18); c.strokeRect(x, h - 41, 16, 18); }
    });
    texMallFar.wrapS = texMallFar.wrapT = T.RepeatWrapping; texMallFar.repeat.set(11, 1);

    const texCrestFar = hk.canvas(256, 256, (c, w, h) => {
      c.clearRect(0, 0, w, h);
      c.fillStyle = "#e0b538"; c.fillRect(64, 28, 64, 152);
      c.fillStyle = "#52257c"; c.fillRect(128, 28, 64, 152);
      c.fillStyle = "#e0b94c"; c.fillRect(36, 192, 184, 34);
    });

    const mConc = new T.MeshStandardMaterial({ map: texConc, color: "#c4c3bb", roughness: 0.86, metalness: 0.03 });
    const mWhite = new T.MeshStandardMaterial({ map: texConc, color: "#dad9d2", roughness: 0.85, metalness: 0.02 });
    const mCool = new T.MeshStandardMaterial({ map: texConc, color: "#a8aeb3", roughness: 0.86, metalness: 0.04 });
    const mWin = new T.MeshStandardMaterial({ map: texWinBand, color: "#c4c6c2", roughness: 0.72, metalness: 0.08 });
    const mCream = new T.MeshStandardMaterial({ map: texConc, color: "#d5cfc0", roughness: 0.86, metalness: 0.02 });
    const mDark = new T.MeshStandardMaterial({ color: "#4e5459", roughness: 0.88, metalness: 0.06 });
    const mRoof = new T.MeshStandardMaterial({ color: "#8d8f89", roughness: 0.90, metalness: 0.02 });
    const mGranite = new T.MeshStandardMaterial({ color: "#96958e", roughness: 0.84, metalness: 0.03 });
    const mSlate = new T.MeshStandardMaterial({ color: "#32383e", roughness: 0.66, metalness: 0.08 });
    const mBronze = new T.MeshStandardMaterial({ color: "#463a2f", roughness: 0.48, metalness: 0.40 });
    // Pure tinted mountain-campus glass (ZERO hk.glass skyscraper map!)
    const mGlass = new T.MeshStandardMaterial({ color: "#2d444e", roughness: 0.16, metalness: 0.22 });
    const mCanopy = new T.MeshStandardMaterial({ color: "#79b0a6", roughness: 0.14, metalness: 0.12, transparent: true, opacity: 0.60 });
    const mWater = new T.MeshStandardMaterial({ color: "#14242b", roughness: 0.08, metalness: 0.34 });
    const mMall = new T.MeshStandardMaterial({ map: texMallFar, roughness: 0.88, metalness: 0.02 });
    const mGrass = new T.MeshStandardMaterial({ color: "#2d4525", roughness: 0.95, metalness: 0.0 });
    const mRoad = new T.MeshStandardMaterial({ color: "#34383c", roughness: 0.94, metalness: 0.0 });
    const mCrest = new T.MeshStandardMaterial({ map: texCrestFar, roughness: 0.62, metalness: 0.06, transparent: true, alphaTest: 0.15 });

    // Rich feathered wooded campus ground & New Asia plateau apron blending smoothly into dark basemap (ZERO slab walls, 0 m² > 20 m!)
    // Grounds ALL New Asia buildings solidly onto verdant campus terrace so nothing looks floating in map.png (findings[24]!)
    const apronTex = hk.canvas(512, 256, (c, w, h) => {
      c.clearRect(0, 0, w, h);
      const pts = [
        [0.05, 0.57], [0.22, 0.55], [0.43, 0.06], [0.95, 0.06],
        [0.95, 0.48], [0.80, 0.57], [0.80, 0.89], [0.55, 0.94],
        [0.07, 0.89],
      ];
      c.save();
      c.filter = "blur(20px)";
      c.fillStyle = "rgba(22,46,28,0.88)";
      c.beginPath();
      pts.forEach(([u, v], i) => (i ? c.lineTo(u * w, v * h) : c.moveTo(u * w, v * h)));
      c.closePath();
      c.fill();
      c.restore();
      // Subtle lush inner hillside & New Asia concourse ground anchoring every building
      c.save();
      c.filter = "blur(10px)";
      c.fillStyle = "rgba(32,58,34,0.82)";
      c.beginPath();
      c.moveTo(w * 0.46, h * 0.10); c.lineTo(w * 0.92, h * 0.10);
      c.lineTo(w * 0.90, h * 0.44); c.lineTo(w * 0.36, h * 0.52);
      c.closePath(); c.fill();
      c.fillStyle = "rgba(44,48,50,0.68)";
      c.fillRect(w * 0.08, h * 0.60, w * 0.69, h * 0.22);
      c.restore();
    });
    const apronMat = new T.MeshStandardMaterial({
      map: apronTex, transparent: true, depthWrite: false, roughness: 0.96, metalness: 0.0,
    });
    const apron = new T.Mesh(new T.PlaneGeometry(668, 396).rotateX(-Math.PI / 2), apronMat);
    apron.position.set(fx(22), 0.015, fz(8));
    gTerrain.add(apron);

    // Flush New Asia granite concourse plazas on distant map grounding Cheng Ming, Ch'ien Mu, Xuesi & Chih Hsing (0 m² > 20 m!)
    const naFar1 = new T.Mesh(new T.PlaneGeometry(124, 38).rotateX(-Math.PI / 2), mGranite);
    naFar1.position.set(fx(114), 0.04, fz(-126)); gTerrain.add(naFar1);
    const naFar2 = new T.Mesh(new T.PlaneGeometry(108, 28).rotateX(-Math.PI / 2), mGranite);
    naFar2.position.set(fx(246), 0.04, fz(-126)); gTerrain.add(naFar2);

    // Flush ground planes on distant map (ZERO vertical slab side walls!)
    const mallStrip = new T.Mesh(new T.PlaneGeometry(230, 22.8).rotateX(-Math.PI / 2), mMall);
    mallStrip.position.set(fx(-50.5), 0.06, fz(88.4));
    gTerrain.add(mallStrip);
    const grassN = new T.Mesh(new T.PlaneGeometry(212, 4.6).rotateX(-Math.PI / 2), mGrass);
    grassN.position.set(fx(-55), 0.04, fz(74.8)); gTerrain.add(grassN);
    const grassS = new T.Mesh(new T.PlaneGeometry(212, 4.6).rotateX(-Math.PI / 2), mGrass);
    grassS.position.set(fx(-55), 0.04, fz(102.0)); gTerrain.add(grassS);
    const forumDeck = new T.Mesh(new T.PlaneGeometry(58, 56).rotateX(-Math.PI / 2), mGranite);
    forumDeck.position.set(fx(-195), 0.07, fz(92)); gTerrain.add(forumDeck);
    const roadFar = new T.Mesh(new T.PlaneGeometry(410, 7.2).rotateX(-Math.PI / 2), mRoad);
    roadFar.position.set(fx(-28), 0.04, fz(44.5)); gTerrain.add(roadFar);

    // Compact Forum podium & Gate of Wisdom (far silhouette)
    addBox(gForum, 13.8, 0.56, 13.0, GATE_X, 0.32, GATE_Z, mGranite);
    const pTop = 0.60;
    addBox(gForum, 1.4, 2.5, 1.5, GATE_X, pTop + 1.25, GATE_Z - 1.98, mBronze);
    addBox(gForum, 1.4, 2.5, 1.3, GATE_X, pTop + 1.25, GATE_Z + 1.90, mBronze);
    addBox(gForum, 1.35, 1.18, 5.4, GATE_X, pTop + 3.28, GATE_Z - 0.18, mBronze);
    addBox(gForum, 37, 2.1, 2.2, fx(-185.75), 1.08, fz(65.2), mConc);
    addBox(gForum, 10.8, 0.08, 7.8, fx(-198.95), 0.09, fz(70.75), mWater);
    addBox(gForum, 11.4, 0.08, 7.6, fx(-172.72), 0.09, fz(70.64), mWater);

    // University Library (linear grey roof skylight ridges matching 05.jpg!) + Tin Ka Ping + Li Dak Sum
    addBox(gMall, 39.2, 7.2, 34.4, LIB_X - 1.6, 3.6, LIB_Z, mConc);
    addBox(gMall, 43.2, 3.8, 36.4, LIB_X, 9.1, LIB_Z, mWhite);
    addBox(gMall, 45.6, 11.0, 39.4, LIB_X, 16.3, LIB_Z, mConc);
    for (let sx = -12; sx <= 12; sx += 8) addBox(gMall, 2.6, 0.85, 24.0, LIB_X + sx, 22.2, LIB_Z, mCool);
    addBox(gMall, 32.0, 42.2, 35.8, fx(-270.68), 21.1, fz(89.66), mCool);
    addBox(gMall, 32.6, 7.0, 30.8, fx(-270.68), 38.6, fz(89.66), mWhite);
    addBox(gMall, 72.2, 17.5, 17.6, fx(-250.3), 8.75, fz(62.8), mGlass);

    // Flanking University Mall buildings
    addBox(gMall, 24.8, 15.2, 21.8, fx(-145.16), 7.6, fz(62.67), mConc);
    // Pi Ch'iu: low west single-storey wing + 3-storey central block + higher east stair block (35.jpg!)
    addBox(gMall, 24.0, 4.6, 17.5, fx(-119.5), 2.3, fz(61.5), mCool);
    addBox(gMall, 64.0, 14.5, 19.8, fx(-75.5), 7.25, fz(60.79), mWin);
    addBox(gMall, 14.0, 17.2, 20.4, fx(-37.0), 8.6, fz(60.79), mCool);
    addBox(gMall, 48.0, 14.5, 14.0, fx(-196.43), 7.25, fz(140.5), mWin);
    addBox(gMall, 28.0, 13.0, 18.0, fx(-206.0), 6.5, fz(152.0), mCool);
    addBox(gMall, 16.8, 10.2, 15.6, fx(-229.01), 5.1, fz(137.35), mConc);
    addPoly(gMall, [[fx(-164.7), fz(106.7)], [fx(-114.4), fz(106.7)], [fx(-114.4), fz(138.8)], [fx(-164.7), fz(138.8)]], 0, 12.2, mConc,
      [[[fx(-153.3), fz(114.9)], [fx(-133.1), fz(114.9)], [fx(-133.1), fz(128.5)], [fx(-153.3), fz(128.5)]]]);
    addBox(gMall, 18.2, 0.14, 11.6, fx(-143.2), 0.14, fz(121.7), mWater);
    addBox(gMall, 21.6, 12.6, 33.4, fx(-103.8), 6.3, fz(120.9), mConc);
    const artSkylight = new T.Mesh(new T.ConeGeometry(5.85, 2.2, 8), mGlass);
    artSkylight.position.set(fx(-103.8), 14.3, fz(117.5)); gMall.add(artSkylight);
    addBox(gMall, 18.0, 12.6, 26.0, fx(-84.0), 6.3, fz(124.2), mCool);
    const artDrum = new T.Mesh(new T.CylinderGeometry(8.8, 8.8, 12.5, 12, 1, false, Math.PI * 0.5, Math.PI), mGlass);
    artDrum.position.set(fx(-84.0), 6.25, fz(113.0)); gMall.add(artDrum);
    addBox(gMall, 25.0, 13.8, 44.0, fx(-87.2), 6.9, fz(159.5), mWin);
    addPoly(gMall, [[fx(-61.0), fz(125.0)], [fx(8.5), fz(122.0)], [fx(9.5), fz(189.0)], [fx(-58.5), fz(189.0)]], 0, 18.5, mWhite,
      [[[fx(-46.2), fz(145.4)], [fx(-8.4), fz(145.4)], [fx(-8.4), fz(167.5)], [fx(-46.2), fz(167.5)]]]);

    // Science Centre + Twin Labs + BMS
    addBox(gMall, 10.6, 7.6, 14.8, fx(81.5), 3.8, SCI_Z, mDark);
    addBox(gMall, 20.4, 1.2, 23.6, fx(73.4), 8.2, SCI_Z, mConc);
    addBox(gMall, 2.0, 7.4, 23.6, fx(64.0), 12.2, SCI_Z, mConc);
    const cp = new T.Mesh(new T.PlaneGeometry(7.2, 7.2), mCrest);
    cp.position.set(fx(62.95), 12.55, SCI_Z); cp.rotation.y = -Math.PI / 2; gMall.add(cp);
    const fanFar = new T.Mesh(new T.CylinderGeometry(15.6, 12.6, 6.0, 12), mConc);
    fanFar.position.set(SCI_X, 14.4, SCI_Z); gMall.add(fanFar);
    for (const [wx, wz, ww, wd] of [[90.34, 62.41, 115.2, 20.0], [88.67, 112.84, 114.8, 22.8]]) {
      addBox(gMall, ww, 14.4, wd, fx(wx), 7.2, fz(wz), mWin);
      addBox(gMall, ww + 1.8, 3.0, wd + 2.0, fx(wx), 15.6, fz(wz), mDark);
    }
    addBox(gMall, 72.0, 24.5, 20.8, fx(164.3), 12.25, fz(90.13), mWin);
    addBox(gMall, 17.0, 15.0, 39.0, fx(163.9), 7.5, fz(125.6), mWin);

    // Pavilion of Harmony on low flat-map plinth (HARM_Y = 1.8 m -> 0 m² > 20 m!)
    addBox(gHarmLocal, 21.2, 1.8, 12.6, -0.8, -0.9, 2.2, mDark);
    addBox(gHarmLocal, 19.6, 0.35, 10.2, -0.8, -0.18, 1.4, mSlate);
    addBox(gHarmLocal, 15.2, 0.08, 6.8, 0.8, 0.02, 0.1, mWater);
    const pavFar = addBox(gHarmLocal, 3.2, 0.18, 11.4, -7.8, 3.12, 0.4, mCanopy);
    pavFar.rotation.z = 0.27;

    // New Asia buildings grounded cleanly at y = 0 on flat map (Xuesi = 6-storey 20.2 m, light-grey sculptural Water Tower!)
    addPoly(gRidge, [[fx(221.9), fz(-148.0)], [fx(271.4), fz(-142.8)], [fx(271.4), fz(-128.1)], [fx(222.5), fz(-133.5)]], 0, 20.2, mCream);
    addPoly(gRidge, [[fx(282.8), fz(-131.6)], [fx(319.6), fz(-131.6)], [fx(319.6), fz(-91.3)], [fx(282.8), fz(-91.3)]], 0, 14.2, mCream,
      [[[fx(293.0), fz(-120.5)], [fx(309.5), fz(-120.5)], [fx(309.5), fz(-102.5)], [fx(293.0), fz(-102.5)]]]);
    addBox(gRidge, 4.4, 23.5, 4.0, fx(148.0), 11.75, fz(-44.8), mDark);
    addBox(gRidge, 11.4, 5.8, 4.8, fx(148.0), 24.4, fz(-44.8), mCool);
    addBox(gRidge, 4.8, 5.8, 10.6, fx(148.0), 24.4, fz(-44.8), mCool);
    const ridgeFar = [
      [138.3, -127.8, 31.6, 31.0, 14.5, mConc], [83.0, -109.4, 53.0, 14.0, 13.5, mWhite],
      [81.6, -152.1, 69.0, 20.5, 14.5, mCream], [207.4, -70.5, 48.0, 40.0, 12.0, mCool],
      [-4.2, 16.8, 52.0, 38.0, 16.8, mWhite], [-67.5, 25.2, 28.0, 30.0, 14.5, mCool],
      [207.6, 28.0, 32.0, 74.0, 26.0, mWin], [123.7, -0.5, 96.0, 18.0, 16.5, mCream],
    ];
    for (const [bx, bz, bw, bd, bh, m] of ridgeFar) {
      addBox(gRidge, bw, bh, bd, fx(bx), bh / 2, fz(bz), m);
      addBox(gRidge, bw + 0.4, 0.4, bd + 0.4, fx(bx), bh + 0.2, fz(bz), mRoof);
    }

    // Official HK_PROPS.tree & HK_PROPS.topiary distant versions
    const P = window.HK_PROPS;
    const farBanyans = [
      [HARM_X + 1.15, HARM_Y, HARM_Z + 2.05, 9.2, 12.5, 11],
      [fx(264), 0, fz(-151), 11.5, 14.5, 22],
      [fx(298), 0, fz(-148), 11.0, 14.0, 33],
      [fx(35), 0, fz(74.8), 11.5, 14.0, 44],
      [fx(35), 0, fz(102.2), 11.5, 14.0, 55],
      [fx(-92), 0, fz(102.2), 11.0, 13.5, 66],
    ];
    for (const [x, y, z, h, sp, s] of farBanyans) {
      const b = P.tree({ species: "banyan", height: h, spread: sp, aerialRoots: 0.7, seed: s }, detail);
      b.position.set(x, y, z); gTrees.add(b);
    }
    const mallTopiary = [-150, -124, -98, -68, -40, -12, 14, 48];
    mallTopiary.forEach((mx, i) => {
      for (const [mz, off] of [[74.8, 0], [102.2, 20]]) {
        const t = P.topiary({ form: "tree", height: 9.2 + (i % 3) * 0.8, spread: 8.4, seed: 100 + i + off }, detail);
        t.position.set(fx(mx), 0.06, fz(mz)); gTrees.add(t);
      }
    });
    // Dense distant wooded canopy framing New Asia slope & connecting campus on map.png (grounds every New Asia building!)
    const ridgeFarTrees = [
      [-40, -18], [0, -34], [40, -52], [82, -62], [122, -68], [164, -72], [206, -104],
      [42, -96], [108, -96], [174, -122], [202, -148], [262, -102], [268, -68],
      [172, -32], [100, -28], [32, 14], [-34, 24], [244, -22], [312, -142], [286, -80],
    ];
    ridgeFarTrees.forEach(([tx, tz], i) => {
      const t = P.topiary({ form: "tree", height: 11.0 + (i % 3) * 1.4, spread: 13.5, seed: 300 + i }, detail);
      t.position.set(fx(tx), 0.04, fz(tz)); gTrees.add(t);
    });
  }

  // -------------------------------------------------------------------------
  // DEDICATED VIEWER CAMERAS & NIGHT LIGHTING SWITCH
  // -------------------------------------------------------------------------
  const views = {
    orbit: {
      target: [fx(30), 12, fz(-14)],
      theta: -0.50,
      phi: 1.02,
      span: 295,
      frameWidth: 630,
      note: "中央校園百萬大道與新亞書院山脊天人合一池 1:1 實距佈局",
    },
    harmony: {
      target: [fx(279.0), 23.4, fz(-142.8)],
      theta: 1.72,
      phi: 1.49,
      distance: 11.8,
      fieldOfView: 52,
      note: "新亞書院合一亭（陳惠基 2003）· 無邊際黑板岩鏡池、池心老榕與斜頂玻璃鋼架亭",
    },
    mall: {
      target: [fx(-32), 7.5, fz(88.4)],
      theta: -1.55,
      phi: 1.47,
      distance: 144,
      fieldOfView: 44,
      note: "百萬大道（林蔭大道）· 深炭灰洗石米回字紋鋪地貫通大學圖書館、仲門與科學館",
    },
    gate: {
      target: [fx(-188.5), 5.4, fz(89.9)],
      theta: 1.46,
      phi: 1.46,
      distance: 23.5,
      fieldOfView: 50,
      note: "烽火台與朱銘青銅雕塑《仲門》（Gate of Wisdom，1986／1987）",
    },
    library: {
      target: [fx(-226.0), 13.0, fz(89.5)],
      theta: 1.34,
      phi: 1.40,
      distance: 66.0,
      fieldOfView: 48,
      note: "大學圖書館（司徒惠 1972）· 24道鋸齒折板遮陽翼、正V人字紋斜腹與透明玻璃擴建翼",
    },
    science: {
      target: [fx(76.5), 10.6, fz(87.2)],
      theta: -1.52,
      phi: 1.44,
      distance: 48.0,
      fieldOfView: 50,
      note: "科學館（司徒惠 1972）· 懸挑校徽門橋、雙螺旋梯、上翹弧簷與折板扇形講堂屋頂",
    },
    roofs: {
      target: [fx(18), 10, fz(0)],
      theta: 0.0,
      phi: 0.20,
      span: 390,
      frameWidth: 640,
      note: "正上方鳥瞰對照地政總署 Z20 正射影像：百萬大道軸線與新亞書院山脊",
    },
    night: {
      target: [fx(-194.0), 9.0, fz(89.5)],
      theta: 1.24,
      phi: 1.43,
      distance: 45.0,
      fieldOfView: 50,
      exposure: 0.80,
      lightScale: [0.34, 0.36, 0.42],
      note: "大學圖書館、透明玻璃球路燈與仲門夜景示意",
    },
  };

  root.userData.detailViews = views;
  root.userData.setPreviewView = (id) => {
    const night = id === "night";
    gNight.visible = night;
    hk.strength.value = night ? 0.16 : 1.0;
    closeHooks?.setNight?.(night);
  };

  hk.finish();
  return root;
};
