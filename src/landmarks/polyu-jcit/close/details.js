// Close-up & viewer orchestrator for PolyU Jockey Club Innovation Tower (polyu-jcit).
// Loaded on demand for mapExterior and viewer only — NEVER loaded for distant "map".
// Round 2 overhaul:
//   - Mounts all 6 rebuilt Blender 5.2.6 sculpted geometries identically in mapExterior & viewer
//   - Recessed dark parallelogram oblique windows (3 right) & horizontal slot openings (3 left) on the
//     sculptural white diamond-grid South wing (06.jpg, 08.jpg, 10.jpg!)
//   - Enlarged (+27%) gently-curved North crown PolyU diamond emblem + "Jockey Club Innovation Tower"
//     following the 2nd crown slot arc (09.jpg, 07.jpg — ONLY photo-verified text in the entire model!)
window.buildPolyuJcitCloseDetails = function(ctx) {
  const { T, hk, groups, math } = ctx;
  const { tower, louvers, podium, roof, nightGroup } = groups;
  const { northLobeXY, southLobeXY, SOUTH_WING_STATIONS, catmullRomOpen } = math;

  // 1. World-space true-triplanar calibrated close materials
  const M = window.buildPolyuJcitMaterials(ctx);

  // 2. Mount all 6 Blender 5.2.6 sculpted geometries identically in mapExterior & viewer
  function mountBlender(parent, factoryFn, mat, cast = true) {
    const m = new T.Mesh(factoryFn(T), mat);
    m.castShadow = cast;
    m.receiveShadow = true;
    parent.add(m);
    return m;
  }

  mountBlender(louvers, window.jcitNorthLouvers, M.louverRibbonMat, true);
  mountBlender(louvers, window.jcitSouthLouvers, M.louverRibbonMat, true);
  mountBlender(roof, window.jcitRoofCowls, M.panelAlumMat, true);
  mountBlender(podium, window.jcitHullPodium, M.panelAlumMat, true);
  mountBlender(podium, window.jcitConcreteKeel, M.keelConcreteMat, true);
  mountBlender(louvers, window.jcitLouverBrackets, M.bracketMetalMat, false);

  // 3. Broad Sculptural South Podium Apron: Multiple Varying-Length Angled Diagonal Slits (Fix #5 — 08.jpg, 06.jpg, 10.jpg!)
  // Mirrors hull_podium.py build_south_glacier_wing() top surface EXACTLY so every recessed slit hugs the curved apron cleanly!
  const { smoothstep } = math;
  function wingSurfPts(t, v) {
    const [xw, zw, xe, ze, yr, yew, yee, ybotS] = catmullRomOpen(SOUTH_WING_STATIONS, t);
    const x = xw + (xe - xw) * v;
    const z = zw + (ze - zw) * v;
    const arch = Math.sin(Math.PI * Math.pow(v, 0.78));
    const ye = yew + (yee - yew) * v;
    let yt = ye + (yr - ye) * Math.pow(arch, 0.64);
    const deckFlat = smoothstep(0.30, 0.44, t);
    const atriumCav = smoothstep(0.06, 0.18, t) * (1.0 - smoothstep(0.41, 0.46, t))
      * smoothstep(0.24, 0.36, v) * (1.0 - smoothstep(0.70, 0.80, v));
    const swSkirt = (1.0 - smoothstep(0.06, 0.34, v)) * (1.0 - smoothstep(0.30, 0.44, t));
    const ybBase = ybotS - 1.55 * swSkirt;
    const ybOuter = ybBase * (1.0 - deckFlat) + 8.72 * deckFlat;
    const yb = ybOuter * (1.0 - atriumCav) + Math.max(ybOuter, 11.15) * atriumCav;
    const frontDrop = (1.0 - smoothstep(0.0, 0.22, v)) * (1.0 - smoothstep(0.32, 0.46, t));
    yt -= 3.6 * frontDrop;
    const minTh = atriumCav > 0.3 ? 0.45 : 0.90;
    if (yt - yb < minTh) yt = yb + minTh;
    return { top: new T.Vector3(x, yt, z), bot: new T.Vector3(x, yb, z) };
  }
  const wingSurfPt = (t, v) => wingSurfPts(t, v).top;
  function addFlushWingSlit(t0, v0, t1, v1, dv, nSeg = 5) {
    // Multi-segment curved recessed dark diagonal slit hugging the curved white apron surface tightly (08.jpg, 06.jpg!)
    const pos = [], idx = [];
    for (let i = 0; i <= nSeg; i++) {
      const f = i / nSeg;
      const ti = t0 + (t1 - t0) * f;
      const vi = v0 + (v1 - v0) * f;
      // Taper ends slightly like Zaha Hadid's signature sharp diagonal slits in 08.jpg!
      const taper = i === 0 || i === nSeg ? 0.32 : 1.0;
      const d = dv * taper;
      const pL = wingSurfPt(ti, Math.max(0.01, vi - d));
      const pR = wingSurfPt(ti, Math.min(0.99, vi + d));
      const pFwd = wingSurfPt(Math.min(0.99, ti + 0.02), vi);
      const e1 = pFwd.clone().sub(pL), e2 = pR.clone().sub(pL);
      const n = e2.cross(e1).normalize();
      if (n.y < 0) n.negate();
      pL.addScaledVector(n, 0.075);
      pR.addScaledVector(n, 0.075);
      pos.push(pL.x, pL.y, pL.z, pR.x, pR.y, pR.z);
    }
    for (let i = 0; i < nSeg; i++) {
      const a = i * 2, b = a + 1, c = a + 2, d = a + 3;
      idx.push(a, c, b, b, c, d);
    }
    const g = new T.BufferGeometry();
    g.setAttribute("position", new T.Float32BufferAttribute(pos, 3));
    g.setIndex(idx);
    g.computeVertexNormals();
    const m = new T.Mesh(g, M.slitGlassMat);
    m.material.side = T.DoubleSide;
    podium.add(m);
  }

  // 10 crisp, clearly visible varying-length angled diagonal slits across the broad SW-to-South white apron (08.jpg, 10.jpg, 06.jpg!)
  addFlushWingSlit(0.06, 0.05, 0.17, 0.18, 0.011);  // Upper-left crisp short diagonal slit
  addFlushWingSlit(0.08, 0.22, 0.26, 0.38, 0.012);  // Upper-center long diagonal slit
  addFlushWingSlit(0.18, 0.03, 0.35, 0.19, 0.013);  // Lower-left bold angled slit (prominent on front slope in 08.jpg!)
  addFlushWingSlit(0.24, 0.23, 0.38, 0.36, 0.011);  // Center medium diagonal slit
  addFlushWingSlit(0.32, 0.05, 0.54, 0.24, 0.014);  // Center-low extra-long sweeping diagonal slash (08.jpg center!)
  addFlushWingSlit(0.40, 0.26, 0.56, 0.41, 0.012);  // Mid-right angled slit
  addFlushWingSlit(0.46, 0.07, 0.62, 0.22, 0.011);  // Lower-right medium diagonal slit
  addFlushWingSlit(0.56, 0.23, 0.72, 0.38, 0.011);  // Right sweeping diagonal slit over entrance prow
  addFlushWingSlit(0.66, 0.12, 0.78, 0.26, 0.010);  // Crisp short accent slit near cantilever nose
  addFlushWingSlit(0.14, 0.38, 0.28, 0.52, 0.010);  // High ridge diagonal accent slit

  // Crisp street-level recessed dark diagonal louver slots directly on the South-facing vertical/sloped side edges
  // of the sculptural white South Wing (v=0 facing 08.jpg & eye-street 205°, and v=1 facing 06.jpg!)
  function addWingEdgeSlit(t0, t1, f0, f1, halfH, sideV, nSeg = 5) {
    const pos = [], idx = [];
    for (let i = 0; i <= nSeg; i++) {
      const s = i / nSeg;
      const ti = t0 + (t1 - t0) * s;
      const fi = f0 + (f1 - f0) * s;
      const { top, bot } = wingSurfPts(ti, sideV);
      const { top: topIn } = wingSurfPts(ti, sideV === 0 ? 0.06 : 0.94);
      const outDir = top.clone().sub(topIn);
      outDir.y = 0;
      outDir.normalize();
      const yc = bot.y + (top.y - bot.y) * fi;
      const taper = i === 0 || i === nSeg ? 0.25 : 1.0;
      const hh = Math.min(halfH * taper, (top.y - bot.y) * 0.26);
      const x = top.x + outDir.x * 0.065;
      const z = top.z + outDir.z * 0.065;
      pos.push(x, yc - hh, z, x, yc + hh, z);
    }
    for (let i = 0; i < nSeg; i++) {
      const a = i * 2, b = a + 1, c = a + 2, d = a + 3;
      idx.push(a, c, b, b, c, d);
    }
    const g = new T.BufferGeometry();
    g.setAttribute("position", new T.Float32BufferAttribute(pos, 3));
    g.setIndex(idx);
    g.computeVertexNormals();
    const m = new T.Mesh(g, M.slitGlassMat);
    m.material.side = T.DoubleSide;
    podium.add(m);
  }
  // 3 bold staggered dark diagonal slots on SW front vertical fascia (v=0 -> clearly visible from 08.jpg & 205° street view!)
  addWingEdgeSlit(0.16, 0.34, 0.42, 0.62, 0.22, 0);
  addWingEdgeSlit(0.36, 0.56, 0.38, 0.58, 0.20, 0);
  addWingEdgeSlit(0.56, 0.74, 0.46, 0.64, 0.16, 0);
  // 3 sleek staggered horizontal-angled slots on SE fascia wall facing 06.jpg (v=1 -> matches 06.jpg left-center slots!)
  addWingEdgeSlit(0.14, 0.34, 0.64, 0.68, 0.13, 1);
  addWingEdgeSlit(0.24, 0.48, 0.48, 0.52, 0.12, 1);
  addWingEdgeSlit(0.38, 0.64, 0.33, 0.39, 0.11, 1);

  // 3 BOLD stacked dark parallelogram oblique windows on RIGHT/SE side of South sculptural white podium skirt (06.jpg right!)
  for (let i = 0; i < 3; i++) {
    const u0 = 0.72 + i * 0.006;
    const u1 = u0 + 0.072 - i * 0.004;
    const y0 = 8.45 + i * 1.22;
    const y1 = y0 + 0.66;
    const [x0, z0] = southLobeXY(u0, y0, 0.88);
    const [x1, z1] = southLobeXY(u1, y0 + 0.40, 0.88);
    const [x2, z2] = southLobeXY(u1 + 0.018, y1 + 0.40, 0.94);
    const [x3, z3] = southLobeXY(u0 + 0.018, y1, 0.94);
    const g = new T.BufferGeometry();
    g.setAttribute("position", new T.Float32BufferAttribute([
      x0, y0, z0, x1, y0 + 0.40, z1, x2, y1 + 0.40, z2, x3, y1, z3,
    ], 3));
    g.setIndex([0, 1, 2, 0, 2, 3]);
    g.computeVertexNormals();
    podium.add(new T.Mesh(g, M.slitGlassMat));
  }

  // 5 CRISP staggered diagonal/horizontal dark slot openings across front SW white podium skirt (08.jpg left-center & 06.jpg!)
  const skirtSlits = [
    [0.41, 0.48, 5.45, 0.30, 0.30],
    [0.45, 0.54, 7.15, 0.32, 0.36],
    [0.50, 0.56, 8.95, 0.28, 0.26],
    [0.55, 0.63, 10.65, 0.32, 0.34],
    [0.60, 0.66, 8.25, 0.28, 0.14],
  ];
  for (const [u0, u1, y0, hSlit, slopeY] of skirtSlits) {
    const y1 = y0 + hSlit;
    const [x0, z0] = southLobeXY(u0, y0, 1.02);
    const [x1, z1] = southLobeXY(u1, y0 + slopeY, 1.02);
    const [x2, z2] = southLobeXY(u1 + 0.005, y1 + slopeY, 1.04);
    const [x3, z3] = southLobeXY(u0 + 0.005, y1, 1.04);
    const g = new T.BufferGeometry();
    g.setAttribute("position", new T.Float32BufferAttribute([
      x0, y0, z0, x1, y0 + slopeY, z1, x2, y1 + slopeY, z2, x3, y1, z3,
    ], 3));
    g.setIndex([0, 1, 2, 0, 2, 3]);
    g.computeVertexNormals();
    podium.add(new T.Mesh(g, M.slitGlassMat));
  }

  // 4. Visible 3D architectural interiors (tower depth, rebuilt 14.jpg escalator atrium, rebuilt 15.jpg upper atrium, SE lobby & d-cafe)
  const interiorCtrl = window.buildPolyuJcitInterior(ctx, M);

  // 5. Open South granite steps, wide SE steps & glass pavilion, long dark louver wall, rebuilt 13.jpg sky terrace & shared planting
  const siteCtrl = window.buildPolyuJcitSite(ctx, M);

  // 6. PHOTO-VERIFIED PERMANENT SIGNAGE ONLY (100% legible in 07.jpg & 09.jpg, enlarged +25% & gently curved per Finding #16!)
  const northSignTex = hk.canvas(2048, 256, (c, w, h) => {
    c.clearRect(0, 0, w, h);
    const cx = 148, cy = h * 0.50, r = 82;
    c.save();
    c.translate(cx, cy);
    c.rotate(Math.PI / 4);
    c.strokeStyle = "#ffffff";
    c.lineWidth = 12.5;
    c.strokeRect(-r * 0.72, -r * 0.72, r * 1.44, r * 1.44);
    c.lineWidth = 8.5;
    c.strokeRect(-r * 0.40, -r * 0.40, r * 0.80, r * 0.80);
    for (const d of [-r * 0.24, r * 0.24]) {
      c.beginPath(); c.moveTo(d, -r * 0.72); c.lineTo(d, r * 0.72); c.stroke();
      c.beginPath(); c.moveTo(-r * 0.72, d); c.lineTo(r * 0.72, d); c.stroke();
    }
    c.restore();
    c.fillStyle = "#ffffff";
    c.font = '700 116px "Helvetica Neue", Arial, sans-serif';
    c.textAlign = "left";
    c.textBaseline = "middle";
    c.fillText("Jockey Club Innovation Tower", 268, h * 0.52);
  });
  const northSignMat = new T.MeshStandardMaterial({
    map: northSignTex,
    transparent: true,
    alphaTest: 0.14,
    roughness: 0.18,
    metalness: 0.08,
    emissive: new T.Color(0xffffff),
    emissiveMap: northSignTex,
    emissiveIntensity: 0.86,
  });

  // Gently curved 10-segment mesh strictly inside the 2nd crown slot (u = 0.105 -> 0.252, ZERO clipping on West shoulder!)
  {
    const nSeg = 10;
    const pos = [], uvs = [], idx = [];
    const hh = 1.24;
    for (let i = 0; i <= nSeg; i++) {
      const f = i / nSeg;
      const u = 0.105 + f * 0.147;
      const yc = 71.50 - f * 0.42;
      const [x, z] = northLobeXY(u, yc, 1.18);
      pos.push(x, yc - hh, z, x, yc + hh, z);
      uvs.push(f, 0, f, 1);
    }
    for (let i = 0; i < nSeg; i++) {
      const a = i * 2, b = a + 1, c = a + 2, d = a + 3;
      // u runs West (-X), so outward North normal (-Z) requires (a, c, b, b, c, d) -> check: (c-a)=(-1,0,0), (b-a)=(0,+1,0), (-1,0,0)x(0,1,0)=(0,0,-1) = OUTWARD NORTH!
      idx.push(a, c, b, b, c, d);
    }
    const sg = new T.BufferGeometry();
    sg.setAttribute("position", new T.Float32BufferAttribute(pos, 3));
    sg.setAttribute("uv", new T.Float32BufferAttribute(uvs, 2));
    sg.setIndex(idx);
    sg.computeVertexNormals();
    const northSign = new T.Mesh(sg, northSignMat);
    tower.add(northSign);
  }

  // 7. Night lighting accents (visible in detailViews.night ONLY!)
  const nightGlowStripMat = new T.MeshBasicMaterial({ color: 0xffe6b3, toneMapped: false });
  for (let i = 0; i < 6; i++) {
    const u = 0.90 + i * 0.032;
    const [x, z] = northLobeXY(u % 1, 18.0, 0.55);
    const pLight = new T.Mesh(new T.SphereGeometry(0.30, 8, 8), nightGlowStripMat);
    pLight.position.set(x, 18.0, z);
    nightGroup.add(pLight);
  }

  // 8. Apply shared HK_PROPS.weather survey after all close-tier geometry stands in root!
  if (M.aged) M.aged.finish(ctx.root);

  return {
    setNight(isNight) {
      M.setNight(isNight);
      interiorCtrl.setNight(isNight);
      siteCtrl.setNight(isNight);
      northSignMat.emissiveIntensity = isNight ? 1.80 : 0.82;
    },
  };
};
