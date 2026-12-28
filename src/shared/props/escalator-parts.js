// The close model of HK_PROPS.escalator: comb and floor plates, steps, skirt with brush, glass or steel balustrade,
// handrail, decking and truss, in at most four draw calls for all flights. Needs core.js, escalator.js and street.js.
// First made from photographs of MTR stations and shopping centres, 2022 to 2026. See docs/props.md.
window.HK_PROPS.escalator = Object.assign((({ plan }) => {
  const kits = new WeakMap();
  // What a pattern finer than a pixel does here: it fades into its mean.
  const MATTE = `
    float kind=floor((vUv.y+5.)/10.),across=vUv.y-10.*kind,along=vUv.x;vec2 fw=max(fwidth(vec2(along,across)),vec2(1e-5));
    vec2 hp=hkPos.xz*3.+hkPos.y;float worn=hkNoise(floor(hp*30.));
    if(kind==1.||kind==4.){
      // Cleats every 9 mm; the comb has them only at its teeth. Between them it is dark.
      float g=abs(fract(across/.009)-.5)*2.,e=fw.y/.009*1.4,groove=mix(smoothstep(.42-e,.42+e,g),.55,smoothstep(.35,1.,e));
      if(kind==4.)groove*=smoothstep(-.030,-.026,along);
      outgoingLight*=mix(1.12,kind==4.?.25:.20,groove);
      if(kind==4.){vec2 s=vec2(along+.085,(fract(across/.1+.5)-.5)*.1);outgoingLight*=1.-.55*(1.-smoothstep(.004,.004+fw.y+fw.x,length(s)));
        float j=(.5-abs(fract(across/.2+.25)-.5))*.2;outgoingLight*=1.-.6*(1.-smoothstep(.0008,.0008+fw.y,j))*min(1.,.002/fw.y);}
      else outgoingLight*=.94+.12*worn*(1.-smoothstep(.01,.05,fw.x));
    }else if(kind==2.){
      // Raised dashes in staggered rows, and a joint every 0.62 m.
      float row=floor(along/.02),r=abs(fract(along/.02)-.5)*2.,d=abs(fract(across/.09+.5*mod(row,2.))-.5)*2.,soft=smoothstep(.2,.7,max(fw.x/.02,fw.y/.09));
      float dash=mix(smoothstep(.62,.5,r)*smoothstep(.88,.8,d),.4,soft);outgoingLight*=.74+.42*dash;
      float j=abs(fract(along/.62+.5)-.5)*.62;outgoingLight*=1.-.75*(1.-smoothstep(.002,.002+fw.x,j))*min(1.,.004/fw.x);
    }else if(kind==3.)outgoingLight*=mix(.55+.9*hkNoise(vec2(floor(along*900.),floor(across*40.))),1.,smoothstep(.0008,.004,fw.x));`;
  function kit(hk) {
    if (kits.has(hk)) return kits.get(hk);
    const T = window.THREE;
    if (!window.HK_PROPS.street) throw new Error('HK_PROPS.escalator takes its steel from HK_PROPS.street: list "street" beside "escalator" under "props".');
    const s = window.HK_PROPS.street({ hk }), uv = m => { m.defines = { ...m.defines, USE_UV: "" }; return m; };
    // uv on steel: metres along, and the pitch of the joints there (0 for none).
    const steel = s.steel(uv(new T.MeshStandardMaterial({ color: 0xffffff, vertexColors: true, metalness: .75, roughness: .4 })), { tint: [1, 1, 1], blur: .1, wave: .02, grain: .5, key: "escalator-",
      // Black rubber is polished by hands: it gives back the light where one looks along it.
      body: `float rubber=1.-smoothstep(.03,.09,dot(vColor,vec3(.33)));mir*=vColor+rubber*(.035+.30*pow(1.-abs(dot(mn,ray)),2.5));if(vUv.y>0.){float jd=abs(fract(vUv.x/vUv.y+.5)-.5)*vUv.y,jw=max(fwidth(vUv.x),1e-4);hsJoint(jd,.005,jw)mir*=.95+.1*hsHash(vec2(floor(vUv.x/vUv.y+.5),7.));}
      mir*=1.-.10*smoothstep(.55,.9,hsValue(hkPos.xz*2.3+hkPos.y*3.1));` });
    const matte = uv(new T.MeshStandardMaterial({ color: 0xffffff, vertexColors: true, roughness: .55, metalness: .15, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -1 }));
    hk.shader(matte, "hk-escalator-matte-v1", MATTE);
    const glass = new T.MeshStandardMaterial({ color: 0x9fb5ae, transparent: true, opacity: .13, roughness: .1, metalness: 0, depthWrite: false });
    hk.shader(glass, "hk-escalator-glass-v1", `vec3 gn=hsAxis(inverseTransformDirection(normal,viewMatrix)),gr=hsRay();float gk=.05+.75*pow(1.-abs(dot(gn,gr)),4.);
      float cover=mix(diffuseColor.a,1.,gk);outgoingLight=(outgoingLight*diffuseColor.a*(1.-gk)+hsSoft(hkPos,reflect(gr,gn),.06)*hkStrength*gk)/cover;diffuseColor.a=cover;`, s.uniforms(), s.STREET);
    const light = new T.MeshBasicMaterial({ color: 0xffffff, vertexColors: true, toneMapped: false });
    const made = { steel, matte, glass, light }; kits.set(hk, made); return made;
  }

  return function(options) {
    const T = window.THREE, { rng, rgb, scale3 } = window.HK_PROPS.lib, p = plan(options), { hk } = options, r = rng(p.seed + ":escalator"), PI = Math.PI;
    if (!hk) throw new Error("HK_PROPS.escalator: give `hk`, the landmark's own makeHKFinishes(...).");
    const M = kit(hk), L = p.length, H = p.rise, half = p.step / 2, glassy = p.balustrade === "glass", outer = p.flightWidth / 2 - half;
    const soup = () => ({ p: [], n: [], c: [], u: [], i: [] }), B = { steel: soup(), matte: soup(), glass: soup(), light: soup() };
    // Four corners in order round the face, a normal for all or for each, a colour, uv for each. Turned to face its normal.
    const quad = (b, q, n, c, uv) => {
      const k = b.p.length / 3, N = n.length === 4 ? n : [n, n, n, n], e = (i, j) => q[j].map((v, m) => v - q[i][m]), [a, d] = [e(0, 2), e(1, 3)];
      const f = [a[1] * d[2] - a[2] * d[1], a[2] * d[0] - a[0] * d[2], a[0] * d[1] - a[1] * d[0]], s = f[0] * (N[0][0] + N[2][0]) + f[1] * (N[0][1] + N[2][1]) + f[2] * (N[0][2] + N[2][2]);
      q.forEach((v, m) => { b.p.push(...v); b.n.push(...N[m]); b.c.push(...c); b.u.push(...(uv?.[m] ?? [0, 0])); });
      b.i.push(...(s > 0 ? [k, k + 1, k + 2, k, k + 2, k + 3] : [k, k + 2, k + 1, k, k + 3, k + 2]));
    };
    const color = Object.fromEntries(["handrail", "skirt", "panel", "steps", "comb"].map(k => [k, rgb(p[k])])), black = rgb("#1b1c1e"), yellow = rgb("#e0b70e"), plate = rgb("#828484");
    const between = (from, to, more = []) => {
      const curve = (a, b) => Array.from({ length: 7 }, (_, i) => a + (b - a) * i / 6);
      return [...new Set([from, to, ...curve(p.bends[0], p.bends[1]), ...curve(p.bends[2], p.bends[3]), ...more])].filter(x => x >= from && x <= to).sort((a, b) => a - b).filter((x, i, all) => !i || x - all[i - 1] > 1e-6);
    };
    // Section points [out from the step's edge, above the line of the steps], from the middle upwards and outwards.
    const sweep = (b, z, s, section, xs, c, { pitch = 0, kind = 0, y = p.y } = {}) => {
      for (let j = 0; j + 1 < section.length; j++) {
        const [u0, v0] = section[j], [u1, v1] = section[j + 1], long = Math.hypot(u1 - u0, v1 - v0);
        const n = xs.map(x => { const a = p.slope(x), du = (u1 - u0) / long, dv = (v1 - v0) / long, q = [-Math.sin(a) * du, Math.cos(a) * du, -s * Math.cos(a) * dv], l = Math.hypot(...q); return q.map(v => v / l); });
        for (let i = 0; i + 1 < xs.length; i++) {
          const at = (x, u, v) => [x, y(x) + v, z + s * (half + u)], [a, d] = [xs[i], xs[i + 1]], w = kind ? [10 * kind + v0, 10 * kind + v1] : [pitch, pitch];
          quad(b, [at(a, u0, v0), at(d, u0, v0), at(d, u1, v1), at(a, u1, v1)], [n[i], n[i + 1], n[i + 1], n[i]], c, [[a, w[0]], [d, w[0]], [d, w[1]], [a, w[1]]]);
        }
      }
    };

    // ---- Newel and handrail: a half circle round `mid`, whose lowest point runs into the inlet in the base.
    const R = .4, reach = .7, ends = [{ x: R - reach, d: -1, y: 0 }, { x: L + reach - R, d: 1, y: H }], base = .235, foot = .6;
    // Top and bottom of what fills the loop, `inset` metres inside the handrail's upper face.
    const fill = (x, inset) => {
      const e = ends.find(e => (x - e.x) * e.d > 0), top = p.y(x) + 1 - inset, low = p.y(x) + base - (glassy ? .02 : 0);
      if (!e) return [low, top];
      const h = Math.sqrt(Math.max(0, (R - inset) ** 2 - (x - e.x) ** 2)), mid = e.y + 1 - R; return [Math.max(Math.min(low, mid), mid - h), mid + h];
    };
    const filled = (inset, more) => {
      const q = R - inset, round = e => Array.from({ length: 13 }, (_, i) => e.x + e.d * q * Math.sin(i / 12 * PI / 2));
      return between(ends[0].x - q, ends[1].x + q, [...round(ends[0]), ...round(ends[1]), ...more]);
    };
    const SECTION = [[-.040, -.028], [-.040, -.012], [-.033, -.003], [-.018, 0], [.018, 0], [.033, -.003], [.040, -.012], [.040, -.028], [.026, -.033], [-.026, -.033]];
    function handrail(z) {
      const ring = [], add = (x, y, nx, ny) => ring.push([x, y, nx, ny]), xs = between(ends[0].x, ends[1].x);
      for (const x of xs) add(x, p.y(x) + 1, -Math.sin(p.slope(x)), Math.cos(p.slope(x)));
      for (let i = 1; i <= 18; i++) { const a = i / 18 * PI; add(ends[1].x + R * Math.sin(a), H + 1 - R + R * Math.cos(a), Math.sin(a), Math.cos(a)); }
      // The way back, inside the decking.
      for (const x of xs.filter(x => x > .1 && x < L - .1).reverse()) add(x, p.y(x) + .08, Math.sin(p.slope(x)), -Math.cos(p.slope(x)));
      for (let i = 18; i >= 1; i--) { const a = i / 18 * PI; add(ends[0].x - R * Math.sin(a), 1 - R + R * Math.cos(a), -Math.sin(a), Math.cos(a)); }
      // The guide under it, round both newels.
      const top = ring.slice(0, xs.length + 15), left = ring.slice(-15); for (const list of [top, [...left, ring[0]]]) for (let i = 0; i + 1 < list.length; i++) for (const d of [-1, 1]) {
        const [a, b] = [list[i], list[i + 1]], P = ([x, y, nx, ny], n) => [x + nx * n, y + ny * n, z + d * .016];
        quad(B.steel, [P(a, -.028), P(b, -.028), P(b, -.058), P(a, -.058)], [0, 0, d], color.skirt);
      }
      const at = ([x, y, nx, ny], [w, n]) => [x + nx * n, y + ny * n, z + w];
      const normal = ([, , nx, ny], j) => { const m = SECTION.length, a = SECTION[(j + m - 1) % m], b = SECTION[(j + 1) % m], w = -(b[1] - a[1]), n = b[0] - a[0], l = Math.hypot(w, n); return [nx * n / l, ny * n / l, w / l]; };
      ring.forEach((a, i) => { const b = ring[(i + 1) % ring.length]; for (let j = 0; j < SECTION.length; j++) { const k = (j + 1) % SECTION.length; quad(B.steel, [at(a, SECTION[j]), at(b, SECTION[j]), at(b, SECTION[k]), at(a, SECTION[k])], [normal(a, j), normal(b, j), normal(b, k), normal(a, k)], color.handrail); } });
    }

    const flights = p.middles.map((z, f) => {
      const dir = p.directions?.[f];
      // ---- Steps, 0.4 m from nose to nose. The riser is the arc on which the next step moves, so the steps fit on the level, on the slope and between.
      let x = -.4 * r(), y = 0, before = null;
      const top = .004, wear = .92 + .12 * r();
      while (x < L + .05) {
        const c = scale3(color.steps, wear * (.93 + .14 * r())), a = Math.max(x, -.09), b = Math.min(x + .4, L + .09), h = y + top, up = [0, 1, 0], w = half - .002, side = p.border ? .035 : 0, back = p.border ? x + .372 : b;
        const flat = (x0, x1, z0, z1, q) => { x0 = Math.max(x0, a); x1 = Math.min(x1, b); if (x1 > x0 && z1 > z0) quad(B.matte, [[x0, h, z + z0], [x1, h, z + z0], [x1, h, z + z1], [x0, h, z + z1]], up, q, [[x0, 10 + z0], [x1, 10 + z0], [x1, 10 + z1], [x0, 10 + z1]]); };
        flat(a, back, -w + side, w - side, c);
        if (p.border) { flat(a, b, -w, -w + side, yellow); flat(a, b, w - side, w, yellow); flat(back, b, -w + side, w - side, yellow); }
        const drop = before === null ? 0 : y - before;
        if (drop > .002) for (let i = 0; i < 4; i++) {
          const d0 = (drop + .004) * i / 4, d1 = (drop + .004) * (i + 1) / 4, q = d => x + .4 - Math.sqrt(.16 - d * d), n = d => [-Math.sqrt(.16 - d * d) / .4, -d / .4, 0], k = scale3(c, .82);
          quad(B.matte, [[q(d0), h - d0, z - w], [q(d0), h - d0, z + w], [q(d1), h - d1, z + w], [q(d1), h - d1, z - w]], [n(d0), n(d0), n(d1), n(d1)], k, [[-d0, 10 - w], [-d0, 10 + w], [-d1, 10 + w], [-d1, 10 - w]]);
        }
        // The next nose lies 0.4 m on in a straight line.
        let lo = x + .3, hi = x + .4; for (let i = 0; i < 30; i++) { const m = (lo + hi) / 2; if (Math.hypot(m - x, p.y(m) - y) < .4) lo = m; else hi = m; }
        before = y; x = hi; y = p.y(x);
      }
      // ---- Comb and floor plates: exactly at the two floors, the comb a little higher so that its teeth lie over the steps.
      const W = p.flightWidth / 2;
      for (const [e, floor, far] of [[0, 0, p.start], [L, H, p.end]]) {
        const s = e ? 1 : -1, line = [[0, .006], [-.028, .012], [-.13, .012], [-.16, 0]], X = t => e - s * t;
        for (let i = 0; i < 3; i++) { const [a, v] = line[i], [b, w] = line[i + 1], l = Math.hypot(b - a, w - v), n = [s * (v - w) / l, (a - b) / l, 0];
          quad(B.matte, [[X(a), floor + v, z - half], [X(a), floor + v, z + half], [X(b), floor + w, z + half], [X(b), floor + w, z - half]], n, i < 2 ? color.comb : plate, [[a, (i < 2 ? 40 : 0) - half], [a, (i < 2 ? 40 : 0) + half], [b, (i < 2 ? 40 : 0) + half], [b, (i < 2 ? 40 : 0) - half]]); }
        quad(B.matte, [[X(-.16), floor, z - W], [X(-.16), floor, z + W], [far, floor, z + W], [far, floor, z - W]], [0, 1, 0], plate, [[.16, 20 - W], [.16, 20 + W], [Math.abs(far - e), 20 + W], [Math.abs(far - e), 20 - W]]);
      }
      // ---- Truss: sides, underside and the two ends.
      const run = between(p.start, p.end, p.breaks), low = p.under;
      for (let i = 0; i + 1 < run.length; i++) {
        const [a, b] = [run[i], run[i + 1]], n = low(b) - low(a), l = Math.hypot(b - a, n);
        quad(B.steel, [[a, low(a), z - W], [b, low(b), z - W], [b, low(b), z + W], [a, low(a), z + W]], [n / l, -(b - a) / l, 0], color.panel, [[a, 1.2], [b, 1.2], [b, 1.2], [a, 1.2]]);
        for (const s of [-1, 1]) {
          // Beyond the base of the newel nothing stands above the floor plate.
          const cuts = [a, ...[-foot, L + foot].filter(v => v > a && v < b), b];
          for (let j = 0; j + 1 < cuts.length; j++) {
            const [c, d] = [cuts[j], cuts[j + 1]], mid = (c + d) / 2, u = x => p.y(x) + (mid > -foot && mid < L + foot ? base : -.002);
            quad(B.steel, [[c, low(c), z + s * W], [d, low(d), z + s * W], [d, u(d), z + s * W], [c, u(c), z + s * W]], [0, 0, s], color.panel, [[c, 1.2], [d, 1.2], [d, 1.2], [c, 1.2]]);
          }
        }
      }
      for (const [x, s, floor] of [[p.start, -1, 0], [p.end, 1, H]]) quad(B.steel, [[x, floor - p.pit, z - W], [x, floor - p.pit, z + W], [x, floor - .002, z + W], [x, floor - .002, z - W]], [s, 0, 0], color.panel);

      for (const s of [-1, 1]) {
        // ---- Skirt, brush and decking. The base under the newel is dark on a glass balustrade, steel on a panel.
        const all = between(-foot, L + foot, [-.12, L + .12]), body = all.filter(x => x >= -.12 && x <= L + .12), caps = [all.filter(x => x <= -.12), all.filter(x => x >= L + .12)];
        const deck = glassy ? [[.004, .1], [.012, .115], [.155, base], [outer, base]] : [[.004, .1], [outer, .1]];
        // Under the brush the skirt lies in the dark beside the steps.
        sweep(B.steel, z, s, [[.004, -.3], [.004, .024]], all, scale3(color.skirt, .3)); sweep(B.steel, z, s, [[.004, .054], [.004, .1]], body, color.skirt, { pitch: 2.4 });
        sweep(B.matte, z, s, [[.004, .022], [-.024, .028], [-.024, .046], [.004, .054]], body, black, { kind: 3 });
        const cap = glassy ? black : color.panel, tall = [[.004, .1], [.012, .115], [glassy ? .155 : .02, base], [outer, base]];
        if (glassy) sweep(B.steel, z, s, deck, body, color.panel, { pitch: 2.4 });
        for (const c of caps) sweep(glassy ? B.matte : B.steel, z, s, [[.004, .024], ...tall], c, cap);
        for (const [x, d, floor] of [[-foot, -1, 0], [L + foot, 1, H]]) for (let j = 0; j + 1 < tall.length; j++) { const [a, b] = [tall[j], tall[j + 1]], P = ([u, v]) => [x, floor + v, z + s * (half + u)]; quad(glassy ? B.matte : B.steel, [P(a), P(b), P([b[0], 0]), P([a[0], 0])], [d, 0, 0], cap); }
        // The mouth into which the handrail runs.
        const rail = half + .18, slot = R - .02;
        for (const e of ends) { const m = e.x + e.d * Math.sqrt(slot ** 2 - (1 - R - base) ** 2), q = [m - .07, m + .07], h = e.y + base;
          for (const w of [-.06, .06]) quad(B.matte, [[q[0], h, z + s * rail + w], [q[1], h, z + s * rail + w], [q[1], h + .035, z + s * rail + w], [q[0], h + .035, z + s * rail + w]], [0, 0, Math.sign(w)], black);
          for (const [g, d] of [[q[0], -1], [q[1], 1]]) quad(B.matte, [[g, h, z + s * rail - .06], [g, h, z + s * rail + .06], [g, h + .035, z + s * rail + .06], [g, h + .035, z + s * rail - .06]], [d, 0, 0], black);
          quad(B.matte, [[q[0], h + .035, z + s * rail - .06], [q[1], h + .035, z + s * rail - .06], [q[1], h + .035, z + s * rail + .06], [q[0], h + .035, z + s * rail + .06]], [0, 1, 0], black); }

        // ---- Balustrade, straight under the handrail.
        const span = L + 2 * (reach - R), count = Math.max(2, Math.round(span / (glassy ? 1.5 : 2.4))), joints = Array.from({ length: count - 1 }, (_, i) => ends[0].x + span * (i + 1) / count), inset = glassy ? .03 : .045, xs = filled(inset, joints);
        const strip = (b, u, n, c, pitch) => { for (let i = 0; i + 1 < xs.length; i++) { const [a, d] = [xs[i], xs[i + 1]], [a0, a1] = fill(a, inset), [d0, d1] = fill(d, inset), P = (x, v) => [x, v, z + s * (half + u(v - p.y(x)))]; quad(b, [P(a, a0), P(d, d0), P(d, d1), P(a, a1)], n, c, pitch && [[a - ends[0].x, pitch], [d - ends[0].x, pitch], [d - ends[0].x, pitch], [a - ends[0].x, pitch]]); } };
        if (glassy) {
          for (const d of [-1, 1]) {
            strip(B.glass, () => .18 + d * .005, [0, 0, s * d], [1, 1, 1]);
            for (const x of joints) { const [v0, v1] = fill(x, inset), Z = z + s * (rail + d * .006), g = .0025; quad(B.matte, [[x - g, v0, Z], [x + g, v0 + 2 * g * Math.tan(p.slope(x)), Z], [x + g, v1, Z], [x - g, v1, Z]], [0, 0, s * d], rgb("#4b5a55")); }
          }
        } else {
          const lean = v => .004 + .119 * Math.min(1, Math.max(0, (v - .1) / .855)), l = Math.hypot(1, .139);
          strip(B.steel, lean, [0, .139 / l, -s / l], color.panel, span / count); strip(B.steel, () => outer, [0, 0, s], color.panel, span / count);
          // The inner face goes on down to the skirt, and the top and the round ends close the case.
          const mid = between(-foot, L + foot); for (let i = 0; i + 1 < mid.length; i++) { const [a, d] = [mid[i], mid[i + 1]], P = (x, v) => [x, p.y(x) + v, z + s * (half + lean(v))]; quad(B.steel, [P(a, .1), P(d, .1), P(d, base), P(a, base)], [0, .139 / l, -s / l], color.panel); }
          const rim = xs.flatMap(x => [[x, fill(x, inset)[1]]]), cover = (a, b, n) => { const P = ([x, v], u) => [x, v, z + s * (half + u)], i = v => lean(v[1] - p.y(v[0])); quad(B.steel, [P(a, i(a)), P(b, i(b)), P(b, outer), P(a, outer)], n, color.panel, [[a[0] - ends[0].x, span / count], [b[0] - ends[0].x, span / count], [b[0] - ends[0].x, span / count], [a[0] - ends[0].x, span / count]]); };
          const out = ([x, v]) => { const e = ends.find(e => (x - e.x) * e.d > 1e-6); if (!e) return [-Math.sin(p.slope(x)), Math.cos(p.slope(x)), 0]; const q = [x - e.x, v - (e.y + 1 - R)], l = Math.hypot(...q); return [q[0] / l, q[1] / l, 0]; };
          for (let i = 0; i + 1 < rim.length; i++) { const n = [out(rim[i]), out(rim[i + 1])]; cover(rim[i], rim[i + 1], [n[0], n[1], n[1], n[0]]); }
          for (const e of ends) { const under = xs.filter(x => (x - e.x) * e.d > -1e-6).map(x => [x, fill(x, inset)[0]]); for (let i = 0; i + 1 < under.length; i++) { const n = [out(under[i]), out(under[i + 1])]; if (Math.min(under[i][1], under[i + 1][1]) > e.y + base - .021) cover(under[i], under[i + 1], [n[0], n[1], n[1], n[0]]); } }
        }
        handrail(z + s * rail);

        // ---- Light, and the sign that tells whether one may step on.
        const glow = rgb("#fff3dc");
        if (p.light === "handrail") for (const d of [-1, 1]) sweep(B.light, z, s, d < 0 ? [[.158, .955], [.158, .967]] : [[.202, .967], [.202, .955]], between(ends[0].x, ends[1].x), glow);
        if (p.light === "skirt") sweep(B.light, z, s, glassy ? [[.040, .1428], [.060, .1596]] : [[.003, .075], [.003, .092]], body, glow);
        if (dir && s > 0) for (const e of ends) { const enter = (dir === "up") === (e.d < 0), x = e.x + e.d * .2, u = glassy ? .085 : .02, v = glassy ? .183 : .2, n = glassy ? [0, .77, -.64 * s] : [0, 0, -s], g = .022;
          const Q = (dx, t) => glassy ? [x + dx, e.y + v + t * .64 + .002, z + s * (half + u + t * .77 - .002)] : [x + dx, e.y + v - .04 + t, z + s * (half + .003)];
          for (const k of [-1, 1]) quad(B.light, [Q(-g, 0), Q(g, 0), Q(g / 2, k * g * .87), Q(-g / 2, k * g * .87)], n, enter ? [.05, .8, .2] : [.85, .06, .04]); }
      }
      return { middle: z, direction: dir ?? null };
    });

    const group = new T.Group(); group.name = "prop_escalator";
    for (const [name, b] of Object.entries(B)) if (b.i.length) {
      const g = new T.BufferGeometry();
      for (const [k, list, n] of [["position", b.p, 3], ["normal", b.n, 3], ["color", b.c, 3], ["uv", b.u, 2]]) g.setAttribute(k, new T.Float32BufferAttribute(list, n));
      g.setIndex(b.i);
      const m = new T.Mesh(g, M[name]); m.name = "prop_escalator_" + name; m.castShadow = name === "steel" || name === "matte"; m.receiveShadow = m.castShadow; if (name === "glass") m.renderOrder = 2; group.add(m);
    }
    const { y, slope, under, opening, ...facts } = p; group.userData.prop = { kind: "escalator", ...facts, flights };
    return group;
  };
})(window.HK_PROPS.escalator), { plan: window.HK_PROPS.escalator.plan });
