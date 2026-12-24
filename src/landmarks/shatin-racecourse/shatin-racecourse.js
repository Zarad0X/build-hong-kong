// Sha Tin Racecourse (沙田馬場) — 1:1 OpenStreetMap + LandsD Z17/Z19 coordinate frame.
// Origin: [114.205967, 22.402244], heading: +132.57 deg (+Z faces 313 deg NW Tai Po Road / Parade Ring pylons)
// Internal survey frame (rotated PI + offset OX/OZ):
//   +X = NE along Grandstand I / Home Straight
//   +Y = Up (metres)
//   +Z = SE across Turf Track, All-Weather Track, Diamond Vision & Penfold Park toward Shing Mun River
//   -Z = NW behind Grandstand I toward Covered Parade Ring, Cable-Stayed Pylons & Tai Po Road
window.buildShatinRacecourse = function (detail) {
  const T = window.THREE;
  const root = new T.Group();
  root.name = "shatin_racecourse";
  const far = detail === "map";
  const atlas = detail === "mapExterior";
  const hk = window.makeHKFinishes(root, detail);
  const rand = hk.rng(19781007); // Opened Oct 7, 1978

  const OX = 97.2, OZ = -24.0;
  const gGrandstands = new T.Group(); gGrandstands.name = "shatin_grandstands";
  const gParade = new T.Group(); gParade.name = "shatin_parade_ring";
  const gScoreboards = new T.Group(); gScoreboards.name = "shatin_finish_and_tote";
  const gTracks = new T.Group(); gTracks.name = "shatin_tracks_and_infield";
  const gPenfold = new T.Group(); gPenfold.name = "shatin_penfold_park";
  const gFloods = new T.Group(); gFloods.name = "shatin_floodlights";
  const gNight = new T.Group(); gNight.name = "shatin_night_lights";
  gNight.visible = false;
  [gGrandstands, gParade, gScoreboards, gTracks, gPenfold, gFloods, gNight].forEach((g) => {
    g.rotation.y = Math.PI;
    g.position.set(OX, 0, OZ);
  });
  root.add(gGrandstands, gParade, gScoreboards, gTracks, gPenfold, gFloods, gNight);

  // -------------------------------------------------------------------------
  // 1. Shared Architectural & Landscape Materials (calibrated to dated photos)
  // -------------------------------------------------------------------------
  const ST_NOISE = `
    float stHash(vec2 p){vec3 a=fract(p.xyx*vec3(.1031,.103,.0973));a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
    float stVal(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
      return mix(mix(stHash(i),stHash(i+vec2(1.,0.)),f.x),mix(stHash(i+vec2(0.,1.)),stHash(i+vec2(1.,1.)),f.x),f.y);}
    float stFbm(vec2 p){return stVal(p)*.55+stVal(p*2.13+7.1)*.30+stVal(p*4.71+13.7)*.15;}
  `;

  // Weathered warm-grey Hong Kong formwork concrete palette (calibrated to 02.jpg, 03.jpg, 06.jpg, 15.jpg)
  const texConcFormwork = hk.canvas(512, 512, (c, w, h) => {
    const r = hk.rng(197804);
    c.fillStyle = "#c2c5be";
    c.fillRect(0, 0, w, h);
    // Subtle formwork panel-to-panel tonal shift + vertical/horizontal pour seams
    for (let row = 0; row < 4; row++) {
      for (let col = 0; col < 4; col++) {
        const v = 0.94 + r() * 0.11;
        c.fillStyle = `rgb(${Math.round(192 * v)},${Math.round(195 * v)},${Math.round(188 * v)})`;
        c.fillRect(col * 128 + 1, row * 128 + 1, 126, 126);
        c.fillStyle = "rgba(88,92,88,0.34)";
        c.fillRect(col * 128, row * 128, 128, 2);
        c.fillRect(col * 128, row * 128, 2, 128);
        // Formwork tie-rod dimples
        for (const [dx, dy] of [[32, 32], [96, 32], [32, 96], [96, 96]]) {
          c.fillStyle = "rgba(74,78,76,0.36)";
          c.beginPath(); c.arc(col * 128 + dx, row * 128 + dy, 2.5, 0, Math.PI * 2); c.fill();
        }
      }
    }
    // Natural subtropical rainwater streaks & surface aggregate grain
    for (let i = 0; i < 42; i++) {
      const sx = r() * w, sy = r() * h * 0.4, sl = 48 + r() * 160;
      const g = c.createLinearGradient(sx, sy, sx, sy + sl);
      g.addColorStop(0, "rgba(68,72,68,0.16)");
      g.addColorStop(1, "rgba(68,72,68,0)");
      c.fillStyle = g;
      c.fillRect(sx, sy, 2 + r() * 4, sl);
    }
    for (let i = 0; i < 2400; i++) {
      c.fillStyle = r() < 0.5 ? "rgba(255,254,248,0.05)" : "rgba(52,56,52,0.06)";
      c.fillRect(r() * w, r() * h, 2 + r() * 4, 2 + r() * 4);
    }
  });
  texConcFormwork.wrapS = texConcFormwork.wrapT = T.RepeatWrapping;
  texConcFormwork.repeat.set(3, 2);

  const matConcWhite = new T.MeshStandardMaterial({ color: "#d1d4ce", map: texConcFormwork, roughness: 0.80, metalness: 0.04 });
  const matConcLight = new T.MeshStandardMaterial({ color: "#bfc2bb", map: texConcFormwork, roughness: 0.84, metalness: 0.04 });
  const matConcMid = new T.MeshStandardMaterial({ color: "#888f90", roughness: 0.85, metalness: 0.05 });
  const matConcDark = new T.MeshStandardMaterial({ color: "#4a5256", roughness: 0.86, metalness: 0.06 });
  const matSaddleStone = new T.MeshStandardMaterial({ color: "#765446", roughness: 0.86, metalness: 0.03 });
  const matStableBrick = new T.MeshStandardMaterial({ color: "#8e5c4a", roughness: 0.86, metalness: 0.03 });
  // Stacked granite rip-rap shoreline texture (12.jpg, 17.jpg)
  const texGraniteRiprap = hk.canvas(256, 256, (c, w, h) => {
    const r = hk.rng(20101122);
    c.fillStyle = "#4d4a44";
    c.fillRect(0, 0, w, h);
    for (let row = 0; row < 12; row++) {
      let x = (row % 2) * -12;
      while (x < w) {
        const bw = 18 + r() * 18, bh = h / 12 - 2;
        const tone = 0.72 + r() * 0.52;
        const warm = r() < 0.45 ? 10 : -4;
        c.fillStyle = `rgb(${Math.round((118 + warm) * tone)},${Math.round((112 + warm * 0.6) * tone)},${Math.round(100 * tone)})`;
        c.beginPath();
        c.roundRect(x + 1, row * (h / 12) + 1, bw - 2, bh, 4);
        c.fill();
        c.strokeStyle = "rgba(28,26,22,0.55)";
        c.lineWidth = 1.5;
        c.stroke();
        x += bw;
      }
    }
  });
  texGraniteRiprap.wrapS = texGraniteRiprap.wrapT = T.RepeatWrapping;
  const matStoneBank = new T.MeshStandardMaterial({ map: texGraniteRiprap, roughness: 0.90, metalness: 0.03 });
  const matCanopyRoof = new T.MeshStandardMaterial({ color: "#8e9ca0", roughness: 0.52, metalness: 0.34 });
  // Light architectural grey soffit with rib contrast (replaces pitch-black ceiling void per 06.jpg / 16.jpg!)
  const matCanopySoffit = new T.MeshStandardMaterial({ color: "#8a9498", roughness: 0.72, metalness: 0.16 });
  const matCanopySteel = new T.MeshStandardMaterial({ color: "#e0e5e6", roughness: 0.34, metalness: 0.46 });
  const matConcourseRoof = new T.MeshStandardMaterial({ color: "#c2cbcc", roughness: 0.56, metalness: 0.28 });

  // Architectural glass: sky-reflective tinted curtain wall with realistic depth & reflections (02.jpg, 05.jpg, 06.jpg)
  const matGlass = new T.MeshStandardMaterial({
    color: "#2a4554", roughness: 0.12, metalness: 0.32,
    transparent: !far, opacity: far ? 1.0 : 0.64, depthWrite: far,
  });
  const matDarkGlass = new T.MeshStandardMaterial({
    color: "#1e3442", roughness: 0.14, metalness: 0.34,
    transparent: !far, opacity: far ? 1.0 : 0.70, depthWrite: far,
  });
  const matParadeGlass = new T.MeshStandardMaterial({
    color: "#36545d", roughness: 0.14, metalness: 0.36,
    transparent: !far, opacity: far ? 1.0 : 0.76, depthWrite: far,
  });
  const matInteriorCeil = new T.MeshStandardMaterial({ color: "#dbd1bc", roughness: 0.82, metalness: 0.02 });
  const matInteriorWall = new T.MeshStandardMaterial({ color: "#525b60", roughness: 0.88, metalness: 0.02 });
  const matPrBalcBack = new T.MeshStandardMaterial({ color: "#828b8d", roughness: 0.80, metalness: 0.05 });

  // Backlit translucent PTFE chevron-ribbed Parade Ring membrane texture (high-contrast chevron ribs per 02.jpg & 05.jpg!)
  const texMembrane = hk.canvas(512, 1024, (c, w, h) => {
    const g = c.createLinearGradient(0, 0, w, 0);
    g.addColorStop(0.0, "#cfd7d6");
    g.addColorStop(0.14, "#eff3ee");
    g.addColorStop(0.50, "#fcfcf6");
    g.addColorStop(0.86, "#eff3ee");
    g.addColorStop(1.0, "#cfd7d6");
    c.fillStyle = g;
    c.fillRect(0, 0, w, h);
    for (let i = 0; i < 20; i++) {
      const y0 = (i / 20) * h;
      c.fillStyle = i % 2 === 0 ? "rgba(255,253,242,0.24)" : "rgba(186,200,204,0.18)";
      c.fillRect(0, y0, w, h / 20);
    }
    // Bold metallic-grey transverse curved purlins & crisp chevron K-bracing silhouetted against backlit PTFE
    const bays = 20;
    for (let i = 0; i <= bays; i++) {
      const y = (i / bays) * h;
      c.strokeStyle = "rgba(52,62,68,0.82)";
      c.lineWidth = 7;
      c.beginPath(); c.moveTo(0, y); c.lineTo(w, y); c.stroke();
      if (i < bays) {
        const yNext = ((i + 1) / bays) * h;
        const ym = 0.5 * (y + yNext);
        c.strokeStyle = "rgba(64,74,80,0.74)";
        c.lineWidth = 5;
        for (const frac of [0.14, 0.28, 0.42, 0.58, 0.72, 0.86]) {
          const x = frac * w;
          const dx = frac < 0.5 ? 32 : -32;
          c.beginPath();
          c.moveTo(x, y);
          c.lineTo(x + dx, ym);
          c.lineTo(x, yNext);
          c.stroke();
        }
      }
    }
    c.strokeStyle = "rgba(58,68,74,0.84)";
    c.lineWidth = 6;
    for (const xf of [0.02, 0.50, 0.98]) {
      c.beginPath(); c.moveTo(xf * w, 0); c.lineTo(xf * w, h); c.stroke();
    }
  });
  texMembrane.wrapS = texMembrane.wrapT = T.ClampToEdgeWrapping;
  const matMembrane = new T.MeshStandardMaterial({
    map: texMembrane,
    emissiveMap: texMembrane,
    emissive: "#edf3ef",
    emissiveIntensity: 0.16,
    roughness: 0.42,
    metalness: 0.08,
  });

  // Photovoltaic rooftop solar panel array texture
  const texSolar = hk.canvas(256, 256, (c, w, h) => {
    c.fillStyle = "#19293d";
    c.fillRect(0, 0, w, h);
    c.strokeStyle = "#5a728c";
    c.lineWidth = 2;
    for (let x = 0; x < w; x += 32) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, h); c.stroke(); }
    for (let y = 0; y < h; y += 64) { c.beginPath(); c.moveTo(0, y); c.lineTo(w, y); c.stroke(); }
    c.strokeStyle = "rgba(140,180,220,0.18)";
    c.lineWidth = 1;
    for (let y = 16; y < h; y += 16) { c.beginPath(); c.moveTo(0, y); c.lineTo(w, y); c.stroke(); }
  });
  texSolar.wrapS = texSolar.wrapT = T.RepeatWrapping;
  texSolar.repeat.set(6, 2);
  const matSolar = new T.MeshStandardMaterial({ map: texSolar, roughness: 0.28, metalness: 0.50 });

  // Seamless matte lake-teal concrete public forecourt (ZERO tile grid lines! Verified on 06.jpg & 15.jpg)
  const texApronTeal = hk.canvas(256, 256, (c, w, h) => {
    const r = hk.rng(20140601);
    c.fillStyle = "#3a7879";
    c.fillRect(0, 0, w, h);
    for (let i = 0; i < 60; i++) {
      const gx = r() * w, gy = r() * h, rad = 18 + r() * 44;
      const g = c.createRadialGradient(gx, gy, 2, gx, gy, rad);
      g.addColorStop(0, r() < 0.5 ? "rgba(116,174,172,0.10)" : "rgba(28,68,72,0.10)");
      g.addColorStop(1, "rgba(58,120,121,0)");
      c.fillStyle = g;
      c.fillRect(gx - rad, gy - rad, rad * 2, rad * 2);
    }
    for (let i = 0; i < 2800; i++) {
      c.fillStyle = r() < 0.5 ? "rgba(220,242,240,0.03)" : "rgba(18,46,50,0.04)";
      c.fillRect(r() * w, r() * h, 3 + r() * 6, 3 + r() * 6);
    }
    // Very faint hairline concrete pour joint only once per tile (not ceramic tiles!)
    c.strokeStyle = "rgba(24,56,60,0.12)";
    c.lineWidth = 1;
    c.beginPath(); c.moveTo(0, 128); c.lineTo(w, 128); c.stroke();
  });
  texApronTeal.wrapS = texApronTeal.wrapT = T.RepeatWrapping;
  texApronTeal.repeat.set(16, 2);
  const matApronTeal = new T.MeshStandardMaterial({ map: texApronTeal, roughness: 0.84, metalness: 0.03 });

  // Smooth dark-grey trackside promenade concrete band (06.jpg, 15.jpg)
  const matPromWalk = new T.MeshStandardMaterial({ color: "#586268", map: texConcFormwork, roughness: 0.88, metalness: 0.02 });

  // Textured red-brick Winners' Plaza & terracotta-red rubberized Parade Ring walking ring
  const texRedBrick = hk.canvas(256, 256, (c, w, h) => {
    const r = hk.rng(7711);
    c.fillStyle = "#8a483c";
    c.fillRect(0, 0, w, h);
    for (let row = 0; row < 16; row++) {
      for (let col = 0; col < 8; col++) {
        const bx = col * 32 + (row % 2) * 16 - 16;
        const by = row * 16;
        const v = 0.88 + r() * 0.24;
        c.fillStyle = `rgb(${Math.round(146 * v)},${Math.round(74 * v)},${Math.round(62 * v)})`;
        c.fillRect(bx + 1, by + 1, 30, 14);
      }
    }
  });
  texRedBrick.wrapS = texRedBrick.wrapT = T.RepeatWrapping;
  texRedBrick.repeat.set(16, 10);
  const matRedBrick = new T.MeshStandardMaterial({ map: texRedBrick, roughness: 0.86, metalness: 0.02 });

  const texWalkRed = hk.canvas(256, 256, (c, w, h) => {
    const r = hk.rng(5512);
    c.fillStyle = "#893b30";
    c.fillRect(0, 0, w, h);
    for (let i = 0; i < 3600; i++) {
      c.fillStyle = r() < 0.5 ? "rgba(210,130,108,0.08)" : "rgba(62,22,16,0.10)";
      c.fillRect(r() * w, r() * h, 2 + r() * 3, 2 + r() * 3);
    }
  });
  texWalkRed.wrapS = texWalkRed.wrapT = T.RepeatWrapping;
  texWalkRed.repeat.set(12, 12);
  const matWalkRed = new T.MeshStandardMaterial({ map: texWalkRed, roughness: 0.84, metalness: 0.02 });

  // Weathered asphalt texture (used in map; enhanced with HK_PROPS.roadside asphalt in close!)
  const texAsphalt = hk.canvas(256, 256, (c, w, h) => {
    const r = hk.rng(9012);
    c.fillStyle = "#4d5256";
    c.fillRect(0, 0, w, h);
    for (let i = 0; i < 4200; i++) {
      const k = 58 + Math.floor(r() * 44);
      c.fillStyle = `rgba(${k},${k + 2},${k + 4},0.28)`;
      c.fillRect(r() * w, r() * h, 2 + r() * 4, 2 + r() * 4);
    }
  });
  texAsphalt.wrapS = texAsphalt.wrapT = T.RepeatWrapping;
  texAsphalt.repeat.set(18, 12);
  const matAsphalt = new T.MeshStandardMaterial({ map: texAsphalt, roughness: 0.92, metalness: 0.0 });

  // Textured cream-rose park paths & equestrian sand arenas
  const texPathPaver = hk.canvas(256, 256, (c, w, h) => {
    const r = hk.rng(3344);
    c.fillStyle = "#b9aea0";
    c.fillRect(0, 0, w, h);
    for (let row = 0; row < 16; row++) {
      for (let col = 0; col < 8; col++) {
        const bx = col * 32 + (row % 2) * 16 - 16, by = row * 16;
        const v = 0.88 + r() * 0.22;
        c.fillStyle = `rgb(${Math.round(186 * v)},${Math.round(170 * v)},${Math.round(156 * v)})`;
        c.fillRect(bx + 1, by + 1, 30, 14);
      }
    }
  });
  texPathPaver.wrapS = texPathPaver.wrapT = T.RepeatWrapping;
  texPathPaver.repeat.set(12, 12);
  const matPathCream = new T.MeshStandardMaterial({ map: texPathPaver, roughness: 0.90, metalness: 0.0 });

  const texArenaSand = hk.canvas(256, 256, (c, w, h) => {
    const r = hk.rng(8821);
    c.fillStyle = "#c2b193";
    c.fillRect(0, 0, w, h);
    for (let i = 0; i < 36; i++) {
      c.fillStyle = i % 2 === 0 ? "rgba(232,216,184,0.16)" : "rgba(128,108,82,0.16)";
      c.fillRect(0, (i / 36) * h, w, h / 36);
    }
    for (let i = 0; i < 3600; i++) {
      c.fillStyle = r() < 0.5 ? "rgba(238,224,196,0.16)" : "rgba(116,98,74,0.16)";
      c.fillRect(r() * w, r() * h, 2, 2);
    }
  });
  texArenaSand.wrapS = texArenaSand.wrapT = T.RepeatWrapping;
  texArenaSand.repeat.set(8, 8);
  const matArenaSand = new T.MeshStandardMaterial({ map: texArenaSand, roughness: 0.94, metalness: 0.0 });

  // Trim, rails, seats, gazebos, hedges & glow materials
  const matRailWhite = new T.MeshStandardMaterial({ color: "#f1f4f3", roughness: 0.44, metalness: 0.10 });
  const matSteelGrey = new T.MeshStandardMaterial({ color: "#8c999f", roughness: 0.36, metalness: 0.54 });
  const matPatrolGreen = new T.MeshStandardMaterial({ color: "#214232", roughness: 0.54, metalness: 0.34 });
  const matYellowArch = new T.MeshStandardMaterial({ color: "#f2c324", roughness: 0.36, metalness: 0.14 });
  const matHkjcNavy = new T.MeshStandardMaterial({ color: "#173268", roughness: 0.44, metalness: 0.12 });
  const matSeatBlue = new T.MeshStandardMaterial({ color: "#183862", roughness: 0.56, metalness: 0.10 });
  const matSeatTaupe = new T.MeshStandardMaterial({ color: "#6c5d56", roughness: 0.64, metalness: 0.06 });
  const matSeatYellow = new T.MeshStandardMaterial({ color: "#e0b72b", roughness: 0.56, metalness: 0.06 });
  const matGazeboTile = new T.MeshStandardMaterial({ color: "#d4a226", roughness: 0.44, metalness: 0.14 });
  const matGazeboRed = new T.MeshStandardMaterial({ color: "#8d2c24", roughness: 0.62, metalness: 0.06 });
  const matBark = new T.MeshStandardMaterial({ color: "#584838", roughness: 0.92, metalness: 0.0 });
  const matFoliageFar = new T.MeshStandardMaterial({ color: "#ffffff", roughness: 0.90, metalness: 0.0, vertexColors: true });
  const matGlowWarm = new T.MeshBasicMaterial({ color: "#ffe7ae", toneMapped: false });
  const matGlowFlood = new T.MeshBasicMaterial({ color: "#f2f8ff", toneMapped: false });

  const texHedge = hk.canvas(256, 256, (c, w, h) => {
    const r = hk.rng(4433);
    c.fillStyle = "#2b5224";
    c.fillRect(0, 0, w, h);
    for (let i = 0; i < 3200; i++) {
      const k = r();
      c.fillStyle = k < 0.35 ? "#1e3d19" : (k < 0.72 ? "#37642b" : "#4d7d34");
      c.fillRect(r() * w, r() * h, 3 + r() * 4, 3 + r() * 4);
    }
  });
  texHedge.wrapS = texHedge.wrapT = T.RepeatWrapping;
  texHedge.repeat.set(96, 2);
  const matHedge = new T.MeshStandardMaterial({ map: texHedge, roughness: 0.90, metalness: 0.0 });

  // Apply makeHKFinishes & custom world-space metric shaders (zero flat single colors!)
  hk.weathered(matConcWhite, 2.2, 5.0);
  hk.weathered(matConcLight, 2.0, 4.6);
  hk.masonry(matConcMid, 2.4, 1.2, 0);
  hk.weathered(matConcDark, 1.5, 3.2);
  hk.masonry(matSaddleStone, 1.25, 0.72, 1);
  hk.masonry(matStableBrick, 0.85, 0.42, 1);
  hk.tiles(matGazeboTile, 0.24, 0.28);
  hk.satin(matCanopySteel, 0.28);
  hk.satin(matSteelGrey, 0.36);
  hk.satin(matYellowArch, 0.26);
  hk.glass("shatin_grandstand_glass", matGlass, 0.54, 34, 2.2);
  hk.glass("shatin_box_glass", matDarkGlass, 0.50, 26, 1.8);
  hk.glass("shatin_parade_glass", matParadeGlass, 0.56, 22, 1.6);

  // Standing-seam ribbed metal roof shaders for Grandstand canopies & Betting Hall concourse roof
  if (!far) {
    hk.shader(matCanopyRoof, "st-metal-roof-v2", `
      vec2 p=hkPos.xz;
      float seam=abs(fract(p.x/0.75)-0.5);
      float rib=1.0-0.22*(1.0-smoothstep(0.03,0.11,seam));
      float patchT=0.92+0.14*stFbm(p*0.07);
      outgoingLight*=rib*patchT;
    `, {}, ST_NOISE);
    hk.shader(matConcourseRoof, "st-concourse-roof-v2", `
      vec2 p=hkPos.xz;
      float seam=abs(fract(p.x/0.95)-0.5);
      float rib=1.0-0.20*(1.0-smoothstep(0.03,0.10,seam));
      float grime=0.92+0.12*stFbm(p*0.045+3.2)-0.06*stVal(p*0.28);
      outgoingLight*=rib*grime;
    `, {}, ST_NOISE);
    hk.shader(matCanopySoffit, "st-soffit-v2", `
      vec2 p=hkPos.xz;
      float deck=0.90+0.16*abs(sin(p.x*3.2));
      float bay=0.92+0.12*stVal(p*0.18);
      outgoingLight*=deck*bay;
    `, {}, ST_NOISE);
  }

  // 1. Deep Natural Subtropical Turf Track (desaturated rich green, longitudinal mowed lanes ONLY — zero checkerboard! 01.jpg, 08.jpg)
  const texTurf = hk.canvas(512, 512, (c, w, h) => {
    const r = hk.rng(20231210);
    for (let i = 0; i < 10; i++) {
      const y0 = (i / 10) * h;
      const laneH = h / 10 + 1;
      const base = i % 2 === 0 ? [39, 76, 27] : [48, 89, 33];
      const wear = i < 2 ? 7 : 0;
      c.fillStyle = `rgb(${base[0] + wear},${base[1] - Math.floor(wear * 0.3)},${base[2]})`;
      c.fillRect(0, y0, w, laneH);
    }
    for (let i = 0; i < 7200; i++) {
      c.fillStyle = r() < 0.46 ? "rgba(138,162,88,0.08)" : "rgba(14,34,10,0.12)";
      c.fillRect(r() * w, r() * h, 2 + r() * 7, 1 + r() * 2);
    }
  });
  texTurf.wrapS = texTurf.wrapT = T.RepeatWrapping;
  const matTurf = new T.MeshStandardMaterial({ map: texTurf, roughness: 0.92, metalness: 0.0 });
  if (!far) {
    hk.shader(matTurf, "st-turf-grain-v2", `
      vec2 p=hkPos.xz;
      float macro=0.92+0.14*stFbm(p*0.025);
      float blades=0.94+0.12*stVal(p*3.8);
      vec3 natTint=mix(vec3(0.92,0.98,0.92),vec3(1.02,1.0,0.90),stVal(p*0.055+4.1));
      outgoingLight*=macro*blades*natTint;
    `, {}, ST_NOISE);
  }

  // Smooth uniform deep emerald Parade Ring paddock turf (ZERO stripes or checkerboard! Verified on 02.jpg & 05.jpg)
  const texParadeLawn = hk.canvas(256, 256, (c, w, h) => {
    const r = hk.rng(201406);
    c.fillStyle = "#2d6d3b";
    c.fillRect(0, 0, w, h);
    for (let i = 0; i < 3600; i++) {
      c.fillStyle = r() < 0.48 ? "rgba(120,168,108,0.06)" : "rgba(18,52,24,0.08)";
      c.fillRect(r() * w, r() * h, 2 + r() * 3, 2 + r() * 3);
    }
  });
  texParadeLawn.wrapS = texParadeLawn.wrapT = T.RepeatWrapping;
  texParadeLawn.repeat.set(8, 5);
  const matParadeLawn = new T.MeshStandardMaterial({ map: texParadeLawn, roughness: 0.90, metalness: 0.0 });

  // 2. Deep Chocolate-Brown Groomed Raked-Sand All-Weather Track (AWT) + Tactile BumpMap (01.jpg, 10.jpg, 16.jpg!)
  const texDirt = hk.canvas(512, 512, (c, w, h) => {
    const r = hk.rng(20060722);
    c.fillStyle = "#3f3028";
    c.fillRect(0, 0, w, h);
    for (let i = 0; i < 64; i++) {
      const y = (i / 64) * h;
      const edge = Math.min(i, 63 - i) / 7;
      const lightEdge = edge < 1 ? 14 * (1 - edge) : 0;
      const stripe = i % 2 === 0 ? 11 : -9;
      c.fillStyle = `rgb(${Math.round(64 + stripe + lightEdge)},${Math.round(49 + stripe * 0.8 + lightEdge)},${Math.round(41 + stripe * 0.7 + lightEdge)})`;
      c.fillRect(0, y, w, h / 64 + 1);
    }
    for (let i = 0; i < 11000; i++) {
      c.fillStyle = r() < 0.45 ? "rgba(154,132,114,0.16)" : "rgba(26,18,14,0.22)";
      c.fillRect(r() * w, r() * h, 2 + r() * 3, 1 + r() * 2);
    }
  });
  texDirt.wrapS = texDirt.wrapT = T.RepeatWrapping;
  const matAWT = new T.MeshStandardMaterial({ map: texDirt, roughness: 0.96, metalness: 0.0 });
  if (!far) {
    hk.shader(matAWT, "st-awt-grain-v2", `
      vec2 p=hkPos.xz;
      float damp=0.88+0.20*stFbm(p*0.04+1.7);
      float grit=0.88+0.24*stHash(floor(p*18.0));
      outgoingLight*=damp*mix(1.0,grit,0.72);
    `, {}, ST_NOISE);
  }

  // Inner training sand track (darker groomed chocolate-tan matching 10.jpg double-dirt layers!)
  const texInnerTrack = hk.canvas(256, 256, (c, w, h) => {
    const r = hk.rng(198501);
    c.fillStyle = "#6e5c4c";
    c.fillRect(0, 0, w, h);
    for (let i = 0; i < 28; i++) {
      c.fillStyle = i % 2 === 0 ? "rgba(168,148,126,0.16)" : "rgba(56,44,34,0.18)";
      c.fillRect(0, (i / 28) * h, w, h / 28);
    }
    for (let i = 0; i < 3200; i++) {
      c.fillStyle = r() < 0.5 ? "rgba(180,160,138,0.15)" : "rgba(48,38,28,0.18)";
      c.fillRect(r() * w, r() * h, 2, 2);
    }
  });
  texInnerTrack.wrapS = texInnerTrack.wrapT = T.RepeatWrapping;
  const matInnerTrack = new T.MeshStandardMaterial({ map: texInnerTrack, roughness: 0.95, metalness: 0.0 });

  // 3. Natural Deep Subtropical Penfold Park Meadow Grass (no fluorescent neon lime! 01.jpg, 10.jpg)
  const texMeadow = hk.canvas(512, 512, (c, w, h) => {
    const r = hk.rng(20090502);
    c.fillStyle = "#3a5f29";
    c.fillRect(0, 0, w, h);
    for (let i = 0; i < 140; i++) {
      const gx = r() * w, gy = r() * h, rad = 24 + r() * 76;
      const g = c.createRadialGradient(gx, gy, 2, gx, gy, rad);
      const warm = r() < 0.45;
      g.addColorStop(0, warm ? "rgba(88,116,52,0.22)" : "rgba(28,58,20,0.26)");
      g.addColorStop(1, "rgba(58,95,41,0)");
      c.fillStyle = g;
      c.fillRect(gx - rad, gy - rad, rad * 2, rad * 2);
    }
    for (let i = 0; i < 6500; i++) {
      c.fillStyle = r() < 0.45 ? "rgba(116,142,72,0.11)" : "rgba(22,44,16,0.14)";
      c.fillRect(r() * w, r() * h, 2 + r() * 3, 2 + r() * 3);
    }
  });
  texMeadow.wrapS = texMeadow.wrapT = T.RepeatWrapping;
  const matInfieldLawn = new T.MeshStandardMaterial({ map: texMeadow, roughness: 0.93, metalness: 0.0 });
  if (!far) {
    hk.shader(matInfieldLawn, "st-meadow-v2", `
      vec2 p=hkPos.xz;
      float patchA=stFbm(p*0.018);
      float patchB=stVal(p*0.085+9.3);
      float fine=0.93+0.14*stVal(p*2.8);
      vec3 c=mix(vec3(0.82,0.92,0.82),vec3(1.04,1.02,0.88),patchA);
      outgoingLight*=c*(0.92+0.14*patchB)*fine;
    `, {}, ST_NOISE);
  }

  // 4. Penfold Park Mirror-Reflective Deep Olive-Brown Pond Water (calibrated to 12.jpg & 17.jpg in LINEAR space!)
  const texLakeWater = hk.canvas(256, 256, (c, w, h) => {
    const r = hk.rng(201011);
    const g = c.createLinearGradient(0, 0, w, h);
    g.addColorStop(0, "#242c1c");
    g.addColorStop(0.5, "#323b26");
    g.addColorStop(1, "#1e2618");
    c.fillStyle = g;
    c.fillRect(0, 0, w, h);
    for (let i = 0; i < 56; i++) {
      c.fillStyle = i % 2 === 0 ? "rgba(130,144,116,0.06)" : "rgba(18,22,14,0.08)";
      c.fillRect(0, (i / 56) * h, w, 2);
    }
    for (let i = 0; i < 900; i++) {
      c.fillStyle = "rgba(74,82,56,0.07)";
      c.fillRect(r() * w, r() * h, 10, 2);
    }
  });
  texLakeWater.wrapS = texLakeWater.wrapT = T.RepeatWrapping;
  texLakeWater.repeat.set(0.12, 0.12);
  const matLakeWater = new T.MeshStandardMaterial({
    map: texLakeWater, color: "#68725a", roughness: 0.08, metalness: 0.30,
  });
  if (!far) {
    hk.shader(matLakeWater, "st-pond-water-v5", `
      vec2 p=hkPos.xz;
      float w1=sin(p.x*1.6+p.y*4.2+stVal(p*0.5)*2.4);
      float w2=cos(p.x*0.9-p.y*5.4+stVal(p*0.85+4.0)*2.0);
      float streak=stVal(vec2(p.x*1.1+w1*0.14,p.y*6.4));
      vec3 rn=normalize(vec3(w1*0.014+w2*0.010,1.0,w2*0.018-w1*0.012));
      vec3 ray=isOrthographic?-vec3(viewMatrix[0][2],viewMatrix[1][2],viewMatrix[2][2]):normalize(hkWorld-(hkAtlas?hkEye:cameraPosition));
      vec3 ref=reflect(ray,rn);
      float ndv=clamp(abs(dot(rn,ray)),0.0,1.0);
      float fres=pow(1.0-ndv,3.0);
      // Calibrated LINEAR-space deep olive-brown mirror water reflecting sky & green shoreline canopy (12.jpg, 17.jpg)
      vec3 waterDeep=vec3(0.014,0.019,0.009);
      vec3 waterMoss=vec3(0.032,0.038,0.017);
      vec3 waterBody=mix(waterDeep,waterMoss,stFbm(p*0.08+2.1)*0.72+streak*0.14);
      vec3 skyRef=mix(vec3(0.09,0.14,0.18),vec3(0.20,0.28,0.34),smoothstep(0.0,0.65,ref.y));
      float treeMask=smoothstep(0.22,0.68,stFbm(p*0.055+ref.xz*1.5));
      vec3 reflCol=mix(skyRef,vec3(0.022,0.042,0.015),treeMask*0.76);
      float ripGlint=smoothstep(0.72,0.97,streak)*(0.010+0.024*fres);
      outgoingLight=mix(waterBody+outgoingLight*0.06,reflCol,clamp(0.14+0.42*fres,0.0,0.54))+vec3(ripGlint);
    `, { hkEye: { value: new T.Vector3() }, hkAtlas: { value: atlas } },
    ST_NOISE + "uniform vec3 hkEye;uniform bool hkAtlas;");
  }

  // Reusable HKJC Blue-and-Gold Circular Medallion painter (permanent racecourse crest)
  function paintHkjcEmblem(c, cx, cy, r) {
    c.save();
    c.beginPath();
    c.arc(cx, cy, r, 0, Math.PI * 2);
    c.fillStyle = "#18336b";
    c.fill();
    c.lineWidth = r * 0.07;
    c.strokeStyle = "#e8c436";
    c.stroke();
    c.strokeStyle = "#f0cb38";
    c.lineWidth = r * 0.11;
    c.lineCap = "round";
    c.beginPath();
    c.arc(cx, cy, r * 0.62, Math.PI * 0.22, Math.PI * 1.78, false);
    c.stroke();
    c.beginPath();
    c.moveTo(cx, cy - r * 0.66);
    c.lineTo(cx, cy + r * 0.66);
    c.moveTo(cx - r * 0.56, cy);
    c.lineTo(cx + r * 0.56, cy);
    c.stroke();
    c.lineWidth = r * 0.08;
    c.beginPath();
    c.arc(cx, cy, r * 0.30, 0, Math.PI * 2);
    c.stroke();
    c.restore();
  }

  // Lightweight far-tier screen placeholder (upgraded to 3 unique high-res LED canvases in close/shatin-racecourse-close.js!)
  const texToteFar = hk.canvas(256, 64, (c, w, h) => {
    c.fillStyle = "#0a101b"; c.fillRect(0, 0, w, h);
    c.fillStyle = "#3f8632"; c.fillRect(4, 16, 174, 44);
    c.fillStyle = "#2640c4"; c.fillRect(184, 4, 68, 14);
    c.fillStyle = "#4df25e"; c.fillRect(198, 22, 18, 8);
    c.fillStyle = "#ff3b2f"; c.fillRect(198, 34, 18, 8);
  });
  const matToteScreen = new T.MeshStandardMaterial({
    map: texToteFar, emissiveMap: texToteFar, emissive: "#ffffff",
    emissiveIntensity: 0.44, roughness: 0.30, metalness: 0.08,
  });
  const matSecScreen = matToteScreen;
  const matParadeScreen = matToteScreen;

  // Circular HKJC Medallion texture (Diamond Vision cheeks, Parade Ring grass, Winning Post)
  const texHkjcMedallion = hk.canvas(256, 256, (c, w, h) => {
    c.clearRect(0, 0, w, h);
    paintHkjcEmblem(c, w / 2, h / 2, w * 0.46);
  });
  const matHkjcMedallion = new T.MeshStandardMaterial({
    map: texHkjcMedallion,
    transparent: true,
    alphaTest: 0.45,
    roughness: 0.42,
    metalness: 0.14,
  });

  // Permanent Navy HKJC Banner ("香港賽馬會" / "The Hong Kong Jockey Club" — verbatim in 2014 & 2023 photos!)
  const texHkjcBanner = hk.canvas(1024, 128, (c, w, h) => {
    c.fillStyle = "#163366";
    c.fillRect(0, 0, w, h);
    c.fillStyle = "#e8c234";
    c.fillRect(0, h - 7, w, 7);
    paintHkjcEmblem(c, 82, h / 2, 42);
    c.fillStyle = "#f7f9fc";
    c.textAlign = "left";
    c.textBaseline = "middle";
    c.font = "bold 46px serif";
    c.fillText("香港賽馬會", 156, h / 2 + 2);
    c.font = "bold 36px sans-serif";
    c.fillText("The Hong Kong Jockey Club", 430, h / 2 + 2);
  });
  const matHkjcBanner = new T.MeshStandardMaterial({ map: texHkjcBanner, roughness: 0.44, metalness: 0.08 });

  // Grandstand I Parade-Ring-facing Subtle Warm-Grey Concrete HKJC Plaque (blended into concrete wall per 02.jpg!)
  const texPrPlaque = hk.canvas(1024, 192, (c, w, h) => {
    c.fillStyle = "#adb1aa";
    c.fillRect(0, 0, w, h);
    // Subtle architectural formwork seam matching wall
    c.strokeStyle = "rgba(82,86,82,0.28)";
    c.lineWidth = 3;
    c.strokeRect(2, 2, w - 4, h - 4);
    // Low-contrast brushed slate-grey embossed emblem & lettering (per 02.jpg!)
    c.save();
    c.globalAlpha = 0.78;
    paintHkjcEmblem(c, 134, h / 2, 46);
    c.restore();
    c.fillStyle = "#4c5864";
    c.textAlign = "left";
    c.textBaseline = "middle";
    c.font = "bold 50px serif";
    c.fillText("香港賽馬會", 214, h * 0.40);
    c.font = "bold 30px sans-serif";
    c.fillText("The Hong Kong Jockey Club", 214, h * 0.72);
  });
  const matPrPlaque = new T.MeshStandardMaterial({ map: texPrPlaque, roughness: 0.76, metalness: 0.05 });

  // Grandstand II NW White Circular-Porthole Concourse Gallery Texture (full-length 228 m, 1:1 circles per 03.jpg!)
  const texPortholeWall = hk.canvas(1024, 160, (c, w, h) => {
    c.fillStyle = "#d5d8d2";
    c.fillRect(0, 0, w, h);
    c.fillStyle = "#a6aba6";
    c.fillRect(0, 0, w, 10);
    c.fillRect(0, h - 10, w, 10);
    c.strokeStyle = "rgba(104,110,108,0.34)";
    c.lineWidth = 2;
    for (let x = 0; x < w; x += 128) {
      c.beginPath(); c.moveTo(x, 10); c.lineTo(x, h - 10); c.stroke();
    }
    const slots = [64, 184, 304, 424, 544, 664, 784];
    for (const cx of slots) {
      c.beginPath(); c.arc(cx, h / 2, 44, 0, Math.PI * 2); c.fillStyle = "#8e9696"; c.fill();
      c.beginPath(); c.arc(cx, h / 2, 37, 0, Math.PI * 2); c.fillStyle = "#22343e"; c.fill();
      c.save();
      c.beginPath(); c.arc(cx, h / 2, 35, 0, Math.PI * 2); c.clip();
      const skyG = c.createLinearGradient(cx, h / 2 - 36, cx, h / 2 + 36);
      skyG.addColorStop(0, "rgba(155,192,212,0.36)");
      skyG.addColorStop(0.55, "rgba(228,196,120,0.34)");
      skyG.addColorStop(1, "rgba(24,38,44,0.45)");
      c.fillStyle = skyG;
      c.fillRect(cx - 36, h / 2 - 36, 72, 72);
      c.fillStyle = "#526068";
      c.fillRect(cx - 2, h / 2 - 36, 4, 72);
      c.restore();
    }
    // Iconic stadium-oval wide porthole window (seen right of center in 03.jpg!)
    const ox = 930, ow = 68, or = 37;
    c.beginPath();
    c.arc(ox - ow / 2, h / 2, or + 6, Math.PI * 0.5, Math.PI * 1.5);
    c.arc(ox + ow / 2, h / 2, or + 6, -Math.PI * 0.5, Math.PI * 0.5);
    c.closePath();
    c.fillStyle = "#8e9696"; c.fill();
    c.beginPath();
    c.arc(ox - ow / 2, h / 2, or, Math.PI * 0.5, Math.PI * 1.5);
    c.arc(ox + ow / 2, h / 2, or, -Math.PI * 0.5, Math.PI * 0.5);
    c.closePath();
    c.fillStyle = "#243640"; c.fill();
    c.fillStyle = "rgba(232,196,120,0.38)";
    c.fillRect(ox - ow / 2 - 14, h / 2 - 18, ow + 28, 14);
  });
  texPortholeWall.wrapS = T.RepeatWrapping;
  texPortholeWall.repeat.set(6.8, 1);
  const matPortholeWall = new T.MeshStandardMaterial({ map: texPortholeWall, roughness: 0.72, metalness: 0.08 });

  // Grandstand Rear / Side Weathered Concrete & Sky-Reflective Multi-Pane Curtain Facade (replaces flat black stripes!)
  const texRearFacade = hk.canvas(512, 512, (c, w, h) => {
    const r = hk.rng(197885);
    c.fillStyle = "#babeb7";
    c.fillRect(0, 0, w, h);
    const floors = 5;
    const fh = h / floors;
    for (let f = 0; f < floors; f++) {
      const y = f * fh;
      // Weathered formwork concrete spandrel band with vertical panel joints & faint rain streaks
      c.fillStyle = f % 2 === 0 ? "#bec1ba" : "#b4b8b1";
      c.fillRect(0, y, w, fh * 0.42);
      for (let j = 0; j < 8; j++) {
        c.fillStyle = "rgba(84,88,84,0.28)";
        c.fillRect(j * 64, y, 2, fh * 0.42);
      }
      c.fillStyle = "#8c9290";
      c.fillRect(0, y + fh * 0.38, w, 4);
      // Sky-reflective mullioned ribbon window band with pane-by-pane luminance variation & warm lit interior ceilings
      const wy = y + fh * 0.42;
      const wh = fh * 0.52;
      const wg = c.createLinearGradient(0, wy, 0, wy + wh);
      wg.addColorStop(0, "#4b697c");
      wg.addColorStop(0.45, "#2b4252");
      wg.addColorStop(1, "#1e303c");
      c.fillStyle = wg;
      c.fillRect(0, wy, w, wh);
      for (let m = 0; m < 16; m++) {
        const mx = m * (w / 16);
        const lit = r();
        c.fillStyle = lit < 0.36 ? "rgba(170,206,226,0.28)" : (lit < 0.68 ? "rgba(235,204,142,0.24)" : "rgba(28,44,54,0.22)");
        c.fillRect(mx + 3, wy + 3, w / 16 - 5, wh - 6);
        // Warm interior ceiling strip inside glazing
        c.fillStyle = "rgba(238,212,154,0.26)";
        c.fillRect(mx + 3, wy + 5, w / 16 - 5, wh * 0.24);
        // Brushed aluminum vertical mullion & mid transom
        c.fillStyle = "#7a868c";
        c.fillRect(mx, wy, 3, wh);
      }
      c.fillStyle = "#6c787e";
      c.fillRect(0, wy + wh * 0.36, w, 2);
      // Drip shadow line under concrete sill
      c.fillStyle = "rgba(42,48,50,0.34)";
      c.fillRect(0, wy + wh, w, fh * 0.06);
    }
    // Weathered vertical structural bay piers
    c.fillStyle = "#a8aca6";
    c.fillRect(0, 0, 14, h);
    c.fillRect(w * 0.5 - 7, 0, 14, h);
  });
  texRearFacade.wrapS = texRearFacade.wrapT = T.RepeatWrapping;
  texRearFacade.repeat.set(8, 1);
  const matRearFacade = new T.MeshStandardMaterial({ map: texRearFacade, roughness: 0.42, metalness: 0.24 });

  const texEndFacade = texRearFacade.clone();
  texEndFacade.needsUpdate = true;
  texEndFacade.repeat.set(2.2, 1);
  const matEndFacade = new T.MeshStandardMaterial({ map: texEndFacade, roughness: 0.44, metalness: 0.24 });

  // -------------------------------------------------------------------------
  // 2. Shared Geometry & Helper Builders
  // -------------------------------------------------------------------------
  const unitBox = new T.BoxGeometry(1, 1, 1);
  const unitCyl = new T.CylinderGeometry(1, 1, 1, 12);
  const openCyl = new T.CylinderGeometry(0.72, 1.0, 1, 10, 1, true); // tapered open-ended floodlight mast (zero horizontal cap!)

  function addBox(parent, sx, sy, sz, x, y, z, mat, ry = 0) {
    const m = new T.Mesh(unitBox, mat);
    m.scale.set(sx, sy, sz);
    m.position.set(x, y, z);
    if (ry) m.rotation.y = ry;
    parent.add(m);
    return m;
  }

  function makePolygonSlab(pts, yTop, thickness, mat, uvScale = 0.05) {
    const shape = new T.Shape();
    pts.forEach(([x, z], i) => {
      if (i === 0) shape.moveTo(x, -z);
      else shape.lineTo(x, -z);
    });
    shape.closePath();
    let geo;
    if (thickness > 0.01) {
      geo = new T.ExtrudeGeometry(shape, { depth: thickness, bevelEnabled: false });
      geo.rotateX(-Math.PI / 2);
      geo.translate(0, yTop - thickness, 0);
    } else {
      geo = new T.ShapeGeometry(shape);
      geo.rotateX(-Math.PI / 2);
      geo.translate(0, yTop, 0);
    }
    const pos = geo.attributes.position;
    const uv = geo.attributes.uv;
    if (uv) {
      for (let i = 0; i < pos.count; i++) {
        uv.setXY(i, pos.getX(i) * uvScale, pos.getZ(i) * uvScale);
      }
      uv.needsUpdate = true;
    }
    return new T.Mesh(geo, mat);
  }

  // Smooth Catmull-Rom closed loop sampler in XZ
  function sampleClosedLoop(pts, totalSteps) {
    const curve = new T.CatmullRomCurve3(pts.map(([x, z]) => new T.Vector3(x, 0, z)), true, "centripetal", 0.5);
    return curve.getSpacedPoints(totalSteps).slice(0, totalSteps);
  }

  // Flat ribbon track around a closed XZ centerline loop
  function makeTrackRibbon(loopPts, halfWidth, y, mat) {
    const n = loopPts.length;
    const positions = [], uvs = [], indices = [];
    let dist = 0;
    for (let i = 0; i <= n; i++) {
      const pPrev = loopPts[(i - 1 + n) % n];
      const pCur = loopPts[i % n];
      const pNext = loopPts[(i + 1) % n];
      if (i > 0) dist += pCur.distanceTo(pPrev);
      const tx = pNext.x - pPrev.x, tz = pNext.z - pPrev.z;
      const len = Math.hypot(tx, tz) || 1;
      const nx = -tz / len, nz = tx / len;
      positions.push(pCur.x - nx * halfWidth, y, pCur.z - nz * halfWidth);
      positions.push(pCur.x + nx * halfWidth, y, pCur.z + nz * halfWidth);
      const u = dist / 24.0;
      uvs.push(u, 0, u, 1);
      if (i < n) {
        const b = i * 2;
        indices.push(b, b + 1, b + 2, b + 1, b + 3, b + 2);
      }
    }
    const geo = new T.BufferGeometry();
    geo.setAttribute("position", new T.Float32BufferAttribute(positions, 3));
    geo.setAttribute("uv", new T.Float32BufferAttribute(uvs, 2));
    geo.setIndex(indices);
    geo.computeVertexNormals();
    if (geo.attributes.normal.getY(0) < 0) {
      for (let i = 0; i < indices.length; i += 3) {
        const tmp = indices[i + 1]; indices[i + 1] = indices[i + 2]; indices[i + 2] = tmp;
      }
      geo.setIndex(indices);
      geo.computeVertexNormals();
    }
    return new T.Mesh(geo, mat);
  }

  // Continuous white PVC running rail beam along a closed XZ centerline loop
  function makeContinuousRail(loopPts, offset, yTop, height, thickness, mat) {
    const n = loopPts.length;
    const positions = [], indices = [];
    const yBot = yTop - height, hT = thickness * 0.5;
    for (let i = 0; i <= n; i++) {
      const pPrev = loopPts[(i - 1 + n) % n];
      const pCur = loopPts[i % n];
      const pNext = loopPts[(i + 1) % n];
      const tx = pNext.x - pPrev.x, tz = pNext.z - pPrev.z;
      const len = Math.hypot(tx, tz) || 1;
      const nx = -tz / len, nz = tx / len;
      const cx = pCur.x + nx * offset, cz = pCur.z + nz * offset;
      positions.push(
        cx - nx * hT, yBot, cz - nz * hT,
        cx + nx * hT, yBot, cz + nz * hT,
        cx + nx * hT, yTop, cz + nz * hT,
        cx - nx * hT, yTop, cz - nz * hT
      );
      if (i < n) {
        const a = i * 4, b = (i + 1) * 4;
        indices.push(
          a + 1, b + 1, b + 2, a + 1, b + 2, a + 2,
          a + 3, b + 3, b + 0, a + 3, b + 0, a + 0,
          a + 2, b + 2, b + 3, a + 2, b + 3, a + 3
        );
      }
    }
    const geo = new T.BufferGeometry();
    geo.setAttribute("position", new T.Float32BufferAttribute(positions, 3));
    geo.setIndex(indices);
    geo.computeVertexNormals();
    return new T.Mesh(geo, mat);
  }

  // 3D beveled sloping stone rip-rap embankment around Penfold Park lakes (verified from Penfold_Park_Lake_View_2010.jpg!)
  function makeSlopedStoneBank(pts, innerPad, outerPad, yInner, yOuter, mat) {
    const cx = pts.reduce((a, p) => a + p[0], 0) / pts.length;
    const cz = pts.reduce((a, p) => a + p[1], 0) / pts.length;
    const smoothPts = sampleClosedLoop(pts, far ? 32 : 64);
    const n = smoothPts.length;
    const pos = [], uvs = [], idx = [];
    let perim = 0;
    for (let i = 0; i <= n; i++) {
      const p = smoothPts[i % n];
      const pPrev = smoothPts[(i - 1 + n) % n];
      if (i > 0) perim += p.distanceTo(pPrev);
      const dx = p.x - cx, dz = p.z - cz, d = Math.hypot(dx, dz) || 1;
      const ux = dx / d, uz = dz / d;
      pos.push(p.x + ux * innerPad, yInner, p.z + uz * innerPad);
      pos.push(p.x + ux * outerPad, yOuter, p.z + uz * outerPad);
      pos.push(p.x + ux * (outerPad + 0.9), yOuter - 0.16, p.z + uz * (outerPad + 0.9));
      uvs.push(perim * 0.25, 0, perim * 0.25, 0.75, perim * 0.25, 1.0);
      if (i < n) {
        const a = i * 3, b = (i + 1) * 3;
        idx.push(a, a + 1, b, a + 1, b + 1, b, a + 1, a + 2, b + 1, a + 2, b + 2, b + 1);
      }
    }
    const geo = new T.BufferGeometry();
    geo.setAttribute("position", new T.Float32BufferAttribute(pos, 3));
    geo.setAttribute("uv", new T.Float32BufferAttribute(uvs, 2));
    geo.setIndex(idx);
    geo.computeVertexNormals();
    if (geo.attributes.normal.getY(0) < 0) {
      for (let i = 0; i < idx.length; i += 3) {
        const tmp = idx[i + 1]; idx[i + 1] = idx[i + 2]; idx[i + 2] = tmp;
      }
      geo.setIndex(idx);
      geo.computeVertexNormals();
    }
    return new T.Mesh(geo, mat);
  }

  // -------------------------------------------------------------------------
  // 3. Exact 1:1 OpenStreetMap Track Loops, 1,000 m Straight Chute & Penfold Park
  // -------------------------------------------------------------------------
  const OSM_TURF = [
    [151, 67.5], [174, 68.5], [194, 72.5], [217, 80], [240, 91], [260.5, 105.5], [279.5, 123], [294.5, 141],
    [307.5, 162.5], [315.5, 183.5], [321, 204], [324, 227], [322, 251], [317, 276.5], [308.5, 298.5], [295.5, 320],
    [280.5, 339.5], [262.5, 356.5], [242, 370], [222.5, 380.5], [201, 387.5], [180, 392], [162, 393.5], [-342, 407],
    [-365, 406], [-386.5, 400.5], [-406, 392], [-424.5, 380], [-444.5, 364.5], [-461.5, 344.5], [-475, 324.5],
    [-483, 306.5], [-488.5, 287.5], [-491, 267.5], [-491, 246], [-488, 226], [-482.5, 204.5], [-474, 184.5],
    [-463.5, 166.5], [-452, 151.5], [-438.5, 139], [-422, 126], [-407.5, 117], [-390.5, 108.5], [-374, 102],
    [-356, 96], [-340.5, 94], [-322.5, 93],
  ];
  const OSM_AWT = [
    [-271.5, 129.5], [133.5, 106.5], [144, 107], [156.5, 108], [169.5, 110.5], [182.5, 114.5], [195, 120],
    [209, 127.5], [221, 135], [231, 143], [240.5, 152.5], [249.5, 163.5], [257.5, 174], [264, 186], [268.5, 197.5],
    [272, 208.5], [274, 219], [274.5, 230], [274, 242], [271.5, 254.5], [268, 266], [263, 277.5], [257, 288.5],
    [248.5, 301.5], [239.5, 312.5], [230.5, 321], [218.5, 331], [206, 339], [194, 344.5], [179, 350.5], [165.5, 354],
    [153, 356], [142, 356.5], [-275.5, 364.5], [-289, 364], [-302, 362], [-314.5, 357.5], [-325.5, 353], [-337, 347],
    [-348, 339], [-358, 329.5], [-366, 319], [-374.5, 306], [-381.5, 292.5], [-385.5, 279.5], [-387.5, 266.5],
    [-388, 252], [-387, 238], [-384.5, 223.5], [-379, 209.5], [-371.5, 193.5], [-362, 179.5], [-351.5, 167.5],
    [-340.5, 158], [-327, 148.5], [-313, 141], [-300.5, 136], [-286, 131.5],
  ];
  const OSM_INNER = [
    [188, 147.5], [229, 180.5], [244.5, 219.5], [243, 248.5], [234, 275], [213.5, 299.5], [173.5, 328.5],
    [127.5, 343], [42.5, 344], [-39.5, 346.5], [-239, 350.5], [-294.5, 349.5], [-324.5, 335.5], [-345.5, 316.5],
    [-363, 291], [-370.5, 265.5], [-370, 237.5], [-360.5, 208.5], [-347, 187.5], [-324.5, 166], [-292.5, 149.5],
    [-265, 142.5], [-132, 137], [80, 130], [145, 128], [163.5, 132],
  ];
  const OSM_PENFOLD = [
    [154.5, 147], [167.5, 151.5], [189.5, 166.5], [201, 175], [213, 188.5], [225.5, 206.5], [230.5, 221.5],
    [231.5, 237.5], [227.5, 252.5], [218, 271.5], [208, 285], [197, 295.5], [178, 309], [150, 320], [136, 323.5],
    [-228, 333], [-283.5, 332], [-313, 323], [-327.5, 314], [-343, 296], [-352.5, 272.5], [-355, 248.5],
    [-348.5, 220.5], [-338.5, 200.5], [-321, 183.5], [-299, 170.5], [-280.5, 157], [140.5, 144.5],
  ];
  const OSM_LAKE_N = [
    [-5, 187], [-0.5, 183], [5, 179.5], [12, 176.5], [29, 171], [36.5, 169.5], [50.5, 168], [60, 168],
    [69, 169.5], [78.5, 174], [83, 182.5], [82.5, 187.5], [79, 192.5], [71, 196.5], [57, 192], [40, 187],
    [25, 190.5], [13.5, 195], [2, 201.5], [-5.5, 199.5], [-8, 193],
  ];
  const LAKE_S = [
    [-156, 260], [-146, 248], [-128, 244], [-108, 249], [-90, 242], [-72, 232], [-56, 234], [-48, 248],
    [-54, 266], [-72, 280], [-95, 288], [-118, 284], [-138, 278], [-154, 272],
  ];
  const LAKE_S_ISLAND = [
    [-98, 254], [-82, 248], [-70, 255], [-74, 268], [-90, 270], [-102, 263],
  ];

  const turfLoop = sampleClosedLoop(OSM_TURF, far ? 96 : 168);
  const awtLoop = sampleClosedLoop(OSM_AWT, far ? 84 : 144);
  const innerLoop = sampleClosedLoop(OSM_INNER, far ? 64 : 108);

  // Full oval infield textured green meadow underlay + grounded Home Straight apron-to-track verge (ZERO sky gap! F0)
  gTracks.add(makePolygonSlab(OSM_TURF, 0.02, 0.0, matInfieldLawn, 0.015));
  // Concentric racing tracks with clean elevation separation (zero Z-fighting)
  gTracks.add(makeTrackRibbon(innerLoop, 5.6, 0.070, matInnerTrack));
  gTracks.add(makeTrackRibbon(turfLoop, 15.25, 0.095, matTurf)); // 30.5 m Sha Tin Turf Course
  gTracks.add(makeTrackRibbon(awtLoop, 11.4, 0.115, matAWT));    // 22.8 m All-Weather Sand/Dirt Track

  // Continuous grounded Home Straight transition sealing GS1/GS2 aprons right up to outer turf edge (F0!)
  const STRAIGHT_ROT = 0.054;
  const gStraightSeal = new T.Group();
  gStraightSeal.position.set(-48.0, 0, 0.0);
  gStraightSeal.rotation.y = STRAIGHT_ROT;
  // Wide grounded turf verge running seamlessly from z=36 under apron out to z=74 beneath turf track!
  addBox(gStraightSeal, 610, 0.10, 38.0, -45, 0.01, 55.0, matInfieldLawn);
  // Smooth dark-grey trackside pedestrian promenade band + recessed open concrete drainage trough (06.jpg, 07.jpg, 15.jpg)
  addBox(gStraightSeal, 488, 0.16, 7.6, -12, 0.08, 54.4, matPromWalk);
  addBox(gStraightSeal, 488, 0.08, 1.5, -12, 0.05, 58.9, matConcDark);
  addBox(gStraightSeal, 488, 0.22, 0.36, -12, 0.12, 58.1, matConcLight);
  addBox(gStraightSeal, 488, 0.22, 0.36, -12, 0.12, 59.7, matConcLight);
  if (!far) {
    // Crisp trimmed dark-green boxwood trackside hedges along outer & inner home-straight turf edge (07.jpg, 13.jpg)
    addBox(gStraightSeal, 476, 0.86, 1.05, -14, 0.43, 61.1, matHedge);
    addBox(gStraightSeal, 442, 0.82, 1.02, -16, 0.41, 96.4, matHedge);
  }
  gTracks.add(gStraightSeal);

  // Signature 1,000 m Straight Turf Course Chute + feathered verge + low-rise red-brick HKJC Stable blocks (01.jpg, 14.jpg, 18.jpg, F21!)
  const gChute = new T.Group();
  gChute.position.set(-402, 0.098, 97.2);
  gChute.rotation.y = STRAIGHT_ROT;
  // Feathered green verge & stable compound ground yard sealing 1,000 m chute + all 6 stable blocks flush to ground!
  addBox(gChute, 240, 0.08, 74.0, -4, -0.05, 14.0, matInfieldLawn);
  const chuteGeo = new T.PlaneGeometry(214, 29.0);
  chuteGeo.rotateX(-Math.PI / 2);
  const chuteUV = chuteGeo.attributes.uv;
  for (let i = 0; i < chuteUV.count; i++) chuteUV.setXY(i, chuteUV.getX(i) * 8.5, chuteUV.getY(i));
  gChute.add(new T.Mesh(chuteGeo, matTurf));
  // Double-parallel white PVC running rails along the 1,000 m straight (18.jpg!)
  addBox(gChute, 212, 0.28, 0.20, 0, 1.05, -14.7, matRailWhite);
  addBox(gChute, 212, 0.28, 0.20, 0, 1.05, -16.8, matRailWhite);
  addBox(gChute, 212, 0.28, 0.20, 0, 1.05, +14.7, matRailWhite);
  // Concrete footpath along NW edge & wide paved service yard under stables along SE edge of 1,000 m straight (18.jpg)
  addBox(gChute, 214, 0.12, 4.4, 0, -0.01, -19.2, matPromWalk);
  addBox(gChute, 224, 0.10, 32.0, 0, -0.02, +32.0, matAsphalt);
  // 6 authentic low-rise red-brick silver-roof HKJC Stable blocks beside 1,000 m straight (h=6.6 m < 20 m -> terrain 0/0! 01.jpg, 14.jpg, 18.jpg)
  const gableRoofGeo = new T.CylinderGeometry(1.0, 1.0, 1.0, 3);
  gableRoofGeo.rotateZ(Math.PI / 2);
  for (let i = 0; i < 6; i++) {
    const sx = -84 + i * 32;
    const stGrp = new T.Group();
    stGrp.position.set(sx, 0, 34.5 + (i % 2) * 3.5);
    addBox(stGrp, 24.0, 1.2, 13.0, 0, 0.6, 0, matConcMid);          // concrete plinth
    addBox(stGrp, 23.8, 3.4, 12.6, 0, 2.9, 0, matStableBrick);      // warm red-brown brick walls
    addBox(stGrp, 24.1, 0.9, 12.8, 0, 4.3, 0, matConcDark);         // continuous clerestory louver strip
    const roof = new T.Mesh(gableRoofGeo, matConcourseRoof);
    roof.scale.set(25.2, 2.1, 8.2);
    roof.position.set(0, 5.45, 0);
    stGrp.add(roof);
    addBox(stGrp, 24.4, 0.55, 2.2, 0, 6.45, 0, matCanopyRoof);      // raised ventilation ridge monitor
    gChute.add(stGrp);
  }
  gTracks.add(gChute);

  // Continuous white PVC running rails around BOTH sides of Turf Track & All-Weather Track
  gTracks.add(makeContinuousRail(turfLoop, -15.45, 1.22, 0.28, 0.22, matRailWhite));
  gTracks.add(makeContinuousRail(turfLoop, +15.45, 1.22, 0.28, 0.22, matRailWhite));
  gTracks.add(makeContinuousRail(awtLoop, -11.65, 1.18, 0.26, 0.20, matRailWhite));
  gTracks.add(makeContinuousRail(awtLoop, +11.65, 1.18, 0.26, 0.20, matRailWhite));

  // -------------------------------------------------------------------------
  // 4. Central Infield — Penfold Park (彭福公園: Twin Ponds, Stone Banks, Paths & Arenas)
  // -------------------------------------------------------------------------
  gPenfold.add(makePolygonSlab(OSM_PENFOLD, 0.05, 0.0, matInfieldLawn, 0.015));

  // Steep sloping stacked-granite rip-rap embankment banks around North & South Lakes (12.jpg, 17.jpg, F14!)
  gPenfold.add(makeSlopedStoneBank(OSM_LAKE_N, -0.8, 2.8, 0.02, 0.84, matStoneBank));
  gPenfold.add(makeSlopedStoneBank(LAKE_S, -0.8, 3.1, 0.02, 0.88, matStoneBank));
  gPenfold.add(makePolygonSlab(OSM_LAKE_N, 0.24, 0.0, matLakeWater, 0.05));
  gPenfold.add(makePolygonSlab(LAKE_S, 0.24, 0.0, matLakeWater, 0.05));
  // South Lake wooded central island with sloped granite shoreline
  gPenfold.add(makeSlopedStoneBank(LAKE_S_ISLAND, -0.5, 1.8, 0.14, 0.72, matStoneBank));
  gPenfold.add(makePolygonSlab(LAKE_S_ISLAND, 0.74, 0.56, matInfieldLawn, 0.04));

  // Olympic Equestrian Legacy Sand Arenas (exact OSM ways 1472939033/34/35) + crisp white arena fences in ALL tiers (F21!)
  const ARENA_NE = [[132, 165], [127.5, 176.5], [114, 212.5], [172, 235], [190, 187.5]];
  const ARENA_MW = [[-79, 163], [-109, 217], [-89, 228.5], [-59.5, 173.5]];
  const ARENA_ME = [[-51.5, 169.5], [-81.5, 224], [-62, 234.5], [-32, 180.5]];
  const ARENAS = [ARENA_NE, ARENA_MW, ARENA_ME];
  for (const poly of ARENAS) gPenfold.add(makePolygonSlab(poly, 0.13, 0.0, matArenaSand, 0.04));
  // White post-and-rail perimeter fencing visible in both map & close views (10.jpg, 12.jpg!)
  const arenaFenceMatsFar = [];
  const dummyF = new T.Object3D();
  for (const poly of ARENAS) {
    for (let i = 0; i < poly.length; i++) {
      const [x0, z0] = poly[i], [x1, z1] = poly[(i + 1) % poly.length];
      const len = Math.hypot(x1 - x0, z1 - z0), yaw = -Math.atan2(z1 - z0, x1 - x0);
      for (const ry of [1.08, 0.64]) {
        dummyF.position.set(0.5 * (x0 + x1), ry, 0.5 * (z0 + z1));
        dummyF.rotation.set(0, yaw, 0);
        dummyF.scale.set(len, 0.14, 0.12);
        dummyF.updateMatrix();
        arenaFenceMatsFar.push(dummyF.matrix.clone());
      }
      const posts = Math.max(2, Math.round(len / (far ? 9.0 : 4.8)));
      for (let p = 0; p < posts; p++) {
        const t = p / posts;
        dummyF.position.set(x0 + (x1 - x0) * t, 0.60, z0 + (z1 - z0) * t);
        dummyF.rotation.set(0, 0, 0);
        dummyF.scale.set(0.13, 1.20, 0.13);
        dummyF.updateMatrix();
        arenaFenceMatsFar.push(dummyF.matrix.clone());
      }
    }
  }
  const arenaFenceInst = new T.InstancedMesh(unitBox, matRailWhite, arenaFenceMatsFar.length);
  arenaFenceMatsFar.forEach((m, i) => arenaFenceInst.setMatrixAt(i, m));
  arenaFenceInst.instanceMatrix.needsUpdate = true;
  gPenfold.add(arenaFenceInst);

  // Signature SW Circular Walking Plaza (LandsD Z19 at [-228, 272]) & Full Winding Footpath Network (10.jpg, F21!)
  const ringPlazaGeo = new T.RingGeometry(17.2, 23.4, 36);
  ringPlazaGeo.rotateX(-Math.PI / 2);
  const ringPlaza = new T.Mesh(ringPlazaGeo, matPathCream);
  ringPlaza.position.set(-228, 0.13, 272);
  gPenfold.add(ringPlaza);

  const pathSpines = [
    // Main SE perimeter promenade loop along Penfold Park edge (10.jpg!)
    [[-335, 248], [-312, 286], [-270, 314], [-212, 322], [-145, 316], [-72, 312], [12, 308], [96, 304], [164, 286], [206, 250], [214, 206]],
    // Central park winding path linking SW Circular Plaza, South Lake, North Lake & NE Arena
    [[-310, 235], [-268, 266], [-228, 272], [-185, 284], [-148, 294], [-96, 298], [-42, 286], [18, 258], [88, 240], [162, 254]],
    // North lakeside & arena walkway
    [[-248, 246], [-192, 234], [-146, 224], [-96, 234], [-40, 222], [16, 208], [68, 204], [108, 192], [134, 160]],
    // South Lake south-shore & island-view curving path (visible right of 12.jpg!)
    [[-164, 266], [-142, 282], [-110, 292], [-66, 286], [-42, 262], [-44, 232]],
    // Western Penfold Park inner lawn loop
    [[-298, 212], [-256, 196], [-204, 196], [-156, 194], [-116, 186]],
  ];
  const pathMeshes = [];
  for (const spine of pathSpines) {
    const curve = new T.CatmullRomCurve3(spine.map(([x, z]) => new T.Vector3(x, 0, z)));
    const pts = curve.getSpacedPoints(far ? 20 : 44);
    const pos = [], uvs = [], idx = [];
    let dLen = 0;
    for (let i = 0; i < pts.length; i++) {
      if (i > 0) dLen += pts[i].distanceTo(pts[i - 1]);
      const prev = pts[Math.max(0, i - 1)], next = pts[Math.min(pts.length - 1, i + 1)];
      const dx = next.x - prev.x, dz = next.z - prev.z, l = Math.hypot(dx, dz) || 1;
      const nx = -dz / l, nz = dx / l;
      pos.push(pts[i].x - nx * 2.9, 0.12, pts[i].z - nz * 2.9, pts[i].x + nx * 2.9, 0.12, pts[i].z + nz * 2.9);
      uvs.push(dLen * 0.2, 0, dLen * 0.2, 1);
      if (i < pts.length - 1) {
        const b = i * 2;
        idx.push(b, b + 2, b + 1, b + 1, b + 2, b + 3);
      }
    }
    const g = new T.BufferGeometry();
    g.setAttribute("position", new T.Float32BufferAttribute(pos, 3));
    g.setAttribute("uv", new T.Float32BufferAttribute(uvs, 2));
    g.setIndex(idx);
    g.computeVertexNormals();
    const pm = new T.Mesh(g, matPathCream);
    pathMeshes.push(pm);
    gPenfold.add(pm);
  }
  pathMeshes.push(ringPlaza);

  // Dense multi-scale mature Penfold Park woodland + weeping lakeside willows + Tai Po Rd groves (190+ trees, 10.jpg, 12.jpg, F2/F11!)
  const treeSpecs = [
    // South Lake wooded central island & drooping lakeside weeping willow groves (12.jpg!)
    [-88, 258, 12.2, 8.4, "big"], [-79, 260, 10.8, 7.2, "feather"], [-95, 262, 10.2, 6.8, "willow"], [-84, 253, 9.2, 6.2, "big"],
    [-112, 238, 9.6, 6.4, "willow"], [-122, 234, 8.8, 5.8, "big"], [-128, 236, 9.4, 6.2, "willow"], [-146, 239, 10.6, 7.2, "big"],
    [-156, 252, 9.2, 6.2, "willow"], [-150, 268, 9.6, 6.4, "willow"], [-134, 286, 9.8, 6.4, "willow"], [-120, 290, 10.2, 6.8, "willow"],
    [-106, 292, 9.6, 6.4, "willow"], [-92, 294, 10.4, 7.0, "willow"], [-74, 288, 10.0, 6.6, "willow"], [-60, 276, 11.2, 7.6, "big"],
    [-50, 280, 9.8, 6.4, "willow"], [-44, 264, 10.8, 7.2, "big"], [-42, 245, 9.8, 6.4, "willow"], [-54, 224, 10.4, 7.0, "feather"],
    // Dense mature woodland backdrop behind Diamond Vision & encircling North Lake (08.jpg, 10.jpg, 17.jpg!)
    [-22, 174, 11.5, 7.8, "big"], [-16, 192, 10.2, 6.8, "willow"], [-14, 206, 9.8, 6.6, "feather"], [-4, 162, 11.8, 8.0, "big"],
    [6, 166, 10.6, 7.2, "feather"], [14, 154, 12.0, 8.2, "big"], [24, 160, 11.2, 7.6, "big"], [34, 152, 12.2, 8.4, "big"],
    [46, 158, 11.0, 7.4, "feather"], [56, 152, 11.8, 8.0, "big"], [68, 160, 10.8, 7.2, "willow"], [80, 154, 11.6, 7.8, "big"],
    [92, 166, 11.2, 7.4, "feather"], [98, 178, 10.4, 7.0, "big"], [94, 190, 10.0, 6.8, "willow"], [84, 202, 10.6, 7.2, "big"],
    [70, 204, 11.2, 7.6, "big"], [54, 202, 10.6, 7.2, "feather"], [38, 200, 10.2, 6.8, "willow"], [24, 204, 10.4, 7.0, "big"],
    [8, 210, 10.8, 7.2, "big"], [-6, 214, 9.8, 6.6, "feather"], [-20, 216, 10.2, 6.8, "big"], [-28, 196, 10.6, 7.0, "big"],
    // Lush Central & Eastern Penfold Park canopy groves (>50% canopy cover per 10.jpg!)
    [4, 234, 11.6, 7.8, "big"], [18, 238, 12.0, 8.2, "big"], [30, 246, 10.6, 7.2, "feather"], [44, 244, 11.4, 7.6, "big"],
    [56, 234, 10.4, 7.0, "airy"], [66, 244, 12.2, 8.4, "big"], [78, 254, 10.8, 7.2, "feather"], [90, 264, 11.2, 7.6, "big"],
    [102, 256, 10.2, 6.8, "slim"], [114, 268, 11.8, 8.0, "big"], [126, 256, 10.8, 7.2, "feather"], [138, 264, 11.0, 7.4, "big"],
    [152, 258, 10.6, 7.2, "feather"], [166, 254, 11.4, 7.6, "big"], [178, 248, 10.6, 7.2, "feather"], [190, 242, 10.8, 7.2, "big"],
    [198, 224, 10.2, 6.8, "slim"], [188, 208, 10.8, 7.2, "big"], [174, 272, 11.2, 7.6, "big"], [156, 286, 10.6, 7.2, "feather"],
    [136, 296, 11.4, 7.6, "big"], [116, 294, 10.8, 7.2, "feather"], [98, 296, 11.2, 7.6, "big"], [78, 300, 10.6, 7.2, "big"],
    [58, 302, 11.4, 7.8, "feather"], [38, 298, 10.6, 7.2, "big"], [18, 294, 11.0, 7.4, "big"], [0, 300, 10.4, 7.0, "feather"],
    [-20, 298, 11.6, 7.8, "big"], [-40, 302, 10.8, 7.2, "big"], [-58, 304, 11.8, 8.0, "big"], [-78, 306, 10.8, 7.2, "feather"],
    [14, 272, 11.4, 7.8, "big"], [34, 274, 10.8, 7.2, "feather"], [56, 274, 11.6, 7.8, "big"], [76, 278, 10.4, 7.0, "big"],
    [100, 278, 11.2, 7.4, "feather"], [124, 280, 10.8, 7.2, "big"], [148, 276, 11.2, 7.6, "big"], [-12, 266, 11.4, 7.8, "big"],
    [-28, 252, 10.8, 7.2, "feather"], [-14, 240, 10.6, 7.0, "big"], [2, 252, 11.2, 7.6, "big"], [24, 222, 10.6, 7.0, "feather"],
    [46, 220, 11.2, 7.6, "big"], [68, 222, 10.8, 7.2, "big"], [94, 220, 11.0, 7.4, "feather"], [110, 232, 10.6, 7.0, "big"],
    // Dense Western & SW Penfold Park woodland groves around Circular Plaza & West Meadows (10.jpg!)
    [-174, 246, 11.0, 7.4, "big"], [-188, 258, 10.2, 6.8, "feather"], [-196, 276, 10.8, 7.2, "big"], [-192, 296, 11.4, 7.8, "big"],
    [-174, 304, 10.8, 7.2, "feather"], [-154, 306, 11.2, 7.6, "big"], [-132, 306, 10.6, 7.2, "big"], [-110, 308, 11.0, 7.4, "feather"],
    [-228, 272, 9.2, 6.2, "big"], [-250, 256, 10.2, 6.8, "feather"], [-264, 248, 11.2, 7.6, "big"], [-280, 264, 10.8, 7.2, "big"],
    [-288, 282, 11.4, 7.8, "feather"], [-264, 304, 11.2, 7.6, "big"], [-242, 310, 10.6, 7.2, "big"], [-218, 308, 11.2, 7.6, "feather"],
    [-294, 298, 10.6, 7.2, "big"], [-312, 284, 11.2, 7.6, "big"], [-326, 262, 11.4, 7.8, "feather"], [-330, 238, 10.8, 7.2, "big"],
    [-318, 218, 10.6, 7.2, "feather"], [-302, 206, 10.4, 7.0, "big"], [-286, 196, 11.0, 7.4, "big"], [-268, 190, 10.4, 7.0, "feather"],
    [-248, 186, 11.4, 7.8, "big"], [-228, 190, 10.6, 7.2, "big"], [-208, 192, 11.2, 7.6, "feather"], [-188, 188, 10.4, 7.0, "big"],
    [-168, 186, 11.2, 7.6, "big"], [-150, 182, 10.6, 7.2, "feather"], [-134, 178, 10.4, 7.0, "big"], [-116, 174, 10.8, 7.2, "big"],
    [-292, 244, 11.4, 7.8, "big"], [-274, 224, 10.8, 7.2, "feather"], [-252, 218, 11.2, 7.6, "big"], [-224, 218, 10.8, 7.2, "big"],
    [-196, 218, 11.0, 7.4, "feather"], [-166, 216, 11.2, 7.6, "big"], [-136, 208, 10.6, 7.2, "big"], [-268, 284, 10.8, 7.2, "feather"],
    // Dense Tai Po Road roadside trees, Parade Ring perimeter & Grandstand flanks (03.jpg!)
    [206, 8, 10.8, 7.2, "big"], [220, -14, 11.2, 7.4, "feather"], [218, -36, 10.6, 7.0, "big"], [214, -56, 10.2, 6.8, "feather"],
    [186, -86, 10.4, 7.0, "big"], [156, -104, 10.8, 7.2, "big"], [126, -110, 10.2, 6.8, "feather"], [96, -112, 10.8, 7.2, "big"],
    [66, -112, 10.4, 7.0, "feather"], [36, -108, 11.0, 7.4, "big"], [12, -98, 10.6, 7.0, "big"], [-14, -92, 10.8, 7.2, "feather"],
    [-42, -90, 10.4, 7.0, "big"], [-72, -88, 11.2, 7.4, "big"], [-96, -88, 10.6, 7.0, "feather"], [-118, -88, 11.2, 7.6, "big"],
    [-142, -88, 10.4, 7.0, "feather"], [-166, -90, 10.8, 7.2, "big"], [-196, -90, 10.6, 7.0, "big"], [-222, -92, 11.0, 7.4, "feather"],
    [-252, -94, 10.8, 7.2, "big"], [-274, -84, 10.2, 6.8, "feather"],
  ];

  const dummy = new T.Object3D();
  // Soft organic multi-lobe dark subtropical canopy groves ONLY in distant "map" tier (F2/F11!)
  if (far) {
    const softClusterGeo = (() => {
      const lobes = [
        [0, 0.14, 0, 0.94, 0.64, 0.94],
        [0.50, -0.04, 0.26, 0.70, 0.52, 0.68],
        [-0.48, -0.06, 0.30, 0.68, 0.50, 0.66],
        [0.08, -0.04, -0.50, 0.72, 0.52, 0.70],
      ];
      const pos = [], nor = [], col = [], idx = [];
      const baseGeo = new T.IcosahedronGeometry(1.0, 0);
      const bp = baseGeo.attributes.position;
      const bn = baseGeo.attributes.normal;
      const cDark = new T.Color("#1f3e19"), cMid = new T.Color("#2e5623"), cTop = new T.Color("#456d2d");
      let off = 0;
      for (const [lx, ly, lz, sx, sy, sz] of lobes) {
        for (let i = 0; i < bp.count; i++) {
          const vx = bp.getX(i) * sx + lx;
          const vy = bp.getY(i) * sy + ly;
          const vz = bp.getZ(i) * sz + lz;
          pos.push(vx, vy, vz);
          nor.push(bn.getX(i), bn.getY(i), bn.getZ(i));
          const t = Math.max(0, Math.min(1, (vy + 0.65) / 1.4));
          const c = t < 0.5 ? cDark.clone().lerp(cMid, t * 2) : cMid.clone().lerp(cTop, (t - 0.5) * 2);
          col.push(c.r, c.g, c.b);
        }
        for (let i = 0; i < bp.count; i += 3) idx.push(off + i, off + i + 1, off + i + 2);
        off += bp.count;
      }
      const g = new T.BufferGeometry();
      g.setAttribute("position", new T.Float32BufferAttribute(pos, 3));
      g.setAttribute("normal", new T.Float32BufferAttribute(nor, 3));
      g.setAttribute("color", new T.Float32BufferAttribute(col, 3));
      g.setIndex(idx);
      g.computeVertexNormals();
      return g;
    })();
    const trunkInst = new T.InstancedMesh(unitCyl, matBark, treeSpecs.length);
    const crownInst = new T.InstancedMesh(softClusterGeo, matFoliageFar, treeSpecs.length);
    const tint = new T.Color();
    treeSpecs.forEach(([tx, tz, h, rad], i) => {
      const sx = 0.96 + rand() * 0.36, sy = 0.88 + rand() * 0.34, sz = 0.96 + rand() * 0.36;
      dummy.position.set(tx, h * 0.34, tz);
      dummy.scale.set(0.32, h * 0.68, 0.32);
      dummy.rotation.set(0, rand() * Math.PI * 2, 0);
      dummy.updateMatrix();
      trunkInst.setMatrixAt(i, dummy.matrix);

      dummy.position.set(tx, h * 0.78, tz);
      dummy.scale.set(rad * sx, rad * 0.76 * sy, rad * sz);
      dummy.rotation.set((rand() - 0.5) * 0.14, rand() * Math.PI * 2, (rand() - 0.5) * 0.14);
      dummy.updateMatrix();
      crownInst.setMatrixAt(i, dummy.matrix);
      tint.setHSL(0.27 + (rand() - 0.5) * 0.04, 0.36 + rand() * 0.12, 0.34 + rand() * 0.14);
      crownInst.setColorAt(i, tint);
    });
    trunkInst.instanceMatrix.needsUpdate = true;
    crownInst.instanceMatrix.needsUpdate = true;
    crownInst.instanceColor.needsUpdate = true;
    gPenfold.add(trunkInst, crownInst);
  }

  // -------------------------------------------------------------------------
  // 5. GRANDSTAND I (第一座看台, opened 1978, 224 m x 77 m, OSM way/775258668)
  //    X in [-38 .. +184], cleanly separated from Grandstand II by recessed stepped Link Atrium (06.jpg, 16.jpg!)
  // -------------------------------------------------------------------------
  const gs1 = new T.Group();
  gs1.name = "grandstand_1";
  gGrandstands.add(gs1);

  // Flush street-level concourse tarmac + matte teal-green trackside public apron
  const gs1Asphalt = addBox(gs1, 228, 0.08, 76, 73.0, 0.04, 2.0, matAsphalt);
  addBox(gs1, 204, 0.34, 26.5, 62.0, 0.17, 36.8, matApronTeal);
  // NE Winners' Plaza red-brick apron & manicured Winners' Circle lawn (LandsD Z19)
  addBox(gs1, 46, 0.36, 28.0, 184.0, 0.18, 35.5, matRedBrick);
  addBox(gs1, 28, 0.40, 13.0, 184.0, 0.20, 36.5, matInfieldLawn);

  // Lower stepped open-air concrete spectator terraces (far = 7 tiers; close = 12-tier bowl!)
  if (far) {
    for (let t = 0; t < 7; t++) {
      const tz = 10.0 + t * 2.25;
      const ty = 8.4 - t * 1.05;
      addBox(gs1, 220, 0.95, 2.45, 73.0, ty, tz, t % 2 === 0 ? matConcLight : matConcMid);
      addBox(gs1, 214, 0.36, 1.20, 73.0, ty + 0.62, tz + 0.15, matSeatTaupe);
    }
  } else {
    for (let t = 0; t < 12; t++) {
      const tz = 9.4 + t * 1.38;
      const ty = 8.8 - t * 0.66;
      addBox(gs1, 220, 0.72, 1.56, 73.0, ty, tz, t % 2 === 0 ? matConcLight : matConcMid);
    }
  }

  // Main structural core (articulated sky-reflective multi-pane rear/sides — NO blank white walls!)
  const gs1CoreMats = [matEndFacade, matEndFacade, matConcMid, matConcDark, matInteriorWall, matRearFacade];
  const gs1Core = new T.Mesh(new T.BoxGeometry(222, 28.0, 34.0), gs1CoreMats);
  gs1Core.position.set(73.0, 14.0, -13.0);
  gs1.add(gs1Core);

  // 4 unbroken cantilevered horizontal glass-fronted viewing decks facing SE (+Z) — ZERO protruding front pillars! (06.jpg, 16.jpg, F3!)
  const deckY = [10.4, 14.7, 19.0, 23.3];
  const deckZ = [12.4, 11.6, 10.8, 10.0];
  deckY.forEach((y, idx) => {
    const zFront = deckZ[idx];
    if (!far) {
      addBox(gs1, 218, 0.24, 5.6, 73.0, y + 3.42, zFront - 2.6, matInteriorCeil);
      addBox(gs1, 218, 3.20, 0.4, 73.0, y + 1.75, zFront - 5.2, matInteriorWall);
    }
    addBox(gs1, 218, 3.22, far ? 2.2 : 0.22, 73.0, y + 1.66, zFront - (far ? 1.5 : 0.95), idx < 2 ? matGlass : matDarkGlass);
    // Crisp continuous horizontal cantilevered balcony deck + light architectural grey soffit + parapet fascia
    addBox(gs1, 222, 0.88, 5.8, 73.0, y, zFront - 0.85, matConcLight);
    addBox(gs1, 221.6, 0.24, 5.4, 73.0, y - 0.50, zFront - 0.85, matCanopySoffit);
    addBox(gs1, 222.4, 0.34, 0.38, 73.0, y + 0.60, zFront + 2.02, matConcWhite);
  });

  // Recessed internal structural shear walls BEHIND the curtain glass (never blocking the continuous decks!)
  for (const px of [-32, 10, 52, 96, 138, 178]) {
    addBox(gs1, 2.0, 27.6, 4.2, px, 13.8, 4.4, matConcMid);
  }
  // Asymmetric recessed rooftop mechanical plant rooms (tucked cleanly back, NO uniform toy cubes!)
  addBox(gs1, 22.0, 3.6, 11.5, 22.0, 29.8, -19.5, matConcMid);
  addBox(gs1, 22.4, 1.2, 11.8, 22.0, 30.2, -19.5, matConcDark);
  addBox(gs1, 26.0, 4.0, 12.0, 118.0, 30.0, -19.0, matConcMid);
  addBox(gs1, 26.4, 1.3, 12.4, 118.0, 30.5, -19.0, matConcDark);

  // Grandstand I Sweeping Cantilevered Roof Canopy (y=30.8 m — distinctly higher than GS2, light-grey soffit! F3!)
  const gs1RoofGroup = new T.Group();
  gs1RoofGroup.position.set(73.0, 30.8, 4.5);
  gs1RoofGroup.rotation.x = -0.062;
  addBox(gs1RoofGroup, 225, 0.62, 29.0, 0, 0.34, 0, matCanopyRoof);
  addBox(gs1RoofGroup, 224, 0.34, 28.0, 0, -0.14, 0, matCanopySoffit);
  addBox(gs1RoofGroup, 225.6, 1.38, 0.88, 0, 0.42, 14.4, matConcWhite);
  for (let s = 0; s < 5; s++) {
    addBox(gs1RoofGroup, 32, 0.14, 10.5, -82 + s * 41, 0.74, 3.8, matSolar);
  }
  gs1.add(gs1RoofGroup);

  // Sleek Cantilevered Judges' Box & Photo-Finish Booth aligned dead-on with Winning Post Arch (X = 118.0 m)
  const gJudges = new T.Group();
  gJudges.position.set(118.0, 22.8, 14.4);
  addBox(gJudges, 11.4, 5.4, 5.8, 0, 0, 0, matConcDark);
  addBox(gJudges, 11.8, 2.7, 6.2, 0, 0.5, 0.25, matDarkGlass);
  addBox(gJudges, 12.2, 0.65, 6.8, 0, 2.95, 0.35, matConcLight);
  addBox(gJudges, 10.6, 0.85, 5.6, 0, -2.95, -0.2, matConcMid);
  gs1.add(gJudges);

  // Rear Parade-Ring-Facing 3-Tier Open-Air Spectator Balconies (bright warm-grey walls/ceilings & subtle HKJC plaque! 02.jpg, F16!)
  for (let lv = 0; lv < 3; lv++) {
    const by = 6.2 + lv * 4.3;
    const bz = -33.6 + lv * 0.55;
    addBox(gs1, 124, 0.74, 5.8, 97.0, by, bz, matConcLight);
    addBox(gs1, 123, 0.22, 5.4, 97.0, by - 0.40, bz, matInteriorCeil);
    addBox(gs1, 122, 3.3, 0.7, 97.0, by + 1.9, bz + 2.5, matPrBalcBack);
  }
  addBox(gs1, 124, 1.05, 5.2, 97.0, 19.2, -31.8, matConcLight);
  const prPlaqueMesh = new T.Mesh(new T.PlaneGeometry(26.0, 4.8), matPrPlaque);
  prPlaqueMesh.position.set(97.0, 22.4, -30.15);
  prPlaqueMesh.rotation.y = Math.PI;
  gs1.add(prPlaqueMesh);

  // Members Main Entrance Barrel-Vault Canopy (NE corner, OSM way/775258662)
  const gMemEnt = new T.Group();
  gMemEnt.position.set(192.0, 0, -56.0);
  addBox(gMemEnt, 32, 0.08, 28, 0, 0.04, 0, matAsphalt);
  const vaultGeo = new T.CylinderGeometry(8.5, 8.5, 34, 16, 1, false, 0, Math.PI);
  vaultGeo.rotateZ(Math.PI / 2);
  const vaultMesh = new T.Mesh(vaultGeo, matConcWhite);
  vaultMesh.scale.set(1, 0.32, 1);
  vaultMesh.position.set(0, 7.2, 0);
  gMemEnt.add(vaultMesh);
  for (let vx = -13; vx <= 13; vx += 6.5) {
    addBox(gMemEnt, 0.72, 7.4, 0.72, vx, 3.6, -7.2, matConcMid);
    addBox(gMemEnt, 0.72, 7.4, 0.72, vx, 3.6, +7.2, matConcMid);
  }
  gs1.add(gMemEnt);

  // -------------------------------------------------------------------------
  // 6. GRANDSTAND II (第二座看台, topped out 1985, 232 m x 110 m, OSM way/775258661)
  //    Clean architectural roof setback & height drop vs GS1 + wide sloped rear Betting Hall roof (01.jpg, 06.jpg, 16.jpg!)
  // -------------------------------------------------------------------------
  const gs2 = new T.Group();
  gs2.name = "grandstand_2";
  gs2.position.set(-48.0, 0, 0.0);
  gs2.rotation.y = STRAIGHT_ROT;
  gGrandstands.add(gs2);

  // Recessed Stepped Architectural Link Atrium between Grandstand I & II (06.jpg center, 16.jpg left! F3!)
  addBox(gs2, 22.0, 26.2, 34.0, -2.0, 13.1, -17.0, matConcLight);
  addBox(gs2, 18.0, 19.6, 1.4, -2.0, 13.2, 0.6, matGlass);
  for (const ly of [10.4, 15.2, 20.0, 25.0]) {
    addBox(gs2, 22.8, 0.85, 4.2, -2.0, ly, 1.8, matConcWhite);
  }

  // Smooth matte teal-green trackside public apron & flush street-level concourse tarmac
  addBox(gs2, 242, 0.34, 28.0, -124.0, 0.17, 37.8, matApronTeal);
  const gs2Asphalt = addBox(gs2, 248, 0.08, 92.0, -124.0, 0.04, -18.0, matAsphalt);

  // Lower stepped concrete public seating terraces
  if (far) {
    for (let t = 0; t < 7; t++) {
      const tz = 11.2 + t * 2.25;
      const ty = 8.4 - t * 1.05;
      addBox(gs2, 228, 0.95, 2.45, -128.0, ty, tz, t % 2 === 0 ? matConcLight : matConcMid);
      addBox(gs2, 222, 0.36, 1.20, -128.0, ty + 0.62, tz + 0.15, matSeatBlue);
    }
  } else {
    for (let t = 0; t < 12; t++) {
      const tz = 10.6 + t * 1.38;
      const ty = 8.8 - t * 0.66;
      addBox(gs2, 228, 0.72, 1.56, -128.0, ty, tz, t % 2 === 0 ? matConcLight : matConcMid);
    }
  }

  // Grandstand II main 7-storey core (articulated sky-reflective ribbon glazing on rear & ends!)
  const gs2CoreMats = [matEndFacade, matEndFacade, matConcMid, matConcDark, matInteriorWall, matRearFacade];
  const gs2Core = new T.Mesh(new T.BoxGeometry(232, 25.4, 34.0), gs2CoreMats);
  gs2Core.position.set(-128.0, 12.7, -12.0);
  gs2.add(gs2Core);

  // 4 unbroken horizontal cantilevered glass decks on GS2 — ZERO protruding front white columns! (06.jpg, 16.jpg, F3!)
  const deckY2 = [10.0, 14.0, 18.0, 22.0];
  deckY2.forEach((y, idx) => {
    const zFront = deckZ[idx] + 1.0;
    if (!far) {
      addBox(gs2, 228, 0.24, 5.6, -128.0, y + 3.16, zFront - 2.6, matInteriorCeil);
      addBox(gs2, 228, 2.98, 0.4, -128.0, y + 1.62, zFront - 5.2, matInteriorWall);
    }
    addBox(gs2, 228, 2.96, far ? 2.2 : 0.22, -128.0, y + 1.56, zFront - (far ? 1.5 : 0.95), idx < 2 ? matGlass : matDarkGlass);
    addBox(gs2, 232, 0.86, 5.8, -128.0, y, zFront - 0.85, matConcLight);
    addBox(gs2, 231.6, 0.24, 5.4, -128.0, y - 0.48, zFront - 0.85, matCanopySoffit);
    addBox(gs2, 232.4, 0.34, 0.38, -128.0, y + 0.58, zFront + 2.02, matConcWhite);
  });

  // Recessed internal structural columns behind glass (NO front pillars obstructing horizontal sweep!)
  for (let i = 0; i < 6; i++) {
    addBox(gs2, 2.0, 25.0, 4.2, -234 + i * 42, 12.5, 5.0, matConcMid);
  }

  // Grandstand II Sweeping Cantilevered Roof Canopy (y=28.4 m — clear 2.4 m step-down & separation from GS1! F3!)
  const gs2RoofGroup = new T.Group();
  gs2RoofGroup.position.set(-128.0, 28.4, 5.5);
  gs2RoofGroup.rotation.x = -0.062;
  addBox(gs2RoofGroup, 236, 0.62, 29.0, 0, 0.34, 0, matCanopyRoof);
  addBox(gs2RoofGroup, 235, 0.34, 28.0, 0, -0.14, 0, matCanopySoffit);
  addBox(gs2RoofGroup, 236.6, 1.38, 0.88, 0, 0.42, 14.4, matConcWhite);
  for (let s = 0; s < 5; s++) {
    addBox(gs2RoofGroup, 33, 0.14, 10.5, -84 + s * 42, 0.74, 3.8, matSolar);
  }
  gs2.add(gs2RoofGroup);

  // Public Concourse / Betting Hall behind GS2 with WIDE gently-pitched pale-silver standing-seam metal roof (01.jpg, F3!)
  const hallMats = [matEndFacade, matEndFacade, matConcourseRoof, matConcDark, matRearFacade, matRearFacade];
  const hallCore = new T.Mesh(new T.BoxGeometry(224, 20.2, 42.0), hallMats);
  hallCore.position.set(-128.0, 10.1, -50.0);
  gs2.add(hallCore);
  const concourseRoof = new T.Mesh(new T.BoxGeometry(228, 0.95, 48.0), matConcourseRoof);
  concourseRoof.position.set(-128.0, 22.0, -51.0);
  concourseRoof.rotation.x = 0.088; // wide visible silver sloped metal roof matching 01.jpg!
  gs2.add(concourseRoof);

  // FULL-LENGTH Iconic NW White Circular-Porthole Concourse Gallery + Open 3-Level Illuminated Carpark (03.jpg, F7!)
  // Cleanly flush with hallCore (-240..-12, length 228 m — ZERO jutting 268° dark block!)
  addBox(gs2, 226, 7.6, 1.2, -126.0, 3.8, -71.5, matInteriorWall); // recessed open carpark rear wall
  addBox(gs2, 226, 0.42, 11.2, -126.0, 2.55, -77.0, matConcLight); // Carpark Level 1 deck
  addBox(gs2, 226, 0.42, 11.2, -126.0, 5.10, -77.0, matConcLight); // Carpark Level 2 deck
  addBox(gs2, 226, 0.14, 10.6, -126.0, 2.30, -77.0, matInteriorCeil);
  addBox(gs2, 226, 0.14, 10.6, -126.0, 4.85, -77.0, matInteriorCeil);
  addBox(gs2, 226, 0.14, 10.6, -126.0, 7.38, -77.0, matInteriorCeil);
  for (const py of [1.05, 3.35, 5.90]) addBox(gs2, 226, 0.65, 0.30, -126.0, py, -82.4, matConcMid);
  for (let cx = -236; cx <= -16; cx += 13.75) {
    addBox(gs2, 1.05, 7.8, 1.05, cx, 3.9, -82.0, matConcLight);
  }
  const portholeBand = new T.Mesh(new T.BoxGeometry(228, 5.4, 11.4), [
    matConcLight, matConcLight, matConcMid, matCanopySoffit, matConcLight, matPortholeWall,
  ]);
  portholeBand.position.set(-126.0, 10.3, -77.2);
  gs2.add(portholeBand);
  // Wide sloped corrugated silver-grey canopy over open concourse gallery (full 232 m span, 03.jpg!)
  const nwCanopy = new T.Mesh(new T.BoxGeometry(232, 0.72, 16.5), matCanopyRoof);
  nwCanopy.position.set(-126.0, 17.0, -76.5);
  nwCanopy.rotation.x = 0.16;
  gs2.add(nwCanopy);
  for (let cx = -236; cx <= -16; cx += 13.75) {
    addBox(gs2, 0.56, 4.4, 0.56, cx, 15.0, -82.2, matConcDark);
  }

  // Enclosed White MTR Racecourse Station Pedestrian Footbridge spanning NW across Tai Po Road (01.jpg, F7!)
  addBox(gs2, 9.4, 4.4, 68.0, -184.0, 10.6, -114.0, matConcWhite);
  addBox(gs2, 9.7, 2.0, 66.0, -184.0, 10.7, -114.0, matGlass);
  addBox(gs2, 10.0, 0.55, 68.4, -184.0, 13.0, -114.0, matCanopyRoof);
  addBox(gs2, 1.8, 8.8, 1.8, -184.0, 4.4, -112.0, matConcMid);
  addBox(gs2, 1.8, 8.8, 1.8, -184.0, 4.4, -142.0, matConcMid);

  // Low 2-Storey Recessed Link Terrace between GS2 Porthole Gallery & Parade Ring (replaces invented 5-storey box! 03.jpg, F7!)
  const lowLink = new T.Mesh(new T.BoxGeometry(34.0, 8.6, 26.0), [
    matEndFacade, matEndFacade, matConcMid, matConcDark, matEndFacade, matEndFacade,
  ]);
  lowLink.position.set(-4.0, 4.3, -58.0);
  gGrandstands.add(lowLink);
  addBox(gGrandstands, 35.0, 0.9, 27.0, -4.0, 8.9, -58.0, matConcLight);

  // Continuous Tai Po Road Sidewalk & Landscaped Plinth grounding ALL 6 Parade Ring Pylon Bases (map-close, 03.jpg, F21!)
  addBox(gGrandstands, 460, 0.14, 44.0, -32.0, 0.05, -104.0, matPromWalk);
  addBox(gGrandstands, 462, 0.22, 1.2, -32.0, 0.11, -125.6, matConcLight);

  // -------------------------------------------------------------------------
  // 7. COVERED PARADE RING (馬匹亮相圈, 2004, OSM ways 775258669 / 775262795 / 775262798)
  //    Center: X = 97.2 m, Z = -66.2 m (directly behind Grandstand I)
  // -------------------------------------------------------------------------
  const PR_X = 97.2, PR_Z = -66.2;
  const gParadeBase = new T.Group();
  gParadeBase.position.set(PR_X, 0, PR_Z);
  gParade.add(gParadeBase);

  function makeStadiumShape(halfStraight, radius) {
    const sh = new T.Shape();
    sh.absarc(+halfStraight, 0, radius, -Math.PI / 2, Math.PI / 2, false);
    sh.absarc(-halfStraight, 0, radius, Math.PI / 2, Math.PI * 1.5, false);
    sh.closePath();
    return sh;
  }

  // Flush paved Parade Ring concourse deck extending NW to cover pylon pedestals seamlessly (F21!)
  const prDeck = addBox(gParadeBase, 140, 0.16, 118, 0, 0.08, -10.0, matAsphalt);

  // Iconic terracotta-red rubberized horse-walking ring surrounding the emerald paddock lawn
  const walkRingGeo = new T.ShapeGeometry(makeStadiumShape(18.5, 16.5), 28);
  walkRingGeo.rotateX(-Math.PI / 2);
  const walkRing = new T.Mesh(walkRingGeo, matWalkRed);
  walkRing.position.set(1.2, 0.20, 4.4);
  gParadeBase.add(walkRing);

  // Smooth uniform deep emerald Parade Ring paddock lawn (ZERO checkerboard stripes! 02.jpg, 05.jpg, F11!)
  const paddockGeo = new T.ShapeGeometry(makeStadiumShape(17.5, 11.2), 28);
  paddockGeo.rotateX(-Math.PI / 2);
  const pUV = paddockGeo.attributes.uv;
  for (let i = 0; i < pUV.count; i++) pUV.setXY(i, pUV.getX(i) * 0.06, pUV.getY(i) * 0.06);
  const paddockLawn = new T.Mesh(paddockGeo, matParadeLawn);
  paddockLawn.position.set(1.2, 0.24, 4.4);
  gParadeBase.add(paddockLawn);

  // Giant circular navy-blue & gold HKJC Emblem inlaid at dead center of the Parade Ring grass
  const prMedallion = new T.Mesh(new T.CircleGeometry(5.4, 32), matHkjcMedallion);
  prMedallion.rotation.x = -Math.PI / 2;
  prMedallion.position.set(1.2, 0.28, 4.4);
  gParadeBase.add(prMedallion);

  // NW Saddling Stalls Arcade: deeply recessed back wall + continuous 2F sky-reflective glazed observation gallery (05.jpg, F13/F15/F16!)
  addBox(gParadeBase, 92, 5.0, 3.2, 0, 2.5, -24.4, matConcLight);       // weathered concrete outer rear wall of stalls
  addBox(gParadeBase, 94, 0.72, 10.6, 0, 5.15, -21.2, matConcLight);    // 2F observation gallery floor slab
  addBox(gParadeBase, 94, 0.65, 10.6, 0, 9.75, -21.2, matConcLight);    // 2F observation gallery roof slab
  addBox(gParadeBase, 92, 0.24, 8.8, 0, 9.25, -21.2, matInteriorCeil);  // warm lit 2F gallery ceiling
  addBox(gParadeBase, 92, 4.1, 1.0, 0, 7.45, -25.2, matPrBalcBack);     // 2F gallery rear wall
  addBox(gParadeBase, 91, 3.85, far ? 1.2 : 0.22, 0, 7.45, -16.6, matParadeGlass); // continuous sky-reflective 2F glass gallery
  if (far) addBox(gParadeBase, 92, 4.9, 6.2, 0, 2.45, -20.2, matSaddleStone);
  // Parade Ring Digital LED Tote Screen (UNIQUE 3-section paddock tote texture! 05.jpg, F8!)
  addBox(gParadeBase, 26.8, 6.2, 2.4, 0, 8.4, -15.6, matConcMid);
  const prTote = new T.Mesh(new T.PlaneGeometry(24.4, 5.0), matParadeScreen);
  prTote.position.set(0, 8.4, -14.35);
  gParadeBase.add(prTote);

  // Curved / horseshoe concrete Parade Ring spectator tiers (far simplified; close adds smooth curved seats & handrails!)
  for (let s = 0; s < 5; s++) {
    addBox(gParadeBase, 84, 0.70, 1.9, 1.2, 0.58 + s * 0.70, 23.4 + s * 1.85, matConcLight);
    if (far) addBox(gParadeBase, 80, 0.34, 1.1, 1.2, 1.02 + s * 0.70, 23.4 + s * 1.85, matSeatBlue);
  }
  for (let s = 0; s < 4; s++) {
    addBox(gParadeBase, 2.2, 0.70, 32, -38.5 - s * 2.1, 0.55 + s * 0.70, 4.4, matConcLight);
    if (far) addBox(gParadeBase, 1.2, 0.34, 30, -38.5 - s * 2.1, 0.98 + s * 0.70, 4.4, matSeatBlue);
  }

  // Distant ("map") sleek low-slung airfoil Parade Ring 5-bay roof & soaring leaning pylons ONLY when far === true! (F4!)
  if (far) {
    for (let b = 0; b < 5; b++) {
      const bx = -48.8 + b * 24.4;
      const shell = new T.Mesh(new T.CylinderGeometry(11.6, 11.6, 94, 10, 1, false, 0, Math.PI), matMembrane);
      shell.scale.set(1.0, 1.0, 0.16);
      shell.rotation.set(Math.PI / 2 - 0.14, 0, Math.PI / 2);
      shell.position.set(bx, 18.8, 0);
      gParadeBase.add(shell);
    }
    for (let p = 0; p < 6; p++) {
      const px = -61.0 + p * 24.4;
      const pylon = new T.Mesh(unitCyl, matCanopySteel);
      pylon.scale.set(0.76, 48.0, 0.76);
      pylon.position.set(px, 22.8, -53.2);
      pylon.rotation.x = -0.36;
      gParadeBase.add(pylon);
    }
  }

  // -------------------------------------------------------------------------
  // 8. WINNING POST ARCH & GROUNDED DIAMOND VISION INFIELD TOTE SCOREBOARDS (F1, F8!)
  // -------------------------------------------------------------------------
  const gDiamond = new T.Group();
  gDiamond.position.set(77.0, 0, 126.5);
  gDiamond.rotation.y = STRAIGHT_ROT;
  gScoreboards.add(gDiamond);

  if (far) {
    addBox(gDiamond, 74.0, 10.2, 3.2, 0, 6.3, 0, matConcWhite);
    addBox(gDiamond, 72.0, 1.4, 3.0, 0, 0.7, 0, matConcMid);
  }
  const dvScreen = new T.Mesh(new T.PlaneGeometry(61.0, 7.8), matToteScreen);
  dvScreen.position.set(0, 6.30, -1.24);
  dvScreen.rotation.y = Math.PI;
  gDiamond.add(dvScreen);
  for (const sx of [-33.9, +33.9]) {
    const med = new T.Mesh(new T.CircleGeometry(1.92, 24), matHkjcMedallion);
    med.position.set(sx, 6.45, -1.78);
    med.rotation.y = Math.PI;
    gDiamond.add(med);
  }

  // Secondary SW Infield Tote Scoreboard — solidly grounded plinth, FULL-HEIGHT rear ribs down to y=0, UNIQUE screen texture! (F1, F8!)
  const gSecBoard = new T.Group();
  gSecBoard.position.set(-72.0, 0, 134.5);
  gSecBoard.rotation.y = STRAIGHT_ROT;
  addBox(gSecBoard, 48.0, 8.8, 2.8, 0, 5.7, 0, matConcWhite);
  addBox(gSecBoard, 48.4, 0.55, 3.2, 0, 10.25, 0, matConcLight);
  // Continuous grounded base plinth + rear equipment room (ZERO floating stilts!)
  addBox(gSecBoard, 47.6, 1.45, 3.1, 0, 0.725, 0.15, matConcMid);
  addBox(gSecBoard, 36.0, 2.6, 2.2, 0, 1.3, 2.0, matConcMid);
  addBox(gSecBoard, 46.0, 0.24, 1.0, 0, 3.4, 1.85, matSteelGrey);
  addBox(gSecBoard, 46.0, 0.24, 1.0, 0, 7.0, 1.85, matSteelGrey);
  // All 7 rear vertical steel ribs extend ALL THE WAY DOWN to y=0.0! (F1!)
  for (let i = 0; i < 7; i++) addBox(gSecBoard, 0.36, 9.8, 0.68, -21 + i * 7, 4.9, 1.65, matConcMid);
  const secScreen = new T.Mesh(new T.PlaneGeometry(43.5, 6.8), matSecScreen);
  secScreen.position.set(0, 5.8, -1.46);
  secScreen.rotation.y = Math.PI;
  gSecBoard.add(secScreen);
  gScoreboards.add(gSecBoard);

  // Winning Post Arch position along inner turf rail (world X=118.0, Z=84.5, dead-aligned with Judges' Box!)
  const gWinPost = new T.Group();
  gWinPost.position.set(118.0, 0, 84.5);
  gWinPost.rotation.y = STRAIGHT_ROT;
  gScoreboards.add(gWinPost);
  if (far) {
    const farArch = new T.Mesh(new T.TorusGeometry(5.1, 0.55, 6, 16, Math.PI), matYellowArch);
    farArch.position.set(0, 1.9, 0);
    gWinPost.add(farArch);
    addBox(gWinPost, 0.4, 6.6, 0.4, 0, 3.3, 0, matYellowArch);
  }

  // -------------------------------------------------------------------------
  // 9. PERIMETER FLOODLIGHT MASTS (28 tapered masts + dark-green pedestals + mid platforms at y=17.8 m -> terrain 0/0! F19!)
  // -------------------------------------------------------------------------
  const floodCoords = [
    [-290, 148], [-210, 143], [-130, 138], [-25, 132], [128, 126], [195, 148],
    [244, 200], [244, 264], [195, 318], [110, 342], [20, 344], [-75, 346],
    [-175, 348], [-275, 348], [-350, 310], [-370, 240], [-348, 178],
    [295, 105], [344, 225], [295, 355], [160, 412], [35, 415], [-95, 418],
    [-225, 421], [-355, 422], [-485, 355], [-508, 245], [-468, 135],
  ];
  const texFloodRack = hk.canvas(256, 128, (c, w, h) => {
    c.clearRect(0, 0, w, h);
    c.fillStyle = "#9aa6ac";
    for (const ry of [18, 56, 94]) c.fillRect(6, ry, w - 12, 8);
    for (const rx of [20, 122, 224]) c.fillRect(rx, 8, 10, h - 16);
    for (let row = 0; row < 3; row++) {
      for (let col = 0; col < 6; col++) {
        const lx = 18 + col * 38, ly = 10 + row * 38;
        c.fillStyle = "#525c62"; c.fillRect(lx, ly, 26, 22);
        c.fillStyle = "#e6eef4"; c.fillRect(lx + 3, ly + 3, 20, 15);
      }
    }
  });
  const floodRackGeo = new T.PlaneGeometry(5.2, 2.7);
  const floodLampGeo = new T.PlaneGeometry(5.4, 3.0);
  const matFloodRack = new T.MeshStandardMaterial({
    map: texFloodRack, alphaTest: 0.4, roughness: 0.42, metalness: 0.45, side: T.DoubleSide,
  });
  const matFloodFace = new T.MeshBasicMaterial({ color: "#ffffff", toneMapped: false, side: T.DoubleSide });
  const poleInst = new T.InstancedMesh(openCyl, matConcWhite, floodCoords.length);
  const basePedInst = new T.InstancedMesh(unitCyl, matPatrolGreen, floodCoords.length);
  const midPlatInst = new T.InstancedMesh(unitBox, matSteelGrey, floodCoords.length);
  const headInst = new T.InstancedMesh(floodRackGeo, matFloodRack, floodCoords.length);
  const nightLampInst = new T.InstancedMesh(floodLampGeo, matFloodFace, floodCoords.length);
  floodCoords.forEach(([fx, fz], i) => {
    const poleH = 34.0;
    const yaw = Math.atan2(-30 - fx, 220 - fz);
    dummy.position.set(fx, poleH / 2, fz);
    dummy.scale.set(0.48, poleH, 0.48);
    dummy.rotation.set(0, 0, 0);
    dummy.updateMatrix();
    poleInst.setMatrixAt(i, dummy.matrix);

    // Dark-green ground equipment pedestal (10.jpg, 13.jpg)
    dummy.position.set(fx, 1.15, fz);
    dummy.scale.set(0.78, 2.3, 0.78);
    dummy.updateMatrix();
    basePedInst.setMatrixAt(i, dummy.matrix);

    // Mid-mast maintenance platform strictly at y = 17.8 m (< 20 m -> terrain stays 0/0! 13.jpg)
    dummy.position.set(fx, 17.8, fz);
    dummy.scale.set(2.3, 0.34, 1.5);
    dummy.rotation.set(0, yaw, 0);
    dummy.updateMatrix();
    midPlatInst.setMatrixAt(i, dummy.matrix);

    // Pitched 44 deg toward track (normal.y = sin(44 deg) = 0.69 < cos(32 deg) = 0.848 -> terrain 0/0!)
    dummy.position.set(fx, poleH + 0.6, fz);
    dummy.scale.set(1, 1, 1);
    dummy.rotation.order = "YXZ";
    dummy.rotation.set(0.76, yaw, 0);
    dummy.updateMatrix();
    headInst.setMatrixAt(i, dummy.matrix);

    dummy.position.set(fx + Math.sin(yaw) * 0.22, poleH + 0.48, fz + Math.cos(yaw) * 0.22);
    dummy.updateMatrix();
    nightLampInst.setMatrixAt(i, dummy.matrix);
    dummy.rotation.order = "XYZ";
  });
  [poleInst, basePedInst, midPlatInst, headInst, nightLampInst].forEach((im) => { im.instanceMatrix.needsUpdate = true; });
  gFloods.add(poleInst, basePedInst, midPlatInst, headInst);
  gNight.add(nightLampInst);

  // Warm interior glow bands for BOTH Grandstands I & II & Parade Ring in night racing view
  const gNightGs2 = new T.Group();
  gNightGs2.position.set(-48.0, 0, 0.0);
  gNightGs2.rotation.y = STRAIGHT_ROT;
  gNight.add(gNightGs2);
  for (let i = 0; i < 4; i++) {
    addBox(gNight, 214, 2.2, 0.4, 73.0, deckY[i] + 1.65, deckZ[i] - 1.5, matGlowWarm);
    addBox(gNightGs2, 224, 2.1, 0.4, -128.0, deckY2[i] + 1.55, deckZ[i] - 0.5, matGlowWarm);
  }
  addBox(gNight, 118, 1.8, 0.4, 97.0, 12.2, -31.8, matGlowWarm);
  addBox(gNight, 118, 1.8, 0.4, 97.0, 16.5, -31.2, matGlowWarm);

  // -------------------------------------------------------------------------
  // 10. CLOSE-UP & VIEWER HYBRID ENHANCEMENTS (All 6 Blender Meshes + HK_PROPS.garden/roadside/street)
  // -------------------------------------------------------------------------
  let closeHooks = null;
  if (!far && typeof window.buildShatinRacecourseClose === "function") {
    closeHooks = window.buildShatinRacecourseClose({
      T, root, hk, far, atlas, rand, STRAIGHT_ROT, PR_X, PR_Z, detail,
      turfLoop, awtLoop, treeSpecs, pathMeshes, prDeck,
      screens: { dvScreen, secScreen, prTote },
      asphaltMeshes: [gs1Asphalt, gs2Asphalt],
      arenas: ARENAS,
      groups: { gGrandstands, gs1, gs2, gParade, gParadeBase, gScoreboards, gDiamond, gWinPost, gTracks, gChute, gPenfold, gNight },
      mats: {
        matConcWhite, matConcLight, matConcMid, matConcDark, matSaddleStone, matStableBrick, matStoneBank, matCanopyRoof,
        matCanopySoffit, matCanopySteel, matConcourseRoof, matMembrane, matGlass, matDarkGlass, matParadeGlass,
        matInteriorCeil, matInteriorWall, matPrBalcBack, matPromWalk, matAWT, matRailWhite, matSteelGrey, matPatrolGreen,
        matYellowArch, matHkjcNavy, matHkjcMedallion, matHkjcBanner, matToteScreen,
        matSeatBlue, matSeatTaupe, matSeatYellow, matGazeboTile, matGazeboRed, matHedge, matBark, matGlowWarm, matGlowFlood,
      },
      helpers: { addBox, unitBox, unitCyl, paintHkjcEmblem },
    });
  }

  // -------------------------------------------------------------------------
  // 11. DEDICATED VIEWER CAMERAS & NIGHT RACING SWITCH
  // -------------------------------------------------------------------------
  const cam = (x, y, z, theta, rest) => ({
    target: [+(OX - x).toFixed(2), y, +(OZ - z).toFixed(2)],
    theta: +((((theta + Math.PI) % (Math.PI * 2)) + Math.PI * 3) % (Math.PI * 2) - Math.PI).toFixed(3),
    ...rest,
  });
  const views = {
    orbit: cam(-45, 14, 120, 0.42, {
      phi: 1.04,
      span: 330,
      frameWidth: 850,
      note: "沙田馬場 1:1 實距全景：第一及二座看台、馬匹亮相圈五跨斜拉天幕、雙跑道與彭福公園",
    }),
    grandstands: cam(-22, 15, 8, 0.34, {
      phi: 1.38,
      distance: 190,
      fieldOfView: 48,
      note: "第一及二座看台跑道立面：深青綠公眾平台、階梯藍黃座位、四層玻璃廂房與懸挑鋼桁架天幕",
    }),
    // SW -> NE view inside Parade Ring (Saddling Stalls LEFT, GS1 Balconies RIGHT, NE 2F Glass Pavilion CENTER — exact 02.jpg/05.jpg!)
    parade: cam(104, 10.5, -63, -1.52, {
      phi: 1.43,
      distance: 66,
      fieldOfView: 60,
      note: "馬匹亮相圈（2004，西南望東北）：五跨飛翼形 PTFE 透光天幕、立體鋼桁架、裝鞍格磚柱與東北觀景樓",
    }),
    finish: cam(96, 6.5, 108, 2.74, {
      phi: 1.46,
      distance: 78,
      fieldOfView: 50,
      note: "終點柱黃色拱門、裁判箱與七十米彩色大螢幕（Diamond Vision）實景軸線",
    }),
    penfold: cam(-56, 9, 224, 0.46, {
      phi: 1.33,
      distance: 168,
      fieldOfView: 50,
      note: "跑道內圈彭福公園：石岸波光雙湖、濃密熱帶林蔭、奧運五環雕塑、單層黃瓦雙涼亭與看台遠景",
    }),
    // Lower closer Tai Po Rd street angle showing full porthole gallery, open carpark, stair towers & low-slung airfoil canopy (03.jpg!)
    pylons: cam(-18, 12, -74, 3.74, {
      phi: 1.44,
      distance: 148,
      fieldOfView: 54,
      note: "大埔公路北側立面：六支斜拉雙塔柱、飛翼形天幕、第二座看台全段圓窗走廊與多層開放停車場",
    }),
    roofs: cam(-55, 10, 125, 0.0, {
      phi: 0.14,
      span: 520,
      frameWidth: 940,
      note: "正上方鳥瞰對照地政總署 Z17／Z19 數碼正射影像",
    }),
    night: cam(62, 14, 34, 0.48, {
      phi: 1.33,
      distance: 188,
      fieldOfView: 50,
      exposure: 0.86,
      lightScale: [0.34, 0.36, 0.44],
      note: "沙田夜賽燈景：高杆泛光燈陣、彩色大螢幕、亮燈玻璃廂房與馬匹亮相圈透光天幕",
    }),
  };

  root.userData.detailViews = views;
  root.userData.setPreviewView = (id) => {
    const night = id === "night";
    gNight.visible = night;
    hk.strength.value = night ? 0.18 : 1.0;
    matToteScreen.emissiveIntensity = night ? 1.15 : 0.44;
    matSecScreen.emissiveIntensity = night ? 1.10 : 0.42;
    matParadeScreen.emissiveIntensity = night ? 1.15 : 0.46;
    matMembrane.emissiveIntensity = night ? 0.50 : 0.16;
    matFloodRack.emissive?.set(night ? "#d8ecff" : "#000000");
    matFloodRack.emissiveIntensity = night ? 1.6 : 0.0;
    closeHooks?.setNight?.(night);
  };

  hk.finish();
  return root;
};
