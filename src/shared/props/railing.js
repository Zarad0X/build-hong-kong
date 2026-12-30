// Railings and balustrades: HK_PROPS.railing({hk, seed}, detail) gives a function that takes one run at a time, in figures read
// off a photograph, and draws all of them together:
//   const rail = HK_PROPS.railing({ hk }, detail);
//   rail({ path: [[0, 0, 0], [6, 0, 0], [6, 0, 4]], height: 1.1, infill: "bars", posts: 1.5 });
//   rail.finish(group);
// `path` lies on the floor. A leg that climbs is a ramp, or a flight of stairs when `risers` says how many steps it has: it then
// starts one tread before the first riser and ends on the edge of the top one, and every post stands on a tread.
// This file works out where everything lies (railing.plan) and draws the map model; railing-parts.js draws the near one.
window.HK_PROPS = window.HK_PROPS || {};
window.HK_PROPS.railing = window.HK_PROPS.railing || (() => {
  const { accepting, pile, rgb } = window.HK_PROPS.lib;
  // Estimated where a photograph rarely tells: section of the rails and bars, thickness of the panels. What holds a run and the gap under
  // its panels differ from place to place and show at once, so they have to be given. `finish` is "paint", "steel" or the landmark's own material.
  const OPTIONS = { path: null, height: null, infill: null, posts: null, risers: 0, closed: false, colour: "#2a2b2d", finish: "paint", fixings: null,
    post: .045, postShape: "square", top: .05, topShape: "round", topColour: null, topFinish: null, rails: null, rail: .03, bars: .12, bar: .014, gap: null, cells: .05, panel: null, pane: 1.2,
    ends: "post", handrail: null, handrailSide: 1 };
  const INFILL = ["none", "bars", "glass", "mesh", "solid"], TURN = Math.PI / 180;
  const { all, number, whole, one, colour, point, wrong } = accepting("railing", OPTIONS);
  const sub = (a, b) => a.map((v, i) => v - b[i]), len = v => Math.hypot(...v);

  function plan(given) {
    const o = all(given);
    if (!(Array.isArray(o.path) && o.path.length > 1)) wrong("path is the line it stands on, [[x, y, z], …], two points or more.");
    o.path.forEach((q, i) => point(`path[${i}]`, q));
    if (o.height === null) wrong("give the height from the floor to the top of the rail."); number("height", o.height, .3, 3);
    if (o.infill === null) wrong(`say what fills it: ${INFILL.join(", ")}.`); one("infill", o.infill, INFILL); for (const k of ["finish", "topFinish"]) if (!o[k]?.isMaterial && !(k === "topFinish" && o[k] === null)) one(k, o[k], ["paint", "steel"]);
    if (o.posts === null) wrong("posts is the distance between them in metres, or 0 for sheets of glass that stand in a channel."); if (o.posts !== 0) number("posts", o.posts, .3, 4);
    if (o.posts === 0 && !["glass", "solid"].includes(o.infill)) wrong(`only glass or solid panels stand without posts, not "${o.infill}".`);
    if (o.fixings === null) wrong(o.posts ? 'fixings is what shows where the posts meet the floor and the panels: "none", "plates", "clamps", or ["plates", "clamps"].' : 'fixings is what the glass stands in: "channel", or "none" where it goes straight into the floor.');
    const fixings = [o.fixings].flat(); fixings.forEach(f => one("fixings", f, o.posts ? ["none", "plates", "clamps"] : ["none", "channel"])); if (fixings.includes("clamps") && !["glass", "mesh", "solid"].includes(o.infill)) wrong("clamps hold panels: glass, mesh or solid.");
    if (o.gap === null) { if (o.posts && ["glass", "mesh", "solid"].includes(o.infill)) wrong("gap is the opening between the floor and the panels, 0 where they reach it."); o.gap = .1; }
    one("postShape", o.postShape, ["square", "round", "flat"]); one("topShape", o.topShape, ["round", "square", "flat", "none"]); one("handrailSide", o.handrailSide, [1, -1]);
    if (o.topShape === "none" && o.infill !== "glass" && o.infill !== "solid") wrong("only glass or a solid panel does without a top rail.");
    number("post", o.post, .012, .5); number("top", o.top, .015, .4); number("rail", o.rail, .008, .15); number("bar", o.bar, .004, .08); number("pane", o.pane, .4, 4); number("cells", o.cells, .01, .3);
    number("bars", o.bars, o.bar * 1.5, .5); for (const k of ["colour", "topColour", "panel"]) if (o[k] !== null || k === "colour") colour(k, o[k]);
    const topH = o.topShape === "none" ? 0 : o.topShape === "flat" ? Math.min(.03, o.top * .4) : o.top, under = o.height - topH;
    const rails = o.rails ?? (o.infill === "bars" ? [o.gap] : []); if (!Array.isArray(rails)) wrong("rails is a list of heights above the floor, without the top one."); rails.forEach((h, i) => number(`rails[${i}]`, h, o.rail / 2, under - o.rail / 2));
    if (o.infill === "bars" && !rails.length) wrong("bars need a rail below them: rails is a list of heights."); number("gap", o.gap, 0, under - .1);
    if (o.handrail !== null) number("handrail", o.handrail, .4, under - .04);
    const ends = Array.isArray(o.ends) ? o.ends : [o.ends, o.ends]; if (ends.length !== 2) wrong("ends is one word, or one for each end."); ends.forEach(e => one("ends", e, ["post", "down", "wall"]));
    if (ends.includes("down") && (o.topShape !== "round" || o.posts === 0)) wrong(`only a round top rail between posts turns down at its end.`);
    if (typeof o.closed !== "boolean") wrong("closed is true for a run that comes back to where it began, else false.");

    // The legs, with the length along the floor plan; those shorter than a hand are a slip of the pen.
    const path = o.closed ? [...o.path, o.path[0]] : o.path, risers = Array.isArray(o.risers) ? o.risers : path.slice(1).map((q, i) => Math.abs(q[1] - path[i][1]) > .01 ? o.risers : 0); let s = 0;
    if (risers.length !== path.length - 1) wrong(`risers is one number, or one for each of the ${path.length - 1} legs.`);
    const legs = path.slice(1).map((b, i) => { const a = path[i], d = sub(b, a), l = Math.hypot(d[0], d[2]), n = whole("risers", risers[i], 0, 60); if (l < .02) wrong(`leg ${i + 1} of the path has no length on the floor plan.`);
      const pitch = Math.atan2(Math.abs(d[1]), l) / TURN; if (pitch > 45) wrong(`leg ${i + 1} climbs at ${pitch.toFixed(0)} degrees; stairs reach 45.`);
      if (n) { const rise = Math.abs(d[1]) / n; if (rise < .08 || rise > .23) wrong(`leg ${i + 1} climbs ${Math.abs(d[1]).toFixed(2)} metres in ${n} risers of ${rise.toFixed(3)}; a riser is 0.08 to 0.23.`); }
      const leg = { a, b, l, s, slope: d[1] / l, dir: [d[0] / l, 0, d[2] / l], n, side: [-d[2] / l, 0, d[0] / l] }; s += l; return leg; });
    const total = s, turnAt = i => { const p = legs[i - 1] ?? (o.closed ? legs[legs.length - 1] : null), q = legs[i] ?? (o.closed ? legs[0] : null); if (!p || !q) return null; return { turn: Math.acos(Math.max(-1, Math.min(1, p.dir[0] * q.dir[0] + p.dir[2] * q.dir[2]))) / TURN, bend: Math.abs(p.slope - q.slope) }; };
    for (let i = 0; i <= legs.length; i++) { const t = turnAt(i); if (t && t.turn > 150) wrong(`the path turns back on itself at point ${i + 1}.`); }

    // A place on the line: the pitch line the rails follow, and the floor or tread under it.
    const legAt = t => legs.find((g, i) => t <= g.s + g.l + 1e-6 || i === legs.length - 1);
    const where = (t, g = legAt(t)) => { const u = Math.max(0, Math.min(1, (t - g.s) / g.l)), y = g.a[1] + (g.b[1] - g.a[1]) * u; let floor = y;
      if (g.n) { const up = g.slope > 0, k = Math.floor((up ? u : 1 - u) * g.n + 1e-6); floor = Math.min(g.a[1], g.b[1]) + Math.abs(g.b[1] - g.a[1]) * k / g.n; }
      return { t, at: [g.a[0] + (g.b[0] - g.a[0]) * u, y, g.a[2] + (g.b[2] - g.a[2]) * u], floor, leg: g }; };
    // Posts: at both ends, at every corner and change of slope, and evenly between them; on stairs in the middle of a tread.
    const inset = o.postShape === "flat" ? .006 : o.post / 2, stands = [];
    if (o.posts) { const fixed = [0]; for (let i = 1; i < legs.length; i++) { const t = turnAt(i); if (t.turn > 25 || t.bend > .12) fixed.push(legs[i].s); } fixed.push(total);
      fixed.forEach((t, i) => { if (i) { const f = fixed[i - 1], n = Math.max(1, Math.round((t - f) / o.posts)); for (let k = 1; k < n; k++) stands.push({ ...where(f + (t - f) * k / n) }); }
        const first = i === 0, last = i === fixed.length - 1; if (last && o.closed) return; if (!o.closed && (first && ends[0] !== "post" || last && ends[1] !== "post")) return;
        stands.push({ ...where(first && !o.closed ? inset : last ? total - inset : t), corner: !first && !last }); });
      for (const q of stands) if (q.leg.n && !q.corner) { const g = q.leg, tread = g.l / g.n, k = Math.floor((q.t - g.s) / tread + 1e-6), t = g.s + (Math.min(g.n - 1, k) + .5) * tread; if (q.t > inset + 1e-6 && q.t < total - inset - 1e-6) Object.assign(q, where(t, g)); }
      stands.sort((a, b) => a.t - b.t); for (let i = stands.length - 1; i > 0; i--) if (stands[i].t - stands[i - 1].t < o.post * 1.5) stands.splice(stands[i].corner ? i - 1 : i, 1); }
    return { ...o, path, legs, total, ends, fixings, rails, topH, under, stands, inset, where };
  }

  // The map model: the top rail, posts as two crossed strips, one line for the rails, and a sheet for panels; glass is its edges.
  function far(plans) {
    const b = pile();
    for (const p of plans) { const c = rgb(p.colour), tc = rgb(p.topH ? p.topColour ?? p.colour : "#6f9186"), up = (q, h) => [q[0], q[1] + h, q[2]], w = Math.max(p.top, .05) / 2;
      for (const g of p.legs) { const e = q => [q, q].map((v, i) => v.map((x, k) => x + g.side[k] * (i ? w : -w))), [a0, a1] = e(g.a), [b0, b1] = e(g.b), h = p.height, l = h - 2 * w;
        b.face([up(a0, h), up(b0, h), up(b1, h), up(a1, h)], [0, 1, 0], tc); for (const [s, q, r] of [[-1, a0, b0], [1, a1, b1]]) b.face([up(q, l), up(r, l), up(r, h), up(q, h)], g.side.map(v => v * s), tc);
        const sheet = (y0, y1, k) => { for (const s of [-1, 1]) b.face([up(g.a, y0), up(g.b, y0), up(g.b, y1), up(g.a, y1)].map(v => v.map((x, i) => x + g.side[i] * s * .012)), g.side.map(v => v * s), k); };
        if (p.infill === "solid") sheet(p.gap, l, rgb(p.panel ?? p.colour)); else if (p.infill === "glass") { if (p.fixings.includes("channel")) sheet(0, .09, c); } else for (const r of p.rails.slice(0, 1)) sheet(r - .02, r + .02, c); }
      if (p.infill !== "solid") p.stands.forEach((q, i) => { const g = q.leg, h = p.under, w_ = Math.max(p.post, .05) / 2, m = [q.at[0], q.floor, q.at[2]]; for (const [d, n] of [[g.dir, g.side], [g.side, g.dir]]) for (const s of [-1, 1]) b.face([[-1, 0], [1, 0], [1, 1], [-1, 1]].map(([x, y]) => [m[0] + d[0] * x * w_, y ? q.at[1] + h : m[1], m[2] + d[2] * x * w_]), n.map(v => v * s), c); }); }
    const T = window.THREE, mesh = new T.Mesh(b.geometry(), new T.MeshStandardMaterial({ vertexColors: true, roughness: .5, metalness: .2 })); mesh.name = "railings"; return [mesh];
  }

  function railing({ hk, seed = 1, ...rest } = {}, detail) {
    for (const k of Object.keys(rest)) wrong(`"${k}" belongs to a run, not to the set: HK_PROPS.railing({ hk, seed }, detail) returns the function that takes it.`);
    const plans = [], draw = detail === "map" ? far : list => { if (!railing.near) wrong("the near model needs the close tier: railing-parts.js is not loaded."); if (!hk) wrong("give `hk`, the landmark's own makeHKFinishes(...)."); return railing.near(list, hk, seed); };
    const rail = options => { const p = plan(options); plans.push(p); return p; };
    rail.finish = group => { if (!plans.length) wrong("no run was given before finish()."); const meshes = draw(plans.splice(0)); if (group) group.add(...meshes); return meshes; };
    return rail;
  }
  return Object.assign(railing, { plan, INFILL });
})();
