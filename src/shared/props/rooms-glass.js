// Windows with rooms behind them, close tier: HK_PROPS.rooms({hk}). Needs core.js and rooms.js.
//   const rooms=HK_PROPS.rooms({hk});
//   rooms(paneMaterial,"home");  rooms(shopGlass,"shop",{lit:1});
//   rooms.finish(root);                      once every pane stands in `root`
//
// No geometry is added. finish() finds each window among the triangles of the material and writes its
// centre and half sides on its corners; the shader then follows the line of sight through the pane
// into a box of a room: walls, floor, ceiling, a few pieces of furniture, and the curtain or blind
// just behind the glass. What hangs there, how far it is drawn, the colours and whether the light is
// on come from the window's place, so no two are alike and every visit is the same.
window.HK_PROPS.rooms = function({ hk, seed = 1 }) {
  const T = window.THREE;
  // A name does as well as a number; the shader needs a small number.
  if (!Number.isFinite(seed)) seed = Math.floor(window.HK_PROPS.lib.rng(String(seed) + ":rooms")() * 97) + 1;
  // Colours are three shares of light, or any colour three.js reads ("#c9b9a0").
  // hang: share of windows with [side curtains, a sheer, a blind, curtains drawn]; the others are bare.
  // cell: a wider or taller sheet of glass is divided into rooms of about this size. depth: of the room.
  // lit: share with the light on. mirror: reflection seen square on. fill: furniture. shelves: goods on the walls.
  const KINDS = {
    home: { hang: [.3, .16, .2, .16], slats: .25, cell: [3.2, 3], depth: 3.6, lit: .12, lamp: [1, .82, .58], power: .3, mirror: .16, fill: .8, shelves: 0, panels: 0, wall: [.74, .71, .64], floor: [.36, .27, .19], cloth: [[.80, .77, .70], [.62, .60, .57], [.55, .44, .34], [.45, .53, .58]], glass: [.88, .94, .92] },
    hotel: { hang: [.42, .34, 0, .14], slats: 0, cell: [3.6, 3.1], depth: 5, lit: .16, lamp: [1, .83, .6], power: .34, mirror: .2, fill: .6, shelves: 0, panels: 0, wall: [.70, .66, .58], floor: [.34, .29, .24], cloth: [[.82, .80, .74], [.80, .78, .73], [.60, .53, .43], [.66, .60, .51]], glass: [.86, .92, .92] },
    office: { hang: [0, 0, .42, 0], slats: .7, cell: [3, 3.6], depth: 8, lit: .62, lamp: [.95, 1, .97], power: .3, mirror: .3, fill: .7, shelves: 0, panels: 1, wall: [.70, .71, .70], floor: [.30, .32, .34], cloth: [[.80, .80, .77], [.72, .73, .72], [.62, .63, .62], [.76, .74, .68]], glass: [.78, .88, .88] },
    shop: { hang: [0, 0, 0, 0], slats: 0, cell: [4.5, 3.6], depth: 6, lit: .95, lamp: [1, .95, .85], power: .55, mirror: .12, fill: .5, shelves: 1, panels: 1, wall: [.80, .78, .73], floor: [.52, .49, .44], cloth: [[.8, .8, .8], [.8, .8, .8], [.8, .8, .8], [.8, .8, .8]], glass: [.92, .96, .95] },
    hall: { hang: [0, 0, 0, 0], slats: 0, cell: [6, 6], depth: 9, lit: .5, lamp: [1, .74, .45], power: .12, mirror: .08, fill: .35, shelves: 0, panels: 0, wall: [.42, .34, .27], floor: [.28, .25, .22], cloth: [[.6, .5, .4], [.6, .5, .4], [.6, .5, .4], [.6, .5, .4]], glass: [.86, .9, .88] },
  };
  const night = { value: 0 }, materials = new Map(), own = hk.view ?? {}, eye = own.eye ?? new T.Vector3(), onMap = own.onMap ?? { value: false };

  const VARY = "flat varying vec3 rMid,rAlong,rUpward;flat varying vec2 rHalf;varying vec2 rAt;\n";
  const VERTEX = `
    vec4 rc=vec4(roomMid,1.),ru=vec4(roomAlong,0.),rv=vec4(roomUp,0.);
    #ifdef USE_INSTANCING
      rc=instanceMatrix*rc;ru=instanceMatrix*ru;rv=instanceMatrix*rv;
    #endif
    mat4 rm=hkLocal*modelMatrix;
    rMid=(rm*rc).xyz;ru=rm*ru;rv=rm*rv;rHalf=vec2(length(ru.xyz),length(rv.xyz));
    rAlong=ru.xyz/max(rHalf.x,1e-5);rUpward=rv.xyz/max(rHalf.y,1e-5);
    rAt=vec2(dot(hkPos-rMid,rAlong),dot(hkPos-rMid,rUpward));`;
  const DECL = `${VARY}
    uniform bool rAtlas;uniform vec3 rEye,rLamp,rWall,rFloor,rGlass,rCloth[4];uniform vec4 rHang,rRoom,rMore;uniform vec2 rCell;uniform float rNight,rDay,rSeed,rCity;uniform sampler2D rSky;
    float rHash(vec2 p){vec3 a=fract(p.xyx*vec3(.1031,.103,.0973));a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
    float rBox(vec2 p,vec2 c,vec2 h,float s){vec2 d=abs(p-c)-h;return 1.-smoothstep(-s,s,max(d.x,d.y));}`;
  // rRoom: depth, share lit, lamp power, reflection. rMore: furniture, shelves, ceiling panels, share of blinds with slats.
  const BODY = `{
    vec3 rn=inverseTransformDirection(normal,viewMatrix);
    vec3 ri=isOrthographic?-vec3(viewMatrix[0][2],viewMatrix[1][2],viewMatrix[2][2]):normalize(hkWorld-(rAtlas?rEye:cameraPosition));
    vec3 light=(reflectedLight.directDiffuse+reflectedLight.indirectDiffuse)/max(diffuseColor.rgb,vec3(.02));
    vec3 inside=rWall*light*.05,shade=rn;
    float mirror=rRoom.w,far=1.;
    if(min(rHalf.x,rHalf.y)>.04){
      vec3 il=normalize((hkLocal*vec4(ri,0.)).xyz);
      vec3 d=vec3(dot(il,rAlong),dot(il,rUpward),max(.04,abs(dot(il,cross(rAlong,rUpward)))));
      d.xy=mix(d.xy,vec2(1e-3),step(abs(d.xy),vec2(1e-3)));
      vec2 whole=2.*rHalf,many=max(vec2(1.),floor(whole/rCell+.5)),cell=whole/many;
      vec2 at=(rAt+rHalf)/cell,id=clamp(floor(at),vec2(0.),many-1.),q=(at-id-.5)*cell,h=.5*cell;
      vec2 key=floor(vec2(dot(rMid,vec3(3.1,0.,1.7)),rMid.y*4.+dot(rMid,vec3(-1.3,0.,2.9)))+.5)+id*vec2(37.,59.)+rSeed*7.;
      vec4 a=vec4(rHash(key),rHash(key+11.3),rHash(key+27.1),rHash(key+41.7)),b=vec4(rHash(key+53.9),rHash(key+67.3),rHash(key+79.1),rHash(key+97.7));
      vec2 px=fwidth(rAt);float s=max(max(px.x,px.y),.0015);
      far=smoothstep(.3,1.2,s/min(h.x,h.y));
      float fine=1.-smoothstep(.012,.05,s);
      // The room: a little wider than its window, a storey high, with the parapet below the sill.
      float side=h.x+.3+.9*b.x,top=h.y+.28,low=h.y+max(.05,2.75-cell.y-.28),deep=rRoom.x*(.75+.5*b.y);
      vec3 to=vec3((sign(d.x)*side-q.x)/d.x,((d.y>0.?top:-low)-q.y)/d.y,deep/d.z);
      float t=min(min(to.x,to.y),to.z);vec3 hit=vec3(q,0.)+d*t;
      vec3 tone=rWall*mix(vec3(.82,.88,.95),vec3(1.1,1.,.9),b.z)*(.72+.4*b.w);
      float up=hit.y+low,lamp=step(a.w,rRoom.y+rNight*.32*(1.-rRoom.y)),ceiling=0.;
      vec3 skin=tone;
      if(t==to.y){
        skin=d.y>0.?vec3(.82):rFloor*(.7+.6*b.x);
        if(d.y>0.){vec2 g=vec2(fract(hit.x/1.5+b.x)-.5,fract(hit.z/2.4+b.y)-.5)*vec2(1.5,2.4);
          ceiling=mix(rBox(vec2(hit.x,hit.z-deep*.45),vec2(0.),vec2(.24),s*2.),rBox(g,vec2(0.),vec2(.15,.6),s*3.),rMore.z);}
      }else{
        float x=t==to.z?hit.x:hit.z;
        float door=rBox(vec2(x,up),vec2((b.z-.5)*side,1.),vec2(.43,1.05),s*2.);
        float shelf=rBox(vec2(x,up),vec2((a.x-.5)*1.6*side,.5+.5*a.y),vec2(.45+.5*a.z,.5+.5*a.y),s*2.);
        float frame=rBox(vec2(x,up),vec2((a.z-.5)*side,1.65),vec2(.2+.25*b.w,.16+.2*b.x),s*2.);
        skin=mix(skin,tone*.55,door*step(.5,b.w)*step(t,to.z+1e-3)*(t==to.z?1.:0.));
        skin=mix(skin,vec3(.33,.25,.18)*(.6+.9*b.y),shelf*rMore.x);
        skin=mix(skin,vec3(.25)+.5*vec3(a.xy,b.x)*vec3(.9,.7,.6),frame*rMore.x*step(.4,a.w));
        vec2 rack=vec2(x/(.09+.12*rHash(vec2(floor(up/.42),key.x))),up/.42),good=floor(rack);
        float r=rHash(good+key),stock=step(fract(rack.y),.45+.45*r)*step(.12,fract(rack.y))*step(up,2.3);
        vec3 goods=mix(vec3(.75,.72,.66),.15+.75*vec3(r,rHash(good+3.1+key),rHash(good+7.7+key)),.38)*(.7+.4*r);
        skin=mix(skin,mix(vec3(.42,.36,.3),mix(goods*.4,goods,stock),fine*.8+.1),rMore.y*step(up,2.35));
      }
      // Furniture half way in, as a dark skyline of tables, chairs and shelves.
      float mid=min(deep*.6,1.1+1.4*a.x),reach=mid/d.z;vec2 m=q+d.xy*reach;
      float slot=floor(m.x/.5+a.y*9.),high=.38+.75*rHash(vec2(slot,key.y))*step(.45,rHash(vec2(key.x,slot)));
      float piece=(1.-smoothstep(-s,s,m.y+low-high))*step(reach,t)*step(abs(m.x),side-.1)*step(rHash(vec2(slot+3.,key.x)),rMore.x);
      float z=mix(hit.z,mid,piece);
      skin=mix(skin,mix(vec3(.30,.23,.17),vec3(.34,.36,.38),b.y)*(.55+.8*rHash(vec2(slot,key.x))),piece);
      // Daylight from the window falls off inwards; a lamp lights the whole room from its ceiling.
      float soft=.75+.25*smoothstep(0.,.5,min(min(side-abs(hit.x)+.12,top-hit.y+.12),up+.12));
      vec3 glow=rLamp*rRoom.z*(1.+1.6*rNight)*lamp;
      inside=skin*soft*(light*.2*exp(-.42*z)+glow*(.65+.35*smoothstep(0.,2.6,up)))+ceiling*(1.-piece)*(glow*2.6+light*.03);
      // Just behind the glass: curtains, a sheer, a blind.
      vec2 c=q+d.xy/d.z*.09;float pick=a.x*.999,cover=0.,through=0.,fold=1.;
      vec3 cloth=rCloth[int(floor(a.y*3.999))]*(.86+.24*b.z);
      float wave=c.x*(34.+16.*b.y)+2.2*sin(c.x*7.+b.x*6.3);fold=mix(.84,.7+.3*(.5+.5*sin(wave)),fine);
      if(pick<rHang.x){vec2 open=h.x*vec2(.35+.55*b.x,.35+.55*b.y);cover=max(smoothstep(-s,s,-open.x-c.x),smoothstep(-s,s,c.x-open.y));}
      else if(pick<rHang.x+rHang.y){cover=.74;through=.35;cloth=mix(cloth,vec3(.85,.85,.82),.7);fold=mix(1.,fold,.45);}
      else if(pick<rHang.x+rHang.y+rHang.z){float edge=h.y-2.*h.y*(.12+.8*floor(b.x*5.)/5.+.05*b.y);
        cover=smoothstep(-s,s,c.y-edge);float slat=step(b.w,rMore.w);
        fold=mix(1.,mix(1.,.62+.42*smoothstep(.1,.55,fract(c.y/.05)),fine),slat)*(1.-.35*rBox(vec2(0.,c.y-edge-.02),vec2(0.),vec2(1.,.018),s));cloth=mix(cloth,vec3(dot(cloth,vec3(.333))),.5);}
      else if(pick<dot(rHang,vec4(1.))){cover=1.-.9*(1.-smoothstep(0.,.02+s,abs(c.x-(b.x-.5)*h.x*.5)-.03*step(.6,b.y)))*step(.6,b.y);}
      cover*=step(.02,pick+1.);
      inside=mix(inside,cloth*fold*(light*.52+glow*(.45+.5*through)),cover);
      inside*=rGlass;
      // Panes are never quite in one plane, so each mirrors a slightly different piece of sky.
      vec3 tilt=(vec3(b.x,b.y,b.z)-.5)*.02;shade=normalize(rn+tilt);
      vec3 mean=rGlass*(light*.13+glow*.3);inside=mix(inside,mean,far*.7);
    }
    vec3 rr=reflect(ri,shade);
    vec3 sky=mix(vec3(.80,.85,.87),vec3(.36,.52,.70),smoothstep(.0,.75,rr.y));
    sky=mix(vec3(.36,.38,.36),sky,smoothstep(-.10,.05,rr.y+.03*sin(rr.x*17.+rr.z*11.)));
    if(rCity>.5)sky=texture2D(rSky,vec2(.5+atan(rr.z,rr.x)*.159155+dot(hkPos.xz,vec2(-rr.z,rr.x))*.0012,.5+rr.y*.2)).rgb;
    float graze=pow(1.-min(1.,abs(dot(shade,ri))),4.);
    outgoingLight=mix(inside,sky*rDay*(1.-.94*rNight),clamp(mirror+.72*graze,0.,.92))+reflectedLight.directSpecular*.5;
  }`;

  function rooms(material, kind = "home", over = {}) {
    if (!KINDS[kind]) throw new Error(`HK_PROPS.rooms: no kind "${kind}". There are: ${Object.keys(KINDS).join(", ")}.`);
    if (!material.isMeshStandardMaterial) throw new Error("HK_PROPS.rooms: the glass must be a MeshStandardMaterial.");
    const k = { ...KINDS[kind], ...over }, v = c => new T.Vector3(...(Array.isArray(c) ? c : new T.Color(c).toArray()));
    // The rooms are painted on the pane, so it is no longer see-through: nothing to sort, and one layer to draw.
    Object.assign(material, { transparent: false, opacity: 1, metalness: 0, roughness: Math.max(.08, Math.min(material.roughness, .25)), depthWrite: true });
    const own = {
      rEye: { value: eye }, rAtlas: onMap, rNight: night, rDay: hk.strength, rSeed: { value: seed }, rLamp: { value: v(k.lamp) }, rWall: { value: v(k.wall) }, rFloor: { value: v(k.floor) }, rGlass: { value: v(k.glass) },
      rCloth: { value: k.cloth.map(v) }, rHang: { value: new T.Vector4(...k.hang) }, rRoom: { value: new T.Vector4(k.depth, k.lit, k.power, k.mirror) }, rMore: { value: new T.Vector4(k.fill, k.shelves, k.panels, k.slats) },
      rCell: { value: new T.Vector2(...k.cell) }, rCity: { value: k.city && window.HK_SKYLINE ? 1 : 0 }, rSky: { value: window.HK_SKYLINE ?? null },
    };
    hk.shader(material, "hk-rooms", BODY, own, "uniform mat4 hkLocal;" + DECL);
    const base = material.onBeforeCompile;
    material.onBeforeCompile = (s, renderer) => {
      base.call(material, s, renderer);
      s.vertexShader = "attribute vec3 roomMid,roomAlong,roomUp;" + VARY + s.vertexShader.replace("#include <project_vertex>", VERTEX + "\n#include <project_vertex>");
    };
    // Merging would lose each window's own axes.
    material.userData.mergeable = false;
    materials.set(material, k);
    return material;
  }

  // The windows of one geometry: triangles in one plane that touch, and panes parted only by a thin
  // glazing bar. `size` turns the geometry's own units into metres.
  function windows(geometry, join, size) {
    const p = geometry.attributes.position, index = geometry.index, count = index ? index.count : p.count, at = i => index ? index.getX(i) : i;
    const parent = [], find = i => { while (parent[i] !== i) i = parent[i] = parent[parent[i]]; return i; }, tri = [], seen = new Map();
    const A = new T.Vector3(), B = new T.Vector3(), C = new T.Vector3(), n = new T.Vector3(), e = new T.Vector3();
    for (let t = 0; t + 2 < count; t += 3) {
      const own = tri.length; parent.push(own);
      A.fromBufferAttribute(p, at(t)); B.fromBufferAttribute(p, at(t + 1)); C.fromBufferAttribute(p, at(t + 2));
      n.subVectors(B, A).cross(e.subVectors(C, A)); const area = n.length(); if (area > 0) n.divideScalar(area);
      const plane = [n.x, n.y, n.z].map(x => Math.round(x * 50)).join() + "|" + Math.round(n.dot(A) * size.length() * 12);
      tri.push({ plane, n: n.clone(), area });
      for (const v of [A, B, C]) {
        const k = plane + "|" + [v.x * size.x, v.y * size.y, v.z * size.z].map(x => Math.round(x * 500)).join();
        if (seen.has(k)) parent[find(own)] = find(seen.get(k)); else seen.set(k, own);
      }
    }
    const made = new Map();
    for (let i = 0; i < tri.length; i++) {
      const r = find(i); let w = made.get(r);
      if (!w) {
        const m = tri[i].n, flat = Math.hypot(m.x, m.z);
        w = { plane: tri[i].plane, n: m, u: flat > .3 ? new T.Vector3(m.z / flat, 0, -m.x / flat) : null, lo: [1e9, 1e9], hi: [-1e9, -1e9], tris: [] };
        if (w.u) { w.v = new T.Vector3().crossVectors(m, w.u).normalize(); w.k = [e.copy(w.u).multiply(size).length(), e.copy(w.v).multiply(size).length()]; }
        made.set(r, w);
      }
      w.tris.push(i);
      if (w.u) for (let k = 0; k < 3; k++) { A.fromBufferAttribute(p, at(i * 3 + k)); [w.u, w.v].forEach((axis, j) => { const x = A.dot(axis); w.lo[j] = Math.min(w.lo[j], x); w.hi[j] = Math.max(w.hi[j], x); }); }
    }
    const list = [...made.values()], planes = new Map();
    for (const w of list) if (w.u) { if (!planes.has(w.plane)) planes.set(w.plane, []); planes.get(w.plane).push(w); }
    // Join the leaves of one window, across first and then upwards; never into something wider than a room.
    if (join > 0) for (const same of planes.values()) for (const j of [0, 1]) {
      const o = 1 - j; same.sort((a, b) => a.lo[o] - b.lo[o] || a.lo[j] - b.lo[j]);
      for (let i = 0; i + 1 < same.length;) {
        const a = same[i], b = same[i + 1], gap = (b.lo[j] - a.hi[j]) * a.k[j];
        if (gap > -.01 && gap <= join && Math.abs(a.lo[o] - b.lo[o]) * a.k[o] < .05 && Math.abs(a.hi[o] - b.hi[o]) * a.k[o] < .05 && (b.hi[j] - a.lo[j]) * a.k[j] < 3.4) {
          a.hi[j] = Math.max(a.hi[j], b.hi[j]); a.tris.push(...b.tris); b.gone = true; same.splice(i + 1, 1);
        } else i++;
      }
    }
    return list.filter(w => !w.gone);
  }

  function dress(geometry, join, size) {
    const list = windows(geometry, join, size), owner = new Int32Array(geometry.attributes.position.count).fill(-1), index = geometry.index;
    const shared = index && list.some((w, i) => w.tris.some(t => [0, 1, 2].some(k => { const v = index.getX(t * 3 + k); if (owner[v] < 0) owner[v] = i; return owner[v] !== i; })));
    const out = shared ? geometry.toNonIndexed() : geometry, count = out.attributes.position.count, at = i => !shared && index ? index.getX(i) : i;
    const mid = new Float32Array(count * 3), along = new Float32Array(count * 3), up = new Float32Array(count * 3), a = new T.Vector3(), m = new T.Vector3();
    for (const w of list) {
      if (!w.u) continue;
      // The centre lies in the pane's plane: across, upwards and out along the normal.
      const [cu, cv] = [0, 1].map(j => (w.lo[j] + w.hi[j]) / 2), [hu, hv] = [0, 1].map(j => (w.hi[j] - w.lo[j]) / 2);
      a.fromBufferAttribute(out.attributes.position, at(w.tris[0] * 3));
      m.copy(w.u).multiplyScalar(cu).addScaledVector(w.v, cv).addScaledVector(w.n, a.dot(w.n));
      for (const t of w.tris) for (let k = 0; k < 3; k++) { const i = at(t * 3 + k) * 3; mid.set([m.x, m.y, m.z], i); along.set([w.u.x * hu, w.u.y * hu, w.u.z * hu], i); up.set([w.v.x * hv, w.v.y * hv, w.v.z * hv], i); }
    }
    for (const [name, data] of [["roomMid", mid], ["roomAlong", along], ["roomUp", up]]) out.setAttribute(name, new T.BufferAttribute(data, 3));
    return { geometry: out, windows: list.filter(w => w.u && Math.min(...[0, 1].map(j => (w.hi[j] - w.lo[j]) * w.k[j])) > .08).length };
  }

  // `join`: glazing bars up to this width (metres) part the leaves of one window, not two rooms.
  rooms.finish = function(root, { join = .14 } = {}) {
    const done = new Map(), size = new T.Vector3(), one = new T.Matrix4(), m = new T.Matrix4(); let found = 0;
    root.updateMatrixWorld(true);
    root.traverse(o => {
      if (!o.isMesh || ![].concat(o.material).some(x => materials.has(x))) return;
      const g = o.geometry;
      if (!done.has(g)) {
        m.copy(o.matrixWorld); if (o.isInstancedMesh && o.count) { o.getMatrixAt(0, one); m.multiply(one); }
        done.set(g, dress(g, join, size.setFromMatrixScale(m).clone()));
      }
      const d = done.get(g); o.geometry = d.geometry; found += d.windows * (o.isInstancedMesh ? o.count : 1);
    });
    // Run before the meshes were made, it would leave every window blank and say nothing.
    if (materials.size && !done.size) throw new Error("HK_PROPS.rooms: finish() found no pane under this root. Build the meshes first.");
    return { windows: found };
  };
  rooms.night = night;
  rooms.KINDS = KINDS;
  return rooms;
};
