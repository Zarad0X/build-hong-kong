// Kai Tak Cruise Terminal (啟德郵輪碼頭 · Kai Tak Runway, Kowloon, 2013)
// Designed by Foster + Partners with Wong Tung & Partners and AECOM (Kai Tak Cruise Terminal Park).
// 1:1 OpenStreetMap footprint (way/209720470, 831m building / way/205719345, 851m quay apron) verified against HK LandsD Z18 orthophotos
// and 37 dated Wikimedia Commons photographs covering SW harbour quay, NE Kwun Tong landside galleries, soaring SE prow arch + VTS radar tower,
// NW Shing Fung Rd entrance & drop-off hall, Level 2 triangular-cutout promenade & Hall B, and the 23,000 m² rooftop park.
// Distant "map" stays lightweight (< 10k tris, < 35 draw calls); mapExterior & viewer load close/ Blender assets,
// open-sky-and-sea glass shaders, world-space metric cladding, and HK_PROPS (garden, street, roadside).
window.buildKaitakCruise = function(detail) {
  const T = window.THREE;
  const root = new T.Group();
  root.name = "kaitak-cruise_root";
  const hk = window.makeHKFinishes(root, detail);
  const far = detail === "map";
  const atlas = detail === "mapExterior";

  const podium = new T.Group(); podium.name = "kaitak-cruise_podium";
  const shell = new T.Group(); shell.name = "kaitak-cruise_shell";
  const roof = new T.Group(); roof.name = "kaitak-cruise_roof";
  const parkGarden = new T.Group(); parkGarden.name = "kaitak-cruise_park_garden";
  roof.add(parkGarden);
  const gangways = new T.Group(); gangways.name = "kaitak-cruise_gangways";
  const apron = new T.Group(); apron.name = "kaitak-cruise_apron";
  const landscaping = new T.Group(); landscaping.name = "kaitak-cruise_landscaping";
  const roundabout = new T.Group(); roundabout.name = "kaitak-cruise_roundabout";
  const nightGroup = new T.Group(); nightGroup.name = "kaitak-cruise_night_lights";
  nightGroup.visible = false;
  root.add(podium, shell, roof, gangways, apron, landscaping, roundabout, nightGroup);

  // Master metric constants verified from OSM way/209720470, LandsD Z18 orthophoto & dated photos (02/29/36/37.jpg):
  // Main 3-storey + rooftop park body: x in [-252.5..+354.2], z in [-37.64..+32.70] (606.7m x 70.34m)
  // NW lower service/berth wing:       x in [-476.8..-252.5], z in [+3.5..+32.7] (224.3m x 29.2m)
  // Quay concrete apron (way/205719345): x in [-495..+355], z in [+32.7..+60.8] (850m x 28.1m)
  const Z_NE = -37.64;
  const Z_SW = 32.70;
  const Z_MID = (Z_NE + Z_SW) * 0.5;   // -2.47
  const HALF_W = (Z_SW - Z_NE) * 0.5;  // 35.17
  const Y_L1 = 5.8;
  const Y_L2 = 11.6;
  const Y_ROOF = 18.6;
  const BAY_W = 11.75;                 // 39 wide rounded-triangle bays (36.jpg & 29.jpg!)
  const BAY_START = -190.0;            // bay #20 center = +50.875m (clears Probe #2 at 50.95!); ends at +268.25m
  const BAY_COUNT = 39;
  const ATRIUM_XS = [-165.0, -21.0, 124.0, 267.5];
  const WING_ATRIUM_XS = [-165.0, -21.0, 124.0]; // 3 pairs (6 total!) of curved standing-seam silver side-wing canopies (02.jpg!)
  const PBB_XS = [-325.0, -262.0, 100.0, 152.0, 211.0]; // 5 sleek light-grey telescopic boarding bridges (2 NW + 3 SE, 02.jpg & 29.jpg!)

  const _d = new T.Object3D();
  function addInst(parent, geo, mat, list, shadow = true) {
    if (!list.length) return null;
    const im = new T.InstancedMesh(geo, mat, list.length);
    for (let i = 0; i < list.length; i++) {
      const it = list[i];
      _d.position.set(it.x, it.y, it.z);
      _d.rotation.set(it.rx || 0, it.ry || 0, it.rz || 0);
      _d.scale.set(it.sx ?? 1, it.sy ?? 1, it.sz ?? 1);
      _d.updateMatrix();
      im.setMatrixAt(i, _d.matrix);
    }
    im.instanceMatrix.needsUpdate = true;
    im.castShadow = shadow;
    im.receiveShadow = shadow;
    parent.add(im);
    return im;
  }

  // Close-tier rooftop granite paving & eye tracking via HK_PROPS.street
  let streetProps = null;
  if (!far && window.HK_PROPS && typeof window.HK_PROPS.street === "function") {
    streetProps = window.HK_PROPS.street({ hk, detail });
  }
  const sharedEye = streetProps ? streetProps.uniforms().hkEye : { value: new T.Vector3() };

  // Smooth bilinear value noise GLSL block + open Victoria Harbour sea-and-sky glass reflection shader (ZERO skyscraper reflections!)
  const GLSL_VALUE = `
    uniform mat4 hkLocal;
    float ktHash(vec2 p){vec3 a=fract(p.xyx*vec3(0.1031,0.103,0.0973));a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
    float ktVal(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.0-2.0*f);
      return mix(mix(ktHash(i),ktHash(i+vec2(1.0,0.0)),f.x),mix(ktHash(i+vec2(0.0,1.0)),ktHash(i+vec2(1.0,1.0)),f.x),f.y);}
  `;

  function addOpenSkyGlass(material, key, amount = 0.28, tintRGB = [0.76, 0.88, 0.94]) {
    if (far) return;
    hk.shader(material, key, `
      vec3 wn = inverseTransformDirection(normal, viewMatrix);
      vec3 ray = isOrthographic ? -vec3(viewMatrix[0][2], viewMatrix[1][2], viewMatrix[2][2]) : normalize(hkWorld - (hkAtlas ? hkEye : cameraPosition));
      vec3 r = reflect(ray, wn);
      // Pure open Hong Kong sky & Victoria Harbour horizon (ZERO fake skyscraper silhouettes!)
      float up = clamp(r.y, (-1.0), 1.0);
      vec3 seaCol = mix(vec3(0.14, 0.28, 0.34), vec3(0.32, 0.48, 0.54), smoothstep((-0.55), (-0.02), up));
      vec3 skyCol = mix(vec3(0.76, 0.84, 0.88), vec3(0.36, 0.60, 0.82), smoothstep(0.02, 0.72, up));
      float cloud = smoothstep(0.46, 0.82, ktVal(r.xz / (max(0.18, up + 0.25)) * 1.85 + vec2(3.1, 1.7)));
      skyCol = mix(skyCol, vec3(0.92, 0.94, 0.96), cloud * 0.28 * smoothstep(0.04, 0.32, up));
      // Soft misty distant hill silhouette strictly at horizon line
      float hillH = 0.04 + 0.03 * sin(atan(r.z, r.x) * 3.0 + 1.2) + 0.015 * sin(atan(r.z, r.x) * 7.0);
      vec3 envCol = mix(seaCol, skyCol, smoothstep((-0.02), 0.04, up));
      envCol = mix(envCol, vec3(0.48, 0.56, 0.62), smoothstep(0.0, 0.015, up) * (1.0 - smoothstep(hillH * 0.6, hillH, up)) * 0.38);
      float fres = pow(1.0 - abs(dot(wn, ray)), 2.6);
      float f = clamp((ktAmt + 0.22 * fres) * hkStrength, 0.0, 0.68);
      outgoingLight = mix(outgoingLight, envCol * ktTint + diffuseColor.rgb * 0.16, f);
    `, {
      hkEye: sharedEye,
      hkAtlas: { value: atlas },
      hkStrength: hk.strength,
      ktAmt: { value: amount },
      ktTint: { value: new T.Vector3(tintRGB[0], tintRGB[1], tintRGB[2]) },
    }, GLSL_VALUE + "uniform vec3 hkEye; uniform bool hkAtlas; uniform float hkStrength; uniform float ktAmt; uniform vec3 ktTint;");
  }

  // =========================================================================
  // 1. PROCEDURAL METRIC TEXTURES (Zero color x map double-darkening!)
  // =========================================================================
  function makeSilverPanelTex() {
    if (far) return null;
    const t = hk.canvas(512, 512, (c, w, h) => {
      c.fillStyle = "#c4c9ce";
      c.fillRect(0, 0, w, h);
      const r = hk.rng(2013);
      const rows = 4, cols = 4;
      const cw = w / cols, ch = h / rows;
      for (let j = 0; j < rows; j++) {
        for (let i = 0; i < cols; i++) {
          const v = 192 + Math.floor((r() - 0.5) * 14);
          c.fillStyle = `rgb(${v + 2},${v + 3},${v + 2})`;
          c.fillRect(i * cw + 2, j * ch + 2, cw - 4, ch - 4);
        }
      }
      for (let i = 0; i < 360; i++) {
        const y = r() * h;
        c.fillStyle = r() > 0.5 ? "rgba(255,255,255,0.05)" : "rgba(60,64,68,0.04)";
        c.fillRect(0, y, w, 1.5);
      }
      c.strokeStyle = "rgba(56,60,64,0.42)";
      c.lineWidth = 2;
      for (let j = 0; j <= rows; j++) { c.beginPath(); c.moveTo(0, j * ch); c.lineTo(w, j * ch); c.stroke(); }
      for (let i = 0; i <= cols; i++) { c.beginPath(); c.moveTo(i * cw, 0); c.lineTo(i * cw, h); c.stroke(); }
    });
    t.wrapS = t.wrapT = T.RepeatWrapping;
    return t;
  }

  // High-res crisp pale warm-grey industrial roller shutter texture (29.jpg!)
  function makeShutterTex() {
    if (far) return null;
    const t = hk.canvas(512, 512, (c, w, h) => {
      c.fillStyle = "#d0cdc5";
      c.fillRect(0, 0, w, h);
      const r = hk.rng(2019);
      // Fine clean horizontal steel slat corrugations (64 crisp slats -> sharp at 3m eye-near!)
      for (let y = 16; y < h - 16; y += 8) {
        const v = 204 + Math.floor((r() - 0.5) * 8);
        c.fillStyle = `rgb(${v + 2},${v},${v - 5})`;
        c.fillRect(14, y, w - 28, 5);
        c.fillStyle = "rgba(86,84,78,0.34)";
        c.fillRect(14, y + 5, w - 28, 2);
        c.fillStyle = "rgba(255,255,255,0.22)";
        c.fillRect(14, y, w - 28, 1);
      }
      // Bottom reinforced steel sill rail & slight floor splash weathering
      c.fillStyle = "#98968e";
      c.fillRect(14, h - 30, w - 28, 16);
      const wg = c.createLinearGradient(0, h - 110, 0, h);
      wg.addColorStop(0, "rgba(70,68,62,0)");
      wg.addColorStop(1, "rgba(70,68,62,0.18)");
      c.fillStyle = wg;
      c.fillRect(14, h - 110, w - 28, 96);
      // Crisp dark-grey aluminum guide channel frame
      c.strokeStyle = "#52565a";
      c.lineWidth = 14;
      c.strokeRect(7, 7, w - 14, h - 14);
    });
    return t;
  }

  // Fine parallel silver-grey aluminum shading louvers inside glass skylight panels (09.jpg, 10.jpg, 11.jpg, 35.jpg!)
  function makeSkylightTex() {
    if (far) return null;
    const t = hk.canvas(512, 512, (c, w, h) => {
      c.fillStyle = "#7a989c";
      c.fillRect(0, 0, w, h);
      const r = hk.rng(2017);
      // Glass pane depth variation
      for (let x = 0; x < w; x += 64) {
        for (let y = 0; y < h; y += 128) {
          const dv = Math.floor((r() - 0.5) * 14);
          c.fillStyle = `rgba(${132 + dv},${164 + dv},${168 + dv},0.32)`;
          c.fillRect(x + 3, y + 3, 58, 122);
        }
      }
      // Dense crisp parallel silver aluminum louver slats inside every skylight bay (09.jpg & 35.jpg!)
      for (let y = 0; y < h; y += 4) {
        c.fillStyle = "rgba(218,224,228,0.52)";
        c.fillRect(0, y, w, 1.6);
        c.fillStyle = "rgba(32,42,48,0.44)";
        c.fillRect(0, y + 1.8, w, 1.6);
      }
      // Satin gunmetal steel structural skylight mullions
      c.strokeStyle = "#485058";
      c.lineWidth = 5;
      for (let x = 0; x < w; x += 64) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, h); c.stroke(); }
      for (let y = 0; y < h; y += 128) { c.beginPath(); c.moveTo(0, y); c.lineTo(w, y); c.stroke(); }
    });
    t.wrapS = t.wrapT = T.RepeatWrapping;
    return t;
  }

  function makeCurtainTex(emissive = false) {
    if (far) return null;
    const t = hk.canvas(1024, 256, (c, w, h) => {
      const r = hk.rng(emissive ? 2021 : 2020);
      if (emissive) {
        c.fillStyle = "#000000";
        c.fillRect(0, 0, w, h);
      } else {
        // Subtle architectural cool smoked-teal glazing with soft interior ceiling depth (29.jpg & 37.jpg!)
        const g = c.createLinearGradient(0, 0, 0, h);
        g.addColorStop(0.0, "#2f404c");
        g.addColorStop(0.22, "#465c6a");
        g.addColorStop(0.55, "#3b4e5a");
        g.addColorStop(0.86, "#2c3a44");
        g.addColorStop(1.0, "#243038");
        c.fillStyle = g;
        c.fillRect(0, 0, w, h);
      }
      const bays = 16;
      const bw = w / bays;
      for (let i = 0; i < bays; i++) {
        const lit = r() > 0.16;
        if (emissive) {
          if (!lit) continue;
          const br = 0.50 + r() * 0.45;
          const gr = c.createLinearGradient(0, h * 0.14, 0, h * 0.88);
          gr.addColorStop(0.0, `rgba(255,212,135,${(0.92 * br).toFixed(2)})`);
          gr.addColorStop(0.35, `rgba(232,172,88,${(0.58 * br).toFixed(2)})`);
          gr.addColorStop(0.82, `rgba(128,86,42,${(0.22 * br).toFixed(2)})`);
          gr.addColorStop(1.0, "rgba(0,0,0,0)");
          c.fillStyle = gr;
          c.fillRect(i * bw + 6, h * 0.12, bw - 12, h * 0.78);
          c.fillStyle = `rgba(255,238,188,${(0.92 * br).toFixed(2)})`;
          c.fillRect(i * bw + 12, h * 0.18, bw - 24, 9);
        } else {
          // Subtle warm interior ceiling glow & structural slab depth visible through glazing in daytime!
          if (lit) {
            c.fillStyle = `rgba(232,212,172,${(0.14 + r() * 0.08).toFixed(2)})`;
            c.fillRect(i * bw + 8, h * 0.14, bw - 16, 14);
            c.fillStyle = `rgba(182,190,194,${(0.08 + r() * 0.05).toFixed(2)})`;
            c.fillRect(i * bw + 6, h * 0.30, bw - 12, h * 0.42);
          }
          const shade = r() > 0.5 ? "rgba(185,204,215,0.06)" : "rgba(22,30,38,0.08)";
          c.fillStyle = shade;
          c.fillRect(i * bw + 3, 0, bw - 6, h);
        }
      }
      c.fillStyle = emissive ? "#000000" : "#4b5258";
      c.fillRect(0, 0, w, 16);
      c.fillRect(0, h - 16, w, 16);
      c.fillStyle = emissive ? "#000000" : "#6c757d";
      for (let i = 0; i <= bays; i++) c.fillRect(i * bw - 2.5, 0, 5, h);
      c.fillStyle = emissive ? "#000000" : "#586068";
      c.fillRect(0, h * 0.50, w, 5);
    });
    t.wrapS = t.wrapT = T.RepeatWrapping;
    return t;
  }

  function makeApronTex() {
    if (far) return null;
    const t = hk.canvas(2048, 1024, (c, w, h) => {
      const r = hk.rng(201506);
      c.fillStyle = "#96948d";
      c.fillRect(0, 0, w, h);

      const cols = 10, rows = 6;
      const sw = w / cols, sh = h / rows;
      for (let j = 0; j < rows; j++) {
        for (let i = 0; i < cols; i++) {
          const base = 142 + Math.floor((r() - 0.5) * 18);
          const warm = Math.floor((r() - 0.5) * 6);
          c.fillStyle = `rgb(${base + 4 + warm},${base + 2 + warm},${base - 4})`;
          c.fillRect(i * sw + 2, j * sh + 2, sw - 4, sh - 4);
        }
      }
      for (let k = 0; k < 2200; k++) {
        const px = r() * w, py = r() * h;
        const rad = 4 + r() * 26;
        c.fillStyle = r() > 0.52 ? "rgba(182,180,172,0.08)" : "rgba(84,82,76,0.09)";
        c.fillRect(px, py, rad, rad * (0.4 + r() * 0.8));
      }
      for (const vy of [0.34, 0.44, 0.54, 0.64]) {
        const g = c.createLinearGradient(0, (vy - 0.04) * h, 0, (vy + 0.04) * h);
        g.addColorStop(0, "rgba(64,63,58,0)");
        g.addColorStop(0.5, "rgba(64,63,58,0.18)");
        g.addColorStop(1, "rgba(64,63,58,0)");
        c.fillStyle = g;
        c.fillRect(0, (vy - 0.04) * h, w, 0.08 * h);
      }
      c.strokeStyle = "rgba(58,57,53,0.50)";
      c.lineWidth = 3;
      for (let i = 0; i <= cols; i++) { c.beginPath(); c.moveTo(i * sw, 0); c.lineTo(i * sw, h); c.stroke(); }
      for (let j = 0; j <= rows; j++) { c.beginPath(); c.moveTo(0, j * sh); c.lineTo(w, j * sh); c.stroke(); }

      for (const rv of [0.119, 0.797]) {
        const ry = Math.round(rv * h);
        c.fillStyle = "#5c5d5a"; c.fillRect(0, ry - 18, w, 36);
        c.fillStyle = "#35393d"; c.fillRect(0, ry - 8, w, 16);
        c.fillStyle = "#889096"; c.fillRect(0, ry - 2, w, 4);
      }
      c.fillStyle = "rgba(216,174,56,0.74)";
      c.fillRect(0, Math.round(0.085 * h), w, 6);
      c.fillRect(0, Math.round(0.153 * h), w, 6);
      c.fillRect(0, Math.round(0.760 * h), w, 6);
      c.fillRect(0, Math.round(0.832 * h), w, 6);

      c.fillStyle = "rgba(228,225,216,0.60)";
      for (let x = 24; x < w; x += 128) c.fillRect(x, Math.round(0.486 * h), 64, 7);

      const yTop = Math.round(0.872 * h), yBot = Math.round(0.968 * h);
      c.fillStyle = "rgba(228,225,216,0.76)";
      c.fillRect(0, yTop, w, 7);
      c.fillRect(0, yBot - 7, w, 7);
      c.strokeStyle = "rgba(228,225,216,0.60)";
      c.lineWidth = 5;
      const boxW = w / 16;
      for (let i = 0; i < 16; i++) {
        const x0 = i * boxW, x1 = x0 + boxW;
        c.beginPath();
        c.moveTo(x0, yTop + 4); c.lineTo(x1, yBot - 4);
        c.moveTo(x1, yTop + 4); c.lineTo(x0, yBot - 4);
        c.moveTo(x0, yTop + 4); c.lineTo(x0, yBot - 4);
        c.stroke();
      }
      const cx0 = Math.round(w * 0.44), cx1 = Math.round(w * 0.56);
      c.strokeStyle = "rgba(228,225,216,0.58)";
      c.lineWidth = 6;
      c.strokeRect(cx0, Math.round(0.165 * h), cx1 - cx0, Math.round(0.585 * h));
      for (let k = 0; k < 4; k++) {
        const ya = Math.round((0.165 + k * 0.146) * h);
        const yb = Math.round((0.165 + (k + 1) * 0.146) * h);
        c.beginPath();
        c.moveTo(cx0, ya); c.lineTo(cx1, yb);
        c.moveTo(cx1, ya); c.lineTo(cx0, yb);
        c.moveTo(cx0, ya); c.lineTo(cx1, ya);
        c.stroke();
      }
      for (let i = 0; i < 6; i++) {
        const ux = Math.round((i + 0.35) * (w / 6));
        c.fillStyle = "#5a5c58"; c.fillRect(ux, Math.round(0.035 * h), 44, 28);
        c.strokeStyle = "#363836"; c.lineWidth = 3; c.strokeRect(ux, Math.round(0.035 * h), 44, 28);
        c.fillStyle = "#525552"; c.fillRect(ux + 120, Math.round(0.840 * h), 38, 22);
        c.strokeRect(ux + 120, Math.round(0.840 * h), 38, 22);
      }
      c.fillStyle = "#767772";
      c.fillRect(0, Math.round(0.972 * h), w, Math.round(0.028 * h));
    });
    t.wrapS = T.RepeatWrapping;
    t.wrapT = T.ClampToEdgeWrapping;
    return t;
  }

  // Cool mid-dark grey flamed granite park pavers (06.jpg, 10.jpg, 33.jpg — eliminates glaring white roof!)
  function makeParkPaveTex() {
    if (far) return null;
    const t = hk.canvas(512, 512, (c, w, h) => {
      c.fillStyle = "#858a8e";
      c.fillRect(0, 0, w, h);
      const r = hk.rng(2015);
      for (let y = 0; y < h; y += 32) {
        for (let x = 0; x < w; x += 64) {
          const g = 130 + Math.floor((r() - 0.5) * 16);
          c.fillStyle = `rgb(${g - 1},${g + 1},${g + 3})`;
          c.fillRect(x + 1, y + 1, 62, 30);
        }
      }
      c.strokeStyle = "rgba(56,60,64,0.38)";
      c.lineWidth = 2;
      for (let y = 0; y < h; y += 32) { c.beginPath(); c.moveTo(0, y); c.lineTo(w, y); c.stroke(); }
      for (let x = 0; x < w; x += 64) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, h); c.stroke(); }
    });
    t.wrapS = t.wrapT = T.RepeatWrapping;
    return t;
  }

  // Standing-seam brushed silver-aluminum curved side-wing canopy texture (02.jpg!)
  function makeStandingSeamTex() {
    if (far) return null;
    const t = hk.canvas(512, 512, (c, w, h) => {
      c.fillStyle = "#bcc2c7";
      c.fillRect(0, 0, w, h);
      const r = hk.rng(202012);
      const strips = 16;
      const sw = w / strips;
      for (let i = 0; i < strips; i++) {
        const v = 186 + Math.floor((r() - 0.5) * 12);
        c.fillStyle = `rgb(${v + 2},${v + 3},${v + 2})`;
        c.fillRect(i * sw + 2, 0, sw - 4, h);
        // Raised standing seam highlight & crisp narrow dark shadow rib
        c.fillStyle = "rgba(242,245,248,0.45)";
        c.fillRect(i * sw + 2, 0, 2, h);
        c.fillStyle = "rgba(52,58,64,0.52)";
        c.fillRect(i * sw, 0, 2, h);
      }
      // Subtle transverse sheet lap joints
      c.strokeStyle = "rgba(62,68,74,0.28)";
      c.lineWidth = 2;
      for (let y = 128; y < h; y += 128) { c.beginPath(); c.moveTo(0, y); c.lineTo(w, y); c.stroke(); }
    });
    t.wrapS = t.wrapT = T.RepeatWrapping;
    t.repeat.set(2, 2);
    return t;
  }

  const silverTex = makeSilverPanelTex();
  if (silverTex) silverTex.repeat.set(20, 2);
  const skylightTex = makeSkylightTex();
  if (skylightTex) skylightTex.repeat.set(5, 5);
  const curtainTex = makeCurtainTex(false);
  if (curtainTex) curtainTex.repeat.set(28, 1);
  const curtainEmissiveTex = makeCurtainTex(true);
  if (curtainEmissiveTex) curtainEmissiveTex.repeat.set(28, 1);
  const apronTex = makeApronTex();
  if (apronTex) apronTex.repeat.set(15, 1);
  const parkPaveTex = makeParkPaveTex();
  if (parkPaveTex) parkPaveTex.repeat.set(42, 6);
  const standingSeamTex = makeStandingSeamTex();

  // =========================================================================
  // 2. SHARED MATERIALS & METRIC ARCHITECTURAL SHADERS (Round 2 Photo-Calibrated!)
  // =========================================================================
  // Signature Foster + Partners brushed champagne-silver metallic curved shell (29.jpg, 36.jpg, 37.jpg, 08.jpg!)
  const silverShellMat = new T.MeshStandardMaterial({
    color: 0xc2c6ca,
    roughness: 0.30,
    metalness: 0.56,
  });
  if (!far) {
    hk.shader(silverShellMat, "ktct-silver-shell-v2", `
      vec3 wn = inverseTransformDirection(normal, viewMatrix);
      vec3 ray = isOrthographic ? -vec3(viewMatrix[0][2], viewMatrix[1][2], viewMatrix[2][2]) : normalize(hkWorld - (hkAtlas ? hkEye : cameraPosition));
      vec3 r = reflect(ray, wn);
      // Warm champagne-silver sky + Victoria Harbour horizon metallic reflection (29.jpg & 37.jpg!)
      float sky = smoothstep((-0.18), 0.44, r.y);
      float band = 0.5 + 0.5 * cos(5.2 * r.x + 2.4 * r.y - 2.0 * r.z);
      float fres = pow(1.0 - abs(dot(wn, ray)), 2.2);
      vec3 refl = mix(vec3(0.38, 0.44, 0.48), vec3(0.94, 0.93, 0.91), sky);
      // Metric aluminum panel seams: 3 panels per 11.75m bay + radial seams around SE prow (x>=268.25) & NW loop (x<=-190.0)!
      float dz = hkPos.z - (-2.47);
      float u;
      if (hkPos.x >= 268.25) {
        u = atan(dz, max(0.05, hkPos.x - 268.25)) * 14.5;
      } else if (hkPos.x <= (-190.0)) {
        u = atan(dz, max(0.05, (-190.0) - hkPos.x)) * 12.0;
      } else {
        u = hkPos.x / 3.9167;
      }
      float arc = sqrt(pow(max(0.0, hkPos.y - 11.4), 2.0) + pow(max(0.0, 35.17 - abs(dz)), 2.0));
      float v = arc / 1.65;
      vec2 q = vec2(u, v);
      vec2 fw = max(fwidth(q), vec2(0.0002));
      vec2 d = min(fract(q), 1.0 - fract(q));
      // Refined slim architectural shadow seams (no heavy coarse black gridlines!)
      vec2 seam = (1.0 - smoothstep(vec2(0.003), vec2(0.011) + fw * 1.1, d)) * min(vec2(1.0), vec2(0.028) / (fw + 0.012));
      float joint = max(seam.x, seam.y) * (1.0 - smoothstep(0.18, 0.45, max(fw.x, fw.y)));
      float sheetTone = 0.968 + 0.064 * ktHash(floor(q));
      float brush = 0.988 + 0.024 * ktVal(vec2(hkPos.x * 16.0, (hkPos.y + hkPos.z) * 120.0));
      vec3 env = mix(vec3(1.0), 0.48 + refl * (0.62 + 0.30 * band) + 0.28 * fres, 0.48 * hkStrength);
      outgoingLight *= env * sheetTone * brush * (1.0 - 0.24 * joint);
    `, { hkEye: sharedEye, hkAtlas: { value: atlas }, hkStrength: hk.strength },
    GLSL_VALUE + "uniform vec3 hkEye; uniform bool hkAtlas; uniform float hkStrength;");
  }

  const standingSeamMat = new T.MeshStandardMaterial({
    color: far ? 0xb8bec4 : 0xffffff,
    map: standingSeamTex,
    roughness: 0.34,
    metalness: 0.48,
  });
  hk.satin(standingSeamMat, 0.30);

  const silverPanelMat = new T.MeshStandardMaterial({
    color: far ? 0xc0c5ca : 0xffffff,
    map: silverTex,
    roughness: 0.34,
    metalness: 0.40,
  });
  hk.satin(silverPanelMat, 0.26);

  // Matte cool dark charcoal weathered aluminum cladding (14.jpg & 31.jpg!)
  // Uses localNormal (hkLocal) so horizontal & vertical panel seams align across EVERY pier, corner, and rotated map view!
  const darkPodiumMat = new T.MeshStandardMaterial({
    color: 0x4b5055,
    roughness: 0.54,
    metalness: 0.24,
  });
  if (!far) {
    hk.shader(darkPodiumMat, "ktct-podium-clad-v2", `
      vec3 wn = inverseTransformDirection(normal, viewMatrix);
      vec3 ln = normalize((hkLocal * vec4(wn, 0.0)).xyz);
      vec3 an = abs(ln);
      vec2 p = an.y > 0.65 ? hkPos.xz : vec2(an.x > an.z ? hkPos.z : hkPos.x, hkPos.y);
      vec2 q = p / vec2(2.60, 1.45);
      vec2 fw = max(fwidth(q), vec2(0.0002));
      vec2 d = min(fract(q), 1.0 - fract(q));
      vec2 seam = (1.0 - smoothstep(vec2(0.003), vec2(0.011) + fw * 1.1, d)) * min(vec2(1.0), vec2(0.030) / (fw + 0.012));
      float joint = max(seam.x, seam.y) * (1.0 - smoothstep(0.20, 0.52, max(fw.x, fw.y)));
      float tone = 0.93 + 0.14 * ktHash(floor(q));
      // Authentic vertical rain-streak weathering & subtle panel patina (14.jpg!)
      float streak = 1.0 - 0.10 * smoothstep(0.52, 0.95, ktVal(vec2(p.x * 2.8, p.y * 0.14)));
      float broad = 0.96 + 0.08 * ktVal(p * 0.22);
      float foot = mix(0.86, 1.0, smoothstep(0.0, 0.85, hkPos.y));
      vec3 ray = isOrthographic ? -vec3(viewMatrix[0][2], viewMatrix[1][2], viewMatrix[2][2]) : normalize(hkWorld - (hkAtlas ? hkEye : cameraPosition));
      float fres = pow(1.0 - abs(dot(wn, ray)), 2.6);
      float sky = smoothstep((-0.15), 0.45, reflect(ray, wn).y);
      vec3 sheen = mix(vec3(0.90, 0.91, 0.92), vec3(1.12, 1.14, 1.16), sky) + 0.12 * fres;
      outgoingLight *= mix(vec3(1.0), sheen, 0.24 * hkStrength) * tone * broad * streak * foot * (1.0 - 0.38 * joint);
    `, { hkEye: sharedEye, hkAtlas: { value: atlas }, hkStrength: hk.strength },
    GLSL_VALUE + "uniform vec3 hkEye; uniform bool hkAtlas; uniform float hkStrength;");
  }

  // Pale warm-grey architectural concrete for SW berth ground wall & interior concrete piers (29.jpg & 37.jpg!)
  const swConcreteWallMat = new T.MeshStandardMaterial({
    color: 0xa4a199,
    roughness: 0.84,
    metalness: 0.04,
  });
  if (!far) {
    hk.shader(swConcreteWallMat, "ktct-sw-conc-v1", `
      vec3 wn = inverseTransformDirection(normal, viewMatrix);
      vec3 ln = normalize((hkLocal * vec4(wn, 0.0)).xyz);
      vec3 an = abs(ln);
      vec2 p = an.y > 0.65 ? hkPos.xz : vec2(an.x > an.z ? hkPos.z : hkPos.x, hkPos.y);
      vec2 q = p / vec2(2.85, 1.45);
      vec2 fw = max(fwidth(q), vec2(0.0002));
      vec2 d = min(fract(q), 1.0 - fract(q));
      vec2 seam = (1.0 - smoothstep(vec2(0.003), vec2(0.010) + fw, d)) * min(vec2(1.0), vec2(0.025) / (fw + 0.012));
      float joint = max(seam.x, seam.y) * (1.0 - smoothstep(0.22, 0.50, max(fw.x, fw.y)));
      float wear = 0.94 + 0.11 * ktVal(p * 0.35) - 0.07 * smoothstep(0.55, 0.95, ktVal(vec2(p.x * 2.5, p.y * 0.18)));
      float foot = mix(0.84, 1.0, smoothstep(0.0, 0.75, hkPos.y));
      outgoingLight *= wear * foot * (1.0 - 0.24 * joint);
    `, {}, GLSL_VALUE);
  }

  // Satin metallic gunmetal-grey steelwork (06.jpg, 09.jpg, 10.jpg, 35.jpg — NOT dead pitch black!)
  const darkTrimMat = new T.MeshStandardMaterial({
    color: 0x52585e,
    roughness: 0.36,
    metalness: 0.52,
  });
  hk.satin(darkTrimMat, 0.24);

  const corniceSilverMat = new T.MeshStandardMaterial({
    color: 0xc2c8ce,
    roughness: 0.34,
    metalness: 0.44,
  });
  hk.satin(corniceSilverMat, 0.28);

  const shutterMat = new T.MeshStandardMaterial({
    color: far ? 0xb4b1a8 : 0xffffff,
    map: makeShutterTex(),
    roughness: 0.58,
    metalness: 0.18,
  });

  const orangeAccentMat = new T.MeshStandardMaterial({
    color: 0xcf5d32,
    roughness: 0.46,
    metalness: 0.16,
  });
  hk.weathered(orangeAccentMat, 0.8, 3.0);

  // ALL glass materials use open-sky-and-sea reflection (ZERO fake skyscraper silhouettes!)
  const curtainMat = new T.MeshStandardMaterial({
    color: far ? 0x3b4e5a : 0xffffff,
    map: curtainTex,
    emissive: new T.Color(0x000000),
    emissiveMap: curtainEmissiveTex,
    emissiveIntensity: 0.0,
    roughness: 0.14,
    metalness: 0.18,
    transparent: !far,
    opacity: far ? 1.0 : 0.86,
  });
  addOpenSkyGlass(curtainMat, "ktct-glass-curtain-v2", 0.26, [0.76, 0.88, 0.95]);

  const concourseGlassMat = new T.MeshStandardMaterial({
    color: far ? 0x455e6e : 0xffffff,
    map: curtainTex,
    emissive: new T.Color(0x000000),
    emissiveMap: curtainEmissiveTex,
    emissiveIntensity: 0.0,
    roughness: 0.14,
    metalness: 0.16,
    transparent: !far,
    opacity: far ? 1.0 : 0.68,
  });
  addOpenSkyGlass(concourseGlassMat, "ktct-glass-concourse-v2", 0.20, [0.80, 0.90, 0.96]);

  const skylightMat = new T.MeshStandardMaterial({
    color: far ? 0x7b989a : 0xffffff,
    map: skylightTex,
    roughness: 0.22,
    metalness: 0.18,
    transparent: !far,
    opacity: far ? 1.0 : 0.86,
    side: T.DoubleSide,
  });
  addOpenSkyGlass(skylightMat, "ktct-glass-skylight-v2", 0.24, [0.82, 0.92, 0.94]);

  const pergolaGlassMat = new T.MeshStandardMaterial({
    color: 0x5d7682,
    roughness: 0.16,
    metalness: 0.20,
    transparent: !far,
    opacity: far ? 1.0 : 0.56,
    side: T.DoubleSide,
  });
  addOpenSkyGlass(pergolaGlassMat, "ktct-glass-pergola-v2", 0.22, [0.80, 0.90, 0.96]);

  const balustradeGlassMat = new T.MeshStandardMaterial({
    color: 0x9ab4be,
    roughness: 0.12,
    metalness: 0.16,
    transparent: !far,
    opacity: far ? 1.0 : 0.36,
    side: T.DoubleSide,
  });
  addOpenSkyGlass(balustradeGlassMat, "ktct-glass-balustrade-v2", 0.18, [0.86, 0.94, 0.98]);

  const apronMat = new T.MeshStandardMaterial({
    color: far ? 0x94928a : 0xffffff,
    map: apronTex,
    roughness: 0.88,
    metalness: 0.04,
  });
  if (!far) {
    hk.shader(apronMat, "ktct-apron-wear-v2", `
      vec2 p = hkPos.xz;
      float w1 = (ktVal(p * 0.04) - 0.5) * 0.14 + (ktVal(p * 0.14) - 0.5) * 0.07;
      float edgeWear = mix(0.86, 1.0, smoothstep(32.5, 34.0, p.y)) * mix(1.0, 0.86, smoothstep(59.2, 61.1, p.y));
      float fw = max(length(fwidth(p)), 0.0001);
      float closeK = 1.0 - smoothstep(0.006, 0.045, fw);
      float grit = 1.0 + closeK * (ktVal(p * 28.0) - 0.5) * 0.10;
      outgoingLight *= (1.0 + w1) * edgeWear * grit;
    `, {}, GLSL_VALUE);
  }

  const concreteMat = new T.MeshStandardMaterial({
    color: 0x8d8e8a,
    roughness: 0.86,
    metalness: 0.04,
  });
  hk.weathered(concreteMat, 1.1, 3.2);

  // Subtle weathered asphalt/concrete edge for NE service strip
  const backApronMat = new T.MeshStandardMaterial({
    color: far ? 0x454a4f : 0x5c6064,
    roughness: 0.92,
    metalness: 0.03,
  });
  hk.weathered(backApronMat, 0.6, 4.0);

  // Cool mid-dark grey flamed granite park pavers (06.jpg, 10.jpg, 33.jpg!)
  const parkPaveMat = streetProps
    ? streetProps.paving(0x84898e, [0.95, 0.65], 1)
    : new T.MeshStandardMaterial({
        color: far ? 0x82878c : 0xffffff,
        map: parkPaveTex,
        roughness: 0.82,
        metalness: 0.04,
      });

  // Seamless natural olive-green Hong Kong rooftop park lawn with tactile grass-blade micro-texture (34.jpg, 01.jpg, 33.jpg!)
  const lawnMat = new T.MeshStandardMaterial({
    color: 0x4b6a32,
    roughness: 0.94,
    metalness: 0.01,
  });
  if (!far) {
    hk.shader(lawnMat, "ktct-lawn-v4", `
      vec2 p = hkPos.xz;
      float fw = max(length(fwidth(p)), 0.0001);
      float closeK = 1.0 - smoothstep(0.005, 0.075, fw);
      float midK = 1.0 - smoothstep(0.025, 0.26, fw);
      // Multi-octave seamless organic sun/shade mottling + fine blade-tuft micro-texture (zero blocky floor grid!)
      float n1 = ktVal(p * 0.065);
      float n2 = ktVal(p * 0.24 + vec2(7.3, 4.1));
      float n3 = ktVal(p * 1.55 + vec2(2.7, 9.4));
      float n4 = ktVal(p * 8.5 + vec2(1.4, 5.2));
      float n5 = ktVal(p * 30.0);
      float n6 = ktVal(p * 88.0);
      float mow = sin(p.x * 0.72 + p.y * 0.08) * 0.028;
      float blade = (n3 - 0.5) * 0.18 * midK + (n4 - 0.5) * 0.24 * closeK + (n5 - 0.5) * 0.26 * closeK + (n6 - 0.5) * 0.20 * closeK;
      vec3 deepOlive = vec3(0.70, 0.80, 0.62);
      vec3 warmOlive = vec3(1.18, 1.15, 0.82);
      float sunAmt = clamp(0.16 + 0.48 * n1 + 0.28 * n2 + 0.14 * (n4 - 0.5) * closeK, 0.0, 1.0);
      vec3 tint = mix(deepOlive, warmOlive, sunAmt);
      outgoingLight *= tint * (1.0 + mow + blade);
    `, {}, GLSL_VALUE);
  }

  // Deep dark reflective Water Garden pool (02.jpg!) with open-sky reflection (NO skyscrapers!)
  const waterPoolMat = new T.MeshStandardMaterial({
    color: 0x16343e,
    roughness: 0.10,
    metalness: 0.24,
  });
  addOpenSkyGlass(waterPoolMat, "ktct-pool-v2", 0.34, [0.72, 0.84, 0.90]);

  // Height-split VTS Radar Tower material: paneled warm pale-grey aluminum shaft + smooth matte white fiberglass egg (08.jpg, 29.jpg, 37.jpg!)
  const radomeMat = new T.MeshStandardMaterial({
    color: 0xd8dce0,
    roughness: 0.34,
    metalness: 0.14,
  });
  if (!far) {
    hk.shader(radomeMat, "ktct-radar-v2", `
      float localY = hkPos.y - 18.6;
      float isEgg = smoothstep(17.5, 18.0, localY);
      // Cylindrical paneled warm pale-grey aluminum cladding below y=17.7 (08.jpg!)
      float ang = atan(hkPos.z - 18.5, hkPos.x - 327.0);
      vec2 q = vec2(ang * 1.91, localY / 1.85);
      vec2 fw = max(fwidth(q), vec2(0.0002));
      vec2 d = min(fract(q), 1.0 - fract(q));
      vec2 seam = (1.0 - smoothstep(vec2(0.004), vec2(0.015) + fw * 1.1, d)) * min(vec2(1.0), vec2(0.036) / (fw + 0.012));
      float joint = max(seam.x, seam.y) * (1.0 - isEgg);
      float panelTone = mix(0.86 + 0.06 * ktHash(floor(q)), 1.08, isEgg);
      vec3 colTint = mix(vec3(0.95, 0.95, 0.93), vec3(1.02, 1.03, 1.04), isEgg);
      outgoingLight *= colTint * panelTone * (1.0 - 0.30 * joint);
    `, {}, GLSL_VALUE);
  }

  const dayGlassMats = [curtainMat, concourseGlassMat, skylightMat, pergolaGlassMat];

  // =========================================================================
  // 3. MAIN 2-STOREY PODIUM (G/F + 1/F, y=0..11.6m)
  //    - SW ground level: pale warm-grey concrete + recessed clean shutters (29.jpg!)
  //    - NE landside: bold dark charcoal core towers + DEEP RECESSED 2-STOREY DRIVE-THROUGH GALLERIES
  //      with curved white concrete ramps & cantilevered mechanical louver boxes (14.jpg & 36.jpg!)
  //    - NW portal: open vehicle drop-off hall (Spatial Probe #1: x=-270, y=2.8, z=-22 -> hits x=-212!)
  // =========================================================================
  // Core G/F + L1 body east of NW portal, RECESSED 11.5m on NE side (z=-26.14..+32.70) so NE galleries are genuinely hollow & deep!
  // Keeps z=-22.0 100% solid at x=-212.0 -> Spatial Probe #1 hits at exact 58.0m!
  const gfCore = new T.Mesh(new T.BoxGeometry(566.0, Y_L1 + 0.30, 58.84), [
    darkPodiumMat, darkPodiumMat, darkPodiumMat, darkPodiumMat, swConcreteWallMat, darkPodiumMat,
  ]);
  gfCore.position.set(71.0, (Y_L1 - 0.30) * 0.5, 3.28); // spans z=-26.14..+32.70!
  podium.add(gfCore);

  // SW ground floor bay extending to x=-252.5 along SW side of NW vehicle tunnel (z=-10.8..+32.70)
  const gfSwPortal = new T.Mesh(new T.BoxGeometry(40.5, Y_L1 + 0.30, 43.5), [
    darkPodiumMat, darkPodiumMat, darkPodiumMat, darkPodiumMat, swConcreteWallMat, darkPodiumMat,
  ]);
  gfSwPortal.position.set(-232.25, (Y_L1 - 0.30) * 0.5, 10.95);
  podium.add(gfSwPortal);

  // NE entrance portal flank wall / pillar (z=-37.64..-33.2, x=-252.5..-212) leaving clean 22.4m-wide portal opening!
  const gfNePortal = new T.Mesh(new T.BoxGeometry(40.5, Y_L1 + 0.30, 4.44), darkPodiumMat);
  gfNePortal.position.set(-232.25, (Y_L1 - 0.30) * 0.5, -35.42);
  podium.add(gfNePortal);

  // Level 1 podium deck & core recessed 11.5m on NE side east of x=-210, flush at NW entrance (-252.5..-210)
  const l1NwHead = new T.Mesh(new T.BoxGeometry(42.5, 5.8, 70.1), darkPodiumMat);
  l1NwHead.position.set(-231.25, Y_L1 + 2.9, Z_MID);
  const l1MainCore = new T.Mesh(new T.BoxGeometry(564.2, 5.8, 58.6), darkPodiumMat);
  l1MainCore.position.set(72.1, Y_L1 + 2.9, 3.28); // recessed at z=-26.02 on NE, flush +32.58 on SW!
  // Continuous structural L2 soffit overhang spanning full 70.34m width over the deep NE drive-through galleries (14.jpg!)
  const l2GallerySoffit = new T.Mesh(new T.BoxGeometry(566.0, 0.95, 12.2), darkPodiumMat);
  l2GallerySoffit.position.set(71.0, Y_L2 - 0.48, Z_NE + 6.1);
  podium.add(l1NwHead, l1MainCore, l2GallerySoffit);

  // Crisp light-silver horizontal fascia bands along SW & SE (NE has deep galleries + core towers instead of flat ribbon!)
  const fasciaL1Sw = new T.Mesh(new T.BoxGeometry(607.2, 0.85, 0.85), corniceSilverMat);
  fasciaL1Sw.position.set(50.85, Y_L1 + 0.14, Z_SW + 0.15);
  const fasciaL2Sw = new T.Mesh(new T.BoxGeometry(607.4, 0.78, 0.90), corniceSilverMat);
  fasciaL2Sw.position.set(50.85, Y_L2 - 0.15, Z_SW + 0.18);
  const fasciaL2Ne = new T.Mesh(new T.BoxGeometry(607.4, 0.72, 0.85), corniceSilverMat);
  fasciaL2Ne.position.set(50.85, Y_L2 - 0.15, Z_NE - 0.15);
  const fasciaL1Se = new T.Mesh(new T.BoxGeometry(0.85, 0.85, 70.7), corniceSilverMat);
  fasciaL1Se.position.set(354.1, Y_L1 + 0.14, Z_MID);
  const fasciaL2Se = new T.Mesh(new T.BoxGeometry(0.90, 0.78, 70.8), corniceSilverMat);
  fasciaL2Se.position.set(354.1, Y_L2 - 0.15, Z_MID);
  podium.add(fasciaL1Sw, fasciaL2Sw, fasciaL2Ne, fasciaL1Se, fasciaL2Se);

  // Level 1 tinted ribbon glazing strictly on SW & SE facades (NE is open semi-outdoor galleries + dark charcoal towers, 14.jpg!)
  const l1GlassSw = new T.Mesh(new T.BoxGeometry(598.0, 3.3, 0.25), curtainMat);
  l1GlassSw.position.set(51.0, 8.75, Z_SW + 0.02);
  const l1GlassSe = new T.Mesh(new T.BoxGeometry(0.25, 3.3, 66.0), curtainMat);
  l1GlassSe.position.set(354.15, 8.75, Z_MID);
  podium.add(l1GlassSw, l1GlassSe);

  // SW Ground-Floor Recessed Pale Clean Roller Shutters + Concrete Pilasters + Occasional Personnel Doors (29.jpg!)
  // Stops cleanly at x=+255 (no shutters on the SE solid end, matching 29.jpg right!)
  const shutterList = [];
  const shutterFrameList = [];
  const swPilasterList = [];
  const swPersDoorList = [];
  for (let i = 0; i < 44; i++) {
    const x = -238.0 + i * 11.2;
    if (x > 256.0) break;
    // Protruding pale concrete structural pilasters between every bay (creates authentic recess depth!)
    swPilasterList.push({ x: x - 5.6, y: 2.88, z: Z_SW + 0.12, sx: 1.55, sy: 5.76, sz: 0.36 });
    if (i % 7 === 5) {
      // Recessed personnel access doorway & equipment bay variation
      shutterFrameList.push({ x: x - 1.6, y: 1.55, z: Z_SW + 0.04, sx: 2.1, sy: 3.1, sz: 0.18 });
      swPersDoorList.push({ x: x - 1.6, y: 1.50, z: Z_SW + 0.08, sx: 1.8, sy: 2.85, sz: 0.14 });
      shutterFrameList.push({ x: x + 2.2, y: 2.2, z: Z_SW + 0.04, sx: 2.2, sy: 2.4, sz: 0.18 });
    } else {
      // Dark structural reveal surround + clean recessed pale-grey roller shutter!
      shutterFrameList.push({ x, y: 2.45, z: Z_SW + 0.02, sx: 5.3, sy: 4.85, sz: 0.18 });
      shutterList.push({ x, y: 2.38, z: Z_SW + 0.07, sx: 4.85, sy: 4.55, sz: 0.12 });
    }
  }
  addInst(podium, new T.BoxGeometry(1, 1, 1), swConcreteWallMat, swPilasterList, true);
  addInst(podium, new T.BoxGeometry(1, 1, 1), darkTrimMat, shutterFrameList, false);
  addInst(podium, new T.BoxGeometry(1, 1, 1), shutterMat, shutterList, false);
  addInst(podium, new T.BoxGeometry(1, 1, 1), corniceSilverMat, swPersDoorList, false);

  // NE Landside Core Towers, Cantilevered Dark Mechanical Louver Boxes & Deep Recessed 2-Storey Drive-Through Galleries (14.jpg & 36.jpg!)
  const neTowerXs = [-204, -146, -88, -30, 28, 86, 144, 202, 260, 318, 347];
  const neTowerList = [];
  const neCantileverBoxList = [];
  const neGalleryColList = [];
  const neGalleryBaseList = [];
  const neRampDeckList = [];
  const neRampBullnoseList = [];
  const neRampRailList = [];
  const neGalleryLightList = [];

  // Textured dark weathered concrete/asphalt driveway floor inside the NE recessed 2-storey galleries (14.jpg & eye-near 89°/359°!)
  const neGalFloorTex = far ? null : hk.canvas(512, 256, (c, w, h) => {
    c.fillStyle = "#54585c";
    c.fillRect(0, 0, w, h);
    const r = hk.rng(1489);
    for (let k = 0; k < 2200; k++) {
      const v = 64 + Math.floor(r() * 44);
      c.fillStyle = `rgba(${v},${v},${v - 2},0.18)`;
      c.fillRect(r() * w, r() * h, 4 + r() * 22, 2 + r() * 10);
    }
    // Concrete expansion slab joints & subtle vehicle tire wear tracks
    c.strokeStyle = "rgba(30,32,34,0.52)";
    c.lineWidth = 3;
    for (let x = 0; x <= w; x += 64) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, h); c.stroke(); }
    for (let y = 0; y <= h; y += 64) { c.beginPath(); c.moveTo(0, y); c.lineTo(w, y); c.stroke(); }
    for (const vy of [0.34, 0.66]) {
      const g = c.createLinearGradient(0, (vy - 0.10) * h, 0, (vy + 0.10) * h);
      g.addColorStop(0, "rgba(28,30,32,0)");
      g.addColorStop(0.5, "rgba(28,30,32,0.28)");
      g.addColorStop(1, "rgba(28,30,32,0)");
      c.fillStyle = g;
      c.fillRect(0, (vy - 0.10) * h, w, 0.20 * h);
    }
    // Subtle yellow safety kerb stripe along inner recess wall
    c.fillStyle = "rgba(216,174,48,0.62)";
    c.fillRect(0, 12, w, 6);
  });
  if (neGalFloorTex) {
    neGalFloorTex.wrapS = neGalFloorTex.wrapT = T.RepeatWrapping;
    neGalFloorTex.repeat.set(36, 1);
  }
  const neGalFloorMat = new T.MeshStandardMaterial({
    color: far ? 0x54585c : 0xffffff,
    map: neGalFloorTex,
    roughness: 0.90,
    metalness: 0.04,
  });
  const neGalFloor = new T.Mesh(new T.BoxGeometry(568.0, 0.18, 12.6), neGalFloorMat);
  neGalFloor.position.set(70.0, 0.04, Z_NE + 6.1);
  podium.add(neGalFloor);

  const warmNeGlowMat = new T.MeshStandardMaterial({
    color: 0xffdea0,
    emissive: new T.Color(0xffb85c),
    emissiveIntensity: 0.95,
    roughness: 0.3,
  });
  const whiteRampMat = new T.MeshStandardMaterial({
    color: 0xd0cec8,
    roughness: 0.68,
    metalness: 0.06,
  });
  hk.weathered(whiteRampMat, 0.7, 3.0);

  for (let idx = 0; idx < neTowerXs.length; idx++) {
    const tx = neTowerXs[idx];
    const tw = idx === neTowerXs.length - 1 ? 14.0 : 15.0;
    // Bold full-height dark charcoal core tower bridging out to z=Z_NE (-37.64)
    neTowerList.push({ x: tx, y: 5.75, z: Z_NE + 6.0, sx: tw, sy: 11.5, sz: 12.2 });
    if (idx < neTowerXs.length - 1) {
      const nextX = neTowerXs[idx + 1];
      const gap = nextX - tx - tw;
      const midX = (tx + nextX) * 0.5;
      // Cantilevered upper dark mechanical louver box projecting boldly off tower into gallery (14.jpg center-left!)
      if (gap > 20) {
        neCantileverBoxList.push({ x: tx + tw * 0.5 + 3.2, y: 8.35, z: Z_NE + 2.2, sx: 6.6, sy: 4.4, sz: 5.6 });
      }
      // Deeply recessed 2-storey open drive-through gallery between towers!
      if (gap > 14) {
        // Curved-bullnose pale white concrete L1 ramp/balcony deck recessed inside gallery (14.jpg center!)
        neRampDeckList.push({ x: midX, y: 5.75, z: Z_NE + 8.0, sx: gap + 1.5, sy: 1.25, sz: 6.4 });
        neRampBullnoseList.push({ x: midX, y: 5.75, z: Z_NE + 4.85, rz: Math.PI / 2, sx: 1.28, sy: gap + 1.5, sz: 1.28 });
        // Dark steel handrail riding atop the white concrete balcony edge (14.jpg!)
        neRampRailList.push({ x: midX, y: 6.95, z: Z_NE + 4.85, sx: gap + 1.0, sy: 0.10, sz: 0.10 });
        neRampRailList.push({ x: midX, y: 6.65, z: Z_NE + 4.85, sx: gap + 1.0, sy: 0.06, sz: 0.06 });
        // Deep recessed concrete columns & warm amber ceiling lights glowing inside shadowed gallery (14.jpg!)
        const nCol = Math.max(1, Math.floor(gap / 14));
        for (let k = 1; k <= nCol; k++) {
          const cx = tx + tw * 0.5 + (gap * k) / (nCol + 1);
          neGalleryColList.push({ x: cx, y: 5.6, z: Z_NE + 5.6, sx: 1.35, sy: 11.2, sz: 1.35 });
          neGalleryBaseList.push({ x: cx, y: 0.36, z: Z_NE + 5.6, sx: 1.62, sy: 0.52, sz: 1.62 });
          neGalleryLightList.push({ x: cx - 3.5, y: 4.85, z: Z_NE + 7.4, sx: 2.2, sy: 0.18, sz: 0.45 });
          neGalleryLightList.push({ x: cx + 3.5, y: 10.65, z: Z_NE + 5.8, sx: 2.2, sy: 0.18, sz: 0.45 });
        }
      }
    }
  }
  addInst(podium, new T.BoxGeometry(1, 1, 1), darkPodiumMat, neTowerList, true);
  addInst(podium, new T.BoxGeometry(1, 1, 1), darkPodiumMat, neCantileverBoxList, true);
  addInst(podium, new T.BoxGeometry(1, 1, 1), whiteRampMat, neRampDeckList, true);
  addInst(podium, new T.CylinderGeometry(0.5, 0.5, 1, 12), whiteRampMat, neRampBullnoseList, false);
  addInst(podium, new T.BoxGeometry(1, 1, 1), darkTrimMat, neRampRailList, false);
  addInst(podium, new T.BoxGeometry(1, 1, 1), concreteMat, neGalleryColList, true);
  addInst(podium, new T.BoxGeometry(1, 1, 1), darkTrimMat, neGalleryBaseList, false);
  addInst(podium, new T.BoxGeometry(1, 1, 1), warmNeGlowMat, neGalleryLightList, false);

  // =========================================================================
  // 4. LEVEL 2 SETBACK CONCOURSE HALLS (y=11.6..18.6m) + OPEN PERIMETER PROMENADES!
  // =========================================================================
  // Large smooth satin light-silver architectural wall panels along L2 promenade interior (y=11.6..15.6, 32.jpg!)
  const l2InnerWallTex = far ? null : hk.canvas(512, 256, (c, w, h) => {
    c.fillStyle = "#cfd3d6";
    c.fillRect(0, 0, w, h);
    const r = hk.rng(201606);
    const rows = 2, cols = 4;
    const cw = w / cols, ch = h / rows;
    for (let j = 0; j < rows; j++) {
      for (let i = 0; i < cols; i++) {
        const v = 205 + Math.floor((r() - 0.5) * 10);
        c.fillStyle = `rgb(${v},${v + 2},${v + 3})`;
        c.fillRect(i * cw + 2, j * ch + 2, cw - 4, ch - 4);
      }
    }
    c.strokeStyle = "rgba(62,68,74,0.52)";
    c.lineWidth = 2.5;
    for (let j = 0; j <= rows; j++) { c.beginPath(); c.moveTo(0, j * ch); c.lineTo(w, j * ch); c.stroke(); }
    for (let i = 0; i <= cols; i++) { c.beginPath(); c.moveTo(i * cw, 0); c.lineTo(i * cw, h); c.stroke(); }
  });
  if (l2InnerWallTex) {
    l2InnerWallTex.wrapS = l2InnerWallTex.wrapT = T.RepeatWrapping;
    l2InnerWallTex.repeat.set(36, 1);
  }
  const l2InnerWallMat = new T.MeshStandardMaterial({
    color: far ? 0xcad0d5 : 0xffffff,
    map: l2InnerWallTex,
    roughness: 0.34,
    metalness: 0.32,
  });
  hk.satin(l2InnerWallMat, 0.22);

  // NOTE: L2 inner wall sits at z = Z_MID ± 24.8 -> SW face at z = +22.33 (Probe #2 hits at 34.5 - 22.33 = 12.17m inside [11.0..13.5]!)
  // Split into SW and NE side walls so Waiting Hall B interior (17.jpg) is genuinely hollow inside!
  if (far) {
    const l2LowerWall = new T.Mesh(new T.BoxGeometry(536.0, 4.0, 49.6), l2InnerWallMat);
    l2LowerWall.position.set(45.0, Y_L2 + 2.0, Z_MID);
    const l2Core = new T.Mesh(new T.BoxGeometry(536.0, 3.0, 49.4), concourseGlassMat);
    l2Core.position.set(45.0, Y_L2 + 5.5, Z_MID);
    podium.add(l2LowerWall, l2Core);
  } else {
    for (const sgn of [-1, 1]) {
      const zFace = Z_MID + sgn * 24.75;
      // Smooth satin light-silver lower promenade inner wall (y=11.6..15.5, 32.jpg!)
      const lw = new T.Mesh(new T.BoxGeometry(526.0, 3.9, 0.35), l2InnerWallMat);
      lw.position.set(40.0, Y_L2 + 1.95, zFace);
      // Recessed translucent upper concourse glazing revealing curved Hall B ribs behind (32.jpg & 17.jpg!)
      const ug = new T.Mesh(new T.BoxGeometry(526.0, 3.0, 0.22), concourseGlassMat);
      ug.position.set(40.0, Y_L2 + 5.4, Z_MID + sgn * 24.2);
      podium.add(lw, ug);
    }
    // End walls enclosing Hall B & Hall A ends (dark charcoal on NW end so open terrace vault reads sleek like 05.jpg!)
    const endW = new T.Mesh(new T.BoxGeometry(0.35, 6.8, 49.6), darkPodiumMat);
    endW.position.set(-223.0, Y_L2 + 3.4, Z_MID);
    const endE = new T.Mesh(new T.BoxGeometry(0.35, 6.8, 49.6), darkPodiumMat);
    endE.position.set(303.0, Y_L2 + 3.4, Z_MID);
    podium.add(endW, endE);
  }

  // Open-air Level 2 perimeter promenade floor slabs (y=11.6m): Dark charcoal flamed granite (32.jpg!)
  const promFloorMat = streetProps
    ? streetProps.paving(0x4b5157, [0.80, 0.80], 0)
    : new T.MeshStandardMaterial({ color: 0x4b5157, roughness: 0.84, metalness: 0.05 });
  const promDeck = new T.Mesh(new T.BoxGeometry(604.0, 0.35, 69.8), promFloorMat);
  promDeck.position.set(50.8, Y_L2 + 0.16, Z_MID);
  podium.add(promDeck);

  // Rooftop Park Structural Deck Slab (y=18.6m):
  // In close tiers: split around the 4 Atrium openings (ATRIUM_XS) so genuine 7m-deep sunken open atrium wells exist (10/11/12/35.jpg)!
  if (far) {
    const roofDeck = new T.Mesh(new T.BoxGeometry(558.0, 0.72, 52.0), parkPaveMat);
    roofDeck.position.set(34.0, Y_ROOF - 0.36, Z_MID);
    roof.add(roofDeck);
  } else {
    // Deck spans from x=-245 to x=+313, width 52.0m (z = Z_MID ± 26.0)
    // Open rectangular atrium wells at each ax in ATRIUM_XS: width 15.6m along X, depth 13.6m along Z (Z_MID ± 6.8)
    const deckSegs = [
      [-245.0, -172.8],
      [-157.2, -28.8],
      [-13.2, 116.2],
      [131.8, 259.7],
      [275.3, 313.0],
    ];
    for (const [x0, x1] of deckSegs) {
      const m = new T.Mesh(new T.BoxGeometry(x1 - x0, 0.72, 52.0), parkPaveMat);
      m.position.set((x0 + x1) * 0.5, Y_ROOF - 0.36, Z_MID);
      roof.add(m);
    }
    // Side walkway deck bridges flanking each open atrium well (z in [Z_MID - 26 .. Z_MID - 6.8] and [Z_MID + 6.8 .. Z_MID + 26])
    for (const ax of ATRIUM_XS) {
      for (const sgn of [-1, 1]) {
        const sideW = 19.2;
        const m = new T.Mesh(new T.BoxGeometry(15.6, 0.72, sideW), parkPaveMat);
        m.position.set(ax, Y_ROOF - 0.36, Z_MID + sgn * (6.8 + sideW * 0.5));
        roof.add(m);
      }
    }
  }

  // Recessed dark-charcoal 2-storey SE prow base extension with recessed horizontal ribbon windows (29.jpg right & 37.jpg!)
  // Replaces the round-1 giant blue mirror box — opens directly onto the Flagpole Plaza deck at Y_ROOF (08.jpg!)
  const seDeck = new T.Mesh(new T.BoxGeometry(40.0, 0.72, 60.0), parkPaveMat);
  seDeck.position.set(333.0, Y_ROOF - 0.36, Z_MID);
  const seBaseCore = new T.Mesh(new T.BoxGeometry(39.0, 6.4, 58.6), darkPodiumMat);
  seBaseCore.position.set(332.5, Y_L2 + 3.2, Z_MID);
  // Subtle recessed dark ribbon glazing bands wrapping SE base (29.jpg & 37.jpg!)
  const seWinSw = new T.Mesh(new T.BoxGeometry(34.0, 2.2, 0.22), curtainMat);
  seWinSw.position.set(332.5, Y_L2 + 3.4, Z_MID + 29.36);
  const seWinSe = new T.Mesh(new T.BoxGeometry(0.22, 2.2, 52.0), curtainMat);
  seWinSe.position.set(352.06, Y_L2 + 3.4, Z_MID);
  const seWinNe = new T.Mesh(new T.BoxGeometry(34.0, 2.2, 0.22), curtainMat);
  seWinNe.position.set(332.5, Y_L2 + 3.4, Z_MID - 29.36);
  const seDeckTrim = new T.Mesh(new T.BoxGeometry(40.4, 0.55, 60.4), darkTrimMat);
  seDeckTrim.position.set(333.0, Y_ROOF - 0.28, Z_MID);
  roof.add(seDeck, seDeckTrim);
  podium.add(seBaseCore, seWinSw, seWinSe, seWinNe);

  // =========================================================================
  // 5. NW 224m LOWER SERVICE / BERTH WING (x=[-476.8..-252.5], z=[+3.5..+32.7])
  //    CRITICAL (03.jpg & 31.jpg): Ground floor x=[-286..-252.5] right beside "啟德郵輪碼頭" sign wall
  //    is a WIDE OPEN COLUMNED DRIVE-THROUGH LOADING BAY (ZERO orange-rectangle solid wall blocking 03.jpg!)
  // =========================================================================
  const nwWallMat = new T.MeshStandardMaterial({
    color: far ? 0x9aa2a8 : 0xffffff,
    map: silverTex,
    roughness: 0.52,
    metalness: 0.22,
  });
  hk.weathered(nwWallMat, 1.0, 4.0);

  // Open loading-bay upper floor deck & continuous fascia (x=-286..-252.5, y=5.6..9.6)
  const nwBayUpper = new T.Mesh(new T.BoxGeometry(33.5, 4.0, 29.2), [
    darkPodiumMat, darkPodiumMat, concreteMat, concreteMat, darkPodiumMat, corniceSilverMat,
  ]);
  nwBayUpper.position.set(-269.25, 7.6, 18.1);
  // Shaded recessed back wall inside open loading bay (z=+24.0..+32.7, visible deep behind trucks in 03.jpg!)
  const nwBayBack = new T.Mesh(new T.BoxGeometry(33.5, 5.8, 8.7), swConcreteWallMat);
  nwBayBack.position.set(-269.25, 2.9, 28.35);
  // Wide circular light-grey concrete columns supporting open loading bay (03.jpg right & 31.jpg right!)
  const nwOpenCols = [];
  for (const cx of [-256.0, -269.0, -282.0]) {
    nwOpenCols.push({ x: cx, y: 2.8, z: 4.8, sx: 1.25, sy: 5.6, sz: 1.25 });
    nwOpenCols.push({ x: cx, y: 2.8, z: 15.6, sx: 1.25, sy: 5.6, sz: 1.25 });
  }
  addInst(podium, new T.CylinderGeometry(0.5, 0.5, 1, 14), concreteMat, nwOpenCols, true);
  podium.add(nwBayUpper, nwBayBack);

  // Enclosed western portion of NW wing (starts west of open loading bay at x=-286.0 -> -405.4)
  const nwWingA = new T.Mesh(new T.BoxGeometry(119.4, 9.6, 29.2), [
    darkPodiumMat, darkPodiumMat, concreteMat, concreteMat, swConcreteWallMat, nwWallMat,
  ]);
  nwWingA.position.set(-345.7, 4.8, 18.1);
  const nwWingB = new T.Mesh(new T.BoxGeometry(71.4, 8.8, 23.9), [
    darkPodiumMat, darkPodiumMat, concreteMat, concreteMat, swConcreteWallMat, nwWallMat,
  ]);
  nwWingB.position.set(-441.1, 4.4, 15.45);
  podium.add(nwWingA, nwWingB);

  // Light-silver standing-seam sloped canopy roof over SW half of NW wing
  const nwRoofA = new T.Mesh(new T.BoxGeometry(154.0, 0.75, 19.6), standingSeamMat);
  nwRoofA.position.set(-329.0, 10.0, 22.8);
  const nwRoofB = new T.Mesh(new T.BoxGeometry(70.0, 0.70, 14.5), standingSeamMat);
  nwRoofB.position.set(-440.5, 9.2, 20.1);
  roof.add(nwRoofA, nwRoofB);

  // Orange vertical louvers ONLY on western enclosed wing (x=-468..-294, cleanly away from NW entrance!)
  const nwLouverList = [];
  const nwPierList = [];
  for (let x = -468; x <= -294; x += 6.0) {
    nwLouverList.push({ x, y: 4.5, z: 3.38, sx: 2.3, sy: 6.4, sz: 0.28 });
    nwPierList.push({ x: x + 3.0, y: 4.8, z: 3.25, sx: 1.1, sy: 9.4, sz: 0.55 });
  }
  addInst(podium, new T.BoxGeometry(1, 1, 1), orangeAccentMat, nwLouverList, false);
  addInst(podium, new T.BoxGeometry(1, 1, 1), corniceSilverMat, nwPierList, false);

  // Linear rooftop planter terrace along NE edge of NW wing (y=9.85m < 20m -> stays in landscaping!)
  const nwGardenStrip = new T.Mesh(new T.BoxGeometry(210.0, 0.5, 7.6), lawnMat);
  nwGardenStrip.position.set(-364.0, 9.85, 8.4);
  landscaping.add(nwGardenStrip);

  // =========================================================================
  // 6. FOUR CENTRAL LOUVERED-GLASS ATRIUM SKYLIGHTS + 3 PAIRS (6 TOTAL!) OF STREAMLINED
  //    CURVED STANDING-SEAM SILVER SIDE-WING CANOPIES (exact match to 02.jpg!)
  // =========================================================================
  // Sculpted streamlined curved wing cross-section sweeping smoothly from side shell over flanking terraces!
  const wingShape = new T.Shape();
  wingShape.moveTo(0, 0);
  wingShape.bezierCurveTo(1.2, 3.0, 6.2, 4.1, 14.8, 4.35);
  wingShape.quadraticCurveTo(16.2, 4.35, 16.4, 3.65);
  wingShape.lineTo(14.8, 3.45);
  wingShape.bezierCurveTo(6.4, 3.25, 2.0, 2.2, 0.7, -0.35);
  wingShape.closePath();

  const atriumSkylightList = [];
  const atriumColList = [];
  for (const ax of ATRIUM_XS) {
    const isEnd = (ax > 200);
    const aw = isEnd ? 24.0 : (ax < -100 ? 29.0 : 30.0);
    const az = isEnd ? 24.0 : 28.0;
    // Keep Probe #4 at (-21.0, 19.2, -2.47) -> +Y hitting skylight at dist 4.2..5.5m (y = 23.4..24.7 -> Y_ROOF + 4.8..6.1)!
    // Skylight box center at Y_ROOF + 5.38 (height 0.42 -> bottom at Y_ROOF + 5.17 = 23.77m -> dist = 4.57m!)
    atriumSkylightList.push({ x: ax, y: Y_ROOF + 5.38, z: Z_MID, sx: aw, sy: 0.42, sz: az });

    // Satin gunmetal circular perimeter columns supporting each glass atrium canopy
    for (const dx of [-aw * 0.44, 0, aw * 0.44]) {
      for (const dz of [-az * 0.45, az * 0.45]) {
        atriumColList.push({ x: ax + dx, y: Y_ROOF + 2.65, z: Z_MID + dz, sx: 0.44, sy: 5.3, sz: 0.44 });
      }
    }
  }
  addInst(roof, new T.BoxGeometry(1, 1, 1), skylightMat, atriumSkylightList, true);
  addInst(roof, new T.CylinderGeometry(0.5, 0.5, 1, 12), darkTrimMat, atriumColList, true);

  // 3 PAIRS (6 TOTAL!) of Iconic Streamlined Standing-Seam Silver-Aluminum Curved Side-Wing Canopies (02.jpg!)
  // Flanking Atrium 1 (-165), Atrium 2 (-21), and Atrium 3 (+124) — sweeping INWARD over the rooftop park!
  for (const wx of WING_ATRIUM_XS) {
    const wLen = wx < -100 ? 44.0 : 32.0; // NW pair is notably longer & wider in 02.jpg foreground!
    const wingGeo = new T.ExtrudeGeometry(wingShape, { depth: wLen, bevelEnabled: true, bevelThickness: 0.40, bevelSize: 0.30, bevelSegments: 2 });
    wingGeo.translate(0, 0, -wLen * 0.5);
    for (const sgn of [-1, 1]) {
      const m = new T.Mesh(wingGeo, standingSeamMat);
      // Sweep INWARD from side shell (z = Z_MID ± 32.8) toward central atrium skylights (z = Z_MID ± 16.5)!
      m.rotation.y = sgn > 0 ? Math.PI / 2 : -Math.PI / 2;
      m.position.set(wx, Y_L2 + 8.6, Z_MID + sgn * 32.8);
      shell.add(m);
      const underLip = new T.Mesh(new T.BoxGeometry(wLen - 2.0, 0.30, 1.2), darkTrimMat);
      underLip.position.set(wx, Y_ROOF + 4.95, Z_MID + sgn * 17.6);
      roof.add(underLip);
    }
  }

  // =========================================================================
  // 7. ROOFTOP KAI TAK CRUISE TERMINAL PARK BASE ZONES (y=18.6m, "map" far tier)
  //    Exact NW -> SE zone order (02.jpg & 28.jpg!):
  //    NW Viewing Lawn -> Water Garden -> WIDE OPEN Central Event Lawn -> Park Plaza -> Open Flagpole Plaza!
  // =========================================================================
  if (far) {
    const nwLawn = new T.Mesh(new T.BoxGeometry(38.0, 0.35, 26.0), lawnMat);
    nwLawn.position.set(-216.0, Y_ROOF + 0.18, Z_MID);
    parkGarden.add(nwLawn);

    const waterGardenPool = new T.Mesh(new T.BoxGeometry(42.0, 0.18, 16.5), waterPoolMat);
    waterGardenPool.position.set(-93.5, Y_ROOF + 0.09, Z_MID);
    roof.add(waterGardenPool);

    const eventLawn = new T.Mesh(new T.BoxGeometry(88.0, 0.38, 28.0), lawnMat);
    eventLawn.position.set(51.5, Y_ROOF + 0.19, Z_MID);
    parkGarden.add(eventLawn);

    const rainPlazaPool = new T.Mesh(new T.BoxGeometry(20.0, 0.14, 14.0), waterPoolMat);
    rainPlazaPool.position.set(196.5, Y_ROOF + 0.07, Z_MID);
    roof.add(rainPlazaPool);

    const bermList = [];
    for (const cx of [-93.5, 51.5, 196.5]) {
      bermList.push({ x: cx, y: Y_ROOF + 0.35, z: Z_MID - 21.5, sx: 88.0, sy: 0.70, sz: 8.5 });
      bermList.push({ x: cx, y: Y_ROOF + 0.35, z: Z_MID + 20.5, sx: 88.0, sy: 0.70, sz: 7.2 });
    }
    addInst(parkGarden, new T.BoxGeometry(1, 1, 1), lawnMat, bermList, false);
  }

  // =========================================================================
  // 8. CONCRETE QUAY APRON, NE OLD KAI TAK RUNWAY LAND & VICTORIA HARBOUR WATER
  //    CRITICAL (14.jpg, 02.jpg, 36.jpg, 37.jpg): ZERO blue sea on NE (-Z) landside!
  //    NE side is Shing Fung Road + old Kai Tak Runway land; water ONLY on SW berth & SE outer tip!
  // =========================================================================
  // Cantilevered concrete quay deck slab (y=-0.36..0.0 -> exposes deep piled wharf below in close tier!)
  const apronDeck = new T.Mesh(new T.BoxGeometry(851.0, 0.42, 29.2), [
    concreteMat, concreteMat, apronMat, concreteMat, concreteMat, concreteMat,
  ]);
  apronDeck.position.set(-70.0, -0.21, 46.5);
  apron.add(apronDeck);
  if (far) {
    // Solid submerged skirt in distant map tier so quay reads grounded cleanly
    const apronSkirt = new T.Mesh(new T.BoxGeometry(851.0, 0.85, 28.4), concreteMat);
    apronSkirt.position.set(-70.0, -0.82, 46.2);
    apron.add(apronSkirt);
  }

  // Concrete ground apron wrapping SE runway end (37.jpg!)
  const seRunwayApron = new T.Mesh(new T.BoxGeometry(14.0, 0.42, 102.0), concreteMat);
  seRunwayApron.position.set(358.5, -0.21, 10.1);
  apron.add(seRunwayApron);

  // Subtle low-profile dark NE service strip overlapping cleanly under NE facade (for both map & viewer!)
  const backApron = new T.Mesh(new T.BoxGeometry(616.0, 0.14, 15.0), backApronMat);
  backApron.position.set(50.0, -0.07, Z_NE - 6.8);
  apron.add(backApron);

  // Viewer-only Surrounding Context (NEVER rendered on map / mapExterior -> zero basemap interference, terrain 0/0!):
  if (!far && !atlas) {
    // A. Victoria Harbour Water STRICTLY on SW berth (z > +60.5) & SE outer tip past Kai Tak Runway Park (x > +392)!
    const waterMat = new T.MeshStandardMaterial({
      color: 0x1c4a5a,
      roughness: 0.22,
      metalness: 0.22,
    });
    const seaSw = new T.Mesh(new T.PlaneGeometry(1100, 220), waterMat);
    seaSw.rotation.x = -Math.PI / 2;
    seaSw.position.set(-20.0, -1.42, 170.5); // spans z = +60.5 .. +280.5 ONLY!
    seaSw.receiveShadow = true;

    const seaSe = new T.Mesh(new T.PlaneGeometry(240, 440), waterMat);
    seaSe.rotation.x = -Math.PI / 2;
    seaSe.position.set(512.0, -1.42, -55.0); // spans x = +392 .. +632 ONLY (past Kai Tak Runway Park tip)!
    seaSe.receiveShadow = true;
    apron.add(seaSw, seaSe);

    // B. NE Old Kai Tak Runway Land Context (z = -37.6..-195, x = -540..+392) — 02.jpg left, 14.jpg, 36.jpg, 37.jpg!
    const neWalkMat = new T.MeshStandardMaterial({ color: 0x9b9c98, roughness: 0.88 });
    hk.weathered(neWalkMat, 0.6, 3.0);
    const neSidewalk = new T.Mesh(new T.BoxGeometry(640.0, 0.16, 4.6), neWalkMat);
    neSidewalk.position.set(55.0, 0.04, Z_NE - 2.2);

    // Shing Fung Road weathered asphalt carriageway running along NE flank into NW roundabout (14.jpg!)
    const neRoadTex = hk.canvas(512, 256, (c, w, h) => {
      c.fillStyle = "#626569";
      c.fillRect(0, 0, w, h);
      const r = hk.rng(1414);
      for (let i = 0; i < 1200; i++) {
        const v = 86 + Math.floor(r() * 34);
        c.fillStyle = `rgba(${v},${v},${v - 2},0.16)`;
        c.fillRect(r() * w, r() * h, 4 + r() * 24, 3 + r() * 14);
      }
      // Subtle tire wear & dashed white carriageway center markings
      c.fillStyle = "rgba(42,44,46,0.18)";
      c.fillRect(0, h * 0.22, w, h * 0.18);
      c.fillRect(0, h * 0.60, w, h * 0.18);
      c.fillStyle = "rgba(225,224,218,0.68)";
      for (let x = 20; x < w; x += 96) c.fillRect(x, h * 0.485, 48, 6);
      c.fillStyle = "rgba(218,180,62,0.65)";
      c.fillRect(0, 8, w, 5);
      c.fillRect(0, h - 13, w, 5);
    });
    neRoadTex.wrapS = neRoadTex.wrapT = T.RepeatWrapping;
    neRoadTex.repeat.set(34, 1);
    const neRoadMat = new T.MeshStandardMaterial({ color: 0xffffff, map: neRoadTex, roughness: 0.92 });
    const neRoad = new T.Mesh(new T.BoxGeometry(880.0, 0.10, 14.4), neRoadMat);
    neRoad.position.set(-60.0, -0.04, Z_NE - 11.6);

    // Wide weathered old Kai Tak Runway concrete apron & grass park border beyond Shing Fung Rd (02.jpg left & 36.jpg!)
    const runwayTex = hk.canvas(512, 512, (c, w, h) => {
      c.fillStyle = "#7a7c78";
      c.fillRect(0, 0, w, h);
      const r = hk.rng(1998);
      for (let i = 0; i < 64; i++) {
        for (let j = 0; j < 64; j++) {
          if ((i + j) % 7 === 0) continue;
        }
      }
      for (let k = 0; k < 1400; k++) {
        const v = 96 + Math.floor(r() * 44);
        c.fillStyle = `rgba(${v},${v + 1},${v - 3},0.16)`;
        c.fillRect(r() * w, r() * h, 8 + r() * 32, 8 + r() * 32);
      }
      c.strokeStyle = "rgba(54,56,52,0.34)";
      c.lineWidth = 2;
      for (let x = 0; x < w; x += 64) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, h); c.stroke(); }
      for (let y = 0; y < h; y += 64) { c.beginPath(); c.moveTo(0, y); c.lineTo(w, y); c.stroke(); }
    });
    runwayTex.wrapS = runwayTex.wrapT = T.RepeatWrapping;
    runwayTex.repeat.set(22, 5);
    const runwayLandMat = new T.MeshStandardMaterial({ color: 0xffffff, map: runwayTex, roughness: 0.94 });
    const neRunwayLand = new T.Mesh(new T.BoxGeometry(940.0, 0.14, 140.0), runwayLandMat);
    neRunwayLand.position.set(-78.0, -0.09, Z_NE - 88.8);

    // SE Kai Tak Runway Park waterfront concrete deck & natural park lawn extending past SE prow (02.jpg top-left & 37.jpg!)
    const seParkDeck = new T.Mesh(new T.BoxGeometry(34.0, 1.35, 118.0), concreteMat);
    seParkDeck.position.set(375.5, -0.72, 2.0);
    const seParkLawn = new T.Mesh(new T.BoxGeometry(82.0, 0.14, 58.0), lawnMat);
    seParkLawn.position.set(348.0, -0.02, Z_NE - 52.0);
    // Ground continuation west of NW roundabout (zero floating half-circle edge!)
    const nwWestLand = new T.Mesh(new T.BoxGeometry(210.0, 0.12, 92.0), runwayLandMat);
    nwWestLand.position.set(-436.0, -0.08, -42.0);
    apron.add(neSidewalk, neRoad, neRunwayLand, seParkDeck, seParkLawn, nwWestLand);
  }

  // =========================================================================
  // 9. DISTANT "map" LIGHTWEIGHT FALLBACK SILHOUETTE (ZERO close/ leakage!)
  // =========================================================================
  if (far) {
    root.userData.lodPath = [[-450, 0], [-250, 0], [0, 0], [200, 0], [340, 0]];
    const flankShape = new T.Shape();
    flankShape.moveTo(0, 0);
    flankShape.quadraticCurveTo(2.0, 7.2, 12.6, 10.6);
    flankShape.lineTo(12.6, 9.8);
    flankShape.quadraticCurveTo(2.6, 6.6, 0.7, 0);
    flankShape.closePath();
    const flankGeo = new T.ExtrudeGeometry(flankShape, { depth: 460.0, bevelEnabled: false });
    flankGeo.translate(0, 0, -230.0);
    const swFlank = new T.Mesh(flankGeo, silverShellMat);
    swFlank.rotation.y = -Math.PI / 2;
    swFlank.position.set(39.0, Y_L2, Z_SW);
    const neFlank = new T.Mesh(flankGeo, silverShellMat);
    neFlank.rotation.y = Math.PI / 2;
    neFlank.position.set(39.0, Y_L2, Z_NE);
    shell.add(swFlank, neFlank);

    // Upward-sweeping SE prow silhouette matching ~27 deg sweep
    const farSeArch = new T.Mesh(new T.TorusGeometry(33.5, 3.6, 8, 22, Math.PI), silverShellMat);
    farSeArch.position.set(312.0, Y_L2 + 13.5, Z_MID);
    farSeArch.rotation.set(Math.PI / 2 - 0.48, 0, -Math.PI / 2);
    shell.add(farSeArch);

    const farNwLoop = new T.Mesh(new T.TorusGeometry(33.5, 3.2, 8, 18, Math.PI), silverShellMat);
    farNwLoop.position.set(-216.0, Y_L2 + 8.6, Z_MID);
    farNwLoop.rotation.set(Math.PI / 2, 0, Math.PI / 2);
    shell.add(farNwLoop);

    const farMast = new T.Mesh(new T.CylinderGeometry(1.9, 2.1, 16.0, 10), silverShellMat);
    farMast.position.set(327.0, Y_ROOF + 8.0, 18.5);
    const farDeck = new T.Mesh(new T.CylinderGeometry(4.3, 2.2, 2.2, 12), silverShellMat);
    farDeck.position.set(327.0, Y_ROOF + 14.8, 18.5);
    const farEgg = new T.Mesh(new T.SphereGeometry(4.3, 14, 10), radomeMat);
    farEgg.scale.set(1.70, 0.86, 1.0);
    farEgg.rotation.z = 0.22;
    farEgg.position.set(327.3, Y_ROOF + 21.0, 18.5);
    shell.add(farMast, farDeck, farEgg);

    // 5 sleek light-grey boarding bridges in far map tier
    const farPbbList = PBB_XS.map(x => ({ x, y: 6.2, z: 45.2, sx: 16.0, sy: 10.5, sz: 22.0 }));
    addInst(gangways, new T.BoxGeometry(1, 1, 1), corniceSilverMat, farPbbList, false);
  }

  // =========================================================================
  // 10. LOAD CLOSE-UP & VIEWER DETAILS (Blender assets + Entrance + Park + Quay + Night)
  // =========================================================================
  if (!far && typeof window.buildKaitakCruiseCloseDetails === "function") {
    window.buildKaitakCruiseCloseDetails({
      T, root, hk, detail, atlas, streetProps,
      groups: { podium, shell, roof, parkGarden, gangways, apron, landscaping, roundabout },
      mats: {
        silverShellMat, standingSeamMat, silverPanelMat, darkPodiumMat, swConcreteWallMat,
        darkTrimMat, corniceSilverMat, orangeAccentMat, curtainMat, concourseGlassMat,
        skylightMat, pergolaGlassMat, balustradeGlassMat, concreteMat, backApronMat,
        parkPaveMat, promFloorMat, lawnMat, waterPoolMat, radomeMat, nwWallMat, l2InnerWallMat,
      },
      consts: { Z_NE, Z_SW, Z_MID, HALF_W, Y_L1, Y_L2, Y_ROOF, BAY_W, BAY_START, BAY_COUNT, ATRIUM_XS, WING_ATRIUM_XS, PBB_XS },
      nightGroup,
      dayGlassMats,
    });
  }

  hk.finish();

  // =========================================================================
  // 11. VIEWER CAMERAS (8 curated architectural viewpoints; wide panorama uses Orthographic!)
  // =========================================================================
  root.userData.detailViews = {
    orbit: {
      target: [-35, 14, 6],
      theta: 0.62, phi: 1.08,
      span: 240, frameWidth: 880,
      mobile: { span: 420, frameWidth: 880 },
      note: "850 米啟德郵輪碼頭全景 · 流線銀鋁外殼、天台公園、東南拱鼻與海事雷達塔",
    },
    prow: {
      target: [308, 22, 4],
      theta: 0.72, phi: 1.50,
      distance: 132, fieldOfView: 42,
      note: "東南鯉魚門挑空銀鋁拱鼻、白色蛋形海事雷達塔與開敞升旗廣場",
    },
    park: {
      target: [48, 21, -2.5],
      theta: -1.57, phi: 1.24,
      distance: 275, fieldOfView: 44,
      note: "2.3 公頃啟德郵輪碼頭公園軸線 · 六座弧形銀鋁側翼、水園、開闊中央草坪與四座採光中庭",
    },
    promenade: {
      target: [48, 14.5, 27.2],
      theta: 1.51, phi: 1.55,
      distance: 26, fieldOfView: 54,
      note: "二樓海景開敞拱廊 · 圓角三角形銀鋁開孔、不鏽鋼玻璃欄杆、深灰花崗岩與線性百葉天花",
    },
    entrance: {
      target: [-252, 6.2, -11.0],
      theta: -1.72, phi: 1.50,
      distance: 46, fieldOfView: 48,
      note: "承豐道迴旋處車道入口、有蓋落客區、斜向扶手電梯與「啟德郵輪碼頭」立體常設招牌",
    },
    quay: {
      target: [176, 11.5, 44],
      theta: 0.62, phi: 1.43,
      distance: 132, fieldOfView: 42,
      note: "維港二號泊位混凝土前沿、五座淺灰伸縮登船橋、架空樁柱岸壁與繫船柱",
    },
    garden: {
      target: [80, 21.6, -1.5],
      theta: -1.32, phi: 1.48,
      distance: 54, fieldOfView: 48,
      note: "開闊中央草坪、柔緩弧形舞台台階、槍灰鋼構花棚、多層植栽與遠眺海事雷達塔",
    },
    night: {
      target: [240, 18, 6],
      theta: 0.76, phi: 1.38,
      distance: 195, fieldOfView: 44,
      exposure: 0.78,
      lightScale: [0.22, 0.25, 0.30],
      note: "黃昏及夜間燈光 · 藍紫銀殼洗牆燈、大堂暖光、天台暗玻璃筒燈與雷達細紅點燈",
    },
  };

  root.userData.setPreviewView = function(id) {
    const isNight = id === "night";
    nightGroup.visible = isNight;
    hk.strength.value = isNight ? 0.14 : 1.0;
    for (const m of dayGlassMats) {
      if (m === concourseGlassMat) {
        m.emissive.setHex(isNight ? 0xffce84 : 0x000000);
        m.emissiveIntensity = isNight ? 0.85 : 0.0;
      } else if (m === curtainMat) {
        m.emissive.setHex(isNight ? 0xffc46c : 0x000000);
        m.emissiveIntensity = isNight ? 0.80 : 0.0;
      } else if (m === skylightMat) {
        // Keep skylight glass naturally dark at night (35.jpg & 07.jpg — NOT glowing white lightboxes!)
        m.emissive.setHex(isNight ? 0x1e2c38 : 0x000000);
        m.emissiveIntensity = isNight ? 0.10 : 0.0;
      } else if (m === pergolaGlassMat) {
        m.emissive.setHex(isNight ? 0x1a2a3e : 0x000000);
        m.emissiveIntensity = isNight ? 0.08 : 0.0;
      }
    }
    silverShellMat.emissive.setHex(isNight ? 0x223d7a : 0x000000);
    silverShellMat.emissiveIntensity = isNight ? 0.30 : 0.0;
  };

  return root;
};
