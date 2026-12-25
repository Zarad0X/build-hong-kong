// Aberdeen Promenade waterfront core architecture (shared map + close backbone):
// Wholesale Fish Market (auction canopy + 3-storey FMO Admin Block + stepped tower, Ref 08),
// Basketball Court, Sailing-Junk Viewing Deck, Sculpted Boat Pavilions, Chinese Chess Pavilion (象棋亭),
// Heritage Relief Wall, Maritime Playground, Bronze Fisherman Sculpture & Eastern Tensile-Sail Pergolas.
// Close-tier rich detailing lives in close/close-architecture.js!
window.buildAberdeenPromenade = k => {
  const {
    T, map, QUAY_Y, archGroup, pierGroup, groundGroup,
    m, v, cyl, box, cylinder, beam, mesh, quad, poly, prism,
  } = k;

  // =========================================================================
  // 1) ABERDEEN WHOLESALE FISH MARKET — AUCTION SHED + 3-STOREY FMO ADMIN BLOCK & TOWER (Ref 08, F0!)
  // =========================================================================
  const fmX0 = -134.0, fmX1 = -97.2, fmCx = (fmX0 + fmX1) * 0.5, fmLen = fmX1 - fmX0;
  const fmZ0 = -14.4, fmZ1 = -0.5, fmCz = (fmZ0 + fmZ1) * 0.5, fmW = fmZ1 - fmZ0;
  // Concrete fish-unloading apron & rear FMO service wall (keeps Probe 5 open at z=-4..-14.4, y=3.4!)
  box(pierGroup, m.fishConcrete, fmCx, QUAY_Y + 0.12, fmCz, fmLen, 0.24, fmW);
  box(pierGroup, m.fishConcrete, fmCx, QUAY_Y + 2.6, fmZ0 - 0.25, fmLen, 5.2, 0.5);
  box(pierGroup, m.fishConcrete, fmX1 + 0.15, QUAY_Y + 2.4, fmCz, 0.42, 4.8, fmW);
  const bayN = 6;
  for (let i = 0; i <= bayN; i++) {
    const bx = fmX0 + (fmLen * i) / bayN;
    cylinder(pierGroup, m.ironDark, bx, QUAY_Y + 2.75, fmZ1 - 0.55, 0.16, 5.5);
    cylinder(pierGroup, m.ironDark, bx, QUAY_Y + 2.75, fmZ0 + 0.55, 0.16, 5.5);
    if (!map) {
      beam(pierGroup, m.ironDark, v(bx, QUAY_Y + 5.3, fmZ0 + 0.4), v(bx, QUAY_Y + 7.1, fmCz), 0.14, 0.18);
      beam(pierGroup, m.ironDark, v(bx, QUAY_Y + 5.3, fmZ1 - 0.4), v(bx, QUAY_Y + 7.1, fmCz), 0.14, 0.18);
      beam(pierGroup, m.ironDark, v(bx, QUAY_Y + 5.25, fmZ0 + 0.5), v(bx, QUAY_Y + 5.25, fmZ1 - 0.5), 0.12, 0.12);
    }
  }
  // Pitched mint-green corrugated auction canopy roof (Ref 08)
  quad(pierGroup, m.fishRoof, [
    v(fmX0 - 0.6, QUAY_Y + 5.35, fmZ1 + 0.6), v(fmX1 + 0.6, QUAY_Y + 5.35, fmZ1 + 0.6),
    v(fmX1 + 0.6, QUAY_Y + 7.25, fmCz), v(fmX0 - 0.6, QUAY_Y + 7.25, fmCz),
  ], 0.25);
  quad(pierGroup, m.fishRoof, [
    v(fmX1 + 0.6, QUAY_Y + 5.35, fmZ0 - 0.6), v(fmX0 - 0.6, QUAY_Y + 5.35, fmZ0 - 0.6),
    v(fmX0 - 0.6, QUAY_Y + 7.25, fmCz), v(fmX1 + 0.6, QUAY_Y + 7.25, fmCz),
  ], 0.25);
  box(pierGroup, m.ironDark, fmCx, QUAY_Y + 7.30, fmCz, fmLen + 1.2, 0.14, 0.34);

  // 3-Storey Apricot Concrete FMO Office Main Block & Stepped West FMO Tower (Ref 08, F0!)
  // Positioned behind fmZ0=-14.4 so Probe 5 stays 100% open & unobstructed!
  const fmoMat = m.fmoApricot ?? m.fishConcrete;
  box(pierGroup, fmoMat, -116.5, QUAY_Y + 5.7, -19.2, 16.4, 11.4, 9.2);
  box(pierGroup, fmoMat, -112.2, QUAY_Y + 12.2, -18.2, 7.2, 2.0, 5.2); // rooftop stair penthouse
  // Lower connecting link & stepped concrete FMO Tower on right side of Ref 08 (-X side!)
  box(pierGroup, fmoMat, -126.8, QUAY_Y + 3.8, -19.2, 4.6, 7.6, 7.8);
  box(pierGroup, fmoMat, -131.6, QUAY_Y + 4.8, -19.0, 5.2, 9.6, 7.6);
  box(pierGroup, fmoMat, -131.6, QUAY_Y + 10.1, -19.0, 6.0, 1.15, 8.2); // stepped projecting crown band
  box(pierGroup, fmoMat, -131.6, QUAY_Y + 11.1, -19.0, 4.0, 0.95, 5.4);
  // Low concrete yard wall along Aberdeen Praya Road frontage (Ref 08)
  box(pierGroup, m.fishConcrete, fmCx, QUAY_Y + 0.62, -33.0, fmLen, 1.24, 0.36);

  if (map) {
    // Lightweight map-tier seafood trucks
    for (const [lx, col] of [[-129, m.hullBlue], [-121, m.hullWhite], [-113, m.hullBlue], [-105, m.hullDark]]) {
      box(pierGroup, col, lx, QUAY_Y + 1.45, -26.5, 5.6, 2.2, 2.3);
    }
  }

  // =========================================================================
  // 2) ABERDEEN PROMENADE BASKETBALL COURT (OSM way/705940996, x=-100..-82, z=-40..-12.5)
  // =========================================================================
  box(groundGroup, m.courtGreen, -91.0, QUAY_Y + 0.04, -26.4, 18.2, 0.08, 27.6);
  box(groundGroup, m.courtLine, -91.0, QUAY_Y + 0.09, -26.4, 15.6, 0.02, 0.14);
  for (const sx of [-98.8, -83.2]) box(groundGroup, m.courtLine, sx, QUAY_Y + 0.09, -26.4, 0.14, 0.02, 24.4);
  for (const sz of [-38.6, -14.2]) box(groundGroup, m.courtLine, -91.0, QUAY_Y + 0.09, sz, 15.6, 0.02, 0.14);
  for (const [hz, dir] of [[-37.8, 1], [-15.0, -1]]) {
    cylinder(archGroup, m.ironDark, -91.0, QUAY_Y + 1.65, hz, 0.09, 3.3);
    box(archGroup, m.stuccoWhite, -91.0, QUAY_Y + 3.1, hz + dir * 0.75, 1.8, 1.1, 0.08);
    box(archGroup, m.trawlerRed, -91.0, QUAY_Y + 2.85, hz + dir * 0.98, 0.48, 0.06, 0.48);
  }
  for (let i = 0; i <= 6; i++) {
    const fz = -39.5 + i * 4.4;
    cylinder(archGroup, m.ironDark, -100.2, QUAY_Y + 1.9, fz, 0.05, 3.8);
    cylinder(archGroup, m.ironDark, -81.8, QUAY_Y + 1.9, fz, 0.05, 3.8);
  }

  // =========================================================================
  // 3) SAILING-JUNK VIEWING DECK & PUBLIC TOILET ARCADE (Ref 03, F3 & F6!)
  // =========================================================================
  const deckX = -1.0, deckZ = -26.5, deckR = 11.4;
  const deckY = QUAY_Y + 3.95; // Preserves Probe 4 headroom!

  // Recessed ground-floor concrete core behind terracotta restroom arcade
  box(archGroup, m.concreteWarm, 0.8, QUAY_Y + 1.85, -31.8, 19.5, 3.7, 7.6);
  // Terracotta restroom wall with dark recessed doorway alcoves (Ref 03, F6!)
  box(archGroup, m.terracotta, -1.6, QUAY_Y + 1.80, -27.7, 4.2, 3.5, 0.32);
  box(archGroup, m.terracotta, 3.2, QUAY_Y + 1.80, -27.7, 2.2, 3.5, 0.32);
  box(archGroup, m.terracotta, 7.6, QUAY_Y + 1.80, -27.7, 3.2, 3.5, 0.32);
  box(archGroup, m.terracotta, 3.2, QUAY_Y + 3.15, -27.7, 11.4, 0.85, 0.32);
  // Shaded recessed restroom entry voids behind doorways
  box(archGroup, m.ironDark, 1.3, QUAY_Y + 1.35, -28.05, 1.9, 2.7, 0.25);
  box(archGroup, m.ironDark, 5.1, QUAY_Y + 1.35, -28.05, 1.9, 2.7, 0.25);

  const colMat = !map && m.butterflyCol ? m.butterflyCol : m.concreteWhite;
  for (let i = 0; i < 9; i++) {
    const ang = -0.25 + (Math.PI + 0.50) * (i / 8);
    const cx = deckX + Math.cos(ang) * (deckR - 0.85);
    const cz = deckZ + Math.sin(ang) * (deckR * 0.72);
    cylinder(archGroup, colMat, cx, QUAY_Y + 1.95, cz, 0.36, 3.9);
  }
  const deckPoly = [];
  for (let i = 0; i <= 14; i++) {
    const ang = (Math.PI * i) / 14;
    deckPoly.push([deckX + Math.cos(ang) * deckR, deckZ + Math.sin(ang) * (deckR * 0.78)]);
  }
  deckPoly.push([deckX - deckR - 4.2, -35.8], [deckX + deckR + 4.2, -35.8]);
  prism(archGroup, m.concreteWhite, deckPoly, deckY - 0.45, deckY, m.granite, 0.26);

  // Dense multi-bar WHITE horizontal Viewing Deck balustrades (Ref 03, F3!)
  const railW = m.railWhite ?? m.concreteWhite;
  for (let i = 0; i < 14; i++) {
    const a0 = (Math.PI * i) / 14, a1 = (Math.PI * (i + 1)) / 14;
    const p0 = v(deckX + Math.cos(a0) * (deckR - 0.22), deckY, deckZ + Math.sin(a0) * (deckR * 0.78 - 0.22));
    const p1 = v(deckX + Math.cos(a1) * (deckR - 0.22), deckY, deckZ + Math.sin(a1) * (deckR * 0.78 - 0.22));
    beam(archGroup, railW, p0.clone().setY(deckY + 1.08), p1.clone().setY(deckY + 1.08), 0.055, 0.055);
    if (!map) {
      for (const hOff of [0.18, 0.33, 0.48, 0.63, 0.78, 0.93]) {
        beam(archGroup, railW, p0.clone().setY(deckY + hOff), p1.clone().setY(deckY + hOff), 0.022, 0.022);
      }
      cylinder(archGroup, railW, p0.x, deckY + 0.55, p0.z, 0.032, 1.10);
    }
  }
  // Twin exterior concrete access stairs with dense white stair railings (Ref 03 & 09)
  for (const side of [-1, 1]) {
    const sx0 = deckX + side * (deckR + 0.4);
    const sx1 = deckX + side * (deckR + 7.8);
    const steps = map ? 5 : 14;
    for (let i = 0; i < steps; i++) {
      const t = i / (steps - 1);
      const sy = QUAY_Y + (deckY - QUAY_Y) * (1 - t);
      const sx = sx0 + (sx1 - sx0) * t;
      box(archGroup, m.concreteWhite, sx, QUAY_Y + (sy - QUAY_Y) * 0.5, -28.4, 0.68, sy - QUAY_Y, 3.2);
    }
    beam(archGroup, railW, v(sx0, deckY + 1.04, -26.85), v(sx1, QUAY_Y + 1.04, -26.85), 0.055, 0.055);
    if (!map) {
      for (const hOff of [0.30, 0.55, 0.80]) {
        beam(archGroup, railW, v(sx0, deckY + hOff, -26.85), v(sx1, QUAY_Y + hOff, -26.85), 0.022, 0.022);
      }
    }
  }
  // Rear Ocean-Mosaic Tile Lift Shaft & Grounded Footbridge Landing (Ref 03, F3!)
  box(archGroup, m.concreteWhite, -4.6, QUAY_Y + 4.4, -35.1, 3.4, 8.8, 3.2);
  box(archGroup, m.mosaicTower ?? m.hullBlue, -4.6, QUAY_Y + 5.7, -33.44, 3.32, 4.8, 0.14);
  box(archGroup, m.mosaicTower ?? m.hullBlue, -2.86, QUAY_Y + 5.7, -35.1, 0.14, 4.8, 3.12);
  box(archGroup, m.concreteWhite, -4.6, deckY - 0.18, -35.6, 16.5, 0.42, 3.4);
  box(archGroup, m.galvSteel ?? m.steel, -4.6, deckY + 2.55, -35.6, 16.2, 0.14, 3.5);
  for (const fx of [-12.2, -8.4, -0.8, 3.0]) {
    cylinder(archGroup, m.concreteWhite, fx, QUAY_Y + (deckY - QUAY_Y - 0.2) * 0.5, -35.6, 0.28, deckY - QUAY_Y - 0.2);
    cylinder(archGroup, m.galvSteel ?? m.steel, fx, deckY + 1.28, -34.0, 0.075, 2.6);
    cylinder(archGroup, m.galvSteel ?? m.steel, fx, deckY + 1.28, -37.2, 0.075, 2.6);
  }
  // Terracotta mast footing collars (Ref 03)
  for (const [mx, my, mz] of [[-6.6, deckY, -21.8], [-1.0, deckY, -19.2], [4.8, deckY, -21.4]]) {
    cylinder(archGroup, m.terracotta, mx, my + 0.52, mz, 0.52, 1.04);
  }

  // Three soaring SLENDER PALE SILVER-GREY STEEL Blender junk-sail masts (Ref 03, F3!)
  const mastSpots = [
    [-6.6, deckY, -21.8, -0.26, 1.02],
    [-1.0, deckY, -19.2, -0.06, 1.08],
    [ 4.8, deckY, -21.4,  0.18, 0.96],
  ];
  if (!map && window.makeAberdeenJunkSailMast) {
    const mastGeo = window.makeAberdeenJunkSailMast(T);
    const mastIM = new T.InstancedMesh(mastGeo, m.sailMetal ?? m.sailWood, mastSpots.length);
    const dummy = new T.Object3D();
    mastSpots.forEach(([mx, my, mz, ry, sc], idx) => {
      dummy.position.set(mx, my, mz);
      dummy.rotation.set(0, ry, 0);
      dummy.scale.set(sc, sc, sc);
      dummy.updateMatrix();
      mastIM.setMatrixAt(idx, dummy.matrix);
    });
    mastIM.instanceMatrix.needsUpdate = true;
    mastIM.computeBoundingBox();
    mastIM.castShadow = true;
    mastIM.receiveShadow = true;
    archGroup.add(mastIM);
  } else {
    for (const [mx, my, mz, ry, sc] of mastSpots) {
      cylinder(archGroup, m.sailWood, mx, my + 5.6 * sc, mz, 0.14 * sc, 11.2 * sc);
      box(archGroup, m.sailWood, mx + 0.40 * sc, my + 6.2 * sc, mz, 1.6 * sc, 8.2 * sc, 0.12, ry);
    }
  }

  // =========================================================================
  // 4) DISTINCT BOAT PAVILIONS (Ref 03, F3!):
  //    - Left: Large 3-bay dense-wood-slat arched boat pavilion built in close/close-architecture.js
  //    - Center-Right & Right (plus West flank): 3 compact arched sampan pavilions via Blender mesh!
  // =========================================================================
  const boatPavSpots = [
    [ 2.2, QUAY_Y + 0.06, -10.8, -0.18, 1.00],
    [11.6, QUAY_Y + 0.06, -11.4,  0.34, 0.96],
    [-18.8, QUAY_Y + 0.06, -14.8, 0.22, 0.88],
  ];
  if (!map && window.makeAberdeenBoatPavilion) {
    const bpGeo = window.makeAberdeenBoatPavilion(T);
    const bpIM = new T.InstancedMesh(bpGeo, m.pavilionWood ?? m.timberWarm, boatPavSpots.length);
    const dummy = new T.Object3D();
    boatPavSpots.forEach(([bx, by, bz, ry, sc], idx) => {
      dummy.position.set(bx, by, bz);
      dummy.rotation.set(0, ry, 0);
      dummy.scale.set(sc, sc, sc);
      dummy.updateMatrix();
      bpIM.setMatrixAt(idx, dummy.matrix);
    });
    bpIM.instanceMatrix.needsUpdate = true;
    bpIM.computeBoundingBox();
    bpIM.castShadow = true;
    bpIM.receiveShadow = true;
    archGroup.add(bpIM);
  } else {
    // Map-tier silhouettes for both left 3-bay pavilion and right compact pavilions
    box(archGroup, m.timberWarm, -9.8, QUAY_Y + 0.45, -9.6, 10.2, 0.72, 2.3, 0.14);
    box(archGroup, m.timberWarm, -9.8, QUAY_Y + 2.35, -9.6, 8.6, 0.28, 2.5, 0.14);
    for (const [bx, by, bz, ry, sc] of boatPavSpots) {
      box(archGroup, m.timberWarm, bx, by + 0.40 * sc, bz, 4.4 * sc, 0.65 * sc, 2.2 * sc, ry);
      box(archGroup, m.timberDark, bx, by + 2.35 * sc, bz, 3.2 * sc, 0.24 * sc, 2.3 * sc, ry);
    }
  }
  // Curved granite-coped boardwalk planters (Ref 03 — filled with lush clipped hedges in close-details.js!)
  const planters = [[-16.0, -4.6, 2.25], [8.8, -14.8, 2.05], [-1.5, -14.5, 1.85]];
  for (const [px, pz, r] of planters) {
    cylinder(archGroup, m.pinkGranite, px, QUAY_Y + 0.36, pz, r, 0.72);
    cylinder(archGroup, m.graniteEdge, px, QUAY_Y + 0.74, pz, r + 0.09, 0.12);
    cylinder(archGroup, m.soil, px, QUAY_Y + 0.68, pz, r * 0.90, 0.12);
  }
  k.boardwalkPlanters = planters;

  // =========================================================================
  // 5) CHINESE CHESS PAVILION (象棋亭, OSM way/875112225, Ref 09 & 14, F4/F11/F12/F14!)
  // =========================================================================
  // Exact 10.0 m × 8.9 m footprint with WIDE OPEN PASS-THROUGH PORTALS on all 4 sides (Probes 1 & 2!)
  const cpCx = 31.3, cpCz = -17.8, cpW = 10.0, cpD = 8.9;
  const cpH = 3.85, cpRidgeH = 6.55, cpBase = QUAY_Y + 0.08, wallT = 0.42;

  // Shaded cool dark-grey interior granite floor (F14!)
  box(archGroup, m.chessFloor ?? m.graniteEdge, cpCx, cpBase + 0.04, cpCz, cpW + 0.2, 0.08, cpD + 0.2);

  // Blue-black granite corner piers
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      box(archGroup, m.darkGranite, cpCx + sx * (cpW * 0.5 - 0.26), cpBase + cpH * 0.5, cpCz + sz * (cpD * 0.5 - 0.26), 0.56, cpH, 0.56);
    }
  }

  // North & South side walls — WITH GENUINE OPEN PERFORATED LATTICE WINDOWS (NO glass!) & distinct Left/Right murals!
  for (const sz of [-1, 1]) {
    const wz = cpCz + sz * (cpD * 0.5 - wallT * 0.5);
    for (const dx of [-3.3, 3.3]) {
      // Split stucco wall cleanly around the 1.12 × 1.10 m open window bay so lattice is truly SEE-THROUGH!
      box(archGroup, m.stuccoWhite, cpCx + dx, cpBase + 0.72, wz, 3.0, 1.44, wallT); // sill wall below window
      box(archGroup, m.stuccoWhite, cpCx + dx, cpBase + 3.22, wz, 3.0, 1.26, wallT); // header above window
      box(archGroup, m.stuccoWhite, cpCx + dx - 1.04, cpBase + 2.02, wz, 0.92, 1.16, wallT);
      box(archGroup, m.stuccoWhite, cpCx + dx + 1.04, cpBase + 2.02, wz, 0.92, 1.16, wallT);
      // Dark stone window reveal frame (4 surround bars, NO solid back!)
      box(archGroup, m.darkGranite, cpCx + dx, cpBase + 1.44, wz, 1.24, 0.10, wallT + 0.06);
      box(archGroup, m.darkGranite, cpCx + dx, cpBase + 2.58, wz, 1.24, 0.10, wallT + 0.06);
      box(archGroup, m.darkGranite, cpCx + dx - 0.58, cpBase + 2.01, wz, 0.10, 1.14, wallT + 0.06);
      box(archGroup, m.darkGranite, cpCx + dx + 0.58, cpBase + 2.01, wz, 0.10, 1.14, wallT + 0.06);
      if (!map && m.chessLattice) {
        const lat = new T.Mesh(new T.PlaneGeometry(1.10, 1.08), m.chessLattice);
        lat.position.set(cpCx + dx, cpBase + 2.01, wz);
        archGroup.add(lat);
      }
    }
    box(archGroup, m.stuccoWhite, cpCx, cpBase + 3.22, wz, 3.8, 1.26, wallT);
    box(archGroup, m.darkGranite, cpCx - 1.85, cpBase + 1.32, wz, 0.22, 2.64, wallT + 0.06);
    box(archGroup, m.darkGranite, cpCx + 1.85, cpBase + 1.32, wz, 0.22, 2.64, wallT + 0.06);
    box(archGroup, m.darkGranite, cpCx, cpBase + 2.64, wz, 3.92, 0.22, wallT + 0.06);
  }

  // East & West gable walls — WITH MATTE DARK CHINESE FRETWORK SCREEN (NO blue glass!) & curved Lingnan gable ridge!
  for (const sx of [-1, 1]) {
    const wx = cpCx + sx * (cpW * 0.5 - wallT * 0.5);
    box(archGroup, m.stuccoWhite, wx, cpBase + cpH * 0.5, cpCz - 2.95, wallT, cpH, 2.5);
    box(archGroup, m.stuccoWhite, wx, cpBase + cpH * 0.5, cpCz + 2.95, wallT, cpH, 2.5);
    box(archGroup, m.stuccoWhite, wx, cpBase + 3.22, cpCz, wallT, 1.26, 3.5);
    box(archGroup, m.darkGranite, wx, cpBase + 1.32, cpCz - 1.75, wallT + 0.06, 2.64, 0.22);
    box(archGroup, m.darkGranite, wx, cpBase + 1.32, cpCz + 1.75, wallT + 0.06, 2.64, 0.22);
    box(archGroup, m.darkGranite, wx, cpBase + 2.64, cpCz, wallT + 0.06, 0.22, 3.72);
    const ox = wx + sx * (wallT * 0.5), ix = wx - sx * (wallT * 0.5);
    const gPtsOut = sx > 0
      ? [v(ox, cpBase + cpH, cpCz + cpD * 0.5), v(ox, cpBase + cpH, cpCz - cpD * 0.5), v(ox, cpBase + cpRidgeH, cpCz)]
      : [v(ox, cpBase + cpH, cpCz - cpD * 0.5), v(ox, cpBase + cpH, cpCz + cpD * 0.5), v(ox, cpBase + cpRidgeH, cpCz)];
    const gPtsIn = sx > 0
      ? [v(ix, cpBase + cpH, cpCz - cpD * 0.5), v(ix, cpBase + cpH, cpCz + cpD * 0.5), v(ix, cpBase + cpRidgeH, cpCz)]
      : [v(ix, cpBase + cpH, cpCz + cpD * 0.5), v(ix, cpBase + cpH, cpCz - cpD * 0.5), v(ix, cpBase + cpRidgeH, cpCz)];
    quad(archGroup, m.stuccoWhite, gPtsOut, 0.25);
    quad(archGroup, m.stuccoWhite, gPtsIn, 0.25);

    // 5-sided gable Chinese fretwork lattice screen (Ref 14: flat bottom + vertical sides + pitched top, dark matte charcoal!)
    const tx = ox + sx * 0.04;
    const wy0 = cpBase + cpH + 0.12, wySh = cpBase + cpH + 1.05, wyPeak = cpBase + cpRidgeH - 0.48;
    const wzHalf = 2.45;
    const screenMat = m.chessGableScreen ?? m.darkGranite;
    const lowPts = sx > 0
      ? [v(tx, wy0, cpCz + wzHalf), v(tx, wy0, cpCz - wzHalf), v(tx, wySh, cpCz - wzHalf), v(tx, wySh, cpCz + wzHalf)]
      : [v(tx, wy0, cpCz - wzHalf), v(tx, wy0, cpCz + wzHalf), v(tx, wySh, cpCz + wzHalf), v(tx, wySh, cpCz - wzHalf)];
    const triPts = sx > 0
      ? [v(tx, wySh, cpCz + wzHalf), v(tx, wySh, cpCz - wzHalf), v(tx, wyPeak, cpCz)]
      : [v(tx, wySh, cpCz - wzHalf), v(tx, wySh, cpCz + wzHalf), v(tx, wyPeak, cpCz)];
    quad(archGroup, screenMat, lowPts, 0.3, [[0, 0], [1, 0], [1, 0.45], [0, 0.45]]);
    quad(archGroup, screenMat, triPts, 0.3, [[0, 0.45], [1, 0.45], [0.5, 1.0]]);
    // Dark granite surround frame around 5-sided gable screen
    const fx = ox + sx * 0.08;
    beam(archGroup, m.darkGranite, v(fx, wy0, cpCz - wzHalf - 0.06), v(fx, wy0, cpCz + wzHalf + 0.06), 0.12, 0.14);
    beam(archGroup, m.darkGranite, v(fx, wy0, cpCz - wzHalf), v(fx, wySh, cpCz - wzHalf), 0.12, 0.14);
    beam(archGroup, m.darkGranite, v(fx, wy0, cpCz + wzHalf), v(fx, wySh, cpCz + wzHalf), 0.12, 0.14);
    beam(archGroup, m.darkGranite, v(fx, wySh, cpCz - wzHalf), v(fx, wyPeak + 0.04, cpCz), 0.12, 0.14);
    beam(archGroup, m.darkGranite, v(fx, wySh, cpCz + wzHalf), v(fx, wyPeak + 0.04, cpCz), 0.12, 0.14);
    // Graceful Lingnan slightly upturned gable verge & tapered crest (Ref 14 — NO blocky rectangular white post!)
    const eaveY = cpBase + cpH - 0.22, peakY = cpBase + cpRidgeH + 0.18;
    beam(archGroup, m.stuccoWhite, v(wx, eaveY, cpCz - cpD * 0.5 - 0.48), v(wx, peakY, cpCz), 0.50, 0.32);
    beam(archGroup, m.stuccoWhite, v(wx, eaveY, cpCz + cpD * 0.5 + 0.48), v(wx, peakY, cpCz), 0.50, 0.32);
    // Subtle curved Lingnan pointed ridge crest (triangulated gable apex)
    quad(archGroup, m.stuccoWhite, [
      v(ox, peakY - 0.18, cpCz - 0.42), v(ox, peakY - 0.18, cpCz + 0.42), v(ox, peakY + 0.44, cpCz),
    ], 0.3);
    quad(archGroup, m.stuccoWhite, [
      v(ix, peakY - 0.18, cpCz + 0.42), v(ix, peakY - 0.18, cpCz - 0.42), v(ix, peakY + 0.44, cpCz),
    ], 0.3);
  }

  // Cantonese dark barrel-tile pitched roof + scalloped wavy drip-tile eave trim (Ref 14!)
  const rX0 = cpCx - cpW * 0.5 - 0.22, rX1 = cpCx + cpW * 0.5 + 0.22;
  const rZ0 = cpCz - cpD * 0.5 - 0.54, rZ1 = cpCz + cpD * 0.5 + 0.54;
  quad(archGroup, m.darkTile, [
    v(rX0, cpBase + cpH - 0.24, rZ1), v(rX1, cpBase + cpH - 0.24, rZ1),
    v(rX1, cpBase + cpRidgeH + 0.05, cpCz), v(rX0, cpBase + cpRidgeH + 0.05, cpCz),
  ], 0.32);
  quad(archGroup, m.darkTile, [
    v(rX1, cpBase + cpH - 0.24, rZ0), v(rX0, cpBase + cpH - 0.24, rZ0),
    v(rX0, cpBase + cpRidgeH + 0.05, cpCz), v(rX1, cpBase + cpRidgeH + 0.05, cpCz),
  ], 0.32);
  box(archGroup, m.darkGranite, cpCx, cpBase + cpRidgeH + 0.12, cpCz, cpW + 0.4, 0.20, 0.30);

  // =========================================================================
  // 6) HERITAGE RELIEF WALL WITH CANTONESE BLACK BARREL-TILE PITCHED ROOF (Ref 10, F9!)
  // =========================================================================
  const rwX = 46.5, rwZ = -19.5;
  box(archGroup, m.darkGranite, rwX, QUAY_Y + 0.34, rwZ, 11.6, 0.68, 0.74);
  box(archGroup, m.stuccoWhite, rwX, QUAY_Y + 1.62, rwZ, 11.4, 1.92, 0.60);
  // Wide overhanging pitched Cantonese black barrel-tile roof (prominent in Ref 10 left!)
  quad(archGroup, m.darkTile, [
    v(rwX - 6.0, QUAY_Y + 2.54, rwZ + 0.74), v(rwX + 6.0, QUAY_Y + 2.54, rwZ + 0.74),
    v(rwX + 6.0, QUAY_Y + 3.06, rwZ), v(rwX - 6.0, QUAY_Y + 3.06, rwZ),
  ], 0.35);
  quad(archGroup, m.darkTile, [
    v(rwX + 6.0, QUAY_Y + 2.54, rwZ - 0.74), v(rwX - 6.0, QUAY_Y + 2.54, rwZ - 0.74),
    v(rwX - 6.0, QUAY_Y + 3.06, rwZ), v(rwX + 6.0, QUAY_Y + 3.06, rwZ),
  ], 0.35);
  box(archGroup, m.darkGranite, rwX, QUAY_Y + 3.10, rwZ, 12.1, 0.14, 0.24);
  box(archGroup, m.reliefFrieze, rwX, QUAY_Y + 1.62, rwZ + 0.32, 9.8, 1.24, 0.06);

  // =========================================================================
  // 7) MARITIME WATERFRONT PLAYGROUND (Ref 04, F2 — Open wire whale, curved tube slide, wavy mat!)
  // =========================================================================
  // Organic gently-curved rubber safety mat perimeter (Ref 04!)
  const playOutline = [
    [61.5, -21.8], [84.5, -21.8], [84.5, -10.5], [78.5, -8.8], [72.0, -9.2],
    [66.2, -10.2], [61.8, -11.5], [61.0, -16.5],
  ];
  poly(groundGroup, m.playground, playOutline, QUAY_Y + 0.04, 0.042);
  // Whale Climber core + Basket Swing (full open white net, interior platforms, curved stainless tube slide & signs in close-architecture.js!)
  const whX = 68.5, whZ = -15.2;
  if (map) {
    const whaleGeo = new T.SphereGeometry(2.05, 8, 6);
    const wm = mesh(archGroup, whaleGeo, m.whaleBlue);
    wm.position.set(whX, QUAY_Y + 2.05, whZ);
  }
  const swX = 77.5, swZ = -14.8;
  beam(archGroup, m.ironDark, v(swX - 2.2, QUAY_Y, swZ - 1.1), v(swX - 1.9, QUAY_Y + 2.95, swZ), 0.11, 0.11, cyl);
  beam(archGroup, m.ironDark, v(swX - 2.2, QUAY_Y, swZ + 1.1), v(swX - 1.9, QUAY_Y + 2.95, swZ), 0.11, 0.11, cyl);
  beam(archGroup, m.ironDark, v(swX + 2.2, QUAY_Y, swZ - 1.1), v(swX + 1.9, QUAY_Y + 2.95, swZ), 0.11, 0.11, cyl);
  beam(archGroup, m.ironDark, v(swX + 2.2, QUAY_Y, swZ + 1.1), v(swX + 1.9, QUAY_Y + 2.95, swZ), 0.11, 0.11, cyl);
  box(archGroup, m.ironDark, swX, QUAY_Y + 2.95, swZ, 4.1, 0.14, 0.14);
  cylinder(archGroup, m.tireRubber, swX, QUAY_Y + 0.72, swZ, 0.65, 0.12);
  for (const [rx, rz, topX] of [[-0.56, -0.32, -0.95], [-0.56, 0.32, -0.95], [0.56, -0.32, 0.95], [0.56, 0.32, 0.95]]) {
    beam(archGroup, m.ironDark, v(swX + rx, QUAY_Y + 0.76, swZ + rz), v(swX + topX, QUAY_Y + 2.94, swZ), 0.028, 0.028);
  }
  // Rear rose-pink granite backdrop planter wall spanning Playground (Ref 04 & 11)
  box(archGroup, m.pinkGranite, 74.5, QUAY_Y + 0.52, -21.8, 22.0, 1.04, 0.48);
  box(archGroup, m.graniteEdge, 74.5, QUAY_Y + 1.08, -21.8, 22.2, 0.12, 0.58);

  // =========================================================================
  // 8) BRONZE TRADITIONAL FISHERMAN SCULPTURE & COMPLETE 3-SIDED U-SHAPED PLANTER (Ref 11, F1 & F7!)
  //    (Misplaced cross-road street fingerpost DELETED!)
  // =========================================================================
  const scX = 87.5, scZ = -11.5;
  // Two-stepped silver-grey granite plinth (Ref 11)
  box(archGroup, m.graniteEdge, scX, QUAY_Y + 0.14, scZ + 0.1, 4.1, 0.28, 3.0);
  box(archGroup, m.granite, scX, QUAY_Y + 0.30, scZ, 3.5, 0.12, 2.5);
  // Complete 3-sided U-shaped rose-pink granite planter wall with wide bevelled coping (Ref 11!)
  box(archGroup, m.pinkGranite, scX, QUAY_Y + 0.60, scZ - 1.55, 5.1, 1.20, 0.45);
  box(archGroup, m.graniteEdge, scX, QUAY_Y + 1.24, scZ - 1.55, 5.25, 0.14, 0.62);
  for (const side of [-1, 1]) {
    box(archGroup, m.pinkGranite, scX + side * 2.35, QUAY_Y + 0.60, scZ - 0.42, 0.45, 1.20, 2.35);
    box(archGroup, m.graniteEdge, scX + side * 2.35, QUAY_Y + 1.24, scZ - 0.42, 0.62, 0.14, 2.48);
  }
  if (!map && window.makeAberdeenFishermanSculpture) {
    const fishGeo = window.makeAberdeenFishermanSculpture(T);
    const fishMesh = mesh(archGroup, fishGeo, m.bronze);
    fishMesh.position.set(scX + 0.25, QUAY_Y + 0.36, scZ + 0.08);
    fishMesh.rotation.y = 0.22;
  } else {
    box(archGroup, m.bronze, scX + 0.1, QUAY_Y + 1.05, scZ, 1.1, 1.35, 0.8);
    cylinder(archGroup, m.bronze, scX - 0.25, QUAY_Y + 1.55, scZ, 0.42, 0.18);
  }

  // =========================================================================
  // 9) EASTERN CURVED SEAWALL CONTINUOUS WHITE TENSILE-SAIL CANOPY (Ref 12, F15!)
  //    Full 5-bay scalloped curved white membrane + slender silver V-masts built in close-architecture.js!
  // =========================================================================
  if (map) {
    for (const [sx, sz] of [[121.0, 2.0], [126.5, 6.2], [132.0, 10.4], [137.0, 14.2]]) {
      box(archGroup, m.tensileWhite, sx, QUAY_Y + 3.6, sz, 5.6, 0.16, 4.2, -0.68);
    }
  }
};
