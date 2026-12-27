/* Close-exterior & viewer architectural detailing for Chi Lin Nunnery (志蓮淨苑), Round 2.
 * Wires close-tier metric materials (HK_PROPS.street), botanical planting (HK_PROPS.garden),
 * Fung Tak Road / Chi Lin Drive streetscape (HK_PROPS.roadside), all 6 Blender 5.2.6 LTS
 * sculpted assets identically in mapExterior & viewer, dense barrel roof tile ribs & lotus eave
 * medallions, moody dark sanctuary interiors, painted studded Tang doors with bronze beast-mask
 * knockers (鋪首), corridor hanging lanterns, dragon spouts with visible water arcs, dark-bronze
 * Second Courtyard lantern caps, corner wind-bells (風鐸), photo-verified plaques, and night uplights. */
window.buildChiLinCloseDetails = function buildChiLinCloseDetails(k) {
  const {
    T, arch, planting, lights, hk, m, v, PI, TAU, mix, rand,
    box, col, beam, mesh, inst, tileCyl, smallCyl, localFrame, closeQueue,
    Y_FORE, Y_L1, Y_L2, Y_L3,
  } = k;
  const dummy = new T.Object3D();

  // 0. Apply close-tier metric stone, timber, tile, metal, water & glass shaders first
  if (typeof window.buildChiLinCloseMaterials === "function") {
    window.buildChiLinCloseMaterials(k);
  }
  if (typeof window.buildChiLinClosePlanting === "function") {
    window.buildChiLinClosePlanting(k);
  }
  if (typeof window.buildChiLinCloseStreet === "function") {
    window.buildChiLinCloseStreet(k);
  }

  // 1. Mount Blender sculpted Plump Gilded Tang Chiwen (鎏金鴟尾) — 4 instances
  if (closeQueue.chiwens.length && typeof window.chiLinChiwen === "function") {
    const geo = window.chiLinChiwen(T);
    const im = new T.InstancedMesh(geo, m.goldBright, closeQueue.chiwens.length);
    closeQueue.chiwens.forEach((c, i) => {
      dummy.position.set(c.x, c.y, c.z);
      dummy.rotation.set(0, c.yaw, 0);
      dummy.scale.set(c.scale * 1.12, c.scale * 0.94, c.scale * 1.12);
      dummy.updateMatrix();
      im.setMatrixAt(i, dummy.matrix);
    });
    im.castShadow = true; im.receiveShadow = true;
    arch.add(im);
  }

  // 2. Mount Blender sculpted Tang Multi-Tier Interlocking Dougong Brackets (唐式斗拱)
  if (closeQueue.dougongs.length && typeof window.chiLinDougong === "function") {
    const geo = window.chiLinDougong(T);
    const im = new T.InstancedMesh(geo, m.timberWarm, closeQueue.dougongs.length);
    closeQueue.dougongs.forEach((d, i) => {
      dummy.position.set(d.x, d.y, d.z);
      dummy.rotation.set(0, d.yaw, 0);
      dummy.scale.setScalar(d.scale);
      dummy.updateMatrix();
      im.setMatrixAt(i, dummy.matrix);
    });
    im.castShadow = true; im.receiveShadow = true;
    arch.add(im);
  }

  // 3. Mount Blender sculpted Central Bronze Tang Eternal Lantern (銅蓮花長明燈, with pierced bronze grille!)
  if (typeof window.chiLinBronzeLantern === "function") {
    const lantern = mesh(arch, m.bronze, window.chiLinBronzeLantern(T), true);
    lantern.position.set(0, Y_L1 + 0.24, 41.5);
  }

  // 4. Mount Blender sculpted Twin White Granite Tang Pagoda Lanterns (白石燈籠)
  if (typeof window.chiLinStoneLantern === "function") {
    const geo = window.chiLinStoneLantern(T);
    const im = new T.InstancedMesh(geo, m.whiteStone, 2);
    [-1, 1].forEach((s, i) => {
      dummy.position.set(s * 7.8, Y_L1, 25.0);
      dummy.rotation.set(0, 0, 0);
      dummy.scale.setScalar(1);
      dummy.updateMatrix();
      im.setMatrixAt(i, dummy.matrix);
    });
    im.castShadow = true; im.receiveShadow = true;
    arch.add(im);
  }

  // 5. Mount Blender sculpted Gilded Lotus-Stupa Roof Finials (鎏金寶頂)
  if (closeQueue.baodings.length && typeof window.chiLinBaoDing === "function") {
    const geo = window.chiLinBaoDing(T);
    const im = new T.InstancedMesh(geo, m.goldBright, closeQueue.baodings.length);
    closeQueue.baodings.forEach((b, i) => {
      dummy.position.set(b.x, b.y, b.z);
      dummy.rotation.set(0, 0, 0);
      dummy.scale.setScalar(b.scale);
      dummy.updateMatrix();
      im.setMatrixAt(i, dummy.matrix);
    });
    im.castShadow = true; im.receiveShadow = true;
    arch.add(im);
  }

  // 6. Mount Blender sculpted Bronze Lotus Censer Lantern (銅蓮花寶燈 / 大香爐)
  if (typeof window.chiLinLotusCenser === "function") {
    const censer = mesh(arch, m.bronze, window.chiLinLotusCenser(T), true);
    censer.position.set(0, Y_L2 + 0.33, -10.5);
  }

  // Inner lantern glass cores (dim bronze-amber inside pierced grilles by day; warm glowing orb on censer crown, 19.jpg!)
  const orbGeo = new T.IcosahedronGeometry(1, 1);
  for (const g of closeQueue.lanternGlows) {
    if (g.isCenserOrb) {
      inst(arch, m.goldOrb, orbGeo, g.x, g.y, g.z, g.r, g.h * 0.92, g.r, 0);
    } else {
      col(arch, m.lanternGlow, g.x, g.y, g.z, g.r, g.h, smallCyl);
    }
  }

  // Lightweight hanging corner bronze wind-bells (風鐸, 14.jpg!)
  for (const wb of closeQueue.windBells) {
    col(arch, m.bronzeDark, wb.x, wb.y + 0.14, wb.z, 0.014, 0.24, tileCyl);
    col(arch, m.bronze, wb.x, wb.y - 0.04, wb.z, 0.068, 0.18, smallCyl);
    box(arch, m.bronzeDark, wb.x, wb.y - 0.19, wb.z, 0.06, 0.12, 0.015);
  }

  // 7. Dense Barrel Ceramic Tile Ribs (筒瓦), Silver-Grey Circular Lotus Eave Medallions (瓦當) & Rafters
  const medCyl = new T.CylinderGeometry(1, 1, 1, 5);
  for (const { f, ptFn, spanW, isSide, rafters } of closeQueue.roofRibs) {
    const pitch = isSide ? 1.22 : 0.88;
    const nTiles = Math.max(5, Math.round(spanW / pitch));
    const segs = spanW > 28 ? 3 : 2;
    for (let i = 1; i < nTiles; i++) {
      const u = i / nTiles;
      for (let j = 0; j < segs; j++) {
        const a = ptFn(u, j / segs).add(v(0, 0.046, 0));
        const b = ptFn(u, (j + 1) / segs).add(v(0, 0.046, 0));
        f.beam(i % 3 === 0 ? m.tileRidge : m.tile, a, b, 0.044, 0.044, tileCyl);
      }
      // Crisp silver-grey circular lotus eave tile (瓦當) capping every barrel rib along the eave edge (13.jpg-16.jpg!)
      const e0 = ptFn(u, 0).add(v(0, 0.046, 0)), e1 = ptFn(u, 0.048).add(v(0, 0.046, 0));
      f.beam(m.tileRim, e0, e1, 0.072, 0.072, medCyl);
      if (rafters && i % 2 === 0) {
        const r0 = ptFn(u, 0.02).add(v(0, -0.11, 0)), r1 = ptFn(u, 0.18).add(v(0, -0.11, 0));
        f.beam(m.timberWarm, r0, r1, 0.060, 0.072);
      }
    }
  }

  // Helper: Smooth glossy dark black Taihu scholar stone (66.jpg, 52.jpg — zero chunky polygon facets!)
  function addTaihuRock(x, y, z, sx, sy, sz, seed) {
    const r = hk.rng(seed);
    const geo = new T.IcosahedronGeometry(1, 2);
    const pa = geo.attributes.position;
    for (let i = 0; i < pa.count; i++) {
      const px = pa.getX(i), py = pa.getY(i), pz = pa.getZ(i);
      const wave = 0.88 + 0.14 * Math.sin(py * 3.8 + px * 2.4 + seed) + 0.10 * Math.cos(pz * 4.2 - py * 2.9);
      const taper = 1.0 - 0.28 * Math.max(0, py);
      const flatBot = py < -0.55 ? -0.55 - (py + 0.55) * 0.25 : py;
      pa.setXYZ(i, px * sx * wave * taper, flatBot * sy * (0.94 + 0.08 * Math.sin(px * 3.1)), pz * sz * wave * taper);
    }
    geo.computeVertexNormals();
    const o = mesh(arch, m.rockPurple, geo, true);
    o.position.set(x, y, z);
    o.rotation.y = r() * TAU;
  }

  // Helper: Tang hanging dark-wood square palace lantern suspended cleanly below cloister tie-beams (50.jpg, 52.jpg!)
  function addHangingLantern(x, y, z, scale = 1.0, rodH = 0.42) {
    col(arch, m.bronzeDark, x, y + 0.16 * scale + rodH * 0.5, z, 0.018 * scale, rodH, tileCyl);
    box(arch, m.timberDark, x, y + 0.16 * scale, z, 0.40 * scale, 0.06 * scale, 0.40 * scale);
    box(arch, m.timber, x, y + 0.10 * scale, z, 0.58 * scale, 0.06 * scale, 0.58 * scale);
    box(arch, m.lanternGlow, x, y - 0.10 * scale, z, 0.28 * scale, 0.30 * scale, 0.28 * scale);
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
      box(arch, m.timberDark, x + sx * 0.15 * scale, y - 0.10 * scale, z + sz * 0.15 * scale, 0.045 * scale, 0.36 * scale, 0.045 * scale);
    }
    box(arch, m.timberDark, x, y - 0.30 * scale, z, 0.44 * scale, 0.06 * scale, 0.44 * scale);
  }

  // Painted high-res Tang studded door panel in weathered greyish dark-brown cypress (R/B ≈ 1.6×) with circular dark-bronze studs (門釘) & beast-mask knocker (獸面鋪首, 44.jpg, 42.jpg, 31.jpg, 52.jpg!)
  const doorTex = hk.canvas(256, 512, (c, w, h) => {
    c.fillStyle = "#4d3c36"; c.fillRect(0, 0, w, h);
    const rn = hk.rng(3198);
    for (let i = 0; i < 600; i++) {
      c.fillStyle = i % 2 ? "rgba(38,29,26,0.24)" : "rgba(104,85,78,0.18)";
      c.fillRect(rn() * w, rn() * h, 2, 24 + rn() * 80);
    }
    // Vertical plank seams & stiles
    c.fillStyle = "#2d231f";
    for (const px of [12, 84, 172, 244]) c.fillRect(px, 0, 3, h);
    c.strokeStyle = "#5c4841"; c.lineWidth = 8; c.strokeRect(8, 8, w - 16, h - 16);
    // Dark bronze horizontal reinforcement straps at top & bottom (52.jpg)
    c.fillStyle = "#26211d";
    c.fillRect(10, 14, w - 20, 22);
    c.fillRect(10, h - 46, w - 20, 30);
    // 5 rows × 4 columns of circular patinated dark-bronze hemispherical door bosses (門釘) with specular dot
    for (let row = 0; row < 5; row++) {
      const cy = 76 + row * 86;
      for (let colI = 0; colI < 4; colI++) {
        const cx = 42 + colI * 57;
        const g = c.createRadialGradient(cx - 3, cy - 3, 2, cx, cy, 11);
        g.addColorStop(0, "#6d5b49");
        g.addColorStop(0.55, "#332a23");
        g.addColorStop(1, "#16120f");
        c.fillStyle = g;
        c.beginPath(); c.arc(cx, cy, 10.5, 0, TAU); c.fill();
      }
    }
    // Sculpted bronze beast-mask knocker plate (獸面鋪首, 31.jpg!) & ring at mid-height
    const kx = w * 0.5, ky = h * 0.50;
    const kg = c.createRadialGradient(kx - 4, ky - 6, 4, kx, ky, 34);
    kg.addColorStop(0, "#705d49"); kg.addColorStop(0.6, "#2c241e"); kg.addColorStop(1, "#120f0d");
    c.fillStyle = kg;
    c.beginPath(); c.ellipse(kx, ky, 26, 32, 0, 0, TAU); c.fill();
    c.strokeStyle = "#5b4a3a"; c.lineWidth = 5;
    c.beginPath(); c.arc(kx, ky + 16, 15, 0, TAU); c.stroke();
  });
  doorTex.wrapS = doorTex.wrapT = T.ClampToEdgeWrapping;
  const studdedDoorMat = new T.MeshStandardMaterial({ map: doorTex, roughness: 0.72, metalness: 0.16 });

  // 8. Authentic Sanctuary Interiors Visible Through Open Doorways (Findings #6, #10, #12, #15!)
  // 8a. Outer left Shan Men glossy black Taihu rock on recessed granite pedestal (66.jpg — cleanly clear of left stair rail!)
  addTaihuRock(-5.25, Y_FORE + 0.94, 65.1, 0.62, 1.02, 0.46, 6601);

  // Shan Men interior: compact doorway red threshold mat (52.jpg!), open studded doors, twin black Taihu rocks & hanging lanterns
  const matBurgundy = new T.MeshStandardMaterial({ color: "#682625", roughness: 0.94 });
  box(arch, matBurgundy, 0, Y_L1 + 0.098, 63.65, 2.55, 0.014, 1.45);
  for (const sx of [-1, 1]) {
    // Open thick studded cypress double-door leaf folded inside doorway jambs (52.jpg, 31.jpg)
    const dx = sx * 2.18;
    const leaf = mesh(arch, studdedDoorMat, new T.BoxGeometry(0.14, 3.55, 1.85), true);
    leaf.position.set(dx, Y_L1 + 1.88, 63.3);
    // Twin hanging dark wooden Tang lanterns inside Shan Men ceiling (52.jpg)
    addHangingLantern(sx * 2.05, Y_L1 + 3.68, 62.1, 1.0);
    // Twin smooth glossy black Taihu scholar rocks on stepped dark-slate bases inside Shan Men side bays (52.jpg!)
    box(arch, m.darkSlate, sx * 4.2, Y_L1 + 0.22, 63.1, 1.42, 0.34, 0.92);
    box(arch, m.graniteDark, sx * 4.2, Y_L1 + 0.42, 63.1, 1.26, 0.08, 0.78);
    addTaihuRock(sx * 4.2, Y_L1 + 0.98, 63.1, 0.56, 0.96, 0.42, 5200 + (sx > 0 ? 9 : 1));
  }
  // Covered corridor hanging Tang square wooden lanterns centered cleanly in bays below tie-beams (50.jpg!)
  for (const sx of [-1, 1]) {
    for (const lz of [25.2, 31.2, 49.0, 52.4, 55.8]) addHangingLantern(sx * 29.5, Y_L1 + 2.60, lz, 0.90, 1.95);
    for (const lx of [11.6, 17.3, 23.0]) addHangingLantern(sx * lx, Y_L1 + 2.64, 61.5, 0.90, 2.00);
  }

  // 8b. Hall of Celestial Kings (天王殿) interior: bright white-backed wooden lattice screen (白底方格木屏), glazed doors & gilded Maitreya (44.jpg!)
  {
    const twIn = localFrame(arch, 0, Y_L2, 9.0, 0);
    const screenBacking = new T.MeshStandardMaterial({ color: "#cfc8b6", roughness: 0.86 });
    // White-backed wooden square lattice screen mounted in upper doorway transom (44.jpg!)
    twIn.box(screenBacking, 0, 3.12, 5.10, 3.15, 1.56, 0.04);
    for (let i = -5; i <= 5; i++) twIn.box(m.timberDark, i * 0.30, 3.12, 5.16, 0.048, 1.60, 0.06);
    for (let j = 0; j < 6; j++) twIn.box(m.timberDark, 0, 2.38 + j * 0.29, 5.16, 3.20, 0.048, 0.06);
    // Glazed reflective lower doorway glass double doors with dark-espresso framing (44.jpg!)
    const gl = mesh(arch, m.glass, new T.PlaneGeometry(3.15, 2.15), false);
    gl.position.set(0, Y_L2 + 1.24, 9.0 + 5.16);
    twIn.box(m.timberDark, 0, 1.24, 5.18, 0.08, 2.18, 0.07);
    twIn.box(m.timberDark, 0, 2.32, 5.18, 3.24, 0.10, 0.08);
    // Deep solemn dark-timber sanctuary interior & warm gilded Maitreya Buddha silhouette
    twIn.box(m.doorShadow, 0, 2.2, -2.6, 9.2, 4.4, 0.35);
    twIn.box(m.doorShadow, -4.5, 2.2, 1.2, 0.35, 4.4, 8.2);
    twIn.box(m.doorShadow, 4.5, 2.2, 1.2, 0.35, 4.4, 8.2);
    twIn.box(m.timberDark, 0, 0.55, 0.1, 3.8, 1.0, 1.15);
    twIn.box(m.gold, 0, 1.28, -0.3, 1.95, 0.44, 1.25);
    twIn.col(m.goldBright, 0, 2.02, -0.35, 0.62, 1.06, smallCyl);
    twIn.col(m.goldBright, 0, 2.82, -0.35, 0.32, 0.56, smallCyl);
    const twHalo = mesh(arch, m.gold, new T.CircleGeometry(1.12, 14), false);
    twHalo.position.set(0, Y_L2 + 2.48, 9.0 - 0.85);
  }

  // 8c. Hall of Sakyamuni (大雄殿) interior: deep dark-olive pleated lotus curtains (門簾), studded doors with beast-mask knockers & moody dark sanctuary with 3 gilded Buddhas (20.jpg, 42.jpg!)
  const curtainTex = hk.canvas(512, 256, (c, w, h) => {
    // Deep muted dark-olive / charcoal-umber woven cloth (20.jpg, 42.jpg — NOT bright beige/khaki!)
    c.fillStyle = "#3a3529"; c.fillRect(0, 0, w, h);
    const r = hk.rng(1998);
    for (let i = 0; i < 1400; i++) {
      c.fillStyle = i % 2 ? "rgba(26,22,16,0.28)" : "rgba(78,70,54,0.16)";
      c.fillRect(r() * w, r() * h, 2, 20 + r() * 44);
    }
    // Soft vertical cloth pleat shading across 4 hanging drapery panels
    for (let p = 0; p < 4; p++) {
      const px0 = (w * p) / 4, pw = w / 4;
      const pg = c.createLinearGradient(px0, 0, px0 + pw, 0);
      pg.addColorStop(0, "rgba(18,15,12,0.42)");
      pg.addColorStop(0.28, "rgba(84,76,60,0.12)");
      pg.addColorStop(0.55, "rgba(18,15,12,0.22)");
      pg.addColorStop(0.82, "rgba(84,76,60,0.10)");
      pg.addColorStop(1, "rgba(18,15,12,0.46)");
      c.fillStyle = pg; c.fillRect(px0, 0, pw, h);
      if (p > 0) { c.fillStyle = "#17130e"; c.fillRect(px0 - 2, 10, 4, h - 10); }
      // Subtle muted antique-gold lotus motif woven into dark olive cloth (delicate, NOT bright yellow dots!)
      const cx = px0 + pw * 0.5, cy = h * 0.52;
      c.strokeStyle = "rgba(154,126,68,0.58)"; c.lineWidth = 2.6;
      c.beginPath(); c.arc(cx, cy, 11, 0, TAU); c.stroke();
      c.fillStyle = "rgba(148,120,62,0.46)";
      c.beginPath(); c.arc(cx, cy, 4.5, 0, TAU); c.fill();
    }
    c.fillStyle = "#241f18"; c.fillRect(0, h - 14, w, 14);
  });
  curtainTex.wrapS = curtainTex.wrapT = T.ClampToEdgeWrapping;
  const lotusCurtainMat = new T.MeshStandardMaterial({ map: curtainTex, roughness: 0.94, side: T.DoubleSide });
  {
    const mhIn = localFrame(arch, 0, Y_L3, -36.9, 0);
    const bw = 30.6 / 5;
    for (const bay of [-1, 0, 1]) {
      // Dark olive-charcoal draped cloth curtain hung beneath the wooden transom mullions (20.jpg, 42.jpg!)
      const cu = mesh(arch, lotusCurtainMat, new T.PlaneGeometry(bw - 0.72, 1.05), false);
      cu.position.set(bay * bw, Y_L3 + 3.40, -36.9 + 9.94);
      // Bays -1 and +1 have dark espresso studded double doors with beast-mask knockers beneath the curtains (20.jpg!)
      if (bay !== 0) {
        const doorW = (bw - 0.84) * 0.5;
        for (const ds of [-1, 1]) {
          const leaf = mesh(arch, studdedDoorMat, new T.BoxGeometry(doorW, 2.86, 0.14), true);
          leaf.position.set(bay * bw + ds * (doorW * 0.5 + 0.03), Y_L3 + 1.48, -36.9 + 9.76);
        }
      }
    }
    // Deep solemn dark-charcoal sanctuary interior (eliminates pale grey floor in 20-r1 & 42-r1!)
    mhIn.box(m.sanctuaryFloor, 0, 0.42, 2.0, 20.0, 0.06, 15.8);
    mhIn.box(m.doorShadow, 0, 3.0, -4.6, 20.2, 5.8, 0.45);
    mhIn.box(m.doorShadow, -9.8, 3.0, 2.0, 0.4, 5.8, 15.4);
    mhIn.box(m.doorShadow, 9.8, 3.0, 2.0, 0.4, 5.8, 15.4);
    // Dark espresso interior sanctuary columns framing the altar vista
    for (const cx of [-4.2, 4.2]) for (const cz of [4.2, -0.4]) {
      mhIn.col(m.timberDark, cx, 3.0, cz, 0.30, 5.4);
    }
    const dimSanctuary = new T.MeshStandardMaterial({ color: "#382410", roughness: 0.78, emissive: "#945a18", emissiveIntensity: 0.32 });
    mhIn.box(dimSanctuary, 0, 3.1, -4.2, 11.8, 3.6, 0.16);
    mhIn.box(m.timberDark, 0, 0.76, -1.6, 11.6, 1.05, 1.90);
    // Prominent shimmering gilded triad of Buddhas visible from courtyard steps (20.jpg, 42.jpg!)
    for (const [bx, sc] of [[0, 1.38], [-3.6, 1.02], [3.6, 1.02]]) {
      mhIn.box(m.gold, bx, 1.56, -1.9, 1.95 * sc, 0.52, 1.45 * sc);
      mhIn.col(m.goldBright, bx, 2.58, -1.9, 0.62 * sc, 1.48 * sc, smallCyl);
      mhIn.col(m.goldBright, bx, 3.62, -1.9, 0.32 * sc, 0.64 * sc, smallCyl);
      const halo = mesh(arch, m.goldBright, new T.CircleGeometry(1.24 * sc, 16), false);
      halo.position.set(bx, Y_L3 + 2.94 + 0.24 * sc, -36.9 - 2.65);
    }
    for (const cx of [-2.0, 0, 2.0]) {
      mhIn.col(m.bronze, cx, 1.52, -0.85, 0.24, 0.52, smallCyl);
    }
  }

  // 9. Second Courtyard Low Granite Fence Posts with Dark-Bronze Tang Lantern Caps (19.jpg, 23.jpg, Finding #13!)
  for (const sx of [-1, 1]) {
    for (const [z0, z1] of [[-17.2, -12.8], [-8.2, -2.6]]) {
      const cx = sx * 8.6, bw = 9.2;
      const xInner = sx * 4.0, xOuter = sx * 13.2;
      const posts = [
        [xInner, z0], [xInner, (z0 + z1) * 0.5], [xInner, z1],
        [cx, z0], [cx, z1],
        [xOuter, z0], [xOuter, z1],
      ];
      for (const [lx, lz] of posts) {
        box(arch, m.balustrade, lx, Y_L2 + 0.44, lz, 0.34, 0.54, 0.34);
        // Dark patinated bronze miniature Tang lantern housing & overhanging dark-bronze roof cap (19.jpg!)
        box(arch, m.bronzeDark, lx, Y_L2 + 0.78, lz, 0.30, 0.22, 0.30);
        box(arch, m.lanternGlow, lx, Y_L2 + 0.78, lz, 0.18, 0.14, 0.18);
        box(arch, m.bronze, lx, Y_L2 + 0.93, lz, 0.50, 0.10, 0.50);
        box(arch, m.bronzeDark, lx, Y_L2 + 1.01, lz, 0.22, 0.08, 0.22);
      }
      box(arch, m.balustrade, xInner, Y_L2 + 0.44, (z0 + z1) * 0.5, 0.13, 0.13, z1 - z0);
      box(arch, m.balustrade, cx, Y_L2 + 0.44, z0, bw, 0.13, 0.13);
      box(arch, m.balustrade, cx, Y_L2 + 0.44, z1, bw, 0.13, 0.13);
    }
  }

  // 10. 100% Photo-Verified Tang Temple Plaques & Steles (all 11 verified signs!)
  const plaqueCache = new Map();
  function buildPlaqueMat(p) {
    const key = [p.text, p.vertical, p.reverse, p.bg, p.ink, p.kind || ""].join("|");
    if (plaqueCache.has(key)) return plaqueCache.get(key);
    const W = p.vertical ? 220 : 560, H = p.vertical ? 520 : 220;
    const tex = hk.canvas(W, H, (c, w, h) => {
      c.fillStyle = p.bg; c.fillRect(0, 0, w, h);
      if (p.kind === "woodBoard") {
        const rn = hk.rng(331);
        for (let i = 0; i < 400; i++) {
          c.fillStyle = i % 2 ? "rgba(70,52,36,0.22)" : "rgba(180,158,128,0.18)";
          c.fillRect(rn() * w, rn() * h, 2 + rn() * 4, 24 + rn() * 90);
        }
        c.strokeStyle = "#4b3928"; c.lineWidth = 8; c.strokeRect(8, 8, w - 16, h - 16);
        c.fillStyle = p.ink; c.textAlign = "center"; c.textBaseline = "middle";
        c.font = "700 66px 'STKaiti','KaiTi','Noto Serif CJK TC','Songti TC',serif";
        c.fillText(p.text, w * 0.5, 76, w - 36);
        c.fillStyle = "rgba(42,32,22,0.34)";
        for (let row = 0; row < 12; row++) c.fillRect(28, 134 + row * 28, w - 56, 7);
        return;
      }
      if (p.kind === "stoneStele") {
        const rn = hk.rng(442);
        for (let i = 0; i < 900; i++) {
          c.fillStyle = i % 2 ? "rgba(90,90,85,0.22)" : "rgba(215,212,202,0.22)";
          c.fillRect(rn() * w, rn() * h, 3, 3);
        }
        c.fillStyle = p.ink; c.textAlign = "center"; c.textBaseline = "middle";
        const chars = Array.from(p.text);
        const step = (h - 90) / chars.length;
        c.font = "700 112px 'STKaiti','KaiTi','Noto Serif CJK TC','Songti TC',serif";
        chars.forEach((ch, i) => c.fillText(ch, w * 0.5, 48 + step * (i + 0.5), w - 44));
        return;
      }
      c.strokeStyle = p.ink; c.lineWidth = p.vertical ? 5 : 6; c.strokeRect(14, 14, w - 28, h - 28);
      c.globalAlpha = 0.42; c.lineWidth = 2; c.strokeRect(22, 22, w - 44, h - 44); c.globalAlpha = 1;
      c.fillStyle = p.ink; c.textAlign = "center"; c.textBaseline = "middle";
      const chars = Array.from(p.text);
      if (p.vertical) {
        const step = (h - 86) / chars.length;
        const fsz = Math.min(Math.round(step * 0.72), 108);
        c.font = `700 ${fsz}px 'STKaiti','KaiTi','Noto Serif CJK TC','Songti TC',serif`;
        chars.forEach((ch, i) => c.fillText(ch, w * 0.5, 48 + step * (i + 0.5), w - 56));
      } else {
        const shown = p.reverse ? chars.slice().reverse().join(" ") : chars.join(" ");
        const fsz = chars.length <= 2 ? 118 : (chars.length <= 3 ? 104 : 84);
        c.font = `700 ${fsz}px 'STKaiti','KaiTi','Noto Serif CJK TC','Songti TC',serif`;
        c.fillText(shown, w * 0.5, h * 0.53, w - 72);
        c.fillStyle = "#9d2922"; c.fillRect(34, h - 64, 16, 24);
      }
    });
    tex.wrapS = T.ClampToEdgeWrapping; tex.wrapT = T.ClampToEdgeWrapping;
    const pm = new T.MeshStandardMaterial({ map: tex, roughness: 0.52, metalness: 0.08 });
    plaqueCache.set(key, pm);
    return pm;
  }
  for (const p of closeQueue.plaques) {
    const frameMat = p.kind === "stoneStele" ? m.graniteDark : (p.kind === "woodBoard" ? m.timberDark : m.bronzeDark);
    const padW = p.kind === "stoneStele" ? 0.08 : 0.22;
    const padH = p.kind === "stoneStele" ? 0.08 : 0.20;
    const depth = p.kind === "stoneStele" ? 0.26 : 0.14;
    box(arch, frameMat, p.x, p.y, p.z, p.w + padW, p.h + padH, depth, p.yaw);
    if (!p.blank) {
      const face = mesh(arch, buildPlaqueMat(p), new T.PlaneGeometry(p.w, p.h), false);
      const off = depth * 0.5 + 0.032;
      face.position.set(p.x + Math.sin(p.yaw) * off, p.y, p.z + Math.cos(p.yaw) * off);
      face.rotation.y = p.yaw;
    }
  }

  // 11. Prominent Carved Stone Dragon-Head Water Spouts (石龍頭), Recessed Grilles, Visible White Water Arcs & Foam Ripples (49.jpg, 22.jpg!)
  const waterJetMat = new T.MeshStandardMaterial({ color: "#eaf4f2", emissive: "#c0d8d4", emissiveIntensity: 0.18, roughness: 0.18, transparent: true, opacity: 0.84, depthWrite: false });
  const splashMat = new T.MeshBasicMaterial({ color: "#eff8f6", transparent: true, opacity: 0.68, depthWrite: false, side: T.DoubleSide });
  const splashInnerGeo = new T.RingGeometry(0.06, 0.22, 12).rotateX(-PI * 0.5);
  const splashOuterGeo = new T.RingGeometry(0.30, 0.42, 14).rotateX(-PI * 0.5);
  for (const sp of closeQueue.spouts) {
    const dirX = Math.sin(sp.yaw), dirZ = Math.cos(sp.yaw);
    // Dressed stone mounting frame & recessed dark overflow grille slot (49.jpg!)
    box(arch, m.graniteLight, sp.x + dirX * 0.05, sp.y + 0.02, sp.z + dirZ * 0.05, 0.52, 0.44, 0.10, sp.yaw);
    box(arch, m.darkSlate, sp.x + dirX * 0.03, sp.y - 0.18, sp.z + dirZ * 0.03, 0.86, 0.10, 0.06, sp.yaw);
    // Sculpted projecting stone dragon head: broad mane collar, brow ridge, snout & open mouth (49.jpg, 22.jpg!)
    box(arch, m.graniteLight, sp.x + dirX * 0.22, sp.y + 0.04, sp.z + dirZ * 0.22, 0.42, 0.36, 0.38, sp.yaw);
    box(arch, m.balustrade, sp.x + dirX * 0.42, sp.y + 0.07, sp.z + dirZ * 0.42, 0.30, 0.20, 0.28, sp.yaw);
    box(arch, m.graniteDark, sp.x + dirX * 0.40, sp.y - 0.07, sp.z + dirZ * 0.40, 0.24, 0.12, 0.24, sp.yaw);
    // Crisp visible parabolic arcing white foaming water stream falling into the pond surface (49.jpg!)
    for (let j = 0; j < 5; j++) {
      const t0 = j / 5, t1 = (j + 1) / 5;
      const a = v(sp.x + dirX * (0.48 + t0 * 0.84), sp.y - 0.02 - 0.24 * t0 * t0, sp.z + dirZ * (0.48 + t0 * 0.84));
      const b = v(sp.x + dirX * (0.48 + t1 * 0.84), sp.y - 0.02 - 0.24 * t1 * t1, sp.z + dirZ * (0.48 + t1 * 0.84));
      beam(arch, waterJetMat, a, b, 0.068 + t0 * 0.035, 0.068 + t0 * 0.035, tileCyl);
    }
    const sx = sp.x + dirX * 1.32, sz = sp.z + dirZ * 1.32;
    const r1 = mesh(arch, splashMat, splashInnerGeo, false); r1.position.set(sx, Y_L1 - 0.145, sz);
    const r2 = mesh(arch, splashMat, splashOuterGeo, false); r2.position.set(sx, Y_L1 - 0.147, sz);
  }

  // 12. Warm Architectural Night Uplighting
  function addLight(x, y, z, intensity, color, dist) {
    const l = new T.PointLight(color, intensity, dist, 1.6);
    l.position.set(x, y, z); lights.add(l);
  }
  addLight(0, Y_L1 + 2.6, 41.5, 52, "#ffbd62", 26);
  addLight(-7.8, Y_L1 + 3.2, 25.0, 26, "#ffe1a8", 18);
  addLight(7.8, Y_L1 + 3.2, 25.0, 26, "#ffe1a8", 18);
  addLight(0, Y_L1 + 3.8, 61.5, 42, "#ffbe68", 24);
  addLight(0, Y_L2 + 5.5, 14.5, 78, "#ffc470", 34);
  addLight(-23.6, Y_L2 + 6.8, 6.5, 42, "#ffbe64", 24);
  addLight(23.6, Y_L2 + 6.8, 6.5, 42, "#ffbe64", 24);
  addLight(0, Y_L2 + 3.2, -10.5, 52, "#ffc060", 28);
  addLight(0, Y_L3 + 6.8, -26.5, 95, "#ffc878", 40);
};
