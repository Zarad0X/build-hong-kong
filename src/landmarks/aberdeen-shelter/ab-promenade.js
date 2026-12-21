// Aberdeen Promenade waterfront architecture:
// Wholesale Fish Market east auction awning, Basketball Court, Sailing-Junk Viewing Deck,
// Sculpted Boat Pavilions, Chinese Chess Pavilion (象棋亭), Relief Wall, Playground,
// Bronze Fisherman Sculpture & Eastern Tensile-Sail Pergolas.
window.buildAberdeenPromenade = k => {
  const {
    T, map, QUAY_Y, archGroup, pierGroup, groundGroup,
    m, v, box, cylinder, beam, mesh, quad, poly, prism, sign,
  } = k;

  // =========================================================================
  // 1) ABERDEEN WHOLESALE FISH MARKET — EAST AUCTION QUAY & AWNING (way/346806084, Ref 06 & 23)
  // =========================================================================
  // Eastern 36 m span (x = -134..-97.2, z = -14.5..-0.4)
  const fmX0 = -134.0, fmX1 = -97.2, fmCx = (fmX0 + fmX1) * 0.5, fmLen = fmX1 - fmX0;
  const fmZ0 = -14.4, fmZ1 = -0.5, fmCz = (fmZ0 + fmZ1) * 0.5, fmW = fmZ1 - fmZ0;
  // Concrete fish-unloading apron & low rear FMO service wall
  box(pierGroup, m.fishConcrete, fmCx, QUAY_Y + 0.12, fmCz, fmLen, 0.24, fmW);
  box(pierGroup, m.fishConcrete, fmCx, QUAY_Y + 2.6, fmZ0 - 0.25, fmLen, 5.2, 0.5);
  // East end gable parapet wall facing Aberdeen Promenade
  box(pierGroup, m.fishConcrete, fmX1 + 0.15, QUAY_Y + 2.4, fmCz, 0.42, 4.8, fmW);
  // Steel structural column bays supporting pitched mint-green corrugated roof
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
  // Pitched mint-green corrugated auction canopy roof (Ref 06 & LandsD orthophoto)
  quad(pierGroup, m.fishRoof, [
    v(fmX0 - 0.6, QUAY_Y + 5.35, fmZ1 + 0.6), v(fmX1 + 0.6, QUAY_Y + 5.35, fmZ1 + 0.6),
    v(fmX1 + 0.6, QUAY_Y + 7.25, fmCz), v(fmX0 - 0.6, QUAY_Y + 7.25, fmCz),
  ], 0.25);
  quad(pierGroup, m.fishRoof, [
    v(fmX1 + 0.6, QUAY_Y + 5.35, fmZ0 - 0.6), v(fmX0 - 0.6, QUAY_Y + 5.35, fmZ0 - 0.6),
    v(fmX0 - 0.6, QUAY_Y + 7.25, fmCz), v(fmX1 + 0.6, QUAY_Y + 7.25, fmCz),
  ], 0.25);
  // Roof ridge cap
  box(pierGroup, m.ironDark, fmCx, QUAY_Y + 7.30, fmCz, fmLen + 1.2, 0.14, 0.34);
  // Verified permanent Fish Market signage on seaward eave & east gable (Ref 06 & 23)
  sign(pierGroup, [
    { text: "香港仔魚類批發市場", size: 0.42 },
    { text: "ABERDEEN WHOLESALE FISH MARKET · FMO", size: 0.22 },
  ], fmCx, QUAY_Y + 5.05, fmZ1 + 0.68, 12.5, 1.35, {
    bg: "#2d5d4b", ink: "#f2efe4", border: "#d6ceb4",
  });
  sign(pierGroup, [
    { text: "魚類統營處", size: 0.38 },
    { text: "FMO", size: 0.34 },
  ], fmX1 + 0.42, QUAY_Y + 3.6, fmCz, 4.6, 1.4, {
    rotY: Math.PI / 2, bg: "#d9cdb6", ink: "#29332f", border: "#4d5952",
  });
  // Rear FMO service yard perimeter wall & parked seafood delivery lorries (Ref 06 & orthophoto)
  box(pierGroup, m.fishConcrete, fmCx, QUAY_Y + 0.75, -33.2, fmLen, 1.5, 0.42);
  for (const [lx, col] of [[-129, m.hullWhite], [-121, m.hullBlue], [-113, m.hullWhite], [-105, m.hullBlue]]) {
    box(pierGroup, col, lx, QUAY_Y + 1.55, -24.5, 2.4, 2.3, 6.2);
    box(pierGroup, m.hullWhite, lx, QUAY_Y + 1.25, -20.5, 2.25, 1.75, 1.9);
    box(pierGroup, m.glass, lx, QUAY_Y + 1.55, -19.52, 2.0, 0.75, 0.08);
  }

  // =========================================================================
  // 2) ABERDEEN PROMENADE BASKETBALL COURT (OSM way/705940996, x=-100..-82, z=-40..-12.5)
  // =========================================================================
  box(groundGroup, m.courtGreen, -91.0, QUAY_Y + 0.04, -26.4, 18.2, 0.08, 27.6);
  // Court perimeter & center lines
  box(groundGroup, m.courtLine, -91.0, QUAY_Y + 0.09, -26.4, 15.6, 0.02, 0.14);
  for (const sx of [-98.8, -83.2]) box(groundGroup, m.courtLine, sx, QUAY_Y + 0.09, -26.4, 0.14, 0.02, 24.4);
  for (const sz of [-38.6, -14.2]) box(groundGroup, m.courtLine, -91.0, QUAY_Y + 0.09, sz, 15.6, 0.02, 0.14);
  // Twin basketball backboards & perimeter fence posts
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
  // 3) SAILING-JUNK VIEWING DECK & PUBLIC TOILET ARCADE (Ref 21 & orthophoto)
  // =========================================================================
  // Curved white 2-level circular promenade viewing deck at x = -14..+14, z = -35..-17
  const deckX = -1.0, deckZ = -26.5, deckR = 11.4;
  const deckY = QUAY_Y + 3.95; // Upper terrace slab 3.95 m above boardwalk (6.15 m above water)

  // Ground-level circular white colonnade & tucked public toilet service block (OSM toilet at x=+3.2, z=-33.6)
  box(archGroup, m.concreteWarm, 0.8, QUAY_Y + 1.85, -31.2, 19.5, 3.7, 8.6);
  // Distinctive terracotta/crimson restroom entrance recess seen in Ref 21
  box(archGroup, m.terracotta, 3.2, QUAY_Y + 1.80, -26.82, 8.2, 3.4, 0.25);
  box(archGroup, m.darkGranite, 1.6, QUAY_Y + 1.15, -26.68, 1.8, 2.3, 0.16);
  box(archGroup, m.darkGranite, 4.8, QUAY_Y + 1.15, -26.68, 1.8, 2.3, 0.16);
  // Circular arcade columns supporting the curved viewing deck overhang
  for (let i = 0; i < 9; i++) {
    const ang = -0.25 + (Math.PI + 0.50) * (i / 8);
    const cx = deckX + Math.cos(ang) * (deckR - 0.85);
    const cz = deckZ + Math.sin(ang) * (deckR * 0.72);
    cylinder(archGroup, m.concreteWhite, cx, QUAY_Y + 1.95, cz, 0.36, 3.9);
  }
  // Sweeping curved upper viewing terrace slab (semi-elliptical prow jutting seaward toward harbour!)
  const deckPoly = [];
  for (let i = 0; i <= 14; i++) {
    const ang = (Math.PI * i) / 14;
    deckPoly.push([deckX + Math.cos(ang) * deckR, deckZ + Math.sin(ang) * (deckR * 0.78)]);
  }
  deckPoly.push([deckX - deckR - 4.2, -35.8], [deckX + deckR + 4.2, -35.8]);
  prism(archGroup, m.concreteWhite, deckPoly, deckY - 0.45, deckY, m.granite, 0.26);

  // Upper deck curved stainless horizontal-bar balustrade (Ref 21)
  for (let i = 0; i < 14; i++) {
    const a0 = (Math.PI * i) / 14, a1 = (Math.PI * (i + 1)) / 14;
    const p0 = v(deckX + Math.cos(a0) * (deckR - 0.22), deckY, deckZ + Math.sin(a0) * (deckR * 0.78 - 0.22));
    const p1 = v(deckX + Math.cos(a1) * (deckR - 0.22), deckY, deckZ + Math.sin(a1) * (deckR * 0.78 - 0.22));
    beam(archGroup, m.steel, p0.clone().setY(deckY + 1.05), p1.clone().setY(deckY + 1.05), 0.06, 0.06);
    if (!map) {
      for (const hOff of [0.35, 0.62, 0.84]) {
        beam(archGroup, m.steel, p0.clone().setY(deckY + hOff), p1.clone().setY(deckY + hOff), 0.024, 0.024);
      }
      cylinder(archGroup, m.steel, p0.x, deckY + 0.54, p0.z, 0.032, 1.08);
    }
  }
  // Twin exterior concrete access stairs climbing to the viewing deck (Ref 21 & Ref 04)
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
    beam(archGroup, m.steel, v(sx0, deckY + 1.02, -26.85), v(sx1, QUAY_Y + 1.02, -26.85), 0.055, 0.055);
  }
  // Rear mosaic-tile lift shaft & grounded elevated footbridge landing behind the viewing deck (Ref 21 & orthophoto)
  // Seated solidly inside promOutline (z = -37.2..-33.8, x = -12.85..+3.65) with full vertical columns to QUAY_Y!
  box(archGroup, m.concreteWhite, -4.6, QUAY_Y + 4.4, -35.1, 3.4, 8.8, 3.2);
  box(archGroup, m.hullBlue, -4.6, QUAY_Y + 5.6, -33.46, 2.8, 3.8, 0.14);
  box(archGroup, m.concreteWhite, -4.6, deckY - 0.18, -35.6, 16.5, 0.42, 3.4);
  box(archGroup, m.steel, -4.6, deckY + 2.55, -35.6, 16.2, 0.14, 3.5);
  for (const fx of [-12.2, -8.4, -0.8, 3.0]) {
    // Grounded concrete support columns beneath footbridge deck down to QUAY_Y
    cylinder(archGroup, m.concreteWhite, fx, QUAY_Y + (deckY - QUAY_Y - 0.2) * 0.5, -35.6, 0.28, deckY - QUAY_Y - 0.2);
    // Upper canopy posts
    cylinder(archGroup, m.steel, fx, deckY + 1.28, -34.0, 0.075, 2.6);
    cylinder(archGroup, m.steel, fx, deckY + 1.28, -37.2, 0.075, 2.6);
  }
  // Terracotta mast footing collars on the upper deck (Ref 21)
  for (const [mx, my, mz] of [[-6.6, deckY, -21.8], [-1.0, deckY, -19.2], [4.8, deckY, -21.4]]) {
    cylinder(archGroup, m.terracotta, mx, my + 0.48, mz, 0.56, 0.96);
  }

  // SOARING SCULPTED WOODEN CHINESE JUNK-SAIL MASTS crowning the Viewing Deck (Ref 21: 3 masts!)
  const mastSpots = [
    [-6.6, deckY, -21.8, -0.26, 1.02],
    [-1.0, deckY, -19.2, -0.06, 1.08],
    [ 4.8, deckY, -21.4,  0.18, 0.96],
  ];
  if (!map && window.makeAberdeenJunkSailMast) {
    const mastGeo = window.makeAberdeenJunkSailMast(T);
    const mastIM = new T.InstancedMesh(mastGeo, m.sailWood, mastSpots.length);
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
    // Distant map LOD silhouette for the 3 junk-sail masts
    for (const [mx, my, mz, ry, sc] of mastSpots) {
      cylinder(archGroup, m.sailWood, mx, my + 4.8 * sc, mz, 0.18 * sc, 9.6 * sc);
      box(archGroup, m.sailWood, mx + 0.55 * sc, my + 5.4 * sc, mz, 2.3 * sc, 6.2 * sc, 0.18, ry);
    }
  }

  // Verified park title plaque on viewing deck front fascia
  sign(archGroup, [
    { text: "香港仔海濱公園", size: 0.44 },
    { text: "ABERDEEN PROMENADE", size: 0.24 },
  ], -1.0, deckY - 0.16, -17.42, 6.2, 0.88, {
    bg: "#264e52", ink: "#f5f1e4", border: "#cbb98b",
  });

  // =========================================================================
  // 4) SCULPTED WOODEN FISHING-BOAT SEATING PAVILIONS ON BOARDWALK (Ref 21)
  // =========================================================================
  const boatPavSpots = [
    [-9.5, QUAY_Y + 0.06, -9.2, 0.18, 1.05],
    [ 3.2, QUAY_Y + 0.06, -8.8, -0.14, 1.05],
    [13.8, QUAY_Y + 0.06, -11.2, 0.42, 0.82],
  ];
  if (!map && window.makeAberdeenBoatPavilion) {
    const bpGeo = window.makeAberdeenBoatPavilion(T);
    const bpIM = new T.InstancedMesh(bpGeo, m.timberWarm, boatPavSpots.length);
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
    for (const [bx, by, bz, ry, sc] of boatPavSpots) {
      box(archGroup, m.timberWarm, bx, by + 0.42 * sc, bz, 6.4 * sc, 0.72 * sc, 2.1 * sc, ry);
      box(archGroup, m.timberLight, bx, by + 2.35 * sc, bz, 4.6 * sc, 0.22 * sc, 2.3 * sc, ry);
    }
  }
  // Curved granite-coped planters with green shrubs flanking the boardwalk (Ref 21)
  for (const [px, pz, r] of [[-15.5, -5.2, 2.4], [9.5, -14.8, 2.2], [-3.2, -14.2, 2.0]]) {
    cylinder(archGroup, m.pinkGranite, px, QUAY_Y + 0.36, pz, r, 0.72);
    cylinder(archGroup, m.graniteEdge, px, QUAY_Y + 0.74, pz, r + 0.08, 0.12);
    cylinder(archGroup, m.shrub, px, QUAY_Y + 1.05, pz, r * 0.84, 0.65);
  }

  // =========================================================================
  // 5) CHINESE CHESS PAVILION (象棋亭, OSM way/875112225, x=+26.3..+36.3, z=-22.3..-13.3)
  // =========================================================================
  // Exact 10.0 m (X) × 8.9 m (Z) footprint! Verified in Ref 08 & Ref 14!
  // Crucially: WIDE OPEN PASS-THROUGH PORTALS on all 4 sides (zero fake closed doors!)
  const cpCx = 31.3, cpCz = -17.8, cpW = 10.0, cpD = 8.9;
  const cpH = 3.85; // Wall eave height above boardwalk
  const cpRidgeH = 6.55; // Steep pitched gable ridge height
  const cpBase = QUAY_Y + 0.08;
  const wallT = 0.42;

  // Interior stone floor pad
  box(archGroup, m.graniteEdge, cpCx, cpBase + 0.04, cpCz, cpW + 0.2, 0.08, cpD + 0.2);

  // Dark charcoal granite corner pilasters (Ref 14)
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      box(archGroup, m.darkGranite, cpCx + sx * (cpW * 0.5 - 0.26), cpBase + cpH * 0.5, cpCz + sz * (cpD * 0.5 - 0.26), 0.56, cpH, 0.56);
    }
  }

  // Front (+Z) & Back (-Z) walls with wide open central portal (width 3.6 m, height 2.55 m) & Xiangqi murals (Ref 08 & 14)
  for (const sz of [-1, 1]) {
    const wz = cpCz + sz * (cpD * 0.5 - wallT * 0.5);
    // Left & right solid wall cheeks flanking the open 3.6 m central doorway
    box(archGroup, m.stuccoWhite, cpCx - 3.3, cpBase + cpH * 0.5, wz, 3.0, cpH, wallT);
    box(archGroup, m.stuccoWhite, cpCx + 3.3, cpBase + cpH * 0.5, wz, 3.0, cpH, wallT);
    // Lintels above the 2.55 m portal opening
    box(archGroup, m.stuccoWhite, cpCx, cpBase + 3.22, wz, 3.8, 1.26, wallT);
    // Dark granite portal jambs & lintel frame (Ref 08 & 14)
    box(archGroup, m.darkGranite, cpCx - 1.85, cpBase + 1.32, wz, 0.22, 2.64, wallT + 0.06);
    box(archGroup, m.darkGranite, cpCx + 1.85, cpBase + 1.32, wz, 0.22, 2.64, wallT + 0.06);
    box(archGroup, m.darkGranite, cpCx, cpBase + 2.64, wz, 3.92, 0.22, wallT + 0.06);
    // Flanking dark-framed square Chinese geometric lattice windows verified in Ref 14!
    for (const dx of [-3.25, 3.25]) {
      box(archGroup, m.darkGranite, cpCx + dx, cpBase + 2.02, wz, 1.32, 1.28, wallT + 0.08);
      box(archGroup, m.glassWarm, cpCx + dx, cpBase + 2.02, wz, 1.06, 1.02, wallT + 0.12);
      if (!map) {
        for (const mOff of [-0.32, 0, 0.32]) {
          box(archGroup, m.darkGranite, cpCx + dx + mOff, cpBase + 2.02, wz + sz * (wallT * 0.5 + 0.07), 0.06, 1.04, 0.04);
          box(archGroup, m.darkGranite, cpCx + dx, cpBase + 2.02 + mOff, wz + sz * (wallT * 0.5 + 0.07), 1.06, 0.06, 0.04);
        }
      }
    }
    // Painted Xiangqi chessboard mural overlays on exterior wall cheeks
    if (!map) {
      const faceZ = wz + sz * (wallT * 0.5 + 0.015);
      const rot = sz > 0 ? 0 : Math.PI;
      const pL = new T.Mesh(new T.PlaneGeometry(2.85, 3.25), m.chessSide);
      pL.position.set(cpCx - 3.3, cpBase + 1.85, faceZ); pL.rotation.y = rot; archGroup.add(pL);
      const pR = new T.Mesh(new T.PlaneGeometry(2.85, 3.25), m.chessSide);
      pR.position.set(cpCx + 3.3, cpBase + 1.85, faceZ); pR.rotation.y = rot; archGroup.add(pR);
    }
  }

  // West (-X) & East (+X) gable end walls with wide open 3.4 m central portal + triangular gable & lattice transom!
  for (const sx of [-1, 1]) {
    const wx = cpCx + sx * (cpW * 0.5 - wallT * 0.5);
    // Lower wall cheeks flanking the open 3.4 m pass-through doorway
    box(archGroup, m.stuccoWhite, wx, cpBase + cpH * 0.5, cpCz - 2.95, wallT, cpH, 2.5);
    box(archGroup, m.stuccoWhite, wx, cpBase + cpH * 0.5, cpCz + 2.95, wallT, cpH, 2.5);
    box(archGroup, m.stuccoWhite, wx, cpBase + 3.22, cpCz, wallT, 1.26, 3.5);
    // Dark granite doorway surround
    box(archGroup, m.darkGranite, wx, cpBase + 1.32, cpCz - 1.75, wallT + 0.06, 2.64, 0.22);
    box(archGroup, m.darkGranite, wx, cpBase + 1.32, cpCz + 1.75, wallT + 0.06, 2.64, 0.22);
    box(archGroup, m.darkGranite, wx, cpBase + 2.64, cpCz, wallT + 0.06, 0.22, 3.72);
    // Triangular gable tympanum above eave (z = cpCz - 4.45 .. cpCz + 4.45, y = cpBase+cpH .. cpBase+cpRidgeH)
    const ox = wx + sx * (wallT * 0.5);
    const ix = wx - sx * (wallT * 0.5);
    const gPtsOut = sx > 0
      ? [v(ox, cpBase + cpH, cpCz + cpD * 0.5), v(ox, cpBase + cpH, cpCz - cpD * 0.5), v(ox, cpBase + cpRidgeH, cpCz)]
      : [v(ox, cpBase + cpH, cpCz - cpD * 0.5), v(ox, cpBase + cpH, cpCz + cpD * 0.5), v(ox, cpBase + cpRidgeH, cpCz)];
    const gPtsIn = sx > 0
      ? [v(ix, cpBase + cpH, cpCz - cpD * 0.5), v(ix, cpBase + cpH, cpCz + cpD * 0.5), v(ix, cpBase + cpRidgeH, cpCz)]
      : [v(ix, cpBase + cpH, cpCz + cpD * 0.5), v(ix, cpBase + cpH, cpCz - cpD * 0.5), v(ix, cpBase + cpRidgeH, cpCz)];
    quad(archGroup, m.stuccoWhite, gPtsOut, 0.25);
    quad(archGroup, m.stuccoWhite, gPtsIn, 0.25);
    // Iconic TRIANGULAR dark-framed Chinese geometric lattice transom window in gable peak (Ref 08 & 14)
    const tx = ox + sx * 0.04;
    const wy0 = cpBase + cpH + 0.10, wyPeak = cpBase + cpRidgeH - 0.58;
    const wzHalf = 2.65;
    const wPts = sx > 0
      ? [v(tx, wy0, cpCz + wzHalf), v(tx, wy0, cpCz - wzHalf), v(tx, wyPeak, cpCz)]
      : [v(tx, wy0, cpCz - wzHalf), v(tx, wy0, cpCz + wzHalf), v(tx, wyPeak, cpCz)];
    quad(archGroup, m.glassWarm, wPts, 0.35);
    // Triangular dark granite perimeter frame + proud Chinese fretwork lattice mullions (clearly visible outside glass!)
    const fx = ox + sx * 0.085;
    beam(archGroup, m.darkGranite, v(fx, wy0, cpCz - wzHalf - 0.06), v(fx, wy0, cpCz + wzHalf + 0.06), 0.11, 0.14);
    beam(archGroup, m.darkGranite, v(fx, wy0, cpCz - wzHalf), v(fx, wyPeak + 0.04, cpCz), 0.11, 0.14);
    beam(archGroup, m.darkGranite, v(fx, wy0, cpCz + wzHalf), v(fx, wyPeak + 0.04, cpCz), 0.11, 0.14);
    // Central vertical post, mid horizontal rail & symmetric Chinese lattice fretwork bars (Ref 08 & 14)
    beam(archGroup, m.darkGranite, v(fx, wy0, cpCz), v(fx, wyPeak, cpCz), 0.065, 0.085);
    const wyMid = wy0 + (wyPeak - wy0) * 0.44;
    const wzMid = wzHalf * 0.56;
    beam(archGroup, m.darkGranite, v(fx, wyMid, cpCz - wzMid), v(fx, wyMid, cpCz + wzMid), 0.06, 0.08);
    if (!map) {
      for (const dz of [-1.22, 1.22]) {
        const yTop = wy0 + (wyPeak - wy0) * (1 - Math.abs(dz) / wzHalf);
        beam(archGroup, m.darkGranite, v(fx, wy0, cpCz + dz), v(fx, yTop, cpCz + dz), 0.055, 0.075);
      }
      // Stepped traditional Chinese geometric fretwork inner cross-bars inside lower transom
      beam(archGroup, m.darkGranite, v(fx, wy0 + 0.38, cpCz - 1.22), v(fx, wy0 + 0.38, cpCz + 1.22), 0.045, 0.065);
    }
    // Stepped crisp white bargeboards rising to subtle curved Chinese gable peak finial (Ref 14)
    const eaveY = cpBase + cpH - 0.18, peakY = cpBase + cpRidgeH + 0.22;
    beam(archGroup, m.stuccoWhite, v(wx, eaveY, cpCz - cpD * 0.5 - 0.42), v(wx, peakY, cpCz), 0.52, 0.34);
    beam(archGroup, m.stuccoWhite, v(wx, eaveY, cpCz + cpD * 0.5 + 0.42), v(wx, peakY, cpCz), 0.52, 0.34);
    box(archGroup, m.stuccoWhite, wx, peakY + 0.24, cpCz, 0.48, 0.52, 0.28);
    // Painted Xiangqi mural panels on gable cheeks (Ref 08)
    if (!map) {
      const pN = new T.Mesh(new T.PlaneGeometry(2.35, 3.25), m.chessFront);
      pN.position.set(wx + sx * (wallT * 0.5 + 0.015), cpBase + 1.85, cpCz - 2.95);
      pN.rotation.y = sx > 0 ? Math.PI / 2 : -Math.PI / 2;
      archGroup.add(pN);
      const pS = new T.Mesh(new T.PlaneGeometry(2.35, 3.25), m.chessFront);
      pS.position.set(wx + sx * (wallT * 0.5 + 0.015), cpBase + 1.85, cpCz + 2.95);
      pS.rotation.y = sx > 0 ? Math.PI / 2 : -Math.PI / 2;
      archGroup.add(pS);
    }
  }

  // Dark charcoal Cantonese barrel-tile double-pitched roof slopes (Ref 14)
  const rX0 = cpCx - cpW * 0.5 - 0.22, rX1 = cpCx + cpW * 0.5 + 0.22;
  const rZ0 = cpCz - cpD * 0.5 - 0.52, rZ1 = cpCz + cpD * 0.5 + 0.52;
  quad(archGroup, m.darkTile, [
    v(rX0, cpBase + cpH - 0.22, rZ1), v(rX1, cpBase + cpH - 0.22, rZ1),
    v(rX1, cpBase + cpRidgeH + 0.05, cpCz), v(rX0, cpBase + cpRidgeH + 0.05, cpCz),
  ], 0.32);
  quad(archGroup, m.darkTile, [
    v(rX1, cpBase + cpH - 0.22, rZ0), v(rX0, cpBase + cpH - 0.22, rZ0),
    v(rX0, cpBase + cpRidgeH + 0.05, cpCz), v(rX1, cpBase + cpRidgeH + 0.05, cpCz),
  ], 0.32);
  // Roof ridge roll
  box(archGroup, m.darkGranite, cpCx, cpBase + cpRidgeH + 0.14, cpCz, cpW + 0.4, 0.22, 0.32);

  // =========================================================================
  // 6) HERITAGE RELIEF WALL (香港仔歷史浮雕牆, Ref 09)
  // =========================================================================
  const rwX = 46.5, rwZ = -19.5;
  box(archGroup, m.darkGranite, rwX, QUAY_Y + 0.32, rwZ, 11.4, 0.64, 0.72);
  box(archGroup, m.stuccoWhite, rwX, QUAY_Y + 1.55, rwZ, 11.2, 1.85, 0.58);
  // Dark Cantonese tiled wall coping cap (Ref 09)
  quad(archGroup, m.darkTile, [
    v(rwX - 5.8, QUAY_Y + 2.48, rwZ + 0.52), v(rwX + 5.8, QUAY_Y + 2.48, rwZ + 0.52),
    v(rwX + 5.8, QUAY_Y + 2.84, rwZ), v(rwX - 5.8, QUAY_Y + 2.84, rwZ),
  ], 0.35);
  quad(archGroup, m.darkTile, [
    v(rwX + 5.8, QUAY_Y + 2.48, rwZ - 0.52), v(rwX - 5.8, QUAY_Y + 2.48, rwZ - 0.52),
    v(rwX - 5.8, QUAY_Y + 2.84, rwZ), v(rwX + 5.8, QUAY_Y + 2.84, rwZ),
  ], 0.35);
  // Brass/bronze fishing-junk bas-relief frieze inset into front face
  box(archGroup, m.reliefFrieze, rwX, QUAY_Y + 1.56, rwZ + 0.31, 9.6, 1.18, 0.06);

  // =========================================================================
  // 7) MARITIME WATERFRONT PLAYGROUND (Ref 22, x=+62..+84, z=-22..-9)
  // =========================================================================
  box(groundGroup, m.playground, 73.0, QUAY_Y + 0.05, -15.5, 22.0, 0.10, 12.6);
  // Blue whale / nautilus climbing sphere dome with blue geodesic ribs, white water-spout & stainless curved slide (Ref 22)
  const whX = 68.5, whZ = -15.2;
  const whaleGeo = new T.SphereGeometry(2.08, map ? 8 : 14, map ? 6 : 10);
  const whaleMesh = mesh(archGroup, whaleGeo, m.glass);
  whaleMesh.position.set(whX, QUAY_Y + 2.08, whZ);
  // Blue geodesic ribs framing the whale climbing globe (Ref 22)
  if (!map) {
    const hoopGeo = new T.TorusGeometry(2.14, 0.075, 6, 20);
    for (const rotY of [0, Math.PI / 3, (2 * Math.PI) / 3]) {
      const h = mesh(archGroup, hoopGeo, m.whaleBlue);
      h.position.set(whX, QUAY_Y + 2.08, whZ);
      h.rotation.y = rotY;
    }
    const eq = mesh(archGroup, hoopGeo, m.whaleBlue);
    eq.position.set(whX, QUAY_Y + 2.08, whZ);
    eq.rotation.x = Math.PI / 2;
  }
  // Cute white whale water-spout puff atop the dome (Ref 22!)
  for (const [dx, dz] of [[0, 0], [-0.32, 0.14], [0.32, -0.10]]) {
    cylinder(archGroup, m.stuccoWhite, whX + dx, QUAY_Y + 4.35, whZ + dz, 0.24, 0.34);
  }
  // Whale tail fin & stainless slide chute
  box(archGroup, m.whaleBlue, whX + 2.38, QUAY_Y + 1.25, whZ, 0.55, 1.75, 1.15, 0.25);
  beam(archGroup, m.steel, v(whX - 0.9, QUAY_Y + 2.0, whZ + 1.6), v(whX - 0.2, QUAY_Y + 0.35, whZ + 4.0), 0.72, 0.58);
  // Modern steel A-frame basket swing with 4 taut suspension ropes connecting rim to crossbar (Ref 22)
  const swX = 77.5, swZ = -14.8;
  beam(archGroup, m.ironDark, v(swX - 2.2, QUAY_Y, swZ - 1.1), v(swX - 1.9, QUAY_Y + 2.95, swZ), 0.12, 0.12);
  beam(archGroup, m.ironDark, v(swX - 2.2, QUAY_Y, swZ + 1.1), v(swX - 1.9, QUAY_Y + 2.95, swZ), 0.12, 0.12);
  beam(archGroup, m.ironDark, v(swX + 2.2, QUAY_Y, swZ - 1.1), v(swX + 1.9, QUAY_Y + 2.95, swZ), 0.12, 0.12);
  beam(archGroup, m.ironDark, v(swX + 2.2, QUAY_Y, swZ + 1.1), v(swX + 1.9, QUAY_Y + 2.95, swZ), 0.12, 0.12);
  box(archGroup, m.ironDark, swX, QUAY_Y + 2.95, swZ, 4.1, 0.14, 0.14);
  cylinder(archGroup, m.tireRubber, swX, QUAY_Y + 0.72, swZ, 0.65, 0.12);
  // 4 steel suspension chains/ropes grounding the basket swing cleanly to the upper crossbar
  for (const [rx, rz, topX] of [
    [-0.56, -0.32, -0.95], [-0.56, 0.32, -0.95],
    [ 0.56, -0.32,  0.95], [ 0.56, 0.32,  0.95],
  ]) {
    beam(archGroup, m.ironDark, v(swX + rx, QUAY_Y + 0.76, swZ + rz), v(swX + topX, QUAY_Y + 2.94, swZ), 0.032, 0.032);
  }

  // =========================================================================
  // 8) BRONZE TRADITIONAL FISHERMAN SCULPTURE & REAL DIRECTIONAL SIGN (Ref 12 & 22)
  // =========================================================================
  // Located right beside the eastern edge of playground (x = +87.5, z = -11.5)
  const scX = 87.5, scZ = -11.5;
  // Stepped light-granite plinth framed by curved pink-granite low planter wall (Ref 12)
  box(archGroup, m.graniteEdge, scX, QUAY_Y + 0.14, scZ, 3.6, 0.28, 2.8);
  box(archGroup, m.granite, scX, QUAY_Y + 0.30, scZ, 3.0, 0.12, 2.3);
  // Pink-granite backdrop planter wall (Ref 12)
  box(archGroup, m.pinkGranite, scX, QUAY_Y + 0.62, scZ - 1.55, 4.6, 1.24, 0.45);
  box(archGroup, m.graniteEdge, scX, QUAY_Y + 1.28, scZ - 1.55, 4.75, 0.12, 0.56);
  box(archGroup, m.pinkGranite, scX - 2.2, QUAY_Y + 0.62, scZ - 0.5, 0.45, 1.24, 2.2);
  box(archGroup, m.graniteEdge, scX - 2.2, QUAY_Y + 1.28, scZ - 0.5, 0.56, 0.12, 2.3);
  // Mount our Blender sculpted bronze fisherman statue!
  if (!map && window.makeAberdeenFishermanSculpture) {
    const fishGeo = window.makeAberdeenFishermanSculpture(T);
    const fishMesh = mesh(archGroup, fishGeo, m.bronze);
    fishMesh.position.set(scX + 0.25, QUAY_Y + 0.36, scZ + 0.08);
    fishMesh.rotation.y = 0.22;
  } else {
    // Distant map silhouette
    box(archGroup, m.bronze, scX + 0.1, QUAY_Y + 1.05, scZ, 1.1, 1.35, 0.8);
    cylinder(archGroup, m.bronze, scX - 0.25, QUAY_Y + 1.55, scZ, 0.42, 0.18);
  }
  // Real Hong Kong LCSD / TD directional fingerpost behind the sculpture (verified directly in Ref 12!)
  cylinder(archGroup, m.ironDark, scX + 3.2, QUAY_Y + 1.7, scZ - 2.4, 0.06, 3.4);
  sign(archGroup, [
    { text: "← 香港仔海濱公園 Aberdeen Promenade", size: 0.22, color: "#ffffff" },
    { text: "→ 街渡碼頭 To Pier / 往南丫島渡輪 Lamma Island", size: 0.20, color: "#ffffff" },
  ], scX + 3.2, QUAY_Y + 2.85, scZ - 2.30, 2.25, 0.72, {
    bg: "#b82d6b", ink: "#ffffff", accent: { y0: 0.50, h: 0.50, color: "#1c5ba8" },
  });

  // =========================================================================
  // 9) EASTERN CURVED SEAWALL TENSILE-SAIL SHADE PERGOLAS (Ref 27, x = +121..+136)
  // =========================================================================
  const sailBays = [
    [122.0, 2.5, -0.68],
    [127.8, 6.8, -0.68],
    [133.6, 11.2, -0.68],
  ];
  for (const [sx, sz, rot] of sailBays) {
    // Inclined brown steel/timber mast posts & curved white tensile-sail shade canopy
    cylinder(archGroup, m.timberDark, sx, QUAY_Y + 2.2, sz, 0.14, 4.4);
    const cos = Math.cos(rot), sin = Math.sin(rot);
    const localPt = (lx, ly, lz) => v(sx + lx * cos + lz * sin, QUAY_Y + ly, sz - lx * sin + lz * cos);
    const pA = localPt(-2.8, 3.2, -1.6), pB = localPt(2.8, 3.2, -1.6);
    const pC = localPt(2.8, 4.5, 2.4), pD = localPt(-2.8, 4.5, 2.4);
    const pMid = localPt(0.0, 3.55, 0.2);
    // Four-facet hyperbolic saddle tensile sail (glows warm golden-white at night as in Ref 27!)
    quad(archGroup, m.canopyGlow, [pA, pB, pMid]);
    quad(archGroup, m.canopyGlow, [pB, pC, pMid]);
    quad(archGroup, m.canopyGlow, [pC, pD, pMid]);
    quad(archGroup, m.canopyGlow, [pD, pA, pMid]);
    beam(archGroup, m.timberLight, localPt(0, 2.9, 0), pC, 0.08, 0.08);
    beam(archGroup, m.timberLight, localPt(0, 2.9, 0), pD, 0.08, 0.08);
  }
};
