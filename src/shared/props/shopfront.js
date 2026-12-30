// Shopfronts: HK_PROPS.shopfront({hk, seed}, detail) gives a function that takes one shop at a time, in figures read off
// a photograph, and draws all of them together:
//   const shop = HK_PROPS.shopfront({ hk, seed: "x" }, detail);
//   shop({ at: [0, 0, 0], turn: 0, width: 6, head: 2.7, bays: ["glass", "door", "glass"], sells: "clothes" });
//   shop.finish(group);
// `at` is on the pavement, in the plane of the wall, in the middle of the opening; before `turn` the shop looks to +Z, and +X
// is to the right for somebody in the street. The wall must be open over width and head: the shop fills the hole.
// This file works out where everything lies (shopfront.plan) and draws the map model, a few faces for a shop;
// shopfront-rooms.js draws the near one, with a room behind the glass. See docs/props.md.
window.HK_PROPS = window.HK_PROPS || {};
window.HK_PROPS.shopfront = window.HK_PROPS.shopfront || (() => {
  const { accepting, pile, rgb } = window.HK_PROPS.lib;
  // Estimated where a photograph rarely tells: depth of the room, height of its ceiling, width of the frame, how full the shelves are.
  const OPTIONS = { at: [0, 0, 0], turn: 0, width: null, head: null, bays: null, floor: 0, steps: "front", setback: .12, sill: 0, transom: null, grid: [1, 1],
    frame: "#1c1d1f", frameWidth: .06, base: "#3a3b3d", reveal: "#8d8a84", fascia: null, depth: 4, ceiling: null,
    wall: "#e6e0d4", back: null, flooring: "tile", floorColour: "#b9b2a6", ceilingColour: "#e9e6df", lamps: "spots", light: "neutral",
    sells: null, tones: null, fittings: null, stock: .9, window: null, figures: 0, header: null, cards: null, lit: false, stands: true, own: [] };
  const FASCIA = { height: null, out: .1, colour: "#1c1d1f", under: "none" };
  // What only this shop has, each at a place the photograph shows. `on` is "glass" (just behind the panes), "back", "left" or "right" (that wall),
  // or "floor" (standing free). `at` is, on the glass and the back wall, [metres to the right of the middle, height above the pavement]; on a side
  // wall [metres behind the glass, height]; on the floor [metres to the right of the middle, metres behind the glass]. The height is that of the
  // middle of a panel, of the foot of shelves and boxes, of the bar of a rail. `out` moves a thing off its wall into the room.
  const OWN = { panel: { on: null, at: null, size: null, colour: null, thick: .012, out: 0, lit: false, paint: null }, box: { on: "floor", at: null, size: null, colour: null, foot: null, out: 0, lit: false, paint: null },
    shelves: { on: null, at: null, size: null, foot: null, out: 0, sells: null, tones: null, stock: .95, rows: null, deep: .32, board: null, back: true }, rail: { on: null, at: null, size: null, foot: null, out: .3, tones: null, stock: .95 } };
  const BAYS = ["glass", "door", "open", "wall", "shutter"], SELLS = ["clothes", "bags", "shoes", "cosmetics", "medicine", "drinks", "books", "phones", "jewels", "food", "nothing"];
  // What stands right behind the glass when the photograph does not say.
  const WINDOW = { clothes: "nothing", bags: "blocks", shoes: "blocks", books: "table", jewels: "cases", phones: "nothing", cosmetics: "nothing", medicine: "nothing", drinks: "nothing", food: "nothing", nothing: "nothing" };
  const { all, number, whole, one, colour, point, wrong } = accepting("shopfront", OPTIONS), fasciaOf = accepting("shopfront", FASCIA);

  function plan(given) {
    const o = all(given), w = o.width;
    point("at", o.at); if (!Number.isFinite(o.turn)) wrong("turn is an angle in radians.");
    number("width", w, .8, 30); number("head", o.head, 1.9, 7); number("floor", o.floor, 0, 1.5); number("setback", o.setback, .05, 4);
    const clear = o.head - o.floor; if (clear < 1.9) wrong(`from the floor to the head there are ${clear.toFixed(2)} metres; nobody gets in under 1.9.`);
    number("sill", o.sill, 0, clear - .5); number("depth", o.depth, .5, 20); number("frameWidth", o.frameWidth, 0, .3); number("stock", o.stock, 0, 1, "");
    if (o.transom !== null) number("transom, above the pavement,", o.transom, o.floor + 1.9, o.head - .2);
    if (!(Array.isArray(o.grid) && o.grid.length === 2)) wrong("grid is [panes across, panes up] in one bay of glass."); whole("grid, across,", o.grid[0], 1, 12); whole("grid, up,", o.grid[1], 1, 8);
    for (const k of ["frame", "base", "reveal", "wall", "floorColour", "ceilingColour"]) colour(k, o[k]);
    for (const k of ["back", "header", "cards", "fittings"]) if (o[k] !== null) colour(k, o[k]);
    if (typeof o.stands !== "boolean") wrong("stands is false where the caller furnishes the middle of the floor, else true.");
    if (typeof o.lit !== "boolean") wrong("lit is true where strips of light run up the uprights, else false.");
    one("flooring", o.flooring, ["tile", "wood", "plain"]); one("lamps", o.lamps, ["spots", "tubes", "panels", "pendants", "off"]); one("light", o.light, ["warm", "neutral", "cool"]);
    if (o.sells === null) wrong(`say what it sells: ${SELLS.join(", ")}. "nothing" is a bare room, such as an office or a lobby.`); one("sells", o.sells, SELLS);
    if (o.tones !== null && !(Array.isArray(o.tones) && o.tones.length > 1)) wrong("tones is a list of at least two colours of the goods."); (o.tones ?? []).forEach((c, i) => colour(`tones[${i}]`, c));
    const window_ = o.window ?? (o.sells === "clothes" && o.figures ? "figures" : WINDOW[o.sells]); one("window", window_, ["figures", "cases", "blocks", "table", "nothing"]); whole("figures", o.figures, 0, 12);
    if ((window_ === "figures") !== o.figures > 0) wrong(`figures is the number of dummies in the window, with window: "figures" and only then.`);
    const ceiling = o.ceiling ?? o.head; number("ceiling, above the pavement,", ceiling, o.head, o.head + 3);

    // Steps rise within the setback, so the front stands behind them.
    // Where they lead to one bay only, or run out on the pavement, they are the caller's own: steps: "none".
    one("steps", o.steps, ["front", "none"]); const steps = o.floor > .05 && o.steps === "front" ? Math.max(1, Math.round(o.floor / .16)) : 0, going = steps ? o.setback / steps : 0;
    if (steps && going < .24) wrong(`${steps} step${steps > 1 ? "s" : ""} up to ${o.floor} m need a setback of at least ${(steps * .24).toFixed(2)} metres.`);

    if (!Array.isArray(o.bays) || !o.bays.length) wrong(`bays, from left to right as seen from the street, is a list of ${BAYS.join(", ")}, or [kind, metres] where the widths differ.`);
    const list = o.bays.map(b => Array.isArray(b) ? b : [b, null]); let fixed = 0, free = 0;
    for (const [kind, wide] of list) { one("a bay", kind, BAYS); if (wide === null) free++; else fixed += number(`a bay of ${kind}`, wide, .1, w); }
    if (free ? fixed > w - free * .3 : Math.abs(fixed - w) > .02) wrong(`the bays given take ${fixed.toFixed(2)} of ${w} metres${free ? `, which leaves too little for the other ${free}` : ""}.`);
    if (window_ === "cases" && o.depth < .62) wrong(`cases behind the glass need a depth of 0.62, not ${o.depth}.`);
    let x = -w / 2; const bays = list.map(([kind, wide]) => { const x0 = x; x += wide ?? (w - fixed) / free; return { kind, x0, x1: x }; });
    for (const b of bays) if (b.kind === "door") number("a door bay", b.x1 - b.x0, .7, 4);
    if (bays.every(b => b.kind === "wall")) wrong("a front of nothing but wall is a wall.");

    if (!Array.isArray(o.own)) wrong("own is a list of this shop's own things: { what: \"panel\", on: \"glass\", at, size, colour }, …");
    const own = o.own.map((given, i) => { const { what, ...rest } = given ?? {}; if (!OWN[what]) wrong(`own[${i}].what is one of ${Object.keys(OWN).join(", ")}, not ${JSON.stringify(what)}.`); const n = k => `own[${i}].${k}`, A = accepting("shopfront", OWN[what]), q = { what, ...A.all(rest) }, solid = what === "box", stands = q.on === "floor";
      one(n("on"), q.on, what === "panel" ? ["glass", "back", "left", "right"] : ["back", "left", "right", "floor"]); for (const [k, m] of [["at", 2], ["size", solid ? 3 : 2]]) if (!(Array.isArray(q[k]) && q[k].length === m && q[k].every(Number.isFinite))) wrong(`${n(k)} is ${k === "at" ? "its place, two figures" : solid ? "[width, height, depth]" : "[width, height]"} in metres.`); q.size.forEach(v => number(n("size"), v, .01, w));
      if ("colour" in q) { if (q.colour === null) wrong(`${n("colour")} is its colour, or the mean of what is painted on it.`); colour(n("colour"), q.colour); } if (q.board) colour(n("board"), q.board); if (q.paint && typeof q.paint !== "function") wrong(`${n("paint")} is a function (context, width, height) that draws the face.`);
      if ("tones" in q) { if (!(Array.isArray(q.tones) && q.tones.length)) wrong(`${n("tones")} is the list of the colours of these goods.`); q.tones.forEach(c => colour(n("tones"), c)); number(n("stock"), q.stock, 0, 1, ""); } if (what === "shelves") { one(n("sells"), q.sells, SELLS.filter(k => k !== "nothing" && k !== "food")); if (q.rows !== null) whole(n("rows"), q.rows, 1, 14); number(n("deep"), q.deep, .1, .8); }
      const side = q.on === "left" || q.on === "right", deep = solid ? q.size[2] : what === "panel" ? q.thick : what === "rail" ? .25 : q.deep, half = q.size[0] / 2, foot = stands ? q.foot ?? o.floor + (what === "rail" ? 1.3 : 0) : q.foot ?? q.at[1], y0 = what === "panel" ? q.at[1] - q.size[1] / 2 : what === "rail" ? foot - q.size[1] : foot, y1 = what === "rail" ? foot : y0 + q.size[1], out = stands ? 0 : q.out;
      if (y0 < o.floor - .001 || y1 > ceiling + .001) wrong(`own[${i}], a ${what}, reaches from ${y0.toFixed(2)} to ${y1.toFixed(2)} m; the room is ${o.floor} to ${ceiling}.`); const [u0, u1] = [q.at[0] - half, q.at[0] + half]; if (side ? u0 < 0 || u1 > o.depth : u0 < -w / 2 || u1 > w / 2) wrong(`own[${i}], a ${what}, ${q.size[0]} m wide, does not fit at ${q.at[0]}.`);
      if (stands ? q.at[1] < 0 || q.at[1] + deep > o.depth : out < 0 || out + deep > (side ? w : o.depth)) wrong(`own[${i}], a ${what}, stands outside the room.`); return { ...q, foot, y0, y1, deep }; });

    let fascia = null;
    if (o.fascia !== null) { fascia = fasciaOf.all(o.fascia); fasciaOf.number("fascia.height", fascia.height, .1, 4); fasciaOf.number("fascia.out", fascia.out, .02, 2); fasciaOf.colour("fascia.colour", fascia.colour); fasciaOf.one("fascia.under", fascia.under, ["none", "spots", "strip"]);
      Object.assign(fascia, { y0: o.head, y1: o.head + fascia.height, middle: [0, o.head + fascia.height / 2, fascia.out] }); }
    return { ...o, bays, own, window: window_, ceiling, steps, going, fascia, front: -o.setback, end: -o.setback - o.depth, sillTop: o.floor + o.sill, closed: bays.every(b => b.kind === "wall" || b.kind === "shutter"),
      // From the shop's own axes to those of whoever placed it, for lettering on the fascia and the like.
      place: ([a, y, z]) => { const c = Math.cos(o.turn), s = Math.sin(o.turn); return [o.at[0] + a * c + z * s, o.at[1] + y, o.at[2] + z * c - a * s]; } };
  }

  // The map model: the fascia, the frame's two heaviest lines, and panes in the colour a lit room has from afar.
  function far(plans) {
    const b = pile(), mix = (a, c, t) => a.map((v, i) => v + (c[i] - v) * t);
    for (const p of plans) {
      b.place(p.at, p.turn); const w = p.width / 2, z = p.front, room = mix(rgb(p.wall).map(v => v * (p.lamps === "off" ? .08 : .5)), rgb("#7d8a8c"), .35), base = rgb(p.base), frame = rgb(p.frame);
      const quad = (x0, x1, y0, y1, d, c) => b.face([[x0, y0, d], [x1, y0, d], [x1, y1, d], [x0, y1, d]], [0, 0, 1], c);
      for (const { kind, x0, x1 } of p.bays) {
        if (kind === "wall" || kind === "shutter") quad(x0, x1, 0, p.head, z, kind === "wall" ? base : rgb("#8f908e"));
        else { const s = kind === "glass" ? p.sillTop : p.floor; if (s > .02) quad(x0, x1, 0, s, z, base); quad(x0, x1, s, p.head, z, kind === "open" ? mix(room, [0, 0, 0], .25) : room); if (x0 > -w + .01) quad(x0 - .04, x0 + .04, s, p.head, z + .03, frame); }
      }
      for (const q of p.own) if (q.on === "glass") quad(q.at[0] - q.size[0] / 2, q.at[0] + q.size[0] / 2, q.y0, q.y1, z + .02, rgb(q.colour));
      if (p.setback > .2) { const c = rgb(p.reveal), e = w - .01; for (const s of [-1, 1]) b.face([[s * e, 0, z], [s * e, 0, 0], [s * e, p.head, 0], [s * e, p.head, z]], [-s, 0, 0], c); b.face([[-w, p.head - .01, z], [w, p.head - .01, z], [w, p.head - .01, 0], [-w, p.head - .01, 0]], [0, -1, 0], c); if (p.floor > .05) { b.face([[-w, 0, 0], [w, 0, 0], [w, p.floor, z], [-w, p.floor, z]], [0, 1, 1], rgb(p.base)); } }
      if (p.fascia) { const { y0, y1, out, colour } = p.fascia, c = rgb(colour); quad(-w, w, y0, y1, out, c); b.face([[-w, y0, 0], [w, y0, 0], [w, y0, out], [-w, y0, out]], [0, -1, 0], c); b.face([[-w, y1, 0], [w, y1, 0], [w, y1, out], [-w, y1, out]], [0, 1, 0], c);
        for (const s of [-1, 1]) b.face([[s * w, y0, 0], [s * w, y0, out], [s * w, y1, out], [s * w, y1, 0]], [s, 0, 0], c); }
    }
    const T = window.THREE, mesh = new T.Mesh(b.geometry(), new T.MeshStandardMaterial({ vertexColors: true, roughness: .5 })); mesh.name = "shopfronts"; return [mesh];
  }

  function shopfront({ hk, seed = 1, ...rest } = {}, detail) {
    for (const k of Object.keys(rest)) wrong(`"${k}" belongs to a shop, not to the set: HK_PROPS.shopfront({ hk, seed }, detail) returns the function that takes it.`);
    const plans = [], draw = detail === "map" ? far : list => { if (!shopfront.near) wrong("the near model needs the close tier: shopfront-rooms.js is not loaded."); if (!hk) wrong("give `hk`, the landmark's own makeHKFinishes(...)."); return shopfront.near(list, hk, seed); };
    const shop = options => { const p = plan(options); plans.push(p); return p; };
    shop.finish = group => { if (!plans.length) wrong("no shop was given before finish()."); const meshes = draw(plans.splice(0)); if (group) group.add(...meshes); return meshes; };
    return shop;
  }
  return Object.assign(shopfront, { plan, SELLS, BAYS });
})();
