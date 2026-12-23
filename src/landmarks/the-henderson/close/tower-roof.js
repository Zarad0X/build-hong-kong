// The Henderson, close range: the roof, after the Lands Department's orthophoto. The west half is the
// ribbed skylight over Cloud 39 in three vaults, with an open terrace cut across the north-west corner;
// a plant trench with the facade crane runs down the middle; the east half is paved and planted.
window.buildTheHendersonRoof = function({ T, hk, groups, mats, petals, shared, glass, steps, add }) {
  const { roof } = groups;
  const { turfMat, darkInteriorMat } = mats;
  const { PETALS, petalPoint, joinSheets, addPolySlab } = petals;
  const petal = id => PETALS.find(p => p.id === id), last = p => p.pieces.at(-1);
  const V = (x, y, z) => new T.Vector3(x, y, z);
  const metal = new T.MeshStandardMaterial({ color: 0x55585b, roughness: 0.35, metalness: 0.6 });
  shared.reflections.steel(metal, { key: "plain", tint: [0.34, 0.34, 0.345], blur: 0.3, wave: 0 });
  const box = (w, h, d, x, y, z, mat, ry = 0) => { const m = add(roof, new T.BoxGeometry(w, h, d), mat); m.position.set(x, y, z); m.rotation.y = ry; return m; };
  const DECK = 177.6;
  const paving = new T.MeshStandardMaterial({ color: 0x77756f, roughness: 0.9 });
  hk.shader(paving, "hd-roofpaving-v1", `
    vec2 rp=hkPos.xz/vec2(1.2,.6),rw=fwidth(rp),rk=min(fract(rp),1.-fract(rp));
    float rh=fract(sin(dot(floor(rp),vec2(127.1,311.7)))*43758.5);
    outgoingLight*=(.88+.2*rh)*(1.-.4*max(1.-smoothstep(.015,.02+rw.x,rk.x),1.-smoothstep(.02,.03+rw.y,rk.y)));`);
  const outline = [];
  for (const p of PETALS) for (let i = 0; i < 12; i++) { const q = petalPoint(p, last(p), p.panes * i / 12, 178.5, -0.3); outline.push([q[0], q[2]]); }
  addPolySlab(roof, outline, DECK - 0.5, DECK, paving, false);
  // Inner face of the parapets, so the terraces are not looked at through one-sided glass.
  const inner = [];
  for (const p of PETALS) {
    const g = { pos: [], uv: [], idx: [] }, n = p.panes, end = p.top - 0.05;
    for (let i = 0; i <= n * 2; i++) {
      const s = i / 2, top = Math.min(end, petals.petalTop(p, last(p), s));
      for (const y of [DECK, top]) { g.pos.push(...petalPoint(p, last(p), s, y, -0.3)); g.uv.push(0, 0); }
      if (i) g.idx.push(i * 2 - 2, i * 2 - 1, i * 2, i * 2 - 1, i * 2 + 1, i * 2);
    }
    inner.push(g);
  }
  metal.side = T.DoubleSide;
  add(roof, joinSheets(inner), metal);

  // ---- Skylight vaults ----
  const light = new T.MeshStandardMaterial({ color: 0x4d6572, roughness: 0.12, transparent: true, opacity: 0.55, side: T.DoubleSide });
  hk.glass("henderson_skylight", light, 0.4, 190, 1.6);
  const ribs = [], panes = { pos: [], uv: [], idx: [] };
  const tube = (pts, w, h) => {
    const g = { pos: [], uv: [], idx: [] };
    pts.forEach((p, i) => {
      const a = pts[Math.max(0, i - 1)], b = pts[Math.min(pts.length - 1, i + 1)], dx = b.x - a.x, dz = b.z - a.z, l = Math.hypot(dx, dz) || 1, ox = -dz / l * w / 2, oz = dx / l * w / 2;
      for (const [k, y] of [[-1, 0], [-1, h], [1, h], [1, 0]]) { g.pos.push(p.x + k * ox, p.y + y, p.z + k * oz); g.uv.push(0, 0); }
      if (i) for (let c = 0; c < 3; c++) { const q = (i - 1) * 4 + c, r = q + 4; g.idx.push(q, r, q + 1, q + 1, r, r + 1, q, q + 1, r, q + 1, r + 1, r); }
    });
    ribs.push(g);
  };
  const INNER = 1.4;
  const westEdge = (id, z) => {
    const p = petal(id); let best = 0;
    for (let i = 0; i <= 80; i++) { const q = petalPoint(p, last(p), p.panes * i / 80, p.top - 0.4, -0.35); if (Math.abs(q[2] - z) < 0.45) best = Math.max(best, q[0]); }
    return best;
  };
  // North-west corner: the skylight stops on a diagonal, leaving the open terrace outside it.
  const vaults = [["SW", -20.9, -8.4], ["Mid", -8.0, 8.1], ["NW", 8.6, 19.8]];
  for (const [id, z0, z1] of vaults) {
    const p = petal(id), rows = steps(z0, z1, 0.7), across = 8, base = panes.pos.length / 3, crest = id === "NW" ? 182.2 : p.top - 0.15;
    const at = (f, z) => {
      let x1 = westEdge(id, z);
      if (id === "NW") x1 = Math.min(x1, 16.6 - (z - 8.6) * 0.62);
      const e = Math.max(0, Math.min(1, (z - z0) / 2.4, (z1 - z) / 2.4)), shoulder = 1.1 * (1 - Math.sqrt(1 - (1 - e) ** 2));
      return V(INNER + (x1 - INNER) * f, crest - 0.1 - shoulder - 1.6 * (1 - f) ** 2 - (id === "NW" ? 1.8 * f ** 6 : 0), z);
    };
    rows.forEach((z, r) => { for (let i = 0; i <= across; i++) { const q = at(i / across, z); panes.pos.push(q.x, q.y, q.z); panes.uv.push(0, 0); if (r && i) { const b = base + r * (across + 1) + i, a = b - across - 1; panes.idx.push(a - 1, b - 1, a, a, b - 1, b); } } });
    // Deep steel ribs across, lighter glazing bars along (counted on the orthophoto).
    const n = id === "NW" ? 4 : 5;
    for (let i = 0; i <= n; i++) tube(steps(0, 1, 0.1).map(f => at(f, z0 + (z1 - z0) * i / n)), 0.32, 0.26);
    for (let i = 0; i <= 5; i++) tube(rows.map(z => at(i / 5, z)), i % 5 ? 0.12 : 0.3, i % 5 ? 0.12 : 0.24);
    // Gable walls at the ends of each vault and along the trench.
    const wall = (pts) => { const b = panes.pos.length / 3; pts.forEach((q, i) => { panes.pos.push(q.x, DECK, q.z, q.x, q.y, q.z); panes.uv.push(0, 0, 0, 0); if (i) panes.idx.push(b + i * 2 - 2, b + i * 2 - 1, b + i * 2, b + i * 2 - 1, b + i * 2 + 1, b + i * 2); }); };
    wall(steps(0, 1, 0.1).map(f => at(f, z0))); wall(steps(0, 1, 0.1).map(f => at(f, z1))); wall(rows.map(z => at(0, z)));
    if (id === "NW") wall(rows.map(z => at(1, z)));
  }
  add(roof, joinSheets([panes]), light, false).renderOrder = 3;
  add(roof, joinSheets(ribs), metal);
  // Pale stone floor of Cloud 39 seen through the glass.
  box(13.2, 0.06, 38, 8, DECK + 0.05, -0.6, new T.MeshStandardMaterial({ color: 0x7d7a74, roughness: 0.6 }));

  // ---- Terrace: planters and cone-legged tables behind the glass parapet (2025-05-02) ----
  const cones = new T.InstancedMesh(new T.CylinderGeometry(0.1, 0.32, 1.05, 14), new T.MeshStandardMaterial({ color: 0x1c1d1f, roughness: 0.6 }), 6), m = new T.Matrix4();
  for (let i = 0; i < 6; i++) { const q = petalPoint(petal("NW"), last(petal("NW")), 5.2 + i * 1.15, 178.5, -1.5); cones.setMatrixAt(i, m.makeTranslation(q[0], DECK + 0.52, q[2])); }
  roof.add(cones);

  // ---- Plant trench and facade crane ----
  box(5.4, 0.08, 38.6, -3.4, DECK + 0.05, 0, darkInteriorMat);
  for (const x of [-0.6, -6.2]) box(0.3, 1.5, 38.6, x, DECK + 0.75, 0, metal);
  for (const [z, l, h] of [[14.5, 6, 1.5], [7, 5.4, 1.8], [1.6, 3, 1.2], [-12.5, 6.5, 1.6]]) {
    box(2.6, h, l, -3.6, DECK + h / 2, z, metal);
    for (let i = 0; i < 3; i++) box(1.5, 0.12, 0.9, -3.6, DECK + h + 0.08, z + (i - 1) * l * 0.3, darkInteriorMat);
  }
  box(1.8, 2.2, 1.8, 0.1, DECK + 1.1, -3.6, metal);
  const arm = box(20.5, 0.42, 0.5, -8.7, DECK + 2.6, -10.2, metal, 0); arm.rotation.y = -Math.atan2(-13.4, -17.4) + Math.PI;
  const tip = box(1.4, 0.5, 0.7, -17.1, DECK + 2.4, -16.8, metal, 0.6); tip.castShadow = true;

  // ---- East half: a strip of shrubs, paving, and a long skylight box with round vents ----
  addPolySlab(roof, [[-9.8, -18.6], [-6.5, -18.6], [-6.5, 18.6], [-9.8, 18.6]], DECK, DECK + 0.3, turfMat, false);
  const bushes = new T.InstancedMesh(new T.IcosahedronGeometry(0.5, 1), new T.MeshStandardMaterial({ color: 0x35502a, roughness: 0.95 }), 90), r = hk.rng(39), o = new T.Object3D(), tone = new T.Color();
  for (let i = 0; i < 90; i++) {
    o.position.set(-8.15 + (r() - 0.5) * 2.7, DECK + 0.42, -18 + 36 * r()); o.rotation.y = r() * 6; const k = 0.7 + r(); o.scale.set(k, 0.5 + r() * 0.5, k); o.updateMatrix();
    bushes.setMatrixAt(i, o.matrix); bushes.setColorAt(i, tone.setRGB(0.6 + r() * 0.5, 0.75 + r() * 0.5, 0.5 + r() * 0.4));
  }
  roof.add(bushes);
  box(2.5, 0.6, 14.6, -16.4, DECK + 0.3, 0, metal);
  const vents = new T.InstancedMesh(new T.CylinderGeometry(0.42, 0.5, 0.35, 16), new T.MeshStandardMaterial({ color: 0xd8dadb, roughness: 0.6 }), 8);
  for (let i = 0; i < 8; i++) vents.setMatrixAt(i, m.makeTranslation(-16.4, DECK + 0.75, -6.2 + i * 1.77));
  roof.add(vents);
  const cove = new T.MeshBasicMaterial({ color: 0xffd9a0 });
  const strips = steps(-20, 19, 7.6).map(z => { const s = box(11, 0.08, 0.14, 7.6, DECK + 0.3, z, cove); s.visible = false; return s; });
  return { setNight(on) { for (const s of strips) s.visible = on; } };
};
