(() => {
  const PI = Math.PI;

  // Close landscape, street context, smooth dark-map perimeter fade, deep-bark broadleaf Hong Kong trees
  // (ZERO aerial roots or buttress roots piercing lattice/railings, ZERO white-edge leaf frost!),
  // granite-curbed tree pits, red-yellow variegated Croton fountain pots, S-wave aquatic reeds & stepped hedges.
  // Uses official HK_PROPS.garden and HK_PROPS.roadside (both declared in landmark.json "props").
  window.buildCentralLibraryLandscape = ctx => {
    const { T, hk, atlas, ground, building, entrance, roof, CX, CZ, Y_PODIUM, Y_LOGGIA, Y_ROOF_DECK, mats } = ctx;
    const P = window.HK_PROPS;
    const V = (x, y, z) => new T.Vector3(x, y, z);

    // -------------------------------------------------------------------------
    // 1. FEATHERED GROUND PAVING & CAUSEWAY ROAD (ZERO HARD-EDGED SLAB ON DARK MAP!)
    // -------------------------------------------------------------------------
    const addGroundPlane = (w, l, x, y, z, mat, isStudioExt = false) => {
      const m = new T.Mesh(new T.PlaneGeometry(w, l, 1, 1).rotateX(-PI / 2), mat);
      m.position.set(x, y, z);
      if (isStudioExt) m.name = "studio_only_road_extension";
      m.renderOrder = -0.2;
      ground.add(m);
      return m;
    };
    const gxW = atlas ? 89.0 : 97.0;
    const gzBack = atlas ? -41.5 : -44.2;
    const gzKerb = 54.6;
    addGroundPlane(gxW, gzKerb - gzBack, 0.4, 0.0, (gzBack + gzKerb) / 2, mats.pavingGnd);

    const kerb = new T.Mesh(new T.BoxGeometry(atlas ? 84.0 : 90.0, 0.16, 0.28), mats.copingGranite);
    kerb.position.set(0.4, -0.07, gzKerb - 0.12);
    ground.add(kerb);
    const roadFar = atlas ? 60.0 : 66.8;
    addGroundPlane(atlas ? 89.0 : 98.0, roadFar - gzKerb, 0.4, -0.14, (gzKerb + roadFar) / 2, mats.roadMat, !atlas);

    // -------------------------------------------------------------------------
    // 2. CAUSEWAY ROAD CONTINUOUS PEDESTRIAN RAILINGS & STREET FURNITURE via HK_PROPS.roadside (08.jpg, 09.jpg)
    // -------------------------------------------------------------------------
    const r = P.roadside({ hk, group: ground, seed: "central-library" });
    // Continuous silver HK pedestrian railings along Causeway Road kerb with clean openings only at stairs & escalators (08.jpg!)
    for (const [x0, x1] of [[-41.5, -24.8], [-21.2, -5.0], [1.4, 14.0], [19.5, 41.0]]) {
      r.rail([[x0, 54.15], [x1, 54.15]], { y: 0.0 });
    }
    // Yellow tactile paving at flush G/F Exhibition Gallery entrance, staircase feet & SW lift
    r.tactile(CX - 2.4, 34.4, { y: 0.01, count: 12, turn: 0 });
    r.tactile(CX - 1.6, 41.6, { y: 0.01, count: 8, turn: 0 });
    r.tactile(CX - 17.75 - 2.0, 53.2, { y: 0.01, count: 10, turn: 0 });
    r.tactile(CX + 17.75 - 2.0, 53.2, { y: 0.01, count: 10, turn: 0 });
    r.tactile(35.0, 27.6, { y: 0.01, count: 8, turn: PI / 2 });
    // Street lamps along Causeway Road kerb
    for (const lx of [-34.0, -10.0, 14.0, 36.5]) {
      r.lamp(lx, 53.8, 0, { y: 0.0, height: 8.8, reach: 1.5 });
    }
    for (const gx of [-32.0, -18.0, -2.0, 14.0, 29.0]) {
      r.grate(gx, 54.92, { y: -0.14, turn: 0 });
    }
    for (const [cx, cz] of [[-22.0, 52.4], [2.5, 52.6], [28.0, 51.8], [39.5, 29.0], [-39.0, 35.0]]) {
      r.cover(cx, cz, { y: 0.0, size: 0.68 });
    }
    // Litter bins positioned cleanly away from all trees & tree pits
    r.bin(-21.6, 53.3, PI, { y: 0.0, color: 0xc5821e });
    r.bin(21.4, 53.3, PI, { y: 0.0, color: 0xc5821e });
    r.bin(36.0, 35.8, -PI / 2, { y: 0.0, color: 0xc5821e });
    // Causeway Road double yellow kerb lines & dashed lane markings
    r.line([[-40.0, 54.95], [40.5, 54.95]], { y: -0.14, color: "yellow", width: 0.10 });
    r.line([[-40.0, 55.18], [40.5, 55.18]], { y: -0.14, color: "yellow", width: 0.10 });
    r.line([[-40.0, 58.35], [40.5, 58.35]], { y: -0.14, color: "white", width: 0.12, dash: 2.2, gap: 3.8 });
    if (!atlas) {
      r.line([[-42.0, 62.10], [42.0, 62.10]], { y: -0.14, color: "white", width: 0.12, dash: 2.2, gap: 3.8 });
    }
    r.finish("roadside");

    // Clean Causeway Road Bus Stop Shelter (ZERO unverified text!)
    const shelterG = new T.Group();
    const shFrame = mats.mullion;
    const shRoof = new T.Mesh(new T.BoxGeometry(10.6, 0.14, 1.85), mats.stainless);
    shRoof.position.set(28.5, 2.72, 53.45);
    shelterG.add(shRoof);
    for (const px of [23.6, 26.8, 30.2, 33.4]) {
      const p = new T.Mesh(new T.BoxGeometry(0.11, 2.68, 0.11), shFrame);
      p.position.set(px, 1.34, 52.85);
      shelterG.add(p);
    }
    const shGlass = new T.Mesh(new T.BoxGeometry(6.6, 1.85, 0.04), mats.clearGlass);
    shGlass.position.set(26.9, 1.38, 52.85);
    shelterG.add(shGlass);
    const adTex = hk.canvas(256, 320, (c, w, h) => {
      const g = c.createLinearGradient(0, 0, 0, h);
      g.addColorStop(0, "#2f7da8"); g.addColorStop(0.55, "#b7dce2"); g.addColorStop(1, "#3d7a57");
      c.fillStyle = g; c.fillRect(0, 0, w, h);
      c.fillStyle = "#f2cf5b"; c.beginPath(); c.arc(w * 0.68, h * 0.28, 34, 0, PI * 2); c.fill();
      c.fillStyle = "#2b634a"; c.beginPath(); c.moveTo(0, h); c.quadraticCurveTo(w * 0.4, h * 0.56, w, h * 0.78); c.lineTo(w, h); c.fill();
    });
    const shBox = new T.Mesh(new T.BoxGeometry(1.45, 1.85, 0.18), shFrame);
    shBox.position.set(31.8, 1.32, 52.85);
    shelterG.add(shBox);
    const shArt = new T.Mesh(new T.PlaneGeometry(1.26, 1.65), new T.MeshStandardMaterial({ map: adTex, roughness: 0.35 }));
    shArt.position.set(31.8, 1.32, 52.975);
    shelterG.add(shArt);
    ground.add(shelterG);

    // -------------------------------------------------------------------------
    // 3. SW CORNER WHITE-LATTICE GRAVEL GARDEN BED & BLACK GRANITE STATUE PLINTH (13.jpg, 14.jpg!)
    // -------------------------------------------------------------------------
    const swBedX = 38.2, swBedZ = 41.2, swBedW = 6.2, swBedD = 5.4;
    const swCurb = new T.Mesh(new T.BoxGeometry(swBedW, 0.24, swBedD), mats.copingGranite);
    swCurb.position.set(swBedX, 0.12, swBedZ);
    ground.add(swCurb);
    const swGravel = new T.Mesh(new T.BoxGeometry(swBedW - 0.35, 0.28, swBedD - 0.35), mats.gravelMat);
    swGravel.position.set(swBedX, 0.14, swBedZ);
    ground.add(swGravel);
    const latTex = hk.canvas(256, 64, (c, w, h) => {
      c.clearRect(0, 0, w, h);
      c.strokeStyle = "#ece8df"; c.lineWidth = 6;
      for (let x = -64; x < w + 64; x += 28) {
        c.beginPath(); c.moveTo(x, 0); c.lineTo(x + h, h); c.stroke();
        c.beginPath(); c.moveTo(x + h, 0); c.lineTo(x, h); c.stroke();
      }
      c.fillStyle = "#e6e2d8"; c.fillRect(0, 0, w, 6); c.fillRect(0, h - 6, w, 6);
    });
    latTex.wrapS = T.RepeatWrapping; latTex.repeat.set(3, 1);
    const latMat = new T.MeshStandardMaterial({ map: latTex, alphaTest: 0.35, side: T.DoubleSide, roughness: 0.82 });
    for (const [fx, fz, fw, ry] of [
      [swBedX, swBedZ + swBedD / 2, swBedW, 0],
      [swBedX, swBedZ - swBedD / 2, swBedW, 0],
      [swBedX - swBedW / 2, swBedZ, swBedD, PI / 2],
      [swBedX + swBedW / 2, swBedZ, swBedD, PI / 2]
    ]) {
      const f = new T.Mesh(new T.PlaneGeometry(fw, 0.56), latMat);
      f.position.set(fx, 0.50, fz);
      f.rotation.y = ry;
      ground.add(f);
    }
    // Polished black granite plinth supporting the Reading Children bronze statue (clReadingChildren in close/details.js! 14.jpg!)
    const swPlinth = new T.Mesh(new T.BoxGeometry(2.45, 0.58, 0.88), mats.blackGranite);
    swPlinth.position.set(38.6, 0.29, 44.35);
    swPlinth.rotation.y = 0.25;
    ground.add(swPlinth);

    // -------------------------------------------------------------------------
    // 4. GRANITE-CURBED SIDEWALK TREE PITS (05.jpg, 08.jpg, 16.jpg, eye-street 54°!)
    // -------------------------------------------------------------------------
    const pitGeo = new T.BoxGeometry(1, 1, 1);
    const addTreePit = (x, z, s = 1.9) => {
      const curb = new T.Mesh(pitGeo, mats.copingGranite);
      curb.scale.set(s, 0.14, s);
      curb.position.set(x, 0.07, z);
      ground.add(curb);
      const soil = new T.Mesh(pitGeo, mats.soilMat);
      soil.scale.set(s - 0.28, 0.19, s - 0.28);
      soil.position.set(x, 0.095, z);
      ground.add(soil);
    };

    // -------------------------------------------------------------------------
    // 5. DEEP-BARK BROADLEAF TREES, OVERFLOWING PLANTERS, CROTON POTS & ROOF GARDEN via HK_PROPS.garden!
    //    ZERO aerial roots, ZERO buttress roots piercing lattice/railings, ZERO frosted white leaf fringe!
    // -------------------------------------------------------------------------
    const k = P.garden({ group: ground, seed: "central-library" });
    const rng = hk.rng(662026);
    const leafBase = new T.MeshStandardMaterial({ color: 0x24361c, roughness: 0.94 });
    const coreGeo = new T.BoxGeometry(1, 1, 1);

    function plantBed(gKit, targetGroup, x0, x1, z0, z1, y0, h, { step = 0.34, flowers = false, tint = [0.78, 0.94, 0.56] } = {}) {
      const w = x1 - x0, d = z1 - z0;
      const core = new T.Mesh(coreGeo, leafBase);
      core.scale.set(Math.max(0.2, w - 0.16), h * 0.76, Math.max(0.2, d - 0.16));
      core.position.set((x0 + x1) / 2, y0 + h * 0.38, (z0 + z1) / 2);
      targetGroup.add(core);
      const nx = Math.max(2, Math.ceil(w / step));
      const nz = Math.max(2, Math.ceil(d / step));
      for (let ix = 0; ix < nx; ix++) {
        for (let iz = 0; iz < nz; iz++) {
          const px = x0 + (ix + 0.15 + rng() * 0.7) * w / nx;
          const pz = z0 + (iz + 0.15 + rng() * 0.7) * d / nz;
          const py = y0 + h * (0.55 + rng() * 0.55);
          const fresh = rng() < 0.28;
          const tCol = fresh ? [1.18, 1.16, 0.52] : tint;
          const s = 0.42 + rng() * 0.26;
          gKit.card(
            V(px, py, pz),
            V(rng() - 0.5, 0.35 + rng() * 0.6, rng() - 0.5).normalize(),
            V(rng() - 0.5, 1.0, rng() - 0.5).normalize(),
            s, s,
            rng() < 0.55 ? "big" : "box",
            V(0, 1, 0),
            tCol.map(c => c * (0.76 + 0.38 * rng())),
            rng
          );
          if (flowers && rng() < 0.16) {
            gKit.clump(px, y0 + h * 0.72, pz, rng() < 0.65 ? "orange" : "white", 0.32 + rng() * 0.18, { count: 3, seed: ix * 31 + iz * 17 });
          }
        }
      }
      for (let ix = 0; ix < nx; ix++) {
        const px = x0 + (ix + 0.5) * w / nx;
        for (const sz of [z0, z1]) {
          const s = 0.38 + rng() * 0.22;
          gKit.card(V(px, y0 + h * 0.48, sz), V(0, 0.2, sz > (z0 + z1) / 2 ? 1 : -1), V(rng() - 0.5, 1, 0).normalize(),
            s, s, "box", V(0, 0.4, sz > (z0 + z1) / 2 ? 0.9 : -0.9), tint.map(c => c * (0.70 + 0.30 * rng())), rng);
        }
      }
    }

    // A. Monumental Non-Aerial-Root Broadleaf Trees cleanly seated in beds & curb-framed tree pits (14.jpg, 08.jpg, 03.jpg!)
    // SW Corner giant mature dark-bark broadleaf tree cleanly centered inside white-lattice gravel bed (ZERO roots piercing lattice! 14.jpg)
    k.broadleaf(38.2, 0.22, 41.0, 14.0, { kind: "big", spread: 14.2, base: 0.34, stems: 1, seed: 17 });
    hk.contact(ground, 38.2, 0.28, 41.0, 9.4, 9.4, 0.26);
    // Low manicured green shrub border hugging the inside of the SW white-lattice planter (14.jpg!)
    plantBed(k, ground, swBedX - 2.9, swBedX + 2.9, swBedZ + 2.0, swBedZ + 2.55, 0.28, 0.44, { step: 0.45, flowers: true });
    plantBed(k, ground, swBedX - 2.9, swBedX - 2.25, swBedZ - 2.3, swBedZ + 2.3, 0.28, 0.44, { step: 0.45, flowers: true });
    // NE Staircase tall straight-trunk broadleaf street tree inside curb-framed soil tree pit (08.jpg! ZERO roots piercing railings/bin!)
    addTreePit(-24.0, 52.4, 1.85);
    k.broadleaf(-24.0, 0.12, 52.4, 12.2, { kind: "big", spread: 10.4, base: 0.38, stems: 1, seed: 23 });
    hk.contact(ground, -24.0, 0.04, 52.4, 7.6, 7.6, 0.26);
    // SW Causeway Road kerb mature broadleaf tree inside curb-framed soil tree pit (03.jpg)
    addTreePit(24.6, 52.2, 1.85);
    k.broadleaf(24.6, 0.12, 52.2, 10.8, { kind: "big", spread: 9.8, base: 0.36, stems: 1, seed: 37 });
    hk.contact(ground, 24.6, 0.04, 52.2, 7.2, 7.2, 0.24);

    // Front 1/F Plaza Trees & Graceful Accent Trees (06.jpg, 08.jpg, 13.jpg, 15.jpg)
    k.broadleaf(CX - 11.6, Y_PODIUM + 0.16, 28.4, 5.8, { kind: "airy", spread: 4.4, base: 0.42, seed: 101 });
    k.broadleaf(CX + 11.6, Y_PODIUM + 0.16, 28.4, 5.6, { kind: "airy", spread: 4.2, base: 0.42, seed: 102 });
    k.broadleaf(22.6, 0.25, 42.6, 6.0, { kind: "airy", spread: 4.6, base: 0.38, seed: 108 });
    k.broadleaf(-26.2, 2.95, 41.0, 5.8, { kind: "feather", spread: 4.5, base: 0.35, seed: 109 });

    // B. Sunken S-Wave Waterfall Aquatic Reeds, Ferns & Upper Stepped Overflowing Hedges (10.jpg, 08.jpg!)
    for (const side of [-1, 1]) {
      const ux = CX + side * 11.2;
      plantBed(k, ground, ux - 3.2, ux + 3.2, 33.75, 34.95, Y_PODIUM + 0.54, 0.72, { step: 0.34, flowers: true });
      // Lush overflowing green hedge atop upper waterfall retaining ledge at y = 2.52 m (10.jpg!)
      const wx = CX + side * 9.5;
      plantBed(k, ground, wx - 4.0, wx + 4.0, 36.75, 38.45, 2.54, 0.72, { step: 0.34, flowers: true });
      // Tall aquatic reeds & lakeside grasses sprouting among the sunken dark rockery ledges (strictly inside S-wave wall! 10.jpg!)
      for (const [rxOff, rzPos, sz, sd] of [[6.4, 41.0, 0.90, 41], [8.1, 40.4, 1.02, 42], [10.4, 41.1, 0.88, 43], [11.8, 40.5, 0.82, 44]]) {
        k.clump(CX + side * rxOff, 0.46, rzPos, "grass", sz, { count: 4, seed: sd + (side > 0 ? 10 : 0) });
        k.fern(CX + side * (rxOff - 0.5), 0.52, rzPos - 0.5, 0.68, { fronds: 7, seed: sd + 20 + (side > 0 ? 10 : 0) });
      }
      // 3-tier stepped side planters flanking stairs & escalators (08.jpg!)
      for (let st = 0; st < 3; st++) {
        const yB = 0.72 + st * 1.18;
        const zP = 49.5 - st * 4.3;
        const cxP = CX + side * 24.5;
        plantBed(k, ground, cxP - 1.35, cxP + 1.35, zP - 1.95, zP + 1.95, yB + 0.04, 0.68, { step: 0.42, flowers: true });
        if (st === 0) {
          k.broadleaf(cxP, yB + 0.05, zP + 0.6, 1.45, { kind: "shrub", spread: 1.5, seed: 510 + side });
        }
      }
    }
    // Lush manicured green shrub border nestled inside the curved SW beige planter wall in front of the dark-brown granite wall (15.jpg!)
    for (const [px, pz, sz, sd] of [[21.9, 42.6, 0.72, 901], [23.0, 42.5, 0.68, 902], [24.1, 42.2, 0.66, 903], [25.1, 41.7, 0.62, 904], [26.0, 41.1, 0.58, 905]]) {
      k.broadleaf(px, 1.10, pz, sz, { kind: "shrub", spread: 1.05, seed: sd });
    }

    // C. SW Corner White-Lattice Flowerbed Potted Flowering Shrubs (13.jpg, 14.jpg!)
    const potGeo = new T.CylinderGeometry(0.22, 0.16, 0.38, 10);
    const terraPot = new T.MeshStandardMaterial({ color: 0x9b543b, roughness: 0.84 });
    const swPots = [];
    for (let i = 0; i < 10; i++) {
      swPots.push([swBedX - 2.6 + i * 0.58, swBedZ + 2.15]);
      swPots.push([swBedX - 2.6 + i * 0.58, swBedZ - 2.15]);
    }
    for (let i = 1; i < 7; i++) {
      swPots.push([swBedX - 2.6, swBedZ - 2.15 + i * 0.62]);
      swPots.push([swBedX + 2.6, swBedZ - 2.15 + i * 0.62]);
    }
    const swPotInst = new T.InstancedMesh(potGeo, terraPot, swPots.length);
    const dm = new T.Object3D();
    swPots.forEach(([px, pz], idx) => {
      dm.position.set(px, 0.36, pz); dm.rotation.set(0, 0, 0); dm.scale.set(1, 1, 1); dm.updateMatrix();
      swPotInst.setMatrixAt(idx, dm.matrix);
      k.clump(px, 0.54, pz, idx % 3 === 0 ? "orange" : "big", 0.34, { count: 4, seed: 700 + idx, tint: idx % 3 === 0 ? [1.2, 0.55, 0.52] : [0.76, 0.94, 0.52] });
    });
    swPotInst.instanceMatrix.needsUpdate = true;
    ground.add(swPotInst);

    // D. VIBRANT RED-YELLOW VARIEGATED CROTON POTS Ringing the Wider R=4.22m Globe Fountain (06.jpg, 07.jpg, f1.jpg!)
    const ftnX = CX, ftnY = Y_PODIUM + 0.04, ftnZ = 28.20;
    const greyPot = new T.MeshStandardMaterial({ color: 0x626b6a, roughness: 0.82 });
    const ftnPotCount = 14;
    const ftnPotInst = new T.InstancedMesh(potGeo, greyPot, ftnPotCount);
    for (let i = 0; i < ftnPotCount; i++) {
      const a = 2 * PI * i / ftnPotCount + 0.18;
      const px = ftnX + Math.cos(a) * 4.58, pz = ftnZ + Math.sin(a) * 4.58;
      dm.position.set(px, ftnY + 0.21, pz); dm.rotation.set(0, 0, 0); dm.scale.set(1.10, 1.15, 1.10); dm.updateMatrix();
      ftnPotInst.setMatrixAt(i, dm.matrix);
      // Vivid crimson-red, fiery orange & golden-yellow variegated Croton foliage (06.jpg, 07.jpg, f1.jpg!)
      const crotonTints = [
        [1.52, 0.24, 0.18], // crimson red
        [1.62, 1.16, 0.18], // golden yellow
        [1.48, 0.62, 0.16], // fiery orange-red
        [0.52, 0.72, 0.24]  // bronze-green accent
      ];
      for (let j = 0; j < 9; j++) {
        const ba = j * 2.1 + i * 0.7;
        const tCol = crotonTints[(i + j) % 4];
        k.card(
          V(px + Math.cos(ba) * 0.14, ftnY + 0.54 + (j % 3) * 0.11, pz + Math.sin(ba) * 0.14),
          V(Math.cos(ba), 0.52, Math.sin(ba)).normalize(),
          V(Math.cos(ba) * 0.3, 1.0, Math.sin(ba) * 0.3).normalize(),
          0.42, 0.46, j % 2 === 0 ? "orange" : "big", V(0, 1, 0), tCol, rng
        );
      }
    }
    ftnPotInst.instanceMatrix.needsUpdate = true;
    entrance.add(ftnPotInst);

    // E. EAST (-X, Sports Ground) TALL DENSE MATURE STREET-TREE ROW with CURB-FRAMED SOIL TREE PITS (16.jpg, 05.jpg, eye-street 54°!)
    for (const [tx, tz, th, kind, sp, sd] of [
      [-42.4, -24.0, 13.6, "big", 10.6, 201],
      [-42.4, -17.0, 15.2, "olive", 11.4, 202],
      [-42.4, -10.0, 14.6, "big", 11.4, 203],
      [-42.4, -3.0,  15.6, "big", 11.6, 204],
      [-42.4,  4.0,  14.4, "olive", 10.8, 205],
      [-42.4, 11.0,  13.8, "big", 10.6, 206],
      [-42.4, 18.0,  13.0, "olive", 9.8, 207],
      [-41.4, 34.0,   8.2, "big", 6.4, 208],
      [-40.8, 41.5,   6.8, "olive", 5.4, 209]
    ]) {
      addTreePit(tx, tz, 1.95);
      k.broadleaf(tx, 0.12, tz, th, { kind, spread: sp, base: 0.30, stems: th > 13.5 ? 2 : 1, seed: sd });
      hk.contact(ground, tx, 0.04, tz, sp * 0.56, sp * 0.56, 0.22);
    }
    // Tall dark cypress & dense shrub border on NE 1/F podium edge (05.jpg!)
    for (let i = 0; i < 6; i++) {
      k.broadleaf(-36.2, Y_PODIUM + 0.08, 25.0 + i * 2.4, 4.2 + (i % 2) * 1.1, { kind: "shrub", spread: 2.3, seed: 250 + i });
    }

    // F. West (+X, Moreton Terrace) & Rear (-Z, Playground) Sidewalk Trees in Tree Pits + Rear Terrace Planters (14.jpg, 17.jpg)
    for (const [tx, tz, th, kind, sp, sd] of [
      [39.8, 10.5, 9.4, "big", 7.6, 301],
      [39.8,  1.5, 9.8, "olive", 7.4, 302],
      [39.8, -8.5, 9.2, "big", 7.2, 303],
      [39.8, -19.5, 8.2, "airy", 6.2, 304],
      [37.2, -31.0, 8.8, "big", 7.4, 305],
      [-41.4, -31.5, 10.2, "olive", 8.2, 306]
    ]) {
      addTreePit(tx, tz, 1.85);
      k.broadleaf(tx, 0.12, tz, th, { kind, spread: sp, base: 0.36, seed: sd });
      hk.contact(ground, tx, 0.04, tz, sp * 0.52, sp * 0.52, 0.20);
    }
    for (const rx of [CX - 18.0, CX - 6.0, CX + 6.0, CX + 18.0]) {
      plantBed(k, ground, rx - 1.9, rx + 1.9, -32.1, -30.3, Y_PODIUM + 0.68, 0.65, { step: 0.45, flowers: false });
      k.broadleaf(rx, Y_PODIUM + 0.72, -31.2, 3.8, { kind: "airy", spread: 3.0, base: 0.40, seed: 350 + Math.round(rx) });
    }
    k.plant("landscape");

    // G. 5/F Open Sky-Terrace Greenery attached to `building` at Y_LOGGIA=24.00 (keeps terrain 0/0!)
    const kSky = P.garden({ group: building, seed: "central-library-sky" });
    for (const fz of [1, -1]) {
      const zMid = fz > 0 ? 21.1 : -24.3;
      for (const dx of [-10.0, -6.5, -2.2, 2.2, 6.5, 10.0]) {
        kSky.broadleaf(CX + dx, Y_LOGGIA + 0.04, zMid, 1.75, { kind: "shrub", spread: 1.95, seed: 600 + fz * 20 + Math.round(dx) });
      }
      for (const sx of [-1, 1]) {
        const cx = CX + sx * 27.4, cz = CZ + fz * 19.6;
        plantBed(kSky, building, cx - 3.6, cx + 3.6, cz - 1.4, cz + 1.4, Y_LOGGIA + 0.04, 1.05, { step: 0.65 });
        kSky.broadleaf(cx - sx * 1.4, Y_LOGGIA + 0.06, cz, 2.8, { kind: "shrub", spread: 2.6, seed: 640 + sx * 10 + fz });
      }
    }
    kSky.plant("sky-terraces");

    // H. Sunken Roof Courtyard Garden attached to `roof` (keeps terrain 0/0!)
    const kRoof = P.garden({ group: roof, seed: "central-library-roof" });
    plantBed(kRoof, roof, CX - 13.0, CX + 8.0, CZ + 3.4, CZ + 11.0, Y_ROOF_DECK + 0.64, 0.85, { step: 0.95 });
    for (const [rx, rz, rh, sp, sd] of [
      [CX - 9.0, CZ + 7.2, 4.4, 3.8, 801],
      [CX - 2.0, CZ + 7.5, 4.8, 4.2, 802],
      [CX + 4.5, CZ + 7.0, 4.2, 3.6, 803]
    ]) {
      kRoof.broadleaf(rx, Y_ROOF_DECK + 0.68, rz, rh, { kind: "olive", spread: sp, base: 0.34, seed: sd });
    }
    kRoof.plant("roof-garden");
  };
})();
