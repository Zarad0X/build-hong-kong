// Lettering on walls, fascias and boards: HK_PROPS.lettering({hk, seed}, detail) gives a function that takes one line at a time,
// in figures read off a photograph, and draws all of them together:
//   const letters = HK_PROPS.lettering({ hk }, detail);
//   letters({ text: "ADMIRALTY CENTRE", font: "Georgia,serif", at: [0, 9, .02], height: .8, depth: .12, off: .05, colour: "#3d3f44" });
//   letters.finish(group);
// `at` is the middle of the letters on the surface they are fixed to; before `turn` they are read from +Z, and always the right way
// round. `height` and `width` are those of the ink itself, as one measures it on a photograph, whatever the typeface.
// This file lays the text out and draws the map model, one picture for all; lettering-cut.js cuts the near letters out of sheet.
window.HK_PROPS = window.HK_PROPS || {};
window.HK_PROPS.lettering = window.HK_PROPS.lettering || (() => {
  const { accepting, pile } = window.HK_PROPS.lib;
  // Estimated where a photograph rarely tells: depth, distance from the wall, colour of the sides.
  const OPTIONS = { text: null, font: null, weight: 700, italic: false, round: 0, spacing: 0, vertical: false, at: [0, 0, 0], turn: 0, height: null, width: null,
    depth: .05, off: 0, colour: null, side: null, finish: "paint", sideFinish: null, shade: null, light: "none", lightColour: "#fff3dc", board: null };
  const BOARD = { width: null, height: null, depth: .1, colour: null, lit: false, both: false };
  const { all, number, one, colour, point, wrong } = accepting("lettering", OPTIONS), boardOf = accepting("lettering", BOARD);

  // Does this canvas draw? In a test without a browser it does not, and every sign stands in as a frame.
  let drawing = null;
  const canvas = (w, h) => { const c = document.createElement("canvas"); c.width = w; c.height = h; return [c, c.getContext("2d", { willReadFrequently: true })]; };
  const draws = () => { if (drawing === null) { const [, x] = canvas(2, 2); x.fillStyle = "#fff"; x.fillRect(0, 0, 2, 2); drawing = x.getImageData(0, 0, 2, 2).data[3] === 255; } return drawing; };

  // Where each sign of the text goes at 200 px, and the box of the ink.
  function layout(o) {
    const [, x] = canvas(8, 8); x.font = `${o.italic ? "italic " : ""}${o.weight} 200px ${o.font}`; const real = draws(), signs = [...o.text], box = [Infinity, Infinity, -Infinity, -Infinity], put = [];
    const add = (t, px, py) => { const m = real ? x.measureText(t) : { width: 150 * [...t].length, actualBoundingBoxLeft: 0, actualBoundingBoxRight: 140 * [...t].length, actualBoundingBoxAscent: 150, actualBoundingBoxDescent: 0 }; put.push([t, px, py]);
      if (t.trim()) { box[0] = Math.min(box[0], px - m.actualBoundingBoxLeft); box[1] = Math.min(box[1], py - m.actualBoundingBoxAscent); box[2] = Math.max(box[2], px + m.actualBoundingBoxRight); box[3] = Math.max(box[3], py + m.actualBoundingBoxDescent); } return m.width; };
    if (o.vertical) signs.forEach((t, i) => { const w = real ? x.measureText(t).width : 150; add(t, -w / 2, i * 200 * (1.06 + o.spacing)); }); else if (o.spacing) { let t = 0; for (const s of signs) t += add(s, t, 0) + 200 * o.spacing; } else add(o.text, 0, 0);
    if (!(box[2] - box[0] > 1 && box[3] - box[1] > 1)) wrong(`${JSON.stringify(o.text)} leaves no ink in ${o.font}.`);
    const e = o.round * 100; box[0] -= e; box[1] -= e; box[2] += e; box[3] += e;
    return { font: x.font, swell: o.round * 200, put, box, aspect: (box[2] - box[0]) / (box[3] - box[1]) };
  }

  function plan(given) {
    const o = all(given); if (typeof o.text !== "string" || !o.text.trim()) wrong("text is what the photograph shows, letter for letter."); if (typeof o.font !== "string" || !o.font.trim()) wrong('font is the typeface nearest to the photograph, such as "Georgia,serif".');
    if (o.height === null) wrong("height is that of the ink, from the lowest edge of the letters to the highest."); number("height", o.height, .015, 20); number("weight", o.weight, 100, 900, ""); number("round", o.round, 0, .15, " of the size of the letters"); number("spacing", o.spacing, -.2, 3, " of the size of the letters"); number("turn", o.turn, -10, 10, ""); point("at", o.at);
    number("depth", o.depth, 0, 1.5); number("off", o.off, 0, .6); if (o.colour === null) wrong("colour is that of the face of the letters."); for (const k of ["colour", "lightColour", "side"]) if (o[k] !== null) colour(k, o[k]); for (const k of ["finish", "sideFinish"]) if (!o[k]?.isMaterial && !(k === "sideFinish" && o[k] === null)) one(k, o[k], ["paint", "steel"]); one("light", o.light, ["none", "face", "halo", "both"]);
    if (o.off && !o.depth) wrong("only letters with a depth stand off from the wall."); if (["halo", "both"].includes(o.light) && !(o.depth + o.off >= .02)) wrong("light behind the letters needs depth and off of 0.02 or more together.");
    if (o.shade !== null) number("shade", o.shade, 0, 1, ""); if (typeof o.vertical !== "boolean" || typeof o.italic !== "boolean") wrong("vertical and italic are true or false.");
    const lay = layout(o), own = o.height * lay.aspect, width = o.width === null ? own : number("width", o.width, .01, 100), stretch = width / own;
    if (draws() && (stretch < .55 || stretch > 1.8)) wrong(`${JSON.stringify(o.text)} is ${own.toFixed(2)} metres wide in this typeface at that height, not ${width}: another typeface, weight or spacing was photographed.`);
    let board = null; if (o.board !== null) { board = boardOf.all(o.board); boardOf.number("board.width", board.width, width, 60); boardOf.number("board.height", board.height, o.height, 40); boardOf.number("board.depth", board.depth, .005, 3); boardOf.colour("board.colour", board.colour); }
    const face = (board?.depth ?? 0) + (o.depth ? o.off + o.depth : .004);
    return { ...o, lay, width, board, base: board?.depth ?? 0, face, sideColour: o.side ?? o.colour, bright: o.light === "face" || o.light === "both", shade: o.light === "none" && o.depth + o.off >= .015 ? o.shade ?? .6 : 0 };
  }

  // The ink in pixels, `high` of them from top to bottom, with a margin of m all round.
  function ink(p, high, m = 2, colour_ = "#fff", paint = null) {
    const wide = Math.max(4, Math.round(high * p.width / p.height)), k = Math.min(1, 4000 / wide), W = Math.round(wide * k), H = Math.max(4, Math.round(high * k)), [c, x] = paint ?? canvas(W + 2 * m, H + 2 * m), [x0, y0, x1, y1] = p.lay.box, [ox, oy] = paint ? paint[2] : [m, m];
    x.save(); x.setTransform(W / (x1 - x0), 0, 0, H / (y1 - y0), ox - x0 * W / (x1 - x0), oy - y0 * H / (y1 - y0)); x.font = p.lay.font; x.fillStyle = colour_; x.textBaseline = "alphabetic"; x.textAlign = "left"; if (p.lay.swell) { x.strokeStyle = colour_; x.lineWidth = p.lay.swell; x.lineJoin = x.lineCap = "round"; } for (const [t, a, b] of p.lay.put) { x.fillText(t, a, b); if (p.lay.swell) x.strokeText(t, a, b); } x.restore();
    return { canvas: c, x, W, H, m };
  }

  // The map model: one picture that holds every line, boards and all.
  function far(plans) {
    const T = window.THREE, b = pile(), rows = [], WIDE = 1024; let y = 0, X = 0, row = 0;
    const cells = plans.map(p => { const box = p.board ?? p, w = box.width, h = box.height, high = Math.max(16, Math.min(128, Math.round(h * 90))), k = Math.min(1, (WIDE - 4) / (high * w / h)), H = Math.max(8, Math.round(high * k)), W = Math.max(4, Math.round(H * w / h)); if (X + W + 4 > WIDE) { y += row; X = row = 0; } const cell = { p, w, h, W, H, x: X + 2, y: y + 2 }; X += W + 4; row = Math.max(row, H + 4); rows.push(cell); return cell; });
    const high = Math.max(4, 2 ** Math.ceil(Math.log2(y + row))), [c, x] = canvas(WIDE, high);
    for (const { p, w, h, W, H, x: u, y: v } of cells) { if (p.board) { x.fillStyle = p.board.colour; x.fillRect(u - 1, v - 1, W + 2, H + 2); } const inkH = H * p.height / h, inkW = W * p.width / w; ink(p, inkH, 0, p.colour, [c, x, [u + (W - inkW) / 2, v + (H - inkH) / 2]]);
      b.place(p.at, p.turn); const z = p.board ? p.board.depth : p.face, q = [[-w / 2, -h / 2, z], [w / 2, -h / 2, z], [w / 2, h / 2, z], [-w / 2, h / 2, z]], uv = [[u, v + H], [u + W, v + H], [u + W, v], [u, v]].map(([a, d]) => [a / WIDE, 1 - d / high]); b.face(q, [0, 0, 1], [1, 1, 1], uv);
      if (p.board?.both) { const back = [[w / 2, -h / 2, 0], [-w / 2, -h / 2, 0], [-w / 2, h / 2, 0], [w / 2, h / 2, 0]]; b.face(back, [0, 0, -1], [1, 1, 1], uv); } }
    const map = new T.CanvasTexture(c); map.colorSpace = T.SRGBColorSpace; map.anisotropy = 4; const mesh = new T.Mesh(b.geometry(), new T.MeshStandardMaterial({ map, transparent: true, alphaTest: .05, depthWrite: false, roughness: .6 }));
    mesh.name = "lettering"; mesh.renderOrder = 3; mesh.userData.sign = true; return [mesh];
  }

  function lettering({ hk, seed = 1, ...rest } = {}, detail) {
    for (const k of Object.keys(rest)) wrong(`"${k}" belongs to a line, not to the set: HK_PROPS.lettering({ hk, seed }, detail) returns the function that takes it.`);
    const plans = [], draw = detail === "map" ? far : list => { if (!lettering.near) wrong("the near model needs the close tier: lettering-cut.js is not loaded."); if (!hk) wrong("give `hk`, the landmark's own makeHKFinishes(...)."); return lettering.near(list, hk, seed); };
    const letters = options => { const p = plan(options); plans.push(p); return p; };
    letters.finish = group => { if (!plans.length) wrong("no line was given before finish()."); const meshes = draw(plans.splice(0)); if (group) group.add(...meshes); return meshes; };
    return letters;
  }
  return Object.assign(lettering, { plan, ink, draws, canvas });
})();
