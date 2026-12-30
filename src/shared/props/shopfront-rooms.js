// The near model of HK_PROPS.shopfront: reveal, steps, frames, doors and fascia, and behind the glass a room with floor, walls,
// ceiling, lamps and goods. All shops of one set are four draws: painted parts, metal, rooms, glass; a fifth where callers drew faces of their own. Needs core.js, shopfront.js
// and street.js. Goods and their arrangement are our own; first made from photographs of Tsim Sha Tsui shops, 2020 to 2024.
window.HK_PROPS.shopfront.near = (() => {
  const { pile, rgb, rng, clamp, scale3, inked, sheet } = window.HK_PROPS.lib, PI = Math.PI, kits = new WeakMap();
  // What a face shows, worked out in the shader from its uv and its size in metres. Finer than a pixel it fades to its mean.
  const K = { plain: 0, packet: 1, bottle: 2, cloth: 3, folded: 4, planks: 5, tiles: 6, board: 7, spot: 8, glow: 9, book: 10, screen: 11, wash: 12, slats: 13, floor: 15 };
  const TONES = {
    clothes: ["#23262b", "#3b4759", "#d9d5cb", "#6a4a38", "#8b8f90", "#a7a08f", "#4a5546", "#7c2f33", "#c7b7a2", "#1c1d20"],
    bags: ["#2a2422", "#7a4a2c", "#b98d5e", "#d8cdbb", "#8d2b30", "#3d4a5c", "#c9a27e", "#5b5f55"], shoes: ["#1f1f21", "#e8e5de", "#6b4229", "#3a4a63", "#a23434", "#b9a88c", "#7d8488"],
    cosmetics: ["#efe6e2", "#e3b7b9", "#ffffff", "#c98a90", "#d9c39a", "#2b2a2e", "#b5cdd0", "#8a6a86"], medicine: ["#f3f4f1", "#d9544d", "#3f82b8", "#eec25a", "#77b086", "#f2ad9d", "#ffffff", "#c43139", "#2f6f8f", "#dfe9ee"],
    drinks: ["#2f8a45", "#c8322c", "#2f63a8", "#e39b2f", "#e9eeee", "#6b3f22", "#d8c63c", "#1f1f22"], books: ["#7a2f2c", "#e7e1d3", "#2f4660", "#c79a4a", "#40543f", "#b8b2a4", "#1f2226", "#d9663a"],
    phones: ["#1d1e21", "#f1f1ef", "#3c5a86", "#c7c9cc", "#d7b48e", "#6f7378"], jewels: ["#e3c88a", "#f4f1ea", "#c9a24f", "#b6c6cf", "#e8e8e8"], food: ["#d9a34e", "#b4572c", "#efe3c8", "#7a3b22", "#c9ba92", "#7d8f45"], nothing: ["#8a8d8e", "#c9c6be"] };
  // Goods whose colours nobody gave are quiet: a strong colour is only ever one that the caller read off a photograph.
  const quiet = c => { const m = c[0] * .3 + c[1] * .55 + c[2] * .15; return c.map(v => m + (v - m) * .22); };
  const LIGHT = { warm: [1.10, .97, .80], neutral: [1.03, 1, .93], cool: [.95, 1, 1.05] };

  const INSIDE = `{
    float k=floor(vInk.x+.5),sd=vInk.y;vec2 size=vInk.zw,m=vUv*size,f2=max(fwidth(m),vec2(1e-5));float px=max(f2.x,f2.y);vec3 c=outgoingLight;
    if(k==1.){ // a packet: a band of colour, a panel with lines of print
      float t=hsHash(vec2(sd,1.)),fade=1.-smoothstep(.12,.45,px/min(size.x,size.y));vec3 ink=t<.35?c*.35:t<.65?mix(c,vec3(1.)*max(c.r,max(c.g,c.b)),.8):c*vec3(.55,.75,1.05);
      float panel=step(.14,vUv.x)*step(vUv.x,.86)*step(.30,vUv.y)*step(vUv.y,.30+.35*hsHash(vec2(sd,2.))+.1),print=step(.5,fract(vUv.y*9.+t*3.))*step(.24,vUv.x)*step(vUv.x,.45+.3*hsHash(vec2(sd,floor(vUv.y*9.+t*3.))));
      vec3 d=mix(c,ink,step(.84,vUv.y)*step(.5,fract(t*7.)));d=mix(d,mix(ink,c,print*.8),panel);c=mix(mix(c,ink,.22),d,fade);
    }else if(k==2.){ // a bottle or a jar, round
      float s=2.*vUv.x-1.;vec3 d=c*(.40+.75*sqrt(max(0.,1.-s*s)));d+=.35*c.g*(1.-smoothstep(.06,.12,abs(s+.42)));d=mix(d,vec3(dot(c,vec3(.33)))*.6+.4*vec3(c.g),.75*step(.22,vUv.y)*step(vUv.y,.58)*(1.-abs(s)*.4));c=d;
    }else if(k==3.){ // cloth: folds that run down, a hem where it ends
      float a=hsValue(vec2(m.x*34.+sd*31.,m.y*1.6+sd*7.)),b=hsValue(vec2(m.x*13.+sd*17.,m.y*3.1));c*=mix(1.,.62+.40*a+.34*b,1.-smoothstep(.01,.05,px));c*=1.-.25*(1.-smoothstep(.012,.014+f2.y,abs(m.y-.03)))*step(px,.01);
    }else if(k==4.){ // a folded pile
      float y=m.y/.042,r=floor(y),fade=1.-smoothstep(.012,.035,f2.y),t=hsHash(vec2(r,sd));vec3 d=mix(c,t<.3?c*.45:t<.5?vec3(max(c.r,max(c.g,c.b)))*.95:c*(.8+.4*t),.85)*(.55+.55*sin(3.14*fract(y)));c=mix(c*.85,d,fade);
    }else if(k==5.||k==6.||k==15.){
      float joint=0.;
      if(k==5.){float row=floor(m.x/.14),l=m.y/1.5+hsHash(vec2(row,sd))*7.,id=hsHash(vec2(row,floor(l)));c*=.80+.34*id;c*=.90+.18*hsValue(vec2(m.x*55.,m.y*2.5+id*40.));joint=max(1.-smoothstep(.0015,.0015+f2.x,abs(fract(m.x/.14+.5)-.5)*.14),1.-smoothstep(.0015,.0015+f2.y,abs(fract(l+.5)-.5)*1.5));}
      else if(k==6.){vec2 q=m/.6,e=abs(fract(q+.5)-.5)*.6;c*=.95+.09*hsHash(floor(q)+sd);c*=.97+.06*hsValue(m*4.);joint=max(1.-smoothstep(.002,.002+f2.x,e.x),1.-smoothstep(.002,.002+f2.y,e.y));}
      c*=1.-.45*joint*min(1.,.004/px);
      vec3 ray=hsRay();float g=pow(1.-abs(ray.y),3.);c=mix(c,vec3(1.,.96,.88)*(.35+.5*hsValue(vec2(hkPos.x+hkPos.z,hkPos.x-hkPos.z)*.9)),(k==5.?.22:.42)*g);
    }else if(k==7.){ // a lit board: pictures and lines, no words
      vec2 n=vec2(max(1.,floor(size.x/.42+.5)),max(1.,floor(size.y/.34+.5))),q=vUv*n,id=floor(q),e=fract(q);float t=hsHash(id+sd*13.),fade=1.-smoothstep(.03,.12,px);
      vec3 pic=mix(vec3(.62,.56,.48),vec3(.30,.27,.24),t);float dish=1.-smoothstep(.20,.23,length((e-vec2(.5,.62))*vec2(1.2,1.)));
      float line=step(.12,e.x)*step(e.x,.55+.3*t)*step(.10,e.y)*step(e.y,.30)*step(.45,fract(e.y*12.));vec3 d=mix(c,pic*1.1,dish);d=mix(d,c.g>.4?vec3(.08):vec3(1.),line*.8);c=mix(mix(c,pic,.25),d,fade)*1.25;
    }else if(k==8.){vec2 e=vUv*2.-1.;float r=length(e),w=max(fwidth(r),.02);if(r>1.)discard;c=mix(vec3(1.9,1.8,1.6),c*.8,smoothstep(.70-w,.70+w,r));
    }else if(k==9.)c*=1.7;
    else if(k==10.){float t=hsHash(vec2(sd,3.)),fade=1.-smoothstep(.2,.6,px/size.x);vec3 ink=t<.5?vec3(.9,.86,.75)*max(.5,c.g):c*.3;c=mix(c,ink,fade*(step(abs(vUv.x-.5),.16)*step(.3,vUv.y)*step(vUv.y,.55+.3*t)*step(.35,fract(vUv.y*21.))+.8*step(abs(vUv.y-.12),.02)));c*=.75+.4*sin(3.14*vUv.x);
    }else if(k==11.){float b=1.-smoothstep(.1,.55,length((vUv-vec2(.3+.4*hsHash(vec2(sd,4.)),.5))*vec2(size.x/size.y,1.)));c=mix(c,vec3(.9,.95,1.),b*.7)*1.5;
    }else if(k==12.){ // a wall washed by the spots over it, 1.1 m apart
      vec2 s=vec2(abs(fract(m.x/1.1)-.5)*1.1,size.y-m.y);float cone=smoothstep(0.,.35,s.y-1.6*s.x*s.x*3.)*exp(-s.y*.75);c*=.88+.42*cone;c*=.98+.04*hsValue(m*3.);
    }else if(k==13.){float e=abs(fract(m.y/.10)-.5)*.10;c*=1.-.45*(1.-smoothstep(.004,.004+f2.y,e))*min(1.,.008/px);}
    outgoingLight=c*.80;}`;
  const PAINT = `{
    float k=floor(vInk.x+.5);vec2 m=vUv*vInk.zw;float px=max(fwidth(m.y),1e-4),far=smoothstep(.01,.06,length(fwidth(hkPos)));
    if(k==1.){float y=fract(m.y/.085);outgoingLight*=mix(.62+.60*smoothstep(0.,.45,y)*(1.-smoothstep(.72,1.,y)),1.,smoothstep(.02,.06,px));outgoingLight*=.93+.12*hsValue(vec2(m.x*.8,floor(m.y/.085)));}
    outgoingLight*=.95+.07*hsValue(hkPos.xz*1.7+hkPos.y*1.1)+.05*(1.-far)*(hsHash(floor((hkPos.xz+hkPos.y*vec2(1.3,.7))*420.))-.5);
    if(k<.5)outgoingLight*=1.-.16*(1.-smoothstep(.0,.35,m.y))*vInk.y;}`;

  function kit(hk) {
    if (kits.has(hk)) return kits.get(hk);
    const T = window.THREE; if (!window.HK_PROPS.street) throw new Error('HK_PROPS.shopfront takes its metal and its reflections from HK_PROPS.street: list "street" beside "shopfront" under "props".');
    const s = window.HK_PROPS.street({ hk });
    const shade = (m, key, body) => { hk.shader(m, key, body, s.uniforms(), s.STREET); return inked(m); };
    const metal = new T.MeshStandardMaterial({ color: 0xffffff, vertexColors: true, metalness: .6, roughness: .45 });
    s.steel(metal, { tint: [1, 1, 1], blur: .16, wave: .02, grain: .2, key: "shopfront-", body: "mir=mir*vColor+.02*mir;" }); metal.userData.mergeable = false;
    const made = { paint: shade(new T.MeshStandardMaterial({ color: 0xffffff, vertexColors: true, roughness: .62 }), "hk-shopfront-paint-v1", PAINT), metal,
      inside: shade(new T.MeshBasicMaterial({ color: 0xffffff, vertexColors: true }), "hk-shopfront-inside-v1", INSIDE), glass: sheet(hk) };
    kits.set(hk, made); return made;
  }

  function build(p, B, seed) {
    const r = rng(`${seed}:${p.sells}:${p.width}:${p.at}`), W = p.width / 2, V = W - .006, zf = p.front, fl = p.floor > .05 ? p.floor : p.floor + .012, top = p.head, ceil = p.ceiling, D = p.depth, lamp = LIGHT[p.light], off = p.lamps === "off";
    let tones = p.tones ? p.tones.map(rgb) : TONES[p.sells].map(c => quiet(rgb(c))), stock = p.stock; const any = () => tones[Math.floor(r() * tones.length)], white = rgb("#f3f1ec"), dark = rgb("#1f2022"), chrome = [.62, .62, .61], wood = rgb(p.fittings ?? "#8c8072"), pale = rgb("#ddd6c8"), bars = p.fittings ? rgb(p.fittings) : chrome;
    // Light in the room at a point: strongest on the upper walls, less in corners and towards the back, a little daylight by the glass.
    const glow = (x, y, z) => { const u = clamp((y - fl) / (ceil - fl)), d = zf - z, e = Math.min(W - Math.abs(x), D - d), near = clamp(e / .5); return (off ? .10 : .56 + .32 * u * (2 - u)) * (.72 + .28 * near * (2 - near)) * (1 - .10 * clamp(d / D)) + .10 * Math.exp(-Math.max(0, d) / 1.1); };
    const lit = (q, c, k) => q.map(v => { const g = glow(...v) * k; return c.map((x, i) => x * g * lamp[i]); });

    // ---- boxes against a base line: t along it to the right for whoever looks at it, y up from the pavement, o out of it.
    const base = (x, z, rx, rz) => ({ x, z, rx, rz, at: (t, y, o) => [x + rx * t - rz * o, y, z + rz * t + rx * o], n: (a, y, o) => [rx * a - rz * o, y, rz * a + rx * o] });
    const FACE = { f: 1, t: 1.12, l: .74, r: .74, b: .62, u: .46 };
    // One face in the room; `hi` and `lo` darken its upper and lower edge, where a shelf throws its shadow.
    const put = (F, q, n, c, k, kind, w, h, hi = 1, lo = 1, uv) => { const Q = q.map(v => F.at(...v)); B.inside.face(Q, F.n(...n), lit(Q, c, k).map((v, i) => scale3(v, q.length === 4 && i > 1 ? hi : lo)), uv ?? [[0, 0], [1, 0], [1, 1], [0, 1]].slice(0, q.length), [kind, r() * 9, w, h]); };
    const box = (F, a, b, y0, y1, i, o, c, { faces = "flrt", kind = 0, side = 0, dim = 1, hi = 1, lo = 1 } = {}) => { const w = b - a, h = y1 - y0, d = o - i;
      for (const f of faces) { const k = FACE[f] * dim;
        if (f === "f") put(F, [[a, y0, o], [b, y0, o], [b, y1, o], [a, y1, o]], [0, 0, 1], c, k, kind, w, h, hi, lo); else if (f === "b") put(F, [[b, y0, i], [a, y0, i], [a, y1, i], [b, y1, i]], [0, 0, -1], c, k, kind, w, h, hi, lo);
        else if (f === "l") put(F, [[a, y0, i], [a, y0, o], [a, y1, o], [a, y1, i]], [-1, 0, 0], c, k, side, d, h, hi, lo); else if (f === "r") put(F, [[b, y0, o], [b, y0, i], [b, y1, i], [b, y1, o]], [1, 0, 0], c, k, side, d, h, hi, lo);
        else if (f === "t") put(F, [[a, y1, o], [b, y1, o], [b, y1, i], [a, y1, i]], [0, 1, 0], c, k, 0, w, d); else put(F, [[a, y0, i], [b, y0, i], [b, y0, o], [a, y0, o]], [0, -1, 0], c, k, 0, w, d); } };
    // Rings one above the other, smooth: dummies, lamps, busts. ring: [y, half width, half depth, shift along, shift out]
    const lump = (F, t, o, rings, c, n = 8, kind = 0) => { const P = (g, a) => F.at(t + (g[3] ?? 0) + g[1] * Math.cos(a), g[0], o + (g[4] ?? 0) + g[2] * Math.sin(a)), N = a => F.n(Math.cos(a), 0, Math.sin(a));
      for (let j = 0; j + 1 < rings.length; j++) for (let i = 0; i < n; i++) { const a = i / n * 2 * PI, b = (i + 1) / n * 2 * PI, q = [P(rings[j], a), P(rings[j], b), P(rings[j + 1], b), P(rings[j + 1], a)], shade = x => .62 + .42 * Math.max(0, Math.sin(x)) + .10 * Math.cos(x);
        const l = lit(q, c, 1); B.inside.face(q, [N(a), N(b), N(b), N(a)], l.map((v, m) => scale3(v, shade(m === 1 || m === 2 ? b : a))), [[i / n, 0], [(i + 1) / n, 0], [(i + 1) / n, 1], [i / n, 1]], [kind, t, 2 * PI * rings[j][1], rings[j + 1][0] - rings[j][0]]); } };

    // ---- goods. Each stands on y, or hangs from it.
    const packet = (F, t, y, o, w, h, d, c, ends = "") => box(F, t, t + w, y, y + h, o - d, o, c, { faces: "ft" + ends, kind: K.packet, hi: .78, dim: .94 });
    const bottle = (F, t, y, o, w, h, c) => { put(F, [[t, y, o], [t + w, y, o], [t + w, y + h * .68, o], [t, y + h * .68, o]], [0, 0, 1], c, 1, K.bottle, w, h); put(F, [[t + w * .33, y + h * .68, o - .004], [t + w * .67, y + h * .68, o - .004], [t + w * .67, y + h, o - .004], [t + w * .33, y + h, o - .004]], [0, 0, 1], scale3(c, .8), 1, K.plain, w, h); };
    const book = (F, t, y, o, w, h, c, e) => box(F, t, t + w, y, y + h, o - .15, o, c, { faces: "ft" + e, kind: K.book });
    const pile_ = (F, t, y, o, w, h, c) => box(F, t, t + w, y, y + h, o - .26, o, c, { kind: K.folded, side: K.folded });
    const bag = (F, t, y, o, s, c) => { const w = .30 * s, h = .21 * s, d = .12 * s, q = (o1, k, f) => put(F, [[t - w / 2, y, o1], [t + w / 2, y, o1], [t + w * .43, y + h, o - d / 2 + (o1 - o + d / 2) * .45], [t - w * .43, y + h, o - d / 2 + (o1 - o + d / 2) * .45]], [0, .2, f], c, k, K.plain, w, h);
      q(o, 1, 1); for (const e of [-1, 1]) put(F, [[t + e * w / 2, y, o - d], [t + e * w / 2, y, o], [t + e * w * .43, y + h, o - d * .27], [t + e * w * .43, y + h, o - d * .73]], [e, 0, 0], c, .7, K.plain, d, h);
      put(F, [[t - w * .43, y + h, o - d * .27], [t + w * .43, y + h, o - d * .27], [t + w * .43, y + h, o - d * .73], [t - w * .43, y + h, o - d * .73]], [0, 1, 0], c, 1, K.plain, w, d);
      const f = (y1, o1) => o - d * .73 * 0 + (o1 ?? 0) - (y1 - y) / h * d * .27; put(F, [[t - w * .41, y + h * .48, f(y + h * .48, .005)], [t + w * .41, y + h * .48, f(y + h * .48, .005)], [t + w * .40, y + h, f(y + h, .005)], [t - w * .40, y + h, f(y + h, .005)]], [0, .2, 1], scale3(c, .72), 1, K.plain, w, h);
      put(F, [[t - .018 * s, y + h * .42, f(y + h * .42, .011)], [t + .018 * s, y + h * .42, f(y + h * .42, .011)], [t + .018 * s, y + h * .56, f(y + h * .56, .011)], [t - .018 * s, y + h * .56, f(y + h * .56, .011)]], [0, .2, 1], [.72, .68, .58], 1.2, K.plain, .03, .03);
      const H = .13 * s, R = w * .26, g = .011 * s; for (let i = 0; i < 5; i++) { const a = PI * i / 5, b = PI * (i + 1) / 5, v = (x, m) => [t + (R + m) * Math.cos(x), y + h - .004 + (H + m) * Math.sin(x), o - d * .36]; put(F, [v(a, -g), v(a, g), v(b, g), v(b, -g)], [0, 0, 1], scale3(c, .8), 1, K.plain, .02, .05); } };
    const shoe = (F, t, y, o, c) => { const w = .085, sole = rgb("#e4e0d8"); box(F, t, t + w, y, y + .025, o - .27, o, r() < .5 ? sole : dark, { faces: "flr" });
      const prof = [[o - .005, .055], [o - .10, .085], [o - .17, .125], [o - .27, .135]]; for (let i = 0; i < 3; i++) { const [a, ha] = prof[i], [b, hb] = prof[i + 1]; put(F, [[t + .006, y + ha, a], [t + w - .006, y + ha, a], [t + w - .006, y + hb, b], [t + .006, y + hb, b]], [0, 1, .4], c, 1, K.plain, w, .1);
        for (const [x, n] of [[t + .003, -1], [t + w - .003, 1]]) put(F, [[x, y + .025, b], [x, y + .025, a], [x, y + ha, a], [x, y + hb, b]], [n, 0, 0], c, .78, K.plain, .1, .1); }
      put(F, [[t + .004, y + .025, o - .005], [t + w - .004, y + .025, o - .005], [t + w - .006, y + .055, o - .005], [t + .006, y + .055, o - .005]], [0, 0, 1], c, .95, K.plain, w, .03); };
    // A garment on a rail along the wall: only its edge and one flank are ever seen. `o` is the rail.
    const garment = (F, t, y, o, w, len, c) => { const P = [[o - .24, y - .10], [o - .07, y], [o + .07, y], [o + .24, y - .10], [o + .22, y - len], [o - .22, y - len]], side = (x, n, k) => { for (const i of [[0, 1, 2, 3], [0, 3, 4, 5]]) put(F, i.map(j => [x, P[j][1], P[j][0]]), [n, 0, 0], c, k, K.cloth, .44, i[1] === 1 ? .1 : len, 1, 1, i[1] === 1 ? undefined : [[0, 1], [1, 1], [1, 0], [0, 0]]); };
      side(t, -1, .78); side(t + w, 1, .78); put(F, [[t, y - .10, o + .24], [t + w, y - .10, o + .24], [t + w, y, o + .07], [t, y, o + .07]], [0, .8, .6], c, 1.05, K.plain, w, .2); put(F, [[t, y - len, o + .22], [t + w, y - len, o + .22], [t + w, y - .10, o + .24], [t, y - .10, o + .24]], [0, 0, 1], c, .95, K.cloth, w, len, .8); };
    // One shown from the front: body, sleeves, and what is worn under it.
    const shown = (F, t, y, o, c, long) => { const s = .23, h = long, body = (a, b, k, kc) => put(F, [[t + a * s, y - h, o + .10], [t + b * s, y - h, o + .10], [t + b * s * .92, y - .06, o + .08], [t + a * s * .92, y - .06, o + .08]], [0, 0, 1], kc, k, K.cloth, s, h, 1.05); const open = r() < .55, under = any();
      if (open) { body(-1, -.2, 1, c); body(.2, 1, 1, c); put(F, [[t - s * .24, y - h * .9, o + .092], [t + s * .24, y - h * .9, o + .092], [t + s * .24, y - .05, o + .075], [t - s * .24, y - .05, o + .075]], [0, 0, 1], under, .85, K.cloth, s, h); } else body(-1, 1, 1, c);
      put(F, [[t - s * .92, y - .06, o + .08], [t + s * .92, y - .06, o + .08], [t + s * .3, y, o + .02], [t - s * .3, y, o + .02]], [0, .5, 1], c, 1.1, K.plain, s, .1);
      for (const e of [-1, 1]) { put(F, [[t + e * s * 1.42, y - h * .78, o + .06], [t + e * s * 1.12, y - h * .80, o + .06], [t + e * s * .90, y - .10, o + .078], [t + e * s * .92, y - .055, o + .078]], [0, 0, 1], c, .84, K.cloth, .1, h); } };
    const dummy = (F, t, y, o, suit) => { const [a, b] = [any(), any()], skin = rgb("#cfc7ba"), pose = Math.floor(r() * 3), skirt = r() < .3, h = v => y + v;
      box(F, t - .15, t + .15, y, h(.012), o - .15, o + .15, chrome, { faces: "ft" });
      for (const e of [-1, 1]) { const ahead = pose ? 0 : e * .07; lump(F, t + e * .085, o, [[h(.012), .042, .095, 0, .03 + ahead], [h(.06), .040, .07, 0, .015 + ahead], [h(.10), .046, .052, 0, ahead], [h(.48), .058, .064, 0, ahead * .55], [h(.90), .082, .098]], skirt ? skin : suit ? a : b, 8, 0); }
      if (skirt) lump(F, t, o, [[h(.50), .215, .165], [h(.72), .19, .15], [h(.90), .165, .125], [h(1.04), .13, .10]], b, 12);
      lump(F, t, o, [[h(.80), .165, .125], [h(.92), .160, .120], [h(1.08), .132, .098], [h(1.24), .158, .118], [h(1.36), .172, .110], [h(1.43), .150, .082], [h(1.475), .085, .060], [h(1.50), .052, .052]], a, 12);
      if (suit || r() < .4) { const under = suit ? white : skin, rows = [[1.10, .004, .109], [1.24, .026, .123], [1.36, .046, .115], [1.43, .056, .087], [1.465, .060, .070]]; for (let i = 0; i < 4; i++) { const [[y0, w0, z0], [y1, w1, z1]] = [rows[i], rows[i + 1]]; put(F, [[t - w0, h(y0), o + z0], [t + w0, h(y0), o + z0], [t + w1, h(y1), o + z1], [t - w1, h(y1), o + z1]], [0, .2, 1], under, .95, 0, .1, .1); } }
      for (const e of [-1, 1]) { const bent = pose === 1 && e > 0, w = pose === 2 ? .09 : .025, top_ = [[h(1.33), .050, .058, -e * .012], [h(1.41), .046, .054, -e * .030], [h(1.452), .022, .034, -e * .058]];
        lump(F, t + e * .205, o, bent ? [[h(1.03), .030, .034, -e * .10, .20], [h(1.06), .040, .046, e * .02, .09], [h(1.13), .044, .050, e * .045, .015], ...top_] : [[h(.82), .031, .036, e * w, .055], [h(1.10), .040, .046, e * w * .7, .012], ...top_], a, 8);
        lump(F, t + e * (bent ? .105 : .205 + w), o + (bent ? .20 : .055), bent ? [[h(1.00), .012, .03], [h(1.04), .024, .036, 0, .02]] : [[h(.67), .010, .022, 0, .012], [h(.74), .017, .036, 0, .008], [h(.83), .022, .026]], skin, 6); }
      lump(F, t, o, [[h(1.46), .050, .052], [h(1.555), .046, .052, 0, .006], [h(1.585), .056, .072, 0, .014], [h(1.65), .070, .092, 0, .010], [h(1.715), .074, .094, 0, .002], [h(1.765), .058, .074, 0, -.002], [h(1.795), .024, .034, 0, -.004], [h(1.80), .002, .002, 0, -.004]], skin, 10); };

    // ---- furniture
    const goodsOn = (F, a, b, y, high, o, deep, kind) => { // one board of goods, their fronts at o; `high` is the free height over it
      let t = a + .03; const room = () => b - .03 - t;
      if (kind === "bags") { for (const n = Math.max(1, Math.floor((b - a) / .44)), s = (b - a) / n; t < b - .2; t += s) if (r() < stock) { const k = Math.min(1.15, (high - .03) / .36) * (.8 + .2 * r()); bag(F, t + s / 2 - .03, y, o - .05 - .06 * r(), k, any()); } return; }
      if (kind === "shoes") { for (; room() > .20; t += .30) if (r() < stock) { const c = any(); shoe(F, t, y, o - .02, c); shoe(F, t + .10, y, o - .02 - .03 * r(), c); } return; }
      if (kind === "clothes") { for (; room() > .34; t += .38) if (r() < stock) pile_(F, t, y, o - .03, .32, Math.min(high - .05, .10 + .042 * Math.floor(r() * 4)), any()); return; }
      if (kind === "jewels") { for (; room() > .10; t += .16) if (r() < stock) { if (r() < .5) lump(F, t + .06, o - .10, [[y, .045, .03], [y + Math.min(high - .04, .13), .035, .02], [y + Math.min(high - .02, .16), .012, .012]], r() < .6 ? white : dark, 6); else box(F, t, t + .11, y, y + .035, o - .13, o - .02, r() < .5 ? dark : white); box(F, t + .04, t + .07, y + .036, y + .055, o - .07, o - .05, tones[Math.floor(r() * tones.length)], { faces: "ftlr", dim: 1.5 }); } return; }
      if (kind === "phones") { for (; room() > .16; t += .15) if (r() < stock) { const h = Math.min(high - .04, .19); if (h > .1 && r() < .7) packet(F, t, y, o - .04, .11, h, .07, any(), "lr"); else { box(F, t, t + .085, y, y + .02, o - .20, o - .06, dark, { faces: "flr" }); put(F, [[t, y + .021, o - .06], [t + .085, y + .021, o - .06], [t + .085, y + .021, o - .20], [t, y + .021, o - .20]], [0, 1, 0], any(), 1, K.screen, .085, .14); } } return; }
      while (room() > .03) { // packets, bottles, books: runs of one sort, as shops fill a shelf
        const c = any(), n = kind === "books" ? 1 : 2 + Math.floor(r() * 5), round = kind === "drinks" || (kind !== "books" && r() < .28), w = kind === "books" ? .022 + .03 * r() : round ? .062 + .02 * r() : .055 + .07 * r(), h = Math.min(high - .03, high * (.52 + .40 * r())), z = o - .015 - .04 * r(); if (room() < w) break;
        for (let i = 0; i < n && room() >= w; i++, t += w * (kind === "books" ? 1.02 : 1.06)) { if (r() > stock) continue; const e = (i === 0 ? "l" : "") + (i === n - 1 ? "r" : "");
          if (kind === "books") book(F, t, y, z, w, h, c, r() < .15 ? "r" : ""); else if (round) bottle(F, t, y, z, w, h, c); else packet(F, t, y, z, w, h, Math.min(.12, deep - .06), c, e); }
        if (kind === "books" && r() < .06) t += .05 + .1 * r(); } };
    const ROWS = { bags: .46, shoes: .30, clothes: .36, jewels: .30, phones: .34, books: .33, drinks: .31, cosmetics: .27, medicine: .25 };
    // Shelves on a base line: back, uprights, boards with a light edge, goods, price cards.
    const shelves = (F, a, b, y0, y1, kind, { deep = .36, back = true, board = p.fittings ? rgb(p.fittings) : kind === "books" || kind === "bags" ? wood : pale, from = 0, rows = null, cards = p.cards } = {}) => { const n = rows ?? Math.max(1, Math.round((y1 - y0) / ROWS[kind])), H = (y1 - y0) / n, m = Math.max(1, Math.round((b - a) / 1.1)), o = from + deep, bc = scale3(rgb(p.back ?? p.wall), .82);
      
      for (let i = 0; i <= m; i++) { const t = clamp(a + (b - a) * i / m, a + .012, b - .012); box(F, t - .012, t + .012, y0, y1, from + .02, o - .004, scale3(board, .8), { faces: "flrt" }); }
      for (let j = 0; j < n; j++) { const y = y0 + H * j; if (back) box(F, a, b, y, y + H, from + .004, from + .02, bc, { faces: "f", dim: .84, hi: .62, lo: .9 }); for (let i = 0; i < m; i++) { const s = a + (b - a) * i / m + .012 + (i ? 0 : .012), e = a + (b - a) * (i + 1) / m - .012 - (i === m - 1 ? .012 : 0); box(F, s, e, y, y + .022, from + .02, o, board, { faces: j ? "ftu" : "ft", lo: 1.05 }); goodsOn(F, s, e, y + .022, H - .022, o - .02, deep, kind);
          if (cards && r() < .35) { const x = s + (e - s) * (.1 + .7 * r()), c = rgb(cards); box(F, x, x + .10, y - .035, y + .035, o + .002, o + .006, c, { faces: "f", dim: 1.1 }); } } }
      if (y1 < fl + 2.6) box(F, a, b, y1, y1 + .022, from + .004, o, board, { faces: "ftu" }); };
    const rail = (F, a, b, y, len, o = .32, stand = 0) => { box(F, a, b, y, y + .025, o - .012, o + .012, bars, { faces: "ftu" }); if (stand) for (const t of [a, b - .025]) box(F, t, t + .025, stand, y, o - .012, o + .012, bars); else for (const t of [a + .02, b - .04]) box(F, t, t + .02, y + .001, y + .024, 0, o - .012, bars, { faces: "lrt" });
      let t = a + .06, c = any(); while (t < b - .10) { if (r() < .5) c = any(); const w = .03 + .035 * r(); if (r() < stock) garment(F, t, y + .012, o, w, len * (.86 + .2 * r()), c); t += w + .012 + .03 * r(); } };
    const table = (F, a, b, y0, h, i, o, c = wood) => { box(F, a, b, y0 + h - .04, y0 + h, i, o, c, { faces: "flrtu" }); for (const t of [a + .04, b - .09]) for (const d of [i + .04, o - .09]) box(F, t, t + .05, y0, y0 + h - .04, d, d + .05, scale3(c, .8), { faces: "flrb" }); };
    // A block to walk round: goods to the street and to the back.
    const gondola = (x, z, w, h, kind) => { const A = base(x - w / 2, z, 1, 0), C = base(x + w / 2, z, -1, 0); for (const F of [A, C]) shelves(F, 0, w, fl + .06, fl + h, kind, { deep: .32 }); for (const s of [0, 1]) { const E = s ? base(x + w / 2, z + .32, 0, -1) : base(x - w / 2, z - .32, 0, 1); box(E, 0, .64, fl, fl + h + .022, 0, .02, pale, { faces: "flrt" }); } for (const F of [A, C]) box(F, 0, w, fl, fl + .06, .02, .30, dark, { faces: "f" }); };

    // ---- the room
    const shell = () => { const nx = Math.max(2, Math.round(p.width / .9)), nd = Math.max(2, Math.round(D / .9)), wall = rgb(p.wall), back = rgb(p.back ?? p.wall), F = base(0, zf, 1, 0), wash = p.lamps === "spots" ? K.wash : 0, H = ceil - fl;
      const floorKind = { tile: K.tiles, wood: K.planks, plain: K.floor }[p.flooring], fc = rgb(p.floorColour), cc = rgb(p.ceilingColour), z = d => -D * d / nd, X = i => -W + p.width * i / nx;
      const sheet = (q, n, c, k, kind, uv) => { const Q = q.map(v => F.at(...v)); B.inside.face(Q, F.n(...n), lit(Q, c, k), uv, [kind, 1, 1, n[1] ? 1 : H]); };
      for (let i = 0; i < nx; i++) { for (let d = 0; d < nd; d++) { const q = [[X(i), z(d)], [X(i + 1), z(d)], [X(i + 1), z(d + 1)], [X(i), z(d + 1)]]; sheet(q.map(([a, o]) => [a, fl, o]), [0, 1, 0], fc, .90, floorKind, q); sheet(q.map(([a, o]) => [a, ceil, o]), [0, -1, 0], cc, .84, 0); }
        // uv of a wall: metres along, and up in shares of its height.
        for (const [y0, y1] of [[0, .5], [.5, 1]]) sheet([[X(i), y0], [X(i + 1), y0], [X(i + 1), y1], [X(i), y1]].map(([a, y]) => [a, fl + H * y, -D]), [0, 0, 1], back, 1, wash, [[X(i), y0], [X(i + 1), y0], [X(i + 1), y1], [X(i), y1]]); }
      for (const s of [-1, 1]) for (let d = 0; d < nd; d++) for (const [y0, y1] of [[0, .5], [.5, 1]]) { const q = [[d, y0], [d + 1, y0], [d + 1, y1], [d, y1]]; sheet(q.map(([e, y]) => [s * V, fl + H * y, z(e)]), [-s, 0, 0], wall, .94, wash, q.map(([e, y]) => [-z(e), y])); } };
    const lamps = () => { const F = base(0, zf, 1, 0), nx = Math.max(1, Math.round(p.width / 1.3)), nd = Math.max(1, Math.round((D - .3) / 1.4)), down = (a, o, s, kind, c = white, w = s) => put(F, [[a - s, ceil - .008, o - w], [a + s, ceil - .008, o - w], [a + s, ceil - .008, o + w], [a - s, ceil - .008, o + w]], [0, -1, 0], c, 1, kind, 2 * s, 2 * w);
      for (let i = 0; i < nx; i++) for (let j = 0; j < nd; j++) { const a = -W + p.width * (i + .5) / nx, o = -(D * (j + .5) / nd);
        if (p.lamps === "spots") down(a, o, .075, K.spot); else if (p.lamps === "panels") { if ((i + j) % 2 === 0 || nx < 3) down(a, o, .29, K.glow, scale3(white, .8)); } else if (p.lamps === "tubes") { const l = Math.min(.6, D / nd * .42); box(F, a - .03, a + .03, ceil - .05, ceil, o - l, o + l, white, { faces: "lrfbu", kind: K.glow, side: K.glow, dim: 1.6 }); }
        else if (p.lamps === "pendants" && ceil - fl > 2.4) { const y = Math.max(fl + 2.05, ceil - 1); box(F, a - .004, a + .004, y + .2, ceil, o - .004, o + .004, dark, { faces: "flr" }); lump(F, a, o, [[y, .16, .16], [y + .1, .12, .12], [y + .2, .02, .02]], rgb("#3a3a3c"), 10); put(F, [[a - .14, y + .01, o - .14], [a + .14, y + .01, o - .14], [a + .14, y + .01, o + .14], [a - .14, y + .01, o + .14]], [0, -1, 0], white, 1, K.spot, .28, .28); } else down(a, o, .075, K.spot); } };
    function furnish() { const kind = p.sells, H = Math.min(2.3, ceil - fl - .22), header = p.header && ceil - fl > H + .2 ? Math.min(.42, ceil - fl - H - .05) : 0, walls = [[base(-V, zf - .35, 0, -1), D - .35], [base(-W, zf - D, 1, 0), p.width], [base(V, zf - D, 0, 1), D - .35]];
      if (kind === "nothing") return;
      const packed = ["medicine", "cosmetics", "drinks"].includes(kind);
      walls.forEach(([F, L], w) => { const isBack = w === 1, inset = isBack && D > 1.2 ? .50 : .05, a = inset, b = L - inset; if (b - a < .5 || D < 1.5 && (!isBack || p.window === "cases")) return;
        if (header) { box(F, a, b, fl + H + .03, fl + H + header, 0, .30, rgb(p.header), { faces: "flru", dim: 1.1 }); }
        if (kind === "food") { if (isBack) { const n = Math.max(1, Math.round((b - a) / 1.2)); box(F, a, b, fl, fl + 1.05, .75, 1.35, wood, { kind: K.slats }); box(F, a - .02, b + .02, fl + 1.05, fl + 1.10, .72, 1.39, dark, { faces: "flrtu" }); for (let i = 0; i < n; i++) box(F, a + (b - a) * i / n + .04, a + (b - a) * (i + 1) / n - .04, fl + 1.75, Math.min(ceil - .1, fl + 2.45), 0, .05, i % 3 === 1 ? dark : white, { faces: "flrt", kind: K.board });
            for (let t = a + .3; t < b - .5; t += .7) if (r() < stock) { const c = any(); box(F, t, t + .34, fl + 1.10, fl + 1.12, .95, 1.2, white); for (let i = 0; i < 3; i++) lump(F, t + .07 + i * .10, 1.08, [[fl + 1.12, .045, .045], [fl + 1.18, .04, .04], [fl + 1.20, .012, .012]], c, 6); } } return; }
        if (kind === "jewels") { const n = Math.max(1, Math.floor((b - a) / .9)); for (let i = 0; i < n; i++) { const t = a + (b - a) * (i + .5) / n; if (isBack || i > 0) { box(F, t - .34, t + .34, fl + 1.25, fl + 1.97, .01, .03, [1, .97, .9], { faces: "f", dim: 1.15 }); for (const [x0, x1] of [[t - .37, t - .34], [t + .34, t + .37]]) box(F, x0, x1, fl + 1.22, fl + 2, 0, .16, wood); for (const y of [1.22, 1.97]) box(F, t - .34, t + .34, fl + y, fl + y + .03, 0, .155, wood, { faces: "ftu" }); lump(F, t, .10, [[fl + 1.25, .10, .04], [fl + 1.45, .08, .035], [fl + 1.52, .03, .025], [fl + 1.60, .028, .02]], r() < .5 ? dark : white, 8); } }
          const c0 = isBack ? .55 : .9, e = isBack ? 1 : .4; if (b - a > 2 * e + .5) { box(F, a + e, b - e, fl, fl + .72, c0 + .02, c0 + .48, wood, { faces: "flr" }); box(F, a + e, b - e, fl + .72, fl + .74, c0, c0 + .50, white, { faces: "ftlr", dim: 1.2 }); goodsOn(F, a + e + .05, b - e - .05, fl + .74, .16, c0 + .46, .4, "jewels"); showcase.push([F, a + e, b - e, fl + .74, fl + .96, c0, c0 + .50]); } return; }
        const units = Math.max(1, Math.round((b - a) / (kind === "clothes" ? 1.25 : 2.2)));
        for (let i = 0; i < units; i++) { const s = a + (b - a) * i / units + .02, e = a + (b - a) * (i + 1) / units - .02, u = r();
          if (kind === "clothes") { box(F, s, e, fl + .08, fl + H, .004, .018, scale3(rgb(p.back ?? p.wall), .9), { faces: "f" });
            if (D < 1.2 || u < .42 && H > 2) { const low = Math.min(1.02, H * .48), l = Math.min(.82, low * .84); rail(F, s, e, fl + H - .22, l); rail(F, s, e, fl + low, l); if (p.cards) { const t = s + (e - s) * (.3 + .4 * r()); box(F, t - .10, t + .10, fl + low - .15, fl + low + .012, .33, .338, rgb(p.cards), { faces: "flrtu", dim: 1.1 }); } } else if (u < .74) { rail(F, s, e, fl + 1.12, .86); for (let t = s + .34; t < e - .3; t += .72) { box(F, t - .2, t + .2, fl + H - .12, fl + H - .10, .018, .05, chrome, { faces: "ftu" }); shown(F, t, fl + H - .10, .03, any(), .66 + .1 * r()); } } else { shelves(F, s, e, fl + 1.32, fl + H, "clothes", { deep: .34, back: false, from: .018 }); rail(F, s, e, fl + 1.12, .85); } }
          else if (kind === "drinks" && isBack) { const m = Math.max(1, Math.round((e - s) / .68)); shelves(F, s, e, fl + .14, fl + 1.98, "drinks", { deep: .5, board: white }); box(F, s, e, fl, fl + .14, 0, .52, dark, { faces: "flr" }); box(F, s, e, fl + 2.004, fl + 2.26, 0, .54, white, { faces: "flru", dim: 1.25 }); for (let j = 0; j <= m; j++) { const t = s + (e - s) * j / m; box(F, clamp(t - .022, s, e), clamp(t + .022, s, e), fl + .14, fl + 2.004, .505, .535, chrome, { faces: "flr", dim: .8 }); } }
          else { shelves(F, s, e, fl + .10, fl + H, kind === "drinks" ? (u < .5 ? "medicine" : "drinks") : kind); box(F, s, e, fl, fl + .10, 0, .32, dark, { faces: "f" }); } } });

      // ---- the middle of the floor, with the way in from each door left free
      const free = W - (kind === "jewels" ? 1.6 : 1.25), d0 = p.window === "nothing" ? 1.2 : 1.75, d1 = D - (kind === "food" ? 2.2 : 1.45), doors = p.bays.filter(b => b.kind === "door" || b.kind === "open" && b.x1 - b.x0 < 2.2).map(b => (b.x0 + b.x1) / 2);
      if (!p.stands || free < .35 || d1 < d0 || kind === "jewels") return;
      const wide = packed ? 1.5 : kind === "food" ? .7 : 1.3, nx = Math.max(1, Math.floor(2 * free / (wide + .95))), nd = Math.max(1, Math.floor((d1 - d0) / 1.6) + 1), F = base(0, zf, 1, 0);
      for (let i = 0; i < nx; i++) for (let j = 0; j < nd; j++) { const x = nx === 1 ? 0 : -free + wide / 2 + (2 * free - wide) * i / (nx - 1), d = nd === 1 ? (d0 + d1) / 2 : d0 + (d1 - d0) * j / (nd - 1), w = Math.min(wide, 2 * free); if (d < 2.4 && doors.some(m => Math.abs(m - x) < w / 2 + .35) && nx > 1) continue;
        if (packed) gondola(x, zf - d, w, 1.35 + .2 * Math.floor(r() * 2), kind);
        else if (kind === "food") { table(F, x - .33, x + .33, fl, .74, -d - .33, -d + .33); for (const s of [-1, 1]) { const o = -d + s * .62; box(F, x - .2, x + .2, fl + .42, fl + .46, o - .2, o + .2, any(), { faces: "flrtbu" }); for (const a of [-.18, .15]) for (const e of [-.18, .15]) box(F, x + a, x + a + .03, fl, fl + .42, o + e, o + e + .03, dark, { faces: "flr" }); box(F, x - .2, x + .2, fl + .46, fl + .86, o + s * .185 - .015, o + s * .185 + .015, any(), { faces: "flrtb" }); } }
        else if (kind === "clothes" && (i + j) % 2) rail(F, x - w / 2, x + w / 2, fl + 1.32, .92, -d, fl);
        else { const h = kind === "phones" ? .92 : .76; table(F, x - w / 2, x + w / 2, fl, h, -d - .38, -d + .38, kind === "phones" ? pale : wood); goodsOn(F, x - w / 2 + .05, x + w / 2 - .05, fl + h, kind === "bags" ? .42 : .24, -d + .33, .3, kind); if (kind !== "bags") goodsOn(F, x - w / 2 + .05, x + w / 2 - .05, fl + h, kind === "books" ? .20 : .24, -d - .02, .3, kind); } } }

    // ---- right behind the glass
    const showcase = [];
    function display() { const F = base(0, zf, 1, 0), panes = p.bays.filter(b => b.kind === "glass" || b.kind === "open" && p.window === "figures"), y = p.sillTop > fl + .05 ? p.sillTop : fl; if (!panes.length || p.window === "nothing") return;
      if (p.window === "figures") { const total = panes.reduce((t, b) => t + b.x1 - b.x0, 0); let left = p.figures; panes.forEach((b, i) => { const n = i === panes.length - 1 ? left : Math.min(left, Math.round(p.figures * (b.x1 - b.x0) / total)); left -= n; if (!n) return; if (y > fl) box(F, b.x0 + .06, b.x1 - .06, fl, y, -1.05, -.10, pale); for (let j = 0; j < n; j++) dummy(F, b.x0 + (b.x1 - b.x0) * (j + .5) / n, y, -.55 - .22 * (j % 2), r() < .5); }); return; }
      for (const b of panes) { const a = b.x0 + .10, e = b.x1 - .10, w = e - a; if (w < .4) continue;
        if (p.window === "cases") { const G = base(a, zf - .60, 1, 0), t = Math.min(top - .10, fl + 2.7), y0 = Math.max(y, fl + .16), kind = p.sells === "nothing" ? "books" : p.sells; box(G, 0, w, fl, y0, 0, .46, pale, { faces: "flrtb" }); box(G, 0, w, y0, t, -.004, 0, white, { faces: "b" }); shelves(G, 0, w, y0, t, kind, { deep: .40, board: white }); box(G, .03, w - .03, t + .022, t + .045, .30, .40, white, { faces: "fu", kind: K.glow }); }
        else if (p.window === "blocks") { const n = Math.max(1, Math.floor(w / .62)); for (let i = 0; i < n; i++) { const t = a + w * (i + .5) / n, h = (i % 2 ? .55 : .85) + (y - fl), s = .20; box(F, t - s, t + s, fl, fl + h, -.75, -.35, pale, { faces: "flrtb" }); goodsOn(F, t - s, t + s, fl + h, p.sells === "bags" ? .46 : .24, -.36, .36, ["bags", "shoes", "jewels", "phones", "books"].includes(p.sells) ? p.sells : "cosmetics"); } }
        else { const h = Math.max(.74, y - fl + .05); table(F, a, e, fl, h, -.95, -.25); goodsOn(F, a + .05, e - .05, fl + h, .34, -.30, .3, p.sells === "nothing" ? "books" : p.sells); goodsOn(F, a + .05, e - .05, fl + h, .34, -.62, .3, p.sells === "nothing" ? "books" : p.sells); } } }

    // ---- what only this shop has, where the caller saw it
    function own() { for (const q of p.own) { const [w, h] = q.size, side = q.on === "left" ? base(-V, zf, 0, -1) : q.on === "right" ? base(V, zf - D, 0, 1) : null, F = side ?? (q.on === "back" ? base(-V, zf - D, 1, 0) : base(-V, zf, 1, 0)), t = q.on === "left" ? q.at[0] : q.on === "right" ? D - q.at[0] : q.at[0] + V, a = clamp(t - w / 2, .002, (side ? D : 2 * V) - w - .002), b = a + w;
        const i = q.on === "glass" ? -.006 - q.out - q.deep : q.on === "floor" ? -q.at[1] - q.deep : .024 + q.out, o = i + q.deep, c = q.colour && rgb(q.colour), keep = [tones, stock]; if (q.tones) { tones = q.tones.map(rgb); stock = q.stock; }
        if (q.what === "panel" || q.what === "box") { const y0 = q.y0 + (q.what === "box" && q.y0 < fl + .002 ? .001 : 0); box(F, a, b, y0, q.y1, i, o, c, { faces: q.paint ? "lrtbu" : "flrtbu", kind: q.lit ? K.glow : 0, side: 0, dim: q.lit ? .62 : 1.05 }); if (q.what === "panel" && q.out > .05 && q.y1 < ceil - .02) for (const t of [a + w * .1, b - w * .1]) box(F, t - .003, t + .003, q.y1 - .002, ceil, i + .002, i + .008, chrome, { faces: "flr" }); if (q.paint) { const Q = [[a, y0, o], [b, y0, o], [b, q.y1, o], [a, q.y1, o]].map(v => F.at(...v)); B.drawn.push({ p, q: Q, n: F.n(0, 0, 1), paint: q.paint, w, h, c: q.lit ? null : lit(Q, [1, 1, 1], 1.05) }); } }
        else if (q.what === "shelves") shelves(base(...(z => [F.at(0, 0, z)[0], F.at(0, 0, z)[2]])(i), F.rx, F.rz), a, b, q.foot + .001, q.y1 - .023, q.sells, { deep: q.deep, board: q.board ? rgb(q.board) : undefined, back: q.back, rows: q.rows, cards: null });
        else rail(F, a, b, q.foot - .025, h, q.on === "floor" ? i + .12 : q.out, q.on === "floor" ? fl : 0);
        [tones, stock] = keep; } }

    // ---- the front itself, in daylight
    const F0 = base(0, 0, 1, 0), fw = p.frameWidth, frame = fw ? rgb(p.frame) : chrome, quadrants = [[0, 0], [1, 0], [1, 1], [0, 1]];
    const plate = (b, q, n, c, w, h, kind = 0, dirt = 0) => b.face(q, n, c, quadrants, [kind, dirt, w, h]);
    const solid = (b, x0, x1, y0, y1, z0, z1, c, faces = "flrt", kind = 0, dirt = 0) => { const w = x1 - x0, h = y1 - y0, d = z1 - z0; for (const f of faces) {
      if (f === "f") plate(b, [[x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]], [0, 0, 1], c, w, h, kind, dirt); else if (f === "b") plate(b, [[x1, y0, z0], [x0, y0, z0], [x0, y1, z0], [x1, y1, z0]], [0, 0, -1], c, w, h);
      else if (f === "l" || f === "r") { const x = f === "l" ? x0 : x1; plate(b, [[x, y0, z0], [x, y0, z1], [x, y1, z1], [x, y1, z0]], [f === "l" ? -1 : 1, 0, 0], c, d, h, 0, dirt); } else { const y = f === "t" ? y1 : y0; plate(b, [[x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1]], [0, f === "t" ? 1 : -1, 0], c, w, d); } } };
    const pane = (x0, x1, y0, y1, z) => { if (x1 - x0 > .02 && y1 - y0 > .02) B.glass.face([[x0, y0, z], [x1, y0, z], [x1, y1, z], [x0, y1, z]], [0, 0, 1], [1, 1, 1], quadrants, [r() * 9, r() * 9, x1 - x0, y1 - y0]); };
    const grip = (x, y0, y1, z) => { const n = 7, R = .016; for (let i = 0; i < n; i++) { const a = i / n * 2 * PI, b = (i + 1) / n * 2 * PI, v = (t, y) => [x + R * Math.cos(t), y, z + R * Math.sin(t)]; B.metal.face([v(a, y0), v(b, y0), v(b, y1), v(a, y1)], [a, b, b, a].map(t => [Math.cos(t), 0, Math.sin(t)]), chrome); } for (const y of [y0 + .10, y1 - .13]) solid(B.metal, x - .01, x + .01, y, y + .03, z - .08, z, chrome, "lrtu"); };
    function front() {
      const cheek = rgb(p.reveal), bar = Math.max(fw, .03), M = B.metal, edge = W - .006; // the wall may have edges of its own in the hole: stay clear of them
      for (const s of [-1, 1]) plate(B.paint, [[s * edge, 0, zf], [s * edge, 0, 0], [s * edge, top, 0], [s * edge, top, zf]], [-s, 0, 0], cheek, p.setback, top, 0, 1);
      plate(B.paint, [[-W, top - .006, zf], [W, top - .006, zf], [W, top - .006, 0], [-W, top - .006, 0]], [0, -1, 0], cheek, p.width, p.setback);
      const stone = p.steps ? rgb(p.base) : scale3(rgb(p.floorColour), .85); if (p.steps) for (let i = 0; i < p.steps; i++) { const h = p.floor / p.steps, z0 = -i * p.going, z1 = i === p.steps - 1 ? zf : z0 - p.going; plate(B.paint, [[-W, i * h, z0], [W, i * h, z0], [W, (i + 1) * h, z0], [-W, (i + 1) * h, z0]], [0, 0, 1], scale3(stone, .8), p.width, h, 0, 1); plate(B.paint, [[-W, (i + 1) * h, z0], [W, (i + 1) * h, z0], [W, (i + 1) * h, z1], [-W, (i + 1) * h, z1]], [0, 1, 0], stone, p.width, p.going); }
      else { if (fl <= .05) plate(B.paint, [[-W, 0, 0], [W, 0, 0], [W, fl, 0], [-W, fl, 0]], [0, 0, 1], stone, p.width, fl); plate(B.paint, [[-W, fl, 0], [W, fl, 0], [W, fl, zf], [-W, fl, zf]], [0, 1, 0], stone, p.width, p.setback); }
      const post = Math.max(fw, .012), upright = i => i === 0 ? [-W, -W + post] : i === p.bays.length ? [W - post, W] : [p.bays[i].x0 - post / 2, p.bays[i].x0 + post / 2], thin = fw === 0, dz = thin ? .012 : .05;
      for (let i = 0; i <= p.bays.length; i++) { const [a, b] = upright(i), next = [p.bays[i - 1], p.bays[i]].filter(Boolean); if (next.every(b => b.kind === "open")) continue; solid(M, a, b, fl, top, zf - dz - .004, zf + dz + .004, thin ? chrome : frame, "flrb"); if (p.lit) { const m = (a + b) / 2, h = Math.max(.025, post / 2 - .004), z = zf + dz + .012; box(base(0, 0, 1, 0), m - h, m + h, fl + .02, top - .02, zf + dz + .004, z, white, { faces: "flr", kind: K.glow, side: K.glow, dim: 1.4 }); } }
      p.bays.forEach((bay, i) => { const a = upright(i)[1], b = upright(i + 1)[0], w = b - a;
        if (bay.kind === "open") { if (p.fascia || fw) solid(M, a, b, top - bar, top, zf - .05, zf + .05, frame, "fbu"); return; }
        if (bay.kind === "wall") { solid(B.paint, a, b, fl, top, zf - .1, zf + .03, rgb(p.base), "fb", 0, 1); return; }
        if (bay.kind === "shutter") { const box_ = Math.min(.28, (top - fl) * .12); solid(B.paint, a, b, fl + .10, top - box_, zf - .02, zf, rgb("#a3a4a1"), "fb", 1); solid(M, a, b, fl, fl + .10, zf - .03, zf + .025, chrome, "fbt"); solid(M, a, b, top - box_, top, zf - .1, zf + .045, frame, "fbu"); return; }
        solid(M, a, b, top - bar, top, zf - .05, zf + .05, frame, "fbu");
        if (p.transom !== null) solid(M, a, b, p.transom, p.transom + bar, zf - .045, zf + .045, frame, "fbtu");
        const above = p.transom === null ? top - bar : p.transom;
        if (bay.kind === "glass") { const y0 = p.sill > 0 ? p.sillTop : fl; if (p.sill > 0) solid(B.paint, a, b, fl, y0, zf - .06, zf + .035, rgb(p.base), "fb", 0, 1); solid(M, a, b, y0, y0 + bar, zf - .05, zf + .05, frame, "fbt");
          const [nx, ny] = p.grid, g = thin ? .008 : Math.min(.045, fw), low = y0 + bar, rows = [[low, above, ny]]; if (p.transom !== null) rows.push([p.transom + bar, top - bar, 1]);
          for (const [s, e, n] of rows) { for (let k = 1; k < nx; k++) { const x = a + w * k / nx; solid(M, x - g / 2, x + g / 2, s, e, zf - .035, zf + .035, thin ? chrome : frame, "flrb"); } for (let k = 1; k < n; k++) { const y = s + (e - s) * k / n; for (let m = 0; m < nx; m++) solid(M, a + w * m / nx + (m ? g / 2 : 0), a + w * (m + 1) / nx - (m < nx - 1 ? g / 2 : 0), y - g / 2, y + g / 2, zf - .031, zf + .031, frame, "fbtu"); }
            for (let k = 0; k < nx; k++) for (let m = 0; m < n; m++) pane(a + w * k / nx, a + w * (k + 1) / nx, s + (e - s) * m / n, s + (e - s) * (m + 1) / n, zf); }
          return; }
        // Doors: leaves hung between the uprights, each a frame of its own (or a bare sheet with a shoe), with a bar to pull.
        const n = w > 1.25 ? 2 : 1, lw = w / n, y1 = above - .006, st = thin ? 0 : Math.min(.07, lw * .12), shoe_ = thin ? .09 : .14;
        for (let k = 0; k < n; k++) { const l = a + lw * k + .004, m = a + lw * (k + 1) - .004, z0 = zf - .022, z1 = zf + .022, c = thin ? chrome : frame; solid(M, l, m, fl + .008, fl + shoe_, z0, z1, c, "fbt"); solid(M, l, m, y1 - (thin ? .05 : .07), y1, z0, z1, c, "fbu"); if (st) { solid(M, l, l + st, fl + shoe_, y1 - .07, z0, z1, c, "fbrl"); solid(M, m - st, m, fl + shoe_, y1 - .07, z0, z1, c, "fblr"); }
          pane(l + st, m - st, fl + shoe_, y1 - (thin ? .05 : .07), zf); const hx = n === 1 ? m - st - .07 : k ? l + st / 2 + .05 : m - st / 2 - .05; grip(hx, fl + .80, fl + 1.55, zf + .08); }
        if (p.transom !== null) pane(a, b, p.transom + bar, top - bar, zf); });
      if (p.fascia) { const { y0, y1, out, colour, under } = p.fascia; solid(B.paint, -W, W, y0, y1, 0, out, rgb(colour), "flrtu"); const nl = Math.max(1, Math.round(p.width / 1.2)), z = Math.max(out / 2, .04), glowing = (x0, x1, h, kind) => { const q = [[x0, y0 - .006, z - h], [x1, y0 - .006, z - h], [x1, y0 - .006, z + h], [x0, y0 - .006, z + h]]; B.inside.face(q, [0, -1, 0], [1, .95, .85], quadrants, [kind, 0, x1 - x0, 2 * h]); };
        if (under !== "none" && out < .1) window.HK_PROPS.lib.accepting("shopfront", {}).wrong(`lamps under a fascia need fascia.out of 0.1 or more, not ${out}.`); if (under === "strip") glowing(-W + .05, W - .05, .015, K.glow); else if (under === "spots") for (let i = 0; i < nl; i++) { const x = -W + p.width * (i + .5) / nl; glowing(x - .045, x + .045, .045, K.spot); } }
    }
    front(); if (p.closed) return; shell(); if (!off) lamps(); furnish(); display(); own();
    // Glass over the counters: a top and a front.
    for (const [F, a, b, y0, y1, i, o] of showcase) for (const [q, n] of [[[[a, y1, o], [b, y1, o], [b, y1, i], [a, y1, i]], [0, 1, 0]], [[[a, y0, o], [b, y0, o], [b, y1, o], [a, y1, o]], [0, 0, 1]]]) B.glass.face(q.map(v => F.at(...v)), F.n(...n), [1, 1, 1], quadrants, [r() * 9, 0, b - a, .3]);
  }

  return (plans, hk, seed) => {
    const T = window.THREE, M = kit(hk), B = { paint: pile(), metal: pile(), inside: pile(), glass: pile() }, drawn = [];
    for (const p of plans) { for (const b of Object.values(B)) b.place(p.at, p.turn); build(p, { ...B, drawn }, seed); }
    // The faces the callers drew, on one picture for the whole set.
    const pictures = () => { const WIDE = 1024, b = pile(); let x = 0, y = 0, row = 0; const cells = drawn.map(d => { const k = Math.min(300, 508 / Math.max(d.w, d.h)), W = Math.max(8, Math.round(d.w * k)), H = Math.max(8, Math.round(d.h * k)); if (x + W + 4 > WIDE) { y += row; x = row = 0; } const cell = [d, x + 2, y + 2, W, H]; x += W + 4; row = Math.max(row, H + 4); return cell; }), high = 2 ** Math.ceil(Math.log2(y + row)), c = document.createElement("canvas"); c.width = WIDE; c.height = high; const g = c.getContext("2d");
      for (const [d, u, v, W, H] of cells) { g.save(); g.beginPath(); g.rect(u - 1, v - 1, W + 2, H + 2); g.clip(); g.translate(u, v); d.paint(g, W, H); g.restore(); b.place(d.p.at, d.p.turn); b.face(d.q, d.n, d.c ?? [1.25, 1.25, 1.25], [[u, v + H], [u + W, v + H], [u + W, v], [u, v]].map(([s, t]) => [s / WIDE, 1 - t / high])); }
      const map = new T.CanvasTexture(c); map.colorSpace = T.SRGBColorSpace; map.anisotropy = 4; const m = new T.Mesh(b.geometry(), new T.MeshBasicMaterial({ map, vertexColors: true })); m.material.userData.mergeable = false; m.name = "shopfront_drawn"; return m; };
    const out = Object.entries(B).filter(([, b]) => b.size).map(([k, b]) => { const m = new T.Mesh(b.geometry({ normals: k !== "inside" }), M[k]); m.name = "shopfront_" + k; if (k === "glass") m.renderOrder = 2; return m; }); if (drawn.length) out.push(pictures()); return out;
  };
})();
