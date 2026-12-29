// Close-up & viewer PBR surfaces, metric GLSL shaders, and high-res facade textures for tamar-cgc (Round 2 Overhaul).
// Resolves all material/glass/metal/stone/turf/edge-fade findings (#3, #4, #8, #9, #11, #12, #13, #14, #16, #17):
// - Crystal-clear low-reflection architectural glazing for ALL ground lobbies, CEO atrium, LegCo drum & iBakery Café (ZERO fake skyscrapers!)
// - Luminous satin-white micro-brushed aluminium panels (CGO inverted-L & CEO outer frame, crisp up to 3m)
// - Ink-black obsidian East Wing & LegCo Office Block glazing; cool slate-steel West Wing; dark gunmetal LegCo low block
// - Dual-tone normal-shaded LegCo oval saucer canopy (sleek silver rim, deep charcoal-grey concave underside)
// - Continuous vertical-grain warm honey-cedar timber veneer for LegCo Chamber cone (zero tile grid!)
// - Tri-planar weathered flamed-grey granite steps (zero stretched risers, zero zebra stripes), 45-deg diamond park walkways,
//   flamed granite drop-off columns, bold striped LegCo driveway, weathered off-form concrete, glossy black granite bamboo planters,
//   richer emerald-olive subtropical turf, and darkened dark-map edge fade eliminating any light halo.
window.buildTamarSurfaces = function({ T, hk, atlas, onMap, FC_X, FC_Z }) {
  const street = window.HK_PROPS.street({
    hk,
    detail: atlas ? "mapExterior" : "viewer",
    ground: "",
  });

  const nightU = { value: 0 };
  const DECL = street.STREET + `
    uniform float tmNight;
    #define tmN() normalize((hkLocal * vec4(inverseTransformDirection(normal, viewMatrix), 0.0)).xyz)
    vec2 tmFace(vec3 p, vec3 n){ return abs(n.y) > 0.68 ? p.xz : (abs(n.x) > abs(n.z) ? vec2(p.z, p.y) : vec2(p.x, p.y)); }
    float tmFine(vec2 q){ return max(length(fwidth(q)), 1e-4); }
    float tmSiteEdge(vec3 p){
      float zNorth = -227.0 + 0.08 * p.x;
      float zSW = 148.0 + 0.50 * p.x;
      float ex = smoothstep(-89.5, -73.0, p.x) * (1.0 - smoothstep(98.0, 113.5, p.x));
      float ez = smoothstep(zNorth + 5.0, zNorth + 22.0, p.z)
               * (1.0 - smoothstep(118.2, 127.0, p.z))
               * (1.0 - smoothstep(zSW - 10.0, zSW, p.z));
      return clamp(ex * ez, 0.0, 1.0);
    }
  `;
  const HOLD = `
    float lum0 = dot(outgoingLight, vec3(0.30, 0.55, 0.15)) / max(dot(diffuseColor.rgb, vec3(0.30, 0.55, 0.15)), 0.01);
    outgoingLight = mix(outgoingLight, diffuseColor.rgb * lum0, 0.72);
  `;
  // Darken outer edge colour MUCH faster than alpha so dark map basemap (#0c1821 -> linear ~0.003,0.009,0.016) never shows a pale halo!
  const EDGE_MAP = onMap
    ? `float te = tmSiteEdge(hkPos);
       float colFade = smoothstep(0.54, 0.98, te);
       float alpFade = smoothstep(0.0, 0.50, te);
       outgoingLight = mix(vec3(0.003, 0.009, 0.016), outgoingLight, colFade);
       diffuseColor.a *= alpFade;`
    : ``;

  function shade(mat, key, body, fadeEdge = false) {
    if (fadeEdge && onMap) {
      mat.transparent = true;
      mat.depthWrite = true;
    }
    hk.shader(mat, "tm2-" + key + (onMap ? "-map" : "-v"), body + (fadeEdge ? EDGE_MAP : ""), {
      ...street.uniforms(),
      tmNight: nightU,
    }, DECL);
    return mat;
  }

  // =========================================================================
  // 1. HIGH-RES 1024x1024 UPPER TOWER CURTAIN-WALL TEXTURES
  // =========================================================================
  function makeCurtainTex(opts) {
    const { base, glassDeep, mullion, transom, spandrel, cols, rows, warm, seed, blinds, spandrelFrac = 0.24 } = opts;
    const t = hk.canvas(1024, 1024, (c, w, h) => {
      c.fillStyle = base;
      c.fillRect(0, 0, w, h);
      const r = hk.rng(seed);
      const cw = w / cols, rh = h / rows;
      for (let ry = 0; ry < rows; ry++) {
        const y0 = ry * rh;
        for (let cx = 0; cx < cols; cx++) {
          const x0 = cx * cw;
          const v = r();
          c.fillStyle = v > 0.5 ? glassDeep : base;
          c.fillRect(x0 + 2, y0 + 2, cw - 4, rh * (1 - spandrelFrac));
          if (v > 0.34) {
            c.fillStyle = warm
              ? (v > 0.70 ? "rgba(255,232,188,0.18)" : "rgba(204,218,226,0.10)")
              : (v > 0.65 ? "rgba(218,232,240,0.18)" : "rgba(162,190,204,0.10)");
            c.fillRect(x0 + cw * 0.14, y0 + rh * 0.10, cw * 0.72, rh * 0.09);
          }
          if (blinds && v > 0.56) {
            const drop = rh * (0.14 + 0.30 * r());
            c.fillStyle = warm ? "rgba(145,155,162,0.14)" : "rgba(182,196,204,0.20)";
            c.fillRect(x0 + 3, y0 + 3, cw - 6, drop);
          }
          c.fillStyle = "rgba(6,10,14,0.32)";
          c.fillRect(x0 + 2, y0 + 2, cw - 4, 3);
          c.fillRect(x0 + 2, y0 + 2, 3, rh * (1 - spandrelFrac));
        }
        c.fillStyle = spandrel;
        c.fillRect(0, y0 + rh * (1 - spandrelFrac), w, rh * spandrelFrac);
        c.fillStyle = "rgba(6,10,14,0.48)";
        c.fillRect(0, y0 + rh - 2, w, 2);
      }
      for (let i = 0; i <= cols; i++) {
        const x = Math.round(i * cw);
        const major = i % 4 === 0;
        c.fillStyle = "rgba(6,10,14,0.46)";
        c.fillRect(x - (major ? 3 : 2), 0, major ? 7 : 5, h);
        c.fillStyle = mullion;
        c.fillRect(x - (major ? 2 : 1), 0, major ? 4 : 3, h);
      }
      c.fillStyle = transom;
      for (let j = 0; j <= rows; j++) {
        c.fillRect(0, Math.round(j * rh) - 1, w, 2);
      }
    });
    t.wrapS = t.wrapT = T.RepeatWrapping;
    t.anisotropy = 8;
    return t;
  }

  function makeNightWindowTex(cols, rows, warmBias, seed) {
    const t = hk.canvas(512, 512, (c, w, h) => {
      c.fillStyle = "#000000";
      c.fillRect(0, 0, w, h);
      const r = hk.rng(seed);
      const cw = w / cols, rh = h / rows;
      for (let ry = 0; ry < rows; ry++) {
        if (r() > 0.62) continue;
        for (let cx = 0; cx < cols; cx++) {
          const v = r();
          if (v > 0.62) {
            c.fillStyle = v > 0.85
              ? (warmBias ? "#ffd488" : "#dceeff")
              : (warmBias ? "#e5a552" : "#a8cde6");
            c.fillRect(cx * cw + 3, ry * rh + rh * 0.16, cw - 6, rh * 0.44);
          }
        }
      }
    });
    t.wrapS = t.wrapT = T.RepeatWrapping;
    return t;
  }

  // Clean metric harbour-sky Fresnel reflection shader for close-up curtain walls (ZERO pixelated fake skyscrapers, ZERO wavy stripe glitch!)
  function applyCurtainSky(mat, key, skyBoost, horizonHex, zenithHex, panePitch = 2.4) {
    const hc = new T.Color(horizonHex), zc = new T.Color(zenithHex);
    shade(mat, "csky2-" + key, `
      vec3 cn = tmN();
      vec3 cview = normalize(cameraPosition - hkPos);
      vec3 refl = reflect(-cview, cn);
      float ndv = abs(dot(cn, cview));
      float fres = 0.20 + 0.56 * pow(1.0 - clamp(ndv, 0.0, 1.0), 2.3);
      vec2 paneId = floor(vec2((hkPos.x + hkPos.z) / ${panePitch.toFixed(2)}, hkPos.y / 4.0));
      float pTilt = (hsHash(paneId) - 0.5) * 0.14;
      float floorBand = 0.86 + 0.24 * smoothstep(0.16, 0.80, fract(hkPos.y / 4.0));
      float skyT = smoothstep(-0.18, 0.50, refl.y + pTilt);
      float cloud = hsValue(vec2(atan(refl.z, refl.x) * 2.2, refl.y * 5.0 + 1.5)) * 0.6 + hsValue(vec2(atan(refl.z, refl.x) * 5.5, refl.y * 11.0)) * 0.4;
      // Broad smooth sky/context reflection bands across the curtain wall (authentic large-scale reflection contrast without fake pixel buildings!)
      float broadBand = hsValue(vec2((hkPos.x + hkPos.z) * 0.065 + refl.x * 1.6, hkPos.y * 0.055 + refl.y * 1.4));
      float reflShift = 0.62 + 0.72 * smoothstep(0.22, 0.80, broadBand);
      vec3 skyCol = mix(vec3(${hc.r.toFixed(3)}, ${hc.g.toFixed(3)}, ${hc.b.toFixed(3)}), vec3(${zc.r.toFixed(3)}, ${zc.g.toFixed(3)}, ${zc.b.toFixed(3)}), skyT);
      skyCol = mix(skyCol, vec3(0.80, 0.85, 0.86), smoothstep(0.50, 0.86, cloud) * 0.30 * skyT);
      skyCol *= floorBand * reflShift * (1.0 - 0.72 * tmNight);
      outgoingLight = mix(outgoingLight, skyCol, clamp(fres * ${skyBoost.toFixed(2)}, 0.0, 0.78));
    `);
    return mat;
  }

  // CGO West Wing & High Block Bridge: cool slate-steel architectural blue-grey dominated by dense vertical mullions (ref 01/14/23!)
  const westTex = makeCurtainTex({
    base: "#334650", glassDeep: "#283942", mullion: "rgba(186,196,204,0.92)",
    transom: "rgba(30,42,50,0.52)", spandrel: "rgba(34,46,54,0.88)",
    cols: 20, rows: 8, warm: false, seed: 101, blinds: true, spandrelFrac: 0.22,
  });
  westTex.repeat.set(2.6, 3.6);
  const westNightMap = makeNightWindowTex(20, 8, false, 701);
  westNightMap.repeat.set(2.6, 3.6);
  const westGlass = new T.MeshStandardMaterial({
    color: 0xffffff, map: westTex, emissiveMap: westNightMap,
    emissive: new T.Color(0xffffff), emissiveIntensity: 0,
    roughness: 0.24, metalness: 0.34,
  });
  applyCurtainSky(westGlass, "cgo_west", 0.58, 0x5c7584, 0x9ec0d4, 2.4);

  // CGO East Wing: sleek dark slate-green-grey reflective architectural glass calibrated to 22.jpg (#414c49) & 04/05/23.jpg (Fixes F[25]!)
  const eastTex = makeCurtainTex({
    base: "#3c4c48", glassDeep: "#2e3c39", mullion: "rgba(112,124,120,0.92)",
    transom: "rgba(88,100,96,0.84)", spandrel: "rgba(32,42,40,0.92)",
    cols: 18, rows: 8, warm: false, seed: 202, blinds: true, spandrelFrac: 0.24,
  });
  eastTex.repeat.set(2.4, 3.2);
  const eastNightMap = makeNightWindowTex(18, 8, true, 702);
  eastNightMap.repeat.set(2.4, 3.2);
  const eastGlass = new T.MeshStandardMaterial({
    color: 0xffffff, map: eastTex, emissiveMap: eastNightMap,
    emissive: new T.Color(0xffffff), emissiveIntensity: 0,
    roughness: 0.14, metalness: 0.28,
  });
  applyCurtainSky(eastGlass, "cgo_east", 0.84, 0x627570, 0xa6bab4, 2.6);

  // LegCo 14-Storey Office Block: sleek dark slate-green-grey reflective square-grid curtain wall (Fixes F[25], ref 01/06/21/24!)
  const legcoOffTex = makeCurtainTex({
    base: "#344342", glassDeep: "#273433", mullion: "rgba(106,118,116,0.92)",
    transom: "rgba(84,96,94,0.84)", spandrel: "rgba(28,38,37,0.92)",
    cols: 18, rows: 8, warm: false, seed: 255, blinds: true, spandrelFrac: 0.22,
  });
  legcoOffTex.repeat.set(2.8, 2.4);
  const legcoNightMap = makeNightWindowTex(18, 8, true, 755);
  legcoNightMap.repeat.set(2.8, 2.4);
  const legcoOffGlass = new T.MeshStandardMaterial({
    color: 0xffffff, map: legcoOffTex, emissiveMap: legcoNightMap,
    emissive: new T.Color(0xffffff), emissiveIntensity: 0,
    roughness: 0.14, metalness: 0.30,
  });
  applyCurtainSky(legcoOffGlass, "legco_off", 0.80, 0x5e7170, 0xa0b4b2, 2.4);

  // LegCo South Council Connecting Wing: bright translucent silver-grey-aqua glazing matching the circular drum (Fixes #13, ref 14/23/26!)
  const legcoLowTex = makeCurtainTex({
    base: "#5b727a", glassDeep: "#4b616a", mullion: "rgba(210,218,222,0.92)",
    transom: "rgba(155,168,175,0.78)", spandrel: "rgba(76,92,100,0.88)",
    cols: 22, rows: 4, warm: false, seed: 268, blinds: true, spandrelFrac: 0.20,
  });
  legcoLowTex.repeat.set(3.2, 1.2);
  const legcoLowGlass = new T.MeshStandardMaterial({
    color: 0xffffff, map: legcoLowTex,
    roughness: 0.18, metalness: 0.30,
  });
  applyCurtainSky(legcoLowGlass, "legco_low", 0.62, 0x7c97a2, 0xb8d4e0, 2.2);

  // CGO High Block Bridge glazing (cool slate-grey steel matching West Wing!)
  const bridgeTex = makeCurtainTex({
    base: "#384b56", glassDeep: "#2c3d47", mullion: "rgba(196,204,210,0.92)",
    transom: "rgba(34,46,54,0.56)", spandrel: "rgba(38,50,58,0.86)",
    cols: 24, rows: 4, warm: true, seed: 303, blinds: true, spandrelFrac: 0.22,
  });
  bridgeTex.repeat.set(3.4, 1.2);
  const bridgeNightMap = makeNightWindowTex(24, 4, true, 703);
  bridgeNightMap.repeat.set(3.4, 1.2);
  const bridgeGlass = new T.MeshStandardMaterial({
    color: 0xffffff, map: bridgeTex, emissiveMap: bridgeNightMap,
    emissive: new T.Color(0xffffff), emissiveIntensity: 0,
    roughness: 0.22, metalness: 0.34,
  });
  applyCurtainSky(bridgeGlass, "cgo_bridge", 0.56, 0x627c8c, 0xa2c4d8, 2.4);

  // =========================================================================
  // 1B. GENUINELY TRANSPARENT LOW-REFLECTION ARCHITECTURAL GLAZING (NO FAKE SKYSCRAPERS!)
  // Resolves Finding #4 (Ground Lobbies/Colonnades/iBakery), #3 (LegCo Drum) & #8 (CEO Atrium)!
  // =========================================================================
  function makeClearGlass(key, tintHex, baseAlpha, skySpec, jointGrid = null) {
    const m = new T.MeshStandardMaterial({
      color: tintHex, roughness: 0.08, metalness: 0.12,
      transparent: true, opacity: baseAlpha, depthWrite: false, side: T.DoubleSide,
    });
    const gridCode = jointGrid ? `
      vec3 gn = tmN(); vec2 gq = tmFace(hkPos, gn); float gfw = tmFine(gq);
      vec2 gd = min(fract(gq / vec2(${jointGrid[0].toFixed(2)}, ${jointGrid[1].toFixed(2)})),
                    1.0 - fract(gq / vec2(${jointGrid[0].toFixed(2)}, ${jointGrid[1].toFixed(2)})))
                * vec2(${jointGrid[0].toFixed(2)}, ${jointGrid[1].toFixed(2)});
      float gseam = (1.0 - smoothstep(0.004, 0.012 + gfw, min(gd.x, gd.y))) * min(1.0, 0.025 / gfw);
      diffuseColor.a = clamp(diffuseColor.a + gseam * 0.45, 0.0, 0.92);
      outgoingLight = mix(outgoingLight, vec3(0.08, 0.11, 0.13), gseam * 0.65);
    ` : ``;
    shade(m, "clear-" + key, `
      vec3 cn = tmN();
      vec3 cview = normalize(cameraPosition - hkPos);
      float ndv = abs(dot(cn, cview));
      float fres = pow(1.0 - clamp(ndv, 0.0, 1.0), 3.6);
      // Clean subtle sky-sheen reflection only at grazing angles — zero fake opaque skyscrapers!
      vec3 skyTint = mix(vec3(0.54, 0.68, 0.76), vec3(0.10, 0.16, 0.24), tmNight);
      outgoingLight = mix(outgoingLight, skyTint, fres * ${skySpec.toFixed(2)});
      diffuseColor.a = clamp(diffuseColor.a + fres * 0.28, 0.10, 0.72);
      ${gridCode}
    `);
    return m;
  }

  // Ground-floor recessed lobbies, LegCo colonnade, East entrance, Civic Square & iBakery Café (78% transparent!)
  const lobbyGlass = makeClearGlass("lobby", 0x90b4be, 0.22, 0.34, null);
  // CEO Office North Ceremonial point-fixed glass atrium (74% transparent with crisp silicone spider-grid!)
  const ceoGlass = makeClearGlass("ceo", 0x7ea8b8, 0.26, 0.38, [2.4, 1.8]);
  // LegCo Cylindrical Chamber outer curtain glazing (80% transparent so honey-cedar cone shines crystal-clear!)
  const drumGlass = makeClearGlass("drum", 0xa2c4ce, 0.20, 0.34, null);
  // Frameless tempered glass balustrades (LegCo 4F, East bamboo terrace, gallery rail, waterfront roof)
  const railGlass = makeClearGlass("rail", 0xacd0d8, 0.32, 0.36, null);

  // =========================================================================
  // 2. ARCHITECTURAL ALUMINIUM CLADDING, SOFFIT, STEEL, BRONZE & CORRUGATED METAL
  // Crisp micro-brushed satin finishes up to 3m (Fixes Findings #1, #3, #8, #12, #17!)
  // =========================================================================
  // Luminous snow-white satin brushed aluminium cladding (CGO inverted-L portal frame, LegCo white portals, ref 14/21/22!)
  const portalSilver = new T.MeshStandardMaterial({
    color: 0xeef2f4, roughness: 0.36, metalness: 0.20,
  });
  shade(portalSilver, "snow-alu", HOLD + `
    vec3 n = tmN(); vec2 q = tmFace(hkPos, n); float fw = tmFine(q);
    float near = 1.0 - smoothstep(0.002, 0.020, fw);
    vec2 sz = vec2(2.10, 3.20);
    vec2 g = q / sz, id = floor(g), d = min(fract(g), 1.0 - fract(g)) * sz;
    // Ultra-crisp subtle 8mm architectural shadow joints (NO thick black tile lines!)
    float joint = (1.0 - smoothstep(0.003, 0.0085 + fw, min(d.x, d.y))) * min(1.0, 0.014 / fw);
    // Crisp high-frequency anisotropic brushed aluminium micro-grain visible at 3m!
    float brush = hsValue(vec2(q.x * 16.0, q.y * 140.0)) * 0.5 + hsHash(floor(vec2(q.x * 48.0, q.y * 260.0))) * 0.5;
    float panelTone = 0.965 + 0.055 * hsHash(id + 3.1);
    float patina = 1.0 - 0.045 * smoothstep(0.55, 0.92, hsValue(vec2(q.x * 1.1, q.y * 0.14)));
    outgoingLight *= panelTone * patina * (1.0 + near * 0.07 * (brush - 0.5)) * (1.0 - 0.32 * joint);
  `);

  // CEO Office bright crisp cool silver-white large-panel aluminium outer frame (tall 1.8m x 3.8m panels, calibrated to 29.jpg!)
  const ceoFrameMat = new T.MeshStandardMaterial({
    color: 0xd4e2ec, roughness: 0.34, metalness: 0.26,
  });
  shade(ceoFrameMat, "ceo-white-alu3", `
    float lum0 = dot(outgoingLight, vec3(0.30, 0.55, 0.15)) / max(dot(diffuseColor.rgb, vec3(0.30, 0.55, 0.15)), 0.01);
    outgoingLight = mix(outgoingLight, diffuseColor.rgb * lum0, 0.30);
    vec3 n = tmN(); vec2 q = tmFace(hkPos, n); float fw = tmFine(q);
    float near = 1.0 - smoothstep(0.002, 0.020, fw);
    vec2 sz = vec2(1.85, 3.80);
    vec2 g = q / sz, id = floor(g), d = min(fract(g), 1.0 - fract(g)) * sz;
    float joint = (1.0 - smoothstep(0.003, 0.008 + fw, min(d.x, d.y))) * min(1.0, 0.014 / fw);
    float brush = hsValue(vec2(q.x * 18.0, q.y * 150.0)) * 0.55 + hsHash(floor(vec2(q.x * 52.0, q.y * 240.0))) * 0.45;
    float panelTone = 0.97 + 0.045 * hsHash(id + 11.7);
    outgoingLight *= panelTone * (1.0 + near * 0.065 * (brush - 0.5)) * (1.0 - 0.30 * joint);
  `);

  // CGO Portal West Inner Wall horizontal dark-metallic closely-spaced louvers (ref 11.jpg & 23.jpg!)
  const portalInnerLouverMat = new T.MeshStandardMaterial({
    color: 0x5c6870, roughness: 0.42, metalness: 0.24,
  });
  shade(portalInnerLouverMat, "portal-inner-louver2", HOLD + `
    vec3 n = tmN(); vec2 q = tmFace(hkPos, n); float fw = tmFine(q);
    float pitch = 0.28;
    float fy = fract(q.y / pitch);
    float blade = smoothstep(0.18, 0.36, fy) * (1.0 - smoothstep(0.70, 0.88, fy));
    float mullX = 1.0 - smoothstep(0.015, 0.035 + fw, min(fract(q.x / 2.4), 1.0 - fract(q.x / 2.4)) * 2.4);
    float shadeVal = mix(0.42, 1.24, blade) * (1.0 - 0.32 * mullX);
    outgoingLight = (outgoingLight + vec3(0.022, 0.027, 0.032) * (1.0 - tmNight)) * shadeVal;
  `);

  // High Block Bridge warm-grey continuous metallic soffit ceiling (ref 11.jpg & 26.jpg!)
  const soffitMat = new T.MeshStandardMaterial({
    color: 0xb6bab2, roughness: 0.44, metalness: 0.24,
  });
  shade(soffitMat, "soffit2", HOLD + `
    vec2 sq = hkPos.xz;
    vec2 sf = max(fwidth(sq), vec2(1e-4));
    vec2 pSz = vec2(2.4, 1.8);
    vec2 gd = min(fract(sq / pSz), 1.0 - fract(sq / pSz)) * pSz;
    float seam = max(1.0 - smoothstep(0.005, 0.014 + sf.x, gd.x), 1.0 - smoothstep(0.005, 0.014 + sf.y, gd.y));
    float groove = 1.0 - smoothstep(0.035, 0.07 + sf.y, abs(fract(sq.y / 6.0 + 0.25) - 0.5) * 6.0);
    float tone = 0.95 + 0.08 * hsHash(floor(sq / pSz));
    outgoingLight = (outgoingLight + vec3(0.055, 0.056, 0.052) * (1.0 - tmNight)) * tone * (1.0 - 0.30 * seam) * (1.0 - 0.48 * groove);
    if (tmNight > 0.5 && hkPos.y > 65.0) outgoingLight += vec3(0.24, 0.21, 0.17);
  `);

  // Bright satin silver-white aluminium ceiling panels for LegCo Drop-off & iBakery Café soffits (ref 12.jpg & 16.jpg!)
  const colSoffitMat = new T.MeshStandardMaterial({
    color: 0xe6ebee, roughness: 0.34, metalness: 0.24,
  });
  shade(colSoffitMat, "col-soffit2", HOLD + `
    vec2 sq = hkPos.xz; vec2 sf = max(fwidth(sq), vec2(1e-4));
    vec2 pSz = vec2(1.45, 1.45);
    vec2 gd = min(fract(sq / pSz), 1.0 - fract(sq / pSz)) * pSz;
    float seam = max(1.0 - smoothstep(0.004, 0.010 + sf.x, gd.x), 1.0 - smoothstep(0.004, 0.010 + sf.y, gd.y));
    outgoingLight = (outgoingLight + vec3(0.11, 0.115, 0.118) * (1.0 - tmNight)) * (0.96 + 0.06 * hsHash(floor(sq / pSz))) * (1.0 - 0.28 * seam);
  `);

  // Brushed architectural silver aluminium (fins, louvers, railings, mullions, 3D "立" emblem)
  const aluBright = street.steel(new T.MeshStandardMaterial({
    color: 0xd6dce0, roughness: 0.30, metalness: 0.60,
  }), { tint: [0.78, 0.80, 0.82], blur: 0.09, wave: 0.014, grain: 0.55, key: "alu-bright2" });

  // Medium-dark anodised gunmetal architectural fins (LegCo Low Council Wing & CEO East fine dark louvers, ref 14/19/27!)
  const aluMidDark = new T.MeshStandardMaterial({
    color: 0x454d53, roughness: 0.38, metalness: 0.52,
  });
  shade(aluMidDark, "alu-middark", HOLD + `
    vec3 n = tmN(); vec2 q = tmFace(hkPos, n);
    outgoingLight *= 0.94 + 0.10 * hsValue(vec2(q.x * 8.0, q.y * 1.4));
  `);

  // LegCo floating cantilevered oval saucer roof canopy: sleek silver outer edge & crown + DEEP CHARCOAL CONCAVE UNDERSIDE (ref 09/20/25/30!)
  const canopyMat = new T.MeshStandardMaterial({
    color: 0xd0d6da, roughness: 0.38, metalness: 0.36,
  });
  shade(canopyMat, "legco-canopy2", HOLD + `
    vec3 n = tmN();
    vec2 cp = hkPos.xz - vec2(51.6, -52.2);
    float cr = length(cp), ca = atan(cp.y, cp.x);
    float rf = max(length(fwidth(cp)), 1e-4);
    float radSeam = abs(fract(ca * 48.0 / 6.28318) - 0.5) * cr * 6.28318 / 48.0;
    float ringSeam = abs(fract(cr / 2.2) - 0.5) * 2.2;
    float seam = max(1.0 - smoothstep(0.006, 0.018 + rf, radSeam), 1.0 - smoothstep(0.006, 0.018 + rf, ringSeam));
    // Concave underside (n.y < -0.10) drops cleanly to deep charcoal-grey metallic shadow dish!
    float under = smoothstep(-0.04, -0.35, n.y);
    vec3 rimCol = vec3(0.76, 0.78, 0.80);
    vec3 dishCol = vec3(0.20, 0.22, 0.24);
    vec3 baseCol = mix(rimCol, dishCol, under);
    baseCol *= (0.94 + 0.09 * hsHash(vec2(floor(ca * 48.0 / 6.28318), floor(cr / 2.2)))) * (1.0 - 0.32 * seam);
    outgoingLight = baseCol * lum0;
  `);

  // Dark anodised architectural charcoal-black aluminium (mullions, spandrels, security fence, bollards)
  const aluDark = street.steel(new T.MeshStandardMaterial({
    color: 0x1d2328, roughness: 0.40, metalness: 0.54,
  }), { tint: [0.18, 0.20, 0.22], blur: 0.14, wave: 0.018, grain: 0.42, key: "alu-dark2" });

  // Dark vertical corrugated fluted cladding (LegCo East Entrance & Bamboo Courtyard, ref 21.jpg & 13.jpg!)
  const corrugatedDarkMat = new T.MeshStandardMaterial({
    color: 0x22272b, roughness: 0.46, metalness: 0.42,
  });
  shade(corrugatedDarkMat, "corrug-dark", HOLD + `
    vec3 n = tmN(); vec2 q = tmFace(hkPos, n);
    float flute = 0.55 + 0.45 * sin(q.x * 6.28318 / 0.14);
    outgoingLight *= mix(0.45, 1.25, flute);
  `);

  // Muted dark bronze-taupe anodised vertical louvers calibrated to 29.jpg (#3f4147 overall with recessed dark glazing!)
  const bronzeFin = new T.MeshStandardMaterial({
    color: 0x625a54, roughness: 0.38, metalness: 0.38,
  });
  shade(bronzeFin, "ceo-bronze3", `
    float lum0 = dot(outgoingLight, vec3(0.30, 0.55, 0.15)) / max(dot(diffuseColor.rgb, vec3(0.30, 0.55, 0.15)), 0.01);
    outgoingLight = mix(outgoingLight, diffuseColor.rgb * lum0, 0.48);
    vec3 n = tmN(); vec2 q = tmFace(hkPos, n);
    float near = 1.0 - smoothstep(0.003, 0.025, tmFine(q));
    float brushed = 0.92 + 0.14 * hsValue(vec2(q.x * 12.0, q.y * 0.9));
    outgoingLight *= brushed * (0.94 + 0.10 * hsHash(floor(q / vec2(1.25, 4.0)))) * (1.0 + near * 0.08 * (hsHash(floor(q * 120.0)) - 0.5));
  `);

  // Pure bright architectural white trim / canopies (LegCo East portal, CEO thin canopy) & cool anodised silver-white LegCo South Louver Box (24.jpg)
  const whiteTrim = new T.MeshStandardMaterial({ color: 0xf2f4f5, roughness: 0.36, metalness: 0.14 });
  shade(whiteTrim, "white-panel2", HOLD + `
    vec3 n = tmN(); vec2 q = tmFace(hkPos, n); float fw = tmFine(q);
    vec2 g = q / vec2(1.8, 1.4); vec2 d = min(fract(g), 1.0 - fract(g)) * vec2(1.8, 1.4);
    float seam = (1.0 - smoothstep(0.003, 0.009 + fw, min(d.x, d.y))) * min(1.0, 0.015 / fw);
    outgoingLight *= (0.97 + 0.045 * hsHash(floor(g))) * (1.0 - 0.22 * seam);
  `);
  const legcoLouverMat = new T.MeshStandardMaterial({ color: 0xa6b2bc, roughness: 0.42, metalness: 0.38 });
  shade(legcoLouverMat, "legco-louver-alu2", `
    float lum0 = dot(outgoingLight, vec3(0.30, 0.55, 0.15)) / max(dot(diffuseColor.rgb, vec3(0.30, 0.55, 0.15)), 0.01);
    outgoingLight = mix(outgoingLight, diffuseColor.rgb * lum0, 0.35);
    vec3 n = tmN(); vec2 q = tmFace(hkPos, n);
    outgoingLight *= 0.90 + 0.12 * hsHash(floor(q / vec2(0.50, 3.6)));
  `);

  // =========================================================================
  // 3. WEATHERED FAIR-FACED CONCRETE, TRI-PLANAR FLAMED GRANITE & DIAMOND WALKWAYS
  // Resolves Findings #9, #13, #14, #16!
  // =========================================================================
  // Weathered off-form architectural concrete calibrated to 10.jpg (#9c9e93) & 17/18.jpg!
  const concreteMat = new T.MeshStandardMaterial({ color: 0xb9bbb2, roughness: 0.86, metalness: 0.02 });
  shade(concreteMat, "fairface2", HOLD + `
    vec3 n = tmN(); vec2 q = tmFace(hkPos, n); float fw = tmFine(q);
    float near = 1.0 - smoothstep(0.004, 0.028, fw);
    vec2 sz = vec2(2.4, 1.2);
    vec2 g = q / sz, id = floor(g), f = fract(g);
    vec2 d = min(f, 1.0 - f) * sz;
    float joint = (1.0 - smoothstep(0.004, 0.012 + fw, min(d.x, d.y))) * min(1.0, 0.022 / fw);
    vec2 tieCell = (fract(g * vec2(2.0, 2.0)) - 0.5) * (sz * 0.5);
    float tieHole = (1.0 - smoothstep(0.016, 0.030 + fw, length(tieCell))) * near * step(abs(n.y), 0.55);
    // Subtle natural weathering streaks (layered gently with shared HK_PROPS.weather!)
    float mott = 0.88 + 0.16 * hsValue(q * 0.55) + 0.08 * (hsValue(q * 3.8) - 0.5) + 0.06 * (hsHash(id) - 0.5);
    float grime = 1.0 - 0.14 * exp(-max(hkPos.y, 0.0) * 1.1) * (0.45 + 0.55 * hsValue(q * 1.8));
    float streak = 1.0 - 0.10 * smoothstep(0.50, 0.86, hsValue(vec2(q.x * 2.8, q.y * 0.18))) * step(abs(n.y), 0.6);
    float grit = 1.0 + near * 0.14 * (hsHash(floor(q * 110.0)) - 0.5);
    outgoingLight *= mott * grime * streak * grit * (1.0 - 0.34 * joint) * (1.0 - 0.42 * tieHole);
  `);

  // Shared HK_PROPS.weather instance — wired BEFORE map edge fade on graniteBase so edge fade always stays outermost!
  const aged = window.HK_PROPS.weather({ hk, seed: "tamar-cgc" });

  // Site base flamed granite paving with darkened dark-map perimeter fade (ZERO glowing white-grey halo!)
  const graniteBase = street.paving(0xa6acab, [0.90, 0.75], 1);
  aged(graniteBase, "stone", { runs: 0, foot: 0, broad: 0.06, patch: 0, grain: 0.03, top: 0.18 });
  if (onMap) {
    graniteBase.transparent = true;
    graniteBase.depthWrite = false;
    const origCompile = graniteBase.onBeforeCompile;
    const origKey = graniteBase.customProgramCacheKey();
    graniteBase.customProgramCacheKey = () => origKey + "-tamar-fade2";
    graniteBase.onBeforeCompile = (s, r) => {
      origCompile(s, r);
      s.fragmentShader = s.fragmentShader.replace(
        "#include <opaque_fragment>",
        `
        float tmZn = -227.0 + 0.08 * hkPos.x;
        float tmZsw = 148.0 + 0.50 * hkPos.x;
        float tmEx = smoothstep(-89.5, -73.0, hkPos.x) * (1.0 - smoothstep(98.0, 113.5, hkPos.x));
        float tmEz = smoothstep(tmZn + 5.0, tmZn + 22.0, hkPos.z)
                   * (1.0 - smoothstep(118.2, 127.0, hkPos.z))
                   * (1.0 - smoothstep(tmZsw - 10.0, tmZsw, hkPos.z));
        float tmE = clamp(tmEx * tmEz, 0.0, 1.0);
        outgoingLight = mix(vec3(0.003, 0.009, 0.016), outgoingLight, smoothstep(0.54, 0.98, tmE));
        diffuseColor.a *= smoothstep(0.0, 0.50, tmE);
        #include <opaque_fragment>
        `
      );
    };
  }

  // Plaza flamed granite paving
  const graniteLight = street.paving(0xb4b8b5, [0.85, 0.75], 1);

  // Flamed pale-grey speckled granite columns for LegCo Drop-off colonnade (NO concrete tie-rod holes, ref 12.jpg!)
  const graniteColMat = new T.MeshStandardMaterial({ color: 0xb7bab7, roughness: 0.82, metalness: 0.02 });
  shade(graniteColMat, "granite-col", HOLD + `
    vec3 n = tmN(); vec2 q = tmFace(hkPos, n); float fw = tmFine(q);
    float near = 1.0 - smoothstep(0.003, 0.025, fw);
    float course = min(fract(hkPos.y / 1.15), 1.0 - fract(hkPos.y / 1.15)) * 1.15;
    float cj = (1.0 - smoothstep(0.003, 0.009 + fw, course)) * min(1.0, 0.018 / fw);
    float speck = hsHash(floor(q * 140.0)) * 0.55 + hsHash(floor(q * 310.0)) * 0.45;
    float tone = 0.93 + 0.10 * hsHash(vec2(floor(hkPos.y / 1.15), 4.2));
    outgoingLight *= tone * (1.0 + near * 0.22 * (speck - 0.5)) * (1.0 - 0.30 * cj);
  `);

  // Tri-planar weathered flamed-grey granite blocks for Amphitheatre tiers, side stairs & South portal stairs!
  // Completely fixes BOTH 17-r1.jpg zebra stripes AND 195-deg stretched stair risers!
  const graniteStep = new T.MeshStandardMaterial({ color: 0x9ca09d, roughness: 0.84, metalness: 0.02 });
  shade(graniteStep, "granite-step-tri", HOLD + `
    vec3 n = tmN(); vec2 q = tmFace(hkPos, n); float fw = tmFine(q);
    float near = 1.0 - smoothstep(0.003, 0.025, fw);
    vec2 sz = abs(n.y) > 0.65 ? vec2(0.92, 0.58) : vec2(0.92, 0.24);
    vec2 g = q / sz, id = floor(g), d = min(fract(g), 1.0 - fract(g)) * sz;
    float j = (1.0 - smoothstep(0.004, 0.011 + fw, min(d.x, d.y))) * min(1.0, 0.020 / fw);
    float speck = hsHash(floor(q * 135.0)) * 0.6 + hsHash(floor(q * 280.0)) * 0.4;
    float damp = 1.0 - 0.14 * smoothstep(0.55, 0.88, hsValue(q * 0.45 + 5.1));
    // Subtle natural vertical shading on risers so treads & risers read as monolithic grey stone (not black/white stripes!)
    float riserShade = mix(0.84, 1.02, clamp(abs(n.y), 0.0, 1.0));
    outgoingLight *= riserShade * damp * (0.93 + 0.12 * hsHash(id)) * (1.0 + near * 0.20 * (speck - 0.5)) * (1.0 - 0.34 * j);
  `);

  const seawallMat = new T.MeshStandardMaterial({ color: 0xa4aaa8, roughness: 0.84, metalness: 0.02 });
  shade(seawallMat, "seawall-pave", HOLD + `
    vec2 p = hkPos.xz; float fw = tmFine(p);
    vec2 g = p / vec2(0.90, 0.75), d = min(fract(g), 1.0 - fract(g)) * vec2(0.90, 0.75);
    float j = (1.0 - smoothstep(0.004, 0.012 + fw, min(d.x, d.y))) * min(1.0, 0.018 / fw);
    outgoingLight *= (0.93 + 0.12 * hsHash(floor(g))) * (1.0 - 0.34 * j);
  `, true);

  const graniteDark = new T.MeshStandardMaterial({ color: 0x4b5154, roughness: 0.82, metalness: 0.04 });
  shade(graniteDark, "granite-dark", HOLD + `
    vec2 p = hkPos.xz; float fw = tmFine(p);
    vec2 g = p / vec2(0.75, 0.65), d = min(fract(g), 1.0 - fract(g)) * vec2(0.75, 0.65);
    float j = (1.0 - smoothstep(0.004, 0.012 + fw, min(d.x, d.y))) * min(1.0, 0.018 / fw);
    outgoingLight *= (0.90 + 0.16 * hsHash(floor(g))) * (1.0 - 0.40 * j);
  `, onMap);

  // Polished glossy black granite for LegCo Bamboo Courtyard planters (ref 13.jpg!)
  const blackGraniteMat = new T.MeshStandardMaterial({ color: 0x161a1d, roughness: 0.18, metalness: 0.26 });
  shade(blackGraniteMat, "black-granite", HOLD + `
    vec3 n = tmN(); vec2 q = tmFace(hkPos, n); float fw = tmFine(q);
    vec2 g = q / vec2(0.85, 0.45), d = min(fract(g), 1.0 - fract(g)) * vec2(0.85, 0.45);
    float j = (1.0 - smoothstep(0.003, 0.008 + fw, min(d.x, d.y))) * min(1.0, 0.015 / fw);
    outgoingLight *= (0.92 + 0.14 * hsHash(floor(g))) * (1.0 - 0.45 * j);
  `);

  // 45-degree rotated warm-toned alternating light/dark checkered diamond flamed-granite park walkways (Fixes #15, ref 15/27.jpg!)
  const walkwayPave = new T.MeshStandardMaterial({ color: 0xa09c92, roughness: 0.84, metalness: 0.02 });
  shade(walkwayPave, "diamond-walk-r3", HOLD + `
    vec2 p = hkPos.xz; float fw = tmFine(p), near = 1.0 - smoothstep(0.003, 0.025, fw);
    // 45-degree rotated alternating light-buff / mid-grey granite diamond ashlar grid (0.46m pitch, matching 15.jpg & 27.jpg!)
    vec2 dp = vec2(p.x + p.y, p.x - p.y) * 0.70710678;
    vec2 g = dp / 0.46, id = floor(g), d = min(fract(g), 1.0 - fract(g)) * 0.46;
    float j = (1.0 - smoothstep(0.004, 0.011 + fw, min(d.x, d.y))) * min(1.0, 0.018 / fw);
    float checker = mod(id.x + id.y, 2.0);
    float speck = hsHash(floor(p * 140.0));
    vec3 lightStone = vec3(0.42, 0.41, 0.37);
    vec3 darkStone  = vec3(0.24, 0.25, 0.24);
    vec3 baseCol = mix(darkStone, lightStone, checker * 0.65 + hsHash(id) * 0.35);
    baseCol *= (0.92 + 0.14 * hsHash(id + 7.3)) * (1.0 + near * 0.18 * (speck - 0.5)) * (1.0 - 0.44 * j);
    outgoingLight = baseCol * lum0 * 1.15;
  `, onMap);

  const civicPave = street.paving(0xc2c5c1, [0.80, 0.75], 0);
  const civicRingDark = street.paving(0x474e53, [0.55, 0.45], 0);

  // LegCo Colonnade BOLD high-contrast striped dark-charcoal & light-grey flamed granite carriageway (ref 12.jpg!)
  const legcoDropoffMat = new T.MeshStandardMaterial({ color: 0xb6b9b6, roughness: 0.82, metalness: 0.02 });
  shade(legcoDropoffMat, "legco-stripe2", HOLD + `
    vec2 p = hkPos.xz;
    float fw = tmFine(p), near = 1.0 - smoothstep(0.004, 0.025, fw);
    float stripe = step(0.62, fract((p.x * 0.24 + p.y * 0.97) / 3.4));
    vec2 g = p / vec2(0.55, 0.38);
    vec2 d = min(fract(g), 1.0 - fract(g)) * vec2(0.55, 0.38);
    float seam = (1.0 - smoothstep(0.003, 0.009 + fw, min(d.x, d.y))) * min(1.0, 0.014 / fw);
    vec3 col = mix(vec3(0.76, 0.77, 0.75), vec3(0.18, 0.20, 0.22), stripe);
    col *= (0.91 + 0.15 * hsHash(floor(g))) * (1.0 + near * 0.16 * (hsHash(floor(p * 170.0)) - 0.5));
    col *= 1.0 - 0.44 * seam;
    outgoingLight = col * lum0 * 0.94;
  `);

  // =========================================================================
  // 4. RICHER SUBTROPICAL EMERALD-OLIVE TAMAR PARK TURF SHADER (ref 01/14/15/30!)
  // Toned down from bright neon lime to deep lush Hong Kong subtropical grass + canopy shade!
  // =========================================================================
  const TURF_BODY = HOLD + `
    vec2 p = hkPos.xz;
    float fw = tmFine(p), near = 1.0 - smoothstep(0.004, 0.035, fw);
    float mow = 0.94 + 0.08 * smoothstep(-0.3, 0.3, sin(p.x * 3.14159 / 3.2));
    float macro1 = hsValue(p * 0.085 + vec2(3.1, 7.4));
    float macro2 = hsValue(p * 0.30 + vec2(11.0, 2.5));
    float tuft = hsValue(p * 1.85) * 0.55 + hsValue(p * 6.4) * 0.45;
    float blade = hsHash(floor(p * 42.0)) * 0.5 + hsHash(floor(p * 110.0)) * 0.5;
    vec3 lush   = vec3(0.132, 0.212, 0.048);
    vec3 sunlit = vec3(0.198, 0.268, 0.064);
    vec3 shaded = vec3(0.064, 0.124, 0.032);
    vec3 worn   = vec3(0.175, 0.180, 0.078);
    vec3 col = mix(shaded, lush, smoothstep(0.18, 0.74, macro1 * 0.62 + macro2 * 0.38));
    col = mix(col, sunlit, smoothstep(0.42, 0.84, macro2 * 0.55 + tuft * 0.45) * 0.72);
    col = mix(col, worn, smoothstep(0.70, 0.93, hsValue(p * 0.18 + 19.0)) * 0.44);
    col *= mow * (0.78 + 0.44 * tuft);
    col *= 1.0 + near * (0.58 * (blade - 0.5) + 0.24 * (hsValue(p * 16.0) - 0.5));
    vec3 n = tmN();
    col *= 0.84 + 0.22 * clamp(n.y, 0.4, 1.0);
    outgoingLight = col * lum0 * 1.10;
  `;
  const grassMat = new T.MeshStandardMaterial({ color: 0xffffff, roughness: 0.94, metalness: 0.0 });
  shade(grassMat, "tamar-turf2", TURF_BODY, true);
  const roofGrassMat = new T.MeshStandardMaterial({ color: 0xffffff, roughness: 0.94, metalness: 0.0 });
  shade(roofGrassMat, "tamar-roof-turf2", TURF_BODY, false);

  // =========================================================================
  // 5. CONTINUOUS VERTICAL-GRAIN TIMBER CHAMBER, DARK WALNUT CAFE DECK & MIRROR POND
  // =========================================================================
  // LegCo inner conical warm honey-cedar VERTICAL-GRAIN timber veneer staves (NO square bathroom tiles! ref 09/20/eye-near 105!)
  const timberTex = hk.canvas(1024, 1024, (c, w, h) => {
    c.fillStyle = "#c98b5b";
    c.fillRect(0, 0, w, h);
    const r = hk.rng(1843);
    // Continuous tall vertical wood acoustic veneer staves (64 narrow staves across circumference!)
    const staves = 64, sw = w / staves;
    for (let ix = 0; ix < staves; ix++) {
      const d = (r() - 0.5) * 16;
      c.fillStyle = `rgb(${202 + d},${139 + d * 0.72},${92 + d * 0.50})`;
      c.fillRect(ix * sw, 0, sw, h);
      // Organic continuous vertical wood-grain streaks inside each stave
      for (let g = 0; g < 6; g++) {
        c.fillStyle = g % 2 === 0 ? "rgba(110,60,26,0.12)" : "rgba(248,206,162,0.10)";
        c.fillRect(ix * sw + (g / 6) * sw, 0, 1.5, h);
      }
      // Ultra-fine acoustic vertical micro-slat line between staves
      c.fillStyle = "rgba(86,46,20,0.28)";
      c.fillRect(Math.round(ix * sw), 0, 1, h);
    }
    // Delicate subtle architectural horizontal band seams (only 3 subtle lines across full height, not a grid!)
    c.fillStyle = "rgba(74,40,18,0.22)";
    for (const fy of [0.25, 0.50, 0.75]) c.fillRect(0, Math.round(fy * h), w, 2);
  });
  timberTex.wrapS = timberTex.wrapT = T.RepeatWrapping;
  timberTex.repeat.set(4, 1);
  timberTex.anisotropy = 8;
  const timberChamberMat = new T.MeshStandardMaterial({
    color: 0xffffff, map: timberTex,
    emissive: new T.Color(0x5c3314), emissiveIntensity: 0.24,
    roughness: 0.54, metalness: 0.04,
  });

  // Rich dark weathered walnut-brown timber plank decking (iBakery Gallery Café, ref 16.jpg!)
  const woodDeckMat = new T.MeshStandardMaterial({ color: 0x674b37, roughness: 0.80, metalness: 0.02 });
  shade(woodDeckMat, "wood-deck2", HOLD + `
    vec2 p = hkPos.xz;
    float fw = tmFine(p);
    vec2 s = vec2(0.15, 2.8);
    vec2 g = p / s; g.y += mod(floor(g.x), 3.0) * 0.37;
    vec2 id = floor(g), d = min(fract(g), 1.0 - fract(g)) * s;
    float gap = (1.0 - smoothstep(0.004, 0.010 + fw, min(d.x, d.y))) * min(1.0, 0.016 / fw);
    float grain = hsValue(vec2(p.x * 28.0, p.y * 2.2 + hsHash(id) * 9.0));
    vec3 col = mix(vec3(0.165, 0.118, 0.088), vec3(0.245, 0.175, 0.128), hsHash(id));
    col *= (0.86 + 0.24 * grain) * (0.90 + 0.18 * hsValue(p * 0.45));
    col *= 1.0 - 0.64 * gap;
    outgoingLight = col * lum0 * 0.96;
  `);

  // High-gloss dark obsidian-emerald mirror-reflective sunken lily pond & CEO moat water (Fixes F[28], ref 10.jpg!)
  // MapExterior uses crisp analytical Fresnel sky+wall reflection; Viewer upgrades to TRUE planar mirror reflection via attachPondMirror!
  const pondWater = new T.MeshStandardMaterial({
    color: 0x0b1718, roughness: 0.04, metalness: 0.35,
  });
  shade(pondWater, "pond-r4c", `
    vec3 n = tmN(), ray = hsRay();
    vec2 p = hkPos.xz;
    float r1 = sin(dot(p, vec2(1.4, 3.2)) + sin(p.y * 0.35) * 0.6);
    float r2 = sin(dot(p, vec2(-1.8, 5.4)) + cos(p.x * 0.42) * 0.5);
    vec3 wn = normalize(n + vec3((r1 * 0.6 + r2 * 0.4) * 0.014, 0.0, (r2 * 0.6 - r1 * 0.4) * 0.014));
    float ndv = clamp(abs(dot(wn, ray)), 0.0, 1.0);
    float fres = 0.24 + 0.68 * pow(1.0 - ndv, 2.2);
    vec3 rdir = reflect(ray, wn);
    vec3 skyCol = mix(vec3(0.46, 0.55, 0.59), vec3(0.76, 0.80, 0.77), smoothstep(0.02, 0.35, rdir.y));
    float wallShadow = smoothstep(-40.2, -38.4, p.x) * (1.0 - smoothstep(-35.6, -34.2, p.x));
    vec3 mirrorCol = mix(vec3(0.055, 0.072, 0.068), skyCol, clamp(wallShadow * 0.82 + 0.16, 0.0, 0.94));
    vec3 waterBody = vec3(0.012, 0.026, 0.022);
    vec3 specSun = vec3(0.96, 0.95, 0.88) * pow(max(0.0, dot(rdir, normalize(vec3(0.28, 0.62, -0.73)))), 96.0) * 0.65;
    outgoingLight = (mix(waterBody, mirrorCol, clamp(fres, 0.0, 0.90)) + specSun) * (1.0 - 0.70 * tmNight);
  `);

  let pondMirrorMat = null;
  function attachPondMirror(root, meshes, elevation) {
    if (!meshes || !meshes.length) return;
    const target = new T.WebGLRenderTarget(768, 512, {
      type: T.HalfFloatType, depthBuffer: true, stencilBuffer: false, minFilter: T.LinearFilter,
    });
    const projection = new T.Matrix4();
    const bias = new T.Matrix4().set(0.5, 0, 0, 0.5, 0, 0.5, 0, 0.5, 0, 0, 0.5, 0.5, 0, 0, 0, 1);
    const mat = new T.ShaderMaterial({
      name: "tamar_pond_mirror_water",
      uniforms: {
        sceneReflection: { value: target.texture },
        reflectionMatrix: { value: projection },
        skyColor: { value: new T.Color("#9fb6c4") },
        dusk: nightU,
      },
      vertexShader: `
        uniform mat4 reflectionMatrix;
        varying vec3 vWorldPos;
        varying vec4 vReflPos;
        void main() {
          vec4 wp = modelMatrix * vec4(position, 1.0);
          vWorldPos = wp.xyz;
          vReflPos = reflectionMatrix * wp;
          gl_Position = projectionMatrix * viewMatrix * wp;
        }
      `,
      fragmentShader: `
        uniform sampler2D sceneReflection;
        uniform vec3 skyColor;
        uniform float dusk;
        varying vec3 vWorldPos;
        varying vec4 vReflPos;
        void main() {
          vec2 p = vWorldPos.xz;
          float a = sin(dot(p, vec2(1.15, 2.75)) + sin(p.y * 0.28) * 0.65);
          float b = sin(dot(p, vec2(-1.05, 4.90)) + 0.55 * sin(p.x * 0.38));
          float c = sin(dot(p, vec2(0.55, 9.40)) + a * 0.45);
          vec3 n = normalize(vec3(0.011 * (a - 0.42 * b), 1.0, 0.018 * (b + 0.35 * c)));
          vec3 toEye = normalize(cameraPosition - vWorldPos);
          float cosTheta = max(0.0, dot(n, toEye));
          float fres = clamp(0.28 + 0.66 * pow(1.0 - cosTheta, 2.3), 0.0, 0.94);
          vec2 uv = vReflPos.xy / max(abs(vReflPos.w), 0.00001);
          vec2 dist = vec2(0.0009 * a + 0.0005 * c, 0.0014 * b + 0.0007 * c);
          vec3 mirror = texture2D(sceneReflection, clamp(uv + dist, vec2(0.002), vec2(0.998))).rgb;
          vec3 body = mix(vec3(0.014, 0.032, 0.026), vec3(0.032, 0.056, 0.044), 0.5 + 0.5 * sin(p.x * 0.25 + p.y * 0.14));
          body *= mix(1.0, 0.28, dusk);
          vec3 col = mix(body, mirror, fres);
          vec3 sunDir = normalize(vec3(-0.35, 0.72, -0.58));
          float spec = pow(max(0.0, dot(reflect(-sunDir, n), toEye)), 120.0);
          col += vec3(0.92, 0.90, 0.80) * spec * 0.38 * (1.0 - dusk);
          gl_FragColor = vec4(col, 1.0);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }
      `,
    });
    mat.addEventListener("dispose", () => target.dispose());
    pondMirrorMat = mat;

    const mirrorOrtho = new T.OrthographicCamera();
    const mirrorPerspective = new T.PerspectiveCamera();
    const camPos = new T.Vector3(), look = new T.Vector3(), vertical = new T.Vector3();
    const upNormal = new T.Vector3(0, 1, 0), clipPlane = new T.Plane(upNormal, 0);
    const clipping = [clipPlane];
    const rgba = new T.Color();
    const nothing = new T.Scene();
    let capturing = false;
    let renderedFrame = -1;

    function captureReflection(renderer, scene, camera) {
      if (capturing || this.material !== mat || scene.overrideMaterial) return;
      if (renderer.info && renderer.info.render && renderer.info.render.frame === renderedFrame && renderedFrame > 0) return;
      camera.getWorldPosition(camPos);
      if (camPos.y < elevation + 0.04) return;
      camera.getWorldDirection(look);
      vertical.set(0, 1, 0).applyQuaternion(camera.quaternion).reflect(upNormal);
      camPos.y = 2 * elevation - camPos.y;
      look.reflect(upNormal).add(camPos);
      const mirror = camera.isOrthographicCamera ? mirrorOrtho : mirrorPerspective;
      mirror.position.copy(camPos);
      mirror.up.copy(vertical);
      mirror.lookAt(look);
      mirror.near = camera.near;
      mirror.far = camera.far;
      mirror.updateMatrixWorld();
      mirror.projectionMatrix.copy(camera.projectionMatrix);
      mirror.projectionMatrixInverse.copy(camera.projectionMatrixInverse);
      projection.copy(bias).multiply(mirror.projectionMatrix).multiply(mirror.matrixWorldInverse);
      clipPlane.constant = -elevation - 0.005;

      const priorTarget = renderer.getRenderTarget();
      const priorPlanes = renderer.clippingPlanes;
      const priorShadow = renderer.shadowMap.autoUpdate;
      const priorAlpha = renderer.getClearAlpha();
      renderer.getClearColor(rgba);
      try {
        for (const m of meshes) m.visible = false;
        capturing = true;
        renderer.shadowMap.autoUpdate = false;
        renderer.clippingPlanes = clipping;
        renderer.setRenderTarget(target);
        renderer.setClearColor(mat.uniforms.skyColor.value, 1);
        renderer.clear();
        renderer.render(scene, mirror);
        if (renderer.info && renderer.info.render) renderedFrame = renderer.info.render.frame;
      } finally {
        renderer.setRenderTarget(priorTarget);
        renderer.clippingPlanes = priorPlanes;
        renderer.shadowMap.autoUpdate = priorShadow;
        renderer.setClearColor(rgba, priorAlpha);
        for (const m of meshes) m.visible = true;
        const priorClear = renderer.autoClear;
        renderer.shadowMap.autoUpdate = renderer.autoClear = false;
        renderer.render(nothing, camera);
        renderer.autoClear = priorClear;
        renderer.shadowMap.autoUpdate = priorShadow;
        capturing = false;
      }
    }

    for (const m of meshes) {
      m.material = mat;
      m.castShadow = false;
      m.onBeforeRender = captureReflection;
    }
  }

  const roofDeckMat = new T.MeshStandardMaterial({ color: 0x82898d, roughness: 0.84, metalness: 0.06 });
  shade(roofDeckMat, "roof-deck", HOLD + `
    vec2 p = hkPos.xz; float fw = tmFine(p);
    vec2 g = p / vec2(1.5, 1.5), d = min(fract(g), 1.0 - fract(g)) * 1.5;
    float j = (1.0 - smoothstep(0.008, 0.02 + fw, min(d.x, d.y))) * min(1.0, 0.03 / fw);
    outgoingLight *= (0.85 + 0.22 * hsValue(p * 0.35)) * (1.0 - 0.22 * j);
  `);

  const solarMat = new T.MeshStandardMaterial({ color: 0x162230, roughness: 0.26, metalness: 0.52 });
  shade(solarMat, "solar", `
    vec2 p = hkPos.xz; float fw = tmFine(p);
    vec2 g = p / vec2(0.85, 1.60), d = min(fract(g), 1.0 - fract(g)) * vec2(0.85, 1.60);
    float grid = (1.0 - smoothstep(0.008, 0.018 + fw, min(d.x, d.y))) * min(1.0, 0.03 / fw);
    outgoingLight = mix(outgoingLight * (0.9 + 0.15 * hsHash(floor(g))), vec3(0.55, 0.62, 0.68), grid * 0.55);
  `);

  // Lung Wo Road & Legislative Council Road worn dark asphalt with smooth dark-map fade
  const asphaltMat = new T.MeshStandardMaterial({ color: 0x303437, roughness: 0.92, metalness: 0.0 });
  shade(asphaltMat, "asphalt-base2", HOLD + `
    vec2 p = hkPos.xz; float fw = tmFine(p), near = 1.0 - smoothstep(0.004, 0.03, fw);
    vec3 c = mix(vec3(0.072, 0.074, 0.077), vec3(0.115, 0.117, 0.116), hsValue(p * 0.18) * 0.6 + hsValue(p * 1.3) * 0.4);
    c *= 1.0 + near * 0.28 * (hsHash(floor(p * 130.0)) - 0.5);
    outgoingLight = c * lum0;
  `, true);

  // Warm recessed interior surfaces (lobbies, CEO honey-timber atrium, iBakery Café warm interior!)
  const interiorWallMat = new T.MeshStandardMaterial({ color: 0xc2c4be, roughness: 0.78, metalness: 0.02 });
  shade(interiorWallMat, "int-wall", HOLD + `outgoingLight *= 0.90 + 0.14 * hsValue(hkPos.xy * 0.8);`);
  const interiorDarkMat = new T.MeshStandardMaterial({ color: 0x1e2328, roughness: 0.84, metalness: 0.04 });
  const interiorWarmMat = new T.MeshStandardMaterial({
    color: 0xf0dcb8, emissive: new T.Color(0xffdda0), emissiveIntensity: 0.42, roughness: 0.55,
  });
  const interiorTimberMat = new T.MeshStandardMaterial({
    color: 0xb97e4c, emissive: new T.Color(0x523014), emissiveIntensity: 0.18, roughness: 0.62,
  });
  const tunnelDarkMat = new T.MeshStandardMaterial({ color: 0x070a0d, roughness: 0.96, metalness: 0.0 });
  const soilMat = new T.MeshStandardMaterial({ color: 0x2c241c, roughness: 0.96, metalness: 0.0 });
  const hedgeMat = new T.MeshStandardMaterial({ color: 0x162b10, roughness: 0.96 });
  const lilyPadMat = new T.MeshStandardMaterial({ color: 0x24481c, roughness: 0.72, metalness: 0.04 });
  const bambooCulmMat = new T.MeshStandardMaterial({ color: 0x4b6b2f, roughness: 0.58, metalness: 0.04 });
  // Muted weathered warm-taupe stone sidewalk paving along Legislative Council Rd (replaces harsh bright orange edge strip!)
  const redBrickMat = new T.MeshStandardMaterial({ color: 0x7e756d, roughness: 0.88, metalness: 0.02 });
  shade(redBrickMat, "east-sidewalk-r3", HOLD + `
    vec2 p = hkPos.xz; float fw = tmFine(p);
    vec2 g = p / vec2(0.32, 0.16); g.x += mod(floor(g.y), 2.0) * 0.5;
    vec2 id = floor(g), d = min(fract(g), 1.0 - fract(g)) * vec2(0.32, 0.16);
    float j = (1.0 - smoothstep(0.003, 0.009 + fw, min(d.x, d.y))) * min(1.0, 0.015 / fw);
    outgoingLight *= (0.88 + 0.18 * hsHash(id)) * (1.0 - 0.34 * j);
  `, onMap);
  const goldMat = new T.MeshStandardMaterial({ color: 0xdcb14a, roughness: 0.30, metalness: 0.76 });

  // Apply shared HK_PROPS.weather over architectural concrete, stone, paving, metal panels, timber decks & roofs
  // (Keep covered colonnade graniteColMat & legcoDropoffMat un-darkened by wCover so LegCo drop-off columns stay pale grey per 12.jpg!)
  aged(concreteMat, "concrete", { runs: 0.30, foot: 0.26, broad: 0.08, patch: 0.04, grain: 0.04, top: 0.28 });
  aged(graniteLight, "stone", { runs: 0.12, foot: 0.20, broad: 0.06, patch: 0, grain: 0.03, top: 0.18 });
  aged(graniteStep, "stone", { runs: 0.18, foot: 0.22, broad: 0.07, patch: 0, grain: 0.03, top: 0.22 });
  aged(walkwayPave, "stone", { runs: 0, foot: 0, broad: 0.06, patch: 0, grain: 0.03, top: 0.18 });
  aged(seawallMat, "stone", { runs: 0, foot: 0, broad: 0.07, patch: 0, grain: 0.03, top: 0.20 });
  aged(graniteDark, "stone", { runs: 0, foot: 0, broad: 0.07, patch: 0, grain: 0.03, top: 0.16 });
  aged(civicPave, "stone", { runs: 0, foot: 0, broad: 0.05, patch: 0, grain: 0.02, top: 0.14 });
  aged(civicRingDark, "stone", { runs: 0, foot: 0, broad: 0.06, patch: 0, grain: 0.02, top: 0.14 });
  aged(redBrickMat, "stone", { runs: 0, foot: 0, broad: 0.07, patch: 0, grain: 0.03, top: 0.18 });
  aged(portalSilver, "paint", { runs: 0.10, foot: 0.12, broad: 0.04, patch: 0.01, grain: 0.02, top: 0.14 });
  aged(ceoFrameMat, "paint", { runs: 0.10, foot: 0.12, broad: 0.04, patch: 0.01, grain: 0.02, top: 0.14 });
  aged(soffitMat, "paint", { runs: 0, foot: 0, broad: 0.06, patch: 0.02, grain: 0.02, top: 0 });
  aged(roofDeckMat, "tile", { broad: 0.14, top: 0.42 });
  aged(woodDeckMat, "timber", { runs: 0, foot: 0.14, broad: 0.10, bleach: 0.16, top: 0.22 });

  function finishWeather(root) {
    aged.finish(root);
  }

  const dayGlassMats = [westGlass, eastGlass, legcoOffGlass, bridgeGlass, drumGlass, ceoGlass, lobbyGlass];
  function setNight(isNight) {
    nightU.value = isNight ? 1.0 : 0.0;
    if (pondMirrorMat) pondMirrorMat.uniforms.skyColor.value.set(isNight ? "#121e28" : "#9fb6c4");
    timberChamberMat.emissive.setHex(isNight ? 0xff9b38 : 0x5c3314);
    timberChamberMat.emissiveIntensity = isNight ? 0.95 : 0.24;
    interiorWarmMat.emissiveIntensity = isNight ? 1.05 : 0.42;
    for (const m of dayGlassMats) {
      if (m === eastGlass || m === legcoOffGlass) {
        m.emissiveIntensity = isNight ? 0.82 : 0.0;
      } else if (m === westGlass || m === bridgeGlass) {
        m.emissiveIntensity = isNight ? 0.70 : 0.0;
      } else if (m === drumGlass) {
        m.emissive.setHex(isNight ? 0xffb355 : 0x000000);
        m.emissiveIntensity = isNight ? 0.14 : 0.0;
      } else if (m === lobbyGlass || m === ceoGlass) {
        m.emissive.setHex(isNight ? 0xffdfaa : 0x000000);
        m.emissiveIntensity = isNight ? 0.25 : 0.0;
      }
    }
  }

  return {
    street, shade,
    westGlass, eastGlass, legcoOffGlass, legcoLowGlass, bridgeGlass, drumGlass, ceoGlass, lobbyGlass, railGlass,
    portalSilver, ceoFrameMat, portalInnerLouverMat, soffitMat, colSoffitMat,
    aluBright, aluMidDark, canopyMat, aluDark, corrugatedDarkMat, bronzeFin, whiteTrim, legcoLouverMat,
    concreteMat, graniteBase, graniteLight, graniteColMat, seawallMat, graniteStep, graniteDark, blackGraniteMat,
    walkwayPave, civicPave, civicRingDark, legcoDropoffMat,
    grassMat, roofGrassMat, hedgeMat, soilMat, lilyPadMat, bambooCulmMat, redBrickMat,
    timberChamberMat, woodDeckMat, pondWater, roofDeckMat, solarMat, asphaltMat,
    interiorWallMat, interiorDarkMat, interiorWarmMat, interiorTimberMat, tunnelDarkMat, goldMat,
    setNight, attachPondMirror, finishWeather,
  };
};
