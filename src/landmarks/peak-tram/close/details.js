/* Close-tier & viewer architectural assembly for Peak Tram Central Terminus (33 Garden Road).
 * Mounts all 6 Blender 5.2.6 LTS sculpted assets identically in mapExterior & viewer:
 *   1. peakTramEyeOfInfinity (x1)  - Lindy Lee's 10 m smooth cast-bronze sculpture 'Eye of Infinity' (2022)
 *   2. peakTramPortalStone   (x1)  - 2022 curved 3-tier rough-chiselled granite portal & irregular megalithic right cheek
 *   3. peakTramCarShell      (x2)  - 6th-generation Peak Tram curved-nose monocoque car shells (2022)
 *   4. peakTramRoofVault     (x2)  - 6th-generation Peak Tram vaulted panoramic skylight roofs (2022)
 *   5. peakTramCanopyBay     (x7)  - 2022 AGC Design sleek S-curved cantilevered aluminum platform canopy wings
 *   6. peakTramSjbCorner     (x84) - St. John's Building (1983) curved-corner horizontal capsule cladding modules
 * Integrates shared official HK_PROPS.street, HK_PROPS.roadside, and HK_PROPS.garden (close-tier only).
 */
window.peakTramCloseDetails = function peakTramCloseDetails(ctx) {
  const {
    T, root, hk, rand, detail,
    gTower, gPortal, gEye, gTravelator, gPlatform, gTram, gTrack, gPlaza, gRoads, gHill, gNight,
    sjbRoot, portalRoot, travGroup, platGroup, flySpan, flySegData,
    islMesh, brMesh, nwWalkMesh, tramwayApron, gardenRoad, lobbyFloorMesh, lobbyCeilMesh, rightJambWall,
    smoothOuterKerbPts, smoothInnerKerbPts,
    addBox, addCyl, pushInst, sampleTrack, placeOnTrack, sampleHill,
    SJB_CX, SJB_CZ, SJB_RY, SJB_L, SJB_W, SJB_R, SJB_Y_PODIUM, SJB_Y_LOBBY, SJB_Y_SHAFT0, SJB_FLOORS, SJB_FH, SJB_Y_CROWN0, SJB_Y_TOP,
    EYE_X, EYE_Z, EYE_Y0, PLAT_LEN, S_MAX,
    mAlum, mAlumDark, mChrome, mSplitGranite, mDarkStone, mGraniteSteps, mPlazaGrey, mWalkFade,
    mConcrete, mFlyConcrete, mFlyAsphalt, mRoadFade, mCorridorGround, mWhiteClad, mWhiteSoffit, mOakWood, mSeatWood, mTilePlat, mYellowEdge,
    mRedBooth, mDarkInterior, mBronzeEye, mTramGreen, mTramRoof, mGoldTrim, mCharcoal, mBronzeGrate, mSteelRail, mRailWeb,
    mPulleyTeal, mPoolWater, mHillCore, mHillSoil, mRetainWall,
    mSjbGlass, mLobbyGlass, mSkyGlass, mTramGlass, mBarrierGlass,
    mWarmGlow, mRedGlow, mSignGlow, mTramHeadGlow, mTramGreenLight, mEyeStarGlow,
  } = ctx;

  const PI = Math.PI;
  const dummy = new T.Object3D();
  const ptNight = {value: 0.0};
  const skyUniform = {value: window.HK_SKYLINE};

  // Self-contained smooth bilinear Hermite value noise + 4-octave fBm (declared BEFORE hkNoise in fragment shader!)
  const GLSL_SMOOTH = `
    float ptHash(vec2 p){vec3 a=fract(p.xyx*vec3(.1031,.103,.0973));a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
    float ptVal(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
      return mix(mix(ptHash(i),ptHash(i+vec2(1.,0.)),f.x),mix(ptHash(i+vec2(0.,1.)),ptHash(i+vec2(1.,1.)),f.x),f.y);}
    float ptFbm(vec2 p){return ptVal(p)*.52+ptVal(p*2.13+vec2(7.3,3.1))*.27+ptVal(p*4.57+vec2(19.1,11.7))*.14+ptVal(p*9.7+vec2(31.7,23.3))*.07;}
  `;
  const GLSL_SKY_FN = `
    uniform sampler2D ptSky;
    vec3 ptSampleSky(vec3 r, float hNorm){
      vec2 uv = vec2(fract(.5 + atan(r.z, r.x) * .159155), clamp(.46 + .20 * hNorm + r.y * .40, .02, .98));
      return texture2D(ptSky, uv).rgb;
    }
  `;

  // =========================================================================
  // 1. SHARED OFFICIAL HK_PROPS.street & HK_PROPS.roadside MATERIAL UPGRADES
  // =========================================================================
  const streetGroundGLSL = `
    float poolD = length((g - vec2(75.5, 2.0)) / vec2(5.4, 4.1));
    c = mix(c, vec3(.02, .03, .04), 1. - smoothstep(.9, 1.05, poolD));
    float brBand = smoothstep(5.5, 7.2, g.y) * (1. - smoothstep(11.8, 13.0, g.y)) * smoothstep(50., 56., g.x) * (1. - smoothstep(82., 85., g.x));
    c = mix(c, vec3(.22, .125, .105), brBand * .80);
  `;
  const st = window.HK_PROPS.street({hk, detail, ground: streetGroundGLSL});
  const rd = window.HK_PROPS.roadside({hk, group: gRoads, seed: "peak-tram-garden-rd"});

  // 1A. St. John's Building REFLECTIVE SILVER-GREY ANODIZED ALUMINUM CLADDING (06.jpg 2022-08 & 10.jpg 2026-10!)
  // Authentic brushed silver-grey metallic panels (NOT chalky pure white!) with per-panel metallic sheen & crisp dark rectangular joints!
  const sjbCos = Math.cos(SJB_RY).toFixed(6), sjbSin = Math.sin(SJB_RY).toFixed(6);
  const LONG_BAYS = 10;
  const SHORT_BAYS = 4;
  const longBayW = (SJB_L - 2 * SJB_R) / LONG_BAYS;   // 2.730 m
  const shortBayW = (SJB_W - 2 * SJB_R) / SHORT_BAYS; // 2.375 m
  hk.shader(mAlum, "pt-sjb-alum-v5", `
    vec2 sp = hkPos.xz - vec2(${SJB_CX.toFixed(3)}, ${SJB_CZ.toFixed(3)});
    float lx = sp.x * ${sjbCos} - sp.y * ${sjbSin};
    float lz = sp.x * ${sjbSin} + sp.y * ${sjbCos};
    float ly = hkPos.y;
    float fw = max(length(fwidth(hkPos)), 1e-4);
    vec3 sn = normalize(inverseTransformDirection(normal, viewMatrix));
    vec3 ray = isOrthographic ? -vec3(viewMatrix[0][2], viewMatrix[1][2], viewMatrix[2][2]) : normalize(hkWorld - cameraPosition);

    float dHoriz = 1.0, panelRow = 0.0;
    if (ly >= 13.95 && ly <= 82.30) {
      float fy = (ly - 14.0) / 3.25;
      panelRow = floor(fy);
      dHoriz = min(fract(fy), 1.0 - fract(fy)) * 3.25;
    } else if (ly > 82.30) {
      float cy = (ly - 82.25) / 2.783;
      panelRow = 30.0 + floor(cy);
      dHoriz = min(fract(cy), 1.0 - fract(cy)) * 2.783;
    } else if (ly >= 11.35) {
      float ty = (ly - 11.40) / 1.30;
      panelRow = -2.0 + floor(ty);
      dHoriz = min(fract(ty), 1.0 - fract(ty)) * 1.30;
    } else {
      float ay = ly / 2.65;
      panelRow = -10.0 + floor(ay);
      dHoriz = min(fract(ay), 1.0 - fract(ay)) * 2.65;
    }
    float dVert = 1.0, panelCol = 0.0;
    if (abs(lx) <= 13.66 && abs(lz) > 4.65) {
      float bx = (lx + 13.65) / ${longBayW.toFixed(5)};
      panelCol = floor(bx);
      dVert = min(fract(bx), 1.0 - fract(bx)) * ${longBayW.toFixed(5)};
    } else if (abs(lz) <= 4.76 && abs(lx) > 13.55 && lx > -16.0) {
      float bz = (lz + 4.75) / ${shortBayW.toFixed(5)};
      panelCol = 40.0 + floor(bz);
      dVert = min(fract(bz), 1.0 - fract(bz)) * ${shortBayW.toFixed(5)};
    } else if (lx <= -16.0) {
      float aa = atan(lz, lx + 20.35) * 5.1 / 2.0;
      panelCol = 60.0 + floor(aa);
      dVert = min(fract(aa), 1.0 - fract(aa)) * 2.0;
    } else {
      dVert = min(abs(abs(lx) - 13.65), abs(abs(lz) - 4.75));
      panelCol = 80.0 + step(0.0, lx) + 2.0 * step(0.0, lz);
    }
    float pHash = hkNoise(vec2(panelCol, panelRow));
    float pHash2 = hkNoise(vec2(panelCol + 13.7, panelRow + 5.1));
    // Subtle per-panel pressed aluminum oil-canning normal tilt so adjacent panels catch distinct cool silver reflections (06.jpg, 10.jpg!)
    vec3 pn = normalize(sn + vec3(pHash - 0.5, (pHash2 - 0.5) * 0.6, pHash2 - 0.5) * 0.042);
    vec3 refl = reflect(ray, pn);
    float fres = pow(1. - clamp(abs(dot(pn, ray)), 0., 1.), 2.4);

    // True reflective silver-grey metallic anodized aluminum (cool pewter-silver in shade, luminous satin silver in sky reflection — NOT pure white!)
    vec3 skyTex = ptSampleSky(refl, clamp(ly / 90., 0., 1.));
    vec3 coolGrad = mix(vec3(.28, .33, .39), vec3(.72, .79, .88), smoothstep(-.28, .62, refl.y));
    vec3 envMetal = mix(coolGrad, skyTex * vec3(.84, .90, .98), .52);
    float specSheen = pow(max(0., dot(refl, normalize(vec3(.38, .66, .64)))), 14.0) * .28;
    float darkHorizon = smoothstep(-.18, .06, refl.y) * (1.0 - smoothstep(.06, .32, refl.y)) * .14;

    // Crisp recessed dark rectangular aluminum cassette joints clearly visible at street & tower distance (06.jpg, 10.jpg, 17.jpg!)
    float seamW = .022;
    float seam = max(
      (1. - smoothstep(seamW * .45, seamW + fw * 1.15, dHoriz)) * min(1., .042 / (fw * .70 + .004)),
      (1. - smoothstep(seamW * .45, seamW + fw * 1.15, dVert))  * min(1., .042 / (fw * .70 + .004))
    );
    float brush = 1. + (1. - smoothstep(.003, .022, fw)) * .08 * (ptVal(vec2((lx + lz) * 3.5, ly * 180.0)) - .5);
    vec3 metalDiffuse = outgoingLight * vec3(.72, .76, .81);
    vec3 silverBase = mix(metalDiffuse, envMetal * (.82 + .22 * fres) - darkHorizon, clamp((.52 + .34 * fres) * hkStrength, 0., .82));
    silverBase += vec3(.78, .84, .92) * specSheen * hkStrength;
    silverBase *= (.91 + .16 * pHash) * brush;
    outgoingLight = mix(silverBase, vec3(.045, .052, .062), seam * .92);
  `, {hkStrength: hk.strength, ptSky: skyUniform}, GLSL_SMOOTH + GLSL_SKY_FN + "uniform float hkStrength;");

  // 1B. TRUE MIRROR-POLISHED CHROME STAINLESS STEEL MEGACOLUMNS (06.jpg, 18.jpg, 19.jpg!)
  // High-contrast cylindrical 360-deg mirror reflection centered directly on SJB (no +-62 m clamp bug!):
  // Stark dark lobby shadow band vs blazing sky-white & street reflections wrapping crisply around the cylinder!
  hk.shader(mChrome, "pt-mirror-chrome-v3", `
    vec3 mn = normalize((hkLocal * vec4(inverseTransformDirection(normal, viewMatrix), 0.)).xyz);
    vec3 ray = normalize((hkLocal * vec4(isOrthographic ? -vec3(viewMatrix[0][2], viewMatrix[1][2], viewMatrix[2][2]) : normalize(hkWorld - cameraPosition), 0.)).xyz);
    float fw = max(length(fwidth(hkPos)), 1e-4);
    // Subtle rolled stainless steel sheet ripple
    vec3 wp = hkPos * 0.55;
    mn = normalize(mn + 0.018 * (vec3(ptVal(wp.xy + wp.z), ptVal(wp.zy + 7.3), ptVal(wp.xz + wp.y + 3.1)) - .5));
    vec3 r = reflect(ray, mn);
    float az = atan(r.z, r.x);
    // High-contrast 360-deg cylindrical reflection: dark recessed lobby interior on SW/inward side vs blazing sky & Garden Rd!
    vec3 skyRefl = ptSampleSky(r, 0.12) * 1.45;
    vec3 brightSky = mix(vec3(.88, .94, 1.02), vec3(1.18, 1.22, 1.26), smoothstep(.02, .55, r.y));
    float azBands = smoothstep(.18, .48, sin(az * 2.0 - .5)) * smoothstep(-.25, .45, r.y);
    // Deep shadowed building overhang & adjacent chrome column vertical dark mirror stripes (signature look in 06.jpg & 18.jpg!)
    float darkStrip = smoothstep(-.45, .15, cos(az * 3.0 + 1.1)) * (1.0 - smoothstep(.38, .68, r.y));
    vec3 streetGround = mix(vec3(.07, .08, .09), vec3(.28, .22, .19), smoothstep(-.35, -.05, r.y));
    vec3 foliageGlint = vec3(.06, .14, .05) * smoothstep(.2, .65, sin(az * 4.0 + 2.2)) * smoothstep(-.12, .22, r.y) * (1.0 - smoothstep(.22, .45, r.y));
    vec3 mir = mix(streetGround, skyRefl, smoothstep(-.08, .10, r.y));
    mir = mix(mir, brightSky, azBands * .72);
    mir = mix(mir, vec3(.025, .032, .040), darkStrip * .82);
    mir += foliageGlint;
    // Blazing vertical specular highlight strip along the rounded chrome cylinder
    float specBand = pow(max(0., dot(r, normalize(vec3(.45, .52, .72)))), 18.0) + pow(max(0., dot(r, normalize(vec3(-.55, .48, -.68)))), 22.0) * .65;
    mir += vec3(1.15, 1.18, 1.22) * specBand;
    // Crisp 10 mm horizontal stainless drum collar joints every 1.32 m
    float ring = min(fract((hkPos.y - 4.8) / 1.32), 1.0 - fract((hkPos.y - 4.8) / 1.32)) * 1.32;
    float seam = (1. - smoothstep(.005, .012 + fw, ring)) * min(1., .016 / (fw + .004));
    float fres = pow(1. - clamp(abs(dot(mn, ray)), 0., 1.), 4.0);
    outgoingLight = mix(mir * vec3(.94, .97, 1.02), vec3(.02, .025, .03), seam * .90) * mix(.92, 1.12, fres) * hkStrength + outgoingLight * .06;
  `, {hkStrength: hk.strength, ptSky: skyUniform}, GLSL_SMOOTH + GLSL_SKY_FN + "uniform mat4 hkLocal; uniform float hkStrength;");

  // 1C. 2022 AGC Design Satin White PVDF Aluminum Cladding & S-Curved Canopy Soffit (05.jpg, 12.jpg)
  hk.shader(mWhiteClad, "pt-white-clad-v4", `
    float fw = max(length(fwidth(hkPos)), 1e-4);
    vec2 cp = vec2(hkPos.x * 0.98 + hkPos.z * 0.14, hkPos.y + hkPos.z * 0.35);
    vec2 cg = cp / vec2(2.40, 1.35);
    vec2 cd = min(fract(cg), 1.0 - fract(cg)) * vec2(2.40, 1.35);
    float seam = (1. - smoothstep(.006, .014 + fw * 1.1, min(cd.x, cd.y))) * min(1., .018 / (fw * .8 + .004));
    float tone = .96 + .07 * hkNoise(floor(cg));
    float wear = mix(.93, 1.0, smoothstep(0., 1.8, hkPos.y));
    outgoingLight *= tone * wear * (1. - .64 * seam);
  `);
  hk.shader(mWhiteSoffit, "pt-white-soffit-v4", `
    float fw = max(length(fwidth(hkPos)), 1e-4);
    vec3 sn = normalize(inverseTransformDirection(normal, viewMatrix));
    vec3 ray = isOrthographic ? -vec3(viewMatrix[0][2], viewMatrix[1][2], viewMatrix[2][2]) : normalize(hkWorld - cameraPosition);
    float fres = pow(1. - clamp(abs(dot(sn, ray)), 0., 1.), 2.4);
    vec2 sg = vec2(hkPos.x * 0.99 - hkPos.z * 0.15, hkPos.z * 0.99 + hkPos.x * 0.15) / vec2(1.25, 1.35);
    vec2 sd = min(fract(sg), 1.0 - fract(sg)) * vec2(1.25, 1.35);
    float seam = (1. - smoothstep(.006, .013 + fw * 1.1, min(sd.x, sd.y))) * min(1., .018 / (fw * .8 + .004));
    float tone = .96 + .07 * hkNoise(floor(sg));
    vec3 sheen = mix(outgoingLight * 1.12, vec3(.90, .93, .96) * hkStrength, .22 + .20 * fres);
    outgoingLight = sheen * tone * (1. - .68 * seam);
  `, {hkStrength: hk.strength}, "uniform float hkStrength;");

  // 1D. Translucent Dark Bronze-Grey Metallic Platform Grating Shader (NEVER crushes to #000000 black in 05.jpg!)
  hk.shader(mBronzeGrate, "pt-bronze-grate-v1", `
    vec3 sn = normalize(inverseTransformDirection(normal, viewMatrix));
    vec3 ray = isOrthographic ? -vec3(viewMatrix[0][2], viewMatrix[1][2], viewMatrix[2][2]) : normalize(hkWorld - cameraPosition);
    float fres = pow(1. - clamp(abs(dot(sn, ray)), 0., 1.), 2.2);
    float skyFill = .5 + .5 * sn.y;
    vec3 bronzeSpec = mix(vec3(.16, .145, .13), vec3(.48, .45, .41), fres * .75 + skyFill * .35);
    outgoingLight = max(outgoingLight * 1.35, bronzeSpec * .42 * hkStrength) + bronzeSpec * (.28 * fres * hkStrength);
  `, {hkStrength: hk.strength}, "uniform float hkStrength;");

  // 1E. Brushed Stainless Steel Rails, Platform Balustrade Posts & Moving Walkways
  st.steel(mSteelRail, {
    tint: [0.68, 0.71, 0.74],
    blur: 0.08,
    wave: 0.018,
    grain: 0.48,
    key: "pt-steel-rail-v2",
  });

  // 1F. RUGGED ROUGH-CHISELLED SPLIT-FACE COOL SILVER-GREY GRANITE SHADER (02.jpg, 07.jpg, 10.jpg, 11.jpg!)
  // Matches entrance-portal.py:
  //   - Top curved band (y >= 4.18): 3 staggered horizontal courses of rough-chiselled split granite blocks (07/11.jpg!)
  //   - Middle curved band (3.40..4.18): 1 tall split-granite course + smooth curved underside wave lip (07.jpg!)
  //   - Bottom narrow rim (3.04..3.40): sleek dressed/lightly chiselled narrow stone rim (07.jpg!)
  //   - Right back-sloping cheek & stepped retaining wall: huge irregular trapezoidal split-granite monoliths matching Blender 3D facets (02/11.jpg!)
  const GLSL_GRANITE_ROCK = GLSL_SMOOTH + `
    float ptCleftH(vec2 p, float id) {
      vec2 q = p + vec2(id * 7.3, id * 4.1);
      // Fine realistic hand-chiselled Hong Kong granite micro-cleavage (calm flat rock faces — ZERO repeating wavy bands!)
      float n1 = ptVal(q * vec2(4.2, 5.4));
      float n2 = ptVal(q * vec2(12.5, 16.0) + vec2(2.7, 5.1));
      float n3 = 1.0 - abs(ptVal(q * vec2(28.0, 36.0) + vec2(6.4, 2.3)) * 2.0 - 1.0);
      float n4 = ptVal(q * 92.0);
      return n1 * 0.34 + n2 * 0.30 + n3 * 0.22 + n4 * 0.14;
    }
    vec2 ptMegaSlabJoint(vec2 p) {
      // Crisp monumental split-granite courses with slight natural trapezoid joints aligned with entrance-portal.py mega_slab!
      float rf = p.y / 0.88;
      float row = floor(rf);
      float rv = fract(rf);
      float rowShift = ptHash(vec2(row, 3.0)) * 1.15;
      float slant = (ptHash(vec2(row, 11.0)) - 0.5) * 0.16;
      float colW = 0.96 + 0.28 * ptHash(vec2(row, 19.0));
      float cf = (p.x + rowShift + rv * slant) / colW;
      float col = floor(cf);
      float cu = fract(cf);
      float wobU = (ptVal(p * vec2(4.5, 4.5)) - 0.5) * 0.018;
      float wobV = (ptVal(p * vec2(4.5, 4.5)) - 0.5) * 0.016;
      float dEdge = min(max(0.0, min(cu, 1.0 - cu) * colW + wobU), max(0.0, min(rv, 1.0 - rv) * 0.88 + wobV));
      float cid = ptHash(vec2(col * 7.0 + row * 13.0, row * 5.0 + col));
      return vec2(dEdge, cid);
    }
  `;
  function applySplitGraniteShader(material, key, toneScale, irregularMix) {
    hk.shader(material, key, `
      vec3 mn = normalize((hkLocal * vec4(inverseTransformDirection(normal, viewMatrix), 0.)).xyz);
      vec3 an = abs(mn);
      // Fixed SJB-aligned orthogonal triplanar UV (clean vertical ashlar blocks, ZERO swirl on arch soffit or inner corner!)
      vec2 axFront = vec2(-0.3198, 0.9475);
      vec2 axFlank = vec2( 0.9475, 0.3198);
      float frontAlign = abs(dot(mn.xz, axFlank));
      float flankAlign = abs(dot(mn.xz, axFront));
      float uHoriz = (frontAlign >= flankAlign) ? dot(hkPos.xz, axFront) : dot(hkPos.xz, axFlank);
      vec2 p = an.y > 0.78 ? vec2(dot(hkPos.xz, axFront), dot(hkPos.xz, axFlank)) : vec2(uHoriz, hkPos.y);
      float fw = max(length(fwidth(p)), 1e-4);
      float near = 1. - smoothstep(.002, .055, fw);

      // Smooth architectural dark-grey honed soffit on ALL downward-facing arch undersides (ZERO UV swirl in eye-near 47 deg! 07.jpg!)
      float isSoffit = smoothstep(-0.20, -0.50, mn.y);
      // Curved portal bands (z > 1.9, y > 2.95) vs right monumental split-granite cheek & retaining wall
      float isPortalBand = smoothstep(1.9, 3.2, hkPos.z) * smoothstep(2.92, 3.08, hkPos.y);
      // Distinct smoother, noticeably darker dressed cool-grey lowest curved granite band (y = 3.04..3.40: 07.jpg!)
      float isLowerRim = isPortalBand * (1.0 - smoothstep(3.38, 3.43, hkPos.y));
      float isRightRock = clamp(${irregularMix.toFixed(2)} + smoothstep(66.4, 68.2, hkPos.x), 0.0, 1.0);
      isRightRock = max(isRightRock, smoothstep(2.4, -0.2, hkPos.z) * smoothstep(63.4, 65.6, hkPos.x));
      isRightRock *= (1.0 - isPortalBand);

      // Mode A1 (3 curved entrance portal bands, 07/11.jpg):
      // Top band (y >= 4.18): crisp 0.44 m horizontal coursed rectangular granite blocks (0.74 m wide);
      // Middle band (3.40..4.18): tall crisp rectangular granite blocks;
      // Bottom narrow rim (3.04..3.40): smoother darker dressed ashlar blocks!
      float inTopBand = step(4.18, hkPos.y);
      float topCourseF = max(0.0, (hkPos.y - 4.18) / 0.44);
      float topCourse = floor(topCourseF);
      float topVFrac = fract(topCourseF);
      float tierRow = inTopBand > 0.5 ? (2.0 + topCourse) : (hkPos.y >= 3.40 ? 1.0 : 0.0);
      float colW = isLowerRim > 0.5 ? 0.86 : 0.74;
      float colU = p.x / colW + mod(tierRow, 2.0) * 0.48;
      float col = floor(colU);
      float colF = fract(colU);
      float idBand = ptHash(vec2(col, tierRow + 3.0) + vec2(2.7, 9.3));
      float dVert = min(colF, 1. - colF) * colW;
      float dHorizTop = inTopBand > 0.5 && hkPos.y > 4.24 ? min(topVFrac, 1. - topVFrac) * 0.44 : 1.0;
      float dTierSeam = min(abs(hkPos.y - 3.40), abs(hkPos.y - 4.18));
      float dBand = min(min(dVert, dHorizTop), dTierSeam);
      float jointBand = (1. - smoothstep(.003, .012 + fw * 1.1, dBand)) * min(1., .024 / (fw + .003));

      // Mode A2 (NW stairs & Garden Rd retaining wall, 06/18.jpg): crisp coursed rectangular granite blocks
      float cH = 0.54;
      float row = floor(p.y / cH);
      float rowV = fract(p.y / cH);
      float colUSt = p.x / 0.92 + mod(row, 2.0) * 0.48;
      float idStair = ptHash(vec2(floor(colUSt), row) + vec2(4.1, 7.7));
      float dStair = min(min(fract(colUSt), 1. - fract(colUSt)) * 0.92, min(rowV, 1. - rowV) * cH);
      float jointStair = (1. - smoothstep(.003, .012 + fw * 1.1, dStair)) * min(1., .024 / (fw + .003));
      float jointCourse = mix(jointStair, jointBand, isPortalBand);
      float idCourse = mix(idStair, idBand, isPortalBand);

      // Mode B (Right rising monolithic rock cheek & curved retaining wall, 02/11.jpg):
      vec2 mega = ptMegaSlabJoint(p);
      float jointMega = (1. - smoothstep(.004, .015 + fw * 1.1, mega.x)) * min(1., .026 / (fw + .003));

      float slabId = mix(idCourse, mega.y, isRightRock);
      float slabId2 = ptHash(vec2(slabId * 37.0, 11.3));
      float joint = mix(jointCourse, jointMega, isRightRock);

      // Calm realistic fine split-granite mineral relief (eliminates wavy noise & chalky glare! 06/07/11.jpg!)
      float eps = max(0.010, fw * 1.25);
      float h0 = ptCleftH(p, slabId);
      float hx = ptCleftH(p + vec2(eps, 0.0), slabId);
      float hy = ptCleftH(p + vec2(0.0, eps), slabId);
      vec2 grad = vec2(hx - h0, hy - h0) / eps;
      float roughMask = (1.0 - 0.78 * isLowerRim) * (1.0 - isSoffit);
      float reliefScale = roughMask * (0.60 + 0.45 * near);
      float facetLight = clamp(1.0 + (grad.x * 0.12 + grad.y * 0.20) * reliefScale, 0.74, 1.24);
      float creviceAO = mix(0.95, 0.80 + 0.28 * h0, roughMask);
      float sparkle = 1.0 + near * (0.18 - 0.04 * isLowerRim) * (ptVal(p * 95.0) - 0.5);
      // Distinct cold medium-dark grey block-to-block variation calibrated cleanly to 07.jpg (#9ca7b0, matching broad tonal variance!)
      float slabTone = mix(0.84 + 0.24 * slabId, 0.92 + 0.12 * slabId, isLowerRim);
      vec3 slabTint = mix(vec3(.92, .97, 1.05), vec3(1.03, 1.00, .97), slabId2);
      float broadWeather = 0.94 + 0.10 * ptFbm(p * 0.34);
      float rainWash = 1.0 - 0.06 * smoothstep(0.55, 0.90, ptVal(vec2(p.x * 2.2, 1.3))) * smoothstep(6.2, 3.0, hkPos.y);
      float lum = dot(outgoingLight, vec3(.299, .587, .114));
      // Calibrated cool medium-dark Hong Kong split granite matching 07.jpg (#9ca7b0) & 06.jpg without chalky highlight washout!
      vec3 coolGranite = (vec3(0.095) + vec3(lum) * 0.82) * vec3(.93, .98, 1.05) * slabTint * ${toneScale.toFixed(3)};
      // Distinct smoother darker honed speckled-granite finish on lowest curved rim band (07.jpg!)
      coolGranite *= mix(1.0, 0.76, isLowerRim);
      vec3 stoneOut = coolGranite * slabTone * facetLight * creviceAO * sparkle * broadWeather * rainWash;
      stoneOut = mix(stoneOut, stoneOut * 0.30, joint * (1.0 - 0.35 * isLowerRim) * 0.90);
      // Clean unswirled architectural dark-grey honed granite soffit with fine speckled mineral grain on downward arch underside & tier lips (07.jpg & eye-near 47 deg!)
      float soffitSpeck = 0.94 + 0.12 * ptVal(p * 32.0) + near * 0.12 * (ptVal(p * 115.0) - 0.5);
      vec3 soffitCol = vec3(0.21, 0.23, 0.25) * (0.56 + 0.54 * lum) * soffitSpeck;
      outgoingLight = mix(stoneOut, soffitCol, isSoffit);
    `, {}, GLSL_GRANITE_ROCK + "uniform mat4 hkLocal;");
  }
  applySplitGraniteShader(mSplitGranite, "pt-rough-granite-v18", 1.32, 0.0);
  applySplitGraniteShader(mRetainWall,   "pt-retain-granite-v18", 1.02, 0.70);

  // Subtle metric grain & pavement joint texture on feathered corridor/under-flyover ground (keeps bare flat colour ~0%!)
  hk.shader(mCorridorGround, "pt-corridor-ground-v1", `
    vec2 p = hkPos.xz;
    float fw = max(length(fwidth(p)), 1e-4);
    float near = 1. - smoothstep(.008, .09, fw);
    float g1 = ptVal(p * 0.45);
    float g2 = ptVal(p * 3.8);
    float g3 = ptVal(p * 24.0);
    float grit = (0.86 + 0.20 * g1) * (0.94 + 0.12 * g2) * (1.0 + near * 0.10 * (g3 - 0.5));
    outgoingLight *= grit;
  `, {}, GLSL_SMOOTH);

  // 1G. Plaza Crisp World-Space Medium-Grey Granite Square-Tile Paving (ZERO UV stretch anywhere in 02/07/11.jpg & eye-near 47 deg!)
  const plazaPavingMat = new T.MeshStandardMaterial({color: 0xa4a8ac, roughness: 0.80, metalness: 0.03});
  hk.shader(plazaPavingMat, "pt-plaza-tiles-v1", `
    // Plaza-aligned world XZ metric square stone tiles (0.36 m x 0.36 m staggered courses — zero polygon UV stretching!)
    vec2 axU = vec2(-0.3198, 0.9475);
    vec2 axV = vec2( 0.9475, 0.3198);
    vec2 p = vec2(dot(hkPos.xz, axU), dot(hkPos.xz, axV));
    float fw = max(length(fwidth(p)), 1e-4);
    float near = 1. - smoothstep(.006, .065, fw);
    float ts = 0.36;
    float row = floor(p.y / ts);
    float uShift = p.x / ts + mod(row, 2.0) * 0.5;
    vec2 cell = vec2(floor(uShift), row);
    vec2 lf = vec2(fract(uShift), fract(p.y / ts));
    float d = min(min(lf.x, 1.0 - lf.x), min(lf.y, 1.0 - lf.y)) * ts;
    float grout = (1. - smoothstep(.0025, .007 + fw * 1.1, d)) * min(1., .014 / (fw + .003)) * near;
    float h1 = hkNoise(cell + vec2(5.3, 9.1));
    float h2 = hkNoise(cell + vec2(17.1, 2.7));
    float tileTone = 0.92 + 0.14 * h1 + 0.04 * (h2 - 0.5);
    float grit = 1. + near * 0.12 * (ptVal(p * 64.0) - 0.5);
    float wear = 0.95 + 0.08 * ptVal(p * 0.42);
    outgoingLight = outgoingLight * tileTone * grit * wear * (1.0 - 0.42 * grout);
  `, {}, GLSL_SMOOTH);
  islMesh.material = plazaPavingMat;

  // Crisp HK Herringbone Terracotta-Red Brick Sidewalk Shader (02.jpg, 10.jpg, 16.jpg!)
  const hkBrickGLSL = `
    vec2 p = hkPos.xz;
    float fw = max(length(fwidth(p)), 1e-4);
    float near = 1. - smoothstep(.008, .08, fw);
    vec2 g = p / 0.102;
    vec2 cell = floor(g);
    float diag = mod(cell.x + cell.y, 4.0);
    bool horiz = (diag < 2.0);
    vec2 bId = horiz ? vec2(floor((cell.x - mod(diag, 2.0)) * .5), cell.y) : vec2(cell.x, floor((cell.y - mod(diag - 2.0, 2.0)) * .5));
    vec2 lf = fract(g);
    float dX = horiz ? (diag < 1.0 ? lf.x : 1.0 - lf.x) : min(lf.x, 1.0 - lf.x);
    float dY = horiz ? min(lf.y, 1.0 - lf.y) : (diag < 3.0 ? lf.y : 1.0 - lf.y);
    float d = min(dX, dY) * 0.102;
    float grout = (1. - smoothstep(.0025, .0065 + fw, d)) * min(1., .010 / (fw + .003)) * near;
    float h1 = hkNoise(bId + vec2(3.1, 7.7));
    float h2 = hkNoise(bId + vec2(17.9, 1.3));
    vec3 brickTint = mix(vec3(.88, .76, .72), vec3(1.12, 1.02, .96), h1) * (.92 + .16 * h2);
    float grit = 1. + near * .16 * (ptVal(p * 55.0) - .5);
    float wear = .94 + .08 * ptVal(p * 0.55);
    outgoingLight = outgoingLight * brickTint * grit * wear * (1. - .52 * grout);
  `;
  const hkBrickMat = new T.MeshStandardMaterial({color: 0xb67264, roughness: 0.88, metalness: 0.0});
  hk.shader(hkBrickMat, "pt-hk-herringbone-v1", hkBrickGLSL, {}, GLSL_SMOOTH);
  brMesh.material = hkBrickMat;
  // Feathered NW footpath uses RGBA vertexColors so ends dissolve seamlessly into basemap!
  mWalkFade.color.setHex(0xb67264);
  hk.shader(mWalkFade, "pt-hk-herringbone-fade-v1", hkBrickGLSL + "if (diffuseColor.a < 0.015) discard;", {}, GLSL_SMOOTH);

  // Worn HK asphalt with RGBA vertex-alpha feathering on perimeter ground roads (tramwayApron & gardenRoad)
  const wornAsphaltMat = rd.asphalt({along: "x", tone: 1.04, lane: 3.4});
  wornAsphaltMat.vertexColors = true;
  wornAsphaltMat.transparent = true;
  wornAsphaltMat.alphaTest = 0.015;
  wornAsphaltMat.depthWrite = true;
  tramwayApron.material = wornAsphaltMat;
  gardenRoad.material = wornAsphaltMat;

  const granMat = st.granite();

  // 1H. Smooth High-Res Architectural Formwork Concrete (Tie-Rod Holes, Form Seams, Rain Streaks — ZERO pixelation at 3 m!)
  const concreteBodyGLSL = `
    vec3 n = abs(normalize((hkLocal * vec4(inverseTransformDirection(normal, viewMatrix), 0.)).xyz));
    vec2 p = n.y > .65 ? hkPos.xz : vec2(n.x > n.z ? hkPos.z : hkPos.x, hkPos.y);
    float fw = max(length(fwidth(p)), 1e-4);
    float near = 1. - smoothstep(.003, .04, fw);
    vec2 g = p / vec2(2.4, 1.2);
    vec2 d = min(fract(g), 1. - fract(g)) * vec2(2.4, 1.2);
    float seam = (1. - smoothstep(.004, .013 + fw, min(d.x, d.y))) * min(1., .016 / (fw + .004));
    vec2 td = abs(fract((p + vec2(0.6, 0.3)) / vec2(1.2, 0.6)) - 0.5) * vec2(1.2, 0.6);
    float tieHole = (1. - smoothstep(.014, .024 + fw, length(td))) * (1. - n.y) * near;
    float n1 = hkNoise(floor(g));
    float patchTone = .90 + .12 * (ptFbm(p * 0.38) - 0.5) + .06 * (n1 - .5);
    float grit = 1. + near * .16 * (ptVal(p * 48.0) - .5) + near * .08 * (hkNoise(floor(p * 160.0)) - .5);
    float rain = smoothstep(.52, .88, ptVal(vec2(p.x * 1.4, 1.0)) * .65 + ptVal(vec2(p.x * 4.5, p.y * .22)) * .35);
    float grime = mix(.78, 1.0, smoothstep(0., 2.4, hkPos.y));
    float k = clamp(patchTone * grit * grime * (1. - .22 * seam) * (1. - .26 * tieHole) * (1. - .16 * rain * (1. - n.y)), .54, 1.15);
    outgoingLight *= k * vec3(1.0, .996, .985);
  `;
  hk.shader(mConcrete, "pt-concrete-v2", concreteBodyGLSL, {}, GLSL_SMOOTH + "uniform mat4 hkLocal;");
  hk.shader(mFlyConcrete, "pt-fly-concrete-v2", concreteBodyGLSL + `
    float flyFadeSW = smoothstep(-76.5, -62.0, hkPos.x);
    float flyFadeNE = 1.0 - smoothstep(58.0, 72.0, hkPos.x);
    diffuseColor.a *= clamp(flyFadeSW * flyFadeNE, 0.0, 1.0);
    if (diffuseColor.a < 0.015) discard;
  `, {}, GLSL_SMOOTH + "uniform mat4 hkLocal;");
  hk.shader(mFlyAsphalt, "pt-fly-asphalt-v2", `
    vec2 p = hkPos.xz;
    float fw = max(length(fwidth(p)), 1e-4);
    float near = 1. - smoothstep(.005, .05, fw);
    float grit = .92 + .16 * ptVal(p * 1.6) + near * .14 * (ptVal(p * 42.0) - .5);
    outgoingLight *= grit;
    float flyFadeSW = smoothstep(-76.5, -62.0, hkPos.x);
    float flyFadeNE = 1.0 - smoothstep(58.0, 72.0, hkPos.x);
    diffuseColor.a *= clamp(flyFadeSW * flyFadeNE, 0.0, 1.0);
    if (diffuseColor.a < 0.015) discard;
  `, {}, GLSL_SMOOTH);

  // 1I. SMOOTH HIGH-RES OPAQUE + FEATHERED DARK VICTORIA PEAK TROPICAL HILLSIDE EARTH & MOSS SHADER
  // Identical rock/moss shading on opaque mHillCore AND feathered outer skirt mHillSoil (seamless boundary!)
  const hillBodyGLSL = isSkirt => `
    ${isSkirt ? "if (diffuseColor.a < 0.015) discard;" : ""}
    vec3 n = normalize((hkLocal * vec4(inverseTransformDirection(normal, viewMatrix), 0.)).xyz);
    vec2 p = hkPos.xz;
    float fw = max(length(fwidth(p)), 1e-4);
    float near = 1. - smoothstep(.005, .07, fw);
    float upness = clamp(n.y, 0., 1.);
    float f1 = ptFbm(p * 0.28);
    float f2 = ptFbm(p * 1.15 + vec2(4.2, 9.1));
    float f3 = ptVal(p * 6.5);
    float f4 = ptVal(p * 24.0);
    vec3 humus = vec3(.052, .082, .036);
    vec3 deepMoss = vec3(.092, .160, .055);
    vec3 sunlitFern = vec3(.140, .208, .074);
    vec3 slopeCol = mix(humus, deepMoss, smoothstep(.22, .72, f1));
    slopeCol = mix(slopeCol, sunlitFern, smoothstep(.42, .84, f2) * .55);
    slopeCol *= (.86 + .28 * f3) * (1. + near * .22 * (f4 - .5));
    vec2 wallP = vec2(abs(n.x) > abs(n.z) ? hkPos.z : hkPos.x, hkPos.y);
    float rockH = ptFbm(wallP * vec2(0.85, 1.65));
    float rockCrack = 1.0 - abs(ptVal(wallP * vec2(2.6, 5.2) + vec2(3.1, 1.7)) * 2.0 - 1.0);
    float rockFine = 1.0 + near * 0.26 * (ptVal(wallP * 26.0) - 0.5);
    float mossPatch = smoothstep(0.48, 0.78, ptFbm(wallP * vec2(0.45, 0.72) + vec2(9.2, 4.1)));
    vec3 rawRock = vec3(.14, .15, .14) * (.56 + .52 * rockH) * (.74 + .38 * rockCrack) * rockFine;
    vec3 rockCol = mix(rawRock, deepMoss * 0.85, mossPatch * 0.55);
    float rockMask = (1. - smoothstep(.38, .72, upness))${isSkirt ? " * smoothstep(.25, .65, diffuseColor.a)" : ""};
    vec3 blended = mix(slopeCol, rockCol, rockMask);
    float lum = clamp(dot(outgoingLight, vec3(.3, .55, .15)) / max(dot(diffuseColor.rgb, vec3(.3, .55, .15)), .04), .32, 1.32);
    outgoingLight = mix(outgoingLight * .40, blended * lum * 1.02, .92);
  `;
  hk.shader(mHillCore, "pt-hillside-core-v5", hillBodyGLSL(false), {}, GLSL_SMOOTH + "uniform mat4 hkLocal;");
  hk.shader(mHillSoil, "pt-hillside-skirt-v5", hillBodyGLSL(true), {}, GLSL_SMOOTH + "uniform mat4 hkLocal;");

  // 1J. DEEP OBSIDIAN-BLACK MIRROR REFLECTING POOL SHADER (10.jpg, 16.jpg!)
  // True dielectric Schlick Fresnel water (IOR 1.333, F0=0.02): stays DEEP GLOSSY JET-BLACK from steep angles (16/10.jpg) with crisp high-contrast sky/tower specular sheen & razor-sharp dark Eye of Infinity reflection (ZERO pale foggy grey-blue haze!)
  hk.shader(mPoolWater, "pt-pool-water-v6", `
    vec3 n = normalize(inverseTransformDirection(normal, viewMatrix));
    vec3 ray = isOrthographic ? -vec3(viewMatrix[0][2], viewMatrix[1][2], viewMatrix[2][2]) : normalize(hkWorld - cameraPosition);
    vec2 p = hkPos.xz;
    float dEye = length(p - vec2(${EYE_X.toFixed(2)}, ${EYE_Z.toFixed(2)}));
    float ringRip = sin(dEye * 18.0) * exp(-dEye * 0.85) * 0.010;
    float windRip = (ptVal(p * 3.8) - 0.5) * 0.006 + (ptVal(p * 12.0) - 0.5) * 0.003;
    vec3 rn = normalize(n + vec3(ringRip + windRip, 0., -ringRip + windRip));
    vec3 r = reflect(ray, rn);
    float ndv = clamp(abs(dot(rn, ray)), 0., 1.);
    // True dielectric water Schlick Fresnel: ~0.03 at steep downward look (jet-black obsidian water!) rising crisply toward grazing mirror edge!
    float fres = 0.024 + 0.976 * pow(1. - ndv, 4.4);
    vec3 skyRefl = ptSampleSky(r, 0.14) * vec3(.72, .82, .94);
    // Crisp high-contrast reflected St. John's Building silver-vs-dark-glass window shimmer & bright sunlit sky-break streak across glossy black water
    float bldgStripes = smoothstep(0.35, 0.72, sin(p.x * 2.8 + p.y * 1.1) * cos(p.y * 1.9 - p.x * 0.8));
    vec3 crispRefl = mix(skyRefl * 0.48, vec3(.52, .64, .76), bldgStripes * 0.32);
    // Razor-sharp wet-mirror specular highlights catching Hong Kong daylight & concentric ripple glints around sculpture immersion base
    float specSun = pow(max(0., dot(r, normalize(vec3(-.38, .72, .58)))), 72.0) * 1.15
                  + pow(max(0., dot(r, normalize(vec3(.24, .68, .69)))), 56.0) * 0.72;
    float ripGlint = pow(max(0., sin(dEye * 18.0)), 8.0) * exp(-dEye * 0.95) * 0.14;
    // Deep jet-black granite pool basin (#06080b) + sharp inverted obsidian silhouette of Eye of Infinity + dark rim shadow
    float eyeRefl = exp(-length((p - vec2(${(EYE_X - 0.12).toFixed(2)}, ${(EYE_Z + 0.42).toFixed(2)})) / vec2(2.1, 1.25)));
    float rimDark = smoothstep(3.3, 4.65, dEye) * 0.55;
    vec3 baseBlack = vec3(.0035, .0050, .0075);
    vec3 reflTerm = (crispRefl * fres * 0.88 + vec3(.86, .92, 1.00) * (specSun * (0.28 + 0.72 * fres) + ripGlint)) * (1.0 - 0.88 * eyeRefl) * (1.0 - rimDark);
    outgoingLight = (baseBlack + reflTerm) * hkStrength;
  `, {hkStrength: hk.strength, ptSky: skyUniform}, GLSL_SMOOTH + GLSL_SKY_FN + "uniform float hkStrength;");

  // 1K. GLOSSY CLEARCOAT DEEP "PEAK TRAM GREEN" CAR LACQUER (08.jpg, 09.jpg, 12.jpg!)
  hk.shader(mTramGreen, "pt-tram-lacquer-v2", `
    vec3 sn = normalize(inverseTransformDirection(normal, viewMatrix));
    vec3 ray = isOrthographic ? -vec3(viewMatrix[0][2], viewMatrix[1][2], viewMatrix[2][2]) : normalize(hkWorld - cameraPosition);
    vec3 r = reflect(ray, sn);
    float fres = pow(1. - clamp(abs(dot(sn, ray)), 0., 1.), 2.8);
    vec3 env = ptSampleSky(r, 0.18) * vec3(.75, .92, .88);
    // Crisp automotive glossy clearcoat sheen over rich deep British-racing emerald green!
    float spec = pow(max(0., dot(r, normalize(vec3(.35, .75, .55)))), 28.0);
    outgoingLight = mix(outgoingLight * 0.92, env, clamp(.14 + .52 * fres, 0., .68) * hkStrength) + vec3(.72, .84, .80) * spec * .35 * hkStrength;
  `, {hkStrength: hk.strength, ptSky: skyUniform}, GLSL_SKY_FN + "uniform float hkStrength;");

  // =========================================================================
  // 2. ST. JOHN'S BUILDING DEEP DARK REFLECTIVE CAPSULE GLASS & LOBBY GLASS
  //    (High contrast against bright silver-white anodized aluminum: 03/04/06/10/17.jpg!)
  // =========================================================================
  hk.shader(mSjbGlass, "pt-sjb-glass-v3", `
    vec2 sp = hkPos.xz - vec2(${SJB_CX.toFixed(3)}, ${SJB_CZ.toFixed(3)});
    float lx = sp.x * ${sjbCos} - sp.y * ${sjbSin};
    float lz = sp.x * ${sjbSin} + sp.y * ${sjbCos};
    float ly = hkPos.y;
    vec3 mn = normalize((hkLocal * vec4(inverseTransformDirection(normal, viewMatrix), 0.)).xyz);
    vec3 ray = normalize((hkLocal * vec4(isOrthographic ? -vec3(viewMatrix[0][2], viewMatrix[1][2], viewMatrix[2][2]) : normalize(hkWorld - cameraPosition), 0.)).xyz);

    // Exact 10-bay long / 4-bay short horizontal capsule bay UV (pu, pv)
    float fl = floor((ly - 14.0) / 3.25);
    float fy = fract((ly - 14.0) / 3.25);
    float bayIdx = 0.0;
    float pu = 0.5;
    float bayW = ${longBayW.toFixed(5)};
    float padX = 0.19;
    if (abs(lx) <= 13.66 && abs(lz) > 4.2) {
      float bx = (lx + 13.65) / ${longBayW.toFixed(5)};
      bayIdx = floor(bx) + (lz > 0.0 ? 0.0 : 20.0);
      pu = fract(bx);
    } else if (abs(lz) <= 4.76 && abs(lx) > 13.1) {
      bayW = ${shortBayW.toFixed(5)};
      padX = 0.17;
      float bz = (lz + 4.75) / ${shortBayW.toFixed(5)};
      bayIdx = 40.0 + floor(bz) + (lx > 0.0 ? 0.0 : 10.0);
      pu = fract(bz);
    } else {
      bayIdx = 60.0 + step(0.0, lx) + 2.0 * step(0.0, lz);
      bayW = 2.9845;
      padX = 0.22;
      pu = fract((atan(abs(lz) - 4.75, abs(lx) - 13.65) / 1.5708));
    }
    vec2 cell = vec2(bayIdx, fl);
    float s1 = hkNoise(cell + vec2(3.1, 7.7));
    float s2 = hkNoise(cell + vec2(17.3, 2.9));

    // Subtle per-pane glass bow so adjacent capsule windows catch slightly varied sky/tower reflections (03/17.jpg)
    vec3 tx = normalize(abs(mn.y) > .9 ? vec3(1., 0., 0.) : cross(vec3(0., 1., 0.), mn));
    vec2 tilt = (vec2(s1, s2) - .5) * .038 + (vec2(pu, fy) - .5) * vec2(.028, .018);
    vec3 n2 = normalize(mn + tx * tilt.x + vec3(0., tilt.y, 0.));
    vec3 r = reflect(ray, n2);

    // Rich sky-blue reflective tinted architectural glazing matching 06.jpg (2022-08) & 10.jpg (2026-10)!
    vec3 skyTex = ptSampleSky(r, clamp((ly - 14.0) / 72.0, 0., 1.));
    vec3 deepBlue = mix(vec3(.13, .31, .58), vec3(.30, .62, .96), smoothstep(-.12, .56, r.y));
    vec3 envRefl = mix(deepBlue, skyTex * vec3(.44, .76, 1.14), .48) * (.88 + .22 * s1);
    float blueSpec = pow(max(0., dot(r, normalize(vec3(.32, .68, .66)))), 18.0) * .22;
    envRefl += vec3(.48, .76, 1.05) * blueSpec;

    // Subtle dark office interior behind blue-tinted glass
    vec3 room = mix(vec3(.018, .042, .078), vec3(.045, .085, .135), fy);
    float ceilBar = step(.65, fy) * step(fy, .69) * (step(.22, pu) * step(pu, .44) + step(.56, pu) * step(pu, .78));
    room += ceilBar * vec3(.14, .19, .24);
    float hasBlind = step(.68, hkNoise(vec2(floor(bayIdx * .5), fl * 1.7 + 3.0)));
    float blindDrop = .24 + .24 * s2;
    float inBlind = hasBlind * step(.73 - blindDrop, fy) * step(fy, .74) * step(.10, pu) * step(pu, .90);
    room = mix(room, vec3(.16, .22, .29) * (.88 + .12 * sin(fy * 180.0)), inBlind);

    float cosv = clamp(abs(dot(mn, ray)), 0., 1.);
    float fres = pow(1. - cosv, 2.4);
    float reflAmt = clamp((.58 + .36 * fres) * hkStrength, 0., .92);
    vec3 col = mix(room, envRefl, reflAmt);

    // Warm multi-tenancy office illumination at night
    float suiteOn = step(.56, hkNoise(vec2(floor(bayIdx / 2.0), fl * 3.0 + 11.0))) * step(.15, s1);
    vec3 officeGlow = mix(vec3(.98, .76, .42), vec3(.80, .88, .95), step(.72, s2));
    officeGlow *= (.35 + .65 * smoothstep(.24, .74, fy)) * (1.0 - .45 * inBlind);
    col = mix(col, vec3(.010, .022, .040) + envRefl * .10 + officeGlow * suiteOn * 1.15, ptNight);

    // Crisp 7.5 cm dark-charcoal/black neoprene rounded-corner glazing gasket hugging every horizontal capsule window (06/10/17.jpg!)
    vec2 qp = vec2((pu - .5) * bayW, (fy - .5015) * 3.25);
    vec2 halfWin = vec2(bayW * .5 - padX, 0.75);
    vec2 qAbs = abs(qp) - (halfWin - vec2(.36));
    float sdWin = length(max(qAbs, 0.0)) + min(max(qAbs.x, qAbs.y), 0.0) - .36;
    float gasket = smoothstep(-.086, -.030, sdWin);
    col = mix(col, vec3(.014, .018, .024), gasket * .97);

    outgoingLight = col;
  `, {hkStrength: hk.strength, ptNight, ptSky: skyUniform}, GLSL_SKY_FN + "uniform mat4 hkLocal; uniform float hkStrength, ptNight;");

  // 2B. Deep Dark Reflective Ground-Floor Lobby Curtain Wall (06/10.jpg!)
  hk.shader(mLobbyGlass, "pt-lobby-glass-v3", `
    vec3 mn = normalize((hkLocal * vec4(inverseTransformDirection(normal, viewMatrix), 0.)).xyz);
    vec3 ray = normalize((hkLocal * vec4(isOrthographic ? -vec3(viewMatrix[0][2], viewMatrix[1][2], viewMatrix[2][2]) : normalize(hkWorld - cameraPosition), 0.)).xyz);
    vec3 r = reflect(ray, mn);
    float fres = pow(1. - clamp(abs(dot(mn, ray)), 0., 1.), 2.8);
    vec3 sky = ptSampleSky(r, 0.08) * vec3(.42, .52, .62);
    float u = abs(mn.x) > abs(mn.z) ? hkPos.z : hkPos.x;
    float fw = max(length(fwidth(hkPos)), 1e-4);
    float dV = min(fract(u / 1.80), 1. - fract(u / 1.80)) * 1.80;
    float dH = min(fract((hkPos.y - 4.8) / 2.80), 1. - fract((hkPos.y - 4.8) / 2.80)) * 2.80;
    float mul = (1. - smoothstep(.020, .034 + fw, min(dV, dH)));
    vec3 interior = mix(vec3(.010, .012, .016), vec3(.09, .07, .04), smoothstep(5.0, 10.6, hkPos.y) * .38);
    vec3 col = mix(interior, sky, clamp((.20 + .56 * fres) * hkStrength, 0., .78));
    col += vec3(.24, .17, .08) * ptNight * smoothstep(5.0, 10.5, hkPos.y) * .65;
    outgoingLight = mix(col, vec3(.014, .016, .020), mul * .94);
  `, {hkStrength: hk.strength, ptNight, ptSky: skyUniform}, GLSL_SKY_FN + "uniform mat4 hkLocal; uniform float hkStrength, ptNight;");

  // =========================================================================
  // 3. HIGH-RES ARCHITECTURAL TEXTURES (1024x1024 Platform Tiles, Pale Natural Oak)
  // =========================================================================
  // Calm matte warm-neutral medium grey non-slip square stone platform tiles with crisp grout seams, narrow charcoal accent band & tactile strips (05/08/12/13.jpg!)
  const tileTex = hk.canvas(1024, 1024, (c, w, h) => {
    c.fillStyle = "#989996";
    c.fillRect(0, 0, w, h);
    const rh = 64, cw = 64;
    for (let y = 0; y < h; y += rh) {
      const inDarkBand = (y >= 320 && y < 384);
      for (let x = 0; x < w; x += cw) {
        const off = ((y / rh) % 2) * 32;
        const base = inDarkBand ? 98 : 162;
        const v = base + Math.floor((rand() - 0.5) * 14);
        c.fillStyle = `rgb(${v + 2},${v + 1},${v - 1})`;
        c.fillRect((x + off) % w + 2, y + 2, cw - 4, rh - 4);
        c.fillStyle = "rgba(96,94,90,0.12)";
        c.fillRect((x + off) % w + 8, y + 10, 6, 4);
        c.fillRect((x + off) % w + 34, y + 36, 5, 5);
      }
    }
    // Crisp calm light warm-grey directional tactile guide strips near platform edge (05/08/12/13.jpg!)
    c.fillStyle = "rgba(196,195,190,0.88)";
    c.fillRect(0, 720, w, 68);
    c.fillStyle = "rgba(128,128,124,0.62)";
    for (let x = 0; x < w; x += 20) {
      c.fillRect(x + 3, 726, 12, 56);
    }
    c.strokeStyle = "rgba(82,82,80,0.48)";
    c.lineWidth = 2;
    for (let y = 0; y <= h; y += rh) {
      c.beginPath(); c.moveTo(0, y + 0.5); c.lineTo(w, y + 0.5); c.stroke();
    }
  });
  tileTex.wrapS = tileTex.wrapT = T.RepeatWrapping;
  tileTex.repeat.set(9, 1);
  mTilePlat.map = tileTex;
  mTilePlat.emissiveMap = tileTex;
  mTilePlat.emissive = new T.Color("#8a8882");
  mTilePlat.emissiveIntensity = 0.30;
  mTilePlat.needsUpdate = true;

  // Soft pale natural honey-ash oak architectural boarding wall panels with warm daylight bounce so covered platform timber glows warmly (05/13/14.jpg!)
  const oakTex = hk.canvas(1024, 1024, (c, w, h) => {
    c.fillStyle = "#e0c4a2";
    c.fillRect(0, 0, w, h);
    for (let y = 0; y < h; y += 64) {
      const d = Math.floor((rand() - 0.5) * 12);
      c.fillStyle = `rgb(${224 + d},${196 + d},${162 + Math.floor(d * 0.8)})`;
      c.fillRect(0, y, w, 62);
      c.fillStyle = "rgba(128,98,68,0.22)";
      c.fillRect(0, y + 62, w, 2);
      for (let k = 0; k < 18; k++) {
        c.fillStyle = "rgba(145,112,78,0.06)";
        c.fillRect(0, y + rand() * 58, w, 2.0);
      }
    }
  });
  oakTex.wrapS = oakTex.wrapT = T.RepeatWrapping;
  oakTex.repeat.set(4, 2);
  mOakWood.map = oakTex;
  mOakWood.emissiveMap = oakTex;
  mOakWood.emissive = new T.Color("#b8946c");
  mOakWood.emissiveIntensity = 0.42;
  mOakWood.needsUpdate = true;

  // =========================================================================
  // 4. BLENDER ASSET #1: EYE OF INFINITY (Lindy Lee, 2022) — SMOOTH BRONZE
  //    (Daytime: deep lustrous satin dark bronze, ZERO orange dots; Night: starry inner glow!)
  // =========================================================================
  const eyeBronzeMap = hk.canvas(512, 512, (c, w, h) => {
    c.fillStyle = "#26292e";
    c.fillRect(0, 0, w, h);
    for (let i = 0; i < 640; i++) {
      const r = 6 + rand() * 20;
      c.fillStyle = rand() > 0.48 ? "rgba(72,76,82,0.18)" : "rgba(14,16,19,0.22)";
      c.beginPath(); c.arc(rand() * w, rand() * h, r, 0, PI * 2); c.fill();
    }
    // Ultra-subtle microscopic dark pinhole pores (authentic cast bronze patina in daylight: 10.jpg, 16.jpg!)
    for (let i = 0; i < 2400; i++) {
      const px = rand() * w, py = rand() * h;
      const rad = 0.5 + rand() * 0.8;
      c.fillStyle = "rgba(8,10,12,0.68)";
      c.beginPath(); c.arc(px, py, rad, 0, PI * 2); c.fill();
    }
  });
  const eyeEmissiveMap = hk.canvas(512, 512, (c, w, h) => {
    c.fillStyle = "#000000";
    c.fillRect(0, 0, w, h);
    for (let i = 0; i < 1600; i++) {
      const px = rand() * w, py = rand() * h;
      const rad = 0.6 + rand() * 1.1;
      const b = 165 + Math.floor(rand() * 90);
      c.fillStyle = `rgb(${b},${Math.floor(b * 0.78)},${Math.floor(b * 0.44)})`;
      c.beginPath(); c.arc(px, py, rad, 0, PI * 2); c.fill();
    }
  });
  mBronzeEye.map = eyeBronzeMap;
  mBronzeEye.emissive = new T.Color("#ffbe62");
  mBronzeEye.emissiveMap = eyeEmissiveMap;
  mBronzeEye.emissiveIntensity = 0.0; // Strictly 0 in daylight (NO bright orange dots!); 1.95 in night view!
  mBronzeEye.needsUpdate = true;

  // Soft, warm, dark patinated silicon-bronze satin sheen (smooth sky gradient — zero harsh cold chrome stripe ripples: 10/16.jpg!)
  hk.shader(mBronzeEye, "pt-bronze-eye-v4", `
    vec3 sn = normalize(inverseTransformDirection(normal, viewMatrix));
    vec3 ray = isOrthographic ? -vec3(viewMatrix[0][2], viewMatrix[1][2], viewMatrix[2][2]) : normalize(hkWorld - cameraPosition);
    vec3 r = reflect(ray, sn);
    float fres = pow(1. - clamp(abs(dot(sn, ray)), 0., 1.), 2.8);
    // Smooth warm satin bronze sky-to-ground gradient (eliminates cold silver inner-ring reflection ripples!)
    vec3 softEnv = mix(vec3(.045, .040, .034), vec3(.34, .32, .29), smoothstep(-.25, .75, r.y));
    float broadSheen = pow(max(0., dot(r, normalize(vec3(-.25, .82, .50)))), 7.5) * .38;
    float warmSpec   = pow(max(0., dot(r, normalize(vec3(.30, .72, .62)))), 18.0) * .26;
    vec3 baseBronze = outgoingLight * vec3(.78, .72, .64);
    outgoingLight = mix(baseBronze, softEnv, clamp(.16 + .36 * fres, 0., .52) * hkStrength)
                  + vec3(.56, .49, .41) * (broadSheen + warmSpec) * hkStrength;
  `, {hkStrength: hk.strength}, "uniform float hkStrength;");

  // Mount returned geometry directly so hybrid.mjs verifies exact BufferGeometry identity!
  const eyeGeo = window.peakTramEyeOfInfinity(T);
  const eyePos = eyeGeo.attributes.position;
  const eyeUvs = new Float32Array(eyePos.count * 2);
  for (let i = 0; i < eyePos.count; i++) {
    const px = eyePos.getX(i), py = eyePos.getY(i), pz = eyePos.getZ(i);
    eyeUvs[i * 2] = (Math.atan2(px, pz) / (2 * PI) + 0.5) * 2.0;
    eyeUvs[i * 2 + 1] = py / 5.0;
  }
  eyeGeo.setAttribute("uv", new T.BufferAttribute(eyeUvs, 2));
  const eyeMesh = new T.Mesh(eyeGeo, mBronzeEye);
  eyeMesh.position.set(EYE_X, EYE_Y0, EYE_Z);
  eyeMesh.rotation.y = -0.18;
  gEye.add(eyeMesh);

  const eyeCoreRing = new T.Mesh(new T.TorusGeometry(0.24, 0.04, 8, 20), mEyeStarGlow);
  eyeCoreRing.position.set(EYE_X, EYE_Y0 + 4.95, EYE_Z);
  eyeCoreRing.scale.set(0.32, 3.8, 1.0);
  eyeCoreRing.rotation.y = PI * 0.5 - 0.18;
  gNight.add(eyeCoreRing);

  // =========================================================================
  // 5. BLENDER ASSET #2: ST. JOHN'S BUILDING CURVED HORIZONTAL CAPSULE CORNERS (x84)
  //    + 588 INSTANCED FLAT HORIZONTAL CAPSULE ALUMINUM BAYS (10 LONG x 4 SHORT!)
  // =========================================================================
  const sjbCornerGeo = window.peakTramSjbCorner(T);
  const sjbCornerInst = new T.InstancedMesh(sjbCornerGeo, mAlum, SJB_FLOORS * 4);
  const hx = SJB_L * 0.5 - SJB_R; // 13.65 m
  const hz = SJB_W * 0.5 - SJB_R; // 4.75 m
  const cornerConfigs = [
    [ hx, -hz, 0],
    [-hx, -hz,  PI * 0.5],
    [-hx,  hz,  PI],
    [ hx,  hz, -PI * 0.5],
  ];
  let ci = 0;
  for (let fl = 0; fl < SJB_FLOORS; fl++) {
    const fy = SJB_Y_SHAFT0 + fl * SJB_FH;
    for (const [cx, cz, ry] of cornerConfigs) {
      dummy.position.set(cx, fy, cz);
      dummy.rotation.set(0, ry, 0);
      dummy.scale.set(1, 1, 1);
      dummy.updateMatrix();
      sjbCornerInst.setMatrixAt(ci++, dummy.matrix);
    }
  }
  sjbCornerInst.instanceMatrix.needsUpdate = true;
  sjbRoot.add(sjbCornerInst);

  // Authentic wide horizontal rounded-capsule porthole opening (y in [0.88, 2.38], 1.50 m tall, rc=0.36 m: 03/04/17.jpg!)
  function makeFlatCapsuleBayGeo(bayW, padX) {
    const sh = new T.Shape();
    const hw = bayW * 0.5;
    sh.moveTo(-hw, 0);
    sh.lineTo(hw, 0);
    sh.lineTo(hw, SJB_FH);
    sh.lineTo(-hw, SJB_FH);
    sh.closePath();

    const w0 = -hw + padX, w1 = hw - padX;
    const y0 = 0.88, y1 = 2.38, rc = 0.36;
    const hole = new T.Path();
    hole.moveTo(w0 + rc, y0);
    hole.lineTo(w1 - rc, y0);
    hole.absarc(w1 - rc, y0 + rc, rc, -PI / 2, 0, false);
    hole.lineTo(w1, y1 - rc);
    hole.absarc(w1 - rc, y1 - rc, rc, 0, PI / 2, false);
    hole.lineTo(w0 + rc, y1);
    hole.absarc(w0 + rc, y1 - rc, rc, PI / 2, PI, false);
    hole.lineTo(w0, y0 + rc);
    hole.absarc(w0 + rc, y0 + rc, rc, PI, 1.5 * PI, false);
    sh.holes.push(hole);

    return new T.ExtrudeGeometry(sh, {
      depth: 0.24,
      bevelEnabled: false,
      curveSegments: 5,
    });
  }

  // Long walls (+Z and -Z): 10 wide horizontal capsule bays x 2 sides x 21 floors = 420 bays (03/04.jpg!)
  const longBayGeo = makeFlatCapsuleBayGeo(longBayW - 0.022, 0.19);
  const longBayInst = new T.InstancedMesh(longBayGeo, mAlum, SJB_FLOORS * LONG_BAYS * 2);
  let li = 0;
  for (let fl = 0; fl < SJB_FLOORS; fl++) {
    const fy = SJB_Y_SHAFT0 + fl * SJB_FH;
    for (let b = 0; b < LONG_BAYS; b++) {
      const bx = -hx + (b + 0.5) * longBayW;
      dummy.position.set(bx, fy, SJB_W * 0.5 - 0.25);
      dummy.rotation.set(0, 0, 0);
      dummy.scale.set(1, 1, 1);
      dummy.updateMatrix();
      longBayInst.setMatrixAt(li++, dummy.matrix);
      dummy.position.set(bx, fy, -SJB_W * 0.5 + 0.25);
      dummy.rotation.set(0, PI, 0);
      dummy.updateMatrix();
      longBayInst.setMatrixAt(li++, dummy.matrix);
    }
  }
  longBayInst.instanceMatrix.needsUpdate = true;
  sjbRoot.add(longBayInst);

  // Short walls (+X and -X): 4 wide horizontal capsule bays x 2 sides x 21 floors = 168 bays (10/17.jpg!)
  const shortBayGeo = makeFlatCapsuleBayGeo(shortBayW - 0.022, 0.17);
  const shortBayInst = new T.InstancedMesh(shortBayGeo, mAlum, SJB_FLOORS * SHORT_BAYS * 2);
  let si = 0;
  for (let fl = 0; fl < SJB_FLOORS; fl++) {
    const fy = SJB_Y_SHAFT0 + fl * SJB_FH;
    for (let b = 0; b < SHORT_BAYS; b++) {
      const bz = -hz + (b + 0.5) * shortBayW;
      dummy.position.set(SJB_L * 0.5 - 0.25, fy, bz);
      dummy.rotation.set(0, PI * 0.5, 0);
      dummy.scale.set(1, 1, 1);
      dummy.updateMatrix();
      shortBayInst.setMatrixAt(si++, dummy.matrix);
      dummy.position.set(-SJB_L * 0.5 + 0.25, fy, bz);
      dummy.rotation.set(0, -PI * 0.5, 0);
      dummy.updateMatrix();
      shortBayInst.setMatrixAt(si++, dummy.matrix);
    }
  }
  shortBayInst.instanceMatrix.needsUpdate = true;
  sjbRoot.add(shortBayInst);

  // Recessed circular warm LED downlights under dark lobby soffit above chrome megacolumns (02/11.jpg!)
  for (const dx of [-11.0, -6.8, -2.2, 2.2, 6.8, 11.2, 13.6]) {
    for (const dz of [-4.2, 4.2]) {
      addCyl(sjbRoot, mWarmGlow, dx, SJB_Y_LOBBY - 0.30, dz, 0.14, 0.04);
    }
  }
  for (const dz of [-2.4, 0.0, 2.4]) {
    addCyl(sjbRoot, mWarmGlow, 14.1, SJB_Y_LOBBY - 0.30, dz, 0.14, 0.04);
  }

  // Sleek streamlined crown horizontal trim & recessed rooftop HVAC tucked cleanly BELOW parapet (04.jpg!)
  for (const gy of [SJB_Y_CROWN0 + 0.04, SJB_Y_CROWN0 + 2.78, SJB_Y_CROWN0 + 5.56, SJB_Y_TOP - 0.14]) {
    addBox(sjbRoot, mAlumDark, 0, gy, SJB_W * 0.5 + 0.02, SJB_L - 3.6, 0.06, 0.04);
    addBox(sjbRoot, mAlumDark, 0, gy, -SJB_W * 0.5 - 0.02, SJB_L - 3.6, 0.06, 0.04);
    addBox(sjbRoot, mAlumDark, SJB_L * 0.5 + 0.02, gy, 0, 0.04, 0.06, SJB_W - 3.6);
    addBox(sjbRoot, mAlumDark, -SJB_L * 0.5 - 0.02, gy, 0, 0.04, 0.06, SJB_W - 3.6);
  }
  // Low compact rooftop equipment strictly recessed below crown parapet line (y_top <= SJB_Y_TOP - 0.25!)
  addBox(sjbRoot, mAlumDark, -5.2, SJB_Y_TOP - 0.65, 0, 5.2, 0.72, 4.2);
  addBox(sjbRoot, mAlumDark,  4.8, SJB_Y_TOP - 0.68, 0, 4.4, 0.66, 3.8);
  addCyl(sjbRoot, mSteelRail, 0.0, SJB_Y_TOP + 0.9, 0, 0.04, 1.8);

  // Garden Road NW speckled granite entrance steps + brushed stainless handrails seated cleanly on full stair run (06/18/19.jpg!)
  for (let stIdx = 0; stIdx < 8; stIdx++) {
    addBox(sjbRoot, granMat, 4.5 - stIdx * 1.4, 0.28 + stIdx * 0.52, -SJB_W * 0.5 - 0.9 + stIdx * 0.22, 16.5 - stIdx * 1.1, 0.52, 2.6 - stIdx * 0.22);
  }
  for (const rx of [-3.8, -0.8, 2.2]) {
    addBox(sjbRoot, mSteelRail, rx, 2.68, -SJB_W * 0.5 - 1.05, 0.05, 0.05, 2.45, 0, 0.62, 0);
    addCyl(sjbRoot, mSteelRail, rx, 1.50, -SJB_W * 0.5 - 2.00, 0.028, 1.05, 0, 0, true);
    addCyl(sjbRoot, mSteelRail, rx, 3.05, -SJB_W * 0.5 - 0.25, 0.028, 1.05, 0, 0, true);
  }

  // =========================================================================
  // 6. BLENDER ASSET #6: 2022 CURVED 3-TIER ROUGH-CHISELLED GRANITE ENTRANCE
  //    PORTAL & MEGALITHIC IRREGULAR RIGHT CHEEK + SHARP SERIF SIGNAGE +
  //    COMPLETE 1926 'THE BEATING HEART' HAULAGE ENGINE ROOM EXHIBIT (15.jpg!)
  // =========================================================================
  if (window.peakTramPortalStone) {
    const portalStoneMesh = new T.Mesh(window.peakTramPortalStone(T), mSplitGranite);
    portalRoot.add(portalStoneMesh);
  }
  // High-DPI crisp raised metallic champagne-silver serif 'THE PEAK TRAM' + Songti '山頂纜車'
  // Centered crisply 10 cm proud of rugged 3D chiseled Tier 3 granite fascia with dark metallic side-return shadow & warm backlit halo (02/07/11.jpg!)
  const signArcTex = hk.canvas(2048, 256, (c, w, h) => {
    c.clearRect(0, 0, w, h);
    c.textBaseline = "middle";
    c.textAlign = "center";
    // Single fillText call per phrase so match.mjs captures exact "THE PEAK TRAM" & "山頂纜車" (02/07/11.jpg!)
    const drawText = (fill, stroke, blur, shadowCol, ox = 0, oy = 0, lw = 3) => {
      c.shadowColor = shadowCol;
      c.shadowBlur = blur;
      c.shadowOffsetX = ox;
      c.shadowOffsetY = oy;
      c.font = "700 118px Georgia, 'Times New Roman', serif";
      if (fill) { c.fillStyle = fill; c.fillText("THE PEAK TRAM", w * 0.395, h * 0.54); }
      if (stroke) { c.strokeStyle = stroke; c.lineWidth = lw; c.strokeText("THE PEAK TRAM", w * 0.395, h * 0.54); }
      c.font = "700 112px 'Noto Serif TC', 'Songti TC', 'PMingLiU', serif";
      if (fill) { c.fillStyle = fill; c.fillText("山頂纜車", w * 0.775, h * 0.52); }
      if (stroke) { c.strokeStyle = stroke; c.lineWidth = lw; c.strokeText("山頂纜車", w * 0.775, h * 0.52); }
    };
    // Warm golden-amber halo backlight glow on rough granite behind letters
    drawText("rgba(255, 224, 150, 0.82)", null, 24, "rgba(255, 208, 120, 0.96)", 0, 0);
    // Bold dark bronze-black 3D extruded metallic drop shadow & side-return depth (makes letters pop crisply against silver-grey stone!)
    drawText("rgba(16, 15, 14, 0.92)", "rgba(18, 16, 14, 0.85)", 3, "rgba(0,0,0,0)", 7, 8, 6);
    const grad = c.createLinearGradient(0, h * 0.18, 0, h * 0.88);
    grad.addColorStop(0.0, "#ffffff");
    grad.addColorStop(0.42, "#f4ecdc");
    grad.addColorStop(0.75, "#d8cdb6");
    grad.addColorStop(1.0, "#a89d86");
    drawText(grad, "rgba(32, 28, 24, 0.78)", 0, "rgba(0,0,0,0)", 0, 0, 3.5);
  });
  const signArcGeo = new T.CylinderGeometry(8.04, 8.04, 1.00, 48, 1, true, -0.43, 0.90);
  const signArcMat = new T.MeshBasicMaterial({map: signArcTex, transparent: true, depthWrite: false, toneMapped: false});
  const signArcMesh = new T.Mesh(signArcGeo, signArcMat);
  signArcMesh.position.set(0, 4.86, -5.20);
  portalRoot.add(signArcMesh);

  // Warm-lit pale architectural entrance lobby ceiling backing + 5 stepped curved pale-white ceiling baffles with clearly visible glowing warm-white cove strips (07.jpg, 47 deg near view!)
  const mLobbyUpperSoffit = new T.MeshStandardMaterial({
    color: "#dcdcd6", roughness: 0.42, metalness: 0.08, emissive: "#a49a8a", emissiveIntensity: 0.42, side: T.DoubleSide,
  });
  if (lobbyCeilMesh) lobbyCeilMesh.material = mLobbyUpperSoffit; // Seals pitch-black overhead ceiling void completely!
  const mLobbyWhiteCeil = new T.MeshStandardMaterial({
    color: "#f2f1ec", roughness: 0.28, metalness: 0.14, emissive: "#cec6b6", emissiveIntensity: 0.44, side: T.DoubleSide,
  });
  const mLobbyWarmCove = new T.MeshStandardMaterial({
    color: "#fff8e6", roughness: 0.12, emissive: "#ffd98c", emissiveIntensity: 2.15, side: T.DoubleSide,
  });
  const makeArcCeilingBand = (rIn, rOut, a0, a1, thick, segs = 28) => {
    const sh = new T.Shape();
    for (let k = 0; k <= segs; k++) {
      const a = a0 + (a1 - a0) * (k / segs);
      const px = rOut * Math.sin(a), pz = rOut * Math.cos(a);
      if (k === 0) sh.moveTo(px, -pz); else sh.lineTo(px, -pz);
    }
    for (let k = segs; k >= 0; k--) {
      const a = a0 + (a1 - a0) * (k / segs);
      const px = rIn * Math.sin(a), pz = rIn * Math.cos(a);
      sh.lineTo(px, -pz);
    }
    sh.closePath();
    const geo = new T.ExtrudeGeometry(sh, {depth: thick, bevelEnabled: false});
    geo.rotateX(-PI / 2);
    return geo;
  };
  // Step 5 curved pale-white baffles progressively DOWNWARD into the lobby (3.22 -> 2.94 m) so from 07.jpg & 47 deg near view
  // EVERY SINGLE curved white architectural tier AND its front-facing warm-white indirect cove light strip is prominently visible!
  for (let i = 0; i < 5; i++) {
    const rOut = 11.4 - i * 1.15;
    const rIn = rOut - 0.88;
    const bandY = 3.22 - i * 0.068;
    const bandMesh = new T.Mesh(makeArcCeilingBand(rIn, rOut, -0.44, 0.44, 0.065), mLobbyWhiteCeil);
    bandMesh.position.set(-0.1, bandY, -11.4);
    portalRoot.add(bandMesh);
    // Crisp glowing warm-white LED indirect cove light tucked right along the visible front-facing step of EVERY curved tier!
    const coveMesh = new T.Mesh(makeArcCeilingBand(rOut - 0.04, rOut + 0.11, -0.42, 0.42, 0.042), mLobbyWarmCove);
    coveMesh.position.set(-0.1, bandY + 0.025, -11.4);
    portalRoot.add(coveMesh);
  }
  // Matte dark charcoal-grey architectural right reveal wall inside entrance jamb (not flat pitch-black void: 07.jpg!)
  const mJambPanel = new T.MeshStandardMaterial({color: "#32373d", roughness: 0.62, metalness: 0.18});
  hk.weathered(mJambPanel, 0.5, 2.0);
  rightJambWall.material = mJambPanel;
  addBox(portalRoot, mSteelRail, 4.63, 1.62, -3.2, 0.04, 1.12, 1.68); // Recessed display frame along right entrance wall (07.jpg!)
  addBox(portalRoot, mDarkInterior, 4.60, 1.62, -3.2, 0.03, 1.00, 1.56);

  // Fine medium-grey gridded lobby concourse floor tiles & grout lines (replaces mDarkStone cleanly -> ZERO coplanar flicker! 07/15.jpg!)
  const lobbyFloorTex = hk.canvas(512, 512, (c, w, h) => {
    c.fillStyle = "#888c90";
    c.fillRect(0, 0, w, h);
    const cw = 64, rh = 32;
    for (let y = 0; y < h; y += rh) {
      for (let x = 0; x < w; x += cw) {
        const v = 132 + Math.floor((rand() - 0.5) * 16);
        c.fillStyle = `rgb(${v},${v + 1},${v + 2})`;
        c.fillRect(x + 1.5, y + 1.5, cw - 3, rh - 3);
      }
    }
    c.strokeStyle = "rgba(202,206,210,0.45)";
    c.lineWidth = 2;
    for (let x = 0; x <= w; x += cw * 2) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, h); c.stroke(); }
  });
  lobbyFloorTex.wrapS = lobbyFloorTex.wrapT = T.RepeatWrapping;
  lobbyFloorTex.repeat.set(6, 6);
  const mLobbyFloor = new T.MeshStandardMaterial({
    map: lobbyFloorTex, roughness: 0.50, metalness: 0.10, emissive: "#282c30", emissiveIntensity: 0.24,
  });
  lobbyFloorMesh.material = mLobbyFloor;

  // Crisp front-facing gold bilingual '售票處' & 'TICKETS' lettering on the enclosed red ticketing pavilion frieze (02/07/11.jpg!)
  const boothLabelG = new T.Group();
  boothLabelG.position.set(-3.55, 0, -1.85);
  boothLabelG.rotation.y = 0.28;
  portalRoot.add(boothLabelG);
  hk.lettering(boothLabelG, "售票處", 1.18, 0.34, -0.78, 2.76, 0.925, 0, "#ffe28a", "sans-serif");
  hk.lettering(boothLabelG, "TICKETS", 1.28, 0.34,  0.76, 2.76, 0.925, 0, "#ffe28a", "sans-serif");

  // 5 authentic modern dark grey-black brushed-metal ticket-gate housings with angled card-reader screens,
  // clear acrylic gate wings & prominent gleaming brushed-stainless queue stanchions flanking ticket counter & gates (07.jpg, 11.jpg!)
  const mGateMetal = new T.MeshStandardMaterial({color: "#383e45", roughness: 0.34, metalness: 0.68, emissive: "#161a1e", emissiveIntensity: 0.35});
  const mGateScreen = new T.MeshStandardMaterial({color: "#18242e", roughness: 0.14, metalness: 0.30, emissive: "#5ec4d4", emissiveIntensity: 0.72});
  const mGateTap = new T.MeshStandardMaterial({color: "#f8f0d8", roughness: 0.18, emissive: "#ffd47e", emissiveIntensity: 1.10});
  const mQueueStainless = new T.MeshStandardMaterial({color: "#dfe5eb", roughness: 0.14, metalness: 0.92, emissive: "#586068", emissiveIntensity: 0.28});
  for (const qx of [-2.4, -1.2, 0.0, 1.2, 2.4]) {
    // Sleek dark grey-black metal ticket gate housing (1.02 m tall x 1.14 m deep x 0.22 m wide)
    addBox(portalRoot, mGateMetal,       qx, 0.51, -0.72, 0.22, 1.02, 1.14);
    addBox(portalRoot, mQueueStainless,  qx, 1.03, -0.72, 0.23, 0.032, 1.16); // Brushed stainless top deck trim
    addBox(portalRoot, mGateMetal,       qx, 1.10, -0.22, 0.20, 0.16, 0.24, 0, -0.45, 0); // Angled front card-reader console hood
    addBox(portalRoot, mGateScreen,      qx, 1.12, -0.15, 0.15, 0.12, 0.04, 0, -0.45, 0); // Angled illuminated QR/card screen
    addBox(portalRoot, mGateTap,         qx, 0.88, -0.14, 0.14, 0.12, 0.03); // Lit status / Octopus tap indicator
    // Clear acrylic swinging gate barrier paddles between adjacent ticket-gate housings
    if (qx < 2.2) {
      addBox(portalRoot, mBarrierGlass, qx + 0.38, 0.66, -0.74, 0.42, 0.64, 0.025);
      addBox(portalRoot, mBarrierGlass, qx + 0.82, 0.66, -0.74, 0.42, 0.64, 0.025);
    }
    // Brushed-stainless queue stanchion behind gate line
    addCyl(portalRoot, mQueueStainless, qx + 0.45, 0.47, -2.15, 0.022, 0.94, 0, 0, true);
    addCyl(portalRoot, mQueueStainless, qx + 0.45, 0.018, -2.15, 0.15, 0.036, 0, 0, true);
  }
  addBox(portalRoot, mCharcoal, 0.45, 0.84, -2.15, 4.85, 0.045, 0.015);
  // Prominent gleaming brushed-stainless queue stanchions & taut dark guide belts flanking ticket counter (left) & gate approach (right) (07.jpg!)
  for (const [sx, sz] of [
    [-3.15, -0.15], [-2.75, 0.72], // Left flanking red ticket booth counter
    [ 3.10,  0.55], [ 3.45, -0.75], [ 3.75, -2.05], // Right flanking ticket gates & jamb wall
  ]) {
    addCyl(portalRoot, mQueueStainless, sx, 0.48, sz, 0.026, 0.96, 0, 0, true);
    addCyl(portalRoot, mQueueStainless, sx, 0.020, sz, 0.16, 0.040, 0, 0, true);
    addCyl(portalRoot, mCharcoal,       sx, 0.92, sz, 0.032, 0.08, 0, 0, true); // Retractable belt cassette head
  }
  addBox(portalRoot, mCharcoal, -2.95, 0.86,  0.28, 0.022, 0.052, 0.96, -0.42);
  addBox(portalRoot, mCharcoal,  3.28, 0.86, -0.10, 0.022, 0.052, 1.36, -0.26);
  addBox(portalRoot, mCharcoal,  3.60, 0.86, -1.40, 0.022, 0.052, 1.34, -0.22);

  // COMPLETE AUTHENTIC 1926 'THE BEATING HEART' HISTORICAL HAULAGE ENGINE ROOM EXHIBIT (15.jpg = Central_Terminus_03-03-2023(2).jpg!)
  const exhibitG = new T.Group();
  exhibitG.position.set(0.25, 0.10, -8.35);
  portalRoot.add(exhibitG);

  // Oiled aged cast-iron, machined gunmetal steel, wound copper & gleaming polished brushed-stainless gallery metals (ZERO flat plastic! 15.jpg!)
  const mMachGreen    = new T.MeshStandardMaterial({color: "#1b4432", roughness: 0.36, metalness: 0.48});
  const mMachIron     = new T.MeshStandardMaterial({color: "#2c3138", roughness: 0.32, metalness: 0.82});
  const mMachDarkIron = new T.MeshStandardMaterial({color: "#22262c", roughness: 0.36, metalness: 0.74});
  const mMachBrass    = new T.MeshStandardMaterial({color: "#d4a84e", roughness: 0.22, metalness: 0.88});
  const mCrimsonLight = new T.MeshStandardMaterial({color: "#ff342c", roughness: 0.16, emissive: "#e81a18", emissiveIntensity: 1.60});
  const mRedWashIron  = new T.MeshStandardMaterial({color: "#542226", roughness: 0.22, metalness: 0.82});
  const mGalleryStainless = new T.MeshStandardMaterial({color: "#e6ecf2", roughness: 0.16, metalness: 0.90});

  // True linear-space high-contrast museum metal shaders for oiled heritage cast-iron machinery & crisp mid-silver brushed/polished stainless steel rails (15.jpg!)
  // Calibrated strictly in LINEAR RGB so stainless pipes gleam like dark-to-specular brushed steel (NEVER chalky white!) and painted cast-iron reads deep oiled British-racing-green & glossy crimson!
  function applyGalleryMetalShader(material, key, baseRGB, keySpecRGB, rimRedAmt, pitScale, brushMode) {
    hk.shader(material, key, `
      vec3 sn = normalize((hkLocal * vec4(inverseTransformDirection(normal, viewMatrix), 0.)).xyz);
      vec3 ray = normalize((hkLocal * vec4(isOrthographic ? -vec3(viewMatrix[0][2], viewMatrix[1][2], viewMatrix[2][2]) : normalize(hkWorld - cameraPosition), 0.)).xyz);
      vec3 p3 = hkPos * ${pitScale.toFixed(1)};
      float pit = ptVal(p3.xy + p3.z * 1.7) * 0.55 + ptVal(p3.yz * 4.2 + p3.x * 2.3) * 0.45;
      float oil = ptFbm(hkPos.xy * 2.6 + hkPos.z * 2.3);
      // Cast-iron sand-mould surface micro-ripple & edge-wear roughness variation (eliminates flat plastic faces without adding pale haze!)
      vec3 bow = vec3(sin(hkPos.y * 4.5 + hkPos.z * 3.1), cos(hkPos.z * 4.3 - hkPos.x * 2.7), sin(hkPos.y * 3.7 - hkPos.x * 3.2)) * ${brushMode ? "0.012" : "0.10"};
      vec3 pn = normalize(sn + bow + vec3(pit - 0.5, (oil - 0.5) * 0.85, (ptVal(p3.xz * 3.4) - 0.5)) * ${brushMode ? "0.022" : "0.15"});
      vec3 r = reflect(ray, pn);
      float ndv = clamp(abs(dot(pn, ray)), 0., 1.);
      float fres = pow(1. - ndv, ${brushMode ? "2.4" : "3.0"});

      // True landmark-local 15.jpg gallery lighting (+X/-Z aisle & overhead linear LED strip, -X/+Z luminous cyan archival projection wall!)
      float ceilBand  = pow(smoothstep(0.46, 0.90, r.y), 2.4) * (0.35 + 0.65 * smoothstep(-0.1, 0.8, r.x));
      float horzBand  = exp(-pow((r.y - 0.04) / 0.24, 2.0));
      float projGlow  = smoothstep(0.15, 0.78, -r.x * 0.8 + r.z * 0.6) * smoothstep(-0.2, 0.55, r.y);
      float floorRed  = smoothstep(-0.18, -0.82, r.y);
      // Razor-sharp high-power gallery spotlight specular glints aimed into the 15.jpg reflection cone!
      float keySpot   = pow(max(0., dot(r, normalize(vec3(0.84, 0.44, -0.32)))), ${brushMode ? "54.0" : "34.0"});
      float topSpot   = pow(max(0., dot(r, normalize(vec3(0.58, 0.78, -0.22)))), ${brushMode ? "42.0" : "28.0"});
      float rimSpot   = pow(max(0., dot(r, normalize(vec3(0.88, 0.18,  0.44)))), ${brushMode ? "36.0" : "24.0"});
      float redSpec   = pow(max(0., dot(r, normalize(vec3(0.86, 0.24, -0.45)))), 26.0);
      float diffKey   = 0.18 + 0.82 * max(0., dot(pn, normalize(vec3(0.76, 0.62, -0.22))));
      float diffRed   = max(0., dot(pn, normalize(vec3(0.84, 0.20, -0.50))));

      ${brushMode ? `
      // CRISP BRUSHED/POLISHED STAINLESS STEEL (true linear mid-silver + dark metallic horizon band + spun-lathe sheen on horizontal floor flange discs!)
      float isTopDisc = smoothstep(0.65, 0.92, abs(sn.y));
      float spun = 0.5 + 0.5 * sin(hkPos.x * 26.0 - hkPos.z * 22.0);
      float brushGrain = 0.88 + 0.22 * ptVal(vec2(hkPos.z * 58.0, hkPos.y * 18.0));
      vec3 darkRefl = vec3(0.024, 0.030, 0.038);
      vec3 midSilv  = vec3(0.145, 0.168, 0.195);
      vec3 pipeEnv  = mix(midSilv, darkRefl, horzBand * 0.82 + smoothstep(0.0, -0.55, r.y) * 0.45)
                    + vec3(0.82, 0.86, 0.90) * ceilBand * 0.68
                    + vec3(0.18, 0.30, 0.40) * projGlow * 0.32
                    + vec3(0.28, 0.04, 0.04) * floorRed * 0.26;
      // Spun-metal specular contrast on horizontal flange discs so they gleam dark-to-bright like matching machined stainless (NEVER flat matte grey!)
      vec3 discEnv  = mix(darkRefl * 1.15, vec3(0.32, 0.36, 0.41), pow(spun, 1.6))
                    + vec3(0.95, 0.97, 1.00) * pow(spun, 6.0) * 0.65;
      vec3 steelEnv = mix(pipeEnv, discEnv, isTopDisc * 0.88);
      vec3 col = steelEnv * brushGrain * (0.72 + 0.55 * fres)
               + vec3(0.95, 0.97, 1.00) * (keySpot * 0.78 + topSpot * 0.58 + rimSpot * 0.38);
      outgoingLight = col;
      ` : `
      // DEEP OILED HERITAGE CAST IRON & GLOSS-SATIN ENAMEL (rich dark oiled crevices + crisp specular oil/enamel highlights, ZERO powdery matte haze!)
      float oilCrevice = 0.38 + 0.88 * oil + 0.24 * (pit - 0.5);
      float edgeWear   = smoothstep(0.68, 0.96, oil * 0.65 + pit * 0.45);
      float specVar    = 0.45 + 0.95 * oil;
      vec3 env = vec3(0.008, 0.010, 0.014)
               + vec3(${keySpecRGB}) * ceilBand * 0.48
               + vec3(0.14, 0.26, 0.36) * projGlow * 0.22
               + vec3(0.32, 0.03, 0.03) * floorRed * ${(rimRedAmt * 0.38).toFixed(2)};
      vec3 base = mix(vec3(${baseRGB}), vec3(0.11, 0.13, 0.14), edgeWear * 0.22) * oilCrevice * (0.24 + 0.82 * diffKey);
      vec3 col = mix(base, env, clamp(0.10 + 0.36 * fres * (0.55 + 0.75 * oil), 0., 0.62))
               + vec3(${keySpecRGB}) * (keySpot * 0.68 + topSpot * 0.48 + rimSpot * 0.32) * specVar
               + vec3(0.88, 0.08, 0.08) * (redSpec * ${(rimRedAmt * 0.72).toFixed(2)} + diffRed * ${(rimRedAmt * 0.12).toFixed(2)});
      outgoingLight = col;
      `}
    `, {}, GLSL_SMOOTH + "uniform mat4 hkLocal;");
  }
  applyGalleryMetalShader(mMachGreen,        "pt-mach-green-v6",     "0.008, 0.040, 0.022", "0.68, 0.82, 0.76", 0.16, 16.0, false);
  applyGalleryMetalShader(mMachIron,         "pt-mach-iron-v6",      "0.015, 0.018, 0.024", "0.78, 0.84, 0.90", 0.04, 20.0, false);
  applyGalleryMetalShader(mMachDarkIron,     "pt-mach-darkiron-v6",  "0.009, 0.011, 0.016", "0.70, 0.76, 0.82", 0.12, 18.0, false);
  applyGalleryMetalShader(mMachBrass,        "pt-mach-brass-v6",     "0.220, 0.135, 0.032", "0.96, 0.80, 0.42", 0.12, 22.0, false);
  applyGalleryMetalShader(mRedWashIron,      "pt-mach-rediron-v6",   "0.135, 0.004, 0.005", "1.00, 0.48, 0.42", 1.15, 16.0, false);
  applyGalleryMetalShader(mGalleryStainless, "pt-mach-stainless-v7", "0.145, 0.168, 0.195", "0.95, 0.97, 1.00", 0.08, 28.0, true);
  applyGalleryMetalShader(mQueueStainless,   "pt-queue-stainless-v7","0.145, 0.168, 0.195", "0.95, 0.97, 1.00", 0.04, 28.0, true);

  // Deep warm aged copper commutator & varnished dark bronze-copper wound-coil texture (ZERO pale yellow! 15.jpg!)
  const commutatorTex = hk.canvas(256, 128, (c, w, h) => {
    c.fillStyle = "#3a1208";
    c.fillRect(0, 0, w, h);
    for (let x = 0; x < w; x += 6) {
      c.fillStyle = (x % 12 === 0) ? "#9c4018" : "#6c260e";
      c.fillRect(x, 0, 4, h);
      c.fillStyle = "#140806";
      c.fillRect(x + 4, 0, 2, h);
    }
    const g = c.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0.0, "rgba(210,115,65,0.42)");
    g.addColorStop(0.5, "rgba(150,36,20,0.16)");
    g.addColorStop(1.0, "rgba(12,4,4,0.62)");
    c.fillStyle = g;
    c.fillRect(0, 0, w, h);
  });
  commutatorTex.wrapS = commutatorTex.wrapT = T.RepeatWrapping;
  const mMachCopper = new T.MeshStandardMaterial({
    map: commutatorTex, color: "#8c3818", roughness: 0.22, metalness: 0.88,
  });
  hk.shader(mMachCopper, "pt-mach-copper-v3", `
    vec3 sn = normalize((hkLocal * vec4(inverseTransformDirection(normal, viewMatrix), 0.)).xyz);
    vec3 ray = normalize((hkLocal * vec4(isOrthographic ? -vec3(viewMatrix[0][2], viewMatrix[1][2], viewMatrix[2][2]) : normalize(hkWorld - cameraPosition), 0.)).xyz);
    vec3 r = reflect(ray, sn);
    float fres = pow(1. - clamp(abs(dot(sn, ray)), 0., 1.), 2.6);
    float specTop = pow(max(0., dot(r, normalize(vec3(0.76, 0.56, -0.30)))), 32.0);
    float specRed = pow(max(0., dot(r, normalize(vec3(0.86, 0.24, -0.44)))), 22.0);
    vec3 copperBase = diffuseColor.rgb * (0.28 + 0.72 * max(0., dot(sn, normalize(vec3(0.72, 0.62, -0.28)))));
    outgoingLight = copperBase * (0.85 + 0.45 * fres) + vec3(0.95, 0.52, 0.26) * specTop * 0.65 + vec3(0.85, 0.12, 0.08) * specRed * 0.48;
  `, {}, "uniform mat4 hkLocal;");

  // Authentic vintage white/ivory pressure & ammeter gauge dial bathed in soft rose-red spotlight (NOT a flat orange circle! 15.jpg!)
  const makeDialTex = (needleAng) => hk.canvas(256, 256, (c, w, h) => {
    const cx = w * 0.5, cy = h * 0.5, r = w * 0.45;
    c.fillStyle = "#22262a";
    c.fillRect(0, 0, w, h);
    const bg = c.createRadialGradient(cx - 18, cy - 18, 12, cx, cy, r);
    bg.addColorStop(0.0, "#fff2ee");
    bg.addColorStop(0.65, "#f0c8c2");
    bg.addColorStop(1.0, "#c87872");
    c.fillStyle = bg;
    c.beginPath(); c.arc(cx, cy, r, 0, PI * 2); c.fill();
    c.strokeStyle = "#2a2020";
    c.lineWidth = 5;
    c.beginPath(); c.arc(cx, cy, r * 0.86, PI * 0.78, PI * 2.22); c.stroke();
    for (let i = 0; i <= 20; i++) {
      const a = PI * 0.78 + (i / 20) * PI * 1.44;
      const major = i % 5 === 0;
      c.lineWidth = major ? 5 : 2.5;
      c.beginPath();
      c.moveTo(cx + Math.cos(a) * r * (major ? 0.64 : 0.74), cy + Math.sin(a) * r * (major ? 0.64 : 0.74));
      c.lineTo(cx + Math.cos(a) * r * 0.86, cy + Math.sin(a) * r * 0.86);
      c.stroke();
    }
    // Classic tapered black indicator needle & brass center cap
    c.strokeStyle = "#141416";
    c.lineWidth = 7;
    c.beginPath();
    c.moveTo(cx - Math.cos(needleAng) * 20, cy - Math.sin(needleAng) * 20);
    c.lineTo(cx + Math.cos(needleAng) * r * 0.76, cy + Math.sin(needleAng) * r * 0.76);
    c.stroke();
    c.fillStyle = "#3a3026";
    c.beginPath(); c.arc(cx, cy, 12, 0, PI * 2); c.fill();
  });
  const mDialTop = new T.MeshStandardMaterial({map: makeDialTex(-0.75), emissive: "#a0221e", emissiveIntensity: 0.36, roughness: 0.24});
  const mDialMid = new T.MeshStandardMaterial({map: makeDialTex(-2.15), emissive: "#a0221e", emissiveIntensity: 0.36, roughness: 0.24});

  // Etched antique bronze Metropolitan-Vickers maker's nameplate on left concrete pillar (pure graphic linework, zero fillText! 15.jpg!)
  const plaqueTex = hk.canvas(256, 256, (c, w, h) => {
    const g = c.createLinearGradient(0, 0, w, h);
    g.addColorStop(0.0, "#b88a56"); g.addColorStop(0.5, "#9c7040"); g.addColorStop(1.0, "#704d2c");
    c.fillStyle = g; c.fillRect(0, 0, w, h);
    c.strokeStyle = "#e8c48c"; c.lineWidth = 10; c.strokeRect(10, 10, w - 20, h - 20);
    c.fillStyle = "#f2d8a8";
    for (let y = 42; y <= 212; y += 22) {
      const len = (y % 44 === 0) ? 148 : 178;
      c.fillRect((w - len) * 0.5, y, len, 6);
    }
    for (const [rx, ry] of [[24, 24], [w - 24, 24], [24, h - 24], [w - 24, h - 24]]) {
      c.beginPath(); c.arc(rx, ry, 5, 0, PI * 2); c.fill();
    }
  });
  const mPlaque = new T.MeshStandardMaterial({map: plaqueTex, roughness: 0.38, metalness: 0.64});

  // Rich, unmistakable, softly radial DEEP-CRIMSON under-machinery uplight pool concentrated directly beneath the switchgear, great gear, bearing pedestal & red motor base (fades smoothly to clean dark grey before tactile strip & completely clear of right walkway! 15.jpg!)
  const redPoolTex = hk.canvas(512, 256, (c, w, h) => {
    c.clearRect(0, 0, w, h);
    const drawPool = (cx, cy, rx, ry, a0) => {
      c.save();
      c.translate(cx, cy);
      c.scale(1, ry / rx);
      const g = c.createRadialGradient(0, 0, 8, 0, 0, rx);
      g.addColorStop(0.00, `rgba(225, 22, 34, ${a0})`);
      g.addColorStop(0.36, `rgba(196, 18, 28, ${a0 * 0.68})`);
      g.addColorStop(0.70, `rgba(148, 14, 22, ${a0 * 0.24})`);
      g.addColorStop(1.00, "rgba(100, 10, 16, 0.0)");
      c.fillStyle = g;
      c.beginPath(); c.arc(0, 0, rx, 0, PI * 2); c.fill();
      c.restore();
    };
    drawPool(w * 0.24, h * 0.48, 138, 92, 0.78);
    drawPool(w * 0.58, h * 0.50, 178, 106, 0.84);
  });
  const redPoolMat = new T.MeshBasicMaterial({map: redPoolTex, transparent: true, depthWrite: false});
  // Primary floor crimson spotlight pool visibly washing the floor right around & immediately in front of the switchgear, great gear & motor plinth (stops cleanly before tactile strip at z=1.76 and x=+1.05!)
  const redPoolMesh = new T.Mesh(new T.PlaneGeometry(4.2, 1.65), redPoolMat);
  redPoolMesh.rotation.x = -PI * 0.5;
  redPoolMesh.position.set(-1.15, 0.019, 0.98);
  exhibitG.add(redPoolMesh);
  // Concentrated crimson uplight wash directly atop the central motor & bull-gear cast-iron plinth bedplate (y=0.193 -> 3 mm above bedplate top 0.19!)
  const redPlinthMesh = new T.Mesh(new T.PlaneGeometry(2.55, 1.32), redPoolMat);
  redPlinthMesh.rotation.x = -PI * 0.5;
  redPlinthMesh.position.set(-0.25, 0.193, -0.02);
  exhibitG.add(redPlinthMesh);

  // Raised chamfered concrete & cast-iron machinery exhibition plinths (15.jpg bottom!)
  addBox(exhibitG, mDarkStone,    -2.55, 0.06,  0.58, 1.02, 0.12, 0.92); // Switchgear pedestal slab
  addBox(exhibitG, mConcrete,     -0.25, 0.07, -0.02, 2.85, 0.14, 1.55); // Hero motor concrete plinth
  addBox(exhibitG, mMachDarkIron, -0.25, 0.16, -0.02, 2.60, 0.06, 1.35);
  addBox(exhibitG, mConcrete,      2.45, 0.07, -0.10, 2.95, 0.14, 1.45); // Right resistor & brake drums plinth

  // 1. Far-left & far-right framing dark-charcoal cylindrical gallery columns + etched bronze Metropolitan-Vickers plaque (15.jpg!)
  addCyl(exhibitG, mCharcoal, -3.55, 1.56, 1.45, 0.44, 3.12);
  const plaqueMesh = new T.Mesh(new T.BoxGeometry(0.04, 0.62, 0.54), [mPlaque, mPlaque, mMachBrass, mMachBrass, mPlaque, mPlaque]);
  plaqueMesh.position.set(-3.12, 1.24, 1.62);
  plaqueMesh.rotation.y = 0.35;
  exhibitG.add(plaqueMesh);
  addCyl(exhibitG, mCharcoal,  4.45, 1.56, 0.85, 0.42, 3.12);

  // 2. Tall Upright 1926 Heritage-Green Two-Tier Signal & Switchgear Pillar with Vintage Red-Lit Dial Gauges (15.jpg left foreground!)
  {
    const swG = new T.Group();
    swG.position.set(-2.52, 0.12, 0.62);
    swG.rotation.y = 0.24;
    exhibitG.add(swG);
    addBox(swG, mMachGreen,    0.00, 0.07,  0.00, 0.78, 0.14, 0.72); // Cast-iron flanged base foot
    addBox(swG, mMachIron,     0.00, 0.16,  0.00, 0.66, 0.06, 0.60); // Bolted collar
    addBox(swG, mMachGreen,    0.00, 1.06, -0.04, 0.50, 1.88, 0.42); // Tall vertical cast-iron pedestal trunk
    // Lower cast-iron bolted breaker/signal box (y = 0.44..0.98) + 4 cable glands + twin red signal pilot lamps + brass switch
    addBox(swG, mMachGreen,    0.00, 0.71,  0.16, 0.56, 0.54, 0.34);
    addBox(swG, mMachIron,     0.00, 0.71,  0.34, 0.50, 0.48, 0.03); // Bolted front plate rim
    addBox(swG, mMachGreen,    0.00, 0.71,  0.36, 0.44, 0.42, 0.03);
    addCyl(swG, mCrimsonLight, 0.11, 0.80,  0.39, 0.038, 0.05, PI * 0.5, 0, true); // Lower tier red indicator jewel!
    addCyl(swG, mCrimsonLight,-0.11, 0.80,  0.39, 0.034, 0.05, PI * 0.5, 0, true); // Second lower indicator jewel!
    addBox(swG, mMachBrass,    0.00, 0.62,  0.39, 0.18, 0.04, 0.06); // Brass rotary handle
    // Upper cast-iron bolted breaker/signal box (y = 1.40..2.02) + 4 cable glands + two-tier red indicator lamps + side throw lever!
    addBox(swG, mMachGreen,    0.00, 1.71,  0.16, 0.58, 0.62, 0.36);
    addBox(swG, mMachIron,     0.00, 1.71,  0.35, 0.52, 0.56, 0.03);
    addBox(swG, mRedWashIron,  0.00, 1.71,  0.37, 0.46, 0.50, 0.03); // Red-lit upper cast-iron signal panel
    addCyl(swG, mCrimsonLight, 0.11, 1.80,  0.40, 0.046, 0.06, PI * 0.5, 0, true); // Upper tier red signal lamp 1
    addCyl(swG, mCrimsonLight,-0.11, 1.80,  0.40, 0.046, 0.06, PI * 0.5, 0, true); // Upper tier red signal lamp 2
    addBox(swG, mMachBrass,    0.34, 1.62,  0.16, 0.06, 0.42, 0.06); // Heavy side throw lever
    for (const gx of [-0.18, -0.06, 0.06, 0.18]) {
      addCyl(swG, mMachIron, gx, 1.33, 0.25, 0.025, 0.14, 0, 0, true);
      addCyl(swG, mMachIron, gx, 0.38, 0.25, 0.025, 0.14, 0, 0, true);
    }
    // Middle circular brass-rimmed vintage voltmeter dial bathed in soft rose-red spotlight (y=1.14, 15.jpg!)
    addCyl(swG, mMachIron,  0.00, 1.14, 0.27, 0.155, 0.10, PI * 0.5, 0);
    addCyl(swG, mMachBrass, 0.00, 1.14, 0.32, 0.145, 0.03, PI * 0.5, 0);
    const dMid = new T.Mesh(new T.CircleGeometry(0.128, 24), mDialMid);
    dMid.position.set(0.00, 1.14, 0.338);
    swG.add(dMid);
    // Top circular pedestal-mounted vintage ammeter dial perched on stem at y=2.20 (15.jpg!)
    addCyl(swG, mMachIron,  0.00, 2.05, 0.14, 0.042, 0.12, 0, 0, true);
    addCyl(swG, mMachIron,  0.00, 2.20, 0.14, 0.155, 0.10, PI * 0.5, 0);
    addCyl(swG, mMachBrass, 0.00, 2.20, 0.19, 0.145, 0.03, PI * 0.5, 0);
    const dTop = new T.Mesh(new T.CircleGeometry(0.128, 24), mDialTop);
    dTop.position.set(0.00, 2.20, 0.208);
    swG.add(dTop);
  }

  // 3. Exposed Horizontal Drive Shaft + Prominent Meshing Helical Pinion Gear + Bolted Coupling + Pillow-Block Bearings
  //    + Massive 64-Tooth Spoked Cast-Iron Bull Gear with Hub Flange Bolts (clearly visible left of bull gear in 15.jpg!)
  {
    const gearG = new T.Group();
    gearG.position.set(-0.78, 1.32, -0.68);
    exhibitG.add(gearG);
    const gearRim = new T.Mesh(new T.TorusGeometry(1.16, 0.12, 12, 48), mMachIron);
    gearG.add(gearRim);
    const gearWeb = new T.Mesh(new T.TorusGeometry(1.02, 0.045, 8, 40), mMachDarkIron);
    gearG.add(gearWeb);
    addCyl(gearG, mMachIron,    0, 0, 0, 0.30, 0.46, PI * 0.5, 0);
    addCyl(gearG, mRedWashIron, 0, 0, 0.18, 0.20, 0.14, PI * 0.5, 0);
    // 6 heavy ribbed cast-iron spokes + flange bolts around hub
    for (let sp = 0; sp < 6; sp++) {
      const sa = (sp * PI) / 6;
      addBox(gearG, mMachIron,     0, 0, 0,    2.14, 0.13, 0.11, 0, 0, sa);
      addBox(gearG, mMachDarkIron, 0, 0, 0.06, 2.02, 0.055, 0.04, 0, 0, sa);
      addCyl(gearG, mGalleryStainless, Math.cos(sa * 2) * 0.24, Math.sin(sa * 2) * 0.24, 0.24, 0.022, 0.05, PI * 0.5, 0, true);
    }
    // 64 crisp precision-machined gear teeth around the massive bull wheel (15.jpg!)
    for (let tg = 0; tg < 64; tg++) {
      const a = (tg / 64) * PI * 2;
      addBox(gearG, mGalleryStainless, Math.cos(a) * 1.285, Math.sin(a) * 1.285, 0, 0.048, 0.032, 0.25, 0, 0, a);
    }

    // PROMINENT EXPOSED HORIZONTAL DRIVE SHAFT & SMALLER MESHING PINION GEAR TO THE LEFT OF BULL GEAR (100% unobstructed in 15.jpg open bay!)
    const pinY = 0.98, pinZ = 0.24;
    // Continuous forged steel horizontal drive shaft linking left pillow-block bearing, meshing pinion drum, bolted coupling & motor shaft!
    addCyl(exhibitG, mGalleryStainless, -1.52, pinY, pinZ, 0.115, 1.56, 0, PI * 0.5);
    // Prominent 28-tooth machined cast-iron & steel helical pinion gear drum (x = -1.78 .. -1.32, prominently visible left of bull gear in 15.jpg!)
    addCyl(exhibitG, mMachIron,     -1.66, pinY, pinZ, 0.32, 0.46, 0, PI * 0.5);
    addCyl(exhibitG, mMachDarkIron, -1.66, pinY, pinZ, 0.22, 0.50, 0, PI * 0.5);
    for (let pt = 0; pt < 28; pt++) {
      const a = (pt / 28) * PI * 2;
      addBox(exhibitG, mGalleryStainless, -1.66, pinY + Math.sin(a) * 0.332, pinZ + Math.cos(a) * 0.332, 0.44, 0.026, 0.026, 0, a, 0.22);
    }
    // Heavy bolted twin-flange shaft coupling with 8 visible steel flange bolts (x = -1.20)
    addCyl(exhibitG, mRedWashIron, -1.20, pinY, pinZ, 0.25, 0.16, 0, PI * 0.5);
    for (let fb = 0; fb < 8; fb++) {
      const a = (fb / 8) * PI * 2;
      addCyl(exhibitG, mGalleryStainless, -1.20, pinY + Math.sin(a) * 0.20, pinZ + Math.cos(a) * 0.20, 0.018, 0.21, 0, PI * 0.5, true);
    }
    // Left outboard split cast-iron pillow-block bearing pedestal & plinth (x = -2.06) + inboard pedestal (x = -0.96) with brass oil cups!
    for (const bx of [-2.06, -0.96]) {
      addBox(exhibitG, mMachDarkIron, bx, 0.24, pinZ, 0.42, 0.20, 0.64); // Bolted bedplate foot
      addBox(exhibitG, mMachGreen,    bx, 0.58, pinZ, 0.28, 0.58, 0.48); // Tapered cast-iron pillow-block pedestal
      addBox(exhibitG, mMachIron,     bx, 0.90, pinZ, 0.34, 0.10, 0.54); // Split bearing horizontal bolted flange
      addCyl(exhibitG, mRedWashIron,  bx, pinY, pinZ, 0.18, 0.28, 0, PI * 0.5); // Bearing cap
      addCyl(exhibitG, mMachBrass,    bx, pinY + 0.22, pinZ, 0.036, 0.10, 0, 0, true); // Brass lubricator oil cup
      addCyl(exhibitG, mGalleryStainless, bx, 0.94, pinZ - 0.20, 0.018, 0.14, 0, 0, true); // Flange bolt 1
      addCyl(exhibitG, mGalleryStainless, bx, 0.94, pinZ + 0.20, 0.018, 0.14, 0, 0, true); // Flange bolt 2
    }
  }

  // 4. HERO CENTERPIECE: Open-Frame Circular 1926 DC Electric Traction Motor with EXPOSED COPPER WINDING COILS,
  //    SEGMENTED COPPER COMMUTATOR, BRUSH SPIDER, CRIMSON SPOTLIGHT WASH & TAPERED GREEN A-FRAME BEARING PEDESTAL (15.jpg!)
  {
    const motG = new T.Group();
    motG.position.set(-0.22, 1.08, 0.10);
    exhibitG.add(motG);
    // Bolted outer circular cast-iron stator yoke rings bathed in glossy crimson theatrical wash (15.jpg!)
    const statorFront = new T.Mesh(new T.TorusGeometry(0.70, 0.11, 14, 36), mRedWashIron);
    statorFront.rotation.y = PI * 0.36;
    motG.add(statorFront);
    const statorMid = new T.Mesh(new T.TorusGeometry(0.71, 0.115, 12, 36), mMachIron);
    statorMid.position.set(-0.20, 0, -0.08);
    statorMid.rotation.y = PI * 0.36;
    motG.add(statorMid);
    const statorBack = new T.Mesh(new T.TorusGeometry(0.70, 0.105, 12, 36), mMachGreen);
    statorBack.position.set(-0.38, 0, -0.15);
    statorBack.rotation.y = PI * 0.36;
    motG.add(statorBack);
    // Central slotted laminated armature core + gleaming segmented copper commutator barrel + heavy shaft!
    addCyl(motG, mMachIron,    -0.14, 0.00, -0.05, 0.44, 0.44, 0, PI * 0.5); // Slotted laminated rotor core
    addCyl(motG, mMachCopper,   0.08, 0.00,  0.04, 0.39, 0.34, 0, PI * 0.5); // Segmented gleaming copper commutator drum!
    addCyl(motG, mRedWashIron,  0.22, 0.00,  0.09, 0.26, 0.12, 0, PI * 0.5); // Commutator clamping ring
    addCyl(motG, mSteelRail,    0.42, 0.00,  0.16, 0.14, 0.96, 0, PI * 0.5); // Heavy forged steel rotor shaft
    // 12 EXPOSED RADIAL COPPER FIELD COILS & BOLTED BRUSH-HOLDER ARMS around open circular frame (signature silhouette in 15.jpg!)
    const brushRing = new T.Mesh(new T.TorusGeometry(0.49, 0.030, 8, 28), mMachBrass);
    brushRing.position.set(0.16, 0, 0.07);
    brushRing.rotation.y = PI * 0.36;
    motG.add(brushRing);
    for (let k = 0; k < 12; k++) {
      const a = (k / 12) * PI * 2;
      const ry = Math.sin(a) * 0.55, rz = Math.cos(a) * 0.55;
      addBox(motG, mMachCopper,   -0.10, ry,        rz * 0.84, 0.44, 0.12, 0.13, 0.36, a, 0);
      addBox(motG, mRedWashIron,  -0.02, ry * 1.08, rz * 0.90, 0.50, 0.055, 0.065, 0.36, a, 0);
      addBox(motG, mMachBrass,     0.14, ry * 0.82, rz * 0.70, 0.12, 0.040, 0.045, 0.36, a, 0); // Brush holder fingers
      addBox(motG, mSteelRail,     0.02, Math.sin(a) * 0.78, Math.cos(a) * 0.65, 0.065, 0.06, 0.06, 0.36, a, 0); // Stator bolt bosses
    }
    // Lower heavy bolted cast-iron bedplate feet + AUTHENTIC 1926 RIBBED CAST-IRON PILLOW-BLOCK BEARING PEDESTAL (#25! 15.jpg!)
    // Sculpted with deep recessed cast-iron web pockets, proud A-frame perimeter & diagonal gusset ribs, split bolted bearing cap, stepped circular shaft end-flange & 10 protruding hex bolts!
    addBox(motG, mMachDarkIron, -0.22, -0.76, -0.08, 1.08, 0.28, 1.02);
    const pedG = new T.Group();
    pedG.position.set(0.86, 0.00, 0.26);
    motG.add(pedG);
    // 1. Stepped bolted cast-iron soleplate & anchor lugs with 4 square washers + hex hold-down bolts
    addBox(pedG, mMachDarkIron,  0.00, -0.82,  0.00, 0.78, 0.10, 0.90);
    addBox(pedG, mMachGreen,     0.00, -0.73,  0.00, 0.66, 0.09, 0.78);
    for (const [lx, lz] of [[-0.32, -0.36], [0.32, -0.36], [-0.32, 0.36], [0.32, 0.36]]) {
      addBox(pedG, mMachIron,         lx, -0.75, lz, 0.13, 0.06, 0.13); // Raised cast-iron bolt lug boss
      addCyl(pedG, mGalleryStainless, lx, -0.68, lz, 0.026, 0.11, 0, 0, true); // Anchor hex bolt head
    }
    // 2. Deeply recessed cast-iron web core framed by PROUD outer A-frame ribs, horizontal cornice flanges, central vertical I-rib & diagonal cross-braces!
    addBox(pedG, mMachDarkIron,  0.00, -0.44,  0.00, 0.30, 0.56, 0.44); // Dark recessed shadowed inner web cavity
    for (const sx of [-0.19, 0.19]) {
      addBox(pedG, mMachGreen,   sx,   -0.44, -0.24, 0.085, 0.58, 0.095, 0,  0.14, sx > 0 ? -0.16 : 0.16); // Rear tapered A-frame corner rib
      addBox(pedG, mMachGreen,   sx,   -0.44,  0.24, 0.085, 0.58, 0.095, 0, -0.14, sx > 0 ? -0.16 : 0.16); // Front tapered A-frame corner rib
      addBox(pedG, mMachGreen,   sx,   -0.44,  0.00, 0.075, 0.54, 0.080, 0,  0.00, sx > 0 ? -0.14 : 0.14); // Side central stiffening rib
      addBox(pedG, mMachGreen,   sx,   -0.44,  0.00, 0.055, 0.58, 0.055, 0,  0.48, 0); // Diagonal X-gusset brace 1 inside recess!
      addBox(pedG, mMachGreen,   sx,   -0.44,  0.00, 0.055, 0.58, 0.055, 0, -0.48, 0); // Diagonal X-gusset brace 2 inside recess!
    }
    addBox(pedG, mMachGreen,     0.00, -0.44,  0.26, 0.085, 0.56, 0.12,  0, -0.16, 0); // Proud front central buttress web fin
    addBox(pedG, mMachGreen,     0.00, -0.44, -0.26, 0.085, 0.56, 0.12,  0,  0.16, 0); // Proud rear central buttress web fin
    addBox(pedG, mMachGreen,     0.00, -0.20,  0.00, 0.48,  0.08, 0.62); // Upper sculpted pedestal cornice flange
    // 3. Authentic SPLIT BOLTED PILLOW-BLOCK BEARING HOUSING: lower saddle + crisp horizontal split parting seam + arched ribbed upper cap + 4 tall hex cap bolts!
    addBox(pedG, mMachGreen,     0.00, -0.10,  0.00, 0.46, 0.13, 0.68); // Lower bearing saddle block
    addBox(pedG, mMachDarkIron,  0.00, -0.02,  0.00, 0.48, 0.024, 0.70); // Crisp horizontal split-bearing parting seam!
    addBox(pedG, mMachGreen,     0.00,  0.03,  0.00, 0.46, 0.08, 0.68); // Bolted upper cap split flange
    addCyl(pedG, mMachGreen,     0.00,  0.03,  0.00, 0.215, 0.44, 0, PI * 0.5); // Arched cast-iron pillow-block bearing cap
    addCyl(pedG, mRedWashIron,  -0.12,  0.03,  0.00, 0.222, 0.16, 0, PI * 0.5); // Crimson spotlight catch on inner bearing collar
    addBox(pedG, mMachIron,      0.00,  0.15,  0.00, 0.075, 0.20, 0.46); // Proud transverse cast-iron cap stiffening rib
    for (const [bx, bz] of [[-0.15, -0.27], [0.15, -0.27], [-0.15, 0.27], [0.15, 0.27]]) {
      addCyl(pedG, mMachDarkIron,     bx, 0.09, bz, 0.036, 0.08, 0, 0, true); // Cast-iron bolt boss collar
      addCyl(pedG, mGalleryStainless, bx, 0.16, bz, 0.022, 0.14, 0, 0, true); // Tall gleaming bearing-cap stud
      addCyl(pedG, mGalleryStainless, bx, 0.18, bz, 0.034, 0.045, 0, 0, true); // Crisp hex lock-nut head!
    }
    // 4. Stepped concentric circular bolted end-flange & grease-seal cover plate with 6 visible hex perimeter bolts + tiered antique brass oil-cup lubricator!
    addCyl(pedG, mMachIron,         0.23, 0.00, 0.00, 0.185, 0.06, 0, PI * 0.5); // Outer stepped shaft flange collar
    addCyl(pedG, mMachDarkIron,     0.27, 0.00, 0.00, 0.135, 0.05, 0, PI * 0.5); // Inner stepped bearing retainer cap
    addCyl(pedG, mGalleryStainless, 0.30, 0.00, 0.00, 0.075, 0.05, 0, PI * 0.5); // Machined steel axle end boss
    for (let k = 0; k < 6; k++) {
      const a = (k / 6) * PI * 2;
      addCyl(pedG, mGalleryStainless, 0.275, Math.sin(a) * 0.152, Math.cos(a) * 0.152, 0.017, 0.06, 0, PI * 0.5, true); // 6 circular flange hex bolts!
    }
    addCyl(pedG, mMachBrass,        0.00, 0.26, 0.00, 0.022, 0.08, 0, 0, true); // Oil cup stem
    addCyl(pedG, mMachBrass,        0.00, 0.32, 0.00, 0.048, 0.075, 0, 0, true); // Tiered brass gravity-feed oil cup
    addCyl(pedG, mMachBrass,        0.00, 0.365, 0.00, 0.032, 0.025, 0, 0, true); // Brass cup finial cap
  }

  // 5. Compact Dark-Iron Ventilated Resistor Cabinet with Corner Ribs & Bolted Frame + Far-Right Twin Brake Drums & Two-Tier Red Signal Box (15.jpg right!)
  {
    addBox(exhibitG, mMachDarkIron,     1.62, 0.66, 0.14, 0.78, 0.96, 0.72);
    addBox(exhibitG, mMachIron,         1.62, 1.16, 0.14, 0.84, 0.08, 0.78); // Machined bolted cast-iron top collar
    addBox(exhibitG, mRedWashIron,      1.62, 1.21, 0.14, 0.76, 0.04, 0.70); // Red spotlight across top cover
    for (const cx of [1.24, 2.00]) addBox(exhibitG, mMachIron, cx, 0.66, 0.49, 0.055, 0.94, 0.055); // Corner angle-iron pilasters
    addBox(exhibitG, mMachIron,         1.62, 0.66, 0.51, 0.66, 0.78, 0.03); // Framed front mesh opening
    for (let lv = 0; lv < 7; lv++) {
      addBox(exhibitG, mMachDarkIron, 1.62, 0.34 + lv * 0.11, 0.53, 0.60, 0.022, 0.03);
    }
    addBox(exhibitG, mRedWashIron, 1.48, 1.26, 0.36, 0.24, 0.10, 0.14); // Red-lit terminal hood box

    // Far-right twin horizontal steel haulage/brake drums, bolted A-frames, TWO-TIER RED SIGNAL BOX & rear rail (15.jpg right!)
    addCyl(exhibitG, mMachIron,     2.85, 1.18, -0.26, 0.16, 1.72, 0, PI * 0.5); // Upper rear steel brake drum
    addCyl(exhibitG, mRedWashIron,  2.85, 1.06,  0.04, 0.15, 1.66, 0, PI * 0.5); // Crimson-lit front steel brake drum!
    addCyl(exhibitG, mMachIron,     2.85, 0.86,  0.10, 0.08, 1.66, 0, PI * 0.5); // Lower tension tie-rod
    addBox(exhibitG, mMachGreen,    2.16, 0.68, -0.08, 0.22, 1.08, 0.96);        // Left bolted brake A-frame
    addBox(exhibitG, mMachGreen,    3.54, 0.68, -0.08, 0.22, 1.08, 0.96);        // Right bolted brake A-frame
    addBox(exhibitG, mRedBooth,     2.72, 1.54, -0.14, 0.60, 0.44, 0.36);        // Iconic RED two-tier signal/brake control box!
    addBox(exhibitG, mCrimsonLight, 2.72, 1.65,  0.05, 0.42, 0.10, 0.04);        // Top tier glowing red signal bank
    addBox(exhibitG, mCrimsonLight, 2.72, 1.44,  0.05, 0.42, 0.10, 0.04);        // Bottom tier glowing red signal bank
    addCyl(exhibitG, mGalleryStainless, 3.12, 0.92, -0.82, 0.018, 1.98, 0, PI * 0.5, true); // Elevated rear stainless walkway rails
    addCyl(exhibitG, mGalleryStainless, 3.12, 1.34, -0.82, 0.018, 1.98, 0, PI * 0.5, true);
    for (const rx of [2.22, 3.12, 4.00]) addCyl(exhibitG, mGalleryStainless, rx, 0.78, -0.82, 0.020, 1.18, 0, 0, true);
  }

  // 6. Gleaming TRUE-CYLINDER Polished Brushed-Stainless Twin-Rail Balustrade with Spherical Ball-Joints, Queue Stanchions & Continuous White Tactile Strip (15.jpg!)
  addCyl(exhibitG, mGalleryStainless, 0.25, 1.02, 1.42, 0.020, 7.6, 0, PI * 0.5); // True cylindrical gleaming top stainless tube!
  addCyl(exhibitG, mGalleryStainless, 0.25, 0.54, 1.42, 0.017, 7.6, 0, PI * 0.5); // True cylindrical gleaming mid stainless tube!
  const ballGeo = new T.SphereGeometry(0.036, 12, 10);
  for (let gx = -3.35; gx <= 3.95; gx += 1.20) {
    addCyl(exhibitG, mGalleryStainless, gx, 0.52,  1.42, 0.020, 1.04, 0, 0);
    addCyl(exhibitG, mGalleryStainless, gx, 0.015, 1.42, 0.068, 0.024, 0, 0); // Gleaming stepped stainless base flange
    addCyl(exhibitG, mGalleryStainless, gx, 0.038, 1.42, 0.036, 0.024, 0, 0); // Machined collar bezel
    const bTop = new T.Mesh(ballGeo, mGalleryStainless); bTop.position.set(gx, 1.02, 1.42); exhibitG.add(bTop);
    const bMid = new T.Mesh(ballGeo, mGalleryStainless); bMid.position.set(gx, 0.54, 1.42); exhibitG.add(bMid);
  }
  // Sleek slim foreground gleaming brushed-steel queue stanchions + stepped stainless dome bases + dark braided guide rope (15.jpg bottom!)
  for (const sx of [-1.25, 0.75, 2.75]) {
    addCyl(exhibitG, mGalleryStainless, sx, 0.46,  2.02, 0.020, 0.92, 0, 0);
    addCyl(exhibitG, mGalleryStainless, sx, 0.014, 2.02, 0.125, 0.024, 0, 0); // Stepped brushed-stainless floor disc
    addCyl(exhibitG, mGalleryStainless, sx, 0.034, 2.02, 0.075, 0.022, 0, 0); // Chamfered gleaming upper flange ring
    addCyl(exhibitG, mGalleryStainless, sx, 0.056, 2.02, 0.034, 0.026, 0, 0); // Post collar ferrule
  }
  addCyl(exhibitG, mCharcoal, -0.25, 0.74, 2.02, 0.014, 2.00, 0, PI * 0.5, true);
  addCyl(exhibitG, mCharcoal,  1.75, 0.74, 2.02, 0.014, 2.00, 0, PI * 0.5, true);
  // Continuous flush fine white ribbed tactile paving guidance strip along gallery foreground floor (replaces chunky grey squares! 15.jpg!)
  const galTactileTex = hk.canvas(512, 64, (c, w, h) => {
    c.fillStyle = "#c8ccd0";
    c.fillRect(0, 0, w, h);
    // Fine continuous parallel raised pale-white directional tactile ribs (4 ribs across 30 cm strip, fine 30 cm tile seams!)
    c.fillStyle = "#eef0f2";
    for (const ry of [10, 22, 34, 46]) c.fillRect(0, ry, w, 6);
    c.fillStyle = "rgba(86, 92, 98, 0.45)";
    for (const ry of [16, 28, 40, 52]) c.fillRect(0, ry, w, 2);
    c.strokeStyle = "rgba(74, 80, 86, 0.52)";
    c.lineWidth = 2;
    for (let x = 0; x <= w; x += 64) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, h); c.stroke(); }
  });
  galTactileTex.wrapS = galTactileTex.wrapT = T.RepeatWrapping;
  galTactileTex.repeat.set(3, 1);
  const mGalTactile = new T.MeshStandardMaterial({
    map: galTactileTex, emissiveMap: galTactileTex, emissive: new T.Color("#888c90"), emissiveIntensity: 0.34, roughness: 0.62,
  });
  const galTactileMesh = new T.Mesh(new T.PlaneGeometry(7.6, 0.30), mGalTactile);
  galTactileMesh.rotation.x = -PI * 0.5;
  galTactileMesh.position.set(0.45, 0.022, 1.76);
  exhibitG.add(galTactileMesh);
  // Detailed angled interpretive museum lectern with crisp stainless frame & visual diagram panel (ZERO fillText!)
  const lecternTex = hk.canvas(512, 256, (c, w, h) => {
    c.fillStyle = "#c8ccd0"; c.fillRect(0, 0, w, h);
    c.fillStyle = "#2b3238"; c.fillRect(16, 16, w - 32, h - 32);
    c.fillStyle = "#dde2e6"; c.fillRect(24, 24, w - 48, h - 48);
    c.fillStyle = "#3a454e";
    c.fillRect(40, 44, 160, 14);
    for (let i = 0; i < 6; i++) c.fillRect(40, 74 + i * 20, 150 - (i % 3) * 22, 7);
    c.fillStyle = "#4c5964"; c.fillRect(225, 44, 118, 92); c.fillRect(356, 44, 116, 92);
    c.strokeStyle = "#e6eaec"; c.lineWidth = 3;
    c.beginPath(); c.arc(284, 90, 28, 0, PI * 2); c.stroke();
    c.strokeRect(374, 62, 80, 56);
    c.fillStyle = "#5a6670";
    for (let i = 0; i < 3; i++) c.fillRect(225, 152 + i * 18, 225 - i * 28, 7);
  });
  const lecternMat = new T.MeshStandardMaterial({map: lecternTex, roughness: 0.42});
  const lecternMesh = new T.Mesh(
    new T.BoxGeometry(0.96, 0.44, 0.05),
    [mCharcoal, mCharcoal, mCharcoal, mCharcoal, lecternMat, mCharcoal]
  );
  lecternMesh.position.set(-0.32, 0.90, 1.02);
  lecternMesh.rotation.set(-0.66, 0.14, 0);
  exhibitG.add(lecternMesh);
  addBox(exhibitG, mMachIron, -0.62, 0.46, 0.92, 0.055, 0.84, 0.055);
  addBox(exhibitG, mMachIron, -0.02, 0.46, 0.98, 0.055, 0.84, 0.055);

  // 7. SOFT ARCHIVAL MUSEUM PHOTOGRAPH COLLAGE & VERBATIM BILINGUAL TIMELINE PROJECTION MURAL (15.jpg: 'ELECTRIC ERA', '62 SEATS IN 1948', 'FROM WOODEN TRAMCARS TO STEEL'!)
  const muralTex = hk.canvas(1024, 512, (c, w, h) => {
    // Rich luminous archival museum projection atmosphere: warm sepia-cream left -> cerulean/teal vintage photograph collage center -> soft architectural sepia right (15.jpg!)
    const bg = c.createLinearGradient(0, 0, w, h * 0.30);
    bg.addColorStop(0.00, "#3b566a");
    bg.addColorStop(0.16, "#969288");
    bg.addColorStop(0.36, "#5e93b0");
    bg.addColorStop(0.58, "#7e9aa2");
    bg.addColorStop(0.76, "#88847a");
    bg.addColorStop(0.90, "#464d52");
    bg.addColorStop(1.00, "#151a20");
    c.fillStyle = bg;
    c.fillRect(0, 0, w, h);

    // Soft cinema-projector atmospheric light blooms & subtle crimson wheel aura behind physical bull gear (15.jpg!)
    for (const [cx, cy, r, col] of [
      [w * 0.18, h * 0.24, 240, "rgba(244, 228, 204, 0.56)"],
      [w * 0.44, h * 0.24, 310, "rgba(166, 222, 246, 0.52)"],
      [w * 0.66, h * 0.34, 270, "rgba(232, 214, 186, 0.48)"],
      [w * 0.30, h * 0.68, 220, "rgba(218, 56, 46, 0.44)"],
    ]) {
      const g = c.createRadialGradient(cx, cy, 10, cx, cy, r);
      g.addColorStop(0, col);
      g.addColorStop(1, "rgba(20, 30, 40, 0.0)");
      c.fillStyle = g;
      c.fillRect(0, 0, w, h);
    }

    // Soft layered archival monochrome/sepia Victoria Peak mountainside, historic Peak Tower silhouette & colonial hillside trees
    c.fillStyle = "rgba(42, 56, 66, 0.28)";
    c.beginPath();
    c.moveTo(0, h * 0.56); c.lineTo(w * 0.16, h * 0.40); c.lineTo(w * 0.36, h * 0.32);
    c.lineTo(w * 0.60, h * 0.24); c.lineTo(w * 0.82, h * 0.34); c.lineTo(w, h * 0.44);
    c.lineTo(w, h); c.lineTo(0, h); c.closePath(); c.fill();

    // Soft glowing archival crimson-amber projected haulage wheel halo visible behind real bull gear (matches 15.jpg left-center!)
    c.strokeStyle = "rgba(222, 66, 52, 0.52)";
    c.lineWidth = 18;
    c.beginPath(); c.arc(w * 0.29, h * 0.68, 152, 0, PI * 2); c.stroke();
    c.strokeStyle = "rgba(248, 224, 168, 0.44)";
    c.lineWidth = 5;
    c.beginPath(); c.arc(w * 0.29, h * 0.68, 126, 0, PI * 2); c.stroke();

    // Detailed archival sepia & cool-teal photographic collage of historic Peak Tram cars, stone arched viaduct & colonial lower terminus!
    const drawArchivalPhoto = (fx, fy, fw, fh, kind) => {
      c.save();
      c.beginPath(); c.rect(fx, fy, fw, fh); c.clip();
      const pg = c.createLinearGradient(fx, fy, fx, fy + fh);
      if (kind === "sepia") {
        pg.addColorStop(0, "rgba(224, 206, 178, 0.46)");
        pg.addColorStop(0.55, "rgba(136, 122, 102, 0.42)");
        pg.addColorStop(1, "rgba(48, 42, 36, 0.56)");
      } else {
        pg.addColorStop(0, "rgba(176, 218, 236, 0.44)");
        pg.addColorStop(0.55, "rgba(74, 118, 138, 0.40)");
        pg.addColorStop(1, "rgba(26, 46, 58, 0.54)");
      }
      c.fillStyle = pg; c.fillRect(fx, fy, fw, fh);
      // Soft photographic halftone dots / film grain texture
      c.fillStyle = "rgba(24, 34, 40, 0.14)";
      for (let gy = fy; gy < fy + fh; gy += 8) {
        for (let gx = fx + ((gy % 16) ? 4 : 0); gx < fx + fw; gx += 12) c.fillRect(gx, gy, 3, 2);
      }
      if (kind === "tram") {
        // Detailed archival photo of vintage 1948 Peak Tram car ascending stone-arched mountain viaduct amid trees!
        c.fillStyle = "rgba(30, 48, 56, 0.46)";
        for (let t = 0; t < 7; t++) {
          c.beginPath(); c.arc(fx + 22 + t * 34, fy + fh * 0.36 + (t % 2) * 14, 24, 0, PI * 2); c.fill();
        }
        // Stone viaduct arches & inclined track rails
        c.fillStyle = "rgba(46, 62, 70, 0.58)";
        c.beginPath(); c.moveTo(fx, fy + fh * 0.88); c.lineTo(fx + fw, fy + fh * 0.48); c.lineTo(fx + fw, fy + fh); c.lineTo(fx, fy + fh); c.closePath(); c.fill();
        c.fillStyle = "rgba(218, 232, 240, 0.34)";
        for (let ar = 0; ar < 4; ar++) {
          c.beginPath(); c.arc(fx + 32 + ar * 54, fy + fh * 0.88 - ar * 15, 16, PI, 0); c.fill();
        }
        // Vintage 1948 green/cream metal tramcar with clerestory roof & warm lit passenger windows
        c.save();
        c.translate(fx + fw * 0.52, fy + fh * 0.56);
        c.rotate(-0.24);
        c.fillStyle = "rgba(22, 44, 48, 0.72)";
        c.fillRect(-84, -36, 168, 48);
        c.fillStyle = "rgba(232, 224, 198, 0.68)";
        c.fillRect(-86, -44, 172, 9); // Clerestory roof
        c.fillStyle = "rgba(250, 236, 196, 0.72)";
        for (let wx = -72; wx <= 56; wx += 18) c.fillRect(wx, -28, 12, 19);
        c.fillStyle = "rgba(236, 206, 122, 0.64)";
        c.fillRect(-84, -4, 168, 3);
        c.restore();
      } else {
        // Detailed archival sepia photo of historic colonial Garden Road Peak Tram Terminus veranda & Victorian roofline
        c.fillStyle = "rgba(44, 38, 32, 0.52)";
        c.fillRect(fx + 10, fy + fh * 0.38, fw * 0.40, fh * 0.62);
        c.fillRect(fx + fw * 0.48, fy + fh * 0.24, fw * 0.44, fh * 0.76);
        c.fillStyle = "rgba(242, 226, 196, 0.48)";
        for (let row = 0; row < 4; row++) {
          for (let col = 0; col < 4; col++) {
            c.fillRect(fx + fw * 0.52 + col * 20, fy + fh * 0.30 + row * 24, 11, 15);
          }
        }
        c.beginPath(); c.moveTo(fx + 6, fy + fh * 0.38); c.lineTo(fx + fw * 0.30, fy + fh * 0.22); c.lineTo(fx + fw * 0.52, fy + fh * 0.38); c.closePath(); c.fill();
      }
      c.restore();
      c.strokeStyle = "rgba(242, 246, 248, 0.36)";
      c.lineWidth = 1.5;
      c.strokeRect(fx, fy, fw, fh);
    };
    drawArchivalPhoto(w * 0.50, h * 0.48, 220, 185, "tram");
    drawArchivalPhoto(w * 0.69, h * 0.44, 175, 195, "sepia");

    // Soft archival horizontal film-grain & delicate projection texture
    c.fillStyle = "rgba(255, 252, 244, 0.035)";
    for (let y = 0; y < h; y += 5) c.fillRect(0, y, w, 1.5);

    // AUTHENTIC BILINGUAL EXHIBITION TIMELINE CARDS VERBATIM FROM refs/15.jpg — framed 100% unobstructed & unclipped in the open right bay beside the bull gear!
    // Card 1: '62 SEATS IN 1948 / 1948年設有62座位' with classic vintage tramcar icon
    {
      const cx = w * 0.515, cy = h * 0.14, cw = 178, ch = 64;
      c.fillStyle = "rgba(38, 72, 88, 0.58)";
      c.fillRect(cx, cy, cw, ch);
      c.strokeStyle = "rgba(242, 246, 248, 0.84)";
      c.lineWidth = 2;
      c.strokeRect(cx, cy, cw, ch);
      c.strokeStyle = "rgba(246, 250, 252, 0.90)";
      c.lineWidth = 2;
      c.strokeRect(cx + 10, cy + 14, 32, 22);
      c.strokeRect(cx + 14, cy + 18, 9, 9);
      c.strokeRect(cx + 27, cy + 18, 11, 9);
      c.beginPath(); c.arc(cx + 17, cy + 40, 3.5, 0, PI * 2); c.arc(cx + 35, cy + 40, 3.5, 0, PI * 2); c.stroke();
      c.fillStyle = "rgba(252, 250, 246, 0.96)";
      c.textAlign = "left";
      c.textBaseline = "middle";
      c.font = "700 12.5px 'Helvetica Neue', Arial, sans-serif";
      c.fillText("62 SEATS IN 1948", cx + 48, cy + 22);
      c.font = "600 13px 'Noto Sans TC', 'PingFang HK', sans-serif";
      c.fillText("1948年設有62座位", cx + 48, cy + 44);
    }
    // Card 2: 'FROM WOODEN TRAMCARS / TO STEEL / 由木製到金屬車廂'
    {
      const cx = w * 0.525, cy = h * 0.285, cw = 186, ch = 88;
      c.fillStyle = "rgba(42, 68, 82, 0.60)";
      c.fillRect(cx, cy, cw, ch);
      c.strokeStyle = "rgba(242, 246, 248, 0.84)";
      c.lineWidth = 2;
      c.strokeRect(cx, cy, cw, ch);
      c.fillStyle = "rgba(252, 250, 246, 0.96)";
      c.textAlign = "left";
      c.textBaseline = "middle";
      c.font = "700 12px 'Helvetica Neue', Arial, sans-serif";
      c.fillText("FROM WOODEN TRAMCARS", cx + 11, cy + 21);
      c.fillText("TO STEEL", cx + 11, cy + 39);
      c.strokeStyle = "rgba(242, 246, 248, 0.48)";
      c.lineWidth = 1;
      c.beginPath(); c.moveTo(cx + 11, cy + 52); c.lineTo(cx + cw - 11, cy + 52); c.stroke();
      c.font = "600 14px 'Noto Sans TC', 'PingFang HK', sans-serif";
      c.fillText("由木製到金屬車廂", cx + 11, cy + 69);
    }

    // Verified museum exhibition title verbatim from 15.jpg: 'ELECTRIC ERA' / '電氣化時代' / '1926-1989' (100% unclipped!)
    c.fillStyle = "rgba(38, 62, 78, 0.54)";
    c.fillRect(w * 0.146, h * 0.085, 194, 114);
    c.strokeStyle = "rgba(238, 244, 246, 0.68)";
    c.lineWidth = 2;
    c.strokeRect(w * 0.146, h * 0.085, 194, 114);
    c.fillStyle = "rgba(252, 250, 244, 0.96)";
    c.textAlign = "left";
    c.textBaseline = "middle";
    c.shadowColor = "rgba(14, 22, 30, 0.78)";
    c.shadowBlur = 8;
    c.font = "700 22px 'Helvetica Neue', Arial, sans-serif";
    c.fillText("ELECTRIC ERA", w * 0.156, h * 0.128);
    c.font = "600 22px 'Noto Sans TC', 'PingFang HK', sans-serif";
    c.fillText("電氣化時代", w * 0.156, h * 0.194);
    c.font = "500 17px 'Helvetica Neue', Arial, sans-serif";
    c.fillStyle = "rgba(236, 234, 224, 0.92)";
    c.fillText("1926-1989", w * 0.156, h * 0.252);
    c.shadowBlur = 0;

    // Soft archival dark edge vignette fading cleanly into far-right gallery column
    const edgeG = c.createLinearGradient(w * 0.82, 0, w, 0);
    edgeG.addColorStop(0, "rgba(18, 24, 30, 0.0)");
    edgeG.addColorStop(1, "rgba(18, 24, 30, 0.94)");
    c.fillStyle = edgeG;
    c.fillRect(w * 0.82, 0, w * 0.18, h);
  });
  const muralMat = new T.MeshStandardMaterial({
    map: muralTex, emissiveMap: muralTex, emissive: new T.Color("#ffffff"), emissiveIntensity: 0.56, roughness: 0.54,
  });
  const muralMesh = new T.Mesh(new T.PlaneGeometry(11.8, 3.05), muralMat);
  muralMesh.position.set(-1.15, 1.66, -1.62);
  exhibitG.add(muralMesh);

  // 8. Industrial Exposed Overhead Dark Ceiling Structural Beams, Projectors & Sleek Sweeping Silver-White Lit Soffit Ribbons (15.jpg top!)
  addBox(exhibitG, mCharcoal,    0.35, 2.86, 0.42, 8.0, 0.14, 0.22); // Overhead structural steel lighting beam
  addBox(exhibitG, mCharcoal,    0.35, 2.82, 0.92, 8.0, 0.10, 0.14);
  addBox(exhibitG, mAlum,        0.35, 2.94, 1.24, 8.2, 0.10, 0.26); // Sleek silver-white curved soffit trim ribbon (15.jpg top-right!)
  addBox(exhibitG, mWarmGlow,    0.35, 2.87, 1.38, 8.2, 0.045, 0.08); // Crisp bright linear white-warm ceiling cove strip (15.jpg top-right!)
  addBox(exhibitG, mAlum,        0.35, 2.92, 1.62, 8.2, 0.10, 0.22);
  for (let sx = -2.8; sx <= 3.6; sx += 0.78) {
    addCyl(exhibitG, mCharcoal,     sx, 2.68, 0.50, 0.062, 0.24, 0.58, 0, true);
    addBox(exhibitG, mCrimsonLight, sx + 0.16, 2.65, 0.78, 0.035, 0.055, 0.035); // Crimson theatrical wash fixture lenses
  }

  // Stepped speckled granite retaining planter cheek walls NE of Eye of Infinity (top at 2.48 m -> 22 cm below wallPts 2.70 m -> ZERO flicker! 10.jpg, 16.jpg!)
  addBox(gPlaza, granMat, 82.8, 0.72, -1.6, 2.4, 1.44, 1.9, -0.35);
  addBox(gPlaza, granMat, 80.5, 1.24, -3.4, 3.2, 2.48, 2.1, -0.22);

  // Verified 2-line green "TAXI STAND / 的士站" sign on yellow post + orange 15C bus stop pole
  // Positioned right at the SE red-brick corner beside entrance portal & Cotton Tree Drive flyover (02.jpg, 10.jpg, 16.jpg!)
  addCyl(gPlaza, mYellowEdge, 63.4, 1.38, 10.7, 0.042, 2.76, 0, 0, true);
  const taxiTex = hk.canvas(512, 256, (c, w, h) => {
    c.fillStyle = "#0e6b44";
    c.fillRect(0, 0, w, h);
    c.strokeStyle = "#f2f5f2";
    c.lineWidth = 10;
    c.strokeRect(10, 10, w - 20, h - 20);
    c.fillStyle = "#ffffff";
    c.textAlign = "center";
    c.textBaseline = "middle";
    c.font = "700 68px 'Helvetica Neue', Arial, sans-serif";
    c.fillText("TAXI STAND", w * 0.5, h * 0.34);
    c.font = "700 78px 'Noto Sans TC', 'PingFang HK', sans-serif";
    c.fillText("的士站", w * 0.5, h * 0.72);
  });
  const taxiFaceMat = new T.MeshStandardMaterial({map: taxiTex, roughness: 0.40});
  const taxiSign = new T.Mesh(
    new T.BoxGeometry(0.92, 0.48, 0.05),
    [mCharcoal, mCharcoal, mCharcoal, mCharcoal, taxiFaceMat, taxiFaceMat]
  );
  taxiSign.position.set(63.4, 2.44, 10.7);
  taxiSign.rotation.y = 1.05; // Faces cleanly ENE toward Garden Rd / arrival plaza (02/10/16.jpg!)
  gPlaza.add(taxiSign);
  // 15C orange-red bus stop pole & white timetable drum right beside the SE kerb (02.jpg, 16.jpg!)
  addCyl(gPlaza, mCharcoal, 61.5, 1.32, 10.2, 0.038, 2.64, 0, 0, true);
  addBox(gPlaza, mRedBooth, 61.5, 2.28, 10.2, 0.36, 0.52, 0.06, 1.05);
  addCyl(gPlaza, mWhiteClad, 61.5, 1.48, 10.2, 0.11, 0.68, 0, 0, true);

  // =========================================================================
  // 7. ROADSIDE INFRASTRUCTURE VIA HK_PROPS.roadside (Garden Rd & Tramway Ln)
  // =========================================================================
  // Smooth single-piece mitered extruded curved granite kerbs (ZERO overlapping box joints -> ZERO flicker, buttery-smooth curve! 02.jpg!)
  const makeCurvedKerbMesh = (pts, halfW, depth, yBot) => {
    const leftPts = [], rightPts = [];
    for (let i = 0; i < pts.length; i++) {
      const p0 = pts[Math.max(0, i - 1)], p1 = pts[Math.min(pts.length - 1, i + 1)];
      const dx = p1[0] - p0[0], dz = p1[1] - p0[1];
      const len = Math.max(Math.hypot(dx, dz), 1e-5);
      const nx = -dz / len, nz = dx / len;
      leftPts.push([pts[i][0] + nx * halfW, pts[i][1] + nz * halfW]);
      rightPts.push([pts[i][0] - nx * halfW, pts[i][1] - nz * halfW]);
    }
    const poly = [...leftPts, ...rightPts.reverse()];
    const sh = new T.Shape();
    sh.moveTo(poly[0][0], -poly[0][1]);
    for (let i = 1; i < poly.length; i++) sh.lineTo(poly[i][0], -poly[i][1]);
    sh.closePath();
    const geo = new T.ExtrudeGeometry(sh, {depth, bevelEnabled: false});
    geo.rotateX(-PI / 2);
    const m = new T.Mesh(geo, granMat);
    m.position.y = yBot;
    return m;
  };
  gPlaza.add(makeCurvedKerbMesh(smoothOuterKerbPts || [[84.5, 3.2], [81.5, 8.6], [73.5, 11.8], [62.5, 12.5], [52.0, 9.8]], 0.12, 0.19, -0.095));
  gPlaza.add(makeCurvedKerbMesh(smoothInnerKerbPts || [[82.2, 2.6], [79.4, 6.7], [72.2, 9.3], [63.2, 9.8], [53.5, 7.2]], 0.08, 0.068, 0.018));
  // Granite kerb edging along NW Garden Road opaque frontage section (stops cleanly before feathered ends, ZERO slab protrusion!)
  {
    const ang = -0.24, ca = Math.cos(ang), sa = Math.sin(ang);
    for (let u = -20.0; u <= 22.0; u += 4.2) {
      const kY = Math.max(0.08, 0.72 - u * 0.036);
      const wx = 52.6 + u * ca - 1.82 * sa;
      const wz = -9.25 - u * sa - 1.82 * ca;
      addBox(gPlaza, granMat, wx, kY - 0.03, wz, 4.25, 0.14, 0.24, ang, 0, -0.036);
    }
  }

  // Continuous galvanised HK tubular pedestrian guardrails (02/06/10/16/18.jpg!)
  rd.rail([[81.8, -2.6], [84.4, 1.4]], {y: 0.05});    // Crossing rail right beside Eye of Infinity (06/16.jpg!)
  rd.rail([[72.5, 11.7], [64.2, 12.2], [58.0, 11.0], [48.0, 8.8]], {y: 0.04}); // Continuous SE Tramway Ln kerb railing (02/10/16.jpg!)
  rd.rail([[84.5, -2.0], [67.5, -6.2], [47.0, -11.4]], {y: 0.46}); // Continuous NW Garden Rd railing (06/18.jpg!)
  rd.rail([[46.0, -11.6], [30.0, -13.2]], {y: 0.72});

  // HK Traffic Signals at Garden Rd crossings (06.jpg!)
  rd.signal(83.2, -3.2, 2.35, {y: 0.04, show: "red", pedestrian: true, pushButton: true});
  rd.signal(40.5, -12.6, 1.35, {y: 0.58, show: "green", pedestrian: true, pushButton: false});

  // HK Streetlamps along Tramway Lane & Garden Road (clear of Eye, entrance signage & mature NW Chinese banyan!)
  rd.lamp(84.4, -7.8, 0.2, {y: 0.05, height: 8.4, reach: 1.5});
  rd.lamp(58.2, 12.6, -2.9, {y: 0.02, height: 8.2, reach: 1.5});
  rd.lamp(42.0, 11.2, -2.9, {y: 0.02, height: 8.2, reach: 1.5});
  rd.lamp(72.0, -7.2, 0.2, {y: 0.22, height: 8.4, reach: 1.5});
  rd.lamp(37.5, -11.6, 0.2, {y: 0.85, height: 8.4, reach: 1.5});

  // Cast-iron utility inspection covers flush on curved red-brick footpath (02/11/16.jpg!)
  rd.cover(67.2, 9.6, {y: 0.06, size: 0.72, turn: -0.22});
  rd.cover(68.1, 9.4, {y: 0.06, size: 0.72, turn: -0.22});
  rd.cover(75.8, 9.8, {y: 0.06, size: 0.64, turn: -0.42});
  rd.cover(62.4, 11.2, {y: 0.06, size: 0.62, turn: -0.18});
  rd.grate(73.2, 12.2, {y: -0.10, turn: -0.25});
  rd.grate(62.8, 12.9, {y: -0.10, turn: -0.15});
  rd.grate(53.2, 10.6, {y: -0.10, turn: -0.24});
  rd.tactile(81.5, 6.2, {y: 0.06, count: 5, turn: 0.92, size: 0.40});
  rd.hydrant(54.2, 9.6, {y: 0.06, color: "red"});
  rd.bin(60.4, 9.6, -0.35, {y: 0.06});

  // Road markings strictly inside opaque road core so painted lines never float past feathered road ends!
  const tramLinePt = (tx, tz) => [55.5 + tx * 0.9759 - tz * 0.2182, 14.5 + tx * 0.2182 + tz * 0.9759];
  rd.line([tramLinePt(-20.0, 0.2), tramLinePt(22.0, 0.2)], {y: -0.05, color: "white", width: 0.12, dash: 2.2, gap: 3.4});
  rd.line([tramLinePt(-19.0, -2.35), tramLinePt(21.0, -2.35)], {y: -0.05, color: "yellow", width: 0.10});
  rd.line([tramLinePt(-19.0, -2.65), tramLinePt(21.0, -2.65)], {y: -0.05, color: "yellow", width: 0.10});
  {
    const ang = -0.24, ca = Math.cos(ang), sa = Math.sin(ang);
    for (let gx = -18.0; gx <= 20.0; gx += 5.4) {
      const roadY = Math.max(0.04, 0.56 - gx * 0.036) + 0.025;
      const wx = 52.0 + gx * ca, wz = -14.2 - gx * sa;
      addBox(gRoads, mWhiteClad, wx, roadY, wz, 2.2, 0.015, 0.12, ang, 0, -0.036);
      const yx = 52.0 + gx * ca + 2.85 * sa, yz = -14.2 - gx * sa + 2.85 * ca;
      addBox(gRoads, mYellowEdge, yx, roadY + 0.01, yz, 5.4, 0.015, 0.09, ang, 0, -0.036);
    }
  }
  rd.finish("peak_tram_roadside");

  // =========================================================================
  // 8. SPIRAL-PORTAL TRAVELATOR HALL INTERIOR: REFLECTIVE SILVER-WHITE ANODIZED
  //    ALUMINUM INWARD-LEANING WALLS, FLUSH STEPPED ORIGAMI WARM-GOLD COVES & BLUE SKY SKYLIGHT (01/14.jpg!)
  // =========================================================================
  // Authentic satin-reflective cool silver-white anodized aluminum wall shader calibrated directly to 14.jpg (#acb7ba, L~73, broad~10, fine~10!):
  const mTravMetal = new T.MeshStandardMaterial({color: "#b4bec2", roughness: 0.16, metalness: 0.78, side: T.DoubleSide});
  hk.shader(mTravMetal, "pt-trav-metal-v5", `
    vec3 sn = normalize((hkLocal * vec4(inverseTransformDirection(normal, viewMatrix), 0.)).xyz);
    vec3 ray = normalize((hkLocal * vec4(isOrthographic ? -vec3(viewMatrix[0][2], viewMatrix[1][2], viewMatrix[2][2]) : normalize(hkWorld - cameraPosition), 0.)).xyz);
    float fw = max(length(fwidth(hkPos)), 1e-4);
    // Exact corridor-local coordinates aligned to travGroup (center [-18.2, 4.35, -8.35], yaw -0.105, pitch -0.136)
    vec3 dPos = hkPos - vec3(-18.2, 4.35, -8.35);
    float cy = 0.99449, sy = -0.10481, cp = 0.99081, sp = -0.13526;
    float rx = dPos.x * cy - dPos.z * sy;
    float rz = dPos.x * sy + dPos.z * cy;
    float lx = rx * cp + dPos.y * sp;
    float ly = -rx * sp + dPos.y * cp;

    // Razor-thin crisp dark asymmetric DIAGONAL parallelogram panel joints (14.jpg right wall & 01.jpg soffit!)
    float uDiag = (lx * 0.46 + ly * 0.22);
    float colIdx = floor(uDiag);
    float uFrac = fract(uDiag);
    float dDiag = min(uFrac, 1.0 - uFrac) / 0.51;

    float vCross = (ly * 0.54 - lx * 0.08) + mod(colIdx, 2.0) * 0.36 + hkNoise(vec2(colIdx, 3.7)) * 0.24;
    float rowIdx = floor(vCross);
    float vFrac = fract(vCross);
    float dCross = min(vFrac, 1.0 - vFrac) / 0.55;

    float seam = max(
      (1. - smoothstep(.0022, .0065 + fw * 0.95, dDiag))  * min(1., .022 / (fw + .003)),
      (1. - smoothstep(.0022, .0065 + fw * 0.95, dCross)) * min(1., .020 / (fw + .003))
    );
    float cellH = hkNoise(vec2(colIdx, rowIdx));
    float cellH2 = hkNoise(vec2(colIdx + 9.3, rowIdx + 4.1));

    // Per-panel anodized aluminum reflection tilt + subtle rolled-sheet waviness & crisp brushed metal grain (matches 14.jpg broad & fine contrast!)
    float sheetWave = (ptFbm(vec2(lx * 0.55 + cellH * 5.0, ly * 0.72 + cellH2 * 4.0)) - 0.5);
    vec3 pn = normalize(sn + vec3(cellH - 0.5, (cellH2 - 0.5) * 0.55, sheetWave * 0.65) * 0.085);
    vec3 r = reflect(ray, pn);
    float fres = pow(1. - clamp(abs(dot(pn, ray)), 0., 1.), 1.9);

    // Calibrated linear silver-white reflection palette matching 14.jpg (#acb7ba midtone, bold metallic sky-to-corridor gradient!)
    vec3 darkLow  = vec3(.16, .20, .23);
    vec3 midSilv  = vec3(.34, .40, .44);
    vec3 skySilv  = vec3(.62, .72, .80);
    vec3 metalEnv = mix(darkLow, midSilv, smoothstep(-.35, .14, r.y));
    metalEnv      = mix(metalEnv, skySilv, smoothstep(.14, .62, r.y));
    // Strong realistic vertical & along-corridor reflection sweep (dark corridor lower reflection -> bright silver skylight & warm cove wash near top!)
    float hGrad   = smoothstep(0.5, 4.1, ly);
    float bayWave = 0.84 + 0.32 * sin(lx * 0.52 + ly * 0.35);
    metalEnv     *= mix(0.58, 1.28, hGrad) * bayWave;
    float specSky = pow(max(0., dot(r, normalize(vec3(.08, .92, .38)))), 12.0) * .34;
    float specSide= pow(max(0., dot(r, normalize(vec3(-.58, .50, .62)))), 7.0) * .22;
    // Fine anodized aluminum brushed micro-grain & subtle metallic banding so wall reads as true metal (never flat matte plastic!)
    float brush   = 1. + (1. - smoothstep(.003, .032, fw)) * (.12 * (ptVal(vec2(lx * 7.5, ly * 95.0)) - .5) + .09 * (ptVal(vec2(lx * 24.0, ly * 18.0)) - .5));
    float broadVar= 0.74 + 0.44 * cellH + 0.28 * sheetWave;

    // Signature WARM-WHITE COVE WASH spilling generously from broad origami ceiling folds & left pale-wood dado shadow-gap seam (01.jpg & 14.jpg!)
    float bayF = fract((lx + 21.0) / 3.2);
    float coveDecay = exp(-bayF * 2.2);
    float wallTopWash = smoothstep(2.90, 4.45, ly) * (0.20 + 0.80 * coveDecay);
    float dadoWash = smoothstep(0.4, 2.0, rz) * exp(-pow((ly - 2.18) / 0.42, 2.0)) * 1.48;
    vec3 warmGold = vec3(1.00, .82, .48) * (wallTopWash * 0.24 + dadoWash * 0.72);

    vec3 silverBase = mix(vec3(.30, .35, .39), metalEnv * (.90 + .24 * fres), clamp((.68 + .30 * fres) * hkStrength, 0., .95));
    silverBase = (silverBase * broadVar * brush) + warmGold + vec3(.78, .84, .88) * (specSky + specSide) * hkStrength;
    outgoingLight = mix(silverBase, vec3(.024, .030, .036), seam * .94);
  `, {hkStrength: hk.strength}, GLSL_SMOOTH + "uniform mat4 hkLocal; uniform float hkStrength;");

  // BROAD, GENTLE-ANGLED CONTINUOUS SEAMLESS FOLDED TRIANGULAR ORIGAMI SILVER-WHITE METALLIC CEILING MESH (01/14.jpg!)
  // Sweeps generously across upper-right & center ceiling (z = -1.42 .. +0.34, width 1.76 m) with unmistakable warm-white recessed crease cove glow & slim silver skylight trim!
  const travSoffitTex = hk.canvas(512, 256, (c, w, h) => {
    // Pale silver-white anodized aluminum across the broad origami facets, blooming cleanly into warm-white cove light right beside every fold seam (u -> 1.0)
    const g = c.createLinearGradient(0, 0, w, 0);
    g.addColorStop(0.00, "#d4dce0");
    g.addColorStop(0.50, "#e0e5e9");
    g.addColorStop(0.74, "#f0e8d4");
    g.addColorStop(0.90, "#fce4b4");
    g.addColorStop(1.00, "#fff5d8");
    c.fillStyle = g; c.fillRect(0, 0, w, h);
    c.strokeStyle = "rgba(44, 52, 58, 0.34)"; c.lineWidth = 2;
    c.strokeRect(1, 1, w - 2, h - 2);
  });
  const mTravSoffit = new T.MeshStandardMaterial({
    map: travSoffitTex, emissiveMap: travSoffitTex, emissive: new T.Color("#fff0d6"), emissiveIntensity: 0.46, roughness: 0.24, metalness: 0.32, side: T.DoubleSide,
  });

  // Platform angled transition wall uses crisp satin aluminum with diagonal seams
  const mOrigamiWall = new T.MeshStandardMaterial({color: "#eaecf0", roughness: 0.28, metalness: 0.28, emissive: "#7c8086", emissiveIntensity: 0.24, side: T.DoubleSide});
  hk.shader(mOrigamiWall, "pt-origami-wall-v2", `
    float fw = max(length(fwidth(hkPos)), 1e-4);
    vec2 p = vec2(hkPos.x, hkPos.y);
    float d1 = abs(fract((p.x * 0.42 + p.y * 0.24)) - 0.5) / 0.48;
    float d2 = abs(fract((p.y * 0.62 - p.x * 0.08)) - 0.5) / 0.62;
    float seam = max(
      (1. - smoothstep(.007, .016 + fw * 1.2, d1)) * min(1., .026 / (fw + .004)),
      (1. - smoothstep(.007, .016 + fw * 1.2, d2)) * min(1., .026 / (fw + .004))
    );
    float cellTone = .94 + .10 * hkNoise(vec2(floor(p.x * 0.42 + p.y * 0.24), floor(p.y * 0.62)));
    outgoingLight = outgoingLight * cellTone * (1. - .82 * seam);
  `);

  // BRIGHT DAYLIGHT BLUE SKY & CLOUDS overhead skylight view + crisp parallel silver-white horizontal sunshade louvers & slim cross bars (01.jpg & 14.jpg!)
  const travSkyTex = hk.canvas(512, 512, (c, w, h) => {
    const g = c.createLinearGradient(0, 0, w, h);
    g.addColorStop(0.0, "#4ca6e6");
    g.addColorStop(0.35, "#80c8f4");
    g.addColorStop(0.65, "#bee4fc");
    g.addColorStop(1.0, "#5eb2ec");
    c.fillStyle = g;
    c.fillRect(0, 0, w, h);
    for (let i = 0; i < 16; i++) {
      const cx = ((i * 137) % w), cy = ((i * 89) % h), r = 46 + (i % 4) * 28;
      const cg = c.createRadialGradient(cx, cy, 4, cx, cy, r);
      cg.addColorStop(0, "rgba(255,255,255,0.78)");
      cg.addColorStop(1, "rgba(255,255,255,0.0)");
      c.fillStyle = cg;
      c.fillRect(cx - r, cy - r, r * 2, r * 2);
    }
    c.fillStyle = "rgba(218, 232, 242, 0.72)";
    for (let x = 0; x < w; x += 22) c.fillRect(x, 0, 7, h);
    c.strokeStyle = "rgba(148, 178, 202, 0.65)";
    c.lineWidth = 4;
    for (let y = 0; y <= h; y += 128) { c.beginPath(); c.moveTo(0, y); c.lineTo(w, y); c.stroke(); }
  });
  travSkyTex.wrapS = travSkyTex.wrapT = T.RepeatWrapping;
  travSkyTex.repeat.set(6, 1);
  const mTravSkyBlue = new T.MeshBasicMaterial({map: travSkyTex, side: T.DoubleSide});
  const travSkyPane = new T.Mesh(new T.PlaneGeometry(46.4, 2.65), mTravSkyBlue);
  travSkyPane.rotation.x = PI * 0.5;
  travSkyPane.position.set(0, 4.86, 0);
  travGroup.add(travSkyPane);

  // Slim pale silver horizontal skylight structural cross-bars & sleek louver blades (01.jpg!)
  const mLouverSilver = new T.MeshStandardMaterial({color: "#dce4ec", roughness: 0.22, metalness: 0.64});
  for (let lx = -21.0; lx <= 21.0; lx += 0.96) {
    addBox(travGroup, mLouverSilver, lx, 4.81, 0, 0.042, 0.024, 2.30);
  }
  for (const bx of [-16.0, -7.5, 1.0, 9.5, 18.0]) {
    addBox(travGroup, mLouverSilver, bx, 4.79, 0, 0.09, 0.036, 2.38); // Slim pale-silver transverse skylight tie-bars (NOT heavy dark beams!)
  }

  // Dramatic INWARD-TILTED reflective silver-white right wall (-Z, flush beside widened travelator!) & smoothly framed overhanging left upper wall (01/14.jpg!)
  addBox(travGroup, mTravMetal, 0, 2.30, -1.66, 44.0, 4.68, 0.14, 0,  0.13, 0); // Right inward-leaning silver-white wall (inner foot z=-1.89, top z=-1.29)!
  addBox(travGroup, mTravMetal, 0, 3.48,  1.76, 44.0, 2.94, 0.14, 0, -0.32, 0); // Left sweeping silver-white upper wall (bottom overhangs cleanly at y=2.08, z=+2.22 -> top joins skylight at z=+1.34!)
  addBox(travGroup, mLouverSilver, 0, 4.81, 1.32, 43.4, 0.055, 0.055); // Clean slim anodized silver left wall-to-skylight reveal trim!

  // BROAD, GENTLE-ANGLED SINGLE CONTINUOUS FOLDED TRIANGULAR ORIGAMI SILVER-WHITE METALLIC CEILING + LUMINOUS WARM-WHITE COVE SEAMS (01/14.jpg!)
  // Sweeps broadly from right wall top (z=-1.36, y=4.42) across to upper-left skylight rim (z=+0.34, y=4.64..4.76) with razor-slim silver trim & bright glowing warm-white cove folds!
  const mWarmCoveBright = new T.MeshStandardMaterial({color: "#fff8e6", roughness: 0.10, emissive: "#ffe09a", emissiveIntensity: 2.85, side: T.DoubleSide});
  {
    const ceilPos = [], ceilUv = [], covePos = [];
    const pushTri = (arr, a, b, c) => { arr.push(a[0], a[1], a[2], b[0], b[1], b[2], c[0], c[1], c[2]); };
    const pushUv = (arr, ua, va, ub, vb, uc, vc) => { arr.push(ua, va, ub, vb, uc, vc); };
    const zWall = -1.36, zSky = 0.34, yWall = 4.44, ySkyLow = 4.62, ySkyHigh = 4.75;
    const bayLen = 3.2;
    for (let k = 0; k < 14; k++) {
      const x0 = -21.0 + k * bayLen, x1 = x0 + bayLen;
      const p0W = [x0, yWall, zWall], p1W = [x1, yWall, zWall];
      const p0S_lo = [x0, ySkyLow, zSky], p0S_hi = [x0, ySkyHigh, zSky], p1S = [x1, ySkyLow, zSky];
      // Broad gentle Facet 1 (wide pale silver-white metallic soffit sweeping gently upward from right wall toward skylight)
      pushTri(ceilPos, p1W, p1S, p0W);
      pushUv(ceilUv, 0.0, 0.0, 0.0, 1.0, 0.60, 0.0);
      // Broad gentle Facet 2 (upward-folded origami triangle rising gently away from camera into the luminous warm-white crease cove at x0!)
      pushTri(ceilPos, p0W, p1S, p0S_hi);
      pushUv(ceilUv, 0.72, 0.0, 0.14, 1.0, 1.00, 1.0);
      // UNOCCLUDED camera-facing (+X) luminous warm-white triangular recessed cove light at every fold seam x0!
      pushTri(covePos, p0W, p0S_lo, p0S_hi);
      // Slim glowing warm-white cove lip highlight hugging the bottom edge of each fold seam so warm light visibly blooms across every bay (14.jpg!)
      const p0W_lip = [x0 + 0.06, yWall - 0.012, zWall + 0.04];
      const p0S_lip = [x0 + 0.06, ySkyLow - 0.012, zSky - 0.02];
      pushTri(covePos, p0W, p0S_lo, p0S_lip);
      pushTri(covePos, p0W, p0S_lip, p0W_lip);
    }
    const origCeilGeo = new T.BufferGeometry();
    origCeilGeo.setAttribute("position", new T.Float32BufferAttribute(ceilPos, 3));
    origCeilGeo.setAttribute("uv", new T.Float32BufferAttribute(ceilUv, 2));
    origCeilGeo.computeVertexNormals();
    travGroup.add(new T.Mesh(origCeilGeo, mTravSoffit));

    const origCoveGeo = new T.BufferGeometry();
    origCoveGeo.setAttribute("position", new T.Float32BufferAttribute(covePos, 3));
    origCoveGeo.computeVertexNormals();
    travGroup.add(new T.Mesh(origCoveGeo, mWarmCoveBright));

    // Razor-slim pale silver anodized trim lip along skylight edge z = +0.34 (replaces heavy thick black frame!)
    addBox(travGroup, mLouverSilver, 0, 4.70, 0.345, 42.6, 0.055, 0.024);
    // Exterior roof rib fins strictly above properly pitched exterior roof slabs (ZERO intrusion into skylight!)
    for (let fx = -20.0; fx <= 20.0; fx += 2.8) {
      addBox(travGroup, mAlumDark, fx, 4.86, -2.52, 0.09, 0.20, 2.38, 0, -0.34, 0);
      addBox(travGroup, mAlumDark, fx, 4.86,  2.52, 0.09, 0.20, 2.38, 0,  0.34, 0);
    }
  }
  // Crisp sunlit upper platform opening vista at far uphill end of corridor (architectural daylight portal + greenery glimpse, NOT flat white box!)
  addBox(travGroup, mTravMetal, -23.4, 3.65,  0.00, 0.25, 2.35, 5.4);
  addBox(travGroup, mTravMetal, -23.4, 1.35, -2.05, 0.25, 2.55, 1.65);
  addBox(travGroup, mTravMetal, -23.4, 1.35,  2.05, 0.25, 2.55, 1.65);
  const hallOpenTex = hk.canvas(512, 256, (c, w, h) => {
    const sky = c.createLinearGradient(0, 0, 0, h);
    sky.addColorStop(0.0, "#c8e0f0");
    sky.addColorStop(0.45, "#e6eef2");
    sky.addColorStop(0.65, "#6a7a68");
    sky.addColorStop(1.0, "#8e9498");
    c.fillStyle = sky; c.fillRect(0, 0, w, h);
    c.fillStyle = "#e8ecee"; c.fillRect(0, 0, w, 46);
    c.fillStyle = "#364638"; c.fillRect(0, 52, w * 0.28, h * 0.45);
    c.fillStyle = "#425642"; c.fillRect(w * 0.72, 56, w * 0.28, h * 0.42);
    c.fillStyle = "#26323a"; c.fillRect(w * 0.28, 46, 8, h); c.fillRect(w * 0.72, 46, 8, h);
  });
  const mHallLightOpen = new T.MeshStandardMaterial({
    map: hallOpenTex, emissiveMap: hallOpenTex, emissive: new T.Color("#ffffff"), emissiveIntensity: 0.42, roughness: 0.42,
  });
  addBox(travGroup, mHallLightOpen, -23.6, 1.35,  0.00, 0.12, 2.55, 2.70);
  addBox(travGroup, mWarmCoveBright,-23.2, 2.58,  0.00, 0.06, 0.05, 2.75);
  // Warm natural light ash-oak vertical-grain dado wall on left side (+Z = +2.38) with delicate top warm-white cove wash gradient + BRIGHT RECESSED WARM-WHITE LINEAR COVE STRIP tucked cleanly inside shadow gap (14.jpg!)
  const travOakTex = hk.canvas(512, 256, (c, w, h) => {
    c.fillStyle = "#b59674";
    c.fillRect(0, 0, w, h);
    for (let x = 0; x < w; x += 6) {
      const v = 166 + Math.floor((rand() - 0.5) * 20);
      c.fillStyle = `rgb(${v + 18},${v - 4},${v - 30})`;
      c.fillRect(x, 0, 5, h);
    }
    // Delicate warm-white recessed cove wash spilling gently down top 18% of natural light-oak dado wall (14.jpg!)
    const wg = c.createLinearGradient(0, 0, 0, h * 0.22);
    wg.addColorStop(0.0, "rgba(255, 240, 200, 0.72)");
    wg.addColorStop(0.45, "rgba(255, 224, 168, 0.28)");
    wg.addColorStop(1.0, "rgba(255, 214, 152, 0.0)");
    c.fillStyle = wg; c.fillRect(0, 0, w, h * 0.22);
  });
  travOakTex.wrapS = travOakTex.wrapT = T.RepeatWrapping;
  travOakTex.repeat.set(8, 1);
  const mTravAshOak = new T.MeshStandardMaterial({
    map: travOakTex, emissiveMap: travOakTex, emissive: new T.Color("#9e8466"), emissiveIntensity: 0.20, roughness: 0.62, metalness: 0.03,
  });
  addBox(travGroup, mTravAshOak,     0, 1.03, 2.38, 44.0, 2.02, 0.12);
  addBox(travGroup, mWarmCoveBright, 0, 2.06, 2.26, 43.4, 0.068, 0.064); // Unmistakable recessed linear warm-white cove light tucked inside dado-to-wall shadow gap!

  // AUTHENTIC 14.jpg 1/4-LEFT-WALKWAY TO 3/4-RIGHT-TRAVELATOR FLOOR PROPORTION:
  //   Left (+Z = +1.18 .. +2.32): NARROW ~1/4-width (1.14 m) medium-grey tiled pedestrian walkway + pale tactile strip + clear glass swing gate with stainless clamps!
  //   Right (-Z = -1.78 .. +1.08): WIDE (~3/4 width) grooved brushed-silver travelator sitting COMPLETELY FLUSH against right sloping wall (z = -1.89)!
  const travFloorTex = hk.canvas(512, 512, (c, w, h) => {
    c.fillStyle = "#8a9096";
    c.fillRect(0, 0, w, h);
    const sz = 64;
    for (let y = 0; y < h; y += sz) {
      for (let x = 0; x < w; x += sz) {
        const v = 144 + Math.floor((rand() - 0.5) * 14);
        c.fillStyle = `rgb(${v},${v + 2},${v + 4})`;
        c.fillRect(x + 2, y + 2, sz - 4, sz - 4);
      }
    }
    // Crisp pale-grey tactile guide strip running down center of narrow 1/4-width left walkway (14.jpg bottom-left!)
    c.fillStyle = "rgba(210, 214, 218, 0.78)";
    c.fillRect(0, 192, w, 96);
    c.fillStyle = "rgba(116, 122, 128, 0.55)";
    for (let x = 0; x < w; x += 16) c.fillRect(x + 2, 200, 8, 80);
  });
  travFloorTex.wrapS = travFloorTex.wrapT = T.RepeatWrapping;
  travFloorTex.repeat.set(14, 1);
  const mTravWalkTile = new T.MeshStandardMaterial({
    map: travFloorTex, emissiveMap: travFloorTex, emissive: new T.Color("#72787e"), emissiveIntensity: 0.30, roughness: 0.62,
  });
  const mTravStainless = new T.MeshStandardMaterial({
    color: "#a8b2bc", roughness: 0.18, metalness: 0.88,
  });
  applyGalleryMetalShader(mTravStainless, "pt-trav-stainless-v2", "0.145, 0.168, 0.195", "0.95, 0.97, 1.00", 0.00, 28.0, true);
  addBox(travGroup, mTravWalkTile, 0, 0.02, 1.75, 44.0, 0.06, 1.14); // NARROW ~1/4-width tiled pedestrian walkway on LEFT (+Z = +1.18..+2.32!)
  addBox(travGroup, mTravWalkTile, 0, 0.02, 1.12, 44.0, 0.06, 0.12); // Clean non-overlapping curb threshold strip (+1.06..+1.18)

  // Grooved brushed silver-aluminum moving travelator pallet belt texture (longitudinal anti-slip rib grooves + transverse pallet joints! 14.jpg!)
  const beltTex = hk.canvas(512, 256, (c, w, h) => {
    c.fillStyle = "#a6aeb4";
    c.fillRect(0, 0, w, h);
    for (let y = 0; y < h; y += 5) {
      c.fillStyle = (y % 10 === 0) ? "#cfd6dc" : "#5a626a";
      c.fillRect(0, y, w, 2.5);
    }
    c.fillStyle = "rgba(30, 36, 42, 0.72)";
    for (let x = 0; x < w; x += 64) c.fillRect(x, 0, 3, h);
    c.fillStyle = "#e0c038";
    c.fillRect(0, 0, w, 8);
    c.fillRect(0, h - 8, w, 8);
  });
  beltTex.wrapS = beltTex.wrapT = T.RepeatWrapping;
  beltTex.repeat.set(16, 1);
  const mTravBelt = new T.MeshStandardMaterial({
    map: beltTex, emissiveMap: beltTex, emissive: new T.Color("#6a7278"), emissiveIntensity: 0.24, roughness: 0.30, metalness: 0.78,
  });
  // SINGLE WIDE (~3/4 width) grooved brushed-silver travelator FLUSH AGAINST RIGHT WALL (belt z = -1.52 .. +0.86, centered at -0.33! 14.jpg!)
  addBox(travGroup, mTravBelt,      0, 0.14, -0.33, 42.6, 0.26, 2.38); // Wide grooved silver travelator belt (-1.52..+0.86)
  addBox(travGroup, mTravStainless, 0, 0.22,  0.96, 42.6, 0.42, 0.20); // Left brushed-stainless escalator deck skirt (+0.86..+1.06)
  addBox(travGroup, mTravStainless, 0, 0.22, -1.64, 42.6, 0.42, 0.24); // Right brushed-stainless deck skirt tucked flush against right wall (-1.76..-1.52!)
  addBox(travGroup, mCharcoal,      0, 0.02, -1.85, 44.0, 0.06, 0.18); // Slim dark shadow-gap skirt tucking cleanly under right wall (-1.94..-1.76 -> ZERO right floor lane!)
  // Clear glass balustrades + slim brushed-stainless clamp posts + slim dark rubber handrails framing the wide right-flush travelator (14.jpg!)
  for (const bz of [0.96, -1.64]) {
    addBox(travGroup, mBarrierGlass,   0, 0.84, bz, 42.2, 0.84, 0.030);
    addBox(travGroup, mCharcoal,       0, 1.28, bz, 42.2, 0.052, 0.064); // Slim moving rubber handrail
    addBox(travGroup, mWarmCoveBright, 0, 0.44, bz + (bz > 0 ? -0.10 : 0.10), 42.0, 0.022, 0.024); // Under-skirt linear safety glow
  }
  for (let px = -19.0; px <= 19.0; px += 2.6) {
    addBox(travGroup, mTravStainless, px, 0.78,  0.96, 0.042, 0.86, 0.048);
    addBox(travGroup, mTravStainless, px, 0.78, -1.64, 0.042, 0.86, 0.048);
  }
  // PROMINENT FOREGROUND LOW CLEAR-GLASS PARTITION SCREEN / DOUBLE-LEAF STAFF SWING GATE WITH BRUSHED-STAINLESS CLAMPS & HINGES spanning the NARROW 1/4-WIDTH LEFT WALKWAY (+1.18..+2.30, 14.jpg bottom-left!)
  const mTravGateGlass = new T.MeshStandardMaterial({
    color: "#c8e0e6", roughness: 0.06, metalness: 0.22, transparent: true, opacity: 0.34, side: T.DoubleSide,
  });
  const gateX = 0.55;
  addBox(travGroup, mTravGateGlass, gateX, 0.60, 2.02, 0.024, 1.12, 0.52); // Left glass swing leaf (+1.76..+2.28)
  addBox(travGroup, mTravGateGlass, gateX, 0.60, 1.44, 0.024, 1.12, 0.52); // Right glass swing leaf (+1.18..+1.70)
  addBox(travGroup, mTravStainless, gateX, 1.165, 2.02, 0.026, 0.010, 0.52);
  addBox(travGroup, mTravStainless, gateX, 1.165, 1.44, 0.026, 0.010, 0.52);
  for (const gz of [1.18, 1.73, 2.28]) {
    addBox(travGroup, mTravStainless, gateX, 0.60, gz, 0.046, 1.14, 0.046); // Brushed-stainless vertical jamb/stile post
    addBox(travGroup, mTravStainless, gateX, 0.90, gz + (gz > 2.0 ? -0.05 : 0.05), 0.068, 0.13, 0.10); // Upper gleaming stainless square patch clamp!
    addBox(travGroup, mTravStainless, gateX, 0.28, gz + (gz > 2.0 ? -0.05 : 0.05), 0.068, 0.13, 0.10); // Lower gleaming stainless square patch clamp!
  }
  // Continuous low clear-glass pedestrian curb partition & brushed-stainless clamp posts along the walkway edge beside the travelator (z = +1.14)
  addBox(travGroup, mTravGateGlass, 0, 0.56, 1.14, 42.0, 0.98, 0.024);
  addBox(travGroup, mTravStainless, 0, 1.06, 1.14, 42.0, 0.042, 0.048);
  for (let px = -19.5; px <= 19.5; px += 2.6) {
    addBox(travGroup, mTravStainless, px, 0.56, 1.14, 0.040, 1.00, 0.048);
  }

  // =========================================================================
  // 9. BLENDER ASSET #3: SLEEK S-CURVED CANTILEVERED PLATFORM CANOPY WITH 3D WHITE LOUVERS (x7)
  //    + OPEN HILLSIDE LEFT BALUSTRADE, BRIGHT RIBBED FLYOVER SOFFIT, ANGLED WHITE WALL,
  //    CLEAR GLASS + STAINLESS BOARDING SAFETY GATES, UNDER-PLATFORM STEEL/ROLLERS & 'Board here' SCREEN!
  // =========================================================================
  // Crisp clean daylight-bounce lift on white slatted canopy so continuous longitudinal louvers gleam cleanly under flyover shade (05/13.jpg!)
  mWhiteSoffit.emissive = new T.Color("#9ea4aa");
  mWhiteSoffit.emissiveIntensity = 0.28;
  mWhiteSoffit.needsUpdate = true;
  const canopyGeo = window.peakTramCanopyBay(T);
  const canopyInst = new T.InstancedMesh(canopyGeo, mWhiteSoffit, 7);
  for (let b = 0; b < 7; b++) {
    const cx = -15.0 + b * 5.0;
    dummy.position.set(cx, 3.88, 5.25);
    dummy.rotation.set(0, 0, 0);
    dummy.scale.set(1, 1, 1);
    dummy.updateMatrix();
    canopyInst.setMatrixAt(b, dummy.matrix);
  }
  canopyInst.instanceMatrix.needsUpdate = true;
  platGroup.add(canopyInst);

  // CONTINUOUS SEALED LONGITUDINAL LOUVERED OVERHEAD CANOPY / FLYOVER SOFFIT SPANNING TRACK & BOARDING PLATFORM (ZERO blue sky gaps! 05/13.jpg!)
  // Gently slopes up from the left S-curved canopy lip (z=+2.05, y=5.06) across the tram tracks to above the right boarding awning (z=-6.05, y=7.10)!
  const mPlatCanopyDeck = new T.MeshStandardMaterial({
    color: "#cfd4d8", roughness: 0.52, metalness: 0.14, emissive: "#7c8288", emissiveIntensity: 0.30,
  });
  const mPlatLouverLong = new T.MeshStandardMaterial({
    color: "#edf0f2", roughness: 0.36, metalness: 0.22, emissive: "#9fa5ab", emissiveIntensity: 0.34,
  });
  const platOverheadGroup = new T.Group();
  platOverheadGroup.position.set(0, 6.08, -2.00);
  platOverheadGroup.rotation.x = 0.25;
  platGroup.add(platOverheadGroup);
  // Solid opaque overhead deck slab sealing 100% of the sky above track & boarding platform (ZERO blue sky leaks through any gap!)
  addBox(platOverheadGroup, mPlatCanopyDeck, 0, 0.02, 0, PLAT_LEN + 2.2, 0.18, 8.20);
  // 14 crisp continuous LONGITUDINAL bright white/silver-grey louver fins running PARALLEL to the tram tracks (05.jpg & 13.jpg!)
  for (let lz = -3.72; lz <= 3.74; lz += 0.56) {
    addBox(platOverheadGroup, mPlatLouverLong, 0, -0.19, lz, PLAT_LEN + 2.0, 0.24, 0.085);
  }
  // Subtle slim white longitudinal service pipes & transverse structural cross-ties tucked cleanly under the longitudinal ribbed deck (05.jpg!)
  for (const pz of [-2.40, -1.00, 0.40, 1.80]) {
    addCyl(platOverheadGroup, mPlatLouverLong, 0, -0.35, pz, 0.036, PLAT_LEN + 1.6, 0, PI * 0.5, true);
  }
  for (const bx of [-16.0, -8.0, 0.0, 8.0, 16.0]) {
    addBox(platOverheadGroup, mPlatCanopyDeck, bx, -0.16, 0, 0.16, 0.22, 8.05);
  }

  // Bright satin-white soffit liner cleanly beneath the right boarding awning (y=4.98, 6 cm below peak-tram.js slab -> ZERO flicker!)
  // + CONTINUOUS GLOWING WARM-WHITE LINEAR COVE STRIPS washing down the brightened warm honey-oak boarding wall & white fascia lip (05/13.jpg!)
  addBox(platGroup, mPlatLouverLong, 0, 4.98, -4.95, PLAT_LEN + 0.8, 0.05, 2.94);
  addBox(platGroup, mLobbyWarmCove,  0, 4.86, -5.80, PLAT_LEN - 0.5, 0.13, 0.18);
  addBox(platGroup, mLobbyWarmCove,  0, 4.98, -3.42, PLAT_LEN + 0.6, 0.08, 0.10);

  // Subtle recessed circular LED downlights under sleek S-curved canopy soffit
  for (let dx = -15.5; dx <= 15.5; dx += 3.8) {
    addCyl(platGroup, mWarmGlow, dx, 4.54, 3.45, 0.085, 0.03);
  }

  // Signature angled-seam folded white PVDF aluminum transition wall on NE foreground meeting pale oak across waiting hall (05/13.jpg!)
  addBox(platGroup, mOrigamiWall, 13.5, 2.85, -5.82, 10.2, 4.65, 0.16);
  addBox(platGroup, mAlumDark,     8.45, 2.85, -5.72, 0.06, 4.95, 0.08, 0, 0, -0.32);

  // Slim cantilevered white uphill mini-canopy blade + HANGING WHITE-WITH-ORANGE 'Board here' LED display (13.jpg!)
  // Mounted at x=-4.2, y=3.92 clearing the tram roof cleanly so it is clearly visible & legible in platform/13.jpg!
  addBox(platGroup, mWhiteClad, -4.2, 4.58, -2.55, 5.4, 0.22, 2.75, 0, -0.05, 0);
  addCyl(platGroup, mSteelRail, -4.2, 4.28, -2.60, 0.022, 0.56, 0, 0, true);
  addCyl(platGroup, mSteelRail, -4.2, 4.28, -1.65, 0.022, 0.56, 0, 0, true);
  const boardTex = hk.canvas(512, 160, (c, w, h) => {
    c.fillStyle = "#faf8f4";
    c.fillRect(0, 0, w, h);
    c.strokeStyle = "#d8d4cc";
    c.lineWidth = 8;
    c.strokeRect(4, 4, w - 8, h - 8);
    // Warm orange accent bar + crisp glowing orange 'Board here' lettering matching 13.jpg!
    c.fillStyle = "#eb6e18";
    c.fillRect(14, 14, 16, h - 28);
    c.fillStyle = "#e66414";
    c.textAlign = "center";
    c.textBaseline = "middle";
    c.font = "700 72px 'Helvetica Neue', Arial, sans-serif";
    c.fillText("Board here", w * 0.53, h * 0.52);
  });
  const boardFaceMat = new T.MeshStandardMaterial({
    map: boardTex, emissiveMap: boardTex, emissive: new T.Color("#ffcca0"), emissiveIntensity: 0.48, roughness: 0.25,
  });
  const boardSign = new T.Mesh(
    new T.BoxGeometry(1.42, 0.44, 0.10),
    [mSteelRail, mSteelRail, mSteelRail, mSteelRail, boardFaceMat, boardFaceMat]
  );
  boardSign.position.set(-4.2, 3.88, -2.12);
  boardSign.rotation.y = PI * 0.5; // Faces directly down the boarding platform & toward arriving trams (13.jpg!)
  platGroup.add(boardSign);

  // CRISP CLEAR TEMPERED GLASS + BRUSHED STAINLESS-STEEL BOARDING SAFETY GATES along NW boarding edge (05.jpg, 12.jpg, 13.jpg!)
  const mGateGlass = new T.MeshStandardMaterial({
    color: "#c8dce6", roughness: 0.06, metalness: 0.24, transparent: true, opacity: 0.34, side: T.DoubleSide,
  });
  const mPlatStainless = new T.MeshStandardMaterial({
    color: "#d4dce2", roughness: 0.18, metalness: 0.88, emissive: "#58626a", emissiveIntensity: 0.26,
  });
  // Continuous top brushed-stainless handrail, mid safety bar, stainless kickplate base curb & clear tempered glass safety panels
  addBox(platGroup, mGateGlass,     0, 1.32, -1.68, PLAT_LEN - 0.8, 1.24, 0.036);
  addBox(platGroup, mPlatStainless, 0, 1.96, -1.68, PLAT_LEN - 0.8, 0.065, 0.095); // Gleaming top stainless cap rail
  addBox(platGroup, mPlatStainless, 0, 0.72, -1.68, PLAT_LEN - 0.8, 0.12, 0.11);   // Stainless bottom threshold curb
  addBox(platGroup, mWhiteClad,     0, 1.34, -1.655, PLAT_LEN - 1.2, 0.035, 0.012); // Crisp translucent frosted safety line across glass gates!
  for (let px = -17.4; px <= 17.4; px += 1.45) {
    // Sturdy rectangular brushed-stainless gate stanchion posts + twin glass clamp brackets & swinging gate stiles (05/13.jpg!)
    addBox(platGroup, mPlatStainless, px,        1.34, -1.68, 0.085, 1.30, 0.095);
    addBox(platGroup, mPlatStainless, px + 0.10, 1.34, -1.68, 0.026, 1.18, 0.055);
    addBox(platGroup, mPlatStainless, px - 0.10, 1.34, -1.68, 0.026, 1.18, 0.055);
  }
  // Exposed dark-grey steel structural I-beam frame, vertical gusset ribs & recessed guide channel under boarding platform edge (05/13.jpg!)
  addBox(platGroup, mCharcoal,      0, 0.46, -1.46, PLAT_LEN - 0.4, 0.14, 0.24); // Top steel flange beam
  addBox(platGroup, mCharcoal,      0, 0.08, -1.46, PLAT_LEN - 0.4, 0.14, 0.24); // Lower steel channel
  addBox(platGroup, mAlumDark,      0, 0.27, -1.52, PLAT_LEN - 0.4, 0.34, 0.10); // Steel web face
  addCyl(platGroup, mPlatStainless, 0, 0.22, -1.40, 0.025, PLAT_LEN - 0.6, 0, PI * 0.5, true); // Trackside stainless conduit
  for (let gx = -16.5; gx <= 16.5; gx += 1.85) {
    addBox(platGroup, mCharcoal, gx, 0.27, -1.44, 0.09, 0.48, 0.24);
  }
  // Yellow-capped guide roller brackets & twin dark rubber circular rollers along NW under-platform frame (05/13.jpg!)
  for (const bx of [-13.0, -6.2, 0.6, 7.4, 13.8]) {
    addBox(platGroup, mYellowEdge,    bx, 0.50, -1.36, 1.28, 0.095, 0.16);
    addCyl(platGroup, mCharcoal,      bx - 0.30, 0.31, -1.35, 0.15, 0.18, PI * 0.5, 0, true);
    addCyl(platGroup, mCharcoal,      bx + 0.30, 0.31, -1.35, 0.15, 0.18, PI * 0.5, 0, true);
    addCyl(platGroup, mPlatStainless, bx - 0.30, 0.31, -1.25, 0.06, 0.04, PI * 0.5, 0, true);
    addCyl(platGroup, mPlatStainless, bx + 0.30, 0.31, -1.25, 0.06, 0.04, PI * 0.5, 0, true);
  }
  // Linear stainless floor drain grille seated flush in its dedicated slot at z=+5.11 (+5.015..+5.205, ZERO overlap with mTilePlat!)
  addBox(platGroup, mPlatStainless, 0, 0.32, 5.11, PLAT_LEN, 0.64, 0.19);

  // NE track head transparent stainless-framed glass viewing balustrade & twin hydraulic buffers (12.jpg!)
  addBox(platGroup, mGateGlass,     17.3, 1.22, 0, 0.04, 1.16, 3.2);
  addBox(platGroup, mPlatStainless, 17.3, 1.82, 0, 0.08, 0.055, 3.25);
  addBox(platGroup, mPlatStainless, 17.3, 0.72, 0, 0.14, 0.14, 3.28);
  addBox(platGroup, mCharcoal,      16.8, 0.48, -0.76, 1.15, 0.58, 0.36);
  addBox(platGroup, mCharcoal,      16.8, 0.48,  0.76, 1.15, 0.58, 0.36);

  // OPEN SLEEK LOW SAFETY BALUSTRADE along SE alighting edge (1.06 m high ONLY — upper 2.8 m WIDE OPEN to sunlit hillside greenery! 05/13.jpg!)
  addBox(platGroup, mConcrete, 0, 0.72, 5.46, PLAT_LEN + 0.4, 0.18, 0.24);
  for (let rx = -17.8; rx <= 17.8; rx += 0.36) {
    addBox(platGroup, mBronzeGrate, rx, 1.26, 5.46, 0.024, 0.96, 0.032);
  }
  addBox(platGroup, mBronzeGrate, 0, 1.74, 5.46, PLAT_LEN + 0.4, 0.055, 0.075);
  addBox(platGroup, mBronzeGrate, 0, 1.24, 5.46, PLAT_LEN + 0.4, 0.036, 0.055);

  // Continuous Cotton Tree Drive Flyover close-up details (skip underside ribs over platform span tm 0.07..0.62 where platOverheadGroup forms the sealed longitudinal canopy!)
  for (const seg of flySegData) {
    const {sg, len, deckW, tm} = seg;
    if (tm < 0.07 || tm > 0.91) continue; // Keep metal rails & girders inside opaque flyover span (feathered ends stay clean!)
    if (tm >= 0.62) {
      for (let rz = -4.8; rz <= 4.85; rz += 1.05) {
        addBox(sg, mFlyConcrete, 0, -0.78, rz, len + 0.18, 0.28, 0.18);
      }
    }
    for (const pz of [-deckW * 0.5 + 0.22, deckW * 0.5 - 0.22]) {
      addBox(sg, mSteelRail, 0, 1.12, pz, len + 0.30, 0.055, 0.07);
      addBox(sg, mSteelRail, 0, 0.96, pz, 0.06, 0.36, 0.06);
    }
    if (Math.round(tm * 36) % 2 === 0) {
      addBox(sg, mWhiteClad, 0, 0.115, 0.0, len * 0.55, 0.016, 0.14);
    }
  }

  // =========================================================================
  // 10. BLENDER ASSETS #4 & #5: 6TH-GENERATION 2-CAR PEAK TRAM (CWA 2022)
  //     SEATED SMOOTHLY ALONG UNIFORM 7.3 DEG PLATFORM GRADE — ZERO V-KINK!
  // =========================================================================
  const carShellGeo = window.peakTramCarShell(T);
  const carRoofGeo = window.peakTramRoofVault(T);
  const carShellInst = new T.InstancedMesh(carShellGeo, mTramGreen, 2);
  const carRoofInst = new T.InstancedMesh(carRoofGeo, mTramRoof, 2);

  // Dedicated dark reflective solar smoked-glass material for twin segmented roof skylights (09.jpg!)
  const mTramSkyGlass = new T.MeshStandardMaterial({color: "#0b161e", roughness: 0.08, metalness: 0.45, side: T.DoubleSide});
  hk.shader(mTramSkyGlass, "pt-tram-skyglass-v1", `
    vec3 sn = normalize(inverseTransformDirection(normal, viewMatrix));
    vec3 ray = isOrthographic ? -vec3(viewMatrix[0][2], viewMatrix[1][2], viewMatrix[2][2]) : normalize(hkWorld - cameraPosition);
    vec3 r = reflect(ray, sn);
    float fres = pow(1. - clamp(abs(dot(sn, ray)), 0., 1.), 2.4);
    vec3 sky = ptSampleSky(r, 0.35) * vec3(.48, .62, .74);
    outgoingLight = mix(vec3(.02, .04, .06), sky, clamp(.22 + .58 * fres, 0., .82) * hkStrength);
  `, {hkStrength: hk.strength, ptSky: skyUniform}, GLSL_SKY_FN + "uniform float hkStrength;");

  // Curved 3-pane wraparound front windshield glass matching rounded tram-car.py nose contour (08/09.jpg!)
  function makeCurvedWindshieldGeo() {
    const steps = 20, W = 1.24, z0 = 1.46, z1 = 2.84;
    const verts = [], indices = [];
    for (let k = 0; k <= steps; k++) {
      const y = -W + (2 * W) * (k / steps);
      const yn = Math.max(-1, Math.min(1, y / W));
      const x = 7.42 + 0.59 * Math.pow(Math.max(0, 1 - Math.pow(Math.abs(yn), 2.15)), 0.58);
      // Note: Blender (x, y, z) -> Three.js (x, z, -y) in our car local coordinates!
      verts.push(x, z0, -y, x, z1, -y);
    }
    for (let k = 0; k < steps; k++) {
      const a = k * 2, b = a + 1, c = a + 2, d = a + 3;
      indices.push(a, c, d, a, d, b);
    }
    const g = new T.BufferGeometry();
    g.setAttribute("position", new T.Float32BufferAttribute(verts, 3));
    g.setIndex(indices);
    g.computeVertexNormals();
    return g;
  }
  const curvedWindshieldGeo = makeCurvedWindshieldGeo();

  // Both cars seated smoothly on s in [0.0 .. 40.0] uniform platform grade (ZERO V-kink!)
  // Leaves 8.0 m open foreground at NE end so platform view showcases BOTH Car 1 & long right glass boarding safety gates (05/08/12/13.jpg!)
  const carSpecs = [
    {s: 16.0, reverse: false}, // Downhill car nose at s=7.9 m facing NE viewing railing (08/12/13.jpg!)
    {s: 32.7, reverse: true},  // Uphill car nose at s=40.8 m emerging cleanly at sunlit SW platform mouth (09.jpg!)
  ];
  carSpecs.forEach((cs, idx) => {
    const cg = new T.Group();
    placeOnTrack(cg, cs.s, 0, 0.14, cs.reverse);
    cg.updateMatrix();
    carShellInst.setMatrixAt(idx, cg.matrix);
    carRoofInst.setMatrixAt(idx, cg.matrix);
    gTram.add(cg);

    // Wide dark reflective segmented panoramic roof skylights (8 dark bays per side contrasting crisply with cream spine: 09.jpg!)
    addBox(cg, mTramSkyGlass, -0.60, 3.36, -0.76, 14.9, 0.045, 0.84, 0,  0.29, 0);
    addBox(cg, mTramSkyGlass, -0.60, 3.36,  0.76, 14.9, 0.045, 0.84, 0, -0.29, 0);
    for (const hxPod of [-4.2, 1.8]) {
      addBox(cg, mAlumDark, hxPod, 3.55, 0, 2.1, 0.10, 0.50);
    }

    // Crystal-clear side panoramic glazing + smooth curved wraparound 3-pane front windshield glass
    addBox(cg, mTramGlass, -0.30, 2.15, -1.23, 15.1, 1.38, 0.03);
    addBox(cg, mTramGlass, -0.30, 2.15,  1.23, 15.1, 1.38, 0.03);
    cg.add(new T.Mesh(curvedWindshieldGeo, mTramGlass));

    // Warm honey-oak interior window frame trim visible right inside glass (08/12.jpg!)
    for (const side of [-1, 1]) {
      addBox(cg, mSeatWood, -0.30, 1.48, side * 1.15, 15.1, 0.07, 0.06);
      addBox(cg, mSeatWood, -0.30, 2.82, side * 1.15, 15.1, 0.07, 0.06);
      for (const px of [-6.46, -4.98, -3.50, -2.02, 2.82, 4.34, 5.82]) {
        addBox(cg, mSeatWood, px, 2.15, side * 1.15, 0.07, 1.30, 0.06);
      }
    }
    // Front cab driver's console & dual-arm windscreen wiper (08/09.jpg!)
    addBox(cg, mCharcoal, 7.35, 1.24, 0.0, 0.65, 0.50, 1.88);
    addBox(cg, mCharcoal, 8.01, 1.86, -0.64, 0.03, 0.88, 0.03, 0, 0.28, 0);
    addBox(cg, mCharcoal, 8.01, 1.86, -0.56, 0.025, 0.82, 0.025, 0, 0.28, 0);

    // Twin iconic thin gold livery pinstripes + verified gold "山頂纜車 PEAK TRAMWAYS" lettering (clean clearance -> ZERO flicker! 12.jpg!)
    for (const side of [-1, 1]) {
      addBox(cg, mGoldTrim, -0.30, 0.62, side * 1.326, 15.4, 0.045, 0.018);
      addBox(cg, mGoldTrim, -0.30, 3.00, side * 1.322, 15.4, 0.042, 0.018);
      hk.lettering(cg, "山頂纜車  PEAK TRAMWAYS", 2.8, 0.28, 2.0, 1.04, side * 1.330, side > 0 ? 0 : PI, "#dfbe68", "Georgia");
    }
    addBox(cg, mGoldTrim, 8.055, 0.62, 0, 0.04, 0.045, 1.85);

    // Three circular chrome-rimmed front nose lamps (center warm headlight + emerald-green signal + marker: 08/09.jpg!)
    addCyl(cg, mChrome,         8.04, 1.00,  0.00, 0.14, 0.09, 0, PI * 0.5);
    addCyl(cg, mTramHeadGlow,   8.08, 1.00,  0.00, 0.105, 0.04, 0, PI * 0.5);
    addCyl(cg, mChrome,         7.96, 1.00, -0.44, 0.095, 0.09, 0, PI * 0.5);
    addCyl(cg, idx === 0 ? mTramGreenLight : mTramHeadGlow, 8.00, 1.00, -0.44, 0.070, 0.04, 0, PI * 0.5);
    addCyl(cg, mChrome,         7.96, 1.00,  0.44, 0.095, 0.09, 0, PI * 0.5);
    addCyl(cg, mTramHeadGlow,   8.00, 1.00,  0.44, 0.070, 0.04, 0, PI * 0.5);

    // Matte-grey steel front buffer beam + twin circular rubber shock buffers (08/09.jpg!)
    addBox(cg, mAlumDark, 7.82, 0.44, 0.0, 0.24, 0.34, 2.24);
    addCyl(cg, mCharcoal, 7.96, 0.44, -0.72, 0.22, 0.22, 0, PI * 0.5);
    addCyl(cg, mCharcoal, 7.96, 0.44,  0.72, 0.22, 0.22, 0, PI * 0.5);

    // Detailed steel bogies (sideframes, axles & flanged steel wheels on 1,520 mm rails)
    for (const bx of [-4.8, 4.6]) {
      addBox(cg, mCharcoal, bx, 0.26, -0.92, 2.65, 0.24, 0.16);
      addBox(cg, mCharcoal, bx, 0.26,  0.92, 2.65, 0.24, 0.16);
      addBox(cg, mCharcoal, bx, 0.30,  0.00, 0.72, 0.20, 1.88);
      for (const ax of [-0.78, 0.78]) {
        addCyl(cg, mSteelRail, bx + ax, 0.22, -0.76, 0.30, 0.11, PI * 0.5, 0);
        addCyl(cg, mSteelRail, bx + ax, 0.22,  0.76, 0.30, 0.11, PI * 0.5, 0);
        addCyl(cg, mCharcoal,  bx + ax, 0.22,  0.00, 0.065, 1.64, PI * 0.5, 0);
      }
    }

    // Authentic warm slatted wooden passenger benches + vertical brushed-stainless grab poles (08/12.jpg!)
    for (let sx = -6.8; sx <= 6.2; sx += 1.05) {
      if (sx > -0.4 && sx < 1.2) continue;
      addBox(cg, mSeatWood, sx, 0.92, -0.72, 0.46, 0.10, 0.84);
      addBox(cg, mSeatWood, sx - 0.20, 1.32, -0.72, 0.09, 0.72, 0.84);
      addBox(cg, mSeatWood, sx, 0.92,  0.62, 0.46, 0.10, 1.04);
      addBox(cg, mSeatWood, sx - 0.20, 1.32,  0.62, 0.09, 0.72, 1.04);
    }
    for (const px of [-5.2, -2.2, 0.4, 3.0, 5.4]) {
      addCyl(cg, mSteelRail, px, 1.82, -0.18, 0.022, 2.45, 0, 0, true);
    }
    addBox(cg, mWarmGlow, -0.4, 3.04, 0, 14.2, 0.06, 0.42);
  });
  carShellInst.instanceMatrix.needsUpdate = true;
  carRoofInst.instanceMatrix.needsUpdate = true;
  gTram.add(carShellInst);
  gTram.add(carRoofInst);

  // Dark pleated rubber articulation bellows bridging Car 1 & Car 2 cleanly at s = 22.95 m (ZERO kink!)
  const jointG = new T.Group();
  placeOnTrack(jointG, 22.95, 0, 0.14, false);
  gTram.add(jointG);
  for (let r = -0.32; r <= 0.32; r += 0.16) {
    addBox(jointG, mCharcoal, r, 1.92, 0, 0.11, 2.74, 2.38);
  }

  // =========================================================================
  // 11. DETAILED FUNICULAR TRACK, TURQUOISE PULLEYS, MESH FENCE & CONDUITS (09.jpg!)
  // =========================================================================
  // Closely spaced concrete rail sleepers (every 0.78 m) with weathered iron baseplates & rail clips
  for (let s = 1.0; s <= S_MAX - 0.5; s += 0.78) {
    const slG = new T.Group();
    placeOnTrack(slG, s, 0, 0, false);
    gTrack.add(slG);
    addBox(slG, mDarkStone, 0, -0.02, 0, 0.24, 0.11, 2.24);
    addBox(slG, mRailWeb,   0,  0.04, -0.76, 0.24, 0.05, 0.24);
    addBox(slG, mRailWeb,   0,  0.04,  0.76, 0.24, 0.05, 0.24);
  }

  // Dense iconic turquoise-green painted steel haulage cable pulley assemblies along curved incline (09.jpg!)
  for (let s = 39.6; s <= S_MAX - 0.8; s += 1.08) {
    const pg = new T.Group();
    placeOnTrack(pg, s, 0, 0, false);
    gTrack.add(pg);
    addBox(pg, mPulleyTeal, 0, 0.04, 0.00, 0.42, 0.06, 0.64);
    addBox(pg, mPulleyTeal, 0, 0.21, -0.24, 0.36, 0.34, 0.09);
    addBox(pg, mPulleyTeal, 0, 0.21,  0.24, 0.36, 0.34, 0.09);
    addBox(pg, mPulleyTeal, 0, 0.35, -0.18, 0.30, 0.075, 0.18);
    addCyl(pg, mSteelRail,  0, 0.18,  0.00, 0.15, 0.24, PI * 0.5, 0, true);
    addCyl(pg, mCharcoal,   0, 0.18,  0.00, 0.04, 0.60, PI * 0.5, 0, true);
  }

  // Trackside structural steel wire-mesh fence & bundled electrical conduits (09.jpg!)
  const wireMeshTex = hk.canvas(128, 128, (c, w, h) => {
    c.clearRect(0, 0, w, h);
    c.strokeStyle = "rgba(32, 36, 40, 0.82)";
    c.lineWidth = 3;
    for (let x = 0; x <= w; x += 16) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, h); c.stroke(); }
    for (let y = 0; y <= h; y += 16) { c.beginPath(); c.moveTo(0, y); c.lineTo(w, y); c.stroke(); }
  });
  wireMeshTex.wrapS = wireMeshTex.wrapT = T.RepeatWrapping;
  wireMeshTex.repeat.set(3.5, 1.5);
  const mWireMesh = new T.MeshStandardMaterial({
    map: wireMeshTex, transparent: true, alphaTest: 0.18, side: T.DoubleSide, roughness: 0.54, metalness: 0.48,
  });

  for (let s = 38.2; s <= S_MAX; s += 2.1) {
    const rg = new T.Group();
    placeOnTrack(rg, s, 0, 0, false);
    gTrack.add(rg);
    if (s <= 66.5 && Math.round((s - 38.2) / 2.1) % 2 === 0) {
      addBox(rg, mConcrete, 0, -0.78, 0, 0.34, 0.58, 2.30);
    }
    for (const side of [-1, 1]) {
      addBox(rg, mCharcoal, 0, 0.85, side * 1.94, 0.065, 1.24, 0.065);
      if (s + 2.1 <= S_MAX) {
        addBox(rg, mCharcoal, -1.05, 1.44, side * 1.94, 2.16, 0.055, 0.065);
        addBox(rg, mCharcoal, -1.05, 0.90, side * 1.94, 2.16, 0.045, 0.055);
        addBox(rg, mCharcoal, -1.05, 0.36, side * 1.94, 2.16, 0.045, 0.055);
        const mp = new T.Mesh(new T.PlaneGeometry(2.08, 1.04), mWireMesh);
        mp.position.set(-1.05, 0.90, side * 1.94);
        rg.add(mp);
        if (side === 1) {
          addCyl(rg, mCharcoal, -1.05, 0.42, 1.78, 0.028, 2.16, 0, PI * 0.5, true);
          addCyl(rg, mCharcoal, -1.05, 0.50, 1.78, 0.028, 2.16, 0, PI * 0.5, true);
        }
      }
    }
  }

  // Trackside galvanized CCTV / signal mast & junction cabinets on left foreground looking NE down incline (09.jpg left!)
  {
    const cg = new T.Group();
    placeOnTrack(cg, 44.2, -2.05, 0.25, false);
    gTrack.add(cg);
    addCyl(cg, mSteelRail, 0, 1.45, 0, 0.065, 2.90, 0, 0, true);
    addBox(cg, mAlumDark,  0.14, 1.25, 0.0, 0.28, 0.44, 0.34);
    addBox(cg, mWhiteClad, 0.12, 0.72, 0.0, 0.26, 0.30, 0.28);
    addCyl(cg, mWhiteClad, 0.28, 2.68, 0.0, 0.14, 0.24, 0, 0, true);
  }

  // =========================================================================
  // 12. DENSE LUSH SUBTROPICAL HILLSIDE, CASCADING PORTAL GRASSES & BOUGAINVILLEA
  //     VIA HK_PROPS.garden! Strictly capped < 19.2 m -> terrain 0/0!
  // =========================================================================
  const gd = window.HK_PROPS.garden({group: gHill, seed: "peak-tram-hillside"});

  // 12A. Lush Entrance Portal Terrace Planting tracking the smoothly rising portal roofline (4.68 -> 6.90 -> 7.85 m! 02/06/10/11/16.jpg!)
  gd.broadleaf(62.2, 5.25,  5.6, 4.4, {kind: "airy",  spread: 3.3, stems: 2, seed: 11});
  gd.broadleaf(64.4, 5.95,  2.6, 4.8, {kind: "airy",  spread: 3.5, stems: 2, seed: 12});
  gd.broadleaf(66.4, 7.15, -0.4, 4.4, {kind: "olive", spread: 3.2, stems: 2, seed: 13});
  // Lush low rounded evergreen shrub cushion backing the cascading grasses along the smoothly rising curved granite portal crest (02/10.jpg!)
  for (let i = 0; i < 6; i++) {
    const a = -1.16 + i * 0.34;
    const tRise = Math.max(0, Math.min(1, (a + 1.38) / 1.94));
    const crestY = 4.68 + 2.22 * Math.pow(tRise, 2.6);
    const lx = 7.12 * Math.sin(a), lz = 7.12 * Math.cos(a) - 5.20;
    const pW = new T.Vector3(lx, crestY, lz).applyAxisAngle(new T.Vector3(0, 1, 0), PI * 0.5 + SJB_RY).add(new T.Vector3(64.18, 0, 4.81));
    gd.broadleaf(pW.x, pW.y - 0.16, pW.z, 1.55 + (i % 2) * 0.35, {kind: "shrub", spread: 1.95, stems: 2, seed: 70 + i});
  }
  // Feathery ornamental grasses nestled naturally atop the smoothly rising curved rough-chiselled stone portal crest (02/10.jpg!)
  for (let i = 0; i < 14; i++) {
    const a = -1.24 + (i / 13) * 1.80;
    const tRise = Math.max(0, Math.min(1, (a + 1.38) / 1.94));
    const crestY = 4.68 + 2.22 * Math.pow(tRise, 2.6);
    const lx = 7.52 * Math.sin(a), lz = 7.52 * Math.cos(a) - 5.20;
    const pW = new T.Vector3(lx, crestY, lz).applyAxisAngle(new T.Vector3(0, 1, 0), PI * 0.5 + SJB_RY).add(new T.Vector3(64.18, 0, 4.81));
    gd.clump(pW.x, pW.y - 0.04, pW.z, "grass", 0.72 + (i % 3) * 0.16, {count: 4, wide: 1.05, seed: 100 + i});
  }
  // Dense manicured dark-green rounded shrubs seated STRICTLY ATOP the retaining wall crest centerline (ZERO foliage piercing EITHER the SE plaza wall in 10/16.jpg OR the NW Garden Rd wall in 06.jpg, and ZERO twigs near bottom-right stepped stone corner!)
  gd.broadleaf(67.8, 7.45, -2.35, 3.6, {kind: "shrub", spread: 2.6, stems: 3, seed: 19});
  gd.broadleaf(70.6, 6.60, -3.10, 3.4, {kind: "shrub", spread: 2.5, stems: 3, seed: 20});
  gd.broadleaf(73.4, 5.70, -3.55, 3.6, {kind: "shrub", spread: 2.7, stems: 3, seed: 21});
  gd.broadleaf(76.0, 4.85, -3.75, 3.9, {kind: "big",   spread: 2.8, stems: 2, seed: 22});
  gd.broadleaf(78.5, 3.85, -3.50, 3.1, {kind: "shrub", spread: 2.4, stems: 3, seed: 23});
  gd.broadleaf(80.1, 3.05, -3.10, 2.2, {kind: "shrub", spread: 1.9, stems: 2, seed: 24});

  // 12B. DENSE MULTI-LAYERED SUBTROPICAL HILLSIDE FOREST COVERING THE ENTIRE SLOPE + OPEN SE PLATFORM HILLSIDE GREENERY (04/05/09/13.jpg!)
  // Every tree strictly rooted in sampleHill(s, dz) or ground beside platform SE flank and capped <= 18.0 m -> terrain 0/0!
  for (const [sp, dz, hWant, kind, seed] of [
    [14.0, 9.8, 12.2, "big",     811],
    [20.5, 9.5, 13.0, "feather", 812],
    [26.5, 9.2, 13.6, "big",     813],
    [32.5, 8.8, 13.8, "olive",   814],
    [17.0, 7.6,  9.8, "shrub",   815],
    [24.0, 7.5, 10.6, "airy",    816],
    [30.5, 7.4, 11.2, "shrub",   817],
  ]) {
    const tp = sampleTrack(sp);
    const gx = tp.x + tp.rx * dz, gz = tp.z + tp.rz * dz;
    gd.broadleaf(gx, -0.05, gz, Math.min(hWant, 17.5), {kind, spread: 5.4, stems: 2, seed});
  }
  const hillsidePlants = [
    // NW wooded slope behind viaduct & platform
    [35.0, -7.8, 5.8, "big",     5.0, 2],
    [40.0, -8.2, 5.8, "feather", 4.8, 2],
    [45.5, -7.8, 5.4, "big",     4.8, 2],
    [51.0, -7.8, 5.2, "olive",   4.6, 2],
    [56.5, -7.6, 5.0, "big",     4.6, 2],
    [62.0, -7.4, 4.8, "feather", 4.4, 1],
    [66.8, -6.6, 4.5, "big",     4.4, 2],
    [68.8, -4.8, 4.2, "shrub",   4.2, 3],
    [38.5, -4.4, 4.6, "airy",    3.8, 2],
    [44.5, -4.4, 4.4, "shrub",   3.6, 2],
    [50.5, -4.6, 4.2, "feather", 3.8, 1],
    [56.5, -4.6, 4.0, "shrub",   3.6, 2],
    [62.5, -4.6, 3.8, "olive",   3.6, 2],
    [67.2, -3.8, 3.6, "shrub",   3.4, 2],
    // SE lush hillside canopy blanketing slope below & beside viaduct (09.jpg left & right!)
    [37.0,  7.6, 5.8, "big",     4.8, 2],
    [42.5,  7.8, 5.6, "feather", 4.6, 2],
    [48.5,  7.8, 5.4, "big",     4.8, 2],
    [54.5,  7.6, 5.2, "olive",   4.6, 2],
    [60.5,  7.4, 5.0, "big",     4.6, 2],
    [66.0,  6.8, 4.8, "feather", 4.6, 2],
    [68.4,  5.2, 4.4, "shrub",   4.2, 3],
    [39.5,  4.4, 4.0, "shrub",   3.6, 2],
    [46.0,  4.5, 4.0, "big",     3.8, 2],
    [52.5,  4.6, 3.8, "shrub",   3.6, 2],
    [59.0,  4.6, 3.8, "olive",   3.6, 2],
    [65.5,  4.5, 3.6, "shrub",   3.6, 2],
    // Under-viaduct lush shade shrubs tucked outside track slab so zero leaves poke through rails!
    [44.0,  2.4, 2.5, "shrub",   3.2, 3],
    [52.0, -2.4, 2.4, "shrub",   3.2, 3],
    [60.0,  2.4, 2.4, "shrub",   3.2, 3],
    [67.2, -2.2, 2.8, "shrub",   3.4, 3],
    [68.6,  2.2, 2.8, "shrub",   3.4, 3],
  ];
  hillsidePlants.forEach(([s, dz, hWant, kind, sp, stems], idx) => {
    const hp = sampleHill(s, dz);
    const h = Math.max(2.2, Math.min(hWant, 18.0 - hp.y));
    gd.broadleaf(hp.x, hp.y - 0.12, hp.z, h, {kind, spread: sp, stems, seed: 200 + idx});
  });

  // Subtropical tree-ferns & lush broad ground ferns carpeting the shaded slope & viaduct pier bases (09.jpg!)
  const fernSpots = [
    [36.5, -4.8, 1.45, 1.2], [41.5, -5.0, 1.50, 1.5], [47.0, -4.8, 1.45, 1.4],
    [53.0, -5.2, 1.40, 1.2], [59.0, -5.2, 1.35, 1.0], [65.0, -4.8, 1.30, 0.9],
    [37.5,  5.0, 1.40, 0.8], [43.0,  4.8, 1.45, 1.1], [48.5,  5.2, 1.50, 1.3],
    [54.5,  5.4, 1.40, 1.0], [60.5,  5.4, 1.35, 0.8], [65.5,  5.0, 1.30, 0.6],
    [46.5,  1.2, 1.35, 0.0], [55.0, -1.2, 1.35, 0.0], [63.0,  1.0, 1.30, 0.0],
    [67.8, -2.5, 1.35, 0.6], [67.8,  2.5, 1.35, 0.6],
  ];
  fernSpots.forEach(([s, dz, sz, trk], idx) => {
    const hp = sampleHill(s, dz);
    gd.fern(hp.x, hp.y - 0.04, hp.z, sz, {fronds: 12, trunk: trk, seed: 300 + idx});
  });

  // Dense lush hillside understorey grass & broad-leaf fern drifts clothing the upper slope cleanly inward of the SW fade!
  for (let i = 0; i < 36; i++) {
    const s = 33.0 + (i * 1.08) % 34.5;
    const dz = (i % 2 === 0 ? 1 : -1) * (2.6 + (i * 1.9) % 7.4);
    const hp = sampleHill(s, dz);
    gd.clump(hp.x, hp.y + 0.02, hp.z, i % 3 === 0 ? "big" : "grass", 1.10 + (i % 3) * 0.28, {count: 5, wide: 1.5, seed: 400 + i});
  }

  // ABUNDANT CASCADING PINK-MAGENTA BOUGAINVILLEA HEDGES flanking BOTH sides of the trackside wire-mesh fence (09.jpg!)
  const bougainSpots = [
    [40.4, -3.1], [43.2, -3.1], [46.2, -3.2], [49.4, -3.2], [53.0, -3.3], [57.0, -3.3],
    [40.2,  3.0], [43.4,  3.1], [46.8,  3.2], [50.4,  3.2], [54.2,  3.3], [58.2,  3.4], [62.0, 3.4],
  ];
  bougainSpots.forEach(([s, dz], idx) => {
    const tp = sampleTrack(s);
    const bx = tp.x + tp.rx * dz;
    const bz = tp.z + tp.rz * dz;
    // Rooted just outside track curb spilling luxuriantly up over the wire-mesh fence height (09.jpg right side!)
    const by = Math.min(tp.y - 0.35, 17.5);
    const hMax = Math.max(1.6, Math.min(2.3, 18.8 - by));
    gd.broadleaf(bx, by - 0.45, bz, hMax, {kind: "shrub", spread: 2.35, stems: 2, seed: 500 + idx});
    for (let k = 0; k < 7; k++) {
      const a = k * 0.95 + idx * 0.7;
      const rad = 0.28 + (k % 3) * 0.35;
      gd.clump(
        bx + Math.cos(a) * rad,
        by + 0.55 + (k % 3) * 0.32,
        bz + Math.sin(a) * rad,
        "white",
        0.78,
        {count: 4, wide: 1.35, tint: [1.72, 0.40, 0.90], seed: 600 + idx * 10 + k}
      );
    }
  });

  // Commit all HK_PROPS.garden foliage & woody stems into two crisp batched meshes!
  gd.plant("hillside");

  // =========================================================================
  // 13. SHARED REALISTIC HK_PROPS.weather ON CONCRETE, MASONRY & PAVEMENTS
  //     (Applied after all geometry & custom shaders; finishWeather() runs after flushBatches()!)
  // =========================================================================
  const aged = window.HK_PROPS && window.HK_PROPS.weather ? window.HK_PROPS.weather({hk, ground: 0, seed: "peak-tram"}) : null;
  if (aged) {
    aged(mAlum,          "paint",    {runs: 0.08, foot: 0.0,  broad: 0.03, patch: 0.01, hold: 0.0});
    aged(mConcrete,      "concrete", {runs: 0.42, foot: 0.36, broad: 0.10, patch: 0.04});
    aged(mFlyConcrete,   "concrete", {runs: 0.36, foot: 0.20, broad: 0.08, patch: 0.04});
    aged(mGraniteSteps,  "stone",    {runs: 0.22, foot: 0.28, broad: 0.06});
    aged(mRetainWall,    "stone",    {runs: 0.24, foot: 0.30, broad: 0.06});
    aged(mDarkStone,     "stone",    {runs: 0.18, foot: 0.24, broad: 0.05});
    aged(mWhiteClad,     "paint",    {runs: 0.12, foot: 0.16, broad: 0.04, patch: 0.01});
    aged(mWhiteSoffit,   "paint",    {runs: 0.08, foot: 0.0,  broad: 0.03, patch: 0.0});
    aged(mOakWood,       "timber",   {runs: 0.0,  foot: 0.12, bleach: 0.05, broad: 0.04});
    aged(plazaPavingMat, "stone",    {runs: 0.0,  foot: 0.0,  broad: 0.05, top: 0.16});
    aged(hkBrickMat,     "brick",    {runs: 0.0,  salt: 0.08, foot: 0.0,   broad: 0.08, top: 0.24});
  }

  return {
    finishWeather() {
      if (aged) aged.finish(root);
    },
    setNight(isNight) {
      ptNight.value = isNight ? 1.0 : 0.0;
      mBronzeEye.emissiveIntensity = isNight ? 1.95 : 0.0;
    },
  };
};
