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

  // 3. Sculptural South Wing Oblique Parallelogram Windows (3 right) & Slim Horizontal Slots (3 left) + SW Skylights (06.jpg, 08.jpg!)
  function wingSurfPt(t, v) {
    const [xw, zw, xe, ze, yr, yew, yee] = catmullRomOpen(SOUTH_WING_STATIONS, t);
    const x = xw + (xe - xw) * v;
    const z = zw + (ze - zw) * v;
    const arch = Math.sin(Math.PI * Math.pow(v, 0.88));
    const ye = yew + (yee - yew) * v;
    const y = ye + (yr - ye) * Math.pow(arch, 0.72);
    return new T.Vector3(x, y, z);
  }
  function addFlushWingSlit(t0, v0, t1, v1, dv) {
    const p00 = wingSurfPt(t0, v0 - dv);
    const p01 = wingSurfPt(t0, v0 + dv);
    const p10 = wingSurfPt(t1, v1 - dv);
    const p11 = wingSurfPt(t1, v1 + dv);
    const e1 = p10.clone().sub(p00), e2 = p01.clone().sub(p00);
    const n = e2.cross(e1).normalize();
    if (n.y < 0) n.negate();
    const lift = n.multiplyScalar(0.055);
    [p00, p01, p10, p11].forEach(p => p.add(lift));
    const g = new T.BufferGeometry();
    g.setAttribute("position", new T.Float32BufferAttribute([
      p00.x, p00.y, p00.z, p01.x, p01.y, p01.z, p11.x, p11.y, p11.z, p10.x, p10.y, p10.z,
    ], 3));
    g.setIndex([0, 2, 1, 0, 3, 2]);
    g.computeVertexNormals();
    podium.add(new T.Mesh(g, M.slitGlassMat));
  }
  // Diagonal dark skylight slots descending along SW sloping roof wing (08.jpg, 10.jpg!)
  addFlushWingSlit(0.16, 0.14, 0.30, 0.36, 0.036);
  addFlushWingSlit(0.34, 0.20, 0.48, 0.44, 0.038);
  addFlushWingSlit(0.52, 0.26, 0.66, 0.48, 0.034);
  addFlushWingSlit(0.70, 0.30, 0.82, 0.50, 0.030);

  // 3 BOLD stacked dark parallelogram oblique windows on RIGHT/SE side of South sculptural white podium skirt (06.jpg right!)
  for (let i = 0; i < 3; i++) {
    const u0 = 0.72 + i * 0.006;
    const u1 = u0 + 0.068 - i * 0.004;
    const y0 = 8.45 + i * 1.18;
    const y1 = y0 + 0.62;
    const [x0, z0] = southLobeXY(u0, y0, 0.62);
    const [x1, z1] = southLobeXY(u1, y0 + 0.36, 0.62);
    const [x2, z2] = southLobeXY(u1 + 0.016, y1 + 0.36, 0.66);
    const [x3, z3] = southLobeXY(u0 + 0.016, y1, 0.66);
    const g = new T.BufferGeometry();
    g.setAttribute("position", new T.Float32BufferAttribute([
      x0, y0, z0, x1, y0 + 0.36, z1, x2, y1 + 0.36, z2, x3, y1, z3,
    ], 3));
    g.setIndex([0, 1, 2, 0, 2, 3]);
    g.computeVertexNormals();
    podium.add(new T.Mesh(g, M.slitGlassMat));
  }

  // 3 SLIM horizontal dark slot openings on LEFT/SW side of South sculptural white podium skirt (06.jpg left!)
  for (let i = 0; i < 3; i++) {
    const u0 = 0.59 + i * 0.008;
    const u1 = u0 + 0.056 - i * 0.006;
    const y0 = 8.20 + i * 1.25;
    const y1 = y0 + 0.28;
    const [x0, z0] = southLobeXY(u0, y0, 0.62);
    const [x1, z1] = southLobeXY(u1, y0, 0.62);
    const [x2, z2] = southLobeXY(u1, y1, 0.64);
    const [x3, z3] = southLobeXY(u0, y1, 0.64);
    const g = new T.BufferGeometry();
    g.setAttribute("position", new T.Float32BufferAttribute([
      x0, y0, z0, x1, y0, z1, x2, y1, z2, x3, y1, z3,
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

  return {
    setNight(isNight) {
      M.setNight(isNight);
      interiorCtrl.setNight(isNight);
      siteCtrl.setNight(isNight);
      northSignMat.emissiveIntensity = isNight ? 1.80 : 0.82;
    },
  };
};
