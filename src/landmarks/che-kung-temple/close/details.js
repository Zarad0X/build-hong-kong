/* Close-up and viewer details for Sha Tin Che Kung Temple (沙田車公廟).
 * Loaded on demand for mapExterior and viewer only — never by distant map.
 * Mounts all six Blender 5.2.6 LTS sculpted geometries (including 4 distinct courtyard official poses)
 * identically in both close tiers, plus sanctuary carved backdrop, mural, palace lanterns,
 * Bell Tower brass-studded arched doors, forecourt white diamond-lattice fence & calligraphic plaques. */
window.cheKungCloseDetails = function cheKungCloseDetails(api) {
  const {
    T, M, hk, groups, geos, inst, box, cyl, ball, beam, quad, addFace, frame, makeTex, ashlarTex, addStoneDrumBase, rand,
    anchors, v, lerp, clamp, PI, TAU,
  } = api;
  const { gGate, gCloister, gTowers, gCourt, gMain, gOld, gPlanting, gNight } = groups;
  const { smallSphereGeo, smallCylGeo, tileGeo } = geos;

  // Forecourt street furniture (bollards, 4-globe staggered lamps & right-side open shelter) + temple plaques/couplets (close-only!)
  {
    for (let i = -8; i <= 8; i++) {
      const bx = i * 2.15;
      cyl(gGate, M.charcoalBeam, bx, 0.42, 37.9, 0.055, 0.84);
      inst(gGate, smallCylGeo, M.gold, bx, 0.72, 37.9, 0.060, 0.08, 0.060);
    }
    for (const lx of [-10.4, 10.4]) {
      cyl(gGate, M.charcoalBeam, lx, 2.25, 37.7, 0.08, 4.5);
      for (const [dx, dy, dz] of [[-0.52, 4.28, 0.0], [0.52, 4.28, 0.0], [0.0, 4.58, 0.46], [0.0, 3.88, -0.42]]) {
        beam(gGate, M.charcoalBeam, v(lx, dy - 0.35, 37.7), v(lx + dx, dy - 0.14, 37.7 + dz), 0.045, 0.045);
        ball(gGate, M.plasterWhite, lx + dx, dy, 37.7 + dz, 0.20, 0.20, 0.20);
      }
    }
    const fsh = frame(gGate, 15.2, 37.6, 0);
    for (const sx of [-1.8, 1.8]) for (const sz of [-1.2, 1.2]) {
      fsh.cyl(M.charcoalBeam, sx, 1.35, sz, 0.08, 2.70);
      fsh.cyl(M.plasterWhite, sx, 2.30, sz, 0.10, 0.55);
    }
    fsh.box(M.graniteLight, 0, 2.72, 0, 4.2, 0.14, 3.0);
    fsh.box(M.flatRoof, 0, 3.12, 0, 3.0, 0.66, 2.1);

    const fg = frame(gGate, 0, 31.15, 0);
    const fs = frame(gGate, -14.8, 28.0, 0);
    const fm = frame(gMain, 0, -11.35, 0);
    const fo = frame(gOld, 0, -30.68, 0);
    const fBell = frame(gTowers, 28.0, 12.1, -PI / 2);
    const fDrum = frame(gTowers, -28.3, 11.1, PI / 2);
    anchors.plaques.push(
      { p: gGate, f: fg, u: 0, y: 5.98, d: 5.31, w: 2.95, h: 0.90, text: "車公廟", reverse: true, bg: "#1c1a18", fg: "#edd06a", border: "#b89642" },
      { p: gGate, f: fs, u: 0, y: 6.95, d: -3.18, w: 2.85, h: 1.16, text: "保境安民", reverse: true, back: true, bg: "#1c1a18", fg: "#edd06a", border: "#b89642" },
      { p: gTowers, f: fBell, u: 0, y: 7.62, d: 3.83, w: 1.92, h: 0.96, text: "鐘樓", reverse: true, bg: "#1c1a18", fg: "#edd06a", border: "#d6ad4a" },
      { p: gTowers, f: fDrum, u: 0, y: 7.62, d: 3.83, w: 1.92, h: 0.96, text: "鼓樓", reverse: true, bg: "#1c1a18", fg: "#edd06a", border: "#d6ad4a" },
      { p: gMain, f: fm, u: 0, y: 8.68, d: 9.76, w: 3.95, h: 1.32, text: "車公殿", reverse: true, bg: "#1c1a18", fg: "#f2d26e", border: "#d8af4c" },
      { p: gOld, f: fo, u: 0, y: 3.40, d: 4.76, w: 2.45, h: 0.68, text: "車公古廟", reverse: true, bg: "#8c816f", fg: "#f2c64c", border: "#6e6454" }
    );
    anchors.couplets.push(
      { p: gGate, f: fg, u: 5.22, y: 2.55, d: 5.22, w: 0.64, h: 4.02, text: "萬載英靈赫濯消磨", noBorder: true },
      { p: gGate, f: fg, u: -5.22, y: 2.55, d: 5.22, w: 0.64, h: 4.02, text: "千秋德澤昭彰蔭", noBorder: true },
      { p: gGate, f: fg, u: -4.55, y: 2.75, d: -5.21, w: 0.56, h: 3.70, text: "車轉普天下般般醜心變好", back: true, noBorder: true },
      { p: gGate, f: fg, u: 4.55, y: 2.75, d: -5.21, w: 0.56, h: 3.70, text: "公扶九約內事事改禍為祥", back: true, noBorder: true },
      { p: gOld, f: fo, u: 1.16, y: 1.58, d: 4.76, w: 0.34, h: 2.35, text: "車轉普天下般般醜心變好", bg: "#8c816f", fg: "#f2c64c", noBorder: true },
      { p: gOld, f: fo, u: -1.16, y: 1.58, d: 4.76, w: 0.34, h: 2.35, text: "公扶九約內事事改禍為祥", bg: "#8c816f", fg: "#f2c64c", noBorder: true }
    );
  }

  // Attach offloaded close-only architectural & ground textures (keeps che-kung-temple.js < 100 KB!)
  {
    const sfTex = ashlarTex([96, 100, 103], "#464a4d", 6, 6, 14); sfTex.repeat.set(7, 5);
    M.sanctuaryFloor.color.set("#a2a6aa"); M.sanctuaryFloor.map = sfTex; M.sanctuaryFloor.needsUpdate = true;

    const pebTex = makeTex(256, 256, (c, W, H) => {
      c.fillStyle = "#767974"; c.fillRect(0, 0, W, H);
      for (let k = 0; k < 420; k++) {
        const g = 92 + Math.floor(rand() * 56);
        c.fillStyle = `rgb(${g},${g + 1},${g - 2})`;
        c.beginPath(); c.ellipse(rand() * W, rand() * H, 3 + rand() * 5, 2.5 + rand() * 4, rand() * PI, 0, TAU); c.fill();
      }
    });
    pebTex.repeat.set(8, 6);
    M.pebble.map = pebTex; M.pebble.needsUpdate = true;

    const gutTex = makeTex(128, 128, (c, W, H) => {
      c.fillStyle = "#2b2e30"; c.fillRect(0, 0, W, H);
      c.fillStyle = "#6e7478";
      for (let y = 0; y < H; y += 10) c.fillRect(0, y, W, 4);
      c.fillRect(0, 0, 10, H); c.fillRect(W - 10, 0, 10, H);
    });
    gutTex.repeat.set(1, 56);
    M.gutter.color.set("#8a9096"); M.gutter.map = gutTex; M.gutter.needsUpdate = true;

    const gbTex = ashlarTex([144, 142, 136], "#cfccc2", 14, 6, 18); gbTex.repeat.set(3, 2);
    M.greyBrick.color.set("#d2d2cc"); M.greyBrick.map = gbTex; M.greyBrick.needsUpdate = true;

    const bsTex = ashlarTex([196, 182, 148], "#7e725c", 12, 12, 14); bsTex.repeat.set(3, 2);
    M.buffStep.color.set("#d6cbb4"); M.buffStep.map = bsTex; M.buffStep.needsUpdate = true;
    M.rampTile.color.set("#ddd9ce"); M.rampTile.map = bsTex; M.rampTile.needsUpdate = true;

    const sdTex = makeTex(256, 256, (c, W, H) => {
      c.fillStyle = "#949892"; c.fillRect(0, 0, W, H);
      for (let k = 0; k < 3200; k++) {
        const g = k % 5 === 0 ? 194 : k % 2 ? 132 : 96;
        c.fillStyle = `rgba(${g},${g + 1},${g - 1},0.34)`;
        c.fillRect(rand() * W, rand() * H, 0.9 + rand() * 1.9, 0.9 + rand() * 1.9);
      }
    });
    sdTex.repeat.set(2, 2);
    M.stoneDrum.color.set("#c8ccc6"); M.stoneDrum.map = sdTex; M.stoneDrum.bumpMap = sdTex; M.stoneDrum.bumpScale = 0.018; M.stoneDrum.needsUpdate = true;
    M.stoneDrumDark.color.set("#6a6e6d"); M.stoneDrumDark.map = sdTex; M.stoneDrumDark.bumpMap = sdTex; M.stoneDrumDark.bumpScale = 0.022; M.stoneDrumDark.needsUpdate = true;

    const wgTex = makeTex(256, 256, (c, W, H) => {
      c.fillStyle = "#52322b"; c.fillRect(0, 0, W, H);
      for (let y = 0; y < H; y += 3) {
        c.fillStyle = rand() > 0.5 ? "rgba(32,16,12,0.22)" : "rgba(116,76,64,0.15)";
        c.fillRect(0, y, W, 1.6);
      }
    });
    wgTex.repeat.set(2, 2);
    M.darkWood.color.set("#9a7e76"); M.darkWood.map = wgTex; M.darkWood.needsUpdate = true;
    M.pavilionWood.color.set("#a87b70"); M.pavilionWood.map = wgTex; M.pavilionWood.needsUpdate = true;

    // Circular stamped eave drip-tile medallion texture (瓦當, 31.jpg!)
    const wadangTex = makeTex(128, 128, (c, W, H) => {
      const cx = W / 2, cy = H / 2;
      c.fillStyle = "#53695d"; c.fillRect(0, 0, W, H);
      c.fillStyle = "#8a9d92"; c.beginPath(); c.arc(cx, cy, 60, 0, TAU); c.fill();
      c.fillStyle = "#314239"; c.beginPath(); c.arc(cx, cy, 48, 0, TAU); c.fill();
      c.strokeStyle = "#8ea196"; c.lineWidth = 6; c.beginPath(); c.arc(cx, cy, 34, 0, TAU); c.stroke();
      c.fillStyle = "#7a9084"; c.beginPath(); c.arc(cx, cy, 18, 0, TAU); c.fill();
      for (let i = 0; i < 6; i++) {
        const a = (i / 6) * TAU;
        c.fillStyle = "#95a89d"; c.beginPath(); c.arc(cx + Math.cos(a) * 26, cy + Math.sin(a) * 26, 5.5, 0, TAU); c.fill();
      }
    }, false);
    M.wadang.map = wadangTex; M.wadang.bumpMap = wadangTex; M.wadang.bumpScale = 0.024; M.wadang.needsUpdate = true;
  }

  // Build Main Hall Interior Sanctuary (close-only — zero map script bloat, identical in mapExterior & viewer!)
  {
    const hallY = 0.84;
    const fm = frame(gMain, 0, -11.35, 0);
    box(gMain, M.carvedAltar, 0, hallY + 0.56, -15.2, 9.0, 1.12, 4.4);
    box(gMain, M.crimsonMaroon, 0, hallY + 0.56, -13.0, 8.6, 1.10, 0.35);
    box(gMain, M.timberDark, 0, hallY + 5.65, -17.15, 7.2, 9.8, 0.35);
    for (const sx of [-1, 1]) {
      box(gMain, M.crimsonMaroon, sx * 3.85, hallY + 4.75, -14.1, 0.96, 8.8, 0.36);
    }
    anchors.couplets.push(
      { p: gMain, f: fm, u: 3.85, y: hallY + 4.75, d: -2.55, w: 0.80, h: 8.0, text: "赫赫振聲靈澤遍南邦崇廟宇", bg: "#4e1c1f", fg: "#f2d266", noBorder: true },
      { p: gMain, f: fm, u: -3.85, y: hallY + 4.75, d: -2.55, w: 0.80, h: 8.0, text: "巍巍瞻道範恩流香海沐汪波", bg: "#4e1c1f", fg: "#f2d266", noBorder: true }
    );
    anchors.cheKung = { p: gMain, pos: v(0, hallY + 1.12, -14.8), scale: 1.0 };

    quad(gMain, M.cofferWood, v(-16.8, 9.20, -3.0), v(16.8, 9.20, -3.0), v(16.8, 15.85, -11.35), v(-16.8, 15.85, -11.35), 1, 1);
    quad(gMain, M.cofferWood, v(16.8, 9.20, -20.1), v(-16.8, 9.20, -20.1), v(-16.8, 15.85, -11.35), v(16.8, 15.85, -11.35), 1, 1);
    box(gMain, M.timberDark, 0, 15.65, -11.35, 30.2, 0.42, 0.44);
    for (const rx of [-11.0, -7.2, -3.6, 0.0, 3.6, 7.2, 11.0]) {
      beam(gMain, M.timberDark, v(rx, 9.15, -3.2), v(rx, 15.72, -11.35), 0.22, 0.28);
      beam(gMain, M.timberDark, v(rx, 9.15, -20.0), v(rx, 15.72, -11.35), 0.22, 0.28);
    }
    for (const sx of [-1, 1]) {
      for (let k = 0; k < 5; k++) {
        const tz = lerp(-15.5, -7.2, k / 4);
        const s = 1.0 - Math.abs(tz - (-11.35)) / 8.5;
        const ty = 9.20 + s * 6.55 - 0.14;
        cyl(gMain, M.lampGlow, sx * 3.8, ty, tz, 0.24, 0.08);
        cyl(gMain, M.lampGlow, sx * 7.4, ty, tz, 0.24, 0.08);
      }
      const gx = sx * 14.85;
      const pts = sx < 0
        ? [v(gx, 9.10, -3.0), v(gx, 9.10, -20.1), v(gx, 15.85, -11.35)]
        : [v(gx, 9.10, -20.1), v(gx, 9.10, -3.0), v(gx, 15.85, -11.35)];
      addFace(gMain, M.sanctuaryWall, pts, [0, 0, 1, 0, 0.5, 1]);
      box(gMain, M.sanctuaryWall, gx - sx * 0.08, 7.65, -11.8, 0.16, 3.0, 16.4);
      box(gMain, M.sanctuaryWall, sx * 22.45, hallY + 4.10, -11.35, 0.16, 8.1, 14.8);
      box(gMain, M.darkWood, gx - sx * 0.16, 9.15, -11.35, 0.30, 0.44, 17.0);
      beam(gMain, M.darkWood, v(gx - sx * 0.18, 9.15, -3.2), v(gx - sx * 0.18, 15.75, -11.35), 0.26, 0.28);
      beam(gMain, M.darkWood, v(gx - sx * 0.18, 9.15, -20.0), v(gx - sx * 0.18, 15.75, -11.35), 0.26, 0.28);

      box(gMain, M.darkWood, sx * 12.85, hallY + 4.65, -12.6, 4.1, 0.44, 14.2);
      box(gMain, M.darkWood, sx * 10.88, hallY + 5.95, -12.6, 0.14, 0.14, 14.2);
      box(gMain, M.darkWood, sx * 10.88, hallY + 4.92, -12.6, 0.14, 0.14, 14.2);
      for (let i = 0; i <= 22; i++) {
        box(gMain, M.darkWood, sx * 10.88, hallY + 5.44, lerp(-19.5, -5.7, i / 22), 0.06, 1.02, 0.06);
      }
      for (const mz of [-18.8, -14.8, -10.6, -6.4]) {
        cyl(gMain, M.crimsonMaroon, sx * 11.02, hallY + 2.38, mz, 0.28, 4.28);
        addStoneDrumBase(gMain, sx * 11.02, hallY, mz, 0.28, 0.34);
      }
    }
    for (const wz of [-16.2, -12.8, -9.4]) {
      box(gMain, M.darkWood, 14.66, hallY + 6.45, wz, 0.16, 1.25, 2.45);
      box(gMain, M.daylightGlass, 14.56, hallY + 6.45, wz, 0.08, 1.02, 2.15);
    }
    for (const wz of [-15.2, -11.4, -7.8]) {
      box(gMain, M.darkWood, -14.66, hallY + 2.35, wz, 0.18, 4.10, 2.35);
      box(gMain, M.daylightGlass, -14.54, hallY + 2.35, wz, 0.08, 3.78, 2.02);
      box(gMain, M.darkWood, -14.48, hallY + 2.35, wz, 0.06, 3.78, 0.08);
      box(gMain, M.darkWood, -14.48, hallY + 2.35, wz, 0.06, 0.08, 2.02);
    }

    box(gMain, M.carvedAltar, 0, hallY + 0.50, -11.6, 5.4, 1.00, 1.24);
    box(gMain, M.granite, 0, hallY + 1.04, -11.6, 5.65, 0.10, 1.38);
    for (const ax of [-1.55, 0, 1.55]) {
      const s = ax === 0 ? 1.0 : 0.84;
      for (let lg = 0; lg < 3; lg++) {
        const a = (lg / 3) * TAU + PI / 6;
        cyl(gMain, M.bronzeDark, ax + 0.22 * s * Math.cos(a), hallY + 1.18, -11.6 + 0.22 * s * Math.sin(a), 0.055 * s, 0.18);
      }
      cyl(gMain, M.antiqueBronze, ax, hallY + 1.38, -11.6, 0.36 * s, 0.28 * s);
      cyl(gMain, M.bronzeDark, ax, hallY + 1.54, -11.6, 0.32 * s, 0.06);
      for (const sx of [-1, 1]) {
        box(gMain, M.antiqueBronze, ax + sx * 0.38 * s, hallY + 1.48, -11.6, 0.08 * s, 0.24 * s, 0.08 * s);
      }
      for (let k = 0; k < 5; k++) {
        const a = (k / 5) * TAU + 0.4;
        cyl(gMain, M.crimsonBright, ax + 0.14 * s * Math.cos(a), hallY + 1.72, -11.6 + 0.14 * s * Math.sin(a), 0.014, 0.42);
      }
    }
    for (const [wx, wz, wr] of [[-3.5, -7.8, 0.18], [3.5, -7.8, -0.18], [-5.2, -12.4, 0.12], [5.2, -12.4, -0.12]]) {
      box(gMain, M.granite, wx, hallY + 0.14, wz, 1.06, 0.28, 1.06);
      box(gMain, M.granite, wx, hallY + 0.68, wz, 0.88, 0.84, 0.88);
      box(gMain, M.graniteLight, wx, hallY + 1.14, wz, 0.96, 0.12, 0.96);
      anchors.windmills.push({ p: gMain, pos: v(wx, hallY + 1.20, wz), rot: wr, scale: 1.0 });
    }
    const dx = -6.6, dz = -11.4;
    for (const px of [-0.52, 0.52]) {
      for (const pz of [-0.52, 0.52]) box(gMain, M.timberDark, dx + px, hallY + 0.50, dz + pz, 0.10, 1.00, 0.10);
      box(gMain, M.timberDark, dx + px, hallY + 0.22, dz, 0.08, 0.08, 1.04);
      box(gMain, M.timberDark, dx, hallY + 0.22, dz + px, 1.04, 0.08, 0.08);
    }
    cyl(gMain, M.drumBody, dx, hallY + 0.68, dz, 0.52, 0.62);
    cyl(gMain, M.drumSkin, dx, hallY + 1.00, dz, 0.50, 0.06);
    cyl(gMain, M.crimsonBright, dx, hallY + 0.44, dz, 0.54, 0.14);
    cyl(gMain, M.gold, dx, hallY + 0.94, dz, 0.53, 0.05);
  }

  // =========================================================================
  // 0. HIGH-RESOLUTION CLOSE-ONLY PROCEDURAL RELIEF & WEATHERED STONE TEXTURES
  //    (Upgrades base materials in close tiers without bloating distant map script!)
  // =========================================================================
  // 0a. Deep weathered carved dark-grey HK granite AO ramp for Guardian Lions (13/29.jpg!)
  {
    const lionTex = makeTex(256, 256, (c, W, H) => {
      const g = c.createLinearGradient(0, 0, W, 0);
      g.addColorStop(0.00, "#1d201d");  // deep lichen-dark mane/pedestal crevice
      g.addColorStop(0.30, "#41453f");  // shadowed weathered HK granite
      g.addColorStop(0.65, "#60645d");  // mid dark-grey weathered carved granite
      g.addColorStop(1.00, "#7c8078");  // raised weathered stone ridge
      c.fillStyle = g;
      c.fillRect(0, 0, W, H);
      // Coarse salt-and-pepper HK biotite/feldspar mineral grains & subtle moss/rain streaks
      for (let k = 0; k < 5600; k++) {
        const s = 0.8 + rand() * 2.2;
        const t = k % 7;
        c.fillStyle = t === 0 ? "rgba(18,22,17,0.42)"
          : t === 1 ? "rgba(170,174,164,0.22)"
          : t === 2 ? "rgba(56,66,46,0.22)"
          : "rgba(38,41,38,0.28)";
        c.fillRect(rand() * W, rand() * H, s, s);
      }
      // Subtle vertical rainwater darkening streaks down pedestal & paws
      for (let k = 0; k < 28; k++) {
        c.fillStyle = "rgba(22,26,21,0.16)";
        c.fillRect(rand() * W, rand() * H * 0.4, 2 + rand() * 5, 40 + rand() * 140);
      }
    }, false);
    M.lionGranite.color.set("#ffffff");
    M.lionGranite.map = lionTex;
    M.lionGranite.bumpMap = lionTex;
    M.lionGranite.bumpScale = 0.044;
    M.lionGranite.roughness = 0.93;
    M.lionGranite.needsUpdate = true;
  }

  // 0b. Granular weathered medium-dark HK granite AO ramp for 4-pose Courtyard Warriors (15/17/32.jpg!)
  {
    const wTex = makeTex(256, 256, (c, W, H) => {
      const g = c.createLinearGradient(0, 0, W, 0);
      g.addColorStop(0.00, "#2c302c");
      g.addColorStop(0.32, "#595d57");
      g.addColorStop(0.68, "#7e827b");
      g.addColorStop(1.00, "#9fa39b");
      c.fillStyle = g;
      c.fillRect(0, 0, W, H);
      for (let k = 0; k < 4800; k++) {
        const s = 0.8 + rand() * 1.9;
        c.fillStyle = k % 5 === 0 ? "rgba(24,26,24,0.34)" : k % 3 === 0 ? "rgba(196,198,190,0.22)" : "rgba(58,64,54,0.22)";
        c.fillRect(rand() * W, rand() * H, s, s);
      }
    }, false);
    M.warriorGranite.color.set("#ffffff");
    M.warriorGranite.map = wTex;
    M.warriorGranite.bumpMap = wTex;
    M.warriorGranite.bumpScale = 0.036;
    M.warriorGranite.roughness = 0.90;
    M.warriorGranite.needsUpdate = true;
  }

  // 0c. Antique glazed Shiwan ceramic (石灣古彩陶) AO ramp for Twin Ridge Dragons & Curled Chiwen (12/14/29.jpg!)
  {
    const shiwanTex = makeTex(256, 256, (c, W, H) => {
      const g = c.createLinearGradient(0, 0, W, 0);
      g.addColorStop(0.00, "#243026");  // deep glazed jade-charcoal crevice
      g.addColorStop(0.28, "#455c42");  // antique jade-bronze kiln shadow
      g.addColorStop(0.58, "#8c6e3b");  // weathered bronze-ochre ceramic body
      g.addColorStop(0.84, "#ad8945");  // antique glazed ochre-gold scale ridge
      g.addColorStop(1.00, "#c8a962");  // kiln-glazed ridge highlight (NOT bright orange plastic!)
      c.fillStyle = g;
      c.fillRect(0, 0, W, H);
      // Subtle vertical polychrome glaze bands (jade base -> ochre body -> muted crimson/gold crest)
      const vg = c.createLinearGradient(0, H, 0, 0);
      vg.addColorStop(0.0, "rgba(38,76,56,0.42)");
      vg.addColorStop(0.35, "rgba(0,0,0,0)");
      vg.addColorStop(0.85, "rgba(138,54,42,0.18)");
      vg.addColorStop(1.0, "rgba(210,180,96,0.22)");
      c.fillStyle = vg;
      c.fillRect(0, 0, W, H);
      for (let k = 0; k < 1800; k++) {
        c.fillStyle = k % 2 ? "rgba(24,32,22,0.18)" : "rgba(232,216,174,0.12)";
        c.fillRect(rand() * W, rand() * H, 2, 2);
      }
    }, false);
    M.ridgeDragon.color.set("#ffffff");
    M.ridgeDragon.map = shiwanTex;
    M.ridgeDragon.bumpMap = shiwanTex;
    M.ridgeDragon.bumpScale = 0.028;
    M.ridgeDragon.roughness = 0.40;
    M.ridgeDragon.metalness = 0.14;
    M.ridgeDragon.needsUpdate = true;
  }

  // 0d. Two Alternating 512x512 High-Relief Mythical-Beast Stone Medallions for Red Perimeter Walls (04.jpg, 143°/323°!)
  //     Plaque 0: Carved Xuanwu Tortoise-and-Coiled-Snake (玄武龜蛇); Plaque 1: Carved Coiled Qilin/Dragon (盤龍瑞獸)
  function makeBeastPlaqueTex(kind) {
    return makeTex(512, 512, (c, W, H) => {
      // Dark weathered granite outer recessed bezel frame
      c.fillStyle = "#2f332f";
      c.fillRect(0, 0, W, H);
      // Rough bush-hammered pale grey-celadon chiseled square stone slab (exact match to 04.jpg!)
      c.fillStyle = "#c8ceb8";
      c.fillRect(24, 24, W - 48, H - 48);
      for (let k = 0; k < 5200; k++) {
        const px = 26 + rand() * (W - 52), py = 26 + rand() * (H - 52);
        const s = 1.4 + rand() * 3.8;
        c.fillStyle = k % 3 === 0 ? "rgba(62,72,50,0.34)" : k % 2 ? "rgba(242,246,226,0.32)" : "rgba(38,44,32,0.24)";
        c.fillRect(px, py, s, s);
      }
      const cx = W / 2, cy = H / 2;
      // Deep undercut circular shadow pocket + sculpted carved dark-grey stone outer border ring
      c.fillStyle = "#161915";
      c.beginPath();
      c.arc(cx + 9, cy + 11, 184, 0, TAU);
      c.fill();
      const ringGrad = c.createRadialGradient(cx - 24, cy - 24, 130, cx, cy, 186);
      ringGrad.addColorStop(0, "#323731");
      ringGrad.addColorStop(0.76, "#5a6056");
      ringGrad.addColorStop(0.88, "#aab0a2");
      ringGrad.addColorStop(0.95, "#3a3f38");
      ringGrad.addColorStop(1, "#1a1d19");
      c.fillStyle = ringGrad;
      c.beginPath();
      c.arc(cx, cy, 182, 0, TAU);
      c.fill();
      // Deep dark-chiseled circular cavity background
      c.fillStyle = "#1d211c";
      c.beginPath();
      c.arc(cx, cy, 152, 0, TAU);
      c.fill();
      // Carved swirling auspicious cloud border scrolls around inner circumference
      for (let i = 0; i < 12; i++) {
        const a = (i / 12) * TAU;
        const px = cx + Math.cos(a) * 130, py = cy + Math.sin(a) * 130;
        c.fillStyle = "#121511";
        c.beginPath();
        c.arc(px + 3, py + 4, 20, 0, TAU);
        c.fill();
        c.fillStyle = "#6c7267";
        c.beginPath();
        c.arc(px, py, 18, 0, TAU);
        c.fill();
        c.strokeStyle = "#b8beb0";
        c.lineWidth = 2.6;
        c.beginPath();
        c.arc(px - 2, py - 2, 10, 0.3, PI * 1.65);
        c.stroke();
      }
      c.lineCap = "round";
      if (kind === 0) {
        // XUANWU (玄武): Detailed sculpted tortoise carapace with hexagonal shell plates + coiled scaly serpent!
        // Carved clawed legs & outstretched tortoise head at top
        for (const [lx, ly, rotA] of [[-74, -46, -0.5], [74, -46, 0.5], [-72, 68, 0.45], [72, 68, -0.45]]) {
          c.fillStyle = "#0e100d";
          c.beginPath();
          c.ellipse(cx + lx + 4, cy + ly + 5, 28, 18, rotA, 0, TAU);
          c.fill();
          c.fillStyle = "#7e8478";
          c.beginPath();
          c.ellipse(cx + lx, cy + ly, 26, 16, rotA, 0, TAU);
          c.fill();
          c.strokeStyle = "#c4cabd";
          c.lineWidth = 2.5;
          c.stroke();
        }
        // Tortoise carapace dome with carved dark crevices & pale chiseled hexagonal plates
        c.fillStyle = "#0f120e";
        c.beginPath();
        c.ellipse(cx + 6, cy + 16, 78, 92, 0, 0, TAU);
        c.fill();
        c.fillStyle = "#686e63";
        c.beginPath();
        c.ellipse(cx, cy + 10, 74, 88, 0, 0, TAU);
        c.fill();
        c.strokeStyle = "#bcc2b4";
        c.lineWidth = 6;
        c.stroke();
        // Hexagonal shell scute cells carved in high relief
        for (const [hx, hy, hr] of [[0, -28, 22], [0, 10, 24], [0, 48, 20], [-38, -8, 20], [38, -8, 20], [-36, 32, 19], [36, 32, 19]]) {
          c.fillStyle = "#252923";
          c.beginPath();
          c.arc(cx + hx + 2, cy + hy + 3, hr, 0, TAU);
          c.fill();
          c.fillStyle = "#9ca295";
          c.beginPath();
          c.arc(cx + hx, cy + hy, hr - 3, 0, TAU);
          c.fill();
          c.strokeStyle = "#333830";
          c.lineWidth = 2.5;
          c.stroke();
        }
        // Coiled scaly serpent winding dramatically across & around the tortoise shell (04.jpg!)
        const drawSerpent = (ox, oy, col, lw) => {
          c.strokeStyle = col;
          c.lineWidth = lw;
          c.beginPath();
          c.moveTo(cx - 88 + ox, cy + 84 + oy);
          c.bezierCurveTo(cx - 122 + ox, cy + 8 + oy, cx - 54 + ox, cy - 92 + oy, cx + 16 + ox, cy - 96 + oy);
          c.bezierCurveTo(cx + 96 + ox, cy - 98 + oy, cx + 114 + ox, cy + 4 + oy, cx + 68 + ox, cy + 62 + oy);
          c.bezierCurveTo(cx + 22 + ox, cy + 102 + oy, cx - 44 + ox, cy + 28 + oy, cx + 8 + ox, cy - 28 + oy);
          c.stroke();
        };
        drawSerpent(5, 6, "#0d100c", 28);
        drawSerpent(0, 0, "#7c8277", 20);
        drawSerpent(-2, -2, "#c8cec0", 7);
        // Sculpted tortoise & serpent heads facing each other at top
        c.fillStyle = "#aeb4a7";
        c.beginPath();
        c.ellipse(cx - 14, cy - 88, 26, 20, -0.3, 0, TAU);
        c.ellipse(cx + 38, cy - 78, 22, 15, 0.4, 0, TAU);
        c.fill();
        c.strokeStyle = "#222620";
        c.lineWidth = 3;
        c.stroke();
      } else {
        // COILED QILIN / DRAGON / PHOENIX RELIEF (瑞龍麒麟): Intricate layered coils, wing plumes & flaming pearl!
        const drawCoil = (ox, oy, col, lw) => {
          c.strokeStyle = col;
          c.lineWidth = lw;
          c.beginPath();
          c.moveTo(cx - 82 + ox, cy + 72 + oy);
          c.bezierCurveTo(cx - 126 + ox, cy - 18 + oy, cx - 48 + ox, cy - 118 + oy, cx + 52 + ox, cy - 82 + oy);
          c.bezierCurveTo(cx + 128 + ox, cy - 42 + oy, cx + 106 + ox, cy + 84 + oy, cx + 14 + ox, cy + 92 + oy);
          c.bezierCurveTo(cx - 56 + ox, cy + 96 + oy, cx - 64 + ox, cy + 6 + oy, cx + 18 + ox, cy - 16 + oy);
          c.stroke();
        };
        drawCoil(5, 6, "#0d100c", 32);
        drawCoil(0, 0, "#7a8075", 22);
        drawCoil(-2, -2, "#c6ccc0", 7);
        // Carved fine cross-hatched scale ribs & feathered mane/wing plumes radiating around body
        for (let i = 0; i < 18; i++) {
          const a = (i / 18) * TAU;
          const r1 = 54 + (i % 3) * 18;
          c.strokeStyle = i % 2 ? "#c2c8ba" : "#3a3f37";
          c.lineWidth = 3.2;
          c.beginPath();
          c.arc(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1, 14, a - 0.9, a + 0.9);
          c.stroke();
        }
        // Sculpted horned dragon head & central carved pearl
        c.fillStyle = "#b2b8aa";
        c.beginPath();
        c.ellipse(cx + 26, cy - 22, 34, 24, -0.35, 0, TAU);
        c.fill();
        c.strokeStyle = "#1d211c";
        c.lineWidth = 3.5;
        c.stroke();
        c.fillStyle = "#d0d6c8";
        c.beginPath();
        c.arc(cx - 28, cy + 16, 20, 0, TAU);
        c.fill();
        c.stroke();
      }
      // Stone chiseled micro-grain over the carved relief for authentic granite texture
      for (let k = 0; k < 2200; k++) {
        c.fillStyle = k % 2 ? "rgba(18,22,16,0.16)" : "rgba(230,236,220,0.12)";
        c.fillRect(cx - 175 + rand() * 350, cy - 175 + rand() * 350, 1.5, 1.5);
      }
    }, false);
  }
  const beastTex0 = makeBeastPlaqueTex(0);
  M.wallMedallion.map = beastTex0;
  M.wallMedallion.bumpMap = beastTex0;
  M.wallMedallion.bumpScale = 0.056;
  M.wallMedallion.needsUpdate = true;
  const beastTex1 = makeBeastPlaqueTex(1);
  M.wallMedallionAlt.map = beastTex1;
  M.wallMedallionAlt.bumpMap = beastTex1;
  M.wallMedallionAlt.bumpScale = 0.056;
  M.wallMedallionAlt.needsUpdate = true;

  // 0e. Ornate Gilded Polychrome Cloister Relief Frieze Plaques (金框彩繪浮雕橫額, 08.jpg left!)
  {
    const friezeTex = makeTex(512, 128, (c, W, H) => {
      c.fillStyle = "#223438";
      c.fillRect(0, 0, W, H);
      c.strokeStyle = "#d8ad46";
      c.lineWidth = 8;
      c.strokeRect(6, 6, W - 12, H - 12);
      // Swirling traditional polychrome landscape/cloud/dragon-phoenix relief scene
      for (let i = 0; i < 16; i++) {
        const px = 32 + i * 29;
        const py = 40 + ((i * 23) % 48);
        c.fillStyle = i % 4 === 0 ? "#c89d42" : i % 4 === 1 ? "#4b7c68" : i % 4 === 2 ? "#b84a42" : "#d8c494";
        c.beginPath();
        c.ellipse(px, py, 20, 13, (i % 3 - 1) * 0.4, 0, TAU);
        c.fill();
        c.strokeStyle = "#182022";
        c.lineWidth = 2;
        c.stroke();
      }
    }, false);
    M.cloisterFrieze.color.set("#ffffff");
    M.cloisterFrieze.map = friezeTex;
    M.cloisterFrieze.bumpMap = friezeTex;
    M.cloisterFrieze.bumpScale = 0.025;
    M.cloisterFrieze.needsUpdate = true;
  }

  // 0f. Dark-Crimson Gold-Trimmed Embroidered Temple Silk Banner Texture (29.jpg!)
  {
    const bannerTex = makeTex(256, 512, (c, W, H) => {
      c.fillStyle = "#6d1b24"; // deep antique crimson-burgundy silk (NOT bright flat red!)
      c.fillRect(0, 0, W, H);
      // Wide antique gold embroidered border & inner corner key-fret
      c.strokeStyle = "#d4a644";
      c.lineWidth = 18;
      c.strokeRect(14, 14, W - 28, H - 28);
      c.strokeStyle = "#f0cb68";
      c.lineWidth = 4;
      c.strokeRect(30, 30, W - 60, H - 60);
      // Gold silk sheen & soft vertical drape fold shadows
      for (let x = 0; x < W; x += 48) {
        const fg = c.createLinearGradient(x, 0, x + 48, 0);
        fg.addColorStop(0, "rgba(18,4,8,0.34)");
        fg.addColorStop(0.5, "rgba(255,215,140,0.08)");
        fg.addColorStop(1, "rgba(18,4,8,0.30)");
        c.fillStyle = fg;
        c.fillRect(x, 0, 48, H);
      }
      // Central embroidered gold temple emblem medallion
      c.strokeStyle = "#e8be56";
      c.lineWidth = 7;
      c.beginPath();
      c.arc(W / 2, H * 0.46, 58, 0, TAU);
      c.stroke();
      c.fillStyle = "#ecc45e";
      c.font = "700 68px 'Kaiti TC','Noto Serif CJK TC',serif";
      c.textAlign = "center";
      c.textBaseline = "middle";
      c.fillText("車", W / 2, H * 0.46);
    }, false);
    M.bannerRed.color.set("#ffffff");
    M.bannerRed.map = bannerTex;
    M.bannerRed.roughness = 0.80;
    M.bannerRed.needsUpdate = true;
  }

  // 0g. Close-only detailed architectural canvas textures moved from map script (keeps map script < 100 KB!)
  {
    const goldScrollTex = makeTex(512, 128, (c, w, h) => {
      c.fillStyle = "#24211e";
      c.fillRect(0, 0, w, h);
      c.fillStyle = "#d9ad42";
      c.fillRect(0, 6, w, 5);
      c.fillRect(0, h - 11, w, 5);
      const drawCluster = (cx) => {
        c.strokeStyle = "#f2ca5c";
        c.lineWidth = 4.2;
        for (const [dx, dy, rx, ry] of [[0, 0, 32, 26], [-34, 4, 22, 16], [34, 4, 22, 16], [-56, 8, 15, 11], [56, 8, 15, 11]]) {
          c.beginPath();
          c.ellipse(cx + dx, h * 0.50 + dy, rx, ry, 0, 0, TAU);
          c.stroke();
          c.beginPath();
          c.arc(cx + dx, h * 0.50 + dy, ry * 0.55, 0.25, PI * 1.75);
          c.stroke();
        }
        c.fillStyle = "#ffe080";
        c.beginPath();
        c.arc(cx, h * 0.50, 9, 0, TAU);
        c.fill();
        c.strokeStyle = "#e0b444";
        c.lineWidth = 3.0;
        c.beginPath();
        c.moveTo(cx - 66, h * 0.76);
        c.quadraticCurveTo(cx, h * 0.92, cx + 66, h * 0.76);
        c.moveTo(cx - 52, h * 0.24);
        c.quadraticCurveTo(cx, h * 0.10, cx + 52, h * 0.24);
        c.stroke();
      };
      drawCluster(w * 0.25);
      drawCluster(w * 0.75);
    });
    M.medallionGold.map = goldScrollTex;
    M.medallionGold.emissiveMap = goldScrollTex;
    M.medallionGold.needsUpdate = true;

    const dragonDiscTex = makeTex(512, 512, (c, w, h) => {
      c.fillStyle = "#d8d8d0";
      c.fillRect(0, 0, w, h);
      const cx = w / 2, cy = h / 2;
      const rg = c.createRadialGradient(cx - 18, cy - 18, 40, cx, cy, 250);
      rg.addColorStop(0, "#ecece4");
      rg.addColorStop(0.78, "#d4d5cd");
      rg.addColorStop(0.89, "#8c8f88");
      rg.addColorStop(0.96, "#e4e4dc");
      rg.addColorStop(1, "#72756e");
      c.fillStyle = rg;
      c.beginPath();
      c.arc(cx, cy, 252, 0, TAU);
      c.fill();
      c.fillStyle = "#a8aba4";
      c.beginPath();
      c.arc(cx, cy, 206, 0, TAU);
      c.fill();
      for (let i = 0; i < 14; i++) {
        const a = (i / 14) * TAU;
        const px = cx + Math.cos(a) * 148, py = cy + Math.sin(a) * 148;
        c.fillStyle = "#62655f";
        c.beginPath();
        c.arc(px + 5, py + 6, 30, 0, TAU);
        c.fill();
        c.fillStyle = i % 2 ? "#d2d3cb" : "#c5c6be";
        c.beginPath();
        c.arc(px, py, 28, 0, TAU);
        c.fill();
        c.strokeStyle = "#7a7d76";
        c.lineWidth = 4;
        c.beginPath();
        c.arc(px, py, 14, 0.2, PI * 1.6);
        c.stroke();
      }
      c.lineCap = "round";
      c.strokeStyle = "#565952";
      c.lineWidth = 34;
      c.beginPath();
      c.arc(cx + 5, cy + 6, 108, -0.7, PI * 1.48);
      c.stroke();
      c.strokeStyle = "#dcddd5";
      c.lineWidth = 28;
      c.beginPath();
      c.arc(cx, cy, 108, -0.7, PI * 1.48);
      c.stroke();
      for (let i = 0; i < 22; i++) {
        const a = -0.6 + (i / 21) * (PI * 1.45 + 0.6);
        c.strokeStyle = "#7e817a";
        c.lineWidth = 3;
        c.beginPath();
        c.arc(cx + Math.cos(a) * 108, cy + Math.sin(a) * 108, 11, a - 1, a + 1);
        c.stroke();
      }
      c.fillStyle = "#e2e3db";
      c.beginPath();
      c.ellipse(cx + 82, cy - 68, 42, 26, -0.45, 0, TAU);
      c.fill();
      c.strokeStyle = "#63665f";
      c.lineWidth = 4;
      c.stroke();
      c.fillStyle = "#e6e7df";
      c.beginPath();
      c.arc(cx, cy, 32, 0, TAU);
      c.fill();
      c.stroke();
    }, false);
    M.dragonDisc.map = dragonDiscTex;
    M.dragonDisc.bumpMap = dragonDiscTex;
    M.dragonDisc.bumpScale = 0.038;
    M.dragonDisc.needsUpdate = true;

    const oldMuralTex = makeTex(512, 128, (c, w, h) => {
      c.fillStyle = "#e0dad0";
      c.fillRect(0, 0, w, h);
      c.strokeStyle = "#c2bbb0";
      c.lineWidth = 6;
      c.strokeRect(4, 4, w - 8, h - 8);
      c.strokeStyle = "#4b3b30";
      c.lineWidth = 4;
      c.beginPath();
      c.moveTo(16, 24);
      c.quadraticCurveTo(160, 92, 340, 58);
      c.quadraticCurveTo(420, 44, 492, 74);
      c.stroke();
      c.beginPath();
      c.moveTo(180, 68);
      c.lineTo(250, 26);
      c.moveTo(310, 62);
      c.lineTo(380, 28);
      c.stroke();
      for (let i = 0; i < 24; i++) {
        const bx = 40 + (i * 19) % 440, by = 24 + ((i * 31) % 72);
        c.fillStyle = i % 3 === 0 ? "#c2444a" : i % 3 === 1 ? "#d46c70" : "#52784e";
        c.beginPath();
        c.arc(bx, by, i % 3 === 2 ? 6 : 4.5, 0, TAU);
        c.fill();
      }
      for (const [bx, by] of [[192, 42], [248, 38]]) {
        c.fillStyle = "#deb844";
        c.beginPath();
        c.ellipse(bx, by, 12, 7, -0.2, 0, TAU);
        c.fill();
        c.fillStyle = "#2e3133";
        c.beginPath();
        c.arc(bx + 9, by - 3, 4.5, 0, TAU);
        c.fill();
      }
    }, false);
    M.oldMural.map = oldMuralTex;
    M.oldMural.needsUpdate = true;

    const cofferTex = makeTex(512, 512, (c, w, h) => {
      c.fillStyle = "#361e10";
      c.fillRect(0, 0, w, h);
      for (let y = 0; y < h; y += 128) {
        for (let x = 0; x < w; x += 128) {
          c.fillStyle = "#6c4224";
          c.fillRect(x + 8, y + 8, 112, 112);
          c.fillStyle = "#4d2d17";
          c.fillRect(x + 22, y + 22, 84, 84);
          c.strokeStyle = "#b88246";
          c.lineWidth = 4.5;
          c.strokeRect(x + 24, y + 24, 80, 80);
          c.fillStyle = "#7e502c";
          c.fillRect(x + 38, y + 38, 52, 52);
          c.strokeStyle = "#361e10";
          c.lineWidth = 3;
          c.strokeRect(x + 38, y + 38, 52, 52);
        }
      }
    });
    cofferTex.repeat.set(6, 3);
    M.cofferWood.map = cofferTex;
    M.cofferWood.emissiveMap = cofferTex;
    M.cofferWood.needsUpdate = true;

    const carvedAltarTex = makeTex(512, 128, (c, w, h) => {
      c.fillStyle = "#9c9588";
      c.fillRect(0, 0, w, h);
      for (let p = 0; p < 4; p++) {
        const px = 12 + p * 124;
        c.fillStyle = "#7c766b";
        c.fillRect(px, 14, 112, h - 28);
        c.fillStyle = "#a69f92";
        c.fillRect(px + 6, 20, 100, h - 40);
        c.strokeStyle = "#625d54";
        c.lineWidth = 3.5;
        c.beginPath();
        c.arc(px + 56, h * 0.5, 28, 0.2, PI * 1.7);
        c.stroke();
        c.strokeStyle = "#c8c2b4";
        c.lineWidth = 3;
        c.beginPath();
        c.arc(px + 34, h * 0.52, 15, 0, PI * 1.6);
        c.arc(px + 78, h * 0.48, 15, PI * 0.4, TAU);
        c.stroke();
      }
      for (let k = 0; k < 1200; k++) {
        c.fillStyle = k % 2 ? "rgba(48,45,40,0.12)" : "rgba(225,220,210,0.10)";
        c.fillRect(rand() * w, rand() * h, 1.4, 1.4);
      }
    });
    M.carvedAltar.map = carvedAltarTex;
    M.carvedAltar.bumpMap = carvedAltarTex;
    M.carvedAltar.bumpScale = 0.028;
    M.carvedAltar.needsUpdate = true;

    const cheKungGoldTex = makeTex(256, 64, (c, w, h) => {
      const g = c.createLinearGradient(0, 0, w, 0);
      g.addColorStop(0.00, "#462b08");
      g.addColorStop(0.28, "#8c5c16");
      g.addColorStop(0.58, "#d9a230");
      g.addColorStop(0.86, "#f7ca4d");
      g.addColorStop(1.00, "#ffe078");
      c.fillStyle = g;
      c.fillRect(0, 0, w, h);
      for (let k = 0; k < 600; k++) {
        c.fillStyle = k % 2 ? "rgba(255,244,196,0.08)" : "rgba(62,36,6,0.08)";
        c.fillRect(rand() * w, rand() * h, 3, 2);
      }
    }, false);
    M.cheKungGold.map = cheKungGoldTex;
    M.cheKungGold.needsUpdate = true;
  }

  // =========================================================================
  // 1. MOUNT ALL BLENDER 5.2.6 SCULPTED MESHES (IDENTICAL IN MAP-CLOSE & VIEWER)
  // =========================================================================
  const ridgeDragonGeo = window.cheKungRidgeDragon(T);
  for (const d of anchors.ridgeDragons) {
    inst(d.p, ridgeDragonGeo, M.ridgeDragon, d.pos.x, d.pos.y, d.pos.z, d.scale, d.scale, d.scale, d.rot);
  }
  const chiwenGeo = window.cheKungRidgeChiwen(T);
  for (const ch of anchors.chiwens) {
    inst(ch.p, chiwenGeo, M.ridgeDragon, ch.pos.x, ch.pos.y, ch.pos.z, ch.scale, ch.scale, ch.scale, ch.rot);
  }

  const lionGeo = window.cheKungGuardianLion(T);
  for (const l of anchors.lions) {
    inst(l.p, lionGeo, M.lionGranite, l.pos.x, l.pos.y, l.pos.z, l.scale, l.scale, l.scale, l.rot);
  }

  // Mount ALL 4 distinct civil & military granite official poses symmetrically on East & West rows (15/17.jpg!)
  const warriorGeos = [
    window.cheKungWarriorStatue(T),
    window.cheKungWarriorStatueB(T),
    window.cheKungWarriorStatueC(T),
    window.cheKungWarriorStatueD(T),
  ];
  for (const w of anchors.warriors) {
    const wg = warriorGeos[w.pose % warriorGeos.length];
    inst(w.p, wg, M.warriorGranite, w.pos.x, w.pos.y, w.pos.z, w.scale, w.scale, w.scale, w.rot);
  }

  // Natural multi-segment draped folded crimson & gold silk temple banners flanking Main Gate (29.jpg!)
  // Continuous UV v = [1..0] from top to bottom so ONE seamless gold-bordered silk banner drapes across all 7 folds!
  for (const b of anchors.banners) {
    const nSeg = 7;
    const pTop = b.top, pBot = b.bot;
    const wFlag = 0.68;
    let prevL = null, prevR = null, prevV = 1.0;
    for (let i = 0; i <= nSeg; i++) {
      const t = i / nSeg;
      const droop = Math.sin(t * PI * 0.85) * 0.24;
      const ripple = Math.sin(t * PI * 3.0) * 0.09;
      const taper = 1.0 - t * 0.26;
      const base = pTop.clone().lerp(pBot, t);
      const pL = v(base.x, base.y - droop * 0.35, base.z + ripple);
      const pR = v(base.x + b.sx * wFlag * taper, base.y - 0.34 - droop * 0.85, base.z + 0.14 - ripple);
      const curV = 1.0 - t;
      if (prevL) {
        addFace(b.p, M.bannerRed, [prevL, prevR, pR, pL], [0, prevV, 1, prevV, 1, curV, 0, curV]);
      }
      prevL = pL;
      prevR = pR;
      prevV = curV;
    }
  }

  // Open 4-pillar antique bronze pagoda censer with gleaming gilded spire jewel (11/31.jpg!)
  const cauldronGeo = window.cheKungIncenseCauldron(T);
  for (const c of anchors.cauldrons) {
    inst(c.p, cauldronGeo, M.antiqueBronze, c.pos.x, c.pos.y, c.pos.z, c.scale, c.scale, c.scale, c.rot);
    // Gleaming golden pearl jewel crowning the pagoda spire
    inst(c.p, smallSphereGeo, M.brightGold, c.pos.x, c.pos.y + 3.52 * c.scale, c.pos.z, 0.14 * c.scale, 0.16 * c.scale, 0.14 * c.scale);
    // Glowing joss sticks visible clearly inside the open 4-pillar chamber
    for (let i = 0; i < 9; i++) {
      const a = (i / 9) * TAU;
      const r = (0.14 + (i % 3) * 0.08) * c.scale;
      cyl(
        c.p, i % 2 ? M.crimsonBright : M.brightGold,
        c.pos.x + r * Math.cos(a),
        c.pos.y + 1.68 * c.scale,
        c.pos.z + r * Math.sin(a),
        0.016 * c.scale, 0.56 * c.scale
      );
    }
  }

  const windmillGeo = window.cheKungFortuneWindmill(T);
  for (const wm of anchors.windmills) {
    inst(wm.p, windmillGeo, M.brass, wm.pos.x, wm.pos.y, wm.pos.z, wm.scale, wm.scale, wm.scale, wm.rot);
  }

  if (anchors.cheKung) {
    const ckGeo = window.cheKungDeityStatue(T);
    const d = anchors.cheKung;
    inst(d.p, ckGeo, M.cheKungGold, d.pos.x, d.pos.y, d.pos.z, d.scale, d.scale, d.scale, 0);
  }

  // =========================================================================
  // 2. PERMANENT CALLIGRAPHY PLAQUES & HISTORIC COUPLETS
  // =========================================================================
  const planeGeo = new T.PlaneGeometry(1, 1);
  const fontStack = "'Kaiti TC','AR PL UKai TW','Noto Serif CJK TC','Songti TC','PMingLiU',serif";

  for (const q of anchors.plaques) {
    const { p, f, u, y, d, w, h, text, reverse = false, back = false, bg, fg, border } = q;
    f.box(M.gold, u, y, d, w + 0.12, h + 0.12, 0.10);
    f.box(M.charcoalBeam, u, y, d, w + 0.03, h + 0.03, 0.13);
    const tex = makeTex(768, 256, (c, W, H) => {
      c.fillStyle = bg;
      c.fillRect(0, 0, W, H);
      c.strokeStyle = border;
      c.lineWidth = 10;
      c.strokeRect(10, 10, W - 20, H - 20);
      c.strokeStyle = fg;
      c.lineWidth = 3;
      c.strokeRect(22, 22, W - 44, H - 44);
      // Corner traditional scroll flourishes (08/29.jpg)
      for (const sx of [34, W - 34]) {
        for (const sy of [34, H - 34]) {
          c.strokeStyle = fg;
          c.lineWidth = 3;
          c.beginPath();
          c.arc(sx, sy, 10, 0, TAU);
          c.stroke();
        }
      }
      c.fillStyle = fg;
      c.textAlign = "center";
      c.textBaseline = "middle";
      const shown = reverse ? [...text].reverse().join("") : text;
      const chars = [...shown];
      c.font = `700 ${Math.round(H * 0.54)}px ${fontStack}`;
      const span = W - 128;
      const step = span / chars.length;
      chars.forEach((chStr, idx) => {
        c.fillText(chStr, 64 + (idx + 0.5) * step, H * 0.52, step * 0.88);
      });
    }, false);
    const faceMat = new T.MeshStandardMaterial({ map: tex, roughness: 0.38, metalness: 0.24 });
    const pt = f.pt(u, y, d + (back ? -0.08 : 0.08));
    const faceMesh = new T.Mesh(planeGeo, faceMat);
    faceMesh.position.copy(pt);
    faceMesh.scale.set(w, h, 1);
    faceMesh.rotation.y = f.angle + (back ? PI : 0);
    p.add(faceMesh);
  }

  for (const cp of anchors.couplets) {
    const { p, f, u, y, d, w, h, text, back = false, bg = "#1c1c1b", fg = "#eccd64", noBorder = false } = cp;
    const tex = makeTex(192, 1024, (c, W, H) => {
      c.fillStyle = bg;
      c.fillRect(0, 0, W, H);
      // Subtle speckled granite or dark maroon wood grain behind gold calligraphy
      for (let k = 0; k < 400; k++) {
        c.fillStyle = k % 2 ? "rgba(255,255,255,0.03)" : "rgba(0,0,0,0.08)";
        c.fillRect(rand() * W, rand() * H, 2, 2);
      }
      if (!noBorder) {
        c.strokeStyle = fg;
        c.lineWidth = 4;
        c.strokeRect(10, 10, W - 20, H - 20);
      }
      c.fillStyle = fg;
      c.textAlign = "center";
      c.textBaseline = "middle";
      const chars = [...text];
      const pad = 44;
      const step = (H - pad * 2) / chars.length;
      c.font = `700 ${Math.round(Math.min(step * 0.78, 108))}px ${fontStack}`;
      chars.forEach((chStr, idx) => {
        c.fillText(chStr, W * 0.5, pad + (idx + 0.5) * step, W - 36);
      });
    }, false);
    const faceMat = new T.MeshStandardMaterial({ map: tex, roughness: 0.44, metalness: 0.22 });
    const pt = f.pt(u, y, d + (back ? -0.02 : 0.02));
    const faceMesh = new T.Mesh(planeGeo, faceMat);
    faceMesh.position.copy(pt);
    faceMesh.scale.set(w, h, 1);
    faceMesh.rotation.y = f.angle + (back ? PI : 0);
    p.add(faceMesh);
  }

  // =========================================================================
  // 3. BELL TOWER ARCHED BRASS-STUDDED DOUBLE WOODEN DOORS (08.jpg)
  // =========================================================================
  {
    const archedDoorTex = makeTex(256, 320, (c, W, H) => {
      c.fillStyle = "#ddd7ca"; // cream surrounding wall spandrels outside arch
      c.fillRect(0, 0, W, H);
      c.fillStyle = "#4c1c1b";
      c.beginPath();
      c.moveTo(10, H);
      c.lineTo(10, 128);
      c.arc(W / 2, 128, W / 2 - 10, PI, 0);
      c.lineTo(W - 10, H);
      c.closePath();
      c.fill();
      // Center vertical door split & rows of brass studs (銅釘, 08.jpg!)
      c.fillStyle = "#260d0c";
      c.fillRect(W / 2 - 2, 14, 4, H - 14);
      c.fillStyle = "#c89e46";
      for (let row = 0; row < 7; row++) {
        const sy = 112 + row * 28;
        for (let col = 0; col < 6; col++) {
          const sx = 30 + col * 39;
          const dx = sx - W / 2, dy = sy - 128;
          if (sy < 128 && Math.hypot(dx, dy) > W / 2 - 22) continue;
          c.beginPath();
          c.arc(sx, sy, 4.2, 0, TAU);
          c.fill();
        }
      }
      // Two ring knockers
      c.strokeStyle = "#d9b052";
      c.lineWidth = 4;
      for (const kx of [W / 2 - 26, W / 2 + 26]) {
        c.beginPath();
        c.arc(kx, 210, 11, 0, TAU);
        c.stroke();
      }
    }, false);
    const doorMat = new T.MeshStandardMaterial({ map: archedDoorTex, roughness: 0.68, metalness: 0.16 });
    for (const bd of anchors.bellDoors) {
      const m = new T.Mesh(planeGeo, doorMat);
      m.position.copy(bd.f.pt(0, bd.y, bd.d));
      m.scale.set(bd.w, bd.h, 1);
      m.rotation.y = bd.f.angle;
      gTowers.add(m);
    }
  }

  // =========================================================================
  // 4. MAIN HALL SANCTUARY: CARVED CLOUD-DRAGON BACK SCREEN, UPPER-LEFT BLACK-GOLD MURAL,
  //    PALACE LANTERNS WITH RED TASSELS, TABLET RACK, LAMP PAGODAS & WEAPON RACKS (30.jpg!)
  // =========================================================================
  const hallY = 0.84;

  // Ultra-Dense Sculpted Dark-Bronze & Burnished-Gold Cloud-and-Dragon Relief Screen behind General Che Kung (雲龍浮雕背光屏風, 30.jpg!)
  {
    const screenTex = makeTex(1024, 1024, (c, W, H) => {
      c.fillStyle = "#2b1c0e";
      c.fillRect(0, 0, W, H);
      // Warm deep bronze radial glow behind Che Kung's golden body
      const rg = c.createRadialGradient(W / 2, H * 0.44, 60, W / 2, H * 0.44, 540);
      rg.addColorStop(0.0, "#6c481c");
      rg.addColorStop(0.45, "#462d11");
      rg.addColorStop(0.85, "#2b1a0b");
      rg.addColorStop(1.0, "#1c1107");
      c.fillStyle = rg;
      c.fillRect(0, 0, W, H);

      // Edge-to-edge dense carved interlocking ruyi auspicious cloud relief (ZERO bare black empty gaps!)
      c.lineCap = "round";
      const rows = 11, cols = 8;
      for (let r = 0; r < rows; r++) {
        for (let col = 0; col < cols; col++) {
          const cx = 64 + col * ((W - 128) / (cols - 1)) + (r % 2 ? 32 : -12) + (rand() - 0.5) * 16;
          const cy = 62 + r * ((H - 124) / (rows - 1)) + (rand() - 0.5) * 14;
          const rad = 42 + (r + col) % 3 * 9;
          // Deep recessed bronze shadow undercut
          c.fillStyle = "#180e06";
          c.beginPath();
          c.ellipse(cx + 6, cy + 7, rad * 1.18, rad * 0.72, 0, 0, TAU);
          c.fill();
          // Sculpted mid-bronze cloud body
          c.fillStyle = (r + col) % 2 ? "#6e4c1e" : "#5c3e18";
          c.beginPath();
          c.ellipse(cx, cy, rad * 1.12, rad * 0.66, 0, 0, TAU);
          c.fill();
          // Layered swirling ruyi-cloud gold relief curls
          c.strokeStyle = "#b88936";
          c.lineWidth = 7;
          c.beginPath();
          c.arc(cx - rad * 0.34, cy + 2, rad * 0.44, 0.3, PI * 1.78);
          c.stroke();
          c.beginPath();
          c.arc(cx + rad * 0.34, cy - 2, rad * 0.40, -0.5, PI * 1.35);
          c.stroke();
          c.strokeStyle = "#e6bc5c";
          c.lineWidth = 3;
          c.beginPath();
          c.arc(cx, cy - 4, rad * 0.52, PI * 1.05, TAU - 0.15);
          c.stroke();
        }
      }
      // Twin massive heavily-scaled ascending imperial relief dragons coiling densely on both sides!
      for (const sx of [-1, 1]) {
        const drawDragon = (ox, oy, col, lw) => {
          c.strokeStyle = col;
          c.lineWidth = lw;
          c.beginPath();
          c.moveTo(W / 2 + sx * 360 + ox, H - 70 + oy);
          c.bezierCurveTo(W / 2 + sx * 190 + ox, H * 0.76 + oy, W / 2 + sx * 410 + ox, H * 0.54 + oy, W / 2 + sx * 255 + ox, H * 0.32 + oy);
          c.bezierCurveTo(W / 2 + sx * 150 + ox, H * 0.17 + oy, W / 2 + sx * 92 + ox, H * 0.12 + oy, W / 2 + sx * 42 + ox, H * 0.15 + oy);
          c.stroke();
        };
        drawDragon(8, 10, "#120a04", 54);
        drawDragon(0, 0, "#9c7228", 40);
        drawDragon(-3, -3, "#dfba58", 18);
        drawDragon(-5, -5, "#f8dc82", 6);
        // Sculpted dragon dorsal flame plumes & cloud tendrils
        for (let k = 0; k < 14; k++) {
          const t = k / 13;
          const dy = H - 100 - t * (H - 240);
          const dx = W / 2 + sx * (280 + Math.sin(t * PI * 3.0) * 95);
          c.strokeStyle = k % 2 ? "#e2b852" : "#9c6e26";
          c.lineWidth = 5;
          c.beginPath();
          c.arc(dx, dy, 26, 0.2, PI * 1.6);
          c.stroke();
        }
      }
      // Ornate carved outer temple bronze frame border
      c.strokeStyle = "#8a6224";
      c.lineWidth = 24;
      c.strokeRect(16, 16, W - 32, H - 32);
      c.strokeStyle = "#e0b44e";
      c.lineWidth = 5;
      c.strokeRect(36, 36, W - 72, H - 72);
    }, false);
    const screenMat = new T.MeshStandardMaterial({
      map: screenTex, bumpMap: screenTex, bumpScale: 0.068,
      roughness: 0.36, metalness: 0.62,
      emissive: "#543810", emissiveMap: screenTex, emissiveIntensity: 0.30,
    });
    hk.satin(screenMat, 0.38);
    const sm = new T.Mesh(planeGeo, screenMat);
    sm.position.set(0, hallY + 5.65, -16.94);
    sm.scale.set(6.5, 9.1, 1);
    gMain.add(sm);
  }

  // Large Upper-Left Black-and-Gold Relief Mural inside Main Hall (巨幅黑金浮雕壁畫, 30.jpg upper-left!)
  {
    const muralTex = makeTex(768, 192, (c, W, H) => {
      c.fillStyle = "#1b1815";
      c.fillRect(0, 0, W, H);
      c.strokeStyle = "#a8843a";
      c.lineWidth = 8;
      c.strokeRect(8, 8, W - 16, H - 16);
      c.strokeStyle = "#d9b45a";
      c.lineWidth = 2.5;
      c.strokeRect(18, 18, W - 36, H - 36);
      // Swirling gold-on-black historical relief figures, clouds & calligraphic columns
      for (let i = 0; i < 26; i++) {
        const px = 38 + i * 27;
        c.strokeStyle = i % 3 === 0 ? "#e2be62" : "#9c7b34";
        c.lineWidth = 2.6;
        c.beginPath();
        c.moveTo(px, 34);
        c.bezierCurveTo(px - 10, 74, px + 14, 118, px - 4, 158);
        c.stroke();
        c.beginPath();
        c.arc(px + 6, 48 + (i * 29) % 96, 12, 0.2, PI * 1.6);
        c.stroke();
      }
    }, false);
    const muralMat = new T.MeshStandardMaterial({
      map: muralTex, roughness: 0.46, metalness: 0.42,
      emissive: "#3b2c10", emissiveMap: muralTex, emissiveIntensity: 0.24,
    });
    const mm = new T.Mesh(planeGeo, muralMat);
    mm.position.set(-14.62, hallY + 7.25, -10.8);
    mm.scale.set(10.6, 2.35, 1);
    mm.rotation.y = PI / 2;
    gMain.add(mm);
  }

  // Permanent golden prayer tablet board standing left of Che Kung altar (crisp geometric cells, no illegible miniature text)
  {
    const tabTex = makeTex(384, 512, (c, W, H) => {
      c.fillStyle = "#e2be52";
      c.fillRect(0, 0, W, H);
      c.strokeStyle = "#7c521c";
      c.lineWidth = 8;
      c.strokeRect(6, 6, W - 12, H - 12);
      const cols = 4, rows = 4, cw = (W - 24) / cols, ch = (H - 24) / rows;
      for (let r = 0; r < rows; r++) {
        for (let col = 0; col < cols; col++) {
          const x = 12 + col * cw, y = 12 + r * ch;
          c.fillStyle = (r + col) % 2 ? "#ebd070" : "#e2be52";
          c.fillRect(x + 3, y + 3, cw - 6, ch - 6);
          c.strokeStyle = "#9c6d24";
          c.lineWidth = 2.5;
          c.strokeRect(x + 4, y + 4, cw - 8, ch - 8);
          c.strokeStyle = "#7c481c";
          c.lineWidth = 1.5;
          c.strokeRect(x + 9, y + 9, cw - 18, ch - 18);
          // Miniature crimson top crown bar & stylized golden-brown geometric plaque motifs
          c.fillStyle = "#9c2d1e";
          c.fillRect(x + 14, y + 14, cw - 28, 8);
          c.fillStyle = "#6c3618";
          for (let k = 0; k < 4; k++) {
            const my = y + 32 + k * ((ch - 48) / 4);
            c.fillRect(x + cw * 0.34, my, cw * 0.32, 6);
            c.fillRect(x + cw * 0.45, my - 3, cw * 0.10, 12);
          }
        }
      }
    }, false);
    box(gMain, M.darkWood, -7.8, hallY + 1.42, -13.2, 1.95, 2.55, 0.16, 0.35);
    const tabMat = new T.MeshStandardMaterial({ map: tabTex, roughness: 0.42, metalness: 0.32 });
    const tabMesh = new T.Mesh(planeGeo, tabMat);
    tabMesh.position.set(-7.75, hallY + 1.44, -13.10);
    tabMesh.scale.set(1.80, 2.35, 1);
    tabMesh.rotation.y = 0.35;
    gMain.add(tabMesh);
  }

  // Conical tiered golden prayer-lamp pagodas (祈福光明燈塔) & ceremonial weapon racks flanking Che Kung
  const lampTowerTex = makeTex(256, 256, (c, W, H) => {
    c.fillStyle = "#7a2418";
    c.fillRect(0, 0, W, H);
    const cols = 12, rows = 14, cw = W / cols, ch = H / rows;
    for (let r = 0; r < rows; r++) {
      for (let col = 0; col < cols; col++) {
        c.fillStyle = "#f8cf6e";
        c.beginPath();
        c.arc(col * cw + cw * 0.5, r * ch + ch * 0.55, cw * 0.34, PI, 0);
        c.lineTo(col * cw + cw * 0.84, r * ch + ch * 0.90);
        c.lineTo(col * cw + cw * 0.16, r * ch + ch * 0.90);
        c.closePath();
        c.fill();
        c.fillStyle = "#c94c1c";
        c.beginPath();
        c.arc(col * cw + cw * 0.5, r * ch + ch * 0.62, cw * 0.14, 0, TAU);
        c.fill();
      }
    }
  });
  const lampTowerMat = new T.MeshStandardMaterial({
    map: lampTowerTex, roughness: 0.42, metalness: 0.22,
    emissive: "#d47c24", emissiveMap: lampTowerTex, emissiveIntensity: 0.52,
  });
  const coneTowerGeo = new T.CylinderGeometry(0.24, 0.42, 1, 14);
  const pagodaRoofGeo = new T.ConeGeometry(0.50, 0.34, 6);

  for (const sx of [-1, 1]) {
    for (const [ox, oz, h] of [[sx * 4.7, -14.0, 2.55], [sx * 6.0, -14.2, 1.80]]) {
      box(gMain, M.granite, ox, hallY + 0.56, oz, 1.05, 1.12, 1.05);
      inst(gMain, coneTowerGeo, lampTowerMat, ox, hallY + 1.12 + h / 2, oz, 1, h, 1);
      inst(gMain, pagodaRoofGeo, M.emeraldTile, ox, hallY + 1.18 + h, oz, 1, 1, 1);
      inst(gMain, smallSphereGeo, M.brightGold, ox, hallY + 1.44 + h, oz, 0.11, 0.14, 0.11);
    }
    box(gMain, M.darkWood, sx * 7.8, hallY + 0.62, -8.2, 2.6, 0.14, 0.32);
    box(gMain, M.darkWood, sx * 7.8, hallY + 1.75, -8.2, 2.6, 0.10, 0.22);
    for (let k = -2; k <= 2; k++) {
      cyl(gMain, M.bronzeDark, sx * 7.8 + k * 0.48, hallY + 1.85, -8.2, 0.032, 3.4);
      inst(gMain, smallSphereGeo, M.brightGold, sx * 7.8 + k * 0.48, hallY + 3.65, -8.2, 0.075, 0.20, 0.04);
    }
  }

  // Hanging ornate crimson-and-gold palace lanterns with multiple red silk tassels inside Main Hall (30.jpg!)
  for (const [lx, ly, lz] of [[-6.8, 8.6, -11.4], [-5.4, 9.2, -10.2], [5.8, 8.8, -11.0], [-2.2, 10.6, -9.8], [2.2, 10.6, -9.8]]) {
    cyl(gMain, M.charcoalBeam, lx, ly + 2.4, lz, 0.024, 4.2);
    cyl(gMain, M.lanternRed, lx, ly, lz, 0.46, 1.38);
    cyl(gMain, M.gold, lx, ly + 0.72, lz, 0.56, 0.14);
    cyl(gMain, M.gold, lx, ly - 0.72, lz, 0.56, 0.14);
    // 4 hanging red silk tassels beneath each palace lantern (30.jpg!)
    for (let t = 0; t < 4; t++) {
      const a = (t / 4) * TAU;
      cyl(gMain, M.lanternRed, lx + 0.34 * Math.cos(a), ly - 1.24, lz + 0.34 * Math.sin(a), 0.045, 0.92);
    }
    cyl(gMain, M.lanternRed, lx, ly - 1.40, lz, 0.065, 1.18);
  }

  // Painted hanging traditional lanterns flanking Old Che Kung Temple doorway
  for (const sx of [-1, 1]) {
    cyl(gOld, M.charcoalBeam, sx * 1.15, 3.15, -25.85, 0.02, 0.75);
    ball(gOld, M.lampGlow, sx * 1.15, 2.48, -25.85, 0.38, 0.42, 0.38);
    cyl(gOld, M.crimsonBright, sx * 1.15, 2.92, -25.85, 0.24, 0.08);
    cyl(gOld, M.crimsonBright, sx * 1.15, 2.04, -25.85, 0.22, 0.08);
  }

  // =========================================================================
  // 4B. DENSELY PACKED BURNING INCENSE FOREST, SMOKE WISPS & COURTYARD STALLS (31/32.jpg!)
  // =========================================================================
  if (anchors.incenseTable) {
    const { y: tableTopY, z: tz, slots } = anchors.incenseTable;
    const emberMat = new T.MeshStandardMaterial({ color: "#ff722a", emissive: "#ff4808", emissiveIntensity: 0.95, roughness: 0.5 });
    const stickOchre = new T.MeshStandardMaterial({ color: "#a4804c", roughness: 0.88 });
    const stickRed = new T.MeshStandardMaterial({ color: "#8e2724", roughness: 0.86 });
    const stickAsh = new T.MeshStandardMaterial({ color: "#86847e", roughness: 0.92 });
    const stickQ = new T.Quaternion();
    const stickE = new T.Euler();

    // Pack dense wall-to-wall forests of 44–56 burning joss sticks & thick 大龍香 per vessel (31.jpg — keeping x=0 clear for Probe 2!)
    slots.forEach((sx, iu) => {
      const isUrn = iu === 1 || iu === 4 || iu === 5 || iu === 8;
      const count = isUrn ? 54 : 42;
      const rad = isUrn ? 0.34 : 0.23;
      for (let k = 0; k < count; k++) {
        const ang = (k / count) * TAU * 3.0 + iu * 0.85 + rand() * 0.35;
        const rr = Math.sqrt((k + 0.5) / count) * rad;
        const px = sx + Math.cos(ang) * rr;
        const pz = tz + Math.sin(ang) * rr * 0.82;
        if (Math.abs(px) < 0.42) continue;
        const isBig = k % 6 === 0;
        const h = isBig ? (0.68 + rand() * 0.34) : (0.38 + rand() * 0.36);
        const r = isBig ? 0.019 : 0.011;
        const leanX = (Math.cos(ang) * 0.09 + (rand() - 0.5) * 0.06);
        const leanZ = (Math.sin(ang) * 0.09 + (rand() - 0.5) * 0.06);
        stickE.set(leanZ, 0, -leanX);
        stickQ.setFromEuler(stickE);
        const cy = tableTopY + 0.46 + h * 0.44;
        const sm = k % 7 === 0 ? stickAsh : (k + iu) % 3 === 0 ? stickOchre : stickRed;
        inst(gCourt, tileGeo, sm, px, cy, pz, r, h, r, stickQ);
        if (isBig) {
          inst(gCourt, smallSphereGeo, emberMat, px + leanX * h * 0.48, cy + h * 0.50, pz + leanZ * h * 0.48, 0.020, 0.022, 0.020);
        }
      }
    });

    // Subtle rising pale-grey translucent incense smoke wisps strictly away from x=0 (Probe 2 safe!)
    const smokeTex = makeTex(128, 256, (c, W, H) => {
      c.clearRect(0, 0, W, H);
      for (let i = 0; i < 16; i++) {
        const t = i / 15;
        const cx = W * 0.5 + Math.sin(t * PI * 2.4 + i) * 18;
        const cy = H * (0.90 - t * 0.78);
        const rr = 14 + t * 34;
        const g = c.createRadialGradient(cx, cy, 2, cx, cy, rr);
        g.addColorStop(0, `rgba(218,224,228,${(0.26 * (1 - t * 0.75)).toFixed(3)})`);
        g.addColorStop(1, "rgba(218,224,228,0)");
        c.fillStyle = g;
        c.fillRect(cx - rr, cy - rr, rr * 2, rr * 2);
      }
    }, false);
    const smokeMat = new T.MeshBasicMaterial({ map: smokeTex, transparent: true, depthWrite: false, side: T.DoubleSide, opacity: 0.78 });
    for (const [smx, smH, smR] of [[-4.2, 2.4, 0.18], [-2.1, 2.6, -0.22], [-0.95, 2.3, 0.12], [1.05, 2.5, -0.15], [3.4, 2.3, 0.25]]) {
      const sm = new T.Mesh(planeGeo, smokeMat);
      sm.position.set(smx, tableTopY + 1.95, tz + 0.05);
      sm.scale.set(1.25, smH, 1);
      sm.rotation.y = smR;
      gCourt.add(sm);
    }

    // Red offering notice stand & coral-red incense bins behind right side of Incense Pavilion (31.jpg right-center!)
    box(gCourt, M.crimsonBright, 3.65, 1.38, 8.65, 0.72, 1.15, 0.08, 0.14);
    box(gCourt, M.gold, 3.65, 1.42, 8.70, 0.58, 0.92, 0.03, 0.14);
    for (const sx of [-0.30, 0.30]) box(gCourt, M.charcoalBeam, 3.65 + sx, 0.96, 8.65, 0.04, 0.86, 0.04);
    cyl(gCourt, M.crimsonBright, 5.15, 0.92, 8.25, 0.32, 0.76);
    cyl(gCourt, M.granite, 4.42, 0.88, 9.15, 0.24, 0.68);
  }

  // Temple offering stalls (攤檔), red-draped counters, stacked incense boxes & realistic FEHD wheelie bins (32.jpg & 31.jpg!)
  {
    const boxYellow = new T.MeshStandardMaterial({ color: "#d4b068", roughness: 0.86 });
    const boxRed = new T.MeshStandardMaterial({ color: "#b6342e", roughness: 0.84 });
    const binDark = new T.MeshStandardMaterial({ color: "#2d3034", roughness: 0.72 });
    const binLid = new T.MeshStandardMaterial({ color: "#202326", roughness: 0.68 });
    for (const st of anchors.stalls) {
      const rows = st.coral ? 1 : 2;
      for (let r = 0; r < rows; r++) {
        const tz = st.cz + (rows === 1 ? 0 : (r === 0 ? -st.d * 0.24 : st.d * 0.22));
        box(gCourt, M.tentRed, st.cx, st.y + 0.42, tz, st.w * 0.78, 0.84, 0.92);
        box(gCourt, M.crimsonMaroon, st.cx, st.y + 0.86, tz, st.w * 0.82, 0.06, 0.98);
        for (let b = -2; b <= 2; b++) {
          const bx = st.cx + b * (st.w * 0.14);
          const bh = 0.26 + ((Math.abs(b) + r) % 3) * 0.12;
          box(gCourt, (b + r) % 2 === 0 ? boxYellow : boxRed, bx, st.y + 0.89 + bh / 2, tz + (b % 2) * 0.12, 0.44, bh, 0.38);
        }
      }
      if (st.hasBins) {
        for (let i = 0; i < 6; i++) {
          const bz = 14.9 + i * 0.92;
          box(gCourt, binDark, -13.95, 0.56, bz, 0.64, 0.96, 0.72);
          box(gCourt, binLid, -13.95, 1.07, bz, 0.72, 0.09, 0.78);
          box(gCourt, M.graniteDark, -14.28, 0.58, bz, 0.03, 0.78, 0.10);
          cyl(gCourt, M.darkVoid, -14.12, 0.09, bz - 0.24, 0.09, 0.08);
          cyl(gCourt, M.darkVoid, -14.12, 0.09, bz + 0.24, 0.09, 0.08);
        }
      }
    }
    box(gCourt, M.charcoalBeam, -21.8, 0.24, 21.8, 1.15, 0.44, 0.46);
  }

  // Lush dazzling 2-tier shimmering Cantonese fortune pinwheel bouquets (風車架, 32.jpg!)
  {
    const pinTex = makeTex(256, 256, (c, W, H) => {
      c.clearRect(0, 0, W, H);
      const cx = W * 0.5, cy = H * 0.53;
      // Red-gold sparkling pagoda crown crest & side flags
      c.fillStyle = "#c4242b";
      c.beginPath(); c.moveTo(cx, 8); c.lineTo(cx + 28, 48); c.lineTo(cx, 40); c.lineTo(cx - 28, 48); c.closePath(); c.fill();
      c.strokeStyle = "#f2cf62"; c.lineWidth = 3; c.stroke();
      // Fine delicate red-gold fringe tassels below pinwheel
      for (let tx = -36; tx <= 36; tx += 12) {
        c.fillStyle = Math.abs(tx) % 24 === 0 ? "#e8bd4c" : "#c82830";
        c.fillRect(cx + tx - 2, cy + 68, 4, 42 + (tx % 24 ? 10 : 0));
      }
      // Intricate scalloped multi-petal shimmering Cantonese foil pinwheel (NOT plain pie-chart wedges!)
      const cols = ["#f4d572", "#d02c38", "#f6eff2", "#df5872", "#e4b242", "#b8222e", "#f7e6b2", "#dc4864"];
      for (let i = 0; i < 16; i++) {
        const a = (i / 16) * TAU;
        c.save(); c.translate(cx, cy); c.rotate(a);
        c.fillStyle = cols[i % cols.length];
        c.beginPath();
        c.moveTo(0, 0);
        c.quadraticCurveTo(38, -24, 86, -6);
        c.quadraticCurveTo(72, 18, 0, 0);
        c.fill();
        c.strokeStyle = i % 2 ? "rgba(255,244,196,0.72)" : "rgba(140,22,28,0.45)";
        c.lineWidth = 1.6;
        c.stroke();
        c.restore();
      }
      // Sparkling inner filigree ring & smaller multi-petal core rosette
      for (let i = 0; i < 12; i++) {
        const a = (i / 12) * TAU + 0.12;
        c.fillStyle = i % 2 ? "#f8e28c" : "#d83044";
        c.beginPath(); c.arc(cx + Math.cos(a) * 34, cy + Math.sin(a) * 34, 8.5, 0, TAU); c.fill();
      }
      c.fillStyle = "#b81e28"; c.beginPath(); c.arc(cx, cy, 20, 0, TAU); c.fill();
      c.strokeStyle = "#f8dc6e"; c.lineWidth = 3.5; c.stroke();
      c.fillStyle = "#f8e69a"; c.beginPath(); c.arc(cx, cy, 8, 0, TAU); c.fill();
    }, false);
    const pinMat = new T.MeshStandardMaterial({
      map: pinTex, alphaTest: 0.30, transparent: false, side: T.DoubleSide,
      roughness: 0.36, metalness: 0.42, emissive: "#482012", emissiveMap: pinTex, emissiveIntensity: 0.18,
    });
    for (const rk of anchors.windmillRacks) {
      const L = rk.a.distanceTo(rk.b);
      const n = Math.max(5, Math.round(L / 0.58));
      const ox = (rk.faceX || 0) * 0.14, oz = (rk.faceZ || 0) * 0.14;
      const rotY = rk.faceX ? PI / 2 : 0;
      const tiers = rk.doubleRow ? [0.16, 0.88] : [0.22];
      if (rk.doubleRow && rk.a.y > 1.25 && rk.a.y === rk.b.y) {
        const mid = rk.a.clone().lerp(rk.b, 0.5);
        box(gCloister, M.charcoalBeam, mid.x, mid.y + 0.1, mid.z, rk.faceX ? 0.06 : L, 0.06, rk.faceX ? L : 0.06);
        box(gCloister, M.charcoalBeam, mid.x, mid.y + 0.78, mid.z, rk.faceX ? 0.06 : L, 0.06, rk.faceX ? L : 0.06);
      }
      for (let ti = 0; ti < tiers.length; ti++) {
        for (let i = 0; i <= n; i++) {
          const t = clamp((i + (ti % 2) * 0.35) / n, 0.02, 0.98);
          const p = rk.a.clone().lerp(rk.b, t);
          if (ti === 0) cyl(gCloister, M.darkWood, p.x, p.y - 0.12, p.z, 0.022, 1.35);
          const sz = ti === 1 ? 0.86 : 0.72;
          const m = new T.Mesh(planeGeo, pinMat);
          m.position.set(p.x + ox * (1 + ti * 0.5), p.y + tiers[ti], p.z + oz * (1 + ti * 0.5));
          m.scale.set(sz, sz * 1.06, 1);
          m.rotation.set(0, rotY + ((i % 3) - 1) * 0.16, ((i + ti) % 2 ? 0.08 : -0.08));
          gCloister.add(m);
        }
      }
    }
  }

  // Natural organic hillside & NW roadside verge shrubs via shared HK_PROPS.garden (clustered organically — NO soldier-line!)
  if (window.HK_PROPS?.garden) {
    const gdn = window.HK_PROPS.garden({ group: gPlanting, seed: "che-kung-temple" });
    // Organic irregular shrub & fern clusters along NW roadside verge (04.jpg left verge, clear of brick walkway!)
    const nwClusters = [-20.5, -17.8, -11.2, -8.4, -2.5, 1.4, 8.8, 12.2, 18.6, 22.8, 29.4];
    nwClusters.forEach((z, ci) => {
      const sd = 41 + ci * 17;
      const ox = -38.8 - ((sd * 13) % 10) * 0.24;
      const h = 1.05 + ((sd * 7) % 10) * 0.14;
      gdn.broadleaf(ox, 0.02, z, h, { kind: "shrub", spread: 1.55 + (ci % 3) * 0.55, seed: sd });
      if (ci % 2 === 0) gdn.clump(ox + 0.85, 0.02, z + 1.4, "grass", 0.68, { count: 4, seed: sd + 2 });
      if (ci % 3 === 1) gdn.fern(ox - 0.45, 0.02, z - 1.1, 0.95, { seed: sd + 5 });
    });
    // Natural Yuen Shan rear hillside undergrowth tucked strictly behind rear wall (z <= -36, 98° unobstructed!)
    for (let x = -34; x <= 38; x += 5.4) {
      const sd = Math.round((x + 50) * 11);
      gdn.broadleaf(x + ((sd % 5) - 2) * 0.5, 0.18, -37.6 - (sd % 5) * 1.1, 2.0 + (sd % 4) * 0.55, { kind: "shrub", spread: 2.6 + (sd % 3) * 0.6, seed: sd });
      gdn.fern(x + 2.2, 0.12, -36.4 - (sd % 3) * 0.8, 1.25, { seed: sd + 3 });
    }
    gdn.plant("verges");
  }

  // Low white diamond-lattice forecourt fence along sides of front plaza (白色菱格矮圍欄, 03.jpg!)
  {
    const fenceTex = makeTex(256, 128, (c, W, H) => {
      c.clearRect(0, 0, W, H);
      c.strokeStyle = "#e6e4dc";
      c.lineWidth = 7;
      c.strokeRect(4, 6, W - 8, H - 12);
      for (let x = -H; x < W + H; x += 26) {
        c.beginPath();
        c.moveTo(x, 6);
        c.lineTo(x + H, H - 6);
        c.moveTo(x + H, 6);
        c.lineTo(x, H - 6);
        c.stroke();
      }
    });
    fenceTex.repeat.set(4, 1);
    const fenceMat = new T.MeshStandardMaterial({ map: fenceTex, transparent: true, alphaTest: 0.45, roughness: 0.78, side: T.DoubleSide });
    for (const [x0, x1] of [[-26.5, -10.8], [10.8, 26.5]]) {
      const m = new T.Mesh(planeGeo, fenceMat);
      m.position.set((x0 + x1) / 2, 0.48, 37.9);
      m.scale.set(x1 - x0, 0.88, 1);
      gGate.add(m);
    }
  }

  // =========================================================================
  // 5. WARM NIGHT ILLUMINATION (VISIBLE ONLY IN VIEWER `night` VIEW)
  // =========================================================================
  {
    const glowMat = new T.MeshBasicMaterial({ color: "#ffd884" });
    const warmWash = new T.MeshBasicMaterial({ color: "#ffbe58", transparent: true, opacity: 0.42, depthWrite: false });
    const redGlow = new T.MeshBasicMaterial({ color: "#ff5c38" });
    for (const cx of [-10, -5, 0, 5, 10]) ball(gNight, glowMat, cx, 6.45, -2.5, 0.26, 0.26, 0.26);
    box(gNight, warmWash, 0, 2.8, -5.8, 14.0, 4.4, 0.2);
    for (const [lx, ly, lz] of [[-6.8, 8.6, -11.4], [-5.4, 9.2, -10.2], [5.8, 8.8, -11.0]]) {
      cyl(gNight, redGlow, lx, ly, lz, 0.48, 1.40);
    }
    for (const px of [-4.6, -1.6, 1.6, 4.6]) ball(gNight, glowMat, px, 5.18, 12.05, 0.28, 0.12, 0.28);
    box(gNight, warmWash, 26.8, 5.6, 12.1, 0.4, 2.5, 4.0);
    box(gNight, warmWash, -27.1, 5.6, 11.1, 0.4, 2.5, 4.0);
    box(gNight, warmWash, 0, 5.98, 36.42, 3.2, 1.0, 0.08);
    box(gNight, warmWash, 0, 2.3, 31.2, 4.2, 3.4, 0.2);
    for (const lx of [-10.4, 10.4]) {
      for (const [dx, dy, dz] of [[-0.52, 4.28, 0.0], [0.52, 4.28, 0.0], [0.0, 4.58, 0.46], [0.0, 3.88, -0.42]]) {
        ball(gNight, glowMat, lx + dx, dy, 37.7 + dz, 0.22, 0.22, 0.22);
      }
    }
    for (const sx of [-1, 1]) ball(gNight, redGlow, sx * 1.15, 2.48, -25.85, 0.42, 0.46, 0.42);
  }
};
