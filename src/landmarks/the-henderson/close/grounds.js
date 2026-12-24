// The Henderson, close range: Lambeth Walk garden, paving, planting and streets.
// Planter outlines come from the 2025 aerial photograph, checked against six photographs of
// March and September 2025 whose cameras were solved from the round pool and the planters.
window.buildTheHendersonGrounds = function({ T, hk, groups, mats, math, shared }) {
  const { garden, nightGroup } = groups;
  const { darkGraniteMat } = mats;
  const { clamp, smoothstep } = math;
  const { stainlessMat, reflections } = shared;
  const plants = window.buildTheHendersonPlants({ T, group: garden });
  const { noise3 } = plants;
  const G = 0.04, V = (x, y, z) => new T.Vector3(x, y, z);
  const mix = (a, b, t) => a + (b - a) * t;
  const add = (geometry, material, name, cast = true) => {
    const m = new T.Mesh(geometry, material); m.name = "garden_" + name; m.castShadow = cast; m.receiveShadow = true; garden.add(m); return m;
  };

  // ---- Outlines (metres, foot of the stone lip), closed curves.
  const PLAN = garden.userData.plan;
  function curve(points, step = 0.38) {
    const c = new T.CatmullRomCurve3(points.map(([x, z]) => V(x, 0, z)), true, "centripetal"), n = Math.round(c.getLength() / step);
    const p = c.getSpacedPoints(n).slice(0, n).map(v => [v.x, v.z]);
    let area = 0; p.forEach(([x, z], i) => { const [a, b] = p[(i + 1) % n]; area += x * b - a * z; });
    return area > 0 ? p : p.reverse(); // interior always on the same side
  }
  const inside = (poly, x, z) => { let hit = false; for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) { const [a, b] = poly[i], [c, d] = poly[j]; if ((b > z) !== (d > z) && x < (c - a) * (z - b) / (d - b) + a) hit = !hit; } return hit; };
  const reach = (poly, x, z) => { let best = 1e9; for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) { const [a, b] = poly[i], [c, d] = poly[j], ex = c - a, ez = d - b, t = clamp(((x - a) * ex + (z - b) * ez) / (ex * ex + ez * ez)); best = Math.min(best, Math.hypot(x - a - ex * t, z - b - ez * t)); } return best; };
  const shape = (pts, y, hole) => {
    const s = new T.Shape(pts.map(([x, z]) => new T.Vector2(x, -z))); if (hole) s.holes.push(new T.Path(hole.map(([x, z]) => new T.Vector2(x, -z))));
    return new T.ShapeGeometry(s, 1).rotateX(-Math.PI / 2).translate(0, y, 0);
  };

  // ---- Paving: narrow granite setts, rows of three widths, laid in fields of three greys.
  const paving = (tint, size, patch = 1) => {
    const m = new T.MeshStandardMaterial({ color: tint, roughness: 0.86, metalness: 0 });
    hk.shader(m, "hd-setts-v2", `
      float lum=dot(outgoingLight,vec3(.2126,.7152,.0722));outgoingLight=mix(outgoingLight,lum*vec3(1.015,1.,.97),.6);
      vec2 p=hkPos.xz,fw=max(fwidth(p),vec2(1e-4));
      // Five rows (.1 .2 .15 .1 .2 of a .75 m band) or, for slabs, one plain row.
      float band=floor(p.y/hdSett.y),v=fract(p.y/hdSett.y),row=0.,lo=0.,hi=1.;
      if(hdPatch>0.){vec4 e=vec4(.1333,.4,.6,.7333);row=dot(step(e,vec4(v)),vec4(1.));
        lo=row<.5?0.:row<1.5?e.x:row<2.5?e.y:row<3.5?e.z:e.w;hi=row<.5?e.x:row<1.5?e.y:row<2.5?e.z:row<3.5?e.w:1.;}
      float id=band*5.+row,w=hdSett.x*(hdPatch>0.?.8+.5*hkNoise(vec2(id,5.)):1.),q=p.x/w+hkNoise(vec2(id,3.))*7.,col=floor(q),f=fract(q);
      vec2 d=vec2(min(f,1.-f)*w,min(v-lo,hi-v)*hdSett.y),cell=vec2(col,id);
      vec2 j=(1.-smoothstep(vec2(.002),vec2(.006)+fw,d))*vec2(.006)/(fw*.75+vec2(.006));
      float far=smoothstep(.06,.22,max(fw.x,fw.y)),n1=hkNoise(cell),n2=hkNoise(cell+19.);
      // The three greys lie in fields whose edges step from stone to stone.
      vec2 z=vec2(col*w,(band+lo)*hdSett.y)+(n1-.5)*.7;
      float zone=sin(z.x*.29+1.3*sin(z.y*.23+1.))+sin(z.y*.37-z.x*.21+2.)+.7*sin(z.x*.9+z.y*.7);
      float grey=mix(1.,.83,smoothstep(.3,.34,zone))*mix(1.,.86,smoothstep(1.25,1.3,zone));
      float k=mix(1.,grey,hdPatch)*(.93+.14*mix(n1,.5,far)*(.4+.6*step(.2,n2)));
      // Flamed surface: pits and crystals, gone beyond a few metres.
      vec2 g=floor(p*210.),g2=floor(p*70.);float close=1.-smoothstep(.002,.009,max(fw.x,fw.y));
      k*=1.+close*((hkNoise(g)-.5)*.2+(hkNoise(g2)-.5)*.1-.16*step(.93,hkNoise(g+3.)));
      k*=1.-.5*clamp(max(j.x,j.y),0.,1.);
      // Worn paths, drips and rain marks.
      vec2 b=p*.35;float s1=sin(b.x+sin(b.y*1.7))*sin(b.y+sin(b.x*1.3)),s2=sin(p.x*1.9+sin(p.y*1.1))*sin(p.y*2.3+sin(p.x*1.7));
      outgoingLight*=k*(.96+.05*s1+.022*s2);
      outgoingLight*=1.-.1*smoothstep(.72,.95,hkNoise(floor(p*3.1))*(.6+.5*s2))*(1.-far);
    `, { hdSett: { value: new T.Vector2(...size) }, hdPatch: { value: patch } }, "uniform vec2 hdSett;uniform float hdPatch;");
    return m;
  };
  const settMat = paving(0x9b9790, [0.42, 0.75]), footMat = paving(0x94918b, [0.52, 0.9], 0.55), kerbMat = paving(0x9d9a94, [0.9, 0.9], 0);
  // The kerb turns in curves: cut every corner twice.
  const ease = pts => pts.flatMap(([x, z], i) => [pts[(i + pts.length - 1) % pts.length], pts[(i + 1) % pts.length]].map(([a, b]) => { const l = Math.hypot(a - x, b - z), t = Math.min(.25, 1.6 / l); return [x + (a - x) * t, z + (b - z) * t]; }));
  const K = ease(ease(PLAN.kerb)), G0 = 25.5;
  const north = [[25.6, G0], ...K.filter(p => p[1] > G0), [-35.4, G0]];
  add(shape(north, G), settMat, "paving", false);
  add(shape(K, 0.015, PLAN.site), footMat, "pavement", false);

  // Darker crosses of four slabs, set square in the paving (service covers and tree lights).
  const slabMat = new T.MeshStandardMaterial({ color: 0x918d86, roughness: 0.85 }), seamMat = new T.MeshStandardMaterial({ color: 0x4b4946, roughness: 0.9 });
  {
    const slab = [], seam = []; let k = 0;
    const box = (list, x, y, z, w, d) => list.push(new T.PlaneGeometry(w, d).rotateX(-Math.PI / 2).translate(x, y, z));
    for (const [x, z, n = 2, m = 2] of PLAN.squares) { k++; const a = 0.62; box(seam, x, G + 0.004, z, n * a + 0.03, m * a + 0.03); for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) box(slab, x + (i - (n - 1) / 2) * a, G + 0.008, z + (j - (m - 1) / 2) * a, a - 0.028, a - 0.028); }
    // A border course closes the setts against the plaza, and two slot drains cross the garden.
    for (let x = -35; x < 25.4; x += .6) box(slab, x + .3, G + .006, G0 + .12, .588, .3);
    for (const [x, z, w, d] of [[-9.4, 39.6, 1.2, .06], [3.4, 45.8, .06, 1.2], [-20.4, 37.2, .06, 1.2]]) box(seam, x, G + .005, z, w, d);
    add(merge(slab), slabMat, "slabs", false); add(merge(seam), seamMat, "seams", false);
  }
  function merge(list) {
    const pos = [], nor = [], uv = [], idx = [], col = []; let base = 0;
    for (const g of list) { const p = g.attributes.position, n = g.attributes.normal, u = g.attributes.uv, c = g.attributes.color; pos.push(...p.array); nor.push(...n.array); if (u) uv.push(...u.array); if (c) col.push(...c.array); const ix = g.index ? [...g.index.array] : Array.from({ length: p.count }, (_, i) => i); for (const i of ix) idx.push(i + base); base += p.count; }
    const g = new T.BufferGeometry(); g.setAttribute("position", new T.Float32BufferAttribute(pos, 3)); g.setAttribute("normal", new T.Float32BufferAttribute(nor, 3)); if (uv.length === base * 2) g.setAttribute("uv", new T.Float32BufferAttribute(uv, 2)); if (col.length === base * 3) g.setAttribute("color", new T.Float32BufferAttribute(col, 3)); g.setIndex(idx); return g;
  }

  // ---- The stone lips: a thick roll over a thinner one that projects a little. Round the bays they
  // become a bench with a back; on Lambeth Walk they climb over a reeded wall.
  const lipTex = hk.canvas(1024, 1024, (c, w, h) => {
    c.fillStyle = "#cbc7bf"; c.fillRect(0, 0, w, h); const r = hk.rng(77);
    // Cloudy veins, drawn soft and long, wrapped at the edges.
    for (let k = 0; k < 90; k++) { const x = r() * w, y = r() * h, a = .5 + r() * .5, l = 120 + r() * 260, v = r() < .5 ? "150,146,138" : "226,223,215"; for (const ox of [0, w, -w]) for (const oy of [0, h, -h]) { c.save(); c.translate(x + ox, y + oy); c.rotate(a); const g = c.createRadialGradient(0, 0, 0, 0, 0, l / 2); g.addColorStop(0, `rgba(${v},.2)`); g.addColorStop(1, `rgba(${v},0)`); c.scale(1, .16 + .2 * (k % 3) / 3); c.fillStyle = g; c.fillRect(-l, -l, 2 * l, 2 * l); c.restore(); } }
    for (let k = 0; k < 15000; k++) { const v = r(); c.fillStyle = v < .4 ? "rgba(120,117,110,.26)" : v < .8 ? "rgba(238,235,227,.34)" : "rgba(160,150,136,.22)"; c.fillRect(r() * w, r() * h, 1 + r() * 2, 1 + r() * 2); }
    for (let k = 0; k < 9; k++) { const x = r() * w, y = r() * h, l = 60 + r() * 240, q = 8 + r() * 26, g = c.createLinearGradient(x, 0, x + q, 0); g.addColorStop(0, "rgba(110,106,96,0)"); g.addColorStop(.5, `rgba(110,106,96,${.05 + .07 * r()})`); g.addColorStop(1, "rgba(110,106,96,0)"); c.fillStyle = g; c.fillRect(x, y, q, l); }
  });
  lipTex.wrapS = lipTex.wrapT = T.RepeatWrapping;
  // Sky light turns pale stone blue in the shade; the photographs show it neutral.
  const stone = (color, reeds) => {
    const m = new T.MeshStandardMaterial({ map: lipTex, color, vertexColors: true, roughness: 0.62, metalness: 0 });
    return hk.shader(m, "hd-lip-v2" + (reeds ? "r" : ""), `
      float l=dot(outgoingLight,vec3(.2126,.7152,.0722));outgoingLight=mix(outgoingLight,l*vec3(1.025,1.,.955),.72);
      float jf=max(fwidth(hdRun),1e-4),jd=abs(fract(hdRun/1.24+.5)-.5)*1.24;
      outgoingLight*=1.-.72*(1.-smoothstep(.002,.005+jf,jd))*.007/(jf*.8+.007);
      ${reeds ? `if(hdFace>.5){float fz=max(fwidth(hkPos.z),1e-4),q=fract(hkPos.z/.1);
        float cut=(1.-smoothstep(.06,.12+fz*8.,min(q,1.-q)*2.))*clamp(.014/(fz+.014),0.,1.);
        outgoingLight*=(1.-.2*cut)*(1.+.05*(q-.5)*clamp(.02/(fz+.02),0.,1.));}` : ""}
    `, {}, "varying float hdRun,hdFace;"), m;
  };
  const withRun = m => { const before = m.onBeforeCompile; m.onBeforeCompile = (sh, ren) => { before(sh, ren); sh.vertexShader = "attribute vec2 lip;varying float hdRun,hdFace;\n" + sh.vertexShader.replace("#include <begin_vertex>", "#include <begin_vertex>\nhdRun=lip.x;hdFace=lip.y;"); }; return m; };
  const lipMat = withRun(stone(0xd3d0c9, true)); lipMat.userData.mergeable = false;
  const PLAIN = [[.02, 0], [-.03, .05], [-.03, .11], [.02, .165], [.1, .19], [.115, .2], [.08, .25], [.075, .33], [.12, .42], [.21, .48], [.34, .505], [.48, .49], [.59, .43], [.65, .34], [.65, .1]];
  const BENCH = [[.04, 0], [-.02, .06], [-.02, .3], [.02, .39], [.1, .435], [.25, .45], [.42, .45], [.5, .455], [.5, .53], [.52, .64], [.58, .74], [.68, .8], [.8, .8], [.9, .72], [.92, .4]];
  const WALL = k => [[.02, 0], [.02, k * .25], [.02, k * .5], [.02, k * .75], [.02, k], [.015, k + .005], [-.06, k + .03], [-.1, k + .11], [-.08, k + .2], [-.01, k + .27], [.0, k + .285], [.08, k + .36], [.24, k + .4], [.4, k + .34], [.46, k - .1]];
  const GROOVE = [.6, .92, 1, .96, .5, .45, .8, .96, 1, 1.02, 1.04, 1.02, 1, .9, .5], BENCHG = [.6, .92, 1, 1, 1.02, 1, .9, .5, .7, .92, 1, 1.03, 1.03, .95, .6], WALLG = [.8, .96, 1, .98, .8, .5, .6, .88, 1, .72, .62, 1.02, 1.04, .98, .5];
  const wallAt = (x, z) => x < -26 ? smoothstep(30, 37, z) * (1 - smoothstep(39.4, 44.6, z)) : 0;
  function lip(poly, bays) {
    const n = poly.length, normal = poly.map((p, i) => { const a = poly[(i + n - 1) % n], b = poly[(i + 1) % n], dx = b[0] - a[0], dz = b[1] - a[1], l = Math.hypot(dx, dz); return [-dz / l, dx / l]; });
    const bay = poly.map(([x, z]) => Math.max(0, ...bays.map(([cx, cz, r]) => 1 - smoothstep(r * .8, r * 1.25, Math.hypot(x - cx, z - cz)))));
    const pos = [], uv = [], col = [], idx = [], tops = [], tag = []; let run = 0;
    for (let i = 0; i <= n; i++) {
      const k = i % n, [x, z] = poly[k], [nx, nz] = normal[k], w = wallAt(x, z), b = bay[k], tall = WALL(mix(.2, 2.2, w));
      if (i) run += Math.hypot(x - poly[i - 1][0], z - poly[i - 1][1]);
      const pr = PLAIN.map((q, j) => { const s = mix(q[0], BENCH[j][0], b), y = mix(q[1], BENCH[j][1], b), t = smoothstep(0, .22, w); return [mix(s, tall[j][0], t), mix(y, tall[j][1], t)]; });
      const t0 = smoothstep(0, .22, w); let v = 0; pr.forEach(([s, y], j) => { if (j) v += Math.hypot(s - pr[j - 1][0], y - pr[j - 1][1]); pos.push(x + nx * s, G + y, z + nz * s); uv.push(run / 2.4, v / 2.4); tag.push(run, w > .25 && j < 5 ? 1 : 0); const g = mix(mix(GROOVE[j], BENCHG[j], b), WALLG[j], t0) * mix(.82, 1, clamp(y / .2)); col.push(g, g, g); });
      tops.push(Math.max(...pr.map(q => q[1])));
      if (i) for (let j = 0; j < 14; j++) { const a = (i - 1) * 15 + j, c = a + 15; idx.push(a, a + 1, c, a + 1, c + 1, c); }
    }
    const g = new T.BufferGeometry(); g.setAttribute("position", new T.Float32BufferAttribute(pos, 3)); g.setAttribute("uv", new T.Float32BufferAttribute(uv, 2)); g.setAttribute("color", new T.Float32BufferAttribute(col, 3)); g.setAttribute("lip", new T.Float32BufferAttribute(tag, 2)); g.setIndex(idx); g.computeVertexNormals();
    return { geometry: g, tops };
  }

  // ---- Clipped shrubs: single domes of many sizes that lean on one another, dark where they meet,
  // with soil, grass and a few flowers between. Leaves are about 1.5 cm, projected from three sides.
  const leafPaint = hk.canvas(1024, 1024, (c, w, h) => {
    c.fillStyle = "#0c1408"; c.fillRect(0, 0, w, h); const r = hk.rng(4021);
    for (let k = 0; k < 5200; k++) {
      const t = k / 5200, x = r() * w, y = r() * h, l = .26 + .86 * Math.pow(t, 1.4) * (.75 + .5 * r()), q = r() * 16, a = r() * 6.283, L = 15 + r() * 7, W = 7.5 + r() * 3, rgb = m => `rgb(${(50 + q) * l * m | 0},${(74 + q) * l * m | 0},${(38 + q * .4) * l * m | 0})`;
      for (const ox of x > w - 24 ? [0, -w] : x < 24 ? [0, w] : [0]) for (const oy of y > h - 24 ? [0, -h] : y < 24 ? [0, h] : [0]) { c.save(); c.translate(x + ox, y + oy); c.rotate(a); for (const s of [-1, 1]) { c.fillStyle = rgb(s < 0 ? 1.16 : .84); c.beginPath(); c.moveTo(-L, 0); c.bezierCurveTo(-L * .4, s * W * 1.3, L * .5, s * W * 1.2, L, 0); c.fill(); } c.restore(); }
    }
  });
  leafPaint.wrapS = leafPaint.wrapT = T.RepeatWrapping;
  const domeMat = new T.MeshStandardMaterial({ color: 0x44593a, vertexColors: true, roughness: 0.95, metalness: 0 });
  hk.shader(domeMat, "hd-dome-v1", `
    vec3 n=pow(abs(normalize(cross(dFdx(hkPos),dFdy(hkPos)))),vec3(3.));n/=n.x+n.y+n.z;
    vec3 q=hkPos/.62;
    vec3 leaf=texture2D(hdLeaves,q.zy).rgb*n.x+texture2D(hdLeaves,q.xz).rgb*n.y+texture2D(hdLeaves,q.xy).rgb*n.z;
    outgoingLight*=min(leaf/vec3(.036,.071,.024),vec3(1.9))*vec3(.94,1.04,.9);
  `, { hdLeaves: { value: leafPaint } }, "uniform sampler2D hdLeaves;");
  const soilMat = new T.MeshStandardMaterial({ color: 0x3a2f24, vertexColors: true, roughness: 1, metalness: 0 });
  hk.shader(soilMat, "hd-soil-v1", "vec2 p=hkPos.xz;float near=1.-smoothstep(.004,.03,max(fwidth(p.x),fwidth(p.y)));outgoingLight*=.8+.3*near*(hkNoise(floor(p*60.))-.5)+.35*near*(hkNoise(floor(p*23.))-.5)+.2;");
  // A body of revolution pressed out of true; verts deep inside a neighbour are dropped.
  function domes(name, list, extra = []) {
    const pos = [], col = [], idx = [], P = [], r = plants.near("domes-" + name);
    const inner = (c, x, y, z) => { const dx = x - c.x, dz = z - c.z, u = (dx * c.ca + dz * c.sa) / (c.R * c.e), v = (dz * c.ca - dx * c.sa) * c.e / c.R, w = (y - c.y) / c.H; return Math.sqrt(u * u + v * v + w * w); };
    for (const c of list) {
      const near = list.filter(o => o !== c && Math.hypot(o.x - c.x, o.z - c.z) < (o.R + c.R) * 1.25), base = pos.length / 3, deep = [], SEG = c.R < .5 ? 11 : 15, RING = c.R < .5 ? 5 : 6;
      const point = (a, e) => { // e: 0 at the crown, 1 at the foot
        const th = e * 1.86, sn = Math.pow(Math.sin(Math.min(th, 1.5708)), .86) * (th > 1.5708 ? 1 - .3 * (th - 1.5708) / .29 * .5 : 1), lump = 1 + .13 * (noise3(Math.cos(a) * sn * 1.7 + c.x, Math.cos(th) * 1.7, Math.sin(a) * sn * 1.7 + c.z, 6) - .5) * 2, u = Math.cos(a) * sn * c.R * c.e * lump, v = Math.sin(a) * sn * c.R / c.e * lump;
        return [c.x + u * c.ca - v * c.sa, c.y + Math.cos(th) * c.H * lump, c.z + u * c.sa + v * c.ca];
      };
      c.point = point;
      c.shade = (x, y, z) => { let gap = 9; for (const o of near) gap = Math.min(gap, inner(o, x, y, z) - 1); return { gap, k: (.2 + .84 * smoothstep(-.12, .62, (y - c.y) / c.H)) * (.4 + .6 * smoothstep(-.02, .26, gap)) * c.tone }; };
      for (let i = 0; i <= RING; i++) for (let j = 0; j < SEG; j++) { const [x, y, z] = point(j / SEG * 6.2832, i / RING), q = c.shade(x, y, z); pos.push(x, y, z); col.push(q.k * c.warm, q.k, q.k * .97); deep.push(q.gap < -.12); }
      for (let i = 0; i < RING; i++) for (let j = 0; j < SEG; j++) { const a = i * SEG + j, b = i * SEG + (j + 1) % SEG, d = a + SEG, e = b + SEG; if (i && !(deep[a] && deep[b] && deep[e])) idx.push(base + a, base + b, base + e); if (!(deep[a] && deep[e] && deep[d])) idx.push(base + a, base + e, base + d); }
      // Small leaves stand off the surface and break the outline.
      const count = Math.round(2 * Math.PI * c.R * c.H * 19);
      for (let k = 0; k < count; k++) {
        const a = r() * 6.2832, e = Math.acos(1 - r() * 1.05) / 1.86, q = point(a, e), t = c.shade(...q); if (t.gap < .02) continue;
        const n1 = V((q[0] - c.x) / c.R, (q[1] - c.y) / c.H, (q[2] - c.z) / c.R).normalize(); plants.clip(V(...q).addScaledVector(n1, .006), n1, (.19 + r() * .1), t.k * .98, r, c.warm + .1);
      }
    }
    // Clipped bands follow the inside of a lip.
    for (const g of extra) { const b = pos.length / 3; pos.push(...g.pos); col.push(...g.col); idx.push(...g.idx.map(i => i + b)); }
    if (!pos.length) return;
    const g = new T.BufferGeometry(); g.setAttribute("position", new T.Float32BufferAttribute(pos, 3)); g.setAttribute("color", new T.Float32BufferAttribute(col, 3)); g.setIndex(idx); g.computeVertexNormals(); add(g, domeMat, "domes_" + name);
  }
  function bed(name, poly, { bays = [], open = [], plain = () => false, soil = 0.36, flush = false, band = () => 0, lipless = false, height = null, size = 1, sow = 1 }) {
    const r = plants.near("bed-" + name), rim = flush ? { tops: poly.map(() => .1) } : lip(poly, bays), n = poly.length;
    if (!flush) add(rim.geometry, lipMat, "lip_" + name);
    const xs = poly.map(p => p[0]), zs = poly.map(p => p[1]), x0 = Math.min(...xs), x1 = Math.max(...xs), z0 = Math.min(...zs), z1 = Math.max(...zs), inset = flush ? .02 : .52;
    const rimTop = (x, z) => { let s = 0, w = 0; for (let i = 0; i < n; i += 2) { const q = 1 / Math.pow(.15 + (poly[i][0] - x) ** 2 + (poly[i][1] - z) ** 2, 1.6); s += q * rim.tops[i]; w += q; } return s / w; };
    const level = (x, z) => G + (height ? height(x, z) : Math.max(soil, rimTop(x, z) - .16));
    const isOpen = (x, z) => open.some(([a, b, q]) => Math.hypot(x - a, z - b) < q);
    const list = [];
    if (!flush) for (const [from, to, tries] of [[.78, 1.12, 420], [.52, .74, 900], [.32, .46, 600]]) for (let k = 0; k < tries; k++) {
      const x = mix(x0, x1, r()), z = mix(z0, z1, r()), R = mix(from, to, r()) * size; if (!inside(poly, x, z) || isOpen(x, z)) continue;
      const edge = reach(poly, x, z), strip = band(x, z); if (edge < (strip ? 1.02 : .46) + R * .92) continue;
      // Where the lip dips, shrubs keep further back.
      let low = 9; for (let i = 0; i < n; i++) if (Math.hypot(poly[i][0] - x, poly[i][1] - z) < R * 1.2 + .8) low = Math.min(low, rim.tops[i]); if (level(x, z) - G > low - .1 && edge < .6 + R * 1.25) continue;
      if (list.some(c => Math.hypot(c.x - x, c.z - z) < (c.R + R) * (from < .4 ? .6 : .61))) continue;
      const a = r() * 3.14, H = Math.pow(R, .7) * (.66 + r() * .3); list.push({ x, z, y: level(x, z) + H * .02, R, H, ca: Math.cos(a), sa: Math.sin(a), e: Math.max(1, Math.min(1 + r() * .3, (edge - (strip ? .9 : .4)) / R)), tone: .84 + r() * .3, warm: 1 + (r() < .25 ? .16 : .05 * r()) });
    }
    // Clipped edging, where the photographs show it.
    const strips = [];
    if (!flush) { const g = { pos: [], col: [], idx: [] }, prof = [[.56, -.1, .4], [.56, .16, .8], [.62, .27, 1], [.78, .32, 1.04], [.96, .28, .95], [1.04, .12, .6], [1.05, -.1, .3]]; let last = -1;
      for (let i = 0; i <= n; i++) { const k = i % n, [x, z] = poly[k], h = band(x, z); if (!h) { last = -1; continue; } const a = poly[(k + n - 1) % n], b = poly[(k + 1) % n], dx = b[0] - a[0], dz = b[1] - a[1], l = Math.hypot(dx, dz), nx = -dz / l, nz = dx / l; if (reach(poly, x + nx * .85, z + nz * .85) < .7) { last = -1; continue; } const y = G + rim.tops[k] - .12, at = g.pos.length / 3, w = .94 + .12 * noise3(x * 1.5, 0, z * 1.5, 4);
        prof.forEach(([s, yy, t], j) => { const X = x + nx * s, Z = z + nz * s, Y = y + yy * h * w; g.pos.push(X, Y, Z); g.col.push(t * .95, t * .95, t * .9); if (j > 0 && j < 5) if (j > 1) for (let m = 0; m < 6; m++) { const nn = V(-nx * (3 - j) * .4, .8, -nz * (3 - j) * .4).normalize(); plants.clip(V(X + nx * .05 + (r() - .5) * .16, Y + (r() - .5) * .05, Z + nz * .05 + (r() - .5) * .16), nn, .13 + r() * .06, t * .92, r, 1); } });
        if (last >= 0) for (let j = 0; j < 6; j++) { const p0 = last + j, q0 = at + j; g.idx.push(p0, p0 + 1, q0, p0 + 1, q0 + 1, q0); } last = at; }
      if (g.pos.length) strips.push(g); }
    domes(name, list, strips);
    const near = (x, z) => { let d = 9; for (const c of list) d = Math.min(d, Math.hypot(c.x - x, c.z - z) - c.R); return d; };
    // Soil, darkest beside the shrubs.
    const st = flush ? .26 : .36, nx = Math.ceil((x1 - x0) / st), nz = Math.ceil((z1 - z0) / st), id = new Map(), pos = [], col = [], idx = [], gaps = [];
    const hug = (x, z) => { let best = 1e9, q = null; for (let i = 0, j = n - 1; i < n; j = i++) { const [a, b] = poly[i], ex = poly[j][0] - a, ez = poly[j][1] - b, t = clamp(((x - a) * ex + (z - b) * ez) / (ex * ex + ez * ez)), d = Math.hypot(x - a - ex * t, z - b - ez * t); if (d < best) { best = d; q = [a + ex * t, b + ez * t]; } } return q; };
    const vert = (i, j) => { const k = i * 4096 + j; if (!id.has(k)) { let x = x0 + i * st, z = z0 + j * st; if (flush && (!inside(poly, x, z) || reach(poly, x, z) < st * .5)) [x, z] = hug(x, z); const e = reach(poly, x, z), s = .26 + .5 * clamp((near(x, z) - .05) / .6), g = flush ? .5 : .35; id.set(k, pos.length / 3); pos.push(x, level(x, z) - (flush ? 0 : .3 * (1 - smoothstep(inset, inset + .2, e))) + .05 * (noise3(x * 2, 0, z * 2, 3) - .5) * (flush ? .3 : 1), z); col.push(s, s * (1 + g), s); } return id.get(k); };
    for (let i = 0; i < nx; i++) for (let j = 0; j < nz; j++) { const x = x0 + (i + .5) * st, z = z0 + (j + .5) * st; const e = reach(poly, x, z); if (inside(poly, x, z) ? e < (flush ? 0 : inset - .06) : !flush || e > st * .6) continue; const a = vert(i, j), b = vert(i + 1, j), c = vert(i + 1, j + 1), d = vert(i, j + 1); idx.push(a, d, b, b, d, c); if (inside(poly, x, z)) gaps.push([x, z]); }
    const g = new T.BufferGeometry(); g.setAttribute("position", new T.Float32BufferAttribute(pos, 3)); g.setAttribute("color", new T.Float32BufferAttribute(col, 3)); g.setIndex(idx); g.computeVertexNormals(); add(g, soilMat, "soil_" + name, false);
    for (const [gx, gz] of gaps) {
      const x = gx + (r() - .5) * st, z = gz + (r() - .5) * st, e = reach(poly, x, z), d = near(x, z), y = level(x, z) - .04 + (d < 0 ? .16 : 0), v = r();
      if (e < (flush ? .14 : .74) || d < (flush ? -.02 : -.16) || band(x, z) && e < 1.1) continue;
      if (plain(x, z)) { if (v < .5) plants.clump(x, y, z, "grass", .3 + r() * .2, { count: 2, seed: name, tint: [.5, .62, .56] }); continue; }
      if (v < .62 * sow) plants.clump(x, y, z, "grass", (flush ? .3 : .42) * (.8 + r() * .6), { count: 2, seed: name, tint: r() < .3 ? [.95, .95, .8] : [.72, .78, .7] });
      else if (v < (flush ? .632 : .7) * sow) plants.clump(x, y, z, "white", (flush ? .4 : .62) + r() * .42, { count: 2, seed: name, tint: [.9, .9, .88] });
      else if (v < (flush ? .637 : .73) * sow) plants.clump(x, y, z, "blue", .42 + r() * .2, { count: 1, seed: name });
    }
    return (x, z) => ({ floor: level(x, z), gap: near(x, z), y: Math.max(level(x, z), ...list.filter(c => Math.hypot(c.x - x, c.z - z) < c.R * .8).map(c => c.y + c.H * .8)) });
  }
  const A = curve(PLAN.A), B = curve(PLAN.B), C = curve(PLAN.C);
  const topA = bed("west", A, { bays: [[14.0, 51.2, 3.1]], open: [[17.4, 54.6, 1.4]], band: (x, z) => z > 53 ? 1 : 0 });
  const topB = bed("north", B, { bays: [[-16.8, 51.2, 2.9], [-23.6, 42.6, 3.7]], open: [[-14.8, 46, 1.5], [-27.8, 36.4, .9]], plain: (x, z) => x < -21 && z < 49, band: (x, z) => x < -24.5 && z > 29 && z < 50 && (x < -26.6 || z < 33) || z > 53.4 ? 1.15 : 0 });
  const topC = bed("south", C, { bays: [[-18.6, 35.2, 2.6]], open: [[-18.4, 30, 1.7], [-12.9, 32.2, .8]], band: (x, z) => z < 29.6 && x > -14 ? .8 : 0 });
  const topE = bed("golden", curve(PLAN.E), { flush: true, soil: .1 }), topE2 = bed("golden2", curve(PLAN.E2), { flush: true, soil: .1 });
  // Flush beds have a thin stone edge.
  const edgeMat = lipMatPlain();
  for (const key of ["E", "E2"]) { const p = curve(PLAN[key]); add(ribbon(p, [[-.03, 0], [-.03, .13], [.03, .13], [.03, 0]], true, () => G), edgeMat, "edge_" + key, false); }

  // A profile [[offset, height]] swept along a line of [x, z]; positive offsets lie to its left.
  function ribbon(line, profile, closed, ground = () => 0) {
    const n = line.length, m = profile.length, pos = [], idx = [], uv = []; let run = 0;
    for (let i = 0; i < (closed ? n + 1 : n); i++) {
      const k = i % n, a = line[closed ? (k + n - 1) % n : Math.max(0, k - 1)], b = line[closed ? (k + 1) % n : Math.min(n - 1, k + 1)], dx = b[0] - a[0], dz = b[1] - a[1], l = Math.hypot(dx, dz) || 1;
      if (i) run += Math.hypot(line[k][0] - line[(i - 1) % n][0], line[k][1] - line[(i - 1) % n][1]);
      profile.forEach(([s, y], j) => { pos.push(line[k][0] - dz / l * s, ground() + y, line[k][1] + dx / l * s); uv.push(run, j); });
      if (i) for (let j = 0; j < m - 1; j++) { const p = (i - 1) * m + j, q = p + m; idx.push(p, p + 1, q, p + 1, q + 1, q); }
    }
    const g = new T.BufferGeometry(); g.setAttribute("position", new T.Float32BufferAttribute(pos, 3)); g.setAttribute("uv", new T.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals(); return g;
  }

  plants.plant("beds");

  // ---- Trees, each with its own seed, height and habit; positions measured from the photographs.
  const y = (at, x, z) => at(x, z).y - .12;
  plants.hoopPine(-14.9, y(topB, -14.9, 46.4), 46.4, 18.4, { seed: 1 });
  plants.norfolk(-9.6, y(topB, -9.6, 52.4), 52.4, 12, { age: .25, spread: 1.9, seed: 1, bare: .13 });
  plants.norfolk(-23.0, y(topB, -23, 50.4), 50.4, 20, { age: .75, spread: 2.5, seed: 2, bare: .2, lean: .05 });
  plants.norfolk(-27.4, y(topB, -27.4, 38), 38, 22, { age: 1, spread: 3.7, seed: 3, bare: .16 });
  plants.norfolk(-21.4, y(topB, -21.4, 52.2), 52.2, 9, { age: .5, spread: 1.7, seed: 4 });
  plants.norfolk(-27.7, y(topB, -27.7, 46.6), 46.6, 10.5, { age: .45, spread: 2.4, seed: 5 });
  plants.norfolk(-25.0, y(topB, -25, 33.4), 33.4, 9, { age: 0, spread: 2.0, seed: 6, bare: .1 });
  plants.plant("pines");
  for (const [x, z, h, s] of [[-11.8, 31.7, 5], [-13.0, 34, 6.3], [-14.9, 30.8, 6.1], [-17.3, 30.3, 5.6], [-19.4, 30, 5.9]]) plants.broadleaf(x, y(topC, x, z), z, h, { kind: "airy", spread: h * (.42 + .05 * (s ?? 1)), base: .28, seed: x * 7 | 0, stems: x === -13 ? 3 : 1 });
  for (const [x, z, h] of [[-13.2, 54.4, 5], [-16.4, 54.2, 5.4], [-19.4, 53, 4.8]]) plants.broadleaf(x, y(topB, x, z), z, h, { kind: "airy", spread: h * .5, base: .36, seed: x * 5 | 0 });
  plants.broadleaf(-6, y(topB, -6, 53.8), 53.8, 4.8, { kind: "bare", spread: 2.6, base: .3, seed: 9 });
  plants.broadleaf(-28.2, y(topB, -28.2, 32.2), 32.2, 5.6, { kind: "big", spread: 4.3, base: .16, seed: 1 });
  plants.broadleaf(-28.4, y(topB, -28.4, 35.6), 35.6, 5.4, { kind: "big", spread: 3.9, base: .3, seed: 2 });
  plants.broadleaf(-29.1, y(topB, -29.1, 40.8), 40.8, 5, { kind: "feather", spread: 4.4, base: .34, seed: 1, stems: 2 });
  plants.broadleaf(-27.9, y(topB, -27.9, 44.4), 44.4, 4.6, { kind: "feather", spread: 3.6, base: .2, seed: 2 });
  plants.broadleaf(-23.0, y(topB, -23, 36.4), 36.4, 7, { kind: "feather", spread: 4.8, base: .36, seed: 3 });
  plants.broadleaf(-26.2, y(topB, -26.2, 49), 49, 5.2, { kind: "airy", spread: 3.2, base: .25, seed: 31 });
  // North-west corner: slender, many-stemmed, with light between the leaves.
  for (const [x, z, h, w, n] of [[19.2, 52.8, 7, 2.4, 3], [18.6, 50.6, 5, 1.9, 3], [15.4, 56.1, 6.3, 2.1, 3], [13.1, 56.2, 5.6, 1.9, 2], [10.8, 55.4, 5.8, 2.1, 3], [8.9, 53.4, 4.2, 2, 4], [19.4, 54.6, 4.6, 1.7, 3]]) plants.broadleaf(x, y(topA, x, z), z, h, { kind: "slim", spread: w, base: .1, seed: x * 13 | 0, stems: n });
  // The middle storey ties the tall trees together.
  for (const [x, z, h, w, kind, n] of [[-12.2, 48.4, 3.4, 2.4, "airy", 2], [-18.6, 48.6, 4.4, 3, "airy", 3], [-8.0, 49.8, 2.6, 2, "airy", 2], [-24.8, 50.2, 4.2, 3, "airy", 2], [-22.4, 47.6, 3.8, 3, "feather", 2], [-27.2, 47.8, 3.6, 2.4, "slim", 3], [-24.4, 31.4, 4.4, 3.2, "airy", 2], [-22.8, 34, 3.6, 2.4, "airy", 2], [-29.4, 38.2, 3.2, 2.4, "airy", 3]]) plants.broadleaf(x, y(topB, x, z), z, h, { kind, spread: w, base: .2, seed: x * 17 | 0, stems: n });
  plants.bottleTree(17.0, y(topA, 17, 55.2), 55.2, 5.9, { seed: 1 });
  plants.plant("trees");
  // Shrubs and ferns under the trees, and the bush beside the north door.
  for (const [x, z, h, w] of [[-28.4, 31.4, 1, 1.4], [-26.4, 30.7, 1.1, 1.6], [-26.0, 35.8, 1.2, 1.8], [-29.2, 34.4, 1.1, 1.6], [-29.4, 37.4, 1, 1.6], [-29.2, 40, 1.2, 1.8], [-29, 42.6, 1.4, 2], [-27.4, 42.8, 1.2, 1.6], [-26.8, 46.4, 1.2, 1.7], [-26.4, 48.4, 1, 1.5], [-20.6, 47.4, .8, 1.4], [-13.4, 46.6, .8, 1.5], [-15.8, 45, .7, 1.3]]) plants.broadleaf(x, y(topB, x, z), z, h, { kind: "shrub", spread: w, base: .02, seed: x * 11 | 0, stems: 2 });
  for (const [x, z] of [[-18.9, 29.5], [-20.2, 30.4], [-17.6, 31.2], [-19.3, 31]]) plants.clump(x, y(topC, x, z) + .1, z, "hydrangea", .7, { count: 4, tint: [.92, .95, .92] });
  for (const [x, z] of [[-29.6, 33.0], [-27, 30], [-25.3, 31.8], [-23.6, 33.2], [-28.6, 45]]) plants.fern(x, y(topB, x, z) + .1, z, .85, { seed: 2 });
  // Under the timber trees: orange daisies, silver leaves, a few foxgloves (038).
  for (const [x, z, name, size, n, tint] of [[8.3, 35.2, "orange", .5, 5], [9.6, 36.9, "orange", .46, 5], [14.6, 36.8, "orange", .46, 4], [20.6, 33.8, "orange", .46, 4], [8, 36.4, "grass", .5, 5, [1.5, 1.7, 1.9]], [10.6, 36.2, "olive", .44, 6, [1.5, 1.75, 2]], [12.4, 38.6, "olive", .42, 6, [1.5, 1.75, 2]], [19.6, 35.4, "olive", .42, 5, [1.5, 1.75, 2]], [11, 39, "foxglove", .7, 2], [14.9, 38.2, "foxglove", .62, 2], [12.2, 36.9, "white", .42, 3], [15.2, 37.6, "white", .42, 3]])
    for (let k = 0; k < n; k++) { const a = k * 2.4 + x, d = .34 * k ** .5; plants.clump(x + Math.cos(a) * d, .08, z + Math.sin(a) * d, name, size * (.85 + .1 * (k % 4)), { count: 2, seed: k, tint: tint ?? [1, 1, 1] }); }
  plants.plant("shrubs");

  // ---- The way in from the garden (038, 043): seven thin stone blades run out of the paving at one
  // point and open like a fan to hold a raised bed; beside it steps climb over the bank.
  {
    const pale = lipMatPlain(), N = 8, C0 = [-7.7, 26.6], lift = .125, parts = [], shadow = [];
    // Blade i leaves the common point and ends on the bed: outer blades low and long, inner ones high.
    const ends = i => { const q = i / N; return [mix(-3.5, -4.9, q), mix(29.05, 26.15, q)]; }, bow = i => { const q = i / N; return [mix(-5.4, -6.2, q), mix(28.5, 26.35, q)]; };
    const line = i => Array.from({ length: 19 }, (_, k) => { const t = k / 18, a = (1 - t) ** 2, b = 2 * t * (1 - t), c = t * t, e = ends(i), m = bow(i); return [a * C0[0] + b * m[0] + c * e[0], .035 + lift * (i + 1) * Math.pow(t, .75), a * C0[1] + b * m[1] + c * e[1]]; });
    const strip = (P, Q, list, tone) => { const pos = [], idx = [], uv = [], col = []; P.forEach((p, k) => { const q = Q[k]; pos.push(...p, ...q); if (tone) col.push(tone[0], tone[0], tone[0], tone[1], tone[1], tone[1]); uv.push(p[0] / 2.4, p[2] / 2.4, q[0] / 2.4, q[1] / 2.4 + q[2] / 2.4); if (k) { const a = k * 2 - 2; idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); } }); const g = new T.BufferGeometry(); g.setAttribute("position", new T.Float32BufferAttribute(pos, 3)); g.setAttribute("uv", new T.Float32BufferAttribute(uv, 2)); if (tone) g.setAttribute("color", new T.Float32BufferAttribute(col, 3)); g.setIndex(idx); g.computeVertexNormals(); list.push(g); };
    for (let i = 0; i < N; i++) {
      const a = line(i), next = i < N - 1 ? line(i + 1).map((p, k) => [p[0], a[k][1], p[2]]) : a.map(p => [p[0] + .1, p[1], p[2] - .5]);
      const lip0 = a.map(p => [p[0], p[1] - Math.min(.05, (p[1] - .03) * .5), p[2]]), foot = a.map((p, k) => [p[0] + .02, Math.max(.03, p[1] - lift * Math.pow(k / 18, .75) - .01), p[2] - .035]);
      const mid = a.map((p, k) => { const q = next[k], l = Math.hypot(q[0] - p[0], q[2] - p[2]) || 1, w = Math.min(.45, .1 / l); return [mix(p[0], q[0], w), p[1], mix(p[2], q[2], w)]; }); strip(a, mid, parts); strip(mid.map(p => [p[0], p[1] - .004, p[2]]), next.map(p => [p[0], p[1] - .004, p[2]]), i < N - 1 ? shadow : parts, i < N - 1 ? [.86, .3] : null); strip(lip0, a, parts); strip(foot, lip0.map(p => [p[0] + .02, p[1], p[2] - .035]), shadow, [.42, .5]);
    }
    const doubled = pale.clone(); doubled.side = T.DoubleSide; doubled.onBeforeCompile = pale.onBeforeCompile; doubled.customProgramCacheKey = pale.customProgramCacheKey;
    add(merge(parts), doubled, "blades"); add(merge(shadow), new T.MeshStandardMaterial({ color: 0xc9c5bc, roughness: .9, vertexColors: true, side: T.DoubleSide }), "blade_shadow");
    // The bank behind the blades slopes down to a low kerb towards the garden.
    const bank = curve([[-4.9, 26.1], [-3.9, 27.9], [-3.4, 28.95], [-2.2, 29.2], [-.9, 28.9], [-.05, 28.2], [-.05, 26.8], [-.05, 25.5], [-2.4, 25.35], [-4.7, 25.4]]);
    const rise6 = z => clamp((28.75 - z) / .34 / 6) * .9, h = (x, z) => .12 + .72 * smoothstep(29.1, 26.6, z);
    const topF = bed("bank", bank, { flush: true, height: h, sow: 1.25 });
    const box = (x, yy, z, w, hh, d) => new T.BoxGeometry(w, hh, d).translate(x, yy, z), stoneParts = [box(-3.36, G + .44, 25.33, 6.9, .88, .14)];
    add(ribbon(bank.filter(([x, z]) => z > 28 || x > -.2 && z > 26), [[-.06, 0], [-.06, .16], [.05, .16], [.05, 0]], false, () => G), edgeMat, "bank_edge");
    // Three broad steps rise beside the bank to a low terrace that fills the space between the bank and the
    // fern planter and ends level with its rim; three more lead off it at the west end. In reality the
    // flight goes on up to the building (038, 043); the floor of this model is level.
    const X0 = .1, W = 2.2, X1 = X0 + W, RISE = .14, TOP = RISE * 3, Z1 = 28.72, Z0 = 22.74, ZW = 25.7, GO = .38, treads = [], nose = [];
    const granite = new T.MeshStandardMaterial({ color: 0x9d9991, roughness: .82 });
    hk.shader(granite, "hd-step-v1", `
      vec3 nn=abs(normalize(cross(dFdx(hkPos),dFdy(hkPos))));vec2 p=nn.y>.7?hkPos.xz:nn.x>nn.z?hkPos.zy:hkPos.xy;
      float fw=max(fwidth(p.x),fwidth(p.y)),near=1.-smoothstep(.003,.02,fw),rowz=floor(hkPos.z/.45),top=step(${(G + TOP - .01).toFixed(3)},hkPos.y),q=nn.y>.7?(top>.5?hkPos.x+.37*mod(rowz,2.):hkPos.x>2.3?hkPos.z:hkPos.x):p.x,j=.6-abs(fract(q/1.2)-.5)*1.2;
      float joint=1.-smoothstep(.002,.005+fw,j);if(nn.y>.7&&top>.5)joint=max(joint,1.-smoothstep(.002,.005+fw,.225-abs(fract(hkPos.z/.45)-.5)*.45));
      float l=dot(outgoingLight,vec3(.2126,.7152,.0722));outgoingLight=mix(outgoingLight,l*vec3(1.02,1.,.96),.7);
      outgoingLight*=(.9+.16*hkNoise(p*1.7)+.06*hkNoise(p*6.))*(1.+near*.22*(hkNoise(floor(p*210.))-.5))*(1.-.4*joint)*(nn.y>.7?1.:.8);`);
    for (let i = 0; i < 2; i++) {
      const hh = RISE * (i + 1); treads.push(box(X0 + W / 2, G + hh / 2, Z1 - GO * (i + .5), W, hh, GO), box(X1 + GO * (2 - i - .5), G + hh / 2, (ZW + Z0) / 2, GO, hh, ZW - Z0));
    }
    const zt = Z1 - GO * 2, xe = -6.78;
    treads.push(box(X0 + W / 2, G + TOP / 2, (zt + Z0) / 2, W, TOP, zt - Z0), box((X0 + xe) / 2, G + TOP / 2, (25.3 + Z0) / 2, X0 - xe, TOP, 25.3 - Z0)); add(merge(treads), granite, "steps");
    for (let i = 0; i < 3; i++) { nose.push(box(X0 + W / 2, G + RISE * (i + 1) + .002, Z1 - GO * i - .05, W - .06, .004, .03)); nose.push(box(X1 + GO * (2 - i) - .05, G + RISE * (i + 1) + .002, (ZW + Z0) / 2, .03, .004, ZW - Z0 - .06)); }
    add(merge(nose), seamMat, "nosing", false);
    // The wall of the bank runs up beside the flight; a low cheek closes the other side.
    const cheek = (x, d, line) => { const sh = new T.Shape(line.map(q => new T.Vector2(...q))); stoneParts.push(new T.ExtrudeGeometry(sh, { depth: d, bevelEnabled: false }).rotateY(Math.PI / 2).translate(x, G, 0)); };
    cheek(X0 - .17, .17, [[-28.95, 0], [-28.95, .2], [-26.5, .92], [-25.27, .92], [-25.27, 0]]);
    cheek(X1, .17, [[-28.95, 0], [-28.95, .2], [-27.8, .62], [-ZW, .62], [-ZW, 0]]);
    stoneParts.push(box((X0 + xe) / 2, G + .895, 25.26, X0 - xe, .05, .3));
    add(merge(stoneParts.map(g => g.index ? g.toNonIndexed() : g)), pale, "cheeks");
    // West of the steps a small tongue of planting and a low rounded block.
    const tongue = curve([[2.5, 28.9], [2.9, 29.3], [3.4, 28.9], [3.5, 27.6], [3.3, 26.4], [2.6, 26.4]]), topG = bed("tongue", tongue, { flush: true, height: (x, z) => .1 + .3 * smoothstep(29.2, 27, z) });
    for (const [x, z, hh, w] of [[-2.7, 26.5, 1.5, 2.2], [-1.2, 26.2, 1.6, 2], [-3.9, 26.2, 1.1, 1.5], [-.8, 27.4, 1, 1.2], [3, 26.9, 1, 1.1]]) plants.broadleaf(x, G + (x > 2 ? .34 : h(x, z)), z, hh, { kind: "shrub", spread: w, base: .02, seed: x * 9 | 0, stems: 2 });
    for (const [x, z, n] of [[-3.6, 27.5, 2], [-2.4, 28.1, 3], [-1.3, 28.1, 2], [3.05, 28.2, 2]]) for (let k = 0; k < n; k++) { const a = k * 2.4, X = x + Math.cos(a) * .32 * k ** .5, Z = z + Math.sin(a) * .32 * k ** .5; plants.clump(X, (x < 0 ? topF : topG)(X, Z).y - .05, Z, "foxglove", .72 + .12 * (k % 3), { count: 2, seed: k, tint: [[.86, .62, .74], [.8, .66, .86], [.95, .86, .62]][k % 3] }); }
    plants.plant("bank");
  }

  // ---- Ned Kahn's Breathing Tree: thirty bent tubes tied by hoops, and a crown of straight
  // blades hung on the top hoop, over a black pool with a ring of stepping slabs.
  {
    const cx = 0, cz = 41, tubes = [], blades = [], TAU = Math.PI * 2, steel = reflections.steel(new T.MeshStandardMaterial({ color: 0x9a968d, roughness: 0.3, metalness: 1, vertexColors: true }), { tint: [.84, .81, .76], blur: .3, wave: 0, grain: 0, key: "tree-v2", body: `
      // Polished pipe. Each vertex colour holds the direction of the pipe, its length the radius, so the shading
      // depends only on the place across it, u: dark flanks, a warm body, one line of sun, one of sky. Every line
      // is widened by the share of the pipe that a pixel covers, fw, so nothing twinkles or beads at a distance.
      vec3 av=vColor.rgb*2.-1.,ax=normalize(av),acr=normalize(cross(ax,ray)+vec3(1e-4,0.,0.));
      float u=dot(mn,acr),fw=min(max(length(cross(dFdx(hkPos),ray)),length(cross(dFdy(hkPos),ray)))/(.05*length(av)),2.);u*=1.-smoothstep(.45,1.,fw);
      vec3 h1=normalize(vec3(.62,.6,.35))-ray,h2=normalize(vec3(-.75,.35,.3))-ray;
      h1=normalize(h1-ax*dot(h1,ax));h2=normalize(h2-ax*dot(h2,ax));
      float u1=clamp(dot(h1,acr),-.72,.72),u2=clamp(dot(h2,acr),-.72,.72),w1=sqrt(.0121+fw*fw*.3),w2=sqrt(.0081+fw*fw*.3);
      float l1=.11/w1*exp(-(u-u1)*(u-u1)/(w1*w1)),l2=.09/w2*exp(-(u-u2)*(u-u2)/(w2*w2));
      float face=mix(1.-u*u,.55,smoothstep(.4,1.1,fw)),front=dot(normalize(hkPos.xz-vec2(0.,41.)+1e-4),-normalize(ray.xz+1e-4))*.5+.5;
      front=mix(front,1.,smoothstep(4.2,5.6,hkPos.y));
      float env=dot(mir,vec3(.3,.5,.2));
      mir=vec3(1.,.955,.87)*(.03+face*face*(.09+.27*env));
      mir+=(vec3(1.55,1.47,1.3)*l1+vec3(.55,.57,.6)*l2)*mix(.4,1.,front);
      mir*=mix(.62,1.,front);
      mir+=vec3(.1,.075,.045)*face*(1.-smoothstep(.4,2.6,hkPos.y));` });
    // Writes the direction of the pipe at each vertex into its colour, scaled by the radius.
    const along = (g, axis, R) => { const at = g.attributes.position, c = []; for (let i = 0; i < at.count; i++) { const d = axis(i, at); const k = R * 10; c.push(d.x * k + .5, d.y * k + .5, d.z * k + .5); } g.setAttribute("color", new T.Float32BufferAttribute(c, 3)); return g; };
    const radius = h => { const P = [[0, 1.77], [.8, 1.5], [1.6, 1.26], [2.4, 1.08], [3.2, 1.0], [3.9, 1.05], [4.5, 1.28], [5.05, 1.75], [5.5, 2.4], [5.9, 3.12], [6.15, 3.6]]; let i = 0; while (i < P.length - 2 && P[i + 1][0] < h) i++; const [a, b] = [P[i], P[i + 1]]; return mix(a[1], b[1], clamp((h - a[0]) / (b[0] - a[0]))); };
    const y0 = .36;
    for (let k = 0; k < 30; k++) {
      const a = k / 30 * TAU, end = k % 3 ? 5.55 : 6.15, pts = Array.from({ length: 9 }, (_, i) => { const h = end * i / 8; return V(cx + Math.cos(a) * radius(h), y0 + h, cz + Math.sin(a) * radius(h)); });
      { const g = new T.TubeGeometry(new T.CatmullRomCurve3(pts), 14, .046, 7, false); tubes.push(along(g, i => g.tangents[Math.floor(i / 8)], .046)); }
    }
    for (const h of [2.05, 2.2, 2.75, 2.92, 3.35, 3.7, 3.88, 4.35, 5.1, 5.95]) tubes.push(along(new T.TorusGeometry(radius(h) - (h < 5 ? .04 : 0), h > 5.5 ? .036 : .026, 5, h > 5 ? 44 : 30).rotateX(Math.PI / 2), (i, q) => V(-q.getZ(i), 0, q.getX(i)).normalize(), .03).translate(cx, y0 + h, cz));
    // Blades swing on the hoop: some hang low, some stand high, no two of one length.
    const r = hk.rng(311);
    for (let k = 0; k < 112; k++) {
      const a = (k + (r() - .5) * .7) / 112 * TAU, tilt = .62 + (r() - .5) * .24, L = .82 + r() * .34, out = V(Math.cos(a), 0, Math.sin(a)), d = V(out.x * Math.cos(tilt), Math.sin(tilt), out.z * Math.cos(tilt)), side = V(-out.z, 0, out.x).addScaledVector(d, (r() - .5) * .16).normalize(), hub = V(cx + out.x * 3.12, y0 + 5.97 + (r() - .5) * .08, cz + out.z * 3.12);
      const pos = [], p = (t, w) => { const q = hub.clone().addScaledVector(d, t).addScaledVector(side, w); pos.push(q.x, q.y, q.z); }, idx = [];
      for (const [t, w] of [[1.28 * L, .02], [1.46 * L, .044], [1.62 * L, .037], [1.86 * L, .004]]) { p(t, -w); p(t, w); }
      for (let i = 0; i < 3; i++) { const q = i * 2; idx.push(q, q + 2, q + 1, q + 1, q + 2, q + 3); }
      const g = new T.BufferGeometry(); g.setAttribute("position", new T.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals(); blades.push(along(g, () => d, .045));
      tubes.push(along(new T.CylinderGeometry(.019, .027, 2.5 * L, 4, 1, true), () => d, .023).applyQuaternion(new T.Quaternion().setFromUnitVectors(V(0, 1, 0), d)).translate(...hub.clone().addScaledVector(d, .08 * L).toArray()));
    }
    add(merge(tubes), steel, "breathing_tree"); const blade = steel.clone(); blade.side = T.DoubleSide; blade.onBeforeCompile = steel.onBeforeCompile; blade.customProgramCacheKey = steel.customProgramCacheKey; add(merge(blades), blade, "breathing_blades");
    const pool = reflections.steel(new T.MeshStandardMaterial({ color: 0x0b0d0e, roughness: 0.2, metalness: 0.2 }), { tint: [.15, .147, .14], blur: .06, wave: .04, key: "pool", body: `
      // Shallow moving water over black stone: crossing ripples, livelier under the falling drops.
      vec2 wq=hkPos.xz-vec2(0.,41.);float wr=length(wq),wf=max(fwidth(wq.x),fwidth(wq.y));
      vec2 wa=vec2(hdValue(wq*3.1),hdValue(wq*3.1+17.))*2.2;
      float w1=sin(wq.x*27.+wa.x*9.+sin(wq.y*13.))*sin(wq.y*31.+wa.y*9.)+.2*sin(wr*47.+wa.x*11.);
      float near=1.-smoothstep(.012,.06,wf);
      mir=mir*(1.+near*.26*w1*(.45+.55*smoothstep(1.4,.2,abs(wr-3.9))));` });
    const stone = new T.MeshStandardMaterial({ color: 0x3b3936, roughness: 0.62, metalness: 0 });
    hk.shader(stone, "hd-basalt-v1", `
      vec2 p=vec2(atan(hkPos.x,hkPos.z-41.)*5.,hkPos.y+length(hkPos.xz-vec2(0.,41.)));float fw=max(fwidth(p.x),fwidth(p.y)),near=1.-smoothstep(.003,.016,fw);
      float l=dot(outgoingLight,vec3(.2126,.7152,.0722));outgoingLight=mix(outgoingLight,l*vec3(1.03,1.,.95),.85);
      outgoingLight*=.94+.12*sin(p.x*1.7+sin(p.x*4.1))*.5+near*(hkNoise(floor(p*170.))-.5)*.35;`);
    add(new T.LatheGeometry([[5.02, 0], [5.06, .04], [5.06, .34], [5.0, .38], [4.92, .37], [4.9, .33]].map(q => new T.Vector2(...q)), 72).translate(cx, G, cz), stone, "pool_rim");
    add(new T.RingGeometry(3.0, 4.95, 72, 1).rotateX(-Math.PI / 2).translate(cx, G + .345, cz), pool, "pool", false);
    add(new T.CircleGeometry(2.2, 48).rotateX(-Math.PI / 2).translate(cx, G + .3, cz), pool, "pool_inner", false);
    const slabs = [], glow = [], bridge = -Math.PI / 2 - .12;
    for (let k = 0; k < 30; k++) { const a = bridge + (k + .5) / 30 * TAU, w = 2.6 * TAU / 30 - .035; { const b = new T.BoxGeometry(.8, .1, w), q = b.attributes.position; for (let i = 0; i < q.count; i++) q.setZ(i, q.getZ(i) * (2.6 + q.getX(i)) / 2.6); slabs.push(b.rotateY(-a).translate(cx + Math.cos(a) * 2.6, G + .37, cz + Math.sin(a) * 2.6)); } glow.push(new T.BoxGeometry(.02, .025, w * .8).rotateY(-a).translate(cx + Math.cos(a) * 2.19, G + .33, cz + Math.sin(a) * 2.19)); }
    slabs.push(new T.BoxGeometry(1.95, .1, 1.0).rotateY(-bridge).translate(cx + Math.cos(bridge) * 4.0, G + .37, cz + Math.sin(bridge) * 4.0));
    add(merge(slabs), stone, "pool_slabs");
    const warm = new T.MeshBasicMaterial({ color: 0xffd9a0 });
    for (let k = 0; k < 9; k++) { const a = k / 9 * TAU, q = k ? .34 : 0; glow.push(new T.CylinderGeometry(.07, .07, .03, 10).translate(cx + Math.cos(a) * q, G + .33, cz + Math.sin(a) * q)); }
    add(merge(glow), warm, "pool_lights", false);
    // The ring of spray where the drops land; a mesh of its own, so it can be switched off.
    const mist = hk.canvas(512, 128, (c, w, h) => { const q = hk.rng(88); c.clearRect(0, 0, w, h); for (let k = 0; k < 2200; k++) { const x = q() * w, z = Math.pow(q(), 2.2) * h * .92, hump = Math.abs(Math.sin(x / w * 9.42478)) * (.8 + .2 * Math.sin(x)); if (z * hump > h * .9 || hump < .06) continue; c.fillStyle = `rgba(250,251,250,${.25 + .6 * q()})`; c.beginPath(); c.arc(x, h - 2 - z * hump, 1 + 2.6 * q() * (1 - z / h), 0, 6.3); c.fill(); } });
    mist.wrapS = T.RepeatWrapping; const spray = [];
    for (let k = 0; k < 54; k++) { const a = (k + r() * .8) / 54 * TAU, q = 3.95 + .1 * Math.sin(a * 7) + (r() - .5) * .4, hh = .1 + r() * r() * .3; for (const turn of [0, .5]) { const g = new T.PlaneGeometry(.3 + hh * .8, hh); const uvs = g.attributes.uv, off = Math.floor(r() * 3); for (let i = 0; i < 4; i++) uvs.setX(i, (uvs.getX(i) + off) / 3); spray.push(g.rotateY(Math.PI / 2 - a + turn).translate(cx + Math.cos(a) * q, G + .35 + hh / 2, cz + Math.sin(a) * q)); } }
    const foam = hk.canvas(1024, 1024, (c, w) => { const q = hk.rng(91), k = w / 9.2; c.clearRect(0, 0, w, w); c.translate(w / 2, w / 2);
      for (let i = 0; i < 16000; i++) { const a = q() * TAU, lump = Math.pow(.5 + .5 * Math.sin(a * 13 + 2 * Math.sin(a * 5)), 1.6), d = 3.95 + .1 * Math.sin(a * 7) + (q() + q() + q() - 1.5) * .42; if (q() > .12 + .88 * lump) continue; c.fillStyle = `rgba(236,240,240,${.12 + .4 * q()})`; c.beginPath(); c.ellipse(Math.cos(a) * d * k, Math.sin(a) * d * k, .7 + 1.7 * q(), .5 + .9 * q(), a + 1.57, 0, 6.3); c.fill(); } });
    { const g = new T.RingGeometry(3.05, 4.6, 72, 1), at = g.attributes.position, uvs = g.attributes.uv; for (let i = 0; i < at.count; i++) uvs.setXY(i, .5 + at.getX(i) / 9.2, .5 + at.getY(i) / 9.2);
      add(g.rotateX(-Math.PI / 2).translate(cx, G + .35, cz), new T.MeshStandardMaterial({ map: foam, transparent: true, depthWrite: false, roughness: 1 }), "spray_foam", false); }
    add(merge(spray), new T.MeshStandardMaterial({ map: mist, transparent: true, depthWrite: false, side: T.DoubleSide, roughness: 1, opacity: .85 }), "spray", false);
  }

  // ---- Timber trees: flat limbs sawn from laminated boards, curling outwards; short horns grow out
  // of their backs in the same curve. Sawn ends show the darker heartwood.
  {
    const grain = hk.canvas(512, 512, (c, w, h) => { const r = hk.rng(515); for (let i = 0; i < 8; i++) { const v = r(); c.fillStyle = `rgb(${204 + v * 28 | 0},${184 + v * 26 | 0},${158 + v * 24 | 0})`; c.fillRect(0, i * h / 8, w, h / 8 + 1); for (let k = 0; k < 60; k++) { c.fillStyle = `rgba(${r() < .5 ? "128,102,78" : "238,224,202"},${.06 + r() * .12})`; c.fillRect(0, (i + r()) * h / 8, w, 1 + r() * 2); } c.fillStyle = "rgba(104,78,56,.5)"; c.fillRect(0, i * h / 8, w, 2); } });
    grain.wrapS = grain.wrapT = T.RepeatWrapping;
    const wood = new T.MeshStandardMaterial({ map: grain, color: 0xe0d6c8, vertexColors: true, roughness: 0.6, metalness: 0 }), pos = [], col = [], uv = [], idx = [];
    // Sweeps a rectangle with eased corners along a curve lying in the plane of the tree.
    const sweep = (curve3, n, size, across, cap = true) => {
      const base = pos.length / 3, corners = [[-1, -.72], [-.72, -1], [.72, -1], [1, -.72], [1, .72], [.72, 1], [-.72, 1], [-1, .72]];
      for (let i = 0; i <= n; i++) {
        const t = i / n, p = curve3.getPoint(t), d = curve3.getTangent(t), up = V(0, 0, 0).crossVectors(across, d).normalize(), [wide, deep] = size(t);
        corners.forEach(([a, b], k) => { const q = p.clone().addScaledVector(up, a * wide / 2).addScaledVector(across, b * deep / 2); pos.push(q.x, q.y, q.z); const e = k === 3 || k === 4 ? 1.06 : k === 0 || k === 7 ? .5 : .9; col.push(e, e, e * .99); uv.push(t * n * .4, .02 + (b + 1) * .24 + (a + 1) * .1); });
        if (i) for (let k = 0; k < 8; k++) { const a = base + (i - 1) * 8 + k, b = base + (i - 1) * 8 + (k + 1) % 8; idx.push(a, a + 8, b, b, a + 8, b + 8); }
      }
      if (cap) { const c = pos.length / 3, last = base + n * 8; for (let k = 0; k < 8; k++) { pos.push(...pos.slice((last + k) * 3, (last + k) * 3 + 3)); col.push(1.05, .92, .78); uv.push(corners[k][0] * .1, corners[k][1] * .3); } for (let k = 1; k < 7; k++) idx.push(c, c + k + 1, c + k); }
    };
    const tree = (x, z, h, turn, seed) => {
      const r = hk.rng(seed), cu = Math.cos(turn), su = Math.sin(turn), P = (u, v, w = 0, d = w * 2.1) => V(x + (cu * u - su * d) * h, .06 + v * h, z + (su * u + cu * d) * h), across = V(-su, 0, cu), g = .046 * h, tip = .034 * h;
      const arm = (pts, w0, w1, horns, back) => {
        const c = new T.CatmullRomCurve3(pts, false, "centripetal"), wide = t => mix(w0, w1, t); sweep(c, 11, t => [wide(t), wide(t) * .86], across, horns > 0);
        for (let i = 0; i < horns; i++) {
          const t = .2 + .62 * (i + .25 * r()) / Math.max(1, horns - 1), p = c.getPoint(Math.min(.97, t)), tan = c.getTangent(Math.min(.97, t)), u = tan.x * cu + tan.z * su, v = tan.y, l = h * (.12 + .06 * r()), off = (r() - .5) * .5;
          // Starts along the limb, bends away to stand nearly square to it.
          const dir = (f, s) => { const pu = -v * back * s + u * f, pv = u * back * s + v * f; return V(cu * pu - su * off * s, pv, su * pu + cu * off * s); };
          const q1 = p.clone().addScaledVector(dir(.8, .25), l * .4), q2 = q1.clone().addScaledVector(dir(.45, .85), l * .4), q3 = q2.clone().addScaledVector(dir(.1, 1), l * .42);
          sweep(new T.CatmullRomCurve3([p, q1, q2, q3]), 3, s => [tip * mix(1.15, .95, s), tip * .92], across);
        }
      };
      arm([P(.06, 0), P(.04, .16), P(.0, .32), P(-.01, .46)], g * 1.2, g, 0, 1);
      arm([P(-.01, .34), P(.0, .58), P(.12, .8), P(.32, .92), P(.52, .95)], g, tip, 6, 1);
      arm([P(-.0, .42), P(-.06, .64, .03), P(-.18, .84, .05), P(-.24, 1.04, .06)], g * .88, tip, 5, -1);
      arm([P(-.0, .39), P(-.14, .58, -.04), P(-.34, .76, -.08), P(-.46, .98, -.1)], g * .88, tip, 6, -1);
      arm([P(-.0, .36), P(-.18, .5, .05), P(-.45, .64, .1), P(-.63, .86, .13)], g * .88, tip, 6, -1);
      arm([P(-.0, .34), P(-.2, .42, -.05), P(-.5, .5, -.1), P(-.72, .68, -.13)], g * .88, tip, 6, -1);
      arm([P(-.0, .32), P(-.2, .33, .06), P(-.46, .33, .12), P(-.68, .46, .15)], g * .84, tip, 5, -1);
    };
    tree(13.6, 37.8, 4.9, 2.36, 21); tree(9.0, 35.9, 3.4, 2.2, 22); tree(20.2, 34.2, 4.3, 2.0, 23);
    const g = new T.BufferGeometry(); g.setAttribute("position", new T.Float32BufferAttribute(pos, 3)); g.setAttribute("color", new T.Float32BufferAttribute(col, 3)); g.setAttribute("uv", new T.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals(); wood.side = T.DoubleSide; add(g, wood, "timber_trees");
  }

  // ---- The long rounded stone block between garden and building, and small furniture.
  {
    const w = 11, d = 1.4, hgt = 1.95, rr = .3, s = new T.Shape(); s.moveTo(-w / 2 + rr, 0); s.lineTo(w / 2 - rr, 0); s.lineTo(w / 2, 0); s.lineTo(w / 2, hgt - rr); s.quadraticCurveTo(w / 2, hgt, w / 2 - rr, hgt); s.lineTo(-w / 2 + rr, hgt); s.quadraticCurveTo(-w / 2, hgt, -w / 2, hgt - rr); s.lineTo(-w / 2, 0);
    const m = new T.MeshStandardMaterial({ color: 0xbdbab2, roughness: .75 });
    hk.shader(m, "hd-block-v1", `
      vec3 nn=abs(normalize(cross(dFdx(hkPos),dFdy(hkPos))));vec2 p=nn.y>.7?hkPos.xz:nn.x>nn.z?hkPos.zy:hkPos.xy;
      float fw=max(fwidth(p.x),fwidth(p.y)),near=1.-smoothstep(.003,.02,fw),jx=abs(fract(hkPos.x/2.2)-.5)*2.2,jz=abs(hkPos.z-27.05);
      float joint=nn.x>.6&&nn.y<.7?0.:1.-smoothstep(.004,.009+fw,1.1-jx);if(nn.y>.7)joint=max(joint,1.-smoothstep(.004,.009+fw,jz));
      float l=dot(outgoingLight,vec3(.2126,.7152,.0722));outgoingLight=mix(outgoingLight,l*vec3(1.02,1.,.96),.75);
      outgoingLight*=(.93+.1*hkNoise(p*1.3)+.05*hkNoise(p*5.))*(1.+near*.16*(hkNoise(floor(p*230.))-.5))*(1.-.38*joint)*mix(.86,1.,smoothstep(.03,.4,hkPos.y));`);
    const g = new T.ExtrudeGeometry(s, { depth: d - .3, bevelEnabled: true, bevelThickness: .15, bevelSize: .12, bevelOffset: -.12, bevelSegments: 4, curveSegments: 6 }).translate(-17.9, G, 26.35); add(g, m, "stone_block");
    const low = new T.ExtrudeGeometry(s, { depth: .7, bevelEnabled: true, bevelThickness: .15, bevelSize: .12, bevelOffset: -.12, bevelSegments: 3, curveSegments: 5 }).scale(.52, .52, 1).translate(6.4, G, 28.15); add(low, m, "stone_block_low");
    // Garden map on a sloping board, white bollard light, notice and service outlets (036, 038).
    const picture = (w, hh, W, H, paint, place) => { const t = hk.canvas(W, H, paint); t.wrapS = T.ClampToEdgeWrapping; const q = add(place(new T.PlaneGeometry(w, hh)), new T.MeshStandardMaterial({ map: t, roughness: .5 }), "board", false); return q; };
    const map = (c, W, H) => { c.fillStyle = "#f1f0ec"; c.fillRect(0, 0, W, H); const sx = X => W * .5 - (X + 5) * W / 78, sz = Z => H * .92 - (Z - 24) * H / 44; for (const [k, col] of [["A", "#5d7d45"], ["B", "#4b6e3c"], ["C", "#6b8c4b"], ["E", "#8a9d55"], ["E2", "#8a9d55"]]) { c.fillStyle = col; c.beginPath(); PLAN[k].forEach(([X, Z], i) => c[i ? "lineTo" : "moveTo"](sx(X), sz(Z))); c.fill(); } c.fillStyle = "#26292b"; c.beginPath(); c.arc(sx(0), sz(41), 5 * W / 78, 0, 7); c.fill(); c.font = "600 24px Arial"; c.fillText("琳寶徑休憩花園  Lambeth Walk Rest Garden", 24, 34); };
    const tilt = new T.Matrix4().makeRotationX(-.75), spin = new T.Matrix4().makeRotationY(2.5);
    picture(.86, .6, 640, 446, map, g2 => g2.applyMatrix4(tilt).applyMatrix4(spin).translate(-11.3, 1.03, 26.0));
    const legs = [new T.BoxGeometry(.92, .03, .66).translate(0, 0, 0).applyMatrix4(new T.Matrix4().makeRotationX(Math.PI / 2 - .75)).translate(0, 0, -.022).applyMatrix4(spin).translate(-11.3, 1.01, 26.0)]; for (const k of [-.36, .36]) legs.push(new T.BoxGeometry(.04, .9, .04).translate(k, .45, 0).applyMatrix4(spin).translate(-11.3, G, 26.0));
    legs.push(new T.CylinderGeometry(.06, .06, .5, 10).translate(-11.75, .3, 27.6), new T.CylinderGeometry(.17, .15, .16, 16).translate(-11.75, .62, 27.6));
    add(merge(legs), new T.MeshStandardMaterial({ color: 0xe9e8e3, roughness: .5 }), "board_frame");
    picture(.5, .7, 256, 358, (c, W, H) => { c.fillStyle = "#e6e4de"; c.fillRect(0, 0, W, H); c.strokeStyle = "#9b9890"; c.lineWidth = 5; c.strokeRect(3, 3, W - 6, H - 6); c.fillStyle = "#4a4a48"; c.font = "600 22px Arial"; c.fillText("告示 NOTICE", 24, 44); for (let k = 0; k < 13; k++) c.fillRect(24, 70 + k * 20, 130 + 70 * Math.abs(Math.sin(k * 2.1)), 4); }, g2 => g2.rotateY(Math.PI).translate(-14.2, 1.25, 26.19));
    for (const x of [-13.2, -16.8, -20.4]) picture(.16, .16, 64, 64, (c, W, H) => { c.fillStyle = "#8c8a84"; c.fillRect(0, 0, W, H); c.fillStyle = "#3a3a39"; for (let k = 0; k < 5; k++) c.fillRect(8, 10 + k * 10, 48, 4); }, g2 => g2.rotateY(Math.PI).translate(x, .4, 26.19));
  }
  const dark = new T.MeshStandardMaterial({ color: 0x3a4044, roughness: 0.55, metalness: 0.4 }); hk.satin(dark, .18);
  {
    const parts = [];
    for (const [x, z, h, n, y1 = G] of PLAN.lamps) {
      parts.push(new T.CylinderGeometry(.075, .085, h, 12).translate(x, y1 + h / 2, z), new T.CylinderGeometry(.088, .088, .05, 12).translate(x, y1 + h * .55, z), new T.CylinderGeometry(.14, .16, .1, 12).translate(x, y1 + .05, z));
      for (let k = 0; k < n; k++) { const a = k * 2.1 + x, yy = y1 + h - .25 - k * .5; parts.push(new T.BoxGeometry(.2, .04, .05).rotateY(-a).translate(x + Math.cos(a) * .15, yy, z + Math.sin(a) * .15), new T.CylinderGeometry(.09, .11, .22, 12).rotateZ(.9).rotateY(-a).translate(x + Math.cos(a) * .3, yy + .02, z + Math.sin(a) * .3)); }
    }
    add(merge(parts), dark, "lamps");
  }

  // ---- Lettering on the tall wall: copper-lit letters standing off the stone.
  const wallLine = B.map((p, i) => ({ p, i })).filter(q => q.p[0] < -28 && q.p[1] > 32 && q.p[1] < 47).sort((a, b) => a.p[1] - b.p[1]).map(q => q.p);
  const xAt = z => { let i = 0; while (i < wallLine.length - 2 && wallLine[i + 1][1] < z) i++; const [a, b] = [wallLine[i], wallLine[i + 1]]; return mix(a[0], b[0], clamp((z - a[1]) / (b[1] - a[1]))); };
  const sign = (zc, yc, w, h, W, H, paint, layers) => {
    const map = hk.canvas(W, H, paint); map.wrapS = T.ClampToEdgeWrapping;
    for (let k = 0; k < layers; k++) {
      const g = new T.PlaneGeometry(w, h, 12, 1), p = g.attributes.position;
      for (let i = 0; i < p.count; i++) { const z = zc + p.getX(i); p.setXYZ(i, xAt(z) - .012 - k * .014, yc + p.getY(i), z); }
      g.index.array.reverse(); g.computeVertexNormals();
      const last = k === layers - 1; add(g, new T.MeshStandardMaterial({ map, color: last ? 0xffffff : 0x9a6a3c, transparent: false, alphaTest: .5, roughness: .4, metalness: .35, side: T.DoubleSide, emissive: last ? 0x3a2410 : 0x000000 }), "sign", false);
    }
  };
  // Shared raised letters, bent round the wall; painted layers if the tower's builder is absent.
  const word = shared.lettering?.(.55, { color: 0xc98d58, depth: .06 });
  if (word) {
    word.updateMatrixWorld(true); const box = new T.Box3().setFromObject(word), fit = Math.min(1.3, 4.15 / (box.max.x - box.min.x)), v = V(0, 0, 0), meshes = [];
    word.traverse(o => { if (o.isMesh) meshes.push(o); });
    for (const o of meshes) for (let k = 0; k < (o.isInstancedMesh ? o.count : 1); k++) {
      let g = o.geometry.clone(); const m = o.matrixWorld.clone();
      // A flat halo needs enough columns to follow the wall.
      if (g.attributes.position.count === 4) { g.computeBoundingBox(); const { min, max } = g.boundingBox; g = new T.PlaneGeometry(max.x - min.x, max.y - min.y, 24, 1).translate((min.x + max.x) / 2, (min.y + max.y) / 2, min.z); } if (o.isInstancedMesh) { const im = new T.Matrix4(); o.getMatrixAt(k, im); m.multiply(im); }
      const q = g.attributes.position; for (let i = 0; i < q.count; i++) { v.fromBufferAttribute(q, i).applyMatrix4(m).multiplyScalar(fit); const z = 37.8 + v.x; q.setXYZ(i, xAt(z) - .055 - v.z, 1.36 + v.y, z); }
      g.computeVertexNormals(); add(g, o.material, "name");
    }
  } else sign(37.8, 1.32, 4.1, .62, 1640, 248, (c, w, h) => { c.fillStyle = "#c98d58"; c.font = "600 214px 'Avenir Next','Helvetica Neue',Arial,sans-serif"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("The Henderson", w / 2, h * .52, w * .98); }, 4);
  // Two concealed service doors: hairline joints and a line of small lettering.
  for (const [z, w, a, b] of [[35.6, 1.05, "水錶房", "Water Meter Room"], [38.1, 1.05, "", "Electrical Cabinet 1"]]) {
    sign(z, .56, .34, .11, 340, 110, (c, W, H) => { c.fillStyle = "#5a544b"; c.textAlign = "center"; c.font = "600 38px 'PingFang TC',Arial"; c.fillText(a, W / 2, 42); c.font = "600 30px Arial"; c.fillText(b, W / 2, 86, W - 8); }, 1);
    for (const d of [-w / 2, w / 2]) sign(z + d, .92, .012, 1.8, 4, 8, (c, W, H) => { c.fillStyle = "#4b4740"; c.fillRect(0, 0, W, H); }, 1);
  }
  sign(34.0, .5, 1.15, .4, 460, 160, (c, w, h) => { c.strokeStyle = c.fillStyle = "#d9a04e"; c.lineWidth = 13; c.strokeRect(w - 150, 10, 138, 138); c.font = "700 118px Arial,sans-serif"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("P", w - 81, 84); c.beginPath(); c.moveTo(250, 80); c.lineTo(90, 80); c.moveTo(142, 32); c.lineTo(90, 80); c.lineTo(142, 128); c.stroke(); }, 1);

  // ---- Street edge: kerb, a strip of carriageway, double yellow lines, bollards with chains.
  {
    // Walk the kerb in even steps; the closing side along the road by the bridge pier is included.
    const kerb = curveOpen(K, .8), asphalt = new T.MeshStandardMaterial({ color: 0x4d4e50, roughness: 0.95 });
    hk.shader(asphalt, "hd-asphalt-v1", `
      vec2 p=hkPos.xz;float fw=max(fwidth(p.x),fwidth(p.y));
      float g=mix(hkNoise(floor(p*90.)),.5,smoothstep(.004,.03,fw));
      float w=sin(p.x*.31+sin(p.y*.23))*sin(p.y*.27+sin(p.x*.19));
      outgoingLight*=(.86+.28*g)*(.96+.07*w);`);
    add(ribbon(kerb, [[.0, -.09], [.0, .02], [.02, .045], [.28, .045], [.3, .0]], true, () => 0), kerbMat, "kerb", false);
    add(ribbon(kerb, [[-4.7, -.085], [.02, -.085]], true), asphalt, "road", false);
    const yellow = new T.MeshStandardMaterial({ color: 0xc9a227, roughness: .8 }), white = new T.MeshStandardMaterial({ color: 0xcfd0cc, roughness: .8 });
    add(ribbon(kerb, [[-.36, -.08], [-.26, -.08]], true), yellow, "yellow_a", false); add(ribbon(kerb, [[-.58, -.08], [-.48, -.08]], true), yellow, "yellow_b", false);
    const dash = []; let run = 0;
    for (let i = 1; i < kerb.length; i++) { const [x, z] = kerb[i], [a, b] = kerb[i - 1], l = Math.hypot(x - a, z - b); run += l; if (z > 30 && run % 4 < 2) dash.push(ribbon([[a, b], [x, z]], [[-4.3, -.08], [-4.18, -.08]], false)); }
    add(merge(dash), white, "lane", false);

    const posts = [], chain = [], line = curveOpen(K, 1.5); let prev = null;
    for (let i = 0; i < line.length; i++) {
      const [x, z] = line[i], [a, b] = line[(i + 1) % line.length], l = Math.hypot(a - x, b - z) || 1, px = x - (b - z) / l * .5, pz = z + (a - x) / l * .5;
      const chained = z > 31 && x < 12 || z > 31 && x > 21, south = z < -28 && x < 17.8 && x > -14.5;
      if (!chained && !south) { prev = null; continue; }
      const h = south ? 1.05 : .92; posts.push(new T.CylinderGeometry(.045, .05, h, 8, 1, true).translate(px, .03 + h / 2, pz), new T.SphereGeometry(.047, 8, 3, 0, 6.2832, 0, 1.5708).translate(px, .03 + h, pz));
      if (prev && chained) for (const [top, dip] of [[.84, .34], [.5, .26]]) chain.push(new T.TubeGeometry(new T.QuadraticBezierCurve3(V(prev[0], top, prev[1]), V((px + prev[0]) / 2, top - dip, (pz + prev[1]) / 2), V(px, top, pz)), 4, .013, 3, false));
      prev = [px, pz];
    }
    add(merge(posts), stainlessMat, "bollards"); add(merge(chain), stainlessMat, "chains", false);

    // Road signs seen on the bend, and the pipes that carry them.
    const plate = (paint, w, h, x, yy, z, turn, round) => { const map = hk.canvas(256, Math.round(256 * h / w), paint); map.wrapS = T.ClampToEdgeWrapping; const m = add(new T.PlaneGeometry(w, h), new T.MeshStandardMaterial({ map, alphaTest: .5, roughness: .5, side: T.DoubleSide }), "road_sign"); m.position.set(x, yy, z); m.rotation.y = turn; return m; };
    const pipe = [], post = (x, z, h) => pipe.push(new T.CylinderGeometry(.038, .038, h, 10).translate(x, h / 2, z));
    post(-34.2, 40.6, 3.0); post(-32.9, 45.8, 2.7); post(-8.5, -32.3, 2.9); post(14, -28.95, 2.9);
    plate((c, w, h) => { c.fillStyle = "#c3202c"; c.beginPath(); c.moveTo(4, 6); c.lineTo(w - 4, 6); c.lineTo(w / 2, h - 4); c.fill(); c.fillStyle = "#f3f2ee"; c.beginPath(); c.moveTo(42, 28); c.lineTo(w - 42, 28); c.lineTo(w / 2, h - 46); c.fill(); c.fillStyle = "#222"; c.font = "700 34px Arial"; c.textAlign = "center"; c.fillText("GIVE", w / 2, 66); c.fillText("WAY", w / 2, 100); }, .72, .64, -34.25, 2.72, 40.6, -1.45);
    plate((c, w, h) => { c.fillStyle = "#1c62b0"; c.beginPath(); c.arc(w / 2, h / 2, 124, 0, 7); c.fill(); c.strokeStyle = "#fff"; c.lineWidth = 24; c.beginPath(); c.moveTo(190, 190); c.lineTo(76, 76); c.moveTo(76, 150); c.lineTo(76, 76); c.lineTo(150, 76); c.stroke(); }, .55, .55, -34.25, 2.1, 40.6, -1.45);
    const noStop = (c, w, h, white) => { c.fillStyle = "#efeee8"; c.fillRect(0, 0, w, h); c.fillStyle = white === true ? "#efeee8" : "#e2b81c"; c.fillRect(0, 0, w, h * .4); c.fillStyle = "#1c4fa0"; c.beginPath(); c.arc(w / 2, h * .2, 48, 0, 7); c.fill(); c.strokeStyle = "#c3202c"; c.lineWidth = 11; c.stroke(); c.beginPath(); c.moveTo(w / 2 - 34, h * .2 - 34); c.lineTo(w / 2 + 34, h * .2 + 34); c.stroke(); c.fillStyle = "#222"; c.font = "700 40px Arial"; c.textAlign = "center"; c.fillText("上午 7 am", w / 2, h * .56); c.fillText("下午 7 pm", w / 2, h * .72); };
    plate(noStop, .5, .78, -32.95, 2.3, 45.8, -1.2); plate(noStop, .5, .78, -8.5, 2.5, -32.36, Math.PI); plate((c, w, h) => noStop(c, w, h, true), .56, .9, 14.05, 2.42, -29, 2.25);
    plate((c, w, h) => { c.fillStyle = "#e07a2a"; c.fillRect(0, 0, w, h); c.fillStyle = "#33261c"; c.font = "700 60px Arial"; c.textAlign = "center"; c.fillText("7 am - 12 mn", w / 2, h * .68, w - 20); }, .44, .2, 14.05, 1.72, -29, 2.25);
    const galv = new T.MeshStandardMaterial({ color: 0xa3a7a8, roughness: .55, metalness: .25 }); hk.satin(galv, .12); add(merge(pipe), galv, "sign_posts");

    // Guard rail on the south-west corner, and the planted verge beside the stairs (2025-08-27).
    const bend = line.filter(([x, z]) => z < -20 && x > 20.2), rail = bend.map(([x, z], i) => { const [a, b] = bend[Math.min(bend.length - 1, i + 1)], [c, d] = bend[Math.max(0, i - 1)], l = Math.hypot(a - c, b - d) || 1; return [x - (b - d) / l * .55, z + (a - c) / l * .55]; });
    if (rail.length > 2) { const g = ribbon(rail, [[0, .42], [-.03, .44], [-.09, .49], [-.09, .53], [-.02, .575], [-.02, .605], [-.09, .65], [-.09, .69], [-.03, .74], [0, .76]], false), m = stainlessMat.clone(); m.onBeforeCompile = stainlessMat.onBeforeCompile; m.customProgramCacheKey = stainlessMat.customProgramCacheKey; m.side = T.DoubleSide; add(g, m, "guard_rail"); add(merge(rail.map(([x, z]) => new T.BoxGeometry(.08, .74, .08).translate(x, .37, z))), stainlessMat, "guard_posts"); }
    // The rail runs into a tapering concrete block.
    if (rail.length > 2) {
      const [ex, ez] = rail[0], [fx, fz] = rail[1], l = Math.hypot(ex - fx, ez - fz), ux = (ex - fx) / l, uz = (ez - fz) / l, sh = new T.Shape([[-.3, 0], [-.3, .36], [.3, .42], [2, .15], [2.05, 0]].map(q => new T.Vector2(...q)));
      add(new T.ExtrudeGeometry(sh, { depth: .36, bevelEnabled: true, bevelThickness: .04, bevelSize: .04, bevelOffset: -.04, bevelSegments: 2 }).translate(0, 0, -.18).applyMatrix4(new T.Matrix4().makeBasis(V(ux, 0, uz), V(0, 1, 0), V(-uz, 0, ux))).translate(ex, .03, ez), lipMatPlain(), "rail_block");
    }
    // Street bed at the foot of the stair (093): bare dark soil, ferns and strap leaves in drifts.
    const verge = curve(PLAN.verge), r = plants.near("verge"); const earth = shape(verge, .055); earth.setAttribute("color", new T.Float32BufferAttribute(new Array(earth.attributes.position.count * 3).fill(.75), 3)); add(earth, soilMat, "verge", false);
    add(ribbon(verge, [[-.08, 0], [-.08, .1], [.05, .1], [.05, 0]], true), edgeMat, "verge_kerb", false);
    for (let k = 0; k < 1700; k++) {
      const x = -14.6 + r() * 33, z = -33 + r() * 5; if (!inside(verge, x, z) || reach(verge, x, z) < .16) continue;
      const m = noise3(x * .62, 2, z * .62, 31), v = r(); if (v > smoothstep(.36, .6, m) * .85) continue;
      if (v < .16) plants.clump(x, .04, z, "big", .5 + r() * .35, { count: 3, tint: [.62, .74, .66], seed: k }); else if (v < .42) plants.fern(x, .05, z, .5 + r() * .3, { fronds: 8, seed: k }); else plants.clump(x, .03, z, "grass", .5 + r() * .3, { count: 3, tint: [.6, .76, .58], seed: k });
    }
    plants.broadleaf(9.1, .04, -29.9, 5.2, { kind: "airy", spread: 3.4, base: .36, seed: 77 });
    plants.broadleaf(-6.4, .04, -31.4, 4.6, { kind: "airy", spread: 2.8, base: .38, seed: 78 });
    const grate = [], bars = []; for (const x of [15.6, 13.4, 11.2]) { const z = x > 12 ? -31.2 + (x - 12) * .1714 : -31.2 - (12 - x) * .0875; grate.push(new T.PlaneGeometry(1, .42).rotateX(-Math.PI / 2).rotateY(x > 12 ? -.17 : -.087).translate(x, -.076, z - .3)); for (let k = 0; k < 9; k++) bars.push(new T.PlaneGeometry(.05, .4).rotateX(-Math.PI / 2).rotateY(.5).translate(x - .42 + k * .105, -.073, z - .3 + (k - 4) * .018)); }
    add(merge(grate), new T.MeshStandardMaterial({ color: 0x17181a, roughness: .9 }), "grate", false); add(merge(bars), new T.MeshStandardMaterial({ color: 0x55585a, roughness: .7, metalness: .3 }), "grate_bars", false);
    plants.plant("verge");
  }
  function lipMatPlain() { const m = new T.MeshStandardMaterial({ map: lipTex, color: 0xd3d0c9, roughness: 0.7 }); hk.shader(m, "hd-pale-v1", "float l=dot(outgoingLight,vec3(.2126,.7152,.0722));outgoingLight=mix(outgoingLight,l*vec3(1.025,1.,.955),.72);"); return m; }
  function curveOpen(points, step) {
    const out = [], n = points.length; for (let i = 0; i < n; i++) { const [a, b] = points[i], [c, d] = points[(i + 1) % n], l = Math.hypot(c - a, d - b), m = Math.max(1, Math.round(l / step)); for (let k = 0; k < m; k++) out.push([a + (c - a) * k / m, b + (d - b) * k / m]); }
    return out;
  }

  // Warm lights low in the planting at night.
  const night = new T.MeshBasicMaterial({ color: 0xffc070 }), dots = [], cans = [];
  for (const [x0, z0, at] of [[-8.2, 33.4, topC], [-14.6, 35.4, topC], [-6.4, 30.4, topC], [-16.2, 32, topC], [-18, 30.6, topC], [-6, 49.6, topB], [-11.4, 45.6, topB], [-15.4, 44, topB], [-19.2, 53.6, topB], [-27.8, 33, topB], [-23.6, 37.6, topB], [7.8, 48.4, topA], [7.4, 52.4, topA], [17.6, 49.6, topA]]) {
    let x = x0, z = z0; for (let k = 0; k < 90 && at(x, z).gap < .06; k++) { const a = k * 2.4, d = .1 * k ** .62; x = x0 + Math.cos(a) * d; z = z0 + Math.sin(a) * d; }
    const yy = at(x, z).floor + .34; cans.push(new T.CylinderGeometry(.05, .05, .12, 8).rotateX(.7).translate(x, yy, z), new T.CylinderGeometry(.012, .012, .3, 5).translate(x, yy - .18, z)); dots.push(new T.CylinderGeometry(.046, .046, .012, 10).rotateX(.7).translate(x, yy + .055, z + .045), new T.SphereGeometry(.03, 6, 4).translate(x, yy + .08, z + .06));
  }
  add(merge(cans), dark, "spot_cans"); garden.add(new T.Mesh(merge(dots), night));
  return {};
};
