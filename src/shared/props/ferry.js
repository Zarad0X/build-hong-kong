// Harbour ferries of Hong Kong: HK_PROPS.ferry({model, name, hull, dirt, seed}, detail).
//   "lamma"  28 m catamaran, navy, white and yellow (Lamma and Peng Chau routes)
//   "bay"    35 m catamaran, white with green slashes (Discovery Bay)
//   "swift"  30 m catamaran, two blues and white (Cheung Chau and Mui Wo, fast)
//   "triple" 65 m three-deck ferry, white over blue and black (Cheung Chau and Mui Wo, ordinary)
//   "jet"    47.5 m high-speed catamaran of the Macau routes; hull: "red", "blue", "white" or {hull, house, roof, boot}
// Metres, y = 0 is the water, the bow points to +X. Shapes are given by s, the distance from the stern.
//
// Hulls are lofted through measured sections. Everything flat on a side (colours, windows, doors, name, seams, rust)
// is painted on one sheet to scale; a second sheet makes the glass shine and the paint dull. No company marks.
window.HK_PROPS = window.HK_PROPS || {};
window.HK_PROPS.ferry = window.HK_PROPS.ferry || (() => {
  const P = window.HK_PROPS, { T, clamp, mix, rng, once, painted } = P.lib, PI = Math.PI;
  const SANS = "Arial,'Helvetica Neue',sans-serif", CJK = "'PingFang HK','Noto Sans CJK TC','Microsoft JhengHei',sans-serif";
  const smooth = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); };
  const lerp = (table, x) => { // Smooth reading of a table [[x, y], ...].
    if (x <= table[0][0]) return table[0][1];
    for (let i = 1; i < table.length; i++) if (x <= table[i][0]) return mix(table[i - 1][1], table[i][1], (x - table[i - 1][0]) / (table[i][0] - table[i - 1][0]));
    return table[table.length - 1][1];
  };
  const TONES = { white: "#dde0dc", dull: "#cfd2ce", deck: "#4d5a55", glass: "#10181b", low: "#1d2529", mid: "#333f45", high: "#55656d", black: "#17191a", navy: "#19213a", red: "#8e3127", orange: "#d9502a", yellow: "#e8d81f", green: "#1f6a4c", crimson: "#b33a40", sky: "#85b7c8", blue: "#3a6078", tunnel: "#0c1119", grey: "#8a908f", roof: "#b9beba" };
  const NAMES = Object.keys(TONES), SWATCH = TONES;

  // ======== The four designs. box: length, half beam, height painted. ========
  const MODELS = {
    lamma: { L: 28, W: 4, top: 7.2, k: 72, names: [["SEA STAR", "海鈴"], ["SEA SUPERB", "海永"], ["SEA SILVER"], ["SEA SUCCESS"]] },
    bay: { L: 35, W: 5, top: 7.8, k: 60, names: [["DiscoveryBay 3"], ["DiscoveryBay 1"], ["DiscoveryBay 7"]] },
    swift: { L: 30, W: 4.3, top: 7.2, k: 68, names: [["FIRST FERRY XI", "新輝拾壹"]] },
    triple: { L: 65, W: 7, top: 10.4, k: 38, names: [["XIN FEI", "新飛"], ["XIN GUANG", "新光"]] },
    jet: { L: 47.5, W: 5.9, top: 8.9, k: 46, names: [[""]] },
  };
  // The colours of the high-speed craft. `bar`: a roll bar over the after roof and one long band of windows (red boats
  // of 2008); without it a fin on each side and windows in separate rows (blue boats of 2007).
  const HULLS = {
    red: { hull: "#b22a28", house: "#dcdcd6", roof: "#b6322e", boot: "#20262f", mast: "#e4e6e2", bar: true },
    blue: { hull: "#1d4390", house: "#1d4390", roof: "#28509c", boot: "#1b2129", mast: "#25488f", bar: false },
    white: { hull: "#232650", house: "#dadcd9", roof: "#d3d6d3", boot: "#4a2521", mast: "#e4e6e2", bar: false },
  };
  // Licence number and passenger limit as painted on the boats that were photographed close enough to read.
  const REG = { "SEA STAR": ["A 143337", "401 P."], "SEA SILVER": ["A 143738"], "SEA SUPERB": ["A139155"], "DiscoveryBay 3": ["A9163", "507P"], "FIRST FERRY XI": ["A10343", "235P"], "XIN FEI": ["A4623", "1324 P."] };
  // Sheer of the three-decker: how far the colours climb towards the bow.
  const sheer = s => 1.35 * smooth(38, 65, s) + .2 * smooth(8, 0, s);

  const PAINT = {
    lamma(q, name) {
      const { rect, poly, glass, text, seams, door } = q;
      rect(0, 28, -1, 2.55, SWATCH.navy); rect(0, 28, -1, .22, SWATCH.red); rect(0, 28, 2.55, 7.2, SWATCH.white);
      q.touch([.5, 27], .4, 2.4, 60, ["40,52,104", "10,14,34", "46,58,104"]); q.touch([10, 22], 3.7, 6, 26, ["255,255,255", "205,206,200"]);
      poly([[.4, 3.5], [8.1, 3.5], [10.6, 6.7], [.4, 6.7]], SWATCH.yellow);
      for (const [a, w, c] of [[8.1, .55, SWATCH.white], [8.65, .3, SWATCH.yellow], [8.95, .3, SWATCH.white], [9.25, .55, SWATCH.yellow]]) poly([[a, 3.5], [a + w, 3.5], [a + w + 2.5, 6.7], [a + 2.5, 6.7]], c);
      seams([3.2, 6.1, 9.4, 12, 15.2, 18.3, 21.6, 24.4], .3, 2.5, .35); seams([4.6, 9.4, 13.1, 16.2], 3.6, 5, .14);
     
      for (const [a, w] of [[4.3, .75], [5.35, .24], [5.8, .24]]) poly([[a, .3], [a + w, .3], [a + w + 1.5, 2.6], [a + 1.5, 2.6]], "#e6e8e6");
      glass([[1, 2.52], [22.9, 2.52], [21, 3.5], [1, 3.5]], [2.1, 3.3, 5, 6.3, 7.4, 8.5, 9.7, 10.8, 15, 16.1, 17.2, 18.3, 19.4], .1, .16);
      poly([[21, 3.5], [22.9, 2.52], [25.3, 2.52], [23.1, 3.05]], "#16181a");
      glass([[8, 4.92], [18.9, 4.92], [16.4, 5.95], [8, 5.95]], [9.1, 10.2, 11.3, 12.4, 13.5, 14.6, 15.7], .09, .13);
      // Open after deck behind clear roll-down sheets.
      rect(.7, 7.7, 4.85, 6.1, "#3a3f3e"); for (const [a, b, c] of [[.8, 2.3, "#8d928e"], [2.45, 4, "#575c59"], [4.15, 5.8, "#9b9f9b"], [5.95, 7.6, "#a9aca7"]]) { q.blind(a, b, 4.95, 6.05, c); } rect(.6, 7.9, 4.78, 4.86, "#c9b81c");
      for (const a of [3.6, 8]) for (let i = 0; i < 9; i++) rect(a, a + .95, 2.6 + i * .1, 2.65 + i * .1, "#3a4146"); for (let i = 0; i < 8; i++) rect(2.9, 4.3, 4.0 + i * .09, 4.04 + i * .09, "#a99c20");
      door(12, 13, 1.15, 3.4, "#20242b"); door(13.05, 14.05, 1.15, 3.4, "#20242b"); rect(11.95, 14.1, 3.48, 3.62, "#dfe2de"); rect(11, 11.55, 1.35, 2.1, "#0d1018"); for (const a of [12.2, 12.75, 13.3]) rect(a, a + .16, .75, 1.35, "#aeb4b8", 6);
      text([...(name[1] ?? "")].join(" "), 23.6, 2.05, .3, "#e8eae8", CJK, 3); text(name[0].replace(" ", "   "), 23.6, 1.5, .36, "#eceeec", SANS, 3); q.disc(22.1, 2.12, .17, "#b9bec4"); q.disc(22.1, 2.12, .11, "#0c0f16");
      rect(24.4, 27.6, .5, .55, "#3b4a78"); rect(21.6, 26, 2.44, 2.56, "#8a9396"); const no = REG[name[0]]; if (no) { text(no[0], 16, 1.78, .42, "#e4e7e5", "'Arial Narrow',Arial,sans-serif", 2); text(no[1], 21.75, 1.3, .15, "#d7dad8", SANS, .7); } for (const a of [.35, 27]) for (let i = 0; i < 3; i++) text(String(2 + 2 * i), a, .3 + i * .25, .1, "#e8eae8", SANS, .3);
      for (const a of [12.35, 13.7]) { rect(a - .03, a + .03, 1.2, 3.45, "#0b0c0e"); q.block(a - .03, a + .03, 1.2, 3.45, 200); } q.grime([.3, 27], 2.45, .8, 34, "20,20,22"); q.grime([1, 20], 4.85, 1, 26, "80,74,40"); q.water(.22);
    },
    // Measured along the side in the photograph of 2026-11-10.
    bay(q, name) {
      const { rect, poly, glass, text, seams } = q, lime = "#93b73a", dark = "#1d5b42";
      rect(0, 35, -1, 7.9, "#e2e4e0"); rect(0, 35, -1, .12, "#4a2521"); rect(0, 35, 0, 1.85, "#dadcd8");
      rect(0, 23.2, 1.88, 2.36, dark); poly([[23.2, 1.88], [23.45, 2.36], [23.2, 2.36]], dark); rect(23.2, 35, 2.2, 2.32, dark); poly([[23.9, 1.86], [34, 1.98], [34, 2.08], [23.9, 1.98]], dark); for (const a of [.25, .75]) poly([[a, 1.86], [a + .25, 1.86], [a + .35, 2.4], [a + .1, 2.4]], "#dadcd8"); rect(0, 35, 2.36, 2.42, "#8e9391"); q.block(0, 35, 2.34, 2.46, 200);
      rect(1, 22, 1.2, 1.32, "#e6e8e5"); rect(1, 22, 1.12, 1.2, "#8f9693"); q.block(1, 22, 1.16, 1.34, 215);
      q.touch([1, 33], .3, 1.8, 40, ["255,255,255", "176,182,178"]); q.touch([5, 24], 4.4, 7.2, 24, ["255,255,255", "205,200,184"]);
      // Slashes: over the lower windows and again below them, leaning aft towards the foot.
      poly([[22.9, 4.35], [23.4, 4.35], [24.6, 6.15], [24.1, 6.15]], SWATCH.green); poly([[21.3, 4.3], [22.1, 4.3], [22.4, 4.75], [21.6, 4.75]], lime);
      for (const [a, w] of [[18.1, .75], [16.5, .75], [12.8, .6], [11.25, .42], [10, .28]]) poly([[a, 4.3], [a + w, 4.3], [a + w + .68, 5.72], [a + .68, 5.72]], SWATCH.green);
      for (const [a, w, c] of [[24.5, .55], [23.5, .62], [21.4, .6], [19.9, 1.05, lime], [17.2, .66], [15.75, .55], [12, .42], [10.65, .32], [9.35, .22]]) poly([[a, 2.62], [a + w, 2.62], [a + w + .36, 3.36], [a + .36, 3.36]], c ?? SWATCH.green);
      rect(6, 24.6, 4.24, 4.3, "#a7aca8"); rect(6, 24.6, 4.3, 4.34, "#f1f3f0"); q.block(6, 24.6, 4.28, 4.38, 210); rect(7.6, 21, 7.2, 7.24, "#b4b9b5");
      seams([5.5, 8.2, 11, 13.7, 16.4, 19.1, 21.8], 4.4, 7.2, .13); seams([3, 6, 9, 12, 15, 18, 21, 24, 27, 30], .2, 1.8, .13); seams([27.2, 30.2, 32.6], 2.45, 3.3, .1);
      glass([[6.7, 3.38], [24.85, 3.38], [24.85, 4.2], [7.25, 4.2]], [7.7, 8.8, 9.9, 11, 12.1, 13.2, 16.4, 17.6, 18.8, 20, 21.2, 22.4, 23.6], .07); glass([[7.7, 5.9], [19.6, 5.9], [21, 7.35], [20.1, 7.35], [19.4, 6.8], [8.35, 6.8]], [8.9, 10, 11.1, 12.2, 13.3, 16.3, 17.4, 18.5], .07);
      q.slide(13.95, 15.85, 2.5, 4.2, 3.38, "#dfe1dd"); q.slide(13.95, 15.85, 4.5, 6.85, 5.9, "#dfe1dd"); q.louvre(4.9, 6.35, 3.6, 4.2, "#d5d8d4", "#8d9391");
      for (const s of [9, 12.6, 18.8, 21.6]) { rect(s, s + .32, 4.9, 5.02, "#c3c7c3"); q.block(s, s + .32, 4.9, 5.02, 220); rect(s - 1.5, s - 1.35, 4.42, 4.56, "#5a5f5d"); }
      const no = REG[name[0]], thin = "'Arial Narrow',Arial,sans-serif"; text(name[0], 29.3, 3.02, .44, "#3a78b4", thin, 3.6); text(name[0], 6.6, 2.92, .46, "#3a78b4", thin, 3.7); if (no) { text(no[0], 26.3, 2.98, .34, "#3a78b4", SANS, 1.25); text(no[1], 25.35, 3.05, .2, "#3a78b4", SANS, .7); }
      for (const s of [27.4, 24.7, 1.6]) { rect(s, s + .62, 2.46, 2.74, "#9ea19c"); rect(s + .12, s + .5, 2.5, 2.68, "#3b3a36"); q.block(s, s + .62, 2.46, 2.74, 180); } rect(33.4, 33.85, 2.72, 2.88, "#6d716e", 4);
      q.grime([.4, 34], 1.85, 1.2, 60, "96,88,74"); q.grime([4, 24], 3.36, .6, 36, "104,92,70"); q.grime([7, 20], 5.88, 1.2, 40, "104,92,70"); q.grime([7, 24], 4.24, .5, 26, "120,92,60"); q.water(.12);
    },
    // Measured along the side in the photograph of 2022-08-06, which is almost square to the boat.
    swift(q, name) {
      const { rect, poly, glass, text, seams } = q, blue = "#38647b", red = "#74292b", white = "#e2e4e1";
      rect(0, 30, -1, 7.4, white); poly([[0, -1], [30, -1], [30, .98], [0, .48]], red); poly([[0, .48], [30, .98], [30, 2.04], [22.9, 2.0], [22.2, 1.46], [7.8, 1.42], [7.8, 1.66], [4.5, 1.66], [4.5, 1.52], [2.3, 1.5], [2.1, 1.78], [0, .66]], blue);
      poly([[30, 2.0], [22.9, 1.96], [22.2, 1.42], [7.8, 1.38], [7.8, 1.42], [22.2, 1.47], [22.9, 2.02], [30, 2.06]], "#97a09f"); q.level([[30, 1.98], [22.9, 1.94], [22.2, 1.4], [2.3, 1.36], [2.3, 1.46], [22.2, 1.5], [22.9, 2.04], [30, 2.08]], 205); poly([[17.5, .85], [6, .64], [6, .7], [17.5, .92]], "#4a86a4"); q.level([[17.5, .85], [6, .64], [6, .7], [17.5, .92]], 200); poly([[29.4, .55], [21, .42], [21, .48], [29.4, .63]], "#8d3a39");
      q.touch([1, 29], .7, 1.4, 34, ["70,130,158", "20,60,84"]); q.touch([5, 23], 1.6, 6, 40, ["255,255,255", "196,200,196"]);
      seams([3, 6, 9.5, 13, 17, 20.5, 24, 27], .5, 1.4, .2); seams([10.4, 17.4], 1.6, 2.5, .12); seams([7.9, 17.2], 3.8, 4.95, .12); rect(6, 23, 3.72, 3.78, "#8c9291"); q.block(6, 23.5, 3.72, 3.84, 215);
      glass([[7.2, 2.46], [23.2, 2.56], [23.2, 3.1], [22.5, 3.66], [7.95, 3.56]], [8.6, 10.2, 11.9, 15.4, 17, 18.6, 20.2, 21.8], .06); glass([[7.4, 4.98], [15.1, 5.04], [16.2, 6.02], [8.1, 5.98]], [9.2, 10.8, 12.4, 14], .06);
      q.slide(12.65, 14.6, 1.24, 3.5, 2.5, white); rect(12.65, 14.6, 1.24, 1.42, blue); rect(6, 16.6, 6.22, 7.4, "#6fb5cc"); rect(6, 16.6, 6.2, 6.24, "#4a8ba3");
      const full = `${name[1] ?? ""} ${name[0]}`, ink = "#2f5870"; text(full, 11.6, 4.1, .56, ink, CJK, 7.2); text(full, 22.9, 2.24, .3, ink, CJK, 4.3); const no = REG[name[0]]; if (no) { text(no[0], 26.9, 1.52, .3, "#cfd8da", SANS, 1.1); text(no[1], 20.3, 2.2, .13, ink, SANS, .5); }
      for (const a of [19.35, 18.5]) { rect(a, a + .5, 4.42, 4.84, "#9aa19f"); rect(a + .05, a + .45, 4.47, 4.79, "#c2c7c3"); q.block(a, a + .5, 4.42, 4.84, 170); } q.louvre(18.1, 18.32, 5.85, 6.05, "#c9cdca"); poly([[8, 3.85], [5.7, 3.85], [5.7, 4.86], [7.2, 4.86], [7.8, 4.5]], "#c9cdca"); q.louvre(5.75, 6.25, 3.9, 4.8, "#d6d9d6", "#6b7270");
      q.grime([.4, 29], 1.4, .8, 40, "30,30,30"); q.grime([5, 23], 2.48, .8, 34, "92,86,74"); q.grime([6, 20], 4.95, .9, 26, "110,100,80"); q.water(.2);
    },
    triple(q, name) {
      const { band, rect, poly, pane, text, seams } = q, y = (s, h) => h + sheer(s);
      rect(0, 65, -1, 10.6, "#dfe1dc"); band(0, 65, s => -1, s => y(s, 1.75), "#15171a"); band(0, 65, s => y(s, 1.75), s => y(s, 3.05), "#3f6a8c"); band(0, 65, s => y(s, 3.03), s => y(s, 3.1), "#d8dcda"); rect(0, 65, -1, .1, "#4a211c");
      q.touch([2, 48], 3.2, 9, 90, ["255,255,255", "186,182,168"]);
      // Car-deck openings with rounded lower corners, canvas and gear behind them.
      for (const [a, b] of [[5.6, 13], [16.5, 25.8], [31, 41.6]]) { poly([[a, 4.5], [a + .25, 3.6], [a + .7, 3.08], [b - 1.1, 3.08], [b, 4.5]], "#c9ccc8"); poly([[a + .14, 4.4], [a + .36, 3.65], [a + .76, 3.18], [b - 1.18, 3.18], [b - .2, 4.4]], "#1d2022"); for (let s = a + .9; s < b - 1.9; s += 1.75) { const c = q.noise(); q.blind(s, s + 1.36, c < .3 ? 3.7 : 3.22, 4.36, c < .45 ? "#b7b2a4" : c < .8 ? "#8d8b83" : "#3a3b39"); rect(s + 1.45, s + 1.55, 3.18, 4.4, "#b9bcb8"); rect(s + 1.47, s + 1.53, 3.18, 3.6, "#94623f"); } rect(a + 1, b - 1, 3.62, 3.67, "#a9aca8"); }
      // Passenger decks: pairs aft, a long row forward; the upper deck has wider panes.
      for (const a of [1.6, 2.7, 4.6, 5.8, 7, 8.2, 9.7, 10.9, 12.4, 13.6]) pane(a, a + .92, 5.55, 6.5); for (let i = 0; i < 8; i++) pane(17.2 + i * 1.28, 18.15 + i * 1.28, 5.55, 6.5); for (let i = 0; i < 9; i++) pane(31.4 + i * 1.72, 32.65 + i * 1.72, 5.6, 6.55); pane(46.9, 48.3, 5.6, 6.6);
      for (let i = 0; i < 5; i++) pane(4.6 + i * 2.35, 6.2 + i * 2.35, 8.05, 9.0); for (let i = 0; i < 12; i++) pane(17 + i * 2.48, 18.85 + i * 2.48, 8.05, 9.02); pane(46.7, 48.6, 8.05, 9.05);
      rect(27.6, 30.2, 2.3, 6.8, "#9ea3a0"); rect(27.7, 30.1, 2.4, 6.7, "#e2e5e1"); rect(27.85, 29.95, 4.5, 4.56, "#8b908e"); rect(28.88, 28.92, 2.4, 6.7, "#8b908e");
      seams([4, 8, 12, 16, 20, 24, 30.8, 35, 39, 43, 47], 4.4, 9.3, .1); rect(0, 49, 7.22, 7.28, "#b6bab6"); rect(0, 49, 4.62, 4.68, "#bcc0bc"); for (const s of [45, 47, 49, 51]) { q.disc(s, 4.75, .2, "#9da2a0"); q.disc(s, 4.75, .14, "#15191b"); }
      { const no = REG[name[0]]; if (no) { text(no[0], 57.6, 3.42, .5, "#dfe5e6", SANS, 2.4); text(no[1], 53.6, 4.55, .26, "#25282a", SANS, 1.3); } for (let i = 0; i < 4; i++) text(String(8 + 2 * i), 60.3 + i * .25, .3 + i * .5, .22, "#e6e8e6", SANS, .5); }
      for (const [a, b] of [[5.6, 13], [16.5, 25.8], [31, 41.6]]) { rect(a + .7, b - 1.2, 3.18, 3.42, "rgba(120,72,42,.4)"); q.level([[a + .14, 4.4], [a + .76, 3.18], [b - 1.18, 3.18], [b - .2, 4.4]], 70); } q.touch([2, 62], .3, 1.7, 60, ["60,52,46", "0,0,0", "96,60,44"]); q.grime([5, 41], 3.3, .9, 40, "128,70,38");
      text(name[1] ?? "", 55.9, 4.85, .95, "#25282a", "'Kaiti TC','STKaiti',serif", 2.6); text(name[0], 59, 4.95, .72, "#25282a", SANS, 3.4);
      q.grime([1, 62], 3.0, 1.2, 70, "24,22,22"); q.grime([3, 48], 5.5, 1.1, 60, "112,86,60"); q.grime([3, 48], 8, 1.1, 46, "112,92,70"); q.grime([44, 64], 4.4, .9, 24, "120,74,44"); q.water(.1);
    },
  };

  // Measured on the photographs of 2008-11-16 (red), 2014-01-25 and 2025-11-05 (blue), all nearly square to the boat.
  PAINT.jet = (q, name, c) => {
    const { rect, poly, glass, text, seams } = q, line = s => 2.12 + 1.15 * smooth(26, 47.5, s), two = c.house !== c.hull;
    rect(0, 47.5, -1, 9, c.house); poly([[0, -1], [47.5, -1], [47.5, 4.6], [43, 3.75], [40, 3.1], [0, 3.05]], c.hull);
    if (two && !c.bar) { rect(0, 47.5, 2.45, 9, c.house); poly([[30, 2.45], [47.5, 2.45], [47.5, 3.3], [40, 2.75]], c.hull); }
    if (c.bar) { poly([[42.4, 3.4], [47.5, 3.2], [47.5, 9], [36, 9], [36.9, 5.6]], c.hull); rect(0, 26, 7.02, 9, c.roof); poly([[26, 7.02], [33, 6.55], [33, 9], [26, 9]], c.roof); }
    poly([[0, -1], [47.5, -1], [47.5, 2.9], [44, 2.35], [39, 1.2], [31, .62], [0, .36]], c.bar ? c.boot : c.hull); if (!c.bar) rect(0, 47.5, -1, .24, c.boot);
    q.touch([1, 46], .5, 2, 34, ["255,255,255", "30,30,34", "120,110,100"].slice(two ? 0 : 1)); q.touch([10, 40], 4.5, 7, 40, ["255,255,255", "0,0,0"]);
    seams([4, 8, 12, 16, 20, 24, 28, 32, 36, 40, 43], .5, 2.1, .16); seams([12, 16, 21, 25.5, 30, 34.5, 38], 4.45, 5.6, .13); rect(0, 47, 2.08, 2.12, "rgba(0,0,0,.3)");
    // Three ribs slant over the after quarter.
    for (const s of [2.3, 4.2, 6.1]) { poly([[s, .5], [s + .12, .5], [s + 1.5, 2.05], [s + 1.38, 2.05]], "rgba(0,0,0,.3)"); q.level([[s, .5], [s + .12, .5], [s + 1.5, 2.05], [s + 1.38, 2.05]], 205); }
    const bars = (a, b, d) => { const l = []; for (let s = a + d; s < b - .5; s += d) l.push(s); return l; }, frame = (a, b, y0, y1) => { q.block(a, b, y0, y1, 168); for (const s of [a, b - .06]) rect(s, s + .06, y0, y1, "rgba(0,0,0,.4)"); rect(a, b, y1 - .06, y1, "rgba(0,0,0,.4)"); for (const s of [a + .28, b - .36]) { rect(s, s + .08, y0 + .2, y1 - .15, "#9da3a3"); q.block(s, s + .08, y0 + .2, y1 - .15, 200); } };
    if (c.bar) {
      glass([[12.6, 3.08], [40.6, 3.08], [38.6, 3.95], [36, 4.38], [13.6, 4.38]], bars(13.2, 40, 1.66), .05); glass([[9.9, 5.72], [25.6, 5.72], [23.9, 6.95], [10.7, 6.95]], bars(10.6, 25, 1.5), .05);
      rect(18, 19.8, 2.3, 4.45, c.house); frame(18, 19.8, 2.3, 4.45); rect(18.75, 19.15, 3.55, 4.05, "#1c2226", 4); frame(18.1, 19.75, 4.8, 7.1); rect(18.4, 19.5, 5.75, 6.9, "#262c30");
    } else {
      glass([[20.9, 3.05], [40.8, 3.05], [40.8, 4.28], [20.9, 4.28]], bars(20.9, 40.8, 1.66), .05); glass([[20.8, 5.68], [28.9, 5.68], [28.9, 6.82], [20.8, 6.82]], bars(20.8, 28.9, 1.5), .05); glass([[13.2, 5.62], [15.7, 5.62], [15.7, 6.8], [13.2, 6.8]], [14.45], .05); glass([[16.8, 5.62], [18, 5.62], [18, 6.8], [16.8, 6.8]], [], .05);
      for (const [a, b] of [[2.3, 4.4], [4.75, 7]]) { rect(18.4, 20.5, a, b, c.house); frame(18.4, 20.5, a, b); }
    }
    for (const s of [22.4, 29.5, 34.6]) { rect(s, s + .7, 2.55, 2.72, "rgba(0,0,0,.35)", 4); q.block(s, s + .7, 2.55, 2.72, 96); } q.louvre(30.6, 31.3, 5.75, 6.3, c.house, "rgba(0,0,0,.45)");
    if (name[0]) text(name[0], 43, 2.75, .3, "#e6e8e6", SANS, 3); for (let i = 0; i < 4; i++) text(String(1 + i) + "M", 45, .1 + i * .42, .16, "#d8dbd8", SANS, .5);
    q.grime([1, 46], 2.1, 1.1, 60, "60,46,34"); q.grime([13, 40], 3.05, .6, 40, "90,70,50"); q.grime([10, 30], 5.65, .8, 34, "80,72,60"); q.water(.3);
  };

  function sheets(model, name, dirt, far, paint) {
    const M = MODELS[model], K = M.k * (far ? .3 : 1), M0 = .5, SIDE = Math.ceil((M.L + 1) * K), ROW = Math.ceil((M.top + 1) * K), W = SIDE + Math.ceil(24 * (far ? .5 : 1)), H = ROW * 2;
    const key = `ferry/${model}${paint ? "/" + paint.key : ""}/${name}/${dirt}/${far}`, SWATCH = paint ? { ...TONES, navy: paint.hull, white: paint.house, crimson: paint.roof } : TONES, shine = document.createElement("canvas"); shine.width = W; shine.height = H; const g = shine.getContext("2d");
    // Relief: plates that wave a little between their frames, seams, sunk windows, raised doors and belts. Mid grey is flush.
    const lift = far ? null : document.createElement("canvas"), h = lift?.getContext("2d"); if (lift) { lift.width = W; lift.height = H; }
    const map = painted(key, W, H, c => {
      g.fillStyle = "rgb(0,112,12)"; g.fillRect(0, 0, W, H); if (h) { h.fillStyle = "#808080"; h.fillRect(0, 0, W, H); }
      for (const row of [0, 1]) {
        const X = s => row ? SIDE - (s + M0) * K : (s + M0) * K, Y = y => (row + 1) * ROW - (y + 1) * K, noise = rng(key + "/marks");
        const trace = (ctx, pts) => { ctx.beginPath(); pts.forEach(([s, y], i) => i ? ctx.lineTo(X(s), Y(y)) : ctx.moveTo(X(s), Y(y))); ctx.closePath(); };
        const poly = (pts, colour) => { c.fillStyle = colour; trace(c, pts); c.fill(); }, glossy = pts => { g.fillStyle = "rgb(0,22,70)"; trace(g, pts); g.fill(); };
        const rect = (a, b, y0, y1, colour, r = 0) => { c.fillStyle = colour; if (r) { c.beginPath(); c.roundRect(Math.min(X(a), X(b)), Y(y1), Math.abs(X(a) - X(b)), (y1 - y0) * K, r); c.fill(); } else c.fillRect(Math.min(X(a), X(b)), Y(y1), Math.abs(X(a) - X(b)), (y1 - y0) * K); };
        const level = (pts, v) => { if (!h) return; h.fillStyle = `rgb(${v},${v},${v})`; trace(h, pts); h.fill(); }, block = (a, b, y0, y1, v) => level([[a, y0], [b, y0], [b, y1], [a, y1]], v);
        const q = {
          level, block,
          rect, poly, noise,
          band(a, b, lo, hi, colour) { const low = [], high = []; for (let i = 0; i <= 60; i++) { const s = mix(a, b, i / 60); low.push([s, lo(s)]); high.unshift([s, hi(s)]); } poly([...low, ...high], colour); },
          disc(s, y, r, colour) { c.fillStyle = colour; c.beginPath(); c.arc(X(s), Y(y), r * K, 0, 7); c.fill(); },
          text(t, s, y, h, colour, font, wide) { if (!t) return; c.fillStyle = colour; c.textAlign = "center"; c.textBaseline = "middle"; c.font = `700 ${h * 1.35 * K}px ${font}`; c.fillText(t, X(s), Y(y), wide * K); },
          seams(list, y0, y1, a) { for (const s of list) { block(s, s + .03, y0, y1, 96); rect(s, s + .02, y0, y1, `rgba(0,0,0,${a})`); rect(s + .02, s + .035, y0, y1, `rgba(255,255,255,${a * .5})`); } },
          // Tinted glass in one black band: each pane has a little of the cabin behind it, a drawn curtain at one side, sky across the top.
          glass(pts, bars, thick) {
            c.save(); trace(c, pts); c.fillStyle = "#1a1c1f"; c.fill(); c.clip(); level(pts, 104); const ys = pts.map(p => p[1]), y0 = Math.min(...ys), y1 = Math.max(...ys), ss = pts.map(p => p[0]), a = Math.min(...ss), b = Math.max(...ss), at = [a, ...bars, b], t = Math.max(.05, thick);
            at.slice(1).forEach((e, i) => {
              const p0 = at[i] + t, p1 = e - t, l = p1 - p0; if (l < .2) return; const v = noise(), f = c.createLinearGradient(0, Y(y1), 0, Y(y0)); f.addColorStop(0, `rgb(${62 + 26 * v},${78 + 28 * v},${88 + 28 * v})`); f.addColorStop(.45, `rgb(${40 + 14 * v},${50 + 16 * v},${57 + 16 * v})`); f.addColorStop(1, "#22292d");
              c.fillStyle = f; c.fillRect(Math.min(X(p0), X(p1)), Y(y1 - .07), l * K, (y1 - y0 - .14) * K); block(p0, p1, y0 + .07, y1 - .07, 92);
              for (let q = p0 + .12; q < p1 - .3; q += .5) { c.fillStyle = `rgba(20,24,30,${.3 + .3 * noise()})`; c.beginPath(); c.roundRect(X(q + .2) - .19 * K, Y(y0 + .5), .38 * K, .5 * K, .1 * K); c.fill(); }
              if (noise() < .72) { const w = l * (.14 + .16 * noise()), o = noise() < .8 ? p0 : p1 - w; rect(o, o + w, y0 + .08, y1 - .08, `rgba(150,166,172,${.3 + .25 * noise()})`); for (let u = 0; u < 3; u++) rect(o + w * (u + .4) / 3, o + w * (u + .55) / 3, y0 + .08, y1 - .08, "rgba(40,50,56,.45)"); }
              if (noise() < .5) rect(p0 + l * .2, p0 + l * .75, y1 - .24, y1 - .2, `rgba(232,240,238,${.25 + .4 * noise()})`);
              g.fillStyle = "rgb(0,18,75)"; g.save(); trace(g, pts); g.clip(); g.fillRect(Math.min(X(p0), X(p1)), Y(y1 - .07), l * K, (y1 - y0 - .14) * K); g.restore();
            });
            c.restore();
          },
          // Sliding door in the ship's side: black glass above, painted plate below, two tracks with their catches.
          slide(a, b, y0, y1, sill, plate) { block(a - .04, b + .04, y0 - .04, y1 + .04, 88); block(a, b, y0, y1, 150); rect(a, b, y0, sill, plate); rect(a, b, sill, y1, "#1c1f22"); for (const e of [a, b - .03]) rect(e, e + .03, y0, y1, "rgba(0,0,0,.55)"); rect(a, b, y0, y0 + .03, "rgba(0,0,0,.5)"); rect(a - .1, b + .1, y1, y1 + .07, "#23272a"); for (const e of [a + (b - a) * .22, a + (b - a) * .78]) { rect(e - .035, e + .035, sill - .75, y1 - .15, "#7d7768"); block(e - .035, e + .035, sill - .75, y1 - .15, 190); for (let y = sill - .6; y < y1 - .3; y += .3) rect(e - .02, e + .02, y, y + .06, "#2a2a28"); } },
          louvre(a, b, y0, y1, tone, gap = "#4b5154") { rect(a, b, y0, y1, tone); for (let y = y0 + .05; y < y1 - .04; y += .11) { rect(a + .03, b - .03, y, y + .045, gap); block(a + .03, b - .03, y, y + .05, 80); } },
          // Areas touched up with paint of nearly the same colour, squarish, as a roller leaves them.
          touch([a, b], y0, y1, n, rgbs) { for (let i = 0; i < n; i++) { const s = mix(a, b, noise()), y = mix(y0, y1, noise()), w = .25 + 1.3 * noise() ** 2; rect(s, s + w, y, Math.min(y1, y + .15 + .7 * noise()), `rgba(${rgbs[Math.floor(noise() * rgbs.length)]},${.05 + .15 * noise()})`, 3); } },
          pane(a, b, y0, y1) { rect(a - .09, b + .09, y0 - .09, y1 + .09, "#c4c8c4", .12 * K); block(a - .09, b + .09, y0 - .09, y1 + .09, 165); block(a, b, y0, y1, 84); rect(a, b, y0, y1, "#1a2023", .1 * K); const v = noise(); rect(a, b, mix(y0, y1, .45), y1, `rgba(120,145,155,${.12 + .3 * v})`, .1 * K); rect(a + .1, b - .1, y0, y0 + .3, `rgba(150,130,100,${.15 + .3 * noise()})`); if (v < .25) rect(a, (a + b) / 2, y0, y1, "rgba(198,194,180,.7)"); rect((a + b) / 2 - .02, (a + b) / 2 + .02, y0, y1, "#8f9592"); glossy([[a, y0], [b, y0], [b, y1], [a, y1]]); },
          blind(a, b, y0, y1, colour) { rect(a, b, y0, y1, colour); for (let i = 0; i < 9; i++) { const s = mix(a, b, noise()), w = .03 + .12 * noise(); rect(s, Math.min(b, s + w), y0, y1, `rgba(${noise() < .5 ? "255,255,255" : "0,0,0"},${.05 + .12 * noise()})`); } },
          door(a, b, y0, y1, colour) { rect(a, b, y0, y1, colour); rect(a + .08, b - .08, y0 + .1, y1 - .1, "rgba(120,130,140,.12)"); rect(a + .14, b - .14, y1 - 1.05, y1 - .2, "#1b2327"); rect(a, a + .03, y0, y1, "rgba(0,0,0,.6)"); rect(b - .12, b - .08, (y0 + y1) / 2 - .2, (y0 + y1) / 2 + .2, "#a8adaf"); },
          // Runs of dirt or rust below a line, more of them in some places than in others.
          grime([a, b], y, long, n, rgb) { for (let i = 0; i < n * (.4 + dirt); i++) { const s = mix(a, b, noise()), d = long * (.25 + .75 * noise()), w = (.02 + .1 * noise() * noise()) * K, f = c.createLinearGradient(0, Y(y), 0, Y(y - d)); f.addColorStop(0, `rgba(${rgb},${(.12 + .4 * noise()) * (.35 + dirt)})`); f.addColorStop(1, `rgba(${rgb},0)`); c.fillStyle = f; c.fillRect(X(s), Y(y), Math.max(1, w), d * K); } },
          // Weed and a wet dark band at the water, scrapes where the boat has rubbed the fenders.
          water(line) { const f = c.createLinearGradient(0, Y(line + .5), 0, Y(-.2)); f.addColorStop(0, "rgba(30,36,28,0)"); f.addColorStop(1, `rgba(30,38,26,${.45 + .3 * dirt})`); c.fillStyle = f; c.fillRect(Math.min(X(0), X(M.L)), Y(line + .5), M.L * K, 1.6 * K); for (let i = 0; i < 60 * (.4 + dirt); i++) { const s = mix(.5, M.L - 1, noise()), y = mix(line + .2, 2.1, noise()); rect(s, s + .3 + 1.6 * noise(), y, y + .015 + .02 * noise(), `rgba(${noise() < .6 ? "210,212,208" : "20,20,20"},${.08 + .2 * noise()})`); } },
        };
        c.save(); c.beginPath(); c.rect(0, row * ROW, SIDE, ROW); c.clip(); PAINT[model](q, name.split("|"), paint);
        for (let i = 0; i < 40; i++) { const s = mix(0, M.L, noise()), y = mix(.4, M.top, noise()), r = mix(.5, 2.4, noise()) * K, f = c.createRadialGradient(X(s), Y(y), 0, X(s), Y(y), r); f.addColorStop(0, `rgba(${noise() < .5 ? "255,255,255" : "60,56,48"},${.03 + .06 * noise()})`); f.addColorStop(1, "rgba(0,0,0,0)"); c.fillStyle = f; c.fillRect(X(s) - r, Y(y) - r, 2 * r, 2 * r); }
        if (h) { h.save(); h.beginPath(); h.rect(0, row * ROW, SIDE, ROW); h.clip(); for (let i = 0; i < M.L * 9; i++) { const s = mix(0, M.L, noise()), y = mix(0, M.top, noise()), r = mix(.35, 1.1, noise()) * K, v = noise() < .5 ? 0 : 255, f = h.createRadialGradient(X(s), Y(y), 0, X(s), Y(y), r); f.addColorStop(0, `rgba(${v},${v},${v},.09)`); f.addColorStop(1, `rgba(${v},${v},${v},0)`); h.fillStyle = f; h.fillRect(X(s) - r, Y(y) - r, 2 * r, 2 * r); } h.restore(); }
        c.restore();
      }
      const cell = H / NAMES.length; NAMES.forEach((n, i) => { c.fillStyle = SWATCH[n]; c.fillRect(SIDE, i * cell, W - SIDE, cell + 1); g.fillStyle = n === "glass" ? "rgb(0,20,80)" : n === "deck" || n === "tunnel" || n === "roof" ? "rgb(0,215,0)" : "rgb(0,112,12)"; g.fillRect(SIDE, i * cell, W - SIDE, cell + 1); });
    }, { repeat: false });
    const gloss = once("texture:" + key + "/gloss", () => { const t = new T.CanvasTexture(shine); t.anisotropy = 4; return t; });
    const relief = far ? null : once("texture:" + key + "/relief", () => { const t = new T.CanvasTexture(lift); t.anisotropy = 4; return t; });
    return { map, gloss, relief, uv: (s, y, z) => [((z < 0 ? SIDE - (s + M0) * K : (s + M0) * K)) / W, 1 - ((z < 0 ? 2 : 1) * ROW - (clamp(y, -1, M.top) + 1) * K) / H], plain: n => [(SIDE + (W - SIDE) / 2) / W, 1 - (NAMES.indexOf(n) + .5) / NAMES.length] };
  }

  // Collects one skin: lofts are smooth along the boat and sharp at the chines, flat plates stay flat.
  function skin(L, sheet) {
    const pos = [], nor = [], tex = [], A = new T.Vector3(), B = new T.Vector3(), N = new T.Vector3();
    const put = (p, n, u) => { pos.push(p[0] - L / 2, p[1], p[2]); nor.push(n.x, n.y, n.z); tex.push(u[0], u[1]); };
    const tri = (a, b, c, tone) => { A.set(b[0] - a[0], b[1] - a[1], b[2] - a[2]); B.set(c[0] - a[0], c[1] - a[1], c[2] - a[2]); N.crossVectors(A, B); if (N.lengthSq() < 1e-10) return; N.normalize(); const z = a[2] + b[2] + c[2]; for (const p of [a, b, c]) put(p, N, tone ? sheet.plain(tone) : sheet.uv(p[0], p[1], z)); };
    const quad = (a, b, c, d, tone) => { tri(a, b, c, tone); tri(a, c, d, tone); };
    const both = (...q) => { const tone = q.pop(), m = q.map(p => [p[0], p[1], -p[2]]).reverse(); if (q.length === 3) { tri(...q, tone); tri(...m, tone); } else { quad(...q, tone); quad(...m, tone); } };
    // rows[j][i]: lines running along the boat, one above the other.
    const loft = (rows, tone) => { const n = rows[0].length, at = (j, i) => rows[Math.min(rows.length - 1, Math.max(0, j))][Math.min(n - 1, Math.max(0, i))], normal = (j, i, j0) => { A.fromArray(at(j, i + 1)).sub(B.fromArray(at(j, i - 1))); const up = new T.Vector3().fromArray(at(j0 + 1, i)).sub(B.fromArray(at(j0, i))); return A.clone().cross(up).normalize(); };
      for (const s of [1, -1]) for (let j = 0; j < rows.length - 1; j++) for (let i = 0; i < n - 1; i++) { const c = [[j, i], [j, i + 1], [j + 1, i + 1], [j + 1, i]], order = s > 0 ? [0, 1, 2, 0, 2, 3] : [0, 2, 1, 0, 3, 2]; for (const o of order) { const [a, b] = c[o], p = at(a, b), v = normal(a, b, j); put([p[0], p[1], p[2] * s], new T.Vector3(v.x, v.y, v.z * s), tone ? sheet.plain(tone) : sheet.uv(p[0], p[1], s)); } } };
    // A plate standing on each side: outline [s, y], half width by place.
    const sides = (outline, wide, tone) => { const shape = outline.map(([s, y]) => new T.Vector2(s, y)); for (const f of T.ShapeUtils.triangulateShape(shape, [])) { const p = f.map(i => [outline[i][0], outline[i][1], wide(outline[i][0], outline[i][1])]); both(...p, tone); } };
    // A plate from side to side along a line [s, y, half width]: decks, roofs, sloping fronts.
    const across = (line, tone) => line.slice(1).forEach((b, i) => { const a = line[i]; quad([a[0], a[1], -a[2]], [a[0], a[1], a[2]], [b[0], b[1], b[2]], [b[0], b[1], -b[2]], tone); });
    // A cabin: half outlines [s, z] from the middle of the front to the middle of the back, at foot and head; panes in a band of the wall.
    const cabin = (foot, head, y0, y1, tone, band, panes, over = .12, lid = "white", rim = tone, space = .09, round = false) => {
      const p = (i, t) => [mix(foot[i][0], head[i][0], t), mix(y0, y1, t), mix(foot[i][1], head[i][1], t)];
      for (let i = 0; i < foot.length - 1; i++) {
        const n = panes?.[i] ?? 0; both(p(i, 0), p(i + 1, 0), p(i + 1, 1), p(i, 1), tone); if (!n) continue;
        const a = p(i, .5), b = p(i + 1, .5), dx = b[0] - a[0], dz = b[2] - a[2], l = Math.hypot(dx, dz), o = [-dz / l * -.03, dx / l * -.03]; const out = (t, v) => { const e = p(i, v), f = p(i + 1, v); return [mix(e[0], f[0], t) - dz / l * -.03 * (o ? 1 : 1), e[1], mix(e[2], f[2], t) + dx / l * -.03]; };
        const gap = (round || !sheet.relief ? space : .05) / l; if (sheet.relief && !round) both(out(0, band[0] - .03), out(1, band[0] - .03), out(1, band[1] + .03), out(0, band[1] + .03), "black"); for (let q = 0; q < n; q++) { const u = q / n + gap / 2, w = (q + 1) / n - gap / 2; if (!sheet.relief) { both(out(u, band[0]), out(w, band[0]), out(w, band[1]), out(u, band[1]), "glass"); continue; }
          // Rounded corners in a dark rubber seal; the glass is dark at the foot and takes the sky higher up.
          const wide = (w - u) * l, tall = (band[1] - band[0]) * (y1 - y0), r = round ? Math.min(.14, wide * .2, tall * .2) : .03, ring = (g, d, tones) => { const at = (x, y) => { const q = out(u + (w - u) * x / wide, band[0] + (band[1] - band[0]) * y / tall); return [q[0] - dz / l * -d, q[1], q[2] + dx / l * -d]; }, c = r - g * .4, X0 = g, X1 = wide - g, Y0 = g, Y1 = tall - g, lines = [[X0 + c, X1 - c, Y0], [X0, X1, Y0 + c], [X0, X1, mix(Y0, Y1, .5)], [X0, X1, Y1 - c], [X0 + c, X1 - c, Y1]]; for (let e = 0; e < 4; e++) { const f = lines[e], h = lines[e + 1]; both(at(f[0], f[2]), at(f[1], f[2]), at(h[1], h[2]), at(h[0], h[2]), tones[e]); } };
          if (round) ring(0, 0, ["black", "black", "black", "black"]); ring(round ? .05 : 0, .012, ["low", "low", "mid", "high"]); }
      }
      const c = [head.reduce((t, q) => t + q[0], 0) / head.length], grow = ([s, z]) => [s + Math.sign(s - c[0]) * over, z ? z + over : 0]; const lip = head.map(grow);
      for (let i = 0; i < lip.length - 1; i++) { both([lip[i][0], y1, lip[i][1]], [lip[i + 1][0], y1, lip[i + 1][1]], [lip[i + 1][0], y1 + .22, lip[i + 1][1]], [lip[i][0], y1 + .22, lip[i][1]], rim); both([lip[i][0], y1 + .22, lip[i][1]], [lip[i + 1][0], y1 + .22, lip[i + 1][1]], [c[0], y1 + .34, 0], lid); both([lip[i][0], y1, lip[i][1]], [lip[i + 1][0], y1, lip[i + 1][1]], [c[0], y1, 0], tone); }
    };
    return { tri, quad, both, loft, sides, across, cabin, geometry() { const g = new T.BufferGeometry(); g.setAttribute("position", new T.Float32BufferAttribute(pos, 3)); g.setAttribute("normal", new T.Float32BufferAttribute(nor, 3)); g.setAttribute("uv", new T.Float32BufferAttribute(tex, 2)); return g; } };
  }

  // Twin hulls under a flat deck. deck: height by s; rake: how far the stem leans; stem: where it stands across.
  function twin(k, { L, W, beam, stem, rake, deck, roof, from, flare = .12, tail = "dull", far, steps = [], aft = 0 }) {
    const S = far ? [...new Set([0, ...steps, .55, .8, .93, 1])].sort((a, b) => a - b) : [...new Set([0, ...steps, .1, .3, .5, .62, .7, .77, .83, .88, .92, .95, .975, .99, 1])].sort((a, b) => a - b), outer = [], water = [], keel = [], inner = [], top = [];
    for (const t of S) {
      const s = t * L, b = smooth(from, 1, t), y = deck(s), out = mix(W, stem, b ** 1.6), wl = mix(W - flare, stem, b ** 1.15), lean = h => s - rake * (1 - (h + .7) / (y + .7)) * smooth(from - .1, 1, t) + (aft && aft * clamp((h - .3) / (y - .3)) * smooth(.12, 0, t)), inn = mix(W - beam, stem, b ** 1.6);
      outer.push([lean(y), y, out]); water.push([lean(.2), .2, wl]); keel.push([lean(-.7), -.7, mix(W - beam / 2, stem, b)]); inner.push([lean(.2), .2, mix(inn + .25, stem, b)]); { const h = Math.min(roof, y - .12); top.push([lean(h), h, inn]); }
    }
    k.loft([water, outer]); k.loft([keel, water]); k.loft([inner, keel], "tunnel"); k.loft([top, inner], "tunnel");
    k.loft([top.map(([s, y]) => [Math.min(s, L * .93), y + .02, 0]), top.map(([s, y, z]) => [Math.min(s, L * .93), y + .02, z])], "tunnel");
    const low = Math.min(roof, deck(0) - .12); const lo = aft * clamp((low - .3) / (deck(0) - .3)); k.both([0, -.7, W - beam], [0, -.7, W], [lo, low, W], [lo, low, W - beam], aft ? tail : "tunnel"); k.quad([lo, low, -W], [lo, low, W], [aft, deck(0), W], [aft, deck(0), -W], tail);
    return outer;
  }
  // The deck over the hulls: from edge to edge, with the lip of the bow.
  const plate = (k, edge, drop, tone) => { k.loft([edge.map(([s, y]) => [s, y - drop, 0]), edge.map(([s, y, z]) => [s, y - drop, z])], tone); const n = edge.length - 1; };

  const BUILD = {
    lamma(k, far) {
      const deck = s => 2.55 + .12 * smooth(20, 28, s), edge = twin(k, { L: 28, W: 4, beam: 2.5, stem: 3.35, rake: 1.5, deck, roof: 1.5, from: .8, tail: "navy", far }); plate(k, edge, .02, "deck");
      k.across([[27.25, 1.5, 3.3], [27.5, 2.66, 3.35]], "navy");
      const wide = (s, y) => Math.min(4 - .035 * (y - 2.5), lerp([[22.5, 4], [25.5, 3.86], [27.4, 3.5]], s));
      k.sides([[.6, 2.5], [22.5, 2.55], [25.4, 2.6], [27, 2.68], [25.4, 3.12], [22.5, 4.3], [18, 6.15], [17, 6.45], [.6, 6.45]], wide);
      // The white roof slopes down to a bowed eave; under it stands the front bulkhead with its windows and door. The sides
      // run on as two wings to the end of the foredeck.
      k.across([[.6, 6.45, 3.86], [17, 6.45, 3.86]], "white"); k.across([[17, 6.42, 3.86], [18, 6.12, 3.87], [20, 5.3, 3.9]], "white");
      const N = far ? 2 : 10, z = i => -3.62 + 7.24 * i / N, eave = i => 22.85 + .6 * (1 - (z(i) / 3.62) ** 2), wall = i => eave(i) - .14;
      for (let i = 0; i < N; i++) { const a = z(i), b = z(i + 1); k.quad([20, 5.3, a], [20, 5.3, b], [eave(i + 1), 4.12, b], [eave(i), 4.12, a], "white"); k.quad([eave(i), 4.12, a], [eave(i + 1), 4.12, b], [eave(i + 1), 4.03, b], [eave(i), 4.03, a], "dull"); k.quad([eave(i), 4.03, a], [eave(i + 1), 4.03, b], [wall(i + 1), 4.03, b], [wall(i), 4.03, a], "dull"); k.quad([wall(i), 2.6, a], [wall(i), 4.03, a], [wall(i + 1), 4.03, b], [wall(i + 1), 2.6, b], "white"); }
      const on = c => 22.71 + .6 * (1 - (c / 3.62) ** 2) + .05, plate2 = (c, w, y0, y1, tone, d = 0) => k.quad([on(c - w / 2) + d, y0, c - w / 2], [on(c + w / 2) + d, y0, c + w / 2], [on(c + w / 2) + d, y1, c + w / 2], [on(c - w / 2) + d, y1, c - w / 2], tone);
      if (!far) { for (const c of [3.05, 2.12, 1.2, .32, -2.5]) { plate2(c, .74, 2.84, 3.62, "black"); plate2(c, .62, 2.91, 3.55, "glass", .02); } plate2(-1.05, .98, 2.62, 3.92, "dull"); plate2(-1.05, .88, 2.66, 3.86, "white", .02); plate2(-1.05, .5, 3.0, 3.6, "glass", .04); }
      for (const m of [1, -1]) { const line = [[20, 5.3], [22.5, 4.27], [25.4, 3.12], [27.05, 2.68]]; line.slice(1).forEach((b, i) => { const a = line[i], wa = wide(...a), wb = wide(...b), ta = a[0] < 21 ? .28 : .34, tb = .34 - .1 * (i === 2); k.quad([a[0], a[1], m * wa], [b[0], b[1], m * wb], [b[0], b[1] + .02, m * (wb - tb)], [a[0], a[1] + .02, m * (wa - ta)], "white"); if (b[0] > 22) k.quad([a[0], a[1] + .02, m * (wa - ta)], [b[0], b[1] + .02, m * (wb - tb)], [b[0], 2.6, m * (wb - tb)], [a[0], 2.6, m * (wa - ta)], "dull"); }); }
      k.cabin([[19.6, 0], [19.35, 1.6], [18.3, 2.95], [13.1, 3.15], [13, 0]], [[18.45, 0], [18.25, 1.55], [17.4, 2.78], [13.2, 2.98], [13.1, 0]], 5.35, 6.08, "white", null, null, 0);
      k.across([[.6, 2.5, 3.95], [.6, 4.4, 3.95]], "navy"); k.across([[.6, 4.4, 3.9], [.6, 6.45, 3.86]], "yellow"); k.across([[.57, 4.95, 3.5], [.57, 6.05, 3.5]], "glass"); if (!far) { for (const z of [-2.4, 2.4]) k.quad([.57, 2.65, z - .5], [.57, 2.65, z + .5], [.57, 4.25, z + .5], [.57, 4.25, z - .5], "grey"); k.quad([.57, 3.1, -1.4], [.57, 3.1, 1.4], [.57, 4.1, 1.4], [.57, 4.1, -1.4], "glass"); } k.across([[.1, 6.62, 3.95], [7.5, 6.62, 3.95]], "yellow");
      if (!far) { k.across([[.1, 6.46, 3.95], [.1, 6.62, 3.95]], "yellow"); for (const z of [3.95, -3.95]) k.quad([.1, 6.46, z], [7.5, 6.46, z], [7.5, 6.62, z], [.1, 6.62, z], "yellow"); }
      k.cabin([[18.3, 0], [18.15, 1.5], [17.3, 2.7], [13.4, 2.9], [13.3, 0]], [[17.4, 0], [17.25, 1.5], [16.5, 2.6], [13.6, 2.75], [13.5, 0]], 6.1, 7.45, "white", [.32, .9], [3, 2, 5, 2], .16, "orange", "orange");
    },
    bay(k, far) {
      const deck = s => 2.42 + .1 * smooth(22, 35, s), edge = twin(k, { L: 35, W: 5, beam: 3.1, stem: 3.2, rake: 5.2, deck, roof: 1.65, from: .68, flare: .35, far });
      // The bulwark goes round the bow in one piece, leaning inwards.
      const rail = edge.map(([s, y, z]) => [s - .55 * smooth(24, 35, s), y + .5 + .38 * smooth(4, 6, s), z - .2 - .5 * smooth(24, 35, s)]), n = edge.length - 1; k.loft([edge, rail]); plate(k, rail, .16, "deck"); k.quad([edge[n][0], edge[n][1], -edge[n][2]], edge[n], rail[n], [rail[n][0], rail[n][1], -rail[n][2]], "white"); k.across([[34.3, 1.65, 3.2], [35, 2.52, 3.2]], "white"); k.quad([0, 2.42, -4.8], [0, 2.42, 4.8], [0, 2.92, 4.75], [0, 2.92, -4.75], "white");
      const wide = (s, y) => 4.84 - .12 * (y - 3) - .02 * Math.max(0, s - 24), at = (s, y) => [s, y, wide(s, y)];
      k.sides([[4.4, 2.5], [24.9, 2.5], [24.9, 4.6], [23, 6.25], [21.6, 7.5], [7.1, 7.5], [6, 5.9], [5.3, 4.85]], wide); k.across([[4.4, 2.5], [5.3, 4.85], [6, 5.9], [7.1, 7.5], [21.6, 7.5]].map(p => at(...p)), "white");
      if (!far) for (const y of [4.36]) k.both([6, y, wide(6, y)], [24.6, y, wide(24.6, y)], [24.6, y, wide(24.6, y) + .09], [6, y, wide(6, y) + .09], "white");
      // The upper deck runs on over the stern as a slab with its own bulwark.
      k.both([.7, 4.85, 4.6], [6, 4.85, 4.6], [6, 5.62, 4.5], [1, 5.62, 4.5], "white"); k.quad([.7, 4.85, -4.6], [.7, 4.85, 4.6], [1, 5.62, 4.5], [1, 5.62, -4.5], "white"); k.across([[.7, 4.85, 4.6], [6, 4.85, 4.6]], "dull"); k.across([[.9, 5.1, 4.5], [6, 5.1, 4.5]], "deck");
      if (!far) { for (const z of [-3, 3]) k.quad([4.62, 2.9, z - .45], [4.62, 2.9, z + .45], [5.2, 4.4, z + .45], [5.2, 4.4, z - .45], "grey"); k.quad([4.6, 2.9, -1.6], [4.6, 2.9, 1.6], [5.1, 4.2, 1.6], [5.1, 4.2, -1.6], "glass"); for (const z of [-2.6, 0, 2.6]) k.quad([6.2, 6.1, z - 1], [6.2, 6.1, z + 1], [6.85, 7.05, z + 1], [6.85, 7.05, z - 1], "glass"); }
      // Front in facets: two sloping planes in the middle, flat cheeks with the crew doors, the windscreen under the red roof.
      const foot = [30.6, 3.2, 2.7], knee = [26.9, 4.95, 3.45], brow = [24, 6.45, 3.85], A = [24.9, 3, 4.82], B = [24.9, 4.6, 4.62], C = [23, 6.25, 4.44];
      k.across([foot, knee, brow], "white"); k.both(foot, A, B, knee, "white"); k.both(knee, B, C, brow, "white");
      if (!far) {
        const cheek = (u, v, d = .03) => { const e = [0, 1, 2].map(i => mix(A[i], foot[i], u)), f = [0, 1, 2].map(i => mix(B[i], knee[i], u)), p = [0, 1, 2].map(i => mix(e[i], f[i], v)); return [p[0] + d * .3, p[1], p[2] + d]; }, leaf = (u0, u1, v0, v1, tone, d) => k.both(cheek(u1, v0, d), cheek(u0, v0, d), cheek(u0, v1, d), cheek(u1, v1, d), tone);
        leaf(.02, .6, .02, .86, "dull", .02); leaf(.05, .22, .05, .8, "white", .05); leaf(.09, .18, .34, .7, "glass", .07); leaf(.3, .47, .05, .8, "white", .05); leaf(.51, .55, .3, .48, "grey", .05);
        // Three slit windows and the ladders on the lower plane, green bands and foot rails on the upper one.
        const lie = (s, z, up = .03) => { const [p, q] = s > knee[0] ? [foot, knee] : [knee, brow], t = (s - p[0]) / (q[0] - p[0]); return [s, mix(p[1], q[1], t) + up, z]; }, strip = (a, b, w, tone, up) => k.both(lie(a[0], a[1], up), lie(b[0], b[1], up), lie(b[0], b[1] + w, up), lie(a[0], a[1] + w, up), tone);
        for (let i = 0; i < 3; i++) for (const m of [1, -1]) k.quad(lie(29.3, m * (.7 + i * .55)), lie(29.3, m * (1.1 + i * .55)), lie(28.4, m * (1.1 + i * .55)), lie(28.4, m * (.7 + i * .55)), "glass");
        strip([24.3, .1], [26.6, 1.9], .3, "green"); k.both(lie(24.25, .1), lie(24.25, 3.6), lie(24.05, 3.6), lie(24.05, .1), "green"); for (const y of [1.1, 2.5]) k.both(lie(26.75, y, .05), lie(26.75, y + 1, .05), lie(26.65, y + 1, .16), lie(26.65, y, .16), "dull");
      }
      k.cabin([[24.3, 0], [24.05, 2.3], [22.9, 3.95], [19, 4.2], [19, 0]], [[23.3, 0], [23.1, 2.25], [22.2, 3.78], [19.2, 4.02], [19.2, 0]], 6.42, 7.62, "white", [.18, .9], [2, 1, 2, 0], .42, "crimson", "crimson");
    },
    swift(k, far) {
      const line = [[0, .66], [2.1, 1.76], [2.4, 1.56], [21.9, 1.56], [22.8, 2.1], [30, 2.2]], deck = s => { for (let i = 1; i < line.length; i++) if (s <= line[i][0]) return mix(line[i - 1][1], line[i][1], (s - line[i - 1][0]) / (line[i][0] - line[i - 1][0])); return 2.2; };
      const edge = twin(k, { L: 30, W: 4.3, beam: 2.4, stem: 3.4, rake: 2.6, deck, roof: 1.3, from: .74, tail: "blue", far, steps: far ? [.07, .73, .765] : [.035, .07, .08, .2, .4, .73, .745, .76] }); plate(k, edge, .02, "deck"); k.across([[29, 1.3, 3.3], [29.4, 2.2, 3.4]], "blue");
      const wide = (s, y) => Math.min(4.27, 4.36 - .1 * (y - 2.3)), at = (s, y) => [s, y, wide(s, y) - .02];
      k.sides([[4.65, 1.5], [21.9, 1.5], [22.8, 2.05], [25.1, 2.12], [22.5, 3.76], [24.5, 4.0], [19.6, 6.7], [8.2, 6.7], [6.8, 4.95], [6.8, 3.85], [5.7, 3.85], [4.65, 2.8]], wide); k.across([[4.65, 1.5], [4.65, 2.8], [5.7, 3.85]].map(p => at(...p)), "white"); k.across([[4.55, 3.85, 4.1], [6.8, 3.85, 4.1]], "deck"); k.across([[4.55, 3.72, 4.1], [6.8, 3.72, 4.1]], "dull"); k.across([[4.55, 3.72, 4.1], [4.55, 3.85, 4.1]], "white"); k.across([[6.8, 3.85], [6.8, 4.95], [8.2, 6.7]].map(p => at(...p)), "white"); k.across([[8.2, 6.7, 3.9], [17.6, 6.7, 3.9]], "roof");
      // The front overhangs like a beak; the cabin front under it leans back between two white struts.
      k.across([[24.5, 4, 4.18], [22, 5.38, 4.04], [19.6, 6.7, 3.9]], "white"); k.across([[24.5, 3.97, 4.18], [22.5, 3.74, 4.2]], "dull"); k.across([[22.5, 3.76, 4.18], [24.2, 2.7, 4.2]], "glass"); k.across([[24.2, 2.7, 4.2], [25.1, 2.12, 4.2]], "white");
      if (!far) {
        for (const z of [-2.1, 0, 2.1]) k.quad([22.6, 3.76, z - .06], [22.6, 3.76, z + .06], [24.26, 2.72, z + .06], [24.26, 2.72, z - .06], "white"); for (const m of [1, -1]) k.quad([22.58, 3.78, m * 4.2], [22.58, 3.78, m * 3.85], [25.16, 2.14, m * 3.85], [25.16, 2.14, m * 4.2], "white");
        for (const z of [-2.5, 2.5]) k.quad([4.62, 1.7, z - .45], [4.62, 1.7, z + .45], [4.62, 2.78, z + .45], [4.62, 2.78, z - .45], "grey"); k.across([[7, 5.2, 2.6], [7.95, 6.42, 2.6]], "glass");
        // Engine-room intakes with rounded shoulders beside the upper platform.
        for (const m of [1, -1]) { const a = [[8, 3.85], [8, 4.3], [7.75, 4.65], [7.3, 4.86], [5.7, 4.86]], w = m * 4.24, i = m * 3.3; a.slice(1).forEach((b, j) => k.quad([a[j][0], a[j][1], w], [b[0], b[1], w], [b[0], b[1], i], [a[j][0], a[j][1], i], "white")); k.quad([5.7, 3.85, w], [5.7, 3.85, i], [5.7, 4.86, i], [5.7, 4.86, w], "dull"); k.quad([5.7, 3.85, w], [8, 3.85, w], [7.6, 4.86, w], [5.7, 4.86, w]); k.quad([5.7, 3.85, i], [6.8, 3.85, i], [6.8, 4.86, i], [5.7, 4.86, i], "white"); }
        k.across([[8.2, 6.7, 3.98], [8.2, 6.98, 3.98]], "sky"); for (const z of [3.98, -3.98]) { k.quad([8, 6.25, z], [17.4, 6.25, z], [17.4, 6.98, z], [8, 6.98, z], "sky"); } k.both([17.6, 6.25, 3.98], [16.2, 8.02, 3.25], [15.6, 8.02, 3.25], [14.4, 6.98, 3.98], "sky"); k.both([14.4, 6.98, 3.98], [15.6, 8.02, 3.25], [15.6, 8.02, 2.9], [14.4, 6.98, 3.6], "sky");
      }
      k.cabin([[20.2, 0], [20, 1.8], [19.3, 3.2], [15.6, 3.5], [15.5, 0]], [[18.9, 0], [18.7, 1.8], [18, 2.95], [15.7, 3.2], [15.6, 0]], 6.55, 7.75, "white", [.16, .92], [2, 1, 2, 1], .34, "sky", "sky", .07);
    },
    triple(k, far) {
      const N = far ? 14 : 44, S = Array.from({ length: N + 1 }, (_, i) => { const t = i / N; return 65 * (t - .055 * Math.sin(2 * PI * t)); });
      const beam = s => lerp([[0, 4.2], [.8, 5.2], [2, 6], [4, 6.6], [8, 7], [44, 7], [48, 6.75], [52, 6.05], [56, 4.7], [59, 3.35], [62, 1.75], [64, .7], [65, .12]], s), flat = s => lerp([[0, 2.6], [2, 4.8], [5, 6.1], [9, 6.8], [42, 6.8], [48, 5.6], [52, 4], [56, 2.35], [60, 1.05], [63, .35], [65, .06]], s);
      const lean = (s, y) => s - 4.6 * (1 - clamp((y + .8) / (4.4 + .8))) * smooth(44, 65, s) + 1.6 * (1 - clamp((y + .8) / 3)) * smooth(7, 0, s), line = (h, f) => S.map(s => { const y = h + (h > .5 ? sheer(s) : 0); return [lean(s, y), y, f(s)]; });
      const mid = s => mix(flat(s), beam(s), .55), knuckle = s => mix(flat(s), beam(s), .86);
      k.loft([line(-.8, s => flat(s) * .82), line(0, flat), line(.95, mid), line(1.75, knuckle), line(3.05, beam)]);
      const rim = s => 4.45 + sheer(s) + .1 * smooth(52, 65, s); k.loft([line(3.05, beam), S.map(s => [lean(s, rim(s)), rim(s), beam(s) + .06 * smooth(50, 65, s)])]);
      // The stem itself: a narrow plate between the two sides, or one looks through the bow.
      { const at = y => [lean(65, y + sheer(65)), y + (y > .5 ? sheer(65) : 0), beam(65)], stem = (a, b, c) => k.across([at(a), at(b)], c); stem(-.8, 1.75, "black"); stem(1.75, 3.05, "blue"); const e = at(3.05), t = rim(65); k.across([e, [lean(65, t), t, beam(65) + .06]], "white"); }
      // The side of the house runs on past its front and sweeps down to the low bulwark of the forecastle.
      if (!far) { const sweep = Array.from({ length: 9 }, (_, i) => 48.4 + i * .4); k.loft([sweep.map(s => [s, rim(s) - .02, beam(s) + .01]), sweep.map(s => [s, rim(s) + 1.75 * (1 - Math.sin(PI / 2 * (s - 48.4) / 3.2)), beam(s) + .01])]); }
      // Passenger decks, flush with the hull; the forecastle ahead of them lies open behind its bulwark.
      const hull = S.filter(s => s < 48.5).concat(48.5), house = (y, d = 0) => hull.map(s => [s + (s < 6 ? .5 * smooth(6, 0, s) * (y - 4) / 5 : 0), y, beam(s) - .02 + d]);
      k.loft([house(4.4), house(9.4)]); const a = house(9.4)[0], b = house(4.4)[0]; k.across([[-.02 + b[0], 1, 4.1], b, a], "white"); k.across([[.3, 1.2, 4], [0, 4.4, 4.2]], "black");
      if (!far) for (const y of [5.6, 8.1]) for (const z of [-2.6, -.9, .9, 2.6]) k.quad([.02 + (y - 4) * .1, y, z - .6], [.02 + (y - 4) * .1, y, z + .6], [.1 + (y - 4) * .1, y + .9, z + .6], [.1 + (y - 4) * .1, y + .9, z - .6], "glass");
      const front = [[51.6, 0], [51.45, 2.1], [50.9, 4], [49.8, 5.7], [48.5, 6.68], [47.9, 6.7], [47.9, 0]], up = d => front.map(([s, z]) => [s - d, z]);
      k.cabin(front, up(.12), 4.5, 7.25, "white", [.42, .76], [1, 1, 1, 1, 0, 0], .05, "white", "white", .55, true); k.cabin(up(.15), up(.45), 7.25, 9.4, "white", [.37, .8], [1, 1, 1, 1, 0, 0], .05, "white", "white", .5, true);
      const deck = S.filter(s => s >= 47.5), floor = deck.map(s => [lean(s, 4.1), 4.08 + sheer(s), beam(s)]); k.loft([floor.map(([s, y]) => [s, y, 0]), floor], "deck");
      // Roof with its light-blue edge.
      const edge = (y, d) => [...hull.map(s => [s, y, beam(s) + d]), [49.8, y, 5.8 + d], [50.9, y, 4.1 + d], [51.4 + d, y, 2.1], [51.6 + d, y, 0]]; k.loft([edge(9.35, .2), edge(9.95, .22)], "sky"); k.loft([edge(9.95, .22), edge(10, 0), edge(10.02, 0).map(([s, y]) => [s, y + .12, 0])], "roof"); k.across([[0, 9.35, 4.4], [0, 9.95, 4.4]], "sky"); k.loft([edge(9.36, .2), edge(9.36, 0).map(([s, y]) => [s, y, 0])], "white");
      k.cabin([[48.3, 0], [48.1, 2], [47.4, 3.8], [46, 5.1], [44.2, 5.5], [39.2, 5.5], [39, 0]], [[47.7, 0], [47.5, 2], [46.8, 3.7], [45.5, 4.9], [44, 5.25], [40.8, 5.25], [40.6, 0]], 10.05, 13.15, "white", [.27, .74], [1, 1, 1, 1, 3, 0], .1, "white", "white", .4, true);
      // Funnel.
      const f = (x0, x1, z, t = 0) => [[x1, 0], [x1 - .4, z * .75], [x1 - 1.4, z], [x0 + 1.2, z], [x0 + .3, z * .7], [x0, 0]]; k.cabin(f(24.6, 30, 1.7), f(25.6, 29.8, 1.45), 10.05, 13, "sky", null, null, .02, "sky", "sky");
    },
  };

  BUILD.jet = (k, far, paint) => {
    const L = 47.5, deck = s => 2.12 + 1.15 * smooth(26, L, s), bar = paint.bar, lid = "crimson";
    const edge = twin(k, { L, W: 5.9, beam: 3.5, stem: 4.35, rake: 2.6, deck, roof: 1.75, from: .72, flare: .3, tail: "navy", far, aft: 1.3, steps: [.05] }); plate(k, edge, .02, "deck");
    // The forefoot runs on ahead of the stem as a low blade, just out of the water.
    { const c = bar ? "low" : "navy"; for (const m of [1, -1]) { const A = [42, .85, m * 4.62], B = [42, .85, m * 4.12], C = [46.9, .42, m * 4.42], D = [47.3, -.35, m * 4.36], E = [41.5, -.7, m * 4.72], F = [41.5, -.7, m * 4.02]; k.tri(A, C, B, c); k.quad(A, C, D, E, c); k.quad(B, C, D, F, c); } }
    // The cross deck ends in a plate between the two stems.
    const n = edge.length - 1; k.across([[44.6, 1.75, 4.5], [46.4, deck(46.4), 4.5]], "navy");
    const beam = lerp.bind(null, [[34, 5.86], [38, 5.74], [41.3, 5.33], [44.4, 4.66], [47.5, 4.33]]), wide = (s, y) => beam(s) - .04 - .075 * Math.max(0, y - 2.6);
    // Side of the house in one plate: recess of the after deck, slanting back, roof edge, and the long fall to the bow.
    const foot = [44.4, 41.3, 38, 34, 26].map(s => [s, deck(s) - .02]), top = bar ? [[24.6, 7.5], [29, 7.05], [33.5, 6.4], [37, 5.35], [40, 4.4], [42.6, 3.5]] : [[25, 7.4], [30, 7.05], [34, 6.55], [38, 5.8], [41.3, 5.05], [44.4, 4.3], [46.6, 3.6]], back = bar ? [[10.3, 7.5], [9.3, 5.78]] : [[12.1, 7.5], [11.7, 6.9], [9.4, 5.78]], e = bar ? 13.2 : 17.9;
    k.sides([[e - .9, 2.12], [e, 3.2], [e + .1, 4.36], [3.4, 4.36], [3.3, 5], [5, 5.55], ...[...back].reverse(), ...top, ...foot], wide);
    // The bulwark round the foredeck: high at the red boat's bow, a kerb with rails at the others.
    { const bow = edge.filter(p => p[0] > (bar ? 38 : 43)), up = bow.map(([s, y, z]) => [s - .1, y + (bar ? 1.05 : .5), z - .12]); k.loft([bow, up], "navy"); k.loft([up, up.map(([s, y, z]) => [s - .1, y - .02, z - .16])], "navy"); const a = bow.at(-1), b = up.at(-1), c = bar ? 1.05 : .42; k.quad([a[0] - .5, a[1], -a[2]], [a[0] - .5, a[1], a[2]], [b[0] - .55, a[1] + c, b[2]], [b[0] - .55, a[1] + c, -b[2]], "navy"); k.quad([a[0] - .5, a[1], a[2]], [a[0], a[1], a[2]], b, [b[0] - .55, a[1] + c, b[2]], "navy"); k.quad([a[0], a[1], -a[2]], [a[0] - .5, a[1], -a[2]], [b[0] - .55, a[1] + c, -b[2]], [b[0], b[1], -b[2]], "navy"); }
    // After end: the upper deck runs out over the stern; under it stand the set-back cabin and its doors.
    k.across([[3.3, 5, 5.6], [5, 5.55, 5.6], [9.35, 5.78, 5.6]], "white"); k.across([[3.4, 4.36, 5.68], [3.3, 5, 5.62]], "white"); k.across([[3.4, 4.36, 5.68], [e, 4.36, 5.68]], "dull"); k.across([...back].reverse().map(([s, y]) => [s, y, wide(s, y)]), "white");
    k.both([5.6, 2.12, 4.5], [e + .6, 2.12, 4.5], [e + .6, 4.36, 4.5], [5.6, 4.36, 4.5], "white"); k.across([[5.6, 2.12, 4.5], [5.6, 4.36, 4.5]], "white"); k.across([[e, 2.12, 5.7], [e, 4.36, 5.7]], "white");
    if (!far) { for (const [a, b] of [[7.2, 8.9], [e - 3.6, e - .6]]) k.both([a, 3.05, 4.53], [b, 3.05, 4.53], [b, 4.2, 4.53], [a, 4.2, 4.53], "glass"); for (const z of [-2.4, 2.4]) k.quad([5.57, 2.2, z - .5], [5.57, 2.2, z + .5], [5.57, 4.1, z + .5], [5.57, 4.1, z - .5], "dull"); k.quad([5.57, 3, -1.5], [5.57, 3, 1.5], [5.57, 4.1, 1.5], [5.57, 4.1, -1.5], "glass"); const [a, b] = back.slice(-2), g = t => [mix(b[0], a[0], t) - .04, mix(b[1], a[1], t)]; for (const z of [-3.6, -1.2, 1.2, 3.6]) k.quad([...g(.2), z - 1], [...g(.2), z + 1], [...g(.75), z + 1], [...g(.75), z - 1], "glass"); }
    // Roof: flat aft, then a broad shell falling to a bowed brow over the foredeck.
    const r0 = back[0][0]; k.across([[r0, 7.5, wide(r0, 7.5)], [24.8, 7.5, wide(24.8, 7.5)]], bar ? "crimson" : "dull");
    const along = far ? [0, .35, .7, 1] : [0, .15, .3, .45, .6, .75, .9, 1], high = s => { for (let i = 1; i < top.length; i++) if (s <= top[i][0]) return mix(top[i - 1][1], top[i][1], (s - top[i - 1][0]) / (top[i][0] - top[i - 1][0])); return top.at(-1)[1]; };
    const row = u => along.map(t => { const s = mix(24.8, bar ? 41.6 + 1.7 * (1 - u * u) : 40.4 + 2.6 * (1 - u * u), t), y0 = lerp([[24.8, 7.5], [30, 7.4], [36, 6.75], [43.5, 5.45]], s), y1 = Math.max(high(Math.min(s, 46)), bar ? lerp([[36, 5.6], [42, 5.05]], s) : 0); return [s, mix(y0, y1, u ** 2.4), u * (wide(s, y1) - .02)]; }), rows = [1, .85, .6, .3, 0].map(row); k.loft(rows, "crimson");
    const brow = rows.map(p => p.at(-1)); k.loft([brow, brow.map(([s, y, z]) => [s, y - .16, z])], "dull"); k.loft([brow.map(([s, y, z]) => [s, y - .16, z]), brow.map(([, y, z]) => [39.4, y - .2, z])], "dull");
    // Front of the main cabin under the brow, its windows in one dark band.
    k.across([[39.5, deck(39.5), 5.2], [39.3, 5.3, 5]], "white"); k.across([[39.6, 3.35, 4.3], [39.48, 4.5, 4.3]], "glass"); if (!far) for (const z of [-2.9, -1.45, 0, 1.45, 2.9]) k.quad([39.64, 3.3, z - .05], [39.64, 3.3, z + .05], [39.52, 4.55, z + .05], [39.52, 4.55, z - .05], "white");
    // Roll bar of the red boats, fins of the others.
    const arch = (pts, z = 5.35) => { k.sides(pts, () => z, lid); k.sides(pts, () => z - .3, lid); for (let i = 0; i < pts.length; i++) { const a = pts[i], b = pts[(i + 1) % pts.length]; k.both([a[0], a[1], z], [b[0], b[1], z], [b[0], b[1], z - .3], [a[0], a[1], z - .3], lid); } };
    if (bar) { arch([[9.8, 8.42], [9.6, 8.78], [16.4, 8.78], [17.1, 8.46]]); arch([[10.4, 7.5], [9.8, 8.42], [10.9, 8.42], [12.4, 7.5]]); if (!far) arch([[14.7, 7.5], [13.4, 8.42], [14.2, 8.42], [15.8, 7.5]]); arch([[17.4, 7.5], [15.9, 8.46], [17.1, 8.46], [19.4, 7.5]]); k.across([[9.6, 8.5, 5.3], [9.6, 8.78, 5.3], [10.4, 8.78, 5.3], [10.5, 8.5, 5.3], [9.6, 8.5, 5.3]], lid); }
    else { k.sides([[12.1, 7.45], [12.1, 8], [16.2, 8.75], [20, 7.95], [25, 7.4]], () => 5.45, "navy"); k.sides([[12.1, 7.45], [12.1, 8], [16.2, 8.75], [20, 7.95], [25, 7.4]], () => 5.33, "navy"); }
    // Bridge: a low round-cornered house, its windscreen leaning far back.
    k.cabin([[33, 0], [32.6, 1.7], [31.2, 3.1], [25.6, 3.7], [25, 0]], [[30.6, 0], [30.3, 1.6], [29.2, 2.8], [25.5, 3.3], [25, 0]], 7.05, 8.7, bar ? "crimson" : "navy", [.22, .88], [2, 2, 3, 0], .16, lid, lid, .08);
  };

  const env = () => once("ferry-env", () => { const t = painted("ferry-env", 256, 128, (c, w, h) => { const g = c.createLinearGradient(0, 0, 0, h), r = rng("ferry-env"); g.addColorStop(0, "#7f9cb5"); g.addColorStop(.4, "#dfe7ea"); g.addColorStop(.5, "#c9d2d3"); g.addColorStop(.53, "#4d605f"); g.addColorStop(1, "#22332f"); c.fillStyle = g; c.fillRect(0, 0, w, h); for (let x = 0; x < w;) { const q = 4 + 14 * r(), y = h * (.3 + .17 * r()), l = 120 + 80 * r(); c.fillStyle = `rgb(${l},${l + 4},${l + 8})`; c.fillRect(x, y, q, h * .51 - y); x += q + 7 * r(); } }); t.mapping = T.EquirectangularReflectionMapping; return t; });

  return function ferry(options = {}, detail) {
    const far = detail === "map", seed = options.seed ?? 0, r = n => rng(`ferry/${seed}/${n}`), models = Object.keys(MODELS), any = models.slice(0, 4), model = options.model ?? any[Math.floor(r("model")() * any.length)], M = MODELS[model]; // The jet is only placed by name.
    if (!M) throw new Error(`HK_PROPS.ferry: model is one of ${models.join(", ")}.`);
    const pick = options.hull ?? "blue", tint = model !== "jet" ? null : typeof pick === "string" ? HULLS[pick] : { ...HULLS.blue, ...pick }; if (model === "jet" && !tint) throw new Error(`HK_PROPS.ferry: hull is ${Object.keys(HULLS).join(", ")} or a set of colours.`);
    const paint = tint && { ...tint, key: typeof pick === "string" ? pick : Object.values(tint).join("_") }, hue = paint ? "/" + paint.key : "", cut = paint ? "/" + paint.bar : "";
    const name = [].concat(options.name ?? M.names[Math.floor(r("name")() * M.names.length)]), dirt = Math.round(clamp(options.dirt ?? .2 + .6 * r("dirt")()) * 5) / 5;
    const boat = new T.Group(); boat.name = "prop_ferry"; boat.userData.prop = { kind: "ferry", seed, model, name: name.join(" "), dirt, length: M.L, beam: M.W * 2 }; if (paint) boat.userData.prop.hull = pick;
    const sheet = once(`ferry-sheet/${model}${hue}/${name}/${dirt}/${far}`, () => sheets(model, name.join("|"), dirt, far, paint));
    const geometry = once(`ferry-shape/${model}${cut}/${far}/${far}`, () => { const k = skin(M.L, sheet); BUILD[model](k, far, paint); return k.geometry(); });
    const body = new T.Mesh(geometry, once(`ferry-mat/${model}${hue}/${name}/${dirt}/${far}`, () => new T.MeshStandardMaterial({ map: sheet.map, roughnessMap: far ? null : sheet.gloss, metalnessMap: far ? null : sheet.gloss, bumpMap: sheet.relief, bumpScale: 2.2, roughness: far ? .5 : 1, metalness: far ? .05 : 1, envMap: env(), envMapIntensity: .7, side: T.DoubleSide })));
    body.name = "prop_ferry_body"; body.castShadow = body.receiveShadow = !far; boat.add(body);
    if (!far) { if (!P.ferryGear) throw new Error("HK_PROPS.ferry: the close tier (ferry-gear.js) is not loaded."); P.ferryGear({ T, PI, boat, model, L: M.L, W: M.W, once, rng: r, env, sheer, smooth, mix, paint }); }
    return boat;
  };
})();
