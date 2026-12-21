/* 香港美利酒店近景與單體細節組裝 · The Murray Close-Up & Viewer Assembly
 * Mounted identically in both "mapExterior" and viewer!
 * Uses 6 verified Blender 5.2.6 LTS sculpted geometry factories:
 *   - window.theMurrayColonnadeArch  (22 instances: 7 SE + 7 NW + 4 NE + 4 SW)
 *   - window.theMurrayCornerArch     (4 instances: 45-deg chamfered corner piers)
 *   - window.theMurrayWindowBay      (588 instances: 14x21 SE + 14x21 NW)
 *   - window.theMurrayWindowBayShort (336 instances: 8x21 NE + 8x21 SW)
 *   - window.theMurrayCassiaTrunk    (1 instance: heritage OVT Cassia javanica trunk & boughs)
 *   - window.theMurrayPopinjaysCrown (1 instance: 26/F Popinjays cantilevered roof & oculus)
 */
window.buildTheMurrayClose = function buildTheMurrayClose(C) {
  const {
    T, hk,
    gTower, gArches, gPodium, gRooftop, gSignage, gGround, gPlant, gNight,
    mats, unitBox, unitCyl, pushInst, addBox, addCyl, flushBatches, makeChamferedPrism, makeIslandGround,
    HX, HZ, CHAM, CORNER_SPAN, BAY_L, BAY_S, ARCH_L, ARCH_S,
    Y_FORECOURT, Y_BRIDGE, Y_ARCH_TOP, FLOORS, FH, Y_SHAFT_TOP, Y_CROWN_TOP, Y_ROOF_DECK, Y_PAV_ROOF,
    TREE_X, TREE_Z, TREE_Y0,
  } = C;
  const PI = Math.PI;
  const rng = hk.rng(19692018);

  // =========================================================================
  // 1. TOWER BODY: 924 BLENDER 45-DEG RECESSED WINDOWS + CORNERS + CROWN
  // =========================================================================
  const geoWinLong = window.theMurrayWindowBay(T);
  const geoWinShort = window.theMurrayWindowBayShort(T);

  // Inner structural tower core recessed cleanly behind the 45-deg window pockets
  const coreMesh = new T.Mesh(
    makeChamferedPrism(HX - 1.95, HZ - 1.95, 1.45, Y_ARCH_TOP, Y_ROOF_DECK),
    mats.roomBack
  );
  gTower.add(coreMesh);

  // 4 solid white chamfered corner piers running cleanly from arch fascia (16.0) to crown (92.4)
  // Plus fine horizontal floor reveal strips matching Murray_Building & Cotton_Tree_Drive photos
  function makeCornerColumn(y0, y1) {
    const s = new T.Shape();
    s.moveTo(-CORNER_SPAN, 0);
    s.lineTo(-CHAM, 0);
    s.lineTo(0, CHAM);
    s.lineTo(0, CORNER_SPAN);
    s.lineTo(-2.15, CORNER_SPAN);
    s.lineTo(-2.15, 2.15);
    s.lineTo(-CORNER_SPAN, 2.15);
    s.closePath();
    const g = new T.ExtrudeGeometry(s, {depth: y1 - y0, bevelEnabled: false, curveSegments: 1});
    g.rotateX(-PI / 2); // Blender/Shape +Y -> Three.js -Z! So this matches (+X, +Z) corner directly!
    g.translate(0, y0, 0);
    return g;
  }
  const geoCornerCol = makeCornerColumn(Y_ARCH_TOP, Y_CROWN_TOP);
  const cornerPlacements = [
    [ HX,  HZ, 0],
    [ HX, -HZ, PI / 2],
    [-HX, -HZ, PI],
    [-HX,  HZ, -PI / 2],
  ];
  for (const [cx, cz, ry] of cornerPlacements) {
    const m = new T.Mesh(geoCornerCol, mats.whitePanel);
    m.position.set(cx, 0, cz);
    m.rotation.y = ry;
    gTower.add(m);
  }

  // Exact 45-degree glass plane geometry + bronze frame for every window cell!
  // Long bay (3.23 m): in window-bay.py, glass line runs from (+1.38, y=0.14) to (+0.20, y=1.66) in Blender XY
  // -> in Three.js XZ (before facade rotation): (+1.38, -0.14) to (+0.20, -1.66).
  // Vector dx=-1.18, dz=-1.52 -> length=1.924 m, center=(+0.79, -0.90), angle ry = atan2(dz, dx)?
  // Check outward normal (-1.52, +1.18) -> points (-X, +Z) = SOUTH on SE facade!
  // Let's compute exact center, length & Y-rotation for glass pane + bronze mullions!
  const L_GX0 = 1.38, L_GZ0 = -0.16, L_GX1 = 0.20, L_GZ1 = -1.66;
  const L_GLEN = Math.hypot(L_GX1 - L_GX0, L_GZ1 - L_GZ0); // 1.908 m
  const L_GMX = 0.5 * (L_GX0 + L_GX1), L_GMZ = 0.5 * (L_GZ0 + L_GZ1);
  // Local box with face normal +Z rotated by ry has normal (sin(ry), 0, cos(ry)).
  // We want normal proportional to (-(L_GZ1-L_GZ0), +(L_GX1-L_GX0))? Wait:
  // Tangent along glass from p0 to p1: t = (-1.18, -1.50).
  // Left normal (90 deg CCW from t in XZ? Outward toward -X, +Z): n = (-1.50, +1.18) / 1.908 = (-0.786, +0.618).
  // So ry = Math.atan2(nx, nz) = Math.atan2(-0.786, +0.618) = -0.904 rad (-51.8 deg)!
  const L_GRY = Math.atan2(-(L_GZ0 - L_GZ1), -(L_GX1 - L_GX0)); // wait: check directly:
  const l_nx = -1.50 / L_GLEN, l_nz = 1.18 / L_GLEN;
  const L_ANG = Math.atan2(l_nx, l_nz); // -0.904 rad: normal = (sin(-0.904), cos(-0.904)) = (-0.786, +0.618)!

  // Short bay (2.94 m, mirrored handedness!): in window-bay-short.py, glass runs from (-1.25, y=0.14) to (-0.19, y=1.54) in Blender
  // -> in Three.js XZ (before rotation): (-1.25, -0.14) to (-0.19, -1.54).
  // Outward normal points (+X, +Z): (+1.40, +1.06) / 1.756 = (+0.797, +0.604)!
  const S_GX0 = -1.25, S_GZ0 = -0.16, S_GX1 = -0.19, S_GZ1 = -1.54;
  const S_GLEN = Math.hypot(S_GX1 - S_GX0, S_GZ1 - S_GZ0); // 1.740 m
  const S_GMX = 0.5 * (S_GX0 + S_GX1), S_GMZ = 0.5 * (S_GZ0 + S_GZ1);
  const s_nx = 1.38 / S_GLEN, s_nz = 1.06 / S_GLEN;
  const S_ANG = Math.atan2(s_nx, s_nz); // +0.916 rad (+52.5 deg)

  const WIN_H = 2.54;       // Glass opening height (y = 0.52 .. 3.06 within 3.32 m floor)
  const WIN_CY = 1.79;      // Vertical center within floor

  // Helper to transform local (lx, lz) into world by facade origin (fx, fz) & rotation ry
  function placeOnFacade(fx, fz, ry, lx, lz) {
    const c = Math.cos(ry), s = Math.sin(ry);
    return [fx + lx * c + lz * s, fz - lx * s + lz * c];
  }

  // Deterministic mechanical louver bays on lowest 2 floors (matching photos!)
  const louverSet = new Set([
    "0-0-0", "0-0-1", "0-1-0", "0-0-13", "0-1-13",
    "1-0-2", "1-0-3", "1-1-3", "1-0-11", "1-1-11", "1-0-12",
    "2-0-0", "2-1-0", "2-0-7", "3-0-0", "3-0-7",
  ]);

  // 1a. Long facades: SE (+Z, ry=0) and NW (-Z, ry=PI) -> 2 * 14 * 21 = 588 Blender window bays!
  const longFacades = [
    {id: 0, fx: 0, fz: HZ, ry: 0},
    {id: 1, fx: 0, fz: -HZ, ry: PI},
  ];
  for (const fac of longFacades) {
    for (let fl = 0; fl < FLOORS; fl++) {
      const y0 = Y_ARCH_TOP + fl * FH;
      for (let b = 0; b < 14; b++) {
        const bx = -22.61 + (b + 0.5) * BAY_L;
        const [wx, wz] = placeOnFacade(fac.fx, fac.fz, fac.ry, bx, 0);
        pushInst(gTower, geoWinLong, mats.whitePanel, wx, y0, wz, 1, 1, 1, 0, fac.ry, 0);

        const [gx, gz] = placeOnFacade(fac.fx, fac.fz, fac.ry, bx + L_GMX, L_GMZ);
        const gry = fac.ry + L_ANG;
        const isLouver = louverSet.has(`${fac.id}-${fl}-${b}`);

        if (isLouver) {
          addBox(gTower, mats.louverDark, gx, y0 + WIN_CY, gz, L_GLEN - 0.06, WIN_H, 0.14, gry);
        } else {
          // Outer reflective sky glass
          addBox(gTower, mats.glass, gx, y0 + WIN_CY, gz, L_GLEN - 0.08, WIN_H - 0.08, 0.05, gry);
          // Crisp dark-bronze perimeter frame (top, bottom, left/right jamb mullions)
          addBox(gTower, mats.bronzeDark, gx, y0 + 0.54, gz, L_GLEN, 0.07, 0.12, gry);
          addBox(gTower, mats.bronzeDark, gx, y0 + 3.04, gz, L_GLEN, 0.07, 0.12, gry);
          const [jx0, jz0] = placeOnFacade(fac.fx, fac.fz, fac.ry, bx + L_GX0 - 0.03, L_GZ0 - 0.04);
          const [jx1, jz1] = placeOnFacade(fac.fx, fac.fz, fac.ry, bx + L_GX1 + 0.03, L_GZ1 + 0.04);
          addBox(gTower, mats.bronzeDark, jx0, y0 + WIN_CY, jz0, 0.07, WIN_H, 0.10, gry);
          addBox(gTower, mats.bronzeDark, jx1, y0 + WIN_CY, jz1, 0.07, WIN_H, 0.10, gry);
          // Subtle interior roller blind variation (daytime architectural depth behind glass!)
          const rVal = rng();
          // Warm hotel guestroom glow (STRICTLY in gNight — placed +0.04 m proud of dark glass + subtle soffit accent!)
          if (rVal > 0.50) {
            const [nxp, nzp] = placeOnFacade(fac.fx, fac.fz, fac.ry, bx + L_GMX + l_nx * 0.045, L_GMZ + l_nz * 0.045);
            addBox(gNight, rVal > 0.74 ? mats.nightWarm : mats.nightSoft, nxp, y0 + WIN_CY, nzp, L_GLEN - 0.14, WIN_H - 0.16, 0.03, gry);
          }
        }
      }
    }
  }

  // 1b. Short facades: NE (+X, ry=+PI/2) and SW (-X, ry=-PI/2) -> 2 * 8 * 21 = 336 Blender window bays!
  const shortFacades = [
    {id: 2, fx: HX, fz: 0, ry: PI / 2},
    {id: 3, fx: -HX, fz: 0, ry: -PI / 2},
  ];
  for (const fac of shortFacades) {
    for (let fl = 0; fl < FLOORS; fl++) {
      const y0 = Y_ARCH_TOP + fl * FH;
      for (let b = 0; b < 8; b++) {
        const bx = -11.76 + (b + 0.5) * BAY_S;
        const [wx, wz] = placeOnFacade(fac.fx, fac.fz, fac.ry, bx, 0);
        pushInst(gTower, geoWinShort, mats.whitePanel, wx, y0, wz, 1, 1, 1, 0, fac.ry, 0);

        const [gx, gz] = placeOnFacade(fac.fx, fac.fz, fac.ry, bx + S_GMX, S_GMZ);
        const gry = fac.ry + S_ANG;
        const isLouver = louverSet.has(`${fac.id}-${fl}-${b}`);

        if (isLouver) {
          addBox(gTower, mats.louverDark, gx, y0 + WIN_CY, gz, S_GLEN - 0.06, WIN_H, 0.14, gry);
        } else {
          addBox(gTower, mats.glass, gx, y0 + WIN_CY, gz, S_GLEN - 0.08, WIN_H - 0.08, 0.05, gry);
          addBox(gTower, mats.bronzeDark, gx, y0 + 0.54, gz, S_GLEN, 0.07, 0.12, gry);
          addBox(gTower, mats.bronzeDark, gx, y0 + 3.04, gz, S_GLEN, 0.07, 0.12, gry);
          const [jx0, jz0] = placeOnFacade(fac.fx, fac.fz, fac.ry, bx + S_GX0 + 0.03, S_GZ0 - 0.04);
          const [jx1, jz1] = placeOnFacade(fac.fx, fac.fz, fac.ry, bx + S_GX1 - 0.03, S_GZ1 + 0.04);
          addBox(gTower, mats.bronzeDark, jx0, y0 + WIN_CY, jz0, 0.07, WIN_H, 0.10, gry);
          addBox(gTower, mats.bronzeDark, jx1, y0 + WIN_CY, jz1, 0.07, WIN_H, 0.10, gry);
          const rVal = rng();
          if (rVal > 0.52) {
            const [nxp, nzp] = placeOnFacade(fac.fx, fac.fz, fac.ry, bx + S_GMX + s_nx * 0.045, S_GMZ + s_nz * 0.045);
            addBox(gNight, rVal > 0.76 ? mats.nightWarm : mats.nightSoft, nxp, y0 + WIN_CY, nzp, S_GLEN - 0.14, WIN_H - 0.16, 0.03, gry);
          }
        }
      }
    }
  }

  // 1c. Upper White Modernist Crown Parapet Wall (y = 85.72 .. 92.40) + Upward-Projecting Facade Ribs!
  // Hollow perimeter crown wall so Popinjays 26/F wraparound terrace sits cleanly INSIDE at y = 89.20 m!
  const crownH = Y_CROWN_TOP - Y_SHAFT_TOP; // 6.68 m
  const crownY = (Y_SHAFT_TOP + Y_CROWN_TOP) * 0.5;
  const wallT = 1.65;
  addBox(gTower, mats.whitePanel, 0, crownY, HZ - wallT * 0.5, 45.22, crownH, wallT);
  addBox(gTower, mats.whitePanel, 0, crownY, -HZ + wallT * 0.5, 45.22, crownH, wallT);
  addBox(gTower, mats.whitePanel, HX - wallT * 0.5, crownY, 0, wallT, crownH, 23.52);
  addBox(gTower, mats.whitePanel, -HX + wallT * 0.5, crownY, 0, wallT, crownH, 23.52);

  // Subtle upward-extending vertical pier ribs projecting 2.15 m up into the white crown fascia (verified in photos!)
  for (let i = 0; i <= 14; i++) {
    const rx = -22.61 + i * BAY_L;
    addBox(gTower, mats.white, rx, Y_SHAFT_TOP + 1.08, HZ + 0.05, 0.40, 2.16, 0.14);
    addBox(gTower, mats.white, rx, Y_SHAFT_TOP + 1.08, -HZ - 0.05, 0.40, 2.16, 0.14);
  }
  for (let j = 0; j <= 8; j++) {
    const rz = -11.76 + j * BAY_S;
    addBox(gTower, mats.white, HX + 0.05, Y_SHAFT_TOP + 1.08, rz, 0.14, 2.16, 0.38);
    addBox(gTower, mats.white, -HX - 0.05, Y_SHAFT_TOP + 1.08, rz, 0.14, 2.16, 0.38);
  }
  // Paired upper mechanical rectangular louvers on short-facade crown (verified in Garden_Road_Oct2021.jpg!)
  for (const sx of [-1, 1]) {
    addBox(gTower, mats.louverDark, sx * (HX + 0.03), Y_CROWN_TOP - 1.25, -8.8, 0.10, 0.72, 2.45);
    addBox(gTower, mats.louverDark, sx * (HX + 0.03), Y_CROWN_TOP - 1.25, -5.6, 0.10, 0.72, 2.45);
  }
  // Crisp bronze parapet coping lip + frameless glass terrace windscreen around the rooftop rim
  addBox(gRooftop, mats.bronze, 0, Y_CROWN_TOP + 0.06, HZ - 0.80, 46.8, 0.12, 1.72);
  addBox(gRooftop, mats.bronze, 0, Y_CROWN_TOP + 0.06, -HZ + 0.80, 46.8, 0.12, 1.72);
  addBox(gRooftop, mats.bronze, HX - 0.80, Y_CROWN_TOP + 0.06, 0, 1.72, 0.12, 25.2);
  addBox(gRooftop, mats.bronze, -HX + 0.80, Y_CROWN_TOP + 0.06, 0, 1.72, 0.12, 25.2);
  // Frameless glass terrace windscreen (y = 92.40 .. 93.25)
  addBox(gRooftop, mats.glassRail, 0, Y_CROWN_TOP + 0.44, HZ - 1.45, 45.6, 0.82, 0.05);
  addBox(gRooftop, mats.glassRail, 0, Y_CROWN_TOP + 0.44, -HZ + 1.45, 45.6, 0.82, 0.05);
  addBox(gRooftop, mats.glassRail, HX - 1.45, Y_CROWN_TOP + 0.44, 0, 0.05, 0.82, 24.4);
  addBox(gRooftop, mats.glassRail, -HX + 1.45, Y_CROWN_TOP + 0.44, 0, 0.05, 0.82, 24.4);

  // =========================================================================
  // 2. POPINJAYS 26/F ROOFTOP GLASS & BRONZE PAVILION + 420 m² TERRACE
  // =========================================================================
  // Terrace stone floor deck at y = 89.20 m (flush inside crown parapet!)
  const roofDeckMesh = new T.Mesh(
    makeChamferedPrism(HX - 1.50, HZ - 1.50, 1.40, Y_ROOF_DECK - 0.40, Y_ROOF_DECK),
    mats.terraceDeck
  );
  gRooftop.add(roofDeckMesh);

  // Popinjays Pavilion center (-0.75, z=-0.90) leaving wide 5.0 m SE & 5.5 m NE wraparound terraces!
  const PX = -0.75, PZ = -0.90;
  const PAV_W = 33.60, PAV_D = 16.00;
  const PAV_H = Y_PAV_ROOF - Y_ROOF_DECK; // 3.40 m clear glass dining hall
  const PAV_CY = Y_ROOF_DECK + PAV_H * 0.5;

  // Blender sculpted cantilevered dark-bronze/charcoal pavilion roof canopy + circular oculus + 4 skylight curbs!
  const geoPopCrown = window.theMurrayPopinjaysCrown(T);
  const popCrownMesh = new T.Mesh(geoPopCrown, mats.charcoal);
  popCrownMesh.position.set(PX, Y_PAV_ROOF, PZ);
  gRooftop.add(popCrownMesh);

  // Bright white circular oculus skylight lens & outer rim collar matching LandsD Z20 ortho imagery!
  addCyl(gRooftop, mats.white, PX + 0.25, Y_PAV_ROOF + 1.15, PZ + 1.65, 1.72, 0.56);
  addCyl(gRooftop, mats.skylightGlass, PX + 0.25, Y_PAV_ROOF + 1.44, PZ + 1.65, 1.36, 0.08);
  // 4 rectangular skylight glazing panes inside the Blender curbs
  for (const [sx, sz, sw, sd] of [
    [-8.2,  1.2, 2.48, 1.88],
    [-3.2, -1.6, 2.08, 2.08],
    [ 6.8, -1.4, 2.38, 1.78],
    [11.6,  2.8, 1.98, 1.48],
  ]) {
    addBox(gRooftop, mats.skylightGlass, PX + sx, Y_PAV_ROOF + 1.06, PZ + sz, sw, 0.08, sd);
  }
  // Sleek champagne-bronze fascia edge band wrapping Popinjays cantilevered eaves
  addBox(gRooftop, mats.bronze, PX, Y_PAV_ROOF + 0.42, PZ + 9.32, 35.1, 0.14, 0.08);
  addBox(gRooftop, mats.bronze, PX, Y_PAV_ROOF + 0.42, PZ - 9.32, 35.1, 0.14, 0.08);
  addBox(gRooftop, mats.bronze, PX + 18.12, Y_PAV_ROOF + 0.42, PZ, 0.08, 0.14, 17.5);
  addBox(gRooftop, mats.bronze, PX - 18.12, Y_PAV_ROOF + 0.42, PZ, 0.08, 0.14, 17.5);

  // Floor-to-ceiling transparent glass curtain walls + slender champagne-bronze mullions
  addBox(gRooftop, mats.glassClear, PX, PAV_CY, PZ + PAV_D * 0.5, PAV_W, PAV_H, 0.08);
  addBox(gRooftop, mats.glassClear, PX, PAV_CY, PZ - PAV_D * 0.5, PAV_W, PAV_H, 0.08);
  addBox(gRooftop, mats.glassClear, PX + PAV_W * 0.5, PAV_CY, PZ, 0.08, PAV_H, PAV_D);
  addBox(gRooftop, mats.glassClear, PX - PAV_W * 0.5, PAV_CY, PZ, 0.08, PAV_H, PAV_D);
  for (let i = 0; i <= 12; i++) {
    const mx = PX - PAV_W * 0.5 + (i / 12) * PAV_W;
    addBox(gRooftop, mats.bronze, mx, PAV_CY, PZ + PAV_D * 0.5 + 0.02, 0.10, PAV_H, 0.14);
    addBox(gRooftop, mats.bronze, mx, PAV_CY, PZ - PAV_D * 0.5 - 0.02, 0.10, PAV_H, 0.14);
  }
  for (let j = 0; j <= 6; j++) {
    const mz = PZ - PAV_D * 0.5 + (j / 6) * PAV_D;
    addBox(gRooftop, mats.bronze, PX + PAV_W * 0.5 + 0.02, PAV_CY, mz, 0.14, PAV_H, 0.10);
    addBox(gRooftop, mats.bronze, PX - PAV_W * 0.5 - 0.02, PAV_CY, mz, 0.14, PAV_H, 0.10);
  }
  // Popinjays interior architectural bar core, warm dining ceiling, & interior seating visible through glass!
  addBox(gRooftop, mats.lobbyDark, PX - 3.5, Y_ROOF_DECK + 1.55, PZ - 1.2, 11.5, 3.10, 5.2);
  addBox(gRooftop, mats.bronze, PX - 3.5, Y_ROOF_DECK + 1.05, PZ + 1.55, 9.2, 1.05, 0.85); // signature marble/bronze bar
  addBox(gRooftop, mats.lobbyMarble, PX - 3.5, Y_ROOF_DECK + 1.60, PZ + 1.55, 9.4, 0.08, 0.95);
  // Warm interior ceiling & glowing perimeter dining hall glow in night view
  addBox(gNight, mats.nightWarm, PX, Y_ROOF_DECK + 1.65, PZ, PAV_W - 0.45, 2.85, PAV_D - 0.45);
  addCyl(gNight, mats.nightSoft, PX + 0.25, Y_PAV_ROOF + 1.46, PZ + 1.65, 1.32, 0.10);

  // Wraparound 420 m² Outdoor Terrace Landscaping, Lounge Tables & Parasols (verified on LandsD Z20 ortho!)
  // Lush green planter troughs along SE (+Z) & NE (+X) perimeter terraces
  for (const [lx, lz, lw, ld] of [
    [-12.0, 11.8, 12.0, 1.3], [ 2.0, 11.8, 11.5, 1.3], [14.0, 11.8, 9.5, 1.3],
    [ 22.8,  4.0, 1.3, 9.0], [22.8, -6.0, 1.3, 8.0],
    [-22.8,  0.0, 1.2, 16.0], [ 0.0, -12.0, 32.0, 1.2],
  ]) {
    addBox(gRooftop, mats.whiteWarm, lx, Y_ROOF_DECK + 0.42, lz, lw, 0.84, ld);
    addBox(gPlant, mats.hedgeDark, lx, Y_ROOF_DECK + 1.15, lz, lw - 0.22, 0.95, ld - 0.22);
  }
  // Outdoor terrace dining tables, bronze chairs & cream parasols along SE & NE terraces
  for (const [tx, tz, hasParasol] of [
    [-13.5, 9.6, true], [-7.5, 9.6, false], [-1.5, 9.6, true], [4.5, 9.6, false], [10.5, 9.6, true], [16.5, 9.6, true],
    [19.5, 5.2, true], [19.5, 0.2, false], [19.5, -4.8, true],
  ]) {
    addCyl(gRooftop, mats.bronzeDark, tx, Y_ROOF_DECK + 0.38, tz, 0.08, 0.76);
    addCyl(gRooftop, mats.lobbyMarble, tx, Y_ROOF_DECK + 0.78, tz, 0.62, 0.06);
    if (hasParasol) {
      addCyl(gRooftop, mats.bronze, tx, Y_ROOF_DECK + 1.40, tz, 0.04, 2.65);
      addCyl(gRooftop, mats.whiteWarm, tx, Y_ROOF_DECK + 2.68, tz, 1.45, 0.14);
    }
  }

  // =========================================================================
  // 3. SOARING 3-STOREY WHITE CURVED COLONNADE ARCHES & "THE ARCHES" LOGGIA
  // =========================================================================
  const geoArch = window.theMurrayColonnadeArch(T);
  const geoCornerArch = window.theMurrayCornerArch(T);

  // 22 outer curved colonnade arches (7 SE + 7 NW + 4 NE + 4 SW — identical in mapExterior & viewer!)
  for (let i = 0; i < 7; i++) {
    const ax = -22.61 + (i + 0.5) * ARCH_L;
    pushInst(gArches, geoArch, mats.whitePanel, ax, Y_FORECOURT, HZ, 1, 1, 1, 0, 0, 0);
    pushInst(gArches, geoArch, mats.whitePanel, ax, Y_FORECOURT, -HZ, 1, 1, 1, 0, PI, 0);
  }
  const shortArchScale = ARCH_S / ARCH_L; // 5.88 / 6.46 = 0.91022
  for (let j = 0; j < 4; j++) {
    const az = -11.76 + (j + 0.5) * ARCH_S;
    pushInst(gArches, geoArch, mats.whitePanel, HX, Y_FORECOURT, az, shortArchScale, 1, 1, 0, PI / 2, 0);
    pushInst(gArches, geoArch, mats.whitePanel, -HX, Y_FORECOURT, az, shortArchScale, 1, 1, 0, -PI / 2, 0);
  }

  // 4 monolithic 45-degree chamfered corner arch piers (det=+1 pure rotations!)
  for (const [cx, cz, ry] of cornerPlacements) {
    pushInst(gArches, geoCornerArch, mats.whitePanel, cx, Y_FORECOURT, cz, 1, 1, 1, 0, ry, 0);
  }

  // 3b. Open Vaulted Colonnade Loggia Interior (4.6 m deep open gallery!)
  // Soffit slab above loggia at y = 14.18 m + iconic 45-degree diagonal waffle coffered beams (murray_arches_2018.jpg!)
  const loggiaCeiling = new T.Mesh(
    makeChamferedPrism(HX - 0.80, HZ - 0.80, 1.55, 14.18, Y_ARCH_TOP - 0.02),
    mats.whiteWarm
  );
  gArches.add(loggiaCeiling);

  // 45-degree diagonal waffle-slab ceiling coffers inside SE (+Z) and NW (-Z) colonnade galleries!
  for (const side of [-1, 1]) {
    const gz = side * (HZ - 2.95);
    for (let x = -22.0; x <= 22.0; x += 2.2) {
      addBox(gArches, mats.white, x, 14.00, gz, 4.4, 0.36, 0.16, PI / 4);
      addBox(gArches, mats.white, x, 14.00, gz, 4.4, 0.36, 0.16, -PI / 4);
    }
  }
  for (const side of [-1, 1]) {
    const gx = side * (HX - 2.95);
    for (let z = -10.5; z <= 10.5; z += 2.2) {
      addBox(gArches, mats.white, gx, 14.00, z, 0.16, 0.36, 4.4, PI / 4);
      addBox(gArches, mats.white, gx, 14.00, z, 0.16, 0.36, 4.4, -PI / 4);
    }
  }

  // Suspended circular champagne-bronze ring chandeliers hanging inside EVERY arch bay (murray_arches_2018.jpg & July2022!)
  const geoRing = new T.TorusGeometry(0.92, 0.055, 8, 24);
  geoRing.rotateX(PI / 2);
  function addChandelier(x, z, yRing) {
    addCyl(gArches, mats.bronzeDark, x, (14.15 + yRing) * 0.5, z, 0.018, 14.15 - yRing);
    pushInst(gArches, geoRing, mats.bronze, x, yRing, z, 1, 1, 1);
    // Delicate cross spokes inside bronze ring
    addBox(gArches, mats.bronzeDark, x, yRing, z, 1.80, 0.03, 0.03);
    addBox(gArches, mats.bronzeDark, x, yRing, z, 0.03, 0.03, 1.80);
    // Warm golden glow ring at night!
    pushInst(gNight, geoRing, mats.nightArch, x, yRing - 0.03, z, 0.96, 0.7, 0.96);
  }
  for (let i = 0; i < 7; i++) {
    const ax = -22.61 + (i + 0.5) * ARCH_L;
    addChandelier(ax, HZ - 2.80, 11.75);
    addChandelier(ax, -HZ + 2.80, 11.75);
  }
  for (let j = 0; j < 4; j++) {
    const az = -11.76 + (j + 0.5) * ARCH_S;
    addChandelier(HX - 2.80, az, 11.75);
    addChandelier(-HX + 2.80, az, 11.75);
  }

  // 3c. Iconic Sloping White-and-Bronze Marble Ramp inside SE (+Z) Arches (murray_arches_2018.jpg & Murray_Building.jpg!)
  // Climbs smoothly from SW (x=-19.5, y=3.82) to NE (x=+19.5, y=7.45) inside the 4.6 m deep SE vaulted gallery!
  const rampLen = 38.0;
  const rampRise = 3.55;
  const rampAng = Math.atan2(rampRise, rampLen); // +5.34 deg climb toward +X
  const rampMidY = Y_FORECOURT + rampRise * 0.5;
  const rampZ = HZ - 2.95; // z = +11.95 (centered cleanly inside the SE vaulted loggia!)
  addBox(gArches, mats.forecourt, -0.5, rampMidY - 0.14, rampZ, rampLen, 0.28, 2.75, 0, 0, rampAng);
  // Crisp white-and-bronze waist-high parapet side curbs lining both sides of the ramp (murray_arches_2018.jpg!)
  for (const dz of [-1.42, 1.42]) {
    addBox(gArches, mats.whitePanel, -0.5, rampMidY + 0.45, rampZ + dz, rampLen, 1.05, 0.26, 0, 0, rampAng);
    addBox(gArches, mats.bronze, -0.5, rampMidY + 1.01, rampZ + dz, rampLen + 0.08, 0.09, 0.30, 0, 0, rampAng);
    addBox(gArches, mats.bronze, -0.5, rampMidY - 0.05, rampZ + dz, rampLen + 0.08, 0.12, 0.30, 0, 0, rampAng);
  }

  // 3d. Recessed Inner Hotel Lobby Core (set back 4.6 m from outer arch faces: x in [-20.8,+20.8], z in [-10.3,+10.3])
  // Ground + UG/F glazed lobby & white/bronze upper gallery spandrel (matching murray_july2022_03.jpg & murray_dropoff_2018.jpg!)
  const IN_HX = HX - 4.75; // 21.00 m
  const IN_HZ = HZ - 4.65; // 10.25 m
  // Lower lobby marble/glass perimeter (y = 3.80 .. 8.30)
  addBox(gArches, mats.glassClear, 0, 6.05, IN_HZ, IN_HX * 2, 4.50, 0.12);
  addBox(gArches, mats.glassClear, 0, 6.05, -IN_HZ, IN_HX * 2, 4.50, 0.12);
  addBox(gArches, mats.glassClear, IN_HX, 6.05, 0, 0.12, 4.50, IN_HZ * 2);
  addBox(gArches, mats.glassClear, -IN_HX, 6.05, 0, 0.12, 4.50, IN_HZ * 2);
  // Warm bronze window mullions & header/transom bands on inner lobby glazing
  addBox(gArches, mats.bronze, 0, 8.28, IN_HZ + 0.06, IN_HX * 2 + 0.2, 0.24, 0.20);
  addBox(gArches, mats.bronze, 0, 8.28, -IN_HZ - 0.06, IN_HX * 2 + 0.2, 0.24, 0.20);
  addBox(gArches, mats.bronze, IN_HX + 0.06, 8.28, 0, 0.20, 0.24, IN_HZ * 2 + 0.2);
  addBox(gArches, mats.bronze, -IN_HX - 0.06, 8.28, 0, 0.20, 0.24, IN_HZ * 2 + 0.2);
  for (let i = -9; i <= 9; i++) {
    const mx = i * 2.25;
    addBox(gArches, mats.bronze, mx, 6.05, IN_HZ + 0.04, 0.12, 4.50, 0.18);
    addBox(gArches, mats.bronze, mx, 6.05, -IN_HZ - 0.04, 0.12, 4.50, 0.18);
  }
  // White architectural mid-spandrel band inside all 4 colonnade inner walls (y = 8.40 .. 10.25, sealing lobby core cleanly!)
  addBox(gArches, mats.whitePanel, 0, 9.28, IN_HZ + 0.04, IN_HX * 2 + 0.2, 1.95, 0.24);
  addBox(gArches, mats.bronze, 0, 10.24, IN_HZ + 0.06, IN_HX * 2 + 0.2, 0.14, 0.28);
  addBox(gArches, mats.whitePanel, 0, 9.28, -IN_HZ - 0.08, IN_HX * 2 + 0.2, 1.95, 0.24);
  addBox(gArches, mats.bronze, 0, 10.24, -IN_HZ - 0.10, IN_HX * 2 + 0.2, 0.14, 0.28);
  addBox(gArches, mats.whitePanel, IN_HX + 0.08, 9.28, 0, 0.24, 1.95, IN_HZ * 2 + 0.2);
  addBox(gArches, mats.whitePanel, -IN_HX - 0.08, 9.28, 0, 0.24, 1.95, IN_HZ * 2 + 0.2);
  // Upper loggia bronze-paneled gallery wall behind the arched vaults (y = 10.25 .. 14.18)
  addBox(gArches, mats.lobbyMarble, 0, 12.20, 0, IN_HX * 2 - 0.4, 3.96, IN_HZ * 2 - 0.4);
  // Interior lobby marble walls, reception desk & timber ceiling visible through the clear glass!
  addBox(gArches, mats.lobbyMarble, 0, 6.00, 0, IN_HX * 2 - 3.6, 4.40, IN_HZ * 2 - 3.6);
  addBox(gArches, mats.timber, 0, 8.05, 0, IN_HX * 2 - 0.4, 0.20, IN_HZ * 2 - 0.4);
  // Warm interior lobby & arch soffit uplight at night (clearly illuminating all 22 soaring white arches!)
  addBox(gNight, mats.nightWarm, 0, 6.20, IN_HZ + 0.16, IN_HX * 1.92, 3.9, 0.10);
  addBox(gNight, mats.nightWarm, 0, 6.20, -IN_HZ - 0.16, IN_HX * 1.92, 3.9, 0.10);
  addBox(gNight, mats.nightWarm, IN_HX + 0.16, 6.20, 0, 0.10, 3.9, IN_HZ * 1.85);
  addBox(gNight, mats.nightWarm, -IN_HX - 0.16, 6.20, 0, 0.10, 3.9, IN_HZ * 1.85);
  addBox(gNight, mats.nightArch, 0, 11.45, IN_HZ + 0.16, IN_HX * 1.90, 2.2, 0.10);
  addBox(gNight, mats.nightArch, 0, 11.45, -IN_HZ - 0.16, IN_HX * 1.90, 2.2, 0.10);
  addBox(gNight, mats.nightArch, IN_HX + 0.16, 11.45, 0, 0.10, 2.2, IN_HZ * 1.80);
  addBox(gNight, mats.nightArch, -IN_HX - 0.16, 11.45, 0, 0.10, 2.2, IN_HZ * 1.80);

  // SE Drop-Off Lobby Main Double Bronze Entrance Portal (tucked cleanly flush behind the sloping ramp!)
  addBox(gArches, mats.bronze, -3.23, 5.70, IN_HZ + 0.07, 4.2, 3.80, 0.14);
  addBox(gArches, mats.lobbyDark, -3.23, 5.55, IN_HZ + 0.10, 3.5, 3.45, 0.10);
  // Black monolithic valet concierge desk under the SE arches
  addBox(gArches, mats.lobbyDark, -9.2, Y_FORECOURT + 0.56, HZ + 0.45, 1.85, 1.12, 0.72);
  addBox(gArches, mats.bronze, -9.2, Y_FORECOURT + 1.13, HZ + 0.45, 1.90, 0.04, 0.76);

  // NW Garden Road Pedestrian Lobby Entrance centered behind Arch #4 (x = 0, murray_july2022_03.jpg!)
  addBox(gArches, mats.bronze, 0, 5.75, -IN_HZ - 0.24, 4.8, 3.90, 0.36);
  addBox(gArches, mats.timber, 0, 7.65, -IN_HZ - 1.10, 4.6, 0.14, 1.80);
  addBox(gArches, mats.bronzeDark, -1.0, 5.45, -IN_HZ - 0.30, 0.08, 3.25, 0.18);
  addBox(gArches, mats.bronzeDark,  1.0, 5.45, -IN_HZ - 0.30, 0.08, 3.25, 0.18);

  // =========================================================================
  // 4. COTTON TREE DRIVE FORECOURT, ELEVATED BRIDGE, PAVILION & PODIUM
  // =========================================================================
  // 4a. Main elevated G/F forecourt deck (y = 3.80 m) under the tower & SE drop-off zone
  addBox(gPodium, mats.whitePanel, 0, Y_FORECOURT * 0.5, 0, HX * 2 + 1.2, Y_FORECOURT, HZ * 2 + 1.2);
  // Diagonal-tiled vehicular drop-off forecourt plaza along SE (+Z) facade (x in [-26,+26], z in [+14.9,+26.2])
  addBox(gPodium, mats.forecourt, 0, Y_FORECOURT - 0.18, 20.55, 53.0, 0.36, 11.4);
  addBox(gPodium, mats.whitePanel, 0, (Y_FORECOURT - 0.36) * 0.5, 20.55, 52.6, Y_FORECOURT - 0.36, 11.0);

  // Smooth 36-segment continuous curved vehicular arrival ramp on SW (-X) end curving up from street (y=0.2) to forecourt (y=3.80)
  // Verified on LandsD Z20 cadastral map: wraps cleanly inside x in [-38.5, -24.5], z in [+5.5, +27.5] with ZERO stair-stepping!
  function buildCurvedRibbon(segs, rIn, rOut, yBotFn, yTopFn, mat, parent) {
    const pos = [], idx = [];
    const a0 = PI * 0.48, a1 = PI * 1.24;
    const cx = -27.5, cz = 16.5;
    for (let i = 0; i <= segs; i++) {
      const t = i / segs;
      const a = a0 + t * (a1 - a0);
      const ca = Math.cos(a), sa = Math.sin(a);
      const yb = yBotFn(t), yt = yTopFn(t);
      const xIn = cx + ca * rIn, zIn = cz + sa * rIn * 1.08;
      const xOut = cx + ca * rOut, zOut = cz + sa * rOut * 1.08;
      // 4 vertices per cross-section ring: 0=inBot, 1=outBot, 2=outTop, 3=inTop
      pos.push(xIn, yb, zIn, xOut, yb, zOut, xOut, yt, zOut, xIn, yt, zIn);
    }
    for (let i = 0; i < segs; i++) {
      const o0 = i * 4, o1 = (i + 1) * 4;
      // Top surface (+Y outward)
      idx.push(o0 + 3, o1 + 2, o0 + 2, o0 + 3, o1 + 3, o1 + 2);
      // Outer curved wall (outward away from curve center)
      idx.push(o0 + 1, o1 + 2, o1 + 1, o0 + 1, o0 + 2, o1 + 2);
      // Inner curved wall (toward curve center)
      idx.push(o0 + 0, o1 + 3, o0 + 3, o0 + 0, o1 + 0, o1 + 3);
      // Bottom surface (-Y outward)
      idx.push(o0 + 0, o1 + 1, o1 + 0, o0 + 0, o0 + 1, o1 + 1);
    }
    // Start & end caps
    const e = segs * 4;
    idx.push(0, 2, 1, 0, 3, 2);
    idx.push(e + 0, e + 2, e + 3, e + 0, e + 1, e + 2);
    const g = new T.BufferGeometry();
    g.setAttribute("position", new T.Float32BufferAttribute(pos, 3));
    g.setIndex(idx);
    g.computeVertexNormals();
    parent.add(new T.Mesh(g, mat));
  }
  const rampY = t => 0.18 + t * (Y_FORECOURT - 0.18);
  // Solid curved concrete substructure + smooth continuous paved roadway + outer white/bronze parapet!
  buildCurvedRibbon(32, 5.2, 10.6, () => 0.0, t => rampY(t) - 0.16, mats.whitePanel, gPodium);
  buildCurvedRibbon(32, 5.15, 10.65, t => rampY(t) - 0.16, t => rampY(t), mats.forecourt, gPodium);
  buildCurvedRibbon(32, 10.32, 10.74, t => rampY(t), t => rampY(t) + 1.08, mats.whitePanel, gPodium);
  buildCurvedRibbon(32, 10.28, 10.78, t => rampY(t) + 1.08, t => rampY(t) + 1.18, mats.bronze, gPodium);
  buildCurvedRibbon(32, 10.28, 10.78, t => rampY(t) - 0.04, t => rampY(t) + 0.06, mats.bronze, gPodium);

  // Curved dark-granite planter island under the champagne-bronze bridge (murray_dropoff_2018.jpg!)
  addBox(gPodium, mats.graniteDark, 14.2, Y_FORECOURT + 0.52, 23.2, 8.8, 1.04, 4.4);
  addCyl(gPodium, mats.graniteDark, 9.8, Y_FORECOURT + 0.52, 23.2, 2.20, 1.04);
  addBox(gPlant, mats.hedgeDark, 14.0, Y_FORECOURT + 1.25, 23.2, 7.6, 0.65, 3.2);
  addCyl(gPlant, mats.hedgeDark, 9.8, Y_FORECOURT + 1.25, 23.2, 1.85, 0.65);

  // 4b. Elevated Champagne-Bronze & Glass Pedestrian Walkway Bridge (y = 7.50 m, murray_dropoff_2018.jpg!)
  // Longitudinal promenade along SE edge of forecourt (x in [-15.8, +9.2], z = +26.4),
  // grounded solidly on a continuous white stone retaining/gallery wall down to y=0 (zero mid-air cantilever!)
  // with a grounded SW stair & stepped landing descending smoothly to the y=3.80 m forecourt deck.
  addBox(gPodium, mats.whitePanel, -3.3, (Y_BRIDGE - 0.96) * 0.5, 26.65, 25.0, Y_BRIDGE - 0.96, 2.15);
  addBox(gPodium, mats.bronze, -3.3, 4.92, 25.56, 25.2, 0.14, 0.14);
  addBox(gPodium, mats.whitePanel, -3.3, Y_BRIDGE - 0.48, 26.4, 25.4, 0.88, 2.65);
  addBox(gPodium, mats.bronze, -3.3, Y_BRIDGE - 0.96, 26.4, 25.6, 0.14, 2.75);
  addBox(gPodium, mats.bronze, -3.3, Y_BRIDGE + 0.02, 26.4, 25.6, 0.12, 2.75);
  addBox(gPodium, mats.terraceDeck, -3.3, Y_BRIDGE + 0.06, 26.4, 25.0, 0.08, 2.40);
  // Frameless glass balustrade along forecourt-facing edge
  addBox(gPodium, mats.glassRail, -3.3, Y_BRIDGE + 0.65, 25.12, 25.0, 1.12, 0.05);
  addBox(gPodium, mats.bronze, -3.3, Y_BRIDGE + 1.22, 25.12, 25.1, 0.05, 0.08);
  // Grounded SW stair & stepped landing connecting the SW end of the walkway (x=-15.8, y=7.50)
  // cleanly down to the forecourt terrace (x=-21.2, y=3.80) — zero abrupt floating dead-end!
  for (let s = 0; s < 10; s++) {
    const sx = -16.1 - s * 0.48;
    const syTop = Y_BRIDGE - (s + 0.5) * ((Y_BRIDGE - Y_FORECOURT) / 10);
    addBox(gPodium, mats.sidewalk, sx, syTop * 0.5, 26.4, 0.54, syTop, 2.40);
  }
  // Stepped white-and-bronze cheek walls framing the SW walkway stair solidly down to y=0
  for (const dz of [-1.28, 1.28]) {
    addBox(gPodium, mats.whitePanel, -18.5, 3.15, 26.4 + dz, 5.4, 6.30, 0.24);
    addBox(gPodium, mats.bronze, -18.5, 6.34, 26.4 + dz, 5.45, 0.08, 0.28);
  }
  addBox(gPodium, mats.forecourt, -21.8, Y_FORECOURT * 0.5, 26.4, 2.0, Y_FORECOURT, 2.95);

  // Iconic transverse champagne-bronze bridge crossing OVER the drop-off driveway into the SE arches!
  // Supported by crisp white cylindrical pier at (x=7.2, z=22.4) (1:1 from murray_dropoff_2018.jpg!)
  const BR_X = 6.60;
  addBox(gPodium, mats.bronze, BR_X, Y_BRIDGE - 0.42, 20.1, 2.95, 0.84, 11.2);
  addBox(gPodium, mats.terraceDeck, BR_X, Y_BRIDGE + 0.04, 20.1, 2.70, 0.08, 11.0);
  addBox(gPodium, mats.glassRail, BR_X - 1.40, Y_BRIDGE + 0.64, 20.1, 0.05, 1.12, 10.6);
  addBox(gPodium, mats.glassRail, BR_X + 1.40, Y_BRIDGE + 0.64, 20.1, 0.05, 1.12, 10.6);
  addBox(gPodium, mats.bronze, BR_X - 1.40, Y_BRIDGE + 1.21, 20.1, 0.08, 0.05, 10.7);
  addBox(gPodium, mats.bronze, BR_X + 1.40, Y_BRIDGE + 1.21, 20.1, 0.08, 0.05, 10.7);
  // Crisp white cylindrical bridge pier standing on forecourt floor (murray_dropoff_2018.jpg!)
  addCyl(gPodium, mats.white, BR_X + 0.65, (Y_FORECOURT + Y_BRIDGE - 0.84) * 0.5, 22.3, 0.44, Y_BRIDGE - 0.84 - Y_FORECOURT);

  // 4c. Raised Square Structural Void & Deck framing the Heritage Cassia javanica Tree (LandsD Z20!)
  // Deck surrounds the 6.5 x 6.5 m square tree well centered at (TREE_X=12.5, TREE_Z=22.8) at y = 7.40 m!
  const WELL_H = 3.25; // half-size of 6.5 m square opening
  // 4 bronze-and-glass framed parapet curbs around the tree void opening
  addBox(gPodium, mats.whitePanel, TREE_X, Y_BRIDGE - 0.45, TREE_Z + WELL_H + 0.55, 8.8, 0.90, 1.10);
  addBox(gPodium, mats.whitePanel, TREE_X + WELL_H + 0.55, Y_BRIDGE - 0.45, TREE_Z, 1.10, 0.90, 7.6);
  addBox(gPodium, mats.whitePanel, TREE_X, Y_BRIDGE - 0.45, TREE_Z - WELL_H - 0.45, 7.6, 0.90, 0.90);
  addBox(gPodium, mats.bronze, TREE_X, Y_BRIDGE + 0.04, TREE_Z + WELL_H + 0.08, 6.7, 0.10, 0.18);
  addBox(gPodium, mats.bronze, TREE_X, Y_BRIDGE + 0.04, TREE_Z - WELL_H - 0.08, 6.7, 0.10, 0.18);
  addBox(gPodium, mats.bronze, TREE_X + WELL_H + 0.08, Y_BRIDGE + 0.04, TREE_Z, 0.18, 0.10, 6.7);
  addBox(gPodium, mats.bronze, TREE_X - WELL_H - 0.08, Y_BRIDGE + 0.04, TREE_Z, 0.18, 0.10, 6.7);
  // Glass guardrails encircling the tree well void
  addBox(gPodium, mats.glassRail, TREE_X, Y_BRIDGE + 0.60, TREE_Z + WELL_H + 0.08, 6.6, 1.05, 0.05);
  addBox(gPodium, mats.glassRail, TREE_X, Y_BRIDGE + 0.60, TREE_Z - WELL_H - 0.08, 6.6, 1.05, 0.05);
  addBox(gPodium, mats.glassRail, TREE_X + WELL_H + 0.08, Y_BRIDGE + 0.60, TREE_Z, 0.05, 1.05, 6.6);
  addBox(gPodium, mats.glassRail, TREE_X - WELL_H - 0.08, Y_BRIDGE + 0.60, TREE_Z, 0.05, 1.05, 6.6);
  // Dark soil & granite planter pit at bottom of tree well (y = 3.20 m)
  addBox(gPodium, mats.graniteDark, TREE_X, 1.75, TREE_Z, 6.4, 3.50, 6.4);
  addBox(gPlant, mats.soil, TREE_X, TREE_Y0 + 0.10, TREE_Z, 5.8, 0.22, 5.8);

  // 4d. Cotton Tree Terrace / The Pavilion (Glass & Bronze Podium Dining Pavilion + Gridded Skylight Roof!)
  // Verified directly on LandsD Z20 ortho imagery: x in [-2.5, +26.5], z in [+27.8, +35.6]!
  const CT_X = 12.0, CT_Z = 31.6, CT_W = 29.0, CT_D = 7.6;
  const CT_BASE = 4.90, CT_TOP = 8.65;
  // Lower white stone-paneled podium wall with curved NE-SE corner facing Cotton Tree Drive (murray_cottontree_2020_01.jpg!)
  addBox(gPodium, mats.whitePanel, CT_X - 1.5, CT_BASE * 0.5, CT_Z - 0.2, CT_W + 4.0, CT_BASE, CT_D + 1.8);
  // Curved NE/SE podium corner drum + upper/lower champagne-gold trim bands (1:1 from murray_cottontree_2020_01.jpg!)
  addCyl(gPodium, mats.whitePanel, 26.8, CT_BASE * 0.5, 31.5, 4.4, CT_BASE);
  addCyl(gPodium, mats.bronze, 26.8, CT_BASE + 0.08, 31.5, 4.50, 0.22);
  addCyl(gPodium, mats.whitePanel, 26.8, CT_BASE + 0.11, 31.5, 4.38, 0.18); // clean white stone top cap inside bronze rim!
  addCyl(gPodium, mats.bronze, 26.8, 2.35, 31.5, 4.48, 0.18);
  addBox(gPodium, mats.bronze, CT_X - 1.5, CT_BASE + 0.08, CT_Z + CT_D * 0.5 + 0.78, CT_W + 3.8, 0.22, 0.18);
  addBox(gPodium, mats.bronze, CT_X - 1.5, 2.35, CT_Z + CT_D * 0.5 + 0.76, CT_W + 3.8, 0.18, 0.16);
  // Vehicular drive-under exit portal along NE podium edge (visible bottom-right of murray_cottontree_2020_01.jpg!)
  addBox(gPodium, mats.lobbyDark, 29.0, 1.90, 23.2, 4.6, 3.80, 6.2);
  addBox(gPodium, mats.whitePanel, 28.6, 4.55, 23.2, 5.4, 1.50, 8.8);
  addBox(gPodium, mats.bronze, 28.6, 5.36, 23.2, 5.5, 0.18, 9.0);
  addBox(gPodium, mats.bronze, 28.6, 3.85, 23.2, 5.5, 0.16, 9.0);

  // Manicured dark-green boxwood hedge atop Cotton Tree Drive curved podium parapet (murray_cottontree_2020_01.jpg!)
  addBox(gPlant, mats.hedgeDark, 14.0, CT_BASE + 0.92, CT_Z + CT_D * 0.5 + 0.35, 24.5, 1.65, 1.25);
  addCyl(gPlant, mats.hedgeDark, 26.8, CT_BASE + 0.92, 31.5, 3.85, 1.65);

  // Sleek bronze-framed Cotton Tree Terrace Glass Pavilion + gridded translucent skylight roof!
  const pavH = CT_TOP - CT_BASE;
  const pavY = CT_BASE + pavH * 0.5;
  addBox(gPodium, mats.glassClear, CT_X, pavY, CT_Z, CT_W, pavH, CT_D);
  addBox(gPodium, mats.lobbyMarble, CT_X, CT_BASE + 0.12, CT_Z, CT_W - 0.5, 0.22, CT_D - 0.5);
  addBox(gPodium, mats.timber, CT_X, pavY - 0.2, CT_Z, CT_W - 4.0, pavH - 0.6, CT_D - 3.0);
  // Gridded translucent skylight glass roof matching LandsD Z20 ortho!
  addBox(gPodium, mats.skylightGlass, CT_X, CT_TOP + 0.08, CT_Z, CT_W + 0.6, 0.16, CT_D + 0.6);
  for (let i = 0; i <= 10; i++) {
    const rx = CT_X - CT_W * 0.5 + (i / 10) * CT_W;
    addBox(gPodium, mats.bronze, rx, CT_TOP + 0.14, CT_Z, 0.14, 0.22, CT_D + 0.7);
    addBox(gPodium, mats.bronze, rx, pavY, CT_Z + CT_D * 0.5 + 0.02, 0.12, pavH, 0.14);
    addBox(gPodium, mats.bronze, rx, pavY, CT_Z - CT_D * 0.5 - 0.02, 0.12, pavH, 0.14);
  }
  for (const dz of [-CT_D * 0.5, 0, CT_D * 0.5]) {
    addBox(gPodium, mats.bronze, CT_X, CT_TOP + 0.14, CT_Z + dz, CT_W + 0.7, 0.22, 0.14);
  }
  addBox(gNight, mats.nightSoft, CT_X, CT_TOP - 0.35, CT_Z, CT_W - 1.4, 0.20, CT_D - 1.4);

  // =========================================================================
  // 5. HERITAGE OLD & VALUABLE CASSIA JAVANICA TREE (BLENDER TRUNK + BLOSSOMS!)
  // =========================================================================
  const geoCassia = window.theMurrayCassiaTrunk(T);
  const cassiaMesh = new T.Mesh(geoCassia, mats.bark);
  cassiaMesh.position.set(TREE_X, TREE_Y0, TREE_Z);
  gPlant.add(cassiaMesh);

  // Real steel stabilization prop struts supporting the historic leaning trunk (visible in murray_cassia_2021.jpg!)
  addCyl(gPodium, mats.bronzeDark, TREE_X + 0.95, TREE_Y0 + 3.4, TREE_Z + 0.65, 0.08, 6.8, -0.14, 0.18);
  addCyl(gPodium, mats.bronzeDark, TREE_X - 1.15, TREE_Y0 + 3.8, TREE_Z + 0.90, 0.07, 7.2, -0.16, -0.15);

  // Layered airy feathery bipinnate emerald foliage + iconic spring cascading blush-pink & white Cassia blossoms!
  // Carefully anchored along the actual Blender branch endpoints (converting Blender (X,Y,Z) -> Three.js (X, Z, -Y))
  const sprayGeo = hk.spray(1969, 28);
  const boughAnchors = [
    // [dx, dy_from_TREE_Y0, dz, spread, bloomWeight]
    [-6.2,  8.2,  1.2, 2.8, 0.72], // SW cascading limb
    [-4.3,  8.8,  0.9, 2.7, 0.68],
    [-5.8, 10.4, -1.0, 2.6, 0.78], // Upper SW arch
    [ 1.3,  9.2,  6.1, 2.9, 0.85], // SE cascading blossom bough over Cotton Tree Drive!
    [ 0.4,  9.8,  4.1, 2.8, 0.75],
    [-4.2, 10.6,  4.6, 2.8, 0.80], // SE-SW sweeping bough
    [ 5.2, 11.8,  1.2, 2.9, 0.76], // NE soaring umbrella limb
    [ 3.1, 11.4,  0.8, 2.8, 0.70],
    [ 4.2, 12.1, -4.2, 2.6, 0.62], // NE-NW limb near arches
    [-4.4, 12.4, -4.6, 2.6, 0.65], // NW limb near SE arches
    [ 2.8, 14.3,  2.2, 3.0, 0.88], // High crown east blossom dome
    [-3.8, 14.3,  1.4, 3.0, 0.84], // High crown west blossom dome
    [ 0.8, 15.1, -1.5, 2.8, 0.82], // High apex crown
    [-0.6, 13.6,  0.5, 3.2, 0.72], // Central crown canopy
    [ 4.2, 10.0,  3.8, 2.5, 0.78], // Low east bough over terrace
  ];
  for (let i = 0; i < boughAnchors.length; i++) {
    const [ax, ay, az, sp, bw] = boughAnchors[i];
    // Feathery emerald-green bipinnate foliage sprays underneath & around branch
    for (let k = 0; k < 5; k++) {
      const a = rng() * PI * 2;
      const rr = (0.3 + rng() * 0.75) * sp;
      const sx = 1.65 + rng() * 1.15;
      const sy = 0.85 + rng() * 0.55;
      const sz = 1.65 + rng() * 1.15;
      const m = (k % 2 === 0) ? mats.leafGreen : mats.leafLight;
      pushInst(gPlant, sprayGeo, m,
        TREE_X + ax + Math.cos(a) * rr,
        TREE_Y0 + ay - 0.55 + (rng() - 0.35) * 1.6,
        TREE_Z + az + Math.sin(a) * rr,
        sx, sy, sz, (rng() - 0.5) * 0.35, rng() * PI * 2, (rng() - 0.5) * 0.35);
    }
    // Iconic cascading blush-pink & creamy-white Cassia javanica raceme blossom clusters draping over crown!
    const nBlossom = Math.round(5 * bw);
    for (let k = 0; k < nBlossom; k++) {
      const a = rng() * PI * 2;
      const rr = (0.25 + rng() * 0.85) * sp;
      const sx = 1.25 + rng() * 0.95;
      const sy = 1.05 + rng() * 0.85; // slightly pendulous raceme cascade!
      const sz = 1.25 + rng() * 0.95;
      const m = (rng() < 0.62) ? mats.blossomPink : mats.blossomCream;
      pushInst(gPlant, sprayGeo, m,
        TREE_X + ax + Math.cos(a) * rr,
        TREE_Y0 + ay + 0.25 + (rng() - 0.45) * 1.7,
        TREE_Z + az + Math.sin(a) * rr,
        sx, sy, sz, (rng() - 0.5) * 0.45, rng() * PI * 2, (rng() - 0.5) * 0.45);
    }
  }
  // Subtle warm uplight glow beneath & through the blooming Cassia canopy in night view
  addCyl(gNight, mats.nightSoft, TREE_X, Y_BRIDGE + 0.35, TREE_Z, 2.2, 0.16);
  const nightSph = new T.IcosahedronGeometry(1, 1);
  pushInst(gNight, nightSph, mats.nightPink, TREE_X - 0.8, TREE_Y0 + 11.8, TREE_Z + 1.4, 5.4, 2.6, 4.8);
  pushInst(gNight, nightSph, mats.nightPink, TREE_X + 2.4, TREE_Y0 + 13.0, TREE_Z - 0.6, 4.2, 2.2, 4.0);

  // =========================================================================
  // 6. GARDEN ROAD (NW -Z) PODIUM, ENTRANCE & NE STEPS / FOOTBRIDGE STUB
  // =========================================================================
  // White stone-paneled Garden Road podium retaining wall SPLIT CLEANLY around x in [-2.85, +2.85]
  // so the Arch #4 pedestrian entrance staircase opens unobstructed from Garden Road sidewalk!
  addBox(gPodium, mats.whitePanel, -14.80, 2.05, -19.2, 23.90, 4.10, 8.8); // SW wing (-26.75 .. -2.85)
  addBox(gPodium, mats.whitePanel,  14.80, 2.05, -19.2, 23.90, 4.10, 8.8); // NE wing (+2.85 .. +26.75)
  addBox(gPodium, mats.whitePanel,   0.00, Y_FORECOURT * 0.5, -16.45, 5.80, Y_FORECOURT, 3.30); // Upper landing behind steps
  // Smooth curved NE-NW corner drum facing Garden Road (white top deck + slim bronze outer rim + curved hedge!)
  addCyl(gPodium, mats.whitePanel, 25.4, 2.05, -20.2, 3.60, 4.10);
  addCyl(gPodium, mats.bronze, 25.4, 4.12, -20.2, 3.68, 0.16);
  addCyl(gPodium, mats.whitePanel, 25.4, 4.15, -20.2, 3.55, 0.14); // clean white top cap inside bronze rim!
  addCyl(gPodium, mats.bronze, 25.4, 1.55, -20.2, 3.66, 0.16);
  addCyl(gPlant, mats.hedgeDark, 25.4, 4.95, -20.2, 3.15, 1.55);
  // Horizontal champagne-gold trim bands split cleanly on left & right of Arch #4 open entrance portal
  addBox(gPodium, mats.bronze, -14.82, 4.16, -23.66, 23.95, 0.20, 0.16);
  addBox(gPodium, mats.bronze, -14.82, 1.55, -23.66, 23.95, 0.16, 0.14);
  addBox(gPodium, mats.bronze,  14.22, 4.16, -23.66, 22.75, 0.20, 0.16);
  addBox(gPodium, mats.bronze,  14.22, 1.55, -23.66, 22.75, 0.16, 0.14);
  // Crisp white-and-bronze cheek walls framing the open Arch #4 staircase
  for (const sx of [-2.95, 2.95]) {
    addBox(gPodium, mats.bronze, sx, 4.16, -20.85, 0.28, 0.16, 5.75);
    addBox(gPodium, mats.bronze, sx, 1.55, -20.85, 0.24, 0.14, 5.75);
  }

  // Continuous trimmed dark-green boxwood hedge along Garden Road terrace — with CLEAN BREAK at Arch #4 (x=0)!
  // Verified directly in murray_july2022_03.jpg & murray_garden_2021_01.jpg!
  addBox(gPlant, mats.hedgeDark, -14.5, 4.95, -22.2, 22.8, 1.75, 1.75);
  addBox(gPlant, mats.hedgeDark,  14.2, 4.95, -22.2, 22.2, 1.75, 1.75);
  // Organic top foliage sprays softening the manicured boxwood hedge tops along Garden Rd & Cotton Tree Dr
  for (let hx = -24.5; hx <= 24.5; hx += 2.6) {
    if (Math.abs(hx) < 3.6) continue;
    pushInst(gPlant, sprayGeo, mats.leafGreen, hx, 5.75, -22.2, 1.55, 0.52, 1.15, 0, hx * 0.9, 0);
  }
  for (let hx = 3.0; hx <= 26.0; hx += 2.6) {
    pushInst(gPlant, sprayGeo, mats.leafGreen, hx, CT_BASE + 1.65, CT_Z + CT_D * 0.5 + 0.35, 1.55, 0.52, 1.05, 0, hx * 1.1, 0);
  }
  // Flanking organic sculpted evergreen topiary bushes in stone planters framing Garden Rd entrance (x = +/-3.1)
  for (const sx of [-3.1, 3.1]) {
    addBox(gPodium, mats.whitePanel, sx, Y_FORECOURT + 0.45, -16.8, 1.30, 0.90, 1.30);
    addBox(gPodium, mats.bronze, sx, Y_FORECOURT + 0.92, -16.8, 1.34, 0.06, 1.34);
    for (let k = 0; k < 5; k++) {
      pushInst(gPlant, sprayGeo, k % 2 ? mats.leafLight : mats.leafGreen,
        sx + (k - 2) * 0.14, Y_FORECOURT + 1.45 + k * 0.32, -16.8 + ((k % 2) - 0.5) * 0.18,
        0.92, 0.72, 0.92, 0, k * 1.3, 0);
    }
  }
  // Open solid-backed granite pedestrian entrance steps climbing cleanly into Arch #4 (x in [-2.8, +2.8], z = -23.6 .. -18.1)
  for (let s = 0; s < 11; s++) {
    const hStep = (s + 1) * (Y_FORECOURT / 11);
    addBox(gPodium, mats.sidewalk, 0, hStep * 0.5, -23.35 + s * 0.50, 5.64, hStep, 0.54);
  }
  // Slender brushed-bronze stair handrail down the center of the open Garden Road entrance steps
  // Steps s=0..10 climb y = 0.345..3.800 m over z = -23.35..-18.35 m (slope +0.691 -> Three.js rx = -0.605 rad)
  addBox(gPodium, mats.bronze, 0, 3.02, -20.85, 0.06, 0.06, 6.10, 0, -0.605, 0);
  for (const [pz, py] of [[-23.35, 1.29], [-20.85, 3.02], [-18.35, 4.75]]) {
    addCyl(gPodium, mats.bronze, 0, py - 0.50, pz, 0.03, 1.00);
  }
  addBox(gPodium, mats.forecourt, 0, Y_FORECOURT - 0.12, -16.5, 52.0, 0.24, 4.2);

  // Garden Road sidewalk (trimmed strictly inside makeIslandGround!) & brushed-steel HK guard railings
  addBox(gGround, mats.sidewalk, -1.0, 0.08, -25.4, 58.0, 0.16, 3.5);
  for (let rx = -26.0; rx <= 26.0; rx += 2.2) {
    if (Math.abs(rx) < 3.0) continue; // Keep Garden Rd entrance opening clear!
    addCyl(gGround, mats.steel, rx, 0.62, -26.9, 0.028, 1.08);
  }
  addBox(gGround, mats.steel, -15.0, 1.12, -26.9, 23.0, 0.05, 0.05);
  addBox(gGround, mats.steel, -15.0, 0.58, -26.9, 23.0, 0.04, 0.04);
  addBox(gGround, mats.steel,  15.0, 1.12, -26.9, 23.0, 0.05, 0.05);
  addBox(gGround, mats.steel,  15.0, 0.58, -26.9, 23.0, 0.04, 0.04);

  // NE (+X) Grand Exterior Steps & Elevated Glazed Footbridge Stub (LandsD Z20 + Garden_Road_2021_01.jpg!)
  // Strictly inside x <= +35.0 so zero encroachment toward Champion Tower (x > +42)!
  for (let s = 0; s < 12; s++) {
    addBox(gPodium, mats.sidewalk, 28.4, 0.32 * (s + 0.5), -0.5 + s * 0.95, 3.6, 0.32, 1.05);
  }
  addBox(gPodium, mats.whitePanel, 30.3, 2.0, 5.2, 0.40, 4.0, 12.0);
  // Covered elevated footbridge stub exiting NE corner at y = 4.6..7.8 m (x in [26.0, 34.8], z = +13.0)
  addBox(gPodium, mats.whitePanel, 30.4, 4.45, 13.2, 8.8, 0.45, 3.4);
  addBox(gPodium, mats.glassClear, 30.4, 6.05, 13.2, 8.6, 2.85, 3.1);
  addBox(gPodium, mats.whitePanel, 30.4, 7.62, 13.2, 9.0, 0.32, 3.6);
  addBox(gPodium, mats.bronze, 30.4, 7.80, 13.2, 9.1, 0.08, 3.7);
  addCyl(gPodium, mats.white, 33.8, 2.15, 13.2, 0.36, 4.3);

  // =========================================================================
  // 7. ISLAND GROUND PLANE, CURBS & REAL PERMANENT BRONZE / STONE SIGNAGE
  // =========================================================================
  // Contoured site island paving slab matching LandsD Z20 curb lines (ZERO overlap with Cotton Tree Dr, Garden Rd, or neighbors!)
  gGround.add(new T.Mesh(makeIslandGround(-0.24, 0.0), mats.asphalt));
  // Contoured Cotton Tree Drive sidewalk strictly inside makeIslandGround (Shape Y = -z!)
  const ctWalkShape = new T.Shape();
  ctWalkShape.moveTo(-10.5, -35.6);
  ctWalkShape.lineTo( 28.5, -35.6);
  ctWalkShape.lineTo( 27.0, -38.4);
  ctWalkShape.lineTo( 10.0, -38.8);
  ctWalkShape.lineTo(-10.5, -36.5);
  ctWalkShape.closePath();
  const ctWalkGeo = new T.ExtrudeGeometry(ctWalkShape, {depth: 0.14, bevelEnabled: false, curveSegments: 1});
  ctWalkGeo.rotateX(-PI / 2);
  gGround.add(new T.Mesh(ctWalkGeo, mats.sidewalk));
  addBox(gGround, mats.sidewalk, 32.5, 0.04, 4.0, 4.4, 0.14, 48.0); // NE service lane sidewalk

  // Refined permanent signage (100% verified from real photos — ZERO invented signs!)
  function addPlaque(textLines, w, h, x, y, z, ry, bgHex, fgHex, borderHex, fontWeight = "600") {
    const tex = hk.canvas(1024, Math.max(128, Math.round(1024 * (h / w))), (c, cw, ch) => {
      if (bgHex) {
        c.fillStyle = bgHex;
        c.fillRect(0, 0, cw, ch);
      } else {
        c.clearRect(0, 0, cw, ch);
      }
      if (borderHex) {
        c.strokeStyle = borderHex;
        c.lineWidth = Math.max(4, ch * 0.04);
        c.strokeRect(8, 8, cw - 16, ch - 16);
      }
      c.fillStyle = fgHex;
      c.textAlign = "center";
      c.textBaseline = "middle";
      const n = textLines.length;
      for (let i = 0; i < n; i++) {
        const [txt, relSize, fam] = textLines[i];
        const fs = Math.round(ch * relSize);
        c.font = `${fontWeight} ${fs}px ${fam || '"Noto Sans HK","Helvetica Neue",sans-serif'}`;
        const py = ch * ((i + 0.5) / n);
        c.fillText(txt, cw / 2, py);
      }
    });
    const m = new T.Mesh(
      new T.PlaneGeometry(w, h),
      new T.MeshStandardMaterial({
        map: tex, transparent: !bgHex, roughness: 0.42, metalness: bgHex ? 0.25 : 0.65,
        polygonOffset: true, polygonOffsetFactor: -2,
      })
    );
    m.position.set(x, y, z);
    m.rotation.y = ry;
    gSignage.add(m);
  }

  // 1. Permanent brushed-bronze 'THE MURRAY' on Garden Road NW white podium wall (murray_garden_2021_01.jpg!)
  addPlaque([["T H E   M U R R A Y", 0.56, '"Helvetica Neue",Arial,sans-serif']],
    7.2, 1.05, 19.6, 3.18, -23.74, PI, null, "#6a512c", null, "600");

  // 2. Permanent brushed-bronze 'THE MURRAY' on Cotton Tree Drive SE curved podium wall (murray_cottontree_2020_01.jpg!)
  addPlaque([["T H E   M U R R A Y", 0.56, '"Helvetica Neue",Arial,sans-serif']],
    7.2, 1.05, 22.8, 3.68, 36.46, 0, null, "#644b28", null, "600");

  // 3. Permanent Cotton Tree Drive Forecourt Entrance Stone & Bronze Monument Sign
  //    ('THE MURRAY, HONG KONG / 香港美利酒店 / 紅棉路 22 號 22 Cotton Tree Drive')
  addBox(gSignage, mats.whitePanel, -21.2, Y_FORECOURT + 1.15, 24.4, 3.65, 2.30, 0.42, 0.28);
  addBox(gSignage, mats.bronze, -21.2, Y_FORECOURT + 2.33, 24.4, 3.74, 0.08, 0.48, 0.28);
  addBox(gSignage, mats.bronze, -21.2, Y_FORECOURT + 0.06, 24.4, 3.74, 0.12, 0.48, 0.28);
  addPlaque([
    ["THE MURRAY, HONG KONG", 0.24, '"Helvetica Neue",Arial,sans-serif'],
    ["香港美利酒店", 0.28, '"Noto Serif TC","Noto Sans HK",serif'],
    ["紅棉路 22 號  22 Cotton Tree Drive", 0.17, '"Noto Sans HK",sans-serif'],
  ], 3.30, 1.85, -21.14, Y_FORECOURT + 1.22, 24.63, 0.28, "#f3f1ea", "#5b472b", "#9b8055", "600");

  // 4. Authentic Hong Kong white-on-black / black-on-white street nameplates on street edges
  // Cotton Tree Drive street sign strictly inside contoured SE sidewalk
  addCyl(gSignage, mats.steel, 8.5, 1.35, 38.2, 0.04, 2.70);
  addBox(gSignage, mats.white, 8.5, 2.55, 38.2, 1.65, 0.52, 0.06);
  addPlaque([
    ["紅棉路", 0.42, '"Noto Sans HK",sans-serif'],
    ["COTTON TREE DRIVE", 0.28, 'Arial,sans-serif'],
  ], 1.56, 0.46, 8.5, 2.55, 38.24, 0, "#ffffff", "#181a1c", "#222528", "700");

  // Garden Road street sign at NW sidewalk
  addCyl(gSignage, mats.steel, -12.5, 1.35, -26.4, 0.04, 2.70);
  addBox(gSignage, mats.white, -12.5, 2.55, -26.4, 1.55, 0.52, 0.06);
  addPlaque([
    ["花園道", 0.42, '"Noto Sans HK",sans-serif'],
    ["GARDEN ROAD", 0.30, 'Arial,sans-serif'],
  ], 1.46, 0.46, -12.5, 2.55, -26.44, PI, "#ffffff", "#181a1c", "#222528", "700");

  // Subtle architectural street lamps strictly inside contoured Cotton Tree Drive & Garden Road sidewalks (clear of signage!)
  for (const [lx, lz] of [[-4.5, 36.8], [5.5, 37.8], [15.5, 37.8], [-18.0, -26.4], [10.0, -26.4]]) {
    addCyl(gGround, mats.steel, lx, 3.4, lz, 0.08, 6.8);
    addBox(gGround, mats.steel, lx, 6.75, lz + (lz > 0 ? 0.65 : -0.65), 0.16, 0.12, 1.45);
    addBox(gNight, mats.nightSoft, lx, 6.66, lz + (lz > 0 ? 1.15 : -1.15), 0.28, 0.08, 0.45);
  }

  // Contact ambient-occlusion shadows beneath key columns & podium bases
  hk.contact(gGround, 0, 0.04, 0, HX * 2 + 8, HZ * 2 + 12, 0.22);
  hk.contact(gPodium, BR_X + 0.65, Y_FORECOURT + 0.02, 22.3, 1.4, 1.4, 0.28);

  flushBatches();
};
