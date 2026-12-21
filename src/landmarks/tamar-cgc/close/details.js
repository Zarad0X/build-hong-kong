// Close-up & viewer architectural details for Central Government Complex & LegCo (tamar-cgc).
// Loaded on demand for mapExterior and viewer ONLY — never loaded for distant "map".
// Mounts all 5 Blender 5.2.6 sculpted factories with identical visible instance counts in mapExterior & viewer.
window.buildTamarCloseDetails = function(ctx) {
  const { T, hk, groups, mats, consts, helpers } = ctx;
  const { cgo, legcoRoot, ewGroup, ceo, ground, park, roads, nightGroup } = groups;
  const {
    portalSilver, aluBright, aluDark, whiteTrim, bronzeFin, concreteMat,
    graniteLight, graniteDark, hedgeMat, woodDeckMat,
    timberChamberMat, goldMat, redFlagMat, lobbyGlass,
  } = mats;
  const {
    H_TOTAL, H_SOFFIT, H_LINTEL, H_CONF,
    DRUM_R, LEGCO_RY,
    CEO_X, CEO_Z, CEO_W, CEO_D, CEO_H,
    FC_X, FC_Z,
  } = consts;
  const { addBox, addCyl, parkElevation } = helpers;
  const PI = Math.PI;

  const dummy = new T.Object3D();
  function addInst(parent, geo, mat, list, shadow = true) {
    if (!list.length) return null;
    const im = new T.InstancedMesh(geo, mat, list.length);
    for (let i = 0; i < list.length; i++) {
      const it = list[i];
      dummy.position.set(it.x, it.y, it.z);
      dummy.rotation.set(it.rx || 0, it.ry || 0, it.rz || 0);
      dummy.scale.set(it.sx ?? 1, it.sy ?? 1, it.sz ?? 1);
      dummy.updateMatrix();
      im.setMatrixAt(i, dummy.matrix);
    }
    im.instanceMatrix.needsUpdate = true;
    im.castShadow = shadow;
    im.receiveShadow = shadow;
    parent.add(im);
    return im;
  }

  // =========================================================================
  // 1. BLENDER HERO #1: LEGCO FLOATING CANTILEVERED SAUCER ROOF CANOPY (1 instance)
  // =========================================================================
  const canopyMat = new T.MeshStandardMaterial({
    color: 0xd8dfe3,
    roughness: 0.34,
    metalness: 0.36,
  });
  hk.satin(canopyMat, 0.32);
  const legcoCanopyMesh = new T.Mesh(window.tamarLegcoCanopy(T), canopyMat);
  legcoCanopyMesh.position.set(0, 22.35, 0);
  legcoCanopyMesh.castShadow = true;
  legcoCanopyMesh.receiveShadow = true;
  legcoRoot.add(legcoCanopyMesh);

  // =========================================================================
  // 2. BLENDER HERO #2: LEGCO SCULPTED CONICAL TIMBER CHAMBER INNER DRUM (1 instance)
  // Visible right through the crystal-clear outer glazed cylinder & glows golden at night!
  // =========================================================================
  const legcoChamberMesh = new T.Mesh(window.tamarLegcoChamber(T), timberChamberMat);
  legcoChamberMesh.position.set(0, 5.70, 0);
  legcoChamberMesh.castShadow = true;
  legcoChamberMesh.receiveShadow = true;
  legcoRoot.add(legcoChamberMesh);

  // Exterior 54 tall slender vertical brushed-aluminium fins encircling the LegCo glazed cylinder (ref_08, ref_10)
  const legcoFinGeo = new T.BoxGeometry(0.14, 15.4, 0.62);
  const legcoFins = [];
  for (let i = 0; i < 54; i++) {
    const a = (i / 54) * PI * 2;
    // Skip rear overlap tucked inside South Council Wing (angle around -PI/2 -> +Z local)
    const lx = Math.cos(a) * (DRUM_R + 0.28);
    const lz = -Math.sin(a) * (DRUM_R + 0.28);
    if (lz > 15.5 && lx > -21 && lx < 13) continue;
    legcoFins.push({ x: lx, y: 13.35, z: lz, ry: a + PI / 2 });
  }
  addInst(legcoRoot, legcoFinGeo, aluBright, legcoFins, true);

  // =========================================================================
  // 3. BLENDER HERO #3: SCULPTED AEROFOIL ARCHITECTURAL LOUVER FIN BAYS
  // Mounted across CGO North & South High Block Bridge, West Wing, Conference Hall,
  // Chief Executive's Office (east silver & west bronze!), and LegCo South Council Wing!
  // Ensures rich sculpted architectural texture in BOTH north Tamar Park & south Harcourt Rd (map-close) shots!
  // =========================================================================
  const louverGeo = window.tamarCgoLouverBay(T);
  const silverLouverList = [];
  const bronzeLouverList = [];
  const legcoLouverList = [];

  // 3A. CGO High Block Bridge North facade (facing Tamar Park, z = 37.65, ry = PI so +Z projects -Z north)
  for (let y = H_LINTEL + 0.4; y <= H_TOTAL - 4.4; y += 4.3) {
    for (let x = -33; x <= 48; x += 6.0) {
      // Leave open sky-garden pergola cutout (x = -23..-9, y >= 113) clear!
      if (y > 112.5 && x > -24 && x < -8) continue;
      silverLouverList.push({ x, y, z: 37.65, ry: PI });
    }
  }
  // 3B. CGO High Block Bridge South facade (facing Harcourt Road & map-close!, z = 98.75, ry = 0)
  for (let y = H_LINTEL + 0.4; y <= H_TOTAL - 4.4; y += 4.3) {
    for (let x = -33; x <= 38; x += 6.0) {
      silverLouverList.push({ x, y, z: 98.75, ry: 0 });
    }
  }
  // 3C. CGO West Wing North (z = 37.65) & South (z = 98.75) upper & mid facade bays
  for (let y = 12.0; y <= H_TOTAL - 4.5; y += 8.6) {
    for (const x of [-62.5, -56.5, -50.5, -44.5]) {
      silverLouverList.push({ x, y, z: 37.65, ry: PI, sy: 2.0 });
      silverLouverList.push({ x, y, z: 98.75, ry: 0, sy: 2.0 });
    }
  }
  // 3D. CGO West Wing Conference Hall west facade (x = -81.25, facing Tim Wa Ave, ry = -PI/2)
  for (let y = 3.0; y <= H_CONF - 4.5; y += 4.3) {
    for (let z = 41.5; z <= 79.5; z += 6.0) {
      silverLouverList.push({ x: -81.25, y, z, ry: -PI / 2 });
    }
  }
  // 3E. CGO South-East Podium Veranda vertical silver louver screen (facing Civic Square, ref_05 left!)
  for (let x = 44; x <= 86; x += 6.0) {
    silverLouverList.push({ x, y: 0.4, z: 91.6, ry: PI, sy: 1.88 });
  }
  // 3F. Chief Executive's Office East facade (silver vertical louvers facing Tamar Park, ref_16!)
  // & West facade (signature warm bronze-brown vertical fins facing Tim Wa Ave, ref_15!)
  for (let z = -34; z <= 8; z += 6.0) {
    // Leave subtle mid-courtyard skylight break on east facade at z = -22 (ref_16!)
    if (Math.abs(z + 22) > 2.5) {
      silverLouverList.push({ x: CEO_X + CEO_W / 2 - 0.1, y: 1.0, z, ry: PI / 2, sy: 5.75 });
    }
    bronzeLouverList.push({ x: CEO_X - CEO_W / 2 + 0.1, y: 5.2, z, ry: -PI / 2, sy: 4.7 });
  }
  // 3G. LegCo South Council Wing west facade facing Tamar Park (ref_01, ref_19 left, matching 18.6m wing height!)
  for (let z = 14; z <= 78; z += 6.0) {
    legcoLouverList.push({ x: -22.65, y: 1.0, z, ry: -PI / 2, sy: 4.18 });
  }

  addInst(cgo, louverGeo, aluBright, silverLouverList, true);
  addInst(ceo, louverGeo, bronzeFin, bronzeLouverList, true);
  addInst(legcoRoot, louverGeo, aluBright, legcoLouverList, true);

  // =========================================================================
  // 4. BLENDER HERO #4: SIGNATURE TAMAR PARK TWIN-POST SLOTTED LIGHT PYLONS
  // Verified from ref_06, ref_13, ref_19! Placed along park paths, portal plaza & promenade.
  // =========================================================================
  const lampGeo = window.tamarLamp(T);
  const lampPts = [
    // Portal & Harcourt Rd south forecourt (visible in south & map-close!)
    [-22, 92, 0], [8, 92, 0], [-22, 74, 0], [8, 74, 0], [-22, 54, 0], [10, 54, 0],
    [-20, 112, 0], [4, 112, 0], [32, 120, 0],
    // Central Tamar Park sloped lawn pathways (ref_06, ref_13, ref_19!)
    [-23, 30, 0.08], [-21, 14, 0.08], [-19, -4, 0.08], [-17, -24, 0.08], [-16, -46, 0.08], [-15, -68, 0.08],
    [12, 26, -0.05], [11, 8, -0.05], [10, -12, -0.05], [10, -34, -0.05], [9, -56, -0.05], [9, -76, -0.05],
    // Lung Wo Road landscaped bridge & North Waterfront Promenade
    [-19, -104, 0.14], [7, -104, 0.04], [-25, -148, 0.14], [6, -148, 0.04],
    [-58, -226, 0.08], [-26, -223, 0.08], [6, -220, 0.08], [38, -217, 0.08], [68, -214, 0.08],
  ];
  const lampList = lampPts.map(([lx, lz, ry]) => ({
    x: lx, y: parkElevation(lx, lz) - 0.04, z: lz, ry,
  }));
  addInst(park, lampGeo, aluBright, lampList, true);

  // =========================================================================
  // 5. BLENDER HERO #5: CEREMONIAL 3D WIND-RIPPLED CIVIC FLAGS & FLAGPOLES
  // 2 at East Wing Forecourt (Civic Square, ref_05) + 2 in front of LegCo Drum (ref_10)!
  // =========================================================================
  const flagGeo = window.tamarCivicFlag(T);
  function makeFlagMat(isHksar) {
    const tex = hk.canvas(512, 340, (c, w, h) => {
      c.fillStyle = "#ce1b24";
      c.fillRect(0, 0, w, h);
      if (isHksar) {
        // Stylized 5-petal white Bauhinia blakeana emblem
        c.save();
        c.translate(w * 0.5, h * 0.5);
        c.fillStyle = "#ffffff";
        for (let k = 0; k < 5; k++) {
          c.save();
          c.rotate((k * 2 * PI) / 5);
          c.beginPath();
          c.ellipse(0, -46, 20, 44, 0.25, 0, PI * 2);
          c.fill();
          c.restore();
        }
        c.restore();
      } else {
        // PRC National Flag 5 golden stars in hoist canton
        const drawStar = (cx, cy, r) => {
          c.beginPath();
          for (let j = 0; j < 10; j++) {
            const rad = j % 2 === 0 ? r : r * 0.4;
            const a = -PI / 2 + (j * PI) / 5;
            if (j === 0) c.moveTo(cx + Math.cos(a) * rad, cy + Math.sin(a) * rad);
            else c.lineTo(cx + Math.cos(a) * rad, cy + Math.sin(a) * rad);
          }
          c.closePath();
          c.fill();
        };
        c.fillStyle = "#ffde3b";
        drawStar(86, 86, 36);
        for (const [sx, sy] of [[150, 44], [176, 74], [174, 114], [148, 144]]) drawStar(sx, sy, 12);
      }
    });
    return new T.MeshStandardMaterial({ map: tex, roughness: 0.55, metalness: 0.04 });
  }
  const prcFlagMat = makeFlagMat(false);
  const hkFlagMat = makeFlagMat(true);

  const flagSites = [
    // East Wing Forecourt raised circular dais (ref_05: PRC & HKSAR flags flanking centered emblems parallel to East Wing!)
    { x: FC_X - 0.55, y: 0.55, z: FC_Z - 2.15, h: 14.5, ry: 0.35, hk: false },
    { x: FC_X + 0.55, y: 0.55, z: FC_Z + 2.15, h: 14.5, ry: 0.35, hk: true },
    // LegCo North Lawn in front of Chamber drum (ref_10: PRC & HKSAR flags)
    { x: 37.5, y: 0.45, z: -79.2, h: 13.0, ry: -0.25, hk: false },
    { x: 43.2, y: 0.45, z: -78.0, h: 13.0, ry: -0.25, hk: true },
  ];
  for (const f of flagSites) {
    // Tapered white flagpole + spherical gold finial + base collar
    addCyl(ground, whiteTrim, f.x, f.y + f.h / 2, f.z, 0.075, 0.13, f.h, 12);
    addCyl(ground, graniteDark, f.x, f.y + 0.18, f.z, 0.28, 0.34, 0.36, 12);
    const fin = new T.Mesh(new T.SphereGeometry(0.16, 10, 8), goldMat);
    fin.position.set(f.x, f.y + f.h + 0.12, f.z);
    ground.add(fin);
    // Blender 3D wind-rippled flag cloth
    const cloth = new T.Mesh(flagGeo, f.hk ? hkFlagMat : prcFlagMat);
    cloth.position.set(f.x, f.y + f.h - 0.18, f.z);
    cloth.rotation.y = f.ry;
    cloth.castShadow = true;
    ground.add(cloth);
  }

  // =========================================================================
  // 6. REAL PERMANENT SIGNAGE, EMBLEMS & ARCHITECTURAL WAYFINDING
  // Verified from ref_05 (East Wing Forecourt), ref_10 & ref_22 (LegCo), ref_15 (CEO)
  // =========================================================================
  function makeSignPanel(w, h, paintFn) {
    const tex = hk.canvas(1024, Math.max(128, Math.round(1024 * (h / w))), paintFn);
    const mat = new T.MeshStandardMaterial({ map: tex, roughness: 0.36, metalness: 0.18 });
    return new T.Mesh(new T.PlaneGeometry(w, h), mat);
  }

  // 6A. East Wing Main Entrance PRC National Emblem & HKSAR Bauhinia Emblem (ref_05!)
  const emblemMatPrc = new T.MeshStandardMaterial({
    map: hk.canvas(256, 256, (c, w, h) => {
      c.clearRect(0, 0, w, h);
      c.fillStyle = "#c81d25";
      c.beginPath(); c.arc(128, 128, 118, 0, PI * 2); c.fill();
      c.strokeStyle = "#e8be4a"; c.lineWidth = 18; c.stroke();
      c.fillStyle = "#e8be4a";
      c.fillRect(68, 134, 120, 46);
      c.fillRect(88, 102, 80, 32);
      c.beginPath(); c.arc(128, 72, 16, 0, PI * 2); c.fill();
    }),
    transparent: true, roughness: 0.3, metalness: 0.5,
  });
  const emblemMatHk = new T.MeshStandardMaterial({
    map: hk.canvas(256, 256, (c, w, h) => {
      c.clearRect(0, 0, w, h);
      c.fillStyle = "#c81d25";
      c.beginPath(); c.arc(128, 128, 114, 0, PI * 2); c.fill();
      c.strokeStyle = "#ffffff"; c.lineWidth = 12; c.stroke();
      c.fillStyle = "#ffffff";
      c.translate(128, 128);
      for (let k = 0; k < 5; k++) {
        c.save(); c.rotate((k * 2 * PI) / 5);
        c.beginPath(); c.ellipse(0, -40, 16, 36, 0.25, 0, PI * 2); c.fill();
        c.restore();
      }
    }),
    transparent: true, roughness: 0.32, metalness: 0.2,
  });
  // Mounted DEAD CENTER aligned with East Wing Forecourt circular dais & flanked cleanly by the twin flagpoles (lz = -8.83, ref_05!)
  const prcDisc = new T.Mesh(new T.PlaneGeometry(1.75, 1.75), emblemMatPrc);
  prcDisc.position.set(14.96, 5.95, -8.83);
  prcDisc.rotation.y = PI / 2;
  ewGroup.add(prcDisc);
  const hkDisc = new T.Mesh(new T.PlaneGeometry(1.25, 1.25), emblemMatHk);
  hkDisc.position.set(9.45, 3.85, -8.83);
  hkDisc.rotation.y = PI / 2;
  ewGroup.add(hkDisc);
  // Crisp glass entrance doors & vertical mullions along East Wing Forecourt lobby (ref_05!)
  for (let zi = -28; zi <= 28; zi += 3.5) {
    addBox(ewGroup, aluBright, 8.35, 2.7, zi, 0.14, 5.4, 0.14);
  }

  // 6B. East Wing Forecourt Charcoal Entrance Totem Sign ("政府總部 CENTRAL GOVERNMENT OFFICES", ref_05 bottom-right!)
  // Oriented cleanly toward Tim Mei Ave / forecourt camera so text reads crisply!
  addBox(ground, aluDark, 79.2, 1.85, 84.5, 0.48, 3.6, 2.3, 0.25);
  addBox(ground, lobbyGlass, 75.8, 1.5, 86.4, 3.6, 2.9, 2.8, 0.25);
  addBox(ground, aluDark, 75.8, 3.0, 86.4, 3.9, 0.24, 3.1, 0.25);
  const cgoTotemFace = makeSignPanel(2.1, 3.1, (c, w, h) => {
    c.fillStyle = "#252b30";
    c.fillRect(0, 0, w, h);
    c.fillStyle = "#d4a644";
    c.beginPath(); c.moveTo(w * 0.82, h * 0.14); c.lineTo(w * 0.90, h * 0.22);
    c.lineTo(w * 0.82, h * 0.30); c.lineTo(w * 0.74, h * 0.22); c.fill();
    c.fillStyle = "#f2f4f5";
    c.font = "700 130px 'Noto Sans TC', 'PingFang HK', sans-serif";
    c.fillText("政", w * 0.10, h * 0.24);
    c.fillText("府", w * 0.10, h * 0.40);
    c.fillText("總", w * 0.10, h * 0.56);
    c.fillText("部", w * 0.10, h * 0.72);
    c.font = "600 66px system-ui, sans-serif";
    c.fillText("CENTRAL", w * 0.34, h * 0.46);
    c.fillText("GOVERNMENT", w * 0.34, h * 0.54);
    c.fillText("OFFICES", w * 0.34, h * 0.62);
  });
  cgoTotemFace.position.set(79.48, 1.9, 84.42);
  cgoTotemFace.rotation.y = PI / 2 + 0.25;
  ground.add(cgoTotemFace);

  // 6C. Harcourt Road South Main Architectural Sign Wall ("政府總部 CENTRAL GOVERNMENT OFFICES")
  // Facing south (+Z, visible in south & map-close views!)
  addBox(ground, aluDark, -7.0, 1.55, 110.2, 13.4, 2.7, 0.55);
  const cgoSouthSign = makeSignPanel(12.8, 2.2, (c, w, h) => {
    c.fillStyle = "#262d33";
    c.fillRect(0, 0, w, h);
    c.fillStyle = "#d9dfe3";
    c.fillRect(0, 0, w, 10);
    c.fillRect(0, h - 10, w, 10);
    c.fillStyle = "#f5f7f8";
    c.textAlign = "center";
    c.font = "700 72px 'Noto Sans TC', 'PingFang HK', sans-serif";
    c.fillText("政 府 總 部", w / 2, h * 0.48);
    c.font = "600 38px system-ui, sans-serif";
    c.fillText("CENTRAL GOVERNMENT OFFICES", w / 2, h * 0.82);
  });
  cgoSouthSign.position.set(-7.0, 1.58, 110.50);
  ground.add(cgoSouthSign);

  // 6D. Legislative Council Complex Permanent Illuminated Entrance Fascia ("立法會綜合大樓 LEGISLATIVE COUNCIL COMPLEX")
  // Mounted prominently at the LegCo Chamber colonnade entrance ("鼓底") — front lawn stays 100% open & clean like ref_10!
  addBox(legcoRoot, aluDark, 0, 4.35, -16.85, 13.6, 1.72, 0.42);
  const legcoSign = makeSignPanel(13.2, 1.56, (c, w, h) => {
    c.fillStyle = "#22292f";
    c.fillRect(0, 0, w, h);
    // LegCo "立" emblem badge on left
    c.fillStyle = "#c8a350";
    c.fillRect(28, 18, 92, 92);
    c.fillStyle = "#22292f";
    c.textAlign = "center";
    c.font = "700 66px 'Noto Sans TC', serif";
    c.fillText("立", 74, 88);
    c.fillStyle = "#f5f6f4";
    c.textAlign = "left";
    c.font = "700 52px 'Noto Sans TC', 'PingFang HK', sans-serif";
    c.fillText("立 法 會 綜 合 大 樓", 148, 62);
    c.font = "600 32px system-ui, sans-serif";
    c.fillText("LEGISLATIVE COUNCIL COMPLEX", 148, 106);
  });
  legcoSign.position.set(0, 4.35, -17.08);
  legcoSign.rotation.y = PI;
  legcoRoot.add(legcoSign);

  // Clean street-facing LegCo architectural sign along Legislative Council Road sidewalk edge (east side, clear of drum plaza)
  const legcoStreetSign = new T.Group();
  legcoStreetSign.position.set(89.5, 0.25, -40.0);
  legcoStreetSign.rotation.y = PI / 2 + LEGCO_RY;
  addBox(legcoStreetSign, aluDark, 0, 1.15, 0, 5.4, 1.85, 0.36);
  const legcoStreetFace = legcoSign.clone();
  legcoStreetFace.scale.set(0.39, 1.0, 1);
  legcoStreetFace.position.set(0, 1.15, 0.20);
  legcoStreetFace.rotation.y = 0;
  legcoStreetSign.add(legcoStreetFace);
  ground.add(legcoStreetSign);

  // 6E. Chief Executive's Office Permanent Entrance Plinth Sign ("行政長官辦公室 CHIEF EXECUTIVE'S OFFICE", ref_15)
  addBox(ground, aluDark, CEO_X - 9.5, 1.35, CEO_Z - CEO_D / 2 - 4.5, 5.6, 2.0, 0.42);
  const ceoSign = makeSignPanel(5.2, 1.65, (c, w, h) => {
    c.fillStyle = "#252c31";
    c.fillRect(0, 0, w, h);
    c.fillStyle = "#f4f6f7";
    c.textAlign = "center";
    c.font = "700 104px 'Noto Sans TC', 'PingFang HK', sans-serif";
    c.fillText("行政長官辦公室", w / 2, h * 0.48);
    c.font = "600 50px system-ui, sans-serif";
    c.fillText("CHIEF EXECUTIVE'S OFFICE", w / 2, h * 0.80);
  });
  ceoSign.position.set(CEO_X - 9.5, 1.35, CEO_Z - CEO_D / 2 - 4.74);
  ceoSign.rotation.y = PI;
  ground.add(ceoSign);

  // =========================================================================
  // 7. ARCHITECTURAL STREET & PARK DETAILS (Pond Planters, Pergolas, Railings, Benches, CEO Fence)
  // =========================================================================
  // 7A. Curved pale precast concrete retaining walls & lime-green hedges along Reflection Ponds & LegCo Lawn (ref_06, ref_13)
  for (let i = 0; i < 8; i++) {
    const zc = -42 + i * 7.2;
    const xc = -24.2 - Math.sin((i / 7) * PI) * 2.2;
    addBox(park, concreteMat, xc, 0.55, zc, 0.42, 0.92, 7.2, 0.08 * Math.cos((i / 7) * PI));
    addBox(park, hedgeMat, xc + 0.85, 0.68, zc, 1.35, 0.65, 7.0, 0.08 * Math.cos((i / 7) * PI));
  }
  // Continuous aligned concrete retaining wall & manicured hedge along LegCo west lawn edge (local to legcoRoot -> ZERO sawtooth!)
  addBox(legcoRoot, concreteMat, -25.2, 0.50, 44.0, 0.46, 0.88, 76.0);
  addBox(legcoRoot, hedgeMat, -24.1, 0.64, 44.0, 1.65, 0.66, 75.5);

  // Subtle pale granite curb borders framing the CGO portal green carpet & Harcourt Rd step handrails
  addBox(ground, graniteLight, -29.3, 1.35, 66.0, 0.55, 2.5, 58.0);
  addBox(ground, graniteLight, 15.6, 1.35, 66.0, 0.55, 2.5, 56.0);
  for (const hx of [-26.5, -14.0, -1.5, 11.0]) {
    const rail = new T.Mesh(new T.BoxGeometry(0.10, 0.95, 12.4), aluBright);
    rail.position.set(hx, 1.55, 102.5);
    rail.rotation.x = 0.20;
    ground.add(rail);
  }
  // Low red-orange Ixora flowerbed border in front of CEO Office north plaza (ref_15!)
  const flowerMat = new T.MeshStandardMaterial({ color: 0xc8442e, roughness: 0.85 });
  addBox(park, hedgeMat, CEO_X + 10.5, 0.45, CEO_Z - CEO_D / 2 - 12.0, 14.0, 0.55, 2.4);
  addBox(park, flowerMat, CEO_X + 10.5, 0.76, CEO_Z - CEO_D / 2 - 12.4, 13.4, 0.18, 1.1);

  // 7B. Tamar Park Slatted Aluminium Shade Pavilions / Pergolas (ref_01 bottom-right, ref_16 bottom-right!)
  for (const [px, pz, ry] of [[-26, 26, 0.0], [-28, -56, 0.12], [28, -148, -0.25], [-46, -196, 0.1]]) {
    const py = parkElevation(px, pz);
    addBox(park, aluBright, px, py + 3.2, pz, 7.6, 0.22, 4.2, ry);
    for (const sx of [-3.4, 3.4]) {
      for (const sz of [-1.7, 1.7]) {
        addBox(park, aluBright, px + sx * Math.cos(ry) - sz * Math.sin(ry), py + 1.6, pz + sx * Math.sin(ry) + sz * Math.cos(ry), 0.22, 3.2, 0.22, ry);
      }
    }
    addBox(park, woodDeckMat, px, py + 0.48, pz, 5.4, 0.48, 0.85, ry);
  }

  // 7C. Chief Executive's Office North-West Brushed Light-Grey Vertical Slatted Security Fence & Glass Guardhouse (ref_15!)
  const fenceZ = CEO_Z - CEO_D / 2 - 11.2;
  addBox(ceo, aluBright, CEO_X - 6.0, 2.85, fenceZ, 18.0, 0.14, 0.14);
  addBox(ceo, aluBright, CEO_X - 6.0, 0.52, fenceZ, 18.0, 0.14, 0.14);
  addBox(ceo, concreteMat, CEO_X - 6.0, 0.34, fenceZ, 18.2, 0.36, 0.32);
  const picketGeo = new T.BoxGeometry(0.06, 2.55, 0.09);
  const picketList = [];
  for (let fx = CEO_X - 14.8; fx <= CEO_X + 2.8; fx += 0.42) {
    picketList.push({ x: fx, y: 1.68, z: fenceZ });
  }
  addInst(ceo, picketGeo, aluBright, picketList, true);
  addBox(ceo, lobbyGlass, CEO_X - 15.6, 1.55, CEO_Z - CEO_D / 2 - 9.2, 2.8, 3.0, 2.8);
  addBox(ceo, aluBright, CEO_X - 15.6, 3.12, CEO_Z - CEO_D / 2 - 9.2, 3.1, 0.22, 3.1);

  // 7D. Victoria Harbour Waterfront Promenade Stainless-Steel Railing & Timber Benches
  const railPts = 22;
  for (let i = 0; i < railPts; i++) {
    const t = i / (railPts - 1);
    const rx = -84 + t * 170;
    const rz = -233.6 + t * 13.8;
    addBox(park, aluBright, rx, 1.02, rz, 0.08, 1.08, 0.08);
    if (i % 3 === 1) {
      addBox(park, woodDeckMat, rx, 0.72, rz + 3.6, 3.2, 0.44, 0.72, -0.08);
    }
  }
  // Continuous top handrail bar along waterfront seawall
  addBox(park, aluBright, 1, 1.52, -226.7, 171, 0.09, 0.09, -0.081);

  // 7E. Lung Wo Road Crisp White Dashed Lane Markings & Central Concrete Median
  addBox(roads, concreteMat, -67, 0.28, -111, 44, 0.36, 1.2, 0.04);
  addBox(roads, concreteMat, 60, 0.28, -111, 64, 0.36, 1.2, 0.04);
  for (const laneZ of [-117, -105]) {
    for (let lx = -86; lx <= -48; lx += 8) addBox(roads, whiteTrim, lx, 0.16, laneZ, 3.6, 0.04, 0.22, 0.04);
    for (let lx = 30; lx <= 88; lx += 8) addBox(roads, whiteTrim, lx, 0.16, laneZ, 3.6, 0.04, 0.22, 0.04);
  }

  // 7F. CGO Portal Sky-Court Interior Glazed Lining & Rooftop Pergola Ribs (ref_04, ref_07, ref_21)
  addBox(cgo, lobbyGlass, -31.1, (H_LINTEL + H_TOTAL) / 2, 67.2, 0.35, H_TOTAL - H_LINTEL - 1.5, 24.4);
  // Crisp roof trellis bars across High Block Bridge top (aerial_tamar.png)
  for (let xr = -34; xr <= 46; xr += 8) {
    addBox(cgo, aluBright, xr, H_TOTAL + 0.9, 46.35, 0.35, 0.65, 16.8);
    if (xr <= 38) addBox(cgo, aluBright, xr, H_TOTAL + 0.9, 89.1, 0.35, 0.65, 18.6);
  }

  // =========================================================================
  // 8. NIGHT LIGHTING GROUP (toggled cleanly by setPreviewView("night"), ref_12, ref_22!)
  // =========================================================================
  const warmGlow = new T.MeshBasicMaterial({ color: 0xffc66e });
  const coolGlow = new T.MeshBasicMaterial({ color: 0xffeacc });
  const amberGlow = new T.MeshBasicMaterial({ color: 0xff9f3a });

  // Warm golden interior Chamber light ring inside LegCo Drum (ref_12, ref_22!)
  const legcoGlow = new T.Group();
  legcoGlow.position.set(consts.DRUM_X, 0, consts.DRUM_Z);
  legcoGlow.rotation.y = LEGCO_RY;
  nightGroup.add(legcoGlow);
  for (const yRing of [9.2, 13.4, 18.6]) {
    const gRing = new T.TorusGeometry(19.6, 0.36, 6, 36);
    gRing.rotateX(PI / 2);
    const m = new T.Mesh(gRing, amberGlow);
    m.position.y = yRing;
    legcoGlow.add(m);
  }
  // Illuminated LegCo entrance sign glow bar & ground colonnade uplights
  addBox(legcoGlow, warmGlow, 0, 5.15, -17.0, 14.5, 0.22, 0.42);
  for (let i = 0; i < 8; i++) {
    const a = (i / 7) * PI;
    addBox(legcoGlow, warmGlow, Math.cos(a) * 20.6, 5.2, -Math.sin(a) * 20.6, 1.4, 0.20, 0.42);
  }

  // Illuminated CGO High Block Portal Soffit perimeter architectural light strips & warm office bands
  addBox(nightGroup, coolGlow, 7.5, H_SOFFIT - 0.08, 38.2, 86.0, 0.28, 0.55);
  addBox(nightGroup, coolGlow, 2.65, H_SOFFIT - 0.08, 98.2, 76.0, 0.28, 0.55);
  addBox(nightGroup, coolGlow, -31.2, 48.0, 38.0, 0.45, 92.0, 0.45);
  // Warm illuminated interior bands across West Wing & High Block Bridge
  for (const yf of [22, 44, 66, 86, 108, 116]) {
    addBox(nightGroup, warmGlow, -52.0, yf, 37.55, 24.0, 0.65, 0.2);
  }
  for (const yf of [105, 111, 117]) {
    addBox(nightGroup, warmGlow, 14.0, yf, 37.55, 58.0, 0.55, 0.2);
  }
  // CEO Office glowing interior floor bands behind ceremonial atrium mullions (recessed behind glass, never a flat yellow wall!)
  for (const yc of [7.2, 12.5, 17.8, 22.4]) {
    addBox(nightGroup, warmGlow, CEO_X, yc, CEO_Z - CEO_D / 2 + 5.6, 20.5, 0.45, 0.45);
  }
  addBox(nightGroup, coolGlow, CEO_X + 2.2, 5.42, CEO_Z - CEO_D / 2 - 2.6, 18.0, 0.14, 0.35);
  // Glowing luminaire slot diffusers inside all Tamar Park twin-post light pylons
  const glowSlotGeo = new T.BoxGeometry(0.14, 0.65, 0.16);
  const glowSlots = lampList.map(l => ({ x: l.x, y: l.y + 4.05, z: l.z, ry: l.ry }));
  addInst(nightGroup, glowSlotGeo, warmGlow, glowSlots, false);
};
