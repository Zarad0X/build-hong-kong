// Weathering, close tier: HK_PROPS.weather({hk, ground}). Needs core.js and weather.js.
//   const aged=HK_PROPS.weather({hk});
//   aged(wall,"plaster");  aged(columns,"timber",{bleach:.6});   over whatever the material already has
//   aged(floor,"shade");                                         no dirt, only the dusk of a covered way
//   aged.finish(root);                                           once everything stands in `root`
//
// Dirt on a building is not noise. Water stands on sills, copings and cornices and runs down the
// wall below them; rain splashes the foot of the wall; dust lies on what faces up. finish() reads
// the ledges off the finished geometry, wherever they are, and paints their runs into one small
// chart for each way the walls face (the twelve largest). The rest is worked out in the shader, in
// metres. Curved walls get everything but the runs.
// Two things of light go with it. A grey wall in shade stays grey: the sky lamp of the scene would
// turn it blue. And an arcade, a porch or a covered way darkens with the distance from the open air.
window.HK_PROPS.weather = function({ hk, ground = 0, seed = 1 }) {
  const T = window.THREE, FACES = 12, COLS = 4, HIGH = 12;
  // broad: large uneven tone. patch: repainted or repaired squares. grain: seen from near by.
  // runs: below ledges. foot: splashes. top: dust and lichen. salt: pale bloom. bleach: grey of old timber.
  // mould: black growth in clouds, most under copings and high up. peel: share of the paint that has flaked off, down to `under`.
  const KINDS = {
    plaster: { broad: .12, patch: .07, grain: .06, runs: .85, foot: .55, top: .5, salt: 0, bleach: 0, stain: [.47, .47, .41] },
    concrete: { broad: .15, patch: .06, grain: .08, runs: .95, foot: .45, top: .5, salt: .08, bleach: 0, stain: [.42, .43, .40] },
    stone: { broad: .10, patch: 0, grain: .07, runs: .65, foot: .45, top: .4, salt: .05, bleach: 0, stain: [.47, .47, .42] },
    brick: { broad: .16, patch: .04, grain: .06, runs: .6, foot: .5, top: .4, salt: .28, bleach: 0, stain: [.40, .41, .36] },
    timber: { broad: .14, patch: 0, grain: .05, runs: .4, foot: .5, top: .35, salt: 0, bleach: .4, stain: [.50, .47, .42] },
    paint: { broad: .06, patch: .03, grain: .02, runs: .35, foot: .4, top: .4, salt: 0, bleach: 0, stain: [.55, .52, .46] },
    shade: { broad: 0, patch: 0, grain: 0, runs: 0, foot: 0, top: 0, salt: 0, bleach: 0, hold: 0, stain: [1, 1, 1] },
    tile: { broad: .18, patch: 0, grain: .04, runs: 0, foot: 0, top: .75, salt: 0, bleach: 0, stain: [.42, .44, .38] },
  };
  const blank = new T.DataTexture(new Uint8Array(4), 1, 1); blank.needsUpdate = true;
  const chart = { runs: { value: blank }, depth: { value: blank }, cover: { value: blank }, plan: { value: new T.Vector4(0, 0, 1, 1) }, reach: { value: .3 }, rows: { value: 1 }, up: { value: new T.Vector2(0, 1) },
    // For each way a wall faces: normal x and z, then where the chart begins along the wall and its length; then the same for depth.
    face: { value: Array.from({ length: FACES }, () => new T.Vector4()) }, deep: { value: Array.from({ length: FACES }, () => new T.Vector2(0, 1)) } };
  const materials = new Set();

  const DECL = `
    uniform vec4 wTone,wDirt,wMore,wPeel;uniform vec3 wStain;uniform vec2 wUp;uniform float wRows;uniform vec4 wFace[${FACES}];uniform vec2 wDeep[${FACES}];uniform vec4 wPlan;uniform float wReach;uniform sampler2D wRuns,wDepth,wCover;
    float wHash(vec2 p){vec3 a=fract(p.xyx*vec3(.1031,.103,.0973));a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
    float wValue(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
      return mix(mix(wHash(i),wHash(i+vec2(1.,0.)),f.x),mix(wHash(i+vec2(0.,1.)),wHash(i+vec2(1.,1.)),f.x),f.y);}`;
  const BODY = `{
    vec3 wn=normalize((hkLocal*vec4(inverseTransformDirection(normal,viewMatrix),0.)).xyz),wp=hkPos;
    bool wx=abs(wn.x)>abs(wn.z);float wup=smoothstep(.45,.85,wn.y),wall=1.-smoothstep(.5,.8,abs(wn.y));
    vec2 q=abs(wn.y)>.75?wp.xz:vec2(wx?wp.z:wp.x,wp.y);
    q+=vec2(wx?17.3:0.,wn.x+wn.z<0.?41.7:0.);
    float fw=length(fwidth(q))*.7+1e-4;
    // The material's own hue, at the brightness the lamps give it.
    float lit=dot(outgoingLight,vec3(.3,.55,.15))/max(dot(diffuseColor.rgb,vec3(.3,.55,.15)),.01);
    outgoingLight=mix(outgoingLight,diffuseColor.rgb*lit,wMore.z);
    float grime=0.;
    if(wPeel.a>0.){ // flakes a hand to a metre wide with ragged edges, a thin shadow where the paint still stands proud
      vec2 b=q+.35*vec2(wValue(q*1.3+31.),wValue(q*1.3+47.)),z=vec2(1.,.62);float cut=mix(.80,.40,wPeel.a);
      float n=wValue(b*z*.8+5.)*.48+wValue(b*z*2.9+11.)*.30+mix(.5,wValue(b*z*11.),1.-smoothstep(.03,.12,fw))*.15+mix(.5,wValue(b*37.),1.-smoothstep(.01,.04,fw))*.07;
      float off=smoothstep(cut-.004-fw*.6,cut+.004+fw*.6,n)*wall;
      vec3 bare=wPeel.rgb*lit*(.84+.32*wValue(q*vec2(2.1,1.6)+60.))*(1.+.2*(wValue(q*41.)-.5)*(1.-smoothstep(.008,.04,fw)));
      outgoingLight=mix(outgoingLight*(1.-.38*(1.-smoothstep(.0,.022+fw*.3,cut-n))*step(n,cut)*(1.-smoothstep(.01,.05,fw))*wall),bare,off);
    }
    // Uneven tone at three sizes, bent so that no grid shows; a little warmer where it is paler.
    vec2 bend=vec2(wValue(q*.6),wValue(q*.6+9.))*1.6;
    float broad=(wValue(q*.33+bend)+.7*wValue(q*1.05+bend*2.)+.4*wValue(q*3.4+bend))/2.1-.5;
    float k=1.+2.6*wTone.x*broad;
    // Squares made good at some time, each a tone apart, with a worn edge.
    vec2 g=q/vec2(2.7,1.9),c=floor(g),r=(fract(g)-.5-(vec2(wHash(c+3.),wHash(c+8.))-.5)*.4)*vec2(2.7,1.9),half_=vec2(.25,.2)+vec2(.75,.5)*vec2(wHash(c+13.),wHash(c+21.));
    vec2 e=half_-abs(r)+.05*(vec2(wValue(q*11.),wValue(q*11.+5.))-.5);
    k*=1.+wTone.y*2.*step(.72,wHash(c+31.))*smoothstep(0.,.02+fw,min(e.x,e.y))*(wHash(c+37.)-.4);
    k*=1.+wTone.z*(1.-smoothstep(.004,.02,fw))*2.*(wValue(q*57.)*.6+wValue(q*131.)*.4-.5);
    outgoingLight*=k*mix(vec3(1.),vec3(1.02,1.,.96),clamp(.5+broad*2.,0.,1.));
    // Pale salts, in clouds, more of them low down.
    float salt=wDirt.w*smoothstep(.52,.80,wValue(q*vec2(.9,1.3)+17.)*.6+wValue(q*vec2(5.,8.))*.4+.12*exp(-max(wp.y-wMore.y,0.)*.6))*wall;
    float lum=dot(outgoingLight,vec3(.3,.55,.15));
    outgoingLight=mix(outgoingLight,vec3(1.22,1.17,1.10)*lum+.02,salt);
    // Old timber goes grey where the weather reaches it.
    outgoingLight=mix(outgoingLight,lum*vec3(1.13,1.06,.98),wMore.x*(.35+.65*wValue(q*vec2(2.1,.5)+4.)));
    // Runs below ledges. The chart holds how strong they are and how far back the ledge's wall stands.
    int side=-1;vec2 flatN=normalize(wn.xz+1e-6);
    for(int i=0;i<${FACES};i++)if(dot(flatN,wFace[i].xy)>.9985){side=i;break;}
    float high=(wp.y-wUp.x)/wUp.y;
    if(wall>0.&&side>=0&&high>0.&&high<1.){
      vec4 f=wFace[side];vec2 d=wDeep[side];
      vec2 at=vec2((dot(wp.xz,vec2(f.y,-f.x))-f.z)/f.w,high),cell=vec2(mod(float(side),${COLS}.),floor(float(side)/${COLS}.));
      vec2 uv=(cell+clamp(at,.002,.998))/vec2(${COLS}.,wRows);
      float far=abs(dot(texture2D(wDepth,uv).rg,vec2(65280.,255.)/65535.)-(dot(wp.xz,f.xy)-d.x)/d.y)*d.y;
      // Water does not run plumb: each run sways, thins into threads of its own width and gives out raggedly.
      vec2 sway=vec2((wValue(q*vec2(1.7,1.1))-.5)*.20+(wValue(q*vec2(6.,3.1)+13.)-.5)*.07,0.)/vec2(f.w,1.)/vec2(${COLS}.,wRows),swayed=clamp(uv+sway,(cell+.002)/vec2(${COLS}.,wRows),(cell+.998)/vec2(${COLS}.,wRows));
      vec2 run=vec2(texture2D(wRuns,swayed).r,texture2D(wRuns,uv).g)*(1.-smoothstep(.16,.24,far))*wall*step(0.,at.x)*step(at.x,1.);
      float fray=wValue(vec2(q.x*19.+3.*wValue(q*2.3),q.y*1.3))*.65+wValue(vec2(q.x*7.3,q.y*.9)+21.)*.35;
      run.r*=smoothstep(-.02,.26,run.r+.42*(fray-.5));grime=run.r+run.g;
      float thread=.4+1.35*fray;
      outgoingLight=mix(outgoingLight,outgoingLight*wStain,clamp(wDirt.x*1.25*run.r*thread,0.,.95));
      outgoingLight*=1.-.42*wDirt.x*run.g*(.45+.8*wValue(vec2(q.x*4.5,q.y*2.)));
    }
    if(wMore.w>0.){ // black growth: clouds that break up into specks, drawn down the wall, thickest where water lingers
      float high=smoothstep(.45,1.,(wp.y-wUp.x)/wUp.y),n=wValue(q*vec2(.55,.30)+bend*.5+70.)*.46+wValue(q*vec2(2.3,.95)+80.)*.29+mix(.5,wValue(q*vec2(9.,5.5)+90.),1.-smoothstep(.04,.15,fw))*.16+mix(.5,wValue(q*vec2(41.,33.)),1.-smoothstep(.01,.04,fw))*.09;
      float black=smoothstep(.0,.30,n+.12*high+.14*min(1.,grime)-mix(.80,.44,wMore.w))*wall;
      black*=.45+.75*mix(.5,wValue(q*vec2(17.,7.)+33.),1.-smoothstep(.03,.1,fw))*(.6+.8*wValue(q*vec2(3.7,1.2)+55.));
      outgoingLight=mix(outgoingLight,outgoingLight*vec3(.17,.172,.16)+.01*lit,min(.94,black*(.85+.5*wMore.w)));
    }
    // Splashes and damp at the foot, with a ragged upper edge.
    float y=wp.y-wMore.y,rise=.18+.95*wValue(vec2(q.x*.8,3.))*wValue(vec2(q.x*3.7,7.))+.25*wValue(q*vec2(9.,6.));
    float foot=wDirt.y*wall*(1.-smoothstep(rise*.25,rise,y))*step(-.5,y);
    outgoingLight=mix(outgoingLight,outgoingLight*mix(wStain,vec3(.62,.58,.50),.45),foot*(.55+.45*wValue(q*vec2(6.,9.))));
    // Dust on level tops; lichen in patches on slopes.
    float lichen=smoothstep(.46,.78,wValue(wp.xz*1.35+bend)*.62+wValue(wp.xz*6.1)*.38);
    outgoingLight=mix(outgoingLight,outgoingLight*wStain*1.15,wDirt.z*wup*(.25+.75*lichen));
    // Under a ceiling: how far in from the open air, against how high the ceiling is.
    // A wall is read a cell and a half out from itself: any nearer, and a slanting or curved wall catches
    // the cells of what lies behind it, floors and hillside, as a row of dark spikes.
    vec2 roofAt=(wp.xz+wn.xz*wReach-wPlan.xy)/wPlan.zw;
    if(roofAt.x>0.&&roofAt.y>0.&&roofAt.x<1.&&roofAt.y<1.){
      vec4 over=texture2D(wCover,roofAt);float head=over.g*${HIGH}.-(wp.y-wMore.y);
      if(head>-.35)outgoingLight*=mix(1.,.22+.78*exp(-1.7*over.r*8./max(head,1.8)),smoothstep(-.35,.05,head)*(1.-smoothstep(.93,.99,over.g)));
    }
  }`;

  function aged(material, kind = "plaster", over = {}) {
    if (!KINDS[kind]) throw new Error(`HK_PROPS.weather: no kind "${kind}". There are: ${Object.keys(KINDS).join(", ")}.`);
    if (over.peel > 0 && !over.under) throw new Error("HK_PROPS.weather: `peel` needs `under`, the colour below the paint, read off a dated photograph.");
    // `stain` is what is left of the light where it is dirtiest: three numbers, or a colour that says the same.
    const stain = typeof over.stain === "string" ? new T.Color(over.stain).toArray() : over.stain ?? KINDS[kind].stain;
    if (stain.length !== 3 || !stain.every(Number.isFinite)) throw new Error('HK_PROPS.weather: `stain` is a colour, "#rrggbb" or three numbers from 0 to 1.');
    const k = { ...KINDS[kind], ...over }, under = new T.Color(k.under ?? "#000000"), before = Object.hasOwn(material, "onBeforeCompile") ? material.onBeforeCompile : null;
    const key = Object.hasOwn(material, "customProgramCacheKey") ? material.customProgramCacheKey() : before ? before.toString() : "";
    const own = {
      wTone: { value: new T.Vector4(k.broad, k.patch, k.grain, 0) }, wDirt: { value: new T.Vector4(k.runs, k.foot, k.top, k.salt) },
      wMore: { value: new T.Vector4(k.bleach, k.ground ?? ground, k.hold ?? .8, k.mould ?? 0) }, wPeel: { value: new T.Vector4(under.r, under.g, under.b, k.peel ?? 0) }, wStain: { value: new T.Vector3(...stain) },
      wRuns: chart.runs, wDepth: chart.depth, wUp: chart.up, wCover: chart.cover, wPlan: chart.plan, wReach: chart.reach, wRows: chart.rows, wFace: chart.face, wDeep: chart.deep,
    };
    // Laid over the material's own surface: hk.masonry, hk.tiles, a painted map or a shader of its own.
    const layered = before && before.length > 0;
    if (!layered) hk.shader(material, "hk-weather", "");
    const base = material.onBeforeCompile, look = window.HK_LOOK.of(material);
    material.customProgramCacheKey = () => "hk-weather|" + key;
    material.userData.mergeable = true;
    material.onBeforeCompile = (s, renderer) => {
      base.call(material, s, renderer);
      Object.assign(s.uniforms, own);
      if (!s.vertexShader.includes("hkPos")) throw new Error("HK_PROPS.weather: the material's own shader must come from hk.shader.");
      const local = /uniform\s+mat4\s+hkLocal/.test(s.fragmentShader) ? "" : "uniform mat4 hkLocal;\n";
      s.fragmentShader = local + DECL + s.fragmentShader.replace("#include <opaque_fragment>", BODY + "\n#include <opaque_fragment>");
    };
    const { wTone, wDirt, wMore, wPeel, wStain, ...later } = own;
    window.HK_LOOK.set(material, { wTone, wDirt, wMore, wPeel, wStain }, later, look);
    materials.add(material);
    return material;
  }

  // Every level face that nothing stands on, and every upright one of a weathered material, in the
  // model's own metres: level [x, z, x, z, x, z, y, area], upright [x, y, z, … , nx, nz, area].
  function survey(root) {
    root.updateMatrixWorld(true);
    const back = new T.Matrix4().copy(root.matrixWorld).invert(), m = new T.Matrix4(), one = new T.Matrix4(), v = new T.Vector3();
    const tops = [], overhead = [], undersides = new Map(), walls = [], box = new T.Box3();
    let work = 0;
    const meshes = []; root.traverse(o => { if (o.isMesh && o.geometry?.attributes?.position) meshes.push(o); });
    for (const o of meshes) {
      const list = [].concat(o.material);
      if (list.some(x => x.transparent || x.alphaTest > 0 || x.isMeshBasicMaterial)) continue;
      const p = o.geometry.attributes.position, index = o.geometry.index, count = index ? index.count : p.count, copies = o.isInstancedMesh ? o.count : 1;
      const mine = list.some(x => materials.has(x));
      if (count / 3 > 60000 || (work += copies * count / 3) > 1.5e6) continue;
      const w = new Float32Array(p.count * 3);
      for (let i = 0; i < copies; i++) {
        m.multiplyMatrices(back, o.matrixWorld);
        if (o.isInstancedMesh) { o.getMatrixAt(i, one); m.multiply(one); }
        for (let n = 0; n < p.count; n++) { v.fromBufferAttribute(p, n).applyMatrix4(m); w[n * 3] = v.x; w[n * 3 + 1] = v.y; w[n * 3 + 2] = v.z; }
        for (let t = 0; t + 2 < count; t += 3) {
          const a = (index ? index.getX(t) : t) * 3, b = (index ? index.getX(t + 1) : t + 1) * 3, c = (index ? index.getX(t + 2) : t + 2) * 3;
          const ux = w[b] - w[a], uy = w[b + 1] - w[a + 1], uz = w[b + 2] - w[a + 2], vx = w[c] - w[a], vy = w[c + 1] - w[a + 1], vz = w[c + 2] - w[a + 2];
          const nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx, big = Math.hypot(nx, ny, nz);
          if (big < 1e-4) continue;
          if (Math.abs(ny) > .3 * big && Math.max(w[a + 1], w[b + 1], w[c + 1]) > ground + 2.1) overhead.push([w[a], w[a + 2], w[b], w[b + 2], w[c], w[c + 2], ny < -.8 * big ? (w[a + 1] + w[b + 1] + w[c + 1]) / 3 : 1e3]);
          if (mine && Math.abs(ny) < .1 * big && big > .01) {
            const f = Math.hypot(nx, nz);
            walls.push([w[a], w[a + 1], w[a + 2], w[b], w[b + 1], w[b + 2], w[c], w[c + 1], w[c + 2], nx / f, nz / f, big]);
            for (const k of [a, b, c]) box.expandByPoint(v.set(w[k], w[k + 1], w[k + 2]));
          } else if (Math.abs(ny) > .97 * big && w[a + 1] > ground + .7) {
            const f = [w[a], w[a + 2], w[b], w[b + 2], w[c], w[c + 2], w[a + 1], big / 2];
            if (ny > 0) tops.push(f);
            else { const k = Math.round(f[6] * 20); if (!undersides.has(k)) undersides.set(k, []); undersides.get(k).push([Math.min(f[0], f[2], f[4]), Math.max(f[0], f[2], f[4]), Math.min(f[1], f[3], f[5]), Math.max(f[1], f[3], f[5]), f[6]]); }
          }
        }
      }
    }
    return { tops, overhead, undersides, walls, box };
  }

  // The ways the walls face, the largest first; within three degrees is one.
  function facings(walls) {
    const sum = new Map();
    for (const w of walls) { const k = (Math.round(Math.atan2(w[10], w[9]) * 180 / Math.PI) + 360) % 360; const e = sum.get(k) ?? [0, 0, 0]; e[0] += w[11]; e[1] += w[9] * w[11]; e[2] += w[10] * w[11]; sum.set(k, e); }
    const out = [];
    for (const [, [area, x, z]] of [...sum].sort((a, b) => b[1][0] - a[1][0])) {
      const n = Math.hypot(x, z), f = [x / n, z / n];
      if (area > 2 && !out.some(o => o[0] * f[0] + o[1] * f[1] > .9985)) out.push(f);
      if (out.length === FACES) break;
    }
    return out;
  }

  // Seen from above on a grid: how high the lowest ceiling is, and how far it is to open sky,
  // less the reach of an ordinary eave.
  function covering(overhead, box) {
    const pad = 1, step = Math.max(.25, (box.max.x - box.min.x + 2) / 512, (box.max.z - box.min.z + 2) / 512), x0 = box.min.x - pad, z0 = box.min.z - pad;
    const nx = Math.ceil((box.max.x - box.min.x + 2 * pad) / step), nz = Math.ceil((box.max.z - box.min.z + 2 * pad) / step), ceiling = new Float32Array(nx * nz), far = new Float32Array(nx * nz);
    for (const [ax, az, bx, bz, cx, cz, y] of overhead) {
      const det = (bz - cz) * (ax - cx) + (cx - bx) * (az - cz); if (Math.abs(det) < 1e-6) continue;
      const i1 = Math.min(nx - 1, Math.ceil((Math.max(ax, bx, cx) - x0) / step)), k1 = Math.min(nz - 1, Math.ceil((Math.max(az, bz, cz) - z0) / step));
      for (let k = Math.max(0, Math.floor((Math.min(az, bz, cz) - z0) / step)); k <= k1; k++) for (let i = Math.max(0, Math.floor((Math.min(ax, bx, cx) - x0) / step)); i <= i1; i++) {
        const x = x0 + (i + .5) * step, z = z0 + (k + .5) * step, u = ((bz - cz) * (x - cx) + (cx - bx) * (z - cz)) / det, v = ((cz - az) * (x - cx) + (ax - cx) * (z - cz)) / det;
        if (u < -.02 || v < -.02 || u + v > 1.02) continue;
        const at = k * nx + i; ceiling[at] = ceiling[at] ? Math.min(ceiling[at], y) : y;
      }
    }
    // Distance to the nearest open cell, there and back over the grid.
    for (let a = 0; a < far.length; a++) far[a] = ceiling[a] ? 1e6 : 0;
    const relax = (a, i, k, s) => { for (const [di, dk, w] of [[s, 0, 1], [0, s, 1], [s, s, 1.414], [-s, s, 1.414]]) { const p = i + di, q = k + dk; far[a] = Math.min(far[a], (p < 0 || q < 0 || p >= nx || q >= nz ? 0 : far[q * nx + p]) + w); } };
    for (let k = 0; k < nz; k++) for (let i = 0; i < nx; i++) if (far[k * nx + i]) relax(k * nx + i, i, k, -1);
    for (let k = nz - 1; k >= 0; k--) for (let i = nx - 1; i >= 0; i--) if (far[k * nx + i]) relax(k * nx + i, i, k, 1);
    // Walls and beams between ceilings take the height of the ceiling beside them, so that its edge is not ragged.
    for (let pass = 0; pass < 4; pass++) {
      const was = ceiling.slice();
      for (let k = 1; k < nz - 1; k++) for (let i = 1; i < nx - 1; i++) {
        const at = k * nx + i; if (was[at] && was[at] < 999) continue;
        let low = 1e9; for (const n of [at - 1, at + 1, at - nx, at + nx]) if (was[n] && was[n] < low) low = was[n];
        if (low < 999) ceiling[at] = low;
      }
    }
    const data = new Uint8Array(nx * nz * 4);
    for (let a = 0; a < far.length; a++) {
      data[a * 4] = Math.min(255, Math.max(0, far[a] * step - .8) / 8 * 255);
      data[a * 4 + 1] = ceiling[a] ? Math.min(255, Math.max(0, (ceiling[a] - ground) / HIGH * 255)) : 255; data[a * 4 + 3] = 255;
    }
    const t = new T.DataTexture(data, nx, nz, T.RGBAFormat); t.magFilter = t.minFilter = T.LinearFilter; t.needsUpdate = true;
    chart.cover.value = t; chart.plan.value.set(x0, z0, nx * step, nz * step); chart.reach.value = Math.max(.3, step * 1.6);
  }

  aged.finish = root => {
    if (!materials.size) return 0;
    let any = false; root.traverse(o => { any ||= o.isMesh && [].concat(o.material).some(x => materials.has(x)); });
    if (!any) { console.warn("HK_PROPS.weather: finish() found nothing weathered under this root. Build the meshes first."); return 0; }
    const { tops, overhead, undersides, walls, box } = survey(root), sides = facings(walls);
    if (!box.isEmpty()) covering(overhead, box);
    for (const m of materials) m.weatherCover = chart.cover.value;
    if (!sides.length) return 0;
    const r = hk.rng(seed * 7919 + 11), low = box.min.y - .2, tall = box.max.y - low + .4;
    // The undersides at one height by squares of four metres, so that a level face is held against those near it only.
    const cell = x => Math.floor(x / 4), grids = new Map(); let turn = 0;
    const grid = n => {
      let g = grids.get(n); if (g) return g;
      grids.set(n, g = new Map());
      for (const d of undersides.get(n)) for (let i = cell(d[0]); i <= cell(d[1]); i++) for (let j = cell(d[2]); j <= cell(d[3]); j++) { const at = i * 65536 + j; if (!g.has(at)) g.set(at, []); g.get(at).push(d); }
      return g;
    };
    const covered = f => {
      const k = Math.round(f[6] * 20), x0 = Math.min(f[0], f[2], f[4]), x1 = Math.max(f[0], f[2], f[4]), z0 = Math.min(f[1], f[3], f[5]), z1 = Math.max(f[1], f[3], f[5]);
      let share = 0; turn++;
      for (const n of [k - 1, k, k + 1]) {
        const g = undersides.has(n) && grid(n);
        if (g) for (let i = cell(x0); i <= cell(x1); i++) for (let j = cell(z0); j <= cell(z1); j++) for (const d of g.get(i * 65536 + j) ?? []) {
          if (d[5] === turn) continue; d[5] = turn;
          if (Math.abs(d[4] - f[6]) > .03) continue;
          const x = Math.min(x1, d[1]) - Math.max(x0, d[0]), z = Math.min(z1, d[3]) - Math.max(z0, d[2]);
          if (x > 0 && z > 0 && (share += x * z / ((x1 - x0) * (z1 - z0) + 1e-6)) > .6) return true;
        }
      }
      return false;
    };
    const open = tops.filter(f => !covered(f)), drips = [], layout = [];
    sides.forEach(([nx, nz], side) => {
      const along = (x, z) => x * nz - z * nx, out = (x, z) => x * nx + z * nz, byDepth = new Map();
      let t0 = 1e9, t1 = -1e9, d0 = 1e9, d1 = -1e9;
      for (const w of walls) {
        if (w[9] * nx + w[10] * nz < .9985) continue;
        const e = [along(w[0], w[2]), along(w[3], w[5]), along(w[6], w[8])], h = [w[1], w[4], w[7]], at = out(w[0], w[2]);
        const wall = [Math.min(...e), Math.max(...e), Math.min(...h), Math.max(...h), at], k = Math.round(at * 4);
        if (!byDepth.has(k)) byDepth.set(k, []); byDepth.get(k).push(wall);
        t0 = Math.min(t0, wall[0]); t1 = Math.max(t1, wall[1]); d0 = Math.min(d0, at); d1 = Math.max(d1, at);
      }
      const face = { t: t0 - .2, length: t1 - t0 + .4, d: d0 - .2, deep: d1 - d0 + .4 };
      layout.push(face); chart.face.value[side].set(nx, nz, face.t, face.length); chart.deep.value[side].set(face.d, face.deep);
      // Ledges as rectangles along this wall. Half a rectangle is a triangle of half its area; one that lies askew is not.
      const seen = new Map(), rows = new Map();
      for (const f of open) {
        const e = [along(f[0], f[1]), along(f[2], f[3]), along(f[4], f[5])], g = [out(f[0], f[1]), out(f[2], f[3]), out(f[4], f[5])];
        const l = [Math.min(...e), Math.max(...e), Math.min(...g), Math.max(...g), f[6]], long = l[1] - l[0], short = l[3] - l[2];
        if (long < .25 || short < .03 || short > 1.5 || long < short * .8 || f[7] < .4 * long * short) continue;
        seen.set(l.map(n => Math.round(n * 40)).join(), l);
      }
      // Blades of a louvre, treads of a stair, quoins: one above the other at short intervals. No runs there.
      const spot = l => [Math.round(l[0] + l[1]), Math.round(l[2] + l[3]), Math.floor(l[4] / 1.2)].join();
      for (const l of seen.values()) rows.set(spot(l), (rows.get(spot(l)) ?? 0) + 1);
      for (const l of [...seen.values()].filter(l => rows.get(spot(l)) < 3).sort((a, b) => (b[1] - b[0]) - (a[1] - a[0])).slice(0, 3000)) {
        const [a, b, p, q, y] = l;
        let wall = null, most = 0;
        for (let k = Math.round((p - .12) * 4); k <= Math.round((q + .12) * 4); k++) for (const w of byDepth.get(k) ?? []) {
          if (w[4] < p - .12 || w[4] > q + .12 || w[2] > y - .3 || w[3] < y - .5) continue;
          const wide = Math.min(b, w[1]) - Math.max(a, w[0]), share = wide * (Math.min(y, w[3]) - w[2]);
          if (wide > 0 && share > most) { most = share; wall = w; }
        }
        if (wall) drips.push({ side, long: b - a, short: q - p, a, y, at: wall[4] });
      }
    });
    // About 14 dots a metre, fewer on a tower or a large site; the depths need far less.
    const longest = Math.max(...layout.map(f => f.length)), rowsUsed = Math.ceil(sides.length / COLS), ppm = Math.min(14, 1000 / longest, 1000 / tall, Math.sqrt(3.6e6 / (COLS * rowsUsed * longest * tall)));
    const W = Math.ceil(longest * ppm / 4) * 4, H = Math.ceil(tall * ppm / 4) * 4;
    chart.rows.value = rowsUsed; chart.up.value.set(low, tall);
    for (const l of drips) {
      const f = layout[l.side];
      l.sx = W / f.length; l.sy = H / tall; l.u = (l.a - f.t) * l.sx; l.w = l.long * l.sx; l.v = (tall - (l.y - low)) * l.sy; l.d = (l.at - f.d) / f.deep;
      // Canvas rows run down, the chart's rows up.
      l.ox = l.side % COLS * W; l.oy = (rowsUsed - 1 - Math.floor(l.side / COLS)) * H;
    }
    // Eight soft runs that waver and thin out, and the shade right under an edge.
    const sprite = (w, h, paint) => { const c = document.createElement("canvas"); c.width = w; c.height = h; paint(c.getContext("2d")); return c; };
    const own = hk.rng(4721); for (let i = 0; i < 1924; i++) r();   // the runs of finished landmarks stay where they were
    const runs = Array.from({ length: 8 }, (_, n) => sprite(24, 160, c => {
      // Some start wide and thin out, some swell half way, where the water spreads over a rough patch.
      let x = 12; const thin = .35 + own() * .6, swell = n % 3 === 2 ? .8 : 0, middle = .25 + .4 * own(), faint = .8 + .9 * own();
      for (let y = 0; y < 160; y++) {
        x += (own() - .5) * 1.5; x += (12 - x) * .03;
        const t = y / 160, half = 1 + 7.4 * (1 - thin * t) * (.75 + .25 * own()) * (1 - .35 * swell + swell * Math.exp(-40 * (t - middle) ** 2)), a = Math.pow(1 - t, faint) * (.8 + .2 * own()), g = c.createLinearGradient(x - half, 0, x + half, 0);
        g.addColorStop(0, "rgba(255,0,0,0)"); g.addColorStop(.35, `rgba(255,0,0,${a.toFixed(3)})`); g.addColorStop(.65, `rgba(255,0,0,${a.toFixed(3)})`); g.addColorStop(1, "rgba(255,0,0,0)");
        c.fillStyle = g; c.fillRect(0, y, 24, 1);
      }
    }));
    const shade = sprite(4, 64, c => { const g = c.createLinearGradient(0, 0, 0, 64); g.addColorStop(0, "rgba(0,255,0,1)"); g.addColorStop(.18, "rgba(0,255,0,.5)"); g.addColorStop(1, "rgba(0,255,0,0)"); c.fillStyle = g; c.fillRect(0, 0, 4, 64); });
    const page = (part, paint, filter) => {
      const t = new T.CanvasTexture(sprite(W * COLS * part, H * rowsUsed * part, c => { c.scale(part, part); c.fillStyle = "#000"; c.fillRect(0, 0, W * COLS, H * rowsUsed); paint(c); }));
      t.format = T.RGFormat; t.generateMipmaps = false; t.minFilter = t.magFilter = filter; return t;   // only red and green are read
    };
    const clip = (c, l, draw) => { c.save(); c.beginPath(); c.rect(l.ox, l.oy, W, H); c.clip(); draw(l.ox + l.u, l.oy + l.v); c.restore(); };
    // Depth in two bytes, on whole pixels: a blended edge would read as a depth of its own.
    chart.depth.value = page(.25, c => { c.setTransform(1, 0, 0, 1, 0, 0); for (const l of drips) {
      const n = Math.round(65535 * Math.min(1, Math.max(0, l.d))), x = Math.floor((l.ox + l.u - .1 * l.sx) / 4), y = Math.floor((l.oy + l.v) / 4), foot = Math.floor((l.oy + H) / 4);
      c.fillStyle = `rgb(${n >> 8},${n & 255},0)`;
      const left = Math.max(x, Math.ceil(l.ox / 4)), right = Math.min(Math.ceil((l.ox + l.u + l.w + .1 * l.sx) / 4), Math.floor((l.ox + W) / 4));
      c.fillRect(left, y, Math.max(1, right - left), Math.min(Math.ceil(4 * l.sy / 4), foot - y));
    } }, T.NearestFilter);
    chart.runs.value = page(1, c => {
      c.globalCompositeOperation = "lighter";
      for (const l of drips) clip(c, l, (x, y) => {
        c.globalAlpha = .8; c.drawImage(shade, x, y, l.w, .55 * l.sy);
        const drop = (at, strength, broad = 1) => {
          const w = (.09 + .34 * r() * r()) * broad * l.sx, h = (.4 + 3.4 * r() * r() * r()) * Math.min(1.2, .6 + l.short) * l.sy;
          c.globalAlpha = Math.min(1, strength * (.3 + .7 * r()));
          c.drawImage(runs[Math.floor(r() * 8)], x + at * l.w - w / 2, y, Math.max(1.5, w), h);
        };
        // Water gathers at low spots: some stretches run heavily, others stay almost clean.
        for (let at = 0; at < l.long;) {
          const stretch = Math.min(l.long - at, .8 + 3.2 * r()), wet = r() * r() * 1.4 + .12;
          for (let n = Math.round(stretch * (1.5 + 6 * wet)); n > 0; n--) drop((at + stretch * r()) / l.long, Math.min(1, .35 + wet));
          if (wet > .5) drop((at + stretch * .5) / l.long, .5, 4);
          at += stretch;
        }
        if (l.long < 4) { drop(.02, 1); drop(.98, 1); }
      });
    }, T.LinearFilter);
    // As properties of the material, so that the viewer frees them with it.
    for (const m of materials) { m.weatherRuns = chart.runs.value; m.weatherDepth = chart.depth.value; }
    return drips.length;
  };
  aged.kinds = Object.keys(KINDS);
  return aged;
};
