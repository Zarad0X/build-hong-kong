// Rambler Channel dark-harbour water (single-model viewer only; map uses the dark basemap water)
// and verified architectural nighttime illumination (continuous electric cyan-blue towers, luminous slots,
// frosted lantern, crisp red top beacons atop 301.2 m masts, subtle vertical tower water reflections).
window.stonecuttersWaterAndNight = kit => {
  const {
    T, onMap, spec, deckY, towerRadius, lampXs, mastPts, surf,
    water, lights,
    m, v, pi, mix, box, beam, addMesh
  } = kit;

  // ---- 1. Dark-Harbour Rambler Channel Water (Viewer only — seamlessly matched to map #0b202e) ----
  const seaMat = new T.ShaderMaterial({
    uniforms: { night: { value: 0 } },
    transparent: true,
    depthWrite: false,
    vertexShader: `
      varying vec3 worldP;
      varying vec2 localP;
      void main() {
        localP = position.xy;
        vec4 wp = modelMatrix * vec4(position, 1.0);
        worldP = wp.xyz;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,
    fragmentShader: `
      varying vec3 worldP;
      varying vec2 localP;
      uniform float night;
      float h1(vec2 p) {
        vec3 a = fract(p.xyx * vec3(.1031, .103, .0973));
        a += dot(a, a.yzx + 33.33);
        return fract((a.x + a.y) * a.z);
      }
      float vnoise(vec2 p) {
        vec2 i = floor(p), f = fract(p);
        f = f * f * (3.0 - 2.0 * f);
        return mix(mix(h1(i), h1(i + vec2(1., 0.)), f.x), mix(h1(i + vec2(0., 1.)), h1(i + 1.), f.x), f.y);
      }
      void main() {
        vec2 p = localP; // x along bridge, y = -z across channel
        vec3 toEye = normalize(cameraPosition - worldP);
        float swell = vnoise(p * vec2(.0035, .0055));
        float w1 = vnoise(p * vec2(.022, .085) + vec2(swell * 1.6, 0.));
        float w2 = vnoise(p * vec2(.075, .24) + vec2(0., w1 * 1.2));
        float w3 = vnoise(p * vec2(.24, .62));
        float gx = (w1 - .5) * .065 + (w2 - .5) * .085 + (w3 - .5) * .04;
        float gz = (w2 - .5) * .11 + (w3 - .5) * .06;
        vec3 n = normalize(vec3(-gx, 1.0, -gz));
        float cosV = max(dot(n, toEye), 0.04);
        float fres = .025 + .62 * pow(1.0 - cosV, 4.0);
        float crest = smoothstep(.58, .92, w1 * .45 + w2 * .40 + w3 * .15);

        // Daytime water: deep Victoria Harbour dark slate-navy matched directly to map water (#0b202e linear)
        vec3 deepDay = mix(vec3(.0042, .0155, .0285), vec3(.0090, .0275, .0410), swell * .78);
        vec3 skyDay = mix(vec3(.020, .044, .060), vec3(.042, .074, .090), clamp(w1, 0., 1.));
        vec3 day = mix(deepDay, skyDay, fres * .72);
        day += vec3(.011, .020, .024) * crest * (.32 + fres);

        // Subtle shoreline contact ripple near seawall noses
        float shoreLine = exp(-abs(abs(p.x) - 472.0) / 12.0) * smoothstep(200.0, 95.0, abs(p.y));
        day += vec3(.008, .014, .016) * shoreLine * (.45 + .55 * w2);

        // Night harbor water (ref: 12.jpg & 16.jpg): deep midnight water with tight broken vertical
        // cyan reflections right below each tower and delicate warm shoreline sparkle (NO artificial
        // horizontal orange bar across mid-channel and NO wide diagonal blue stripes!)
        float shimmer = smoothstep(.32, .88, w2 * .55 + w3 * .45);
        vec3 late = vec3(.0030, .0082, .0175) + crest * vec3(.003, .007, .013);
        // Tight vertical shimmering columns strictly hugging the East/West tower axes
        float tWest = exp(-pow((p.x + 509.0) / 18.0, 2.)) * exp(-abs(p.y) / 150.0);
        float tEast = exp(-pow((p.x - 509.0) / 18.0, 2.)) * exp(-abs(p.y) / 150.0);
        late += (tWest + tEast) * shimmer * vec3(.04, .24, .52);
        // Very subtle delicate warm pinpoint water shimmer under the deck & port quay edges
        float deckHint = exp(-pow(p.y / 24.0, 2.)) * (1.0 - smoothstep(480.0, 760.0, abs(p.x)));
        late += deckHint * shimmer * crest * vec3(.055, .034, .012);
        float portEdge = (exp(-pow((p.x + 485.0) / 65.0, 2.)) + exp(-pow((p.x - 495.0) / 65.0, 2.))) * exp(-pow((p.y - 60.0) / 120.0, 2.));
        late += portEdge * shimmer * vec3(.09, .055, .018);

        float r = length(p / vec2(2480.0, 1580.0));
        float fade = 1.0 - smoothstep(.32, .97, r);
        gl_FragColor = vec4(mix(day, late, night), fade * .98);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `
  });

  if (!onMap) {
    const waterMesh = addMesh(water, seaMat, new T.PlaneGeometry(5200, 3400), false);
    waterMesh.rotation.x = -pi / 2;
    waterMesh.position.y = 0.02;
    // Render water BEFORE HK_PROPS.roadside().fade() strips (renderOrder = -2) so inland fades blend over sea cleanly!
    waterMesh.renderOrder = -5;
  }

  // ---- 2. Dramatic Architectural Night Illumination (Ref: 12.jpg & 16.jpg) ----
  const mNight = {
    lantern: new T.MeshBasicMaterial({ color: "#ccf6ff" }),
    slot: new T.MeshBasicMaterial({ color: "#9ceeff" }),
    gold: new T.MeshBasicMaterial({ color: "#ffd28a" }),
    beacon: new T.MeshBasicMaterial({ color: "#ff2618" }),
    portLamp: new T.MeshBasicMaterial({ color: "#ffdc9e" })
  };

  const glowPos = [], glowCol = [], glowSize = [];
  function glow(x, y, z, hex, size) {
    const c = new T.Color(hex);
    glowPos.push(x, y, z); glowCol.push(c.r, c.g, c.b); glowSize.push(size);
  }
  const nightDrumGeo = new T.CylinderGeometry(3.10, 3.14, 3.45, 24);
  for (const tx of [spec.westTower, spec.eastTower]) {
    // 1) Controlled ice-cyan lantern drum (+293.5..+297.0 m) — does NOT drown out the red aviation beacon above!
    const lanternGlow = addMesh(lights, mNight.lantern, nightDrumGeo, false);
    lanternGlow.position.set(tx, 295.24, 0);
    glow(tx, 295.2, 0, "#9be8ff", 20.0);
    glow(tx, 295.2, 0, "#38b4ff", 32.0);
    // Crisp, vivid RED aviation warning beacon elevated cleanly atop the 301.2 m lightning mast (ref: 12.jpg & 16.jpg!)
    box(lights, mNight.beacon, tx, spec.finialTopY + 0.14, 0, 0.56, 0.44, 0.56);
    glow(tx, spec.finialTopY + 0.16, 0, "#ff2a1a", 15.0);
    glow(tx, spec.finialTopY + 0.16, 0, "#ff5838", 22.0);
    for (const sz of [-1, 1]) {
      box(lights, mNight.beacon, tx, 298.94, sz * 2.25, 0.28, 0.24, 0.28);
      glow(tx, 298.96, sz * 2.25, "#ff2e1c", 7.5);
    }

    // 2) Continuous luminous cyan-white vertical architectural lighting slots on +/-X faces (+175.5..+292.6 m)
    for (const sx of [-1, 1]) {
      const pBot = v(tx + sx * (5.5 - 0.68), 175.8, 0), pTop = v(tx + sx * (3.5 - 0.48), 292.5, 0);
      beam(lights, mNight.slot, pBot, pTop, 0.46, 0.46);
      for (let j = 0; j <= 18; j++) {
        const u = j / 18, y = mix(178, 291, u), r = towerRadius(y);
        glow(tx + sx * (r - 0.20), y, 0, "#68deff", 8.2);
      }
    }

    // 3) Restrained electric cyan-blue point uplights (paired with shader cyan wash — NEVER clips lower tower to white!)
    const addLight = (x, y, z, col, power, dist) => {
      const pl = new T.PointLight(col, power, dist, 1.92);
      pl.position.set(x, y, z); lights.add(pl);
    };
    for (const sz of [-1, 1]) {
      addLight(tx, 58, sz * 18, "#0e72ff", 1450, 96);
      addLight(tx, 130, sz * 16, "#189eff", 2100, 118);
      addLight(tx, 210, sz * 14, "#38c2ff", 1800, 110);
      addLight(tx, 272, sz * 11, "#6edcff", 1450, 92);
    }
    for (const sx of [-1, 1]) {
      addLight(tx + sx * 13, 145, 0, "#1ca6ff", 1600, 110);
      addLight(tx + sx * 10, 240, 0, "#52d4ff", 1500, 104);
    }
  }

  // 4) Warm amber-gold streetlamps & deck light ribbon along the highway
  for (const x of lampXs) {
    const y = deckY(x);
    for (const s of [-1, 1]) {
      box(lights, mNight.gold, x, y + 11.46, s * 11.15, 0.50, 0.20, 0.88);
      glow(x, y + 11.4, s * 11.15, "#ffd58a", 6.0);
    }
  }
  for (let x = spec.westEnd + 12; x <= spec.eastEnd - 12; x += 18) {
    const y = deckY(x);
    for (const s of [-1, 1]) {
      box(lights, mNight.gold, x, y - 1.30, s * 26.55, 1.6, 0.24, 0.16);
      glow(x, y - 1.25, s * 26.6, "#ffc978", 4.0);
    }
    if (Math.abs(x) < spec.eastTower - 8) {
      box(lights, mNight.gold, x, y - 2.20, 0, 1.0, 0.24, 14.2);
    }
  }

  // 5) Container Terminal 8 & 9 warm amber port floodlight masts (ref: 12.jpg & 16.jpg)
  for (const [mx, my, mz] of mastPts) {
    box(lights, mNight.portLamp, mx, my - 0.1, mz, 0.9, 1.1, 3.6);
    glow(mx, my, mz, "#ffcf7c", 13.0);
    const pl = new T.PointLight("#ffbd66", 2600, 125, 1.88);
    pl.position.set(mx, my - 2, mz);
    lights.add(pl);
  }
  glow(503.4, 27.0, -64.1, "#ffe5b0", 11.0);

  // Additive optical glow sprites
  const glowGeo = new T.BufferGeometry();
  glowGeo.setAttribute("position", new T.Float32BufferAttribute(glowPos, 3));
  glowGeo.setAttribute("color", new T.Float32BufferAttribute(glowCol, 3));
  glowGeo.setAttribute("aSize", new T.Float32BufferAttribute(glowSize, 1));
  const glowMat = new T.ShaderMaterial({
    vertexColors: true, transparent: true, depthWrite: false, blending: T.AdditiveBlending,
    vertexShader: `
      attribute float aSize;
      varying vec3 tint;
      void main() {
        tint = color;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        gl_PointSize = aSize;
      }
    `,
    fragmentShader: `
      varying vec3 tint;
      void main() {
        float d = length((gl_PointCoord - 0.5) * 2.0);
        float a = (exp(-d * d * 9.5) * 0.95 + (1.0 - smoothstep(0.05, 0.92, d)) * 0.28) * 0.85;
        gl_FragColor = vec4(tint, a);
        #include <colorspace_fragment>
      }
    `
  });
  lights.add(new T.Points(glowGeo, glowMat));

  return {
    setNight(dark) {
      seaMat.uniforms.night.value = dark ? 1 : 0;
      surf.night.value = dark ? 1 : 0;
      m.lanternCore.emissiveIntensity = dark ? 2.2 : 0.05;
      m.lanternGlass.opacity = dark ? 0.44 : 0.54;
      m.beaconRed.emissiveIntensity = dark ? 3.2 : 1.6;
    }
  };
};
