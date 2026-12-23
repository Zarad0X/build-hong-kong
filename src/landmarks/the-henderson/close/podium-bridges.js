// The Henderson, close range: footbridges, the south stairs, the name box over the garden entrance,
// the portal leg with its discs and way signs. Lines follow OpenStreetMap ways 107361340, 1304800757-60 and
// 1194282629, corrected by photographs of 2025-03 to 2025-08. The round stair still mapped north of the
// name box (way 242113705) is gone in the photograph of 2025-03-28, so it is not modelled.
window.buildTheHendersonBridges = function(ctx) {
  const { T, hk, groups, kit, m, plain, put, box, bar, many, strip, steel, kitRound } = ctx;
  const { bridges, podium, plaza } = groups, { path, loft, Y } = kit;
  const paint = plain(0xe4e6e4, 0.5, 0.05), concreteTex = hk.canvas(512, 512, (c, w, h) => {
    const r = hk.rng(66); c.fillStyle = "#b9b1a3"; c.fillRect(0, 0, w, h);
    c.filter = "blur(9px)";
    for (let i = 0; i < 90; i++) { c.fillStyle = r() < 0.5 ? "rgba(214,206,190,.5)" : "rgba(140,130,116,.13)"; c.beginPath(); c.ellipse(r() * w, r() * h, 12 + r() * 60, 12 + r() * 50, r() * 3, 0, 7); c.fill(); }
    c.filter = "none";
    for (let i = 0; i < 9000; i++) { c.fillStyle = r() < 0.5 ? "rgba(90,80,66,.14)" : "rgba(238,230,214,.16)"; c.fillRect(r() * w, r() * h, 1 + r() * 2, 1 + r() * 2); }
    c.strokeStyle = "rgba(84,74,60,.35)"; c.lineWidth = 1.5; c.strokeRect(0, 0, w, h);
  });
  concreteTex.wrapS = concreteTex.wrapT = T.RepeatWrapping; concreteTex.repeat.set(0.3, 0.3);
  const concrete = new T.MeshStandardMaterial({ map: concreteTex, color: 0xf1ebdf, roughness: 0.88, side: T.DoubleSide });
  // Texture coordinates in metres from the dominant face direction, for solids in cast concrete.
  const metres = geometry => {
    const g = geometry.index ? geometry.toNonIndexed() : geometry, p = g.attributes.position, uv = new Float32Array(p.count * 2), a = new T.Vector3(), b = new T.Vector3(), c = new T.Vector3();
    for (let i = 0; i < p.count; i += 3) {
      a.fromBufferAttribute(p, i); b.fromBufferAttribute(p, i + 1).sub(a); c.fromBufferAttribute(p, i + 2).sub(a);
      const n = b.cross(c), x = Math.abs(n.x), y = Math.abs(n.y), z = Math.abs(n.z);
      for (let k = i; k < i + 3; k++) { uv[k * 2] = x > z && x > y ? p.getZ(k) : p.getX(k); uv[k * 2 + 1] = y > x && y > z ? p.getZ(k) : p.getY(k); }
    }
    g.setAttribute("uv", new T.BufferAttribute(uv, 2)); return g;
  };
  const roofGlass = plain(0xcfdcdd, 0.25, 0.05, { transparent: true, opacity: 0.55 });

  // A covered footbridge: arched deck, railings of upright bars, posts and a thin roof.
  function covered(points, { width = 3, body = paint, roof = paint, every = 2.9, deep = 0.85 }) {
    const line = path(points, 0.7), end = line.at(-1).s, half = width / 2, us = line.map(p => p.s);
    const shape = q => loft(line.map(p => q.map(([o, y]) => [p.x + p.nx * o, y, p.z + p.nz * o])), us);
    const lo = Y.deck - deep;
    // The concrete deck has square arrises (each corner listed twice) and a narrower beam below.
    const hard = list => list.flatMap(p => [p, p]);
    if (body === concrete) put(shape(hard([[-half, Y.deck + 0.16], [-half, Y.deck - 0.34], [-half + 0.42, Y.deck - 0.42], [-half + 0.5, lo], [half - 0.5, lo], [half - 0.42, Y.deck - 0.42], [half, Y.deck - 0.34], [half, Y.deck + 0.16], [half - 0.16, Y.deck + 0.16], [half - 0.16, Y.deck + 0.02]])), body, bridges);
    else put(shape([[-half, Y.deck + 0.12], [-half - 0.05, Y.deck], [-half - 0.02, Y.deck - 0.3], [-half + 0.35, lo + 0.12], [-half + 0.9, lo], [half - 0.9, lo], [half - 0.35, lo + 0.12], [half + 0.02, Y.deck - 0.3], [half + 0.05, Y.deck], [half, Y.deck + 0.12], [half - 0.16, Y.deck + 0.12], [half - 0.16, Y.deck + 0.02]]), body, bridges);
    put(strip(line, half - 0.16, Y.deck + 0.02, -half, Y.deck + 0.02), m.deck, bridges);
    put(shape([[-half - 0.35, 8.36], [-half - 0.38, 8.46], [-half - 0.3, 8.56], [0, 8.68], [half + 0.3, 8.56], [half + 0.38, 8.46], [half + 0.35, 8.36], [0, 8.4], [-half - 0.35, 8.36]]), roof, bridges);
    if (roof !== paint) for (const o of [-half - 0.36, half + 0.36]) put(bar(line.filter((_, i) => i % 3 === 0 || i === line.length - 1).map(p => [p.x + p.nx * o, 8.46, p.z + p.nz * o]), 0.09), paint, bridges);
    const bars = [], posts = [];
    for (const k of [-1, 1]) {
      const o = k * (half - 0.08), at = (p, y) => [p.x + p.nx * o, y, p.z + p.nz * o];
      for (const y of [Y.deck + 0.26, Y.deck + 1.12]) put(bar(line.filter((_, i) => i % 2 === 0 || i === line.length - 1).map(p => at(p, y)), y > 6.4 ? 0.04 : 0.025), paint, bridges);
      for (let s = 0.1; s < end; s += 0.135) { const j = line.findIndex(p => p.s >= s), a = line[Math.max(0, j - 1)], b = line[Math.max(1, j)], f = (s - a.s) / (b.s - a.s || 1); bars.push([a.x + (b.x - a.x) * f + a.nx * o, Y.deck + 0.69, a.z + (b.z - a.z) * f + a.nz * o]); }
      const n = Math.max(1, Math.round((end - 0.4) / every));
      for (let i = 0; i <= n; i++) { const p = line.reduce((q, v) => Math.abs(v.s - 0.2 - i / n * (end - 0.4)) < Math.abs(q.s - 0.2 - i / n * (end - 0.4)) ? v : q); posts.push([...at(p, 7.05), -Math.atan2(p.nz, p.nx)]); }
    }
    many(new T.BoxGeometry(0.022, 0.86, 0.022), paint, bars, bridges);
    many(new T.BoxGeometry(0.16, 2.8, 0.13), paint, posts, bridges, true);
    // Light fittings under the deck and the roof.
    for (let s = 2; s < end - 1; s += 4.4) { const p = line.find(q => q.s >= s), turn = -Math.atan2(p.nz, p.nx); put(box(0.5, 0.1, 0.24, p.x, lo - 0.04, p.z, turn), paint, bridges, false); put(box(0.14, 0.05, 1.1, p.x, 8.37, p.z, turn), m.glow, bridges, false); }
    return line;
  }
  const pier = (x, z, r, top, material, cap = 0) => {
    put(new T.CylinderGeometry(r, r * 1.02, top, 28).translate(x, top / 2 + 0.02, z), material, bridges);
    if (cap) put(new T.CylinderGeometry(cap, r, 0.55, 28).translate(x, top - 0.27, z), material, bridges);
    put(new T.CylinderGeometry(r * 1.35, r * 1.4, 0.12, 28).translate(x, 0.07, z), ctx.granite(), bridges);
  };
  // The white bridge to Chater Garden, west of the name box.
  covered([[15.3, 27.7], [20, 27.7], [25.4, 28.2], [31.5, 29.9], [38.6, 32.1]], { deep: 0.95 });
  pier(17.7, 27.7, 0.5, 4.75, paint); pier(25.6, 28.2, 0.5, 4.75, paint); pier(37.4, 31.75, 0.5, 4.75, paint);
  put(box(0.3, 0.12, 0.3, 38.6, Y.deck, 32.1), paint, bridges);
  // The older concrete bridge south-west, on fluted round piers with flared heads, and the arm over Murray Road.
  covered([[22.55, -24.9], [24.4, -28.4], [26.3, -32.2], [27.4, -34.4]], { width: 3.1, body: concrete, roof: roofGlass, deep: 1.05 });
  covered([[29.6, -34.5], [22, -34.75], [13, -34.95], [9, -34.6], [6.6, -33.3], [-2.5, -26.35]], { width: 2.9, body: concrete, roof: concrete, deep: 1.05 });
  const fluted = (x, z, top) => {
    const rows = [[0, 0.66], [top - 0.75, 0.62], [top - 0.5, 0.68], [top - 0.22, 0.88], [top, 1.05]].map(([y, r]) => Array.from({ length: 97 }, (_, i) => { const a = i / 96 * Math.PI * 2, q = r * (1 - 0.055 * Math.abs(Math.sin(a * 12)) ** 0.7); return [x + Math.cos(a) * q, y + 0.02, z + Math.sin(a) * q]; }));
    put(metres(loft(rows, null, true)), concrete, bridges);
  };
  fluted(23.1, -25.9, 4.62); fluted(27.2, -36.2, 4.62); fluted(9.4, -36.4, 4.62);
  for (const [x, z] of [[27.2, -35.6], [9.4, -35.7]]) put(metres(box(1.5, 0.5, 3.1, x, 4.38, z)), concrete, bridges);
  // Plain posts where the stainless walkway runs on over the east drive.
  const post = steel("post", 9, [], { tint: [0.5, 0.5, 0.5] });
  for (const [x, z, w] of [[-42.2, 19.3, 0.9], [-30.6, 19.3, 0.9], [-35.7, -23.9, 0.8], [-27.6, -20.1, 0.9], [19.1, -19.2, 0.62]])
    put(new T.ExtrudeGeometry(kitRound(w, w * 0.8, 0.16), { depth: 4.6, bevelEnabled: false, curveSegments: 4 }).rotateX(-Math.PI / 2).translate(x, 0.02, z), post, bridges);

  // ---- South stairs: a flight, a landing, a second flight and the upper landing; mint railings
  {
    const mint = plain(0x9fc9c0, 0.45, 0.15), side = plain(0xc3cdd0, 0.6), z = -26.35, half = 1.15, rise = (Y.deck - 0.02) / 36, tread = 0.29;
    let x = 14.6, y = 0.02; const nose = [[x, y]], under = [];
    const steps = [], flight = n => { for (let i = 0; i < n; i++) { y += rise; steps.push([x - tread / 2, y - rise / 2, z]); x -= tread; nose.push([x, y]); } };
    flight(14); x -= 1.7; nose.push([x, y]); flight(14); x -= 1.7; nose.push([x, y]); flight(8);
    const top = x; nose.push([-3.6, y]);
    many(new T.BoxGeometry(tread + 0.02, rise, half * 2), concrete, steps, bridges, true);
    const shape = new T.Shape(); shape.moveTo(14.9, 0.02); nose.forEach(([a, b]) => shape.lineTo(a, b - 0.05));
    shape.lineTo(-3.6, Y.deck - 0.5); [...nose].reverse().slice(1).forEach(([a, b]) => shape.lineTo(a - 0.25, Math.max(0.02, b - 0.55))); shape.closePath();
    put(metres(new T.ExtrudeGeometry(shape, { depth: half * 2 - 0.24, bevelEnabled: false }).translate(0, 0, z - half + 0.12)), concrete, bridges);
    // Stringers stand a little above the treads.
    for (const k of [-1, 1]) {
      const zz = z + k * half;
      put(loft(nose.map(([a, b]) => [[a, b + 0.14, zz - k * 0.06], [a, b + 0.14, zz + k * 0.06], [a - 0.1, Math.max(0.02, b - 0.42), zz + k * 0.06], [a - 0.1, Math.max(0.02, b - 0.42), zz - k * 0.06], [a, b + 0.14, zz - k * 0.06]].flatMap(p => [p, p]))), side, bridges);
      const rail = nose.filter((_, i) => i % 3 === 0 || i === nose.length - 1);
      for (const [dy, r] of [[1.12, 0.032], [0.28, 0.02]]) put(new T.TubeGeometry(new T.CatmullRomCurve3(nose.map(([a, b]) => new T.Vector3(a, b + dy, zz)), false, "centripetal"), nose.length, r, 6, false), mint, bridges);
      put(new T.TubeGeometry(new T.CatmullRomCurve3(nose.map(([a, b]) => new T.Vector3(a, b + 0.92, zz - k * 0.1)), false, "centripetal"), nose.length, 0.026, 6, false), mint, bridges);
      const bars = [], posts = [];
      for (let i = 0; i + 1 < nose.length; i++) { const [a, b] = nose[i], [c, d] = nose[i + 1], n = Math.max(1, Math.round((a - c) / 0.145)); for (let j = 0; j < n; j++) bars.push([a + (c - a) * (j + 0.5) / n, b + (d - b) * (j + 0.5) / n + 0.7, zz]); if (i % 5 === 0) posts.push([a, b + 0.58, zz]); }
      many(new T.BoxGeometry(0.018, 0.84, 0.018), mint, bars, bridges); many(new T.BoxGeometry(0.05, 1.12, 0.05), mint, posts, bridges);
    }
    // Landing walls down to the pavement.
    for (const [a, b, h] of [[8.9, 1.5, 2.1], [3.1, 1.5, 4.3], [-1.6, 1.2, 4.9]]) put(metres(box(b, h, half * 1.7, a, h / 2 + 0.02, z)), concrete, bridges);
    many(new T.BoxGeometry(0.05, 1.12, 0.05), mint, [[-3.55, Y.deck + 0.56, z - half], [-3.55, Y.deck + 0.56, z], [-3.55, Y.deck + 0.56, z + half]], bridges);
    put(box(0.05, 0.05, half * 2, -3.55, Y.deck + 1.12, z), mint, bridges); put(box(0.05, 0.05, half * 2, -3.55, Y.deck + 0.3, z), mint, bridges);
    void top; void under;
  }

  // ---- The name box over the garden entrance, on dark round columns (2025-05-14; faces north and east)
  const taupe = plain(0x807b76, 0.5, 0.25), low = plain(0x6a6662, 0.5, 0.25);
  const bx = [3.9, 15.4], bz = [26.0, 28.9], by = [4.55, 9.05];
  put(new T.ExtrudeGeometry(kitRound(bx[1] - bx[0], bz[1] - bz[0], 0.12), { depth: by[1] - by[0] - 0.75, bevelEnabled: true, bevelSize: 0.03, bevelThickness: 0.03, bevelSegments: 1, curveSegments: 3 }).rotateX(-Math.PI / 2).translate((bx[0] + bx[1]) / 2, by[0] + 0.78, (bz[0] + bz[1]) / 2), taupe);
  put(box(bx[1] - bx[0] - 0.1, 0.72, bz[1] - bz[0] - 0.1, (bx[0] + bx[1]) / 2, by[0] + 0.36, (bz[0] + bz[1]) / 2), low);
  put(box(bx[1] - bx[0] - 0.02, 0.025, bz[1] - bz[0] + 0.02, (bx[0] + bx[1]) / 2, by[0] + 0.735, (bz[0] + bz[1]) / 2), m.dark);
  // Its lined underside with downlights.
  put(box(bx[1] - bx[0] - 0.3, 0.03, bz[1] - bz[0] - 0.3, (bx[0] + bx[1]) / 2, by[0] - 0.02, (bz[0] + bz[1]) / 2), plain(0x8b8782, 0.6, 0, { emissive: 0x4a4641, emissiveIntensity: 0.6 }));
  many(new T.CylinderGeometry(0.08, 0.08, 0.02, 12), m.glow, [5.3, 8.4, 11, 14].flatMap(x => [26.7, 28.2].map(z => [x, by[0] - 0.045, z])));
  for (const x of [7.75, 11.55]) for (const y of [7.2]) put(box(0.015, 3.72, 2.965, x, y, 27.45), low);
  for (const x of [7.3, 12.6]) put(new T.CylinderGeometry(0.46, 0.46, 4.6, 28).translate(x, 2.3, 27.4), plain(0x6f6d69, 0.55, 0.15));
  // The passage from the walkway's mouth into the box.
  for (const x of [12.2, 14.9]) put(box(0.18, 3.4, 4.4, x, 7.1, 24), taupe);
  put(box(2.9, 0.4, 4.6, 13.55, 5.42, 24.1), low); put(box(2.9, 0.3, 4.6, 13.55, 8.85, 24.1), taupe);
  const lettering = (text, w, h, size, colour, paintMore) => hk.canvas(w, h, c => {
    c.clearRect(0, 0, w, h); c.fillStyle = colour; c.textAlign = "center"; c.textBaseline = "middle"; c.font = `400 ${size}px "Avenir Next", "Helvetica Neue", Arial, sans-serif`;
    if ("letterSpacing" in c) c.letterSpacing = Math.round(size * 0.045) + "px";
    c.fillText(text, w / 2, h / 2); if (paintMore) paintMore(c, w, h);
  });
  const nameTex = lettering("The Henderson", 1024, 192, 132, "#fbf8f2");
  const nameMat = new T.MeshStandardMaterial({ map: nameTex, transparent: true, depthWrite: false, emissive: 0xffffff, emissiveMap: nameTex, emissiveIntensity: 0.55, polygonOffset: true, polygonOffsetFactor: -2 });
  const name1 = new T.Mesh(new T.PlaneGeometry(3.75, 0.7), nameMat); name1.position.set(9.0, 7.35, bz[1] + 0.045); podium.add(name1);
  const name2 = new T.Mesh(new T.PlaneGeometry(2.2, 0.41), nameMat); name2.position.set(bx[0] - 0.045, 7.35, 27.45); name2.rotation.y = -Math.PI / 2; podium.add(name2);

  // ---- The portal leg at the north-east corner: it grows out of the walkway's belly (2025-05-14)
  const leg = new T.Shape();
  leg.moveTo(-0.95, 0.02); leg.lineTo(0.95, 0.02); leg.lineTo(0.95, 5.0); leg.quadraticCurveTo(0.95, 5.8, 0.2, 5.8);
  leg.lineTo(-0.2, 5.8); leg.quadraticCurveTo(-0.95, 5.8, -0.95, 5.0); leg.closePath();
  // The concave web that carries the leg into the belly.
  const web = new T.Shape(); web.moveTo(-0.85, 2.9); web.bezierCurveTo(-0.95, 3.9, -1.5, 4.45, -2.7, 4.56); web.lineTo(-2.7, 4.62); web.lineTo(-0.85, 4.72); web.closePath();
  const legTurn = -0.1, legAt = [-20.0, 21.12], legSteel = steel("leg", 2.05, [], { tint: [0.6, 0.595, 0.585], blur: 0.14 });
  put(new T.ExtrudeGeometry(leg, { depth: 0.55, bevelEnabled: true, bevelSize: 0.2, bevelThickness: 0.28, bevelSegments: 5, curveSegments: 10 }).translate(0, 0, -0.27).rotateY(legTurn).translate(legAt[0], 0, legAt[1]), legSteel);
  put(new T.ExtrudeGeometry(web, { depth: 0.7, bevelEnabled: true, bevelSize: 0.06, bevelThickness: 0.08, bevelSegments: 3, curveSegments: 12 }).translate(0, 0, -1.0).rotateY(legTurn).translate(legAt[0], 0, legAt[1]), legSteel);
  const icons = hk.canvas(512, 1024, (c, w, h) => {
    c.clearRect(0, 0, w, h); c.strokeStyle = c.fillStyle = "rgba(244,244,240,.95)"; c.lineWidth = 11; c.lineJoin = c.lineCap = "round";
    const arrow = (x, y, s, flip = 1) => { c.beginPath(); c.moveTo(x, y + 74 * s * flip); c.lineTo(x, y - 74 * s * flip); c.moveTo(x - 46 * s, y - 26 * s * flip); c.lineTo(x, y - 74 * s * flip); c.lineTo(x + 46 * s, y - 26 * s * flip); c.stroke(); };
    const car = (x, y, taxi) => {
      c.beginPath(); c.moveTo(x - 66, y + 40); c.lineTo(x - 66, y); c.lineTo(x - 42, y - 44); c.lineTo(x + 42, y - 44); c.lineTo(x + 66, y); c.lineTo(x + 66, y + 40); c.closePath(); c.moveTo(x - 60, y); c.lineTo(x + 60, y); c.stroke();
      for (const k of [-38, 38]) { c.beginPath(); c.arc(x + k, y + 20, 9, 0, 7); c.fill(); c.fillRect(x + k - 13, y + 42, 26, 20); }
      if (taxi) c.fillRect(x - 24, y - 66, 48, 15);
    };
    arrow(150, 640, 1); c.globalAlpha = 0.6; arrow(330, 612, 0.62, -1); arrow(400, 612, 0.62); c.globalAlpha = 1; car(150, 800, false); c.globalAlpha = 0.65; car(368, 800, true);
    // Etched marks higher up: a ring and a triangle.
    c.globalAlpha = 0.22; c.lineWidth = 16; c.beginPath(); c.arc(130, 130, 72, 0, 7); c.stroke(); c.beginPath(); c.moveTo(130, 330); c.lineTo(214, 470); c.lineTo(46, 470); c.closePath(); c.stroke();
  });
  const iconMat = new T.MeshBasicMaterial({ map: icons, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 });
  const iconMesh = new T.Mesh(new T.PlaneGeometry(1.25, 2.5).translate(0.02, 2.15, 0.575).rotateY(legTurn).translate(legAt[0], 0, legAt[1]), iconMat); podium.add(iconMesh);
  // Behind it: the dark glazed entrance to the lifts and car park under a polished rounded hood.
  const night = steel("night", 1.4, [], { tint: [0.16, 0.17, 0.18], blur: 0.05 });
  put(loft([[-20.4, 17.9], [-13.4, 17.6]].map(([x, z]) => [[x, 4.5, z], [x, 0.02, z]]), [0, 7]), night);
  put(loft(path([[-22.4, 18.7], [-19, 18.6], [-15.5, 18.3], [-13, 18.1]], 0.4).map(p => Array.from({ length: 13 }, (_, k) => { const a = k / 12 * Math.PI * 2; return [p.x + p.nx * Math.cos(a) * 0.62, 3.95 + Math.sin(a) * 0.5, p.z + p.nz * Math.cos(a) * 0.62]; }))), m.lip);
  const board = lettering("The Henderson", 512, 1024, 44, "#ece6d8", (c, w) => { c.clearRect(0, 0, w, 400); c.font = "400 30px 'PingFang TC', sans-serif"; ["停車場  Car Park", "寫字樓大堂  Office Lobby", "行人天橋  Footbridge"].forEach((t, i) => { c.fillText(t, w / 2, 660 + i * 92); }); });
  const boardMesh = new T.Mesh(new T.PlaneGeometry(1.1, 2.2), new T.MeshBasicMaterial({ map: board, transparent: true, depthWrite: false })); boardMesh.position.set(-18.4, 1.6, 17.95); podium.add(boardMesh);
  // The cluster of small steel discs hanging in a drift below the belly.
  {
    const r = hk.rng(1408), discs = [], stems = [];
    for (let i = 0; i < 17; i++) for (let j = 0; j < 5; j++) {
      const x = -22.4 - i * 0.44 - (j % 2) * 0.22, z = 20.35 - j * 0.42 + 0.42 * Math.sin(i * 0.42) + (r() - 0.5) * 0.12;
      if (z > 20.7 || z < 18.1 || (i > 12 && j > 16 - i)) continue;
      const drop = 0.3 + 0.16 * Math.sin(i * 0.55 + j) + r() * 0.1;
      discs.push([x, 4.5 - drop, z, 0, 1, (r() - 0.5) * 0.16]); stems.push([x, 4.5 - drop / 2, z, 0, drop]);
      if (r() < 0.5) discs.push([x + 0.05, 4.5 - drop * 0.45, z + 0.04]);
    }
    many(new T.CylinderGeometry(0.155, 0.145, 0.035, 18), plain(0xd8d3c8, 0.45, 0.1, { emissive: 0x6a6459, emissiveIntensity: 0.5 }), discs, bridges); many(new T.CylinderGeometry(0.018, 0.018, 1, 6), m.dark, stems, bridges);
  }
  // Low stainless canopy over the steps beside the north-east column (2025-08-27, two views).
  {
    const line = path([[-17.6, 24.2], [-14, 24.4], [-11.4, 24.6], [-10.5, 24.65]], 0.35), end = line.at(-1).s;
    const row = (p, x, z, tx, tz, y, nose) => Array.from({ length: 17 }, (_, k) => { const a = k / 16 * Math.PI * 2, e = 0.6, c = Math.sign(Math.cos(a)) * Math.abs(Math.cos(a)) ** e, s = Math.sign(Math.sin(a)) * Math.abs(Math.sin(a)) ** e; return [x + p.nx * c * 1.05 + tx * s * 0.2, y + s * nose, z + p.nz * c * 1.05 + tz * s * 0.2]; });
    const rows = line.filter(p => p.s < end - 0.75).map(p => row(p, p.x, p.z, 0, 0, 2.45, 0.2)), q = line.at(-1);
    for (let i = 0; i <= 8; i++) { const a = i / 8 * Math.PI / 2, x = q.x - 0.7 + Math.sin(a) * 0.7, y = 2.45 - 0.7 + Math.cos(a) * 0.7; rows.push(row(q, x, q.z, Math.sin(a), 0, y, 0.2 * Math.cos(a) + 0.02)); }
    rows.push(row(q, q.x, q.z, 1, 0, 0.04, 0.02));
    put(loft(rows), m.lip);
    put(loft([-17.3, -11.2].map(x => [[x, 2.35, 23.45], [x, 0.02, 23.45]]), [0, 6.1]), night);
    for (const z of [23.7, 25.2]) { put(bar([[-17.8, 0.95, z], [-15.6, 0.95, z], [-13, 0.95, z]], 0.028), m.bronze); for (const x of [-17.7, -15.6, -13.2]) put(box(0.04, 0.95, 0.04, x, 0.49, z), m.bronze); }
  }
  return { setNight(isNight) { nameMat.emissiveIntensity = isNight ? 1.5 : 0.55; } };
};
