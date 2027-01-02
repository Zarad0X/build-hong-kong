(() => {
  const T = window.THREE;
  const PI = Math.PI;

  // Hong Kong Central Library (香港中央圖書館, 66 Causeway Road, Causeway Bay, 2001; Ho Chiu-fan / ArchSD).
  // Origin: OSM building way/856995407 centroid [114.1896418, 22.27991], heading 143.78 deg (+Z faces 324 deg NW Causeway Rd / Victoria Park).
  // Plan calibrated to HK LandsD Z19 topo & Z20 orthophoto (CX=-1.80, CZ=-1.60); all four elevations calibrated to dated 2008-2026 photographs:
  //   Front (+Z): 10 window rows (4 rows + 3 glass bands between 1/F canopy & 5/F loggia, 4 windows/side beside 9/F arch), flush level G/F Exhibition Gallery, sunken S-wave waterfall & rockery pools
  //   Rear  (-Z): 2 rows x 6 central classical framed windows over open slender round-column 1/F-2/F glazed colonnade (17.jpg)
  //   East  (-X): 10 storeys of tightly paired 2+2 small square windows flanking central dark louver shaft topped by light carved stone medallion, recessed flat chamfered corner glass slots & dense mature tree row (16.jpg, 05.jpg)
  //   West  (+X): Open SW curved canopy Exhibition Gallery entrance sweeping into curved glass hall, transparent SW glass lift tower with lift car/rails/ramp, reading children bronze statue in SW white-lattice garden (13.jpg, 14.jpg, 15.jpg)
  window.buildCentralLibrary = detail => {
    const far = detail === "map";
    const atlas = detail === "mapExterior";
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
    const Y_LOGGIA = 24.00; // 4 full window rows (10.2, 14.1, 18.0, 21.9) + 3 curtain-wall storeys below 5/F sky terrace (11.jpg!)
    const Y_UPPER_GLASS = 32.45;
    const Y_ARCH_SPRING = 37.60;
    const Y_TEMPLE = 43.20;
    const Y_WING_TOP = 51.00;
    const Y_MAIN_TOP = 52.20;
    const Y_ROOF_DECK = Y_MAIN_TOP - 1.70; // 50.50 m sunken roof basin floor

    // Base materials (upgraded to world-space weathered PBR shaders in close/materials.js when !far)
    const mats = {
      stone: new T.MeshStandardMaterial({ color: 0xd6bc94, roughness: 0.80, metalness: 0.02 }),
      stoneTrim: new T.MeshStandardMaterial({ color: 0xe0cba6, roughness: 0.74, metalness: 0.03 }),
      stoneWarm: new T.MeshStandardMaterial({ color: 0xc8aa80, roughness: 0.82, metalness: 0.02 }),
      stoneDark: new T.MeshStandardMaterial({ color: 0x8a6f54, roughness: 0.84, metalness: 0.03 }),
      plinthGranite: new T.MeshStandardMaterial({ color: 0x6f5a4d, roughness: 0.56, metalness: 0.06 }),
      copingGranite: new T.MeshStandardMaterial({ color: 0x9c8272, roughness: 0.54, metalness: 0.05 }),
      stairGranite: new T.MeshStandardMaterial({ color: 0x6c423a, roughness: 0.52, metalness: 0.05 }),
      fountainGranite: new T.MeshStandardMaterial({ color: 0x8c5e35, roughness: 0.28, metalness: 0.12 }),
      glass: new T.MeshStandardMaterial({ color: 0x0a2530, roughness: 0.14, metalness: 0.24 }),
      glassWin: new T.MeshStandardMaterial({ color: 0x091f28, roughness: 0.16, metalness: 0.22 }),
      glassDark: new T.MeshStandardMaterial({ color: 0x071319, roughness: 0.22, metalness: 0.18 }),
      louvreDark: new T.MeshStandardMaterial({ color: 0x3b454b, roughness: 0.54, metalness: 0.44 }),
      mullion: new T.MeshStandardMaterial({ color: 0x1e2930, roughness: 0.44, metalness: 0.50 }),
      bronze: new T.MeshStandardMaterial({ color: 0x24282a, roughness: 0.28, metalness: 0.78 }),
      stainless: new T.MeshStandardMaterial({ color: 0xc0cacf, roughness: 0.26, metalness: 0.80 }),
      roofLight: new T.MeshStandardMaterial({ color: 0xd6cfc2, roughness: 0.86, metalness: 0.02 }),
      roofDark: new T.MeshStandardMaterial({ color: 0x4b5354, roughness: 0.88, metalness: 0.04 }),
      pergolaMat: new T.MeshStandardMaterial({ color: 0xe6dfd0, roughness: 0.72, metalness: 0.05 }),
      whitePainted: new T.MeshStandardMaterial({ color: 0xeae8e1, roughness: 0.54, metalness: 0.04 }),
      bridgeDeck: new T.MeshStandardMaterial({ color: 0x7d807e, roughness: 0.82, metalness: 0.04 }),
      pavingPlaza: new T.MeshStandardMaterial({ color: 0x9e7d73, roughness: 0.86, metalness: 0.02 }),
      pavingGnd: new T.MeshStandardMaterial({ color: 0x8a7068, roughness: 0.88, metalness: 0.02 }),
      pavingStreet: new T.MeshStandardMaterial({ color: 0x182832, roughness: 0.94, metalness: 0.02 }),
      roadMat: new T.MeshStandardMaterial({ color: 0x222c32, roughness: 0.94, metalness: 0.01 }),
      waterMat: new T.MeshStandardMaterial({ color: 0x0a171c, roughness: 0.06, metalness: 0.36 }),
      lobbyGlass: new T.MeshStandardMaterial({ color: 0x3b5864, roughness: 0.08, metalness: 0.16, transparent: true, opacity: 0.22, depthWrite: false }),
      clearGlass: new T.MeshStandardMaterial({ color: 0x4b6e78, roughness: 0.06, metalness: 0.14, transparent: true, opacity: 0.18, depthWrite: false, side: T.DoubleSide }),
      greenCanopyGlass: new T.MeshStandardMaterial({ color: 0x3b8e80, roughness: 0.10, metalness: 0.14, transparent: true, opacity: 0.46, depthWrite: false, side: T.DoubleSide }),
      interiorWall: new T.MeshStandardMaterial({ color: 0x3b2c20, roughness: 0.78, metalness: 0.04 }),
      interiorCeil: new T.MeshStandardMaterial({ color: 0x1b1816, roughness: 0.88, metalness: 0.05 }),
      interiorFloor: new T.MeshStandardMaterial({ color: 0x2b2520, roughness: 0.34, metalness: 0.14 }),
      exhibitRed: new T.MeshStandardMaterial({ color: 0x56130f, roughness: 0.68, metalness: 0.04 }),
      interiorGlow: new T.MeshStandardMaterial({ color: 0xfff0cc, emissive: 0xffcc6b, emissiveIntensity: 1.65, roughness: 0.32 }),
      foliageMat: new T.MeshStandardMaterial({ color: 0x3a5f2f, roughness: 0.86, metalness: 0.0 }),
      sproutMat: new T.MeshStandardMaterial({ color: 0xc99686, roughness: 0.38, metalness: 0.10 }),
      soffitMat: new T.MeshStandardMaterial({ color: 0xc9beae, roughness: 0.84, metalness: 0.02 }),
      rockMat: new T.MeshStandardMaterial({ color: 0x454a4f, roughness: 0.88, metalness: 0.04 }),
      soilMat: new T.MeshStandardMaterial({ color: 0x4b3f32, roughness: 0.96, metalness: 0.0 }),
      gravelMat: new T.MeshStandardMaterial({ color: 0x9c8e78, roughness: 0.94, metalness: 0.0 }),
      whiteWood: new T.MeshStandardMaterial({ color: 0xeae6dc, roughness: 0.80, metalness: 0.02 }),
      blackGranite: new T.MeshStandardMaterial({ color: 0x1c1e21, roughness: 0.26, metalness: 0.16 })
    };

    let matCtrl = null;
    if (far) {
      hk.glass("cl_glazing", mats.glass, 0.34, 57, 1.48);
      hk.glass("cl_win_glass", mats.glassWin, 0.22, 57, 2.0);
      hk.glass("cl_glazing_dark", mats.glassDark, 0.18, 57, 1.65);
    } else if (typeof window.buildCentralLibraryMaterials === "function") {
      matCtrl = window.buildCentralLibraryMaterials({
        T, hk, detail, atlas, CX, CZ,
        Y_PODIUM, Y_LOGGIA, Y_UPPER_GLASS, Y_ARCH_SPRING, Y_TEMPLE, Y_WING_TOP, Y_MAIN_TOP, Y_ROOF_DECK,
        mats
      });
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
    // 1. SITE GROUND (far map keeps tight dark-blended footprint; close uses feathered pavement/roads in close/landscape.js)
    // -------------------------------------------------------------------------
    if (far) {
      addBox(ground, 83.0, 0.24, 92.0, -0.4, -0.12, 7.5, mats.pavingStreet);
      addBox(ground, 70.0, 0.08, 20.5, CX, 0.04, 44.2, mats.pavingPlaza);
    }

    // -------------------------------------------------------------------------
    // 2. GROUND-FLOOR PODIUM & ELEVATED 1/F PLAZA DECK (articulated on ALL FOUR SIDES!)
    // -------------------------------------------------------------------------
    addBox(building, 74.0, Y_PODIUM - 0.56, 46.8, CX, (Y_PODIUM - 0.56) / 2, CZ, mats.stone);
    addBox(building, 76.4, 1.15, 48.2, CX, 0.575, CZ, mats.plinthGranite);
    addBox(building, 77.2, 0.56, 49.0, CX, Y_PODIUM - 0.28, CZ, mats.stoneTrim);

    // Front (+Z) 1/F Elevated Entrance Plaza Deck (stone top 4.86 < stoneTrim top 4.90 < pavingPlaza top 4.96 -> zero flicker!)
    addBox(building, 66.4, 0.58, 13.8, CX, Y_PODIUM - 0.33, 29.0, mats.stone);
    addBox(building, 66.8, 0.16, 14.1, CX, Y_PODIUM - 0.08, 29.0, mats.stoneTrim);
    addBox(ground, 65.8, 0.06, 13.5, CX, Y_PODIUM + 0.03, 29.0, mats.pavingPlaza);
    // Grounded NE podium retaining wall under 1/F footbridge edge (z = 21.6 .. 40.0, supports all 4 NE service louvers cleanly down to y=0! 05.jpg)
    addBox(building, 1.65, Y_PODIUM - 0.56, 18.4, -35.88, (Y_PODIUM - 0.56) / 2, 30.8, mats.stone);
    addBox(building, 1.78, 1.15, 18.6, -35.88, 0.575, 30.8, mats.plinthGranite);
    addBox(building, 1.84, 0.52, 18.7, -35.88, Y_PODIUM - 0.30, 30.8, mats.stoneTrim);

    // Front G/F Exhibition Hall: flanking glazed gallery wings + sandstone piers + OPEN FLUSH CENTRAL ENTRANCE (09.jpg, 15.jpg)
    for (const side of [-1, 1]) {
      // Recessed warm dark lit interior back wall behind flanking G/F glass
      addBox(building, 20.4, Y_PODIUM - 0.62, 1.2, CX + side * 21.8, (Y_PODIUM - 0.62) / 2, 24.4, mats.interiorWall);
      addBox(building, 20.4, 0.14, 9.0, CX + side * 21.8, 0.07, 28.6, mats.interiorFloor);
      addBox(building, 20.4, 0.14, 9.0, CX + side * 21.8, Y_PODIUM - 0.72, 28.6, mats.interiorCeil);
      addBox(entrance, 19.6, Y_PODIUM - 0.85, 0.14, CX + side * 21.6, (Y_PODIUM - 0.85) / 2, 32.65, mats.clearGlass);
      addBox(building, 20.4, 0.42, 0.45, CX + side * 21.6, 0.21, 32.70, mats.plinthGranite);
      for (const px of [12.5, 19.0, 25.5]) {
        pushInst("gf_pier", unitBox, mats.stone, building, CX + side * px, (Y_PODIUM - 0.62) / 2, 32.85, 1.10, Y_PODIUM - 0.62, 0.98);
        pushInst("gf_plinth", unitBox, mats.plinthGranite, building, CX + side * px, 0.58, 32.85, 1.18, 1.16, 1.06);
      }
    }
    // Central G/F Exhibition Gallery — 100% FLUSH LEVEL street-plaza entry with flanking round cream columns & deep 10.5m dark warm-lit gallery room (09.jpg!)
    addBox(entrance, 19.6, 0.12, 11.4, CX, 0.06, 27.6, mats.interiorFloor); // dark polished interior stone floor
    addBox(entrance, 19.4, Y_PODIUM - 0.82, 0.45, CX, (Y_PODIUM - 0.82) / 2, 22.3, mats.exhibitRed); // deep recessed museum crimson back feature wall
    addBox(entrance, 0.50, Y_PODIUM - 0.82, 11.0, CX - 9.6, (Y_PODIUM - 0.82) / 2, 27.6, mats.interiorWall);
    addBox(entrance, 0.50, Y_PODIUM - 0.82, 11.0, CX + 9.6, (Y_PODIUM - 0.82) / 2, 27.6, mats.interiorWall);
    addBox(entrance, 19.4, 0.14, 11.0, CX, Y_PODIUM - 0.72, 27.6, mats.interiorCeil); // dark charcoal acoustic ceiling contrasting warm downlights
    // Flanking cream round columns directly beside the black portal frame (09.jpg!)
    addCyl(entrance, 0.44, Y_PODIUM - 0.72, CX - 5.15, (Y_PODIUM - 0.72) / 2, 33.85, mats.stoneTrim);
    addCyl(entrance, 0.44, Y_PODIUM - 0.72, CX + 5.15, (Y_PODIUM - 0.72) / 2, 33.85, mats.stoneTrim);
    // Bold black metal portal surround framing clear automatic sliding glass doors (09.jpg!)
    addBox(entrance, 8.0, 0.48, 0.64, CX, 3.52, 33.04, mats.bronze);
    addBox(entrance, 0.50, 3.74, 0.64, CX - 3.75, 1.87, 33.04, mats.bronze);
    addBox(entrance, 0.50, 3.74, 0.64, CX + 3.75, 1.87, 33.04, mats.bronze);
    // Upper retaining walls flanking G/F central entrance behind sunken S-wave waterfall pools (10.jpg!)
    addBox(entrance, 13.8, Y_PODIUM - 0.52, 1.8, CX - 13.6, (Y_PODIUM - 0.52) / 2, 35.9, mats.stone);
    addBox(entrance, 13.8, Y_PODIUM - 0.52, 1.8, CX + 13.6, (Y_PODIUM - 0.52) / 2, 35.9, mats.stone);

    // Curved cantilevered 1/F semicircular balcony overhang over G/F Exhibition Gallery entrance (09.jpg!)
    const balcR = 7.4;
    const balcCyl = new T.CylinderGeometry(balcR, balcR, 0.92, far ? 16 : 36, 1, false, -PI / 2, PI);
    const balcMesh = new T.Mesh(balcCyl, mats.stone);
    balcMesh.position.set(CX, Y_PODIUM - 0.50, 34.4);
    entrance.add(balcMesh);
    const balcTrim = new T.Mesh(new T.CylinderGeometry(balcR + 0.08, balcR + 0.08, 0.14, far ? 16 : 36, 1, false, -PI / 2, PI), mats.stoneTrim);
    balcTrim.position.set(CX, Y_PODIUM - 0.07, 34.4);
    entrance.add(balcTrim);
    const balcDisc = new T.Mesh(new T.CylinderGeometry(balcR, balcR, 0.12, far ? 16 : 36), mats.soffitMat);
    balcDisc.position.set(CX, Y_PODIUM - 0.90, 34.4);
    entrance.add(balcDisc);
    const balcTop = new T.Mesh(new T.CylinderGeometry(balcR - 0.12, balcR - 0.12, 0.06, far ? 16 : 36), mats.pavingPlaza);
    balcTop.position.set(CX, Y_PODIUM + 0.03, 34.4);
    ground.add(balcTop);

    // Distant fallback for sunken waterfall basins (detailed S-wave pools, rockery & waterfall curtains built in close/details.js)
    if (far) {
      for (const side of [-1, 1]) {
        addBox(entrance, 10.8, 0.72, 6.4, CX + side * 9.8, 0.36, 40.6, mats.stoneWarm);
        addBox(entrance, 9.8, 0.12, 5.4, CX + side * 9.8, 0.68, 40.6, mats.waterMat);
      }
    }

    // Two Symmetrical Grand Monumental Staircases climbing from Causeway Rd (z=52.8) to 1/F Plaza edge (z=36.0; top tread one riser below 4.90 coping -> zero flicker!)
    const stairW = 10.2;
    const stairSteps = far ? 8 : 24;
    for (const side of [-1, 1]) {
      const sx = CX + side * 17.75;
      for (let i = 0; i < stairSteps; i++) {
        const t = i / stairSteps;
        const t1 = (i + 1) / (stairSteps + 1);
        const yTop = t1 * Y_PODIUM;
        const zSpan = 16.8;
        const zFront = 52.8 - t * zSpan;
        const zDepth = zSpan / stairSteps + 0.18;
        pushInst("stairs", unitBox, mats.stairGranite, entrance, sx, yTop / 2, zFront - zDepth / 2, stairW, yTop, zDepth);
      }
      for (const cs of [-1, 1]) {
        const cxw = sx + cs * (stairW / 2 + 0.35);
        for (let k = 0; k < 4; k++) {
          const hWall = 1.5 + k * 1.18;
          const zSeg = 50.8 - k * 4.2;
          pushInst("cheek", unitBox, mats.stone, entrance, cxw, hWall / 2, zSeg, 0.64, hWall, 4.35);
          pushInst("cheek_cap", unitBox, mats.copingGranite, entrance, cxw, hWall + 0.06, zSeg, 0.72, 0.12, 4.42);
        }
      }
    }

    // SW Corner Circular Rotunda Balcony (x=+27.0, z=+39.8, R=4.05 m) — OPEN RIGHT SIDE over SW Exhibition Gallery Entrance (13.jpg, 15.jpg!)
    const rotX = 27.0, rotZ = 39.8, rotR = 4.05;
    // Sweeping dark-brown granite curved wall under left side of SW canopy connecting seamlessly into the left staircase planter wall (NO isolated round pier! 15.jpg)
    const swWallH = Y_PODIUM - 1.32;
    const swWallShape = new T.Shape();
    swWallShape.moveTo(21.4, -36.2);
    swWallShape.lineTo(26.15, -36.55);
    swWallShape.lineTo(26.25, -40.25);
    swWallShape.quadraticCurveTo(25.25, -41.55, 23.45, -42.15);
    swWallShape.quadraticCurveTo(22.20, -42.50, 21.40, -42.55);
    swWallShape.closePath();
    const swWallGeo = new T.ExtrudeGeometry(swWallShape, { depth: swWallH, bevelEnabled: false, curveSegments: far ? 6 : 16 });
    swWallGeo.rotateX(-PI / 2);
    const swWallMesh = new T.Mesh(swWallGeo, mats.plinthGranite);
    building.add(swWallMesh);
    // Curved low beige sandstone planter wall sweeping cleanly along the front of the dark-brown granite wall into the left staircase cheek (15.jpg!)
    const swPlanterShape = new T.Shape();
    swPlanterShape.moveTo(20.65, -41.75);
    swPlanterShape.quadraticCurveTo(23.8, -41.75, 26.45, -40.15);
    swPlanterShape.lineTo(26.95, -41.15);
    swPlanterShape.quadraticCurveTo(24.3, -43.35, 20.65, -43.55);
    swPlanterShape.closePath();
    const swPlanterGeo = new T.ExtrudeGeometry(swPlanterShape, { depth: 1.05, bevelEnabled: false, curveSegments: far ? 6 : 16 });
    swPlanterGeo.rotateX(-PI / 2);
    building.add(new T.Mesh(swPlanterGeo, mats.stoneWarm));
    const swCapGeo = new T.ExtrudeGeometry(swPlanterShape, { depth: 0.10, bevelEnabled: false, curveSegments: far ? 6 : 16 });
    swCapGeo.rotateX(-PI / 2);
    const swCapMesh = new T.Mesh(swCapGeo, mats.copingGranite);
    swCapMesh.position.y = 1.05;
    building.add(swCapMesh);
    // Slender cream round column framing right edge of open SW Exhibition Gallery entrance (15.jpg!)
    addCyl(building, 0.44, Y_PODIUM - 1.34, 29.85, (Y_PODIUM - 1.34) / 2, 36.85, mats.stoneTrim);
    addCyl(building, rotR, 1.32, rotX, Y_PODIUM - 0.70, rotZ, mats.stone);
    addCyl(building, rotR + 0.08, 0.14, rotX, Y_PODIUM - 0.07, rotZ, mats.stoneTrim);
    addCyl(ground, rotR - 0.14, 0.06, rotX, Y_PODIUM + 0.03, rotZ, mats.pavingPlaza);
    addBox(building, 7.6, 1.32, 7.2, rotX - 0.8, Y_PODIUM - 0.70, 36.2, mats.stone);
    addBox(ground, 7.2, 0.06, 7.2, rotX - 0.8, Y_PODIUM + 0.03, 36.2, mats.pavingPlaza);

    // SW Elevated 1/F Covered Walkway & Drop-Off Bridge toward Moreton Terrace (smooth level walkway — ZERO stray grey ramp! 14.jpg, 15.jpg)
    addBox(building, 11.4, 1.20, 6.6, 36.4, Y_PODIUM - 0.64, 19.6, mats.stone);
    addBox(building, 11.6, 0.16, 6.8, 36.4, Y_PODIUM - 0.08, 19.6, mats.stoneTrim);
    addBox(ground, 11.0, 0.06, 6.2, 36.4, Y_PODIUM + 0.03, 19.6, mats.pavingPlaza);
    // Clean level extension along West edge (z = 16.3 .. 27.0) connecting smoothly to the SW rotunda gallery terrace
    addBox(building, 5.2, 1.20, 11.8, 33.4, Y_PODIUM - 0.64, 28.4, mats.stone);
    addBox(ground, 4.8, 0.06, 11.4, 33.4, Y_PODIUM + 0.03, 28.4, mats.pavingPlaza);
    addCyl(building, 0.56, Y_PODIUM - 1.24, 40.8, (Y_PODIUM - 1.24) / 2, 19.6, mats.stoneWarm);
    addCyl(building, 0.50, Y_PODIUM - 1.24, 40.8, (Y_PODIUM - 1.24) / 2, 22.2, mats.stoneWarm);
    if (far) {
      // Simplified SW lift tower in distant map view (full transparent lift with rails/car/header/ramp built in close/details.js!)
      addBox(entrance, 3.0, Y_PODIUM + 3.4, 3.0, 35.4, (Y_PODIUM + 3.4) / 2, 23.4, mats.glass);
    }

    // NE Covered Footbridge Corridor, Grounded Elliptical Canopy Core Wall & Glazed Lift Tower (05.jpg, 08.jpg, 19.jpg, 20.jpg; OSM lift [-38.7, 46.13])
    // Footbridge deck (x=-36.3..-31.7, z=12.6..53.6) terminates cleanly inside Causeway Rd kerb with roof & truss aligned cleanly beside elliptical canopy (ZERO piercing!)
    addBox(building, 4.6, 0.64, 41.0, -34.0, Y_PODIUM - 0.34, 33.1, mats.stone);
    addBox(building, 4.76, 0.14, 41.2, -34.0, Y_PODIUM - 0.04, 33.1, mats.stainless);
    addBox(building, 4.30, 0.06, 40.6, -34.0, Y_PODIUM + 0.07, 33.1, mats.bridgeDeck);
    // White painted footbridge roof runs cleanly to z=53.6 over T-pier without intersecting elliptical canopy at x=-39.4!
    addBox(building, 4.9, 0.24, 40.8, -34.0, Y_PODIUM + 3.60, 33.2, mats.whitePainted);
    // Clean architectural stainless & dark-glass end portal frame terminating the footbridge cleanly behind Causeway Rd kerb (z=53.6)
    addBox(building, 4.84, 0.22, 0.26, -34.0, Y_PODIUM + 3.58, 53.62, mats.stainless);
    addBox(building, 4.84, 0.18, 0.24, -34.0, Y_PODIUM - 0.32, 53.62, mats.stainless);
    addBox(building, 0.16, 3.92, 0.20, -36.32, Y_PODIUM + 1.62, 53.62, mats.stainless);
    addBox(building, 0.16, 3.92, 0.20, -31.68, Y_PODIUM + 1.62, 53.62, mats.stainless);
    for (let pz = 17.5; pz <= 45.5; pz += 7.0) {
      pushInst("fb_pier", unitBox, mats.stoneWarm, building, -34.0, (Y_PODIUM - 0.64) / 2, pz, 1.32, Y_PODIUM - 0.64, 0.92);
      pushInst("fb_post", unitBox, mats.stainless, building, -36.2, Y_PODIUM + 1.80, pz, 0.15, 3.56, 0.15);
      pushInst("fb_post", unitBox, mats.stainless, building, -31.8, Y_PODIUM + 1.80, pz, 0.15, 3.56, 0.15);
    }
    // Smooth slim white-painted concrete elliptical canopy & grounded curved landing (centered at -39.4, 50.8, kissing footbridge cleanly at x=-36.25! 05.jpg, 19.jpg)
    const ellX = -39.4, ellZ = 50.8;
    const ellDeck = new T.Mesh(new T.CylinderGeometry(3.16, 3.16, 0.44, far ? 16 : 36), mats.whitePainted);
    ellDeck.scale.set(1.0, 1.0, 0.88);
    ellDeck.position.set(ellX, Y_PODIUM - 0.22, ellZ);
    building.add(ellDeck);
    const ellTop = new T.Mesh(new T.CylinderGeometry(3.06, 3.06, 0.06, far ? 16 : 36), mats.bridgeDeck);
    ellTop.scale.set(1.0, 1.0, 0.88);
    ellTop.position.set(ellX, Y_PODIUM + 0.07, ellZ);
    building.add(ellTop);
    // Clean neck bridge slab connecting elliptical landing to footbridge & NE lift tower
    addBox(building, 2.8, 0.44, 3.6, -37.2, Y_PODIUM - 0.22, 49.4, mats.whitePainted);
    addBox(building, 2.6, 0.06, 3.4, -37.2, Y_PODIUM + 0.07, 49.4, mats.bridgeDeck);
    const ellRoof = new T.Mesh(new T.CylinderGeometry(3.40, 3.34, 0.22, far ? 16 : 36), mats.whitePainted);
    ellRoof.scale.set(1.0, 1.0, 0.88);
    ellRoof.position.set(ellX, Y_PODIUM + 3.62, ellZ);
    building.add(ellRoof);
    const ellLip = new T.Mesh(new T.CylinderGeometry(3.46, 3.46, 0.08, far ? 16 : 36), mats.whitePainted);
    ellLip.scale.set(1.0, 1.0, 0.88);
    ellLip.position.set(ellX, Y_PODIUM + 3.76, ellZ);
    building.add(ellLip);
    // Two slender white painted round columns cleanly INSIDE curved glass balustrade supporting elliptical canopy (05.jpg!)
    // Grounded outer support pier at (-41.55, 50.8) + grounded stairwell core walls with circular portholes carry deck cleanly down to y=0 (ZERO column blocking portholes!)
    for (const [cx, cz] of [[-38.2, 51.8], [-40.5, 49.8]]) {
      addCyl(building, 0.21, 3.58, cx, Y_PODIUM + 1.80, cz, mats.whitePainted);
    }
    addCyl(building, 0.28, Y_PODIUM - 0.42, -41.55, (Y_PODIUM - 0.42) / 2, 50.8, mats.whitePainted);
    addCyl(building, 0.34, 0.40, -41.55, 0.20, 50.8, mats.plinthGranite);
    if (far) {
      // Simplified grounded stairwell core wall beneath elliptical landing on distant map tier (detailed porthole wall + grounded stairs in close/details.js!)
      addBox(building, 4.2, Y_PODIUM - 0.44, 2.8, -38.6, (Y_PODIUM - 0.44) / 2, 50.4, mats.whitePainted);
      addBox(entrance, 2.8, Y_PODIUM + 3.4, 2.8, -38.7, (Y_PODIUM + 3.4) / 2, 46.1, mats.glass);
    }

    // Rear (-Z) Elevated 1/F Podium Terrace overlooking Moreton Terrace Playground — SLENDER ROUND-COLUMN OPEN COLONNADE (17.jpg!)
    addBox(building, 64.0, Y_PODIUM - 0.65, 5.4, CX, (Y_PODIUM - 0.65) / 2, -28.0, mats.stoneWarm);
    addBox(building, 64.4, 1.05, 5.7, CX, 0.525, -28.0, mats.plinthGranite);
    for (let i = -3; i <= 3; i++) {
      pushInst("rear_gf_bay", unitBox, mats.glassDark, building, CX + i * 8.4, 2.25, -30.78, 6.2, 3.1, 0.22);
    }
    // Slender round sandstone columns along the rear ground arcade (z = -33.8, matching 17.jpg!)
    for (let i = -4; i <= 4; i++) {
      const px = CX + i * 7.6;
      pushInst("rear_gf_col", cylGeo, mats.stone, building, px, (Y_PODIUM - 0.60) / 2, -33.8, 0.48, Y_PODIUM - 0.60, 0.48);
      pushInst("rear_gf_plinth", cylGeo, mats.plinthGranite, building, px, 0.45, -33.8, 0.56, 0.90, 0.56);
    }
    addBox(building, 65.4, 0.58, 9.8, CX, Y_PODIUM - 0.33, -29.9, mats.stone);
    addBox(building, 65.8, 0.16, 10.0, CX, Y_PODIUM - 0.08, -29.9, mats.stoneTrim);
    addBox(ground, 64.6, 0.06, 9.1, CX, Y_PODIUM + 0.03, -29.9, mats.pavingPlaza);
    addBox(building, 5.4, Y_PODIUM, 7.6, 32.8, Y_PODIUM / 2, -29.6, mats.stone);
    addBox(building, 5.6, 1.05, 7.8, 32.8, 0.525, -29.6, mats.plinthGranite);
    addBox(building, 4.6, Y_PODIUM, 6.2, -37.2, Y_PODIUM / 2, -18.5, mats.stone);
    addBox(building, 4.8, 1.05, 6.4, -37.2, 0.525, -18.5, mats.plinthGranite);

    // -------------------------------------------------------------------------
    // 3. MAIN 12-STOREY BUILDING STRUCTURE (2/F .. 11/F, y = 4.90 .. 52.20 m)
    //    Central core is carved back at 1/F (y = 4.90 .. 9.00) so the 1/F Main Entrance Lobby has TRUE 14 m recessed architectural depth (06.jpg!)
    // -------------------------------------------------------------------------
    addBox(building, 25.2, Y_ROOF_DECK - 9.00, 34.4, CX, (Y_ROOF_DECK + 9.00) / 2, CZ, mats.stone);
    addBox(building, 25.2, 9.00 - Y_PODIUM, 24.2, CX, (9.00 + Y_PODIUM) / 2, -6.70, mats.stone);

    // B. Inner Flanking 2-Bay Sandstone Tower Piers
    for (const side of [-1, 1]) {
      const tx = CX + side * 17.30;
      addBox(building, 9.40, Y_ROOF_DECK - Y_PODIUM, 47.60, tx, (Y_ROOF_DECK + Y_PODIUM) / 2, CZ, mats.stone);
      addBox(building, 9.40, Y_MAIN_TOP - Y_ROOF_DECK, 4.4, tx, (Y_MAIN_TOP + Y_ROOF_DECK) / 2, 20.00, mats.stone);
      addBox(building, 9.40, Y_MAIN_TOP - Y_ROOF_DECK, 4.4, tx, (Y_MAIN_TOP + Y_ROOF_DECK) / 2, -23.20, mats.stone);
      addBox(building, 1.40, Y_MAIN_TOP - Y_ROOF_DECK, 47.60, CX + side * 21.30, (Y_MAIN_TOP + Y_ROOF_DECK) / 2, CZ, mats.stone);
    }

    // C. Central Lower Walls: Front 2/F-4/F 3-Storey Curtain Wall (above canopy) vs Rear 2 rows x 6 windows + 1/F-2/F Round-Column Colonnade!
    addBox(building, 25.2, Y_LOGGIA - 9.00, 2.2, CX, (Y_LOGGIA + 9.00) / 2, 20.65, mats.glass);
    // 1/F Recessed Main Entrance Lobby — DEEP 14m DARK WARM-LIT GRAND LOBBY behind transparent glass doors (06.jpg, eye-near 324°!)
    addBox(entrance, 24.4, 0.14, 14.4, CX, Y_PODIUM + 0.07, 12.6, mats.interiorFloor); // dark polished marble lobby floor
    addBox(entrance, 24.4, 4.10, 0.45, CX, Y_PODIUM + 2.05, 5.65, mats.interiorWall); // deep 14m warm walnut/travertine back lobby wall
    addBox(entrance, 0.45, 4.10, 14.2, CX - 12.1, Y_PODIUM + 2.05, 12.6, mats.interiorWall);
    addBox(entrance, 0.45, 4.10, 14.2, CX + 12.1, Y_PODIUM + 2.05, 12.6, mats.interiorWall);
    addBox(entrance, 24.4, 0.14, 14.4, CX, Y_PODIUM + 4.02, 12.6, mats.interiorCeil); // deep dark acoustic ceiling contrasting perspective rows of golden downlights!
    // Projecting 1/F Monumental Entrance Canopy ("香港中央圖書館 HONG KONG CENTRAL LIBRARY", y = 8.95 .. 13.10 m)
    addBox(entrance, 19.40, 4.15, 5.40, CX, Y_PODIUM + 6.13, 22.30, mats.stone);
    addBox(entrance, 19.56, 0.14, 5.52, CX, Y_PODIUM + 8.24, 22.34, mats.stoneTrim);
    addBox(entrance, 19.20, 0.14, 5.20, CX, Y_PODIUM + 4.05, 22.25, mats.soffitMat);
    const colGeo28 = new T.CylinderGeometry(1, 1, 1, far ? 12 : 28);
    for (const dx of [-8.25, -3.55, 3.55, 8.25]) {
      const cm = new T.Mesh(colGeo28, mats.stone);
      cm.scale.set(0.55, 4.10, 0.55);
      cm.position.set(CX + dx, Y_PODIUM + 2.05, 24.15);
      entrance.add(cm);
    }

    // Rear (-Z, 17.jpg): Slender round-column open 1/F-2/F recessed glazed colonnade (y=4.9..15.8) + 2-row 6-window sandstone band (y=15.8..24.0)!
    addBox(building, 25.2, 5.2, 0.35, CX, Y_PODIUM + 2.60, -22.20, mats.clearGlass); // 1/F open clear lobby glass
    addBox(building, 25.2, 0.24, 0.46, CX, Y_PODIUM + 0.12, -22.20, mats.mullion); // crisp bottom metallic base shoe trim
    addBox(building, 24.6, 5.0, 0.45, CX, Y_PODIUM + 2.50, -18.20, mats.interiorWall); // warmly lit dark rear 1/F interior wall
    addBox(building, 25.2, 5.3, 0.40, CX, Y_PODIUM + 8.05, -22.50, mats.glass); // 2/F deep blue-green recessed glass band
    addBox(building, 25.2, 0.48, 3.00, CX, Y_PODIUM + 5.35, -23.70, mats.stoneTrim); // 2/F intermediate gallery slab
    // Five slender round sandstone columns supporting the 3/F-4/F central sandstone facade (17.jpg!)
    for (const dx of [-10.5, -5.25, 0, 5.25, 10.5]) {
      pushInst("rear_col", cylGeo, mats.stone, building, CX + dx, Y_PODIUM + 5.45, -24.85, 0.48, 10.90, 0.48);
      pushInst("rear_col_pl", cylGeo, mats.plinthGranite, building, CX + dx, Y_PODIUM + 0.45, -24.85, 0.56, 0.90, 0.56);
    }
    // 3/F-4/F central sandstone wall (y = 15.80 .. 24.00 m -> carries 2 rows x 6 classical framed square windows!)
    addBox(building, 25.2, Y_LOGGIA - 15.80, 4.80, CX, (Y_LOGGIA + 15.80) / 2, -23.00, mats.stone);
    addBox(building, 25.8, 0.36, 0.65, CX, 15.85, -25.45, mats.stoneTrim);

    // D. BOTH Front (+Z) & Rear (-Z): 5/F-6/F Open Sky-Loggia, 7/F-9/F Arch Curtain Wall, 10/F-11/F Temple Portico
    for (const fz of [1, -1]) {
      const zFace = fz > 0 ? 22.20 : -25.40;
      const dir = fz;
      addBox(building, 25.4, 0.48, 7.2, CX, Y_LOGGIA - 0.22, zFace - dir * 3.6, mats.stone);
      addBox(building, 25.4, 0.38, 7.2, CX, Y_UPPER_GLASS + 0.08, zFace - dir * 3.6, mats.soffitMat);
      const atrR = 16.5;
      const atrCyl = new T.CylinderGeometry(atrR, atrR, Y_UPPER_GLASS - Y_LOGGIA - 0.1, far ? 16 : 28, 1, true, -0.72, 1.44);
      const atrMesh = new T.Mesh(atrCyl, mats.glassDark);
      atrMesh.position.set(CX, (Y_LOGGIA + Y_UPPER_GLASS) / 2, zFace - dir * (atrR + 3.6));
      if (dir < 0) atrMesh.rotation.y = PI;
      building.add(atrMesh);
      // Dark glazing recessed flush behind the 3 central emblem blocks (01.jpg, 11.jpg!)
      addBox(building, 25.2, 3.8, 0.35, CX, Y_UPPER_GLASS - 1.90, zFace - dir * 2.10, mats.glassDark);

      for (const cs of [-1, 1]) {
        const colX = CX + cs * 4.55;
        const colZ = zFace - dir * 1.15;
        addCyl(building, 0.70, Y_UPPER_GLASS - Y_LOGGIA, colX, (Y_LOGGIA + Y_UPPER_GLASS) / 2, colZ, mats.stone);
      }

      addBox(building, 25.4, 5.45, 4.2, CX, 35.18, zFace - dir * 3.05, mats.glass);
      addBox(building, 25.4, 0.92, 0.25, CX, 34.80, zFace - dir * 0.92, mats.glassDark);
      addBox(building, 25.4, 0.95, 0.35, CX, 32.92, zFace - dir * 0.90, mats.glassDark);
      const archGlass = new T.Mesh(new T.CylinderGeometry(3.98, 3.98, 0.8, far ? 14 : 24, 1, false, 0, PI), mats.glass);
      archGlass.rotation.z = PI / 2;
      archGlass.rotation.y = dir > 0 ? -PI / 2 : PI / 2;
      archGlass.position.set(CX, Y_ARCH_SPRING, zFace - dir * 1.25);
      building.add(archGlass);

      // Airtight semicircular-cutout sandstone arch spandrel wall behind gateway_arch mouldings (ZERO dark spandrel notches, preserves 3.82 m open arch probe!)
      const spShape = new T.Shape();
      spShape.moveTo(-12.68, 0.22);
      spShape.lineTo(-3.82, 0.22);
      spShape.absarc(0, 0, 3.82, PI - 0.06, 0.06, true);
      spShape.lineTo(12.68, 0.22);
      spShape.lineTo(12.68, 5.65);
      spShape.lineTo(-12.68, 5.65);
      spShape.closePath();
      const spGeo = new T.ExtrudeGeometry(spShape, { depth: 5.55, bevelEnabled: false, curveSegments: far ? 10 : 20 });
      const spMesh = new T.Mesh(spGeo, mats.stone);
      spMesh.position.set(CX, Y_ARCH_SPRING, dir > 0 ? zFace - 5.55 : zFace);
      building.add(spMesh);

      addBox(building, 4.55, Y_MAIN_TOP - Y_TEMPLE, 5.6, CX - 10.40, (Y_MAIN_TOP + Y_TEMPLE) / 2, zFace - dir * 2.80, mats.stone);
      addBox(building, 4.55, Y_MAIN_TOP - Y_TEMPLE, 5.6, CX + 10.40, (Y_MAIN_TOP + Y_TEMPLE) / 2, zFace - dir * 2.80, mats.stone);
      addBox(building, 16.4, 7.0, 3.2, CX, Y_TEMPLE + 4.0, zFace - dir * 1.85, mats.glass);
      addBox(building, 16.8, 1.65, 4.4, CX, Y_MAIN_TOP - 0.82, zFace - dir * 2.20, mats.stone);

      // Bold Triple-Stepped Classical Main Roof Cornice (線腳)
      addBox(building, 44.6, 0.28, 0.72, CX, Y_MAIN_TOP - 1.02, zFace + dir * 0.14, mats.stoneTrim);
      addBox(building, 45.0, 0.44, 1.10, CX, Y_MAIN_TOP - 0.56, zFace + dir * 0.28, mats.stoneTrim);
      addBox(building, 45.6, 0.50, 1.44, CX, Y_MAIN_TOP - 0.08, zFace + dir * 0.44, mats.stoneTrim);
      for (const sx of [-1, 1]) {
        if (fz > 0) {
          // Split front pier plinth around the two 1/F doorway portals (15.25 & 19.55) so doorways descend flush to the plaza! (11.jpg!)
          pushInst("pier_plinth", unitBox, mats.plinthGranite, building, CX + sx * 13.20, Y_PODIUM + 0.56, zFace + dir * 0.04, 1.25, 1.12, 0.22);
          pushInst("pier_plinth", unitBox, mats.plinthGranite, building, CX + sx * 17.40, Y_PODIUM + 0.56, zFace + dir * 0.04, 1.50, 1.12, 0.22);
          pushInst("pier_plinth", unitBox, mats.plinthGranite, building, CX + sx * 21.50, Y_PODIUM + 0.56, zFace + dir * 0.04, 1.10, 1.12, 0.22);
        } else {
          pushInst("pier_plinth", unitBox, mats.plinthGranite, building, CX + sx * 17.30, Y_PODIUM + 0.56, zFace + dir * 0.04, 9.52, 1.12, 0.22);
        }
      }
    }

    // E. Four Wraparound Corner Glass Wings (NE-Front, SW-Front, NE-Rear, SW-Rear)
    for (const sx of [-1, 1]) {
      const wx = CX + sx * 27.50;
      const xOuter = CX + sx * 33.00;
      for (const sz of [-1, 1]) {
        const wz = CZ + sz * 18.00;
        const zOuter = CZ + sz * 22.20;
        // Lower Glass Cube (2/F-4/F) + crisp dark aluminum bottom base shoe flashing!
        addBox(building, 11.0, Y_LOGGIA - Y_PODIUM, 8.40, wx, (Y_LOGGIA + Y_PODIUM) / 2, wz, mats.glass);
        addBox(building, 11.16, 0.24, 8.56, wx, Y_PODIUM + 0.12, wz, mats.mullion);
        for (const sy of [9.0, 12.8, 16.6, 20.4, 23.6]) {
          pushInst("w_span", unitBox, mats.glassDark, building, wx, sy, wz, 11.10, 0.58, 8.50);
        }
        // Mid 5/F-6/F Recessed Open Corner Sky-Terrace
        addBox(building, 7.6, Y_UPPER_GLASS - Y_LOGGIA, 5.0, CX + sx * 25.8, (Y_LOGGIA + Y_UPPER_GLASS) / 2, CZ + sz * 16.3, mats.glassDark);
        addBox(building, 11.1, 0.46, 8.50, wx, Y_LOGGIA - 0.20, wz, mats.stone);
        addBox(building, 11.1, 0.36, 8.50, wx, Y_UPPER_GLASS + 0.08, wz, mats.soffitMat);
        addCyl(building, 0.70, Y_UPPER_GLASS - Y_LOGGIA, xOuter - sx * 1.40, (Y_LOGGIA + Y_UPPER_GLASS) / 2, zOuter - sz * 1.40, mats.stone);

        // Upper Projecting Glass Cube (7/F-10/F)
        addBox(building, 11.0, 12.05, 8.40, wx, 38.48, wz, mats.glass);
        for (const sy of [32.9, 36.8, 40.6, 44.1]) {
          pushInst("w_span", unitBox, mats.glassDark, building, wx, sy, wz, 11.12, 0.68, 8.52);
        }

        // 11/F Sandstone Attic Crown & Triple-Stepped Wing Cornice
        addBox(building, 11.0, Y_WING_TOP - 44.50, 8.40, wx, 47.75, wz, mats.stone);
        addBox(building, 11.3, 0.30, 8.70, wx, 44.62, wz, mats.stoneTrim);
        addBox(building, 11.4, 0.36, 8.80, wx, Y_WING_TOP - 0.56, wz, mats.stoneTrim);
        addBox(building, 11.8, 0.52, 9.20, wx, Y_WING_TOP - 0.08, wz, mats.stoneTrim);
      }

      // Central Bridge & Outer End Pavilion Sandstone Block (y = 4.90 .. 50.20 m) + Stringcourses BETWEEN window rows!
      addBox(building, 15.8, Y_ROOF_DECK - Y_PODIUM, 27.60, CX + sx * 29.90, (Y_ROOF_DECK + Y_PODIUM) / 2, CZ, mats.stone);
      addBox(building, 4.8, 45.30, 23.00, CX + sx * 37.80, 27.55, CZ, mats.stone);
      addBox(building, 5.2, 0.32, 23.50, CX + sx * 37.80, 46.70, CZ, mats.stoneTrim); // cleanly between row 8 & row 9!
      addBox(building, 5.3, 0.38, 23.70, CX + sx * 37.80, 49.68, CZ, mats.stoneTrim);
      addBox(building, 5.7, 0.56, 24.10, CX + sx * 37.80, 50.14, CZ, mats.stoneTrim);
      addBox(building, 5.5, 0.52, 28.40, CX + sx * 35.40, Y_WING_TOP - 0.10, CZ, mats.stoneTrim);
      // 5/F & 7/F end stringcourses placed strictly BETWEEN evenly-spaced sideWinY rows (23.45 & 31.25 — NEVER cutting a window or leaving a gap!)
      addBox(building, 5.1, 0.24, 23.35, CX + sx * 37.80, 23.45, CZ, mats.stoneTrim);
      addBox(building, 5.1, 0.24, 23.35, CX + sx * 37.80, 31.25, CZ, mats.stoneTrim);

      // Four Outer Corner RECESSED FLAT CHAMFERED Dark Blue-Green Curtain-Wall Glass Slots (01.jpg, 04.jpg, 05.jpg, 16.jpg — NO protruding cyan cylinders!)
      for (const sz of [-1, 1]) {
        const slotGlass = new T.Mesh(unitBox, mats.glass);
        slotGlass.scale.set(2.35, 39.8, 0.55);
        slotGlass.position.set(CX + sx * 35.80, 25.0, CZ + sz * 13.40);
        slotGlass.rotation.y = (sx * sz > 0 ? -PI / 4 : PI / 4);
        building.add(slotGlass);
        // Outer narrow flanking stone pier carrying 10 vertical carved square relief plaques!
        addBox(building, 2.25, 46.1, 2.25, CX + sx * 37.25, 27.95, CZ + sz * 12.15, mats.stone);
      }
    }

    // EAST (-X, Sports Ground) Central Vertical Dark-Louvered Service Slot + LIGHT CARVED STONE EMBLEM BLOCK at 11/F (16.jpg!)
    addBox(building, 0.45, 39.2, 1.56, CX - 40.25, 25.0, CZ, mats.louvreDark);
    addBox(building, 0.54, 39.4, 0.26, CX - 40.28, 25.0, CZ - 0.88, mats.stoneTrim);
    addBox(building, 0.54, 39.4, 0.26, CX - 40.28, 25.0, CZ + 0.88, mats.stoneTrim);
    // Light carved stone square emblem block atop East louver shaft (bold carved medallion, NOT a black hole! 16.jpg!)
    addBox(building, 0.68, 2.75, 2.75, CX - 40.32, 47.85, CZ, mats.stoneTrim);
    addBox(building, 0.78, 1.92, 1.92, CX - 40.38, 47.85, CZ, mats.stoneDark);
    addBox(building, 0.84, 1.62, 1.62, CX - 40.42, 47.85, CZ, mats.stoneWarm);
    const eMed = new T.Mesh(cylGeo, mats.stoneTrim);
    eMed.scale.set(0.66, 0.26, 0.66);
    eMed.rotation.z = PI / 2;
    eMed.position.set(CX - 40.82, 47.85, CZ);
    building.add(eMed);

    // WEST (+X, Moreton Terrace) Articulated End Elevation: projecting vertical glass bay + dark louver slot + light carved stone emblem (03.jpg, 04.jpg!)
    addBox(building, 1.45, 39.2, 4.4, CX + 40.45, 25.2, CZ + 5.8, mats.stone);
    addBox(building, 1.72, 37.4, 3.2, CX + 40.62, 25.0, CZ + 5.8, mats.glass);
    addBox(building, 1.78, 0.42, 4.7, CX + 40.55, 44.82, CZ + 5.8, mats.stoneTrim);
    addBox(building, 0.45, 39.2, 1.50, CX + 40.25, 25.0, CZ - 1.6, mats.louvreDark);
    addBox(building, 0.54, 39.4, 0.24, CX + 40.28, 25.0, CZ - 2.44, mats.stoneTrim);
    addBox(building, 0.54, 39.4, 0.24, CX + 40.28, 25.0, CZ - 0.76, mats.stoneTrim);
    addBox(building, 0.62, 2.55, 2.45, CX + 40.30, 47.7, CZ - 1.6, mats.stoneTrim);
    addBox(building, 0.72, 1.70, 1.70, CX + 40.36, 47.7, CZ - 1.6, mats.stoneWarm);

    // -------------------------------------------------------------------------
    // 4. DISTANT ("map") SIMPLIFIED SILHOUETTES (ZERO close/*.js leakage!)
    // -------------------------------------------------------------------------
    if (far) {
      for (const fz of [1, -1]) {
        const zFace = fz > 0 ? 22.20 : -25.40;
        const dir = fz;
        addBox(building, 16.8, 1.0, 2.2, CX, Y_TEMPLE + 0.5, zFace + dir * 1.0, mats.stoneTrim);
        for (const dx of [-6.8, -4.8, -2.7, 2.7, 4.8, 6.8]) {
          pushInst("far_col", cylGeo, mats.stoneTrim, building, CX + dx, Y_TEMPLE + 4.0, zFace + dir * 1.3, 0.36, 5.9, 0.36);
        }
        addBox(building, 17.6, 1.7, 2.4, CX, Y_TEMPLE + 7.9, zFace + dir * 1.1, mats.stoneTrim);
        const pedShape = new T.Shape();
        pedShape.moveTo(-8.9, 0); pedShape.lineTo(8.9, 0); pedShape.lineTo(0, 4.7); pedShape.closePath();
        const pedGeo = new T.ExtrudeGeometry(pedShape, { depth: 2.5, bevelEnabled: false });
        const pedMesh = new T.Mesh(pedGeo, mats.stoneTrim);
        pedMesh.position.set(CX, Y_TEMPLE + 8.8, zFace + (dir > 0 ? -0.2 : -2.3));
        building.add(pedMesh);

        addBox(building, 8.5, 1.3, 1.9, CX - 8.6, Y_ARCH_SPRING + 0.3, zFace + dir * 0.9, mats.stoneTrim);
        addBox(building, 8.5, 1.3, 1.9, CX + 8.6, Y_ARCH_SPRING + 0.3, zFace + dir * 0.9, mats.stoneTrim);
        addBox(building, 2.6, 2.1, 2.4, CX, Y_ARCH_SPRING + 4.5, zFace + dir * 1.2, mats.stoneTrim);

        for (const dx of [-8.65, 0, 8.65]) {
          pushInst("far_emb", unitBox, mats.stoneTrim, building, CX + dx, 30.60, zFace - dir * 0.1, 4.4, 3.65, 2.0);
        }
        for (const sx of [-1, 1]) {
          pushInst("far_emb", unitBox, mats.stoneTrim, building, CX + sx * 27.3, 30.60, CZ + dir * 20.6, 4.4, 3.65, 2.0);
        }
      }
      addCyl(entrance, 4.15, 0.92, CX, Y_PODIUM + 0.46, 28.2, mats.fountainGranite);
      const farGlobe = new T.Mesh(new T.SphereGeometry(1.06, 14, 10), mats.bronze);
      farGlobe.position.set(CX, Y_PODIUM + 2.98, 28.2);
      entrance.add(farGlobe);

      const winY = [10.2, 14.1, 18.0, 21.9, 26.1, 30.2, 34.7, 40.48, 44.6, 48.8];
      for (const fz of [1, -1]) {
        const zW = fz > 0 ? 22.28 : -25.48;
        for (let r = 0; r < winY.length; r++) {
          const y = winY[r];
          const cols = r === 7 ? [-19.55, -15.25, -10.95, -6.70, 6.70, 10.95, 15.25, 19.55]
            : r >= 8 ? [-19.55, -15.25, -10.95, 10.95, 15.25, 19.55]
            : (fz < 0 && (r === 2 || r === 3)) ? [-19.55, -15.25, -10.25, -6.15, -2.05, 2.05, 6.15, 10.25, 15.25, 19.55]
            : [-19.55, -15.25, 15.25, 19.55];
          for (const dx of cols) {
            pushInst("far_win", unitBox, mats.glassWin, building, CX + dx, y, zW, 2.02, 2.02, 0.16);
          }
        }
      }
      const sideWinY = [9.8, 13.7, 17.6, 21.5, 25.4, 29.3, 33.2, 37.1, 41.0, 44.9];
      for (let r = 0; r < sideWinY.length; r++) {
        const y = sideWinY[r];
        for (const dz of [-8.2, -5.9, 5.9, 8.2]) {
          pushInst("far_win_s", unitBox, mats.glassWin, building, CX - 40.28, y, CZ + dz, 0.16, 1.48, 1.48);
        }
        for (const dz of [-8.4, -6.0, -3.7, 9.6]) {
          pushInst("far_win_s", unitBox, mats.glassWin, building, CX + 40.28, y, CZ + dz, 0.16, 1.48, 1.48);
        }
      }
      addBox(roof, 15.5, 3.8, 12.2, CX - 13.0, Y_ROOF_DECK + 1.9, CZ - 2.0, mats.roofLight);
      addBox(roof, 23.0, 0.35, 9.5, CX - 2.5, Y_ROOF_DECK + 0.18, CZ + 7.2, mats.foliageMat);
      // Lightweight distant landmark trees on map tier (full broadleaf canopy built via HK_PROPS.garden in close/landscape.js)
      const crownGeo = new T.DodecahedronGeometry(1, 1);
      for (const [tx, tz, h, rC] of [
        [38.2, 41.0, 12.8, 5.4], [-24.0, 52.4, 11.2, 4.4], [24.6, 52.2, 10.4, 4.2],
        [-42.2, -18.0, 12.2, 4.8], [-42.2, -6.0, 12.6, 5.0], [-42.2, 6.0, 11.8, 4.6]
      ]) {
        pushInst("far_trunk", cylGeo, mats.stoneDark, ground, tx, h * 0.28, tz, 0.34, h * 0.56, 0.34);
        pushInst("far_crown", crownGeo, mats.foliageMat, ground, tx, h * 0.72, tz, rC, h * 0.34, rC);
      }
    }

    flushBatches();

    // -------------------------------------------------------------------------
    // 5. CLOSE EXTERIOR & VIEWER DETAILS (close/details.js + close/landscape.js + 8 Blender recipes!)
    // -------------------------------------------------------------------------
    let nightCtrl = null;
    if (!far) {
      const ctx = {
        T, hk, detail, atlas, root, ground, building, entrance, roof, nightGroup,
        CX, CZ, Y_PODIUM, Y_LOGGIA, Y_UPPER_GLASS, Y_ARCH_SPRING, Y_TEMPLE, Y_WING_TOP, Y_MAIN_TOP, Y_ROOF_DECK,
        mats, matCtrl
      };
      if (typeof window.buildCentralLibraryClose === "function") {
        nightCtrl = window.buildCentralLibraryClose(ctx);
      }
      if (typeof window.buildCentralLibraryLandscape === "function") {
        window.buildCentralLibraryLandscape(ctx);
      }
    }

    // -------------------------------------------------------------------------
    // 6. CAMERA VIEWS & NIGHT PREVIEW TOGGLE
    // -------------------------------------------------------------------------
    root.userData.detailViews = {
      orbit: {
        target: [CX, 24, 5],
        theta: 0.48,
        phi: 1.16,
        span: 94,
        frameWidth: 124,
        mobile: { span: 104, frameWidth: 128 }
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
        target: [18, 22, 14],
        theta: 0.96,
        phi: 1.31,
        distance: 98,
        fieldOfView: 44,
        mobile: { distance: 118, fieldOfView: 48 }
      },
      east: {
        target: [-26, 24, 2],
        theta: -1.12,
        phi: 1.32,
        distance: 96,
        fieldOfView: 44,
        mobile: { distance: 118, fieldOfView: 48 }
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
        exposure: 0.94,
        note: "香港中央圖書館夜景 · 知識之門拱門與噴水池暖光",
        mobile: { distance: 132, fieldOfView: 48 }
      }
    };

    root.userData.setPreviewView = id => {
      const isNight = id === "night";
      nightGroup.visible = isNight;
      hk.strength.value = isNight ? 0.14 : 1.0;
      if (matCtrl) matCtrl.setNight(isNight);
      if (nightCtrl) nightCtrl.setNight(isNight);
    };

    hk.finish();
    return root;
  };
})();
