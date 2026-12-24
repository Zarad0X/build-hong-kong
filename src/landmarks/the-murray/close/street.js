/* 香港美利酒店近景街道：花園道與紅棉路（斜路只在單體檢視鋪設，地圖上保持平地）、行人路、欄杆、
 * 花崗石私家路、梯級、有蓋行人橋和路牌。
 * Streets, close range. On the map the ground stays flat, so the two climbing roads are laid only in the
 * viewer; walls, railings and signs are the same in both. Kerb lines: Lands Department map. Markings and
 * signs: photographs of May 2020 and May 2026 (Cotton Tree Drive), January 2021 (Garden Road), July 2018. */
window.buildTheMurrayStreet = C => {
  const {T, hk, m, K, gGround, gSignage, addBox, addCyl, H, plants, detail} = C, PI = Math.PI, viewer = detail !== "mapExterior";
  const std = (color, roughness = .8, metalness = 0, extra = {}) => new T.MeshStandardMaterial({color, roughness, metalness, ...extra});
  const {white} = C.street, road = window.HK_PROPS.roadside({hk, group: gGround, seed: "the-murray"}), P = .13;
  // The service lane beside Garden Road climbs with the street and joins its pavement at the upper end (July 2018).
  const L = x => { const k = Math.min(1, Math.max(0, (x + 7) / 16)); return Math.max(0, H(x) - .42 * k + (H(x) > .01 ? .10 * (1 - k) : 0)); };
  const up = (x, z) => H(x), kerbTop = (x, z) => H(x) + P;

  // ---- Asphalt. u runs along the road and v across it, both in metres, so lanes and lines follow every bend.
  const N = `
    float rH(vec2 p){vec3 a=fract(p.xyx*vec3(.1031,.103,.0973));a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
    float rV(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(rH(i),rH(i+vec2(1.,0.)),f.x),mix(rH(i+vec2(0.,1.)),rH(i+vec2(1.,1.)),f.x),f.y);}
    float rBar(float d,float w,float fw){return (1.-smoothstep(w-fw*.6,w+fw*.6,abs(d)))*min(1.,w*2./fw+.1);}`;
  const fade = (a, b) => `diffuseColor.a*=smoothstep(-62.,-50.,hkPos.x)*(1.-smoothstep(${a.toFixed(1)},${b.toFixed(1)},hkPos.x));`, FADE = fade(44, 56), LONG = fade(60, 72);
  const asphalt = (key, lane, first, marks, end = FADE) => {
    const s = new T.MeshStandardMaterial({color: 0xffffff, map: white, roughness: .94, transparent: true});
    hk.shader(s, "murray-road-" + key, `
      vec2 w=vMapUv;float fw=max(length(fwidth(hkPos.xz))*.7,1e-4),near=1.-smoothstep(.004,.03,fw);
      float lum=dot(outgoingLight,vec3(.3,.55,.15))/max(dot(diffuseColor.rgb,vec3(.3,.55,.15)),.01);
      vec3 c=mix(vec3(.080,.077,.075),vec3(.104,.100,.096),rV(w*vec2(.12,.35))*.6+rV(w*.9)*.4);
      c*=1.+near*(.32*(rH(floor(w*140.))-.5)+.26*(rV(w*64.)-.5));
      float l=(w.y-${first.toFixed(2)})/${lane.toFixed(2)},t=abs(fract(l)-.5);c*=1.-.15*exp(-pow((t-.24)*9.,2.))+.05*exp(-pow(t*7.,2.));
      vec2 g=vec2(w.x/13.,l),i=floor(g),q=fract(g);float has=step(.70,rH(i+5.)),far=.15+.7*rH(i+7.);
      float cut=has*step(.1,q.x)*step(q.x,far+.1)*step(.12,q.y)*step(q.y,.80);c*=mix(1.,mix(.72,1.18,rH(i+9.)),cut);
      float crack=abs(rV(w*vec2(.6,.8)+rV(w*3.)*.35)-.5);c*=1.-.4*near*(1.-smoothstep(.002,.007+fw*.5,crack))*smoothstep(.45,.7,rV(w*.2+20.));
      c*=1.-.10*smoothstep(.6,.95,rV(vec2(w.x*.3,w.y*2.4)+8.));
      float wh=0.,ye=0.;${marks}
      float worn=smoothstep(.60,.86,rV(w*7.)*.5+rV(w*29.)*.34+rV(w*2.1)*.3);
      c=mix(c,vec3(.50,.50,.475)*(.86+.2*rV(w*3.)),wh*(1.-.75*worn));c=mix(c,vec3(.52,.33,.045)*(.86+.2*rV(w*3.)),ye*(1.-.7*worn));
      outgoingLight=c*lum;${end}`, {}, N);
    return s;
  };
  const paveKerb = (inner, outer, back) => {
    // The kerb stone stands on the road side of `outer`.
    K.drape(gGround, m.pave, inner, outer, kerbTop, {across: 1, step: 4});
    K.wall(gGround, m.kerb, back ? [...outer].reverse() : outer, (x, z) => H(x) - .05, kerbTop, .3);
  };
  // Both kerbs of Cotton Tree Drive, from the Lands Department map; and Garden Road, which runs straight.
  const cN = [[-52.6, 5.9], [-45.4, 12.2], [-35.8, 21], [-24, 31.7], [-12.8, 39.5], [1.3, 46.4], [11.4, 50.5], [21.5, 52.9], [29, 54.8], [44, 57.6], [58, 59.4]];
  const cS = [[-72, 8.5], [-49, 28.8], [-28.6, 48.3], [-21.5, 54.7], [-8.4, 60.4], [1.7, 64.2], [21.8, 69.2], [41.9, 71.3], [62, 73.9]];
  const gN = [[72, -32.45], [-62, -32.45]], gS = [[72, -46.6], [-62, -46.6]];
  C.kerbs = {cN, cS};
  if (viewer) {
    const n = 40, a = K.resample(cN, n), b = K.resample(cS, n);
    // Cotton Tree Drive, May 2020: four lanes and a bus bay, short dashes beside the outer ones, double white where the lane joins, double yellow kerbs.
    K.drape(gGround, asphalt("cotton", 3.15, .4, `
      for(int k=2;k<=3;k++){float d=w.y-.4-3.15*float(k);wh=max(wh,rBar(d,.06,fw)*step(fract(w.x/6.),.40));}
      wh=max(wh,max(rBar(w.y-3.55,.05,fw),rBar(w.y-13.,.05,fw))*step(fract(w.x/1.9),.5)*(1.-step(30.,hkPos.x)));
      ye=max(rBar(w.y-.30,.05,fw),rBar(w.y-.52,.05,fw))*step(hkPos.x,28.);wh=max(wh,max(rBar(w.y-.28,.06,fw),rBar(w.y-.58,.06,fw))*step(28.,hkPos.x)*step(hkPos.x,45.));`), a, b, up, {across: 10, step: 2.5});
    K.drape(gGround, asphalt("garden", 3.28, .2, `
      float d1=w.y-3.48,d2=w.y-6.70,d3=w.y-10.1;wh=rBar(d1,.05,fw)*step(fract(w.x/6.),.34);wh=max(wh,rBar(d2,.055,fw)*(1.-step(.92,fract(w.x/9.))));wh=max(wh,rBar(d3,.05,fw)*step(fract(w.x/6.+.3),.34));
      ye=max(max(rBar(w.y-.28,.05,fw),rBar(w.y-.50,.05,fw)),max(rBar(w.y-13.87,.05,fw),rBar(w.y-13.65,.05,fw)))*step(hkPos.x,30.);ye=max(ye,max(rBar(w.y-.28,.05,fw),rBar(w.y-.50,.05,fw))*step(42.,hkPos.x));`, LONG), gN, gS, up, {across: 8, step: 2});
    // The far sides: a pavement, then a low plain parapet that carries the edge of the model down to the ground.
    const off = (path, d) => { const o = K.outline(path); return path.map((_, i) => o.at(i, d)); };
    for (const [near, back, h, end] of [[gS, false, .45, LONG], [b, true, .8, FADE]]) {
      const far = back ? off(near, 3) : near.map(q => [q[0], q[1] - 3]), pave = fading(m.walk, "walk" + h, end), stone = fading(m.base, "base" + h, end);
      K.drape(gGround, pave, near, far, kerbTop, {across: 1, step: 3});
      K.wall(gGround, fading(m.kerb, "kerb" + h, end), [...near].reverse(), (x, z) => H(x) - .05, kerbTop, .28);
      // Faces the road, and on its other side goes down to the level of the lane.
      const wall = back ? far : [...far]; K.wall(gGround, stone, wall, -.3, x => H(x) + P + h, .45, {ends: false}); if (!back) K.wall(gGround, stone, [...far].reverse(), -.3, x => H(x) + P + h, .45, {ends: false});
    }
  }
  function fadePave() { return m.paveFade ??= fading(m.pave, "pave"); }
  function fading(src, key, end = FADE) {
    const x = src.clone(), body = src.onBeforeCompile, name = src.customProgramCacheKey();
    x.transparent = true; x.userData = {...src.userData}; x.customProgramCacheKey = () => name + "-fade-" + key;
    x.onBeforeCompile = s => { body(s); s.fragmentShader = s.fragmentShader.replace("#include <opaque_fragment>", end + "\n#include <opaque_fragment>"); };
    return x;
  }
  // ---- Paint on the road: words and arrows, one canvas each, read from uphill or downhill as in the photographs.
  const paint = (w, h, corner, draw) => {
    if (!viewer) return;
    const map = hk.canvas(w, h, (c, W, Hh) => {
      c.clearRect(0, 0, W, Hh); draw(c, W, Hh);
      const r = hk.rng(91); c.globalCompositeOperation = "destination-out"; for (let i = 0; i < w * h / 260; i++) { c.globalAlpha = .15 + .4 * r(); c.fillRect(r() * W, r() * Hh, 1 + r() * 3, 1 + r() * 6); }
    });
    map.anisotropy = 8;
    const mat = new T.MeshStandardMaterial({map, transparent: true, roughness: .9, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3, side: T.DoubleSide});
    // corner: the four corners [x, z] of the picture: top left, top right, bottom right, bottom left. The road under it
    // is drawn as a transparent surface too, so the paint has to come after it.
    const g = new T.BufferGeometry(), q = corner.map(([x, z]) => [x, H(x) + .03, z]);
    g.setAttribute("position", new T.Float32BufferAttribute([...q[3], ...q[2], ...q[1], ...q[0]], 3)); g.setAttribute("normal", new T.Float32BufferAttribute([0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0], 3)); g.setAttribute("uv", new T.Float32BufferAttribute([0, 0, 1, 0, 1, 1, 0, 1], 2)); g.setIndex([0, 1, 2, 0, 2, 3]);
    const o = new T.Mesh(g, mat); o.renderOrder = 3; gGround.add(o);
  };
  const words = (lines, corner, {w = 384, h = 1024} = {}) => paint(w, h, corner, (c, W, Hh) => {
    c.fillStyle = "#ffffff"; c.textAlign = "center"; c.textBaseline = "middle";
    // Chinese characters are painted taller than the Latin capitals; both are stretched along the road.
    const cjk = t => t.charCodeAt(0) > 9999, share = lines.map(t => cjk(t) ? 1.35 : 1), unit = Hh / share.reduce((a, b) => a + b, 0); let y = 0;
    lines.forEach((text, i) => { const each = unit * share[i]; c.save(); c.translate(W / 2, y + each / 2); y += each; c.font = `900 100px ${cjk(text) ? '"PingFang HK","Noto Sans CJK TC",' : ""}"Arial Narrow",Arial,sans-serif`;
      const wide = c.measureText(text).width; c.scale(Math.min(W * .96 / wide, cjk(text) ? 9 : W * .20 / 60), each * (cjk(text) ? .82 : .98) / 100); c.fillText(text, 0, 0); c.restore(); });
  });
  // Garden Road, downhill lanes: the reader comes from -x and looks towards +x, so letters stand towards +x and the
  // first line lies farthest downhill (July 2018).
  const down = (lines, x, z, long, wide, size) => words(lines, [[x + long / 2, z - wide / 2], [x + long / 2, z + wide / 2], [x - long / 2, z + wide / 2], [x - long / 2, z - wide / 2]], size);
  for (const x of [51.5, 18.5]) { down(["ADMIRALTY,", "AND", "KOWLOON,", "金鐘", "及", "九龍"], x, -37.45, 13, 2.7); down(["ADMIRALTY,", "金鐘"], x - 4.2, -34.45, 4.6, 2.3, {w: 384, h: 400}); }
  // Yellow box at the mouth of the lane.
  paint(512, 256, [[31.6, -35.8], [41, -35.8], [41, -32.9], [31.6, -32.9]], (c, W, h) => { c.strokeStyle = "#d9a93a"; c.lineWidth = 15; c.strokeRect(8, 8, W - 16, h - 16); c.lineWidth = 8; c.beginPath(); for (let i = -1; i < 3; i++) { c.moveTo(W * i / 3, 0); c.lineTo(W * (i + 1) / 3 + W * .08, h); c.moveTo(W * (i + 1) / 3 + W * .08, 0); c.lineTo(W * i / 3, h); } c.stroke(); });
  // Cotton Tree Drive, uphill lanes, May 2020: positions along the road at lane k, reader looking towards -x.
  if (viewer) {
    const a = K.resample(cN, 60), b = K.resample(cS, 60);
    const at = (j, v) => { const j0 = Math.floor(j), f = j - j0, p = [a, b].map(s => [s[j0][0] + (s[j0 + 1][0] - s[j0][0]) * f, s[j0][1] + (s[j0 + 1][1] - s[j0][1]) * f]), w = Math.hypot(p[1][0] - p[0][0], p[1][1] - p[0][1]); return [p[0][0] + (p[1][0] - p[0][0]) * v / w, p[0][1] + (p[1][1] - p[0][1]) * v / w]; };
    const spot = (i, k, long, wide = 2.55) => { const step = long / 2.15, v0 = .4 + 3.15 * k + (3.15 - wide) / 2, v1 = v0 + wide; return [at(i, v1), at(i, v0), at(i + step, v0), at(i + step, v1)]; };
    for (const i of [30.5, 15]) { words(["LOWER", "ALBERT", "ROAD", "下亞厘", "畢道"], spot(i, 1, 9)); words(["MID", "LEVELS", "半山區"], spot(i + .4, 2, 7), {w: 384, h: 768}); words(["KENNEDY", "ROAD", "堅尼", "地道"], spot(i, 3, 8)); }
    words(["BUS", "STOP", "巴士", "站"], spot(30, 4, 8.6, 2.1));
    paint(160, 384, spot(32.4, 0, 3.6, 1.5), (c, W, h) => { c.strokeStyle = c.fillStyle = "#ffffff"; c.lineWidth = W * .17; c.beginPath(); c.moveTo(W * .66, h * .98); c.lineTo(W * .66, h * .55); c.quadraticCurveTo(W * .64, h * .36, W * .42, h * .28); c.stroke(); c.beginPath(); c.moveTo(W * .02, h * .2); c.lineTo(W * .52, h * .06); c.lineTo(W * .46, h * .46); c.fill(); });
  }

  // ---- Island pavements. Garden Road above the lane: narrow grey-brown pavement behind a stone kerb; red bricks only
  // below the mouth of the lane, on the side of Three Garden Road (July 2018, January 2021).
  m.bricks = road.bricks({from: [.235, .175, .15], to: [.19, .15, .135], size: [.2, .1]});
  K.drape(gGround, m.walk, [[31.2, -30.0], [-36, -30.0]], [[31.2, -32.12], [-36, -32.12]], kerbTop, {across: 1, step: 2});
  K.wall(gGround, m.kerb, [[31.4, -29.9], [31.4, -32.42], [-36, -32.42]], (x, z) => H(x) - .05, kerbTop, .32);
  // Between pavement and service lane: a white wall end at the mouth of the lane, then a low stone kerb.
  const inner = x => Math.max(H(x) + P + .06, .30);
  K.wall(gGround, m.wallPlain, [[25.5, -29.86], [28.24, -29.86]], 0, x => .98 + (28.24 - x) * .13, .24);
  K.wall(gGround, m.kerb, [[-36, -29.8], [25.4, -29.8]], 0, inner, .3);
  // Railings that follow the slope. style "bars": upright bars between two rails; "rails": three rails; "mesh": two rails
  // over wire mesh, as on the lane side. Posts stand on small foot plates.
  const fence = (x0, x1, z, base, h, pitch, mat, style) => {
    const n = Math.round(Math.abs(x1 - x0) / pitch), dx = (x1 - x0) / n;
    for (let i = 0; i <= n; i++) { const x = x0 + dx * i; addBox(gGround, mat, x, base(x) + h / 2, z, .055, h + .04, .055); addBox(gGround, mat, x, base(x) + .015, z, .15, .03, .15); }
    for (let i = 0; i < n; i++) {
      const xa = x0 + dx * i, xb = xa + dx, ya = base(xa), yb = base(xb), t = Math.atan2(yb - ya, dx), l = Math.hypot(dx, yb - ya) - .02, bar = (f, w) => addBox(gGround, mat, (xa + xb) / 2, (ya + yb) / 2 + f, z, l, w, w, 0, 0, dx < 0 ? t - PI : t);
      bar(h - .03, .045); bar(.13, .035); if (style !== "bars") { bar(.40, .035); bar(.70, .035); }
      if (style === "bars") { const k = Math.round(Math.abs(dx) / .118); for (let j = 1; j < k; j++) { const f = j / k; addBox(gGround, mat, xa + dx * f, ya + (yb - ya) * f + (h + .10) / 2, z, .018, h - .16, .018); } }
    }
  };
  m.rail = std(0x6d6963, .6, .05); m.galv = std(0x9a9c9a, .55, .05); C.grey(m.rail); C.grey(m.galv);
  fence(31.2, 7.4, -32.1, kerbTop, 1.02, 1.6, m.rail, "rails"); fence(7.4, -34.2, -32.1, kerbTop, 1.02, 1.6, m.rail, "bars");
  // Wire mesh, drawn in metres: fine on the lane side, a chain-link fence 2 m high further up.
  const wire = (key, size, tilt) => { const s = std(0x8d908e, .6, .05, {side: T.DoubleSide, transparent: true, depthWrite: false}); hk.shader(s, "murray-wire-" + key, `vec2 w=vec2(hkPos.x,hkPos.y${tilt});vec2 g=vec2(w.x+w.y,w.x-w.y)/${size.toFixed(3)};vec2 e=abs(fract(g)-.5);float fw=max(length(fwidth(g))*.5,1e-4),d=.5-max(e.x,e.y),line=1.-smoothstep(.055,.055+fw,d);diffuseColor.a=mix(max(line,.0),.30,smoothstep(.35,1.1,fw));outgoingLight=diffuseColor.rgb*.62;`); return s; };
  m.meshFine = wire("fine", .05, ""); m.chain = wire("chain", .085, "");
  const lane = x => H(x) + P + .06, over = (d) => x => lane(x) + d;
  fence(25.4, -3.4, -29.95, lane, 1.05, 3.05, m.galv, "mesh"); K.wall(gGround, m.meshFine, [[-3.4, -29.95], [25.4, -29.95]], over(.12), over(1.0), 0);
  for (let i = 0; i <= 11; i++) { const x = -3.4 - i * 2.85; addBox(gGround, m.galv, x, lane(x) + 1.0, -29.95, .07, 2.05, .07); if (i < 11) for (const f of [.06, 1.98]) { const xb = x - 2.85, t = Math.atan2(lane(x) - lane(xb), 2.85); addBox(gGround, m.galv, (x + xb) / 2, (lane(x) + lane(xb)) / 2 + f, -29.95, Math.hypot(2.85, lane(x) - lane(xb)), .05, .05, 0, 0, t); } }
  K.wall(gGround, m.chain, [[-34.7, -29.95], [-3.4, -29.95]], over(.06), over(1.98), 0);
  if (viewer) {
    const brick = fading(m.bricks, "bricks", LONG), edge = fading(m.kerb, "kerbs", LONG);
    K.drape(gGround, brick, [[72, -29.4], [41.6, -29.4]], [[72, -32.12], [41.6, -32.12]], kerbTop, {across: 1, step: 3}); K.wall(gGround, edge, [[72, -32.42], [41.4, -32.42], [41.4, -29.4]], (x, z) => H(x) - .05, kerbTop, .32);
    fence(59, 42.2, -32.1, kerbTop, 1.02, 1.6, m.rail, "bars");
  }
  road.lamp(15.8, -31.75, PI, {y: H(15.8) + P, height: 9.6, reach: 2.1}); road.lamp(-14.5, -31.75, PI, {y: H(-14.5) + P, height: 9.6, reach: 2.1});
  if (viewer) for (const x of [23.6, 12.2, -2.4]) road.grate(x, -32.75, {y: H(x) + .02}); if (viewer) { road.cover(21.3, -34.9, {y: H(21.3) + .02}); road.cover(6.5, -36.6, {y: H(6.5) + .02, size: .8}); }
  road.cover(18, -31, {y: H(18) + P, size: .6}); road.cover(-9, -31, {y: H(-9) + P, size: .6});
  // Steps from the service lane up to the deck, in front of the entrance under the middle arch (July 2022).
  { const y0 = L(.4), n = Math.max(3, Math.round((3.85 - y0) / .17)); for (let i = 0; i < n; i++) { const top = y0 + (3.85 - y0) * (i + 1) / n; addBox(gGround, viewer ? m.graniteDark : m.graniteLight, .35, top / 2 - .05, -23.2 - (n - 1 - i) * .29, 5.1, top + .1, .30); } K.field(gGround, m.deck, [[2.9, -23.35], [-2.2, -23.35], [-2.2, -23.0], [2.9, -23.0]], 3.852); }
  // Service lane below the podium wall. It climbs beside the street and comes out on the pavement at its upper end.
  K.drape(gGround, m.asphaltPlain = road.asphalt({along: "x", tone: 1.05}), [[31, -29.8], [-6.9, -29.8]], [[31, -23.3], [-6.9, -23.3]], x => L(x) + .014, {across: 2, step: 2});
  K.field(gGround, m.lane, [[24.6, -23.6], [31.1, -23.6], [31.1, -14], [24.6, -14]], .008);
  // White arrow of the lane, pointing down towards its mouth.
  { const x = 21.5, white = std(0xd8d8d2, .9, 0, {polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3}); K.field(gGround, white, [[x + 1.5, -26.7], [x - .1, -26.05], [x - .1, -26.55], [x - 2.0, -26.55], [x - 2.0, -26.85], [x - .1, -26.85], [x - .1, -27.35]], x => L(x) + .03); }

  // Arrival bay cut into the deck at its south-west end.
  K.field(gGround, m.asphaltPlain, [[-38.75, -12.1], [-25.5, -12.0], [-25.5, -7.4], [-38.75, -7.4]], 3.84);

  // ---- Lane beside Three Garden Road: granite setts with darker bands, white arrow, private.
  K.field(gGround, m.lane, [[28.2, -23.4], [31, -23.4], [31, -32.3], [41.6, -32.3], [41.6, 45.2], [30.7, 48.2], [30.7, 40], [28.3, 38.9]], .012);
  // Where the lane meets the street the granite gives way to worn, slightly pink asphalt.
  K.field(gGround, m.apron = road.asphalt({along: "z", tone: 1.35, lane: 9}), [[30.6, 48.25], [41.6, 45.25], [44.6, 52.4], [45.4, 57.85], [28.6, 54.75], [29.0, 54.7], [30.5, 53]], .01);
  K.field(gGround, m.forecourt, [[-23.5, 10.9], [28.35, 10.9], [28.35, 34.9], [6, 34.9], [6, 30.6], [-23.5, 30.6]], .02);
  // Pavement at the corner, 2.2 m wide, and the strip along Cotton Tree Drive.
  const corner = [[28.36, 38.9], [30.1, 39.5], [30.65, 40.6], [30.6, 53.0], [29.0, 54.75], [21.5, 52.9], [11.4, 50.5], [7.9, 49.1], [7.9, 47.9], [25.3, 52.1], [27.4, 52.0], [28.36, 50.2]];
  K.field(gGround, m.pave, corner, kerbTop);
  K.wall(gGround, m.kerb, corner.slice(0, 8).reverse(), (x, z) => H(x) - .05, kerbTop, .28, {ends: false});
  K.field(gGround, m.kerb, [[27.6, 51], [31.4, 51], [31.4, 55.2], [27.6, 54.6]], .004); K.field(gGround, m.kerb, [[27, -29.4], [43, -29.4], [43, -32.7], [27, -32.7]], .006);
  // Weathered parapet and planting bed between the climbing road and the terraces.
  const kerbSide = K.resample([...cN.slice(2, 7), [18, 52], [24.5, 53.55]], 20);
  K.wall(gGround, m.kerb, kerbSide, (x, z) => H(x) - .05, (x, z) => H(x) + .78, .28);
  const bed = [[7.7, 48.8], [1.3, 46.2], [-12.8, 39.3], [-24, 31.5], [-35.8, 20.8], [-23.5, 31.1], [-10.8, 31.1], [-10.8, 37.1], [-2.9, 37.4], [-2.9, 42.3], [7.7, 42.4]];
  K.field(gGround, m.soil, bed, (x, z) => H(x) + .12);
  if (viewer) {
    // Ground west of the terraces and the driveway that comes down to the deck from both streets.
    const outer = [[-38.9, -11.95], [-45, -11], [-50.4, -7.7], [-53.8, -2.6], [-54.4, 3.9], [-55.5, 8.4]], inner = [[-38.9, -7.6], [-44.4, -6.9], [-47.8, -4.3], [-49.7, -.2], [-49.6, 4.8], [-48.6, 10]];
    const fall = (x, z) => { const t = Math.min(1, Math.max(0, (-38.9 - x) / 11 + Math.max(0, z + 4) / 16)); return 3.86 + (H(-52) - 3.86) * t * t * (3 - 2 * t); };
    K.drape(gGround, asphalt("drive", 9, 0, ""), outer, inner, (x, z) => fall(x, z) + .02, {across: 4, step: 1.5});
    K.wall(gGround, m.kerb, [...outer].slice(0, 5).reverse(), -.3, (x, z) => Math.max(fall(x, z), H(x)) + .7, .25); K.wall(gGround, m.kerb, inner.slice(0, 5), -.3, (x, z) => Math.max(fall(x, z), H(x)) + .5, .25);
    K.field(gGround, m.lawn, [[-39, -7.4], [-39, 17.7], [-36, 20.6], [-45.4, 12], [-48.8, 8], [-49.8, 4.6], [-49.9, -.2], [-48, -4], [-44.4, -6.6]], x => H(x) + .1);
    K.field(gGround, m.lawn, [[-7.2, -28.2], [-33.1, -28.4], [-35.4, -22.6], [-39, -17.1], [-39, -12.2], [-45, -11.3], [-50.6, -7.9], [-54, -2.6], [-54.6, 4], [-56, 6], [-62, 0], [-62, -28.4], [-33.1, -28.4]].slice(1), x => H(x) + .1);
    // The lawns, the mouth of the drive and the pavement are closed down to the level of the lane.
    for (const edge of [[[-48.6, 10], [-45.4, 12.05], [-36, 20.6]], [[-33, -28.4], [-62, -28.4], [-62, 0], [-56, 6], [-55.5, 8.4]]]) K.wall(gGround, m.base, edge, -.3, x => H(x) + .14, .25);
    K.wall(gGround, m.base, [[-55.5, 8.4], [-48.6, 10]], -.3, (x, z) => fall(x, z) - .06, .2); K.wall(gGround, m.base, [[-62, -29.85], [-6.9, -29.85]], -.3, x => H(x) + .08, .2); K.wall(gGround, m.base, [[-62, -28.3], [-62, -29.85]], -.3, x => H(x) + .09, .2);
    K.drape(gGround, m.walk, [[-6.9, -28.1], [-62, -28.35]], [[-6.9, -29.85], [-62, -29.85]], x => H(x) + .11, {across: 1, step: 3});
    for (const [x, z, h] of [[-42.6, 4.5, 6.2], [-43.8, 11.2, 5.4], [-41.4, -2.6, 5.0], [-44.5, -19.5, 7.2], [-41, -25.4, 6.4], [-52, -15, 7.6]]) plants.broadleaf(x, H(x) + .1, z, h, {kind: "olive", spread: h * .85, base: .3, seed: x});
  }
  // Pinkish refuge at the mouth of the lane, and plain paving towards Three Garden Road.
  if (viewer) { K.field(gGround, fadePave(), [[41.55, -32.45], [56, -32.45], [56, 48.9], [41.6, 45.2]], .05); K.field(gGround, m.bricks, [[41.8, 45.2], [50, 47.3], [52, 58.6], [45.6, 57.7], [44.8, 52.3]], P); K.wall(gGround, m.kerb, [[45.7, 57.75], [44.85, 52.3], [41.8, 45.2]].reverse(), 0, P, .25); }
  // White arrow and edge lines in the lane.
  road.line([[34, 46.4], [34, 42.8]], {width: .14}); for (const s of [-1, 1]) road.line([[34 + s * .42, 45.3], [34, 46.6]], {width: .16});
  road.line([[36.7, 53.6], [36.5, 30]], {width: .10}); road.line([[31.2, 38.5], [31.2, 28.2]], {width: .10, dash: 1, gap: 1}); road.line([[36.9, 48], [36.8, 34]], {color: "yellow", width: .1, dash: 1.1, gap: 2.2});
  for (const [x, z] of [[33.2, 36.5], [38.4, 41.8], [33.5, 18]]) road.cover(x, z, {y: .02});
  road.grate(30.95, 46, {y: .015, turn: PI / 2}); road.cover(29.6, 46.5, {y: P, size: .55});

  // ---- Red-tiled steps from the lane to the deck, glass balustrades, and the covered footbridge.
  m.tileStep = road.bricks({from: [.27, .155, .115], to: [.23, .13, .10], size: [.3, .3]});
  for (let i = 0; i < 24; i++) addBox(gGround, m.tileStep, 30.6, (i + 1) * .16 / 2, -2.4 + i * .43, 3.3, (i + 1) * .16, .44);
  for (const x of [28.98, 32.24]) { const L = Math.hypot(10.3, 3.85), t = Math.atan2(3.85, 10.3); addBox(gGround, m.glassRail, x, 2.55, 2.75, .02, .95, L, 0, -t); addBox(gGround, m.steel, x, 3.06, 2.75, .05, .05, L, 0, -t); }
  // Deck of the bridge and its canopy: silver-white panels with a rounded soffit.
  addBox(gGround, m.wallPlain, 36.2, 3.55, 10.65, 15, .6, 4.9); addBox(gGround, m.pave, 36.2, 3.86, 10.65, 15, .04, 4.7);
  for (const z of [8.3, 13.0]) { addBox(gGround, m.glassRail, 36.2 + (z < 10 ? 1.9 : 0), 4.45, z, z < 10 ? 11.2 : 15, 1.0, .02); addBox(gGround, m.steel, 36.2 + (z < 10 ? 1.9 : 0), 4.98, z, z < 10 ? 11.2 : 15, .05, .06); }
  m.silver = C.panels("silver", 0xc3c5c5, 1.5, []);
  const s = new T.Shape(); s.moveTo(-2.75, .42); s.lineTo(-2.75, .22); s.quadraticCurveTo(-2.7, 0, -2.3, 0); s.lineTo(2.3, 0); s.quadraticCurveTo(2.7, 0, 2.75, .22); s.lineTo(2.75, .42);
  const cover = new T.Mesh(new T.ExtrudeGeometry(s, {depth: 15.2, bevelEnabled: false, curveSegments: 6}).rotateY(PI / 2), m.silver); cover.position.set(28.7, 6.9, 10.65); gGround.add(cover);
  for (let i = 0; i < 7; i++) addCyl(gGround, m.lampWarm, 30 + i * 2.1, 6.893, 10.65, .07, .012);
  addBox(gGround, m.graniteDark, 32.4, .75, 10.65, .95, 1.5, .95); addBox(gGround, m.silver, 32.4, 2.4, 10.65, .9, 1.8, .9);
  for (const x of [32.4, 38.6]) for (const z of [8.7, 12.6]) addBox(gGround, m.silver, x, 5.4, z, .22, 3.05, .22);

  // ---- Signs. Every word below is legible in a photograph; plates that cannot be read are left out.
  const plate = (text, w, h, x, y, z, ry, paint, {px = 256} = {}) => {
    const map = hk.canvas(Math.round(px * Math.max(1, w / h)), Math.round(px * Math.max(1, h / w)), paint);
    const o = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshStandardMaterial({map, roughness: .5, transparent: true, side: T.DoubleSide, polygonOffset: true, polygonOffsetFactor: -2})); o.position.set(x, y, z); o.rotation.y = ry; gGround.add(o); void text;
  };
  const post = (x, z, y, h, r = .038) => addCyl(gGround, m.steel, x, y + h / 2, z, r, h);
  const disc = (kind, x, y, z, ry, d = .6) => { plate(kind, d, d, x, y, z, ry, (c, W) => {
    const R = W / 2; c.beginPath(); c.arc(R, R, R * .98, 0, 7); c.fillStyle = kind === "stop" ? "#a8242a" : kind === "entry" ? "#b3242a" : "#ece9e2"; c.fill();
    if (kind === "entry") { c.fillStyle = "#ece9e2"; c.fillRect(W * .16, W * .41, W * .68, W * .18); return; }
    if (kind === "stop") { c.beginPath(); c.arc(R, R, R * .76, 0, 7); c.fillStyle = "#23418a"; c.fill(); }
    c.strokeStyle = "#a8242a"; c.lineWidth = W * .1; c.beginPath(); c.arc(R, R, R * .91, 0, 7); c.stroke();
    c.fillStyle = c.strokeStyle = "#1a1a1a"; if (kind === "walk") { c.beginPath(); c.arc(R, W * .25, W * .06, 0, 7); c.fill(); c.lineWidth = W * .07; c.lineCap = "round"; c.beginPath(); c.moveTo(R, W * .35); c.lineTo(R, W * .56); c.lineTo(W * .39, W * .77); c.moveTo(R, W * .56); c.lineTo(W * .62, W * .77); c.moveTo(W * .36, W * .5); c.lineTo(R, W * .38); c.lineTo(W * .64, W * .48); c.stroke(); }
    if (kind === "right") { c.lineWidth = W * .1; c.beginPath(); c.moveTo(W * .42, W * .78); c.lineTo(W * .42, W * .42); c.lineTo(W * .62, W * .42); c.stroke(); c.beginPath(); c.moveTo(W * .60, W * .26); c.lineTo(W * .82, W * .42); c.lineTo(W * .60, W * .58); c.fill(); }
    c.strokeStyle = "#a8242a"; c.lineWidth = W * .08; c.beginPath(); c.moveTo(W * .2, W * .2); c.lineTo(W * .8, W * .8); c.stroke();
  }); addCyl(gGround, m.steel, x - Math.sin(ry) * .02, y, z - Math.cos(ry) * .02, d * .49, .014, PI / 2, -ry); };
  // Corner of Cotton Tree Drive: no entry and no pedestrians on one post, facing the junction.
  const ne = 1.05; post(30.35, 51.4, P, 2.75); disc("entry", 30.41, 2.62, 51.45, ne); disc("walk", 30.41, 1.96, 51.45, ne);
  for (const [x, z] of [[30.1, 43.1], [30.0, 42.1]]) { post(x, z, P, 3.0); disc("stop", x + .05, 2.82, z, PI / 2, .45); }
  if (viewer) {
    post(45.9, 56.3, P, 2.9); disc("entry", 45.96, 2.66, 56.35, ne); post(45.4, 54.9, P, 2.4); disc("right", 45.46, 2.05, 54.95, ne);
    road.signal(45.7, 55.6, PI * .62, {y: P, show: "green", pedestrian: false, pushButton: false});
    post(43.6, 48.4, P, 2.3); plate("24 hrs", .5, 1.0, 43.64, 1.95, 48.45, ne, (c, W, h) => { c.fillStyle = "#e7e4db"; c.fillRect(0, 0, W, h); c.fillStyle = "#d99a1e"; c.fillRect(0, 0, W, h * .44); c.fillStyle = "#23418a"; c.beginPath(); c.arc(W / 2, h * .22, W * .3, 0, 7); c.fill(); c.strokeStyle = "#a8242a"; c.lineWidth = W * .07; c.stroke(); c.beginPath(); c.moveTo(W * .3, h * .12); c.lineTo(W * .7, h * .32); c.moveTo(W * .7, h * .12); c.lineTo(W * .3, h * .32); c.stroke(); c.fillStyle = "#1c1c1c"; c.textAlign = "center"; c.textBaseline = "middle"; c.font = `700 ${h * .15}px Arial,sans-serif`; c.fillText("24 hrs", W / 2, h * .58); c.font = `600 ${h * .2}px "PingFang HK","Noto Sans CJK TC",sans-serif`; c.fillText("全日", W / 2, h * .81); });
  }
  // Garden Road, January 2021 (wording and colours read on the full-size photograph, positions solved on it): a finger
  // post, and three blue plates that grow in size downwards on two poles. Lines too small to read are left out.
  const y0 = H(27.45) + P, CJK = '"PingFang HK","Noto Sans CJK TC",Arial,sans-serif'; addCyl(gGround, m.frame, 27.45, y0 + 1.42, -31.75, .038, 2.85);
  const face = (key, w, h, x, y, draw, px = 200) => plate(key, w, h, x, y, -31.80, PI, draw, {px});
  face("Central", .25, .52, 27.45, 3.36, (c, W, h) => {
    c.fillStyle = "#e9e7e2"; c.fillRect(0, 0, W, h); c.fillStyle = "#8a1f4c"; c.fillRect(0, 0, W, h * .32); c.fillStyle = "#e9e7e2"; c.beginPath(); c.arc(W * .36, h * .16, W * .24, 0, 7); c.fill(); c.fillStyle = "#8a1f4c"; c.textAlign = "center"; c.textBaseline = "middle"; c.font = `700 ${W * .38}px Georgia,serif`; c.fillText("i", W * .36, h * .165);
    c.fillStyle = "#3a3436"; c.font = `500 ${W * .48}px ${CJK}`; c.fillText("中", W * .36, h * .50); c.fillText("環", W * .36, h * .80); c.save(); c.translate(W * .82, h * .65); c.rotate(PI / 2); c.font = `500 ${W * .24}px Arial,sans-serif`; c.fillText("Central", 0, 0); c.restore(); }, 260);
  // side: which way the blade points, as read by somebody on the road.
  const blade = (zh, en, w, x, y, col, side, sign) => face(en, w, .15, x, y, (c, W, h) => {
    c.fillStyle = col; c.fillRect(0, 0, W, h); c.fillStyle = c.strokeStyle = "#f1ece9"; c.textBaseline = "middle"; c.textAlign = "left"; const a = side < 0 ? h * .16 : W - h * .84, d = side;
    c.lineWidth = h * .09; c.beginPath(); c.moveTo(a, h * .5); c.lineTo(a + h * .68, h * .5); const t = d < 0 ? a : a + h * .68; c.moveTo(t - d * h * .24, h * .24); c.lineTo(t, h * .5); c.lineTo(t - d * h * .24, h * .76); c.stroke();
    const u = side < 0 ? h * 1.05 : h * .16; c.beginPath(); if (sign === "tree") { c.arc(u + h * .3, h * .38, h * .24, 0, 7); c.rect(u + h * .25, h * .5, h * .1, h * .36); } else if (sign === "cup") c.rect(u + h * .08, h * .3, h * .44, h * .45); else if (sign === "tram") { c.moveTo(u, h * .72); c.lineTo(u + h * .6, h * .3); c.lineTo(u + h * .6, h * .62); c.lineTo(u, h * .9); } else c.ellipse(u + h * .3, h * .5, h * .3, h * .2, 0, 0, 7); c.fill();
    const v = u + h * .72, room = (side < 0 ? W - h * .1 : W - h * .95) - v; c.font = `600 ${h * .44}px ${CJK}`; c.fillText(zh, v, h * .28, room); c.font = `600 ${h * .32}px Arial,sans-serif`; c.fillText(en, v, h * .74, room); }, 170);
  blade("香港公園", "Hong Kong Park", .56, 27.62, 2.895, "#8a1f4c", -1, "tree"); blade("茶具文物館", "Museum of Teaware", .56, 27.62, 2.742, "#8a1f4c", -1, "cup");
  blade("香港動植物公園", "HK Zoological & Botanical Gdn", .80, 27.24, 2.588, "#8a1f4c", 1, "beast"); blade("山頂纜車", "Peak Tram", .80, 27.24, 2.435, "#1f3f8f", 1, "tram");
  const blue = (key, w, h, x, y, rows) => plate(key, w, h, x, y, -31.04, PI, (c, W, hh) => {
    c.fillStyle = "#3f8fd0"; c.fillRect(0, 0, W, hh); c.strokeStyle = "#e8eef2"; c.lineWidth = W * .006; c.strokeRect(W * .012, W * .012, W * .976, hh - W * .024); c.fillStyle = "#eef2f3"; c.textBaseline = "middle";
    // rows: text, middle (share of the height), size (share of the width), left edge or null for centred.
    for (const [t, v, size, left] of rows) { c.font = `600 ${W * size}px ${CJK}`; c.textAlign = left == null ? "center" : "left"; c.fillText(t, left == null ? W / 2 : W * left, hh * v, W * (left == null ? .94 : .97 - left)); } }, {px: 420});
  for (const [x, top] of [[30.66, 2.86], [29.78, 3.36]]) post(x, -31.0, H(x), top - H(x), .035);
  blue("private road", .38, .17, 29.76, 3.255, [["Private Road", .30, .145], ["私家路", .70, .16]]);
  blue("open", .84, .37, 29.75, 2.975, [["OPEN FOR PUBLIC VEHICULAR", .13, .060, .03], ["AND PEDESTRIAN TRAFFIC", .28, .060, .03], ["FOR 24 HOURS", .43, .060, .03], ["全日開放", .64, .085, .03], ["給予公眾車輛及行人", .86, .085, .03]]);
  blue("impounding", 1.24, .62, 29.75, 2.47, [["VEHICLE IMPOUNDING ZONE", .12, .058, .05], ["NO WAITING / PARKING", .26, .058, .05], ["鎖扣車輛區域", .56, .066, .05], ["不准等候或停泊", .72, .066, .05]]);

  K.wall(gGround, m.kerb, [[41.65, 45.1], [41.65, -23]], 0, .14, .25);
  plants.plant("street");
  for (const o of road.finish("roadside")) if (o.material.metalness > .3) { o.material.metalness = .05; o.material.color.set(0x74726c); C.grey(o.material); }
};
