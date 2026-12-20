/* HKUST close-up & viewer architectural details (loaded on demand for mapExterior & viewer ONLY).
 * Mounts the 4 Blender 5.2.6 LTS sculpted meshes identically in mapExterior and viewer:
 *   - hkustSundial      (1x)  Red Bird Sundial 'Circle of Time' (Charles & Joan Walsh-Smith, 1991)
 *   - hkustAtriumVault  (12x) Jockey Club Atrium modular barrel-vault space-frame skylight bay
 *   - hkustPiazzaCanopy (1x)  Jade-green tubular space-frame canopy + sawtooth A-frame crest
 *   - hkustEastPortal   (1x)  East Sea-View Portal 'Mushroom' cantilevered balcony & curved eyebrows
 */
window.buildHKUSTCloseDetails = function buildHKUSTCloseDetails(ctx) {
  const {T, hk, Y_PIAZZA, SUN_X, SUN_Z, groups, mats, addBox, addCyl, pushInst, addArcVolume} = ctx;
  const PI = Math.PI;
  const {gSundial, gEntrance, gAtrium, gEastPortal, gLibrary, gCanopy, gWings, gGate, gPaving, gPlanting, gWater} = groups;
  const {mTileLight, mTileWarm, mDarkRecess, mLouver, mMullion, mGlassSky, mGlassCurtain, mGlassDark, mGlassInterior, mRedBird, mCrimson, mJadeGreen, mAtriumBlue, mSteel, mYellowRail, mFoliageA, mTrunk} = mats;

  // =========================================================================
  // 1. BLENDER SCULPTED RED BIRD SUNDIAL ('CIRCLE OF TIME') + GNOMON + DIAL + RELIEF MURAL
  // =========================================================================
  (function mountSundial() {
    const sunGeo = window.hkustSundial(T);
    const sunMesh = new T.Mesh(sunGeo, mRedBird);
    sunMesh.position.set(SUN_X, Y_PIAZZA + 1.72, SUN_Z);
    gSundial.add(sunMesh);

    const pStart = new T.Vector3(SUN_X + 2.38, Y_PIAZZA + 1.72 + 2.95, SUN_Z);
    const pEnd = new T.Vector3(SUN_X - 1.12, Y_PIAZZA + 1.72 + 4.40, SUN_Z);
    const rodDir = new T.Vector3().subVectors(pEnd, pStart);
    const rod = new T.Mesh(new T.CylinderGeometry(0.034, 0.034, rodDir.length(), 10), mSteel);
    rod.position.copy(pStart).addScaledVector(rodDir, 0.5);
    rod.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), rodDir.clone().normalize());
    gSundial.add(rod);

    const dialTex = hk.canvas(1024, 128, (c, w, h) => {
      c.clearRect(0, 0, w, h);
      c.strokeStyle = "#f7f4ee";
      c.fillStyle = "#f7f4ee";
      c.lineWidth = 5;
      const hrs = ["7", "8", "9", "10", "11", "12", "1", "2", "3", "4", "5"];
      for (let i = 0; i < hrs.length; i++) {
        const u = (i + 0.5) / hrs.length;
        const px = u * w;
        c.beginPath();
        c.moveTo(px, 10); c.lineTo(px, 42);
        c.moveTo(px, h - 42); c.lineTo(px, h - 10);
        c.stroke();
        c.font = "bold 46px sans-serif";
        c.textAlign = "center";
        c.textBaseline = "middle";
        c.fillText(hrs[i], px, h * 0.52);
        if (i < hrs.length - 1) {
          const mx = (u + 0.5 / hrs.length) * w;
          c.lineWidth = 3;
          c.beginPath();
          c.moveTo(mx, 14); c.lineTo(mx, 30);
          c.moveTo(mx, h - 30); c.lineTo(mx, h - 14);
          c.stroke();
          c.lineWidth = 5;
        }
      }
    });
    const dialMat = new T.MeshBasicMaterial({map: dialTex, transparent: true, side: T.DoubleSide, depthWrite: false});
    const latRad = 22.34 * PI / 180;
    const ux = Math.sin(latRad), uy = Math.cos(latRad);
    const gx = -Math.cos(latRad), gy = Math.sin(latRad);
    const cx0 = SUN_X + 0.34, cy0 = Y_PIAZZA + 1.72 + 3.68;
    const rDial = 2.02, angMax = 72 * PI / 180, dSegs = 28;
    const pos = [], uvs = [], idx = [];
    for (let i = 0; i <= dSegs; i++) {
      const f = i / dSegs;
      const a = -angMax + 2 * angMax * f;
      const zOff = -rDial * Math.sin(a);
      const uOff = -rDial * Math.cos(a);
      const hw = 0.22 * Math.pow(Math.cos((f * 2 - 1) * PI * 0.45), 0.65);
      for (const s of [-1, 1]) {
        pos.push(cx0 + uOff * ux + s * hw * gx, cy0 + uOff * uy + s * hw * gy, SUN_Z + zOff);
        uvs.push(f, s > 0 ? 1 : 0);
      }
      if (i > 0) {
        const k = i * 2;
        idx.push(k - 2, k - 1, k + 1, k - 2, k + 1, k);
      }
    }
    const dialGeo = new T.BufferGeometry();
    dialGeo.setAttribute("position", new T.Float32BufferAttribute(pos, 3));
    dialGeo.setAttribute("uv", new T.Float32BufferAttribute(uvs, 2));
    dialGeo.setIndex(idx);
    gSundial.add(new T.Mesh(dialGeo, dialMat));

    const muralTex = hk.canvas(512, 128, (c, w, h) => {
      c.fillStyle = "#d2c7b2";
      c.fillRect(0, 0, w, h);
      c.strokeStyle = "#8a7c66";
      c.fillStyle = "#b5a890";
      for (let i = 0; i < 18; i++) {
        const mx = 14 + i * 28;
        c.lineWidth = 1.8;
        c.beginPath();
        c.arc(mx, 64 + Math.sin(i * 1.4) * 16, 8 + (i % 3) * 3, 0, PI * 2);
        c.stroke();
        c.fillRect(mx - 5, 22 + (i % 4) * 16, 10, 11);
      }
      c.strokeStyle = "rgba(85,75,62,0.45)";
      c.lineWidth = 3;
      c.strokeRect(4, 4, w - 8, h - 8);
    });
    const muralMat = new T.MeshStandardMaterial({map: muralTex, roughness: 0.86});
    const muralGeo = new T.CylinderGeometry(6.35, 6.35, 1.48, 24, 1, true, -0.58, 1.16);
    const mural = new T.Mesh(muralGeo, muralMat);
    mural.position.set(SUN_X, Y_PIAZZA + 0.78, SUN_Z);
    mural.rotation.y = PI * 0.78;
    gSundial.add(mural);

    const mGoldShrub = new T.MeshStandardMaterial({color: "#7e8628", roughness: 0.90});
    const potGeo = new T.CylinderGeometry(0.42, 0.32, 0.48, 10);
    const bushGeo = new T.IcosahedronGeometry(0.55, 1);
    for (const aPot of [PI * 0.62, PI * 0.94]) {
      const px = SUN_X + 6.95 * Math.sin(aPot);
      const pz = SUN_Z + 6.95 * Math.cos(aPot);
      pushInst(gSundial, potGeo, mDarkRecess, px, Y_PIAZZA + 0.96, pz, 1, 1, 1);
      pushInst(gPlanting, bushGeo, mGoldShrub, px, Y_PIAZZA + 1.48, pz, 1.1, 0.92, 1.1);
    }
  })();

  // =========================================================================
  // 2. RADIAL & CONCENTRIC PIAZZA STONE PAVING PATTERN + PALM TREES
  // =========================================================================
  (function buildPiazzaPavingAndPalms() {
    const bandMat = new T.MeshStandardMaterial({color: "#777e84", roughness: 0.86});
    for (const r of [20.5, 26.8, 33.2, 39.6, 46.0]) {
      addArcVolume(gPaving, bandMat, SUN_X, SUN_Z, r - 0.32, r + 0.32, -1.44, 1.44, Y_PIAZZA + 0.02, Y_PIAZZA + 0.05, 34);
    }
    for (let i = 0; i <= 14; i++) {
      const a = -1.40 + 2.80 * (i / 14);
      const rMid = 34.0;
      addBox(gPaving, bandMat, SUN_X + rMid * Math.sin(a), Y_PIAZZA + 0.03, SUN_Z - rMid * Math.cos(a), 0.58, 0.04, 28.0, -a);
    }

    const frondGeo = new T.BoxGeometry(1, 0.06, 0.36);
    for (let i = 0; i < 11; i++) {
      const a = -1.32 + 2.64 * (i / 10);
      if (Math.abs(a) < 0.14) continue;
      const px = SUN_X + 44.2 * Math.sin(a);
      const pz = SUN_Z - 44.2 * Math.cos(a);
      addCyl(gPlanting, mTrunk, px, Y_PIAZZA + 3.4, pz, 0.14, 6.8, 0, 0, false);
      for (let f = 0; f < 7; f++) {
        const fa = f * (2 * PI / 7) + i * 0.4;
        pushInst(gPlanting, frondGeo, mFoliageA, px + Math.cos(fa) * 1.0, Y_PIAZZA + 6.75, pz + Math.sin(fa) * 1.0, 2.15, 1, 1, 0, -fa, -0.34);
      }
    }
  })();

  // =========================================================================
  // 3. CURVED ENTRANCE ARC HERO FENESTRATION (TIDY ▽ MULLIONS + GLAZED 5/F GALLERY + SOUTH GABLE)
  // =========================================================================
  (function buildEntranceArcDetails() {
    const R_IN = 48.20;

    // 3A. GIANT CENTRAL INVERTED EQUILATERAL TRIANGLE WINDOW (▽) with mathematically trimmed mullions (zero corner overshoot!)
    const triW = 3.9, triY0 = 0.2, triY1 = 7.4; // Apex at (0, 0.2), top edge y = 7.4 from -3.9..+3.9
    const triOuter = new T.Shape();
    triOuter.moveTo(-triW, triY1);
    triOuter.lineTo(triW, triY1);
    triOuter.lineTo(0.0, triY0);
    triOuter.closePath();
    const triZ = SUN_Z - R_IN + 0.16;
    const triBack = new T.Mesh(new T.ShapeGeometry(triOuter), mDarkRecess);
    triBack.position.set(SUN_X, Y_PIAZZA + 9.5, triZ);
    gEntrance.add(triBack);
    const triGlass = new T.Mesh(new T.ShapeGeometry(triOuter), mGlassDark);
    triGlass.position.set(SUN_X, Y_PIAZZA + 9.5, triZ + 0.04);
    gEntrance.add(triGlass);
    // Horizontal transoms trimmed strictly inside the sloping triangle edges
    for (const ty of [5.0, 2.6]) {
      const frac = (ty - triY0) / (triY1 - triY0);
      addBox(gEntrance, mMullion, 0, Y_PIAZZA + 9.5 + ty, triZ + 0.08, 2 * triW * frac - 0.14, 0.14, 0.14);
    }
    // Vertical mullions trimmed strictly from the sloping triangle edge up to the top chord!
    for (const vx of [-1.45, 1.45]) {
      const yBot = triY0 + (Math.abs(vx) / triW) * (triY1 - triY0);
      const vh = triY1 - yBot - 0.06;
      addBox(gEntrance, mMullion, vx, Y_PIAZZA + 9.5 + yBot + vh * 0.5, triZ + 0.08, 0.14, vh, 0.14);
    }
    // Clean top border bar & sloped diagonal borders framing the inverted triangle
    addBox(gEntrance, mMullion, 0, Y_PIAZZA + 9.5 + triY1, triZ + 0.08, triW * 2 + 0.12, 0.16, 0.16);

    // 3B. TWIN GIANT 2-STOREY 3x3 SQUARE WINDOWS cleanly separated by crisp white piers from the triangle (aSide = ±0.155)!
    for (const aSide of [-0.155, 0.155]) {
      const wx = SUN_X + (R_IN - 0.14) * Math.sin(aSide);
      const wz = SUN_Z - (R_IN - 0.14) * Math.cos(aSide);
      const bw = 5.3, bh = 7.2;
      addBox(gEntrance, mDarkRecess, wx, Y_PIAZZA + 13.3, wz, bw + 0.12, bh + 0.12, 0.22, -aSide);
      addBox(gEntrance, mGlassDark, wx - 0.04 * Math.sin(aSide), Y_PIAZZA + 13.3, wz + 0.04 * Math.cos(aSide), bw, bh, 0.24, -aSide);
      for (const dy of [-2.4, 0, 2.4]) addBox(gEntrance, mMullion, wx, Y_PIAZZA + 13.3 + dy, wz, bw + 0.04, 0.14, 0.30, -aSide);
      for (const dx of [-1.76, 1.76]) {
        addBox(gEntrance, mMullion, wx + dx * Math.cos(aSide), Y_PIAZZA + 13.3, wz + dx * Math.sin(aSide), 0.14, bh + 0.04, 0.30, -aSide);
      }
    }

    // 3C. REGULAR CURVED BAYS: 1/F, 2/F, 3/F 田 windows, AND GLAZED MULLIONED 5/F GALLERY + CRIMSON CYLINDERS (no black voids!)
    const nBays = 22;
    const aStart = -1.50, aEnd = 1.60;
    for (let i = 0; i <= nBays; i++) {
      const a = aStart + (aEnd - aStart) * (i / nBays);
      const wx = SUN_X + (R_IN - 0.12) * Math.sin(a);
      const wz = SUN_Z - (R_IN - 0.12) * Math.cos(a);
      const tx = Math.cos(a), tz = Math.sin(a);

      // 5/F upper attic gallery: authentic recessed multi-pane dark-tinted windows with crisp white/steel mullions
      // AND bright crimson-red cylindrical accent columns seated in lighter shaded niches (compare-piazza.jpg!)
      addBox(gEntrance, mGlassDark, wx, Y_PIAZZA + 22.3, wz, 4.4, 1.68, 0.28, -a);
      addBox(gEntrance, mTileWarm, wx, Y_PIAZZA + 22.3, wz, 4.5, 0.12, 0.34, -a);
      for (const mx of [-1.45, 0.0, 1.45]) {
        addBox(gEntrance, mMullion, wx + mx * tx, Y_PIAZZA + 22.3, wz + mx * tz, 0.12, 1.72, 0.34, -a);
      }
      if (i % 2 === 0) {
        const ac = a + 0.068;
        const cx = SUN_X + (R_IN + 0.14) * Math.sin(ac);
        const cz = SUN_Z - (R_IN + 0.14) * Math.cos(ac);
        addBox(gEntrance, mLouver, cx, Y_PIAZZA + 22.4, cz, 1.32, 2.05, 0.72, -ac);
        addCyl(gEntrance, mCrimson, cx - 0.08 * Math.sin(ac), Y_PIAZZA + 22.4, cz + 0.08 * Math.cos(ac), 0.38, 2.02, 0, 0, false);
      }

      if (Math.abs(a) < 0.22) continue;

      for (const off of [-1.45, 1.45]) {
        const bx = wx + off * tx, bz = wz + off * tz;
        addBox(gEntrance, mGlassDark, bx, Y_PIAZZA + 5.7, bz, 2.20, 2.55, 0.28, -a);
        addBox(gEntrance, mTileWarm, bx, Y_PIAZZA + 6.72, bz, 2.20, 0.65, 0.32, -a);
        addBox(gEntrance, mGlassDark, bx, Y_PIAZZA + 11.1, bz, 2.20, 2.38, 0.28, -a);
        addBox(gEntrance, mGlassDark, bx, Y_PIAZZA + 15.1, bz, 2.20, 2.38, 0.28, -a);
        addBox(gEntrance, mTileLight, bx, Y_PIAZZA + 15.1, bz, 2.26, 0.22, 0.34, -a);
        addBox(gEntrance, mTileLight, bx, Y_PIAZZA + 15.1, bz, 0.22, 2.44, 0.34, -a);
      }
    }

    // 3D. Articulate the visible South Academic Wing end gable wall (x=54, z=75.5, visible right foreground of viewer.png!)
    // so it is NEVER a blank monolithic white wall!
    const gAng = 0.14;
    const cg = Math.cos(gAng), sg = Math.sin(gAng);
    for (let fl = 0; fl < 4; fl++) {
      const wy = Y_PIAZZA + 5.2 + fl * 4.2;
      // West-facing facade of South wing cap (local z = +8.08)
      for (const dx of [-6.5, -2.2, 2.2, 6.5]) {
        const px = 54.0 + dx * cg + 8.08 * sg;
        const pz = 75.5 - dx * sg + 8.08 * cg;
        addBox(gEntrance, mGlassDark, px, wy, pz, 2.6, 2.0, 0.20, gAng);
      }
      // North-facing return wall (local x = -11.08) visible from Piazza!
      for (const dz of [-4.2, 0.2, 4.4]) {
        const px = 54.0 - 11.08 * cg + dz * sg;
        const pz = 75.5 + 11.08 * sg + dz * cg;
        addBox(gEntrance, mGlassDark, px, wy, pz, 0.20, 2.0, 2.4, gAng);
      }
    }
    // 4/F dark horizontal ribbon band wrapping South wing gable cap
    addBox(gEntrance, mGlassDark, 54.0 + 8.08 * sg, Y_PIAZZA + 19.4, 75.5 + 8.08 * cg, 19.0, 1.5, 0.22, gAng);

    // 3E. Three subtle white semicircular skylight roof arches peeking above central Entrance Wing parapet
    for (const dx of [-11.5, 0.0, 11.5]) {
      const am = new T.Mesh(new T.TorusGeometry(3.4, 0.24, 6, 16, PI), mTileLight);
      am.position.set(dx, Y_PIAZZA + 24.3, 15.2);
      gEntrance.add(am);
    }

    // 3F. EXPOSITION HALL 展覽廳 signage above North Piazza ground-floor entrance
    const expAng = -0.34;
    const ex = SUN_X + (R_IN + 1.0) * Math.sin(expAng);
    const ez = SUN_Z - (R_IN + 1.0) * Math.cos(expAng);
    hk.lettering(gEntrance, "EXPOSITION HALL  展覽廳", 5.8, 0.82, ex, Y_PIAZZA + 4.4, ez, -expAng, "#182028", "sans-serif");
  })();

  // =========================================================================
  // 4. BLENDER ATRIUM BARREL-VAULT SPACE-FRAME (12x!) + DEDICATED UNCLUTTERED ATRIUM SIGNAGE BAND
  // =========================================================================
  (function mountAtriumCloseDetails() {
    const ATR_X = -0.5, ATR_Z = -19.3, ATR_Y = Y_PIAZZA;
    const BAY_LEN = 33.4 / 12.0;

    const vaultBayGeo = window.hkustAtriumVault(T);
    const vaultInst = new T.InstancedMesh(vaultBayGeo, mAtriumBlue, 12);
    const m4 = new T.Matrix4();
    for (let i = 0; i < 12; i++) {
      const bz = ATR_Z - 16.7 + (i + 0.5) * BAY_LEN;
      m4.makeTranslation(ATR_X, ATR_Y + 26.75, bz);
      vaultInst.setMatrixAt(i, m4);
    }
    vaultInst.instanceMatrix.needsUpdate = true;
    gAtrium.add(vaultInst);

    const spanX = 31.6, rise = 7.2;
    const rArch = (0.25 * spanX * spanX + rise * rise) / (2 * rise);
    const zCtr = ATR_Y + 26.8 + rise - rArch;
    for (const gz of [ATR_Z - 16.7, ATR_Z + 16.7]) {
      for (let ix = -5; ix <= 5; ix++) {
        const px = ATR_X + ix * 2.6;
        const topY = zCtr + Math.sqrt(Math.max(0, rArch * rArch - (px - ATR_X) ** 2));
        const h = topY - (ATR_Y + 26.8);
        if (h > 0.4) addBox(gAtrium, mAtriumBlue, px, ATR_Y + 26.8 + h * 0.5, gz, 0.18, h, 0.18);
      }
    }

    // DEDICATED UNINTERRUPTED WHITE SPANDREL BAND for '香港賽馬會大堂 / THE HONG KONG JOCKEY CLUB ATRIUM'
    // Seated cleanly between fl=0 windows (y=30.4) and fl=1 windows (y=35.8) with ZERO overlap!
    hk.lettering(gAtrium, "香 港 賽 馬 會 大 堂", 11.4, 1.25, ATR_X + 0.6, ATR_Y + 13.75, -35.80, 0, "#141c24", "Georgia");
    hk.lettering(gAtrium, "THE HONG KONG JOCKEY CLUB ATRIUM", 12.8, 0.85, ATR_X + 0.6, ATR_Y + 12.75, -35.80, 0, "#1e2832", "sans-serif");
    // Detailed blue-and-gold Hong Kong Jockey Club circular crest emblem
    const crestTex = hk.canvas(128, 128, (c, w, h) => {
      c.clearRect(0, 0, w, h);
      c.fillStyle = "#173c73";
      c.beginPath(); c.arc(64, 64, 58, 0, PI * 2); c.fill();
      c.strokeStyle = "#e0b648"; c.lineWidth = 7;
      c.beginPath(); c.arc(64, 64, 48, 0, PI * 2); c.stroke();
      c.fillStyle = "#e0b648";
      c.fillRect(54, 28, 20, 72);
      c.fillRect(30, 56, 68, 14);
    });
    const crest = new T.Mesh(new T.PlaneGeometry(1.45, 1.45), new T.MeshBasicMaterial({map: crestTex, transparent: true, depthWrite: false}));
    crest.position.set(ATR_X - 7.1, ATR_Y + 13.25, -35.78);
    gAtrium.add(crest);

    // 4 tiers of blue-framed dark interior office windows (leaving wide clear horizontal band around y=32.2..34.6 for signage!)
    const eastRows = [10.4, 16.0, 19.8, 23.4];
    for (let fl = 0; fl < 4; fl++) {
      const wy = ATR_Y + eastRows[fl];
      for (let wx = -13.5; wx <= 12.5; wx += 2.6) {
        addBox(gAtrium, mAtriumBlue, wx, wy, -35.92, 1.40, 1.40, 0.18);
        addBox(gAtrium, mGlassInterior, wx, wy, -35.84, 1.10, 1.10, 0.16);
      }
      for (let wz = -33.0; wz <= -5.0; wz += 2.8) {
        if (fl >= 2 && Math.abs(wz - ATR_Z) < 6.2) continue;
        for (const side of [-1, 1]) {
          const sx = ATR_X + side * 15.92;
          addBox(gAtrium, mAtriumBlue, sx, wy, wz, 0.18, 1.40, 1.40);
          addBox(gAtrium, mGlassInterior, sx - side * 0.08, wy, wz, 0.16, 1.10, 1.10);
        }
      }
    }

    for (const side of [-1, 1]) {
      const bx = ATR_X + side * 15.8;
      const balc = new T.Mesh(new T.CylinderGeometry(5.6, 5.4, 1.5, 16, 1, false, side > 0 ? PI : 0, PI), mTileLight);
      balc.scale.set(0.36, 1, 1);
      balc.position.set(bx, ATR_Y + 18.8, ATR_Z);
      gAtrium.add(balc);
      const lun = new T.Mesh(new T.CircleGeometry(4.4, 18, 0, PI), mGlassInterior);
      lun.rotation.y = side > 0 ? -PI / 2 : PI / 2;
      lun.position.set(bx - side * 0.08, ATR_Y + 20.0, ATR_Z);
      gAtrium.add(lun);
      addBox(gAtrium, mCrimson, bx - side * 0.14, ATR_Y + 22.1, ATR_Z, 0.18, 4.1, 0.34);
    }

    const sconceGeo = new T.ConeGeometry(0.45, 0.62, 4);
    sconceGeo.rotateX(PI);
    for (let wx = -12.5; wx <= 11.5; wx += 4.8) {
      pushInst(gAtrium, sconceGeo, mCrimson, wx, ATR_Y + 9.2, -35.5, 1, 1, 1);
    }
    for (let wz = -31.5; wz <= -7.5; wz += 4.8) {
      pushInst(gAtrium, sconceGeo, mCrimson, ATR_X - 15.5, ATR_Y + 9.2, wz, 1, 1, 1);
      pushInst(gAtrium, sconceGeo, mCrimson, ATR_X + 15.5, ATR_Y + 9.2, wz, 1, 1, 1);
    }

    addBox(gAtrium, mTileLight, ATR_X - 6.8, ATR_Y + 0.55, -22.5, 0.32, 1.1, 13.6);
    addBox(gAtrium, mTileLight, ATR_X + 6.8, ATR_Y + 0.55, -22.5, 0.32, 1.1, 13.6);
    addBox(gAtrium, mCrimson, ATR_X - 6.8, ATR_Y + 1.15, -22.5, 0.38, 0.12, 13.8);
    addBox(gAtrium, mCrimson, ATR_X + 6.8, ATR_Y + 1.15, -22.5, 0.38, 0.12, 13.8);
    addBox(gAtrium, mYellowRail, ATR_X - 4.4, ATR_Y - 1.4, -22.0, 0.35, 3.8, 7.6);
    addBox(gAtrium, mYellowRail, ATR_X + 4.4, ATR_Y - 1.4, -22.0, 0.35, 3.8, 7.6);

    const atrCrown = new T.IcosahedronGeometry(1.5, 1);
    for (const [tx, tz] of [[-11.8, -28.0], [-11.8, -16.0], [10.8, -28.0], [10.8, -16.0]]) {
      addBox(gAtrium, mTileWarm, tx, ATR_Y + 0.55, tz, 1.5, 1.1, 1.5);
      addCyl(gPlanting, mTrunk, tx, ATR_Y + 2.2, tz, 0.14, 2.4, 0, 0, false);
      pushInst(gPlanting, atrCrown, mFoliageA, tx, ATR_Y + 3.8, tz, 1.15, 0.88, 1.15);
    }
  })();

  // =========================================================================
  // 5. BLENDER JADE-GREEN PIAZZA CANOPY (1x) + GLAZED SKYLIGHT DECK
  // =========================================================================
  (function mountGreenCanopy() {
    const canGeo = window.hkustPiazzaCanopy(T);
    const canMesh = new T.Mesh(canGeo, mJadeGreen);
    canMesh.position.set(30.1, Y_PIAZZA + 8.5, 65.6);
    gCanopy.add(canMesh);
    addBox(gCanopy, mGlassSky, 30.1, Y_PIAZZA + 9.52, 65.6, 13.8, 0.08, 13.8);
  })();

  // =========================================================================
  // 6. BLENDER EAST SEA-VIEW PORTAL 'MUSHROOM' (1x) + NON-CLIPPING CRIMSON LATTICE + CONNECTED LOGGIAS
  // =========================================================================
  (function mountEastPortalDetails() {
    const CX = -0.5, Z_EAST = -56.0;

    const epGeo = window.hkustEastPortal(T);
    const epMesh = new T.Mesh(epGeo, mTileLight);
    epMesh.position.set(CX, Y_PIAZZA, Z_EAST);
    gEastPortal.add(epMesh);

    // Subtle crimson railing rim along the EAST (-Z) curved Mushroom balcony coping
    const railArc = 2.26;
    const mRail = new T.Mesh(new T.TorusGeometry(11.3, 0.065, 6, 28, railArc), mCrimson);
    mRail.rotation.set(PI / 2, 0, -PI * 0.5 - railArc * 0.5);
    mRail.position.set(CX, Y_PIAZZA + 1.28, Z_EAST + 4.6);
    gEastPortal.add(mRail);

    // Curved curtain-wall mullions on EAST (-Z) side of East Portal arched blue glass window
    const winArc = 1.12;
    for (let y = 29.5; y <= 41.5; y += 1.5) {
      const mRing = new T.Mesh(new T.TorusGeometry(13.48, 0.065, 4, 22, winArc), mMullion);
      mRing.rotation.set(PI / 2, 0, -PI * 0.5 - winArc * 0.5);
      mRing.position.set(CX, y, -42.5);
      gEastPortal.add(mRing);
    }
    for (let i = -4; i <= 4; i++) {
      const a = i * 0.13;
      addBox(gEastPortal, mMullion, CX + 13.50 * Math.sin(a), 35.6, -42.5 - 13.50 * Math.cos(a), 0.12, 13.6, 0.12, -a);
    }

    // SINGLE GRAND CRIMSON-RED ARCHED LATTICE GRILLE seated cleanly at y = 14.2..18.2 m —
    // 2.0 m ABOVE the LG3 Bridge Link roof (y = 12.2 m) with ZERO interpenetration!
    const gy = 14.2, rArchG = 4.0;
    const gBack = new T.Mesh(new T.CircleGeometry(rArchG, 18, 0, PI), mDarkRecess);
    gBack.rotation.y = PI;
    gBack.position.set(CX, gy, Z_EAST + 1.85);
    gEastPortal.add(gBack);
    const gRim = new T.Mesh(new T.TorusGeometry(rArchG, 0.15, 6, 18, PI), mCrimson);
    gRim.rotation.y = PI;
    gRim.position.set(CX, gy, Z_EAST + 1.76);
    gEastPortal.add(gRim);
    for (let gx = -3.0; gx <= 3.0; gx += 0.86) {
      const gh = Math.sqrt(Math.max(0, rArchG * rArchG - gx * gx));
      addBox(gEastPortal, mCrimson, CX + gx, gy + gh * 0.5, Z_EAST + 1.74, 0.10, gh, 0.10);
    }
    for (const dy of [1.1, 2.2, 3.2]) {
      const gw = 2 * Math.sqrt(Math.max(0, rArchG * rArchG - dy * dy));
      addBox(gEastPortal, mCrimson, CX, gy + dy, Z_EAST + 1.74, gw, 0.10, 0.10);
    }
    // Crisp white masonry portal surround framing where LG3 Bridge Link exits the undercroft wall (y = 7.2..12.2)
    addBox(gEastPortal, mTileLight, CX, 12.35, Z_EAST + 1.4, 9.2, 0.85, 1.2);

    // Vertical strips of paired '田' staircase windows + CONNECTED recessed stair-landing loggias (zero floating shelves!)
    for (let fl = 0; fl < 14; fl++) {
      const wy = 3.2 + fl * 3.65;
      for (const px of [-12.2, 11.2]) {
        addBox(gEastPortal, mGlassDark, px, wy, Z_EAST - 0.10, 1.48, 1.48, 0.18);
        addBox(gEastPortal, mTileLight, px, wy, Z_EAST - 0.14, 1.54, 0.16, 0.20);
        addBox(gEastPortal, mTileLight, px, wy, Z_EAST - 0.14, 0.16, 1.54, 0.20);
      }
      // Connected stepped recessed corner loggias with solid parapet, side return wall & dark doorway into pylons!
      if (fl < 5) {
        const ly = 3.4 + fl * 3.8;
        for (const [lx, side] of [[-9.6, -1], [8.6, 1]]) {
          addBox(gEastPortal, mTileLight, lx, ly, Z_EAST + 0.65, 2.4, 0.45, 2.2);
          addBox(gEastPortal, mTileLight, lx, ly + 0.55, Z_EAST - 0.35, 2.4, 0.85, 0.24);
          addBox(gEastPortal, mDarkRecess, lx + side * 0.95, ly + 1.35, Z_EAST + 0.65, 0.24, 2.2, 1.6);
        }
      }
    }

    const topLun = new T.Mesh(new T.CircleGeometry(3.1, 18, 0, PI), mGlassCurtain);
    topLun.rotation.y = PI;
    topLun.position.set(CX, Y_PIAZZA + 31.8, Z_EAST - 0.05);
    gEastPortal.add(topLun);

    for (let fl = 0; fl < 4; fl++) {
      const wy = 32.0 + fl * 3.6;
      for (const px of [-32.5, -29.2, -26.0]) addBox(gEastPortal, mGlassDark, px, wy, -53.56, 1.38, 1.38, 0.18);
    }
    for (const hy of [9.5, 16.0, 22.5]) addBox(gEastPortal, mGlassDark, -29.2, hy, -53.56, 8.8, 1.25, 0.18);
  })();

  // =========================================================================
  // 7. LEE SHAU KEE LIBRARY 12x12 CURVED MULLIONS, FLUSH CUBE MULLIONS & ONE-WORLD-FOUNTAIN
  // =========================================================================
  (function buildLibraryAndFountainDetails() {
    const LX = -67.0, LZ = -22.0, R_LIB = 38.2;

    const libArc = 1.48;
    for (let y = 11.4; y <= 32.6; y += 2.12) {
      const ring = new T.Mesh(new T.TorusGeometry(R_LIB + 0.06, 0.085, 4, 30, libArc), mMullion);
      ring.rotation.set(PI / 2, 0, -PI * 0.5 - libArc * 0.5 + 0.02);
      ring.position.set(LX, y, LZ);
      gLibrary.add(ring);
    }
    for (let i = 0; i <= 14; i++) {
      const a = -0.76 + 1.48 * (i / 14);
      addBox(gLibrary, mMullion, LX + (R_LIB + 0.06) * Math.sin(a), 21.9, LZ - (R_LIB + 0.06) * Math.cos(a), 0.13, 21.4, 0.14, -a);
    }

    // Flush 4x6 mullion grid built INSIDE the rotated cubeGrp local space (ZERO crooked slicing or z-fighting!)
    const cubeGrp = gLibrary.userData.cubeGrp;
    if (cubeGrp) {
      const wC = 11.4, hC = 16.0, dC = 8.2;
      // Front (-Z East face) horizontal & vertical mullions
      for (let cy = -6.0; cy <= 6.5; cy += 2.5) {
        const hBar = new T.Mesh(new T.BoxGeometry(wC + 0.12, 0.13, 0.12), mMullion);
        hBar.position.set(0, cy, -dC * 0.5 - 0.04);
        cubeGrp.add(hBar);
        for (const sx of [-wC * 0.5 - 0.04, wC * 0.5 + 0.04]) {
          const sBar = new T.Mesh(new T.BoxGeometry(0.12, 0.13, dC + 0.08), mMullion);
          sBar.position.set(sx, cy, 0);
          cubeGrp.add(sBar);
        }
      }
      for (let cx = -wC * 0.5; cx <= wC * 0.5 + 0.01; cx += wC / 5) {
        const vBar = new T.Mesh(new T.BoxGeometry(0.13, hC + 0.06, 0.12), mMullion);
        vBar.position.set(cx, 0, -dC * 0.5 - 0.04);
        cubeGrp.add(vBar);
      }
      for (const sx of [-wC * 0.5 - 0.04, wC * 0.5 + 0.04]) {
        for (let cz = -dC * 0.5; cz <= dC * 0.5 + 0.01; cz += dC / 3) {
          const svBar = new T.Mesh(new T.BoxGeometry(0.12, hC + 0.06, 0.13), mMullion);
          svBar.position.set(sx, 0, cz);
          cubeGrp.add(svBar);
        }
      }
    }

    for (let i = 0; i <= 15; i++) {
      const a = -1.28 + 2.10 * (i / 15);
      addBox(gLibrary, mGlassDark, LX + (R_LIB - 0.30) * Math.sin(a), 35.2, LZ - (R_LIB - 0.30) * Math.cos(a), 1.55, 1.55, 0.28, -a);
    }

    for (let i = 0; i < 8; i++) {
      const a = -0.45 + 1.25 * (i / 7);
      const wx = LX + (R_LIB + 2.02) * Math.sin(a);
      const wz = LZ - (R_LIB + 2.02) * Math.cos(a);
      addBox(gLibrary, mGlassDark, wx, 3.2, wz, 3.6, 5.2, 0.30, -a);
      addBox(gLibrary, mCrimson, wx + 0.16 * Math.sin(a), 1.1, wz - 0.16 * Math.cos(a), 3.8, 0.55, 0.14, -a);
      addBox(gLibrary, mGlassDark, wx, 8.2, wz, 3.2, 2.5, 0.30, -a);
      if (i % 2 === 0) {
        addBox(gLibrary, mTileLight, wx + 0.08 * Math.sin(a), 8.2, wz - 0.08 * Math.cos(a), 3.3, 0.22, 0.34, -a);
        addBox(gLibrary, mTileLight, wx + 0.08 * Math.sin(a), 8.2, wz - 0.08 * Math.cos(a), 0.22, 2.6, 0.34, -a);
      }
    }

    for (let r = 0; r < 3; r++) {
      for (let c = 0; c < 3; c++) {
        const a = -0.82 - c * 0.045;
        addBox(gLibrary, mGlassDark, LX + (R_LIB - 0.22) * Math.sin(a), 12.2 + r * 1.45, LZ - (R_LIB - 0.22) * Math.cos(a), 0.72, 0.72, 0.28, -a);
      }
    }

    const FX = -31.5, FZ = -81.9;
    const mBronze = new T.MeshStandardMaterial({color: "#7a5e44", roughness: 0.62, metalness: 0.38});
    const mJet = new T.MeshStandardMaterial({color: "#e2f2fa", roughness: 0.14, transparent: true, opacity: 0.74});
    for (const [dx, dz, rx, rz] of [[-4.2, -3.5, 2.8, 1.8], [3.8, -4.0, 2.6, 1.6], [0.2, 0.5, 3.4, 2.2], [-5.2, 4.4, 2.2, 1.5], [4.6, 3.8, 2.4, 1.7]]) {
      const isl = new T.Mesh(new T.CylinderGeometry(1, 1.15, 0.85, 10), mBronze);
      isl.scale.set(rx, 1, rz);
      isl.position.set(FX + dx, 0.58, FZ + dz);
      gWater.add(isl);
    }
    for (let k = 0; k < 6; k++) {
      const a0 = k * (PI / 3), a1 = a0 + 1.85;
      const pts = [];
      for (let s = 0; s <= 12; s++) {
        const t = s / 12;
        pts.push(new T.Vector3(
          FX + (1 - t) * 7.8 * Math.cos(a0) + t * 5.2 * Math.cos(a1),
          0.45 + 4.4 * Math.sin(t * PI),
          FZ + (1 - t) * 7.8 * Math.sin(a0) + t * 5.2 * Math.sin(a1)
        ));
      }
      gWater.add(new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts), 14, 0.072, 5, false), mJet));
    }
  })();

  // =========================================================================
  // 8. ICONIC HKUST ENTRY MONOLITH LETTERING (File:Gate of HKUST.jpg)
  // =========================================================================
  (function buildGateSignage() {
    const GX = -58.0, GZ = 82.0, GY = Y_PIAZZA;
    const ang = 0.20, nx = Math.sin(ang), nz = Math.cos(ang);
    hk.lettering(gGate, "香 港 科 技 大 學", 4.6, 0.65, GX + nx * 0.28, GY + 1.94, GZ + nz * 0.28, ang, "#f2f5f8", "Georgia");
    hk.lettering(gGate, "THE HONG KONG UNIVERSITY OF SCIENCE & TECHNOLOGY", 6.1, 0.42, GX + nx * 0.28, GY + 1.24, GZ + nz * 0.28, ang, "#e2e8ee", "sans-serif");
  })();

  // =========================================================================
  // 9. BRIDGE LINK RIBBED SKYLIGHT, LIFT TOWER & ALL ACADEMIC WING ELEVATION ARTICULATION
  // =========================================================================
  (function buildAcademicDetails() {
    const Y_BL = 7.4;
    for (let bz = -57.0; bz >= -112.0; bz -= 3.2) {
      addBox(gWings, mTileLight, -0.5, Y_BL + 4.45, bz, 4.4, 1.45, 0.28);
      addBox(gWings, mCrimson, -3.35, Y_BL + 3.6, bz, 0.14, 0.34, 2.8);
      addBox(gWings, mCrimson, 2.35, Y_BL + 3.6, bz, 0.14, 0.34, 2.8);
    }

    // Bridge Link Lift Tower fenestration & architectural louvers on ALL 4 faces (no blank white slab in view-wings!)
    addBox(gWings, mGlassCurtain, -0.5, 21.5, -122.58, 5.2, 16.0, 0.22); // East face panoramic lift glazing
    addBox(gWings, mLouver, -0.5, 31.8, -122.58, 8.6, 2.2, 0.22);
    for (const sx of [-6.32, 5.32]) {
      for (const wy of [8.5, 14.5, 20.5, 26.5]) addBox(gWings, mGlassDark, sx, wy, -118.0, 0.22, 2.2, 4.6);
      addBox(gWings, mLouver, sx, 31.8, -118.0, 0.22, 2.0, 6.2);
    }
    addBox(gWings, mTileWarm, -0.5, 34.4, -118.0, 10.2, 0.8, 7.8);

    // Mechanical rooftop louver boxes on South Academic Wings
    for (const [rx, rz, rw, rd] of [
      [104, 52, 14, 16], [122, 68, 12, 14], [180, 42, 16, 10],
      [42, -26, 12, 22], [108, -26, 16, 20], [180, -26, 14, 18],
    ]) {
      addBox(gWings, mTileWarm, rx, 44.0, rz, rw, 3.2, rd);
      addBox(gWings, mLouver, rx, 44.0, rz + rd * 0.5 + 0.05, rw - 1.5, 1.8, 0.14);
    }

    // Paired rhythmic windows along West Academic Wings
    for (let fl = 0; fl < 4; fl++) {
      const wy = 23.0 + fl * 4.4;
      for (let wx = 93; wx <= 130; wx += 4.5) addBox(gWings, mGlassDark, wx, wy, 90.08, 2.4, 2.2, 0.20);
      for (let wx = 165; wx <= 195; wx += 4.5) addBox(gWings, mGlassDark, wx, wy, 53.58, 2.4, 2.2, 0.20);
    }

    // East Sea-View Academic Wing & 3 projecting pavilion facades cascading to LG7
    for (let fl = 0; fl < 8; fl++) {
      const wy = 4.5 + fl * 4.2;
      for (let wx = 66; wx <= 188; wx += 6.5) addBox(gWings, mGlassDark, wx, wy, -52.08, 3.2, 2.1, 0.20);
      for (const px of [96.3, 120.7, 169.6]) {
        if (wy > 34) continue;
        addBox(gWings, mGlassDark, px - 3.2, wy, -63.56, 3.6, 2.0, 0.20);
        addBox(gWings, mGlassDark, px + 3.2, wy, -63.56, 3.6, 2.0, 0.20);
        // Side return windows on projecting pavilions (visible from SE in view-wings.png!)
        addBox(gWings, mGlassDark, px + 7.66, wy, -57.5, 0.20, 1.9, 6.2);
      }
    }

    // South Sea-View Monumental Portal Block (acad-wings.jpg!) — articulated on BOTH East (-Z) and South (+X) faces!
    for (let fl = 0; fl < 3; fl++) {
      const wy = 6.5 + fl * 4.2;
      addBox(gWings, mGlassDark, 45.0, wy, -87.08, 13.0, 1.8, 0.20);
      addBox(gWings, mGlassDark, 57.08, wy, -76.0, 0.20, 1.8, 12.5);
    }
    for (const px of [35.8, 54.2]) {
      for (let dy = 21.5; dy <= 32.5; dy += 4.2) addBox(gWings, mGlassDark, px, dy, -87.08, 2.6, 1.4, 0.20);
    }
    // Signature triple-dot vertical stair windows & upper louver slots on South face (x = +57.08) of Portal Block!
    for (let dy = 21.5; dy <= 33.5; dy += 4.0) {
      for (const dz of [-81.5, -76.0, -70.5]) addBox(gWings, mGlassDark, 57.08, dy, dz, 0.20, 1.6, 2.2);
    }
    addBox(gWings, mLouver, 57.08, 39.5, -76.0, 0.20, 1.4, 15.0);
    addBox(gWings, mLouver, 45.0, 39.5, -87.08, 15.0, 1.4, 0.20);

    // Courtyard 1 & Courtyard 2 stepped terrace walkways
    for (const cx of [72.0, 145.2]) {
      addBox(gPaving, mTileWarm, cx, 16.16, -18.0, 3.6, 0.14, 34.0);
      addBox(gPaving, mTileWarm, cx, 16.16, -18.0, 32.0, 0.14, 3.6);
    }
  })();
};
