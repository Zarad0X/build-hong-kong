// Close-up & viewer hybrid architectural details + all 7 Blender 5.2.6 LTS sculpted meshes
// for Hong Kong Science Park Phase 2 & Charles K. Kao Auditorium ("Golden Egg").
// Loaded on demand only for mapExterior and viewer (never downloaded for distant "map").
window.buildScienceParkClose = function buildScienceParkClose(ctx) {
  const { T, hk, groups, mats, constants, addBox, addCyl } = ctx;
  const { gEgg, gLakeside, gHarbour, gAmph, gAmphInner, gGround, gProm, gNight } = groups;
  const {
    matGoldenEgg, matWhiteSteel, matOffWhiteConc, matSilverAlum, matDarkAlum,
    matCharcoalClad, matPTFE, matStainless, matDarkGranite, matGraniteLight,
    matTimber, matGlass, matDarkGlass, matGreenGlass,
    matShrub, matGlowGold, matGlowWarm, matGlowCool, matGlowCyan, matGoldReflect,
    matNightOfficeWarm, matNightOfficeCool,
  } = mats;
  const { EGG_POS, EGG_YAW, EGG_PITCH, AMPH_X, AMPH_Z, lawnCX, lawnCZ } = constants;

  const dummy = new T.Object3D();

  // Exact shared Egg basis in Three.js coords (X=SE, Y=Up, Z=SW) matching golden_egg_shell.py!
  const cx = EGG_POS[0], cy = EGG_POS[1], cz = EGG_POS[2];
  const sy = Math.sin(EGG_YAW), cyw = Math.cos(EGG_YAW);
  const sp = Math.sin(EGG_PITCH), cp = Math.cos(EGG_PITCH);
  const ux = sy * cp, uy = sp, uz = -cyw * cp;  // +u toward elevated ENE nose
  const vx = -cyw, vy = 0, vz = -sy;            // +v transverse toward NW
  let wx = uy * vz - uz * vy;
  let wy = uz * vx - ux * vz;
  let wz = ux * vy - uy * vx;
  if (wy < 0) { wx = -wx; wy = -wy; wz = -wz; }
  const wn = Math.hypot(wx, wy, wz) || 1;
  wx /= wn; wy /= wn; wz /= wn;

  function eggSurfacePt(theta, phi, dr = 0) {
    const cu = -Math.cos(theta), su = Math.sin(theta);
    const taper = 1.0 - 0.048 * cu - 0.012 * (cu * cu - 0.5);
    const lu = (19.2 + dr) * cu;
    const lv = -(12.1 + dr) * taper * su * Math.sin(phi);
    const lw = (8.1 + dr) * taper * su * Math.cos(phi);
    return new T.Vector3(
      cx + ux * lu + vx * lv + wx * lw,
      cy + uy * lu + vy * lv + wy * lw,
      cz + uz * lu + vz * lv + wz * lw
    );
  }

  // -------------------------------------------------------------------------
  // 1. BLENDER SCULPTURE #1: Charles K. Kao Auditorium ("Golden Egg") Faceted Shell
  //    Compute exact ellipsoidal panel UVs in-place on the returned BufferGeometry!
  // -------------------------------------------------------------------------
  const eggGeo = window.makeScienceParkGoldenEgg(T);
  (() => {
    const pos = eggGeo.attributes.position;
    const uvs = new Float32Array(pos.count * 2);
    for (let i = 0; i < pos.count; i++) {
      const dx = pos.getX(i) - cx;
      const dy = pos.getY(i) - cy;
      const dz = pos.getZ(i) - cz;
      const lu = (dx * ux + dy * uy + dz * uz) / 19.2;
      const lv = -(dx * vx + dy * vy + dz * vz) / 12.1;
      const lw = (dx * wx + dy * wy + dz * wz) / 8.1;
      const theta = Math.acos(Math.max(-1, Math.min(1, -lu)));
      let phi = Math.atan2(lv, lw);
      if (phi < 0) phi += Math.PI * 2;
      uvs[i * 2] = theta / Math.PI;
      uvs[i * 2 + 1] = phi / (Math.PI * 2);
    }
    eggGeo.setAttribute("uv", new T.BufferAttribute(uvs, 2));
  })();

  const eggMesh = new T.Mesh(eggGeo, matGoldenEgg);
  eggMesh.name = "sp_golden_egg_shell";
  gEgg.add(eggMesh);

  // Recessed dark reflective panoramic observation glass mounted FLUSH inside the Blender ENE window recess!
  // Uses exact Blender recess corners (theta in [2.34, 2.66], phi in [pi-0.28, pi+0.28], dr = -0.68 m inside shell!)
  const pTL = eggSurfacePt(2.34, Math.PI - 0.28, -0.68);
  const pTR = eggSurfacePt(2.34, Math.PI + 0.28, -0.68);
  const pBR = eggSurfacePt(2.66, Math.PI + 0.28, -0.68);
  const pBL = eggSurfacePt(2.66, Math.PI - 0.28, -0.68);
  const winQuadGeo = new T.BufferGeometry();
  winQuadGeo.setAttribute("position", new T.Float32BufferAttribute([
    pTL.x, pTL.y, pTL.z,  pTR.x, pTR.y, pTR.z,  pBR.x, pBR.y, pBR.z,  pBL.x, pBL.y, pBL.z,
  ], 3));
  winQuadGeo.setIndex([0, 2, 1, 0, 3, 2, 0, 1, 2, 0, 2, 3]);
  winQuadGeo.computeVertexNormals();
  const noseWin = new T.Mesh(winQuadGeo, matDarkGlass);
  gEgg.add(noseWin);

  // -------------------------------------------------------------------------
  // 2. BLENDER SCULPTURE #2: 6 Splayed Mega-Columns + SE Cantilevered Concrete Stair Core
  // -------------------------------------------------------------------------
  const stiltsGeo = window.makeScienceParkEggStilts(T);
  const stiltsMesh = new T.Mesh(stiltsGeo, matWhiteSteel);
  stiltsMesh.name = "sp_golden_egg_stilts_and_stair";
  gEgg.add(stiltsMesh);

  // Translucent green-tinted glass balustrades wrapping the SE cantilevered stair landings
  const stYaw = -EGG_YAW;
  addBox(gEgg, 7.6, 1.15, 0.14, 7.8, 10.50, 6.2, matGreenGlass, stYaw);
  addBox(gEgg, 0.14, 1.15, 4.6, 10.8, 10.50, 3.8, matGreenGlass, stYaw);
  addBox(gEgg, 0.14, 1.15, 4.6, 4.8, 10.50, 8.2, matGreenGlass, stYaw);
  addBox(gEgg, 5.5, 1.12, 0.14, 8.2, 6.32, 8.6, matGreenGlass, stYaw);
  addBox(gEgg, 0.14, 1.12, 3.3, 6.0, 6.32, 9.8, matGreenGlass, stYaw);
  for (const [scx, scz] of [[5.2, -9.2], [1.4, -10.8], [4.6, 1.0], [-4.8, -1.8], [-12.8, 5.6], [-11.8, 9.4]]) {
    hk.contact(gGround, scx, 0.02, scz, 2.6, 2.6, 0.30);
  }

  // -------------------------------------------------------------------------
  // 3 & 4. BLENDER SCULPTURES #3 & #4: Waterfront Amphitheatre PTFE Shell + 3D Truss Arch
  //    Mounted inside rotated gAmphInner (-90 deg -> prow & raked mast point SE +X matching forum_2015.jpg!)
  // -------------------------------------------------------------------------
  const amphShellGeo = window.makeScienceParkAmphitheatreShell(T);
  const amphShellMesh = new T.Mesh(amphShellGeo, matPTFE);
  amphShellMesh.name = "sp_amphitheatre_ptfe_shell";
  gAmphInner.add(amphShellMesh);

  const amphTrussGeo = window.makeScienceParkAmphitheatreTruss(T);
  const amphTrussMesh = new T.Mesh(amphTrussGeo, matWhiteSteel);
  amphTrussMesh.name = "sp_amphitheatre_space_truss";
  gAmphInner.add(amphTrussMesh);

  // -------------------------------------------------------------------------
  // 5. BLENDER SCULPTURE #5: Scalloped Curved Lakeside Dining Canopy Bays (34 instances!)
  //    Cantilevering 100% cleanly in front of the green-banded retail glazing!
  // -------------------------------------------------------------------------
  const canopyBayGeo = window.makeScienceParkLakesideCanopyBay(T);
  const canopyMats = [];

  const n8W = 18;
  for (let i = 0; i < n8W; i++) {
    const t = i / (n8W - 1);
    const x = 27.5 + t * 72.0;
    const z = -23.2 - 3.4 * Math.sin(t * Math.PI);
    const dzdx = -3.4 * Math.PI * Math.cos(t * Math.PI) / 72.0;
    const rotY = -Math.atan(dzdx);
    dummy.position.set(x, 0.0, z);
    dummy.rotation.set(0, rotY, 0);
    dummy.scale.set(1, 1, 1);
    dummy.updateMatrix();
    canopyMats.push(dummy.matrix.clone());
  }
  const n10W = 16;
  for (let i = 0; i < n10W; i++) {
    const t = i / (n10W - 1);
    const x = -98.0 + t * 64.0;
    const z = -23.0 - 3.0 * Math.sin(t * Math.PI);
    const dzdx = -3.0 * Math.PI * Math.cos(t * Math.PI) / 64.0;
    const rotY = -Math.atan(dzdx);
    dummy.position.set(x, 0.0, z);
    dummy.rotation.set(0, rotY, 0);
    dummy.scale.set(1, 1, 1);
    dummy.updateMatrix();
    canopyMats.push(dummy.matrix.clone());
  }
  const canopyInst = new T.InstancedMesh(canopyBayGeo, matWhiteSteel, canopyMats.length);
  canopyInst.name = "sp_lakeside_scalloped_canopies";
  canopyMats.forEach((m, idx) => canopyInst.setMatrixAt(idx, m));
  canopyInst.instanceMatrix.needsUpdate = true;
  gLakeside.add(canopyInst);

  // Curved stainless lakeside safety railing & planter boxes fronting the canopies
  for (let i = 0; i < n8W - 1; i++) {
    const t = (i + 0.5) / (n8W - 1);
    const x = 27.5 + t * 72.0;
    const z = -25.0 - 3.4 * Math.sin(t * Math.PI);
    addBox(gGround, 3.8, 0.12, 0.14, x, 0.82, z, matStainless);
    addCyl(gGround, 0.05, 0.80, x - 1.8, 0.40, z, matStainless);
    addBox(gProm, 1.2, 0.65, 1.0, x, 0.36, z + 1.2, matShrub);
  }
  for (let i = 0; i < n10W - 1; i++) {
    const t = (i + 0.5) / (n10W - 1);
    const x = -98.0 + t * 64.0;
    const z = -24.8 - 3.0 * Math.sin(t * Math.PI);
    addBox(gGround, 3.8, 0.12, 0.14, x, 0.82, z, matStainless);
    addCyl(gGround, 0.05, 0.80, x - 1.8, 0.40, z, matStainless);
    addBox(gProm, 1.2, 0.65, 1.0, x, 0.36, z + 1.2, matShrub);
  }

  // -------------------------------------------------------------------------
  // 6. BLENDER SCULPTURE #6: Stainless-Steel Leaf & Butterflies Sculpture on Oval Lawn
  // -------------------------------------------------------------------------
  const leafGeo = window.makeScienceParkLeafSculpture(T);
  const leafMesh = new T.Mesh(leafGeo, matStainless);
  leafMesh.name = "sp_oval_lawn_leaf_sculpture";
  leafMesh.position.set(lawnCX - 1.2, 0.50, lawnCZ + 7.2);
  leafMesh.scale.set(1.0, 0.92, 1.0);
  leafMesh.rotation.y = 0.28;
  gGround.add(leafMesh);

  // -------------------------------------------------------------------------
  // 7. BLENDER SCULPTURE #7: Pak Shek Kok Promenade Reflector-Dish Streetlamps (16 instances!)
  // -------------------------------------------------------------------------
  const lampGeo = window.makeScienceParkPromenadeLamp(T);
  const lampCoords = [];
  for (let lx = -96; lx <= 114; lx += 14.0) {
    lampCoords.push([lx, -172.2]);
  }
  const lampInst = new T.InstancedMesh(lampGeo, matSilverAlum, lampCoords.length);
  lampInst.name = "sp_promenade_reflector_lamps";
  lampCoords.forEach(([lx, lz], i) => {
    dummy.position.set(lx, 0.12, lz);
    dummy.rotation.set(0, 0, 0);
    dummy.scale.set(1, 1, 1);
    dummy.updateMatrix();
    lampInst.setMatrixAt(i, dummy.matrix);
    addBox(gNight, 0.72, 0.08, 1.10, lx, 6.04, lz - 0.08, matGlowWarm, 0, -0.45, 0);
  });
  lampInst.instanceMatrix.needsUpdate = true;
  gProm.add(lampInst);

  // Curved stainless-steel harbourfront guardrail along Pak Shek Kok seawall
  addBox(gProm, 232, 0.09, 0.10, 9, 1.38, -174.1, matStainless);
  addBox(gProm, 232, 0.06, 0.08, 9, 1.12, -174.1, matStainless);
  for (let rx = -104; rx <= 122; rx += 3.5) {
    addBox(gProm, 0.08, 0.62, 0.14, rx, 1.18, -174.1, matStainless, 0, -0.18, 0);
  }

  // Sculptural tilted wooden slatted vent enclosures along Central Lake NE shore
  for (const [vx, vz] of [[-46, -72.5], [-60, -71.0], [18, -73.0], [50, -72.5]]) {
    addBox(gProm, 5.2, 2.3, 2.8, vx, 1.15, vz, matDarkAlum, 0.08, 0, 0.12);
    for (let s = 0; s < 9; s++) {
      addBox(gProm, 5.45, 0.12, 3.02, vx + s * 0.025, 0.28 + s * 0.23, vz, matTimber, 0.08, 0, 0.12);
    }
  }

  // -------------------------------------------------------------------------
  // 8. REAL PERMANENT ARCHITECTURAL SIGNAGE (100% Evidence-Backed, ZERO Invented Signs!)
  // -------------------------------------------------------------------------
  // (a) Sloped polished dark-granite Oval Lawn curb sign (auditorium_sign.jpg!)
  const signCurbX = lawnCX, signCurbZ = lawnCZ + 21.8;
  addBox(gGround, 11.4, 0.76, 1.20, signCurbX, 0.38, signCurbZ, matDarkGranite);
  hk.lettering(gGround, "高 錕 會 議 中 心", 6.4, 0.44, signCurbX, 0.58, signCurbZ + 0.62, 0, "#eef2f4", "sans-serif");
  hk.lettering(gGround, "CHARLES K. KAO AUDITORIUM", 9.8, 0.30, signCurbX, 0.24, signCurbZ + 0.62, 0, "#dfe4e8", "sans-serif");

  // (b) Dual-faceted white aluminum campus entrance monument wall (hongkongsciencepark.jpg!)
  const monX = -3.4, monZ = 82.0;
  addBox(gGround, 13.6, 0.26, 4.2, monX, 0.13, monZ + 1.0, matDarkGranite);
  addBox(gGround, 12.8, 0.06, 3.4, monX, 0.28, monZ + 1.0, mats.matLakeWater);
  addBox(gGround, 6.2, 4.4, 0.65, monX - 2.95, 2.45, monZ, matWhiteSteel, -0.22);
  addBox(gGround, 6.2, 4.4, 0.65, monX + 2.95, 2.45, monZ, matWhiteSteel,  0.22);
  addBox(gGround, 6.25, 0.05, 0.69, monX - 2.95, 2.55, monZ, matDarkAlum, -0.22);
  addBox(gGround, 6.25, 0.05, 0.69, monX + 2.95, 2.55, monZ, matDarkAlum,  0.22);
  hk.lettering(gGround, "Hong Kong Science Park", 5.2, 0.46, monX - 2.95 - 0.08, 3.72, monZ + 0.36, -0.22, "#2f404c", "sans-serif");
  hk.lettering(gGround, "香 港 科 學 園", 3.6, 0.48, monX - 2.95 - 0.08, 3.16, monZ + 0.36, -0.22, "#2f404c", "sans-serif");
  hk.lettering(gGround, "Hong Kong Science Park", 5.2, 0.46, monX + 2.95 + 0.08, 3.72, monZ + 0.36,  0.22, "#2f404c", "sans-serif");
  hk.lettering(gGround, "香 港 科 學 園", 3.6, 0.48, monX + 2.95 + 0.08, 3.16, monZ + 0.36,  0.22, "#2f404c", "sans-serif");

  // -------------------------------------------------------------------------
  // 9. GLEAMING REFLECTED NIGHT MODE LIGHTING (sp_night_lights)
  // -------------------------------------------------------------------------
  for (const [scx, scz] of [[5.2, -9.2], [1.4, -10.8], [4.6, 1.0], [-4.8, -1.8], [-12.8, 5.6], [-11.8, 9.4]]) {
    addCyl(gNight, 1.05, 0.14, scx, 0.10, scz, matGlowGold);
  }
  // Flush warm golden night illumination inside the ENE underside panoramic window
  const nWin = new T.Mesh(winQuadGeo, matGlowGold);
  gNight.add(nWin);

  // Glowing glazed skybridge corridor between Golden Egg & Lakeside 2 (10W)
  const sbX0 = -14.8, sbZ0 = 4.0, sbX1 = -32.8, sbZ1 = -1.6;
  const sbLen = Math.hypot(sbX1 - sbX0, sbZ1 - sbZ0);
  const sbAng = Math.atan2(-(sbZ1 - sbZ0), sbX1 - sbX0);
  addBox(gNight, sbLen - 1.0, 2.2, 4.86, (sbX0 + sbX1) * 0.5, 10.95, (sbZ0 + sbZ1) * 0.5, matNightOfficeWarm, sbAng);

  // Warm illuminated SE exterior stair landings & soffit strip under open walkway canopy
  addBox(gNight, 7.2, 0.20, 4.2, 7.8, 10.00, 6.2, matGlowWarm, stYaw);
  addBox(gNight, 5.0, 0.18, 2.8, 8.2, 5.82, 8.6, matGlowWarm, stYaw);
  addBox(gNight, 15.2, 0.14, 0.32, -3.5, 3.88, 13.8, matGlowWarm);

  // Soft rippled golden reflection shimmer gliding organically across Central Lake (y = 0.12 m cleanly above water!)
  const reflectPlane = new T.Mesh(new T.PlaneGeometry(36.0, 46.0), matGoldReflect);
  reflectPlane.rotation.x = -Math.PI / 2;
  reflectPlane.position.set(3.5, 0.12, -43.0);
  gNight.add(reflectPlane);
  // Secondary subtle lakeside arcade reflection glow pools mirroring 8W & 10W dining lights
  for (const rlx of [-54.0, 54.0]) {
    const rSide = new T.Mesh(new T.PlaneGeometry(48.0, 20.0), matGoldReflect);
    rSide.rotation.x = -Math.PI / 2;
    rSide.position.set(rlx, 0.11, -35.0);
    gNight.add(rSide);
  }

  // Illuminated twin fountain water jets in Central Lake
  for (const fxCenter of [-20.0, 21.5]) {
    for (let j = -5; j <= 5; j++) {
      addCyl(gNight, 0.13, 1.75, fxCenter + j * 2.1, 0.96, -36.8, matGlowCyan);
    }
  }
  // Footbridge curb warm LED edge accent lines
  const bridgeAng = Math.atan2(3.2, 52.0);
  addBox(gNight, 0.12, 0.10, 53.0, -2.55, 0.56, -48.0, matGlowWarm, -bridgeAng);
  addBox(gNight, 0.12, 0.10, 53.0,  2.55, 0.56, -48.0, matGlowWarm, -bridgeAng);

  // Architectural mullioned night-lit office bands & waterfront dining arcades on 8W, 10W, 12E, 16E
  for (const side of [-1, 1]) {
    const innerX = side > 0 ? 25.5 : -32.0;
    const outerX = side > 0 ? 95.2 : -96.0;
    const w = Math.abs(outerX - innerX), lx = (innerX + outerX) * 0.5;
    // Warm waterfront dining arcade glow under scalloped canopy
    addBox(gNight, w - 4, 2.6, 0.22, lx, 2.3, -21.0, matNightOfficeWarm);
    // Subtle floating roof soffit wash light
    addBox(gNight, w + 2.0, 0.14, 32.8, lx, 40.05, 1.25, matGlowCool);
    // Mullioned glowing R&D office strips (2/F, 4/F, 6/F alternating warm/cool!)
    for (const [fl, matL] of [[1, matNightOfficeWarm], [3, matNightOfficeCool], [5, matNightOfficeWarm]]) {
      const fy = 10.2 + fl * 4.2 + 2.1;
      addBox(gNight, w + 0.18, 1.55, 32.7, lx, fy, 1.25, matL);
    }
  }
  for (const hcx of [42.2, -50.1]) {
    addBox(gNight, 29.8, 1.45, 62.2, hcx, 14.5, -106.5, matNightOfficeCool);
    addBox(gNight, 29.8, 1.45, 62.2, hcx, 22.1, -106.5, matNightOfficeWarm);
    addBox(gNight, 26.0, 0.16, 54.0, hcx, 35.6, -106.5, matGlowCool);
  }
  // Amphitheatre PTFE tensile shell warm underside uplight beacons
  addCyl(gNight, 1.5, 0.18, AMPH_X - 9.0, 1.85, AMPH_Z, matGlowGold);
  addCyl(gNight, 1.5, 0.18, AMPH_X + 9.0, 1.85, AMPH_Z, matGlowGold);
  addBox(gNight, 28.0, 0.12, 0.18, AMPH_X, 1.75, AMPH_Z - 12.0, matGlowWarm);

  return {
    setNight(night) {
      matPTFE.emissive.set(night ? "#4a402d" : "#000000");
      matPTFE.emissiveIntensity = night ? 0.56 : 0.0;
    },
  };
};
