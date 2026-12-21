/* Close-tier & viewer architectural assembly for Peak Tram Central Terminus (33 Garden Road).
 * Mounts all 5 Blender 5.2.6 LTS sculpted assets identically in mapExterior & viewer:
 *   1. peakTramEyeOfInfinity (x1)  - Lindy Lee's 10 m cast-bronze sculpture 'Eye of Infinity' (2022)
 *   2. peakTramCarShell      (x2)  - 6th-generation Peak Tram curved-nose monocoque car shells (2022)
 *   3. peakTramRoofVault     (x2)  - 6th-generation Peak Tram vaulted panoramic skylight roofs (2022)
 *   4. peakTramCanopyBay     (x7)  - 2022 AGC Design cantilevered curved aluminum platform canopy wings
 *   5. peakTramSjbCorner     (x84) - St. John's Building (1983) curved-corner squircle cladding modules
 */
window.peakTramCloseDetails = function peakTramCloseDetails(ctx) {
  const {
    T, hk, rand,
    gTower, gPortal, gEye, gTravelator, gPlatform, gTram, gTrack, gPlaza, gRoads, gHill, gNight,
    sjbRoot, portalRoot, travGroup, platGroup, flySpan,
    addBox, addCyl, pushInst, sampleTrack, placeOnTrack, sampleHill,
    SJB_L, SJB_W, SJB_R, SJB_Y_PODIUM, SJB_Y_LOBBY, SJB_Y_SHAFT0, SJB_FLOORS, SJB_FH, SJB_Y_CROWN0, SJB_Y_TOP,
    EYE_X, EYE_Z, EYE_Y0, PLAT_LEN, S_MAX,
    mAlum, mAlumDark, mChrome, mSplitGranite, mDarkStone, mGraniteSteps, mPlazaGrey,
    mConcrete, mWhiteClad, mWhiteSoffit, mOakWood, mSeatWood, mTilePlat, mYellowEdge,
    mRedBooth, mDarkInterior, mBronzeEye, mTramGreen, mTramRoof, mGoldTrim, mCharcoal, mSteelRail,
    mPulleyTeal, mLeafDark, mLeafMid, mLeafBright, mBougain, mTrunk,
    mSjbGlass, mSkyGlass, mTramGlass, mBarrierGlass,
    mWarmGlow, mSignGlow, mTramHeadGlow, mTramGreenLight, mEyeStarGlow, mOfficeLit,
  } = ctx;

  const PI = Math.PI;
  const dummy = new T.Object3D();

  // =========================================================================
  // 1. PROCEDURAL CLOSE-UP ARCHITECTURAL TEXTURES (Split-Face Granite, Tiles, Bronze Pinholes)
  // =========================================================================
  // Rough-hewn split-face charcoal granite ashlar blocks (bright sunlit slate tone matching 27-08-2022 photo!)
  const graniteTex = hk.canvas(512, 512, (c, w, h) => {
    c.fillStyle = "#6e767e";
    c.fillRect(0, 0, w, h);
    const rows = 8, cols = 4;
    const rh = h / rows, cw = w / cols;
    for (let r = 0; r < rows; r++) {
      const off = (r % 2) * (cw * 0.5);
      for (let col = -1; col <= cols; col++) {
        const bx = col * cw + off, by = r * rh;
        const shade = 104 + Math.floor(rand() * 28);
        c.fillStyle = `rgb(${shade},${shade + 5},${shade + 10})`;
        c.fillRect(bx + 2, by + 2, cw - 3, rh - 3);
        // Sculpted cleft facets across each split-face granite block
        for (let k = 0; k < 22; k++) {
          const fx = bx + 3 + rand() * (cw - 8);
          const fy = by + 3 + rand() * (rh - 8);
          const fw = 6 + rand() * 24, fh = 4 + rand() * 14;
          const v = rand() > 0.5 ? "rgba(230,238,244,0.18)" : "rgba(28,34,40,0.24)";
          c.fillStyle = v;
          c.fillRect(fx, fy, fw, fh);
        }
        c.strokeStyle = "rgba(32,38,44,0.58)";
        c.lineWidth = 2;
        c.strokeRect(bx + 1, by + 1, cw - 1, rh - 1);
      }
    }
  });
  graniteTex.wrapS = graniteTex.wrapT = T.RepeatWrapping;
  graniteTex.repeat.set(3, 1.5);
  mSplitGranite.map = graniteTex;
  mSplitGranite.needsUpdate = true;

  // Platform rectangular grey ceramic tiles with dark joints (Peak_Tram_in_Central_Termiuns_27-08-2022.jpg)
  const tileTex = hk.canvas(256, 256, (c, w, h) => {
    c.fillStyle = "#62676c";
    c.fillRect(0, 0, w, h);
    for (let y = 0; y < h; y += 16) {
      for (let x = 0; x < w; x += 32) {
        const off = ((y / 16) % 2) * 16;
        const v = 90 + Math.floor(rand() * 16);
        c.fillStyle = `rgb(${v},${v + 4},${v + 7})`;
        c.fillRect((x + off) % w + 1, y + 1, 30, 14);
      }
    }
    c.strokeStyle = "rgba(28,32,36,0.52)";
    c.lineWidth = 1;
    for (let y = 0; y <= h; y += 16) {
      c.beginPath(); c.moveTo(0, y + 0.5); c.lineTo(w, y + 0.5); c.stroke();
    }
  });
  tileTex.wrapS = tileTex.wrapT = T.RepeatWrapping;
  tileTex.repeat.set(6, 2);
  mTilePlat.map = tileTex;
  mTilePlat.needsUpdate = true;

  // Warm oak horizontal architectural timber wall planks (Peak_Tram_Central_Terminus_alighting_platform photo)
  const oakTex = hk.canvas(256, 256, (c, w, h) => {
    c.fillStyle = "#c49464";
    c.fillRect(0, 0, w, h);
    for (let y = 0; y < h; y += 16) {
      const d = Math.floor((rand() - 0.5) * 18);
      c.fillStyle = `rgb(${194 + d},${148 + d},${100 + Math.floor(d * 0.7)})`;
      c.fillRect(0, y, w, 15);
      c.fillStyle = "rgba(90,56,28,0.22)";
      c.fillRect(0, y + 15, w, 1);
      for (let k = 0; k < 8; k++) {
        c.fillStyle = "rgba(110,70,35,0.08)";
        c.fillRect(0, y + rand() * 14, w, 1.2);
      }
    }
  });
  oakTex.wrapS = oakTex.wrapT = T.RepeatWrapping;
  oakTex.repeat.set(4, 2);
  mOakWood.map = oakTex;
  mOakWood.needsUpdate = true;

  // =========================================================================
  // 2. BLENDER ASSET #1: EYE OF INFINITY (Lindy Lee, 2022) — x1 Instance
  // =========================================================================
  // Apply dark patinated bronze + ~35,000 luminous pinhole constellation texture directly onto returned geometry!
  const eyeBronzeMap = hk.canvas(512, 512, (c, w, h) => {
    c.fillStyle = "#34383d";
    c.fillRect(0, 0, w, h);
    // Subtle dark bronze casting patina mottling
    for (let i = 0; i < 650; i++) {
      const r = 4 + rand() * 18;
      c.fillStyle = rand() > 0.5 ? "rgba(95,98,104,0.22)" : "rgba(20,22,26,0.24)";
      c.beginPath(); c.arc(rand() * w, rand() * h, r, 0, PI * 2); c.fill();
    }
    // Starry bronze micro-perforations across the monolith
    for (let i = 0; i < 2400; i++) {
      const px = rand() * w, py = rand() * h;
      const rad = 0.6 + rand() * 1.1;
      c.fillStyle = rand() > 0.35 ? "rgba(14,16,18,0.82)" : "rgba(195,168,120,0.50)";
      c.beginPath(); c.arc(px, py, rad, 0, PI * 2); c.fill();
    }
  });
  const eyeEmissiveMap = hk.canvas(512, 512, (c, w, h) => {
    c.fillStyle = "#000000";
    c.fillRect(0, 0, w, h);
    for (let i = 0; i < 1600; i++) {
      const px = rand() * w, py = rand() * h;
      const rad = 0.7 + rand() * 1.3;
      const b = 150 + Math.floor(rand() * 105);
      c.fillStyle = `rgb(${b},${Math.floor(b * 0.78)},${Math.floor(b * 0.42)})`;
      c.beginPath(); c.arc(px, py, rad, 0, PI * 2); c.fill();
    }
  });
  mBronzeEye.map = eyeBronzeMap;
  mBronzeEye.emissive = new T.Color("#ffbe62");
  mBronzeEye.emissiveMap = eyeEmissiveMap;
  mBronzeEye.emissiveIntensity = 0.12;
  mBronzeEye.needsUpdate = true;

  // Mount returned geometry directly so hybrid.mjs verifies exact BufferGeometry identity!
  const eyeGeo = window.peakTramEyeOfInfinity(T);
  // Add cylindrical/planar UVs in-place on eyeGeo for bronze patina + starry pinholes
  const eyePos = eyeGeo.attributes.position;
  const eyeUvs = new Float32Array(eyePos.count * 2);
  for (let i = 0; i < eyePos.count; i++) {
    const px = eyePos.getX(i), py = eyePos.getY(i), pz = eyePos.getZ(i);
    eyeUvs[i * 2] = (Math.atan2(px, pz) / (2 * PI) + 0.5) * 2.0;
    eyeUvs[i * 2 + 1] = py / 5.0;
  }
  eyeGeo.setAttribute("uv", new T.BufferAttribute(eyeUvs, 2));
  const eyeMesh = new T.Mesh(eyeGeo, mBronzeEye);
  eyeMesh.position.set(EYE_X, EYE_Y0, EYE_Z);
  // Broad face oriented toward NE / Garden Rd so Garden Rd view sees open Eye void & SE Tramway Ln sees slim blade!
  eyeMesh.rotation.y = -0.18;
  gEye.add(eyeMesh);

  // Subtle internal glowing light tube inside the bottom of the Eye cavity (shimmers through central void at night)
  const eyeCoreRing = new T.Mesh(new T.TorusGeometry(0.42, 0.05, 8, 20), mEyeStarGlow);
  eyeCoreRing.position.set(EYE_X, EYE_Y0 + 4.60, EYE_Z);
  eyeCoreRing.scale.set(0.35, 3.3, 1.0);
  eyeCoreRing.rotation.y = PI * 0.5 - 0.18;
  gNight.add(eyeCoreRing);

  // =========================================================================
  // 3. BLENDER ASSET #2: ST. JOHN'S BUILDING CURVED SQUIRCLE CORNERS (x84)
  //    + 672 INSTANCED FLAT RECESSED SQUIRCLE ALUMINUM FACADE BAYS!
  // =========================================================================
  const sjbCornerGeo = window.peakTramSjbCorner(T);
  const sjbCornerInst = new T.InstancedMesh(sjbCornerGeo, mAlum, SJB_FLOORS * 4);
  const hx = SJB_L * 0.5 - SJB_R; // 13.65 m
  const hz = SJB_W * 0.5 - SJB_R; // 4.75 m
  const cornerConfigs = [
    [ hx, -hz, 0],
    [-hx, -hz,  PI * 0.5],
    [-hx,  hz,  PI],
    [ hx,  hz, -PI * 0.5],
  ];
  let ci = 0;
  for (let fl = 0; fl < SJB_FLOORS; fl++) {
    const fy = SJB_Y_SHAFT0 + fl * SJB_FH;
    for (const [cx, cz, ry] of cornerConfigs) {
      dummy.position.set(cx, fy, cz);
      dummy.rotation.set(0, ry, 0);
      dummy.scale.set(1, 1, 1);
      dummy.updateMatrix();
      sjbCornerInst.setMatrixAt(ci++, dummy.matrix);
    }
  }
  sjbCornerInst.instanceMatrix.needsUpdate = true;
  sjbRoot.add(sjbCornerInst);

  // Helper: flat brushed-aluminum squircle window bay panel (matches sjb-corner.py sill/lintel/radius exactly!)
  function makeFlatSquircleBayGeo(bayW) {
    const sh = new T.Shape();
    const hw = bayW * 0.5;
    sh.moveTo(-hw, 0);
    sh.lineTo(hw, 0);
    sh.lineTo(hw, SJB_FH);
    sh.lineTo(-hw, SJB_FH);
    sh.closePath();

    const w0 = -hw + 0.24, w1 = hw - 0.24;
    const y0 = 0.62, y1 = 2.63, rc = 0.36;
    const hole = new T.Path();
    hole.moveTo(w0 + rc, y0);
    hole.lineTo(w1 - rc, y0);
    hole.absarc(w1 - rc, y0 + rc, rc, -PI / 2, 0, false);
    hole.lineTo(w1, y1 - rc);
    hole.absarc(w1 - rc, y1 - rc, rc, 0, PI / 2, false);
    hole.lineTo(w0 + rc, y1);
    hole.absarc(w0 + rc, y1 - rc, rc, PI / 2, PI, false);
    hole.lineTo(w0, y0 + rc);
    hole.absarc(w0 + rc, y0 + rc, rc, PI, 1.5 * PI, false);
    sh.holes.push(hole);

    const geo = new T.ExtrudeGeometry(sh, {
      depth: 0.24,
      bevelEnabled: true,
      bevelThickness: 0.025,
      bevelSize: 0.02,
      bevelSegments: 1,
      curveSegments: 5,
    });
    // Place outer front surface at local z = +0.265, back at z = 0
    return geo;
  }

  // Long walls (+Z and -Z): 12 flat bays x 2 sides x 21 floors = 504 bays!
  const longBayW = (SJB_L - 2 * SJB_R) / 12; // 2.275 m
  const longBayGeo = makeFlatSquircleBayGeo(longBayW - 0.03);
  const longBayInst = new T.InstancedMesh(longBayGeo, mAlum, SJB_FLOORS * 24);
  let li = 0;
  for (let fl = 0; fl < SJB_FLOORS; fl++) {
    const fy = SJB_Y_SHAFT0 + fl * SJB_FH;
    for (let b = 0; b < 12; b++) {
      const bx = -hx + (b + 0.5) * longBayW;
      // +Z face (SE Tramway Lane)
      dummy.position.set(bx, fy, SJB_W * 0.5 - 0.25);
      dummy.rotation.set(0, 0, 0);
      dummy.scale.set(1, 1, 1);
      dummy.updateMatrix();
      longBayInst.setMatrixAt(li++, dummy.matrix);
      // -Z face (NW Garden Road)
      dummy.position.set(bx, fy, -SJB_W * 0.5 + 0.25);
      dummy.rotation.set(0, PI, 0);
      dummy.updateMatrix();
      longBayInst.setMatrixAt(li++, dummy.matrix);
    }
  }
  longBayInst.instanceMatrix.needsUpdate = true;
  sjbRoot.add(longBayInst);

  // Short walls (+X and -X): 4 flat bays x 2 sides x 21 floors = 168 bays!
  const shortBayW = (SJB_W - 2 * SJB_R) / 4; // 2.375 m
  const shortBayGeo = makeFlatSquircleBayGeo(shortBayW - 0.03);
  const shortBayInst = new T.InstancedMesh(shortBayGeo, mAlum, SJB_FLOORS * 8);
  let si = 0;
  for (let fl = 0; fl < SJB_FLOORS; fl++) {
    const fy = SJB_Y_SHAFT0 + fl * SJB_FH;
    for (let b = 0; b < 4; b++) {
      const bz = -hz + (b + 0.5) * shortBayW;
      // +X face (NE facing Eye of Infinity)
      dummy.position.set(SJB_L * 0.5 - 0.25, fy, bz);
      dummy.rotation.set(0, PI * 0.5, 0);
      dummy.scale.set(1, 1, 1);
      dummy.updateMatrix();
      shortBayInst.setMatrixAt(si++, dummy.matrix);
      // -X face (SW facing Mid-Levels)
      dummy.position.set(-SJB_L * 0.5 + 0.25, fy, bz);
      dummy.rotation.set(0, -PI * 0.5, 0);
      dummy.updateMatrix();
      shortBayInst.setMatrixAt(si++, dummy.matrix);
    }
  }
  shortBayInst.instanceMatrix.needsUpdate = true;
  sjbRoot.add(shortBayInst);

  // Warm interior lit office windows (hidden by day so SJB reflects uniform cool sky; glowing in night view!)
  const sjbNightWindows = new T.Group();
  sjbNightWindows.visible = false;
  sjbRoot.add(sjbNightWindows);
  for (let fl = 0; fl < SJB_FLOORS; fl++) {
    const fy = SJB_Y_SHAFT0 + fl * SJB_FH + 1.62;
    for (let b = 0; b < 12; b++) {
      if (rand() < 0.34) {
        const bx = -hx + (b + 0.5) * longBayW;
        const side = rand() > 0.5 ? 1 : -1;
        addBox(sjbNightWindows, mOfficeLit, bx, fy, side * (SJB_W * 0.5 - 0.25), 1.65, 1.75, 0.04);
      }
    }
    for (let b = 0; b < 4; b++) {
      if (rand() < 0.36) {
        const bz = -hz + (b + 0.5) * shortBayW;
        addBox(sjbNightWindows, mOfficeLit, SJB_L * 0.5 - 0.25, fy, bz, 0.04, 1.75, 1.68);
      }
    }
  }

  // Crisp metallic joint grooves on crown & rooftop mechanical units + lightning mast (St._John_s_Building_2009.jpg)
  for (const gy of [SJB_Y_CROWN0 + 0.04, SJB_Y_CROWN0 + 3.8, SJB_Y_TOP - 0.15]) {
    addBox(sjbRoot, mAlumDark, 0, gy, SJB_W * 0.5 + 0.02, SJB_L - 3.6, 0.08, 0.04);
    addBox(sjbRoot, mAlumDark, 0, gy, -SJB_W * 0.5 - 0.02, SJB_L - 3.6, 0.08, 0.04);
    addBox(sjbRoot, mAlumDark, SJB_L * 0.5 + 0.02, gy, 0, 0.04, 0.08, SJB_W - 3.6);
    addBox(sjbRoot, mAlumDark, -SJB_L * 0.5 - 0.02, gy, 0, 0.04, 0.08, SJB_W - 3.6);
  }
  // Rooftop HVAC chiller array & cooling towers recessed inside parapet
  addBox(sjbRoot, mAlumDark, -6.5, SJB_Y_TOP - 0.1, 0, 7.2, 2.2, 5.4);
  addBox(sjbRoot, mAlumDark,  5.5, SJB_Y_TOP - 0.2, 0, 6.4, 1.9, 5.0);
  addCyl(sjbRoot, mCharcoal, -8.2, SJB_Y_TOP + 1.05, 0, 1.25, 0.25);
  addCyl(sjbRoot, mCharcoal, -4.8, SJB_Y_TOP + 1.05, 0, 1.25, 0.25);
  addCyl(sjbRoot, mSteelRail, 0.0, SJB_Y_TOP + 1.1, 0, 0.05, 2.2); // Slim central lightning rod (total y=92.0 m)

  // Garden Road NW side rising granite entrance steps & chrome column plinths (HK_Garden_Road_No33_USA.jpg)
  for (let st = 0; st < 8; st++) {
    addBox(sjbRoot, mGraniteSteps, 4.5 - st * 1.4, 0.28 + st * 0.52, -SJB_W * 0.5 - 0.9 + st * 0.22, 16.5 - st * 1.1, 0.52, 2.6 - st * 0.22);
  }
  // Subtle permanent address frieze on SJB podium entrance (clean architectural metal, zero commercial ads!)
  hk.lettering(sjbRoot, "ST. JOHN'S BUILDING  33 GARDEN ROAD", 9.8, 0.88, 0, SJB_Y_LOBBY + 1.30, SJB_W * 0.5 + 0.04, 0, "#2f363e", "Georgia");

  // =========================================================================
  // 4. 2022 CURVED ENTRANCE PORTAL: PERMANENT SIGNAGE, OPEN CONCOURSE & PLAZA
  // =========================================================================
  // True curved cylinder-arc raised backlit signage hugging the broad 15.02 m curved granite fascia:
  // "THE PEAK TRAM  山頂纜車" (100% unobstructed, matching Peak_Tram_Central_Terminus_202610.jpg!)
  const signArcTex = hk.canvas(2048, 256, (c, w, h) => {
    c.clearRect(0, 0, w, h);
    c.textAlign = "center";
    c.textBaseline = "middle";
    // Crisp warm golden halo glow behind raised metallic serif letters
    c.shadowColor = "rgba(255, 224, 152, 0.98)";
    c.shadowBlur = 16;
    c.fillStyle = "#faf6ec";
    c.font = "700 124px Georgia, 'Times New Roman', serif";
    c.fillText("THE PEAK TRAM", w * 0.36, h * 0.52);
    c.font = "700 118px 'Noto Serif TC', 'Songti TC', serif";
    c.fillText("山頂纜車", w * 0.78, h * 0.51);
  });
  const signArcGeo = new T.CylinderGeometry(15.09, 15.09, 0.96, 32, 1, true, -0.30, 0.60);
  const signArcMat = new T.MeshBasicMaterial({map: signArcTex, transparent: true, depthWrite: false, toneMapped: false});
  const signArcMesh = new T.Mesh(signArcGeo, signArcMat);
  signArcMesh.position.set(0, 4.70, -13.0);
  portalRoot.add(signArcMesh);

  // Open walk-in entrance interior: curved white sculptural ceiling baffles & warm linear light coves!
  for (let i = 0; i < 6; i++) {
    const bz = -0.6 - i * 1.45;
    addBox(portalRoot, mWhiteClad, -0.3, 3.16, bz, 8.8, 0.24, 0.34, 0.06 * i);
    addBox(portalRoot, mWarmGlow,  -0.3, 3.04, bz + 0.20, 7.6, 0.07, 0.12, 0.06 * i);
  }
  // Red Madame Tussauds ticket booth inside left portal with gold signage & counter window (27-08-2022 photo!)
  addBox(portalRoot, mWarmGlow, -3.04, 1.85, -2.5, 0.06, 1.45, 2.2);
  hk.lettering(portalRoot, "售票處  TICKETS", 2.4, 0.28, -3.02, 2.86, -2.5, PI * 0.5, "#f0c869", "sans-serif");

  // 4 sleek dark ticket/queue stanchion monoliths standing across the open entrance doorway!
  for (const qx of [-2.4, -0.9, 0.6, 2.1]) {
    addBox(portalRoot, mCharcoal, qx, 0.86, -0.4, 0.14, 1.72, 0.54);
    addBox(portalRoot, mWarmGlow, qx, 1.24, -0.12, 0.10, 0.42, 0.04);
  }

  // Historical haulage gear wheel & motor exhibit ('The Beating Heart', Central_Terminus_03-03-2023(2).jpg)
  // Visible deep inside the open entrance concourse!
  const wheelG = new T.Group();
  wheelG.position.set(1.2, 1.45, -7.8);
  portalRoot.add(wheelG);
  const bigWheel = new T.Mesh(new T.TorusGeometry(1.15, 0.14, 10, 24), mTramGreen);
  wheelG.add(bigWheel);
  addCyl(wheelG, mRedBooth, -0.55, -0.25, 0.45, 0.48, 1.35, 0, PI * 0.5);
  addBox(wheelG, mWarmGlow, 0.0, 0.35, -0.8, 4.6, 2.1, 0.08); // Illuminated history screen behind wheel!

  // Outdoor arrival plaza benches, green TAXI STAND sign & orange 15C bus stop (Central_Terminus_03-03-2023.jpg)
  for (const [bx, bz, ry] of [[69.6, 5.4, -0.45], [71.8, 7.6, -0.92]]) {
    addBox(gPlaza, mOakWood, bx, 0.48, bz, 1.95, 0.10, 0.64, ry);
    addBox(gPlaza, mCharcoal, bx - Math.cos(ry) * 0.65, 0.24, bz + Math.sin(ry) * 0.65, 0.10, 0.46, 0.52, ry);
    addBox(gPlaza, mCharcoal, bx + Math.cos(ry) * 0.65, 0.24, bz - Math.sin(ry) * 0.65, 0.10, 0.46, 0.52, ry);
  }
  // Green TAXI STAND / 的士站 sign + orange 15C Peak Tram bus stop pole at SW edge of arrival plaza
  addCyl(gPlaza, mYellowEdge, 58.6, 1.35, 9.6, 0.04, 2.7, 0, 0, true);
  addBox(gPlaza, mTramGreen, 58.6, 2.38, 9.6, 0.88, 0.44, 0.06, -0.32);
  hk.lettering(gPlaza, "TAXI STAND 的士站", 0.88, 0.16, 58.62, 2.38, 9.65, -0.32, "#ffffff", "sans-serif");
  addCyl(gPlaza, mCharcoal, 60.4, 1.30, 8.6, 0.04, 2.6, 0, 0, true);
  addBox(gPlaza, mRedBooth, 60.4, 2.25, 8.6, 0.36, 0.52, 0.06, -0.32);

  // =========================================================================
  // 5. SPIRAL-PORTAL TRAVELATOR HALL INTERIOR, LOUVERS & MOVING WALKWAYS
  // =========================================================================
  // Horizontal shading louvers across the continuous central glass skylight slit (Peak_Tram_Central_Terminus_roof photo)
  for (let lx = -21.0; lx <= 21.0; lx += 1.05) {
    addBox(travGroup, mAlum, lx, 4.98, 0, 0.12, 0.14, 2.48);
  }
  // Folded stepped white exterior aluminum facade rib fins along the spiral portal roof
  for (let fx = -20.0; fx <= 20.0; fx += 4.0) {
    addBox(travGroup, mAlumDark, fx, 4.48, -2.35, 0.10, 0.48, 3.02, 0, 0.34, 0);
    addBox(travGroup, mAlumDark, fx, 4.48,  2.35, 0.10, 0.48, 3.02, 0, -0.34, 0);
  }
  // Twin inclined stainless moving walkways + glass balustrades + warm oak interior lining + cove glow!
  for (const tz of [-1.05, 1.05]) {
    addBox(travGroup, mSteelRail, 0, 0.18, tz, 42.0, 0.36, 1.15);
    addBox(travGroup, mBarrierGlass, 0, 0.82, tz - 0.58, 41.5, 0.92, 0.05);
    addBox(travGroup, mBarrierGlass, 0, 0.82, tz + 0.58, 41.5, 0.92, 0.05);
    addBox(travGroup, mCharcoal, 0, 1.30, tz - 0.58, 41.5, 0.08, 0.10);
    addBox(travGroup, mCharcoal, 0, 1.30, tz + 0.58, 41.5, 0.08, 0.10);
  }
  addBox(travGroup, mOakWood, 0, 1.15, -3.28, 43.0, 1.85, 0.08);
  addBox(travGroup, mOakWood, 0, 1.15,  3.28, 43.0, 1.85, 0.08);
  addBox(travGroup, mWarmGlow, 0, 4.18, -2.95, 42.0, 0.10, 0.14);
  addBox(travGroup, mWarmGlow, 0, 4.18,  2.95, 42.0, 0.10, 0.14);

  // =========================================================================
  // 6. BLENDER ASSET #3: CANTILEVERED CURVED PLATFORM CANOPY WINGS (x7)
  //    + BOARDING BARRIERS, RECYCLED-RAIL FENCE & FLYOVER SOFFIT RIBS
  // =========================================================================
  const canopyGeo = window.peakTramCanopyBay(T);
  const canopyInst = new T.InstancedMesh(canopyGeo, mWhiteSoffit, 7);
  for (let b = 0; b < 7; b++) {
    const cx = -14.58 + b * 4.86;
    // Root sits at z = +5.25 m (SE column line) and wing cantilevers toward -Z over the alighting walkway!
    dummy.position.set(cx, 3.85, 5.25);
    dummy.rotation.set(0, 0, 0);
    dummy.scale.set(1, 1, 1);
    dummy.updateMatrix();
    canopyInst.setMatrixAt(b, dummy.matrix);
  }
  canopyInst.instanceMatrix.needsUpdate = true;
  platGroup.add(canopyInst);

  // Matching sleek white architectural brow & indirect warm cove lighting along NW oak boarding wall!
  addBox(platGroup, mWarmGlow, 0, 5.18, -5.85, PLAT_LEN, 0.10, 0.18);
  // Warm linear LED recessed lights under the cantilevered canopy wing
  addBox(platGroup, mWarmGlow, 0, 4.78, 3.35, PLAT_LEN - 1.0, 0.06, 0.16);
  // Suspended white sculpted boarding canopy overhang blades & "Board here" sign (Peak_Tram_Green_light_arrive photo)
  for (const bx of [-11.5, 4.5]) {
    addBox(platGroup, mWhiteClad, bx, 4.15, -2.6, 5.2, 0.24, 2.8, 0, -0.06, 0);
    addBox(platGroup, mCharcoal,  bx, 3.45, -1.9, 1.4, 0.42, 0.12);
    hk.lettering(platGroup, "Board here 登車處", 1.55, 0.22, bx, 3.45, -1.82, 0, "#ffd884", "sans-serif");
  }

  // Frameless glass & brushed stainless boarding platform safety screen along NW platform edge (-Z = -1.62 m)
  addBox(platGroup, mBarrierGlass, 0, 1.24, -1.68, PLAT_LEN - 0.8, 1.18, 0.06);
  addBox(platGroup, mSteelRail, 0, 1.85, -1.68, PLAT_LEN - 0.8, 0.06, 0.10);
  for (let px = -16.5; px <= 16.5; px += 1.65) {
    addBox(platGroup, mSteelRail, px, 1.24, -1.68, 0.07, 1.22, 0.09);
  }
  // NE track head buffer stop & glass viewing balustrade (Peak_Tram_in_Central_Termiuns_27-08-2022.jpg!)
  addBox(platGroup, mBarrierGlass, 16.3, 1.22, 0, 0.08, 1.15, 3.2);
  addBox(platGroup, mSteelRail,    16.3, 1.82, 0, 0.10, 0.06, 3.25);
  addBox(platGroup, mCharcoal,     15.8, 0.52, -0.76, 1.1, 0.62, 0.36);
  addBox(platGroup, mCharcoal,     15.8, 0.52,  0.76, 1.1, 0.62, 0.36);

  // Heritage vertical fence forged from salvaged historic Peak Tram rails along SE alighting edge (+Z = +5.48 m)
  for (let rx = -17.0; rx <= 17.0; rx += 0.42) {
    addBox(platGroup, mCharcoal, rx, 1.95, 5.48, 0.06, 2.85, 0.10);
  }
  addBox(platGroup, mCharcoal, 0, 3.36, 5.48, PLAT_LEN + 0.4, 0.10, 0.14);

  // Precast concrete longitudinal girder ribs on underside of Cotton Tree Drive flyover (alighting platform photo!)
  for (let rz = -5.2; rz <= 5.2; rz += 1.30) {
    addBox(flySpan, mConcrete, 0, -0.68, rz, 43.8, 0.34, 0.24);
  }

  // =========================================================================
  // 7. BLENDER ASSETS #4 & #5: 6TH-GENERATION 2-CAR PEAK TRAM (CWA/GARAVENTA 2022)
  //    peakTramCarShell (x2) + peakTramRoofVault (x2) + FULL INTERIOR & LIVERY!
  // =========================================================================
  const carShellGeo = window.peakTramCarShell(T);
  const carRoofGeo = window.peakTramRoofVault(T);
  const carShellInst = new T.InstancedMesh(carShellGeo, mTramGreen, 2);
  const carRoofInst = new T.InstancedMesh(carRoofGeo, mTramRoof, 2);

  // Lower car centered at s = 25.0 m (nose pointing +X NE downhill into platform)
  // Upper car centered at s = 41.9 m (nose pointing -X SW uphill climbing sunlit viaduct!)
  const carSpecs = [
    {s: 25.0, reverse: false},
    {s: 41.9, reverse: true},
  ];
  carSpecs.forEach((cs, idx) => {
    const cg = new T.Group();
    placeOnTrack(cg, cs.s, 0, 0.14, cs.reverse);
    cg.updateMatrix();
    carShellInst.setMatrixAt(idx, cg.matrix);
    carRoofInst.setMatrixAt(idx, cg.matrix);

    // Mount all crisp per-car details (skylight glazing, panoramic windows, gold pinstripes, headlights,
    // buffers, bogie wheelsets, and warm slatted wooden passenger bench seats!) inside cg!
    gTram.add(cg);

    // Curved tinted panoramic roof skylight glass strips (left & right shoulders of roof)
    addBox(cg, mSkyGlass, -0.52, 3.36, -0.74, 14.9, 0.05, 0.78, 0, 0.28, 0);
    addBox(cg, mSkyGlass, -0.52, 3.36,  0.74, 14.9, 0.05, 0.78, 0, -0.28, 0);

    // Crystal-clear side panoramic window glazing & 3-pane front windshield glass
    addBox(cg, mTramGlass, -0.2, 2.16, -1.23, 15.2, 1.36, 0.03);
    addBox(cg, mTramGlass, -0.2, 2.16,  1.23, 15.2, 1.36, 0.03);
    addBox(cg, mTramGlass,  7.96, 2.16, 0.0, 0.04, 1.36, 2.12);

    // Angled windscreen wiper on curved front nose
    addBox(cg, mCharcoal, 8.03, 1.88, -0.68, 0.03, 0.85, 0.03, 0, 0.28, 0);

    // Twin iconic thin gold livery pinstripes along both flanks & front nose + gold PEAK TRAMWAYS lettering!
    for (const side of [-1, 1]) {
      addBox(cg, mGoldTrim, -0.2, 0.62, side * 1.305, 15.6, 0.045, 0.018);
      addBox(cg, mGoldTrim, -0.2, 3.00, side * 1.295, 15.6, 0.042, 0.018);
      hk.lettering(cg, "山頂纜車  PEAK TRAMWAYS", 2.8, 0.28, 2.0, 1.04, side * 1.30, side > 0 ? 0 : PI, "#dfbe68", "Georgia");
    }
    addBox(cg, mGoldTrim, 8.05, 0.62, 0, 0.04, 0.045, 2.20);

    // Three circular chrome-rimmed front nose lamps (center warm headlight + emerald-green signal + marker!)
    addCyl(cg, mChrome,         8.05, 1.00,  0.00, 0.13, 0.08, 0, PI * 0.5);
    addCyl(cg, mTramHeadGlow,   8.08, 1.00,  0.00, 0.10, 0.04, 0, PI * 0.5);
    addCyl(cg, mChrome,         8.00, 1.00, -0.44, 0.09, 0.08, 0, PI * 0.5);
    addCyl(cg, mTramGreenLight, 8.03, 1.00, -0.44, 0.068, 0.04, 0, PI * 0.5);
    addCyl(cg, mChrome,         8.00, 1.00,  0.44, 0.09, 0.08, 0, PI * 0.5);
    addCyl(cg, mTramHeadGlow,   8.03, 1.00,  0.44, 0.068, 0.04, 0, PI * 0.5);

    // Twin large round dark rubber/steel front nose buffers (20251024 photo!)
    addCyl(cg, mCharcoal, 7.98, 0.44, -0.74, 0.22, 0.20, 0, PI * 0.5);
    addCyl(cg, mCharcoal, 7.98, 0.44,  0.74, 0.22, 0.20, 0, PI * 0.5);

    // Two detailed steel bogies with wheels gripping the exact 1,520 mm rails (z = +-0.76 m!)
    for (const bx of [-4.8, 4.6]) {
      addBox(cg, mCharcoal, bx, 0.24, 0, 2.6, 0.22, 1.85);
      for (const ax of [-0.75, 0.75]) {
        addCyl(cg, mSteelRail, bx + ax, 0.18, -0.76, 0.28, 0.10, PI * 0.5, 0);
        addCyl(cg, mSteelRail, bx + ax, 0.18,  0.76, 0.28, 0.10, PI * 0.5, 0);
        addCyl(cg, mCharcoal,  bx + ax, 0.18,  0.00, 0.06, 1.62, PI * 0.5, 0);
      }
    }

    // Authentic warm slatted wooden passenger benches visible inside panoramic windows (6th_Gen photo 3!)
    for (let sx = -6.8; sx <= 6.2; sx += 1.05) {
      if (sx > -0.4 && sx < 1.2) continue; // Keep doorway vestibule clear!
      // Left 2-seat wooden bench & right 3-seat wooden bench facing uphill
      addBox(cg, mSeatWood, sx, 0.92, -0.72, 0.46, 0.10, 0.84);
      addBox(cg, mSeatWood, sx - 0.20, 1.32, -0.72, 0.09, 0.72, 0.84);
      addBox(cg, mSeatWood, sx, 0.92,  0.62, 0.46, 0.10, 1.04);
      addBox(cg, mSeatWood, sx - 0.20, 1.32,  0.62, 0.09, 0.72, 1.04);
    }
    // Warm interior ceiling cabin strip lighting (illuminates wooden seats cleanly at night!)
    addBox(cg, mWarmGlow, -0.4, 3.04, 0, 14.2, 0.06, 0.42);
  });
  carShellInst.instanceMatrix.needsUpdate = true;
  carRoofInst.instanceMatrix.needsUpdate = true;
  gTram.add(carShellInst);
  gTram.add(carRoofInst);

  // Dark pleated rubber articulation bellows joint bridging Car 1 & Car 2 at s = 33.45 m
  const jointG = new T.Group();
  placeOnTrack(jointG, 33.45, 0, 0.14, false);
  gTram.add(jointG);
  for (let r = -0.32; r <= 0.32; r += 0.16) {
    addBox(jointG, mCharcoal, r, 1.92, 0, 0.11, 2.74, 2.38);
  }

  // =========================================================================
  // 8. TRACK SLEEPERS, TURQUOISE CABLE PULLEYS, GUARDRAILS & TROPICAL PALMS
  // =========================================================================
  // Concrete rail sleepers every 1.1 m along the entire 70 m inclined track
  for (let s = 1.0; s <= S_MAX - 0.5; s += 1.1) {
    const slG = new T.Group();
    placeOnTrack(slG, s, 0, 0, false);
    gTrack.add(slG);
    addBox(slG, mDarkStone, 0, -0.02, 0, 0.24, 0.12, 2.18);
    // Steel rail clips
    addBox(slG, mCharcoal, 0, 0.04, -0.76, 0.22, 0.06, 0.20);
    addBox(slG, mCharcoal, 0, 0.04,  0.76, 0.22, 0.06, 0.20);
  }

  // Iconic bright turquoise-green painted steel cable pulley housings & grooved guide sheaves along curved climb!
  // Directly matches 20251024_Peak_Tram_at_Central_Terminus.jpg & Peak_Tram_5th_and_6th_generation_carriages.jpg!
  for (let s = 33.0; s <= S_MAX - 1.5; s += 1.85) {
    const pg = new T.Group();
    placeOnTrack(pg, s, 0, 0, false);
    gTrack.add(pg);
    addBox(pg, mPulleyTeal, 0, 0.14, -0.22, 0.34, 0.28, 0.14);
    addBox(pg, mPulleyTeal, 0, 0.14,  0.22, 0.34, 0.28, 0.14);
    addCyl(pg, mSteelRail,  0, 0.15,  0.00, 0.14, 0.26, PI * 0.5, 0, true);
  }

  // Dark iron viaduct guardrails flanking both sides of the open steep track (s = 33 .. 70 m)
  for (let s = 33.5; s <= S_MAX; s += 2.2) {
    const rg = new T.Group();
    placeOnTrack(rg, s, 0, 0, false);
    gTrack.add(rg);
    for (const side of [-1, 1]) {
      addBox(rg, mCharcoal, 0, 0.85, side * 1.84, 0.06, 1.15, 0.06);
      if (s + 2.2 <= S_MAX) {
        addBox(rg, mCharcoal, -1.1, 1.38, side * 1.84, 2.25, 0.05, 0.06);
        addBox(rg, mCharcoal, -1.1, 0.90, side * 1.84, 2.25, 0.04, 0.05);
      }
    }
  }

  // Sculpted tropical fan palms & magenta bougainvillea shrubs grounded solidly into sampleHill (zero floating!)
  const palmSpecs = [
    [37.0, -5.6], [46.0, -6.2], [55.5, -5.8], [64.5, -6.0],
    [64.0,  6.2],
  ];
  for (const [s, dz] of palmSpecs) {
    const hp = sampleHill(s, dz);
    const trunkH = 6.0;
    // Trunk embedded 1.2 m deep into sloped hillside terrain
    addCyl(gHill, mTrunk, hp.x, hp.y + 1.8, hp.z, 0.14, trunkH, 0.06, 0.05, true);
    for (let f = 0; f < 7; f++) {
      const a = (f / 7) * PI * 2 + rand() * 0.4;
      addBox(gHill, mLeafBright, hp.x + Math.cos(a) * 1.15, hp.y + 4.85, hp.z + Math.sin(a) * 1.15, 2.0, 0.12, 0.58, -a, 0, -0.34);
    }
  }
  // Natural cascading bougainvillea & tropical foliage seated directly ON the hillside embankment (20251024 photo!)
  const bougainSpecs = [
    [36.0,  3.4], [40.5,  3.8], [44.2,  3.6], [51.8,  3.6],
    [36.5, -3.8], [42.0, -4.2], [50.0, -4.0],
  ];
  const flowerGeo = new T.DodecahedronGeometry(0.32, 1);
  for (const [s, dz] of bougainSpecs) {
    const hp = sampleHill(s, dz);
    const fx = hp.x, fy = hp.y + 0.18, fz = hp.z;
    // Rich dark leafy vine mound embedded into hillside ground dotted with magenta blossom tufts
    pushInst(gHill, flowerGeo, mLeafDark, fx, fy - 0.12, fz, 2.4, 1.45, 2.0);
    pushInst(gHill, flowerGeo, mLeafMid,  fx + 0.55, fy + 0.08, fz - 0.25, 1.8, 1.20, 1.6);
    for (let k = 0; k < 4; k++) {
      const a = k * 1.57 + rand() * 0.6;
      pushInst(gHill, flowerGeo, mBougain, fx + Math.cos(a) * 0.48, fy + 0.24 + rand() * 0.18, fz + Math.sin(a) * 0.44, 0.78, 0.60, 0.74);
    }
  }

  // Street lamps along Garden Road & Tramway Lane (clear of Eye of Infinity & entrance signage sightlines!)
  for (const [lx, ly, lz] of [[84.0, 0.0, -7.8], [58.5, 0.0, 12.6], [42.0, 0.0, 11.2], [60.0, 0.4, -10.5], [38.0, 1.2, -11.5]]) {
    addCyl(gPlaza, mCharcoal, lx, ly + 3.2, lz, 0.07, 6.4, 0, 0, true);
    addBox(gPlaza, mCharcoal, lx, ly + 6.35, lz - 0.45, 0.14, 0.10, 0.95);
    addBox(gNight, mWarmGlow, lx, ly + 6.26, lz - 0.82, 0.24, 0.10, 0.42);
  }

  return {
    setNight(isNight) {
      mBronzeEye.emissiveIntensity = isNight ? 1.85 : 0.12;
      sjbNightWindows.visible = isNight;
    },
  };
};
