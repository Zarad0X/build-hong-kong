/* 香港美利酒店 · The Murray, Hong Kong (22 Cotton Tree Drive, Central, Hong Kong)
 * Former Murray Building (1969, Ron Phillips / Public Works Department),
 * adaptive reuse luxury hotel (2018, Foster + Partners).
 * Origin: [114.1601227, 22.2780688] (OSM way/85320844), heading: -49.8 deg
 *   +Z = 130.2 deg SE (Cotton Tree Drive forecourt & Cassia javanica courtyard)
 *   -Z = 310.2 deg NW (Garden Road frontage & pedestrian lobby entrance)
 *   +X =  40.2 deg NE (Three Garden Road / Champion Tower lane & steps)
 *   -X = 220.2 deg SW (Curved arrival ramp & Peak Tram / Garden Rd junction)
 * Datum: y = 0 is the lane beside Three Garden Road, level with the drop-off court; both streets climb to the south-west.
 */
window.buildTheMurray = function buildTheMurray(detail) {
  const T = window.THREE;
  const root = new T.Group();
  const far = detail === "map";
  const hk = window.makeHKFinishes(root, detail);
  const PI = Math.PI;

  function mkGroup(name, parent = root) {
    const g = new T.Group();
    g.name = name;
    parent.add(g);
    return g;
  }

  // Clickable architectural groups (kept strictly within island footprint so zero neighbor suppression)
  const gTower = mkGroup("the_murray_tower");
  const gArches = mkGroup("the_murray_arches");
  const gPodium = mkGroup("the_murray_podium");
  const gRooftop = mkGroup("the_murray_popinjays");
  const gSignage = mkGroup("the_murray_signage");

  // Non-clickable scenery groups (matching landmark.json scenery)
  const gGround = mkGroup("the_murray_ground");
  const gPlant = mkGroup("the_murray_landscaping");
  const gNight = mkGroup("the_murray_night_glow");

  // Shared instancing helper for lean draw calls
  const unitBox = new T.BoxGeometry(1, 1, 1);
  const unitCyl = new T.CylinderGeometry(1, 1, 1, far ? 8 : 16);
  const unitCyl6 = new T.CylinderGeometry(1, 1, 1, 6);
  const dummy = new T.Object3D();
  const batches = new Map();

  function pushInst(parent, geo, mat, x, y, z, sx, sy, sz, rx = 0, ry = 0, rz = 0) {
    const key = parent.uuid + "|" + geo.uuid + "|" + mat.uuid;
    let b = batches.get(key);
    if (!b) {
      b = {parent, geo, mat, mats: []};
      batches.set(key, b);
    }
    dummy.position.set(x, y, z);
    dummy.rotation.set(rx, ry, rz);
    dummy.scale.set(sx, sy, sz);
    dummy.updateMatrix();
    b.mats.push(dummy.matrix.clone());
  }

  function addBox(parent, mat, x, y, z, w, h, d, ry = 0, rx = 0, rz = 0) {
    pushInst(parent, unitBox, mat, x, y, z, w, h, d, rx, ry, rz);
  }

  function addCyl(parent, mat, x, y, z, r, h, rx = 0, rz = 0, low = false) {
    pushInst(parent, low ? unitCyl6 : unitCyl, mat, x, y, z, r, h, r, rx, 0, rz);
  }

  function flushBatches() {
    for (const {parent, geo, mat, mats} of batches.values()) {
      if (mats.length === 1) {
        const m = new T.Mesh(geo, mat);
        m.applyMatrix4(mats[0]);
        parent.add(m);
      } else {
        const im = new T.InstancedMesh(geo, mat, mats.length);
        for (let i = 0; i < mats.length; i++) im.setMatrixAt(i, mats[i]);
        im.instanceMatrix.needsUpdate = true;
        parent.add(im);
      }
    }
    batches.clear();
  }

  // ---- Dimensions in metres: plan from OSM way/85320844 and the Lands Department map, heights from photographs.
  const HX = 25.75, HZ = 14.90;                    // half length and half width of the tower
  const CHAM = 1.75;                               // corner chamfer
  const BAY_L = 3.38, BAY_S = 3.20;                // 14 bays on the long sides, 8 on the short
  const EL = 7 * BAY_L, ES = 4 * BAY_S;            // half length of the rows of bays: 23.66 and 12.80
  const ARCH_L = 2 * BAY_L, ARCH_S = 2 * BAY_S;    // 7 arches on the long sides, 4 on the short
  // 20 storeys: an opening of 2.33 m under a band of 1.10 m. The ribs and corner piers stand 0.24 m proud
  // of the bands and stop two panel courses above the last opening; a plain crown rises behind them.
  const Y_ARCH_TOP = 16.90, FLOORS = 20, FH = 3.43, OPEN = 2.33, PROUD = .24, RIB = .50;
  const Y_SHAFT_TOP = Y_ARCH_TOP + FLOORS * FH, Y_RIB_TOP = 86.69, Y_CROWN_TOP = 92.40;

  // One tile of facade per window: a broad pale band over a recess with a grey cheek, a dark soffit and the pane.
  function facadeTexture(cols, rows, mirror) {
    return hk.canvas(cols * 40, rows * 44, (c, w, h) => {
      const r = hk.rng(cols * 97), cw = w / cols, ch = h / rows, poly = (fill, pts) => { c.fillStyle = fill; c.beginPath(); pts.forEach(([x, y], i) => c[i ? "lineTo" : "moveTo"](x * cw, y * ch)); c.fill(); };
      c.fillStyle = "#cbcac6"; c.fillRect(0, 0, w, h);
      for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) {
        c.save(); c.translate(i * cw + (mirror ? cw : 0), j * ch); if (mirror) c.scale(-1, 1);
        const v = r();
        poly("#a7a7a4", [[.08, .32], [.56, .32], [.56, 1], [.08, 1]]);               // cheek
        poly("#7f807e", [[.08, .32], [.56, .32], [.56, .70]]);                       // its shade
        poly("#1b1e20", [[.55, .32], [.93, .32], [.93, 1], [.55, 1]]);               // frame
        poly(v < .45 ? "#7f8784" : v < .7 ? "#59656a" : "#33393b", [[.62, .56], [.90, .46], [.90, .94], [.62, .94]]);
        poly("#565856", [[.08, .32], [.93, .32], [.55, .50]]);                       // soffit
        poly("#dddcd8", [[.08, .30], [.93, .30], [.93, .325], [.08, .325]]);         // lit edge of the band
        c.restore();
      }
    });
  }

  const std = (color, roughness = .8, metalness = 0, extra = {}) => new T.MeshStandardMaterial({color, roughness, metalness, ...extra});
  const mats = {
    white: std(0xc6c4bf, .82), rib: std(0xa9a8a4, .84), ribEdge: std(0x787875, .9), panel: std(0xc8c6c1, .75), bronze: std(0x7d6240, .5, .3), charcoal: std(0xaeaca6, .75),
    // Glazing is registered under the same names in every tier.
    glass: std(0x223039, .14, .28), glassClear: std(0x3a474b, .14, .2), glassRail: std(0x9cb9c2, .1, .18, {transparent: true, opacity: .36}), skylightGlass: std(0xaab4b6, .24, .16),
    deck: std(0x858785, .9), court: std(0x8d8f8f, .85), paving: std(0x86827b, .9), shade: std(0x4a4b4a, .9), dusk: std(0x26282a, .95),
    hedge: std(0x3d4a2c, .95), leaf: std(0x56693a, .95), leafDark: std(0x4a5a34, .95), blossom: std(0xb99a94, .95), blossomPale: std(0xc4aca5, .95), bark: std(0x43382f, .95),
    // Night only: the group they belong to is hidden by day.
    nightWarm: std(0xffe4b3, .35, 0, {emissive: 0xffc266, emissiveIntensity: 1.75, polygonOffset: true, polygonOffsetFactor: -2}),
    nightSoft: std(0xfff2d8, .45, 0, {emissive: 0xffd592, emissiveIntensity: 1.25, polygonOffset: true, polygonOffsetFactor: -2}),
    nightArch: std(0xffe6bc, .4, 0, {emissive: 0xffba5a, emissiveIntensity: 1.65}),
  };
  hk.glass("murray_window_glass", mats.glass, .44, 185, 3.38);
  hk.glass("murray_lobby_glass", mats.glassClear, .40, 22, 2.25);
  hk.glass("murray_rail_glass", mats.glassRail, .52, 16, 1.8);
  hk.glass("murray_pavilion_roof", mats.skylightGlass, .30, 16, 2.4);

  // A plan in [x, z] pushed up from y0 to y1. Caps may take another material than the sides.
  function solid(ring, y0, y1, holes = [], curveSegments = 1) {
    const shape = new T.Shape(ring.map(([x, z]) => new T.Vector2(x, -z)));
    for (const h of holes) shape.holes.push(new T.Path(h.map(([x, z]) => new T.Vector2(x, -z))));
    return new T.ExtrudeGeometry(shape, {depth: y1 - y0, bevelEnabled: false, curveSegments}).rotateX(-PI / 2).translate(0, y0, 0);
  }
  const makeChamferedPrism = (hx, hz, c, y0, y1) => solid([[-hx + c, -hz], [hx - c, -hz], [hx, -hz + c], [hx, hz - c], [hx - c, hz], [-hx + c, hz], [-hx, hz - c], [-hx, -hz + c]], y0, y1);

  if (far) {
    // ---- Tower, with one painted tile a window.
    gTower.add(new T.Mesh(makeChamferedPrism(HX - PROUD - .06, HZ - PROUD - .06, 1.85, 15.4, Y_CROWN_TOP), mats.white));
    const h = Y_SHAFT_TOP - Y_ARCH_TOP, y = (Y_ARCH_TOP + Y_SHAFT_TOP) / 2;
    const long = std(0xffffff, .8, 0, {map: facadeTexture(14, FLOORS, false)}), short = std(0xffffff, .8, 0, {map: facadeTexture(8, FLOORS, true)});
    for (const [m, w, x, z, ry] of [[long, 2 * EL, 0, HZ - PROUD, 0], [long, 2 * EL, 0, PROUD - HZ, PI], [short, 2 * ES, HX - PROUD, 0, PI / 2], [short, 2 * ES, PROUD - HX, 0, -PI / 2]]) {
      const o = new T.Mesh(new T.PlaneGeometry(w, h), m); o.position.set(x, y, z); o.rotation.y = ry; gTower.add(o);
    }
    // Ribs through all storeys, a shade darker and with a dark edge on the wall beside them, and the corner piers in the same plane.
    const ry = (Y_ARCH_TOP + Y_RIB_TOP) / 2, rh = Y_RIB_TOP - Y_ARCH_TOP, corner = solid([[-2.39, 0], [-CHAM, 0], [0, -CHAM], [0, -2.39], [-1.9, -2.39], [-2.39, -1.9]], 0, rh);
    for (const s of [1, -1]) {
      for (let i = 1; i < 14; i++) { addBox(gTower, mats.rib, i * BAY_L - EL, ry, s * (HZ - .14), RIB, rh, .28); addBox(gTower, mats.ribEdge, i * BAY_L - EL, ry, s * (HZ - PROUD), RIB + .30, rh, .16); }
      for (let j = 1; j < 8; j++) { addBox(gTower, mats.rib, s * (HX - .14), ry, j * BAY_S - ES, .28, rh, RIB); addBox(gTower, mats.ribEdge, s * (HX - PROUD), ry, j * BAY_S - ES, .16, rh, RIB + .30); }
    }
    for (const [x, z, a] of [[HX, HZ, 0], [HX, -HZ, PI / 2], [-HX, -HZ, PI], [-HX, HZ, -PI / 2]]) pushInst(gTower, corner, mats.white, x, Y_ARCH_TOP, z, 1, 1, 1, 0, a, 0);
    // ---- Arcade: a wall with round-headed openings on each side, dark behind.
    const arcade = (n, pitch, base) => {
      // The last opening on either side is part of the same circle, cut off by the corner of the building.
      const half = n * pitch / 2 + 2.54, q = half - 2.09, a = Math.acos(.8 / 2.89), s = new T.Shape();
      s.moveTo(-q, base); s.lineTo(q, base); s.lineTo(q, 11.94); s.absarc(half + .8, 11.94, 2.89, PI, PI - a, true); s.lineTo(half, 16.90); s.lineTo(-half, 16.90); s.absarc(-half - .8, 11.94, 2.89, a, 0, true); s.closePath();
      const cut = (c, r, y0) => { const p = new T.Path(); p.moveTo(c - r, y0); p.lineTo(c + r, y0); p.lineTo(c + r, 11.94); p.absarc(c, 11.94, r, 0, PI, false); p.closePath(); s.holes.push(p); };
      for (let i = 0; i < n; i++) cut(-n * pitch / 2 + (i + .5) * pitch, pitch * .4275, base + .02);
      return new T.ExtrudeGeometry(s, {depth: 1.1, bevelEnabled: false, curveSegments: 9});
    };
    const wideFront = arcade(7, ARCH_L, .02), wide = arcade(7, ARCH_L, 3.8), narrow = arcade(4, ARCH_S, 3.8);
    for (const [g, x, z, ry] of [[wideFront, 0, 14.25, 0], [wide, 0, -14.25, PI], [narrow, 25.1, 0, PI / 2], [narrow, -25.1, 0, -PI / 2]]) { const o = new T.Mesh(g, mats.white); o.position.set(x, 0, z); o.rotation.y = ry; gArches.add(o); }
    for (const x of [1, -1]) for (const z of [1, -1]) addBox(gArches, mats.white, x * 23.55, 9.9, z * 12.7, 1.12, 12.2, 1.12);
    // Deep shade under the ceiling, so that the row of arches reads from afar.
    addBox(gArches, mats.dusk, 0, 14.7, 0, 46.4, 3.4, 24.8);
    addBox(gArches, mats.dusk, 0, 7.7, -1.2, 41, 15.3, 17); addBox(gArches, mats.panel, 0, 11.5, -1.2, 41.2, 2.4, 17.2); addBox(gArches, mats.glassClear, 0, 4.6, 7.4, 43.6, 9, .3);
    // ---- Podium: deck with the open court, its parapet, the garden pavilion.
    const plan = [[-38.9, -7.4], [-38.9, 17.6], [-35.8, 20], [-23.5, 31], [-10.7, 31], [-10.7, 37], [-2.8, 37.3], [-2.8, 42.2], [7.8, 42.3], [7.85, 47.75], [25.4, 52], [27.5, 51.8], [28.35, 49.7], [28.9, -21.6], [27, -23.4], [-6.9, -23.4], [-7, -28.05], [-33, -28.2], [-35.2, -22.5], [-38.8, -17], [-38.8, -12], [-25.6, -12], [-25.6, -7.5]];
    const court = [[-22, 11.4], [20, 11.4], [20, 22], [18, 25.4], [14.6, 26.6], [-16, 26.6], [-20.6, 24.8], [-22, 21]];
    gPodium.add(new T.Mesh(solid(plan, 0, 3.85, [court]), [mats.deck, mats.panel]));
    // The same outline moved inwards or outwards by d, corner by corner.
    const inset = d => plan.map((p, i) => {
      const a = plan[(i + plan.length - 1) % plan.length], b = plan[(i + 1) % plan.length], n = (u, v) => { const l = Math.hypot(v[0] - u[0], v[1] - u[1]); return [(v[1] - u[1]) / l, -(v[0] - u[0]) / l]; };
      const u = n(a, p), v = n(p, b), k = d / Math.max(.4, 1 + u[0] * v[0] + u[1] * v[1]); return [p[0] + (u[0] + v[0]) * k, p[1] + (u[1] + v[1]) * k];
    });
    const edge = inset(.4);
    gPodium.add(new T.Mesh(solid(plan, 3.85, 4.68, [edge]), mats.panel), new T.Mesh(solid(inset(-.04), 4.66, 4.92, [edge]), mats.bronze));
    addBox(gPodium, mats.bronze, 28.62, 2.43, 13.5, .5, .28, 71); addBox(gPodium, mats.bronze, 15, 2.43, -23.3, 24, .28, .5); addBox(gPodium, mats.court, -1, .04, 19, 42, .06, 15.2); addBox(gPodium, mats.bronze, 2.5, 3.5, 20.7, 3.1, .8, 12);
    const roof = [[-2.8, 41.5], [-2.8, 31.3], [4, 31.3], [4, 35.4], [17.5, 35.4], [17.5, 31.7], [27.75, 31.7], [27.75, 41.5]];
    gPodium.add(new T.Mesh(solid(roof.map(([x, z]) => [12.5 + (x - 12.5) * .985, 37 + (z - 37) * .97]), 3.85, 6.45), mats.glassClear), new T.Mesh(solid(roof, 6.45, 6.98), [mats.panel, mats.bronze]));
    // ---- Planting: hedges and the old tree in flower.
    addBox(gPlant, mats.hedge, 12.8, 5.4, -22.1, 20.6, 3.0, 1.1); addBox(gPlant, mats.hedge, -20, 5.4, -27, 24, 3, 1.1); addBox(gPlant, mats.hedge, 17.6, 5.2, 48.8, 19.6, 2.8, 1, -.235); addBox(gPlant, mats.hedge, -8, 3.2, 40.4, 30, 5, 1.6, -.46);
    addCyl(gPlant, mats.bark, 12.1, 5, 23.1, .45, 8.6, 0, .24, true);
    const ball = new T.IcosahedronGeometry(1, 1);
    [[8.4, 13.2, 23.6, 9.2, 3.2, 5.6, "leafDark"], [2.2, 12.6, 24.2, 5.2, 2.9, 4.6, "leaf"], [5.6, 15.4, 22.6, 5.0, 2.8, 4.2, "blossom"], [10.6, 16.6, 23.4, 5.4, 2.9, 4.6, "blossomPale"], [15.6, 14.2, 24.6, 5.4, 3.0, 4.8, "blossom"], [19.0, 12.2, 23.4, 3.6, 2.6, 3.8, "leaf"], [11.4, 13.0, 28.6, 5.0, 2.8, 3.0, "blossomPale"], [3.4, 12.2, 28.0, 4.6, 2.6, 2.8, "blossom"], [-2.6, 12.0, 23.4, 3.2, 2.3, 3.2, "blossomPale"]]
      .forEach(([x, yy, z, a, b, c, m], i) => pushInst(gPlant, ball, mats[m], x, yy, z, a, b, c, 0, i * .7, .08 * (i % 3 - 1)));
    // ---- Roof restaurant behind the parapet.
    addBox(gRooftop, mats.glassClear, .7, 92.2, 1.3, 35.2, 1.8, 15.4); addBox(gRooftop, mats.bronze, .7, 93.4, 1.3, 39.8, .66, 19.8); addBox(gRooftop, mats.charcoal, .7, 93.72, 1.3, 39.2, .1, 19.2); addCyl(gRooftop, mats.panel, -.3, 93.92, 3.7, 1.6, .36);
    addBox(gRooftop, mats.panel, 0, 92.38, -11.8, 44, .1, 4.6);
    // ---- Flat ground: pavements, the paved lane and the footbridge canopy.
    gGround.add(new T.Mesh(solid([[-36, -30], [41.6, -30], [41.6, 45.2], [30.6, 48.3], [30.6, 53.2], [29, 54.7], [11.4, 50.5], [1.3, 46.3], [-12.8, 39.4], [-24, 31.6], [-35.8, 21], [-39, 17.6], [-39, -17]], -.22, .015), mats.paving));
    addBox(gGround, mats.panel, 36.4, 7.1, 10.65, 15, .42, 5.4); addBox(gGround, mats.panel, 36.4, 3.6, 10.65, 15, .6, 4.9);
    flushBatches();
  } else {
    window.buildTheMurrayClose({T, hk, detail, mats, gTower, gArches, gPodium, gRooftop, gSignage, gGround, gPlant, gNight, pushInst, addBox, addCyl, flushBatches, makeChamferedPrism,
      HX, HZ, CHAM, BAY_L, BAY_S, EL, ES, ARCH_L, ARCH_S, Y_ARCH_TOP, FLOORS, FH, OPEN, PROUD, RIB, Y_SHAFT_TOP, Y_RIB_TOP, Y_CROWN_TOP});
  }

  // Night glow group is OFF by default in daytime
  gNight.visible = false;

  // =========================================================================
  // 5. CURATED DETAIL VIEWS & PREVIEW SWITCHER
  // =========================================================================
  root.userData.detailViews = {
    orbit: {
      target: [2, 46, 4], theta: 0.68, phi: 1.15, distance: 164, fieldOfView: 40,
      mobile: {target: [2, 45, 4], theta: 0.68, phi: 1.16, distance: 156, fieldOfView: 42}
    },
    arches: {
      target: [5.0, 9.0, 18.0], theta: -1.04, phi: 1.46, distance: 26, fieldOfView: 48,
      mobile: {target: [5.0, 9.5, 18.0], theta: -1.04, phi: 1.45, distance: 33, fieldOfView: 50}
    },
    tree: {
      target: [12.5, 11.4, 21.8], theta: 0.42, phi: 1.34, distance: 25, fieldOfView: 48,
      mobile: {target: [12.5, 11.8, 21.8], theta: 0.42, phi: 1.34, distance: 32, fieldOfView: 50}
    },
    loggia: {
      target: [-8.0, 7.2, 8.8], theta: -1.571, phi: 1.60, distance: 25.5, fieldOfView: 48,
      mobile: {target: [-8.0, 7.6, 8.8], theta: -1.571, phi: 1.60, distance: 27.0, fieldOfView: 56}
    },
    facade: {
      target: [3.0, 48.0, 12.0], theta: -0.62, phi: 1.32, distance: 44, fieldOfView: 40,
      mobile: {target: [3.0, 48.0, 12.0], theta: -0.62, phi: 1.32, distance: 54, fieldOfView: 42}
    },
    rooftop: {
      target: [-0.5, 90.8, 0.5], theta: 0.66, phi: 1.06, distance: 45, fieldOfView: 42,
      mobile: {target: [-0.5, 90.8, 0.5], theta: 0.66, phi: 1.06, distance: 55, fieldOfView: 44}
    },
    garden: {
      target: [8.0, 9.5, -15.5], theta: 2.58, phi: 1.42, distance: 48, fieldOfView: 46,
      mobile: {target: [8.0, 10.5, -15.5], theta: 2.58, phi: 1.42, distance: 58, fieldOfView: 48}
    },
    night: {
      target: [0, 45, 2], theta: -0.56, phi: 1.24, distance: 158, fieldOfView: 40,
      lightScale: [0.20, 0.22, 0.32],
      exposure: 1.14,
      note: "夜幕低垂 · 斜窗客房透出暖光，拱廊天花上照，天台 Popinjays 亮起",
      mobile: {target: [0, 45, 2], theta: -0.56, phi: 1.16, distance: 154, fieldOfView: 42}
    }
  };

  root.userData.setPreviewView = function setPreviewView(viewId) {
    const isNight = viewId === "night";
    gNight.visible = isNight;
    if (hk.strength) hk.strength.value = isNight ? 0.14 : 1.0;
  };

  hk.finish();
  return root;
};
