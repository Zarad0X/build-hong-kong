// What a ferry carries, for the close model: rails, tyres on chains, masts, radar, horns, life rings, bitts.
// One mesh with vertex colours per boat. Positions read off the photographs listed in docs/props.md.
window.HK_PROPS.ferryGear = window.HK_PROPS.ferryGear || (({ T, PI, boat, model, L, once, env, sheer, mix, paint }) => {
  const C = { white: "#e4e6e2", steel: "#b4b9b8", black: "#1b1b1b", rubber: "#191919", red: "#a02a22", ring: "#d8482c", lamp: "#e9e4cf", yellow: "#d8c727", grey: "#7d8483", rust: "#6b4a37", green: "#2f6a50", blue: "#2c6f9e", rope: "#b8ab8e", orange: "#d2612d", dark: "#0f1518", mint: "#a9c9b0", wood: "#6a5b4b" };
  const geometry = once("ferry-gear/" + model + (paint ? "/" + paint.key : ""), () => {
    const list = [], M = new T.Matrix4(), up = new T.Vector3(0, 1, 0), A = new T.Vector3(), B = new T.Vector3(), Q = new T.Quaternion();
    const put = (g, colour) => { const e = g.index ? g.toNonIndexed() : g, c = new T.Color(C[colour] ?? colour), n = e.attributes.position.count, a = new Float32Array(n * 3); for (let i = 0; i < n; i++) a.set([c.r, c.g, c.b], i * 3); e.setAttribute("color", new T.BufferAttribute(a, 3)); e.translate(-L / 2, 0, 0); list.push(e); };
    const box = (colour, s, y, z, l, h, w, turn = 0, tip = 0) => put(new T.BoxGeometry(l, h, w).applyMatrix4(M.makeRotationFromEuler(new T.Euler(0, turn, tip))).translate(s, y, z), colour);
    const rod = (colour, a, b, r = .025, n = 5, r2 = r) => { A.fromArray(a); B.fromArray(b); const d = B.clone().sub(A), l = d.length(); if (l < 1e-4) return; Q.setFromUnitVectors(up, d.normalize()); put(new T.CylinderGeometry(r2, r, l, n, 1, r < .12).applyQuaternion(Q).translate((A.x + B.x) / 2, (A.y + B.y) / 2, (A.z + B.z) / 2), colour); };
    const line = (colour, pts, r, n) => pts.slice(1).forEach((b, i) => rod(colour, pts[i], b, r, n));
    const mirror = f => { f(1); f(-1); };
    const fence = (pts, h, posts, rows = [1, .55], colour = "white", r = .026) => { for (const q of rows) line(colour, pts.map(([s, y, z]) => [s, y + h * q, z]), r); pts.slice(1).forEach((b, i) => { const a = pts[i], n = Math.max(1, Math.round(Math.hypot(b[0] - a[0], b[2] - a[2]) / posts)); for (let j = i ? 1 : 0; j <= n; j++) { const t = j / n, p = [0, 1, 2].map(q => mix(a[q], b[q], t)); rod(colour, p, [p[0], p[1] + h, p[2]], r); } }); };
    const tyre = (s, y, z, r = .42, side = Math.sign(z)) => { put(new T.TorusGeometry(r, .15, 7, 18).translate(s, y, z + side * .16), "rubber"); for (const d of [-.16, .16]) rod("steel", [s + d, y + r * .9, z + side * .1], [s + d * .3, y + r + .55, z], .025, 4); };
    const ring = (s, y, z, turn = 0) => { const g = new T.TorusGeometry(.32, .075, 6, 16); put(g.applyMatrix4(M.makeRotationY(turn)).translate(s, y, z), "ring"); for (let i = 0; i < 4; i++) { const a = PI / 4 + i * PI / 2; box("white", s + Math.cos(turn) * .32 * Math.cos(a), y + .32 * Math.sin(a), z - Math.sin(turn) * .32 * Math.cos(a), .14, .14, .17, turn); } };
    const horn = (s, y, z, red) => { rod("white", [s, y, z], [s, y + .42, z], .035); put(new T.CylinderGeometry(.17, .08, .26, 10).rotateZ(-PI / 2).translate(s + .1, y + .5, z), "white"); put(new T.CylinderGeometry(.165, .165, .03, 12).rotateZ(PI / 2).translate(s + .25, y + .5, z), red ? "red" : "dark"); };
    const radar = (s, y, z, w) => { put(new T.CylinderGeometry(.16, .2, .26, 10).translate(s, y + .13, z), "white"); box("white", s, y + .33, z, .14, .12, w, .5); };
    const dome = (s, y, z, r) => { rod("white", [s, y, z], [s, y + .3, z], .05); put(new T.SphereGeometry(r, 12, 8).translate(s, y + .3 + r * .8, z), "white"); };
    const bitts = (s, y, z) => { box("grey", s, y + .03, z, .7, .06, .3); for (const d of [-.2, .2]) { rod("grey", [s + d, y, z], [s + d, y + .38, z], .075, 8); rod("grey", [s + d, y + .34, z], [s + d, y + .4, z], .1, 8); } };
    // Red-faced speaker horn on a white neck with a fairing at its foot.
    const cowl = (s, y, z, colour = "white") => { put(new T.CylinderGeometry(.1, .3, .34, 8).translate(s, y + .12, z), colour); rod(colour, [s, y + .2, z], [s, y + .62, z], .085, 9); put(new T.CylinderGeometry(.21, .1, .2, 14).rotateZ(-PI / 2).translate(s + .08, y + .68, z), colour); put(new T.CylinderGeometry(.19, .19, .03, 14).rotateZ(PI / 2).translate(s + .19, y + .68, z), "red"); };
    // Mooring winch: drum with rope between two white cheeks.
    const winch = (s, y, z, w) => { box("white", s, y + .3, z - w / 2, .55, .6, .16); box("white", s, y + .3, z + w / 2, .7, .62, .3); put(new T.CylinderGeometry(.2, .2, w * .8, 12).rotateX(PI / 2).translate(s, y + .34, z), "rope"); for (let i = 0; i < 3; i++) put(new T.TorusGeometry(.215, .03, 5, 14).translate(s, y + .34, z - w * .25 + i * w * .25), "rope"); };
    const vent = (s, y, z, colour = "white") => { rod(colour, [s, y, z], [s, y + .4, z], .12, 8); put(new T.SphereGeometry(.2, 10, 7).translate(s, y + .5, z), colour); };
    const coil = (s, y, z) => { for (let i = 0; i < 3; i++) put(new T.TorusGeometry(.34 - i * .02, .05, 5, 16).rotateX(PI / 2).translate(s, y + .05 + i * .09, z), "rope"); };

    if (model === "lamma") {
      mirror(z => {
        rod("black", [1, 1.62, z * 4.06], [13.2, 1.62, z * 4.06], .085, 7); rod("black", [15.6, 1.5, z * 4.06], [21.6, 1.4, z * 4.05], .085, 7); rod("black", [7, .86, z * 4.03], [18, .8, z * 4.03], .06, 6); box("black", .5, 2.42, z * 4.02, 1.2, .16, .14);
        for (const s of [1.1, 4.1, 10.2]) tyre(s, 1.35, z * 4.05); for (const s of [18.4, 19.5]) tyre(s, 1.08, z * 4.05, .46);
        fence([[25.9, 2.68, z * 3.5], [27, 2.7, z * 3.2], [27.25, 2.7, z * .8]], .95, .95); ring(26.5, 3.2, z * 3.1, .25); bitts(26.3, 2.68, z * 2.3); cowl(20.9, 4.92, z * 1.9); rod("lamp", [23.05, 3.86, z * 2.3], [23.05, 3.86, z * 1.7], .045, 6); rod("white", [.7, 2.5, z * 3.7], [.7, 6.4, z * 3.7], .05);
        for (const s of [3.1, 6.2, 9]) cowl(s, s < 7.6 ? 6.62 : 6.45, z * 3.2, s < 9.5 ? "yellow" : "white"); vent(2, 6.62, z * 2.2, "yellow"); vent(6.4, 6.62, z * 2.2, "yellow"); fence([[.7, 2.55, z * 3.7], [.7, 2.55, z * .9]], 1, .9);
      });
      winch(25.2, 2.68, .5, 1.3); coil(24.5, 2.68, -1.6); ring(23.45, 3.35, -1.85, PI / 2); rod("rope", [25.2, 3, 0], [27.2, 2.85, -.3], .03, 5); for (const z of [-2, -.7, .7, 2]) line("black", [[18.22, 6.55, z], [17.95, 6.95, z + .25]], .018, 4); for (const m of [1, -1]) { box("black", 17.9, 6.95, m * 3.05, .12, .45, .2); rod("white", [17.4, 6.7, m * 2.75], [17.9, 6.95, m * 3], .02, 4); for (const s of [12.35, 13.7]) { box("rope", s, 3.62, m * 4.06, .3, .12, .08); box("steel", s, 1, m * 4.07, .16, .55, .1); } box("white", 13, 3.78, m * 4.02, 2.2, .07, .12); }
      box("grey", 9.5, 6.75, .9, 2.2, .5, 1.6); box("grey", 11.6, 6.7, -1.2, 1.4, .4, 1.2); radar(16.2, 7.78, 0, 1.3); dome(15.1, 7.7, 1.4, .18); horn(17, 7.72, -1.2); horn(17, 7.72, 1.6);
      line("white", [[15.6, 7.7, 0], [14.3, 11, 0], [14.1, 11.6, 0]], .09, 7); rod("white", [15, 9.3, -1.5], [15, 9.3, 1.5], .045); rod("white", [16.4, 7.7, .6], [14.8, 9.6, 0], .04); for (const z of [-1.5, 1.5]) { rod("steel", [15, 9.3, z], [15.4, 7.7, z * .7], .012, 3); box("dark", 15, 9.45, z, .14, .24, .14); } box("orange", 14.1, 11.72, 0, .16, .2, .16); box("dark", 14.3, 11.2, .22, .16, .26, .16);
    }
    if (model === "bay") {
      const bow = [[24.4, 3.32, 4.5], [28, 3.36, 4.05], [31.5, 3.4, 3.2], [33.9, 3.4, 2.45]];
      mirror(z => {
        fence(bow.map(([s, y, w]) => [s, y, z * w]), .3, 1.1, [1]); bitts(29.5, 3.26, z * 3.1); bitts(25.5, 3.24, z * 4); fence([[.3, 2.9, z * 4.6], [4.3, 2.9, z * 4.6]], .7, .7, [1, .5]); fence([[1, 5.62, z * 4.42], [5.6, 5.62, z * 4.42]], .62, .8, [1, .5]); ring(5.4, 5.95, z * 4.46);
        rod("white", [1, 1.24, z * 5], [22, 1.24, z * 5], .07, 6); rod("steel", [.2, 2.4, z * 5.02], [24, 2.4, z * 5.02], .045, 5);
        // Two ladders up the sloping front.
        for (const [a, b] of [[[30, 3.55], [27.2, 4.88]], [[26.7, 5.1], [24.4, 6.3]]]) { for (const e of [1.95, 2.3]) rod("steel", [a[0], a[1] + .08, z * e], [b[0], b[1] + .08, z * e], .022, 4); for (let i = 1; i < 9; i++) { const t = i / 9, s = mix(a[0], b[0], t), y = mix(a[1], b[1], t) + .08; rod("steel", [s, y, z * 1.95], [s, y, z * 2.3], .016, 4); } }
        box("lamp", 24.75, 4.72, z * 4.45, .2, .14, .2); box("dark", 23.05, 6.9, z * 4.15, .12, .35, .2); box("white", 25.7, 4.8, z * 4.2, 1.6, .06, .5); fence([[24.15, 6.5, z * 3.5], [24.15, 6.5, z * .3]], .3, 1.1, [1]); for (const s of [8.4, 11.6]) rod("white", [s, 7.5, z * 3.9], [s, 8.2, z * 3.9], .05, 6);
      });
      fence([[33.9, 3.4, -2.45], [33.9, 3.4, 2.45]], .3, 1.1, [1]); fence([[.3, 2.9, -4.6], [.3, 2.9, 4.6]], .7, 1, [1, .5]); fence([[1, 5.62, -4.42], [1, 5.62, 4.42]], .62, 1, [1, .5]); winch(31.6, 3.26, 0, 1.6); box("green", 32.8, 3.4, .4, .8, .3, 1.4); coil(30.7, 3.26, 1.4); line("white", [[33.2, 3.3, .9], [33.2, 4, .9], [32.9, 4.1, .9]], .05, 6); box("ring", 2.4, 5.4, 0, 1.6, .5, 1); box("ring", 3.6, 5.4, 2.4, 1.2, .5, .7);
      box("white", 12.5, 7.62, 0, 8, .25, 2.4); box("grey", 9.4, 7.9, 0, 1.4, .3, 1.6); box("black", 17.2, 7.95, 1.4, .5, .9, .5); box("white", 8.2, 7.75, 2.6, .9, .55, .7); for (const z of [-1.6, -.5, .6, 1.7]) line("black", [[23.95, 6.65, z], [23.55, 7.1, z + .3]], .02, 4);
      put(new T.CylinderGeometry(.2, .6, 3.1, 4).rotateY(PI / 4).translate(20.6, 9.3, 0), "white"); rod("white", [20.6, 10.6, 0], [20, 12.6, 0], .07, 6); for (const [y, w] of [[9.2, 1.6], [10, 1.3], [11, 1]]) { box("white", 20.9, y, 0, .6, .06, w); rod("white", [20.6, y - .35, 0], [20.9, y, w * .4], .03, 4); box("dark", 20.9, y + .18, w * .45, .16, .24, .16); box("dark", 20.9, y + .18, -w * .45, .16, .24, .16); } radar(21.5, 9.22, 0, 1.9); radar(21.2, 10.02, 0, 1.3); box("red", 20, 12.7, 0, .16, .24, .16); dome(22, 8, 1.6, .16); horn(22.4, 8, -1.5); box("white", 22.9, 8.35, 2, .35, .3, .4); rod("white", [22.9, 8, 2], [22.9, 8.3, 2], .04); for (const z of [2.8, -2.8]) rod("steel", [19.4, 8, z], [19.4, 10.4, z], .014, 4);
    }
    if (model === "swift") {
      mirror(z => {
        rod("grey", [2.4, 1.44, z * 4.34], [21.9, 1.46, z * 4.36], .05, 6); fence([[25.2, 2.2, z * 4.05], [27.2, 2.22, z * 3.75], [28.9, 2.24, z * 3.45]], 1.1, .62, [1, .78, .56, .34], "white", .022); fence([[28.9, 2.24, z * 3.45], [28.9, 2.24, z * .8]], 1.1, .7, [1, .78, .56, .34], "white", .022); fence([[2.5, 1.6, z * 4.1], [4.6, 1.6, z * 4.1]], 1.15, .6, [1, .75, .5, .25], "white", .022); fence([[4.6, 3.86, z * 4.05], [5.65, 3.86, z * 4.05]], 1.05, .5, [1, .66, .33], "white", .022); ring(5.05, 4.5, z * 4.1);
        fence([[8.4, 6.98, z * 3.8], [14.2, 6.98, z * 3.8]], .85, .6, [1, .66, .33], "white", .02); bitts(27.6, 2.22, z * 2.7); box("white", 26.9, 2.45, z * 3.3, .5, .5, .35); ring(28.6, 2.85, z * 3.4, .3); box("lamp", 16.4, 6.45, z * 4.08, .4, .16, .16); box("lamp", 18.2, 6.65, z * 3.7, .35, .16, .2);
        // Stern fender bar, ventilator, black door tracks, foot rungs on the sloping front.
        rod("white", [3.4, 1.6, z * 3.2], [3.4, 2.7, z * 3.2], .2, 10); box("white", 3.35, 2.95, z * 3.2, .5, .45, .5, 0, .3); box("white", 10.9, 2.15, z * 4.33, .3, .55, .12); for (let i = 0; i < 7; i++) for (const o of [1.1, 2.7]) box("steel", 24 - i * .6, 4.34 + i * .328, z * o, .05, .05, .34, 0, -.5); line("steel", [[23.4, 4.65, z * 3.2], [23.5, 5, z * 3.2], [23.1, 5.2, z * 3.2]], .025, 5);
      });
      fence([[2.5, 1.6, -4.1], [2.5, 1.6, 4.1]], 1.15, .8, [1, .75, .5, .25], "white", .022); fence([[4.6, 3.86, -4.05], [4.6, 3.86, 4.05]], 1.05, .8, [1, .66, .33], "white", .022); fence([[8.4, 6.98, -3.8], [8.4, 6.98, 3.8]], .85, .8, [1, .66, .33], "white", .02);
      for (const z of [-1.4, 1.2]) { box("blue", 26.6, 2.5, z, 1, .55, .7); coil(27.8, 2.22, z); } line("rope", [[27.6, 2.6, 2.7], [26.6, 3.2, 1.4], [26, 2.4, .6]], .035, 5); winch(25.8, 2.22, -2.2, 1); box("white", 25.6, 2.75, .2, .5, 1, .7); box("grey", 11.4, 7.1, 0, 2.6, .55, 1.8); box("black", 13, 7.25, 1.6, .9, .55, .9); box("grey", 14, 7.2, 2.6, .5, .6, .6);
      radar(18.5, 8.05, -.6, 1.7); radar(17.4, 8.5, 0, 1); box("white", 17.4, 8.2, 0, .5, .7, .5); dome(17.2, 8.1, -1.5, .22); put(new T.CylinderGeometry(.24, .07, .5, 12).rotateZ(-PI / 2).translate(18.9, 8.2, 1), "white"); rod("white", [18.6, 7.9, 1], [18.6, 8.2, 1], .04); box("lamp", 18.8, 8.35, 1.7, .3, .3, .34);
      line("white", [[16.6, 8.1, 0], [15.6, 10.4, 0]], .08, 7); rod("white", [17.2, 8.1, 0], [15.95, 9.7, 0], .05); rod("white", [15.9, 9.5, -.9], [15.9, 9.5, .9], .04); rod("white", [15.9, 9.5, .9], [15.2, 9.45, .4], .03); box("red", 15.55, 10.55, 0, .2, .28, .2); box("dark", 15.9, 9.68, .8, .14, .24, .14); box("dark", 15.9, 9.68, -.8, .14, .24, .14); for (const [s, z] of [[9.4, 3], [12.8, -2]]) rod("white", [s, 6.9, z], [s - .5, 9.2, z], .02, 4);
    }
    if (model === "triple") {
      mirror(z => {
        const half = s => [[50, 6.45], [52, 6], [54, 5.4], [57, 4.25], [60, 2.9], [62.5, 1.5], [64.4, .5]].reduce((p, q, i, all) => s >= q[0] ? mix(q[1], (all[i + 1] ?? q)[1], Math.min(1, (s - q[0]) / (((all[i + 1] ?? [q[0] + 1])[0]) - q[0]))) : p, 6.4), rim = s => 4.5 + sheer(s);
        fence([50.2, 52, 54, 56, 58, 60, 62, 64.2].map(s => [s, rim(s), z * half(s)]), 1.1, 1.5, [1, .68, .36], "white", .038); for (const s of [3, 11, 20.5, 26.8, 34.4, 42]) tyre(s, 1.9, z * 7.03, .5); rod("black", [2, 1.75, z * 6.75], [48, 1.75, z * 7.06], .1, 7); bitts(57, 4.7, z * 2.8); bitts(53.5, 4.3, z * 4);
        fence([[2, 10, z * 5.6], [22, 10, z * 6.6]], .9, 2, [1, .5]); for (const s of [6, 13, 20, 33]) { rod("white", [s, 10.05, z * 4.4], [s, 10.6, z * 4.4], .32, 12); vent(s + 2, 10, z * 2.6); } box("dark", 44.4, 10.35, z * 5.5, 1.5, .26, .08);
        for (const s of [9, 15.5]) { rod("white", [s, 10.5, z * 5], [s + 1.4, 10.5, z * 5], .3, 12); }
        // Anchor in its rust-stained pocket.
        rod("rust", [58.6, 1.5, z * 2.3], [59.3, 3.3, z * 2.75], .1, 6); rod("rust", [57.9, 1.9, z * 2.6], [58.6, 1.4, z * 2.25], .12, 6); rod("rust", [58.6, 1.4, z * 2.25], [59.5, 1.7, z * 2.1], .12, 6); rod("rust", [58.5, 2.6, z * 2.75], [59.7, 2.5, z * 2.3], .08, 6);
      });
      // Forecastle: pale green windlass, blue and orange crates, mushroom vents, steel bitts, coils.
      const D = 4.1; for (const z of [-1.3, 1.3]) { rod("mint", [56.6, D + .75, z - .5], [56.6, D + .75, z + .5], .36, 12); for (const d of [-.55, .55]) put(new T.CylinderGeometry(.52, .52, .08, 14).rotateX(PI / 2).translate(56.6, D + .75, z + d), "mint"); box("mint", 56.6, D + .3, z, 1.1, .6, 1.2); } box("mint", 55.6, D + .5, 0, 1.1, .9, .9); rod("mint", [56.6, D + .75, -2.4], [56.6, D + .75, 2.4], .09, 6);
      for (const [c, s, z] of [["blue", 53, 3.3], ["orange", 54.4, 2.7], ["blue", 53.4, -3.1], ["blue", 59.6, .9], ["orange", 54.9, -2.6], ["wood", 52.4, 4.1], ["wood", 52.4, 1.2]]) box(c, s, D + .4, z, 1, .6, .9, .15);
      for (const [s, z] of [[53.2, 1.9], [53.2, -1.7], [58.6, 1.5]]) { rod("white", [s, D, z], [s, D + 1.05, z], .22, 12); put(new T.CylinderGeometry(.36, .36, .2, 14).translate(s, D + 1.15, z), "white"); }
      for (const z of [-1.6, 1.6]) for (const s of [60, 60.7]) rod("steel", [s, D + .9, z * .8], [s, D + 1.75, z * .8], .17, 10); coil(58, D + .35, -1.3); ring(54.6, D + 1.05, 3.6, .3); line("dark", [[57, D + .5, .4], [58.5, D + .55, .5], [60.4, D + .95, .3]], .07, 5);
      put(new T.CylinderGeometry(.22, .22, .05, 12).translate(64.4, 8.75, 0), "dark"); rod("white", [64.4, 5.8, .06], [64.4, 8.7, .06], .05, 7);
      rod("red", [64.4, 5.8, 0], [64.4, 8.6, 0], .05); rod("white", [12.6, 10, 0], [12.6, 17.4, 0], .17, 9, .09); rod("white", [12.6, 17.4, 0], [12.6, 18.4, 0], .05); rod("white", [12.6, 16.2, -1.1], [12.6, 16.2, 1.1], .04); box("dark", 12.6, 17.8, .2, .2, .3, .2);
      for (const [s, z] of [[4, 4], [4, -4], [22, 4], [22, -4]]) rod("steel", [12.6, 16.6, 0], [s, 10.1, z], .016, 3);
      // Mast: a short tapered post with two broad radar scanners at an angle, lamps on brackets (2023 and 2024 photographs).
      put(new T.CylinderGeometry(.14, .34, 3, 10).translate(44.2, 14.5, 0), "white"); for (const [y, w] of [[13.9, 1.5], [15.1, 1.9]]) { box("white", 44.5, y, 0, 1, .07, w); for (const z of [w * .44, -w * .44]) box("dark", 44.7, y + .2, z, .2, .3, .2); } radar(45, 14.2, 0, 3); radar(44.9, 15.4, 0, 3.4); rod("white", [43.6, 15.7, -1.5], [43.6, 15.7, 1.5], .04); rod("white", [44.2, 16, 0], [44.2, 17, 0], .06); for (const z of [-.22, .22]) box("dark", 44.2, 16.6, z, .22, .34, .18); box("dark", 44.2, 17, 0, .2, .26, .2); dome(41.8, 13.4, 2, .3); horn(47, 13.4, .6);
      box("grey", 33.5, 10.35, 0, 3, .6, 2.4); box("white", 18.5, 10.5, 1.5, 1.6, .9, 1.6);
    }
    if (model === "jet") {
      const deck = s => 2.12 + 1.15 * (t => t * t * (3 - 2 * t))(Math.max(0, Math.min(1, (s - 26) / 21.5))), hull = paint.hull, mast = paint.mast, pale = paint.bar ? "white" : "steel";
      mirror(z => {
        // Rubbing strakes, ribs on the quarter, rails of the after deck, the crew's boxes.
        rod(pale, [1.4, 2.12, z * 5.94], [16.5, 2.12, z * 5.95], .06, 6); rod(pale, [16.5, 2.12, z * 5.95], [33, 2.2, z * 5.9], .06, 6); rod(pale, [33, 2.2, z * 5.9], [40, 2.55, z * 5.5], .06, 6); rod(pale, [.6, .55, z * 5.72], [17.5, .75, z * 5.75], .05, 5); rod(pale, [16.5, 1.55, z * 5.9], [20, 1.55, z * 5.9], .05, 5);
        for (const s of [2.3, 4.2, 6.1]) rod(pale, [s, .6, z * 5.72], [s + 1.4, 2.05, z * 5.92], .045, 5);
        fence([[1.5, 2.14, z * .9], [1.5, 2.14, z * 5.6], [12.2, 2.14, z * 5.6]], 1.05, 1.3, [1, .55], pale, .025); box(hull, 4.8, 2.85, z * 5.25, 1.5, 1.4, .6); box("white", 4.8, 3.2, z * 5.57, .3, .2, .03); bitts(2.6, 2.14, z * 4.4); bitts(10, 2.14, z * 5.2); ring(8, 2.9, z * 5.55); coil(3.4, 2.14, z * 3);
        // Two water jets in each transom, with their steering buckets.
        for (const w of [3.4, 5]) { rod("dark", [.04, .1, z * w], [.5, .1, z * w], .46, 14); rod("steel", [-.1, .1, z * w], [.1, .1, z * w], .5, 14, .42); box("grey", .02, .62, z * w, .2, .12, .8); }
        // Foredeck: rails, yellow bitts and rollers, wing doors, floodlights on the brow.
        for (const s of [42.2, 43.6, 45]) { rod("yellow", [s, deck(s), z * 3], [s, deck(s) + .55, z * 3], .11, 8); rod("yellow", [s, deck(s), z * 2.5], [s, deck(s) + .55, z * 2.5], .11, 8); } box("yellow", 43, deck(43) + .12, z * 1.4, 1.2, .24, .5); coil(44, deck(44), z * 1.2); box(hull, 41.2, deck(41) + .75, z * 4.75, 1.4, 1.5, .5); box("white", 41.3, deck(41) + 1.1, z * 5.02, .35, .25, .03);
        const y = deck(45) + (paint.bar ? 1.05 : .5); fence([[43.2, y - .15, z * 4.7], [45, y, z * 4.4], [46.7, y + .05, z * 4.15]], .6, 1, [1, .5], paint.bar ? hull : "steel", .024); box("lamp", 41.3, 5.35, z * 3.6, .3, .3, .45); box("steel", 41.2, 5.2, z * 3.6, .1, .3, .1);
        // Lamps and cameras along the roof, boxes of rafts, wing mirrors of the bridge.
        box("dark", 24.4, 7.35, z * 5.5, .35, .45, .16); for (const s of [21, 22.6]) rod("white", [s, 7.85, z * 3.4], [s + 1.2, 7.85, z * 3.4], .32, 12); vent(18.4, 7.5, z * 3, hull); rod("steel", [20.6, 7.5, z * 4.6], [20.6, 9.8, z * 4.6], .012, 3); box("dark", 31.7, 8.6, z * 2.2, .1, .1, .7);
      });
      fence([[1.5, 2.14, -.9], [1.5, 2.14, .9]], 1.05, .9, [1, .55], pale, .025); winch(42.6, deck(42.6), 0, 1.4); box("grey", 14.6, 7.75, 0, 3, .5, 2.6); box("grey", 18.5, 7.7, .8, 1.4, .4, 1.4); box(hull, 40.8, deck(41) + .45, 0, .7, .9, 2.2);
      for (const z of [-1.9, -.65, .65, 1.9]) line("black", [[30.7, 8.72, z], [31.9, 7.95, z + .2]], .02, 4);
      // Mast raked aft with cross arms, two radars, horns, searchlights.
      const top = [24.9, 12, 0]; box(mast, 26, 9.55, 0, 1.1, 1.9, .5, 0, .28); rod(mast, [25.8, 10.2, 0], top, .13, 7); for (const [y, w, s] of [[10.6, 1.6, 25.5], [11.3, 1.1, 25.2]]) { rod(mast, [s, y, -w], [s, y, w], .05, 5); for (const q of [-w, w]) box("dark", s, y + .2, q, .16, .26, .16); } box(mast, 26.7, 9.9, 0, 1.6, .08, .8); radar(27.1, 9.95, 0, 1.8); box(mast, 27.9, 9, 0, .5, .6, .5); radar(27.9, 9.3, 0, 2.4); box("red", top[0], 12.1, 0, .16, .26, .16);
      for (const z of [-1.4, 1.5]) { rod("white", [29.3, 8.9, z], [29.3, 9.15, z], .05); put(new T.CylinderGeometry(.24, .2, .4, 12).rotateZ(-PI / 2).translate(29.4, 9.35, z), z < 0 ? "white" : "dark"); } dome(26.4, 8.9, 2, .22); horn(28.6, 8.9, -2.2); for (const z of [-2.6, 2.6]) rod("steel", [25.6, 8.8, z], [25.6, 11.6, z], .014, 3);
    }
    const total = list.reduce((n, g) => n + g.attributes.position.count, 0), out = new T.BufferGeometry(); for (const n of ["position", "normal", "color"]) { const a = new Float32Array(total * 3); let o = 0; for (const g of list) { a.set(g.attributes[n].array, o); o += g.attributes[n].array.length; } out.setAttribute(n, new T.BufferAttribute(a, 3)); } return out;
  });
  const mesh = new T.Mesh(geometry, once("ferry-gear-mat", () => new T.MeshStandardMaterial({ vertexColors: true, roughness: .52, metalness: .08, envMap: env(), envMapIntensity: .45 }))); mesh.name = "prop_ferry_gear"; mesh.castShadow = mesh.receiveShadow = true; boat.add(mesh);
});
