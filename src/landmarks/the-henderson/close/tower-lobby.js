// The Henderson, close range: the third-floor lobby behind the glass bowl, after photographs of
// 2024, May and September 2025 and March 2026. Hired art, banners and shop names are left out.
window.buildTheHendersonLobby = function({ T, hk, groups, petals, shared, glass, steps, add }) {
  const { tower } = groups;
  const { reflections } = shared;
  const { PETALS, petalPoint, petalSheet, joinSheets } = petals;
  const FLOOR = 10.6, CEILING = 19, SOFFIT = 14.8, V = (x, y, z) => new T.Vector3(x, y, z);
  const lobby = new T.Group();
  tower.add(lobby);
  const put = (g, m, x = 0, y = 0, z = 0, ry = 0) => { const mesh = add(lobby, g, m, false); mesh.position.set(x, y, z); mesh.rotation.y = ry; return mesh; };
  const std = (color, roughness = 0.8, metalness = 0) => new T.MeshStandardMaterial({ color, roughness, metalness });
  const glsl = (material, key, body, decl = "") => { material.defines = { ...material.defines, USE_UV: "" }; hk.shader(material, key, body, glass.uniforms(), glass.CITY + decl); return material; };
  // Rows of points (with the row's and the column's coordinate in uv) as one surface.
  const sheetOf = (rows, us, vs, flip = false) => {
    const pos = [], uv = [], idx = [], n = rows[0].length;
    rows.forEach((row, a) => row.forEach((p, b) => { pos.push(...p); uv.push(us ? us[a] : a, vs ? vs[b] : b); if (a && b) { const k = a * n + b; idx.push(...(flip ? [k - n - 1, k - 1, k - n, k - n, k - 1, k] : [k - n - 1, k - n, k - 1, k - n, k, k - 1])); } }));
    const g = new T.BufferGeometry(); g.setAttribute("position", new T.Float32BufferAttribute(pos, 3)); g.setAttribute("uv", new T.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals(); return g;
  };
  const MN = "vec3 mn=hdAxis(inverseTransformDirection(normal,viewMatrix)),ray=hdRay(),r=reflect(ray,mn);";
  // What polished things see in this room: tall windows to the west, the lit ceiling, gold to the east.
  const ROOM = `
    vec3 hdRoom(vec3 r){
      float az=atan(r.z,r.x)*6.,bar=smoothstep(.40,.46,abs(fract(az)-.5));
      vec3 town=mix(vec3(.05,.075,.05),vec3(.62,.70,.78),smoothstep(-.02,.20,r.y+.14*hdValue(vec2(az*1.7,3.))-.06));
      vec3 c=mix(vec3(.13,.095,.05),town*(1.-.8*bar),smoothstep(-.12,.12,r.x)*mix(1.,.12,hdNight));
      c=mix(c,vec3(.23,.215,.19),smoothstep(.42,.56,r.y));
      return mix(c,vec3(.12,.115,.105),smoothstep(-.04,-.22,r.y));
    }
    // The same room as satin metal blurs it.
    vec3 hdSoft(vec3 r){
      vec3 c=mix(vec3(.11,.08,.045),vec3(.40,.44,.47)*mix(.55,1.,smoothstep(-.1,.35,r.y)),smoothstep(-.5,.65,r.x)*mix(1.,.15,hdNight));
      c=mix(c,vec3(.23,.215,.19),smoothstep(.3,.8,r.y));
      return mix(c,vec3(.13,.125,.115),smoothstep(.1,-.6,r.y));
    }`;
  const bowlPiece = petal => petal.pieces[0];

  // ---- Surfaces ----
  // Bead-blasted warm grey metal of the columns: broad soft light from the windows, level joints.
  const pewter = glsl(std(0x6d6b64, 0.4, 0.4), "hd-column-v2", `
    ${MN}
    float side=.5+.5*dot(mn,normalize(vec3(.75,.1,mn.z>0.?.55:-.55)));
    vec3 c=vec3(.235,.232,.212)*(.30+.95*side*side)+hdSoft(normalize(r+vec3(0.,.25,0.)))*.16;
    c+=vec3(.16,.16,.15)*pow(max(dot(r,normalize(vec3(.9,.12,.25))),0.),10.);
    float jy=abs(hkPos.y-15.1),jw=fwidth(hkPos.y);jy=min(jy,abs(hkPos.y-12.2));
    c*=1.-.6*(1.-smoothstep(.008,.014+jw,jy));
    c*=1.-.72*(1.-smoothstep(.0,.035,abs(fract(vUv.y*2.)-.5)*2.)*1.);
    outgoingLight=c*.44*mix(1.,.45,hdNight);`, ROOM);
  // Dark satin steel round the escalators.
  const darkSteel = glsl(std(0x35363a, 0.42, 0.5), "hd-darksteel-v2", `
    ${MN}
    vec3 c=hdSoft(r)*.42+vec3(.30,.31,.32)*pow(max(dot(r,normalize(vec3(.75,.55,.1))),0.),7.);
    c+=vec3(.34,.20,.10)*pow(max(dot(r,normalize(vec3(-.7,.5,-.1))),0.),8.)*.55;
    outgoingLight=c*vec3(.95,.97,1.)*.55+vec3(.010,.0105,.0115);`, ROOM);
  const mirror = reflections.steel(std(0x3a3a3a, 0.1, 0.9), { key: "mirror", tint: [0.46, 0.455, 0.44], blur: 0.01, wave: 0.20, body: `
    float jz=abs(fract(hkPos.z/2.9)-.5)*2.9;
    mir*=1.-.8*(1.-smoothstep(.015,.02+fwidth(hkPos.z),1.45-jz));` });
  // Gold-bronze folds: v counts the folds, and warm light sits in the grooves between them.
  const bronze = glsl(std(0x5e4622, 0.35, 0.5), "hd-gold-v2", `
    ${MN}
    float groove=abs(fract(vUv.x+.5)-.5);
    vec3 c=vec3(.30,.205,.085)*(.16+.55*pow(.5+.5*dot(r,normalize(vec3(.8,.15,.3))),3.)+.30*max(-mn.y,0.));
    c+=vec3(.42,.31,.14)*pow(max(dot(r,normalize(vec3(.75,-.25,-.35))),0.),9.);
    c+=hdRoom(r)*vec3(.55,.38,.16)*.28;
    c=c*.36+c*c*.25;
    c+=vec3(.95,.46,.11)*.20*exp(-groove*17.);
    outgoingLight=c;`, ROOM);
  // Flat walls beside the arches: brushed bronze boards.
  const boards = glsl(std(0x4a3820, 0.45, 0.4), "hd-boards-v1", `
    ${MN}
    float bz=hkPos.z/.16,bw=fwidth(bz),bj=1.-smoothstep(.02,.05+bw,.5-abs(fract(bz)-.5));
    vec3 c=vec3(.060,.039,.019)*(.72+.35*hdHash(vec2(floor(bz),4.))+.18*hdValue(vec2(hkPos.z*30.,hkPos.y*.7)))*(1.-.5*bj/(1.+bw*2.));
    c*=.65+.75*smoothstep(FLOORY,FLOORY+4.2,hkPos.y);
    outgoingLight=c;`.replaceAll("FLOORY", FLOOR.toFixed(2)), ROOM);
  // Cream ceiling under the mezzanine.
  const cream2 = glsl(std(0xa79e8e, 0.9), "hd-soffit-v1", "outgoingLight=vec3(.235,.208,.165)*(.86+.2*smoothstep(-6.,6.,hkPos.x));");
  const champagne = std(0x6b6555, 0.5, 0.3), black = std(0x131415, 0.5), white = std(0x7c776f, 0.5), dark = std(0x15181b, 0.9);
  const warm = new T.MeshBasicMaterial({ color: 0xffc56e });
  const railGlass = new T.MeshStandardMaterial({ color: 0xaebfc4, roughness: 0.1, transparent: true, opacity: 0.22, side: T.DoubleSide });
  // White marble with grey veins; it mirrors the bright windows, the ceiling and the gold wall.
  const marble = glsl(std(0xb9b3ab, 0.2), "hd-marble-v2", `
    vec2 mp=hkPos.xz;
    vec3 mb=hdMarble(mp,vec2(1.8,1.2)),stone=mix(vec3(.215,.204,.188)*mb.x,vec3(.095,.091,.087),mb.y*.62)*(1.-.3*mb.z);
    stone*=mix(vec3(1.06,.93,.76),vec3(1.),smoothstep(-2.,9.,mp.x));
    vec3 fray=hdRay(),fr=reflect(fray,vec3(0.,1.,0.));
    vec2 b=fr.xz/vec2(18.,21.),o=mp/vec2(18.,21.);
    float A=dot(b,b),B=dot(o,b),C=dot(o,o)-1.,ft=(-B+sqrt(max(B*B-A*C,0.)))/max(A,1e-5),fh=ft*fr.y;
    vec3 hit=vec3(mp.x,0.,mp.y)+fr*ft;
    float ang=atan(hit.x,hit.z)*9.,bar=smoothstep(.40,.46,abs(fract(ang)-.5));
    vec3 win=mix(vec3(.08,.10,.07),vec3(.50,.55,.60),smoothstep(1.2,3.4,fh+hdValue(vec2(ang,1.))*1.4))*(1.-.75*bar);
    win=mix(win,vec3(.21,.195,.17),smoothstep(7.4,8.6,fh));
    // Looking east the ray meets the gold arches or the cream ceiling in front of them.
    float te=(mp.x+4.5)/max(-fr.x,1e-3),he=te*fr.y,ez=mp.y+fr.z*te;
    vec3 gold=mix(vec3(.17,.105,.045)*(.6+.8*hdValue(vec2(ez*1.4,1.))),vec3(.25,.22,.175),smoothstep(3.6,4.4,he));
    vec3 fm=mix(gold,win,smoothstep(-.05,.10,fr.x));
    float ff=.10+.68*pow(1.-abs(fray.y),3.5);
    outgoingLight=mix(mix(stone,stone*vec3(.55,.45,.33),hdNight),fm*mix(1.,.35,hdNight),ff);`, shared.MARBLE);
  // Plaster ceiling: a lattice of rounded lozenges that grow from the core out to the glass, each a shallow
  // dish inside a hairline groove, with four small lights where the points meet (2025-05-02).
  const plaster = glsl(std(0xb8b2a8, 0.9), "hd-plaster-v2", `
    vec2 q=hkPos.xz-vec2(-11.,0.);
    float rad=length(q);
    vec2 g=vec2(log(rad)*8.6,atan(q.y,q.x)*8.6);
    vec2 uv2=vec2(g.x*.86+g.y*.55,g.x*.86-g.y*.55),cc=(fract(uv2)-.5)*2.;
    float cd=pow(pow(abs(cc.x),3.8)+pow(abs(cc.y),3.8),1./3.8),cw=fwidth(cd);
    vec3 plain=vec3(.175,.160,.136);
    float dish=smoothstep(.88,.25,cd);
    vec2 slope=vec2(cc.x+cc.y,cc.x-cc.y);
    vec3 pc=plain*(1.-(.17*slope.x+.05*slope.y)*smoothstep(.15,.75,cd)*(1.-smoothstep(.84,.88,cd))-.06*dish);
    pc*=1.-.5*(1.-smoothstep(.010,.018+cw,abs(cd-.88)))*.028/(.028+cw*.6);
    vec2 np=(cc-sign(cc))*.5,lp=abs(vec2((np.x+np.y)/1.72,(np.x-np.y)/1.10))*rad/8.6;
    float spot=1.-smoothstep(.018,.026+fwidth(hkPos.x),length(lp-vec2(.085,.075)));
    pc+=spot*vec3(1.3,1.12,.85);
    // Daylight fades from the glass towards the core.
    pc*=mix(vec3(.80,.72,.60),vec3(1.10),smoothstep(3.,17.,length(hkPos.xz*vec2(1.,.8))));
    outgoingLight=mix(pc,pc*vec3(.95,.78,.55),hdNight);`);
  marble.side = plaster.side = T.DoubleSide;

  // ---- Floor, ceiling, sill, mullions ----
  const outline = (y, out, keep = () => true) => PETALS.flatMap(petal => Array.from({ length: 16 }, (_, i) => petalPoint(petal, bowlPiece(petal), petal.panes * i / 16, y, out)).filter(keep));
  const slab = (pts, y, hole) => {
    const shape = new T.Shape(pts.map(([x, z]) => new T.Vector2(x, -z)));
    if (hole) shape.holes.push(new T.Path(hole.map(([x, z]) => new T.Vector2(x, -z))));
    const g = new T.ShapeGeometry(shape); g.rotateX(-Math.PI / 2); g.translate(0, y, 0);
    return g;
  };
  const flat = pts => pts.map(p => [p[0], p[2]]);
  const WELL = { x: 8.0, z: -4.2, a: 2.0, b: 5.6 };
  const ring = (grow, n = 40) => Array.from({ length: n }, (_, i) => {
    const q = i / n * Math.PI * 2, c = Math.cos(q), s = Math.sin(q);
    return [WELL.x + Math.sign(c) * Math.abs(c) ** 0.55 * (WELL.a + grow), WELL.z + Math.sign(s) * Math.abs(s) ** 0.55 * (WELL.b + grow)];
  });
  put(slab(flat(outline(FLOOR, -0.45)), FLOOR, ring(0)), marble);
  // The high ceiling runs back over the fifth floor to a wall that turns east along the glass.
  const back = -1.2, over = outline(CEILING, -0.4, p => p[0] > back), far = Math.max(...over.map(p => p[2])), near = Math.min(...over.map(p => p[2]));
  put(slab([...flat(over), [back, near], [back, far]].sort((p, q) => Math.atan2(p[1], p[0] - 9) - Math.atan2(q[1], q[0] - 9)), CEILING), plaster);
  const bend = z => 1.5 * Math.cos((z + 4) / 9) - 0.6;
  {
    const ring = outline(17, -1.1).filter(p => p[0] < back - 0.4), north = ring.filter(p => p[2] > 8).sort((p, q) => p[0] - q[0]), south = ring.filter(p => p[2] < -8).sort((p, q) => q[0] - p[0]);
    const plan = [...north, [back, 0, north.at(-1)[2] - 0.9], [back, 0, south[0][2] + 0.9], ...south].map(p => [p[0], p[2]]);
    put(sheetOf(plan.map(([x, z]) => [[x, SOFFIT, z], [x, CEILING, z]]), plan.map(p => p[1])), cream2);
    // Underside of the mezzanine: cream plaster up to the mirrored front, with rows of downlights.
    const edge = steps(-18.5, 10.5, 1).map(z => [2.1 + bend(z), z]), rest = [[2.4, 13], [2.6, 17.6], [0, 19.3], [-12, 19.3], [-12, -19.4], [0, -19.4]];
    put(slab([...edge, ...rest], SOFFIT), cream2);
    put(slab([...edge, ...rest], SOFFIT + 0.3), cream2);
    const lights = [];
    for (let z = -17; z <= 17; z += 2.2) for (const dx of [0.6, 2.7]) lights.push([bend(Math.min(z, 10)) + 1.6 - dx, z]);
    const discs = new T.InstancedMesh(new T.CylinderGeometry(0.055, 0.055, 0.02, 8), warm, lights.length), at = new T.Matrix4();
    lights.forEach(([x, z], k) => discs.setMatrixAt(k, at.makeTranslation(x, SOFFIT - 0.005, z)));
    lobby.add(discs);
    // The upper landing's glass rail beside the escalators from the third floor.
    put(new T.BoxGeometry(0.03, 1.05, 3.4), railGlass, 2.5, SOFFIT + 0.85, 16.8);
  }
  const rim = [], bars = [], shade = [], east = [];
  const strip = (petal, line, half, list) => {
    const g = { pos: [], uv: [], idx: [] }, w = petal.length / petal.panes, piece = bowlPiece(petal);
    line.forEach(([s, y, along], r) => {
      const ds = along ? 0 : half / w, dy = along ? half : 0;
      for (const [k, out] of [[-1, -0.08], [-1, -0.4], [1, -0.4], [1, -0.08]]) { g.pos.push(...petalPoint(petal, piece, s + k * ds, y + k * dy, out)); g.uv.push(0, 0); }
      if (r) for (let c = 0; c < 3; c++) { const p = (r - 1) * 4 + c, q = p + 4; g.idx.push(p, q, p + 1, p + 1, q, q + 1); }
    });
    list.push(g);
  };
  for (const petal of PETALS) {
    const n = petal.panes, piece = bowlPiece(petal);
    if (petal.id === "E") { east.push(petalSheet(petal, piece, 0, n, n, [9.2, FLOOR, 13, 16, 18.5, 21.54], -0.35)); continue; }
    rim.push(petalSheet(petal, piece, 0, n, n * 2, [FLOOR - 0.2, 11.15], -0.5));
    shade.push(petalSheet(petal, piece, 0, n, n, [9.2, 9.7, FLOOR], -0.3), petalSheet(petal, piece, 0, n, n, [CEILING, 21.54], -0.4));
    for (let s = 0; s <= n; s++) strip(petal, steps(11.1, CEILING, 1.3).map(y => [Math.min(n - 0.05, Math.max(0.05, s)), y, false]), 0.065, bars);
    for (const y of [11.12, 16.02, CEILING - 0.05]) strip(petal, steps(0, n, 0.5).map(s => [s, y, true]), y === 16.02 ? 0.08 : 0.05, bars);
  }
  champagne.side = dark.side = T.DoubleSide;
  put(joinSheets([...rim, ...bars]), champagne);
  put(joinSheets(shade), dark);
  boards.side = T.DoubleSide;
  put(joinSheets(east), boards);

  // ---- Bulging metal columns: two shells that part at a deep groove on either side ----
  const columnGeo = (() => {
    const n = 56, rows = [], vs = Array.from({ length: n + 1 }, (_, i) => i / n);
    for (const v of steps(0, 1, 0.1)) {
      const R = 0.93 + 0.30 * Math.sin(Math.PI * Math.min(1, 0.05 + v * 0.91)) ** 0.85;
      rows.push(vs.map(t => {
        const q = t * Math.PI * 2, c = Math.cos(q), w = Math.sin(q), groove = Math.min(Math.abs(t * 2 % 1 - 0.5), 1) * 2;
        const k = R * (1 - 0.13 * Math.exp(-((groove / 0.045) ** 2))) / (Math.abs(c) ** 3.2 + Math.abs(w) ** 3.2) ** (1 / 3.2);
        return [c * k, FLOOR + v * (CEILING - FLOOR), w * k];
      }));
    }
    return sheetOf(rows, null, vs, true);
  })();
  for (const [x, z, r] of [[15.0, -7.9, 0.2], [15.0, 8.0, -0.2], [5.6, 18.3, 0.1], [8.6, -18.6, 0.3], [-10, 18.6, 0], [-10, -18.8, 0]]) put(columnGeo, pewter, x, 0, z, r);

  // ---- Polished balcony front hanging along the lobby ----
  {
    const cut = [[0, SOFFIT + 0.02], [0.9, SOFFIT - 0.12], [1.6, SOFFIT], [2.1, SOFFIT + 0.32], [2.4, SOFFIT + 0.8], [2.48, SOFFIT + 1.35], [2.36, SOFFIT + 1.9], [2.05, SOFFIT + 2.45], [1.6, CEILING - 0.9], [1.35, CEILING]];
    const zs = steps(-18.5, 10.5, 0.6), sheet = (from, to) => {
      const pos = [], idx = [], n = to - from + 1;
      zs.forEach((z, r) => { for (let i = from; i <= to; i++) { const end = Math.min(1, (10.5 - z) / 2.4, (z + 18.5) / 2.4), k = Math.sqrt(Math.max(0, 1 - (1 - end) ** 2)); pos.push(2 + bend(z) + cut[i][0] * (0.3 + 0.7 * k), cut[i][1], z); }
        if (r) for (let i = 0; i < n - 1; i++) { const a = (r - 1) * n + i, b = a + n; idx.push(a, a + 1, b, a + 1, b + 1, b); } });
      const g = new T.BufferGeometry(); g.setAttribute("position", new T.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals(); return g;
    };
    mirror.side = darkSteel.side = T.DoubleSide;
    put(sheet(0, 7), mirror); put(sheet(7, 9), darkSteel);
  }

  // ---- Escalators ----
  const plate = std(0x4a4b4d, 0.45, 0.3), comb = std(0x8a8a86, 0.4, 0.3), step = glsl(std(0x2e2f31, 0.6, 0.2), "hd-step-v1", `
    float sx=abs(hkPos.x)+abs(hkPos.z),sw=fwidth(sx);
    outgoingLight=vec3(.055,.056,.06)*(.55+.75*max(hdAxis(inverseTransformDirection(normal,viewMatrix)).y,0.))*(1.-.35*step(.5,fract(sx*24.))*(1.-smoothstep(.01,.03,sw)));`);
  function escalator(from, to, width = 1.05) {
    const g = new T.Group(), a = V(...from), b = V(...to), run = Math.hypot(b.x - a.x, b.z - a.z), rise = b.y - a.y;
    g.position.copy(a); g.rotation.y = Math.atan2(-(b.z - a.z), b.x - a.x);
    const mesh = (geo, mat) => { const m = new T.Mesh(geo, mat); g.add(m); return m; };
    const line = off => new T.CatmullRomCurve3([V(-1.5, off, 0), V(-0.4, off, 0), V(0.9, off + rise * 0.06, 0), V(run - 0.9, rise * 0.94 + off, 0), V(run + 0.4, rise + off, 0), V(run + 1.5, rise + off, 0)], false, "catmullrom", 0.3);
    const count = Math.ceil(run / 0.4);
    const treads = new T.InstancedMesh(new T.BoxGeometry(0.42, 0.5, width), step, count), m = new T.Matrix4();
    for (let i = 0; i < count; i++) treads.setMatrixAt(i, m.makeTranslation((i + 0.5) * run / count, (i + 0.5) * rise / count - 0.25, 0));
    g.add(treads);
    for (const side of [-1, 1]) {
      const z = side * (width / 2 + 0.16);
      const rail = line(0.95).getPoints(22), turn = (x, y, side) => Array.from({ length: 7 }, (_, k) => { const q = Math.PI * (k + 0.5) / 7; return V(x + side * 0.42 * Math.sin(q), y + 0.53 - 0.42 * Math.cos(q), 0); }), loop = turn(-1.5, 0, -1), loop2 = turn(run + 1.5, rise, 1).reverse();
      mesh(new T.TubeGeometry(new T.CatmullRomCurve3([...loop, ...rail, ...loop2], false, "centripetal"), 76, 0.04, 6), black).position.z = z;
      const base = line(0.1).getPoints(22), pos = [], skirt = [], idx = [];
      base.forEach((p, i) => { pos.push(p.x, p.y, 0, p.x, p.y + 0.85, 0); skirt.push(p.x, p.y - 1.05, 0, p.x, p.y + 0.02, 0); if (i) { const k = i * 2; idx.push(k - 2, k, k - 1, k - 1, k, k + 1); } });
      const panel = (data, mat, dz) => { const q = new T.BufferGeometry(); q.setAttribute("position", new T.Float32BufferAttribute(data, 3)); q.setIndex(idx); q.computeVertexNormals(); mesh(q, mat).position.z = z + dz; };
      panel(pos, railGlass, 0); panel(skirt, darkSteel, 0.07 * side);
      mesh(new T.TubeGeometry(line(0.06), 22, 0.022, 4), warm).position.z = z - 0.05 * side;
    }
    // Closed underside, comb plates and the steel landings at both ends.
    const belly = line(-0.95).getPoints(22), half = width / 2 + 0.24;
    mesh(sheetOf(belly.map(p => [[p.x, p.y, -half], [p.x, p.y, half]])), darkSteel);
    for (const [x, y] of [[-0.8, 0.005], [run + 0.8, rise + 0.005]]) {
      mesh(new T.BoxGeometry(1.66, 0.03, width + 0.3), plate).position.set(x, y, 0);
      mesh(new T.BoxGeometry(0.2, 0.034, width), comb).position.set(x + (x < 0 ? 0.72 : -0.72), y + 0.003, 0);
    }
    lobby.add(g);
  }
  // Down to the footbridge level, entered from the north; up to the fifth floor beside the north glass.
  for (const x of [-0.82, 0.82]) escalator([WELL.x + x, 5.6, -8.8], [WELL.x + x, FLOOR, -0.2]);
  for (const z of [12.4, 14.0]) escalator([11.2, FLOOR, z], [3.4, SOFFIT + 0.3, z]);
  {
    // Sculpted dark steel surround of the well: open at the north end, wide and low at the south.
    const cut = [[0, -5], [0, 0.80], [0.04, 0.95], [0.14, 1.05], [0.3, 1.08], [0.5, 1.0], [0.68, 0.82], [0.8, 0.55], [0.87, 0.25], [0.9, 0]], n = 90, gap = 0.95, rows = [];
    for (let i = 0; i <= n; i++) {
      const q = Math.PI / 2 + gap + (Math.PI * 2 - gap * 2) * i / n, c = Math.cos(q), s = Math.sin(q);
      const px = Math.sign(c) * Math.abs(c) ** 0.55 * WELL.a, pz = Math.sign(s) * Math.abs(s) ** 0.55 * WELL.b, south = Math.max(0, -s) ** 3, flare = 0.42 + 1.25 * south;
      const nx = c / WELL.a, nz = s / WELL.b, l = Math.hypot(nx, nz), end = Math.min(1, Math.min(i, n - i) / 5), low = Math.sqrt(1 - (1 - end) ** 2);
      rows.push(cut.map(([o, y]) => [WELL.x + px + nx / l * o * flare, FLOOR + (y > 0 ? y * (0.12 + 0.88 * low) : y), WELL.z + pz + nz / l * o * flare]));
    }
    put(sheetOf(rows, null, null, true), darkSteel);
    // The underside of the bowl closes the well; the flights run on below it.
    put(slab(ring(0.1), 8.9), std(0x2c2a28, 0.6));
  }

  // ---- Balloon Swan (Red), Jeff Koons: mirror-polished steel on a round white plinth. Sizes and the
  // outline are taken from the photograph of 2026-03-28, against the plinth's 5.2 m ----
  {
    const wine = glsl(std(0x3a0208, 0.08, 0.8), "hd-balloon-v2", `
      ${MN}
      vec3 e=hdRoom(r);
      e=e*e*2.2+e*.10;
      vec3 c=e*vec3(.40,.0075,.018)+vec3(.0060,.0004,.0008);
      float f=pow(1.-abs(dot(mn,ray)),5.);
      c+=e*f*.35;
      c+=vec3(.9,.55,.55)*pow(max(dot(r,normalize(vec3(.9,.42,-.15))),0.),180.);
      outgoingLight=c*mix(1.,.7,hdNight);`, ROOM);
    const swan = new T.Group(); swan.position.set(13.3, FLOOR, 0.2); lobby.add(swan);
    const m = (g, mat) => { const q = new T.Mesh(g, mat); swan.add(q); return q; };
    m(new T.LatheGeometry([[0, 0], [2.52, 0], [2.6, 0.04], [2.6, 0.36], [2.57, 0.43], [2.5, 0.46], [1.75, 0.462], [1.74, 0.456], [1.73, 0.462], [0, 0.462]].map(p => new T.Vector2(...p)), 72), white);
    // One balloon: a tube that swells quickly from a twisted knot and is squeezed at its far end.
    const balloon = (pts, radius, { a = 0.18, b = 0.18, swell = 0.24, flat = 1, seg: fine = 40 } = {}) => {
      const seg = Math.round(fine * 0.7), curve = new T.CatmullRomCurve3(pts.map(p => V(...p)), false, "centripetal"), frames = curve.computeFrenetFrames(seg), rows = [], ns = 18;
      for (let i = 0; i <= seg; i++) {
        const t = i / seg, c = curve.getPointAt(t), end = (d, low) => d >= swell ? 1 : low + (1 - low) * Math.sqrt(1 - (1 - d / swell) ** 2);
        const k = radius * Math.min(end(t, a), end(1 - t, b)) * (i === 0 || i === seg ? 0.02 : 1);
        rows.push(Array.from({ length: ns + 1 }, (_, j) => { const q = j / ns * Math.PI * 2, u = Math.cos(q) * k, w = Math.sin(q) * k * flat, N = frames.normals[i], B = frames.binormals[i]; return [c.x + N.x * u + B.x * w, c.y + N.y * u + B.y * w, c.z + N.z * u + B.z * w]; }));
      }
      const g = sheetOf(rows), nrm = g.attributes.normal;
      for (let i = 0; i <= seg; i++) { const p = i * (ns + 1), q = p + ns, v = [0, 1, 2].map(k => nrm.array[p * 3 + k] + nrm.array[q * 3 + k]), l = Math.hypot(...v) || 1; for (const e of [p, q]) nrm.setXYZ(e, v[0] / l, v[1] / l, v[2] / l); }
      m(g, wine);
    };
    // It faces north (+z). Everything is tied at the knot under the neck.
    balloon([[0, 1.58, 0.60], [0, 2.05, 0.36], [0, 2.65, 0.08], [0, 3.25, -0.10], [0, 3.78, -0.07], [0, 4.12, 0.12], [0, 4.30, 0.36]], 0.335, { a: 0.35, b: 0.34, swell: 0.14, seg: 60 });
    balloon([[0, 4.24, 0.30], [0, 4.46, 0.52], [0, 4.70, 0.72]], 0.062, { a: 0.6, b: 0.75, swell: 0.12, seg: 14 });
    for (const x of [-1, 1]) {
      balloon([[x * 0.06, 1.52, 0.56], [x * 0.36, 1.60, 0.15], [x * 0.48, 1.56, -0.45], [x * 0.36, 1.42, -0.95], [x * 0.06, 1.25, -1.2]], 0.33, { a: 0.25, b: 0.25, swell: 0.3 });
      balloon([[x * 0.08, 1.44, 0.56], [x * 0.52, 1.18, 0.2], [x * 0.74, 1.0, -0.4], [x * 0.56, 0.98, -0.95], [x * 0.1, 1.12, -1.25]], 0.39, { a: 0.25, b: 0.25, swell: 0.3 });
      balloon([[x * 0.06, 1.38, 0.60], [x * 0.42, 1.02, 0.42], [x * 0.50, 0.83, -0.02], [x * 0.30, 0.80, -0.55]], 0.36, { a: 0.22, b: 0.12, swell: 0.36 });
      balloon([[x * 0.05, 1.42, 0.60], [x * 0.38, 1.40, 0.86], [x * 0.42, 1.05, 1.06], [x * 0.26, 0.84, 0.86]], 0.37, { a: 0.22, b: 0.2, swell: 0.38, seg: 30 });
      balloon([[x * 0.04, 1.58, 0.62], [x * 0.26, 1.78, 0.80], [x * 0.30, 1.62, 1.04]], 0.24, { a: 0.3, b: 0.2, swell: 0.4, seg: 24 });
      // The tail: two balloons that rise to a point.
      balloon([[x * 0.1, 1.3, -1.12], [x * 0.30, 1.72, -1.02], [x * 0.14, 2.18, -0.72], [0, 2.38, -0.60]], 0.22, { a: 0.35, b: 0.16, swell: 0.34, seg: 30 });
    }
    balloon([[0, 2.30, -0.62], [0, 2.02, -0.36], [0, 1.74, 0.02]], 0.21, { a: 0.25, b: 0.4, swell: 0.36, seg: 24 });
    // Slim posts on round feet carry a black cord.
    const R = 3.15, spots = Array.from({ length: 8 }, (_, i) => (i + 0.5) / 4 * Math.PI), sag = [];
    for (let i = 0; i <= 64; i++) { const q = i / 64 * Math.PI * 2 + Math.PI / 8, k = (i / 8) % 1; sag.push(V(R * Math.cos(q), 0.92 - 0.42 * k * (1 - k), R * Math.sin(q))); }
    m(new T.TubeGeometry(new T.CatmullRomCurve3(sag), 96, 0.007, 4), black);
    const postMat = std(0x8f9192, 0.35, 0.3), post = new T.InstancedMesh(new T.LatheGeometry([[0, 0], [0.16, 0], [0.16, 0.012], [0.03, 0.03], [0.014, 0.05], [0.014, 0.93], [0.022, 0.94], [0.022, 0.97], [0, 0.975]].map(p => new T.Vector2(...p)), 14), postMat, 8), at = new T.Matrix4();
    spots.forEach((q, i) => post.setMatrixAt(i, at.makeTranslation(R * Math.cos(q), 0, R * Math.sin(q))));
    swan.add(post);
  }

  // ---- Lounge by the south-west glass: round rugs, tub chairs, curved sofas, dark stone tables ----
  const rug = glsl(std(0x8d8378, 1), "hd-rug-v1", "float rn=hdValue(hkPos.xz*2.2)*.6+hdValue(hkPos.xz*7.)*.4;outgoingLight=mix(vec3(.115,.10,.088),vec3(.235,.21,.185),rn)*mix(1.,.4,hdNight);");
  // Boucle and velvet: soft light, a pale rim where the pile is seen edge-on.
  const boucle = c => { const k = new T.Color(c), v = x => (x * 0.62).toFixed(3); return glsl(std(c, 0.95), "hd-velvet-" + c, `
    ${MN}
    float n=hdValue(hkPos.xz*46.+hkPos.y*31.)*.6+hdValue(hkPos.zy*90.+hkPos.x*60.)*.4,l=.42+.38*max(mn.y,0.)+.42*max(dot(mn,normalize(vec3(.8,.2,-.3))),0.);
    outgoingLight=vec3(${v(k.r)},${v(k.g)},${v(k.b)})*l*(.80+.4*n)+vec3(${v(k.r)},${v(k.g)},${v(k.b)})*.55*pow(1.-abs(dot(mn,ray)),2.5);
    outgoingLight*=mix(1.,.45,hdNight)*smoothstep(-.12,.22,hkPos.y-${FLOOR.toFixed(1)});`); };
  const cream = boucle(0xc9c1b3), teal = boucle(0x24465a), sage = boucle(0x4b5a50), taupe = boucle(0x7d7364);
  const tableStone = glsl(std(0x3c3432, 0.3), "hd-table-v1", "vec3 tp=hkPos*8.;float tn=hdValue(tp.xz+tp.y*vec2(.7,-.6))*.65+hdValue(tp.zx*2.7+tp.y*1.9)*.35;outgoingLight=mix(vec3(.022,.018,.017),vec3(.15,.135,.125),smoothstep(.5,.62,tn));");
  const tub = (() => {
    // Seat drum with a wrapping back that is highest behind the sitter.
    const n = 36, cut = [[0.36, 0.05], [0.42, 0.06], [0.46, 0.12], [0.485, 0.24], [0.495, 0.40], [0.49, 0.8], [0.47, 0.97], [0.425, 1.03], [0.37, 1.0], [0.335, 0.9], [0.325, 0.6], [0.33, 0.42]];
    return sheetOf(Array.from({ length: n + 1 }, (_, i) => {
      const q = i / n * Math.PI * 2, back = 0.46 + 0.32 * T.MathUtils.smoothstep(-Math.cos(q), -0.45, 0.8);
      return cut.map(([k, h]) => [Math.cos(q) * k, h > 0.41 ? 0.40 + (back - 0.40) * (h - 0.4) / 0.6 : h, Math.sin(q) * k]);
    }));
  })();
  const seat = new T.LatheGeometry([[0, 0.09], [0.24, 0.085], [0.32, 0.06], [0.345, 0.02], [0.345, -0.06]].reverse().map(p => new T.Vector2(...p)), 28), chairs = new Map();
  const chair = (x, z, face, mat, stretch = 1) => { if (!chairs.has(mat)) chairs.set(mat, []); chairs.get(mat).push([x, z, face, stretch]); };
  const place = (mat, geo, y) => {
    const list = chairs.get(mat), mesh = new T.InstancedMesh(geo, mat, list.length), o = new T.Object3D();
    list.forEach(([x, z, face, stretch], i) => { o.position.set(x, FLOOR + y, z); o.rotation.y = face; o.scale.set(1.08, 1.02, 1.08 * stretch); o.updateMatrix(); mesh.setMatrixAt(i, o.matrix); });
    lobby.add(mesh);
  };
  const table = (x, z, r, h) => put(new T.CylinderGeometry(r, r * 0.96, h, 24), tableStone, x, FLOOR + h / 2, z);
  for (const [x, z, r] of [[12.4, -12.6, 2.35], [5.0, -15.9, 2.3], [0.2, -17.2, 1.9]]) put(new T.CylinderGeometry(r, r, 0.03, 48), rug, x, FLOOR + 0.02, z);
  chair(13.9, -12.0, Math.PI, cream, 1.7); chair(12.4, -14.1, -Math.PI / 2, sage, 1.8); chair(11.0, -12.0, 0.2, sage); chair(12.0, -10.9, 1.4, teal);
  table(12.5, -12.5, 0.5, 0.36); table(13.0, -11.9, 0.3, 0.46);
  chair(3.3, -15.4, 0, cream, 1.25); chair(6.6, -15.0, Math.PI - 0.3, sage); chair(5.3, -17.5, -Math.PI / 2, teal); chair(4.6, -14.2, 1.5, cream);
  table(4.9, -15.9, 0.48, 0.42); table(5.5, -16.6, 0.36, 0.34);
  chair(0.3, -18.6, -Math.PI / 2, taupe, 3); chair(1.5, -16.8, 2.8, teal); chair(-1.2, -16.6, 0.4, cream); table(0.2, -17.1, 0.5, 0.34);
  for (const mat of chairs.keys()) { place(mat, tub, 0); place(mat, seat, 0.40); }

  // ---- Core side: two nests of gold folds that rise from the floor and terrace out over the ceiling ----
  {
    const X = -5, LAYERS = 6;
    const nest = zc => {
      const us = steps(0, LAYERS, 1 / 7), rows = us.map(a => {
        const w = 2.3 + a * 0.38, reach = 1.5 + a * 0.62, top = SOFFIT - 0.05 - 0.085 * (LAYERS - a), scallop = Math.abs(Math.sin(Math.PI * a)) ** 0.7, pts = [];
        const ceiling = phi => [X + 0.35 + reach * Math.sin(phi) ** 0.62, top - 0.09 * scallop, zc - (w - 0.25 * Math.sin(phi)) * Math.sign(Math.cos(phi)) * Math.abs(Math.cos(phi)) ** 0.8];
        const leg = side => [[X + 0.2 + 0.16 * scallop, FLOOR, zc + side * w], [X + 0.2 + 0.16 * scallop, SOFFIT - 2.3, zc + side * w], [X + 0.22 + 0.15 * scallop, top - 1.0, zc + side * w], [X + 0.32 + 0.1 * scallop, top - 0.38, zc + side * w * 0.995], [X + 0.62, top - 0.10 - 0.05 * scallop, zc + side * w * 0.97]];
        pts.push(...leg(-1)); for (let k = 2; k <= 10; k++) pts.push(ceiling(Math.PI * k / 12)); pts.push(...leg(1).reverse());
        return new T.CatmullRomCurve3(pts.map(p => V(...p)), false, "centripetal").getPoints(46).map(p => [p.x, p.y, p.z]);
      });
      put(sheetOf(rows, us), bronze);
      // The lift lobby behind the arch.
      const deep = std(0x1d1710, 0.6);
      put(sheetOf([[zc - 2.32, X + 0.3], [zc - 2.32, X - 2.6], [zc + 2.32, X - 2.6], [zc + 2.32, X + 0.3]].map(([z, x]) => [[x, FLOOR, z], [x, SOFFIT, z]])), boards);
      for (const dz of [-1.05, 1.05]) { put(new T.BoxGeometry(0.08, 2.5, 1.25), deep, X - 2.54, FLOOR + 1.25, zc + dz); put(new T.BoxGeometry(0.1, 2.42, 0.02), bronze, X - 2.5, FLOOR + 1.21, zc + dz); }
      put(new T.BoxGeometry(0.03, 0.05, 3.6), warm, X - 2.5, FLOOR + 2.72, zc);
    };
    boards.side = bronze.side = cream2.side = T.DoubleSide;
    nest(-5.4); nest(3.9);
    for (const [a, b] of [[-19.2, -10.0], [8.5, 19.2]]) put(sheetOf([[[X + 0.1, FLOOR, a], [X + 0.1, SOFFIT, a]], [[X + 0.1, FLOOR, b], [X + 0.1, SOFFIT, b]]]), boards);
    // Reception: a long bowed counter of veined stone.
    const stone = glsl(std(0xa9a49a, 0.3), "hd-counter-v1", `
      ${MN}
      vec3 cm=hdMarble(vec2(hkPos.z+hkPos.x*.6,hkPos.y*1.2+hkPos.x*.8),vec2(3.1,9.));
      outgoingLight=mix(vec3(.20,.183,.155)*cm.x,vec3(.085,.08,.074),cm.y*.6)*(.42+.45*max(mn.y,0.)+.30*max(mn.x,0.))+hdRoom(r)*.10;`, ROOM + shared.MARBLE);
    put(shared.pebble([[-2.9, -4.2], [-1.9, -2.6], [-1.55, -0.8], [-1.9, 1.0], [-2.9, 2.6]], 0.36, 1.06, FLOOR, 0.07), stone);
    put(shared.pebble([[-2.95, -3.9], [-2.05, -2.5], [-1.72, -0.8], [-2.05, 0.9], [-2.95, 2.3]], 0.22, 0.05, FLOOR + 1.06, 0.02), black);
    // Coffee bar at the south end: layers of pale timber ripple round a niche behind a curved stone counter.
    const timber = glsl(std(0x8a7050, 0.6), "hd-timber-v1", `
      ${MN}
      float tw=hdValue(vec2(hkPos.z*1.3+hkPos.x*4.,hkPos.y*24.))*.5+hdValue(vec2(hkPos.z*3.,hkPos.y*60.))*.5;
      outgoingLight=vec3(.175,.118,.062)*(.45+.55*max(mn.x,0.)+.30*max(-mn.y,0.))*(.82+.3*tw);`);
    const blob = (k, n = 72) => Array.from({ length: n }, (_, i) => {
      const q = i / n * Math.PI * 2, c = Math.cos(q), w = Math.sin(q), wave = 1 + 0.05 * Math.sin(q * 3 + k * 5) + 0.035 * Math.sin(q * 5 - k * 7);
      return new T.Vector2(Math.sign(c) * Math.abs(c) ** 0.6 * (1.35 + k * 1.35) * wave, Math.sign(w) * Math.abs(w) ** 0.6 * (0.62 + k * 1.0) * wave);
    });
    for (let i = 0; i < 6; i++) {
      const shape = new T.Shape(blob((i + 1) / 6)); shape.holes.push(new T.Path(blob(i / 6)));
      put(new T.ExtrudeGeometry(shape, { depth: 0.10, bevelEnabled: true, bevelSize: 0.035, bevelThickness: 0.05, bevelSegments: 1, curveSegments: 4 }).rotateY(Math.PI / 2), timber, X + 0.12 + i * 0.09, FLOOR + 2.25, -14);
    }
    put(new T.ShapeGeometry(new T.Shape(blob(0.02))).rotateY(Math.PI / 2), std(0x2a2017, 0.7), X + 0.13, FLOOR + 2.25, -14);
    for (const y of [1.95, 2.4]) { put(new T.BoxGeometry(0.22, 0.03, 2.2), timber, X + 0.3, FLOOR + y, -14); put(new T.BoxGeometry(0.02, 0.02, 2.2), warm, X + 0.32, FLOOR + y - 0.03, -14); }
    const jar = new T.InstancedMesh(new T.CylinderGeometry(0.055, 0.06, 0.2, 10), std(0x6d675c, 0.4), 12), at = new T.Matrix4();
    for (let i = 0; i < 12; i++) jar.setMatrixAt(i, at.makeTranslation(X + 0.3, FLOOR + (i % 2 ? 2.52 : 2.07), -14.95 + (i >> 1) * 0.38));
    lobby.add(jar);
    put(shared.pebble([[-3.6, -16.9], [-2.6, -15.6], [-2.35, -14], [-2.6, -12.4], [-3.6, -11.2]], 0.4, 1.02, FLOOR, 0.1), stone);
    put(new T.BoxGeometry(0.42, 0.42, 0.75), postSteel(), -2.6, FLOOR + 1.24, -14.6);
  }
  function postSteel() { return std(0x9a9c9d, 0.3, 0.3); }
};
