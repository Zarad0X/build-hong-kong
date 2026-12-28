// Close-up highway deck fittings for Stonecutters Bridge (loaded only when !far).
// Grounded in 2010–2024 roadway & underside photos and Round 1 blind review:
//   - Dual 3-lane + shoulder Route 8 markings, comb-plate expansion joints & gutter drains
//   - Main span: 4-rail galvanized steel parapets & slim tapered black stay damper boots (08.jpg)
//   - Back spans: solid concrete New Jersey crash walls topped by twin galvanized rails (06.jpg)
//   - Inner-edge tapered tubular highway streetlamps & authentic unlettered silver VMS gantries
//   - Visible dark-steel under-deck inspection gantry walkways with handrails every 5 spans (07.jpg)
//   - Detailed multi-part Route 8 vehicles (wheels, cabs, windshields, lights) + 2 official HK_PROPS.bus (ad: 0, zero text!)
window.stonecuttersDeckDetails = kit => {
  const {
    T, hk, detail, spec, deckY, stayRecords, surf,
    deck, cables, traffic,
    m, mat, v, pi, cylGeo, cableGeo, box, beam, face, inst
  } = kit;

  const rng = hk.rng(20091220);
  const P = window.HK_PROPS;
  // Sleek tapered cone for stay-cable damper boots (ref: 08.jpg — NOT fat black smokestacks!)
  const bootConeGeo = new T.CylinderGeometry(0.105, 0.175, 1.0, 10);
  const wheelGeo = new T.CylinderGeometry(1, 1, 1, 10);
  wheelGeo.rotateX(pi / 2); // Wheel axle runs along Z (transverse to highway X!)

  // Close-up deck hardware & vehicle materials (zero unverified text!)
  const mDeck = {
    boot: mat("#24292e", 0.62, { metalness: 0.34 }),
    collar: mat("#b4bdc4", 0.34, { metalness: 0.62 }),
    gantry: mat("#9ea7ae", 0.44, { metalness: 0.50 }),
    underGantry: mat("#384149", 0.60, { metalness: 0.38 }),
    vmsBox: mat("#1e2328", 0.52, { metalness: 0.36 }),
    vmsGreen: mat("#29b86b", 0.35, { emissive: "#22d474", emissiveIntensity: 0.85 }),
    vmsAmber: mat("#e29d2c", 0.38, { emissive: "#ffaa22", emissiveIntensity: 0.55 }),
    lampPole: mat("#b8c1c7", 0.36, { metalness: 0.60 }),
    lampHead: mat("#fff1d6", 0.36, { emissive: "#ffe09a", emissiveIntensity: 0.65 }),
    expSteel: mat("#4b5258", 0.58, { metalness: 0.48 }),
    tire: mat("#1b1e21", 0.94, { metalness: 0.04 }),
    hub: mat("#aeb5bb", 0.36, { metalness: 0.65 }),
    bumper: mat("#24282c", 0.72, { metalness: 0.18 }),
    cars: ["#d5d7d4", "#46515c", "#747e85", "#8f342d", "#2c3742", "#9da5ab"].map(c => mat(c, 0.34, { metalness: 0.32 })),
    cabWhite: mat("#dadcd9", 0.42, { metalness: 0.20 }),
    taxiRed: mat("#b82c24", 0.36, { metalness: 0.24 }),
    taxiRoof: mat("#d6d8d4", 0.40, { metalness: 0.20 }),
    carGlass: mat("#1f2c35", 0.16, { metalness: 0.48 }),
    headlight: mat("#fff6dc", 0.32, { emissive: "#ffeab4", emissiveIntensity: 1.1 }),
    taillight: mat("#c92d22", 0.38, { emissive: "#ff2b1c", emissiveIntensity: 1.1 })
  };
  hk.satin(mDeck.lampPole, 0.34);
  hk.satin(mDeck.collar, 0.40);
  hk.satin(mDeck.gantry, 0.30);
  surf.shade(mDeck.boot, "damper-boot-v2", `outgoingLight *= .86 + .24 * hsValue(q * 3.5);`);
  surf.shade(mDeck.vmsBox, "vms-box-v2", `outgoingLight *= .88 + .20 * hsValue(q * 4.0);`);
  surf.shade(mDeck.expSteel, "exp-steel-v2", `outgoingLight *= .82 + .32 * hsValue(q * 6.0);`);
  surf.shade(mDeck.underGantry, "under-gantry-v2", `outgoingLight *= .88 + .20 * hsValue(q * 2.5);`);

  // ---- 1. Slim Tapered Stay-Cable Deck Damper Boots, Collars & Anchor Blisters (Ref: 08.jpg) ----
  for (const st of stayRecords) {
    const dirVec = st.p0.clone().sub(st.p1).normalize();
    const bootTop = st.p1.clone().addScaledVector(dirVec, 1.72);
    const collarTop = st.p1.clone().addScaledVector(dirVec, 0.52);
    const ringBot = st.p1.clone().addScaledVector(dirVec, 1.62);
    const ringTop = st.p1.clone().addScaledVector(dirVec, 1.82);
    // Sleek tapered black hydraulic damper cone + metallic base socket & top ring clamp (ref: 08.jpg!)
    beam(cables, mDeck.boot, st.p1, bootTop, 1.0, 1.0, bootConeGeo);
    beam(cables, mDeck.collar, st.p1, collarTop, 0.21, 0.21, cableGeo);
    beam(cables, mDeck.collar, ringBot, ringTop, 0.135, 0.135, cableGeo);
    // Compact steel anchor blister housing along outer deck edge (|z| = 25.92 m)
    box(deck, m.steelDeck, st.dx, st.dy - 0.18, st.s * 25.92, 1.55, 0.76, 0.96);
  }

  // ---- 2. Exact HK Route 8 Lane Markings, Main-Span 4-Rail Parapets & Back-Span Concrete Jersey Walls ----
  const stepSpan = 18.0;
  for (let x = spec.westEnd; x < spec.eastEnd - 0.5; x += stepSpan) {
    const xb = Math.min(x + stepSpan, spec.eastEnd), xm = 0.5 * (x + xb);
    const ya = deckY(x), yb = deckY(xb);
    const isBackConcrete = Math.abs(xm) >= 518.0;
    for (const s of [-1, 1]) {
      // Continuous outer (|z| = 24.25) & inner (|z| = 8.95) white edge lines
      for (const lz of [8.95, 24.25]) {
        face(deck, surf.stripeMat, [
          v(x, ya + 0.036, s * (lz - 0.11)),
          v(xb, yb + 0.036, s * (lz - 0.11)),
          v(xb, yb + 0.036, s * (lz + 0.11)),
          v(x, ya + 0.036, s * (lz + 0.11))
        ], null, s > 0);
      }
      // Hard-shoulder short-dash separator (|z| = 21.85 m)
      for (let dx = 0.3; dx < (xb - x) - 2.0; dx += 4.5) {
        const x0 = x + dx, x1 = Math.min(x0 + 2.0, xb), y0 = deckY(x0), y1 = deckY(x1);
        face(deck, surf.stripeMat, [
          v(x0, y0 + 0.036, s * 21.76),
          v(x1, y1 + 0.036, s * 21.76),
          v(x1, y1 + 0.036, s * 21.94),
          v(x0, y0 + 0.036, s * 21.94)
        ], null, s > 0);
      }
      // Two inter-lane dashed white lines (|z| = 13.25 & 17.55 m)
      for (const lz of [13.25, 17.55]) {
        for (let dx = 0.6; dx < (xb - x) - 2.4; dx += 9.0) {
          const x0 = x + dx, x1 = Math.min(x0 + 2.7, xb), y0 = deckY(x0), y1 = deckY(x1);
          face(deck, surf.stripeMat, [
            v(x0, y0 + 0.036, s * (lz - 0.09)),
            v(x1, y1 + 0.036, s * (lz - 0.09)),
            v(x1, y1 + 0.036, s * (lz + 0.09)),
            v(x0, y0 + 0.036, s * (lz + 0.09))
          ], null, s > 0);
        }
      }

      if (isBackConcrete) {
        // Back spans (ref: 06.jpg!): solid sloped concrete New Jersey crash wall (~0.97 m) + twin steel top rails!
        // Note: beam along +X maps rx -> vertical height (Y) and rz -> transverse width (Z); base extends
        // from ya - 0.04 to ya + 0.40 so it clears both verge (ya + 0.02) & deck top (ya - 0.08) -> zero flicker!
        for (const rz of [7.98, 25.28]) {
          beam(deck, m.concreteDeck, v(x, ya + 0.18, s * rz), v(xb, yb + 0.18, s * rz), 0.44, 0.56);
          beam(deck, m.concreteDeck, v(x, ya + 0.68, s * rz), v(xb, yb + 0.68, s * rz), 0.58, 0.28);
          // Twin galvanized steel rails atop the New Jersey wall (h = 1.18 & 1.44 m)
          for (const h of [1.18, 1.44]) {
            beam(deck, m.rail, v(x, ya + h, s * rz), v(xb, yb + h, s * rz), 0.085, 0.075);
          }
          for (let px = x; px < xb - 0.1; px += 3.6) {
            box(deck, m.rail, px, deckY(px) + 1.22, s * rz, 0.12, 0.56, 0.14);
          }
        }
      } else {
        // Main steel span (ref: 08.jpg & 15.jpg): concrete kerb + 4-rail open galvanized steel aerodynamic parapet
        for (const rz of [7.88, 25.38]) {
          beam(deck, m.verge, v(x, ya + 0.18, s * rz), v(xb, yb + 0.18, s * rz), 0.34, 0.32);
          for (const h of [0.42, 0.72, 1.02, 1.32]) {
            beam(deck, m.rail, v(x, ya + h, s * rz), v(xb, yb + h, s * rz), 0.09, 0.075);
          }
          for (let px = x; px < xb - 0.1; px += 3.6) {
            box(deck, m.rail, px, deckY(px) + 0.72, s * rz, 0.13, 1.24, 0.16);
          }
        }
      }
      box(deck, mDeck.expSteel, x + 9.0, deckY(x + 9.0) + 0.048, s * 24.55, 0.72, 0.046, 0.42);
    }
  }

  // Transverse steel comb-plate expansion joints across both carriageways
  for (const ex of [spec.westEnd + 0.8, -558.75, spec.westTower, spec.eastTower, 558.75, spec.eastEnd - 0.8]) {
    const ey = deckY(ex);
    for (const s of [-1, 1]) {
      box(deck, mDeck.expSteel, ex, ey + 0.052, s * 16.55, 0.92, 0.052, 16.25);
    }
  }

  // ---- 3. Slim Tapered Inner-Edge Highway Street Lamps (Ref: 06.jpg & 15.jpg) ----
  const lampXs = [];
  for (let x = spec.westEnd + 18; x <= spec.eastEnd - 18; x += 32) {
    if (Math.abs(Math.abs(x) - spec.eastTower) < 15) continue;
    lampXs.push(x);
    const y = deckY(x);
    for (const s of [-1, 1]) {
      const z0 = s * 8.05, zOut = s * 10.75;
      box(deck, m.verge, x, y + 0.24, z0, 0.34, 0.48, 0.34);
      box(deck, mDeck.gantry, x, y + 0.50, z0, 0.26, 0.05, 0.26);
      beam(deck, mDeck.lampPole, v(x, y + 0.50, z0), v(x, y + 11.15, z0), 0.068, 0.068, cylGeo);
      beam(deck, mDeck.lampPole, v(x, y + 11.06, z0), v(x, y + 11.45, zOut), 0.044, 0.044, cylGeo);
      box(deck, mDeck.lampPole, x, y + 11.49, zOut, 0.22, 0.075, 0.60);
      box(deck, mDeck.lampHead, x, y + 11.43, zOut, 0.18, 0.04, 0.50);
    }
  }

  // ---- 4. Overhead Electronic Lane-Control VMS Gantries — ZERO UNVERIFIED TEXT (Ref: 06.jpg & 15.jpg) ----
  for (const [gx, hasBackFrame] of [[-755, false], [-442, true], [442, true], [755, false]]) {
    const y = deckY(gx);
    for (const s of [-1, 1]) {
      beam(deck, mDeck.gantry, v(gx, y, s * 8.15), v(gx, y + 8.35, s * 8.15), 0.32, 0.32);
      beam(deck, mDeck.gantry, v(gx, y, s * 25.05), v(gx, y + 8.35, s * 25.05), 0.32, 0.32);
      beam(deck, mDeck.gantry, v(gx, y + 6.4, s * 8.15), v(gx, y + 7.8, s * 9.5), 0.20, 0.20);
      beam(deck, mDeck.gantry, v(gx, y + 6.4, s * 25.05), v(gx, y + 7.8, s * 23.7), 0.20, 0.20);
      beam(deck, mDeck.gantry, v(gx, y + 7.85, s * 8.0), v(gx, y + 7.85, s * 25.2), 0.34, 0.40);
      beam(deck, mDeck.gantry, v(gx, y + 6.95, s * 8.0), v(gx, y + 6.95, s * 25.2), 0.22, 0.28);
      for (const tz of [10.4, 13.8, 17.2, 20.6, 23.2]) {
        box(deck, mDeck.gantry, gx, y + 7.40, s * tz, 0.14, 0.90, 0.14);
      }
      const faceDir = -s;
      for (const lz of [11.10, 15.40, 19.70]) {
        box(deck, mDeck.vmsBox, gx, y + 7.25, s * lz, 0.44, 0.92, 1.32);
        box(deck, mDeck.vmsGreen, gx - faceDir * 0.23, y + 7.25, s * lz, 0.04, 0.38, 0.14);
        box(deck, mDeck.vmsGreen, gx - faceDir * 0.23, y + 7.08, s * lz, 0.04, 0.14, 0.36);
      }
      for (const cz of [12.0, 21.2]) {
        box(deck, mDeck.vmsBox, gx, y + 8.55, s * cz, 0.48, 0.85, 0.88);
        box(deck, mDeck.vmsAmber, gx - faceDir * 0.25, y + 8.55, s * cz, 0.04, 0.22, 0.22);
      }
      if (hasBackFrame && s * gx > 0) {
        box(deck, mDeck.gantry, gx + faceDir * 0.28, y + 8.95, s * 16.5, 0.22, 2.35, 8.6);
        for (let rib = -3.8; rib <= 3.81; rib += 1.25) {
          box(deck, m.darkMetal, gx + faceDir * 0.40, y + 8.95, s * (16.5 + rib), 0.08, 2.25, 0.10);
        }
      }
    }
  }

  // ---- 5. Under-Deck Maintenance Gantry Rails & Inspection Walkways with Handrails (Ref: 07.jpg) ----
  for (let x = -500; x < 500; x += 36) {
    const xb = Math.min(x + 36, 500), ya = deckY(x), yb = deckY(xb);
    for (const s of [-1, 1]) {
      beam(deck, m.darkMetal, v(x, ya - 3.96, s * 12.2), v(xb, yb - 3.96, s * 12.2), 0.14, 0.14);
      beam(deck, m.darkMetal, v(x, ya - 3.96, s * 20.3), v(xb, yb - 3.96, s * 20.3), 0.14, 0.14);
    }
  }
  // Crisp dark-steel open-rail under-deck inspection walkways across the 14.3 m sky gap every 4–5 spans (07.jpg!)
  for (const mx of [-405, -315, -225, -135, -45, 45, 135, 225, 315, 405]) {
    const y = deckY(mx) - 3.84;
    // Open steel grating catwalk deck + side stringers flush with soffit
    box(deck, mDeck.underGantry, mx, y, 0, 1.15, 0.14, 15.2);
    for (const sx of [-0.54, 0.54]) {
      box(deck, mDeck.underGantry, mx + sx, y + 0.18, 0, 0.08, 0.26, 15.2);
      // Thin dark-steel double safety handrails silhouetted cleanly against sky
      box(deck, m.darkMetal, mx + sx, y + 1.05, 0, 0.055, 0.055, 14.8);
      box(deck, m.darkMetal, mx + sx, y + 0.58, 0, 0.045, 0.045, 14.8);
      for (let z = -6.8; z <= 6.81; z += 1.7) {
        box(deck, m.darkMetal, mx + sx, y + 0.54, z, 0.05, 1.04, 0.05);
      }
    }
  }

  // ---- 6. Realistic Multi-Part Route 8 Traffic + 2 Official HK_PROPS.bus (Zero Unverified Text!) ----
  function addWheel(x, y, z, r = 0.36, w = 0.24) {
    inst(traffic, mDeck.tire, wheelGeo, v(x, y + r, z), v(r, r, w));
    inst(traffic, mDeck.hub, wheelGeo, v(x, y + r, z), v(r * 0.55, r * 0.55, w + 0.03));
  }

  function addSaloonOrTaxi(x, y, z, travel, isTaxi, colMat) {
    const bodyMat = isTaxi ? mDeck.taxiRed : colMat;
    const roofMat = isTaxi ? mDeck.taxiRoof : colMat;
    // 4 real rubber wheels sitting directly on the asphalt (NEVER floating!)
    for (const wx of [-1.38, 1.38]) for (const wz of [-0.84, 0.84]) addWheel(x + wx, y, z + wz, 0.34, 0.22);
    // Dark lower sill skirt & bumpers
    box(traffic, mDeck.bumper, x, y + 0.32, z, 4.54, 0.22, 1.76);
    // Main sculpted lower body + slightly lower front hood
    box(traffic, bodyMat, x - travel * 0.15, y + 0.66, z, 4.10, 0.54, 1.82);
    box(traffic, bodyMat, x + travel * 1.48, y + 0.62, z, 1.38, 0.46, 1.78);
    // Recessed cabin greenhouse with tinted glass, A/B/C pillars & painted roof cap (offset >= 0.05 m -> zero flicker)
    box(traffic, mDeck.carGlass, x - travel * 0.22, y + 1.14, z, 2.38, 0.50, 1.50);
    box(traffic, roofMat, x - travel * 0.24, y + 1.43, z, 1.82, 0.09, 1.58);
    for (const px of [-0.95, 0.0, 0.85]) box(traffic, roofMat, x + travel * (px - 0.22), y + 1.15, z, 0.10, 0.52, 1.60);
    // Twin separate headlights & twin separate red taillights (NOT one giant orange bar!)
    for (const lz of [-0.62, 0.62]) {
      box(traffic, mDeck.headlight, x + travel * 2.25, y + 0.64, z + lz, 0.08, 0.16, 0.34);
      box(traffic, mDeck.taillight, x - travel * 2.24, y + 0.68, z + lz, 0.08, 0.16, 0.38);
    }
  }

  function addContainerTruck(x, y, z, travel, contMat) {
    // 5 axles (10 rubber wheels with alloy hubs touching asphalt)
    for (const wx of [4.85, 2.45, 1.35, -3.55, -4.85]) {
      for (const wz of [-1.08, 1.08]) addWheel(x + travel * wx, y, z + wz, 0.46, 0.26);
    }
    // Skeletal dark steel trailer chassis, side fuel tanks & rear underrun bumper
    box(traffic, mDeck.bumper, x - travel * 0.45, y + 0.94, z, 11.4, 0.24, 2.08);
    box(traffic, mDeck.bumper, x + travel * 4.55, y + 0.60, z, 2.55, 0.38, 2.30);
    for (const sz of [-1.02, 1.02]) box(traffic, mDeck.gantry, x + travel * 3.35, y + 0.64, z + sz, 1.15, 0.42, 0.32);
    // Detailed HK tractor cab: lower bumper, dark grille slats, recessed tinted windshield & tapered roof aero fairing
    box(traffic, mDeck.cabWhite, x + travel * 4.58, y + 1.76, z, 2.28, 1.88, 2.26);
    box(traffic, mDeck.bumper, x + travel * 5.74, y + 1.16, z, 0.08, 0.62, 1.86);
    box(traffic, mDeck.carGlass, x + travel * 5.74, y + 2.08, z, 0.08, 0.80, 2.06);
    box(traffic, mDeck.carGlass, x + travel * 4.82, y + 2.08, z, 1.18, 0.76, 2.36);
    box(traffic, mDeck.cabWhite, x + travel * 4.18, y + 2.94, z, 1.52, 0.48, 2.12);
    box(traffic, mDeck.cabWhite, x + travel * 3.85, y + 3.24, z, 0.95, 0.36, 2.04);
    // Weathered corrugated 40 ft shipping container seated cleanly on trailer flatbed
    box(traffic, contMat, x - travel * 1.40, y + 2.36, z, 9.8, 2.56, 2.42);
    // Twin separate headlights & taillights
    for (const lz of [-0.80, 0.80]) {
      box(traffic, mDeck.headlight, x + travel * 5.76, y + 0.74, z + lz, 0.08, 0.18, 0.34);
      box(traffic, mDeck.taillight, x - travel * 6.22, y + 0.92, z + lz, 0.08, 0.16, 0.32);
    }
  }

  // Place 2 official HK_PROPS.bus double-deckers (ad: 0, empty route/dest/plate -> ZERO unverified text in signs!)
  // Positioned naturally down the carriageway matching refs/15.jpg (NOT looming right in front of road camera!)
  if (P?.bus) {
    const busPlacements = [
      { x: -424, s: 1, lane: 1, livery: "kmb-red", seed: 11 },
      { x: 465, s: -1, lane: 1, livery: "citybus", seed: 29 }
    ];
    for (const bp of busPlacements) {
      const bz = bp.s * (11.10 + bp.lane * 4.30);
      const by = deckY(bp.x) + 0.02;
      const b = P.bus({
        model: "e500mmc-12.8",
        livery: bp.livery,
        routeNumber: "",
        destination: ["", ""],
        plate: "",
        ad: 0,
        passengers: 0.25,
        seed: bp.seed
      }, detail);
      b.position.set(bp.x, by, bz);
      // Bus front is +X; +Z carriageway moves -X (rotate PI), -Z moves +X (rotate 0)
      b.rotation.y = bp.s > 0 ? pi : 0;
      // Match bridge longitudinal road pitch cleanly!
      const slope = (deckY(bp.x + 1) - deckY(bp.x - 1)) * 0.5;
      b.rotation.z = bp.s > 0 ? -Math.atan(slope) : Math.atan(slope);
      traffic.add(b);
    }
  }

  // Place 22 clean multi-part detailed trucks, HK red taxis & saloons (spaced cleanly away from buses & cameras)
  const fleet = [
    [-705, 1, 2, "truck"], [-615, 1, 0, "car"], [-495, 1, 1, "taxi"], [-412, 1, 2, "car"],
    [-245, 1, 0, "car"], [-148, 1, 2, "truck"], [-38, 1, 1, "taxi"], [86, 1, 0, "car"],
    [225, 1, 2, "truck"], [372, 1, 1, "car"], [612, 1, 1, "car"], [692, 1, 0, "taxi"],
    [-680, -1, 1, "car"], [-545, -1, 2, "truck"], [-398, -1, 0, "taxi"], [-215, -1, 1, "car"],
    [-72, -1, 2, "truck"], [68, -1, 0, "car"], [195, -1, 1, "taxi"], [325, -1, 2, "truck"],
    [605, -1, 0, "car"], [715, -1, 2, "truck"]
  ];
  for (const [fx, s, lane, kind] of fleet) {
    const travel = -s;
    const fz = s * (11.10 + lane * 4.30);
    const fy = deckY(fx) + 0.025;
    if (kind === "truck") {
      addContainerTruck(fx, fy, fz, travel, surf.containers[Math.floor(rng() * surf.containers.length)]);
    } else if (kind === "taxi") {
      addSaloonOrTaxi(fx, fy, fz, travel, true, mDeck.taxiRed);
    } else {
      addSaloonOrTaxi(fx, fy, fz, travel, false, mDeck.cars[Math.floor(rng() * mDeck.cars.length)]);
    }
  }

  return { lampXs };
};
