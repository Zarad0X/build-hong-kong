// Escalators: HK_PROPS.escalator({hk, rise, ...}) builds one close by, HK_PROPS.escalator.plan({rise, ...}) only
// works out where it lies. The plan is here so that the map model and the floors can use the same figures.
// The origin is the lower comb, at the level of the lower floor and in the middle of all flights; +X is the way up.
// Published: angles, step widths, flat steps, 35 degrees only up to 6 m, radii of 1.0 and 1.5 m, 2.30 m of headroom
//   and 80 mm beside a handrail (KONE Escalator Planning Guide, 2020, pages 9, 12, 13, 14, 40); handrail 1.0 m up,
//   0.68 m from the middle and 80 mm wide, 1.65 or 1.694 m over all with 1 m steps (KONE TransitMaster 140, sheet 8311,
//   page 2); radii above 6 m, truss and pit depth, the plates beyond the comb and at most 50 m (TK Elevator planning guide, page 10).
// Estimated: steps 0.4 m deep, newel shape and its 0.7 m beyond the comb, section of decking, skirt and comb, pitch of
//   cleats and joints, default colours (read off photographs of 2022 to 2026, without a colour chart). See docs/props.md.
window.HK_PROPS = window.HK_PROPS || {};
window.HK_PROPS.escalator = window.HK_PROPS.escalator || (() => {
  const build = () => { throw new Error("HK_PROPS.escalator is for close detail only: call it from close/*.js. On the map draw a plain slope from HK_PROPS.escalator.plan()."); };
  const wrong = text => { throw new Error("HK_PROPS.escalator: " + text); };
  const OPTIONS = { rise: null, angle: 30, step: 1, flights: 1, gap: 0, directions: null, balustrade: "glass", flat: null, light: "none",
    handrail: "#17181a", skirt: "#c4c5c3", panel: "#c4c5c3", steps: "#a3a4a3", comb: "#cfa914", border: true, seed: 1 };
  const one = (name, value, list) => { if (!list.includes(value)) wrong(`${name} is ${list.join(" or ")}, not ${JSON.stringify(value)}.`); };
  function plan(options = {}) {
    const { hk, ...given } = options;
    for (const k of Object.keys(given)) if (!(k in OPTIONS)) wrong(`no option "${k}". There are: ${Object.keys(OPTIONS).join(", ")}. The length follows from rise and angle.`);
    const o = { ...OPTIONS, ...given }, { rise, angle, step } = o;
    if (!Number.isFinite(rise) || rise < 1 || rise > 50) wrong("give `rise`, the height between the two floors, from 1 to 50 metres.");
    one("angle", angle, [30, 35]); one("step", step, [.6, .8, 1]); one("balustrade", o.balustrade, ["glass", "panel"]); one("light", o.light, ["none", "handrail", "skirt"]);
    if (angle === 35 && rise > 6) wrong("35 degrees is allowed up to a rise of 6 m only; use 30.");
    const least = rise > 6 ? 3 : 2, flat = o.flat ?? least;
    if (![2, 3, 4].includes(flat) || flat < least) wrong(`flat, the level steps at each end, is ${least} to 4 for a rise of ${rise} m.`);
    if (![1, 2, 3, 4, 5, 6].includes(o.flights)) wrong("flights, side by side, is a whole number from 1 to 6.");
    if (!(o.gap >= 0 && o.gap <= 20)) wrong("gap, the clear distance between two flights, is 0 to 20 metres.");
    const directions = typeof o.directions === "string" ? [o.directions] : o.directions;
    if (directions && !(directions.length === o.flights && directions.every(d => d === "up" || d === "down"))) wrong(`directions is a list of "up" or "down", one for each of the ${o.flights} flights.`);
    for (const k of ["handrail", "skirt", "panel", "steps", "comb"]) if (!/^#[0-9a-f]{6}$/i.test(o[k])) wrong(`${k} is a colour such as "#17181a".`);

    // The line of the steps: level, curve, slope, curve, level.
    const a = angle * Math.PI / 180, sin = Math.sin(a), cos = Math.cos(a), [r0, r1] = rise > 6 ? [2, 2.6] : [1, 1.5], level = flat * .4;
    const x1 = level, x2 = x1 + r0 * sin, x3 = x2 + (rise - (r0 + r1) * (1 - cos)) * cos / sin, x4 = x3 + r1 * sin, length = x4 + level;
    const y = x => x <= x1 ? 0 : x <= x2 ? r0 - Math.sqrt(r0 * r0 - (x - x1) ** 2) : x <= x3 ? r0 * (1 - cos) + (x - x2) * sin / cos : x < x4 ? rise - r1 + Math.sqrt(r1 * r1 - (x4 - x) ** 2) : rise;
    const slope = x => x <= x1 || x >= x4 ? 0 : x < x2 ? Math.asin((x - x1) / r0) : x <= x3 ? a : Math.asin((x4 - x) / r1);
    // The underside: a level box at each end and the slope between them.
    const depth = 1.05, pit = 1.15, start = -1.15, end = length + 1.38, line = x => y(x2) + (x - x2) * sin / cos - depth / cos;
    const b0 = x2 + (depth / cos - pit - y(x2)) * cos / sin, b1 = b0 + rise * cos / sin, under = x => x <= b0 ? -pit : x >= b1 ? rise - pit : line(x);
    const one_ = step + (o.balustrade === "glass" ? .65 : .694), width = o.flights * one_ + (o.flights - 1) * o.gap;
    return { ...o, flat, directions, length, start, end, overall: end - start, flightWidth: one_, width, headroom: 2.3, pit, y, slope, under,
      middles: Array.from({ length: o.flights }, (_, i) => (i - (o.flights - 1) / 2) * (one_ + o.gap)), bends: [x1, x2, x3, x4], breaks: [b0, b1], radii: [r0, r1],
      // Where the upper floor has to be open: from the first point without headroom under a slab this thick to the plates' far end.
      opening(slab = .3) { let x = 0; while (x < length && y(x) + 2.3 < rise - slab) x += .01; return [x, end]; } };
  }
  return Object.assign(build, { plan });
})();
