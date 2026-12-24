// The Henderson, close range: the drop-off drive and the mirror-dark steel ceiling over it.
// Photograph of 2024-09 from the south stairs: small dark cobbles on the outer lane, larger setts on the
// inner one, a dashed line between them, a cobbled circle with pale courses, and all of it seen again
// in the ceiling (reflections.js holds the same plan for that).
window.buildTheHendersonDrive = function(ctx) {
  const { T, hk, groups, math, shared, kit, m, plain, put, many, strip } = ctx;
  const { plaza, podium } = groups, { smoothstep, tierSurfaceXY } = math, { reflections } = shared;
  const { path, loft } = kit;

  // ---- Stone setts, worked out in the shader so that they stay sharp underfoot
  // size: along, across. jitter: how irregular the lengths are. circle: lay the rows round a centre.
  const setts = (key, color, size, { jitter = 0.25, vary = 0.3, gap = 0.008, circle = null, layer = 1 } = {}) => {
    const s = new T.MeshStandardMaterial({ color, map: ctx.white, roughness: 0.86, side: T.DoubleSide, polygonOffset: true, polygonOffsetFactor: -layer, polygonOffsetUnits: -layer });
    hk.shader(s, "hd-drive-" + key, `
      vec2 S=vec2(${size.map(v => v.toFixed(3)).join(",")}),sp=vMapUv;
      ${circle ? `vec2 cq=hkPos.xz-vec2(${circle.map(v => v.toFixed(2)).join(",")});float cr=length(cq),cn=max(3.,floor(6.2832*(floor(cr/S.y)+.5)*S.y/S.x+.5));
      sp=vec2((atan(cq.y,cq.x)/6.2832+.5)*cn*S.x,cr);` : ""}
      float row=floor(sp.y/S.y),u=sp.x/S.x+${circle ? "0." : "hkNoise(vec2(row,5.))+mod(row,2.)*.5"},i=floor(u),f=u-i;
      float a=(hkNoise(vec2(i,row+.37))-.5)*${jitter.toFixed(2)},b=(hkNoise(vec2(i+1.,row+.37))-.5)*${jitter.toFixed(2)};
      if(f<a){i-=1.;f+=1.;b=a+1.-1.;a=(hkNoise(vec2(i,row+.37))-.5)*${jitter.toFixed(2)};}else if(f>1.+b){i+=1.;f-=1.;a=b;b=(hkNoise(vec2(i+1.,row+.37))-.5)*${jitter.toFixed(2)};}
      float fy=fract(sp.y/S.y),d=min(min(f-a,1.+b-f)*S.x,min(fy,1.-fy)*S.y);
      float fw=max(length(fwidth(hkPos.xz)),1e-4),near=1.-smoothstep(S.y*.35,S.y*1.1,fw);
      float grout=(1.-smoothstep(${(gap / 2).toFixed(4)},${(gap / 2).toFixed(4)}+fw,d))*min(1.,${gap.toFixed(4)}/fw+.15);
      float edge=smoothstep(0.,.02,d);
      float tone=1.+(hkNoise(vec2(i,row)+9.)-.5)*${vary.toFixed(2)}*near;
      // Rough faces close by; worn, darker tracks where the wheels run.
      float grit=hkNoise(floor(hkPos.xz*260.))*.5+hkNoise(floor(hkPos.xz*90.))*.5;
      tone*=1.+(grit-.5)*.22*(1.-smoothstep(.002,.012,fw));
      float wear=sin(hkPos.x*.9+sin(hkPos.z*.5)*1.3)*sin(hkPos.z*.7+sin(hkPos.x*.6));
      outgoingLight*=tone*mix(.94,mix(.76,1.,edge),near)*(1.-.72*grout*near)*(.96+.06*wear);`);
    return s;
  };
  const C = [15.6, -18.7];
  const lane = path([[25.8, 7.6], [21.6, 5.4], [18, 1.8], [15.8, -3], [14.8, -8], [14.7, -12], [15.4, -16.4]], 0.4);
  const wide = s => 2.75 + 1.4 * (1 - smoothstep(2, 7, s)) + 2.6 * smoothstep(17, 26, s);
  // At Murray Road the paving runs to the kerb and stops along it.
  const KERB = 25.32, mouth = (x, z, first) => first || x > KERB ? [KERB, z + (KERB - x) * 2.2 / 4.2] : [x, z];
  const band = (line, o0, o1, y) => loft(line.map((p, i) => {
    const a = o0(p.s), b = o1(p.s);
    return [0, 0.5, 1].map(f => { const o = a + (b - a) * f, [x, z] = mouth(p.x + p.nx * o, p.z + p.nz * o, i === 0 && p.s < 0.5); return [x, y, z]; });
  }), line.map(p => p.s));
  const lay = (geometry, material) => put(geometry, material, plaza, false);
  lay(band(lane, () => 0, s => wide(s), 0.03), setts("cobbles", 0x5b5a58, [0.105, 0.1], { jitter: 0.35, vary: 0.45, gap: 0.012 }));
  lay(band(lane, s => -wide(s), () => 0, 0.03), setts("setts", 0x7b7a77, [0.24, 0.14], { jitter: 0.45, vary: 0.32 }));
  // A course of long pale stones finishes both edges, up to the circle.
  const kerbStone = setts("edge", 0xa3a09a, [0.62, 0.22], { jitter: 0.1, vary: 0.16, layer: 3 });
  for (const k of [-1, 1]) {
    const free = lane.filter(p => Math.hypot(p.x + p.nx * k * wide(p.s) - C[0], p.z + p.nz * k * wide(p.s) - C[1]) > 5.35);
    lay(band(free, s => k * (wide(s) - 0.02), s => k * (wide(s) + 0.2), 0.034), kerbStone);
  }
  const annulus = (r0, r1, y, material) => {
    const n = 120, a = i => i / n * Math.PI * 2;
    lay(loft(Array.from({ length: n + 1 }, (_, i) => [r0, r1].map(r => [C[0] + Math.cos(a(i)) * r, y, C[1] + Math.sin(a(i)) * r])), Array.from({ length: n + 1 }, (_, i) => a(i) * (r0 + r1) / 2)), material);
  };
  const ringSetts = setts("ring", 0x7d7c79, [0.23, 0.15], { jitter: 0.4, vary: 0.34, circle: C, layer: 4 }), pale = setts("pale", 0xb3b1ab, [0.3, 0.2], { jitter: 0.3, vary: 0.16, layer: 5 });
  annulus(2.5, 2.94, 0.036, pale); annulus(2.94, 4.42, 0.034, ringSetts); annulus(4.42, 4.68, 0.036, pale); annulus(4.68, 5.22, 0.034, ringSetts); annulus(5.22, 5.42, 0.036, kerbStone);
  // The circle itself is slightly domed.
  put(new T.LatheGeometry([[0, 0.085], [0.8, 0.082], [1.6, 0.068], [2.3, 0.048], [2.52, 0.036]].map(p => new T.Vector2(...p)), 72).translate(C[0], 0, C[1]), setts("circle", 0x3c3b3a, [0.108, 0.1], { jitter: 0.4, vary: 0.42, gap: 0.014, circle: C, layer: 5 }), plaza, false);
  // Loose pale stones let into the western side of the ring.
  const r = hk.rng(2409), chips = [];
  for (let i = 0; i < 46; i++) { const a = -0.55 + r() * 1.3, q = 3.08 + Math.floor(r() * 8) * 0.15; chips.push([C[0] + Math.cos(a) * q, 0.04, C[1] + Math.sin(a) * q, -a - Math.PI / 2]); }
  many(new T.PlaneGeometry(0.24, 0.13).rotateX(-Math.PI / 2), plain(0xb9b7b1, 0.85, 0, { polygonOffset: true, polygonOffsetFactor: -6, polygonOffsetUnits: -6 }), chips, plaza);

  // ---- Road paint: worn thermoplastic
  const paint = plain(0xc9c8c2, 0.8, 0, { polygonOffset: true, polygonOffsetFactor: -7, polygonOffsetUnits: -7 });
  hk.shader(paint, "hd-drive-paint", `outgoingLight*=.8+.3*smoothstep(.2,.5,hkNoise(floor(hkPos.xz*70.))*.6+hkNoise(floor(hkPos.xz*9.))*.4);`);
  const at = s => lane.reduce((a, b) => Math.abs(b.s - s) < Math.abs(a.s - s) ? b : a);
  const mark = (shape, s, o, back) => { const p = at(s); lay(new T.ShapeGeometry(shape).rotateX(-Math.PI / 2).rotateY(Math.atan2(p.nz, -p.nx) + (back ? Math.PI : 0)).translate(p.x + p.nx * o, 0.042, p.z + p.nz * o), paint); };
  const dash = new T.Shape([[-0.055, 0], [0.055, 0], [0.055, 0.8], [-0.055, 0.8]].map(q => new T.Vector2(...q)));
  for (let s = 1; s < 20.6; s += 1.5) mark(dash, s, 0);
  const arrow = new T.Shape([[-0.07, -0.9], [0.07, -0.9], [0.07, 0.1], [0.27, 0.1], [0, 0.95], [-0.27, 0.1], [-0.07, 0.1]].map(q => new T.Vector2(...q)));
  mark(arrow, 9, 1.7, true); mark(arrow, 17, 2.2, true); mark(arrow, 8, -1.7, false); mark(arrow, 18, -2.4, false);
  // Hatched wedge between the lanes, from a point at the end of the dashes to the rim of the circle.
  {
    const s0 = 21.4, k = 0.45, slant = 0.25, reach = 5.5, spot = ([s, o]) => { const p = at(s), d = s - p.s; return [p.x + p.nx * o + p.nz * d, 0.042, p.z + p.nz * o - p.nx * d]; };
    // A stripe follows s + slant * o and ends where |o| = k (s - s0).
    const end = (q, side) => { const o = side * k * (q - s0) / (1 - side * slant * k); return [q + slant * o, o]; };
    for (let s = s0 + 0.25; s < 29; s += 0.28) {
      const quad = [[s, -1], [s, 1], [s + 0.13, -1], [s + 0.13, 1]].map(q => spot(end(...q)));
      if (quad.some(([x, , z]) => Math.hypot(x - C[0], z - C[1]) < reach)) break;
      lay(loft([[quad[0], quad[1]], [quad[2], quad[3]]]), paint);
    }
  }

  // Little daylight reaches the paving under the tower: a soft shade that follows its outline.
  const shadeTex = hk.canvas(256, 256, (c, w, h) => {
    c.clearRect(0, 0, w, h); c.filter = "blur(9px)"; c.fillStyle = "rgba(14,16,20,.56)"; c.beginPath();
    for (let i = 0; i <= 64; i++) { const [x, z] = tierSurfaceXY(1, i / 64, 12, -1.5); c.lineTo((30 - x) / 60 * w, (30 - z) / 60 * h); }
    c.fill(); c.filter = "none";
  });
  const shade = new T.Mesh(new T.PlaneGeometry(60, 60).rotateX(-Math.PI / 2).rotateY(Math.PI).translate(0, 0.045, 0), new T.MeshBasicMaterial({ map: shadeTex, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -8, polygonOffsetUnits: -8 }));
  shade.renderOrder = 1; plaza.add(shade);

  // ---- The low ceiling: from the belly of the walkway over the circle to the lobby glass; its free edge
  // rolls up where the space opens towards the bowl.
  const soffit = reflections.steel(new T.MeshStandardMaterial({ color: 0x1c1d1e, map: ctx.white, roughness: 0.35, metalness: 0.85, side: T.DoubleSide }), {
    tint: [0.7, 0.695, 0.685], blur: 0.07, wave: 0.07, grain: 0.15, key: "podium-ceiling", body: `
    // Light from the lobby grazes the sheets nearest to it.
    mir+=vec3(.13,.075,.03)*smoothstep(13.,6.,hkPos.x)*smoothstep(-19.,-13.,hkPos.z)*(.5+.5*hdValue(hkPos.xz*.5));
    vec2 jq=vec2(hkPos.x+1.3*sin(hkPos.z*.22),hkPos.z+1.1*sin(hkPos.x*.25+1.)),js=vec2(3.,2.6);
    vec2 jw=max(fwidth(jq),1e-4),jd=abs(fract(jq/js+.5)-.5)*js;
    mir*=.95+.1*hdHash(floor(jq/js+.5));
    hdJoint(jd.x,.014,jw.x)
    hdJoint(jd.y,.014,jw.y)` });
  const wall = path(kit.ground, 0.3), rows = [], NX = 56, NZ = 22;
  const southEdge = x => -20.4 - 2.2 * smoothstep(14, 21.6, x);
  const glassEdge = x => { let z = -14.4; for (const p of wall) if (p.z < -4 && Math.abs(p.x - x) < 0.25) z = p.z + 0.3; return z; };
  const northEdge = x => x > 7.4 ? -8.4 - 3 * smoothstep(12, 21.6, x) ** 2 : x > -2.6 ? glassEdge(x) : -17.2;
  // The sheet leaves the walkways where their bellies begin to curl up, then sags towards the drive.
  const height = (x, z) => {
    const free = smoothstep(7.2, 8.2, x);
    let away = smoothstep(1.4, 5, z - southEdge(x));
    for (const { coarse, half } of [ctx.rings.south, ctx.rings.link]) {
      const p = coarse.reduce((a, b) => (b.x - x) ** 2 + (b.z - z) ** 2 < (a.x - x) ** 2 + (a.z - z) ** 2 ? b : a);
      away = Math.min(away, smoothstep(0.5, 4, Math.hypot(p.x - x, p.z - z) - half(p.s) + 1.4));
    }
    return 4.53 - away * (0.5 * free * Math.exp(-(((x - 14) / 5) ** 2) - ((z + 13) / 3.4) ** 2) + 0.05 * (1 + Math.sin(x * 0.5)));
  };
  for (let i = 0; i <= NX; i++) {
    const x = 21.6 - 40.4 * i / NX, a = southEdge(x), b = northEdge(x), row = [], free = smoothstep(7.2, 8.2, x);
    for (let j = 0; j <= NZ; j++) { const z = a + (b - a) * j / NZ; row.push([x, height(x, z), z]); }
    const [, e, z] = row.at(-1);
    for (let k = 1; k <= 10; k++) { const t = k / 10 * Math.PI * 0.94; row.push([x, e + free * 0.62 * (1 - Math.cos(t)), z + free * 0.72 * Math.sin(t)]); }
    row.push([x, e + free * 1.25, z - free * 2.2]);
    // Under the link its rolled edge stays below the floor.
    const over = ctx.rings.link.coarse.reduce((p, q) => Math.abs(q.z - z) < Math.abs(p.z - z) ? q : p);
    if (Math.abs(x - over.x) < 2.2) for (const p of row) p[1] = Math.min(p[1], 5.5);
    rows.push(row);
  }
  put(loft(rows, null, false, false, true), soffit);
  put(loft(rows[0].slice(0, NZ + 1).map(([x, y, z]) => Array.from({ length: 15 }, (_, k) => { const t = k / 14 * Math.PI; return [x + 0.5 * Math.sin(t), y + 0.45 * (1 - Math.cos(t)), z]; }))), soffit);
  many(new T.BoxGeometry(0.62, 0.05, 0.09), m.glow, [[19.4, -18.4], [17, -19.4], [13.8, -17.8], [10.8, -17.2], [7.9, -16.9], [5, -17.4], [2, -17.7], [-1, -18.2], [19.2, -14.6], [16.2, -15.2], [12.9, -14.2], [9.6, -13.2], [15.2, -12], [11.6, -10.8], [-6, -18.8], [-10, -18.8], [-14, -18.6]]
    .map(([x, z]) => [x, height(x, z) + 0.012, z, 0.25]));
  // The high ceiling: the closed underside of the glass bowl, over the drive and the north entrance.
  // It stops at the walkways' inner skin, so that it never shows inside them.
  const outside = (x, z, by) => ["north", "south"].every(k => { const { coarse, half } = ctx.rings[k], p = coarse.reduce((q, v) => Math.hypot(v.x - x, v.z - z) < Math.hypot(q.x - x, q.z - z) ? v : q); return Math.hypot(p.x - x, p.z - z) > half(p.s) + by; });
  const free = (x, z) => outside(x, z, -0.2), clear = (x, z) => outside(x, z, -0.02);
  const hem = [[]];
  const bowl = new T.Shape(Array.from({ length: 144 }, (_, i) => {
    const [x, z] = tierSurfaceXY(1, i / 144, 8.85, -0.12); let f = 0.6;
    while (f < 1 && free(x * (f + 0.004), z * (f + 0.004))) f += 0.004;
    // Where nothing hides it, a hem of the same steel closes the edge up to the glass.
    if (f >= 1) { const [a, b] = tierSurfaceXY(1, i / 144, 9.24, 0.03), [c, d] = tierSurfaceXY(1, i / 144, 8.85, 0.02); if (clear(a, b)) hem.at(-1).push([[x, 8.76, z], [c, 8.78, d], [c + (a - c) * 0.3, 8.9, d + (b - d) * 0.3], [a, 9.24, b]]); else if (hem.at(-1).length) hem.push([]); } else if (hem.at(-1).length) hem.push([]);
    return new T.Vector2(x * Math.min(1, f), -z * Math.min(1, f));
  }));
  if (hem.length > 1 && hem[0].length && hem.at(-1).length) hem[0] = [...hem.pop(), ...hem[0]];
  const edge = m.recess.clone(); edge.side = T.DoubleSide; edge.onBeforeCompile = m.recess.onBeforeCompile; edge.customProgramCacheKey = m.recess.customProgramCacheKey;
  for (const rows of hem) if (rows.length > 1) put(loft(rows), edge);
  put(new T.ShapeGeometry(bowl).rotateX(-Math.PI / 2).translate(0, 8.76, 0), soffit);
  many(new T.BoxGeometry(0.8, 0.05, 0.1), m.glow, [[14, -3], [14.4, 1.5], [14, 6], [12.6, 10.5], [9, 15.4], [5, 16.2], [0, 16.4], [-5, 16.4], [11, 13.6], [12.4, -6.2]].map(([x, z]) => [x, 8.75, z, 0.8]));
};
