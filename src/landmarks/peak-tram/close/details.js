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
    T, hk, rand, detail,
    gTower, gPortal, gEye, gTravelator, gPlatform, gTram, gTrack, gPlaza, gRoads, gHill, gNight,
    sjbRoot, portalRoot, travGroup, platGroup, flySpan, flySegData,
    islMesh, brMesh, nwWalkMesh, tramwayApron, gardenRoad,
    addBox, addCyl, pushInst, sampleTrack, placeOnTrack, sampleHill,
    SJB_CX, SJB_CZ, SJB_RY, SJB_L, SJB_W, SJB_R, SJB_Y_PODIUM, SJB_Y_LOBBY, SJB_Y_SHAFT0, SJB_FLOORS, SJB_FH, SJB_Y_CROWN0, SJB_Y_TOP,
    EYE_X, EYE_Z, EYE_Y0, PLAT_LEN, S_MAX,
    mAlum, mAlumDark, mChrome, mSplitGranite, mDarkStone, mGraniteSteps, mPlazaGrey, mWalkFade,
    mConcrete, mFlyConcrete, mFlyAsphalt, mRoadFade, mWhiteClad, mWhiteSoffit, mOakWood, mSeatWood, mTilePlat, mYellowEdge,
    mRedBooth, mDarkInterior, mBronzeEye, mTramGreen, mTramRoof, mGoldTrim, mCharcoal, mBronzeGrate, mSteelRail, mRailWeb,
    mPulleyTeal, mPoolWater, mHillSoil, mRetainWall,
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

  // 1F. RUGGED ROUGH-CHISELLED SPLIT-FACE ROCK & IRREGULAR MEGALITHIC GRANITE SHADER (02.jpg, 07.jpg, 11.jpg, eye-near 47 deg!)
  // Replaces flat uniform brick grids with jagged rough-hewn rock cleavage facets, bold diagonal Voronoi megalith joints on the right cheek,
  // and deep shadowed chiseled stone courses across the 3 curved Blender-sculpted bands!
  const GLSL_VORONOI_ROCK = GLSL_SMOOTH + `
    vec3 ptRockVoronoi(vec2 p, float shearX, float shearY) {
      vec2 sp = vec2(p.x + p.y * shearX, p.y - p.x * shearY);
      vec2 i0 = floor(sp);
      float d1 = 8.0, d2 = 8.0, id = 0.0;
      for (int dx = -1; dx <= 1; dx++) {
        for (int dy = -1; dy <= 1; dy++) {
          vec2 c = i0 + vec2(float(dx), float(dy));
          vec2 o = vec2(ptHash(c + vec2(3.1, 7.7)), ptHash(c + vec2(17.3, 2.9)));
          vec2 r = c + 0.16 + 0.68 * o - sp;
          float d = length(r);
          if (d < d1) { d2 = d1; d1 = d; id = ptHash(c + vec2(29.1, 11.3)); }
          else if (d < d2) { d2 = d; }
        }
      }
      return vec3(d2 - d1, id, d1);
    }
    float ptCleftH(vec2 p, float id) {
      vec2 q = p + vec2(id * 7.3, id * 4.1);
      // Sharp faceted cleaved rock strata ridges (abs(v - 0.5) forms crisp chiseled stone ridges!)
      float r1 = 1.0 - abs(ptVal(vec2(q.x * 2.4 + q.y * 0.9, q.y * 4.6 - q.x * 0.6)) * 2.0 - 1.0);
      float r2 = 1.0 - abs(ptVal(q * vec2(6.5, 9.2) + vec2(3.1, 5.7)) * 2.0 - 1.0);
      float r3 = ptVal(q * 20.0);
      return r1 * 0.56 + r2 * 0.30 + r3 * 0.14;
    }
  `;
  function applySplitGraniteShader(material, key, toneScale, irregularMix) {
    hk.shader(material, key, `
      vec3 mn = normalize((hkLocal * vec4(inverseTransformDirection(normal, viewMatrix), 0.)).xyz);
      vec3 an = abs(mn);
      // Fixed SJB-aligned orthogonal triplanar UV (NEVER multiply hkPos by mn -> 0% swirl on chiseled cheek, 0% bevel UV stretch in 18-r5!)
      vec2 axFront = vec2(-0.3198, 0.9475);
      vec2 axFlank = vec2( 0.9475, 0.3198);
      vec2 p;
      if (an.y > 0.72) {
        p = vec2(dot(hkPos.xz, axFront), dot(hkPos.xz, axFlank));
      } else {
        float frontAlign = abs(dot(mn.xz, axFlank));
        float flankAlign = abs(dot(mn.xz, axFront));
        float uHoriz = (frontAlign >= flankAlign) ? dot(hkPos.xz, axFront) : dot(hkPos.xz, axFlank);
        p = vec2(uHoriz, hkPos.y);
      }
      float fw = max(length(fwidth(p)), 1e-4);
      float near = 1. - smoothstep(.003, .055, fw);

      // Keep the 3 curved horizontal entrance bands clearly horizontal rough-chiselled courses (07.jpg!),
      // and apply large architectural split-face granite slabs + bold diagonal rock cleavage seams on the right battered cheek & planter wall (07/11/16.jpg!)
      float isRightRock = clamp(${irregularMix.toFixed(2)} + smoothstep(66.4, 68.5, hkPos.x), 0.0, 1.0);
      isRightRock = max(isRightRock, smoothstep(2.4, -0.4, hkPos.z) * smoothstep(63.2, 65.8, hkPos.x));
      // Keep signage band (z > 2.2, y > 3.0) strictly horizontal rough-chiselled stone courses so curved tiers read cleanly!
      isRightRock *= (1.0 - smoothstep(2.0, 3.6, hkPos.z) * smoothstep(2.9, 3.3, hkPos.y));

      // Mode A: Rough-chiselled horizontal stone courses (07.jpg top 3 curved bands & NW stairs retaining wall!)
      float cH = 0.44;
      float row = floor(p.y / cH);
      float rowV = fract(p.y / cH);
      float stag = mod(row, 2.0) * 0.46 + ptHash(vec2(row, 4.1)) * 0.32;
      float colW = 0.86 + 0.36 * ptHash(vec2(row, 11.7));
      float colU = p.x / colW + stag;
      float col = floor(colU);
      float colF = fract(colU);
      float idCourse = ptHash(vec2(col, row) + vec2(2.7, 9.3));
      float dCourse = min(min(colF, 1. - colF) * colW, min(rowV, 1. - rowV) * cH);
      float jointCourse = (1. - smoothstep(.003, .010 + fw * 1.15, dCourse)) * min(1., .018 / (fw + .004));

      // Mode B: Large architectural rough-chiselled granite ashlar slabs + crisp diagonal rock-cleavage joints (11.jpg right cheek & planter wall!)
      float cH2 = 0.68;
      float row2 = floor(p.y / cH2);
      float rowV2 = fract(p.y / cH2);
      float stag2 = mod(row2, 2.0) * 0.48 + ptHash(vec2(row2, 7.3)) * 0.28;
      float colW2 = 1.18 + 0.46 * ptHash(vec2(row2, 15.1));
      float colU2 = p.x / colW2 + stag2;
      float col2 = floor(colU2);
      float colF2 = fract(colU2);
      float idSlab = ptHash(vec2(col2, row2) + vec2(5.1, 13.7));
      float dSlab = min(min(colF2, 1. - colF2) * colW2, min(rowV2, 1. - rowV2) * cH2);
      float jointSlab = (1. - smoothstep(.004, .013 + fw * 1.15, dSlab)) * min(1., .022 / (fw + .004));
      // Natural sweeping diagonal architectural split-granite joints across the battered right cheek (11.jpg right side!)
      float wobble = 0.045 * (ptVal(p * 1.6) - 0.5);
      float dDiag1 = abs(fract((p.x * 0.19 - p.y * 0.34 + 0.22 + wobble)) - 0.5) * 2.55;
      float dDiag2 = abs(fract((p.x * 0.13 + p.y * 0.27 + 0.64 - wobble)) - 0.5) * 3.10;
      float jointDiag = (1. - smoothstep(.005, .016 + fw * 1.1, min(dDiag1, dDiag2))) * min(1., .022 / (fw + .005));
      float jointMega = max(jointSlab, jointDiag * 0.85);

      float slabId = mix(idCourse, idSlab, isRightRock);
      float joint = mix(jointCourse, jointMega, isRightRock);

      // Balanced natural split-face rough-chiselled granite relief (crisp chiseled texture without harsh chalky white cracks!)
      float eps = max(0.015, fw * 1.5);
      float h0 = ptCleftH(p, slabId);
      float hx = ptCleftH(p + vec2(eps, 0.0), slabId);
      float hy = ptCleftH(p + vec2(0.0, eps), slabId);
      vec2 grad = vec2(hx - h0, hy - h0) / eps;
      float reliefGain = mix(0.68, 0.72, isRightRock);
      float facetLight = clamp(1.0 + (grad.x * 0.16 + grad.y * 0.24) * reliefGain * (0.52 + 0.48 * near), 0.76, 1.22);
      float creviceAO = 0.86 + 0.20 * h0;
      float crystal = 1.0 + near * 0.11 * (ptVal(p * 48.0) - 0.5);
      float slabTone = 0.88 + 0.22 * slabId;
      float soffitShade = mix(1.0, 0.36, smoothstep(-0.22, -0.72, mn.y));
      float lum = dot(outgoingLight, vec3(.299, .587, .114));
      vec3 neutralStone = vec3(lum) * vec3(.97, .99, 1.02) * ${toneScale.toFixed(3)};
      vec3 colOut = neutralStone * slabTone * facetLight * creviceAO * crystal * soffitShade;
      colOut = mix(colOut, colOut * 0.34, joint * 0.88);
      outgoingLight = colOut;
    `, {}, GLSL_VORONOI_ROCK + "uniform mat4 hkLocal;");
  }
  applySplitGraniteShader(mSplitGranite, "pt-rough-granite-v6", 0.90, 0.0);
  applySplitGraniteShader(mRetainWall,   "pt-retain-granite-v6", 0.86, 0.85);

  // 1G. Plaza Fine Medium-Grey Granite Square-Sett Paving, Crisp Herringbone Red-Brick Sidewalk & Feathered Worn Asphalt (02/10/11/16.jpg!)
  const plazaPavingMat = st.paving(0x8e9398, [0.32, 0.32], 0.60);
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

  // 1I. SMOOTH HIGH-RES FEATHERED DARK VICTORIA PEAK TROPICAL HILLSIDE EARTH & MOSS SHADER
  // Respects RGBA vertex alpha so outer organic slope fringe dissolves seamlessly into dark basemap!
  hk.shader(mHillSoil, "pt-hillside-v4", `
    if (diffuseColor.a < 0.015) discard;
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
    vec3 rockCol = vec3(.19, .20, .18) * (.76 + .40 * rockH);
    float rockMask = (1. - smoothstep(.38, .72, upness)) * smoothstep(.25, .65, diffuseColor.a);
    vec3 blended = mix(slopeCol, rockCol, rockMask);
    float lum = clamp(dot(outgoingLight, vec3(.3, .55, .15)) / max(dot(diffuseColor.rgb, vec3(.3, .55, .15)), .04), .32, 1.32);
    outgoingLight = mix(outgoingLight * .40, blended * lum * 1.02, .92);
  `, {}, GLSL_SMOOTH + "uniform mat4 hkLocal;");

  // 1J. DEEP OBSIDIAN-BLACK MIRROR REFLECTING POOL SHADER (10.jpg, 16.jpg!)
  // Glossy jet-black wet mirror surface reflecting sky sheen & dark inverted silhouette of Eye of Infinity!
  hk.shader(mPoolWater, "pt-pool-water-v4", `
    vec3 n = normalize(inverseTransformDirection(normal, viewMatrix));
    vec3 ray = isOrthographic ? -vec3(viewMatrix[0][2], viewMatrix[1][2], viewMatrix[2][2]) : normalize(hkWorld - cameraPosition);
    vec2 p = hkPos.xz;
    float dEye = length(p - vec2(${EYE_X.toFixed(2)}, ${EYE_Z.toFixed(2)}));
    float ringRip = sin(dEye * 16.0) * exp(-dEye * 0.65) * 0.008;
    float windRip = (ptVal(p * 4.2) - 0.5) * 0.006;
    vec3 rn = normalize(n + vec3(ringRip + windRip, 0., -ringRip + windRip));
    vec3 r = reflect(ray, rn);
    float fres = pow(1. - clamp(abs(dot(rn, ray)), 0., 1.), 2.8);
    vec3 skyRefl = ptSampleSky(r, 0.25) * vec3(.48, .58, .68);
    float specGlint = pow(max(0., dot(r, normalize(vec3(.25, .62, .74)))), 24.0) * .32;
    vec3 mirrorCol = mix(vec3(.008, .012, .016), skyRefl * .58, smoothstep(-.05, .48, r.y)) + vec3(.55, .62, .68) * specGlint;
    // Deep inverted reflection silhouette of Eye of Infinity directly beneath sculpture entry point
    float eyeRefl = exp(-length((p - vec2(${(EYE_X - 0.25).toFixed(2)}, ${(EYE_Z + 0.35).toFixed(2)})) / vec2(2.5, 1.45)));
    mirrorCol *= 1.0 - 0.82 * eyeRefl;
    // Crisp dark obsidian water contrasting starkly with flush pale-grey granite ring (10.jpg, 16.jpg!)
    outgoingLight = mix(vec3(.004, .006, .010), mirrorCol, clamp(.14 + .52 * fres, 0., .62) * hkStrength);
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
  // Fine medium-grey 600x300 mm platform architectural porcelain tiles with subtle charcoal band & tactile guide ribs (05/12/13.jpg!)
  const tileTex = hk.canvas(1024, 1024, (c, w, h) => {
    c.fillStyle = "#8a8e92";
    c.fillRect(0, 0, w, h);
    const rh = 32, cw = 64;
    for (let y = 0; y < h; y += rh) {
      const inDarkBand = (y >= 320 && y < 416);
      for (let x = 0; x < w; x += cw) {
        const off = ((y / rh) % 2) * 32;
        const base = inDarkBand ? 92 : 138;
        const v = base + Math.floor((rand() - 0.5) * 14);
        c.fillStyle = `rgb(${v},${v + 1},${v + 2})`;
        c.fillRect((x + off) % w + 1, y + 1, cw - 2, rh - 2);
      }
    }
    // Subtle pale-grey directional tactile ribs near platform edge (05/12.jpg!)
    c.fillStyle = "rgba(182,184,182,0.52)";
    for (let x = 0; x < w; x += 18) {
      c.fillRect(x + 2, 704, 12, 26);
      c.fillRect(x + 2, 738, 12, 26);
    }
    c.strokeStyle = "rgba(48,52,56,0.34)";
    c.lineWidth = 1.5;
    for (let y = 0; y <= h; y += rh) {
      c.beginPath(); c.moveTo(0, y + 0.5); c.lineTo(w, y + 0.5); c.stroke();
    }
  });
  tileTex.wrapS = tileTex.wrapT = T.RepeatWrapping;
  tileTex.repeat.set(6, 1);
  mTilePlat.map = tileTex;
  mTilePlat.needsUpdate = true;

  // Soft pale natural honey-ash oak architectural boarding wall panels (toned down from orange: 05/13/14.jpg!)
  const oakTex = hk.canvas(1024, 1024, (c, w, h) => {
    c.fillStyle = "#d8be9e";
    c.fillRect(0, 0, w, h);
    for (let y = 0; y < h; y += 64) {
      const d = Math.floor((rand() - 0.5) * 12);
      c.fillStyle = `rgb(${216 + d},${190 + d},${158 + Math.floor(d * 0.8)})`;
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

  const eyeCoreRing = new T.Mesh(new T.TorusGeometry(0.42, 0.05, 8, 20), mEyeStarGlow);
  eyeCoreRing.position.set(EYE_X, EYE_Y0 + 4.70, EYE_Z);
  eyeCoreRing.scale.set(0.35, 3.2, 1.0);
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
      bevelEnabled: true,
      bevelThickness: 0.024,
      bevelSize: 0.018,
      bevelSegments: 1,
      curveSegments: 6,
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
  // High-DPI crisp raised metallic champagne-silver small-caps serif 'THE PEAK TRAM' + Songti '山頂纜車'
  // Floating cleanly 9 cm proud of the rugged 3D chiseled Tier 3 granite fascia with warm backlit halo (02/07/11.jpg!)
  const signArcTex = hk.canvas(2048, 256, (c, w, h) => {
    c.clearRect(0, 0, w, h);
    c.textBaseline = "middle";
    c.textAlign = "center";
    // Single fillText call per phrase so match.mjs captures exact "THE PEAK TRAM" & "山頂纜車" (02/07/11.jpg!)
    const drawText = (fill, stroke, blur, shadowCol, ox = 0, oy = 0) => {
      c.shadowColor = shadowCol;
      c.shadowBlur = blur;
      c.shadowOffsetX = ox;
      c.shadowOffsetY = oy;
      c.font = "700 116px Georgia, 'Times New Roman', serif";
      if (fill) { c.fillStyle = fill; c.fillText("THE PEAK TRAM", w * 0.365, h * 0.54); }
      if (stroke) { c.strokeStyle = stroke; c.lineWidth = 3; c.strokeText("THE PEAK TRAM", w * 0.365, h * 0.54); }
      c.font = "700 110px 'Noto Serif TC', 'Songti TC', 'PMingLiU', serif";
      if (fill) { c.fillStyle = fill; c.fillText("山頂纜車", w * 0.785, h * 0.52); }
      if (stroke) { c.strokeStyle = stroke; c.lineWidth = 3; c.strokeText("山頂纜車", w * 0.785, h * 0.52); }
    };
    drawText("rgba(255, 224, 152, 0.92)", null, 18, "rgba(255, 212, 128, 0.95)", 0, 0);
    drawText("rgba(22, 20, 18, 0.76)", null, 4, "rgba(0,0,0,0)", 5, 6);
    const grad = c.createLinearGradient(0, h * 0.2, 0, h * 0.85);
    grad.addColorStop(0, "#fffdf5");
    grad.addColorStop(0.55, "#ede4d0");
    grad.addColorStop(1, "#c8bea8");
    drawText(grad, "rgba(42, 38, 32, 0.55)", 0, "rgba(0,0,0,0)", 0, 0);
  });
  const signArcGeo = new T.CylinderGeometry(8.16, 8.16, 1.04, 48, 1, true, -0.58, 1.06);
  const signArcMat = new T.MeshBasicMaterial({map: signArcTex, transparent: true, depthWrite: false, toneMapped: false});
  const signArcMesh = new T.Mesh(signArcGeo, signArcMat);
  signArcMesh.position.set(0, 4.74, -5.20);
  portalRoot.add(signArcMesh);

  // Curved white-aluminum entrance ceiling ribbon baffles & continuous warm linear LED coves (07.jpg, 11.jpg, 15.jpg!)
  for (let i = 0; i < 8; i++) {
    const rad = 11.6 - i * 1.15;
    const ribGeo = new T.CylinderGeometry(rad, rad, 0.24, 24, 1, true, -0.44, 0.86);
    const ribMesh = new T.Mesh(ribGeo, mWhiteClad);
    ribMesh.position.set(-0.3, 3.08, -11.4);
    portalRoot.add(ribMesh);
    const coveGeo = new T.CylinderGeometry(rad - 0.16, rad - 0.16, 0.055, 24, 1, true, -0.40, 0.78);
    const coveMesh = new T.Mesh(coveGeo, mWarmGlow);
    coveMesh.position.set(-0.3, 2.98, -11.4);
    portalRoot.add(coveMesh);
  }
  // Fine dark-grey gridded lobby concourse floor inlay lines + tactile guide paving strip in front of haulage exhibit (07.jpg, 15.jpg!)
  for (const fx of [-3.2, -1.6, 0.0, 1.6, 3.2]) {
    addBox(portalRoot, granMat, fx, 0.105, -5.4, 0.06, 0.012, 10.6, 0.04);
  }

  // Crisp front-facing gold bilingual '售票處' & 'TICKETS' lettering on the enclosed red ticketing pavilion frieze (02/07/11.jpg!)
  const boothLabelG = new T.Group();
  boothLabelG.position.set(-3.55, 0, -1.85);
  boothLabelG.rotation.y = 0.28;
  portalRoot.add(boothLabelG);
  hk.lettering(boothLabelG, "售票處", 1.18, 0.34, -0.78, 2.76, 0.925, 0, "#ffe28a", "sans-serif");
  hk.lettering(boothLabelG, "TICKETS", 1.28, 0.34,  0.76, 2.76, 0.925, 0, "#ffe28a", "sans-serif");

  // 4 sleek dark bronze-charcoal entry queue totems with lit cream info headers & stainless stanchions (07.jpg, 11.jpg!)
  for (const qx of [-2.4, -0.8, 0.8, 2.4]) {
    addBox(portalRoot, mCharcoal, qx, 0.84, -0.5, 0.12, 1.68, 0.50);
    addBox(portalRoot, mWarmGlow, qx, 1.24, -0.24, 0.08, 0.42, 0.03);
    addCyl(portalRoot, mSteelRail, qx + 0.65, 0.46, -1.65, 0.022, 0.92, 0, 0, true);
  }

  // COMPLETE AUTHENTIC 1926 'THE BEATING HEART' HISTORICAL HAULAGE ENGINE ROOM EXHIBIT (15.jpg = Central_Terminus_03-03-2023(2).jpg!)
  // Full left-to-right machinery train at true scale:
  //   1. Left dark structural column + amber-trimmed silver Metropolitan-Vickers plaque
  //   2. Tall dark heritage-green switchgear pedestal with bolted breaker boxes, brass handles & twin red-lit circular gauges
  //   3. Meshing helical pinion gear + pillow bearings + massive spoked cast-iron main spur gear wheel behind
  //   4. Hero 1.52 m open-frame circular DC electric traction motor with bolted ribs, crimson-lit copper commutator & green A-frame bearing pedestal
  //   5. Mid-right ventilated cast-iron resistor/control cabinet + far-right twin steel brake drums, red signal box & rear maintenance rail
  //   6. Bright luminous archival projection mural wall, overhead stage lighting truss, double-tier barrier railings, rope stanchions & tactile floor!
  const exhibitG = new T.Group();
  exhibitG.position.set(0.25, 0.10, -8.35);
  portalRoot.add(exhibitG);

  const mMachGreen = new T.MeshStandardMaterial({color: "#2c5a46", roughness: 0.42, metalness: 0.44}); // 1926 heritage British-green cast iron
  const mMachIron  = new T.MeshStandardMaterial({color: "#383f47", roughness: 0.38, metalness: 0.68}); // Heavy dark cast-iron gear/frame metal
  const mMachCopper = new T.MeshStandardMaterial({color: "#bd5c2e", roughness: 0.30, metalness: 0.78}); // Exposed copper commutator & brass trim
  const mRedWashIron = new T.MeshStandardMaterial({color: "#522522", roughness: 0.36, metalness: 0.62, emissive: "#580c08", emissiveIntensity: 0.30}); // Red-spotlight-washed cast iron
  const mCrimsonLight = new T.MeshStandardMaterial({color: "#ff3a28", roughness: 0.25, emissive: "#e81810", emissiveIntensity: 1.45});
  const mCrimsonFloor = new T.MeshStandardMaterial({color: "#7a1414", roughness: 0.62, emissive: "#b81410", emissiveIntensity: 0.55});

  // Stepped dark-grey concrete exhibition plinths + theatrical crimson uplight reflection pools (15.jpg!)
  addBox(exhibitG, mDarkStone,    -2.55, 0.06,  0.55, 1.05, 0.12, 0.95); // Switchgear pedestal slab
  addBox(exhibitG, mDarkStone,    -0.15, 0.10,  0.10, 2.65, 0.20, 1.85); // Main electric motor plinth
  addBox(exhibitG, mDarkStone,     1.65, 0.10,  0.08, 1.15, 0.20, 1.45); // Ventilated resistor cabinet plinth
  addBox(exhibitG, mDarkStone,     3.05, 0.10, -0.05, 1.95, 0.20, 1.65); // Far-right brake drum & haulage frame plinth
  addBox(exhibitG, mCrimsonFloor, -1.15, 0.02,  0.65, 2.40, 0.02, 1.35); // Crimson floor spill pool around motor & switchgear
  addBox(exhibitG, mCrimsonLight, -0.35, 0.22,  0.15, 1.35, 0.04, 0.78); // Theatrical red floor uplight bar under open motor
  addBox(exhibitG, mCrimsonLight,  1.58, 0.22,  0.10, 0.72, 0.04, 0.56); // Red uplight under resistor cabinet

  // 1. Far-left & far-right framing dark-charcoal cylindrical gallery structural columns + framed historic maker's plaque (15.jpg!)
  addCyl(exhibitG, mCharcoal, -3.55, 1.56, 1.45, 0.44, 3.12);
  addBox(exhibitG, mGoldTrim, -3.12, 1.24, 1.62, 0.05, 0.68, 0.58, 0.35); // Amber-gold trimmed Metropolitan-Vickers plaque frame
  addBox(exhibitG, mSteelRail,-3.10, 1.24, 1.63, 0.04, 0.60, 0.50, 0.35); // Brushed silver etched maker's plaque plate
  addCyl(exhibitG, mCharcoal,  4.45, 1.56, 0.85, 0.42, 3.12);             // Right framing column

  // 2. Tall Upright 1926 Heritage-Green Metropolitan-Vickers Switchgear & Signal Control Column (15.jpg left foreground!)
  {
    const swG = new T.Group();
    swG.position.set(-2.52, 0.12, 0.58);
    swG.rotation.y = 0.22;
    exhibitG.add(swG);
    addBox(swG, mMachGreen,  0.00, 0.06,  0.00, 0.72, 0.12, 0.66); // Cast-iron flanged base foot
    addBox(swG, mMachGreen,  0.00, 1.04, -0.02, 0.54, 1.92, 0.46); // Main vertical cast-iron pedestal body
    addBox(swG, mMachGreen,  0.00, 0.72,  0.16, 0.58, 0.58, 0.34); // Lower protruding cast-iron breaker housing
    addBox(swG, mMachGreen,  0.00, 1.68,  0.16, 0.60, 0.64, 0.36); // Upper protruding cast-iron breaker cabinet
    // Red signal indicator button / knob & side mechanical lever on upper cabinet + rotary handle on lower cabinet
    addCyl(swG, mCrimsonLight, 0.08, 1.78, 0.36, 0.055, 0.07, PI * 0.5, 0, true);
    addBox(swG, mMachIron,    0.34, 1.58, 0.14, 0.08, 0.38, 0.06);
    addBox(swG, mMachIron,    0.00, 0.72, 0.36, 0.18, 0.06, 0.08);
    // 4 cast-iron bottom conduit glands under each breaker cabinet (signature silhouette in 15.jpg!)
    for (const gx of [-0.18, -0.06, 0.06, 0.18]) {
      addCyl(swG, mMachIron, gx, 1.32, 0.24, 0.024, 0.12, 0, 0, true);
      addCyl(swG, mMachIron, gx, 0.38, 0.24, 0.024, 0.12, 0, 0, true);
    }
    // Lower circular brass-rimmed red-lit voltmeter gauge (middle of column, y=1.08)
    addCyl(swG, mMachIron,     0.00, 1.08, 0.26, 0.145, 0.09, PI * 0.5, 0, true);
    addCyl(swG, mCrimsonLight, 0.00, 1.08, 0.31, 0.115, 0.02, PI * 0.5, 0, true);
    // Top circular pedestal-mounted red-lit ammeter dial perched on stem at y=2.16 (15.jpg!)
    addCyl(swG, mMachIron,     0.00, 2.04, 0.12, 0.045, 0.12, 0, 0, true);
    addCyl(swG, mMachIron,     0.00, 2.18, 0.12, 0.145, 0.09, PI * 0.5, 0, true);
    addCyl(swG, mCrimsonLight, 0.00, 2.18, 0.17, 0.115, 0.02, PI * 0.5, 0, true);
  }

  // 3. Massive Back Toothed Spur Gear Wheel + Left Meshing Helical Pinion & Heavy Drive Shaft (15.jpg center-left!)
  {
    const gearG = new T.Group();
    gearG.position.set(-1.05, 1.24, -0.78);
    exhibitG.add(gearG);
    const gearRim = new T.Mesh(new T.TorusGeometry(1.12, 0.12, 10, 36), mMachIron);
    gearG.add(gearRim);
    addCyl(gearG, mMachIron, 0, 0, 0, 0.26, 0.42, PI * 0.5, 0);
    for (let sp = 0; sp < 6; sp++) {
      addBox(gearG, mMachIron, 0, 0, 0, 2.12, 0.12, 0.12, 0, 0, (sp * PI) / 6);
    }
    for (let tg = 0; tg < 36; tg++) {
      const a = (tg / 36) * PI * 2;
      addBox(gearG, mAlumDark, Math.cos(a) * 1.25, Math.sin(a) * 1.25, 0, 0.07, 0.06, 0.26, 0, 0, a);
    }
    // Left meshing helical pinion drum + flanged coupling + bearing block (15.jpg left of main motor!)
    addCyl(exhibitG, mMachIron, -1.78, 0.86, -0.35, 0.24, 0.42, 0, PI * 0.5);
    for (let pt = 0; pt < 14; pt++) {
      const a = (pt / 14) * PI * 2;
      addBox(exhibitG, mAlumDark, -1.78, 0.86 + Math.sin(a) * 0.25, -0.35 + Math.cos(a) * 0.25, 0.38, 0.04, 0.04, 0, a, 0);
    }
    addCyl(exhibitG, mMachIron, -1.28, 0.86, -0.15, 0.20, 0.72, 0, PI * 0.5);
    addBox(exhibitG, mMachGreen,-1.48, 0.54, -0.22, 0.34, 0.66, 0.48);
  }

  // 4. HERO CENTERPIECE: Huge Open-Frame Circular 1926 Electric Traction Motor & Commutator (diameter 1.52 m! 15.jpg!)
  {
    const motG = new T.Group();
    motG.position.set(-0.22, 1.06, 0.08);
    exhibitG.add(motG);
    // Heavy bolted outer circular cast-iron stator frame (oriented along X shaft so open circular front/side shows dramatic depth!)
    const statorOuter = new T.Mesh(new T.TorusGeometry(0.68, 0.125, 12, 28), mMachIron);
    statorOuter.rotation.y = PI * 0.36; // 3/4 oblique angle showing both circular open face & ribbed outer barrel like 15.jpg!
    motG.add(statorOuter);
    const statorBack = new T.Mesh(new T.TorusGeometry(0.68, 0.115, 10, 28), mMachGreen);
    statorBack.position.set(-0.26, 0, -0.10);
    statorBack.rotation.y = PI * 0.36;
    motG.add(statorBack);
    // Exposed glowing crimson-lit inner armature drum, copper commutator ring & brush-rigging spider!
    addCyl(motG, mMachCopper,  0.00, 0.00, 0.00, 0.42, 0.62, 0, PI * 0.5);
    addCyl(motG, mCrimsonLight, 0.04, 0.00, 0.04, 0.44, 0.22, 0, PI * 0.5); // Theatrical red glow across commutator
    addCyl(motG, mSteelRail,   0.36, 0.00, 0.14, 0.14, 0.92, 0, PI * 0.5); // Heavy steel drive axle
    // 10 radial bolted field-pole ribs & brush arms around open circular frame (signature silhouette in 15.jpg!)
    for (let k = 0; k < 10; k++) {
      const a = (k / 10) * PI * 2;
      const ry = Math.sin(a) * 0.54, rz = Math.cos(a) * 0.54;
      addBox(motG, mMachIron, -0.06, ry, rz * 0.85, 0.54, 0.08, 0.09, 0.36, a, 0);
      addBox(motG, mCrimsonLight, 0.10, ry * 0.85, rz * 0.72, 0.10, 0.05, 0.05, 0.36, a, 0);
    }
    // Lower heavy cast-iron mounting feet & heritage-green outboard pillow-block bearing pedestal on right (15.jpg!)
    addBox(motG, mMachIron,  -0.22, -0.68, -0.08, 0.96, 0.32, 0.96);
    addBox(motG, mMachGreen,  0.82, -0.44,  0.22, 0.42, 0.86, 0.64); // Sculpted heritage-green A-frame bearing pedestal
    addCyl(motG, mMachGreen,  0.82,  0.00,  0.22, 0.21, 0.48, 0, PI * 0.5); // Bearing cap housing
    addCyl(motG, mCrimsonLight, 0.82, 0.00, 0.22, 0.12, 0.52, 0, PI * 0.5); // Red-lit shaft end boss
  }

  // 5. Mid-Right Ventilated Cast-Iron Resistor / Switchgear Cabinet + Far-Right Brake Drums & Red Signal Box (15.jpg right half!)
  {
    // Ventilated perforated cast-iron resistor/control cabinet right beside the motor bearing pedestal
    addBox(exhibitG, mMachGreen,    1.58, 0.78, 0.08, 0.86, 1.16, 0.78);
    addBox(exhibitG, mCharcoal,     1.58, 0.74, 0.48, 0.72, 0.92, 0.04); // Recessed perforated mesh panel front
    for (let lv = 0; lv < 7; lv++) {
      addBox(exhibitG, mMachIron,   1.58, 0.36 + lv * 0.13, 0.50, 0.70, 0.035, 0.04);
    }
    addBox(exhibitG, mMachIron,     1.58, 1.40, 0.08, 0.76, 0.14, 0.68); // Bolted top terminal hood
    addBox(exhibitG, mCrimsonLight, 1.42, 1.38, 0.42, 0.22, 0.08, 0.08); // Red top indicator light wash

    // Far-right twin horizontal steel haulage/brake drums, cast-iron A-frames, bright RED SIGNAL BOX & rear service walkway (15.jpg right!)
    addCyl(exhibitG, mMachIron,     2.88, 1.14, -0.26, 0.16, 1.65, 0, PI * 0.5); // Upper rear brake drum
    addCyl(exhibitG, mRedWashIron,  2.88, 1.04,  0.02, 0.14, 1.55, 0, PI * 0.5); // Red-spotlight-washed front brake shaft (metallic, NOT neon!)
    addCyl(exhibitG, mMachIron,     2.88, 0.86,  0.08, 0.08, 1.55, 0, PI * 0.5); // Lower tension rod
    addBox(exhibitG, mMachGreen,    2.18, 0.72, -0.10, 0.24, 1.08, 0.96);        // Left brake A-frame
    addBox(exhibitG, mMachGreen,    3.58, 0.72, -0.10, 0.24, 1.08, 0.96);        // Right brake A-frame
    addBox(exhibitG, mRedBooth,     2.72, 1.46, -0.18, 0.56, 0.32, 0.34);        // Iconic RED signal/brake control box atop frame!
    addBox(exhibitG, mRedWashIron,  2.72, 1.52,  0.00, 0.34, 0.14, 0.05);        // Lit red signal face
    addBox(exhibitG, mSteelRail,    3.15, 0.92, -0.82, 1.95, 0.04, 0.04);        // Rear elevated maintenance walkway rail
    addBox(exhibitG, mSteelRail,    3.15, 1.34, -0.82, 1.95, 0.04, 0.04);
    for (const rx of [2.25, 3.15, 4.02]) addCyl(exhibitG, mSteelRail, rx, 0.78, -0.82, 0.022, 1.18, 0, 0, true);
  }

  // 6. Industrial Twin-Rail Barrier Balustrade, Foreground Queue Stanchions, Tactile Floor & Detailed Interpretive Lectern (15.jpg!)
  addBox(exhibitG, mSteelRail, 0.25, 1.02, 1.42, 7.6, 0.042, 0.042);
  addBox(exhibitG, mSteelRail, 0.25, 0.54, 1.42, 7.6, 0.032, 0.032);
  for (let gx = -3.35; gx <= 3.95; gx += 1.20) {
    addCyl(exhibitG, mSteelRail, gx, 0.52, 1.42, 0.026, 1.04, 0, 0, true);
    addBox(exhibitG, mSteelRail, gx, 1.02, 1.42, 0.075, 0.075, 0.075); // Industrial spherical ball-joint rail fitting
    addBox(exhibitG, mSteelRail, gx, 0.54, 1.42, 0.068, 0.068, 0.068);
  }
  // Foreground brushed-steel queue stanchions + dark braided guide rope (15.jpg bottom!)
  for (const sx of [-1.25, 0.75, 2.75]) {
    addCyl(exhibitG, mSteelRail, sx, 0.46, 2.02, 0.028, 0.92, 0, 0, true);
    addCyl(exhibitG, mSteelRail, sx, 0.03, 2.02, 0.16, 0.06, 0, 0, true);
  }
  addCyl(exhibitG, mCharcoal, -0.25, 0.74, 2.02, 0.016, 2.00, 0, PI * 0.5, true);
  addCyl(exhibitG, mCharcoal,  1.75, 0.74, 2.02, 0.016, 2.00, 0, PI * 0.5, true);
  // Subtle light-grey tactile paving strips along gallery foreground floor (15.jpg bottom-right!)
  for (let tx = -2.8; tx <= 3.6; tx += 0.36) {
    addBox(exhibitG, granMat, tx, 0.012, 1.76, 0.26, 0.012, 0.28);
  }
  // Detailed angled interpretive museum lectern with visual diagram panel (ZERO fillText!)
  const lecternTex = hk.canvas(512, 256, (c, w, h) => {
    c.fillStyle = "#c8ccd0"; c.fillRect(0, 0, w, h);
    c.fillStyle = "#2b3238"; c.fillRect(16, 16, w - 32, h - 32);
    c.fillStyle = "#dde2e6"; c.fillRect(24, 24, w - 48, h - 48);
    // Archival technical diagram thumbnails & clean graphic text bars (pure vector shapes, zero fillText!)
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
  addBox(exhibitG, mMachIron, -0.62, 0.46, 0.92, 0.06, 0.84, 0.06);
  addBox(exhibitG, mMachIron, -0.02, 0.46, 0.98, 0.06, 0.84, 0.06);

  // 7. BRIGHT LUMINOUS ARCHIVAL PROJECTION MURAL WALL (15.jpg background! Pure visual graphic — ZERO fillText!)
  const muralTex = hk.canvas(1024, 512, (c, w, h) => {
    const bg = c.createLinearGradient(0, 0, w, h);
    bg.addColorStop(0.0, "#8ebed0");
    bg.addColorStop(0.32, "#cfe4ec");
    bg.addColorStop(0.62, "#f0dfc4");
    bg.addColorStop(0.86, "#8fa8b4");
    bg.addColorStop(1.0, "#384b58");
    c.fillStyle = bg;
    c.fillRect(0, 0, w, h);
    // Warm golden & teal archival projection glow beams
    const radG = c.createRadialGradient(w * 0.36, h * 0.48, 30, w * 0.36, h * 0.48, 460);
    radG.addColorStop(0, "rgba(255, 246, 222, 0.72)");
    radG.addColorStop(0.50, "rgba(182, 226, 238, 0.36)");
    radG.addColorStop(1, "rgba(28, 42, 54, 0.45)");
    c.fillStyle = radG;
    c.fillRect(0, 0, w, h);
    // Giant projected crimson & cream spoked haulage wheel behind machinery (signature graphic in 15.jpg!)
    c.strokeStyle = "rgba(222, 74, 58, 0.58)";
    c.lineWidth = 22;
    c.beginPath(); c.arc(w * 0.32, h * 0.72, 165, 0, PI * 2); c.stroke();
    c.strokeStyle = "rgba(255, 228, 178, 0.55)";
    c.lineWidth = 8;
    for (let k = 0; k < 8; k++) {
      const a = (k / 8) * PI * 2;
      c.beginPath(); c.moveTo(w * 0.32, h * 0.72); c.lineTo(w * 0.32 + Math.cos(a) * 165, h * 0.72 + Math.sin(a) * 165); c.stroke();
    }
    // Period Art-Deco teal/gold infographic frame panels & vintage tram icon silhouette (zero fillText!)
    const drawBadge = (bx, by, bw, bh) => {
      c.fillStyle = "rgba(44, 72, 88, 0.72)";
      c.fillRect(bx, by, bw, bh);
      c.strokeStyle = "rgba(240, 232, 210, 0.86)";
      c.lineWidth = 3;
      c.strokeRect(bx + 5, by + 5, bw - 10, bh - 10);
      c.fillStyle = "rgba(245, 240, 226, 0.85)";
      c.fillRect(bx + 22, by + bh * 0.34, bw * 0.62, 10);
      c.fillRect(bx + 22, by + bh * 0.56, bw * 0.48, 8);
    };
    drawBadge(w * 0.04, h * 0.10, 175, 118); // Left 'Electric Era' badge silhouette
    drawBadge(w * 0.28, h * 0.26, 225, 76);  // Center tram seating schematic badge
    drawBadge(w * 0.55, h * 0.24, 195, 136); // Right 'From wooden tramcars to steel' framed panel
    // Vintage tram car line-art icon inside center badge
    c.strokeStyle = "#f2efe6"; c.lineWidth = 3;
    c.strokeRect(w * 0.295, h * 0.29, 54, 34);
    c.fillStyle = "rgba(44, 72, 88, 0.28)";
    c.beginPath(); c.moveTo(w * 0.72, h); c.lineTo(w * 0.72, h * 0.32); c.lineTo(w * 0.96, h * 0.22); c.lineTo(w * 0.96, h); c.closePath(); c.fill();
  });
  const muralMat = new T.MeshStandardMaterial({
    map: muralTex, emissiveMap: muralTex, emissive: new T.Color("#d8edf2"), emissiveIntensity: 0.92, roughness: 0.55,
  });
  const muralMesh = new T.Mesh(new T.PlaneGeometry(8.6, 3.0), muralMat);
  muralMesh.position.set(0.35, 1.66, -1.62);
  exhibitG.add(muralMesh);

  // 8. Industrial Exposed Overhead Ceiling Lighting Truss, Projectors & Red Accent Cans (15.jpg top!)
  addBox(exhibitG, mCharcoal, 0.35, 2.84, 0.55, 7.8, 0.10, 0.14);
  addBox(exhibitG, mOakWood,  0.35, 2.94, 1.15, 7.8, 0.16, 0.28); // Sweeping warm-oak gallery ceiling fascia trim (15.jpg top-right!)
  for (let sx = -2.8; sx <= 3.6; sx += 0.80) {
    addCyl(exhibitG, mCharcoal,     sx, 2.68, 0.55, 0.065, 0.24, 0.58, 0, true);
    addBox(exhibitG, mCrimsonLight, sx + 0.18, 2.66, 0.82, 0.04, 0.07, 0.04); // Tiny crimson theatrical wash fixture lenses
  }

  // Stepped speckled granite retaining planter cheek walls NE of Eye of Infinity (10.jpg, 16.jpg!)
  addBox(gPlaza, granMat, 82.8, 0.72, -1.6, 2.4, 1.44, 1.9, -0.35);
  addBox(gPlaza, granMat, 80.5, 1.35, -3.4, 3.2, 2.70, 2.1, -0.22);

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
  // Crisp flush granite kerb edging along curved Tramway Lane arrival sidewalk & NW Garden Rd footpath
  const kerbPts = [[84.5, 3.2], [81.5, 8.6], [73.5, 11.8], [62.5, 12.5], [52.0, 9.8]];
  for (let i = 0; i < kerbPts.length - 1; i++) {
    const [x0, z0] = kerbPts[i], [x1, z1] = kerbPts[i + 1];
    const len = Math.hypot(x1 - x0, z1 - z0);
    const ang = -Math.atan2(z1 - z0, x1 - x0);
    addBox(gPlaza, granMat, 0.5 * (x0 + x1), 0.02, 0.5 * (z0 + z1), len + 0.15, 0.22, 0.26, ang);
  }
  // Inner granite border separating red-brick footpath from medium-grey granite sett plaza (clear of unbroken 360 deg pool ring!)
  const innerBorderPts = [[82.2, 2.6], [79.4, 6.7], [72.2, 9.3], [63.2, 9.8], [53.5, 7.2]];
  for (let i = 0; i < innerBorderPts.length - 1; i++) {
    const [x0, z0] = innerBorderPts[i], [x1, z1] = innerBorderPts[i + 1];
    const len = Math.hypot(x1 - x0, z1 - z0);
    const ang = -Math.atan2(z1 - z0, x1 - x0);
    addBox(gPlaza, granMat, 0.5 * (x0 + x1), 0.045, 0.5 * (z0 + z1), len + 0.12, 0.06, 0.22, ang);
  }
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
  // 8. SPIRAL-PORTAL TRAVELATOR HALL INTERIOR: WARM-LIT REFLECTIVE METALLIC
  //    ANGLED WALLS WITH DIAGONAL PANEL SEAMS, SAWTOOTH COVES & OAK DADO (01/14.jpg!)
  // =========================================================================
  // Dedicated reflective champagne-silver metallic wall shader with authentic diagonal asymmetric seams
  // and periodic warm golden cove washes (14.jpg = Peak_Tram_Central_Terminus_people_mover_27-08-2022.jpg & 01.jpg!)
  const mTravMetal = new T.MeshStandardMaterial({color: "#d4d0c8", roughness: 0.22, metalness: 0.68, side: T.DoubleSide});
  hk.shader(mTravMetal, "pt-trav-metal-v2", `
    vec3 sn = normalize(inverseTransformDirection(normal, viewMatrix));
    vec3 ray = isOrthographic ? -vec3(viewMatrix[0][2], viewMatrix[1][2], viewMatrix[2][2]) : normalize(hkWorld - cameraPosition);
    float fw = max(length(fwidth(hkPos)), 1e-4);
    // Corridor-local coordinates along the inclined travelator axis
    vec2 p = vec2(hkPos.x * 0.994 - hkPos.z * 0.105, hkPos.y + hkPos.x * 0.136);

    // Authentic asymmetric DIAGONAL parallelogram seams matching 14.jpg right wall & 01.jpg ceiling:
    // Steep uphill-leaning primary seams (~63 deg) + staggered shallow cross seams (NO flat X-diamond wallpaper!)
    float uDiag = (p.x * 0.44 + p.y * 0.22);
    float colIdx = floor(uDiag);
    float uFrac = fract(uDiag);
    float dDiag = min(uFrac, 1.0 - uFrac) / 0.49;

    float vCross = (p.y * 0.56 - p.x * 0.09) + mod(colIdx, 2.0) * 0.36 + hkNoise(vec2(colIdx, 3.7)) * 0.24;
    float rowIdx = floor(vCross);
    float vFrac = fract(vCross);
    float dCross = min(vFrac, 1.0 - vFrac) / 0.57;

    float seam = max(
      (1. - smoothstep(.006, .016 + fw * 1.15, dDiag))  * min(1., .032 / (fw + .004)),
      (1. - smoothstep(.006, .015 + fw * 1.15, dCross)) * min(1., .028 / (fw + .004))
    );
    float cellH = hkNoise(vec2(colIdx, rowIdx));
    float cellH2 = hkNoise(vec2(colIdx + 9.3, rowIdx + 4.1));

    // Per-panel subtle metallic normal tilt so adjacent brushed aluminum facets catch distinct warm & cool reflections!
    vec3 pn = normalize(sn + vec3(cellH - 0.5, (cellH2 - 0.5) * 0.6, cellH2 - 0.5) * 0.055);
    vec3 r = reflect(ray, pn);
    float fres = pow(1. - clamp(abs(dot(pn, ray)), 0., 1.), 2.2);

    // Rich reflective anodized metallic environment: warm amber gallery bounce below/sides + cool blue skylight reflection above!
    vec3 coolSky = mix(vec3(.56, .66, .76), vec3(.78, .88, .98), smoothstep(.15, .85, r.y));
    vec3 warmBounce = mix(vec3(.58, .48, .38), vec3(.84, .70, .54), smoothstep(-.45, .25, r.y));
    vec3 metalEnv = mix(warmBounce, coolSky, smoothstep(.05, .55, r.y));
    float spec = pow(max(0., dot(r, normalize(vec3(.22, .74, .64)))), 14.0) * .28;
    float brush = 1. + (1. - smoothstep(.003, .022, fw)) * .06 * (ptVal(vec2(p.x * 6.0, p.y * 120.0)) - .5);

    // Periodic glowing WARM GOLDEN triangular sawtooth ceiling cove wash every 2.8 m along corridor + left oak dado cove glow (01/14.jpg!)
    float bayWave = pow(max(0.0, 1.0 - abs(fract(p.x / 2.8) - 0.26) * 2.1), 1.4);
    float ceilBoost = smoothstep(-0.2, -0.85, sn.y); // Strong warm golden wash across underside of tilted sawtooth ceiling cassettes!
    float topWash = (smoothstep(4.8, 8.6, p.y) + ceilBoost * 0.95) * (0.45 + 0.55 * bayWave);
    float dadoWash = exp(-pow((p.y - 5.1) / 0.95, 2.0)) * 0.38;
    vec3 warmGlow = vec3(1.00, .74, .38) * (topWash * 0.58 + dadoWash * 0.44);

    vec3 baseMetal = mix(outgoingLight * vec3(.78, .77, .75), metalEnv * (.86 + .24 * fres), clamp((.52 + .36 * fres) * hkStrength, 0., .84));
    baseMetal = (baseMetal + warmGlow + vec3(.88, .90, .94) * spec * hkStrength) * (.90 + .18 * cellH) * brush;
    outgoingLight = mix(baseMetal, vec3(.035, .038, .042), seam * .92);
  `, {hkStrength: hk.strength}, GLSL_SMOOTH + "uniform float hkStrength;");

  // Platform angled transition wall uses crisp satin aluminum with diagonal seams
  const mOrigamiWall = new T.MeshStandardMaterial({color: "#e6e8e4", roughness: 0.30, metalness: 0.32, side: T.DoubleSide});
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

  // Continuous overhead slatted blue-sky skylight louvers (01.jpg, 14.jpg!)
  for (let lx = -21.5; lx <= 21.5; lx += 0.62) {
    addBox(travGroup, mAlumDark, lx, 4.86, 0, 0.075, 0.16, 2.52);
  }
  // Dramatic INWARD-TILTED reflective metallic right wall (-Z looking uphill) & BOLDLY OVERHANGING folded metallic left upper wall (+Z!) (01/14.jpg!)
  addBox(travGroup, mTravMetal, 0, 2.28, -2.92, 44.0, 4.15, 0.14, 0,  0.22, 0); // Right dramatic inward-leaning reflective metallic wall!
  addBox(travGroup, mTravMetal, 0, 3.22,  2.72, 44.0, 2.65, 0.14, 0, -0.28, 0); // Left bold cantilevered reflective metallic upper overhang!
  // Stepped 3D SAWTOOTH ORIGAMI ceiling cassettes with real recessed glowing warm-amber triangular cove pockets every 2.8 m (01.jpg & 14.jpg!)
  const mWarmCoveBright = new T.MeshStandardMaterial({color: "#ffe4ae", roughness: 0.18, emissive: "#ffaa3c", emissiveIntensity: 1.35});
  for (let fx = -20.0; fx <= 20.0; fx += 2.8) {
    // Stepped exterior roof rib fins
    addBox(travGroup, mAlumDark, fx, 4.48, -2.35, 0.09, 0.48, 3.02, 0,  0.34, 0);
    addBox(travGroup, mAlumDark, fx, 4.48,  2.35, 0.09, 0.48, 3.02, 0, -0.34, 0);
    // 3D tilted stepped metallic ceiling origami cassettes creating visible sawtooth triangular golden cove pockets on right & left (01/14.jpg!)
    addBox(travGroup, mTravMetal,      fx,        4.30, -1.92, 2.74, 0.12, 2.25, 0.0,  0.28, 0.075);
    addBox(travGroup, mWarmCoveBright, fx - 1.12, 4.10, -2.02, 0.36, 0.13, 2.15, 0.22, 0.24, 0.0);
    addBox(travGroup, mTravMetal,      fx,        4.30,  1.92, 2.74, 0.12, 2.25, 0.0, -0.28, 0.075);
    addBox(travGroup, mWarmCoveBright, fx - 1.12, 4.10,  2.02, 0.36, 0.13, 2.15,-0.22,-0.24, 0.0);
    // Subtle pale-silver flush architectural ceiling speaker disc on left overhang (01.jpg left — NOT dark black dot!)
    addCyl(travGroup, mAlum, fx + 0.4, 3.74, 2.34, 0.06, 0.02, 1.25, 0, true);
  }
  // Architectural boarding portal end bulkhead closing the uphill end of the travelator corridor cleanly
  addBox(travGroup, mTravMetal,    -23.4, 3.65,  0.00, 0.25, 2.35, 6.8);
  addBox(travGroup, mTravMetal,    -23.4, 1.35, -2.55, 0.25, 2.55, 1.85);
  addBox(travGroup, mTravMetal,    -23.4, 1.35,  2.55, 0.25, 2.55, 1.85);
  addBox(travGroup, mDarkInterior, -23.6, 1.35,  0.00, 0.12, 2.55, 3.45);
  addBox(travGroup, mWarmCoveBright,-23.2, 2.58, 0.00, 0.08, 0.08, 3.55);
  // Warm vertical-grain pale light-oak lower dado wall on left side + recessed bright warm golden dado cove + tiled walkway (14.jpg!)
  addBox(travGroup, mOakWood,        0, 0.98,  3.18, 44.0, 1.96, 0.12);
  addBox(travGroup, mWarmCoveBright, 0, 1.98,  3.08, 43.0, 0.08, 0.16);
  addBox(travGroup, mTilePlat,       0, 0.02,  0.00, 44.0, 0.05, 6.45);
  // Twin inclined brushed-stainless moving walkways + clear glass balustrades + warm golden under-skirt LED strips (14.jpg!)
  for (const tz of [-1.05, 1.05]) {
    addBox(travGroup, mSteelRail,      0, 0.18, tz, 42.0, 0.34, 1.15);
    addBox(travGroup, mWarmCoveBright, 0, 0.36, tz - 0.54, 41.5, 0.025, 0.045); // Warm under-skirt LED strip (14.jpg!)
    addBox(travGroup, mWarmCoveBright, 0, 0.36, tz + 0.54, 41.5, 0.025, 0.045);
    addBox(travGroup, mBarrierGlass,   0, 0.82, tz - 0.58, 41.5, 0.90, 0.04);
    addBox(travGroup, mBarrierGlass,   0, 0.82, tz + 0.58, 41.5, 0.90, 0.04);
    addBox(travGroup, mCharcoal,       0, 1.29, tz - 0.58, 41.5, 0.075, 0.095);
    addBox(travGroup, mCharcoal,       0, 1.29, tz + 0.58, 41.5, 0.075, 0.095);
  }
  // Foreground frameless glass staff gate across left service walkway matching 14.jpg bottom-left!
  addBox(travGroup, mBarrierGlass, 2.2, 0.58, 2.38, 0.04, 1.06, 1.48);
  addBox(travGroup, mSteelRail,    2.2, 0.58, 1.92, 0.06, 0.14, 0.08);
  addBox(travGroup, mSteelRail,    2.2, 0.58, 2.82, 0.06, 0.14, 0.08);
  for (let px = -19.0; px <= 19.0; px += 2.2) {
    addBox(travGroup, mSteelRail, px, 0.80,  1.64, 0.05, 0.94, 0.05);
    addBox(travGroup, mSteelRail, px, 0.80, -1.64, 0.05, 0.94, 0.05);
  }

  // =========================================================================
  // 9. BLENDER ASSET #3: SLEEK S-CURVED CANTILEVERED PLATFORM CANOPY (x7)
  //    + TRANSLUCENT BRONZE GRATING, RIBBED FLYOVER SOFFIT, ANGLED WHITE WALL,
  //    GLASS GATES, UNDER-PLATFORM STEEL FRAME/ROLLERS & HANGING 'Board here' SCREEN!
  // =========================================================================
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

  // Subtle recessed circular LED downlights under sleek S-curved canopy soffit
  for (let dx = -15.5; dx <= 15.5; dx += 3.8) {
    addCyl(platGroup, mWarmGlow, dx, 4.62, 3.45, 0.085, 0.03);
  }
  // Continuous warm hidden LED ceiling cove washing down the full pale oak boarding wall (05.jpg, 13.jpg!)
  addBox(platGroup, mWarmGlow, 0, 5.08, -5.82, PLAT_LEN - 0.5, 0.11, 0.18);

  // Signature angled-seam folded white PVDF aluminum transition wall on NE foreground meeting pale oak across waiting hall (05/13.jpg!)
  addBox(platGroup, mOrigamiWall, 13.5, 2.85, -5.82, 10.2, 4.65, 0.16);
  addBox(platGroup, mAlumDark,     8.45, 2.85, -5.72, 0.06, 4.95, 0.08, 0, 0, -0.32);

  // Slim cantilevered white uphill mini-canopy blade + HANGING WHITE-WITH-ORANGE 'Board here' LED display (13.jpg!)
  // Mounted at x=-4.2, y=3.92 clearing the tram roof cleanly so it is clearly visible & legible in platform/13-r2.jpg!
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

  // Crystal-clear transparent stainless-framed glass platform gates + under-platform dark steel structural apron & yellow-black guide rollers (05/12/13.jpg!)
  addBox(platGroup, mBarrierGlass, 0, 1.24, -1.68, PLAT_LEN - 0.8, 1.18, 0.035);
  addBox(platGroup, mSteelRail,    0, 1.85, -1.68, PLAT_LEN - 0.8, 0.055, 0.085);
  addBox(platGroup, mSteelRail,    0, 0.68, -1.68, PLAT_LEN - 0.8, 0.09, 0.10);
  for (let px = -17.0; px <= 17.0; px += 1.70) {
    addBox(platGroup, mSteelRail, px, 1.26, -1.68, 0.055, 1.22, 0.075);
  }
  // Exposed dark-grey steel structural I-beam frame, vertical gusset ribs & recessed guide channel under boarding platform edge (05/13.jpg!)
  addBox(platGroup, mCharcoal,  0, 0.46, -1.46, PLAT_LEN - 0.4, 0.14, 0.24); // Top steel flange beam
  addBox(platGroup, mCharcoal,  0, 0.08, -1.46, PLAT_LEN - 0.4, 0.14, 0.24); // Lower steel channel
  addBox(platGroup, mAlumDark,  0, 0.27, -1.52, PLAT_LEN - 0.4, 0.34, 0.10); // Steel web face
  addCyl(platGroup, mSteelRail, 0, 0.22, -1.40, 0.025, PLAT_LEN - 0.6, 0, PI * 0.5, true); // Trackside stainless conduit
  for (let gx = -16.5; gx <= 16.5; gx += 1.85) {
    addBox(platGroup, mCharcoal, gx, 0.27, -1.44, 0.09, 0.48, 0.24);
  }
  // Yellow-capped guide roller brackets & twin dark rubber circular rollers along NW under-platform frame (05/13.jpg!)
  for (const bx of [-13.0, -6.2, 0.6, 7.4, 13.8]) {
    addBox(platGroup, mYellowEdge, bx, 0.50, -1.36, 1.28, 0.095, 0.16);
    addCyl(platGroup, mCharcoal,   bx - 0.30, 0.31, -1.35, 0.15, 0.18, PI * 0.5, 0, true);
    addCyl(platGroup, mCharcoal,   bx + 0.30, 0.31, -1.35, 0.15, 0.18, PI * 0.5, 0, true);
    addCyl(platGroup, mSteelRail,  bx - 0.30, 0.31, -1.25, 0.06, 0.04, PI * 0.5, 0, true);
    addCyl(platGroup, mSteelRail,  bx + 0.30, 0.31, -1.25, 0.06, 0.04, PI * 0.5, 0, true);
  }
  // Linear stainless floor drain grille along SE alighting platform edge (05/12.jpg!)
  addBox(platGroup, mSteelRail, 0, 0.648, 5.10, PLAT_LEN - 1.0, 0.015, 0.18);

  // NE track head transparent stainless-framed glass viewing balustrade & twin hydraulic buffers (12.jpg!)
  addBox(platGroup, mBarrierGlass, 17.3, 1.22, 0, 0.04, 1.16, 3.2);
  addBox(platGroup, mSteelRail,    17.3, 1.82, 0, 0.08, 0.055, 3.25);
  addBox(platGroup, mSteelRail,    17.3, 0.72, 0, 0.14, 0.14, 3.28);
  addBox(platGroup, mCharcoal,     16.8, 0.48, -0.76, 1.15, 0.58, 0.36);
  addBox(platGroup, mCharcoal,     16.8, 0.48,  0.76, 1.15, 0.58, 0.36);

  // TRANSLUCENT DARK BRONZE-GREY SLENDER METALLIC VERTICAL RAIL GRATING along SE alighting edge (05/12.jpg!)
  // Slender 3.2 cm bars spaced at 18 cm with open daylight gaps — NEVER crushes to solid #000000 silhouette!
  addBox(platGroup, mConcrete, 0, 0.74, 5.46, PLAT_LEN + 0.4, 0.22, 0.28);
  for (let rx = -17.8; rx <= 17.8; rx += 0.19) {
    addBox(platGroup, mBronzeGrate, rx, 2.10, 5.46, 0.032, 2.74, 0.048);
  }
  addBox(platGroup, mBronzeGrate, 0, 3.46, 5.46, PLAT_LEN + 0.4, 0.08, 0.10);
  addBox(platGroup, mBronzeGrate, 0, 1.98, 5.46, PLAT_LEN + 0.4, 0.05, 0.08);

  // Continuous Cotton Tree Drive Flyover close-up underside details:
  // Longitudinal precast concrete T-girders tucked STRICTLY flush beneath the solid deck slab (and trimmed inside opaque core!)
  for (const seg of flySegData) {
    const {sg, len, deckW, tm} = seg;
    if (tm < 0.07 || tm > 0.91) continue; // Keep metal rails & girders inside opaque flyover span (feathered ends stay clean!)
    for (let rz = -4.8; rz <= 4.85; rz += 1.20) {
      addBox(sg, mFlyConcrete, 0, -0.76, rz, len + 0.18, 0.26, 0.20);
    }
    if (tm > 0.07 && tm < 0.62) {
      for (const cz of [-2.8, -1.2, 0.4, 2.0]) {
        addCyl(sg, mSteelRail, 0, -0.94, cz, 0.045, len + 0.14, 0, PI * 0.5, true);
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
  // Leaves 6.5 m clear open foreground at NE end so platform view shows BOTH Car 1 curved nose & boarding platform/Board here (05/08/12/13.jpg!)
  const carSpecs = [
    {s: 14.6, reverse: false}, // Downhill car nose at s=6.5 m facing NE viewing railing (08/12/13.jpg!)
    {s: 31.3, reverse: true},  // Uphill car nose at s=39.4 m emerging at sunlit SW platform mouth above curved pulleys (09.jpg!)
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

    // Twin iconic thin gold livery pinstripes + verified gold "山頂纜車 PEAK TRAMWAYS" lettering (12.jpg!)
    for (const side of [-1, 1]) {
      addBox(cg, mGoldTrim, -0.30, 0.62, side * 1.305, 15.4, 0.045, 0.018);
      addBox(cg, mGoldTrim, -0.30, 3.00, side * 1.295, 15.4, 0.042, 0.018);
      hk.lettering(cg, "山頂纜車  PEAK TRAMWAYS", 2.8, 0.28, 2.0, 1.04, side * 1.30, side > 0 ? 0 : PI, "#dfbe68", "Georgia");
    }
    addBox(cg, mGoldTrim, 8.03, 0.62, 0, 0.04, 0.045, 1.85);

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

  // 12A. Lush Entrance Portal Terrace Planting right atop the 3-tier curved granite fascia & behind Eye of Infinity (02/06/10/11/16.jpg!)
  // Airy slender young trees + dense fuller evergreen shrub backdrop framing SJB's mirror-chrome columns
  gd.broadleaf(62.2, 5.25,  5.6, 4.4, {kind: "airy",  spread: 3.3, stems: 2, seed: 11});
  gd.broadleaf(64.4, 5.25,  2.6, 4.8, {kind: "airy",  spread: 3.5, stems: 2, seed: 12});
  gd.broadleaf(66.4, 5.20, -0.4, 4.4, {kind: "olive", spread: 3.2, stems: 2, seed: 13});
  // Lush low rounded evergreen shrub cushion backing the cascading grasses along the BOLDLY CURVED rough stone portal crest (02/10.jpg!)
  for (let i = 0; i < 6; i++) {
    const a = -1.16 + i * 0.34;
    const lx = 7.12 * Math.sin(a), lz = 7.12 * Math.cos(a) - 5.20;
    const pW = new T.Vector3(lx, 5.36, lz).applyAxisAngle(new T.Vector3(0, 1, 0), PI * 0.5 + SJB_RY).add(new T.Vector3(64.18, 0, 4.81));
    gd.broadleaf(pW.x, pW.y - 0.15, pW.z, 1.55 + (i % 2) * 0.35, {kind: "shrub", spread: 1.95, stems: 2, seed: 70 + i});
  }
  // Feathery ornamental grasses nestled naturally atop the boldly curved rough-chiselled stone portal crest (02/10.jpg!)
  for (let i = 0; i < 14; i++) {
    const a = -1.24 + (i / 13) * 1.80;
    const lx = 7.52 * Math.sin(a), lz = 7.52 * Math.cos(a) - 5.20;
    const pW = new T.Vector3(lx, 5.38, lz).applyAxisAngle(new T.Vector3(0, 1, 0), PI * 0.5 + SJB_RY).add(new T.Vector3(64.18, 0, 4.81));
    gd.clump(pW.x, pW.y, pW.z, "grass", 0.72 + (i % 3) * 0.16, {count: 4, wide: 1.05, seed: 100 + i});
  }
  // Dense manicured dark-green rounded shrubs filling the curved stepped granite terrace behind Eye of Infinity (06/10/16.jpg!)
  gd.broadleaf(69.5, 4.45, -2.9, 3.6, {kind: "shrub", spread: 3.4, stems: 3, seed: 20});
  gd.broadleaf(72.0, 4.10, -3.4, 4.2, {kind: "shrub", spread: 3.8, stems: 3, seed: 21});
  gd.broadleaf(75.2, 3.60, -3.6, 4.6, {kind: "big",   spread: 4.1, stems: 2, seed: 22});
  gd.broadleaf(78.2, 3.00, -3.3, 4.3, {kind: "shrub", spread: 4.0, stems: 3, seed: 23});
  gd.broadleaf(80.6, 2.35, -2.4, 3.4, {kind: "shrub", spread: 3.2, stems: 3, seed: 24});
  gd.broadleaf(82.4, 1.55, -1.5, 2.4, {kind: "shrub", spread: 2.3, stems: 2, seed: 25});
  for (let i = 0; i < 9; i++) {
    gd.fern(69.8 + i * 1.45, 4.25 - i * 0.34, -3.3 + (i % 2) * 0.45, 1.05, {fronds: 12, seed: 40 + i});
  }

  // 12B. DENSE MULTI-LAYERED SUBTROPICAL HILLSIDE FOREST COVERING THE ENTIRE SLOPE (04/05/09.jpg!)
  // Every tree strictly rooted in sampleHill(s, dz) and capped so (hp.y + height) <= 19.1 m -> terrain 0/0!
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

  return {
    setNight(isNight) {
      ptNight.value = isNight ? 1.0 : 0.0;
      mBronzeEye.emissiveIntensity = isNight ? 1.95 : 0.0;
    },
  };
};
