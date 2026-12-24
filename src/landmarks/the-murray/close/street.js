/* 香港美利酒店近景街道：花園道與紅棉路（斜路只在單體檢視鋪設，地圖上保持平地）、行人路、欄杆、
 * 花崗石私家路、梯級、有蓋行人橋和路牌。
 * Streets, close range. On the map the ground stays flat, so the two climbing roads are laid only in the
 * viewer; walls, railings and signs are the same in both. Kerb lines: Lands Department map. Markings and
 * signs: photographs of May 2020 and May 2026 (Cotton Tree Drive), January 2021 (Garden Road), July 2018. */
window.buildTheMurrayStreet = C => {
  const {T, hk, m, K, gGround, gSignage, addBox, addCyl, H, plants, detail} = C, PI = Math.PI, viewer = detail !== "mapExterior";
  const {white} = C.street, road = window.HK_PROPS.roadside({hk, group: gGround, seed: "the-murray"}), P = .13;
  const up = (x, z) => H(x), kerbTop = (x, z) => H(x) + P;

  // ---- Asphalt. u runs along the road and v across it, both in metres, so lanes and lines follow every bend.
  const N = `
    float rH(vec2 p){vec3 a=fract(p.xyx*vec3(.1031,.103,.0973));a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
    float rV(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(rH(i),rH(i+vec2(1.,0.)),f.x),mix(rH(i+vec2(0.,1.)),rH(i+vec2(1.,1.)),f.x),f.y);}
    float rBar(float d,float w,float fw){return (1.-smoothstep(w-fw*.6,w+fw*.6,abs(d)))*min(1.,w*2./fw+.1);}`;
  const FADE = `diffuseColor.a*=smoothstep(-62.,-50.,hkPos.x)*(1.-smoothstep(44.,56.,hkPos.x));`;
  const asphalt = (key, lane, first, marks) => {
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
      outgoingLight=c*lum;${FADE}`, {}, N);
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
  const gN = [[56, -32.45], [-62, -32.45]], gS = [[56, -46.6], [-62, -46.6]];
  C.kerbs = {cN, cS};
  if (viewer) {
    const n = 40, a = K.resample(cN, n), b = K.resample(cS, n);
    // Cotton Tree Drive, May 2020: white dashes between the lanes, double white where the lane joins, double yellow kerbs.
    K.drape(gGround, asphalt("cotton", 3.55, .5, `
      float W=${15.6.toFixed(1)};for(int k=1;k<=3;k++){float d=w.y-.5-3.55*float(k);wh=max(wh,rBar(d,.05,fw)*step(fract(w.x/6.),.36));}
      ye=max(rBar(w.y-.30,.05,fw),rBar(w.y-.52,.05,fw))*step(hkPos.x,28.);wh=max(wh,max(rBar(w.y-.28,.06,fw),rBar(w.y-.58,.06,fw))*step(28.,hkPos.x)*step(hkPos.x,45.));`), a, b, up, {across: 10, step: 2.5});
    K.drape(gGround, asphalt("garden", 3.28, .2, `
      float d1=w.y-3.48,d2=w.y-6.70,d3=w.y-10.1;wh=rBar(d1,.05,fw)*step(fract(w.x/6.),.34);wh=max(wh,rBar(d2,.055,fw)*(1.-step(.92,fract(w.x/9.))));wh=max(wh,rBar(d3,.05,fw)*step(fract(w.x/6.+.3),.34));
      ye=max(max(rBar(w.y-.28,.05,fw),rBar(w.y-.50,.05,fw)),max(rBar(w.y-13.87,.05,fw),rBar(w.y-13.65,.05,fw)))*step(hkPos.x,30.);`), gN, gS, up, {across: 8, step: 2});
    // Pavements on the far sides, which carry the kerbs but nothing else.
    const off = (path, d) => { const o = K.outline(path); return path.map((_, i) => o.at(i, d)); };
    for (const [near, d, back] of [[gS, 3, false], [b, 3, true]]) {
      const far = near.map((q, i) => back ? off(near, 3)[i] : [q[0], q[1] - 3]);
      K.drape(gGround, fadePave(), near, far, kerbTop, {across: 1, step: 3});
      K.wall(gGround, fadeKerb(), back ? [...near].reverse() : [...near].reverse(), (x, z) => H(x) - .05, kerbTop, .28);
    }
  }
  function fadePave() { return m.paveFade ??= fading(m.pave, "pave"); }
  function fadeKerb() { return m.kerbFade ??= fading(m.kerb, "kerb"); }
  function fading(src, key) {
    const x = src.clone(), body = src.onBeforeCompile, name = src.customProgramCacheKey();
    x.transparent = true; x.userData = {...src.userData}; x.customProgramCacheKey = () => name + "-fade";
    x.onBeforeCompile = s => { body(s); s.fragmentShader = s.fragmentShader.replace("#include <opaque_fragment>", FADE + "\n#include <opaque_fragment>"); };
    return x;
  }
  // ---- Painted words, one canvas each, read from uphill or downhill as in the photographs.
  // x0..x1: extent along the road; z0..z1: across. flip: the reader looks towards -x.
  const words = (lines, corner, {w = 512, h = 512, stretch = 1} = {}) => {
    if (!viewer) return;
    const map = hk.canvas(w, h, (c, W, Hh) => {
      c.clearRect(0, 0, W, Hh); c.fillStyle = "#d9d8d0"; c.textAlign = "center"; c.textBaseline = "middle";
      const each = Hh / lines.length;
      lines.forEach((text, i) => { c.save(); c.translate(W / 2, each * (i + .5)); const size = each * .86; c.font = `700 ${size}px "PingFang HK","Noto Sans CJK TC","Arial Narrow",Arial,sans-serif`; const long = c.measureText(text).width; c.scale(Math.min(1, W * .96 / long), 1.05); c.fillText(text, 0, 0); c.restore(); });
      const r = hk.rng(91); c.globalCompositeOperation = "destination-out"; for (let i = 0; i < 1500; i++) { c.globalAlpha = .25 + .5 * r(); c.fillRect(r() * W, r() * Hh, 1 + r() * 4, 1 + r() * 9); }
    });
    const mat = new T.MeshStandardMaterial({map, transparent: true, roughness: .9, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3, side: T.DoubleSide});
    // corner: the four corners [x, z] of the picture: top left, top right, bottom right, bottom left.
    const q = corner.map(([x, z]) => [x, H(x) + .025, z]);
    K.quad(gGround, mat, q[3], q[2], q[1], q[0], [[0, 1, 0], [0, 1, 0], [0, 1, 0], [0, 1, 0]], [0, 0, 1, 0, 1, 1, 0, 1]);
  };
  // Garden Road, downhill lanes: the reader comes from -x and looks towards +x, so letters stand towards +x.
  const down = (lines, x, z, long, wide) => words(lines, [[x + long / 2, z - wide / 2], [x + long / 2, z + wide / 2], [x - long / 2, z + wide / 2], [x - long / 2, z - wide / 2]], {w: 384, h: 768});
  down(["金鐘", "及", "九龍", "ADMIRALTY", "AND", "KOWLOON"], 21.4, -37.2, 9, 2.5);
  // Cotton Tree Drive, uphill lanes: positions along the road at lane k, reader looking towards -x.
  if (viewer) {
    const uphill = (lines, i, k, long = 9) => {
      const a = K.resample(cN, 60), b = K.resample(cS, 60), at = (j, v) => { const j0 = Math.floor(j), f = j - j0, p = [a, b].map(s => [s[j0][0] + (s[j0 + 1][0] - s[j0][0]) * f, s[j0][1] + (s[j0 + 1][1] - s[j0][1]) * f]), w = Math.hypot(p[1][0] - p[0][0], p[1][1] - p[0][1]); return [p[0][0] + (p[1][0] - p[0][0]) * v / w, p[0][1] + (p[1][1] - p[0][1]) * v / w]; };
      const step = long / 2.15, v0 = .5 + 3.55 * k + .5, v1 = v0 + 2.55;
      words(lines, [at(i, v0), at(i, v1), at(i + step, v1), at(i + step, v0)].map(q => q).reverse().reverse(), {w: 384, h: 768});
    };
    uphill(["LOWER", "ALBERT", "ROAD", "下亞厘畢道"], 21.5, 0); uphill(["MID", "LEVELS", "半山區"], 19, 1, 8); uphill(["KENNEDY", "ROAD", "堅尼地道"], 15.5, 2, 8);
  }

  // ---- Island pavements. Garden Road: pinkish pavers behind a broad stone kerb and a galvanised railing.
  m.bricks = road.bricks({from: [.235, .175, .15], to: [.19, .15, .135], size: [.2, .1]});
  K.drape(gGround, m.bricks, [[41.8, -29.95], [-36, -29.95]], [[41.8, -32.12], [-36, -32.12]], kerbTop, {across: 1, step: 2});
  K.wall(gGround, m.kerb, [[41.8, -32.42], [-36, -32.42]], (x, z) => H(x) - .05, kerbTop, .32);
  // The low white wall behind it keeps the pavement above the service lane.
  K.wall(gGround, m.wallPlain, [[27.8, -29.75], [-6.8, -29.75]], 0, x => H(x) + .74, .2, {});
  const mesh = K.along([[26, -31.95], [-35, -31.95]], 1.95);
  // Railing on the slope: each panel stands at its own height.
  const rail = (path, y, h = 1.06, step = 1.98) => { const pts = K.along(path, step); for (let i = 0; i + 1 < pts.length; i++) road.rail([[pts[i].x, pts[i].z], [pts[i + 1].x, pts[i + 1].z]], {y: (y(pts[i].x) + y(pts[i + 1].x)) / 2 - .03, height: h, panel: step}); };
  rail([[25.6, -32.2], [3.6, -32.2]], x => H(x) + P); rail([[.4, -32.2], [-34, -32.2]], x => H(x) + P);
  rail([[25.4, -29.85], [-6.6, -29.85]], x => H(x) + .74, .95);
  void mesh;
  road.lamp(15.8, -31.75, PI, {y: H(15.8) + P, height: 9.6, reach: 2.1}); road.lamp(-14.5, -31.75, PI, {y: H(-14.5) + P, height: 9.6, reach: 2.1});
  if (viewer) for (const x of [23.6, 12.2, -2.4]) road.grate(x, -32.75, {y: H(x) + .02}); if (viewer) { road.cover(21.3, -34.9, {y: H(21.3) + .02}); road.cover(6.5, -36.6, {y: H(6.5) + .02, size: .8}); }
  road.cover(18, -31, {y: H(18) + P, size: .6}); road.cover(-9, -31, {y: H(-9) + P, size: .6});
  // Steps up from the pavement to the deck, between the two walls.
  for (let i = 0; i < 5; i++) addBox(gGround, m.graniteDark, 2.02, H(2) + (3.85 - H(2)) * (i + 1) / 5 - .6, -23.6 + i * .34, 1.8, 1.2, .36);
  K.drape(gGround, m.pave, [[3, -29.75], [1.0, -29.75]], [[3, -23.6], [1.0, -23.6]], x => Math.max(H(x), 0) + .1, {across: 1});
  K.drape(gGround, m.pave, [[1.0, -29.75], [-6.9, -29.75]], [[1.0, -23.3], [-6.9, -23.3]], x => H(x) + .1, {across: 1});
  // Service lane below the podium wall, closed at its upper end by the raised pavement.
  K.wall(gGround, m.wallPlain, [[3.05, -23.3], [3.05, -29.9]], 0, x => Math.max(H(x), 0) + .95, .16);
  K.drape(gGround, m.asphaltPlain = road.asphalt({along: "x", tone: 1.05}), [[31, -30], [3.1, -30]], [[31, -23.3], [3.1, -23.3]], x => .012 + .02 * Math.max(0, 27 - x), {across: 2, step: 3});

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
    K.wall(gGround, m.kerb, [...outer].slice(0, 5).reverse(), fall, (x, z) => Math.max(fall(x, z), H(x)) + .7, .25); K.wall(gGround, m.kerb, inner.slice(0, 5), fall, (x, z) => Math.max(fall(x, z), H(x)) + .5, .25);
    K.field(gGround, m.lawn, [[-39, -7.4], [-39, 17.7], [-36, 20.6], [-45.4, 12], [-48.8, 8], [-49.8, 4.6], [-49.9, -.2], [-48, -4], [-44.4, -6.6]], x => H(x) + .1);
    K.field(gGround, m.lawn, [[-7.2, -28.2], [-33.1, -28.4], [-35.4, -22.6], [-39, -17.1], [-39, -12.2], [-45, -11.3], [-50.6, -7.9], [-54, -2.6], [-54.6, 4], [-56, 6], [-62, 0], [-62, -29.8], [-7.2, -29.8]], x => H(x) + .1);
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
  // Garden Road: finger post and three blue plates.
  const y0 = H(27) + P; addCyl(gGround, m.frame, 27, y0 + 1.75, -31.9, .045, 3.5);
  const finger = (en, zh, y, col, side) => plate(en, 1.15, .21, 27 + side * .6, y0 + y, -31.86, PI, (c, W, h) => { c.fillStyle = col; c.fillRect(0, 0, W, h); c.fillStyle = "#efece4"; c.textBaseline = "middle"; c.textAlign = "center"; c.font = `600 ${h * .40}px "PingFang HK","Noto Sans CJK TC",Arial,sans-serif`; c.fillText(zh, W / 2, h * .29, W * .94); c.font = `600 ${h * .32}px Arial,sans-serif`; c.fillText(en, W / 2, h * .73, W * .94); }, {px: 96});
  finger("Central", "中環", 3.32, "#8d2c4d", -1); finger("Hong Kong Park", "香港公園", 2.74, "#8d2c4d", 1); finger("Museum of Teaware", "茶具文物館", 2.52, "#5b2f72", 1);
  finger("HK Zoological & Botanical Gdn", "香港動植物公園", 2.30, "#8d2c4d", -1); finger("Peak Tram", "山頂纜車", 2.08, "#5b2f72", -1);
  const blue = (rows, y, w, h) => plate(rows[0], w, h, 29.1, H(29.1) + y, -31.0, PI, (c, W, hh) => { c.fillStyle = "#4f9fd0"; c.fillRect(0, 0, W, hh); c.fillStyle = "#f1f3f1"; c.textAlign = "center"; c.textBaseline = "middle"; rows.forEach((t, i) => { c.font = `600 ${hh / rows.length * .62}px "PingFang HK","Noto Sans CJK TC",Arial,sans-serif`; c.fillText(t, W / 2, hh * (i + .5) / rows.length, W * .94); }); }, {px: 220});
  for (const x of [28.65, 29.55]) post(x, -30.96, H(29) + .02, 2.75, .03);
  blue(["Private Road", "私家路"], 2.55, 1.05, .36); blue(["Open for public vehicular and", "pedestrian traffic for 24 hours", "全日開放車輛及行人使用"], 2.13, 1.35, .42); blue(["Vehicle impounding zone", "no waiting / parking", "鎖扣車輛區域 不准等候或停泊"], 1.68, 1.35, .42);

  K.wall(gGround, m.kerb, [[41.65, 45.1], [41.65, -23]], 0, .14, .25);
  plants.plant("street");
  for (const o of road.finish("roadside")) if (o.material.metalness > .3) { o.material.metalness = .05; o.material.color.set(0x74726c); C.grey(o.material); }
};
