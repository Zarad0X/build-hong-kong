(() => {
  const T = window.THREE;
  const PI = Math.PI;

  // Hong Kong Central Library (香港中央圖書館, 66 Causeway Road, Causeway Bay, 2001).
  // Origin: OSM building way/856995407 centroid [114.1896418, 22.27991], heading 143.78 deg (+Z faces Causeway Rd / Victoria Park).
  // Plan calibrated to HK LandsD Z19 topo & Z20 orthophoto (CX=-1.80, CZ=-1.60); vertical heights calibrated pixel-for-pixel to
  // File:Hong_Kong_Central_Library_2008.jpg and File:Hong_Kong_(2017)_-_1,072.jpg (main parapet 52.2 m, pediment apex 56.8 m).
  window.buildCentralLibrary = detail => {
    const far = detail === "map";
    const root = new T.Group();
    root.name = "central-library";
    const hk = window.makeHKFinishes(root, detail);

    const ground = new T.Group();
    ground.name = "central-library_ground";
    const building = new T.Group();
    building.name = "central-library_building";
    const entrance = new T.Group();
    entrance.name = "central-library_entrance";
    const roof = new T.Group();
    roof.name = "central-library_roof";
    const nightGroup = new T.Group();
    nightGroup.name = "central-library_night";
    nightGroup.visible = false;
    root.add(ground, building, entrance, roof, nightGroup);

    const CX = -1.80;
    const CZ = -1.60;
    const Y_PODIUM = 4.90;
    const Y_LOGGIA = 22.40;
    const Y_UPPER_GLASS = 32.45;
    const Y_ARCH_SPRING = 37.60;
    const Y_TEMPLE = 43.20;
    const Y_WING_TOP = 51.00;
    const Y_MAIN_TOP = 52.20;

    // Materials (calibrated directly to 02.jpg, 19.jpg, ext_front_02.jpg, ext_rear_01.jpg, ext_2017_1072.jpg)
    const stone = new T.MeshStandardMaterial({ color: 0xd5b98f, roughness: 0.78, metalness: 0.03 });
    const stoneTrim = new T.MeshStandardMaterial({ color: 0xdfcaa4, roughness: 0.72, metalness: 0.04 });
    const stoneWarm = new T.MeshStandardMaterial({ color: 0xc5a67b, roughness: 0.80, metalness: 0.03 });
    const stoneDark = new T.MeshStandardMaterial({ color: 0x8f7458, roughness: 0.82, metalness: 0.04 });
    const plinthGranite = new T.MeshStandardMaterial({ color: 0x6e4f40, roughness: 0.56, metalness: 0.08 });
    const stairGranite = new T.MeshStandardMaterial({ color: 0x673c36, roughness: 0.50, metalness: 0.06 });
    const fountainGranite = new T.MeshStandardMaterial({ color: 0x916840, roughness: 0.36, metalness: 0.12 });
    const glass = new T.MeshStandardMaterial({ color: 0x163945, roughness: 0.18, metalness: 0.22 });
    const glassWin = new T.MeshStandardMaterial({ color: 0x132c37, roughness: 0.22, metalness: 0.20 });
    const glassDark = new T.MeshStandardMaterial({ color: 0x0e2028, roughness: 0.24, metalness: 0.16 });
    const mullion = new T.MeshStandardMaterial({ color: 0x202d34, roughness: 0.48, metalness: 0.45 });
    const bronze = new T.MeshStandardMaterial({ color: 0x353736, roughness: 0.36, metalness: 0.68 });
    const stainless = new T.MeshStandardMaterial({ color: 0xbac4ca, roughness: 0.28, metalness: 0.78 });
    const roofLight = new T.MeshStandardMaterial({ color: 0xd7d0c3, roughness: 0.86, metalness: 0.02 });
    const roofDark = new T.MeshStandardMaterial({ color: 0x4c5454, roughness: 0.88, metalness: 0.04 });
    const pergolaMat = new T.MeshStandardMaterial({ color: 0xe6dfd0, roughness: 0.72, metalness: 0.06 });
    const pavingPlaza = new T.MeshStandardMaterial({ color: 0xc29c92, roughness: 0.86, metalness: 0.02 });
    const pavingStreet = new T.MeshStandardMaterial({ color: 0xa29c94, roughness: 0.90, metalness: 0.02 });
    const waterMat = new T.MeshStandardMaterial({ color: 0x38859a, roughness: 0.14, metalness: 0.12, transparent: true, opacity: 0.84 });
    const lobbyGlass = new T.MeshStandardMaterial({ color: 0x1e353e, roughness: 0.16, metalness: 0.20, transparent: true, opacity: 0.60 });
    const interiorWall = new T.MeshStandardMaterial({ color: 0xd6bd98, roughness: 0.78, metalness: 0.02 });
    const interiorGlow = new T.MeshStandardMaterial({ color: 0xf3dfb8, emissive: 0xffdf9e, emissiveIntensity: 0.55, roughness: 0.60 });
    const foliageMat = new T.MeshStandardMaterial({ color: 0x3e6432, roughness: 0.84, metalness: 0.0 });
    const sproutMat = new T.MeshStandardMaterial({ color: 0xc49587, roughness: 0.42, metalness: 0.08 });
    const soffitMat = new T.MeshStandardMaterial({ color: 0xc4b9a8, roughness: 0.84, metalness: 0.02 });

    hk.masonry(stone, 1.65, 1.15, 2);
    hk.masonry(stoneWarm, 1.65, 1.15, 2);
    hk.glass("cl_glazing", glass, 0.34, 57, 1.48);
    hk.glass("cl_win_glass", glassWin, 0.22, 57, 2.0);
    hk.glass("cl_glazing_dark", glassDark, 0.18, 57, 1.65);
    hk.satin(bronze, 0.30);
    hk.satin(stainless, 0.36);

    if (!far) {
      const pTex = hk.canvas(256, 256, (c, w, h) => {
        c.fillStyle = "#b5958c";
        c.fillRect(0, 0, w, h);
        const r = hk.rng(6601);
        for (let row = 0; row < 16; row++) {
          const band = (row % 8 === 0 || row % 8 === 1);
          for (let col = 0; col < 8; col++) {
            const v = Math.floor((r() - 0.5) * 14);
            c.fillStyle = band
              ? `rgb(${148 + v},${152 + v},${156 + v})`
              : `rgb(${196 + v},${160 + v},${150 + v})`;
            c.fillRect(col * 32 + 1, row * 16 + 1, 30, 14);
          }
        }
      });
      pTex.wrapS = pTex.wrapT = T.RepeatWrapping;
      pTex.repeat.set(16, 14);
      pavingPlaza.map = pTex;
      pavingPlaza.color.setHex(0xffffff);
    }

    const unitBox = new T.BoxGeometry(1, 1, 1);
    const addBox = (parent, w, h, d, x, y, z, mat) => {
      const m = new T.Mesh(unitBox, mat);
      m.scale.set(w, h, d);
      m.position.set(x, y, z);
      parent.add(m);
      return m;
    };
    const cylGeo = new T.CylinderGeometry(1, 1, 1, far ? 12 : 24);
    const addCyl = (parent, r, h, x, y, z, mat) => {
      const m = new T.Mesh(cylGeo, mat);
      m.scale.set(r, h, r);
      m.position.set(x, y, z);
      parent.add(m);
      return m;
    };

    const batches = new Map();
    const dummy = new T.Object3D();
    function pushInst(key, geo, mat, parent, x, y, z, sx = 1, sy = 1, sz = 1, ry = 0) {
      let b = batches.get(key);
      if (!b) {
        b = { geo, mat, parent, list: [] };
        batches.set(key, b);
      }
      b.list.push([x, y, z, sx, sy, sz, ry]);
    }
    function flushBatches() {
      for (const b of batches.values()) {
        if (!b.list.length) continue;
        const inst = new T.InstancedMesh(b.geo, b.mat, b.list.length);
        for (let i = 0; i < b.list.length; i++) {
          const [x, y, z, sx, sy, sz, ry] = b.list[i];
          dummy.position.set(x, y, z);
          dummy.rotation.set(0, ry, 0);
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
    // 1. SITE GROUND & ELEVATED 1/F ENTRANCE PLAZA (strictly inside 66 Causeway Rd, z <= +55.0)
    // -------------------------------------------------------------------------
    addBox(ground, 85.5, 0.36, 95.5, -0.25, -0.18, 7.25, pavingStreet);
    addBox(ground, 72.0, 0.08, 20.5, CX, 0.04, 44.6, pavingPlaza);

    // G/F Structural Podium Volume underneath the 1/F Plaza Deck (y = 0 .. 4.90 m)
    addBox(building, 76.0, Y_PODIUM, 49.0, CX, Y_PODIUM / 2, CZ, plinthGranite);
    // Front 1/F Elevated Entrance Plaza Deck
    addBox(building, 66.0, 0.56, 13.8, CX, Y_PODIUM - 0.28, 29.0, stone);
    addBox(ground, 65.6, 0.08, 13.4, CX, Y_PODIUM + 0.04, 29.0, pavingPlaza);
    // G/F Exhibition Hall dark recessed walls flanking the central G/F entrance
    addBox(building, 22.0, Y_PODIUM - 0.56, 11.2, CX - 22.0, (Y_PODIUM - 0.56) / 2, 28.4, plinthGranite);
    addBox(building, 22.0, Y_PODIUM - 0.56, 11.2, CX + 22.0, (Y_PODIUM - 0.56) / 2, 28.4, plinthGranite);
    // Central G/F Exhibition Gallery recessed glass lobby & black metal portal frame
    addBox(entrance, 20.2, Y_PODIUM - 0.58, 0.35, CX, (Y_PODIUM - 0.58) / 2, 32.8, lobbyGlass);
    addBox(entrance, 19.6, Y_PODIUM - 0.78, 5.2, CX, (Y_PODIUM - 0.78) / 2, 29.6, interiorWall);
    addBox(entrance, 7.6, 0.42, 0.55, CX, 3.45, 33.0, bronze);
    addBox(entrance, 0.45, 3.65, 0.55, CX - 3.6, 1.82, 33.0, bronze);
    addBox(entrance, 0.45, 3.65, 0.55, CX + 3.6, 1.82, 33.0, bronze);

    // Curved cantilevered 1/F semicircular balcony overhang over G/F Exhibition Gallery entrance
    const balcR = 7.4;
    const balcCyl = new T.CylinderGeometry(balcR, balcR, 0.92, far ? 16 : 32, 1, false, -PI / 2, PI);
    const balcMesh = new T.Mesh(balcCyl, stone);
    balcMesh.position.set(CX, Y_PODIUM - 0.46, 34.4);
    entrance.add(balcMesh);
    const balcDisc = new T.Mesh(new T.CylinderGeometry(balcR, balcR, 0.14, far ? 16 : 32), soffitMat);
    balcDisc.position.set(CX, Y_PODIUM - 0.88, 34.4);
    entrance.add(balcDisc);
    const balcTop = new T.Mesh(new T.CylinderGeometry(balcR - 0.12, balcR - 0.12, 0.08, far ? 16 : 32), pavingPlaza);
    balcTop.position.set(CX, Y_PODIUM + 0.04, 34.4);
    ground.add(balcTop);
    // Flanking curved terrace retaining walls along waterfall cascade
    addBox(entrance, 14.0, Y_PODIUM - 0.5, 2.2, CX - 13.5, (Y_PODIUM - 0.5) / 2, 36.2, stone);
    addBox(entrance, 14.0, Y_PODIUM - 0.5, 2.2, CX + 13.5, (Y_PODIUM - 0.5) / 2, 36.2, stone);

    // Stepped Central Waterfall Cascade Pools
    for (let st = 0; st < 3; st++) {
      const wy = 0.62 + st * 1.10;
      const wz = 40.8 - st * 1.65;
      addBox(entrance, 11.0 - st * 1.0, 0.44, 1.75, CX - 9.2, wy - 0.2, wz, stoneWarm);
      addBox(entrance, 10.6 - st * 1.0, 0.12, 1.40, CX - 9.2, wy + 0.06, wz, waterMat);
      addBox(entrance, 11.0 - st * 1.0, 0.44, 1.75, CX + 9.2, wy - 0.2, wz, stoneWarm);
      addBox(entrance, 10.6 - st * 1.0, 0.12, 1.40, CX + 9.2, wy + 0.06, wz, waterMat);
    }

    // Two Symmetrical Grand Monumental Staircases climbing from Causeway Rd (z=53.0) to 1/F Plaza (z=35.6)
    const stairW = 10.2;
    const stairSteps = far ? 8 : 24;
    for (const side of [-1, 1]) {
      const sx = CX + side * 17.75;
      for (let i = 0; i < stairSteps; i++) {
        const t = i / stairSteps;
        const t1 = (i + 1) / stairSteps;
        const yTop = t1 * Y_PODIUM;
        const zSpan = 17.2;
        const zFront = 52.8 - t * zSpan;
        const zDepth = zSpan / stairSteps + 0.18;
        pushInst("stairs", unitBox, stairGranite, entrance, sx, yTop / 2, zFront - zDepth / 2, stairW, yTop, zDepth);
      }
      for (const cs of [-1, 1]) {
        const cxw = sx + cs * (stairW / 2 + 0.35);
        for (let k = 0; k < 4; k++) {
          const hWall = 1.5 + k * 1.18;
          const zSeg = 50.8 - k * 4.2;
          pushInst("cheek", unitBox, stone, entrance, cxw, hWall / 2, zSeg, 0.62, hWall, 4.35);
        }
      }
    }

    // SW Corner Circular Rotunda Balcony (x=+27.0, z=+39.8, R=4.05 m)
    const rotX = 27.0, rotZ = 39.8, rotR = 4.05;
    addCyl(building, rotR - 1.05, Y_PODIUM - 1.25, rotX, (Y_PODIUM - 1.25) / 2, rotZ, plinthGranite);
    addCyl(building, rotR, 1.38, rotX, Y_PODIUM - 0.62, rotZ, stone);
    addCyl(ground, rotR - 0.14, 0.08, rotX, Y_PODIUM + 0.08, rotZ, pavingPlaza);
    addBox(building, 7.6, 1.38, 7.2, rotX - 0.8, Y_PODIUM - 0.62, 36.2, stone);
    addBox(ground, 7.2, 0.08, 7.2, rotX - 0.8, Y_PODIUM + 0.08, 36.2, pavingPlaza);

    // SW Elevated Podium Walkway & Stair Link toward Moreton Terrace (inside site x <= +42.0)
    addBox(building, 10.6, 0.62, 6.2, 36.2, Y_PODIUM - 0.31, 19.5, stone);
    addBox(building, 1.1, Y_PODIUM - 0.62, 1.1, 40.6, (Y_PODIUM - 0.62) / 2, 19.5, stoneWarm);

    // NE Covered Footbridge Corridor & Lift/Stair Landing (x=-36..-31, z=12..54.5, strictly south of Causeway Rd!)
    addBox(building, 5.2, 0.62, 42.2, -34.2, Y_PODIUM - 0.31, 33.4, stone);
    addBox(ground, 4.8, 0.08, 41.8, -34.2, Y_PODIUM + 0.04, 33.4, pavingPlaza);
    addBox(building, 5.6, 0.28, 39.0, -34.2, Y_PODIUM + 3.55, 34.8, pergolaMat);
    for (let pz = 17.5; pz <= 52.5; pz += 7.0) {
      pushInst("fb_pier", unitBox, stoneWarm, building, -34.2, (Y_PODIUM - 0.62) / 2, pz, 1.35, Y_PODIUM - 0.62, 0.95);
      pushInst("fb_post", unitBox, stainless, building, -36.5, Y_PODIUM + 1.78, pz, 0.16, 3.55, 0.16);
      pushInst("fb_post", unitBox, stainless, building, -31.9, Y_PODIUM + 1.78, pz, 0.16, 3.55, 0.16);
    }
    addCyl(building, 2.55, Y_PODIUM + 3.8, -38.4, (Y_PODIUM + 3.8) / 2, 51.2, stoneWarm);
    addBox(building, 3.4, Y_PODIUM + 3.8, 4.8, -36.7, (Y_PODIUM + 3.8) / 2, 51.2, stoneWarm);

    // Rear (-Z) Elevated 1/F Podium Terrace overlooking Moreton Terrace Playground
    addBox(building, 64.5, Y_PODIUM, 9.2, CX, Y_PODIUM / 2, -29.9, plinthGranite);
    addBox(building, 65.2, 0.55, 9.6, CX, Y_PODIUM - 0.28, -29.9, stone);
    addBox(ground, 64.4, 0.08, 9.0, CX, Y_PODIUM + 0.04, -29.9, pavingPlaza);
    addBox(building, 5.2, Y_PODIUM, 7.6, 32.8, Y_PODIUM / 2, -29.6, stoneWarm);
    addBox(building, 4.4, Y_PODIUM, 6.2, -37.2, Y_PODIUM / 2, -18.5, stoneWarm);

    // -------------------------------------------------------------------------
    // 2. MAIN 12-STOREY BUILDING STRUCTURE (2/F .. 11/F, y = 4.90 .. 52.20 m)
    //    Central roof recessed to y = 50.50 m so rooftop courtyard garden & mechanical court are genuinely sunken!
    // -------------------------------------------------------------------------
    const Y_ROOF_DECK = Y_MAIN_TOP - 1.70; // 50.50 m recessed roof basin floor
    // A. Central Structural Core capped at Y_ROOF_DECK (50.50 m) so roof garden & AHU court sit cleanly inside parapets!
    addBox(building, 25.2, Y_ROOF_DECK - Y_PODIUM, 34.4, CX, (Y_ROOF_DECK + Y_PODIUM) / 2, CZ, stone);

    // B. Inner Flanking 2-Bay Sandstone Tower Piers (Outer perimeter rises to Y_MAIN_TOP, inner roof recessed to Y_ROOF_DECK!)
    for (const side of [-1, 1]) {
      const tx = CX + side * 17.30;
      addBox(building, 9.40, Y_ROOF_DECK - Y_PODIUM, 47.60, tx, (Y_ROOF_DECK + Y_PODIUM) / 2, CZ, stone);
      // Front & rear parapet walls on top of inner tower piers (rising cleanly from 50.50 to 52.20 m)
      addBox(building, 9.40, Y_MAIN_TOP - Y_ROOF_DECK, 4.4, tx, (Y_MAIN_TOP + Y_ROOF_DECK) / 2, 20.00, stone);
      addBox(building, 9.40, Y_MAIN_TOP - Y_ROOF_DECK, 4.4, tx, (Y_MAIN_TOP + Y_ROOF_DECK) / 2, -23.20, stone);
      // Side parapet walls connecting front & rear parapets
      addBox(building, 1.40, Y_MAIN_TOP - Y_ROOF_DECK, 47.60, CX + side * 21.30, (Y_MAIN_TOP + Y_ROOF_DECK) / 2, CZ, stone);
    }

    // C. Central Lower Walls: Front 2/F-4/F Curtain Wall vs Rear 3/F-4/F Solid Masonry + 1/F-2/F Colonnade
    // Front (+Z): 2/F-4/F blue-green glass curtain wall (y = 9.00 .. 22.40 m)
    addBox(building, 25.2, Y_LOGGIA - 9.00, 2.2, CX, (Y_LOGGIA + 9.00) / 2, 20.65, glass);
    // 1/F Recessed Main Entrance Lobby glass doors & interior backwall
    addBox(entrance, 25.0, 4.10, 0.28, CX, Y_PODIUM + 2.05, 19.60, lobbyGlass);
    addBox(entrance, 24.4, 4.00, 3.80, CX, Y_PODIUM + 2.00, 17.20, interiorWall);
    // Projecting 1/F Monumental Entrance Canopy ("香港中央圖書館 HONG KONG CENTRAL LIBRARY")
    addBox(entrance, 19.40, 4.65, 5.40, CX, Y_PODIUM + 6.42, 22.30, stone);
    addBox(entrance, 19.20, 0.14, 5.20, CX, Y_PODIUM + 4.08, 22.25, soffitMat);
    for (const dx of [-8.25, -3.55, 3.55, 8.25]) {
      addCyl(entrance, 0.55, 4.10, CX + dx, Y_PODIUM + 2.05, 24.15, stone);
    }

    // Rear (-Z): 1/F-2/F recessed dark glazed colonnade + 3/F-4/F solid sandstone central wall (ext_rear_01.jpg!)
    addBox(building, 25.2, 8.40, 0.40, CX, Y_PODIUM + 4.20, -22.60, glassDark);
    addBox(building, 25.2, 0.50, 2.60, CX, Y_PODIUM + 4.30, -23.70, stone); // mid 2/F slab inside rear colonnade
    for (const dx of [-9.5, -4.75, 0, 4.75, 9.5]) {
      pushInst("rear_col", unitBox, stone, building, CX + dx, Y_PODIUM + 4.20, -24.80, 1.15, 8.40, 1.15);
    }
    addBox(building, 25.2, Y_LOGGIA - (Y_PODIUM + 8.40), 4.80, CX, (Y_LOGGIA + Y_PODIUM + 8.40) / 2, -23.00, stone);

    // D. BOTH Front (+Z) & Rear (-Z): 5/F-6/F Open Sky-Loggia, 7/F-9/F Arch Curtain Wall, 10/F-11/F Temple Portico
    for (const fz of [1, -1]) {
      const zFace = fz > 0 ? 22.20 : -25.40;
      const dir = fz;
      // 5/F Sky-Loggia Floor Slab & 7/F Ceiling Soffit
      addBox(building, 25.4, 0.50, 7.2, CX, Y_LOGGIA - 0.22, zFace - dir * 3.6, stone);
      addBox(building, 25.4, 0.42, 7.2, CX, Y_UPPER_GLASS + 0.10, zFace - dir * 3.6, soffitMat);
      // Curved Dark-Glazed Atrium Wall deeply recessed inside the 5/F-6/F Open Sky-Loggia
      const atrR = 16.5;
      const atrCyl = new T.CylinderGeometry(atrR, atrR, Y_UPPER_GLASS - Y_LOGGIA - 0.1, far ? 16 : 28, 1, true, -0.72, 1.44);
      const atrMesh = new T.Mesh(atrCyl, glassDark);
      atrMesh.position.set(CX, (Y_LOGGIA + Y_UPPER_GLASS) / 2, zFace - dir * (atrR + 3.6));
      if (dir < 0) atrMesh.rotation.y = PI;
      building.add(atrMesh);
      // Deep shadow dark frieze strip directly behind the 3 Emblem Blocks (y = 28.5..32.4) for authentic dark slot contrast!
      addBox(building, 25.2, 4.0, 0.35, CX, 30.45, zFace - dir * 2.55, glassDark);

      // Pair of Giant Banded Cylindrical Columns spanning the open 5/F-6/F sky-loggia (dx = ±4.55 m)
      for (const cs of [-1, 1]) {
        const colX = CX + cs * 4.55;
        const colZ = zFace - dir * 1.15;
        addCyl(building, 0.70, Y_UPPER_GLASS - Y_LOGGIA, colX, (Y_LOGGIA + Y_UPPER_GLASS) / 2, colZ, stone);
        if (!far) {
          for (let ry = Y_LOGGIA + 1.0; ry < Y_UPPER_GLASS - 0.5; ry += 1.32) {
            pushInst("col_band", cylGeo, stoneDark, building, colX, ry, colZ, 0.725, 0.075, 0.725);
          }
        }
      }

      // 7/F-8/F Upper Rectangular Glazed Arch Curtain Wall (y = 32.45 .. 37.90)
      addBox(building, 25.4, 5.45, 4.2, CX, 35.18, zFace - dir * 3.05, glass);
      addBox(building, 25.4, 0.92, 0.25, CX, 34.80, zFace - dir * 0.92, glassDark);
      addBox(building, 25.4, 0.90, 0.35, CX, 32.90, zFace - dir * 0.90, glassDark);
      // Semicircular Glazed Arch Window Backing behind clGatewayArch (R = 3.98 m, centered at y = 37.60)
      const archGlass = new T.Mesh(new T.CylinderGeometry(3.98, 3.98, 0.8, far ? 14 : 24, 1, false, 0, PI), glass);
      archGlass.rotation.z = PI / 2;
      archGlass.rotation.y = dir > 0 ? -PI / 2 : PI / 2;
      archGlass.position.set(CX, Y_ARCH_SPRING, zFace - dir * 1.25);
      building.add(archGlass);

      // 9/F Solid Sandstone Spandrel Masonry flanking the Semicircular Arch (y = 37.85 .. 43.25)
      addBox(building, 8.45, 5.45, 5.6, CX - 8.45, 40.55, zFace - dir * 2.80, stone);
      addBox(building, 8.45, 5.45, 5.6, CX + 8.45, 40.55, zFace - dir * 2.80, stone);
      addBox(building, 9.6, 2.05, 5.4, CX, 42.22, zFace - dir * 2.75, stone);

      // 10/F-11/F Solid Sandstone Masonry flanking the 6-Column Classical Temple Portico (y = 43.20 .. 52.20)
      addBox(building, 4.55, Y_MAIN_TOP - Y_TEMPLE, 5.6, CX - 10.40, (Y_MAIN_TOP + Y_TEMPLE) / 2, zFace - dir * 2.80, stone);
      addBox(building, 4.55, Y_MAIN_TOP - Y_TEMPLE, 5.6, CX + 10.40, (Y_MAIN_TOP + Y_TEMPLE) / 2, zFace - dir * 2.80, stone);
      // Recessed Glazed Wall BEHIND the 6-Column Classical Temple Portico
      addBox(building, 16.4, 7.0, 3.2, CX, Y_TEMPLE + 4.0, zFace - dir * 1.85, glass);
      addBox(building, 16.8, 1.65, 4.4, CX, Y_MAIN_TOP - 0.82, zFace - dir * 2.20, stone);

      // Bold Classical Main Roof Cornice along the entire 44 m central block (y = 51.35 .. 52.35)
      addBox(building, 44.8, 0.45, 1.05, CX, Y_MAIN_TOP - 0.58, zFace + dir * 0.25, stoneTrim);
      addBox(building, 45.4, 0.50, 1.35, CX, Y_MAIN_TOP - 0.10, zFace + dir * 0.42, stoneTrim);
    }

    // E. Four Wraparound Corner Glass Wings (NE-Front, SW-Front, NE-Rear, SW-Rear)
    for (const sx of [-1, 1]) {
      const wx = CX + sx * 27.50;
      const xOuter = CX + sx * 33.00;
      for (const sz of [-1, 1]) {
        const wz = CZ + sz * 18.00;
        const zOuter = CZ + sz * 22.20;
        // Lower Glass Cube (2/F-4/F: y = 4.90 .. 22.40 m)
        addBox(building, 11.0, Y_LOGGIA - Y_PODIUM, 8.40, wx, (Y_LOGGIA + Y_PODIUM) / 2, wz, glass);
        for (const sy of [9.2, 13.6, 18.0, 22.0]) {
          pushInst("w_span", unitBox, glassDark, building, wx, sy, wz, 11.10, 0.55, 8.50);
        }
        // Mid 5/F-6/F Recessed Open Corner Sky-Terrace (y = 22.40 .. 32.45 m)
        addBox(building, 7.6, Y_UPPER_GLASS - Y_LOGGIA, 5.0, CX + sx * 25.8, (Y_LOGGIA + Y_UPPER_GLASS) / 2, CZ + sz * 16.3, glassDark);
        addBox(building, 11.1, 0.48, 8.50, wx, Y_LOGGIA - 0.20, wz, stone);
        addBox(building, 11.1, 0.42, 8.50, wx, Y_UPPER_GLASS + 0.10, wz, soffitMat);
        // Corner Giant Banded Cylindrical Column
        addCyl(building, 0.70, Y_UPPER_GLASS - Y_LOGGIA, xOuter - sx * 1.40, (Y_LOGGIA + Y_UPPER_GLASS) / 2, zOuter - sz * 1.40, stone);

        // Upper Projecting Glass Cube (7/F-10/F: y = 32.45 .. 44.50 m)
        addBox(building, 11.0, 12.05, 8.40, wx, 38.48, wz, glass);
        for (const sy of [32.9, 36.8, 40.6, 44.1]) {
          pushInst("w_span", unitBox, glassDark, building, wx, sy, wz, 11.12, 0.65, 8.52);
        }

        // 11/F Sandstone Attic Crown & Moulded Wing Cornice (y = 44.50 .. 51.00 m)
        addBox(building, 11.0, Y_WING_TOP - 44.50, 8.40, wx, 47.75, wz, stone);
        addBox(building, 11.6, 0.50, 9.0, wx, Y_WING_TOP - 0.12, wz, stoneTrim);
      }
      // Central Bridge between Front & Rear Corner Glass Wings (capped at Y_ROOF_DECK=50.50 inside, parapet on outer edge!)
      addBox(building, 15.8, Y_ROOF_DECK - Y_PODIUM, 27.60, CX + sx * 29.90, (Y_ROOF_DECK + Y_PODIUM) / 2, CZ, stone);
      // Outer End Pavilion Sandstone Block (y = 4.90 .. 50.20 m)
      addBox(building, 4.8, 45.30, 23.00, CX + sx * 37.80, 27.55, CZ, stone);
      addBox(building, 5.4, 0.55, 23.80, CX + sx * 37.80, 50.10, CZ, stoneTrim);
      addBox(building, 5.4, 0.55, 28.40, CX + sx * 35.40, Y_WING_TOP - 0.12, CZ, stoneTrim);

      // Paired Tall Vertical Curved Blue-Green Glass Staircase Slots at NE & SW outer flank corners
      for (const sz of [-1, 1]) {
        addCyl(building, 1.35, 39.8, CX + sx * 36.25, 25.0, CZ + sz * 13.70, glass);
        addBox(building, 2.2, 46.1, 2.2, CX + sx * 37.2, 27.95, CZ + sz * 12.2, stone);
      }
    }

    // SW (+X) Side Central Projecting Glazed/Sandstone Bow Bay & NE (-X) Flank Glazed Bay
    addBox(building, 1.8, 41.2, 10.2, 39.0, 25.5, 2.0, stone);
    addBox(building, 2.1, 36.4, 6.2, 39.15, 25.2, 2.0, glass);
    addBox(building, 1.4, 36.4, 7.6, -42.1, 25.2, CZ, glass);

    // -------------------------------------------------------------------------
    // 3. DISTANT ("map") SIMPLIFIED SILHOUETTES (ZERO close/*.js leakage!)
    // -------------------------------------------------------------------------
    if (far) {
      for (const fz of [1, -1]) {
        const zFace = fz > 0 ? 22.20 : -25.40;
        const dir = fz;
        addBox(building, 16.8, 1.0, 2.2, CX, Y_TEMPLE + 0.5, zFace + dir * 1.0, stoneTrim);
        for (const dx of [-6.8, -4.8, -2.7, 2.7, 4.8, 6.8]) {
          pushInst("far_col", cylGeo, stoneTrim, building, CX + dx, Y_TEMPLE + 4.0, zFace + dir * 1.3, 0.36, 5.9, 0.36);
        }
        addBox(building, 17.6, 1.7, 2.4, CX, Y_TEMPLE + 7.9, zFace + dir * 1.1, stoneTrim);
        const pedShape = new T.Shape();
        pedShape.moveTo(-8.9, 0); pedShape.lineTo(8.9, 0); pedShape.lineTo(0, 4.7); pedShape.closePath();
        const pedGeo = new T.ExtrudeGeometry(pedShape, { depth: 2.5, bevelEnabled: false });
        const pedMesh = new T.Mesh(pedGeo, stoneTrim);
        pedMesh.position.set(CX, Y_TEMPLE + 8.8, zFace + (dir > 0 ? -0.2 : -2.3));
        building.add(pedMesh);

        addBox(building, 8.5, 1.3, 1.9, CX - 8.6, Y_ARCH_SPRING + 0.3, zFace + dir * 0.9, stoneTrim);
        addBox(building, 8.5, 1.3, 1.9, CX + 8.6, Y_ARCH_SPRING + 0.3, zFace + dir * 0.9, stoneTrim);
        addBox(building, 2.4, 2.0, 2.2, CX, Y_ARCH_SPRING + 4.5, zFace + dir * 1.1, stoneTrim);

        for (const dx of [-8.65, 0, 8.65]) {
          pushInst("far_emb", unitBox, stoneTrim, building, CX + dx, 30.42, zFace - dir * 0.1, 4.4, 3.65, 2.0);
        }
        for (const sx of [-1, 1]) {
          pushInst("far_emb", unitBox, stoneTrim, building, CX + sx * 27.3, 30.42, CZ + dir * 20.6, 4.4, 3.65, 2.0);
        }
      }
      addCyl(entrance, 3.45, 0.95, CX, Y_PODIUM + 0.48, 28.2, fountainGranite);
      const farGlobe = new T.Mesh(new T.SphereGeometry(1.04, 14, 10), bronze);
      farGlobe.position.set(CX, Y_PODIUM + 3.05, 28.2);
      entrance.add(farGlobe);

      const winY = [11.5, 15.6, 19.8, 24.0, 28.1, 32.3, 36.3, 40.3, 44.8, 48.6];
      for (const fz of [1, -1]) {
        const zW = fz > 0 ? 22.28 : -25.48;
        for (let r = 0; r < winY.length; r++) {
          const y = winY[r];
          const cols = r === 7 ? [-19.55, -15.25, -10.95, -6.65, 6.65, 10.95, 15.25, 19.55]
            : r >= 8 ? [-19.55, -15.25, -10.95, 10.95, 15.25, 19.55]
            : (fz < 0 && (r === 1 || r === 2)) ? [-19.55, -15.25, -9.2, -4.6, 0, 4.6, 9.2, 15.25, 19.55]
            : [-19.55, -15.25, 15.25, 19.55];
          for (const dx of cols) {
            pushInst("far_win", unitBox, glassWin, building, CX + dx, y, zW, 2.05, 2.05, 0.16);
          }
        }
      }
      addBox(roof, 15.5, 3.8, 12.2, CX - 13.0, Y_ROOF_DECK + 1.9, CZ - 2.0, roofLight);
      addBox(roof, 23.0, 0.35, 9.5, CX - 2.5, Y_ROOF_DECK + 0.18, CZ + 7.2, foliageMat);
    }

    flushBatches();

    // -------------------------------------------------------------------------
    // 4. CLOSE EXTERIOR & VIEWER DETAILS (close/details.js + 7 Blender recipes!)
    // -------------------------------------------------------------------------
    let nightCtrl = null;
    if (!far && typeof window.buildCentralLibraryClose === "function") {
      nightCtrl = window.buildCentralLibraryClose({
        T, hk, root, ground, building, entrance, roof, nightGroup,
        CX, CZ, Y_PODIUM, Y_LOGGIA, Y_UPPER_GLASS, Y_ARCH_SPRING, Y_TEMPLE, Y_WING_TOP, Y_MAIN_TOP, Y_ROOF_DECK,
        mats: {
          stone, stoneTrim, stoneWarm, stoneDark, plinthGranite, stairGranite, fountainGranite,
          glass, glassWin, glassDark, mullion, bronze, stainless, roofLight, roofDark, pergolaMat,
          pavingPlaza, pavingStreet, waterMat, lobbyGlass, interiorWall, interiorGlow,
          foliageMat, sproutMat, soffitMat
        }
      });
    }

    // -------------------------------------------------------------------------
    // 5. CAMERA VIEWS & NIGHT PREVIEW TOGGLE (calibrated for generous framing!)
    // -------------------------------------------------------------------------
    root.userData.detailViews = {
      orbit: {
        target: [CX, 24, 5],
        theta: 0.48,
        phi: 1.16,
        span: 92,
        frameWidth: 122,
        mobile: { span: 102, frameWidth: 126 }
      },
      facade: {
        target: [CX, 27, 18],
        theta: 0.02,
        phi: 1.48,
        distance: 104,
        fieldOfView: 44,
        mobile: { distance: 128, fieldOfView: 48 }
      },
      plaza: {
        target: [CX, 10.6, 25.4],
        theta: 0.34,
        phi: 1.43,
        distance: 31,
        fieldOfView: 47,
        mobile: { distance: 40, fieldOfView: 52 }
      },
      gateway: {
        target: [CX, 41.5, 21.5],
        theta: -0.22,
        phi: 1.41,
        distance: 52,
        fieldOfView: 44,
        mobile: { distance: 62, fieldOfView: 48 }
      },
      rear: {
        target: [CX, 25, -22],
        theta: 2.86,
        phi: 1.38,
        distance: 94,
        fieldOfView: 44,
        mobile: { distance: 116, fieldOfView: 48 }
      },
      side: {
        target: [18, 24, 12],
        theta: 0.96,
        phi: 1.31,
        distance: 104,
        fieldOfView: 44,
        mobile: { distance: 124, fieldOfView: 48 }
      },
      roof: {
        target: [CX, 38, CZ],
        theta: 0.28,
        phi: 0.46,
        span: 98,
        frameWidth: 116,
        mobile: { span: 112, frameWidth: 126 }
      },
      night: {
        target: [CX, 26, 15],
        theta: 0.36,
        phi: 1.39,
        distance: 110,
        fieldOfView: 44,
        lightScale: [0.16, 0.20, 0.28],
        exposure: 0.92,
        note: "香港中央圖書館夜景 · 知識之門拱門與噴水池暖光",
        mobile: { distance: 132, fieldOfView: 48 }
      }
    };

    root.userData.setPreviewView = id => {
      const isNight = id === "night";
      nightGroup.visible = isNight;
      hk.strength.value = isNight ? 0.14 : 1.0;
      if (nightCtrl) nightCtrl.setNight(isNight);
    };

    hk.finish();
    return root;
  };
})();
