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

  // Leaves: clumps of small oval leaves on a transparent card. One card is about half a metre.
  function leafCard(seed, palette, leafLen = 11, count = 34) {
    return hk.canvas(128, 128, (c, w, h) => {
      const r = hk.rng(seed);
      c.clearRect(0, 0, w, h);
      for (let i = 0; i < count; i++) {
        const a = r() * Math.PI * 2, d = Math.sqrt(r()) * 46;
        const x = 64 + Math.cos(a) * d, y = 64 + Math.sin(a) * d;
        c.save(); c.translate(x, y); c.rotate(r() * Math.PI * 2);
        c.fillStyle = palette[Math.floor(r() * palette.length)];
        c.beginPath(); c.ellipse(0, 0, leafLen * (0.7 + r() * 0.5), leafLen * 0.42, 0, 0, Math.PI * 2); c.fill();
        c.strokeStyle = "rgba(20,40,16,0.35)"; c.lineWidth = 0.8;
        c.beginPath(); c.moveTo(-leafLen * 0.7, 0); c.lineTo(leafLen * 0.7, 0); c.stroke();
        c.restore();
      }
    });
  }
  const ficusCard = leafCard(77, ["#2f5a24", "#3b6c2b", "#4a7d33", "#2a4f20", "#5b8c3c"]);
  const bambooCard = leafCard(91, ["#58803a", "#6b9444", "#4b7230", "#7aa24f"], 15, 24);
  const leafMat = new T.MeshStandardMaterial({ map: ficusCard, alphaTest: 0.45, side: T.DoubleSide, roughness: 0.8 });
  const bambooLeafMat = new T.MeshStandardMaterial({ map: bambooCard, alphaTest: 0.45, side: T.DoubleSide, roughness: 0.8 });
  // Dense crown volume behind the cards: lighter on top, shadowed beneath, speckled with leaves.
  const crownTex = hk.canvas(256, 256, (c, w, h) => {
    const r = hk.rng(313);
    const g = c.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, "#5a8a3c"); g.addColorStop(0.5, "#3c6a2c"); g.addColorStop(1, "#1d3416");
    c.fillStyle = g; c.fillRect(0, 0, w, h);
    for (let i = 0; i < 2600; i++) {
      const y = r() * h, k = 1 - y / h;
      c.fillStyle = r() < 0.5 ? `rgba(${90 + 60 * k},${130 + 50 * k},${60 + 30 * k},0.55)` : "rgba(18,36,14,0.45)";
      c.beginPath(); c.ellipse(r() * w, y, 2.6, 1.3, r() * 3, 0, Math.PI * 2); c.fill();
    }
  });
  const crownMat = new T.MeshStandardMaterial({ map: crownTex, roughness: 0.9 });
  const barkMat = new T.MeshStandardMaterial({ color: 0x8e877b, roughness: 0.92 });
  hk.weathered(barkMat, 1.0, 0.6);

  // Leaf cards scattered over an ellipsoid crown, facing out with some tilt.
  const cardGeo = new T.PlaneGeometry(0.62, 0.62);
  function crownCards(rows, cx, cy, cz, rx, ry, rz, n, seed, scale = 1) {
    const r = hk.rng(seed);
    for (let i = 0; i < n; i++) {
      const u = r() * 2 - 1, a = r() * Math.PI * 2, s = Math.sqrt(1 - u * u);
      const nx = s * Math.cos(a), ny = u * 0.92 + 0.05, nz = s * Math.sin(a);
      const k = 0.96 + r() * 0.12;
      rows.push([cx + nx * rx * k, cy + ny * ry * k, cz + nz * rz * k, Math.atan2(nx, nz) + (r() - 0.5) * 0.9,
        scale * (0.8 + r() * 0.5), scale * (0.8 + r() * 0.5), 1, (r() - 0.5) * 1.2 - ny * 0.9, (r() - 0.5) * 0.8]);
    }
  }
  // Trunks from a base point to a top point, as rows for a unit cylinder.
  function stem(rows, x0, y0, z0, x1, y1, z1, r0) {
    _v.set(x1 - x0, y1 - y0, z1 - z0);
    const len = _v.length();
    _q.setFromUnitVectors(_up, _v.normalize());
    _d.quaternion.copy(_q);
    const e = new T.Euler().setFromQuaternion(_q, "XYZ");
    rows.push([(x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2, e.y, r0, len, r0, e.x, e.z]);
  }

  // =========================================================================
  // 1. LOBBY HALL BEHIND THE QUEEN'S ROAD DOORS (z = -5 .. 16.6)
  // =========================================================================
  const lobbyFloor = new T.Mesh(new T.BoxGeometry(41.6, 0.12, 41.6), lobbyFloorMat);
  lobbyFloor.position.y = 0.05;
  const rotFloor = new T.Mesh(
    new T.CylinderGeometry(32.9, 32.9, 0.1, 64, 1, false, (32 * Math.PI) / 180, (296 * Math.PI) / 180), rotundaFloorMat);
  rotFloor.position.y = 0.04;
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
    box(3.5, 0, 0.9, 2.2, "rgba(6,8,8,0.7)");                                             // exit door
    box(3.55, 2.42, 0.62, 0.22, "#eef4ee");
    c.fillStyle = "#1d6b3c"; c.font = "700 " + 0.15 * m + "px Arial"; c.fillText("EXIT 出口", 3.58 * m, Y(2.47));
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
  const azalea = leafCard(505, ["#e79aa9", "#f0b3bd", "#d97f92", "#4f7a3a", "#3f6a30"], 9, 46);
  const azaleaRows = [];
  goldPots.forEach(([x, z], i) => crownCards(azaleaRows, x, 0.68, z, 0.24, 0.2, 0.24, 16, 40 + i, 0.5));
  inst(cardGeo, new T.MeshStandardMaterial({ map: azalea, alphaTest: 0.45, side: T.DoubleSide, roughness: 0.8 }), azaleaRows, podium);

  // Concierge counter of white veined stone with backlit lettering, tropical planting on top and an
  // etched, back-lit glass screen behind (2022-01).
  const whiteStone = hk.canvas(512, 256, (c, w, h) => {
    const r = hk.rng(1207);
    c.fillStyle = "#e9e6e1"; c.fillRect(0, 0, w, h);
    for (let i = 0; i < 26; i++) {
      c.strokeStyle = `rgba(120,124,128,${0.15 + r() * 0.35})`;
      c.lineWidth = 0.6 + r() * 2.4;
      c.beginPath();
      let x = r() * w, y = r() * h;
      c.moveTo(x, y);
      for (let k = 0; k < 8; k++) { x += 20 + r() * 40; y += (r() - 0.5) * 40; c.lineTo(x, y); }
      c.stroke();
    }
  });
  const whiteStoneMat = new T.MeshBasicMaterial({ map: whiteStone, color: 0x9b9893 });
  const desk = new T.Group();
  desk.position.set(12.4, 0, 6.2);
  desk.rotation.y = -0.75;
  podium.add(desk);
  mesh(desk, new T.BoxGeometry(3.4, 1.12, 0.8), whiteStoneMat, 0, 0.6, 0);
  mesh(desk, new T.BoxGeometry(3.3, 0.1, 0.7), gateMat, 0, 0.09, 0);
  const concierge = hk.canvas(1024, 128, (c, w, h) => {
    c.clearRect(0, 0, w, h);
    c.font = "600 88px 'Helvetica Neue', Arial, sans-serif";
    c.textAlign = "center"; c.textBaseline = "middle";
    c.fillStyle = "#ffffff"; c.shadowColor = "#ffffff"; c.shadowBlur = 18;
    c.fillText("C O N C I E R G E", w / 2, h / 2);
  });
  mesh(desk, new T.PlaneGeometry(2.4, 0.3), new T.MeshBasicMaterial({ map: concierge, transparent: true, depthWrite: false, toneMapped: false }), 0, 0.6, 0.405);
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
  const plantRows = [];
  for (let i = 0; i < 7; i++) crownCards(plantRows, 11.5 + i * 0.32, 1.75 + (i % 3) * 0.3, 5.3 + i * 0.3, 0.45, 0.55, 0.45, 14, 900 + i, 1.0);
  inst(cardGeo, leafMat, plantRows, podium);

  // Two pairs of escalators at the garden side, rising west to the first floor: polished cladding,
  // clear balustrades, black handrails looping at the foot.
  const stepTex = hk.canvas(64, 64, (c, w, h) => {
    c.fillStyle = "#3c3f42"; c.fillRect(0, 0, w, h);
    for (let x = 0; x < w; x += 4) { c.fillStyle = "#5a5e62"; c.fillRect(x, 0, 2, h); }
    c.fillStyle = "#c9a52c"; c.fillRect(0, 0, 3, h); c.fillRect(w - 3, 0, 3, h); c.fillRect(0, h - 4, w, 4);
  });
  stepTex.wrapS = stepTex.wrapT = T.RepeatWrapping;
  const ESC_L = 9.8, ESC_A = Math.PI / 6, ESC_X = -2.6;
  stepTex.repeat.set(1, ESC_L / 0.4);
  const stepMat = new T.MeshStandardMaterial({ map: stepTex, roughness: 0.6, metalness: 0.3 });
  const newelGeo = new T.TorusGeometry(0.47, 0.035, 6, 18, Math.PI);
  newelGeo.rotateY(Math.PI / 2);
  for (const ez of [11.1, 9.4, 6.9, 5.2]) {
    // Built facing +z, then turned so the foot looks east (+x) and the flight climbs west.
    const base = new T.Group();
    base.position.set(ESC_X, 0.1, ez);
    base.rotation.y = Math.PI / 2;
    podium.add(base);
    const g = new T.Group();
    g.rotation.x = ESC_A;
    base.add(g);
    mesh(g, new T.BoxGeometry(1.5, 0.75, ESC_L), gateMat, 0, -0.38, -ESC_L / 2);
    mesh(g, new T.BoxGeometry(1.0, 0.02, ESC_L), stepMat, 0, 0.01, -ESC_L / 2);
    mesh(base, new T.BoxGeometry(1.5, 0.12, 1.2), gateMat, 0, -0.05, 0.6);
    for (const s of [-1, 1]) {
      mesh(g, new T.BoxGeometry(0.02, 0.92, ESC_L), clearGlass, s * 0.56, 0.5, -ESC_L / 2);
      mesh(g, new T.BoxGeometry(0.07, 0.07, ESC_L), rubberMat, s * 0.56, 0.98, -ESC_L / 2);
      mesh(base, new T.BoxGeometry(0.02, 0.9, 1.2), clearGlass, s * 0.56, 0.5, 0.6);
      mesh(base, new T.BoxGeometry(0.07, 0.07, 1.2), rubberMat, s * 0.56, 0.98, 0.6);
      mesh(base, newelGeo, rubberMat, s * 0.56, 0.51, 1.2);
    }
  }
  // Bamboo planted beyond the escalators, against the garden glass.
  const caneRows = [], bLeafRows = [];
  {
    const r = hk.rng(3131);
    for (let i = 0; i < 18; i++) {
      const x = -13.4 - r() * 1.6, z = 3.5 + r() * 9.5, hgt = 2.4 + r() * 1.0;
      caneRows.push([x, hgt / 2, z, 0, 1, hgt, 1, (r() - 0.5) * 0.1, (r() - 0.5) * 0.1]);
      crownCards(bLeafRows, x, hgt * 0.65, z, 0.45, hgt * 0.36, 0.45, 9, 5000 + i, 0.9);
    }
  }
  const caneMat = new T.MeshStandardMaterial({ color: 0x6f8f3e, roughness: 0.55 });
  inst(new T.CylinderGeometry(0.025, 0.035, 1, 6), caneMat, caneRows, podium);
  inst(cardGeo, bambooLeafMat, bLeafRows, podium);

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

  // Name on the lower lip of the canopy, in raised stainless letters over a dark backing line. The
  // exact position is inferred: the dated photographs confirm steel lettering, not its height.
  const letters = hk.canvas(2048, 192, (c, w, h) => {
    c.clearRect(0, 0, w, h);
    const g = c.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, "#ffffff"); g.addColorStop(0.5, "#d9dcdc"); g.addColorStop(1, "#ffffff");
    c.textBaseline = "middle";
    c.lineJoin = "round";
    const draw = (o, paint, stroke) => {
      c.fillStyle = c.strokeStyle = paint;
      c.font = "700 128px 'Noto Sans TC', 'PingFang HK', sans-serif";
      c.lineWidth = stroke;
      c.fillText("中 環 中 心", 330 + o, h / 2 + o);
      if (stroke) c.strokeText("中 環 中 心", 330 + o, h / 2 + o);
      c.font = "700 118px 'Helvetica Neue', Arial, sans-serif";
      c.fillText("THE CENTER", 1130 + o, h / 2 + 4 + o);
      if (stroke) c.strokeText("THE CENTER", 1130 + o, h / 2 + 4 + o);
      c.lineWidth = 11 + stroke;
      for (const rot of [0, Math.PI / 4]) { c.save(); c.translate(200 + o, h / 2 + o); c.rotate(rot); c.strokeRect(-46, -46, 92, 92); c.restore(); }
    };
    draw(5, "rgba(8,8,8,0.9)", 10);
    draw(0, g, 0);
  });
  mesh(podium, new T.PlaneGeometry(7.2, 0.675), new T.MeshBasicMaterial({ map: letters, transparent: true, depthWrite: false }), 0, 8.0, 18.72);

  // =========================================================================
  // 3. PLAZA POOL: a rounded overflow lip of grey granite, a dark green speckled floor seen through
  //    clear water, a drum plinth with floodlights for the buffalo, and two hedge islands (2014-09).
  // =========================================================================
  const PX = 15.8, PZ = 41.2, PW = 9.6, PD = 13.8;
  function roundRect(path, w, d, rad, cx, cz) {
    const x0 = cx - w / 2, x1 = cx + w / 2, z0 = cz - d / 2, z1 = cz + d / 2;
    path.moveTo(x0 + rad, -z0);
    path.lineTo(x1 - rad, -z0); path.quadraticCurveTo(x1, -z0, x1, -z0 - rad);
    path.lineTo(x1, -z1 + rad); path.quadraticCurveTo(x1, -z1, x1 - rad, -z1);
    path.lineTo(x0 + rad, -z1); path.quadraticCurveTo(x0, -z1, x0, -z1 + rad);
    path.lineTo(x0, -z0 - rad); path.quadraticCurveTo(x0, -z0, x0 + rad, -z0);
  }
  const rimShape = new T.Shape();
  roundRect(rimShape, PW, PD, 1.4, PX, PZ);
  const rimHole = new T.Path();
  roundRect(rimHole, PW - 0.9, PD - 0.9, 1.0, PX, PZ);
  rimShape.holes.push(rimHole);
  const rimGeo = new T.ExtrudeGeometry(rimShape, { depth: 0.28, bevelEnabled: true, bevelThickness: 0.12, bevelSize: 0.14, bevelSegments: 4, curveSegments: 10 });
  rimGeo.rotateX(-Math.PI / 2);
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
  const rimMat = new T.MeshStandardMaterial({ map: repeatTex(speckle, 1 / 1.2, 1 / 1.2), color: 0xbfc8c2, roughness: 0.9 });
  hk.shader(rimMat, "tc-pool-rim-v1", `
    vec3 wn=tcAxis(inverseTransformDirection(normal,viewMatrix)),ray=tcRay();
    vec3 mir=tcStreet(hkPos,reflect(ray,normalize(wn+.06*(vec3(tcValue(hkPos.xz*3.),0.,tcValue(hkPos.zx*3.))-.5))));
    outgoingLight=diffuseColor.rgb*(.55+.75*max(wn.y,0.))*(.5+.5*min(dot(outgoingLight,vec3(4.)),1.))*mix(.3,1.,hkStrength)
      +mir*(.05+.35*pow(1.-abs(dot(ray,wn)),3.))*hkStrength;
  `, streetUniforms(), STREET);
  const ringMat = new T.MeshStandardMaterial({ color: 0x8e9192, roughness: 0.45 });
  hk.masonry(ringMat, 1.2, 0.6, 1);
  const islandMat = new T.MeshStandardMaterial({ color: 0x5c625f, roughness: 0.45 });
  hk.masonry(islandMat, 1.2, 0.6, 1);
  const rim = new T.Mesh(rimGeo, rimMat);
  rim.position.y = 0.06;
  rim.castShadow = rim.receiveShadow = true;
  ground.add(rim);
  // Drum plinth (dark polished granite), a step ring at the water line and a pale coping.
  const BX = 17.6, BZ = 41.2, SX = 2.25, SZ = 3.6, TOP = 1.32;
  const drum = new T.Mesh(new T.CylinderGeometry(1, 1, TOP - 0.3, 56), mats.darkGraniteMat);
  drum.scale.set(SX, 1, SZ);
  drum.position.set(BX, 0.3 + (TOP - 0.3) / 2, BZ);
  drum.castShadow = drum.receiveShadow = true;
  const stepRing = new T.Mesh(new T.CylinderGeometry(1, 1, 0.42, 56), mats.darkGraniteMat);
  stepRing.scale.set(SX + 0.4, 1, SZ + 0.4);
  stepRing.position.set(BX, 0.27, BZ);
  const coping = new T.Mesh(new T.CylinderGeometry(1, 1, 0.08, 56), ringMat);
  coping.scale.set(SX + 0.06, 1, SZ + 0.06);
  coping.position.set(BX, TOP - 0.02, BZ);
  ground.add(drum, stepRing, coping);

  // What the water mirrors of the plinth: a side elevation of the drum and the buffalo, drawn from the
  // mesh itself as seen from the plaza. 9 m along the pool by 4.5 m high.
  const MIR = { z0: BZ - 4.5, w: 9, h: 4.5 };
  let bullGeo = null;
  const bullYaw = -Math.PI * 0.06, bullScale = 1.5;
  if (typeof window.theCenterBronzeBulls === "function") {
    // Cast bronze: near-black brown in the hollows, golden where hands and rain have rubbed it, with
    // hammer marks. The dents tilt the normal, so sky and street break up over them.
    const bronzeMat = new T.MeshStandardMaterial({ color: 0x5a4330, roughness: 0.45, metalness: 0.7 });
    hk.shader(bronzeMat, "tc-bronze-v3", `
      vec3 bn=tcAxis(inverseTransformDirection(normal,viewMatrix)),ray=tcRay();
      // Two skewed planes, so the dents never line up with the body's axes.
      vec2 pa=mat2(.8,.6,-.6,.8)*(hkPos.zy+hkPos.x*vec2(.7,.5)),pb=mat2(.5,-.87,.87,.5)*(hkPos.zy+hkPos.x*vec2(-.6,.8));
      vec3 d1=vec3(tcValue(pa*5.),tcValue(pb*5.4+4.),tcValue(pa*4.6+18.))-.5;
      vec3 d2=vec3(tcValue(pb*15.),tcValue(pa*17.+2.),tcValue(pb*16.+5.))-.5;
      vec3 dn=normalize(bn+d1*.55+d2*.42);
      float cav=smoothstep(-.4,.4,d1.x+d1.y+d2.z*.8);
      float rub=smoothstep(.2,.95,dn.y)*.35+smoothstep(.4,.85,tcValue(pa*1.7+3.))*.45;
      vec3 base=mix(vec3(.050,.032,.021),vec3(.17,.092,.040),rub*(.45+.55*cav));
      vec3 key=normalize(vec3(-.55,.75,.35));
      float dif=pow(max(dot(dn,key)*.5+.5,0.),2.2);
      // Broad sky-and-ground reflection: sharp building edges would scribble over the dents.
      vec3 r1=reflect(ray,dn);
      vec3 mir=mix(vec3(.13,.115,.10),vec3(.72,.78,.84),smoothstep(-.15,.75,r1.y));
      float spec=pow(max(dot(r1,key),0.),14.)*.9;
      vec3 metal=mix(vec3(.26,.19,.14),vec3(.48,.32,.17),rub);
      float lit=min(dot(outgoingLight,vec3(1.)),.5);
      outgoingLight=(base*dif*2.1+(mir*.30+spec)*metal*(.35+.65*cav))*(.72+.56*lit)*mix(.3,1.,hkStrength);
    `, streetUniforms(), STREET);
    bullGeo = window.theCenterBronzeBulls(T);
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
    c.fillStyle = "#2e3231"; c.fillRect(X(BZ - SZ), Y(TOP - 0.06), X(BZ + SZ) - X(BZ - SZ), h);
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
      c.fillStyle = c.strokeStyle = `rgb(${120 * k | 0},${84 * k | 0},${56 * k | 0})`;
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
  hk.shader(waterMat, "tc-water-v1", `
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
      float u=(h.z-41.2)/8.2,top=7.6+2.9*(1.-u*u);
      if(abs(u)<1.&&h.y<top){
        c=mix(vec3(.36,.46,.55),vec3(.045,.17,.46),smoothstep(.1,.6,h.y/11.));
        vec2 l=vec2(h.z+h.y*.55,h.z-h.y*.55)/1.47;
        vec2 d=abs(fract(l)-.5);
        c=mix(c,vec3(.75,.82,.88),.6*max(step(d.x,.035),step(d.y,.035)));
      }
      float tb=(17.0-hkPos.x)/max(r.x,1e-3);
      if(tb>0.){
        h=hkPos+r*tb;
        vec2 uv=vec2((h.z-${MIR.z0.toFixed(2)})/${MIR.w.toFixed(1)},h.y/${MIR.h.toFixed(1)});
        vec4 m=texture2D(tcMirror,clamp(uv,0.,1.));
        c=mix(c,m.rgb,m.a*step(0.,uv.x)*step(uv.x,1.)*step(uv.y,.99));
      }
    }
    for(int i=0;i<2;i++){
      vec4 k=i==0?vec4(13.4,.5,38.,1.17):vec4(13.2,.5,44.6,1.08);
      vec3 q=vec3(1./k.w,1./.75,1./k.w),o=(hkPos-k.xyz)*q,v=r*q;
      float A=dot(v,v),B=dot(o,v),D=B*B-A*(dot(o,o)-1.);
      if(D>0.&&-B>0.){vec3 s=hkPos+r*(-B-sqrt(D))/A;c=vec3(.045,.10,.025)*(.5+1.1*tcValue(s.zy*14.))*(.6+s.y);}
    }
    float f=.10+.80*pow(1.-clamp(-ray.y,0.,1.),3.);
    outgoingLight=mix(bed,c,f)*mix(.3,1.,hkStrength);
  `, { ...streetUniforms(), tcMirror: { value: mirrorTex } }, STREET + "uniform sampler2D tcMirror;");
  const water = new T.Mesh(new T.PlaneGeometry(PW - 0.7, PD - 0.7), waterMat);
  water.rotation.x = -Math.PI / 2;
  water.position.set(PX, 0.4, PZ);
  ground.add(water);

  // Floodlights round the top of the drum, aimed in at the sculpture.
  const spotRows = [];
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    spotRows.push([BX + Math.cos(a) * SX * 0.9, TOP + 0.07, BZ + Math.sin(a) * SZ * 0.92, -a + Math.PI / 2]);
  }
  inst(new T.BoxGeometry(0.26, 0.13, 0.2), brushedMat, spotRows, ground);

  // Hedge islands: a granite ring with a rounded lip, a clipped dome of small-leaved shrubs.
  const domeGeo = new T.SphereGeometry(1, 28, 12, 0, Math.PI * 2, 0, Math.PI / 2);
  const ringWall = new T.CylinderGeometry(1, 1, 0.5, 40, 1, true);
  const lipGeo = new T.TorusGeometry(1, 0.1, 8, 40);
  lipGeo.rotateX(Math.PI / 2);
  const islandCards = [];
  for (const [ix, iz, ir] of [[13.4, 38.0, 1.3], [13.2, 44.6, 1.2]]) {
    const wall = new T.Mesh(ringWall, islandMat); wall.scale.set(ir, 1, ir); wall.position.set(ix, 0.3, iz);
    const lip = new T.Mesh(lipGeo, islandMat); lip.scale.set(ir, 1, ir); lip.position.set(ix, 0.56, iz);
    const dome = new T.Mesh(domeGeo, crownMat); dome.scale.set(ir * 0.9, 0.62, ir * 0.9); dome.position.set(ix, 0.5, iz);
    dome.castShadow = true;
    ground.add(wall, lip, dome);
    crownCards(islandCards, ix, 0.62, iz, ir * 0.86, 0.48, ir * 0.86, 50, Math.round(ix * 100 + iz), 0.55);
  }
  inst(cardGeo, leafMat, islandCards, ground);

  // Backdrop east of the pool: a tall screen of blue glass on a cable net, its top an arch (2023-02).
  const scr = new T.Shape();
  scr.moveTo(-8.2, 0); scr.lineTo(8.2, 0); scr.lineTo(8.2, 7.6);
  scr.quadraticCurveTo(0, 13.4, -8.2, 7.6); scr.closePath();
  const scrTex = hk.canvas(512, 512, (c, w, h) => {
    const g = c.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, "#2a6bb3"); g.addColorStop(0.45, "#4a93d8"); g.addColorStop(0.62, "#b9d3e6"); g.addColorStop(1, "#e4ecef");
    c.fillStyle = g; c.fillRect(0, 0, w, h);
    c.strokeStyle = "rgba(240,248,255,0.7)"; c.lineWidth = 1.5;
    for (let k = -w; k < w * 2; k += 46) {
      c.beginPath(); c.moveTo(k, h); c.lineTo(k + h * 0.55, 0); c.stroke();
      c.beginPath(); c.moveTo(k, h); c.lineTo(k - h * 0.55, 0); c.stroke();
    }
    c.strokeStyle = "rgba(30,60,90,0.35)"; c.lineWidth = 1;
    for (let x = 0; x < w; x += 31) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, h); c.stroke(); }
  });
  scrTex.wrapT = T.ClampToEdgeWrapping;
  scrTex.repeat.set(1 / 16.4, 1 / 13.4);
  scrTex.offset.set(0.5, 0);
  const scrGeo = new T.ShapeGeometry(scr, 24);
  scrGeo.rotateY(-Math.PI / 2);
  const screen = new T.Mesh(scrGeo, new T.MeshStandardMaterial({ map: scrTex, roughness: 0.1, metalness: 0.2, side: T.DoubleSide, ...env(0.5) }));
  screen.position.set(21.4, 0, PZ);
  ground.add(screen);
  const archPts = [];
  for (let i = 0; i <= 24; i++) {
    const t = i / 24;
    const z = -8.2 + 16.4 * t;
    archPts.push(new T.Vector3(21.38, (1 - t) * (1 - t) * 7.6 + 2 * (1 - t) * t * 13.4 + t * t * 7.6, PZ - z));
  }
  ground.add(new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(archPts), 32, 0.12, 6), mats.steelMat));
  for (const z of [-8.2, 8.2]) mesh(ground, new T.BoxGeometry(0.3, 7.6, 0.3), mats.steelMat, 21.42, 3.8, PZ - z);

  // =========================================================================
  // 4. PLAZA TREES: clipped round-headed fig trees on several slender leaning stems, in granite
  //    pits, and a row of clipped balls in black pots by the pool (2022-08, 2023-02).
  // =========================================================================
  const stemRows = [], cardRows = [], crownRows = [];
  const plazaTrees = [[-8.7, 35.6], [-8.7, 39.5], [-8.7, 43.5], [-8.6, 47.4], [-8.6, 55.3]];
  plazaTrees.forEach(([tx, tz], i) => {
    const r = hk.rng(60 + i * 13);
    mesh(ground, new T.BoxGeometry(2.4, 0.26, 2.4), mats.darkGraniteMat, tx, 0.13, tz);
    const cy = 4.7 + r() * 0.4, rx = 2.3 + r() * 0.3, ry = 1.75 + r() * 0.25;
    for (let k = 0; k < 4; k++) {
      const a = k * 1.7 + r() * 0.8, lean = 0.6 + r() * 0.6;
      stem(stemRows, tx + Math.cos(a) * 0.12, 0, tz + Math.sin(a) * 0.12, tx + Math.cos(a) * lean, cy - ry * 0.55, tz + Math.sin(a) * lean, 0.09 + r() * 0.03);
    }
    crownRows.push([tx, cy, tz, r() * 3, rx * 0.93, ry * 0.93, rx * 0.93]);
    crownCards(cardRows, tx, cy, tz, rx, ry, rx, 360, 700 + i);
  });
  const potRows = [], ballRows = [];
  for (let i = 0; i < 6; i++) {
    const z = 34.6 + i * 2.25;
    potRows.push([9.7, 0.3, z]);
    ballRows.push([9.7, 1.0, z, i, 0.5, 0.46, 0.5]);
    crownCards(cardRows, 9.7, 1.0, z, 0.5, 0.46, 0.5, 40, 1900 + i, 0.5);
  }
  inst(new T.CylinderGeometry(0.34, 0.27, 0.6, 18), new T.MeshStandardMaterial({ color: 0x1a1b1c, roughness: 0.3, ...env(0.4) }), potRows, ground, true);

  // =========================================================================
  // 5. CHEUNG FAT GARDEN: clipped hedge bands and flower beds in curves, a pebble edge, a low rubble
  //    stone wall, tall bamboo along it and mature trees behind (2022-08 from the lobby).
  // =========================================================================
  const GXc = -28.5, GZc = 18.0, GR = 8.8, GY = 1.09;
  const bands = [
    t => [-6.2 + 12.4 * t, 2.6 * Math.sin(t * Math.PI * 1.6) - 2.0],
    t => [-5.8 + 11.0 * t, 2.2 * Math.sin(t * Math.PI * 1.3 + 1.2) + 2.4],
    t => [-3.0 + 7.6 * t, -5.4 + 1.4 * Math.sin(t * Math.PI * 2)],
  ];
  const gardenTex = hk.canvas(1024, 1024, (c, w, h) => {
    const r = hk.rng(5701);
    const P = (dx, dz) => [(dx / GR * 0.5 + 0.5) * w, (dz / GR * 0.5 + 0.5) * h];
    c.fillStyle = "#8c8a82"; c.fillRect(0, 0, w, h);
    c.save(); c.beginPath(); c.arc(w / 2, h / 2, w / 2 - 34, 0, Math.PI * 2); c.clip();
    c.fillStyle = "#4b7134"; c.fillRect(0, 0, w, h);
    for (let i = 0; i < 9000; i++) {
      c.fillStyle = r() < 0.5 ? "rgba(98,140,62,0.6)" : "rgba(30,58,22,0.5)";
      c.fillRect(r() * w, r() * h, 2, 2);
    }
    bands.forEach((f, bi) => {
      c.lineCap = "round";
      c.strokeStyle = "#27471d"; c.lineWidth = 64;
      c.beginPath(); for (let t = 0; t <= 1; t += 0.02) { const [x, y] = P(...f(t)); t ? c.lineTo(x, y) : c.moveTo(x, y); } c.stroke();
      for (let k = 0; k < 220; k++) {
        const t = r(), [x, y] = P(...f(t));
        const off = (r() - 0.5) * 120;
        c.fillStyle = bi === 1 ? (r() < 0.6 ? "#d23a4d" : "#f2a5b8") : (r() < 0.6 ? "#e04a5a" : "#f6d0d8");
        c.beginPath(); c.arc(x + off * 0.3, y + off, 4 + r() * 4, 0, Math.PI * 2); c.fill();
      }
    });
    // Massed red and pink bedding in the pockets between the hedges.
    for (const [dx, dz, rx, rz, col] of [[-1.5, -4.2, 1.5, 0.8, "#c8283e"], [2.6, -3.4, 1.2, 0.7, "#e36d8e"], [-3.2, 0.4, 1.3, 0.9, "#d23a4d"],
      [1.2, 0.6, 1.6, 0.8, "#c8283e"], [3.8, 4.2, 1.1, 0.7, "#e36d8e"], [-1.0, 5.6, 1.4, 0.6, "#d23a4d"]]) {
      const [x, y] = P(dx, dz);
      for (let k = 0; k < 420; k++) {
        const a = r() * Math.PI * 2, d = Math.sqrt(r());
        c.fillStyle = r() < 0.75 ? col : "#3c6a2c";
        c.beginPath(); c.arc(x + Math.cos(a) * d * rx / GR * w / 2, y + Math.sin(a) * d * rz / GR * h / 2, 3 + r() * 3, 0, Math.PI * 2); c.fill();
      }
    }
    c.restore();
    for (let i = 0; i < 7000; i++) {
      const a = r() * Math.PI * 2, d = w / 2 - 6 - r() * 30;
      const k = 120 + r() * 100;
      c.fillStyle = `rgb(${k},${k - 4},${k - 10})`;
      c.beginPath(); c.ellipse(w / 2 + Math.cos(a) * d, h / 2 + Math.sin(a) * d, 3 + r() * 3, 2 + r() * 2, r() * 3, 0, Math.PI * 2); c.fill();
    }
  });
  const bedGeo = new T.CircleGeometry(GR, 72);
  bedGeo.rotateX(-Math.PI / 2);
  const bed = new T.Mesh(bedGeo, new T.MeshStandardMaterial({ map: gardenTex, roughness: 0.92 }));
  bed.position.set(GXc, GY, GZc);
  bed.receiveShadow = true;
  ground.add(bed);
  // Clipped hedges: low continuous rolls along the painted bands, flattened on top.
  bands.forEach(f => {
    const pts = [];
    for (let t = 0; t <= 1.0001; t += 0.04) {
      const [dx, dz] = f(t);
      if (Math.hypot(dx, dz) < GR - 0.8) pts.push(new T.Vector3(GXc + dx, 0, GZc + dz));
    }
    const g = new T.TubeGeometry(new T.CatmullRomCurve3(pts), pts.length * 3, 0.42, 8);
    g.scale(1, 0.62, 1);
    g.translate(0, GY + 0.08, 0);
    const hedge = new T.Mesh(g, crownMat);
    hedge.castShadow = true;
    ground.add(hedge);
  });
  // Low rubble-stone wall round the west of the garden.
  const rubble = hk.canvas(256, 128, (c, w, h) => {
    const r = hk.rng(812);
    c.fillStyle = "#4a4a46"; c.fillRect(0, 0, w, h);
    for (let y = 0; y < h; y += 22) for (let x = -(y % 44); x < w; x += 30 + r() * 20) {
      const k = 110 + r() * 70;
      c.fillStyle = `rgb(${k},${k - 3},${k - 10})`;
      c.beginPath(); c.ellipse(x + 15, y + 11, 13 + r() * 5, 8 + r() * 2, (r() - 0.5) * 0.4, 0, Math.PI * 2); c.fill();
    }
  });
  rubble.wrapS = rubble.wrapT = T.RepeatWrapping;
  rubble.repeat.set(1 / 1.6, 1 / 0.8);
  const wallShape = new T.Shape();
  const a0 = Math.PI * 0.55, a1 = Math.PI * 1.45, R0 = GR + 0.5, R1 = GR + 0.95;
  for (let i = 0; i <= 40; i++) { const a = a0 + (a1 - a0) * i / 40; wallShape[i ? "lineTo" : "moveTo"](Math.cos(a) * R1, -Math.sin(a) * R1); }
  for (let i = 40; i >= 0; i--) { const a = a0 + (a1 - a0) * i / 40; wallShape.lineTo(Math.cos(a) * R0, -Math.sin(a) * R0); }
  wallShape.closePath();
  const wallGeo = new T.ExtrudeGeometry(wallShape, { depth: 0.95, bevelEnabled: false, curveSegments: 40 });
  wallGeo.rotateX(-Math.PI / 2);
  const stoneWall = new T.Mesh(wallGeo, new T.MeshStandardMaterial({ map: rubble, roughness: 0.95 }));
  stoneWall.position.set(GXc, 0.84, GZc);
  stoneWall.castShadow = stoneWall.receiveShadow = true;
  ground.add(stoneWall);
  // Dense bamboo along the inside of the wall.
  const gardenCanes = [], gardenBamboo = [];
  {
    const r = hk.rng(2231);
    for (let k = 0; k < 7; k++) {
      const a = Math.PI * 0.72 + Math.PI * 0.56 * k / 6, d = GR - 0.2;
      const bx = GXc + Math.cos(a) * d, bz = GZc + Math.sin(a) * d;
      const top = 4.2 + r() * 1.8;
      for (let n = 0; n < 10; n++) {
        const x = bx + (r() - 0.5) * 0.9, z = bz + (r() - 0.5) * 0.9, hgt = top * (0.75 + r() * 0.25);
        gardenCanes.push([x, GY + hgt / 2, z, 0, 1, hgt, 1, (r() - 0.5) * 0.12, (r() - 0.5) * 0.12]);
      }
      crownCards(gardenBamboo, bx, GY + top * 0.6, bz, 0.7, top * 0.42, 0.7, 64, 6100 + k, 0.9);
    }
  }
  inst(new T.CylinderGeometry(0.03, 0.045, 1, 6), caneMat, gardenCanes, ground);
  inst(cardGeo, bambooLeafMat, gardenBamboo, ground);
  // Mature trees rising above the rotunda roof on the garden's west side.
  [[-36.8, 6.2, 13.5, 4.2], [-35.6, 30.6, 12.5, 4.0], [-27.5, 30.4, 12.0, 3.6]].forEach(([tx, tz, ht, cr], i) => {
    const r = hk.rng(4400 + i);
    stem(stemRows, tx, 0.8, tz, tx + 0.3, ht * 0.62, tz - 0.2, 0.28);
    for (let k = 0; k < 3; k++) {
      const a = k * 2.1 + r();
      stem(stemRows, tx + 0.2, ht * 0.45, tz, tx + Math.cos(a) * cr * 0.6, ht * 0.72, tz + Math.sin(a) * cr * 0.6, 0.13);
    }
    for (let k = 0; k < 3; k++) {
      const a = k * 2.1 + 0.6 + r(), ox = Math.cos(a) * cr * 0.45, oz = Math.sin(a) * cr * 0.45;
      const cy = ht * 0.78 + (r() - 0.5) * 1.2;
      crownRows.push([tx + ox, cy, tz + oz, r() * 3, cr * 0.62, cr * 0.48, cr * 0.62]);
      crownCards(cardRows, tx + ox, cy, tz + oz, cr * 0.66, cr * 0.52, cr * 0.66, 170, 4500 + i * 10 + k, 1.25);
    }
  });

  // The garden's street boundary: a screen of pale green frosted glass (2022-08).
  const frost = hk.canvas(256, 128, (c, w, h) => {
    const g = c.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, "rgba(206,226,214,0.55)"); g.addColorStop(1, "rgba(186,210,196,0.8)");
    c.fillStyle = g; c.fillRect(0, 0, w, h);
    c.fillStyle = "rgba(90,110,100,0.6)";
    for (let x = 0; x < w; x += 64) c.fillRect(x, 0, 2, h);
  });
  frost.repeat.set(41 / 6, 1);
  const fence = new T.Mesh(new T.PlaneGeometry(41, 2.6), new T.MeshStandardMaterial({
    map: frost, transparent: true, depthWrite: false, roughness: 0.5, side: T.DoubleSide }));
  fence.position.set(-39.3, 1.3, 10.5);
  fence.rotation.y = Math.PI / 2;
  ground.add(fence);

  const crownGeo = new T.SphereGeometry(1, 20, 14);
  inst(crownGeo, crownMat, [...crownRows, ...ballRows], ground, true);
  inst(new T.CylinderGeometry(0.7, 1, 1, 8), barkMat, stemRows, ground, true);
  inst(cardGeo, leafMat, cardRows, ground);

  // =========================================================================
  // 6. ROTUNDA: vertical cable trusses in every bay, crossing in X between spider fittings (2022-08).
  // =========================================================================
  const rodRows = [], nodeRows = [];
  const ra0 = (122.0 * Math.PI) / 180, rStep = ((296.0 / 28.0) * Math.PI) / 180, RR = 32.75;
  for (let k = 0; k < 28; k++) {
    for (const f of [0.25, 0.75]) {
      const th = ra0 + (k + f) * rStep, cx = Math.cos(th), cz = Math.sin(th);
      const levels = [0.4, 3.3, 6.2, 9.1];
      for (let j = 0; j < 3; j++) {
        const y0 = levels[j], y1 = levels[j + 1];
        for (const s of [-1, 1]) {
          const ri0 = RR + s * 0.28, ri1 = RR - s * 0.28;
          stem(rodRows, cx * ri0, y0, cz * ri0, cx * ri1, y1, cz * ri1, 0.014);
        }
      }
      for (const y of levels) nodeRows.push([cx * (RR + 0.32), y, cz * (RR + 0.32), -th, 1, 1, 1]);
    }
  }
  inst(new T.CylinderGeometry(1, 1, 1, 4), mats.steelMat, rodRows, podium);
  inst(new T.BoxGeometry(0.1, 0.1, 0.42), mats.steelMat, nodeRows, podium);
};
