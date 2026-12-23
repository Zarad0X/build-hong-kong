// The Henderson, close range: the drive under the tower, the curved glass lobby beside it and the
// stainless soffits above. Laid out from the photograph of 2024-09 taken on the south stairs
// (22.279939, 114.161994, looking N 10 deg E): the drive comes in from Murray Road, passes west of the
// lobby and turns round a cobbled circle in the south-west corner.
window.buildTheHendersonGroundLobby = function(ctx) {
  const { T, hk, groups, math, shared, kit, m, steel, plain, put, box, bar, many, strip } = ctx;
  const { plaza, podium } = groups, { smoothstep, tierSurfaceXY } = math, { reflections } = shared;
  const { path, loft, lines } = kit;

  // ---- Paving of the drive, painted in one piece: x 2..25.5, z -23.6..14
  const X0 = 2, X1 = 25.5, Z0 = -23.6, Z1 = 14, PX = 54;
  const island = [15.6, -18.7, 2.5];
  const driveTex = hk.canvas(Math.round((X1 - X0) * PX), Math.round((Z1 - Z0) * PX), (c, w, h) => {
    const r = hk.rng(909), X = x => (X1 - x) * PX, Z = z => (Z1 - z) * PX;
    c.clearRect(0, 0, w, h); // the setts of the site show beside the road
    // The carriageway: smaller setts, laid along the curve.
    const lane = path([[25.8, 7.6], [21.6, 5.4], [18, 1.8], [15.8, -3], [14.8, -8], [14.7, -12], [15.4, -16.4]], 0.115);
    const wide = s => 2.75 + 1.4 * (1 - smoothstep(2, 7, s)) + 2.6 * smoothstep(17, 26, s);
    // Mortar under the setts.
    c.fillStyle = "#6d6b67"; c.beginPath();
    for (const p of lane) c.lineTo(X(p.x + p.nx * wide(p.s)), Z(p.z + p.nz * wide(p.s)));
    for (const p of [...lane].reverse()) c.lineTo(X(p.x - p.nx * wide(p.s)), Z(p.z - p.nz * wide(p.s)));
    c.fill(); c.beginPath(); c.arc(X(island[0]), Z(island[1]), 5.2 * PX, 0, 7); c.fill();
    for (const p of lane) {
      const k = Math.floor(wide(p.s) / 0.17);
      for (let i = -k; i < k; i++) {
        const o = (i + 0.5 + (Math.round(p.s / 0.115) % 2) * 0.5) * 0.17, v = 118 + (r() - 0.5) * 26;
        c.save(); c.translate(X(p.x + p.nx * o), Z(p.z + p.nz * o)); c.rotate(Math.atan2(-p.nz, -p.nx));
        c.fillStyle = `rgb(${v},${v},${v - 3})`; c.fillRect(-4.4, -3, 8.4, 5.6); c.restore();
      }
    }
    // Rings of setts round the circle, a pale edge, and dark cobbles inside.
    const [ix, iz, ir] = island;
    for (let q = ir + 0.1; q < 5.2; q += 0.13) {
      const n = Math.floor(q * 34);
      for (let i = 0; i < n; i++) {
        const a = (i + r() * 0.15) / n * Math.PI * 2, x = ix + Math.cos(a) * q, z = iz + Math.sin(a) * q;
        if (z < Z0 + 0.2) continue;
        const v = (q < ir + 0.45 ? 176 : q > 4.4 && q < 4.7 ? 168 : 122) + (r() - 0.5) * 24;
        c.save(); c.translate(X(x), Z(z)); c.rotate(Math.atan2(-Math.sin(a), -Math.cos(a)) + Math.PI / 2);
        c.fillStyle = `rgb(${v},${v},${v - 3})`; c.fillRect(-4.6, -3.1, 9, 6); c.restore();
      }
    }
    c.save(); c.beginPath(); c.arc(X(ix), Z(iz), ir * PX, 0, 7); c.clip(); c.fillStyle = "#33312f"; c.fillRect(X(ix) - 200, Z(iz) - 200, 400, 400);
    for (let q = 4; q < ir * PX; q += 5.2) {
      const n = Math.round(q * Math.PI * 2 / 5.6);
      for (let i = 0; i < n; i++) {
        const a = (i + (r() - 0.5) * 0.3 + q) / n * Math.PI * 2, v = 74 + r() * 26;
        c.fillStyle = `rgb(${v},${v - 1},${v - 3})`; c.beginPath(); c.ellipse(X(ix) + Math.cos(a) * q, Z(iz) + Math.sin(a) * q, 2.1, 2.3, a, 0, 7); c.fill();
      }
    }
    c.restore();
    // Painted marks: the dashed line between the lanes, arrows, and the hatched nose before the circle.
    const at = s => lane.find(p => p.s >= s) ?? lane.at(-1);
    c.fillStyle = c.strokeStyle = "rgba(228,227,220,.86)"; c.lineWidth = 0.1 * PX;
    for (let s = 1; s < 21; s += 1.5) { const a = at(s), b = at(s + 0.8); c.beginPath(); c.moveTo(X(a.x), Z(a.z)); c.lineTo(X(b.x), Z(b.z)); c.stroke(); }
    const arrow = (s, o, dir) => {
      const p = at(s); c.save(); c.translate(X(p.x + p.nx * o), Z(p.z + p.nz * o)); c.rotate(Math.atan2(-p.nz, -p.nx) + (dir > 0 ? 0 : Math.PI)); const k = PX;
      c.beginPath(); c.moveTo(-0.07 * k, 0.9 * k); c.lineTo(-0.07 * k, -0.1 * k); c.lineTo(-0.26 * k, -0.1 * k); c.lineTo(0, -0.9 * k); c.lineTo(0.26 * k, -0.1 * k); c.lineTo(0.07 * k, -0.1 * k); c.lineTo(0.07 * k, 0.9 * k); c.closePath(); c.fill(); c.restore();
    };
    arrow(9, 1.7, 1); arrow(17, 2.2, 1); arrow(8, -1.7, -1); arrow(18.5, -2.4, -1);
    for (let i = 0; i < 9; i++) { const p = at(19.3 + i * 0.3), q = 0.12 + i * 0.16; c.lineWidth = 0.11 * PX; c.beginPath(); c.moveTo(X(p.x - p.nx * q), Z(p.z - p.nz * q)); c.lineTo(X(p.x + p.nx * q), Z(p.z + p.nz * q + 0.25)); c.stroke(); }
    // Tyre marks and damp patches.
    c.globalAlpha = 0.07; c.fillStyle = "#15140f";
    for (let i = 0; i < 90; i++) { const p = at(r() * 26), o = (r() - 0.5) * 5; c.beginPath(); c.ellipse(X(p.x + p.nx * o), Z(p.z + p.nz * o), 14 + r() * 40, 5 + r() * 12, r() * 3, 0, 7); c.fill(); }
  });
  driveTex.wrapS = driveTex.wrapT = T.ClampToEdgeWrapping; driveTex.anisotropy = 8;
  const drive = new T.Mesh(new T.PlaneGeometry(X1 - X0, Z1 - Z0).rotateX(-Math.PI / 2).rotateY(Math.PI).translate((X0 + X1) / 2, 0.03, (Z0 + Z1) / 2),
    new T.MeshStandardMaterial({ map: driveTex, roughness: 0.82, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -1 }));
  drive.receiveShadow = true; plaza.add(drive);
  // Little daylight reaches the paving under the tower: a soft shade that follows its outline.
  const shadeTex = hk.canvas(256, 256, (c, w, h) => {
    c.clearRect(0, 0, w, h); c.filter = "blur(9px)"; c.fillStyle = "rgba(14,16,20,.56)"; c.beginPath();
    for (let i = 0; i <= 64; i++) { const [x, z] = tierSurfaceXY(1, i / 64, 12, -1.5); c.lineTo((30 - x) / 60 * w, (30 - z) / 60 * h); }
    c.fill(); c.filter = "none";
  });
  const shade = new T.Mesh(new T.PlaneGeometry(60, 60).rotateX(-Math.PI / 2).rotateY(Math.PI).translate(0, 0.04, 0), new T.MeshBasicMaterial({ map: shadeTex, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 }));
  shade.renderOrder = 1; plaza.add(shade);

  // ---- The glass wall of the ground lobby
  const wall = path(kit.ground, 0.3), full = wall.at(-1).s;
  const doorAt = [[7.6, -5.2], [8.1, -2.4], [8.6, 0.6], [7.7, 10.2]].map(([x, z]) => kit.nearest(wall, x, z));
  // Clear low-iron glass seen edge-on turns green and mirrors the street.
  const clear = (key, opacity, tint, shine) => {
    const g = new T.MeshStandardMaterial({ color: tint, roughness: 0.1, metalness: 0.1, transparent: true, opacity, side: T.DoubleSide, depthWrite: false });
    hk.shader(g, "hd-clear-" + key, `
      vec3 mn=hdAxis(inverseTransformDirection(normal,viewMatrix)),ray=hdRay();
      float fres=.045+.955*pow(1.-abs(dot(mn,ray)),4.);
      vec3 seen=hdStreet(hkPos,reflect(ray,mn));
      outgoingLight=mix(outgoingLight*.5,seen,clamp(fres*${shine.toFixed(2)}+.12,0.,1.));
      diffuseColor.a=clamp(${opacity.toFixed(2)}+fres*${(shine * 0.8).toFixed(2)},0.,.94);
    `, reflections.uniforms(), reflections.STREET);
    return g;
  };
  const clearGlass = clear("ground", 0.2, 0x5f8272, 1), upperGlass = clear("upper", 0.34, 0x4c5a5c, 1);
  const glassMesh = new T.Mesh(strip(wall, 0, 0.05, 0, 4.42), clearGlass);
  glassMesh.renderOrder = 2; podium.add(glassMesh);
  // Butt joints with glass fins behind, a shoe at the foot and a head channel.
  const finGlass = plain(0x7fa596, 0.2, 0.1, { transparent: true, opacity: 0.42 });
  for (let s = 0.2; s < full; s += 1.42) {
    const p = wall.find(q => q.s >= s);
    if (!p) continue;
    put(box(0.02, 4.4, 0.03, p.x, 2.24, p.z, -Math.atan2(p.nz, p.nx)), m.dark, podium, false);
    put(box(0.34, 4.4, 0.022, p.x + p.nx * -0.2, 2.24, p.z + p.nz * -0.2, -Math.atan2(p.nz, p.nx)), finGlass, podium, false);
  }
  put(strip(wall, 0.05, 0.02, 0.05, 0.1), m.dark, podium, false);
  put(strip(wall, 0.05, 0.1, -0.05, 0.1), m.dark, podium, false);
  put(strip(wall, 0.05, 4.36, 0.05, 4.62), m.lip);
  // A warm strip of stone follows the glass outside.
  put(strip(wall, 1.25, 0.05, 0.02, 0.05), plain(0xc7a988, 0.7), plaza);
  put(strip(wall, 1.32, 0.052, 1.25, 0.052), plain(0x6d655c, 0.7), plaza);
  // Framed double doors with long pulls.
  for (const s of doorAt) {
    const p = wall.reduce((a, b) => Math.abs(b.s - s) < Math.abs(a.s - s) ? b : a), turn = -Math.atan2(p.nz, p.nx) + Math.PI / 2;
    const off = (dx, y, dn, w, h, d, mat) => put(box(w, h, d, p.x + Math.cos(turn) * dx + p.nx * dn, y, p.z - Math.sin(turn) * dx + p.nz * dn, turn), mat);
    for (const dx of [-1.12, 1.12]) off(dx, 1.38, 0.08, 0.16, 2.72, 0.34, m.lip);
    off(0, 2.76, 0.08, 2.4, 0.18, 0.36, m.lip);
    off(0, 1.35, 0.06, 0.025, 2.6, 0.05, m.dark);
    for (const dx of [-0.1, 0.1]) off(dx, 1.25, 0.16, 0.035, 1.3, 0.035, m.bronze);
    off(0, 0.056, 0.75, 2.0, 0.012, 1.1, m.dark);
  }

  // ---- Inside: stone floor, fluted wall, reception, ceiling lights
  const plan = new T.Shape([...wall.map(p => new T.Vector2(p.x, -p.z)), new T.Vector2(-3, 17.2), new T.Vector2(-18.4, 17.2)]);
  const flat = (shape, y, down = false) => { const g = new T.ShapeGeometry(shape, 6); g.rotateX(-Math.PI / 2).translate(0, y, 0); return g; };
  const stoneTex = hk.canvas(512, 512, (c, w, h) => {
    const r = hk.rng(31); c.fillStyle = "#b3a998"; c.fillRect(0, 0, w, h);
    c.filter = "blur(7px)";
    for (let i = 0; i < 160; i++) { c.fillStyle = r() < 0.5 ? "rgba(206,196,180,.5)" : "rgba(140,128,112,.32)"; c.beginPath(); c.ellipse(r() * w, r() * h, 20 + r() * 70, 5 + r() * 14, r() * 3, 0, 7); c.fill(); }
    c.filter = "none"; c.strokeStyle = "rgba(120,110,98,.5)"; c.lineWidth = 1.5; c.strokeRect(0, 0, w, h);
  });
  stoneTex.wrapS = stoneTex.wrapT = T.RepeatWrapping; stoneTex.repeat.set(1 / 1.8, 1 / 1.8);
  // Polished stone mirrors the lit wall faintly: a warm sheen that grows at a low angle.
  const floorMat = new T.MeshStandardMaterial({ map: stoneTex, color: 0x9c9484, roughness: 0.25, side: T.DoubleSide, emissive: 0x8a7452, emissiveIntensity: 0.12 });
  hk.shader(floorMat, "hd-lobby-floor", `
    vec3 ray=hdRay();
    outgoingLight+=vec3(.15,.135,.1)*pow(1.-abs(ray.y),3.)*hkStrength;`, reflections.uniforms(), reflections.STREET);
  put(flat(plan, 0.05), floorMat, podium, false);
  const flute = path([[-6.4, -14.2], [-2.6, -11], [0.2, -8.6], [1.6, -5], [2.2, 0], [2.0, 5], [0.2, 8], [-4, 9.4], [-10, 9.6], [-17, 9]], 0.075);
  const fluteTex = hk.canvas(256, 256, (c, w, h) => {
    const r = hk.rng(12); c.fillStyle = "#8b9072"; c.fillRect(0, 0, w, h);
    for (let i = 0; i < 700; i++) { const v = r(); c.fillStyle = v < 0.5 ? "rgba(226,224,196,.12)" : "rgba(96,98,72,.1)"; c.fillRect(r() * w, 0, 1 + r() * 3, h); }
    const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, "rgba(238,232,196,.5)"); g.addColorStop(0.35, "rgba(226,232,196,.05)"); g.addColorStop(1, "rgba(60,54,40,.35)");
    c.fillStyle = g; c.fillRect(0, 0, w, h);
  });
  fluteTex.repeat.set(0.25, 1 / 4.4); fluteTex.wrapT = T.ClampToEdgeWrapping;
  const fluteMat = new T.MeshStandardMaterial({ map: fluteTex, color: 0x84856f, emissiveMap: fluteTex, emissive: 0xdcd3ac, emissiveIntensity: 0.24, roughness: 0.6, side: T.DoubleSide });
  put(loft(flute.map(p => { const o = 0.13 * Math.abs(Math.sin(p.s * Math.PI / 0.62)); return [[p.x + p.nx * o, 4.45, p.z + p.nz * o], [p.x + p.nx * o, 0.05, p.z + p.nz * o]]; }), flute.map(p => p.s)), fluteMat, podium, false);
  const lobbyCeiling = plain(0x6f6a5f, 0.8, 0, { emissive: 0xffe6bd, emissiveIntensity: 0.16 });
  put(flat(plan, 4.44), lobbyCeiling, podium, false);
  const lamps = [];
  for (let x = -12; x <= 7; x += 1.9) for (let z = -12.5; z <= 12; z += 1.9) {
    const q = wall.reduce((a, b) => Math.hypot(b.x - x, b.z - z) < Math.hypot(a.x - x, a.z - z) ? b : a);
    if ((x - q.x) * q.nx + (z - q.z) * q.nz < -0.7) lamps.push([x, 4.43, z]);
  }
  many(new T.CylinderGeometry(0.075, 0.075, 0.02, 10), m.glow, lamps);
  // Reception desk, its back panel, benches and planted bowls.
  const timber = plain(0x6e4d33, 0.5, 0, { emissive: 0x2c1a0c, emissiveIntensity: 0.6 }), pale = plain(0xe7e1d6, 0.4, 0, { emissive: 0x574c3c, emissiveIntensity: 0.4 });
  put(loft(path([[3.6, -8.4], [4.5, -6.2], [4.9, -3.8]], 0.3).map(p => [[p.x - 0.4 * p.nx, 1.08, p.z - 0.4 * p.nz], [p.x + 0.36 * p.nx, 1.08, p.z + 0.36 * p.nz], [p.x + 0.3 * p.nx, 0.05, p.z + 0.3 * p.nz], [p.x - 0.34 * p.nx, 0.05, p.z - 0.34 * p.nz], [p.x - 0.4 * p.nx, 1.08, p.z - 0.4 * p.nz]].flatMap(q => [q, q]))), pale);
  for (const [x, z, t] of [[3.62, -8.32, 0.42], [4.9, -3.86, 0.12]]) put(box(0.76, 1.03, 0.06, x, 0.565, z, t), pale);
  put(box(0.1, 1.5, 2.2, 2.55, 0.8, -6.1, 0.16), timber, podium, false);
  for (const [x, z, t] of [[4.9, 2.4, 0.1], [4.9, 5.2, -0.1], [0.4, -11.9, 0.9]]) { put(box(0.62, 0.42, 1.9, x, 0.27, z, t), pale); put(box(0.5, 0.03, 1.8, x, 0.495, z, t), timber); }
  // Bronze-lined doors at the south end, facing the drive.
  const bronzeDoor = plain(0x8a6c48, 0.34, 0.6, { emissive: 0x3a2814, emissiveIntensity: 0.7 });
  put(box(0.2, 4.4, 2.5, -3.02, 2.2, -16.1), m.dark);
  for (const z of [-16.75, -15.5]) { put(box(0.1, 2.75, 1.2, -2.9, 1.43, z), bronzeDoor); }
  for (const z of [-16.27, -15.98]) put(box(0.05, 1.1, 0.05, -2.78, 1.3, z), m.lip);
  put(box(0.5, 0.16, 2.7, -2.75, 2.92, -16.1), m.lip);

  // ---- Building core and the dark service wall on the east
  const corePanel = steel("core", 1.5, [2.4, 4.8], { tint: [0.3, 0.31, 0.32], blur: 0.2 });
  put(loft([[-18.62, 12.8], [-18.62, -17.4]].map(([x, z]) => [[x, 8.8, z], [x, 0.02, z]]), [0, 30.2]), corePanel);
  put(loft([-18.62, -5.2].map(x => [[x, 8.72, 12.9], [x, 0.02, 12.9]]), [0, 13.4]), corePanel);
  // The south face beside the bronze doors: steel panels on a granite foot, louvres and two flush service doors.
  put(loft([-18.62, -3.05].map(x => [[x, 4.6, -17.35], [x, 0.02, -17.35]]), [0, 15.6]), corePanel);
  put(box(15.5, 0.42, 0.2, -10.8, 0.23, -17.42), ctx.granite());
  for (const x of [-15.3, -7.0]) {
    put(box(3.6, 1.3, 0.1, x, 3.45, -17.4), m.dark);
    many(new T.BoxGeometry(3.5, 0.03, 0.1).rotateX(0.5), m.column, Array.from({ length: 14 }, (_, i) => [x, 2.88 + i * 0.09, -17.48]));
  }
  for (const x of [-11.7, -10.6]) {
    put(box(1.02, 2.3, 0.05, x, 1.2, -17.45), plain(0x55585a, 0.45, 0.5)); put(box(0.04, 0.34, 0.06, x + (x < -11 ? 0.38 : -0.38), 1.1, -17.5), m.lip);
  }

  // ---- Second-floor lobby glass, set back over the ground lobby, with its slab edge and lit rooms
  const up = path(kit.ground, 0.8), upper = new T.Mesh(strip(up, -0.55, 4.95, -0.55, 8.72), upperGlass);
  upper.renderOrder = 1; podium.add(upper);
  put(loft(up.map(p => [[p.x + 0.12 * p.nx, 4.6, p.z + 0.12 * p.nz], [p.x + 0.2 * p.nx, 4.78, p.z + 0.2 * p.nz], [p.x + 0.1 * p.nx, 4.95, p.z + 0.1 * p.nz], [p.x - 3 * p.nx, 4.97, p.z - 3 * p.nz]]), up.map(p => p.s)), m.lip);
  put(strip(up, -3.6, 4.97, -3.6, 8.72), fluteMat, podium, false);
  put(strip(up, -0.6, 4.98, -3.6, 4.98), floorMat, podium, false);
  for (let s = 0.4; s < up.at(-1).s; s += 1.6) { const p = up.find(q => q.s >= s); if (p) put(box(0.12, 3.76, 0.05, p.x - 0.55 * p.nx, 6.84, p.z - 0.55 * p.nz, -Math.atan2(p.nz, p.nx)), m.dark, podium, false); }

  // ---- Soffits. The low one flows from the walkway over the drive's turning circle to the lobby glass and
  // rises in a rounded lip where the space opens up to the bowl (2024-09 and 2025-08-27).
  const soffit = reflections.steel(new T.MeshStandardMaterial({ color: 0x3c3e40, map: ctx.white, roughness: 0.35, metalness: 0.85, side: T.DoubleSide }), {
    tint: [0.52, 0.515, 0.5], blur: 0.05, wave: 0.16, key: "podium-soffit", body: `
    // Everything below is mirrored: paving close by, warm light from the lobby on its side.
    vec3 rr=reflect(ray,mn);
    float gd=clamp(1.-hkPos.y/9.,0.,1.);
    float lob=smoothstep(13.,5.,hkPos.x)*smoothstep(-19.,-13.,hkPos.z);
    mir=mix(mir,vec3(.27,.26,.245)+.1*hdValue(rr.xz*7.+hkPos.xz*.6),.45*smoothstep(-.05,-.5,rr.y));
    mir+=vec3(.34,.2,.075)*lob*.6;
    mir=mix(mir,vec3(.09,.13,.045),.55*smoothstep(.45,.75,hdValue(vec2(rr.x*5.,rr.z*3.)+2.))*smoothstep(.12,-.12,rr.y)*smoothstep(-.6,-.2,rr.y));
    mir=mix(mir,mix(vec3(.60,.66,.70),vec3(.12,.19,.06),smoothstep(.35,.7,hdValue(hkPos.zx*vec2(.55,.12)+9.))),
      .45*(1.-lob)*smoothstep(-.55,-.95,mn.y)*smoothstep(.45,.75,hdValue(vec2(hkPos.x*.16+hkPos.z*.3,hkPos.z*.85-hkPos.x*.1))));
    mir*=.88;
    // Curving joints, about three metres apart.
    vec2 jq=vec2(hkPos.x+1.3*sin(hkPos.z*.22),hkPos.z+1.1*sin(hkPos.x*.25+1.));
    float jw=max(max(fwidth(jq.x),fwidth(jq.y)),1e-4);
    vec2 jd=abs(fract(jq/vec2(3.,2.6)+.5)-.5)*vec2(3.,2.6);
    mir*=.95+.1*hdHash(floor(jq/vec2(3.,2.6)+.5));
    mir*=1.-.85*(1.-smoothstep(.011,.016+jw,min(jd.x,jd.y)))*.026/(.026+jw);` });
  const rows = [], NX = 56, NZ = 26;
  const southEdge = x => -20.4 - 2.2 * smoothstep(14, 21.6, x);
  const northEdge = x => x > 7.4 ? -8.4 - 3 * smoothstep(12, 21.6, x) ** 2 : x > -2.6 ? kitEdge(x) : -17.2;
  // The sheet starts hidden above the belly of the walkway, then sags towards the drive.
  const soffitY = (x, z) => {
    const free = smoothstep(7.2, 8.2, x), away = smoothstep(1.4, 5, z - southEdge(x));
    return 4.54 - away * (0.5 * free * Math.exp(-(((x - 14) / 5) ** 2) - ((z + 13) / 3.4) ** 2) + 0.05 * (1 + Math.sin(x * 0.5)));
  };
  function kitEdge(x) { let z = -14.4; for (const p of wall) if (p.z < -4 && Math.abs(p.x - x) < 0.25) z = p.z + 0.3; return z; }
  for (let i = 0; i <= NX; i++) {
    const x = 21.6 - 40.4 * i / NX, a = southEdge(x), b = northEdge(x), row = [], free = smoothstep(7.2, 8.2, x);
    for (let j = 0; j <= NZ; j++) {
      const z = a + (b - a) * j / NZ; row.push([x, soffitY(x, z), z]);
    }
    const e = row.at(-1)[1], z = row.at(-1)[2];
    for (let k = 1; k <= 8; k++) { const t = k / 8 * Math.PI * 0.94; row.push([x, e + free * 0.62 * (1 - Math.cos(t)) , z + free * 0.72 * Math.sin(t)]); }
    row.push([x, e + free * 1.25, z - free * 2.2]);
    rows.push(row);
  }
  put(loft(rows), soffit);
  put(loft(rows[0].slice(0, NZ + 1).map(([x, y, z]) => Array.from({ length: 9 }, (_, k) => { const t = k / 8 * Math.PI; return [x + 0.5 * Math.sin(t), y + 0.45 * (1 - Math.cos(t)), z]; }))), soffit);
  const slots = [];
  for (const [x, z] of [[19.4, -18.4], [17, -19.4], [13.8, -17.8], [10.8, -17.2], [7.9, -16.9], [5, -17.4], [2, -17.7], [-1, -18.2], [19.2, -14.6], [16.2, -15.2], [12.9, -14.2], [9.6, -13.2], [15.2, -12], [11.6, -10.8], [-6, -18.8], [-10, -18.8], [-14, -18.6]]) {
    slots.push([x, soffitY(x, z) - 0.02, z, 0.25]);
  }
  many(new T.BoxGeometry(0.62, 0.05, 0.09), m.glow, slots);
  // The high soffit: the closed underside of the glass bowl, over the drive and the north entrance.
  const ringAt = (y, out, n = 96) => Array.from({ length: n }, (_, i) => tierSurfaceXY(1, i / n, y, out));
  put(flat(new T.Shape(ringAt(8.85, -0.12).map(([x, z]) => new T.Vector2(x, -z))), 8.76), soffit);
  const high = [];
  for (const [x, z] of [[14, -3], [14.4, 1.5], [14, 6], [12.6, 10.5], [9, 15.4], [5, 16.2], [0, 16.4], [-5, 16.4], [11, 13.6], [12.4, -6.2]]) high.push([x, 8.73, z, 0.8]);
  many(new T.BoxGeometry(0.8, 0.05, 0.1), m.glow, high);

  // ---- Dark piers beside the drive
  const pierMat = steel("pier", 9, [], { tint: [0.24, 0.25, 0.265], blur: 0.2 });
  const pier = (x, z, w, d, y1, turn) => put(new T.ExtrudeGeometry(ctx.kitRound(w, d, 0.32), { depth: y1, bevelEnabled: false, curveSegments: 5 }).rotateX(-Math.PI / 2).rotateY(turn).translate(x, 0.02, z), pierMat);
  pier(20.3, -13.8, 1.4, 2.4, 4.7, 0); pier(18.95, -4.8, 1.2, 2.1, 11.6, 0); pier(18.9, 11, 1.2, 2.1, 11.4, 0);
  pier(-13.2, 16.9, 1.2, 1.2, 8.8, 0);

  // ---- The enclosed escalator climbing west from the garden entrance to the third floor (2024-09, 2025-08-27)
  {
    const [x0, x1, z] = [-5.2, 9.4, 15.9], rows = [], us = [];
    for (let i = 0; i <= 14; i++) {
      const f = i / 14, x = x0 + (x1 - x0) * f, y = 0.05 + 9.0 * f, row = [];
      for (let k = 0; k <= 16; k++) { const a = k / 16 * Math.PI * 2 + Math.PI / 4, e = 0.42; row.push([x, Math.max(0.03, y + 0.35 + 1.05 * Math.sign(Math.sin(a)) * Math.abs(Math.sin(a)) ** e), z + 1.15 * Math.sign(Math.cos(a)) * Math.abs(Math.cos(a)) ** e]); }
      rows.push(row); us.push(f * 17);
    }
    // Closed belly; the upper half of the tube is glass-sided at the foot.
    put(loft(rows.map(r => r.slice(6, 15)), us), soffitTrim());
    for (const dz of [-1.12, 1.12]) {
      put(loft(rows.map((r, i) => { const x = x0 + (x1 - x0) * i / 14, y = 0.05 + 9.0 * i / 14; return [[x, y + 0.2, z + dz], [x, Math.min(8.75, y + 1.25), z + dz]]; }), us), shared.glassRailMat, podium, false);
      put(bar(rows.map((r, i) => [x0 + (x1 - x0) * i / 14, Math.min(8.75, 0.05 + 9.0 * i / 14 + 1.28), z + dz]), 0.045), m.dark);
      put(loft(rows.map((r, i) => { const x = x0 + (x1 - x0) * i / 14, y = 0.05 + 9.0 * i / 14; return [[x, y + 0.24, z + dz * 0.93], [x, y + 0.3, z + dz * 0.93]]; })), m.glow, podium, false);
    }
    const steps = [];
    for (let i = 0; i < 40; i++) { const f = (i + 0.5) / 40; steps.push([x0 + (x1 - x0) * f, 0.13 + 9.0 * f, z - 0.55], [x0 + (x1 - x0) * f, 0.13 + 9.0 * f, z + 0.55]); }
    many(new T.BoxGeometry(0.36, 0.2, 0.95), m.dark, steps);
    put(box(1.6, 0.03, 2.3, x0 - 0.7, 0.05, z), m.lip);
  }
  function soffitTrim() { return ctx.m.trim ??= steel("trim", 1.9, [1.6], { tint: [0.6, 0.585, 0.56] }); }

  // ---- Bollards along the glass
  many(new T.CylinderGeometry(0.075, 0.075, 1.05, 12).translate(0, 0.52, 0), m.lip, [[5.2, -15.0], [7.8, -12.0], [9.1, -7.4], [9.9, -1.2], [10.3, 4], [2.4, -16.4], [-0.6, -16.3]].map(([x, z]) => [x, 0.03, z]), plaza, true);

  return { setNight(isNight) {
    fluteMat.emissiveIntensity = isNight ? 0.95 : 0.24; floorMat.emissiveIntensity = isNight ? 0.5 : 0.12; lobbyCeiling.emissiveIntensity = isNight ? 0.7 : 0.16;
  } };
};
