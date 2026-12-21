// Aberdeen Typhoon Shelter floating pontoon piers & working fishing/sampan fleet:
//   - West Pontoon #1 (way/597918782): Aberdeen Sampan Company (Ref 02)
//   - Middle Pontoon #2 (way/597918783): Ap Lei Chau Main Street Ferry (Ref 01 & 15)
//   - East-of-Trio Pontoon #3 (way/678119070): Chuen Kee / Stationary Floating Houseboat Pier (Ref 11 & 20)
//   - East Anchor Pier (way/957390308): Tsui Wah Ferry Service — Lamma & Po Toi Island (Ref 03, 19, 24)
//   - Working Fleet: 6 Wooden Stern Trawlers (red A-frame gantries), 16 Sightseeing Sampans,
//     3 Ap Lei Chau Wooden Kai-To Ferries (A142027 style, Ref 28), 4 Floating Houseboats, 5 Yachts.
window.buildAberdeenFleet = k => {
  const {
    T, map, WATER_Y, QUAY_Y, pierGroup, boatGroup,
    m, v, box, cylinder, beam, mesh, quad, prism, sign,
  } = k;

  // Helper: hinged timber-planked steel pontoon gangway using batched beams (saves ~55 map draw calls!)
  function addGangway(x, z0, z1, y1, railMat = m.steel, girderMat = m.pontoonRed, width = 2.05) {
    const a = v(x, QUAY_Y, z0), b = v(x, y1, z1);
    beam(pierGroup, m.gangwayWood, a, b, width, 0.14);
    for (const sx of [-1, 1]) {
      const ox = sx * (width * 0.5 + 0.04);
      beam(pierGroup, girderMat, v(x + ox, QUAY_Y + 0.05, z0), v(x + ox, y1 + 0.05, z1), 0.14, 0.32);
      beam(pierGroup, railMat, v(x + ox, QUAY_Y + 1.02, z0), v(x + ox, y1 + 1.02, z1), 0.055, 0.055);
      beam(pierGroup, railMat, v(x + ox, QUAY_Y + 0.56, z0), v(x + ox, y1 + 0.56, z1), 0.035, 0.035);
      const posts = map ? 2 : 6;
      for (let i = 0; i <= posts; i++) {
        const t = i / posts;
        const py = QUAY_Y + (y1 - QUAY_Y) * t;
        const pz = z0 + (z1 - z0) * t;
        box(pierGroup, railMat, x + ox, py + 0.52, pz, 0.045, 0.98, 0.045);
      }
    }
  }

  // =========================================================================
  // 1) WEST PONTOON #1 — ABERDEEN SAMPAN COMPANY (way/597918782, x=-92.2, z=0..17.7, Ref 02)
  // =========================================================================
  const p1X = -92.2, p1Y = WATER_Y + 0.88;
  addGangway(p1X, -0.2, 8.8, p1Y + 0.12, m.pontoonRed, m.pontoonRed, 1.95);
  // Iconic red steel entry gate & archway at gangway head (Ref 02)
  box(pierGroup, m.pontoonRed, p1X - 1.0, p1Y + 1.25, 8.6, 0.09, 2.3, 0.09);
  box(pierGroup, m.pontoonRed, p1X + 1.0, p1Y + 1.25, 8.6, 0.09, 2.3, 0.09);
  box(pierGroup, m.pontoonRed, p1X, p1Y + 2.35, 8.6, 2.1, 0.09, 0.09);
  // Green steel floating barge pontoon hull (4.6 × 9.2 m)
  box(pierGroup, m.pontoonGreen, p1X, WATER_Y + 0.42, 13.4, 4.6, 1.05, 9.2);
  box(pierGroup, m.pontoonDarkGreen, p1X, p1Y + 0.06, 13.4, 4.5, 0.12, 9.0);
  // Green cabin shelter with vivid yellow fascia roofline & red columns (Ref 02)
  box(pierGroup, m.pontoonGreen, p1X, p1Y + 1.35, 14.8, 3.8, 2.5, 5.2);
  for (const sx of [-1.95, 1.95]) {
    box(pierGroup, m.pontoonRed, p1X + sx, p1Y + 1.35, 9.5, 0.14, 2.6, 0.14);
    box(pierGroup, m.pontoonRed, p1X + sx, p1Y + 1.35, 12.1, 0.14, 2.6, 0.14);
  }
  box(pierGroup, m.pontoonYellow, p1X, p1Y + 2.75, 13.4, 4.85, 0.24, 9.4);
  // Verified rooftop white billboard: "ABERDEEN SAMPAN COMPANY 香港仔舢舨公司" (Ref 02)
  box(pierGroup, m.ironDark, p1X - 1.6, p1Y + 3.85, 10.6, 0.08, 2.1, 0.08);
  box(pierGroup, m.ironDark, p1X + 1.6, p1Y + 3.85, 10.6, 0.08, 2.1, 0.08);
  sign(pierGroup, [
    { text: "ABERDEEN SAMPAN COMPANY", size: 0.25, color: "#1d4078" },
    { text: "香港仔舢舨公司", size: 0.42, color: "#1d4078" },
  ], p1X, p1Y + 4.35, 10.6, 3.9, 1.32, { bg: "#f4f4ef", border: "#b8c2cc" });

  // =========================================================================
  // 2) MIDDLE PONTOON #2 — AP LEI CHAU MAIN STREET FERRY (way/597918783, x=-81.4, z=0..19.1, Ref 01 & 15)
  // =========================================================================
  const p2X = -81.4, p2Y = WATER_Y + 0.92;
  addGangway(p2X, -0.2, 8.6, p2Y + 0.12, m.steel, m.pontoonRed, 2.15);
  // Green steel floating barge hull (4.9 × 10.6 m)
  box(pierGroup, m.pontoonGreen, p2X, WATER_Y + 0.44, 13.9, 4.9, 1.08, 10.6);
  box(pierGroup, m.graniteEdge, p2X, p2Y + 0.05, 13.9, 4.75, 0.10, 10.4);
  // Lower covered open passenger boarding hall with red columns & green ticket booth (Ref 01)
  for (const sx of [-2.18, 2.18]) {
    for (const sz of [9.0, 11.4, 13.8, 16.2, 18.6]) {
      box(pierGroup, m.pontoonRed, p2X + sx, p2Y + 1.40, sz, 0.14, 2.75, 0.14);
    }
  }
  box(pierGroup, m.pontoonDarkGreen, p2X + 1.15, p2Y + 1.38, 13.8, 2.1, 2.65, 4.8);
  // Upper cream concrete/timber deck slab + cream upper office cabin with blue door (Ref 01 & 15)
  box(pierGroup, m.pontoonCream, p2X, p2Y + 2.86, 13.9, 5.15, 0.24, 10.9);
  box(pierGroup, m.pontoonCream, p2X, p2Y + 4.18, 15.6, 4.2, 2.45, 6.2);
  box(pierGroup, m.pontoonBlue, p2X, p2Y + 4.02, 12.46, 0.95, 2.05, 0.08);
  box(pierGroup, m.glass, p2X - 1.35, p2Y + 4.28, 12.46, 0.85, 0.92, 0.08);
  box(pierGroup, m.glass, p2X + 1.35, p2Y + 4.28, 12.46, 0.85, 0.92, 0.08);
  // Iconic yellow balustrade corner posts topped with red finials at BOTH landward & seaward ends (Ref 01 & 15)
  for (const bz of [8.75, 19.30]) {
    for (const bx of [-2.35, -0.95, 0.95, 2.35]) {
      box(pierGroup, m.pontoonYellow, p2X + bx, p2Y + 3.55, bz, 0.16, 1.22, 0.16);
      box(pierGroup, m.pontoonRed, p2X + bx, p2Y + 4.22, bz, 0.18, 0.16, 0.18);
    }
    box(pierGroup, m.steel, p2X, p2Y + 4.02, bz, 4.75, 0.06, 0.06);
  }
  // Iconic bright yellow bilingual banner: "往鴨脷洲大街 To Apleichau Main Street" (Ref 01)
  sign(pierGroup, [
    { text: "往鴨脷洲大街", size: 0.44, color: "#1a1c1d" },
    { text: "To Apleichau Main Street", size: 0.24, color: "#1a1c1d" },
  ], p2X, p2Y + 3.58, 8.66, 3.25, 1.02, { bg: "#f2db38", border: "#26282a" });
  sign(pierGroup, [
    { text: "往鴨脷洲", size: 0.46, color: "#1a1c1d" },
    { text: "TO AP LEI CHAU", size: 0.24, color: "#1a1c1d" },
  ], p2X, p2Y + 3.58, 19.38, 3.15, 0.98, { bg: "#f2db38", border: "#26282a" });

  // =========================================================================
  // 3) EAST-OF-TRIO PONTOON #3 — CHUEN KEE / STATIONARY BARGE PIER (way/678119070, x=-72.8, z=0..25.1)
  // =========================================================================
  const p3X = -72.8, p3Y = WATER_Y + 0.90;
  addGangway(p3X, -0.2, 10.6, p3Y + 0.10, m.steel, m.terracotta, 1.95);
  // Long 14.8 m floating pontoon barge (Ref 11 & 20)
  box(pierGroup, m.pierHullDark, p3X, WATER_Y + 0.42, 17.8, 5.2, 1.05, 14.8);
  box(pierGroup, m.gangwayWood, p3X, p3Y + 0.06, 17.8, 5.05, 0.12, 14.5);
  // 2-story cream & crimson-trimmed floating harbour station houseboat barge moored on east flank (Ref 11)
  box(pierGroup, m.houseCream, p3X, p3Y + 1.48, 19.6, 4.3, 2.75, 9.8);
  box(pierGroup, m.pontoonCrimson, p3X, p3Y + 2.94, 19.6, 4.65, 0.22, 10.2);
  box(pierGroup, m.houseCream, p3X, p3Y + 4.02, 20.4, 3.9, 2.05, 7.6);
  box(pierGroup, m.canopyTeal, p3X, p3Y + 5.14, 20.4, 4.5, 0.18, 8.4);
  for (const wz of [16.4, 18.6, 20.8, 23.0]) {
    box(pierGroup, m.glassWarm, p3X - 2.18, p3Y + 1.65, wz, 0.08, 1.05, 1.15);
    box(pierGroup, m.glassWarm, p3X + 2.18, p3Y + 1.65, wz, 0.08, 1.05, 1.15);
  }
  // Open entry canopy at landward end of Pontoon #3
  for (const sx of [-2.1, 2.1]) {
    box(pierGroup, m.pontoonGreen, p3X + sx, p3Y + 1.45, 11.4, 0.14, 2.8, 0.14);
    box(pierGroup, m.pontoonGreen, p3X + sx, p3Y + 1.45, 14.2, 0.14, 2.8, 0.14);
  }
  box(pierGroup, m.canopyGreen, p3X, p3Y + 2.92, 12.8, 4.6, 0.16, 3.8);

  // =========================================================================
  // 4) EAST ANCHOR PIER — TSUI WAH FERRY / ABERDEEN PIER (way/957390308, x=+113.5, z=0..28.8)
  // =========================================================================
  // Verified from Ref 03, Ref 19, Ref 24 & Ref 30!
  const twX = 113.4, twY = WATER_Y + 0.96;
  // Promenade gantry archway right on the seawall (Ref 03)
  for (const sx of [-2.85, 2.85]) {
    box(pierGroup, m.ironDark, twX + sx, QUAY_Y + 2.1, -0.35, 0.14, 4.2, 0.14);
  }
  box(pierGroup, m.ironDark, twX, QUAY_Y + 4.18, -0.35, 5.85, 0.14, 0.14);
  // Iconic Tsui Wah white bilingual overhead banner (verified line-by-line in Ref 03!)
  sign(pierGroup, [
    { text: "TW  翠華船務(香港)有限公司  Tsui Wah Ferry Service (H.K.) Ltd.", size: 0.21, y: 0.20, color: "#1d3d7a" },
    { text: "南丫島榕樹灣  ·  香港仔 / 赤柱 ⇄ 蒲苔島", size: 0.30, y: 0.54, color: "#123468" },
    { text: "LAMMA ISLAND YUNG SHUE WAN (Via Pak Kok Tsuen)  ·  PO TOI ISLAND", size: 0.16, y: 0.84, color: "#ffffff" },
  ], twX, QUAY_Y + 3.45, -0.32, 5.55, 1.48, {
    bg: "#f6f6f2", border: "#b8bec4", accent: { y0: 0.72, h: 0.28, color: "#b62432" },
  });
  // Twin flanking timetable boards grounded on twin slim steel posts down to QUAY_Y (Ref 03)
  for (const sx of [-3.6, 3.6]) {
    for (const dx of [-0.56, 0.56]) {
      box(pierGroup, m.ironDark, twX + sx + dx, QUAY_Y + 1.06, -0.40, 0.065, 2.12, 0.065);
    }
  }
  sign(pierGroup, [
    { text: "香港仔 ⇄ 南丫島榕樹灣", size: 0.26, color: "#ffffff" },
    { text: "船期表 TIMETABLE", size: 0.24, color: "#1a2836" },
  ], twX - 3.6, QUAY_Y + 1.55, -0.36, 1.45, 1.15, {
    bg: "#ecece6", accent: { y0: 0.0, h: 0.38, color: "#8c1d30" },
  });
  sign(pierGroup, [
    { text: "香港仔 / 赤柱 ⇄ 蒲苔島", size: 0.24, color: "#ffffff" },
    { text: "船期表 TIMETABLE", size: 0.24, color: "#1a2836" },
  ], twX + 3.6, QUAY_Y + 1.55, -0.36, 1.45, 1.15, {
    bg: "#ecece6", accent: { y0: 0.0, h: 0.38, color: "#8c1d30" },
  });

  // Hinged metal gangway stepping down from seawall to the floating pontoon (Ref 03 & 24)
  addGangway(twX - 0.6, -0.2, 8.2, twY + 0.14, m.steel, m.pontoonDarkGreen, 2.45);
  // Overhead gangway tubular steel portal frame supporting "香港仔往榕樹灣" sign cleanly to deck (Ref 03)
  for (const sx of [-1.24, 1.24]) {
    box(pierGroup, m.stuccoWhite, twX - 0.6 + sx, twY + 1.44, 7.6, 0.09, 2.72, 0.09);
  }
  box(pierGroup, m.stuccoWhite, twX - 0.6, twY + 2.76, 7.6, 2.58, 0.09, 0.09);
  sign(pierGroup, [
    { text: "香港仔往榕樹灣", size: 0.38, color: "#1c2d3e" },
    { text: "ABERDEEN TO YUNG SHUE WAN", size: 0.22, color: "#1c2d3e" },
  ], twX - 0.6, twY + 2.45, 7.56, 2.4, 0.56, { bg: "#f4f4ee", border: "#9aa4ac" });

  // Covered Floating Ferry Pontoon B14921 / MARIS 2 (8.2 × 19.6 m, Ref 19 & 24!)
  const p4Z = 18.0;
  box(pierGroup, m.pierHullDark, twX, WATER_Y + 0.45, p4Z, 8.2, 1.12, 19.6);
  box(pierGroup, m.pontoonDarkGreen, twX, twY + 0.06, p4Z, 8.0, 0.12, 19.3);
  // White enclosed waiting / ticket cabin walls with wide open central passenger walkthrough (Ref 24!)
  box(pierGroup, m.stuccoWhite, twX - 2.35, twY + 1.42, p4Z + 1.4, 2.6, 2.75, 13.8);
  box(pierGroup, m.stuccoWhite, twX + 2.35, twY + 1.42, p4Z + 2.6, 2.2, 2.75, 11.4);
  // Glazed cabin ticket windows & side windows (Ref 19 & 24)
  box(pierGroup, m.glassWarm, twX - 2.35, twY + 1.65, p4Z - 5.54, 1.75, 1.15, 0.08);
  for (const wz of [13.5, 16.5, 19.5, 22.5]) {
    box(pierGroup, m.glassWarm, twX - 3.68, twY + 1.65, wz, 0.08, 1.05, 1.95);
    box(pierGroup, m.glassWarm, twX + 3.48, twY + 1.65, wz + 0.6, 0.08, 1.05, 1.85);
  }
  // White structural steel columns flanking the open walkthrough bay
  for (const sx of [-3.65, -0.95, 1.15, 3.45]) {
    for (const sz of [9.6, 12.6, 15.8, 19.4, 23.0, 26.2]) {
      cylinder(pierGroup, m.stuccoWhite, twX + sx, twY + 1.42, sz, 0.085, 2.78);
    }
  }
  // Iconic forest-green pontoon roof slab wrapped in vivid RED fascia trim (Ref 19 & 24!)
  box(pierGroup, m.pontoonDarkGreen, twX, twY + 2.94, p4Z + 0.3, 8.35, 0.18, 19.4);
  box(pierGroup, m.pontoonRed, twX, twY + 2.92, p4Z - 9.48, 8.55, 0.36, 0.16);
  box(pierGroup, m.pontoonRed, twX, twY + 2.92, p4Z + 10.08, 8.55, 0.36, 0.16);
  box(pierGroup, m.pontoonRed, twX - 4.22, twY + 2.92, p4Z + 0.3, 0.16, 0.36, 19.65);
  box(pierGroup, m.pontoonRed, twX + 4.22, twY + 2.92, p4Z + 0.3, 0.16, 0.36, 19.65);
  // Iconic rooftop white destination signboards mounted solidly on vertical steel posts & diagonal braces (Ref 19 & 24!)
  for (const dx of [-1.85, 0, 1.85]) {
    box(pierGroup, m.steel, twX + dx, twY + 3.98, p4Z - 8.16, 0.08, 2.02, 0.08);
    beam(pierGroup, m.steel, v(twX + dx, twY + 3.00, p4Z - 7.15), v(twX + dx, twY + 4.55, p4Z - 8.16), 0.06, 0.06);
  }
  sign(pierGroup, [
    { text: "南丫島－北角村、榕樹灣  LAMMA · YUNG SHUE WAN", size: 0.22, y: 0.20, color: "#1d4a7c" },
    { text: "蒲台島  PO TOI", size: 0.26, y: 0.54, color: "#1e2428" },
    { text: "長洲  CHEUNG CHAU", size: 0.26, y: 0.84, color: "#1e2428" },
  ], twX, twY + 4.08, p4Z - 8.22, 4.45, 1.92, { bg: "#f4f5f0", border: "#9aa3a8" });
  for (const dz of [-1.4, 1.0, 3.4]) {
    box(pierGroup, m.steel, twX - 4.00, twY + 3.78, p4Z + dz, 0.08, 1.62, 0.08);
  }
  sign(pierGroup, [
    { text: "南丫島榕樹灣 · 蒲台島 · 長洲", size: 0.32, y: 0.35, color: "#1d4a7c" },
    { text: "TSUI WAH FERRY · MARIS 2", size: 0.24, y: 0.74, color: "#b62432" },
  ], twX - 4.06, twY + 3.92, p4Z + 1.0, 5.4, 1.35, {
    rotY: -Math.PI / 2, bg: "#f4f5f0", border: "#9aa3a8",
  });

  // Moored 2-Deck White-and-Blue Coastal Island Ferry ("A4493", Ref 19 & 24) with tapered bow prow!
  const fyX = twX - 7.8, fyZ = 19.2;
  const fyOutline = [
    [fyX - 2.6, fyZ - 7.8], [fyX + 2.6, fyZ - 7.8],
    [fyX + 2.6, fyZ + 4.8], [fyX + 1.9, fyZ + 8.0], [fyX, fyZ + 10.6],
    [fyX - 1.9, fyZ + 8.0], [fyX - 2.6, fyZ + 4.8],
  ];
  prism(boatGroup, m.hullBlue, fyOutline, WATER_Y - 0.15, WATER_Y + 1.38, m.graniteEdge, 0.25);
  box(boatGroup, m.trawlerRed, fyX, WATER_Y + 0.16, fyZ - 1.5, 5.26, 0.22, 12.2);
  box(boatGroup, m.hullWhite, fyX, WATER_Y + 2.24, fyZ - 0.8, 4.9, 1.85, 14.4);
  box(boatGroup, m.hullWhite, fyX, WATER_Y + 3.88, fyZ - 1.4, 4.4, 1.55, 11.4);
  box(boatGroup, m.hullWhite, fyX, WATER_Y + 4.96, fyZ + 2.8, 3.6, 0.92, 3.8); // seaward wheelhouse bridge
  // Coastal ferry passenger cabin dark window strips & seaward sloped bridge windscreen
  for (const sx of [-2.48, 2.48]) {
    box(boatGroup, m.glass, fyX + sx, WATER_Y + 2.34, fyZ - 0.8, 0.08, 0.76, 12.2);
    box(boatGroup, m.glass, fyX + sx * 0.90, WATER_Y + 3.94, fyZ - 1.4, 0.08, 0.72, 9.6);
  }
  box(boatGroup, m.glass, fyX, WATER_Y + 4.98, fyZ + 4.74, 3.1, 0.62, 0.08);
  // Bow stainless pulpit rail & radar mast
  beam(boatGroup, m.steel, v(fyX - 2.2, WATER_Y + 2.25, fyZ + 5.6), v(fyX, WATER_Y + 2.32, fyZ + 10.2), 0.05, 0.05);
  beam(boatGroup, m.steel, v(fyX + 2.2, WATER_Y + 2.25, fyZ + 5.6), v(fyX, WATER_Y + 2.32, fyZ + 10.2), 0.05, 0.05);
  cylinder(boatGroup, m.hullWhite, fyX, WATER_Y + 6.1, fyZ + 2.6, 0.07, 1.6);

  // =========================================================================
  // 5) TRADITIONAL HONG KONG WOODEN FISHING TRAWLERS (7 vessels, Blender lofted hull!)
  // =========================================================================
  // Stern-moored 2.2 m clear off Wholesale Fish Market & arrayed in Aberdeen Typhoon Shelter basin (Ref 16 & 18)
  const trawlers = [
    [-128, 16.5, 0.06, 0.96, m.hullWood],
    [-117, 17.2, 0.04, 1.00, m.hullDark],
    [-106, 16.0, -0.04, 0.94, m.hullWood],
    [-46, 53.0, -1.42, 1.04, m.hullDark],
    [-34, 61.5, -1.55, 0.98, m.hullWood],
    [ 22, 64.0,  1.62, 1.00, m.hullDark],
    [ 76, 49.5, -1.68, 0.95, m.hullWood],
  ];
  // Mount Blender-sculpted trawler hulls via direct InstancedMesh in close tiers (identical in mapExterior & viewer!)
  if (!map && window.makeAberdeenTrawlerHull) {
    const trGeo = window.makeAberdeenTrawlerHull(T);
    const trIM = new T.InstancedMesh(trGeo, m.hullWood, trawlers.length);
    const dummy = new T.Object3D();
    trawlers.forEach(([tx, tz, rot, sc], idx) => {
      dummy.position.set(tx, WATER_Y, tz);
      dummy.rotation.set(0, rot, 0);
      dummy.scale.set(sc, sc, sc);
      dummy.updateMatrix();
      trIM.setMatrixAt(idx, dummy.matrix);
    });
    trIM.instanceMatrix.needsUpdate = true;
    trIM.computeBoundingBox();
    trIM.castShadow = true;
    trIM.receiveShadow = true;
    boatGroup.add(trIM);
  } else {
    for (const [tx, tz, rot, sc, hullMat] of trawlers) {
      box(boatGroup, hullMat, tx, WATER_Y + 0.72 * sc, tz, 4.9 * sc, 1.9 * sc, 17.6 * sc, rot);
    }
  }
  // Trawler wheelhouses, vivid orange-red A-frame stern trawl gantries & twin derrick booms (Ref 18 & 09!)
  for (const [tx, tz, rot, sc] of trawlers) {
    const cos = Math.cos(rot), sin = Math.sin(rot);
    const pt = (lx, ly, lz) => v(tx + (lx * cos + lz * sin) * sc, WATER_Y + ly * sc, tz + (-lx * sin + lz * cos) * sc);
    // Painted white & dark-wood 2-tier trawler wheelhouse
    const wh = pt(0, 2.25, 1.6);
    box(boatGroup, m.houseCream, wh.x, wh.y, wh.z, 3.4 * sc, 2.25 * sc, 5.4 * sc, rot);
    const whTop = pt(0, 3.85, 2.4);
    box(boatGroup, m.hullWhite, whTop.x, whTop.y, whTop.z, 2.75 * sc, 1.35 * sc, 3.4 * sc, rot);
    box(boatGroup, m.trawlerRed, whTop.x, whTop.y + 0.74 * sc, whTop.z, 3.05 * sc, 0.16 * sc, 3.7 * sc, rot);
    // Bridge windows
    const wGlass = pt(0, 3.92, 4.14);
    box(boatGroup, m.glassWarm, wGlass.x, wGlass.y, wGlass.z, 2.35 * sc, 0.62 * sc, 0.08 * sc, rot);
    // ICONIC VIVID ORANGE-RED A-FRAME STERN TRAWL GANTRY & DERRICK BOOMS (Ref 18 & Ref 09!)
    const gBaseL = pt(-2.05, 1.65, -6.2), gBaseR = pt(2.05, 1.65, -6.2);
    const gTopL = pt(-1.25, 6.85, -7.2), gTopR = pt(1.25, 6.85, -7.2);
    beam(boatGroup, m.trawlerRed, gBaseL, gTopL, 0.22 * sc, 0.22 * sc);
    beam(boatGroup, m.trawlerRed, gBaseR, gTopR, 0.22 * sc, 0.22 * sc);
    beam(boatGroup, m.trawlerRed, gTopL, gTopR, 0.24 * sc, 0.24 * sc);
    // Forward diagonal brace legs & central mast spar
    beam(boatGroup, m.trawlerRed, pt(-1.9, 1.55, -3.2), gTopL, 0.16 * sc, 0.16 * sc);
    beam(boatGroup, m.trawlerRed, pt( 1.9, 1.55, -3.2), gTopR, 0.16 * sc, 0.16 * sc);
    beam(boatGroup, m.trawlerRed, pt(0, 4.5, 2.0), pt(0, 8.4, 1.6), 0.14 * sc, 0.14 * sc);
    // Raised fishing boom crane angled aft
    beam(boatGroup, m.trawlerRed, pt(0, 3.6, -1.2), pt(0, 6.4, -5.8), 0.14 * sc, 0.14 * sc);
    // Orange/red fishing flag pennant atop mast
    const fl = pt(0.55, 7.9, 1.6);
    box(boatGroup, m.lifebuoyOrange, fl.x, fl.y, fl.z, 1.05 * sc, 0.58 * sc, 0.05, rot);
  }

  // =========================================================================
  // 6) WOODEN SIGHTSEEING SAMPANS (16) & AP LEI CHAU WOODEN KAI-TO FERRIES (3)
  // =========================================================================
  // Sampans: [x, z, rotY, scale, canopyMat]
  const sampans = [
    // Clustered tightly around West Sampan Company Pontoon #1 (Ref 02)
    [-97.2, 11.2,  0.04, 0.96, m.canopyGreen],
    [-97.0, 20.5,  0.12, 0.92, m.canopyTeal],
    [-87.2, 11.8, -0.05, 0.98, m.canopyBlue],
    [-87.0, 21.4, -0.08, 0.94, m.canopyStripeG],
    // Moored along Chuen Kee & west seawall (Ref 11)
    [-66.5, 11.5,  0.06, 0.95, m.canopyGreen],
    [-62.2, 12.2,  0.02, 0.92, m.canopyStripeB],
    [-57.8, 10.8, -0.04, 0.96, m.canopyTeal],
    [-52.6, 13.4,  0.14, 0.90, m.canopyGreen],
    // Sightseeing sampans moored right alongside the Granite Landing Steps (Ref 05!)
    [ 50.8,  5.6, -0.18, 1.02, m.canopyTeal],
    [ 55.6,  6.2, -0.12, 1.00, m.canopyGreen],
    // Mid-harbour sampans & sightseeing boats cruising or berthed along inner rows
    [-24.0, 26.5,  0.95, 0.96, m.canopyBlue],
    [ -8.5, 34.0, -1.24, 0.95, m.canopyStripeR],
    [  6.0, 17.8,  0.12, 0.94, m.canopyStripeG],
    [ 16.5, 24.5,  1.32, 0.94, m.canopyGreen],
    [ 28.0, 18.5, -0.15, 0.95, m.canopyBlue],
    [ 38.0, 32.0, -1.48, 0.96, m.canopyStripeG],
    [ 64.0, 16.5,  0.08, 0.94, m.canopyStripeR],
    [ 72.5, 26.5,  1.15, 0.94, m.canopyTeal],
    [ 86.0, 36.5, -1.18, 0.95, m.canopyGreen],
    [ 92.0, 22.0, -0.35, 0.96, m.canopyBlue],
  ];

  // Iconic Aberdeen–Ap Lei Chau Wooden Kai-To Ferries ("A142027", Ref 28!):
  // 1 berthed cleanly off the seaward end of Ap Lei Chau Pontoon #2 (zero clipping!), 2 cruising channel!
  const kaitos = [
    [-81.6, 25.8,  0.22, 1.28], // Berthed off Ap Lei Chau Pontoon #2 nose (Ref 01)
    [ -4.0, 46.5,  1.38, 1.36], // Gliding ESE across the open Aberdeen channel (Ref 28)
    [ 58.0, 42.5, -1.76, 1.34], // Crossing WNW returning toward Aberdeen Promenade
  ];

  // Combine sampans + kai-tos into ONE Blender InstancedMesh of makeAberdeenSampanHull (19 instances!)
  const allSampanHulls = [
    ...sampans.map(([x, z, r, s]) => [x, z, r, s]),
    ...kaitos.map(([x, z, r, s]) => [x, z, r, s]),
  ];
  if (!map && window.makeAberdeenSampanHull) {
    const spGeo = window.makeAberdeenSampanHull(T);
    const spIM = new T.InstancedMesh(spGeo, m.hullWood, allSampanHulls.length);
    const dummy = new T.Object3D();
    allSampanHulls.forEach(([sx, sz, rot, sc], idx) => {
      dummy.position.set(sx, WATER_Y, sz);
      dummy.rotation.set(0, rot, 0);
      dummy.scale.set(sc, sc, sc);
      dummy.updateMatrix();
      spIM.setMatrixAt(idx, dummy.matrix);
    });
    spIM.instanceMatrix.needsUpdate = true;
    spIM.computeBoundingBox();
    spIM.castShadow = true;
    spIM.receiveShadow = true;
    boatGroup.add(spIM);
  } else {
    for (const [sx, sz, rot, sc] of allSampanHulls) {
      box(boatGroup, m.hullWood, sx, WATER_Y + 0.42 * sc, sz, 2.35 * sc, 0.95 * sc, 7.6 * sc, rot);
    }
  }

  // Curved waterproof canvas canopies over every sightseeing sampan (Ref 05!)
  for (const [sx, sz, rot, sc, canMat] of sampans) {
    const cos = Math.cos(rot), sin = Math.sin(rot);
    const pt = (lx, ly, lz) => v(sx + (lx * cos + lz * sin) * sc, WATER_Y + ly * sc, sz + (-lx * sin + lz * cos) * sc);
    // Curved barrel-vault tarpaulin canopy (5 faceted arch panels across width)
    const archPts = [
      [-1.16, 1.72], [-0.88, 2.16], [-0.36, 2.36], [0.36, 2.36], [0.88, 2.16], [1.16, 1.72],
    ];
    for (let i = 0; i < archPts.length - 1; i++) {
      const [x0, y0] = archPts[i], [x1, y1] = archPts[i + 1];
      quad(boatGroup, canMat, [pt(x0, y0, -2.35), pt(x1, y1, -2.35), pt(x1, y1, 2.45), pt(x0, y0, 2.45)], 0.35);
    }
    // Galvanized canopy stanchion posts
    for (const lx of [-1.08, 1.08]) {
      for (const lz of [-2.15, 0.05, 2.25]) {
        const p = pt(lx, 1.32, lz);
        cylinder(boatGroup, m.steel, p.x, p.y, p.z, 0.032 * sc, 0.95 * sc);
      }
    }
  }

  // Iconic Wooden Aberdeen–Ap Lei Chau Kai-To Cabins (sky-blue roof, crimson eaves, yellow mast, lifebuoys — Ref 28!)
  for (const [kx, kz, rot, sc] of kaitos) {
    const cos = Math.cos(rot), sin = Math.sin(rot);
    const pt = (lx, ly, lz) => v(kx + (lx * cos + lz * sin) * sc, WATER_Y + ly * sc, kz + (-lx * sin + lz * cos) * sc);
    // Open varnished wooden cabin framing pillars
    for (const lx of [-1.05, 1.05]) {
      for (const lz of [-2.4, -0.8, 0.8, 2.4]) {
        const p = pt(lx, 1.58, lz);
        box(boatGroup, m.timberDark, p.x, p.y, p.z, 0.11 * sc, 1.48 * sc, 0.11 * sc, rot);
      }
    }
    // Lower varnished mahogany waist coaming & passenger window sills
    const waistL = pt(-1.08, 1.16, 0.0), waistR = pt(1.08, 1.16, 0.0);
    box(boatGroup, m.timberWarm, waistL.x, waistL.y, waistL.z, 0.12 * sc, 0.56 * sc, 5.2 * sc, rot);
    box(boatGroup, m.timberWarm, waistR.x, waistR.y, waistR.z, 0.12 * sc, 0.56 * sc, 5.2 * sc, rot);
    // Iconic SKY-BLUE curved cabin roof with VIVID RED eaves fascia (Ref 28!)
    const roofC = pt(0, 2.38, 0.0);
    box(boatGroup, m.kaitoBlueRoof, roofC.x, roofC.y, roofC.z, 2.48 * sc, 0.14 * sc, 6.2 * sc, rot);
    box(boatGroup, m.kaitoRedTrim, roofC.x, roofC.y - 0.10 * sc, roofC.z, 2.58 * sc, 0.12 * sc, 6.32 * sc, rot);
    // Yellow mast & twin blue ventilator cowls atop cabin roof (Ref 28!)
    const mastP = pt(0, 3.15, 0.6);
    cylinder(boatGroup, m.pontoonYellow, mastP.x, mastP.y, mastP.z, 0.055 * sc, 1.65 * sc);
    for (const [vx, vz] of [[-0.45, -1.6], [0.45, -1.6]]) {
      const vp = pt(vx, 2.66, vz);
      cylinder(boatGroup, m.kaitoBlueRoof, vp.x, vp.y, vp.z, 0.10 * sc, 0.42 * sc);
    }
    // Subtle white foam wake trailing behind the two cruising kai-tos
    if (kz > 35) {
      const wk = pt(0, 0.05, -6.2);
      box(boatGroup, m.wakeFoam, wk.x, wk.y, wk.z, 2.4 * sc, 0.03, 7.2 * sc, rot);
    }
  }

  // =========================================================================
  // 7) FLOATING WOODEN HOUSEBOATS (住家艇 / 船屋, 4 vessels, Ref 11, 16 & 18)
  // =========================================================================
  const houseboats = [
    [-36.0, 14.5,  0.04, 14.8, 5.2, m.houseYellow, m.canopyTeal],
    [-25.5, 16.0, -0.06, 13.6, 4.8, m.houseCream,  m.canopyGreen],
    [ -2.0, 26.5, -1.52, 15.2, 5.4, m.houseYellow, m.canopyBlue],
    [ 84.5, 62.0,  1.60, 14.4, 5.0, m.houseCream,  m.canopyTeal],
  ];
  for (const [hx, hz, rot, len, wid, wallMat, roofMat] of houseboats) {
    const cos = Math.cos(rot), sin = Math.sin(rot);
    const pt = (lx, ly, lz) => v(hx + lx * cos + lz * sin, WATER_Y + ly, hz - lx * sin + lz * cos);
    // Flat-decked barge hull
    box(boatGroup, m.pierHullDark, hx, WATER_Y + 0.42, hz, wid, 1.05, len, rot);
    box(boatGroup, m.gangwayWood, hx, WATER_Y + 0.98, hz, wid * 0.96, 0.10, len * 0.96, rot);
    // Main residential timber box cabin (yellow or cream as in Ref 18 & 11)
    const c1 = pt(0, 2.22, 0.2);
    box(boatGroup, wallMat, c1.x, c1.y, c1.z, wid * 0.84, 2.42, len * 0.72, rot);
    // Corrugated shade roof with generous overhang + rooftop storage cage
    const rf = pt(0, 3.55, 0.0);
    box(boatGroup, roofMat, rf.x, rf.y, rf.z, wid * 1.04, 0.16, len * 0.84, rot);
    // Glowing cabin windows along both flanks
    for (const wz of [-3.2, -1.0, 1.2, 3.4]) {
      const wL = pt(-wid * 0.43, 2.32, wz), wR = pt(wid * 0.43, 2.32, wz);
      box(boatGroup, m.glassWarm, wL.x, wL.y, wL.z, 0.08, 0.95, 1.25, rot);
      box(boatGroup, m.glassWarm, wR.x, wR.y, wR.z, 0.08, 0.95, 1.25, rot);
    }
    // Yellow exterior access ladder & rooftop railing (Ref 18)
    const ld = pt(wid * 0.45, 2.25, -len * 0.28);
    box(boatGroup, m.pontoonYellow, ld.x, ld.y, ld.z, 0.12, 2.55, 0.55, rot);
  }

  // =========================================================================
  // 8) SLEEK WHITE PLEASURE YACHTS IN OUTER MOORING LANE (5 vessels with tapered swept bows!)
  // =========================================================================
  const yachts = [
    [-92.0, 70.0,  1.58, 15.2],
    [-68.0, 74.5,  1.54, 14.0],
    [ -6.0, 72.0, -1.56, 16.4],
    [ 48.0, 70.5,  1.62, 14.8],
    [104.0, 66.0, -1.50, 13.8],
  ];
  for (const [yx, yz, rot, len] of yachts) {
    const cos = Math.cos(rot), sin = Math.sin(rot);
    const pt = (lx, ly, lz) => v(yx + lx * cos + lz * sin, WATER_Y + ly, yz - lx * sin + lz * cos);
    const pt2 = (lx, lz) => [yx + lx * cos + lz * sin, yz - lx * sin + lz * cos];
    const hl = len * 0.5;
    // Sleek tapered yacht hull prism with pointed bow prow
    const yPoly = [
      pt2(-2.05, -hl), pt2(2.05, -hl),
      pt2(2.10, hl * 0.28), pt2(1.42, hl * 0.72), pt2(0.0, hl * 1.06),
      pt2(-1.42, hl * 0.72), pt2(-2.10, hl * 0.28),
    ];
    prism(boatGroup, m.hullWhite, yPoly, WATER_Y - 0.12, WATER_Y + 1.38, m.hullWhite, 0.25);
    // Dark navy boot-stripe band along waterline
    const wPoly = [
      pt2(-2.10, -hl * 0.98), pt2(2.10, -hl * 0.98),
      pt2(2.15, hl * 0.28), pt2(1.46, hl * 0.72), pt2(0.0, hl * 1.02),
      pt2(-1.46, hl * 0.72), pt2(-2.15, hl * 0.28),
    ];
    prism(boatGroup, m.hullBlue, wPoly, WATER_Y - 0.05, WATER_Y + 0.34, m.hullBlue, 0.25);
    // Curved saloon deckhouse, flybridge & sweeping radar arch
    const sal = pt(0, 1.92, -hl * 0.16);
    box(boatGroup, m.hullWhite, sal.x, sal.y, sal.z, 3.3, 1.15, len * 0.46, rot);
    const fly = pt(0, 2.84, -hl * 0.22);
    box(boatGroup, m.hullWhite, fly.x, fly.y, fly.z, 2.5, 0.78, len * 0.26, rot);
    // Swept radar arch over flybridge
    beam(boatGroup, m.hullWhite, pt(-1.22, 3.18, -hl * 0.32), pt(-1.05, 4.15, -hl * 0.44), 0.18, 0.22);
    beam(boatGroup, m.hullWhite, pt( 1.22, 3.18, -hl * 0.32), pt( 1.05, 4.15, -hl * 0.44), 0.18, 0.22);
    beam(boatGroup, m.hullWhite, pt(-1.08, 4.12, -hl * 0.44), pt( 1.08, 4.12, -hl * 0.44), 0.20, 0.22);
    // Sleek dark panoramic yacht saloon glazing & stainless bow pulpit rail
    const gL = pt(-1.68, 1.96, -hl * 0.12), gR = pt(1.68, 1.96, -hl * 0.12), gF = pt(0, 2.02, hl * 0.32);
    box(boatGroup, m.glass, gL.x, gL.y, gL.z, 0.08, 0.54, len * 0.38, rot);
    box(boatGroup, m.glass, gR.x, gR.y, gR.z, 0.08, 0.54, len * 0.38, rot);
    box(boatGroup, m.glass, gF.x, gF.y, gF.z, 2.85, 0.56, 0.14, rot);
    beam(boatGroup, m.steel, pt(-1.42, 1.98, hl * 0.66), pt(0.0, 2.04, hl * 1.02), 0.04, 0.04);
    beam(boatGroup, m.steel, pt( 1.42, 1.98, hl * 0.66), pt(0.0, 2.04, hl * 1.02), 0.04, 0.04);
  }

  // Red port-hand navigation can buoy in open channel (OSM node 7470240097)
  cylinder(boatGroup, m.trawlerRed, -112.0, WATER_Y + 0.65, 58.0, 0.72, 1.45);
  cylinder(boatGroup, m.navRed, -112.0, WATER_Y + 1.55, 58.0, 0.18, 0.35);

  // Store vessel coordinates on k for close-details tire fenders & night navigation lights
  k.trawlers = trawlers;
  k.sampans = sampans;
  k.kaitos = kaitos;
  k.houseboats = houseboats;
  k.yachts = yachts;
};
