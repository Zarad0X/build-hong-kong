// CUHK close-tier ground, zero-slab-edge alpha-feathered map perimeter, zero-clip hillside with retaining rock cuts
// & winding Campus Circuit Road, dark charcoal University Mall & Forum, Hui Garden fountains, and Pavilion of Harmony
// sloped infinity weir, lower cliff walkway, slim tree pit rim & flush dark-slate/terracotta terrace.
window.cuhkCloseGround = function (ctx, M) {
  const { T, hk, atlas, onMap, fx, fz, OX, OZ, groups, constants, helpers } = ctx;
  const { gTerrain, gForum, gHarmony, gHarmLocal } = groups;
  const { FORUM_Y, GATE_X, GATE_Z, HARM_X, HARM_Z, HARM_Y, HARM_ROT } = constants;
  const { smoothstep, terrainYSurvey, addBox, addPoly, diagMinX, inCampusMask, LOOP_ROAD_PTS, loopRoadInfo } = helpers;

  function hash2(ix, iz) {
    let n = Math.imul(ix, 374761393) + Math.imul(iz, 668265263);
    n = (n ^ (n >>> 13)) * 1274126177;
    return ((n ^ (n >>> 16)) >>> 0) / 4294967296;
  }
  function vnoise(x, z) {
    const ix = Math.floor(x), iz = Math.floor(z);
    const tx = x - ix, tz = z - iz;
    const ux = tx * tx * (3 - 2 * tx), uz = tz * tz * (3 - 2 * tz);
    const a = hash2(ix, iz), b = hash2(ix + 1, iz), c = hash2(ix, iz + 1), d = hash2(ix + 1, iz + 1);
    return a + (b - a) * ux + (c - a) * uz + (a - b - c + d) * ux * uz;
  }
  function fbm(x, z) {
    return vnoise(x, z) * 0.55 + vnoise(x * 2.13 + 17.2, z * 2.13 - 9.4) * 0.30 + vnoise(x * 4.41 - 3.7, z * 4.41 + 21.1) * 0.15;
  }

  // -------------------------------------------------------------------------
  // 1. CAMPUS GROUND: Smooth Dark Alpha-Feathered Flat Apron on Map (ZERO slab walls!)
  //    vs Full +22 m Wooded Hillside + Granite Retaining Cut Slope in Standalone Viewer
  // -------------------------------------------------------------------------
  if (atlas) {
    const groundMat = M.std("#262e2a", 0.96, 0.0, { transparent: true, depthWrite: false });
    M.shade(groundMat, "map-apron-fade", `
      vec2 p=hkPos.xz;
      float sx=p.x-(${OX.toFixed(2)}),sz=p.y-(${OZ.toFixed(2)});
      float diagX=-110.+smoothstep(42.,-156.,sz)*138.+smoothstep(-46.,-148.,sz)*20.-6.*smoothstep(32.,18.,sz)*(1.-smoothstep(-36.,-52.,sz));
      float dMain=min(min(sx+284.,200.-sx),min(sz-35.,141.-sz));
      float dAdmin=min(min(sx+234.,-168.-sx),min(sz-136.,163.-sz));
      float dLady=min(min(sx+102.,44.-sx),min(sz-136.,200.-sz));
      float dRidge=min(min(sx-(diagX-2.),326.-sx),min(sz+166.,46.-sz));
      if(sx>236.&&sz>-22.)dRidge=min(dRidge,min(236.-sx,-22.-sz));
      float inside=max(max(dMain,dRidge),max(dAdmin,dLady));
      float alpha=smoothstep(-16.,14.,inside);
      float inPaved=smoothstep(42.,52.,sz)*smoothstep(-278.,-262.,sx)*smoothstep(194.,178.,sx)*smoothstep(136.,122.,sz);
      float n1=hsValue(p*.06+2.),n2=hsValue(p*.28+7.);
      vec3 forest=mix(vec3(.022,.044,.024),vec3(.036,.064,.032),n1*.65+n2*.35);
      vec3 conc=mix(vec3(.062,.064,.062),vec3(.084,.085,.082),n2);
      vec3 baseC=mix(forest,conc,inPaved);
      vec3 mapDark=vec3(.005,.012,.017);
      float edgeBlend=smoothstep(24.,-6.,inside);
      outgoingLight=mix(baseC*lum0,mapDark,edgeBlend*.94);
      diffuseColor.a=alpha;
    `);
    const flatApron = new T.Mesh(new T.PlaneGeometry(664, 398).rotateX(-Math.PI / 2), groundMat);
    flatApron.position.set(fx(22), 0.012, fz(8));
    gTerrain.add(flatApron);
  } else {
    // Standalone Viewer: High-res +22 m hillside conforming to zero-clip building pads + granite cut slopes!
    const nx = 104, nz = 72;
    const x0 = -294, x1 = 338, z0 = -176, z1 = 202;
    const dx = (x1 - x0) / nx, dz = (z1 - z0) / nz;
    const verts = [], cols = [], indices = [];
    const vertMap = new Int32Array((nx + 1) * (nz + 1)).fill(-1);
    const cForest = new T.Color("#1f2520");
    const cSlope = new T.Color("#262d27");
    const cRock = new T.Color("#8a8072"); // authentic HK weathered dark grey-brown granite rock-cut / shotcrete retaining slope (05.jpg left! #22!)
    const cCampus = new T.Color("#5c5f60");
    const cTmp = new T.Color();

    function getVert(ix, iz) {
      const key = iz * (nx + 1) + ix;
      if (vertMap[key] !== -1) return vertMap[key];
      let sx = x0 + ix * dx;
      const sz = z0 + iz * dz;
      let onEdge = false;
      if (sz < 32 && sx < 50 && (!inCampusMask(sx - dx, sz) || sx < diagMinX(sz) + dx * 0.55)) {
        sx = diagMinX(sz);
        onEdge = true;
      } else {
        for (const [ox, oz] of [[-1, 0], [1, 0], [0, -1], [0, 1], [-1, -1], [1, -1], [-1, 1], [1, 1]]) {
          if (!inCampusMask(sx + ox * dx * 1.05, sz + oz * dz * 1.05)) { onEdge = true; break; }
        }
      }
      const sy = onEdge ? 0.0 : terrainYSurvey(sx, sz);
      const idx = verts.length / 3;
      verts.push(fx(sx), sy, fz(sz));
      const isWoodedSouth = sz > 128 && (sx > 14 || (sx > -74 && sx < -60) || sx < -234);
      if (sz > 44 && !isWoodedSouth) {
        cTmp.copy(cCampus);
        cTmp.offsetHSL(0, 0, (fbm(sx * 0.04, sz * 0.04) - 0.5) * 0.05);
      } else {
        const slope = Math.hypot(
          (terrainYSurvey(sx + 3, sz) - terrainYSurvey(sx - 3, sz)) / 6,
          (terrainYSurvey(sx, sz + 3) - terrainYSurvey(sx, sz - 3)) / 6
        );
        const n = fbm(sx * 0.028, sz * 0.028);
        cTmp.copy(cForest).lerp(cSlope, n);
        // Narrow authentic HK weathered dark grey-brown granite rock-cut & shotcrete face tightly flanking the climbing Campus Circuit Road (05.jpg left! #22, #38!)
        const ri = loopRoadInfo(sx, sz);
        const onMainRockCut = sx > -72 && sx < 44 && sz > -80 && sz < 4 && ri.side > 3.5 && ri.dist < 22.0;
        if (onMainRockCut && slope > 0.14) {
          cTmp.lerp(cRock, Math.min(0.88, 0.36 + (slope - 0.14) * 1.9));
        } else if (slope > 0.50 && ri.side > 3.0) {
          cTmp.lerp(cRock, Math.min(0.40, (slope - 0.50) * 0.9));
        }
      }
      cols.push(cTmp.r, cTmp.g, cTmp.b);
      vertMap[key] = idx;
      return idx;
    }

    for (let iz = 0; iz < nz; iz++) {
      for (let ix = 0; ix < nx; ix++) {
        const cx = x0 + (ix + 0.5) * dx, cz = z0 + (iz + 0.5) * dz;
        if (!inCampusMask(cx, cz)) continue;
        const a = getVert(ix, iz), b = getVert(ix + 1, iz), c = getVert(ix, iz + 1), d = getVert(ix + 1, iz + 1);
        indices.push(a, c, b, b, c, d);
      }
    }
    const tGeo = new T.BufferGeometry();
    tGeo.setAttribute("position", new T.Float32BufferAttribute(verts, 3));
    tGeo.setAttribute("color", new T.Float32BufferAttribute(cols, 3));
    tGeo.setIndex(indices);
    tGeo.computeVertexNormals();
    const hillMat = M.std("#ffffff", 0.96, 0.0, { vertexColors: true, side: T.DoubleSide });
    M.shade(hillMat, "hill-detail", `
      vec2 p=hkPos.xz;
      float steep=1.-smoothstep(.45,.90,n.y);
      // Low-saturation HK dark-olive subtropical forest floor + stratified weathered granite rock-cut retaining slope (05.jpg! #22, #38!)
      float macro=hsValue(p*.065+2.)*.55+hsValue(p*.22-5.)*.45;
      float brush=hsValue(p*.72+4.)*.44+hsValue(p*2.6-3.)*.34+hsValue(p*8.8+9.)*.22;
      float micro=near*(hsValue(p*28.)-.5)*.26;
      float litter=smoothstep(.44,.82,hsValue(p*.36+13.)*.55+hsValue(p*1.9-7.)*.45);
      float strata=hsValue(vec2(p.x*.24+p.y*.22,hkPos.y*1.15))*.50+hsValue(vec2(p.x*1.4,hkPos.y*4.2))*.32+hsValue(vec2(p.x*4.8-p.y*3.2,hkPos.y*9.5))*.18;
      float fissure=smoothstep(.26,.72,hsValue(vec2(p.x*1.9+p.y*1.3,hkPos.y*3.6))*.6+hsValue(vec2(p.x*6.5,hkPos.y*11.))*.4);
      float bermLine=1.-smoothstep(.08,.28,abs(fract(hkPos.y/3.4)-.5)*3.4);
      float drainRib=1.-smoothstep(.06,.22,abs(fract((p.x*.7+p.y*.7)/7.5)-.5)*7.5);
      vec3 forestCol=mix(vec3(.48,.52,.47),vec3(.78,.82,.74),brush)*(.76+.44*macro+micro);
      forestCol=mix(forestCol,vec3(.44,.40,.34)*(.76+.42*brush),litter*.42);
      vec3 rockCol=vec3(.70,.67,.62)*(.50+.72*strata)*(.68+.52*fissure+micro*1.4)*(1.-.36*bermLine+.14*drainRib);
      vec3 slopeCol=mix(forestCol*.90,rockCol,steep*.82);
      float canopyShade=smoothstep(.32,.74,hsValue(p*.14+vec2(7.3,-2.1))*.62+hsValue(p*.52+vec2(-4.2,6.8))*.38);
      slopeCol*=1.-canopyShade*.38*(1.-steep*.55);
      outgoingLight*=slopeCol;
    `);
    gTerrain.add(new T.Mesh(tGeo, hillMat));
  }

  // -------------------------------------------------------------------------
  // 2. DARK CHARCOAL UNIVERSITY MALL, BRICK VERGES, 11 SCIENCE STEPS & ROADSIDE
  // -------------------------------------------------------------------------
  const roadside = window.HK_PROPS.roadside({ hk, group: gTerrain, seed: "cuhk-campus" });
  const brickVergeMat = roadside.bricks({ from: [0.145, 0.088, 0.072], to: [0.105, 0.068, 0.056], size: [0.22, 0.11] });
  const asphaltMat = roadside.asphalt({ along: "x", tone: 0.96, lane: 3.4 });

  // Flush ground deck on mapExterior (ZERO perimeter vertical slab edges!), slight curb in viewer
  if (atlas) {
    const deckPlane = new T.Mesh(new T.PlaneGeometry(348, 58).rotateX(-Math.PI / 2), M.mallPaving);
    deckPlane.position.set(fx(-68), 0.035, fz(88.4));
    gTerrain.add(deckPlane);
  } else {
    addBox(gTerrain, 396, 0.12, 82, fx(-66), 0.06, fz(88.4), M.mallPaving);
  }
  const mallY = atlas ? 0.072 : 0.160;
  const mallStrip = new T.Mesh(new T.PlaneGeometry(232, 23.0).rotateX(-Math.PI / 2), M.mallPaving);
  mallStrip.position.set(fx(-50.5), mallY, fz(88.4));
  gTerrain.add(mallStrip);

  // Dark weathered red-brown clay brick verges & muted natural grass verges along University Mall (06.jpg, 10.jpg, 35.jpg!)
  // Strictly >= 0.035 m vertical separation in atlas mode -> ZERO flicker!
  if (atlas) {
    for (const [vz, vw, m, vy] of [[75.6, 2.4, brickVergeMat, 0.095], [101.2, 2.4, brickVergeMat, 0.095], [73.0, 3.6, M.campusLawn, 0.125], [103.8, 3.6, M.campusLawn, 0.125]]) {
      const vp = new T.Mesh(new T.PlaneGeometry(212, vw).rotateX(-Math.PI / 2), m);
      vp.position.set(fx(-55), vy, fz(vz));
      gTerrain.add(vp);
    }
  } else {
    addBox(gTerrain, 218, 0.12, 2.4, fx(-55), 0.105, fz(75.6), brickVergeMat);
    addBox(gTerrain, 218, 0.12, 2.4, fx(-55), 0.105, fz(101.2), brickVergeMat);
    addBox(gTerrain, 212, 0.14, 3.6, fx(-55), 0.125, fz(73.0), M.campusLawn);
    addBox(gTerrain, 212, 0.14, 3.6, fx(-55), 0.125, fz(103.8), M.campusLawn);
    addBox(gTerrain, 214, 0.22, 0.24, fx(-55), 0.16, fz(76.8), M.castConcMid);
    addBox(gTerrain, 214, 0.22, 0.24, fx(-55), 0.16, fz(100.0), M.castConcMid);
  }

  // 11 Broad Full-Width Ceremonial Granite Steps stepping up to Science Centre Forecourt (08.jpg — Finding #5!)
  const sciStepBaseY = atlas ? 0.05 : 0.14;
  for (let s = 0; s < 11; s++) {
    const hStep = 0.095 * (s + 1);
    addBox(gTerrain, 0.44, hStep, 35.6, fx(46.2 + s * 0.42), sciStepBaseY + hStep / 2, fz(88.4), M.forumGranite);
  }
  // Science Centre elevated granite forecourt terrace (shifted +0.25 m east past top stair riser -> ZERO flicker!)
  addBox(gTerrain, 36.0, 1.05, 42.0, fx(68.65), sciStepBaseY + 0.525, fz(88.4), M.mallPaving);
  // Stainless steel stair handrails flanking both ends of the 11-step Science Centre staircase (08.jpg!)
  for (const rz of [70.8, 106.0]) {
    const hr = addBox(gTerrain, 4.9, 0.05, 0.05, fx(48.3), sciStepBaseY + 1.48, fz(rz), M.stainless);
    hr.rotation.z = 0.22;
    for (let k = 0; k < 3; k++) {
      addBox(gTerrain, 0.045, 0.92, 0.045, fx(46.3 + k * 2.0), sciStepBaseY + 0.52 + k * 0.45, fz(rz), M.stainless);
    }
  }

  // Concrete park benches along the Mall verges (35.jpg, 10.jpg)
  for (let bx = -140; bx <= 34; bx += 29) {
    for (const bz of [75.2, 101.6]) {
      addBox(gTerrain, 1.85, 0.10, 0.56, fx(bx), 0.52, fz(bz), M.castConcLight);
      addBox(gTerrain, 0.18, 0.42, 0.44, fx(bx - 0.65), 0.28, fz(bz), M.castConcMid);
      addBox(gTerrain, 0.18, 0.42, 0.44, fx(bx + 0.65), 0.28, fz(bz), M.castConcMid);
    }
  }

  // Raised University Forum plateau (y = 1.10 m) paved in dark charcoal washed granite
  addBox(gTerrain, 58, FORUM_Y, 56, fx(-195), FORUM_Y / 2, fz(92), M.mallPaving);
  for (let s = 0; s < 6; s++) {
    addBox(gTerrain, 0.55, 0.16 * (6 - s), 25.6, fx(-165.7 + s * 0.52), 0.14 + 0.08 * (6 - s), fz(88.8), M.forumGranite);
  }
  for (const rz of [75.8, 101.8]) {
    addBox(gTerrain, 3.4, 0.055, 0.055, fx(-164.3), 1.52, fz(rz), M.stainless);
    for (let k = 0; k < 3; k++) {
      addBox(gTerrain, 0.045, 0.92, 0.045, fx(-165.8 + k * 1.45), 1.05 - k * 0.34, fz(rz), M.stainless);
    }
  }

  // 16 Symmetrical Grounded Formal Planter Beds forming a DENSE MULTI-ROW GEOMETRIC BOXWOOD MAZE flanking the clear ICS Granite Avenue (34.jpg — #13, findings[26]!)
  // Every planter extends solidly down to y = 0.0 so ZERO floating shadow gap can ever appear!
  const matHedgeCore = M.shade(M.std("#172c13", 0.94, 0.0), "hedge-core", `outgoingLight*=.82+.32*hsValue(q*7.5);`);
  const icsPlanters = [
    [-203, 113.4, 5.6, 5.2], [-195, 113.4, 5.6, 5.2], [-187, 113.4, 5.6, 5.2], [-178, 113.4, 5.6, 5.2],
    [-203, 132.2, 5.6, 5.2], [-195, 132.2, 5.6, 5.2], [-187, 132.2, 5.6, 5.2], [-178, 132.2, 5.6, 5.2],
    [-203, 106.8, 5.6, 4.2], [-195, 106.8, 5.6, 4.2], [-187, 106.8, 5.6, 4.2], [-178, 106.8, 5.6, 4.2],
    [-203, 138.8, 5.6, 4.2], [-195, 138.8, 5.6, 4.2], [-187, 138.8, 5.6, 4.2], [-178, 138.8, 5.6, 4.2],
  ];
  for (const [bx, bz, pw, pd] of icsPlanters) {
    // Grounded all the way from y = 0.0 through FORUM_Y up to planter rim (+0.42 m above plaza) — ZERO floating edge!
    const totalH = FORUM_Y + 0.42;
    addBox(gTerrain, pw, totalH, pd, fx(bx), totalH / 2, fz(bz), M.castConcMid);
    addBox(gTerrain, pw - 0.45, 0.14, pd - 0.45, fx(bx), FORUM_Y + 0.40, fz(bz), M.matDarkEarth);
    addBox(gTerrain, pw - 0.52, 0.62, pd - 0.52, fx(bx), FORUM_Y + 0.72, fz(bz), matHedgeCore);
  }
  // Grounded open granite forecourt plateau supporting the ICS avenue & right-side planters (non-overlapping with Forum plateau -> ZERO flicker!)
  addBox(gTerrain, 56.0, FORUM_Y, 26.0, fx(-191), FORUM_Y / 2, fz(133.0), M.forumGranite);

  // -------------------------------------------------------------------------
  // 3. CENTRAL AVENUE, WINDING CAMPUS CIRCUIT ROAD & SURROUNDING PLAZAS (Findings #16–#20, #22!)
  // -------------------------------------------------------------------------
  const roadMesh = new T.Mesh(new T.PlaneGeometry(420, 7.8).rotateX(-Math.PI / 2), asphaltMat);
  roadMesh.position.set(fx(-28), atlas ? 0.04 : 0.12, fz(44.5));
  gTerrain.add(roadMesh);
  roadside.line([[fx(-220), fz(44.5)], [fx(170), fz(44.5)]], { y: atlas ? 0.05 : 0.13, color: "white", width: 0.12, dash: 2.2, gap: 4.0 });
  roadside.line([[fx(-220), fz(48.1)], [fx(170), fz(48.1)]], { y: atlas ? 0.05 : 0.13, color: "yellow", width: 0.10 });
  roadside.rail([[fx(-160), fz(48.5)], [fx(-126), fz(48.5)]], { y: atlas ? 0.06 : 0.14 });
  roadside.rail([[fx(-112), fz(48.5)], [fx(-42), fz(48.5)]], { y: atlas ? 0.06 : 0.14 });
  roadside.rail([[fx(-26), fz(48.5)], [fx(-15.5), fz(48.5)]], { y: atlas ? 0.06 : 0.14 });
  roadside.rail([[fx(7.5), fz(48.5)], [fx(44), fz(48.5)]], { y: atlas ? 0.06 : 0.14 });
  for (const lx of [-165, -127, -89, -51, -26, 25, 63, 101, 135]) {
    roadside.lamp(fx(lx), fz(48.8), Math.PI, { y: atlas ? 0.06 : 0.14, height: 7.4, reach: 1.5 });
    roadside.grate(fx(lx + 10), fz(47.9), { y: atlas ? 0.05 : 0.13, turn: 0 });
  }
  for (const cx of [-152, -98, -32, 24]) {
    roadside.cover(fx(cx), fz(77.2), { y: atlas ? 0.06 : 0.14, size: 0.65 });
    roadside.bin(fx(cx + 8), fz(76.2), 0, { y: atlas ? 0.06 : 0.14, color: 0x4b3b64 });
  }

  // Winding Hillside Campus Circuit Road (asphalt carriageway + terracotta pedestrian footpath + solid concrete retaining curb + dashed lane line + guardrails)
  // & North/NW Exposed Granite Rock-Cut Retaining Wall Terraces (05.jpg left & 315° 3m eye-level architectural clearance! #22!)
  if (!onMap) {
    const buildRibbon = (pts, wL, wR, yOff, dropToGround, topMat, wallMat) => {
      const tPos = [], tIdx = [], wPos = [], wIdx = [];
      for (let i = 0; i < pts.length; i++) {
        const [rx, rz, ry0] = pts[i];
        const ry = ry0 + yOff;
        const prev = pts[Math.max(0, i - 1)], next = pts[Math.min(pts.length - 1, i + 1)];
        const dx0 = next[0] - prev[0], dz0 = next[1] - prev[1];
        const len = Math.hypot(dx0, dz0) || 1;
        const nx0 = -dz0 / len, nz0 = dx0 / len;
        const lx = fx(rx + nx0 * wL), lz = fz(rz + nz0 * wL);
        const rxp = fx(rx + nx0 * wR), rzp = fz(rz + nz0 * wR);
        tPos.push(lx, ry, lz, rxp, ry, rzp);
        if (dropToGround) {
          const yBot = -0.35; // grounded solidly all the way below y=0 -> ZERO under-road gap at 270°!
          wPos.push(lx, ry, lz, rxp, ry, rzp, lx, yBot, lz, rxp, yBot, rzp);
        }
        if (i > 0) {
          const tb = (i - 1) * 2, tn = i * 2;
          tIdx.push(tb, tb + 1, tn + 1, tb, tn + 1, tn);
          if (dropToGround) {
            const wb = (i - 1) * 4, wn = i * 4;
            wIdx.push(wb + 1, wb + 3, wn + 3, wb + 1, wn + 3, wn + 1);
            wIdx.push(wb, wn, wn + 2, wb, wn + 2, wb + 2);
          }
        }
      }
      const tGeo = new T.BufferGeometry();
      tGeo.setAttribute("position", new T.Float32BufferAttribute(tPos, 3));
      tGeo.setIndex(tIdx);
      tGeo.computeVertexNormals();
      gTerrain.add(new T.Mesh(tGeo, topMat));
      if (dropToGround) {
        const wGeo = new T.BufferGeometry();
        wGeo.setAttribute("position", new T.Float32BufferAttribute(wPos, 3));
        wGeo.setIndex(wIdx);
        wGeo.computeVertexNormals();
        gTerrain.add(new T.Mesh(wGeo, wallMat || M.castConcMid));
      }
    };
    // 7.2 m dark weathered asphalt carriageway + solidly grounded concrete viaduct skirt ONLY where elevated (flush at ground level west of Y.C. Liang Hall -> 270° 100% OPEN! #42!)
    buildRibbon(LOOP_ROAD_PTS, -3.6, 3.6, 0.06, true, asphaltMat, M.castConcMid);
    // Warm reddish-terracotta pedestrian walkway along the campus/east brow matching 05.jpg!
    buildRibbon(LOOP_ROAD_PTS, 3.65, 5.55, 0.16, true, brickVergeMat, M.castConcMid);
    // Crisp low concrete kerb coping on outer edge (only low 0.22 m kerb where road is flush near 270°, clean low stone curb at 315° -> ZERO tall brick wall blocking 270° or 315°! #22, #42!)
    buildRibbon(LOOP_ROAD_PTS, -4.18, -3.62, 0.22, true, M.castConcLight, M.stoneAshlar);
    const dashPos = [], dashIdx = [], railPos = [], railIdx = [];
    for (let i = 0; i < LOOP_ROAD_PTS.length - 1; i++) {
      const [x0, z0, y0] = LOOP_ROAD_PTS[i], [x1, z1, y1] = LOOP_ROAD_PTS[i + 1];
      const dx0 = x1 - x0, dz0 = z1 - z0, len = Math.hypot(dx0, dz0) || 1;
      const nx0 = -dz0 / len, nz0 = dx0 / len;
      if (i % 2 === 0) {
        const b = dashPos.length / 3;
        dashPos.push(
          fx(x0 - nx0 * 0.11), y0 + 0.10, fz(z0 - nz0 * 0.11),
          fx(x0 + nx0 * 0.11), y0 + 0.10, fz(z0 + nz0 * 0.11),
          fx(x1 + nx0 * 0.11), y1 + 0.10, fz(z1 + nz0 * 0.11),
          fx(x1 - nx0 * 0.11), y1 + 0.10, fz(z1 - nz0 * 0.11)
        );
        dashIdx.push(b, b + 1, b + 2, b, b + 2, b + 3);
      }
      // Tubular steel roadside parapet rail along elevated sections (starts cleanly north of Y.C. Liang Hall so 270° stays uncluttered!)
      if (y0 > 1.0) {
        const rb = railPos.length / 3;
        const gx0 = fx(x0 + nx0 * 5.42), gz0 = fz(z0 + nz0 * 5.42);
        const gx1 = fx(x1 + nx0 * 5.42), gz1 = fz(z1 + nz0 * 5.42);
        railPos.push(gx0, y0 + 1.04, gz0, gx0, y0 + 1.14, gz0, gx1, y1 + 1.14, gz1, gx1, y1 + 1.04, gz1);
        railIdx.push(rb, rb + 1, rb + 2, rb, rb + 2, rb + 3);
        if (i % 2 === 0) addBox(gTerrain, 0.08, 0.96, 0.08, gx0, y0 + 0.60, gz0, M.stainless);
      }
    }
    const dashGeo = new T.BufferGeometry();
    dashGeo.setAttribute("position", new T.Float32BufferAttribute(dashPos, 3));
    dashGeo.setIndex(dashIdx);
    dashGeo.computeVertexNormals();
    gTerrain.add(new T.Mesh(dashGeo, M.castConcWhite));
    const railGeo = new T.BufferGeometry();
    railGeo.setAttribute("position", new T.Float32BufferAttribute(railPos, 3));
    railGeo.setIndex(railIdx);
    railGeo.computeVertexNormals();
    gTerrain.add(new T.Mesh(railGeo, M.stainless));

    // Prominent Stepped Weathered Grey-Tan Granite Ashlar & Shotcrete Rock-Cut Retaining Slope with Concrete Maintenance Berms (05.jpg left & 315° crisp open terraced view! #22!)
    // Built as solid wide stepped architectural terraces seated cleanly on the graded road bench (ZERO overhang slot, ZERO floating -> site 0/0/0/0!)
    const rockCutTerraces = [
      // Lower & upper stepped retaining benches aligned PARALLEL to the climbing Campus Circuit Road (facing BOTH 05.jpg AND 315°!)
      { x: -64, z: -18, d: 28, ry: -0.94, tiers: [[0, 2.2, 4.4], [8.5, 4.4, 8.2]] },
      { x: -34, z: -38, d: 30, ry: -1.02, tiers: [[0, 2.4, 4.4], [8.8, 4.4, 8.4], [17.5, 8.4, 13.0]] },
      { x: -2, z: -55, d: 32, ry: -1.08, tiers: [[0, 6.4, 9.8], [8.2, 9.8, 14.0], [16.4, 14.0, 18.0]] },
      { x: 28, z: -70, d: 30, ry: -1.14, tiers: [[0, 12.2, 15.8], [7.8, 15.8, 19.6]] },
    ];
    for (const seg of rockCutTerraces) {
      const cosR = Math.cos(seg.ry), sinR = Math.sin(seg.ry);
      seg.tiers.forEach(([stepIn, yBot0, yTop], ti) => {
        const bx = seg.x + cosR * stepIn, bz = seg.z - sinR * stepIn;
        const yBot = Math.max(-0.35, yBot0 - 3.6); // solidly anchored into hillside (zero floating!)
        const wallH = yTop - yBot;
        // Crisp coursed granite ashlar masonry on pedestrian-level lower tiers (315° 3m/8m!) & weathered granite rock-cut on upper tiers (05.jpg!)
        const faceMat = ti === 0 ? M.stoneAshlar : M.cutRock;
        addBox(gTerrain, 8.4, wallH, seg.d, fx(bx), yBot + wallH / 2, fz(bz), faceMat, seg.ry);
        // Flush clean concrete maintenance berm coping (NO deep shadow overhang slot!)
        addBox(gTerrain, 8.5, 0.28, seg.d + 0.15, fx(bx), yTop + 0.12, fz(bz), M.castConcLight, seg.ry);
        if (ti > 0) {
          for (let k = -2; k <= 2; k++) {
            const along = k * (seg.d * 0.21);
            const rx = bx + sinR * along - cosR * 4.15, rz = bz + cosR * along + sinR * 4.15;
            addBox(gTerrain, 0.30, wallH * 0.88, 0.46, fx(rx), yBot + wallH / 2, fz(rz), M.castConcLight, seg.ry);
          }
        }
      });
    }
  }

  // Tin Ka Ping Building CURVED Bus-Loop Roadway, Double Lane Markings, Curved Garden Island & 6 Flagpoles (30.jpg — #17!)
  const tkpY = atlas ? 0.04 : 0.10;
  const tkpRoad = new T.Mesh(new T.PlaneGeometry(66, 62).rotateX(-Math.PI / 2), asphaltMat);
  tkpRoad.position.set(fx(-284), tkpY, fz(104)); gTerrain.add(tkpRoad);
  // Crisp curved foreground bus-loop double white road lane markings & granite kerb (30.jpg bottom!)
  roadside.line([[fx(-315), fz(131.5)], [fx(-294), fz(129.0)], [fx(-274), fz(126.2)], [fx(-254), fz(124.2)]], { y: tkpY + 0.03, color: "white", width: 0.14 });
  roadside.line([[fx(-315), fz(132.1)], [fx(-294), fz(129.6)], [fx(-274), fz(126.8)], [fx(-254), fz(124.8)]], { y: tkpY + 0.03, color: "white", width: 0.14 });
  // Curved organic grassy garden island (NOT a stark white-bordered rectangle!) bordered by natural low stone kerb
  const islShape = new T.Shape();
  islShape.moveTo(-18, -7);
  islShape.quadraticCurveTo(-20, 4, -8, 9);
  islShape.quadraticCurveTo(6, 11, 16, 5);
  islShape.quadraticCurveTo(20, -4, 8, -9);
  islShape.quadraticCurveTo(-8, -11, -18, -7);
  const islKerb = new T.Mesh(new T.ExtrudeGeometry(islShape, { depth: 0.22, bevelEnabled: false, curveSegments: 20 }).rotateX(-Math.PI / 2), M.castConcMid);
  islKerb.position.set(fx(-283), tkpY, fz(116)); gTerrain.add(islKerb);
  const islTurf = new T.Mesh(new T.ShapeGeometry(islShape, 20).rotateX(-Math.PI / 2), M.campusLawn);
  islTurf.scale.set(0.96, 1, 0.94);
  islTurf.position.set(fx(-283), tkpY + 0.265, fz(116)); gTerrain.add(islTurf);
  // Six slender white flagpoles fronting Tin Ka Ping Building (30.jpg!)
  const fpGeo = new T.CylinderGeometry(0.045, 0.07, 10.2, 6);
  for (let k = 0; k < 6; k++) {
    const fp = new T.Mesh(fpGeo, M.castConcWhite);
    fp.position.set(fx(-288 + k * 2.6), tkpY + 5.1, fz(109.5));
    gTerrain.add(fp);
  }

  // Sir Run Run Shaw Hall Solidly Grounded Granite Forecourt Plinth (flush with 50 m building width, zero right overhang, zero black underside void!),
  // Grounded Approach Steps & Outer Foreground Parking Green Island Planter (29.jpg! #16, #39, #44!)
  const srrY = onMap ? 0.04 : terrainYSurvey(-4.2, 16.8);
  const srrTop = srrY + 0.08;
  const srrPlinthH = srrTop + 0.35;
  addBox(gTerrain, 50.2, srrPlinthH, 8.6, fx(-4.2), srrTop - srrPlinthH / 2, fz(36.2), M.castConcLight);
  addBox(gTerrain, 50.4, 0.12, 8.8, fx(-4.2), srrTop + 0.04, fz(36.2), M.forumGranite);
  for (let s = 0; s < 3; s++) {
    const stepTop = srrTop + 0.06 - (s + 1) * ((srrTop - 0.10) / 3);
    const stepH = Math.max(0.14, stepTop + 0.25);
    addBox(gTerrain, 15.0, stepH, 0.46, fx(-4.2), stepTop - stepH / 2, fz(40.82 + s * 0.44), M.forumGranite);
  }
  // Detached outer parking plaza green-island planter well forward of Central Ave guardrail (leaves Shaw Hall's white entry apron 100% clean! 29.jpg! #39!)
  const srrIslY = atlas ? 0.08 : 0.14;
  addBox(gTerrain, 15.6, 0.42, 3.8, fx(-10.5), srrIslY + 0.21, fz(55.8), M.castConcMid);
  addBox(gTerrain, 14.8, 0.12, 3.0, fx(-10.5), srrIslY + 0.40, fz(55.8), M.campusLawn);

  // New Asia College Concourse Geometric Stone Plaza (Cheng Ming, Ch'ien Mu, Humanities, Xuesi, Chih Hsing — Findings #18–#20!)
  const naDeckY = onMap ? 0.035 : 21.82;
  if (atlas) {
    const na1 = new T.Mesh(new T.PlaneGeometry(118, 34).rotateX(-Math.PI / 2), M.forumGranite);
    na1.position.set(fx(114), naDeckY, fz(-126)); gTerrain.add(na1);
    const na2 = new T.Mesh(new T.PlaneGeometry(92, 18).rotateX(-Math.PI / 2), M.forumGranite);
    na2.position.set(fx(198), naDeckY, fz(-132)); gTerrain.add(na2);
  } else {
    addBox(gTerrain, 118, 0.34, 34, fx(114), naDeckY - 0.17, fz(-126), M.forumGranite);
    addBox(gTerrain, 92, 0.34, 18, fx(198), naDeckY - 0.17, fz(-132), M.forumGranite);
  }
  // Cheng Ming Building patterned granite promenade with dark stone bands + lush turf verge under junipers (31.jpg!)
  addBox(gTerrain, 60.0, 0.08, 12.0, fx(83.0), naDeckY + 0.05, fz(-96.0), M.forumGranite);
  for (let gx = 56; gx <= 110; gx += 6.0) {
    addBox(gTerrain, 0.65, 0.09, 11.8, fx(gx), naDeckY + 0.085, fz(-96.0), M.mallPaving);
  }
  addBox(gTerrain, 58.0, 0.14, 3.6, fx(83.0), naDeckY + 0.125, fz(-100.4), M.campusLawn);
  // Xuesi Hall front asphalt parking drive, SOLID retaining plinth skirt down into hillside, red brick sidewalk & white steel safety guardrail (32.jpg — F[30] SEVERE!)
  const xuesiAngle = Math.atan2(5.2, 49.5);
  const parkSkirtH = onMap ? 0.06 : 3.6;
  addBox(gTerrain, 58.6, parkSkirtH, 16.8, fx(244.4), naDeckY - parkSkirtH / 2 + 0.04, fz(-121.0), M.castConcMid, -xuesiAngle);
  addBox(gTerrain, 58.0, 0.12, 13.8, fx(244.2), naDeckY + 0.08, fz(-119.8), asphaltMat, -xuesiAngle);
  addBox(gTerrain, 58.4, 0.20, 0.34, fx(243.4), naDeckY + 0.12, fz(-112.9), M.castConcLight, -xuesiAngle);
  addBox(gTerrain, 56.0, 0.16, 2.5, fx(245.6), naDeckY + 0.14, fz(-128.1), brickVergeMat, -xuesiAngle);
  // White parking bay stripes & tubular steel roadside safety railing fronting Xuesi Hall (raised +0.04 m above asphalt -> zero flicker!)
  for (let k = -4; k <= 4; k++) {
    addBox(gTerrain, 0.12, 0.04, 4.2, fx(244.8 + k * 4.8), naDeckY + 0.165, fz(-119.2 + k * 0.5), M.castConcWhite, -xuesiAngle);
  }
  addBox(gTerrain, 38.0, 0.05, 0.05, fx(242.0), naDeckY + 1.04, fz(-126.9), M.stainless, -xuesiAngle);
  addBox(gTerrain, 38.0, 0.04, 0.04, fx(242.0), naDeckY + 0.60, fz(-126.9), M.stainless, -xuesiAngle);
  for (let k = -6; k <= 6; k++) {
    addBox(gTerrain, 0.045, 0.96, 0.045, fx(242.0 + k * 3.0), naDeckY + 0.56, fz(-126.9 + k * 0.31), M.stainless);
  }
  // Chih Hsing Hall Level Paved Concrete Entrance Approach Plaza & Dark-Green Lattice Border Fence (33.jpg — #20!)
  const chihDeckY = onMap ? 0.12 : 19.62;
  addBox(gTerrain, 22.0, 0.24, 15.0, fx(272.0), chihDeckY - 0.10, fz(-106.5), M.forumGranite);
  const latticeMat = M.shade(M.std("#2a5840", 0.80, 0.08), "lattice-fence", `
    float g1=step(.18,abs(fract((q.x+q.y)*6.5)-.5));
    float g2=step(.18,abs(fract((q.x-q.y)*6.5)-.5));
    outgoingLight*=mix(vec3(.22,.34,.26),vec3(1.12,1.16,1.08),min(g1,g2));
  `);
  addBox(gTerrain, 10.5, 1.45, 0.12, fx(275.5), chihDeckY + 0.72, fz(-99.5), latticeMat);
  roadside.finish("cuhk_roadside");

  // -------------------------------------------------------------------------
  // 4. COMPACT 4-TIER FORUM PODIUM (烽火台 — Finding #9) & HUI GARDEN (惠園 — Finding #11)
  // -------------------------------------------------------------------------
  const tiers = [
    [14.6, 13.8, 0.17],
    [13.4, 12.6, 0.17],
    [12.2, 11.4, 0.17],
    [11.0, 10.2, 0.17],
  ];
  let py = FORUM_Y;
  for (const [tw, td, th] of tiers) {
    addBox(gForum, tw, th, td, GATE_X, py + th / 2, GATE_Z, M.forumGranite);
    addBox(gForum, tw - 0.08, 0.03, td - 0.08, GATE_X, py + 0.015, GATE_Z, M.harmonySlateDark);
    py += th;
  }

  // 惠園 (The Forum): coursed buff ashlar wall, bronze water spouts, fountain jets, flush dark pools & solid semicircular pergola!
  // Raised +0.04 m above Forum plateau -> ZERO coplanar flicker!
  const hx = fx(-185.75), hz = fz(60.5);
  addBox(gForum, 39.6, 0.46, 23.0, hx, FORUM_Y - 0.19, hz + 7.5, M.forumGranite);
  for (const [px, pw, pz, pd] of [[-198.95, 10.8, 70.75, 7.8], [-172.72, 11.4, 70.64, 7.6]]) {
    const cxp = fx(px), czp = fz(pz), rimW = 0.36, rimH = 0.14;
    addBox(gForum, pw + rimW * 2, rimH, rimW, cxp, FORUM_Y + rimH / 2, czp - pd / 2 - rimW / 2, M.harmonySlateDark);
    addBox(gForum, pw + rimW * 2, rimH, rimW, cxp, FORUM_Y + rimH / 2, czp + pd / 2 + rimW / 2, M.harmonySlateDark);
    addBox(gForum, rimW, rimH, pd, cxp - pw / 2 - rimW / 2, FORUM_Y + rimH / 2, czp, M.harmonySlateDark);
    addBox(gForum, rimW, rimH, pd, cxp + pw / 2 + rimW / 2, FORUM_Y + rimH / 2, czp, M.harmonySlateDark);
    const poolPlane = new T.Mesh(new T.PlaneGeometry(pw, pd).rotateX(-Math.PI / 2), M.pondWater);
    poolPlane.position.set(cxp, FORUM_Y + 0.085, czp);
    gForum.add(poolPlane);
    // Vertical sparkling fountain water jets rising cleanly from the pool (12.jpg!)
    const jetGeo = new T.CylinderGeometry(0.03, 0.075, 1.05, 6);
    for (let j = -1; j <= 1; j++) {
      const jet = new T.Mesh(jetGeo, M.waterJet);
      jet.position.set(cxp + j * 2.6, FORUM_Y + 0.56, czp - 0.4);
      gForum.add(jet);
    }
  }
  addBox(gForum, 37.0, 2.35, 2.2, hx, FORUM_Y + 1.18, fz(65.2), M.stoneAshlar);
  for (let i = -8; i <= 8; i++) {
    addBox(gForum, 1.15, 0.65, 0.55, hx + i * 2.15, FORUM_Y + 2.55, fz(66.15), M.stoneAshlar);
  }
  // Bronze stone-wall water spouts pouring into the Hui Garden pools (12.jpg left!)
  for (const sx of [-201.5, -198.95, -196.4, -175.3, -172.72, -170.1]) {
    addBox(gForum, 0.16, 0.16, 0.34, fx(sx), FORUM_Y + 0.96, fz(66.42), M.bronzeCast);
    const stream = new T.Mesh(new T.CylinderGeometry(0.025, 0.04, 0.92, 5), M.waterJet);
    stream.position.set(fx(sx), FORUM_Y + 0.50, fz(66.68));
    stream.rotation.x = 0.24;
    gForum.add(stream);
  }

  // Semicircular concrete pergola with sturdy round columns & bold thick beams (12.jpg!)
  const arcR = 8.4, arcCols = 10;
  const colGeo = new T.CylinderGeometry(0.25, 0.27, 3.65, 12);
  for (let i = 0; i <= arcCols; i++) {
    const a = Math.PI + (Math.PI * i) / arcCols;
    const colM = new T.Mesh(colGeo, M.castConcMid);
    colM.position.set(hx + Math.cos(a) * arcR, FORUM_Y + 2.85, fz(63.4) + Math.sin(a) * arcR);
    gForum.add(colM);
    addBox(gForum, 3.0, 0.54, 0.34, hx + Math.cos(a) * arcR, FORUM_Y + 4.90, fz(63.4) + Math.sin(a) * arcR, M.castConcLight, -a);
  }
  const archShape = new T.Shape();
  archShape.absarc(0, 0, arcR + 1.15, 0, Math.PI, false);
  archShape.absarc(0, 0, arcR - 1.15, Math.PI, 0, true);
  archShape.closePath();
  const archGeo = new T.ExtrudeGeometry(archShape, { depth: 0.48, bevelEnabled: false, curveSegments: 28 });
  archGeo.rotateX(-Math.PI / 2);
  const ringMesh = new T.Mesh(archGeo, M.castConcLight);
  ringMesh.position.set(hx, FORUM_Y + 4.42, fz(63.4));
  gForum.add(ringMesh);
  addBox(gForum, 11.2, 0.54, 2.5, hx - 13.8, FORUM_Y + 4.66, fz(64.2), M.castConcLight);
  addBox(gForum, 11.2, 0.54, 2.5, hx + 13.8, FORUM_Y + 4.66, fz(64.2), M.castConcLight);

  // Sui Loong Pao White Stepped Terraced Concrete Planters (lawn +0.05 m proud of stucco -> zero flicker!)
  addBox(gForum, 11.4, 0.72, 4.6, fx(-157.5), FORUM_Y + 0.36, fz(74.4), M.stuccoWhite);
  addBox(gForum, 10.6, 0.16, 3.8, fx(-157.5), FORUM_Y + 0.70, fz(74.4), M.campusLawn);
  addBox(gForum, 7.6, 1.38, 3.2, fx(-155.5), FORUM_Y + 0.69, fz(71.8), M.stuccoWhite);
  addBox(gForum, 6.8, 0.16, 2.5, fx(-155.5), FORUM_Y + 1.36, fz(71.8), M.campusLawn);

  // -------------------------------------------------------------------------
  // 5. PAVILION OF HARMONY (合一亭 / 天人合一池) — Findings #1, #2, #3!
  //    Deep black-slate mirror pool, INWARD-SLOPED dark-slate infinity weir wall,
  //    lower cliffside stone walkway, LOW SLIM banyan tree pit rim, & FLUSH curved terracotta path!
  // -------------------------------------------------------------------------
  const plinthH = onMap ? Math.max(0.2, HARM_Y - 0.35) : 11.0;
  addBox(gHarmLocal, 21.6, plinthH, 13.0, -0.8, -plinthH / 2 - 0.35, 2.2, M.castConcDark);

  // Continuous natural dark-grey split-face bluestone/slate viewing terrace (ZERO orange-red brick wedge cutting tree pit! #1, #3!)
  const deckPts = [
    [-10.8, -3.5], [9.2, -3.5], [8.8, 1.8], [5.8, 5.4],
    [0.4, 7.2], [-6.2, 6.2], [-10.8, 4.4],
  ];
  addPoly(gHarmLocal, deckPts, -0.55, 0.55, M.harmonySlate);

  // Foreground raised cleft-slate step landing on the SW approach deck (clean natural grey slate matching 20.jpg — ZERO stray black bar in 01.jpg! #3!)
  const stepLandingPts = [
    [-10.8, 1.8], [-3.8, 2.45], [-2.2, 5.2], [-6.2, 6.2], [-10.8, 4.4],
  ];
  addPoly(gHarmLocal, stepLandingPts, 0.0, 0.16, M.harmonySlate);

  // Compact circular tree pit (pitR = 1.62 m -> generous calm crescent infinity pool! #1!)
  const pitCX = 1.15, pitCZ = 2.05, pitR = 1.62;
  // Curved weathered terracotta-red brick garden path hugging the south-east rear arc of the banyan tree pit (18.jpg left; clear of 01/09.jpg slate! y=0.042 -> ZERO flicker! #3!)
  const brickPathShape = new T.Shape();
  brickPathShape.absarc(pitCX, -pitCZ, 3.55, Math.PI * 1.32, Math.PI * 1.96, false);
  brickPathShape.absarc(pitCX, -pitCZ, pitR + 0.16, Math.PI * 1.96, Math.PI * 1.32, true);
  brickPathShape.closePath();
  const rearWalkGeo = new T.ShapeGeometry(brickPathShape, 28);
  rearWalkGeo.rotateX(-Math.PI / 2);
  const rearWalk = new T.Mesh(rearWalkGeo, M.harmonyBrick);
  rearWalk.position.set(0, 0.042, 0);
  gHarmLocal.add(rearWalk);
  // Brushed stainless safety rail hugging rear terrace edge
  addBox(gHarmLocal, 5.4, 0.042, 0.042, 3.6, 1.00, 5.95, M.stainless);
  for (let i = 0; i < 4; i++) addBox(gHarmLocal, 0.038, 0.94, 0.038, 1.1 + i * 1.65, 0.52, 5.95, M.stainless);

  // INWARD-SLOPED DARK-SLATE INFINITY OVERFLOW WEIR WALL + LOWER CLIFF WALKWAY (13.jpg & 18.jpg — Finding #1!)
  // Profile in XY extruded along +Z then rotateY(+PI/2) -> x' = z_ext in [0..17.6], z' = -x_prof in [-3.92..-3.28] (NORTH cliff edge!)
  const weirProf = new T.Shape();
  weirProf.moveTo(3.42, -0.68);
  weirProf.lineTo(3.92, -0.68);
  weirProf.lineTo(3.48, 0.015);
  weirProf.lineTo(3.40, 0.015);
  weirProf.closePath();
  const weirGeo = new T.ExtrudeGeometry(weirProf, { depth: 17.6, bevelEnabled: false });
  weirGeo.rotateY(Math.PI / 2);
  const weirMesh = new T.Mesh(weirGeo, M.harmonySlateDark);
  weirMesh.position.set(-8.2, 0, 0);
  gHarmLocal.add(weirMesh);
  // Crisp narrow sloped stone lip coping along top edge of infinity weir (clears pool water at z=-3.38 -> ZERO flicker!)
  addBox(gHarmLocal, 17.6, 0.036, 0.16, 0.6, 0.046, -3.48, M.harmonySlate);
  // Lower cliffside slate pedestrian walkway (0.68 m below pool rim — 13.jpg & 18.jpg foreground!)
  addBox(gHarmLocal, 19.4, 0.42, 1.38, 0.4, -0.89, -4.56, M.harmonySlate);
  addBox(gHarmLocal, 19.4, 0.14, 0.22, 0.4, -0.62, -5.20, M.harmonySlateDark);

  // Crescent Deep Black-Slate Mirror Infinity Pool with Semicircular Banyan Tree Pit
  const poolShape = new T.Shape();
  poolShape.moveTo(-6.8, 3.38);
  poolShape.lineTo(8.5, 3.38);
  poolShape.quadraticCurveTo(8.3, -1.6, pitCX + pitR, -pitCZ);
  poolShape.absarc(pitCX, -pitCZ, pitR, 0, Math.PI, false);
  poolShape.quadraticCurveTo(-5.8, -2.4, -6.8, 3.38);

  const floorGeo = new T.ShapeGeometry(poolShape, 36);
  floorGeo.rotateX(-Math.PI / 2);
  const floorMesh = new T.Mesh(floorGeo, M.harmonySlateDark);
  floorMesh.position.y = -0.10;
  gHarmLocal.add(floorMesh);

  const waterGeo = new T.ShapeGeometry(poolShape, 36);
  waterGeo.rotateX(-Math.PI / 2);
  if (!onMap && typeof window.taiOReflectiveWater === "function") {
    // REAL LIVE PLANAR MIRROR via shared window.taiOReflectiveWater (01.jpg, 09.jpg, 18.jpg, 20.jpg! #36!)
    // Ultra-calm glass-still infinity mirror cleanly reflecting sky, ancient banyan canopy/roots, pavilion & ridge!
    waterGeo.rotateY(HARM_ROT);
    const harmonyMirror = window.taiOReflectiveWater(T, gHarmony, HARM_Y + 0.038, 0, 0, {
      surfaceGeometry: waterGeo,
      center: [HARM_X, HARM_Z],
      shoreline: false,
      reflectionStrength: 2.15,
      rippleStrength: 0.018,
      bodyTint: "#0b0e12",
      resolution: [1024, 680],
    });
    harmonyMirror.surface.name = "cuhk_harmony_water_surface";
    harmonyMirror.surface.material.uniforms.skyColor.value.set("#526675");
    ctx.harmonyMirror = harmonyMirror;
  } else {
    const waterMesh = new T.Mesh(waterGeo, M.harmonyWater);
    waterMesh.name = "cuhk_harmony_water_surface";
    waterMesh.position.y = 0.038;
    gHarmLocal.add(waterMesh);
  }

  // LOW, SLIM semicircular dark-slate tree pit coping rim (only 0.14 m above water, 0.15 m thick — #1!)
  const copingShape = new T.Shape();
  copingShape.absarc(0, 0, pitR + 0.15, -0.18, Math.PI + 0.18, false);
  copingShape.absarc(0, 0, pitR, Math.PI + 0.18, -0.18, true);
  copingShape.closePath();
  const copingGeo = new T.ExtrudeGeometry(copingShape, { depth: 0.22, bevelEnabled: false, curveSegments: 28 });
  copingGeo.rotateX(-Math.PI / 2);
  const ringCoping = new T.Mesh(copingGeo, M.harmonySlateDark);
  ringCoping.position.set(pitCX, -0.06, pitCZ);
  gHarmLocal.add(ringCoping);

  // Natural dark mossy root-bed soil gently mounded inside the compact tree pit (zero oversized flat brown disc!)
  const pitSoil = new T.Mesh(new T.CylinderGeometry(pitR - 0.14, pitR - 0.02, 0.18, 24), M.matDarkEarth);
  pitSoil.position.set(pitCX, 0.00, pitCZ);
  gHarmLocal.add(pitSoil);

  // Continuous low dark-slate seating wall/bench along rear of Pavilion of Harmony (18.jpg & 20.jpg!)
  addBox(gHarmLocal, 0.72, 0.44, 11.2, -8.55, 0.22, 0.4, M.harmonySlateDark);
  addBox(gHarmLocal, 0.78, 0.05, 11.3, -8.55, 0.46, 0.4, M.harmonySlate);
  // Carved dark-slate monument stele at SW corner (blank authentic stone massing — zero unverified text!)
  addBox(gHarmLocal, 2.25, 1.48, 0.44, -7.6, 0.74, 5.8, M.harmonySlateDark, -0.35);
  addBox(gHarmLocal, 2.34, 0.08, 0.52, -7.6, 1.50, 5.8, M.harmonySlate, -0.35);
};
