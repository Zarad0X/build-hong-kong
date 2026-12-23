// Ground floor of The Center (中環中心) for the close exterior and the viewer: the Queen's Road
// entrance portal, the lift-lobby hall behind the glass, the plaza pool with the bronze buffalo,
// the plaza trees, and Cheung Fat Garden. Rebuilt after the first photo match (studio/landmarks/
// the-center.md, 差異清單) against dated photographs:
//   lobby: 2022-01 (gates, concierge counter, oval ceiling, escalators, grey-green stone floor)
//   entrance: 2022-01 and 2022-08; pool and sculpture: 2013-05, 2014-09, 2023-02; garden: 2022-08.
// Detail is carried by painted materials in metres, not by small geometry: the floor veins, the
// ceiling downlights, the speckled pool floor and the hammered bronze are all textures or shaders.
window.buildTheCenterGroundFloor = function(ctx) {
  const { T, hk, env, mirror, STREET, streetUniforms, groups, mats } = ctx;
  const { podium, ground } = groups;
  const _d = new T.Object3D();
  const _q = new T.Quaternion(), _up = new T.Vector3(0, 1, 0), _v = new T.Vector3();

  // Instances from rows of [x, y, z, rotY, sx, sy, sz, rotX, rotZ].
  function inst(geo, mat, rows, parent, shadow = false) {
    const im = new T.InstancedMesh(geo, mat, rows.length);
    rows.forEach((t, i) => {
      _d.position.set(t[0], t[1], t[2]);
      _d.rotation.set(t[7] || 0, t[3] || 0, t[8] || 0);
      _d.scale.set(t[4] ?? 1, t[5] ?? 1, t[6] ?? 1);
      _d.updateMatrix();
      im.setMatrixAt(i, _d.matrix);
    });
    im.instanceMatrix.needsUpdate = true;
    im.castShadow = shadow;
    parent.add(im);
    return im;
  }
  function mesh(parent, geo, mat, x, y, z, ry = 0) {
    const m = new T.Mesh(geo, mat);
    m.position.set(x, y, z);
    m.rotation.y = ry;
    parent.add(m);
    return m;
  }
  function repeatTex(tex, u, v) {
    const t = tex.clone();
    t.needsUpdate = true;
    t.wrapS = t.wrapT = T.RepeatWrapping;
    t.repeat.set(u, v);
    return t;
  }

  // =========================================================================
  // MATERIALS
  // =========================================================================
  // One tiling stone pattern serves the lobby floor and the lift-core walls. Red: broad cloudy bands
  // folded by noise; green: fine pale veins that follow them; blue: grain. One tile is 2.4 m.
  const stoneTex = hk.canvas(512, 512, (c, w, h) => {
    const r = hk.rng(4302), N = 96, lat = new Float32Array(N * N);
    for (let i = 0; i < lat.length; i++) lat[i] = r();
    const noise = (x, y, per, o) => {
      const xi = Math.floor(x), yi = Math.floor(y);
      let fx = x - xi, fy = y - yi;
      fx = fx * fx * (3 - 2 * fx); fy = fy * fy * (3 - 2 * fy);
      const at = (i, j) => lat[((((i % per) + per) % per) + o) % N + N * (((((j % per) + per) % per) + o * 3) % N)];
      return (at(xi, yi) * (1 - fx) + at(xi + 1, yi) * fx) * (1 - fy) + (at(xi, yi + 1) * (1 - fx) + at(xi + 1, yi + 1) * fx) * fy;
    };
    const fbm = (x, y, p, o) => noise(x * p, y * p, p, o) * 0.5 + noise(x * p * 2, y * p * 2, p * 2, o + 9) * 0.27
      + noise(x * p * 4, y * p * 4, p * 4, o + 21) * 0.15 + noise(x * p * 8, y * p * 8, p * 8, o + 40) * 0.08;
    const img = c.createImageData(w, h), d = img.data;
    for (let y = 0, k = 0; y < h; y++) for (let x = 0; x < w; x++, k += 4) {
      const u = x / w, v = y / h;
      const a = fbm(u, v, 4, 0), b = fbm(u, v, 3, 33);
      const fold = 5 * v + 2 * u + 3.0 * a + 3.0 * b;
      const band = 0.5 + 0.5 * Math.sin(6.2832 * fold);
      const fine = 0.5 + 0.5 * Math.sin(6.2832 * (fold * 4 + 5 * noise(u * 40, v * 12, 24, 60)));
      const vein = Math.pow(1 - Math.abs(Math.sin(3.1416 * (fold * 1.5 + 3 * noise(u * 32, v * 32, 32, 70)))), 9) * Math.min(1, Math.max(0, (b - 0.42) * 6));
      d[k] = 255 * (0.30 * band * a * 1.7 + 0.12 * fine + 0.30 * noise(fold * 24, (u + v) * 24, 24, 5)
        + 0.20 * noise(fold * 48, (u - v) * 48, 48, 17) + 0.08 * r());
      d[k + 1] = 255 * vein;
      d[k + 2] = 255 * r();
      d[k + 3] = 255;
    }
    c.putImageData(img, 0, 0);
  });
  stoneTex.wrapS = stoneTex.wrapT = T.RepeatWrapping;
  stoneTex.colorSpace = T.NoColorSpace;

  // The lobby is lit from its own ceiling, so its surfaces set their light in the shader instead of
  // taking the viewer's sun. HALL is what polished stone and steel mirror inside it: the grey metal
  // ceiling with downlights, the oval cove, the back wall, the bright garden and plaza, and the gates.
  // Layout measured on photograph 2022-01 (Px3_01): camera 1.6 m up, ceiling 3.7 m, back wall 18 m away.
  const OVAL = { x: 6.4, z: 7.4, rx: 7.2, rz: 6.2 }, FILM = { x: 8.6, z: 9.0, rx: 3.3, rz: 2.3 }, CEIL = 3.7;
  const HALL = `
    const vec2 tcOval=vec2(${OVAL.x.toFixed(2)},${OVAL.z.toFixed(2)}),tcOvalR=vec2(${OVAL.rx.toFixed(2)},${OVAL.rz.toFixed(2)});
    const vec2 tcFilm=vec2(${FILM.x.toFixed(2)},${FILM.z.toFixed(2)}),tcFilmR=vec2(${FILM.rx.toFixed(2)},${FILM.rz.toFixed(2)});
    vec3 tcCeiling(vec2 p){
      vec3 c=vec3(.16,.155,.15);
      float e=length((p-tcOval)/tcOvalR);
      c+=vec3(.95,.46,.07)*smoothstep(.72,1.,e)*step(e,1.);
      c=mix(c,vec3(.10,.065,.035),step(1.,e)*step(e,1.045));
      c=mix(c,vec3(.40,.38,.35),step(1.045,e)*step(e,1.075));
      float f=length((p-tcFilm)/tcFilmR);
      c=mix(c,vec3(.34,.50,.53),step(f,1.));
      vec2 q=mat2(.92,.39,-.39,.92)*p/2.1;
      c+=vec3(2.6,2.5,2.3)*(1.-smoothstep(.045,.075,length(fract(q)-.5)))*step(1.,f);
      return c;
    }
    vec3 tcHall(vec3 p,vec3 r){
      vec3 q=vec3(abs(r.x)<1e-4?1e-4:r.x,r.y,abs(r.z)<1e-4?1e-4:r.z);
      float t=q.y>1e-3?(${CEIL.toFixed(2)}-p.y)/q.y:1e3;
      int hit=0;
      vec2 f=vec2(.36,-.93);
      float tb=dot(vec2(6.6,-1.2)-p.xz,f)/dot(q.xz,f);
      if(tb>0.&&tb<t){t=tb;hit=1;}
      float tf=(16.6-p.z)/q.z;if(tf>0.&&tf<t){t=tf;hit=2;}
      float ts=((q.x<0.?-19.:19.)-p.x)/q.x;if(ts>0.&&ts<t){t=ts;hit=3;}
      float tg0=p.y>.3&&q.y<-1e-3?-(p.y-.1)/q.y:1e3;
      if(tg0<t){t=tg0;hit=4;}
      vec3 h=p+q*t,c;
      if(hit==4)c=vec3(.085,.083,.074);
      else if(hit==0)c=tcCeiling(h.xz);
      else if(hit==1)c=vec3(.035,.04,.037)*(1.+.8*step(.93,fract(h.y*1.05)));
      else if(hit==2)c=abs(h.x)<3.6?vec3(.42,.45,.45)*step(.3,h.y):vec3(.03,.035,.032);
      else if(q.x>0.)c=vec3(.30,.33,.34)*(1.-.5*step(.97,fract(h.z*.9)));
      else c=mix(vec3(.05,.10,.035),vec3(.36,.41,.38),tcValue(h.zy*2.3))*(.4+.6*step(.4,h.y));
      for(int i=0;i<3;i++){
        float gz=i==0?12.5:i==1?8.:4.6;
        float tg=(gz-p.z)/q.z;
        vec2 g=(p+q*tg).xy;
        float x0=i==0?.05:i==1?4.4:.55;
        float l=(g.x-x0)/.84;
        if(tg>0.&&tg<t&&g.y<1.04&&l>-.3&&l<3.8+float(i==0)&&abs(fract(l+.5)-.5)<.15){
          c=g.y>.97?vec3(.10,.55,1.5):vec3(.17,.165,.16)*(1.-.5*abs(fract(l+.5)-.5)/.15);
        }
      }
      return c;
    }`;
  const hallUniforms = () => ({ ...streetUniforms(), tcStone: { value: stoneTex } });
  const hallDecl = STREET + "uniform sampler2D tcStone;" + HALL;
  // Joints of a square or running grid, faded where they fall below a pixel.
  const JOINT = `float tcJoint(vec2 p,vec2 s,float w){vec2 d=(.5-abs(fract(p/s)-.5))*s;vec2 fw=max(fwidth(p),vec2(1e-4));
    vec2 j=(1.-smoothstep(vec2(w),w+fw*1.2,d))*w/(w+fw*.5);return max(j.x,j.y);}`;

  // Floor: polished grey-green stone with folded cloud veins, laid in 1.2 m slabs that each turn the
  // grain, crossed by pairs of broad beige granite bands along the gate lanes.
  const lobbyFloorMat = new T.MeshStandardMaterial({ color: 0x6b7068, roughness: 0.3 });
  hk.shader(lobbyFloorMat, "tc-hall-floor-v1", `
    vec3 ray=tcRay();
    vec2 p=hkPos.xz,s=floor(p/1.2);
    float id=tcHash(s+3.);
    vec2 g=p/2.4+vec2(id,tcHash(s+9.));
    if(id>.5)g=g.yx;
    vec3 st=texture2D(tcStone,g).rgb;
    vec3 c=mix(vec3(.030,.032,.027),vec3(.165,.162,.140),smoothstep(.20,.68,st.r));
    c=mix(c,vec3(.25,.25,.215),.55*st.g)*(.84+.32*st.b)*(.84+.32*tcHash(s));
    c=mix(c,c*vec3(1.12,.98,.84),smoothstep(.45,.8,tcValue(p*.55)));
    float lane=abs(fract((p.x+.35)/3.3)-.5)*3.3;
    float cross=abs(p.y-14.6);
    float band=max(step(.12,lane)*step(lane,.46),step(.1,cross)*step(cross,.4));
    vec3 sand=vec3(.36,.305,.24)*(.8+.34*tcHash(floor(p*130.)));
    c=mix(c,sand,band);
    c*=1.-.55*tcJoint(p,vec2(1.2),.004);
    vec3 n=normalize(vec3((tcValue(p*1.3)-.5)*.006,1.,(tcValue(p*1.3+9.)-.5)*.006));
    vec3 rr=reflect(ray,n);
    float f=.09+.8*pow(1.-clamp(-ray.y,0.,1.),3.2);
    outgoingLight=c*.95+tcHall(hkPos,rr)*f*(1.-.35*band);
    if(hkPos.y<.105)outgoingLight=vec3(.05,.05,.047);
  `, hallUniforms(), hallDecl + JOINT);
  const rotundaFloorMat = new T.MeshStandardMaterial({ color: 0x3c4442, roughness: 0.3 });
  hk.shader(rotundaFloorMat, "tc-rotunda-floor-v1", `
    vec3 ray=tcRay();
    vec2 p=hkPos.xz,s=floor(p/1.2);
    vec3 st=texture2D(tcStone,p/2.4+tcHash(s)).rgb;
    vec3 c=mix(vec3(.028,.036,.034),vec3(.11,.13,.12),st.r)+.12*st.g;
    c*=(.8+.4*tcHash(s+5.))*(1.-.5*tcJoint(p,vec2(1.2),.004));
    vec3 mir=tcStreet(hkPos,reflect(ray,normalize(vec3((tcValue(p*1.3)-.5)*.01,1.,(tcValue(p*1.3+9.)-.5)*.01))));
    float f=.05+.75*pow(1.-clamp(-ray.y,0.,1.),3.4);
    outgoingLight=(c*.8+mir*f)*mix(.35,1.,hkStrength);
  `, hallUniforms(), hallDecl + JOINT);

  // Lift-core and back walls: near-black grey-green slabs with irregular fine white veins that
  // sweep diagonally, jointed at 1.4 m x 0.95 m, with thin steel inlays at every course.
  const WALL = `
    vec3 tcWall(vec2 p){
      vec2 s=floor(p/vec2(1.4,.95));
      // Bedding runs diagonally: noise stretched along it, bent by a slower one, ridged into threads.
      vec2 q=mat2(.82,.57,-.57,.82)*p*vec2(-1.,1.)+vec2(tcHash(s),tcHash(s+7.))*.6;
      float bend=tcValue(q*1.6)+.5*tcValue(q*3.7+5.);
      q.y+=.15*bend;
      float a=tcValue(q*vec2(1.8,7.)),b=tcValue(q*vec2(6.,31.)+9.),e=tcValue(q*vec2(17.,66.)+3.);
      vec3 st=texture2D(tcStone,q*vec2(.5,1.1)).rgb;
      vec3 c=mix(vec3(.014,.017,.017),vec3(.062,.068,.065),a*.45+b*.3+e*.25);
      float v=pow(1.-abs(2.*b-1.),7.)*smoothstep(.35,.75,a)*.55+pow(1.-abs(2.*e-1.),6.)*smoothstep(.5,.8,tcValue(q*vec2(1.7,4.)+2.))*.5;
      c+=vec3(.15,.16,.153)*v*(.3+st.b);
      c*=.85+.3*tcHash(s+2.);
      return c*(1.-.75*tcJoint(p,vec2(1.4,.95),.004));
    }`;
  const coreMat = new T.MeshStandardMaterial({ color: 0x2c3230, roughness: 0.3 });
  hk.shader(coreMat, "tc-core-wall-v2", `
    vec3 wn=tcAxis(inverseTransformDirection(normal,viewMatrix)),ray=tcRay();
    float lat=abs(wn.x)>abs(wn.z)?hkPos.z:hkPos.x;
    vec3 c=tcWall(vec2(lat,hkPos.y));
    outgoingLight=c*(hkPos.y<4.9?1.15:.7)+tcHall(vec3(hkPos.x,min(hkPos.y,3.5),hkPos.z),reflect(ray,wn))*(hkPos.y<4.9?.07:.02);
  `, hallUniforms(), hallDecl + JOINT + WALL);

  // Ceiling: grey satin metal panels with round downlights; it mirrors the floor's light softly.
  const ceilMat = new T.MeshStandardMaterial({ color: 0x9a9793, roughness: 0.5, side: T.DoubleSide });
  const CEILING = `
    vec2 p=hkPos.xz,q=mat2(.92,.39,-.39,.92)*p;
    vec3 ray=tcRay();
    float e=length((p-tcOval)/tcOvalR);
    vec3 c=vec3(.150,.145,.141)*(.94+.12*tcHash(floor(q/vec2(1.05,2.1))));
    c*=1.-.6*tcJoint(q,vec2(1.05,2.1),.004);
    vec3 rr=reflect(ray,vec3(0.,-1.,0.));
    float f=pow(1.-abs(ray.y),3.);
    c+=vec3(.20,.205,.205)*f*(.55+.6*tcValue(vec2(rr.x*5.+p.x*.7,rr.z*5.+p.y*.7)));
    float d=length(fract(q/2.1)-.5)*2.1,fw=max(length(fwidth(q)),1e-4);
    vec3 lamp=vec3(3.2,3.0,2.7)*(1.-smoothstep(.07,.08+fw,d));
    c=mix(c,vec3(.62),smoothstep(.115+fw,.1,d));`;
  hk.shader(ceilMat, "tc-hall-ceiling-v1", CEILING + `outgoingLight=c+lamp;`, hallUniforms(), hallDecl + JOINT);
  // Inside the oval the panels rise 0.6 m and catch the gold of the hidden cove round their edge.
  const cofferMat = new T.MeshStandardMaterial({ color: 0x9a9793, roughness: 0.5, side: T.DoubleSide });
  hk.shader(cofferMat, "tc-hall-coffer-v1", CEILING + `
    c+=vec3(.92,.46,.075)*(pow(smoothstep(.60,1.05,e),2.6)+.12*smoothstep(.3,.7,e)*(.6+.8*tcValue(p*vec2(.8,2.3))));
    outgoingLight=c+lamp;`, hallUniforms(), hallDecl + JOINT);

  // Bronze grille band of the oval, under the cove (2022-01).
  const grilleTex = hk.canvas(512, 64, (c, w, h) => {
    c.fillStyle = "#2a1c10"; c.fillRect(0, 0, w, h);
    for (let y = 3; y < h; y += 9) {
      c.fillStyle = "#a87442"; c.fillRect(0, y, w, 4);
      c.fillStyle = "#d9a468"; c.fillRect(0, y, w, 1.4);
    }
    c.fillStyle = "#1c120a";
    for (let x = 0; x < w; x += 64) c.fillRect(x, 0, 2.5, h);
  });
  grilleTex.wrapS = T.RepeatWrapping;
  grilleTex.repeat.set(26, 1);
  const grilleMat = new T.MeshBasicMaterial({ map: grilleTex, side: T.DoubleSide });
  const lipMat = new T.MeshBasicMaterial({ color: 0x9d978f, side: T.DoubleSide });
  const coveMat = new T.MeshBasicMaterial({ color: 0xf0a83c, side: T.DoubleSide });
  const filmTex = hk.canvas(512, 256, (c, w, h) => {
    const g = c.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, "#a9cdd2"); g.addColorStop(1, "#c3e2e4");
    c.fillStyle = g; c.fillRect(0, 0, w, h);
    c.strokeStyle = "rgba(70,110,118,0.75)"; c.lineWidth = 1.5;
    for (let x = 34; x < w; x += 68) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, h); c.stroke(); }
  });
  const filmMat = new T.MeshBasicMaterial({ map: filmTex, color: 0xbfc6c8, side: T.DoubleSide });

  const clearGlass = new T.MeshStandardMaterial({
    color: 0xe8f0f2, roughness: 0.05, metalness: 0.1, transparent: true, opacity: 0.12, depthWrite: false, side: T.DoubleSide, ...env(0.35),
  });
  const rubberMat = new T.MeshStandardMaterial({ color: 0x111214, roughness: 0.45 });
  const brushedMat = new T.MeshStandardMaterial({ color: 0xc9cfd3, roughness: 0.32, metalness: 0.55, ...env(0.8) });
  hk.satin(brushedMat, 0.38);

  // Garden, island and lobby planting: crisp leaf cards, see close/planting.js.
  const plants = window.buildTheCenterPlanting(ctx);
  // Pink azaleas of the lobby's gold pots: small cards of petals and leaves.
  const cardGeo = new T.PlaneGeometry(0.31, 0.31);
  const azalea = hk.canvas(256, 256, (c, w, h) => {
    const r = hk.rng(505), tones = ["#e79aa9", "#f0b3bd", "#d97f92", "#4f7a3a", "#3f6a30"];
    c.clearRect(0, 0, w, h);
    for (let i = 0; i < 60; i++) {
      const a = r() * Math.PI * 2, d = Math.sqrt(r()) * 96, l = 13 + r() * 9;
      c.save(); c.translate(128 + Math.cos(a) * d, 128 + Math.sin(a) * d); c.rotate(r() * 7);
      c.fillStyle = tones[Math.floor(r() * 5)];
      c.beginPath(); c.moveTo(-l, 0); c.quadraticCurveTo(0, -l * 0.8, l, 0); c.quadraticCurveTo(0, l * 0.8, -l, 0); c.fill();
      c.restore();
    }
  });
  function azaleaCards(rows, cx, cy, cz, rx, ry, n, seed) {
    const r = hk.rng(seed);
    for (let i = 0; i < n; i++) {
      const u = r() * 2 - 1, a = r() * Math.PI * 2, q = Math.sqrt(1 - u * u), nx = q * Math.cos(a), nz = q * Math.sin(a), k = 0.8 + r() * 0.5;
      rows.push([cx + nx * rx, cy + u * ry, cz + nz * rx, Math.atan2(nx, nz) + (r() - 0.5) * 0.9, k, k, 1, (r() - 0.5) * 1.2 - u * 0.9, (r() - 0.5) * 0.8]);
    }
  }
  // Rods from a base point to a top point, as rows for a unit cylinder.
  function stem(rows, x0, y0, z0, x1, y1, z1, r0) {
    _v.set(x1 - x0, y1 - y0, z1 - z0);
    const len = _v.length();
    _q.setFromUnitVectors(_up, _v.normalize());
    const e = new T.Euler().setFromQuaternion(_q, "XYZ");
    rows.push([(x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2, e.y, r0, len, r0, e.x, e.z]);
  }

  // =========================================================================
  // 1. LOBBY HALL BEHIND THE QUEEN'S ROAD DOORS (z = -5 .. 16.6)
  // =========================================================================
  const lobbyFloor = new T.Mesh(new T.BoxGeometry(41.6, 0.12, 41.6), lobbyFloorMat);
  lobbyFloor.position.y = 0.05;
  // Hall floor: the arc, closed along the end walls and the braced bays beside the porch.
  const hallFloor = new T.Shape();
  hallFloor.absarc(0, 0, 32.9, (-122 * Math.PI) / 180, (-418 * Math.PI) / 180, true);
  for (const [x, z] of [[17.1, 27.8], [19.4, 21.35], [9.6, 21.35], [9.6, 18], [-9.6, 18], [-9.6, 21.35], [-19.4, 21.35], [-17.1, 27.8]]) hallFloor.lineTo(x, -z);
  hallFloor.closePath();
  const rotFloorGeo = new T.ExtrudeGeometry(hallFloor, { depth: 0.1, bevelEnabled: false, curveSegments: 64 });
  rotFloorGeo.rotateX(-Math.PI / 2);
  const rotFloor = new T.Mesh(rotFloorGeo, rotundaFloorMat);
  rotFloor.position.y = -0.01;
  podium.add(lobbyFloor, rotFloor);
  ctx.coreMat = coreMat;

  // Ceiling at 3.7 m with the oval over the gates and a slot where the escalators pass through.
  // The porch is cut out of both the ceiling and the first floor.
  const hallShape = () => {
    const s = new T.Shape();
    s.moveTo(-19.5, -19.5); s.lineTo(19.5, -19.5); s.lineTo(19.5, 19.5); s.lineTo(7.7, 19.5);
    s.lineTo(7.7, 16.5); s.lineTo(-7.7, 16.5); s.lineTo(-7.7, 19.5); s.lineTo(-19.5, 19.5);
    s.closePath();
    return s;
  };
  const slot = () => {
    const h = new T.Path();
    h.moveTo(-11.6, 4.3); h.lineTo(-11.6, 12.0); h.lineTo(-4.4, 12.0); h.lineTo(-4.4, 4.3); h.closePath();
    return h;
  };
  const oval = (o, k = 1) => { const h = new T.Path(); h.absellipse(o.x, o.z, o.rx * k, o.rz * k, 0, Math.PI * 2, true); return h; };
  const ceilShape = hallShape();
  ceilShape.holes.push(oval(OVAL), slot());
  const ceilGeo = new T.ShapeGeometry(ceilShape, 64);
  ceilGeo.rotateX(Math.PI / 2);
  mesh(podium, ceilGeo, ceilMat, 0, CEIL, 0);
  // Rising from the oval's edge: a pale lip, the bronze grille, then the hidden gold cove that washes
  // the raised panels. The pale-blue light film sits in a second, smaller oval.
  const ring = (o, k, y0, y1, mat) => {
    const m = mesh(podium, new T.CylinderGeometry(1, 1, y1 - y0, 96, 1, true), mat, o.x, (y0 + y1) / 2, o.z);
    m.scale.set(o.rx * k, 1, o.rz * k);
  };
  ring(OVAL, 1, CEIL - 0.02, CEIL + 0.07, lipMat);
  ring(OVAL, 1.004, CEIL + 0.07, CEIL + 0.33, grilleMat);
  ring(OVAL, 1.09, CEIL + 0.33, CEIL + 0.6, coveMat);
  const coffer = new T.Shape();
  coffer.absellipse(OVAL.x, OVAL.z, OVAL.rx * 1.09, OVAL.rz * 1.09, 0, Math.PI * 2, false);
  coffer.holes.push(oval(FILM));
  const cofferGeo = new T.ShapeGeometry(coffer, 64);
  cofferGeo.rotateX(Math.PI / 2);
  mesh(podium, cofferGeo, cofferMat, 0, CEIL + 0.6, 0);
  ring(FILM, 1, CEIL + 0.58, CEIL + 0.64, lipMat);
  ring(FILM, 1, CEIL + 0.64, CEIL + 0.95, filmMat);
  const filmGeo = new T.CircleGeometry(1, 48);
  filmGeo.rotateX(Math.PI / 2);
  mesh(podium, filmGeo, filmMat, FILM.x, CEIL + 0.95, FILM.z).scale.set(FILM.rx, 1, FILM.rz);

  // First-floor lift lobby above, open over the escalators, under a lit ceiling at the podium roof.
  const upShape = hallShape();
  upShape.holes.push(slot());
  const upGeo = new T.ExtrudeGeometry(upShape, { depth: 0.2, bevelEnabled: false });
  upGeo.rotateX(Math.PI / 2);
  mesh(podium, upGeo, rotundaFloorMat, 0, 4.9, 0);
  inst(new T.BoxGeometry(1, 1, 1), mats.steelMat, [[-8, 4.3, 4.3, 0, 7.2, 1.2, 0.04], [-8, 4.3, 12.0, 0, 7.2, 1.2, 0.04],
    [-11.6, 4.3, 8.15, 0, 0.04, 1.2, 7.7], [-4.4, 4.3, 8.15, 0, 0.04, 1.2, 7.7]], podium);
  for (const z of [4.3, 12.0]) mesh(podium, new T.BoxGeometry(7.2, 1.0, 0.02), clearGlass, -8, 5.4, z);
  // Fascia closing the ceiling void behind the glass.
  const fz = 19.53, fh = 1.3, fy = 4.32;
  inst(new T.BoxGeometry(1, 1, 1), mats.steelMat, [[0, fy, -fz, 0, 39.0, fh, 0.08], [fz, fy, 0, 0, 0.08, fh, 38.9], [-fz, fy, 0, 0, 0.08, fh, 38.9],
    [13.6, fy, fz, 0, 11.7, fh, 0.08], [-13.6, fy, fz, 0, 11.7, fh, 0.08]], podium);
  const upCeil = mesh(podium, new T.PlaneGeometry(39, 39), ceilMat, 0, 18.8, 0);
  upCeil.rotation.x = Math.PI / 2;

  // Back wall, square to photograph Px3_01: veined slabs with steel inlays, an exit door and a
  // screen, a bronze curtain wall under a swag, and a louvred shutter. Local x runs 16.8 m.
  const wallPaint = hk.canvas(2048, 448, (c, w, h) => {
    c.clearRect(0, 0, w, h);
    const m = w / 16.8, r = hk.rng(77), Y = v => h - v * m;
    const box = (x, y0, bw, bh, fill) => { c.fillStyle = fill; c.fillRect(x * m, Y(y0 + bh), bw * m, bh * m); };
    for (const y of [0.95, 1.9, 2.85]) { box(0, y, 10.9, 0.018, "#b9bcb8"); }
    box(2.7, 0, 0.55, 3.7, "#7d8a84"); box(2.7, 0, 0.04, 3.7, "#c9cdca");                 // steel-edged pilaster
    box(3.47, 0, 0.96, 2.23, "#0c0e0e"); box(3.5, 0, 0.9, 2.2, "#4b514e");                 // solid concealed door
    box(4.27, 0.98, 0.05, 0.16, "#c9cdca");
    box(3.6, 2.42, 0.7, 0.22, "#eef4ee");
    c.fillStyle = "#1d6b3c"; c.font = "700 " + 0.13 * m + "px Arial, 'PingFang HK', sans-serif";
    c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("EXIT 出口", 3.95 * m, Y(2.525), 0.62 * m);
    box(8.9, 1.75, 1.1, 0.66, "#11161a"); box(8.95, 1.8, 1.0, 0.56, "#7f8ea6");             // screen
    for (let i = 0; i < 40; i++) { c.fillStyle = `rgba(${200 * r()},${180 * r()},${190 * r()},.6)`; c.fillRect((8.96 + r() * 0.88) * m, Y(2.34 - r() * 0.46), 8, 5); }
    const g = c.createLinearGradient(0, Y(3.7), 0, h);
    g.addColorStop(0, "#2b2115"); g.addColorStop(0.4, "#4a3b22"); g.addColorStop(1, "#30261a");
    c.fillStyle = g; c.fillRect(10.9 * m, Y(3.7), 4.4 * m, 3.7 * m);                          // bronze panels
    for (let i = 1; i < 4; i++) box(10.9 + 1.1 * i, 0, 0.02, 3.3, "#18110a");
    c.lineWidth = 5;
    for (let k = 0; k < 3; k++) for (let j = 0; j < 6; j++) {                               // swag
      c.strokeStyle = j % 2 ? "#6b4a2f" : "#2a1a10";
      c.beginPath(); c.moveTo((10.95 + k * 1.45) * m, Y(3.62)); c.quadraticCurveTo((11.65 + k * 1.45) * m, Y(3.45 - j * 0.12), (12.35 + k * 1.45) * m, Y(3.62)); c.stroke();
    }
    box(15.3, 0, 1.5, 3.7, "#141718");
    for (let y = 0.1; y < 3.6; y += 0.09) box(15.4, y, 1.3, 0.035, "#6d7476");              // louvres
  });
  const backMat = new T.MeshStandardMaterial({ map: wallPaint, roughness: 0.3 });
  hk.shader(backMat, "tc-back-wall-v1", `
    vec3 wn=tcAxis(inverseTransformDirection(normal,viewMatrix)),ray=tcRay();
    vec2 p=vec2(dot(hkPos.xz,vec2(.93,.36)),hkPos.y);
    vec3 c=mix(tcWall(p)*1.1,diffuseColor.rgb*.5,diffuseColor.a);
    outgoingLight=c+tcHall(hkPos,reflect(ray,wn))*.10;
  `, hallUniforms(), hallDecl + JOINT + WALL);
  const back = mesh(podium, new T.PlaneGeometry(16.8, CEIL), backMat, 6.6, CEIL / 2, -1.2, -0.37);
  back.name = "tc-back-wall";

  // Speed gates (2022-01): brushed stainless pedestals with rounded ends, a blue light line round
  // the top, a black panel with a green arrow, and a bar across each lane. Three banks.
  const gateShape = new T.Shape();
  gateShape.moveTo(-0.125, -0.66); gateShape.lineTo(-0.125, 0.66);
  gateShape.absarc(0, 0.66, 0.125, Math.PI, 0, true); gateShape.lineTo(0.125, -0.66);
  gateShape.absarc(0, -0.66, 0.125, 0, -Math.PI, true);
  const gateGeo = new T.ExtrudeGeometry(gateShape, { depth: 0.97, bevelEnabled: false, curveSegments: 10 });
  gateGeo.rotateX(-Math.PI / 2);
  const stripGeo = new T.ExtrudeGeometry(gateShape, { depth: 0.045, bevelEnabled: false, curveSegments: 10 });
  stripGeo.rotateX(-Math.PI / 2);
  const gateMat = new T.MeshStandardMaterial({ color: 0x8c8986, roughness: 0.35, metalness: 0.8 });
  hk.shader(gateMat, "tc-gate-v1", `
    vec3 wn=tcAxis(inverseTransformDirection(normal,viewMatrix)),ray=tcRay();
    vec3 a=tcHall(hkPos,reflect(ray,normalize(wn+vec3(0.,.22,0.)))),b=tcHall(hkPos,reflect(ray,normalize(wn-vec3(0.,.18,0.))));
    float side=.5+.5*wn.x*.7;
    float brush=.94+.12*tcHash(vec2(floor(hkPos.y*600.),1.));
    outgoingLight=(min(a,vec3(.7))*.26+min(b,vec3(.5))*.16+vec3(.085,.080,.075)*(.45+1.*abs(wn.z))+vec3(.02)*side)*brush*(hkPos.y<.12?1.5:1.);
  `, hallUniforms(), hallDecl);
  const gateRows = [], arrowRows = [], barRows = [], slotRows = [];
  for (const [x0, z, n] of [[0.05, 11.7, 5], [4.4, 7.2, 4], [0.55, 3.8, 4]]) {
    for (let i = 0; i < n; i++) {
      const x = x0 + i * 0.84;
      gateRows.push([x, 0.01, z]);
      arrowRows.push([x, 0.72, z + 0.789]);
      if (i < n - 1) barRows.push([x + 0.34, 0.8, z + 0.1, 0, 1, 1, 1, 0, Math.PI / 2]);
      slotRows.push([x + 0.127, 0.62, z + 0.1]);
    }
  }
  inst(gateGeo, gateMat, gateRows, podium);
  inst(stripGeo, new T.MeshBasicMaterial({ color: 0x2f9dff }), gateRows.map(([x, , z]) => [x, 0.98, z]), podium);
  inst(new T.BoxGeometry(0.2, 0.02, 1.3), gateMat, gateRows.map(([x, , z]) => [x, 1.035, z]), podium);
  inst(new T.BoxGeometry(0.13, 0.11, 0.18), rubberMat, gateRows.map(([x, , z]) => [x, 1.09, z + 0.3, 0, 1, 1, 1, -0.35]), podium);
  inst(new T.CylinderGeometry(0.028, 0.028, 0.5, 10), gateMat, barRows, podium);
  inst(new T.BoxGeometry(0.012, 0.42, 0.045), rubberMat, slotRows, podium);
  const arrowTex = hk.canvas(64, 96, (c, w, h) => {
    c.fillStyle = "#050807"; c.fillRect(0, 0, w, h);
    c.strokeStyle = "#35f07a"; c.lineWidth = 5; c.lineJoin = "round";
    c.beginPath(); c.moveTo(16, 48); c.lineTo(46, 30); c.lineTo(46, 66); c.closePath(); c.stroke();
  });
  inst(new T.PlaneGeometry(0.13, 0.2), new T.MeshBasicMaterial({ map: arrowTex }), arrowRows, podium);

  // Belt barriers with the building's name between the banks, and azaleas in gold pots.
  const beltTex = hk.canvas(512, 32, (c, w, h) => {
    c.fillStyle = "#0b1512"; c.fillRect(0, 0, w, h);
    c.fillStyle = "#c9d2cc"; c.font = "600 20px Georgia, 'Noto Serif TC', serif"; c.textBaseline = "middle";
    c.fillText("THE CENTER", 70, 17); c.fillText("中 環 中 心", 300, 17);
  });
  const beltMat = new T.MeshBasicMaterial({ map: beltTex, side: T.DoubleSide });
  const postRows = [];
  for (const [x0, z0, x1, z1] of [[4.2, 12.4, 6.6, 12.9], [6.6, 12.9, 8.6, 11.2], [-0.5, 12.3, -2.6, 13.4], [8.1, 8.0, 10.4, 8.8]]) {
    postRows.push([x0, 0.5, z0], [x1, 0.5, z1]);
    const b = mesh(podium, new T.PlaneGeometry(Math.hypot(x1 - x0, z1 - z0), 0.1), beltMat, (x0 + x1) / 2, 0.86, (z0 + z1) / 2);
    b.rotation.y = Math.atan2(z0 - z1, x1 - x0) + (x1 < x0 ? Math.PI : 0);
  }
  inst(new T.CylinderGeometry(0.06, 0.06, 1.0, 14), gateMat, postRows, podium);
  const potGold = new T.MeshStandardMaterial({ color: 0xb98f46, roughness: 0.3, metalness: 0.6, ...env(0.7) });
  const goldPots = [[6.9, 11.9], [4.0, 3.2], [4.7, 3.4]];
  inst(new T.CylinderGeometry(0.24, 0.17, 0.5, 18), potGold, goldPots.map(([x, z]) => [x, 0.26, z]), podium);
  const azaleaRows = [];
  goldPots.forEach(([x, z], i) => azaleaCards(azaleaRows, x, 0.68, z, 0.24, 0.2, 22, 40 + i));
  inst(cardGeo, new T.MeshStandardMaterial({ map: azalea, alphaTest: 0.45, side: T.DoubleSide, roughness: 0.8 }), azaleaRows, podium);

  // Concierge counter (2022-01, 42): a white veined marble desk on a bowed base of brushed stainless
  // steel that runs on as a lower wing, with backlit lettering on the steel. Behind it a planted bed
  // of white pebbles, broad-leaved plants and red flowers stands along an etched, back-lit screen.
  const whiteStone = hk.canvas(512, 256, (c, w, h) => {
    const r = hk.rng(1207);
    c.fillStyle = "#efedea"; c.fillRect(0, 0, w, h);
    // Soft grey veins: each is a wide faint haze with a finer line inside it.
    for (let i = 0; i < 9; i++) {
      const pts = [];
      let x = r() * w * 0.9 - 40, y = r() * h, slope = 14 + r() * 16;
      for (let k = 0; k < 9; k++) { pts.push([x, y]); x += 26 + r() * 30; y += (r() - 0.35) * slope; }
      for (const [wide, a] of [[22, 0.05], [10, 0.07], [4, 0.1], [1.1, 0.3]]) {
        c.strokeStyle = `rgba(118,122,128,${a})`; c.lineWidth = wide; c.lineJoin = "round";
        c.beginPath(); c.moveTo(...pts[0]); for (const q of pts) c.lineTo(...q); c.stroke();
      }
    }
  });
  const whiteStoneMat = new T.MeshBasicMaterial({ map: whiteStone, color: 0xbdbab5 });
  const desk = new T.Group();
  desk.position.set(12.4, 0, 6.2);
  desk.rotation.y = -0.75;
  podium.add(desk);
  const basePlan = new T.Shape();
  basePlan.moveTo(-1.8, 0.4); basePlan.lineTo(-1.8, -0.34);
  basePlan.quadraticCurveTo(0, -0.64, 1.8, -0.34); basePlan.lineTo(1.8, 0.4); basePlan.closePath();
  const baseGeo = new T.ExtrudeGeometry(basePlan, { depth: 0.56, bevelEnabled: false, curveSegments: 14 });
  baseGeo.rotateX(-Math.PI / 2);
  mesh(desk, baseGeo, gateMat, 0, 0.11, 0);
  mesh(desk, new T.BoxGeometry(2.3, 0.56, 1.0), whiteStoneMat, -0.62, 0.95, -0.06);
  mesh(desk, new T.BoxGeometry(1.2, 0.24, 0.74), gateMat, 1.16, 0.79, -0.04);
  mesh(desk, new T.BoxGeometry(1.24, 0.03, 0.8), whiteStoneMat, 1.16, 0.925, -0.04);
  mesh(desk, new T.BoxGeometry(0.42, 0.27, 0.02), rubberMat, -0.2, 1.38, -0.1, 0.2);
  const concierge = hk.canvas(1024, 128, (c, w, h) => {
    c.clearRect(0, 0, w, h);
    c.font = "600 88px 'Helvetica Neue', Arial, sans-serif";
    c.textAlign = "center"; c.textBaseline = "middle";
    c.fillStyle = "#ffffff"; c.shadowColor = "#ffffff"; c.shadowBlur = 18;
    c.fillText("C O N C I E R G E", w / 2, h / 2);
  });
  mesh(desk, new T.PlaneGeometry(1.9, 0.24), new T.MeshBasicMaterial({ map: concierge, transparent: true, depthWrite: false, toneMapped: false }), -0.35, 0.4, 0.51);
  const etched = hk.canvas(1024, 256, (c, w, h) => {
    const r = hk.rng(88);
    c.fillStyle = "#cfd8db"; c.fillRect(0, 0, w, h);
    c.strokeStyle = "rgba(250,253,255,0.95)"; c.lineWidth = 1.2;
    for (let x = 0; x < w;) {
      const bw = 24 + r() * 60, top = 70 + r() * 130;
      c.strokeRect(x, top, bw, h - top);
      for (let y = top + 8; y < h; y += 9) for (let k = x + 4; k < x + bw - 4; k += 8) c.strokeRect(k, y, 4, 5);
      x += bw + 6;
    }
    c.fillStyle = "rgba(120,134,140,0.8)";
    for (let x = 0; x < w; x += 128) c.fillRect(x, 0, 2, h);
  });
  mesh(podium, new T.PlaneGeometry(8.6, CEIL), new T.MeshBasicMaterial({ map: etched, color: 0x9fa3a5, side: T.DoubleSide }), 16.2, CEIL / 2, 5.4, -1.1);
  const BED_A = -1.1, bed = (x, z) => [15.42 + x * Math.cos(BED_A) + z * Math.sin(BED_A), 5.75 - x * Math.sin(BED_A) + z * Math.cos(BED_A)];
  const paleStone = new T.MeshStandardMaterial({ color: 0xb7b0a4, roughness: 0.5 });
  const bedStoneMat = new T.MeshStandardMaterial({ color: 0xd9d6cf, roughness: 0.9 });
  mesh(podium, new T.BoxGeometry(8.0, 0.3, 1.5), paleStone, 15.42, 0.2, 5.75, BED_A);
  mesh(podium, new T.BoxGeometry(7.8, 0.02, 1.3), bedStoneMat, 15.42, 0.355, 5.75, BED_A);
  const cubeRows = [], darkPotRows = [], redRows = [], orchidRows = [];
  for (const [i, x, kind] of [[0, -3.3, 0], [1, -1.75, 1], [2, -0.3, 2], [3, 1.2, 0], [4, 2.9, 1]]) {
    const [px, pz] = bed(x, -0.1);
    if (kind === 0) {
      cubeRows.push([px, 0.64, pz, BED_A]);
      plants.shrub(podium, 900 + i, px, 1.15, pz, 0.55, 1.25, { cards: 46, size: 0.62, columns: [0, 1], core: false });
    } else {
      darkPotRows.push([px, 0.56, pz]);
      if (kind === 1) plants.shrub(podium, 900 + i, px, 0.85, pz, 0.36, 0.62, { cards: 40, row: 0, columns: [0], size: 0.34 });
      else azaleaCards(orchidRows, px, 1.02, pz, 0.34, 0.26, 26, 60);
    }
  }
  for (let i = 0; i < 6; i++) {
    const [px, pz] = bed(-3.1 + i * 1.25, -0.42 + (i % 2) * 0.2);
    plants.shrub(podium, 920 + i, px, 0.34, pz, 0.5, 0.55, { cards: 26, row: 1, columns: [0], size: 0.42, core: false });
  }
  for (let i = 0; i < 9; i++) { const [px, pz] = bed(-3.4 + i * 0.85, 0.36); azaleaCards(redRows, px, 0.44, pz, 0.26, 0.07, 9, 70 + i); }
  inst(new T.BoxGeometry(0.58, 0.58, 0.58), gateMat, cubeRows, podium);
  inst(new T.CylinderGeometry(0.27, 0.19, 0.42, 16), rubberMat, darkPotRows, podium);
  const bloom = color => new T.MeshStandardMaterial({ map: azalea, color, alphaTest: 0.45, side: T.DoubleSide, roughness: 0.8 });
  inst(cardGeo, bloom(0xe05a9a), orchidRows, podium);
  inst(cardGeo, bloom(0xe8413a), redRows, podium);

  // Three escalators side by side at the garden side, rising west to the first floor (2022-01, 44 and
  // 47): stepped treads, clear balustrades on steel decks, and one unbroken black handrail a side that
  // turns round each end of the glass and goes back into the deck.
  const stepTex = hk.canvas(128, 64, (c, w, h) => {
    c.fillStyle = "#35322f"; c.fillRect(0, 0, w, h);
    for (let x = 0; x < w; x += 4) { c.fillStyle = "#8b837b"; c.fillRect(x, 0, 2, h); }
    c.fillStyle = "#1a1817"; c.fillRect(0, h - 4, w, 4);
    c.fillStyle = "#b8ada1"; c.fillRect(0, 0, w, 3);
    c.fillStyle = "#a8842a"; c.fillRect(0, 0, 2, h); c.fillRect(w - 2, 0, 2, h);
  });
  const stepMat = new T.MeshStandardMaterial({ map: stepTex, roughness: 0.6, metalness: 0.3 });
  const RISE = 0.2, RUN = 0.3464, STEPS = 24, FLIGHT = STEPS * RUN, SLOPE = RISE / RUN;
  // Height of the step line at z (foot at 0, climbing towards -z), eased over 0.8 m at both ends.
  const ease = u => u < -0.4 ? 0 : u < 0.4 ? (u + 0.4) ** 2 / 1.6 : u;
  const line = z => SLOPE * (ease(-z) - ease(-z - FLIGHT));
  const FOOT = 1.2, HEADZ = -9.5, run = [];
  for (let i = 0; i <= 34; i++) run.push(FOOT + ((HEADZ - FOOT) * i) / 34);
  // Handrail centre line in (z, y): up round the foot, along the flight, down round the head.
  const railPts = [[FOOT - 0.16, 0.2]], topY = line(HEADZ);
  const turn = (z, y, from) => { for (let i = 0; i <= 6; i++) { const a = from + (Math.PI * i) / 6; railPts.push([z + 0.37 * Math.cos(a), y + 0.63 + 0.37 * Math.sin(a)]); } };
  turn(FOOT, 0, -Math.PI / 2);
  for (const z of [0.8, 0.5, 0.3, 0.1, -0.1, -0.3, -0.5, -0.9, -FLIGHT / 2]) railPts.push([z, line(z) + 1.0]);
  for (const z of [0.9, 0.5, 0.3, 0.1, -0.1, -0.3, -0.5, -0.9]) railPts.push([z - FLIGHT, line(z - FLIGHT) + 1.0]);
  turn(HEADZ, topY, Math.PI / 2);
  railPts.push([HEADZ + 0.16, topY + 0.2]);
  const railCurve = new T.CatmullRomCurve3(railPts.map(([z, y]) => new T.Vector3(0, y, z)));
  // Even steps from point to point, not along the length: the ends need them, the flight does not.
  railCurve.getUtoTmapping = u => u;
  const railGeo = new T.TubeGeometry(railCurve, 78, 0.04, 6);
  // Side views are drawn in (z, y) and turned into the plane x = 0.
  const side = (pts, depth) => {
    const s = new T.Shape(pts.map(([z, y]) => new T.Vector2(-z, y)));
    const g = depth ? new T.ExtrudeGeometry(s, { depth, bevelEnabled: false }) : new T.ShapeGeometry(s);
    if (depth) g.translate(0, 0, -depth / 2);
    g.rotateY(Math.PI / 2);
    return g;
  };
  const glassGeo = side([...railPts.slice(1, -1), ...run.slice().reverse().map(z => [z, line(z) + 0.28])]);
  const under = z => z < -8.9 ? STEPS * RISE - 0.01 : Math.max(0, line(z) - 0.75);
  const deckGeo = side([...run.map(z => [z, line(z) + 0.3]), ...run.slice().reverse().map(z => [z, under(z)])], 0.23);
  const flightZ = run.filter(z => z < -1.5 && z > -8.9);
  const soffitGeo = side([...flightZ.map(z => [z, line(z) - 0.68]), ...flightZ.slice().reverse().map(z => [z, line(z) - 0.74])], 1.04);
  const balustradeMat = clearGlass.clone();
  balustradeMat.color.set(0xbfe0da); balustradeMat.opacity = 0.26;
  const ESC_X = -2.6, escRows = [], railRows = [], stepRows = [], landRows = [];
  for (const ez of [6.66, 8.15, 9.64]) {
    escRows.push([ESC_X, 0.11, ez, Math.PI / 2]);
    for (const s of [-1, 1]) railRows.push([ESC_X, 0.11, ez + s * 0.63, Math.PI / 2]);
    for (let i = 0; i < STEPS; i++) stepRows.push([ESC_X - (i + 0.5) * RUN, 0.11 + (i + 0.5) * RISE, ez, Math.PI / 2]);
    landRows.push([ESC_X + 0.72, 0.12, ez, Math.PI / 2, 1, 1, 1.44], [ESC_X - FLIGHT - 0.55, 0.115 + STEPS * RISE, ez, Math.PI / 2, 1, 1, 1.1]);
  }
  inst(new T.BoxGeometry(1.02, RISE, RUN), stepMat, stepRows, podium);
  inst(new T.BoxGeometry(1.02, 0.03, 1), gateMat, landRows, podium);
  inst(soffitGeo, gateMat, escRows, podium);
  inst(deckGeo, gateMat, railRows, podium);
  inst(glassGeo, balustradeMat, railRows, podium);
  inst(railGeo, rubberMat, railRows, podium);
  // Direction board on the edge of the ceiling over the flights (2022-01, 44).
  const board = hk.canvas(1024, 96, (c, w, h) => {
    c.fillStyle = "#d9d4cb"; c.fillRect(0, 0, w, h);
    c.fillStyle = "#4a4642"; c.textBaseline = "middle";
    c.font = "500 34px 'Noto Sans TC', 'PingFang HK', sans-serif";
    c.fillText("←  1/F  商舖", 40, 32); c.fillText("6/F  辦公樓大堂  ↑", 690, 32);
    c.font = "500 28px 'Helvetica Neue', Arial, sans-serif";
    c.fillText("Shops", 160, 70); c.fillText("Main Lobby", 770, 70);
  });
  mesh(podium, new T.BoxGeometry(0.06, 0.44, 4.7), gateMat, -4.34, CEIL - 0.22, 8.15);
  mesh(podium, new T.PlaneGeometry(4.6, 0.42), new T.MeshBasicMaterial({ map: board, color: 0xb5b2ad }), -4.3, CEIL - 0.22, 8.15, Math.PI / 2);
  // Slim bamboo in a low stone trough beyond the escalators, over a green edging (2022-01, 46).
  mesh(podium, new T.BoxGeometry(1.1, 0.42, 9.6), paleStone, -14.6, 0.3, 8.4);
  mesh(podium, new T.BoxGeometry(0.94, 0.02, 9.4), plants.soilMat, -14.6, 0.515, 8.4);
  for (let i = 0; i < 6; i++) {
    plants.bamboo(podium, 5000 + i, -14.6, 0.5, 4.4 + i * 1.6, 3.0 + (i % 3) * 0.1, 0.5, 84, 7);
    plants.shrub(podium, 5020 + i, -14.5, 0.5, 4.4 + i * 1.6, 0.62, 0.34, { cards: 24, row: 0, columns: [0], size: 0.34, core: false });
  }

  // =========================================================================
  // 2. QUEEN'S ROAD PORCH (2022-08 photograph from the plaza): an 11.2 m high dark recess between the
  //    mega-columns. Grey-green glass panels with bronze strips line it; a curved drum of the same
  //    glass ends in a warped polished lip, and a lower louvred canopy hangs over the dark doorway.
  // =========================================================================
  const PZ0 = 16.6;                                                                 // back of the recess
  const greenMat = new T.MeshStandardMaterial({ color: 0x56645c, roughness: 0.25, metalness: 0.1 });
  hk.shader(greenMat, "tc-porch-green-v1", `
    vec3 wn=tcAxis(inverseTransformDirection(normal,viewMatrix)),ray=tcRay();
    float lat=abs(wn.x)>.8?hkPos.z:hkPos.x;
    vec2 p=vec2(lat,hkPos.y),s=floor(p/vec2(.95,1.05));
    vec3 c=vec3(.066,.079,.070)*(.88+.24*tcHash(s));
    c*=.88+.12*step(.35,tcHash(s+4.))+.10*sin(p.x*70.)*step(.6,tcHash(s+8.));
    c*=1.-.6*tcJoint(p,vec2(.95,1.05),.006);
    float down=smoothstep(11.2,2.,hkPos.y);
    c*=.75+.75*down;
    c+=min(tcStreet(hkPos,reflect(ray,wn)),vec3(.6))*(.05+.25*pow(1.-abs(dot(ray,wn)),3.));
    float ax=abs(hkPos.x);
    if(hkPos.y<6.6&&ax>4.9){
      // Bronze light strips and the small star lamps at their outer ends.
      float f=abs(fract((hkPos.y-2.35)/.92)-.5)*.92;
      float on=step(2.1,hkPos.y)*step(hkPos.y,6.2)*step(ax,6.75);
      c=mix(c,vec3(.16,.095,.05),on*(1.-smoothstep(.045,.06,f)));
      c+=vec3(1.5,1.15,.7)*on*(1.-smoothstep(.004,.016,abs(f-.052)))*.35;
      vec2 l=vec2(ax-7.0,(fract((hkPos.y-2.35)/.92)-.5)*.92);
      c+=vec3(1.6,1.45,1.2)*step(2.1,hkPos.y)*step(hkPos.y,6.2)*exp(-dot(l,l)*900.);
    }
    if(hkPos.y>9.&&ax<4.6)c=mix(c,vec3(.014,.015,.015),1.-smoothstep(.05,.07,abs(abs(hkPos.y-10.15)-.42)));
    outgoingLight=c*mix(.5,1.,hkStrength);
  `, streetUniforms(), STREET + JOINT);
  const polishedDark = new T.MeshStandardMaterial({ color: 0x1b1817, roughness: 0.2, metalness: 0.3 });
  hk.shader(polishedDark, "tc-dark-stone-v1", `
    vec3 wn=tcAxis(inverseTransformDirection(normal,viewMatrix)),ray=tcRay();
    vec3 b=normalize(wn+.05*(vec3(tcValue(hkPos.xy*1.9),0.,tcValue(hkPos.zy*2.1))-.5));
    outgoingLight=(vec3(.012,.010,.009)+tcStreet(hkPos,reflect(ray,b))*(.075+.5*pow(1.-abs(dot(wn,ray)),3.)))*mix(.4,1.,hkStrength);
  `, streetUniforms(), STREET);
  const soffitMat = new T.MeshStandardMaterial({ color: 0x6d6761, roughness: 0.5, side: T.DoubleSide });
  hk.shader(soffitMat, "tc-porch-soffit-v1", `
    vec2 p=hkPos.xz;
    vec3 c=vec3(.085,.077,.070)*(.85+.3*tcHash(floor(p/vec2(1.9,1.2))))*(1.-.6*tcJoint(p,vec2(1.9,1.2),.006));
    c*=.7+.6*smoothstep(16.6,20.6,hkPos.z);
    float d=length((fract(p/vec2(1.9,1.2)+vec2(.5,.0))-.5)*vec2(1.9,1.2));
    outgoingLight=c+vec3(2.4,2.2,1.8)*(1.-smoothstep(.05,.075,d));
  `, streetUniforms(), STREET + JOINT);
  // Fine louvre bands of the fascia and the lower canopy: horizontal bronze-grey blades.
  const bladeMat = new T.MeshStandardMaterial({ color: 0x77706a, roughness: 0.35, metalness: 0.7 });
  hk.shader(bladeMat, "tc-porch-blade-v1", `
    vec3 wn=tcAxis(inverseTransformDirection(normal,viewMatrix)),ray=tcRay();
    float fw=max(fwidth(hkPos.y),1e-4),f=fract(hkPos.y/.075);
    float near=1.-smoothstep(.02,.05,fw);
    vec3 m=tcStreet(hkPos,reflect(ray,normalize(wn+vec3(0.,mix(0.,mix(.5,-.35,f),near),0.))));
    float k=mix(.62,mix(1.15,.12,smoothstep(.45,.8,f)),near);
    float x=abs(fract(hkPos.x/1.9+.5)-.5)*1.9;
    outgoingLight=(m*vec3(.52,.48,.45)+vec3(.03))*k*(1.-.7*(1.-smoothstep(.01,.025+fw,x)))*mix(.3,1.,hkStrength);
  `, streetUniforms(), STREET);

  // Fascia over the porch, between the columns: warped sheet, louvres, warped sheet.
  mesh(podium, new T.BoxGeometry(15.3, 0.35, 0.7), mats.sheetMat, 0, 13.05, 20.15);
  mesh(podium, new T.BoxGeometry(15.3, 1.05, 0.5), bladeMat, 0, 12.35, 20.15);
  mesh(podium, new T.BoxGeometry(15.3, 0.62, 0.7), mats.sheetMat, 0, 11.5, 20.15);
  const soffit = mesh(podium, new T.PlaneGeometry(15.3, 3.9), soffitMat, 0, 11.2, 18.55);
  soffit.rotation.x = Math.PI / 2;
  // Side returns, back panels either side of the doorway, and the wall above it.
  for (const s of [-1, 1]) {
    mesh(podium, new T.PlaneGeometry(3.6, 11.2), greenMat, s * 7.6, 5.6, 18.4, -s * Math.PI / 2);
    mesh(podium, new T.BoxGeometry(2.9, 11.2, 0.2), greenMat, s * 6.15, 5.6, PZ0);
    // Dark polished posts beside the doors and a slimmer pair inside.
    mesh(podium, new T.BoxGeometry(1.0, 6.8, 1.5), polishedDark, s * 4.45, 3.4, 17.2);
    mesh(podium, new T.BoxGeometry(0.75, 6.8, 0.8), polishedDark, s * 2.35, 3.4, PZ0 - 0.6);
  }
  mesh(podium, new T.BoxGeometry(9.6, 4.6, 0.2), greenMat, 0, 8.9, PZ0);
  // A bowed plan: half-width w, springing at the back wall, reaching zf in the middle.
  function bow(w, zf, zs, n = 28) {
    const s = new T.Shape();
    s.moveTo(-w, -PZ0);
    s.lineTo(-w, -zs);
    for (let i = 1; i < n; i++) {
      const u = -1 + (2 * i) / n;
      s.lineTo(w * u, -(zs + (zf - zs) * (1 - u * u)));
    }
    s.lineTo(w, -zs); s.lineTo(w, -PZ0);
    s.closePath();
    return s;
  }
  function drumPart(shape, y0, y1, mat) {
    const g = new T.ExtrudeGeometry(shape, { depth: y1 - y0, bevelEnabled: false });
    g.rotateX(-Math.PI / 2);
    return mesh(podium, g, mat, 0, y0, 0);
  }
  function soffitPart(shape, y) {
    const g = new T.ShapeGeometry(shape);
    g.rotateX(-Math.PI / 2);
    mesh(podium, g, soffitMat, 0, y, 0);
  }
  // Upper canopy: green drum to the soffit, warped lip; lower canopy: louvres over a warped lip.
  drumPart(bow(6.1, 18.6, 17.3), 9.0, 11.2, greenMat);
  drumPart(bow(6.5, 19.1, 17.6), 8.55, 9.0, mats.sheetMat);
  soffitPart(bow(6.5, 19.1, 17.6), 8.54);
  const chamfer = (w, zf) => {
    const s = new T.Shape();
    s.moveTo(-w, -PZ0); s.lineTo(-w, -(zf - 0.9)); s.lineTo(-w + 1.3, -zf); s.lineTo(w - 1.3, -zf); s.lineTo(w, -(zf - 0.9)); s.lineTo(w, -PZ0); s.closePath();
    return s;
  };
  drumPart(chamfer(4.7, 18.7), 7.45, 8.55, bladeMat);
  drumPart(chamfer(5.0, 19.0), 6.8, 7.45, mats.sheetMat);
  soffitPart(chamfer(5.0, 19.0), 6.79);
  // Doorway: a dark bronze frame, tinted glass above and beside the opening, three pairs of doors.
  const doorGlass = new T.MeshStandardMaterial({ color: 0x0b0d0d, roughness: 0.05, metalness: 0.2, transparent: true, opacity: 0.5, depthWrite: false, side: T.DoubleSide });
  hk.shader(doorGlass, "tc-door-glass-v1", `
    vec3 wn=tcAxis(inverseTransformDirection(normal,viewMatrix)),ray=tcRay();
    vec3 m=tcStreet(hkPos,reflect(ray,wn));
    outgoingLight=vec3(.01)+m*(.16+.5*pow(1.-abs(dot(wn,ray)),3.))*hkStrength;
  `, streetUniforms(), STREET);
  mesh(podium, new T.PlaneGeometry(7.9, 6.8), doorGlass, 0, 3.4, PZ0 + 0.05);
  const frameRows = [[0, 2.72, 7.9, 0.12], [0, 4.45, 7.9, 0.5]];
  inst(new T.BoxGeometry(1, 1, 0.14), polishedDark, [...frameRows.map(([x, y, w, h]) => [x, y, PZ0 + 0.06, 0, w, h, 1]),
    ...[-1.95, -0.65, 0.65, 1.95].map(x => [x, 1.36, PZ0 + 0.06, 0, 0.07, 2.72, 1])], podium);
  inst(new T.CylinderGeometry(0.022, 0.022, 1.3, 8), mats.steelMat,
    [-1.45, -1.15, -0.15, 0.15, 1.15, 1.45].map(x => [x, 1.25, PZ0 + 0.16]), podium);

  // =========================================================================
  // 3. PLAZA POOL: a bow of dark granite with a thick round overflow lip, a gutter and a pale seat round
  //    it, and a bay bitten out where the paving swells in (2014-09, 2015-06); a dark green speckled
  //    floor seen through clear water, a drum plinth for the buffalo and three hedge islands.
  // =========================================================================
  // The crest of the lip, walked from the drum round the west and south to the back wall. Each point:
  // x, z, unit normal away from the water, that normal mitred at the corners, and the gutter's extra width.
  const POOL = (() => {
    const pts = [], add = (x, z, nx, nz, g = 0) => pts.push({ x, z, nx, nz, mx: nx, mz: nz, g });
    const arc = (cx, cz, r, a0, a1, n, out, g = () => 0) => {
      for (let i = 0; i <= n; i++) { const a = (a0 + (a1 - a0) * i / n) * Math.PI / 180, c = Math.cos(a), s = Math.sin(a); add(cx + r * c, cz + r * s, out * c, out * s, g(i / n)); }
    };
    add(17.1, 37.8, 0.745, -0.667); add(15.4, 35.9, 0.745, -0.667);
    arc(16.65, 41.54, 5.78, 257.5, 162.2, 26, 1);
    arc(9.46, 46.48, 3.6, -62, 30, 18, -1, t => 0.42 * Math.sin(Math.PI * t));
    arc(14.4, 49.33, 2.1, 210, 90, 14, 1);
    add(20.8, 51.43, 0, 1);
    for (let i = 1; i < pts.length; i++) {
      const a = pts[i - 1], b = pts[i];
      if (Math.hypot(a.x - b.x, a.z - b.z) > 0.03) continue;
      const mx = a.nx + b.nx, mz = a.nz + b.nz, k = 2 / (mx * mx + mz * mz);
      a.mx = b.mx = mx * k; a.mz = b.mz = mz * k;
    }
    return pts;
  })();
  // Sweeps a profile of [offset out from the crest, height, 1 if beyond the gutter] along the outline.
  // Smooth along the profile; texture coordinates in metres.
  function sweep(profile, mat, path = POOL, along = 1) {
    const P = [], N = [], U = [], I = [], m = profile.length;
    const slope = profile.map((_, j) => {
      const a = profile[Math.max(0, j - 1)], b = profile[Math.min(m - 1, j + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
      return [-(b[1] - a[1]) / l, (b[0] - a[0]) / l];
    });
    let u = 0;
    path.forEach((q, i) => {
      if (i) u += Math.hypot(q.x - path[i - 1].x, q.z - path[i - 1].z);
      let v = 0;
      profile.forEach(([o, y, far], j) => {
        if (j) v += Math.hypot(o - profile[j - 1][0], y - profile[j - 1][1]);
        const d = o + (far ? q.g : 0);
        P.push(q.x + q.mx * d, y, q.z + q.mz * d);
        N.push(q.nx * slope[j][0], slope[j][1], q.nz * slope[j][0]);
        U.push(u * along, v);
        if (i && j) { const a = (i - 1) * m + j - 1, b = i * m + j - 1; I.push(a, a + 1, b, b, a + 1, b + 1); }
      });
    });
    const g = new T.BufferGeometry();
    g.setAttribute("position", new T.Float32BufferAttribute(P, 3));
    g.setAttribute("normal", new T.Float32BufferAttribute(N, 3));
    g.setAttribute("uv", new T.Float32BufferAttribute(U, 2));
    g.setIndex(I);
    const o = new T.Mesh(g, mat);
    o.castShadow = o.receiveShadow = true;
    ground.add(o);
    return o;
  }
  const speckle = hk.canvas(256, 256, (c, w, h) => {
    const r = hk.rng(5151);
    c.fillStyle = "#243a32"; c.fillRect(0, 0, w, h);
    for (let i = 0; i < 5000; i++) {
      const k = r();
      c.fillStyle = k < 0.4 ? "#0e1a15" : k < 0.75 ? "#3f5a4c" : k < 0.93 ? "#6f8577" : "#b9c4bc";
      c.fillRect(r() * w, r() * h, 1 + r() * 2, 1 + r() * 2);
    }
  });
  speckle.wrapS = speckle.wrapT = T.RepeatWrapping;
  // The lip, like the pool floor, is dark green speckled granite polished wet (2014-09).
  // Its light comes from the shader: with the viewer's sun a single flat bevel facet flashed white.
  const rimMat = new T.MeshStandardMaterial({ map: repeatTex(speckle, 1 / 0.8, 1 / 0.8), color: 0xc9c3a8, roughness: 0.9 });
  hk.shader(rimMat, "tc-pool-rim-v1", `
    vec3 wn=tcAxis(inverseTransformDirection(normal,viewMatrix)),ray=tcRay();
    vec3 mir=tcStreet(hkPos,reflect(ray,normalize(wn+.06*(vec3(tcValue(hkPos.xz*3.),0.,tcValue(hkPos.zx*3.))-.5))));
    outgoingLight=diffuseColor.rgb*(.55+.75*max(wn.y,0.))*(.5+.5*min(dot(outgoingLight,vec3(4.)),1.))*mix(.3,1.,hkStrength)
      +mir*(.05+.35*pow(1.-abs(dot(ray,wn)),3.))*hkStrength;
  `, streetUniforms(), STREET);
  // Coping and island discs: pale beige-grey granite; the drum below is mid-grey, speckled light and
  // dark and polished (2013-05, 2014-09).
  const ringMat = new T.MeshStandardMaterial({ color: 0x8d8c84, roughness: 0.5 });
  hk.masonry(ringMat, 1.2, 0.6, 1);
  const saltPepper = hk.canvas(1024, 512, (c, w, h) => {
    const r = hk.rng(6767);
    c.fillStyle = "#5c6159"; c.fillRect(0, 0, w, h);
    for (let i = 0; i < 60000; i++) {
      const k = r(), q = 0.9 + r() * 1.9;
      c.fillStyle = k < 0.5 ? "#383d37" : k < 0.8 ? "#757a71" : k < 0.95 ? "#9a9e94" : "#c4c7bc";
      c.beginPath(); c.ellipse(r() * w, r() * h, q, q * (0.5 + r() * 0.5), r() * 3, 0, Math.PI * 2); c.fill();
    }
    c.fillStyle = "#20231f"; c.fillRect(0, 0, 5, h);
  });
  saltPepper.wrapS = saltPepper.wrapT = T.RepeatWrapping;
  const drumTex = saltPepper.clone(); drumTex.needsUpdate = true; drumTex.repeat.set(11, 1);
  const drumMat = new T.MeshStandardMaterial({ map: drumTex, roughness: 0.6 });
  hk.shader(drumMat, "tc-drum-v1", `
    vec3 wn=tcAxis(inverseTransformDirection(normal,viewMatrix)),ray=tcRay();
    float f=pow(1.-abs(dot(ray,wn)),4.);
    outgoingLight=(diffuseColor.rgb*(.62+.5*min(dot(outgoingLight,vec3(1.)),1.))*(.72+.28*smoothstep(.3,1.3,hkPos.y))
      +tcStreet(hkPos,reflect(ray,wn))*(.05+.5*f))*mix(.3,1.,hkStrength);
  `, streetUniforms(), STREET);
  const LEVEL = 0.43;
  const lipProfile = [[-0.34, 0.33], [-0.24, 0.405], [-0.13, 0.452], [0, 0.47], [0.1, 0.452], [0.175, 0.405], [0.225, 0.33], [0.24, 0.24], [0.235, 0.1]];
  sweep(lipProfile, rimMat);
  // Joints in the lip, pointed in a pale tan mortar.
  const mortarMat = new T.MeshStandardMaterial({ color: 0xa08a5c, roughness: 0.9 });
  let walked = 0;
  POOL.forEach((q, i) => {
    if (!i) return;
    const a = POOL[i - 1], l = Math.hypot(q.x - a.x, q.z - a.z);
    if (Math.floor(walked / 1.9) !== Math.floor((walked + l) / 1.9)) {
      const at = (t, w) => ({ ...q, x: a.x + (q.x - a.x) * t + (q.x - a.x) / l * w, z: a.z + (q.z - a.z) * t + (q.z - a.z) / l * w, nx: q.nx, nz: q.nz, mx: q.nx, mz: q.nz });
      sweep(lipProfile.slice(1, 8).map(([o, y]) => [o * 1.012, y + 0.004]), mortarMat, [at(0.5, -0.008), at(0.5, 0.008)]);
    }
    walked += l;
  });
  const gutterMat = new T.MeshStandardMaterial({ color: 0x141a18, roughness: 0.12, metalness: 0.1, ...env(0.6) });
  sweep([[0.22, 0.2], [0.42, 0.2, 1]], gutterMat);
  const seatMat = new T.MeshStandardMaterial({ color: 0x9b9a92, roughness: 0.66 });
  hk.masonry(seatMat, 1.5, 1.5, 1);
  sweep([[0.41, 0.19, 1], [0.41, 0.46, 1]], drumMat, POOL, 1 / 22);
  sweep([[0.41, 0.46, 1], [1.08, 0.46, 1]], seatMat);
  sweep([[1.08, 0.46, 1], [1.08, 0.39, 1]], seatMat);
  sweep([[1.08, 0.39, 1], [1.03, 0.39, 1]], drumMat, POOL, 1 / 22);
  sweep([[1.03, 0.39, 1], [1.03, 0, 1]], drumMat, POOL, 1 / 22);
  // Drum plinth (dark polished granite), a step ring at the water line and a pale coping.
  const BX = 17.6, BZ = 41.2, SX = 2.25, SZ = 3.6, TOP = 1.32;
  const drum = new T.Mesh(new T.CylinderGeometry(1, 1, TOP - 0.3, 56), drumMat);
  drum.scale.set(SX, 1, SZ);
  drum.position.set(BX, 0.3 + (TOP - 0.3) / 2, BZ);
  drum.castShadow = drum.receiveShadow = true;
  const stepRing = new T.Mesh(new T.CylinderGeometry(1, 1, 0.42, 56), rimMat);
  stepRing.scale.set(SX + 0.4, 1, SZ + 0.4);
  stepRing.position.set(BX, 0.27, BZ);
  const coping = new T.Mesh(new T.CylinderGeometry(1, 1, 0.08, 56), ringMat);
  coping.scale.set(SX + 0.06, 1, SZ + 0.06);
  coping.position.set(BX, TOP - 0.02, BZ);
  ground.add(drum, stepRing, coping);

  // Low wall at the back of the pool, and the raised bed of pebbles between the drum and the screen.
  mesh(ground, new T.BoxGeometry(0.34, 0.84, 8.1), drumMat, 20.9, 0.42, 47.5);
  mesh(ground, new T.BoxGeometry(0.42, 0.07, 8.14), ringMat, 20.9, 0.87, 47.5);
  const bedBox = new T.BoxGeometry(2.4, TOP - 0.1, 5.8);
  bedBox.attributes.uv.array.forEach((v, i, all) => { all[i] = i % 2 ? v : v * 0.2; });
  mesh(ground, bedBox, drumMat, 19.95, (TOP - 0.1) / 2, 41.3).castShadow = true;

  const ISLES = [[13.3, 40.9], [14.7, 45.5], [17.4, 48.0]];
  const isle = i => `vec4(${ISLES[i][0].toFixed(2)},.62,${ISLES[i][1].toFixed(2)},.92)`;

  // Backdrop east of the pool: a flat-topped picture of nine vinyl strips hung between poles (2015-06
  // for the frame, 2022-08 and 2023-02 for the picture): blue deepening to the south, a white arch,
  // and dark strings drawn tangent to the arch that cross into a net outside it.
  const SCR = { x: 21.4, z0: 34, w: 17.1, y0: 1.15, h: 9.5, n: 9 };
  const scrTex = hk.canvas(2048, 1138, (c, w, h) => {
    const g = c.createLinearGradient(0, 0, w, 0);
    g.addColorStop(0, "#a9d3d3"); g.addColorStop(0.3, "#7fc0c9"); g.addColorStop(0.5, "#4aa3c0"); g.addColorStop(0.75, "#2b80b4"); g.addColorStop(1, "#1d5ea6");
    c.fillStyle = g; c.fillRect(0, 0, w, h);
    const v = c.createLinearGradient(0, 0, 0, h);
    v.addColorStop(0, "rgba(20,70,120,0.16)"); v.addColorStop(0.5, "rgba(255,255,255,0)"); v.addColorStop(1, "rgba(150,215,230,0.28)");
    c.fillStyle = v; c.fillRect(0, 0, w, h);
    const A = { x: w * 0.27, w: w * 0.335, h: h * 0.66 }, foot = h * 1.16;
    const arch = t => { const a = Math.PI * (1 - t); return [A.x + A.w * Math.sign(Math.cos(a)) * Math.pow(Math.abs(Math.cos(a)), 0.86), foot - (A.h + foot - h) * Math.pow(Math.sin(a), 0.92)]; };
    c.strokeStyle = "rgba(14,34,52,0.92)"; c.lineWidth = 3;
    for (let i = 1; i < 44; i++) {
      const t = i / 44, [x, y] = arch(t), [x1, y1] = arch(t + 0.002), l = Math.hypot(x1 - x, y1 - y), dx = (x1 - x) / l * w * 1.5, dy = (y1 - y) / l * w * 1.5;
      c.beginPath(); c.moveTo(x - dx, y - dy); c.lineTo(x + dx, y + dy); c.stroke();
    }
    const f = c.createLinearGradient(0, h - A.h, 0, h);
    f.addColorStop(0, "#f1f1ea"); f.addColorStop(0.6, "#e6eeee"); f.addColorStop(1, "#a5d6e2");
    c.fillStyle = f; c.beginPath(); for (let i = 0; i <= 90; i++) c.lineTo(...arch(i / 90)); c.closePath(); c.fill();
    // Eyelets and slack along the edges of the strips.
    for (let i = 0; i <= SCR.n; i++) for (const s of [-1, 1]) {
      const x = i * w / SCR.n, k = c.createLinearGradient(x, 0, x + s * 26, 0);
      k.addColorStop(0, "rgba(10,30,45,0.30)"); k.addColorStop(1, "rgba(10,30,45,0)");
      c.fillStyle = k; c.fillRect(Math.min(x, x + s * 26), 0, 26, h);
    }
  });
  scrTex.anisotropy = 8;
  {
    const P = [], U = [], I = [], N = [], step = SCR.w / SCR.n, wide = step * 0.915;
    for (let i = 0; i < SCR.n; i++) {
      const z = SCR.z0 + i * step + (step - wide) / 2, o = P.length / 3;
      for (const [a, b] of [[0, 0], [1, 0], [1, 1], [0, 1]]) {
        P.push(SCR.x, SCR.y0 + b * SCR.h, z + a * wide); N.push(-1, 0, 0); U.push((z + a * wide - SCR.z0) / SCR.w, b);
      }
      I.push(o, o + 1, o + 2, o, o + 2, o + 3);
    }
    const g = new T.BufferGeometry();
    g.setAttribute("position", new T.Float32BufferAttribute(P, 3)); g.setAttribute("normal", new T.Float32BufferAttribute(N, 3)); g.setAttribute("uv", new T.Float32BufferAttribute(U, 2));
    g.setIndex(I);
    const screen = new T.Mesh(g, new T.MeshStandardMaterial({ map: scrTex, roughness: 0.62, side: T.DoubleSide }));
    screen.castShadow = true;
    ground.add(screen);
    const poles = [], balls = [], mid = SCR.z0 + SCR.w / 2, top = SCR.y0 + SCR.h;
    for (let i = 0; i <= SCR.n; i++) { poles.push([SCR.x + 0.1, (top + 0.95) / 2, SCR.z0 + i * step, 0, 0.055, top + 0.95, 0.055]); balls.push([SCR.x + 0.1, top + 1.02, SCR.z0 + i * step, 0, 0.11, 0.11, 0.11]); }
    for (const y of [SCR.y0 - 0.12, top + 0.1]) poles.push([SCR.x + 0.02, y, mid, 0, 0.05, SCR.w, 0.05, Math.PI / 2]);
    const poleMat = new T.MeshStandardMaterial({ color: 0x5f5b55, roughness: 0.6, metalness: 0.3 });
    inst(new T.CylinderGeometry(1, 1, 1, 8), poleMat, poles, ground, true);
    inst(new T.SphereGeometry(1, 6, 4), poleMat, balls, ground);
  }

  // What the water mirrors of the plinth: a side elevation of the drum and the buffalo, drawn from the
  // mesh itself as seen from the plaza. 9 m along the pool by 4.5 m high.
  const MIR = { z0: BZ - 4.5, w: 9, h: 4.5 };
  let bullGeo = null;
  const bullYaw = -Math.PI * 0.06, bullScale = 1.5;
  if (typeof window.theCenterBronzeBulls === "function") {
    // Cast bronze (2013-05, 2014-09): deep brown close to black, one even patina, with a dull shine only
    // where edges have been rubbed. The rubbing follows the relief: convex edges are found on the mesh
    // below and carried in the vertex colour.
    const bronzeMat = new T.MeshStandardMaterial({ color: 0xffffff, roughness: 0.45, metalness: 0.7, vertexColors: true });
    // What the sculptor left in the wax, too fine for the mesh (2013-05): the hide bunched into lumps over
    // shoulder and haunch, long folds down the neck, creases where the legs join, hair combed in strokes,
    // pits of the casting. Painted as a height field over one flank, 2.6 m long by 1.7 m high in
    // the animal's own frame, then turned into slopes (red, green) with the height kept in blue.
    const hide = hk.canvas(2048, 1024, (c, w, h) => {
      const r = hk.rng(6310), X = z => (z + 1.4) / 2.6 * w, Y = y => h - y / 1.7 * h, tau = Math.PI * 2;
      c.fillStyle = "rgb(128,128,128)"; c.fillRect(0, 0, w, h);
      c.lineCap = c.lineJoin = "round";
      const lump = (x, y, a, b, turn, v, k) => {
        c.save(); c.translate(x, y); c.rotate(turn); c.scale(a, b);
        const g = c.createRadialGradient(0, 0, 0, 0, 0, 1);
        g.addColorStop(0, `rgba(${v},${v},${v},${k})`); g.addColorStop(0.55, `rgba(${v},${v},${v},${k * 0.7})`); g.addColorStop(1, `rgba(${v},${v},${v},0)`);
        c.fillStyle = g; c.fillRect(-1, -1, 2, 2); c.restore();
      };
      // A valley with a rolled lip on one side, built up from ever narrower strokes.
      const crease = (pts, width, k) => {
        const run = (dx, v, a, q) => {
          c.strokeStyle = `rgba(${v},${v},${v},${a})`; c.lineWidth = q; c.beginPath();
          pts.forEach(([x, y], i) => {
            if (!i) return c.moveTo(x + dx, y);
            const [u, t] = pts[i - 1]; c.quadraticCurveTo(u + dx, t, (u + x) / 2 + dx, (t + y) / 2);
          });
          c.stroke();
        };
        for (let i = 5; i > 0; i--) { run(width * 0.75, 235, k * 0.13, width * i / 5 * 1.3); run(0, 10, k * 0.2, width * i / 5); }
      };
      const chunks = (z, y, sz, sy, n, big) => {
        for (let i = 0; i < n; i++) {
          const a = r() * tau, d = Math.sqrt(r()), x = X(z + Math.cos(a) * d * sz), v = Y(y + Math.sin(a) * d * sy), q = big * (0.55 + r() * 0.7);
          lump(x, v + q * 0.35, q * 1.15, q * 0.8, r() * 3, 20, 0.34); lump(x, v, q, q * 0.72, r() * 3, 236, 0.5);
        }
        for (let i = 0; i < n * 0.4; i++) {
          const a = r() * tau, d = Math.sqrt(r()); let x = X(z + Math.cos(a) * d * sz), v = Y(y + Math.sin(a) * d * sy), t = 1.2 + r() * 1.4; const pts = [[x, v]];
          const bend = (r() - 0.5) * 1.1;
          for (let j = 0; j < 5; j++) { t += bend + (r() - 0.5) * 0.5; x += Math.cos(t) * big * 0.36; v += Math.sin(t) * big * 0.36; pts.push([x, v]); }
          crease(pts, 20 + r() * 16, 0.34);
        }
      };
      for (let i = 0; i < 90; i++) lump(r() * w, r() * h, 40 + r() * 90, 30 + r() * 60, r() * 3, r() < 0.5 ? 60 : 196, 0.2);
      for (let i = 0; i < 7; i++) crease([0, 1, 2, 3, 4].map(j => [X(-0.42 + i * 0.085 + 0.02 * Math.sin(j)) - j * 7, Y(1.2 - j * 0.12)]), 44, 0.12);
      chunks(0.26, 1.0, 0.24, 0.26, 40, 66); chunks(-0.66, 0.98, 0.24, 0.32, 44, 66); chunks(0.3, 0.55, 0.12, 0.2, 14, 44); chunks(-0.7, 0.5, 0.18, 0.18, 14, 44);
      for (let i = 0; i < 13; i++) {
        const z = 0.44 + i * 0.042, o = r() * 0.03;
        crease([[z, 1.46], [z + 0.045 + o, 1.28], [z + 0.03, 1.08], [z + 0.055 - o, 0.88], [z - 0.02, 0.66 + r() * 0.1]].map(([a, b]) => [X(a), Y(b)]), 20 + r() * 14, 0.3 + r() * 0.16);
      }
      for (const [z, y, s] of [[0.30, 0.66, 1], [-0.42, 0.70, -1]]) for (let i = 0; i < 3; i++) {
        const q = 0.12 + i * 0.05 + r() * 0.02;
        crease([0, 1, 2, 3, 4].map(j => { const a = -0.5 + j * 0.55; return [X(z + s * Math.cos(a) * q), Y(y + Math.sin(a) * q * (0.8 + r() * 0.35))]; }), 22, 0.4 - i * 0.1);
      }
      // Hair: down and back over the barrel, combed steeply on neck and brisket.
      for (let i = 0; i < 15000; i++) {
        const x = r() * w, y = r() * h, z = x / w * 2.6 - 1.4, neck = Math.min(1, Math.max(0, (z - 0.3) * 4)), l = 12 + r() * 26;
        const a = Math.PI * 0.5 + 0.75 - 0.75 * neck + 0.5 * Math.sin(x * 0.011 + Math.sin(y * 0.013) * 1.7) + (r() - 0.5) * 0.35, v = r() < 0.5 ? 40 : 214;
        c.strokeStyle = `rgba(${v},${v},${v},${0.05 + r() * 0.09 + neck * 0.07})`; c.lineWidth = 1.5 + r() * 2.2;
        c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + Math.cos(a) * l * 0.5 + 2, y + Math.sin(a) * l * 0.5, x + Math.cos(a + 0.2) * l, y + Math.sin(a + 0.2) * l); c.stroke();
      }
      for (let i = 0; i < 420; i++) lump(r() * w, r() * h, 3 + r() * 5, 3 + r() * 4, 0, r() < 0.7 ? 30 : 225, 0.3);
      const src = c.getImageData(0, 0, w, h), a = src.data, out = c.createImageData(w, h), d = out.data;
      const at = (x, y) => a[(Math.min(h - 1, Math.max(0, y)) * w + ((x + w) % w)) * 4];
      for (let y = 0, k = 0; y < h; y++) for (let x = 0; x < w; x++, k += 4) {
        // Two reaches: a near one for hair and pits, a far one that reads the broad lumps without steps.
        d[k] = 128 + (at(x + 1, y) - at(x - 1, y)) * 1.5 + (at(x + 7, y) - at(x - 7, y)) * 1.5;
        d[k + 1] = 128 - (at(x, y + 1) - at(x, y - 1)) * 1.5 - (at(x, y + 7) - at(x, y - 7)) * 1.5;
        d[k + 2] = a[k]; d[k + 3] = 255;
      }
      c.putImageData(out, 0, 0);
    });
    hide.wrapS = hide.wrapT = T.RepeatWrapping;
    hide.colorSpace = T.NoColorSpace;
    hide.anisotropy = 8;
    const yc = Math.cos(bullYaw).toFixed(5), ys = Math.sin(bullYaw).toFixed(5);
    hk.shader(bronzeMat, "tc-bronze-v7", `
      vec3 bn=tcAxis(inverseTransformDirection(normal,viewMatrix)),ray=tcRay();
      // Into the animal's frame: vColor.g tells the rear one from the front one.
      mat3 toLocal=mat3(${yc},0.,${ys},0.,1.,0.,-(${ys}),0.,${yc});
      vec3 lp=toLocal*(hkPos-vec3(${BX.toFixed(2)},${TOP.toFixed(2)},${BZ.toFixed(2)}))/${bullScale.toFixed(2)},ln=toLocal*bn;
      lp.z+=vColor.g>.5?.92:-1.;
      vec3 bw=pow(abs(ln),vec3(3.));bw/=bw.x+bw.y+bw.z;
      vec3 hs=texture2D(tcHide,vec2((lp.z+1.4)/2.6,lp.y/1.7)).rgb;
      vec3 ht=texture2D(tcHide,vec2((lp.z+1.4)/2.6,(lp.x+1.)/1.7)).rgb;
      vec3 hf=texture2D(tcHide,vec2((lp.x+2.05)/2.6,lp.y/1.7)).rgb;
      float cav=(dot(vec3(hs.b,ht.b,hf.b),bw)-.5)*vColor.b;
      vec3 slope=vec3(0.,hs.g-.5,hs.r-.5)*bw.x+vec3(ht.g-.5,0.,ht.r-.5)*bw.y*.7+vec3(hf.r-.5,hf.g-.5,0.)*bw.z*.8;
      ln=normalize(ln-slope*1.3*vColor.b);
      bn=normalize(ln*toLocal);
      vec2 pa=mat2(.8,.6,-.6,.8)*(hkPos.zy+hkPos.x*vec2(.7,.5)),pb=mat2(.5,-.87,.87,.5)*(hkPos.zy+hkPos.x*vec2(-.6,.8));
      vec3 d1=vec3(tcValue(pa*6.),tcValue(pb*6.4+4.),tcValue(pa*5.6+18.))-.5;
      vec3 d2=vec3(tcValue(pb*21.),tcValue(pa*23.+2.),tcValue(pb*22.+5.))-.5;
      vec3 dn=normalize(bn+d1*.14+d2*.10);
      float edge=smoothstep(.52,.86,vColor.r)*(1.-.85*smoothstep(.93,.985,vColor.r)),hollow=smoothstep(.48,.2,vColor.r);
      float rub=clamp(edge*.55+smoothstep(.55,1.,bn.y)*.18+(tcValue(pa*1.3+3.)-.5)*.16+cav*.75,0.,1.);
      vec3 base=mix(vec3(.034,.0225,.0155),vec3(.115,.066,.033),rub)*(1.-.45*hollow)*(1.+min(cav,0.)*1.3);
      vec3 key=normalize(vec3(-.55,.75,.35));
      float dif=pow(max(dot(dn,key)*.5+.5,0.),2.2);
      vec3 r1=reflect(ray,dn);
      vec3 mir=mix(vec3(.10,.09,.08),vec3(.72,.76,.80),smoothstep(-.05,.85,r1.y));
      float spec=pow(max(dot(r1,key),0.),22.)*.45;
      vec3 metal=mix(vec3(.21,.165,.13),vec3(.44,.31,.19),rub);
      float lit=min(dot(outgoingLight,vec3(1.)),.5);
      outgoingLight=(base*dif*2.1+(mir*.27+spec)*metal*(1.-.55*hollow))*(.72+.56*lit)*mix(.3,1.,hkStrength);
    `, { ...streetUniforms(), tcHide: { value: hide } }, STREET + "uniform sampler2D tcHide;");
    bullGeo = window.theCenterBronzeBulls(T);
    {
      // Mean bend of the surface along the edges at every vertex: above .5 convex, below hollow.
      const P = bullGeo.attributes.position, N = bullGeo.attributes.normal, I = bullGeo.index, n = P.count;
      const a = new T.Vector3(), b = new T.Vector3(), link = Array.from({ length: n }, () => new Set());
      for (let i = 0; i < I.count; i += 3) for (let k = 0; k < 3; k++) { const u = I.getX(i + k), v = I.getX(i + (k + 1) % 3); link[u].add(v); link[v].add(u); }
      let bend = Array.from({ length: n }, (_, i) => {
        let t = 0;
        for (const j of link[i]) { a.fromBufferAttribute(P, j).sub(b.fromBufferAttribute(P, i)); const l = a.length() || 1; t -= a.dot(b.fromBufferAttribute(N, i)) / (l * l); }
        return t / Math.max(1, link[i].size);
      });
      bend = bend.map((v, i) => { let t = v * 2, w = 2; for (const j of link[i]) { t += bend[j]; w++; } return t / w; });
      const col = new Float32Array(n * 3);
      // Which animal a loose piece belongs to (body, eyes, lids, nostrils): by the middle of the piece.
      const rear = new Int8Array(n).fill(-1), small = new Uint8Array(n);
      for (let i = 0; i < n; i++) if (rear[i] < 0) {
        const part = [i]; rear[i] = 0;
        for (let k = 0; k < part.length; k++) for (const j of link[part[k]]) if (rear[j] < 0) { rear[j] = 0; part.push(j); }
        if (part.reduce((t, j) => t + P.getZ(j), 0) / part.length < 0.5) for (const j of part) rear[j] = 1;
        if (part.length < 400) for (const j of part) small[j] = 1;
      }
      bend.forEach((v, i) => { 
        col[i * 3] = 0.5 + 0.5 * Math.tanh((v - 1.2) / 7); col[i * 3 + 1] = rear[i];
        // Blue: how much of the hide shows. Little on the face and horns, none on eyes, lids and nostrils.
        const x = P.getX(i), y = P.getY(i), z = P.getZ(i), d = rear[i] ? Math.hypot(x + 0.53, y - 1.34, z - 0.17) : Math.hypot(x + 0.39, y - 1.33, z - 1.41);
        const crown = rear[i] ? Math.hypot(x + 0.29, z + 0.18) : Math.hypot(x + 0.05, z - 1.66);
        col[i * 3 + 2] = small[i] ? 0 : Math.max(0.16, Math.min(1, (d - 0.3) / 0.2) * Math.min(1, Math.max(0, ((crown < 0.64 ? 1.38 : 1.56) - y) / 0.1)));
      });
      bullGeo.setAttribute("color", new T.BufferAttribute(col, 3));
    }
    const bulls = new T.Mesh(bullGeo, bronzeMat);
    bulls.position.set(BX, TOP, BZ);
    bulls.rotation.y = bullYaw;
    bulls.scale.setScalar(bullScale);
    bulls.castShadow = bulls.receiveShadow = true;
    ground.add(bulls);
  }
  const mirrorTex = hk.canvas(1024, 512, (c, w, h) => {
    c.clearRect(0, 0, w, h);
    const X = z => ((z - MIR.z0) / MIR.w) * w, Y = y => h - (y / MIR.h) * h;
    c.fillStyle = "#53574f"; c.fillRect(X(BZ - SZ), Y(TOP - 0.06), X(BZ + SZ) - X(BZ - SZ), h);
    c.fillStyle = "#8f918c"; c.fillRect(X(BZ - SZ - 0.06), Y(TOP + 0.02), X(BZ + SZ) - X(BZ - SZ) + 6, 9);
    c.fillStyle = "#1c1f1e"; for (let z = -2.4; z < 3; z += 1.6) c.fillRect(X(BZ + z), Y(TOP - 0.06), 2, h);
    if (!bullGeo) return;
    const P = bullGeo.attributes.position, N = bullGeo.attributes.normal, I = bullGeo.index;
    const cs = Math.cos(bullYaw) * bullScale, sn = Math.sin(bullYaw) * bullScale, tris = [];
    for (let i = 0; i < I.count; i += 3) {
      const a = I.getX(i), nx = N.getX(a);
      if (nx > 0.35) continue;
      tris.push([P.getX(a), i, 0.3 + 0.7 * Math.max(0, N.getY(a) * 0.75 - nx * 0.35)]);
    }
    tris.sort((p, q) => q[0] - p[0]);
    for (const [, i, k] of tris) {
      c.fillStyle = c.strokeStyle = `rgb(${88 * k | 0},${66 * k | 0},${50 * k | 0})`;
      c.beginPath();
      for (let j = 0; j < 3; j++) {
        const v = I.getX(i + j);
        const px = X(BZ - P.getX(v) * sn + P.getZ(v) * cs), py = Y(TOP + P.getY(v) * bullScale);
        if (j) c.lineTo(px, py); else c.moveTo(px, py);
      }
      c.closePath(); c.fill(); c.stroke();
    }
  });
  // The impostor's coordinates jump at its plane; mipmaps would draw that jump as a line.
  mirrorTex.generateMipmaps = false;
  mirrorTex.minFilter = T.LinearFilter;
  // Still water over the speckled floor. Every pixel follows its mirrored ray to the hedge islands,
  // the plinth and buffalo, the blue screen behind them, and then the street.
  const waterMat = new T.MeshStandardMaterial({ color: 0x24443c, roughness: 0.1 });
  hk.shader(waterMat, "tc-water-v3", `
    vec3 ray=tcRay();
    vec2 p=hkPos.xz;
    vec2 rip=vec2(tcValue(p*vec2(2.1,5.)+3.),tcValue(p*vec2(5.,2.3)+7.))-.5;
    rip+=.5*(vec2(tcValue(p*11.),tcValue(p*12.+5.))-.5);
    vec3 n=normalize(vec3(rip.x*.014,1.,rip.y*.014));
    vec3 r=reflect(ray,n);
    vec2 below=p+ray.xz/max(-ray.y,.2)*.25+rip*.03;
    float g=tcValue(below*46.),g2=tcValue(below*37.+3.);
    vec3 bed=mix(vec3(.006,.016,.013),vec3(.030,.066,.054),g)+vec3(.09,.12,.105)*smoothstep(.72,.9,g2)*g;
    bed*=.75+.5*tcValue(below*.9);
    vec3 c=tcStreet(hkPos,r);
    vec3 h;
    float t=(21.4-hkPos.x)/max(r.x,1e-3);
    if(r.x>0.){
      h=hkPos+r*t;
      vec2 sv=vec2((h.z-${SCR.z0.toFixed(2)})/${SCR.w.toFixed(2)},(h.y-${SCR.y0.toFixed(2)})/${SCR.h.toFixed(2)});
      vec3 sc=texture2D(tcScreen,clamp(sv,0.,1.)).rgb;
      sc=mix(sc,vec3(.12,.13,.13),step(.915,fract(sv.x*${SCR.n}.+.0425)));
      c=mix(c,sc*.8,step(0.,sv.x)*step(sv.x,1.)*step(0.,sv.y)*step(sv.y,1.));
      float tb=(17.0-hkPos.x)/max(r.x,1e-3);
      if(tb>0.){
        h=hkPos+r*tb;
        vec2 uv=vec2((h.z-${MIR.z0.toFixed(2)})/${MIR.w.toFixed(1)},h.y/${MIR.h.toFixed(1)});
        vec4 m=texture2D(tcMirror,clamp(uv,0.,1.));
        c=mix(c,m.rgb,m.a*step(0.,uv.x)*step(uv.x,1.)*step(uv.y,.99));
      }
    }
    for(int i=0;i<3;i++){
      vec4 k=i==0?${isle(0)}:i==1?${isle(1)}:${isle(2)};
      vec3 q=vec3(1./k.w,1./.72,1./k.w),o=(hkPos-k.xyz)*q,v=r*q;
      float A=dot(v,v),B=dot(o,v),D=B*B-A*(dot(o,o)-1.);
      if(D>0.&&-B>0.){vec3 s=hkPos+r*(-B-sqrt(D))/A;c=vec3(.045,.10,.025)*(.5+1.1*tcValue(s.zy*14.))*(.6+s.y);}
    }
    float f=.10+.80*pow(1.-clamp(-ray.y,0.,1.),3.);
    outgoingLight=mix(bed,c,f)*mix(.3,1.,hkStrength);
  `, { ...streetUniforms(), tcMirror: { value: mirrorTex }, tcScreen: { value: scrTex } }, STREET + "uniform sampler2D tcMirror,tcScreen;");
  const waterShape = new T.Shape();
  POOL.forEach((q, i) => waterShape[i ? "lineTo" : "moveTo"](q.x - q.mx * 0.12, -(q.z - q.mz * 0.12)));
  for (const [x, z] of [[20.8, 43.6], [19.0, 43.2]]) waterShape.lineTo(x, -z);
  waterShape.closePath();
  const waterGeo = new T.ShapeGeometry(waterShape);
  waterGeo.rotateX(-Math.PI / 2);
  const water = new T.Mesh(waterGeo, waterMat);
  water.position.y = LEVEL;
  ground.add(water);

  // Floodlights round the top of the drum (2013-05): a finned cast body tipped back on a stirrup, its
  // glass towards the sculpture.
  const boxes = list => {
    const P = [], N = [], U = [];
    for (const [w, h, d, x, y, z, tilt] of list) {
      const g = new T.BoxGeometry(w, h, d).toNonIndexed();
      g.translate(x, y, z); if (tilt) g.rotateX(tilt);
      P.push(...g.attributes.position.array); N.push(...g.attributes.normal.array); U.push(...g.attributes.uv.array);
    }
    const g = new T.BufferGeometry();
    for (const [name, list2, n] of [["position", P, 3], ["normal", N, 3], ["uv", U, 2]]) g.setAttribute(name, new T.Float32BufferAttribute(list2, n));
    return g;
  };
  const spotRows = [];
  for (let i = 0; i < 12; i++) {
    const a = ((i + 0.3) / 12) * Math.PI * 2, x = Math.cos(a) * SX * 0.86, z = Math.sin(a) * SZ * 0.9;
    spotRows.push([BX + x, TOP + 0.02, BZ + z, Math.atan2(-x, -z * 0.5) + 0.35 * Math.sin(i * 2.4), 0.9, 0.9, 0.9]);
  }
  const fins = hk.canvas(128, 64, (c, w, h) => {
    c.fillStyle = "#8f9291"; c.fillRect(0, 0, w, h);
    for (let x = 6; x < w - 4; x += 10) { c.fillStyle = "#2c2f2f"; c.fillRect(x, 6, 5, h - 12); c.fillStyle = "#c9cccb"; c.fillRect(x + 5, 6, 2, h - 12); }
  });
  const lampGlass = hk.canvas(64, 64, (c, w, h) => {
    const g = c.createRadialGradient(w / 2, h / 2, 4, w / 2, h / 2, w / 2);
    g.addColorStop(0, "#f3efdf"); g.addColorStop(0.45, "#b9b7a8"); g.addColorStop(1, "#6d716e");
    c.fillStyle = "#1d1f1f"; c.fillRect(0, 0, w, h); c.fillStyle = g; c.fillRect(7, 7, w - 14, h - 14);
  });
  inst(boxes([[0.32, 0.2, 0.07, 0, 0.19, 0.03, -0.5], [0.24, 0.14, 0.09, 0, 0.19, -0.05, -0.5]]), new T.MeshStandardMaterial({ map: fins, roughness: 0.5, metalness: 0.4 }), spotRows, ground, true);
  inst(boxes([[0.02, 0.22, 0.035, -0.175, 0.11, -0.05], [0.02, 0.22, 0.035, 0.175, 0.11, -0.05], [0.37, 0.018, 0.06, 0, 0.009, -0.05]]), brushedMat, spotRows, ground);
  const lampFace = new T.PlaneGeometry(0.31, 0.19);
  lampFace.translate(0, 0.19, 0.067); lampFace.rotateX(-0.5);
  inst(lampFace, new T.MeshStandardMaterial({ map: lampGlass, roughness: 0.15 }), spotRows, ground);

  // Planted islands (2014-09): a rounded, mossy lip holds the water back from a sunken moat; inside it a
  // pale granite disc carries a low clipped hedge round taller large-leaved shrubs.
  const lipGeo = new T.TorusGeometry(1, 0.1, 8, 40);
  lipGeo.rotateX(Math.PI / 2);
  const wellGeo = new T.CylinderGeometry(1, 1, 0.3, 40, 1, true), discGeo = new T.CylinderGeometry(1, 1, 0.07, 40), footGeo = new T.CylinderGeometry(1, 1, 0.3, 40, 1, true);
  const moatGeo = new T.CircleGeometry(1, 40);
  moatGeo.rotateX(-Math.PI / 2);
  const moatMat = new T.MeshStandardMaterial({ color: 0x11160f, roughness: 0.6 });
  const IR = 1.2;
  ISLES.forEach(([ix, iz], i) => {
    const part = (geo, mat, rad, y, sy = 1) => { const m = new T.Mesh(geo, mat); m.scale.set(rad, sy, rad); m.position.set(ix, y, iz); m.receiveShadow = true; ground.add(m); };
    part(wellGeo, rimMat, IR + 0.06, 0.32);
    part(lipGeo, rimMat, IR, 0.44);
    part(moatGeo, moatMat, IR, 0.41);
    part(footGeo, drumMat, IR * 0.76, 0.46);
    part(discGeo, ringMat, IR * 0.79, 0.63);
    part(discGeo, plants.soilMat, IR * 0.6, 0.67);
    const rr = (x, z) => Math.hypot(x - ix, z - iz) / IR;
    plants.clipped(ground, 1300 + i, { x0: ix - IR, x1: ix + IR, z0: iz - IR, z1: iz + IR, y0: 0.66, size: 0.16, step: 0.065,
      inside: (x, z) => rr(x, z) < 0.66 && rr(x, z) > 0.4, top: (x, z) => 0.23 - 0.5 * Math.pow(Math.max(0, rr(x, z) - 0.56) * 4, 2), column: (x, z) => x * 7 % 1 < 0.5 ? 1 : 2 });
    plants.shrub(ground, 1400 + i, ix, 0.7, iz, IR * 0.54, 0.52, { cards: 190, size: 0.32 });
  });

  // Plaza trees and the row of clipped balls in black pots are shared props, placed in the-center.js.

  // =========================================================================
  // 5. CHEUNG FAT GARDEN (2022-01 and 2022-08 from the hall, 2015 from the street): along the glass a
  //    strip of pebbles, then broad clipped lime beds that climb to the lawn, the largest with a flower
  //    of five red and pink petals; a mound with red patches and clipped domes on the plaza side; a
  //    stepping-stone lawn between them; a stone planter, bamboo and tall open trees at the screen.
  // =========================================================================
  const GXc = -28.5, GZc = 18.0, GR = 8.8, GY = 0.985, GLASS = 34.3;
  const lawnTex = hk.canvas(2048, 2048, (c, w, h) => {
    const r = hk.rng(5701), m = w / (GR * 2);
    c.fillStyle = "#435f2b"; c.fillRect(0, 0, w, h);
    for (let i = 0; i < 60000; i++) {
      const x = r() * w, y = r() * h, a = r() * 7, l = 5 + r() * 8;
      c.strokeStyle = r() < 0.5 ? `rgba(${84 + r() * 40},${116 + r() * 34},50,0.7)` : "rgba(36,62,22,0.6)"; c.lineWidth = 1.6;
      c.beginPath(); c.moveTo(x, y); c.lineTo(x + Math.cos(a) * l, y + Math.sin(a) * l); c.stroke();
    }
    // Square flags of dark slate laid cornerwise, grass between them.
    const p = 0.78 * m, q = 0.5 * m;
    c.save(); c.translate(w / 2, h / 2); c.rotate(0.62);
    for (let i = -22; i < 22; i++) for (let j = -22; j < 22; j++) {
      if ((i + j) % 2) continue;
      const k = 84 + r() * 24, x = i * p * 0.78 + r() * 5, y = j * p * 0.78 + r() * 5;
      c.fillStyle = "rgba(22,34,16,0.8)"; c.fillRect(x - 3, y - 3, q + 7, q + 7);
      c.fillStyle = `rgb(${k},${k + 3},${k + 1})`; c.fillRect(x, y, q, q);
      for (let n = 0; n < 40; n++) { c.fillStyle = r() < 0.5 ? "rgba(140,146,142,0.35)" : "rgba(50,54,52,0.35)"; c.fillRect(x + r() * (q - 6), y + r() * (q - 6), 2 + r() * 4, 2 + r() * 3); }
    }
    c.restore();
  });
  lawnTex.repeat.set(1 / (GR * 2), 1 / (GR * 2));
  lawnTex.offset.set(0.5 - GXc / (GR * 2), 0.5 + GZc / (GR * 2));
  lawnTex.wrapS = lawnTex.wrapT = T.RepeatWrapping;
  const flat = (shape, mat, y) => {
    const g = new T.ShapeGeometry(shape);
    g.rotateX(-Math.PI / 2);
    const m = new T.Mesh(g, mat);
    m.position.y = y; m.receiveShadow = true;
    ground.add(m);
  };
  flat(ctx.gardenPlan(GR), new T.MeshStandardMaterial({ map: lawnTex, roughness: 0.92 }), GY);
  // The strip north of the steps: river pebbles beside the glass, then dark earth up to the screen.
  const strip = (r0, a0, a1, close) => {
    const s = new T.Shape();
    for (let i = 0; i <= 48; i++) { const a = a0 + (a1 - a0) * i / 48; s[i ? "lineTo" : "moveTo"](r0 * Math.cos(a), -r0 * Math.sin(a)); }
    close(s); s.closePath();
    return s;
  };
  const A0 = 2.78, A1 = 3.5;
  const pebbles = hk.canvas(512, 512, (c, w, h) => {
    const r = hk.rng(5702);
    c.fillStyle = "#4b4a45"; c.fillRect(0, 0, w, h);
    for (let i = 0; i < 1500; i++) {
      const k = 128 + r() * 104, x = r() * w, y = r() * h, l = 9 + r() * 8, a = r() * 3, q = l * (0.6 + r() * 0.3);
      for (const [dx, dy] of [[0, 0], [-w, 0], [w, 0], [0, -h], [0, h]]) {
        c.fillStyle = "rgba(30,30,28,0.7)"; c.beginPath(); c.ellipse(x + dx + 2, y + dy + 3, l, q, a, 0, 7); c.fill();
        c.fillStyle = `rgb(${k},${k - 3},${k - 9})`; c.beginPath(); c.ellipse(x + dx, y + dy, l, q, a, 0, 7); c.fill();
      }
    }
  });
  const pebbleMat = new T.MeshStandardMaterial({ map: repeatTex(pebbles, 1 / 1.5, 1 / 1.5), roughness: 0.75 });
  const pebbleBed = new T.PlaneGeometry(2.2, 5.6);
  pebbleBed.rotateX(-Math.PI / 2);
  pebbleBed.attributes.uv.array.forEach((v, i, all) => { all[i] = v * (i % 2 ? 5.6 : 2.2); });
  mesh(ground, pebbleBed, pebbleMat, 19.95, TOP - 0.09, 41.3);
  flat(strip(33.7, A0, A1, s => { for (let i = 48; i >= 0; i--) { const a = A0 + (A1 - A0) * i / 48; s.lineTo(35.0 * Math.cos(a), -35.0 * Math.sin(a)); } }), pebbleMat, 0.05);
  flat(strip(33.7, 2.2, A0, s => { for (let i = 48; i >= 0; i--) { const a = 2.2 + (A0 - 2.2) * i / 48; s.lineTo(34.28 * Math.cos(a), -34.28 * Math.sin(a)); } }), pebbleMat, 0.05);
  // North of the great bed the pebbles open out and run round its tip.
  const cove = new T.Shape();
  for (let i = 0; i <= 20; i++) { const a = 3.11 + 0.39 * i / 20; cove[i ? "lineTo" : "moveTo"](34.9 * Math.cos(a), -34.9 * Math.sin(a)); }
  for (const [x, z] of [[-35.4, -12.0], [-36.7, -9.6], [-36.0, -7.4], [-36.1, -3.2], [-37.3, -1.9], [-37.2, 0.4]]) cove.lineTo(x, -z);
  cove.closePath();
  flat(cove, pebbleMat, 0.055);
  flat(strip(34.95, A0, A1, s => { s.lineTo(-39.2, 12.4); s.lineTo(-39.2, -12.4); }), plants.soilMat, 0.045);

  // Clipped planting. One height field for the ground under it: flat on the strip, climbing the steps to
  // the lawn, so the beds run on without a break from the pebbles up to the grass.
  const LIMES = (x, z) => Math.sin(x * 9.1 + z * 5.3) > 0 ? 1 : 2;
  const rise = (a, b, v) => { const t = Math.min(1, Math.max(0, (v - a) / (b - a))); return t * t * (3 - 2 * t); };
  const climb = (x, z) => 0.94 * (1 - rise(9.3, 12.2, Math.hypot(x - GXc, z - GZc)));
  const bank = (x, z, h) => Math.min(h, 0.3 + Math.max(0, Math.hypot(x, z) - 33.95) * 1.9);
  // The flower: five round petals, red and pink by turns, about a green eye.
  const EYE = [-36.08, 3.7], petals = [0, 1, 2, 3, 4].map(k => { const a = -0.5 + k * Math.PI * 0.4; return [EYE[0] + 0.88 * Math.cos(a), EYE[1] + 0.98 * Math.sin(a), k % 2 ? 0 : 3, a]; });
  const petal = (x, z) => petals.find(([a, b, , t]) => { const u = (x - a) * Math.cos(t) + (z - b) * Math.sin(t), v = (z - b) * Math.cos(t) - (x - a) * Math.sin(t); return (u / 0.56) ** 2 + (v / 0.51) ** 2 < 1; });
  const west = z => z < 1 ? 37.35 - 0.6 * Math.pow((1 - z) / 4.4, 2) : z < 8.4 ? 37.55 : 37.55 - 0.35 * (z - 8.4);
  plants.clipped(ground, 5710, { x0: -37.6, x1: -30.5, z0: -3.4, z1: 13.0, y0: 0.05, size: 0.27, step: 0.135,
    inside: (x, z) => { const d = Math.hypot(x, z); return d > (z > 6.4 ? 33.95 : 34.7 - 0.2 * rise(4, 6.4, z)) && x > -west(z) && z < 12.9 && (z > -1 || d < 35.0 + 1.85 * Math.sqrt(Math.max(0, (z + 3.4) / 2.4))); },
    top: (x, z) => bank(x, z, climb(x, z) + (petal(x, z) ? 0.46 : 0.33 + 0.03 * Math.sin(x * 1.7 + z))), column: (x, z) => { const k = petal(x, z); return k ? k[2] : LIMES(x, z); } });
  // Second bed, a wedge between glass and lawn; a narrow cut parts it from the first.
  plants.clipped(ground, 5711, { x0: -34, x1: -20.5, z0: 13.3, z1: 26, y0: 0.05, size: 0.27, step: 0.135,
    inside: (x, z) => { const d = Math.hypot(x, z); return d > 33.95 && d < 36.5 - 1.7 * rise(14, 24, z) && z > 13.3 + 0.25 * (d - 34) && Math.hypot(x - GXc, z - GZc) < GR + 0.5; },
    top: (x, z) => bank(x, z, 0.94 + 0.36), column: LIMES,
    foot: (x, z) => Math.hypot(x, z) > 34.4 && Math.hypot(x - GXc, z - GZc) < GR ? GY : 0.05 });
  // The mound at the plaza end: lime, two red patches on its far slope, clipped domes at its foot.
  const MX = -27.0, MZ = 23.7, onMound = (x, z) => ((x - MX) / 2.8) ** 2 + ((z - MZ) / 2.0) ** 2;
  const patch = (x, z) => Math.hypot((x + 28.0) / 0.95, (z - 24.5) / 0.6) < 1 || Math.hypot((x + 26.0) / 0.85, (z - 24.7) / 0.6) < 1;
  plants.clipped(ground, 5712, { x0: MX - 2.8, x1: MX + 2.8, z0: MZ - 2.0, z1: MZ + 2.0, y0: GY, size: 0.27, step: 0.135,
    inside: (x, z) => onMound(x, z) < 1 && Math.hypot(x - GXc, z - GZc) < GR - 0.25 && Math.hypot(x, z) > 35.0,
    top: (x, z) => 0.3 + 0.3 * (1 - onMound(x, z)) + (patch(x, z) ? 0.1 : 0), column: (x, z) => patch(x, z) ? 3 : LIMES(x, z) });
  [[-30.1, 22.6, 0.5, 0.6, 0], [-29.4, 21.8, 0.42, 0.5, 1], [-30.4, 23.5, 0.4, 0.46, 1], [-28.5, 21.3, 0.46, 0.55, 0], [-30.4, 21.7, 0.3, 0.34, 0]]
    .forEach(([x, z, w, h, purple], i) => plants.shrub(ground, 5730 + i, x, GY, z, w, h, { cards: 90, row: 1, columns: [0], size: 0.26, tint: purple ? [1.9, 0.72, 1.35] : [1, 1, 1] }));
  // Dark domed shrubs where lawn and bamboo meet.
  [[-34.9, 14.4, 0.9, 1.1], [-35.8, 16.8, 0.75, 0.95], [-35.9, 18.9, 0.6, 0.7], [-37.3, 8.6, 0.8, 0.95], [-37.6, 1.0, 0.6, 0.8], [-36.9, -8.4, 0.75, 0.9], [-36.6, -10.2, 0.7, 0.8]]
    .forEach(([x, z, w, h], i) => plants.shrub(ground, 5720 + i, x, z > 9 ? GY : 0.05, z, w, h, { cards: 120, row: 1, columns: [0], size: 0.36 }));

  // Low walls of split dark stone between planting and bamboo.
  const rubble = hk.canvas(512, 256, (c, w, h) => {
    const r = hk.rng(812);
    c.fillStyle = "#1e1f1d"; c.fillRect(0, 0, w, h);
    for (let y = 0, row = 0; y < h; y += 64, row++) for (let x = row % 2 ? -50 : 0; x < w;) {
      const bw = 80 + r() * 60, k = 66 + r() * 38;
      const g = c.createLinearGradient(0, y, 0, y + 60);
      g.addColorStop(0, `rgb(${k + 26},${k + 26},${k + 20})`); g.addColorStop(1, `rgb(${k - 14},${k - 13},${k - 16})`);
      c.fillStyle = g; c.fillRect(x + 3, y + 3, bw - 6, 58);
      for (let n = 0; n < 26; n++) { c.fillStyle = r() < 0.5 ? "rgba(150,150,140,0.22)" : "rgba(14,16,12,0.3)"; c.fillRect(x + 4 + r() * (bw - 30), y + 4 + r() * 50, 6 + r() * 20, 2 + r() * 5); }
      x += bw;
    }
  });
  const rubbleMat = new T.MeshStandardMaterial({ map: repeatTex(rubble, 1 / 1.6, 1 / 0.8), roughness: 0.95 });
  const wall = pts => {
    const s = new T.Shape();
    pts.forEach(([x, z], i) => s[i ? "lineTo" : "moveTo"](x, -z));
    for (const [x, z] of [...pts].reverse()) s.lineTo(x - 0.42, -z);
    s.closePath();
    const g = new T.ExtrudeGeometry(s, { depth: 0.5, bevelEnabled: false });
    g.rotateX(-Math.PI / 2);
    const m = new T.Mesh(g, rubbleMat);
    m.position.y = 0.04; m.castShadow = m.receiveShadow = true;
    ground.add(m);
  };
  wall([[-37.55, -11.4], [-37.7, -9.6], [-37.45, -7.2]]);
  // The planter round the foot of a tree: a rough ring of the same stone, grassy leaves over its edge.
  wall([[-37.0, -6.9], [-36.35, -6.2], [-36.2, -4.6], [-36.45, -3.4], [-37.1, -2.9]]);
  wall([[-37.7, -2.9], [-37.55, -1.2], [-37.75, 0.2]]);
  plants.shrub(ground, 5740, -37.35, 0.36, -5.0, 0.85, 0.5, { cards: 80, row: 2, columns: [0, 1, 2, 3], size: 0.62 });
  // Boulders on the lawn's edge.
  const rockGeo = new T.BoxGeometry(1, 0.55, 0.8, 5, 3, 4);
  {
    const p = rockGeo.attributes.position, h = (x, y, z) => { const v = Math.sin(x * 127.1 + y * 311.7 + z * 74.7) * 43758.5; return v - Math.floor(v) - 0.5; };
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i), y = p.getY(i), z = p.getZ(i), k = 1 - 0.16 * Math.pow(Math.abs(x) * 2 * Math.abs(z) * 2.5, 2) - 0.1 * Math.max(0, y);
      p.setXYZ(i, x * k + 0.07 * h(x, y, z), y + 0.06 * h(y, z, x), z * k + 0.07 * h(z, x, y));
    }
  }
  const rockMat = new T.MeshStandardMaterial({ color: 0x5b5d58, roughness: 0.95, flatShading: true });
  hk.weathered(rockMat, 1.0, 0.8);
  inst(rockGeo, rockMat,
    [[-35.9, GY + 0.15, 20.6, 0.4, 1.3, 1.1, 0.9], [-30.2, GY + 0.1, 24.7, 1.9, 1.0, 0.8, 0.9], [-28.2, GY + 0.1, 25.95, 2.9, 1.2, 0.9, 0.7]], ground, true);

  // Bamboo: a hedge of clumps against the screen and two big domes at the north end of the lawn.
  [[-38.4, -9.4, 3.6, 1.25], [-38.5, -7.0, 4.0, 1.35], [-38.4, -4.4, 3.5, 1.2], [-38.5, -1.6, 3.8, 1.3], [-38.6, 0.9, 3.4, 1.0], [-38.7, 3.6, 4.0, 1.0], [-38.6, 6.2, 3.8, 1.15]]
    .forEach(([x, z, h, w], i) => plants.bamboo(ground, 6100 + i, x, 0.04, z, h, w, 300, 14));
  [[-37.4, 11.0, 4.4, 1.6], [-36.9, 13.9, 4.2, 1.7], [-37.2, 16.6, 3.6, 1.4]].forEach(([x, z, h, w], i) => plants.bamboo(ground, 6120 + i, x, GY, z, h, w, 430, 20));
  // Tall open trees above the eaves. They leave the line through z = 0 clear.
  [[-37.3, 5.2, 11.2, 3.9], [-37.4, -5.6, 11.8, 4.2], [-37.0, -10.6, 10.4, 3.8], [-37.4, 9.6, 12.2, 4.6], [-25.7, 25.5, 5.2, 3.0]]
    .forEach(([x, z, h, w], i) => plants.tierTree(ground, 4400 + i, x, i > 3 ? GY : 0.04, z, h, w));

  // The garden's street boundary: a screen of pale green frosted glass (2022-08).
  const frost = hk.canvas(256, 128, (c, w, h) => {
    const g = c.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, "rgba(150,196,186,0.78)"); g.addColorStop(1, "rgba(116,170,162,0.88)");
    c.fillStyle = g; c.fillRect(0, 0, w, h);
    c.fillStyle = "rgba(90,110,100,0.6)";
    for (let x = 0; x < w; x += 64) c.fillRect(x, 0, 2, h);
  });
  frost.repeat.set(41 / 6, 1);
  const fence = new T.Mesh(new T.PlaneGeometry(41, 3.4), new T.MeshStandardMaterial({
    map: frost, transparent: true, depthWrite: false, roughness: 0.5, side: T.DoubleSide }));
  fence.position.set(-39.3, 1.7, 10.5);
  fence.rotation.y = Math.PI / 2;
  ground.add(fence);

  // =========================================================================
  // 6. GLASS HALL (2022-01 and 2022-08): cable trusses, spider fittings, glass roof beams, and the
  //    two ends towards Queen's Road, closed by glass walls with doors.
  // =========================================================================
  const rodRows = [], plateRows = [], pipeRows = [];
  const BAY0 = (122 * Math.PI) / 180, BAY = ((296 / 28) * Math.PI) / 180;
  // One truss behind the glass point (gx, gz) whose outward normal is (nx, nz). Two rods spread from the
  // ring girder to a cast plate, run side by side, meet at a lower plate and spread again to the floor.
  // A strut at each level carries a four-armed fitting on the glass. k squeezes the depth.
  const TRUSS = [[0.1, 0.42], [1.8, 0.035], [3.6, 0.2], [5.4, 0.2], [7.2, 0.035], [9.6, 0.36]];
  function truss(gx, gz, nx, nz, top, k = 1) {
    const at = (d, y) => [gx + nx * d, y, gz + nz * d], rod = (a, b, r) => stem(rodRows, ...a, ...b, r);
    const c = -0.55 * k, turn = -Math.atan2(nz, nx);
    const levels = TRUSS.map(([y, w], i) => [i === 5 ? top : y, w * k]);
    for (let i = 0; i < 5; i++) for (const s of [-1, 1]) {
      rod(at(c + s * levels[i][1], levels[i][0]), at(c + s * levels[i + 1][1], levels[i + 1][0]), 0.017);
    }
    for (let i = 1; i < 5; i++) {
      const [y, w] = levels[i];
      rod(at(c - w - 0.03, y), at(0.04, y), 0.02);
      for (const s of [-1, 1]) {
        const [x0, , z0] = at(0.03, y);
        rod([x0 + nz * 0.13, y - s * 0.13, z0 - nx * 0.13], [x0 - nz * 0.13, y + s * 0.13, z0 + nx * 0.13], 0.014);
      }
      if (w < 0.1 * k) plateRows.push([...at(c, y), turn, 1, 1, 1]);
    }
    plateRows.push([...at(c, top - 0.1), turn, 2.2, 0.7, 4]);
  }
  const beamRows = [], clampRows = [];
  for (let i = 0; i < 28; i++) for (const f of [0.2, 0.4, 0.6, 0.8]) {
    const th = BAY0 + (i + f) * BAY, cx = Math.cos(th), cz = Math.sin(th);
    truss(cx * 33.2, cz * 33.2, cx, cz, 9.6);
    // Glass beam under the roof panes, spliced at mid-length with a bolted plate.
    beamRows.push([cx * 30.9, 9.93, cz * 30.9, -th, 1, 1, 1, 0, -0.1676]);
    clampRows.push([cx * 30.2, 10.05, cz * 30.2, -th, 1, 1, 1, 0, -0.1676]);
  }
  // Inner roof from the ring chord to the tower's wall, with the main tubes carried through to it.
  const INNER = 27.6, FACE = 20.3;
  const roofIn = new T.Shape();
  roofIn.absarc(0, 0, INNER, (-122 * Math.PI) / 180, (-418 * Math.PI) / 180, true);
  for (const [x, z] of [[13.99, 22.4], [9.9, 22.4], [9.9, FACE]]) roofIn.lineTo(x, -z);
  for (const [x, z] of [[FACE, FACE], [FACE, -FACE], [-FACE, -FACE], [-FACE, FACE], [-9.9, FACE], [-9.9, 22.4], [-13.99, 22.4]]) roofIn.lineTo(x, -z);
  roofIn.closePath();
  const roofInGeo = new T.ShapeGeometry(roofIn, 56);
  roofInGeo.rotateX(-Math.PI / 2);
  mesh(podium, roofInGeo, mats.rotundaGlassMat, 0, 10.7, 0);
  for (let i = 0; i <= 28; i++) {
    const th = BAY0 + i * BAY, cx = Math.cos(th), cz = Math.sin(th), r = FACE / Math.max(Math.abs(cx), Math.abs(cz));
    if (r < INNER - 0.6 && i % 28) stem(pipeRows, cx * INNER, 10.65, cz * INNER, cx * r, 10.65, cz * r, 0.17);
  }

  // End walls. Photograph 2022-01 (50) shows a glass wall either side of the corner mega-column, two
  // pairs of doors in one and one pair in the other, with long looped stainless pulls and a steel head.
  const seamRows = [], leafRows = [], headRows = [], pullRows = [], sideRows = [];
  const HEAD = 2.62;
  function glassWall(ax, az, bx, bz, ha, hb, k, joints, doors) {
    const dx = bx - ax, dz = bz - az, len = Math.hypot(dx, dz), ux = dx / len, uz = dz / len;
    // Outward is towards the plaza: +z, or away from the hall on the returns.
    let nx = -uz, nz = ux;
    if (nx * -Math.sign(ax) * 0.5 + nz < 0) { nx = -nx; nz = -nz; }
    const at = (u, d = 0) => [ax + ux * u + nx * d, az + uz * u + nz * d], top = u => ha + ((hb - ha) * u) / len;
    const turn = Math.atan2(nx, nz);
    const g = new T.BufferGeometry();
    g.setAttribute("position", new T.Float32BufferAttribute([ax, 0.08, az, bx, 0.08, bz, bx, hb, bz, ax, ha, az], 3));
    g.setIndex([0, 1, 2, 0, 2, 3]);
    g.computeVertexNormals();
    mesh(podium, g, mats.rotundaGlassMat, 0, 0, 0);
    for (const u of joints) {
      const [x, z] = at(u), h = top(u);
      seamRows.push([x, h / 2, z, turn, 0.012, h, 0.02]);
      truss(x, z, nx, nz, h - 0.05, k);
    }
    for (const y of [5.4, 7.2]) { const [x, z] = at(len / 2); seamRows.push([x, y, z, turn, len, 0.012, 0.02]); }
    if (!doors.length) return;
    const [hx, hz] = at(len / 2);
    headRows.push([hx, HEAD + 0.09, hz, turn, len, 0.18, 0.3]);
    for (const [u, w] of doors) {
      seamRows.push([...(([x, z]) => [x, HEAD / 2, z])(at(u + w / 2)), turn, 0.014, HEAD, 0.016]);
      for (const s of [0, 1]) {
        const mid = at(u + w * (0.25 + 0.5 * s)), pull = at(u + w * (0.5 + (s ? 0.09 : -0.09)));
        for (const y of [0.15, HEAD - 0.05]) leafRows.push([mid[0], y, mid[1], turn, w / 2 - 0.03, 0.1, 0.05]);
        for (const flip of [0, Math.PI]) pullRows.push([pull[0], 1.2, pull[1], turn + flip, 1, 1, 1]);
      }
    }
    // A dark green glass fin stands at each end of the row of doors, inside.
    const last = doors[doors.length - 1];
    for (const u of [doors[0][0], last[0] + last[1]]) { const [x, z] = at(u, -0.2); sideRows.push([x, HEAD / 2 + 0.03, z, turn, 0.03, HEAD, 0.36]); }
  }
  for (const s of [-1, 1]) {
    // From the last round column to the corner mega-column, then across the braced bay to the next one.
    glassWall(s * 17.6, 28.17, s * 16.95, 27.72, 9.6, 9.6, 1, [], []);
    glassWall(s * 16.95, 27.72, s * 19.32, 21.4, 9.6, 10.45, 0.9, [0.85, 2.95, 3.85, 5.95], [[0.85, 2.1], [3.85, 2.1]]);
    glassWall(s * 19.1, 21.3, s * 9.75, 21.3, 10.6, 10.6, 0.28, [1.5, 3.1, 5.2, 7.2], [[3.1, 2.1]]);
    // Ring girder carried on to the mega-columns, and the eaves tube round the braced bay.
    stem(pipeRows, s * 17.38, 9.73, 27.82, s * 19.75, 10.3, 21.2, 0.2);
    stem(pipeRows, s * 19.3, 10.42, 21.05, s * 9.6, 10.42, 21.05, 0.13);
    stem(pipeRows, s * 14.63, 10.65, 23.41, s * 13.99, 10.68, 22.4, 0.19);
    stem(pipeRows, s * 14.05, 10.68, 22.4, s * 9.85, 10.68, 22.4, 0.15);
    stem(pipeRows, s * 9.85, 10.68, 22.55, s * 9.6, 10.68, 21.2, 0.15);
  }
  // The bays carry a column at their west end only: this is the last one, at the hall's east end.
  {
    const th = BAY0 + 28 * BAY, cx = Math.cos(th), cz = Math.sin(th);
    const tube = (r0, y0, r1, y1, r) => stem(pipeRows, cx * r0, y0, cz * r0, cx * r1, y1, cz * r1, r);
    tube(32.8, 0, 32.8, 0.45, 0.33); tube(32.8, 0.45, 32.8, 9.6, 0.27); tube(32.8, 9.4, 32.8, 9.8, 0.3);
    tube(27.6, 10.65, 32.8, 9.75, 0.18); tube(32.8, 9.75, 35.05, 9.45, 0.12);
    tube(27.6, 9.75, 30.2, 9.13, 0.065); tube(30.2, 9.13, 32.8, 9.75, 0.065); tube(27.6, 9.75, 27.6, 10.65, 0.065); tube(30.2, 10.18, 30.2, 9.13, 0.055);
  }
  const finMat = new T.MeshStandardMaterial({ color: 0x7fc4ba, roughness: 0.08, transparent: true, opacity: 0.42, depthWrite: false, ...env(0.5) });
  const greenFinMat = new T.MeshStandardMaterial({ color: 0x24523f, roughness: 0.08, transparent: true, opacity: 0.7, ...env(0.3) });
  const seamMat = new T.MeshStandardMaterial({ color: 0x3c6660, roughness: 0.3 });
  const box = new T.BoxGeometry(1, 1, 1);
  const loop = new T.CurvePath(), pts = [[-0.62, 0], [-0.62, 0.05], [-0.57, 0.1], [0.57, 0.1], [0.62, 0.05], [0.62, 0]].map(([y, z]) => new T.Vector3(0, y, z));
  for (let i = 0; i < 5; i++) loop.add(new T.LineCurve3(pts[i], pts[i + 1]));
  inst(new T.CylinderGeometry(1, 1, 1, 4, 1, true), mats.steelMat, rodRows, podium);
  inst(new T.BoxGeometry(0.13, 0.3, 0.03), mats.steelMat, plateRows, podium);
  inst(new T.CylinderGeometry(1, 1, 1, 14), mats.columnMat, pipeRows, podium, true);
  inst(new T.BoxGeometry(6.6, 0.3, 0.025), finMat, beamRows, podium);
  inst(new T.BoxGeometry(0.16, 0.3, 0.06), mats.steelMat, clampRows, podium);
  inst(box, seamMat, seamRows, podium);
  inst(box, mats.sheetMat, headRows, podium);
  inst(box, mats.steelMat, leafRows, podium);
  inst(box, greenFinMat, sideRows, podium);
  inst(new T.TubeGeometry(loop, 14, 0.02, 6), mats.steelMat, pullRows, podium);

  // =========================================================================
  // 7. COVERED WAY from the hall's west doors to Queen's Road (2022-01 48, 2022-08 56, 2023-02 68):
  //    a row of glass posts between paired tubes on the garden side, taller than the roof, with ties
  //    down to a slim glass roof that hangs out over the plaza and carries a fringe of glass drops.
  // =========================================================================
  const WAY0 = [-17.7, 30.2], WAY1 = [-13.2, 50.5], WIDE = 2.5, ROOF_IN = 3.0, ROOF_OUT = 3.3;
  const wayLen = Math.hypot(WAY1[0] - WAY0[0], WAY1[1] - WAY0[1]), wx = (WAY1[0] - WAY0[0]) / wayLen, wz = (WAY1[1] - WAY0[1]) / wayLen;
  // u runs towards the road, v out over the plaza.
  const way = (u, v, y) => [WAY0[0] + wx * u + wz * v, y, WAY0[1] + wz * u - wx * v], wayTurn = Math.atan2(-wz, wx);
  const wayRows = [], fineRows = [], finRows = [], POSTS = 7;
  const link = (rows, a, b, r) => stem(rows, ...a, ...b, r);
  const roofY = v => ROOF_IN + ((ROOF_OUT - ROOF_IN) * v) / WIDE;
  for (let i = 0; i < POSTS; i++) {
    const u = 0.5 + (i * (wayLen - 1)) / (POSTS - 1);
    for (const s of [-1, 1]) link(wayRows, way(u + s * 0.2, 0, 0), way(u + s * 0.2, 0, 4.7), 0.07);
    finRows.push([...way(u, 0, 2.45), wayTurn, 0.3, 4.9, 0.05]);
    link(wayRows, way(u, 0.05, 4.5), way(u, WIDE - 0.25, roofY(WIDE) + 0.08), 0.045);
    if (i < POSTS - 1) link(wayRows, way(u, 0.05, 4.5), way(u + 1.7, WIDE - 0.25, roofY(WIDE) + 0.08), 0.035);
    link(wayRows, way(u, -0.1, roofY(0) - 0.05), way(u, WIDE, roofY(WIDE) - 0.05), 0.07);
  }
  for (const [v, r] of [[0, 0.08], [WIDE * 0.5, 0.045], [WIDE, 0.08]]) link(wayRows, way(0, v, roofY(v)), way(wayLen, v, roofY(v)), r);
  for (let u = 0.9; u < wayLen; u += 0.9) link(fineRows, way(u, 0, roofY(0) + 0.05), way(u, WIDE, roofY(WIDE) + 0.05), 0.028);
  inst(new T.CylinderGeometry(1, 1, 1, 10), mats.steelMat, wayRows, ground, true);
  inst(new T.CylinderGeometry(1, 1, 1, 5, 1, true), mats.steelMat, fineRows, ground);
  inst(box, greenFinMat, finRows, ground);
  const quad = pts => {
    const g = new T.BufferGeometry();
    g.setAttribute("position", new T.Float32BufferAttribute(pts.flat(), 3));
    g.setAttribute("uv", new T.Float32BufferAttribute([0, 0, 1, 0, 1, 1, 0, 1], 2));
    g.setIndex([0, 1, 2, 0, 2, 3]);
    g.computeVertexNormals();
    return g;
  };
  mesh(ground, quad([way(-0.2, -0.15, roofY(0) + 0.09), way(wayLen + 0.2, -0.15, roofY(0) + 0.09), way(wayLen + 0.2, WIDE + 0.2, roofY(WIDE) + 0.11), way(-0.2, WIDE + 0.2, roofY(WIDE) + 0.11)]), mats.rotundaGlassMat, 0, 0, 0);
  const drops = hk.canvas(256, 128, (c, w, h) => {
    const r = hk.rng(6868);
    c.clearRect(0, 0, w, h);
    for (let x = 4; x < w; x += 10) {
      const len = h * (0.55 + 0.4 * r());
      c.fillStyle = "rgba(205,214,206,0.9)"; c.fillRect(x, 0, 1.6, len);
      for (let y = 8 + r() * 8; y < len; y += 13) { c.fillStyle = r() > 0.4 ? "#eef3ec" : "#a9a690"; c.beginPath(); c.ellipse(x + 0.8, y, 2.7, 4.6, 0, 0, 7); c.fill(); }
    }
  });
  const dropMat = new T.MeshStandardMaterial({ map: repeatTex(drops, wayLen / 1.1, 1), alphaTest: 0.35, side: T.DoubleSide, roughness: 0.25, metalness: 0.1 });
  for (const v of [WIDE - 0.06, WIDE + 0.06]) mesh(ground, quad([way(0, v, roofY(v) - 0.62), way(wayLen, v, roofY(v) - 0.62), way(wayLen, v, roofY(v) - 0.04), way(0, v, roofY(v) - 0.04)]), dropMat, 0, 0, 0);
};
