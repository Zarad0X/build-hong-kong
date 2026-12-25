// Close-only waterfront planting (HK_PROPS.garden), roadside street furniture (HK_PROPS.roadside),
// heritage Victorian twin-arm glass lanterns, shaded Chess Pavilion interior, ship's anchor,
// Aberdeen Praya Road soft context extension (F17) & rich harbour night lighting (F20).
window.buildAberdeenCloseDetails = k => {
  const {
    T, connected, hk, P, WATER_Y, QUAY_Y, archGroup, pierGroup, groundGroup, seawallGroup, treeGroup, nightGroup,
    m, v, rng, box, cylinder, beam, tire, inst, board, cone, cyl, ringGeo,
    parkTrees, boardwalkPlanters, houseboats, yachts,
  } = k;

  // =========================================================================
  // 1) LUSH HK_PROPS.garden WATERFRONT TREES, PALMS, CLIPPED HEDGES & RED CORDYLINE (F16!)
  // =========================================================================
  const G = P.garden({ group: treeGroup, seed: "aberdeen-shelter" });
  const rdG = G.near("promenade");

  // 18 fuller taller broadleaf shade trees in recessed textured gravel/mulch tree pits (Ref 10!)
  const pitMat = m.treeSoil ?? m.soil;
  for (const pt of parkTrees) {
    G.broadleaf(pt.x, QUAY_Y, pt.z, pt.h, {
      kind: pt.kind, spread: pt.s, base: 0.34, stems: pt.stems, seed: pt.seed,
    });
    // Flush granite kerb framing warm gravelly bark/mulch soil pit (Ref 10 — NOT a black square sticker!)
    box(seawallGroup, pitMat, pt.x, QUAY_Y + 0.015, pt.z, 1.56, 0.025, 1.56);
    box(seawallGroup, m.graniteEdge, pt.x, QUAY_Y + 0.028, pt.z - 0.82, 1.74, 0.04, 0.12);
    box(seawallGroup, m.graniteEdge, pt.x, QUAY_Y + 0.028, pt.z + 0.82, 1.74, 0.04, 0.12);
    box(seawallGroup, m.graniteEdge, pt.x - 0.82, QUAY_Y + 0.028, pt.z, 0.12, 0.04, 1.56);
    box(seawallGroup, m.graniteEdge, pt.x + 0.82, QUAY_Y + 0.028, pt.z, 0.12, 0.04, 1.56);
  }

  // Tall waterfront palms visible behind Relief Wall & Playground (Ref 10 left & Ref 04 left!)
  const palmSpots = [[43.5, -24.5, 10.2], [47.2, -25.2, 11.0], [61.5, -24.5, 9.8], [64.2, -25.0, 10.6], [-18.2, -29.5, 10.4]];
  for (let i = 0; i < palmSpots.length; i++) {
    const [px, pz, ph] = palmSpots[i];
    const leanX = (rdG() - 0.5) * 0.5, leanZ = (rdG() - 0.5) * 0.5;
    G.limb(
      [0, 0.25, 0.55, 0.85, 1.0].map(t => v(px + leanX * t * t, QUAY_Y + ph * t - (t === 0 ? 0.1 : 0), pz + leanZ * t * t)),
      0.24, 0.13, 8, [0.58, 0.55, 0.50]
    );
    G.fern(px + leanX, QUAY_Y + ph - 0.25, pz + leanZ, 2.45, { fronds: 13, seed: 50 + i });
    G.fern(px + leanX, QUAY_Y + ph + 0.15, pz + leanZ, 1.95, { fronds: 8, seed: 70 + i });
  }

  // Helper: fill a circular granite planter with DENSE manicured clipped boxwood dome (Ref 03 & 14!)
  function fillRoundPlanter(cx, cz, rad, baseY, seedOff = 0) {
    const r = G.near("rp" + seedOff);
    const h = 0.72;
    const count = Math.round(rad * rad * 48);
    for (let i = 0; i < count; i++) {
      const ang = i * 2.39996 + r() * 0.5;
      const frac = Math.sqrt((i + 0.5) / count);
      const d = frac * rad * 0.96;
      const py = baseY + h * Math.sqrt(Math.max(0.08, 1 - frac * frac * 0.80));
      const n = v(Math.cos(ang) * frac * 0.7, 0.85, Math.sin(ang) * frac * 0.7).normalize();
      G.clip(v(cx + Math.cos(ang) * d, py, cz + Math.sin(ang) * d), n, 0.50 + r() * 0.16, 0.62 + 0.36 * (1 - frac), r, 0.45);
    }
  }

  // Fill the 3 round boardwalk planters (Ref 03) + lush big-leaf shade tree rising from east boardwalk planter!
  if (boardwalkPlanters) {
    boardwalkPlanters.forEach(([px, pz, r], idx) => fillRoundPlanter(px, pz, r, QUAY_Y + 0.74, 100 + idx * 17));
    G.broadleaf(8.8, QUAY_Y + 0.72, -14.8, 6.2, { kind: "big", spread: 5.2, base: 0.36, stems: 1, seed: 301 });
  }

  // Manicured clipped hedges in Playground backdrop & U-shaped Fisherman planter (NOTE: removed unverified front-left Chess box!)
  const rectBeds = [
    // Low backdrop hedge behind Playground pink-granite wall (Ref 04!)
    [74.5, -22.8, 21.5, 1.8, QUAY_Y + 1.05, false],
    // Rear & side clipped green boxwood hedge wrapping Fisherman Sculpture U-shaped planter (Ref 11!)
    [87.5, -13.6, 5.2, 1.6, QUAY_Y + 1.18, true],
    // North park perimeter green border hedges softening edge toward Aberdeen Praya Road (clear of Viewing Deck rear wall!)
    [-55.0, -37.2, 42.0, 1.8, QUAY_Y + 0.08, false],
    [ 22.0, -35.8, 22.0, 1.8, QUAY_Y + 0.08, false],
    [ 98.0, -26.8, 22.0, 1.6, QUAY_Y + 0.08, false],
  ];
  rectBeds.forEach(([bx, bz, bw, bd, by, isFish], bi) => {
    const r = G.near("bed" + bi);
    const step = bw > 20 ? 0.62 : 0.38;
    for (let x = bx - bw * 0.48; x <= bx + bw * 0.48; x += step) {
      for (let z = bz - bd * 0.42; z <= bz + bd * 0.42; z += 0.42) {
        const jx = x + (r() - 0.5) * 0.16, jz = z + (r() - 0.5) * 0.16;
        // Dense lush emerald clipped hedge clusters (NO spiky brown grass!)
        G.clip(v(jx, by + 0.28 + r() * 0.24, jz), v((r() - 0.5) * 0.35, 1, (r() - 0.5) * 0.35).normalize(), 0.54 + r() * 0.16, 0.62 + r() * 0.32, r, 0.38);
      }
    }
    if (isFish) {
      // Authentic broad deep-crimson/burgundy Red Cordyline (紅葉朱蕉) tufts rising cleanly right behind Fisherman Sculpture (Ref 11 right!)
      for (let k = 0; k < 14; k++) {
        const cx = 88.2 + (k % 5) * 0.48 + (r() - 0.5) * 0.18;
        const cz = -13.5 - Math.floor(k / 5) * 0.42 + (r() - 0.5) * 0.15;
        G.clump(cx, by + 0.12, cz, "big", 1.15 + r() * 0.35, {
          count: 4,
          tint: [1.45, 0.32, 0.40],
          seed: 900 + k * 7,
        });
      }
    }
  });
  // Slender airy broadleaf tree rising cleanly behind the Fisherman Sculpture (Ref 11 upper right — NO sign to clip!)
  G.broadleaf(89.2, QUAY_Y + 1.12, -14.2, 6.2, { kind: "airy", spread: 4.8, base: 0.42, stems: 1, seed: 302 });
  // Compact rounded ornamental shrubs behind Playground swing & fisherman (Ref 04 right!)
  for (const [sx, sz, sh] of [[82.5, -22.6, 2.8], [86.0, -22.4, 2.6], [67.0, -22.6, 2.6]]) {
    G.broadleaf(sx, QUAY_Y + 1.02, sz, sh, { kind: "shrub", spread: 2.1, base: 0.25, seed: Math.round(sx * 7) });
  }

  // Enlarged Giant Cast-Iron Ship's Anchor Monument beneath the gnarled banyan right of Chess Pavilion (Ref 14, F16!)
  const anX = 39.0, anZ = -13.0;
  cylinder(archGroup, m.graniteEdge, anX, QUAY_Y + 0.34, anZ, 1.72, 0.68);
  cylinder(archGroup, m.soil, anX, QUAY_Y + 0.66, anZ, 1.54, 0.08);
  fillRoundPlanter(anX, anZ, 1.50, QUAY_Y + 0.66, 222);
  box(archGroup, m.ironDark, anX, QUAY_Y + 2.05, anZ, 0.20, 2.55, 0.20);
  box(archGroup, m.ironDark, anX, QUAY_Y + 2.95, anZ, 1.48, 0.18, 0.18);
  inst(archGroup, ringGeo, m.ironDark, v(anX, QUAY_Y + 3.42, anZ), v(0.24, 0.24, 0.24));
  // Curved heavy iron anchor arms & spade flukes
  for (const s of [-1, 1]) {
    beam(archGroup, m.ironDark, v(anX, QUAY_Y + 0.85, anZ), v(anX + s * 0.72, QUAY_Y + 1.15, anZ), 0.18, 0.16);
    beam(archGroup, m.ironDark, v(anX + s * 0.72, QUAY_Y + 1.15, anZ), v(anX + s * 1.16, QUAY_Y + 1.78, anZ), 0.16, 0.15);
    box(archGroup, m.ironDark, anX + s * 1.20, QUAY_Y + 1.84, anZ, 0.36, 0.34, 0.12, s * 0.55);
  }

  G.plant("aberdeen-waterfront");

  // =========================================================================
  // 2) HK_PROPS.roadside STREET FURNITURE, COVERS, GRATES, BINS, HYDRANT & NORTH ROAD RAILINGS!
  // =========================================================================
  const r = P.roadside({ hk, group: seawallGroup, seed: "aberdeen-shelter" });
  for (const [cx, cz] of [
    [-72, -5.8], [-54, -6.2], [-32, -5.6], [42, -5.4], [52, -7.2], [68, -4.8], [86, -5.2], [104, -5.0],
    [25.5, -17.4], [28.0, -10.2], [33.5, -9.8], // Boardwalk flush iron covers (Ref 09!)
  ]) {
    r.cover(cx, cz, { y: cx > -21 && cx < 37 ? QUAY_Y + 0.06 : QUAY_Y, size: 0.78 });
  }
  for (let gx = -68; gx <= 104; gx += 16) {
    if (gx > 46 && gx < 59) continue;
    r.grate(gx, -1.55, { y: QUAY_Y, turn: 0 });
  }
  r.tactile(47.4, -3.9, { y: QUAY_Y, count: 6 });
  r.tactile(-82.4, -1.6, { y: QUAY_Y, count: 5 });
  r.tactile(111.8, -1.6, { y: QUAY_Y, count: 5 });
  // Hong Kong waterfront wooden-slat park litter bins paired with lamp posts (Ref 10!)
  for (const [bx, bz] of [[-60.8, -2.5], [-28.8, -2.5], [14.8, -2.5], [42.8, -2.5], [62.8, -2.5], [94.8, -2.5]]) {
    r.bin(bx, bz, Math.PI, { y: QUAY_Y, color: 0x8b5b38 });
  }
  // Iconic red standpipe/hydrant on boardwalk in front of boat pavilions (Ref 03!)
  r.hydrant(-1.8, -6.2, { y: QUAY_Y + 0.06, color: "red" });
  // Hong Kong galvanized pedestrian guardrails along north Aberdeen Praya Road park boundary (Ref 08 & 11, F17!)
  r.rail([[-78, -38.6], [-20, -39.0]], { y: QUAY_Y });
  r.rail([[ 16, -38.3], [ 48, -32.2]], { y: QUAY_Y });
  r.rail([[ 50, -32.0], [ 88, -29.2]], { y: QUAY_Y });
  r.rail([[ 90, -29.0], [134, -24.2]], { y: QUAY_Y });
  r.finish("ab_roadside");

  // =========================================================================
  // 3) HERITAGE VICTORIAN TWIN-ARM SCROLL BLACK GLASS LANTERNS (Ref 10 & 09, F9 & F11!)
  // =========================================================================
  const lampSpots = [
    [-95, -2.4], [-77, -2.4], [-60, -2.4], [-44, -2.4], [-28, -2.4], [-14, -2.4],
    [0, -2.4], [14, -2.4], [28, -2.4], [42.0, -2.4], [62.0, -2.4], [78, -2.4],
    [94, -2.4], [107, -2.4], [123.5, 4.6], [132.5, 11.2],
    [-16, -15.5], [16, -15.5], [24.2, -13.6], [38.2, -13.6], [64, -8.8], [84, -8.8],
  ];
  const poolGeo = new T.PlaneGeometry(6.8, 6.8);
  poolGeo.rotateX(-Math.PI / 2);
  for (const [lx, lz] of lampSpots) {
    // Tapered fluted cast-iron base pedestal & slim shaft
    cylinder(seawallGroup, m.ironDark, lx, QUAY_Y + 0.42, lz, 0.13, 0.84);
    cylinder(seawallGroup, m.ironDark, lx, QUAY_Y + 0.90, lz, 0.095, 0.16);
    cylinder(seawallGroup, m.ironDark, lx, QUAY_Y + 2.48, lz, 0.055, 3.15);
    cylinder(seawallGroup, m.ironDark, lx, QUAY_Y + 4.18, lz, 0.032, 0.34); // central finial spike
    // Twin graceful S-curved Victorian scroll bracket arms + glazed hexagonal black-framed lanterns (Ref 10!)
    for (const s of [-1, 1]) {
      const a0 = v(lx, QUAY_Y + 3.82, lz);
      const a1 = v(lx + s * 0.24, QUAY_Y + 4.16, lz);
      const a2 = v(lx + s * 0.44, QUAY_Y + 4.26, lz);
      const a3 = v(lx + s * 0.50, QUAY_Y + 4.10, lz);
      beam(seawallGroup, m.ironDark, a0, a1, 0.032, 0.032, cyl);
      beam(seawallGroup, m.ironDark, a1, a2, 0.028, 0.028, cyl);
      beam(seawallGroup, m.ironDark, a2, a3, 0.026, 0.026, cyl);
      // Small scroll brace under arm
      beam(seawallGroup, m.ironDark, v(lx, QUAY_Y + 3.55, lz), v(lx + s * 0.26, QUAY_Y + 3.92, lz), 0.020, 0.020);
      const hx = lx + s * 0.50, hy = QUAY_Y + 3.84;
      // Glazed hexagonal lantern housing + warm inner bulb + black roof cap & finial!
      cylinder(seawallGroup, m.lanternGlass ?? m.glass, hx, hy, lz, 0.13, 0.34);
      cylinder(seawallGroup, m.warmLamp, hx, hy, lz, 0.055, 0.16);
      inst(seawallGroup, cone, m.ironDark, v(hx, hy + 0.26, lz), v(0.18, 0.20, 0.18));
      cylinder(seawallGroup, m.ironDark, hx, hy - 0.19, lz, 0.09, 0.05);
      // Bright glowing lantern halo in night mode (Ref 12 & 15!)
      cylinder(nightGroup, m.warmLamp, hx, hy, lz, 0.26, 0.46);
    }
    inst(nightGroup, poolGeo, m.lampPool, v(lx, QUAY_Y + 0.12, lz), v(1, 1, 1));
  }

  // =========================================================================
  // 4) SLOPED WATERFRONT INFO PLAQUES (Ref 15), BENCHES, BOLLARDS & SHADED CHESS INTERIOR (F14!)
  // =========================================================================
  for (const ix of [43.8, 92.0, 108.6]) {
    cylinder(seawallGroup, m.ironDark, ix, QUAY_Y + 0.55, -1.65, 0.035, 1.10);
    if (m.infoPlaque) {
      const pm = new T.Mesh(new T.PlaneGeometry(0.92, 0.62), m.infoPlaque);
      pm.position.set(ix, QUAY_Y + 1.12, -1.62);
      pm.rotation.order = "YXZ";
      pm.rotation.y = Math.PI;
      pm.rotation.x = -0.68;
      seawallGroup.add(pm);
    }
  }
  for (const bx of [-66, -50, -34, 42, 66, 98, 121.5, 128.5, 134.5]) {
    const bz = bx > 115 ? (bx - 118) * 0.72 - 0.8 : -4.6;
    const rotB = bx > 115 ? -0.64 : 0;
    box(archGroup, m.timberWarm, bx, QUAY_Y + 0.46, bz, 2.1, 0.08, 0.56, rotB);
    box(archGroup, m.timberWarm, bx, QUAY_Y + 0.84, bz - 0.24, 2.1, 0.42, 0.07, rotB);
    box(archGroup, m.ironDark, bx - 0.85, QUAY_Y + 0.35, bz, 0.08, 0.70, 0.52, rotB);
    box(archGroup, m.ironDark, bx + 0.85, QUAY_Y + 0.35, bz, 0.08, 0.70, 0.52, rotB);
  }
  const rdB = rng(555);
  for (const bx of [-125, -112, -100, -86, -68, -48, -28, -8, 12, 32, 64, 84, 102]) {
    const bz = bx < -97 ? -0.78 : -1.52;
    cylinder(seawallGroup, m.ironDark, bx, QUAY_Y + 0.32, bz, 0.17, 0.64);
    cylinder(seawallGroup, m.ironDark, bx, QUAY_Y + 0.62, bz, 0.22, 0.12);
    if (rdB() > 0.35) {
      inst(seawallGroup, ringGeo, m.ropeTan, v(bx + 0.48, QUAY_Y + 0.06, bz - 0.08), v(0.28, 0.14, 0.28), [Math.PI / 2, 0, 0]);
    }
  }

  // Shaded Chess Pavilion interior: heavy dark weathered granite square-block stools & thick tables + green bin (Ref 09 & 14, F14!)
  const cpCx = 31.3, cpCz = -17.8, cpBase = QUAY_Y + 0.12;
  const stMat = m.stoneDark ?? m.graniteEdge;
  for (const [tx, tz] of [[-2.4, -2.0], [2.4, -2.0], [-2.4, 2.0], [2.4, 2.0]]) {
    box(archGroup, stMat, cpCx + tx, cpBase + 0.38, cpCz + tz, 0.44, 0.76, 0.44);
    box(archGroup, stMat, cpCx + tx, cpBase + 0.79, cpCz + tz, 1.08, 0.12, 1.08);
    for (const [sx, sz] of [[-0.84, 0], [0.84, 0], [0, -0.84], [0, 0.84]]) {
      box(archGroup, stMat, cpCx + tx + sx, cpBase + 0.24, cpCz + tz + sz, 0.38, 0.48, 0.38);
    }
  }
  // Small dark green park bin & framed notice board inside Chess Pavilion (Ref 09!)
  cylinder(archGroup, m.pontoonDarkGreen, cpCx + 4.1, cpBase + 0.42, cpCz + 2.8, 0.22, 0.84);
  box(archGroup, m.ironDark, cpCx - 4.54, cpBase + 1.55, cpCz - 2.6, 0.06, 0.65, 0.92);
  for (const dx of [-2.4, 2.4]) {
    box(nightGroup, m.warmLamp, cpCx + dx, cpBase + 3.62, cpCz, 1.15, 0.14, 1.15);
  }

  // Fish market crates, Tsui Wah coiled hawser & pontoon tire fenders
  const crateSpots = [
    [-128, -3.2], [-126.5, -3.6], [-121, -2.8], [-115, -3.5], [-108, -2.6], [-103, -3.1],
    [-94.5, -1.8], [-74.8, -1.9],
  ];
  crateSpots.forEach(([cx, cz], i) => {
    box(pierGroup, i % 2 === 0 ? m.crateYellow : m.crateBlue, cx, QUAY_Y + 0.28, cz, 0.85, 0.52, 0.56, i * 0.25);
    box(pierGroup, i % 2 ? m.crateYellow : m.crateRed, cx + 0.12, QUAY_Y + 0.78, cz - 0.08, 0.82, 0.48, 0.54, -i * 0.18);
  });
  inst(pierGroup, ringGeo, m.ropeTan, v(110.1, WATER_Y + 1.12, 10.6), v(0.42, 0.22, 0.42), [Math.PI / 2, 0, 0]);
  for (const [px, zStart, zEnd, hw] of [
    [-92.2, 9.6, 17.2, 2.38], [-81.4, 9.6, 18.4, 2.52], [-72.8, 11.4, 24.0, 2.68], [113.4, 9.6, 26.8, 4.18],
  ]) {
    for (let pz = zStart; pz <= zEnd; pz += 2.4) {
      tire(pierGroup, px - hw, WATER_Y + 0.68, pz, 0.34, Math.PI / 2);
      tire(pierGroup, px + hw, WATER_Y + 0.68, pz, 0.34, Math.PI / 2);
    }
  }

  // =========================================================================
  // 5) STUDIO-ONLY LEVEL ABERDEEN PRAYA ROAD & SOFT EDGE APRON (F17: eliminates 2.5 m north cliff!)
  //    Named "studio_only_road_extension" so match.mjs bounds stay exact while eye-street stands on road!
  // =========================================================================
  if (!connected) {
    const street = P.street({ hk, detail: "viewer" });
    const roadMat = new T.MeshStandardMaterial({
      color: "#2c2f32", roughness: 0.94, transparent: true, depthWrite: true,
    });
    hk.shader(roadMat, "ab-praya-road-v2", `
      vec2 p=hkPos.xz;
      float n1=hsValue(p*.28), n2=hsValue(p*1.6+4.2), grit=hsHash(floor(p*90.));
      // Authentic dark weathered HK asphalt carriageway (Ref 08 foreground!)
      vec3 c=vec3(.078,.082,.088)*(.80+.30*n1+.12*(n2-.5)+.08*(grit-.5));
      float dash=step(.48,fract(p.x/6.0));
      float ln1=1.-smoothstep(.04,.09,abs(p.y+42.0));
      float ln2=1.-smoothstep(.04,.09,abs(p.y+49.5));
      float dbl=1.-smoothstep(.04,.09,abs(p.y+52.0));
      c=mix(c,vec3(.56,.55,.50),max(max(ln1,ln2)*dash,dbl)*.72);
      outgoingLight=c*max(.55,dot(outgoingLight,vec3(.333))/max(dot(diffuseColor.rgb,vec3(.333)),.01));
      float aN=1.-smoothstep(-49.0,-58.0,p.y);
      float aW=smoothstep(-154.0,-140.0,p.x);
      float aE=1.-smoothstep(144.0,158.0,p.x);
      float aS=1.-smoothstep(-16.0,-2.0,p.y);
      diffuseColor.a*=aN*aW*aE*aS;
    `, street.uniforms(), street.STREET);

    const apron = new T.Mesh(new T.PlaneGeometry(316, 60).rotateX(-Math.PI / 2), roadMat);
    apron.name = "studio_only_road_extension";
    apron.position.set(2, QUAY_Y - 0.04, -30);
    apron.receiveShadow = true;
    groundGroup.add(apron);

    // Iconic Hong Kong concrete Jersey median divider along Aberdeen Praya Road (seen verbatim in Ref 08 foreground!)
    const jersey = new T.Mesh(new T.BoxGeometry(276, 0.92, 0.58), m.concreteWarm);
    jersey.name = "studio_only_road_extension";
    jersey.position.set(0, QUAY_Y + 0.42, -45.8);
    jersey.receiveShadow = true;
    groundGroup.add(jersey);
  }

  // =========================================================================
  // 6) RICH NIGHT-MODE HARBOUR LIGHTING & SHIMMERING WATER REFLECTIONS (Ref 12 & 15, F20!)
  // =========================================================================
  for (const pz of [11.5, 16.0, 20.5, 25.0]) {
    box(nightGroup, m.pierTube, 113.4, WATER_Y + 3.62, pz, 5.8, 0.16, 1.8);
  }
  box(nightGroup, m.pierTube, -81.4, WATER_Y + 3.55, 13.8, 3.8, 0.16, 8.2);
  box(nightGroup, m.warmLamp, -92.2, WATER_Y + 3.35, 13.4, 3.4, 0.16, 6.8);
  box(nightGroup, m.warmLamp, -72.8, WATER_Y + 3.55, 13.0, 3.6, 0.16, 4.2);
  for (let fx = -130; fx <= -101; fx += 7.2) {
    box(nightGroup, m.pierTube, fx, QUAY_Y + 5.12, -7.4, 3.6, 0.16, 0.48);
  }
  // Warm glow across Viewing Deck, 3-bay & arched Boat Pavilions, and Fisherman/Playground promenade!
  box(nightGroup, m.warmLamp, -1.0, QUAY_Y + 3.62, -17.8, 14.5, 0.24, 0.32);
  for (const [mx, mz] of [[-6.6, -21.8], [-1.0, -19.2], [4.8, -21.4]]) {
    cylinder(nightGroup, m.warmLamp, mx, QUAY_Y + 4.95, mz, 0.54, 0.18);
  }
  for (const [bx, bz] of [[-9.8, -9.5], [2.2, -10.8], [11.6, -11.4]]) {
    box(nightGroup, m.warmLamp, bx, QUAY_Y + 2.38, bz, 4.2, 0.16, 0.48);
    for (const dx of [-1.4, 0, 1.4]) {
      cylinder(nightGroup, m.lanternRed, bx + dx, QUAY_Y + 2.08, bz, 0.16, 0.28);
    }
  }
  for (const [px, pz] of [[-92.2, 9.5], [-81.4, 9.0], [-81.4, 18.6], [113.4, 9.2]]) {
    for (const dx of [-1.4, 0, 1.4]) {
      cylinder(nightGroup, m.lanternRed, px + dx, WATER_Y + 3.32, pz, 0.16, 0.30);
    }
  }
  // Glowing warm cabin interiors across all 6 houseboats & 2 cruisers
  for (const [hx, hz, rot, len, wid] of houseboats) {
    box(nightGroup, m.warmLamp, hx, WATER_Y + 2.25, hz, wid * 0.90, 0.84, len * 0.66, rot);
  }
  for (const [yx, yz, rot, len] of yachts) {
    box(nightGroup, m.warmLamp, yx, WATER_Y + 1.92, yz, 3.45, 0.50, len * 0.40, rot);
  }
};
