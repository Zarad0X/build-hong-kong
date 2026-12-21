/* Ocean Park Hong Kong · Close-Up & Viewer Details (mapExterior + viewer)
 * Mounts all 5 Blender 5.2.6 LTS sculpted geometries identically in mapExterior & viewer,
 * plus verified permanent park signage, mosaic marine sculptures, Lagoon fountains, Cable Car trusses & gondolas,
 * brick-hill Seahorse emblem, and evening illumination.
 */
window.buildOceanParkCloseDetails = function buildOceanParkCloseDetails(ctx) {
  const { T, hk, rand, groups, mats, helpers, geom } = ctx;
  const { gEntrance, gArcades, gAquarium, gCableStation, gPodium, gLagoon, gHillCable, gNight } = groups;
  const { addBox, addCyl, pushInst, sx, hillHeight } = helpers;
  const {
    Y_PLAZA, Y_WATER, Y_WF, CANOPY_X, CANOPY_Z, PLAZA_X, PLAZA_Z,
    DOME_X, DOME_Z, LAGOON_X, LAGOON_Z,
    CC_X, CC_Z, CC_AZ, PYLON1_CENTERS, gondolaPlacements,
  } = geom;
  const PI = Math.PI;

  function signPlane(parent, w, h, x, y, z, ry, drawFn, opts = {}) {
    const cw = opts.cw || 512, ch = opts.ch || 256;
    const tex = hk.canvas(cw, ch, drawFn);
    tex.anisotropy = 4;
    const m = new T.MeshStandardMaterial({
      map: tex,
      roughness: opts.roughness ?? 0.42,
      metalness: opts.metalness ?? 0.08,
      transparent: Boolean(opts.transparent),
      alphaTest: opts.alphaTest ?? 0,
      side: opts.doubleSide ? T.DoubleSide : T.FrontSide,
      emissive: new T.Color(opts.emissive || "#000000"),
      emissiveIntensity: opts.emissiveIntensity ?? 0,
    });
    const mesh = new T.Mesh(new T.PlaneGeometry(w, h), m);
    mesh.position.set(x, y, z);
    mesh.rotation.y = ry;
    if (opts.rx) mesh.rotation.x = opts.rx;
    if (opts.rz) mesh.rotation.z = opts.rz;
    parent.add(mesh);
    return mesh;
  }

  function drawSeahorseEmblem(c, cx, cy, s, strokeCol, fillCol) {
    c.save();
    c.translate(cx, cy);
    c.scale(s, s);
    c.strokeStyle = strokeCol;
    c.lineWidth = 4.5;
    c.beginPath();
    c.arc(0, 0, 44, 0, PI * 2);
    c.stroke();
    c.fillStyle = fillCol;
    c.beginPath();
    c.moveTo(-36, 18);
    c.quadraticCurveTo(-18, 8, 0, 18);
    c.quadraticCurveTo(18, 28, 36, 16);
    c.lineTo(34, 26);
    c.quadraticCurveTo(16, 36, 0, 26);
    c.quadraticCurveTo(-18, 18, -34, 28);
    c.closePath();
    c.fill();
    c.fillStyle = strokeCol;
    c.beginPath();
    c.moveTo(-2, -32);
    c.quadraticCurveTo(10, -34, 12, -24);
    c.quadraticCurveTo(14, -14, 18, -6);
    c.quadraticCurveTo(26, -12, 24, 0);
    c.quadraticCurveTo(22, 10, 12, 12);
    c.quadraticCurveTo(16, 28, 4, 34);
    c.quadraticCurveTo(-12, 38, -14, 26);
    c.quadraticCurveTo(-14, 18, -6, 18);
    c.quadraticCurveTo(-2, 20, -4, 25);
    c.quadraticCurveTo(4, 27, 6, 20);
    c.quadraticCurveTo(-10, 12, -10, -4);
    c.quadraticCurveTo(-10, -14, -4, -18);
    c.lineTo(-22, -16);
    c.lineTo(-22, -22);
    c.lineTo(-6, -24);
    c.closePath();
    c.fill();
    c.fillStyle = fillCol;
    c.beginPath();
    c.arc(-2, -24, 2.4, 0, PI * 2);
    c.fill();
    c.restore();
  }

  // =========================================================================
  // 1. BLENDER ASSET #1: MAIN ENTRANCE 6-PEAK WAVE-TENSION PTFE CANOPY
  //    + EXPOSED SPACE-TRUSS + 3D "Ocean Park Hong Kong" WHISKERS ARCH SIGN
  //    + BLENDER ASSET #5: TWIN SCULPTED SEAHORSE WELCOME GUARDIANS
  // =========================================================================
  if (typeof window.oceanParkEntranceCanopy === "function") {
    const canopyMesh = new T.Mesh(window.oceanParkEntranceCanopy(T), mats.mCanopyPTFE);
    canopyMesh.position.set(CANOPY_X, Y_PLAZA, CANOPY_Z);
    gEntrance.add(canopyMesh);
  }

  for (let i = -5; i <= 5; i++) {
    const x0 = CANOPY_X + i * 4.1;
    const u = (i * 4.1) / 25.15;
    const zArch = Y_PLAZA + 7.2 + 4.1 * (1 - u * u);
    addBox(gEntrance, mats.mSteelWhite, x0, zArch - 0.55, CANOPY_Z + 5.2, 0.14, 1.4, 0.14, 0, 0, i % 2 ? 0.45 : -0.45);
    addBox(gEntrance, mats.mSteelWhite, x0, zArch - 0.55, CANOPY_Z - 5.2, 0.14, 1.4, 0.14, 0, 0, i % 2 ? -0.45 : 0.45);
    if (Math.abs(i) <= 4) {
      addCyl(gEntrance, mats.mKioskDark, x0, zArch - 1.35, CANOPY_Z + 4.8, 0.24, 0.52, 0.35, 0, false);
      addCyl(gEntrance, mats.mKioskDark, x0, zArch - 1.35, CANOPY_Z - 3.6, 0.22, 0.48, -0.35, 0, false);
    }
  }

  // Iconic 3D Crown Arch Sign: "Ocean Park / Hong Kong / 香港海洋公園" + Whiskers Sea Lion
  {
    const xS = CANOPY_X, yS = Y_PLAZA + 14.55, zS = CANOPY_Z + 9.4;
    for (const ox of [-6.8, -2.8, 2.8, 6.8]) {
      addCyl(gEntrance, mats.mSteelWhite, xS + ox, yS - 1.5, zS - 0.35, 0.16, 4.4, 0, 0, false);
    }
    addBox(gEntrance, mats.mSteelWhite, xS, yS - 0.5, zS - 0.42, 15.2, 0.22, 0.22);
    addBox(gEntrance, mats.mSteelWhite, xS, yS + 1.2, zS - 0.42, 13.6, 0.22, 0.22);

    signPlane(gEntrance, 19.6, 6.8, xS, yS + 0.4, zS, 0, (c, w, h) => {
      c.clearRect(0, 0, w, h);
      c.save();
      c.font = "900 132px 'Georgia', serif";
      c.textAlign = "center";
      c.textBaseline = "middle";
      c.save();
      c.translate(w * 0.24, h * 0.50);
      c.rotate(-0.12);
      c.lineWidth = 18; c.strokeStyle = "#c99b38"; c.strokeText("Ocean", 0, 0);
      c.lineWidth = 8; c.strokeStyle = "#112c50"; c.strokeText("Ocean", 0, 0);
      c.fillStyle = "#1c62ad"; c.fillText("Ocean", 0, 0);
      c.font = "italic 900 44px 'Arial', sans-serif";
      c.lineWidth = 8; c.strokeStyle = "#ffffff"; c.strokeText("Hong Kong", 22, 76);
      c.fillStyle = "#c2241e"; c.fillText("Hong Kong", 22, 76);
      c.restore();

      c.save();
      c.translate(w * 0.77, h * 0.46);
      c.rotate(0.05);
      c.font = "900 132px 'Georgia', serif";
      c.lineWidth = 18; c.strokeStyle = "#c99b38"; c.strokeText("Park", 0, 0);
      c.lineWidth = 8; c.strokeStyle = "#112c50"; c.strokeText("Park", 0, 0);
      c.fillStyle = "#1c62ad"; c.fillText("Park", 0, 0);
      c.font = "900 40px 'Noto Sans CJK TC', 'Microsoft JhengHei', sans-serif";
      c.lineWidth = 8; c.strokeStyle = "#ffffff"; c.strokeText("香港海洋公園", 0, 74);
      c.fillStyle = "#c2241e"; c.fillText("香港海洋公園", 0, 74);
      c.restore();

      const mx = w * 0.515, my = h * 0.46;
      c.beginPath(); c.arc(mx, my + 24, 68, 0, PI * 2);
      c.fillStyle = "#5a4626"; c.fill();
      c.lineWidth = 16; c.strokeStyle = "#d4a644"; c.stroke();
      c.beginPath(); c.ellipse(mx, my + 12, 46, 56, -0.1, 0, PI * 2);
      c.fillStyle = "#f2f5f8"; c.fill();
      c.fillStyle = "#1c5da6";
      c.fillRect(mx - 42, my + 4, 84, 16);
      c.fillRect(mx - 38, my + 32, 76, 16);
      c.beginPath(); c.moveTo(mx - 36, my - 18); c.quadraticCurveTo(mx, my + 14, mx + 36, my - 16);
      c.lineTo(mx + 18, my - 30); c.lineTo(mx - 22, my - 30); c.closePath();
      c.fillStyle = "#d12420"; c.fill();
      c.beginPath(); c.ellipse(mx + 56, my - 32, 42, 16, -0.55, 0, PI * 2);
      c.fillStyle = "#9fb3c4"; c.fill();
      c.beginPath(); c.ellipse(mx - 8, my - 56, 26, 30, -0.18, 0, PI * 2);
      c.fillStyle = "#a5b8c8"; c.fill();
      c.beginPath(); c.ellipse(mx - 16, my - 88, 22, 12, -0.3, 0, PI * 2);
      c.fillStyle = "#ffffff"; c.fill();
      c.strokeStyle = "#d4eefc"; c.lineWidth = 5;
      for (let k = -2; k <= 2; k++) {
        c.beginPath(); c.moveTo(mx + 34, my + 18);
        c.quadraticCurveTo(mx + 58 + k * 6, my - 10, mx + 72 + k * 8, my + 24); c.stroke();
      }
      c.restore();
    }, { cw: 1024, ch: 360, transparent: true, alphaTest: 0.15, doubleSide: true });
  }

  // Twin Sculpted Ceramic Mosaic Seahorse Welcome Guardians (Blender oceanParkEntranceSeahorse ×2)
  if (typeof window.oceanParkEntranceSeahorse === "function") {
    const seaGeo = window.oceanParkEntranceSeahorse(T);
    const mkMosaicMat = (bgHex, spotHex, accentHex) => {
      const tex = hk.canvas(256, 256, (c, w, h) => {
        c.fillStyle = bgHex;
        c.fillRect(0, 0, w, h);
        for (let y = 16; y < h; y += 36) {
          for (let x = 16; x < w; x += 36) {
            c.beginPath(); c.arc(x + ((y / 36) % 2) * 14, y, 12, 0, PI * 2);
            c.fillStyle = "#f4f2ec"; c.fill();
            c.beginPath(); c.arc(x + ((y / 36) % 2) * 14, y, 8, 0, PI * 2);
            c.fillStyle = (x + y) % 72 === 0 ? accentHex : spotHex; c.fill();
          }
        }
      });
      tex.wrapS = tex.wrapT = T.RepeatWrapping;
      return new T.MeshStandardMaterial({ color: "#ffffff", map: tex, roughness: 0.30, metalness: 0.08 });
    };
    const mSeahorseLeft = mkMosaicMat("#e57424", "#1b8a6b", "#1c62ad");
    const mSeahorseRight = mkMosaicMat("#c83868", "#1d8c98", "#22468a");

    for (const [px, pz, matSH, mirror] of [
      [CANOPY_X - 10.6, CANOPY_Z + 7.2, mSeahorseLeft, 1],
      [CANOPY_X + 10.6, CANOPY_Z + 7.2, mSeahorseRight, -1],
    ]) {
      const ped = new T.Mesh(new T.CylinderGeometry(0.95, 1.38, 2.55, 8), mats.mSandstone);
      ped.position.set(px, Y_PLAZA + 1.28, pz);
      gEntrance.add(ped);
      addBox(gEntrance, mats.mGoldTrim, px, Y_PLAZA + 1.45, pz + 1.15, 0.72, 1.05, 0.08);
      const fig = new T.Mesh(seaGeo, matSH);
      fig.position.set(px, Y_PLAZA + 2.52, pz);
      fig.scale.set(mirror, 1, 1);
      gEntrance.add(fig);
    }
  }

  // Permanent Welcome Monument with Classic Blue-and-White Seahorse Emblem & Uncut "香港海洋公園 OCEAN PARK HONG KONG"
  {
    const mx = PLAZA_X + 15.0, mz = PLAZA_Z - 16.5;
    addBox(gEntrance, mats.mSandstoneWarm, mx, Y_PLAZA + 0.35, mz, 8.0, 0.70, 2.2, 0.24);
    addBox(gEntrance, mats.mOceanBlue, mx, Y_PLAZA + 2.15, mz, 7.2, 2.95, 0.65, 0.24);
    addBox(gEntrance, mats.mGoldTrim, mx, Y_PLAZA + 3.68, mz, 7.4, 0.16, 0.75, 0.24);
    for (const [sgn, off] of [[1, 0.36], [-1, -0.36]]) {
      signPlane(gEntrance, 6.9, 2.7, mx + Math.sin(0.24) * off, Y_PLAZA + 2.15, mz + Math.cos(0.24) * off, sgn > 0 ? 0.24 : 0.24 + PI, (c, w, h) => {
        const g = c.createLinearGradient(0, 0, w, h);
        g.addColorStop(0, "#0e437d");
        g.addColorStop(1, "#186bb5");
        c.fillStyle = g;
        c.fillRect(0, 0, w, h);
        c.strokeStyle = "#e0b636";
        c.lineWidth = 6;
        c.strokeRect(8, 8, w - 16, h - 16);
        drawSeahorseEmblem(c, 108, h * 0.50, 1.48, "#ffffff", "#0e437d");
        c.fillStyle = "#ffffff";
        c.textAlign = "left";
        c.textBaseline = "middle";
        c.font = "900 68px 'Noto Sans CJK TC', 'Microsoft JhengHei', sans-serif";
        c.fillText("香港海洋公園", 198, h * 0.38);
        c.font = "800 35px 'Arial', sans-serif";
        c.fillStyle = "#d8eeff";
        c.fillText("OCEAN PARK HONG KONG", 200, h * 0.72);
      }, { cw: 768, ch: 320 });
    }
  }

  // Entrance Forecourt Plaza Vibrant Ceramic-Mosaic Marine Fountain & Sculptures (entrance_2024_fountain.jpg)
  {
    const fx = PLAZA_X, fz = PLAZA_Z - 2.0;
    const fishTex = hk.canvas(256, 256, (c, w, h) => {
      c.fillStyle = "#d63024";
      c.fillRect(0, 0, w, h);
      for (let y = 18; y < h; y += 38) {
        for (let x = 18; x < w; x += 38) {
          c.beginPath(); c.arc(x + ((y / 38) % 2) * 16, y, 13, 0, PI * 2);
          c.fillStyle = "#f4f4ef"; c.fill();
          c.beginPath(); c.arc(x + ((y / 38) % 2) * 16, y, 8, 0, PI * 2);
          c.fillStyle = (x + y) % 76 === 0 ? "#8a7a5c" : "#d63024"; c.fill();
        }
      }
    });
    const mFishMosaic = new T.MeshStandardMaterial({ color: "#ffffff", map: fishTex, roughness: 0.28, metalness: 0.08 });
    const yellowTex = hk.canvas(256, 256, (c, w, h) => {
      c.fillStyle = "#f4f2ea";
      c.fillRect(0, 0, w, h);
      c.fillStyle = "#e6b822";
      for (let y = 0; y < h; y += 28) c.fillRect(0, y, w, 14);
      for (let i = 0; i < 18; i++) {
        c.beginPath(); c.arc((i * 47) % w, (i * 71) % h, 12, 0, PI * 2);
        c.fillStyle = "#1c62ad"; c.fill();
        c.beginPath(); c.arc((i * 47) % w, (i * 71) % h, 7, 0, PI * 2);
        c.fillStyle = "#e6b822"; c.fill();
      }
    });
    const mYellowMosaic = new T.MeshStandardMaterial({ color: "#ffffff", map: yellowTex, roughness: 0.30 });
    const mFishWhite = new T.MeshStandardMaterial({ color: "#f2f1eb", roughness: 0.34 });
    const mOctoBlue = new T.MeshStandardMaterial({ color: "#1c5ea8", roughness: 0.34 });
    const mOrangeEye = new T.MeshStandardMaterial({ color: "#e67c1c", roughness: 0.28 });
    const mJetWater = new T.MeshStandardMaterial({ color: "#dff6fc", roughness: 0.14, transparent: true, opacity: 0.72 });

    // Mosaic spotted leaping fish sculpture with prominent eyes, smiling lips & striped forked tail
    const body = new T.Mesh(new T.SphereGeometry(2.15, 18, 14), mFishMosaic);
    body.scale.set(1.38, 1.04, 0.84);
    body.position.set(fx, Y_PLAZA + 2.08, fz);
    gEntrance.add(body);
    // White-and-blue forked tail sweeping right
    const tailUp = new T.Mesh(new T.ConeGeometry(1.1, 2.3, 8), mOctoBlue);
    tailUp.rotation.z = 0.85;
    tailUp.position.set(fx + 2.9, Y_PLAZA + 2.75, fz);
    gEntrance.add(tailUp);
    const tailDn = new T.Mesh(new T.ConeGeometry(1.0, 2.0, 8), mFishWhite);
    tailDn.rotation.z = 1.85;
    tailDn.position.set(fx + 2.9, Y_PLAZA + 1.55, fz);
    gEntrance.add(tailDn);
    // Expressive big orange-and-green eyes facing plaza (entrance_2024_fountain.jpg)
    for (const oz of [-0.65, 0.65]) {
      const eye = new T.Mesh(new T.SphereGeometry(0.52, 10, 8), mOrangeEye);
      eye.position.set(fx - 1.9, Y_PLAZA + 3.05, fz + oz);
      gEntrance.add(eye);
    }
    for (const [ox, oy] of [[-0.6, 3.9], [0.4, 4.2], [1.3, 3.7]]) {
      addCyl(gEntrance, mFishMosaic, fx + ox, Y_PLAZA + oy - 0.5, fz, 0.24, 1.35, 0, -0.22, false);
      const bulb = new T.Mesh(new T.SphereGeometry(0.36, 10, 8), mFishWhite);
      bulb.position.set(fx + ox, Y_PLAZA + oy + 0.12, fz);
      gEntrance.add(bulb);
    }
    for (let j = 0; j < 6; j++) {
      const a = -0.6 + j * 0.24;
      const pts = [];
      for (let k = 0; k <= 10; k++) {
        const t = k / 10;
        pts.push(new T.Vector3(fx - 5.5 + t * 11.0, Y_PLAZA + 0.8 + 4.4 * Math.sin(t * PI), fz + Math.sin(a) * 4.5 + (t - 0.5) * 1.6));
      }
      gEntrance.add(new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts), 12, 0.06, 5, false), mJetWater));
    }

    // Playful mosaic yellow-and-white marine arch sculpture on East curved planter (entrance_2017_01.jpg)
    const yx = fx - 10.2, yz = fz - 2.2;
    addBox(gPodium, mats.mTealTrim, yx, Y_PLAZA + 0.42, yz, 8.2, 0.85, 4.6, 0.32);
    addBox(gPodium, mats.mFoliageA, yx, Y_PLAZA + 1.0, yz, 7.6, 0.65, 4.0, 0.32);
    addCyl(gEntrance, mYellowMosaic, yx - 2.0, Y_PLAZA + 2.8, yz, 0.68, 4.4, 0, -0.20, false);
    addCyl(gEntrance, mYellowMosaic, yx + 2.0, Y_PLAZA + 2.8, yz, 0.68, 4.4, 0, 0.24, false);
    const yTop = new T.Mesh(new T.SphereGeometry(1.42, 14, 10), mYellowMosaic);
    yTop.scale.set(2.35, 0.72, 0.72);
    yTop.position.set(yx, Y_PLAZA + 4.9, yz);
    gEntrance.add(yTop);
    for (const ox of [-1.2, 0, 1.2]) {
      addCyl(gEntrance, mOctoBlue, yx + ox, Y_PLAZA + 5.9, yz, 0.18, 1.4, 0, 0, false);
      const tip = new T.Mesh(new T.SphereGeometry(0.32, 8, 8), mFishMosaic);
      tip.position.set(yx + ox, Y_PLAZA + 6.65, yz);
      gEntrance.add(tip);
    }

    // Blue-and-white sculptural octopus on NE planter (entrance_2024_05.jpg)
    const ox2 = fx - 16.5, oz2 = fz + 6.2;
    addBox(gPodium, mats.mOceanBlue, ox2, Y_PLAZA + 0.42, oz2, 7.6, 0.85, 3.8, -0.42);
    addBox(gPodium, mats.mFoliageB, ox2, Y_PLAZA + 1.0, oz2, 7.0, 0.65, 3.2, -0.42);
    const oct = new T.Mesh(new T.TorusKnotGeometry(1.15, 0.34, 28, 8, 2, 3), mOctoBlue);
    oct.scale.set(1.5, 0.9, 0.75);
    oct.position.set(ox2, Y_PLAZA + 2.35, oz2);
    gEntrance.add(oct);
  }

  // Ticketing Pavilions ("入場門票 ADMISSION TICKET") & turnstile gates
  {
    const ticketRows = [
      { x0: sx(84.5), z0: 97.6, dx: 2.1, dz: 2.3, count: 4, ry: -0.74 },
      { x0: sx(71.8), z0: 98.0, dx: -2.1, dz: 2.3, count: 4, ry: 0.74 },
    ];
    for (const row of ticketRows) {
      for (let i = 0; i < row.count; i++) {
        const bx = row.x0 + row.dx * (i + 0.5);
        const bz = row.z0 + row.dz * (i + 0.5);
        addBox(gEntrance, mats.mGlassWindow, bx, Y_PLAZA + 2.2, bz, 2.2, 2.2, 0.28, row.ry);
        addBox(gEntrance, mats.mSandstone, bx + row.dx * 0.48, Y_PLAZA + 2.5, bz + row.dz * 0.48, 0.55, 5.0, 0.85, row.ry);
        addBox(gEntrance, mats.mGlassCanopy, bx, Y_PLAZA + 5.25, bz, 2.7, 0.10, 2.8, row.ry, -0.26, 0);
      }
    }
    for (const [tx, tz, ry] of [[sx(89.0), 102.6, -0.74], [sx(67.3), 103.0, 0.74]]) {
      signPlane(gEntrance, 5.6, 1.05, tx, Y_PLAZA + 4.35, tz, ry, (c, w, h) => {
        c.fillStyle = "#164e8c"; c.fillRect(0, 0, w, h);
        c.strokeStyle = "#e0b636"; c.lineWidth = 5; c.strokeRect(4, 4, w - 8, h - 8);
        c.fillStyle = "#ffffff"; c.textAlign = "center"; c.textBaseline = "middle";
        c.font = "800 42px 'Noto Sans CJK TC', sans-serif";
        c.fillText("入場門票  ADMISSION TICKET", w * 0.5, h * 0.52);
      }, { cw: 640, ch: 120, doubleSide: true });
    }
    for (let gx = sx(73.2); gx <= sx(83.0); gx += 1.4) {
      addBox(gEntrance, mats.mSteelWhite, gx, Y_PLAZA + 0.58, 94.8, 0.22, 1.15, 1.45);
    }
  }

  // =========================================================================
  // 2. BLENDER ASSETS #2 & #3: GRAND AQUARIUM 240-PANEL FACETED BLUE EGG DOME
  //    + SWEEPING GOLDEN SCULPTURAL WAVE-RIBBON FINS + UNCUT FACADE SIGN
  // =========================================================================
  if (typeof window.oceanParkAquariumDome === "function") {
    const domeMesh = new T.Mesh(window.oceanParkAquariumDome(T), mats.mAquariumGlass);
    domeMesh.position.set(DOME_X, Y_PLAZA, DOME_Z);
    gAquarium.add(domeMesh);

    const innerCore = new T.Mesh(
      new T.CylinderGeometry(5.2, 8.0, 19.0, 16),
      new T.MeshStandardMaterial({ color: "#0c3d82", roughness: 0.62, metalness: 0.15 }),
    );
    innerCore.position.set(DOME_X + 0.3, Y_PLAZA + 9.6, DOME_Z - 0.3);
    gAquarium.add(innerCore);
  }

  if (typeof window.oceanParkAquariumRibs === "function") {
    const ribsMesh = new T.Mesh(window.oceanParkAquariumRibs(T), mats.mAquariumGold);
    ribsMesh.position.set(DOME_X, Y_PLAZA, DOME_Z);
    gAquarium.add(ribsMesh);
  }

  addBox(gAquarium, mats.mGlassWindow, DOME_X - 11.5, Y_PLAZA + 2.4, DOME_Z + 9.6, 12.0, 4.6, 0.6, -0.52);
  for (let i = -2; i <= 2; i++) {
    addBox(gAquarium, mats.mOceanBlue, DOME_X - 11.5 + i * 2.2, Y_PLAZA + 2.4, DOME_Z + 9.8, 0.25, 4.6, 0.65, -0.52);
  }

  // UNCUT permanent silver-white facade lettering "海洋奇觀 / THE GRAND AQUARIUM"
  // Positioned cleanly 0.65m proud in front of the curved NE wall segment ([56.5,-53.5] -> [70.0,-52.5], angle +0.074 rad)!
  signPlane(gAquarium, 13.8, 3.6, sx(62.2), Y_PLAZA + 14.0, -51.6, 0.12, (c, w, h) => {
    c.clearRect(0, 0, w, h);
    c.fillStyle = "#f5f7fa";
    c.textAlign = "right";
    c.textBaseline = "middle";
    c.shadowColor = "rgba(0,0,0,0.65)";
    c.shadowBlur = 10;
    c.font = "700 84px 'Noto Sans CJK TC', 'Microsoft JhengHei', sans-serif";
    c.fillText("海洋奇觀", w - 32, h * 0.36);
    c.font = "700 44px 'Georgia', serif";
    c.fillText("THE GRAND AQUARIUM", w - 32, h * 0.74);
  }, { cw: 768, ch: 220, transparent: true, alphaTest: 0.12 });

  for (let i = 0; i < 9; i++) {
    const t = i / 8;
    const bx = sx(48.0 + t * 22.0);
    const bz = -64.0 + Math.sin(t * PI) * 8.5 + t * 8.0;
    addBox(gAquarium, mats.mKioskDark, bx, Y_PLAZA + 17.6, bz, 0.55, 1.45, 0.55, 0.3);
  }

  // =========================================================================
  // 3. WATERFRONT RETAIL ARCADES: CONTINUOUS COLONNADES, GLOWING SHOPFRONTS & DOMES
  // =========================================================================
  const mWarmShop = new T.MeshStandardMaterial({ color: "#f6dfb4", emissive: "#d8a450", emissiveIntensity: 0.26, roughness: 0.62 });
  // West Arcade storefront colonnade facing East promenade + "海濱禮品廊 WATERFRONT GIFTS"
  for (let i = 0; i < 7; i++) {
    const wz = 18.0 + i * 8.4;
    const wx = sx(110.2 - i * 2.55);
    addBox(gArcades, mats.mArcadeLavender, wx, Y_PLAZA + 2.8, wz, 0.55, 5.6, 7.8, 0.32);
    addBox(gArcades, mats.mGlassWindow, wx - 0.36, Y_PLAZA + 2.1, wz, 0.25, 3.5, 5.6, 0.32);
    addBox(gArcades, mWarmShop, wx + 0.24, Y_PLAZA + 2.1, wz, 0.20, 3.2, 5.2, 0.32);
    addBox(gArcades, mats.mTealTrim, wx - 1.35, Y_PLAZA + 4.3, wz, 2.2, 0.22, 6.8, 0.32);
  }
  // East Arcade storefront colonnade facing West/SW toward Lagoon & promenade!
  for (let i = 0; i < 6; i++) {
    const t = i / 5;
    const ex = sx(49.5 - t * 38.0);
    const ez = 47.0 - t * 21.5;
    addBox(gArcades, mats.mSandstone, ex, Y_PLAZA + 2.8, ez, 7.2, 5.6, 0.55, -0.52);
    addBox(gArcades, mats.mGlassWindow, ex - 0.2, Y_PLAZA + 2.1, ez - 0.35, 5.2, 3.4, 0.24, -0.52);
    addBox(gArcades, mWarmShop, ex + 0.15, Y_PLAZA + 2.1, ez + 0.2, 4.8, 3.1, 0.20, -0.52);
    addBox(gArcades, mats.mOceanBlue, ex - 0.8, Y_PLAZA + 4.3, ez - 1.2, 6.6, 0.22, 2.0, -0.52);
  }
  // Architectural parapet skylight strips & rib rings on the two Pearlescent White Domes
  for (const [dx, dz, dr] of [[sx(104.5), 37.0, 5.1], [sx(35.5), 43.0, 4.5]]) {
    for (let k = 0; k < 4; k++) {
      const arch = new T.Mesh(new T.TorusGeometry(dr + 0.08, 0.12, 6, 20, PI), mats.mSteelWhite);
      arch.rotation.y = k * PI / 4;
      arch.position.set(dx, Y_PLAZA + 6.8, dz);
      gArcades.add(arch);
    }
  }

  signPlane(gArcades, 7.2, 2.1, sx(102.2), Y_PLAZA + 5.2, 42.5, -PI / 2 + 0.34, (c, w, h) => {
    c.fillStyle = "#6c4892"; c.fillRect(0, 0, w, h);
    c.strokeStyle = "#f2c84b"; c.lineWidth = 6; c.strokeRect(8, 8, w - 16, h - 16);
    c.fillStyle = "#fce074"; c.textAlign = "center"; c.textBaseline = "middle";
    c.font = "900 58px 'Noto Sans CJK TC', sans-serif";
    c.fillText("海濱禮品廊", w * 0.5, h * 0.38);
    c.font = "800 34px 'Arial', sans-serif"; c.fillStyle = "#ffffff";
    c.fillText("WATERFRONT GIFTS", w * 0.5, h * 0.74);
  }, { cw: 512, ch: 160 });

  // Ginger Grill horizontal wave-ribbed rings, dome ribs & permanent neon-script sign (wf_2021_02.jpg)
  for (let r = 0; r < 5; r++) {
    const band = new T.Mesh(new T.TorusGeometry(9.32, 0.18, 6, 32), mats.mClockWhite);
    band.rotation.x = PI / 2;
    band.position.set(sx(-3.0), Y_PLAZA + 3.6 + r * 0.65, 16.5);
    gArcades.add(band);
  }
  for (let k = 0; k < 6; k++) {
    const rib = new T.Mesh(new T.TorusGeometry(9.06, 0.14, 6, 20, PI), mats.mGoldTrim);
    rib.scale.set(1.0, 0.72, 1.0);
    rib.rotation.y = k * PI / 6;
    rib.position.set(sx(-3.0), Y_PLAZA + 7.2, 16.5);
    gArcades.add(rib);
  }
  signPlane(gArcades, 6.4, 1.8, sx(3.8), Y_PLAZA + 4.3, 10.2, 0.72, (c, w, h) => {
    c.clearRect(0, 0, w, h);
    c.fillStyle = "#ffffff"; c.strokeStyle = "#1b242c"; c.lineWidth = 8;
    c.textAlign = "center"; c.textBaseline = "middle";
    c.font = "italic 700 68px 'Georgia', serif";
    c.strokeText("Ginger Grill", w * 0.5, h * 0.42); c.fillText("Ginger Grill", w * 0.5, h * 0.42);
    c.font = "700 32px 'Noto Sans CJK TC', sans-serif";
    c.strokeText("爐炭燒", w * 0.5, h * 0.80); c.fillText("爐炭燒", w * 0.5, h * 0.80);
  }, { cw: 512, ch: 160, transparent: true, alphaTest: 0.15 });

  // Lakeside Chill terrace blue sun umbrellas & "O So Sweet" kiosk sign
  for (const [ux, uz] of [[sx(50), 16], [sx(42), 12], [sx(32), 8], [sx(22), 4], [sx(14), 0], [sx(56), 22]]) {
    addCyl(gArcades, mats.mSteelWhite, ux, Y_PLAZA + 1.5, uz, 0.09, 3.0, 0, 0, false);
    const umb = new T.Mesh(new T.ConeGeometry(2.15, 0.75, 8), mats.mUmbrellaBlue);
    umb.position.set(ux, Y_PLAZA + 3.1, uz);
    gArcades.add(umb);
  }
  signPlane(gArcades, 5.0, 1.35, sx(32.8), Y_PLAZA + 3.65, 13.8, -0.50 + PI, (c, w, h) => {
    c.fillStyle = "#1d3556"; c.fillRect(0, 0, w, h);
    c.strokeStyle = "#c8e0dc"; c.lineWidth = 6; c.strokeRect(8, 8, w - 16, h - 16);
    c.fillStyle = "#f2f4f7"; c.textAlign = "center"; c.textBaseline = "middle";
    c.font = "700 48px 'Georgia', serif";
    c.fillText("O SO SWEET", w * 0.5, h * 0.52);
  }, { cw: 512, ch: 140 });

  {
    const wx = sx(18.0), wz = -34.0;
    addCyl(gArcades, mats.mTealTrim, wx, Y_PLAZA + 1.8, wz, 0.14, 3.6, 0, 0, false);
    signPlane(gArcades, 2.8, 1.35, wx, Y_PLAZA + 2.8, wz, 0.45, (c, w, h) => {
      c.fillStyle = "#1d7e92"; c.fillRect(0, 0, w, h);
      c.strokeStyle = "#e0b636"; c.lineWidth = 5; c.strokeRect(4, 4, w - 8, h - 8);
      c.fillStyle = "#ffffff"; c.font = "700 28px 'Noto Sans CJK TC', sans-serif";
      c.fillText("◄ 夢幻水都 Aqua City", 16, 36);
      c.fillText("◄ 海洋奇觀 Grand Aquarium", 16, 74);
      c.fillText("登山纜車 Cable Car ►", 16, 112);
    }, { cw: 384, ch: 150, doubleSide: true });
  }

  // =========================================================================
  // 4. AQUA CITY LAGOON ROCKWORK, SYMBIO FOUNTAIN JETS, LIGHTHOUSE & JELLYFISH POLES
  // =========================================================================
  const rockGeo = new T.DodecahedronGeometry(1.0, 1);
  const rockCoords = [
    [68, -22, 2.4], [62, -26, 2.8], [55, -31, 2.2], [44, -36, 2.5], [34, -40, 2.6],
    [25, -44, 2.2], [75, -17, 2.0], [83, -10, 2.4], [86, 4, 2.3], [78, 18, 2.1],
    [62, 14, 2.4], [46, 6, 2.2], [32, -8, 2.5], [16, -15, 2.3], [11, -24, 2.2],
    [54, -18, 1.9], [42, -25, 2.1], [48, -14, 1.8], [38, -16, 2.0],
  ];
  for (const [rx, rz, rs] of rockCoords) {
    pushInst(gLagoon, rockGeo, mats.mRock, sx(rx), Y_WATER + 0.16, rz, rs * 1.35, rs * 0.58, rs * 1.1, 0, rand() * PI, 0);
  }

  const mSpray = new T.MeshStandardMaterial({ color: "#e4faff", roughness: 0.12, transparent: true, opacity: 0.74 });
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * PI * 2;
    const pts = [
      new T.Vector3(LAGOON_X + Math.cos(a) * 9.4, Y_WATER + 0.25, LAGOON_Z + Math.sin(a) * 9.4),
      new T.Vector3(LAGOON_X + Math.cos(a) * 6.5, Y_WATER + 4.8, LAGOON_Z + Math.sin(a) * 6.5),
      new T.Vector3(LAGOON_X + Math.cos(a) * 3.8, Y_WATER + 0.25, LAGOON_Z + Math.sin(a) * 3.8),
    ];
    gLagoon.add(new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts), 10, 0.09, 4, false), mSpray));
  }
  const plume = new T.Mesh(new T.ConeGeometry(1.15, 7.6, 10), mSpray);
  plume.position.set(LAGOON_X, Y_WATER + 4.0, LAGOON_Z);
  gLagoon.add(plume);

  // Red-and-white striped Remote-Boat Miniature Lighthouse (aquacity_boat.jpg & wf_2021_10.jpg)
  {
    const lx = sx(24.5), lz = -17.5;
    pushInst(gLagoon, rockGeo, mats.mRock, lx, Y_WATER + 0.15, lz, 2.2, 0.85, 2.2);
    const mRedStripe = new T.MeshStandardMaterial({ color: "#b82428", roughness: 0.50 });
    for (let s = 0; s < 5; s++) {
      addCyl(gLagoon, s % 2 ? mRedStripe : mats.mClockWhite, lx, Y_WATER + 0.95 + s * 0.65, lz, 0.56 - s * 0.06, 0.66, 0, 0, false);
    }
    const lhCap = new T.Mesh(new T.ConeGeometry(0.38, 0.65, 8), mRedStripe);
    lhCap.position.set(lx, Y_WATER + 4.3, lz);
    gLagoon.add(lhCap);
  }

  const poleSpots = [
    [76, -34], [62, -39], [46, -44], [30, -52], [18, -46],
    [12, -28], [22, -8], [38, 6], [58, 16], [76, 22],
    [91, 8], [92, -10], [85, -26],
  ].map(([x, z]) => [sx(x), z]);

  for (const [px, pz] of poleSpots) {
    addCyl(gLagoon, mats.mTealTrim, px, Y_PLAZA + 3.1, pz, 0.20, 6.2, 0, 0, false);
    const cap = new T.Mesh(new T.ConeGeometry(1.45, 0.55, 10), mats.mOceanBlue);
    cap.position.set(px, Y_PLAZA + 6.45, pz);
    gLagoon.add(cap);
    addCyl(gLagoon, mats.mSteelWhite, px, Y_PLAZA + 5.95, pz, 1.32, 0.42, 0, 0, false);
    addBox(gLagoon, mats.mKioskDark, px, Y_PLAZA + 5.5, pz, 0.85, 0.45, 0.85);
  }

  const railEdge = [
    [88, 25], [68, 24], [46, 8], [30, -10], [8, -18], [16, -40],
    [22, -62], [38, -44], [68, -28], [86, -20], [92, -2], [88, 25],
  ].map(([x, z]) => [sx(x), z]);
  for (let i = 0; i < railEdge.length - 1; i++) {
    const [x1, z1] = railEdge[i], [x2, z2] = railEdge[i + 1];
    addBox(gLagoon, mats.mTealTrim, (x1 + x2) * 0.5, Y_PLAZA + 0.62, (z1 + z2) * 0.5, 0.14, 1.05, Math.hypot(x2 - x1, z2 - z1), Math.atan2(x2 - x1, z2 - z1));
  }

  // =========================================================================
  // 5. CABLE CAR WATERFRONT STATION TRUSSES, DAI PAI DONG, CLOCK TOWER & 20 BLENDER GONDOLAS
  // =========================================================================
  const ccClose = new T.Group();
  ccClose.position.set(CC_X, Y_WF, CC_Z);
  ccClose.rotation.y = -CC_AZ;
  gCableStation.add(ccClose);

  for (const bx of [-8.8, 0.0, 8.8]) {
    addBox(ccClose, mats.mSteelTrussBlue, bx - 1.8, 14.0, -11.2, 0.24, 4.6, 0.24, 0, 0, 0.72);
    addBox(ccClose, mats.mSteelTrussBlue, bx + 1.8, 14.0, -11.2, 0.24, 4.6, 0.24, 0, 0, -0.72);
  }
  addBox(ccClose, mats.mGoldTrim, 0, 9.75, -11.6, 26.2, 0.14, 0.14);
  for (let rx = -12.5; rx <= 12.6; rx += 2.5) {
    addBox(ccClose, mats.mGoldTrim, rx, 9.35, -11.6, 0.10, 0.85, 0.10);
  }
  for (const stx of [-17.0, 17.0]) {
    for (const wy of [6.4, 10.6, 14.8]) {
      addBox(ccClose, mats.mGlassWindow, stx, wy, -12.35, 6.8, 1.85, 0.25);
      addBox(ccClose, mats.mVintageGreen, stx, wy + 0.98, -12.42, 7.1, 0.22, 0.30);
      addBox(ccClose, mats.mVintageGreen, stx, wy - 0.98, -12.42, 7.1, 0.22, 0.30);
    }
  }
  // Authentic multi-pane retro clerestory windows & awning directly below launch deck (cablecar_terminus_01.jpg)
  addBox(ccClose, mats.mVintageGreen, 0, 8.28, -11.42, 26.8, 0.34, 1.35);
  for (let wx = -11.4; wx <= 11.5; wx += 2.28) {
    addBox(ccClose, mats.mGlassWindow, wx, 7.12, -11.12, 1.88, 1.65, 0.22);
    addBox(ccClose, mats.mVintageGreen, wx, 7.12, -11.24, 0.14, 1.72, 0.14);
    addBox(ccClose, mats.mVintageGreen, wx, 7.12, -11.24, 1.94, 0.12, 0.14);
  }

  // Detailed dark shop counters & vintage trim on the green Hong Kong dai pai dong stalls (cablecar_terminus_01.jpg):
  // Only the leftmost back-row stall (kx = +11.0 when viewing -Z front face) carries the real vintage plaque "王茶金" (金茶王).
  for (const [kx, kz, plaque] of [
    [11.0, -15.5, "王茶金"], [3.8, -15.5, null], [-3.8, -15.5, null], [-11.0, -15.5, null],
  ]) {
    addBox(ccClose, mats.mKioskDark, kx, 1.55, kz - 1.92, 4.2, 2.0, 0.14);
    addBox(ccClose, mWarmShop, kx, 1.55, kz - 1.78, 3.8, 1.6, 0.12);
    if (plaque) {
      signPlane(ccClose, 3.6, 0.88, kx, 3.18, kz - 1.96, PI, (c, w, h) => {
        c.fillStyle = "#f2efe4"; c.fillRect(0, 0, w, h);
        c.strokeStyle = "#1d6d4e"; c.lineWidth = 8; c.strokeRect(6, 6, w - 12, h - 12);
        c.fillStyle = "#184634"; c.textAlign = "center"; c.textBaseline = "middle";
        c.font = "900 48px 'Noto Serif CJK TC', serif";
        c.fillText(plaque, w * 0.5, h * 0.54);
      }, { cw: 256, ch: 80 });
    } else {
      // Clean unlettered vintage cream fascia trim with subtle green molding (zero invented signage)
      addBox(ccClose, mats.mClockWhite, kx, 3.15, kz - 1.94, 3.8, 0.62, 0.08);
      addBox(ccClose, mats.mVintageGreen, kx, 3.48, kz - 1.96, 3.9, 0.10, 0.10);
    }
  }

  // Old Hong Kong Clock Tower circular station clock face + "CABLE CAR STN / 纜車站" fascia sign
  {
    const tx = sx(-85.5), tz = -2.0;
    for (const [ox, oz, ry] of [[0, -2.42, PI - CC_AZ], [2.42, 0, PI / 2 - CC_AZ]]) {
      const rx = ox * Math.cos(CC_AZ) - oz * Math.sin(CC_AZ);
      const rz = ox * Math.sin(CC_AZ) + oz * Math.cos(CC_AZ);
      signPlane(gCableStation, 1.85, 1.85, tx + rx, Y_WF + 13.0, tz + rz, ry, (c, w, h) => {
        c.clearRect(0, 0, w, h);
        c.beginPath(); c.arc(w / 2, h / 2, w * 0.45, 0, PI * 2);
        c.fillStyle = "#f5f4ee"; c.fill();
        c.lineWidth = 14; c.strokeStyle = "#1b242c"; c.stroke();
        c.strokeStyle = "#1b242c"; c.lineWidth = 6;
        for (let k = 0; k < 12; k++) {
          const a = k * PI / 6;
          c.beginPath();
          c.moveTo(w / 2 + Math.cos(a) * w * 0.34, h / 2 + Math.sin(a) * h * 0.34);
          c.lineTo(w / 2 + Math.cos(a) * w * 0.41, h / 2 + Math.sin(a) * h * 0.41);
          c.stroke();
        }
        c.lineWidth = 9; c.beginPath(); c.moveTo(w / 2, h / 2); c.lineTo(w / 2 - w * 0.18, h / 2 - h * 0.12); c.stroke();
        c.lineWidth = 6; c.beginPath(); c.moveTo(w / 2, h / 2); c.lineTo(w / 2 + w * 0.24, h / 2 - h * 0.18); c.stroke();
      }, { cw: 256, ch: 256, transparent: true, alphaTest: 0.15 });
    }
    signPlane(gCableStation, 3.8, 1.25, tx + 9.2, Y_WF + 4.42, tz + 3.2, 0.92, (c, w, h) => {
      c.fillStyle = "#1b2024"; c.fillRect(0, 0, w, h);
      c.fillStyle = "#f4f4f0";
      c.fillRect(12, 10, w - 24, h * 0.42);
      c.fillRect(104, h * 0.56, w - 208, h * 0.36);
      c.fillStyle = "#1b2024"; c.textAlign = "center"; c.textBaseline = "middle";
      c.font = "900 44px 'Arial', sans-serif"; c.fillText("CABLE CAR STN", w * 0.5, h * 0.32);
      c.font = "900 40px 'Noto Sans CJK TC', sans-serif"; c.fillText("纜車站", w * 0.5, h * 0.74);
    }, { cw: 512, ch: 160, doubleSide: true });
  }

  // Diagonal rear back-stay struts + concrete ground anchor pads on Cable Car Pylon Pair 1
  for (const [px, py, pz] of PYLON1_CENTERS) {
    const g = new T.Group();
    g.position.set(px, py, pz);
    g.rotation.y = -CC_AZ;
    for (const dx of [-1.0, 1.0]) {
      const strut = new T.Mesh(new T.CylinderGeometry(0.14, 0.16, 15.5, 6), mats.mPylonWhite);
      strut.position.set(dx, 6.2, -5.8);
      strut.rotation.x = 0.62;
      g.add(strut);
      addBox(g, mats.mPodiumWall, dx, 0.35, -10.3, 1.1, 0.7, 1.4);
    }
    gCableStation.add(g);
  }

  // BLENDER ASSET #4: 20 Sculpted Ovoid Cable Car Gondola Cabins (oceanParkGondolaCabin ×20!)
  if (typeof window.oceanParkGondolaCabin === "function") {
    const cabinGeo = window.oceanParkGondolaCabin(T);
    const roofCapGeo = new T.SphereGeometry(0.95, 16, 10, 0, PI * 2, 0, PI * 0.42);
    roofCapGeo.scale(1.0, 0.72, 1.0);
    const glassBarrelGeo = new T.SphereGeometry(0.92, 14, 10, 0, PI * 2, PI * 0.24, PI * 0.52);
    glassBarrelGeo.scale(1.0, 1.16, 1.0);
    const mGondolaGlass = new T.MeshStandardMaterial({
      color: "#52b4bc", roughness: 0.16, metalness: 0.20, transparent: true, opacity: 0.54, side: T.DoubleSide,
    });

    for (const gp of gondolaPlacements) {
      const parent = gp.sp === 0 ? gCableStation : gHillCable;
      pushInst(parent, cabinGeo, mats.mSteelWhite, gp.pos.x, gp.pos.y, gp.pos.z, 1, 1, 1, 0, -CC_AZ, 0);
      pushInst(parent, roofCapGeo, mats.mGondolaRoofs[gp.colorIdx], gp.pos.x, gp.pos.y - 1.72, gp.pos.z, 1, 1, 1, 0, -CC_AZ, 0);
      pushInst(parent, glassBarrelGeo, mGondolaGlass, gp.pos.x, gp.pos.y - 2.52, gp.pos.z, 1, 1, 1, 0, -CC_AZ, 0);
    }
  }

  // =========================================================================
  // 6. ICONIC BRICK HILL (NAM LONG SHAN) HILLSIDE SEAHORSE EMBLEM (wf_2021_01.jpg, wf_2021_03.jpg)
  // =========================================================================
  // Mounted strictly ON TOP (+1.2m proud along surface normal) of the north-facing Brick Hill slope
  // facing straight toward Aqua City Lagoon & Grand Aquarium so it is clearly visible!
  {
    const shX = sx(-12.0), shZ = -142.0;
    const shY = hillHeight(shX, shZ) + 1.4;
    signPlane(gHillCable, 24.0, 24.0, shX, shY, shZ, 0.08, (c, w, h) => {
      c.clearRect(0, 0, w, h);
      c.save();
      c.translate(w * 0.5, h * 0.5);
      c.scale(4.6, 4.6);
      c.fillStyle = "#ecd846";
      c.strokeStyle = "#f8f098";
      c.lineWidth = 2.2;
      c.beginPath();
      c.moveTo(-2, -32);
      c.quadraticCurveTo(10, -34, 12, -24);
      c.quadraticCurveTo(14, -14, 18, -6);
      c.quadraticCurveTo(28, -12, 26, 2);
      c.quadraticCurveTo(22, 12, 12, 12);
      c.quadraticCurveTo(16, 28, 4, 34);
      c.quadraticCurveTo(-12, 38, -14, 26);
      c.quadraticCurveTo(-14, 18, -6, 18);
      c.quadraticCurveTo(-2, 20, -4, 25);
      c.quadraticCurveTo(4, 27, 6, 20);
      c.quadraticCurveTo(-10, 12, -10, -4);
      c.quadraticCurveTo(-10, -14, -4, -18);
      c.lineTo(-22, -16);
      c.lineTo(-22, -22);
      c.lineTo(-6, -24);
      c.closePath();
      c.fill();
      c.stroke();
      c.restore();
    }, { cw: 512, ch: 512, transparent: true, alphaTest: 0.15, rx: -0.96, doubleSide: true });
  }

  // =========================================================================
  // 7. EVENING & NIGHT ILLUMINATION LAYER (gNight)
  // =========================================================================
  const mGlowBlue = new T.MeshBasicMaterial({ color: "#4ac4ff" });
  const mGlowGold = new T.MeshBasicMaterial({ color: "#ffd266" });
  const mGlowAqua = new T.MeshBasicMaterial({ color: "#4af0e0" });

  const nightRing = new T.Mesh(new T.TorusGeometry(9.5, 0.38, 6, 36), mGlowAqua);
  nightRing.rotation.x = PI / 2;
  nightRing.position.set(LAGOON_X, Y_WATER + 0.55, LAGOON_Z);
  gNight.add(nightRing);

  const nightInnerRing = new T.Mesh(new T.TorusGeometry(5.1, 0.30, 6, 28), mGlowBlue);
  nightInnerRing.rotation.x = PI / 2;
  nightInnerRing.position.set(LAGOON_X, Y_WATER + 0.65, LAGOON_Z);
  gNight.add(nightInnerRing);

  for (const [px, pz] of poleSpots) {
    const bulb = new T.Mesh(new T.SphereGeometry(0.55, 8, 6), mGlowBlue);
    bulb.position.set(px, Y_PLAZA + 5.75, pz);
    gNight.add(bulb);
  }
  for (let i = -4; i <= 4; i++) {
    const u = (i * 4.2) / 25.15;
    const zArch = Y_PLAZA + 6.6 + 4.1 * (1 - u * u);
    const lgt = new T.Mesh(new T.SphereGeometry(0.32, 6, 6), mGlowGold);
    lgt.position.set(CANOPY_X + i * 4.2, zArch - 0.6, CANOPY_Z + 4.2);
    gNight.add(lgt);
  }
  for (const gp of gondolaPlacements) {
    const cabGlow = new T.Mesh(new T.SphereGeometry(0.45, 6, 6), mGlowGold);
    cabGlow.position.set(gp.pos.x, gp.pos.y - 2.45, gp.pos.z);
    gNight.add(cabGlow);
  }

  // Soft architectural night wash PointLights (balanced decay=1.8 so nothing blows out to flat white)
  const ptAqua = new T.PointLight(0x46aaff, 420, 72, 1.8);
  ptAqua.position.set(DOME_X - 8.0, Y_PLAZA + 14.5, DOME_Z + 14.0);
  gNight.add(ptAqua);

  const ptGold = new T.PointLight(0xffbc54, 380, 62, 1.8);
  ptGold.position.set(DOME_X - 24.0, Y_PLAZA + 12.0, DOME_Z + 9.0);
  gNight.add(ptGold);

  const ptLagoon = new T.PointLight(0x36e6dc, 320, 64, 1.8);
  ptLagoon.position.set(LAGOON_X, Y_WATER + 7.5, LAGOON_Z);
  gNight.add(ptLagoon);
};
