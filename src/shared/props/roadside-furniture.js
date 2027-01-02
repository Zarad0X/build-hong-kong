// Roadside furniture, close tier: HK_PROPS.roadside({hk, group, seed}). Needs core.js and roadside.js.
//   rail, signal, lamp, floodlight, hydrant, bin   things that stand up
//   line, cover, grate, tactile                    things that lie in the road or the pavement
//   asphalt, concrete, bricks                      worn surfaces, worked out in the shader from metres
//   fade                                           ground beside a line that dissolves into the map
// Place everything first, then call finish(): each kind of part becomes one instanced mesh, however many
// there are. The seed decides lean, tone and dirt, so that two streets do not match; positions are yours
// and need a photograph or a map record. First made for Langham Place from photographs of 2022 and 2025.
window.HK_PROPS.roadside = function({ hk, group, seed = "roadside" }) {
  const T = window.THREE, { rng } = window.HK_PROPS.lib, PI = Math.PI, r = rng(seed + ":roadside");
  const V = (...a) => new T.Vector3(...a), phase = (r() * 90).toFixed(2);
  const metal = (color, roughness, metalness, extra = {}) => new T.MeshStandardMaterial({ color, roughness, metalness, ...extra });
  const M = {}, material = (key, make) => M[key] ??= make();
  const galvanised = () => material("galvanised", () => metal(0x8f9698, 0.5, 0.35));
  const post = () => material("post", () => metal(0x6f7678, 0.5, 0.4));
  // Paint or zinc measured on a photograph, in place of the usual one.
  const coat = (color, usual) => color ? material(`coat-${color}`, () => metal(color, .5, .3)) : usual();
  const dark = () => material("dark", () => metal(0x24272a, 0.5, 0.25, { side: T.DoubleSide }));

  // ---- Parts are collected by geometry and material, and drawn as instances.
  const parts = new Map(), shapes = new Map(), dummy = new T.Object3D();
  const shape = (key, make) => { if (!shapes.has(key)) shapes.set(key, make()); return shapes.get(key); };
  const put = (key, make, mat, matrix, tone = 1) => {
    const id = key + "|" + mat.uuid;
    if (!parts.has(id)) parts.set(id, { geometry: shape(key, make), material: mat, list: [], tones: [] });
    const p = parts.get(id); p.list.push(matrix); p.tones.push(tone);
  };
  // A thing standing at x, y, z and facing `heading` (0 looks along +z), leaning by up to `lean` radians.
  const stand = (x, y, z, heading, lean = 0) => {
    dummy.position.set(x, y, z); dummy.rotation.set((r() - 0.5) * lean, heading, (r() - 0.5) * lean); dummy.scale.set(1, 1, 1); dummy.updateMatrix();
    return dummy.matrix.clone();
  };
  const at = (base, x, y, z, rx = 0, ry = 0, rz = 0, sx = 1, sy = 1, sz = 1) => {
    dummy.position.set(x, y, z); dummy.rotation.set(rx, ry, rz); dummy.scale.set(sx, sy, sz); dummy.updateMatrix();
    return base.clone().multiply(dummy.matrix);
  };
  const box = () => new T.BoxGeometry(1, 1, 1);
  const merge = list => {
    const p = [], n = [];
    for (const g of list) { const q = g.index ? g.toNonIndexed() : g; for (const v of q.attributes.position.array) p.push(v); for (const v of q.attributes.normal.array) n.push(v); }
    const g = new T.BufferGeometry();
    g.setAttribute("position", new T.Float32BufferAttribute(p, 3)); g.setAttribute("normal", new T.Float32BufferAttribute(n, 3));
    return g;
  };
  const pipe = (points, radius, steps) => new T.TubeGeometry(new T.CatmullRomCurve3(points, false, "catmullrom", 0.05), steps, radius, 6, false);

  // ---- Tubular pedestrian railing: 2 m panels with rounded top corners along a line of [x, z] points.
  // Leave a gap in the points where the photographs show one. The last panel is stretched a little to fit.
  // `bars` gives the older pattern: square posts, two flat rails and upright bars between them.
  function rail(points, { y = 0, height = 1.06, panel = 2, bars = false, color } = {}) {
    const upright = () => {
      const bar = (x, y0, y1, w) => { const g = new T.BoxGeometry(w, y1 - y0, w); g.translate(x, (y0 + y1) / 2, 0); return g; };
      const flat = y0 => { const g = new T.BoxGeometry(1.94, .045, .016); g.translate(0, y0, 0); return g; };
      return merge([bar(-.97, 0, 1.06, .06), bar(.97, 0, 1.06, .06), flat(.95), flat(.13), ...Array.from({ length: 14 }, (_, i) => bar(-.97 + 1.94 * (i + 1) / 15, .13, .95, .016))]);
    };
    const make = () => merge([
      pipe([V(-.465, 0, 0), V(-.465, .47, 0), V(-.465, .89, 0), V(-.45, .97, 0), V(-.405, 1, 0), V(0, 1, 0), V(.405, 1, 0), V(.45, .97, 0), V(.465, .89, 0), V(.465, .47, 0), V(.465, 0, 0)].map(v => V(v.x * 2, v.y * 1.06, 0)), .026, 34),
      pipe([V(-.93, .56, 0), V(.93, .56, 0)], .018, 1), pipe([V(-.93, .16, 0), V(.93, .16, 0)], .018, 1)]);
    for (let i = 0; i + 1 < points.length; i++) {
      const [ax, az] = points[i], [bx, bz] = points[i + 1], length = Math.hypot(bx - ax, bz - az), n = Math.max(1, Math.round(length / panel));
      for (let k = 0; k < n; k++) {
        const t = (k + .5) / n;
        put(bars ? "rail-bars" : "rail", bars ? upright : make, coat(color, galvanised), at(stand(ax + (bx - ax) * t, y, az + (bz - az) * t, Math.atan2(-(bz - az), bx - ax), .02), 0, 0, 0, 0, 0, 0, length / n / 2, height / 1.06, 1), .9 + .2 * r());
      }
    }
  }

  // ---- Traffic signal: red, amber and green, with a pedestrian head beside it. `show` is the lit lamp.
  const lens = (key, color, lit) => material(`lens-${key}-${lit}`, () => metal(lit ? color : new T.Color(color).multiplyScalar(.28), .35, .05, lit ? { emissive: color, emissiveIntensity: .9 } : {}));
  // pedestrian: { turn, scale, up } sets the pedestrian head on another side of the post, makes it larger, or moves it to `up` metres. vehicle: false leaves it alone there.
  function signal(x, z, heading = 0, { y = 0, show = "red", pedestrian = true, pushButton = true, vehicle = true, height = 3.5 } = {}) {
    const base = stand(x, y, z, heading, .012);
    put("signal-pole", () => new T.CylinderGeometry(.057, .057, 3.5, 12), post(), at(base, 0, height / 2, 0, 0, 0, 0, 1, height / 3.5, 1));
    put("signal-foot", () => new T.CylinderGeometry(.09, .11, .12, 12), post(), at(base, 0, .06, 0));
    const head = (base, px, py, pz, lamps, s) => {
      put("box", box, dark(), at(base, px, py, pz, 0, 0, 0, .34 * s, (lamps.length * .31 + .06) * s, .2 * s));
      lamps.forEach((lamp, i) => {
        const yy = py + ((lamps.length - 1) / 2 - i) * .31 * s;
        put("lens", () => new T.CircleGeometry(.105, 16), lamp, at(base, px, yy, pz + .101 * s, 0, 0, 0, s, s, s));
        put("visor", () => new T.CylinderGeometry(.125, .125, .2, 14, 1, true, -PI * .62, PI * 1.24).rotateX(PI / 2), dark(), at(base, px, yy, pz + .19 * s, 0, 0, 0, s, s, s));
      });
    };
    if (vehicle) head(base, 0, height - .45, .16, [["red", 0xd8261c], ["amber", 0xe09a1c], ["green", 0x1f9d63]].map(([k, c]) => lens(k, c, k === show)), 1);
    const { turn = 0, scale = .62, up = height - 1.05 } = Object(pedestrian);
    if (pedestrian) head(turn ? at(base, 0, 0, 0, 0, turn) : base, .24 * Math.max(1, scale), up, -.02, [["man-red", 0xc8261c, show !== "red"], ["man-green", 0x1f9d63, show === "red"]].map(([k, c, lit]) => lens(k, c, lit)), scale);
    if (pushButton) put("box", box, material("yellow-box", () => metal(0xe3b221, .5, .1)), at(base, 0, 1.12, .08, 0, 0, 0, .11, .17, .08));
  }

  // ---- Lighting column with a short arm that reaches along `heading`.
  function lamp(x, z, heading = 0, { y = 0, height = 9.2, reach = 1.7, color } = {}) {
    const base = stand(x, y, z, heading, .008);
    put("lamp-pole", () => new T.CylinderGeometry(.55, .95, 1, 14), coat(color, post), at(base, 0, height / 2, 0, 0, 0, 0, .09, height, .09));
    put("lamp-foot", () => new T.CylinderGeometry(.12, .12, 1, 14), coat(color, post), at(base, 0, .5, 0));
    put("lamp-arm", () => new T.CylinderGeometry(.03, .035, 1, 8).rotateX(PI / 2), coat(color, post), at(base, 0, height + .12, reach / 2, -.22, 0, 0, 1, 1, reach * 1.03));
    put("box", box, coat(color, galvanised), at(base, 0, height + .28, reach + .3, 0, 0, 0, .26, .12, .75));
    put("lamp-glass", box, material("lamp-glass", () => metal(0xe9e4d4, .3, 0)), at(base, 0, height + .212, reach + .34, 0, 0, 0, .19, .02, .5));
  }

  // ---- Small floodlight on a wall bracket, shining back at the wall it stands off from.
  function floodlight(x, y, z, heading = 0, scale = .72) {
    const make = () => {
      const plate = new T.Shape([[0, 0], [.10, -.16], [.86, -.03], [.86, .03], [0, .03]].map(p => new T.Vector2(...p)));
      const move = (g, px, py, pz, rx = 0) => g.rotateX(rx).translate(px, py, pz);
      return merge([new T.ExtrudeGeometry(plate, { depth: .16, bevelEnabled: false }).translate(0, 0, -.08).rotateY(-PI / 2),
        move(new T.BoxGeometry(.03, .22, .03), -.17, .13, .72), move(new T.BoxGeometry(.03, .22, .03), .17, .13, .72),
        move(new T.CylinderGeometry(.15, .19, .30, 12), 0, .30, .70, -.95), move(new T.CylinderGeometry(.12, .15, .12, 12), 0, .18, .86, -.95),
        move(new T.BoxGeometry(.40, .03, .34), 0, .46, .60, -.35)]);
    };
    put("floodlight", make, dark(), at(stand(x, y, z, heading, .05), 0, 0, 0, 0, 0, 0, scale, scale, scale));
  }

  // ---- Fire hydrant: barrel, bonnet, two capped outlets. Red for fresh water, yellow for salt water, or a paint of its own.
  function hydrant(x, z, { y = 0, heading = r() * PI, color = "red" } = {}) {
    const paint = material("hydrant-" + color, () => metal(color === "yellow" ? 0xd0a21c : color === "red" ? 0xa81f1c : color, .42, .15)), base = stand(x, y, z, heading, .03), tone = .85 + .2 * r();
    const profile = [[0, 0], [.17, 0], [.17, .05], [.12, .07], [.115, .52], [.15, .54], [.15, .6], [.125, .62], [.11, .72], [.06, .78], [.045, .86], [0, .86]];
    put("hydrant", () => new T.LatheGeometry(profile.map(p => new T.Vector2(...p)), 16), paint, base, tone);
    for (const s of [-1, 1]) {
      put("outlet", () => new T.CylinderGeometry(.062, .062, .13, 12).rotateX(PI / 2), paint, at(base, 0, .44, s * .16), tone);
      put("outlet-nut", () => new T.CylinderGeometry(.03, .03, .05, 6).rotateX(PI / 2), paint, at(base, 0, .44, s * .25), tone);
    }
    hk.contact(group, x, y + .03, z, .8, .8, .5);
  }

  // ---- Litter bin with a dark lid and a mouth on the side it faces.
  function bin(x, z, heading = 0, { y = 0, color = 0x4a3b63 } = {}) {
    const base = stand(x, y, z, heading, .02);
    put("box", box, material("bin-" + color, () => metal(color, .6, .1)), at(base, 0, .5, 0, 0, 0, 0, .5, .95, .42), .85 + .2 * r());
    put("box", box, dark(), at(base, 0, 1.0, 0, 0, 0, 0, .54, .07, .46));
    put("box", box, dark(), at(base, 0, .78, .211, 0, 0, 0, .30, .16, .02));
    hk.contact(group, x, y + .03, z, 1, .9, .5);
  }

  // ---- What lies flush: iron covers and gully grates, yellow tactile plates.
  const sheet = (key, paint, W = 256, H = 256) => material(key, () => new T.MeshStandardMaterial({ map: hk.canvas(W, H, paint), roughness: .78, metalness: .15, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3 }));
  const lay = (mat, x, z, wide, deep, turn, y) => put("lying", () => new T.PlaneGeometry(1, 1).rotateX(-PI / 2), mat, at(new T.Matrix4(), x, y + .012, z, 0, turn, 0, wide, 1, deep), .82 + .3 * r());
  const iron = draw => (c, W, H) => {
    const q = hk.rng(77); c.fillStyle = "#3b3936"; c.fillRect(0, 0, W, H); c.strokeStyle = "#1c1b1a"; c.lineWidth = 7; c.strokeRect(8, 8, W - 16, H - 16); draw(c, W, H);
    for (let i = 0; i < 900; i++) { c.fillStyle = `rgba(${q() < .5 ? "120,100,80" : "20,20,20"},.18)`; c.fillRect(q() * W, q() * H, 3, 3); }
  };
  const cover = (x, z, { y = 0, size = .7, turn = 0 } = {}) => lay(sheet("cover", iron((c, W, H) => {
    c.fillStyle = "#56524c"; for (let j = 0; j < 9; j++) for (let i = 0; i < 9; i++) c.fillRect(24 + i * 24 + (j % 2) * 6, 24 + j * 24, 11, 11);
    c.fillStyle = "#1a1918"; c.fillRect(W * .2, H * .47, 20, 9); c.fillRect(W * .74, H * .47, 20, 9);
  })), x, z, size, size, turn, y);
  const grate = (x, z, { y = 0, turn = 0 } = {}) => lay(sheet("grate", iron((c, W, H) => { c.fillStyle = "#0c0c0c"; for (let i = 0; i < 9; i++) c.fillRect(26 + i * 23, 18, 11, H - 36); }), 256, 128), x, z, .55, .3, turn, y);
  // A row of `count` studded plates from x, z along `turn`.
  const tactile = (x, z, { y = 0, count = 1, turn = 0, size = .4 } = {}) => {
    const mat = sheet("tactile", (c, W, H) => {
      const q = hk.rng(5); c.fillStyle = "#b69a58"; c.fillRect(0, 0, W, H);
      for (let j = 0; j < 6; j++) for (let i = 0; i < 6; i++) { const px = 21 + i * 42.6, py = 21 + j * 42.6; c.fillStyle = "#8d7440"; c.beginPath(); c.arc(px + 2, py + 3, 11, 0, 7); c.fill(); c.fillStyle = "#c9ae6c"; c.beginPath(); c.arc(px, py, 10, 0, 7); c.fill(); }
      for (let i = 0; i < 500; i++) { c.fillStyle = `rgba(60,50,35,${q() * .25})`; c.fillRect(q() * W, q() * H, 4, 3); }
      c.strokeStyle = "#6f5e38"; c.lineWidth = 4; c.strokeRect(0, 0, W, H);
    });
    for (let i = 0; i < count; i++) lay(mat, x + Math.cos(turn) * i * size, z - Math.sin(turn) * i * size, size, size, turn, y);
  };

  // ---- Worn paint, 20 mm over the road: a line through [x, z] points, dashed when dash and gap are given. wear 0 is
  // fresh paint, 1 (the default) an old street's.
  const NOISE = `
    float hrH(vec2 p){vec3 a=fract(p.xyx*vec3(.1031,.103,.0973));a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
    float hrV(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hrH(i),hrH(i+vec2(1.,0.)),f.x),mix(hrH(i+vec2(0.,1.)),hrH(i+vec2(1.,1.)),f.x),f.y);}`;
  const strips = new Map();
  const paint = (color, wear) => material(`paint-${color}-${wear}`, () => {
    const m = metal(color === "yellow" ? 0xb98a2a : 0xb9b8b1, .9, 0, { side: T.DoubleSide, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 });
    hk.shader(m, `hk-road-paint-${color}${phase}${wear === 1 ? "" : "|" + wear}`, `
      vec2 w=hkPos.xz+${phase};float a=hrV(w*7.)*.5+hrV(w*31.)*.32+hrV(w*2.1)*.35,gone=smoothstep(${color === "yellow" ? ".72,.88" : ".68,.84"},a${wear === 1 ? "" : `-${((1 - wear) * .3).toFixed(3)}`});
      outgoingLight*=.86+.16*hrV(w*3.);
      outgoingLight=mix(outgoingLight,vec3(.13,.128,.122)*dot(outgoingLight,vec3(.5)),gone*.85);`, {}, NOISE);
    return m;
  });
  function line(points, { y = 0, color = "white", width = .1, dash = 0, gap = 0, wear = 1 } = {}) {
    const id = `${color}|${wear}`; if (!strips.has(id)) strips.set(id, { p: [], i: [], color, wear });
    const s = strips.get(id);
    for (let k = 0; k + 1 < points.length; k++) {
      const [ax, az] = points[k], [bx, bz] = points[k + 1], length = Math.hypot(bx - ax, bz - az), ux = (bx - ax) / length, uz = (bz - az) / length;
      const step = dash > 0 ? dash + gap : length, long = dash > 0 ? dash : length;
      for (let t = 0; t < length - 1e-6; t += step) {
        const e = Math.min(length, t + long), n = s.p.length / 3, h = width / 2;
        for (const [d, side] of [[t, 1], [e, 1], [e, -1], [t, -1]]) s.p.push(ax + ux * d - uz * h * side, y + .02, az + uz * d + ux * h * side);
        s.i.push(n, n + 1, n + 2, n, n + 2, n + 3);
      }
    }
  }

  // ---- Surfaces. Colours are linear and keep their own hue in shade; blue sky light would tint them.
  const HOLD = "float lum0=dot(outgoingLight,vec3(.3,.55,.15))/max(dot(diffuseColor.rgb,vec3(.3,.55,.15)),.01);vec2 w=hkPos.xz;float fw=max(length(fwidth(w))*.7,1e-4),near=1.-smoothstep(.004,.03,fw);";
  const LINE = NOISE + "float hrLine(float d,float w,float fw){return (1.-smoothstep(w*.5,w*.5+fw,d))*min(1.,w/fw+.06);}";
  // Grey asphalt: tyre tracks, reinstated trenches, cracks, oil. along: "x" or "z", the way the traffic runs.
  // path: read the wear along the strip that fade() laid, which carries its own metres, round any bend.
  // wear: 1 for an old side street, near 0 for a trunk road laid lately: tracks, stains and reinstated squares.
  function asphalt({ along = "z", tone = 1, lane = 3.3, path = false, wear = 1 } = {}) {
    const m = metal(0xffffff, .95, 0); if (path) { along = "x"; m.defines = { ...m.defines, USE_UV: "" }; }
    hk.shader(m, `hk-asphalt-${along}-${tone}-${lane}-${phase}${path ? "-path" : ""}-${wear}`, (path ? HOLD.replace("vec2 w=hkPos.xz", "vec2 w=vUv") : HOLD) + `
      vec2 s=w+${phase},a=${along === "x" ? "s" : "s.yx"};
      vec3 c=mix(vec3(.080,.079,.077),vec3(.124,.122,.117),hrV(s*.16)*.65+hrV(s*1.1)*.35)*${tone.toFixed(3)};
      c*=1.+near*(.34*(hrH(floor(s*140.))-.5)+.30*(hrV(s*70.)-.5));
      float track=exp(-pow(abs(fract(${along === "x" ? "w.y" : "w.x"}/${(lane / 2).toFixed(3)})-.5)*3.2,2.));c*=mix(1.,mix(1.05,.87,track*.8),${wear.toFixed(2)});
      c*=1.-${(.24 * wear).toFixed(3)}*smoothstep(.62,.9,hrV(vec2(a.x*.35,a.y*2.6)+8.));
      vec2 g=vec2(a.x/11.,a.y/2.7),cell=floor(g),q=fract(g);float has=step(${(1 - .28 * wear).toFixed(3)},hrH(cell+5.)),far=.12+.7*hrH(cell+7.)*.9;
      float cut=has*step(.12,q.x)*step(q.x,far+.05)*step(.14,q.y)*step(q.y,.86);c=mix(c,c*mix(${(1 - .32 * Math.sqrt(wear)).toFixed(3)},${(1 + .2 * Math.sqrt(wear)).toFixed(3)},hrH(cell+9.)),cut);
      float edge=min(min(abs(q.x-.12),abs(q.x-far-.05))*11.,min(abs(q.y-.14),abs(q.y-.86))*2.7);
      c*=1.-.5*hrLine(edge,.03,fw)*has*step(.115,q.x)*step(q.x,far+.055)*step(.13,q.y)*step(q.y,.87);
      float crack=abs(hrV(s*vec2(.8,.55)+hrV(s*3.)*.35)-.5);c*=1.-.42*near*(1.-smoothstep(.002,.007+fw*.5,crack))*smoothstep(.5,.7,hrV(s*.2+20.));
      outgoingLight=c*lum0;`, {}, LINE);
    return m;
  }
  // Concrete carriageway, cast in bays: `slab` is their length and width, with a bay's edge down the middle of
  // the strip. Each bay is its own grey, brushed across the way the traffic runs, with open joints, a few
  // reinstated patches (`patch`, the share of bays) and cracks. from, to: the range of its colour, linear.
  // path as in asphalt(): the uv holds metres along and across.
  function concrete({ from = [.165, .156, .146], to = [.225, .212, .197], slab = [6, 3.4], along = "z", patch = .16, brush = 1, path = false } = {}) {
    const m = metal(0xffffff, .93, 0), v = a => `vec3(${a.map(n => n.toFixed(3)).join(",")})`; if (path) { along = "x"; m.defines = { ...m.defines, USE_UV: "" }; }
    hk.shader(m, `hk-concrete-${from}-${to}-${slab}-${along}-${patch}-${brush}-${phase}${path ? "-path" : ""}`, (path ? HOLD.replace("vec2 w=hkPos.xz", "vec2 w=vUv") : HOLD) + `
      vec2 a=${along === "x" ? "w" : "w.yx"},s=a+${phase},S=vec2(${slab.map(n => n.toFixed(3)).join(",")}),g=a/S;g.x+=hrH(vec2(floor(g.y),3.))*.6;
      vec2 id=floor(g),q=fract(g),e=min(q,1.-q)*S;float ragged=(hrV(s*7.)-.5)*.03;
      vec3 c=mix(${v(from)},${v(to)},hrH(id+2.)*.6+hrV(s*.45)*.4);
      c*=1.+near*(${(.29 * brush).toFixed(3)}*(hrV(vec2(s.x*56.+.4*hrV(s*3.),s.y*1.9))+hrV(vec2(s.x*118.,s.y*3.7))-1.)+.30*(hrV(s*52.)-.5))+.14*(hrV(s*vec2(.5,2.2))-.5)+.10*(hrV(s*6.)-.5);
      c*=1.-.16*smoothstep(.55,.85,hrV(vec2(s.x*.22,s.y*1.9)+31.));
      // A bay's reinstated corner: a square cut, filled with darker asphalt or with newer concrete.
      vec2 r=vec2(.22+.45*hrH(id+5.),.3+.5*hrH(id+6.)),t=abs(q-.5-(.5-r*.5)*sign(hrH(id+8.)-.5))-r*.5;float has=step(hrH(id+7.),${patch.toFixed(3)}),cut=max(t.x*S.x,t.y*S.y)+ragged*.7;
      float fill=has*(1.-smoothstep(-fw,fw,cut)),tar=step(.45,hrH(id+9.));
      c=mix(c,mix(${v(to)}*1.08,vec3(.125,.120,.112)*(1.+near*.7*(hrV(s*42.)-.45)),tar),fill);c*=1.-.45*has*hrLine(abs(cut),.022,fw);
      // Joints between the bays, with grit in them, and the cracks that start from them.
      c*=1.-.62*hrLine(abs(min(e.x,e.y)+ragged*.25),.016,fw)*(.55+.45*hrV(s*3.));
      float crack=abs(hrV(s*vec2(.42,.3)+.34*hrV(s*2.6)+.10*hrV(s*11.)+.035*hrV(s*31.))-.5);c*=1.-.45*near*(1.-fill)*(1.-smoothstep(.001,.003+fw*.35,crack))*smoothstep(.5,.62,hrV(s*.17+20.));
      outgoingLight=c*lum0;`, {}, LINE);
    return m;
  }
  // Brick pavers in running bond. from, to: the range of their colour, linear. size: along, across, in metres.
  // mix: kinds of brick instead of the range, each [r, g, b, share]. joint: { color, width } of joints that stay sharp
  // where the pavement is seen at a flat angle. accent: another brick laid beside something, one by one fewer over
  // `out` metres: { color, near: [[x, z, X, Z, radius], ...], out }, each `near` a round-ended stretch of ground.
  function bricks({ from = [.142, .116, .102], to = [.108, .094, .086], size = [.205, .103], turn = false, mix = null, joint = null, accent = null, patch = .07 } = {}) {
    const m = metal(0xffffff, .92, 0), v = a => `vec3(${a.map(n => n.toFixed(3)).join(",")})`, plain = !mix && !joint && !accent;
    let sum = 0; const total = mix?.reduce((t, k) => t + k[3], 0), kinds = mix?.map((k, i) => (i < mix.length - 1 ? `kind<${((sum += k[3]) / total).toFixed(4)}?` : "") + v(k.slice(0, 3))).join(":");
    const laid = accent && `vec2 on=(vec2(id.x+.5-.5*mod(row,2.),row+.5)*S)${turn ? ".yx" : ""};float off=1e3;
      ${accent.near.map(([x, z, X, Z, wide]) => `off=min(off,hrFrom(on,${[x, z, X, Z].map(n => n.toFixed(3)).join(",")})-${wide.toFixed(3)});`).join("")}
      if(hrH(id+60.)<.97-.97*smoothstep(0.,${(accent.out ?? 1).toFixed(3)},off))c=${v(accent.color)}*(.84+.32*hrH(id+61.))*(.90+.2*hrV(s*vec2(.7,.5)));`;
    hk.shader(m, `hk-bricks-${from}-${to}-${size}-${turn}-${phase}${patch === .07 ? "" : `-${patch}`}${plain ? "" : "|" + JSON.stringify([mix, joint, accent])}`, HOLD + `
      vec2 S=vec2(${size.map(n => n.toFixed(3)).join(",")}),b=w${turn ? ".yx" : ""},g=b/S;float row=floor(g.y);g.x+=mod(row,2.)*.5;
      vec2 id=vec2(floor(g.x),row),f=fract(g),d=min(f,1.-f)*S,s=b+${phase};
      ${mix ? `float kind=hrH(id);vec3 c=(${kinds})` : `vec3 c=mix(${v(from)},${v(to)},hrH(id))`}*(.80+.40*hrV(s*vec2(.7,.5)))*(.94+.12*hrH(id+40.));${accent ? "\n      " + laid : ""}
      c*=1.+near*(.30*(hrV(s*90.)-.5)+.12*(hrH(floor(s*300.))-.5));
      ${joint ? `vec2 fb=max(fwidth(b)*.7,vec2(1e-4));c=mix(c,${v(joint.color ?? [.1, .095, .09])},max(hrLine(d.x,${(joint.width ?? .006).toFixed(4)},fb.x),hrLine(d.y,${(joint.width ?? .006).toFixed(4)},fb.y))*.85);` : "c=mix(c,vec3(.10,.095,.09),hrLine(min(d.x,d.y),.006,fw)*.8);"}
      // Old chewing gum, and trench repairs laid in newer bricks.
      c*=1.-.35*step(.986,hrH(floor(s*6.)))*(1.-smoothstep(.02,.045,length(fract(s*6.)-.5)/6.))*near;
      c=mix(c,c*vec3(1.22,.93,.86),step(${(1 - patch).toFixed(3)},hrH(floor(s/vec2(2.6,1.9))+11.))*${patch ? ".8" : "0."});
      c*=.86+.18*hrV(s*2.3+7.);
      outgoingLight=c*lum0;`, {}, accent ? LINE + "float hrFrom(vec2 p,float x,float z,float X,float Z){vec2 a=p-vec2(x,z),b=vec2(X-x,Z-z);return length(a-b*clamp(dot(a,b)/max(dot(b,b),1e-6),0.,1.));}" : LINE);
    return m;
  }

  // ---- Ground that ends in nothing: a strip beside `line` that is solid next to it and fades out into the map.
  // points: [x, z] or [x, z, y]. side 1 lays it to the right of the way the line runs, -1 to the left. closed
  // runs it all the way round an outline; otherwise the two ends fade as well, over `ends` metres.
  const fading = [];
  // A material that is handed in stays as it is: other ground is drawn with it too. three.js drops the defines of a copy.
  const own = given => Object.assign(given.clone(), { defines: { ...given.defines }, onBeforeCompile: given.onBeforeCompile, customProgramCacheKey: given.customProgramCacheKey });
  function fade(points, { surface = "asphalt", width = 7, out = 4, ends = 6, side = 1, y = 0, closed = false, ...look } = {}) {
    const P = points.map(([x, z, h = y]) => [x, z, h]); if (closed) P.push(P[0]);
    // Mitred normals, so that the strip keeps its width round a corner and does not tear.
    const way = P.slice(1).map((b, i) => { const a = P[i], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [(b[0] - a[0]) / l, (b[1] - a[1]) / l, l]; });
    const N = P.map((_, i) => {
      const a = way[i - 1] ?? (closed ? way.at(-1) : way[0]), b = way[i] ?? (closed ? way[0] : way.at(-1)), mx = a[0] + b[0], mz = a[1] + b[1], l = Math.hypot(mx, mz) || 1;
      const k = side / Math.max(.4, (mx * b[0] + mz * b[1]) / l); return [-mz / l * k, mx / l * k];
    });
    const total = way.reduce((t, w) => t + w[2], 0), across = [0, Math.max(0, width - out), width - out * .72, width - out * .45, width - out * .2, width], soft = [1, 1, .82, .4, .1, 0];
    // Rows every few metres, denser where an end fades.
    const pos = [], col = [], uv = [], ix = []; let run = 0, rows = 0;
    way.forEach((w, i) => {
      const marks = new Set([0, w[2]]); for (let d = 4; d < w[2]; d += 4) marks.add(d);
      if (!closed) for (const e of [ends / 3, ends * 2 / 3, ends]) for (const d of [e - run, total - e - run]) if (d > 0 && d < w[2]) marks.add(d);
      for (const d of [...marks].sort((a, b) => a - b)) {
        if (d === 0 && i) continue;
        const t = d / w[2], A = P[i], B = P[i + 1], e = closed || !ends ? 1 : Math.min(1, Math.min(run + d, total - run - d) / ends), k = e * e * (3 - 2 * e);
        const n = [0, 1].map(j => N[i][j] + (N[i + 1][j] - N[i][j]) * t);
        across.forEach((o, j) => { pos.push(A[0] + (B[0] - A[0]) * t + n[0] * o, A[2] + (B[2] - A[2]) * t, A[1] + (B[1] - A[1]) * t + n[1] * o); col.push(1, 1, 1, soft[j] * k); uv.push(run + d, o); });
        if (rows++) for (let j = 0, m = across.length, s = (rows - 2) * m; j < m - 1; j++) { const q = [s + j, s + j + 1, s + m + j + 1, s + m + j]; ix.push(...(side < 0 ? [q[0], q[2], q[1], q[0], q[3], q[2]] : [q[0], q[1], q[2], q[0], q[2], q[3]])); }
      }
      run += w[2];
    });
    const g = new T.BufferGeometry(); g.setAttribute("position", new T.Float32BufferAttribute(pos, 3)); g.setAttribute("color", new T.Float32BufferAttribute(col, 4));
    g.setAttribute("normal", new T.Float32BufferAttribute(pos.map((_, k) => k % 3 === 1 ? 1 : 0), 3)); g.setAttribute("uv", new T.Float32BufferAttribute(uv, 2)); g.setIndex(ix);
    const m = surface === "concrete" ? concrete({ path: true, ...look }) : surface === "bricks" ? bricks(look) : surface === "asphalt" ? asphalt({ path: true, ...look }) : own(surface);
    m.vertexColors = m.transparent = true; m.depthWrite = false; Object.assign(m, { polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -1 });
    const mesh = new T.Mesh(g, m); mesh.receiveShadow = mesh.userData.ground = true; mesh.renderOrder = -2; fading.push(mesh); return mesh;
  }

  // Turns everything placed since the last call into meshes under `group`.
  function finish(name = "roadside") {
    const made = [], tint = new T.Color();
    for (const { geometry, material: mat, list, tones } of parts.values()) {
      const m = new T.InstancedMesh(geometry, mat, list.length);
      list.forEach((matrix, i) => { m.setMatrixAt(i, matrix); m.setColorAt(i, tint.setScalar(tones[i])); });
      m.computeBoundingBox(); m.computeBoundingSphere(); m.castShadow = m.receiveShadow = true; m.name = name; made.push(m);
    }
    for (const { p, i, color, wear } of strips.values()) {
      const g = new T.BufferGeometry();
      g.setAttribute("position", new T.Float32BufferAttribute(p, 3)); g.setAttribute("normal", new T.Float32BufferAttribute(p.map((_, k) => k % 3 === 1 ? 1 : 0), 3)); g.setIndex(i);
      const m = new T.Mesh(g, paint(color, wear)); m.receiveShadow = true; m.name = name + "_paint"; made.push(m);
    }
    for (const m of fading.splice(0)) { m.name = name + "_fade"; made.push(m); }
    parts.clear(); strips.clear();
    if (made.length) group.add(...made);
    return made;
  }
  return { rail, signal, lamp, floodlight, hydrant, bin, line, cover, grate, tactile, asphalt, concrete, bricks, fade, finish };
};
