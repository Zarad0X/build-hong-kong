// Aberdeen Typhoon Shelter floating pontoon piers & working fishing/sampan fleet:
//   - West Pontoon #1 (way/597918782): Aberdeen Sampan Company (Ref 05 — OPEN walkthrough entry!)
//   - Middle Pontoon #2 (way/597918783): Ap Lei Chau Main Street Ferry (Ref 01)
//   - East-of-Trio Pontoon #3 (way/678119070): Chuen Kee / Stationary Floating Houseboat Pier
//   - East Anchor Pier (way/957390308): Tsui Wah Ferry Service — Lamma & Po Toi Island (Ref 06 & 16)
//   - Dense Authentic Working Fleet: 10 Wooden/Dark Stern Trawlers, 22 Sightseeing Sampans,
//     3 Ap Lei Chau Wooden Kai-To Ferries (Ref 13), 6 Wooden Houseboats (Ref 02), 2 Weathered Cruisers.
// Close-tier vessel rigging, deck clutter, canopies, gates & wakes live in close/close-fleet.js!
window.buildAberdeenFleet = k => {
  const {
    T, map, WATER_Y, QUAY_Y, pierGroup, boatGroup,
    m, v, box, cylinder, beam, quad, prism, board, sign,
  } = k;
  const deckMat = m.pontoonDeck ?? m.pontoonDarkGreen;
  const boatGlz = m.boatGlass ?? m.glass;

  // Helper: hinged timber-planked steel pontoon gangway with dense brushed-stainless or red balusters!
  function addGangway(x, z0, z1, y1, railMat = m.steel, girderMat = m.pontoonRed, width = 2.05, denseRails = false, yellowKick = false) {
    const a = v(x, QUAY_Y, z0), b = v(x, y1, z1);
    beam(pierGroup, m.gangwayWood, a, b, width, 0.14);
    for (const sx of [-1, 1]) {
      const ox = sx * (width * 0.5 + 0.04);
      beam(pierGroup, girderMat, v(x + ox, QUAY_Y + 0.05, z0), v(x + ox, y1 + 0.05, z1), 0.14, 0.30);
      beam(pierGroup, railMat, v(x + ox, QUAY_Y + 1.04, z0), v(x + ox, y1 + 1.04, z1), 0.044, 0.044, k.cyl);
      beam(pierGroup, railMat, v(x + ox, QUAY_Y + 0.56, z0), v(x + ox, y1 + 0.56, z1), 0.028, 0.028, k.cyl);
      if (yellowKick && !map) {
        // Yellow wooden lower sideboards seen verbatim along Aberdeen Sampan Co. red gangway (Ref 05!)
        beam(pierGroup, m.pontoonYellow, v(x + ox * 1.02, QUAY_Y + 0.36, z0), v(x + ox * 1.02, y1 + 0.36, z1), 0.05, 0.18);
      }
      const posts = map ? 2 : (denseRails ? 24 : 9);
      for (let i = 0; i <= posts; i++) {
        const t = i / posts;
        const py = QUAY_Y + (y1 - QUAY_Y) * t;
        const pz = z0 + (z1 - z0) * t;
        const isMain = !denseRails || i % 4 === 0;
        cylinder(pierGroup, railMat, x + ox, py + 0.52, pz, isMain ? 0.024 : 0.014, 0.98);
      }
    }
  }

  // =========================================================================
  // 1) WEST PONTOON #1 — ABERDEEN SAMPAN COMPANY (way/597918782, x=-92.2, Ref 05, F5!)
  //    OPEN walkthrough central boarding corridor (NO solid green wall blocking gangway!)
  // =========================================================================
  const p1X = -92.2, p1Y = WATER_Y + 0.88;
  addGangway(p1X, -0.2, 8.8, p1Y + 0.12, m.pontoonRed, m.pontoonRed, 1.95, true, true);
  // Red steel entry portal posts at gangway foot
  box(pierGroup, m.pontoonRed, p1X - 1.02, p1Y + 1.25, 8.7, 0.09, 2.3, 0.09);
  box(pierGroup, m.pontoonRed, p1X + 1.02, p1Y + 1.25, 8.7, 0.09, 2.3, 0.09);
  box(pierGroup, m.pontoonRed, p1X, p1Y + 2.36, 8.7, 2.14, 0.09, 0.09);
  // Green pontoon hull & weathered shaded walking deck
  box(pierGroup, m.pontoonGreen, p1X, WATER_Y + 0.42, 13.4, 4.6, 1.05, 9.2);
  box(pierGroup, deckMat, p1X, p1Y + 0.06, 13.4, 4.48, 0.12, 9.0);
  // LEFT & RIGHT green cabin flank walls leaving a wide OPEN 2.3 m shaded boarding corridor through center!
  box(pierGroup, m.pontoonGreen, p1X - 1.62, p1Y + 1.35, 13.8, 1.05, 2.5, 7.6);
  box(pierGroup, m.pontoonGreen, p1X + 1.62, p1Y + 1.35, 13.8, 1.05, 2.5, 7.6);
  for (const sx of [-2.05, 2.05]) {
    box(pierGroup, m.pontoonRed, p1X + sx, p1Y + 1.35, 9.5, 0.14, 2.6, 0.14);
    box(pierGroup, m.pontoonRed, p1X + sx, p1Y + 1.35, 12.2, 0.14, 2.6, 0.14);
  }
  box(pierGroup, m.pontoonYellow, p1X, p1Y + 2.75, 13.4, 4.85, 0.24, 9.4);
  // Thin green angle-iron rooftop sign frame & struts (Ref 05 — NOT thick black poles!)
  for (const dx of [-1.55, 0, 1.55]) {
    box(pierGroup, m.pontoonGreen, p1X + dx, p1Y + 3.24, 10.65, 0.055, 0.94, 0.055);
    if (!map) beam(pierGroup, m.pontoonGreen, v(p1X + dx, p1Y + 2.86, 11.75), v(p1X + dx, p1Y + 4.45, 10.70), 0.04, 0.04);
  }
  // Verbatim rooftop white billboard WITH white circular emblem (Ref 05!)
  board(pierGroup, m.signSampanCo, p1X, p1Y + 4.35, 10.6, 3.9, 1.32, 0, true);

  // =========================================================================
  // 2) MIDDLE PONTOON #2 — AP LEI CHAU MAIN STREET FERRY (way/597918783, x=-81.4, Ref 01, F13/F14!)
  // =========================================================================
  const p2X = -81.4, p2Y = WATER_Y + 0.92;
  addGangway(p2X, -0.2, 8.6, p2Y + 0.12, m.steel, m.pontoonRed, 2.15, true, false);
  box(pierGroup, m.pontoonGreen, p2X, WATER_Y + 0.44, 13.9, 4.9, 1.08, 10.6);
  box(pierGroup, deckMat, p2X, p2Y + 0.05, 13.9, 4.75, 0.10, 10.4);
  for (const sx of [-2.18, 2.18]) {
    for (const sz of [9.0, 11.4, 13.8, 16.2, 18.6]) {
      box(pierGroup, m.pontoonRed, p2X + sx, p2Y + 1.40, sz, 0.14, 2.75, 0.14);
    }
  }
  // Right-side green ticket room leaving wide open shaded left/central boarding passage (Ref 01!)
  box(pierGroup, m.pontoonDarkGreen, p2X + 1.25, p2Y + 1.38, 14.2, 1.9, 2.65, 5.2);
  box(pierGroup, m.pontoonCream, p2X, p2Y + 2.86, 13.9, 5.15, 0.24, 10.9);
  box(pierGroup, m.pontoonCream, p2X, p2Y + 4.18, 15.6, 4.2, 2.45, 6.2);
  box(pierGroup, m.pontoonBlue, p2X, p2Y + 4.02, 12.46, 0.95, 2.05, 0.08);
  box(pierGroup, boatGlz, p2X - 1.35, p2Y + 4.28, 12.46, 0.85, 0.92, 0.08);
  box(pierGroup, boatGlz, p2X + 1.35, p2Y + 4.28, 12.46, 0.85, 0.92, 0.08);
  for (const bz of [8.75, 19.30]) {
    for (const bx of [-2.35, -0.95, 0.95, 2.35]) {
      box(pierGroup, m.pontoonYellow, p2X + bx, p2Y + 3.55, bz, 0.16, 1.22, 0.16);
      box(pierGroup, m.pontoonRed, p2X + bx, p2Y + 4.22, bz, 0.18, 0.16, 0.18);
    }
    beam(pierGroup, m.steel, v(p2X - 2.35, p2Y + 4.02, bz), v(p2X + 2.35, p2Y + 4.02, bz), 0.042, 0.042, k.cyl);
  }
  sign(pierGroup, [
    { text: "往鴨脷洲大街", size: 0.44, color: "#1a1c1d" },
    { text: "To Apleichau Main Street", size: 0.24, color: "#1a1c1d" },
  ], p2X, p2Y + 3.58, 8.66, 3.25, 1.02, { bg: "#e8d238", border: "#26282a" });

  // =========================================================================
  // 3) EAST-OF-TRIO PONTOON #3 — CHUEN KEE / STATIONARY BARGE PIER (way/678119070, x=-72.8)
  // =========================================================================
  const p3X = -72.8, p3Y = WATER_Y + 0.90;
  addGangway(p3X, -0.2, 10.6, p3Y + 0.10, m.steel, m.terracotta, 1.95);
  box(pierGroup, m.pierHullDark, p3X, WATER_Y + 0.42, 17.8, 5.2, 1.05, 14.8);
  box(pierGroup, deckMat, p3X, p3Y + 0.06, 17.8, 5.05, 0.12, 14.5);
  box(pierGroup, m.houseCream, p3X, p3Y + 1.48, 19.6, 4.3, 2.75, 9.8);
  box(pierGroup, m.pontoonCrimson, p3X, p3Y + 2.94, 19.6, 4.65, 0.22, 10.2);
  box(pierGroup, m.houseCream, p3X, p3Y + 4.02, 20.4, 3.9, 2.05, 7.6);
  box(pierGroup, m.canopyTeal, p3X, p3Y + 5.14, 20.4, 4.5, 0.18, 8.4);
  for (const wz of [16.4, 18.6, 20.8, 23.0]) {
    box(pierGroup, boatGlz, p3X - 2.18, p3Y + 1.65, wz, 0.08, 1.05, 1.15);
    box(pierGroup, boatGlz, p3X + 2.18, p3Y + 1.65, wz, 0.08, 1.05, 1.15);
  }
  for (const sx of [-2.1, 2.1]) {
    box(pierGroup, m.pontoonGreen, p3X + sx, p3Y + 1.45, 11.4, 0.14, 2.8, 0.14);
    box(pierGroup, m.pontoonGreen, p3X + sx, p3Y + 1.45, 14.2, 0.14, 2.8, 0.14);
  }
  box(pierGroup, m.canopyGreen, p3X, p3Y + 2.92, 12.8, 4.6, 0.16, 3.8);

  // =========================================================================
  // 4) EAST ANCHOR PIER — TSUI WAH FERRY / ABERDEEN PIER (way/957390308, x=+113.4, Ref 06 & 16, F8/F11/F14/F19!)
  // =========================================================================
  const twX = 113.4, twY = WATER_Y + 0.96; // Preserves Probe 3 headroom!
  // Slender dark-grey round-tube overhead gantry + twin overhead fluorescent light troughs (Ref 06!)
  for (const sx of [-2.85, 2.85]) {
    cylinder(pierGroup, m.ironDark, twX + sx, QUAY_Y + 2.15, -0.35, 0.055, 4.3);
  }
  beam(pierGroup, m.ironDark, v(twX - 2.90, QUAY_Y + 4.25, -0.35), v(twX + 2.90, QUAY_Y + 4.25, -0.35), 0.055, 0.055, k.cyl);
  if (!map) {
    // Twin overhead fluorescent lamp housings mounted atop gantry (Ref 06!)
    for (const dx of [-1.45, 1.45]) {
      box(pierGroup, m.galvSteel ?? m.steel, twX + dx, QUAY_Y + 4.42, -0.35, 2.15, 0.14, 0.20);
      box(pierGroup, m.pierTube, twX + dx, QUAY_Y + 4.33, -0.35, 2.02, 0.05, 0.12);
    }
  }
  // Exact Ref 06 Tsui Wah overhead banner + correct left (+X) Lamma & right (-X) Po Toi timetable boards!
  board(pierGroup, m.signTsuiWahGantry, twX, QUAY_Y + 3.42, -0.32, 5.55, 1.62, 0, true);
  for (const sx of [-3.65, 3.65]) {
    // Support posts stop cleanly at bottom edge of timetable boards so zero pole cuts across text!
    cylinder(pierGroup, m.ironDark, twX + sx, QUAY_Y + 0.47, -0.35, 0.045, 0.94);
  }
  board(pierGroup, m.signTsuiWahLeft,  twX + 3.65, QUAY_Y + 1.56, -0.35, 1.72, 1.24, 0, true);
  board(pierGroup, m.signTsuiWahRight, twX - 3.65, QUAY_Y + 1.56, -0.35, 1.72, 1.24, 0, true);

  // Gangway with dense gleaming brushed-stainless balusters
  addGangway(twX - 0.6, -0.2, 8.2, twY + 0.14, m.steel, m.pontoonDarkGreen, 2.45, true, false);
  // Small gangway arch placed cleanly near quay end (z = 2.4, matching Ref 06, NO overlap with 2019 pontoon header!)
  for (const sx of [-1.24, 1.24]) {
    cylinder(pierGroup, m.stuccoWhite, twX - 0.6 + sx, QUAY_Y + 1.22, 2.4, 0.045, 2.55);
  }
  beam(pierGroup, m.stuccoWhite, v(twX - 1.88, QUAY_Y + 2.48, 2.4), v(twX + 0.68, QUAY_Y + 2.48, 2.4), 0.06, 0.06);
  sign(pierGroup, [
    { text: "香港仔往榕樹灣", size: 0.38, color: "#1c2d3e" },
    { text: "ABERDEEN TO YUNG SHUE WAN", size: 0.22, color: "#1c2d3e" },
  ], twX - 0.6, QUAY_Y + 2.18, 2.34, 2.4, 0.56, { bg: "#f4f4ee", border: "#9aa4ac" });

  // Covered Floating Ferry Pontoon B14921 (8.2 × 19.6 m, Ref 16!)
  const p4Z = 18.0;
  box(pierGroup, m.pierHullDark, twX, WATER_Y + 0.45, p4Z, 8.2, 1.12, 19.6);
  box(pierGroup, deckMat, twX, twY + 0.06, p4Z, 8.0, 0.12, 19.3);
  // Left ticket booth cabin & right shelter cabin (recessed double-leaf sliding window & B14921 stencil on front!)
  box(pierGroup, m.stuccoWhite, twX - 2.35, twY + 1.42, p4Z + 1.4, 2.6, 2.75, 13.8);
  box(pierGroup, m.stuccoWhite, twX + 2.35, twY + 1.42, p4Z + 2.6, 2.2, 2.75, 11.4);
  if (!map) {
    // Dark recessed interior backing + thin silver aluminum sliding window frame + subtle semi-transparent glass (Ref 16!)
    box(pierGroup, m.ironDark, twX - 2.35, twY + 1.82, p4Z - 5.46, 1.82, 1.14, 0.14);
    box(pierGroup, m.boothGlass ?? boatGlz, twX - 2.35, twY + 1.82, p4Z - 5.55, 1.72, 1.04, 0.04);
    for (const dx of [-0.88, 0.0, 0.88]) {
      box(pierGroup, m.galvSteel ?? m.steel, twX - 2.35 + dx, twY + 1.82, p4Z - 5.58, 0.055, 1.14, 0.06);
    }
    for (const dy of [-0.54, 0.54]) {
      box(pierGroup, m.galvSteel ?? m.steel, twX - 2.35, twY + 1.82 + dy, p4Z - 5.58, 1.82, 0.055, 0.06);
    }
    // Verbatim "嚴禁垂釣 / No Fishing" & "B 1 4 9 2 1" cabin stencil below ticket window (Ref 16!)
    board(pierGroup, m.signBoothMark, twX - 2.35, twY + 0.94, p4Z - 5.56, 2.10, 0.62, Math.PI, false);
  }
  for (const wz of [13.5, 16.5, 19.5, 22.5]) {
    box(pierGroup, boatGlz, twX - 3.68, twY + 1.65, wz, 0.08, 1.05, 1.95);
    box(pierGroup, boatGlz, twX + 3.48, twY + 1.65, wz + 0.6, 0.08, 1.05, 1.85);
  }
  for (const sx of [-3.65, -0.95, 1.15, 3.45]) {
    for (const sz of [9.6, 12.6, 15.8, 19.4, 23.0, 26.2]) {
      cylinder(pierGroup, m.stuccoWhite, twX + sx, twY + 1.42, sz, 0.080, 2.78);
    }
  }
  // Iconic white Y-shaped roof bracing struts atop front pontoon columns (Ref 16, F19!)
  if (!map) {
    for (const sx of [-2.45, 2.25]) {
      const cz = 11.4;
      cylinder(pierGroup, m.stuccoWhite, twX + sx, twY + 1.42, cz, 0.075, 2.78);
      beam(pierGroup, m.stuccoWhite, v(twX + sx, twY + 2.32, cz), v(twX + sx - 0.36, twY + 2.86, cz), 0.055, 0.055, k.cyl);
      beam(pierGroup, m.stuccoWhite, v(twX + sx, twY + 2.32, cz), v(twX + sx + 0.36, twY + 2.86, cz), 0.055, 0.055, k.cyl);
    }
  }
  box(pierGroup, m.pontoonDarkGreen, twX, twY + 2.94, p4Z + 0.3, 8.35, 0.18, 19.4);
  box(pierGroup, m.pontoonCrimson, twX, twY + 2.92, p4Z - 9.48, 8.55, 0.36, 0.16);
  box(pierGroup, m.pontoonCrimson, twX, twY + 2.92, p4Z + 10.08, 8.55, 0.36, 0.16);
  box(pierGroup, m.pontoonCrimson, twX - 4.22, twY + 2.92, p4Z + 0.3, 0.16, 0.36, 19.65);
  box(pierGroup, m.pontoonCrimson, twX + 4.22, twY + 2.92, p4Z + 0.3, 0.16, 0.36, 19.65);
  for (const dx of [-1.85, 0, 1.85]) {
    box(pierGroup, m.galvSteel ?? m.steel, twX + dx, twY + 3.98, p4Z - 8.08, 0.07, 2.02, 0.07);
    beam(pierGroup, m.galvSteel ?? m.steel, v(twX + dx, twY + 3.00, p4Z - 7.10), v(twX + dx, twY + 4.55, p4Z - 8.08), 0.05, 0.05);
  }
  // Exact Ref 16 rooftop white destination board WITH 2 horizontal black divider lines!
  board(pierGroup, m.signTsuiWahRoof, twX, twY + 4.08, p4Z - 8.22, 4.45, 1.92, 0, true);

  // Moored 2-Deck White-and-Blue Coastal Island Ferry A4493 (Ref 16 left, F15 — sleek rounded bow!)
  const fyX = twX - 7.8, fyZ = 19.2;
  const fyOutline = [
    [fyX - 2.45, fyZ - 7.6], [fyX + 2.45, fyZ - 7.6],
    [fyX + 2.55, fyZ + 3.2], [fyX + 2.25, fyZ + 6.4], [fyX + 1.55, fyZ + 8.6],
    [fyX + 0.65, fyZ + 9.9], [fyX, fyZ + 10.3], [fyX - 0.65, fyZ + 9.9],
    [fyX - 1.55, fyZ + 8.6], [fyX - 2.25, fyZ + 6.4], [fyX - 2.55, fyZ + 3.2],
  ];
  prism(boatGroup, m.hullBlue, fyOutline, WATER_Y - 0.15, WATER_Y + 1.38, m.graniteEdge, 0.25);
  const fyCabOutline = [
    [fyX - 2.38, fyZ - 7.1], [fyX + 2.38, fyZ - 7.1],
    [fyX + 2.38, fyZ + 4.4], [fyX + 1.75, fyZ + 6.2], [fyX - 1.75, fyZ + 6.2], [fyX - 2.38, fyZ + 4.4],
  ];
  prism(boatGroup, m.hullWhite, fyCabOutline, WATER_Y + 1.38, WATER_Y + 3.12, m.hullWhite, 0.25);
  const fyUpOutline = [
    [fyX - 2.15, fyZ - 6.3], [fyX + 2.15, fyZ - 6.3],
    [fyX + 2.15, fyZ + 3.6], [fyX + 1.45, fyZ + 5.1], [fyX - 1.45, fyZ + 5.1], [fyX - 2.15, fyZ + 3.6],
  ];
  prism(boatGroup, m.hullWhite, fyUpOutline, WATER_Y + 3.12, WATER_Y + 4.72, m.concreteWarm, 0.25);
  box(boatGroup, m.hullWhite, fyX, WATER_Y + 5.05, fyZ + 3.1, 3.3, 0.92, 3.0);
  if (map) {
    for (const sx of [-2.42, 2.42]) {
      box(boatGroup, boatGlz, fyX + sx, WATER_Y + 2.34, fyZ - 0.8, 0.08, 0.76, 11.4);
      box(boatGroup, boatGlz, fyX + sx * 0.90, WATER_Y + 3.94, fyZ - 1.4, 0.08, 0.72, 9.0);
    }
  }
  box(boatGroup, boatGlz, fyX, WATER_Y + 5.02, fyZ + 4.62, 2.95, 0.62, 0.08);
  beam(boatGroup, m.steel, v(fyX - 2.1, WATER_Y + 2.25, fyZ + 5.8), v(fyX, WATER_Y + 2.32, fyZ + 10.0), 0.04, 0.04, k.cyl);
  beam(boatGroup, m.steel, v(fyX + 2.1, WATER_Y + 2.25, fyZ + 5.8), v(fyX, WATER_Y + 2.32, fyZ + 10.0), 0.04, 0.04, k.cyl);
  cylinder(boatGroup, m.hullWhite, fyX, WATER_Y + 6.1, fyZ + 2.6, 0.07, 1.6);

  // =========================================================================
  // 5) TRADITIONAL HONG KONG WOODEN & DARK-HULLED STERN TRAWLERS (10 vessels, F18!)
  // =========================================================================
  const trawlers = [
    [-128, 16.5,  0.06, 0.96, "wood", 701],
    [-117, 17.2,  0.04, 1.00, "dark", 702],
    [-106, 16.0, -0.04, 0.94, "wood", 703],
    [ -82, 58.0,  1.56, 0.98, "dark", 708],
    [ -46, 53.0, -1.42, 1.04, "dark", 704],
    [ -34, 61.5, -1.55, 0.98, "wood", 705],
    [  -8, 66.5,  1.52, 0.96, "wood", 709],
    [  22, 64.0,  1.62, 1.00, "dark", 706],
    [  52, 66.0, -1.58, 0.94, "wood", 710],
    [  76, 49.5, -1.68, 0.95, "wood", 707],
  ];
  if (!map && window.makeAberdeenTrawlerHull) {
    const trGeo = window.makeAberdeenTrawlerHull(T);
    const dummy = new T.Object3D();
    for (const [kind, mat] of [["wood", m.hullTrawlerWood], ["dark", m.hullTrawlerDark]]) {
      const sub = trawlers.filter(t => t[4] === kind);
      const im = new T.InstancedMesh(trGeo, mat, sub.length);
      sub.forEach(([tx, tz, rot, sc], idx) => {
        dummy.position.set(tx, WATER_Y, tz);
        dummy.rotation.set(0, rot, 0);
        dummy.scale.set(sc, sc, sc);
        dummy.updateMatrix();
        im.setMatrixAt(idx, dummy.matrix);
      });
      im.instanceMatrix.needsUpdate = true;
      im.computeBoundingBox();
      im.castShadow = true;
      im.receiveShadow = true;
      boatGroup.add(im);
    }
  } else {
    for (const [tx, tz, rot, sc, kind] of trawlers) {
      box(boatGroup, kind === "dark" ? m.hullDark : m.hullWood, tx, WATER_Y + 0.72 * sc, tz, 4.9 * sc, 1.9 * sc, 17.6 * sc, rot);
    }
  }
  for (const [tx, tz, rot, sc] of trawlers) {
    const cos = Math.cos(rot), sin = Math.sin(rot);
    const pt = (lx, ly, lz) => v(tx + (lx * cos + lz * sin) * sc, WATER_Y + ly * sc, tz + (-lx * sin + lz * cos) * sc);
    const wh = pt(0, 2.25, 1.6);
    box(boatGroup, m.houseCream, wh.x, wh.y, wh.z, 3.4 * sc, 2.25 * sc, 5.4 * sc, rot);
    const whTop = pt(0, 3.85, 2.4);
    box(boatGroup, m.hullWhite, whTop.x, whTop.y, whTop.z, 2.75 * sc, 1.35 * sc, 3.4 * sc, rot);
    box(boatGroup, m.trawlerRed, whTop.x, whTop.y + 0.74 * sc, whTop.z, 3.05 * sc, 0.16 * sc, 3.7 * sc, rot);
    const wGlass = pt(0, 3.92, 4.14);
    box(boatGroup, boatGlz, wGlass.x, wGlass.y, wGlass.z, 2.35 * sc, 0.62 * sc, 0.08 * sc, rot);
    const gBaseL = pt(-2.05, 1.65, -6.2), gBaseR = pt(2.05, 1.65, -6.2);
    const gTopL = pt(-1.25, 6.85, -7.2), gTopR = pt(1.25, 6.85, -7.2);
    beam(boatGroup, m.trawlerRed, gBaseL, gTopL, 0.22 * sc, 0.22 * sc);
    beam(boatGroup, m.trawlerRed, gBaseR, gTopR, 0.22 * sc, 0.22 * sc);
    beam(boatGroup, m.trawlerRed, gTopL, gTopR, 0.24 * sc, 0.24 * sc);
    beam(boatGroup, m.trawlerRed, pt(-1.9, 1.55, -3.2), gTopL, 0.16 * sc, 0.16 * sc);
    beam(boatGroup, m.trawlerRed, pt( 1.9, 1.55, -3.2), gTopR, 0.16 * sc, 0.16 * sc);
    beam(boatGroup, m.trawlerRed, pt(0, 4.5, 2.0), pt(0, 8.6, 1.6), 0.14 * sc, 0.14 * sc);
    beam(boatGroup, m.trawlerRed, pt(0, 3.6, -1.2), pt(0, 6.5, -5.9), 0.14 * sc, 0.14 * sc);
    if (map) {
      const fl = pt(0.55, 7.9, 1.6);
      box(boatGroup, m.lifebuoyOrange, fl.x, fl.y, fl.z, 1.05 * sc, 0.58 * sc, 0.05, rot);
    }
  }

  // =========================================================================
  // 6) WOODEN SIGHTSEEING SAMPANS (22) & AP LEI CHAU WOODEN KAI-TO FERRIES (3)
  // =========================================================================
  const sampans = [
    [-97.2, 11.2,  0.04, 0.96, m.canopyGreen,   false, 801],
    [-97.0, 20.5,  0.12, 0.92, m.canopyTeal,    true,  802],
    [-87.2, 11.8, -0.05, 0.98, m.canopyBlue,    false, 803],
    [-87.0, 21.4, -0.08, 0.94, m.canopyStripeG, false, 804],
    [-66.5, 11.5,  0.06, 0.95, m.canopyGreen,   true,  805],
    [-62.2, 12.2,  0.02, 0.92, m.canopyStripeB, false, 806],
    [-57.8, 10.8, -0.04, 0.96, m.canopyTeal,    false, 807],
    [-52.6, 13.4,  0.14, 0.90, m.canopyGreen,   true,  808],
    [ 50.8,  5.4, -0.18, 1.02, m.canopyTeal,    false, 809],
    [ 55.6,  6.0, -0.12, 1.00, m.canopyGreen,   false, 810],
    [-46.0, 28.5,  0.88, 0.96, m.canopyGreen,   true,  821],
    [-24.0, 26.5,  0.95, 0.96, m.canopyBlue,    false, 811],
    [ -8.5, 34.0, -1.24, 0.95, m.canopyStripeR, true,  812],
    [  6.0, 17.8,  0.12, 0.94, m.canopyStripeG, false, 813],
    [ 16.5, 24.5,  1.32, 0.94, m.canopyGreen,   false, 814],
    [ 28.0, 18.5, -0.15, 0.95, m.canopyBlue,    false, 815],
    [ 38.0, 32.0, -1.48, 0.96, m.canopyStripeG, true,  816],
    [ 64.0, 16.5,  0.08, 0.94, m.canopyStripeR, false, 817],
    [ 72.5, 26.5,  1.15, 0.94, m.canopyTeal,    false, 818],
    [ 86.0, 36.5, -1.18, 0.95, m.canopyGreen,   false, 819],
    [ 92.0, 22.0, -0.35, 0.96, m.canopyBlue,    false, 820],
    [-64.0, 36.0,  0.62, 0.95, m.canopyTeal,    true,  822],
  ];

  const kaitos = [
    [-81.6, 25.8,  0.22, 1.28],
    [ -4.0, 46.5,  1.38, 1.36],
    [ 58.0, 42.5, -1.76, 1.34],
  ];

  if (!map && window.makeAberdeenSampanHull) {
    const spGeo = window.makeAberdeenSampanHull(T);
    const dummy = new T.Object3D();
    const groups = [
      [sampans.filter(s => !s[5]), m.hullSampanWood],
      [sampans.filter(s =>  s[5]), m.hullSampanPaint],
      [kaitos,                     m.hullKaitoWood],
    ];
    for (const [list, mat] of groups) {
      const im = new T.InstancedMesh(spGeo, mat, list.length);
      list.forEach(([sx, sz, rot, sc], idx) => {
        dummy.position.set(sx, WATER_Y, sz);
        dummy.rotation.set(0, rot, 0);
        dummy.scale.set(sc, sc, sc);
        dummy.updateMatrix();
        im.setMatrixAt(idx, dummy.matrix);
      });
      im.instanceMatrix.needsUpdate = true;
      im.computeBoundingBox();
      im.castShadow = true;
      im.receiveShadow = true;
      boatGroup.add(im);
    }
  } else {
    for (const [sx, sz, rot, sc] of [...sampans, ...kaitos]) {
      box(boatGroup, m.hullWood, sx, WATER_Y + 0.42 * sc, sz, 2.35 * sc, 0.95 * sc, 7.6 * sc, rot);
    }
  }

  // Curved waterproof canvas canopies over every sightseeing sampan (Ref 07 & 02!)
  for (const [sx, sz, rot, sc, canMat] of sampans) {
    const cos = Math.cos(rot), sin = Math.sin(rot);
    const pt = (lx, ly, lz) => v(sx + (lx * cos + lz * sin) * sc, WATER_Y + ly * sc, sz + (-lx * sin + lz * cos) * sc);
    const archPts = [[-1.18, 1.66], [-0.90, 2.15], [-0.38, 2.37], [0.38, 2.37], [0.90, 2.15], [1.18, 1.66]];
    for (let i = 0; i < archPts.length - 1; i++) {
      const [x0, y0] = archPts[i], [x1, y1] = archPts[i + 1];
      const u0 = i / (archPts.length - 1), u1 = (i + 1) / (archPts.length - 1);
      quad(boatGroup, canMat,
        [pt(x0, y0, -2.42), pt(x1, y1, -2.42), pt(x1, y1, 2.52), pt(x0, y0, 2.52)],
        0.35, [[u0, 0], [u1, 0], [u1, 1], [u0, 1]]);
    }
    for (const lx of [-1.10, 1.10]) {
      for (const lz of [-2.20, -0.75, 0.75, 2.30]) {
        const p = pt(lx, 1.30, lz);
        cylinder(boatGroup, m.steel, p.x, p.y, p.z, 0.026 * sc, 0.94 * sc);
      }
    }
  }

  // Wooden Kai-To Ferries core cabin & ARCHED sky-blue/crimson camber roof (Ref 13, F15!)
  for (const [kx, kz, rot, sc] of kaitos) {
    const cos = Math.cos(rot), sin = Math.sin(rot);
    const pt = (lx, ly, lz) => v(kx + (lx * cos + lz * sin) * sc, WATER_Y + ly * sc, kz + (-lx * sin + lz * cos) * sc);
    // Warm timber cabin stanchions + lower timber waistboard
    for (const lx of [-1.06, 1.06]) {
      for (const lz of [-2.4, -1.6, -0.8, 0.0, 0.8, 1.6, 2.4]) {
        const p = pt(lx, 1.58, lz);
        box(boatGroup, m.timberDark, p.x, p.y, p.z, 0.085 * sc, 1.48 * sc, 0.085 * sc, rot);
      }
      const waist = pt(lx, 1.16, 0.0);
      box(boatGroup, m.timberWarm, waist.x, waist.y, waist.z, 0.10 * sc, 0.56 * sc, 5.2 * sc, rot);
    }
    // Gently arched 5-segment cambered sky-blue roof vault (upward-facing + DoubleSide, Ref 13!)
    const kArch = [[-1.24, 2.28], [-0.72, 2.44], [0.0, 2.52], [0.72, 2.44], [1.24, 2.28]];
    for (let i = 0; i < kArch.length - 1; i++) {
      const [x0, y0] = kArch[i], [x1, y1] = kArch[i + 1];
      quad(boatGroup, m.kaitoBlueRoof, [pt(x0, y0, 3.1), pt(x1, y1, 3.1), pt(x1, y1, -3.1), pt(x0, y0, -3.1)], 0.35);
    }
    // Crimson roof fascia rails along eaves
    for (const lx of [-1.24, 1.24]) {
      const fr = pt(lx, 2.22, 0.0);
      box(boatGroup, m.kaitoRedTrim, fr.x, fr.y, fr.z, 0.08 * sc, 0.16 * sc, 6.25 * sc, rot);
    }
    const mastP = pt(0, 3.14, 0.6);
    cylinder(boatGroup, m.pontoonYellow, mastP.x, mastP.y, mastP.z, 0.055 * sc, 1.50 * sc);
    for (const [vx, vz] of [[-0.45, -1.6], [0.45, -1.6]]) {
      const vp = pt(vx, 2.66, vz);
      cylinder(boatGroup, m.kaitoBlueRoof, vp.x, vp.y, vp.z, 0.095 * sc, 0.42 * sc);
    }
  }

  // =========================================================================
  // 7) FLOATING WOODEN HOUSEBOATS (住家艇 / 船屋, 6 vessels, Ref 02 & F18!)
  // =========================================================================
  const houseboats = [
    [-36.0, 14.5,  0.04, 14.8, 5.2, m.houseYellow, m.canopyTeal],
    [-25.5, 16.0, -0.06, 13.6, 4.8, m.houseCream,  m.canopyGreen],
    [ -2.0, 26.5, -1.52, 15.2, 5.4, m.houseYellow, m.canopyBlue],
    [-60.0, 50.0,  1.48, 14.2, 5.0, m.houseYellow, m.canopyGreen],
    [ 28.0, 52.0, -1.54, 13.8, 4.8, m.houseCream,  m.canopyBlue],
    [ 84.5, 62.0,  1.60, 14.4, 5.0, m.houseCream,  m.canopyTeal],
  ];
  for (const [hx, hz, rot, len, wid, wallMat, roofMat] of houseboats) {
    const cos = Math.cos(rot), sin = Math.sin(rot);
    const pt = (lx, ly, lz) => v(hx + lx * cos + lz * sin, WATER_Y + ly, hz - lx * sin + lz * cos);
    box(boatGroup, m.pierHullDark, hx, WATER_Y + 0.42, hz, wid, 1.05, len, rot);
    box(boatGroup, m.gangwayWood, hx, WATER_Y + 0.98, hz, wid * 0.96, 0.10, len * 0.96, rot);
    const c1 = pt(0, 2.22, 0.2);
    box(boatGroup, wallMat, c1.x, c1.y, c1.z, wid * 0.84, 2.42, len * 0.72, rot);
    const rf = pt(0, 3.55, 0.0);
    box(boatGroup, roofMat, rf.x, rf.y, rf.z, wid * 1.04, 0.16, len * 0.84, rot);
    for (const wz of [-3.2, -1.0, 1.2, 3.4]) {
      const wL = pt(-wid * 0.43, 2.32, wz), wR = pt(wid * 0.43, 2.32, wz);
      box(boatGroup, boatGlz, wL.x, wL.y, wL.z, 0.08, 0.95, 1.25, rot);
      box(boatGroup, boatGlz, wR.x, wR.y, wR.z, 0.08, 0.95, 1.25, rot);
    }
  }

  // =========================================================================
  // 8) WEATHERED HARBOUR CRUISERS IN OUTER LANE (2 detailed vessels — NO stark white blobs! F18!)
  // =========================================================================
  const yachts = [
    [-92.0, 72.0,  1.58, 15.2],
    [102.0, 68.0, -1.50, 14.2],
  ];
  for (const [yx, yz, rot, len] of yachts) {
    const cos = Math.cos(rot), sin = Math.sin(rot);
    const pt = (lx, ly, lz) => v(yx + lx * cos + lz * sin, WATER_Y + ly, yz - lx * sin + lz * cos);
    const pt2 = (lx, lz) => [yx + lx * cos + lz * sin, yz - lx * sin + lz * cos];
    const hl = len * 0.5;
    const yPoly = [
      pt2(-2.05, -hl), pt2(2.05, -hl),
      pt2(2.10, hl * 0.28), pt2(1.42, hl * 0.72), pt2(0.0, hl * 1.06),
      pt2(-1.42, hl * 0.72), pt2(-2.10, hl * 0.28),
    ];
    prism(boatGroup, m.hullWhite, yPoly, WATER_Y - 0.12, WATER_Y + 1.38, m.gangwayWood, 0.25);
    const wPoly = [
      pt2(-2.10, -hl * 0.98), pt2(2.10, -hl * 0.98),
      pt2(2.15, hl * 0.28), pt2(1.46, hl * 0.72), pt2(0.0, hl * 1.02),
      pt2(-1.46, hl * 0.72), pt2(-2.15, hl * 0.28),
    ];
    prism(boatGroup, m.hullBlue, wPoly, WATER_Y - 0.05, WATER_Y + 0.52, m.hullBlue, 0.25);
    const sal = pt(0, 1.92, -hl * 0.16);
    box(boatGroup, m.hullWhite, sal.x, sal.y, sal.z, 3.3, 1.15, len * 0.46, rot);
    const fly = pt(0, 2.84, -hl * 0.22);
    box(boatGroup, m.hullWhite, fly.x, fly.y, fly.z, 2.5, 0.78, len * 0.26, rot);
    const gL = pt(-1.68, 1.98, -hl * 0.12), gR = pt(1.68, 1.98, -hl * 0.12), gF = pt(0, 2.04, hl * 0.32);
    box(boatGroup, boatGlz, gL.x, gL.y, gL.z, 0.08, 0.58, len * 0.40, rot);
    box(boatGroup, boatGlz, gR.x, gR.y, gR.z, 0.08, 0.58, len * 0.40, rot);
    box(boatGroup, boatGlz, gF.x, gF.y, gF.z, 2.95, 0.60, 0.14, rot);
    beam(boatGroup, m.steel, pt(-1.42, 1.98, hl * 0.66), pt(0.0, 2.04, hl * 1.02), 0.04, 0.04, k.cyl);
    beam(boatGroup, m.steel, pt( 1.42, 1.98, hl * 0.66), pt(0.0, 2.04, hl * 1.02), 0.04, 0.04, k.cyl);
  }

  // Red port-hand navigation can buoy (OSM node 7470240097)
  cylinder(boatGroup, m.trawlerRed, -112.0, WATER_Y + 0.65, 58.0, 0.72, 1.45);
  cylinder(boatGroup, m.navRed, -112.0, WATER_Y + 1.55, 58.0, 0.18, 0.35);

  k.trawlers = trawlers;
  k.sampans = sampans;
  k.kaitos = kaitos;
  k.houseboats = houseboats;
  k.yachts = yachts;
  k.coastalFerry = { x: fyX, z: fyZ };
};
