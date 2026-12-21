// Cheung Chau Ferry Pier (way/182368836), Cheung Chau Public Pier (way/436984437),
// "Welcome to Cheung Chau" Double-Sail Monument, and Moored Sun Ferry Vessels.
window.buildCheungChauPier = k => {
  const {
    T, map, QUAY_Y, WATER_Y, pierGroup, pubPierGroup, ferryGroup, nightGroup,
    m, v, box, tube, beam, mesh, quad, addSign, frame, addLamp,
  } = k;

  // =========================================================================
  // 1. CHEUNG CHAU FERRY PIER (長洲渡輪碼頭, way/182368836: x=-13.69..13.69, z=-30.18..30.18)
  // =========================================================================
  const PW = 27.38;
  const PL = 60.36;
  const DECK_Y = QUAY_Y;          // +2.10 m above water
  const UPPER_Y = DECK_Y + 3.45;  // +5.55 m upper gangway deck
  const ROOF_Y = DECK_Y + 6.50;   // +8.60 m main pier roof slab
  const TOWER_Y = DECK_Y + 9.45;  // +11.55 m hydraulic ramp gantry tower roof

  // Concrete pier deck slab & apron
  box(pierGroup, m.concrete, 0, DECK_Y - 0.35, 0, PW, 0.70, PL);
  box(pierGroup, m.granite, 0, DECK_Y + 0.03, 0, PW - 0.6, 0.08, PL - 0.6);
  // Dark shadowed under-deck skirt & concrete pile apron (down to y = -1.10)
  box(pierGroup, m.wetWall, 0, -0.20, 0, PW - 1.2, 1.75, PL - 1.2);

  // Timber / rubber vertical berthing fender piles along north (-X), south (+X), and seaward (+Z) faces
  const pileStep = map ? 3.2 : 1.45;
  for (let z = -26.5; z <= 29.8; z += pileStep) {
    for (const sx of [-1, 1]) {
      box(pierGroup, m.fenderDark, sx * (PW * 0.5 + 0.16), 0.58, z, 0.32, 3.28, 0.34);
      if (!map && Math.abs(z - 10) < 16 && Math.round(z) % 3 === 0) {
        // Hung heavy black rubber tyres along berthing face (pier_2026.jpg)
        tube(pierGroup, m.fenderDark, sx * (PW * 0.5 + 0.38), 1.35, z, 0.38, 0.24, [0, 0, Math.PI / 2]);
      }
    }
  }
  for (let x = -12.6; x <= 12.6; x += map ? 3.2 : 1.65) {
    box(pierGroup, m.fenderDark, x, 0.58, PL * 0.5 + 0.16, 0.34, 3.28, 0.32);
  }

  // Main pier structural colonnade: 10 bays along Z (from z=-29.5 to z=+29.5)
  const bayZs = [-29.4, -23.0, -16.6, -10.2, -3.8, 2.6, 9.0, 15.4, 21.8, 29.4];
  for (const sx of [-1, 1]) {
    const colX = sx * (PW * 0.5 - 0.72);
    for (let i = 0; i < bayZs.length; i++) {
      const z = bayZs[i];
      // Signature seafoam/sage-green pilasters (pier_2026.jpg & pier_panoramio.jpg)
      box(pierGroup, m.pierSage, colX, (DECK_Y + ROOF_Y) * 0.5, z, 0.78, ROOF_Y - DECK_Y, 0.78);
      if (i < bayZs.length - 1) {
        const z0 = bayZs[i], z1 = bayZs[i + 1], zm = (z0 + z1) * 0.5, span = z1 - z0 - 0.72;
        // Skip full wall at the hydraulic gangway tower opening (between z=9.0 and z=15.4)
        const isTowerBay = i === 6;
        if (!isTowerBay) {
          // Crisp cream lower solid balustrade wall (ground & upper split level)
          box(pierGroup, m.pierCream, colX + sx * 0.08, DECK_Y + 0.78, zm, 0.28, 1.56, span);
          // Mid horizontal floor spandrel beam + upper cream parapet wall
          box(pierGroup, m.pierCream, colX + sx * 0.06, UPPER_Y + 0.72, zm, 0.32, 1.62, span);
          // Recessed interior passage darkness & warm waiting hall ceiling glow
          if (!map) {
            box(pierGroup, m.interiorGlow, sx * (PW * 0.5 - 2.6), UPPER_Y - 0.18, zm, 2.8, 0.14, span * 0.78);
            // Warm glowing night fluorescent strips along both concourse decks
            box(nightGroup, m.lampWarm, sx * (PW * 0.5 - 0.95), UPPER_Y - 0.25, zm, 0.24, 0.14, span * 0.74);
            box(nightGroup, m.lampWarm, sx * (PW * 0.5 - 0.95), ROOF_Y - 0.75, zm, 0.24, 0.14, span * 0.74);
          }
        }
      }
    }
    // Continuous upper fascia cornice in seafoam/turquoise green + cream roof edge
    box(pierGroup, m.pierSage, sx * (PW * 0.5 - 0.28), ROOF_Y - 0.22, 0, 0.86, 0.56, PL + 0.4);
    box(pierGroup, m.pierCream, sx * (PW * 0.5 - 0.18), ROOF_Y + 0.20, 0, 0.64, 0.30, PL + 0.3);
  }

  // Main pier roof deck + raised central twin-pitched / skylit hall spine (aerial_pier.jpg & aerial_pier_east.png)
  box(pierGroup, m.roofGrey, 0, ROOF_Y + 0.08, 0, PW - 0.4, 0.36, PL - 0.2);
  // Central raised twin-pitched waiting-hall roof spine (light cream-grey) spanning z=-28..+10
  box(pierGroup, m.pierCream, 0, ROOF_Y + 0.52, -9.0, 12.6, 0.55, 38.0);
  quad(pierGroup, m.pierSage, v(-6.4, ROOF_Y + 0.78, -28.0), v(0, ROOF_Y + 1.48, -28.0), v(0, ROOF_Y + 1.48, 10.0), v(-6.4, ROOF_Y + 0.78, 10.0));
  quad(pierGroup, m.pierSage, v(0, ROOF_Y + 1.48, -28.0), v(6.4, ROOF_Y + 0.78, -28.0), v(6.4, ROOF_Y + 0.78, 10.0), v(0, ROOF_Y + 1.48, 10.0));
  // Seaward end headhouse wall (z = +29.8) with windows & cream/sage fascia
  box(pierGroup, m.pierCream, 0, (DECK_Y + ROOF_Y) * 0.5, PL * 0.5 - 0.42, PW - 0.8, ROOF_Y - DECK_Y, 0.65);
  box(pierGroup, m.pierSage, 0, ROOF_Y - 0.22, PL * 0.5 - 0.08, PW + 0.4, 0.56, 0.72);
  box(pierGroup, m.pierCream, 0, ROOF_Y + 0.20, PL * 0.5 - 0.06, PW + 0.3, 0.30, 0.58);
  // Seaward end windows
  for (const wx of [-8.2, -3.4, 3.4, 8.2]) {
    box(pierGroup, m.glass, wx, DECK_Y + 2.35, PL * 0.5 - 0.06, 2.2, 1.55, 0.16);
    box(pierGroup, m.glass, wx, UPPER_Y + 1.55, PL * 0.5 - 0.06, 2.2, 1.25, 0.16);
  }
  // Permanent seaward-facing bilingual fascia sign (pier_2026.jpg)
  addSign(pierGroup, "長洲碼頭  CHEUNG CHAU FERRY PIER", 0, ROOF_Y - 0.20, PL * 0.5 + 0.30, 12.8, 0.72, {
    bg: "#ebe8dc", ink: "#24574e", border: "#42887d", inMap: true,
  });
  // Side seaward fascia sign visible from south harbour approach (pier_2026.jpg top-right)
  addSign(pierGroup, "長洲碼頭  CHEUNG CHAU FERRY PIER", PW * 0.5 + 0.17, ROOF_Y - 0.20, 24.5, 8.6, 0.58, {
    angle: Math.PI / 2, bg: "#ebe8dc", ink: "#24574e", inMap: true,
  });

  // =========================================================================
  // 2. TWIN HYDRAULIC GANGWAY TOWERS (雙層跳板機房塔, z = 8.6..15.8 on both north & south berths!)
  // =========================================================================
  for (const sx of [-1, 1]) {
    const tx = sx * (PW * 0.5 - 4.4);
    const tz = 12.2;
    // Tower side cheeks & roof box
    box(pierGroup, m.pierCream, tx, (ROOF_Y + TOWER_Y) * 0.5, tz, 8.2, TOWER_Y - ROOF_Y, 7.2);
    box(pierGroup, m.pierSage, tx, TOWER_Y - 0.22, tz, 8.5, 0.48, 7.5);
    // Corner sage-green structural pilasters on tower
    for (const dz of [-3.35, 3.35]) {
      box(pierGroup, m.pierSage, sx * (PW * 0.5 - 0.45), (DECK_Y + TOWER_Y) * 0.5, tz + dz, 0.76, TOWER_Y - DECK_Y, 0.76);
    }
    // Recessed dark-blue / orange hydraulic boarding ramp inside the open tower shaft (pier_2026.jpg)
    box(pierGroup, m.fenderDark, sx * (PW * 0.5 - 1.6), (DECK_Y + ROOF_Y) * 0.5, tz, 1.8, ROOF_Y - DECK_Y - 0.6, 5.4);
    box(pierGroup, m.rampBlue, sx * (PW * 0.5 - 0.65), UPPER_Y + 0.15, tz, 2.2, 0.36, 4.6);
    box(pierGroup, m.rampOrange, sx * (PW * 0.5 - 0.55), DECK_Y + 1.55, tz, 1.9, 0.34, 4.6);
    // Side inclined pedestrian ramps descending from upper deck (pier_2026.jpg)
    beam(pierGroup, m.rampBlue, v(sx * (PW * 0.5 - 1.5), DECK_Y + 0.8, tz - 9.2), v(sx * (PW * 0.5 - 1.5), UPPER_Y - 0.2, tz - 3.6), 1.4, 0.28);
    // Roof safety pipe railing around tower roof
    for (const rh of [0.55, 1.05]) {
      box(pierGroup, m.steel, tx, TOWER_Y + rh, tz - 3.65, 8.2, 0.05, 0.05);
      box(pierGroup, m.steel, tx, TOWER_Y + rh, tz + 3.65, 8.2, 0.05, 0.05);
      box(pierGroup, m.steel, sx * (PW * 0.5 - 0.25), TOWER_Y + rh, tz, 0.05, 0.05, 7.3);
    }
    // Control room windows on tower side
    if (!map) {
      for (const dw of [-2.0, 0.0, 2.0]) {
        box(pierGroup, m.glass, tx + dw, TOWER_Y - 1.25, tz + 3.62, 1.2, 1.1, 0.1);
        box(pierGroup, m.glass, tx + dw, TOWER_Y - 1.25, tz - 3.62, 1.2, 1.1, 0.1);
      }
    }
  }

  // Galvanized rooftop perimeter pipe railings along the full length of pier (pier_2026.jpg & pier_panoramio.jpg)
  for (const sx of [-1, 1]) {
    for (const rh of [0.48, 0.98]) {
      box(pierGroup, m.steel, sx * (PW * 0.5 - 0.25), ROOF_Y + 0.35 + rh, -9.0, 0.05, 0.05, 39.0);
      box(pierGroup, m.steel, sx * (PW * 0.5 - 0.25), ROOF_Y + 0.35 + rh, 22.8, 0.05, 0.05, 14.0);
    }
    if (!map) {
      for (let z = -28.0; z <= 29.0; z += 2.6) {
        if (z > 8.4 && z < 16.0) continue;
        tube(pierGroup, m.steel, sx * (PW * 0.5 - 0.25), ROOF_Y + 0.85, z, 0.032, 1.04);
      }
    }
  }

  // =========================================================================
  // 3. PRAYA STREET LANDWARD ENTRANCE (z = -30.18, facing -Z) & 2015 ARCHED CANOPY
  // =========================================================================
  const ENT_Z = -PL * 0.5; // -30.18
  // Structural portal columns framing the 5 boarding/exit gates (verified in pier_2024.jpg & pier_2019_1.jpg)
  const gateCols = [-13.3, -9.2, -3.9, 1.4, 6.7, 13.3];
  for (const gx of gateCols) {
    box(pierGroup, m.pierCream, gx, (DECK_Y + ROOF_Y) * 0.5, ENT_Z, 0.95, ROOF_Y - DECK_Y, 1.15);
    // Lower darker granite column base (pier_2019_3.jpg)
    box(pierGroup, m.graniteDark, gx, DECK_Y + 0.65, ENT_Z - 0.04, 1.02, 1.30, 1.22);
  }
  // Upper fascia band over gates + raised header beam carrying 3D calligraphy sign (cleanly above gate boards!)
  box(pierGroup, m.pierCream, 0, DECK_Y + 5.10, ENT_Z, PW, 2.80, 0.95);
  box(pierGroup, m.pierCream, 0, DECK_Y + 4.22, ENT_Z - 1.35, PW, 0.58, 0.45);
  // Open walkthrough gates underneath (DECK_Y .. DECK_Y + 2.75): stainless steel turnstile grilles inside!
  if (!map) {
    for (let i = 0; i < gateCols.length - 1; i++) {
      const gx0 = gateCols[i] + 0.55, gx1 = gateCols[i + 1] - 0.55;
      // Warm lit interior floor & recessed interior waiting corridor
      box(pierGroup, m.interiorGlow, (gx0 + gx1) * 0.5, DECK_Y + 2.95, ENT_Z + 2.4, gx1 - gx0, 0.12, 3.8);
      // Stainless tubular turnstile gate frames recessed 1.8m inside (open passageways!)
      for (let bx = gx0 + 0.35; bx < gx1 - 0.35; bx += 0.92) {
        tube(pierGroup, m.steel, bx, DECK_Y + 1.05, ENT_Z + 2.0, 0.032, 2.1);
      }
      // Orange pedestrian queue barriers in front of ordinary ferry bay (pier_2019_1.jpg)
      if (i === 1 || i === 2) {
        box(pierGroup, m.rampOrange, (gx0 + gx1) * 0.5, DECK_Y + 0.55, ENT_Z - 1.65, (gx1 - gx0) * 0.72, 0.95, 0.08);
      }
    }
  }

  // Verified Permanent Bilingual Gate Headers (mounted cleanly below main fascia sign with zero occlusion!)
  addSign(pierGroup, ["長洲碼頭  Cheung Chau Ferry Pier"], 1.5, DECK_Y + 4.24, ENT_Z - 1.60, 11.4, 0.66, {
    angle: Math.PI, bg: "#f4f1e6", ink: "#241e18", serif: true, inMap: true,
  });
  addSign(pierGroup, ["貨票售票處", "Freight Ticket Office"], 10.0, DECK_Y + 3.22, ENT_Z - 0.52, 4.8, 0.88, {
    angle: Math.PI, bg: "#e6e4dc", ink: "#8c481c", subInk: "#8c481c",
  });
  addSign(pierGroup, ["橫水渡", "INTER ISLANDS · 芝麻灣·梅窩·坪洲"], 4.05, DECK_Y + 3.22, ENT_Z - 0.52, 4.4, 0.92, {
    angle: Math.PI, bg: "#eaebe4", ink: "#1f6848", subInk: "#7d2934",
  });
  addSign(pierGroup, ["中環", "CENTRAL (普通渡輪 ORDINARY FERRY)"], -1.25, DECK_Y + 3.22, ENT_Z - 0.52, 4.4, 0.92, {
    angle: Math.PI, bg: "#eaebe4", ink: "#25447a", subInk: "#5e6270",
  });
  addSign(pierGroup, ["中環", "CENTRAL (高速船 FAST FERRY)"], -6.55, DECK_Y + 3.22, ENT_Z - 0.52, 4.4, 0.92, {
    angle: Math.PI, bg: "#eaebe4", ink: "#43316b", subInk: "#b87a24",
  });
  addSign(pierGroup, ["歡迎乘搭新渡輪", "WELCOME TO SUN FERRY"], -11.25, DECK_Y + 3.22, ENT_Z - 0.52, 3.8, 0.92, {
    angle: Math.PI, bg: "#eaebe4", ink: "#253e63", subInk: "#253e63",
  });
  // Neighbourhood Police Office blue permanent plaque at north end (pier_2019_3.jpg)
  addSign(pierGroup, ["CHEUNG CHAU FERRY PIER", "長洲碼頭 警察社區聯絡辦事處"], -13.3, DECK_Y + 2.55, ENT_Z - 0.62, 1.65, 0.86, {
    angle: Math.PI, bg: "#1c3357", ink: "#f2f4f8", subInk: "#d8e2f0",
  });

  // 2015 Arched Tensile Entrance Canopy (7 bays × 3.90m = 27.3m across Praya Street forecourt!)
  const CANOPY_Y = DECK_Y + 4.72;
  if (map) {
    // Lightweight far silhouette (ZERO close/ factory calls in map tier!)
    box(pierGroup, m.canopyWhite, 0, CANOPY_Y + 0.52, ENT_Z - 3.2, PW, 0.38, 6.4);
  } else {
    // 7x Blender makePierCanopyBay sculpted barrel-vault membrane & curved tubular steel ribs!
    const bayGeo = window.makePierCanopyBay(T);
    const canopyIM = new T.InstancedMesh(bayGeo, m.canopyWhite, 7);
    const tmp = new T.Object3D();
    for (let i = 0; i < 7; i++) {
      const cx = -11.7 + i * 3.90;
      tmp.position.set(cx, CANOPY_Y, ENT_Z);
      tmp.rotation.set(0, 0, 0);
      tmp.scale.set(1, 1, 1);
      tmp.updateMatrix();
      canopyIM.setMatrixAt(i, tmp.matrix);
      // Warm night uplight bars beneath every canopy bay
      box(nightGroup, m.lampWarm, cx, CANOPY_Y - 0.16, ENT_Z - 2.6, 2.8, 0.10, 0.24);
      if (i % 2 === 1) {
        addLamp(cx, CANOPY_Y - 0.55, ENT_Z - 2.6, "#ffde9e", 34, 18);
      }
    }
    canopyIM.instanceMatrix.needsUpdate = true;
    canopyIM.castShadow = true;
    canopyIM.receiveShadow = true;
    pierGroup.add(canopyIM);
    // Steel support columns along the canopy outer line
    for (const cx of [-13.6, -5.8, 2.0, 9.8, 13.6]) {
      tube(pierGroup, m.steel, cx, DECK_Y + 2.45, ENT_Z - 0.2, 0.11, 4.9);
    }
  }

  // =========================================================================
  // 4. "WELCOME TO CHEUNG CHAU" SCULPTURAL MONUMENT (歡迎蒞臨長洲, pier_sign.jpg)
  // Grounded cleanly 0.5 m landward of seawall coping (x = +19.6, z = -30.5)
  // =========================================================================
  const wm = frame(pierGroup, 19.6, DECK_Y, -30.5, 0.16);
  // Concrete plinth & twin cream pillars bearing carved vertical bronze characters
  wm.box(m.granite, 0, 0.24, 0, 2.25, 0.48, 0.92);
  wm.box(m.pierCream, -0.44, 1.48, 0, 0.54, 2.05, 0.34);
  wm.box(m.pierCream, 0.44, 1.48, 0, 0.54, 2.05, 0.34);
  // Vertical permanent bilingual pillar & ribbon inscriptions (pier_sign.jpg)
  wm.sign(["歡迎蒞臨"], -0.44, 1.44, -0.19, 0.44, 1.72, { angle: Math.PI, bg: "#ebe8dc", ink: "#4a241c", serif: true, vertical: true });
  wm.sign(["長洲"], 0.44, 1.56, -0.19, 0.44, 1.12, { angle: Math.PI, bg: "#ebe8dc", ink: "#4a241c", serif: true, vertical: true });
  wm.sign(["歡迎蒞臨"], -0.44, 1.44, 0.19, 0.44, 1.72, { bg: "#ebe8dc", ink: "#4a241c", serif: true, vertical: true });
  wm.sign(["長洲"], 0.44, 1.56, 0.19, 0.44, 1.12, { bg: "#ebe8dc", ink: "#4a241c", serif: true, vertical: true });
  wm.sign(["WELCOME TO", "CHEUNG CHAU"], -0.14, 2.84, -0.22, 1.38, 0.44, { angle: Math.PI, bg: "#cfd4d0", ink: "#1b2421", serif: true });
  wm.sign(["WELCOME TO", "CHEUNG CHAU"], -0.14, 2.84, 0.22, 1.38, 0.44, { bg: "#cfd4d0", ink: "#1b2421", serif: true });
  if (map) {
    wm.box(m.sailGreen, 0, 3.65, 0, 1.85, 1.95, 0.36);
  } else {
    // 1x Blender makeWelcomeSailMonument sculpted sweeping wave & twin stylized sails!
    const sailMesh = mesh(pierGroup, window.makeWelcomeSailMonument(T), m.sailGreen, true);
    sailMesh.position.set(19.6, DECK_Y + 2.50, -30.5);
    sailMesh.rotation.y = 0.16;
  }

  // =========================================================================
  // 5. CHEUNG CHAU PUBLIC PIER (長洲公眾碼頭, way/436984437: x=58..75, z=-26..+20)
  // =========================================================================
  const pp = frame(pubPierGroup, 66.6, DECK_Y, -3.1, -0.118);
  pp.box(m.concrete, 0, -0.35, 0, 11.8, 0.70, 46.2);
  pp.box(m.granite, 0, 0.04, 0, 11.2, 0.08, 45.6);
  pp.box(m.wetWall, 0, -1.05, 0, 10.6, 1.10, 44.8);
  // Marine fender piles along both sides
  for (let pz = -20; pz <= 21; pz += map ? 5.2 : 2.6) {
    for (const sx of [-1, 1]) {
      pp.box(m.fenderDark, sx * 6.02, -0.85, pz, 0.28, 2.4, 0.30);
    }
  }
  // Iconic 4-bay scalloped white multi-peak tensile membrane canopy (aerial_pier.jpg & aerial_pier_east.png!)
  for (let i = 0; i < 4; i++) {
    const cz = -15.5 + i * 9.8;
    // Steel perimeter canopy columns
    for (const sx of [-1, 1]) {
      pp.tube(m.steel, sx * 4.4, 1.65, cz - 4.4, 0.10, 3.3);
      if (i === 3) pp.tube(m.steel, sx * 4.4, 1.65, cz + 4.4, 0.10, 3.3);
    }
    // 4-sided pitched conical/tent tensile membrane peak
    const peak = pp.pt(0, 5.25, cz);
    const c0 = pp.pt(-4.8, 3.30, cz - 4.9);
    const c1 = pp.pt(4.8, 3.30, cz - 4.9);
    const c2 = pp.pt(4.8, 3.30, cz + 4.9);
    const c3 = pp.pt(-4.8, 3.30, cz + 4.9);
    quad(pubPierGroup, m.canopyWhite, c0, c1, peak, peak);
    quad(pubPierGroup, m.canopyWhite, c1, c2, peak, peak);
    quad(pubPierGroup, m.canopyWhite, c2, c3, peak, peak);
    quad(pubPierGroup, m.canopyWhite, c3, c0, peak, peak);
    if (!map) {
      pp.tube(m.steel, 0, 5.45, cz, 0.06, 0.75); // central tension mast finial
    }
  }
  // Verified bilingual pier nameplate at landward entrance of Public Pier
  pp.sign(["長洲公眾碼頭", "CHEUNG CHAU PUBLIC PIER"], 0, 3.55, -22.6, 5.2, 0.85, {
    angle: Math.PI, bg: "#265a7a", ink: "#f6f5ee", subInk: "#d8eaf4", inMap: true,
  });

  // =========================================================================
  // 6. MOORED SUN FERRY VESSELS (verified from ferry_xin_chao.jpg & ferry_new_ferry_ii.jpg)
  // =========================================================================
  // (A) Sun Ferry Ordinary Triple-Deck Ferry "新超 XIN CHAO (A4313)" moored along south berth (x = +19.6, z = +11.5)
  const f1 = frame(ferryGroup, 19.6, WATER_Y, 11.5, 0);
  // Smooth lofted tapered bow + dark navy lower hull + sea-teal sheer stripe (ferry_xin_chao.jpg)
  f1.box(m.ferryNavy, 0, 0.65, -0.5, 9.4, 2.15, 29.0);
  f1.box(m.ferryTeal, 0, 1.98, -0.5, 9.64, 0.60, 29.8);
  // Smooth tapered flared bow hull prism (z = +14.0 .. +21.4) replacing stepped boxes!
  const bowProfile = (z0, z1, w0, w1, yBot, yTop, mat) => {
    const a0 = f1.pt(-w0, yBot, z0), a1 = f1.pt(w0, yBot, z0), a2 = f1.pt(w1, yBot, z1), a3 = f1.pt(-w1, yBot, z1);
    const b0 = f1.pt(-w0, yTop, z0), b1 = f1.pt(w0, yTop, z0), b2 = f1.pt(w1, yTop, z1), b3 = f1.pt(-w1, yTop, z1);
    quad(ferryGroup, mat, a0, a3, b3, b0);
    quad(ferryGroup, mat, a1, b1, b2, a2);
    quad(ferryGroup, mat, a3, a2, b2, b3);
    quad(ferryGroup, mat, b0, b3, b2, b1);
  };
  bowProfile(14.0, 20.6, 4.70, 0.24, -0.45, 1.70, m.ferryNavy);
  bowProfile(14.0, 21.1, 4.82, 0.28, 1.70, 2.34, m.ferryTeal);
  bowProfile(14.0, 21.3, 4.88, 0.34, 2.34, 2.94, m.ferryWhite);
  quad(ferryGroup, m.ferryDeck, f1.pt(-4.4, 2.96, 13.8), f1.pt(4.4, 2.96, 13.8), f1.pt(0.32, 2.96, 20.9), f1.pt(-0.32, 2.96, 20.9));
  // Main white deck 1 & deck 2 superstructure (ferry_xin_chao.jpg)
  f1.box(m.ferryWhite, 0, 3.45, -1.5, 9.5, 2.55, 29.0);
  f1.box(m.ferryWhite, 0, 5.85, -1.8, 9.1, 2.35, 26.5);
  f1.box(m.ferryTeal, 0, 6.95, -1.8, 9.25, 0.38, 26.8); // iconic sea-teal upper fascia stripe!
  // Upper bridge wheelhouse deck 3
  f1.box(m.ferryWhite, 0, 7.95, 2.8, 8.2, 1.85, 13.5);
  f1.box(m.ferryDeck, 0, 7.10, -8.5, 8.6, 0.16, 11.5); // open rear sundeck
  // Dark tinted wraparound saloon & bridge windows
  for (const sx of [-1, 1]) {
    f1.box(m.glass, sx * 4.78, 3.65, -1.5, 0.08, 1.05, 25.5);
    f1.box(m.glass, sx * 4.58, 5.92, -1.8, 0.08, 1.05, 23.0);
    f1.box(m.glass, sx * 4.13, 8.05, 3.8, 0.08, 0.92, 10.5);
  }
  // Forward bridge & cabin windows facing bow (+Z)
  f1.box(m.glass, 0, 3.65, 13.04, 7.8, 0.96, 0.08);
  f1.box(m.glass, 0, 5.95, 11.50, 7.6, 0.98, 0.08);
  f1.box(m.glass, 0, 8.08, 9.58, 6.8, 0.92, 0.08);
  // White radar mast & twin funnels
  f1.tube(m.ferryWhite, 0, 10.45, 5.2, 0.16, 3.1);
  f1.box(m.ferryWhite, 0, 11.15, 5.2, 2.8, 0.14, 0.16);
  f1.box(m.ferryWhite, 0, 8.25, -5.2, 2.4, 2.2, 2.8);
  f1.box(m.ferryTeal, 0, 9.15, -5.2, 2.48, 0.42, 2.88);
  // Verified Sun Ferry signage on bow & flanks (ferry_xin_chao.jpg)
  f1.sign(["新渡輪 SUN FERRY"], 0, 4.92, 13.08, 5.8, 0.68, { bg: "#f3f2eb", ink: "#1b6b84", inMap: true });
  f1.sign(["新超 XIN CHAO"], 4.82, 2.58, 11.5, 5.2, 0.56, { angle: Math.PI / 2, bg: "#f3f2eb", ink: "#1c2732", inMap: true });
  f1.sign(["新渡輪 SUN FERRY"], 4.82, 4.90, -1.5, 10.5, 0.78, { angle: Math.PI / 2, bg: "#f3f2eb", ink: "#1b6b84", inMap: true });
  if (!map) {
    // Open foredeck tubular white railings & lifebuoys
    for (const rh of [2.95, 3.45]) {
      f1.box(m.ferryWhite, 0, rh, 18.6, 4.4, 0.05, 0.05);
      f1.box(m.ferryWhite, -3.5, rh, 15.8, 0.05, 0.05, 5.6);
      f1.box(m.ferryWhite, 3.5, rh, 15.8, 0.05, 0.05, 5.6);
    }
    // Night cabin window glow proudly visible on all 3 decks + masthead light
    for (const sx of [-1, 1]) {
      box(nightGroup, m.lampWarm, 19.6 + sx * 4.83, 3.65, 10.0, 0.08, 0.92, 24.5);
      box(nightGroup, m.lampWarm, 19.6 + sx * 4.63, 5.92, 9.7, 0.08, 0.92, 22.0);
      box(nightGroup, m.lampWarm, 19.6 + sx * 4.18, 8.05, 15.3, 0.08, 0.78, 9.8);
    }
    box(nightGroup, m.lampWarm, 19.6, 3.65, 24.58, 7.6, 0.84, 0.08);
    box(nightGroup, m.lampWarm, 19.6, 5.95, 23.04, 7.4, 0.86, 0.08);
    box(nightGroup, m.lampWarm, 19.6, 8.08, 21.12, 6.6, 0.78, 0.08);
    box(nightGroup, m.lampWarm, 19.6, 11.95, 16.7, 0.34, 0.34, 0.34);
    addLamp(24.5, 6.2, 12.0, "#ffdc94", 36, 26);
  }

  // (B) Sun Ferry Fast Catamaran "新輪貳 NEW FERRY II" moored along north berth (x = -19.2, z = +12.0, ferry_new_ferry_ii.jpg)
  const f2 = frame(ferryGroup, -19.2, WATER_Y, 12.0, 0);
  // Twin streamlined teal-blue catamaran hulls
  for (const sx of [-1, 1]) {
    f2.box(m.ferryTeal, sx * 3.15, 0.65, 0, 2.05, 2.05, 29.0);
    f2.box(m.ferryTeal, sx * 3.15, 0.72, 15.6, 1.35, 1.95, 3.4);
  }
  // Bridging white cross-deck & sleek swept aerodynamic saloon cabin
  f2.box(m.ferryWhite, 0, 1.95, 0.5, 8.6, 0.68, 30.5);
  f2.box(m.ferryWhite, 0, 3.35, -1.0, 8.4, 2.15, 26.5);
  f2.box(m.ferryWhite, 0, 5.15, 0.5, 6.6, 1.55, 17.5);
  // Raked wraparound dark tinted bridge & passenger windows
  for (const sx of [-1, 1]) {
    f2.box(m.glass, sx * 4.24, 3.38, -0.5, 0.08, 0.92, 23.0);
    f2.box(m.glass, sx * 3.34, 5.22, 1.2, 0.08, 0.78, 13.5);
  }
  f2.box(m.glass, 0, 3.45, 12.3, 7.2, 0.88, 0.10);
  f2.box(m.glass, 0, 5.28, 9.3, 5.4, 0.78, 0.10);
  // Mast & Sun Ferry branding
  f2.tube(m.ferryWhite, 0, 7.15, 4.5, 0.12, 2.4);
  f2.box(m.ferryWhite, 0, 7.75, 4.5, 2.2, 0.10, 0.12);
  f2.sign(["新渡輪 SUN FERRY"], -4.28, 4.15, -1.0, 9.2, 0.68, { angle: -Math.PI / 2, bg: "#f3f2eb", ink: "#1b6b84" });
  f2.sign(["新輪貳 NEW FERRY II"], -4.28, 2.02, 10.5, 5.2, 0.44, { angle: -Math.PI / 2, bg: "#f3f2eb", ink: "#1c2732" });
  if (!map) {
    for (const sx of [-1, 1]) {
      box(nightGroup, m.lampWarm, -19.2 + sx * 4.28, 3.38, 11.5, 0.08, 0.82, 22.0);
      box(nightGroup, m.lampWarm, -19.2 + sx * 3.38, 5.22, 13.2, 0.08, 0.68, 12.8);
    }
    box(nightGroup, m.lampWarm, -19.2, 3.45, 24.36, 7.0, 0.76, 0.08);
    box(nightGroup, m.lampWarm, -19.2, 8.40, 16.5, 0.30, 0.30, 0.30);
    addLamp(-23.0, 5.2, 12.0, "#ffdc94", 30, 22);
  }
};
