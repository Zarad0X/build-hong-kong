// What only the close taxi has: lamps, grille, bumpers, glass, wheels, plates, roof sign, seats and driver.
// Called by taxi.js, which owns the shape and hands over its tools.
window.HK_PROPS = window.HK_PROPS || {};
window.HK_PROPS.taxiParts = window.HK_PROPS.taxiParts || (k => {
  const { T, add, std, once, painted, V, PI, TAU, mix, rng, skin, ring, waist, deck, roof, CJK, car, HW, FRONT, REAR, WHEEL, ARCH } = k;
  // ---- Distance round the ring from the middle of the nose, and points of the skin by that distance.
  const run = ring.reduce((a, q, i) => (a.push(i ? a[i - 1] + Math.hypot(q.x - ring[i - 1].x, q.z - ring[i - 1].z) : 0), a), []), whole = run.at(-1);
  const at = s => { let i = 0; while (i < run.length - 2 && run[i + 1] < s) i++; const t = (s - run[i]) / (run[i + 1] - run[i]), a = ring[i], b = ring[i + 1], m = f => mix(a[f], b[f], t), l = Math.hypot(m("nx"), m("nz")); return { x: m("x"), z: m("z"), nx: m("nx") / l, nz: m("nz") / l }; };
  const grid = (nu, nv, point, uv = (u, v) => [u, v]) => {
    const p = [], t = [], ix = []; for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) { const q = point(i / nu, j / nv); p.push(q.x, q.y, q.z); t.push(...uv(i / nu, j / nv)); }
    for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) { const a = j * (nu + 1) + i, b = a + 1, c = a + nu + 1; ix.push(a, c, b, b, c, c + 1); }
    const g = new T.BufferGeometry(); g.setAttribute("position", new T.Float32BufferAttribute(p, 3)); g.setAttribute("uv", new T.Float32BufferAttribute(t, 2)); g.setIndex(ix); g.computeVertexNormals(); return g;
  };
  const both = g => { const m = g.clone().applyMatrix4(new T.Matrix4().makeScale(1, 1, -1)), i = m.index.array; for (let a = 0; a < i.length; a += 3) [i[a], i[a + 1]] = [i[a + 1], i[a]]; return join([g, m]); };
  function join(list) {
    const out = { position: [], normal: [], uv: [] }, ix = []; let n = 0;
    for (const g of list) { for (const f in out) for (const v of g.attributes[f].array) out[f].push(v); const c = g.attributes.position.count; if (g.index) for (const i of g.index.array) ix.push(i + n); else for (let i = 0; i < c; i++) ix.push(i + n); n += c; }
    const g = new T.BufferGeometry(); for (const f in out) g.setAttribute(f, new T.Float32BufferAttribute(out[f], f === "uv" ? 2 : 3)); g.setIndex(ix); return g;
  }
  const moved = (g, x, y, z, rx = 0, ry = 0, rz = 0) => g.applyMatrix4(new T.Matrix4().compose(V(x, y, z), new T.Quaternion().setFromEuler(new T.Euler(rx, ry, rz)), V(1, 1, 1)));
  const box = (w, h, d, x, y, z, rx, ry, rz) => moved(new T.BoxGeometry(w, h, d), x, y, z, rx, ry, rz);
  // A panel on the skin from s0 to s1 along the ring and y0 to y1 up, standing `out` proud with its rim turned in.
  const panel = (s0, s1, y0, y1, out, nu = 14, nv = 5) => grid(nu, nv, (u, v) => { const rim = Math.min(1, 9 * Math.min(s0 ? u : 1, 1 - u), 7 * Math.min(v, 1 - v)); return skin(at(mix(s0, s1, u)), mix(y0, y1, v), out * Math.max(-.2, rim)); });

  // ---- Lamps: clear glass over a ribbed reflector with the amber turn lamp at the corner; amber, white and red behind.
  const S1 = .43, S2 = 1.0;
  add("lamps", once("taxi-lamps", () => both(panel(S1, S2, .6, .785, .016, 18, 6))), once("taxi-lamp-mat", () => new T.MeshPhysicalMaterial({ roughness: .12, clearcoat: 1, clearcoatRoughness: .05, envMap: std("chrome", { color: 0xe4e7e8, metalness: .55, roughness: .2, envMapIntensity: 1 }).envMap, envMapIntensity: .9, map: painted("taxi-lamp", 640, 256, (c, W, H) => {
    const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, "#6f7678"); g.addColorStop(.35, "#c2c7c7"); g.addColorStop(.7, "#83898b"); g.addColorStop(1, "#454b4d"); c.fillStyle = g; c.fillRect(0, 0, W, H);
    // Two squarish reflectors side by side, each a pale bowl with a dark lower edge.
    for (const [a, b] of [[.03, .4], [.4, .73]]) { const d = c.createRadialGradient(W * (a + b) / 2, H * .42, 6, W * (a + b) / 2, H * .5, H * .62); d.addColorStop(0, "rgba(250,250,240,.8)"); d.addColorStop(.4, "rgba(205,210,208,.35)"); d.addColorStop(1, "rgba(52,58,62,.7)"); c.fillStyle = d; c.fillRect(W * a, 0, W * (b - a), H); c.fillStyle = "rgba(40,45,48,.55)"; c.fillRect(W * b - 2, 0, 4, H); }
    for (let x = 0; x < W * .74; x += 11) { c.fillStyle = "rgba(255,255,255,.28)"; c.fillRect(x, 0, 3, H); c.fillStyle = "rgba(40,48,52,.22)"; c.fillRect(x + 4, 0, 2, H); }
    c.fillStyle = "rgba(20,22,24,.75)"; c.fillRect(W * .74, 0, 6, H); const a = c.createLinearGradient(W * .75, 0, W, 0); a.addColorStop(0, "#dcd8cc"); a.addColorStop(.5, "#cdb796"); a.addColorStop(1, "#b99768"); c.fillStyle = a; c.fillRect(W * .75, 0, W, H);
    for (let y = 0; y < H; y += 12) { c.fillStyle = "rgba(255,240,210,.22)"; c.fillRect(W * .75, y, W, 4); }
    c.strokeStyle = "#1a1b1c"; c.lineWidth = 12; c.strokeRect(0, 0, W, H);
  }, { repeat: false }) })));
  const T1 = .575, T2 = .93, tail = () => both(grid(16, 8, (u, v) => { const rim = Math.min(1, 9 * Math.min(u, 1 - u), 9 * Math.min(v, 1 - v)); return skin(at(whole - mix(T2, T1, u)), mix(.59, .895, v), .018 * rim); }));
  add("tail_lamps", once("taxi-tails", tail), std("tail", { roughness: .16, envMapIntensity: .7, map: painted("taxi-tail", 256, 384, (c, W, H) => {
    for (const [y0, y1, a, b] of [[0, .36, "#f0a02c", "#c56a10"], [.36, .58, "#e9ecec", "#a9aeb0"], [.58, 1, "#a30f16", "#5c070b"]]) { const g = c.createLinearGradient(0, y0 * H, 0, y1 * H); g.addColorStop(0, a); g.addColorStop(1, b); c.fillStyle = g; c.fillRect(0, y0 * H, W, (y1 - y0) * H); c.fillStyle = "rgba(20,8,8,.7)"; c.fillRect(0, y1 * H - 3, W, 5); }
    for (let x = 0; x < W; x += 9) for (let y = 0; y < H; y += 9) { c.fillStyle = "rgba(255,255,255,.10)"; c.fillRect(x, y, 4, 4); }
    c.strokeStyle = "#16100f"; c.lineWidth = 12; c.strokeRect(0, 0, W, H);
  }, { repeat: false }) }));
  // Grille: bright frame, thin bars. No maker's badge.
  add("grille", once("taxi-grille", () => { const g = panel(0, .405, .6, .785, .012, 12, 5); return both(g); }), std("grille", { roughness: .3, metalness: .35, map: painted("taxi-grille", 512, 256, (c, W, H) => {
    c.fillStyle = "#121315"; c.fillRect(0, 0, W, H); for (let i = 1; i < 11; i++) { const y = i * H / 11; c.fillStyle = "#6d7276"; c.fillRect(0, y - 5, W, 6); c.fillStyle = "#c3c8ca"; c.fillRect(0, y - 6, W, 3); } for (let x = 60; x < W; x += 64) { c.fillStyle = "rgba(10,10,12,.7)"; c.fillRect(x, 0, 4, H); }
    c.fillStyle = "#d9dcdd"; c.fillRect(0, 0, W, 26); c.fillRect(W - 14, 0, 14, H); c.fillStyle = "#8f9496"; c.fillRect(0, 22, W, 5); c.fillRect(0, H - 9, W, 9);
  }, { repeat: false }) }));

  // ---- Bumpers: a soft black band round each end, back to the arch.
  const band = (s0, s1, y0, y1, out, sign) => { const n = 40; return grid(n, 7, (u, v) => { const s = mix(s0, s1, u), a = v * PI, e = Math.min(1, 14 * (1 - u)); return skin(at(sign > 0 ? s : whole - s), mix(y0, y1, .5 - .5 * Math.cos(a) ** 3 * 1), out * Math.sin(a) ** .45 * e - .006); }); };
  const fix = (g, sign) => { if (sign > 0) return g; const i = g.index.array; for (let a = 0; a < i.length; a += 3) [i[a], i[a + 1]] = [i[a + 1], i[a]]; g.computeVertexNormals(); return g; };
  const back = run.findIndex((s, i) => ring[i].x < REAR - ARCH - .13), front = run.findIndex((s, i) => ring[i].x < FRONT + ARCH + .015);
  add("bumpers", once("taxi-bumpers", () => join([both(fix(band(0, run[front - 1], .425, .59, .045, 1), 1)), both(fix(band(0, whole - run[back], .415, .59, .05, -1), -1))])), std("rubber", { color: 0x1d1e20, roughness: .62, envMapIntensity: .3 }));

  // ---- Glass, a little inside the pillars, dark from outside by day.
  add("glass", once("taxi-glass", () => { const rows = k.cabinRows(false, .012).slice(0, 7), n = rows[0].length; return both(grid(n - 1, 6, (u, v) => rows[Math.round(v * 6)][Math.round(u * (n - 1))].clone().multiply(V(.992, 1, 1)))); }), once("taxi-glass-mat", () => new T.MeshPhysicalMaterial({ color: 0x1c2628, roughness: .06, metalness: .1, transparent: true, opacity: .46, envMap: std("chrome", {}).envMap, envMapIntensity: 1.1, side: T.DoubleSide, depthWrite: false }))).renderOrder = 2;

  // ---- Cabin floor, dash, seats and driver, mostly seen as shapes behind the glass.
  const soft = (w, h, d, x, y, z, rz = 0) => moved(new T.SphereGeometry(1, 14, 10).applyMatrix4(new T.Matrix4().makeScale(w / 2, h / 2, d / 2)), x, y, z, 0, 0, rz), slab = (w, h, d, x, y, z, rz = 0) => { const s = new T.Shape(), a = w / 2, b = h / 2, q = Math.min(a, b) * .6; s.moveTo(-a + q, -b); s.lineTo(a - q, -b); s.quadraticCurveTo(a, -b, a, -b + q); s.lineTo(a, b - q); s.quadraticCurveTo(a, b, a - q, b); s.lineTo(-a + q, b); s.quadraticCurveTo(-a, b, -a, b - q); s.lineTo(-a, -b + q); s.quadraticCurveTo(-a, -b, -a + q, -b); const g = new T.ExtrudeGeometry(s, { depth: d, bevelEnabled: false, curveSegments: 4 }); return moved(g, x, y, z - d / 2, 0, 0, rz); };
  add("tub", once("taxi-tub", () => { const g = box(2.42, .55, 1.4, -.42, .7, 0), i = g.index.array, n = g.attributes.normal.array; for (let a = 0; a < i.length; a += 3) { if (n[i[a] * 3 + 1] > .5) i[a] = i[a + 1] = i[a + 2] = 0; else [i[a], i[a + 1]] = [i[a + 1], i[a]]; } return g; }), std("tub", { color: 0x2a2b2d, roughness: .95, envMapIntensity: .1 }));
  add("dash", once("taxi-dash", () => join([slab(.42, .16, 1.36, .62, .93, 0, -.12), box(.3, .3, .3, .5, .78, 0), box(.07, .1, .2, .5, 1.03, -.02)])), std("dash", { color: 0x1b1c1e, roughness: .85, envMapIntensity: .15 }));
  add("seats", once("taxi-seats", () => join([-.36, .36].flatMap(z => [slab(.5, .14, .5, -.12, .56, z), slab(.13, .56, .48, -.42, .84, z, .16), slab(.1, .19, .26, -.49, 1.19, z, .1)]).concat([slab(.5, .16, 1.26, -1.02, .6, 0), slab(.14, .56, 1.26, -1.34, .87, 0, .25)]))), std("seat", { color: 0x3b3a3c, roughness: .9, envMapIntensity: .15 }));
  add("wheel_steering", once("taxi-steer", () => moved(join([new T.TorusGeometry(.18, .013, 8, 28), box(.34, .03, .02, 0, 0, 0), box(.09, .09, .03, 0, 0, 0)]), .3, 1.0, .36, 0, PI / 2 - .0, 0)), std("dash", {}));
  if (k.driver) {
    const shirt = ["#8fa3b5", "#3d4a5c", "#c9c5ba", "#5f6f5c"][Math.floor(rng("shirt")() * 4)];
    add("driver", once("taxi-driver", () => join([soft(.3, .56, .44, -.27, .86, .36, .12), soft(.42, .11, .11, -.02, .99, .2, .12), soft(.42, .11, .11, -.02, .99, .52, .12)])), std("shirt/" + shirt, { color: shirt, roughness: .9, envMapIntensity: .1 }));
    add("driver_head", once("taxi-head", () => soft(.19, .24, .16, -.24, 1.24, .36)), std("skin", { color: 0xa9795c, roughness: .8, envMapIntensity: .1 })); add("driver_hair", once("taxi-hair", () => soft(.205, .2, .175, -.26, 1.275, .36)), std("hair", { color: 0x232120, roughness: .9, envMapIntensity: .1 }));
  }

  // ---- Wheels: tyre, dished five-spoke rim.
  const set = (name, g, m) => { const o = new T.InstancedMesh(g, m, 4), M = new T.Matrix4(); [[FRONT, 1], [FRONT, -1], [REAR, 1], [REAR, -1]].forEach(([x, s], i) => o.setMatrixAt(i, M.makeRotationY(s > 0 ? 0 : PI).setPosition(x, WHEEL, s * .742))); o.name = name; o.castShadow = o.receiveShadow = true; o.computeBoundingSphere(); car.add(o); };
  set("tyres", once("taxi-tyre", () => new T.LatheGeometry([[.19, -.085], [.215, -.095], [.275, -.098], [.3, -.082], [.31, -.05], [.312, 0], [.31, .05], [.3, .082], [.275, .098], [.215, .095], [.19, .085]].map(([r, y]) => new T.Vector2(r, y)), 40).rotateX(PI / 2)), std("tyre", { color: 0x212122, roughness: .88, envMapIntensity: .15 }));
  set("rims", once("taxi-rim", () => { const g = new T.LatheGeometry([[.001, .062], [.045, .062], [.075, .05], [.15, .066], [.185, .078], [.198, .086], [.2, .07]].map(([r, y]) => new T.Vector2(r, y)), 40).rotateX(PI / 2), p = g.attributes.position, u = g.attributes.uv; for (let i = 0; i < p.count; i++) u.setXY(i, .5 + p.getX(i) / .41, .5 + p.getY(i) / .41); g.index.array.reverse(); g.computeVertexNormals(); return g; }), std("rim", { roughness: .34, metalness: .45, envMapIntensity: .8, side: T.DoubleSide, map: painted("taxi-rim", 512, 512, (c, W) => {
    c.translate(W / 2, W / 2); c.fillStyle = "#0e0f10"; c.beginPath(); c.arc(0, 0, W / 2, 0, 7); c.fill(); c.fillStyle = "#4a3a30"; c.beginPath(); c.arc(0, 0, W * .3, 0, 7); c.arc(0, 0, W * .17, 7, 0, true); c.fill();
    c.strokeStyle = "#989b9d"; c.lineWidth = W * .055; c.beginPath(); c.arc(0, 0, W * .455, 0, 7); c.stroke();
    for (let i = 0; i < 5; i++) { c.save(); c.rotate(i * TAU / 5); const g = c.createLinearGradient(-W * .08, 0, W * .08, 0); g.addColorStop(0, "#5f6366"); g.addColorStop(.4, "#b4b7b8"); g.addColorStop(1, "#717578"); c.fillStyle = g; c.beginPath(); c.moveTo(-W * .055, 0); c.lineTo(-W * .1, -W * .44); c.lineTo(W * .1, -W * .44); c.lineTo(W * .055, 0); c.fill(); c.restore(); }
    c.fillStyle = "#c4c7c9"; c.beginPath(); c.arc(0, 0, W * .115, 0, 7); c.fill(); c.strokeStyle = "rgba(30,30,32,.6)"; c.lineWidth = 4; c.beginPath(); c.arc(0, 0, W * .085, 0, 7); c.stroke(); for (let i = 0; i < 5; i++) { const a = (i + .5) * TAU / 5; c.fillStyle = "#2b2c2e"; c.beginPath(); c.arc(W * .15 * Math.sin(a), W * .15 * Math.cos(a), 7, 0, 7); c.fill(); }
  }, { repeat: false }) }));
  // Inside of the arches, underside, mud flaps, exhaust.
  add("under", once("taxi-under", () => { const list = [box(4.3, .05, 1.3, 0, .3, 0)]; for (const x of [FRONT, REAR]) for (const s of [-1, 1]) { const g = new T.CylinderGeometry(ARCH + .012, ARCH + .012, .36, 24, 1, true, -PI / 2, PI).rotateX(-PI / 2), i = g.index.array; for (let a = 0; a < i.length; a += 3) [i[a], i[a + 1]] = [i[a + 1], i[a]]; list.push(moved(g, x, WHEEL, s * .64), box(.7, .5, .02, x, .45, s * .47)); } for (const [x, s] of [[FRONT, -1], [FRONT, 1], [REAR, -1], [REAR, 1]]) list.push(box(.012, .25, .2, x - ARCH - .012, .25, s * .73)); list.push(moved(new T.CylinderGeometry(.025, .025, .3, 12), -2.2, .235, .42, 0, 0, PI / 2)); return join(list); }), std("under", { color: 0x111112, roughness: .95, envMapIntensity: .05, side: T.DoubleSide }));

  // ---- Bright and black trim: handles, mirrors, wipers, boot bar.
  const chrome = std("chrome", {}), black = std("rubber", {});
  add("handles", once("taxi-handles", () => { const list = []; for (const s of [-1, 1]) for (const x of [-.1, -1.06]) list.push(slab(.135, .03, .016, x, .818, s * (HW - .002))); for (const q of [[-.2, .2]]) list.push(moved(slab(.4, .032, .03, 0, 0, 0), -2.296, .8, 0, 0, PI / 2, 0)); return join(list); }), chrome);
  add("mirrors", once("taxi-mirrors", () => join([1, -1].flatMap(s => [slab(.09, .115, .175, .5, 1.04, s * .925), box(.07, .05, .12, .52, .99, s * .8)]).concat([[.15, .52], [-.42, .1]].map(([a, b]) => { const p = V(.905 - .2 * (a / .66) ** 2, 0, a), q = V(.7 - .2 * (b / .66) ** 2, 0, b); p.y = deck(p.x, p.z) + .02; q.y = 1.115; const d = q.clone().sub(p), g = new T.BoxGeometry(.012, d.length(), .02); g.applyQuaternion(new T.Quaternion().setFromUnitVectors(V(0, 1, 0), d.clone().normalize())); return g.translate((p.x + q.x) / 2 + .02, (p.y + q.y) / 2 + .012, (p.z + q.z) / 2); })))), black);

  // ---- Plates in two rows, white in front and yellow behind; seat plate; roof sign; flag.
  const plateMat = rear => std(`plate/${k.plate}/${rear}`, { roughness: .4, envMapIntensity: .2, map: painted(`taxi-plate/${k.plate}/${rear}`, 256, 176, (c, W, H) => { c.fillStyle = rear ? "#efc51b" : "#f3f3ee"; c.fillRect(0, 0, W, H); c.strokeStyle = "#1a1a1a"; c.lineWidth = 3; c.strokeRect(3, 3, W - 6, H - 6); const [a, b] = k.plate.split(" "); c.fillStyle = "#111"; c.textAlign = "center"; c.font = "700 84px 'Arial Narrow',Arial,sans-serif"; c.fillText(a, W / 2, 80); c.fillText(b ?? "", W / 2, 160); }, { repeat: false }) });
  add("plate_front", once("taxi-plate", () => new T.PlaneGeometry(.285, .19).rotateY(PI / 2)), plateMat(false), [2.408, .45, 0]);
  add("plate_rear", once("taxi-plate-r", () => new T.PlaneGeometry(.285, .19).rotateY(-PI / 2).rotateZ(-.1)), plateMat(true), [-2.327, .69, 0]);
  add("seat_plate", once("taxi-seats-plate", () => new T.PlaneGeometry(.23, .15).rotateY(PI / 2 - .13)), std("seats/" + k.seats, { transparent: true, roughness: .5, envMapIntensity: .2, map: painted("taxi-seats/" + k.seats, 256, 166, (c, W) => k.seatsPlate(c, W / 2, 140, 122, k.seats), { repeat: false }) }), [2.376, .515, .56]);
  const face = painted("taxi-sign", 512, 176, (c, W, H) => { c.fillStyle = "#f6f1ea"; c.fillRect(0, 0, W, H); c.fillStyle = "#c4161f"; c.textAlign = "center"; c.textBaseline = "middle"; c.font = "700 126px Arial,sans-serif"; c.fillText("TAXI", W * .385, H * .55, W * .66); c.font = `700 84px ${CJK}`; c.fillText("的", W * .86, H * .28); c.fillText("士", W * .86, H * .76); }, { repeat: false });
  add("roof_sign", once("taxi-sign", () => { const f = s => grid(1, 1, (u, v) => V(s * mix(.075, .04, v), mix(0, .135, v), -s * mix(-1, 1, u) * mix(.215, .19, v)), (u, v) => [u, v]), g = join([f(1), f(-1)]), i = g.index.array; for (let a = 0; a < i.length; a += 3) [i[a], i[a + 1]] = [i[a + 1], i[a]]; g.computeVertexNormals(); return g; }), std("sign/" + k.forHire, { map: face, roughness: .45, side: T.DoubleSide, envMapIntensity: .2, emissive: 0xffffff, emissiveMap: face, emissiveIntensity: k.forHire ? .35 : .03 }), [-.1, roof(-.1, 0) - .005, 0]);
  add("sign_ends", once("taxi-sign-ends", () => { const p = [], e = (s) => { const b = [[.075, 0, .215], [-.075, 0, .215], [-.04, .135, .19], [.04, .135, .19]].map(([x, y, z]) => [x, y, z * s]); for (const i of s > 0 ? [0, 2, 1, 0, 3, 2] : [0, 1, 2, 0, 2, 3]) p.push(...b[i]); }; e(1); e(-1); for (const q of [[.04, .135, .19], [.04, .135, -.19], [-.04, .135, -.19], [.04, .135, .19], [-.04, .135, -.19], [-.04, .135, .19]]) p.push(...q); const g = new T.BufferGeometry(); g.setAttribute("position", new T.Float32BufferAttribute(p, 3)); g.computeVertexNormals(); return g; }), std("sign-white", { color: 0xf1ede6, roughness: .5, side: T.DoubleSide, envMapIntensity: .2 }), [-.1, roof(-.1, 0) - .005, 0]);
  if (k.forHire) add("flag", once("taxi-flag", () => new T.CircleGeometry(.062, 24).rotateY(PI / 2)), std("flag", { emissive: 0xffffff, emissiveIntensity: .4, roughness: .5, map: painted("taxi-flag", 128, 128, (c, W) => { c.fillStyle = "#d22a20"; c.fillRect(0, 0, W, W); c.fillStyle = "#fff"; c.textAlign = "center"; c.font = "700 34px Arial,sans-serif"; c.fillText("TAXI", W / 2, 58); c.font = `700 30px ${CJK}`; c.fillText("的士", W / 2, 92); }, { repeat: false }) }), [.6, 1.1, -.2]).material.emissiveMap = painted("taxi-flag", 128, 128, () => {}, { repeat: false });

  // ---- Road dirt over the paint: spray along the sills, round the arches and up the tail, dust on top.
  for (const m of k.materials) {
    m.customProgramCacheKey = () => "hk-taxi-dirt-v1";
    m.onBeforeCompile = s => {
      s.uniforms.txDirt = { value: k.dirt }; s.uniforms.txSeed = { value: rng("dirt-place")() * 40 };
      s.vertexShader = "varying vec3 txPos;\n" + s.vertexShader.replace("#include <begin_vertex>", "#include <begin_vertex>\ntxPos=position;");
      s.fragmentShader = `varying vec3 txPos;uniform float txDirt,txSeed;
        float txH(vec2 p){vec3 a=fract(p.xyx*vec3(.1031,.103,.0973));a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
        float txV(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(txH(i),txH(i+vec2(1.,0.)),f.x),mix(txH(i+vec2(0.,1.)),txH(i+vec2(1.,1.)),f.x),f.y);}\n` + s.fragmentShader
        .replace("#include <map_fragment>", `#include <map_fragment>
          vec2 tq=txPos.xy*6.+vec2(txPos.z*3.+txSeed);float tn=txV(tq)*.6+txV(tq*4.3)*.4;
          float tarc=max(1.-smoothstep(.36,.62,length(txPos.xy-vec2(${FRONT},${WHEEL}))),1.-smoothstep(.36,.7,length(txPos.xy-vec2(${REAR},${WHEEL}))));
          float tg=txDirt*clamp((1.-smoothstep(.22,.62,txPos.y))*1.2+tarc*.7+smoothstep(-2.05,-2.35,txPos.x)*.45+smoothstep(.9,1.02,txPos.y)*.18*txV(txPos.xz*2.+txSeed),0.,1.)*(.35+1.1*tn);
          diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.115,.098,.078),clamp(tg,0.,.8));`)
        .replace("#include <roughnessmap_fragment>", "#include <roughnessmap_fragment>\nroughnessFactor=mix(roughnessFactor,.9,clamp(tg*1.6,0.,1.));")
        .replace("#include <clearcoat_normal_fragment_begin>", "#include <clearcoat_normal_fragment_begin>");
    };
  }
});
