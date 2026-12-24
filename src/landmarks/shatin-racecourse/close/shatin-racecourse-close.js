// Close-up & viewer architectural details + all 6 Blender 5.2.6 LTS sculpted meshes
// + HK_PROPS.garden, HK_PROPS.roadside & HK_PROPS.street integration for Sha Tin Racecourse.
// Loaded on demand only for mapExterior and viewer (never downloaded or invoked for distant "map").
window.buildShatinRacecourseClose = function (ctx) {
  const { T, hk, rand, STRAIGHT_ROT, detail, turfLoop, awtLoop, treeSpecs, pathMeshes, prDeck, screens, asphaltMeshes, groups, mats, helpers } = ctx;
  const { gGrandstands, gs1, gs2, gParadeBase, gScoreboards, gDiamond, gWinPost, gTracks, gChute, gPenfold } = groups;
  const {
    matConcWhite, matConcLight, matConcMid, matConcDark, matSaddleStone, matStoneBank, matCanopyRoof,
    matCanopySoffit, matCanopySteel, matConcourseRoof, matMembrane, matGlass, matDarkGlass, matParadeGlass,
    matInteriorCeil, matInteriorWall, matAWT, matRailWhite, matSteelGrey, matPatrolGreen,
    matYellowArch, matHkjcNavy, matHkjcMedallion, matHkjcBanner, matSeatBlue, matSeatTaupe,
    matSeatYellow, matGazeboTile, matHedge,
  } = mats;
  const { addBox, unitBox, unitCyl, paintHkjcEmblem } = helpers;

  const dummy = new T.Object3D();
  const P = window.HK_PROPS;
  const street = P.street({ hk, detail });
  const matStainless = street.steel(new T.MeshStandardMaterial({ color: "#c2cccf", roughness: 0.24, metalness: 0.78 }), {
    tint: [0.72, 0.75, 0.78], blur: 0.10, wave: 0.02, grain: 0.35, key: "shatin-rail-v2",
  });
  const roadGs = P.roadside({ hk, group: gGrandstands, seed: "shatin-grandstands" });
  const roadPark = P.roadside({ hk, group: gPenfold, seed: "shatin-penfold-paths" });

  // Upgrade concourse tarmac, Parade Ring granite deck & Penfold Park brick footpaths with metric shaders
  const matWornAsphalt = roadGs.asphalt({ along: "x", tone: 0.94, lane: 3.6 });
  for (const m of asphaltMeshes) m.material = matWornAsphalt;
  if (prDeck) prDeck.material = street.paving("#a4a8a4", [0.85, 0.75], 1);
  const matParkBricks = roadPark.bricks({ from: [0.36, 0.28, 0.24], to: [0.24, 0.19, 0.16], size: [0.22, 0.11] });
  for (const m of pathMeshes) m.material = matParkBricks;

  // Tactile raked-sand bumpMap on the All-Weather Dirt Track (16.jpg, F18!)
  const texDirtBump = hk.canvas(512, 512, (c, w, h) => {
    const r = hk.rng(20060723);
    c.fillStyle = "#808080"; c.fillRect(0, 0, w, h);
    for (let i = 0; i < 64; i++) {
      c.fillStyle = i % 2 === 0 ? "#c4c4c4" : "#3e3e3e";
      c.fillRect(0, (i / 64) * h, w, h / 64);
    }
    for (let i = 0; i < 9500; i++) {
      const g = Math.floor(55 + r() * 155);
      c.fillStyle = `rgb(${g},${g},${g})`;
      c.fillRect(r() * w, r() * h, 2, 2);
    }
  });
  texDirtBump.wrapS = texDirtBump.wrapT = T.RepeatWrapping;
  if (matAWT) { matAWT.bumpMap = texDirtBump; matAWT.bumpScale = 0.18; matAWT.needsUpdate = true; }

  // Reusable GS2 world transform matrix (matches gs2.position & gs2.rotation.y)
  const gs2Mat = new T.Matrix4().compose(
    new T.Vector3(-48.0, 0, 0),
    new T.Quaternion().setFromAxisAngle(new T.Vector3(0, 1, 0), STRAIGHT_ROT),
    new T.Vector3(1, 1, 1)
  );
  const pushInst = (list, x, y, z, sx, sy, sz, rx = 0, ry = 0, rz = 0, parentMat = null) => {
    dummy.position.set(x, y, z);
    dummy.rotation.set(rx, ry, rz);
    dummy.scale.set(sx, sy, sz);
    dummy.updateMatrix();
    list.push(parentMat ? parentMat.clone().multiply(dummy.matrix) : dummy.matrix.clone());
  };
  const makeInst = (parent, geo, mat, list, name = "") => {
    if (!list.length) return null;
    const im = new T.InstancedMesh(geo, mat, list.length);
    if (name) im.name = name;
    list.forEach((m, i) => im.setMatrixAt(i, m));
    im.instanceMatrix.needsUpdate = true;
    parent.add(im);
    return im;
  };

  // Warm architectural lighting accents
  const matDayGlow = new T.MeshStandardMaterial({
    color: "#fff0cb", emissive: "#ffe4a8", emissiveIntensity: 0.72, roughness: 0.35, metalness: 0.0,
  });
  const matRoofLamp = new T.MeshStandardMaterial({
    color: "#f2f8ff", emissive: "#e8f4ff", emissiveIntensity: 0.42, roughness: 0.30, metalness: 0.25,
  });
  const matBronze = new T.MeshStandardMaterial({ color: "#3d332a", roughness: 0.36, metalness: 0.72 });
  const matDarkWood = new T.MeshStandardMaterial({ color: "#4a3326", roughness: 0.80, metalness: 0.04 });
  const matCreamFoam = new T.MeshStandardMaterial({ color: "#e4dbc0", roughness: 0.72, metalness: 0.02 });
  const matRubberTire = new T.MeshStandardMaterial({ color: "#222629", roughness: 0.90, metalness: 0.04 });

  // -------------------------------------------------------------------------
  // 0. THREE UNIQUE HIGH-RESOLUTION LED TOTE SCREENS (F8, F9 — ZERO DUPLICATION!)
  // -------------------------------------------------------------------------
  function paintGallopingHorse(c, x, y, sc, coat, silk, cap, stride) {
    c.save();
    c.translate(x, y);
    c.scale(sc, sc);
    c.fillStyle = "rgba(16,44,14,0.34)";
    c.beginPath(); c.ellipse(0, 35, 42, 7, 0, 0, Math.PI * 2); c.fill();
    c.strokeStyle = "#1a1008"; c.lineWidth = 4.5; c.lineCap = "round";
    c.beginPath(); c.moveTo(-28, -2); c.quadraticCurveTo(-44, -6, -50, 8); c.stroke();
    c.strokeStyle = coat; c.lineWidth = 4.6;
    const s = Math.sin(stride), cs = Math.cos(stride);
    c.beginPath(); c.moveTo(-22, 6); c.lineTo(-32 - s * 10, 20); c.lineTo(-28 - s * 14, 33); c.stroke();
    c.beginPath(); c.moveTo(-16, 8); c.lineTo(-10 + s * 10, 22); c.lineTo(-14 + s * 12, 34); c.stroke();
    c.beginPath(); c.moveTo(18, 6); c.lineTo(30 + cs * 12, 18); c.lineTo(42 + cs * 10, 26); c.stroke();
    c.beginPath(); c.moveTo(14, 8); c.lineTo(10 - cs * 8, 23); c.lineTo(4 - cs * 10, 34); c.stroke();
    c.fillStyle = coat;
    c.beginPath(); c.ellipse(0, 2, 28, 12.5, -0.06, 0, Math.PI * 2); c.fill();
    c.beginPath();
    c.moveTo(18, -4); c.quadraticCurveTo(32, -16, 42, -24);
    c.lineTo(52, -17); c.lineTo(47, -11); c.quadraticCurveTo(34, -4, 24, 9);
    c.closePath(); c.fill();
    c.fillStyle = "#f4f6f8"; c.fillRect(-10, -10, 18, 12);
    c.fillStyle = "#f0f2f5";
    c.beginPath(); c.ellipse(-2, -14, 10, 5.5, -0.2, 0, Math.PI * 2); c.fill();
    c.fillStyle = silk;
    c.beginPath(); c.ellipse(8, -22, 13, 7.5, -0.35, 0, Math.PI * 2); c.fill();
    c.fillStyle = cap;
    c.beginPath(); c.arc(21, -27, 5.8, 0, Math.PI * 2); c.fill();
    c.restore();
  }
  function drawStackedRaceHeader(c, dx, dy, hPx, fontSz) {
    const off = document.createElement("canvas");
    off.width = 240; off.height = 48;
    const oc = off.getContext("2d");
    oc.fillStyle = "#ffffff"; oc.font = `bold ${fontSz}px sans-serif`;
    oc.textAlign = "left"; oc.textBaseline = "middle";
    oc.fillText("場次 RACE", 4, 24);
    const zhW = oc.measureText("場次").width + 4;
    const enX = oc.measureText("場次 ").width + 2;
    const enW = oc.measureText("RACE").width + 4;
    c.drawImage(off, 2, 0, zhW, 48, dx, dy, zhW * 0.72, hPx * 0.52);
    c.drawImage(off, enX, 0, enW, 48, dx, dy + hPx * 0.46, enW * 0.68, hPx * 0.52);
  }

  // (A) 2048x384 Main Diamond Vision Screen (verbatim 08.jpg: "距離終點 DISTANCE TO FINISH : 2000M", stacked 場次/RACE + "8", 獨贏 WIN!)
  const texDiamondVision = hk.canvas(2048, 384, (c, w, h) => {
    c.fillStyle = "#080d16"; c.fillRect(0, 0, w, h);
    const vw = 1446;
    const sky = c.createLinearGradient(0, 12, 0, 122);
    sky.addColorStop(0, "#5b89b2"); sky.addColorStop(1, "#a6c5d8");
    c.fillStyle = sky; c.fillRect(14, 12, vw, 92);
    c.fillStyle = "#3f5d44";
    c.beginPath(); c.moveTo(14, 104); c.quadraticCurveTo(320, 44, 680, 74); c.quadraticCurveTo(1060, 42, vw + 14, 88); c.lineTo(vw + 14, 104); c.closePath(); c.fill();
    for (let i = 0; i < 8; i++) {
      c.fillStyle = i % 2 === 0 ? "#3f8932" : "#4ea03c";
      c.fillRect(14, 104 + i * 33, vw, 34);
    }
    c.fillStyle = "#f2f5f7"; c.fillRect(14, 134, vw, 9);
    for (let px = 38; px < vw; px += 48) c.fillRect(px, 142, 4, 20);
    c.fillStyle = "rgba(10,16,28,0.82)"; c.fillRect(14, 12, vw, 50);
    c.fillStyle = "#ffffff"; c.font = "bold 32px sans-serif";
    c.fillText("距離終點 DISTANCE TO FINISH : 2000M", 370, 48);
    const runners = [
      [180, 232, 1.38, "#2b1910", "#d92828", "#f4d034", 0.2],
      [395, 258, 1.48, "#5c331a", "#f0c826", "#1d58c8", 1.1],
      [620, 224, 1.36, "#3b2214", "#1f62d4", "#ffffff", 2.0],
      [845, 266, 1.54, "#6f3e20", "#22a846", "#f0c826", 0.8],
      [1070, 240, 1.44, "#24150e", "#d638a6", "#1e2a38", 1.7],
      [1295, 256, 1.50, "#502c18", "#f07c20", "#d92828", 2.6],
    ];
    for (const r of runners) paintGallopingHorse(c, ...r);
    const ox = 1474, ow = 560;
    c.fillStyle = "#2640c4"; c.fillRect(ox, 12, ow, 58);
    drawStackedRaceHeader(c, ox + 14, 15, 50, 28);
    c.fillStyle = "#ffffff"; c.font = "bold 44px sans-serif"; c.fillText("8", ox + 114, 55);
    c.font = "bold 34px sans-serif"; c.fillText("獨贏 WIN", ox + 220, 52);
    c.font = "bold 34px monospace";
    const leftCol = [["1", "7.2", "#4df25e"], ["2", "1.8", "#ff3b2f"], ["3", "6.7", "#4df25e"], ["4", "9.3", "#eef4ff"], ["5", "20", "#eef4ff"], ["6", "88", "#eef4ff"]];
    const rightCol = [["8", "45", "#eef4ff"], ["9", "68", "#eef4ff"], ["10", "94", "#eef4ff"], ["11", "9.8", "#4df25e"]];
    leftCol.forEach(([n, od, col], idx) => {
      const y = 118 + idx * 46;
      c.fillStyle = "#eef4ff"; c.fillText(n, ox + 26, y);
      if (col !== "#eef4ff") { c.fillStyle = col; c.fillRect(ox + 86, y - 30, 114, 38); c.fillStyle = "#ffffff"; }
      else c.fillStyle = "#eef4ff";
      c.fillText(od, ox + 98, y);
    });
    rightCol.forEach(([n, od, col], idx) => {
      const y = 118 + idx * 46;
      c.fillStyle = "#eef4ff"; c.fillText(n, ox + 298, y);
      if (col !== "#eef4ff") { c.fillStyle = col; c.fillRect(ox + 374, y - 30, 114, 38); c.fillStyle = "#ffffff"; }
      else c.fillStyle = "#eef4ff";
      c.fillText(od, ox + 386, y);
    });
    c.fillStyle = "#1c2432"; c.fillRect(1462, 8, 8, h - 16);
  });
  const matDvClose = new T.MeshStandardMaterial({
    map: texDiamondVision, emissiveMap: texDiamondVision, emissive: "#ffffff",
    emissiveIntensity: 0.44, roughness: 0.30, metalness: 0.08,
  });

  // (B) 1024x192 Secondary SW Infield Tote Screen (dense multi-column odds matrix + right track inset, 11.jpg!)
  const texSecBoard = hk.canvas(1024, 192, (c, w, h) => {
    const r = hk.rng(20091001);
    c.fillStyle = "#0a0e18"; c.fillRect(0, 0, w, h);
    c.fillStyle = "#1e37a8"; c.fillRect(8, 6, 680, 24);
    c.fillStyle = "#ffffff"; c.font = "bold 15px sans-serif";
    c.fillText("場次 RACE", 16, 23); c.fillText("8", 104, 23); c.fillText("獨贏 WIN", 220, 23);
    c.font = "bold 12px monospace";
    for (let col = 0; col < 10; col++) {
      const cx = 14 + col * 67;
      for (let row = 0; row < 10; row++) {
        const cy = 44 + row * 14.5;
        const val = (1.5 + r() * 88).toFixed(r() < 0.5 ? 1 : 0);
        const hi = r();
        if (hi < 0.08) { c.fillStyle = "#cc2620"; c.fillRect(cx - 2, cy - 10, 44, 12); c.fillStyle = "#fff"; }
        else if (hi < 0.18) { c.fillStyle = "#229638"; c.fillRect(cx - 2, cy - 10, 44, 12); c.fillStyle = "#fff"; }
        else c.fillStyle = col % 2 === 0 ? "#ffd866" : "#dce8ff";
        c.fillText(val, cx, cy);
      }
    }
    const ix = 700, iw = 316;
    c.fillStyle = "#2b4f26"; c.fillRect(ix, 8, iw, h - 16);
    c.fillStyle = "#79a8c8"; c.fillRect(ix, 8, iw, 46);
    c.fillStyle = "#eef2f4"; c.fillRect(ix, 72, iw, 5);
    paintGallopingHorse(c, ix + 115, 118, 0.72, "#462512", "#e02c2c", "#ffd230", 0.5);
    paintGallopingHorse(c, ix + 225, 130, 0.78, "#26160e", "#2068d8", "#ffffff", 1.8);
    c.strokeStyle = "#283244"; c.lineWidth = 4; c.strokeRect(ix, 8, iw, h - 16);
  });
  const matSecClose = new T.MeshStandardMaterial({
    map: texSecBoard, emissiveMap: texSecBoard, emissive: "#ffffff",
    emissiveIntensity: 0.42, roughness: 0.30, metalness: 0.08,
  });

  // (C) 1024x192 Parade Ring 3-Section Paddock Tote Screen (05.jpg!)
  const texParadeBoard = hk.canvas(1024, 192, (c, w, h) => {
    const r = hk.rng(20140602);
    c.fillStyle = "#120c14"; c.fillRect(0, 0, w, h);
    c.fillStyle = "#263ba8"; c.fillRect(6, 6, 360, 24);
    c.fillStyle = "#ffffff"; c.font = "bold 15px sans-serif";
    c.fillText("場次 RACE", 14, 23); c.fillText("8", 104, 23);
    c.font = "bold 14px monospace";
    for (let col = 0; col < 3; col++) {
      for (let row = 0; row < 5; row++) {
        const num = col * 5 + row + 1;
        if (num > 14) continue;
        const x = 14 + col * 116, y = 50 + row * 24;
        c.fillStyle = "#ffe078"; c.fillText(String(num), x, y);
        c.fillStyle = "#f2f6ff"; c.fillText((2.2 + r() * 48).toFixed(1), x + 28, y);
        c.fillStyle = "#92e8a4"; c.fillText((1.4 + r() * 14).toFixed(1), x + 74, y);
      }
    }
    const vx = 374, vw = 304;
    c.fillStyle = "#3a7240"; c.fillRect(vx, 8, vw, h - 16);
    c.fillStyle = "#904032"; c.fillRect(vx, 128, vw, 56);
    c.fillStyle = "#f0f2f4"; c.fillRect(vx, 124, vw, 5);
    paintGallopingHorse(c, vx + 150, 108, 0.96, "#4d2a16", "#f0c826", "#163366", 0.9);
    const rx = 686, rw = 332;
    c.fillStyle = "#263ba8"; c.fillRect(rx, 6, rw, 24);
    c.fillStyle = "#ffffff"; c.font = "bold 15px sans-serif"; c.fillText("獨贏 WIN", rx + 16, 23);
    c.font = "bold 11px monospace";
    for (let col = 0; col < 7; col++) {
      for (let row = 0; row < 10; row++) {
        c.fillStyle = row % 3 === 0 ? "#ffd464" : "#dce6f8";
        c.fillText(String(Math.floor(4 + r() * 380)), rx + 8 + col * 46, 44 + row * 14.5);
      }
    }
  });
  const matPrClose = new T.MeshStandardMaterial({
    map: texParadeBoard, emissiveMap: texParadeBoard, emissive: "#ffffff",
    emissiveIntensity: 0.46, roughness: 0.30, metalness: 0.08,
  });
  if (screens?.dvScreen) screens.dvScreen.material = matDvClose;
  if (screens?.secScreen) screens.secScreen.material = matSecClose;
  if (screens?.prTote) screens.prTote.material = matPrClose;

  // -------------------------------------------------------------------------
  // 1. BLENDER ASSET #1 & #2: Parade Ring Sleek Low Airfoil PTFE Membrane (x1)
  //    & 6 Deep 3D Triangular Space-Truss Spines + Towering Pylons + V-Struts (x6) (F4, F5!)
  // -------------------------------------------------------------------------
  const memMesh = new T.Mesh(window.makeShatinParadeMembrane(T), matMembrane);
  memMesh.name = "shatin_parade_ring_membrane";
  gParadeBase.add(memMesh);

  const spineXs = [-61.0, -36.6, -12.2, 12.2, 36.6, 61.0];
  const spineMats = [];
  spineXs.forEach((sx) => pushInst(spineMats, sx, 0, 0, 1, 1, 1));
  makeInst(gParadeBase, window.makeShatinParadeSpine(T), matCanopySteel, spineMats, "shatin_parade_ring_truss_spines");

  // Matches updated airfoil spine_z(u) = 10.6 + 13.8*u + 4.4*sin(pi*u)^0.85, barrel arch 1.75 m!
  const spineZ = (u) => 10.6 + 13.8 * u + 4.4 * Math.pow(Math.sin(Math.PI * u), 0.85);
  const purlinMats = [], prLampMats = [];
  for (let b = 0; b < 5; b++) {
    const x0 = -61.0 + b * 24.4 + 0.9, x1 = x0 + 22.6;
    for (const u of [0.08, 0.20, 0.32, 0.44, 0.56, 0.68, 0.80, 0.90]) {
      const tz = -48.5 + u * 97.0;
      const baseY = spineZ(u) + 0.45;
      const taper = Math.pow(Math.sin(Math.PI * u), 0.28);
      for (let k = 0; k < 6; k++) {
        const va = k / 6, vb = (k + 1) / 6;
        const xa = x0 + va * (x1 - x0), xb = x0 + vb * (x1 - x0);
        const ya = baseY + 1.72 * Math.sin(Math.PI * va) * (0.42 + 0.58 * taper);
        const yb = baseY + 1.72 * Math.sin(Math.PI * vb) * (0.42 + 0.58 * taper);
        pushInst(purlinMats, 0.5 * (xa + xb), 0.5 * (ya + yb), tz, Math.hypot(xb - xa, yb - ya) + 0.08, 0.24, 0.22, 0, 0, Math.atan2(yb - ya, xb - xa));
      }
    }
  }
  // Dense bright circular halide canopy downlights suspended along all 6 triangular mega-trusses (02.jpg, 05.jpg)
  for (const sx of spineXs) {
    for (let k = 1; k <= 12; k++) {
      const u = k / 13.0;
      const tz = -48.5 + u * 97.0;
      const ly = spineZ(u) - 2.75;
      pushInst(prLampMats, sx - 0.55, ly, tz, 0.58, 0.20, 0.58);
      pushInst(prLampMats, sx + 0.55, ly, tz, 0.58, 0.20, 0.58);
    }
  }
  makeInst(gParadeBase, unitBox, matCanopySteel, purlinMats);
  makeInst(gParadeBase, unitBox, matRoofLamp, prLampMats);

  // NE 2-Storey Glazed Viewing Pavilion + Exterior Concrete Stair Terrace (dead center in 02.jpg & 05.jpg! F4!)
  const gNePav = new T.Group();
  gNePav.position.set(47.5, 0, 1.5);
  // Ground open loggia columns & warm lit recessed gallery (weathered concrete masonry — zero flat grey sides!)
  addBox(gNePav, 13.5, 0.45, 22.0, 0, 0.22, 0, matConcMid);
  addBox(gNePav, 10.2, 4.2, 18.0, 1.2, 2.3, 0, matConcLight);
  addBox(gNePav, 13.2, 0.48, 22.0, 0, 4.55, 0, matConcLight);
  addBox(gNePav, 12.6, 0.18, 20.5, 0, 4.22, 0, matInteriorCeil);
  // 2F Cantilevered Dark-Framed Sky-Reflective Glass Viewing Box (05.jpg center!)
  addBox(gNePav, 11.4, 3.8, 19.6, 0.4, 6.75, 0, matConcMid);
  addBox(gNePav, 12.8, 0.22, 21.0, 0, 8.45, 0, matInteriorCeil);
  addBox(gNePav, 0.22, 3.7, 21.2, -6.4, 6.75, 0, matParadeGlass);
  addBox(gNePav, 12.8, 3.7, 0.22, 0, 6.75, -10.6, matParadeGlass);
  addBox(gNePav, 12.8, 3.7, 0.22, 0, 6.75, +10.6, matParadeGlass);
  addBox(gNePav, 13.8, 0.65, 22.8, 0, 9.0, 0, matConcLight);
  // Rooftop observation terrace glass/steel parapet & mullions
  addBox(gNePav, 0.14, 1.15, 22.4, -6.7, 9.9, 0, matStainless);
  for (let mz = -10.0; mz <= 10.0; mz += 2.5) {
    addBox(gNePav, 0.18, 4.0, 0.18, -6.5, 6.75, mz, matConcDark);
    addBox(gNePav, 0.48, 4.2, 0.48, -6.1, 2.3, mz, matConcMid);
  }
  addBox(gNePav, 10.0, 0.16, 17.0, 0, 8.28, 0, matDayGlow);
  // Exterior stepped concrete stair landing descending toward GS1 balconies (05.jpg right-center!)
  addBox(gNePav, 8.2, 4.6, 7.2, 0.8, 2.3, 14.8, matConcLight);
  const neStair = addBox(gNePav, 2.8, 0.45, 9.2, -3.4, 2.4, 14.8, matConcWhite);
  neStair.rotation.x = 0.48;
  addBox(gNePav, 8.4, 1.0, 0.25, 0.8, 5.1, 11.4, matConcWhite);
  gParadeBase.add(gNePav);

  // 14 Truly Recessed Red-Brown Brick Saddling Stalls with Cream Horizontal Stone Bands + Central Cream Double Portal (05.jpg, F13/F16!)
  const brickPierMats = [], creamBandMats = [], stallDoorMats = [], stallLampMats = [], galMullMats = [], galGlowMats = [];
  for (let i = 0; i <= 14; i++) {
    const px = -44.8 + i * 6.4;
    // Sturdy red-brown brick pier (deep 5.6 m arcade depth creating true 2.2 m recessed stalls!)
    pushInst(brickPierMats, px, 2.50, -19.5, 1.55, 4.95, 5.8);
    // 3 signature cream-stone horizontal stringcourse bands wrapping every brick pier (05.jpg!)
    for (const cy of [1.15, 2.55, 3.95]) {
      pushInst(creamBandMats, px, cy, -16.56, 1.66, 0.26, 0.24);
    }
    if (i < 14) {
      const sx = px + 3.2;
      if (i === 6 || i === 7) {
        // Central cream-limestone framed stewards/vet double portal (05.jpg center!)
        addBox(gParadeBase, 6.2, 4.6, 0.45, sx, 2.35, -17.3, matInteriorCeil);
        addBox(gParadeBase, 5.0, 3.9, 0.52, sx, 2.1, -17.35, matConcLight);
      } else {
        // Deep recessed dark-timber horse stall half-door & warm overhead stall lamp
        pushInst(stallDoorMats, sx, 1.35, -21.2, 4.6, 2.4, 0.24);
        pushInst(stallLampMats, sx, 4.55, -19.2, 1.2, 0.14, 0.45);
      }
    }
  }
  // Continuous 16-bay grey-green framed sky-reflective 2F glass gallery above saddling stalls (05.jpg, F15!)
  for (let m = 0; m <= 16; m++) {
    const mx = -45.2 + m * 5.65;
    pushInst(galMullMats, mx, 7.45, -16.45, 0.36, 4.05, 0.36);
    if (m < 16) pushInst(galGlowMats, mx + 2.82, 9.05, -18.8, 4.2, 0.14, 0.55);
  }
  pushInst(galMullMats, 0, 7.85, -16.45, 91.5, 0.22, 0.30); // mid transom bar
  pushInst(galMullMats, 0, 5.55, -16.45, 91.5, 0.32, 0.40); // lower grey-green sill
  makeInst(gParadeBase, unitBox, matSaddleStone, brickPierMats);
  makeInst(gParadeBase, unitBox, matInteriorCeil, creamBandMats);
  makeInst(gParadeBase, unitBox, matDarkWood, stallDoorMats);
  makeInst(gParadeBase, unitBox, matDayGlow, stallLampMats);
  makeInst(gParadeBase, unitBox, matConcMid, galMullMats);
  makeInst(gParadeBase, unitBox, matDayGlow, galGlowMats);

  // Permanent yellow (left) & navy (right) HKJC banners flanking Parade Ring LED Tote (verbatim 05.jpg!)
  const texYellowHkjc = hk.canvas(512, 128, (c, w, h) => {
    c.fillStyle = "#e8c434"; c.fillRect(0, 0, w, h);
    c.fillStyle = "#f4f6f5";
    c.beginPath(); c.moveTo(0, 0); c.lineTo(106, 0); c.lineTo(68, h); c.lineTo(0, h); c.closePath(); c.fill();
    paintHkjcEmblem(c, 118, h / 2, 38);
    c.fillStyle = "#163366"; c.font = "bold 32px serif"; c.textBaseline = "middle";
    c.fillText("香港賽馬會", 174, h / 2 - 14);
    c.font = "bold 20px sans-serif";
    c.fillText("The Hong Kong Jockey Club", 174, h / 2 + 20);
  });
  const matYellowHkjc = new T.MeshStandardMaterial({ map: texYellowHkjc, roughness: 0.44, metalness: 0.08 });
  const leftPRBanner = new T.Mesh(new T.PlaneGeometry(14.5, 3.6), matYellowHkjc);
  leftPRBanner.position.set(-23.0, 11.4, -16.8);
  gParadeBase.add(leftPRBanner);
  const rightPRBanner = new T.Mesh(new T.PlaneGeometry(14.5, 3.6), matHkjcBanner);
  rightPRBanner.position.set(+23.0, 11.4, -16.8);
  gParadeBase.add(rightPRBanner);

  // Parade Ring Inner-Oval 22 Planter Boxes + Continuous Outer Trimmed Boxwood Hedge + White Rail (05.jpg, F11!)
  const prPlanterMats = [], prRailMats = [], prPostMats = [], prHedgeMats = [];
  const prGarden = P.garden({ group: gParadeBase, seed: "shatin-parade-garden-v2" });
  const planterCoords = [];
  for (let i = 0; i < 9; i++) {
    const px = -14.8 + i * 4.0;
    planterCoords.push([px, -5.2, 0], [px, 14.0, 0]);
  }
  planterCoords.push([-24.2, 0.8, 0.5], [-24.2, 8.0, -0.5], [26.6, 0.8, -0.5], [26.6, 8.0, 0.5]);
  planterCoords.forEach(([px, pz, yaw], i) => {
    pushInst(prPlanterMats, px, 0.56, pz, 1.95, 0.62, 1.10, 0, yaw, 0);
    prGarden.clump(px, 0.78, pz, "grass", 1.15, { count: 3, tint: [0.46, 0.68, 0.42], seed: i + 15, wide: 1.45 });
  });
  prGarden.plant("parade_planters");
  makeInst(gParadeBase, unitBox, matPatrolGreen, prPlanterMats);

  // Curved white PVC walking-ring rail + continuous trimmed dark-green boxwood hedge outside rail (05.jpg!)
  const prRailPts = [], prHedgePts = [];
  for (let i = 0; i < 48; i++) {
    const a = (i / 48) * Math.PI * 2;
    const ca = Math.cos(a), sa = Math.sin(a);
    prRailPts.push([1.2 + (ca >= 0 ? 18.5 + ca * 16.6 : -18.5 + ca * 16.6), 4.4 + sa * 16.6]);
    prHedgePts.push([1.2 + (ca >= 0 ? 18.5 + ca * 17.55 : -18.5 + ca * 17.55), 4.4 + sa * 17.55]);
  }
  prRailPts.forEach(([x0, z0], i) => {
    const [x1, z1] = prRailPts[(i + 1) % prRailPts.length];
    pushInst(prRailMats, 0.5 * (x0 + x1), 1.18, 0.5 * (z0 + z1), Math.hypot(x1 - x0, z1 - z0) + 0.06, 0.18, 0.14, 0, -Math.atan2(z1 - z0, x1 - x0), 0);
    pushInst(prPostMats, x0, 0.62, z0, 0.10, 1.12, 0.10);
  });
  prHedgePts.forEach(([x0, z0], i) => {
    const [x1, z1] = prHedgePts[(i + 1) % prHedgePts.length];
    if (z0 > -11.5 && z1 > -11.5) {
      pushInst(prHedgeMats, 0.5 * (x0 + x1), 0.52, 0.5 * (z0 + z1), Math.hypot(x1 - x0, z1 - z0) + 0.15, 0.78, 0.72, 0, -Math.atan2(z1 - z0, x1 - x0), 0);
    }
  });
  makeInst(gParadeBase, unitBox, matRailWhite, prRailMats);
  makeInst(gParadeBase, unitBox, matRailWhite, prPostMats);
  makeInst(gParadeBase, unitBox, matHedge, prHedgeMats);

  // Reusable Lean Individual Folded-Chair Geometry (24 tris/chair: seat + tilted backrest + 2 side leg planes! F6, F16!)
  const makeChairGeo = (seatW, withLegs) => {
    const pos = [], nor = [], idx = [];
    let off = 0;
    const base = new T.BoxGeometry(1, 1, 1);
    const bp = base.attributes.position, bn = base.attributes.normal, bi = base.index;
    const m4 = new T.Matrix4(), n3 = new T.Matrix3(), v = new T.Vector3();
    const parts = [
      [0, 0.42, 0.04, seatW, 0.06, 0.42, 0],
      [0, 0.68, -0.17, seatW, 0.44, 0.06, -0.14],
    ];
    for (const [cx, cy, cz, sx, sy, sz, rx] of parts) {
      m4.compose(new T.Vector3(cx, cy, cz), new T.Quaternion().setFromEuler(new T.Euler(rx, 0, 0)), new T.Vector3(sx, sy, sz));
      n3.getNormalMatrix(m4);
      for (let i = 0; i < bp.count; i++) {
        v.fromBufferAttribute(bp, i).applyMatrix4(m4); pos.push(v.x, v.y, v.z);
        v.fromBufferAttribute(bn, i).applyMatrix3(n3).normalize(); nor.push(v.x, v.y, v.z);
      }
      for (let i = 0; i < bi.count; i++) idx.push(off + bi.getX(i));
      off += bp.count;
    }
    if (withLegs) {
      // Lightweight crossed-leg support quads (only 4 extra tris!)
      for (const lx of [-seatW * 0.42, +seatW * 0.42]) {
        const b = off;
        pos.push(lx, 0.0, -0.18, lx, 0.0, 0.20, lx, 0.42, 0.20, lx, 0.42, -0.18);
        nor.push(1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0);
        idx.push(b, b + 1, b + 2, b, b + 2, b + 3);
        off += 4;
      }
    }
    const g = new T.BufferGeometry();
    g.setAttribute("position", new T.Float32BufferAttribute(pos, 3));
    g.setAttribute("normal", new T.Float32BufferAttribute(nor, 3));
    g.setIndex(idx);
    return g;
  };
  const chairGeo = makeChairGeo(0.50, true);      // 28 tris/chair for close Parade Ring horseshoe
  // Lean 12-tri sculpted contoured L-seat (visible faces only: seat top/front + tilted backrest front/back/top) -> 100% identical look, half the tris!
  const bowlSeatGeo = (() => {
    const w = 0.44, pos = [], nor = [], idx = [];
    const quad = (a, b, c, d, n) => {
      const o = pos.length / 3;
      for (const p of [a, b, c, d]) { pos.push(...p); nor.push(...n); }
      idx.push(o, o + 1, o + 2, o, o + 2, o + 3);
    };
    quad([-w, 0.44, -0.15], [-w, 0.44, 0.24], [w, 0.44, 0.24], [w, 0.44, -0.15], [0, 1, 0]);       // seat pan top
    quad([-w, 0.36, 0.24], [w, 0.36, 0.24], [w, 0.44, 0.24], [-w, 0.44, 0.24], [0, 0, 1]);          // seat front edge
    quad([-w, 0.44, -0.14], [w, 0.44, -0.14], [w, 0.88, -0.20], [-w, 0.88, -0.20], [0, 0.14, 0.99]); // backrest front
    quad([w, 0.44, -0.20], [-w, 0.44, -0.20], [-w, 0.88, -0.26], [w, 0.88, -0.26], [0, -0.14, -0.99]); // backrest back
    quad([-w, 0.88, -0.26], [-w, 0.88, -0.20], [w, 0.88, -0.20], [w, 0.88, -0.26], [0, 1, 0]);      // backrest top
    quad([-w, 0.0, 0.0], [-w, 0.0, 0.06], [-w, 0.44, 0.06], [-w, 0.44, 0.0], [-1, 0, 0]);           // slim support leg
    const g = new T.BufferGeometry();
    g.setAttribute("position", new T.Float32BufferAttribute(pos, 3));
    g.setAttribute("normal", new T.Float32BufferAttribute(nor, 3));
    g.setIndex(idx);
    return g;
  })();

  // Smooth Continuous Curved Concrete Horseshoe Parade Ring Steps + Dense Individual Dark-Blue Folded Seats (05.jpg, F16!)
  const prSeatMats = [], prAisleMats = [], prHandrailMats = [];
  const makeCurvedArcTier = (cx, cz, rIn, rOut, aStart, aEnd, yBot, h) => {
    const sh = new T.Shape();
    sh.absarc(0, 0, rOut, aStart, aEnd, false);
    sh.absarc(0, 0, rIn, aEnd, aStart, true);
    sh.closePath();
    const g = new T.ExtrudeGeometry(sh, { depth: h, bevelEnabled: false, curveSegments: 16 });
    g.rotateX(-Math.PI / 2);
    g.translate(cx, yBot, cz);
    g.computeVertexNormals();
    return new T.Mesh(g, matConcLight);
  };
  for (let s = 0; s < 5; s++) {
    const sy = 0.92 + s * 0.70, sz = 23.4 + s * 1.85;
    const rIn = 17.8 + s * 1.85, rOut = rIn + 1.92;
    // Smooth continuous SW & NE curved concrete horseshoe step arcs (ZERO jagged corner blocks!)
    gParadeBase.add(makeCurvedArcTier(1.2 - 18.5, 4.4, rIn, rOut, Math.PI * 0.50, Math.PI * 0.96, 0.22 + s * 0.70, 0.70));
    gParadeBase.add(makeCurvedArcTier(1.2 + 18.5, 4.4, rIn, rOut, Math.PI * 0.04, Math.PI * 0.50, 0.22 + s * 0.70, 0.70));
    // Straight SE tiers with dense individual molded dark-blue seats
    for (let sec = 0; sec < 7; sec++) {
      const xStart = -39.5 + sec * 12.2;
      for (let k = 0; k < 14; k++) {
        pushInst(prSeatMats, xStart + k * 0.70, sy, sz, 1.0, 1.0, 1.0, 0, Math.PI, 0);
      }
    }
    // Dense smooth curved seat rows along BOTH SW & NE horseshoe curves (facing cleanly inward!)
    const rMid = 0.5 * (rIn + rOut);
    const nCurve = Math.round(rMid * 0.44 * Math.PI / 0.78);
    for (let k = 0; k < nCurve; k++) {
      const aSW = Math.PI * 0.53 + (k / nCurve) * Math.PI * 0.41;
      pushInst(prSeatMats, 1.2 - 18.5 + Math.cos(aSW) * rMid, sy, 4.4 + Math.sin(aSW) * rMid, 1.0, 1.0, 1.0, 0, -aSW - Math.PI / 2, 0);
      const aNE = Math.PI * 0.06 + (k / nCurve) * Math.PI * 0.41;
      pushInst(prSeatMats, 1.2 + 18.5 + Math.cos(aNE) * rMid, sy, 4.4 + Math.sin(aNE) * rMid, 1.0, 1.0, 1.0, 0, -aNE - Math.PI / 2, 0);
    }
  }
  for (let a = 0; a < 6; a++) {
    const ax = -29.7 + a * 12.2;
    pushInst(prAisleMats, ax, 2.4, 27.0, 1.8, 0.24, 9.8, -0.36, 0, 0);
    pushInst(prHandrailMats, ax, 3.25, 27.0, 0.07, 0.07, 9.6, -0.36, 0, 0);
  }
  makeInst(gParadeBase, chairGeo, matSeatBlue, prSeatMats);
  makeInst(gParadeBase, unitBox, matConcMid, prAisleMats);

  // 12 Slender Open Triangular 3-Chord Steel Lattice PA/Lighting Truss Towers + White Side PA Speakers (05.jpg, F5!)
  const prTrussMats = [], prCapMats = [], prSpeakerMats = [];
  for (let i = 0; i < 12; i++) {
    const px = -34 + i * 6.4, pz = 21.8;
    // 3 slim vertical tubular chords forming an open equilateral triangle (r=0.20 m)
    for (let k = 0; k < 3; k++) {
      const ang = (k / 3) * Math.PI * 2;
      pushInst(prTrussMats, px + Math.cos(ang) * 0.20, 2.85, pz + Math.sin(ang) * 0.20, 0.045, 5.2, 0.045);
    }
    // Crisp horizontal & zigzag lattice cross-bracing tiers
    for (let lv = 0; lv < 7; lv++) {
      const ly = 0.75 + lv * 0.72;
      pushInst(prTrussMats, px, ly, pz + 0.14, 0.36, 0.032, 0.032, 0, 0, lv % 2 ? 0.55 : -0.55);
      pushInst(prTrussMats, px - 0.10, ly, pz - 0.06, 0.34, 0.032, 0.032, 0, 1.05, lv % 2 ? -0.55 : 0.55);
      pushInst(prTrussMats, px + 0.10, ly, pz - 0.06, 0.34, 0.032, 0.032, 0, -1.05, lv % 2 ? 0.55 : -0.55);
    }
    // Thin circular reflector cap (r=0.52, h=0.05 — NOT oversized solid slab!) + white vertical PA speaker box!
    pushInst(prCapMats, px, 5.52, pz, 0.52, 0.05, 0.52);
    pushInst(prSpeakerMats, px + 0.30, 4.35, pz - 0.18, 0.22, 1.15, 0.28, 0.14, 0, 0);
  }
  makeInst(gParadeBase, unitBox, matStainless, [...prHandrailMats, ...prTrussMats]);
  makeInst(gParadeBase, unitCyl, matCanopySteel, prCapMats);
  makeInst(gParadeBase, unitBox, matConcWhite, prSpeakerMats);

  // Grandstand I Parade-Ring-Facing Brightly Lit 3-Tier Open Balconies + Double-Height VIP Glass Boxes (02.jpg, F15/F16!)
  const prBalcRailMats = [], prBalcColMats = [], prDownlightMats = [], prBalcGlassMats = [];
  for (let lv = 0; lv < 3; lv++) {
    const by = 6.2 + lv * 4.3, bz = -33.6 + lv * 0.55;
    // Brushed stainless multi-rail balustrade + transparent safety glass panel
    pushInst(prBalcRailMats, 97.0, by + 1.06, bz - 2.75, 122, 0.08, 0.08);
    pushInst(prBalcRailMats, 97.0, by + 0.65, bz - 2.75, 122, 0.06, 0.06);
    pushInst(prBalcGlassMats, 97.0, by + 0.62, bz - 2.72, 121, 0.80, 0.06);
    for (let cx = 38; cx <= 156; cx += 6.4) {
      if (Math.round((cx - 38) / 6.4) % 2 === 0) pushInst(prBalcColMats, cx, by + 1.9, bz - 0.5, 0.48, 3.5, 0.48);
      // Dense double row of warm-white recessed soffit downlights per balcony tier (02.jpg brightly lit galleries!)
      pushInst(prDownlightMats, cx, by + 3.58, bz - 1.6, 0.42, 0.08, 0.42);
      pushInst(prDownlightMats, cx + 3.2, by + 3.58, bz - 1.6, 0.42, 0.08, 0.42);
      pushInst(prDownlightMats, cx + 1.6, by + 3.58, bz + 0.2, 0.42, 0.08, 0.42);
    }
  }
  // Upper double-height recessed warm-lit reflective VIP glass boxes + diagonal enclosed escalator (02.jpg top-right! F15!)
  for (const wx of [48, 62, 126, 144]) {
    addBox(gs1, 11.8, 6.2, 1.4, wx, 24.8, -29.6, matInteriorWall);
    addBox(gs1, 11.6, 0.22, 2.2, wx, 27.6, -30.2, matInteriorCeil);
    addBox(gs1, 11.6, 0.22, 2.2, wx, 24.6, -30.2, matInteriorCeil);
    addBox(gs1, 10.6, 0.14, 0.55, wx, 27.4, -30.3, matDayGlow);
    addBox(gs1, 10.6, 0.14, 0.55, wx, 24.4, -30.3, matDayGlow);
    addBox(gs1, 11.8, 6.0, 0.22, wx, 24.8, -31.05, matGlass);
    addBox(gs1, 12.2, 0.38, 0.9, wx, 27.95, -31.1, matConcMid);
    addBox(gs1, 12.2, 0.38, 0.9, wx, 24.8, -31.1, matConcDark);
    addBox(gs1, 12.2, 0.38, 0.9, wx, 21.75, -31.1, matConcMid);
    for (const mx of [-5.8, -2.0, +2.0, +5.8]) addBox(gs1, 0.22, 6.2, 0.34, wx + mx, 24.8, -31.1, matConcDark);
  }
  const escTube = addBox(gs1, 18.0, 2.7, 2.2, 76.0, 23.4, -31.2, matConcLight);
  escTube.rotation.z = 0.44;
  const escGlass = addBox(gs1, 16.5, 1.35, 2.35, 76.0, 23.7, -31.2, matGlass);
  escGlass.rotation.z = 0.44;
  makeInst(gs1, unitBox, matStainless, prBalcRailMats);
  makeInst(gs1, unitBox, matGlass, prBalcGlassMats);
  makeInst(gs1, unitBox, matConcMid, prBalcColMats);
  makeInst(gs1, unitBox, matDayGlow, prDownlightMats);

  // -------------------------------------------------------------------------
  // 2. BLENDER ASSET #3: Grandstands I & II Split Cantilevered Roof Truss Ribs (x28)
  //    + Continuous Unbroken Mullions + Dense Individual Folded Seats + Stainless Balustrades! (F3, F6, F20!)
  // -------------------------------------------------------------------------
  const ribMatrices = [];
  for (let i = 0; i < 14; i++) pushInst(ribMatrices, -34.0 + i * 16.46, 28.05, -1.6, 1, 1, 1);
  for (let i = 0; i < 14; i++) pushInst(ribMatrices, -240.0 + i * 17.23, 25.65, -0.6, 1, 1, 1, 0, 0, 0, gs2Mat);
  makeInst(gGrandstands, window.makeShatinCanopyRib(T), matCanopySteel, ribMatrices, "shatin_grandstand_canopy_ribs");

  // Longitudinal steel purlins & continuous bright roofline floodlight banks at split GS1 / GS2 heights!
  const roofPurlinMats = [], roofLightMats = [];
  for (const [pz, py] of [[4.2, 29.9], [10.4, 30.3], [16.2, 30.7]]) {
    pushInst(roofPurlinMats, 73.0, py, pz, 222, 0.34, 0.28);
    pushInst(roofPurlinMats, -128.0, py - 2.4, pz + 1.0, 234, 0.34, 0.28, 0, 0, 0, gs2Mat);
  }
  for (let x = -34; x <= 182; x += 5.8) pushInst(roofLightMats, x, 32.45, 19.1, 2.8, 0.50, 0.44);
  for (let x = -242; x <= -14; x += 5.8) pushInst(roofLightMats, x, 30.05, 20.1, 2.8, 0.50, 0.44, 0, 0, 0, gs2Mat);
  makeInst(gGrandstands, unitBox, matCanopySoffit, roofPurlinMats);
  makeInst(gGrandstands, unitBox, matRoofLamp, roofLightMats);

  // Full 12-Tier Stepped Concrete Seating Bowls with Individual Molded Folded Seat Modules + Black Handrails (06.jpg, 15.jpg, F6!)
  const gs1SeatMats = [], gs2SeatMats = [], aisleStairMats = [], handrailMats = [], vomitoryMats = [];
  const gs1Bays = 11, gs2Bays = 12;
  for (let t = 0; t < 12; t++) {
    const ty = 9.15 - t * 0.66;
    const tz1 = 9.45 + t * 1.38;
    const tz2 = 10.65 + t * 1.38;
    for (let b = 0; b < gs1Bays; b++) {
      const bx0 = -31.8 + b * 19.6;
      for (let k = 0; k < 10; k++) pushInst(gs1SeatMats, bx0 + k * 1.65, ty, tz1, 1.0, 1.0, 1.0);
    }
    for (let b = 0; b < gs2Bays; b++) {
      const bx0 = -238.2 + b * 19.0;
      for (let k = 0; k < 10; k++) pushInst(gs2SeatMats, bx0 + k * 1.60, ty, tz2, 1.0, 1.0, 1.0, 0, 0, 0, gs2Mat);
    }
  }
  for (let a = 0; a <= gs1Bays; a++) {
    const ax = -34.0 + a * 19.6;
    pushInst(aisleStairMats, ax, 5.2, 17.0, 2.0, 0.28, 18.6, 0.44, 0, 0);
    pushInst(handrailMats, ax, 6.18, 17.0, 0.07, 0.07, 18.2, 0.44, 0, 0);
    if (a > 0 && a < gs1Bays && a % 2 === 0) {
      pushInst(vomitoryMats, ax - 1.35, 3.6, 20.8, 0.42, 2.3, 6.0);
      pushInst(vomitoryMats, ax + 1.35, 3.6, 20.8, 0.42, 2.3, 6.0);
    }
  }
  for (let a = 0; a <= gs2Bays; a++) {
    const ax = -240.5 + a * 19.0;
    pushInst(aisleStairMats, ax, 5.2, 18.2, 2.0, 0.28, 18.6, 0.44, 0, 0, gs2Mat);
    pushInst(handrailMats, ax, 6.18, 18.2, 0.07, 0.07, 18.2, 0.44, 0, 0, gs2Mat);
    if (a > 0 && a < gs2Bays && a % 2 === 1) {
      pushInst(vomitoryMats, ax - 1.35, 3.6, 22.0, 0.42, 2.3, 6.0, 0, 0, 0, gs2Mat);
      pushInst(vomitoryMats, ax + 1.35, 3.6, 22.0, 0.42, 2.3, 6.0, 0, 0, 0, gs2Mat);
    }
  }
  makeInst(gGrandstands, bowlSeatGeo, matSeatTaupe, gs1SeatMats);
  makeInst(gGrandstands, bowlSeatGeo, matSeatBlue, gs2SeatMats);
  makeInst(gGrandstands, unitBox, matConcMid, aisleStairMats);
  makeInst(gGrandstands, unitBox, matConcDark, handrailMats);
  makeInst(gGrandstands, unitBox, matConcWhite, vomitoryMats);

  // Depth-Aligned Unbroken Curtain-Wall Mullions, Transoms, Warm Ceiling Strips & Glass Balustrades (GS1 & GS2 split heights!)
  const deckY = [10.4, 14.7, 19.0, 23.3];
  const deckY2 = [10.0, 14.0, 18.0, 22.0];
  const deckZ = [12.4, 11.6, 10.8, 10.0];
  const mullMats = [], intColMats = [], ceilGlowMats = [], balcRailMats = [];
  deckY.forEach((y, lv) => {
    const y2 = deckY2[lv], z1 = deckZ[lv], z2 = deckZ[lv] + 1.0;
    pushInst(balcRailMats, 73.0, y + 1.10, z1 + 2.02, 221, 0.08, 0.08);
    pushInst(balcRailMats, -128.0, y2 + 1.06, z2 + 2.02, 231, 0.08, 0.08, 0, 0, 0, gs2Mat);
    pushInst(mullMats, 73.0, y + 2.32, z1 - 0.88, 218, 0.14, 0.18);
    pushInst(mullMats, -128.0, y2 + 2.18, z2 - 0.88, 228, 0.14, 0.18, 0, 0, 0, gs2Mat);
    pushInst(ceilGlowMats, 73.0, y + 3.24, z1 - 2.3, 214, 0.12, 0.45);
    pushInst(ceilGlowMats, -128.0, y2 + 2.98, z2 - 2.3, 224, 0.12, 0.45, 0, 0, 0, gs2Mat);
    for (let mx = -34; mx <= 180; mx += 4.2) pushInst(mullMats, mx, y + 1.66, z1 - 0.88, 0.11, 3.24, 0.20);
    for (let mx = -240; mx <= -14; mx += 4.2) pushInst(mullMats, mx, y2 + 1.56, z2 - 0.88, 0.11, 2.98, 0.20, 0, 0, 0, gs2Mat);
    for (let cx = -30; cx <= 176; cx += 12.6) pushInst(intColMats, cx, y + 1.72, z1 - 2.8, 0.52, 3.2, 0.52);
    for (let cx = -234; cx <= -18; cx += 12.6) pushInst(intColMats, cx, y2 + 1.62, z2 - 2.8, 0.52, 2.96, 0.52, 0, 0, 0, gs2Mat);
  });
  makeInst(gGrandstands, unitBox, matConcDark, mullMats);
  makeInst(gGrandstands, unitBox, matConcMid, intColMats);
  makeInst(gGrandstands, unitBox, matDayGlow, ceilGlowMats);
  makeInst(gGrandstands, unitBox, matStainless, balcRailMats);

  // Dense Tidy Rows of Sleek Individual Dark Navy-Blue Folded Spectator Chairs on Smooth Matte Blue-Green Forecourt (06.jpg, 15.jpg, F6!)
  const blueApronChairs = [], yellowApronChairs = [], umbPoleMats = [], umbBlueMats = [], umbYellowMats = [];
  const addChairBlock = (bx, bz, cols, rows, isYellow, parentMat) => {
    const dest = isYellow ? yellowApronChairs : blueApronChairs;
    for (let r = 0; r < rows; r++) {
      const rz = bz - 6.0 + r * 1.55;
      for (let c = 0; c < cols; c++) {
        pushInst(dest, bx + c * 0.86, 0.34, rz, 0.96, 0.96, 0.96, 0, 0, 0, parentMat);
      }
    }
  };
  for (let b = 0; b < 9; b++) {
    const bx = -28 + b * 20.5;
    addChairBlock(bx, 35.5, 16, 7, b === 2 || b === 6, null);
    if (b % 3 === 0) {
      pushInst(umbPoleMats, bx - 2.5, 1.55, 28.5, 0.09, 2.7, 0.09);
      pushInst(b % 2 === 0 ? umbBlueMats : umbYellowMats, bx - 2.5, 2.92, 28.5, 2.4, 0.42, 2.4);
    }
  }
  for (let b = 0; b < 9; b++) {
    const bx = -206 + b * 21.0;
    // Keep 06.jpg & 15.jpg foreground sections dense dark navy-blue; subtle golden accent ONLY in mid-GS2 (11.jpg!)
    addChairBlock(bx, 36.8, 16, 7, b === 4, gs2Mat);
    if (b % 3 === 1) {
      pushInst(umbPoleMats, bx - 2.5, 1.55, 29.8, 0.09, 2.7, 0.09, 0, 0, 0, gs2Mat);
      pushInst(b % 2 === 0 ? umbYellowMats : umbBlueMats, bx - 2.5, 2.92, 29.8, 2.4, 0.42, 2.4, 0, 0, 0, gs2Mat);
    }
  }
  makeInst(gGrandstands, bowlSeatGeo, matSeatBlue, blueApronChairs);
  makeInst(gGrandstands, bowlSeatGeo, matSeatYellow, yellowApronChairs);
  makeInst(gGrandstands, unitCyl, matStainless, umbPoleMats);
  const umbGeo = new T.ConeGeometry(1.0, 1.0, 4);
  umbGeo.rotateY(Math.PI / 4);
  makeInst(gGrandstands, umbGeo, matSeatBlue, umbBlueMats);
  makeInst(gGrandstands, umbGeo, matSeatYellow, umbYellowMats);

  // Stepped White Concrete Curb Plinths + Brushed Stainless Multi-Rail Forecourt Balustrades + SW Dark-Bronze Safety Panels (13.jpg, 15.jpg, F20!)
  const curbMats = [], promSteelMats = [], swBronzeMats = [], swGlassMats = [];
  // GS1 Forecourt (13.jpg foreground): stepped white concrete curb + brushed stainless leaning top bar, mid rails & crisp vertical picket bars!
  for (const [rz, yBase] of [[47.4, 0.34], [49.8, 0.16]]) {
    pushInst(curbMats, 60.0, yBase + 0.18, rz, 204, 0.36, 0.34);
    pushInst(promSteelMats, 60.0, yBase + 1.24, rz, 204, 0.09, 0.14); // wide brushed leaning top rail
    pushInst(promSteelMats, 60.0, yBase + 1.06, rz, 204, 0.06, 0.06); // upper horizontal bar
    pushInst(promSteelMats, 60.0, yBase + 0.46, rz, 204, 0.06, 0.06); // bottom horizontal bar
    for (let x = -40; x <= 160; x += 2.4) pushInst(promSteelMats, x, yBase + 0.80, rz, 0.07, 0.90, 0.07);
    for (let x = -38; x <= 158; x += 0.65) pushInst(promSteelMats, x, yBase + 0.76, rz, 0.028, 0.58, 0.028);
  }
  // GS2 Public Platform: stepped white concrete curb + brushed stainless multi-rail & SW dark-bronze framed safety glass panels (15.jpg!)
  for (const [rz, yBase] of [[49.2, 0.34], [51.6, 0.16]]) {
    pushInst(curbMats, -124.0, yBase + 0.18, rz, 240, 0.36, 0.34, 0, 0, 0, gs2Mat);
    pushInst(promSteelMats, -124.0, yBase + 1.24, rz, 240, 0.09, 0.14, 0, 0, 0, gs2Mat);
    pushInst(promSteelMats, -124.0, yBase + 0.84, rz, 240, 0.06, 0.06, 0, 0, 0, gs2Mat);
    for (let x = -242; x <= -6; x += 3.2) pushInst(promSteelMats, x, yBase + 0.80, rz, 0.07, 0.90, 0.07, 0, 0, 0, gs2Mat);
  }
  // Dark-bronze framed safety glass railing panels on SW Platform per 2024 Derby photo (15.jpg!)
  for (let x = -236; x <= -116; x += 6.0) {
    pushInst(swBronzeMats, x, 1.38, 51.6, 5.8, 0.08, 0.09, 0, 0, 0, gs2Mat);
    pushInst(swBronzeMats, x, 0.56, 51.6, 5.8, 0.08, 0.09, 0, 0, 0, gs2Mat);
    pushInst(swBronzeMats, x - 2.9, 0.97, 51.6, 0.09, 0.90, 0.09, 0, 0, 0, gs2Mat);
    pushInst(swGlassMats, x, 0.97, 51.6, 5.65, 0.76, 0.05, 0, 0, 0, gs2Mat);
  }
  makeInst(gGrandstands, unitBox, matConcWhite, curbMats);
  makeInst(gGrandstands, unitBox, matStainless, promSteelMats);
  makeInst(gGrandstands, unitBox, matBronze, swBronzeMats);
  makeInst(gGrandstands, unitBox, matDarkGlass, swGlassMats);

  // SW Public Platform Arched Corrugated Covered Exit Bridge + "多謝光臨 / Thank you for coming" + Kiosk + Bronze Horse Statue (15.jpg, F17!)
  const gSwExit = new T.Group();
  gSwExit.position.set(-228.0, 0.34, 42.0);
  // Arched corrugated silver-grey metal covered walkway roof (15.jpg top-right!)
  const swVaultGeo = new T.CylinderGeometry(7.2, 7.2, 22.0, 18, 1, false, 0, Math.PI);
  swVaultGeo.rotateZ(Math.PI / 2);
  const swVault = new T.Mesh(swVaultGeo, matConcourseRoof);
  swVault.scale.set(1.0, 0.24, 1.0);
  swVault.position.set(0, 5.05, 0);
  gSwExit.add(swVault);
  addBox(gSwExit, 22.4, 0.42, 14.8, 0, 4.95, 0, matSteelGrey);
  for (const [px, pz] of [[-10.2, -6.4], [-3.4, -6.4], [+3.4, -6.4], [+10.2, -6.4], [-10.2, 6.4], [-3.4, 6.4], [+3.4, 6.4], [+10.2, 6.4]]) {
    addBox(gSwExit, 0.48, 5.0, 0.48, px, 2.5, pz, matConcMid);
  }
  // Navy-blue wayfinding fascia strip beneath arch lintel (pure graphic blocks/arrows, zero invented text!)
  addBox(gSwExit, 22.0, 0.65, 0.22, 0, 4.45, +7.25, matHkjcNavy);
  addBox(gSwExit, 22.0, 0.65, 0.22, 0, 4.45, -7.25, matHkjcNavy);
  // Verbatim 15.jpg (2024-03-24) Navy-Blue Exit Sign: "多謝光臨" / "Thank you for coming" + HKJC Emblem!
  const texExitSign = hk.canvas(1024, 224, (c, w, h) => {
    c.fillStyle = "#1b3668"; c.fillRect(0, 0, w, h);
    c.strokeStyle = "#d8dde4"; c.lineWidth = 5; c.strokeRect(4, 4, w - 8, h - 8);
    c.fillStyle = "#ffffff"; c.textAlign = "center"; c.textBaseline = "middle";
    c.font = "bold 76px serif";
    c.fillText("多謝光臨", w * 0.45, h * 0.37);
    c.font = "bold 40px sans-serif";
    c.fillText("Thank you for coming", w * 0.45, h * 0.74);
    paintHkjcEmblem(c, w * 0.87, h * 0.50, 56);
  });
  const matExitSign = new T.MeshStandardMaterial({ map: texExitSign, roughness: 0.42, metalness: 0.10 });
  // Face NE along the public platform (+X toward GS2 spectators looking SW per 15.jpg!)
  const swSignBoard = new T.Group();
  swSignBoard.position.set(8.2, 7.65, 0.0);
  swSignBoard.rotation.y = Math.PI / 2;
  addBox(swSignBoard, 13.8, 3.0, 0.42, 0, 0, 0, matHkjcNavy);
  const signF = new T.Mesh(new T.PlaneGeometry(13.6, 2.92), matExitSign); signF.position.set(0, 0, 0.23);
  const signB = new T.Mesh(new T.PlaneGeometry(13.6, 2.92), matExitSign); signB.position.set(0, 0, -0.23); signB.rotation.y = Math.PI;
  swSignBoard.add(signF, signB);
  gSwExit.add(swSignBoard);
  // White glazed ticketing/info kiosk booth right beside the exit bridge (15.jpg!)
  addBox(gSwExit, 6.2, 3.4, 4.4, +12.5, 1.7, 3.5, matConcWhite);
  addBox(gSwExit, 6.3, 1.5, 4.5, +12.5, 2.1, 3.5, matGlass);
  addBox(gSwExit, 6.8, 0.35, 5.0, +12.5, 3.55, 3.5, matConcLight);
  // Sculpted Dark-Bronze Thoroughbred Horse Statue on Granite Pedestal + Golden Arch Accent (15.jpg!)
  const gStatue = new T.Group();
  gStatue.position.set(17.8, 0, 1.8);
  gStatue.rotation.y = 0.45;
  addBox(gStatue, 3.4, 0.85, 1.6, 0, 0.42, 0, matStoneBank);
  addBox(gStatue, 3.0, 0.35, 1.3, 0, 0.98, 0, matConcMid);
  // Sculpted galloping horse silhouette in cast bronze
  const barrel = new T.Mesh(new T.CapsuleGeometry(0.46, 1.15, 6, 12), matBronze);
  barrel.rotation.z = Math.PI / 2 - 0.12; barrel.position.set(0, 2.35, 0); gStatue.add(barrel);
  const neck = new T.Mesh(new T.CapsuleGeometry(0.24, 0.95, 6, 10), matBronze);
  neck.rotation.z = -0.58; neck.position.set(0.95, 3.05, 0); gStatue.add(neck);
  const head = new T.Mesh(new T.CapsuleGeometry(0.16, 0.52, 6, 10), matBronze);
  head.rotation.z = -1.95; head.position.set(1.42, 3.35, 0); gStatue.add(head);
  for (const [lx, ly, lz, rz] of [[-0.65, 1.58, -0.22, 0.25], [-0.52, 1.58, 0.22, -0.18], [0.58, 1.62, -0.22, -0.35], [0.70, 1.75, 0.22, -0.68]]) {
    const leg = new T.Mesh(new T.CylinderGeometry(0.08, 0.06, 1.25, 8), matBronze);
    leg.position.set(lx, ly, lz); leg.rotation.z = rz; gStatue.add(leg);
  }
  // Signature golden decorative ring arch behind the horse statue (visible in 15.jpg!)
  const statueArch = new T.Mesh(new T.TorusGeometry(2.6, 0.18, 8, 22, Math.PI), matYellowArch);
  statueArch.position.set(0.2, 1.6, -1.6); gStatue.add(statueArch);
  gSwExit.add(gStatue);
  gs2.add(gSwExit);

  // Grandstand II NW Tai Po Road Articulation: Tall Weathered Stair Towers + Illuminated Open Carpark + Parked Cars + Entrances (03.jpg, F7!)
  const nwTowerMats = [], nwGlowMats = [], carBodyMats = [], carCabinMats = [];
  for (let i = 0; i < 4; i++) {
    const tx = -224 + i * 62;
    pushInst(nwTowerMats, tx, 24.5, -67.5, 11.8, 17.5, 8.2, 0, 0, 0, gs2Mat);
    pushInst(nwTowerMats, tx, 33.6, -67.5, 12.4, 1.2, 8.8, 0, 0, 0, gs2Mat);
    // Horizontal dark recessed louver bands on weathered concrete stair towers (03.jpg right!)
    addBox(gs2, 9.6, 1.2, 0.45, tx, 28.5, -71.65, matConcDark);
    addBox(gs2, 9.6, 1.2, 0.45, tx, 24.0, -71.65, matConcDark);
    addBox(gs2, 2.0, 14.5, 0.40, tx - 3.6, 24.5, -71.65, matGlass);
  }
  // Warm ochre-amber ceiling lighting inside ALL 3 open carpark decks & under full-length sloped canopy (03.jpg!)
  for (let lx = -232; lx <= -20; lx += 13.75) {
    pushInst(nwGlowMats, lx, 2.22, -79.2, 9.2, 0.12, 0.40, 0, 0, 0, gs2Mat);
    pushInst(nwGlowMats, lx, 4.78, -79.2, 9.2, 0.12, 0.40, 0, 0, 0, gs2Mat);
    pushInst(nwGlowMats, lx, 7.30, -79.2, 9.2, 0.12, 0.40, 0, 0, 0, gs2Mat);
    pushInst(nwGlowMats, lx, 16.0, -79.6, 6.8, 0.14, 0.45, 0, 0, 0, gs2Mat);
  }
  // Parked cars visible inside the open multi-level carpark decks & ground taxi drop-off bays (03.jpg!)
  for (let c = 0; c < 26; c++) {
    const cx = -230 + c * 8.2, lv = c % 2;
    const cy = lv === 0 ? 0.55 : 3.10;
    pushInst(carBodyMats, cx, cy, -79.6, 2.0, 0.78, 4.2, 0, (c % 3 - 1) * 0.05, 0, gs2Mat);
    pushInst(carCabinMats, cx, cy + 0.55, -79.4, 1.72, 0.52, 2.2, 0, (c % 3 - 1) * 0.05, 0, gs2Mat);
  }
  // Ground-level glazed entrance portals, cantilevered drop-off canopies & yellow box-junction road markings along Tai Po Rd (03.jpg, F7!)
  for (const ex of [-202, -138, -68]) {
    addBox(gs2, 12.0, 4.4, 2.4, ex, 2.2, -83.2, matConcLight);
    addBox(gs2, 9.6, 3.6, 2.6, ex, 1.85, -83.2, matGlass);
    addBox(gs2, 13.2, 0.45, 5.2, ex, 4.55, -85.4, matCanopyRoof);
    addBox(gs2, 9.4, 0.14, 0.65, ex, 4.25, -85.4, matDayGlow);
  }
  // Yellow hatched taxi drop-off box marking on Tai Po Rd apron (03.jpg foreground!)
  const texYellowBox = hk.canvas(256, 128, (c, w, h) => {
    c.clearRect(0, 0, w, h);
    c.strokeStyle = "#e6b824"; c.lineWidth = 6; c.strokeRect(4, 4, w - 8, h - 8);
    c.lineWidth = 3;
    for (let x = -h; x < w + h; x += 26) {
      c.beginPath(); c.moveTo(x, 4); c.lineTo(x + h, h - 4); c.stroke();
      c.beginPath(); c.moveTo(x + h, 4); c.lineTo(x, h - 4); c.stroke();
    }
  });
  const yellowBoxMesh = new T.Mesh(new T.PlaneGeometry(24, 10), new T.MeshBasicMaterial({ map: texYellowBox, transparent: true, opacity: 0.78, depthWrite: false }));
  yellowBoxMesh.rotation.x = -Math.PI / 2;
  yellowBoxMesh.position.set(-104, 0.16, -94.0);
  gs2.add(yellowBoxMesh);

  makeInst(gGrandstands, unitBox, matConcLight, nwTowerMats);
  makeInst(gGrandstands, unitBox, matDayGlow, nwGlowMats);
  makeInst(gGrandstands, unitBox, matConcDark, carBodyMats);
  makeInst(gGrandstands, unitBox, matGlass, carCabinMats);

  // External diagonal concrete stair flights visible on rear wall between GS1 & GS2 (03.jpg center!)
  for (let lv = 0; lv < 3; lv++) {
    const f1 = addBox(gs2, 12.0, 0.45, 2.4, -22.0, 6.5 + lv * 5.2, -31.5, matConcWhite);
    f1.rotation.z = lv % 2 === 0 ? 0.42 : -0.42;
  }

  // Tai Po Road roadside tubular rails, bins & street lamps via HK_PROPS.roadside (03.jpg!)
  roadGs.rail([[-240, -90], [-192, -90]], { y: 0.12 });
  roadGs.rail([[-174, -90], [-16, -90]], { y: 0.12 });
  for (let lx = -224; lx <= 120; lx += 28) {
    roadGs.lamp(lx, -92.5, Math.PI, { y: 0.12, height: 8.8, reach: 1.5 });
  }
  for (let bx = -190; bx <= 140; bx += 42) {
    roadGs.bin(bx, 45.8, 0, { y: 0.34, color: 0x1d4e87 });
  }
  roadGs.finish("shatin_roadside");

  // -------------------------------------------------------------------------
  // 3. BLENDER ASSET #4: Tall Graceful Yellow Winning Post Arch + Apex HKJC Medallion + Dense Marigolds (13.jpg, F19!)
  // -------------------------------------------------------------------------
  const archMesh = new T.Mesh(window.makeShatinWinningArch(T), matYellowArch);
  archMesh.name = "shatin_winning_post_arch";
  gWinPost.add(archMesh);

  // Curved verbatim bilingual lettering split cleanly around the central top-apex circular HKJC medallion (13.jpg!)
  const texWinArchText = hk.canvas(1024, 512, (c, w, h) => {
    c.clearRect(0, 0, w, h);
    const cx = w / 2, cy = h - 18, rad = 396;
    const drawCurvedPhrase = (phrase, font, angStart, angEnd) => {
      const off = document.createElement("canvas");
      off.width = 512; off.height = 72;
      const oc = off.getContext("2d");
      oc.fillStyle = "#163366"; oc.font = font; oc.textAlign = "center"; oc.textBaseline = "middle";
      oc.fillText(phrase, 256, 36);
      const textW = Math.min(480, Math.max(80, oc.measureText(phrase).width + 12));
      const x0 = 256 - textW / 2, slices = 36, sw = textW / slices;
      for (let i = 0; i < slices; i++) {
        const t = (i + 0.5) / slices;
        const ang = angStart + (angEnd - angStart) * t;
        const arcW = Math.abs(angEnd - angStart) * rad / slices + 1.5;
        c.save();
        c.translate(cx + Math.cos(ang) * rad, cy - Math.sin(ang) * rad);
        c.rotate(Math.PI / 2 - ang);
        c.drawImage(off, x0 + i * sw, 0, sw, 72, -arcW / 2, -30, arcW, 60);
        c.restore();
      }
    };
    // Left half of arch (leaving PI*0.50 apex clear for circular HKJC medallion!)
    drawCurvedPhrase("Sha Tin Racecourse", "bold 36px sans-serif", Math.PI * 0.94, Math.PI * 0.67);
    drawCurvedPhrase("沙田馬場", "bold 44px serif", Math.PI * 0.65, Math.PI * 0.55);
    // Right half of arch
    drawCurvedPhrase("香港賽馬會", "bold 40px serif", Math.PI * 0.44, Math.PI * 0.31);
    drawCurvedPhrase("The Hong Kong Jockey Club", "bold 28px sans-serif", Math.PI * 0.29, Math.PI * 0.05);
  });
  const matWinArchText = new T.MeshStandardMaterial({
    map: texWinArchText, transparent: true, alphaTest: 0.25, roughness: 0.40, metalness: 0.08,
  });
  const archTextPlane = new T.Mesh(new T.PlaneGeometry(12.8, 6.4), matWinArchText);
  archTextPlane.position.set(0, 4.92, -0.35);
  archTextPlane.rotation.y = Math.PI;
  gWinPost.add(archTextPlane);

  // Central Top-Apex Circular HKJC Medallion (dividing left & right arch text per 13.jpg! F19!)
  for (const [mz, ry] of [[-0.35, Math.PI], [+0.35, 0]]) {
    const apexMed = new T.Mesh(new T.CircleGeometry(0.68, 24), matHkjcMedallion);
    apexMed.position.set(0, 6.84, mz); apexMed.rotation.y = ry;
    gWinPost.add(apexMed);
  }
  // Inner pocket circular HKJC Medallion (matches winning_post_arch.py at X=-1.50, Z=5.20!)
  for (const [mz, ry] of [[-0.23, Math.PI], [+0.23, 0]]) {
    const wpMed = new T.Mesh(new T.CircleGeometry(0.92, 24), matHkjcMedallion);
    wpMed.position.set(-1.50, 5.20, mz); wpMed.rotation.y = ry;
    gWinPost.add(wpMed);
  }
  // Signature black-and-white vertical photo-finish mirror stripes on the central winning post (13.jpg!)
  addBox(gWinPost, 0.14, 5.1, 0.56, -0.10, 3.6, 0, matConcDark);
  addBox(gWinPost, 0.14, 5.1, 0.56, +0.10, 3.6, 0, matRailWhite);

  // 3x Denser Lush Red/Orange/Yellow Marigold Flower Bed at Winning Post base + verbatim "www.hkjc.com" blue boards (13.jpg, F19!)
  addBox(gWinPost, 9.6, 0.52, 2.2, 0, 0.26, -0.6, matHedge);
  const wpGarden = P.garden({ group: gWinPost, seed: "shatin-winpost-flowers-v2" });
  for (let fx = -4.5; fx <= 4.5; fx += 0.65) {
    wpGarden.clump(fx, 0.35, -0.95, "orange", 0.92, { count: 4, seed: Math.round((fx + 6) * 11), wide: 1.45 });
    wpGarden.clump(fx + 0.3, 0.42, -0.35, "orange", 0.86, { count: 4, tint: [1.05, 0.72, 0.25], seed: Math.round((fx + 9) * 17), wide: 1.4 });
  }
  wpGarden.plant("winpost_marigolds");

  const texHkjcRail = hk.canvas(512, 64, (c, w, h) => {
    c.fillStyle = "#1a4ba0"; c.fillRect(0, 0, w, h);
    c.fillStyle = "#ffffff"; c.font = "bold 36px sans-serif";
    c.textAlign = "center"; c.textBaseline = "middle";
    c.fillText("www.hkjc.com", w / 2, h / 2);
  });
  const matHkjcRail = new T.MeshStandardMaterial({ map: texHkjcRail, roughness: 0.45, metalness: 0.08 });
  for (const rx of [-12.0, +12.0]) {
    const rb = new T.Mesh(new T.PlaneGeometry(11.0, 1.15), matHkjcRail);
    rb.position.set(rx, 0.88, -1.6); rb.rotation.y = Math.PI;
    gWinPost.add(rb);
  }
  const finishLine = new T.Mesh(new T.PlaneGeometry(0.45, 30.5), matRailWhite);
  finishLine.rotation.x = -Math.PI / 2;
  finishLine.position.set(0, 0.14, -15.2);
  gWinPost.add(finishLine);

  // -------------------------------------------------------------------------
  // 4. BLENDER ASSET #5: Grounded 70.4 m Mitsubishi Diamond Vision Monolith (x1, F1!)
  // -------------------------------------------------------------------------
  const toteMesh = new T.Mesh(window.makeShatinToteFrame(T), matConcWhite);
  toteMesh.name = "shatin_diamond_vision_frame";
  gDiamond.add(toteMesh);

  // Rooftop flags lowered cleanly onto Z_TOP = 11.40 + 6.0 m poles (y = 17.4! F1!)
  const flagColors = ["#c8102e", "#18336b", "#e8c234", "#c8102e", "#18336b"];
  [-18, -9, 0, 9, 18].forEach((fx, i) => {
    const fMat = new T.MeshStandardMaterial({ color: flagColors[i], roughness: 0.72, metalness: 0.04, side: T.DoubleSide });
    addBox(gDiamond, 2.6, 1.55, 0.08, fx + 1.35, 17.3, 0.4, fMat);
  });

  // -------------------------------------------------------------------------
  // 5. BLENDER ASSET #6: Stewards' Patrol Towers with Open Upper Camera Gantry (x4, 18.jpg, F19!)
  // -------------------------------------------------------------------------
  const patrolSites = [
    [-168, 95, 0.1],
    [256, 134, -0.75],
    [138, 356, 3.1],
    [-405, 114, 0.05],
  ];
  const patrolMats = [], patrolGlassMats = [];
  patrolSites.forEach(([px, pz, yaw]) => {
    pushInst(patrolMats, px, 0, pz, 1, 1, 1, 0, yaw, 0);
    pushInst(patrolGlassMats, px, 13.52, pz, 2.86, 1.28, 2.86, 0, yaw, 0);
  });
  makeInst(gScoreboards, window.makeShatinPatrolTower(T), matPatrolGreen, patrolMats, "shatin_stewards_patrol_towers");
  makeInst(gScoreboards, unitBox, matDarkGlass, patrolGlassMats);

  // -------------------------------------------------------------------------
  // 6. GOOSENECK CURVED-ARM WHITE PVC TRACK RAILS + 15-STALL MOBILE STARTING GATE (F9, F10, F18!)
  // -------------------------------------------------------------------------
  // True 3D Gooseneck Curved-Arm White PVC Rail Post Geometry (07.jpg, 16.jpg, 18.jpg!)
  const goosePostGeo = (() => {
    // Swept tube along local +Z arm (base at z=0.42, curves smoothly 90 deg at y=1.08 to rail clamp at z=0)
    const curvePts = [
      new T.Vector3(0, 0.0, 0.44),
      new T.Vector3(0, 0.78, 0.44),
      new T.Vector3(0, 0.98, 0.36),
      new T.Vector3(0, 1.07, 0.22),
      new T.Vector3(0, 1.08, 0.0),
    ];
    return new T.TubeGeometry(new T.CatmullRomCurve3(curvePts), 5, 0.042, 4, false);
  })();
  const gooseMats = [], furlongMats = [];
  const addLoopGoosenecks = (loop, offsets, stride, addFurlong) => {
    for (let i = 0; i < loop.length; i += stride) {
      const pPrev = loop[(i - 1 + loop.length) % loop.length];
      const pCur = loop[i];
      const pNext = loop[(i + 1) % loop.length];
      const tx = pNext.x - pPrev.x, tz = pNext.z - pPrev.z, l = Math.hypot(tx, tz) || 1;
      const nx = -tz / l, nz = tx / l;
      const yaw = Math.atan2(nx, nz);
      for (const [off, flip] of offsets) {
        pushInst(gooseMats, pCur.x + nx * off, 0.06, pCur.z + nz * off, 1, 1, 1, 0, yaw + (flip ? Math.PI : 0), 0);
      }
      if (addFurlong && i % 14 === 0 && pCur.z < 120) {
        pushInst(furlongMats, pCur.x - nx * 16.0, 1.18, pCur.z - nz * 16.0, 0.14, 2.2, 0.14);
      }
    }
  };
  // Dense gooseneck posts along BOTH Turf Track AND All-Weather Dirt Track — leg stands OUTSIDE track, curves INWARD to hold rail! (07.jpg, 16.jpg!)
  addLoopGoosenecks(turfLoop, [[-15.45, false], [+15.45, true]], 1, true);
  addLoopGoosenecks(awtLoop, [[-11.65, false], [+11.65, true]], 1, false);
  makeInst(gTracks, goosePostGeo, matRailWhite, gooseMats);
  // Gooseneck posts along ALL 3 double-parallel white rails of the 1,000 m straight chute (18.jpg!)
  const chuteGooseMats = [];
  for (let cx = -104; cx <= 104; cx += 3.2) {
    pushInst(chuteGooseMats, cx, 0.0, -14.7, 1, 1, 1, 0, Math.PI, 0);
    pushInst(chuteGooseMats, cx, 0.0, -16.8, 1, 1, 1, 0, Math.PI, 0);
    pushInst(chuteGooseMats, cx, 0.0, +14.7, 1, 1, 1, 0, 0, 0);
  }
  makeInst(gChute, goosePostGeo, matRailWhite, chuteGooseMats);
  const matOrangeMarker = new T.MeshStandardMaterial({ color: "#e65b24", roughness: 0.48, metalness: 0.08 });
  makeInst(gTracks, unitCyl, matOrangeMarker, furlongMats);

  // 15-Stall Mobile Starting Gate Overhaul: Unstretched Banner, Open White Tubular Truss, Rubber Tires & Cream Top Pads (14.jpg, F9/F10!)
  const gGate = new T.Group();
  gGate.position.set(-262, 0.10, 86.5);
  gGate.rotation.y = STRAIGHT_ROT + Math.PI;
  // Exact 20.5:1 aspect canvas (2048x100) matching 17.8 m x 0.87 m -> 100% circular emblem & unstretched typography! (F9!)
  const texGateBanner = hk.canvas(2048, 100, (c, w, h) => {
    c.fillStyle = "#163366"; c.fillRect(0, 0, w, h);
    c.fillStyle = "#e8c234"; c.fillRect(0, h - 6, w, 6);
    paintHkjcEmblem(c, 580, h / 2, 34);
    c.fillStyle = "#ffffff"; c.textAlign = "left"; c.textBaseline = "middle";
    c.font = "bold 44px serif";
    c.fillText("香港賽馬會", 640, h / 2 + 2);
    c.font = "bold 36px sans-serif";
    c.fillText("The Hong Kong Jockey Club", 910, h / 2 + 2);
  });
  const matGateBanner = new T.MeshStandardMaterial({ map: texGateBanner, roughness: 0.42, metalness: 0.08 });
  addBox(gGate, 18.2, 0.90, 2.7, 0, 3.45, 0, matHkjcNavy);
  const gateBanner = new T.Mesh(new T.PlaneGeometry(17.8, 0.87), matGateBanner);
  gateBanner.position.set(0, 3.45, 1.38);
  gGate.add(gateBanner);

  // Open White Tubular Steel Cross-Braced End Truss Frames + 4 Black Rubber Tires with Hubs (14.jpg, F10!)
  const gateTubeMats = [], gateWheelMats = [], gateHubMats = [], gatePadMats = [], gateStallMats = [];
  for (const ex of [-9.25, +9.25]) {
    // 4 vertical corner tubes + 3 horizontal ties + diagonal X-bracing
    for (const [dx, dz] of [[-0.45, -1.25], [+0.45, -1.25], [-0.45, +1.25], [+0.45, +1.25]]) {
      pushInst(gateTubeMats, ex + dx, 1.95, dz, 0.09, 3.3, 0.09);
    }
    for (const ty of [0.48, 1.85, 3.15]) {
      pushInst(gateTubeMats, ex, ty, -1.25, 0.95, 0.09, 0.09);
      pushInst(gateTubeMats, ex, ty, +1.25, 0.95, 0.09, 0.09);
      pushInst(gateTubeMats, ex - 0.45, ty, 0, 0.09, 0.09, 2.55);
      pushInst(gateTubeMats, ex + 0.45, ty, 0, 0.09, 0.09, 2.55);
    }
    // Diagonal white cross braces on front/back/side of open truss ends
    pushInst(gateTubeMats, ex, 1.82, 1.25, 0.07, 2.9, 0.07, 0, 0, 0.34);
    pushInst(gateTubeMats, ex, 1.82, 1.25, 0.07, 2.9, 0.07, 0, 0, -0.34);
    pushInst(gateTubeMats, ex, 1.82, 0, 0.07, 3.3, 0.07, 0.72, 0, 0);
    pushInst(gateTubeMats, ex, 1.82, 0, 0.07, 3.3, 0.07, -0.72, 0, 0);
    // Heavy twin rubber tires & grey steel wheel hubs under each end bogie (14.jpg!)
    for (const wz of [-0.72, +0.72]) {
      pushInst(gateWheelMats, ex, 0.42, wz, 0.42, 0.32, 0.42, 0, 0, Math.PI / 2);
      pushInst(gateHubMats, ex, 0.42, wz, 0.22, 0.35, 0.22, 0, 0, Math.PI / 2);
    }
  }
  const texGateNums = hk.canvas(1024, 64, (c, w, h) => {
    c.fillStyle = "#f2f4f5"; c.fillRect(0, 0, w, h);
    c.strokeStyle = "#485257"; c.lineWidth = 3; c.fillStyle = "#16202a";
    c.font = "bold 38px sans-serif"; c.textAlign = "center"; c.textBaseline = "middle";
    for (let st = 0; st < 15; st++) {
      const x0 = (st / 15) * w, cw = w / 15;
      c.strokeRect(x0 + 2, 4, cw - 4, h - 8);
      c.fillText(String(st + 1), x0 + cw / 2, h / 2 + 2);
    }
  });
  const gateNums = new T.Mesh(new T.PlaneGeometry(17.4, 0.62), new T.MeshStandardMaterial({ map: texGateNums, roughness: 0.45 }));
  gateNums.position.set(0, 2.70, 1.38);
  gGate.add(gateNums);
  // 15 dark-green padded stalls capped with rounded cream-beige foam top pads + crisp white tubular front gate frames (14.jpg!)
  for (let st = 0; st <= 15; st++) {
    const sx = -8.7 + st * 1.16;
    pushInst(gateStallMats, sx, 1.28, 0, 0.16, 1.75, 2.35);
    pushInst(gatePadMats, sx, 2.24, 0, 0.22, 0.30, 2.40); // cream-beige rounded foam top pad!
    pushInst(gateTubeMats, sx, 1.80, 1.22, 0.06, 2.4, 0.06);
    if (st < 15) {
      // Paired white tubular front starting gate doors
      pushInst(gateTubeMats, sx + 0.58, 1.95, 1.24, 1.06, 0.06, 0.06);
      pushInst(gateTubeMats, sx + 0.58, 0.95, 1.24, 1.06, 0.06, 0.06);
      pushInst(gateTubeMats, sx + 0.58, 1.45, 1.24, 0.05, 1.05, 0.05);
    }
  }
  makeInst(gGate, unitBox, matRailWhite, gateTubeMats);
  makeInst(gGate, unitCyl, matRubberTire, gateWheelMats);
  makeInst(gGate, unitCyl, matSteelGrey, gateHubMats);
  makeInst(gGate, unitBox, matPatrolGreen, gateStallMats);
  makeInst(gGate, unitBox, matCreamFoam, gatePadMats);
  gTracks.add(gGate);

  // -------------------------------------------------------------------------
  // 7. PENFOLD PARK SIGNATURE FEATURES: OLYMPIC RINGS JETTY, SINGLE-TIER YELLOW GAZEBOS & FEATHERED MIST FOUNTAINS (F12, F14!)
  // -------------------------------------------------------------------------
  // 2008 Olympic Equestrian Rings on SLENDER Twin White Pilings & Narrow Thin Water Jetty (12.jpg, F14!)
  const gRings = new T.Group();
  gRings.position.set(-108, 0.22, 266);
  gRings.rotation.y = -0.35;
  gRings.scale.set(1.36, 1.36, 1.36);
  const oRingGeo = new T.TorusGeometry(1.42, 0.17, 10, 28);
  [[-3.3, 4.45, "#0072c6"], [0.0, 4.45, "#1e2226"], [3.3, 4.45, "#df0024"], [-1.65, 2.95, "#f4c300"], [1.65, 2.95, "#009f3d"]].forEach(([rx, ry, col]) => {
    const rm = new T.Mesh(oRingGeo, new T.MeshStandardMaterial({ color: col, roughness: 0.34, metalness: 0.25 }));
    rm.position.set(rx, ry, 0);
    gRings.add(rm);
  });
  // Slender twin vertical white steel pilings & narrow thin open-frame jetty over water (NO chunky block! 12.jpg!)
  addBox(gRings, 0.18, 3.0, 0.18, -1.65, 1.45, 0, matRailWhite);
  addBox(gRings, 0.18, 3.0, 0.18, +1.65, 1.45, 0, matRailWhite);
  addBox(gRings, 7.2, 0.10, 0.65, 0, 0.72, 0, matRailWhite);
  for (const jx of [-3.3, -1.65, 0, +1.65, +3.3]) addBox(gRings, 0.10, 0.78, 0.10, jx, 0.36, 0, matRailWhite);
  gPenfold.add(gRings);

  // Twin Single-Tier Upturned Square Chinese Yellow-Tiled Gazebos on Slender Dark-Brown Columns (12.jpg, F14!)
  const singleGazeboRoofGeo = (() => {
    // Concave-eave upturned traditional Chinese square hip roof (4 sweeping triangular slopes, single tier!)
    const pos = [], uvs = [], idx = [];
    const rings = [
      [0.0, 2.20], [0.65, 1.55], [1.48, 0.96], [2.42, 0.42], [3.35, 0.08], [3.75, 0.22],
    ];
    let vOff = 0;
    for (let s = 0; s < 4; s++) {
      const a0 = (s / 4) * Math.PI * 2 + Math.PI / 4;
      const a1 = ((s + 1) / 4) * Math.PI * 2 + Math.PI / 4;
      for (let r = 0; r < rings.length; r++) {
        const [rad, y] = rings[r];
        const flare = r === rings.length - 1 ? 1.12 : 1.0;
        pos.push(Math.cos(a0) * rad * flare, y, Math.sin(a0) * rad * flare);
        pos.push(Math.cos(a1) * rad * flare, y, Math.sin(a1) * rad * flare);
        uvs.push(0, r / 5, 1, r / 5);
        if (r < rings.length - 1) {
          const b = vOff + r * 2;
          idx.push(b, b + 2, b + 1, b + 1, b + 2, b + 3);
        }
      }
      vOff += rings.length * 2;
    }
    const g = new T.BufferGeometry();
    g.setAttribute("position", new T.Float32BufferAttribute(pos, 3));
    g.setAttribute("uv", new T.Float32BufferAttribute(uvs, 2));
    g.setIndex(idx);
    g.computeVertexNormals();
    return g;
  })();
  for (const [gx, gz] of [[-144, 232], [-134, 229]]) {
    const gzGrp = new T.Group();
    gzGrp.position.set(gx, 0.14, gz);
    addBox(gzGrp, 5.2, 0.36, 5.2, 0, 0.18, 0, matStoneBank);
    for (const sx of [-1.85, 1.85]) {
      for (const sz of [-1.85, 1.85]) {
        const col = new T.Mesh(unitCyl, matDarkWood);
        col.scale.set(0.11, 3.0, 0.11);
        col.position.set(sx, 1.65, sz);
        gzGrp.add(col);
      }
    }
    addBox(gzGrp, 4.0, 0.24, 4.0, 0, 3.12, 0, matDarkWood);
    const roof = new T.Mesh(singleGazeboRoofGeo, matGazeboTile);
    roof.position.set(0, 3.16, 0);
    gzGrp.add(roof);
    gPenfold.add(gzGrp);
  }

  // North Lake Triple Fountain — Slender Black Vertical Nozzles + Alpha-Feathered Water Mist Billboards (17.jpg, F12!)
  const texFountainMist = hk.canvas(128, 512, (c, w, h) => {
    const r = hk.rng(20060722);
    c.clearRect(0, 0, w, h);
    // Soft feathered mist core + tapering spray plume + airy base splash mist (ZERO hard cone edges!)
    for (let y = 0; y < h; y += 2) {
      const t = y / h; // 0=top apex, 1=water surface base
      const spread = 5 + Math.pow(t, 1.15) * (w * 0.44);
      const alpha = Math.sin(Math.min(1, t * 1.12) * Math.PI) * (0.28 + 0.32 * t);
      const grad = c.createRadialGradient(w / 2, y, 1, w / 2, y, spread);
      grad.addColorStop(0, `rgba(246,252,255,${(alpha * 1.15).toFixed(3)})`);
      grad.addColorStop(0.45, `rgba(232,244,250,${(alpha * 0.60).toFixed(3)})`);
      grad.addColorStop(1, "rgba(225,240,248,0)");
      c.fillStyle = grad;
      c.fillRect(0, y - 3, w, 7);
    }
    // Fine sparkling mist droplets & vertical water-jet core streaks
    for (let i = 0; i < 2200; i++) {
      const t = r();
      const spread = 4 + Math.pow(t, 1.1) * (w * 0.40);
      const x = w / 2 + (r() - 0.5) * 2 * spread * r();
      const y = 18 + t * (h - 24);
      c.fillStyle = `rgba(255,255,255,${(0.10 + r() * 0.36 * (1 - Math.abs(t - 0.55))).toFixed(3)})`;
      c.fillRect(x, y, 1.5 + r() * 2, 3 + r() * 8);
    }
  });
  const matMistSpray = new T.MeshBasicMaterial({
    map: texFountainMist, transparent: true, opacity: 0.90, depthWrite: false, side: T.DoubleSide,
  });
  const texSplashMist = hk.canvas(128, 128, (c, w, h) => {
    const g = c.createRadialGradient(w / 2, h / 2, 2, w / 2, h / 2, w * 0.48);
    g.addColorStop(0, "rgba(245,252,255,0.48)");
    g.addColorStop(0.45, "rgba(225,242,248,0.22)");
    g.addColorStop(1, "rgba(220,240,248,0)");
    c.fillStyle = g; c.fillRect(0, 0, w, h);
  });
  const matSplashMist = new T.MeshBasicMaterial({ map: texSplashMist, transparent: true, depthWrite: false });
  const splashGeo = new T.PlaneGeometry(4.2, 4.2); splashGeo.rotateX(-Math.PI / 2);
  for (const [fx, fz, fh] of [[44.2, 179.4, 7.4], [48.0, 179.0, 10.6], [51.8, 178.6, 8.2]]) {
    // Slender black vertical nozzle pipe emerging from lake surface (17.jpg!)
    const nozzle = new T.Mesh(unitCyl, matRubberTire);
    nozzle.scale.set(0.08, 1.15, 0.08);
    nozzle.position.set(fx, 0.55, fz);
    gPenfold.add(nozzle);
    // 4 intersecting feathered mist spray billboards (visible smoothly from all 360 deg!)
    const plumeW = fh * 0.34;
    const plumeGeo = new T.PlaneGeometry(plumeW, fh);
    for (let k = 0; k < 4; k++) {
      const p = new T.Mesh(plumeGeo, matMistSpray);
      p.position.set(fx, 0.24 + fh * 0.5, fz);
      p.rotation.y = (k / 4) * Math.PI;
      gPenfold.add(p);
    }
    const sp = new T.Mesh(splashGeo, matSplashMist);
    sp.position.set(fx, 0.27, fz);
    gPenfold.add(sp);
  }

  // -------------------------------------------------------------------------
  // 8. LUSH DENSE AUTHENTIC HK_PROPS.GARDEN LANDSCAPING (190+ TREES, WILLOWS & SLENDER PALMS! F11, F21!)
  // -------------------------------------------------------------------------
  const parkGarden = P.garden({ group: gPenfold, seed: "shatin-penfold-flora-v2" });
  const V = (x, y, z) => new T.Vector3(x, y, z);

  // Organic arching weeping-willow foliage sprays (rounded teardrop dome tapering to wispy uneven tendrils — ZERO flat rectangular curtains! 12.jpg!)
  const texWillowSpray = hk.canvas(128, 256, (c, w, h) => {
    const r = hk.rng(20101112);
    c.clearRect(0, 0, w, h);
    // 16 gracefully arching willow strands radiating from a single top-center stem point!
    for (let s = 0; s < 16; s++) {
      const spread = ((s / 15) - 0.5) * 2.0; // -1..+1
      const xEnd = w / 2 + spread * (w * 0.44) + (r() - 0.5) * 6;
      const yTop = 18 + Math.abs(spread) * 32 + r() * 14;
      const len = h * (0.48 + (1 - Math.abs(spread) * 0.55) * 0.42 * (0.75 + r() * 0.35));
      const yEnd = Math.min(h - 6, yTop + len);
      c.strokeStyle = r() < 0.5 ? "rgba(68,98,38,0.82)" : "rgba(90,122,48,0.78)";
      c.lineWidth = 1.8;
      c.beginPath();
      c.moveTo(w / 2 + spread * 10, 12);
      c.quadraticCurveTo(w / 2 + spread * (w * 0.48), yTop + len * 0.22, xEnd, yEnd);
      c.stroke();
      const steps = Math.floor(len / 9);
      for (let k = 1; k < steps; k++) {
        const u = k / steps;
        const bx = (1 - u) * (1 - u) * (w / 2 + spread * 10) + 2 * (1 - u) * u * (w / 2 + spread * (w * 0.48)) + u * u * xEnd;
        const by = (1 - u) * (1 - u) * 12 + 2 * (1 - u) * u * (yTop + len * 0.22) + u * u * yEnd;
        const leafAlpha = (0.72 + r() * 0.25) * (1 - u * 0.22);
        c.fillStyle = r() < 0.45 ? `rgba(54,88,30,${leafAlpha.toFixed(2)})` : `rgba(98,132,48,${leafAlpha.toFixed(2)})`;
        c.beginPath();
        c.ellipse(bx + (r() - 0.5) * 5, by, 2.0, 6.2, spread * 0.28 + (r() - 0.5) * 0.4, 0, Math.PI * 2);
        c.fill();
      }
    }
  });
  const matWillowSpray = new T.MeshStandardMaterial({
    map: texWillowSpray, alphaTest: 0.28, roughness: 0.88, metalness: 0.0, side: T.DoubleSide,
  });
  // Gently curved arching willow-bough geometry (flares outward & droops organically like real weeping willow!)
  const willowSprayGeo = (() => {
    const g = new T.PlaneGeometry(3.2, 5.2, 2, 4);
    const p = g.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const y = p.getY(i);
      const t = (2.6 - y) / 5.2; // 0 at top, 1 at tips
      p.setZ(i, Math.sin(t * Math.PI * 0.7) * 0.85);
    }
    g.computeVertexNormals();
    return g;
  })();
  const willowSprayMats = [];

  // Plant ALL ~190 tree sites using budget-smart lush interlocking canopies (<585k total close tris! F11, F21!)
  treeSpecs.forEach(([tx, tz, h, rad, kind], i) => {
    const hVar = h * 1.06 * (0.88 + (i % 5) * 0.06);
    const spVar = rad * 1.52 * (0.88 + ((i * 3) % 5) * 0.06);
    if (kind === "willow") {
      // Graceful lakeside weeping willow: lush feathery crown + arching wispy drooping boughs (12.jpg!)
      parkGarden.broadleaf(tx, 0.06, tz, hVar * 0.94, {
        kind: "feather", spread: spVar * 0.95, base: 0.44, stems: 1, seed: 200 + i * 7,
      });
      for (let k = 0; k < 5; k++) {
        const a = (k / 5) * Math.PI * 2 + i * 0.7;
        const rOff = spVar * 0.24;
        pushInst(willowSprayMats, tx + Math.cos(a) * rOff, hVar * 0.54, tz + Math.sin(a) * rOff, 0.95, 0.92, 1.0, 0.14, a, 0);
      }
    } else {
      let pick = kind === "big" || kind === "feather" || kind === "slim" || kind === "airy" ? kind : "big";
      if (i % 3 === 2 && pick !== "slim") pick = "airy";
      parkGarden.broadleaf(tx, 0.06, tz, hVar, {
        kind: pick, spread: spVar, base: pick === "airy" ? 0.30 : 0.48, stems: 1, seed: 100 + i * 7,
      });
    }
  });
  makeInst(gPenfold, willowSprayGeo, matWillowSpray, willowSprayMats);

  // Slender Curved-Trunk Tropical Royal Palms with Delicate Pinnate Fronds (12.jpg, 03.jpg, F11!)
  const texPalmFrond = hk.canvas(64, 256, (c, w, h) => {
    c.clearRect(0, 0, w, h);
    c.strokeStyle = "#3f692a"; c.lineWidth = 3;
    c.beginPath(); c.moveTo(w / 2, h); c.lineTo(w / 2, 10); c.stroke();
    for (let y = 18; y < h - 16; y += 6) {
      const span = Math.sin((y / h) * Math.PI) * (w * 0.46);
      c.strokeStyle = y % 12 === 0 ? "#4c7a32" : "#355d24";
      c.lineWidth = 2.2;
      c.beginPath(); c.moveTo(w / 2, y); c.lineTo(w / 2 - span, y - 9); c.stroke();
      c.beginPath(); c.moveTo(w / 2, y); c.lineTo(w / 2 + span, y - 9); c.stroke();
    }
  });
  const matPalmFrond = new T.MeshStandardMaterial({
    map: texPalmFrond, alphaTest: 0.28, roughness: 0.84, metalness: 0.0, side: T.DoubleSide,
  });
  // Gently arching slender palm frond geometry (curved plane, NOT stiff banana cone!)
  const frondGeo = (() => {
    const g = new T.PlaneGeometry(1.15, 3.6, 1, 5);
    const p = g.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const t = (p.getY(i) + 1.8) / 3.6; // 0 at stem, 1 at tip
      p.setY(i, t * 0.85 - t * t * 1.45);
      p.setZ(i, t * 3.2);
    }
    g.computeVertexNormals();
    return g;
  })();
  const palmSpots = [
    [-124, 236], [-116, 233], [-106, 234], [-98, 233], [-64, 228], [-52, 232],
    [16, 172], [32, 166], [62, 164], [78, 168], [202, 22], [192, 16],
    // Tai Po Rd roadside palms (03.jpg!)
    [-40, -86], [-62, -86], [-84, -86], [-108, -86], [-132, -86], [-156, -86], [-180, -86], [-212, -88],
  ];
  const palmFrondMats = [];
  palmSpots.forEach(([px, pz], i) => {
    const ph = 12.2 + (i % 4) * 1.4;
    const leanX = Math.cos(i * 1.9) * 0.95, leanZ = Math.sin(i * 1.9) * 0.95;
    const trunkPts = Array.from({ length: 6 }, (_, k) => {
      const t = k / 5;
      return V(px + leanX * t * t, 0.05 + ph * t, pz + leanZ * t * t);
    });
    // Slender pale-grey ringed palm trunk (12.jpg!)
    parkGarden.limb(trunkPts, 0.18, 0.09, 6, [0.72, 0.70, 0.66], 0.7);
    const topX = px + leanX, topZ = pz + leanZ;
    for (let f = 0; f < 9; f++) {
      const yaw = (f / 9) * Math.PI * 2 + i * 0.5;
      const pitch = f % 2 === 0 ? -0.22 : 0.18;
      pushInst(palmFrondMats, topX, ph - 0.1, topZ, 0.92, 1.0, 0.92, pitch, yaw, 0);
    }
  });
  makeInst(gPenfold, frondGeo, matPalmFrond, palmFrondMats);

  // Lakeside reeds, ferns, SW Circular Plaza flower ring & Continuous Tall Tai Po Rd Hedge Wall (03.jpg, 10.jpg, 12.jpg!)
  const shoreClumps = [
    [-148, 250, "grass"], [-138, 245, "fern"], [-118, 246, "grass"], [-98, 243, "fern"], [-66, 235, "grass"],
    [-56, 260, "grass"], [-78, 282, "fern"], [-104, 287, "grass"], [-128, 281, "white"], [-148, 270, "grass"],
    [-86, 256, "fern"], [-76, 260, "grass"], [-2, 184, "grass"], [18, 174, "fern"], [42, 169, "grass"],
    [72, 172, "fern"], [76, 193, "grass"], [34, 194, "white"], [14, 196, "grass"],
  ];
  shoreClumps.forEach(([cx, cz, kind], i) => {
    if (kind === "fern") parkGarden.fern(cx, 0.24, cz, 1.45, { fronds: 6, seed: 700 + i });
    else parkGarden.clump(cx, 0.26, cz, kind, 1.25, { count: 3, seed: 750 + i, wide: 1.4 });
  });
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2;
    const fx = -228 + Math.cos(a) * 14.2, fz = 272 + Math.sin(a) * 14.2;
    parkGarden.clump(fx, 0.12, fz, i % 3 === 0 ? "orange" : (i % 3 === 1 ? "white" : "blue"), 1.35, { count: 3, seed: 850 + i, wide: 1.45 });
  }
  // Dense continuous tall manicured hedge wall + clipped box shrub drifts along Tai Po Road (03.jpg foreground! F11!)
  addBox(gs2, 232, 2.2, 1.4, -126, 1.1, -88.2, matHedge);
  for (let hx = -234; hx <= -18; hx += 10.0) {
    parkGarden.clump(hx - 48, 0.10, -86.5, "box", 2.6 + (Math.abs(hx) % 3) * 0.35, {
      count: 3, tint: [0.68, 0.84, 0.62], seed: 950 + Math.round(Math.abs(hx)), wide: 1.5,
    });
  }
  parkGarden.plant("penfold_park");

  // Contact shadows grounding key architectural plinths cleanly
  hk.contact(gDiamond, 0, 0.04, 0, 76, 6.2, 0.34);
  hk.contact(gWinPost, 0, 0.04, 0, 12.6, 3.0, 0.32);

  return {
    setNight(night) {
      matYellowArch.emissive?.set(night ? "#3a2e08" : "#000000");
      matDayGlow.emissiveIntensity = night ? 1.65 : 0.72;
      matRoofLamp.emissiveIntensity = night ? 1.95 : 0.42;
      matDvClose.emissiveIntensity = night ? 1.15 : 0.44;
      matSecClose.emissiveIntensity = night ? 1.10 : 0.42;
      matPrClose.emissiveIntensity = night ? 1.15 : 0.46;
    },
  };
};
