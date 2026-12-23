// The Henderson, close range: the drive under the tower, the curved glass lobby beside it and the
// stainless soffits above. Laid out from the photograph of 2024-09 taken on the south stairs
// (22.279939, 114.161994, looking N 10 deg E): the drive comes in from Murray Road, passes west of the
// lobby and turns round a cobbled circle in the south-west corner.
window.buildTheHendersonGroundLobby = function(ctx) {
  const { T, hk, groups, math, shared, kit, m, steel, plain, put, box, bar, many, strip } = ctx;
  const { plaza, podium } = groups, { smoothstep, tierSurfaceXY } = math, { reflections } = shared;
  const { path, loft, lines } = kit;

  // ---- Paving of the drive, painted in one piece: x 2..25.5, z -23.6..14
  const X0 = 2, X1 = 25.5, Z0 = -23.6, Z1 = 14, PX = 54;
  const island = [15.6, -18.7, 2.5];
  const driveTex = hk.canvas(Math.round((X1 - X0) * PX), Math.round((Z1 - Z0) * PX), (c, w, h) => {
    const r = hk.rng(909), X = x => (X1 - x) * PX, Z = z => (Z1 - z) * PX;
    c.clearRect(0, 0, w, h); // the setts of the site show beside the road
    // The carriageway: smaller setts, laid along the curve.
    const lane = path([[25.8, 7.6], [21.6, 5.4], [18, 1.8], [15.8, -3], [14.8, -8], [14.7, -12], [15.4, -16.4]], 0.115);
    const wide = s => 2.75 + 1.4 * (1 - smoothstep(2, 7, s)) + 2.6 * smoothstep(17, 26, s);
    // Mortar under the setts.
    c.fillStyle = "#6d6b67"; c.beginPath();
    for (const p of lane) c.lineTo(X(p.x + p.nx * wide(p.s)), Z(p.z + p.nz * wide(p.s)));
    for (const p of [...lane].reverse()) c.lineTo(X(p.x - p.nx * wide(p.s)), Z(p.z - p.nz * wide(p.s)));
    c.fill(); c.beginPath(); c.arc(X(island[0]), Z(island[1]), 5.2 * PX, 0, 7); c.fill();
    for (const p of lane) {
      const k = Math.floor(wide(p.s) / 0.17);
      for (let i = -k; i < k; i++) {
        const o = (i + 0.5 + (Math.round(p.s / 0.115) % 2) * 0.5) * 0.17, v = 118 + (r() - 0.5) * 26;
        c.save(); c.translate(X(p.x + p.nx * o), Z(p.z + p.nz * o)); c.rotate(Math.atan2(-p.nz, -p.nx));
        c.fillStyle = `rgb(${v},${v},${v - 3})`; c.fillRect(-4.4, -3, 8.4, 5.6); c.restore();
      }
    }
    // Rings of setts round the circle, a pale edge, and dark cobbles inside.
    const [ix, iz, ir] = island;
    for (let q = ir + 0.1; q < 5.2; q += 0.13) {
      const n = Math.floor(q * 34);
      for (let i = 0; i < n; i++) {
        const a = (i + r() * 0.15) / n * Math.PI * 2, x = ix + Math.cos(a) * q, z = iz + Math.sin(a) * q;
        if (z < Z0 + 0.2) continue;
        const v = (q < ir + 0.45 ? 176 : q > 4.4 && q < 4.7 ? 168 : 122) + (r() - 0.5) * 24;
        c.save(); c.translate(X(x), Z(z)); c.rotate(Math.atan2(-Math.sin(a), -Math.cos(a)) + Math.PI / 2);
        c.fillStyle = `rgb(${v},${v},${v - 3})`; c.fillRect(-4.6, -3.1, 9, 6); c.restore();
      }
    }
    c.save(); c.beginPath(); c.arc(X(ix), Z(iz), ir * PX, 0, 7); c.clip(); c.fillStyle = "#33312f"; c.fillRect(X(ix) - 200, Z(iz) - 200, 400, 400);
    for (let q = 4; q < ir * PX; q += 5.2) {
      const n = Math.round(q * Math.PI * 2 / 5.6);
      for (let i = 0; i < n; i++) {
        const a = (i + (r() - 0.5) * 0.3 + q) / n * Math.PI * 2, v = 74 + r() * 26;
        c.fillStyle = `rgb(${v},${v - 1},${v - 3})`; c.beginPath(); c.ellipse(X(ix) + Math.cos(a) * q, Z(iz) + Math.sin(a) * q, 2.1, 2.3, a, 0, 7); c.fill();
      }
    }
    c.restore();
    // Painted marks: the dashed line between the lanes, arrows, and the hatched nose before the circle.
    const at = s => lane.find(p => p.s >= s) ?? lane.at(-1);
    c.fillStyle = c.strokeStyle = "rgba(228,227,220,.86)"; c.lineWidth = 0.1 * PX;
    for (let s = 1; s < 21; s += 1.5) { const a = at(s), b = at(s + 0.8); c.beginPath(); c.moveTo(X(a.x), Z(a.z)); c.lineTo(X(b.x), Z(b.z)); c.stroke(); }
    const arrow = (s, o, dir) => {
      const p = at(s); c.save(); c.translate(X(p.x + p.nx * o), Z(p.z + p.nz * o)); c.rotate(Math.atan2(-p.nz, -p.nx) + (dir > 0 ? 0 : Math.PI)); const k = PX;
      c.beginPath(); c.moveTo(-0.07 * k, 0.9 * k); c.lineTo(-0.07 * k, -0.1 * k); c.lineTo(-0.26 * k, -0.1 * k); c.lineTo(0, -0.9 * k); c.lineTo(0.26 * k, -0.1 * k); c.lineTo(0.07 * k, -0.1 * k); c.lineTo(0.07 * k, 0.9 * k); c.closePath(); c.fill(); c.restore();
    };
    arrow(9, 1.7, 1); arrow(17, 2.2, 1); arrow(8, -1.7, -1); arrow(18.5, -2.4, -1);
    for (let i = 0; i < 9; i++) { const p = at(19.3 + i * 0.3), q = 0.12 + i * 0.16; c.lineWidth = 0.11 * PX; c.beginPath(); c.moveTo(X(p.x - p.nx * q), Z(p.z - p.nz * q)); c.lineTo(X(p.x + p.nx * q), Z(p.z + p.nz * q + 0.25)); c.stroke(); }
    // Tyre marks and damp patches.
    c.globalAlpha = 0.07; c.fillStyle = "#15140f";
    for (let i = 0; i < 90; i++) { const p = at(r() * 26), o = (r() - 0.5) * 5; c.beginPath(); c.ellipse(X(p.x + p.nx * o), Z(p.z + p.nz * o), 14 + r() * 40, 5 + r() * 12, r() * 3, 0, 7); c.fill(); }
  });
  driveTex.wrapS = driveTex.wrapT = T.ClampToEdgeWrapping; driveTex.anisotropy = 8;
  const drive = new T.Mesh(new T.PlaneGeometry(X1 - X0, Z1 - Z0).rotateX(-Math.PI / 2).rotateY(Math.PI).translate((X0 + X1) / 2, 0.03, (Z0 + Z1) / 2),
    new T.MeshStandardMaterial({ map: driveTex, roughness: 0.82, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -1 }));
  drive.receiveShadow = true; plaza.add(drive);
  // Little daylight reaches the paving under the tower: a soft shade that follows its outline.
  const shadeTex = hk.canvas(256, 256, (c, w, h) => {
    c.clearRect(0, 0, w, h); c.filter = "blur(9px)"; c.fillStyle = "rgba(14,16,20,.56)"; c.beginPath();
    for (let i = 0; i <= 64; i++) { const [x, z] = tierSurfaceXY(1, i / 64, 12, -1.5); c.lineTo((30 - x) / 60 * w, (30 - z) / 60 * h); }
    c.fill(); c.filter = "none";
  });
  const shade = new T.Mesh(new T.PlaneGeometry(60, 60).rotateX(-Math.PI / 2).rotateY(Math.PI).translate(0, 0.04, 0), new T.MeshBasicMaterial({ map: shadeTex, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 }));
  shade.renderOrder = 1; plaza.add(shade);

  // ---- The glass wall of the ground lobby. It ends in a black mullion and a steel jamb beside the bronze doors.
  const round = path(kit.ground, 0.3), GLASS_END = kit.nearest(round, 1.3, -15);
  const wall = round.filter(p => p.s <= GLASS_END + 1e-6), full = GLASS_END;
  const at = (line, s) => line.reduce((a, b) => Math.abs(b.s - s) < Math.abs(a.s - s) ? b : a);
  const doorAt = [[7.4, -6.2], [7.9, -3.7], [8.35, -1.2], [7.7, 10.2]].map(([x, z]) => kit.nearest(wall, x, z));
  const PANE = 1.42, uvs = material => { material.defines = { ...material.defines, USE_UV: "" }; return material; };
  const shader = (key, material, body, extra = {}, decl = "") => { hk.shader(uvs(material), key, body, { ...reflections.uniforms(), ...extra }, reflections.STREET + decl); return material; };
  // Clear glass, green where it is thick, that mirrors the soffit above and the street beyond it.
  const clear = (key, opacity, shine, under) => shader("hd-clear2-" + key, new T.MeshStandardMaterial({ color: 0x3d5648, roughness: 0.1, transparent: true, opacity, side: T.DoubleSide, forceSinglePass: true, depthWrite: false }), `
      vec3 mn=hdAxis(inverseTransformDirection(normal,viewMatrix)),ray=hdRay();
      float pane=hdHash(vec2(floor((vUv.x-.2)/${PANE.toFixed(2)}),3.));
      mn=normalize(mn+vec3(0.,(pane-.5)*.02,0.)+(vec3(hdValue(hkPos.xy*.9),0.,hdValue(hkPos.zy*.9+5.))-.5)*.03);
      float fres=.06+.94*pow(1.-abs(dot(mn,ray)),3.);
      vec3 r=reflect(ray,mn),seen=hdStreet(hkPos,r);
      ${under ? "seen=mix(seen,vec3(.27,.265,.25)*(.7+.6*hdValue(hkPos.xz*.5+r.xz*2.)),smoothstep(.02,.2,r.y));" : ""}
      vec3 body=vec3(.050,.095,.062)*(.85+.3*pane)*mix(.35,1.,hkStrength);
      diffuseColor.a=clamp(${opacity.toFixed(2)}+fres*${shine.toFixed(2)},0.,.95);
      outgoingLight=mix(body,seen*hkStrength,clamp(fres*${shine.toFixed(2)}/diffuseColor.a,0.,1.));`);
  const clearGlass = clear("ground", 0.3, 0.8, true), upperGlass = clear("upper", 0.42, 0.9, false);
  const glassMesh = new T.Mesh(strip(wall, 0, 0.05, 0, 4.42), clearGlass);
  glassMesh.renderOrder = 2; podium.add(glassMesh);
  // Black silicone joints; the fins behind are clear and all but vanish.
  for (let s = 0.2; s < full - 0.5; s += PANE) {
    const p = at(wall, s), turn = -Math.atan2(p.nz, p.nx);
    put(box(0.02, 4.4, 0.022, p.x, 2.24, p.z, turn), m.dark, podium, false);
  }
  put(strip(wall, 0.03, 0.02, 0.03, 0.07), m.dark, podium, false);
  put(strip(wall, 0.03, 0.07, -0.03, 0.07), m.dark, podium, false);
  put(strip(wall, 0.05, 4.4, 0.05, 4.62), m.dark, podium, false);
  // A band of pale stone along the glass, washed by warm light from its foot.
  const footlight = shader("hd-footlight-v1", new T.MeshStandardMaterial({ color: 0x8f887e, roughness: 0.7, side: T.DoubleSide }), `
    float fu=vUv.x,fd=1.25-vUv.y,fw=max(fwidth(fu),1e-4);
    float fj=1.-.45*(1.-smoothstep(.004,.01+fw,abs(fract(fu/1.2)-.5)*1.2))*.012/(.012+fw*.5);
    vec3 fs=vec3(.40,.365,.32)*(.92+.16*hdHash(vec2(floor(fu/1.2+.5),2.)))*(.95+.1*hdValue(hkPos.xz*9.))*fj;
    outgoingLight=fs*(vec3(.42,.38,.34)*mix(.3,1.,hkStrength)+vec3(1.45,.72,.26)*(.16+.85*exp(-fd*1.9)));`);
  put(strip(round.filter(p => p.s < GLASS_END + 1), 1.25, 0.05, 0, 0.055), footlight, plaza);
  put(strip(round.filter(p => p.s < GLASS_END + 1), 1.29, 0.05, 1.25, 0.052), m.dark, plaza);
  // Framed double doors, slim and deep, set in the line of the glass, with long pulls.
  const darkSteel = plain(0x4e5050, 0.35, 0.25);
  for (const s of doorAt) {
    const p = at(wall, s), turn = -Math.atan2(p.nz, p.nx) + Math.PI / 2;
    const off = (dx, y, dn, w, h, d, mat) => put(box(w, h, d, p.x + Math.cos(turn) * dx + p.nx * dn, y, p.z - Math.sin(turn) * dx + p.nz * dn, turn), mat);
    for (const dx of [-1.07, 1.07]) off(dx, 1.38, -0.06, 0.06, 2.72, 0.3, darkSteel);
    off(0, 2.73, -0.06, 2.2, 0.06, 0.3, darkSteel);
    off(0, 2.64, 0.0, 2.08, 0.05, 0.05, darkSteel); off(0, 0.1, 0.0, 2.08, 0.08, 0.05, darkSteel);
    off(0, 1.35, 0.0, 0.018, 2.6, 0.04, m.dark);
    for (const dx of [-0.09, 0.09]) off(dx, 1.25, 0.09, 0.03, 1.5, 0.03, m.lip);
    off(0, 0.062, 0.7, 2.0, 0.012, 1.1, m.dark);
  }

  // ---- Inside: polished pale stone, a wall of tall green-gold folds, the reception desk
  const plan = new T.Shape([...round.map(p => new T.Vector2(p.x, -p.z)), new T.Vector2(-3, 17.2), new T.Vector2(-18.4, 17.2)]);
  const flat = (shape, y) => { const g = new T.ShapeGeometry(shape, 6); g.rotateX(-Math.PI / 2).translate(0, y, 0); return g; };
  const FOLD = `
    // Satin green-gold metal: soft upright glints that slide over each fold.
    vec3 hdFold(float turn,float along,float y){
      float g=hdValue(vec2(turn*2.6+along*.13,1.7)),k=hdValue(vec2(along*2.2,y*.35));
      vec3 c=mix(vec3(.150,.185,.130),vec3(.235,.225,.135),smoothstep(.35,.7,hdValue(vec2(along*.33,8.))));
      c*=.40+1.2*smoothstep(.28,.85,g)+.18*k;
      return c*mix(.62,1.08,smoothstep(0.,3.2,y));
    }`;
  const floorMat = shader("hd-lobby-floor2", new T.MeshStandardMaterial({ color: 0xa8a49b, roughness: 0.25, side: T.DoubleSide }), `
    vec3 ray=hdRay(),r=reflect(ray,vec3(0.,sign(-ray.y),0.));
    vec2 p=hkPos.xz;
    vec3 mb=hdMarble(p,vec2(1.5,.9)),stone=mix(vec3(.42,.41,.385)*mb.x,vec3(.25,.245,.235),mb.y*.55)*(1.-.35*mb.z);
    // Mirror the folded wall (close to a cylinder), the lit ceiling, or the street outside.
    vec2 o=p-vec2(-9.6,.4);float A=max(dot(r.xz,r.xz),1e-5),B=dot(o,r.xz),C=dot(o,o)-148.,D=B*B-A*C;
    vec3 seen=vec3(.30,.27,.22);
    float t=(-B-sqrt(max(D,0.)))/A;
    if(D>0.&&t>0.&&t*r.y<4.3){vec2 h=o+r.xz*t;float a=atan(h.x,h.y);seen=hdFold(a*3.+atan(r.x,r.z),a*12.2,t*r.y);}
    else if(r.x>.25&&r.y<.35)seen=hdStreet(hkPos,r)*hkStrength*.8;
    float f=.10+.72*pow(1.-abs(ray.y),3.);
    outgoingLight=mix(stone*.55*hdLit,seen*.6,f);`, { hdLit: { value: 1 } }, FOLD + shared.MARBLE + "uniform float hdLit;");
  // Drawn in front of the soft shade that lies over the paving.
  for (const material of [floorMat, footlight]) { material.polygonOffset = true; material.polygonOffsetFactor = -8; material.polygonOffsetUnits = -8; }
  put(flat(plan, 0.05), floorMat, podium, false);
  const flute = path([[-3.4, -14.6], [-1.6, -11.6], [0.3, -8.8], [1.6, -5], [2.2, 0], [2.0, 5], [0.2, 8], [-4, 9.4], [-10, 9.6], [-17, 9]], 0.1);
  const foldMat = shader("hd-greengold-v1", new T.MeshStandardMaterial({ color: 0x5c6040, roughness: 0.3, metalness: 0.5, side: T.DoubleSide }), `
    vec3 mn=hdAxis(inverseTransformDirection(normal,viewMatrix)),ray=hdRay(),r=reflect(ray,mn);
    vec3 c=hdFold(atan(r.x,r.z),vUv.x,hkPos.y);
    c+=vec3(.34,.31,.18)*pow(max(dot(normalize(vec3(r.x,0.,r.z)+1e-4),vec3(.78,0.,-.62)),0.),14.);
    // Pale daylight falls down the folds from the head; a fine lozenge etch.
    c+=vec3(.20,.22,.15)*smoothstep(2.6,4.4,hkPos.y)*(.35+.65*hdValue(vec2(vUv.x*1.9,3.)));
    vec2 z=vec2(vUv.x+hkPos.y*.55,vUv.x-hkPos.y*.55)/.46,zd=abs(fract(z)-.5),zw=fwidth(z);
    c*=1.+.05*(max(smoothstep(.42,.5,zd.x),smoothstep(.42,.5,zd.y))-.4)*(1.-smoothstep(.15,.6,max(zw.x,zw.y)));
    c*=mix(1.,.72,smoothstep(.2,0.,hkPos.y));
    outgoingLight=c*c*1.25+c*.10;`, {}, FOLD);
  // Convex folds 2.6 m wide that lean out into the ceiling at the head.
  const heads = [[4.44, 1.05], [4.40, 0.72], [4.26, 0.42], [4.0, 0.2], [3.6, 0.06], [3, 0], [1.5, 0], [0.05, 0]];
  put(loft(flute.map(p => { const o = 0.52 * Math.pow(Math.abs(Math.sin(p.s * Math.PI / 2.6)), 0.45); return heads.map(([y, lean]) => [p.x - p.nx * (o + lean), y, p.z - p.nz * (o + lean)]); }), flute.map(p => p.s)), foldMat, podium, false);
  const lobbyCeiling = shader("hd-lobby-ceiling", new T.MeshStandardMaterial({ color: 0x9a9284, roughness: 0.9, side: T.DoubleSide }), `
    outgoingLight=vec3(.125,.12,.092)*(.85+.3*hdValue(hkPos.xz*.25));`);
  put(flat(plan, 4.445), lobbyCeiling, podium, false);
  const lamps = [];
  for (let x = -12; x <= 7; x += 1.9) for (let z = -12.5; z <= 12; z += 1.9) {
    const q = wall.reduce((a, b) => Math.hypot(b.x - x, b.z - z) < Math.hypot(a.x - x, a.z - z) ? b : a);
    if ((x - q.x) * q.nx + (z - q.z) * q.nz < -0.7) lamps.push([x, 4.43, z]);
  }
  many(new T.CylinderGeometry(0.06, 0.06, 0.02, 12), m.glow, lamps);
  // Counters and benches cut from pale stone: rounded in plan and along every edge.
  const paleStone = shader("hd-lobby-stone", new T.MeshStandardMaterial({ color: 0xa9a49a, roughness: 0.35, side: T.DoubleSide }), `
    vec3 mn=hdAxis(inverseTransformDirection(normal,viewMatrix));
    float v=hdValue(hkPos.xz*3.+hkPos.y*2.),w=1.-smoothstep(0.,.08,abs(hdValue(hkPos.zy*2.1+v)-.5));
    outgoingLight=vec3(.33,.31,.275)*(.52+.42*max(mn.y,0.)+.18*max(mn.x,0.))*(.94+.1*v)*(1.-.12*w);`);
  const rounded = (points, half, h, y = 0.05, bevel = 0.06) => {
    const line = path(points, 0.18), outline = [...line.map(p => [p.x + p.nx * half, p.z + p.nz * half])], cap = (p, sign) => { for (let i = 1; i < 8; i++) { const a = Math.PI * i / 8, tx = p.nz * sign, tz = -p.nx * sign; outline.push([p.x + sign * p.nx * half * Math.cos(a) + tx * half * Math.sin(a), p.z + sign * p.nz * half * Math.cos(a) + tz * half * Math.sin(a)]); } };
    cap(line.at(-1), 1); for (const p of [...line].reverse()) outline.push([p.x - p.nx * half, p.z - p.nz * half]); cap(line[0], -1);
    return new T.ExtrudeGeometry(new T.Shape(outline.map(([x, z]) => new T.Vector2(x, -z))), { depth: h - bevel * 2, bevelEnabled: true, bevelSize: bevel, bevelThickness: bevel, bevelSegments: 3, curveSegments: 4 }).rotateX(-Math.PI / 2).translate(0, y + bevel, 0);
  };
  put(rounded([[3.7, -8.2], [4.5, -6.2], [4.8, -4]], 0.3, 1.05), paleStone);
  for (const line of [[[4.9, 1.4], [5.05, 2.4], [4.95, 3.4]], [[4.9, 4.4], [4.8, 5.4], [4.5, 6.3]], [[1.6, -11.6], [2.4, -11], [3, -10.2]]]) put(rounded(line, 0.24, 0.42), paleStone);

  // ---- South end: steel jamb, two bronze leaves with long bowed pulls, a fern trough over their head,
  // and a wall of brushed gold-brown metal round them (2024-09).
  const DX = 0.45, Z_IN = -15.0, Z_OUT = -18.0;
  const bronze = (key, base, extra) => shader("hd-bronze-" + key, new T.MeshStandardMaterial({ color: 0x5a4630, roughness: 0.35, metalness: 0.6, side: T.DoubleSide }), `
    vec3 mn=hdAxis(inverseTransformDirection(normal,viewMatrix)),ray=hdRay(),r=reflect(ray,mn);
    vec3 mir=hdStreet(hkPos,normalize(r+vec3(0.,.12,0.)))*.5+hdStreet(hkPos,normalize(r-vec3(0.,.12,0.)))*.5;
    float k=.6+.5*smoothstep(-.4,.5,mn.x)+.25*(hdValue(vec2(hkPos.z*.9+hkPos.x*.9,hkPos.y*.6))-.5);
    vec3 c=${base}*k*mix(.45,1.,hkStrength)+mir*vec3(.30,.235,.15)*hkStrength*.45;
    ${extra}
    outgoingLight=c*.34;`);
  const leaf = bronze("leaf", "vec3(.235,.185,.125)", "c*=.98+.04*hdHash(floor(vec2(hkPos.z*60.,hkPos.y*2.)));");
  const grain = bronze("grain", "vec3(.26,.185,.095)", "c*=.78+.44*(hdValue(vec2(hkPos.x*.25+hkPos.z*.25,hkPos.y*26.))*.6+hdValue(vec2(hkPos.x+hkPos.z,hkPos.y*9.))*.4);");
  const e = at(wall, GLASS_END), endTurn = -Math.atan2(e.nz, e.nx);
  put(box(0.24, 4.42, 0.16, e.x, 2.23, e.z, endTurn), m.dark);
  const jamb = steel("jamb", 9, [2.75], { tint: [0.5, 0.495, 0.48], blur: 0.16 });
  put(loft([[e.x, e.z + 0.02], [e.x - 0.28, e.z - 0.03], [DX + 0.16, Z_IN - 0.1], [DX + 0.06, Z_IN - 0.18], [DX + 0.06, Z_IN - 0.42]].map(([x, z]) => [[x, 4.6, z], [x, 0.03, z]]), [0, 0.28, 0.6, 0.72, 0.96]), jamb);
  // Behind the doors: the box they stand in, closed towards the lobby.
  put(loft([[DX - 0.2, Z_IN - 0.4], [DX - 0.2, Z_OUT]].map(([x, z]) => [[x, 4.6, z], [x, 0.03, z]])), grain);
  put(loft([[DX + 0.06, Z_OUT], [-3.05, Z_OUT], [-3.05, -17.3]].map(([x, z]) => [[x, 4.6, z], [x, 0.03, z]])), grain);
  put(strip(round.filter(p => p.s >= GLASS_END - 0.15), -0.03, 0.05, -0.03, 4.45), grain, podium, false);
  put(box(0.3, 4.55, 0.14, DX - 0.09, 2.3, Z_OUT + 0.07), jamb);
  for (const z of [-16.03, -17.23]) put(box(0.06, 2.62, 1.17, DX, 1.36, z), leaf);
  put(box(0.05, 2.62, 0.02, DX - 0.01, 1.36, -16.63), m.dark);
  put(box(0.05, 4.5, 0.04, DX - 0.16, 2.3, -15.42), m.dark);
  put(box(0.1, 0.05, 2.42, DX, 2.69, -16.63), m.lip);
  for (const side of [-1, 1]) {
    const z = -16.63 + side * 0.13;
    put(bar(Array.from({ length: 9 }, (_, i) => { const t = i / 8 * 2 - 1; return [DX + 0.03 + 0.1 * Math.sqrt(1 - Math.min(1, Math.abs(t)) ** 6), 1.3 + t * 0.62, z]; }), 0.021, 8), darkSteel);
  }
  // Trough with ferns above the head rail.
  put(box(0.42, 0.24, 2.46, DX + 0.02, 2.84, -16.63), jamb);
  {
    const r = hk.rng(77), pos = [], col = [];
    for (let i = 0; i < 26; i++) {
      const bx = DX + 0.05 + (r() - 0.5) * 0.2, bz = -15.5 - r() * 2.26, a = r() * Math.PI * 2, reach = 0.35 + r() * 0.35, rise = 0.18 + r() * 0.25, k = 0.7 + r() * 0.6;
      const tip = t => [bx + Math.cos(a) * reach * t, 2.95 + rise * Math.sin(t * 2.3), bz + Math.sin(a) * reach * t];
      for (let n = 1; n < 12; n++) for (const side of [-1, 1]) {
        const t = n / 12, p = tip(t), q = tip(t + 0.075), w = side * 0.13 * Math.sin(Math.PI * Math.min(1, t * 0.85 + 0.15));
        pos.push(...p, ...q, q[0] - Math.sin(a) * w, q[1] - 0.03, q[2] + Math.cos(a) * w); for (let j = 0; j < 3; j++) col.push(0.08 * k, 0.17 * k, 0.035 * k);
      }
    }
    const g = new T.BufferGeometry(); g.setAttribute("position", new T.Float32BufferAttribute(pos, 3)); g.setAttribute("color", new T.Float32BufferAttribute(col, 3)); g.computeVertexNormals();
    podium.add(new T.Mesh(g, new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.8, side: T.DoubleSide })));
  }

  // ---- Building core and the dark service wall on the east
  const corePanel = steel("core", 1.5, [2.4, 4.8], { tint: [0.3, 0.31, 0.32], blur: 0.2 });
  put(loft([[-18.62, 12.8], [-18.62, -17.4]].map(([x, z]) => [[x, 8.8, z], [x, 0.02, z]]), [0, 30.2]), corePanel);
  put(loft([-18.62, -5.2].map(x => [[x, 8.72, 12.9], [x, 0.02, 12.9]]), [0, 13.4]), corePanel);
  // The south face beside the gold wall: steel panels on a granite foot, louvres and two flush service doors.
  put(loft([-18.62, -3.05].map(x => [[x, 4.6, -17.35], [x, 0.02, -17.35]]), [0, 15.6]), corePanel);
  put(box(15.5, 0.42, 0.2, -10.8, 0.23, -17.42), ctx.granite());
  for (const x of [-15.3, -7.0]) {
    put(box(3.6, 1.3, 0.1, x, 3.45, -17.4), m.dark);
    many(new T.BoxGeometry(3.5, 0.03, 0.1).rotateX(0.5), m.column, Array.from({ length: 14 }, (_, i) => [x, 2.88 + i * 0.09, -17.48]));
  }
  for (const x of [-11.7, -10.6]) {
    put(box(1.02, 2.3, 0.05, x, 1.2, -17.45), plain(0x55585a, 0.45, 0.5)); put(box(0.04, 0.34, 0.06, x + (x < -11 ? 0.38 : -0.38), 1.1, -17.5), m.lip);
  }

  // ---- Second-floor lobby glass, set back over the ground lobby, with its slab edge and lit rooms
  const up = path(kit.ground, 0.8), upper = new T.Mesh(strip(up, -0.55, 4.95, -0.55, 8.72), upperGlass);
  upper.renderOrder = 1; podium.add(upper);
  put(loft(up.map(p => [[p.x + 0.12 * p.nx, 4.6, p.z + 0.12 * p.nz], [p.x + 0.2 * p.nx, 4.78, p.z + 0.2 * p.nz], [p.x + 0.1 * p.nx, 4.95, p.z + 0.1 * p.nz], [p.x - 3 * p.nx, 4.97, p.z - 3 * p.nz]]), up.map(p => p.s)), m.lip);
  put(strip(up, -3.6, 4.97, -3.6, 8.72), foldMat, podium, false);
  put(strip(up, -0.6, 4.98, -3.6, 4.98), floorMat, podium, false);
  for (let s = 0.4; s < up.at(-1).s; s += 1.6) { const p = up.find(q => q.s >= s); if (p) put(box(0.12, 3.76, 0.05, p.x - 0.55 * p.nx, 6.84, p.z - 0.55 * p.nz, -Math.atan2(p.nz, p.nx)), m.dark, podium, false); }

  // ---- Soffits. The low one flows from the walkway over the drive's turning circle to the lobby glass and
  // rises in a rounded lip where the space opens up to the bowl (2024-09 and 2025-08-27).
  const soffit = reflections.steel(new T.MeshStandardMaterial({ color: 0x3c3e40, map: ctx.white, roughness: 0.35, metalness: 0.85, side: T.DoubleSide }), {
    tint: [0.52, 0.515, 0.5], blur: 0.05, wave: 0.16, key: "podium-soffit", body: `
    // Everything below is mirrored: paving close by, warm light from the lobby on its side.
    vec3 rr=reflect(ray,mn);
    float gd=clamp(1.-hkPos.y/9.,0.,1.);
    float lob=smoothstep(13.,5.,hkPos.x)*smoothstep(-19.,-13.,hkPos.z);
    mir=mix(mir,vec3(.27,.26,.245)+.1*hdValue(rr.xz*7.+hkPos.xz*.6),.45*smoothstep(-.05,-.5,rr.y));
    mir+=vec3(.34,.2,.075)*lob*.6;
    mir=mix(mir,vec3(.09,.13,.045),.55*smoothstep(.45,.75,hdValue(vec2(rr.x*5.,rr.z*3.)+2.))*smoothstep(.12,-.12,rr.y)*smoothstep(-.6,-.2,rr.y));
    mir=mix(mir,mix(vec3(.60,.66,.70),vec3(.12,.19,.06),smoothstep(.35,.7,hdValue(hkPos.zx*vec2(.55,.12)+9.))),
      .45*(1.-lob)*smoothstep(-.55,-.95,mn.y)*smoothstep(.45,.75,hdValue(vec2(hkPos.x*.16+hkPos.z*.3,hkPos.z*.85-hkPos.x*.1))));
    mir*=.88;
    // Curving joints, about three metres apart.
    vec2 jq=vec2(hkPos.x+1.3*sin(hkPos.z*.22),hkPos.z+1.1*sin(hkPos.x*.25+1.));
    float jw=max(max(fwidth(jq.x),fwidth(jq.y)),1e-4);
    vec2 jd=abs(fract(jq/vec2(3.,2.6)+.5)-.5)*vec2(3.,2.6);
    mir*=.95+.1*hdHash(floor(jq/vec2(3.,2.6)+.5));
    mir*=1.-.85*(1.-smoothstep(.011,.016+jw,min(jd.x,jd.y)))*.026/(.026+jw);` });
  const rows = [], NX = 56, NZ = 26;
  const southEdge = x => -20.4 - 2.2 * smoothstep(14, 21.6, x);
  const northEdge = x => x > 7.4 ? -8.4 - 3 * smoothstep(12, 21.6, x) ** 2 : x > -2.6 ? kitEdge(x) : -17.2;
  // The sheet starts hidden above the belly of the walkway, then sags towards the drive.
  const soffitY = (x, z) => {
    const free = smoothstep(7.2, 8.2, x), away = smoothstep(1.4, 5, z - southEdge(x));
    return 4.54 - away * (0.5 * free * Math.exp(-(((x - 14) / 5) ** 2) - ((z + 13) / 3.4) ** 2) + 0.05 * (1 + Math.sin(x * 0.5)));
  };
  function kitEdge(x) { let z = -14.4; for (const p of wall) if (p.z < -4 && Math.abs(p.x - x) < 0.25) z = p.z + 0.3; return z; }
  for (let i = 0; i <= NX; i++) {
    const x = 21.6 - 40.4 * i / NX, a = southEdge(x), b = northEdge(x), row = [], free = smoothstep(7.2, 8.2, x);
    for (let j = 0; j <= NZ; j++) {
      const z = a + (b - a) * j / NZ; row.push([x, soffitY(x, z), z]);
    }
    const e = row.at(-1)[1], z = row.at(-1)[2];
    for (let k = 1; k <= 8; k++) { const t = k / 8 * Math.PI * 0.94; row.push([x, e + free * 0.62 * (1 - Math.cos(t)) , z + free * 0.72 * Math.sin(t)]); }
    row.push([x, e + free * 1.25, z - free * 2.2]);
    rows.push(row);
  }
  put(loft(rows), soffit);
  put(loft(rows[0].slice(0, NZ + 1).map(([x, y, z]) => Array.from({ length: 9 }, (_, k) => { const t = k / 8 * Math.PI; return [x + 0.5 * Math.sin(t), y + 0.45 * (1 - Math.cos(t)), z]; }))), soffit);
  const slots = [];
  for (const [x, z] of [[19.4, -18.4], [17, -19.4], [13.8, -17.8], [10.8, -17.2], [7.9, -16.9], [5, -17.4], [2, -17.7], [-1, -18.2], [19.2, -14.6], [16.2, -15.2], [12.9, -14.2], [9.6, -13.2], [15.2, -12], [11.6, -10.8], [-6, -18.8], [-10, -18.8], [-14, -18.6]]) {
    slots.push([x, soffitY(x, z) - 0.02, z, 0.25]);
  }
  many(new T.BoxGeometry(0.62, 0.05, 0.09), m.glow, slots);
  // The high soffit: the closed underside of the glass bowl, over the drive and the north entrance.
  const ringAt = (y, out, n = 96) => Array.from({ length: n }, (_, i) => tierSurfaceXY(1, i / n, y, out));
  put(flat(new T.Shape(ringAt(8.85, -0.12).map(([x, z]) => new T.Vector2(x, -z))), 8.76), soffit);
  const high = [];
  for (const [x, z] of [[14, -3], [14.4, 1.5], [14, 6], [12.6, 10.5], [9, 15.4], [5, 16.2], [0, 16.4], [-5, 16.4], [11, 13.6], [12.4, -6.2]]) high.push([x, 8.73, z, 0.8]);
  many(new T.BoxGeometry(0.8, 0.05, 0.1), m.glow, high);

  // ---- Dark piers beside the drive
  const pierMat = steel("pier", 9, [], { tint: [0.24, 0.25, 0.265], blur: 0.2 });
  const pier = (x, z, w, d, y1, turn) => put(new T.ExtrudeGeometry(ctx.kitRound(w, d, 0.32), { depth: y1, bevelEnabled: false, curveSegments: 5 }).rotateX(-Math.PI / 2).rotateY(turn).translate(x, 0.02, z), pierMat);
  pier(20.3, -13.8, 1.4, 2.4, 4.7, 0); pier(18.95, -4.8, 1.2, 2.1, 11.6, 0); pier(18.9, 11, 1.2, 2.1, 11.4, 0);
  pier(-13.2, 16.9, 1.2, 1.2, 8.8, 0);

  // ---- The enclosed escalator climbing west from the garden entrance to the third floor (2024-09, 2025-08-27)
  {
    const [x0, x1, z] = [-5.2, 9.4, 15.9], rows = [], us = [];
    for (let i = 0; i <= 14; i++) {
      const f = i / 14, x = x0 + (x1 - x0) * f, y = 0.05 + 9.0 * f, row = [];
      for (let k = 0; k <= 16; k++) { const a = k / 16 * Math.PI * 2 + Math.PI / 4, e = 0.42; row.push([x, Math.max(0.03, y + 0.35 + 1.05 * Math.sign(Math.sin(a)) * Math.abs(Math.sin(a)) ** e), z + 1.15 * Math.sign(Math.cos(a)) * Math.abs(Math.cos(a)) ** e]); }
      rows.push(row); us.push(f * 17);
    }
    // Closed belly; the upper half of the tube is glass-sided at the foot.
    put(loft(rows.map(r => r.slice(6, 15)), us), soffitTrim());
    for (const dz of [-1.12, 1.12]) {
      put(loft(rows.map((r, i) => { const x = x0 + (x1 - x0) * i / 14, y = 0.05 + 9.0 * i / 14; return [[x, y + 0.2, z + dz], [x, Math.min(8.75, y + 1.25), z + dz]]; }), us), shared.glassRailMat, podium, false);
      put(bar(rows.map((r, i) => [x0 + (x1 - x0) * i / 14, Math.min(8.75, 0.05 + 9.0 * i / 14 + 1.28), z + dz]), 0.045), m.dark);
      put(loft(rows.map((r, i) => { const x = x0 + (x1 - x0) * i / 14, y = 0.05 + 9.0 * i / 14; return [[x, y + 0.24, z + dz * 0.93], [x, y + 0.3, z + dz * 0.93]]; })), m.glow, podium, false);
    }
    const steps = [];
    for (let i = 0; i < 40; i++) { const f = (i + 0.5) / 40; steps.push([x0 + (x1 - x0) * f, 0.13 + 9.0 * f, z - 0.55], [x0 + (x1 - x0) * f, 0.13 + 9.0 * f, z + 0.55]); }
    many(new T.BoxGeometry(0.36, 0.2, 0.95), m.dark, steps);
    put(box(1.6, 0.03, 2.3, x0 - 0.7, 0.05, z), m.lip);
  }
  function soffitTrim() { return ctx.m.trim ??= steel("trim", 1.9, [1.6], { tint: [0.6, 0.585, 0.56] }); }

  // ---- Flat lamp posts along the glass, black on the side that faces the drive
  const posts = [[5.6, -14.6], [8.0, -11.0], [9.1, -7.6], [9.9, -1.2], [10.2, 4], [2.6, -16.4]].map(([x, z]) => { const p = at(round, kit.nearest(round, x, z)); return [p.x + p.nx * 1.15, 0.03, p.z + p.nz * 1.15, -Math.atan2(p.nz, p.nx)]; });
  many(new T.BoxGeometry(0.075, 1.0, 0.17).translate(0, 0.5, 0), m.lip, posts, plaza, true);
  many(new T.BoxGeometry(0.012, 0.62, 0.145).translate(0.04, 0.66, 0), m.dark, posts, plaza);
  many(new T.BoxGeometry(0.012, 0.05, 0.12).translate(0.045, 0.88, 0), m.glow, posts, plaza);

  return { setNight() {} };
};
