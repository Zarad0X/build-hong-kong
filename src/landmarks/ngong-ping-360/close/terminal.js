/* Close-tier Ngong Ping Cable Car Terminal, Bi-Cable Ropeway, Tower 7 Steel Lattice Pylon,
 * Broad Light-Grey Granite Steps, Two Facing Rows of 4 Blessing Drums & 4-Step Stupa Square.
 * Round 2 photo-matched overhaul addressing Findings #0, #1, #2, #3, #4, #5, #6, #7, #8:
 * - Full lower white basement storey + full-width grey barrel-tile eaves + painted retaining wall (17.jpg)
 * - Stepped white west E&M annex with windows, louvres & stacks (02.jpg, 17.jpg)
 * - Recessed clear frameless double glass front doors, curved stainless handles, lit shop alcove & left corner round column (08.jpg)
 * - Steeper gable pitch + continuous white sloped concrete ticketing canopy & white square front column (03.jpg, 05.jpg)
 * - Pale straw-yellow open-slatted bamboo louver screens & deepened cantilevered steel roof with exposed trusses + pale grey-green fascia (03.jpg)
 * - Detailed Leitner bullwheel steel spoke frame + twin horizontal red hydraulic rams + pale corrugated ceiling + recessed floor track pit & curved yellow lines + stanchions (10.jpg)
 * - Two facing rows of 4 Blessing Drums lining Entry Avenue backed by carved light-grey granite balustrades (18.jpg, 04.jpg)
 * - Broad light-grey granite front steps with yellow strips & flanking lotus balustrades (05.jpg)
 * - Stupa Square 4 concentric curved light-grey granite steps + carved lotus balustrades (06.jpg, 19.jpg)
 */
window.buildNgongPing360Terminal = function buildNgongPing360Terminal(ctx) {
  const { T, hk, PI, TAU, groups, mats, helpers, geom, polys } = ctx;
  const { gTerminal, gCableway, gStupa } = groups;
  const { addBox, addCyl, addStrut, addPoly, pushInst, unitSphere } = helpers;
  const { Y_PLAZA, Y_TERM, CX_TERM, LANE_W, LANE_E, Z_PORTAL, Z_TOWER, Z_FAR_CABLE, ARM_Y, STUPA_X, STUPA_Z, STUPA_R, evalTrackY } = geom;

  const mSafetyYellow = new T.MeshStandardMaterial({
    color: "#e0b024", roughness: 0.72, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2,
  });

  // =========================================================================
  // 1. NGONG PING CABLE CAR TERMINAL (昂坪纜車站, OSM way/103947139)
  // =========================================================================
  const T_LEFT = -55.2, T_RIGHT = -31.0;
  const T_FRONT = 1.0, T_BACK = 53.6;
  const T_EAVE = Y_TERM + 11.4;
  const T_RIDGE = Y_TERM + 13.4;

  // 1a. Full Lower-Ground White Service Storey & Full-Width Ribbed Grey Tile Eave Skirt (02.jpg, 17.jpg! Findings #0, #25!)
  // Sunk -0.45 m below y=0 and overlapped seamlessly with West Annex lower wall (ZERO gap under NW corner!)
  addBox(gTerminal, mats.mWhitePlaster, CX_TERM, (Y_TERM - 0.45) * 0.5, T_FRONT + 4.4, 24.8, Y_TERM + 0.45, 8.8);
  addBox(gTerminal, mats.mGranitePale, CX_TERM, 0.04, T_FRONT + 0.05, 25.0, 0.72, 0.38);
  // Full-width protruding ribbed grey Chinese barrel-tile eave skirt right under departure platform!
  addBox(gTerminal, mats.mGreyTile, CX_TERM, Y_TERM - 0.16, T_FRONT - 0.95, 26.2, 0.28, 2.75, 0, -0.32, 0);
  addBox(gTerminal, mats.mTimberDark, CX_TERM, Y_TERM - 0.54, T_FRONT - 0.38, 25.8, 0.22, 1.85);
  {
    const gDrip = new T.PlaneGeometry(26.2, 0.28);
    const uv = gDrip.attributes.uv;
    for (let i = 0; i < uv.count; i++) uv.setX(i, uv.getX(i) * 16);
    const mD = new T.Mesh(gDrip, mats.mGreyDrip);
    mD.position.set(CX_TERM, Y_TERM - 0.62, T_FRONT - 2.25);
    mD.rotation.y = PI;
    gTerminal.add(mD);
  }
  // 4 recessed square dark-wood 4-pane basement windows + dark recessed service door + white condenser (17.jpg!)
  addBox(gTerminal, mats.mTimberDark, CX_TERM + 7.2, 1.38, T_FRONT + 0.02, 1.75, 2.72, 0.22);
  addBox(gTerminal, mats.mSteelDark, CX_TERM + 7.2, 1.38, T_FRONT + 0.12, 1.48, 2.52, 0.14);
  for (const wx of [CX_TERM + 9.8, CX_TERM + 3.0, CX_TERM - 2.4, CX_TERM - 7.8]) {
    addBox(gTerminal, mats.mTimberDark, wx, Y_TERM * 0.58, T_FRONT + 0.02, 1.42, 1.28, 0.22);
    addBox(gTerminal, mats.mShopInterior, wx, Y_TERM * 0.58, T_FRONT + 0.10, 1.20, 1.08, 0.06);
    addBox(gTerminal, mats.mGlassShop, wx, Y_TERM * 0.58, T_FRONT + 0.05, 1.20, 1.08, 0.04);
    addBox(gTerminal, mats.mTimberDark, wx, Y_TERM * 0.58, T_FRONT - 0.02, 0.07, 1.18, 0.08);
    addBox(gTerminal, mats.mTimberDark, wx, Y_TERM * 0.58, T_FRONT - 0.02, 1.28, 0.07, 0.08);
  }
  addBox(gTerminal, mats.mCreamWall, CX_TERM - 10.6, 1.05, T_FRONT - 0.45, 1.55, 2.05, 1.05);
  addBox(gTerminal, mats.mSteelDark, CX_TERM - 10.6, 1.35, T_FRONT - 0.99, 1.15, 0.95, 0.04);

  // Curved / Stepped Painted Retaining Wall flanking East side of concrete turning court (17.jpg! Finding #0!)
  {
    const rwPts = [[-30.5, 0.4], [-28.0, -4.4], [-22.5, -5.8], [-15.2, -5.0]];
    for (let i = 0; i < rwPts.length - 1; i++) {
      const a = rwPts[i], b = rwPts[i + 1];
      const dx = b[0] - a[0], dz = b[1] - a[1], len = Math.hypot(dx, dz);
      const ry = -Math.atan2(dz, dx);
      const mx = (a[0] + b[0]) * 0.5, mz = (a[1] + b[1]) * 0.5;
      addBox(gTerminal, mats.mWhitePlaster, mx, Y_TERM * 0.52, mz, len + 0.3, Y_TERM + 0.25, 0.48, ry);
      addBox(gTerminal, mats.mGranitePale, mx, Y_TERM + 0.16, mz, len + 0.4, 0.18, 0.62, ry);
      // Colorful Lantau skyline & cable-car mural mounted on north face of retaining wall (17.jpg!)
      const nx = dz / len, nz = -dx / len; // points toward -Z (north turning court!)
      const mM = new T.Mesh(new T.PlaneGeometry(len - 0.1, Y_TERM * 0.78), mats.mTermMural);
      mM.position.set(mx + nx * 0.28, Y_TERM * 0.46, mz + nz * 0.28);
      mM.rotation.y = Math.atan2(nx, nz);
      gTerminal.add(mM);
    }
  }

  // 1b. Main Cable Car Boarding Platform Deck, Recessed Track Pit & Curved Yellow Safety Lines (10.jpg, 17.jpg! Finding #5!)
  addBox(gTerminal, mats.mConcreteDeck, CX_TERM, Y_TERM + 0.35, (T_FRONT + T_BACK - 0.12) * 0.5, 24.4, 0.70, T_BACK - T_FRONT - 0.12);
  // Dark recessed U-shaped cabin boarding pit curving around central bullwheel column (10.jpg!)
  addBox(gTerminal, mats.mGraniteDark, LANE_W, Y_TERM + 0.705, 10.6, 2.7, 0.02, 18.6);
  addBox(gTerminal, mats.mGraniteDark, LANE_E, Y_TERM + 0.705, 10.6, 2.7, 0.02, 18.6);
  addCyl(gTerminal, mats.mGraniteDark, CX_TERM, Y_TERM + 0.708, 19.5, 5.2, 0.02, 0, 0, true);
  addCyl(gTerminal, mats.mConcreteDeck, CX_TERM, Y_TERM + 0.714, 19.5, 2.55, 0.02, 0, 0, true);
  // Curved yellow safety arc band + straight boarding-line curbs + stainless stanchion barrier posts (10.jpg!)
  for (const lx of [LANE_W - 1.45, LANE_W + 1.45, LANE_E - 1.45, LANE_E + 1.45]) {
    addBox(gTerminal, mSafetyYellow, lx, Y_TERM + 0.72, 10.4, 0.16, 0.025, 18.2);
  }
  for (let k = 0; k < 14; k++) {
    const a = -PI * 0.05 + (k / 13) * PI * 1.1;
    const rx = CX_TERM + Math.cos(a) * 5.35, rz = 19.5 + Math.sin(a) * 5.35;
    addBox(gTerminal, mSafetyYellow, rx, Y_TERM + 0.722, rz, 0.22, 0.025, 0.65, -a);
    if (k % 2 === 0 && k < 12) {
      const px = CX_TERM + Math.cos(a) * 6.35, pz = 19.5 + Math.sin(a) * 6.35;
      addCyl(gTerminal, mats.mSteelGalv, px, Y_TERM + 1.18, pz, 0.032, 0.96, 0, 0, false);
      addCyl(gTerminal, mats.mSteelDark, px, Y_TERM + 0.74, pz, 0.14, 0.06, 0, 0, false);
    }
  }
  // Straight boarding stanchion line along inner platform edge (10.jpg!)
  for (let pz = 4.5; pz <= 17.5; pz += 2.6) {
    addCyl(gTerminal, mats.mSteelGalv, LANE_E + 2.25, Y_TERM + 1.18, pz, 0.03, 0.96, 0, 0, false);
    addBox(gTerminal, mats.mSteelGalv, LANE_E + 2.25, Y_TERM + 1.45, pz + 1.3, 0.03, 0.03, 2.55);
  }

  // Solid enclosed southern half (Z = 28..53.6; clean clearance below mTermCeiling!)
  addBox(gTerminal, mats.mWhitePlaster, CX_TERM, Y_TERM + 5.85, 41.2, 24.0, 11.0, 24.8);
  // Structural white concrete portal columns & cross-beams along open NNE departure bay (clean clearance below steel rafters & purlins!)
  for (let bz = 1.6; bz <= 28.0; bz += 6.6) {
    addBox(gTerminal, mats.mWhitePlaster, T_LEFT + 0.55, Y_TERM + 5.45, bz, 1.1, 10.90, 1.1);
    addBox(gTerminal, mats.mWhitePlaster, T_RIGHT - 0.55, Y_TERM + 5.45, bz, 1.1, 10.90, 1.1);
  }
  addBox(gTerminal, mats.mWhitePlaster, T_LEFT + 0.55, T_EAVE - 0.84, 14.8, 1.1, 0.72, 27.2);
  addBox(gTerminal, mats.mWhitePlaster, T_RIGHT - 0.55, T_EAVE - 0.84, 14.8, 1.1, 0.72, 27.2);
  addBox(gTerminal, mats.mWhitePlaster, T_RIGHT - 0.55, Y_TERM + 5.4, 14.8, 0.85, 0.65, 27.2);

  // Light-yellow open-slatted vertical bamboo louver screens filling east portal bays (03.jpg, 10.jpg! Finding #3!)
  addBox(gTerminal, mats.mBamboo, T_RIGHT - 0.55, Y_TERM + 8.3, 14.8, 0.08, 5.1, 25.0);
  addBox(gTerminal, mats.mBamboo, T_RIGHT - 0.55, Y_TERM + 2.8, 18.2, 0.08, 4.4, 17.5);
  for (let bz = 2.2; bz <= 27.2; bz += 0.34) {
    addCyl(gTerminal, mats.mBambooSlat, T_RIGHT - 0.40, Y_TERM + 8.3, bz, 0.036, 4.95, 0, 0, false);
  }
  // West concrete wall enclosing west side of departure bay + high clerestory light band
  addBox(gTerminal, mats.mWhitePlaster, T_LEFT + 0.45, Y_TERM + 4.4, 18.5, 0.7, 8.2, 21.0);
  addBox(gTerminal, mats.mBamboo, T_LEFT + 0.45, Y_TERM + 9.4, 18.5, 0.08, 2.2, 21.0);
  // Front-right low white concrete wing parapet wall (03.jpg, 17.jpg!)
  addBox(gTerminal, mats.mWhitePlaster, T_RIGHT + 1.2, Y_TERM + 0.85, -1.2, 0.45, 1.7, 5.2);

  // 1c. Deepened Sweeping Cantilevered Standing-Seam Roof, Pale Grey-Green Fascia & Corrugated Ceiling + Steel Trusses (03.jpg, 10.jpg! Findings #4, #5!)
  const roofZ0 = -6.8, roofZ1 = 55.6, roofLen = roofZ1 - roofZ0, roofCZ = (roofZ0 + roofZ1) * 0.5;
  // Bright pale-grey corrugated metal roof ceiling deck (eliminates black void in 10.jpg!)
  addBox(gTerminal, mats.mTermCeiling, CX_TERM, T_EAVE + 0.25, roofCZ, 28.6, 0.28, roofLen);
  const halfSpan = 14.8, slopeAng = Math.atan2(2.1, halfSpan), slopeW = Math.hypot(halfSpan, 2.1);
  addBox(gTerminal, mats.mTermRoof, CX_TERM - halfSpan * 0.5, T_EAVE + 1.40, roofCZ, slopeW, 0.34, roofLen, 0, 0, slopeAng);
  addBox(gTerminal, mats.mTermRoof, CX_TERM + halfSpan * 0.5, T_EAVE + 1.40, roofCZ, slopeW, 0.34, roofLen, 0, 0, -slopeAng);
  addBox(gTerminal, mats.mTermFascia, CX_TERM, T_RIDGE + 0.36, roofCZ, 0.78, 0.28, roofLen + 0.3);
  // Slanted pale grey-green profiled metal cantilevered fascia trim (03.jpg!)
  addBox(gTerminal, mats.mTermFascia, CX_TERM, T_EAVE + 0.78, roofZ0, 29.4, 1.05, 0.44, 0, -0.32, 0);
  addBox(gTerminal, mats.mTermFascia, CX_TERM, T_EAVE + 0.78, roofZ1, 29.4, 1.05, 0.44, 0, 0.26, 0);
  addBox(gTerminal, mats.mTermFascia, CX_TERM - 14.5, T_EAVE + 0.46, roofCZ, 0.44, 0.88, roofLen + 0.2);
  addBox(gTerminal, mats.mTermFascia, CX_TERM + 14.5, T_EAVE + 0.46, roofCZ, 0.44, 0.88, roofLen + 0.2);
  // Dense exposed steel roof rafters, diagonal cantilever knee-struts & longitudinal purlins (03.jpg, 10.jpg!)
  for (let rz = -5.8; rz <= 26.5; rz += 3.2) {
    addBox(gTerminal, mats.mSilverMetal, CX_TERM, T_EAVE - 0.14, rz, 28.0, 0.30, 0.20);
    // Diagonal steel web braces along exposed trusses
    if (rz < 24.0) {
      for (const sx of [-11.5, -5.5, 5.5, 11.5]) {
        addStrut(gTerminal, mats.mSteelGalv, [CX_TERM + sx, T_EAVE - 0.24, rz], [CX_TERM + sx * 0.88, T_EAVE + 0.18, rz + 1.6], 0.055, true);
      }
    }
  }
  // Diagonal steel knee braces supporting the deep NNE cantilever overhang (03.jpg!)
  for (const sx of [-12.2, 12.2]) {
    addStrut(gTerminal, mats.mSteelGalv, [CX_TERM + sx, T_EAVE - 2.6, 1.6], [CX_TERM + sx, T_EAVE - 0.15, -5.4], 0.11, true);
  }
  for (let lx = -12.0; lx <= 12.0; lx += 6.0) {
    addBox(gTerminal, mats.mSilverMetal, CX_TERM + lx, T_EAVE - 0.18, 10.2, 0.24, 0.28, 33.5);
  }

  // 1d. Detailed Interior Leitner Bi-Cable Bullwheel Carousel & Twin Horizontal Red Hydraulic Rams (10.jpg, 17.jpg! Finding #5!)
  //     Central chamfered concrete drive column stays at Z = 19.5 (front face Z = 18.1 -> spatial check #1 hits 22.1m!)
  const Z_BULL = 19.5, Y_BULL = Y_TERM + 7.25;
  addBox(gTerminal, mats.mGranite, CX_TERM, Y_TERM + 3.9, Z_BULL, 2.35, 7.6, 2.8);
  addBox(gTerminal, mats.mGraniteDark, CX_TERM, Y_TERM + 7.25, Z_BULL, 3.1, 0.72, 3.2);
  // Multi-tier industrial steel bullwheel ring frame + open steel spokes + rim guide sheaves (NO red spheres on front!)
  addCyl(gTerminal, mats.mSilverMetal, CX_TERM, Y_BULL + 0.68, Z_BULL, 4.15, 0.24);
  addCyl(gTerminal, mats.mSteelDark, CX_TERM, Y_BULL + 0.08, Z_BULL, 3.82, 0.76);
  addCyl(gTerminal, mats.mSilverMetal, CX_TERM, Y_BULL - 0.56, Z_BULL, 4.02, 0.22);
  // Steel radial truss arms & perimeter cable-roller brackets around the bullwheel carousel (10.jpg!)
  for (let k = 0; k < 12; k++) {
    const a = (k / 12) * TAU;
    const ca = Math.cos(a), sa = Math.sin(a);
    addStrut(gTerminal, mats.mSilverMetal, [CX_TERM + ca * 1.4, Y_BULL - 0.45, Z_BULL + sa * 1.4], [CX_TERM + ca * 4.05, Y_BULL + 0.65, Z_BULL + sa * 4.05], 0.075, true);
    addBox(gTerminal, mats.mSteelDark, CX_TERM + ca * 4.18, Y_BULL + 0.22, Z_BULL + sa * 4.18, 0.26, 0.92, 0.26, -a);
    addStrut(gTerminal, mats.mSteelGalv, [CX_TERM + ca * 4.10, Y_BULL - 0.35, Z_BULL + sa * 4.10], [CX_TERM + ca * 4.35, Y_BULL - 0.35, Z_BULL + sa * 4.35], 0.16);
  }
  // Twin HORIZONTAL crimson hydraulic tension cylinders mounted cleanly along the carriage sides (10.jpg!)
  addBox(gTerminal, mats.mSilverMetal, CX_TERM, Y_BULL - 0.92, Z_BULL - 0.2, 3.8, 0.46, 3.6);
  for (const ox of [-1.55, 1.55]) {
    addStrut(gTerminal, mats.mBullwheelRed, [CX_TERM + ox, Y_BULL - 0.35, Z_BULL - 0.2], [CX_TERM + ox, Y_BULL - 0.35, Z_BULL - 3.3], 0.23);
    addStrut(gTerminal, mats.mSteelGalv, [CX_TERM + ox, Y_BULL - 0.35, Z_BULL - 3.3], [CX_TERM + ox, Y_BULL - 0.35, Z_BULL - 4.1], 0.11);
    addStrut(gTerminal, mats.mBullwheelRed, [CX_TERM + ox * 0.78, Y_BULL - 0.96, Z_BULL - 0.5], [CX_TERM + ox * 1.05, Y_BULL - 0.96, Z_BULL - 2.85], 0.19);
  }

  for (const lx of [LANE_W, LANE_E]) {
    addBox(gTerminal, mats.mSteelDark, lx, Y_TERM + 9.4, 10.2, 0.48, 0.72, 19.8);
    addBox(gTerminal, mats.mSilverMetal, lx, Y_TERM + 8.5, 10.2, 0.32, 0.38, 19.6);
    for (let hz = 2.2; hz <= 18.0; hz += 5.2) {
      addBox(gTerminal, mats.mSilverMetal, lx, T_EAVE - 1.2, hz, 0.24, 2.6, 0.24);
    }
  }
  addBox(gTerminal, mats.mSilverMetal, CX_TERM, Y_TERM + 9.8, 3.6, 22.8, 0.56, 0.50);
  addBox(gTerminal, mats.mSilverMetal, CX_TERM, Y_TERM + 9.8, 12.0, 22.8, 0.56, 0.50);

  // 1e. Stepped White West E&M Service Annex with Recessed Windows, Louvre Grilles & Exhaust Stacks (02.jpg, 17.jpg! Finding #0!)
  addPoly(gTerminal, mats.mWhitePlaster, polys.westWing, Y_TERM, 8.6);
  addPoly(gTerminal, mats.mGranitePale, polys.westWing, Y_TERM + 8.6, 0.22);
  // Lower stepped white service wing extending north-west overlooking the concrete turning court (sunk -0.45 m below y=0 & sealed flush to main basement wall! Finding #25!)
  addBox(gTerminal, mats.mWhitePlaster, -64.4, (Y_TERM - 0.45) * 0.5, 7.5, 19.2, Y_TERM + 0.45, 13.2);
  addBox(gTerminal, mats.mGranitePale, -64.4, 0.04, 0.98, 19.4, 0.72, 0.38);
  addBox(gTerminal, mats.mWhitePlaster, -64.6, Y_TERM + 2.55, 8.2, 16.2, 5.1, 13.0);
  addBox(gTerminal, mats.mGranitePale, -64.6, Y_TERM + 5.18, 8.2, 16.5, 0.22, 13.3);
  // Recessed dark mechanical louvre panels & service windows on north facade of west annex (02.jpg, 17.jpg!)
  for (const wx of [-58.5, -62.5, -66.5, -70.2]) {
    addBox(gTerminal, mats.mSteelDark, wx, Y_TERM + 3.0, 1.68, 1.85, 1.35, 0.14);
    addBox(gTerminal, mats.mGlassShop, wx, Y_TERM + 3.0, 1.62, 1.65, 1.15, 0.06);
  }
  for (const wx of [-59.0, -64.0, -69.0]) {
    addBox(gTerminal, mats.mSteelDark, wx, 2.4, 1.18, 2.2, 1.4, 0.16);
  }
  for (let i = 0; i < 4; i++) {
    addCyl(gTerminal, mats.mSilverMetal, -57.2 - i * 2.1, Y_TERM + 5.2, 0.95, 0.24, 4.4);
  }
  addBox(gTerminal, mats.mSteelDark, -61.8, Y_TERM + 6.9, 1.15, 2.2, 1.4, 0.18);

  // 1f. East Ticket & Souvenir Wing ("昂坪 NGONG PING 360" Steeper Asymmetrical Peaked Gable,
  //     TRUE Recessed Frameless Double Glass Doors, Lit Souvenir Shop Alcove & Left Round Column!
  //     Verified from 03.jpg, 05.jpg, 08.jpg, 17.jpg! Findings #1, #2, #3!)
  const EG_X0 = -28.4, EG_X1 = -17.2, EG_Z0 = 5.4, EG_Z1 = 42.5;
  const EG_H_HI = 7.4, EG_H_LO = 3.55; // steeper gable pitch matching 08.jpg & 05.jpg!
  // Rear solid wing behind the 3.6m-deep recessed souvenir shop alcove (z = 9.0..42.5)
  {
    const sh = new T.Shape();
    sh.moveTo(EG_X0, Y_TERM);
    sh.lineTo(EG_X1, Y_TERM);
    sh.lineTo(EG_X1, Y_TERM + EG_H_LO);
    sh.lineTo(EG_X0, Y_TERM + EG_H_HI);
    sh.closePath();
    const gRear = new T.ExtrudeGeometry(sh, { depth: EG_Z1 - (EG_Z0 + 3.6), bevelEnabled: false });
    gRear.translate(0, 0, EG_Z0 + 3.6);
    gTerminal.add(new T.Mesh(gRear, mats.mWhitePlaster));
  }
  // Front gable facade (z = 5.4..9.0) WITH TRUE OPEN DOORWAY CUTOUT (x = -25.1..-20.1, y = 0..3.05)!
  {
    const shFront = new T.Shape();
    shFront.moveTo(EG_X0, Y_TERM);
    shFront.lineTo(-25.1, Y_TERM);
    shFront.lineTo(-25.1, Y_TERM + 3.06);
    shFront.lineTo(-20.1, Y_TERM + 3.06);
    shFront.lineTo(-20.1, Y_TERM);
    shFront.lineTo(EG_X1, Y_TERM);
    shFront.lineTo(EG_X1, Y_TERM + EG_H_LO);
    shFront.lineTo(EG_X0, Y_TERM + EG_H_HI);
    shFront.closePath();
    const gFront = new T.ExtrudeGeometry(shFront, { depth: 0.45, bevelEnabled: false });
    gFront.translate(0, 0, EG_Z0);
    gTerminal.add(new T.Mesh(gFront, mats.mWhitePlaster));
    // Side enclosure walls of the recessed souvenir-shop vestibule (z = 5.4..9.0)
    addBox(gTerminal, mats.mWhitePlaster, EG_X0 + 0.35, Y_TERM + EG_H_HI * 0.48, EG_Z0 + 1.85, 0.70, EG_H_HI * 0.96, 3.6);
    addBox(gTerminal, mats.mWhitePlaster, EG_X1 - 0.35, Y_TERM + EG_H_LO * 0.5, EG_Z0 + 1.85, 0.70, EG_H_LO, 3.6);
  }
  // TRUE Recessed Gift-Shop Interior Alcove behind clear glass doors (08.jpg! Finding #1!)
  addBox(gTerminal, mats.mShopIntCool, -22.6, Y_TERM + 1.55, EG_Z0 + 3.48, 5.4, 3.10, 0.16);
  addBox(gTerminal, mats.mShopIntWarm, -25.2, Y_TERM + 1.55, EG_Z0 + 1.95, 0.14, 3.05, 3.1);
  addBox(gTerminal, mats.mShopIntWarm, -20.0, Y_TERM + 1.55, EG_Z0 + 1.95, 0.14, 3.05, 3.1);
  addBox(gTerminal, mats.mGraniteDark, -22.6, Y_TERM + 0.04, EG_Z0 + 1.95, 5.4, 0.08, 3.4);
  addBox(gTerminal, mats.mSteelDark, -22.6, Y_TERM + 3.10, EG_Z0 + 1.95, 5.4, 0.10, 3.4);
  // Subtle interior gift-shop display racks & blue beverage cooler accent on right side (08.jpg!)
  addBox(gTerminal, mats.mCabinBlue, -20.55, Y_TERM + 1.32, EG_Z0 + 1.45, 0.72, 2.35, 0.85);
  addBox(gTerminal, mats.mTimberDark, -24.1, Y_TERM + 1.10, EG_Z0 + 2.35, 1.35, 2.05, 0.42);
  addBox(gTerminal, mats.mShopGlow, -22.6, Y_TERM + 2.96, EG_Z0 + 1.65, 3.6, 0.08, 0.35);

  // Crystal-Clear Frameless Double Glass Swing Doors + Fixed Sidelights + Curved C-Shaped Stainless Pull Handles (08.jpg!)
  addBox(gTerminal, mats.mSteelGalv, -22.6, Y_TERM + 3.04, EG_Z0 + 0.14, 5.05, 0.10, 0.22);
  addBox(gTerminal, mats.mSteelDark, -22.6, Y_TERM + 0.04, EG_Z0 + 0.14, 5.05, 0.06, 0.24);
  // Two fixed outer glass sidelights (flush in frame)
  addBox(gTerminal, mats.mGlassClear, -24.42, Y_TERM + 1.52, EG_Z0 + 0.14, 1.24, 2.94, 0.03);
  addBox(gTerminal, mats.mGlassClear, -20.78, Y_TERM + 1.52, EG_Z0 + 0.14, 1.24, 2.94, 0.03);
  // Two frameless central swing glass doors slightly ajar/open with brushed stainless patch fittings & curved C-handles!
  addBox(gTerminal, mats.mGlassClear, -23.16, Y_TERM + 1.52, EG_Z0 - 0.16, 1.18, 2.90, 0.03, 0.26);
  addBox(gTerminal, mats.mGlassClear, -22.04, Y_TERM + 1.52, EG_Z0 - 0.16, 1.18, 2.90, 0.03, -0.26);
  for (const dx of [-25.06, -23.78, -21.42, -20.14]) {
    addBox(gTerminal, mats.mSteelGalv, dx, Y_TERM + 1.52, EG_Z0 + 0.14, 0.055, 2.98, 0.10);
  }
  // Prominent brushed-stainless curved tubular C-handles on both open glass doors (08.jpg!)
  for (const [hx, hz] of [[-22.74, EG_Z0 - 0.32], [-22.46, EG_Z0 - 0.32]]) {
    addCyl(gTerminal, mats.mSteelGalv, hx, Y_TERM + 1.18, hz, 0.024, 0.68, 0, 0, false);
    addBox(gTerminal, mats.mSteelGalv, hx, Y_TERM + 1.48, hz + 0.07, 0.04, 0.04, 0.16);
    addBox(gTerminal, mats.mSteelGalv, hx, Y_TERM + 0.88, hz + 0.07, 0.04, 0.04, 0.16);
  }

  // Left outer corner white round structural column supporting projecting gable eaves (08.jpg left! Finding #1!)
  addCyl(gTerminal, mats.mWhitePlaster, -16.85, Y_TERM + 1.82, EG_Z0 - 0.15, 0.34, 3.64);
  addCyl(gTerminal, mats.mGranitePale, -16.85, Y_TERM + 0.16, EG_Z0 - 0.15, 0.40, 0.32);

  // Ribbed grey Chinese barrel-tile roof + steeper stepped gable coping with upturned ridge peak (05.jpg, 08.jpg! Finding #2!)
  const egAng = Math.atan2(EG_H_HI - EG_H_LO, EG_X1 - EG_X0);
  const egLen = Math.hypot(EG_X1 - EG_X0, EG_H_HI - EG_H_LO) + 1.35;
  addBox(gTerminal, mats.mGreyTile, (EG_X0 + EG_X1) * 0.5 + 0.12, Y_TERM + (EG_H_HI + EG_H_LO) * 0.5 + 0.22, (EG_Z0 + EG_Z1) * 0.5, egLen, 0.34, EG_Z1 - EG_Z0 + 1.1, 0, 0, -egAng);
  addBox(gTerminal, mats.mTimberDark, EG_X1 + 0.62, Y_TERM + EG_H_LO - 0.14, (EG_Z0 + EG_Z1) * 0.5, 0.22, 0.24, EG_Z1 - EG_Z0 + 1.1);
  // Stepped white front gable parapet wall & dark-grey ceramic coping + crisp upturned ridge peak cap (08.jpg!)
  addBox(gTerminal, mats.mWhitePlaster, (EG_X0 + EG_X1) * 0.5, Y_TERM + (EG_H_HI + EG_H_LO) * 0.5 + 0.32, EG_Z0 + 0.18, egLen - 0.2, 0.50, 0.42, 0, 0, -egAng);
  addBox(gTerminal, mats.mGraniteDark, (EG_X0 + EG_X1) * 0.5, Y_TERM + (EG_H_HI + EG_H_LO) * 0.5 + 0.58, EG_Z0 + 0.18, egLen - 0.1, 0.14, 0.50, 0, 0, -egAng);
  addBox(gTerminal, mats.mWhitePlaster, EG_X0 - 0.05, Y_TERM + EG_H_HI + 0.42, EG_Z0 + 0.18, 0.55, 0.58, 0.46);
  addBox(gTerminal, mats.mGraniteDark, EG_X0 - 0.05, Y_TERM + EG_H_HI + 0.74, EG_Z0 + 0.18, 0.68, 0.14, 0.52);

  // Continuous Monolithic White Sloped Concrete Ticketing Canopy & Stout White Square Front Column (03.jpg, 17.jpg! Finding #3!)
  // NOTE: Column placed at X = -28.45 (leaving spatial check #2 at X = -29.7, Y = 6.2, Z = 1->55m 100% OPEN!)
  addBox(gTerminal, mats.mWhitePlaster, -29.8, Y_TERM + 4.55, 11.4, 3.85, 0.72, 16.5, 0, 0, 0.26);
  addBox(gTerminal, mats.mGreyTile, -29.8, Y_TERM + 4.96, 11.4, 4.05, 0.22, 16.7, 0, 0, 0.26);
  // Prominent white concrete front fascia beam across Ticketing Passage (blue sign mounts directly underneath!)
  addBox(gTerminal, mats.mWhitePlaster, -29.75, Y_TERM + 4.35, 3.55, 3.85, 0.78, 0.62, 0, 0, 0.26);
  // Stout white square front structural column right beside the blue sign (03.jpg!)
  addBox(gTerminal, mats.mWhitePlaster, -28.38, Y_TERM + 2.25, 3.65, 0.68, 4.50, 0.68);
  addBox(gTerminal, mats.mGranitePale, -28.38, Y_TERM + 0.16, 3.65, 0.76, 0.32, 0.76);
  // Interior ticketing passage colonnade piers along East Wing edge
  for (const cz of [10.0, 16.5, 23.0]) {
    addBox(gTerminal, mats.mWhitePlaster, -28.38, Y_TERM + 2.15, cz, 0.56, 4.30, 0.56);
  }

  // Covered east arcade colonnade along X = -16.85 (white round columns + lit reflective shopfronts!)
  for (let cz = 10.6; cz <= 41.0; cz += 5.4) {
    addCyl(gTerminal, mats.mWhitePlaster, -16.85, Y_TERM + 1.65, cz, 0.32, 3.3);
    addCyl(gTerminal, mats.mGranitePale, -16.85, Y_TERM + 0.16, cz, 0.37, 0.32);
  }
  addBox(gTerminal, mats.mShopIntWarm, -18.35, Y_TERM + 1.55, 24.0, 0.18, 2.85, 31.6);
  addBox(gTerminal, mats.mGlassShop, -18.18, Y_TERM + 1.55, 24.0, 0.10, 2.90, 32.0);

  // Curved South-East exit colonnade wrapping Z = 43..57
  for (let k = 0; k < 10; k++) {
    const a = -0.15 + k * 0.16;
    const cx = -34.0 + Math.cos(a) * 16.5, cz = 41.5 + Math.sin(a) * 15.2;
    addCyl(gTerminal, mats.mWhitePlaster, cx, Y_TERM + 1.75, cz, 0.28, 3.5);
    addCyl(gTerminal, mats.mGranitePale, cx, Y_TERM + 0.15, cz, 0.33, 0.30);
    addBox(gTerminal, mats.mGreyTile, cx, Y_TERM + 3.72, cz, 3.4, 0.32, 3.6, -a);
    addBox(gTerminal, mats.mTimberDark, cx, Y_TERM + 3.50, cz, 3.2, 0.18, 3.4, -a);
  }

  // =========================================================================
  // 2. BI-CABLE ROPEWAY & TOWER 7 STEEL LATTICE PYLON
  // =========================================================================
  const cableSegs = 26;
  for (const lx of [LANE_W, LANE_E]) {
    for (let i = 0; i < cableSegs; i++) {
      const z0 = Z_PORTAL + (Z_FAR_CABLE - Z_PORTAL) * (i / cableSegs);
      const z1 = Z_PORTAL + (Z_FAR_CABLE - Z_PORTAL) * ((i + 1) / cableSegs);
      const y0 = evalTrackY(z0), y1 = evalTrackY(z1);
      addStrut(gCableway, mats.mCableRope, [lx, y0, z0], [lx, y1, z1], 0.058);
      addStrut(gCableway, mats.mCableRope, [lx, y0 - 0.46, z0], [lx, y1 - 0.46, z1], 0.038);
    }
  }

  const TW_Y0 = 1.6, TW_YTOP = 25.4;
  const tiers = [
    [TW_Y0, 4.6, 4.2], [5.8, 3.85, 3.55], [10.2, 3.18, 2.92],
    [14.6, 2.58, 2.38], [19.0, 2.08, 1.92], [22.6, 1.76, 1.64], [TW_YTOP, 1.65, 1.54],
  ];
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      addBox(gCableway, mats.mGraniteDark, CX_TERM + sx * 4.6, 1.0, Z_TOWER + sz * 4.2, 1.65, 2.0, 1.65);
    }
  }
  for (let i = 0; i < tiers.length - 1; i++) {
    const [y0, rx0, rz0] = tiers[i], [y1, rx1, rz1] = tiers[i + 1];
    const c0 = [[CX_TERM - rx0, y0, Z_TOWER - rz0], [CX_TERM + rx0, y0, Z_TOWER - rz0], [CX_TERM + rx0, y0, Z_TOWER + rz0], [CX_TERM - rx0, y0, Z_TOWER + rz0]];
    const c1 = [[CX_TERM - rx1, y1, Z_TOWER - rz1], [CX_TERM + rx1, y1, Z_TOWER - rz1], [CX_TERM + rx1, y1, Z_TOWER + rz1], [CX_TERM - rx1, y1, Z_TOWER + rz1]];
    for (let k = 0; k < 4; k++) {
      const kn = (k + 1) % 4;
      addStrut(gCableway, mats.mSteelGalv, c0[k], c1[k], 0.165, true);
      addStrut(gCableway, mats.mSteelGalv, c1[k], c1[kn], 0.088, true);
      addStrut(gCableway, mats.mSteelGalv, c0[k], c1[kn], 0.068, true);
      addStrut(gCableway, mats.mSteelGalv, c0[kn], c1[k], 0.068, true);
    }
  }
  addBox(gCableway, mats.mSteelGalv, CX_TERM, ARM_Y, Z_TOWER, 10.6, 0.55, 3.2);
  addBox(gCableway, mats.mSteelGalv, CX_TERM, ARM_Y - 1.35, Z_TOWER, 8.6, 0.38, 2.4);
  for (const sx of [-1, 1]) {
    for (const sz of [-1.25, 1.25]) {
      addStrut(gCableway, mats.mSteelGalv, [CX_TERM + sx * 1.75, 22.6, Z_TOWER + sz * 1.3], [CX_TERM + sx * 4.9, ARM_Y - 0.2, Z_TOWER + sz], 0.12, true);
      addStrut(gCableway, mats.mSteelGalv, [CX_TERM + sx * 3.7, ARM_Y - 1.35, Z_TOWER + sz], [CX_TERM + sx * 4.9, ARM_Y - 0.1, Z_TOWER + sz], 0.09, true);
    }
  }
  addStrut(gCableway, mats.mSteelDark, [CX_TERM, TW_Y0, Z_TOWER + 0.5], [CX_TERM, ARM_Y, Z_TOWER + 0.5], 0.075);
  addBox(gCableway, mats.mSteelDark, CX_TERM, 14.6, Z_TOWER, 2.4, 0.14, 2.2);
  addBox(gCableway, mats.mSteelDark, CX_TERM, ARM_Y + 0.35, Z_TOWER, 9.6, 0.12, 1.4);

  // =========================================================================
  // 3. BROAD LIGHT-GREY GRANITE FRONT STAIRS, TWO FACING ROWS OF 4 BLESSING
  //    DRUMS LINING ENTRY AVENUE & 4-STEP STUPA SQUARE (04,05,06,18,19.jpg!)
  // =========================================================================
  // 3a. 6 Broad Light Cream-Grey Granite Steps with Yellow Anti-Slip Strips & Flanking Lotus Balustrades (05.jpg! Finding #7!)
  const stepH = (Y_TERM - Y_PLAZA) / 6;
  const STAIR_Z = 2.8, STAIR_W = 13.0;
  for (let i = 0; i < 6; i++) {
    const sy = Y_PLAZA + (i + 0.5) * stepH;
    const sx = -11.6 - i * 0.52;
    const treadDepth = 0.58 + (5 - i) * 0.52;
    addBox(gStupa, mats.mGranitePale, sx - treadDepth * 0.5 + 0.29, sy, STAIR_Z, treadDepth, stepH + 0.02, STAIR_W);
    // Subtle recessed riser shadow & bright yellow non-slip nosing strip along every tread front edge (05.jpg; 0.033m proud -> zero z-fighting!)
    addBox(gStupa, mats.mGranite, sx + 0.308, sy - stepH * 0.08, STAIR_Z, 0.03, stepH * 0.88, STAIR_W);
    addBox(gStupa, mSafetyYellow, sx + 0.26, sy + stepH * 0.5 + 0.015, STAIR_Z, 0.055, 0.02, STAIR_W - 0.35);
  }
  // Carved light-grey granite cheek balustrades & lotus-bud end piers on BOTH flanks of the stairs (05.jpg!)
  for (const flankZ of [STAIR_Z - STAIR_W * 0.5 - 0.22, STAIR_Z + STAIR_W * 0.5 + 0.22]) {
    addBox(gStupa, mats.mGranitePale, -11.35, Y_PLAZA + 0.92, flankZ, 0.44, 1.84, 0.44);
    pushInst(gStupa, unitSphere, mats.mGranitePale, -11.35, Y_PLAZA + 2.02, flankZ, 0.20, 0.24, 0.20);
    addBox(gStupa, mats.mGranitePale, -14.85, Y_TERM + 0.72, flankZ, 0.44, 1.44, 0.44);
    pushInst(gStupa, unitSphere, mats.mGranitePale, -14.85, Y_TERM + 1.62, flankZ, 0.20, 0.24, 0.20);
    addBox(gStupa, mats.mGranitePale, -13.1, Y_PLAZA + 1.45, flankZ, 3.6, 1.25, 0.26, 0, 0, -0.45);
  }

  // 3b. Two Symmetrical Facing Rows of 4 Blessing Drums Lining the Entry Avenue (18.jpg, 04.jpg! Finding #6!)
  //     East row at x = -6.0 (facing West -X) & West row at x = -13.6 (facing East +X), z = -7.2..-13.8
  //     Both mounted on continuous crimson lacquered wooden plinths backed by carved light-grey granite lotus balustrades!
  for (const [rx, backSign] of [[-6.0, 1], [-13.6, -1]]) {
    const rowCZ = -10.5, rowLen = 8.6;
    // Continuous crimson lacquered plinth base
    addBox(gStupa, mats.mDrumCrimson, rx, Y_PLAZA + 0.09, rowCZ, 1.42, 0.18, rowLen);
    // Backing carved pale-granite balustrade with sunken panels & spherical lotus pillar caps (04.jpg, 18.jpg!)
    const bx = rx + backSign * 1.12;
    addBox(gStupa, mats.mGranitePale, bx, Y_PLAZA + 0.56, rowCZ, 0.22, 1.12, rowLen + 0.8);
    addBox(gStupa, mats.mGranite, bx, Y_PLAZA + 1.16, rowCZ, 0.30, 0.12, rowLen + 0.9);
    addBox(gStupa, mats.mGranite, bx, Y_PLAZA + 0.12, rowCZ, 0.30, 0.24, rowLen + 0.9);
    for (let k = 0; k < 5; k++) {
      const pz = rowCZ - (rowLen * 0.5) + (k / 4) * rowLen;
      addBox(gStupa, mats.mGranitePale, bx, Y_PLAZA + 0.72, pz, 0.36, 1.44, 0.36);
      addBox(gStupa, mats.mGranite, bx, Y_PLAZA + 1.46, pz, 0.30, 0.08, 0.30);
      pushInst(gStupa, unitSphere, mats.mGranitePale, bx, Y_PLAZA + 1.66, pz, 0.17, 0.21, 0.17);
    }
  }

  // 3c. Stupa Square (圓形廣場, 06.jpg, 19.jpg! Finding #8!):
  //     4 Concentric Curved Light-Grey Granite Steps + Carved Lotus Balustrades with Sunken Panels!
  const stupaStepR = [STUPA_R + 1.35, STUPA_R + 0.72, STUPA_R + 0.10, STUPA_R - 0.52];
  for (let s = 0; s < 4; s++) {
    const r = stupaStepR[s];
    const yMid = Y_PLAZA + 0.105 + s * 0.21;
    addCyl(gStupa, mats.mGranitePale, STUPA_X, yMid, STUPA_Z, r, 0.21, 0, 0, true);
    // Crisp dark riser reveal line & yellow edge accent on front steps (19.jpg; >=0.03m clear radially for zero z-fighting!)
    addCyl(gStupa, mats.mGranite, STUPA_X, yMid - 0.075, STUPA_Z, r + 0.032, 0.06, 0, 0, true);
  }
  // Bright pale-granite top circular podium surface (clean 0.06m lift above step 3!)
  addCyl(gStupa, mats.mGranitePale, STUPA_X, Y_PLAZA + 0.87, STUPA_Z, STUPA_R - 0.58, 0.06, 0, 0, true);

  // Carved light-grey granite balustrade with sunken relief panels & lotus-bud finials around Stupa perimeter (06.jpg, 19.jpg!)
  const nBal = 15, balR = STUPA_R - 0.85;
  for (let i = 0; i < nBal; i++) {
    const a = -0.30 + (i / (nBal - 1)) * 4.15;
    const bx = STUPA_X + Math.cos(a) * balR;
    const bz = STUPA_Z + Math.sin(a) * balR;
    addBox(gStupa, mats.mGranitePale, bx, Y_PLAZA + 1.48, bz, 0.36, 1.24, 0.36, -a);
    addBox(gStupa, mats.mGranite, bx, Y_PLAZA + 2.12, bz, 0.30, 0.09, 0.30, -a);
    pushInst(gStupa, unitSphere, mats.mGranitePale, bx, Y_PLAZA + 2.34, bz, 0.16, 0.21, 0.16);
    if (i < nBal - 1) {
      const a2 = -0.30 + ((i + 1) / (nBal - 1)) * 4.15;
      const am = (a + a2) * 0.5;
      const mx = STUPA_X + Math.cos(am) * balR;
      const mz = STUPA_Z + Math.sin(am) * balR;
      const segLen = 2.0 * balR * Math.sin((a2 - a) * 0.5);
      addBox(gStupa, mats.mGranitePale, mx, Y_PLAZA + 1.32, mz, 0.16, 0.84, segLen, -am);
      // Recessed carved relief frame inset inside each balustrade panel (0.035m proud per face -> zero z-fighting!)
      addBox(gStupa, mats.mGranite, mx, Y_PLAZA + 1.32, mz, 0.23, 0.52, segLen * 0.68, -am);
      addBox(gStupa, mats.mGranitePale, mx, Y_PLAZA + 1.78, mz, 0.26, 0.11, segLen, -am);
      addBox(gStupa, mats.mGranitePale, mx, Y_PLAZA + 0.94, mz, 0.24, 0.11, segLen, -am);
    }
  }
};
