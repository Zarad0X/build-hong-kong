(() => {
  const PI = Math.PI;

  // Close exterior & viewer detail module for Hong Kong Central Library.
  // Loaded only in "mapExterior" and single-building viewer (never in distant "map").
  // Mounts all 7 Blender 5.2.6 LTS sculptural meshes identically in both close tiers.
  window.buildCentralLibraryClose = ctx => {
    const {
      T, hk, ground, building, entrance, roof, nightGroup,
      CX, CZ, Y_PODIUM, Y_LOGGIA, Y_UPPER_GLASS, Y_ARCH_SPRING, Y_TEMPLE, Y_WING_TOP, Y_MAIN_TOP, Y_ROOF_DECK,
      mats
    } = ctx;

    const unitBox = new T.BoxGeometry(1, 1, 1);
    const cylGeo = new T.CylinderGeometry(1, 1, 1, 20);
    const dummy = new T.Object3D();
    const batches = new Map();

    function addInst(key, geo, mat, parent, x, y, z, sx = 1, sy = 1, sz = 1, rx = 0, ry = 0, rz = 0) {
      let b = batches.get(key);
      if (!b) {
        b = { geo, mat, parent, list: [] };
        batches.set(key, b);
      }
      b.list.push([x, y, z, sx, sy, sz, rx, ry, rz]);
    }
    function flushInst() {
      for (const b of batches.values()) {
        if (!b.list.length) continue;
        const inst = new T.InstancedMesh(b.geo, b.mat, b.list.length);
        for (let i = 0; i < b.list.length; i++) {
          const [x, y, z, sx, sy, sz, rx, ry, rz] = b.list[i];
          dummy.position.set(x, y, z);
          dummy.rotation.set(rx, ry, rz);
          dummy.scale.set(sx, sy, sz);
          dummy.updateMatrix();
          inst.setMatrixAt(i, dummy.matrix);
        }
        inst.instanceMatrix.needsUpdate = true;
        b.parent.add(inst);
      }
      batches.clear();
    }

    // -------------------------------------------------------------------------
    // 1. MOUNT ALL 7 BLENDER 5.2.6 LTS SCULPTURAL ASSETS (identically in mapExterior & viewer!)
    // -------------------------------------------------------------------------
    // (1) clTemplePediment x 2 (Front +Z Causeway Rd & Rear -Z Moreton Terrace)
    const pedGeo = window.clTemplePediment(T);
    const pedFront = new T.Mesh(pedGeo, mats.stoneTrim);
    pedFront.position.set(CX, Y_TEMPLE, 22.20);
    building.add(pedFront);
    const pedRear = new T.Mesh(pedGeo, mats.stoneTrim);
    pedRear.position.set(CX, Y_TEMPLE, -25.40);
    pedRear.rotation.y = PI;
    building.add(pedRear);

    // (2) clGatewayArch x 2 (Front +Z & Rear -Z)
    const archGeo = window.clGatewayArch(T);
    const archFront = new T.Mesh(archGeo, mats.stoneTrim);
    archFront.position.set(CX, Y_ARCH_SPRING, 22.20);
    building.add(archFront);
    const archRear = new T.Mesh(archGeo, mats.stoneTrim);
    archRear.position.set(CX, Y_ARCH_SPRING, -25.40);
    archRear.rotation.y = PI;
    building.add(archRear);

    // (3) clEmblemBlock x 14 (Square-Circle-Triangle Gateway of Knowledge relief blocks at 6/F-7/F, y=28.60 m)
    const embGeo = window.clEmblemBlock(T);
    const embPos = [];
    for (const fz of [1, -1]) {
      const zCentral = fz > 0 ? 20.15 : -23.35;
      const ryC = fz > 0 ? 0 : PI;
      for (const dx of [-8.65, 0.0, 8.65]) {
        embPos.push([CX + dx, 28.60, zCentral, ryC]);
      }
      for (const sx of [-1, 1]) {
        embPos.push([CX + sx * 27.30, 28.60, CZ + fz * 19.85, ryC]);
        embPos.push([CX + sx * 30.80, 28.60, CZ + fz * 16.40, sx > 0 ? PI / 2 : -PI / 2]);
      }
    }
    const embInst = new T.InstancedMesh(embGeo, mats.stoneTrim, embPos.length);
    for (let i = 0; i < embPos.length; i++) {
      const [x, y, z, ry] = embPos[i];
      dummy.position.set(x, y, z);
      dummy.rotation.set(0, ry, 0);
      dummy.scale.set(1, 1, 1);
      dummy.updateMatrix();
      embInst.setMatrixAt(i, dummy.matrix);
    }
    embInst.instanceMatrix.needsUpdate = true;
    building.add(embInst);

    // (4) clWindowFrame x 166 (Classical pedimented square window surrounds on front, rear, & end elevations!)
    const winFrameGeo = window.clWindowFrame(T);
    const winPlacements = []; // [x, y, z, ry, scale]
    const winY = [11.5, 15.6, 19.8, 24.0, 28.1, 32.3, 36.3, 40.3, 44.8, 48.6];
    for (const fz of [1, -1]) {
      const zW = fz > 0 ? 22.20 : -25.40;
      const ry = fz > 0 ? 0 : PI;
      for (let r = 0; r < winY.length; r++) {
        const y = winY[r];
        const cols = r === 7
          ? [-19.55, -15.25, -10.95, -6.65, 6.65, 10.95, 15.25, 19.55]
          : r >= 8
          ? [-19.55, -15.25, -10.95, 10.95, 15.25, 19.55]
          : (fz < 0 && (r === 1 || r === 2))
          ? [-19.55, -15.25, -9.2, -4.6, 0, 4.6, 9.2, 15.25, 19.55]
          : [-19.55, -15.25, 15.25, 19.55];
        for (const dx of cols) {
          winPlacements.push([CX + dx, y, zW, ry, 1.0]);
        }
      }
      // Corner glass wing 11/F attic windows (2 square classical windows per corner wing)
      const zAttic = CZ + fz * 22.20;
      for (const sx of [-1, 1]) {
        for (const dx of [25.25, 29.85]) {
          winPlacements.push([CX + sx * dx, 47.75, zAttic, ry, 0.92]);
        }
        // Paired tiny square accent windows on outer flank piers (verified in ext_front_02.jpg!)
        for (const dx of [34.45, 36.35]) {
          winPlacements.push([CX + sx * dx, 46.15, CZ + fz * 13.85, ry, 0.48]);
        }
      }
    }
    // Side (±X) end-wing classical windows
    for (const sx of [-1, 1]) {
      const xSide = CX + sx * 40.20;
      const ry = sx > 0 ? PI / 2 : -PI / 2;
      for (let r = 0; r < winY.length; r++) {
        const y = winY[r];
        for (const dz of [-8.8, 8.8]) {
          winPlacements.push([xSide, y, CZ + dz, ry, 0.85]);
        }
      }
      const xWingSide = CX + sx * 33.00;
      for (const sz of [-1, 1]) {
        winPlacements.push([xWingSide, 47.75, CZ + sz * 18.0, ry, 0.92]);
      }
    }
    const wfInst = new T.InstancedMesh(winFrameGeo, mats.stoneTrim, winPlacements.length);
    for (let i = 0; i < winPlacements.length; i++) {
      const [x, y, z, ry, sc] = winPlacements[i];
      dummy.position.set(x, y, z);
      dummy.rotation.set(0, ry, 0);
      dummy.scale.set(sc, sc, sc);
      dummy.updateMatrix();
      wfInst.setMatrixAt(i, dummy.matrix);
      const offZ = ry === 0 ? -0.02 : (Math.abs(ry - PI) < 0.1 ? 0.02 : 0);
      const offX = Math.abs(ry - PI / 2) < 0.1 ? -0.02 : (Math.abs(ry + PI / 2) < 0.1 ? 0.02 : 0);
      addInst("win_pane", unitBox, mats.glassWin, building, x + offX, y, z + offZ, 2.00 * sc, 2.00 * sc, 0.14, 0, ry, 0);
    }
    wfInst.instanceMatrix.needsUpdate = true;
    building.add(wfInst);

    // (5) clGlobeFountain x 1 (Front 1/F Plaza Circular Granite Basin + Inscribed Drum + Rotating World Globe!)
    const ftnX = CX, ftnY = Y_PODIUM + 0.04, ftnZ = 28.20;
    const ftnMesh = new T.Mesh(window.clGlobeFountain(T), mats.fountainGranite);
    ftnMesh.position.set(ftnX, ftnY, ftnZ);
    entrance.add(ftnMesh);

    const drumTex = hk.canvas(1024, 160, (c, w, h) => {
      c.fillStyle = "#efe9dc";
      c.fillRect(0, 0, w, h);
      c.strokeStyle = "rgba(180,170,152,0.28)";
      c.lineWidth = 2;
      for (let i = 0; i < 18; i++) {
        c.beginPath();
        c.moveTo(i * 60, 0);
        c.bezierCurveTo(i * 60 + 25, 55, i * 60 - 20, 110, i * 60 + 15, h);
        c.stroke();
      }
      c.fillStyle = "#4b4338";
      c.textAlign = "center";
      c.textBaseline = "middle";
      c.font = "bold 46px Georgia, serif";
      c.fillText("THE WORLD IS MY BOOK", w * 0.25, h * 0.52);
      c.font = "bold 48px 'AR PL UKai TW', 'Noto Serif CJK TC', serif";
      c.fillText("天行健  君子以自強不息", w * 0.75, h * 0.52);
    });
    const drumMesh = new T.Mesh(new T.CylinderGeometry(1.25, 1.25, 0.72, 36), new T.MeshStandardMaterial({ map: drumTex, roughness: 0.42, metalness: 0.05 }));
    drumMesh.position.set(ftnX, ftnY + 1.66, ftnZ);
    drumMesh.rotation.y = -PI / 2;
    entrance.add(drumMesh);

    const globeTex = hk.canvas(512, 256, (c, w, h) => {
      c.fillStyle = "#1a1e22";
      c.fillRect(0, 0, w, h);
      c.fillStyle = "#c98b3e";
      const drawPoly = pts => {
        c.beginPath();
        pts.forEach(([u, v], idx) => idx ? c.lineTo(u * w, v * h) : c.moveTo(u * w, v * h));
        c.closePath();
        c.fill();
      };
      drawPoly([[0.12,0.18],[0.26,0.16],[0.31,0.34],[0.24,0.44],[0.18,0.42],[0.14,0.32]]);
      drawPoly([[0.25,0.48],[0.34,0.52],[0.36,0.68],[0.29,0.86],[0.25,0.72]]);
      drawPoly([[0.46,0.18],[0.82,0.15],[0.88,0.34],[0.76,0.48],[0.64,0.44],[0.54,0.38],[0.45,0.32]]);
      drawPoly([[0.45,0.38],[0.57,0.38],[0.61,0.56],[0.55,0.78],[0.49,0.76],[0.44,0.54]]);
      drawPoly([[0.77,0.62],[0.88,0.62],[0.89,0.76],[0.78,0.75]]);
      drawPoly([[0.74,0.48],[0.83,0.51],[0.81,0.56],[0.73,0.53]]);
      c.strokeStyle = "rgba(218,176,110,0.22)";
      c.lineWidth = 1;
      for (let i = 1; i < 6; i++) { c.beginPath(); c.moveTo(0, h * i / 6); c.lineTo(w, h * i / 6); c.stroke(); }
      for (let i = 0; i < 12; i++) { c.beginPath(); c.moveTo(w * i / 12, 0); c.lineTo(w * i / 12, h); c.stroke(); }
    });
    const globeMesh = new T.Mesh(new T.SphereGeometry(1.04, 32, 24), new T.MeshStandardMaterial({ map: globeTex, roughness: 0.16, metalness: 0.34 }));
    globeMesh.position.set(ftnX, ftnY + 3.06, ftnZ);
    globeMesh.rotation.y = 0.6;
    entrance.add(globeMesh);

    const poolWater = new T.Mesh(new T.CylinderGeometry(2.68, 2.68, 0.08, 36), mats.waterMat);
    poolWater.position.set(ftnX, ftnY + 0.86, ftnZ);
    entrance.add(poolWater);
    const foamMat = new T.MeshStandardMaterial({ color: 0xeaf6fa, roughness: 0.35, transparent: true, opacity: 0.72 });
    const jetGeo = new T.ConeGeometry(0.14, 1.15, 8);
    for (let i = 0; i < 18; i++) {
      const a = 2 * PI * i / 18;
      const hJ = 0.85 + (i % 3) * 0.24;
      addInst("f_jet", jetGeo, foamMat, entrance, ftnX + Math.cos(a) * 1.88, ftnY + 0.90 + hJ * 0.45, ftnZ + Math.sin(a) * 1.88, 0.85, hJ, 0.85);
    }
    const potMat = new T.MeshStandardMaterial({ color: 0x6f7572, roughness: 0.82 });
    const crotonMat = new T.MeshStandardMaterial({ color: 0x7c3e2c, roughness: 0.80 });
    for (let i = 0; i < 12; i++) {
      const a = 2 * PI * i / 12 + 0.25;
      const px = ftnX + Math.cos(a) * 3.85, pz = ftnZ + Math.sin(a) * 3.85;
      addInst("f_pot", cylGeo, potMat, entrance, px, ftnY + 0.22, pz, 0.24, 0.44, 0.24);
      addInst("f_croton", hk.spray(500 + i, 14), i % 2 ? mats.foliageMat : crotonMat, entrance, px, ftnY + 0.58, pz, 0.46, 0.38, 0.46);
    }

    // (6) clEntranceSignage x 1 (3D Beveled Bronze "香港中央圖書館 HONG KONG CENTRAL LIBRARY")
    const signMesh = new T.Mesh(window.clEntranceSignage(T), mats.bronze);
    signMesh.position.set(CX, Y_PODIUM + 4.42, 25.00);
    entrance.add(signMesh);

    // (7) clSproutSculpture x 1 ("《萌芽》" by Lai Chi-man on SW circular rotunda balcony)
    const sproutMesh = new T.Mesh(window.clSproutSculpture(T), mats.sproutMat);
    sproutMesh.position.set(27.0, Y_PODIUM + 0.12, 39.8);
    sproutMesh.rotation.y = 0.45;
    entrance.add(sproutMesh);

    // -------------------------------------------------------------------------
    // 2. CURTAIN-WALL MULLION GRIDS, HORIZONTAL BANDS & ARCHITECTURAL RELIEFS
    // -------------------------------------------------------------------------
    for (let dx = -12.0; dx <= 12.01; dx += 1.50) {
      addInst("mull", unitBox, mats.mullion, building, CX + dx, (Y_LOGGIA + 9.0) / 2, 21.78, 0.08, Y_LOGGIA - 9.0, 0.14);
    }
    for (const my of [9.6, 13.7, 18.0, 22.1]) {
      addInst("mull", unitBox, mats.mullion, building, CX, my, 21.80, 25.2, my === 13.7 || my === 18.0 ? 0.52 : 0.14, 0.18);
    }
    for (const fy of [13.7, 18.0]) {
      addInst("int_slab", unitBox, mats.interiorWall, building, CX, fy, 19.4, 24.6, 0.42, 3.2);
    }

    // Front & Rear Upper Arch Curtain Wall Mullions (7/F-9/F)
    for (const fz of [1, -1]) {
      const zM = fz > 0 ? 21.25 : -24.45;
      for (let dx = -12.0; dx <= 12.01; dx += 1.50) {
        const hM = Math.abs(dx) < 3.68 ? 5.15 + Math.sqrt(Math.max(0, 3.68 * 3.68 - dx * dx)) : 5.15;
        addInst("mull", unitBox, mats.mullion, building, CX + dx, Y_UPPER_GLASS + hM / 2, zM, 0.08, hM, 0.14);
      }
      for (const my of [35.0, 37.6]) {
        addInst("mull", unitBox, mats.mullion, building, CX, my, zM, 25.2, 0.16, 0.16);
      }
      addInst("mull", unitBox, mats.mullion, building, CX, 39.7, zM, 6.0, 0.10, 0.14);
      // 10/F-11/F Temple Portico rear glazed mullions
      const zP = fz > 0 ? 21.95 : -25.15;
      for (let dx = -7.2; dx <= 7.21; dx += 1.8) {
        addInst("mull", unitBox, mats.mullion, building, CX + dx, Y_TEMPLE + 4.0, zP, 0.09, 6.8, 0.14);
      }
      addInst("mull", unitBox, mats.mullion, building, CX, Y_TEMPLE + 4.0, zP, 16.0, 0.42, 0.16);
    }

    // Four Wraparound Corner Glass Wings Mullions + 5/F Sky-Terrace Greenery & Glass Balustrades
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const zFace = CZ + sz * 22.25;
        const xFace = CX + sx * 33.05;
        for (let k = 0; k <= 7; k++) {
          const mx = CX + sx * (22.3 + k * 1.50);
          addInst("mull", unitBox, mats.mullion, building, mx, (Y_LOGGIA + Y_PODIUM) / 2, zFace, 0.08, Y_LOGGIA - Y_PODIUM, 0.12);
          addInst("mull", unitBox, mats.mullion, building, mx, 38.48, zFace, 0.08, 12.05, 0.12);
        }
        for (let k = 0; k <= 5; k++) {
          const mz = CZ + sz * (14.2 + k * 1.55);
          addInst("mull", unitBox, mats.mullion, building, xFace, (Y_LOGGIA + Y_PODIUM) / 2, mz, 0.12, Y_LOGGIA - Y_PODIUM, 0.08);
          addInst("mull", unitBox, mats.mullion, building, xFace, 38.48, mz, 0.12, 12.05, 0.08);
        }
        addInst("glass_rail", unitBox, mats.lobbyGlass, building, CX + sx * 27.5, Y_LOGGIA + 0.62, CZ + sz * 21.95, 10.6, 1.12, 0.06);
        addInst("glass_rail", unitBox, mats.lobbyGlass, building, CX + sx * 32.75, Y_LOGGIA + 0.62, CZ + sz * 18.0, 0.06, 1.12, 8.0);
        for (let p = 0; p < 4; p++) {
          addInst("sky_bush", hk.spray(900 + (sx > 0 ? 20 : 0) + (sz > 0 ? 10 : 0) + p, 18), mats.foliageMat, building,
            CX + sx * (23.8 + p * 2.2), Y_LOGGIA + 0.82, CZ + sz * 21.0, 1.15, 0.90, 1.0);
        }
        const cColX = CX + sx * 31.60, cColZ = CZ + sz * 20.80;
        for (let ry = Y_LOGGIA + 1.0; ry < Y_UPPER_GLASS - 0.5; ry += 1.32) {
          addInst("col_band", cylGeo, mats.stoneDark, building, cColX, ry, cColZ, 0.725, 0.075, 0.725);
        }
        // Vertical column of 10 small embossed square geometric plaques on outer flank corner pier
        for (let fl = 0; fl < 10; fl++) {
          const py = 10.0 + fl * 3.88;
          addInst("sm_plaque", unitBox, mats.stoneTrim, building, CX + sx * 37.2, py, CZ + sz * 13.38, 0.92, 0.92, 0.16);
          addInst("sm_plaque_in", unitBox, mats.stoneDark, building, CX + sx * 37.2, py, CZ + sz * 13.47, 0.52, 0.52, 0.05);
        }
        for (let fl = 0; fl < 10; fl++) {
          addInst("slot_ring", cylGeo, mats.mullion, building, CX + sx * 36.25, 9.2 + fl * 3.88, CZ + sz * 13.70, 1.39, 0.13, 1.39);
        }
      }
    }

    // 5/F Central Open Sky-Loggia Glass Balustrade, Planter Greenery & Warm Interior Ceiling Downlights
    for (const fz of [1, -1]) {
      const zEdge = fz > 0 ? 21.95 : -25.15;
      addInst("glass_rail", unitBox, mats.lobbyGlass, building, CX, Y_LOGGIA + 0.62, zEdge, 24.8, 1.12, 0.06);
      addInst("rail_cap", unitBox, mats.stainless, building, CX, Y_LOGGIA + 1.20, zEdge, 24.8, 0.07, 0.10);
      for (const dx of [-10.0, -7.2, -1.8, 1.8, 7.2, 10.0]) {
        addInst("sky_bush", hk.spray(720 + Math.round(dx * 5) + fz * 9, 18), mats.foliageMat, building,
          CX + dx, Y_LOGGIA + 0.78, zEdge - fz * 0.85, 1.05, 0.85, 0.90);
      }
      for (const dx of [-9.0, -5.5, -2.0, 2.0, 5.5, 9.0]) {
        addInst("downlight", cylGeo, mats.interiorGlow, building, CX + dx, Y_UPPER_GLASS - 0.10, zEdge - fz * 2.8, 0.28, 0.06, 0.28);
      }
    }

    // -------------------------------------------------------------------------
    // 3. 1/F ENTRANCE LOBBY, WALL SCONCES, PAIRED DOORWAYS, FLAGPOLES & GRAND PLAZA
    // -------------------------------------------------------------------------
    const sconceGeo = new T.ConeGeometry(0.24, 0.44, 4);
    for (const dx of [-8.25, -3.55, 3.55, 8.25]) {
      const colX = CX + dx;
      for (const ry of [Y_PODIUM + 1.15, Y_PODIUM + 2.45, Y_PODIUM + 3.70]) {
        addInst("col_band", cylGeo, mats.stoneDark, entrance, colX, ry, 24.15, 0.575, 0.06, 0.575);
      }
      addInst("sconce", sconceGeo, mats.bronze, entrance, colX, Y_PODIUM + 3.15, 24.78, 1, -1, 1);
      addInst("sconce_glow", cylGeo, mats.interiorGlow, entrance, colX, Y_PODIUM + 3.36, 24.78, 0.16, 0.08, 0.16);
    }
    addInst("door_frame", unitBox, mats.bronze, entrance, CX, Y_PODIUM + 2.75, 19.72, 11.4, 0.28, 0.26);
    for (const dx of [-5.6, -2.8, 0, 2.8, 5.6]) {
      addInst("door_frame", unitBox, mats.bronze, entrance, CX + dx, Y_PODIUM + 1.38, 19.72, 0.16, 2.75, 0.22);
    }
    for (let dx = -8.5; dx <= 8.51; dx += 2.12) {
      for (const dz of [20.6, 22.8]) {
        addInst("downlight", cylGeo, mats.interiorGlow, entrance, CX + dx, Y_PODIUM + 4.00, dz, 0.22, 0.05, 0.22);
      }
    }
    for (const sx of [-1, 1]) {
      for (const dx of [15.25, 19.55]) {
        const px = CX + sx * dx;
        addInst("portal_top", unitBox, mats.stoneTrim, entrance, px, Y_PODIUM + 3.35, 22.42, 3.3, 0.40, 0.48);
        addInst("portal_jamb", unitBox, mats.stoneTrim, entrance, px - 1.38, Y_PODIUM + 1.62, 22.34, 0.32, 3.24, 0.30);
        addInst("portal_jamb", unitBox, mats.stoneTrim, entrance, px + 1.38, Y_PODIUM + 1.62, 22.34, 0.32, 3.24, 0.30);
        addInst("portal_void", unitBox, mats.glassDark, entrance, px, Y_PODIUM + 1.58, 22.14, 2.46, 3.16, 0.22);
      }
    }

    // Two White Flagpoles with graceful downward-draped PRC & HKSAR flags (verified in 04.jpg & ext_front_05.jpg!)
    const prcTex = hk.canvas(192, 128, (c, w, h) => {
      c.fillStyle = "#cc221e"; c.fillRect(0, 0, w, h);
      c.fillStyle = "#f4ce36";
      c.beginPath(); c.arc(36, 36, 14, 0, PI * 2); c.fill();
      for (const [x, y] of [[60,18],[68,32],[66,48],[56,58]]) { c.beginPath(); c.arc(x, y, 4.8, 0, PI * 2); c.fill(); }
    });
    const hkTex = hk.canvas(192, 128, (c, w, h) => {
      c.fillStyle = "#c81e2b"; c.fillRect(0, 0, w, h);
      c.fillStyle = "#f4f4f0";
      for (let i = 0; i < 5; i++) {
        const a = (i / 5) * PI * 2 - PI / 2;
        c.beginPath(); c.ellipse(w / 2 + Math.cos(a) * 18, h / 2 + Math.sin(a) * 18, 13, 7, a, 0, PI * 2); c.fill();
      }
    });
    const poleMat = new T.MeshStandardMaterial({ color: 0xe6e8e8, roughness: 0.32, metalness: 0.48 });
    const flagGeo = new T.PlaneGeometry(1.75, 1.32, 6, 4);
    const fp = flagGeo.attributes.position;
    for (let i = 0; i < fp.count; i++) {
      const u = (fp.getX(i) + 0.875) / 1.75; // 0 at pole -> 1 at fly tip
      // Natural gentle breeze drape (droops slightly downward at outer edge, soft S-ripple in Z)
      fp.setY(i, fp.getY(i) - u * u * 0.58);
      fp.setZ(i, Math.sin(u * 4.2) * 0.14 * u);
    }
    flagGeo.computeVertexNormals();
    for (const [fx, tex, hPole] of [[CX - 2.35, prcTex, 13.4], [CX + 2.35, hkTex, 12.2]]) {
      addInst("flag_base", cylGeo, mats.stoneTrim, entrance, fx, Y_PODIUM + 0.25, 34.8, 0.24, 0.44, 0.24);
      addInst("flagpole", cylGeo, poleMat, entrance, fx, Y_PODIUM + hPole / 2, 34.8, 0.08, hPole, 0.08);
      addInst("flag_finial", new T.SphereGeometry(0.13, 10, 8), mats.stainless, entrance, fx, Y_PODIUM + hPole + 0.1, 34.8);
      const fm = new T.Mesh(flagGeo, new T.MeshStandardMaterial({ map: tex, side: T.DoubleSide, roughness: 0.72 }));
      fm.position.set(fx + 0.90, Y_PODIUM + hPole - 0.78, 34.8);
      entrance.add(fm);
    }

    // Curved & Straight Glass Balustrades on 1/F Plaza, SW Rotunda, SW Walkway, NE Footbridge, & Rear Terrace
    const balcRail = new T.Mesh(new T.CylinderGeometry(7.32, 7.32, 1.12, 28, 1, true, -PI / 2, PI), mats.lobbyGlass);
    balcRail.position.set(CX, Y_PODIUM + 0.62, 34.4);
    entrance.add(balcRail);
    const balcCap = new T.Mesh(new T.TorusGeometry(7.32, 0.055, 8, 28, PI), mats.stainless);
    balcCap.rotation.x = PI / 2;
    balcCap.position.set(CX, Y_PODIUM + 1.20, 34.4);
    entrance.add(balcCap);

    const rotRail = new T.Mesh(new T.CylinderGeometry(3.96, 3.96, 1.10, 24, 1, true, -PI * 0.8, PI * 1.65), mats.lobbyGlass);
    rotRail.position.set(27.0, Y_PODIUM + 0.65, 39.8);
    entrance.add(rotRail);
    const rotCap = new T.Mesh(new T.TorusGeometry(3.96, 0.05, 8, 24), mats.stainless);
    rotCap.rotation.x = PI / 2;
    rotCap.position.set(27.0, Y_PODIUM + 1.20, 39.8);
    entrance.add(rotCap);
    for (let i = 0; i < 10; i++) {
      const a = -0.3 + i * 0.42;
      addInst("rivet", cylGeo, mats.stoneDark, entrance, 27.0 + Math.cos(a) * 4.08, Y_PODIUM - 0.12, 39.8 + Math.sin(a) * 4.08, 0.14, 0.08, 0.14, PI / 2, 0, a - PI / 2);
    }

    for (const [rx, rz, rw, rd] of [
      [CX - 10.6, 35.45, 7.6, 0.06], [CX + 10.6, 35.45, 7.6, 0.06], [CX - 26.5, 35.45, 8.2, 0.06],
      [CX, -34.45, 64.0, 0.06],
      [36.2, 16.5, 10.2, 0.06], [36.2, 22.5, 10.2, 0.06], // SW walkway glass rails
      [-36.55, 33.4, 0.06, 41.2], [-31.85, 33.4, 0.06, 41.2] // NE footbridge glass rails
    ]) {
      addInst("glass_rail", unitBox, mats.lobbyGlass, entrance, rx, Y_PODIUM + 0.60, rz, rw, 1.10, rd);
      addInst("rail_cap", unitBox, mats.stainless, entrance, rx, Y_PODIUM + 1.18, rz, rw + 0.03, 0.06, rd + 0.03);
    }

    // Lush Green Low Hedges seated flush inside solid sandstone planter curbs flanking the stairs & waterfall (verified in ext_2017_796.jpg & ext_moreton_01.jpg!)
    const hedgeMat = new T.MeshStandardMaterial({ color: 0x385e2c, roughness: 0.88 });
    for (const side of [-1, 1]) {
      // Upper 1/F terrace planter bed & hedge (seated solidly on 1/F deck)
      addInst("planter_curb", unitBox, mats.stone, entrance, CX + side * 11.2, Y_PODIUM + 0.22, 34.4, 6.4, 0.44, 1.35);
      addInst("hedge", unitBox, hedgeMat, entrance, CX + side * 11.2, Y_PODIUM + 0.62, 34.4, 6.0, 0.46, 1.05);
      // Solid stepped sandstone planter walls & flush hedges tucked neatly beside the 3 waterfall tiers (zero overhang!)
      for (let st = 0; st < 3; st++) {
        const yBase = 0.62 + st * 1.10;
        const wz = 40.8 - st * 1.65;
        addInst("planter_curb", unitBox, mats.stoneWarm, entrance, CX + side * 9.2, yBase / 2, wz + 0.92, 6.0 - st * 0.4, yBase, 0.85);
        addInst("hedge", unitBox, hedgeMat, entrance, CX + side * 9.2, yBase + 0.22, wz + 0.92, 5.6 - st * 0.4, 0.46, 0.66);
      }
      // Ground-level stepped planter curbs & low hedges on outer flanks of stairs
      addInst("planter_curb", unitBox, mats.stone, entrance, CX + side * 24.4, 0.24, 47.0, 2.4, 0.48, 9.0);
      addInst("hedge", unitBox, hedgeMat, entrance, CX + side * 24.4, 0.68, 47.0, 2.0, 0.48, 8.6);
    }

    // Stainless Steel Handrails & Cheek Medallions on Both Grand Front Staircases
    const stairAng = Math.atan2(Y_PODIUM, 17.2);
    const stairLen = Math.hypot(Y_PODIUM, 17.2);
    for (const side of [-1, 1]) {
      const sx = CX + side * 17.75;
      for (const hx of [-4.9, 0.0, 4.9]) {
        addInst("handrail", unitBox, mats.stainless, entrance, sx + hx, Y_PODIUM / 2 + 0.90, 44.2, 0.07, 0.07, stairLen, stairAng, 0, 0);
        for (let p = 0; p < 5; p++) {
          const t = p / 4;
          addInst("handrail_post", cylGeo, mats.stainless, entrance, sx + hx, t * Y_PODIUM + 0.44, 52.4 - t * 16.6, 0.035, 0.90, 0.035);
        }
      }
      for (const cs of [-1, 1]) {
        for (let m = 0; m < 4; m++) {
          addInst("cheek_med", cylGeo, mats.stainless, entrance, sx + cs * 5.78, 1.05 + m * 1.05, 49.5 - m * 3.8, 0.22, 0.06, 0.22, 0, 0, PI / 2);
        }
      }
    }

    // Covered Outdoor Escalators on NE side of Front Plaza (x=-29.0, z=36..51)
    addInst("esc_side", unitBox, mats.stainless, entrance, -30.2, Y_PODIUM / 2 + 0.38, 43.8, 0.22, 1.22, stairLen, stairAng, 0, 0);
    addInst("esc_side", unitBox, mats.stainless, entrance, -27.8, Y_PODIUM / 2 + 0.38, 43.8, 0.22, 1.22, stairLen, stairAng, 0, 0);
    addInst("esc_tread", unitBox, mats.mullion, entrance, -29.0, Y_PODIUM / 2 + 0.05, 43.8, 2.2, 0.52, stairLen, stairAng, 0, 0);
    addInst("esc_roof", unitBox, mats.lobbyGlass, entrance, -29.0, Y_PODIUM / 2 + 3.05, 43.8, 3.6, 0.14, stairLen + 1.2, stairAng, 0, 0);
    for (let k = 0; k < 4; k++) {
      const t = k / 3;
      addInst("esc_post", cylGeo, mats.stainless, entrance, -29.0, t * Y_PODIUM + 1.58, 51.0 - t * 14.5, 0.12, 3.0, 0.12);
    }

    // Tree-Motif Painted Pier Panel on NE Causeway Rd Footbridge Pier (verified in ext_night_02.jpg!)
    const treePierTex = hk.canvas(128, 256, (c, w, h) => {
      c.fillStyle = "#c9b38f"; c.fillRect(0, 0, w, h);
      c.strokeStyle = "#3f3327"; c.lineWidth = 6; c.lineCap = "round";
      c.beginPath(); c.moveTo(64, 248); c.lineTo(64, 72); c.stroke();
      for (const [x1, y1, x2, y2] of [[64,110,20,52],[64,92,108,46],[64,74,36,24],[64,74,94,22]]) {
        c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.stroke();
      }
      c.fillStyle = "#4d3d2c";
      for (let i = 0; i < 28; i++) {
        c.beginPath(); c.arc(14 + (i * 37) % 100, 14 + (i * 23) % 58, 4.5, 0, PI * 2); c.fill();
      }
    });
    const pierArt = new T.Mesh(new T.PlaneGeometry(1.32, Y_PODIUM - 0.65), new T.MeshStandardMaterial({ map: treePierTex, roughness: 0.82 }));
    pierArt.position.set(-34.2, (Y_PODIUM - 0.65) / 2, 53.00);
    building.add(pierArt);

    // Dual-Head Plaza Floodlights, Conical Glass Streetlamps, & Verified Bronze Wayfinding Signpost
    for (const fx of [CX - 9.2, CX + 9.2]) {
      addInst("lamp_pole", cylGeo, mats.mullion, entrance, fx, Y_PODIUM + 2.05, 34.4, 0.08, 4.1, 0.08);
      addInst("lamp_bar", unitBox, mats.mullion, entrance, fx, Y_PODIUM + 4.0, 34.4, 1.15, 0.10, 0.12);
      addInst("lamp_head", unitBox, mats.bronze, entrance, fx - 0.36, Y_PODIUM + 4.18, 34.4, 0.36, 0.24, 0.24);
      addInst("lamp_head", unitBox, mats.bronze, entrance, fx + 0.36, Y_PODIUM + 4.18, 34.4, 0.36, 0.24, 0.24);
    }
    const coneLamp = new T.ConeGeometry(0.42, 0.72, 10);
    for (const [lx, ly, lz] of [[-26.5, 0, 53.2], [-10.5, 0, 52.8], [6.8, 0, 52.8], [23.8, 0, 53.2], [32.5, 0, 44.5], [-24.0, Y_PODIUM, 31.2], [20.5, Y_PODIUM, 31.2]]) {
      addInst("lamp_pole", cylGeo, mats.mullion, entrance, lx, ly + 1.85, lz, 0.075, 3.7, 0.075);
      addInst("cone_lamp", coneLamp, mats.lobbyGlass, entrance, lx, ly + 3.95, lz, 1, -1, 1);
      addInst("cone_cap", cylGeo, mats.mullion, entrance, lx, ly + 4.35, lz, 0.50, 0.06, 0.50);
    }
    const dirTex = hk.canvas(512, 128, (c, w, h) => {
      c.fillStyle = "#4b382c"; c.fillRect(0, 0, w, h);
      c.fillStyle = "#f2ebe0"; c.font = "bold 36px sans-serif"; c.textAlign = "left"; c.textBaseline = "middle";
      c.fillText("←  圖書館  Library", 28, 38);
      c.fillText("←  展覽館  Exhibition Gallery", 28, 92);
    });
    const dirPost = new T.Mesh(cylGeo, mats.mullion);
    dirPost.scale.set(0.08, 3.2, 0.08);
    dirPost.position.set(-24.2, 1.6, 51.0);
    entrance.add(dirPost);
    const dirBoard = new T.Mesh(new T.BoxGeometry(1.75, 0.52, 0.08), new T.MeshStandardMaterial({ map: dirTex, roughness: 0.45 }));
    dirBoard.position.set(-24.2, 2.75, 51.0);
    entrance.add(dirBoard);

    // -------------------------------------------------------------------------
    // 4. SUNKEN ROOF COURTYARD, WHITE PERIMETER PERGOLA, 16 SKYLIGHTS, PENTHOUSE & AHU WELL (plan_ortho.png!)
    // -------------------------------------------------------------------------
    // Recessed dark-slate waterproof roof floor sitting cleanly on top of Y_ROOF_DECK (50.50 m)!
    addInst("roof_deck", unitBox, mats.roofDark, roof, CX, Y_ROOF_DECK + 0.08, CZ, 58.0, 0.16, 36.0);
    // White/cream architectural louvered roof pergola along front & rear roof edges (y = 52.3..53.1 m!)
    for (const fz of [1, -1]) {
      const zP = fz > 0 ? 18.2 : -21.4;
      addInst("perg", unitBox, mats.pergolaMat, roof, CX, Y_MAIN_TOP + 0.45, zP - 2.0, 44.0, 0.34, 0.34);
      addInst("perg", unitBox, mats.pergolaMat, roof, CX, Y_MAIN_TOP + 0.45, zP + 2.0, 44.0, 0.34, 0.34);
      for (let i = -9; i <= 9; i++) {
        addInst("perg", unitBox, mats.pergolaMat, roof, CX + i * 2.25, Y_MAIN_TOP + 0.62, zP, 0.28, 0.40, 4.5);
      }
      // 16 Pyramidal End-Wing Skylight Lanterns (4 front + 4 rear on each outer wing setback!)
      const pyrGeo = new T.ConeGeometry(0.92, 0.76, 4);
      for (const sx of [-1, 1]) {
        const zSk = CZ + fz * 13.8;
        for (let k = 0; k < 4; k++) {
          const xSk = CX + sx * (33.5 + k * 1.48);
          addInst("sky_base", unitBox, mats.stoneTrim, roof, xSk, Y_WING_TOP - 0.12, zSk, 1.32, 0.52, 1.32);
          addInst("sky_pyr", pyrGeo, mats.pergolaMat, roof, xSk, Y_WING_TOP + 0.48, zSk, 1, 1, 1, 0, PI / 4, 0);
        }
      }
    }
    // White-roofed SW & NE end-wing pavilions
    for (const sx of [-1, 1]) {
      addInst("wing_roof", unitBox, mats.roofLight, roof, CX + sx * 36.8, 50.25, CZ, 7.6, 0.55, 21.8);
      if (sx > 0) {
        addInst("wing_well", unitBox, mats.glassDark, roof, CX + 35.8, 50.58, CZ - 1.2, 4.2, 0.14, 7.2);
      }
    }
    // Raised NE-center rectangular lift/stair penthouse with 4 square dark skylights (plan_ortho.png!)
    addInst("pent", unitBox, mats.roofLight, roof, CX - 13.5, Y_ROOF_DECK + 2.25, CZ - 2.0, 14.5, 4.3, 12.2);
    for (const dx of [-1.4, 1.4]) {
      for (const dz of [-1.4, 1.4]) {
        addInst("pent_sky", unitBox, mats.glassDark, roof, CX - 13.5 + dx, Y_ROOF_DECK + 4.46, CZ - 2.0 + dz, 2.0, 0.14, 2.0);
      }
    }
    // SW-rear square stair/mechanical corner penthouse
    addInst("pent", unitBox, mats.roofLight, roof, CX + 25.2, Y_ROOF_DECK + 2.0, CZ - 14.5, 9.2, 3.8, 9.0);
    // Front-center Lush Green Landscaped Roof Courtyard Garden & Atrium Skylight Court (now 100% VISIBLE inside the sunken roof!)
    addInst("roof_garden", unitBox, mats.foliageMat, roof, CX - 2.5, Y_ROOF_DECK + 0.25, CZ + 7.2, 23.0, 0.22, 9.5);
    addInst("roof_walk", unitBox, mats.roofLight, roof, CX - 2.5, Y_ROOF_DECK + 0.22, CZ + 1.8, 25.0, 0.18, 1.8);
    for (let i = 0; i < 12; i++) {
      addInst("roof_shrub", hk.spray(1200 + i, 22), mats.foliageMat, roof,
        CX - 12.4 + i * 2.15, Y_ROOF_DECK + 1.15, CZ + 7.2 + (i % 2 ? 2.1 : -1.8), 1.65, 1.35, 1.65);
    }
    // Neatly arrayed white-slatted AHU / Chiller Cooling Plant Racks inside SW-center mechanical court
    for (let row = 0; row < 4; row++) {
      const rx = CX + 2.5 + row * 4.8;
      for (let col = 0; col < 5; col++) {
        addInst("ahu", unitBox, mats.pergolaMat, roof, rx, Y_ROOF_DECK + 1.15, CZ - 8.5 + col * 2.5, 2.6, 2.1, 1.85);
        addInst("ahu_fan", cylGeo, mats.mullion, roof, rx, Y_ROOF_DECK + 2.24, CZ - 8.5 + col * 2.5, 0.72, 0.08, 0.72);
      }
    }
    for (let col = 0; col < 6; col++) {
      addInst("ahu", unitBox, mats.pergolaMat, roof, CX - 19.5 + col * 3.1, Y_ROOF_DECK + 1.15, CZ - 11.2, 2.4, 2.0, 2.2);
    }

    // -------------------------------------------------------------------------
    // 5. FULLER MATURE BOTANICAL PLAZA TREES (framing entrance without obstructing signage!)
    // -------------------------------------------------------------------------
    const barkMat = new T.MeshStandardMaterial({ color: 0x4b3f34, roughness: 0.92 });
    const leafDark = new T.MeshStandardMaterial({ color: 0x375c2d, roughness: 0.84, vertexColors: true });
    const leafMid = new T.MeshStandardMaterial({ color: 0x4c783c, roughness: 0.82, vertexColors: true });
    const treeData = [
      [-28.5, 0, 52.8, 5.4, 4.2],
      [25.5, 0, 52.2, 5.8, 4.5],
      [34.5, 0, 46.5, 6.4, 4.8],
      [37.2, 0, 34.0, 6.0, 4.4],
      [CX - 11.6, Y_PODIUM, 28.4, 3.8, 2.45],
      [CX + 11.6, Y_PODIUM, 28.4, 3.8, 2.45],
      [CX - 18.0, Y_PODIUM, -31.0, 4.0, 2.6],
      [CX - 6.0, Y_PODIUM, -31.0, 3.8, 2.5],
      [CX + 6.0, Y_PODIUM, -31.0, 3.8, 2.5],
      [CX + 18.0, Y_PODIUM, -31.0, 4.0, 2.6],
    ];
    treeData.forEach(([tx, ty, tz, th, tr], idx) => {
      addInst("trunk", cylGeo, barkMat, ground, tx, ty + th * 0.34, tz, 0.19 + tr * 0.04, th * 0.68, 0.19 + tr * 0.04);
      for (let b = 0; b < 3; b++) {
        const ba = (b / 3) * PI * 2 + idx * 0.7;
        addInst("bough", cylGeo, barkMat, ground, tx + Math.cos(ba) * tr * 0.24, ty + th * 0.66, tz + Math.sin(ba) * tr * 0.24,
          0.11, th * 0.42, 0.11, Math.sin(ba) * 0.42, 0, -Math.cos(ba) * 0.42);
      }
      const spr = hk.spray(3100 + idx * 17, 42);
      for (let c = 0; c < 6; c++) {
        const ca = (c / 5) * PI * 2 + idx;
        const off = c === 0 ? 0 : tr * 0.36;
        addInst(c % 2 ? "leaf_d" : "leaf_m", spr, c % 2 ? leafDark : leafMid, ground,
          tx + Math.cos(ca) * off, ty + th * (c === 0 ? 0.96 : 0.76 + (c % 2) * 0.08), tz + Math.sin(ca) * off,
          tr * (c === 0 ? 0.84 : 0.66), tr * 0.52, tr * (c === 0 ? 0.84 : 0.66), 0, ca, 0);
      }
      hk.contact(ground, tx, ty + 0.06, tz, tr * 1.9, tr * 1.9, 0.32);
    });

    hk.contact(entrance, ftnX, ftnY + 0.05, ftnZ, 8.2, 8.2, 0.38);
    for (const dx of [-8.25, -3.55, 3.55, 8.25]) {
      hk.contact(entrance, CX + dx, Y_PODIUM + 0.09, 24.15, 2.0, 2.0, 0.32);
    }

    flushInst();

    // -------------------------------------------------------------------------
    // 6. BALANCED WARM CIVIC NIGHT LIGHTING (no blown-out sandstone washout!)
    // -------------------------------------------------------------------------
    const nightWarm = new T.MeshBasicMaterial({ color: 0xffd588, transparent: true, opacity: 0.64 });
    const nightCool = new T.MeshBasicMaterial({ color: 0xcbe8ff, transparent: true, opacity: 0.46 });
    const nightFountain = new T.MeshBasicMaterial({ color: 0xffc66e, transparent: true, opacity: 0.74 });
    const addGlow = (w, h, d, x, y, z, mat) => {
      const m = new T.Mesh(unitBox, mat);
      m.scale.set(w, h, d);
      m.position.set(x, y, z);
      nightGroup.add(m);
    };
    // 1/F lobby & G/F Exhibition Gallery warm glow
    addGlow(23.5, 3.6, 0.14, CX, Y_PODIUM + 1.95, 19.80, nightWarm);
    addGlow(17.5, 3.4, 0.14, CX, 1.85, 32.95, nightWarm);
    // 2/F-4/F central reading halls
    for (const fy of [11.5, 15.7, 19.9]) {
      addGlow(23.8, 2.4, 0.12, CX, fy, 21.82, fy === 15.7 ? nightCool : nightWarm);
    }
    // 7/F-8/F upper arch reading halls & Temple Portico glow
    addGlow(23.6, 4.1, 0.12, CX, 35.15, 21.30, nightWarm);
    addGlow(14.8, 5.4, 0.12, CX, Y_TEMPLE + 4.0, 22.02, nightWarm);
    // Corner glass wing warm/cool reading hall strips
    for (const sx of [-1, 1]) {
      for (const fy of [11.5, 15.7, 19.9, 34.8, 38.6, 42.2]) {
        addGlow(9.8, 1.8, 0.10, CX + sx * 27.5, fy, 20.68, fy > 34 ? nightCool : nightWarm);
      }
    }
    // Curated lit individual classical library windows on front masonry piers (natural lived-in pattern!)
    const litRng = hk.rng(2001);
    for (const [x, y, z, ry, sc] of winPlacements) {
      if (ry === 0 && sc > 0.8 && litRng() < 0.42) {
        addGlow(1.92 * sc, 1.92 * sc, 0.08, x, y, z + 0.05, litRng() < 0.72 ? nightWarm : nightCool);
      }
    }
    const fGlow = new T.Mesh(new T.CylinderGeometry(2.4, 2.4, 0.08, 28), nightFountain);
    fGlow.position.set(ftnX, ftnY + 0.91, ftnZ);
    nightGroup.add(fGlow);

    // Restrained, balanced warm architectural PointLights (zero sandstone highlight clipping!)
    const mkPt = (col, power, dist, x, y, z) => {
      const l = new T.PointLight(col, power, dist, 1.85);
      l.position.set(x, y, z);
      nightGroup.add(l);
    };
    mkPt(0xffbf70, 115, 38, CX, 9.5, 29.0);   // Entrance signage & globe fountain warm wash
    mkPt(0xffc97e, 125, 44, CX, 28.0, 25.5);  // 5/F-6/F Sky-Loggia & 3 emblem blocks wash
    mkPt(0xffd28c, 155, 50, CX, 46.5, 27.0);  // Gateway Arch & 6-column Temple Pediment uplight
    mkPt(0xffbb68, 75, 28, CX, 3.6, 39.5);    // G/F Exhibition Gallery & waterfall cascade

    return {
      setNight: isNight => {
        mats.interiorGlow.emissiveIntensity = isNight ? 1.25 : 0.55;
      }
    };
  };
})();
