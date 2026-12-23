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
  const glsl = (material, key, body) => { hk.shader(material, key, body, glass.uniforms(), glass.CITY); return material; };
  const bowlPiece = petal => petal.pieces[0];

  // ---- Surfaces ----
  const pewter = reflections.steel(std(0x2e2d2a, 0.4, 0.7), { key: "satin", tint: [0.50, 0.485, 0.45], blur: 0.22, wave: 0, body: "float sd=.55+.45*mn.x+.25*mn.y;mir=mix(mir,vec3(.20,.195,.18)*(.35+.95*max(sd,0.)),.8);mir*=1.-.6*(1.-smoothstep(.012,.02+fwidth(hkPos.y),abs(fract(hkPos.y/2.75)-.5)*2.75));" });
  const darkSteel = reflections.steel(std(0x161616, 0.3, 0.8), { key: "dark", tint: [0.30, 0.29, 0.285], blur: 0.12, wave: 0.02, body: "mir=mir*.8+vec3(.03);" });
  const mirror = reflections.steel(std(0x3a3a3a, 0.1, 0.9), { key: "mirror", tint: [0.62, 0.61, 0.58], blur: 0.01, wave: 0.22, body: `
    float jz=abs(fract(hkPos.z/2.9)-.5)*2.9;
    mir*=1.-.8*(1.-smoothstep(.015,.02+fwidth(hkPos.z),1.45-jz));` });
  const bronze = reflections.steel(std(0x2a2010, 0.4, 0.7), { key: "satin", tint: [0.46, 0.32, 0.16], blur: 0.2, wave: 0, body: "float sd=.55+.45*mn.x+.25*mn.y;mir=mix(mir,vec3(.20,.195,.18)*(.35+.95*max(sd,0.)),.8);mir*=1.-.6*(1.-smoothstep(.012,.02+fwidth(hkPos.y),abs(fract(hkPos.y/2.75)-.5)*2.75));" });
  const champagne = std(0x6b6555, 0.5, 0.3), black = std(0x131415, 0.5), white = std(0x9d988f, 0.55), dark = std(0x15181b, 0.9);
  const warm = new T.MeshBasicMaterial({ color: 0xffc56e });
  const railGlass = new T.MeshStandardMaterial({ color: 0xaebfc4, roughness: 0.1, transparent: true, opacity: 0.22, side: T.DoubleSide });
  // White marble with grey veins; it mirrors the bright windows and the dark mullions between them.
  const marble = glsl(std(0xb9b3ab, 0.25), "hd-marble-v1", `
    vec2 mp=hkPos.xz;
    float warp=hdValue(mp*.45)*2.6+hdValue(mp*1.3)*.8;
    float v1=abs(sin((mp.x*.55+mp.y*.38+warp)*2.1)),v2=abs(sin((mp.x*-.9+mp.y*1.2+warp*1.7)*1.7));
    vec3 stone=vec3(.215,.20,.183)*(.94+.1*hdValue(mp*3.));
    stone=mix(stone,vec3(.11,.10,.095),.55*(1.-smoothstep(.0,.13,v1))+.28*(1.-smoothstep(.0,.07,v2)));
    vec2 slab=abs(fract(mp/vec2(1.8,1.2))-.5)*vec2(1.8,1.2),sw=fwidth(mp);
    stone*=1.-.25*max(1.-smoothstep(.004,.006+sw.x,.9-slab.x),1.-smoothstep(.004,.006+sw.y,.6-slab.y));
    vec3 fray=hdRay(),fr=reflect(fray,vec3(0.,1.,0.));
    vec2 b=fr.xz/vec2(18.,21.),o=mp/vec2(18.,21.);
    float A=dot(b,b),B=dot(o,b),C=dot(o,o)-1.,ft=(-B+sqrt(max(B*B-A*C,0.)))/max(A,1e-5),fh=ft*fr.y;
    vec3 hit=vec3(mp.x,0.,mp.y)+fr*ft;
    float ang=atan(hit.x,hit.z)*9.,bar=smoothstep(.40,.46,abs(fract(ang)-.5));
    vec3 win=mix(vec3(.08,.10,.07),vec3(.46,.51,.55),smoothstep(1.2,3.4,fh+hdValue(vec2(ang,1.))*1.4))*(1.-.75*bar);
    vec3 fm=hit.x>-4.?mix(win,vec3(.20,.185,.165),smoothstep(8.,8.8,fh)):vec3(.19,.14,.08);
    float ff=.16+.6*pow(1.-abs(fray.y),4.);
    outgoingLight=mix(mix(stone,stone*.3,hdNight),fm*mix(1.,.25,hdNight),ff);` );
  // Plaster ceiling: rows of soft ovals, each a shallow dish with a fine groove, spotlights between.
  const plaster = glsl(std(0xb8b2a8, 0.9), "hd-plaster-v1", `
    vec2 cp=vec2(hkPos.x/1.75,hkPos.z/2.5);
    cp.x+=.5*mod(floor(cp.y),2.);
    vec2 cc=fract(cp)-.5,ce=vec2(cc.x,cc.y)*2.;
    float cd=pow(pow(abs(ce.x)/.93,2.5)+pow(abs(ce.y)/.90,2.2),.42),cw=fwidth(cd);
    vec3 plain=vec3(.215,.20,.178);
    float dish=smoothstep(.95,.35,cd);
    vec3 pc=plain*(1.+(.20*ce.y-.14*ce.x)*smoothstep(.2,.9,cd)*step(cd,.97)-.07*dish);
    pc*=1.-.45*(1.-smoothstep(.012,.02+cw,abs(cd-.97)))*.03/(.03+cw*.6);
    vec2 lp=abs(abs(cc)-.5)*vec2(1.75,2.5);
    vec2 pair=abs(lp-vec2(.11,.13));
    float spot=1.-smoothstep(.022,.034+fwidth(hkPos.x),length(pair));
    pc+=spot*vec3(1.3,1.15,.9);
    // Daylight fades from the glass towards the core.
    pc*=mix(.74,1.12,smoothstep(2.,16.,length(hkPos.xz*vec2(1.,.8))));
    outgoingLight=mix(pc,pc*vec3(.95,.78,.55),hdNight);` );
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
  const edgeX = 3.2;
  // The high ceiling runs back over the fifth-floor balcony to a dark wall.
  const back = -1.2, over = outline(CEILING, -0.4, p => p[0] > back), far = Math.max(...over.map(p => p[2])), near = Math.min(...over.map(p => p[2]));
  put(slab([...flat(over), [back, near], [back, far]].sort((p, q) => Math.atan2(p[1], p[0] - 9) - Math.atan2(q[1], q[0] - 9)), CEILING), plaster);
  put(new T.BoxGeometry(0.2, CEILING - SOFFIT, far - near), std(0x2b2c2d, 0.6), back, (CEILING + SOFFIT) / 2, (far + near) / 2);
  put(new T.BoxGeometry(0.03, 1.05, 8), railGlass, edgeX, SOFFIT + 0.75, 16.4 - 0.2);
  put(new T.BoxGeometry(edgeX + 6, 0.2, 40), std(0x4c463e, 0.9), (edgeX - 6) / 2, SOFFIT + 0.1, 0);
  const rim = [], bars = [], shade = [];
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
    if (petal.id === "E") { shade.push(petalSheet(petal, piece, 0, n, n, [8.8, FLOOR, 13, 16, 18.5, 21.54], -0.35)); continue; }
    rim.push(petalSheet(petal, piece, 0, n, n * 2, [FLOOR - 0.2, 11.15], -0.5));
    shade.push(petalSheet(petal, piece, 0, n, n, [8.8, 9.6, FLOOR], -0.3), petalSheet(petal, piece, 0, n, n, [CEILING, 21.54], -0.4));
    for (let s = 0; s <= n; s++) strip(petal, steps(11.1, CEILING, 1.3).map(y => [Math.min(n - 0.05, Math.max(0.05, s)), y, false]), 0.065, bars);
    for (const y of [11.12, 16.02, CEILING - 0.05]) strip(petal, steps(0, n, 0.5).map(s => [s, y, true]), y === 16.02 ? 0.08 : 0.05, bars);
  }
  champagne.side = dark.side = T.DoubleSide;
  put(joinSheets([...rim, ...bars]), champagne);
  put(joinSheets(shade), dark);

  // ---- Bulging metal columns, each a rounded square in four shells ----
  const columnGeo = (() => {
    const pos = [], idx = [], rows = steps(0, 1, 0.07), n = 32;
    rows.forEach((v, r) => {
      const R = 0.98 + 0.26 * Math.sin(Math.PI * Math.min(1, 0.06 + v * 0.9));
      for (let i = 0; i <= n; i++) {
        const q = i / n * Math.PI * 2 + Math.PI / 8, c = Math.cos(q), s = Math.sin(q), seam = i % 8 === 4 ? 0.955 : 1;
        const k = seam * R / (Math.abs(c) ** 3 + Math.abs(s) ** 3) ** (1 / 3);
        pos.push(c * k, FLOOR + v * (CEILING - FLOOR), s * k);
        if (r && i < n) { const a = (r - 1) * (n + 1) + i, b = a + n + 1; idx.push(a, b, a + 1, a + 1, b, b + 1); }
      }
    });
    const g = new T.BufferGeometry(); g.setAttribute("position", new T.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals();
    return g;
  })();
  for (const [x, z, r] of [[15.0, -7.9, 0.2], [15.0, 8.0, -0.2], [5.6, 18.3, 0.1], [8.6, -18.6, 0.3], [-10, 18.6, 0], [-10, -18.8, 0]]) put(columnGeo, pewter, x, 0, z, r);

  // ---- Polished balcony front hanging along the lobby ----
  {
    const cut = [[-0.4, SOFFIT], [0.9, SOFFIT], [1.55, SOFFIT + 0.25], [1.95, SOFFIT + 0.8], [2.0, SOFFIT + 1.45], [1.7, SOFFIT + 1.95], [1.25, CEILING - 1], [0.9, CEILING]];
    const zs = steps(-18.5, 10.5, 0.9), bend = z => 1.5 * Math.cos((z + 4) / 9) - 0.6, sheet = (from, to) => {
      const pos = [], idx = [], n = to - from + 1;
      zs.forEach((z, r) => { for (let i = from; i <= to; i++) { const end = Math.min(1, (10.5 - z) / 2.4, (z + 18.5) / 2.4), k = Math.sqrt(Math.max(0, 1 - (1 - end) ** 2)); pos.push(2 + bend(z) + cut[i][0] * (0.3 + 0.7 * k), cut[i][1], z); }
        if (r) for (let i = 0; i < n - 1; i++) { const a = (r - 1) * n + i, b = a + n; idx.push(a, a + 1, b, a + 1, b + 1, b); } });
      const g = new T.BufferGeometry(); g.setAttribute("position", new T.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals(); return g;
    };
    mirror.side = darkSteel.side = T.DoubleSide;
    put(sheet(0, 5), mirror); put(sheet(5, 7), darkSteel);
  }

  // ---- Escalators ----
  function escalator(from, to, width = 1.05) {
    const g = new T.Group(), a = V(...from), b = V(...to), run = Math.hypot(b.x - a.x, b.z - a.z), rise = b.y - a.y;
    g.position.copy(a); g.rotation.y = Math.atan2(-(b.z - a.z), b.x - a.x);
    const mesh = (geo, mat) => { const m = new T.Mesh(geo, mat); g.add(m); return m; };
    const line = off => new T.CatmullRomCurve3([V(-1.5, off, 0), V(-0.4, off, 0), V(0.9, off + rise * 0.06, 0), V(run - 0.9, rise * 0.94 + off, 0), V(run + 0.4, rise + off, 0), V(run + 1.5, rise + off, 0)], false, "catmullrom", 0.3);
    const count = Math.ceil(run / 0.4);
    const treads = new T.InstancedMesh(new T.BoxGeometry(0.4, 0.38, width), black, count), m = new T.Matrix4();
    for (let i = 0; i < count; i++) treads.setMatrixAt(i, m.makeTranslation((i + 0.5) * run / count, (i + 0.5) * rise / count - 0.2, 0));
    g.add(treads);
    for (const side of [-1, 1]) {
      const z = side * (width / 2 + 0.16);
      const rail = line(0.95).getPoints(22), loop = [V(-1.5, 0.12, 0), V(-1.85, 0.32, 0), V(-1.9, 0.65, 0), V(-1.72, 0.9, 0)], loop2 = [V(run + 1.72, rise + 0.9, 0), V(run + 1.9, rise + 0.65, 0), V(run + 1.85, rise + 0.32, 0), V(run + 1.5, rise + 0.12, 0)];
      mesh(new T.TubeGeometry(new T.CatmullRomCurve3([...loop, ...rail, ...loop2]), 44, 0.045, 6), black).position.z = z;
      const base = line(0.1).getPoints(22), pos = [], skirt = [], idx = [];
      base.forEach((p, i) => { pos.push(p.x, p.y, 0, p.x, p.y + 0.85, 0); skirt.push(p.x, p.y - 0.75, 0, p.x, p.y + 0.02, 0); if (i) { const k = i * 2; idx.push(k - 2, k, k - 1, k - 1, k, k + 1); } });
      const panel = (data, mat, dz) => { const q = new T.BufferGeometry(); q.setAttribute("position", new T.Float32BufferAttribute(data, 3)); q.setIndex(idx); q.computeVertexNormals(); mesh(q, mat).position.z = z + dz; };
      panel(pos, railGlass, 0); panel(skirt, darkSteel, 0.07 * side);
      mesh(new T.TubeGeometry(line(0.06), 22, 0.022, 4), warm).position.z = z - 0.05 * side;
    }
    lobby.add(g);
  }
  // Down to the footbridge level through the well; up to the fifth floor beside the north glass.
  for (const x of [-0.82, 0.82]) escalator([WELL.x + x, 5.6, 0.4], [WELL.x + x, FLOOR, -8.0]);
  for (const z of [12.4, 14.0]) escalator([11.2, FLOOR, z], [3.4, SOFFIT + 0.3, z]);
  {
    // Sculpted dark steel surround of the well, wide and low at its south end.
    const cut = [[0, -5], [0, 0.86], [0.07, 1.02], [0.25, 1.1], [0.5, 1.02], [0.74, 0.76], [0.86, 0.35], [0.9, 0]], n = 56, pos = [], idx = [];
    for (let i = 0; i <= n; i++) {
      const q = i / n * Math.PI * 2, c = Math.cos(q), s = Math.sin(q);
      const px = Math.sign(c) * Math.abs(c) ** 0.55 * WELL.a, pz = Math.sign(s) * Math.abs(s) ** 0.55 * WELL.b, flare = 0.7 + 0.95 * Math.max(0, -s) ** 3;
      const nx = c / WELL.a, nz = s / WELL.b, l = Math.hypot(nx, nz);
      for (const [o, y] of cut) pos.push(WELL.x + px + nx / l * o * flare, FLOOR + y, WELL.z + pz + nz / l * o * flare);
      if (i) for (let k = 0; k < cut.length - 1; k++) { const a = (i - 1) * cut.length + k, b = a + cut.length; idx.push(a, a + 1, b, a + 1, b + 1, b); }
    }
    const g = new T.BufferGeometry(); g.setAttribute("position", new T.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals();
    put(g, darkSteel);
    put(slab(ring(0.1), 5.55), black);
  }

  // ---- Balloon Swan (Red), Jeff Koons: 3.5 m of mirror-polished steel on a round white plinth ----
  {
    const red = reflections.steel(std(0x6d0008, 0.12, 0.8), { key: "balloon", tint: [0.52, 0.012, 0.022], blur: 0.01, wave: 0, body: `
      mir=mir*.95+vec3(.02);
      mir+=vec3(1.1)*pow(max(0.,dot(reflect(ray,mn),normalize(vec3(.8,.55,.1)))),60.);` });
    const swan = new T.Group(); swan.position.set(13.3, FLOOR, 0.2); lobby.add(swan);
    const m = (g, mat) => { const q = new T.Mesh(g, mat); swan.add(q); return q; };
    m(new T.LatheGeometry([[0, 0], [2.6, 0], [2.6, 0.34], [2.55, 0.42], [2.42, 0.46], [0, 0.46]].map(p => new T.Vector2(...p)), 56), white);
    const balloon = (pts, radius, pinch = 0.55, seg = 30) => {
      const curve = new T.CatmullRomCurve3(pts.map(p => V(...p))), g = new T.TubeGeometry(curve, seg, 1, 16), at = g.attributes.position;
      for (let i = 0; i <= seg; i++) {
        const c = curve.getPointAt(i / seg), e = Math.min(i, seg - i) / seg, r = radius * (e < 0.16 ? Math.sqrt(1 - (1 - e / 0.16) ** 2) * (1 - pinch) + pinch * Math.min(1, e / 0.05) : 1);
        for (let j = 0; j <= 16; j++) { const k = i * 17 + j; at.setXYZ(k, c.x + (at.getX(k) - c.x) * r, c.y + (at.getY(k) - c.y) * r, c.z + (at.getZ(k) - c.z) * r); }
      }
      g.computeVertexNormals(); m(g, red);
    };
    // It faces north: neck at +z, the looped body and tail trailing south.
    balloon([[0, 1.25, 0.62], [0, 1.95, 0.72], [0, 2.6, 0.48], [0, 3.15, 0.30], [0, 3.58, 0.42], [0, 3.72, 0.74]], 0.30, 0.6, 40);
    balloon([[0, 3.70, 0.70], [0, 3.52, 0.82], [0, 3.28, 0.74]], 0.17, 0.4, 14);
    balloon([[0, 3.70, 0.74], [0, 3.86, 0.96], [0, 4.0, 1.14]], 0.055, 0.5, 10);
    for (const x of [-1, 1]) {
      balloon([[x * 0.18, 0.98, 0.55], [x * 0.62, 0.86, 0.1], [x * 0.78, 0.84, -0.6], [x * 0.55, 0.9, -1.25], [x * 0.12, 1.05, -1.5]], 0.36, 0.5);
      balloon([[x * 0.15, 1.22, 0.45], [x * 0.52, 1.42, 0], [x * 0.60, 1.48, -0.6], [x * 0.42, 1.42, -1.1], [x * 0.1, 1.25, -1.4]], 0.30, 0.5);
      balloon([[x * 0.1, 1.2, 0.62], [x * 0.42, 1.12, 0.95], [x * 0.42, 0.86, 1.08], [x * 0.12, 0.82, 0.68]], 0.29, 0.6, 18);
    }
    balloon([[0, 1.35, -1.25], [0, 1.72, -1.5], [0, 1.86, -1.15], [0, 1.62, -0.85]], 0.24, 0.5, 18);
    const cord = new T.CatmullRomCurve3(Array.from({ length: 12 }, (_, i) => V(3.1 * Math.cos(i / 6 * Math.PI), 0.42, 3.1 * Math.sin(i / 6 * Math.PI))), true);
    m(new T.TubeGeometry(cord, 48, 0.008, 3, true), black);
    for (let i = 0; i < 8; i++) { const q = i / 4 * Math.PI, p = m(new T.CylinderGeometry(0.012, 0.09, 0.46, 8), black); p.position.set(3.1 * Math.cos(q), 0.23, 3.1 * Math.sin(q)); }
  }

  // ---- Lounge by the south-west glass: round rugs, tub chairs, curved sofas, dark stone tables ----
  const rug = glsl(std(0x8d8378, 1), "hd-rug-v1", "float rn=hdValue(hkPos.xz*2.2)*.6+hdValue(hkPos.xz*7.)*.4;outgoingLight=mix(vec3(.20,.175,.155),vec3(.40,.365,.33),rn)*mix(1.,.4,hdNight);");
  const boucle = c => glsl(std(c, 0.95), "hd-boucle-v1", "outgoingLight*=.62+.2*hdValue(hkPos.xz*38.+hkPos.y*23.);");
  const cream = boucle(0xc9c1b3), teal = boucle(0x24465a), sage = boucle(0x4b5a50), taupe = boucle(0x7d7364);
  const tableStone = glsl(std(0x3c3432, 0.3), "hd-table-v1", "float tn=hdValue(hkPos.xz*9.);outgoingLight=mix(vec3(.05,.042,.04),vec3(.20,.18,.17),smoothstep(.5,.8,tn));");
  const tub = (() => {
    // Seat drum with a wrapping back that is highest behind the sitter.
    const pos = [], idx = [], n = 28, cut = [[0.40, 0.04], [0.47, 0.2], [0.49, 0.45], [0.47, 1], [0.40, 1.06], [0.33, 1], [0.32, 0.42]];
    for (let i = 0; i <= n; i++) {
      const q = i / n * Math.PI * 2, back = 0.42 + 0.36 * T.MathUtils.smoothstep(-Math.cos(q), -0.35, 0.75);
      for (const [r, h] of cut) pos.push(Math.cos(q) * r, h > 0.45 ? 0.42 + (back - 0.42) * h : h, Math.sin(q) * r);
      if (i) for (let k = 0; k < cut.length - 1; k++) { const a = (i - 1) * cut.length + k, b = a + cut.length; idx.push(a, a + 1, b, a + 1, b + 1, b); }
    }
    const g = new T.BufferGeometry(); g.setAttribute("position", new T.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals(); return g;
  })();
  const seat = new T.CylinderGeometry(0.36, 0.34, 0.1, 20), chairs = new Map();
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
  for (const mat of chairs.keys()) { place(mat, tub, 0); place(mat, seat, 0.42); }

  // ---- Core side: fluted bronze wall, gold ribs under the low ceiling, stone desk, coffee counter ----
  {
    const zs = steps(-19, 19, 0.16), pos = [], idx = [];
    zs.forEach((z, i) => { const x = -5 + 0.09 * Math.abs(Math.sin(z * 4)) + 0.9 * Math.exp(-(((z + 2) / 5) ** 2)) * -1; pos.push(x, FLOOR, z, x, SOFFIT, z); if (i) idx.push(i * 2 - 2, i * 2 - 1, i * 2, i * 2 - 1, i * 2 + 1, i * 2); });
    const g = new T.BufferGeometry(); g.setAttribute("position", new T.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals();
    bronze.side = T.DoubleSide;
    put(g, bronze);
    for (let i = 0; i < 6; i++) {
      const w = 7.6 - i * 0.95, curve = new T.CatmullRomCurve3([V(-5.2, FLOOR, -2 - w), V(-5.0, SOFFIT - 1.4, -2 - w), V(-4.1, SOFFIT - 0.3, -2 - w * 0.93), V(-1.6 - i * 0.35, SOFFIT - 0.12, -2 - w * 0.55), V(-0.6 - i * 0.45, SOFFIT - 0.1, -2), V(-1.6 - i * 0.35, SOFFIT - 0.12, -2 + w * 0.55), V(-4.1, SOFFIT - 0.3, -2 + w * 0.93), V(-5.0, SOFFIT - 1.4, -2 + w), V(-5.2, FLOOR, -2 + w)]);
      put(new T.TubeGeometry(curve, 48, 0.11, 6), bronze);
    }
    for (const z of [-3.4, -0.6]) { put(new T.BoxGeometry(0.1, 2.7, 1.3), black, -5.6, FLOOR + 1.35, z); }
    const desk = new T.Shape([[-3.2, -0.35], [3.2, -0.35], [3.5, 0], [3.0, 0.38], [0, 0.55], [-3.0, 0.38], [-3.5, 0]].map(p => new T.Vector2(...p)));
    const dg = new T.ExtrudeGeometry(desk, { depth: 1.02, bevelEnabled: true, bevelSize: 0.06, bevelThickness: 0.06, bevelSegments: 2 }); dg.rotateX(-Math.PI / 2); dg.rotateY(Math.PI / 2);
    put(dg, marble, -2.4, FLOOR, -2);
    // Coffee counter at the south end, with its rippled plaster niche.
    const wave = new T.Group();
    for (let i = 0; i < 7; i++) { const c = new T.CatmullRomCurve3(steps(0, 1, 0.125).map(t => V(-4.4 + i * 0.02, FLOOR + 1.35 + i * 0.27 + 0.2 * Math.sin(t * 6 + i * 0.5), -15.6 + t * 4.8))); const q = new T.Mesh(new T.TubeGeometry(c, 20, 0.15, 6), white); wave.add(q); }
    lobby.add(wave);
    put(new T.CapsuleGeometry(0.5, 4, 4, 12).rotateX(Math.PI / 2).scale(1, 1.05, 1), white, -3.0, FLOOR + 0.52, -13.2);
    put(new T.BoxGeometry(0.03, 0.03, 4.4), warm, -4.1, FLOOR + 1.12, -13.2);
  }
};
