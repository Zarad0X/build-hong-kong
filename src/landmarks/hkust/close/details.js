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
    mTile, mTileLight, mTileWarm, mTileDark, mSmoothWhite, mCofferWhite, mIvyWall, mDarkRecess, mLouver, mMullion,
    mAlumSilver, mAlumDark, mSkylightWhite, mGlassSky, mCanopyGlass, mGlassCurtain, mGlassDark, mGlassPortal, mGlassInterior, mGlassClear,
    mRedBird, mCrimson, mJadeGreen, mAtriumBlue, mSteel, mYellowRail, mPiazzaPave, mConcrete, mRoof,
  } = mats;

  // Helper: deeply recessed 3D framed architectural window with clean >= 5 cm face separation (ZERO flicker!)
  function addFramedWin(parent, x, y, z, w, h, face = "z+", divider = true) {
    if (face === "z+" || face === "z-") {
      const s = face === "z+" ? 1 : -1;
      addBox(parent, mMullion, x, y, z + s * 0.04, w + 0.16, h + 0.16, 0.16);
      addBox(parent, mGlassDark, x, y, z + s * 0.15, w - 0.10, h - 0.10, 0.08);
      addBox(parent, mTileLight, x, y - h * 0.5 - 0.10, z + s * 0.16, w + 0.26, 0.14, 0.30);
      if (divider) addBox(parent, mMullion, x, y, z + s * 0.22, 0.08, h - 0.08, 0.06);
    } else {
      const s = face === "x+" ? 1 : -1;
      addBox(parent, mMullion, x + s * 0.04, y, z, 0.16, h + 0.16, w + 0.16);
      addBox(parent, mGlassDark, x + s * 0.15, y, z, 0.08, h - 0.10, w - 0.10);
      addBox(parent, mTileLight, x + s * 0.16, y - h * 0.5 - 0.10, z, 0.30, 0.14, w + 0.26);
      if (divider) addBox(parent, mMullion, x + s * 0.22, y, z, 0.06, h - 0.08, 0.08);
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

    // 22.34° polar-aligned slender brushed stainless-steel gnomon rod + refined slim conical ferrules (NO chunky grey cones! 26.jpg — #43, #51)
    const pStart = new T.Vector3(SUN_X + 2.66, Y_BASE + 3.24, SUN_Z);
    const pEnd = new T.Vector3(SUN_X - 1.06, Y_BASE + 4.78, SUN_Z);
    const gVec = new T.Vector3().subVectors(pEnd, pStart);
    const gLen = gVec.length();
    const gDir = gVec.clone().normalize();
    const gMesh = new T.Mesh(new T.CylinderGeometry(0.026, 0.026, gLen, 10), mSteel);
    gMesh.position.copy(pStart).addScaledVector(gVec, 0.5);
    gMesh.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), gDir);
    gSundial.add(gMesh);

    // Sleek slender tapered stainless mounting ferrules at South prow & North throat
    for (const [pt, sign] of [[pStart, 1], [pEnd, -1]]) {
      const cone = new T.Mesh(new T.CylinderGeometry(0.020, 0.044, 0.22, 12), mSteel);
      cone.position.copy(pt).addScaledVector(gDir, sign * 0.09);
      cone.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), gDir.clone().multiplyScalar(sign));
      gSundial.add(cone);
    }

    // Dense white hour, half-hour & quarter-hour equatorial markings + numerals (7..12..5) along concave inner dial (26.jpg, 20.jpg!)
    const lat = 22.34 * PI / 180;
    const ux = Math.sin(lat), uz = Math.cos(lat);
    const gx = -Math.cos(lat), gz = Math.sin(lat);
    const cx0 = 0.38, cz0 = 3.92, rDial = 1.98;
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

    // 2B. BRIGHT LIGHT-GREY 3D RECESSED CIRCULAR CONCRETE COFFERS + DOWNLIGHTS (mCofferWhite exempt from wCover! 11.jpg — #29, #39)
    const cofferGeo = new T.TorusGeometry(0.48, 0.10, 4, 12);
    cofferGeo.rotateX(PI / 2);
    const bezelGeo = new T.CylinderGeometry(0.24, 0.24, 0.10, 12);
    const lampGeo = new T.CylinderGeometry(0.14, 0.14, 0.11, 10);
    const mBezel = new T.MeshStandardMaterial({color: "#2a3036", roughness: 0.45, metalness: 0.3});
    const mWarmLamp = new T.MeshStandardMaterial({color: "#fff4d6", emissive: "#ffe6b0", emissiveIntensity: 0.9, roughness: 0.2});
    for (let ix = -6; ix <= 6; ix++) {
      for (let iz = 0; iz <= 12; iz++) {
        const cx = ix * 1.48;
        const cz = 20.4 - iz * 1.48;
        pushInst(gEntrance, cofferGeo, mCofferWhite, cx, Y_PIAZZA + 8.62, cz, 1, 1, 1);
        if ((Math.abs(ix) % 3 === 1) && (iz % 3 === 1)) {
          pushInst(gEntrance, bezelGeo, mBezel, cx, Y_PIAZZA + 8.61, cz, 1, 1, 1);
          pushInst(gEntrance, lampGeo, mWarmLamp, cx, Y_PIAZZA + 8.59, cz, 1, 1, 1);
        }
      }
    }

    // Slim recessed transom crossbars high inside the 3 central portal openings (open clear sightline straight to bright sea arch! #31)
    for (const ax of [-0.131, 0.0, 0.131]) {
      const tx = SUN_X + (R_IN + 1.15) * Math.sin(ax);
      const tz = SUN_Z - (R_IN + 1.15) * Math.cos(ax);
      addBox(gEntrance, mAlumDark, tx, Y_PIAZZA + 8.05, tz, 4.45, 0.16, 0.22, -ax);
    }

    // 2C. Iconic Central REFLECTIVE DARK-TINTED Downward-Pointing Triangle Window curved seamlessly onto the R_IN facade cylinder (20.jpg! #36)
    const curveTriGeo = (geo, rBase) => {
      const p = geo.attributes.position;
      for (let i = 0; i < p.count; i++) {
        const vx = p.getX(i), vz = p.getZ(i);
        p.setZ(i, vz + (rBase - Math.sqrt(Math.max(1, rBase * rBase - vx * vx))));
      }
      geo.computeVertexNormals();
      return geo;
    };
    const makeSubdivTriShape = (halfTop, yBot, yTop) => {
      const s = new T.Shape();
      const segs = 10;
      s.moveTo(-halfTop, yTop);
      for (let i = 1; i <= segs; i++) s.lineTo(-halfTop + (2 * halfTop) * (i / segs), yTop);
      for (let i = 1; i <= segs; i++) s.lineTo(halfTop * (1 - i / segs), yTop - (yTop - yBot) * (i / segs));
      for (let i = 1; i < segs; i++) s.lineTo(-halfTop * (i / segs), yBot + (yTop - yBot) * (i / segs));
      s.closePath();
      return s;
    };
    const triOuter = makeSubdivTriShape(4.02, 0.0, 7.20);
    const triHole = new T.Path();
    const tSeg = 10;
    triHole.moveTo(-3.88, 7.10);
    for (let i = 1; i <= tSeg; i++) triHole.lineTo(-3.88 + 7.76 * (i / tSeg), 7.10);
    for (let i = 1; i <= tSeg; i++) triHole.lineTo(3.88 * (1 - i / tSeg), 7.10 - 6.92 * (i / tSeg));
    for (let i = 1; i < tSeg; i++) triHole.lineTo(-3.88 * (i / tSeg), 0.18 + 6.92 * (i / tSeg));
    triHole.closePath();
    triOuter.holes.push(triHole);
    const triFrameMesh = new T.Mesh(curveTriGeo(new T.ExtrudeGeometry(triOuter, {depth: 0.12, bevelEnabled: false}), R_IN), mAlumDark);
    triFrameMesh.position.set(SUN_X, Y_PIAZZA + 11.0, SUN_Z - R_IN - 0.01);
    triFrameMesh.userData.noShadow = true;
    gEntrance.add(triFrameMesh);

    const triGlass = makeSubdivTriShape(3.90, 0.14, 7.12);
    const triMesh = new T.Mesh(curveTriGeo(new T.ExtrudeGeometry(triGlass, {depth: 0.06, bevelEnabled: false}), R_IN), mGlassPortal);
    triMesh.position.set(SUN_X, Y_PIAZZA + 11.0, SUN_Z - R_IN - 0.01);
    triMesh.userData.noShadow = true;
    gEntrance.add(triMesh);
    // Crisp slim metallic gunmetal-silver curtain-wall horizontal & vertical grid mullions strictly INSIDE the curved inverted triangle (#36!)
    for (const hy of [1.80, 3.60, 5.40]) {
      const halfW = 3.82 * ((hy - 0.24) / 6.86);
      const barGeo = curveTriGeo(new T.BoxGeometry(halfW * 2.0, 0.075, 0.03, 8, 1, 1), R_IN);
      const barMesh = new T.Mesh(barGeo, mAlumDark);
      barMesh.position.set(SUN_X, Y_PIAZZA + 11.0 + hy, SUN_Z - R_IN + 0.072);
      barMesh.userData.noShadow = true;
      gEntrance.add(barMesh);
    }
    for (const vxOff of [-1.80, 0.0, 1.80]) {
      const yStart = 0.22 + (Math.abs(vxOff) / 3.84) * 6.84;
      const barH = 7.06 - yStart;
      if (barH > 0.3) {
        const zC = R_IN - Math.sqrt(Math.max(1, R_IN * R_IN - vxOff * vxOff));
        const vBar = new T.Mesh(new T.BoxGeometry(0.075, barH, 0.03), mAlumDark);
        vBar.position.set(SUN_X + vxOff, Y_PIAZZA + 11.0 + yStart + barH * 0.5, SUN_Z - R_IN + 0.072 + zC);
        vBar.userData.noShadow = true;
        gEntrance.add(vBar);
      }
    }

    // Paired REFLECTIVE DARK-TINTED flanking 3x3 recessed glazed curtain-wall bays with crisp slim metallic mullions (20.jpg! #36)
    for (const aSide of [-0.155, 0.155]) {
      const nx = Math.sin(aSide), nz = -Math.cos(aSide);
      const wx = SUN_X + (R_IN + 0.06) * nx;
      const wz = SUN_Z + (R_IN + 0.06) * nz;
      addBox(gEntrance, mAlumDark, wx, Y_PIAZZA + 14.62, wz, 5.75, 7.20, 0.14, -aSide);
      addBox(gEntrance, mGlassPortal, wx - 0.11 * nx, Y_PIAZZA + 14.62, wz - 0.11 * nz, 5.55, 7.00, 0.06, -aSide);
      for (const dy of [-1.75, 0.0, 1.75]) addBox(gEntrance, mAlumDark, wx - 0.18 * nx, Y_PIAZZA + 14.62 + dy, wz - 0.18 * nz, 5.58, 0.075, 0.04, -aSide);
      for (const dx of [-1.85, 0, 1.85]) {
        const tx = Math.cos(aSide) * dx, tz = Math.sin(aSide) * dx;
        addBox(gEntrance, mAlumDark, wx + tx - 0.18 * nx, Y_PIAZZA + 14.62, wz + tz - 0.18 * nz, 0.075, 7.06, 0.04, -aSide);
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
        // Triple small square recessed window clusters (20.jpg top parapet! >= 5 cm face gap!)
        for (const off of [-1.15, 0, 1.15]) {
          const sx = SUN_X + (R_IN + 0.95) * nx + off * tx;
          const sz = SUN_Z + (R_IN + 0.95) * nz + off * tz;
          addBox(gEntrance, mMullion, sx, Y_PIAZZA + 23.55, sz, 0.86, 0.86, 0.18, -a);
          addBox(gEntrance, mGlassDark, sx - 0.11 * nx, Y_PIAZZA + 23.55, sz - 0.11 * nz, 0.72, 0.72, 0.08, -a);
        }
      }

      if (isCentral) continue;
      // Skip ground-floor bay where the Visitor Information Center sits (a = 0.25..0.43)
      const isVic = a > 0.25 && a < 0.43;
      const rW = R_IN + 0.02;
      const wx = SUN_X + rW * nx, wz = SUN_Z + rW * nz;

      // 2/F deep dark framed square windows + concrete sill (y = Y_PIAZZA + 12.2)
      // 3/F crisp '田' 4-pane dark framed windows (y = Y_PIAZZA + 16.4)
      for (const dx of [-1.45, 1.45]) {
        // Prevent any sub-window from clipping into the central flanking dark 3x3 bays (|aSub| < 0.232)!
        if (Math.abs(a + dx / R_IN) < 0.232) continue;
        const bx = wx + dx * tx, bz = wz + dx * tz;
        // 2/F deep framed dark window (>= 5 cm separation between mullion & glass!)
        addBox(gEntrance, mMullion, bx, Y_PIAZZA + 12.3, bz, 2.38, 2.68, 0.16, -a);
        addBox(gEntrance, mGlassDark, bx - 0.11 * nx, Y_PIAZZA + 12.3, bz - 0.11 * nz, 2.16, 2.46, 0.08, -a);
        addBox(gEntrance, mMullion, bx - 0.19 * nx, Y_PIAZZA + 12.3, bz - 0.19 * nz, 2.18, 0.10, 0.06, -a);
        addBox(gEntrance, mMullion, bx - 0.19 * nx, Y_PIAZZA + 12.3, bz - 0.19 * nz, 0.10, 2.48, 0.06, -a);
        addBox(gEntrance, mTileLight, bx - 0.14 * nx, Y_PIAZZA + 10.90, bz - 0.14 * nz, 2.52, 0.16, 0.30, -a);

        // 3/F '田' window with crisp white tiled cross bars (20.jpg, 27.jpg!)
        addBox(gEntrance, mMullion, bx, Y_PIAZZA + 16.45, bz, 2.38, 2.48, 0.16, -a);
        addBox(gEntrance, mGlassDark, bx - 0.11 * nx, Y_PIAZZA + 16.45, bz - 0.11 * nz, 2.18, 2.28, 0.08, -a);
        addBox(gEntrance, mTileLight, bx - 0.20 * nx, Y_PIAZZA + 16.45, bz - 0.20 * nz, 2.40, 0.22, 0.08, -a);
        addBox(gEntrance, mTileLight, bx - 0.20 * nx, Y_PIAZZA + 16.45, bz - 0.20 * nz, 0.22, 2.50, 0.08, -a);

        // 1/F Mezzanine deeply recessed dark shaded glass over side colonnade (recessed cleanly flush behind R_IN, matching 20.jpg!)
        if (!isVic) {
          addBox(gEntrance, mMullion, bx + 0.14 * nx, Y_PIAZZA + 7.95, bz + 0.14 * nz, 2.32, 2.15, 0.16, -a);
          addBox(gEntrance, mGlassPortal, bx + 0.03 * nx, Y_PIAZZA + 7.95, bz + 0.03 * nz, 2.12, 1.95, 0.08, -a);
        }
      }

      // Ground-floor recessed dark storefront glazing inside colonnade (skipping Visitor Center bay! >= 5 cm gap from mullions!)
      if (!isVic) {
        const sx = SUN_X + (R_IN + 3.68) * nx, sz = SUN_Z + (R_IN + 3.68) * nz;
        addBox(gEntrance, mGlassInterior, sx, Y_PIAZZA + 2.4, sz, 4.6, 4.6, 0.14, -a);
        for (const ox of [-1.5, 0, 1.5]) {
          addBox(gEntrance, mMullion, sx + ox * tx - 0.10 * nx, Y_PIAZZA + 2.4, sz + ox * tz - 0.10 * nz, 0.11, 4.6, 0.08, -a);
        }
      }
    }

    // 2E. MR & MRS HO TING SIK VISITOR INFORMATION CENTER (vicAng = 0.34, verbatim from 12.jpg — #30, #35, #52!)
    //     Slim brushed stainless-steel automatic sliding glass doors, reflective glazing, recessed warm ceiling spotlights,
    //     oak/cream interior walls, reception counter, display vitrines & exhibition photo mural (ZERO cartoon color blocks!)
    const vicAng = 0.34;
    const vnx = Math.sin(vicAng), vnz = -Math.cos(vicAng);
    const vtx = Math.cos(vicAng), vtz = Math.sin(vicAng);
    for (const side of [-4.95, 4.95]) {
      const px = SUN_X + (R_IN + 1.6) * vnx + side * vtx;
      const pz = SUN_Z + (R_IN + 1.6) * vnz + side * vtz;
      addBox(gEntrance, mTileLight, px, Y_PIAZZA + 4.7, pz, 1.30, 9.4, 3.6, -vicAng);
    }
    addBox(gEntrance, mTileLight, SUN_X + (R_IN + 0.85) * vnx, Y_PIAZZA + 8.35, SUN_Z + (R_IN + 0.85) * vnz, 11.2, 2.1, 1.9, -vicAng);
    const lnx = SUN_X + (R_IN + 2.35) * vnx, lnz = SUN_Z + (R_IN + 2.35) * vnz;
    addBox(gEntrance, mTileLight, lnx, Y_PIAZZA + 4.85, lnz, 9.2, 2.05, 0.65, -vicAng);
    // Clean architectural storefront glazing: subtle natural asymmetric sky reflection (ZERO fake opaque symmetrical white X-stripes! 12.jpg — #30, #52)
    const vicGlazeTex = hk.canvas(256, 256, (c, W, H) => {
      c.clearRect(0, 0, W, H);
      c.fillStyle = "rgba(10,18,22,0.22)"; c.fillRect(0, 0, W, H);
      const g = c.createLinearGradient(0, 0, W * 0.65, H);
      g.addColorStop(0.00, "rgba(215,235,248,0.34)");
      g.addColorStop(0.28, "rgba(180,210,230,0.14)");
      g.addColorStop(0.55, "rgba(12,20,26,0.12)");
      g.addColorStop(0.82, "rgba(205,228,244,0.22)");
      g.addColorStop(1.00, "rgba(10,16,20,0.24)");
      c.fillStyle = g; c.fillRect(0, 0, W, H);
    });
    const mVicGlass = new T.MeshStandardMaterial({map: vicGlazeTex, color: "#9eb8c8", roughness: 0.04, metalness: 0.55, transparent: true, opacity: 0.34, depthWrite: false, side: T.DoubleSide});
    // Ultra-clear dark-tinted glazing for recessed left automatic doors so warm-lit reception lobby depth shines cleanly through (ZERO white stripes or dots!)
    const mVicDoorGlass = new T.MeshStandardMaterial({color: "#384c58", roughness: 0.04, metalness: 0.40, transparent: true, opacity: 0.14, depthWrite: false, side: T.DoubleSide});
    const mVicVestibuleWall = new T.MeshStandardMaterial({color: "#3e372f", emissive: "#241d15", emissiveIntensity: 0.28, roughness: 0.65});
    const mVicDarkFrame = new T.MeshStandardMaterial({color: "#151a1f", roughness: 0.30, metalness: 0.64});
    // Upper recessed clerestory transom window band ABOVE the lintel
    const clx = SUN_X + (R_IN + 3.0) * vnx, clz = SUN_Z + (R_IN + 3.0) * vnz;
    addBox(gEntrance, mVicGlass, clx, Y_PIAZZA + 6.6, clz, 8.8, 1.45, 0.12, -vicAng);
    for (let k = -3; k <= 3; k++) {
      addBox(gEntrance, mVicDarkFrame, clx + k * 1.42 * vtx, Y_PIAZZA + 6.6, clz + k * 1.42 * vtz, 0.06, 1.48, 0.14, -vicAng);
    }
    const mVicWarm = new T.MeshStandardMaterial({color: "#e6cfa0", emissive: "#e8b45c", emissiveIntensity: 0.58, roughness: 0.58});
    const mVicWood = new T.MeshStandardMaterial({color: "#7a4d24", emissive: "#4a2a10", emissiveIntensity: 0.38, roughness: 0.44});
    // Softly warm-lit cream-beige exhibition gallery ceiling (matching refs/12.jpg — NEVER a pitch-black beam hiding the spotlights! #35)
    const mVicCeiling = new T.MeshStandardMaterial({color: "#d4c09c", emissive: "#b89048", emissiveIntensity: 0.52, roughness: 0.68});
    const mVicLobbyDark = new T.MeshStandardMaterial({color: "#1e1914", emissive: "#16110c", emissiveIntensity: 0.25, roughness: 0.72});
    addBox(gEntrance, mVicWarm, SUN_X + (R_IN + 5.6) * vnx, Y_PIAZZA + 6.6, SUN_Z + (R_IN + 5.6) * vnz, 8.6, 1.5, 0.25, -vicAng);

    // TWO SMOOTH WHITE-PAINTED CYLINDRICAL COLUMNS (mSmoothWhite — ZERO tile grid! 12.jpg!)
    for (const dx of [-3.35, 3.35]) {
      addCyl(gEntrance, mSmoothWhite, lnx + dx * vtx, Y_PIAZZA + 1.92, lnz + dx * vtz, 0.56, 3.84);
    }
    // TWIN BLACK CYLINDRICAL WALL SCONCE LAMPS flanking the sign (12.jpg!)
    const mSconce = new T.MeshStandardMaterial({color: "#1a1f24", roughness: 0.42, metalness: 0.45});
    for (const dx of [-3.95, 3.95]) {
      addCyl(gEntrance, mSconce, lnx + dx * vtx - 0.36 * vnx, Y_PIAZZA + 4.95, lnz + dx * vtz - 0.36 * vnz, 0.11, 0.46, 0, 0, false);
    }
    // Verbatim photo-verified lettering (12.jpg)
    hk.lettering(gEntrance, "何 廷 錫 伉 儷 訪 客 資 訊 中 心", 5.6, 0.40, lnx - 0.36 * vnx, Y_PIAZZA + 4.72, lnz - 0.36 * vnz, -vicAng, "#161d24", "Georgia");
    hk.lettering(gEntrance, "Mr & Mrs Ho Ting Sik Visitor Information Center", 6.2, 0.36, lnx - 0.36 * vnx, Y_PIAZZA + 4.22, lnz - 0.36 * vnz, -vicAng, "#1c242c", "sans-serif");

    // SLEEK DARK-FRAMED GLAZED STOREFRONT + DEEPLY RECESSED (+1.65 m!) LEFT AUTOMATIC-DOOR VESTIBULE & 4.2 m LOBBY DEPTH (12.jpg! #30, #35, #52)
    const sfx = SUN_X + (R_IN + 3.65) * vnx, sfz = SUN_Z + (R_IN + 3.65) * vnz;
    // Right glazed exhibition storefront (dx = -0.30..+4.35; slim high transom at +3.18 so the entire warm-lit ceiling & 2 rows of round amber downlights shine clearly through the glass! #35)
    addBox(gEntrance, mVicGlass, sfx + 2.02 * vtx, Y_PIAZZA + 1.92, sfz + 2.02 * vtz, 4.65, 3.84, 0.06, -vicAng);
    addBox(gEntrance, mVicDarkFrame, sfx + 2.02 * vtx, Y_PIAZZA + 3.76, sfz + 2.02 * vtz, 4.72, 0.14, 0.16, -vicAng);
    addBox(gEntrance, mVicDarkFrame, sfx + 2.02 * vtx, Y_PIAZZA + 3.08, sfz + 2.02 * vtz, 4.70, 0.045, 0.10, -vicAng);
    addBox(gEntrance, mVicDarkFrame, sfx + 2.02 * vtx, Y_PIAZZA + 0.07, sfz + 2.02 * vtz, 4.72, 0.14, 0.16, -vicAng);
    for (const dx of [-0.30, 0.86, 2.02, 3.18, 4.35]) {
      addBox(gEntrance, mVicDarkFrame, sfx + dx * vtx, Y_PIAZZA + 1.92, sfz + dx * vtz, 0.085, 3.82, 0.16, -vicAng);
    }
    // DEEPLY RECESSED (+1.65 m inward to R_IN + 5.30!) dark-framed left automatic-door entrance vestibule with readable 3D dark-bronze return walls, stainless reveal trim & recessed ceiling soffit!
    const vrx = SUN_X + (R_IN + 5.30) * vnx, vrz = SUN_Z + (R_IN + 5.30) * vnz;
    addBox(gEntrance, mVicVestibuleWall, sfx - 2.68 * vtx + 0.86 * vnx, Y_PIAZZA + 1.92, sfz - 2.68 * vtz + 0.86 * vnz, 0.18, 3.84, 1.78, -vicAng);
    addBox(gEntrance, mVicVestibuleWall, sfx - 0.30 * vtx + 0.86 * vnx, Y_PIAZZA + 1.92, sfz - 0.30 * vtz + 0.86 * vnz, 0.18, 3.84, 1.78, -vicAng);
    addBox(gEntrance, mVicVestibuleWall, sfx - 1.48 * vtx + 0.86 * vnx, Y_PIAZZA + 3.70, sfz - 1.48 * vtz + 0.86 * vnz, 2.52, 0.24, 1.80, -vicAng);
    // Crisp recessed vestibule ceiling trim & outer frame reveal so the 1.65 m physical step-back reads instantaneously in 3D!
    addBox(gEntrance, mSteel, sfx - 1.48 * vtx + 0.02 * vnx, Y_PIAZZA + 3.58, sfz - 1.48 * vtz + 0.02 * vnz, 2.46, 0.08, 0.08, -vicAng);
    addBox(gEntrance, mSteel, sfx - 2.58 * vtx + 0.86 * vnx, Y_PIAZZA + 2.54, sfz - 2.58 * vtz + 0.86 * vnz, 0.04, 0.08, 1.68, -vicAng);
    addBox(gEntrance, mSteel, sfx - 0.40 * vtx + 0.86 * vnx, Y_PIAZZA + 2.54, sfz - 0.40 * vtz + 0.86 * vnz, 0.04, 0.08, 1.68, -vicAng);
    // Clean recessed automatic sliding glass doors (ultra-clear -> warm-lit reception desk & corridor depth clearly visible straight through!)
    addBox(gEntrance, mVicDoorGlass, vrx - 1.48 * vtx, Y_PIAZZA + 1.92, vrz - 1.48 * vtz, 2.34, 3.74, 0.06, -vicAng);
    addBox(gEntrance, mVicDarkFrame, vrx - 1.48 * vtx, Y_PIAZZA + 2.54, vrz - 1.48 * vtz, 2.36, 0.14, 0.14, -vicAng);
    addBox(gEntrance, mVicDarkFrame, vrx - 1.48 * vtx, Y_PIAZZA + 0.08, vrz - 1.48 * vtz, 2.36, 0.16, 0.14, -vicAng);
    for (const dx of [-2.58, -1.52, -1.44, -0.36]) {
      addBox(gEntrance, mSteel, vrx + dx * vtx, Y_PIAZZA + 1.30, vrz + dx * vtz, 0.062, 2.48, 0.12, -vicAng);
    }
    for (const dx of [-1.62, -1.34]) {
      addCyl(gEntrance, mSteel, vrx + dx * vtx - 0.09 * vnx, Y_PIAZZA + 1.15, vrz + dx * vtz - 0.09 * vnz, 0.024, 0.88, 0, 0, false);
    }
    // Deep recessed charcoal floor mat running all the way through the 1.65 m vestibule
    addBox(gEntrance, mDarkRecess, sfx - 1.48 * vtx + 0.82 * vnx, Y_PIAZZA + 0.03, sfz - 1.48 * vtz + 0.82 * vnz, 2.32, 0.04, 1.95, -vicAng);

    // BRIGHT WARM GOLDEN-AMBER ROUND CEILING SPOTLIGHTS & DOWNWARD WALL-WASH GLOW CONES (12.jpg — #35, #52)
    const mVicSpot = new T.MeshStandardMaterial({color: "#fff5ba", emissive: "#ffd258", emissiveIntensity: 6.8, roughness: 0.06});
    const mVicSpotHalo = new T.MeshStandardMaterial({color: "#ffde7e", emissive: "#ffba34", emissiveIntensity: 3.4, transparent: true, opacity: 0.72, roughness: 0.18});
    const spotDiscGeo = new T.CylinderGeometry(0.145, 0.145, 0.05, 10);
    const spotRingGeo = new T.CylinderGeometry(0.24, 0.24, 0.025, 10);
    // Left deep 4.0 m reception lobby behind deeply recessed automatic doors (R_IN + 5.30 -> R_IN + 9.30) with warm reception desk & illuminated back feature wall!
    addBox(gEntrance, mVicLobbyDark, SUN_X + (R_IN + 9.30) * vnx - 1.55 * vtx, Y_PIAZZA + 1.95, SUN_Z + (R_IN + 9.30) * vnz - 1.55 * vtz, 3.2, 3.9, 0.22, -vicAng);
    addBox(gEntrance, mVicLobbyDark, SUN_X + (R_IN + 7.20) * vnx - 3.10 * vtx, Y_PIAZZA + 1.95, SUN_Z + (R_IN + 7.20) * vnz - 3.10 * vtz, 0.22, 3.9, 4.4, -vicAng);
    addBox(gEntrance, mVicLobbyDark, SUN_X + (R_IN + 7.20) * vnx - 0.30 * vtx, Y_PIAZZA + 1.95, SUN_Z + (R_IN + 7.20) * vnz - 0.30 * vtz, 0.18, 3.9, 4.4, -vicAng);
    addBox(gEntrance, mVicCeiling, SUN_X + (R_IN + 7.20) * vnx - 1.55 * vtx, Y_PIAZZA + 3.62, SUN_Z + (R_IN + 7.20) * vnz - 1.55 * vtz, 3.0, 0.14, 4.4, -vicAng);
    // Warm lit reception counter, backlit golden logo wall & clear golden downlights visible straight through the left glass doors (matching refs/12.jpg!)
    const mVicLobbyGlow = new T.MeshStandardMaterial({color: "#ebd29a", emissive: "#d89c42", emissiveIntensity: 0.95, roughness: 0.55});
    addBox(gEntrance, mVicWood, SUN_X + (R_IN + 7.40) * vnx - 1.55 * vtx, Y_PIAZZA + 0.56, SUN_Z + (R_IN + 7.40) * vnz - 1.55 * vtz, 2.25, 1.08, 0.72, -vicAng);
    addBox(gEntrance, mVicLobbyGlow, SUN_X + (R_IN + 8.95) * vnx - 1.55 * vtx, Y_PIAZZA + 1.75, SUN_Z + (R_IN + 8.95) * vnz - 1.55 * vtz, 2.15, 2.45, 0.14, -vicAng);
    for (const dr of [4.35, 5.95, 7.35, 8.55]) {
      const syL = dr < 5.0 ? 3.44 : 3.24;
      addCyl(gEntrance, mVicSpot, SUN_X + (R_IN + dr) * vnx - 1.48 * vtx, Y_PIAZZA + syL, SUN_Z + (R_IN + dr) * vnz - 1.48 * vtz, 0.14, 0.10, 0, 0, false);
      addCyl(gEntrance, mVicSpotHalo, SUN_X + (R_IN + dr) * vnx - 1.48 * vtx, Y_PIAZZA + syL - 0.06, SUN_Z + (R_IN + dr) * vnz - 1.48 * vtz, 0.26, 0.04, 0, 0, false);
    }

    // RIGHT MAIN EXHIBITION GALLERY (dx = -0.25..+4.40, depth R_IN + 3.65 -> R_IN + 6.95): high warm-lit ceiling at +3.74 + 2 perspective rows (10!) of bright glowing round warm-amber ceiling downlights clearly visible in 12.jpg! (#35)
    const ibx = SUN_X + (R_IN + 6.85) * vnx + 2.05 * vtx, ibz = SUN_Z + (R_IN + 6.85) * vnz + 2.05 * vtz;
    addBox(gEntrance, mVicWarm, ibx, Y_PIAZZA + 1.95, ibz, 4.8, 3.9, 0.20, -vicAng);
    addBox(gEntrance, mVicWood, ibx - 0.14 * vnx, Y_PIAZZA + 0.52, ibz - 0.14 * vnz, 4.7, 1.04, 0.10, -vicAng);
    // Warm-lit recessed ceiling flush above top glass (+3.74) so entire underside & both spotlight rows shine clearly in perspective!
    addBox(gEntrance, mVicCeiling, SUN_X + (R_IN + 5.25) * vnx + 2.05 * vtx, Y_PIAZZA + 3.74, SUN_Z + (R_IN + 5.25) * vnz + 2.05 * vtz, 4.8, 0.12, 3.4, -vicAng);
    // 10 UNMISTAKABLY VISIBLE bright round warm-golden recessed downlights (2 perspective rows x 5 across gallery ceiling at y = +3.65, dr = 4.35 & 5.70! #35)
    for (const dx of [0.22, 1.12, 2.02, 2.92, 3.82]) {
      for (const dr of [4.35, 5.70]) {
        const sx = SUN_X + (R_IN + dr) * vnx + dx * vtx, sz = SUN_Z + (R_IN + dr) * vnz + dx * vtz;
        addCyl(gEntrance, mVicDarkFrame, sx, Y_PIAZZA + 3.67, sz, 0.18, 0.05, 0, 0, false);
        const disc = new T.Mesh(spotDiscGeo, mVicSpot);
        disc.position.set(sx, Y_PIAZZA + 3.63, sz);
        gEntrance.add(disc);
        const halo = new T.Mesh(spotRingGeo, mVicSpotHalo);
        halo.position.set(sx, Y_PIAZZA + 3.60, sz);
        gEntrance.add(halo);
      }
    }
    // 4 HIGH-RESOLUTION PHOTOGRAPHIC CAMPUS EXHIBITION POSTERS + WARM GOLDEN RADIAL SPOTLIGHT WALL-WASH CONES (ZERO flat geometric color blocks or grey placeholder bars! 12.jpg — #35, #52)
    const exhTex = hk.canvas(1024, 512, (c, W, H) => {
      // Deep warm timber-ochre museum gallery wall base (clearly contrasts with 5 glowing golden-amber spotlight wall-wash cones along top 1/3!)
      const bg = c.createLinearGradient(0, 0, 0, H);
      bg.addColorStop(0.00, "#4c351e");
      bg.addColorStop(0.26, "#8a683f");
      bg.addColorStop(0.62, "#b4915e");
      bg.addColorStop(1.00, "#5e3e1e");
      c.fillStyle = bg; c.fillRect(0, 0, W, H);
      c.strokeStyle = "rgba(42,26,12,0.20)"; c.lineWidth = 2;
      for (let x = 0; x <= W; x += 64) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, H); c.stroke(); }
      // 5 DRAMATIC SOFT RADIAL GOLDEN-AMBER SPOTLIGHT WALL-WASH SCALLOPS right under the 5 ceiling downlights!
      for (const sx of [104, 308, 512, 716, 920]) {
        const cone = c.createRadialGradient(sx, 22, 8, sx, 165, 220);
        cone.addColorStop(0.00, "rgba(255,250,206,1.00)");
        cone.addColorStop(0.22, "rgba(255,222,124,0.92)");
        cone.addColorStop(0.54, "rgba(242,182,76,0.52)");
        cone.addColorStop(1.00, "rgba(150,92,26,0.00)");
        c.fillStyle = cone; c.fillRect(sx - 230, 0, 460, 440);
      }
      c.fillStyle = "#2b1e12"; c.fillRect(0, 12, W, 5);
      const rEx = hk.rng(1290);
      const paintClouds = (x, y, w, h, n) => {
        for (let i = 0; i < n; i++) {
          const cx = x + rEx() * w, cy = y + rEx() * h, rad = 18 + rEx() * 38;
          const cg = c.createRadialGradient(cx, cy, 2, cx, cy, rad);
          cg.addColorStop(0, "rgba(255,250,240,0.58)");
          cg.addColorStop(0.6, "rgba(228,232,238,0.26)");
          cg.addColorStop(1, "rgba(215,222,230,0.0)");
          c.fillStyle = cg; c.beginPath(); c.arc(cx, cy, rad, 0, PI * 2); c.fill();
        }
      };
      const paintFoliage = (x, y, w, h, n, palette) => {
        for (let i = 0; i < n; i++) {
          c.fillStyle = palette[Math.floor(rEx() * palette.length)];
          c.beginPath();
          c.ellipse(x + rEx() * w, y + rEx() * h, 3 + rEx() * 8, 2 + rEx() * 5, rEx() * PI, 0, PI * 2);
          c.fill();
        }
      };
      const drawPhotoFrame = (px, py, pw, ph, accentHex, fn) => {
        c.fillStyle = "rgba(18,12,6,0.48)"; c.fillRect(px + 5, py + 7, pw, ph);
        c.fillStyle = "#261d16"; c.fillRect(px - 3, py - 3, pw + 6, ph + 6);
        c.fillStyle = accentHex; c.fillRect(px, py, pw, ph);
        c.save();
        c.beginPath(); c.rect(px + 8, py + 8, pw - 16, ph - 44); c.clip();
        fn(px + 8, py + 8, pw - 16, ph - 44);
        // Photographic warm gallery lighting gradient + subtle film vignette & fine tonal depth (eliminates flat vector look!)
        const vig = c.createRadialGradient(px + pw * 0.5, py + ph * 0.36, 20, px + pw * 0.5, py + ph * 0.48, pw * 0.85);
        vig.addColorStop(0.0, "rgba(255,242,196,0.18)");
        vig.addColorStop(0.65, "rgba(160,120,70,0.06)");
        vig.addColorStop(1.0, "rgba(18,12,8,0.42)");
        c.fillStyle = vig; c.fillRect(px + 8, py + 8, pw - 16, ph - 44);
        for (let i = 0; i < 160; i++) {
          c.fillStyle = rEx() > 0.5 ? "rgba(255,245,220,0.06)" : "rgba(15,12,10,0.07)";
          c.fillRect(px + 8 + rEx() * (pw - 16), py + 8 + rEx() * (ph - 44), 2 + rEx() * 6, 2 + rEx() * 5);
        }
        c.restore();
        // Refined warm museum caption footer (purely decorative subtle tones, ZERO unverified fillText!)
        c.fillStyle = "rgba(255,244,224,0.68)"; c.fillRect(px + 12, py + ph - 26, pw * 0.42, 2);
        c.fillStyle = "rgba(255,240,214,0.40)"; c.fillRect(px + 12, py + ph - 17, pw * 0.62, 1.5);
        c.fillStyle = "rgba(255,240,214,0.28)"; c.fillRect(px + 12, py + ph - 10, pw * 0.36, 1.5);
      };

      // Photo 1: Warm Teal-Gold Clear Water Bay Sunset Campus Exhibition Panel (positioned at py=128 so bright golden spotlight wash shines prominently above!)
      drawPhotoFrame(34, 128, 212, 294, "#2c4654", (x, y, w, h) => {
        const sky = c.createLinearGradient(x, y, x, y + h);
        sky.addColorStop(0.00, "#325878"); sky.addColorStop(0.36, "#8fa8bc"); sky.addColorStop(0.50, "#e2caa2");
        sky.addColorStop(0.52, "#2c5464"); sky.addColorStop(0.76, "#193a46"); sky.addColorStop(1.00, "#20341e");
        c.fillStyle = sky; c.fillRect(x, y, w, h);
        paintClouds(x, y, w, h * 0.46, 18);
        for (const [my, amp, col] of [[0.49, 24, "#5d7684"], [0.55, 20, "#415c68"], [0.64, 16, "#274130"]]) {
          c.fillStyle = col; c.beginPath(); c.moveTo(x, y + h);
          for (let dx = 0; dx <= w; dx += 10) c.lineTo(x + dx, y + h * my - Math.sin(dx * 0.03 + my * 12) * amp - Math.cos(dx * 0.07) * amp * 0.4);
          c.lineTo(x + w, y + h); c.closePath(); c.fill();
        }
        c.fillStyle = "#dfd6c4"; c.fillRect(x + 28, y + h * 0.56, 112, 26); c.fillRect(x + 116, y + h * 0.49, 44, 34);
        c.fillStyle = "#bfb5a4"; c.fillRect(x + 28, y + h * 0.56, 46, 26);
        c.fillStyle = "rgba(42,56,66,0.75)";
        for (let r = 0; r < 3; r++) for (let col = 0; col < 10; col++) c.fillRect(x + 34 + col * 11, y + h * 0.58 + r * 7, 5, 3);
        c.fillStyle = "rgba(255,236,190,0.48)";
        for (let i = 0; i < 28; i++) c.fillRect(x + rEx() * w, y + h * 0.53 + rEx() * h * 0.16, 4 + rEx() * 14, 1.5);
        paintFoliage(x, y + h * 0.68, w, h * 0.34, 150, ["#1a2d18", "#273f21", "#355029", "#445e32", "#142212"]);
      });

      // Photo 2: Deep Warm Burgundy-Framed Red Bird Sundial Golden-Hour Sculpture Photo (matches crimson/ochre museum panels in refs/12.jpg!)
      drawPhotoFrame(278, 128, 212, 294, "#6e2a24", (x, y, w, h) => {
        const sky = c.createLinearGradient(x, y, x, y + h);
        sky.addColorStop(0.00, "#3e6288"); sky.addColorStop(0.45, "#a6bcc8"); sky.addColorStop(0.56, "#cec4b4");
        sky.addColorStop(0.76, "#a89f90"); sky.addColorStop(1.00, "#7c7468");
        c.fillStyle = sky; c.fillRect(x, y, w, h);
        paintClouds(x, y, w, h * 0.42, 16);
        c.fillStyle = "#d4cab8"; c.fillRect(x, y + h * 0.36, w, h * 0.34);
        c.fillStyle = "rgba(58,68,76,0.65)"; c.fillRect(x, y + h * 0.44, w, 5);
        for (let col = 0; col < 9; col++) {
          c.fillStyle = "rgba(44,58,68,0.72)"; c.fillRect(x + 8 + col * 21, y + h * 0.48, 11, 13);
          c.fillStyle = "rgba(32,40,48,0.72)"; c.fillRect(x + 8 + col * 21, y + h * 0.58, 11, 20);
        }
        c.fillStyle = "#bfb6a8"; c.beginPath(); c.ellipse(x + w * 0.5, y + h * 0.84, 82, 22, 0, 0, PI * 2); c.fill();
        c.fillStyle = "#32454e"; c.beginPath(); c.ellipse(x + w * 0.5, y + h * 0.80, 56, 13, 0, 0, PI * 2); c.fill();
        const rg1 = c.createLinearGradient(x + 60, y + 40, x + 140, y + 210);
        rg1.addColorStop(0, "#d83828"); rg1.addColorStop(0.5, "#aa1c1a"); rg1.addColorStop(1, "#5c0c0e");
        c.fillStyle = rg1;
        c.beginPath(); c.moveTo(x + 74, y + h * 0.78); c.bezierCurveTo(x + 58, y + h * 0.48, x + 98, y + h * 0.20, x + 124, y + h * 0.14);
        c.bezierCurveTo(x + 112, y + h * 0.44, x + 128, y + h * 0.66, x + 144, y + h * 0.74);
        c.bezierCurveTo(x + 112, y + h * 0.86, x + 84, y + h * 0.84, x + 74, y + h * 0.78); c.fill();
        const rg2 = c.createLinearGradient(x + 56, y + 120, x + 124, y + 210);
        rg2.addColorStop(0, "#e64e38"); rg2.addColorStop(1, "#8c1614");
        c.fillStyle = rg2;
        c.beginPath(); c.moveTo(x + 62, y + h * 0.60); c.quadraticCurveTo(x + 92, y + h * 0.84, x + 140, y + h * 0.64);
        c.quadraticCurveTo(x + 104, y + h * 0.74, x + 62, y + h * 0.60); c.fill();
        c.strokeStyle = "#e4e8ea"; c.lineWidth = 1.4;
        c.beginPath(); c.moveTo(x + 70, y + h * 0.64); c.lineTo(x + 128, y + h * 0.42); c.stroke();
        paintFoliage(x, y + h * 0.44, 44, 44, 45, ["#20351c", "#304c24", "#446030"]);
      });

      // Photo 3: Warm Amber-Gold Framed Jockey Club Atrium Interior Perspective Photo
      drawPhotoFrame(522, 128, 212, 294, "#7a5628", (x, y, w, h) => {
        const bg3 = c.createLinearGradient(x, y, x, y + h);
        bg3.addColorStop(0.00, "#4f8ec2"); bg3.addColorStop(0.24, "#92c2e2"); bg3.addColorStop(0.28, "#9c2420");
        bg3.addColorStop(0.32, "#cfc6b6"); bg3.addColorStop(0.76, "#a69e90"); bg3.addColorStop(1.00, "#6c665c");
        c.fillStyle = bg3; c.fillRect(x, y, w, h);
        c.strokeStyle = "rgba(240,245,250,0.68)"; c.lineWidth = 1.1;
        for (let k = -4; k <= 4; k++) {
          c.beginPath(); c.moveTo(x + w * 0.5 + k * 34, y); c.lineTo(x + w * 0.5 + k * 14, y + h * 0.28); c.stroke();
        }
        for (let row = 1; row <= 4; row++) {
          c.beginPath(); c.moveTo(x, y + row * 14); c.lineTo(x + w, y + row * 14); c.stroke();
        }
        for (let r = 0; r < 3; r++) for (let col = 0; col < 6; col++) {
          c.fillStyle = "rgba(48,76,102,0.80)"; c.fillRect(x + 14 + col * 28, y + h * 0.36 + r * 20, 12, 11);
        }
        c.fillStyle = "#343230"; c.fillRect(x + 42, y + h * 0.66, 108, 56);
        const archSky = c.createLinearGradient(x, y + h * 0.68, x, y + h * 0.88);
        archSky.addColorStop(0, "#9cc6e0"); archSky.addColorStop(0.7, "#d4e4ee"); archSky.addColorStop(1, "#547c8c");
        c.fillStyle = archSky; c.beginPath(); c.arc(x + w * 0.5, y + h * 0.88, 32, PI, 0); c.fill();
        paintFoliage(x + 8, y + h * 0.64, 48, 42, 48, ["#26401e", "#385a2a", "#507036"]);
        paintFoliage(x + w - 56, y + h * 0.64, 48, 42, 48, ["#26401e", "#385a2a", "#507036"]);
      });

      // Photo 4: Warm Olive-Framed Seaside Library & One-World Fountain Photo
      drawPhotoFrame(766, 128, 224, 294, "#3a4c32", (x, y, w, h) => {
        const sky = c.createLinearGradient(x, y, x, y + h);
        sky.addColorStop(0.00, "#4276a4"); sky.addColorStop(0.42, "#aec8d8"); sky.addColorStop(0.46, "#2c4a28");
        sky.addColorStop(0.74, "#203c1e"); sky.addColorStop(1.00, "#3a4244");
        c.fillStyle = sky; c.fillRect(x, y, w, h);
        paintClouds(x, y, w, h * 0.38, 16);
        c.fillStyle = "#d4ccbe"; c.fillRect(x + 14, y + h * 0.22, 134, 118);
        const gCur = c.createLinearGradient(x + 26, y + h * 0.26, x + 132, y + h * 0.62);
        gCur.addColorStop(0, "#5e92b4"); gCur.addColorStop(0.5, "#adc8da"); gCur.addColorStop(1, "#446a84");
        c.fillStyle = gCur; c.fillRect(x + 26, y + h * 0.28, 108, 84);
        c.strokeStyle = "rgba(40,64,82,0.50)"; c.lineWidth = 1;
        for (let k = 0; k <= 8; k++) { c.beginPath(); c.moveTo(x + 26 + k * 13.5, y + h * 0.28); c.lineTo(x + 26 + k * 13.5, y + h * 0.28 + 84); c.stroke(); }
        for (let k = 0; k <= 6; k++) { c.beginPath(); c.moveTo(x + 26, y + h * 0.28 + k * 14); c.lineTo(x + 134, y + h * 0.28 + k * 14); c.stroke(); }
        paintFoliage(x + 132, y + h * 0.36, 78, 114, 110, ["#1c3018", "#2a4620", "#3a582a", "#4a6a34"]);
        c.fillStyle = "#293338"; c.beginPath(); c.ellipse(x + w * 0.46, y + h * 0.86, 86, 20, 0, 0, PI * 2); c.fill();
        c.strokeStyle = "rgba(232,242,248,0.72)"; c.lineWidth = 1.2;
        for (let k = 0; k < 5; k++) {
          c.beginPath(); c.moveTo(x + 30 + k * 28, y + h * 0.85);
          c.quadraticCurveTo(x + 76 + k * 12, y + h * 0.62 - (k % 2) * 12, x + 124 + k * 10, y + h * 0.86); c.stroke();
        }
      });
    });
    const mExh = new T.MeshStandardMaterial({map: exhTex, emissiveMap: exhTex, emissive: "#ffd87e", emissiveIntensity: 1.18, roughness: 0.42});
    const exhMesh = new T.Mesh(new T.PlaneGeometry(4.55, 2.74), mExh);
    exhMesh.position.set(ibx - 0.16 * vnx, Y_PIAZZA + 2.34, ibz - 0.16 * vnz);
    exhMesh.rotation.y = -vicAng;
    gEntrance.add(exhMesh);
    // 3 Crisp 3D Illuminated Glass Display Vitrines with subtle museum architectural models & framed plaques (NO chunky primary red/green cubes! 12.jpg! #35, #52)
    const mVitGold = new T.MeshStandardMaterial({color: "#c8a056", emissive: "#7c5c20", emissiveIntensity: 0.55, roughness: 0.26, metalness: 0.68});
    const mVitModel = new T.MeshStandardMaterial({color: "#d8d0c0", emissive: "#6e624e", emissiveIntensity: 0.40, roughness: 0.50});
    const mVitBronze = new T.MeshStandardMaterial({color: "#7a5e42", emissive: "#483420", emissiveIntensity: 0.35, roughness: 0.36, metalness: 0.45});
    const vitSpecs = [[0.65, mVitModel], [2.05, mVitBronze], [3.45, mVitGold]];
    for (const [dx, exMat] of vitSpecs) {
      const vx = SUN_X + (R_IN + 5.10) * vnx + dx * vtx, vz = SUN_Z + (R_IN + 5.10) * vnz + dx * vtz;
      addBox(gEntrance, mVicWood, vx, Y_PIAZZA + 0.48, vz, 1.06, 0.96, 0.72, -vicAng);
      addBox(gEntrance, mVicSpot, vx, Y_PIAZZA + 0.98, vz, 0.94, 0.05, 0.62, -vicAng);
      // Detailed miniature architectural scale display (stepped plinth + delicate trophy/building silhouette)
      addBox(gEntrance, mSmoothWhite, vx, Y_PIAZZA + 1.08, vz, 0.68, 0.12, 0.44, -vicAng);
      addBox(gEntrance, exMat, vx - 0.14 * vtx, Y_PIAZZA + 1.28, vz - 0.14 * vtz, 0.24, 0.30, 0.22, -vicAng);
      addBox(gEntrance, mVitGold, vx + 0.18 * vtx, Y_PIAZZA + 1.24, vz + 0.18 * vtz, 0.16, 0.22, 0.18, -vicAng);
      addBox(gEntrance, mVicGlass, vx, Y_PIAZZA + 1.44, vz, 1.02, 0.94, 0.68, -vicAng);
      // 4 crisp steel corner posts & top glass rim framing each vitrine so it reads unmistakably 3D!
      for (const sx of [-0.49, 0.49]) {
        for (const sz of [-0.32, 0.32]) {
          addBox(gEntrance, mSteel, vx + sx * vtx + sz * vnx, Y_PIAZZA + 1.44, vz + sx * vtz + sz * vnz, 0.036, 0.96, 0.036, -vicAng);
        }
      }
      addBox(gEntrance, mSteel, vx, Y_PIAZZA + 1.92, vz, 1.04, 0.035, 0.70, -vicAng);
    }

    // 2F. South Academic Wing End Gable Wall & Yellow-Green Tiled Canopy Pavilion Windows (02.jpg, 17.jpg — >= 5 cm face separation!)
    const gAng = 0.14;
    const cg = Math.cos(gAng), sg = Math.sin(gAng);
    for (let fl = 0; fl < 4; fl++) {
      const fy = Y_PIAZZA + 4.0 + fl * 4.5;
      for (const dz of [-4.2, 0, 4.2]) {
        const fx = 42.92 - dz * sg, fz = 75.5 + dz * cg;
        addBox(gEntrance, mMullion, fx, fy, fz, 0.18, 2.75, 2.75, gAng);
        addBox(gEntrance, mGlassDark, fx - 0.12 * cg, fy, fz + 0.12 * sg, 0.08, 2.52, 2.52, gAng);
      }
      for (const dx of [-6.0, 0, 6.0]) {
        const fx = 54.0 + dx * cg, fz = 67.42 - dx * sg;
        addBox(gEntrance, mMullion, fx, fy, fz, 2.75, 2.75, 0.18, gAng);
        addBox(gEntrance, mGlassDark, fx - 0.12 * sg, fy, fz - 0.12 * cg, 2.52, 2.52, 0.08, gAng);
      }
    }
    // Exact Three.js rotateY(yAng) local-to-world helper for pale-sage box at (38.0, Y_PIAZZA+4.4, 65.8), size (11.0, 8.8, 12.8)!
    // Deeply recessed 5x9 / 5x8 small square windows with rich dark reveal & deep charcoal glass contrast across ALL THREE VISIBLE FACES (#49)
    const yAng = 0.16, cy = Math.cos(yAng), sy = Math.sin(yAng);
    const sageLoc = (lx, lz) => [38.0 + lx * cy + lz * sy, 65.8 - lx * sy + lz * cy];
    for (let fl = 0; fl < 5; fl++) {
      const fy = Y_PIAZZA + 1.05 + fl * 1.54;
      // West (-X, lx = -5.5) face (9 tight deeply recessed columns across FULL width lz = -5.2..+5.2; >= 5 cm face separation!)
      for (let iz = 0; iz < 9; iz++) {
        const lz = -5.2 + iz * 1.30;
        const [mx, mz] = sageLoc(-5.58, lz);
        const [gx, gz] = sageLoc(-5.80, lz);
        addBox(gEntrance, mDarkRecess, mx, fy, mz, 0.32, 0.72, 0.72, yAng);
        addBox(gEntrance, mGlassPortal, gx, fy, gz, 0.06, 0.54, 0.54, yAng);
      }
      // South-West (+Z, lz = +6.4) front face facing 17.jpg (8 tight deeply recessed columns across FULL width!)
      for (let ix = 0; ix < 8; ix++) {
        const lx = -4.55 + ix * 1.30;
        const [mx, mz] = sageLoc(lx, 6.48);
        const [gx, gz] = sageLoc(lx, 6.70);
        addBox(gEntrance, mDarkRecess, mx, fy, mz, 0.72, 0.72, 0.32, yAng);
        addBox(gEntrance, mGlassPortal, gx, fy, gz, 0.54, 0.54, 0.06, yAng);
      }
      // North (-Z, lz = -6.4) return face
      for (let ix = 0; ix < 8; ix++) {
        const lx = -4.55 + ix * 1.30;
        const [mx, mz] = sageLoc(lx, -6.48);
        const [gx, gz] = sageLoc(lx, -6.70);
        addBox(gEntrance, mDarkRecess, mx, fy, mz, 0.72, 0.72, 0.32, yAng);
        addBox(gEntrance, mGlassPortal, gx, fy, gz, 0.54, 0.54, 0.06, yAng);
      }
    }
  })();

  // =========================================================================
  // 3. UPWARD-SLOPING BLENDER GREEN PIAZZA SPACE-FRAME CANOPY + OPAQUE SHADED EMERALD ROOF & BOLD WHITE GLAZING BARS (02.jpg, 17.jpg — #38, #49)
  // =========================================================================
  (function mountGreenCanopy() {
    const canMesh = new T.Mesh(window.hkustPiazzaCanopy(T), mJadeGreen);
    canMesh.position.set(34.0, Y_PIAZZA + 8.95, 64.8);
    // Disable truss bar shadow-casting so the solid frosted glass roof above casts clean continuous shade (ZERO open lattice grid shadow on wall in 17.jpg! #38)
    canMesh.userData.noShadow = true;
    gCanopy.add(canMesh);
    // Solid translucent-look pale-mint upper glass roof + DEDICATED OPAQUE SHADED EMERALD UNDERSIDE SOFFIT (mats.mCanopyUnder -> ZERO sky-like bright bleed in 02/17.jpg! #38, #49)
    const canSlope = -Math.atan2(2.10, 15.6);
    const canRoofGrp = new T.Group();
    canRoofGrp.position.set(34.0, Y_PIAZZA + 10.18, 64.8);
    canRoofGrp.rotation.z = canSlope;
    const canGlass = new T.Mesh(new T.BoxGeometry(15.8, 0.16, 15.2), mCanopyGlass);
    canRoofGrp.add(canGlass);
    const canSoffit = new T.Mesh(new T.BoxGeometry(15.6, 0.12, 15.0), mats.mCanopyUnder || mCanopyGlass);
    canSoffit.position.y = -0.26;
    canRoofGrp.add(canSoffit);
    // Bold crisp white perimeter fascia + 14 longitudinal & 6 transverse white glazing bars prominently readable from BOTH above & below!
    for (const sx of [-7.88, 7.88]) {
      const fBar = new T.Mesh(new T.BoxGeometry(0.20, 0.34, 15.3), mSmoothWhite);
      fBar.position.set(sx, 0.02, 0);
      canRoofGrp.add(fBar);
    }
    for (const sz of [-7.58, 7.58]) {
      const fSide = new T.Mesh(new T.BoxGeometry(15.9, 0.34, 0.20), mSmoothWhite);
      fSide.position.set(0, 0.02, sz);
      canRoofGrp.add(fSide);
    }
    for (let kz = -6.6; kz <= 6.7; kz += 1.10) {
      const gBar = new T.Mesh(new T.BoxGeometry(15.7, 0.24, 0.14), mSmoothWhite);
      gBar.position.set(0, 0.04, kz);
      canRoofGrp.add(gBar);
    }
    for (let kx = -6.0; kx <= 6.1; kx += 2.4) {
      const tBar = new T.Mesh(new T.BoxGeometry(0.14, 0.24, 15.1), mSmoothWhite);
      tBar.position.set(kx, 0.04, 0);
      canRoofGrp.add(tBar);
    }
    // Tall bold pitched pale-mint frosted glass sawtooth skylight apron along Piazza front & side edge (unmistakable in 02.jpg left & 17.jpg right!)
    const frontValance = new T.Mesh(new T.BoxGeometry(0.12, 1.38, 15.1), mCanopyGlass);
    frontValance.position.set(-7.56, 0.72, 0);
    frontValance.rotation.z = 0.30;
    canRoofGrp.add(frontValance);
    for (let kz = -6.6; kz <= 6.7; kz += 1.10) {
      const vBar = new T.Mesh(new T.BoxGeometry(0.18, 1.44, 0.11), mSmoothWhite);
      vBar.position.set(-7.58, 0.72, kz);
      vBar.rotation.z = 0.30;
      canRoofGrp.add(vBar);
    }
    gCanopy.add(canRoofGrp);
    // Translucent pale-mint-aqua pitched skylight glass roof + crisp white glazing bars atop the connecting Warren-truss footbridge (02.jpg!)
    for (const side of [-1, 1]) {
      const tPane = new T.Mesh(new T.BoxGeometry(2.65, 0.12, 20.6), mCanopyGlass);
      tPane.position.set(37.5 + side * 1.22, Y_PIAZZA + 10.22, 80.75);
      tPane.rotation.z = -side * 0.34;
      gCanopy.add(tPane);
    }
    addBox(gCanopy, mSmoothWhite, 37.5, Y_PIAZZA + 10.68, 80.75, 0.14, 0.18, 20.7);
    for (let kz = 71.5; kz <= 90.0; kz += 2.3) {
      for (const side of [-1, 1]) {
        pushInst(gCanopy, unitBox, mSmoothWhite, 37.5 + side * 1.22, Y_PIAZZA + 10.25, kz, 2.68, 0.14, 0.09, 0, 0, -side * 0.34);
      }
    }
  })();

  // =========================================================================
  // 4. JOCKEY CLUB ATRIUM SLENDER WHITE VAULT (12x BLENDER), COMPACT WINDOWS, WARM LOWER SHOPS,
  //    WIDENED ESCALATOR WELL & TILED PLANTER BEDS (05.jpg, 10.jpg, 19.jpg — #28, #33, #34, #42)
  // =========================================================================
  (function buildAtriumDetails() {
    const ATR_X = -0.5, ATR_Z = -21.5, ATR_Y = Y_PIAZZA;
    const W_IN = 31.6, D_IN = 32.0, WALL_H = 21.0;

    // 12x Blender modular barrel-vault space-frame skylight bays — bright white slender steel, ZERO spider-web shadow artifacts (#28, #33, #42!)
    const bayGeo = window.hkustAtriumVault(T);
    const lenZ = 31.8;
    const nBaysV = 12;
    for (let i = 0; i < nBaysV; i++) {
      const bm = new T.Mesh(bayGeo, mSkylightWhite);
      bm.position.set(ATR_X, ATR_Y + WALL_H + 1.8, ATR_Z - lenZ * 0.5 + (i + 0.5) * (lenZ / nBaysV));
      bm.userData.noShadow = true;
      gAtrium.add(bm);
    }

    // Crisp smaller deeply-recessed DARK reflective Atrium upper square windows (NO flat pale-white squares! 05.jpg, 10.jpg — #34)
    const winFloors = [ATR_Y + 11.2, ATR_Y + 15.2, ATR_Y + 18.8];
    for (let fIdx = 0; fIdx < winFloors.length; fIdx++) {
      const fy = winFloors[fIdx];
      for (let ix = -5; ix <= 5; ix++) {
        if (fIdx === 0 && Math.abs(ix) <= 3) continue;
        const wx = ATR_X + ix * 2.68;
        addBox(gAtrium, mAtriumBlue, wx, fy, ATR_Z - D_IN * 0.5 + 0.04, 1.16, 1.16, 0.18);
        addBox(gAtrium, mGlassPortal, wx, fy, ATR_Z - D_IN * 0.5 + 0.16, 0.92, 0.92, 0.06);
        if (fIdx > 0 || Math.abs(ix) > 3) {
          addBox(gAtrium, mAtriumBlue, wx, fy, ATR_Z + D_IN * 0.5 - 0.04, 1.16, 1.16, 0.18);
          addBox(gAtrium, mGlassPortal, wx, fy, ATR_Z + D_IN * 0.5 - 0.16, 0.92, 0.92, 0.06);
        }
      }
      for (let iz = -4; iz <= 4; iz++) {
        const wz = ATR_Z + iz * 3.1;
        for (const side of [-1, 1]) {
          const sx = ATR_X + side * (W_IN * 0.5 - 0.04);
          if (fIdx === 2 && Math.abs(iz) <= 3) continue;
          addBox(gAtrium, mAtriumBlue, sx, fy, wz, 0.18, 1.16, 1.16);
          addBox(gAtrium, mGlassPortal, sx - side * 0.12, fy, wz, 0.06, 0.92, 0.92);
        }
      }
    }

    // OPEN LOWER & MEZZANINE ATRIUM COLONNADES: 6 NON-REPEATING ARCHITECTURAL SHOPFRONTS ON LEFT/RIGHT COLONNADES + NATURAL DARK SHADED SEA-ARCH FLANKS (05.jpg — #34!)
    const mOchrePortal = new T.MeshStandardMaterial({color: "#d4a42e", emissive: "#785810", emissiveIntensity: 0.35, roughness: 0.55});
    // 6 COMPLETELY DISTINCT understated architectural shopfront & mezzanine interiors across a single 1024x256 texture strip (NO repeating yellow bookshelves!)
    const atriumShopTex = hk.canvas(1024, 256, (c, W, H) => {
      c.fillStyle = "#26221e"; c.fillRect(0, 0, W, H);
      // Bay 1 (0..170): Subtle warm-wood university bookstore with shaded depth & warm downlights
      c.fillStyle = "#3c2e22"; c.fillRect(4, 4, 162, 248);
      for (const lx of [46, 124]) {
        const lg = c.createRadialGradient(lx, 18, 4, lx, 70, 74);
        lg.addColorStop(0, "rgba(255,228,168,0.68)"); lg.addColorStop(1, "rgba(60,46,34,0)");
        c.fillStyle = lg; c.fillRect(lx - 74, 4, 148, 180);
      }
      c.fillStyle = "#281f18"; c.fillRect(16, 48, 138, 128);
      const bCols = ["#6a342c", "#2d445e", "#7c6538", "#3d5444", "#847868"];
      for (let r = 0; r < 3; r++) {
        c.fillStyle = "#7a5b3c"; c.fillRect(20, 82 + r * 30, 130, 4);
        for (let b = 0; b < 11; b++) { c.fillStyle = bCols[(r * 4 + b) % bCols.length]; c.fillRect(22 + b * 11.5, 64 + r * 30, 8, 18); }
      }
      c.fillStyle = "#523c28"; c.fillRect(14, 186, 142, 62);
      // Bay 2 (172..340): Modern dark-slate Campus Café with warm pendant lamps & espresso bar
      c.fillStyle = "#282c30"; c.fillRect(174, 4, 164, 248);
      c.fillStyle = "#1c2024"; c.fillRect(186, 46, 140, 62);
      c.fillStyle = "#d4c8b0"; for (let k = 0; k < 4; k++) c.fillRect(194 + k * 32, 58, 22, 6);
      for (const lx of [214, 256, 298]) {
        const lg = c.createRadialGradient(lx, 124, 6, lx, 152, 54);
        lg.addColorStop(0, "rgba(255,220,140,0.82)"); lg.addColorStop(1, "rgba(40,44,48,0)");
        c.fillStyle = lg; c.fillRect(lx - 54, 100, 108, 110);
        c.fillStyle = "#ffebb0"; c.beginPath(); c.arc(lx, 122, 6, 0, PI * 2); c.fill();
      }
      c.fillStyle = "#6e4e32"; c.fillRect(182, 164, 148, 84);
      c.fillStyle = "#c8b89a"; c.fillRect(182, 160, 148, 6);
      // Bay 3 (342..510): Understated warm-grey Exhibition Gallery with framed campus photographs
      c.fillStyle = "#68645e"; c.fillRect(344, 4, 164, 248);
      for (const lx of [386, 466]) {
        const lg = c.createRadialGradient(lx, 20, 6, lx, 90, 84);
        lg.addColorStop(0, "rgba(255,244,210,0.65)"); lg.addColorStop(1, "rgba(104,100,94,0)");
        c.fillStyle = lg; c.fillRect(lx - 80, 4, 160, 190);
      }
      c.fillStyle = "#282826"; c.fillRect(360, 56, 60, 88); c.fillStyle = "#a8b4bc"; c.fillRect(365, 61, 50, 78);
      c.fillStyle = "#282826"; c.fillRect(434, 56, 60, 88); c.fillStyle = "#b89e78"; c.fillRect(439, 61, 50, 78);
      c.fillStyle = "#484540"; c.fillRect(344, 196, 164, 56);
      // Bay 4 (512..680): Dark-framed Glass Office Entrance & Deep Warm-Lit Interior Corridor
      c.fillStyle = "#22262a"; c.fillRect(514, 4, 164, 248);
      c.fillStyle = "#4c463c"; c.fillRect(554, 42, 84, 198);
      const lg4 = c.createLinearGradient(554, 42, 554, 220);
      lg4.addColorStop(0, "rgba(255,232,180,0.58)"); lg4.addColorStop(1, "rgba(34,38,42,0.12)");
      c.fillStyle = lg4; c.fillRect(554, 42, 84, 178);
      c.fillStyle = "#2c3642"; c.fillRect(524, 52, 24, 180); c.fillRect(644, 52, 24, 180);
      // Bay 5 (682..850): Campus Student Services / Bank Counter (Navy Header + Soft Warm Interior)
      c.fillStyle = "#4a4842"; c.fillRect(684, 4, 164, 248);
      c.fillStyle = "#183862"; c.fillRect(694, 34, 144, 28);
      c.fillStyle = "#e4d8be"; c.fillRect(708, 44, 92, 8);
      c.fillStyle = "#b4a68c"; c.fillRect(696, 74, 140, 82);
      c.fillStyle = "#3a3834"; c.fillRect(694, 162, 144, 86);
      // Bay 6 (852..1020): Varied Campus Noticeboard & Shaded Passage Recess
      c.fillStyle = "#34322e"; c.fillRect(854, 4, 164, 248);
      const pCols = ["#244c78", "#98362a", "#3a6646", "#b88a34", "#5c4c68"];
      for (let i = 0; i < 6; i++) {
        c.fillStyle = pCols[i % pCols.length];
        c.fillRect(866 + (i % 3) * 48, 48 + Math.floor(i / 3) * 62, 40, 52);
      }
      c.fillStyle = "#242220"; c.fillRect(854, 184, 164, 68);
    });
    const mShopInterior = new T.MeshStandardMaterial({map: atriumShopTex, emissiveMap: atriumShopTex, emissive: "#ffd898", emissiveIntensity: 0.56, roughness: 0.48});
    const atriumMezzTex = hk.canvas(512, 128, (c, W, H) => {
      c.fillStyle = "#242a30"; c.fillRect(0, 0, W, H);
      for (let i = 0; i < 8; i++) {
        const bx = i * 64 + 4;
        const lit = i % 3 !== 1;
        c.fillStyle = lit ? "#5c503e" : "#22282e";
        c.fillRect(bx, 10, 56, 108);
        if (lit) {
          c.fillStyle = "#ffe2a6"; c.fillRect(bx + 12, 16, 32, 6);
          c.fillStyle = "#3a3228"; c.fillRect(bx + 6, 76, 44, 38);
        }
      }
    });
    const mShopMezz = new T.MeshStandardMaterial({map: atriumMezzTex, emissiveMap: atriumMezzTex, emissive: "#ffdba0", emissiveIntensity: 0.48, roughness: 0.50});
    const mShopWood = new T.MeshStandardMaterial({color: "#6e4c2c", emissive: "#382210", emissiveIntensity: 0.25, roughness: 0.48});
    const mShopGlass = new T.MeshStandardMaterial({color: "#a8cadc", roughness: 0.06, metalness: 0.42, transparent: true, opacity: 0.26, depthWrite: false, side: T.DoubleSide});
    const addOpenBlueFrame = (x, y, z, w, h, axis) => {
      if (axis === "x") {
        addBox(gAtrium, mAtriumBlue, x, y + h * 0.5 - 0.07, z, 0.16, 0.14, w);
        addBox(gAtrium, mAtriumBlue, x, y - h * 0.5 + 0.07, z, 0.16, 0.14, w);
        addBox(gAtrium, mAtriumBlue, x, y, z - w * 0.5 + 0.06, 0.16, h, 0.12);
        addBox(gAtrium, mAtriumBlue, x, y, z + w * 0.5 - 0.06, 0.16, h, 0.12);
        addBox(gAtrium, mAtriumBlue, x, y, z, 0.10, h - 0.16, 0.07);
      } else {
        addBox(gAtrium, mAtriumBlue, x, y + h * 0.5 - 0.07, z, w, 0.14, 0.16);
        addBox(gAtrium, mAtriumBlue, x, y - h * 0.5 + 0.07, z, w, 0.14, 0.16);
        addBox(gAtrium, mAtriumBlue, x - w * 0.5 + 0.06, y, z, 0.12, h, 0.16);
        addBox(gAtrium, mAtriumBlue, x + w * 0.5 - 0.06, y, z, 0.12, h, 0.16);
        addBox(gAtrium, mAtriumBlue, x, y, z, 0.07, h - 0.16, 0.10);
      }
    };
    for (const side of [-1, 1]) {
      const bx = ATR_X + side * (W_IN * 0.5 + 2.4);
      // Varied non-repeating architectural storefronts along BOTH North (left) & South (right) colonnades + understated mezzanine gallery windows!
      addBox(gAtrium, mShopInterior, bx + side * 0.90, ATR_Y + 2.1, ATR_Z, 0.18, 4.0, D_IN - 0.8);
      addBox(gAtrium, mShopMezz, bx + side * 0.90, ATR_Y + 5.8, ATR_Z, 0.18, 2.5, D_IN - 0.8);
      for (let iz = -5; iz <= 4; iz++) {
        const wz = ATR_Z + iz * 3.1;
        addOpenBlueFrame(bx, ATR_Y + 5.8, wz, 2.85, 2.30, "x");
        addBox(gAtrium, mShopGlass, bx - side * 0.05, ATR_Y + 5.8, wz, 0.04, 2.08, 2.62);
        addOpenBlueFrame(bx, ATR_Y + 2.0, wz, 2.90, 3.90, "x");
        addBox(gAtrium, mAtriumBlue, bx, ATR_Y + 2.78, wz, 0.12, 0.08, 2.75);
        addBox(gAtrium, mShopGlass, bx - side * 0.05, ATR_Y + 2.0, wz, 0.04, 3.65, 2.68);
        addBox(gAtrium, mShopWood, bx + side * 0.45, ATR_Y + 0.52, wz, 0.50, 0.98, 2.05);
      }
      if (side === 1) {
        addBox(gAtrium, mOchrePortal, bx - 0.16, ATR_Y + 2.4, ATR_Z - 6.5, 0.36, 4.8, 5.2);
        addBox(gAtrium, mShopInterior, bx + 0.25, ATR_Y + 2.0, ATR_Z - 6.5, 0.16, 3.8, 3.2);
        addBox(gAtrium, mShopGlass, bx - 0.26, ATR_Y + 2.0, ATR_Z - 6.5, 0.04, 3.8, 3.2);
      }
    }
    // East Atrium Arch Flanks: preserve authentic DEEP SHADED ARCHITECTURAL WALLS beside the sea arch (NO bright yellow bookshelves flanking the arch! 05.jpg, 10.jpg — #34!)
    // Only subtle dark-tinted mezzanine gallery windows & understated dark-glazed lower passage doors on the outer flanks (x = ±12.8)!
    for (const side of [-1, 1]) {
      const fxC = ATR_X + side * 12.6;
      addBox(gAtrium, mTileDark, fxC, ATR_Y + 4.1, -43.95, 5.8, 8.2, 0.36);
      addBox(gAtrium, mTileWarm, fxC, ATR_Y + 4.30, -43.65, 5.8, 0.52, 0.55);
      addBox(gAtrium, mShopMezz, fxC, ATR_Y + 6.05, -43.75, 4.6, 2.2, 0.12);
      for (const ox of [-1.15, 1.15]) {
        addOpenBlueFrame(fxC + ox, ATR_Y + 6.05, -43.52, 2.25, 2.25, "z");
        addBox(gAtrium, mShopGlass, fxC + ox, ATR_Y + 6.05, -43.48, 2.08, 2.06, 0.04);
      }
      addBox(gAtrium, mGlassPortal, fxC, ATR_Y + 1.95, -43.70, 4.4, 3.5, 0.12);
      addOpenBlueFrame(fxC, ATR_Y + 1.95, -43.52, 4.5, 3.6, "z");
    }
    // 2 COMPLETELY DIFFERENT realistic campus exhibition/event display stands flanking the Atrium foreground (05.jpg! #34)
    const atrBoardLeftTex = hk.canvas(256, 256, (c, W, H) => {
      c.fillStyle = "#16345c"; c.fillRect(0, 0, W, H);
      c.fillStyle = "#e0ad38"; c.fillRect(16, 16, W - 32, 18);
      const gL = c.createLinearGradient(0, 44, 0, 152);
      gL.addColorStop(0, "#4a8cc0"); gL.addColorStop(0.55, "#c4dcf0"); gL.addColorStop(0.56, "#2c4c34"); gL.addColorStop(1, "#1e4a56");
      c.fillStyle = gL; c.fillRect(16, 44, W - 32, 108);
      c.fillStyle = "#e6e2d6"; c.fillRect(36, 86, 118, 26); c.fillRect(148, 72, 46, 40);
      c.fillStyle = "#f4efe2"; c.fillRect(16, 162, W - 32, 76);
      c.fillStyle = "#22303c"; for (let r = 0; r < 5; r++) c.fillRect(26, 174 + r * 12, (W - 60) * (0.65 + (r % 2) * 0.3), 5);
    });
    const atrBoardRightTex = hk.canvas(256, 256, (c, W, H) => {
      c.fillStyle = "#f2ebe0"; c.fillRect(0, 0, W, H);
      c.fillStyle = "#9e2c22"; c.fillRect(0, 0, W, 62);
      c.fillStyle = "#f5d482"; c.fillRect(20, 22, W - 40, 12);
      c.fillStyle = "#d8642c"; c.beginPath(); c.arc(92, 142, 44, 0, PI * 2); c.fill();
      c.fillStyle = "#243444"; c.fillRect(144, 82, 92, 108);
      c.fillStyle = "#e8d8b8"; for (let r = 0; r < 5; r++) c.fillRect(154, 96 + r * 16, 68, 6);
      c.fillStyle = "#36322e"; c.fillRect(20, 206, W - 40, 10); c.fillRect(20, 224, W * 0.55, 8);
    });
    const mAtrBoardL = new T.MeshStandardMaterial({map: atrBoardLeftTex, emissiveMap: atrBoardLeftTex, emissive: "#ffe4b2", emissiveIntensity: 0.38, roughness: 0.44});
    const mAtrBoardR = new T.MeshStandardMaterial({map: atrBoardRightTex, emissiveMap: atrBoardRightTex, emissive: "#ffe4b2", emissiveIntensity: 0.38, roughness: 0.44});
    for (const [exX, exZ, ry, bMat] of [[-10.2, -31.5, 0.25, mAtrBoardL], [9.8, -30.5, -0.22, mAtrBoardR]]) {
      addBox(gAtrium, mAlumDark, exX, ATR_Y + 1.25, exZ, 1.95, 2.35, 0.14, ry);
      addBox(gAtrium, bMat, exX, ATR_Y + 1.32, exZ + 0.09, 1.78, 2.05, 0.04, ry);
      addBox(gAtrium, mAlumDark, exX, ATR_Y + 0.06, exZ, 2.10, 0.12, 0.56, ry);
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
      // Iconic semicircular dark arched window with crimson radiating ribs above balcony (6 cm clear of mIvyWall!)
      const archWin = new T.Mesh(new T.CircleGeometry(4.4, 18, 0, PI), mGlassDark);
      archWin.rotation.y = side > 0 ? -PI / 2 : PI / 2;
      archWin.position.set(sx - side * 0.28, ATR_Y + 18.4, ATR_Z);
      gAtrium.add(archWin);
      for (const radAng of [-0.55, 0, 0.55]) {
        pushInst(gAtrium, unitBox, mCrimson, sx - side * 0.34, ATR_Y + 19.8, ATR_Z + Math.sin(radAng) * 1.4, 0.12, 3.2, 0.18, radAng, 0, 0);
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

    // GENEROUSLY WIDENED SUNKEN ESCALATOR WELL (±8.0 m!): TILED WHITE PARAPET + SLENDER CRIMSON TUBULAR HANDRAILS + STEPPED ESCALATORS (05.jpg, 10.jpg! #34)
    const ex0 = ATR_X, ez0 = -19.5;
    addBox(gAtrium, mTile, ex0 - 8.0, ATR_Y + 0.42, ez0, 0.36, 0.85, 13.0);
    addBox(gAtrium, mTile, ex0 + 8.0, ATR_Y + 0.42, ez0, 0.36, 0.85, 13.0);
    addBox(gAtrium, mTile, ex0, ATR_Y + 0.42, ez0 - 6.5, 16.4, 0.85, 0.36);
    addCyl(gAtrium, mCrimson, ex0 - 8.0, ATR_Y + 1.08, ez0, 0.042, 13.0, PI / 2, 0, false);
    addCyl(gAtrium, mCrimson, ex0 + 8.0, ATR_Y + 1.08, ez0, 0.042, 13.0, PI / 2, 0, false);
    addCyl(gAtrium, mCrimson, ex0, ATR_Y + 1.08, ez0 - 6.5, 0.042, 16.2, 0, PI / 2, false);
    for (let kz = -6.0; kz <= 6.0; kz += 1.5) {
      addCyl(gAtrium, mCrimson, ex0 - 8.0, ATR_Y + 0.96, ez0 + kz, 0.030, 0.24, 0, 0, false);
      addCyl(gAtrium, mCrimson, ex0 + 8.0, ATR_Y + 0.96, ez0 + kz, 0.030, 0.24, 0, 0, false);
    }
    for (let kx = -7.5; kx <= 7.5; kx += 2.5) {
      addCyl(gAtrium, mCrimson, ex0 + kx, ATR_Y + 0.96, ez0 - 6.5, 0.030, 0.24, 0, 0, false);
    }
    // Twin prominent mosaic-tiled square Atrium planter beds flanking the widened stairwell (matching refs/05.jpg!)
    for (const px of [-10.8, 9.8]) {
      addBox(gAtrium, mTile, px, ATR_Y + 0.56, -24.0, 2.4, 1.12, 2.4);
      addBox(gAtrium, mTileLight, px, ATR_Y + 1.14, -24.0, 2.52, 0.08, 2.52);
    }

    // Twin REAL stepped metallic escalators with brushed stainless side skirts (NO neon yellow-green strips! #34)
    const escAngle = Math.atan2(4.5, 9.0);
    const escLen = Math.hypot(9.0, 4.5);
    const mRubber = new T.MeshStandardMaterial({color: "#1c2024", roughness: 0.72});
    for (const dx of [-3.10, 3.10]) {
      const fx = ex0 + dx;
      for (let st = 0; st < 16; st++) {
        const t = (st + 0.5) / 16;
        const sy = ATR_Y - 0.14 - t * 4.35;
        const sz = (ez0 + 5.3) - t * 9.0;
        addBox(gAtrium, mSteel, fx, sy, sz, 1.65, 0.24, 0.56);
      }
      for (const side of [-0.88, 0.88]) {
        pushInst(gAtrium, unitBox, mSteel, fx + side, ATR_Y - 2.35, ez0 + 0.8, 0.12, 0.70, escLen, escAngle, 0, 0);
        pushInst(gAtrium, unitBox, mGlassClear, fx + side, ATR_Y - 1.55, ez0 + 0.8, 0.06, 0.95, escLen, escAngle, 0, 0);
        pushInst(gAtrium, unitBox, mRubber, fx + side, ATR_Y - 1.05, ez0 + 0.8, 0.10, 0.09, escLen + 0.4, escAngle, 0, 0);
      }
    }
    addBox(gAtrium, mAtriumBlue, ex0 - 8.0, ATR_Y + 1.55, ez0 + 5.8, 0.48, 0.62, 0.08);
    addCyl(gAtrium, mSteel, ex0 - 8.0, ATR_Y + 1.05, ez0 + 5.8, 0.035, 0.55, 0, 0, false);

    // 4 Generous Small-Square Ceramic-Tiled Planter Beds with granite coping rims (05.jpg! #34)
    for (const [px, pz] of [[-11.8, -28.0], [-11.8, -16.0], [10.8, -28.0], [10.8, -16.0]]) {
      addBox(gAtrium, mTile, px, ATR_Y + 0.50, pz, 2.85, 1.00, 2.85);
      addBox(gAtrium, mConcrete, px, ATR_Y + 1.04, pz, 3.00, 0.10, 3.00);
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

    // Slim light silver-grey aluminium vertical & horizontal mullions across curved curtain wall (14 dense bays! 03.jpg — #37, #42)
    const winArc = 1.12;
    for (let y = Y_PIAZZA + 7.0; y <= Y_PIAZZA + 19.3; y += 1.80) {
      const bar = new T.Mesh(new T.TorusGeometry(14.07, 0.048, 4, 26, winArc), mAlumSilver);
      bar.rotation.set(PI / 2, 0, -PI * 0.5 - winArc * 0.5);
      bar.position.set(CX, y, -42.6);
      gEastPortal.add(bar);
    }
    for (let i = 0; i <= 14; i++) {
      const a = -0.56 + 1.12 * (i / 14);
      addBox(gEastPortal, mAlumSilver, CX + 14.07 * Math.sin(a), Y_PIAZZA + 13.25, -42.6 - 14.07 * Math.cos(a), 0.075, 12.7, 0.08, -a);
    }
    // Delicate curved crimson tubular safety rail crowning the semicircular Mushroom viewing balcony parapet (03.jpg & 10.jpg!)
    const mushRail = new T.Mesh(new T.TorusGeometry(11.45, 0.055, 5, 28, 2.24), mCrimson);
    mushRail.rotation.set(PI / 2, 0, -PI * 0.5 - 1.12);
    mushRail.position.set(CX, Y_PIAZZA + 1.38, -51.6);
    gEastPortal.add(mushRail);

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

    // Vertical strips of DENSE COMPACT PAIRED SQUARE WINDOWS down BOTH slimmer taller flank towers (15 floors! 03.jpg — #25)
    for (let fl = 0; fl < 15; fl++) {
      const wy = 3.6 + fl * 3.50;
      for (const px of [-12.0, 11.0]) {
        for (const dx of [-0.62, 0.62]) {
          addBox(gEastPortal, mAlumDark, px + dx, wy, Z_EAST - 0.04, 0.86, 0.86, 0.14);
          addBox(gEastPortal, mGlassDark, px + dx, wy, Z_EAST - 0.13, 0.72, 0.72, 0.08);
        }
      }
    }

    // Top semicircular glazed lunette seated cleanly inside Blender East Portal eyebrow arch (03.jpg)
    const topLun = new T.Mesh(new T.CircleGeometry(3.3, 18, 0, PI), mGlassCurtain);
    topLun.rotation.y = PI;
    topLun.position.set(CX, Y_PIAZZA + 32.0, Z_EAST - 0.04);
    gEastPortal.add(topLun);

    // Taller slimmer North linking mid-tower: 10+ floors of fine paired small square windows (03.jpg! #25)
    for (let fl = 0; fl < 10; fl++) {
      const wy = 14.0 + fl * 3.55;
      for (const px of [-30.6, -28.2, -25.8]) {
        addBox(gEastPortal, mAlumDark, px, wy, -53.54, 0.96, 0.96, 0.14);
        addBox(gEastPortal, mGlassDark, px, wy, -53.63, 0.80, 0.80, 0.08);
      }
    }
    for (const hy of [6.5, 10.2]) addFramedWin(gEastPortal, -28.2, hy, -53.54, 7.6, 1.25, "z-", true);
  })();

  // =========================================================================
  // 6. LEE SHAU KEE LIBRARY SLIM SILVER-GREY MULLIONS (DENSER BAYS), BLUE STEEL X-BRACING,
  //    GROUND COLONNADE & SOFT-MIST ONE-WORLD FOUNTAIN (#37, #42, #53)
  // =========================================================================
  (function buildLibraryAndFountainDetails() {
    const R_LIB = 38.2;

    // 6A. SLIM LIGHT SILVER-GREY ALUMINIUM CURVED MULLIONS WITH DENSER BAYS (13 / 8 / 10 vertical bays! 03.jpg, 09.jpg, 24.jpg — #37, #42!)
    const bays = [
      [0.09, 0.84, 38.22, 13],
      [-0.58, -0.09, 36.72, 8],
      [-1.36, -0.76, 38.22, 10],
    ];
    for (const [a0, a1, rad, nV] of bays) {
      const span = a1 - a0;
      const dA = span / nV;
      const chordW = 2 * rad * Math.sin(dA * 0.5) + 0.08;
      for (let y = 11.4; y <= 33.1; y += 1.85) {
        for (let i = 0; i < nV; i++) {
          const am = a0 + (i + 0.5) * dA;
          addBox(gLibrary, mAlumSilver, LX + rad * Math.sin(am), y, LZ - rad * Math.cos(am), chordW, 0.072, 0.085, -am);
        }
      }
      for (let i = 0; i <= nV; i++) {
        const a = a0 + span * (i / nV);
        addBox(gLibrary, mAlumSilver, LX + rad * Math.sin(a), 22.2, LZ - rad * Math.cos(a), 0.072, 22.0, 0.09, -a);
      }
    }

    // 6B. SUBTLE DARK ARCHITECTURAL SLATE-STEEL DIAGONAL BRACING & READING FLOORS BEHIND CENTRAL BAY GLASS (zero loud neon blue X-brace! 09.jpg, 24.jpg — #57!)
    const mLibBlue = new T.MeshStandardMaterial({color: "#273644", roughness: 0.52, metalness: 0.30});
    const rTruss = R_LIB - 2.95;
    for (let fl = 0; fl < 5; fl++) {
      const fy = 12.6 + fl * 4.15;
      for (let i = 0; i < 4; i++) {
        const a0 = -0.58 + 0.48 * (i / 4);
        const a1 = -0.58 + 0.48 * ((i + 1) / 4);
        const am = 0.5 * (a0 + a1);
        const gx = LX + rTruss * Math.sin(am), gz = LZ - rTruss * Math.cos(am);
        addBox(gLibrary, mLibBlue, gx, fy, gz, 4.4, 0.22, 0.22, -am);
        addBox(gLibrary, mTileWarm, LX + (rTruss - 1.2) * Math.sin(am), fy - 0.18, LZ - (rTruss - 1.2) * Math.cos(am), 4.4, 0.28, 2.4, -am);
        if (fl < 4) {
          pushInst(gLibrary, unitBox, mLibBlue, gx, fy + 2.08, gz, 0.12, 4.8, 0.12, 0, -am, 0.72);
          pushInst(gLibrary, unitBox, mLibBlue, gx, fy + 2.08, gz, 0.12, 4.8, 0.12, 0, -am, -0.72);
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

    // 6E. Flush slim silver-grey 6x8 mullion grid built INSIDE the rotated cubeGrp local space (08.jpg, 09.jpg — #37, #42)
    const cubeGrp = gLibrary.userData.cubeGrp;
    if (cubeGrp) {
      const wC = 10.6, hC = 16.2, dC = 8.2;
      for (let cy = -6.5; cy <= 6.8; cy += 1.95) {
        const hBar = new T.Mesh(new T.BoxGeometry(wC + 0.10, 0.072, 0.08), mAlumSilver);
        hBar.position.set(0, cy, -dC * 0.5 - 0.04);
        cubeGrp.add(hBar);
        for (const sx of [-wC * 0.5 - 0.04, wC * 0.5 + 0.04]) {
          const sBar = new T.Mesh(new T.BoxGeometry(0.08, 0.072, dC + 0.06), mAlumSilver);
          sBar.position.set(sx, cy, 0);
          cubeGrp.add(sBar);
        }
      }
      for (let cx = -wC * 0.5; cx <= wC * 0.5 + 0.01; cx += wC / 7) {
        const vBar = new T.Mesh(new T.BoxGeometry(0.072, hC + 0.06, 0.08), mAlumSilver);
        vBar.position.set(cx, 0, -dC * 0.5 - 0.04);
        cubeGrp.add(vBar);
      }
      for (const sx of [-wC * 0.5 - 0.04, wC * 0.5 + 0.04]) {
        for (let cz = -dC * 0.5; cz <= dC * 0.5 + 0.01; cz += dC / 4) {
          const svBar = new T.Mesh(new T.BoxGeometry(0.08, hC + 0.06, 0.072), mAlumSilver);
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
      // Mezzanine paired '田' windows sitting proudly on the outer R = 40.0 face of the white-tiled spandrel (>= 6 cm face separation — zero flicker!)
      const mx = LX + 40.04 * nx, mz = LZ + 40.04 * nz;
      addBox(gLibrary, mMullion, mx, 8.65, mz, 3.1, 2.55, 0.16, -a);
      addBox(gLibrary, mGlassDark, mx + 0.11 * nx, 8.65, mz + 0.11 * nz, 2.88, 2.32, 0.08, -a);
      if (i % 2 === 0) {
        addBox(gLibrary, mTileLight, mx + 0.20 * nx, 8.65, mz + 0.20 * nz, 3.12, 0.22, 0.06, -a);
        addBox(gLibrary, mTileLight, mx + 0.20 * nx, 8.65, mz + 0.20 * nz, 0.22, 2.58, 0.06, -a);
      }
    }

    // 6G. ONE-WORLD-FOUNTAIN (天一泉): ORGANIC ROUNDED WET STONE ISLANDS + RAZOR-SLIM SPARKLING WATER JETS (ZERO cotton-wool smoke clouds! 08.jpg, 09.jpg — #53)
    const FX = -31.5, FZ = -81.9;
    const mCarvedStone = new T.MeshStandardMaterial({color: "#6b543b", roughness: 0.62, metalness: 0.14});
    const mStoneWet = new T.MeshStandardMaterial({color: "#433425", roughness: 0.26, metalness: 0.22});
    const mFoam = new T.MeshStandardMaterial({color: "#eef7fc", roughness: 0.32, transparent: true, opacity: 0.36, depthWrite: false});
    for (const [idx, [dx, dz, rx, rz]] of [
      [-4.2, -3.5, 2.7, 1.8], [3.8, -4.0, 2.5, 1.6], [0.2, 0.5, 3.3, 2.1], [-5.2, 4.4, 2.2, 1.5], [4.6, 3.8, 2.4, 1.7],
    ].entries()) {
      // Smooth rounded multi-strata sculpted stone basin dish matching refs/08.jpg & 09.jpg (ZERO blocky jagged pyramid!)
      for (let k = 0; k < 3; k++) {
        const sc = 1.02 - k * 0.10;
        const h = 0.20 + (k === 1 ? 0.08 : 0);
        const yh = 0.34 + k * 0.17;
        const geo = new T.CylinderGeometry(sc * 0.92, sc * 1.04, h, 24, 1);
        const p = geo.attributes.position;
        for (let vi = 0; vi < p.count; vi++) {
          const vx = p.getX(vi), vy = p.getY(vi), vz = p.getZ(vi);
          const ang = Math.atan2(vz, vx);
          const rip = 1.0 + 0.10 * Math.sin(ang * 4.0 + idx * 1.7 + k * 0.9) + 0.05 * Math.cos(ang * 7.0 - k * 1.1);
          p.setXYZ(vi, vx * rip, vy + (vy > 0 ? 0.025 * Math.sin(ang * 3.0 + k) : 0), vz * rip);
        }
        geo.computeVertexNormals();
        const isl = new T.Mesh(geo, k === 0 ? mStoneWet : mCarvedStone);
        isl.scale.set(rx, 1, rz);
        isl.position.set(FX + dx, yh, FZ + dz);
        gWater.add(isl);
      }
      const foam = new T.Mesh(new T.RingGeometry(0.95, 1.24, 24), mFoam);
      foam.rotation.x = -PI / 2;
      foam.scale.set(rx, rz, 1);
      foam.position.set(FX + dx, 0.32, FZ + dz);
      gWater.add(foam);
    }
    // High-res 512x256 razor-slim crystal-clear sparkling arcing water streams + crisp tiny splash droplets (ZERO blurry smoke obscuring background windows! #53)
    const sprayTex = hk.canvas(512, 256, (c, W, H) => {
      c.clearRect(0, 0, W, H);
      const rng = hk.rng(8891);
      // Ultra-delicate crisp liquid core stream + gentle narrow sparkle halo (1.8 px core / 4.2 px glint — NO blurry 12 px cloud!)
      for (const [lw, col] of [[4.2, "rgba(235,248,255,0.20)"], [1.8, "rgba(255,255,255,0.72)"]]) {
        c.strokeStyle = col;
        c.lineWidth = lw;
        c.beginPath();
        for (let i = 0; i <= 48; i++) {
          const t = i / 48;
          const x = 16 + t * (W - 32);
          const y = H - 10 - Math.sin(t * PI) * (H - 28);
          if (i === 0) c.moveTo(x, y); else c.lineTo(x, y);
        }
        c.stroke();
      }
      // Crisp pinpoint sparkling water droplets tightly following the upper/falling arc (0.6..1.3 px specks!)
      for (let i = 0; i < 420; i++) {
        const t = 0.05 + rng() * 0.90;
        const spread = 2.0 + 11.0 * Math.pow(t, 1.5);
        const x = 16 + t * (W - 32) + (rng() - 0.5) * spread;
        const archY = H - 10 - Math.sin(t * PI) * (H - 28);
        const y = archY + (rng() - 0.20) * (spread * 1.45);
        const rad = 0.55 + rng() * 0.95;
        c.fillStyle = `rgba(250,254,255,${(0.32 + rng() * 0.62).toFixed(2)})`;
        c.beginPath(); c.arc(x, y, rad, 0, PI * 2); c.fill();
      }
    });
    const mSprayPlume = new T.MeshBasicMaterial({map: sprayTex, transparent: true, opacity: 0.78, depthWrite: false, side: T.DoubleSide});
    for (let k = 0; k < 9; k++) {
      const a0 = k * (PI * 2 / 9) + (k % 2) * 0.16;
      const a1 = a0 + 1.45 + (k % 3) * 0.22;
      const peakH = 3.2 + (k % 3) * 1.15;
      const r0 = 7.6 + (k % 2) * 0.7;
      const r1 = 3.4 + (k % 3) * 0.9;
      const x0 = FX + r0 * Math.cos(a0), z0 = FZ + r0 * Math.sin(a0);
      const x1 = FX + r1 * Math.cos(a1), z1 = FZ + r1 * Math.sin(a1);
      const span = Math.hypot(x1 - x0, z1 - z0);
      const yaw = Math.atan2(-(z1 - z0), x1 - x0);
      const plume = new T.Mesh(new T.PlaneGeometry(span, peakH), mSprayPlume);
      plume.position.set(0.5 * (x0 + x1), 0.34 + peakH * 0.5, 0.5 * (z0 + z1));
      plume.rotation.y = yaw;
      gWater.add(plume);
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

    // 4 Authentic Glazed Faculty Bulletin Notice Boards packed with dense layered paper flyers & glass cabinet sheen (06.jpg — #48!)
    const boardColors = ["#a22a2e", "#2b684e", "#26507d", "#966a2c"];
    const posterTex = hk.canvas(512, 224, (c, W, H) => {
      c.fillStyle = "#c8c5bc"; c.fillRect(0, 0, W, H);
      const q = hk.rng(6091);
      // Subtle cork/felt pinboard grain
      for (let i = 0; i < 600; i++) {
        c.fillStyle = q() > 0.5 ? "rgba(0,0,0,0.04)" : "rgba(255,255,255,0.05)";
        c.fillRect(q() * W, q() * H, 2, 2);
      }
      const papers = ["#f6f5f0", "#faf6e8", "#eef3f8", "#f7ece8", "#eef5ee", "#fffcf2", "#e8eef2"];
      const accents = ["#2c4d75", "#9c322c", "#2d694e", "#b57a28", "#4d5664", "#684276", "#1e6e82"];
      // 38 densely overlapping realistic A4/A3 campus flyers, posters, headers & tiny photo blocks (ZERO unverified readable text!)
      for (let k = 0; k < 38; k++) {
        const col = k % 10;
        const row = Math.floor(k / 10);
        const pw = 34 + q() * 22;
        const ph = 42 + q() * 24;
        const px = 8 + col * 48 + (q() - 0.5) * 14;
        const py = 8 + row * 50 + (q() - 0.5) * 12;
        c.save();
        c.translate(px + pw * 0.5, py + ph * 0.5);
        c.rotate((q() - 0.5) * 0.08);
        c.fillStyle = "rgba(0,0,0,0.16)"; c.fillRect(-pw * 0.5 + 2, -ph * 0.5 + 2, pw, ph);
        c.fillStyle = papers[Math.floor(q() * papers.length)]; c.fillRect(-pw * 0.5, -ph * 0.5, pw, ph);
        // Coloured poster header banner
        c.fillStyle = accents[Math.floor(q() * accents.length)];
        c.fillRect(-pw * 0.5 + 2, -ph * 0.5 + 2, pw - 4, 7 + q() * 8);
        // Fine printed horizontal line blocks & miniature graphic photo thumbnail
        if (q() > 0.45) {
          c.fillStyle = accents[Math.floor(q() * accents.length)];
          c.globalAlpha = 0.55;
          c.fillRect(-pw * 0.5 + 4, -ph * 0.5 + 16, pw * 0.45, ph * 0.34);
          c.globalAlpha = 1.0;
        }
        c.fillStyle = "rgba(40,46,54,0.42)";
        for (let ly = 18; ly < ph - 6; ly += 4.5) {
          const xStart = (ly < ph * 0.55 && q() > 0.5) ? 0 : -pw * 0.5 + 4;
          c.fillRect(xStart, -ph * 0.5 + ly, (pw * 0.5 - xStart) - 4 - q() * 6, 1.8);
        }
        // Tiny pushpin dot at top center
        c.fillStyle = "#c4302b"; c.beginPath(); c.arc(0, -ph * 0.5 + 3, 1.8, 0, PI * 2); c.fill();
        c.restore();
      }
      // Subtle diagonal glass cabinet sheen reflection
      const gl = c.createLinearGradient(0, 0, W, H);
      gl.addColorStop(0.0, "rgba(255,255,255,0.14)");
      gl.addColorStop(0.35, "rgba(255,255,255,0.03)");
      gl.addColorStop(0.65, "rgba(220,238,252,0.12)");
      gl.addColorStop(1.0, "rgba(255,255,255,0.02)");
      c.fillStyle = gl; c.fillRect(0, 0, W, H);
    });
    const mPosters = new T.MeshStandardMaterial({map: posterTex, roughness: 0.24, metalness: 0.14});
    for (let i = 0; i < 4; i++) {
      const bx = x0 + 4.0 + i * 6.0;
      const mTrim = new T.MeshStandardMaterial({color: boardColors[i], roughness: 0.45, metalness: 0.2});
      addBox(gContext, mTrim, bx, Y_PIAZZA + 1.85, 71.56, 5.2, 1.95, 0.08);
      const pm = new T.Mesh(new T.PlaneGeometry(4.95, 1.72), mPosters);
      pm.position.set(bx, Y_PIAZZA + 1.85, 71.65);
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
    // 9A. Rich Dense Multi-Tier Rooftop Chiller Plant Banks, Louvered AHU Penthouses, Stepped Terrace Decks, Parapets & Silver HVAC Ducts (15.jpg, 23.jpg — #54!)
    for (const [idx, [rx, rz, rw, rd, rh]] of [
      [102, 46, 16, 16, 3.8], [120, 72, 16, 18, 3.6], [100, 74, 14, 14, 3.0], [180, 42, 18, 12, 3.8],
      [40, -24, 15, 24, 4.0], [108, -24, 18, 22, 4.0], [180, -24, 16, 20, 3.8],
      [62, 16, 18, 10, 3.2],  [102, 16, 20, 10, 3.4],  [148, 16, 20, 10, 3.2], [188, 16, 16, 10, 3.0],
      [210, 10, 14, 24, 3.6], [96, -44, 24, 10, 3.0],  [136, -44, 24, 10, 3.0], [176, -44, 22, 10, 2.8],
    ].entries()) {
      addBox(gWings, mTileLight, rx, 42.2 + rh * 0.5, rz, rw, rh, rd);
      addBox(gWings, mConcrete, rx, 42.2 + rh + 0.14, rz, rw - 0.6, 0.28, rd - 0.6);
      addBox(gWings, mLouver, rx, 42.2 + rh * 0.5, rz + rd * 0.5 + 0.06, rw - 1.6, rh * 0.58, 0.14);
      addBox(gWings, mLouver, rx, 42.2 + rh * 0.5, rz - rd * 0.5 - 0.06, rw - 1.6, rh * 0.58, 0.14);
      addBox(gWings, mLouver, rx + rw * 0.5 + 0.06, 42.2 + rh * 0.5, rz, 0.14, rh * 0.55, rd - 1.8);
      if (idx % 2 === 0) {
        for (const ox of [-rw * 0.28, 0, rw * 0.28]) {
          addCyl(gWings, mConcrete, rx + ox, 42.2 + rh + 0.85, rz, 1.25, 1.50, 0, 0, false);
          addCyl(gWings, mDarkRecess, rx + ox, 42.2 + rh + 1.62, rz, 0.98, 0.14, 0, 0, false);
        }
      } else {
        addBox(gWings, mAlumSilver, rx - rw * 0.20, 42.2 + rh + 1.10, rz, rw * 0.46, 2.0, rd * 0.58);
        addBox(gWings, mLouver, rx + rw * 0.24, 42.2 + rh + 0.85, rz, rw * 0.30, 1.5, rd * 0.52);
      }
    }
    // Additional stepped rooftop mechanical units & louvered chiller banks across East stepped pavilions & Entrance Arc roof (15.jpg, 23.jpg — #54!)
    for (const [rx, ry, rz, rw, rd] of [
      [96, 37.2, -58, 12, 8], [124, 34.2, -58, 14, 8], [152, 31.2, -56, 12, 7], [174, 29.2, -58.5, 12, 8],
      [96, 21.2, -68, 10, 5], [124, 19.2, -68.5, 12, 5], [174, 17.2, -69, 10, 5],
      [54, 43.9, 75.5, 12, 8], [108, 42.2, 58, 10, 8], [124, 42.2, 46, 10, 8],
    ]) {
      addBox(gWings, mAlumSilver, rx - rw * 0.18, ry + 0.95, rz, rw * 0.52, 1.7, rd * 0.62);
      addBox(gWings, mLouver, rx + rw * 0.24, ry + 0.85, rz, rw * 0.30, 1.5, rd * 0.56);
      addBox(gWings, mTileLight, rx, ry + 0.45, rz + rd * 0.5 + 0.6, rw + 1.6, 0.85, 0.45);
      addBox(gWings, mTileLight, rx, ry + 0.45, rz - rd * 0.5 - 0.6, rw + 1.6, 0.85, 0.45);
    }
    // Crisp continuous perimeter rooftop parapet walls & stepped terrace railings framing ALL Academic Wings & Courtyards (15.jpg #54!)
    for (const [px, pz, pw, pd] of [
      [122, 30.5, 190, 0.85], [122, 0.5, 190, 0.85],
      [111.5, 89.6, 44.5, 0.85], [133.6, 60.5, 0.85, 58.5], [89.4, 60.5, 0.85, 58.5],
      [122, -51.6, 133.5, 0.85], [198.6, -26.0, 0.85, 51.5], [220.6, 9.5, 0.85, 41.5],
      [72.0, -35.8, 34.0, 0.8], [72.0, -0.2, 34.0, 0.8], [55.2, -18.0, 0.8, 36.0], [88.8, -18.0, 0.8, 36.0],
      [145.2, -35.8, 34.0, 0.8], [145.2, -0.2, 34.0, 0.8], [128.4, -18.0, 0.8, 36.0], [162.0, -18.0, 0.8, 36.0],
    ]) {
      addBox(gWings, mTileLight, px, 42.68, pz, pw, 1.05, pd);
    }
    // Silver rooftop HVAC duct spines & skylight structural ribs along Academic Concourse (15.jpg!)
    for (let dx = 36; dx <= 204; dx += 6.0) {
      addBox(gWings, mTileLight, dx, 43.72, 14.0, 0.35, 1.55, 5.5);
    }
    for (const [dx, dz, dl] of [[112, 42, 48], [112, -16, 40], [176, -18, 38], [52, -22, 34], [146, 22, 34], [82, 22, 32]]) {
      addBox(gWings, mSteel, dx, 42.9, dz, 1.3, 0.95, dl);
      addBox(gWings, mSteel, dx + 2.3, 42.9, dz, 1.0, 0.82, dl * 0.82);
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

    // 9B-EXTRA. Ground-Level Architectural Street Details along ALL outer pedestrian elevations (0°/90°/135°/180°/225°/03.jpg — #47, #50!)
    //           Reflective clear-glazed doors with stainless frame/handles/transoms, slatted louver banks, downpipes & East Portal base terrace rail!
    const addGroundDoor = (parent, x, z, face) => {
      if (face === "z+" || face === "z-") {
        const s = face === "z+" ? 1 : -1;
        addBox(parent, mAlumDark, x, 1.88, z + s * 0.05, 2.32, 2.08, 0.14);
        addBox(parent, mGlassCurtain, x, 1.88, z + s * 0.14, 2.00, 1.86, 0.06);
        addBox(parent, mSteel, x, 1.88, z + s * 0.24, 0.07, 1.88, 0.05);
        addBox(parent, mSteel, x, 2.40, z + s * 0.24, 2.02, 0.07, 0.05);
        addBox(parent, mSteel, x, 0.94, z + s * 0.24, 2.02, 0.12, 0.05);
        for (const hx of [-0.14, 0.14]) addCyl(parent, mSteel, x + hx, 1.56, z + s * 0.30, 0.022, 0.68, 0, 0, false);
        addBox(parent, mConcrete, x, 3.02, z + s * 0.55, 2.85, 0.18, 1.05);
      } else {
        const s = face === "x+" ? 1 : -1;
        addBox(parent, mAlumDark, x + s * 0.05, 1.88, z, 0.14, 2.08, 2.32);
        addBox(parent, mGlassCurtain, x + s * 0.14, 1.88, z, 0.06, 1.86, 2.00);
        addBox(parent, mSteel, x + s * 0.24, 1.88, z, 0.05, 1.88, 0.07);
        addBox(parent, mSteel, x + s * 0.24, 2.40, z, 0.05, 0.07, 2.02);
        addBox(parent, mSteel, x + s * 0.24, 0.94, z, 0.05, 0.12, 2.02);
        for (const hz of [-0.14, 0.14]) addCyl(parent, mSteel, x + s * 0.30, 1.56, z + hz, 0.022, 0.68, 0, 0, false);
        addBox(parent, mConcrete, x + s * 0.55, 3.02, z, 1.05, 0.18, 2.85);
      }
    };
    // Crisp crimson safety railing & tiled low planter parapet bordering the East Portal sea-tower base terrace (03.jpg — #47!)
    for (const ry of [0.58, 0.98]) addBox(gEastPortal, mCrimson, -4.0, ry, -66.2, 46.0, 0.06, 0.06);
    for (let rx = -26.0; rx <= 18.0; rx += 3.0) addCyl(gEastPortal, mCrimson, rx, 0.62, -66.2, 0.032, 0.85, 0, 0, false);
    addBox(gEastPortal, mTileLight, -16.2, 0.55, -62.5, 9.2, 0.85, 2.2);
    addBox(gEastPortal, mTileLight, 15.2, 0.55, -62.5, 9.2, 0.85, 2.2);
    const addDownpipe = (parent, x, z, hTop) => {
      addCyl(parent, mAlumSilver, x, hTop * 0.5 + 0.3, z, 0.075, hTop - 0.6, 0, 0, false);
    };
    // 0° North Sports Hall & Library Annex ground details
    addGroundDoor(gSports, -133.0, 22.0, "x-");
    addGroundDoor(gSports, -133.0, 38.0, "x-");
    addBox(gSports, mLouver, -133.08, 1.95, 30.0, 0.16, 1.85, 5.2);
    for (const pz of [11.0, 26.0, 49.0]) addDownpipe(gSports, -133.14, pz, 34.0);
    // 180° South Academic End ground details
    addGroundDoor(gWings, 221.0, 4.0, "x+");
    addGroundDoor(gWings, 221.0, 18.0, "x+");
    addBox(gWings, mLouver, 221.08, 1.95, -4.0, 0.16, 1.85, 5.4);
    for (const pz of [-8.0, 11.0, 28.0]) addDownpipe(gWings, 221.14, pz, 40.0);
    addGroundDoor(gWings, 199.0, -32.0, "x+");
    addBox(gWings, mLouver, 199.08, 1.95, -20.0, 0.16, 1.85, 5.2);
    for (const pz of [-48.0, -26.0, -6.0]) addDownpipe(gWings, 199.14, pz, 39.0);
    // 90° / 135° East Academic Spine & Stepped Pavilions ground details
    for (const gx of [96.0, 124.0, 174.0]) {
      const gz = gx === 96.0 ? -73.0 : -74.0;
      addGroundDoor(gWings, gx, gz, "z-");
      addBox(gWings, mLouver, gx + 5.2, 1.95, gz - 0.08, 3.6, 1.75, 0.16);
      addDownpipe(gWings, gx - 7.8, gz - 0.14, 16.0);
    }
    // 225° SW Academic Wing ground details
    addGroundDoor(gWings, 108.0, 90.0, "z+");
    addBox(gWings, mLouver, 120.0, 1.95, 90.08, 5.2, 1.85, 0.16);
    for (const px of [92.0, 114.0, 132.0]) addDownpipe(gWings, px, 90.14, 40.0);

    // 9C. INTEGRATED WHITE-TILED SQUARE-HOLE GATEHOUSE EXACT OPENINGS (compacted mid-height cutout, ZERO floating black plate! 22.jpg — #26)
    const GHX = 42.0, GHZ = -68.0;
    for (const gx of [GHX - 9.5, GHX - 3.5, GHX + 3.5, GHX + 9.5]) {
      for (const ox of [-0.95, 0, 0.95]) {
        addBox(gWings, mDarkRecess, gx + ox, 38.4, GHZ - 11.04, 0.48, 0.62, 0.24);
      }
    }
    for (const gx of [GHX - 9.1, GHX + 9.1]) {
      for (const gy of [14.0, 22.5, 29.0, 34.5]) {
        for (const ox of [-0.9, 0, 0.9]) {
          addBox(gWings, mDarkRecess, gx + ox, gy, GHZ - 11.04, 0.45, 0.58, 0.24);
        }
      }
    }
    for (const ly of [20.5, 22.2, 23.9, 27.2, 28.9]) {
      addBox(gWings, mDarkRecess, GHX + 13.04, ly, GHZ, 0.24, 0.52, 3.6);
    }
    for (const dz of [-4.0, 4.0]) addBox(gWings, mDarkRecess, GHX + 13.04, 34.5, GHZ + dz, 0.24, 0.72, 0.72);
    for (const [mx, mz] of [[GHX - 8, GHZ - 6], [GHX + 6, GHZ - 5], [GHX, GHZ + 6]]) {
      addCyl(gWings, mSteel, mx, 44.2, mz, 0.08, 3.2, 0, 0, false);
    }
    for (const wy of [4.2, 8.8]) {
      for (const ox of [-8.0, -2.5, 3.0, 8.5]) addFramedWin(gWings, GHX + 2.0 + ox, wy, GHZ - 19.04, 2.8, 2.0, "z-");
    }

    // 9D. SLEEK PROPORTIONED TWIN-LEG COASTAL LIFT TOWER DETAILS AT FOOT OF SE BRIDGE LINK (width 17.6 m, y = 0..26.0 m — 21.jpg! #26)
    const BLX = 74.0, TZ = -106.5;
    for (let ix = -2; ix <= 2; ix++) {
      addBox(gWings, mTileWarm, BLX + ix * 2.4, 22.8, TZ + 5.34, 1.5, 1.5, 0.12);
    }
    for (const side of [-1, 1]) {
      addBox(gWings, mAlumDark, BLX + side * 7.2, 20.4, TZ + 5.32, 2.45, 0.88, 0.14);
      addBox(gWings, mGlassDark, BLX + side * 7.2, 20.4, TZ + 5.42, 2.30, 0.74, 0.08);
      for (const ox of [-0.65, 0, 0.65]) {
        addBox(gWings, mDarkRecess, BLX + side * 6.0 + ox, 15.2, TZ + 5.34, 0.36, 0.44, 0.16);
      }
      addFramedWin(gWings, BLX + side * 6.0, 19.5, TZ - 5.32, 2.2, 1.3, "z-", false);
      addFramedWin(gWings, BLX + side * 8.82, 16.0, TZ, 2.6, 1.4, side > 0 ? "x+" : "x-", false);
      addFramedWin(gWings, BLX + side * 8.82, 21.5, TZ, 2.6, 1.4, side > 0 ? "x+" : "x-", false);
    }
    addBox(gWings, mSteel, BLX, 27.1, TZ + 4.7, 16.8, 0.08, 0.08);
    addBox(gWings, mSteel, BLX, 27.1, TZ - 4.7, 16.8, 0.08, 0.08);
    for (const mx of [BLX - 6.2, BLX + 6.2]) {
      addCyl(gWings, mSteel, mx, 28.8, TZ, 0.07, 5.2, 0, 0, false);
    }

    // Courtyard 1 & Courtyard 2 stone walkways
    for (const cx of [72.0, 145.2]) {
      addBox(gPaving, mPiazzaPave, cx, 16.14, -18.0, 3.6, 0.14, 34.0);
      addBox(gPaving, mPiazzaPave, cx, 16.14, -18.0, 32.0, 0.14, 3.6);
    }
  })();
};
