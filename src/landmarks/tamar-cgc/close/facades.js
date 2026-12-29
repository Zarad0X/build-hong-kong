// Close-up & viewer articulated facades, curtain-wall mullions/spandrels, deeply recessed transparent interiors,
// Blender architectural hero assemblies, and sky-court / courtyard / portico detailing for tamar-cgc (Round 2 Overhaul).
window.buildTamarFacades = function(ctx) {
  const { T, groups, mats, consts, helpers } = ctx;
  const { cgo, legcoRoot, ewGroup, ceo, ground, park } = groups;
  const {
    portalSilver, ceoFrameMat, soffitMat, colSoffitMat, aluBright, aluMidDark, canopyMat, aluDark,
    corrugatedDarkMat, bronzeFin, whiteTrim, legcoLouverMat, concreteMat, graniteLight, graniteStep, blackGraniteMat,
    timberChamberMat, legcoDropoffMat, lobbyGlass, railGlass,
    interiorWallMat, interiorDarkMat, interiorWarmMat, interiorTimberMat,
  } = mats;
  const {
    H_TOTAL, H_SOFFIT, H_LINTEL, H_CONF,
    DRUM_R, H_LEGCO_OFF,
    CEO_X, CEO_Z, CEO_W, CEO_D, H_CEO_S, H_CEO_MID, H_CEO_N,
  } = consts;
  const { addBox, addCyl } = helpers;
  const PI = Math.PI;

  const dummy = new T.Object3D();
  function addInst(parent, geo, mat, list, shadow = true) {
    if (!list.length) return null;
    const im = new T.InstancedMesh(geo, mat, list.length);
    for (let i = 0; i < list.length; i++) {
      const it = list[i];
      dummy.position.set(it.x, it.y, it.z);
      dummy.rotation.set(it.rx || 0, it.ry || 0, it.rz || 0);
      dummy.scale.set(it.sx ?? 1, it.sy ?? 1, it.sz ?? 1);
      dummy.updateMatrix();
      im.setMatrixAt(i, dummy.matrix);
    }
    im.instanceMatrix.needsUpdate = true;
    im.castShadow = shadow;
    im.receiveShadow = shadow;
    parent.add(im);
    return im;
  }

  const unitBox = new T.BoxGeometry(1, 1, 1);

  // =========================================================================
  // 1. LEGISLATIVE COUNCIL CHAMBER DRUM, FLOATING CANOPY, PUBLIC GALLERY & DROP-OFF COLONNADE
  // Verified from 09.jpg (2020), 12.jpg (2013 drop-off), 20.jpg (2011 close-up)
  // =========================================================================
  // Blender Hero #1: Sweeping cantilevered elliptical saucer roof canopy (deep charcoal concave underside!)
  const legcoCanopyMesh = new T.Mesh(window.tamarLegcoCanopy(T), canopyMat);
  legcoCanopyMesh.position.set(0, 21.60, 0);
  legcoCanopyMesh.castShadow = true;
  legcoCanopyMesh.receiveShadow = true;
  legcoRoot.add(legcoCanopyMesh);

  // Blender Hero #2: Smooth upward-flaring honey-cedar conical Chamber inner drum (cylindrical UVs for vertical staves!)
  const legcoChamberGeo = window.tamarLegcoChamber(T);
  {
    const pos = legcoChamberGeo.attributes.position;
    const uvs = new Float32Array(pos.count * 2);
    for (let i = 0; i < pos.count; i++) {
      const px = pos.getX(i), py = pos.getY(i), pz = pos.getZ(i);
      const u = (Math.atan2(pz, px) / (PI * 2) + 1.0) % 1.0;
      const v = Math.max(0, Math.min(1, py / 15.2));
      uvs[i * 2] = u;
      uvs[i * 2 + 1] = v;
    }
    legcoChamberGeo.setAttribute("uv", new T.BufferAttribute(uvs, 2));
  }
  const legcoChamberMesh = new T.Mesh(legcoChamberGeo, timberChamberMat);
  legcoChamberMesh.position.set(0, 5.65, 0);
  legcoChamberMesh.castShadow = true;
  legcoChamberMesh.receiveShadow = true;
  legcoRoot.add(legcoChamberMesh);

  // Clean recessed public viewing gallery interior liner, warm soffit & frameless glass balustrade (y = 13.30..16.30, ref 09/20.jpg!)
  // R = 15.84 sits cleanly 19cm IN FRONT of tamarLegcoChamber's sloped back wall (15.55..15.65) -> ZERO sawtooth z-fighting!
  const galWall = new T.Mesh(new T.CylinderGeometry(15.84, 15.84, 2.94, 72, 1, true), interiorWallMat);
  galWall.position.y = 14.80;
  legcoRoot.add(galWall);
  const galCeiling = new T.Mesh(new T.RingGeometry(15.82, 18.08, 72), interiorWarmMat);
  galCeiling.rotation.x = PI / 2;
  galCeiling.position.y = 16.28;
  legcoRoot.add(galCeiling);
  const galRailGlass = new T.Mesh(new T.CylinderGeometry(17.50, 17.50, 1.06, 72, 1, true), railGlass);
  galRailGlass.position.y = 13.86;
  legcoRoot.add(galRailGlass);
  const galHandrail = new T.Mesh(new T.TorusGeometry(17.52, 0.04, 6, 72).rotateX(PI / 2), aluBright);
  galHandrail.position.y = 14.42;
  legcoRoot.add(galHandrail);

  // 72 slender closely-spaced exterior brushed-aluminium vertical fins (half-circle ~36 fins matching 09.jpg & 20.jpg!)
  const legcoFinList = [];
  const legcoInnerMullList = [];
  for (let i = 0; i < 72; i++) {
    const a = (i / 72) * PI * 2;
    const lx = Math.cos(a) * (DRUM_R + 0.28);
    const lz = -Math.sin(a) * (DRUM_R + 0.28);
    if (lz > 15.5 && lx > -21 && lx < 13) continue;
    legcoFinList.push({ x: lx, y: 13.45, z: lz, ry: a + PI / 2, sx: 0.075, sy: 15.6, sz: 0.56 });
    const ix = Math.cos(a) * (DRUM_R - 0.12);
    const iz = -Math.sin(a) * (DRUM_R - 0.12);
    legcoInnerMullList.push({ x: ix, y: 13.45, z: iz, ry: a + PI / 2, sx: 0.07, sy: 15.4, sz: 0.18 });
  }
  addInst(legcoRoot, unitBox, aluBright, legcoFinList, true);
  addInst(legcoRoot, unitBox, aluDark, legcoInnerMullList, false);

  // 11 ultra-slim stainless horizontal glazing transoms around drum (ref 20.jpg!)
  for (let k = 0; k <= 10; k++) {
    const yt = 5.82 + (k / 10) * 15.26;
    const rad = k === 0 || k === 10 ? 0.10 : (k % 3 === 0 ? 0.055 : 0.032);
    const ringGeo = new T.TorusGeometry(DRUM_R + 0.08, rad, 6, 64);
    ringGeo.rotateX(PI / 2);
    const rm = new T.Mesh(ringGeo, k === 0 || k === 10 ? aluBright : aluMidDark);
    rm.position.y = yt;
    legcoRoot.add(rm);
  }

  // Drum Ground Colonnade ("鼓底", ref 12.jpg): bold striped granite driveway, deep lit lobby interior, automatic glass doors & flush strip lights!
  addCyl(legcoRoot, legcoDropoffMat, 0, 0.16, 0, 29.5, 29.5, 0.12, 56);
  // Crisp white painted directional traffic arrow on the striped granite driveway (polygonOffset -> ZERO flicker!)
  const dropMarkMat = new T.MeshStandardMaterial({
    color: 0xf2f4f5, roughness: 0.46, metalness: 0.06,
    polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2,
  });
  addBox(legcoRoot, dropMarkMat, -11.5, 0.226, -22.2, 4.2, 0.014, 0.38, 0.12);
  addBox(legcoRoot, dropMarkMat, -13.1, 0.226, -22.8, 1.35, 0.014, 0.34, 0.68);
  addBox(legcoRoot, dropMarkMat, -13.1, 0.226, -21.9, 1.35, 0.014, 0.34, -0.44);
  // Deeply recessed warm-lit ground lobby core (R = 10.6 -> 5.9m visible interior depth through clear lobbyGlass!)
  addCyl(legcoRoot, interiorWallMat, 0, 2.75, 0, 10.6, 10.6, 5.2, 36);
  addCyl(legcoRoot, interiorWarmMat, 0, 5.14, 0, 16.2, 16.2, 0.12, 36);
  // Interior structural columns & warm reception desk visible inside the clear lobby glass (ref 12.jpg!)
  for (let i = 0; i < 8; i++) {
    const a = -PI * 0.05 + (i / 7) * PI * 1.15;
    addCyl(legcoRoot, interiorWallMat, Math.cos(a) * 13.6, 2.65, -Math.sin(a) * 13.6, 0.45, 0.45, 5.1, 12);
  }
  addBox(legcoRoot, interiorTimberMat, 0, 0.65, -12.6, 5.2, 1.05, 1.1);
  // Crisp slender stainless vertical lobby mullions & clear automatic double entrance doors (ref 12.jpg!)
  const drumLobbyMull = [];
  for (let i = 0; i < 40; i++) {
    const a = (i / 40) * PI * 2;
    const mx = Math.cos(a) * 16.56, mz = -Math.sin(a) * 16.56;
    if (mz > 10 && mx > -15 && mx < 12) continue;
    drumLobbyMull.push({ x: mx, y: 2.75, z: mz, ry: a + PI / 2, sx: 0.08, sy: 5.45, sz: 0.18 });
  }
  addInst(legcoRoot, unitBox, aluBright, drumLobbyMull, true);
  // Automatic double glass entrance doors facing north & NW drop-off bays (ref 12.jpg right!)
  for (const ang of [PI * 0.5, PI * 0.68, PI * 0.32]) {
    const dg = new T.Group();
    dg.position.set(Math.cos(ang) * 16.64, 0, -Math.sin(ang) * 16.64);
    dg.rotation.y = ang - PI / 2;
    legcoRoot.add(dg);
    addBox(dg, aluBright, 0, 2.62, 0, 5.4, 0.14, 0.22);
    for (const dx of [-2.65, -1.25, 0, 1.25, 2.65]) addBox(dg, aluBright, dx, 1.32, 0, 0.08, 2.64, 0.16);
    addBox(dg, aluBright, -0.62, 1.05, 0.08, 0.95, 0.04, 0.06); // Horizontal stainless door push bars
    addBox(dg, aluBright, 0.62, 1.05, 0.08, 0.95, 0.04, 0.06);
  }
  // Flush recessed radial linear ceiling lights in bright satin silver colonnade soffit (ref 12.jpg!)
  const soffitStripList = [];
  for (let i = 0; i < 20; i++) {
    const a = -PI * 0.08 + (i / 19) * PI * 1.36;
    for (const rad of [18.5, 22.0]) {
      soffitStripList.push({
        x: Math.cos(a) * rad, y: 5.195, z: -Math.sin(a) * rad,
        ry: a + PI / 2, sx: 0.08, sy: 0.02, sz: 2.2,
      });
    }
  }
  addInst(legcoRoot, unitBox, interiorWarmMat, soffitStripList, false);

  // =========================================================================
  // 2. LEGCO 14-STOREY OFFICE BLOCK (64.0m), DEEP 5F SKY-GARDEN, EAST ENTRANCE,
  //    SOUTH WIDE WHITE LOUVER BOX + 3D CALLIGRAPHIC "立" EMBLEM, AND BAMBOO COURTYARD
  // Verified from 01.jpg, 06.jpg, 13.jpg, 21.jpg, 24.jpg, 27.jpg
  // =========================================================================
  const legcoDarkMull = [];
  const legcoSilverFin = [];
  const legcoGunmetalFin = [];
  const legcoWhiteFin = [];

  // 2A. LegCo Office Block East, West & North dense dark metallic vertical fins & horizontal floor spandrels (ref 01/06/21!)
  for (let z = 2.4; z <= 93.6; z += 2.4) {
    // Upper overhanging east facade (y = 27.4..H_LEGCO_OFF, x = 34.08)
    legcoDarkMull.push({ x: 34.08, y: (27.4 + H_LEGCO_OFF) / 2, z, sx: 0.34, sy: H_LEGCO_OFF - 27.4, sz: 0.11 });
    // Lower 4 storeys east podium (y = 6.4..19.8m, x = 34.58)
    legcoDarkMull.push({ x: 34.58, y: (6.4 + 19.8) / 2, z, sx: 0.28, sy: 13.4, sz: 0.11 });
    // Deeply recessed 2-storey East Sky-Garden glazed wall mullions (x = 27.26, y = 19.8..27.4m!)
    legcoDarkMull.push({ x: 27.26, y: 23.6, z, sx: 0.22, sy: 7.5, sz: 0.10 });
    // West facade facing Tamar Park / Council Block (x = 12.54)
    legcoDarkMull.push({ x: 12.54, y: (27.4 + H_LEGCO_OFF) / 2, z, sx: 0.30, sy: H_LEGCO_OFF - 27.4, sz: 0.11 });
  }
  // Extra intermediate slender vertical metallic fins on upper east face for crisp metallic rib texture (ref 06.jpg!)
  for (let z = 3.6; z <= 92.4; z += 2.4) {
    legcoGunmetalFin.push({ x: 34.14, y: (27.4 + H_LEGCO_OFF) / 2, z, sx: 0.24, sy: H_LEGCO_OFF - 27.4, sz: 0.07 });
  }
  // Horizontal floor spandrel ledges (every 4.0m storey!)
  for (let y = 10.6; y <= H_LEGCO_OFF - 1.5; y += 4.0) {
    if (y > 19.4 && y < 27.2) continue;
    const isLow = y < 19.8;
    legcoDarkMull.push({ x: isLow ? 34.58 : 34.08, y, z: 48.0, sx: 0.28, sy: 0.24, sz: 94.2 });
    legcoDarkMull.push({ x: 12.54, y, z: 48.0, sx: 0.28, sy: 0.24, sz: 94.2 });
    legcoDarkMull.push({ x: isLow ? 23.55 : 23.3, y, z: 0.88, sx: isLow ? 22.1 : 21.6, sy: 0.24, sz: 0.28 });
  }
  // North facade vertical dark mullions (z = 0.88, visible in 01.jpg & 09.jpg!)
  for (let x = 13.4; x <= 33.4; x += 2.0) {
    legcoDarkMull.push({ x, y: (27.4 + H_LEGCO_OFF) / 2, z: 0.88, sx: 0.11, sy: H_LEGCO_OFF - 27.4, sz: 0.28 });
  }
  // Deeply shadowed structural columns & clean low guardrail inside the TRUE 2-storey 6.8m-deep East Sky-Garden cavity (Fixes #12, ref 06.jpg!)
  for (let z = 12.0; z <= 86.0; z += 14.5) {
    addBox(legcoRoot, aluDark, 32.4, 23.6, z, 0.88, 7.6, 0.88);
  }
  addBox(legcoRoot, aluDark, 27.4, 23.6, 48.0, 0.24, 0.24, 92.0); // Recessed mid-level transom inside shadow cavity
  addBox(legcoRoot, railGlass, 34.48, 20.52, 48.0, 0.08, 1.18, 93.0);
  addBox(legcoRoot, aluDark, 34.48, 21.14, 48.0, 0.12, 0.08, 93.0);

  // 2B. South Facade Lower Dark Vertical Fins & FULL-HEIGHT WIDE WHITE VERTICAL LOUVER BOX + 3D CALLIGRAPHIC "立" EMBLEM (Fixes #3, ref 24.jpg!)
  for (let x = 13.2; x <= 33.4; x += 0.90) {
    legcoDarkMull.push({ x, y: 15.5, z: 95.2, sx: 0.11, sy: 18.2, sz: 0.48 });
  }
  // Wide full-height silver-white vertical louver box spanning 76% of south face (x = 17.8..34.0 = 16.2m wide, y = 26.5..H_LEGCO_OFF FLUSH WITH ROOF! Fixes #3, ref 24.jpg!)
  // 33 crisp slender vertical anodised silver-white louvers over pitch-black backing -> unmistakable crisp rib contrast matching 24.jpg!
  const boxH = H_LEGCO_OFF - 26.5;
  const boxYMid = (26.5 + H_LEGCO_OFF) / 2;
  const boxAluMat = legcoLouverMat || whiteTrim;
  for (let x = 18.0; x <= 33.90; x += 0.49) {
    legcoWhiteFin.push({ x, y: boxYMid, z: 95.92, sx: 0.046, sy: boxH, sz: 0.30 });
  }
  // Crisp anodised silver-white top (flush with roof parapet!), bottom & corner framing wrapping the wide full-height louver box (ref 24.jpg!)
  addBox(legcoRoot, boxAluMat, 25.9, H_LEGCO_OFF + 0.18, 95.96, 16.4, 0.44, 0.96);
  addBox(legcoRoot, boxAluMat, 25.9, 26.32, 95.96, 16.4, 0.38, 0.96);
  addBox(legcoRoot, boxAluMat, 17.75, boxYMid, 95.96, 0.28, boxH + 0.4, 0.94);
  addBox(legcoRoot, boxAluMat, 34.05, H_LEGCO_OFF / 2, 95.15, 0.44, H_LEGCO_OFF + 0.6, 0.56);

  // Blender Hero #6: Sculpted 3D flowing calligraphic seal-script "立" emblem crisply proportioned at LOWER-RIGHT of wide full-height louver box (ref 24.jpg!)
  const legcoEmblemMesh = new T.Mesh(window.tamarLegcoEmblem(T), aluBright);
  legcoEmblemMesh.position.set(30.6, 31.6, 96.42);
  legcoEmblemMesh.scale.setScalar(0.98);
  legcoEmblemMesh.castShadow = true;
  legcoEmblemMesh.receiveShadow = true;
  legcoRoot.add(legcoEmblemMesh);

  // 2C. LegCo East Ground Entrance Porch — Transparent Lobby, Automatic Double Doors & Rooftop Bamboo Glass Terrace (ref 21.jpg!)
  // Warm deeply-recessed interior lobby behind clear lobbyGlass (x = 24..29.8, z = 12..54!)
  addBox(legcoRoot, interiorWallMat, 25.2, 3.2, 33.0, 1.0, 6.0, 40.0);
  addBox(legcoRoot, interiorWarmMat, 27.6, 5.75, 33.0, 3.8, 0.14, 38.0);
  for (const zi of [18, 28, 38, 48]) {
    addCyl(legcoRoot, interiorWallMat, 27.8, 3.0, zi, 0.38, 0.38, 5.8, 12);
  }
  addBox(legcoRoot, interiorTimberMat, 26.8, 0.62, 33.0, 1.2, 1.05, 6.4); // Lobby reception desk visible inside glass!
  // Fine vertical white/silver glass mullions along East Lobby (z = 12..54, every 1.6m, ref 21.jpg!)
  for (let z = 12.4; z <= 53.8; z += 1.65) {
    legcoSilverFin.push({ x: 29.88, y: 3.2, z, sx: 0.16, sy: 6.4, sz: 0.08 });
  }
  addBox(legcoRoot, aluBright, 29.92, 2.75, 33.0, 0.16, 0.12, 42.0); // Horizontal entrance transom bar
  // Clearly framed automatic double glass entrance doors (z = 36..41 and z = 45..50, ref 21.jpg center-right!)
  for (const zd of [38.5, 47.5]) {
    addBox(legcoRoot, aluBright, 30.02, 2.68, zd, 0.24, 0.14, 4.4);
    for (const dz of [-2.15, -1.0, 0, 1.0, 2.15]) addBox(legcoRoot, aluBright, 30.04, 1.34, zd + dz, 0.18, 2.68, 0.08);
  }
  // Bright recessed white canopy soffit & recessed circular downlights (y = 5.85 -> above groundAt +6m cutoff! Fixes F[23], ref 21.jpg!)
  addBox(legcoRoot, colSoffitMat || soffitMat, 32.8, 5.85, 49.0, 6.9, 0.06, 73.2);
  for (let zl = 18; zl <= 80; zl += 6.2) {
    addCyl(legcoRoot, interiorWarmMat, 33.4, 5.80, zl, 0.16, 0.16, 0.03, 8);
  }
  // Rooftop Bamboo Terrace clear glass balustrade directly atop white L-portal canopy (z = 16..58, y = 8.0..9.3m, ref 21.jpg!)
  addBox(legcoRoot, railGlass, 36.12, 8.66, 37.0, 0.10, 1.32, 42.0);
  addBox(legcoRoot, aluBright, 36.12, 9.33, 37.0, 0.12, 0.08, 42.2);
  addBox(legcoRoot, railGlass, 33.8, 8.66, 58.0, 4.7, 1.32, 0.10);
  addBox(legcoRoot, railGlass, 33.8, 8.66, 16.0, 4.7, 1.32, 0.10);

  // 2D. LegCo South Council Connecting Wing West Facade facing Tamar Park — BRIGHT SILVER-WHITE FINE VERTICAL FINS matching drum (Fixes #13, ref 14/23/26!)
  for (let z = 2.0; z <= 84.0; z += 0.90) {
    legcoSilverFin.push({ x: -22.84, y: 11.8, z, sx: 0.42, sy: 13.6, sz: 0.065 });
  }
  for (const yl of [5.1, 9.6, 14.1, 18.55]) {
    legcoSilverFin.push({ x: -22.65, y: yl, z: 43.0, sx: 0.34, sy: 0.18, sz: 84.2 });
  }
  for (let z = 8.0; z <= 80.0; z += 9.0) {
    addBox(legcoRoot, aluDark, -21.8, 2.5, z, 0.85, 5.0, 0.85);
  }
  // Visible warm-lit interior lobby corridor behind transparent South Council Wing ground glass
  addBox(legcoRoot, interiorWallMat, -16.8, 2.5, 43.0, 1.0, 4.6, 78.0);
  addBox(legcoRoot, interiorWarmMat, -19.2, 4.7, 43.0, 3.6, 0.12, 78.0);

  // 2E. LegCo Ground-Floor Bamboo Garden Courtyard (verified directly from 13.jpg!):
  // Open paved passage along west flank of South Council Wing (x_local = -28.5..-22.0, z_local = 14..60!)
  // Upper overhanging weathered fair-faced concrete parapet beam (y = 3.8..6.4m) + corrugated dark wall + vertical timber slats!
  addBox(legcoRoot, concreteMat, -22.5, 5.15, 38.0, 1.6, 2.6, 44.0);
  addBox(legcoRoot, corrugatedDarkMat, -22.85, 2.0, 38.0, 0.35, 3.9, 43.0);
  // Warm vertical wooden louver slats behind the black granite bamboo planters (ref 13.jpg right!)
  const woodSlatList = [];
  for (let z = 20.0; z <= 56.0; z += 0.26) {
    woodSlatList.push({ x: -23.12, y: 1.25, z, sx: 0.10, sy: 2.35, sz: 0.08 });
  }
  addInst(legcoRoot, unitBox, interiorTimberMat, woodSlatList, true);
  // Row of 6 stepped GLOSSY BLACK POLISHED GRANITE bamboo planters (ref 13.jpg center-right!)
  for (let i = 0; i < 6; i++) {
    const zp = 22.0 + i * 6.0;
    addBox(legcoRoot, blackGraniteMat, -24.8, 0.32, zp, 2.8, 0.64, 4.6);  // Lower stepped granite plinth
    addBox(legcoRoot, blackGraniteMat, -24.5, 0.82, zp, 2.1, 0.42, 4.0);  // Upper recessed planter curb
  }
  // Far north end of the bamboo courtyard: dark stone lintel + crystal-clear glazed lobby entrance doors (ref 13.jpg far-left!)
  addBox(legcoRoot, corrugatedDarkMat, -26.2, 4.2, 14.5, 7.6, 3.4, 2.6);
  addBox(legcoRoot, lobbyGlass, -26.2, 1.35, 14.2, 7.2, 2.7, 0.14);
  addBox(legcoRoot, interiorWallMat, -26.2, 1.35, 11.4, 6.8, 2.6, 0.4);
  addBox(legcoRoot, interiorWarmMat, -26.2, 2.55, 12.8, 6.4, 0.10, 2.4);
  for (const xd of [-29.2, -27.4, -25.6, -23.8]) addBox(legcoRoot, aluBright, xd, 1.35, 14.25, 0.09, 2.7, 0.14);
  // Paved pale-granite courtyard floor extending smoothly under the bamboo passage
  addBox(legcoRoot, graniteLight, -27.8, 0.18, 37.0, 10.5, 0.16, 48.0);

  addInst(legcoRoot, unitBox, aluDark, legcoDarkMull, true);
  addInst(legcoRoot, unitBox, aluMidDark, legcoGunmetalFin, true);
  addInst(legcoRoot, unitBox, aluBright, legcoSilverFin, true);
  addInst(legcoRoot, unitBox, legcoLouverMat || whiteTrim, legcoWhiteFin, true);

  // 2F. Smooth 36-segment Curved Fair-Faced Concrete Spiral Garden Ramp NW of LegCo (ref 20.jpg!)
  const rampPos = [], rampIdx = [];
  const RSEG = 36, RW = 3.4;
  for (let i = 0; i <= RSEG; i++) {
    const t = i / RSEG;
    const a = PI * 0.14 + t * PI * 1.16;
    const cx = 25.5 + Math.cos(a) * 11.5, cz = -81.0 + Math.sin(a) * 15.5;
    const nx = Math.cos(a), nz = Math.sin(a);
    const yh = 0.55 + t * 2.85;
    const base = rampPos.length / 3;
    const ox = cx + nx * (RW * 0.5), oz = cz + nz * (RW * 0.5);
    const ix = cx - nx * (RW * 0.5), iz = cz - nz * (RW * 0.5);
    rampPos.push(ox, 0.1, oz, ox, yh, oz, ix, yh, iz, ix, 0.1, iz);
    if (i > 0) {
      const p = base - 4;
      rampIdx.push(p, base, base + 1, p, base + 1, p + 1);
      rampIdx.push(p + 1, base + 1, base + 2, p + 1, base + 2, p + 2);
      rampIdx.push(p + 2, base + 2, base + 3, p + 2, base + 3, p + 3);
    }
  }
  const rampGeo = new T.BufferGeometry();
  rampGeo.setAttribute("position", new T.Float32BufferAttribute(rampPos, 3));
  rampGeo.setIndex(rampIdx);
  rampGeo.computeVertexNormals();
  const rampMesh = new T.Mesh(rampGeo, concreteMat);
  rampMesh.castShadow = rampMesh.receiveShadow = true;
  park.add(rampMesh);

  const rampRailPts = [];
  for (let i = 0; i <= 18; i++) {
    const t = i / 18;
    const a = PI * 0.14 + t * PI * 1.16;
    const rx = 25.5 + Math.cos(a) * (11.5 + RW * 0.45);
    const rz = -81.0 + Math.sin(a) * (15.5 + RW * 0.45);
    const ry = 0.55 + t * 2.85;
    rampRailPts.push(new T.Vector3(rx, ry + 1.0, rz));
    addBox(park, aluBright, rx, ry + 0.5, rz, 0.06, 1.0, 0.06);
  }
  const rampRailGeo = new T.TubeGeometry(new T.CatmullRomCurve3(rampRailPts), 36, 0.04, 6, false);
  park.add(new T.Mesh(rampRailGeo, aluBright));

  // =========================================================================
  // 3. CHIEF EXECUTIVE'S OFFICE (行政長官辦公室) ARTICULATED FACADES & ATRIUM
  // Verified from 29.jpg (NW snow-white frame, clear spider atrium, copper-bronze louvers, tall dark fence),
  // 19.jpg (East 2-step terraced skyline & ultra-fine dark-silver louvers), 10.jpg (Pond/East plinth)
  // =========================================================================
  const ceoSilverMull = [];
  const ceoGunmetalFins = [];
  const ceoBronzeFins = [];
  const ceoDarkFrames = [];
  const northZ = CEO_Z - CEO_D / 2; // -60.15

  // 3A. North Ceremonial Spider-Glazed Atrium (ref 29.jpg): slender structural glass fins, warm honey-timber ceiling & corridors!
  const atriumZ = northZ + 3.85;
  for (let xm = CEO_X - 11.8; xm <= CEO_X + 11.9; xm += 2.36) {
    ceoSilverMull.push({ x: xm, y: H_CEO_N / 2 - 0.5, z: atriumZ + 0.18, sx: 0.075, sy: H_CEO_N - 4.8, sz: 0.44 });
  }
  for (const ym of [6.4, 10.4, 14.4, 18.4, 21.6]) {
    ceoSilverMull.push({ x: CEO_X, y: ym, z: atriumZ, sx: CEO_W - 7.0, sy: 0.09, sz: 0.20 });
    // Visible interior cantilevered warm-timber/concrete gallery walkways behind clear spider glass (ref 29.jpg!)
    if (ym > 7 && ym < 21) {
      addBox(ceo, interiorTimberMat, CEO_X, ym, atriumZ + 4.8, CEO_W - 7.8, 0.42, 6.2);
      addBox(ceo, interiorWarmMat, CEO_X, ym - 0.25, atriumZ + 3.6, CEO_W - 8.8, 0.08, 2.0);
      addBox(ceo, railGlass, CEO_X, ym + 0.65, atriumZ + 1.8, CEO_W - 8.0, 1.05, 0.08);
    }
  }
  // Ground-floor double-height ceremonial entrance vestibule, framed glass doors & warm interior (ref 29.jpg!)
  addBox(ceo, interiorWallMat, CEO_X + 1.4, 2.75, northZ + 8.6, 17.0, 5.4, 0.4);
  addBox(ceo, interiorWarmMat, CEO_X + 1.4, 5.25, northZ + 5.8, 17.0, 0.12, 4.4);
  for (let xd = CEO_X - 5.8; xd <= CEO_X + 9.0; xd += 2.45) {
    ceoSilverMull.push({ x: xd, y: 2.75, z: northZ + 3.6, sx: 0.10, sy: 5.4, sz: 0.14 });
  }
  // Sleek white entrance canopy recessed circular downlights (ref 29.jpg!)
  for (let xl = CEO_X - 6.0; xl <= CEO_X + 9.5; xl += 3.8) {
    for (const zl of [northZ - 4.2, northZ - 1.2]) {
      addCyl(ceo, interiorWarmMat, xl, 5.52, zl, 0.16, 0.16, 0.03, 8);
    }
  }

  // 3B. West Facade facing Tim Wa Avenue (ref 29.jpg right!):
  // 31 CLEARLY-SPACED 3D MUTED BRONZE-TAUPE VERTICAL LOUVERS tucked tightly INTO snow-white cornice over dark glazing with visible shadow/glass slots! (Fixes F[29]!)
  for (let zf = -36.4; zf <= 10.6; zf += 1.54) {
    ceoBronzeFins.push({ x: CEO_X - CEO_W / 2 - 0.11, y: 14.725, z: zf, sx: 0.34, sy: 16.25, sz: 0.10 });
  }
  // Recessed cool-silver horizontal spandrels & glass strips clearly peeking between every bronze louver (top kept below cornice! ref 29.jpg!)
  for (const yf of [8.2, 12.0, 15.8, 19.6]) {
    ceoSilverMull.push({ x: CEO_X - CEO_W / 2 + 0.34, y: yf, z: -12.9, sx: 0.26, sy: 0.34, sz: 47.4 });
    ceoDarkFrames.push({ x: CEO_X - CEO_W / 2 + 0.22, y: yf, z: -12.9, sx: 0.16, sy: 0.14, sz: 47.4 });
  }
  // Ground-floor recessed west glazing mullions below the snow-white spandrel band (ref 29.jpg)
  for (let zf = -35.0; zf <= 10.0; zf += 2.8) {
    ceoSilverMull.push({ x: CEO_X - CEO_W / 2 + 0.42, y: 2.3, z: zf, sx: 0.12, sy: 4.5, sz: 0.10 });
  }

  // 3C. East Facade facing Tamar Park (Fixes #9, ref 19.jpg & 10.jpg!):
  // ULTRA-FINE CLOSELY-SPACED (0.56m pitch!) BRIGHT ANODIZED SILVER-GREY ALUMINUM VERTICAL LOUVERS cleanly capped below the 2-STEP WHITE PARAPET!
  for (let zf = -36.5; zf <= 12.6; zf += 0.56) {
    const inSouth = zf >= -12.0;
    const hFin = inSouth ? 19.1 : 16.4;
    const yMid = inSouth ? 15.25 : 13.90;
    ceoSilverMull.push({ x: CEO_X + CEO_W / 2 + 0.06, y: yMid, z: zf, sx: 0.46, sy: hFin, sz: 0.065 });
  }
  for (const yf of [8.6, 13.0, 17.4, 21.8]) {
    ceoDarkFrames.push({ x: CEO_X + CEO_W / 2 - 0.35, y: yf, z: -12.0, sx: 0.36, sy: 0.26, sz: 49.0 });
  }
  // South facade crisp vertical bright silver fins (ref 10.jpg & 240°)
  for (let xf = CEO_X - 14.0; xf <= CEO_X + 14.0; xf += 1.2) {
    ceoSilverMull.push({ x: xf, y: 13.6, z: CEO_Z + CEO_D / 2 + 0.08, sx: 0.09, sy: 23.6, sz: 0.42 });
  }

  addInst(ceo, unitBox, aluBright, ceoSilverMull, true);
  addInst(ceo, unitBox, aluMidDark, ceoGunmetalFins, true);
  addInst(ceo, unitBox, bronzeFin, ceoBronzeFins, true);
  addInst(ceo, unitBox, aluDark, ceoDarkFrames, true);

  // 3D. CEO Office TALL DARK-GREY SLATTED SECURITY PERIMETER FENCE & TRANSPARENT GLASS GUARDHOUSE (ref 29.jpg bottom!)
  const fenceZ = northZ - 11.2;
  // Tall 3.4m dark-charcoal slatted vertical security fence (NOT short pale white garden fence!)
  addBox(ceo, aluMidDark, CEO_X - 5.2, 3.45, fenceZ, 19.6, 0.14, 0.14);
  addBox(ceo, aluMidDark, CEO_X - 5.2, 2.35, fenceZ, 19.6, 0.12, 0.12);
  addBox(ceo, aluMidDark, CEO_X - 5.2, 0.42, fenceZ, 19.6, 0.14, 0.14);
  addBox(ceo, concreteMat, CEO_X - 5.2, 0.22, fenceZ, 19.8, 0.32, 0.32);
  const picketList = [];
  for (let fx = CEO_X - 14.9; fx <= CEO_X + 4.5; fx += 0.24) {
    picketList.push({ x: fx, y: 1.94, z: fenceZ, sx: 0.055, sy: 3.10, sz: 0.095 });
  }
  // Return corner slatted fence running south toward the guardhouse (ref 29.jpg bottom-center!)
  addBox(ceo, aluMidDark, CEO_X - 14.9, 1.94, fenceZ + 2.8, 0.14, 3.10, 5.6);
  for (let fz = fenceZ + 0.3; fz <= fenceZ + 5.3; fz += 0.24) {
    picketList.push({ x: CEO_X - 14.95, y: 1.94, z: fz, sx: 0.095, sy: 3.10, sz: 0.055 });
  }
  addInst(ceo, unitBox, aluMidDark, picketList, true);
  // Sleek tall TRANSPARENT glass-and-dark-steel security guard booth (ref 29.jpg bottom-right!)
  const gbX = CEO_X - 16.5, gbZ = northZ - 5.2;
  addBox(ceo, lobbyGlass, gbX, 1.65, gbZ, 2.7, 3.1, 2.7);
  addBox(ceo, aluDark, gbX, 3.28, gbZ, 3.15, 0.22, 3.15); // Flat dark steel roof overhang
  for (const dx of [-1.32, 1.32]) for (const dz of [-1.32, 1.32]) {
    addBox(ceo, aluDark, gbX + dx, 1.65, gbZ + dz, 0.14, 3.15, 0.14); // Crisp dark corner steel mullions
  }
  addBox(ceo, interiorTimberMat, gbX, 0.85, gbZ, 1.5, 0.92, 0.78);   // Interior security desk visible through clear glass!
  addBox(ceo, interiorWarmMat, gbX, 3.10, gbZ, 1.4, 0.06, 1.4);      // Glowing interior ceiling light!

  // =========================================================================
  // 4. CENTRAL GOVERNMENT OFFICES ("DOOR ALWAYS OPEN") ARTICULATED FACADES
  // Calibrated to H_TOTAL = 98.5m, H_SOFFIT = 75.5m, H_LINTEL = 80.2m, West Wing x=-76.5..-37.0, Bridge stops at x=+45.8!
  // =========================================================================
  const louverGeo = window.tamarCgoLouverBay(T);
  const silverLouverList = [];

  // 4A. CGO High Block Bridge North facade (z = 37.65, y = H_LINTEL..H_TOTAL, ends cleanly at x = +41.8!)
  for (let y = H_LINTEL + 0.35; y <= H_TOTAL - 4.2; y += 4.0) {
    for (let x = -40; x <= 38; x += 6.0) {
      if (y > 90.5 && x > -27 && x < -9.5) continue; // Keep open-sky structural grid clear!
      silverLouverList.push({ x, y, z: 37.65, ry: PI });
    }
  }
  // 4B. CGO High Block Bridge South facade (z = 98.75)
  for (let y = H_LINTEL + 0.35; y <= H_TOTAL - 4.2; y += 4.0) {
    for (let x = -40; x <= 38; x += 6.0) {
      if (y > 90.5 && x > -27 && x < -9.5) continue; // Keep open-sky structural grid clear on BOTH sides!
      silverLouverList.push({ x, y, z: 98.75, ry: 0 });
    }
  }
  // 4C. CGO West Wing North (z = 37.65) & South (z = 98.75) articulated 1-storey louver bays
  for (let y = 10.0; y <= H_TOTAL - 4.5; y += 8.0) {
    for (const x of [-73.0, -67.0, -61.0, -55.0, -49.0, -43.5]) {
      silverLouverList.push({ x, y, z: 37.65, ry: PI });
      silverLouverList.push({ x, y, z: 98.75, ry: 0 });
    }
  }
  // 4D. CGO West Wing Conference Hall west facade (x = -88.55)
  for (let y = 2.8; y <= H_CONF - 4.2; y += 4.2) {
    for (let z = 41.5; z <= 79.5; z += 6.0) {
      silverLouverList.push({ x: -88.55, y, z, ry: -PI / 2 });
    }
  }
  addInst(cgo, louverGeo, aluBright, silverLouverList, true);

  // DENSE FULL-HEIGHT VERTICAL SILVER ALUMINIUM FINS on West Wing & High Block (ref 01/14/23/26.jpg!)
  const cgoMullSilver = [];
  for (let x = -75.8; x <= -44.2; x += 1.48) {
    cgoMullSilver.push({ x, y: H_TOTAL / 2, z: 37.54, sx: 0.09, sy: H_TOTAL - 1.5, sz: 0.42 });
    cgoMullSilver.push({ x, y: H_TOTAL / 2, z: 98.86, sx: 0.09, sy: H_TOTAL - 1.5, sz: 0.42 });
  }
  for (let x = -42.0; x <= 41.4; x += 1.55) {
    if (x > -26.2 && x < -10.2) {
      cgoMullSilver.push({ x, y: (H_LINTEL + 91.2) / 2, z: 37.54, sx: 0.09, sy: 91.2 - H_LINTEL, sz: 0.40 });
      cgoMullSilver.push({ x, y: (H_LINTEL + 91.2) / 2, z: 98.86, sx: 0.09, sy: 91.2 - H_LINTEL, sz: 0.40 });
    } else {
      cgoMullSilver.push({ x, y: (H_LINTEL + H_TOTAL) / 2, z: 37.54, sx: 0.09, sy: H_TOTAL - H_LINTEL, sz: 0.40 });
      if (x <= 40.4) {
        cgoMullSilver.push({ x, y: (H_LINTEL + H_TOTAL) / 2, z: 98.86, sx: 0.09, sy: H_TOTAL - H_LINTEL, sz: 0.40 });
      }
    }
  }
  for (let z = 39.0; z <= 97.0; z += 2.4) {
    cgoMullSilver.push({ x: -76.62, y: (H_CONF + H_TOTAL) / 2, z, sx: 0.34, sy: H_TOTAL - H_CONF, sz: 0.09 });
  }
  // Crisp vertical mullions & floor spandrels along splayed East Bridge Connector SE face ([41.8,59.9] -> [40.8,76.6])
  {
    const dx = 40.8 - 41.8, dz = 76.6 - 59.9;
    const len = Math.hypot(dx, dz), ry = Math.atan2(dx, dz);
    for (let i = 0; i <= 8; i++) {
      const t = i / 8;
      cgoMullSilver.push({
        x: 41.8 + dx * t + 0.14, y: (H_LINTEL + H_TOTAL) / 2, z: 59.9 + dz * t,
        ry, sx: 0.26, sy: H_TOTAL - H_LINTEL, sz: 0.11,
      });
    }
    for (let y = H_LINTEL + 4.0; y <= H_TOTAL - 1.5; y += 4.0) {
      cgoMullSilver.push({
        x: (41.8 + 40.8) / 2 + 0.14, y, z: (59.9 + 76.6) / 2,
        ry, sx: 0.26, sy: 0.24, sz: len + 0.2,
      });
    }
  }
  // SE Rectangular Vehicular Ramp Block DENSE PALE-SILVER VERTICAL LOUVER SCREEN (ref 22.jpg left!)
  for (let x = 55.3; x <= 85.7; x += 0.42) {
    cgoMullSilver.push({ x, y: 7.0, z: 96.42, sx: 0.08, sy: 4.55, sz: 0.48 });
  }
  for (let z = 96.8; z <= 118.2; z += 0.42) {
    cgoMullSilver.push({ x: 86.12, y: 7.0, z, sx: 0.48, sy: 4.55, sz: 0.08 });
  }
  addInst(cgo, unitBox, aluBright, cgoMullSilver, true);

  // 4E. CGO East Wing crisp physical vertical dark mullions & horizontal floor spandrels (z_local = -22.5..+34.5, ref 11/22/24.jpg!)
  const ewMullDark = [];
  for (let z = -21.5; z <= 33.5; z += 2.6) {
    ewMullDark.push({ x: 11.90, y: (11.2 + H_SOFFIT) / 2, z, sx: 0.24, sy: H_SOFFIT - 11.2, sz: 0.11 });
    ewMullDark.push({ x: -11.90, y: (11.2 + H_SOFFIT) / 2, z, sx: 0.24, sy: H_SOFFIT - 11.2, sz: 0.11 });
  }
  for (let y = 15.2; y <= H_SOFFIT - 1.5; y += 4.0) {
    ewMullDark.push({ x: 11.90, y, z: 6.0, sx: 0.24, sy: 0.22, sz: 57.2 });
    ewMullDark.push({ x: -11.90, y, z: 6.0, sx: 0.24, sy: 0.22, sz: 57.2 });
  }
  addInst(ewGroup, unitBox, aluDark, ewMullDark, true);

  // Matching vertical dark mullions & horizontal floor spandrels on East Wing North Flush Support Tower (x = 27.0..41.8, z = 37.8..60.5! Fixes F[26]!)
  const ewNorthMull = [];
  for (let x = 27.4; x <= 41.4; x += 2.33) {
    ewNorthMull.push({ x, y: H_SOFFIT / 2, z: 37.72, sx: 0.11, sy: H_SOFFIT, sz: 0.24 });
  }
  for (let z = 38.6; z <= 59.8; z += 2.65) {
    ewNorthMull.push({ x: 26.92, y: H_SOFFIT / 2, z, sx: 0.24, sy: H_SOFFIT, sz: 0.11 });
    ewNorthMull.push({ x: 41.88, y: H_SOFFIT / 2, z, sx: 0.24, sy: H_SOFFIT, sz: 0.11 });
  }
  for (let y = 7.2; y <= H_SOFFIT - 1.5; y += 4.0) {
    ewNorthMull.push({ x: 34.4, y, z: 37.72, sx: 15.0, sy: 0.22, sz: 0.24 });
    ewNorthMull.push({ x: 26.92, y, z: 49.15, sx: 0.24, sy: 0.22, sz: 22.8 });
    ewNorthMull.push({ x: 41.88, y, z: 49.15, sx: 0.24, sy: 0.22, sz: 22.8 });
  }
  addInst(cgo, unitBox, aluDark, ewNorthMull, true);

  // East Wing Forecourt DEEP TRANSPARENT MAIN LOBBY, RECESSED DOUBLE ENTRANCE DOORS & INTERIOR (ref 22.jpg!)
  addBox(ewGroup, interiorWallMat, 2.5, 2.75, 6.0, 0.8, 5.4, 52.0);
  addBox(ewGroup, interiorWarmMat, 5.5, 5.20, 6.0, 5.6, 0.12, 50.0);
  for (const zi of [-16, -7, 2, 11, 20, 29]) {
    addCyl(ewGroup, interiorWallMat, 5.8, 2.75, zi, 0.36, 0.36, 5.3, 12);
  }
  for (let zi = -19.0; zi <= 31.0; zi += 2.1) {
    addBox(ewGroup, aluBright, 8.60, 2.75, zi, 0.14, 5.45, 0.08);
  }
  addBox(ewGroup, aluBright, 8.62, 2.65, 6.0, 0.16, 0.12, 50.0);
  for (const zd of [-14.8, 0.2]) {
    addBox(ewGroup, interiorDarkMat, 7.9, 1.32, zd, 1.2, 2.62, 4.0);
    for (const dz of [-2.0, -0.95, 0, 0.95, 2.0]) addBox(ewGroup, aluBright, 8.68, 1.32, zd + dz, 0.14, 2.64, 0.08);
  }
  addBox(ewGroup, whiteTrim, 13.35, 5.82, 6.0, 5.3, 0.10, 52.2);
  for (let zl = -18; zl <= 30; zl += 5.4) {
    addCyl(ewGroup, interiorWarmMat, 13.55, 5.30, zl, 0.14, 0.14, 0.03, 8);
  }

  // 4F. CGO High Block Narrow 3:1 Sky-Court Interior — Diagonal Structural Brace, Glazed Skylight Gallery & Railings (#2 CONFIRMED!)
  addBox(cgo, lobbyGlass, -34.5, (H_LINTEL + H_TOTAL) / 2, 68.25, 0.20, H_TOTAL - H_LINTEL - 1.0, 16.5);
  addBox(cgo, lobbyGlass, -6.5, 87.8, 61.2, 54.0, 7.2, 2.4);
  for (let xs = -33.0; xs <= 20.0; xs += 2.2) {
    addBox(cgo, aluBright, xs, 87.8, 62.45, 0.09, 7.4, 0.24);
    addBox(cgo, aluBright, xs, 84.2, 61.2, 0.09, 0.14, 2.4);
  }
  {
    const brace = new T.Mesh(new T.BoxGeometry(1.85, 1.45, 17.8), aluDark);
    brace.position.set(-28.0, 81.2, 68.25);
    brace.rotation.y = 0.28;
    brace.castShadow = true;
    cgo.add(brace);
    const braceFlange = new T.Mesh(new T.BoxGeometry(0.45, 1.65, 17.8), aluBright);
    braceFlange.position.set(-29.05, 81.2, 68.25);
    braceFlange.rotation.y = 0.28;
    cgo.add(braceFlange);
  }
  for (let xr = -40; xr <= 38; xr += 8) {
    if (xr > -27 && xr < -10) continue;
    addBox(cgo, aluBright, xr, H_TOTAL + 0.85, 48.9, 0.34, 0.60, 21.8);
    if (xr <= 38) addBox(cgo, aluBright, xr, H_TOTAL + 0.85, 87.6, 0.34, 0.60, 21.8);
  }

  // 4G. CGO South Portico Overhang, TRUE RECESSED TRANSPARENT SOUTH LOBBY & Admiralty Footbridge Glass Canopy (Fixes findings[19] & #7, ref 07/08.jpg!)
  addBox(cgo, portalSilver, -46.5, 6.2, 108.4, 22.0, 0.92, 9.0);
  addBox(cgo, colSoffitMat || soffitMat, -46.5, 5.70, 108.4, 21.6, 0.10, 8.6);
  addBox(cgo, aluDark, -39.2, 2.9, 109.2, 1.35, 5.8, 1.35);
  addBox(cgo, aluDark, -53.8, 2.9, 109.2, 1.35, 5.8, 1.35);
  // TRUE deeply recessed transparent south entrance lobby & double doors underneath West Wing south canopy (ref 07.jpg & 08.jpg left!)
  addBox(cgo, lobbyGlass, -46.5, 3.0, 104.2, 18.4, 6.0, 0.14);
  addBox(cgo, interiorWallMat, -46.5, 3.0, 99.6, 17.6, 5.8, 0.45);
  addBox(cgo, interiorWarmMat, -46.5, 5.65, 101.9, 17.0, 0.12, 4.4);
  for (const xc of [-52.0, -46.5, -41.0]) {
    addCyl(cgo, interiorWallMat, xc, 2.9, 101.8, 0.34, 0.34, 5.8, 12);
  }
  addBox(cgo, interiorTimberMat, -46.5, 0.62, 100.8, 4.8, 1.05, 0.90); // Visible interior reception desk!
  for (let xm = -55.2; xm <= -37.8; xm += 1.92) addBox(cgo, aluBright, xm, 3.0, 104.28, 0.09, 6.0, 0.16);
  addBox(cgo, aluBright, -46.5, 2.72, 104.30, 18.4, 0.12, 0.16);
  // Framed automatic double glass entrance doors under West Wing south portico (ref 07.jpg!)
  for (const xd of [-49.4, -43.6]) {
    addBox(cgo, interiorDarkMat, xd, 1.34, 103.7, 3.6, 2.66, 0.85);
    for (const dx of [-1.75, -0.82, 0, 0.82, 1.75]) addBox(cgo, aluBright, xd + dx, 1.34, 104.35, 0.08, 2.68, 0.14);
  }
  // Recessed transparent base lobby inside West Wing inner portal (east face x = -37.0)
  addBox(cgo, interiorWallMat, -40.6, 4.2, 68.2, 0.6, 8.0, 40.0);
  addBox(cgo, interiorWarmMat, -38.6, 7.6, 68.2, 3.2, 0.14, 38.0);

  // Elevated cantilevered glass-and-steel pedestrian footbridge roof canopy — 6.5m CLEAR north of cypress planter (z = 102.5..107.1!)
  const fbGroup = new T.Group();
  fbGroup.position.set(-16.0, 0, 104.8);
  cgo.add(fbGroup);
  addBox(fbGroup, aluDark, 0, 5.45, 0, 26.0, 0.42, 0.42);
  addBox(fbGroup, railGlass, 0, 5.74, 0, 26.4, 0.10, 4.6);
  for (let xf = -12.0; xf <= 12.0; xf += 2.4) {
    addBox(fbGroup, aluBright, xf, 5.56, 0, 0.14, 0.24, 4.8);
  }
  for (const xf of [-9.0, 0.0, 9.0]) {
    addBox(fbGroup, aluDark, xf, 2.72, 0.1, 0.42, 5.44, 0.42);
  }

  // Clean pale flamed-granite curb edging & handrails along CGO south portal steps (ref 07.jpg, 08.jpg)
  addBox(ground, graniteStep, -33.5, 1.35, 66.0, 0.55, 2.5, 58.0);
  addBox(ground, graniteStep, 18.0, 1.35, 66.0, 0.55, 2.5, 56.0);
  for (const hx of [-29.0, -14.5, 0.0, 14.5]) {
    const rail = new T.Mesh(new T.BoxGeometry(0.09, 0.92, 12.4), aluBright);
    rail.position.set(hx, 1.55, 102.5);
    rail.rotation.x = 0.20;
    ground.add(rail);
  }
};
