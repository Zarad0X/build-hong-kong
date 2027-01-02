// Hong Kong West Kowloon Station (香港西九龍站 · 3 Austin Road West, 2018)
// Designed by Andrew Bromberg at Aedas; MTR Corporation High Speed Rail terminus.
// 1:1 footprint calibrated to OSM way/623740603 & HK LandsD Z19 orthophoto (origin [114.16535, 22.30375], heading -10 deg).
// Round 2 overhaul: upward-folded sharp origami south V-wings, streamlined curved West Gallery & sweeping stairs,
// continuous north glazed concourse with B1-B3/F exits, clean low-iron mullioned glazing (zero skyscraper texture),
// continuous white perforated wave-louver atrium ceiling, calm granite/limestone/turf palette, steel-ribbed east skybridge.
window.buildWestKowloonStation = function(detail) {
  const T = window.THREE;
  const root = new T.Group();
  root.name = "west_kowloon_stn_root";
  const hk = window.makeHKFinishes(root, detail);
  const far = detail === "map";
  const atlas = detail === "mapExterior";

  const canopy = new T.Group(); canopy.name = "wks_canopy";
  const curtain = new T.Group(); curtain.name = "wks_curtain";
  const atrium = new T.Group(); atrium.name = "wks_atrium";
  const eastFlank = new T.Group(); eastFlank.name = "wks_east_flank";
  const westWing = new T.Group(); westWing.name = "wks_west_wing";
  const plaza = new T.Group(); plaza.name = "wks_plaza";
  const landscaping = new T.Group(); landscaping.name = "wks_landscaping";
  const nightGroup = new T.Group(); nightGroup.name = "wks_night_lights";
  nightGroup.visible = false;
  root.add(canopy, curtain, atrium, eastFlank, westWing, plaza, landscaping, nightGroup);

  // =========================================================================
  // SHARED PARAMETRIC SPLINE & SURFACE MATH (1:1 mirror of studio/tools/west-kowloon-stn/wks_math.py)
  // =========================================================================
  const clamp = (v, lo = 0, hi = 1) => (v < lo ? lo : v > hi ? hi : v);
  const smoothstep = (e0, e1, x) => {
    const t = clamp((x - e0) / (e1 - e0), 0, 1);
    return t * t * (3 - 2 * t);
  };

  function catmullRom(pts, t) {
    const n = pts.length;
    if (n === 1) return pts[0];
    const u = clamp(t, 0, 1) * (n - 1);
    const i = Math.min(Math.floor(u), n - 2);
    const f = u - i, f2 = f * f, f3 = f2 * f;
    const p0 = pts[Math.max(0, i - 1)], p1 = pts[i], p2 = pts[i + 1], p3 = pts[Math.min(n - 1, i + 2)];
    const out = new Array(p1.length);
    for (let k = 0; k < p1.length; k++) {
      out[k] = 0.5 * (
        2 * p1[k] +
        (-p0[k] + p2[k]) * f +
        (2 * p0[k] - 5 * p1[k] + 4 * p2[k] - p3[k]) * f2 +
        (-p0[k] + 3 * p1[k] - 3 * p2[k] + p3[k]) * f3
      );
    }
    return out;
  }

  function interpByZ(ctrl, z) {
    if (z >= ctrl[0][0]) return ctrl[0].slice(1);
    const last = ctrl[ctrl.length - 1];
    if (z <= last[0]) return last.slice(1);
    const n = ctrl.length;
    for (let i = 0; i < n - 1; i++) {
      const z0 = ctrl[i][0], z1 = ctrl[i + 1][0];
      if (z0 >= z && z >= z1) {
        const t = (i + (z0 - z) / (z0 - z1)) / (n - 1);
        return catmullRom(ctrl.map(p => p.slice(1)), t);
      }
    }
    return last.slice(1);
  }

  const RIBBONS_WEST = [
    { name: "W1", prowLift: 1.65, tilt: 0.04, pts: [[66.5,-14.2,6.8,2.5],[38.0,2.8,10.8,2.6],[4.0,18.2,12.2,2.4],[-36.0,15.2,9.6,2.1],[-82.0,4.2,5.2,1.8]] },
    { name: "W2", prowLift: 2.05, tilt: 0.03, pts: [[69.5,-8.2,11.4,2.7],[40.0,7.8,15.0,2.7],[6.0,22.2,16.4,2.5],[-36.0,19.2,13.0,2.2],[-84.0,8.2,6.6,1.9]] },
    { name: "W3", prowLift: 2.45, tilt: 0.02, pts: [[72.5,-2.2,16.0,2.9],[42.0,13.0,19.4,2.8],[8.0,26.5,20.8,2.6],[-36.0,23.2,16.6,2.3],[-86.0,12.2,8.0,2.0]] },
    { name: "W4", prowLift: 2.85, tilt: 0.02, pts: [[75.0,3.0,20.6,3.1],[44.0,17.8,23.6,2.9],[10.0,30.4,24.8,2.7],[-36.0,26.8,20.0,2.4],[-88.0,16.2,9.4,2.1]] },
  ];
  const SHELL_A_PTS = [[77.5,11.8,22.0,6.4],[67.5,14.8,24.0,8.6],[48.0,21.8,26.8,7.6],[12.0,32.8,28.6,6.4],[-36.0,29.6,22.2,5.6],[-90.0,18.0,10.6,4.8]];
  const SHELL_B_PTS = [[71.0,28.4,20.8,4.6],[48.0,33.6,24.6,4.7],[12.0,40.8,27.6,4.5],[-36.0,37.6,21.0,4.2],[-90.0,26.8,10.4,3.9]];
  const SHELL_C_PTS = [[75.5,43.6,23.6,6.4],[65.5,45.2,24.8,8.2],[44.0,47.6,26.6,7.2],[8.0,49.6,27.6,6.2],[-36.0,45.2,20.8,5.4],[-90.0,35.2,10.2,4.6]];
  const SHELL_E1_PTS = [[66.0,58.2,20.8,3.2],[56.0,59.4,21.4,4.5],[34.0,60.6,21.6,4.5],[6.0,60.8,22.0,4.1],[-36.0,55.8,16.6,3.7],[-88.0,44.8,9.2,3.3]];
  const SHELL_E2_PTS = [[62.0,71.2,3.2,3.5],[36.0,73.0,12.2,3.7],[4.0,73.8,16.8,3.6],[-32.0,70.4,13.2,3.4],[-74.0,62.0,4.4,3.1]];

  function shellProfileY(id, z, u) {
    if (id === "A") {
      const [xc, yc, hw] = interpByZ(SHELL_A_PTS, z);
      const prow = clamp((z - 48) / 29.5, 0, 1);
      const vf = prow * (8.2 * Math.max(0, -u) + 4.2 * Math.max(0, u));
      const ac = (1 - prow) * (0.68 * (1 - u * u));
      return [xc + u * hw, yc + vf + ac];
    }
    if (id === "C") {
      const [xc, yc, hw] = interpByZ(SHELL_C_PTS, z);
      const prow = clamp((z - 46) / 29.5, 0, 1);
      const vf = prow * (6.8 * Math.max(0, -u) + 9.2 * Math.max(0, u));
      const ac = (1 - prow) * (0.70 * (1 - u * u));
      return [xc + u * hw, yc + vf + ac];
    }
    if (id === "B") {
      const [xc, yc, hw] = interpByZ(SHELL_B_PTS, z);
      const prow = clamp((z - 48) / 23.0, 0, 1);
      const slope = prow * (3.6 * Math.max(0, -u) + 2.6 * Math.max(0, u));
      const ac = (1 - prow) * (0.45 * (1 - u * u));
      return [xc + u * hw, yc + slope + ac];
    }
    const [xc, yc, hw] = interpByZ(SHELL_E1_PTS, z);
    const prow = clamp((z - 40) / 26.0, 0, 1);
    const cross = (1 - prow) * (-0.75 * u - 0.16 * (u * u)) + prow * (1.8 * Math.max(0, -u) + 3.4 * Math.max(0, u));
    return [xc + u * hw, yc + cross];
  }

  function southCurtainZ(x, y) {
    const xn = (x - 20) / 36;
    const zBase = 65.5 - 3.4 * xn * xn - 0.6 * xn;
    const yn = clamp(y / 25.5, 0, 1);
    const zLean = -1.5 * Math.sin(Math.PI * clamp(yn * 1.45, 0, 1)) + 7.6 * Math.pow(yn, 2.10);
    return zBase + zLean;
  }

  const TOP_PROFILE = [
    [-13.0, 6.8], [-7.0, 11.4], [-1.0, 16.0], [4.0, 21.4], [7.0, 26.2],
    [12.2, 21.2], [19.6, 24.4], [28.0, 20.4], [35.0, 19.4], [39.0, 26.2],
    [43.8, 22.4], [50.8, 27.2], [55.5, 19.2],
  ];
  function southCurtainTopY(x) {
    if (x <= TOP_PROFILE[0][0]) return TOP_PROFILE[0][1];
    const last = TOP_PROFILE[TOP_PROFILE.length - 1];
    if (x >= last[0]) return last[1];
    for (let i = 0; i < TOP_PROFILE.length - 1; i++) {
      const [x0, y0] = TOP_PROFILE[i], [x1, y1] = TOP_PROFILE[i + 1];
      if (x0 <= x && x <= x1) return y0 + (y1 - y0) * ((x - x0) / (x1 - x0));
    }
    return last[1];
  }

  function smoothClosed(ctrl, segs = 36) {
    const n = ctrl.length, out = [];
    for (let i = 0; i < segs; i++) {
      const u = (i / segs) * n, idx = Math.floor(u), f = u - idx, f2 = f * f, f3 = f2 * f;
      const p0 = ctrl[(idx - 1 + n) % n], p1 = ctrl[idx % n], p2 = ctrl[(idx + 1) % n], p3 = ctrl[(idx + 2) % n];
      out.push([
        0.5 * (2 * p1[0] + (-p0[0] + p2[0]) * f + (2 * p0[0] - 5 * p1[0] + 4 * p2[0] - p3[0]) * f2 + (-p0[0] + 3 * p1[0] - 3 * p2[0] + p3[0]) * f3),
        0.5 * (2 * p1[1] + (-p0[1] + p2[1]) * f + (2 * p0[1] - 5 * p1[1] + 4 * p2[1] - p3[1]) * f2 + (-p0[1] + 3 * p1[1] - 3 * p2[1] + p3[1]) * f3),
      ]);
    }
    return out;
  }

  // =========================================================================
  // SHARED NIGHT UNIFORM & CLEAN ARCHITECTURAL GLASS / SURFACE SHADERS
  // (ZERO painted skyscraper reflection textures anywhere!)
  // =========================================================================
  const uNight = { value: 0.0 };
  const glassEye = root.userData.facade?.view?.eye ?? new T.Vector3();
  const glassAtlas = root.userData.facade?.view?.onMap ?? { value: atlas };

  // Clean low-iron architectural glazing shader: crisp aluminum mullions + rich cool architectural blue-grey sky Fresnel
  function applyCleanGlass(mat, key, opts = {}) {
    if (far) return;
    const pitchX = opts.pitchX ?? 1.85;
    const pitchY = opts.pitchY ?? 2.15;
    const mullionW = opts.mullionW ?? 0.044;
    const reflAmt = opts.refl ?? 0.34;
    const mullionCol = opts.mullionCol ?? "vec3(0.42, 0.46, 0.50)";
    const skylight = opts.skylight ? "1.0" : "0.0";
    hk.shader(mat, key, `
      vec3 gn = inverseTransformDirection(normal, viewMatrix);
      vec3 gWorldN = normalize((hkLocal * vec4(gn, 0.0)).xyz);
      vec3 gRay = isOrthographic ? -vec3(viewMatrix[0][2], viewMatrix[1][2], viewMatrix[2][2]) : normalize(hkWorld - (hkAtlas ? hkEye : cameraPosition));
      vec3 gRefl = reflect(gRay, gn);
      float skyGrad = smoothstep(-0.26, 0.58, gRefl.y);
      // Richer architectural cool blue-slate sky-to-horizon reflection contrast (fixes pale milky haze — 46.jpg & 51.jpg!)
      vec3 skyCol = mix(vec3(0.16, 0.26, 0.34), vec3(0.46, 0.68, 0.84), skyGrad);
      skyCol = mix(skyCol, vec3(0.05, 0.09, 0.15), uNight);
      float fres = pow(1.0 - abs(dot(gn, gRay)), 2.5);
      vec3 an = abs(gWorldN);
      vec2 gp = an.y > 0.65 ? hkPos.xz : vec2(an.x > an.z ? hkPos.z : hkPos.x, hkPos.y);
      vec2 gsz = vec2(${pitchX.toFixed(3)}, ${pitchY.toFixed(3)});
      vec2 gq = gp / gsz;
      vec2 gd = min(fract(gq), 1.0 - fract(gq)) * gsz;
      vec2 gfw = max(fwidth(gp), vec2(1e-4));
      float mx = (1.0 - smoothstep(${(mullionW * 0.5).toFixed(4)}, ${(mullionW).toFixed(4)} + gfw.x, gd.x)) * min(1.0, 0.048 / (gfw.x + 0.048));
      float my = (1.0 - smoothstep(${(mullionW * 0.42).toFixed(4)}, ${(mullionW * 0.85).toFixed(4)} + gfw.y, gd.y)) * min(1.0, 0.042 / (gfw.y + 0.042));
      float mull = clamp(max(mx, my), 0.0, 1.0);
      float paneVar = 0.90 + 0.16 * hkNoise(floor(gq));
      vec3 glassLit = mix(outgoingLight * paneVar, skyCol * (0.86 + 0.16 * paneVar), clamp(${reflAmt.toFixed(3)} + 0.42 * fres, 0.0, 0.80));
      if (${skylight} > 0.5) {
        glassLit = mix(glassLit, mix(vec3(0.76, 0.86, 0.94), vec3(0.12, 0.18, 0.28), uNight), 0.38);
      }
      vec3 frameCol = ${mullionCol} * mix(1.0, 0.32, uNight);
      outgoingLight = mix(glassLit, frameCol, mull);
      diffuseColor.a = mix(diffuseColor.a, 0.96, mull);
    `, { hkEye: { value: glassEye }, hkAtlas: glassAtlas, uNight },
    "uniform mat4 hkLocal; uniform vec3 hkEye; uniform bool hkAtlas; uniform float uNight;");
  }

  // =========================================================================
  // MATERIALS (calm realistic daylight + crisp backlit night mode!)
  // =========================================================================
  const alumMat = new T.MeshStandardMaterial({
    color: 0xcbd2d8,
    roughness: 0.36,
    metalness: 0.44,
    side: T.DoubleSide,
  });
  hk.satin(alumMat, 0.30);

  // Crisp bright silver-white architectural fascia cladding for West Gallery, north rim & bridges (50.jpg!)
  const fasciaAlumMat = new T.MeshStandardMaterial({
    color: 0xd4dae0,
    roughness: 0.30,
    metalness: 0.48,
    side: T.DoubleSide,
  });
  if (!far) {
    hk.shader(fasciaAlumMat, "wks-fascia-alum-v3", `
      vec3 n = abs(inverseTransformDirection(normal, viewMatrix));
      vec2 p = n.y > 0.65 ? hkPos.xz : vec2(n.x > n.z ? hkPos.z : hkPos.x, hkPos.y);
      vec2 sz = n.y > 0.65 ? vec2(2.4, 1.8) : vec2(1.85, 1.25);
      vec2 q = p / sz;
      vec2 d = min(fract(q), 1.0 - fract(q)) * sz;
      vec2 fw = max(fwidth(p), vec2(1e-4));
      vec2 j = (1.0 - smoothstep(vec2(0.004), vec2(0.012) + fw, d)) * vec2(0.014) / (fw * 0.75 + vec2(0.014));
      float seam = clamp(max(j.x, j.y), 0.0, 1.0);
      float tone = 0.95 + 0.09 * hkNoise(floor(q));
      outgoingLight *= tone * (1.0 - 0.36 * seam);
    `);
  }

  // Iconic bright-white perforated corrugated aluminum acoustic wave-louver ceiling inside atrium (11.jpg, 22.jpg, 24.jpg!)
  const soffitMat = new T.MeshStandardMaterial({
    color: 0xeef1f4,
    roughness: 0.48,
    metalness: 0.14,
    side: T.DoubleSide,
  });
  if (!far) {
    hk.shader(soffitMat, "wks-wave-louver-soffit-v1", `
      vec2 p = hkPos.xz;
      vec2 fw = max(fwidth(p), vec2(1e-4));
      // Dense longitudinal acoustic louver slats (0.38m pitch) + transverse baffle joints (2.4m pitch) — 11.jpg & 24.jpg!
      float slat = abs(fract(p.x / 0.38 + 0.5) - 0.5) * 0.38;
      float slatGap = (1.0 - smoothstep(0.025, 0.055 + fw.x, slat)) * min(1.0, 0.08 / (fw.x + 0.08));
      float crossJ = (1.0 - smoothstep(0.010, 0.028 + fw.y, abs(fract(p.y / 2.40 + 0.5) - 0.5) * 2.40)) * min(1.0, 0.04 / (fw.y + 0.04));
      float perf = 0.96 + 0.06 * sin(p.y * 28.0) * (1.0 - smoothstep(0.01, 0.06, fw.y));
      float shade = perf * (1.0 - 0.34 * slatGap) * (1.0 - 0.28 * crossJ);
      // Warm bright interior ceiling uplift at night (37.jpg!) + clean daylight brightness (11.jpg!)
      vec3 dayBase = outgoingLight * shade + vec3(0.18, 0.19, 0.20) * shade;
      vec3 nightGlow = vec3(1.15, 1.05, 0.92) * shade;
      outgoingLight = mix(dayBase, nightGlow, uNight);
    `, { uNight }, "uniform float uNight;");
  }

  const dayGlassMats = [];
  // Clear low-iron south curtain-wall glazing with richer cool blue-slate reflection contrast (51.jpg & 37.jpg!)
  const southGlassMat = new T.MeshStandardMaterial({
    color: 0x45697a,
    roughness: 0.08,
    metalness: 0.14,
    transparent: true,
    opacity: far ? 0.80 : 0.34,
    side: T.DoubleSide,
  });
  applyCleanGlass(southGlassMat, "wks-south-clear-v4", { pitchX: 2.125, pitchY: 2.15, mullionW: 0.036, refl: 0.34, mullionCol: "vec3(0.76, 0.80, 0.84)" });
  dayGlassMats.push(southGlassMat);

  // Darker reflective clear upper clerestory, East & North curtain glazing with bold dark anodized mullions (46.jpg & 13.jpg!)
  const clereGlassMat = new T.MeshStandardMaterial({
    color: 0x355568,
    roughness: 0.09,
    metalness: 0.16,
    transparent: true,
    opacity: far ? 0.82 : 0.42,
    side: T.DoubleSide,
  });
  applyCleanGlass(clereGlassMat, "wks-clere-clear-v4", { pitchX: 1.80, pitchY: 2.15, mullionW: 0.056, refl: 0.38, mullionCol: "vec3(0.36, 0.41, 0.46)" });
  dayGlassMats.push(clereGlassMat);

  // Overhead atrium skylight glazing (bright natural sky light, ZERO upside-down skyscrapers — 11.jpg & 24.jpg!)
  const skyGlassMat = new T.MeshStandardMaterial({
    color: 0x7ba4b8,
    roughness: 0.09,
    metalness: 0.12,
    transparent: true,
    opacity: far ? 0.78 : 0.28,
    side: T.DoubleSide,
  });
  applyCleanGlass(skyGlassMat, "wks-skylight-clear-v4", { pitchX: 1.90, pitchY: 2.40, mullionW: 0.056, refl: 0.24, skylight: true, mullionCol: "vec3(0.84, 0.88, 0.91)" });
  dayGlassMats.push(skyGlassMat);

  // West Gallery pale sea-green translucent frosted/clear mullioned glazing with deeper reflection contrast (05.jpg & 50.jpg!)
  const westGlassMat = new T.MeshStandardMaterial({
    color: 0x7aa49e,
    roughness: 0.14,
    metalness: 0.14,
    transparent: true,
    opacity: far ? 0.82 : 0.46,
    side: T.DoubleSide,
  });
  applyCleanGlass(westGlassMat, "wks-west-gallery-v4", { pitchX: 1.75, pitchY: 2.25, mullionW: 0.054, refl: 0.30, mullionCol: "vec3(0.76, 0.80, 0.82)" });
  dayGlassMats.push(westGlassMat);

  // Sunken Plaza dark-tinted reflective glass skylight (deep recessed dark glass even at grazing 215° angle!)
  const sunkenGlassMat = new T.MeshStandardMaterial({
    color: 0x0e1d27,
    roughness: 0.08,
    metalness: 0.20,
    transparent: true,
    opacity: 0.92,
    side: T.DoubleSide,
  });
  if (!far) {
    hk.shader(sunkenGlassMat, "wks-sunken-skylight-v2", `
      vec2 gp = hkPos.xz;
      vec2 gsz = vec2(1.45, 1.45);
      vec2 gq = gp / gsz;
      vec2 gd = min(fract(gq), 1.0 - fract(gq)) * gsz;
      vec2 gfw = max(fwidth(gp), vec2(1e-4));
      float mx = (1.0 - smoothstep(0.020, 0.044 + gfw.x, gd.x)) * min(1.0, 0.05 / (gfw.x + 0.05));
      float my = (1.0 - smoothstep(0.020, 0.044 + gfw.y, gd.y)) * min(1.0, 0.05 / (gfw.y + 0.05));
      float mull = clamp(max(mx, my), 0.0, 1.0);
      float pane = 0.84 + 0.24 * hkNoise(floor(gq));
      vec3 deepGlass = vec3(0.06, 0.13, 0.19) * pane + outgoingLight * 0.35;
      outgoingLight = mix(deepGlass, vec3(0.30, 0.35, 0.39), mull);
    `);
  }

  // East Hui Man Rd twin arched frosted milk-white backlit glass bands (46.jpg day & 38.jpg night!)
  const eastFrostMat = new T.MeshStandardMaterial({
    color: 0xaab5be,
    roughness: 0.32,
    metalness: 0.18,
    side: T.DoubleSide,
  });
  if (!far) {
    hk.shader(eastFrostMat, "wks-east-frosted-v4", `
      vec2 p = vec2(hkPos.z, hkPos.y);
      vec2 sz = vec2(1.90, 2.00);
      vec2 q = p / sz;
      vec2 d = min(fract(q), 1.0 - fract(q)) * sz;
      vec2 fw = max(fwidth(p), vec2(1e-4));
      float mx = (1.0 - smoothstep(0.036, 0.068 + fw.x, d.x)) * min(1.0, 0.09 / (fw.x + 0.09));
      float my = (1.0 - smoothstep(0.032, 0.062 + fw.y, d.y)) * min(1.0, 0.09 / (fw.y + 0.09));
      float mull = clamp(max(mx, my), 0.0, 1.0);
      float pane = 0.93 + 0.12 * hkNoise(floor(q));
      vec2 edgeD = min(fract(q), 1.0 - fract(q));
      float glowGrad = 0.82 + 0.18 * smoothstep(0.0, 0.28, min(edgeD.x, edgeD.y));
      vec3 dayPane = outgoingLight * pane;
      vec3 dayFrame = vec3(0.16, 0.20, 0.24);
      vec3 dayCol = mix(dayPane, dayFrame, mull);
      vec3 nightPane = vec3(1.18, 1.16, 1.10) * pane * glowGrad;
      vec3 nightFrame = vec3(0.04, 0.05, 0.06);
      vec3 nightCol = mix(nightPane, nightFrame, mull);
      outgoingLight = mix(dayCol, nightCol, uNight);
    `, { uNight }, "uniform float uNight;");
  }

  // Bold dark silver-grey structural arch ribs separating the twin East frosted glass bands (46.jpg & 38.jpg!)
  const darkArchRibMat = new T.MeshStandardMaterial({
    color: 0x5c6670,
    roughness: 0.34,
    metalness: 0.56,
    side: T.DoubleSide,
  });
  hk.satin(darkArchRibMat, 0.32);

  const darkSlateMat = new T.MeshStandardMaterial({
    color: 0x3b434c,
    roughness: 0.48,
    metalness: 0.36,
    side: T.DoubleSide,
  });
  if (!far) hk.masonry(darkSlateMat, 1.8, 0.9, 0);

  const steelMat = new T.MeshStandardMaterial({
    color: 0xdce2e8,
    roughness: 0.32,
    metalness: 0.42,
  });
  hk.satin(steelMat, 0.26);

  // Calm authentic flamed medium-grey granite plaza base (matches 02.jpg, 04.jpg, 50.jpg, 51.jpg — NOT blinding white!)
  const plazaMat = new T.MeshStandardMaterial({
    color: 0x8e9296,
    roughness: 0.86,
    metalness: 0.04,
  });

  // Warm beige dressed Hong Kong limestone ashlar retaining walls (40.jpg, 44.jpg, 48.jpg — NOT cold grey brick!)
  const stoneMat = new T.MeshStandardMaterial({
    color: 0xd5c6ab,
    roughness: 0.82,
    metalness: 0.02,
  });
  if (!far) {
    hk.shader(stoneMat, "wks-warm-limestone-v2", `
      vec3 n = abs(inverseTransformDirection(normal, viewMatrix));
      vec2 p = n.y > 0.65 ? hkPos.xz : vec2(n.x > n.z ? hkPos.z : hkPos.x, hkPos.y);
      vec2 sz = vec2(0.88, 0.26);
      vec2 q = p / sz;
      q.x += mod(floor(q.y), 2.0) * 0.5;
      vec2 d = min(fract(q), 1.0 - fract(q)) * sz;
      vec2 fw = max(fwidth(p), vec2(1e-4));
      float jx = (1.0 - smoothstep(0.002, 0.009 + fw.x, d.x)) * min(1.0, 0.012 / (fw.x + 0.012));
      float jy = (1.0 - smoothstep(0.002, 0.009 + fw.y, d.y)) * min(1.0, 0.012 / (fw.y + 0.012));
      float joint = clamp(max(jx, jy), 0.0, 1.0);
      float block = 0.90 + 0.17 * hkNoise(floor(q));
      float warm = 0.96 + 0.08 * hkNoise(floor(q) + vec2(19.0, 7.0));
      float streak = 1.0 - 0.06 * smoothstep(0.55, 1.0, hkNoise(vec2(floor(p.x * 2.5), floor(p.y * 0.15))));
      float grain = 0.97 + 0.06 * hkNoise(floor(p * 65.0)) * (1.0 - smoothstep(0.005, 0.04, max(fw.x, fw.y)));
      outgoingLight *= vec3(block * warm, block, block * 0.95) * streak * grain * (1.0 - 0.44 * joint);
    `);
  }

  // Deep natural Hong Kong subtropical manicured turf with sharp close-up grass-blade tufts & soil micro-texture (eye-near 170/215!)
  const turfMat = new T.MeshStandardMaterial({
    color: 0x395d2b,
    roughness: 0.95,
    metalness: 0.01,
    side: T.DoubleSide,
  });
  if (!far) {
    hk.shader(turfMat, "wks-subtropical-turf-v3", `
      vec2 p = hkPos.xz;
      float fw = max(length(fwidth(p)), 1e-4);
      float close = 1.0 - smoothstep(0.002, 0.075, fw);
      float macro = sin(p.x * 0.22 + sin(p.y * 0.18) * 1.6) * cos(p.y * 0.20 - p.x * 0.14);
      float patchN = hkNoise(floor(p * 0.95)) * 0.55 + hkNoise(floor(p * 2.8)) * 0.45;
      // High-contrast anisotropic grass blades, sunlit leaf tips & dark soil shadow pockets at 1-6m!
      float bladeA = hkNoise(floor(p * vec2(18.0, 62.0)));
      float bladeB = hkNoise(floor(p * vec2(74.0, 24.0) + 5.0));
      float bladeC = hkNoise(floor(p * 125.0 + 19.0));
      float soilPocket = step(0.76, hkNoise(floor(p * 28.0) + 13.0));
      float dryTip = step(0.82, bladeA * 0.6 + bladeB * 0.4);
      vec3 lush = mix(vec3(0.68, 0.84, 0.60), vec3(1.10, 1.04, 0.70), 0.5 + 0.5 * macro);
      float tuft = 0.80 + 0.30 * patchN + close * ((bladeA - 0.5) * 0.48 + (bladeB - 0.5) * 0.42 + (bladeC - 0.5) * 0.28);
      vec3 col = outgoingLight * lush * tuft;
      col = mix(col, col * vec3(1.25, 1.18, 0.76), close * dryTip * 0.38);
      col = mix(col, col * vec3(0.54, 0.42, 0.28), close * soilPocket * 0.50);
      outgoingLight = col;
    `);
  }

  // Warm polished beige-speckled granite terrazzo atrium floor (11.jpg, 12.jpg, 24.jpg, 36.jpg — NOT flat white!)
  const terrazzoMat = new T.MeshStandardMaterial({
    color: 0xbba88c,
    roughness: 0.26,
    metalness: 0.08,
  });
  if (!far) {
    hk.shader(terrazzoMat, "wks-warm-terrazzo-v2", `
      vec2 p = hkPos.xz;
      vec2 q = p / 1.20;
      vec2 d = min(fract(q), 1.0 - fract(q)) * 1.20;
      vec2 fw = max(fwidth(p), vec2(1e-4));
      vec2 j = (1.0 - smoothstep(vec2(0.002), vec2(0.007) + fw, d)) * vec2(0.008) / (fw * 0.75 + vec2(0.008));
      float seam = clamp(max(j.x, j.y), 0.0, 1.0);
      float tile = 0.94 + 0.10 * hkNoise(floor(q));
      float fine = 1.0 - smoothstep(0.003, 0.03, max(fw.x, fw.y));
      float aggLight = step(0.76, hkNoise(floor(p * 64.0)));
      float aggDark = step(0.86, hkNoise(floor(p * 92.0) + 17.0));
      float speck = 1.0 + fine * (0.14 * aggLight - 0.22 * aggDark + (hkNoise(floor(p * 140.0)) - 0.5) * 0.12);
      // Subtle glossy floor reflection sheen of atrium daylight & warm night lighting (11.jpg & 24.jpg!)
      vec3 tn = inverseTransformDirection(normal, viewMatrix);
      vec3 tRay = isOrthographic ? -vec3(viewMatrix[0][2], viewMatrix[1][2], viewMatrix[2][2]) : normalize(hkWorld - (hkAtlas ? hkEye : cameraPosition));
      float tFres = pow(1.0 - abs(dot(tn, tRay)), 3.0);
      float inZone = step(27.5, p.x) * step(p.x, 38.2) * step(-4.0, p.y) * step(p.y, 46.5);
      float bx = min(abs(p.x - 27.6), abs(p.x - 38.1));
      float bz = min(abs(p.y + 3.9), abs(p.y - 46.4));
      float redLine = inZone * (1.0 - smoothstep(0.06, 0.10 + fw.x, min(bx, bz)));
      vec3 baseC = outgoingLight * tile * speck * (1.0 - 0.38 * seam);
      baseC = mix(baseC, baseC * vec3(0.72, 0.24, 0.26), redLine * 0.65);
      vec3 bounce = mix(vec3(0.86, 0.88, 0.90), vec3(0.96, 0.84, 0.66), uNight);
      outgoingLight = mix(baseC, bounce, clamp(0.14 + 0.24 * tFres, 0.0, 0.36));
    `, { hkEye: { value: glassEye }, hkAtlas: glassAtlas, uNight },
    "uniform mat4 hkLocal; uniform vec3 hkEye; uniform bool hkAtlas; uniform float uNight;");
  }

  // =========================================================================
  // GEOMETRY HELPERS
  // =========================================================================
  function buildGridStrip(rows, uScale = 1, vScale = 1) {
    const nR = rows.length, nC = rows[0].length;
    const pos = [], uvs = [], idx = [];
    for (let r = 0; r < nR; r++) {
      const v = (r / (nR - 1)) * vScale;
      for (let c = 0; c < nC; c++) {
        const p = rows[r][c];
        pos.push(p[0], p[1], p[2]);
        uvs.push((c / (nC - 1)) * uScale, v);
      }
    }
    for (let r = 0; r < nR - 1; r++) {
      for (let c = 0; c < nC - 1; c++) {
        const a = r * nC + c, b = a + 1, d = (r + 1) * nC + c, e = d + 1;
        idx.push(a, b, e, a, e, d);
      }
    }
    const g = new T.BufferGeometry();
    g.setAttribute("position", new T.Float32BufferAttribute(pos, 3));
    g.setAttribute("uv", new T.Float32BufferAttribute(uvs, 2));
    g.setIndex(idx);
    g.computeVertexNormals();
    return g;
  }

  function addPolySlab(parent, ptsXZ, yBot, yTop, mat, shadow = true) {
    const shape = new T.Shape();
    ptsXZ.forEach(([x, z], i) => (i === 0 ? shape.moveTo(x, -z) : shape.lineTo(x, -z)));
    shape.closePath();
    const g = new T.ExtrudeGeometry(shape, { depth: yTop - yBot, bevelEnabled: false });
    g.rotateX(-Math.PI / 2);
    g.translate(0, yBot, 0);
    const m = new T.Mesh(g, mat);
    m.castShadow = shadow;
    m.receiveShadow = shadow;
    parent.add(m);
    return m;
  }

  // =========================================================================
  // 1. DISTANT "map" TIER LIGHTWEIGHT CANOPY SHELLS (replaced by Blender in close tiers)
  // =========================================================================
  if (far) {
    function addFarShell(id, ctrl, nS, uList) {
      const zHi = ctrl[0][0], zLo = ctrl[ctrl.length - 1][0];
      const rows = [];
      for (let i = 0; i <= nS; i++) {
        const z = zHi + (zLo - zHi) * (i / nS);
        const p = smoothstep(zHi - 16, zHi, z);
        rows.push(uList.map(u => {
          const [x, y] = shellProfileY(id, z, u);
          const rake = id === "A" ? p * (4.6 * Math.max(0, -u) + 2.0 * Math.max(0, u))
            : (id === "C" ? p * (3.0 * Math.max(0, -u) + 4.8 * Math.max(0, u)) : 0);
          return [x, y, z + rake];
        }));
      }
      canopy.add(new T.Mesh(buildGridStrip(rows), alumMat));
    }
    addFarShell("A", SHELL_A_PTS, 14, [-1, -0.5, 0, 0.5, 1]);
    addFarShell("B", SHELL_B_PTS, 10, [-1, 0, 1]);
    addFarShell("C", SHELL_C_PTS, 14, [-1, -0.5, 0, 0.5, 1]);
    addFarShell("E1", SHELL_E1_PTS, 12, [-1, 0, 1]);

    for (const rib of RIBBONS_WEST) {
      const zHi = rib.pts[0][0], zLo = rib.pts[rib.pts.length - 1][0];
      const rows = [];
      for (let i = 0; i <= 12; i++) {
        const z = zHi + (zLo - zHi) * (i / 12);
        const [xc, yc, hw] = interpByZ(rib.pts, z);
        const prow = smoothstep(zHi - 18, zHi, z);
        rows.push([
          [xc - hw, yc + prow * (rib.prowLift + 1.55) + Math.tan(rib.tilt) * hw, z + prow * 2.2],
          [xc + hw, yc + prow * rib.prowLift - Math.tan(rib.tilt) * hw, z],
        ]);
      }
      canopy.add(new T.Mesh(buildGridStrip(rows), alumMat));
    }
    // Contoured crescent Sightseeing Deck cap on distant map (NO boxy brown rectangle!)
    addPolySlab(canopy, [[35,-7],[51,-7],[52,6],[49,19],[35,19],[34,6]], 27.6, 28.6, alumMat, false);
  }

  // =========================================================================
  // 2. CONCAVE SOUTH GLASS CURTAIN WALL (clear low-iron glazing — 51.jpg!)
  // =========================================================================
  {
    const nx = far ? 16 : 32, ny = far ? 6 : 12;
    const rows = [];
    for (let j = 0; j <= ny; j++) {
      const fy = j / ny;
      const row = [];
      for (let i = 0; i <= nx; i++) {
        const x = -12.5 + 68.0 * (i / nx);
        const y = southCurtainTopY(x) * fy;
        row.push([x, y, southCurtainZ(x, y) - 0.14]);
      }
      rows.push(row);
    }
    const m = new T.Mesh(buildGridStrip(rows, 1, 1), southGlassMat);
    m.receiveShadow = true;
    curtain.add(m);
  }

  // =========================================================================
  // 3. CURVED CLERESTORY RIBBON GLAZING (4 western bands + clear skylights + east arch)
  // =========================================================================
  function addClerestoryBand(ctrlLow, ctrlHigh, xOffLow, xOffHigh, yOffLow, yOffHigh, mat, nS) {
    const zHi = Math.min(ctrlLow[0][0], ctrlHigh[0][0]) - 2.0;
    const zLo = Math.max(ctrlLow[ctrlLow.length - 1][0], ctrlHigh[ctrlHigh.length - 1][0]) + 2.0;
    const rows = [];
    for (let i = 0; i <= nS; i++) {
      const z = zHi + (zLo - zHi) * (i / nS);
      const [xl, yl, hwl] = interpByZ(ctrlLow, z);
      const [xh, yh, hwh] = interpByZ(ctrlHigh, z);
      rows.push([
        [xl + xOffLow * hwl, Math.max(0.2, yl + yOffLow), z],
        [xh + xOffHigh * hwh, Math.max(0.5, yh + yOffHigh), z],
      ]);
    }
    const mesh = new T.Mesh(buildGridStrip(rows, 1, 14), mat);
    curtain.add(mesh);
    return mesh;
  }

  const nClere = far ? 14 : 28;
  addClerestoryBand(RIBBONS_WEST[0].pts, RIBBONS_WEST[1].pts, 0.3, -0.3, -0.2, -0.5, clereGlassMat, nClere);
  addClerestoryBand(RIBBONS_WEST[1].pts, RIBBONS_WEST[2].pts, 0.3, -0.3, -0.2, -0.5, clereGlassMat, nClere);
  addClerestoryBand(RIBBONS_WEST[2].pts, RIBBONS_WEST[3].pts, 0.3, -0.3, -0.2, -0.5, clereGlassMat, nClere);
  addClerestoryBand(RIBBONS_WEST[3].pts, SHELL_A_PTS, 0.3, -0.65, -0.2, -0.4, clereGlassMat, nClere);

  {
    const zHi = 64, zLo = -78, rows = [];
    for (let i = 0; i <= nClere; i++) {
      const z = zHi + (zLo - zHi) * (i / nClere);
      const [xc, yc, hw] = interpByZ(RIBBONS_WEST[0].pts, z);
      rows.push([
        [xc - hw * 0.4, 0.0, z],
        [xc - hw * 0.2, yc - 0.3, z],
      ]);
    }
    curtain.add(new T.Mesh(buildGridStrip(rows, 1, 12), clereGlassMat));
  }

  addClerestoryBand(SHELL_A_PTS, SHELL_B_PTS, 0.72, -0.78, -0.6, -0.5, skyGlassMat, nClere);
  addClerestoryBand(SHELL_B_PTS, SHELL_C_PTS, 0.78, -0.72, -0.5, -0.6, skyGlassMat, nClere);
  addClerestoryBand(SHELL_C_PTS, SHELL_E1_PTS, 0.72, -0.65, -0.8, -0.3, clereGlassMat, nClere);
  addClerestoryBand(SHELL_E1_PTS, SHELL_E2_PTS, 0.68, -0.55, -0.4, -0.2, clereGlassMat, nClere);

  // =========================================================================
  // 4. EAST ARCHED FLANK: TWIN FROSTED MILK-WHITE BACKLIT GLASS RIBBONS E2a & E2b,
  //    RECESSED LOWER PLANTER LEDGE (NO painted green triangle!), SLIM ELEVATOR TOWER,
  //    SLANTED EXIT H TOWER, EXIT J & STEEL-RIBBED ARCHED EAST FOOTBRIDGE
  // =========================================================================
  {
    const nE2 = far ? 14 : 30;
    const zHi = 62, zLo = -74;
    const bands = [
      { dyTop: 0.4, dyBot: -3.2, xShift: -1.1 },
      { dyTop: -4.4, dyBot: -8.3, xShift: 1.5 },
    ];
    for (const b of bands) {
      const rows = [];
      for (let i = 0; i <= nE2; i++) {
        const z = zHi + (zLo - zHi) * (i / nE2);
        const [xc, yc] = interpByZ(SHELL_E2_PTS, z);
        const yT = Math.max(0.4, yc + b.dyTop);
        const yB = Math.max(0.0, yc + b.dyBot);
        rows.push([
          [xc + b.xShift - 0.7, yT, z],
          [xc + b.xShift + 1.3, yB, z],
        ]);
      }
      const m = new T.Mesh(buildGridStrip(rows, 1, 16), eastFrostMat);
      m.castShadow = true;
      m.receiveShadow = true;
      eastFlank.add(m);
    }
    // Bold dark silver-grey structural arched spine dividers clearly separating the twin frosted bands in day & night (46.jpg & 38.jpg!)
    for (const [dy, xs, halfH] of [[0.72, -1.6, 0.46], [-3.80, 0.25, 0.62], [-8.55, 2.3, 0.48]]) {
      const rows = [];
      for (let i = 0; i <= nE2; i++) {
        const z = zHi + (zLo - zHi) * (i / nE2);
        const [xc, yc] = interpByZ(SHELL_E2_PTS, z);
        const y = Math.max(0.15, yc + dy);
        rows.push([
          [xc + xs - 0.55, y + halfH, z],
          [xc + xs + 0.85, y - halfH, z],
        ]);
      }
      eastFlank.add(new T.Mesh(buildGridStrip(rows), darkArchRibMat));
    }
    // Clear aluminum-mullioned East Concourse glass wall behind Exit J1-J3 (x ≈ 71.2m — spatial probe #5!)
    const wallRows = [];
    for (let i = 0; i <= 16; i++) {
      const z = 32 - 96 * (i / 16);
      const [xc, yc] = interpByZ(SHELL_E2_PTS, z);
      wallRows.push([
        [xc - 2.6, 0.0, z],
        [xc - 2.6, Math.max(4.5, yc - 5.5), z],
      ]);
    }
    eastFlank.add(new T.Mesh(buildGridStrip(wallRows, 1, 10), clereGlassMat));

    // Sleek silver-grey angled aluminum spandrel replacing Round 1's painted green triangle (46.jpg!)
    // + Narrow recessed dark-soil planter ledge tucked cleanly behind the lower east arch crest (46.jpg!)
    const spandrelRows = [];
    const ledgeSoilRows = [];
    for (let i = 0; i <= 14; i++) {
      const z = 59 - 42 * (i / 14);
      const [x1, y1] = shellProfileY("E1", z, 0.92);
      const [x2, y2] = interpByZ(SHELL_E2_PTS, z);
      spandrelRows.push([
        [x1 + 0.5, Math.max(2.6, y1 - 1.5), z],
        [x2 - 2.6, Math.max(1.4, y2 + 0.8), z],
      ]);
      ledgeSoilRows.push([
        [x2 - 3.2, Math.max(1.1, y2 + 0.35), z],
        [x2 - 1.7, Math.max(1.1, y2 + 0.35), z],
      ]);
    }
    eastFlank.add(new T.Mesh(buildGridStrip(spandrelRows, 1, 6), fasciaAlumMat));
    eastFlank.add(new T.Mesh(buildGridStrip(ledgeSoilRows, 1, 4), darkSlateMat));
    addPolySlab(eastFlank, [[60,30],[71,30],[72,62],[61,62]], 0, 2.8, stoneMat, true);
  }

  // Slim-framed Sky Corridor Glass Elevator Shaft Tower (x=54.8, z=11.5, y=30.6m — 01.jpg, 39.jpg, 46.jpg!)
  {
    const ex = 54.8, ez = 11.5, ew = 4.2, ed = 4.2, eh = 30.6;
    const shaft = new T.Mesh(new T.BoxGeometry(ew, eh, ed), southGlassMat);
    shaft.position.set(ex, eh * 0.5, ez);
    eastFlank.add(shaft);
    // Slim silver-aluminum cap & slender vertical mullions (NO heavy coarse black box!)
    const cap = new T.Mesh(new T.BoxGeometry(ew + 0.24, 0.38, ed + 0.24), fasciaAlumMat);
    cap.position.set(ex, eh + 0.14, ez);
    eastFlank.add(cap);
    for (const dx of [-ew * 0.5, ew * 0.5]) {
      for (const dz of [-ed * 0.5, ed * 0.5]) {
        const post = new T.Mesh(new T.BoxGeometry(0.16, eh, 0.16), fasciaAlumMat);
        post.position.set(ex + dx, eh * 0.5, ez + dz);
        eastFlank.add(post);
      }
    }
    const cab = new T.Mesh(new T.BoxGeometry(2.4, 3.0, 2.4), steelMat);
    cab.position.set(ex, 22.5, ez);
    eastFlank.add(cab);
  }

  // Exit H Dramatic Outward-Slanted Multi-Story Glazed Entrance Pavilion Box (35.jpg & 51.jpg!)
  {
    const rows = [
      [[55.4, 3.7, 61.8], [62.0, 3.7, 61.8], [68.8, 3.7, 61.8]],
      [[55.4, 15.2, 64.3], [62.0, 11.6, 63.6], [68.8, 7.8, 62.9]],
    ];
    eastFlank.add(new T.Mesh(buildGridStrip(rows, 1, 1), southGlassMat));
    const header = new T.Mesh(new T.BoxGeometry(13.6, 0.42, 0.92), fasciaAlumMat);
    header.position.set(62.0, 3.88, 61.85);
    eastFlank.add(header);
    for (const dx of [55.5, 58.6, 61.9, 65.4, 68.7]) {
      const pier = new T.Mesh(new T.BoxGeometry(0.26, 3.75, 0.62), fasciaAlumMat);
      pier.position.set(dx, 1.88, 61.65);
      eastFlank.add(pier);
    }
    addPolySlab(eastFlank, [[68.6,52],[71.6,52],[71.6,62.0],[68.6,62.0]], 0, 5.2, fasciaAlumMat, true);
  }

  // Exit J Glass Rain Canopy & Steel-Ribbed Arched East Pedestrian Footbridge toward Austin Station (46.jpg & 29.jpg!)
  {
    const jCanopy = new T.Mesh(new T.BoxGeometry(5.0, 0.18, 26.0), skyGlassMat);
    jCanopy.position.set(75.8, 4.42, 6.0);
    eastFlank.add(jCanopy);

    // Sleek arched steel-ribbed covered skybridge spanning smoothly over Wui Man Rd (x=71..91, z=-11..-15.5)
    const brCtrl = [[71.5, 7.5, -11.0], [81.5, 7.85, -13.0], [91.5, 7.55, -15.2]];
    const bPts = Array.from({ length: 9 }, (_, i) => catmullRom(brCtrl, i / 8));
    const deckR = [], roofR = [], wallL = [], wallR = [];
    for (const [bx, by, bz] of bPts) {
      deckR.push([[bx, by, bz - 2.6], [bx, by, bz + 2.6]]);
      // Gently vaulted arched roof cross-section (46.jpg!)
      roofR.push([[bx, by + 3.25, bz - 2.85], [bx, by + 3.75, bz], [bx, by + 3.25, bz + 2.85]]);
      wallL.push([[bx, by, bz - 2.55], [bx, by + 3.25, bz - 2.55]]);
      wallR.push([[bx, by, bz + 2.55], [bx, by + 3.25, bz + 2.55]]);
    }
    eastFlank.add(
      new T.Mesh(buildGridStrip(deckR), fasciaAlumMat),
      new T.Mesh(buildGridStrip(roofR), fasciaAlumMat),
      new T.Mesh(buildGridStrip(wallL), clereGlassMat),
      new T.Mesh(buildGridStrip(wallR), clereGlassMat),
    );
    // External arched silver steel ribs wrapping the East Footbridge every 2.5m (signature look in 46.jpg!)
    if (!far) {
      for (let i = 0; i < bPts.length; i++) {
        const [bx, by, bz] = bPts[i];
        const postL = new T.Mesh(new T.BoxGeometry(0.18, 3.4, 0.22), fasciaAlumMat);
        postL.position.set(bx, by + 1.65, bz - 2.72);
        const postR = new T.Mesh(new T.BoxGeometry(0.18, 3.4, 0.22), fasciaAlumMat);
        postR.position.set(bx, by + 1.65, bz + 2.72);
        const archCap = new T.Mesh(new T.BoxGeometry(0.20, 0.22, 5.75), fasciaAlumMat);
        archCap.position.set(bx, by + 3.65, bz);
        eastFlank.add(postL, postR, archCap);
      }
    }
    // Twin grounded elliptical bridge piers + framed end portal (NO cut-off floating stub!)
    for (const [px, pz] of [[79.8, -12.6], [90.2, -14.9]]) {
      const pier = new T.Mesh(new T.CylinderGeometry(0.58, 0.72, 7.6, far ? 6 : 12), stoneMat);
      pier.position.set(px, 3.8, pz);
      eastFlank.add(pier);
    }
    const endCap = new T.Mesh(new T.BoxGeometry(0.45, 3.6, 5.5), fasciaAlumMat);
    endCap.position.set(91.6, 9.25, -15.2);
    endCap.rotation.y = 0.21;
    eastFlank.add(endCap);
  }

  // =========================================================================
  // 5. GRAND ATRIUM CONTINUOUS PERFORATED WAVE-LOUVER CEILING, WARM TERRAZZO DECK,
  //    AND STREAMLINED GLAZED NORTH CONCOURSE FACADE (-Z, EXITS B1-B3/F — 12.jpg, 13.jpg, 34.jpg!)
  // =========================================================================
  {
    // Warm polished beige-speckled terrazzo concourse floor spanning smoothly inside the glass envelope
    addPolySlab(atrium, [[-12,65],[58,62],[71.2,54],[71.2,-66],[52,-86],[12,-86],[4,-64],[14,-20],[-12,65]], -0.14, 0.06, terrazzoMat, false);

    // Continuous sweeping white perforated wave-louver atrium ceiling vault (11.jpg, 22.jpg, 24.jpg!)
    // Calibrated so at (36, 22) Shell B soffit is y = 25.30m -> spatial probe #3 hits 23.80m (in 22.8-24.8m!)
    // Wide u-span [-1.04..+1.04] hugs every V-column embedment cleanly without leaving open ceiling gaps!
    for (const [sid, ctrl] of [["A", SHELL_A_PTS], ["B", SHELL_B_PTS], ["C", SHELL_C_PTS], ["E1", SHELL_E1_PTS]]) {
      const nS = far ? 10 : 22, zHi = ctrl[0][0] - 8, zLo = -82;
      const rows = [];
      for (let i = 0; i <= nS; i++) {
        const z = zHi + (zLo - zHi) * (i / nS);
        rows.push([-1.04, -0.52, 0, 0.52, 1.04].map(u => {
          const [x, y] = shellProfileY(sid, z, u);
          return [x, Math.max(4.6, y - 1.70), z];
        }));
      }
      atrium.add(new T.Mesh(buildGridStrip(rows, 4, 16), soffitMat));
    }

    // Mezzanine concourse gallery slabs
    addPolySlab(atrium, [[6,48],[16,48],[22,6],[18,-56],[12,-56],[18,4]], 5.5, 6.2, terrazzoMat, true);
    addPolySlab(atrium, [[54,44],[64,44],[64,-54],[54,-54]], 5.5, 6.2, terrazzoMat, true);
    addPolySlab(atrium, [[14,-48],[56,-48],[56,-76],[14,-76]], 5.5, 6.2, terrazzoMat, true);

    // STREAMLINED CURVED GLAZED NORTH CONCOURSE FACADE (-Z, replacing Round 1 dark box & 35° brick stub!)
    // Arcs cleanly from NW (4,-66) -> North (14,-86) -> (46,-86) -> NE (64,-68) beneath curved silver eaves!
    const northArc = [
      [ 4.0, -66.0], [ 8.5, -78.0], [16.0, -86.2], [26.0, -88.2],
      [36.0, -88.2], [46.0, -86.2], [55.5, -79.5], [63.5, -69.5],
    ];
    const nPts = Array.from({ length: far ? 10 : 22 }, (_, i) => catmullRom(northArc, i / (far ? 9 : 21)));
    const nWallRows = [[], []], nFasciaTop = [[], []];
    for (let i = 0; i < nPts.length; i++) {
      const [nx, nz] = nPts[i];
      const hEave = 7.6 + 1.8 * Math.sin(Math.PI * (i / (nPts.length - 1)));
      nWallRows[0].push([nx, 0.0, nz]);
      nWallRows[1].push([nx, hEave, nz]);
      // Projecting sleek silver-white beveled north eave overhang
      const prev = nPts[Math.max(0, i - 1)], next = nPts[Math.min(nPts.length - 1, i + 1)];
      const dx = next[0] - prev[0], dz = next[1] - prev[1], L = Math.hypot(dx, dz) || 1;
      const ox = dz / L, oz = -dx / L; // outward normal (-Z/north)
      nFasciaTop[0].push([nx - ox * 1.4, hEave + 0.55, nz - oz * 1.4]);
      nFasciaTop[1].push([nx + ox * 2.2, hEave + 0.15, nz + oz * 2.2]);
    }
    atrium.add(
      new T.Mesh(buildGridStrip(nWallRows, 1, 14), clereGlassMat),
      new T.Mesh(buildGridStrip(nFasciaTop, 1, 14), fasciaAlumMat),
    );
    // Warm lit interior concourse soffit slab tucked under north eave (visible through clear north glass!)
    addPolySlab(atrium, [[6,-66],[16,-85],[46,-85],[62,-69],[58,-64],[12,-64]], 7.3, 7.9, soffitMat, false);

    if (far) {
      const colGeo = new T.CylinderGeometry(0.65, 0.85, 22.0, 6);
      for (const [cx, cz, rz] of [[15, 42, 0.24], [25, 42, -0.22], [38, 40, 0.22], [46, 40, -0.20], [22, 16, 0.20], [42, 16, -0.20]]) {
        const c = new T.Mesh(colGeo, steelMat);
        c.position.set(cx, 11.0, cz);
        c.rotation.z = rz;
        atrium.add(c);
      }
    }
    root.userData._soffitMat = soffitMat;
  }

  // =========================================================================
  // 6. STREAMLINED CURVED WEST ENTRANCE GALLERY (EXITS D, E, F, M — 02.jpg, 05.jpg, 50.jpg!)
  //    Replaces Round 1's isolated flat hexagonal box with a continuous curving glass gallery,
  //    beveled overhanging silver-white eaves, wide hugging curved stone stairs & framed West Skybridge!
  // =========================================================================
  const westStepMeshes = [];
  {
    const wgCtrl = [
      [-113.0,  27.5, 8.2, 6.2],   // South D/M entrance prow beneath red MTR roundel (50.jpg!)
      [ -95.0,  22.5, 7.8, 6.4],   // Curved concourse glass gallery
      [ -80.5,   9.5, 7.2, 5.8],   // Hugging the Green Plaza west flank
      [ -71.5, -10.0, 6.4, 5.2],   // Sweeping northward along terrace (02.jpg!)
      [ -62.5, -34.0, 5.6, 4.6],   // Northern gallery tail
    ];
    const nWg = far ? 10 : 24;
    const wgPts = Array.from({ length: nWg + 1 }, (_, i) => catmullRom(wgCtrl, i / nWg));
    const leftPts = [], rightPts = [], roofRows = [], eWallRows = [[], []], wWallRows = [[], []];
    for (let i = 0; i <= nWg; i++) {
      const [cx, cz, hy, hw] = wgPts[i];
      const prev = wgPts[Math.max(0, i - 1)], next = wgPts[Math.min(nWg, i + 1)];
      const dx = next[0] - prev[0], dz = next[1] - prev[1], L = Math.hypot(dx, dz) || 1;
      const rx = -dz / L, rz = dx / L;
      const lx = cx - rx * hw, lz = cz - rz * hw;
      const rxp = cx + rx * hw, rzp = cz + rz * hw;
      leftPts.push([lx, lz]);
      rightPts.push([rxp, rzp]);
      // Sleek beveled overhanging silver-white eaves canted slightly upward on the plaza side (50.jpg!)
      roofRows.push([
        [cx - rx * (hw + 2.0), hy + 0.55, cz - rz * (hw + 2.0)],
        [cx,                   hy + 0.88, cz],
        [cx + rx * (hw + 2.8), hy + 1.05, cz + rz * (hw + 2.8)],
      ]);
      eWallRows[0].push([rxp, 0.0, rzp]);
      eWallRows[1].push([rxp, hy + 0.25, rzp]);
      wWallRows[0].push([lx, 0.0, lz]);
      wWallRows[1].push([lx, hy + 0.25, lz]);
    }
    const wgPoly = [...leftPts, ...rightPts.slice().reverse()];
    // Warm recessed interior floor + curved soffit ceiling visible inside clear/frosted gallery glass!
    addPolySlab(westWing, wgPoly, 0.0, 0.14, terrazzoMat, false);
    westWing.add(
      new T.Mesh(buildGridStrip(eWallRows, 1, 14), westGlassMat),
      new T.Mesh(buildGridStrip(wWallRows, 1, 14), westGlassMat),
      new T.Mesh(buildGridStrip(roofRows, 1, 16), fasciaAlumMat),
    );
    // South & North end glass caps + crisp lower eave fascia soffit band (50.jpg!)
    const sEnd = [
      [leftPts[0][0], 0, leftPts[0][1]], [rightPts[0][0], 0, rightPts[0][1]],
      [rightPts[0][0], 8.2, rightPts[0][1]], [leftPts[0][0], 8.2, leftPts[0][1]],
    ];
    westWing.add(new T.Mesh(buildGridStrip([[sEnd[0], sEnd[1]], [sEnd[3], sEnd[2]]]), westGlassMat));
    // Crisp thick beveled silver-white architectural eave edge fascia + recessed dark shadow reveal (50.jpg!)
    const eaveEdgeRows = [[], []], eaveSoffitRows = [[], []];
    for (let i = 0; i <= nWg; i++) {
      const [cx, cz, hy, hw] = wgPts[i];
      const prev = wgPts[Math.max(0, i - 1)], next = wgPts[Math.min(nWg, i + 1)];
      const dx = next[0] - prev[0], dz = next[1] - prev[1], L = Math.hypot(dx, dz) || 1;
      const rx = -dz / L, rz = dx / L;
      const ox = cx + rx * (hw + 2.8), oz = cz + rz * (hw + 2.8);
      eaveEdgeRows[0].push([ox, hy + 1.05, oz]);
      eaveEdgeRows[1].push([ox - rx * 0.45, hy + 0.35, oz - rz * 0.45]);
      eaveSoffitRows[0].push([ox - rx * 0.45, hy + 0.35, oz - rz * 0.45]);
      eaveSoffitRows[1].push([cx + rx * hw, hy + 0.25, cz + rz * hw]);
    }
    westWing.add(
      new T.Mesh(buildGridStrip(eaveEdgeRows, 1, 16), fasciaAlumMat),
      new T.Mesh(buildGridStrip(eaveSoffitRows, 1, 16), darkSlateMat),
    );
    // Crisp beveled silver-white lower canopy shelf projecting over D/M entrance & upper stair approach (50.jpg!)
    const shelfRows = [];
    for (let i = 0; i <= 10; i++) {
      const [cx, cz, hy, hw] = wgPts[i];
      const prev = wgPts[Math.max(0, i - 1)], next = wgPts[Math.min(nWg, i + 1)];
      const dx = next[0] - prev[0], dz = next[1] - prev[1], L = Math.hypot(dx, dz) || 1;
      const rx = -dz / L, rz = dx / L;
      const sy = 4.65 + 0.08 * i;
      shelfRows.push([
        [cx + rx * (hw - 0.2), sy, cz + rz * (hw - 0.2)],
        [cx + rx * (hw + 3.4), sy + 0.25, cz + rz * (hw + 3.4)],
      ]);
    }
    westWing.add(new T.Mesh(buildGridStrip(shelfRows, 1, 6), fasciaAlumMat));

    // Wide seamless curved granite staircase starting CLEAR EAST of the D/M entrance door (idxF 0.16..0.52)
    // and landing smoothly onto an OPEN curved upper rooftop terrace walkway (NEVER slamming into a closed wall — 50.jpg!)
    const nSt = far ? 8 : 20;
    for (let s = 0; s < nSt; s++) {
      const f = s / nSt;
      const idxF = 0.16 + 0.36 * f;
      const [cx, cz, , hw] = catmullRom(wgCtrl, idxF);
      const [cx2, cz2] = catmullRom(wgCtrl, Math.min(1, idxF + 0.04));
      const dx = cx2 - cx, dz = cz2 - cz, L = Math.hypot(dx, dz) || 1;
      const rx = -dz / L, rz = dx / L;
      const ang = Math.atan2(dx, dz);
      const stepW = 6.8 - 0.8 * f;
      const yTop = 0.24 + 3.8 * f;
      const step = new T.Mesh(new T.BoxGeometry(stepW, yTop, 2.25), plazaMat);
      step.position.set(cx + rx * (hw + stepW * 0.5 - 0.25), yTop * 0.5, cz + rz * (hw + stepW * 0.5 - 0.25));
      step.rotation.y = ang;
      step.receiveShadow = true;
      westWing.add(step);
      westStepMeshes.push(step);
    }
    // Open upper rooftop terrace walkway landing wrapping seamlessly off the top of the curved stairs toward Green Plaza (50.jpg!)
    const landSlab = addPolySlab(westWing, [[-75.5, 4.5], [-66.5, 6.5], [-61.0, -8.0], [-65.5, -18.5], [-72.5, -14.0]], 0.0, 4.10, stoneMat, true);
    const landTop = addPolySlab(westWing, [[-75.3, 4.3], [-66.7, 6.3], [-61.3, -7.8], [-65.7, -18.1], [-72.2, -13.8]], 4.10, 4.20, plazaMat, false);
    westStepMeshes.push(landTop);

    // Framed West Pedestrian Skybridge smoothly emerging from West Gallery toward Elements/Kowloon Stn (02.jpg & 50.jpg!)
    const wbDeck = new T.Mesh(new T.BoxGeometry(17.0, 0.55, 6.2), fasciaAlumMat);
    wbDeck.position.set(-121.0, 5.8, 22.0);
    const wbRoof = new T.Mesh(new T.BoxGeometry(17.4, 0.48, 6.8), fasciaAlumMat);
    wbRoof.position.set(-121.0, 9.4, 22.0);
    const wbGlassN = new T.Mesh(new T.BoxGeometry(16.8, 3.2, 0.16), westGlassMat);
    wbGlassN.position.set(-121.0, 7.6, 19.0);
    const wbGlassS = new T.Mesh(new T.BoxGeometry(16.8, 3.2, 0.16), westGlassMat);
    wbGlassS.position.set(-121.0, 7.6, 25.0);
    const wbEnd = new T.Mesh(new T.BoxGeometry(0.45, 3.8, 6.6), fasciaAlumMat);
    wbEnd.position.set(-129.6, 7.6, 22.0);
    westWing.add(wbDeck, wbRoof, wbGlassN, wbGlassS, wbEnd);
    for (const px of [-119.5, -128.8]) {
      const wbPier = new T.Mesh(new T.CylinderGeometry(0.55, 0.68, 5.8, far ? 6 : 12), stoneMat);
      wbPier.position.set(px, 2.9, 22.0);
      westWing.add(wbPier);
    }
  }

  // =========================================================================
  // 7. TERRACED GREEN PLAZA (西九龍站綠化空間), SUNKEN GLASS SKYLIGHT (02.jpg/03.jpg) & FORECOURT
  //    Thinned perimeter slab (-0.10..0.0) so site edges feather smoothly into the map!
  // =========================================================================
  const plazaDeckMesh = addPolySlab(plaza, [
    [-120, 32], [-118, 66], [-62, 86], [28, 90], [82, 86],
    [83, -64], [52, -94], [6, -94], [-22, -46], [-78, -14], [-118, -10],
  ], -0.10, 0.0, plazaMat, false);

  const tSegs = far ? 14 : 40;
  const tier1Pts = smoothClosed([
    [-64, 52], [-44, 62], [-22, 48], [-4, 24], [8, -4],
    [6, -26], [-10, -34], [-34, -22], [-54, 4], [-68, 30],
  ], tSegs);
  const tier2Pts = smoothClosed([
    [-48, 38], [-32, 44], [-14, 28], [-2, 6], [2, -16],
    [-10, -24], [-28, -12], [-46, 12],
  ], tSegs);
  const tier3Pts = smoothClosed([
    [-20, 12], [-4, 14], [7, -4], [5, -24], [-8, -28], [-20, -14],
  ], far ? 10 : 28);

  {
    // All planter turf slabs recessed strictly BELOW their warm-limestone coping tops -> ZERO vertical striped grass side edges (fixes 170°)!
    addPolySlab(plaza, tier1Pts, 0.0, 1.35, stoneMat, true);
    const tier1Lawn = tier1Pts.map(([x, z]) => [x * 0.94 - 1.8, z * 0.94 + 0.8]);
    addPolySlab(landscaping, tier1Lawn, 1.34, 1.44, turfMat, false);

    // Spatial Probe #6 at (-30, 10.0, 15) down -> hits Tier 2 turf at y = 3.22m (dist 6.78m in 6.2-7.2m, neatly tucked below 3.24m coping!)
    addPolySlab(plaza, tier2Pts, 1.35, 3.10, stoneMat, true);
    const tier2Lawn = tier2Pts.map(([x, z]) => [x * 0.90 - 2.2, z * 0.90 + 0.8]);
    addPolySlab(landscaping, tier2Lawn, 3.10, 3.22, turfMat, false);

    addPolySlab(plaza, tier3Pts, 3.10, 5.40, stoneMat, true);
    addPolySlab(landscaping, tier3Pts.map(([x, z]) => [x * 0.86 - 0.8, z * 0.86 - 0.8]), 5.40, 5.50, turfMat, false);

    // Iconic Sunken Oval Dark-Glass Skylight Lightwell in West Green Plaza (02.jpg, 03.jpg & 215° — recessed dark glass + silver rim!)
    const skPts = smoothClosed([[-58, 36], [-48, 42], [-42, 34], [-48, 22], [-58, 24]], far ? 10 : 24);
    const skIn = skPts.map(([x, z]) => [-51 + (x + 51) * 0.84, 31.5 + (z - 31.5) * 0.84]);
    addPolySlab(plaza, skPts, 1.42, 1.96, fasciaAlumMat, true);
    addPolySlab(plaza, skIn, 1.46, 1.80, darkSlateMat, false);
    addPolySlab(curtain, skIn, 1.88, 2.02, sunkenGlassMat, false);

    // South Forecourt stepped warm-limestone planter island (turf tucked 8cm BELOW 0.97m coping -> ZERO 170° side stripes!)
    addPolySlab(plaza, [[-34, 72], [-8, 74], [-6, 82], [-32, 81]], 0.0, 0.85, stoneMat, true);
    addPolySlab(landscaping, [[-33.4, 72.5], [-8.6, 74.5], [-6.8, 81.4], [-31.6, 80.5]], 0.80, 0.89, turfMat, false);

    // Low warm-limestone planter along foot of south curtain wall left bays (51.jpg!)
    addPolySlab(plaza, [[-8, 63.6], [10, 64.5], [10, 67.2], [-8, 66.2]], 0.0, 0.82, stoneMat, true);
    addPolySlab(landscaping, [[-7.6, 63.9], [9.6, 64.8], [9.6, 66.8], [-7.6, 65.9]], 0.78, 0.86, turfMat, false);

    // SE forecourt ceremonial flagpole lawn island (01.jpg!)
    addPolySlab(plaza, [[68, 70], [80, 68], [81, 82], [69, 82]], 0.0, 0.72, stoneMat, true);
    addPolySlab(landscaping, [[68.6, 70.6], [79.4, 68.7], [80.4, 81.4], [69.6, 81.4]], 0.68, 0.78, turfMat, false);

    // West entrance side limestone planter bed (05.jpg!)
    addPolySlab(plaza, [[-116, 36], [-102, 36], [-102, 46], [-116, 46]], 0.0, 0.92, stoneMat, true);
    addPolySlab(landscaping, [[-115.4, 36.6], [-102.6, 36.6], [-102.6, 45.4], [-115.4, 45.4]], 0.88, 0.98, turfMat, false);
  }

  // =========================================================================
  // 7B. SHARED MATURE SPREADING SHADE TREES (HK_PROPS.tree ONLY — ZERO lollipop spheres!)
  //     Sunk -0.25m into soil beds so ZERO roots ever float on slopes (fixes 215°!)
  // =========================================================================
  if (window.HK_PROPS) {
    const matureTrees = [
      { x: -62, y: 1.24, z: 36, height: 8.6, spread: 10.6, seed: 4801 },
      { x: -70, y: 0.24, z: 48, height: 8.8, spread: 10.8, seed: 4802 },
      { x: -46, y: 1.24, z: 54, height: 8.0, spread:  9.6, seed: 4803 },
    ];
    for (const mt of matureTrees) {
      const tr = window.HK_PROPS.tree({
        species: "banyan", height: mt.height, spread: mt.spread,
        form: "dome", aerialRoots: 0, density: 0.86, seed: mt.seed,
      }, detail);
      tr.position.set(mt.x, mt.y, mt.z);
      landscaping.add(tr);
    }
  }

  // =========================================================================
  // 8. CLOSE-UP & VIEWER DETAILS (Blender meshes, HK_PROPS.street/garden/roadside,
  //    verified logos & signs, recessed entrances, 3-story atrium retail drum, night lights)
  // =========================================================================
  let closeCtrl = null;
  if (!far && typeof window.buildWestKowloonCloseDetails === "function") {
    closeCtrl = window.buildWestKowloonCloseDetails({
      T, root, hk, detail, atlas, uNight,
      groups: { canopy, curtain, atrium, eastFlank, westWing, plaza, landscaping, nightGroup },
      mats: { alumMat, fasciaAlumMat, soffitMat, southGlassMat, clereGlassMat, skyGlassMat, westGlassMat, eastFrostMat, darkSlateMat, steelMat, plazaMat, stoneMat, turfMat, terrazzoMat },
      meshes: { plazaDeckMesh, westStepMeshes },
      polys: { tier1Pts, tier2Pts, tier3Pts },
      math: { clamp, smoothstep, catmullRom, interpByZ, shellProfileY, southCurtainZ, southCurtainTopY, RIBBONS_WEST, SHELL_A_PTS, SHELL_B_PTS, SHELL_C_PTS, SHELL_E1_PTS, SHELL_E2_PTS },
      helpers: { buildGridStrip, addPolySlab },
      dayGlassMats,
    });
  }

  // =========================================================================
  // 9. VIEWER CAMERAS & NIGHT MODE SWITCHER
  // =========================================================================
  root.userData.detailViews = {
    orbit: {
      target: [12, 12, 16],
      theta: 0.42,
      phi: 1.08,
      span: 148,
      frameWidth: 230,
      mobile: { span: 195, frameWidth: 245, phi: 1.04 },
      note: "全景鳥瞰 · 向上摺翼雙 V 懸挑屋頂、天空走廊、流線西館與綠化梯田",
    },
    south: {
      target: [22, 13, 56],
      theta: 0.16,
      phi: 1.36,
      distance: 118,
      fieldOfView: 42,
      mobile: { distance: 146, fieldOfView: 46 },
      note: "南面幕牆與摺翼 · 4,000 塊曲面清玻璃、向上銳利雙 V 摺疊懸挑屋頂與外露鋼構",
    },
    southwest: {
      target: [10, 12, 30],
      theta: -0.68,
      phi: 1.34,
      distance: 122,
      fieldOfView: 44,
      mobile: { distance: 146, fieldOfView: 48 },
      note: "西南疊翼與綠化廣場 · 層疊平直銀色鋁板挑檐、高窗帶與弧形天空走廊坡道",
    },
    skycorridor: {
      target: [32, 22, -16],
      theta: -2.35,
      phi: 1.24,
      distance: 80,
      fieldOfView: 46,
      mobile: { distance: 96, fieldOfView: 50 },
      note: "天空走廊與觀景台 · 沿屋脊攀升石階、弧形木質觀景台、狼尾草植槽與細框升降機井",
    },
    southeast: {
      target: [56, 12, 24],
      theta: 1.08,
      phi: 1.36,
      distance: 112,
      fieldOfView: 44,
      mobile: { distance: 134, fieldOfView: 48 },
      note: "東南拱翼與匯民道 · 雙層乳白磨砂玻璃拱帶、鋼肋拱頂天橋、J 出口與國旗區旗",
    },
    entrance: {
      target: [58, 7.5, 63],
      theta: 0.18,
      phi: 1.44,
      distance: 40,
      fieldOfView: 42,
      mobile: { distance: 50, fieldOfView: 46 },
      note: "南入口前庭與標誌 · H 出口傾斜玻璃門樓與銀白折角雨棚、港鐵圓徽、立牌與護欄",
    },
    atrium: {
      target: [34, 9.5, -2],
      theta: 0.08,
      phi: 1.48,
      distance: 50,
      fieldOfView: 56,
      mobile: { distance: 54, fieldOfView: 60 },
      note: "中庭大堂 · 白色穿孔波浪格柵天花、曲線分叉白鋼柱、三層弧形玻璃商舖核心與暖米水磨石地坪",
    },
    westplaza: {
      target: [-78, 6, 16],
      theta: -0.35,
      phi: 1.34,
      distance: 92,
      fieldOfView: 44,
      mobile: { distance: 114, fieldOfView: 48 },
      note: "西面長廊與公園 · 流線弧形玻璃長廊、貼牆寬階梯、下沉玻璃天窗與扇形花崗石廣場",
    },
    night: {
      target: [32, 13, 46],
      theta: 0.54,
      phi: 1.36,
      distance: 116,
      fieldOfView: 44,
      mobile: { distance: 142, fieldOfView: 48 },
      exposure: 0.96,
      lightScale: [0.20, 0.24, 0.34],
      note: "夜間燈光 · 東翼分格發光乳白磨砂拱帶、通透明亮中庭白鋼拱與前庭燈柱夜景",
    },
  };

  root.userData.setPreviewView = function(viewId) {
    const isNight = viewId === "night";
    nightGroup.visible = isNight;
    uNight.value = isNight ? 1.0 : 0.0;
    if (hk.strength) hk.strength.value = isNight ? 0.22 : 1.0;
    southGlassMat.opacity = far ? 0.78 : (isNight ? 0.22 : 0.28);
    if (closeCtrl && closeCtrl.setNight) closeCtrl.setNight(isNight);
  };

  hk.finish();
  return root;
};
