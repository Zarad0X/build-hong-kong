/* HKUST close-up & viewer architectural details (loaded on demand for mapExterior & viewer ONLY).
 * Mounts the 4 Blender 5.2.6 LTS sculpted meshes identically in mapExterior and viewer:
 *   - hkustSundial      (1x)  Red Bird Sundial 'Circle of Time' (Charles & Joan Walsh-Smith, 1991)
 *   - hkustAtriumVault  (12x) Jockey Club Atrium modular barrel-vault space-frame skylight bay
 *   - hkustPiazzaCanopy (1x)  Upward-sloping jade-green tubular space-frame canopy + sawtooth crest
 *   - hkustEastPortal   (1x)  East Sea-View Portal 'Mushroom' cantilevered balcony & curved eyebrows
 * All signage is 100% verbatim from dated Wikimedia Commons photographs (zero unverified text!).
 */
window.buildHKUSTCloseDetails = function buildHKUSTCloseDetails(ctx) {
  const {T, hk, Y_PIAZZA, SUN_X, SUN_Z, LX, LZ, groups, mats, addBox, addCyl, pushInst, unitBox} = ctx;
  const PI = Math.PI;
  const {gSundial, gEntrance, gAtrium, gEastPortal, gLibrary, gCanopy, gSports, gWings, gGate, gPaving, gWater, gContext} = groups;
  const {
    mTile, mTileLight, mTileWarm, mTileDark, mSmoothWhite, mIvyWall, mDarkRecess, mLouver, mMullion,
    mGlassSky, mGlassCurtain, mGlassDark, mGlassInterior, mGlassClear, mRedBird, mCrimson, mJadeGreen,
    mAtriumBlue, mSteel, mYellowRail, mPiazzaPave, mConcrete, mRoof,
  } = mats;

  // Helper: deeply recessed 3D framed architectural window (outer mullion surround + dark pane + sill + divider bar)
  // Eliminates flat blue stickers on ALL close-up elevations (Fixes #15 & #16!).
  function addFramedWin(parent, x, y, z, w, h, face = "z+", divider = true) {
    const t = 0.24;
    if (face === "z+" || face === "z-") {
      const s = face === "z+" ? 1 : -1;
      addBox(parent, mMullion, x, y, z + s * 0.04, w + 0.16, h + 0.16, t);
      addBox(parent, mGlassDark, x, y, z + s * 0.11, w - 0.10, h - 0.10, 0.14);
      addBox(parent, mTileLight, x, y - h * 0.5 - 0.10, z + s * 0.14, w + 0.26, 0.14, 0.30);
      if (divider) addBox(parent, mMullion, x, y, z + s * 0.17, 0.08, h - 0.08, 0.08);
    } else {
      const s = face === "x+" ? 1 : -1;
      addBox(parent, mMullion, x + s * 0.04, y, z, t, h + 0.16, w + 0.16);
      addBox(parent, mGlassDark, x + s * 0.11, y, z, 0.14, h - 0.10, w - 0.10);
      addBox(parent, mTileLight, x + s * 0.14, y - h * 0.5 - 0.10, z, 0.30, 0.14, w + 0.26);
      if (divider) addBox(parent, mMullion, x + s * 0.17, y, z, 0.08, h - 0.08, 0.08);
    }
  }

  // =========================================================================
  // 1. BLENDER RED BIRD SUNDIAL + CONICAL GNOMON TIPS + DENSE EQUATORIAL DIAL + PLANTERS (17.jpg, 26.jpg)
  // =========================================================================
  (function mountSundial() {
    const Y_BASE = Y_PIAZZA + 1.56;
    const sunGeo = window.hkustSundial(T);
    const sunMesh = new T.Mesh(sunGeo, mRedBird);
    sunMesh.position.set(SUN_X, Y_BASE, SUN_Z);
    gSundial.add(sunMesh);

    // 22.34° polar-aligned brushed stainless-steel gnomon rod + conical mounting bosses at BOTH tips (26.jpg — Finding #1!)
    const pStart = new T.Vector3(SUN_X + 2.68, Y_BASE + 3.16, SUN_Z);
    const pEnd = new T.Vector3(SUN_X - 1.08, Y_BASE + 4.70, SUN_Z);
    const gVec = new T.Vector3().subVectors(pEnd, pStart);
    const gLen = gVec.length();
    const gDir = gVec.clone().normalize();
    const gMesh = new T.Mesh(new T.CylinderGeometry(0.038, 0.038, gLen, 10), mSteel);
    gMesh.position.copy(pStart).addScaledVector(gVec, 0.5);
    gMesh.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), gDir);
    gSundial.add(gMesh);

    // Conical stainless mounting ferrules at South prow & North throat
    for (const [pt, sign] of [[pStart, 1], [pEnd, -1]]) {
      const cone = new T.Mesh(new T.CylinderGeometry(0.036, 0.115, 0.34, 12), mSteel);
      cone.position.copy(pt).addScaledVector(gDir, sign * 0.12);
      cone.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), gDir.clone().multiplyScalar(sign));
      gSundial.add(cone);
    }

    // Dense white hour, half-hour & quarter-hour equatorial markings + numerals (7..12..5) along concave inner dial (26.jpg, 20.jpg!)
    const lat = 22.34 * PI / 180;
    const ux = Math.sin(lat), uz = Math.cos(lat);
    const gx = -Math.cos(lat), gz = Math.sin(lat);
    const cx0 = 0.38, cz0 = 3.86, rDial = 1.98;
    const dialTex = hk.canvas(1024, 160, (c, W, H) => {
      c.clearRect(0, 0, W, H);
      c.strokeStyle = "#ffffff";
      c.fillStyle = "#ffffff";
      c.textAlign = "center";
      c.textBaseline = "middle";
      // Fine quarter-hour, half-hour & bold hour graduation ticks across the full dial arc
      const hrs = ["7", "8", "9", "10", "11", "12", "1", "2", "3", "4", "5"];
      const totalTicks = (hrs.length - 1) * 4;
      for (let t = 0; t <= totalTicks; t++) {
        const x = (t + 2) / (totalTicks + 4) * W;
        const isHr = t % 4 === 0;
        const isHalf = t % 2 === 0;
        c.lineWidth = isHr ? 4.5 : isHalf ? 2.6 : 1.6;
        const len = isHr ? H * 0.42 : isHalf ? H * 0.28 : H * 0.18;
        c.beginPath();
        c.moveTo(x, 8); c.lineTo(x, 8 + len);
        c.moveTo(x, H - 8); c.lineTo(x, H - 8 - len * 0.65);
        c.stroke();
        if (isHr) {
          c.font = "bold 46px sans-serif";
          c.fillText(hrs[t / 4], x, H * 0.62);
        }
      }
      // Subtle equatorial center guide lines
      c.lineWidth = 2;
      c.beginPath(); c.moveTo(20, 8); c.lineTo(W - 20, 8); c.moveTo(20, H - 8); c.lineTo(W - 20, H - 8); c.stroke();
    });
    const dialStrip = new T.BufferGeometry();
    const nSeg = 40;
    const pos = [], uvs = [], idx = [];
    for (let i = 0; i <= nSeg; i++) {
      const s = -1 + 2 * (i / nSeg);
      const a = s * (78 * PI / 180);
      const rI = rDial + 0.22 * Math.pow(Math.abs(s), 2.0) - 0.025;
      const hw = (0.04 + 0.24 * Math.pow(Math.cos(s * PI * 0.5), 0.62));
      const yLoc = rI * Math.sin(a);
      const uLoc = -rI * Math.cos(a);
      for (const side of [-1, 1]) {
        const bx = cx0 + uLoc * ux + side * hw * gx;
        const by = yLoc;
        const bz = cz0 + uLoc * uz + side * hw * gz;
        pos.push(SUN_X + bx, Y_BASE + bz, SUN_Z - by);
        uvs.push(i / nSeg, side < 0 ? 0 : 1);
      }
      if (i < nSeg) {
        const k = i * 2;
        idx.push(k, k + 1, k + 2, k + 1, k + 3, k + 2);
      }
    }
    dialStrip.setAttribute("position", new T.Float32BufferAttribute(pos, 3));
    dialStrip.setAttribute("uv", new T.Float32BufferAttribute(uvs, 2));
    dialStrip.setIndex(idx);
    dialStrip.computeVertexNormals();
    gSundial.add(new T.Mesh(dialStrip, new T.MeshStandardMaterial({
      map: dialTex, transparent: true, roughness: 0.45, depthWrite: false, side: T.DoubleSide,
    })));

    // Two dark glazed ceramic planters flanking the West curved sandstone relief wall on the lower apron (17.jpg!)
    const mPot = new T.MeshStandardMaterial({color: "#1e272d", roughness: 0.36, metalness: 0.16});
    for (const aPot of [PI - 0.72, PI + 0.72]) {
      const px = SUN_X + 5.65 * Math.sin(aPot);
      const pz = SUN_Z - 5.65 * Math.cos(aPot);
      addCyl(gSundial, mPot, px, Y_PIAZZA + 0.28, pz, 0.52, 0.58);
    }
  })();

  // =========================================================================
  // 2. ENTRANCE ARC DEEP FENESTRATION, 4 SMOOTH PORTAL COLUMNS, 3D COFFERS,
  //    RECESSED VISITOR CENTER GLASS STOREFRONT & UPWARD-SLOPING GREEN CANOPY (#5, #6, #7, #10)
  // =========================================================================
  (function buildEntranceArcDetails() {
    const R_IN = 48.3;

    // 2A. 4 TALL SMOOTH WHITE ROUND COLUMNS INSIDE CENTRAL 3-BAY ENTRY PORTAL (11.jpg — Finding #7!)
    for (const [cx, cz] of [
      [-5.6, 16.5], [5.6, 16.5],
      [-5.6, 7.5],  [5.6, 7.5],
    ]) {
      addCyl(gEntrance, mSmoothWhite, cx, Y_PIAZZA + 4.42, cz, 0.54, 8.85);
    }

    // 2B. 3D RECESSED CIRCULAR CONCRETE COFFERS + DARK-RIMMED WARM DOWNLIGHTS IN CENTRAL ENTRY PORTAL CEILING (11.jpg — Finding #7!)
    const cofferGeo = new T.TorusGeometry(0.48, 0.10, 4, 12);
    cofferGeo.rotateX(PI / 2);
    const bezelGeo = new T.CylinderGeometry(0.24, 0.24, 0.10, 12);
    const lampGeo = new T.CylinderGeometry(0.14, 0.14, 0.11, 10);
    const mBezel = new T.MeshStandardMaterial({color: "#1b2025", roughness: 0.45, metalness: 0.3});
    const mWarmLamp = new T.MeshStandardMaterial({color: "#fff4d6", emissive: "#ffe6b0", emissiveIntensity: 0.9, roughness: 0.2});
    for (let ix = -6; ix <= 6; ix++) {
      for (let iz = 0; iz <= 13; iz++) {
        const cx = ix * 1.48;
        const cz = 21.6 - iz * 1.48;
        pushInst(gEntrance, cofferGeo, mTileWarm, cx, Y_PIAZZA + 8.62, cz, 1, 1, 1);
        if ((Math.abs(ix) % 3 === 1) && (iz % 3 === 1)) {
          pushInst(gEntrance, bezelGeo, mBezel, cx, Y_PIAZZA + 8.61, cz, 1, 1, 1);
          pushInst(gEntrance, lampGeo, mWarmLamp, cx, Y_PIAZZA + 8.59, cz, 1, 1, 1);
        }
      }
    }

    // 2C. Iconic Central Inverted Triangle Curtain Wall flanked by deep 3x3 square curtain walls (20.jpg — Finding #6!)
    const triGlass = new T.Shape();
    triGlass.moveTo(-4.15, 7.6);
    triGlass.lineTo(4.15, 7.6);
    triGlass.lineTo(0, 0);
    triGlass.closePath();
    const triMesh = new T.Mesh(new T.ExtrudeGeometry(triGlass, {depth: 0.34, bevelEnabled: false}), mGlassCurtain);
    triMesh.position.set(SUN_X, Y_PIAZZA + 10.8, SUN_Z - R_IN - 0.16);
    gEntrance.add(triMesh);
    for (const hy of [2.5, 5.0]) {
      const halfW = 4.15 * (hy / 7.6);
      addBox(gEntrance, mMullion, SUN_X, Y_PIAZZA + 10.8 + hy, SUN_Z - R_IN + 0.18, halfW * 2.0, 0.15, 0.14);
    }
    for (const [ox, ang] of [[-2.12, -0.50], [2.12, 0.50]]) {
      pushInst(gEntrance, unitBox, mMullion, SUN_X + ox, Y_PIAZZA + 14.6, SUN_Z - R_IN + 0.18, 0.22, 8.75, 0.16, 0, 0, ang);
    }
    addBox(gEntrance, mMullion, SUN_X, Y_PIAZZA + 18.42, SUN_Z - R_IN + 0.18, 8.6, 0.22, 0.16);

    // Paired deep 3x3 flanking square curtain walls (glass sits cleanly IN FRONT of backing frame toward Piazza! 20.jpg)
    for (const aSide of [-0.155, 0.155]) {
      const nx = Math.sin(aSide), nz = -Math.cos(aSide);
      const wx = SUN_X + (R_IN - 0.02) * nx;
      const wz = SUN_Z + (R_IN - 0.02) * nz;
      addBox(gEntrance, mMullion, wx, Y_PIAZZA + 14.6, wz, 5.75, 7.65, 0.24, -aSide);
      addBox(gEntrance, mGlassCurtain, wx - 0.16 * nx, Y_PIAZZA + 14.6, wz - 0.16 * nz, 5.45, 7.35, 0.18, -aSide);
      for (const dy of [-1.25, 1.25]) addBox(gEntrance, mMullion, wx - 0.28 * nx, Y_PIAZZA + 14.6 + dy, wz - 0.28 * nz, 5.55, 0.13, 0.08, -aSide);
      for (const dx of [-1.8, 0, 1.8]) {
        const tx = Math.cos(aSide) * dx, tz = Math.sin(aSide) * dx;
        addBox(gEntrance, mMullion, wx + tx - 0.28 * nx, Y_PIAZZA + 14.6, wz + tz - 0.28 * nz, 0.13, 7.45, 0.08, -aSide);
      }
    }

    // 2D. Deep Recessed Curved-Arc Fenestration + 4/F Continuous Ribbon Mullions + 5/F Recessed Red Columns & 3-Dot Windows (20.jpg, 27.jpg!)
    const nBays = 22;
    const aMin = -PI * 0.475, aMax = PI * 0.515;
    for (let i = 0; i <= nBays; i++) {
      const a = aMin + (aMax - aMin) * (i / nBays);
      const nx = Math.sin(a), nz = -Math.cos(a);
      const tx = Math.cos(a), tz = Math.sin(a);
      const isCentral = Math.abs(a) < 0.215;

      // 4/F continuous dark ribbon vertical mullions (unbroken across ENTIRE arc! 20.jpg, 27.jpg)
      for (const off of [-1.5, 0, 1.5]) {
        const mx = SUN_X + (R_IN + 0.20) * nx + off * tx;
        const mz = SUN_Z + (R_IN + 0.20) * nz + off * tz;
        addBox(gEntrance, mMullion, mx, Y_PIAZZA + 20.5, mz, 0.10, 1.82, 0.14, -a);
      }

      // 5/F RECESSED ATTIC GALLERY: slim deep-crimson round columns paired with fine-mullioned translucent dark-grey glazing (20.jpg, 17.jpg — Finding #22!)
      const r5 = R_IN + 0.62;
      if (i % 3 === 1) {
        const mDeepRed = new T.MeshStandardMaterial({color: "#84191e", roughness: 0.48, metalness: 0.16});
        addCyl(gEntrance, mDeepRed, SUN_X + r5 * nx, Y_PIAZZA + 23.55, SUN_Z + r5 * nz, 0.22, 2.85);
        // Subtle fine-mullioned recessed grey-blue glazing behind the slim column (NO stark solid-black stripe!)
        addBox(gEntrance, mGlassInterior, SUN_X + (R_IN + 1.24) * nx, Y_PIAZZA + 23.55, SUN_Z + (R_IN + 1.24) * nz, 4.4, 2.45, 0.18, -a);
        for (const moff of [-1.4, -0.5, 0.5, 1.4]) {
          addBox(gEntrance, mMullion, SUN_X + (R_IN + 1.12) * nx + moff * tx, Y_PIAZZA + 23.55, SUN_Z + (R_IN + 1.12) * nz + moff * tz, 0.08, 2.48, 0.10, -a);
        }
        addBox(gEntrance, mMullion, SUN_X + (R_IN + 1.12) * nx, Y_PIAZZA + 23.55, SUN_Z + (R_IN + 1.12) * nz, 4.45, 0.08, 0.10, -a);
      } else {
        // Triple small square recessed window clusters (20.jpg top parapet!)
        for (const off of [-1.15, 0, 1.15]) {
          const sx = SUN_X + (R_IN + 0.95) * nx + off * tx;
          const sz = SUN_Z + (R_IN + 0.95) * nz + off * tz;
          addBox(gEntrance, mMullion, sx, Y_PIAZZA + 23.55, sz, 0.86, 0.86, 0.32, -a);
          addBox(gEntrance, mGlassDark, sx - 0.08 * nx, Y_PIAZZA + 23.55, sz - 0.08 * nz, 0.72, 0.72, 0.20, -a);
        }
      }

      if (isCentral) continue;
      // Skip ground-floor bay where the Visitor Information Center sits (a = 0.25..0.43)
      const isVic = a > 0.25 && a < 0.43;
      const rW = R_IN - 0.02;
      const wx = SUN_X + rW * nx, wz = SUN_Z + rW * nz;

      // 2/F deep dark framed square windows + concrete sill (y = Y_PIAZZA + 12.2)
      // 3/F crisp '田' 4-pane dark framed windows (y = Y_PIAZZA + 16.4)
      for (const dx of [-1.45, 1.45]) {
        const bx = wx + dx * tx, bz = wz + dx * tz;
        // 2/F deep framed dark window
        addBox(gEntrance, mMullion, bx, Y_PIAZZA + 12.3, bz, 2.38, 2.68, 0.34, -a);
        addBox(gEntrance, mGlassDark, bx - 0.06 * nx, Y_PIAZZA + 12.3, bz - 0.06 * nz, 2.16, 2.46, 0.22, -a);
        addBox(gEntrance, mMullion, bx - 0.14 * nx, Y_PIAZZA + 12.3, bz - 0.14 * nz, 2.18, 0.10, 0.08, -a);
        addBox(gEntrance, mMullion, bx - 0.14 * nx, Y_PIAZZA + 12.3, bz - 0.14 * nz, 0.10, 2.48, 0.08, -a);
        addBox(gEntrance, mTileLight, bx - 0.14 * nx, Y_PIAZZA + 10.90, bz - 0.14 * nz, 2.52, 0.16, 0.32, -a);

        // 3/F '田' window with crisp white tiled cross bars (20.jpg, 27.jpg!)
        addBox(gEntrance, mMullion, bx, Y_PIAZZA + 16.45, bz, 2.38, 2.48, 0.34, -a);
        addBox(gEntrance, mGlassDark, bx - 0.06 * nx, Y_PIAZZA + 16.45, bz - 0.06 * nz, 2.18, 2.28, 0.22, -a);
        addBox(gEntrance, mTileLight, bx - 0.16 * nx, Y_PIAZZA + 16.45, bz - 0.16 * nz, 2.40, 0.22, 0.18, -a);
        addBox(gEntrance, mTileLight, bx - 0.16 * nx, Y_PIAZZA + 16.45, bz - 0.16 * nz, 0.22, 2.50, 0.18, -a);

        // 1/F Mezzanine recessed dark shaded glass over colonnade (skipping Visitor Center bay!)
        if (!isVic) {
          addBox(gEntrance, mMullion, bx, Y_PIAZZA + 8.15, bz, 2.36, 2.25, 0.32, -a);
          addBox(gEntrance, mGlassDark, bx - 0.06 * nx, Y_PIAZZA + 8.15, bz - 0.06 * nz, 2.16, 2.05, 0.20, -a);
        }
      }

      // Ground-floor recessed dark storefront glazing inside colonnade (skipping Visitor Center bay!)
      if (!isVic) {
        const sx = SUN_X + (R_IN + 3.68) * nx, sz = SUN_Z + (R_IN + 3.68) * nz;
        addBox(gEntrance, mGlassInterior, sx, Y_PIAZZA + 2.4, sz, 4.6, 4.6, 0.24, -a);
        for (const ox of [-1.5, 0, 1.5]) {
          addBox(gEntrance, mMullion, sx + ox * tx, Y_PIAZZA + 2.4, sz + ox * tz, 0.11, 4.6, 0.28, -a);
        }
      }
    }

    // 2E. MR & MRS HO TING SIK VISITOR INFORMATION CENTER (vicAng = 0.34, verbatim from 12.jpg — Finding #5!)
    //     Replaces opaque tan board with REAL deep recessed tiled portal, high clerestory transom window band,
    //     twin black cylinder wall sconces, 2 SMOOTH white round columns, clear black-framed glass storefront & lit interior!
    //     (NOTE: Unverified EXPOSITION HALL / 展覽廳 removed per R1 signs audit!)
    const vicAng = 0.34;
    const vnx = Math.sin(vicAng), vnz = -Math.cos(vicAng);
    const vtx = Math.cos(vicAng), vtz = Math.sin(vicAng);
    // Outer square white-tiled portal frame surround (flanking piers + crisp top portal header beam at R = R_IN + 0.65, 12.jpg!)
    for (const side of [-4.95, 4.95]) {
      const px = SUN_X + (R_IN + 1.6) * vnx + side * vtx;
      const pz = SUN_Z + (R_IN + 1.6) * vnz + side * vtz;
      addBox(gEntrance, mTileLight, px, Y_PIAZZA + 4.7, pz, 1.30, 9.4, 3.6, -vicAng);
    }
    addBox(gEntrance, mTileLight, SUN_X + (R_IN + 0.85) * vnx, Y_PIAZZA + 8.35, SUN_Z + (R_IN + 0.85) * vnz, 11.2, 2.1, 1.9, -vicAng);
    // Recessed middle white-tiled lintel fascia carrying the verbatim sign & twin black sconces (R = R_IN + 2.35, y = 3.85..5.85)
    const lnx = SUN_X + (R_IN + 2.35) * vnx, lnz = SUN_Z + (R_IN + 2.35) * vnz;
    addBox(gEntrance, mTileLight, lnx, Y_PIAZZA + 4.85, lnz, 9.2, 2.05, 0.65, -vicAng);
    // Dedicated crystal-clear neutral dark glass for Visitor Center storefront & clerestory (lets glowing interior show naturally! 12.jpg!)
    const mVicGlass = new T.MeshStandardMaterial({color: "#1e2c32", roughness: 0.08, metalness: 0.22, transparent: true, opacity: 0.22, side: T.DoubleSide});
    // Upper recessed clerestory transom window band ABOVE the lintel (y = Y_PIAZZA + 5.9..7.35, 12.jpg!)
    const clx = SUN_X + (R_IN + 3.0) * vnx, clz = SUN_Z + (R_IN + 3.0) * vnz;
    addBox(gEntrance, mVicGlass, clx, Y_PIAZZA + 6.6, clz, 8.8, 1.45, 0.14, -vicAng);
    for (let k = -3; k <= 3; k++) {
      addBox(gEntrance, mMullion, clx + k * 1.42 * vtx, Y_PIAZZA + 6.6, clz + k * 1.42 * vtz, 0.09, 1.48, 0.18, -vicAng);
    }
    const mVicWarm = new T.MeshStandardMaterial({color: "#e6d8ba", emissive: "#ffdca0", emissiveIntensity: 0.56, roughness: 0.65});
    addBox(gEntrance, mVicWarm, SUN_X + (R_IN + 5.6) * vnx, Y_PIAZZA + 6.6, SUN_Z + (R_IN + 5.6) * vnz, 8.6, 1.5, 0.25, -vicAng);

    // TWO SMOOTH WHITE-PAINTED CYLINDRICAL COLUMNS (mSmoothWhite — ZERO tile grid! 12.jpg!)
    for (const dx of [-3.35, 3.35]) {
      addCyl(gEntrance, mSmoothWhite, lnx + dx * vtx, Y_PIAZZA + 1.92, lnz + dx * vtz, 0.56, 3.84);
    }
    // TWIN BLACK CYLINDRICAL WALL SCONCE LAMPS flanking the sign (12.jpg!)
    const mSconce = new T.MeshStandardMaterial({color: "#15191d", roughness: 0.45, metalness: 0.4});
    for (const dx of [-3.95, 3.95]) {
      addCyl(gEntrance, mSconce, lnx + dx * vtx - 0.36 * vnx, Y_PIAZZA + 4.95, lnz + dx * vtz - 0.36 * vnz, 0.11, 0.46, 0, 0, false);
    }
    // Verbatim photo-verified lettering (12.jpg)
    hk.lettering(gEntrance, "何 廷 錫 伉 儷 訪 客 資 訊 中 心", 5.6, 0.40, lnx - 0.36 * vnx, Y_PIAZZA + 4.72, lnz - 0.36 * vnz, -vicAng, "#161d24", "Georgia");
    hk.lettering(gEntrance, "Mr & Mrs Ho Ting Sik Visitor Information Center", 6.2, 0.36, lnx - 0.36 * vnx, Y_PIAZZA + 4.22, lnz - 0.36 * vnz, -vicAng, "#1c242c", "sans-serif");

    // CLEAR BLACK-FRAMED TRANSPARENT GLASS STOREFRONT + BRIGHTLY LIT INTERIOR EXHIBITION ROOM (12.jpg!)
    const sfx = SUN_X + (R_IN + 3.65) * vnx, sfz = SUN_Z + (R_IN + 3.65) * vnz;
    addBox(gEntrance, mVicGlass, sfx, Y_PIAZZA + 1.92, sfz, 8.8, 3.84, 0.10, -vicAng);
    addBox(gEntrance, mMullion, sfx, Y_PIAZZA + 3.82, sfz, 8.9, 0.14, 0.18, -vicAng);
    addBox(gEntrance, mMullion, sfx, Y_PIAZZA + 0.08, sfz, 8.9, 0.14, 0.18, -vicAng);
    addBox(gEntrance, mMullion, sfx, Y_PIAZZA + 2.55, sfz, 8.9, 0.10, 0.16, -vicAng);
    for (let k = -4; k <= 4; k++) {
      addBox(gEntrance, mMullion, sfx + k * 1.10 * vtx, Y_PIAZZA + 1.92, sfz + k * 1.10 * vtz, 0.09, 3.84, 0.16, -vicAng);
    }
    // Lit warm exhibition interior visible THROUGH the clear glass storefront (back wall, display panels, reception desk, lights!)
    const ibx = SUN_X + (R_IN + 6.45) * vnx, ibz = SUN_Z + (R_IN + 6.45) * vnz;
    addBox(gEntrance, mVicWarm, ibx, Y_PIAZZA + 1.95, ibz, 8.6, 3.9, 0.20, -vicAng);
    addBox(gEntrance, mVicWarm, SUN_X + (R_IN + 5.1) * vnx, Y_PIAZZA + 3.75, SUN_Z + (R_IN + 5.1) * vnz, 8.6, 0.14, 2.8, -vicAng);
    const mDispRed = new T.MeshStandardMaterial({color: "#9e3428", emissive: "#521a12", emissiveIntensity: 0.35, roughness: 0.6});
    const mDispGold = new T.MeshStandardMaterial({color: "#c8963e", emissive: "#5a4218", emissiveIntensity: 0.35, roughness: 0.6});
    const mDispTeal = new T.MeshStandardMaterial({color: "#2b6d7c", emissive: "#143840", emissiveIntensity: 0.35, roughness: 0.6});
    addBox(gEntrance, mDispRed, ibx - 2.4 * vtx - 0.16 * vnx, Y_PIAZZA + 2.0, ibz - 2.4 * vtz - 0.16 * vnz, 1.8, 2.2, 0.12, -vicAng);
    addBox(gEntrance, mDispGold, ibx - 0.16 * vnx, Y_PIAZZA + 2.0, ibz - 0.16 * vnz, 1.8, 2.2, 0.12, -vicAng);
    addBox(gEntrance, mDispTeal, ibx + 2.4 * vtx - 0.16 * vnx, Y_PIAZZA + 2.0, ibz + 2.4 * vtz - 0.16 * vnz, 1.8, 2.2, 0.12, -vicAng);
    addBox(gEntrance, mTileLight, SUN_X + (R_IN + 4.9) * vnx - 1.4 * vtx, Y_PIAZZA + 0.52, SUN_Z + (R_IN + 4.9) * vnz - 1.4 * vtz, 2.8, 1.04, 0.72, -vicAng);

    // 2F. South Academic Wing End Gable Wall & Yellow-Green Tiled Canopy Pavilion Windows (02.jpg, 17.jpg — Finding #10!)
    const gAng = 0.14;
    const cg = Math.cos(gAng), sg = Math.sin(gAng);
    for (let fl = 0; fl < 4; fl++) {
      const fy = Y_PIAZZA + 4.0 + fl * 4.5;
      for (const dz of [-4.2, 0, 4.2]) {
        const fx = 42.92 - dz * sg, fz = 75.5 + dz * cg;
        addBox(gEntrance, mMullion, fx, fy, fz, 0.28, 2.75, 2.75, gAng);
        addBox(gEntrance, mGlassDark, fx - 0.08 * cg, fy, fz + 0.08 * sg, 0.18, 2.52, 2.52, gAng);
      }
      for (const dx of [-6.0, 0, 6.0]) {
        const fx = 54.0 + dx * cg, fz = 67.42 - dx * sg;
        addBox(gEntrance, mMullion, fx, fy, fz, 2.75, 2.75, 0.28, gAng);
        addBox(gEntrance, mGlassDark, fx, fy, fz - 0.08, 2.52, 2.52, 0.18, gAng);
      }
    }
    // Tidy recessed dark square window grid on the Yellow-Green Ceramic-Tiled South Wing Pavilion under the canopy (02.jpg!)
    const yAng = 0.16, cy = Math.cos(yAng), sy = Math.sin(yAng);
    for (let fl = 0; fl < 2; fl++) {
      const fy = Y_PIAZZA + 2.4 + fl * 3.1;
      for (const dz of [-3.6, -1.2, 1.2, 3.6]) {
        const fx = 32.45 - dz * sy, fz = 65.8 + dz * cy;
        addBox(gEntrance, mMullion, fx, fy, fz, 0.28, 1.55, 1.55, yAng);
        addBox(gEntrance, mGlassDark, fx - 0.08 * cy, fy, fz + 0.08 * sy, 0.16, 1.38, 1.38, yAng);
      }
      for (const dx of [-2.4, 0, 2.4]) {
        const fx = 38.0 + dx * cy, fz = 59.35 - dx * sy;
        addBox(gEntrance, mMullion, fx, fy, fz, 1.55, 1.55, 0.28, yAng);
        addBox(gEntrance, mGlassDark, fx, fy, fz - 0.08, 1.38, 1.38, 0.16, yAng);
      }
    }
  })();

  // =========================================================================
  // 3. UPWARD-SLOPING BLENDER GREEN PIAZZA SPACE-FRAME CANOPY (02.jpg, 17.jpg — Finding #10!)
  // =========================================================================
  (function mountGreenCanopy() {
    const canMesh = new T.Mesh(window.hkustPiazzaCanopy(T), mJadeGreen);
    canMesh.position.set(34.0, Y_PIAZZA + 8.95, 64.8);
    gCanopy.add(canMesh);
  })();

  // =========================================================================
  // 4. JOCKEY CLUB ATRIUM VAULT (12x BLENDER), OPEN LOWER COLONNADES, REAL ESCALATORS,
  //    CONTINUOUS 4/F IVY GREEN WALLS & ACCURATE JOCKEY CLUB CREST (05.jpg, 10.jpg — Finding #11!)
  // =========================================================================
  (function buildAtriumDetails() {
    const ATR_X = -0.5, ATR_Z = -21.5, ATR_Y = Y_PIAZZA;
    const W_IN = 31.6, D_IN = 32.0, WALL_H = 21.0;

    // 12x Blender modular barrel-vault space-frame skylight bays (lowered cleanly to match 20.jpg perspective!)
    const bayGeo = window.hkustAtriumVault(T);
    const lenZ = 31.8;
    const nBaysV = 12;
    for (let i = 0; i < nBaysV; i++) {
      const bm = new T.Mesh(bayGeo, mAtriumBlue);
      bm.scale.set(1.0, 0.72, 1.0);
      bm.position.set(ATR_X, ATR_Y + WALL_H + 1.4, ATR_Z - lenZ * 0.5 + (i + 0.5) * (lenZ / nBaysV));
      gAtrium.add(bm);
    }

    // Upper Atrium blue-framed square windows (3 tiers: 2/F, 3/F, 4/F — 05.jpg, 10.jpg!)
    const winFloors = [ATR_Y + 11.2, ATR_Y + 15.2, ATR_Y + 18.8];
    for (let fIdx = 0; fIdx < winFloors.length; fIdx++) {
      const fy = winFloors[fIdx];
      for (let ix = -5; ix <= 5; ix++) {
        if (fIdx === 0 && Math.abs(ix) <= 3) continue; // Clear clean white signboard band on East wall!
        const wx = ATR_X + ix * 2.68;
        addBox(gAtrium, mAtriumBlue, wx, fy, ATR_Z - D_IN * 0.5 + 0.04, 1.72, 1.72, 0.24);
        addBox(gAtrium, mGlassInterior, wx, fy, ATR_Z - D_IN * 0.5 + 0.14, 1.38, 1.38, 0.12);
        if (fIdx > 0 || Math.abs(ix) > 3) {
          addBox(gAtrium, mAtriumBlue, wx, fy, ATR_Z + D_IN * 0.5 - 0.04, 1.72, 1.72, 0.24);
          addBox(gAtrium, mGlassInterior, wx, fy, ATR_Z + D_IN * 0.5 - 0.14, 1.38, 1.38, 0.12);
        }
      }
      for (let iz = -4; iz <= 4; iz++) {
        const wz = ATR_Z + iz * 3.1;
        for (const side of [-1, 1]) {
          const sx = ATR_X + side * (W_IN * 0.5 - 0.04);
          if (fIdx === 2 && Math.abs(iz) <= 3) continue; // Clear for 4/F curved hanging balcony & continuous ivy green wall!
          addBox(gAtrium, mAtriumBlue, sx, fy, wz, 0.24, 1.72, 1.72);
          addBox(gAtrium, mGlassInterior, sx - side * 0.10, fy, wz, 0.12, 1.38, 1.38);
        }
      }
    }

    // OPEN LOWER ATRIUM COLONNADES: MEZZANINE BLUE-FRAMED MULTI-PANE WINDOWS & WARM PORTALS (05.jpg — Finding #11!)
    const mOchrePortal = new T.MeshStandardMaterial({color: "#c89b2c", roughness: 0.65});
    for (const side of [-1, 1]) {
      const bx = ATR_X + side * (W_IN * 0.5 + 4.6);
      // Mezzanine row of blue-framed multi-pane windows inside the deep colonnade (y = ATR_Y + 5.6 m)
      for (let iz = -4; iz <= 4; iz++) {
        const wz = ATR_Z + iz * 3.2;
        addBox(gAtrium, mAtriumBlue, bx, ATR_Y + 5.6, wz, 0.24, 2.2, 2.5);
        addBox(gAtrium, mGlassInterior, bx - side * 0.10, ATR_Y + 5.6, wz, 0.12, 1.9, 2.2);
        addBox(gAtrium, mAtriumBlue, bx - side * 0.14, ATR_Y + 5.6, wz, 0.08, 1.92, 0.10);
        // Ground-floor recessed glass doors & warm lit academic corridor lobbies (y = ATR_Y + 1.8)
        addBox(gAtrium, mMullion, bx, ATR_Y + 1.85, wz, 0.24, 3.6, 2.6);
        addBox(gAtrium, mGlassInterior, bx - side * 0.10, ATR_Y + 1.85, wz, 0.14, 3.3, 2.3);
      }
      // Signature warm ochre-yellow recessed entrance archway visible on Atrium South lower wall (05.jpg right!)
      if (side === 1) {
        addBox(gAtrium, mOchrePortal, bx - 0.15, ATR_Y + 2.4, ATR_Z - 6.5, 0.35, 4.8, 5.2);
        addBox(gAtrium, mDarkRecess, bx - 0.24, ATR_Y + 1.9, ATR_Z - 6.5, 0.22, 3.8, 3.2);
      }
    }
    // East Atrium Deep Shaded Lower Gallery Walls flanking the recessed Mushroom Sea-View Arch (set back at z = -40.8! 10.jpg!)
    addBox(gAtrium, mTileDark, ATR_X - 11.4, ATR_Y + 4.1, -40.8, 9.2, 8.2, 0.45);
    addBox(gAtrium, mTileDark, ATR_X + 11.4, ATR_Y + 4.1, -40.8, 9.2, 8.2, 0.45);
    for (const side of [-1, 1]) {
      addBox(gAtrium, mGlassInterior, ATR_X + side * 12.2, ATR_Y + 2.2, -40.4, 3.8, 4.2, 0.22);
      addBox(gAtrium, mAtriumBlue, ATR_X + side * 12.2, ATR_Y + 5.8, -40.4, 3.2, 1.8, 0.24);
      addBox(gAtrium, mGlassInterior, ATR_X + side * 12.2, ATR_Y + 5.8, -40.28, 2.8, 1.45, 0.12);
    }

    // Inverted crimson-red triangular wall sconces lining East, North & South Atrium walls (05.jpg, 10.jpg!)
    const coneGeo = new T.ConeGeometry(0.42, 0.66, 3);
    coneGeo.rotateX(PI);
    for (let ix = -5; ix <= 5; ix += 2) {
      pushInst(gAtrium, coneGeo, mCrimson, ATR_X + ix * 2.68, ATR_Y + 8.6, ATR_Z - D_IN * 0.5 + 0.42, 1, 1, 1);
    }
    for (let iz = -4; iz <= 4; iz += 2) {
      for (const side of [-1, 1]) {
        pushInst(gAtrium, coneGeo, mCrimson, ATR_X + side * (W_IN * 0.5 - 0.42), ATR_Y + 8.6, ATR_Z + iz * 3.1, 1, 1, 1);
      }
    }

    // Curved cantilevered 4/F hanging planter balconies + CONTINUOUS 4/F IVY GREEN WALLS + arched crimson window (05.jpg, 19.jpg!)
    for (const side of [-1, 1]) {
      const sx = ATR_X + side * (W_IN * 0.5 - 0.1);
      // Continuous lush dark-green climbing ivy green wall spanning full Atrium length behind the curved balcony! (05.jpg!)
      addBox(gAtrium, mIvyWall, sx - side * 0.08, ATR_Y + 18.6, ATR_Z, 0.24, 3.4, D_IN - 2.4);
      const bCurve = new T.Mesh(new T.CylinderGeometry(7.2, 6.8, 1.55, 18, 1, false, side > 0 ? -PI : 0, PI), mSmoothWhite);
      bCurve.scale.set(0.32, 1, 1.0);
      bCurve.position.set(sx, ATR_Y + 17.6, ATR_Z);
      gAtrium.add(bCurve);
      // Iconic semicircular dark arched window with crimson radiating ribs above balcony (05.jpg!)
      const archWin = new T.Mesh(new T.CircleGeometry(4.4, 18, 0, PI), mGlassDark);
      archWin.rotation.y = side > 0 ? -PI / 2 : PI / 2;
      archWin.position.set(sx - side * 0.22, ATR_Y + 18.4, ATR_Z);
      gAtrium.add(archWin);
      for (const radAng of [-0.55, 0, 0.55]) {
        pushInst(gAtrium, unitBox, mCrimson, sx - side * 0.28, ATR_Y + 19.8, ATR_Z + Math.sin(radAng) * 1.4, 0.14, 3.2, 0.18, radAng, 0, 0);
      }
    }

    // AUTHENTIC HONG KONG JOCKEY CLUB MEDALLION (Jockey on Horseback silhouette — NOT a cross!) + VERBATIM SIGNAGE (05.jpg, 10.jpg!)
    const ezSign = ATR_Z - D_IN * 0.5 + 0.12;
    const emblemTex = hk.canvas(192, 192, (c, W, H) => {
      c.clearRect(0, 0, W, H);
      // Outer golden wreath ring + navy medallion field (05.jpg!)
      c.fillStyle = "#16356b";
      c.beginPath(); c.arc(W / 2, H / 2, 84, 0, PI * 2); c.fill();
      c.strokeStyle = "#d9a938"; c.lineWidth = 10;
      c.beginPath(); c.arc(W / 2, H / 2, 82, 0, PI * 2); c.stroke();
      c.lineWidth = 3;
      c.beginPath(); c.arc(W / 2, H / 2, 68, 0, PI * 2); c.stroke();
      // Stylized Golden Jockey on Galloping Horseback silhouette (authentic HKJC crest!)
      c.fillStyle = "#e4b844";
      c.beginPath();
      c.ellipse(96, 112, 34, 16, -0.15, 0, PI * 2); // horse barrel
      c.fill();
      c.beginPath(); // horse neck & head + flowing legs
      c.moveTo(118, 102); c.lineTo(142, 74); c.lineTo(154, 82); c.lineTo(132, 108); c.closePath(); c.fill();
      c.lineWidth = 7; c.strokeStyle = "#e4b844"; c.lineCap = "round";
      c.beginPath();
      c.moveTo(74, 118); c.lineTo(54, 146);
      c.moveTo(86, 122); c.lineTo(76, 148);
      c.moveTo(114, 118); c.lineTo(138, 144);
      c.moveTo(122, 114); c.lineTo(150, 134);
      c.moveTo(64, 108); c.quadraticCurveTo(46, 102, 42, 118); // tail
      c.stroke();
      // Jockey torso & cap perched forward
      c.beginPath(); c.arc(106, 68, 10, 0, PI * 2); c.fill();
      c.beginPath(); c.moveTo(86, 98); c.lineTo(104, 76); c.lineTo(120, 88); c.lineTo(100, 102); c.closePath(); c.fill();
    });
    const emb = new T.Mesh(new T.PlaneGeometry(1.75, 1.75), new T.MeshStandardMaterial({map: emblemTex, transparent: true, roughness: 0.35}));
    emb.position.set(ATR_X - 6.8, ATR_Y + 11.4, ezSign + 0.04);
    gAtrium.add(emb);
    hk.lettering(gAtrium, "香 港 賽 馬 會 大 堂", 8.0, 1.05, ATR_X + 0.5, ATR_Y + 11.95, ezSign + 0.06, 0, "#1c242c", "Georgia");
    hk.lettering(gAtrium, "THE HONG KONG JOCKEY CLUB ATRIUM", 10.6, 0.62, ATR_X + 0.5, ATR_Y + 10.85, ezSign + 0.06, 0, "#24303c", "sans-serif");

    // REAL SUNKEN ESCALATOR WELL: LOW WHITE PARAPET + SLENDER CRIMSON TUBULAR HANDRAILS + STEPPED ESCALATORS + GLASS BALUSTRADES (05.jpg, 10.jpg!)
    const ex0 = ATR_X, ez0 = -19.5;
    // White low tiled balustrade walls surrounding escalator pit (height = 0.85 m)
    addBox(gAtrium, mSmoothWhite, ex0 - 4.7, ATR_Y + 0.42, ez0, 0.30, 0.85, 12.6);
    addBox(gAtrium, mSmoothWhite, ex0 + 4.7, ATR_Y + 0.42, ez0, 0.30, 0.85, 12.6);
    addBox(gAtrium, mSmoothWhite, ex0, ATR_Y + 0.42, ez0 - 6.3, 9.7, 0.85, 0.30);
    // Slender crimson-red tubular steel handrails mounted cleanly atop the white parapet walls (05.jpg!)
    addCyl(gAtrium, mCrimson, ex0 - 4.7, ATR_Y + 1.08, ez0, 0.045, 12.6, PI / 2, 0, false);
    addCyl(gAtrium, mCrimson, ex0 + 4.7, ATR_Y + 1.08, ez0, 0.045, 12.6, PI / 2, 0, false);
    addCyl(gAtrium, mCrimson, ex0, ATR_Y + 1.08, ez0 - 6.3, 0.045, 9.6, 0, PI / 2, false);
    for (let kz = -6.0; kz <= 6.0; kz += 1.5) {
      addCyl(gAtrium, mCrimson, ex0 - 4.7, ATR_Y + 0.96, ez0 + kz, 0.032, 0.24, 0, 0, false);
      addCyl(gAtrium, mCrimson, ex0 + 4.7, ATR_Y + 0.96, ez0 + kz, 0.032, 0.24, 0, 0, false);
    }
    for (let kx = -4.5; kx <= 4.5; kx += 1.5) {
      addCyl(gAtrium, mCrimson, ex0 + kx, ATR_Y + 0.96, ez0 - 6.3, 0.032, 0.24, 0, 0, false);
    }

    // Twin REAL stepped metallic escalators descending from G/F (z=-14.2, y=Y_PIAZZA) down to LG1 (z=-23.2, y=Y_PIAZZA-4.5) (05.jpg, 10.jpg!)
    const escAngle = Math.atan2(4.5, 9.0); // 26.6° authentic escalator incline
    const escLen = Math.hypot(9.0, 4.5);
    const mRubber = new T.MeshStandardMaterial({color: "#181a1c", roughness: 0.72});
    for (const dx of [-1.75, 1.75]) {
      const fx = ex0 + dx;
      // 16 distinct metallic ribbed escalator steps descending smoothly down the run
      for (let st = 0; st < 16; st++) {
        const t = (st + 0.5) / 16;
        const sy = ATR_Y - 0.14 - t * 4.35;
        const sz = (ez0 + 5.3) - t * 9.0;
        addBox(gAtrium, mSteel, fx, sy, sz, 1.15, 0.24, 0.56);
      }
      // Yellow-green escalator truss side skirt cladding (05.jpg!) + clear glass balustrades + black moving handrails!
      for (const side of [-0.66, 0.66]) {
        pushInst(gAtrium, unitBox, mYellowRail, fx + side, ATR_Y - 2.35, ez0 + 0.8, 0.14, 0.72, escLen, escAngle, 0, 0);
        pushInst(gAtrium, unitBox, mGlassClear, fx + side, ATR_Y - 1.55, ez0 + 0.8, 0.06, 0.95, escLen, escAngle, 0, 0);
        pushInst(gAtrium, unitBox, mRubber, fx + side, ATR_Y - 1.05, ez0 + 0.8, 0.10, 0.09, escLen + 0.4, escAngle, 0, 0);
      }
    }
    // Small blue directional totem sign at escalator landing (05.jpg — graphic icon only, zero unverified text)
    addBox(gAtrium, mAtriumBlue, ex0 - 4.7, ATR_Y + 1.55, ez0 + 5.8, 0.48, 0.62, 0.08);
    addCyl(gAtrium, mSteel, ex0 - 4.7, ATR_Y + 1.05, ez0 + 5.8, 0.035, 0.55, 0, 0, false);

    // 4 Square Ceramic-Tiled Planter Boxes seating the 4 indoor Atrium ficus trees (05.jpg!)
    for (const [px, pz] of [[-11.8, -28.0], [-11.8, -16.0], [10.8, -28.0], [10.8, -16.0]]) {
      addBox(gAtrium, mTileWarm, px, ATR_Y + 0.52, pz, 2.3, 1.04, 2.3);
    }
  })();

  // =========================================================================
  // 5. EAST SEA-VIEW PORTAL 'MUSHROOM' (BLENDER), MULTI-TIER RED CHINESE LATTICE ARCH
  //    & RIGHT STEPPED BALCONY TERRACES (03.jpg — Finding #2!)
  // =========================================================================
  (function buildEastPortalDetails() {
    const CX = -0.5, Z_EAST = -56.0;
    const epMesh = new T.Mesh(window.hkustEastPortal(T), mTileLight);
    epMesh.position.set(CX, Y_PIAZZA, Z_EAST + 0.2);
    gEastPortal.add(epMesh);

    // Curved vertical & horizontal mullions across the tall curved blue-silver curtain wall DIRECTLY above Mushroom (y = Y_PIAZZA + 1.2..19.4, 03.jpg!)
    const winArc = 1.12;
    for (let y = Y_PIAZZA + 2.2; y <= Y_PIAZZA + 18.8; y += 2.1) {
      const bar = new T.Mesh(new T.TorusGeometry(14.08, 0.085, 4, 24, winArc), mMullion);
      bar.rotation.set(PI / 2, 0, -PI * 0.5 - winArc * 0.5);
      bar.position.set(CX, y, -42.6);
      gEastPortal.add(bar);
    }
    for (let i = 0; i <= 10; i++) {
      const a = -0.56 + 1.12 * (i / 10);
      addBox(gEastPortal, mMullion, CX + 14.08 * Math.sin(a), Y_PIAZZA + 10.3, -42.6 - 14.08 * Math.cos(a), 0.12, 18.2, 0.12, -a);
    }

    // 3D Crimson-Red Curved Tubular Railing inside the upper recessed sky balcony between the twin eyebrows (03.jpg top!)
    for (const ry of [Y_PIAZZA + 24.45, Y_PIAZZA + 24.85]) {
      const redBar = new T.Mesh(new T.TorusGeometry(16.6, 0.06, 4, 22, 1.06), mCrimson);
      redBar.rotation.set(PI / 2, 0, -PI * 0.5 - 1.06 * 0.5);
      redBar.position.set(CX, ry, -42.8);
      gEastPortal.add(redBar);
    }

    // DEEP LOWER RECESS BENEATH MUSHROOM: MULTI-TIER RED CHINESE LATTICE ARCHED SCREEN (03.jpg — Finding #2!)
    // Two stacked recessed arched crimson lattice grids at z = -47.2 and z = -44.8 inside the cavernous lower opening!
    for (const [lz, rL, yBot] of [[-47.5, 7.6, 7.6], [-44.8, 6.8, 1.8]]) {
      const redArch = new T.Mesh(new T.TorusGeometry(rL, 0.24, 6, 22, PI), mCrimson);
      redArch.position.set(CX, yBot, lz);
      gEastPortal.add(redArch);
      for (let gx = -rL + 0.7; gx <= rL - 0.7; gx += 0.92) {
        const gh = Math.sqrt(Math.max(0, rL * rL - gx * gx));
        addBox(gEastPortal, mCrimson, CX + gx, yBot + gh * 0.5, lz, 0.11, gh, 0.11);
      }
      for (let dy = 1.0; dy < rL - 0.4; dy += 1.05) {
        const gw = 2 * Math.sqrt(Math.max(0, rL * rL - dy * dy));
        addBox(gEastPortal, mCrimson, CX, yBot + dy, lz, gw, 0.11, 0.11);
      }
      // White horizontal recessed gallery slab behind each lattice tier
      addBox(gEastPortal, mTileLight, CX, yBot - 0.25, lz + 1.2, 19.6, 0.65, 3.2);
    }

    // RIGHT-SIDE (NORTH INNER TOWER) STEPPED WHITE-TILED CANTILEVERED RECTANGULAR BALCONIES UNDER MUSHROOM (03.jpg!)
    for (let k = 0; k < 3; k++) {
      const by = 4.6 + k * 4.2;
      const bw = 4.8 + k * 0.6;
      const bd = 4.2 + k * 0.5;
      addBox(gEastPortal, mTileLight, -9.8 + k * 0.2, by, Z_EAST + 2.5 - k * 0.6, bw, 1.15, bd);
      addBox(gEastPortal, mDarkRecess, -10.4, by + 1.6, Z_EAST + 4.2, 2.2, 2.4, 1.8);
    }

    // Vertical strips of paired '田' staircase windows down BOTH twin flank towers (03.jpg!)
    for (let fl = 0; fl < 14; fl++) {
      const wy = 3.2 + fl * 3.65;
      for (const px of [-12.2, 11.2]) {
        addBox(gEastPortal, mMullion, px, wy, Z_EAST - 0.04, 1.66, 1.66, 0.24);
        addBox(gEastPortal, mGlassDark, px, wy, Z_EAST - 0.10, 1.48, 1.48, 0.16);
        addBox(gEastPortal, mTileLight, px, wy, Z_EAST - 0.15, 1.56, 0.18, 0.16);
        addBox(gEastPortal, mTileLight, px, wy, Z_EAST - 0.15, 0.18, 1.56, 0.16);
      }
    }

    // Top semicircular glazed lunette at portal crown (03.jpg)
    const topLun = new T.Mesh(new T.CircleGeometry(3.3, 18, 0, PI), mGlassCurtain);
    topLun.rotation.y = PI;
    topLun.position.set(CX, Y_PIAZZA + 32.0, Z_EAST - 0.04);
    gEastPortal.add(topLun);

    // North linking tower paired square windows & horizontal strip windows (03.jpg center-right!)
    for (let fl = 0; fl < 4; fl++) {
      const wy = 32.0 + fl * 3.6;
      for (const px of [-32.5, -29.2, -26.0]) addFramedWin(gEastPortal, px, wy, -53.54, 1.4, 1.4, "z-", false);
    }
    for (const hy of [9.5, 16.0, 22.5]) addFramedWin(gEastPortal, -29.2, hy, -53.54, 8.8, 1.25, "z-", true);
  })();

  // =========================================================================
  // 6. LEE SHAU KEE LIBRARY 3-BAY MULLIONS, INTERNAL BLUE STEEL X-BRACING, PIER WINDOW GRIDS,
  //    GROUND COLONNADE RED TUBULAR RAILINGS & ONE-WORLD FOUNTAIN CARVED STONE ISLANDS (#4, #14)
  // =========================================================================
  (function buildLibraryAndFountainDetails() {
    const R_LIB = 38.2;

    // 6A. Crisp PROUD curved horizontal & vertical mullions across ALL 3 DISTINCT CURVED GLASS BAYS (09.jpg, 24.jpg, 25.jpg — Finding #5!)
    //     Uses exact curved arc chord segments (+0.08 m PROUD of exact glass cylinder radius) so ZERO mullions bury inside glass!
    const bays = [
      [0.09, 0.84, 38.23, 9],           // Bay 1: South flush reflective glass (glass R = 38.15 -> mullions R = 38.23!)
      [-0.58, -0.09, 36.73, 6],         // Bay 2: Central DEEPLY RECESSED transparent glass (glass R = 36.65 -> mullions R = 36.73!)
      [-1.36, -0.76, 38.23, 7],         // Bay 3: Widened North flush reflective glass (glass R = 38.15 -> mullions R = 38.23!)
    ];
    for (const [a0, a1, rad, nV] of bays) {
      const span = a1 - a0;
      const dA = span / nV;
      const chordW = 2 * rad * Math.sin(dA * 0.5) + 0.14;
      // Continuous proud curved horizontal transoms across every single panel of all 3 bays!
      for (let y = 11.4; y <= 33.1; y += 2.15) {
        for (let i = 0; i < nV; i++) {
          const am = a0 + (i + 0.5) * dA;
          addBox(gLibrary, mMullion, LX + rad * Math.sin(am), y, LZ - rad * Math.cos(am), chordW, 0.13, 0.14, -am);
        }
      }
      // Vertical proud mullions
      for (let i = 0; i <= nV; i++) {
        const a = a0 + span * (i / nV);
        addBox(gLibrary, mMullion, LX + rad * Math.sin(a), 22.2, LZ - rad * Math.cos(a), 0.13, 22.0, 0.15, -a);
      }
    }

    // 6B. INTERNAL BRIGHT BLUE STEEL DIAGONAL X-BRACING & READING FLOORS VISIBLE BEHIND CENTRAL BAY GLASS (09.jpg, 24.jpg, 25.jpg!)
    const mLibBlue = new T.MeshStandardMaterial({color: "#1c5e9c", roughness: 0.40, metalness: 0.36});
    const rTruss = R_LIB - 2.95;
    for (let fl = 0; fl < 5; fl++) {
      const fy = 12.6 + fl * 4.15;
      // Floor slab edge + bright blue horizontal steel truss girder
      for (let i = 0; i < 4; i++) {
        const a0 = -0.58 + 0.48 * (i / 4);
        const a1 = -0.58 + 0.48 * ((i + 1) / 4);
        const am = 0.5 * (a0 + a1);
        const gx = LX + rTruss * Math.sin(am), gz = LZ - rTruss * Math.cos(am);
        addBox(gLibrary, mLibBlue, gx, fy, gz, 4.4, 0.24, 0.24, -am);
        addBox(gLibrary, mTileWarm, LX + (rTruss - 1.2) * Math.sin(am), fy - 0.18, LZ - (rTruss - 1.2) * Math.cos(am), 4.4, 0.28, 2.4, -am);
        // Diagonal blue steel X-bracing struts clearly visible through clear central glass (24.jpg, 25.jpg!)
        if (fl < 4) {
          pushInst(gLibrary, unitBox, mLibBlue, gx, fy + 2.08, gz, 0.18, 4.8, 0.18, 0, -am, 0.72);
          pushInst(gLibrary, unitBox, mLibBlue, gx, fy + 2.08, gz, 0.18, 4.8, 0.18, 0, -am, -0.72);
        }
      }
    }
    for (const ac of [-0.56, -0.40, -0.24, -0.10]) {
      addBox(gLibrary, mLibBlue, LX + rTruss * Math.sin(ac), 22.2, LZ - rTruss * Math.cos(ac), 0.24, 21.5, 0.24, -ac);
    }

    // 6C. TWO WIDE WHITE-TILED PIERS: PAIRED STACKED SMALL WINDOWS + LOWER 3x3 RECESSED WINDOW GRIDS (09.jpg, 24.jpg, 25.jpg!)
    for (const aPier of [0.00, -0.69]) {
      const rP = R_LIB + 0.48;
      // 4 stacked vertical pairs of small recessed dark square windows
      for (let k = 0; k < 4; k++) {
        const wy = 19.0 + k * 3.4;
        for (const dy of [-0.42, 0.42]) {
          addBox(gLibrary, mDarkRecess, LX + rP * Math.sin(aPier), wy + dy, LZ - rP * Math.cos(aPier), 0.74, 0.56, 0.34, -aPier);
        }
      }
      // Iconic 3x3 grid of deeply recessed small square windows at the lower base of BOTH piers (24.jpg, 25.jpg!)
      for (let r = 0; r < 3; r++) {
        for (let c = -1; c <= 1; c++) {
          const aa = aPier + c * 0.036;
          addBox(gLibrary, mDarkRecess, LX + rP * Math.sin(aa), 12.2 + r * 1.45, LZ - rP * Math.cos(aa), 0.72, 0.72, 0.36, -aa);
        }
      }
    }

    // 6D. Three cantilevered warm-grey side balconies along South return of Library South glass bay (09.jpg, 24.jpg left edge!)
    for (const by of [16.5, 22.0, 27.5]) {
      const ab = 0.86;
      addBox(gLibrary, mLouver, LX + (R_LIB - 0.55) * Math.sin(ab), by, LZ - (R_LIB - 0.55) * Math.cos(ab), 1.5, 1.20, 1.8, -ab);
    }

    // 6E. Flush 4x6 mullion grid built INSIDE the rotated cubeGrp local space (08.jpg, 09.jpg)
    const cubeGrp = gLibrary.userData.cubeGrp;
    if (cubeGrp) {
      const wC = 10.6, hC = 16.2, dC = 8.2;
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

    // Crown band square windows & wider clerestory windows above Central Bay (24.jpg, 25.jpg!)
    for (let i = 0; i <= 16; i++) {
      const a = -1.24 + 2.08 * (i / 16);
      const isCtr = a > -0.60 && a < -0.09;
      addBox(gLibrary, mDarkRecess, LX + (R_LIB + 0.45) * Math.sin(a), 35.6, LZ - (R_LIB + 0.45) * Math.cos(a), isCtr ? 2.1 : 1.35, isCtr ? 2.1 : 1.35, 0.34, -a);
    }

    // 6F. DEEPLY RECESSED GROUND-FLOOR COLONNADE WINDOWS, MEZZANINE '田' WINDOWS (at R = 40.04 on outer podium face!) & 3D RED TUBULAR LOW RAILINGS (09.jpg, 24.jpg!)
    for (let i = 0; i < 7; i++) {
      const a = -0.40 + 1.18 * (i / 6);
      const nx = Math.sin(a), nz = -Math.cos(a);
      // Recessed tall dark ground-floor glazed bay inside shadowed colonnade (R = 36.7)
      addBox(gLibrary, mGlassDark, LX + 36.7 * nx, 3.2, LZ + 36.7 * nz, 3.8, 6.0, 0.24, -a);
      addBox(gLibrary, mMullion, LX + 36.8 * nx, 3.2, LZ + 36.8 * nz, 0.11, 6.0, 0.16, -a);
      // 3D FREESTANDING CRIMSON-RED TUBULAR LOW RAILING cleanly visible between piers above hedge (R = 39.85, 09.jpg, 24.jpg!)
      for (const ry of [0.40, 0.76, 1.12]) {
        addBox(gLibrary, mCrimson, LX + 39.85 * nx, ry, LZ + 39.85 * nz, 4.1, 0.075, 0.075, -a);
      }
      for (const dp of [-1.8, -0.6, 0.6, 1.8]) {
        const tx = Math.cos(a) * dp, tz = Math.sin(a) * dp;
        addCyl(gLibrary, mCrimson, LX + 39.85 * nx + tx, 0.58, LZ + 39.85 * nz + tz, 0.038, 1.16, 0, 0, false);
      }
      // Mezzanine paired '田' windows sitting proudly on the outer R = 40.0 face of the white-tiled spandrel (y = 8.65 m, 09.jpg, 24.jpg!)
      const mx = LX + 40.04 * nx, mz = LZ + 40.04 * nz;
      addBox(gLibrary, mMullion, mx, 8.65, mz, 3.1, 2.55, 0.34, -a);
      addBox(gLibrary, mGlassDark, mx + 0.08 * nx, 8.65, mz + 0.08 * nz, 2.88, 2.32, 0.22, -a);
      if (i % 2 === 0) {
        addBox(gLibrary, mTileLight, mx + 0.16 * nx, 8.65, mz + 0.16 * nz, 3.12, 0.22, 0.18, -a);
        addBox(gLibrary, mTileLight, mx + 0.16 * nx, 8.65, mz + 0.16 * nz, 0.22, 2.58, 0.18, -a);
      }
    }

    // 6G. ONE-WORLD-FOUNTAIN (天一泉): SCULPTED RIPPLED BROWN CARVED STONE ISLANDS + FINE SHIMMERING WATER ARCS (08.jpg, 09.jpg — Finding #14!)
    const FX = -31.5, FZ = -81.9;
    const mCarvedStone = new T.MeshStandardMaterial({color: "#5c432c", roughness: 0.84, metalness: 0.10});
    const mStoneWet = new T.MeshStandardMaterial({color: "#36271a", roughness: 0.42, metalness: 0.16});
    const mFoam = new T.MeshStandardMaterial({color: "#eaf4f8", roughness: 0.45, transparent: true, opacity: 0.62});
    const mFineJet = new T.MeshStandardMaterial({color: "#f2faff", roughness: 0.10, transparent: true, opacity: 0.54});
    for (const [idx, [dx, dz, rx, rz]] of [
      [-4.2, -3.5, 2.8, 1.8], [3.8, -4.0, 2.6, 1.6], [0.2, 0.5, 3.4, 2.2], [-5.2, 4.4, 2.2, 1.5], [4.6, 3.8, 2.4, 1.7],
    ].entries()) {
      // Multi-strata organic rippled carved stone basin (irregular vertices creating authentic eroded sandstone rock ledges!)
      for (let k = 0; k < 4; k++) {
        const sc = 1.02 - k * 0.11;
        const h = 0.19;
        const yh = 0.34 + k * 0.18;
        const geo = new T.CylinderGeometry(sc * 0.92, sc * 1.06, h, 18, 1);
        const p = geo.attributes.position;
        for (let vi = 0; vi < p.count; vi++) {
          const vx = p.getX(vi), vy = p.getY(vi), vz = p.getZ(vi);
          const ang = Math.atan2(vz, vx);
          const rip = 1.0 + 0.14 * Math.sin(ang * 5.0 + idx * 1.7 + k * 0.9) + 0.08 * Math.cos(ang * 9.0 - k * 1.3);
          p.setXYZ(vi, vx * rip, vy, vz * rip);
        }
        geo.computeVertexNormals();
        const isl = new T.Mesh(geo, k % 2 === 0 ? mStoneWet : mCarvedStone);
        isl.scale.set(rx, 1, rz);
        isl.position.set(FX + dx, yh, FZ + dz);
        gWater.add(isl);
      }
      // Subtle white aerated splash foam ring around wet base
      const foam = new T.Mesh(new T.RingGeometry(0.95, 1.24, 18), mFoam);
      foam.rotation.x = -PI / 2;
      foam.scale.set(rx, rz, 1);
      foam.position.set(FX + dx, 0.315, FZ + dz);
      gWater.add(foam);
    }
    // 14 delicate multi-stream translucent water spray arcs (fine mist threads instead of thick opaque tubes! 08.jpg, 09.jpg!)
    for (let k = 0; k < 14; k++) {
      const a0 = k * (PI * 2 / 14) + (k % 2) * 0.12;
      const a1 = a0 + 1.55 + (k % 3) * 0.25;
      const peakH = 3.2 + (k % 3) * 1.1;
      const r0 = 7.4 + (k % 2) * 0.9;
      const r1 = 3.8 + (k % 3) * 1.0;
      const pts = [];
      for (let s = 0; s <= 14; s++) {
        const t = s / 14;
        pts.push(new T.Vector3(
          FX + (1 - t) * r0 * Math.cos(a0) + t * r1 * Math.cos(a1),
          0.35 + peakH * Math.sin(t * PI),
          FZ + (1 - t) * r0 * Math.sin(a0) + t * r1 * Math.sin(a1)
        ));
      }
      gWater.add(new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts), 14, 0.026, 4, false), mFineJet));
    }
  })();

  // =========================================================================
  // 7. NORTH GATE COVERED WHITE-TILED BUS SHELTER COLONNADE, NOTICE BOARDS,
  //    BENCHES & KMB ROUTE 91 STOP POLE (06.jpg — Finding #9!)
  // =========================================================================
  (function buildNorthGateBusShelter() {
    // Runs along North Gate University Road bus bay (x = -38..-12, z = 71.2..75.8, y = Y_PIAZZA)
    const x0 = -38.0, x1 = -12.0, xm = 0.5 * (x0 + x1), len = x1 - x0;
    // White mosaic-tiled back shelter wall + smooth cantilevered colonnade canopy ceiling + black downlights (06.jpg!)
    addBox(gContext, mTile, xm, Y_PIAZZA + 1.95, 71.3, len, 3.9, 0.45);
    addBox(gContext, mSmoothWhite, xm, Y_PIAZZA + 3.95, 73.6, len + 0.6, 0.36, 5.2);
    addBox(gContext, mRoof, xm, Y_PIAZZA + 4.18, 73.6, len + 0.2, 0.16, 4.8);
    // 5 smooth white cylindrical support columns + black cylindrical ceiling downlights (grounded solidly into bus-bay slab! 06.jpg!)
    const mDownlight = new T.MeshStandardMaterial({color: "#1a1d20", roughness: 0.4});
    for (let i = 0; i < 5; i++) {
      const cx = x0 + 1.2 + i * ((len - 2.4) / 4);
      addCyl(gContext, mSmoothWhite, cx, Y_PIAZZA + 1.86, 75.5, 0.36, 4.02);
      addCyl(gContext, mDownlight, cx, Y_PIAZZA + 3.66, 73.6, 0.10, 0.28, 0, 0, false);
    }

    // 4 Colorful Framed Faculty Notice Boards along the white-tiled wall (graphic poster collages, zero unverified text! 06.jpg!)
    const boardColors = ["#b5282c", "#267352", "#22558c", "#b87a24"];
    const posterTex = hk.canvas(256, 160, (c, W, H) => {
      c.fillStyle = "#e6e8ea"; c.fillRect(0, 0, W, H);
      const pals = ["#3a5a8c", "#c44236", "#2e7d5a", "#d49b2a", "#6e428c", "#2b8299", "#d45c2a", "#486b3a"];
      for (let r = 0; r < 2; r++) {
        for (let k = 0; k < 5; k++) {
          const px = 8 + k * 49, py = 8 + r * 74;
          c.fillStyle = pals[(r * 5 + k) % pals.length];
          c.fillRect(px, py, 42, 64);
          c.fillStyle = "rgba(255,255,255,0.75)";
          c.fillRect(px + 5, py + 8, 32, 10);
          c.fillRect(px + 5, py + 24, 24, 6);
          c.fillRect(px + 5, py + 34, 28, 18);
        }
      }
    });
    const mPosters = new T.MeshStandardMaterial({map: posterTex, roughness: 0.72});
    for (let i = 0; i < 4; i++) {
      const bx = x0 + 4.0 + i * 6.0;
      const mTrim = new T.MeshStandardMaterial({color: boardColors[i], roughness: 0.45, metalness: 0.2});
      addBox(gContext, mTrim, bx, Y_PIAZZA + 1.85, 71.56, 5.2, 1.95, 0.08);
      const pm = new T.Mesh(new T.PlaneGeometry(4.95, 1.72), mPosters);
      pm.position.set(bx, Y_PIAZZA + 1.85, 71.62);
      gContext.add(pm);
      // Dark steel waiting bench mounted below each notice board (06.jpg!)
      addBox(gContext, mMullion, bx, Y_PIAZZA + 0.48, 72.05, 3.2, 0.08, 0.48);
      addBox(gContext, mMullion, bx - 1.2, Y_PIAZZA + 0.24, 72.05, 0.08, 0.48, 0.42);
      addBox(gContext, mMullion, bx + 1.2, Y_PIAZZA + 0.24, 72.05, 0.08, 0.48, 0.42);
    }

    // ICONIC KMB ROUTE 91 RED-AND-WHITE CIRCULAR BUS STOP POLE & TIMETABLE CASE (rotated to face oncoming bus/shelter! verbatim from 06.jpg — Finding #9!)
    const sx = -24.4, sz = 76.15;
    const stopGrp = new T.Group();
    stopGrp.position.set(sx, Y_PIAZZA - 0.02, sz);
    stopGrp.rotation.y = 1.18;
    const poleMesh = new T.Mesh(new T.CylinderGeometry(0.055, 0.055, 2.18, 12), mSteel);
    poleMesh.position.y = 1.09;
    stopGrp.add(poleMesh);
    const mKmbRed = new T.MeshStandardMaterial({color: "#c82424", roughness: 0.36, metalness: 0.18});
    // Lower rectangular red-framed route timetable case
    const ttBox = new T.Mesh(new T.BoxGeometry(0.48, 1.12, 0.12), mKmbRed);
    ttBox.position.y = 1.30;
    stopGrp.add(ttBox);
    const ttTex = hk.canvas(128, 256, (c, W, H) => {
      c.fillStyle = "#f2efe8"; c.fillRect(0, 0, W, H);
      c.fillStyle = "#c82424"; c.fillRect(8, 10, W - 16, 26);
      c.fillStyle = "#ffffff"; c.font = "bold 20px sans-serif"; c.textAlign = "center"; c.fillText("91", W / 2, 30);
      c.fillStyle = "#526068";
      for (let y = 50; y < H - 40; y += 11) {
        c.fillRect(14, y, W - 28, 5);
      }
      c.fillStyle = "#1c62a6"; c.fillRect(12, H - 30, W - 24, 20);
    });
    const mTT = new T.MeshStandardMaterial({map: ttTex, roughness: 0.45});
    for (const side of [-1, 1]) {
      const p = new T.Mesh(new T.PlaneGeometry(0.40, 1.00), mTT);
      p.position.set(0, 1.30, side * 0.068);
      if (side < 0) p.rotation.y = PI;
      stopGrp.add(p);
    }
    // Iconic circular red-and-white KMB Route 91 lollipop head (100% verbatim from 06.jpg!)
    const headDisk = new T.Mesh(new T.CylinderGeometry(0.36, 0.36, 0.07, 24), mKmbRed);
    headDisk.rotation.x = PI / 2;
    headDisk.position.y = 2.50;
    stopGrp.add(headDisk);
    const headTex = hk.canvas(256, 256, (c, W, H) => {
      c.fillStyle = "#c82424";
      c.beginPath(); c.arc(W / 2, H / 2, 126, 0, PI * 2); c.fill();
      c.fillStyle = "#f6f7f8";
      c.fillRect(24, 58, W - 48, 126);
      c.fillStyle = "#181d22"; c.textAlign = "center";
      c.font = "bold 56px sans-serif"; c.fillText("91", W / 2, 112);
      c.font = "bold 24px sans-serif"; c.fillText("往清水灣", W / 2, 146);
      c.font = "bold 16px sans-serif"; c.fillText("TO: CLEAR WATER BAY", W / 2, 172);
      c.fillStyle = "#ffffff";
      c.font = "bold 17px sans-serif"; c.fillText("香港科技大學(北)", W / 2, 206);
      c.font = "bold 13px sans-serif"; c.fillText("H.K.U.S.T. (NORTH)", W / 2, 224);
    });
    const mHead = new T.MeshStandardMaterial({map: headTex, transparent: true, roughness: 0.36});
    for (const side of [-1, 1]) {
      const f = new T.Mesh(new T.CircleGeometry(0.355, 24), mHead);
      f.position.set(0, 2.50, side * 0.042);
      if (side < 0) f.rotation.y = PI;
      stopGrp.add(f);
    }
    gContext.add(stopGrp);
  })();

  // =========================================================================
  // 8. DETACHED GATE MONOLITH VERBATIM LETTERING & BLUE ROADSIDE GUARDRAILS (18.jpg — Finding #8!)
  // =========================================================================
  (function buildGateSignage() {
    const GX = -72.0, GZ = 88.5, GY = Y_PIAZZA - 0.12;
    const ang = 0.22, nx = Math.sin(ang), nz = Math.cos(ang);
    hk.lettering(gGate, "香 港 科 技 大 學", 4.6, 0.65, GX + nx * 0.26, GY + 2.15, GZ + nz * 0.26, ang, "#f2f5f8", "Georgia");
    hk.lettering(gGate, "THE HONG KONG UNIVERSITY OF SCIENCE & TECHNOLOGY", 5.8, 0.40, GX + nx * 0.26, GY + 1.45, GZ + nz * 0.26, ang, "#e2e8ee", "sans-serif");

    // Iconic Blue-Painted HK Roadside Guardrails behind the Gate Monument island (18.jpg background!)
    const mBlueRail = new T.MeshStandardMaterial({color: "#1b589c", roughness: 0.44, metalness: 0.34});
    for (let i = 0; i < 12; i++) {
      const rx = -85.0 + i * 2.2;
      const rz = 81.5 - (rx + 72) * 0.14;
      addBox(gGate, mBlueRail, rx, Y_PIAZZA + 0.96, rz, 2.0, 0.06, 0.06, 0.14);
      addBox(gGate, mBlueRail, rx, Y_PIAZZA + 0.56, rz, 2.0, 0.05, 0.05, 0.14);
      addCyl(gGate, mBlueRail, rx - 0.95, Y_PIAZZA + 0.50, rz, 0.032, 1.0, 0, 0, false);
    }
  })();

  // =========================================================================
  // 9. ACADEMIC WINGS RECESSED FRAMED WINDOWS, ROOFTOP COOLING TOWERS & HVAC,
  //    INTEGRATED SQUARE-HOLE GATEHOUSE EXACT OPENINGS & WIDE LIFT TOWER (15.jpg, 21.jpg, 22.jpg — #3, #12, #13, #16)
  // =========================================================================
  (function buildAcademicDetails() {
    // 9A. Rich Rooftop Cooling Tower Banks, Louvered AHU Plant Rooms, Silver HVAC Ducts & Parapets (15.jpg — Finding #12!)
    for (const [rx, rz, rw, rd, rh] of [
      [104, 52, 14, 16, 3.6], [122, 68, 12, 14, 3.4], [180, 42, 16, 10, 3.6],
      [42, -26, 12, 22, 3.8], [108, -26, 16, 20, 3.8], [180, -26, 14, 18, 3.6],
      [78, 16, 18, 10, 3.0],  [158, 16, 18, 10, 3.0],
    ]) {
      addBox(gWings, mTileWarm, rx, 42.2 + rh * 0.5, rz, rw, rh, rd);
      addBox(gWings, mConcrete, rx, 42.2 + rh + 0.12, rz, rw - 0.8, 0.25, rd - 0.8);
      addBox(gWings, mLouver, rx, 42.2 + rh * 0.5, rz + rd * 0.5 + 0.06, rw - 1.6, rh * 0.55, 0.14);
      addBox(gWings, mLouver, rx, 42.2 + rh * 0.5, rz - rd * 0.5 - 0.06, rw - 1.6, rh * 0.55, 0.14);
      // Cylindrical rooftop cooling tower fan shrouds & silver exhaust stacks (15.jpg!)
      for (const ox of [-rw * 0.26, rw * 0.26]) {
        addCyl(gWings, mConcrete, rx + ox, 42.2 + rh + 0.85, rz, 1.45, 1.5, 0, 0, false);
        addCyl(gWings, mDarkRecess, rx + ox, 42.2 + rh + 1.62, rz, 1.18, 0.14, 0, 0, false);
      }
    }
    // Silver rooftop HVAC duct spines & skylight structural ribs along Academic Concourse (15.jpg!)
    for (let dx = 40; dx <= 200; dx += 8.0) {
      addBox(gWings, mTileLight, dx, 43.72, 14.0, 0.35, 1.55, 5.5);
    }
    for (const [dx, dz, dl] of [[112, 42, 42], [112, -16, 36], [176, -18, 34]]) {
      addBox(gWings, mSteel, dx, 42.9, dz, 1.2, 0.9, dl);
      addBox(gWings, mSteel, dx + 2.2, 42.9, dz, 1.0, 0.8, dl * 0.8);
    }

    // 9B. Deeply Recessed 3D Framed Windows across ALL Academic Building elevations (Fixes flat stickers on 90°/135° eye-near! #16!)
    // West Academic Wings & side returns
    for (let fl = 0; fl < 4; fl++) {
      const wy = 23.0 + fl * 4.4;
      for (let wx = 93; wx <= 130; wx += 4.6) addFramedWin(gWings, wx, wy, 90.02, 2.4, 2.2, "z+");
      for (let wx = 165; wx <= 195; wx += 4.6) addFramedWin(gWings, wx, wy, 53.52, 2.4, 2.2, "z+");
      for (let wz = 36; wz <= 84; wz += 6.2) {
        addFramedWin(gWings, 134.02, wy, wz, 3.2, 2.2, "x+");
        addFramedWin(gWings, 88.98, wy, wz, 3.2, 2.2, "x-");
      }
      // South (+X) end-wall deeply recessed windows
      for (let wz = -6; wz <= 24; wz += 6.0) addFramedWin(gWings, 221.02, wy, wz, 3.0, 2.1, "x+");
      for (let wz = 35; wz <= 49; wz += 7.0) addFramedWin(gWings, 199.02, wy, wz, 3.2, 2.1, "x+");
    }
    // Lower ground/podium framed windows on West Wing (225° SW) & South End (180° S) so eye-level sees authentic architecture!
    for (const wy of [4.2, 8.6, 13.0, 17.4]) {
      for (let wx = 94; wx <= 128; wx += 6.8) addFramedWin(gWings, wx, wy, 90.02, 3.4, 2.0, "z+");
      for (let wz = -46; wz <= -14; wz += 6.4) addFramedWin(gWings, 199.02, wy, wz, 3.2, 2.1, "x+");
      for (let wz = -6; wz <= 24; wz += 7.5) addFramedWin(gWings, 221.02, wy, wz, 3.4, 2.0, "x+");
    }
    for (let fl = 0; fl < 5; fl++) {
      const wy = 22.0 + fl * 3.8;
      for (let wz = -46; wz <= -16; wz += 6.4) addFramedWin(gWings, 199.02, wy, wz, 3.0, 2.0, "x+");
    }

    // East Stepped Academic Wing & Terraced Sea-View Pavilions: deeply recessed 3D framed windows on EVERY level (90°/135° eye-near!)
    for (let fl = 0; fl < 8; fl++) {
      const wy = 3.8 + fl * 4.3;
      for (let wx = 66; wx <= 188; wx += 6.8) addFramedWin(gWings, wx, wy, -52.02, 3.4, 2.0, "z-");
      for (const [px, zF, hMax, wSpan] of [
        [96.0, -65.02, 35, 16], [96.0, -73.02, 18, 14],
        [124.0, -65.02, 32, 20], [124.0, -74.02, 16, 18],
        [152.0, -62.02, 29, 18], [174.0, -66.02, 27, 18], [174.0, -74.02, 15, 16],
      ]) {
        if (wy > hMax) continue;
        for (let ox = -wSpan * 0.34; ox <= wSpan * 0.35; ox += wSpan * 0.34) {
          addFramedWin(gWings, px + ox, wy, zF, 3.2, 1.95, "z-");
        }
      }
    }

    // North (-X) end-wall deeply recessed framed windows on Sports Hall & Library Annex (0° eye-street/near!)
    for (const wy of [4.5, 9.5, 19.5, 25.5, 30.5]) {
      for (let wz = 14; wz <= 46; wz += 8.0) addFramedWin(gSports, -133.02, wy, wz, 4.4, 2.1, "x-");
    }
    for (const ly of [17.7, 21.1, 24.5]) addBox(gSports, mLouver, -133.08, ly, 60.0, 0.24, 1.35, 12.5);
    for (let fl = 0; fl < 6; fl++) {
      const wy = 4.2 + fl * 4.3;
      for (let wz = -44; wz <= -24; wz += 6.2) addFramedWin(gLibrary, -140.02, wy, wz, 3.2, 2.0, "x-");
      // North Academic Link (-X face at x = -74.02) & flanking walls framing 0° eye-street/eye-near courtyard!
      for (let wz = -18; wz <= -2; wz += 5.2) addFramedWin(gLibrary, -74.02, wy, wz, 3.0, 2.0, "x-");
      for (let wx = -134; wx <= -114; wx += 6.4) addFramedWin(gLibrary, wx, wy, -19.98, 3.2, 2.0, "z+");
    }
    for (const wy of [4.2, 9.2, 18.5, 24.5]) {
      for (let wx = -126; wx <= -84; wx += 7.0) addFramedWin(gSports, wx, wy, 6.98, 3.8, 2.1, "z-");
    }

    // 9C. INTEGRATED WHITE-TILED SQUARE-HOLE GATEHOUSE EXACT OPENINGS (22.jpg — Finding #13!)
    //     Clean white ceramic mosaic faces with exact tiny 3-dot square windows & 3 stacked horizontal slit louvers (NO big fake blue windows!)
    const GHX = 42.0, GHZ = -68.0;
    // Across top lintel on East (-Z) face: rhythmic tiny 3-dot square window clusters (22.jpg!)
    for (const gx of [GHX - 9.5, GHX - 3.5, GHX + 3.5, GHX + 9.5]) {
      for (const ox of [-0.95, 0, 0.95]) {
        addBox(gWings, mDarkRecess, gx + ox, 38.4, GHZ - 11.04, 0.48, 0.62, 0.24);
      }
    }
    // Down BOTH portal legs on East (-Z) face: vertical pairs of tiny 3-dot square windows (22.jpg!)
    for (const gx of [GHX - 9.6, GHX + 9.6]) {
      for (const gy of [14.0, 20.5, 27.0, 31.5]) {
        for (const ox of [-0.9, 0, 0.9]) {
          addBox(gWings, mDarkRecess, gx + ox, gy, GHZ - 11.04, 0.45, 0.58, 0.24);
        }
      }
    }
    // Side (+X South) elevation of Square-Hole Gatehouse: exact 3 stacked narrow horizontal slit louvers (22.jpg left face!)
    for (const ly of [20.5, 22.2, 23.9, 27.2, 28.9]) {
      addBox(gWings, mDarkRecess, GHX + 13.04, ly, GHZ, 0.24, 0.52, 3.6);
    }
    // Tiny paired side ventilation dots & rooftop steel safety rails + vent masts (22.jpg top!)
    for (const dz of [-4.0, 4.0]) addBox(gWings, mDarkRecess, GHX + 13.04, 34.5, GHZ + dz, 0.24, 0.72, 0.72);
    for (const [mx, mz] of [[GHX - 8, GHZ - 6], [GHX + 6, GHZ - 5], [GHX, GHZ + 6]]) {
      addCyl(gWings, mSteel, mx, 44.2, mz, 0.08, 3.2, 0, 0, false);
    }
    // Connected lower terrace annex windows beneath Gatehouse (22.jpg lower right!)
    for (const wy of [4.2, 8.8]) {
      for (const ox of [-8.0, -2.5, 3.0, 8.5]) addFramedWin(gWings, GHX + 2.0 + ox, wy, GHZ - 19.04, 2.8, 2.0, "z-");
    }

    // 9D. WIDE CLEAN FLUSH TWIN-LEG COASTAL LIFT TOWER DETAILS AT FOOT OF SE BRIDGE LINK (y = 0..26.0 m, 21.jpg — Finding #4!)
    const BLX = 74.0, TZ = -106.5;
    // Subtle recessed upper mechanical frieze niches across clean flush white-tiled tower crown (21.jpg!)
    for (let ix = -2; ix <= 2; ix++) {
      addBox(gWings, mTileWarm, BLX + ix * 3.0, 22.8, TZ + 5.64, 1.8, 1.6, 0.12);
    }
    // Signature narrow horizontal corner strip windows + neat lower-leg 3-dot ventilation squares (ZERO clunky pasted black boxes! 21.jpg!)
    for (const side of [-1, 1]) {
      addBox(gWings, mGlassDark, BLX + side * 9.2, 20.4, TZ + 5.64, 2.8, 0.82, 0.18);
      addBox(gWings, mMullion, BLX + side * 9.2, 20.4, TZ + 5.60, 2.95, 0.96, 0.14);
      for (const ox of [-0.75, 0, 0.75]) {
        addBox(gWings, mDarkRecess, BLX + side * 7.6 + ox, 15.2, TZ + 5.64, 0.40, 0.48, 0.18);
      }
      addFramedWin(gWings, BLX + side * 7.6, 19.5, TZ - 5.62, 2.6, 1.4, "z-", false);
      addFramedWin(gWings, BLX + side * 11.02, 16.0, TZ, 3.0, 1.5, side > 0 ? "x+" : "x-", false);
      addFramedWin(gWings, BLX + side * 11.02, 21.5, TZ, 3.0, 1.5, side > 0 ? "x+" : "x-", false);
    }
    // Rooftop perimeter steel safety guardrail & twin slender lighting/antenna masts (21.jpg!)
    addBox(gWings, mSteel, BLX, 27.1, TZ + 5.0, 20.8, 0.08, 0.08);
    addBox(gWings, mSteel, BLX, 27.1, TZ - 5.0, 20.8, 0.08, 0.08);
    for (const mx of [BLX - 7.8, BLX + 7.8]) {
      addCyl(gWings, mSteel, mx, 28.8, TZ, 0.08, 5.2, 0, 0, false);
    }

    // Courtyard 1 & Courtyard 2 stone walkways
    for (const cx of [72.0, 145.2]) {
      addBox(gPaving, mPiazzaPave, cx, 16.14, -18.0, 3.6, 0.14, 34.0);
      addBox(gPaving, mPiazzaPave, cx, 16.14, -18.0, 32.0, 0.14, 3.6);
    }
  })();
};
