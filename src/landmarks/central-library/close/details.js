(() => {
  const PI = Math.PI;

  // Close exterior & viewer sculptural/architectural detail builder for Hong Kong Central Library.
  // Mounts all 8 Blender 5.2.6 LTS meshes cleanly on BOTH mapExterior and viewer, plus:
  //   - Accurate golden world-continent globe, frothy white spray plumes & low carved beige marble drum
  //   - Flush level G/F Exhibition Gallery entrance, parallel linear soffit louver grille & warm lit interior halls
  //   - Sunken S-wave waterfall & layered dark natural rockery pools
  //   - Open SW curved canopy Exhibition Gallery entrance, concave curved glazed hall & transparent SW lift tower
  //   - NE T-shaped Tree-of-Knowledge pier, white corrugated bridge soffit, twin covered escalators, wall-mounted address plaque & smooth white elliptical canopy
  //   - Recessed flat chamfered corner glass slots, corner relief plaques, smooth column reveal bands, pierced bronze V-sconces & twin SW signpost blades
  window.buildCentralLibraryClose = ctx => {
    const {
      T, hk, detail, building, entrance, roof, nightGroup,
      CX, CZ, Y_PODIUM, Y_LOGGIA, Y_UPPER_GLASS, Y_ARCH_SPRING, Y_TEMPLE, Y_WING_TOP, Y_MAIN_TOP, Y_ROOF_DECK,
      mats
    } = ctx;

    const unitBox = new T.BoxGeometry(1, 1, 1);
    const cylLow = new T.CylinderGeometry(1, 1, 1, 10);
    const cylSmooth = new T.CylinderGeometry(1, 1, 1, 28);
    const batches = new Map();
    const dummy = new T.Object3D();

    function addInst(key, geo, mat, parent, x, y, z, sx = 1, sy = 1, sz = 1, rx = 0, ry = 0, rz = 0) {
      let b = batches.get(key);
      if (!b) {
        b = { geo, mat, parent, list: [] };
        batches.set(key, b);
      }
      b.list.push([x, y, z, sx, sy, sz, rx, ry, rz]);
    }
    function flush() {
      for (const b of batches.values()) {
        if (!b.list.length) continue;
        const inst = new T.InstancedMesh(b.geo, b.mat, b.list.length);
        for (let i = 0; i < b.list.length; i++) {
          const [x, y, z, sx, sy, sz, rx, ry, rz] = b.list[i];
          dummy.position.set(x, y, z);
          dummy.rotation.set(rx, ry, rz);
          dummy.scale.set(sx, sy, sz);
          dummy.updateMatrix();
          inst.setMatrixAt(i, dummy.matrix);
        }
        inst.instanceMatrix.needsUpdate = true;
        b.parent.add(inst);
      }
      batches.clear();
    }

    // -------------------------------------------------------------------------
    // 1. ALL EIGHT BLENDER SCULPTURAL FACTORIES (mapExterior & viewer)
    // -------------------------------------------------------------------------
    // (1) clTemplePediment x 2 (Front +Z & Rear -Z) + dark recessed lunette backdrop disc for crisp pediment relief (01.jpg, 17.jpg!)
    const pedGeo = window.clTemplePediment(T);
    const lunBackGeo = new T.CylinderGeometry(0.92, 0.92, 0.08, 16, 1, false, 0, PI);
    for (const fz of [1, -1]) {
      const pm = new T.Mesh(pedGeo, mats.stoneTrim);
      pm.position.set(CX, Y_TEMPLE, fz > 0 ? 22.20 : -25.40);
      if (fz < 0) pm.rotation.y = PI;
      building.add(pm);
      const lb = new T.Mesh(lunBackGeo, mats.glassDark);
      lb.rotation.z = PI / 2;
      lb.rotation.y = fz > 0 ? -PI / 2 : PI / 2;
      lb.position.set(CX, Y_TEMPLE + 9.02, fz > 0 ? 23.46 : -26.66);
      building.add(lb);
    }

    // (2) clGatewayArch x 2 (Front +Z & Rear -Z with prominent stepped fluted keystone!)
    const archGeo = window.clGatewayArch(T);
    for (const fz of [1, -1]) {
      const am = new T.Mesh(archGeo, mats.stoneTrim);
      am.position.set(CX, Y_ARCH_SPRING, fz > 0 ? 22.20 : -25.40);
      if (fz < 0) am.rotation.y = PI;
      building.add(am);
    }

    // (3) clEmblemBlock x 14 — seated 100% FLUSH against overhanging 7/F soffit (y = Y_UPPER_GLASS - 3.63 = 28.82 -> top 32.47, ZERO gap!)
    const embGeo = window.clEmblemBlock(T);
    const embPos = [];
    const embY = Y_UPPER_GLASS - 3.63;
    for (const fz of [1, -1]) {
      const zCentral = fz > 0 ? 20.15 : -23.35;
      const ryC = fz > 0 ? 0 : PI;
      for (const dx of [-8.65, 0.0, 8.65]) {
        embPos.push([CX + dx, embY, zCentral, ryC]);
      }
      for (const sx of [-1, 1]) {
        embPos.push([CX + sx * 27.30, embY, CZ + fz * 19.95, ryC]);
        embPos.push([CX + sx * 30.85, embY, CZ + fz * 16.40, sx > 0 ? PI / 2 : -PI / 2]);
      }
    }
    const embInst = new T.InstancedMesh(embGeo, mats.stoneTrim, embPos.length);
    for (let i = 0; i < embPos.length; i++) {
      const [x, y, z, ry] = embPos[i];
      dummy.position.set(x, y, z);
      dummy.rotation.set(0, ry, 0);
      dummy.scale.set(1, 1, 1);
      dummy.updateMatrix();
      embInst.setMatrixAt(i, dummy.matrix);
    }
    embInst.instanceMatrix.needsUpdate = true;
    building.add(embInst);

    // (4) clWindowFrame (All 4 elevations — 10 full storeys with proud classical stone surrounds & recessed dark glass!)
    //   Front (+Z): 4 rows below 5/F (10.2, 14.1, 18.0, 21.9), 2 rows flanking 5/F-6/F (26.1, 30.2), 7/F (34.7), 8/F-9/F arch (40.3 -> 4/side!), 10/F-11/F (44.6, 48.8 -> 3/side!)
    //   Rear  (-Z): same + 2 ROWS x 6 CENTRAL CLASSICAL FRAMED WINDOWS below 5/F (r=2,3: y=18.0, 21.9, dx=-10.25..+10.25, verified in 17.jpg!)
    //   East  (-X): 10 consistent storeys of tightly paired double small square windows flanking central louver shaft (dz=-8.2,-5.9,+5.9,+8.2, 16.jpg!)
    //   West  (+X): 10 consistent storeys of paired small square windows flanking central louver shaft & projecting glass bay (04.jpg!)
    const winFrameGeo = window.clWindowFrame(T);
    const winPlacements = [];
    const winY = [10.2, 14.1, 18.0, 21.9, 26.1, 30.2, 34.7, 40.48, 44.6, 48.8];
    for (const fz of [1, -1]) {
      const zW = fz > 0 ? 22.22 : -25.42;
      const ry = fz > 0 ? 0 : PI;
      for (let r = 0; r < winY.length; r++) {
        const y = winY[r];
        const cols = r === 7
          ? [-19.55, -15.25, -10.95, -6.70, 6.70, 10.95, 15.25, 19.55]
          : r >= 8
          ? [-19.55, -15.25, -10.95, 10.95, 15.25, 19.55]
          : (fz < 0 && (r === 2 || r === 3))
          ? [-19.55, -15.25, -10.25, -6.15, -2.05, 2.05, 6.15, 10.25, 15.25, 19.55]
          : [-19.55, -15.25, 15.25, 19.55];
        for (const dx of cols) {
          winPlacements.push([CX + dx, y, zW, ry, 1.0]);
        }
      }
      const zAttic = CZ + fz * 22.22;
      for (const sx of [-1, 1]) {
        for (const dx of [25.25, 29.85]) {
          winPlacements.push([CX + sx * dx, 47.75, zAttic, ry, 0.92]);
        }
        // Paired tiny 10/F square windows positioned outside glass-wing perspective shadow so BOTH show clearly on 01.jpg & 17.jpg!
        for (const dx of [35.55, 37.15]) {
          winPlacements.push([CX + sx * dx, 46.25, CZ + fz * 13.86, ry, 0.46]);
        }
      }
    }
    const xEast = CX - 40.22;
    const xWest = CX + 40.22;
    // Evenly spaced 10-storey paired double small square windows on East & West elevations (ZERO 1-storey blank gap! 16.jpg, 04.jpg!)
    const sideWinY = [9.8, 13.7, 17.6, 21.5, 25.4, 29.3, 33.2, 37.1, 41.0, 44.9];
    for (let r = 0; r < sideWinY.length; r++) {
      const y = sideWinY[r];
      for (const dz of [-8.2, -5.9, 5.9, 8.2]) {
        winPlacements.push([xEast, y, CZ + dz, -PI / 2, 0.64]);
      }
      for (const dz of [-8.4, -6.0, -3.7, 9.6]) {
        winPlacements.push([xWest, y, CZ + dz, PI / 2, 0.64]);
      }
    }
    for (const sx of [-1, 1]) {
      const xWingSide = CX + sx * 33.02;
      const ry = sx > 0 ? PI / 2 : -PI / 2;
      for (const sz of [-1, 1]) {
        winPlacements.push([xWingSide, 47.75, CZ + sz * 18.0, ry, 0.92]);
      }
    }
    const wfInst = new T.InstancedMesh(winFrameGeo, mats.stoneTrim, winPlacements.length);
    for (let i = 0; i < winPlacements.length; i++) {
      const [x, y, z, ry, sc] = winPlacements[i];
      dummy.position.set(x, y, z);
      dummy.rotation.set(0, ry, 0);
      dummy.scale.set(sc, sc, sc);
      dummy.updateMatrix();
      wfInst.setMatrixAt(i, dummy.matrix);
      // Recessed glass pane set cleanly behind stone jamb front face so every frame casts crisp 3D shadow
      const offZ = ry === 0 ? -0.04 : (Math.abs(ry - PI) < 0.1 ? 0.04 : 0);
      const offX = Math.abs(ry - PI / 2) < 0.1 ? -0.04 : (Math.abs(ry + PI / 2) < 0.1 ? 0.04 : 0);
      addInst("win_pane", unitBox, mats.glassWin, building, x + offX, y, z + offZ, 1.98 * sc, 1.98 * sc, 0.10, 0, ry, 0);
    }
    wfInst.instanceMatrix.needsUpdate = true;
    building.add(wfInst);

    // (5) clGlobeFountain x 1 — Wide low granite rim, low warm-beige carved drum (NO brown lid!), accurate world globe, dark reflective pool & frothy spray plumes!
    const ftnX = CX, ftnY = Y_PODIUM + 0.04, ftnZ = 28.20;
    const ftnMesh = new T.Mesh(window.clGlobeFountain(T), mats.fountainGranite);
    ftnMesh.position.set(ftnX, ftnY, ftnZ);
    entrance.add(ftnMesh);

    // Low warm-beige travertine marble drum rising cleanly out of dark pool water (ZERO brown stone collar or cap! 06.jpg, 07.jpg!)
    const drumTex = hk.canvas(2048, 256, (c, w, h) => {
      c.fillStyle = "#e8e0cf";
      c.fillRect(0, 0, w, h);
      // Subtle natural travertine veining & slight damp water-line patina near pool surface
      c.strokeStyle = "rgba(164,148,124,0.26)";
      c.lineWidth = 2;
      for (let i = 0; i < 42; i++) {
        c.beginPath();
        c.moveTo(i * 50, 0);
        c.bezierCurveTo(i * 50 + 20, 80, i * 50 - 18, 170, i * 50 + 12, h);
        c.stroke();
      }
      const gr = c.createLinearGradient(0, 0, 0, h);
      gr.addColorStop(0, "rgba(140,126,104,0.16)");
      gr.addColorStop(0.14, "rgba(140,126,104,0.02)");
      gr.addColorStop(0.68, "rgba(116,102,82,0.08)");
      gr.addColorStop(1, "rgba(62,52,40,0.48)");
      c.fillStyle = gr;
      c.fillRect(0, 0, w, h);
      // Carved incise shadow + warm stone bevel for classical Roman serif & flowing calligraphy (06.jpg, 07.jpg!)
      c.textAlign = "center";
      c.textBaseline = "middle";
      const drawCarved = (text, font, x, y) => {
        c.font = font;
        c.fillStyle = "rgba(255,250,242,0.74)";
        c.fillText(text, x + 2, y + 2);
        c.fillStyle = "#4c3e2e";
        c.fillText(text, x, y);
        c.fillStyle = "rgba(26,20,14,0.62)";
        c.fillText(text, x - 1, y - 1);
      };
      drawCarved("THE WORLD IS MY BOOK", "500 50px 'Times New Roman', Georgia, serif", w * 0.25, h * 0.34);
      drawCarved("天行健  君子以自強不息", "italic 600 56px 'Kaiti TC', 'STKaiti', 'AR PL UKai HK', 'AR PL UKai TW', 'Noto Serif CJK TC', serif", w * 0.75, h * 0.34);
    });
    const drumMesh = new T.Mesh(new T.CylinderGeometry(1.38, 1.40, 1.20, 40), new T.MeshStandardMaterial({ map: drumTex, roughness: 0.48, metalness: 0.04 }));
    drumMesh.position.set(ftnX, ftnY + 1.39, ftnZ);
    drumMesh.rotation.y = -PI / 2;
    entrance.add(drumMesh);

    // Accurate Smooth Golden World Continents etched on glossy obsidian black granite sphere (equirectangular lon/lat — 06.jpg, 07.jpg!)
    const globeTex = hk.canvas(1024, 512, (c, w, h) => {
      c.fillStyle = "#0e1215";
      c.fillRect(0, 0, w, h);
      for (let i = 0; i < 420; i++) {
        c.fillStyle = i % 2 ? "rgba(38,42,46,0.16)" : "rgba(6,8,10,0.20)";
        c.fillRect((i * 173) % w, (i * 97) % h, 3, 3);
      }
      const ll = (lon, lat) => [(lon + 180) / 360 * w, (90 - lat) / 180 * h];
      // Chaikin-smoothed coastline renderer so continents read organically with ZERO jagged polygon spikes!
      const land = pts => {
        let p = pts.map(([lon, lat]) => ll(lon, lat));
        for (let pass = 0; pass < 2; pass++) {
          const next = [];
          for (let i = 0; i < p.length; i++) {
            const a = p[i], b = p[(i + 1) % p.length];
            next.push([a[0] * 0.75 + b[0] * 0.25, a[1] * 0.75 + b[1] * 0.25]);
            next.push([a[0] * 0.25 + b[0] * 0.75, a[1] * 0.25 + b[1] * 0.75]);
          }
          p = next;
        }
        c.beginPath();
        p.forEach(([x, y], idx) => idx ? c.lineTo(x, y) : c.moveTo(x, y));
        c.closePath();
        c.fill();
        c.stroke();
      };
      const landGrad = c.createLinearGradient(0, 0, 0, h);
      landGrad.addColorStop(0, "#d4a154");
      landGrad.addColorStop(0.5, "#c58f44");
      landGrad.addColorStop(1, "#a87634");
      c.fillStyle = landGrad;
      c.strokeStyle = "#e3b56c";
      c.lineWidth = 1.1;
      // North & Central America
      land([[-165,64],[-156,71],[-138,69],[-118,68],[-96,64],[-84,62],[-78,52],[-66,58],[-56,50],[-65,44],[-71,41],[-76,35],[-81,25],[-83,30],[-90,29],[-97,26],[-97,19],[-88,21],[-84,11],[-78,8],[-83,9],[-92,15],[-104,19],[-110,24],[-115,32],[-122,37],[-124,48],[-135,58],[-148,60],[-160,57]]);
      // Greenland & Iceland
      land([[-50,60],[-42,60],[-24,69],[-20,78],[-42,82],[-64,77],[-55,68]]);
      land([[-24,64],[-14,64],[-15,66],[-23,66]]);
      // South America
      land([[-79,9],[-74,11],[-64,10],[-51,1],[-42,-3],[-35,-6],[-38,-14],[-41,-22],[-49,-28],[-55,-35],[-64,-42],[-67,-54],[-73,-52],[-73,-40],[-71,-28],[-71,-18],[-78,-10],[-81,-4],[-79,3]]);
      // Africa
      land([[-17,15],[-15,24],[-10,31],[-6,36],[4,37],[11,37],[16,32],[25,31],[33,31],[38,21],[43,12],[51,11],[46,4],[41,-3],[40,-14],[35,-24],[28,-33],[19,-35],[15,-27],[12,-14],[9,-1],[8,4],[1,6],[-8,5],[-14,10]]);
      // Madagascar
      land([[44,-25],[47,-25],[50,-13],[47,-15]]);
      // Eurasia (Europe, Scandinavia, Russia, Arabia, India, China, Korea, SE Asia)
      land([[-9,37],[-9,43],[-2,43],[-4,48],[2,51],[8,54],[9,58],[5,61],[12,67],[22,70],[34,69],[48,67],[66,70],[86,73],[108,75],[136,72],[168,66],[162,57],[144,54],[138,48],[135,43],[129,35],[126,38],[122,39],[119,35],[122,31],[119,25],[114,22],[108,16],[109,12],[104,10],[103,2],[100,8],[98,16],[92,22],[87,21],[81,13],[78,8],[73,16],[70,23],[64,25],[56,26],[59,22],[52,16],[44,13],[39,22],[35,29],[36,36],[28,37],[24,38],[20,40],[14,44],[16,39],[11,44],[4,43],[0,39],[-5,36]]);
      // UK & Ireland
      land([[-6,50],[2,51],[0,58],[-6,57]]);
      land([[-10,52],[-6,52],[-6,55],[-10,54]]);
      // Sri Lanka, Japan, Taiwan, Philippines, Sumatra, Java, Borneo, New Guinea
      land([[80,9],[82,7],[80,6],[79,8]]);
      land([[130,32],[135,34],[140,36],[144,43],[140,42],[136,37],[131,34]]);
      land([[120,22],[122,25],[121,25],[120,23]]);
      land([[120,18],[125,13],[126,7],[122,9],[120,14]]);
      land([[96,5],[104,-5],[102,-6],[95,3]]);
      land([[105,-6],[115,-8],[114,-9],[105,-7]]);
      land([[109,1],[118,5],[117,-3],[111,-3]]);
      land([[132,-2],[144,-5],[150,-10],[142,-8],[134,-5]]);
      // Australia & New Zealand
      land([[114,-22],[122,-17],[131,-12],[136,-12],[142,-11],[145,-17],[150,-23],[153,-28],[150,-37],[142,-38],[135,-34],[125,-33],[115,-34],[113,-27]]);
      land([[167,-46],[172,-43],[178,-37],[174,-36],[170,-42]]);
      // Subtle engraved latitude/longitude hairlines
      c.strokeStyle = "rgba(218,176,110,0.16)";
      c.lineWidth = 0.9;
      for (let i = 1; i < 6; i++) { c.beginPath(); c.moveTo(0, h * i / 6); c.lineTo(w, h * i / 6); c.stroke(); }
      for (let i = 0; i < 12; i++) { c.beginPath(); c.moveTo(w * i / 12, 0); c.lineTo(w * i / 12, h); c.stroke(); }
    });
    const globeMesh = new T.Mesh(new T.SphereGeometry(1.08, 40, 28), new T.MeshStandardMaterial({ map: globeTex, roughness: 0.14, metalness: 0.24 }));
    globeMesh.position.set(ftnX, ftnY + 2.98, ftnZ);
    globeMesh.rotation.y = 1.45; // Shows Asia/SE Asia/Australia/West Pacific on front (06.jpg) & Africa/Europe/Middle East on back (07.jpg)
    entrance.add(globeMesh);

    // Dark glossy reflective fountain pool water (R = 3.28 m, f6.jpg & f10.jpg!)
    const poolWater = new T.Mesh(new T.CylinderGeometry(3.28, 3.28, 0.08, 42), mats.waterMat);
    poolWater.position.set(ftnX, ftnY + 0.80, ftnZ);
    entrance.add(poolWater);

    // Frothy organic bubbling white water spray plume texture (REPLACES rigid plastic cone spikes! f4.jpg, f6.jpg, f10.jpg!)
    const sprayTex = hk.canvas(256, 256, (c, w, h) => {
      c.clearRect(0, 0, w, h);
      const r = hk.rng(202509);
      // Boiling frothy vertical water plume core + flying white droplets + splash mist at base
      for (let k = 0; k < 260; k++) {
        const t = Math.pow(r(), 0.78); // denser near base & mid-column
        const y = h * (0.94 - t * 0.86);
        const spread = (1.0 - t * 0.55) * w * 0.24 + (t > 0.72 ? (t - 0.72) * w * 0.22 : 0);
        const x = w * 0.5 + (r() - 0.5) * 2 * spread;
        const rad = (5 + r() * 14) * (1.15 - t * 0.55);
        const g = c.createRadialGradient(x, y, 0, x, y, rad);
        const a = 0.24 + 0.42 * (1 - t * 0.5);
        g.addColorStop(0, `rgba(252,254,255,${a.toFixed(2)})`);
        g.addColorStop(0.55, `rgba(225,240,248,${(a * 0.55).toFixed(2)})`);
        g.addColorStop(1, "rgba(210,232,242,0)");
        c.fillStyle = g;
        c.beginPath();
        c.arc(x, y, rad, 0, PI * 2);
        c.fill();
      }
      // Fine bright white water droplets spraying outward
      for (let k = 0; k < 140; k++) {
        const t = r();
        const y = h * (0.92 - t * 0.88);
        const x = w * 0.5 + (r() - 0.5) * w * (0.34 + 0.26 * (1 - t));
        c.fillStyle = `rgba(255,255,255,${(0.35 + r() * 0.55).toFixed(2)})`;
        c.beginPath();
        c.arc(x, y, 1.2 + r() * 2.4, 0, PI * 2);
        c.fill();
      }
    });
    const sprayMat = new T.MeshStandardMaterial({
      map: sprayTex, transparent: true, depthWrite: false, side: T.DoubleSide, roughness: 0.35, metalness: 0.02
    });
    const sprayPlaneGeo = new T.PlaneGeometry(0.92, 1.38);
    for (const [ringR, count, baseH] of [[2.25, 20, 1.25], [1.68, 12, 1.02]]) {
      for (let i = 0; i < count; i++) {
        const a = 2 * PI * i / count + (ringR < 2.0 ? 0.14 : 0.0);
        const hJ = baseH * (0.82 + ((i * 7) % 5) * 0.09);
        const jx = ftnX + Math.cos(a) * ringR, jz = ftnZ + Math.sin(a) * ringR;
        // Crossed dual billboard spray sheets per nozzle for rich 360-degree frothy volume!
        addInst("f_spray", sprayPlaneGeo, sprayMat, entrance, jx, ftnY + 0.84 + hJ * 0.45, jz, 0.88, hJ / 1.38, 1, 0, a, 0);
        addInst("f_spray", sprayPlaneGeo, sprayMat, entrance, jx, ftnY + 0.84 + hJ * 0.45, jz, 0.88, hJ / 1.38, 1, 0, a + PI / 2, 0);
      }
    }
    // Frothy bubbly white splash ring on dark pool surface around nozzle rings
    const foamRingTex = hk.canvas(256, 256, (c, w, h) => {
      c.clearRect(0, 0, w, h);
      const r = hk.rng(707);
      for (let k = 0; k < 340; k++) {
        const a = r() * PI * 2;
        const rr = (r() < 0.62 ? 0.68 : 0.50) + (r() - 0.5) * 0.14;
        const x = w / 2 + Math.cos(a) * rr * w * 0.48;
        const y = h / 2 + Math.sin(a) * rr * h * 0.48;
        const rad = 4 + r() * 11;
        const g = c.createRadialGradient(x, y, 0, x, y, rad);
        g.addColorStop(0, "rgba(248,252,255,0.68)");
        g.addColorStop(1, "rgba(220,238,245,0)");
        c.fillStyle = g;
        c.beginPath(); c.arc(x, y, rad, 0, PI * 2); c.fill();
      }
    });
    const foamRingMesh = new T.Mesh(
      new T.PlaneGeometry(6.35, 6.35).rotateX(-PI / 2),
      new T.MeshStandardMaterial({ map: foamRingTex, transparent: true, depthWrite: false, roughness: 0.45 })
    );
    foamRingMesh.position.set(ftnX, ftnY + 0.85, ftnZ);
    entrance.add(foamRingMesh);

    // (6) clEntranceSignage x 1 (Exact 3D beveled running-script bronze calligraphy "香港中央圖書館" + slim Roman serif + ZERO stray dots!)
    const signMesh = new T.Mesh(window.clEntranceSignage(T), mats.bronze);
    signMesh.position.set(CX, Y_PODIUM + 4.18, 25.00);
    entrance.add(signMesh);

    // (7) clSproutSculpture x 1 (Sleek S-curved forked "《萌芽》" by Lai Chi-man on SW circular rotunda balcony)
    const sproutMesh = new T.Mesh(window.clSproutSculpture(T), mats.sproutMat);
    sproutMesh.position.set(27.0, Y_PODIUM + 0.12, 39.8);
    sproutMesh.rotation.y = 0.45;
    entrance.add(sproutMesh);

    // (8) clReadingChildren x 1 (Dark-bronze back-to-back boy & girl reading books on SW black granite plinth — 14.jpg, 13.jpg!)
    if (typeof window.clReadingChildren === "function") {
      const kidsMesh = new T.Mesh(window.clReadingChildren(T), mats.bronze);
      kidsMesh.position.set(38.6, 0.58, 44.35);
      kidsMesh.rotation.y = 0.25;
      entrance.add(kidsMesh);
    }

    // -------------------------------------------------------------------------
    // 2. CURTAIN-WALL MULLION GRIDS, BOTTOM FLASHING, CORNER CHAMFER SLOTS & CARVED PLAQUES
    // -------------------------------------------------------------------------
    for (let dx = -12.0; dx <= 12.01; dx += 1.50) {
      addInst("mull", unitBox, mats.mullion, building, CX + dx, (Y_LOGGIA + 9.0) / 2, 21.78, 0.08, Y_LOGGIA - 9.0, 0.14);
    }
    // 3 clear horizontal curtain-wall spandrel bands between top of entrance canopy (13.1) and 5/F terrace (24.0) (11.jpg!)
    for (const my of [12.8, 16.5, 20.2, 23.7]) {
      addInst("mull", unitBox, mats.mullion, building, CX, my, 21.80, 25.2, my < 23.5 ? 0.54 : 0.22, 0.18);
    }
    for (const fy of [16.5, 20.2]) {
      addInst("int_slab", unitBox, mats.interiorWall, building, CX, fy, 19.4, 24.6, 0.42, 3.2);
    }

    // Rear (-Z) 1/F-2/F open recessed glazed colonnade mullions (proud of -22.70 outer glass face -> zero flicker! 17.jpg)
    for (let dx = -12.0; dx <= 12.01; dx += 1.60) {
      addInst("mull", unitBox, mats.mullion, building, CX + dx, Y_PODIUM + 5.35, -22.68, 0.08, 10.6, 0.12);
    }
    addInst("mull", unitBox, mats.mullion, building, CX, Y_PODIUM + 2.65, -22.68, 25.0, 0.10, 0.12);
    addInst("mull", unitBox, mats.mullion, building, CX, Y_PODIUM + 8.15, -22.68, 25.0, 0.12, 0.12);
    // Warm recessed ceiling downlights inside rear 1/F open colonnade
    for (let dx = -10.0; dx <= 10.01; dx += 4.0) {
      addInst("downlight", cylLow, mats.interiorGlow, building, CX + dx, Y_PODIUM + 5.08, -23.6, 0.22, 0.05, 0.22);
    }

    // Front & Rear Upper Arch Curtain Wall Mullions (7/F-9/F) & 5/F-6/F Banded Columns
    for (const fz of [1, -1]) {
      const zFace = fz > 0 ? 22.20 : -25.40;
      const zM = fz > 0 ? 21.30 : -24.50;
      for (let dx = -12.0; dx <= 12.01; dx += 1.50) {
        const hM = Math.abs(dx) < 3.68 ? 5.15 + Math.sqrt(Math.max(0, 3.68 * 3.68 - dx * dx)) : 5.15;
        addInst("mull", unitBox, mats.mullion, building, CX + dx, Y_UPPER_GLASS + hM / 2, zM, 0.08, hM, 0.14);
      }
      for (const my of [35.0, 37.6]) {
        addInst("mull", unitBox, mats.mullion, building, CX, my, zM, 25.2, 0.18, 0.16);
      }
      addInst("mull", unitBox, mats.mullion, building, CX, 39.7, zM, 6.0, 0.10, 0.14);
      const zP = fz > 0 ? 21.95 : -25.15;
      for (let dx = -7.2; dx <= 7.21; dx += 1.8) {
        addInst("mull", unitBox, mats.mullion, building, CX + dx, Y_TEMPLE + 4.0, zP, 0.09, 6.8, 0.14);
      }
      addInst("mull", unitBox, mats.mullion, building, CX, Y_TEMPLE + 4.0, zP, 16.0, 0.42, 0.16);

      for (const cs of [-1, 1]) {
        const colX = CX + cs * 4.55;
        const colZ = zFace - fz * 1.15;
        for (let ry = Y_LOGGIA + 1.0; ry < Y_UPPER_GLASS - 0.5; ry += 1.32) {
          addInst("col_band", cylSmooth, mats.stoneDark, building, colX, ry, colZ, 0.712, 0.055, 0.712);
        }
      }

      // 5/F Open Sky-Loggia Glass Balustrade (top 25.08 m — stays cleanly BELOW y=25.5 raycast #3!)
      const zEdge = fz > 0 ? 21.95 : -25.15;
      addInst("glass_rail", unitBox, mats.clearGlass, building, CX, Y_LOGGIA + 0.54, zEdge, 24.8, 1.02, 0.06);
      addInst("rail_cap", unitBox, mats.stainless, building, CX, Y_LOGGIA + 1.07, zEdge, 24.8, 0.06, 0.09);
      for (const dx of [-9.0, -5.5, -2.0, 2.0, 5.5, 9.0]) {
        addInst("downlight", cylLow, mats.interiorGlow, building, CX + dx, Y_UPPER_GLASS - 0.12, zEdge - fz * 2.8, 0.28, 0.06, 0.28);
      }
    }

    // Four Wraparound Corner Glass Wings Mullions, Bottom Base Trim, Corner Chamfer Glass Slot Framing & 10 Carved Square Plaques!
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const zFace = CZ + sz * 22.25;
        const xFace = CX + sx * 33.05;
        for (let k = 0; k <= 7; k++) {
          const mx = CX + sx * (22.3 + k * 1.50);
          addInst("mull", unitBox, mats.mullion, building, mx, (Y_LOGGIA + Y_PODIUM) / 2, zFace, 0.08, Y_LOGGIA - Y_PODIUM, 0.12);
          addInst("mull", unitBox, mats.mullion, building, mx, 38.48, zFace, 0.08, 12.05, 0.12);
        }
        for (let k = 0; k <= 5; k++) {
          const mz = CZ + sz * (14.2 + k * 1.55);
          addInst("mull", unitBox, mats.mullion, building, xFace, (Y_LOGGIA + Y_PODIUM) / 2, mz, 0.12, Y_LOGGIA - Y_PODIUM, 0.08);
          addInst("mull", unitBox, mats.mullion, building, xFace, 38.48, mz, 0.12, 12.05, 0.08);
        }
        // Dark metallic base-shoe flashing trim where corner wing glazing meets 5/F terrace & 1/F deck (eye-near 189°!)
        addInst("mull", unitBox, mats.mullion, building, CX + sx * 27.5, Y_LOGGIA + 0.10, CZ + sz * 22.24, 11.15, 0.20, 0.14);
        addInst("mull", unitBox, mats.mullion, building, CX + sx * 33.04, Y_LOGGIA + 0.10, CZ + sz * 18.0, 0.14, 0.20, 8.55);
        addInst("glass_rail", unitBox, mats.clearGlass, building, CX + sx * 27.5, Y_LOGGIA + 0.54, CZ + sz * 21.95, 10.6, 1.02, 0.06);
        addInst("glass_rail", unitBox, mats.clearGlass, building, CX + sx * 32.75, Y_LOGGIA + 0.54, CZ + sz * 18.0, 0.06, 1.02, 8.0);
        const cColX = CX + sx * 31.60, cColZ = CZ + sz * 20.80;
        for (let ry = Y_LOGGIA + 1.0; ry < Y_UPPER_GLASS - 0.5; ry += 1.32) {
          addInst("col_band", cylSmooth, mats.stoneDark, building, cColX, ry, cColZ, 0.712, 0.055, 0.712);
        }
        // Crisp dark aluminum framing around each recessed flat 45-deg chamfered corner glass slot (NO protruding cyan cylinder!)
        const slotAng = sx * sz > 0 ? -PI / 4 : PI / 4;
        const sCx = CX + sx * 35.80, sCz = CZ + sz * 13.40;
        const tx = Math.cos(slotAng), tz = -Math.sin(slotAng);
        for (const off of [-1.20, 0.0, 1.20]) {
          addInst("mull", unitBox, mats.mullion, building, sCx + tx * off, 25.0, sCz + tz * off, 0.12, 39.9, 0.66, 0, slotAng, 0);
        }
        // 10 horizontal dark spandrel transoms on corner slot + 10 carved square stone decorative reliefs on outer corner pier (01.jpg, 04.jpg, 05.jpg, 16.jpg!)
        for (let fl = 0; fl < 10; fl++) {
          const py = winY[fl];
          addInst("mull", unitBox, mats.mullion, building, sCx, py - 1.95, sCz, 2.48, 0.36, 0.68, 0, slotAng, 0);
          // Carved square decorative relief plaque on BOTH front/rear face AND outer east/west face of corner pier!
          addInst("sm_plaque", unitBox, mats.stoneTrim, building, CX + sx * 37.25, py, CZ + sz * 13.34, 0.96, 0.96, 0.18);
          addInst("sm_plaque_in", unitBox, mats.stoneWarm, building, CX + sx * 37.25, py, CZ + sz * 13.44, 0.56, 0.56, 0.08);
          addInst("sm_plaque", unitBox, mats.stoneTrim, building, CX + sx * 38.44, py, CZ + sz * 12.15, 0.18, 0.96, 0.96);
          addInst("sm_plaque_in", unitBox, mats.stoneWarm, building, CX + sx * 38.54, py, CZ + sz * 12.15, 0.08, 0.56, 0.56);
        }
      }
      const xEnd = CX + sx * 40.22;
      for (const dz of [-11.35, -3.2, 3.2, 11.35]) {
        addInst("end_pil", unitBox, mats.stoneTrim, building, xEnd, 27.5, CZ + dz, 0.24, 44.6, 0.42);
      }
    }
    // West (+X) projecting vertical glazed bay mullions (aligned cleanly to sideWinY!)
    for (let fl = 0; fl < sideWinY.length; fl++) {
      addInst("mull", unitBox, mats.mullion, building, CX + 41.52, sideWinY[fl] - 1.95, CZ + 5.8, 0.14, 0.42, 3.28);
    }
    for (const dz of [-1.5, 0, 1.5]) {
      addInst("mull", unitBox, mats.mullion, building, CX + 41.52, 25.0, CZ + 5.8 + dz, 0.12, 37.4, 0.10);
    }

    // -------------------------------------------------------------------------
    // 3. ARTICULATED GROUND-FLOOR ENTRANCES, S-WAVE WATERFALLS, SW GALLERY, LIFTS & NE FOOTBRIDGE
    // -------------------------------------------------------------------------
    // A. Front (+Z) G/F Central Exhibition Gallery — 100% LEVEL FLUSH ENTRY (ZERO steps!) + PARALLEL LINEAR SOFFIT LOUVERS + LIT EXHIBITION LOBBY (09.jpg!)
    // Dense front-to-back parallel linear metal louver grille beneath semicircular balcony overhang (09.jpg!)
    for (let ix = -15; ix <= 15; ix++) {
      const dx = ix * 0.44;
      const maxSpan = Math.sqrt(Math.max(0, 7.12 * 7.12 - dx * dx));
      if (maxSpan > 0.4) {
        addInst("soff_louver", unitBox, mats.mullion, entrance, CX + dx, Y_PODIUM - 0.96, 34.4 + maxSpan * 0.48, 0.07, 0.14, maxSpan * 0.96);
      }
    }
    // Clear transparent G/F automatic glass sliding doors + flanking full-height glass sidelights past the round columns + central meeting stile (Raycast #6 = 9.99 m! 09.jpg!)
    addInst("gf_clear", unitBox, mats.clearGlass, entrance, CX, 1.72, 32.88, 17.6, 3.42, 0.06);
    addInst("gf_transom", unitBox, mats.bronze, entrance, CX, 2.55, 32.94, 7.4, 0.12, 0.14);
    for (const dx of [-6.8, -5.0, -2.4, -1.2, 0.0, 1.2, 2.4, 5.0, 6.8]) {
      addInst("gf_mull", unitBox, mats.bronze, entrance, CX + dx, 1.72, 32.94, dx === 0 ? 0.09 : 0.07, 3.42, 0.14);
    }
    for (const dx of [-0.6, 0.6]) {
      addInst("gf_bar", unitBox, mats.stainless, entrance, CX + dx, 1.08, 33.00, 0.72, 0.045, 0.06);
    }
    // Subtle silver frosted horizontal safety-band strips across G/F glass doors (09.jpg!)
    addInst("gf_band", unitBox, mats.stainless, entrance, CX, 1.18, 32.93, 7.0, 0.04, 0.03);
    addInst("gf_band", unitBox, mats.stainless, entrance, CX, 1.56, 32.93, 7.0, 0.04, 0.03);
    // Deep warm-lit G/F Exhibition Gallery interior (perspective rows of golden spotlights, recessed display bay wings, framed pedestals & shaded columns — 09.jpg!)
    for (const dx of [-5.8, -3.4, -1.1, 1.1, 3.4, 5.8]) {
      for (const dz of [23.6, 26.0, 28.4, 30.8]) {
        addInst("downlight", cylLow, mats.interiorGlow, entrance, CX + dx, Y_PODIUM - 0.80, dz, 0.20, 0.05, 0.20);
      }
    }
    for (const dx of [-5.0, 5.0]) {
      for (const dz of [28.6, 24.8]) {
        addInst("gf_int_col", cylSmooth, mats.interiorWall, entrance, CX + dx, 2.0, dz, 0.36, 4.0, 0.36);
      }
    }
    // Recessed crimson exhibition partition wings & warm gallery display bays inside G/F hall (adds true multi-plane museum depth! 09.jpg)
    for (const side of [-1, 1]) {
      addInst("gf_bay_wall", unitBox, mats.exhibitRed, entrance, CX + side * 6.4, 1.78, 26.6, 0.28, 3.45, 4.4);
      addInst("gf_bay_trim", unitBox, mats.bronze, entrance, CX + side * 6.4, 1.78, 28.82, 0.32, 3.45, 0.08);
      addInst("gf_plinth", unitBox, mats.interiorWall, entrance, CX + side * 2.75, 0.55, 27.2, 1.15, 1.08, 0.85);
      addInst("gf_vitrine", unitBox, mats.clearGlass, entrance, CX + side * 2.75, 1.52, 27.2, 1.05, 0.86, 0.76);
    }
    addInst("gf_back_bench", unitBox, mats.interiorWall, entrance, CX, 0.52, 24.2, 4.2, 1.02, 0.80);
    addInst("gf_back_cove", unitBox, mats.interiorGlow, entrance, CX, 3.42, 22.62, 11.4, 0.08, 0.10);
    // Flanking G/F glazed gallery mullions
    for (const side of [-1, 1]) {
      for (let k = 0; k <= 6; k++) {
        addInst("mull", unitBox, mats.mullion, entrance, CX + side * (12.2 + k * 3.15), (Y_PODIUM - 0.85) / 2, 32.72, 0.08, Y_PODIUM - 0.85, 0.12);
      }
      addInst("mull", unitBox, mats.mullion, entrance, CX + side * 21.6, 2.75, 32.72, 19.6, 0.09, 0.12);
    }

    // B. SUNKEN S-WAVE WATERFALL & SOLID DARK-GREY WET WEATHED GRANITE ROCKERY POOLS flanking G/F Central Entrance (10.jpg!)
    const wfTex = hk.canvas(256, 256, (c, w, h) => {
      c.clearRect(0, 0, w, h);
      const r = hk.rng(1010);
      // Soft wispy translucent waterfall streams with feathered left/right taper (ZERO opaque white paperboard edges! 10.jpg!)
      for (let i = 0; i < 64; i++) {
        const u = 0.08 + r() * 0.84;
        const edgeFade = Math.sin(u * PI);
        const x = u * w;
        const bw = 1.6 + r() * 5.2;
        const peak = (0.14 + r() * 0.34) * edgeFade;
        const g = c.createLinearGradient(0, 0, 0, h);
        g.addColorStop(0, `rgba(210,228,236,${(peak * 0.45).toFixed(2)})`);
        g.addColorStop(0.14, `rgba(232,244,248,${(peak * 1.10).toFixed(2)})`);
        g.addColorStop(0.55, `rgba(218,236,242,${(peak * 0.72).toFixed(2)})`);
        g.addColorStop(0.84, `rgba(236,246,250,${(peak * 1.15).toFixed(2)})`);
        g.addColorStop(1, "rgba(214,232,240,0)");
        c.fillStyle = g;
        c.fillRect(x - bw / 2, r() * 14, bw, h * (0.86 + r() * 0.12));
      }
      // Fine falling frothy spray droplets near cascade crest & splash foot
      for (let k = 0; k < 120; k++) {
        const u = 0.10 + r() * 0.80;
        const ef = Math.sin(u * PI);
        const y = (r() < 0.35 ? r() * 0.25 : 0.65 + r() * 0.32) * h;
        const rad = 1.4 + r() * 4.5;
        const g = c.createRadialGradient(u * w, y, 0, u * w, y, rad);
        g.addColorStop(0, `rgba(242,249,252,${(0.32 * ef).toFixed(2)})`);
        g.addColorStop(1, "rgba(214,234,242,0)");
        c.fillStyle = g;
        c.beginPath(); c.arc(u * w, y, rad, 0, PI * 2); c.fill();
      }
    });
    const wfSplashTex = hk.canvas(128, 128, (c, w, h) => {
      c.clearRect(0, 0, w, h);
      const r = hk.rng(1099);
      for (let k = 0; k < 85; k++) {
        const a = r() * PI * 2, rr = Math.pow(r(), 0.7) * 0.42;
        const x = w * (0.5 + Math.cos(a) * rr), y = h * (0.5 + Math.sin(a) * rr);
        const rad = 4 + r() * 11;
        const g = c.createRadialGradient(x, y, 0, x, y, rad);
        g.addColorStop(0, `rgba(224,240,245,${(0.24 * (1 - rr * 1.8)).toFixed(2)})`);
        g.addColorStop(1, "rgba(195,222,230,0)");
        c.fillStyle = g;
        c.beginPath(); c.arc(x, y, rad, 0, PI * 2); c.fill();
      }
    });
    const wfMat = new T.MeshStandardMaterial({
      map: wfTex, color: 0xd4e6ec, transparent: true, opacity: 0.78, depthWrite: false, side: T.DoubleSide, roughness: 0.26, metalness: 0.04
    });
    const wfSplashMat = new T.MeshStandardMaterial({
      map: wfSplashTex, color: 0xd0e4ea, transparent: true, opacity: 0.72, depthWrite: false, side: T.DoubleSide, roughness: 0.34
    });
    const wfPlaneGeo = new T.PlaneGeometry(1.0, 1.0);
    // Watertight position-deterministic stratified granite boulder geometries (NEVER per-index RNG — ZERO exploded shards! 10.jpg!)
    const makeRockGeo = (seed, sx, sy, sz) => {
      const geo = new T.IcosahedronGeometry(0.55, 2);
      const pos = geo.attributes.position;
      for (let i = 0; i < pos.count; i++) {
        const vx = pos.getX(i), vy = pos.getY(i), vz = pos.getZ(i);
        // Deterministic spatial noise based strictly on (vx, vy, vz) keeps every shared triangle corner 100% welded!
        const n1 = Math.sin(vx * 5.7 + seed * 1.3) * Math.cos(vz * 5.1 - seed * 0.9);
        const n2 = Math.sin((vx + vz) * 9.2 + vy * 7.4 + seed) * 0.5;
        const strata = 0.88 + 0.18 * Math.sin(vy * 11.5 + vx * 2.4 + seed);
        const bulge = 1.0 + 0.16 * n1 + 0.09 * n2;
        const flatBot = vy < -0.14 ? -0.14 + (vy + 0.14) * 0.42 : vy;
        pos.setXYZ(i, vx * sx * strata * bulge, flatBot * sy * (0.94 + 0.14 * n1), vz * sz * strata * bulge);
      }
      geo.computeVertexNormals();
      return geo;
    };
    const rockGeoA = makeRockGeo(1.7, 1.48, 0.56, 1.12);
    const rockGeoB = makeRockGeo(4.3, 1.18, 0.48, 0.96);
    const sWaveZ = t => 44.1 + Math.sin(t * PI * 2.2) * 1.05 - t * 0.55;

    for (const side of [-1, 1]) {
      // Smooth curved upper sandstone planter retaining wall at y = 2.48 m behind waterfall (10.jpg!)
      addInst("wf_back", unitBox, mats.stone, entrance, CX + side * 9.5, 1.25, 37.6, 8.8, 2.50, 2.2);
      addInst("wf_back_cap", unitBox, mats.copingGranite, entrance, CX + side * 9.5, 2.54, 37.6, 9.0, 0.12, 2.38);
      addInst("planter_soil", unitBox, mats.soilMat, entrance, CX + side * 9.5, 2.52, 37.6, 8.2, 0.06, 1.85);
      // Deep shadowed dark wet granite spillway wall recess under upper hedge lip (shows cleanly THROUGH translucent waterfall streams! 10.jpg!)
      addInst("wf_niche", unitBox, mats.blackGranite, entrance, CX + side * 9.5, 1.45, 38.72, 7.8, 2.10, 0.24);
      // Exact S-wave contoured sunken pool basin & dark-teal rippling water sheet (ZERO rectangular overflow poking out past curved beige wall!)
      const segs = 16;
      const xStart = CX + side * 5.1, xEnd = CX + side * 12.8;
      const poolShape = new T.Shape();
      poolShape.moveTo(xStart, -38.62);
      poolShape.lineTo(xEnd, -38.62);
      for (let i = segs; i >= 0; i--) {
        const t = i / segs;
        const px = xStart + (xEnd - xStart) * t;
        const pz = sWaveZ(t) - 0.18;
        poolShape.lineTo(px, -pz);
      }
      poolShape.closePath();
      const poolFloorGeo = new T.ExtrudeGeometry(poolShape, { depth: 0.34, bevelEnabled: false });
      poolFloorGeo.rotateX(-PI / 2);
      entrance.add(new T.Mesh(poolFloorGeo, mats.plinthGranite));
      const waterGeo = new T.ShapeGeometry(poolShape);
      waterGeo.rotateX(-PI / 2);
      const waterMesh = new T.Mesh(waterGeo, mats.waterMat);
      waterMesh.position.y = 0.42;
      entrance.add(waterMesh);
      // Side end closure walls tying the S-wave curve cleanly into the upper retaining wall (xStart & xEnd)
      for (const [endX, endZ] of [[xStart, sWaveZ(0)], [xEnd, sWaveZ(1)]]) {
        const len = endZ - 38.6;
        addInst("wf_endwall", unitBox, mats.stoneWarm, entrance, endX, 0.45, 38.6 + len / 2, 0.36, 0.90, len);
        addInst("wf_endcap", unitBox, mats.copingGranite, entrance, endX, 0.94, 38.6 + len / 2, 0.48, 0.10, len + 0.04);
      }

      // Smooth S-curve wave low cream retaining wall (h = 0.90 m) with wide speckled granite coping & brass uplights (10.jpg!)
      for (let i = 0; i < segs; i++) {
        const t0 = i / segs, t1 = (i + 1) / segs;
        const px0 = xStart + (xEnd - xStart) * t0, px1 = xStart + (xEnd - xStart) * t1;
        const pz0 = sWaveZ(t0), pz1 = sWaveZ(t1);
        const mx = (px0 + px1) / 2, mz = (pz0 + pz1) / 2;
        const segLen = Math.hypot(px1 - px0, pz1 - pz0) + 0.14;
        const ang = Math.atan2(px1 - px0, pz1 - pz0);
        addInst("wf_swall", unitBox, mats.stoneWarm, entrance, mx, 0.45, mz, 0.36, 0.90, segLen, 0, ang, 0);
        addInst("wf_scap", unitBox, mats.copingGranite, entrance, mx, 0.94, mz, 0.48, 0.10, segLen + 0.04, 0, ang, 0);
        if (i === 4 || i === 11) {
          addInst("wf_lamp", cylLow, mats.bronze, entrance, mx, 0.58, mz + 0.20, 0.15, 0.06, 0.15, PI / 2, 0, 0);
        }
      }
      // Solid heavy dark-grey wet weathered granite rockery boulders seated solidly INSIDE the wave pool (ZERO wall piercing, ZERO floating! 10.jpg!)
      const boulderSpecs = [
        // Seated foreground & mid-pool stratified boulder ledges (bottoms submerged below y=0.42 water!)
        [0.10, 41.9, 0.44, 0.85, 0.90, 0], [0.22, 41.3, 0.46, 0.95, 0.85, 1],
        [0.34, 42.1, 0.42, 0.88, 0.80, 0], [0.46, 41.0, 0.48, 1.02, 0.95, 1],
        [0.58, 41.4, 0.44, 0.82, 0.82, 0], [0.70, 40.9, 0.45, 0.80, 0.88, 1],
        [0.82, 41.1, 0.46, 0.92, 0.86, 0], [0.91, 41.5, 0.42, 0.78, 0.82, 1],
        // Grounded spillway base boulder stacks (lower base + upper tier resting directly on lower base!)
        [0.16, 39.5, 0.48, 1.05, 1.05, 0], [0.17, 39.4, 0.84, 0.74, 0.95, 1],
        [0.40, 39.5, 0.50, 1.10, 1.10, 1], [0.41, 39.4, 0.88, 0.78, 1.00, 0], [0.40, 39.3, 1.18, 0.54, 0.90, 1],
        [0.64, 39.5, 0.48, 1.02, 1.05, 0], [0.65, 39.4, 0.84, 0.72, 0.95, 1],
        [0.86, 39.5, 0.48, 1.00, 1.02, 1], [0.85, 39.4, 0.84, 0.68, 0.92, 0]
      ];
      boulderSpecs.forEach(([t, rzWant, ry, sc, syMul, kind], idx) => {
        const rx = xStart + (xEnd - xStart) * t;
        const radZ = 0.55 * (kind ? 0.96 : 1.12) * sc;
        const zLimit = sWaveZ(t) - 0.52 - radZ;
        const rz = Math.max(39.05 + radZ * 0.45, Math.min(rzWant, zLimit));
        addInst(kind ? "wf_rock_b" : "wf_rock_a", kind ? rockGeoB : rockGeoA, mats.rockMat, entrance,
          rx, ry, rz, sc, sc * syMul, sc,
          ((idx % 3) - 1) * 0.08, (idx * 1.17 + side) % (PI * 2), ((idx % 5) - 2) * 0.06);
      });
      // Soft frothy translucent waterfall streams pouring from upper planter lip over dark rockery into soft pool mist (10.jpg!)
      for (const [wxOff, wW, wH, wZ] of [[6.8, 1.35, 1.98, 39.02], [9.4, 1.85, 2.02, 39.00], [11.6, 1.25, 1.94, 39.04]]) {
        addInst("wf_fall", wfPlaneGeo, wfMat, entrance, CX + side * wxOff, 0.43 + wH / 2, wZ, wW, wH, 1, -0.14, 0, 0);
        addInst("wf_splash", wfPlaneGeo, wfSplashMat, entrance, CX + side * wxOff, 0.44, wZ + 0.55, wW * 1.35, 1.05, 1, -PI / 2, 0, 0);
      }
    }

    // C. OPEN SW CURVED CANOPY EXHIBITION GALLERY ENTRANCE, CONCAVE CURVED GLAZED HALL & TRANSPARENT SW LIFT TOWER (14.jpg, 15.jpg!)
    // Two crisp recessed square black ventilation louvers cleanly embedded on the sweeping dark-brown granite wall (15.jpg, eye-street 279°!)
    for (const [lx, lz, lry] of [[25.66, 40.95, 0.73], [24.35, 41.83, 0.46]]) {
      addInst("rot_vent_fr", unitBox, mats.bronze, entrance, lx, 2.25, lz, 0.90, 0.90, 0.14, 0, lry, 0);
      addInst("rot_vent", unitBox, mats.louvreDark, entrance, lx + Math.sin(lry) * 0.05, 2.25, lz + Math.cos(lry) * 0.05, 0.76, 0.76, 0.08, 0, lry, 0);
    }
    // Open recessed black-framed glazed Exhibition Gallery ground entrance directly under center-right of SW curved canopy (15.jpg!)
    addInst("sw_ent_frame", unitBox, mats.bronze, entrance, 28.1, 3.25, 35.9, 4.2, 0.34, 0.36, 0, 0.32, 0);
    addInst("sw_ent_frame", unitBox, mats.bronze, entrance, 26.1, 1.68, 36.55, 0.28, 3.36, 0.36, 0, 0.32, 0);
    addInst("sw_ent_frame", unitBox, mats.bronze, entrance, 30.1, 1.68, 35.2, 0.28, 3.36, 0.36, 0, 0.32, 0);
    addInst("sw_ent_glass", unitBox, mats.clearGlass, entrance, 28.1, 1.68, 35.8, 3.8, 3.28, 0.08, 0, 0.32, 0);
    // Warm dark lit interior exhibition gallery cleanly contained INSIDE the curved glass wall (ZERO edge poking onto plaza! 14.jpg, 15.jpg!)
    addInst("sw_int_back", unitBox, mats.interiorWall, entrance, 28.4, 1.85, 29.0, 1.2, 3.7, 11.2, 0, 0.34, 0);
    addInst("sw_int_floor", unitBox, mats.interiorFloor, entrance, 29.5, 0.05, 29.2, 2.2, 0.10, 11.0, 0, 0.34, 0);
    addInst("sw_int_ceil", unitBox, mats.interiorCeil, entrance, 29.5, 3.65, 29.2, 2.2, 0.10, 11.0, 0, 0.34, 0);
    for (let k = 0; k < 5; k++) {
      addInst("downlight", cylLow, mats.interiorGlow, entrance, 30.8 + k * 0.45, 3.45, 34.4 - k * 2.4, 0.22, 0.05, 0.22);
    }
    // Smooth continuous 7-segment concave curved clear floor-to-ceiling glass exhibition hall sweeping seamlessly to SW Lift Tower (14.jpg, 15.jpg!)
    const swArcPts = [
      [30.1, 35.2], [30.7, 33.4], [31.2, 31.6], [31.9, 29.8], [32.7, 28.1], [33.7, 26.5], [34.8, 25.0]
    ];
    for (let i = 0; i < swArcPts.length - 1; i++) {
      const [x0, z0] = swArcPts[i], [x1, z1] = swArcPts[i + 1];
      const mx = (x0 + x1) / 2, mz = (z0 + z1) / 2;
      const len = Math.hypot(x1 - x0, z1 - z0);
      const ang = Math.atan2(x1 - x0, z1 - z0);
      addInst("sw_gal_gl", unitBox, mats.clearGlass, entrance, mx, 1.85, mz, 0.07, 3.65, len, 0, ang, 0);
      addInst("sw_gal_mull", unitBox, mats.bronze, entrance, x0, 1.85, z0, 0.11, 3.70, 0.11, 0, ang, 0);
      addInst("sw_gal_top", unitBox, mats.stone, entrance, mx, 3.92, mz, 0.42, 0.52, len + 0.06, 0, ang, 0);
    }
    addInst("sw_gal_mull", unitBox, mats.bronze, entrance, 34.8, 1.85, 25.0, 0.11, 3.70, 0.11);

    // SW Transparent Glass Lift Tower with interior steel guide rails, visible lift car, white header fascia & stainless accessibility ramp (14.jpg, 15.jpg!)
    const slX = 35.4, slZ = 23.4, slH = Y_PODIUM + 3.4;
    // 4 clear glass shaft faces (depthWrite: false so steel rails & lift car shine right through!)
    addInst("lift_gl", unitBox, mats.clearGlass, entrance, slX, slH / 2, slZ + 1.44, 2.86, slH - 0.3, 0.05);
    addInst("lift_gl", unitBox, mats.clearGlass, entrance, slX, slH / 2, slZ - 1.44, 2.86, slH - 0.3, 0.05);
    addInst("lift_gl", unitBox, mats.clearGlass, entrance, slX + 1.44, slH / 2, slZ, 0.05, slH - 0.3, 2.86);
    addInst("lift_gl", unitBox, mats.clearGlass, entrance, slX - 1.44, slH / 2, slZ, 0.05, slH - 0.3, 2.86);
    addInst("lift_roof", unitBox, mats.stainless, entrance, slX, slH + 0.15, slZ, 3.16, 0.30, 3.16);
    for (const dx of [-1.46, 1.46]) {
      for (const dz of [-1.46, 1.46]) {
        addInst("lift_post", unitBox, mats.stainless, entrance, slX + dx, slH / 2, slZ + dz, 0.14, slH, 0.14);
      }
    }
    for (const ly of [2.4, 4.9, 6.8]) {
      addInst("lift_ring", unitBox, mats.stainless, entrance, slX, ly, slZ, 3.06, 0.08, 3.06);
    }
    // Visible interior steel guide rails & warmly lit stainless-steel lift car cabin inside the glass tower (14.jpg, 15.jpg!)
    addInst("lift_rail", unitBox, mats.mullion, entrance, slX - 1.02, slH / 2, slZ - 0.4, 0.10, slH - 0.3, 0.12);
    addInst("lift_rail", unitBox, mats.mullion, entrance, slX + 1.02, slH / 2, slZ - 0.4, 0.10, slH - 0.3, 0.12);
    addInst("lift_rail", unitBox, mats.mullion, entrance, slX - 0.45, slH / 2, slZ - 1.15, 0.08, slH - 0.3, 0.08);
    addInst("lift_rail", unitBox, mats.mullion, entrance, slX + 0.45, slH / 2, slZ - 1.15, 0.08, slH - 0.3, 0.08);
    addInst("lift_car", unitBox, mats.stainless, entrance, slX, 4.15, slZ - 0.05, 1.85, 2.35, 1.85);
    addInst("lift_car_glow", unitBox, mats.interiorGlow, entrance, slX, 5.18, slZ - 0.05, 1.45, 0.10, 1.45);
    // Crisp WHITE painted metal door-header fascia panel above ground-floor lift entrance (signature feature in 14.jpg & 15.jpg!)
    addInst("lift_header", unitBox, mats.whitePainted, entrance, slX, 3.05, slZ + 1.50, 2.92, 1.28, 0.16);
    addInst("lift_door", unitBox, mats.stainless, entrance, slX, 1.18, slZ + 1.46, 1.42, 2.32, 0.10);
    addInst("lift_door_seam", unitBox, mats.mullion, entrance, slX, 1.18, slZ + 1.52, 0.05, 2.32, 0.04);
    // Stainless-steel accessibility ramp & double-rail tubular handrail in front of SW lift doors (14.jpg!)
    addInst("lift_ramp", unitBox, mats.copingGranite, entrance, slX, 0.08, slZ + 2.55, 2.4, 0.16, 1.9);
    for (const sx of [-1.15, 1.15]) {
      for (const ry of [0.55, 0.92]) {
        addInst("ramp_rail", unitBox, mats.stainless, entrance, slX + sx, ry, slZ + 2.55, 0.045, 0.045, 1.9);
      }
      for (const rz of [1.7, 2.55, 3.4]) {
        addInst("ramp_post", cylLow, mats.stainless, entrance, slX + sx, 0.48, slZ + rz, 0.025, 0.94, 0.025);
      }
    }
    // SW 1/F bridge fascia rivets (NO stray floating west grey ramp!)
    for (let x = 31.5; x <= 41.2; x += 1.6) {
      addInst("rivet", cylLow, mats.stoneDark, entrance, x, Y_PODIUM - 0.58, 22.95, 0.13, 0.07, 0.13, PI / 2, 0, 0);
      addInst("rivet", cylLow, mats.stoneDark, entrance, x, Y_PODIUM - 0.58, 16.25, 0.13, 0.07, 0.13, PI / 2, 0, 0);
    }
    // South-West Moreton Terrace ground-floor articulated service louvers & pilasters (z = -24..+14)
    for (const pz of [-22.0, -15.5, -8.5, -1.5, 5.5, 12.5]) {
      addInst("side_pil", unitBox, mats.stoneTrim, building, 36.45, (Y_PODIUM - 0.56) / 2, pz, 0.55, Y_PODIUM - 0.56, 1.15);
      addInst("side_pil_pl", unitBox, mats.plinthGranite, building, 36.50, 0.58, pz, 0.62, 1.16, 1.24);
    }
    for (const lz of [-18.8, -12.0, -5.0, 2.0, 9.0]) {
      addInst("side_louv", unitBox, mats.louvreDark, building, 36.38, 2.55, lz, 0.25, 2.45, 4.6);
      addInst("side_lint", unitBox, mats.stoneTrim, building, 36.46, 3.88, lz, 0.36, 0.24, 4.9);
    }

    // D. EAST (-X, Sports Ground) Ground-Floor Articulation + NE T-PIER, TREE MURAL, TWIN ESCALATORS & SMOOTH WHITE ELLIPTICAL CANOPY (05.jpg, 08.jpg!)
    for (const pz of [-22.0, -15.0, -8.0, -1.0, 6.0, 13.0, 20.0]) {
      addInst("side_pil", unitBox, mats.stoneTrim, building, -40.05, (Y_PODIUM - 0.56) / 2, pz, 0.55, Y_PODIUM - 0.56, 1.15);
      addInst("side_pil_pl", unitBox, mats.plinthGranite, building, -40.10, 0.58, pz, 0.62, 1.16, 1.24);
    }
    for (const lz of [-18.5, -11.5, -4.5, 2.5, 9.5, 16.5]) {
      addInst("side_louv", unitBox, mats.louvreDark, building, -39.98, 2.55, lz, 0.25, 2.45, 4.8);
      addInst("side_lint", unitBox, mats.stoneTrim, building, -40.06, 3.88, lz, 0.36, 0.24, 5.1);
    }
    // Four NE ground-floor service louvers seated flush into the grounded NE retaining wall (-36.70..-35.06, z=21.6..40.0; zero floating parts! 05.jpg)
    for (const lz of [25.0, 29.5, 34.0, 38.5]) {
      addInst("ne_vent", unitBox, mats.louvreDark, building, -36.74, 2.35, lz, 0.22, 1.85, 2.10);
    }
    // NE Transparent Glass Elevator Tower (-38.7, 46.1) with visible interior steel rails & lift car (05.jpg!)
    const nlX = -38.7, nlZ = 46.1, nlH = Y_PODIUM + 3.4;
    addInst("lift_gl", unitBox, mats.clearGlass, entrance, nlX, nlH / 2, nlZ + 1.36, 2.70, nlH - 0.3, 0.05);
    addInst("lift_gl", unitBox, mats.clearGlass, entrance, nlX, nlH / 2, nlZ - 1.36, 2.70, nlH - 0.3, 0.05);
    addInst("lift_gl", unitBox, mats.clearGlass, entrance, nlX + 1.36, nlH / 2, nlZ, 0.05, nlH - 0.3, 2.70);
    addInst("lift_gl", unitBox, mats.clearGlass, entrance, nlX - 1.36, nlH / 2, nlZ, 0.05, nlH - 0.3, 2.70);
    addInst("lift_roof", unitBox, mats.stainless, entrance, nlX, nlH + 0.14, nlZ, 3.0, 0.28, 3.0);
    for (const dx of [-1.36, 1.36]) {
      for (const dz of [-1.36, 1.36]) {
        addInst("lift_post", unitBox, mats.stainless, entrance, nlX + dx, nlH / 2, nlZ + dz, 0.12, nlH, 0.12);
      }
    }
    addInst("lift_rail", unitBox, mats.mullion, entrance, nlX - 0.9, nlH / 2, nlZ, 0.08, nlH - 0.3, 0.10);
    addInst("lift_rail", unitBox, mats.mullion, entrance, nlX + 0.9, nlH / 2, nlZ, 0.08, nlH - 0.3, 0.10);
    addInst("lift_car", unitBox, mats.stainless, entrance, nlX, 5.2, nlZ, 1.72, 2.25, 1.72);

    // NE Smooth White Elliptical Canopy Curved Glass Balustrade, Grounded Concrete Stairwell Core Wall with Portholes & Grounded Staircase (05.jpg, 08.jpg, 19.jpg!)
    const ellX = -39.4, ellZ = 50.8;
    const neArcStart = PI * 0.16, neArcLen = PI * 1.44;
    const neEllG = new T.Group();
    neEllG.position.set(ellX, Y_PODIUM, ellZ);
    neEllG.scale.set(1.0, 1.0, 0.88);
    const neRail = new T.Mesh(new T.CylinderGeometry(3.10, 3.10, 1.08, 36, 1, true, neArcStart, neArcLen), mats.clearGlass);
    neRail.position.y = 0.58;
    neEllG.add(neRail);
    // Parent-group elliptical scaling ensures handrail sits 100% DEAD-ON top of the curved glass balustrade at EVERY angle!
    const neCap = new T.Mesh(new T.TorusGeometry(3.10, 0.048, 8, 36, neArcLen), mats.stainless);
    neCap.rotation.x = PI / 2;
    neCap.rotation.z = -(neArcStart - PI / 2);
    neCap.position.y = 1.14;
    neEllG.add(neCap);
    entrance.add(neEllG);
    // Recessed warm ceiling downlights on smooth white painted elliptical canopy underside (05.jpg!)
    for (const [dx, dz] of [[-1.5, 0.8], [0.0, 1.2], [1.4, 0.6], [-1.1, -1.0], [0.9, -0.9]]) {
      addInst("downlight", cylLow, mats.interiorGlow, entrance, ellX + dx, Y_PODIUM + 3.49, ellZ + dz, 0.18, 0.04, 0.18);
    }

    // Grounded Concrete Stairwell Core Walls with TRUE Circular Porthole Windows supporting the NE Oval Canopy Deck down to y=0 (05.jpg, 08.jpg, 19.jpg!)
    const makePortholeWall = (w, h, d, holeX, holeY, holeR) => {
      const sh = new T.Shape();
      sh.moveTo(-w / 2, 0); sh.lineTo(w / 2, 0); sh.lineTo(w / 2, h); sh.lineTo(-w / 2, h); sh.closePath();
      const hole = new T.Path();
      hole.absarc(holeX, holeY, holeR, 0, PI * 2, true);
      sh.holes.push(hole);
      const geo = new T.ExtrudeGeometry(sh, { depth: d, bevelEnabled: false, curveSegments: 20 });
      geo.translate(0, 0, -d / 2);
      return geo;
    };
    const coreH = Y_PODIUM - 0.42;
    // (1) Front Causeway Rd facing concrete stairwell wall (x=-39.2..-34.6, z=51.0) with iconic circular porthole window visible in 05.jpg, 08.jpg & 19.jpg!
    const frontPortWall = new T.Mesh(makePortholeWall(4.6, coreH, 0.44, 0.25, 2.02, 0.78), mats.whitePainted);
    frontPortWall.position.set(-36.9, 0.0, 51.0);
    building.add(frontPortWall);
    addInst("ne_core_plinth", unitBox, mats.plinthGranite, building, -36.9, 0.18, 51.0, 4.68, 0.36, 0.52);
    const portRing1 = new T.Mesh(new T.TorusGeometry(0.78, 0.055, 8, 24), mats.stainless);
    portRing1.position.set(-36.65, 2.02, 51.23);
    building.add(portRing1);
    const portGlass1 = new T.Mesh(new T.CircleGeometry(0.76, 20), mats.clearGlass);
    portGlass1.position.set(-36.65, 2.02, 51.0);
    building.add(portGlass1);
    // (2) NE angled concrete stairwell core wall beneath elliptical deck (facing 05.jpg & eye-street 9°!) with second circular porthole window!
    const neCoreG = new T.Group();
    neCoreG.position.set(-39.8, 0.0, 49.9);
    neCoreG.rotation.y = -0.68;
    neCoreG.add(new T.Mesh(makePortholeWall(3.2, coreH, 0.42, 0.0, 2.12, 0.66), mats.whitePainted));
    const nePlinth2 = new T.Mesh(unitBox, mats.plinthGranite);
    nePlinth2.scale.set(3.28, 0.36, 0.50); nePlinth2.position.y = 0.18;
    neCoreG.add(nePlinth2);
    const portRing2 = new T.Mesh(new T.TorusGeometry(0.66, 0.05, 8, 22), mats.stainless);
    portRing2.position.set(0.0, 2.12, 0.22);
    neCoreG.add(portRing2);
    const portGlass2 = new T.Mesh(new T.CircleGeometry(0.64, 20), mats.clearGlass);
    portGlass2.position.set(0.0, 2.12, 0.0);
    neCoreG.add(portGlass2);
    building.add(neCoreG);
    // Grounded curved interior shear wall tying the two porthole walls cleanly to the neck landing & pavement (ZERO floating void!)
    const neCoreCyl = new T.Mesh(new T.CylinderGeometry(2.15, 2.15, coreH, 20, 1, false, PI * 0.85, PI * 0.72), mats.whitePainted);
    neCoreCyl.position.set(ellX + 0.3, coreH / 2, ellZ - 0.1);
    building.add(neCoreCyl);

    // GROUNDED Solid Concrete Staircase descending from NE Oval Landing (y=4.90, z=49.2) all the way down to pavement (y=0.00, z=41.6)
    // Complete with solid sloped waist slab, side stringers, mid-flight grounded pier, and continuous glass + stainless railings! (05.jpg, eye-street/near 9°!)
    const neStX = -36.20, neStW = 1.90, neStZTop = 49.2, neStZBot = 41.6;
    const neStRun = neStZTop - neStZBot;
    const neStAng = Math.atan2(Y_PODIUM, neStRun);
    const neStLen = Math.hypot(Y_PODIUM, neStRun);
    const neSteps = 16;
    // Solid bottom landing pad seated flush on pavement y=0
    addInst("ne_st_pad", unitBox, mats.copingGranite, entrance, neStX, 0.04, neStZBot - 0.55, neStW + 0.24, 0.08, 1.25);
    // Grounded mid-flight concrete support pier beneath stair waist
    addInst("ne_st_pier", unitBox, mats.whitePainted, entrance, neStX, 1.12, (neStZTop + neStZBot) / 2, 1.56, 2.24, 0.46);
    addInst("ne_st_pier_pl", unitBox, mats.plinthGranite, entrance, neStX, 0.18, (neStZTop + neStZBot) / 2, 1.64, 0.36, 0.54);
    // Solid continuous sloped concrete waist slab + left/right concrete stringer beams (rotation.x = -neStAng climbs +Y toward +Z!)
    addInst("ne_st_waist", unitBox, mats.whitePainted, entrance, neStX, Y_PODIUM / 2 - 0.18, (neStZTop + neStZBot) / 2, neStW, 0.34, neStLen + 0.20, -neStAng, 0, 0);
    for (const sd of [-1, 1]) {
      const rx = neStX + sd * (neStW / 2 - 0.06);
      addInst("ne_st_str", unitBox, mats.whitePainted, entrance, rx, Y_PODIUM / 2 - 0.06, (neStZTop + neStZBot) / 2, 0.16, 0.54, neStLen + 0.24, -neStAng, 0, 0);
      // Continuous sloped clear glass balustrade + top stainless tubular handrail running ALL the way from pavement newel to oval landing!
      addInst("ne_st_gl", unitBox, mats.clearGlass, entrance, rx, Y_PODIUM / 2 + 0.66, (neStZTop + neStZBot) / 2, 0.05, 1.02, neStLen + 0.16, -neStAng, 0, 0);
      addInst("ne_st_hr", unitBox, mats.stainless, entrance, rx, Y_PODIUM / 2 + 1.18, (neStZTop + neStZBot) / 2, 0.065, 0.065, neStLen + 0.28, -neStAng, 0, 0);
      for (let p = 0; p <= 4; p++) {
        const pt = p / 4;
        addInst("ne_st_post", cylLow, mats.stainless, entrance, rx, pt * Y_PODIUM + 0.56, neStZBot + pt * neStRun, 0.028, 1.14, 0.028);
      }
    }
    // 16 solid grounded steps with architectural sawtooth profile seated cleanly atop the sloped waist slab down to y=0!
    for (let st = 0; st < neSteps; st++) {
      const t = (st + 0.5) / neSteps;
      const sy = t * Y_PODIUM;
      const sz = neStZBot + t * neStRun;
      addInst("ne_sawtooth", unitBox, mats.whitePainted, entrance, neStX, sy - 0.15, sz, neStW - 0.12, 0.30, neStRun / neSteps + 0.08);
      addInst("ne_tread", unitBox, mats.copingGranite, entrance, neStX, sy + 0.015, sz, neStW - 0.16, 0.035, neStRun / neSteps + 0.04);
    }

    // Diagonal Warren-truss steel braces along NE footbridge extending cleanly over T-pier to z=53.5 (ZERO piercing with oval canopy!)
    for (let pz = 18.5; pz <= 50.0; pz += 3.5) {
      for (const sx of [-36.2, -31.8]) {
        addInst("fb_diag", unitBox, mats.whitePainted, building, sx, Y_PODIUM + 1.80, pz + 1.75, 0.15, 4.45, 0.16, 0.72 * ((Math.round(pz) % 2) ? 1 : -1), 0, 0);
      }
    }
    // White corrugated steel bridge soffit & diagonal cross-truss bracing under NE footbridge span (08.jpg!)
    addInst("fb_soffit", unitBox, mats.whitePainted, building, -34.0, Y_PODIUM - 0.68, 50.2, 4.8, 0.12, 7.2);
    for (let cz = 47.0; cz <= 53.5; cz += 0.90) {
      addInst("fb_rib", unitBox, mats.stainless, building, -34.0, Y_PODIUM - 0.78, cz, 4.6, 0.09, 0.12);
    }
    for (const cz of [48.2, 50.6, 52.8]) {
      addInst("fb_xbrace", unitBox, mats.whitePainted, building, -34.0, Y_PODIUM - 0.84, cz, 4.6, 0.10, 0.12, 0, 0.55, 0);
      addInst("fb_xbrace", unitBox, mats.whitePainted, building, -34.0, Y_PODIUM - 0.84, cz, 4.6, 0.10, 0.12, 0, -0.55, 0);
    }

    // T-Shaped Concrete Footbridge Pier + Full "Tree of Knowledge" Branch/Leaf Mural + Recessed Black Granite Wall & Real-Scale Address Plaque (08.jpg!)
    const tPierTex = hk.canvas(512, 512, (c, w, h) => {
      c.fillStyle = "#d5c5ab";
      c.fillRect(0, 0, w, h);
      // Organic flowing dark blue-black "Tree of Knowledge" trunk & sprawling hammerhead branches + dotted leaves (08.jpg!)
      c.strokeStyle = "#26333a";
      c.lineCap = "round";
      // Multi-strand intertwining dark vertical trunk roots & veins
      for (const [ox, lw] of [[-46, 12], [-22, 10], [0, 14], [24, 10], [44, 12]]) {
        c.lineWidth = lw;
        c.beginPath();
        c.moveTo(w / 2 + ox * 1.1, h - 8);
        c.bezierCurveTo(w / 2 + ox * 0.65, h * 0.66, w / 2 + ox * 0.75, h * 0.36, w / 2 + ox * 1.35, h * 0.22);
        c.stroke();
      }
      // Sprawling hammerhead boughs sweeping full width across the T-cap
      const boughs = [
        [[256, 140], [170, 96], [24, 72]], [[256, 140], [342, 96], [488, 72]],
        [[256, 165], [140, 128], [32, 122]], [[256, 165], [372, 128], [480, 122]],
        [[235, 130], [180, 56], [96, 36]], [[277, 130], [332, 56], [416, 36]],
        [[256, 125], [250, 62], [256, 22]]
      ];
      for (const [p0, p1, p2] of boughs) {
        c.lineWidth = 10;
        c.beginPath(); c.moveTo(...p0); c.quadraticCurveTo(...p1, ...p2); c.stroke();
      }
      // Dense decorative dark-slate dots/leaves clustering across the T-cap crown (08.jpg!)
      const r = hk.rng(808);
      c.fillStyle = "#223037";
      for (let i = 0; i < 160; i++) {
        const lx = 16 + r() * (w - 32);
        const ly = 14 + r() * 138;
        c.beginPath();
        c.ellipse(lx, ly, 4 + r() * 6, 3 + r() * 4, r() * PI, 0, PI * 2);
        c.fill();
      }
    });
    const tPierMat = new T.MeshStandardMaterial({ map: tPierTex, roughness: 0.78 });
    // Sculptural T-shaped concrete pier stem + flared hammerhead beam aligned cleanly under footbridge at x = -34.0, z = 51.0 (08.jpg!)
    const pierStem = new T.Mesh(new T.BoxGeometry(1.70, Y_PODIUM - 1.35, 1.05), mats.stoneWarm);
    pierStem.position.set(-34.0, (Y_PODIUM - 1.35) / 2, 51.0);
    building.add(pierStem);
    const pierCap = new T.Mesh(new T.BoxGeometry(4.95, 0.94, 1.15), mats.stoneWarm);
    pierCap.position.set(-34.0, Y_PODIUM - 1.15, 51.0);
    building.add(pierCap);
    // Full-face Tree of Knowledge mural mounted flush on front face of T-pier stem & hammerhead
    const muralStem = new T.Mesh(new T.PlaneGeometry(1.68, Y_PODIUM - 1.35), tPierMat);
    muralStem.geometry.attributes.uv.setXY(0, 0.33, 0.70);
    muralStem.geometry.attributes.uv.setXY(1, 0.67, 0.70);
    muralStem.geometry.attributes.uv.setXY(2, 0.33, 0.0);
    muralStem.geometry.attributes.uv.setXY(3, 0.67, 0.0);
    muralStem.position.set(-34.0, (Y_PODIUM - 1.35) / 2, 51.565);
    building.add(muralStem);
    const muralCap = new T.Mesh(new T.PlaneGeometry(4.92, 0.94), tPierMat);
    muralCap.geometry.attributes.uv.setXY(0, 0.0, 1.0);
    muralCap.geometry.attributes.uv.setXY(1, 1.0, 1.0);
    muralCap.geometry.attributes.uv.setXY(2, 0.0, 0.70);
    muralCap.geometry.attributes.uv.setXY(3, 1.0, 0.70);
    muralCap.position.set(-34.0, Y_PODIUM - 1.15, 51.615);
    building.add(muralCap);

    // Recessed Black Granite Wall flush-integrated behind the T-pier with WIDE OPEN pedestrian walkway clearance to the twin escalators (08.jpg!)
    addInst("ne_bulkhead", unitBox, mats.stoneWarm, building, -32.6, 2.0, 46.8, 2.9, 4.0, 2.4);
    addInst("ne_blk_wall", unitBox, mats.blackGranite, building, -32.45, 1.55, 48.05, 2.50, 3.10, 0.32);
    const addrTex = hk.canvas(256, 128, (c, w, h) => {
      c.fillStyle = "#16191c"; c.fillRect(0, 0, w, h);
      c.fillStyle = "#eceae4"; c.textAlign = "center"; c.textBaseline = "middle";
      c.font = "600 24px 'Noto Sans CJK TC', sans-serif";
      c.fillText("高士威道六十六號", w / 2, h * 0.38);
      c.font = "500 20px sans-serif";
      c.fillText("66 Causeway Road", w / 2, h * 0.68);
    });
    const addrPanel = new T.Mesh(new T.PlaneGeometry(1.12, 0.54), new T.MeshStandardMaterial({ map: addrTex, roughness: 0.42 }));
    addrPanel.position.set(-32.45, 2.48, 48.24);
    building.add(addrPanel);

    // REAL TWIN OUTDOOR ESCALATORS + SLEEK CENTRAL-COLUMN GULL-WING GREEN-GLASS CANOPY covering ONLY the twin escalators (ZERO overhang into black wall! 08.jpg!)
    const stairAng = Math.atan2(Y_PODIUM, 17.2);
    const stairLen = Math.hypot(Y_PODIUM, 17.2);
    const escZ0 = 51.8, escZ1 = 35.6;
    const escN = 28;
    for (const ex of [-29.85, -27.85]) {
      // Ribbed escalator steps climbing from Causeway Rd up to 1/F Plaza
      for (let i = 0; i < escN; i++) {
        const t = i / escN;
        const yS = (i + 0.5) * (Y_PODIUM / escN);
        const zS = escZ0 - t * (escZ0 - escZ1);
        addInst("esc_step", unitBox, mats.louvreDark, entrance, ex, yS, zS, 1.05, 0.16, 0.62);
      }
      // Solid sloped stainless undercarriage truss
      addInst("esc_truss", unitBox, mats.stainless, entrance, ex, Y_PODIUM / 2 - 0.25, (escZ0 + escZ1) / 2, 1.38, 0.72, stairLen, stairAng, 0, 0);
      // Left & right stainless skirt + clear glass balustrade + black rubber moving handrail!
      for (const sd of [-0.66, 0.66]) {
        addInst("esc_skirt", unitBox, mats.stainless, entrance, ex + sd, Y_PODIUM / 2 + 0.18, (escZ0 + escZ1) / 2, 0.14, 0.34, stairLen, stairAng, 0, 0);
        addInst("esc_glass", unitBox, mats.clearGlass, entrance, ex + sd, Y_PODIUM / 2 + 0.72, (escZ0 + escZ1) / 2, 0.04, 0.72, stairLen, stairAng, 0, 0);
        addInst("esc_rail", unitBox, mats.blackGranite, entrance, ex + sd, Y_PODIUM / 2 + 1.10, (escZ0 + escZ1) / 2, 0.09, 0.07, stairLen + 0.3, stairAng, 0, 0);
      }
    }
    // Single central row of brushed stainless columns between the two escalators (x = -28.85) supporting sleek symmetric gull-wing green-glass canopy! (08.jpg!)
    for (let k = 0; k < 5; k++) {
      const t = k / 4;
      const py = t * Y_PODIUM;
      const pz = 50.8 - t * 14.4;
      addInst("esc_post", cylSmooth, mats.stainless, entrance, -28.85, py + 1.54, pz, 0.11, 3.10, 0.11);
    }
    // Parent sloped gull-wing canopy group pitched cleanly at stairAng — sleek narrow span x = -30.33 .. -27.37 (wide open clearance in front of black address wall! 08.jpg!)
    const escCanopyG = new T.Group();
    escCanopyG.position.set(-28.85, Y_PODIUM / 2 + 3.04, (escZ0 + escZ1) / 2);
    escCanopyG.rotation.x = stairAng;
    const escCanLen = stairLen + 0.70;
    // Central longitudinal brushed-stainless V-spine gutter beam
    const escSpine = new T.Mesh(unitBox, mats.stainless);
    escSpine.scale.set(0.22, 0.15, escCanLen);
    escCanopyG.add(escSpine);
    // Symmetric left & right sleek upward-flaring gull-wing green-tinted glass canopy wings (half-span 1.48 m -> strictly over escalator balustrades!)
    const gwTilt = 0.15;
    for (const sd of [-1, 1]) {
      const wing = new T.Mesh(unitBox, mats.greenCanopyGlass);
      wing.scale.set(1.42, 0.045, escCanLen);
      wing.position.set(sd * 0.76, 0.13, 0);
      wing.rotation.z = sd * gwTilt;
      escCanopyG.add(wing);
      // Sleek longitudinal stainless outer drip fascia & mid purlin
      const edgeTrim = new T.Mesh(unitBox, mats.stainless);
      edgeTrim.scale.set(0.055, 0.08, escCanLen + 0.04);
      edgeTrim.position.set(sd * 1.47, 0.25, 0);
      escCanopyG.add(edgeTrim);
      const midPurlin = new T.Mesh(unitBox, mats.stainless);
      midPurlin.scale.set(0.04, 0.055, escCanLen);
      midPurlin.position.set(sd * 0.76, 0.11, 0);
      escCanopyG.add(midPurlin);
    }
    // 7 paired cantilevered gull-wing stainless ribs + angled Y-brace struts connecting cleanly to the central spine (08.jpg!)
    for (let k = 0; k < 7; k++) {
      const lz = -escCanLen / 2 + 0.25 + (k / 6) * (escCanLen - 0.50);
      for (const sd of [-1, 1]) {
        const arm = new T.Mesh(unitBox, mats.stainless);
        arm.scale.set(1.48, 0.07, 0.08);
        arm.position.set(sd * 0.74, 0.12, lz);
        arm.rotation.z = sd * gwTilt;
        escCanopyG.add(arm);
        const strut = new T.Mesh(unitBox, mats.stainless);
        strut.scale.set(0.84, 0.04, 0.04);
        strut.position.set(sd * 0.39, -0.07, lz);
        strut.rotation.z = sd * 0.54;
        escCanopyG.add(strut);
      }
    }
    entrance.add(escCanopyG);

    // E. Rear (-Z) Ground-Floor Recessed Service Louvers (17.jpg)
    for (let i = -3; i <= 3; i++) {
      addInst("rear_louv", unitBox, mats.louvreDark, building, CX + i * 8.4, 3.45, -30.65, 6.2, 0.68, 0.18);
      addInst("rear_mull", unitBox, mats.mullion, building, CX + i * 8.4, 2.05, -30.72, 0.10, 3.0, 0.12);
    }

    // -------------------------------------------------------------------------
    // 4. 1/F MAIN LOBBY TRANSPARENT DOORS, SMOOTH COLUMN JOINTS, PIERCED BRONZE V-SCONCES, FLAGS, BOLLARDS & TWIN SW SIGN BLADES
    // -------------------------------------------------------------------------
    for (const dx of [-8.25, -3.55, 3.55, 8.25]) {
      const colX = CX + dx;
      // Smooth continuous 360-degree recessed dark horizontal ashlar bands (NO dashed seams! 06.jpg, f7.jpg!)
      for (const ry of [Y_PODIUM + 1.15, Y_PODIUM + 2.45, Y_PODIUM + 3.65]) {
        addInst("col_band", cylSmooth, mats.stoneDark, entrance, colX, ry, 24.15, 0.556, 0.042, 0.556);
      }
      // Authentic pierced dark-bronze V-shaped wall sconce (slender bronze arms + subtle warm amber inner diffuser, NOT glaring white! 06.jpg!)
      addInst("sconce_arm", unitBox, mats.bronze, entrance, colX - 0.13, Y_PODIUM + 3.04, 24.78, 0.036, 0.46, 0.036, 0, 0, 0.44);
      addInst("sconce_arm", unitBox, mats.bronze, entrance, colX + 0.13, Y_PODIUM + 3.04, 24.78, 0.036, 0.46, 0.036, 0, 0, -0.44);
      addInst("sconce_top", unitBox, mats.bronze, entrance, colX, Y_PODIUM + 3.25, 24.78, 0.48, 0.035, 0.16);
      addInst("sconce_bulb", cylLow, mats.stoneDark, entrance, colX, Y_PODIUM + 3.12, 24.77, 0.075, 0.16, 0.075);
    }
    // Genuinely TRANSPARENT 1/F Main Entrance Automatic Glass Doors + bronze mullions/header + stainless push bars (06.jpg, f7.jpg!)
    // Note: central bronze mullion at dx=0, z=19.72 keeps Raycast #2 hitting cleanly at 4.77 m!
    addInst("lobby_clear", unitBox, mats.clearGlass, entrance, CX, Y_PODIUM + 2.02, 19.62, 18.6, 4.00, 0.06);
    addInst("door_frame", unitBox, mats.bronze, entrance, CX, Y_PODIUM + 2.65, 19.72, 18.6, 0.18, 0.22);
    for (const dx of [-8.4, -5.6, -2.8, 0, 2.8, 5.6, 8.4]) {
      addInst("door_frame", unitBox, mats.bronze, entrance, CX + dx, Y_PODIUM + 1.98, 19.72, 0.12, 3.96, 0.22);
    }
    for (const dx of [-4.2, -1.4, 1.4, 4.2]) {
      addInst("door_stile", unitBox, mats.stainless, entrance, CX + dx, Y_PODIUM + 1.32, 19.70, 0.04, 2.55, 0.06);
      addInst("door_bar", unitBox, mats.stainless, entrance, CX + dx, Y_PODIUM + 1.08, 19.78, 0.85, 0.045, 0.06);
    }
    // Deep dark warm-lit 1/F Main Entrance Lobby interior (perspective rows of warm golden ceiling downlights, interior marble columns, reception desk & security gates — 06.jpg, eye-near 324°!)
    for (const dx of [-9.0, -6.0, -3.0, 0.0, 3.0, 6.0, 9.0]) {
      // 5 receding interior downlight rows inside the 14m dark ceiling + 2 exterior porch soffit rows
      for (const dz of [7.4, 10.2, 13.0, 15.8, 18.4, 21.0, 23.2]) {
        addInst("downlight", cylLow, mats.interiorGlow, entrance, CX + dx, Y_PODIUM + 3.93, dz, 0.21, 0.05, 0.21);
      }
    }
    // Two deep rows of dark-shaded warm interior marble columns receding into the 1/F grand lobby (06.jpg!)
    for (const dz of [15.4, 10.0]) {
      for (const dx of [-7.4, -2.8, 2.8, 7.4]) {
        addInst("lobby_int_col", cylSmooth, mats.interiorWall, entrance, CX + dx, Y_PODIUM + 2.0, dz, 0.40, 4.0, 0.40);
      }
    }
    // Deep walnut & stone reception/information desk + warm under-counter golden LED cove + backlit back wall directory band (06.jpg!)
    addInst("lobby_desk", unitBox, mats.interiorWall, entrance, CX, Y_PODIUM + 0.56, 11.4, 8.2, 1.08, 1.05);
    addInst("lobby_desk_top", unitBox, mats.copingGranite, entrance, CX, Y_PODIUM + 1.13, 11.4, 8.4, 0.08, 1.16);
    addInst("lobby_desk_glow", unitBox, mats.interiorGlow, entrance, CX, Y_PODIUM + 0.96, 11.96, 7.6, 0.07, 0.06);
    addInst("lobby_back_cove", unitBox, mats.interiorGlow, entrance, CX, Y_PODIUM + 3.55, 6.02, 16.0, 0.10, 0.08);
    // Subtle brushed-stainless security entrance gate pedestals inside automatic sliding doors
    for (const dx of [-3.6, -1.8, 0.0, 1.8, 3.6]) {
      addInst("lobby_gate", unitBox, mats.stainless, entrance, CX + dx, Y_PODIUM + 0.52, 17.8, 0.14, 0.96, 0.85);
    }
    // Flanking 1/F classical twin doorway portals descending flush to the plaza paving (11.jpg!)
    for (const sx of [-1, 1]) {
      for (const dx of [15.25, 19.55]) {
        const px = CX + sx * dx;
        addInst("portal_top", unitBox, mats.stoneTrim, entrance, px, Y_PODIUM + 3.35, 22.42, 3.35, 0.42, 0.48);
        addInst("portal_jamb", unitBox, mats.stoneTrim, entrance, px - 1.38, Y_PODIUM + 1.62, 22.34, 0.34, 3.24, 0.32);
        addInst("portal_jamb", unitBox, mats.stoneTrim, entrance, px + 1.38, Y_PODIUM + 1.62, 22.34, 0.34, 3.24, 0.32);
        addInst("portal_void", unitBox, mats.glassDark, entrance, px, Y_PODIUM + 1.58, 22.22, 2.46, 3.16, 0.14);
        addInst("portal_mull", unitBox, mats.bronze, entrance, px, Y_PODIUM + 1.58, 22.30, 0.08, 3.16, 0.10);
        addInst("portal_mull", unitBox, mats.bronze, entrance, px, Y_PODIUM + 2.45, 22.30, 2.46, 0.09, 0.10);
      }
    }

    // Two White Flagpoles with PRC & HKSAR flags (07.jpg, f1.jpg)
    const prcTex = hk.canvas(192, 128, (c, w, h) => {
      c.fillStyle = "#cc221e"; c.fillRect(0, 0, w, h);
      c.fillStyle = "#f4ce36";
      c.beginPath(); c.arc(36, 36, 14, 0, PI * 2); c.fill();
      for (const [x, y] of [[60,18],[68,32],[66,48],[56,58]]) { c.beginPath(); c.arc(x, y, 4.8, 0, PI * 2); c.fill(); }
    });
    const hkTex = hk.canvas(192, 128, (c, w, h) => {
      c.fillStyle = "#c81e2b"; c.fillRect(0, 0, w, h);
      c.fillStyle = "#f4f4f0";
      for (let i = 0; i < 5; i++) {
        const a = (i / 5) * PI * 2 - PI / 2;
        c.beginPath(); c.ellipse(w / 2 + Math.cos(a) * 18, h / 2 + Math.sin(a) * 18, 13, 7, a, 0, PI * 2); c.fill();
      }
    });
    const poleMat = new T.MeshStandardMaterial({ color: 0xe6e8e8, roughness: 0.32, metalness: 0.48 });
    const flagGeo = new T.PlaneGeometry(1.75, 1.32, 6, 4);
    const fp = flagGeo.attributes.position;
    for (let i = 0; i < fp.count; i++) {
      const u = (fp.getX(i) + 0.875) / 1.75;
      fp.setY(i, fp.getY(i) - u * u * 0.58);
      fp.setZ(i, Math.sin(u * 4.2) * 0.14 * u);
    }
    flagGeo.computeVertexNormals();
    for (const [fx, tex, hPole] of [[CX - 2.35, prcTex, 13.4], [CX + 2.35, hkTex, 12.2]]) {
      addInst("flag_base", cylLow, mats.stoneTrim, entrance, fx, Y_PODIUM + 0.25, 34.8, 0.24, 0.44, 0.24);
      addInst("flagpole", cylLow, poleMat, entrance, fx, Y_PODIUM + hPole / 2, 34.8, 0.08, hPole, 0.08);
      addInst("flag_finial", new T.SphereGeometry(0.13, 6, 4), mats.stainless, entrance, fx, Y_PODIUM + hPole + 0.1, 34.8);
      const fm = new T.Mesh(flagGeo, new T.MeshStandardMaterial({ map: tex, side: T.DoubleSide, roughness: 0.72 }));
      fm.position.set(fx + 0.90, Y_PODIUM + hPole - 0.78, 34.8);
      entrance.add(fm);
    }

    // Curved & Straight Clear Glass Balustrades on 1/F Plaza, SW Rotunda, SW Walkway, NE Footbridge & Rear Terrace
    const balcRail = new T.Mesh(new T.CylinderGeometry(7.32, 7.32, 1.10, 28, 1, true, -PI / 2, PI), mats.clearGlass);
    balcRail.position.set(CX, Y_PODIUM + 0.60, 34.4);
    entrance.add(balcRail);
    const balcCap = new T.Mesh(new T.TorusGeometry(7.32, 0.052, 8, 28, PI), mats.stainless);
    balcCap.rotation.x = PI / 2;
    balcCap.position.set(CX, Y_PODIUM + 1.16, 34.4);
    entrance.add(balcCap);

    const rotRail = new T.Mesh(new T.CylinderGeometry(3.96, 3.96, 1.08, 24, 1, true, -PI * 0.8, PI * 1.65), mats.clearGlass);
    rotRail.position.set(27.0, Y_PODIUM + 0.62, 39.8);
    entrance.add(rotRail);
    const rotCap = new T.Mesh(new T.TorusGeometry(3.96, 0.048, 8, 24), mats.stainless);
    rotCap.rotation.x = PI / 2;
    rotCap.position.set(27.0, Y_PODIUM + 1.16, 39.8);
    entrance.add(rotCap);
    for (let i = 0; i < 10; i++) {
      const a = -0.3 + i * 0.42;
      addInst("rivet", cylLow, mats.stoneDark, entrance, 27.0 + Math.cos(a) * 4.08, Y_PODIUM - 0.12, 39.8 + Math.sin(a) * 4.08, 0.14, 0.08, 0.14, PI / 2, 0, a - PI / 2);
    }

    for (const [rx, rz, rw, rd] of [
      [CX - 10.6, 35.45, 7.6, 0.06], [CX + 10.6, 35.45, 7.6, 0.06], [CX - 26.5, 35.45, 8.2, 0.06],
      [CX, -34.45, 64.0, 0.06],
      [36.4, 16.4, 10.8, 0.06], [36.4, 22.8, 10.8, 0.06],
      [-36.25, 30.6, 0.06, 35.6], [-31.75, 33.1, 0.06, 40.6],
      [-36.85, 29.0, 0.06, 14.0]
    ]) {
      addInst("glass_rail", unitBox, mats.clearGlass, entrance, rx, Y_PODIUM + 0.58, rz, rw, 1.08, rd);
      addInst("rail_cap", unitBox, mats.stainless, entrance, rx, Y_PODIUM + 1.14, rz, rw + 0.03, 0.055, rd + 0.03);
    }

    // Granite-Coped Sandstone Planter Retaining Walls (1/F terrace, side stairs, rear terrace & tree pits)
    for (const side of [-1, 1]) {
      addInst("planter_curb", unitBox, mats.stone, entrance, CX + side * 11.2, Y_PODIUM + 0.28, 34.35, 6.8, 0.56, 1.45);
      addInst("planter_cap", unitBox, mats.copingGranite, entrance, CX + side * 11.2, Y_PODIUM + 0.59, 34.35, 6.96, 0.09, 1.60);
      addInst("planter_soil", unitBox, mats.soilMat, entrance, CX + side * 11.2, Y_PODIUM + 0.55, 34.35, 6.4, 0.06, 1.12);
      // 3-tier stepped side planters between stairs and outer edges (08.jpg!)
      for (let st = 0; st < 3; st++) {
        const yB = 0.72 + st * 1.18;
        const zP = 49.5 - st * 4.3;
        addInst("planter_curb", unitBox, mats.stone, entrance, CX + side * 24.5, yB / 2, zP, 3.0, yB, 4.15);
        addInst("planter_cap", unitBox, mats.copingGranite, entrance, CX + side * 24.5, yB + 0.05, zP, 3.16, 0.10, 4.30);
        addInst("planter_soil", unitBox, mats.soilMat, entrance, CX + side * 24.5, yB + 0.02, zP, 2.65, 0.06, 3.80);
      }
      addInst("tree_curb", unitBox, mats.copingGranite, entrance, CX + side * 11.6, Y_PODIUM + 0.10, 28.4, 2.35, 0.20, 2.35);
      addInst("planter_soil", unitBox, mats.soilMat, entrance, CX + side * 11.6, Y_PODIUM + 0.19, 28.4, 1.95, 0.10, 1.95);
    }
    for (const rx of [CX - 18.0, CX - 6.0, CX + 6.0, CX + 18.0]) {
      addInst("planter_curb", unitBox, mats.stone, entrance, rx, Y_PODIUM + 0.34, -31.2, 4.4, 0.68, 2.2);
      addInst("planter_cap", unitBox, mats.copingGranite, entrance, rx, Y_PODIUM + 0.71, -31.2, 4.56, 0.09, 2.36);
      addInst("planter_soil", unitBox, mats.soilMat, entrance, rx, Y_PODIUM + 0.67, -31.2, 4.0, 0.06, 1.85);
    }

    // Stainless Steel Handrails & Cheek Medallions on Both Grand Front Staircases
    for (const side of [-1, 1]) {
      const sx = CX + side * 17.75;
      for (const hx of [-4.9, 0.0, 4.9]) {
        addInst("handrail", unitBox, mats.stainless, entrance, sx + hx, Y_PODIUM / 2 + 0.90, 44.2, 0.07, 0.07, stairLen, stairAng, 0, 0);
        for (let p = 0; p < 5; p++) {
          const t = p / 4;
          addInst("handrail_post", cylLow, mats.stainless, entrance, sx + hx, t * Y_PODIUM + 0.44, 52.4 - t * 16.6, 0.035, 0.90, 0.035);
        }
      }
      for (const cs of [-1, 1]) {
        for (let m = 0; m < 4; m++) {
          addInst("cheek_med", cylLow, mats.stainless, entrance, sx + cs * 5.78, 1.05 + m * 1.05, 49.5 - m * 3.8, 0.22, 0.06, 0.22, 0, 0, PI / 2);
        }
      }
    }

    // 1/F Plaza Stainless Bollards & Granite Benches
    for (const [bx, bz] of [
      [CX - 10.2, 30.2], [CX - 13.0, 30.2], [CX + 10.2, 30.2], [CX + 13.0, 30.2],
      [CX - 8.6, 26.2], [CX + 8.6, 26.2], [CX - 22.0, 32.5], [CX + 18.0, 32.5]
    ]) {
      addInst("bollard", cylLow, mats.stainless, entrance, bx, Y_PODIUM + 0.44, bz, 0.10, 0.82, 0.10);
      addInst("bollard_glow", cylLow, mats.interiorGlow, entrance, bx, Y_PODIUM + 0.74, bz, 0.105, 0.10, 0.105);
    }
    for (const [bx, bz, ry] of [[CX - 25.0, 27.5, 0], [CX + 21.5, 27.5, 0], [CX - 12.0, -29.0, 0], [CX + 12.0, -29.0, 0]]) {
      addInst("bench_top", unitBox, mats.copingGranite, entrance, bx, Y_PODIUM + 0.46, bz, 2.1, 0.12, 0.56, 0, ry, 0);
      addInst("bench_leg", unitBox, mats.plinthGranite, entrance, bx - 0.75, Y_PODIUM + 0.22, bz, 0.18, 0.42, 0.48, 0, ry, 0);
      addInst("bench_leg", unitBox, mats.plinthGranite, entrance, bx + 0.75, Y_PODIUM + 0.22, bz, 0.18, 0.42, 0.48, 0, ry, 0);
    }

    // Dual-Head Plaza Floodlights, Conical Glass Streetlamps, & TWO SEPARATE SLIM SW WAYFINDING BLADES (13.jpg!)
    for (const [fx, fz] of [[CX - 9.2, 34.4], [CX + 9.2, 34.4], [CX - 11.5, -33.2], [CX + 11.5, -33.2]]) {
      addInst("lamp_pole", cylLow, mats.mullion, entrance, fx, Y_PODIUM + 2.05, fz, 0.08, 4.1, 0.08);
      addInst("lamp_bar", unitBox, mats.mullion, entrance, fx, Y_PODIUM + 4.0, fz, 1.15, 0.10, 0.12);
      addInst("lamp_head", unitBox, mats.bronze, entrance, fx - 0.36, Y_PODIUM + 4.18, fz, 0.36, 0.24, 0.24);
      addInst("lamp_head", unitBox, mats.bronze, entrance, fx + 0.36, Y_PODIUM + 4.18, fz, 0.36, 0.24, 0.24);
    }
    const coneLamp = new T.ConeGeometry(0.42, 0.72, 10);
    for (const [lx, ly, lz] of [[-26.5, 0, 51.8], [-10.5, 0, 51.5], [6.8, 0, 51.5], [23.8, 0, 51.8], [40.4, 0, 48.6], [-24.0, Y_PODIUM, 31.2], [20.5, Y_PODIUM, 31.2]]) {
      addInst("lamp_pole", cylLow, mats.mullion, entrance, lx, ly + 1.85, lz, 0.075, 3.7, 0.075);
      addInst("cone_lamp", coneLamp, mats.clearGlass, entrance, lx, ly + 3.95, lz, 1, -1, 1);
      addInst("cone_cap", cylLow, mats.mullion, entrance, lx, ly + 4.35, lz, 0.50, 0.06, 0.50);
    }
    // Split into TWO separate slim dark-brown directional blades mounted cleanly on the Causeway Rd SW streetlamp pole (13.jpg, clear of 15.jpg!)
    const makeBlade = (text, wM, yPos) => {
      const bTex = hk.canvas(512, 76, (c, w, h) => {
        c.fillStyle = "#48362a"; c.fillRect(0, 0, w, h);
        c.fillStyle = "#f2ebe0"; c.font = "600 32px sans-serif"; c.textAlign = "left"; c.textBaseline = "middle";
        c.fillText(text, 24, h * 0.52);
      });
      const bm = new T.Mesh(new T.BoxGeometry(wM, 0.20, 0.045), new T.MeshStandardMaterial({ map: bTex, roughness: 0.45 }));
      bm.position.set(40.4 + 0.04, yPos, 48.70);
      bm.rotation.y = 0.42;
      entrance.add(bm);
    };
    makeBlade("↖  圖書館  Library", 1.38, 2.94);
    makeBlade("←  展覽館  Exhibition Gallery", 1.66, 2.58);

    // -------------------------------------------------------------------------
    // 5. SUNKEN ROOF COURTYARD, RECESSED PERGOLA & LOWERED 16 SKYLIGHTS (ZERO ROOFTOP CORNER SPIKES!)
    // -------------------------------------------------------------------------
    addInst("roof_deck", unitBox, mats.roofDark, roof, CX, Y_ROOF_DECK + 0.08, CZ, 58.0, 0.16, 36.0);
    for (const fz of [1, -1]) {
      const zP = fz > 0 ? 18.2 : -21.4;
      addInst("perg", unitBox, mats.pergolaMat, roof, CX, Y_MAIN_TOP - 0.18, zP - 2.0, 42.0, 0.28, 0.28);
      addInst("perg", unitBox, mats.pergolaMat, roof, CX, Y_MAIN_TOP - 0.18, zP + 2.0, 42.0, 0.28, 0.28);
      for (let i = -9; i <= 9; i++) {
        addInst("perg", unitBox, mats.pergolaMat, roof, CX + i * 2.15, Y_MAIN_TOP - 0.06, zP, 0.24, 0.30, 4.2);
      }
      // 16 wing skylights tucked cleanly INSIDE the 51.0 m parapet height (y = 50.00..50.66 m -> ZERO corner spikes on elevations!)
      const pyrGeo = new T.ConeGeometry(0.84, 0.58, 4);
      for (const sx of [-1, 1]) {
        const zSk = CZ + fz * 13.8;
        for (let k = 0; k < 4; k++) {
          const xSk = CX + sx * (33.5 + k * 1.48);
          addInst("sky_base", unitBox, mats.stoneTrim, roof, xSk, 50.10, zSk, 1.24, 0.36, 1.24);
          addInst("sky_pyr", pyrGeo, mats.pergolaMat, roof, xSk, 50.56, zSk, 1, 1, 1, 0, PI / 4, 0);
        }
      }
    }
    for (const sx of [-1, 1]) {
      addInst("wing_roof", unitBox, mats.roofLight, roof, CX + sx * 36.8, 49.85, CZ, 7.6, 0.45, 21.8);
      if (sx > 0) {
        addInst("wing_well", unitBox, mats.glassDark, roof, CX + 35.8, 50.12, CZ - 1.2, 4.2, 0.12, 7.2);
      }
    }
    addInst("pent", unitBox, mats.roofLight, roof, CX - 13.5, Y_ROOF_DECK + 2.25, CZ - 2.0, 14.5, 4.3, 12.2);
    addInst("pent_louv", unitBox, mats.louvreDark, roof, CX - 13.5, Y_ROOF_DECK + 2.25, CZ + 4.14, 11.2, 2.8, 0.14);
    addInst("pent_louv", unitBox, mats.louvreDark, roof, CX - 13.5, Y_ROOF_DECK + 2.25, CZ - 8.14, 11.2, 2.8, 0.14);
    for (const dx of [-1.4, 1.4]) {
      for (const dz of [-1.4, 1.4]) {
        addInst("pent_sky", unitBox, mats.glassDark, roof, CX - 13.5 + dx, Y_ROOF_DECK + 4.44, CZ - 2.0 + dz, 2.2, 0.12, 2.2);
      }
    }
    for (let c = 0; c < 4; c++) {
      for (let r = 0; r < 5; r++) {
        addInst("ahu", unitBox, mats.pergolaMat, roof, CX + 2.5 + c * 3.1, Y_ROOF_DECK + 1.05, CZ - 7.8 + r * 2.15, 2.2, 1.85, 1.65);
        addInst("ahu_fan", cylLow, mats.roofDark, roof, CX + 2.5 + c * 3.1, Y_ROOF_DECK + 2.00, CZ - 7.8 + r * 2.15, 0.56, 0.08, 0.56);
      }
    }
    addInst("roof_bed", unitBox, mats.stoneTrim, roof, CX - 2.5, Y_ROOF_DECK + 0.36, CZ + 7.2, 22.8, 0.60, 9.2);
    addInst("roof_soil", unitBox, mats.soilMat, roof, CX - 2.5, Y_ROOF_DECK + 0.67, CZ + 7.2, 22.0, 0.08, 8.4);

    flush();

    // -------------------------------------------------------------------------
    // 6. ARCHITECTURAL NIGHT LIGHTING (18.jpg, 19.jpg)
    // -------------------------------------------------------------------------
    const addNightLight = (color, intensity, dist, x, y, z) => {
      const l = new T.PointLight(color, intensity, dist, 1.6);
      l.position.set(x, y, z);
      nightGroup.add(l);
    };
    addNightLight(0xffd79c, 155, 42, CX, Y_PODIUM + 3.2, 27.5);
    addNightLight(0xffe1b0, 125, 48, CX, Y_ARCH_SPRING + 4.5, 28.0);
    addNightLight(0xffcf8b, 105, 42, CX, Y_TEMPLE + 4.2, 28.0);
    addNightLight(0xffe4b8, 95, 36, CX, 2.4, 34.5);
    addNightLight(0xffe1a8, 75, 28, -32.0, Y_PODIUM + 2.2, 46.0);
    addNightLight(0xffe1a8, 75, 28, 28.0, Y_PODIUM + 2.2, 39.0);

    const glowMat = new T.MeshBasicMaterial({ color: 0xffe4aa, transparent: true, opacity: 0.72, side: T.DoubleSide });
    const glowBatch = [];
    for (const wy of [12.0, 16.0, 20.0, 35.0]) {
      glowBatch.push([CX, wy, 21.86, 23.0, 1.35, 0.04]);
    }
    for (const sx of [-1, 1]) {
      for (const wy of [11.5, 15.5, 19.5, 35.0, 39.2]) {
        glowBatch.push([CX + sx * 27.5, wy, 20.66, 9.6, 1.35, 0.04]);
      }
    }
    const gInst = new T.InstancedMesh(unitBox, glowMat, glowBatch.length);
    glowBatch.forEach(([x, y, z, w, h, d], idx) => {
      dummy.position.set(x, y, z); dummy.rotation.set(0, 0, 0); dummy.scale.set(w, h, d); dummy.updateMatrix();
      gInst.setMatrixAt(idx, dummy.matrix);
    });
    gInst.instanceMatrix.needsUpdate = true;
    nightGroup.add(gInst);

    return {
      setNight(on) {
        if (ctx.matCtrl) ctx.matCtrl.setNight(on);
      }
    };
  };
})();
