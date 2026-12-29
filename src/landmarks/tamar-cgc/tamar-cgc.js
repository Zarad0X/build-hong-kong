// Central Government Complex & Legislative Council Complex (政府總部及立法會 · Tamar, Admiralty, 2011; 2024 state)
// Designed by Rocco Design Architects (嚴迅奇建築師事務所), Gammon-Hip Hing Design & Build.
// Coordinates: [114.16566, 22.28120], heading: 15.1 deg (-Z = NNE Victoria Harbour, +Z = SSW Harcourt Rd, +X = ESE LegCo, -X = WNW CEO/West Wing).
// Distant "map" stays lightweight (< 30k tris, < 80 draw calls) with official HK_PROPS.tree/topiary & smooth dark-map perimeter fade;
// mapExterior & viewer load close/{surfaces,facades,details}.js + 6 Blender 5.2.6 sculpted assets + HK_PROPS.{garden,street,roadside}.
window.buildTamarCgc = function(detail) {
  const T = window.THREE;
  const root = new T.Group();
  root.name = "tamar_root";
  const hk = window.makeHKFinishes(root, detail);
  const far = detail === "map";
  const atlas = detail === "mapExterior";
  const onMap = far || atlas;
  const PI = Math.PI;

  const cgo = new T.Group(); cgo.name = "tamar_cgo";
  const legco = new T.Group(); legco.name = "tamar_legco";
  const ceo = new T.Group(); ceo.name = "tamar_ceo";
  const ground = new T.Group(); ground.name = "tamar_ground";
  const park = new T.Group(); park.name = "tamar_park";
  const roads = new T.Group(); roads.name = "tamar_roads";
  const nightGroup = new T.Group(); nightGroup.name = "tamar_night_lights";
  nightGroup.visible = false;
  root.add(cgo, legco, ceo, ground, park, roads, nightGroup);

  // =========================================================================
  // CONSTANTS (Calibrated directly to dated Wikimedia Commons photos 2011-2024 & OSM footprint)
  // Photo-calibrated CGO portal H:W ~ 1.12:1 (01/04/14.jpg) with East Wing stepping proudly east of the bridge!
  // =========================================================================
  const H_TOTAL = 98.5;     // 27-storey West Wing & High Block top (ref 01/04/14: portal H:W ~1.12:1!)
  const H_SOFFIT = 75.5;    // Underside of giant "Door Always Open" bridge & top of obsidian East Wing
  const H_LINTEL = 80.2;    // Top of signature luminous snow-white horizontal portal band (4.7m tall)
  const H_CONF = 24.5;      // West Wing Low Block / Conference Hall (4 storeys)
  const EW_X = 39.2, EW_Z = 80.5, EW_RY = -13.5 * PI / 180;
  const LEGCO_RY = -13.6 * PI / 180;
  const DRUM_X = 53.2, DRUM_Z = -52.2, DRUM_R = 23.7;
  const H_LEGCO_OFF = 61.0; // LegCo Office Block 14 storeys (2024-09 completed 4-storey vertical addition, ~62% of CGO, ref 01.jpg)
  const CEO_X = -65.5, CEO_Z = -23.5, CEO_W = 32.0, CEO_D = 73.3, CEO_H = 26.5;
  const FC_X = 66.0, FC_Z = 76.5;

  // =========================================================================
  // MATERIALS — Close/Viewer built by close/surfaces.js; Distant "map" stays crisp & light
  // =========================================================================
  // Smooth perimeter feathering into dark map basemap (#0c1821 -> linear ~0.004,0.011,0.019) with ZERO light halo!
  function applyFarEdgeFade(mat, key, noDepthWrite = false) {
    if (!onMap) return mat;
    mat.transparent = true;
    mat.depthWrite = !noDepthWrite;
    hk.shader(mat, "tamar-far-edge4-" + key, `
      vec2 p = hkPos.xz;
      float zNorth = -227.0 + 0.08 * p.x;
      float zSW = 148.0 + 0.50 * p.x;
      float ex = smoothstep(-89.5, -73.0, p.x) * (1.0 - smoothstep(98.0, 113.5, p.x));
      float ez = smoothstep(zNorth + 5.0, zNorth + 22.0, p.y)
               * (1.0 - smoothstep(118.2, 127.0, p.y))
               * (1.0 - smoothstep(zSW - 10.0, zSW, p.y));
      float edge = clamp(ex * ez, 0.0, 1.0);
      outgoingLight = mix(vec3(0.003, 0.009, 0.016), outgoingLight, smoothstep(0.54, 0.98, edge));
      diffuseColor.a *= smoothstep(0.0, 0.50, edge);
    `);
    return mat;
  }

  let mats;
  if (!far && typeof window.buildTamarSurfaces === "function") {
    mats = window.buildTamarSurfaces({ T, hk, atlas, onMap, FC_X, FC_Z });
  } else {
    const std = (color, roughness = 0.8, metalness = 0.05, extra = {}) =>
      new T.MeshStandardMaterial({ color, roughness, metalness, ...extra });
    const westGlass = std(0x3c4f59, 0.26, 0.34);
    hk.glass("cgo_west", westGlass, 0.14, 106, 4.0);
    const eastGlass = std(0x2d3b38, 0.14, 0.36);
    hk.glass("cgo_east", eastGlass, 0.14, 82, 3.9);
    const bridgeGlass = std(0x415560, 0.24, 0.34);
    hk.glass("cgo_bridge", bridgeGlass, 0.14, 22, 4.0);
    const legcoOffGlass = std(0x2e3c3c, 0.14, 0.36);
    hk.glass("legco_off", legcoOffGlass, 0.14, 64, 4.2);
    const legcoLowGlass = std(0x5b727a, 0.18, 0.30);
    hk.glass("legco_low", legcoLowGlass, 0.12, 20, 4.2);
    const drumGlass = std(0x90b0ba, 0.14, 0.18, { transparent: true, opacity: 0.34, depthWrite: false });
    const lobbyGlass = std(0x7ca0aa, 0.14, 0.16, { transparent: true, opacity: 0.30, depthWrite: false });
    const ceoGlass = std(0x6b92a0, 0.16, 0.18, { transparent: true, opacity: 0.34, depthWrite: false });

    const graniteBase = applyFarEdgeFade(std(0x787e7e, 0.88, 0.02), "base", true);
    const grassMat = applyFarEdgeFade(std(0x2e5324, 0.94, 0.0), "grass", false);
    const asphaltMat = applyFarEdgeFade(std(0x282d31, 0.92, 0.02), "road", false);
    const graniteDark = applyFarEdgeFade(std(0x3f464a, 0.82, 0.05), "dark", false);
    const seawallMat = applyFarEdgeFade(std(0x888e8c, 0.84, 0.03), "seawall", false);
    const walkwayPave = applyFarEdgeFade(std(0x8e9390, 0.84, 0.02), "walk", false);

    mats = {
      westGlass, eastGlass, bridgeGlass, legcoOffGlass, legcoLowGlass, drumGlass, lobbyGlass, ceoGlass,
      portalSilver: std(0xebeff1, 0.36, 0.22),
      portalInnerLouverMat: std(0x384046, 0.42, 0.48),
      soffitMat: std(0x9a9f9b, 0.50, 0.24),
      colSoffitMat: std(0xd8dde0, 0.38, 0.26),
      ceoFrameMat: std(0xeef2f4, 0.34, 0.22),
      aluBright: std(0xd4dade, 0.34, 0.46),
      aluMidDark: std(0x424a50, 0.40, 0.48),
      aluDark: std(0x1b2126, 0.42, 0.48),
      corrugatedDarkMat: std(0x202529, 0.46, 0.40),
      whiteTrim: std(0xf0f2f4, 0.38, 0.14),
      bronzeFin: std(0x645c56, 0.40, 0.40),
      concreteMat: std(0xb2b4ac, 0.86, 0.02),
      graniteBase,
      graniteLight: std(0xa4a8a5, 0.84, 0.02),
      graniteColMat: std(0xb4b7b4, 0.82, 0.02),
      graniteDark,
      graniteStep: std(0x989c99, 0.84, 0.02),
      seawallMat,
      walkwayPave,
      asphaltMat,
      roofDeckMat: std(0x80878b, 0.82, 0.06),
      solarMat: std(0x162230, 0.30, 0.48),
      grassMat,
      roofGrassMat: std(0x315726, 0.94, 0.0),
      hedgeMat: std(0x1a3814, 0.94, 0.0),
      pondWater: std(0x122629, 0.10, 0.28),
      timberChamberMat: std(0xc6895a, 0.56, 0.04),
      woodDeckMat: std(0x644936, 0.80, 0.02),
      tunnelDarkMat: std(0x070a0d, 0.96, 0.0),
      interiorTimberMat: std(0xb57c4b, 0.62, 0.04),
      goldMat: std(0xdcb14a, 0.32, 0.72),
      canopyMat: std(0x4c5257, 0.40, 0.36),
      setNight: () => {},
    };
  }

  // =========================================================================
  // GEOMETRY HELPERS
  // =========================================================================
  const unitBox = new T.BoxGeometry(1, 1, 1);
  function addBox(parent, mat, x, y, z, w, h, d, ry = 0) {
    const m = new T.Mesh(unitBox, mat);
    m.position.set(x, y, z);
    m.scale.set(w, h, d);
    if (ry) m.rotation.y = ry;
    m.castShadow = true;
    m.receiveShadow = true;
    parent.add(m);
    return m;
  }

  function addPolyPrism(parent, mat, pts, y0, height) {
    const shape = new T.Shape();
    pts.forEach(([px, pz], idx) => {
      if (idx === 0) shape.moveTo(px, -pz);
      else shape.lineTo(px, -pz);
    });
    shape.closePath();
    const g = new T.ExtrudeGeometry(shape, { depth: height, bevelEnabled: false });
    g.rotateX(-PI / 2);
    const m = new T.Mesh(g, mat);
    m.position.y = y0;
    m.castShadow = true;
    m.receiveShadow = true;
    parent.add(m);
    return m;
  }

  function addCyl(parent, mat, x, y, z, rTop, rBot, h, segs = 24, openEnded = false) {
    const g = new T.CylinderGeometry(rTop, rBot, h, segs, 1, openEnded);
    const m = new T.Mesh(g, mat);
    m.position.set(x, y, z);
    m.castShadow = !openEnded;
    m.receiveShadow = true;
    parent.add(m);
    return m;
  }

  // Park ground elevation function y(x, z): continuous sloped "Green Carpet" from CGO portal to Harbour seawall.
  // Lung Wo Road corridor (z = -98..-124) is spanned cleanly by the central landscaped green bridge (x = -44..+25).
  function parkElevation(x, z) {
    if (z > 36) {
      if (z < 76) return 0.25 + 2.15 * Math.sin(((z - 36) / 40) * (PI / 2));
      if (z < 96) return 2.40;
      if (z < 108) return 2.40 * (1 - (z - 96) / 12);
      return 0.06;
    }
    if (z > -152 && z < -72 && x > -52 && x < 34) {
      const tz = Math.cos(((z + 111) / 40) * (PI / 2));
      const bump = Math.max(0, tz) ** 1.4;
      let sx = 1.0;
      if (x < -42) sx = Math.max(0, (x + 52) / 10);
      else if (x > 24) sx = Math.max(0, (34 - x) / 10);
      return 0.25 + 3.85 * bump * sx;
    }
    return 0.25;
  }

  // =========================================================================
  // 1. CENTRAL GOVERNMENT OFFICES (政府總部 · "DOOR ALWAYS OPEN" 門常開)
  // Photo-calibrated portal H:W ~ 1.12:1, West Wing x=-76.5..-37.0 (39.5m), East Wing steps proudly east past bridge!
  // =========================================================================
  // 1A. West Wing Main Tower (x = -76.5..-37.0 = 39.5m wide, z = 37.7..106.0)
  addBox(cgo, mats.westGlass, -59.95, H_TOTAL / 2, 68.2, 33.1, H_TOTAL, 61.0);
  // South extension starts cleanly ABOVE ground floor (y = 6.2..H_TOTAL) and inset >= 5cm from portalSilver jamb (x=-37.0, z=98.9) -> ZERO flicker!
  addBox(cgo, mats.westGlass, -46.53, (6.2 + H_TOTAL) / 2, 102.475, 18.94, H_TOTAL - 6.2, 7.05);
  // Crisp deep dark vertical reveal slot separating luminous snow-white inverted-L frame from West Wing glass (ref 14/23/26!)
  addBox(cgo, mats.aluDark, -43.3, H_LINTEL / 2, 68.2, 1.25, H_LINTEL, 59.2);
  // Signature snow-white inverted-L portal vertical jamb (x = -42.7..-37.0, y = 0..H_LINTEL)
  addBox(cgo, mats.portalSilver, -39.85, H_LINTEL / 2, 42.1, 5.7, H_LINTEL, 9.2);
  addBox(cgo, mats.portalSilver, -39.85, H_LINTEL / 2, 94.3, 5.7, H_LINTEL, 9.2);
  addBox(cgo, mats.portalSilver, -40.15, H_LINTEL / 2, 68.2, 5.1, H_LINTEL, 43.2);
  // Recessed inner portal east face: dark horizontal metallic louvers (y = 8.4..H_SOFFIT, ref 11.jpg!) & clear base lobby
  addBox(cgo, mats.portalInnerLouverMat || mats.aluDark, -37.28, (8.4 + H_SOFFIT) / 2, 68.2, 0.56, H_SOFFIT - 8.4, 43.0);
  addBox(cgo, mats.lobbyGlass, -37.02, 4.2, 68.2, 0.16, 8.4, 43.0);
  // West Wing upper continuation above portal lintel
  addBox(cgo, mats.bridgeGlass, -40.2, (H_LINTEL + H_TOTAL) / 2, 68.2, 6.4, H_TOTAL - H_LINTEL, 61.0);
  // West Wing rooftop parapet & mechanical enclosure
  addBox(cgo, mats.aluBright, -56.75, H_TOTAL + 0.75, 68.2, 39.7, 1.5, 61.2);
  addBox(cgo, mats.roofDeckMat, -56.75, H_TOTAL + 0.08, 68.2, 38.0, 0.35, 59.6);
  addBox(cgo, mats.aluDark, -59.5, H_TOTAL + 1.2, 68.2, 24.0, 2.0, 42.0);

  // 1B. West Wing Conference Hall / Low Block (x = -88.5..-76.5, z = 37.9..83.3, H = 24.5m)
  addBox(cgo, mats.westGlass, -82.5, H_CONF / 2, 60.6, 12.0, H_CONF, 45.4);
  addBox(cgo, mats.whiteTrim, -82.5, H_CONF + 0.42, 60.6, 12.4, 0.85, 45.8);
  addBox(cgo, mats.roofGrassMat, -82.5, H_CONF + 0.90, 60.6, 10.6, 0.24, 43.2);
  if (far) {
    for (let zf = 40; zf <= 81; zf += 4.5) {
      addBox(cgo, mats.aluBright, -88.65, H_CONF / 2, zf, 0.35, H_CONF, 0.28);
    }
  }

  // 1C. East Wing Tower (23.6m x 57.0m rotated -13.5 deg, z_local = -22.5..+34.5 so north end clears LegCo south louver box by 12m! ref 01/14/22/24.jpg!)
  const ewGroup = new T.Group();
  ewGroup.name = "cgo_east_wing";
  ewGroup.position.set(EW_X, 0, EW_Z);
  ewGroup.rotation.y = EW_RY;
  cgo.add(ewGroup);
  // Main obsidian ink-black tower above 2-tier portico (y = 11.2..H_SOFFIT, z_local = -22.5..+34.5 -> center +6.0, depth 57.0!)
  addBox(ewGroup, mats.eastGlass, 0, (11.2 + H_SOFFIT) / 2, 6.0, 23.6, H_SOFFIT - 11.2, 57.0);
  // 2F Clerestory glazed mezzanine band between upper granite piers (y = 8.75..11.25m, meets piers & tower cleanly -> ZERO daylight crack! ref 22.jpg!)
  addBox(ewGroup, mats.eastGlass, -0.25, 10.0, 6.0, 21.7, 2.50, 55.2);
  // Solid dark mezzanine bulkhead closing hollow portico ceiling cavity behind charcoal fascia (y = 5.48..8.92m -> ZERO gaps crack, ZERO flicker!)
  addBox(ewGroup, mats.aluDark, 5.10, 7.20, 6.0, 10.30, 3.44, 55.0);
  // Ground-floor deeply recessed clear-glazed entrance lobby (x_east = +8.5, ref 22.jpg!)
  addBox(ewGroup, mats.lobbyGlass, 8.52, 2.75, 6.0, 0.14, 5.5, 52.0);
  addBox(ewGroup, mats.eastGlass, -5.8, 4.4, 6.0, 11.8, 8.8, 55.6); // West/inner structural core behind recessed lobby
  // Structural pale granite entrance piers running full portico height (y = 0..11.2m) + CONTINUOUS HORIZONTAL HEADER TIE-BEAM (Fixes #6, ref 22.jpg!)
  for (const zi of [-20.5, -13.0, -5.5, 2.0, 9.5, 17.0, 24.5, 31.5]) {
    addBox(ewGroup, mats.graniteLight, 11.35, 5.6, zi, 1.35, 11.2, 1.50);
  }
  addBox(ewGroup, mats.graniteLight, 11.35, 11.15, 6.0, 1.52, 1.25, 57.4); // Continuous granite header tie-beam tying all pier tops cleanly!
  // Upper portico dark charcoal fascia band flush between piers (y = 5.5..8.8m, ref 22.jpg!)
  addBox(ewGroup, mats.aluDark, 10.85, 7.15, 6.0, 1.35, 3.3, 55.8);
  // Sleek cantilevered white entrance canopy (y = 5.55m) with slender white columns (ref 22.jpg!)
  addBox(ewGroup, mats.whiteTrim, 13.35, 5.55, 6.0, 5.2, 0.46, 52.0);
  for (const zi of [-18.5, -6.5, 5.5, 17.5, 29.5]) {
    addCyl(ewGroup, mats.whiteTrim, 15.45, 2.75, zi, 0.15, 0.15, 5.5, 12);
  }
  // Roof parapet of East Wing exposed roof deck
  addBox(ewGroup, mats.aluDark, 0, H_SOFFIT + 0.50, 14.0, 23.8, 1.0, 41.0);
  addBox(ewGroup, mats.roofDeckMat, 0, H_SOFFIT + 0.12, 14.0, 22.0, 0.35, 39.0);

  // 1C-N. East Wing North Flush Support Tower (x = 27.0..41.8, z = 37.8..60.5, y = 0..H_SOFFIT+0.08):
  // Meets High Block north soffit 100% FLUSH at z = 37.8 (Fixes F[26], ref 23/14/26.jpg) while staying strictly west of LegCo Office SW (43.1, 43.1) & 24.jpg louver box sightline!
  addBox(cgo, mats.eastGlass, 34.4, (H_SOFFIT + 0.08) / 2, 49.15, 14.8, H_SOFFIT + 0.08, 22.7);

  // 1D. High Block Portal Bridge ("門常開" Upper Span, y = 75.5..98.5m; north bridge east edge x = +41.8 sits 100% FLUSH atop East Wing North Tower while East Wing south steps proudly east!)
  const SOFF_T = 0.45;
  const LINT_Y0 = H_SOFFIT + SOFF_T;
  const LINT_H = H_LINTEL - LINT_Y0;
  // Continuous warm-grey soffit underside framing the 3:1 sky-court on all 4 sides (ref 11/23/26.jpg — #2 CONFIRMED!)
  addBox(cgo, mats.soffitMat, -0.45, H_SOFFIT + SOFF_T / 2, 48.9, 84.5, SOFF_T, 22.2);   // North soffit (x=-42.7..+41.8, z=37.8..60.0)
  addBox(cgo, mats.soffitMat, -0.95, H_SOFFIT + SOFF_T / 2, 87.6, 83.5, SOFF_T, 22.2);  // South soffit (x=-42.7..+40.8, z=76.5..98.7)
  addBox(cgo, mats.soffitMat, -38.6, H_SOFFIT + SOFF_T / 2, 68.25, 8.2, SOFF_T, 16.5);  // West sky-court soffit return
  const eastBridgePoly = [[22.0, 59.9], [41.8, 59.9], [40.8, 76.6], [18.5, 76.6]];
  addPolyPrism(cgo, mats.soffitMat, eastBridgePoly, H_SOFFIT, SOFF_T);
  // Snow-white inverted-L lintel band sitting cleanly ABOVE soffit (ZERO coplanar bottom faces!)
  addBox(cgo, mats.portalSilver, -0.45, LINT_Y0 + LINT_H / 2, 48.8, 84.5, LINT_H, 22.6);
  addBox(cgo, mats.portalSilver, -0.95, LINT_Y0 + LINT_H / 2, 87.7, 83.5, LINT_H, 22.6);
  addPolyPrism(cgo, mats.portalSilver, eastBridgePoly, LINT_Y0, LINT_H);
  // North & South Bridge upper glazed storeys (y = H_LINTEL..H_TOTAL) with TRUE OPEN-SKY STRUCTURAL GRID CUTOUT through BOTH bridges (x = -26.0..-10.5, y = 91.2..98.5, Fixes findings[22], ref 14/01.jpg!)
  const H_CUT = 91.2;
  addBox(cgo, mats.bridgeGlass, -0.45, (H_LINTEL + H_CUT) / 2, 48.9, 84.3, H_CUT - H_LINTEL, 22.0);
  addBox(cgo, mats.bridgeGlass, -34.35, (H_CUT + H_TOTAL) / 2, 48.9, 16.7, H_TOTAL - H_CUT, 22.0);
  addBox(cgo, mats.bridgeGlass, 15.65, (H_CUT + H_TOTAL) / 2, 48.9, 52.3, H_TOTAL - H_CUT, 22.0);
  // South Bridge splits identically around x = -26.0..-10.5 above H_CUT so BRIGHT OPEN BLUE SKY shines straight through the structural grid!
  addBox(cgo, mats.bridgeGlass, -0.95, (H_LINTEL + H_CUT) / 2, 87.6, 83.3, H_CUT - H_LINTEL, 22.0);
  addBox(cgo, mats.bridgeGlass, -34.35, (H_CUT + H_TOTAL) / 2, 87.6, 16.7, H_TOTAL - H_CUT, 22.0);
  addBox(cgo, mats.bridgeGlass, 15.15, (H_CUT + H_TOTAL) / 2, 87.6, 51.3, H_TOTAL - H_CUT, 22.0);
  // Open bright-silver skeletal structural curtain-wall frame grid framing the open sky cutout (ref 14.jpg & 01.jpg!)
  for (const zf of [38.0, 59.6, 76.8, 98.5]) {
    addBox(cgo, mats.aluBright, -18.25, H_TOTAL - 0.32, zf, 15.6, 0.56, 0.45);
    addBox(cgo, mats.aluBright, -18.25, H_CUT + (H_TOTAL - H_CUT) * 0.50, zf, 15.6, 0.24, 0.30);
  }
  for (let xp = -25.2; xp <= -11.2; xp += 2.3) {
    addBox(cgo, mats.aluBright, xp, (H_CUT + H_TOTAL) / 2, 38.0, 0.16, H_TOTAL - H_CUT, 0.34);
    addBox(cgo, mats.aluBright, xp, (H_CUT + H_TOTAL) / 2, 98.5, 0.16, H_TOTAL - H_CUT, 0.34);
    addBox(cgo, mats.aluBright, xp, H_TOTAL - 0.32, 48.8, 0.16, 0.32, 21.6);
  }
  // Splayed East Bridge Connector glazing (normalize ExtrudeGeometry world-m UVs to 0..1!)
  const eastBridgeGlass = addPolyPrism(cgo, mats.bridgeGlass, eastBridgePoly, H_LINTEL, H_TOTAL - H_LINTEL);
  {
    const uv = eastBridgeGlass.geometry.attributes.uv;
    for (let i = 0; i < uv.count; i++) {
      uv.setXY(i, uv.getX(i) / 48.0, uv.getY(i) / (H_TOTAL - H_LINTEL));
    }
    uv.needsUpdate = true;
  }
  // Roof parapets & deck (split cleanly around the open-sky cutout x = -26.0..-10.5!)
  addBox(cgo, mats.aluBright, -34.35, H_TOTAL + 0.65, 37.9, 16.9, 1.3, 0.65);
  addBox(cgo, mats.aluBright, 15.65, H_TOTAL + 0.65, 37.9, 52.5, 1.3, 0.65);
  addBox(cgo, mats.aluBright, -34.35, H_TOTAL + 0.65, 59.9, 16.9, 1.3, 0.65);
  addBox(cgo, mats.aluBright, 15.65, H_TOTAL + 0.65, 59.9, 52.5, 1.3, 0.65);
  addBox(cgo, mats.aluBright, -34.35, H_TOTAL + 0.65, 76.6, 16.9, 1.3, 0.65);
  addBox(cgo, mats.aluBright, 15.15, H_TOTAL + 0.65, 76.6, 51.5, 1.3, 0.65);
  addBox(cgo, mats.aluBright, -34.35, H_TOTAL + 0.65, 98.7, 16.9, 1.3, 0.65);
  addBox(cgo, mats.aluBright, 15.15, H_TOTAL + 0.65, 98.7, 51.5, 1.3, 0.65);
  addBox(cgo, mats.roofDeckMat, -34.35, H_TOTAL + 0.08, 48.9, 16.2, 0.35, 20.8);
  addBox(cgo, mats.roofDeckMat, 15.65, H_TOTAL + 0.08, 48.9, 51.6, 0.35, 20.8);
  addBox(cgo, mats.roofDeckMat, -34.35, H_TOTAL + 0.08, 87.6, 16.2, 0.35, 20.8);
  addBox(cgo, mats.roofDeckMat, 15.15, H_TOTAL + 0.08, 87.6, 50.6, 0.35, 20.8);

  // 1E. CGO South-East Rectangular Vertical-Louvered Vehicular Ramp Block & White Link Box (ref 22.jpg left!)
  const seRampGroup = new T.Group();
  seRampGroup.name = "cgo_se_ramp_block";
  cgo.add(seRampGroup);
  addBox(seRampGroup, mats.aluDark, 70.5, 7.0, 107.5, 30.2, 4.6, 21.2);
  addBox(seRampGroup, mats.concreteMat, 70.5, 9.55, 107.5, 31.2, 0.75, 22.2);
  addBox(seRampGroup, mats.concreteMat, 70.5, 4.55, 107.5, 31.2, 0.65, 22.2);
  addBox(seRampGroup, mats.concreteMat, 63.0, 2.25, 107.5, 16.0, 4.5, 22.0);
  addBox(seRampGroup, mats.concreteMat, 84.9, 2.25, 107.5, 2.4, 4.5, 22.0);
  addBox(seRampGroup, mats.tunnelDarkMat || mats.aluDark, 77.3, 2.25, 107.5, 13.0, 4.4, 20.5);
  addBox(seRampGroup, mats.portalSilver, 50.5, 10.6, 101.5, 15.0, 1.35, 11.5);
  addBox(seRampGroup, mats.portalSilver, 57.1, 5.6, 101.5, 1.5, 11.2, 11.5);
  addBox(seRampGroup, mats.aluDark, 48.5, 5.2, 102.5, 10.5, 9.6, 9.0);

  // =========================================================================
  // 2. LEGISLATIVE COUNCIL COMPLEX (立法會綜合大樓 · 2024 completed 14-storey Office Block!)
  // Verified from 01.jpg (2024-09), 06.jpg (2022-11), 09.jpg (2020-04), 12.jpg, 13.jpg, 20.jpg, 21.jpg, 24.jpg, 25.jpg
  // =========================================================================
  const legcoRoot = new T.Group();
  legcoRoot.name = "legco_frame";
  legcoRoot.position.set(DRUM_X, 0, DRUM_Z);
  legcoRoot.rotation.y = LEGCO_RY;
  legco.add(legcoRoot);

  // 2A. Circular Chamber Drum — Ground Colonnade ("鼓底", y = 0..5.5m; flamed granite columns + bright satin silver ceiling!)
  addCyl(legcoRoot, mats.lobbyGlass, 0, 2.75, 0, 16.5, 16.5, 5.5, 40, true);
  addCyl(legcoRoot, mats.colSoffitMat || mats.soffitMat, 0, 5.48, 0, DRUM_R + 0.3, DRUM_R + 0.3, 0.56, 56);
  for (let i = 0; i < 12; i++) {
    const ang = -PI * 0.08 + (i / 11) * PI * 1.38;
    const cx = Math.cos(ang) * 21.3, cz = -Math.sin(ang) * 21.3;
    addCyl(legcoRoot, mats.graniteColMat || mats.concreteMat, cx, 2.65, cz, 0.88, 0.90, 5.3, 18);
  }

  // 2B. Glazed Cylindrical Outer Chamber Envelope (y = 5.7..21.2m, R = 23.7m, crystal-clear low-reflection glazing!)
  const drumCylGeo = new T.CylinderGeometry(DRUM_R, DRUM_R, 15.5, 56, 1, true);
  const drumCylMesh = new T.Mesh(drumCylGeo, mats.drumGlass);
  drumCylMesh.position.y = 13.45;
  drumCylMesh.castShadow = false;
  drumCylMesh.receiveShadow = true;
  legcoRoot.add(drumCylMesh);

  if (far) {
    const finGeo = new T.BoxGeometry(0.11, 15.5, 0.54);
    const finInst = new T.InstancedMesh(finGeo, mats.aluBright, 40);
    const dm = new T.Object3D();
    for (let i = 0; i < 40; i++) {
      const a = (i / 40) * PI * 2;
      dm.position.set(Math.cos(a) * (DRUM_R + 0.24), 13.45, -Math.sin(a) * (DRUM_R + 0.24));
      dm.rotation.set(0, a + PI / 2, 0);
      dm.updateMatrix();
      finInst.setMatrixAt(i, dm.matrix);
    }
    finInst.instanceMatrix.needsUpdate = true;
    legcoRoot.add(finInst);
    addCyl(legcoRoot, mats.timberChamberMat, 0, 13.1, 0, 18.8, 16.2, 14.6, 28);
    addCyl(legcoRoot, mats.canopyMat, 0, 22.3, 0, 27.6, 26.8, 1.15, 32);
    addCyl(legcoRoot, mats.aluBright, 0, 24.1, 0, 20.6, 21.4, 2.0, 28);
  }
  // Translucent central skylight oculus dome inside canopy collar
  addCyl(legcoRoot, mats.lobbyGlass, 0, 25.15, 0, 9.0, 9.2, 0.48, 24);

  // 2C. South Council Block Linear Wing (y = 0..18.6m — BRIGHT translucent silver-grey glazing + light silver-white fins per ref 14/23/26!)
  addBox(legcoRoot, mats.legcoLowGlass, -4.5, (5.0 + 18.6) / 2, 43.0, 36.2, 13.6, 84.0);
  addBox(legcoRoot, mats.lobbyGlass, -4.5, 2.5, 43.0, 33.4, 5.0, 82.0);
  addBox(legcoRoot, mats.portalSilver, -22.7, 19.0, 43.0, 0.72, 1.15, 84.6);
  addBox(legcoRoot, mats.portalSilver, -4.5, 19.0, 85.1, 36.8, 1.15, 0.72);
  addBox(legcoRoot, mats.portalSilver, 13.7, 19.0, 43.0, 0.72, 1.15, 84.6);
  addBox(legcoRoot, mats.whiteTrim, -22.75, 19.62, 43.0, 0.80, 0.24, 84.8);
  addBox(legcoRoot, mats.roofDeckMat, -4.5, 18.65, 43.0, 35.2, 0.25, 82.6);
  addBox(legcoRoot, mats.roofGrassMat, -5.0, 18.88, 46.0, 29.0, 0.28, 66.0);

  // 2D. LegCo 14-Storey Office Block (H = 61.0m matching 2024-09 ref 01.jpg, TRUE DEEP 2-STOREY 7.6m x 6.8m RECESSED EAST SKY-GARDEN ref 06.jpg!)
  // Upper overhanging ink-black main slab (y = 27.4..61.0m, x = 12.6..34.0 = 21.4m wide!)
  addBox(legcoRoot, mats.legcoOffGlass, 23.3, (27.4 + H_LEGCO_OFF) / 2, 48.0, 21.4, H_LEGCO_OFF - 27.4, 94.0);
  // TRUE deeply recessed 2-storey East Sky-Garden open cavity (y = 19.8..27.4m, cut 6.8m INWARD to x = 27.2! Fixes #12, ref 06.jpg!)
  addBox(legcoRoot, mats.legcoOffGlass, 19.9, 23.6, 48.0, 14.6, 7.6, 92.4);
  addBox(legcoRoot, mats.aluDark, 30.6, 27.26, 48.0, 6.8, 0.28, 93.6);     // Deep shadowed dark overhanging cavity soffit!
  addBox(legcoRoot, mats.concreteMat, 30.8, 19.82, 48.0, 7.2, 0.24, 93.6); // Recessed terrace deck slab
  // Lower 4-storey podium (y = 6.4..19.8m, x = 12.6..34.5 beneath sky-garden terrace! ref 06.jpg & 21.jpg)
  addBox(legcoRoot, mats.legcoOffGlass, 23.55, (6.4 + 19.8) / 2, 48.0, 21.9, 13.4, 94.0);
  // Ground-floor recessed East Entrance & dark corrugated bamboo porch (ref 21.jpg!)
  addBox(legcoRoot, mats.legcoOffGlass, 19.8, 3.2, 48.0, 13.6, 6.4, 92.0); // Inner structural west core
  addBox(legcoRoot, mats.lobbyGlass, 29.8, 3.2, 33.0, 0.14, 6.4, 42.0);    // North-east transparent glazed entrance lobby (z=12..54)
  addBox(legcoRoot, mats.corrugatedDarkMat || mats.aluDark, 27.6, 3.2, 69.5, 0.5, 6.4, 31.0); // Recessed dark corrugated bamboo wall (z=54..85)
  addBox(legcoRoot, mats.corrugatedDarkMat || mats.aluDark, 33.0, 3.2, 87.6, 5.2, 6.4, 5.2);  // South corrugated corner flank (ref 21.jpg left!)
  // Bold pure-white cantilevered L-portal East Entrance canopy (y = 5.88..6.76 -> cleanly above groundAt +6m cutoff! Fixes F[23]!) + bold SE corner pier (ref 21.jpg!)
  addBox(legcoRoot, mats.whiteTrim, 32.8, 6.32, 49.0, 7.2, 0.88, 74.0);
  addBox(legcoRoot, mats.whiteTrim, 35.8, 3.35, 85.2, 1.15, 6.7, 1.35);  // Iconic SE white corner portal pier (ref 21.jpg!)
  addBox(legcoRoot, mats.aluDark, 35.4, 2.94, 53.5, 0.85, 5.88, 0.85);   // Single recessed dark structural pier mid-porch (ref 21.jpg!)
  // Upper-canopy dark planter parapet base for rooftop bamboo terrace (z = 16..58, y = 6.76..8.00m, bamboo roots embedded inside! ref 21.jpg!)
  addBox(legcoRoot, mats.aluDark, 33.8, 7.38, 37.0, 4.8, 1.24, 42.0);
  // Upper south projecting deep dark backing for FULL-HEIGHT WIDE WHITE VERTICAL LOUVER BOX (x = 17.8..34.0 = 16.2m wide, y = 26.5..H_LEGCO_OFF FLUSH WITH ROOF! Fixes #3, ref 24.jpg!)
  addBox(legcoRoot, mats.tunnelDarkMat || mats.aluDark, 25.9, (26.5 + H_LEGCO_OFF) / 2, 95.35, 16.2, H_LEGCO_OFF - 26.5, 0.90);
  // Subtle matte slate-grey vertical architectural core articulation strips at NE & SE corner flanks (NO phantom white patches! Fixes findings[21]!)
  addBox(legcoRoot, mats.aluMidDark, 34.06, (27.4 + H_LEGCO_OFF) / 2, 3.2, 0.24, H_LEGCO_OFF - 27.4, 3.8);
  addBox(legcoRoot, mats.aluMidDark, 34.06, (27.4 + H_LEGCO_OFF) / 2, 93.4, 0.24, H_LEGCO_OFF - 27.4, 3.0);
  // Roof parapet & deck
  addBox(legcoRoot, mats.aluDark, 23.3, H_LEGCO_OFF + 0.50, 48.0, 21.6, 1.0, 94.3);
  addBox(legcoRoot, mats.roofDeckMat, 23.3, H_LEGCO_OFF + 0.10, 48.0, 20.0, 0.35, 92.2);

  // =========================================================================
  // 3. CHIEF EXECUTIVE'S OFFICE (行政長官辦公室 · ref 10/19/29)
  // 2-step terraced east skyline (19.jpg) + snow-white north box + sleek thin canopy + warm timber atrium (29.jpg)!
  // =========================================================================
  // Main rectilinear core volumes with clean 2-step terraced east roofline (South 26.5m, Central+North-East 23.6m, North Portal 25.0m — ref 19/29.jpg!)
  const H_CEO_S = 26.5, H_CEO_MID = 23.6, H_CEO_N = 25.0;
  addBox(ceo, mats.westGlass, CEO_X, H_CEO_S / 2, 0.6, CEO_W - 1.6, H_CEO_S - 1.0, 25.2);             // South tall wing (z=-12..+13.2)
  addBox(ceo, mats.westGlass, CEO_X - 1.2, H_CEO_MID / 2, -18.8, CEO_W - 4.0, H_CEO_MID - 1.0, 14.0); // Central terraced wing
  addBox(ceo, mats.westGlass, CEO_X, H_CEO_N / 2, -39.5, CEO_W - 1.6, H_CEO_N - 1.0, 28.0);           // North wing behind atrium
  // Iconic North Harbour-facing overhanging SNOW-WHITE rectangular portal box (ref 29.jpg!)
  const northZ = CEO_Z - CEO_D / 2; // -60.15
  addBox(ceo, mats.ceoFrameMat, CEO_X, H_CEO_N - 1.10, northZ + 11.2, CEO_W + 0.4, 2.2, 22.4);
  addBox(ceo, mats.ceoFrameMat, CEO_X - CEO_W / 2 + 1.05, H_CEO_N / 2, northZ + 11.2, 2.1, H_CEO_N, 22.4);
  addBox(ceo, mats.ceoFrameMat, CEO_X + CEO_W / 2 - 1.05, H_CEO_N / 2, northZ + 11.2, 2.1, H_CEO_N, 22.4);
  // Recessed deep dark-charcoal inner surround frame inside the snow-white north box (ref 29.jpg!)
  addBox(ceo, mats.aluDark, CEO_X, H_CEO_N - 2.85, northZ + 5.0, CEO_W - 4.2, 1.35, 3.2);
  addBox(ceo, mats.aluDark, CEO_X - CEO_W / 2 + 2.85, H_CEO_N / 2 - 0.6, northZ + 5.0, 1.55, H_CEO_N - 3.0, 3.2);
  addBox(ceo, mats.aluDark, CEO_X + CEO_W / 2 - 2.85, H_CEO_N / 2 - 0.6, northZ + 5.0, 1.55, H_CEO_N - 3.0, 3.2);
  // Crystal-clear point-fixed spider-glazed ceremonial atrium curtain wall (at z = northZ + 3.85!)
  addBox(ceo, mats.ceoGlass, CEO_X, H_CEO_N / 2 - 0.5, northZ + 3.85, CEO_W - 7.2, H_CEO_N - 4.8, 0.16);
  // Warm honey-timber interior ceremonial ceiling & rear atrium wall clearly glowing behind clear glass (ref 29.jpg!)
  addBox(ceo, mats.interiorTimberMat || mats.timberChamberMat, CEO_X, H_CEO_N - 3.7, northZ + 8.6, CEO_W - 7.6, 0.45, 9.2);
  addBox(ceo, mats.interiorTimberMat || mats.timberChamberMat, CEO_X, H_CEO_N / 2 - 0.5, northZ + 12.6, CEO_W - 7.6, H_CEO_N - 5.2, 0.5);
  // SLEEK THIN cantilevered white entrance canopy (0.42m thin, NO chunky solid wall foot on right! ref 29.jpg!)
  addBox(ceo, mats.ceoFrameMat, CEO_X + 1.4, 5.75, northZ - 1.2, 21.8, 0.42, 10.2);
  addBox(ceo, mats.aluDark, CEO_X + 1.4, 2.75, northZ + 4.4, 18.6, 5.5, 2.2); // Recessed dark vestibule framing
  addCyl(ceo, mats.aluDark, CEO_X + 10.6, 2.8, northZ - 3.8, 0.20, 0.20, 5.6, 12);
  addCyl(ceo, mats.aluDark, CEO_X - 7.6, 2.8, northZ + 1.2, 0.20, 0.20, 5.6, 12);
  // Deep dark reveal slot separating snow-white north wall from West bronze louver bay (ref 29.jpg!)
  addBox(ceo, mats.aluDark, CEO_X - CEO_W / 2 + 0.45, 14.8, northZ + 22.8, 1.2, 16.4, 1.1);
  // Crisp snow-white architectural bottom plinth & CONTINUOUS top cornice beam cleanly capping ALL West & East louvers (Fixes #9 + findings[20], ref 19/29.jpg!)
  addBox(ceo, mats.ceoFrameMat, CEO_X - CEO_W / 2 + 0.55, 5.6, CEO_Z + 12.0, 1.25, 2.1, 48.0);
  addBox(ceo, mats.aluDark, CEO_X - CEO_W / 2 + 1.1, 2.3, CEO_Z + 12.0, 1.4, 4.6, 47.0);
  addBox(ceo, mats.ceoFrameMat, CEO_X, H_CEO_S - 0.85, 0.6, CEO_W + 0.2, 1.7, 25.6);            // South step white roof fascia (y=24.8..26.5)
  addBox(ceo, mats.ceoFrameMat, CEO_X + 0.65, H_CEO_MID - 0.75, -24.8, CEO_W - 1.1, 1.5, 26.4); // Central+NE lower step white roof fascia (inset from west louver backing -> ZERO white strip!)
  addBox(ceo, mats.aluDark, CEO_X - CEO_W / 2 + 0.28, 14.80, -12.9, 0.36, 16.16, 47.4);         // Full-height dark backing wall cleanly above plinth (6.72) up into cornice underside (22.88) -> ZERO white strip & ZERO flicker! (Fixes F[29]!)
  addBox(ceo, mats.ceoFrameMat, CEO_X - CEO_W / 2 - 0.08, 23.85, -12.5, 2.0, 2.3, 50.2);       // Continuous West roof cornice cleanly overlapping ALL bronze louver tops (ZERO comb teeth!)
  addBox(ceo, mats.ceoFrameMat, CEO_X, H_CEO_S / 2, CEO_Z + CEO_D / 2 - 1.0, CEO_W, H_CEO_S, 2.0);
  // East base white-capped horizontal fascia & sloped plinth overlooking the sunken lily pond (FLUSH inside z=+12.0 so ZERO floating box at 240°! Fixes findings[19], ref 10.jpg!)
  addBox(ceo, mats.ceoFrameMat, CEO_X + CEO_W / 2 - 0.2, 4.6, -12.5, 1.2, 2.2, 49.0);
  addBox(ceo, mats.whiteTrim, CEO_X + CEO_W / 2 + 1.05, 1.95, -14.0, 0.85, 1.05, 44.0);
  addBox(ceo, mats.concreteMat, CEO_X + CEO_W / 2 + 1.05, 0.72, -14.0, 0.90, 1.45, 44.0);
  if (far) {
    for (let zf = -36; zf <= 10; zf += 2.6) {
      addBox(ceo, mats.bronzeFin, CEO_X - CEO_W / 2 - 0.22, 14.6, zf, 0.62, 16.0, 0.16);
      addBox(ceo, mats.aluBright, CEO_X + CEO_W / 2 + 0.22, 13.8, zf, 0.45, 18.0, 0.14);
    }
  }
  // Rooftop skylight louvers & solar panel arrays (clean vertical separation >= 5cm -> ZERO flicker!)
  addBox(ceo, mats.roofDeckMat, CEO_X, H_CEO_N - 0.16, -39.5, CEO_W - 2.2, 0.22, 26.0);
  addBox(ceo, mats.roofDeckMat, CEO_X, H_CEO_S - 0.16, 0.6, CEO_W - 2.2, 0.22, 24.0);
  addBox(ceo, mats.whiteTrim, CEO_X, H_CEO_N + 0.38, -44.0, 25.0, 0.44, 17.0);
  for (let row = 0; row < 4; row++) {
    addBox(ceo, mats.solarMat, CEO_X - 1.0, H_CEO_S + 0.45, -10.0 + row * 6.8, 22.0, 0.24, 4.4);
  }

  // =========================================================================
  // 4. TAMAR PARK ("GREEN CARPET" 添馬公園), CIVIC SQUARE, LILY PONDS & WATERFRONT
  // =========================================================================
  // 4A. Site Granite Ground Base Apron (extends cleanly under West Wing canopy, South 3-cypress planter & east sidewalk — ZERO floating planters on map-close.png!)
  const siteBasePoly = [
    [-90, -234], [92, -220], [114, -124], [116, 48], [114, 112],
    [92, 127], [66, 128], [40, 128], [-58, 125], [-90, 96], [-90, -104]
  ];
  if (onMap) {
    const baseShape = new T.Shape();
    siteBasePoly.forEach(([px, pz], idx) => {
      if (idx === 0) baseShape.moveTo(px, -pz);
      else baseShape.lineTo(px, -pz);
    });
    baseShape.closePath();
    const baseGeo = new T.ShapeGeometry(baseShape);
    baseGeo.rotateX(-PI / 2);
    const baseMesh = new T.Mesh(baseGeo, mats.graniteBase);
    baseMesh.position.y = 0.04;
    baseMesh.receiveShadow = true;
    baseMesh.renderOrder = -1;
    ground.add(baseMesh);
  } else {
    addPolyPrism(ground, mats.graniteBase, siteBasePoly, -0.18, 0.28);
  }

  // CEO Granite arrival court
  addBox(ground, mats.graniteLight, CEO_X, 0.18, northZ - 7.5, CEO_W + 5.0, 0.18, 15.0);

  // 4B. Continuous Sculpted Sloped "Green Carpet" Lawn Mesh (with layered emerald-olive subtropical turf shader in close!)
  function buildGreenCarpet() {
    const strips = [
      { x0: -35, x1: 20, z0: 36, z1: 96.3, nx: 12, nz: 16 },
      { x0: -28, x1: 16, z0: -78, z1: 38, nx: 10, nz: 22 },
      { x0: -44, x1: 25, z0: -146, z1: -76, nx: 14, nz: 20 },
      { x0: -78, x1: 78, z0: -222, z1: -134, nx: 18, nz: 16 },
    ];
    for (const s of strips) {
      const g = new T.PlaneGeometry(s.x1 - s.x0, s.z1 - s.z0, far ? Math.ceil(s.nx / 2) : s.nx, far ? Math.ceil(s.nz / 2) : s.nz);
      g.rotateX(-PI / 2);
      const pos = g.attributes.position;
      const cx = (s.x0 + s.x1) / 2, cz = (s.z0 + s.z1) / 2;
      for (let i = 0; i < pos.count; i++) {
        const wx = pos.getX(i) + cx;
        const wz = pos.getZ(i) + cz;
        pos.setY(i, parkElevation(wx, wz));
      }
      g.computeVertexNormals();
      const m = new T.Mesh(g, mats.grassMat);
      m.position.set(cx, 0, cz);
      m.receiveShadow = true;
      park.add(m);
    }
    addBox(park, mats.grassMat, -43, 0.24, -68, 22, 0.28, 18);
  }
  buildGreenCarpet();

  // Wide flamed-granite portal steps descending from CGO Portal Green Carpet to Harcourt Rd plaza (tri-planar stone!)
  for (let i = 0; i < 8; i++) {
    const yy = 2.25 - i * 0.28;
    addBox(ground, mats.graniteStep, -8, yy / 2, 97 + i * 1.45, 50, yy, 1.5);
  }

  // 4C. East Wing Forecourt / Civic Square (single clean granite disc + 3 crisp concentric dark granite rings, rOut=15.6 leaving generous curb margin for guardhouse! Fixes F[5] + flicker #1!)
  const fcRingMat = mats.civicRingDark || mats.graniteDark;
  const fcPaveMat = mats.civicPave || mats.graniteLight;
  addCyl(ground, fcPaveMat, FC_X, 0.16, FC_Z, 16.6, 16.6, 0.16, 48);
  for (const [rIn, rOut] of [[14.7, 15.6], [9.8, 10.6], [5.2, 5.9]]) {
    const rg = new T.RingGeometry(rIn, rOut, 48);
    rg.rotateX(-PI / 2);
    const rm = new T.Mesh(rg, fcRingMat);
    rm.position.set(FC_X, 0.276, FC_Z);
    rm.receiveShadow = true;
    ground.add(rm);
  }
  addCyl(ground, mats.graniteStep, FC_X, 0.36, FC_Z, 3.85, 4.05, 0.42, 36);

  // 4D. Tamar Park Sunken Reflection Lily Pond Canyon (x=-49..-33.5, UNINTERRUPTED east of CEO Office!) & Flamed-Granite Amphitheatre Stage (x=-32..-15.5!)
  // West dark mirror reflecting moat hugging CEO Office east sloped plinth (ref 10.jpg left!)
  const pondWestPoly = [
    [-49.2, 14.0], [-44.0, 14.0], [-43.6, -6.0], [-44.2, -26.0],
    [-43.8, -50.0], [-49.2, -50.0]
  ];
  // East sunken mirror-reflective curvilinear lily pond running cleanly along the tall curved concrete retaining wall (ref 10.jpg center-right!)
  const pondEastPoly = [
    [-41.2, 11.0], [-33.6, 11.0], [-33.2, -8.0], [-33.4, -26.0],
    [-34.0, -48.5], [-40.2, -48.5], [-41.4, -28.0], [-41.0, -8.0]
  ];
  // Amphitheatre stage floor — FLAMED GREY GRANITE paving cleanly EAST of the Lily Pond retaining wall (center = -24.2, -23.0; ZERO overlap with lily pond!)
  const amphiPoly = [
    [-29.2, -18.5], [-28.4, -24.5], [-26.2, -28.2], [-22.4, -28.5],
    [-19.8, -24.8], [-19.6, -18.2], [-22.6, -15.4], [-26.8, -15.8]
  ];
  const pondEastMesh = addPolyPrism(park, mats.pondWater, pondEastPoly, 0.14, 0.18);
  const pondWestMesh = addPolyPrism(park, mats.pondWater, pondWestPoly, 0.14, 0.18);
  if (!onMap && typeof mats.attachPondMirror === "function") {
    mats.attachPondMirror(root, [pondEastMesh, pondWestMesh], 0.32);
  }
  addPolyPrism(park, mats.concreteMat, amphiPoly, 0.18, 0.24);
  addPolyPrism(park, mats.graniteStep, amphiPoly, 0.42, 0.12);

  // 4E. LegCo Square Stepped Terrace & Spiral Concrete Garden Ramp (far simplified; close smooth curved sweep in facades.js!)
  for (let s = 0; s < 5; s++) {
    addBox(ground, mats.graniteStep, 54.6 - s * 1.4, 0.22 + (4 - s) * 0.28, -81 - s * 4.5, 42 - s * 2, 0.32, 4.6, LEGCO_RY);
  }
  if (far) {
    for (let i = 0; i < 10; i++) {
      const a0 = PI * 0.15 + (i / 10) * PI * 1.15;
      const a1 = PI * 0.15 + ((i + 1) / 10) * PI * 1.15;
      const x0 = 25.5 + Math.cos(a0) * 11.5, z0 = -81.0 + Math.sin(a0) * 15.5;
      const x1 = 25.5 + Math.cos(a1) * 11.5, z1 = -81.0 + Math.sin(a1) * 15.5;
      const yh = 0.6 + (i / 10) * 2.8;
      addBox(park, mats.concreteMat, (x0 + x1) / 2, yh / 2, (z0 + z1) / 2, 3.6, yh, Math.hypot(x1 - x0, z1 - z0) + 0.4, Math.atan2(x1 - x0, z1 - z0));
    }
  }

  // 4F. Lung Wo Road Dual-Carriageway & REAL Recessed Twin-Bore Underpass Tunnel Portals (Fixes Finding #14!)
  addBox(roads, mats.asphaltMat, -64, 0.08, -111, 52, 0.12, 24.5, 0.0);
  addBox(roads, mats.asphaltMat, 62, 0.08, -111, 86, 0.12, 24.5, 0.0);
  // Build true recessed twin-bore concrete tunnel portals on BOTH West (x = -44) and East (x = +25) sides of Green Bridge!
  for (const [px, dirIn] of [[-44.0, 1], [25.0, -1]]) {
    // Overhead architectural concrete portal lintel beam (y = 3.25..4.15)
    addBox(roads, mats.concreteMat, px, 3.70, -111.0, 2.0, 0.90, 27.6);
    // North outer wing wall, central carriageway divider pier & south outer wing wall (cleanly overlapping tunnel liner walls -> ZERO site slits!)
    addBox(roads, mats.concreteMat, px, 1.95, -123.95, 2.2, 3.9, 2.3);
    addBox(roads, mats.concreteMat, px, 1.95, -111.0, 2.4, 3.9, 2.0);
    addBox(roads, mats.concreteMat, px, 1.95, -98.05, 2.2, 3.9, 2.3);
    // Wing retaining walls flaring cleanly outward along Lung Wo Road edges
    addBox(roads, mats.concreteMat, px - dirIn * 4.2, 1.45, -124.4, 6.8, 2.8, 0.65);
    addBox(roads, mats.concreteMat, px - dirIn * 4.2, 1.45, -97.6, 6.8, 2.8, 0.65);
    // Deep recessed pitch-black twin tunnel cavities INSIDE the green bridge (penetrating 0.5m inside concrete piers -> ZERO slits & ZERO flicker!)
    const tunMat = mats.tunnelDarkMat || mats.aluDark;
    for (const bz of [-117.4, -104.6]) {
      // Recessed tunnel back wall (6.5m deep inside!) + dark ceiling & side liner walls
      addBox(roads, tunMat, px + dirIn * 6.5, 1.75, bz, 0.4, 3.5, 11.4);
      addBox(roads, tunMat, px + dirIn * 3.6, 3.22, bz, 6.0, 0.22, 11.4);
      addBox(roads, tunMat, px + dirIn * 3.6, 1.75, bz - 5.6, 6.0, 3.5, 0.22);
      addBox(roads, tunMat, px + dirIn * 3.6, 1.75, bz + 5.6, 6.0, 3.5, 0.22);
      addBox(roads, mats.asphaltMat, px + dirIn * 3.2, 0.08, bz, 6.8, 0.12, 11.2);
    }
  }

  // Sweeping Curved Legislative Council Road 2-Lane Asphalt Carriageway along East Edge (wide & cleanly reaching Tim Mei Ave sidewalk, ref 06/21/25!)
  {
    const legcoRoadPts = [
      [88.0, -111.0], [96.0, -96.0], [99.5, -76.0], [100.5, -50.0],
      [100.0, -20.0], [99.5, 12.0], [99.0, 46.0], [98.5, 82.0], [96.5, 110.0],
    ];
    for (let i = 0; i < legcoRoadPts.length - 1; i++) {
      const [x0, z0] = legcoRoadPts[i], [x1, z1] = legcoRoadPts[i + 1];
      const len = Math.hypot(x1 - x0, z1 - z0) + 1.6;
      const ang = Math.atan2(x1 - x0, z1 - z0);
      addBox(roads, mats.asphaltMat, (x0 + x1) / 2, 0.08, (z0 + z1) / 2, 15.6, 0.12, len, ang);
    }
  }

  // 4G. Waterfront Promenade, Gracefully Curved Diamond Walkways, Circular Plazas & Viewing Pavilions (ref 15/16/27!)
  const seawallPoly = [[-86, -234], [88, -220], [88, -208], [-86, -222]];
  if (onMap) {
    // Keep seawall flat & flush on map so ZERO vertical cut-slab wall or glowing border appears!
    const swShape = new T.Shape();
    seawallPoly.forEach(([px, pz], idx) => (idx === 0 ? swShape.moveTo(px, -pz) : swShape.lineTo(px, -pz)));
    swShape.closePath();
    const swGeo = new T.ShapeGeometry(swShape);
    swGeo.rotateX(-PI / 2);
    const swMesh = new T.Mesh(swGeo, mats.seawallMat);
    swMesh.position.y = 0.08;
    swMesh.receiveShadow = true;
    ground.add(swMesh);
  } else {
    addPolyPrism(ground, mats.seawallMat || mats.graniteLight, seawallPoly, 0.12, 0.36);
    const copingPoly = [[-86, -236], [88, -222], [88, -219.5], [-86, -233.5]];
    addPolyPrism(ground, mats.graniteDark, copingPoly, -0.1, 0.56);
  }
  for (const [cx, cz, rr] of [[32, -168, 12.5], [60, -162, 10.5]]) {
    addCyl(park, mats.graniteLight, cx, 0.28, cz, rr, rr, 0.14, 32);
    addCyl(park, mats.grassMat, cx, 0.36, cz, rr - 2.4, rr - 2.4, 0.16, 28);
  }
  // Waterfront Viewing Decks / iBakery Gallery Café (detailed glazed open-door storefront & warm interior in close/details.js!)
  if (far) {
    addBox(park, mats.concreteMat, -64, 2.0, -217.5, 25, 3.8, 11.5, -0.10);
    addBox(park, mats.woodDeckMat, -64, 4.05, -217.5, 25.8, 0.32, 12.2, -0.10);
    addBox(park, mats.concreteMat, -5, 1.9, -205, 21.5, 3.6, 16.5, -0.06);
    addBox(park, mats.woodDeckMat, -5, 3.85, -205, 22.2, 0.32, 17.2, -0.06);
  }

  // Broad Gracefully Curving 45-deg Checkered Diamond-Paved Tamar Park Walkways branching around Curved Green Lawn Tongue (Fixes #15, ref 15/27.jpg!)
  const walkMat = mats.walkwayPave || mats.graniteLight;
  function addCurvedRibbon(pts, halfW, mat, yOff = 0.09, segs = 36) {
    const curve = new T.CatmullRomCurve3(pts.map(([x, z]) => new T.Vector3(x, 0, z)));
    const pos = [], idx = [];
    const n = far ? Math.ceil(segs / 2) : segs;
    for (let i = 0; i <= n; i++) {
      const t = i / n;
      const p = curve.getPoint(t);
      const tg = curve.getTangent(t);
      const len = Math.hypot(tg.x, tg.z) || 1;
      const nx = -tg.z / len, nz = tg.x / len;
      const hw = typeof halfW === "function" ? halfW(t) : halfW;
      const lx = p.x - nx * hw, lz = p.z - nz * hw;
      const rx = p.x + nx * hw, rz = p.z + nz * hw;
      const ly = Math.max(0.32, parkElevation(lx, lz) + yOff);
      const ry = Math.max(0.32, parkElevation(rx, rz) + yOff);
      pos.push(lx, ly, lz, rx, ry, rz);
      if (i > 0) {
        const b = i * 2;
        idx.push(b - 2, b - 1, b, b - 1, b + 1, b);
      }
    }
    const g = new T.BufferGeometry();
    g.setAttribute("position", new T.Float32BufferAttribute(pos, 3));
    g.setIndex(idx);
    g.computeVertexNormals();
    const m = new T.Mesh(g, mat);
    m.receiveShadow = true;
    park.add(m);
  }
  // Broad foreground arrival apron extending north to z = 10.2 so ZERO grass triangles can EVER peek outside the curved concrete V-bench prow! (Fixes F[27]!)
  addCurvedRibbon([[-5.5, 36], [-5.5, 22], [-5.5, 10.2]], t => 14.8 + t * 1.4, walkMat, 0.09, 14);
  // Silky-smooth inner curved grass tongue strictly INSIDE the concrete V-bench walls (z = 13.4 -> 0.0) tapering gently onto the main lawn (ZERO flicker, ZERO spill! Fixes F[27], ref 15/27.jpg!)
  {
    const wBench = new T.CatmullRomCurve3([[-5.7, 13.5], [-7.1, 10.5], [-8.3, 4.0], [-9.4, -4.0]].map(([x, z]) => new T.Vector3(x, 0, z)));
    const eBench = new T.CatmullRomCurve3([[-5.3, 13.5], [-3.1, 10.5], [-0.9, 4.0], [1.0, -4.0]].map(([x, z]) => new T.Vector3(x, 0, z)));
    const rows = 14, pos = [], idx = [];
    for (let i = 0; i <= rows; i++) {
      const t = i / rows;
      const pw = wBench.getPoint(t), pe = eBench.getPoint(t);
      // Inset slightly inside concrete bench centerline so grass NEVER pokes out past the outer face of the bench!
      const lx = pw.x + 0.16, rx = pe.x - 0.16, zm = (pw.z + pe.z) * 0.5;
      // Above arrival apron (z > 9.8) hold y = 0.382 (+0.042m above 0.340 apron -> ZERO flicker!); north of z = 9.8 taper smoothly onto base lawn!
      const lift = zm >= 9.8 ? 0.132 : Math.max(0.008, 0.132 * Math.max(0, (zm + 3.0) / 12.8));
      const ly = parkElevation(lx, zm) + lift, ry = parkElevation(rx, zm) + lift;
      pos.push(lx, ly, zm, rx, ry, zm);
      if (i > 0) {
        const b = i * 2;
        idx.push(b - 2, b - 1, b, b - 1, b + 1, b);
      }
    }
    const tg = new T.BufferGeometry();
    tg.setAttribute("position", new T.Float32BufferAttribute(pos, 3));
    tg.setIndex(idx);
    tg.computeVertexNormals();
    const tm = new T.Mesh(tg, mats.grassMat);
    tm.receiveShadow = true;
    park.add(tm);
  }
  // West broad sweeping walkway curving around the pointed green lawn tongue (inner edge tucks cleanly UNDER curved V-bench wall -> ZERO grass triangles spilling outside! Fixes F[27], ref 15.jpg!)
  addCurvedRibbon([
    [-9.6, 22], [-10.0, 12], [-11.3, 0], [-12.6, -18], [-13.4, -42],
    [-14.8, -74], [-20.0, -110], [-27.0, -155], [-34.0, -214]
  ], t => 3.30 - t * 0.95, walkMat, 0.095, 42);
  // East broad sweeping walkway curving gently around the east side of the lawn tongue (inner edge tucks cleanly UNDER curved V-bench wall -> ZERO grass triangles! Fixes F[27], ref 15/27.jpg!)
  addCurvedRibbon([
    [-1.2, 22], [0.1, 12], [2.2, 0], [4.8, -18], [7.0, -42],
    [8.2, -74], [8.2, -110], [7.6, -155], [6.5, -212]
  ], t => 3.40 - t * 0.95, walkMat, 0.095, 42);
  // Waterfront cross-paths
  addCurvedRibbon([[-12, -138], [18, -162], [52, -184]], 1.85, walkMat, 0.09, 16);
  addCurvedRibbon([[-74, -152], [-34, -147], [6, -142]], 1.75, walkMat, 0.09, 16);

  // =========================================================================
  // 5. OFFICIAL HK_PROPS TREES — LUSH MATURE SUBTROPICAL TAMAR PARK & WATERFRONT GROVE!
  // Resolves Finding #8: dense mature waterfront & park tree canopies visible in 01.jpg, 04.jpg, 14.jpg, 15.jpg!
  // =========================================================================
  const P = window.HK_PROPS;
  // 4 mature spreading waterfront banyans (ref 01.jpg, 04.jpg — paired with 74 close broadleaf trees for a dense harbour canopy belt!)
  const banyanSpecs = [
    [-54, -158, 11.4, 14.2, 11],
    [16, -154, 11.2, 14.0, 23],
    [-46, -190, 10.6, 13.4, 37],
    [54, -188, 10.8, 13.6, 51],
  ];
  for (const [tx, tz, th, sp, seed] of banyanSpecs) {
    const t = P.tree({ species: "banyan", height: th, spread: sp, aerialRoots: 0.16, density: 0.88, seed }, detail);
    t.position.set(tx, parkElevation(tx, tz) - 0.05, tz);
    park.add(t);
  }

  // 5 trimmed plaza/street topiary trees clear of Civic Square forecourt center sightline (ref 22.jpg far right, 01.jpg)
  const topiarySpecs = [
    [90, 52, 7.6, 5.8, 3],
    [91, 61, 7.8, 6.0, 15],  // Prominent mature tree framing far-right edge of 22.jpg (clear of concentric plaza & outer kiosk!)
    [-82, 92, 7.0, 5.4, 19],
    [72, -172, 7.6, 5.8, 41],
    [-68, -148, 7.8, 6.0, 53],
  ];
  for (const [tx, tz, th, sp, seed] of topiarySpecs) {
    const t = P.topiary({ form: "tree", height: th, spread: sp, fresh: 0.38, seed }, detail);
    t.position.set(tx, parkElevation(tx, tz) - 0.04, tz);
    park.add(t);
  }

  // In distant "map" tier only, HK_PROPS.topiary stand-ins mirror the dense close HK_PROPS.garden park & harbour canopy belt!
  if (far) {
    const farGrove = [
      [-40, 26, 8.6, 101], [-44, -2, 8.8, 103], [-45, -34, 9.0, 104], [-36, -66, 9.2, 105],
      [-52, -72, 9.4, 106], [-74, -72, 8.4, 108], [-24, -74, 8.6, 110], [13, 24, 8.2, 111],
      [14, 0, 8.6, 113], [17, -34, 8.8, 115], [22, -62, 9.0, 116], [42, -96, 8.8, 118],
      [68, -90, 8.6, 119], [-36, -164, 9.6, 121], [-64, -176, 9.8, 122], [-18, -176, 9.4, 123],
      [6, -166, 9.2, 124], [32, -184, 9.4, 125], [44, -198, 9.0, 126], [-24, -202, 8.8, 127],
      [18, -204, 9.0, 128], [-6, -148, 9.0, 131],
    ];
    for (const [tx, tz, th, seed] of farGrove) {
      const t = P.topiary({ form: "tree", height: th, spread: th * 0.88, fresh: 0.34, seed }, "map");
      t.position.set(tx, parkElevation(tx, tz) - 0.04, tz);
      park.add(t);
    }
  }

  // =========================================================================
  // 6. CLOSE & VIEWER DETAILS (Loaded ONLY when detail !== "map")
  // =========================================================================
  const closeCtx = {
    T, root, hk, detail, atlas, onMap,
    groups: { cgo, legco, legcoRoot, ewGroup, ceo, ground, park, roads, nightGroup },
    mats,
    consts: {
      H_TOTAL, H_SOFFIT, H_LINTEL, H_CONF,
      EW_X, EW_Z, EW_RY,
      DRUM_X, DRUM_Z, DRUM_R, LEGCO_RY, H_LEGCO_OFF,
      CEO_X, CEO_Z, CEO_W, CEO_D, CEO_H, H_CEO_S, H_CEO_MID, H_CEO_N,
      FC_X, FC_Z,
    },
    helpers: { addBox, addCyl, addPolyPrism, parkElevation },
  };
  if (!far && typeof window.buildTamarFacades === "function") {
    window.buildTamarFacades(closeCtx);
  }
  if (!far && typeof window.buildTamarCloseDetails === "function") {
    window.buildTamarCloseDetails(closeCtx);
  }

  // Contact shadows under major buildings
  hk.contact(ground, -56.5, 0.13, 68.0, 48, 72, 0.44);
  hk.contact(ground, EW_X, 0.13, EW_Z, 38, 76, 0.46);
  hk.contact(ground, CEO_X, 0.13, CEO_Z, 38, 78, 0.42);
  hk.contact(ground, DRUM_X, 0.13, DRUM_Z, 52, 52, 0.44);
  hk.finish();
  if (!far && typeof mats.finishWeather === "function") {
    mats.finishWeather(root);
  }

  // =========================================================================
  // 7. VIEWER CAMERA PRESETS (8 curated views)
  // =========================================================================
  root.userData.detailViews = {
    orbit: {
      target: [2, 40, -12],
      theta: -2.84,
      phi: 1.16,
      span: 245,
      frameWidth: 385,
      mobile: { theta: -2.82, phi: 1.08, span: 285, frameWidth: 270 },
      note: "添馬政府總部「門常開」、立法會圓柱會議廳與 14 層辦公樓、行政長官辦公室及添馬公園維港全景",
    },
    portal: {
      target: [-2, 40, 56],
      theta: -3.02,
      phi: 1.79,
      distance: 164,
      fieldOfView: 52,
      note: "添馬公園草坪仰望「門常開」巨門 · 銀白 L 形門框、東翼深墨幕牆與高座露天光井",
    },
    legco: {
      target: [53, 17, -48],
      theta: -2.45,
      phi: 1.44,
      distance: 96,
      fieldOfView: 44,
      note: "立法會綜合大樓 · 圓柱玻璃會議廳、懸浮橢圓屋頂、圓柱底柱廊與 14 層議員辦公樓",
    },
    forecourt: {
      target: [64, 7.5, 79],
      theta: 1.44,
      phi: 1.37,
      distance: 56,
      fieldOfView: 50,
      note: "東翼前地（公民廣場） · 同心圓花崗岩廣場、雙旗桿、國徽區徽與政府總部主入口",
    },
    ceo: {
      target: [-65, 11.5, -40],
      theta: -2.52,
      phi: 1.54,
      distance: 62,
      fieldOfView: 48,
      note: "行政長官辦公室 · 面向維港雪白方框透明玻璃中庭、薄白懸挑雨棚、西面暖棕百葉與紅花槽",
    },
    park: {
      target: [-10, 14, -102],
      theta: -2.66,
      phi: 1.24,
      distance: 195,
      fieldOfView: 48,
      note: "添馬公園「綠地毯」 · 倒影水池、圓形劇場、跨龍和道綠化橋隧道口與海濱觀景台",
    },
    south: {
      target: [-4, 48, 86],
      theta: 0.22,
      phi: 1.38,
      distance: 215,
      fieldOfView: 48,
      note: "夏慤道南立面 · 貫穿巨型門洞、南面雨棚天橋、西翼會議廳與立法會「立」字百葉立面",
    },
    night: {
      target: [12, 42, -12],
      theta: -2.54,
      phi: 1.36,
      distance: 225,
      fieldOfView: 48,
      exposure: 0.85,
      lightScale: [0.22, 0.25, 0.34],
      note: "添馬夜景 · 立法會木質會議廳暖金透光、政府總部樓層燈光與添馬公園燈柱",
    },
  };

  root.userData.setPreviewView = function(id) {
    const isNight = id === "night";
    nightGroup.visible = isNight;
    hk.strength.value = isNight ? 0.14 : 1.0;
    if (typeof mats.setNight === "function") mats.setNight(isNight);
  };

  return root;
};
