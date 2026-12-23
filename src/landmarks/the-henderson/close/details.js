// Close-range parts of The Henderson, loaded for the map close-up and the viewer alike.
// tower.js: everything above the glass bowl's underside. podium.js: ground and second floors. grounds.js: garden and streets.
window.buildTheHendersonCloseDetails = function({ T, root, hk, atlas, groups, mats, math, petals }) {
  function mountSculpt(factoryName, parent, mat, pos = [0, 0, 0], castShadow = true) {
    const fn = window[factoryName];
    if (typeof fn !== "function") return null;
    const m = new T.Mesh(fn(T), mat);
    m.position.set(pos[0], pos[1], pos[2]);
    m.castShadow = castShadow;
    m.receiveShadow = true;
    parent.add(m);
    return m;
  }

  const stainlessMat = new T.MeshStandardMaterial({
    color: 0x9a9d9f,
    roughness: 0.22,
    metalness: 0.78,
  });

  const reflections = window.buildTheHendersonReflections({ T, hk, atlas });
  reflections.steel(stainlessMat, { key: "plain" });
  const glassRailMat = new T.MeshStandardMaterial({
    color: 0xb8d4e6,
    roughness: 0.10,
    metalness: 0.20,
    transparent: true,
    opacity: 0.48,
    side: T.DoubleSide,
  });
  const lettering = window.buildTheHendersonLettering({ T, hk });
  // Grey-veined marble for both lobbies: each slab is cut from another part of the block, so veins stop at
  // its joints. x: tone, y: vein, z: joint.
  const MARBLE = `
    vec3 hdMarble(vec2 p,vec2 size){
      vec2 q=p/size,id=floor(q),f=fract(q),fw=max(fwidth(p),vec2(1e-4)),d=min(f,1.-f)*size;
      vec2 b=p+20.*vec2(hdHash(id),hdHash(id+7.));
      b=vec2(b.x*.80+b.y*.60,b.y*.80-b.x*.60);
      float w=hdValue(b*.8)*1.1+hdValue(b*2.3)*.42+hdValue(b*6.1)*.16+hdValue(b*15.)*.05;
      float a=abs(fract(b.x*.31+w)-.5)*2.,c=abs(fract(b.x*.9-b.y*.4+w*1.7)-.5)*2.;
      float v=(1.-smoothstep(0.,.06+.16*hdValue(b*2.9),a))*smoothstep(.30,.7,hdValue(b*.9+9.));
      v+=.45*(1.-smoothstep(0.,.05,c))*smoothstep(.45,.75,hdValue(b*1.4+3.));
      float tone=.90+.10*hdValue(b*1.2)+.08*hdHash(id+3.)+.04*hdValue(b*9.);
      vec2 j=(1.-smoothstep(vec2(.002),vec2(.005)+fw,d))*vec2(.005)/(vec2(.005)+fw*.6);
      return vec3(tone,min(v,1.),max(j.x,j.y));
    }`;
  // A counter or bench: a bent bar with round ends, every edge softened.
  function pebble(points, half, height, y, bevel = 0.06) {
    const curve = new T.CatmullRomCurve3(points.map(([x, z]) => new T.Vector3(x, 0, z)), false, "centripetal"), n = Math.max(6, Math.round(curve.getLength() / 0.16)), ring = [], back = [];
    for (let i = 0; i <= n; i++) {
      const p = curve.getPointAt(i / n), t = curve.getTangentAt(i / n), l = Math.hypot(t.x, t.z), nx = -t.z / l * half, nz = t.x / l * half;
      ring.push([p.x + nx, p.z + nz]); back.unshift([p.x - nx, p.z - nz]);
      if (i === 0 || i === n) {
        const end = Array.from({ length: 9 }, (_, k) => { const a = Math.PI * (k + 1) / 10, e = i ? 1 : -1; return [p.x + e * (nx * Math.cos(a) + t.x / l * half * Math.sin(a)), p.z + e * (nz * Math.cos(a) + t.z / l * half * Math.sin(a))]; });
        if (i) ring.push(...end); else back.end = end;
      }
    }
    const shape = new T.Shape([...ring, ...back, ...back.end].map(([x, z]) => new T.Vector2(x, -z)));
    return new T.ExtrudeGeometry(shape, { depth: height - bevel * 2, bevelEnabled: true, bevelSize: bevel, bevelThickness: bevel, bevelSegments: 3, curveSegments: 4 }).rotateX(-Math.PI / 2).translate(0, y + bevel, 0);
  }
  const shared = { mountSculpt, pebble, stainlessMat, reflections, glassRailMat, lettering, MARBLE };
  const parts = ["buildTheHendersonTower", "buildTheHendersonPodium", "buildTheHendersonGrounds"]
    .map(name => window[name]({ T, root, hk, atlas, groups, mats, math, petals, shared }));
  return { setNight(isNight) { for (const part of parts) if (part && part.setNight) part.setNight(isNight); } };
};
