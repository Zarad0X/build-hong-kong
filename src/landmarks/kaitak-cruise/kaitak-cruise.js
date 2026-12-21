// Kai Tak Cruise Terminal (啟德郵輪碼頭 · Kai Tak Runway, Kowloon, 2013)
// Designed by Foster + Partners with Wong Tung & Partners and AECOM (Kai Tak Cruise Terminal Park).
// 1:1 OpenStreetMap footprint (way/209720470, 831m building / way/205719345, 851m quay apron) verified against HK LandsD Z18 orthophotos
// and 27 Wikimedia Commons photographs covering SW harbour quay, NE Kwun Tong facade, SE prow arch + VTS radar tower, NW Shing Fung Rd entrance,
// Level 2 triangular-cutout promenade, and the 23,000 m² rooftop Kai Tak Cruise Terminal Park.
// Distant "map" stays lightweight (< 30k tris, < 40 draw calls); mapExterior & viewer load close/ Blender 5.2.6 sculpted assets & details.
window.buildKaitakCruise = function(detail) {
  const T = window.THREE;
  const root = new T.Group();
  root.name = "kaitak-cruise_root";
  const hk = window.makeHKFinishes(root, detail);
  const far = detail === "map";
  const atlas = detail === "mapExterior";

  const podium = new T.Group(); podium.name = "kaitak-cruise_podium";
  const shell = new T.Group(); shell.name = "kaitak-cruise_shell";
  const roof = new T.Group(); roof.name = "kaitak-cruise_roof";
  const gangways = new T.Group(); gangways.name = "kaitak-cruise_gangways";
  const apron = new T.Group(); apron.name = "kaitak-cruise_apron";
  const landscaping = new T.Group(); landscaping.name = "kaitak-cruise_landscaping";
  const roundabout = new T.Group(); roundabout.name = "kaitak-cruise_roundabout";
  const nightGroup = new T.Group(); nightGroup.name = "kaitak-cruise_night_lights";
  nightGroup.visible = false;
  root.add(podium, shell, roof, gangways, apron, landscaping, roundabout, nightGroup);

  // Master metric constants verified from OSM way/209720470 & LandsD Z18 orthophoto:
  // Main 3-storey + rooftop park body: x in [-252.5..+354.2], z in [-37.64..+32.70] (606.7m x 70.34m)
  // NW lower service/berth wing:       x in [-476.8..-252.5], z in [+3.5..+32.7] (224.3m x 29.2m)
  // Quay concrete apron (way/205719345): x in [-495..+355], z in [+32.7..+60.8] (850m x 28.1m)
  const Z_NE = -37.64;
  const Z_SW = 32.70;
  const Z_MID = (Z_NE + Z_SW) * 0.5;   // -2.47
  const HALF_W = (Z_SW - Z_NE) * 0.5;  // 35.17
  const Y_L1 = 5.8;
  const Y_L2 = 11.6;
  const Y_ROOF = 18.6;
  const BAY_W = 11.30;
  const BAY_START = -192.0;            // 42 bays -> ends at x = +282.6 (meets SE prow at +282.0)
  const BAY_COUNT = 42;
  const ATRIUM_XS = [-165.0, -21.0, 124.0, 267.5];

  const _d = new T.Object3D();
  function addInst(parent, geo, mat, list, shadow = true) {
    if (!list.length) return null;
    const im = new T.InstancedMesh(geo, mat, list.length);
    for (let i = 0; i < list.length; i++) {
      const it = list[i];
      _d.position.set(it.x, it.y, it.z);
      _d.rotation.set(it.rx || 0, it.ry || 0, it.rz || 0);
      _d.scale.set(it.sx ?? 1, it.sy ?? 1, it.sz ?? 1);
      _d.updateMatrix();
      im.setMatrixAt(i, _d.matrix);
    }
    im.instanceMatrix.needsUpdate = true;
    im.castShadow = shadow;
    im.receiveShadow = shadow;
    parent.add(im);
    return im;
  }

  // =========================================================================
  // 1. PROCEDURAL METRIC TEXTURES (Silver aluminum cladding, dark charcoal podium,
  //    louvered glass skylight, concourse curtain wall, concrete quay apron, granite park paving)
  // =========================================================================
  function makeSilverPanelTex() {
    if (far) return null;
    const t = hk.canvas(512, 512, (c, w, h) => {
      c.fillStyle = "#d4dce2";
      c.fillRect(0, 0, w, h);
      // Horizontal architectural aluminum cladding seams (matching ref_02 & ref_05!)
      c.strokeStyle = "rgba(75,86,96,0.34)";
      c.lineWidth = 2;
      for (let y = 0; y < h; y += 32) {
        c.beginPath(); c.moveTo(0, y); c.lineTo(w, y); c.stroke();
      }
      // Subtle vertical joint grid
      c.strokeStyle = "rgba(85,96,106,0.22)";
      for (let x = 0; x < w; x += 64) {
        c.beginPath(); c.moveTo(x, 0); c.lineTo(x, h); c.stroke();
      }
      const r = hk.rng(2013);
      for (let i = 0; i < 240; i++) {
        const v = 200 + Math.floor(r() * 28);
        c.fillStyle = `rgba(${v},${v + 4},${v + 8},0.12)`;
        c.fillRect(r() * w, r() * h, 24 + r() * 38, 12 + r() * 18);
      }
    });
    t.wrapS = t.wrapT = T.RepeatWrapping;
    return t;
  }

  function makeDarkCladTex() {
    if (far) return null;
    const t = hk.canvas(512, 256, (c, w, h) => {
      // Sleek architectural charcoal-pewter aluminum cladding panels (ref_05, ref_17, ref_20, ref_25!)
      c.fillStyle = "#5a636c";
      c.fillRect(0, 0, w, h);
      c.strokeStyle = "rgba(28,33,38,0.52)";
      c.lineWidth = 2;
      for (let y = 0; y < h; y += 64) {
        c.beginPath(); c.moveTo(0, y); c.lineTo(w, y); c.stroke();
      }
      for (let x = 0; x < w; x += 64) {
        c.beginPath(); c.moveTo(x, 0); c.lineTo(x, h); c.stroke();
      }
      const r = hk.rng(2014);
      for (let i = 0; i < 120; i++) {
        const g = 78 + Math.floor(r() * 24);
        c.fillStyle = `rgba(${g},${g + 5},${g + 10},0.18)`;
        c.fillRect(Math.floor(r() * 8) * 64 + 2, Math.floor(r() * 4) * 64 + 2, 60, 60);
      }
    });
    t.wrapS = t.wrapT = T.RepeatWrapping;
    return t;
  }

  function makeShutterTex() {
    if (far) return null;
    const t = hk.canvas(128, 128, (c, w, h) => {
      c.fillStyle = "#8a8a84";
      c.fillRect(0, 0, w, h);
      c.strokeStyle = "rgba(48,50,52,0.42)";
      c.lineWidth = 2;
      for (let y = 0; y < h; y += 8) {
        c.beginPath(); c.moveTo(0, y); c.lineTo(w, y); c.stroke();
      }
      c.strokeStyle = "#484e54";
      c.lineWidth = 6;
      c.strokeRect(3, 3, w - 6, h - 6);
    });
    return t;
  }

  function makeSkylightTex() {
    if (far) return null;
    const t = hk.canvas(512, 512, (c, w, h) => {
      // Pale sea-green-blue louvered glass skylight canopies (ref_11_park_aerial_2020.jpg & ref_13!)
      c.fillStyle = "#8fb4b0";
      c.fillRect(0, 0, w, h);
      // Fine parallel shading louver slats inside glazing
      c.strokeStyle = "rgba(42,56,62,0.34)";
      c.lineWidth = 2;
      for (let y = 0; y < h; y += 8) {
        c.beginPath(); c.moveTo(0, y); c.lineTo(w, y); c.stroke();
      }
      // Structural skylight bay mullions
      c.strokeStyle = "#48545c";
      c.lineWidth = 6;
      for (let x = 0; x < w; x += 64) {
        c.beginPath(); c.moveTo(x, 0); c.lineTo(x, h); c.stroke();
      }
      for (let y = 0; y < h; y += 128) {
        c.beginPath(); c.moveTo(0, y); c.lineTo(w, y); c.stroke();
      }
    });
    t.wrapS = t.wrapT = T.RepeatWrapping;
    return t;
  }

  function makeCurtainTex() {
    if (far) return null;
    const t = hk.canvas(512, 256, (c, w, h) => {
      c.fillStyle = "#2b4252";
      c.fillRect(0, 0, w, h);
      c.strokeStyle = "rgba(180,196,208,0.48)";
      c.lineWidth = 3;
      for (let x = 0; x < w; x += 32) {
        c.beginPath(); c.moveTo(x, 0); c.lineTo(x, h); c.stroke();
      }
      c.lineWidth = 2.5;
      for (let y = 0; y < h; y += 64) {
        c.beginPath(); c.moveTo(0, y); c.lineTo(w, y); c.stroke();
      }
    });
    t.wrapS = t.wrapT = T.RepeatWrapping;
    return t;
  }

  function makeApronTex() {
    if (far) return null;
    const t = hk.canvas(512, 256, (c, w, h) => {
      // Wide concrete cruise quay apron with expansion joints, crane rail tracks & white safety zone markings (ref_11!)
      c.fillStyle = "#959792";
      c.fillRect(0, 0, w, h);
      c.strokeStyle = "rgba(68,70,66,0.26)";
      c.lineWidth = 2;
      for (let x = 0; x < w; x += 32) {
        c.beginPath(); c.moveTo(x, 0); c.lineTo(x, h); c.stroke();
      }
      for (let y = 0; y < h; y += 32) {
        c.beginPath(); c.moveTo(0, y); c.lineTo(w, y); c.stroke();
      }
      // Twin PBB crane rails (dark recessed steel grooves near top & bottom of apron)
      c.fillStyle = "#484c50";
      c.fillRect(0, 26, w, 6);
      c.fillRect(0, 206, w, 6);
      // Yellow/white apron safety lines & hatched mooring zone along quay wall (ref_11 right!)
      c.fillStyle = "rgba(235,232,224,0.68)";
      c.fillRect(0, 224, w, 4);
      c.fillRect(0, 246, w, 4);
      c.strokeStyle = "rgba(235,232,224,0.48)";
      c.lineWidth = 3;
      for (let x = 0; x < w; x += 24) {
        c.beginPath(); c.moveTo(x, 226); c.lineTo(x + 16, 246); c.stroke();
      }
      c.fillStyle = "rgba(218,176,56,0.58)";
      c.fillRect(0, 40, w, 3);
      c.fillRect(0, 194, w, 3);
    });
    t.wrapS = T.RepeatWrapping;
    t.wrapT = T.ClampToEdgeWrapping;
    return t;
  }

  function makeParkPaveTex() {
    if (far) return null;
    const t = hk.canvas(512, 512, (c, w, h) => {
      // Warm light-grey granite rooftop park paving slabs (ref_14, ref_15, ref_26!)
      c.fillStyle = "#b8b9b4";
      c.fillRect(0, 0, w, h);
      c.strokeStyle = "rgba(75,78,76,0.28)";
      c.lineWidth = 2;
      for (let y = 0; y < h; y += 32) {
        c.beginPath(); c.moveTo(0, y); c.lineTo(w, y); c.stroke();
      }
      for (let x = 0; x < w; x += 64) {
        c.beginPath(); c.moveTo(x, 0); c.lineTo(x, h); c.stroke();
      }
      const r = hk.rng(2015);
      for (let i = 0; i < 180; i++) {
        const g = 172 + Math.floor(r() * 24);
        c.fillStyle = `rgba(${g},${g + 1},${g - 2},0.16)`;
        c.fillRect(Math.floor(r() * 8) * 64 + 1, Math.floor(r() * 16) * 32 + 1, 62, 30);
      }
    });
    t.wrapS = t.wrapT = T.RepeatWrapping;
    return t;
  }

  function makeLawnTex() {
    if (far) return null;
    const t = hk.canvas(256, 256, (c, w, h) => {
      c.fillStyle = "#4d7c3f";
      c.fillRect(0, 0, w, h);
      const r = hk.rng(2016);
      for (let i = 0; i < 650; i++) {
        const g = 104 + Math.floor(r() * 44);
        c.fillStyle = `rgba(${Math.floor(g * 0.62)},${g},${Math.floor(g * 0.46)},0.25)`;
        c.fillRect(r() * w, r() * h, 4 + r() * 14, 4 + r() * 14);
      }
    });
    t.wrapS = t.wrapT = T.RepeatWrapping;
    return t;
  }

  const silverTex = makeSilverPanelTex();
  if (silverTex) silverTex.repeat.set(16, 2);
  const darkCladTex = makeDarkCladTex();
  if (darkCladTex) darkCladTex.repeat.set(32, 1);
  const skylightTex = makeSkylightTex();
  if (skylightTex) skylightTex.repeat.set(4, 4);
  const curtainTex = makeCurtainTex();
  if (curtainTex) curtainTex.repeat.set(48, 1);
  const apronTex = makeApronTex();
  if (apronTex) apronTex.repeat.set(30, 1);
  const parkPaveTex = makeParkPaveTex();
  if (parkPaveTex) parkPaveTex.repeat.set(42, 6);
  const lawnTex = makeLawnTex();
  if (lawnTex) lawnTex.repeat.set(6, 3);

  // Shared materials
  const silverShellMat = new T.MeshStandardMaterial({
    color: 0xd8dfe5,
    roughness: 0.34,
    metalness: 0.44,
  });
  hk.satin(silverShellMat, 0.36);

  const silverPanelMat = new T.MeshStandardMaterial({
    color: 0xd6dde3,
    map: silverTex,
    roughness: 0.36,
    metalness: 0.40,
  });
  hk.satin(silverPanelMat, 0.32);

  const darkPodiumMat = new T.MeshStandardMaterial({
    color: 0x5c656e,
    map: darkCladTex,
    roughness: 0.50,
    metalness: 0.28,
  });
  hk.satin(darkPodiumMat, 0.16);

  const darkTrimMat = new T.MeshStandardMaterial({
    color: 0x3f474f,
    roughness: 0.52,
    metalness: 0.34,
  });

  const corniceSilverMat = new T.MeshStandardMaterial({
    color: 0xc6cfd6,
    roughness: 0.36,
    metalness: 0.42,
  });
  hk.satin(corniceSilverMat, 0.28);

  const shutterMat = new T.MeshStandardMaterial({
    color: 0x94948d,
    map: makeShutterTex(),
    roughness: 0.64,
    metalness: 0.18,
  });

  const orangeAccentMat = new T.MeshStandardMaterial({
    color: 0xc85c32,
    roughness: 0.48,
    metalness: 0.16,
  });

  const curtainMat = new T.MeshStandardMaterial({
    color: far ? 0x2f4b5e : 0x36556a,
    map: curtainTex,
    roughness: 0.16,
    metalness: 0.22,
  });
  hk.glass("ktct_curtain", curtainMat, 0.32, 30, 2.4);

  const concourseGlassMat = new T.MeshStandardMaterial({
    color: far ? 0x426278 : 0x557a91,
    map: curtainTex,
    roughness: 0.15,
    metalness: 0.20,
    transparent: !far,
    opacity: far ? 1.0 : 0.68,
  });
  hk.glass("ktct_concourse", concourseGlassMat, 0.12, 24, 2.2);

  const skylightMat = new T.MeshStandardMaterial({
    color: 0x95bab6,
    map: skylightTex,
    roughness: 0.20,
    metalness: 0.18,
    transparent: !far,
    opacity: far ? 1.0 : 0.84,
  });
  hk.glass("ktct_skylight", skylightMat, 0.26, 28, 3.0);

  const pergolaGlassMat = new T.MeshStandardMaterial({
    color: 0x627c88,
    roughness: 0.16,
    metalness: 0.20,
    transparent: !far,
    opacity: far ? 1.0 : 0.68,
  });
  hk.glass("ktct_pergola", pergolaGlassMat, 0.22, 24, 2.0);

  const balustradeGlassMat = new T.MeshStandardMaterial({
    color: 0x89aec0,
    roughness: 0.14,
    metalness: 0.18,
    transparent: !far,
    opacity: far ? 1.0 : 0.44,
    side: T.DoubleSide,
  });
  hk.glass("ktct_balustrade", balustradeGlassMat, 0.18, 22, 1.8);

  const apronMat = new T.MeshStandardMaterial({
    color: 0x969994,
    map: apronTex,
    roughness: 0.88,
    metalness: 0.04,
  });

  const concreteMat = new T.MeshStandardMaterial({
    color: 0x7e8284,
    roughness: 0.86,
    metalness: 0.06,
  });

  const parkPaveMat = new T.MeshStandardMaterial({
    color: 0xbabbb5,
    map: parkPaveTex,
    roughness: 0.80,
    metalness: 0.04,
  });

  const lawnMat = new T.MeshStandardMaterial({
    color: 0x528142,
    map: lawnTex,
    roughness: 0.90,
    metalness: 0.02,
  });

  const waterPoolMat = new T.MeshStandardMaterial({
    color: 0x1e4e62,
    roughness: 0.12,
    metalness: 0.28,
  });
  hk.glass("ktct_pool", waterPoolMat, 0.34, 22, 4.0);

  const radomeMat = new T.MeshStandardMaterial({
    color: 0xedf1f4,
    roughness: 0.28,
    metalness: 0.10,
  });

  const dayGlassMats = [curtainMat, concourseGlassMat, skylightMat, pergolaGlassMat];

  // =========================================================================
  // 2. MAIN 2-STOREY DARK-CHARCOAL PODIUM (G/F + 1/F, y=0..11.6m)
  //    Spanning x=[-252.5..+354.2], z=[-37.64..+32.70] with recessed NW vehicle drop-off tunnel!
  // =========================================================================
  // Ground level (y=0..5.8m): split around the NW vehicle entrance tunnel (x=-252.5..-210, z=-33..-6 open!)
  // Main G/F solid body east of entrance portal (x=-212..+354.0, len=566m)
  const gfMain = new T.Mesh(new T.BoxGeometry(566.0, Y_L1, 69.2), darkPodiumMat);
  gfMain.position.set(71.0, Y_L1 * 0.5, Z_MID);
  podium.add(gfMain);

  // SW ground floor bay extending to x=-252.5 along SW side of vehicle tunnel (z=-10.8..+32.2 -> clean signage wall!)
  const gfSwPortal = new T.Mesh(new T.BoxGeometry(40.5, Y_L1, 43.0), darkPodiumMat);
  gfSwPortal.position.set(-232.25, Y_L1 * 0.5, 10.7);
  podium.add(gfSwPortal);

  // NE entrance portal flank wall / pillar (z=-37.2..-33.2, x=-252.5..-212) leaving a clean 27m-wide vehicle portal opening!
  const gfNePortal = new T.Mesh(new T.BoxGeometry(40.5, Y_L1, 4.2), darkPodiumMat);
  gfNePortal.position.set(-232.25, Y_L1 * 0.5, -35.1);
  podium.add(gfNePortal);

  // Interior vehicle drop-off bay road floor & ceiling soffit inside NW portal (x=-252.5..-210, z=-33..-6, ref_08 & ref_17!)
  const tunnelFloor = new T.Mesh(new T.BoxGeometry(48.0, 0.16, 28.0), concreteMat);
  tunnelFloor.position.set(-234.0, 0.08, -19.5);
  podium.add(tunnelFloor);

  // Level 1 podium deck & dark metallic facade spanning full 606.7m x 70.34m (y=5.8..11.6m)
  // Bridges right over the NW Shing Fung Road vehicle entrance portal (ref_17 & ref_22!)
  const l1Body = new T.Mesh(new T.BoxGeometry(606.4, 5.8, 70.1), darkPodiumMat);
  l1Body.position.set(50.85, Y_L1 + 2.9, Z_MID);
  podium.add(l1Body);

  // Crisp silver-aluminium horizontal fascia bands wrapping entire podium at L1 deck (y=5.8) and L2 cornice (y=11.45)
  const fasciaL1 = new T.Mesh(new T.BoxGeometry(607.2, 0.85, 70.7), corniceSilverMat);
  fasciaL1.position.set(50.85, Y_L1 + 0.12, Z_MID);
  const fasciaL2 = new T.Mesh(new T.BoxGeometry(607.4, 0.80, 70.8), corniceSilverMat);
  fasciaL2.position.set(50.85, Y_L2 - 0.15, Z_MID);
  podium.add(fasciaL1, fasciaL2);

  // Continuous Level 1 dark tinted ribbon glazing on SW, NE, and SE facades (ref_02, ref_05, ref_25)
  const l1GlassSw = new T.Mesh(new T.BoxGeometry(598.0, 3.3, 0.25), curtainMat);
  l1GlassSw.position.set(51.0, 8.75, Z_SW + 0.05);
  const l1GlassNe = new T.Mesh(new T.BoxGeometry(598.0, 3.3, 0.25), curtainMat);
  l1GlassNe.position.set(51.0, 8.75, Z_NE - 0.05);
  const l1GlassSe = new T.Mesh(new T.BoxGeometry(0.25, 3.6, 66.0), curtainMat);
  l1GlassSe.position.set(354.22, 8.75, Z_MID);
  podium.add(l1GlassSw, l1GlassNe, l1GlassSe);

  // Rhythmic Ground-Floor muted grey-beige roller-shutter baggage bays along SW quay face (ref_05 & ref_06!)
  const shutterList = [];
  for (let x = -238; x <= 290; x += 11.3) {
    shutterList.push({ x, y: 2.55, z: Z_SW - 0.30, sx: 4.9, sy: 4.5, sz: 0.45 });
  }
  addInst(podium, new T.BoxGeometry(1, 1, 1), shutterMat, shutterList, false);

  // Rhythmic structural dark-grey piers along NE Kwun Tong facade (ref_25_kwun_tong_side.jpg!)
  const nePierList = [];
  for (let x = -200; x <= 330; x += 36.0) {
    nePierList.push({ x, y: 5.7, z: Z_NE - 0.4, sx: 14.0, sy: 11.2, sz: 0.9 });
  }
  addInst(podium, new T.BoxGeometry(1, 1, 1), darkTrimMat, nePierList, true);

  // =========================================================================
  // 3. LEVEL 2 SETBACK CONCOURSE HALLS (y=11.6..18.6m) + OPEN PERIMETER PROMENADES!
  //    Set back 10.2m from SW & NE edges so open-air triangular-cutout promenades run freely along BOTH flanks (ref_09!)
  // =========================================================================
  // Lower satin-silver architectural wall panels along L2 promenade interior (y=11.6..15.2, matching ref_09_level2_2016.jpg!)
  const l2LowerWall = new T.Mesh(new T.BoxGeometry(536.0, 3.6, 49.6), silverPanelMat);
  l2LowerWall.position.set(45.0, Y_L2 + 1.8, Z_MID);
  // Upper clerestory concourse curtain wall (y=15.2..18.4m)
  const l2Core = new T.Mesh(new T.BoxGeometry(536.0, 3.4, 49.4), concourseGlassMat);
  l2Core.position.set(45.0, Y_L2 + 5.2, Z_MID);
  podium.add(l2LowerWall, l2Core);

  // Open-air Level 2 perimeter promenade floor slabs (y=11.6m) visible beneath curved silver shell (ref_09!)
  const promDeck = new T.Mesh(new T.BoxGeometry(604.0, 0.35, 69.8), parkPaveMat);
  promDeck.position.set(50.8, Y_L2 + 0.16, Z_MID);
  podium.add(promDeck);

  // Seamless flush Rooftop Park Structural Deck Slab strictly inside the curved silver perimeter shells!
  // Width 52.0m (z=[-28.47..+23.53]) stays cleanly inside the curved flanks at y=18.6m with ZERO corner poke-through!
  const roofDeck = new T.Mesh(new T.BoxGeometry(558.0, 0.72, 52.0), parkPaveMat);
  roofDeck.position.set(34.0, Y_ROOF - 0.36, Z_MID);
  roof.add(roofDeck);
  // Grounded L2 NW glazed vestibule beneath North Terrace (x=-245..-223, zero floating cantilevered slab in view-entrance!)
  const nwHallGlass = new T.Mesh(new T.BoxGeometry(22.0, 6.4, 50.0), curtainMat);
  nwHallGlass.position.set(-234.0, Y_L2 + 3.2, Z_MID);
  podium.add(nwHallGlass);

  // Flush SE prow viewing terrace deck grounded solidly on the Level 2 SE glazed panoramic hall (ref_02 & ref_05 — zero floating slab!)
  const seDeck = new T.Mesh(new T.BoxGeometry(36.0, 0.72, 62.0), parkPaveMat);
  seDeck.position.set(331.0, Y_ROOF - 0.36, Z_MID);
  const seHallGlass = new T.Mesh(new T.BoxGeometry(35.0, 6.4, 60.4), curtainMat);
  seHallGlass.position.set(330.8, Y_L2 + 3.2, Z_MID);
  const seHallTrim = new T.Mesh(new T.BoxGeometry(36.2, 0.55, 62.4), corniceSilverMat);
  seHallTrim.position.set(331.0, Y_ROOF - 0.28, Z_MID);
  roof.add(seDeck, seHallTrim);
  podium.add(seHallGlass);

  // =========================================================================
  // 4. NW 224m LOWER SERVICE / BERTH WING (x=[-476.8..-252.5], z=[+3.5..+32.7])
  //    Verified against OSM way/209720470, landsd_strip_nw.png & ref_24_roof_terrace.jpg!
  // =========================================================================
  // Eastern segment (x=-405.4..-252.5, z=+3.5..+32.7 -> width 29.2m, len 152.9m, height 9.6m)
  const nwWingA = new T.Mesh(new T.BoxGeometry(153.2, 9.6, 29.2), darkPodiumMat);
  nwWingA.position.set(-328.9, 4.8, 18.1);
  podium.add(nwWingA);
  // Western tapered segment (x=-476.8..-405.4, z=+3.5..+27.4 -> width 23.9m, len 71.4m, height 8.8m)
  const nwWingB = new T.Mesh(new T.BoxGeometry(71.4, 8.8, 23.9), darkPodiumMat);
  nwWingB.position.set(-441.1, 4.4, 15.45);
  podium.add(nwWingB);

  // Light-silver standing-seam sloped canopy roof over SW half of NW wing (z=+13..+32, ref_24!)
  const nwRoofA = new T.Mesh(new T.BoxGeometry(154.0, 0.75, 19.6), silverPanelMat);
  nwRoofA.position.set(-329.0, 10.0, 22.8);
  const nwRoofB = new T.Mesh(new T.BoxGeometry(70.0, 0.70, 14.5), silverPanelMat);
  nwRoofB.position.set(-440.5, 9.2, 20.1);
  roof.add(nwRoofA, nwRoofB);

  // Iconic orange vertical louvers along NE face of NW wing (visible in ref_24_roof_terrace.jpg!)
  const nwLouverList = [];
  for (let x = -468; x <= -260; x += 6.0) {
    nwLouverList.push({ x, y: 4.5, z: 3.35, sx: 2.2, sy: 6.8, sz: 0.35 });
  }
  addInst(podium, new T.BoxGeometry(1, 1, 1), orangeAccentMat, nwLouverList, false);

  // Linear rooftop planter terrace along NE edge of NW wing (z=+4.5..+12.2, landsd_strip_nw.png!)
  const nwGardenStrip = new T.Mesh(new T.BoxGeometry(210.0, 0.5, 7.6), lawnMat);
  nwGardenStrip.position.set(-364.0, 9.85, 8.4);
  landscaping.add(nwGardenStrip);

  // =========================================================================
  // 5. FOUR TRANSVERSE LOUVERED-GLASS SKYLIGHT ATRIUM BRIDGES & CURVED SILVER SIDE HOODS
  //    Exact LandsD Z18 positions: x = -165.0, -21.0, +124.0, +267.5 (ref_11_park_aerial_2020.jpg!)
  // =========================================================================
  // Shared curved silver atrium wing hood profile (sweeps smoothly inward from outer coping |z|=23..15.5, ref_11!)
  const atriumHoodShape = new T.Shape();
  atriumHoodShape.moveTo(0, 0);
  atriumHoodShape.quadraticCurveTo(3.2, 2.0, 8.6, 2.35);
  atriumHoodShape.lineTo(8.6, 1.65);
  atriumHoodShape.quadraticCurveTo(3.5, 1.3, 0.5, -0.4);
  atriumHoodShape.closePath();

  const atriumSkylightList = [];
  const atriumColList = [];
  for (const ax of ATRIUM_XS) {
    const aw = (ax < -100 || ax > 200) ? 28.0 : 31.0;
    // Central elevated translucent sea-green-blue louvered glass skylight canopy (z=[-15..+15] around Z_MID)
    atriumSkylightList.push({ x: ax, y: Y_ROOF + 5.7, z: Z_MID, sx: aw, sy: 0.55, sz: 31.0 });

    // Flanking curved silver atrium roof canopies extending flush inward from outer coping toward skylight
    for (const sgn of [-1, 1]) {
      const hoodGeo = new T.ExtrudeGeometry(atriumHoodShape, { depth: aw, bevelEnabled: false });
      hoodGeo.translate(0, 0, -aw * 0.5);
      hoodGeo.rotateY(sgn > 0 ? -Math.PI / 2 : Math.PI / 2);
      const hood = new T.Mesh(hoodGeo, silverPanelMat);
      hood.position.set(ax, Y_L2 + 10.4, Z_MID + sgn * 24.1);
      shell.add(hood);
    }

    // Supporting dark-steel round columns under skylight atrium canopy (ref_13_park_skylight.jpg!)
    for (const dx of [-aw * 0.42, 0, aw * 0.42]) {
      for (const dz of [-14.2, 14.2]) {
        atriumColList.push({ x: ax + dx, y: Y_ROOF + 2.8, z: Z_MID + dz, sx: 0.42, sy: 5.6, sz: 0.42 });
      }
    }
  }
  addInst(roof, new T.BoxGeometry(1, 1, 1), skylightMat, atriumSkylightList, true);
  addInst(roof, new T.CylinderGeometry(0.5, 0.5, 1, 10), darkTrimMat, atriumColList, true);

  // =========================================================================
  // 6. ROOFTOP KAI TAK CRUISE TERMINAL PARK BASE ZONES (y=18.6m)
  //    Verified 1:1 from landsd_aligned_grid.png, ref_10_park_map.jpg, ref_11_park_aerial_2020.jpg!
  // =========================================================================
  // North Terrace Lawn (x=-238..-194)
  const nwLawn = new T.Mesh(new T.BoxGeometry(40.0, 0.35, 28.0), lawnMat);
  nwLawn.position.set(-216.0, Y_ROOF + 0.18, Z_MID);
  landscaping.add(nwLawn);

  // Court A (x=-150..-37): Botanical Garden & Water Garden (ref_11_park_aerial_2020.jpg!)
  const waterGardenPool = new T.Mesh(new T.BoxGeometry(44.0, 0.18, 17.5), waterPoolMat);
  waterGardenPool.position.set(-93.5, Y_ROOF + 0.09, Z_MID);
  roof.add(waterGardenPool);

  // Court B (x=-5..+108): Central Event Lawn (ref_12_park_lawn.jpg!)
  const eventLawn = new T.Mesh(new T.BoxGeometry(82.0, 0.38, 28.0), lawnMat);
  eventLawn.position.set(51.5, Y_ROOF + 0.19, Z_MID);
  landscaping.add(eventLawn);

  // Court C (x=+140..+253): Park Plaza, Rain Plaza & Gathering Plaza
  const rainPlazaPool = new T.Mesh(new T.BoxGeometry(20.0, 0.14, 15.0), waterPoolMat);
  rainPlazaPool.position.set(196.5, Y_ROOF + 0.07, Z_MID);
  roof.add(rainPlazaPool);

  // SE Viewing Lawn nested inside SE Prow Arch (x=+306..+338, oval green lawn from landsd_strip_se.png!)
  const seLawnGeo = new T.CylinderGeometry(15.5, 16.0, 0.42, 24);
  seLawnGeo.scale(1.12, 1.0, 0.92);
  const seLawn = new T.Mesh(seLawnGeo, lawnMat);
  seLawn.position.set(321.0, Y_ROOF + 0.21, Z_MID - 1.5);
  landscaping.add(seLawn);

  // Flanking green landscaped garden berms along all 3 courts (SW & NE edges inside curved walkways)
  const bermList = [];
  for (const cx of [-93.5, 51.5, 196.5]) {
    bermList.push({ x: cx, y: Y_ROOF + 0.35, z: Z_MID - 22.0, sx: 88.0, sy: 0.70, sz: 9.0 });
    bermList.push({ x: cx, y: Y_ROOF + 0.35, z: Z_MID + 21.0, sx: 88.0, sy: 0.70, sz: 7.5 });
  }
  addInst(landscaping, new T.BoxGeometry(1, 1, 1), lawnMat, bermList, false);

  // =========================================================================
  // 7. CONCRETE QUAY APRON & MARINE WHARF EDGE (way/205719345: 850m x 28.1m)
  // =========================================================================
  const apronDeck = new T.Mesh(new T.BoxGeometry(851.0, 1.15, 28.6), [
    concreteMat, concreteMat, apronMat, concreteMat, concreteMat, concreteMat,
  ]);
  apronDeck.position.set(-70.0, -0.58, 46.8);
  apron.add(apronDeck);

  // Subtle paved NE perimeter service apron strip & runway edge along building back (-Z)
  const backApron = new T.Mesh(new T.BoxGeometry(616.0, 0.24, 14.0), concreteMat);
  backApron.position.set(50.0, -0.12, Z_NE - 7.0);
  apron.add(backApron);

  // Viewer-only Victoria Harbour water apron framing the quay wall & runway tip cleanly (y=-1.18 >= -1.5!)
  if (!far && !atlas) {
    const waterMat = new T.MeshStandardMaterial({
      color: 0x1d4d5e,
      roughness: 0.22,
      metalness: 0.24,
    });
    const sea = new T.Mesh(new T.PlaneGeometry(920, 190), waterMat);
    sea.rotation.x = -Math.PI / 2;
    sea.position.set(-60.0, -1.18, 22.0);
    sea.receiveShadow = true;
    apron.add(sea);
  }

  // =========================================================================
  // 8. DISTANT "map" LIGHTWEIGHT FALLBACK SILHOUETTE (ZERO close/ leakage!)
  //    In mapExterior & viewer, close/details.js mounts all 5 Blender 5.2.6 LTS sculpted assets!
  // =========================================================================
  const PBB_XS = [-335.0, -270.0, -185.0, 100.0, 152.0, 211.0];

  if (far) {
    root.userData.lodPath = [[-450, 0], [-250, 0], [0, 0], [200, 0], [340, 0]];
    // Lightweight curved silver flank ribbons (475m x 2 sides)
    const flankShape = new T.Shape();
    flankShape.moveTo(0, 0);
    flankShape.quadraticCurveTo(2.0, 7.2, 12.6, 10.6);
    flankShape.lineTo(12.6, 9.8);
    flankShape.quadraticCurveTo(2.6, 6.6, 0.7, 0);
    flankShape.closePath();
    const flankGeo = new T.ExtrudeGeometry(flankShape, { depth: 475.0, bevelEnabled: false });
    flankGeo.translate(0, 0, -237.5);
    const swFlank = new T.Mesh(flankGeo, silverShellMat);
    swFlank.rotation.y = -Math.PI / 2;
    swFlank.position.set(45.3, Y_L2, Z_SW);
    const neFlank = new T.Mesh(flankGeo, silverShellMat);
    neFlank.rotation.y = Math.PI / 2;
    neFlank.position.set(45.3, Y_L2, Z_NE);
    shell.add(swFlank, neFlank);

    // Lightweight SE soaring prow arch silhouette & NW rounded loop
    const farSeArch = new T.Mesh(new T.TorusGeometry(33.5, 4.2, 8, 20, Math.PI), silverShellMat);
    farSeArch.position.set(312.0, Y_L2 + 12.5, Z_MID);
    farSeArch.rotation.set(Math.PI / 2 - 0.36, 0, -Math.PI / 2);
    shell.add(farSeArch);

    const farNwLoop = new T.Mesh(new T.TorusGeometry(33.5, 3.6, 8, 18, Math.PI), silverShellMat);
    farNwLoop.position.set(-216.0, Y_L2 + 10.2, Z_MID);
    farNwLoop.rotation.set(Math.PI / 2, 0, Math.PI / 2);
    shell.add(farNwLoop);

    // Lightweight Marine VTS Radar Tower & horizontal egg radome
    const farMast = new T.Mesh(new T.CylinderGeometry(2.1, 2.3, 18.0, 10), silverShellMat);
    farMast.position.set(327.0, Y_ROOF + 9.0, 18.5);
    const farDeck = new T.Mesh(new T.CylinderGeometry(4.4, 2.4, 2.2, 12), silverShellMat);
    farDeck.position.set(327.0, Y_ROOF + 15.8, 18.5);
    const farEgg = new T.Mesh(new T.SphereGeometry(4.2, 14, 10), radomeMat);
    farEgg.scale.set(1.68, 0.81, 1.0);
    farEgg.position.set(327.0, Y_ROOF + 21.0, 18.5);
    shell.add(farMast, farDeck, farEgg);

    // Lightweight 6 PBB gantries on quay apron (single InstancedMesh!)
    const farPbbList = PBB_XS.map(x => ({ x, y: 7.2, z: 45.5, sx: 21.0, sy: 13.5, sz: 22.0 }));
    addInst(gangways, new T.BoxGeometry(1, 1, 1), darkTrimMat, farPbbList, false);
  }

  // =========================================================================
  // 9. LOAD CLOSE-UP & VIEWER BLENDER ASSETS + PARK PERGOLAS + SIGNAGE + NIGHT LIGHTS
  // =========================================================================
  if (!far && typeof window.buildKaitakCruiseCloseDetails === "function") {
    window.buildKaitakCruiseCloseDetails({
      T, root, hk,
      groups: { podium, shell, roof, gangways, apron, landscaping, roundabout },
      mats: {
        silverShellMat, silverPanelMat, darkPodiumMat, darkTrimMat, corniceSilverMat,
        orangeAccentMat, curtainMat, concourseGlassMat, skylightMat, pergolaGlassMat,
        balustradeGlassMat, concreteMat, parkPaveMat, lawnMat, waterPoolMat, radomeMat,
      },
      consts: { Z_NE, Z_SW, Z_MID, HALF_W, Y_L1, Y_L2, Y_ROOF, BAY_W, BAY_START, BAY_COUNT, ATRIUM_XS, PBB_XS },
      nightGroup,
      dayGlassMats,
    });
  }

  hk.finish();

  // =========================================================================
  // 10. VIEWER CAMERAS (8 curated architectural viewpoints; wide panorama uses Orthographic!)
  // =========================================================================
  root.userData.detailViews = {
    orbit: {
      target: [-35, 14, 6],
      theta: 0.62, phi: 1.08,
      span: 240, frameWidth: 880,
      mobile: { span: 420, frameWidth: 880 },
      note: "850 米啟德郵輪碼頭全景 · 流線銀鋁外殼、天台公園、東南拱鼻與海事雷達塔",
    },
    prow: {
      target: [308, 22, 4],
      theta: 0.72, phi: 1.50,
      distance: 128, fieldOfView: 42,
      note: "東南鯉魚門挑空銀鋁拱鼻、白色蛋形海事雷達塔與升旗廣場",
    },
    park: {
      target: [60, 21, -2.5],
      theta: -1.57, phi: 1.24,
      distance: 270, fieldOfView: 44,
      note: "2.3 公頃啟德郵輪碼頭公園軸線 · 水園、中央草坪、弧形花棚與四座採光中庭",
    },
    promenade: {
      target: [56, 15.0, 27.6],
      theta: -1.46, phi: 1.54,
      distance: 26, fieldOfView: 52,
      note: "二樓海景開敞拱廊 · 圓角三角形銀鋁立面開孔與玻璃欄杆",
    },
    entrance: {
      target: [-252, 6.2, -9.5],
      theta: -1.78, phi: 1.50,
      distance: 46, fieldOfView: 48,
      note: "承豐道迴旋處車道入口、弧形西北拱環與「啟德郵輪碼頭」常設招牌",
    },
    quay: {
      target: [176, 11.5, 44],
      theta: 0.62, phi: 1.43,
      distance: 132, fieldOfView: 42,
      note: "維港二號泊位混凝土前沿、軌行鉸接式登船橋與繫船柱",
    },
    garden: {
      target: [84, 21.8, -1.5],
      theta: -1.32, phi: 1.48,
      distance: 58, fieldOfView: 48,
      note: "中央草坪、弧形舞台台階、鋼構玻璃遮陰花棚、天台植栽與遠眺海事雷達塔",
    },
    night: {
      target: [240, 18, 6],
      theta: 0.76, phi: 1.38,
      distance: 195, fieldOfView: 44,
      exposure: 0.78,
      lightScale: [0.22, 0.25, 0.30],
      note: "黃昏及夜間燈光 · 藍紫銀殼洗牆燈、大堂暖光、天台步道燈與雷達紅燈",
    },
  };

  root.userData.setPreviewView = function(id) {
    const isNight = id === "night";
    nightGroup.visible = isNight;
    hk.strength.value = isNight ? 0.16 : 1.0;
    for (const m of dayGlassMats) {
      if (m === concourseGlassMat) {
        m.emissive.setHex(isNight ? 0xffc670 : 0x000000);
        m.emissiveIntensity = isNight ? 0.68 : 0.0;
      } else if (m === curtainMat) {
        m.emissive.setHex(isNight ? 0xffb85c : 0x000000);
        m.emissiveIntensity = isNight ? 0.48 : 0.0;
      } else if (m === skylightMat) {
        m.emissive.setHex(isNight ? 0xffe2a8 : 0x000000);
        m.emissiveIntensity = isNight ? 0.52 : 0.0;
      } else if (m === pergolaGlassMat) {
        m.emissive.setHex(isNight ? 0x3b6cb8 : 0x000000);
        m.emissiveIntensity = isNight ? 0.22 : 0.0;
      }
    }
    silverShellMat.emissive.setHex(isNight ? 0x263f7a : 0x000000);
    silverShellMat.emissiveIntensity = isNight ? 0.32 : 0.0;
  };

  return root;
};
