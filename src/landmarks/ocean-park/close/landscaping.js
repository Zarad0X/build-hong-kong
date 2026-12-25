/* Ocean Park Hong Kong · Close-Tier Subtropical Landscaping & Roadside Context (mapExterior + viewer)
 * Replaces every flat sphere tree with authentic Hong Kong subtropical landscaping using HK_PROPS.garden,
 * HK_PROPS.topiary, and HK_PROPS.roadside (verified against 2023-2025 dated photographs):
 *   - Lush clipped shrub beds filling curved Entrance Forecourt turquoise planters (14.jpg, 16.jpg)
 *   - Living-plant vertical garden turnstile pillars draped in ferns & foliage (03.jpg, 05.jpg)
 *   - Varied broadleaf & feathery shade trees framing Plaza, Waterfront Arcades, Lagoon & Grand Aquarium (08.jpg, 09.jpg)
 *   - Iconic foreground umbrella-leaf tree & shrubbery beside Cable Car Waterfront Station & Carousel (10.jpg, 24.jpg)
 *   - Feathered North approach asphalt road, tubular guardrails, street lamps, tactile paving & drains
 *   - Viewer-only Nam Long Shan (Brick Hill) hillside forest framing the Seahorse emblem
 */
window.buildOceanParkLandscaping = function buildOceanParkLandscaping(ctx) {
  const { T, hk, P, detail, isViewer, groups, helpers, geom } = ctx;
  const { gPodium, gHillCable } = groups;
  const { sx, hillHeight } = helpers;
  const { Y_PLAZA, Y_WF, PLAZA_X, PLAZA_Z, CC_AZ } = geom;
  const PI = Math.PI;
  const V = (x, y, z) => new T.Vector3(x, y, z);

  // =========================================================================
  // 1. AUTHENTIC SUBTROPICAL TREES, PALM-LIKE FERNS & SHRUB BEDS (HK_PROPS.garden)
  // =========================================================================
  const g = P.garden({ group: gHillCable, seed: "ocean-park-waterfront" });
  const r = g.near("beds");

  // Helper: fill an elliptical curved planter bed with lush clipped lime/emerald shrubs + accent flower clumps (14.jpg, 16.jpg)
  function fillPlanterBed(cx, cz, rx, rz, ry, yTop, step = 0.72) {
    for (let lx = -rx * 0.88; lx <= rx * 0.88; lx += step) {
      for (let lz = -rz * 0.84; lz <= rz * 0.84; lz += step) {
        const u = lx / (rx * 0.90), v = lz / (rz * 0.86);
        const d2 = u * u + v * v;
        if (d2 > 1.0) continue;
        const wx = cx + lx * Math.cos(ry) - lz * Math.sin(ry) + (r() - 0.5) * 0.25;
        const wz = cz + lx * Math.sin(ry) + lz * Math.cos(ry) + (r() - 0.5) * 0.25;
        const dome = 0.58 * Math.sqrt(Math.max(0.08, 1.0 - d2 * 0.75));
        const n = V(u * 0.4, 0.92, v * 0.4).normalize();
        g.clip(V(wx, yTop + dome, wz), n, 0.68 + r() * 0.26, 0.78 + 0.30 * dome, r, 0.45 + r() * 0.45);
        if (d2 > 0.45) {
          // Dense leafy skirt along outer edge of planter curb
          g.clip(V(wx, yTop + dome * 0.45, wz), V(u, 0.35, v).normalize(), 0.58 + r() * 0.2, 0.68, r, 0.25);
        }
      }
    }
    // Scattered grassy & flowering border clumps tucked along rim
    for (let k = 0; k < 6; k++) {
      const a = (k / 6) * PI * 2 + r() * 0.4;
      const lx = Math.cos(a) * rx * 0.68, lz = Math.sin(a) * rz * 0.68;
      const wx = cx + lx * Math.cos(ry) - lz * Math.sin(ry);
      const wz = cz + lx * Math.sin(ry) + lz * Math.cos(ry);
      g.clump(wx, yTop + 0.12, wz, k % 2 ? "grass" : "white", 0.55, { count: 2, seed: k });
    }
  }

  // A. Fill the three curved turquoise Entrance Forecourt planter beds densely (14.jpg, 16.jpg)
  const fx = PLAZA_X, fz = PLAZA_Z - 2.0;
  fillPlanterBed(fx - 11.4, fz - 1.2, 4.4, 2.5,  0.34, Y_PLAZA + 0.66, 0.42);
  fillPlanterBed(fx - 17.8, fz + 7.2, 4.0, 2.1, -0.46, Y_PLAZA + 0.66, 0.42);
  fillPlanterBed(fx + 12.2, fz - 0.8, 4.2, 2.3, -0.32, Y_PLAZA + 0.66, 0.42);
  // Subtle deep-shadow interior foliage core tucked safely BELOW the HK_PROPS.garden clipped shrubs
  const mHedgeCore = new T.MeshStandardMaterial({ color: 0x1c3818, roughness: 0.96 });
  hk.weathered(mHedgeCore, 0.3, 1.2);
  for (const [bx, bz, rx, rz, ry] of [
    [fx - 11.4, fz - 1.2, 3.6, 1.85,  0.34],
    [fx - 17.8, fz + 7.2, 3.2, 1.45, -0.46],
    [fx + 12.2, fz - 0.8, 3.4, 1.65, -0.32],
  ]) {
    const core = new T.Mesh(new T.SphereGeometry(1, 12, 7, 0, PI * 2, 0, PI * 0.50), mHedgeCore);
    core.scale.set(rx, 0.34, rz);
    core.position.set(bx, Y_PLAZA + 0.64, bz);
    core.rotation.y = ry;
    gHillCable.add(core);
  }

  // B. Two Thick Lush Living-Plant Vertical Garden Pillars Draped in Ferns & Purple Orchids (03.jpg, 05.jpg! F17)
  // Diameter ~1.5-1.6m dense cylinder of foliage wrapping the turnstile columns from base to glass canopy!
  for (const gx of [sx(71.8), sx(84.4)]) {
    for (let level = 0; level < 8; level++) {
      const py = Y_PLAZA + 0.55 + level * 0.64;
      for (let k = 0; k < 10; k++) {
        const a = (k / 10) * PI * 2 + level * 0.34;
        const out = V(Math.cos(a), 0.16, Math.sin(a)).normalize();
        const pt = V(gx + Math.cos(a) * 0.90, py, 94.8 + Math.sin(a) * 0.90);
        g.clip(pt, out, 0.84 + r() * 0.24, 0.82 + 0.04 * level, r, 0.35);
      }
      if (level % 2 === 1) {
        g.fern(gx + 0.64, py, 94.8 + 0.56, 1.05, { fronds: 7, seed: level * 7 + 1 });
        g.fern(gx - 0.64, py, 94.8 - 0.56, 1.05, { fronds: 7, seed: level * 7 + 2 });
      }
    }
    // Rich vibrant purple orchid/floral clusters all around the living-plant columns (03.jpg, 05.jpg!)
    for (let k = 0; k < 10; k++) {
      const a = (k / 10) * PI * 2 + 0.2;
      const py = Y_PLAZA + 1.35 + (k % 4) * 0.85 + r() * 0.35;
      g.clump(gx + Math.cos(a) * 0.98, py, 94.8 + Math.sin(a) * 0.98, k % 2 === 0 ? "foxglove" : "hydrangea", 0.72, { count: 3, seed: 70 + k });
    }
  }

  // B2. Dense Clipped Roof Shrub Plantings atop Ticket Pavilions & Round Pavilion Roof (NO bare flat green boards! F17)
  const roofPlanters = [
    // polyTicketWest roof (x = 9..24, z = 83..105, y = Y_PLAZA + 5.88)
    [sx(94.0), 86.0], [sx(99.5), 86.0], [sx(95.0), 92.0], [sx(100.5), 93.0],
    [sx(96.0), 99.0], [sx(101.0), 100.5], [sx(97.5), 104.5], [sx(92.0), 102.0],
    // polyTicketEast roof (x = -26..-9, z = 84..106, y = Y_PLAZA + 5.88)
    [sx(55.0), 86.5], [sx(61.5), 86.5], [sx(54.5), 93.5], [sx(61.0), 94.0],
    [sx(55.0), 100.5], [sx(60.5), 102.0], [sx(54.5), 105.5], [sx(64.5), 98.0],
  ];
  for (let i = 0; i < roofPlanters.length; i++) {
    const [rx, rz] = roofPlanters[i];
    g.broadleaf(rx, Y_PLAZA + 5.85, rz, 1.35 + (i % 3) * 0.22, { kind: "shrub", spread: 3.1, seed: 250 + i });
    g.clump(rx + 0.9, Y_PLAZA + 5.88, rz - 0.6, i % 3 === 0 ? "grass" : "white", 0.68, { count: 2, seed: 280 + i });
  }
  // Round East Arcade green roof (sx(60.5), 56.2, r=7.1, y = Y_PLAZA + 7.68)
  for (let k = 0; k < 6; k++) {
    const a = (k / 6) * PI * 2;
    g.broadleaf(sx(60.5) + Math.cos(a) * 3.8, Y_PLAZA + 7.65, 56.2 + Math.sin(a) * 3.8, 1.45, { kind: "shrub", spread: 3.2, seed: 290 + k });
  }

  // C. Lush Subtropical Broadleaf & Feathery Trees Enveloping the Entire Visitor Zone & Merging into Rear Hillside!
  // Verified positions from 01.jpg, 04.jpg, 08.jpg, 09.jpg, 10.jpg, 15.jpg, 24.jpg, 28.jpg!
  const gardenTrees = [
    // Entrance Forecourt west & east shade groves (01.jpg, 15.jpg, 21.jpg)
    [sx(113.5), Y_PLAZA, 152.0, 8.6, "big",     6.8, 100],
    [sx(110.5), Y_PLAZA, 134.0, 8.4, "airy",    6.4, 101],
    [sx(112.0), Y_PLAZA, 118.0, 7.8, "olive",   6.0, 102],
    [sx(108.5), Y_PLAZA,  94.0, 8.0, "olive",   6.2, 106],
    [sx(42.5),  Y_PLAZA, 148.0, 8.4, "feather", 6.6, 130],
    [sx(40.5),  Y_PLAZA, 132.0, 8.8, "big",     6.8, 103],
    [sx(42.5),  Y_PLAZA, 118.0, 7.8, "airy",    6.0, 104],
    [sx(41.5),  Y_PLAZA,  95.0, 8.2, "feather", 6.4, 105],
    // West & East Waterfront Arcade outer garden belts (04.jpg, 08.jpg)
    [sx(118.0), Y_PLAZA,  64.0, 9.2, "big",     7.4, 131],
    [sx(123.5), Y_PLAZA,  40.0, 9.4, "olive",   7.8, 132],
    [sx(124.5), Y_PLAZA,  14.0, 9.6, "big",     8.0, 133],
    [sx(124.5), Y_PLAZA, -14.0, 9.4, "feather", 7.8, 134],
    [sx(118.0), Y_PLAZA, -36.0, 9.2, "airy",    7.4, 135],
    [sx(84.0),  Y_PLAZA,  62.0, 7.4, "airy",    5.6, 107],
    [sx(70.0),  Y_PLAZA,  46.0, 7.0, "feather", 5.4, 108],
    [sx(32.0),  Y_PLAZA,  60.0, 8.8, "big",     7.2, 136],
    [sx(14.0),  Y_PLAZA,  44.0, 9.0, "olive",   7.4, 137],
    [sx(-4.0),  Y_PLAZA,  34.0, 8.6, "feather", 6.8, 138],
    [sx(14.0),  Y_PLAZA,  -4.0, 8.4, "big",     6.8, 109],
    // Grand Aquarium iconic broad-canopy woodland flanking left/east shoulder, west flank & rear hillside edge (08.jpg, 09.jpg, 28.jpg!)
    [sx(44.0),  Y_PLAZA, -50.5, 10.4, "olive",  9.2, 110],
    [sx(34.0),  Y_PLAZA, -60.0, 10.0, "big",    8.6, 139],
    [sx(28.0),  Y_PLAZA, -80.0, 9.8,  "big",    8.4, 111],
    [sx(10.0),  Y_PLAZA, -76.0, 9.4,  "feather", 7.8, 112],
    [sx(108.0), Y_PLAZA, -38.0, 8.8,  "airy",   7.0, 113],
    [sx(104.0), Y_PLAZA, -18.0, 8.4,  "olive",  6.8, 140],
    [sx(114.0), Y_PLAZA, -78.0, 10.6, "big",    9.2, 141],
    [sx(96.0),  Y_PLAZA, -112.0, 11.2, "olive", 9.6, 142],
    [sx(66.0),  Y_PLAZA, -114.0, 11.0, "big",   9.4, 143],
    [sx(36.0),  Y_PLAZA, -108.0, 10.6, "feather", 9.0, 144],
    // East Waterfront, Applause Pavilion, Sea Life Carousel, Old Hong Kong & Rear Hillside Belt (10.jpg, 26.jpg, 28.jpg)
    [sx(-14.0), Y_WF,    -14.0, 9.2,  "big",     7.6, 114],
    [sx(-28.0), Y_WF,    -26.0, 9.4,  "olive",   7.8, 145],
    [sx(-44.0), Y_WF,    -22.0, 9.6,  "feather", 7.8, 115],
    [sx(-54.0), Y_WF,    -34.0, 10.2, "big",     8.4, 116],
    [sx(-62.0), Y_WF,    -46.0, 9.8,  "olive",   8.0, 117],
    [sx(-86.0), Y_WF,    -52.0, 9.4,  "airy",    7.6, 118],
    [sx(-48.0), Y_WF,    -78.0, 10.6, "big",     8.8, 119],
    [sx(-20.0), Y_WF,    -88.0, 10.8, "olive",   9.2, 146],
    [sx(8.0),   Y_WF,    -94.0, 10.4, "big",     8.8, 147],
    [sx(-78.0), Y_WF,    -72.0, 10.6, "feather", 8.8, 148],
    [sx(-106.0), Y_WF,   -64.0, 10.4, "big",     8.6, 149],
    [sx(-52.0), Y_WF,     16.0, 9.6,  "feather", 7.8, 120],
    [sx(-72.0), Y_WF,     22.0, 9.8,  "big",     8.2, 124],
    [sx(-96.0), Y_WF,     24.0, 9.4,  "olive",   7.8, 125],
    [sx(-120.0), Y_WF,    24.0, 9.6,  "big",     8.0, 126],
    [sx(-34.0), Y_WF,     12.0, 9.0,  "airy",    7.4, 127],
    [sx(-24.0), Y_WF,     26.0, 9.2,  "olive",   7.6, 150],
    [sx(-56.0), Y_WF,     32.0, 9.4,  "big",     7.8, 151],
    [sx(-86.0), Y_WF,     33.0, 9.2,  "feather", 7.6, 152],
    [sx(-114.0), Y_WF,    33.0, 9.6,  "olive",   8.0, 153],
    // Cable Car Waterfront Station lush foreground umbrella trees & green grove framing BOTH flanks of the dai pai dong market! (24.jpg!)
    // Strictly outside the widened 43.2m station walls & clear of left exterior pink staircase!
    [sx(-90.0),  Y_WF,   -33.5, 9.2,  "big",     7.8, 154], // Prominent lush umbrella tree framing bottom-LEFT of 24.jpg!
    [sx(-97.5),  Y_WF,   -38.5, 8.8,  "olive",   7.2, 155], // Secondary lush tree behind viewer-left railing
    [sx(-124.0), Y_WF,   -34.0, 9.0,  "big",     7.6, 121], // Lush foreground tree on viewer-RIGHT of 24.jpg!
    [sx(-136.0), Y_WF,   -26.0, 9.2,  "olive",   7.4, 122],
    [sx(-138.0), Y_WF,    -6.0, 9.4,  "big",     7.6, 156],
    [sx(-138.0), Y_WF,    14.0, 9.0,  "airy",    7.2, 123],
  ];
  for (const [tx, ty, tz, h, kind, spread, sd] of gardenTrees) {
    g.broadleaf(tx, ty, tz, h, { kind, spread, seed: sd });
  }

  // Tall feathery coastal pine / casuarina-like conifer accents behind Old HK archway, Carousel & Lagoon hillside (10.jpg, 26.jpg, 27.jpg!)
  g.norfolk(sx(-64.0), Y_WF, -18.0, 11.4, { age: 0.45, spread: 3.5, seed: 201 });
  g.norfolk(sx(-70.0), Y_WF, -14.0, 10.6, { age: 0.55, spread: 3.2, seed: 202 });
  g.norfolk(sx(-88.0), Y_WF, -14.0, 11.8, { age: 0.50, spread: 3.6, seed: 203 });
  g.norfolk(sx(118.0), Y_PLAZA, -56.0, 12.2, { age: 0.48, spread: 3.8, seed: 204 });
  g.norfolk(sx(22.0),  Y_PLAZA, -68.0, 11.6, { age: 0.52, spread: 3.6, seed: 205 });

  // Giant Traveller's Palm / Fan Palm tropical foliage wall immediately LEFT of Clock Tower Colonnade (verified 26.jpg & 27.jpg! F17)
  // Clock Tower is at (sx(-81.5), -1.0); Colonnade extends to local x = -10.4 (world x = -169.4, z = -3.9).
  // Place dramatic dense tall fan ferns + tropical broadleaf clumps right at x = -170..-175, z = -3..+4!
  const palmWallPts = [
    [sx(-92.5),  1.5, 3.8], [sx(-94.5),  0.0, 4.2], [sx(-93.0), -2.2, 4.5],
    [sx(-95.8), -3.2, 4.0], [sx(-91.2), -5.0, 3.6], [sx(-95.0),  3.2, 3.4],
  ];
  for (let i = 0; i < palmWallPts.length; i++) {
    const [px, pz, sc] = palmWallPts[i];
    g.fern(px, Y_WF + 0.25, pz, sc, { fronds: 14, seed: 610 + i });
    g.fern(px + 0.5, Y_WF + 1.8, pz - 0.4, sc * 0.85, { fronds: 12, seed: 630 + i });
    g.broadleaf(px - 0.6, Y_WF, pz - 0.8, 4.6 + (i % 2) * 1.1, { kind: "shrub", spread: 3.2, seed: 650 + i });
  }
  // Lush clipped shrub hedges hugging BOTH sides of Old HK Archway (keeping central archway walkway wide open! 10.jpg! F13, F17)
  for (const [hx, hz, sd] of [
    [sx(-51.8), -22.5, 670], [sx(-53.2), -29.8, 671], [sx(-62.8), -29.5, 672],
    [sx(-64.5), -27.2, 673], [sx(-63.2), -23.0, 674], [sx(-51.5), -27.5, 675],
  ]) {
    g.broadleaf(hx, Y_WF, hz, 2.1, { kind: "shrub", spread: 2.6, seed: sd });
    g.fern(hx + 0.4, Y_WF + 0.05, hz + 0.6, 1.4, { fronds: 10, seed: sd + 20 });
  }

  // D. Lush Shoreline Shrubs & Ferns along Lagoon Rockwork & Grand Aquarium Mid-Terrace Planter Ledge (08.jpg, 09.jpg! F17)
  const terraceShrubs = [
    [48, -55], [52, -52], [56, -51.5], [60, -51], [65, -50], [70, -49.5], [75, -49],
    [45, -58], [43, -63], [42, -69], [80, -47], [86, -45], [92, -46],
  ];
  for (let i = 0; i < terraceShrubs.length; i++) {
    const [tx, tz] = terraceShrubs[i];
    g.broadleaf(sx(tx), Y_PLAZA + 4.65, tz, 1.85 + (i % 3) * 0.25, { kind: "shrub", spread: 3.0, seed: 300 + i });
  }
  const lagoonShrubs = [
    [76, -24], [66, -28], [58, -34], [48, -40], [36, -46], [24, -48], [16, -34],
    [14, -18], [26, -6], [42, 8], [62, 18], [82, 22], [90, 4], [88, -14],
    [20, -56], [52, -37],
  ];
  for (let i = 0; i < lagoonShrubs.length; i++) {
    const [lx, lz] = lagoonShrubs[i];
    g.broadleaf(sx(lx), Y_PLAZA, lz, 2.0 + (i % 3) * 0.35, { kind: "shrub", spread: 2.8, seed: 360 + i });
    g.fern(sx(lx) - 0.5, Y_PLAZA + 0.05, lz + 0.4, 1.35, { fronds: 9, seed: 400 + i });
    g.clump(sx(lx) + 0.8, Y_PLAZA + 0.05, lz - 0.6, i % 3 === 0 ? "orange" : "grass", 0.78, { count: 2, seed: 420 + i });
  }
  // Lush fern, shrub & flowering borders enveloping the Dai Pai Dong market foreground railing (24.jpg!)
  for (let i = 0; i < 8; i++) {
    const fx2 = sx(-96.0 - i * 4.2), fz2 = -31.5 - i * 1.15;
    g.broadleaf(fx2, Y_WF, fz2, 2.1 + (i % 2) * 0.4, { kind: "shrub", spread: 2.8, seed: 440 + i });
    g.fern(fx2 + 0.6, Y_WF + 0.05, fz2 - 0.5, 1.45, { fronds: 9, seed: 450 + i });
    g.clump(fx2 - 0.5, Y_WF + 0.05, fz2 + 0.5, i % 2 ? "foxglove" : "grass", 0.88, { count: 3, seed: 470 + i });
  }
  // Soft perimeter shrub beds blending the feathered park rim naturally into surrounding greenery
  for (let i = 0; i < 9; i++) {
    g.broadleaf(sx(125.0), Y_PLAZA, -44.0 + i * 11.0, 2.5, { kind: "shrub", spread: 3.4, seed: 710 + i });
  }
  for (let i = 0; i < 8; i++) {
    g.broadleaf(sx(-24.0 - i * 15.5), Y_WF, 35.5, 2.4, { kind: "shrub", spread: 3.6, seed: 730 + i });
  }
  for (let i = 0; i < 6; i++) {
    g.broadleaf(sx(38.0), Y_PLAZA, 78.0 + i * 13.0, 2.4, { kind: "shrub", spread: 3.4, seed: 750 + i });
  }

  g.plant("waterfront_plaza");

  // E. Viewer-Only Dense Continuous Nam Long Shan (Brick Hill) Subtropical Forest (terrain stays 0/0 on map!)
  if (isViewer) {
    const hillKinds = ["big", "olive", "feather", "airy"];
    const hillTreePts = [];
    // Balanced continuous canopy blanket rising right behind Grand Aquarium, Applause Pavilion & Cable Car (comfortably inside 600k close budget!)
    for (let hz = -108; hz >= -196; hz -= 28) {
      for (let hx = 100; hx >= -130; hx -= 34) {
        const jx = ((Math.abs(hx * 17 + hz * 31) % 13) - 6) * 1.1;
        const jz = ((Math.abs(hx * 23 + hz * 11) % 11) - 5) * 1.1;
        const wx = sx(hx + jx), wz = hz + jz;
        if (Math.hypot(wx - sx(-64.2), wz + 168.6) < 12.0) continue;
        const hy = hillHeight(wx, wz);
        if (hy > 4.2) {
          const idx = hillTreePts.length;
          hillTreePts.push([wx, hy - 0.8, wz, hillKinds[idx % hillKinds.length], 12.0 + (idx % 4) * 1.5]);
        }
      }
    }
    for (let i = 0; i < hillTreePts.length; i++) {
      const [hx, hy, hz, kind, h] = hillTreePts[i];
      g.broadleaf(hx, hy, hz, h, { kind, spread: h * 1.04, seed: 500 + i });
    }
    g.plant("brick_hill_forest");
  }

  // F. Select neatly clipped HK_PROPS.topiary street trees flanking the North Forecourt Plaza approach
  if (typeof P.topiary === "function") {
    for (const [tx, tz, h, sp, sd] of [
      [sx(98.0), 174.0, 6.2, 4.8, 31],
      [sx(58.0), 174.0, 6.4, 5.0, 32],
    ]) {
      const tr = P.topiary({ form: "tree", height: h, spread: sp, bed: "round", bedSize: 2.0, seed: sd }, detail);
      tr.position.set(tx, Y_PLAZA, tz);
      gHillCable.add(tr);
    }
  }

  // =========================================================================
  // 2. FORECOURT & PROMENADE ROADSIDE FURNITURE (HK_PROPS.roadside — grounded strictly inside deck! F18)
  // =========================================================================
  const rd = P.roadside({ hk, group: gPodium, seed: "ocean-park-approach" });

  // Kerbside Hong Kong pedestrian guardrails tucked cleanly INSIDE elevated Forecourt edges (zero floating overhang! 01.jpg, 15.jpg)
  rd.rail([[sx(106.8), 154.0], [sx(106.8), 118.0]], { y: Y_PLAZA });
  rd.rail([[sx(40.2), 150.0], [sx(40.2), 116.0]], { y: Y_PLAZA });
  // Queue railings neatly inside North Forecourt perimeter
  rd.rail([[sx(89.5), 181.2], [sx(103.5), 187.8]], { y: Y_PLAZA });
  rd.rail([[sx(43.2), 165.5], [sx(55.5), 177.2]], { y: Y_PLAZA });

  // Street lamps along North approach & Waterfront promenade transitions (removed pole blocking 27.jpg Clock Tower! F12)
  for (const [lx, lz, hdg, y] of [
    [sx(102.0), 186.5, 0, Y_PLAZA],
    [sx(54.0),  176.2, 0, Y_PLAZA],
    [sx(105.5), 130.0, -PI / 2, Y_PLAZA],
    [sx(41.2),  130.0,  PI / 2, Y_PLAZA],
    [sx(-56.0),  16.0,  PI, Y_WF],
    [sx(-116.0), 16.0,  PI, Y_WF],
  ]) {
    rd.lamp(lx, lz, hdg, { y, height: 7.4, reach: 1.4 });
  }

  // Yellow tactile warning strips at Forecourt escalator openings & Cable Car crosswalk
  rd.tactile(sx(107.5), 162.5, { y: Y_PLAZA, count: 8, turn: -0.58 });
  rd.tactile(sx(41.5),  161.5, { y: Y_PLAZA, count: 8, turn:  0.48 });
  rd.tactile(sx(-79.5),   5.2, { y: Y_WF,    count: 10, turn: -CC_AZ });

  // Litter bins & flush iron drain covers / gully grates along Forecourt & Waterfront walkways (04.jpg, 15.jpg)
  for (const [bx, bz, hdg, y] of [
    [sx(96.0), 144.0, -0.5, Y_PLAZA],
    [sx(58.0), 144.0,  0.5, Y_PLAZA],
    [sx(94.0),  68.0, -1.2, Y_PLAZA],
    [sx(62.0),  66.0,  1.2, Y_PLAZA],
    [sx(-72.0), -10.0, 0.3, Y_WF],
  ]) {
    rd.bin(bx, bz, hdg, { y, color: 0x1e5c8a });
  }
  for (const [cx, cz, y] of [
    [sx(92.0), 152.0, Y_PLAZA], [sx(64.0), 152.0, Y_PLAZA],
    [sx(86.0),  82.0, Y_PLAZA], [sx(68.0),  82.0, Y_PLAZA],
    [sx(-84.0),  6.0, Y_WF],
  ]) {
    rd.cover(cx, cz, { y });
    rd.grate(cx + 1.2, cz - 0.8, { y });
  }

  rd.finish("ocean_park_roadside");
};
