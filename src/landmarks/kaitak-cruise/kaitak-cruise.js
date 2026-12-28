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

  // Close-tier rooftop granite paving & eye tracking via HK_PROPS.street; shared architectural cladding via HK_PROPS.cladding
  let streetProps = null;
  if (!far && window.HK_PROPS && typeof window.HK_PROPS.street === "function") {
    streetProps = window.HK_PROPS.street({ hk, detail });
  }
  const clad = window.HK_PROPS && typeof window.HK_PROPS.cladding === "function"
    ? window.HK_PROPS.cladding({ hk, across: 400, roofs: 0, seed: "kaitak-cruise" })
    : null;
  const sharedEye = streetProps ? streetProps.uniforms().hkEye : { value: new T.Vector3() };

  // Smooth bilinear value noise + Voronoi angular concrete fracture crack GLSL block
  const GLSL_VALUE = `
    uniform mat4 hkLocal;
    float ktHash(vec2 p){vec3 a=fract(p.xyx*vec3(0.1031,0.103,0.0973));a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
    vec2 ktHash2(vec2 p){return vec2(ktHash(p),ktHash(p+vec2(17.1,31.7)));}
    float ktVal(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.0-2.0*f);
      return mix(mix(ktHash(i),ktHash(i+vec2(1.0,0.0)),f.x),mix(ktHash(i+vec2(0.0,1.0)),ktHash(i+vec2(1.0,1.0)),f.x),f.y);}
    float ktVoroEdge(vec2 p){
      vec2 n=floor(p),f=fract(p);float d1=8.0,d2=8.0;
      for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){
        vec2 g=vec2(float(i),float(j));vec2 o=ktHash2(n+g);
        vec2 r=g+o-f;float d=dot(r,r);
        if(d<d1){d2=d1;d1=d;}else if(d<d2){d2=d;}
      }
      return sqrt(d2)-sqrt(d1);
    }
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

  // Universal landmark-local edge-feather helper (works identically in map, mapExterior & viewer via hk.shader!)
  function makeFeatheredMat(srcMat, key, fadeExpr, keepDepthWrite = false) {
    const m = srcMat.clone();
    m.transparent = true;
    m.depthWrite = keepDepthWrite;
    m.polygonOffset = true;
    m.polygonOffsetFactor = -1;
    m.polygonOffsetUnits = -1;
    hk.shader(m, key, `
      float ktFade = clamp(${fadeExpr}, 0.0, 1.0);
      diffuseColor.a *= ktFade;
    `);
    return m;
  }

  // High-res dark slate-grey weathered industrial roller shutter texture (14.jpg & ref_16_apron_ship.jpg!)
  function makeShutterTex() {
    if (far) return null;
    const t = hk.canvas(512, 512, (c, w, h) => {
      c.fillStyle = "#48545e";
      c.fillRect(0, 0, w, h);
      const r = hk.rng(2019);
      // Fine clean horizontal steel slat corrugations (64 crisp slats -> sharp at 3m eye-near!)
      for (let y = 16; y < h - 16; y += 8) {
        const v = 76 + Math.floor((r() - 0.5) * 10);
        c.fillStyle = `rgb(${v - 4},${v + 4},${v + 12})`;
        c.fillRect(14, y, w - 28, 5);
        c.fillStyle = "rgba(18,24,30,0.46)";
        c.fillRect(14, y + 5, w - 28, 2);
        c.fillStyle = "rgba(165,185,202,0.16)";
        c.fillRect(14, y, w - 28, 1);
      }
      // Bottom reinforced steel sill rail & splash weathering
      c.fillStyle = "#364048";
      c.fillRect(14, h - 30, w - 28, 16);
      const wg = c.createLinearGradient(0, h - 120, 0, h);
      wg.addColorStop(0, "rgba(18,24,30,0)");
      wg.addColorStop(1, "rgba(18,24,30,0.34)");
      c.fillStyle = wg;
      c.fillRect(14, h - 120, w - 28, 106);
      // Deep shadowed structural reveal surround
      c.strokeStyle = "#1c242b";
      c.lineWidth = 18;
      c.strokeRect(9, 9, w - 18, h - 18);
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
        const mode = r();
        const lit = mode > 0.26; // ~26% unlit dark bays for authentic dusk/night spatial depth (07.jpg!)
        if (emissive) {
          if (!lit) continue;
          const dimBay = mode < 0.56;
          const br = dimBay ? (0.28 + r() * 0.24) : (0.64 + r() * 0.34);
          // Interior architectural ceiling strip lights & receding room depth gradient (NO flat solid orange rectangle!)
          const gr = c.createLinearGradient(0, h * 0.08, 0, h * 0.92);
          gr.addColorStop(0.0, `rgba(255,232,168,${(0.95 * br).toFixed(2)})`);
          gr.addColorStop(0.24, `rgba(240,182,92,${(0.68 * br).toFixed(2)})`);
          gr.addColorStop(0.65, `rgba(148,96,42,${(0.32 * br).toFixed(2)})`);
          gr.addColorStop(1.0, `rgba(42,26,12,${(0.14 * br).toFixed(2)})`);
          c.fillStyle = gr;
          c.fillRect(i * bw + 6, h * 0.10, bw - 12, h * 0.80);
          // Crisp twin interior linear ceiling light bars & subtle silhouetted floor slab transom!
          c.fillStyle = `rgba(255,248,214,${(0.96 * br).toFixed(2)})`;
          c.fillRect(i * bw + 10, h * 0.16, bw - 20, 8);
          c.fillRect(i * bw + 14, h * 0.30, bw - 28, 5);
          c.fillStyle = "rgba(18,22,28,0.68)";
          c.fillRect(i * bw + 4, h * 0.50, bw - 8, 10);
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
      c.fillStyle = "#888780";
      c.fillRect(0, 0, w, h);

      // Concrete slab grid with varied poured bay tones (6m x 4.7m slabs, ZERO blurry smear bands!)
      const cols = 12, rows = 6;
      const sw = w / cols, sh = h / rows;
      for (let j = 0; j < rows; j++) {
        for (let i = 0; i < cols; i++) {
          const base = 132 + Math.floor((r() - 0.5) * 20);
          const warm = Math.floor((r() - 0.5) * 8);
          c.fillStyle = `rgb(${base + 3 + warm},${base + 2 + warm},${base - 4})`;
          c.fillRect(i * sw + 2, j * sh + 2, sw - 4, sh - 4);
        }
      }
      // Fine aggregate concrete speckle & brushed broom texture
      for (let k = 0; k < 4200; k++) {
        const px = r() * w, py = r() * h;
        const rad = 2 + r() * 14;
        c.fillStyle = r() > 0.52 ? "rgba(182,180,172,0.09)" : "rgba(62,61,56,0.11)";
        c.fillRect(px, py, rad, rad * (0.4 + r() * 0.8));
      }
      // Realistic weathered concrete & dark asphalt cut-and-patch repair rectangles (14.jpg & ref_27!)
      for (let p = 0; p < 18; p++) {
        const rx = r() * (w - 160), ry = 70 + r() * (h - 210);
        const rw = 44 + r() * 130, rh = 34 + r() * 88;
        const dark = r() > 0.42;
        c.fillStyle = dark ? "rgba(68,70,68,0.42)" : "rgba(164,162,154,0.34)";
        c.fillRect(rx, ry, rw, rh);
        c.strokeStyle = "rgba(32,33,31,0.58)";
        c.lineWidth = 3;
        c.strokeRect(rx, ry, rw, rh);
      }
      // Fine tar-sealed crack repairs across slabs
      c.strokeStyle = "rgba(36,37,35,0.48)";
      c.lineWidth = 2;
      for (let k = 0; k < 22; k++) {
        let cx = r() * w, cy = 40 + r() * (h - 100);
        c.beginPath();
        c.moveTo(cx, cy);
        for (let s = 0; s < 5; s++) {
          cx += (r() - 0.5) * 65;
          cy += (r() - 0.5) * 45;
          c.lineTo(cx, cy);
        }
        c.stroke();
      }
      // Crisp dark tar-sealed concrete slab expansion joints
      c.strokeStyle = "rgba(42,43,40,0.64)";
      c.lineWidth = 3.5;
      for (let i = 0; i <= cols; i++) { c.beginPath(); c.moveTo(i * sw, 0); c.lineTo(i * sw, h); c.stroke(); }
      for (let j = 0; j <= rows; j++) { c.beginPath(); c.moveTo(0, j * sh); c.lineTo(w, j * sh); c.stroke(); }

      // Two continuous recessed cast-iron linear drainage trench grates (building edge v=0.04 & quay side v=0.845!)
      for (const dv of [0.036, 0.848]) {
        const dy = Math.round(dv * h);
        c.fillStyle = "#2b2f33";
        c.fillRect(0, dy - 10, w, 20);
        c.fillStyle = "#7a8086";
        for (let gx = 0; gx < w; gx += 10) c.fillRect(gx, dy - 8, 4, 16);
        c.strokeStyle = "#4c5054";
        c.lineWidth = 2;
        c.beginPath(); c.moveTo(0, dy - 10); c.lineTo(w, dy - 10); c.moveTo(0, dy + 10); c.lineTo(w, dy + 10); c.stroke();
      }

      // Recessed PBB bogie rail troughs
      for (const rv of [0.119, 0.797]) {
        const ry = Math.round(rv * h);
        c.fillStyle = "#565856"; c.fillRect(0, ry - 18, w, 36);
        c.fillStyle = "#2c3034"; c.fillRect(0, ry - 8, w, 16);
        c.fillStyle = "#8a9298"; c.fillRect(0, ry - 2, w, 4);
      }
      // Crisp yellow safety hazard lines flanking rail tracks
      c.fillStyle = "rgba(222,178,48,0.82)";
      c.fillRect(0, Math.round(0.085 * h), w, 6);
      c.fillRect(0, Math.round(0.153 * h), w, 6);
      c.fillRect(0, Math.round(0.760 * h), w, 6);
      c.fillRect(0, Math.round(0.830 * h), w, 6);

      // Crisp two-lane service road markings: solid outer borders, dashed white centerline & lane arrows!
      c.fillStyle = "rgba(232,230,222,0.72)";
      c.fillRect(0, Math.round(0.245 * h), w, 5);
      c.fillRect(0, Math.round(0.715 * h), w, 5);
      for (let x = 24; x < w; x += 128) c.fillRect(x, Math.round(0.480 * h), 62, 7);
      // Service-lane straight arrows
      for (const ax of [320, 1480]) {
        const ay1 = Math.round(0.365 * h), ay2 = Math.round(0.600 * h);
        c.fillRect(ax, ay1 - 4, 46, 8);
        c.beginPath(); c.moveTo(ax + 46, ay1 - 14); c.lineTo(ax + 72, ay1); c.lineTo(ax + 46, ay1 + 14); c.fill();
        c.fillRect(ax + 26, ay2 - 4, 46, 8);
        c.beginPath(); c.moveTo(ax + 26, ay2 - 14); c.lineTo(ax, ay2); c.lineTo(ax + 26, ay2 + 14); c.fill();
      }

      const yTop = Math.round(0.878 * h), yBot = Math.round(0.968 * h);
      c.fillStyle = "rgba(228,225,216,0.76)";
      c.fillRect(0, yTop, w, 7);
      c.fillRect(0, yBot - 7, w, 7);
      c.strokeStyle = "rgba(228,225,216,0.62)";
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
      c.strokeStyle = "rgba(228,225,216,0.60)";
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
      // Cast-iron utility inspection pits & scupper drainage covers
      for (let i = 0; i < 6; i++) {
        const ux = Math.round((i + 0.35) * (w / 6));
        c.fillStyle = "#484c4e"; c.fillRect(ux, Math.round(0.056 * h), 44, 26);
        c.strokeStyle = "#26282a"; c.lineWidth = 3; c.strokeRect(ux, Math.round(0.056 * h), 44, 26);
        c.fillStyle = "#424648"; c.fillRect(ux + 120, Math.round(0.840 * h), 40, 22);
        c.strokeRect(ux + 120, Math.round(0.840 * h), 40, 22);
      }
      c.fillStyle = "#6c6f6c";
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

  // Standing-seam brushed silver-aluminum curved side-wing canopy texture (02.jpg — crisp dark seam ribs & per-sheet sheen!)
  function makeStandingSeamTex() {
    if (far) return null;
    const t = hk.canvas(512, 512, (c, w, h) => {
      c.fillStyle = "#b4bac0";
      c.fillRect(0, 0, w, h);
      const r = hk.rng(202012);
      const strips = 16;
      const sw = w / strips;
      for (let i = 0; i < strips; i++) {
        const v = 176 + Math.floor((r() - 0.5) * 26);
        c.fillStyle = `rgb(${v + 1},${v + 2},${v + 2})`;
        c.fillRect(i * sw + 3, 0, sw - 5, h);
        // Subtle per-row tonal panel variation across transverse seams
        for (let row = 0; row < 4; row++) {
          const rv = v + Math.floor((r() - 0.5) * 16);
          c.fillStyle = `rgb(${rv},${rv + 1},${rv + 1})`;
          c.fillRect(i * sw + 3, row * 128 + 2, sw - 5, 124);
        }
        // Raised standing seam highlight & crisp dark shadow rib
        c.fillStyle = "rgba(238,240,242,0.52)";
        c.fillRect(i * sw + 3, 0, 2, h);
        c.fillStyle = "rgba(34,38,44,0.76)";
        c.fillRect(i * sw, 0, 3, h);
      }
      // Crisp transverse sheet lap joints
      c.strokeStyle = "rgba(40,44,50,0.52)";
      c.lineWidth = 2.5;
      for (let y = 128; y < h; y += 128) { c.beginPath(); c.moveTo(0, y); c.lineTo(w, y); c.stroke(); }
    });
    t.wrapS = t.wrapT = T.RepeatWrapping;
    t.repeat.set(3, 3);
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
  // 2. SHARED MATERIALS & METRIC ARCHITECTURAL SHADERS (Round 6 Photo-Calibrated!)
  // =========================================================================
  // Signature Foster + Partners brushed satin pewter-silver curved aluminum shell with crisp rectangular panel grid seams,
  // per-panel tonal/sheen variation, and shadow-hue hold neutralizing blue corridor bounce (29.jpg, 14.jpg, 32.jpg, 36.jpg, 37.jpg!)
  const silverShellMat = new T.MeshStandardMaterial({
    color: 0xc2bfba,
    roughness: 0.28,
    metalness: 0.56,
  });
  if (!far) {
    hk.shader(silverShellMat, "ktct-silver-shell-v7", `
      vec3 wn = inverseTransformDirection(normal, viewMatrix);
      vec3 ray = isOrthographic ? -vec3(viewMatrix[0][2], viewMatrix[1][2], viewMatrix[2][2]) : normalize(hkWorld - (hkAtlas ? hkEye : cameraPosition));
      vec3 r = reflect(ray, wn);
      // Neutralize cool sky-blue ambient cast inside shaded L2 promenade soffit while preserving warm-silver daylight sheen (32.jpg!)
      float lit = dot(outgoingLight, vec3(0.30, 0.55, 0.15)) / max(dot(diffuseColor.rgb, vec3(0.30, 0.55, 0.15)), 0.01);
      outgoingLight = mix(outgoingLight, diffuseColor.rgb * lit, 0.74);
      // Metric rectangular aluminum panel grid (5 per 11.75m bay = 2.35m x 1.32m), radial fan on SE prow & NW loop.
      // On park-facing inner shell underside (y > 18.4, facing inward toward Z_MID), fade transverse v seams to keep dead-straight vertical strips (33/06/12.jpg!)
      vec3 ln = normalize((hkLocal * vec4(wn, 0.0)).xyz);
      float dz = hkPos.z - (-2.47);
      float adz = abs(dz);
      float isSeEnd = step(268.25, hkPos.x);
      float isNwEnd = step(hkPos.x, (-190.0));
      float isLoop = max(isSeEnd, isNwEnd);
      float isInnerRoof = step(18.4, hkPos.y) * smoothstep(0.08, (-0.12), ln.z * sign(dz)) * (1.0 - isLoop);
      float isOuterSun = smoothstep((-0.05), 0.25, ln.y + ln.z * sign(dz));
      float u;
      float v;
      float bullnoseFade = 1.0;
      if (isSeEnd > 0.5) {
        float dxS = max(0.05, hkPos.x - 268.25);
        u = atan(dz, dxS) * 24.0;
        v = length(vec2(dxS, dz)) / 3.2;
      } else if (isNwEnd > 0.5) {
        float dxN = max(0.05, (-190.0) - hkPos.x);
        u = atan(dz, dxN) * 20.0;
        v = length(vec2(dxN, dz)) / 3.4;
      } else {
        u = hkPos.x / 2.35;
        float dyE = max(0.0, (hkPos.y - 11.6) / 10.6);
        float drE = max(0.001, (adz - 22.57) / 12.6);
        v = atan(dyE, drE) * (10.0 / 1.5707963);
        bullnoseFade = smoothstep(22.75, 23.35, adz) * (1.0 - isInnerRoof);
      }
      vec2 q = vec2(u, v);
      vec2 cell = floor(q);
      vec2 fw = max(fwidth(q), vec2(0.0005));
      vec2 d = min(fract(q), 1.0 - fract(q));
      vec2 lineW = max(vec2(0.020, 0.024), fw * 0.96);
      vec2 seam = (1.0 - smoothstep(lineW * 0.30, lineW * 1.35, d)) * clamp(0.14 / (fw + 0.032), 0.42, 1.0);
      float vWeight = mix(bullnoseFade, 0.45, isLoop);
      float joint = max(seam.x, seam.y * vWeight) * (1.0 - smoothstep(0.55, 1.18, max(fw.x, fw.y)));
      float h1 = ktHash(vec2(cell.x, mix(cell.y, 0.0, isInnerRoof)));
      float h2 = ktHash(cell + vec2(17.3, 9.1));
      float outerWear = 0.78 + 0.28 * ktVal(vec2(u * 0.12, v * 0.24)) + 0.16 * ktVal(vec2(u * 0.36, v * 0.52)) - 0.13 * smoothstep(0.46, 0.88, ktVal(vec2(u * 0.95, v * 0.14)));
      float broadWear = mix(0.90 + 0.18 * ktVal(vec2(u * 0.14, v * 0.24)), outerWear, isOuterSun * (1.0 - isInnerRoof));
      float sheetTone = mix(0.84 + 0.30 * h1, 0.92 + 0.14 * h1, max(isLoop, isInnerRoof)) * broadWear;
      float panelTilt = (h2 - 0.5) * 0.42;
      float sky = smoothstep((-0.20), 0.46, r.y + panelTilt);
      float band = 0.5 + 0.5 * cos(4.6 * r.x + 2.2 * r.y - 1.8 * r.z);
      float fres = pow(1.0 - abs(dot(wn, ray)), 2.2);
      vec3 refl = mix(vec3(0.46, 0.45, 0.44), vec3(1.00, 0.98, 0.94), sky);
      float brush = 0.985 + 0.030 * ktVal(vec2(hkPos.x * 16.0, (hkPos.y + hkPos.z) * 120.0));
      vec3 env = mix(vec3(1.0), 0.46 + refl * (0.68 + 0.30 * band) + 0.24 * fres, 0.52 * hkStrength);
      float seamDepth = mix(0.56, 0.30, max(isInnerRoof, isLoop * smoothstep(0.05, (-0.30), wn.y)));
      outgoingLight *= env * sheetTone * brush * (1.0 - seamDepth * joint);
    `, { hkEye: sharedEye, hkAtlas: { value: atlas }, hkStrength: hk.strength },
    GLSL_VALUE + "uniform vec3 hkEye; uniform bool hkAtlas; uniform float hkStrength;");
  }

  // Bright satin silver-white standing-seam curved side-wing canopy aluminum matching the main roof shell (02.jpg!)
  const standingSeamMat = new T.MeshStandardMaterial({
    color: far ? 0xd2d6da : 0xdfe2e5,
    map: far ? null : standingSeamTex,
    roughness: 0.30,
    metalness: 0.24,
  });
  if (!far) {
    hk.shader(standingSeamMat, "ktct-standing-seam-v3", `
      vec3 wn = inverseTransformDirection(normal, viewMatrix);
      vec3 ray = isOrthographic ? -vec3(viewMatrix[0][2], viewMatrix[1][2], viewMatrix[2][2]) : normalize(hkWorld - (hkAtlas ? hkEye : cameraPosition));
      vec3 r = reflect(ray, wn);
      vec2 q = vec2(hkPos.x / 1.45, (hkPos.z - (-2.47)) / 4.2);
      vec2 fw = max(fwidth(q), vec2(0.0005));
      vec2 d = min(fract(q), 1.0 - fract(q));
      vec2 lw = max(vec2(0.034, 0.016), fw * 0.95);
      vec2 seam = (1.0 - smoothstep(lw * 0.3, lw * 1.35, d)) * clamp(0.14 / (fw + 0.035), 0.38, 1.0);
      float rib = max(seam.x * 0.80, seam.y * 0.48) * (1.0 - smoothstep(0.55, 1.15, max(fw.x, fw.y)));
      float tone = 0.94 + 0.14 * ktHash(floor(q));
      float sky = smoothstep((-0.15), 0.48, r.y);
      vec3 sheen = mix(vec3(0.86, 0.87, 0.88), vec3(1.26, 1.27, 1.28), sky);
      outgoingLight *= mix(vec3(1.0), sheen, 0.46 * hkStrength) * tone * (1.0 - 0.44 * rib);
    `, { hkEye: sharedEye, hkAtlas: { value: atlas }, hkStrength: hk.strength },
    GLSL_VALUE + "uniform vec3 hkEye; uniform bool hkAtlas; uniform float hkStrength;");
  }

  // Dedicated matte dark-charcoal metal cladding for NW main entrance facade (05.jpg & 03.jpg — ZERO bright sky-blue box!)
  const nwDarkCharcoalMat = new T.MeshStandardMaterial({
    color: 0x3b4046,
    roughness: 0.48,
    metalness: 0.24,
  });
  if (!far) {
    hk.shader(nwDarkCharcoalMat, "ktct-nw-charcoal-v1", `
      vec3 wn = inverseTransformDirection(normal, viewMatrix);
      vec3 ln = normalize((hkLocal * vec4(wn, 0.0)).xyz);
      vec3 an = abs(ln);
      vec2 p = an.y > 0.65 ? hkPos.xz : vec2(an.x > an.z ? hkPos.z : hkPos.x, hkPos.y);
      vec2 q = p / vec2(2.80, 1.55);
      vec2 fw = max(fwidth(q), vec2(0.0002));
      vec2 d = min(fract(q), 1.0 - fract(q));
      vec2 seam = (1.0 - smoothstep(vec2(0.003), vec2(0.012) + fw * 1.1, d)) * min(vec2(1.0), vec2(0.036) / (fw + 0.012));
      float joint = max(seam.x, seam.y) * (1.0 - smoothstep(0.24, 0.56, max(fw.x, fw.y)));
      float tone = 0.93 + 0.12 * ktHash(floor(q));
      outgoingLight *= tone * (1.0 - 0.40 * joint);
    `, {}, GLSL_VALUE);
  }

  const silverPanelMat = new T.MeshStandardMaterial({
    color: far ? 0xc0c5ca : 0xffffff,
    map: silverTex,
    roughness: 0.34,
    metalness: 0.40,
  });
  hk.satin(silverPanelMat, 0.26);

  // Authentic cool slate blue-grey metallic aluminum cladding (14.jpg east side #7395b4, 31.jpg!)
  const darkPodiumMat = new T.MeshStandardMaterial({
    color: 0x8aa7c4,
    roughness: 0.38,
    metalness: 0.22,
  });
  if (!far) {
    hk.shader(darkPodiumMat, "ktct-podium-clad-v5", `
      vec3 wn = inverseTransformDirection(normal, viewMatrix);
      vec3 ln = normalize((hkLocal * vec4(wn, 0.0)).xyz);
      vec3 an = abs(ln);
      vec2 p = an.y > 0.65 ? hkPos.xz : vec2(an.x > an.z ? hkPos.z : hkPos.x, hkPos.y);
      vec2 q = p / vec2(2.60, 1.45);
      vec2 fw = max(fwidth(q), vec2(0.0002));
      vec2 d = min(fract(q), 1.0 - fract(q));
      vec2 seam = (1.0 - smoothstep(vec2(0.004), vec2(0.015) + fw * 1.15, d)) * min(vec2(1.0), vec2(0.042) / (fw + 0.012));
      float joint = max(seam.x, seam.y) * (1.0 - smoothstep(0.24, 0.58, max(fw.x, fw.y)));
      float tone = 0.93 + 0.14 * ktHash(floor(q));
      float streak = 1.0 - 0.14 * smoothstep(0.46, 0.92, ktVal(vec2(p.x * 2.6, p.y * 0.13)));
      float broad = 0.95 + 0.10 * ktVal(p * 0.22);
      vec3 ray = isOrthographic ? -vec3(viewMatrix[0][2], viewMatrix[1][2], viewMatrix[2][2]) : normalize(hkWorld - (hkAtlas ? hkEye : cameraPosition));
      float fres = pow(1.0 - abs(dot(wn, ray)), 2.2);
      float sky = smoothstep((-0.18), 0.42, reflect(ray, wn).y);
      vec3 sheen = mix(vec3(0.96, 1.05, 1.16), vec3(1.26, 1.38, 1.52), sky) + vec3(0.14, 0.18, 0.22) * fres;
      outgoingLight *= mix(vec3(1.0), sheen, 0.44 * hkStrength) * tone * broad * streak * (1.0 - 0.52 * joint);
    `, { hkEye: sharedEye, hkAtlas: { value: atlas }, hkStrength: hk.strength },
    GLSL_VALUE + "uniform vec3 hkEye; uniform bool hkAtlas; uniform float hkStrength;");
  }

  // Dark blue-grey slate architectural base cladding for SW berth lower level (matches ref_16_apron_ship.jpg, 04.jpg & 14.jpg — NO pale beige wall!)
  const swConcreteWallMat = new T.MeshStandardMaterial({
    color: 0x51606c,
    roughness: 0.48,
    metalness: 0.28,
  });
  if (!far) {
    hk.shader(swConcreteWallMat, "ktct-sw-conc-v2", `
      vec3 wn = inverseTransformDirection(normal, viewMatrix);
      vec3 ln = normalize((hkLocal * vec4(wn, 0.0)).xyz);
      vec3 an = abs(ln);
      vec2 p = an.y > 0.65 ? hkPos.xz : vec2(an.x > an.z ? hkPos.z : hkPos.x, hkPos.y);
      vec2 q = p / vec2(2.60, 1.45);
      vec2 fw = max(fwidth(q), vec2(0.0002));
      vec2 d = min(fract(q), 1.0 - fract(q));
      vec2 seam = (1.0 - smoothstep(vec2(0.003), vec2(0.011) + fw, d)) * min(vec2(1.0), vec2(0.028) / (fw + 0.012));
      float joint = max(seam.x, seam.y) * (1.0 - smoothstep(0.22, 0.50, max(fw.x, fw.y)));
      float tone = 0.93 + 0.13 * ktHash(floor(q));
      float wear = 0.94 + 0.11 * ktVal(p * 0.35) - 0.08 * smoothstep(0.55, 0.95, ktVal(vec2(p.x * 2.5, p.y * 0.18)));
      float foot = mix(0.82, 1.0, smoothstep(0.0, 0.75, hkPos.y));
      outgoingLight *= tone * wear * foot * (1.0 - 0.36 * joint);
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
    color: 0xc4c3bf,
    roughness: 0.34,
    metalness: 0.44,
  });
  hk.satin(corniceSilverMat, 0.28);

  const shutterMat = new T.MeshStandardMaterial({
    color: far ? 0x46525c : 0xffffff,
    map: makeShutterTex(),
    roughness: 0.52,
    metalness: 0.26,
  });

  const orangeAccentMat = new T.MeshStandardMaterial({
    color: 0xcf5d32,
    roughness: 0.46,
    metalness: 0.16,
  });
  hk.weathered(orangeAccentMat, 0.8, 3.0);

  // ALL glass materials use open-sky-and-sea reflection (ZERO fake skyscraper silhouettes!)
  const curtainMat = new T.MeshStandardMaterial({
    color: far ? 0x2b3a44 : 0xffffff,
    map: curtainTex,
    emissive: new T.Color(0x000000),
    emissiveMap: curtainEmissiveTex,
    emissiveIntensity: 0.0,
    roughness: 0.14,
    metalness: 0.18,
    transparent: !far,
    opacity: far ? 1.0 : 0.90,
  });
  addOpenSkyGlass(curtainMat, "ktct-glass-curtain-v3", 0.17, [0.46, 0.54, 0.60]);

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
  addOpenSkyGlass(concourseGlassMat, "ktct-glass-concourse-v2", 0.16, [0.68, 0.74, 0.78]);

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

  // Dark charcoal-tinted translucent architectural glass over curved rooftop pergolas (02.jpg & 06.jpg — NOT pale baby-blue!)
  const pergolaGlassMat = new T.MeshStandardMaterial({
    color: 0x263138,
    roughness: 0.16,
    metalness: 0.18,
    transparent: !far,
    opacity: far ? 1.0 : 0.42,
    side: T.DoubleSide,
  });
  addOpenSkyGlass(pergolaGlassMat, "ktct-glass-pergola-v3", 0.16, [0.42, 0.48, 0.52]);

  // Warm-neutral clear low-iron balustrade glass (cancels cool sky bounce inside 32.jpg L2 promenade!)
  const balustradeGlassMat = new T.MeshStandardMaterial({
    color: 0xd0cdc6,
    roughness: 0.12,
    metalness: 0.14,
    transparent: !far,
    opacity: far ? 1.0 : 0.22,
    side: T.DoubleSide,
  });
  addOpenSkyGlass(balustradeGlassMat, "ktct-glass-balustrade-v4", 0.10, [0.90, 0.88, 0.84]);

  // Quay apron concrete with subtle basemap-blending tone in far tier & feathered NW/SE runway tips!
  const apronMat = new T.MeshStandardMaterial({
    color: far ? 0x626a70 : 0xffffff,
    map: apronTex,
    roughness: 0.88,
    metalness: 0.04,
    transparent: true,
    depthWrite: true,
  });
  hk.shader(apronMat, far ? "ktct-apron-far-fade-v1" : "ktct-apron-wear-v3", `
    vec2 p = hkPos.xz;
    float edgeFade = smoothstep((-498.0), (-458.0), p.x) * (1.0 - smoothstep(348.0, 362.0, p.x));
    ${far ? "" : `
    float w1 = (ktVal(p * 0.04) - 0.5) * 0.14 + (ktVal(p * 0.14) - 0.5) * 0.07;
    float edgeWear = mix(0.84, 1.0, smoothstep(32.5, 34.0, p.y)) * mix(1.0, 0.84, smoothstep(59.2, 61.1, p.y));
    float fw = max(length(fwidth(p)), 0.0001);
    float closeK = 1.0 - smoothstep(0.006, 0.045, fw);
    float grit = 1.0 + closeK * (ktVal(p * 28.0) - 0.5) * 0.10;
    outgoingLight *= (1.0 + w1) * edgeWear * grit;
    `}
    diffuseColor.a *= edgeFade;
  `, {}, GLSL_VALUE);

  const concreteMat = new T.MeshStandardMaterial({
    color: far ? 0x666d72 : 0x868986,
    roughness: 0.86,
    metalness: 0.04,
  });
  hk.weathered(concreteMat, 1.1, 3.2);

  // Subtle weathered asphalt/concrete edge for NE service strip (flushes & feathers smoothly into basemap!)
  const backApronMat = new T.MeshStandardMaterial({
    color: far ? 0x323b42 : 0x4e5459,
    roughness: 0.92,
    metalness: 0.03,
    transparent: true,
    depthWrite: false,
    polygonOffset: true,
    polygonOffsetFactor: -1,
  });
  hk.shader(backApronMat, far ? "ktct-back-apron-far-v1" : "ktct-back-apron-v1", `
    vec2 p = hkPos.xz;
    float fX = smoothstep((-260.0), (-234.0), p.x) * (1.0 - smoothstep(336.0, 366.0, p.x));
    float fZ = smoothstep((-62.0), (-41.0), p.y);
    ${far ? "" : `
    float n = 0.90 + 0.18 * ktVal(p * 0.25) + 0.08 * ktVal(p * 1.8);
    outgoingLight *= n;
    `}
    diffuseColor.a *= fX * fZ;
  `, {}, GLSL_VALUE);

  // Calm mid-dark weathered charcoal-grey flamed granite park pavers (02.jpg, 06.jpg, 10.jpg, 33.jpg — calm dark paving contrasting lush green planting!)
  const parkPaveMat = streetProps
    ? streetProps.paving(0x5c6166, [0.95, 0.65], 1)
    : new T.MeshStandardMaterial({
        color: far ? 0x60666c : 0xffffff,
        map: parkPaveTex,
        roughness: 0.84,
        metalness: 0.04,
      });

  // Seamless natural sunlit olive-green Hong Kong rooftop park lawn with crisp tactile mown grass-blade micro-texture (34.jpg, 01.jpg, 33.jpg!)
  // Calibrated chroma (~46) & fine blade tuft grain (~5.5) matching 34.jpg swatch!
  const lawnMat = new T.MeshStandardMaterial({
    color: 0x6b7f45,
    roughness: 0.95,
    metalness: 0.01,
  });
  if (!far) {
    hk.shader(lawnMat, "ktct-lawn-v6", `
      vec2 p = hkPos.xz;
      float fw = max(length(fwidth(p)), 0.0001);
      float closeK = 1.0 - smoothstep(0.010, 0.20, fw);
      float midK = 1.0 - smoothstep(0.04, 0.42, fw);
      // Multi-octave organic sun/shade mottling + crisp grass blade tuft grain (matches 34.jpg texture!)
      float n1 = ktVal(p * 0.08);
      float n2 = ktVal(p * 0.32 + vec2(7.3, 4.1));
      float n3 = ktVal(p * 2.2 + vec2(2.7, 9.4));
      float n4 = ktVal(p * 10.5 + vec2(1.4, 5.2));
      float n5 = ktVal(p * 28.0 + vec2(8.1, 3.3));
      float n6 = ktHash(floor(p * 34.0)) - 0.5;
      float mow = sin(p.x * 0.65 + p.y * 0.10) * 0.040;
      float blade = (n3 - 0.5) * 0.28 * midK + (n4 - 0.5) * 0.44 * closeK + (n5 - 0.5) * 0.52 * closeK + n6 * 0.48 * closeK;
      vec3 deepOlive = vec3(0.76, 0.84, 0.66);
      vec3 warmOlive = vec3(1.12, 1.10, 0.84);
      float sunAmt = clamp(0.24 + 0.42 * n1 + 0.24 * n2 + 0.18 * (n4 - 0.5) * closeK, 0.0, 1.0);
      vec3 tint = mix(deepOlive, warmOlive, sunAmt);
      outgoingLight *= tint * clamp(1.0 + mow + blade, 0.45, 1.55);
    `, {}, GLSL_VALUE);
  }

  // Deep dark reflective slate-green Water Garden pool (02.jpg — rich dark water, NOT bright sky-blue!)
  const waterPoolMat = new T.MeshStandardMaterial({
    color: 0x0e2226,
    roughness: 0.12,
    metalness: 0.26,
  });
  addOpenSkyGlass(waterPoolMat, "ktct-pool-v3", 0.16, [0.36, 0.44, 0.46]);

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
  // Core G/F + L1 body east of NW portal, ending cleanly at x=268.0 where the continuous dark smoked-glass SE end block begins!
  // Keeps z=-22.0 100% solid at x=-212.0 -> Spatial Probe #1 hits at exact 58.0m!
  const gfCore = new T.Mesh(new T.BoxGeometry(480.0, Y_L1 + 0.30, 58.84), [
    darkPodiumMat, darkPodiumMat, darkPodiumMat, darkPodiumMat, swConcreteWallMat, darkPodiumMat,
  ]);
  gfCore.position.set(28.0, (Y_L1 - 0.30) * 0.5, 3.28); // spans x=-212..+268, z=-26.14..+32.70!
  podium.add(gfCore);

  // SW ground floor pier behind "啟德郵輪碼頭" sign wall (z=-10.8..+3.5) + DEEP OPEN COLUMNED RIGHT LOADING BAY (z=+3.5..+24.5, exact 03.jpg right!)
  const gfSwPortal = new T.Mesh(new T.BoxGeometry(40.5, Y_L1 + 0.30, 14.3), [
    darkPodiumMat, nwDarkCharcoalMat, darkPodiumMat, darkPodiumMat, darkPodiumMat, darkPodiumMat,
  ]);
  gfSwPortal.position.set(-232.25, (Y_L1 - 0.30) * 0.5, -3.65); // z=-10.8..+3.5
  const gfRightBayBack = new T.Mesh(new T.BoxGeometry(12.0, Y_L1 + 0.30, 29.2), darkPodiumMat);
  gfRightBayBack.position.set(-218.0, (Y_L1 - 0.30) * 0.5, 18.1); // recessed deep inside open right bay (x=-224..-212)
  const gfRightBaySwWall = new T.Mesh(new T.BoxGeometry(28.5, Y_L1 + 0.30, 8.2), [
    darkPodiumMat, darkPodiumMat, darkPodiumMat, darkPodiumMat, swConcreteWallMat, darkPodiumMat,
  ]);
  gfRightBaySwWall.position.set(-238.25, (Y_L1 - 0.30) * 0.5, 28.6); // flush SW berth face (z=+24.5..+32.7)
  // Solid opaque ground floor slab underneath open right loading bay (z=+3.5..+24.5, x=-253..-224 -> zero site no-floor gap!)
  const gfRightBayFloor = new T.Mesh(new T.BoxGeometry(30.0, 0.14, 21.6), concreteMat);
  gfRightBayFloor.position.set(-238.5, 0.00, 14.0);
  // Warm interior ceiling lights & cylindrical columns inside open right loading bay (03.jpg right!)
  const gfRightBayCols = [];
  for (const cx of [-251.5, -238.5]) {
    gfRightBayCols.push({ x: cx, y: 2.8, z: 7.5, sx: 1.15, sy: 5.6, sz: 1.15 });
    gfRightBayCols.push({ x: cx, y: 2.8, z: 16.5, sx: 1.15, sy: 5.6, sz: 1.15 });
  }
  addInst(podium, new T.CylinderGeometry(0.5, 0.5, 1, 14), concreteMat, gfRightBayCols, true);
  podium.add(gfSwPortal, gfRightBayBack, gfRightBaySwWall, gfRightBayFloor);

  // NE entrance portal flank wall / pillar (z=-37.64..-33.2, x=-252.5..-212) leaving clean 22.4m-wide portal opening!
  const gfNePortal = new T.Mesh(new T.BoxGeometry(40.5, Y_L1 + 0.30, 4.44), darkPodiumMat);
  gfNePortal.position.set(-232.25, (Y_L1 - 0.30) * 0.5, -35.42);
  podium.add(gfNePortal);

  // Level 1 podium deck & core recessed 11.5m on NE side east of x=-210, flush at NW entrance (-252.5..-210)
  // NW face (-X, index 1) uses matte dark charcoal metal cladding (05.jpg & 03.jpg!), keeping NE east face slate blue-grey (14.jpg!)
  const l1NwHead = new T.Mesh(new T.BoxGeometry(42.5, 5.8, 70.1), [
    darkPodiumMat, nwDarkCharcoalMat, darkPodiumMat, darkPodiumMat, darkPodiumMat, darkPodiumMat,
  ]);
  l1NwHead.position.set(-231.25, Y_L1 + 2.9, Z_MID);
  const l1MainCore = new T.Mesh(new T.BoxGeometry(478.0, 5.8, 58.6), darkPodiumMat);
  l1MainCore.position.set(29.0, Y_L1 + 2.9, 3.28); // spans x=-210..+268, recessed z=-26.02 on NE, flush +32.58 on SW!
  // Continuous structural L2 soffit overhang over deep NE drive-through galleries (x=-212..+311, inset cleanly from tower faces -> zero flicker!)
  const l2GallerySoffit = new T.Mesh(new T.BoxGeometry(523.0, 0.95, 11.2), darkPodiumMat);
  l2GallerySoffit.position.set(49.5, Y_L2 - 0.48, Z_NE + 5.74); // z=-37.50..-26.30, y=10.645..11.595!
  podium.add(l1NwHead, l1MainCore, l2GallerySoffit);

  // Crisp light-silver horizontal fascia bands along main body (stopping cleanly at x=268.0 before the sleek dark-glass SE end!)
  const fasciaL1Sw = new T.Mesh(new T.BoxGeometry(520.6, 0.85, 0.85), corniceSilverMat);
  fasciaL1Sw.position.set(7.7, Y_L1 + 0.14, Z_SW + 0.15);
  const fasciaL2Sw = new T.Mesh(new T.BoxGeometry(520.8, 0.78, 0.90), corniceSilverMat);
  fasciaL2Sw.position.set(7.8, Y_L2 - 0.15, Z_SW + 0.18);
  const fasciaL2Ne = new T.Mesh(new T.BoxGeometry(564.0, 0.72, 0.85), corniceSilverMat);
  fasciaL2Ne.position.set(29.5, Y_L2 - 0.15, Z_NE - 0.15);
  podium.add(fasciaL1Sw, fasciaL2Sw, fasciaL2Ne);

  // Level 1 tinted ribbon glazing along main SW body (x=-252..+268; SE end x=268..354 uses continuous dark smoked glass!)
  const l1GlassSw = new T.Mesh(new T.BoxGeometry(519.6, 3.3, 0.25), curtainMat);
  l1GlassSw.position.set(8.0, 8.75, Z_SW + 0.02);
  podium.add(l1GlassSw);

  // SW Ground-Floor Dark Blue-Grey Architectural Bays: varied recessed dark-slate loading bays, dark horizontal louver bands,
  // and recessed glazed gangway access lobbies (clean Z & Y separation -> ZERO z-fighting!)
  const swLouverTex = far ? null : hk.canvas(256, 128, (c, w, h) => {
    c.fillStyle = "#161d24";
    c.fillRect(0, 0, w, h);
    for (let y = 0; y < h; y += 6) {
      c.fillStyle = "#485662";
      c.fillRect(0, y, w, 2.2);
    }
    c.strokeStyle = "#263038";
    c.lineWidth = 4;
    for (let x = 0; x <= w; x += 64) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, h); c.stroke(); }
  });
  const swLouverMat = new T.MeshStandardMaterial({
    color: far ? 0x263038 : 0xffffff,
    map: swLouverTex,
    roughness: 0.50,
    metalness: 0.34,
  });
  const swRecessVoidMat = new T.MeshStandardMaterial({ color: 0x161d24, roughness: 0.88, metalness: 0.12 });

  const shutterList = [];
  const shutterFrameList = [];
  const swPilasterList = [];
  const swLouverList = [];
  const swGlazeBayList = [];
  for (let i = 0; i < 44; i++) {
    const x = -238.0 + i * 11.2;
    if (x > 256.0) break;
    // Deep structural dark blue-grey metallic piers between bays
    swPilasterList.push({ x: x - 5.6, y: 2.88, z: Z_SW + 0.24, sx: 1.75, sy: 5.76, sz: 0.44 });
    const nearPbb = PBB_XS.some(px => Math.abs(px - x) < 9.0);
    if (nearPbb) {
      // Deep recessed glazed boarding-bridge ground lobby + upper architectural intake louver transom
      shutterFrameList.push({ x, y: 2.65, z: Z_SW + 0.04, sx: 7.4, sy: 5.1, sz: 0.06 });
      swGlazeBayList.push({ x, y: 2.00, z: Z_SW + 0.14, sx: 6.8, sy: 3.4, sz: 0.08 });
      swLouverList.push({ x, y: 4.55, z: Z_SW + 0.14, sx: 7.2, sy: 1.15, sz: 0.08 });
    } else if (i % 3 === 1) {
      // Wide architectural dark horizontal mechanical louver bay (breaks up door repetition!)
      shutterFrameList.push({ x, y: 3.15, z: Z_SW + 0.04, sx: 8.2, sy: 3.15, sz: 0.06 });
      swLouverList.push({ x, y: 3.15, z: Z_SW + 0.14, sx: 7.8, sy: 2.85, sz: 0.08 });
    } else if (i % 5 === 0) {
      // Deeply recessed dark shadow service opening with paired personnel doorway & side louver grille
      shutterFrameList.push({ x: x - 1.2, y: 2.40, z: Z_SW + 0.04, sx: 5.8, sy: 4.7, sz: 0.06 });
      swLouverList.push({ x: x + 2.6, y: 3.25, z: Z_SW + 0.14, sx: 2.8, sy: 2.6, sz: 0.08 });
    } else {
      // Deep dark reveal surround + dark-slate corrugated baggage shutter + upper dark louver band!
      shutterFrameList.push({ x, y: 2.45, z: Z_SW + 0.04, sx: 5.6, sy: 4.85, sz: 0.06 });
      shutterList.push({ x, y: 2.08, z: Z_SW + 0.14, sx: 4.9, sy: 3.85, sz: 0.08 });
      swLouverList.push({ x, y: 4.65, z: Z_SW + 0.14, sx: 5.6, sy: 0.90, sz: 0.08 });
    }
  }
  addInst(podium, new T.BoxGeometry(1, 1, 1), darkPodiumMat, swPilasterList, true);
  addInst(podium, new T.BoxGeometry(1, 1, 1), swRecessVoidMat, shutterFrameList, false);
  addInst(podium, new T.BoxGeometry(1, 1, 1), shutterMat, shutterList, false);
  addInst(podium, new T.BoxGeometry(1, 1, 1), swLouverMat, swLouverList, false);
  addInst(podium, new T.BoxGeometry(1, 1, 1), curtainMat, swGlazeBayList, false);

  // NE Landside Core Towers, Cantilevered Dark Mechanical Louver Boxes & Deep Recessed 2-Storey Drive-Through Galleries (14.jpg & 36.jpg!)
  const neTowerXs = [-204, -146, -88, -30, 28, 86, 144, 202, 260, 304];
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
  const neGalFloor = new T.Mesh(new T.BoxGeometry(523.0, 0.12, 11.2), neGalFloorMat);
  neGalFloor.position.set(49.5, 0.00, Z_NE + 5.74); // top y=0.06, z=-37.50..-26.30 (cleanly separated from neTowerList & gfCore!)
  podium.add(neGalFloor);

  const warmNeGlowMat = new T.MeshStandardMaterial({
    color: 0xffdea0,
    emissive: new T.Color(0xffb85c),
    emissiveIntensity: 0.95,
    roughness: 0.3,
  });
  const whiteRampMat = new T.MeshStandardMaterial({
    color: 0x767c80,
    roughness: 0.78,
    metalness: 0.06,
  });
  hk.weathered(whiteRampMat, 0.7, 3.0);
  const neGalColMat = new T.MeshStandardMaterial({
    color: 0x62686d,
    roughness: 0.86,
    metalness: 0.05,
  });
  hk.weathered(neGalColMat, 0.9, 3.0);

  for (let idx = 0; idx < neTowerXs.length; idx++) {
    const tx = neTowerXs[idx];
    const tw = idx === neTowerXs.length - 1 ? 14.0 : 15.0;
    // Bold full-height dark blue-grey core tower bridging cleanly to z=Z_NE (-37.64), strictly between neGalFloor (0.06) & l2GallerySoffit (10.645)!
    neTowerList.push({ x: tx, y: 5.36, z: Z_NE + 5.70, sx: tw, sy: 10.48, sz: 11.40 });
    if (idx < neTowerXs.length - 1) {
      const nextX = neTowerXs[idx + 1];
      const gap = nextX - tx - tw;
      const midX = (tx + nextX) * 0.5;
      // Cantilevered upper dark mechanical louver box projecting cleanly off tower into gallery (14.jpg center-left!)
      if (gap > 20) {
        neCantileverBoxList.push({ x: tx + tw * 0.5 + 3.4, y: 8.35, z: Z_NE + 2.2, sx: 6.4, sy: 4.4, sz: 5.6 });
      }
      // Deeply recessed 2-storey open drive-through gallery between towers!
      if (gap > 14) {
        // Curved-bullnose pale concrete L1 ramp/balcony deck recessed inside gallery (14.jpg center, inset 0.1m from tower sides -> zero flicker!)
        neRampDeckList.push({ x: midX, y: 5.75, z: Z_NE + 8.0, sx: gap - 0.2, sy: 1.25, sz: 6.4 });
        neRampBullnoseList.push({ x: midX, y: 5.75, z: Z_NE + 4.85, rz: Math.PI / 2, sx: 1.28, sy: gap - 0.2, sz: 1.28 });
        // Dark steel handrail riding atop the balcony edge (14.jpg!)
        neRampRailList.push({ x: midX, y: 6.95, z: Z_NE + 4.85, sx: gap - 0.4, sy: 0.10, sz: 0.10 });
        neRampRailList.push({ x: midX, y: 6.65, z: Z_NE + 4.85, sx: gap - 0.4, sy: 0.06, sz: 0.06 });
        // Deep recessed concrete columns & warm amber ceiling lights glowing inside shadowed gallery (14.jpg!)
        const nCol = Math.max(1, Math.floor(gap / 14));
        for (let k = 1; k <= nCol; k++) {
          const cx = tx + tw * 0.5 + (gap * k) / (nCol + 1);
          neGalleryColList.push({ x: cx, y: 5.36, z: Z_NE + 5.6, sx: 1.35, sy: 10.48, sz: 1.35 });
          neGalleryBaseList.push({ x: cx, y: 0.38, z: Z_NE + 5.6, sx: 1.62, sy: 0.52, sz: 1.62 });
          neGalleryLightList.push({ x: cx - 3.5, y: 4.85, z: Z_NE + 7.4, sx: 2.2, sy: 0.18, sz: 0.45 });
          neGalleryLightList.push({ x: cx + 3.5, y: 10.40, z: Z_NE + 5.8, sx: 2.2, sy: 0.18, sz: 0.45 });
        }
      }
    }
  }
  addInst(podium, new T.BoxGeometry(1, 1, 1), darkPodiumMat, neTowerList, true);
  addInst(podium, new T.BoxGeometry(1, 1, 1), darkPodiumMat, neCantileverBoxList, true);
  addInst(podium, new T.BoxGeometry(1, 1, 1), whiteRampMat, neRampDeckList, true);
  addInst(podium, new T.CylinderGeometry(0.5, 0.5, 1, 12), whiteRampMat, neRampBullnoseList, false);
  addInst(podium, new T.BoxGeometry(1, 1, 1), darkTrimMat, neRampRailList, false);
  addInst(podium, new T.BoxGeometry(1, 1, 1), neGalColMat, neGalleryColList, true);
  addInst(podium, new T.BoxGeometry(1, 1, 1), darkTrimMat, neGalleryBaseList, false);
  addInst(podium, new T.BoxGeometry(1, 1, 1), warmNeGlowMat, neGalleryLightList, false);

  // =========================================================================
  // 4. LEVEL 2 SETBACK CONCOURSE HALLS (y=11.6..18.6m) + OPEN PERIMETER PROMENADES!
  // =========================================================================
  // Large smooth neutral light-grey opaque architectural aluminum composite panels along L2 promenade wall (32.jpg — L~65 matching photo!)
  const l2InnerWallTex = far ? null : hk.canvas(512, 384, (c, w, h) => {
    c.fillStyle = "#e0ddd6";
    c.fillRect(0, 0, w, h);
    const r = hk.rng(201606);
    const rows = 3, cols = 4;
    const cw = w / cols, ch = h / rows;
    for (let j = 0; j < rows; j++) {
      for (let i = 0; i < cols; i++) {
        const v = 222 + Math.floor((r() - 0.5) * 10);
        c.fillStyle = `rgb(${v + 1},${v},${v - 3})`;
        c.fillRect(i * cw + 2, j * ch + 2, cw - 4, ch - 4);
      }
    }
    c.strokeStyle = "rgba(62,59,55,0.56)";
    c.lineWidth = 2.4;
    for (let j = 0; j <= rows; j++) { c.beginPath(); c.moveTo(0, j * ch); c.lineTo(w, j * ch); c.stroke(); }
    for (let i = 0; i <= cols; i++) { c.beginPath(); c.moveTo(i * cw, 0); c.lineTo(i * cw, h); c.stroke(); }
  });
  if (l2InnerWallTex) {
    l2InnerWallTex.wrapS = l2InnerWallTex.wrapT = T.RepeatWrapping;
    l2InnerWallTex.repeat.set(36, 1);
  }
  const l2InnerWallMat = new T.MeshStandardMaterial({
    color: far ? 0xdcd9d2 : 0xffffff,
    map: l2InnerWallTex,
    roughness: 0.42,
    metalness: 0.14,
  });

  // Dark warm-neutral recessed structural plenum tucked above the opaque light-grey L2 promenade wall (exact 32.jpg top-right!)
  const l2UpperShadowMat = new T.MeshStandardMaterial({
    color: 0x262422,
    roughness: 0.88,
    metalness: 0.06,
  });

  // NOTE: L2 inner wall sits at z = Z_MID ± 24.75 -> SW face at z = +22.455 (Probe #2 hits at 34.5 - 22.455 = 12.045m inside [11.0..13.5]!)
  // Split into SW and NE side walls so Waiting Hall B interior (17.jpg) stays genuinely hollow inside!
  if (far) {
    const l2LowerWall = new T.Mesh(new T.BoxGeometry(536.0, 4.6, 49.6), l2InnerWallMat);
    l2LowerWall.position.set(45.0, Y_L2 + 2.3, Z_MID);
    const l2Core = new T.Mesh(new T.BoxGeometry(536.0, 2.4, 48.2), l2UpperShadowMat);
    l2Core.position.set(45.0, Y_L2 + 5.8, Z_MID);
    podium.add(l2LowerWall, l2Core);
  } else {
    for (const sgn of [-1, 1]) {
      const zFace = Z_MID + sgn * 24.75;
      if (sgn > 0) {
        // SW (+Z) opaque light neutral-grey architectural panel wall (y=11.6..16.1, exact 32.jpg right & covers Probe #2 at x=50.95, y=14.2!)
        const lw = new T.Mesh(new T.BoxGeometry(526.0, 4.50, 0.35), l2InnerWallMat);
        lw.position.set(40.0, Y_L2 + 2.25, zFace);
        const ug = new T.Mesh(new T.BoxGeometry(526.0, 2.50, 0.24), l2UpperShadowMat);
        ug.position.set(40.0, Y_L2 + 5.75, Z_MID + sgn * 23.95);
        podium.add(lw, ug);
      } else {
        // NE (-Z) wall split cleanly around Waiting Hall B (x=-156..-30) so Hall B has full-height transparent glass revealing the triangular arcade (17.jpg!)
        for (const [wx0, wx1] of [[-223.0, -156.0], [-30.0, 303.0]]) {
          const wLen = wx1 - wx0, wCx = (wx0 + wx1) * 0.5;
          const lw = new T.Mesh(new T.BoxGeometry(wLen, 4.50, 0.35), l2InnerWallMat);
          lw.position.set(wCx, Y_L2 + 2.25, zFace);
          const ug = new T.Mesh(new T.BoxGeometry(wLen, 2.50, 0.24), l2UpperShadowMat);
          ug.position.set(wCx, Y_L2 + 5.75, Z_MID + sgn * 23.95);
          podium.add(lw, ug);
        }
      }
    }
    // End walls enclosing Hall B & Hall A ends (dark charcoal on NW end so open terrace vault reads sleek like 05.jpg!)
    const endW = new T.Mesh(new T.BoxGeometry(0.35, 6.8, 49.6), nwDarkCharcoalMat);
    endW.position.set(-223.0, Y_L2 + 3.4, Z_MID);
    const endE = new T.Mesh(new T.BoxGeometry(0.35, 6.8, 49.6), darkPodiumMat);
    endE.position.set(303.0, Y_L2 + 3.4, Z_MID);
    podium.add(endW, endE);
  }

  // Open-air Level 2 perimeter promenade floor slabs (y=11.6m): Cool-neutral charcoal flamed granite (32.jpg #454950!)
  const promFloorMat = streetProps
    ? streetProps.paving(0x4b4e54, [0.85, 0.85], 0)
    : new T.MeshStandardMaterial({ color: 0x4b4e54, roughness: 0.84, metalness: 0.04 });
  const promDeck = new T.Mesh(new T.BoxGeometry(604.0, 0.35, 69.8), promFloorMat);
  promDeck.position.set(50.8, Y_L2 + 0.16, Z_MID);
  podium.add(promDeck);

  // Rooftop Park Structural Deck Slab (y=18.6m):
  // NW edge starts cleanly at x=-230 so open sky shines cleanly under the thick tubular NW entrance arch (05.jpg!)
  // In close tiers: split around the 4 Atrium openings (ATRIUM_XS) so genuine 7m-deep sunken open atrium wells exist (10/11/12/35.jpg)!
  if (far) {
    const roofDeck = new T.Mesh(new T.BoxGeometry(543.0, 0.72, 52.0), parkPaveMat);
    roofDeck.position.set(41.5, Y_ROOF - 0.36, Z_MID);
    roof.add(roofDeck);
  } else {
    // Deck spans from x=-230 to x=+313, width 52.0m (z = Z_MID ± 26.0)
    // Open rectangular atrium wells at each ax in ATRIUM_XS: width 15.6m along X, depth 13.6m along Z (Z_MID ± 6.8)
    const deckSegs = [
      [-230.0, -172.8],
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

  const seCurtainMat = new T.MeshStandardMaterial({
    color: 0x131c23,
    roughness: 0.08,
    metalness: 0.18,
  });
  if (far && clad) {
    clad.glass(seCurtainMat, {
      sky: "#283742", town: "#090e12", up: "#121a20",
      mirror: 0.34, pane: [2.2, 5.4], joint: 16, line: "#687a87", tilt: 0.45, bow: 0.55,
    });
  }

  // Structural dark interior backing strictly recessed behind the SE continuous glass curtain walls (ZERO flicker, ZERO corner/floor cracks!)
  // L1 west backing (x=268.0..312.0, y=5.65..11.45) cleanly meets seEndL1Core; G/F recessed colonnade runs continuously x=268.0..351.58!
  const seEndBackingA = new T.Mesh(new T.BoxGeometry(44.0, 5.80, 57.6), darkPodiumMat);
  seEndBackingA.position.set(290.0, 8.55, 3.20); // x=268.0..312.0, y=5.65..11.45, z=-25.6..+32.0
  // Recessed G/F SE colonnade cores grounded below y=0 (y=-0.06..5.65) and cleanly meeting all 3 glass faces with >=3cm separation!
  const seEndGfCoreWest = new T.Mesh(new T.BoxGeometry(43.6, 5.71, 56.1), darkPodiumMat);
  seEndGfCoreWest.position.set(289.8, 2.795, 2.45); // x=268.0..311.6, z=-25.6..+30.50
  const seEndGfCore = new T.Mesh(new T.BoxGeometry(39.98, 5.71, 65.92), darkPodiumMat);
  seEndGfCore.position.set(331.59, 2.795, -2.46); // x=311.6..351.58, z=-35.42..+30.50
  // Solid opaque ground floor slabs underneath entire recessed SE colonnade overhang (top y=-0.02 -> 3.5cm under apronTop y=+0.015: ZERO flicker, ZERO gaps at z=31.9!)
  const seColonnadeFloor = new T.Mesh(new T.BoxGeometry(43.45, 0.06, 70.50), neGalFloorMat);
  seColonnadeFloor.position.set(332.775, -0.05, -2.35); // x=311.05..354.50, z=-37.60..+32.90
  const seColonnadeFloorSw = new T.Mesh(new T.BoxGeometry(43.10, 0.06, 3.30), neGalFloorMat);
  seColonnadeFloorSw.position.set(289.50, -0.05, 31.25); // x=267.95..311.05, z=29.60..32.90
  // L1 interior backing inset 0.55m behind flush L1 glass
  const seEndL1Core = new T.Mesh(new T.BoxGeometry(41.2, 5.80, 69.0), darkPodiumMat);
  seEndL1Core.position.set(332.6, 8.55, Z_MID); // x=312.0..353.2, z=-36.97..+32.03
  // Flush L2 SE viewing hall backing inset behind flush L2 glass (starts x=306 where rising prow clears y=18.2!)
  const seBaseCoreB = new T.Mesh(new T.BoxGeometry(47.2, 6.0, 67.2), darkPodiumMat);
  seBaseCoreB.position.set(329.6, Y_L2 + 3.20, Z_MID); // x=306.0..353.2, z=-36.07..+31.13
  podium.add(seEndBackingA, seEndGfCoreWest, seEndGfCore, seColonnadeFloor, seColonnadeFloorSw, seEndL1Core, seBaseCoreB);

  // Tapered glazed throat wedge closing the curved gap under the rising SE prow arch (x=286..307, ZERO black C-shaped notch in 29/37.jpg!)
  const seThroatShape = new T.Shape();
  seThroatShape.moveTo(286.0, 11.95);
  seThroatShape.lineTo(307.2, 11.95);
  seThroatShape.lineTo(307.2, 18.08);
  seThroatShape.quadraticCurveTo(298.5, 15.8, 286.0, 12.15);
  seThroatShape.closePath();
  const seThroatGeo = new T.ExtrudeGeometry(seThroatShape, { depth: 0.14, bevelEnabled: false });
  seThroatGeo.translate(0, 0, -0.07);
  const seThroatBackGeo = new T.ExtrudeGeometry(seThroatShape, { depth: 66.8, bevelEnabled: false });
  seThroatBackGeo.translate(0, 0, -33.4);
  const seThroatBack = new T.Mesh(seThroatBackGeo, darkPodiumMat);
  seThroatBack.position.set(0, 0, Z_MID);
  const seThroatSw = new T.Mesh(seThroatGeo, seCurtainMat);
  seThroatSw.position.set(0, 0, Z_MID + 34.35);
  const seThroatNe = new T.Mesh(seThroatGeo, seCurtainMat);
  seThroatNe.position.set(0, 0, Z_MID - 34.35);
  podium.add(seThroatBack, seThroatSw, seThroatNe);

  // Individual non-instanced reflective blue-grey glass curtain planes so HK_PROPS.rooms computes exact per-panel room axes!
  const seGlassSpecs = [
    // G/F recessed dark glass colonnade walls (y=-0.04..5.62, mitered tight at corners & sunk cleanly into floor slab -> ZERO cracks!)
    [309.815, 2.79, Z_SW - 2.10, 83.63, 5.66, 0.14],
    [351.70,  2.79, Z_MID,        0.14, 5.66, 66.28],
    [331.565, 2.79, Z_NE + 2.10, 40.13, 5.66, 0.14],
    // L1 continuous flush gleaming reflective glass (y=5.92..11.24, framing cleanly between prominent light-silver fascias!)
    [311.06, 8.58, Z_SW + 0.04, 86.12, 5.32, 0.14],
    [354.14, 8.58, Z_MID,       0.14,  5.32, 70.36],
    [333.06, 8.58, Z_NE - 0.04, 42.12, 5.32, 0.14],
    // L2 continuous flush gleaming reflective glass (y=12.00..18.08, seamlessly continuing from glazed throat wedge at x=307!)
    [330.60, 15.04, Z_MID + 34.45, 47.2, 6.08, 0.14],
    [354.14, 15.04, Z_MID,         0.14, 6.08, 68.84],
    [330.60, 15.04, Z_MID - 34.45, 47.2, 6.08, 0.14],
  ];
  for (const [gx, gy, gz, gsx, gsy, gsz] of seGlassSpecs) {
    const pane = new T.Mesh(new T.BoxGeometry(gsx, gsy, gsz), seCurtainMat);
    pane.position.set(gx, gy, gz);
    podium.add(pane);
  }
  // Recessed G/F shadowed soffit underside + slender perimeter colonnade piers grounded solidly on y=0 (29.jpg & 37.jpg!)
  const seGfSoffitSw = new T.Mesh(new T.BoxGeometry(86.0, 0.24, 2.5), darkTrimMat);
  seGfSoffitSw.position.set(311.0, 5.56, Z_SW - 1.15);
  const seGfSoffitSe = new T.Mesh(new T.BoxGeometry(2.6, 0.24, 70.4), darkTrimMat);
  seGfSoffitSe.position.set(352.9, 5.56, Z_MID);
  const seGfSoffitNe = new T.Mesh(new T.BoxGeometry(42.2, 0.24, 2.5), darkTrimMat);
  seGfSoffitNe.position.set(333.0, 5.56, Z_NE + 1.15);
  podium.add(seGfSoffitSw, seGfSoffitSe, seGfSoffitNe);

  const seColList = [];
  for (let i = 0; i <= 6; i++) {
    const x = 276.0 + (i / 6) * (353.35 - 276.0);
    seColList.push({ x, y: 2.79, z: Z_SW - 0.65, sx: 0.68, sy: 5.66, sz: 0.68 });
  }
  for (let i = 0; i < 6; i++) {
    const z = (Z_NE + 0.65) + (i / 6) * ((Z_SW - 0.65) - (Z_NE + 0.65));
    seColList.push({ x: 353.35, y: 2.79, z, sx: 0.68, sy: 5.66, sz: 0.68 });
  }
  addInst(podium, new T.BoxGeometry(1, 1, 1), darkTrimMat, seColList, true);

  // Prominent protruding LIGHT-SILVER architectural horizontal fascias & roof parapet framing the SE glass curtain walls (29.jpg & 37.jpg!)
  const seSilverFasciaList = [];
  // G/F–L1 silver slab fascia (y=5.66, matching fasciaL1Sw seamlessly!)
  seSilverFasciaList.push({ x: 311.06, y: 5.66, z: Z_SW + 0.16, sx: 86.44, sy: 0.56, sz: 0.52 });
  seSilverFasciaList.push({ x: 354.26, y: 5.66, z: Z_MID,       sx: 0.52,  sy: 0.56, sz: 70.84 });
  seSilverFasciaList.push({ x: 333.06, y: 5.66, z: Z_NE - 0.16, sx: 42.44, sy: 0.56, sz: 0.52 });
  // PROMINENT protruding light-silver mid-level horizontal fascia/eyebrow band at y=11.62 (exact 29.jpg & 37.jpg!)
  seSilverFasciaList.push({ x: 311.06, y: 11.62, z: Z_SW + 0.44, sx: 86.94, sy: 0.78, sz: 1.04 });
  seSilverFasciaList.push({ x: 354.54, y: 11.62, z: Z_MID,       sx: 1.04,  sy: 0.78, sz: 71.40 });
  seSilverFasciaList.push({ x: 333.06, y: 11.62, z: Z_NE - 0.44, sx: 42.94, sy: 0.78, sz: 1.04 });
  // Crisp light-silver roof parapet fascia capping the L2 SE viewing deck (y=18.36, 29.jpg & 37.jpg!)
  seSilverFasciaList.push({ x: 330.6,  y: 18.36, z: Z_MID + 34.56, sx: 47.6, sy: 0.62, sz: 0.42 });
  seSilverFasciaList.push({ x: 354.26, y: 18.36, z: Z_MID,         sx: 0.42, sy: 0.62, sz: 69.54 });
  seSilverFasciaList.push({ x: 330.6,  y: 18.36, z: Z_MID - 34.56, sx: 47.6, sy: 0.62, sz: 0.42 });
  addInst(podium, new T.BoxGeometry(1, 1, 1), corniceSilverMat, seSilverFasciaList, false);

  const seDeck = new T.Mesh(new T.BoxGeometry(40.4, 0.72, 68.0), parkPaveMat);
  seDeck.position.set(333.6, Y_ROOF - 0.36, Z_MID);
  roof.add(seDeck);

  // =========================================================================
  // 5. NW 224m LOWER SERVICE / BERTH WING (x=[-476.8..-252.5], z=[+13.5..+32.7])
  //    CRITICAL (03.jpg & 05.jpg): Keep z=+3.5..+13.5 right beside "啟德郵輪碼頭" sign OPEN (no grass viaduct blocking 03.jpg!)
  //    The open columned vehicle entrance sits cleanly flush under the continuous sweeping light-grey entrance fascia!
  // =========================================================================
  const nwWallMat = new T.MeshStandardMaterial({
    color: far ? 0x9aa2a8 : 0xffffff,
    map: silverTex,
    roughness: 0.52,
    metalness: 0.22,
  });
  hk.weathered(nwWallMat, 1.0, 4.0);

  // Open loading-bay upper deck tucked strictly along SW Berth 1 alignment (z=+13.5..+32.7, zero foreground viaduct blocking 03.jpg!)
  const nwBayUpper = new T.Mesh(new T.BoxGeometry(33.5, 3.6, 19.2), [
    nwDarkCharcoalMat, nwDarkCharcoalMat, concreteMat, concreteMat, darkPodiumMat, nwDarkCharcoalMat,
  ]);
  nwBayUpper.position.set(-269.25, 7.6, 23.1);
  // Continuous sleek light-grey fascia strip along open loading-bay front matching nwHeroFascia seamlessly (03.jpg right!)
  const nwBayFascia = new T.Mesh(new T.BoxGeometry(33.6, 2.25, 0.35), corniceSilverMat);
  nwBayFascia.position.set(-269.25, 6.72, 13.45);
  // Shaded recessed back wall inside open loading bay (z=+24.5..+32.7, visible deep behind trucks in 03.jpg!)
  const nwBayBack = new T.Mesh(new T.BoxGeometry(33.5, 5.8, 8.2), swConcreteWallMat);
  nwBayBack.position.set(-269.25, 2.9, 28.6);
  // Clean circular light-grey concrete columns supporting open loading bay (03.jpg right!)
  const nwOpenCols = [];
  for (const cx of [-256.0, -269.0, -282.0]) {
    nwOpenCols.push({ x: cx, y: 2.8, z: 14.4, sx: 1.15, sy: 5.6, sz: 1.15 });
    nwOpenCols.push({ x: cx, y: 2.8, z: 21.6, sx: 1.15, sy: 5.6, sz: 1.15 });
  }
  addInst(podium, new T.CylinderGeometry(0.5, 0.5, 1, 14), concreteMat, nwOpenCols, true);
  podium.add(nwBayUpper, nwBayFascia, nwBayBack);

  // Enclosed western portion of NW wing (grounded -0.15m below y=0 -> ZERO cracks at x=-478!)
  const nwWingA = new T.Mesh(new T.BoxGeometry(119.4, 9.76, 19.2), [
    nwDarkCharcoalMat, nwDarkCharcoalMat, concreteMat, concreteMat, swConcreteWallMat, nwWallMat,
  ]);
  nwWingA.position.set(-345.7, 4.72, 23.1);
  const nwWingB = new T.Mesh(new T.BoxGeometry(71.4, 8.96, 19.2), [
    nwDarkCharcoalMat, nwDarkCharcoalMat, concreteMat, concreteMat, swConcreteWallMat, nwWallMat,
  ]);
  nwWingB.position.set(-441.1, 4.32, 23.1);
  podium.add(nwWingA, nwWingB);

  // Light-silver standing-seam sloped canopy roof over SW half of NW wing
  const nwRoofA = new T.Mesh(new T.BoxGeometry(154.0, 0.75, 14.5), standingSeamMat);
  nwRoofA.position.set(-329.0, 10.0, 25.4);
  const nwRoofB = new T.Mesh(new T.BoxGeometry(70.0, 0.70, 14.5), standingSeamMat);
  nwRoofB.position.set(-440.5, 9.2, 25.4);
  roof.add(nwRoofA, nwRoofB);

  // Orange vertical louvers ONLY on western enclosed wing (x=-468..-294, aligned to z=13.38!)
  const nwLouverList = [];
  const nwPierList = [];
  for (let x = -468; x <= -294; x += 6.0) {
    nwLouverList.push({ x, y: 4.5, z: 13.38, sx: 2.3, sy: 6.4, sz: 0.28 });
    nwPierList.push({ x: x + 3.0, y: 4.8, z: 13.25, sx: 1.1, sy: 9.4, sz: 0.55 });
  }
  addInst(podium, new T.BoxGeometry(1, 1, 1), orangeAccentMat, nwLouverList, false);
  addInst(podium, new T.BoxGeometry(1, 1, 1), corniceSilverMat, nwPierList, false);

  // Linear rooftop planter terrace strictly on western enclosed NW wing (x=-464..-292, z=15.0..18.6 -> ZERO grass over entrance bay!)
  const nwGardenStrip = new T.Mesh(new T.BoxGeometry(172.0, 0.42, 3.6), lawnMat);
  nwGardenStrip.position.set(-378.0, 9.86, 16.8);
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
  // 8. CONCRETE QUAY APRON, FEATHERED RUNWAY TRANSITIONS & REFLECTIVE VICTORIA HARBOUR WATER
  //    - Map & mapExterior: ZERO hard-cut straight box slabs or protruding side walls! All perimeter aprons,
  //      SE runway ground & NE service strips feather smoothly into the dark basemap!
  //    - Viewer: Real planar reflective rippling Victoria Harbour water (window.taiOReflectiveWater) +
  //      feathered concrete runway / Shing Fung Rd / SE park transitions fading smoothly into backdrop!
  // =========================================================================
  // Flush top concrete quay apron surface spanning NW..SE with smoothly feathered NW & SE runway tips
  const apronTop = new T.Mesh(new T.PlaneGeometry(862.0, 29.2), apronMat);
  apronTop.rotation.x = -Math.PI / 2;
  apronTop.position.set(-68.0, 0.015, 46.5);
  apronTop.receiveShadow = true;
  apron.add(apronTop);

  // Structural marine seawall fascia beam STRICTLY along the main SW berth sea edge (z=60.8, x=-476..+346)
  // — never protrudes past feathered NW/SE tips on the map!
  const seawallBeamMat = new T.MeshStandardMaterial({
    color: far ? 0x3b444c : 0x727572,
    roughness: 0.88,
    metalness: 0.04,
  });
  const seawallBeam = new T.Mesh(new T.BoxGeometry(822.0, 0.42, 1.4), seawallBeamMat);
  seawallBeam.position.set(-65.0, -0.21, 60.4);
  apron.add(seawallBeam);
  if (far) {
    // Dark shadowed submerged marine quay fascia strictly along SW water face (blends cleanly into dark basemap water!)
    const apronSkirt = new T.Mesh(new T.BoxGeometry(822.0, 0.80, 1.2), new T.MeshStandardMaterial({ color: 0x18222a, roughness: 0.94 }));
    apronSkirt.position.set(-65.0, -0.80, 60.2);
    apron.add(apronSkirt);
  }

  // Flush feathered SE runway concrete transition sheet (map & mapExterior only; viewer uses textured seParkDeck below!)
  if (far || atlas) {
    const seApronFadeMat = makeFeatheredMat(
      new T.MeshStandardMaterial({ color: far ? 0x454f56 : 0x7c7f7c, roughness: 0.90, metalness: 0.03 }),
      far ? "ktct-se-apron-far-v1" : "ktct-se-apron-v1",
      "smoothstep(344.0, 356.0, hkPos.x) * (1.0 - smoothstep(358.0, 386.0, hkPos.x)) * smoothstep((-46.0), (-26.0), hkPos.z) * (1.0 - smoothstep(50.0, 64.0, hkPos.z))"
    );
    const seRunwayApron = new T.Mesh(new T.PlaneGeometry(44.0, 114.0), seApronFadeMat);
    seRunwayApron.rotation.x = -Math.PI / 2;
    seRunwayApron.position.set(365.0, 0.012, 9.0);
    seRunwayApron.receiveShadow = true;
    apron.add(seRunwayApron);
  }

  // Flush feathered NE landside service strip (ZERO hard-cut edge on map.png / map-top.png / map-close.png!)
  const backApron = new T.Mesh(new T.PlaneGeometry(650.0, 26.0), backApronMat);
  backApron.rotation.x = -Math.PI / 2;
  backApron.position.set(52.0, 0.012, Z_NE - 12.8);
  backApron.receiveShadow = true;
  apron.add(backApron);

  // Viewer-only Surrounding Context (NEVER rendered on map / mapExterior -> zero basemap interference, terrain 0/0!):
  let waterRef = null;
  if (!far && !atlas) {
    // A. Real Planar Reflective Rippling Victoria Harbour Water (window.taiOReflectiveWater) strictly on SW berth & SE harbour tip!
    // Seamless L-shaped surfaceGeometry: solid (u/v=0.5) against piled wharf (z=58.5) & SE seawall (x=376),
    // automatically fading cleanly to alpha=0 along all 4 outer open-harbour horizons!
    const xW = -515, xM = 376, xE = 530;
    const zN = -148, zM = 58.5, zS = 248;
    const hPos = new Float32Array([
      // Quad 1: SW harbour (xW..xM, zM..zS)
      xW, 0, zM,   xM, 0, zM,   xM, 0, zS,   xW, 0, zS,
      // Quad 2: SE harbour tip (xM..xE, zN..zM)
      xM, 0, zN,   xE, 0, zN,   xE, 0, zM,   xM, 0, zM,
      // Quad 3: SE-SW corner (xM..xE, zM..zS)
      xM, 0, zM,   xE, 0, zM,   xE, 0, zS,   xM, 0, zS,
    ]);
    const hUv = new Float32Array([
      0.0, 0.5,   0.5, 0.5,   0.5, 1.0,   0.0, 1.0,
      0.5, 0.0,   1.0, 0.0,   1.0, 0.5,   0.5, 0.5,
      0.5, 0.5,   1.0, 0.5,   1.0, 1.0,   0.5, 1.0,
    ]);
    const hIdx = [0, 3, 2, 0, 2, 1, 4, 7, 6, 4, 6, 5, 8, 11, 10, 8, 10, 9];
    const harbourGeo = new T.BufferGeometry();
    harbourGeo.setAttribute("position", new T.BufferAttribute(hPos, 3));
    harbourGeo.setAttribute("uv", new T.BufferAttribute(hUv, 2));
    harbourGeo.setIndex(hIdx);
    harbourGeo.computeVertexNormals();

    if (typeof window.taiOReflectiveWater === "function") {
      waterRef = window.taiOReflectiveWater(T, apron, -1.42, 1, 1, {
        surfaceGeometry: harbourGeo,
        center: [0, 0],
        shoreline: true,
        reflectionStrength: 0.72,
        bodyTint: "#345c6e",
        rippleStrength: 2.15,
      });
    } else {
      const fallbackWaterMat = new T.MeshStandardMaterial({ color: 0x0f2634, roughness: 0.28, metalness: 0.22 });
      const fallbackSea = new T.Mesh(harbourGeo, fallbackWaterMat);
      fallbackSea.position.y = -1.42;
      apron.add(fallbackSea);
    }

    // B. NE Old Kai Tak Runway Land Context (feathered flush planes — ZERO straight dark road cutoff in view-prow.png!)
    const neWalkMat = makeFeatheredMat(
      new T.MeshStandardMaterial({ color: 0x626564, roughness: 0.90 }),
      "ktct-ne-walk-fade-v3",
      "smoothstep((-268.0), (-248.0), hkPos.x) * (1.0 - smoothstep(322.0, 352.0, hkPos.x))",
      true
    );
    const neSidewalk = new T.Mesh(new T.BoxGeometry(624.0, 0.14, 4.4), neWalkMat);
    neSidewalk.position.set(42.0, 0.04, Z_NE - 2.1);

    // Pale weathered concrete kerb separating dark service apron inside fence from cracked carriageway outside (14.jpg bottom-left!)
    const neKerbMat = makeFeatheredMat(
      new T.MeshStandardMaterial({ color: 0xb0aea8, roughness: 0.88 }),
      "ktct-ne-kerb-fade-v1",
      "smoothstep((-268.0), (-248.0), hkPos.x) * (1.0 - smoothstep(318.0, 348.0, hkPos.x))",
      true
    );
    const neKerb = new T.Mesh(new T.BoxGeometry(620.0, 0.18, 0.42), neKerbMat);
    neKerb.position.set(40.0, 0.09, Z_NE - 4.32);

    // Shing Fung Road weathered old concrete carriageway: dusty pale concrete, dark wet kerb puddles & jagged Voronoi cracks (14.jpg left!)
    const neRoadMat = new T.MeshStandardMaterial({
      color: 0x8e9298, roughness: 0.94, metalness: 0.02, transparent: true, depthWrite: false,
      polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -1,
    });
    hk.shader(neRoadMat, "ktct-ne-road-fade-v6", `
      vec2 p = hkPos.xz;
      float fw = max(length(fwidth(p)), 0.001);
      float closeK = 1.0 - smoothstep(0.008, 0.14, fw);
      // Coarse multi-scale aged concrete/asphalt aggregate grit & patchy surface wear (14.jpg!)
      float broad = 0.88 + 0.20 * ktVal(p * 0.055 + vec2(2.1, 4.7)) + 0.12 * ktVal(p * 0.26);
      float grit = 1.0 + closeK * ((ktVal(p * 4.5) - 0.5) * 0.20 + (ktVal(p * 15.0) - 0.5) * 0.26 + (ktVal(p * 42.0) - 0.5) * 0.20);
      // Heavy dark wet rainwater/oil puddles pooling along the concrete kerb edge (exact 14.jpg bottom-left!)
      float curbBand = smoothstep((-49.2), (-42.2), p.y);
      float puddle = smoothstep(0.42, 0.78, ktVal(p * 0.12 + vec2(7.2, 1.9)) * 0.60 + ktVal(p * 0.48) * 0.40);
      float stain = 1.0 - puddle * (0.20 + 0.52 * curbBand);
      // Angular jagged Voronoi fracture cracks (real brittle concrete shards — NEVER wavy smooth loops!)
      vec2 jp = p * 0.24 + vec2(ktVal(p * 1.6), ktVal(p * 1.6 + vec2(5.2, 1.3))) * 0.28;
      float ve = ktVoroEdge(jp);
      float cMask = smoothstep(0.40, 0.72, ktVal(p * 0.07 + vec2(9.1, 3.3)));
      float crack = (1.0 - smoothstep(0.0, 0.017 + fw * 0.12, ve)) * cMask * (0.42 + 0.58 * closeK);
      // Fine weathered linear asphalt seam running longitudinally along old roadway
      float seamD = abs(fract((p.y + 42.2) / 5.5 + (ktVal(p * 0.35) - 0.5) * 0.04) - 0.5);
      float oldSeam = (1.0 - smoothstep(0.0, 0.006 + fw * 0.05, seamD)) * smoothstep(0.30, 0.70, ktVal(p * 0.18)) * 0.38;
      vec3 col = outgoingLight * broad * grit * stain * (1.0 - 0.58 * crack - oldSeam);
      outgoingLight = col;
      float ktFade = smoothstep((-480.0), (-410.0), p.x) * (1.0 - smoothstep(314.0, 352.0, p.x));
      diffuseColor.a *= clamp(ktFade, 0.0, 1.0);
    `, {}, GLSL_VALUE);
    const neRoad = new T.Mesh(new T.PlaneGeometry(844.0, 14.4), neRoadMat);
    neRoad.rotation.x = -Math.PI / 2;
    neRoad.position.set(-72.0, 0.014, Z_NE - 11.4);
    neRoad.receiveShadow = true;

    // Derelict old Kai Tak Runway concrete lot: dark weathered charcoal-grey oil-stained apron, smooth transition from road,
    // broken aged slab seams, angular Voronoi fractures & wild weed patches (02.jpg left & 14.jpg — ZERO clean tiles, ZERO contour worms!)
    const runwayLandMat = new T.MeshStandardMaterial({
      color: 0x545756, roughness: 0.96, metalness: 0.02, transparent: true, depthWrite: false,
      polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -1,
    });
    hk.shader(runwayLandMat, "ktct-runway-land-fade-v5", `
      vec2 p = hkPos.xz;
      float fw = max(length(fwidth(p)), 0.001);
      float closeK = 1.0 - smoothstep(0.008, 0.16, fw);
      // Softly lighten inner verge (z=-56..-64) so transition from Shing Fung Rd carriageway has no harsh dark cut!
      float vergeLift = mix(1.0, 1.48, smoothstep((-66.0), (-56.0), p.y));
      // Rich dark weathered old-runway concrete with large aged tarmac/oil stain bands & pale dusty repair zones (02.jpg left!)
      float macro = (0.70 + 0.50 * ktVal(p * 0.018 + vec2(3.1, 7.4)) + 0.22 * ktVal(p * 0.075)) * vergeLift;
      float darkZone = 1.0 - 0.48 * smoothstep(0.42, 0.80, ktVal(p * 0.026 + vec2(11.2, 2.8)) * 0.60 + ktVal(p * 0.11) * 0.40);
      // Faint worn-out aged runway longitudinal stripe/joint scars (irregularly eroded, never neat new tiles!)
      float oldSlabX = abs(fract(p.x / 18.0 + (ktVal(p * 0.06) - 0.5) * 0.03) - 0.5);
      float oldSlabZ = abs(fract(p.y / 14.0 + (ktVal(p * 0.06 + vec2(4.1, 2.3)) - 0.5) * 0.03) - 0.5);
      float wornJoint = max(1.0 - smoothstep(0.0, 0.008 + fw * 0.04, oldSlabX), 1.0 - smoothstep(0.0, 0.008 + fw * 0.04, oldSlabZ)) * smoothstep(0.32, 0.72, ktVal(p * 0.09)) * 0.34;
      float grit = 1.0 + closeK * ((ktVal(p * 5.5) - 0.5) * 0.22 + (ktVal(p * 18.0) - 0.5) * 0.22 + (ktVal(p * 44.0) - 0.5) * 0.16);
      // Angular Voronoi concrete fractures (subtle jagged hairlines up close, NOT smooth dark topographic loops!)
      vec2 jp = p * 0.18 + vec2(ktVal(p * 1.1), ktVal(p * 1.1 + vec2(4.7, 8.2))) * 0.22;
      float ve = ktVoroEdge(jp);
      float crack = (1.0 - smoothstep(0.0, 0.014 + fw * 0.09, ve)) * smoothstep(0.45, 0.78, ktVal(p * 0.06)) * (0.28 + 0.72 * closeK);
      // Organic wild weeds, moss & overgrown olive scrub colonizing cracked joints & outer derelict runway (02.jpg left!)
      float alongJoint = (1.0 - smoothstep(0.0, 0.04, oldSlabZ)) * smoothstep(0.46, 0.76, ktVal(p * 0.28 + vec2(1.7, 9.3)));
      float scrubPatch = smoothstep(0.44, 0.72, ktVal(p * 0.038 + vec2(5.7, 9.1)) * 0.62 + ktVal(p * 0.16) * 0.38);
      float outerBoost = smoothstep((-58.0), (-82.0), p.y) * smoothstep((-110.0), 40.0, p.x);
      float weedAmt = clamp(alongJoint * 0.62 + scrubPatch * (0.20 + 0.68 * outerBoost), 0.0, 0.94);
      vec3 weedCol = mix(vec3(0.16, 0.24, 0.12), vec3(0.34, 0.36, 0.19), ktVal(p * 0.26)) * (0.72 + 0.54 * ktVal(p * 2.8));
      vec3 concCol = outgoingLight * macro * darkZone * grit * (1.0 - wornJoint - 0.48 * crack);
      outgoingLight = mix(concCol, weedCol, weedAmt);
      float ktFade = smoothstep((-495.0), (-415.0), p.x) * (1.0 - smoothstep(325.0, 382.0, p.x)) * smoothstep((-142.0), (-72.0), p.y);
      diffuseColor.a *= clamp(ktFade, 0.0, 1.0);
    `, {}, GLSL_VALUE);
    const neRunwayLand = new T.Mesh(new T.PlaneGeometry(900.0, 108.0), runwayLandMat);
    neRunwayLand.rotation.x = -Math.PI / 2;
    neRunwayLand.position.set(-55.0, 0.008, Z_NE - 71.0);
    neRunwayLand.receiveShadow = true;

    // Dense organic overgrown wild woodland thickets deep on the derelict old Kai Tak runway lot (02.jpg upper-left via HK_PROPS.grove!)
    // Organic irregular woodland clusters (ZERO straight rows, ZERO rectangle edges!)
    if (window.HK_PROPS && typeof window.HK_PROPS.grove === "function") {
      const dg = window.HK_PROPS.grove({ group: apron, seed: "kaitak-derelict-runway-scrub" }, detail);
      const wildTrees = [
        [-12, -88, 6.0, "acacia"], [2, -98, 7.2, "camphor"], [14, -84, 5.8, "acacia"],
        [24, -95, 7.4, "camphor"], [36, -86, 6.4, "camphor"], [44, -104, 6.8, "acacia"],
        [68, -82, 6.6, "camphor"], [82, -96, 7.6, "camphor"], [96, -84, 6.2, "acacia"],
        [108, -102, 7.4, "camphor"], [124, -86, 6.8, "camphor"], [138, -94, 7.2, "acacia"],
        [154, -82, 6.4, "camphor"], [168, -96, 7.0, "camphor"],
        [196, -84, 6.2, "acacia"], [214, -92, 6.8, "camphor"], [234, -82, 6.0, "acacia"], [254, -90, 6.4, "camphor"],
      ];
      for (let i = 0; i < wildTrees.length; i++) {
        const [sx, sz, sh, kind] = wildTrees[i];
        dg.tree(sx, 0.0, sz, sh, { kind, spread: sh * 0.98, thin: 0.48, tint: [0.88, 0.88, 0.68], seed: 800 + i });
      }
      // Organic irregular wild bush scrub polygons tucked inside woodland clusters (zero straight edges!)
      dg.cover([[-16, -92], [-4, -104], [20, -107], [46, -103], [48, -88], [32, -80], [8, -82], [-12, -84]], { y: 0.03, height: 1.15, kind: "dark", density: 0.11, tint: [0.92, 0.90, 0.72], seed: 91 });
      dg.cover([[64, -90], [78, -106], [114, -108], [156, -104], [174, -92], [164, -79], [122, -81], [80, -79]], { y: 0.03, height: 1.25, kind: "dark", density: 0.11, tint: [0.90, 0.90, 0.70], seed: 92 });
      dg.cover([[192, -88], [206, -99], [238, -97], [258, -88], [248, -79], [214, -80]], { y: 0.03, height: 1.10, kind: "green", density: 0.11, tint: [0.88, 0.88, 0.68], seed: 93 });
      dg.plant("derelict_runway_scrub");
    }

    // SE Kai Tak Runway Park waterfront seawall promenade & softly feathered organic park meadow (weathered neutral concrete matching quay!)
    const seParkDeckMat = makeFeatheredMat(
      new T.MeshStandardMaterial({ color: 0x727470, roughness: 0.92 }),
      "ktct-se-deck-fade-v2",
      "smoothstep(348.0, 358.0, hkPos.x) * (1.0 - smoothstep(372.0, 386.0, hkPos.x)) * smoothstep((-115.0), (-70.0), hkPos.z) * (1.0 - smoothstep(52.0, 62.0, hkPos.z))"
    );
    const seParkDeck = new T.Mesh(new T.PlaneGeometry(40.0, 180.0), seParkDeckMat);
    seParkDeck.rotation.x = -Math.PI / 2;
    seParkDeck.position.set(367.0, 0.010, -26.0);
    seParkDeck.receiveShadow = true;

    // Organic feathered SE Kai Tak Runway Park lawn (blends naturally into concrete promenade & dark backdrop!)
    const seLawnFadeMat = makeFeatheredMat(
      new T.MeshStandardMaterial({ color: 0x3b582c, roughness: 0.94, metalness: 0.01 }),
      "ktct-se-lawn-fade-v1",
      "smoothstep(308.0, 332.0, hkPos.x) * (1.0 - smoothstep(358.0, 378.0, hkPos.x)) * smoothstep((-104.0), (-82.0), hkPos.z) * (1.0 - smoothstep((-62.0), (-48.0), hkPos.z))"
    );
    const seParkLawn = new T.Mesh(new T.PlaneGeometry(76.0, 60.0), seLawnFadeMat);
    seParkLawn.rotation.x = -Math.PI / 2;
    seParkLawn.position.set(343.0, 0.016, -76.0);
    seParkLawn.receiveShadow = true;

    // Ground continuation west of NW roundabout (feathered flush plane closing NW corner cleanly to z=+34!)
    const nwWestMat = makeFeatheredMat(
      new T.MeshStandardMaterial({ color: 0x70726e, roughness: 0.94 }),
      "ktct-nw-west-fade-v3",
      "smoothstep((-495.0), (-420.0), hkPos.x) * (1.0 - smoothstep((-328.0), (-314.0), hkPos.x)) * smoothstep((-96.0), (-64.0), hkPos.z) * (1.0 - smoothstep(20.0, 34.0, hkPos.z))"
    );
    const nwWestLand = new T.Mesh(new T.PlaneGeometry(185.0, 134.0), nwWestMat);
    nwWestLand.rotation.x = -Math.PI / 2;
    nwWestLand.position.set(-405.0, 0.006, -31.0);
    nwWestLand.receiveShadow = true;
    apron.add(neSidewalk, neKerb, neRoad, neRunwayLand, seParkDeck, seParkLawn, nwWestLand);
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

    const farNwLoop = new T.Mesh(new T.TorusGeometry(33.5, 4.4, 8, 20, Math.PI), silverShellMat);
    farNwLoop.position.set(-216.0, Y_L2 + 10.4, Z_MID);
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
  let roomsRef = null;
  if (!far && typeof window.buildKaitakCruiseCloseDetails === "function") {
    window.buildKaitakCruiseCloseDetails({
      T, root, hk, detail, atlas, streetProps, clad,
      onRooms: r => { roomsRef = r; },
      groups: { podium, shell, roof, parkGarden, gangways, apron, landscaping, roundabout },
      mats: {
        silverShellMat, standingSeamMat, silverPanelMat, darkPodiumMat, nwDarkCharcoalMat, swConcreteWallMat,
        darkTrimMat, corniceSilverMat, orangeAccentMat, curtainMat, concourseGlassMat,
        seCurtainMat, skylightMat, pergolaGlassMat, balustradeGlassMat, concreteMat, backApronMat,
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
      exposure: 1.12,
      lightScale: [0.24, 0.28, 0.36],
      note: "黃昏及夜間燈光 · 藍紫銀殼洗牆燈、全排大堂暖光、碼頭與公園路燈及海面倒影",
    },
  };

  root.userData.setPreviewView = function(id) {
    const isNight = id === "night";
    nightGroup.visible = isNight;
    hk.strength.value = isNight ? 0.14 : 1.0;
    for (const m of dayGlassMats) {
      if (m === concourseGlassMat) {
        m.emissive.setHex(isNight ? 0xffd07e : 0x000000);
        m.emissiveIntensity = isNight ? 1.85 : 0.0;
      } else if (m === curtainMat) {
        m.emissive.setHex(isNight ? 0xffc668 : 0x000000);
        m.emissiveIntensity = isNight ? 1.75 : 0.0;
      } else if (m === skylightMat) {
        // Keep skylight glass naturally dark at night (35.jpg & 07.jpg — NOT glowing white lightboxes!)
        m.emissive.setHex(isNight ? 0x1e2c38 : 0x000000);
        m.emissiveIntensity = isNight ? 0.10 : 0.0;
      } else if (m === pergolaGlassMat) {
        m.emissive.setHex(isNight ? 0x1a2a3e : 0x000000);
        m.emissiveIntensity = isNight ? 0.08 : 0.0;
      }
    }
    l2InnerWallMat.emissive.setHex(isNight ? 0x805626 : 0x000000);
    l2InnerWallMat.emissiveIntensity = isNight ? 0.36 : 0.0;
    if (roomsRef) roomsRef.night.value = isNight ? 1 : 0;
    silverShellMat.emissive.setHex(isNight ? 0x1e388a : 0x000000);
    silverShellMat.emissiveIntensity = isNight ? 0.18 : 0.0;
    if (waterRef) waterRef.setLevel(-1.42, isNight);
  };

  return root;
};
