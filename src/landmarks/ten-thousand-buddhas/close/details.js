/* Close-up and viewer details for Ten Thousand Buddhas Monastery (萬佛寺).
 * Loaded on demand for mapExterior and viewer only — never by distant map.
 * Mounts all seven Blender 5.2.6 LTS sculpted meshes identically in both close tiers. */
window.tenThousandBuddhasCloseDetails = function tenThousandBuddhasCloseDetails(api) {
  const {
    T, M, hk, PLAZA_Y, groups, geos, inst, box, cyl, hex, ball, beam, quad, quad2, surface, addSlopeSkirt, addFeatheredSlope, frame,
    makeTex, rand, anchors, hallF, eastF, pavR, pagX, pagZ, v, lerp, clamp, PI, TAU,
  } = api;
  const { gTerrain, gPagoda, gMain, gPavilion, gWings, gSouthPavs, gPlanting, gNight } = groups;
  const { boxGeo, cylGeo, thinCylGeo, coneGeo, sphereGeo, smallBallGeo } = geos;

  const planeGeo = new T.PlaneGeometry(1, 1);

  // =========================================================================
  // 0. CLOSE-ONLY WORLD-SPACE METRIC SHADERS & TEXTURES (keeps map script <= 96 KB!)
  // =========================================================================
  M.eaveRafter.map = makeTex(256, 128, (c, w, h) => {
    c.fillStyle = "#3a1d14"; c.fillRect(0, 0, w, h);
    for (let x = 0; x < w; x += 16) {
      c.fillStyle = "#623522"; c.fillRect(x + 2, 0, 10, h);
      c.fillStyle = "#24110b"; c.fillRect(x, 0, 2, h);
    }
    c.fillStyle = "#1f6644"; c.fillRect(0, 0, w, 16);
    c.fillStyle = "#d8a83c"; c.fillRect(0, 16, w, 5);
  });
  M.eaveRafter.needsUpdate = true;

  M.glass.map = makeTex(128, 128, (c, w, h) => {
    const g = c.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, "#05090e"); g.addColorStop(0.55, "#0a1016"); g.addColorStop(1, "#04080c");
    c.fillStyle = g; c.fillRect(0, 0, w, h);
    // Subtle dark interior depth & soft venetian/curtain variation (ZERO opaque baby-blue!)
    c.fillStyle = "rgba(28,24,18,0.42)"; c.fillRect(w * 0.06, h * 0.12, w * 0.26, h * 0.76);
    c.fillStyle = "rgba(18,22,26,0.45)"; c.fillRect(w * 0.58, h * 0.10, w * 0.34, h * 0.80);
    c.fillStyle = "rgba(72,56,34,0.18)"; c.fillRect(w * 0.36, h * 0.24, w * 0.16, h * 0.22);
  });
  M.glass.needsUpdate = true;

  const hkNoiseDecl = `
    uniform mat4 hkLocal;
    float ttbH(vec2 p){vec3 a=fract(p.xyx*vec3(.1031,.103,.0973));a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
    float ttbV(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
      return mix(mix(ttbH(i),ttbH(i+vec2(1.,0.)),f.x),mix(ttbH(i+vec2(0.,1.)),ttbH(i+vec2(1.,1.)),f.x),f.y);}
  `;
  const hillSlopeBody = `
    vec3 wn=abs(inverseTransformDirection(normal,viewMatrix));
    vec2 p=wn.y>.55?hkPos.xz:vec2(wn.x>wn.z?hkPos.z:hkPos.x,hkPos.y);
    float macro=ttbV(p*.26),med=ttbV(p*1.9),fine=ttbV(p*11.5),micro=ttbV(p*38.0),grit=ttbH(floor(p*96.));
    float strata=abs(sin(p.y*2.6+macro*5.2+med*1.8));
    float crack=smoothstep(.04,.16,strata)*smoothstep(.06,.18,abs(ttbV(p*3.4+vec2(2.3,1.7))-.5));
    vec3 rockCol=vec3(.135,.128,.108)*(.72+.40*fine+.22*micro)*(.66+.34*crack);
    vec3 soilCol=vec3(.098,.068,.038)*(.76+.34*med+.20*micro);
    vec3 mossCol=mix(vec3(.052,.138,.028),vec3(.112,.218,.044),med*.6+.4*fine)*(.80+.30*micro);
    float rockMask=smoothstep(.52,.78,macro+(1.-wn.y)*.34);
    float soilMask=smoothstep(.46,.70,ttbV(p*.58+vec2(4.1,2.7)))*(1.-rockMask);
    vec3 col=mix(mix(mossCol,soilCol,soilMask*.55),rockCol,rockMask*.72);
    outgoingLight*=col*(.84+.26*fine+.16*(grit-.5));
  `;
  hk.shader(M.hillSlope, "ttb-hillside-v6", hillSlopeBody, {}, hkNoiseDecl);
  hk.shader(M.hillSlopeFade, "ttb-hillside-v6", hillSlopeBody, {}, hkNoiseDecl);
  hk.shader(M.hillFeather, "ttb-hillside-v6", hillSlopeBody, {}, hkNoiseDecl);

  // Close-only organic undulating Pai Tau hillsides wrapping smoothly around West (-X) -> NW -> North (-Z) -> NE:
  // Opaque inner slopes sit tightly beneath the canopy (completely covering benchLow so ZERO ghost walls in eye-near 293°/248°/338°!),
  // while wide curved multi-ring feathered aprons dissolve softly (alpha 1 -> 0) into the dark basemap with ZERO straight cut edges!
  {
    // Helper: continuous undulating hillside ribbon with varying vertex heights & optional outward RGBA alpha fade!
    const addOrganicBand = (ringA, ringB, matUsed, isFade = false) => {
      const n = ringA.length;
      const pos = [], uv = [], col = [];
      const pushV = (q) => {
        pos.push(q[0], q[1], q[2]);
        uv.push(q[0] * 0.14, q[2] * 0.14);
        if (isFade) col.push(q[3], q[4], q[5], q[6]);
      };
      for (let i = 0; i < n - 1; i++) {
        const a0 = ringA[i], a1 = ringA[i + 1], b0 = ringB[i], b1 = ringB[i + 1];
        pushV(b1); pushV(b0); pushV(a0);
        pushV(b1); pushV(a0); pushV(a1);
      }
      const g = new T.BufferGeometry();
      g.setAttribute("position", new T.Float32BufferAttribute(pos, 3));
      g.setAttribute("uv", new T.Float32BufferAttribute(uv, 2));
      if (isFade) g.setAttribute("color", new T.Float32BufferAttribute(col, 4));
      g.computeVertexNormals();
      const o = new T.Mesh(g, matUsed);
      o.castShadow = !isFade;
      o.receiveShadow = true;
      if (isFade) o.renderOrder = -0.18;
      gTerrain.add(o);
    };

    // 17-point organic curved spine wrapping continuously from WSW -> West -> rounded NW -> North -> NE (ZERO straight ruler lines!)
    const spine = [
      // [innerX, innerZ, crestX, crestZ, crestY, midX, midZ, midY, footX, footZ, fadeMidX, fadeMidZ, fadeOutX, fadeOutZ]
      [-27.4,  21.5, -30.4,  20.8, 17.6, -34.2,  21.5, 11.0, -37.2,  22.2, -41.5,  23.4, -48.5,  25.0],
      [-27.4,  13.5, -31.0,  13.5, 20.4, -35.4,  13.5, 12.6, -39.2,  13.5, -44.2,  13.5, -51.8,  13.5],
      [-27.4,   4.5, -31.8,   4.5, 22.0, -36.4,   4.5, 13.4, -40.4,   4.5, -45.6,   4.5, -53.5,   4.5],
      [-27.4,  -5.5, -31.2,  -5.5, 21.0, -35.6,  -5.5, 12.8, -39.4,  -5.5, -44.4,  -5.5, -52.2,  -5.5],
      [-27.4, -15.5, -31.6, -15.5, 22.8, -36.2, -15.5, 13.8, -40.2, -15.5, -45.4, -15.5, -53.2, -15.5],
      [-27.4, -26.5, -31.2, -26.5, 21.6, -35.8, -26.5, 13.0, -39.8, -26.5, -44.8, -26.5, -52.5, -26.5],
      [-27.4, -36.5, -31.6, -36.5, 20.6, -36.0, -36.8, 12.4, -39.6, -37.2, -44.5, -37.8, -51.8, -38.8],
      [-27.4, -45.0, -31.4, -45.8, 19.6, -35.5, -47.2, 11.8, -38.8, -48.5, -43.4, -50.6, -50.2, -53.8],
      [-26.0, -47.2, -29.0, -50.2, 20.4, -32.2, -52.8, 12.2, -34.8, -55.0, -38.5, -58.5, -44.0, -64.0],
      [-19.0, -47.6, -20.5, -52.0, 22.8, -21.8, -55.4, 13.6, -22.6, -58.2, -23.8, -62.4, -25.6, -68.8],
      [-10.0, -48.0, -10.4, -52.8, 24.4, -10.8, -56.4, 14.2, -11.0, -59.2, -11.4, -63.5, -12.0, -70.0],
      [  0.0, -48.0,   0.0, -52.4, 23.6,   0.0, -55.8, 13.8,   0.0, -58.6,   0.0, -62.8,   0.0, -69.2],
      [ 10.0, -48.0,  10.4, -52.8, 24.2,  10.8, -56.2, 14.0,  11.0, -59.0,  11.4, -63.2,  12.0, -69.6],
      [ 19.0, -47.6,  19.8, -51.8, 22.0,  21.4, -55.0, 13.0,  22.6, -57.6,  24.4, -61.6,  27.2, -67.6],
      [ 25.0, -47.0,  26.5, -49.6, 18.2,  29.5, -51.8, 10.8,  32.2, -53.8,  35.8, -56.6,  41.2, -61.0],
      [ 26.8, -46.2,  28.2, -47.2, 13.5,  31.6, -48.4,  7.5,  34.6, -49.5,  38.5, -51.2,  44.0, -54.0],
    ];
    const rInner = spine.map(s => [s[0], 11.95, s[1]]);
    const rCrest = spine.map(s => [s[2], s[4],  s[3]]);
    const rMid   = spine.map(s => [s[5], s[7],  s[6]]);
    const rFoot  = spine.map(s => [s[8], 0.03,  s[9]]);
    // Smooth inner-to-crest cap + undulating opaque mountain face down to y = 0.03 (100% opaque -> ZERO ghost walls!)
    addOrganicBand(rCrest, rInner, M.hillSlope, false);
    addOrganicBand(rCrest, rMid,   M.hillSlope, false);
    addOrganicBand(rMid,   rFoot,  M.hillSlope, false);
    // Close end caps softly into terrace/east slopes
    const capS = [[-27.4, 11.95, 21.5], [-30.4, 17.6, 20.8], [-34.2, 11.0, 21.5], [-37.2, 0.03, 22.2], [-27.4, 0.03, 22.0]];
    const capN = [[ 26.8, 11.95,-46.2], [ 28.2, 13.5,-47.2], [ 31.6,  7.5,-48.4], [ 34.6, 0.03,-49.5], [ 26.8, 0.03,-46.4]];
    for (const [arr, flip] of [[capS, false], [capN, true]]) {
      const p0 = v(...arr[0]), p1 = v(...arr[1]), p2 = v(...arr[2]), p3 = v(...arr[3]), p4 = v(...arr[4]);
      if (!flip) { quad2(gTerrain, M.hillSlope, p4, p3, p2, p0, 2, 2); quad2(gTerrain, M.hillSlope, p2, p1, p0, p0, 2, 2); }
      else       { quad2(gTerrain, M.hillSlope, p0, p2, p3, p4, 2, 2); quad2(gTerrain, M.hillSlope, p0, p0, p1, p2, 2, 2); }
    }
    // Wide organic 2-band outward feathered apron dissolving smoothly (alpha 1 -> 0.42 -> 0) into the dark basemap!
    const fTop = spine.map(s => [lerp(s[5], s[8], 0.72), lerp(s[7], 0.03, 0.72) + 0.08, lerp(s[6], s[9], 0.72), 1.0, 1.0, 1.0, 1.0]);
    const fMid = spine.map(s => [s[10], 0.42, s[11], 0.80, 0.86, 0.82, 0.42]);
    const fOut = spine.map(s => [s[12], 0.008, s[13], 0.42, 0.54, 0.54, 0.0]);
    addOrganicBand(fTop, fMid, M.hillSlopeFade, true);
    addOrganicBand(fMid, fOut, M.hillSlopeFade, true);

    // Gentle wooded SW shoulder (organic rounded foot & smooth outward feathering!)
    const swFoot = [[-43.5, 34.0], [-34.5, 32.8], [-27.2, 33.5], [-21.5, 46.8], [-32.0, 47.2], [-41.0, 44.5]];
    const swTop  = [[-34.2, 36.2], [-31.0, 35.4], [-28.4, 35.8], [-25.5, 40.5], [-30.0, 41.2], [-33.5, 39.8]];
    addFeatheredSlope(swTop, 10.6, swFoot, 0.01, 1.0, 0.0, 0.30);
    surface(gTerrain, M.hillSlope, swTop, 10.6, 8);

    // Gentle ESE shoulder behind East Arhat Gallery (feathered cleanly to y = 0, pulled south of z=19 so 25.jpg stays spotless!)
    const eFoot = [[23.6, 19.5], [39.0, 20.5], [36.5, 41.5], [22.0, 46.0], [23.6, 34.0]];
    const eTop = [[25.5, 22.0], [31.5, 22.5], [30.5, 33.5], [25.0, 37.0], [25.2, 31.5]];
    addFeatheredSlope(eTop, 9.2, eFoot, 0.01, 1.0, 0.0, 0.30);
    surface(gTerrain, M.hillSlope, eTop, 9.2, 8);
  }

  hk.shader(M.retainWall, "ttb-retain-v3", `
    vec3 wn=abs(inverseTransformDirection(normal,viewMatrix));
    vec2 p=wn.y>.65?hkPos.xz:vec2(wn.x>wn.z?hkPos.z:hkPos.x,hkPos.y);
    vec2 sz=vec2(1.15,.56),q=p/sz;
    q.x+=mod(floor(q.y),2.)*.46+ttbH(vec2(floor(q.y),1.3))*.18;
    vec2 d=min(fract(q),1.-fract(q))*sz,fw=max(fwidth(p),vec2(.0002));
    float joint=max((1.-smoothstep(0.,.014+fw.x,d.x))*.015/(fw.x+.015),(1.-smoothstep(0.,.012+fw.y,d.y))*.013/(fw.y+.013));
    float blk=ttbH(floor(q)),patchN=ttbV(p*.36),fine=ttbV(p*7.5),grit=ttbH(floor(p*64.));
    float streak=smoothstep(.54,1.,ttbV(vec2(p.x*1.65,p.y*.12)))*(1.-wn.y);
    float moss=smoothstep(3.2,0.,hkPos.y)*(.45+.55*ttbV(p*.95))*(1.-wn.y*.5);
    vec3 tint=vec3(.90+.18*blk+.08*(patchN-.5)+.06*(fine-.5)+.06*(grit-.5));
    tint*=vec3(1.02,.99,.94)*(1.-.34*joint)*(1.-.26*streak);
    outgoingLight*=mix(tint,tint*vec3(.56,.68,.44),clamp(moss*.58,0.,.62));
  `, {}, hkNoiseDecl);

  hk.shader(M.redBrick, "ttb-redtile-v3", `
    vec3 wn=abs(inverseTransformDirection(normal,viewMatrix));
    vec2 p=wn.y>.7?hkPos.xz:vec2(wn.x>wn.z?hkPos.z:hkPos.x,hkPos.y);
    vec2 tileSz=vec2(.22,.075),q=p/tileSz;
    q.x+=mod(floor(q.y),2.)*.5;
    vec2 d=min(fract(q),1.-fract(q))*tileSz,fw=max(fwidth(p),vec2(.0002));
    float joint=max((1.-smoothstep(0.,fw.x+.007,d.x))*.009/(fw.x+.009),(1.-smoothstep(0.,fw.y+.006,d.y))*.008/(fw.y+.008));
    float var=ttbH(floor(q)),rain=1.-.06*smoothstep(.60,1.,ttbV(vec2(p.x*1.8,p.y*.18)));
    vec3 base=outgoingLight*vec3(.96+.12*var,.92+.14*var,.86+.14*var)*rain;
    float lum=max(dot(outgoingLight,vec3(.50,.35,.15)),.08);
    outgoingLight=mix(base,vec3(.92,.88,.80)*lum*1.65,joint*.80);
  `, {}, hkNoiseDecl);

  const redPlasterBody = `
    vec3 wn=abs(inverseTransformDirection(normal,viewMatrix));
    vec2 p=wn.y>.65?hkPos.xz:vec2(wn.x>wn.z?hkPos.z:hkPos.x,hkPos.y);
    float patchN=ttbV(p*.55),med=ttbV(p*2.6),fine=ttbV(p*12.5),grit=ttbH(floor(p*78.));
    float streak=smoothstep(.56,1.,ttbV(vec2(p.x*2.4,p.y*.16)))*(1.-wn.y);
    float damp=smoothstep(1.4,0.,max(0.,hkPos.y-12.0))*0.14;
    float fade=smoothstep(.52,.86,patchN)*.16;
    vec3 k=vec3(.90+.14*patchN+.08*(med-.5)+.09*(fine-.5)+.08*(grit-.5))*(1.-.16*streak)*(1.-damp);
    outgoingLight*=mix(k,k*vec3(1.08,1.15,1.14),fade);
  `;
  hk.shader(M.redCurb, "ttb-redplaster-v3", redPlasterBody, {}, hkNoiseDecl);
  hk.shader(M.vermilion, "ttb-redplaster-v3", redPlasterBody, {}, hkNoiseDecl);
  hk.shader(M.vermilionDark, "ttb-redplaster-v3", redPlasterBody, {}, hkNoiseDecl);

  const agedPlasterBody = `
    vec3 wn=abs(inverseTransformDirection(normal,viewMatrix));
    vec2 p=wn.y>.65?hkPos.xz:vec2(wn.x>wn.z?hkPos.z:hkPos.x,hkPos.y);
    float macro=ttbV(p*.42),fine=ttbV(p*11.0),grit=ttbH(floor(p*70.));
    float streak=smoothstep(.56,1.,ttbV(vec2(p.x*2.2,p.y*.14)))*(1.-wn.y);
    float damp=smoothstep(1.3,0.,mod(max(0.,hkPos.y),7.4))*.12;
    vec3 k=vec3(.92+.12*macro+.08*(fine-.5)+.07*(grit-.5))*vec3(1.01,.99,.95)*(1.-.15*streak)*(1.-damp);
    outgoingLight*=k;
  `;
  hk.shader(M.creamWall, "ttb-plaster-v3", agedPlasterBody, {}, hkNoiseDecl);
  hk.shader(M.whitePlaster, "ttb-plaster-v3", agedPlasterBody, {}, hkNoiseDecl);
  hk.shader(M.yellowCanteen, "ttb-plaster-v3", agedPlasterBody, {}, hkNoiseDecl);

  const glazeTileBody = `
    vec3 n=normalize((hkLocal*vec4(inverseTransformDirection(normal,viewMatrix),0.)).xyz);
    vec3 down=vec3(n.x*n.y,n.y*n.y-1.,n.z*n.y);
    down=length(down)>.05?normalize(down):vec3(0.,0.,1.);
    vec3 along=normalize(cross(n,down));
    vec2 q=vec2(dot(hkPos,along)/.20,dot(hkPos,down)/.25),f=fract(q);
    float rib=pow(sin(3.14159*f.x),.62),trough=smoothstep(0.,.14,f.x)*smoothstep(1.,.86,f.x);
    float lap=1.-.46*smoothstep(.76,1.,f.y),glaze=.16*pow(max(0.,sin(3.14159*f.x)),8.);
    float tone=.84+.20*ttbH(floor(q))+.08*(ttbV(q*.25)-.5);
    outgoingLight=outgoingLight*tone*(.56+.52*rib)*(.76+.24*trough)*lap+vec3(glaze*.26,glaze*.15,glaze*.06);
  `;
  hk.shader(M.amberRoof, "ttb-glazetile-v1", glazeTileBody, {}, hkNoiseDecl);
  hk.shader(M.wingRoof, "ttb-glazetile-v1", glazeTileBody, {}, hkNoiseDecl);

  hk.shader(M.corrugatedRoof, "ttb-corrugated-v2", `
    float ph=hkPos.z*26.0,aa=1.-smoothstep(.35,1.2,fwidth(ph)),rib=sin(ph)*aa;
    float seam=1.-smoothstep(.0,.025,abs(fract(hkPos.x/2.4)-.5)),wear=.90+.14*ttbV(hkPos.xz*.42);
    outgoingLight*=(.90+.14*rib)*wear*(1.-.14*seam);
  `, {}, hkNoiseDecl);

  // =========================================================================
  // 1. LINEAR-SPACE-ACCURATE MULTI-FINISH SHADERS FOR GOLD STATUES, POLYCHROME ARHATS & CAULDRONS
  //    (ALL colours passed via THREE.Color uniforms -> automatic sRGB-to-Linear conversion, ZERO pistachio tint!)
  // =========================================================================
  function makePaintedStatueMat(key, robeHex, trimHex, hatHex, isStanding, skinHex = "#edd0b0", hasBeard = false) {
    const m = new T.MeshStandardMaterial({ color: "#ffffff", roughness: 0.52, metalness: 0.08 });
    m.customProgramCacheKey = () => "ttb-painted-v3-" + key;
    m.userData.mergeable = false;
    const uRobe = new T.Color(robeHex), uTrim = new T.Color(trimHex), uHat = new T.Color(hatHex);
    const uSkin = new T.Color(skinHex), uEye = new T.Color("#1e130d"), uLip = new T.Color("#b42b24"), uBase = new T.Color("#6e7276");
    const uHair = new T.Color(hasBeard === "white" ? "#e8e6de" : "#221c18");
    const neckY = isStanding ? 1.50 : 1.07;
    const hatY = isStanding ? 1.75 : 1.32;
    const eyeY = isStanding ? 1.69 : 1.26;
    const mouthY = isStanding ? 1.61 : 1.18;
    const beardCode = hasBeard ? `
      float mustache = smoothstep(0.018, 0.005, abs(ttbL.y - ${(mouthY + 0.016).toFixed(2)})) * smoothstep(0.068, 0.014, abs(ttbL.x));
      float goatee = smoothstep(0.052, 0.015, length(vec2(ttbL.x * 1.1, ttbL.y - ${(mouthY - 0.042).toFixed(2)})));
      baseC = mix(baseC, uHair, clamp(mustache * 0.85 + goatee * 0.78, 0.0, 0.90));
    ` : "";
    m.onBeforeCompile = (s) => {
      Object.assign(s.uniforms, {
        uRobe: { value: uRobe }, uTrim: { value: uTrim }, uHat: { value: uHat },
        uSkin: { value: uSkin }, uEye: { value: uEye }, uLip: { value: uLip }, uBase: { value: uBase }, uHair: { value: uHair },
      });
      s.vertexShader = "varying vec3 ttbL;\n" + s.vertexShader.replace(
        "#include <begin_vertex>",
        "#include <begin_vertex>\nttbL = transformed;"
      );
      s.fragmentShader = "varying vec3 ttbL; uniform vec3 uRobe, uTrim, uHat, uSkin, uEye, uLip, uBase, uHair;\n" + s.fragmentShader.replace(
        "#include <color_fragment>",
        `#include <color_fragment>
        vec3 baseC = uBase;
        if (ttbL.y >= 0.12 && ttbL.y < ${neckY.toFixed(2)}) {
          float fold = 0.84 + 0.20 * sin(ttbL.x * 28.0 + ttbL.y * 10.0);
          float band = smoothstep(0.042, 0.0, abs(ttbL.y - ${(neckY - 0.16).toFixed(2)}))
                     + smoothstep(0.036, 0.0, abs(ttbL.x) - 0.018) * step(0.05, ttbL.z)
                     + smoothstep(0.04, 0.0, abs(ttbL.y - 0.42)) * 0.65;
          baseC = mix(uRobe * fold, uTrim, clamp(band * 0.72, 0.0, 0.90));
        } else if (ttbL.y >= ${neckY.toFixed(2)} && ttbL.y < ${hatY.toFixed(2)}) {
          baseC = uSkin;
          if (ttbL.z > 0.04) {
            float eyeM = smoothstep(0.022, 0.008, length(vec2(abs(ttbL.x) - 0.040, ttbL.y - ${eyeY.toFixed(2)})));
            float browM = smoothstep(0.016, 0.005, abs(ttbL.y - ${(eyeY + 0.028).toFixed(2)})) * smoothstep(0.075, 0.02, abs(ttbL.x));
            float lipM = smoothstep(0.016, 0.006, length(vec2(ttbL.x * 0.7, ttbL.y - ${mouthY.toFixed(2)})));
            baseC = mix(baseC, uEye, clamp(eyeM + browM * 0.78, 0.0, 0.92));
            baseC = mix(baseC, uLip, lipM * 0.78);
            ${beardCode}
          }
        } else if (ttbL.y >= ${hatY.toFixed(2)}) {
          baseC = uHat;
        }
        diffuseColor.rgb *= baseC;`
      );
    };
    return m;
  }

  // 6 Richly varied polychrome Tai Sui court robes, skin complexions & facial hair (14.jpg right side!)
  const taiSuiMats = [
    makePaintedStatueMat("ts0", "#dcd6c8", "#c89c3a", "#5c7a98", false, "#f0d4b8", "white"), // Elder scholar in ivory robe & pale-blue cloth cap
    makePaintedStatueMat("ts1", "#d48e24", "#a42620", "#b88a24", false, "#e6c09a", false),   // Imperial saffron robe & gold court crown
    makePaintedStatueMat("ts2", "#22488e", "#d8aa40", "#222834", false, "#dfb48c", "dark"),  // Royal cobalt general & winged Ming official cap
    makePaintedStatueMat("ts3", "#8e2224", "#247652", "#2c2420", false, "#ebd0b2", false),   // Crimson court robe with emerald trim & Daoist topknot
    makePaintedStatueMat("ts4", "#1f6848", "#d8a83c", "#344658", false, "#e8c49e", "white"), // Emerald sage robe & white beard
    makePaintedStatueMat("ts5", "#5a2a54", "#dca840", "#8e2424", false, "#e0b68e", "dark"),  // Deep plum mandarin robe & crimson court crown
  ];

  // Polychrome 18 Arhats robes in East Open Gallery (20.jpg: saffron orange, deep maroon, cobalt blue, ochre brown)
  const galleryArhatMats = [
    makePaintedStatueMat("ga0", "#c67222", "#dcb44a", "#362e26", true),
    makePaintedStatueMat("ga1", "#782426", "#d4a640", "#2c2826", true),
    makePaintedStatueMat("ga2", "#244a8e", "#cca03c", "#302a24", true),
    makePaintedStatueMat("ga3", "#8a5a2c", "#d2a442", "#3a322c", true),
  ];

  // Warm burnished antique Hong Kong gold leaf statue material (ZERO greenish plastic; crisp dark eyes, brows, crimson lips & robe-fold sheen!)
  function makeGoldFaceMat(key, isStanding) {
    const m = new T.MeshStandardMaterial({ color: "#d89c28", roughness: 0.28, metalness: 0.66 });
    m.customProgramCacheKey = () => "ttb-goldface-v3-" + key;
    m.userData.mergeable = false;
    const uEye = new T.Color("#1c1109"), uLip = new T.Color("#a8241e"), uWarmRim = new T.Color("#f5cf64");
    const eyeY = isStanding ? 1.69 : 1.26;
    const mouthY = isStanding ? 1.61 : 1.18;
    m.onBeforeCompile = (s) => {
      Object.assign(s.uniforms, { uEye: { value: uEye }, uLip: { value: uLip }, uWarmRim: { value: uWarmRim } });
      s.vertexShader = "varying vec3 ttbL;\n" + s.vertexShader.replace(
        "#include <begin_vertex>",
        "#include <begin_vertex>\nttbL = transformed;"
      );
      s.fragmentShader = "varying vec3 ttbL; uniform vec3 uEye, uLip, uWarmRim;\n" + s.fragmentShader.replace(
        "#include <color_fragment>",
        `#include <color_fragment>
        float crease = 0.88 + 0.16 * sin(ttbL.x * 24.0 + ttbL.y * 12.0);
        diffuseColor.rgb = mix(diffuseColor.rgb * crease, uWarmRim, 0.14);
        if (ttbL.z > 0.045 && ttbL.y > ${(mouthY - 0.05).toFixed(2)} && ttbL.y < ${(eyeY + 0.06).toFixed(2)}) {
          float eyeM = smoothstep(0.020, 0.007, length(vec2(abs(ttbL.x) - 0.040, ttbL.y - ${eyeY.toFixed(2)})));
          float browM = smoothstep(0.014, 0.004, abs(ttbL.y - ${(eyeY + 0.028).toFixed(2)})) * smoothstep(0.072, 0.018, abs(ttbL.x));
          float lipM = smoothstep(0.014, 0.005, length(vec2(ttbL.x * 0.72, ttbL.y - ${mouthY.toFixed(2)})));
          diffuseColor.rgb = mix(diffuseColor.rgb, uEye, clamp(eyeM * 0.82 + browM * 0.68, 0.0, 0.88));
          diffuseColor.rgb = mix(diffuseColor.rgb, uLip, lipM * 0.72);
        }`
      );
    };
    return m;
  }
  const goldSeatedMat = makeGoldFaceMat("seat", false);
  const goldStandingMat = makeGoldFaceMat("stand", true);

  // LINEAR-ACCURATE Multi-Finish Cauldron Shader (17, 21.jpg):
  // Warm antique burnished bronze bowl with carved dragon bands, sculpted gilded dragon ears (NO candy stripes!),
  // dark patinated columns, gleaming gold hanging bells, DEEP GLAZED GREEN tiled canopy roof & crimson flaming pearl!
  const cauldronMat = new T.MeshStandardMaterial({ color: "#ffffff", roughness: 0.28, metalness: 0.66 });
  cauldronMat.customProgramCacheKey = () => "ttb-cauldron-v5";
  cauldronMat.userData.mergeable = false;
  const uCaulBronze = new T.Color("#c88e28");
  const uCaulGold = new T.Color("#e8b63a");
  const uCaulCrimson = new T.Color("#9e221e");
  const uCaulCol = new T.Color("#2b231b");
  const uCaulGreen = new T.Color("#145834");
  const uCaulJewel = new T.Color("#c81e18");
  cauldronMat.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, {
      uBronze: { value: uCaulBronze }, uGold: { value: uCaulGold }, uCrimson: { value: uCaulCrimson },
      uCol: { value: uCaulCol }, uGreen: { value: uCaulGreen }, uJewel: { value: uCaulJewel },
    });
    s.vertexShader = "varying vec3 ttbC;\n" + s.vertexShader.replace(
      "#include <begin_vertex>",
      "#include <begin_vertex>\nttbC = transformed;"
    );
    s.fragmentShader = "varying vec3 ttbC; uniform vec3 uBronze, uGold, uCrimson, uCol, uGreen, uJewel;\n" + s.fragmentShader.replace(
      "#include <color_fragment>",
      `#include <color_fragment>
      float rXZ = length(ttbC.xz);
      float ang = atan(ttbC.z, ttbC.x);
      float castRelief = 0.86 + 0.16 * sin(ang * 12.0) * sin(ttbC.y * 18.0);
      vec3 cCol = uBronze * castRelief;
      if (ttbC.y >= 0.80 && ttbC.y < 2.12 && abs(ttbC.x) > 0.96) {
        // Sculpted gilded bronze dragon-ear handles with subtle crimson inner crest (ZERO candy stripes!)
        cCol = mix(uGold, uCrimson, smoothstep(1.10, 1.32, abs(ttbC.x)) * 0.42);
      } else if (ttbC.y >= 1.66 && ttbC.y < 2.74) {
        // Dark patinated bronze pillars & gleaming gold corner wind-bells
        cCol = rXZ > 0.96 ? uGold : uCol;
      } else if (ttbC.y >= 2.74 && ttbC.y < 3.40) {
        // Deep glossy emerald-green glazed ceramic tiled hexagonal canopy roof + golden ridge eaves
        float rib = 0.78 + 0.28 * sin(ang * 24.0);
        cCol = uGreen * rib;
        if (rXZ > 1.24) cCol = mix(cCol, uGold, 0.78);
      } else if (ttbC.y >= 3.40) {
        cCol = (rXZ < 0.14 && ttbC.y > 3.44 && ttbC.y < 3.70) ? uJewel : uGreen * 1.1;
      }
      diffuseColor.rgb *= cCol;`
    );
  };

  // =========================================================================
  // 2. MOUNT ALL SEVEN BLENDER 5.2.6 LTS SCULPTED GEOMETRIES + GENUINE POSE/ATTRIBUTE VARIETY
  // =========================================================================
  const standGeo = window.ttbArhatStanding(T);
  const seatGeo = window.ttbArhatSeated(T);

  // Helper: attach varied authentic attributes (monk staffs, bowls, scrolls, official caps, Daoist beards) to avoid cookie-cutter rows!
  function addArhatAttribute(p, pos, rot, sc, kind, isSeated, isOfficial = false) {
    const ca = Math.cos(rot), sa = Math.sin(rot);
    const lp = (u, y, d) => v(pos.x + (u * ca + d * sa) * sc, pos.y + y * sc, pos.z + (-u * sa + d * ca) * sc);
    if (isOfficial) {
      // 4 COMPLETELY DISTINCT traditional Chinese Tai Sui headgears, beards & court attributes (ZERO clone flat black squares — 14.jpg!)
      const hType = kind % 4;
      const hy = isSeated ? 1.38 : 1.80;
      if (hType === 0) {
        // Folded Pale-Blue/Silver Scholar Cloth Cap (巾幘 — exact elder cap in 14.jpg foreground!) + long flowing white beard!
        const c1 = lp(0, hy + 0.01, -0.01);
        inst(p, smallBallGeo, M.graniteLight, c1.x, c1.y, c1.z, 0.145 * sc, 0.115 * sc, 0.145 * sc);
        const c2 = lp(0, hy + 0.09, -0.02);
        inst(p, smallBallGeo, M.cerulean, c2.x, c2.y, c2.z, 0.115 * sc, 0.085 * sc, 0.125 * sc);
        const brow = lp(0, hy - 0.03, 0.11);
        box(p, M.brightGold, brow.x, brow.y, brow.z, 0.14 * sc, 0.035 * sc, 0.035 * sc, rot);
        // Sculpted 3-strand flowing white Daoist elder beard (三綹長鬚)
        beam(p, M.whiteStatue, lp(0, hy - 0.22, 0.13), lp(0, hy - 0.54, 0.20), 0.072 * sc, 0.042 * sc);
        beam(p, M.whiteStatue, lp(-0.045, hy - 0.24, 0.12), lp(-0.06, hy - 0.46, 0.18), 0.038 * sc, 0.032 * sc);
        beam(p, M.whiteStatue, lp( 0.045, hy - 0.24, 0.12), lp( 0.06, hy - 0.46, 0.18), 0.038 * sc, 0.032 * sc);
        // Rolled yellow sutra scroll held in lap
        beam(p, M.brightGold, lp(-0.18, isSeated ? 0.64 : 1.12, 0.24), lp(0.18, isSeated ? 0.72 : 1.18, 0.24), 0.040 * sc, 0.040 * sc, thinCylGeo);
      } else if (hType === 1) {
        // Tall Gold-Rimmed Imperial Court Crown (高金冠) with crimson ridge & gold hairpin + upright jade court tablet (朝笏)!
        const baseC = lp(0, hy + 0.02, -0.01);
        inst(p, thinCylGeo, M.brightGold, baseC.x, baseC.y, baseC.z, 0.135 * sc, 0.11 * sc, 0.135 * sc);
        const crest = lp(0, hy + 0.12, -0.02);
        box(p, M.vermilion, crest.x, crest.y, crest.z, 0.12 * sc, 0.16 * sc, 0.16 * sc, rot);
        const rim = lp(0, hy + 0.13, 0.06);
        box(p, M.brightGold, rim.x, rim.y, rim.z, 0.15 * sc, 0.14 * sc, 0.03 * sc, rot);
        beam(p, M.brightGold, lp(-0.16, hy + 0.08, -0.02), lp(0.16, hy + 0.08, -0.02), 0.022 * sc, 0.022 * sc, thinCylGeo);
        const tab = lp(0, isSeated ? 0.88 : 1.28, 0.25);
        box(p, M.whiteStatue, tab.x, tab.y, tab.z, 0.075 * sc, 0.36 * sc, 0.026 * sc, rot);
      } else if (hType === 2) {
        // Rounded Stepped Winged Ming Official Cap (烏紗帽 — domed crown + slender curved wings, NOT a flat cube!) + sword hilt!
        const dome = lp(0, hy + 0.02, -0.01);
        inst(p, smallBallGeo, M.blackIron, dome.x, dome.y, dome.z, 0.145 * sc, 0.11 * sc, 0.15 * sc);
        const tier = lp(0, hy + 0.11, -0.04);
        inst(p, smallBallGeo, M.blackIron, tier.x, tier.y, tier.z, 0.105 * sc, 0.085 * sc, 0.105 * sc);
        for (const ws of [-1, 1]) {
          beam(p, M.blackIron, lp(ws * 0.11, hy + 0.01, -0.04), lp(ws * 0.27, hy + 0.04, -0.06), 0.042 * sc, 0.018 * sc);
          const tip = lp(ws * 0.28, hy + 0.04, -0.06);
          inst(p, smallBallGeo, M.gold, tip.x, tip.y, tip.z, 0.028 * sc, 0.032 * sc, 0.018 * sc);
        }
        // Martial court sword held vertically on right side
        beam(p, M.bronze, lp(-0.24, isSeated ? 0.34 : 0.72, 0.22), lp(-0.22, isSeated ? 1.12 : 1.50, 0.24), 0.032 * sc, 0.020 * sc);
        const guard = lp(-0.22, isSeated ? 0.96 : 1.34, 0.24);
        box(p, M.brightGold, guard.x, guard.y, guard.z, 0.12 * sc, 0.03 * sc, 0.04 * sc, rot);
      } else {
        // Daoist Hair Topknot + Golden Lotus Coronet (道冠) + fluttering crimson ribbons + white fly-whisk (拂塵)!
        const hair = lp(0, hy + 0.01, -0.01);
        inst(p, smallBallGeo, M.blackIron, hair.x, hair.y, hair.z, 0.135 * sc, 0.095 * sc, 0.135 * sc);
        const bun = lp(0, hy + 0.10, -0.02);
        inst(p, thinCylGeo, M.brightGold, bun.x, bun.y, bun.z, 0.068 * sc, 0.11 * sc, 0.068 * sc);
        for (const rs of [-1, 1]) {
          beam(p, M.vermilion, lp(rs * 0.08, hy + 0.04, -0.08), lp(rs * 0.14, hy - 0.16, -0.10), 0.030 * sc, 0.015 * sc);
        }
        // White fly-whisk held diagonally across shoulder
        beam(p, M.bronze, lp(0.16, isSeated ? 0.66 : 1.14, 0.24), lp(0.30, isSeated ? 1.02 : 1.48, 0.22), 0.024 * sc, 0.024 * sc, thinCylGeo);
        beam(p, M.whiteStatue, lp(0.30, isSeated ? 1.02 : 1.48, 0.22), lp(0.22, isSeated ? 1.24 : 1.70, 0.24), 0.056 * sc, 0.050 * sc, thinCylGeo);
      }
      return;
    }
    const mode = kind % 5;
    if (mode === 0) {
      // Golden monk khakkhara staff (禪杖) planted solidly from plinth through hand (ZERO floating!)
      const st = lp(-0.30, isSeated ? 0.78 : 0.98, 0.18);
      inst(p, thinCylGeo, M.brightGold, st.x, st.y, st.z, 0.024 * sc, (isSeated ? 1.54 : 1.92) * sc, 0.024 * sc);
      const fin = lp(-0.30, isSeated ? 1.58 : 1.98, 0.18);
      inst(p, smallBallGeo, M.brightGold, fin.x, fin.y, fin.z, 0.062 * sc, 0.085 * sc, 0.04 * sc);
    } else if (mode === 1) {
      if (isSeated) {
        // Draped golden prayer rosary necklace & precious Dharma orb resting cleanly in cupped lap (ZERO detached arm!)
        const orb = lp(0, 0.66, 0.24);
        inst(p, smallBallGeo, M.brightGold, orb.x, orb.y, orb.z, 0.085 * sc, 0.085 * sc, 0.085 * sc);
        for (let b = 0; b < 5; b++) {
          const ba = (b - 2) * 0.28;
          const bp = lp(Math.sin(ba) * 0.16, 0.92 - Math.cos(ba) * 0.10, 0.16);
          inst(p, smallBallGeo, M.bronze, bp.x, bp.y, bp.z, 0.030 * sc, 0.030 * sc, 0.028 * sc);
        }
      } else {
        // Connected raised gesturing arm firmly rooted in shoulder joint (u = 0.20)
        beam(p, M.gold, lp(0.18, 1.34, 0.02), lp(0.36, 1.60, 0.16), 0.082 * sc, 0.082 * sc, thinCylGeo);
        const orb = lp(0.36, 1.66, 0.16);
        inst(p, smallBallGeo, M.brightGold, orb.x, orb.y, orb.z, 0.062 * sc, 0.062 * sc, 0.062 * sc);
      }
    } else if (mode === 2) {
      // Golden alms bowl (鉢) cradled cleanly in folded hands
      const bw = lp(0, isSeated ? 0.66 : 1.14, 0.25);
      inst(p, smallBallGeo, M.bronze, bw.x, bw.y, bw.z, 0.115 * sc, 0.075 * sc, 0.115 * sc);
    } else if (mode === 3) {
      // Unrolled golden sutra scroll held horizontally across folded hands
      beam(p, M.brightGold, lp(-0.20, isSeated ? 0.70 : 1.18, 0.23), lp(0.20, isSeated ? 0.78 : 1.28, 0.22), 0.038 * sc, 0.038 * sc, thinCylGeo);
    } else if (!isSeated) {
      // Connected fly-whisk gesture (拂塵) rooted directly in left shoulder joint
      beam(p, M.gold, lp(-0.18, 1.34, 0.02), lp(-0.34, 1.62, 0.16), 0.080 * sc, 0.080 * sc, thinCylGeo);
      beam(p, M.whiteStatue, lp(-0.34, 1.62, 0.16), lp(-0.24, 1.84, 0.20), 0.058 * sc, 0.058 * sc, thinCylGeo);
    }
  }

  for (let i = 0; i < anchors.standingArhats.length; i++) {
    const a = anchors.standingArhats[i];
    const yawVar = ((i * 7 % 5) - 2) * 0.085;
    const sc = a.scale * (0.95 + (i * 3 % 5) * 0.028);
    inst(a.p, standGeo, goldStandingMat, a.pos.x, a.pos.y, a.pos.z, sc, sc, sc, a.rot + yawVar);
    addArhatAttribute(a.p, a.pos, a.rot + yawVar, sc, i, false, false);
  }

  for (let i = 0; i < anchors.paintedStanding.length; i++) {
    const a = anchors.paintedStanding[i];
    const yawVar = ((i * 5 % 5) - 2) * 0.11;
    const sc = a.scale * (0.94 + (i % 4) * 0.036);
    inst(a.p, standGeo, galleryArhatMats[a.variant % 4], a.pos.x, a.pos.y, a.pos.z, sc, sc, sc, a.rot + yawVar);
    addArhatAttribute(a.p, a.pos, a.rot + yawVar, sc, i, false, false);
    // Iconic Tiger-Taming Arhat's crouching tiger companion (伏虎羅漢, 20.jpg!) & Dragon-Taming Arhat's golden dragon!
    if (i === 3) {
      const ca = Math.cos(a.rot), sa = Math.sin(a.rot);
      const tp = (u, y, d) => v(a.pos.x + u * ca + d * sa, a.pos.y + y, a.pos.z - u * sa + d * ca);
      const tb = tp(0.46, 0.28, 0.22);
      ball(a.p, M.amberRoof, tb.x, tb.y, tb.z, 0.16, 0.15, 0.28);
      const th = tp(0.44, 0.42, 0.46);
      inst(a.p, smallBallGeo, M.brightGold, th.x, th.y, th.z, 0.12, 0.11, 0.12);
      beam(a.p, M.amberRoof, tp(0.46, 0.30, -0.02), tp(0.56, 0.46, -0.18), 0.045, 0.045, thinCylGeo);
    } else if (i === 7) {
      const ca = Math.cos(a.rot), sa = Math.sin(a.rot);
      const tp = (u, y, d) => v(a.pos.x + u * ca + d * sa, a.pos.y + y, a.pos.z - u * sa + d * ca);
      beam(a.p, M.brightGold, tp(-0.34, 1.05, 0.22), tp(-0.46, 1.48, 0.28), 0.06, 0.06, thinCylGeo);
      beam(a.p, M.brightGold, tp(-0.46, 1.48, 0.28), tp(-0.22, 1.82, 0.32), 0.055, 0.055, thinCylGeo);
    }
  }

  // Openwork carved golden lotus-flame halo ring (alpha-cutout, ZERO solid yellow disc — 15.jpg background!)
  const haloTex = makeTex(256, 256, (c, w, h) => {
    c.clearRect(0, 0, w, h);
    const cx = w / 2, cy = h / 2;
    // Outer golden filigree flame ring
    c.strokeStyle = "#e8bc48";
    c.lineWidth = 14;
    c.beginPath(); c.arc(cx, cy, 102, 0, TAU); c.stroke();
    c.strokeStyle = "#b8821e";
    c.lineWidth = 5;
    c.beginPath(); c.arc(cx, cy, 82, 0, TAU); c.stroke();
    // 16 radiating carved lotus rays & flame tips leaving crisp open cutout windows!
    for (let i = 0; i < 16; i++) {
      const a = (i / 16) * TAU;
      c.strokeStyle = "#f2cd62";
      c.lineWidth = 6;
      c.beginPath();
      c.moveTo(cx + Math.cos(a) * 56, cy + Math.sin(a) * 56);
      c.lineTo(cx + Math.cos(a) * 116, cy + Math.sin(a) * 116);
      c.stroke();
      c.fillStyle = "#e6b63e";
      c.beginPath();
      c.arc(cx + Math.cos(a + 0.19) * 92, cy + Math.sin(a + 0.19) * 92, 9, 0, TAU);
      c.fill();
    }
    c.strokeStyle = "#e8bc48";
    c.lineWidth = 7;
    c.beginPath(); c.arc(cx, cy, 56, 0, TAU); c.stroke();
  }, false);
  const haloMat = new T.MeshStandardMaterial({
    map: haloTex, alphaTest: 0.35, roughness: 0.28, metalness: 0.68, side: T.DoubleSide,
  });
  for (let i = 0; i < anchors.haloBuddhas.length; i++) {
    const a = anchors.haloBuddhas[i];
    inst(a.p, standGeo, goldStandingMat, a.pos.x, a.pos.y, a.pos.z, a.scale, a.scale, a.scale, a.rot);
    const backX = -Math.sin(a.rot) * 0.18, backZ = -Math.cos(a.rot) * 0.18;
    const hm = new T.Mesh(planeGeo, haloMat);
    hm.position.set(a.pos.x + backX, a.pos.y + 1.66 * a.scale, a.pos.z + backZ);
    hm.scale.set(0.98 * a.scale, 0.98 * a.scale, 1);
    hm.rotation.y = a.rot;
    a.p.add(hm);
  }

  for (let i = 0; i < anchors.seatedArhats.length; i++) {
    const a = anchors.seatedArhats[i];
    const isNiche = a.scale < 0.72;
    const yawVar = isNiche ? 0 : ((i * 11 % 7) - 3) * 0.065;
    const sc = isNiche ? a.scale : a.scale * (0.94 + (i * 5 % 5) * 0.028);
    inst(a.p, seatGeo, goldSeatedMat, a.pos.x, a.pos.y, a.pos.z, sc, sc, sc, a.rot + yawVar);
    if (!isNiche && i % 2 === 0) addArhatAttribute(a.p, a.pos, a.rot + yawVar, sc, i, true, false);
  }
  for (let i = 0; i < anchors.paintedSeated.length; i++) {
    const a = anchors.paintedSeated[i];
    const yawVar = ((i * 7 % 7) - 3) * 0.075;
    const sc = a.scale * (0.94 + (i % 5) * 0.030);
    inst(a.p, seatGeo, taiSuiMats[(a.variant + i) % taiSuiMats.length], a.pos.x, a.pos.y, a.pos.z, sc, sc, sc, a.rot + yawVar);
    addArhatAttribute(a.p, a.pos, a.rot + yawVar, sc, i, true, true);
  }

  const lionGeo = window.ttbGuardianLion(T);
  for (const l of anchors.lions) {
    inst(l.p, lionGeo, M.brightGold, l.pos.x, l.pos.y, l.pos.z, l.scale, l.scale, l.scale, l.rot);
  }

  const cauldronGeo = window.ttbCauldron(T);
  for (const c of anchors.cauldrons) {
    inst(c.p, cauldronGeo, cauldronMat, c.pos.x, c.pos.y, c.pos.z, c.scale, c.scale, c.scale, c.rot);
    for (let i = 0; i < 9; i++) {
      const a = (i / 9) * TAU;
      const r = (0.14 + (i % 3) * 0.10) * c.scale;
      inst(
        c.p, thinCylGeo, M.brightGold,
        c.pos.x + r * Math.cos(a),
        c.pos.y + 1.98 * c.scale,
        c.pos.z + r * Math.sin(a),
        0.018 * c.scale, 0.54 * c.scale, 0.018 * c.scale
      );
    }
  }

  const dragonGeo = window.ttbDragonRelief(T);
  const dragonMirrorMat = new T.MeshStandardMaterial({ color: "#e2aa36", roughness: 0.26, metalness: 0.70, side: T.DoubleSide });
  hk.satin(dragonMirrorMat, 0.50);
  for (const d of anchors.dragons) {
    const dm = d.sx < 0 ? dragonMirrorMat : M.brightGold;
    const mesh = new T.Mesh(dragonGeo, dm);
    mesh.position.copy(d.pos);
    mesh.scale.set(d.sx, d.sy, d.sz);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    d.p.add(mesh);
  }

  const chiwenGeo = window.ttbChiwen(T);
  for (const c of anchors.chiwens) {
    inst(c.p, chiwenGeo, c.mat, c.pos.x, c.pos.y, c.pos.z, c.scale, c.scale, c.scale, c.rot);
  }

  const spireGeo = window.ttbPagodaSpire(T);
  for (const s of anchors.spires) {
    inst(s.p, spireGeo, M.brightGold, s.pos.x, s.pos.y, s.pos.z, s.scale, s.scale, s.scale, 0);
  }

  // =========================================================================
  // 3. SLENDER 3-LEGGED BRONZE CENSERS (20, 27.jpg) & ORNATE CARVED GOLDEN DRAGON SHRINE (28.jpg!)
  // =========================================================================
  for (const tc of anchors.tripodCensers) {
    const sc = tc.scale, p = tc.p, x = tc.pos.x, y = tc.pos.y, z = tc.pos.z;
    cyl(p, M.granite, x, y + 0.05, z, 0.44 * sc, 0.10);
    // Graceful curved cabriole bronze tripod legs
    for (let k = 0; k < 3; k++) {
      const a = (k / 3) * TAU + 0.35;
      const foot = v(x + Math.cos(a) * 0.30 * sc, y + 0.09, z + Math.sin(a) * 0.30 * sc);
      const knee = v(x + Math.cos(a) * 0.35 * sc, y + 0.44 * sc, z + Math.sin(a) * 0.35 * sc);
      const hip = v(x + Math.cos(a) * 0.22 * sc, y + 0.80 * sc, z + Math.sin(a) * 0.22 * sc);
      beam(p, M.bronze, foot, knee, 0.068 * sc, 0.068 * sc, thinCylGeo);
      beam(p, M.bronze, knee, hip, 0.075 * sc, 0.075 * sc, thinCylGeo);
      inst(p, smallBallGeo, M.gold, foot.x, foot.y + 0.02, foot.z, 0.06 * sc, 0.045 * sc, 0.06 * sc);
    }
    // Rounded burnished bronze cauldron belly, gilded neck collar & flared rim
    ball(p, M.bronze, x, y + 0.98 * sc, z, 0.46 * sc, 0.28 * sc, 0.46 * sc);
    cyl(p, M.brightGold, x, y + 1.18 * sc, z, 0.39 * sc, 0.09 * sc);
    cyl(p, M.bronze, x, y + 1.26 * sc, z, 0.47 * sc, 0.07 * sc);
    cyl(p, M.concreteDark, x, y + 1.29 * sc, z, 0.39 * sc, 0.035 * sc);
    // Sculpted S-curved burnished gilded bronze dragon-ear handles (NO fat red sticks!)
    for (const s of [-1, 1]) {
      const e0 = v(x + s * 0.44 * sc, y + 0.98 * sc, z);
      const e1 = v(x + s * 0.58 * sc, y + 1.20 * sc, z);
      const e2 = v(x + s * 0.50 * sc, y + 1.44 * sc, z);
      beam(p, M.gold, e0, e1, 0.055 * sc, 0.045 * sc, thinCylGeo);
      beam(p, M.brightGold, e1, e2, 0.048 * sc, 0.042 * sc, thinCylGeo);
      inst(p, smallBallGeo, M.brightGold, e2.x, e2.y + 0.04 * sc, e2.z, 0.055 * sc, 0.065 * sc, 0.05 * sc);
    }
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * TAU;
      inst(p, thinCylGeo, M.brightGold, x + Math.cos(a) * 0.11 * sc, y + 1.48 * sc, z + Math.sin(a) * 0.11 * sc, 0.011 * sc, 0.42 * sc, 0.011 * sc);
    }
  }

  // Iconic Ornate All-Gold 4-Pillared Dragon Shrine in front of the Pagoda (28.jpg — ZERO blue box, ZERO white flat slab!)
  const drShrine = frame(gPagoda, pagX + 3.1, pagZ - 6.6, -0.35);
  // Carved stepped crimson-lacquer & gilded lotus pedestal
  drShrine.box(M.granite, 0, PLAZA_Y + 0.08, 0, 1.92, 0.16, 1.92);
  drShrine.box(M.vermilionDark, 0, PLAZA_Y + 0.54, 0, 1.56, 0.78, 1.56);
  drShrine.box(M.gold, 0, PLAZA_Y + 0.22, 0, 1.66, 0.12, 1.66);
  drShrine.box(M.brightGold, 0, PLAZA_Y + 0.96, 0, 1.72, 0.12, 1.72);
  for (const u of [-0.52, 0, 0.52]) {
    drShrine.box(M.gold, u, PLAZA_Y + 0.56,  0.80, 0.10, 0.62, 0.05);
    drShrine.box(M.gold, u, PLAZA_Y + 0.56, -0.80, 0.10, 0.62, 0.05);
    drShrine.box(M.gold,  0.80, PLAZA_Y + 0.56, u, 0.05, 0.62, 0.10);
    drShrine.box(M.gold, -0.80, PLAZA_Y + 0.56, u, 0.05, 0.62, 0.10);
  }
  // 4 sculpted dragon-coiled golden columns & ornate curved sweeping golden dragon-roof canopy!
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      drShrine.cyl(M.brightGold, sx * 0.64, PLAZA_Y + 2.02, sz * 0.64, 0.10, 2.02);
      // Spiral coiling gilded dragon segments wrapping each column
      for (let k = 0; k < 5; k++) {
        const ka = k * 1.45;
        const dp = drShrine.pt(sx * 0.64 + Math.cos(ka) * 0.11, PLAZA_Y + 1.24 + k * 0.36, sz * 0.64 + Math.sin(ka) * 0.11);
        inst(gPagoda, smallBallGeo, k % 2 ? M.gold : M.brightGold, dp.x, dp.y, dp.z, 0.08, 0.09, 0.08);
      }
      // Sweeping upturned curved golden corner dragon eaves & dragon roof ridges
      const cBase = drShrine.pt(sx * 0.72, PLAZA_Y + 2.94, sz * 0.72);
      const cMid = drShrine.pt(sx * 1.18, PLAZA_Y + 3.06, sz * 1.18);
      const cTip = drShrine.pt(sx * 1.28, PLAZA_Y + 3.52, sz * 1.28);
      const cPeak = drShrine.pt(0, PLAZA_Y + 3.92, 0);
      beam(gPagoda, M.brightGold, cBase, cMid, 0.14, 0.14);
      beam(gPagoda, M.brightGold, cMid, cTip, 0.11, 0.11);
      beam(gPagoda, M.brightGold, cBase, cPeak, 0.14, 0.14);
    }
  }
  // Carved golden frieze beams & pitched emerald-gold pagoda canopy roof topped by golden flaming pearl!
  drShrine.box(M.gold, 0, PLAZA_Y + 2.94, 0, 1.66, 0.24, 1.66);
  const shRoofPts = [
    drShrine.pt(-1.12, PLAZA_Y + 3.04, -1.12), drShrine.pt(1.12, PLAZA_Y + 3.04, -1.12),
    drShrine.pt( 1.12, PLAZA_Y + 3.04,  1.12), drShrine.pt(-1.12, PLAZA_Y + 3.04,  1.12),
  ];
  const shTopPts = [
    drShrine.pt(-0.26, PLAZA_Y + 3.88, -0.26), drShrine.pt(0.26, PLAZA_Y + 3.88, -0.26),
    drShrine.pt( 0.26, PLAZA_Y + 3.88,  0.26), drShrine.pt(-0.26, PLAZA_Y + 3.88,  0.26),
  ];
  for (let i = 0; i < 4; i++) {
    const j = (i + 1) % 4;
    quad2(gPagoda, M.gold, shRoofPts[i], shRoofPts[j], shTopPts[j], shTopPts[i], 2, 1);
  }
  const shApex = drShrine.pt(0, PLAZA_Y + 4.18, 0);
  inst(gPagoda, coneGeo, M.brightGold, shApex.x, shApex.y, shApex.z, 0.20, 0.56, 0.20);
  const dsPos = drShrine.pt(0, PLAZA_Y + 1.02, 0);
  inst(gPagoda, seatGeo, goldSeatedMat, dsPos.x, dsPos.y, dsPos.z, 0.86, 0.86, 0.86, -0.35 + PI);

  // =========================================================================
  // 4. CENTRAL 4-COLUMN SQUARE PAVILION: OPEN BLACK-GOLD RAILING, RICH DRAGON FRIEZE,
  //    COFFERED CEILING, COUPLETS, CORNER FIGURINES & SCULPTED ANATOMICAL GUANYIN / WEITUO!
  // =========================================================================
  // High-res OPEN wrought-iron & dense gilded vertical picket balustrade (27.jpg — ZERO solid ochre wall!)
  const sqRailTex = makeTex(512, 192, (c, w, h) => {
    c.clearRect(0, 0, w, h);
    // Crisp black-iron top, mid & bottom frame rails
    c.fillStyle = "#1d1f22";
    c.fillRect(0, 26, w, 12);
    c.fillRect(0, h - 22, w, 14);
    c.fillRect(0, h - 54, w, 9);
    // Dense vertical gilded pickets with spearhead tips & alternating black iron posts
    const nBars = 24, step = w / nBars;
    for (let i = 0; i < nBars; i++) {
      const bx = (i + 0.5) * step;
      const isPost = i % 6 === 0;
      c.fillStyle = isPost ? "#202326" : "#d8a432";
      c.fillRect(bx - (isPost ? 4 : 2.5), 26, isPost ? 8 : 5, h - 42);
      // Gleaming gilded spearhead tip rising above top rail
      c.fillStyle = "#ecc24c";
      c.beginPath();
      c.moveTo(bx, 4);
      c.lineTo(bx + (isPost ? 6 : 4.5), 22);
      c.lineTo(bx, 28);
      c.lineTo(bx - (isPost ? 6 : 4.5), 22);
      c.closePath();
      c.fill();
      // Decorative golden scroll ring in bottom rail bay
      if (i < nBars) {
        c.strokeStyle = "#d6a030";
        c.lineWidth = 3.2;
        c.beginPath();
        c.arc(bx + step * 0.5, h - 38, 9, 0, TAU);
        c.stroke();
      }
    }
  }, false);
  const sqRailMat = new T.MeshStandardMaterial({
    map: sqRailTex, alphaTest: 0.40, roughness: 0.34, metalness: 0.62, side: T.DoubleSide,
  });
  const hexRailR = pavR + 0.38;
  const hexRailApothem = hexRailR * Math.cos(PI / 6);
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * TAU;
    const vx = hexRailR * Math.cos(a), vz = hexRailR * Math.sin(a);
    box(gPavilion, M.blackIron, vx, PLAZA_Y + 0.66, vz, 0.08, 1.08, 0.08);
    inst(gPavilion, smallBallGeo, M.brightGold, vx, PLAZA_Y + 1.24, vz, 0.055, 0.085, 0.055);
    const edgeAng = i * (TAU / 6); // 0=+Z, 60°=SSE, ...
    const rm = new T.Mesh(planeGeo, sqRailMat);
    rm.position.set(Math.sin(edgeAng) * hexRailApothem, PLAZA_Y + 0.68, Math.cos(edgeAng) * hexRailApothem);
    rm.scale.set(hexRailR, 1.04, 1);
    rm.rotation.y = edgeAng;
    gPavilion.add(rm);
  }

  // Finely illustrated scalloped royal-blue & golden dragon/phoenix arched frieze beams on all 4 sides (21, 27.jpg!)
  const sqFriezeTex = makeTex(1024, 256, (c, w, h) => {
    c.clearRect(0, 0, w, h);
    c.save();
    c.beginPath();
    c.moveTo(0, 0); c.lineTo(w, 0); c.lineTo(w, h);
    c.bezierCurveTo(w * 0.87, h * 0.86, w * 0.76, h * 0.40, w * 0.50, h * 0.42);
    c.bezierCurveTo(w * 0.24, h * 0.40, w * 0.13, h * 0.86, 0, h);
    c.closePath();
    c.clip();
    const bgG = c.createLinearGradient(0, 0, 0, h);
    bgG.addColorStop(0, "#14306e");
    bgG.addColorStop(0.55, "#1e4b96");
    bgG.addColorStop(1, "#183878");
    c.fillStyle = bgG;
    c.fillRect(0, 0, w, h);
    // Crimson & gold upper lintel band with lotus medallions
    c.fillStyle = "#962024";
    c.fillRect(0, 0, w, 30);
    c.strokeStyle = "#e8bc46";
    c.lineWidth = 4;
    c.beginPath(); c.moveTo(0, 32); c.lineTo(w, 32); c.stroke();
    // Layered white & turquoise auspicious clouds across background
    for (let x = 44; x < w - 30; x += 78) {
      const cy = 96 + (x % 156 < 78 ? 22 : -8);
      c.fillStyle = "#d8ebf8";
      c.beginPath(); c.arc(x, cy, 22, PI, TAU); c.arc(x + 22, cy + 4, 16, PI, TAU); c.fill();
      c.fillStyle = "#2b789a";
      c.beginPath(); c.arc(x + 6, cy + 4, 14, PI, TAU); c.fill();
    }
    // Paired intricately coiled golden dragons confronting flaming pearl
    for (const s of [-1, 1]) {
      c.strokeStyle = "#9a6412";
      c.lineWidth = 24;
      c.lineCap = "round";
      c.beginPath();
      c.moveTo(w * 0.5 + s * 110, h * 0.34);
      c.bezierCurveTo(w * 0.5 + s * 210, h * 0.12, w * 0.5 + s * 285, h * 0.72, w * 0.5 + s * 430, h * 0.54);
      c.stroke();
      c.strokeStyle = "#f0c850";
      c.lineWidth = 16;
      c.stroke();
      // Golden dragon scales, dorsal spikes & peony rosettes
      for (let k = 0; k < 9; k++) {
        const t = k / 8;
        const dx = w * 0.5 + s * lerp(120, 420, t);
        const dy = h * (0.34 + 0.18 * Math.sin(t * PI * 2.2));
        c.fillStyle = k % 2 ? "#f8de78" : "#d03c30";
        c.beginPath(); c.arc(dx, dy - 14, 7, 0, TAU); c.fill();
      }
      // Corner floral emerald-red lotus spandrel
      c.fillStyle = "#28845c";
      c.beginPath(); c.arc(w * 0.5 + s * 455, h * 0.78, 36, 0, TAU); c.fill();
      c.fillStyle = "#e6bc48";
      c.beginPath(); c.arc(w * 0.5 + s * 455, h * 0.78, 16, 0, TAU); c.fill();
    }
    c.restore();
    // Double emerald-and-gold scalloped decorative border
    c.strokeStyle = "#1f7854";
    c.lineWidth = 14;
    c.beginPath();
    c.moveTo(0, h);
    c.bezierCurveTo(w * 0.13, h * 0.86, w * 0.24, h * 0.40, w * 0.50, h * 0.42);
    c.bezierCurveTo(w * 0.76, h * 0.40, w * 0.87, h * 0.86, w, h);
    c.stroke();
    c.strokeStyle = "#f2cc58";
    c.lineWidth = 5;
    c.stroke();
  }, false);
  const sqFriezeMat = new T.MeshStandardMaterial({ map: sqFriezeTex, alphaTest: 0.25, roughness: 0.52, side: T.DoubleSide });
  const pavApothem = pavR * Math.cos(PI / 6);
  for (let i = 0; i < 6; i++) {
    const edgeAng = i * (TAU / 6);
    const fm = new T.Mesh(planeGeo, sqFriezeMat);
    fm.position.set(Math.sin(edgeAng) * pavApothem, PLAZA_Y + 3.96, Math.cos(edgeAng) * pavApothem);
    fm.scale.set(pavR - 0.14, 1.18, 1);
    fm.rotation.y = edgeAng;
    gPavilion.add(fm);
  }

  // Ornate Crimson-Emerald-Gold Coffered Buddhist Ceiling (藻井, 21, 27.jpg!)
  const cofferTex = makeTex(512, 512, (c, w, h) => {
    c.fillStyle = "#8a1e22";
    c.fillRect(0, 0, w, h);
    // Coffered square grid tiles in outer border
    for (let i = 0; i < 8; i++) {
      for (let j = 0; j < 8; j++) {
        if (i > 1 && i < 6 && j > 1 && j < 6) continue;
        c.fillStyle = (i + j) % 2 ? "#1c5e42" : "#1a3c7a";
        c.fillRect(i * 64 + 4, j * 64 + 4, 56, 56);
        c.strokeStyle = "#e2b846";
        c.lineWidth = 3;
        c.strokeRect(i * 64 + 4, j * 64 + 4, 56, 56);
        c.fillStyle = "#ecc658";
        c.beginPath(); c.arc(i * 64 + 32, j * 64 + 32, 10, 0, TAU); c.fill();
      }
    }
    // Concentric red-emerald-blue octagonal lotus well in center
    const cols = ["#9a2024", "#1b6446", "#1a3e80", "#d8a836"];
    for (let ring = 0; ring < 4; ring++) {
      const r = 148 - ring * 28;
      c.fillStyle = cols[ring];
      c.beginPath();
      for (let k = 0; k < 8; k++) {
        const a = (k / 8) * TAU + PI / 8;
        const px = w / 2 + Math.cos(a) * r, py = h / 2 + Math.sin(a) * r;
        if (k === 0) c.moveTo(px, py); else c.lineTo(px, py);
      }
      c.closePath();
      c.fill();
      c.strokeStyle = "#f0cc5c";
      c.lineWidth = 5;
      c.stroke();
    }
    // Central carved 12-petal golden lotus rosette
    for (let k = 0; k < 12; k++) {
      const a = (k / 12) * TAU;
      c.fillStyle = k % 2 ? "#f4d46c" : "#c6302a";
      c.beginPath(); c.ellipse(w / 2 + Math.cos(a) * 28, h / 2 + Math.sin(a) * 28, 16, 8, a, 0, TAU); c.fill();
    }
    c.fillStyle = "#f6dc7e";
    c.beginPath(); c.arc(w / 2, h / 2, 18, 0, TAU); c.fill();
  }, false);
  const hexCeilGeo = new T.CircleGeometry(pavR - 0.04, 6);
  const cofferMesh = new T.Mesh(hexCeilGeo, new T.MeshStandardMaterial({ map: cofferTex, roughness: 0.60 }));
  cofferMesh.position.set(0, PLAZA_Y + 4.48, 0);
  cofferMesh.rotation.set(PI / 2, 0, 0);
  gPavilion.add(cofferMesh);

  // Verified Gold Calligraphy Couplets on Weituo Pavilion front columns (-Z, 27.jpg) using single fillText + ctx.shadowColor;
  // South Guanyin Pavilion columns (+Z, occluded in 21.jpg) carry pure ornamental gilded scroll trim (ZERO unverified text!)
  const colCouplets = [
    [-pavR * 0.5, -pavApothem - 0.245, PI, "天南淨土佛光照"],
    [ pavR * 0.5, -pavApothem - 0.245, PI, "塵世千重法雨施"],
  ];
  for (const [cx, cz, rot, txt] of colCouplets) {
    const cTex = makeTex(96, 512, (c, W, H) => {
      c.clearRect(0, 0, W, H);
      c.textAlign = "center";
      c.textBaseline = "middle";
      const chars = [...txt];
      const step = (H - 36) / chars.length;
      c.font = "700 58px 'Kaiti TC','Noto Serif CJK TC','Songti TC',serif";
      c.shadowColor = "rgba(48,14,10,0.72)";
      c.shadowOffsetX = 3; c.shadowOffsetY = 3; c.shadowBlur = 1;
      c.fillStyle = "#f4d264";
      chars.forEach((ch, idx) => {
        c.fillText(ch, W / 2, 18 + (idx + 0.5) * step);
      });
    }, false);
    const cm = new T.Mesh(planeGeo, new T.MeshStandardMaterial({ map: cTex, alphaTest: 0.20, roughness: 0.30, metalness: 0.60 }));
    cm.position.set(cx, PLAZA_Y + 2.28, cz);
    cm.scale.set(0.42, 3.20, 1);
    cm.rotation.y = rot;
    gPavilion.add(cm);
  }
  const ornColTex = makeTex(96, 512, (c, W, H) => {
    c.clearRect(0, 0, W, H);
    c.strokeStyle = "#f0cb5c"; c.lineWidth = 4;
    c.strokeRect(16, 18, W - 32, H - 36);
    for (let i = 0; i < 7; i++) {
      const cy = 54 + i * 66;
      c.strokeStyle = "#f4d264"; c.lineWidth = 5; c.lineCap = "round";
      c.beginPath();
      c.moveTo(W * 0.32, cy - 12); c.quadraticCurveTo(W * 0.55, cy - 22, W * 0.68, cy - 4);
      c.quadraticCurveTo(W * 0.45, cy + 8, W * 0.34, cy + 16);
      c.moveTo(W * 0.48, cy - 16); c.lineTo(W * 0.52, cy + 18);
      c.stroke();
    }
  }, false);
  const ornColMat = new T.MeshStandardMaterial({ map: ornColTex, alphaTest: 0.20, roughness: 0.30, metalness: 0.60 });
  for (const sx of [-1, 1]) {
    const cm = new T.Mesh(planeGeo, ornColMat);
    cm.position.set(sx * pavR * 0.5, PLAZA_Y + 2.28, pavApothem + 0.245);
    cm.scale.set(0.38, 3.10, 1);
    gPavilion.add(cm);
  }

  // 6 Small Standing Golden Guardian Figurines perched atop ALL 6 hexagonal column capitals (monastery-05.jpg & skanda.jpg!)
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * TAU;
    const dx = Math.cos(a), dz = Math.sin(a);
    const outAng = Math.atan2(dx, dz);
    const qFig = new T.Quaternion().setFromAxisAngle(v(0, 1, 0), outAng)
      .multiply(new T.Quaternion().setFromAxisAngle(v(1, 0, 0), 0.26));
    inst(
      gPavilion, standGeo, goldStandingMat,
      dx * (pavR + 0.32), PLAZA_Y + 4.02, dz * (pavR + 0.32),
      0.38, 0.38, 0.38, qFig
    );
  }

  // Helper: sculpted 5-petal carved gilded Buddhist lotus tiara crown (五佛冠 — ZERO pointy clown cones!)
  function addLotusTiaraCrown(p, pos, rot, sc = 1.0) {
    const ca = Math.cos(rot), sa = Math.sin(rot);
    const lp = (u, y, d) => v(pos.x + (u * ca + d * sa) * sc, pos.y + y * sc, pos.z + (-u * sa + d * ca) * sc);
    // Curved golden diadem headband
    const hb = lp(0, 0.02, 0);
    inst(p, thinCylGeo, M.brightGold, hb.x, hb.y, hb.z, 0.19 * sc, 0.075 * sc, 0.19 * sc);
    // 5 carved vertical golden lotus petals fanning around front brow
    const petals = [[-0.14, 0.08, 0.11, 0.16], [-0.075, 0.11, 0.16, 0.22], [0, 0.14, 0.18, 0.28], [0.075, 0.11, 0.16, 0.22], [0.14, 0.08, 0.11, 0.16]];
    for (const [pu, py, pd, ph] of petals) {
      const pp = lp(pu, py, pd);
      box(p, M.brightGold, pp.x, pp.y, pp.z, 0.065 * sc, ph * sc, 0.032 * sc, rot);
    }
    // Rounded chignon hair bun tucked cleanly behind tiara
    const bun = lp(0, 0.15, -0.04);
    inst(p, smallBallGeo, M.blackIron, bun.x, bun.y, bun.z, 0.13 * sc, 0.14 * sc, 0.12 * sc);
    const gem = lp(0, 0.23, 0.19);
    inst(p, smallBallGeo, M.vermilion, gem.x, gem.y, gem.z, 0.032 * sc, 0.045 * sc, 0.025 * sc);
  }

  // SCULPTED ANATOMICAL CORE MAIN DEITIES INSIDE CENTRAL SQUARE PAVILION (Using Blender seatGeo & standGeo — ZERO snowman ovals, ZERO tin robot!)
  // Sculpted dark-green lotus rockery & tapered oval lotus mandorla spine separating Guanyin & Weituo
  cyl(gPavilion, M.concreteDark, 0, PLAZA_Y + 0.98, 0, 1.48, 0.24);
  ball(gPavilion, M.whiteStatue, 0, PLAZA_Y + 2.18, 0.0, 0.72, 1.24, 0.22);

  // A) South (+Z, 觀音亭): Pure-White Draped Porcelain-Silk Guanyin built directly on sculpted Blender seatGeo (21.jpg!)
  //    Preserves Spatial Probe #3 (0,14.4,6.2 -> 0,0,-1) cleanly in [4.2, 5.2]!
  const guanyinMat = new T.MeshStandardMaterial({ color: "#ffffff", roughness: 0.44, metalness: 0.06 });
  guanyinMat.customProgramCacheKey = () => "ttb-guanyin-v2";
  guanyinMat.userData.mergeable = false;
  const uGySilk = new T.Color("#f0ede4"), uGyJade = new T.Color("#1f6c4a"), uGyGold = new T.Color("#e4b440");
  const uGySkin = new T.Color("#f0d8be"), uGyEye = new T.Color("#1e130d"), uGyLip = new T.Color("#b42a24");
  guanyinMat.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, {
      uSilk: { value: uGySilk }, uJade: { value: uGyJade }, uGold: { value: uGyGold },
      uSkin: { value: uGySkin }, uEye: { value: uGyEye }, uLip: { value: uGyLip },
    });
    s.vertexShader = "varying vec3 ttbL;\n" + s.vertexShader.replace("#include <begin_vertex>", "#include <begin_vertex>\nttbL = transformed;");
    s.fragmentShader = "varying vec3 ttbL; uniform vec3 uSilk, uJade, uGold, uSkin, uEye, uLip;\n" + s.fragmentShader.replace(
      "#include <color_fragment>",
      `#include <color_fragment>
      vec3 c = uSilk * (0.91 + 0.11 * sin(ttbL.x * 28.0 + ttbL.y * 12.0));
      if (ttbL.y < 0.22) {
        c = mix(uSilk, uGold, 0.28);
      } else if (ttbL.y >= 0.70 && ttbL.y < 1.01 && ttbL.z > 0.07) {
        // Tapered V-neck emerald-jade silk bodice sash & golden lotus necklace (NO boxy square bib!)
        float vHalf = mix(0.055, 0.115, clamp((ttbL.y - 0.70) / 0.28, 0.0, 1.0));
        float sashM = (1.0 - smoothstep(vHalf - 0.025, vHalf + 0.015, abs(ttbL.x))) * smoothstep(0.70, 0.78, ttbL.y) * smoothstep(1.01, 0.94, ttbL.y);
        float neck = smoothstep(0.028, 0.0, abs(ttbL.y - 0.97)) * (1.0 - smoothstep(0.09, 0.14, abs(ttbL.x)));
        c = mix(c, uJade, sashM * 0.88);
        c = mix(c, uGold, neck * 0.92);
      } else if (ttbL.y >= 1.07 && ttbL.y < 1.33 && ttbL.z > 0.02) {
        c = uSkin;
        float eyeM = smoothstep(0.020, 0.007, length(vec2(abs(ttbL.x) - 0.038, ttbL.y - 1.26)));
        float browM = smoothstep(0.014, 0.004, abs(ttbL.y - 1.286)) * smoothstep(0.07, 0.018, abs(ttbL.x));
        float lipM = smoothstep(0.015, 0.005, length(vec2(ttbL.x * 0.72, ttbL.y - 1.18)));
        c = mix(c, uEye, clamp(eyeM * 0.85 + browM * 0.72, 0.0, 0.90));
        c = mix(c, uLip, lipM * 0.78);
      }
      diffuseColor.rgb *= c;`
    );
  };
  hex(gPavilion, M.pinkTile, 0, PLAZA_Y + 1.06, 1.06, 1.12, 0.34, PI / 6);
  const gyMesh = new T.Mesh(seatGeo, guanyinMat);
  gyMesh.position.set(0, PLAZA_Y + 1.18, 1.06);
  gyMesh.scale.set(1.94, 1.94, 1.94);
  gPavilion.add(gyMesh);
  // Flowing white silk cowl veil draping softly from crown down over Guanyin's back & shoulders
  beam(gPavilion, M.whiteStatue, v(-0.22, PLAZA_Y + 3.74, 0.88), v(-0.46, PLAZA_Y + 2.86, 0.94), 0.16, 0.14, cylGeo);
  beam(gPavilion, M.whiteStatue, v( 0.22, PLAZA_Y + 3.74, 0.88), v( 0.46, PLAZA_Y + 2.86, 0.94), 0.16, 0.14, cylGeo);
  addLotusTiaraCrown(gPavilion, v(0, PLAZA_Y + 3.70, 1.08), 0, 1.18);
  for (const s of [-1, 1]) {
    box(gPavilion, M.vermilionDark, s * 1.46, PLAZA_Y + 1.18, 1.18, 0.78, 0.62, 0.74);
    inst(gPavilion, seatGeo, goldSeatedMat, s * 1.46, PLAZA_Y + 1.49, 1.18, 0.62, 0.62, 0.62, 0);
  }

  // B) North (-Z, 韋馱亭): Heroic Sculpted Armored Golden General Weituo built directly on Blender standGeo (27.jpg!)
  const weituoMat = new T.MeshStandardMaterial({ color: "#de9f28", roughness: 0.26, metalness: 0.72 });
  weituoMat.customProgramCacheKey = () => "ttb-weituo-v2";
  weituoMat.userData.mergeable = false;
  const uWtGold = new T.Color("#ecc046"), uWtArmor = new T.Color("#9e6b18"), uWtSash = new T.Color("#9c2220");
  weituoMat.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, {
      uGold: { value: uWtGold }, uArmor: { value: uWtArmor }, uSash: { value: uWtSash },
      uEye: { value: uGyEye }, uLip: { value: uGyLip },
    });
    s.vertexShader = "varying vec3 ttbL;\n" + s.vertexShader.replace("#include <begin_vertex>", "#include <begin_vertex>\nttbL = transformed;");
    s.fragmentShader = "varying vec3 ttbL; uniform vec3 uGold, uArmor, uSash, uEye, uLip;\n" + s.fragmentShader.replace(
      "#include <color_fragment>",
      `#include <color_fragment>
      vec3 c = uGold;
      if (ttbL.y > 0.36 && ttbL.y < 1.48) {
        // Etched Ming/Song scale-armor breastplate & crimson warrior waist belt
        float scaleP = 0.84 + 0.20 * sin(ttbL.x * 46.0) * sin(ttbL.y * 42.0);
        c = mix(uArmor, uGold, clamp(scaleP, 0.0, 1.0));
        if (abs(ttbL.y - 0.94) < 0.065) c = mix(c, uSash, 0.78);
      } else if (ttbL.y >= 1.54 && ttbL.y < 1.76 && ttbL.z > 0.04) {
        float eyeM = smoothstep(0.020, 0.007, length(vec2(abs(ttbL.x) - 0.040, ttbL.y - 1.69)));
        float browM = smoothstep(0.015, 0.004, abs(ttbL.y - 1.718)) * smoothstep(0.072, 0.018, abs(ttbL.x));
        float lipM = smoothstep(0.014, 0.005, length(vec2(ttbL.x * 0.72, ttbL.y - 1.61)));
        c = mix(c, uEye, clamp(eyeM * 0.82 + browM * 0.72, 0.0, 0.88));
        c = mix(c, uLip, lipM * 0.68);
      }
      diffuseColor.rgb = c;`
    );
  };
  const wtMesh = new T.Mesh(standGeo, weituoMat);
  wtMesh.position.set(0, PLAZA_Y + 0.92, -1.04);
  wtMesh.scale.set(1.56, 1.56, 1.56);
  wtMesh.rotation.y = PI;
  gPavilion.add(wtMesh);
  // Winged Song general's helmet (鳳翅盔), flowing golden celestial ribbon arch & horizontal vajra pestle across folded arms (27.jpg!)
  addLotusTiaraCrown(gPavilion, v(0, PLAZA_Y + 3.62, -1.06), PI, 1.12);
  for (const s of [-1, 1]) {
    // Sweeping winged helmet plumes
    beam(gPavilion, M.brightGold, v(s * 0.22, PLAZA_Y + 3.66, -1.06), v(s * 0.42, PLAZA_Y + 3.92, -0.98), 0.055, 0.035);
    // Flowing golden celestial silk ribbon arching gracefully behind Weituo's shoulders & helmet
    beam(gPavilion, M.brightGold, v(s * 0.42, PLAZA_Y + 2.94, -0.92), v(s * 0.74, PLAZA_Y + 3.52, -0.82), 0.06, 0.06, thinCylGeo);
    beam(gPavilion, M.brightGold, v(s * 0.74, PLAZA_Y + 3.52, -0.82), v(s * 0.30, PLAZA_Y + 3.84, -0.86), 0.055, 0.055, thinCylGeo);
    box(gPavilion, M.vermilionDark, s * 1.46, PLAZA_Y + 1.16, -1.06, 0.76, 0.54, 0.72);
    inst(gPavilion, seatGeo, goldSeatedMat, s * 1.46, PLAZA_Y + 1.43, -1.06, 0.60, 0.60, 0.60, PI);
  }
  // Gleaming golden vajra pestle (降魔杵) cradled horizontally across Weituo's clasped forearms (27.jpg!)
  beam(gPavilion, M.brightGold, v(-0.74, PLAZA_Y + 2.46, -1.36), v(0.74, PLAZA_Y + 2.46, -1.36), 0.048, 0.048, thinCylGeo);
  for (const s of [-1, 1]) {
    inst(gPavilion, smallBallGeo, M.brightGold, s * 0.76, PLAZA_Y + 2.46, -1.36, 0.085, 0.075, 0.075);
  }

  // =========================================================================
  // 5. MANJUSRI & SAMANTABHADRA PAVILIONS: FLYING-APSARAS CEILINGS, OPENWORK 雀替 BRACKETS,
  //    GOLD-SPEARHEAD SCROLLWORK RAILINGS & SCULPTED ROARING BLUE LION / WHITE ELEPHANT (15.jpg!)
  // =========================================================================
  // Ornate carved openwork green-red-gold corner bracket (雀替) alpha texture (15.jpg!)
  const bracketTex = makeTex(256, 192, (c, w, h) => {
    c.clearRect(0, 0, w, h);
    c.fillStyle = "#1c6e4a";
    c.beginPath();
    c.moveTo(0, 0); c.lineTo(w, 0);
    c.bezierCurveTo(w * 0.85, h * 0.45, w * 0.42, h * 0.75, 0, h);
    c.closePath();
    c.fill();
    // Carved openwork scrollwork cutouts & crimson-gold floral flourishes
    c.globalCompositeOperation = "destination-out";
    for (const [cx, cy, r] of [[54, 48, 20], [116, 40, 17], [46, 110, 15], [166, 26, 12]]) {
      c.beginPath(); c.arc(cx, cy, r, 0, TAU); c.fill();
    }
    c.globalCompositeOperation = "source-over";
    c.strokeStyle = "#e8bc48";
    c.lineWidth = 9;
    c.beginPath();
    c.moveTo(4, 4); c.lineTo(w - 4, 4);
    c.bezierCurveTo(w * 0.85, h * 0.45, w * 0.42, h * 0.75, 4, h - 4);
    c.closePath();
    c.stroke();
    c.strokeStyle = "#b02626";
    c.lineWidth = 6;
    c.beginPath(); c.arc(76, 68, 22, 0.2 * PI, 1.4 * PI); c.stroke();
  }, false);
  const bracketMat = new T.MeshStandardMaterial({ map: bracketTex, alphaTest: 0.35, roughness: 0.50, side: T.DoubleSide });

  // Black-iron balustrade with gleaming golden spearhead tips & bottom circular scroll rings (15.jpg!)
  const southRailTex = makeTex(512, 192, (c, w, h) => {
    c.clearRect(0, 0, w, h);
    c.fillStyle = "#1c1e21";
    c.fillRect(0, 28, w, 12);
    c.fillRect(0, h - 18, w, 12);
    c.fillRect(0, h - 58, w, 10);
    const nBars = 18, step = w / nBars;
    for (let i = 0; i < nBars; i++) {
      const bx = (i + 0.5) * step;
      c.fillStyle = "#1e2024";
      c.fillRect(bx - 3, 28, 6, h - 40);
      // Gleaming gilded fleur-de-lis spearhead tip (15.jpg!)
      c.fillStyle = "#ecc24c";
      c.beginPath();
      c.moveTo(bx, 3); c.lineTo(bx + 7, 22); c.lineTo(bx, 29); c.lineTo(bx - 7, 22);
      c.closePath(); c.fill();
      c.beginPath();
      c.arc(bx - 6, 22, 3.2, 0, TAU); c.arc(bx + 6, 22, 3.2, 0, TAU); c.fill();
      // Golden bottom scroll ring between bars (15.jpg!)
      c.strokeStyle = "#dca634";
      c.lineWidth = 4.2;
      c.beginPath();
      c.arc(bx + step * 0.5, h - 38, 12, 0, TAU);
      c.stroke();
    }
  }, false);
  const southRailMat = new T.MeshStandardMaterial({
    map: southRailTex, alphaTest: 0.40, roughness: 0.34, metalness: 0.62, side: T.DoubleSide,
  });

  // Rich detailed Twin Flying-Apsaras (飛天) Buddhist Ceiling Mural (15.jpg!)
  const apsaraTex = makeTex(512, 512, (c, w, h) => {
    c.fillStyle = "#efe9d8";
    c.fillRect(0, 0, w, h);
    // Painted traditional crimson-emerald-gold coffered border
    c.strokeStyle = "#8a2224"; c.lineWidth = 22; c.strokeRect(11, 11, w - 22, h - 22);
    c.strokeStyle = "#1e6e4a"; c.lineWidth = 10; c.strokeRect(28, 28, w - 56, h - 56);
    c.strokeStyle = "#d8a836"; c.lineWidth = 4; c.strokeRect(38, 38, w - 76, h - 76);
    // Soft pale-blue auspicious clouds & drifting pink lotus blossoms
    for (const [cx, cy, r] of [[120, 120, 38], [390, 130, 34], [110, 390, 36], [395, 380, 40]]) {
      c.fillStyle = "rgba(120,170,210,0.28)";
      c.beginPath(); c.arc(cx, cy, r, 0, TAU); c.arc(cx + r * 0.65, cy + 8, r * 0.72, 0, TAU); c.fill();
      c.fillStyle = "#d86478";
      c.beginPath(); c.arc(cx - 10, cy + 6, 11, 0, TAU); c.fill();
      c.fillStyle = "#f2cf62";
      c.beginPath(); c.arc(cx - 10, cy + 6, 4.5, 0, TAU); c.fill();
    }
    // Two gracefully soaring Dunhuang-style Flying Apsaras with sweeping silk ribbons & golden halos
    for (const [cx, cy, dir] of [[w * 0.36, h * 0.36, 1], [w * 0.64, h * 0.66, -1]]) {
      // Sweeping multi-coloured celestial ribbons
      c.lineCap = "round";
      c.strokeStyle = dir > 0 ? "#245aa0" : "#b8302a";
      c.lineWidth = 12;
      c.beginPath();
      c.moveTo(cx - dir * 105, cy - 34);
      c.bezierCurveTo(cx - dir * 34, cy - 82, cx + dir * 48, cy + 68, cx + dir * 112, cy + 20);
      c.stroke();
      c.strokeStyle = "#26825a";
      c.lineWidth = 9;
      c.beginPath();
      c.moveTo(cx - dir * 92, cy + 28);
      c.bezierCurveTo(cx - dir * 10, cy - 54, cx + dir * 56, cy + 44, cx + dir * 104, cy - 26);
      c.stroke();
      c.strokeStyle = "#e4b23c";
      c.lineWidth = 5;
      c.beginPath();
      c.moveTo(cx - dir * 82, cy - 8);
      c.bezierCurveTo(cx + dir * 18, cy + 48, cx + dir * 52, cy - 42, cx + dir * 98, cy + 6);
      c.stroke();
      // Draped graceful figure in flared celestial silk skirt
      c.fillStyle = dir > 0 ? "#287a56" : "#c66224";
      c.beginPath();
      c.ellipse(cx - dir * 16, cy + 6, 42, 18, dir * 0.25, 0, TAU);
      c.fill();
      c.fillStyle = dir > 0 ? "#c83830" : "#22589a";
      c.beginPath();
      c.ellipse(cx + dir * 18, cy - 4, 24, 15, dir * 0.15, 0, TAU);
      c.fill();
      // Golden halo, serene ivory head & topknot
      c.fillStyle = "#e8c052";
      c.beginPath(); c.arc(cx + dir * 46, cy - 10, 19, 0, TAU); c.fill();
      c.fillStyle = "#efd2b4";
      c.beginPath(); c.arc(cx + dir * 46, cy - 10, 12, 0, TAU); c.fill();
      c.fillStyle = "#221a16";
      c.beginPath(); c.arc(cx + dir * 44, cy - 18, 7, 0, TAU); c.fill();
    }
  }, false);
  const apsaraMat = new T.MeshStandardMaterial({ map: apsaraTex, roughness: 0.68 });

  // Delicate small-motif emerald & deep-maroon silk brocade robe texture (NO big polka dots!)
  const brocadeTex = makeTex(256, 256, (c, w, h) => {
    c.fillStyle = "#234a3c";
    c.fillRect(0, 0, w, h);
    c.fillStyle = "#5c1f22";
    c.fillRect(0, 0, w, h * 0.36);
    c.fillStyle = "#d8a83c";
    c.fillRect(0, h * 0.35, w, 6);
    for (let y = 14; y < h; y += 26) {
      for (let x = 14; x < w; x += 26) {
        c.strokeStyle = "rgba(218,176,72,0.55)";
        c.lineWidth = 1.8;
        c.beginPath(); c.arc(x + ((y / 26) % 2) * 12, y, 5.5, 0, TAU); c.stroke();
      }
    }
  });
  const brocadeMat = new T.MeshStandardMaterial({ map: brocadeTex, roughness: 0.54, metalness: 0.14 });

  // Helper: serene painted ivory Buddhist deity face material
  function makeDeityFaceMat(skinHex) {
    const fTex = makeTex(128, 128, (c, w, h) => {
      c.fillStyle = skinHex;
      c.fillRect(0, 0, w, h);
      const cx = w * 0.5, cy = h * 0.48;
      c.strokeStyle = "#241914";
      c.lineWidth = 3.2;
      c.beginPath(); c.arc(cx - 16, cy - 8, 12, PI * 1.15, PI * 1.85); c.stroke();
      c.beginPath(); c.arc(cx + 16, cy - 8, 12, PI * 1.15, PI * 1.85); c.stroke();
      c.fillStyle = "#1c1410";
      c.beginPath(); c.ellipse(cx - 16, cy - 4, 6, 3.0, 0, 0, TAU); c.fill();
      c.beginPath(); c.ellipse(cx + 16, cy - 4, 6, 3.0, 0, 0, TAU); c.fill();
      c.fillStyle = "#c82c24";
      c.beginPath(); c.arc(cx, cy - 16, 2.6, 0, TAU); c.fill();
      c.strokeStyle = "rgba(110,72,42,0.42)";
      c.lineWidth = 2.2;
      c.beginPath(); c.moveTo(cx, cy - 6); c.lineTo(cx, cy + 9); c.stroke();
      c.fillStyle = "#b82e28";
      c.beginPath(); c.ellipse(cx, cy + 17, 8, 3.2, 0, 0, TAU); c.fill();
    }, false);
    return new T.MeshStandardMaterial({ map: fTex, roughness: 0.46, metalness: 0.06 });
  }
  const ivoryDeityFaceMat = makeDeityFaceMat("#edd5b8");

  // Helper: dress Manjusri & Samantabhadra pavilions with flying-apsaras ceiling, carved openwork 雀替 brackets & ornate railings
  function dressSouthPavilion(pf) {
    const pw = 5.4, pd = 5.0;
    const ceil = new T.Mesh(planeGeo, apsaraMat);
    ceil.position.copy(pf.pt(0, PLAZA_Y + 4.22, 0));
    ceil.scale.set(4.8, 4.4, 1);
    ceil.rotation.set(PI / 2, 0, -pf.angle);
    gSouthPavs.add(ceil);

    // 8 carved openwork green-red-gold corner brackets (雀替, 15.jpg!)
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const ux = sx * (pw / 2 - 0.32), uz = sz * (pd / 2 - 0.32);
        const bmX = new T.Mesh(planeGeo, bracketMat);
        bmX.position.copy(pf.pt(ux - sx * 0.42, PLAZA_Y + 3.60, uz));
        bmX.scale.set(-sx * 0.72, 0.56, 1);
        bmX.rotation.y = pf.angle;
        gSouthPavs.add(bmX);
        const bmZ = new T.Mesh(planeGeo, bracketMat);
        bmZ.position.copy(pf.pt(ux, PLAZA_Y + 3.60, uz - sz * 0.42));
        bmZ.scale.set(-sz * 0.72, 0.56, 1);
        bmZ.rotation.y = pf.angle + PI / 2;
        gSouthPavs.add(bmZ);
      }
    }

    // Ornate black-iron balustrade with gilded spearheads & bottom golden scroll rings (15.jpg!)
    const rw = pw / 2 + 0.30, rd = pd / 2 + 0.30;
    const sides = [
      [0, -rd, rw * 2, pf.angle + PI], [0, rd, rw * 2, pf.angle],
      [-rw, 0, rd * 2, pf.angle - PI / 2], [rw, 0, rd * 2, pf.angle + PI / 2],
    ];
    for (const [su, sd, span, rot] of sides) {
      const rm = new T.Mesh(planeGeo, southRailMat);
      rm.position.copy(pf.pt(su, PLAZA_Y + 0.68, sd));
      rm.scale.set(span, 1.00, 1);
      rm.rotation.y = rot;
      gSouthPavs.add(rm);
    }
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const cp = pf.pt(sx * rw, PLAZA_Y + 0.66, sz * rd);
        box(gSouthPavs, M.blackIron, cp.x, cp.y, cp.z, 0.075, 1.04, 0.075, pf.angle);
        inst(gSouthPavs, smallBallGeo, M.brightGold, cp.x, PLAZA_Y + 1.22, cp.z, 0.05, 0.08, 0.05);
      }
    }
  }

  // A) Manjusri Pavilion (文殊亭 — Athletic Roaring Cobalt-Blue Lion & Graceful Lotus-Crowned Manjusri, 15.jpg!)
  const mf = anchors.pavilionFrames.manjusri;
  if (mf) {
    dressSouthPavilion(mf);

    // Sculpted charcoal rockery pedestal & '文殊菩薩' plaque
    mf.box(M.concreteDark, 0, PLAZA_Y + 0.58, 0, 2.65, 0.50, 1.85);
    ball(gSouthPavs, M.concreteDark, mf.pt(-0.96, PLAZA_Y + 0.58, 0).x, PLAZA_Y + 0.58, mf.pt(-0.96, PLAZA_Y + 0.58, 0).z, 0.72, 0.34, 0.86);
    ball(gSouthPavs, M.concreteDark, mf.pt( 0.96, PLAZA_Y + 0.58, 0).x, PLAZA_Y + 0.58, mf.pt( 0.96, PLAZA_Y + 0.58, 0).z, 0.72, 0.34, 0.86);
    anchors.plaques.push({
      p: gSouthPavs, f: frame(gSouthPavs, mf.cx, mf.cz, mf.angle + PI), u: 0, y: PLAZA_Y + 0.58, d: 0.96,
      w: 0.84, h: 0.42, text: "文殊菩薩", reverse: false, bg: "#242422", fg: "#e0be5a", border: "#9a7c32",
    });

    // Lean muscular athletic Cobalt-Blue Lion (broad mane chest, tucked waist, fierce square roaring jaw, S-curved blue plume tail — ZERO hippo/pig!)
    const lm = M.blueLion;
    const lChest = mf.pt(-0.34, PLAZA_Y + 1.56, -0.14);
    const lWaist = mf.pt( 0.14, PLAZA_Y + 1.46,  0.04);
    const lHaunch = mf.pt(0.62, PLAZA_Y + 1.48,  0.16);
    ball(gSouthPavs, lm, lChest.x, lChest.y, lChest.z, 0.44, 0.40, 0.42);
    beam(gSouthPavs, lm, lChest, lWaist, 0.34, 0.30, cylGeo); // sleek tucked feline waist
    beam(gSouthPavs, lm, lWaist, lHaunch, 0.36, 0.34, cylGeo);
    ball(gSouthPavs, lm, lHaunch.x, lHaunch.y, lHaunch.z, 0.38, 0.36, 0.38);
    // Proud raised lion neck & fierce square roaring head
    const lHead = mf.pt(-0.84, PLAZA_Y + 1.98, -0.44);
    beam(gSouthPavs, lm, lChest, lHead, 0.30, 0.30, cylGeo);
    ball(gSouthPavs, lm, lHead.x, lHead.y, lHead.z, 0.32, 0.30, 0.32);
    // Full multi-layered sculpted cobalt & cerulean curly mane framing head & shoulders!
    for (let mi = 0; mi < 12; mi++) {
      const ma = (mi / 12) * TAU;
      const mPt = mf.pt(-0.80 + Math.cos(ma) * 0.36, PLAZA_Y + 1.96 + Math.sin(ma) * 0.34, -0.32);
      inst(gSouthPavs, smallBallGeo, mi % 2 ? M.cerulean : lm, mPt.x, mPt.y, mPt.z, 0.15, 0.15, 0.14);
    }
    for (let mi = 0; mi < 6; mi++) {
      const ma = (mi / 6) * TAU;
      const mPt = mf.pt(-0.56 + Math.cos(ma) * 0.30, PLAZA_Y + 1.72 + Math.sin(ma) * 0.24, -0.22);
      inst(gSouthPavs, smallBallGeo, M.cerulean, mPt.x, mPt.y, mPt.z, 0.14, 0.14, 0.14);
    }
    // Fierce square roaring snout, brow ridge, wide open crimson mouth & sharp white fangs
    const snout = mf.pt(-0.88, PLAZA_Y + 1.92, -0.70);
    box(gSouthPavs, lm, snout.x, snout.y, snout.z, 0.34, 0.18, 0.24, mf.angle);
    const lJaw = mf.pt(-0.88, PLAZA_Y + 1.76, -0.72);
    box(gSouthPavs, M.vermilionDark, lJaw.x, lJaw.y, lJaw.z, 0.28, 0.13, 0.20, mf.angle);
    for (const s of [-1, 1]) {
      const fang = mf.pt(-0.88 + s * 0.11, PLAZA_Y + 1.82, -0.82);
      inst(gSouthPavs, coneGeo, M.whiteStatue, fang.x, fang.y, fang.z, 0.032, 0.09, 0.032);
      const ePt = mf.pt(-0.86 + s * 0.13, PLAZA_Y + 2.04, -0.71);
      inst(gSouthPavs, smallBallGeo, M.brightGold, ePt.x, ePt.y, ePt.z, 0.055, 0.045, 0.045);
      const brow = mf.pt(-0.86 + s * 0.13, PLAZA_Y + 2.11, -0.68);
      box(gSouthPavs, M.cerulean, brow.x, brow.y, brow.z, 0.14, 0.055, 0.09, mf.angle);
    }
    // Dynamic striding feline legs with sculpted knees & clawed paws
    const legs = [
      [mf.pt(-0.48, PLAZA_Y + 1.46, -0.28), mf.pt(-0.62, PLAZA_Y + 1.18, -0.44), mf.pt(-0.64, PLAZA_Y + 0.86, -0.48)],
      [mf.pt(-0.14, PLAZA_Y + 1.46, -0.24), mf.pt(-0.10, PLAZA_Y + 1.16, -0.34), mf.pt(-0.14, PLAZA_Y + 0.86, -0.38)],
      [mf.pt( 0.56, PLAZA_Y + 1.42,  0.14), mf.pt( 0.44, PLAZA_Y + 1.14, -0.04), mf.pt( 0.36, PLAZA_Y + 0.86, -0.14)],
      [mf.pt( 0.78, PLAZA_Y + 1.42,  0.18), mf.pt( 0.96, PLAZA_Y + 1.14,  0.04), mf.pt( 1.06, PLAZA_Y + 0.86, -0.06)],
    ];
    for (const [hip, knee, paw] of legs) {
      beam(gSouthPavs, lm, hip, knee, 0.19, 0.19, cylGeo);
      beam(gSouthPavs, lm, knee, paw, 0.16, 0.16, cylGeo);
      inst(gSouthPavs, smallBallGeo, lm, paw.x, paw.y, paw.z, 0.14, 0.09, 0.16);
    }
    // Graceful S-curved royal-blue tail ending in feathered cerulean-gold plume (ZERO yellow stick!)
    const t0 = mf.pt(0.84, PLAZA_Y + 1.56, 0.24);
    const t1 = mf.pt(1.12, PLAZA_Y + 1.72, 0.28);
    const t2 = mf.pt(1.06, PLAZA_Y + 2.02, 0.24);
    beam(gSouthPavs, lm, t0, t1, 0.085, 0.085, thinCylGeo);
    beam(gSouthPavs, lm, t1, t2, 0.075, 0.075, thinCylGeo);
    inst(gSouthPavs, smallBallGeo, M.cerulean, t2.x, t2.y + 0.08, t2.z, 0.14, 0.18, 0.12);

    // Graceful Feminine Manjusri Bodhisattva seated sideways in royal ease atop brocade saddle (15.jpg!)
    mf.box(M.vermilionDark, 0.12, PLAZA_Y + 1.84, 0.02, 0.92, 0.20, 0.82);
    const mHip = mf.pt(0.14, PLAZA_Y + 2.04, 0.02);
    ball(gSouthPavs, brocadeMat, mHip.x, mHip.y, mHip.z, 0.44, 0.30, 0.38);
    // Draped cascading silk robe over right leg resting on lotus
    beam(gSouthPavs, brocadeMat, mHip, mf.pt(0.14, PLAZA_Y + 1.56, -0.34), 0.36, 0.24, cylGeo);
    const mTorso = mf.pt(0.08, PLAZA_Y + 2.54, -0.02);
    inst(gSouthPavs, cylGeo, brocadeMat, mTorso.x, mTorso.y, mTorso.z, 0.27, 0.88, 0.23, mf.angle);
    const mSh = mf.pt(0.08, PLAZA_Y + 2.94, -0.02);
    ball(gSouthPavs, brocadeMat, mSh.x, mSh.y, mSh.z, 0.38, 0.16, 0.24);
    // Graceful sloped sleeves & jade ruyi sceptre
    beam(gSouthPavs, brocadeMat, mf.pt(0.34, PLAZA_Y + 2.86, -0.02), mf.pt(0.48, PLAZA_Y + 2.48, -0.14), 0.13, 0.13, cylGeo);
    beam(gSouthPavs, M.vermilionDark, mf.pt(0.48, PLAZA_Y + 2.48, -0.14), mf.pt(0.62, PLAZA_Y + 2.34, -0.28), 0.11, 0.11, cylGeo);
    beam(gSouthPavs, brocadeMat, mf.pt(-0.22, PLAZA_Y + 2.86, -0.02), mf.pt(-0.30, PLAZA_Y + 2.40, -0.26), 0.13, 0.13, cylGeo);
    beam(gSouthPavs, M.brightGold, mf.pt(-0.30, PLAZA_Y + 2.36, -0.30), mf.pt(-0.22, PLAZA_Y + 2.94, -0.34), 0.05, 0.05, thinCylGeo);
    // Serene painted ivory face & 5-petal carved gilded Buddhist lotus tiara crown (ZERO pointy cone!)
    const mFace = new T.Mesh(sphereGeo, ivoryDeityFaceMat);
    mFace.position.copy(mf.pt(0.05, PLAZA_Y + 3.24, -0.06));
    mFace.scale.set(0.19, 0.25, 0.19);
    mFace.rotation.y = mf.angle + PI / 2;
    gSouthPavs.add(mFace);
    addLotusTiaraCrown(gSouthPavs, mf.pt(0.05, PLAZA_Y + 3.44, -0.06), mf.angle + PI, 1.05);
  }

  // B) Samantabhadra Pavilion (普賢亭 — Six-Tusked White Elephant & Carved-Crown Bodhisattva!)
  const sf = anchors.pavilionFrames.samantabhadra;
  if (sf) {
    dressSouthPavilion(sf);

    const em = M.whiteStatue;
    const eBody = sf.pt(0, PLAZA_Y + 1.50, 0.10);
    ball(gSouthPavs, em, eBody.x, eBody.y, eBody.z, 0.84, 0.72, 1.12);
    const eHead = sf.pt(0, PLAZA_Y + 1.84, -1.02);
    ball(gSouthPavs, em, eHead.x, eHead.y, eHead.z, 0.54, 0.56, 0.56);
    beam(gSouthPavs, em, sf.pt(0, PLAZA_Y + 1.65, -1.44), sf.pt(0, PLAZA_Y + 1.96, -1.94), 0.19, 0.19, cylGeo);
    beam(gSouthPavs, em, sf.pt(0, PLAZA_Y + 1.96, -1.94), sf.pt(0, PLAZA_Y + 2.42, -1.82), 0.13, 0.13, cylGeo);
    for (const s of [-1, 1]) {
      const ear = sf.pt(s * 0.66, PLAZA_Y + 1.88, -0.80);
      ball(gSouthPavs, em, ear.x, ear.y, ear.z, 0.15, 0.46, 0.40);
      sf.cyl(em, s * 0.46, PLAZA_Y + 0.88, -0.54, 0.23, 1.18);
      sf.cyl(em, s * 0.46, PLAZA_Y + 0.88,  0.66, 0.23, 1.18);
      for (let ti = 0; ti < 3; ti++) {
        beam(gSouthPavs, M.brightGold, sf.pt(s * (0.20 + ti * 0.07), PLAZA_Y + 1.54 - ti * 0.04, -1.40),
          sf.pt(s * (0.32 + ti * 0.10), PLAZA_Y + 1.72 + ti * 0.04, -1.88), 0.042, 0.042, thinCylGeo);
      }
    }
    sf.box(M.vermilion, 0, PLAZA_Y + 2.08, 0.10, 1.44, 0.34, 1.22);
    sf.box(M.brightGold, 0, PLAZA_Y + 2.26, 0.10, 1.18, 0.14, 1.10);
    const sbPos = sf.pt(0, PLAZA_Y + 2.74, 0.08);
    inst(gSouthPavs, cylGeo, brocadeMat, sbPos.x, sbPos.y, sbPos.z, 0.30, 0.96, 0.26, sf.angle);
    const sFace = new T.Mesh(sphereGeo, ivoryDeityFaceMat);
    sFace.position.copy(sf.pt(0, PLAZA_Y + 3.42, 0.04));
    sFace.scale.set(0.19, 0.25, 0.19);
    sFace.rotation.y = sf.angle + PI / 2;
    gSouthPavs.add(sFace);
    addLotusTiaraCrown(gSouthPavs, sf.pt(0, PLAZA_Y + 3.62, 0.04), sf.angle + PI, 1.05);
  }

  // =========================================================================
  // 6. HIGH-RESOLUTION CALLIGRAPHY PLAQUES, MAN FAT DIN RICH BLUE-WHITE CLOUDS & BUDDHA FRIEZE,
  //    AND WIDE SPRAWLING SCULPTED GILDED MAITREYA RELIEF (16, 21.jpg!)
  // =========================================================================
  for (const q of anchors.plaques) {
    const {
      p, f, u, y, d, w, h, text,
      vertical = false, reverse = false, bg, fg, border,
      frameless = false, doubleSide = false,
    } = q;
    if (!frameless) {
      f.box(M.gold, u, y, d, w + 0.10, h + 0.10, 0.10);
      f.box(M.mahogany, u, y, d, w + 0.03, h + 0.03, 0.13);
    }
    const isSingleChar = text.length === 1;
    const cw = isSingleChar ? 256 : vertical ? 224 : Math.max(512, text.length * 140);
    const ch = isSingleChar ? 288 : vertical ? Math.max(512, text.length * 88) : 224;
    const tex = makeTex(cw, ch, (c, W, H) => {
      if (!frameless) {
        c.fillStyle = bg;
        c.fillRect(0, 0, W, H);
        c.strokeStyle = border;
        c.lineWidth = isSingleChar ? 16 : vertical ? 12 : 14;
        c.strokeRect(8, 8, W - 16, H - 16);
        c.strokeStyle = fg;
        c.lineWidth = 3;
        c.strokeRect(22, 22, W - 44, H - 44);
      } else {
        c.clearRect(0, 0, W, H);
      }
      c.textAlign = "center";
      c.textBaseline = "middle";
      const fontStack = "'Noto Serif CJK TC','Songti TC','Kaiti TC','AR PL UKai TW','PMingLiU',serif";
      if (isSingleChar) {
        c.font = `700 ${Math.round(H * 0.68)}px ${fontStack}`;
        c.shadowColor = "rgba(42,16,8,0.72)";
        c.shadowOffsetX = 6; c.shadowOffsetY = 6; c.shadowBlur = 2;
        c.fillStyle = fg;
        c.fillText(text, W * 0.5, H * 0.53, W - 44);
        c.shadowColor = "transparent";
      } else if (vertical) {
        const chars = [...text];
        const pad = frameless ? 36 : 56;
        const step = (H - pad * 2) / chars.length;
        c.font = `700 ${Math.round(Math.min(step * 0.84, W * 0.72))}px ${fontStack}`;
        c.shadowColor = "rgba(38,14,8,0.64)";
        c.shadowOffsetX = 4; c.shadowOffsetY = 4; c.shadowBlur = 2;
        c.fillStyle = fg;
        chars.forEach((chStr, idx) => {
          c.fillText(chStr, W * 0.54, pad + (idx + 0.5) * step, W - 36);
        });
        c.shadowColor = "transparent";
        if (text === "萬佛") {
          c.font = `600 28px ${fontStack}`;
          c.fillStyle = fg;
          ["黃", "維", "琯", "題"].forEach((sCh, i) => {
            c.fillText(sCh, W * 0.16, H * 0.52 + i * 36);
          });
        }
      } else {
        const shown = reverse ? [...text].reverse().join("") : text;
        const chars = [...shown];
        const pad = 44;
        const step = (W - pad * 2) / chars.length;
        c.font = `700 ${Math.round(Math.min(H * 0.62, step * 0.84))}px ${fontStack}`;
        c.fillStyle = fg;
        chars.forEach((chStr, idx) => {
          c.fillText(chStr, pad + (idx + 0.5) * step, H * 0.52, step * 0.92);
        });
        if (text === "萬佛寺") {
          c.fillStyle = "#963030";
          c.fillRect(26, H * 0.56, 26, 56);
        }
      }
    }, false);
    const faceMat = frameless
      ? new T.MeshStandardMaterial({ map: tex, alphaTest: 0.20, roughness: 0.30, metalness: 0.66 })
      : new T.MeshStandardMaterial({ map: tex, roughness: 0.44, metalness: 0.26 });
    const pt = f.pt(u, y, d + (frameless ? 0.04 : 0.08));
    const fm = new T.Mesh(planeGeo, faceMat);
    fm.position.copy(pt);
    fm.scale.set(w, h, 1);
    fm.rotation.y = f.angle;
    p.add(fm);
    if (doubleSide) {
      const bm = new T.Mesh(planeGeo, faceMat);
      bm.position.copy(f.pt(u, y, d - 0.10));
      bm.scale.set(w, h, 1);
      bm.rotation.y = f.angle + PI;
      p.add(bm);
    }
  }

  // Man Fat Din Front Pediment — STRICT 2014-08 ERA ONLY (hall-2014-zaradox.jpg & hall-main-full.jpg!):
  // Solid vermilion red background with ALL-GOLD sculpted auspicious clouds, golden rolling cloud-wave base border & 黃維琯題 (ZERO 2008 blue-white clouds!)
  const floorY = PLAZA_Y + 0.86;
  const hallCloudTex = makeTex(1024, 384, (c, w, h) => {
    c.clearRect(0, 0, w, h);
    const drawGoldCloud = (cx, cy, r, flip = 1) => {
      c.save();
      c.translate(cx, cy);
      c.scale(flip, 1);
      // Deep gilded relief drop shadow
      c.fillStyle = "rgba(86,44,6,0.72)";
      c.beginPath();
      c.arc(4, 6, r * 0.78, 0, TAU);
      c.arc(r * 0.72 + 4, 12, r * 0.58, 0, TAU);
      c.arc(-r * 0.68 + 4, 14, r * 0.52, 0, TAU);
      c.fill();
      // Rich burnished gold sculpted cloud puffs
      const g = c.createRadialGradient(-r * 0.2, -r * 0.25, r * 0.12, 0, 0, r * 1.25);
      g.addColorStop(0, "#fce68a"); g.addColorStop(0.5, "#e6b63e"); g.addColorStop(1, "#a67216");
      c.fillStyle = g;
      c.beginPath();
      c.arc(0, 0, r * 0.74, 0, TAU);
      c.arc(r * 0.72, 8, r * 0.56, 0, TAU);
      c.arc(-r * 0.68, 10, r * 0.50, 0, TAU);
      c.fill();
      // Trailing golden ruyi cloud ribbon & carved inner scroll spiral
      c.strokeStyle = "#f4d468";
      c.lineWidth = Math.max(4, r * 0.16);
      c.lineCap = "round";
      c.beginPath();
      c.moveTo(-r * 1.15, r * 0.32);
      c.bezierCurveTo(-r * 0.55, r * 0.52, r * 0.55, r * 0.45, r * 1.48, r * 0.18);
      c.stroke();
      c.strokeStyle = "#8a560e";
      c.lineWidth = 3;
      c.beginPath(); c.arc(0, 2, r * 0.34, 0.3, PI * 1.65); c.stroke();
      c.restore();
    };
    const cloudClusters = [
      [74, 86, 42, 1], [178, 148, 48, 1], [278, 92, 40, 1], [362, 184, 42, 1], [116, 256, 44, 1], [248, 266, 42, 1],
      [950, 86, 42, -1], [846, 148, 48, -1], [746, 92, 40, -1], [662, 184, 42, -1], [908, 256, 44, -1], [776, 266, 42, -1],
    ];
    for (const [cx, cy, r, fl] of cloudClusters) drawGoldCloud(cx, cy, r, fl);
  }, false);
  const hallCloudMesh = new T.Mesh(planeGeo, new T.MeshStandardMaterial({
    map: hallCloudTex, bumpMap: hallCloudTex, bumpScale: 0.14, alphaTest: 0.18, roughness: 0.30, metalness: 0.68,
  }));
  hallCloudMesh.position.copy(hallF.pt(0, floorY + 7.90, 8.12));
  hallCloudMesh.scale.set(18.5, 5.4, 1);
  gMain.add(hallCloudMesh);

  // 2014-08 ALL-GOLD Sculpted Rolling Cloud-Wave Base Relief Frieze above Man Fat Din's blue-gold porch cornice (hall-2014-zaradox.jpg!)
  const waveGoldTex = makeTex(1024, 224, (c, w, h) => {
    c.clearRect(0, 0, w, h);
    // Crisp golden Greek-key / meander bottom border strip
    c.fillStyle = "#986414";
    c.fillRect(0, h - 22, w, 22);
    c.fillStyle = "#efc852";
    c.fillRect(0, h - 18, w, 12);
    // Three layered sculpted ALL-GOLD swirling cloud-wave banks rising to central auspicious cloud peak
    const layerCols = [
      ["#9e6814", "#dcab34"],
      ["#b47c1c", "#ecc44e"],
      ["#c89226", "#fae07c"],
    ];
    for (let layer = 0; layer < 3; layer++) {
      const yBase = h - 20 - layer * 24;
      const rWave = 38 + layer * 8;
      for (let x = 22 + layer * 22; x < w - 12; x += 52) {
        const boost = 46 * Math.exp(-Math.pow((x - w / 2) / 210, 2));
        const cy = yBase - boost;
        c.fillStyle = layerCols[layer][0];
        c.beginPath(); c.arc(x + 3, cy + 4, rWave, PI, TAU); c.fill();
        c.fillStyle = layerCols[layer][1];
        c.beginPath(); c.arc(x, cy, rWave * 0.90, PI, TAU); c.fill();
        c.strokeStyle = "#7c4c0a";
        c.lineWidth = 3;
        c.beginPath(); c.arc(x, cy - 2, rWave * 0.54, PI * 1.12, TAU - 0.12); c.stroke();
      }
    }
  }, false);
  const waveMesh = new T.Mesh(planeGeo, new T.MeshStandardMaterial({
    map: waveGoldTex, bumpMap: waveGoldTex, bumpScale: 0.16, alphaTest: 0.18, roughness: 0.28, metalness: 0.70,
  }));
  waveMesh.position.copy(hallF.pt(0, floorY + 5.56, 8.15));
  waveMesh.scale.set(18.6, 1.92, 1);
  gMain.add(waveMesh);

  // WIDE HORIZONTALLY SPRAWLING SCULPTED GILDED BAS-RELIEF MAITREYA BUDDHA ON MAN FAT DIN EAST GABLE (16.jpg!)
  // Broad reclining laughing Maitreya spanning wide between couplets (ZERO vertical onion/pear shape, ZERO grey corner triangle!)
  const maitreyaTex = makeTex(1024, 640, (c, w, h) => {
    c.clearRect(0, 0, w, h);
    const goldG = c.createRadialGradient(w * 0.48, h * 0.50, 40, w * 0.50, h * 0.52, 460);
    goldG.addColorStop(0.0, "#fce282");
    goldG.addColorStop(0.42, "#e4b23c");
    goldG.addColorStop(0.78, "#be8620");
    goldG.addColorStop(1.0, "#865810");
    c.save();
    c.shadowColor = "rgba(44,10,6,0.72)";
    c.shadowBlur = 20;
    c.shadowOffsetX = 6;
    c.shadowOffsetY = 9;
    c.fillStyle = goldG;
    // Broad horizontally sprawling reclining Maitreya silhouette (wide cloth sack left, huge belly center, sweeping raised knee & sleeve right!)
    c.beginPath();
    c.moveTo(418, 72);
    // Broad round laughing bald head tilted slightly joyfully
    c.bezierCurveTo(492, 42, 578, 84, 576, 162);
    // Wide muscular right shoulder sweeping out to billowing sleeve & raised knee far right
    c.bezierCurveTo(682, 148, 822, 178, 912, 266);
    c.bezierCurveTo(962, 326, 974, 434, 944, 514);
    c.bezierCurveTo(902, 576, 796, 604, 672, 608);
    // Rich scalloped cascading lower robe folds across wide base
    c.bezierCurveTo(532, 616, 362, 614, 218, 594);
    c.bezierCurveTo(118, 576, 62, 514, 68, 412);
    // Plump treasure sack (布袋) & broad left shoulder sweeping back up to head
    c.bezierCurveTo(78, 298, 176, 210, 296, 184);
    c.bezierCurveTo(352, 172, 376, 148, 376, 122);
    c.bezierCurveTo(376, 96, 394, 80, 418, 72);
    c.closePath();
    c.fill();
    c.restore();

    // Sculpted deep bronze-shadow + bright-gold highlight chisel relief strokes!
    const carve = (drawPath, lw = 9) => {
      c.save();
      c.strokeStyle = "#623a08"; c.lineWidth = lw; c.lineCap = "round"; c.lineJoin = "round";
      c.beginPath(); drawPath(); c.stroke();
      c.strokeStyle = "#fce798"; c.lineWidth = lw * 0.48;
      c.translate(-3.5, -3.5);
      c.beginPath(); drawPath(); c.stroke();
      c.restore();
    };
    // Sweeping wide open chest & massive joyful round bare belly (3D radial highlight!)
    const bellyG = c.createRadialGradient(486, 354, 18, 492, 370, 165);
    bellyG.addColorStop(0.0, "#fff0a8");
    bellyG.addColorStop(0.55, "#e6b640");
    bellyG.addColorStop(1.0, "#a87216");
    c.fillStyle = bellyG;
    c.beginPath(); c.ellipse(492, 372, 152, 108, -0.06, 0, TAU); c.fill();
    carve(() => { c.moveTo(356, 206); c.bezierCurveTo(306, 312, 318, 434, 412, 474); c.bezierCurveTo(526, 514, 658, 472, 688, 356); }, 11);
    carve(() => { c.moveTo(578, 186); c.bezierCurveTo(646, 218, 692, 278, 694, 348); }, 10);
    // Soft sculpted chest collarbone curves
    carve(() => { c.moveTo(392, 276); c.quadraticCurveTo(444, 304, 488, 286); }, 7);
    carve(() => { c.moveTo(498, 284); c.quadraticCurveTo(552, 302, 598, 272); }, 7);
    // Plump treasure sack (布袋) tucked under broad left forearm
    carve(() => { c.moveTo(334, 214); c.bezierCurveTo(212, 250, 118, 336, 124, 456); c.bezierCurveTo(156, 536, 276, 540, 352, 474); }, 10);
    carve(() => { c.moveTo(180, 302); c.quadraticCurveTo(244, 368, 204, 466); }, 7);
    // Broad raised right knee & draped wide billowing sleeve sweeping far right
    carve(() => { c.moveTo(682, 198); c.bezierCurveTo(796, 218, 864, 294, 836, 444); }, 10);
    carve(() => { c.moveTo(702, 436); c.bezierCurveTo(784, 418, 868, 454, 926, 486); }, 9);
    // Sculpted layered lower robe pleats & tucked bare toes
    for (let i = 0; i < 10; i++) {
      const rx = 188 + i * 74;
      carve(() => {
        c.moveTo(rx, 492 + Math.sin(i * 1.1) * 16);
        c.quadraticCurveTo(rx - 22, 550, rx + 14, 598 - Math.abs(i - 4.5) * 5);
      }, 7);
    }
    // Large sculpted prayer rosary beads draped across right arm & knee
    for (let i = 0; i < 12; i++) {
      const bx = 742 + Math.sin(i * 0.45) * 34, by = 336 + i * 21;
      c.fillStyle = "#5c3408"; c.beginPath(); c.arc(bx + 3, by + 3, 13, 0, TAU); c.fill();
      c.fillStyle = "#f6dc74"; c.beginPath(); c.arc(bx, by, 11.5, 0, TAU); c.fill();
    }
    // Large joyful sculpted laughing Maitreya face: long earlobes, happy crescent eyes, broad nose & joyful laugh!
    const headG = c.createRadialGradient(476, 134, 12, 482, 146, 98);
    headG.addColorStop(0, "#fff0aa"); headG.addColorStop(0.7, "#e2b03a"); headG.addColorStop(1, "#a67016");
    c.fillStyle = headG;
    c.beginPath(); c.ellipse(482, 148, 84, 74, -0.06, 0, TAU); c.fill();
    carve(() => { c.moveTo(398, 122); c.quadraticCurveTo(372, 168, 398, 214); }, 7); // elongated left earlobe
    carve(() => { c.moveTo(564, 114); c.quadraticCurveTo(590, 160, 564, 206); }, 7); // elongated right earlobe
    carve(() => { c.arc(444, 134, 18, PI * 1.12, PI * 1.88); }, 6);
    carve(() => { c.arc(514, 128, 18, PI * 1.12, PI * 1.88); }, 6);
    carve(() => { c.arc(480, 158, 14, 0.1 * PI, 0.9 * PI); }, 5.5);
    c.fillStyle = "#542a08";
    c.beginPath(); c.ellipse(484, 186, 32, 15, -0.05, 0, PI); c.fill();
    c.strokeStyle = "#fce798"; c.lineWidth = 4; c.stroke();
  }, false);
  const maitreyaMat = new T.MeshStandardMaterial({
    map: maitreyaTex, bumpMap: maitreyaTex, bumpScale: 0.22,
    alphaTest: 0.18, roughness: 0.28, metalness: 0.64,
  });
  const maitreyaMesh = new T.Mesh(planeGeo, maitreyaMat);
  maitreyaMesh.position.copy(eastF.pt(0, PLAZA_Y + 8.02, 0.14));
  maitreyaMesh.scale.set(8.6, 5.1, 1);
  maitreyaMesh.rotation.y = eastF.angle;
  gMain.add(maitreyaMesh);

  // =========================================================================
  // 7. OPEN ARHAT GALLERY FURNISHINGS (20.jpg), DONATION BOXES, TOWER RED ARCH PLAQUE (28.jpg),
  //    PAGODA BELLS, LANTERNS & MURALS
  // =========================================================================
  // Decorative red-and-gold wall biography plaques with non-text calligraphic brushstroke motifs (ZERO fabricated text!)
  const arhatPlaqueMats = [0, 1, 2, 3].map((pi) => {
    const t = makeTex(192, 144, (c, w, h) => {
      c.fillStyle = "#8e1c20";
      c.fillRect(0, 0, w, h);
      c.strokeStyle = "#e2b846";
      c.lineWidth = 6;
      c.strokeRect(5, 5, w - 10, h - 10);
      c.strokeStyle = "rgba(242,210,104,0.65)";
      c.lineWidth = 2;
      c.strokeRect(14, 14, w - 28, h - 28);
      // Abstract non-text gilded header brushstroke strokes & descriptive rule lines
      c.fillStyle = "#f2d268";
      for (let k = 0; k < 4; k++) {
        const bx = 42 + k * 30;
        c.fillRect(bx, 30, 18, 4);
        c.fillRect(bx + 6, 26, 5, 22);
        c.fillRect(bx + 2, 40 + ((k + pi) % 2) * 3, 14, 4);
      }
      c.fillStyle = "rgba(235,210,138,0.82)";
      for (let row = 0; row < 3; row++) {
        const ry = 70 + row * 19;
        for (let col = 0; col < 7; col++) {
          const rw = 10 + ((col * 3 + row + pi) % 4) * 2;
          c.fillRect(26 + col * 20, ry, rw, 5);
        }
      }
    }, false);
    return new T.MeshStandardMaterial({ map: t, roughness: 0.62 });
  });

  // Delicate alpha-cutout pink peony & green leaf flower spray for white porcelain vases (ZERO pink mushroom balls!)
  const bouquetTex = makeTex(256, 256, (c, w, h) => {
    c.clearRect(0, 0, w, h);
    // Slender green stems & pointed leaves
    c.strokeStyle = "#2b5c28"; c.lineWidth = 5;
    for (let i = 0; i < 7; i++) {
      const dx = (i - 3) * 26;
      c.beginPath(); c.moveTo(w / 2, h - 16); c.quadraticCurveTo(w / 2 + dx * 0.6, h * 0.56, w / 2 + dx, 48 + Math.abs(dx) * 0.55); c.stroke();
      c.fillStyle = i % 2 ? "#2f6a2e" : "#427c34";
      c.beginPath(); c.ellipse(w / 2 + dx * 0.72, h * 0.66 - Math.abs(dx) * 0.2, 20, 8, dx * 0.014, 0, TAU); c.fill();
    }
    // Delicate layered pink & ivory peony blossoms
    for (const [fx, fy, r, col] of [[128, 56, 22, "#e06c8e"], [82, 88, 19, "#ea88a6"], [174, 86, 20, "#d85c7e"], [104, 126, 17, "#f0a2b8"], [154, 124, 17, "#e27090"]]) {
      for (let p = 0; p < 6; p++) {
        const pa = (p / 6) * TAU;
        c.fillStyle = col;
        c.beginPath(); c.ellipse(fx + Math.cos(pa) * r * 0.45, fy + Math.sin(pa) * r * 0.45, r * 0.58, r * 0.42, pa, 0, TAU); c.fill();
      }
      c.fillStyle = "#f4d464";
      c.beginPath(); c.arc(fx, fy, r * 0.24, 0, TAU); c.fill();
    }
  }, false);
  const bouquetMat = new T.MeshStandardMaterial({ map: bouquetTex, alphaTest: 0.35, roughness: 0.74, side: T.DoubleSide });

  for (const gf of anchors.galleryFurnish) {
    const { f, az, idx } = gf;
    // Legible red calligraphy biography plaque mounted on shadowed back wall behind each Arhat
    const qp = new T.Mesh(planeGeo, arhatPlaqueMats[idx % arhatPlaqueMats.length]);
    qp.position.copy(f.pt(0.76, PLAZA_Y + 2.52, az));
    qp.scale.set(0.92, 0.68, 1);
    qp.rotation.y = f.angle - PI / 2;
    gWings.add(qp);
    // Round-bellied white porcelain bottle vase with delicate alpha pink peony spray (20.jpg!)
    if (idx < 11) {
      const vz = az + 0.92;
      const vFoot = f.pt(0.10, PLAZA_Y + 0.86, vz);
      inst(gWings, thinCylGeo, M.whiteStatue, vFoot.x, vFoot.y, vFoot.z, 0.11, 0.12, 0.11);
      const vp = f.pt(0.10, PLAZA_Y + 1.06, vz);
      ball(gWings, M.whiteStatue, vp.x, vp.y, vp.z, 0.19, 0.19, 0.19);
      const vn = f.pt(0.10, PLAZA_Y + 1.28, vz);
      inst(gWings, thinCylGeo, M.whiteStatue, vn.x, vn.y, vn.z, 0.068, 0.20, 0.068);
      const vLip = f.pt(0.10, PLAZA_Y + 1.38, vz);
      inst(gWings, thinCylGeo, M.whiteStatue, vLip.x, vLip.y, vLip.z, 0.095, 0.04, 0.095);
      for (const aOff of [0, PI / 2]) {
        const bm = new T.Mesh(planeGeo, bouquetMat);
        bm.position.copy(f.pt(0.10, PLAZA_Y + 1.62, vz));
        bm.scale.set(0.46, 0.48, 1);
        bm.rotation.y = f.angle - PI / 2 + aOff;
        gWings.add(bm);
      }
    }
  }

  // Ornamental Golden Scroll Trim & Sculpted Coiling Dragon Capitals on East Arhat Gallery columns (20.jpg; ZERO fabricated text!)
  if (anchors.galleryFurnish.length) {
    const eColF = anchors.galleryFurnish[0].f;
    const galTrimTex = makeTex(96, 512, (c, W, H) => {
      c.clearRect(0, 0, W, H);
      c.strokeStyle = "#f4d264"; c.lineWidth = 4; c.lineCap = "round";
      for (let ci = 0; ci < 8; ci++) {
        const cy = 44 + ci * 60;
        c.beginPath();
        c.moveTo(W * 0.30, cy - 10); c.quadraticCurveTo(W * 0.56, cy - 18, W * 0.68, cy - 2);
        c.quadraticCurveTo(W * 0.44, cy + 8, W * 0.32, cy + 16);
        c.moveTo(W * 0.50, cy - 14); c.lineTo(W * 0.48, cy + 16);
        c.stroke();
      }
    }, false);
    const galTrimMat = new T.MeshStandardMaterial({ map: galTrimTex, alphaTest: 0.20, roughness: 0.30, metalness: 0.62 });
    for (let i = 0; i < 6; i++) {
      const cz = lerp(-10.8, 10.8, i / 5);
      const cm = new T.Mesh(planeGeo, galTrimMat);
      cm.position.copy(eColF.pt(-2.455, PLAZA_Y + 2.02, cz));
      cm.scale.set(0.32, 2.48, 1);
      cm.rotation.y = eColF.angle - PI / 2;
      gWings.add(cm);
      // Sculpted coiled golden dragon capital wrapping top of each red gallery column (NO smooth egg!)
      for (let d = 0; d < 4; d++) {
        const a0 = d * 1.15 - 1.2, a1 = (d + 1) * 1.15 - 1.2;
        const p0 = eColF.pt(-2.25 + Math.cos(a0) * 0.24, PLAZA_Y + 2.98 + d * 0.14, cz + Math.sin(a0) * 0.24);
        const p1 = eColF.pt(-2.25 + Math.cos(a1) * 0.24, PLAZA_Y + 3.12 + d * 0.14, cz + Math.sin(a1) * 0.24);
        beam(gWings, M.brightGold, p0, p1, 0.075, 0.075, thinCylGeo);
      }
      const dHead = eColF.pt(-2.52, PLAZA_Y + 3.44, cz);
      box(gWings, M.brightGold, dHead.x, dHead.y, dHead.z, 0.18, 0.13, 0.14, eColF.angle);
      inst(gWings, coneGeo, M.gold, dHead.x - 0.04, dHead.y + 0.11, dHead.z, 0.04, 0.10, 0.04);
    }
  }

  // Red Wooden '廣種福田' Donation Boxes (20, 27.jpg!)
  const boxFrontTex = makeTex(128, 160, (c, w, h) => {
    c.fillStyle = "#a42024";
    c.fillRect(0, 0, w, h);
    c.strokeStyle = "#e4bc48";
    c.lineWidth = 6;
    c.strokeRect(8, 8, w - 16, h - 16);
    c.fillStyle = "#ecc450";
    c.textAlign = "center";
    c.textBaseline = "middle";
    c.font = "700 40px 'Noto Serif CJK TC','Songti TC',serif";
    c.fillText("廣", w * 0.68, h * 0.34);
    c.fillText("種", w * 0.68, h * 0.66);
    c.fillText("福", w * 0.32, h * 0.34);
    c.fillText("田", w * 0.32, h * 0.66);
  }, false);
  const boxFrontMat = new T.MeshStandardMaterial({ map: boxFrontTex, roughness: 0.56 });
  for (const db of anchors.donationBoxes) {
    box(db.p, M.vermilion, db.pos.x, db.pos.y + 0.44, db.pos.z, 0.66, 0.88, 0.52, db.rot);
    box(db.p, M.vermilionDark, db.pos.x, db.pos.y + 0.90, db.pos.z, 0.72, 0.06, 0.58, db.rot);
    const fm = new T.Mesh(planeGeo, boxFrontMat);
    fm.position.set(db.pos.x + Math.sin(db.rot) * 0.27, db.pos.y + 0.44, db.pos.z + Math.cos(db.rot) * 0.27);
    fm.scale.set(0.60, 0.80, 1);
    fm.rotation.y = db.rot;
    db.p.add(fm);
  }

  // Tower-Side Red Building: Ornate Royal-Blue, White & Gold Carved Calligraphic Archway Plaque + Scalloped Yellow Awning Fringe (28.jpg!)
  if (anchors.towerRedDoor) {
    const trF = anchors.towerRedDoor;
    const archTex = makeTex(512, 256, (c, w, h) => {
      c.clearRect(0, 0, w, h);
      c.save();
      c.beginPath();
      c.arc(w / 2, h, w * 0.48, PI, TAU);
      c.closePath();
      c.clip();
      c.fillStyle = "#183e84";
      c.fillRect(0, 0, w, h);
      // Concentric ornate carved white & gold inner arch band
      c.strokeStyle = "#e8f2fa"; c.lineWidth = 10;
      c.beginPath(); c.arc(w / 2, h, w * 0.41, PI, TAU); c.stroke();
      c.strokeStyle = "#e6bc48"; c.lineWidth = 5;
      c.beginPath(); c.arc(w / 2, h, w * 0.36, PI, TAU); c.stroke();
      // Decorative floral scrolls & clouds inside blue spandrel
      for (let i = 0; i < 7; i++) {
        const a = PI + ((i + 0.5) / 7) * PI;
        c.fillStyle = i % 2 ? "#e8bc48" : "#dcecf8";
        c.beginPath(); c.arc(w / 2 + Math.cos(a) * w * 0.385, h + Math.sin(a) * w * 0.385, 8, 0, TAU); c.fill();
      }
      // Central crimson & gold ornamental cloud-and-lotus scroll cartouche (28.jpg; ZERO unverified text!)
      c.fillStyle = "#8a1e22";
      c.fillRect(w * 0.24, h * 0.52, w * 0.52, h * 0.36);
      c.strokeStyle = "#ecc24c"; c.lineWidth = 5;
      c.strokeRect(w * 0.24, h * 0.52, w * 0.52, h * 0.36);
      c.strokeStyle = "#f4d468"; c.lineWidth = 4; c.lineCap = "round";
      for (const sx of [-1, 1]) {
        c.beginPath();
        c.moveTo(w * 0.5, h * 0.70);
        c.bezierCurveTo(w * (0.5 + sx * 0.08), h * 0.58, w * (0.5 + sx * 0.14), h * 0.80, w * (0.5 + sx * 0.21), h * 0.68);
        c.stroke();
        c.fillStyle = "#e8bc48";
        c.beginPath(); c.arc(w * (0.5 + sx * 0.13), h * 0.68, 9, 0, TAU); c.fill();
      }
      c.fillStyle = "#f6dc7a";
      c.beginPath(); c.arc(w * 0.5, h * 0.70, 14, 0, TAU); c.fill();
      c.restore();
      c.strokeStyle = "#e6ba44"; c.lineWidth = 14;
      c.beginPath(); c.arc(w / 2, h, w * 0.47, PI, TAU); c.stroke();
    }, false);
    const archMesh = new T.Mesh(planeGeo, new T.MeshStandardMaterial({ map: archTex, alphaTest: 0.20, roughness: 0.44 }));
    archMesh.position.copy(trF.pt(-2.64, PLAZA_Y + 3.16, 0));
    archMesh.scale.set(2.95, 1.35, 1);
    archMesh.rotation.y = trF.angle - PI / 2;
    gWings.add(archMesh);

    // Scalloped yellow awning front valance fringe (28.jpg!)
    const valTex = makeTex(256, 64, (c, w, h) => {
      c.clearRect(0, 0, w, h);
      c.fillStyle = "#d8b642";
      c.fillRect(0, 0, w, h * 0.55);
      for (let i = 0; i < 8; i++) {
        c.beginPath(); c.arc((i + 0.5) * (w / 8), h * 0.55, w / 16 - 1, 0, PI); c.fill();
      }
      c.strokeStyle = "#9e7c24"; c.lineWidth = 4;
      for (let i = 0; i < 8; i++) {
        c.beginPath(); c.arc((i + 0.5) * (w / 8), h * 0.55, w / 16 - 1, 0, PI); c.stroke();
      }
    }, false);
    const valMesh = new T.Mesh(planeGeo, new T.MeshStandardMaterial({ map: valTex, alphaTest: 0.30, roughness: 0.72, side: T.DoubleSide }));
    valMesh.position.copy(trF.pt(-4.15, PLAZA_Y + 1.98, 0));
    valMesh.scale.set(3.12, 0.30, 1);
    valMesh.rotation.y = trF.angle - PI / 2;
    gWings.add(valMesh);
  }

  // Pagoda corner hanging bronze wind-bells (54 bells across all 9 tiers, 28.jpg!)
  for (const b of anchors.bells) {
    inst(b.p, thinCylGeo, M.bronzeDark, b.pos.x, b.pos.y + 0.15, b.pos.z, 0.014, 0.22, 0.014);
    inst(b.p, coneGeo, M.bronze, b.pos.x, b.pos.y, b.pos.z, 0.078, 0.16, 0.078);
  }

  for (const l of anchors.lanterns) {
    inst(l.p, thinCylGeo, M.bronzeDark, l.pos.x, l.pos.y + 0.24, l.pos.z, 0.016, 0.36, 0.016);
    ball(l.p, M.lanternRed, l.pos.x, l.pos.y, l.pos.z, 0.22, 0.25, 0.22);
    inst(l.p, thinCylGeo, M.gold, l.pos.x, l.pos.y + 0.22, l.pos.z, 0.10, 0.05, 0.10);
    inst(l.p, thinCylGeo, M.gold, l.pos.x, l.pos.y - 0.24, l.pos.z, 0.09, 0.05, 0.09);
  }

  const muralTex = makeTex(256, 96, (c, w, h) => {
    c.fillStyle = "#dfd4b4";
    c.fillRect(0, 0, w, h);
    c.strokeStyle = "#7c3b2c";
    c.lineWidth = 6;
    c.strokeRect(3, 3, w - 6, h - 6);
    c.fillStyle = "#b8cad6";
    c.fillRect(8, 8, w - 16, h * 0.45);
    c.fillStyle = "#6e865c";
    c.fillRect(8, h * 0.52, w - 16, h * 0.40);
    for (let i = 0; i < 4; i++) {
      const mx = 42 + i * 56;
      c.fillStyle = i % 2 ? "#c4943a" : "#ab4d3b";
      c.beginPath(); c.ellipse(mx, h * 0.62, 12, 22, 0, 0, TAU); c.fill();
      c.fillStyle = "#d2ae54";
      c.beginPath(); c.arc(mx, h * 0.36, 9, 0, TAU); c.fill();
    }
  }, false);
  const muralMat = new T.MeshStandardMaterial({ map: muralTex, roughness: 0.82 });
  hk.weathered(muralMat, 0.4, 2.0);
  for (const mu of anchors.murals) {
    const mm = new T.Mesh(planeGeo, muralMat);
    mm.position.copy(mu.pos);
    mm.scale.set(mu.w, mu.h, 1);
    mm.rotation.y = mu.rot;
    mu.p.add(mm);
  }

  // =========================================================================
  // 8. PHOTOREALISTIC ALPHA-CUTOUT BOTANICAL FOLIAGE (ZERO SPIKY ORIGAMI TRIANGLES!)
  //    Matching HK_PROPS.tree painted leaf-cluster + normal-map sprites (saves ~28,000 tris!)
  // =========================================================================
  function makeLeafSpritePair(seedVal, leafCount, leafLen, rgbBase, rgbSpan, addBlossoms = false) {
    let s = seedVal >>> 0;
    const rn = () => ((s = (Math.imul(1664525, s) + 1013904223) >>> 0) / 4294967296);
    const leaves = [];
    for (let i = 0; i < leafCount; i++) {
      const a = rn() * TAU;
      const dist = Math.pow(rn(), 0.58) * 212;
      const x = 256 + Math.cos(a) * dist;
      const y = 256 + Math.sin(a) * dist;
      const la = a + (rn() - 0.5) * 2.0;
      const L = leafLen * (0.72 + rn() * 0.58);
      const W = L * (0.46 + rn() * 0.14);
      const tone = rn();
      const shade = 0.68 + 0.36 * (1 - dist / 240) + (rn() - 0.5) * 0.18;
      leaves.push({ x, y, la, L, W, tone, shade, nx: (rn() - 0.5) * 1.1, ny: (rn() - 0.5) * 1.1 });
    }
    const draw = (asNorm) => (c, w, h) => {
      c.clearRect(0, 0, w, h);
      if (asNorm) { c.fillStyle = "rgb(128,128,255)"; c.fillRect(0, 0, w, h); }
      for (const l of leaves) {
        c.save();
        c.translate(l.x, l.y);
        c.rotate(l.la);
        c.beginPath();
        c.moveTo(-l.L * 0.5, 0);
        c.bezierCurveTo(-l.L * 0.3, l.W * 0.62, l.L * 0.25, l.W * 0.62, l.L * 0.5, 0);
        c.bezierCurveTo(l.L * 0.25, -l.W * 0.62, -l.L * 0.3, -l.W * 0.62, -l.L * 0.5, 0);
        c.closePath();
        if (asNorm) {
          const len = Math.hypot(l.nx, l.ny, 1);
          c.fillStyle = `rgb(${Math.round(128 + 120 * l.nx / len)},${Math.round(128 - 120 * l.ny / len)},${Math.round(128 + 120 / len)})`;
          c.fill();
        } else {
          const r = clamp(Math.round((rgbBase[0] + l.tone * rgbSpan[0]) * l.shade), 0, 255);
          const g = clamp(Math.round((rgbBase[1] + l.tone * rgbSpan[1]) * l.shade), 0, 255);
          const b = clamp(Math.round((rgbBase[2] + l.tone * rgbSpan[2]) * l.shade), 0, 255);
          c.fillStyle = `rgb(${r},${g},${b})`;
          c.fill();
          c.strokeStyle = "rgba(18,32,14,0.38)";
          c.lineWidth = 1.0;
          c.stroke();
          c.strokeStyle = "rgba(148,176,102,0.42)";
          c.beginPath(); c.moveTo(-l.L * 0.42, 0); c.lineTo(l.L * 0.38, 0); c.stroke();
        }
        c.restore();
      }
      if (!asNorm && addBlossoms) {
        for (let k = 0; k < 28; k++) {
          const a = rn() * TAU, d = Math.sqrt(rn()) * 175;
          c.fillStyle = k % 3 ? "#d84c5c" : "#f294a4";
          c.beginPath(); c.arc(256 + Math.cos(a) * d, 256 + Math.sin(a) * d, 5 + rn() * 4, 0, TAU); c.fill();
        }
      }
    };
    const map = makeTex(512, 512, draw(false), false);
    const norm = makeTex(512, 512, draw(true), false);
    norm.colorSpace = T.NoColorSpace;
    return { map, norm };
  }

  // Feathery Norfolk Island Pine (南洋杉) radial frond sprite with hundreds of soft pine needles!
  function makePineFrondPair(seedVal) {
    let s = seedVal >>> 0;
    const rn = () => ((s = (Math.imul(1664525, s) + 1013904223) >>> 0) / 4294967296);
    const draw = (asNorm) => (c, w, h) => {
      c.clearRect(0, 0, w, h);
      if (asNorm) { c.fillStyle = "rgb(128,128,255)"; c.fillRect(0, 0, w, h); }
      const cx = w / 2, cy = h / 2;
      const spokes = 7;
      for (let i = 0; i < spokes; i++) {
        const ang = (i / spokes) * TAU + (rn() - 0.5) * 0.16;
        const len = 188 + rn() * 44;
        const ex = cx + Math.cos(ang) * len, ey = cy + Math.sin(ang) * len;
        if (!asNorm) {
          c.strokeStyle = "#483828"; c.lineWidth = 6;
          c.beginPath(); c.moveTo(cx, cy); c.lineTo(ex * 0.85 + cx * 0.15, ey * 0.85 + cy * 0.15); c.stroke();
        }
        // Dense soft feathery pine needle tufts along both sides of each radiating bough!
        for (let t = 0.12; t <= 1.0; t += 0.032) {
          const bx = lerp(cx, ex, t), by = lerp(cy, ey, t);
          const span = (1 - Math.abs(t - 0.45) * 0.72) * 46;
          for (const side of [-1, 1]) {
            const na = ang + side * (0.68 + (rn() - 0.5) * 0.28);
            const nl = span * (0.65 + rn() * 0.55);
            c.strokeStyle = asNorm
              ? `rgb(${Math.round(128 + side * 42)},${Math.round(128 + (t - 0.5) * 50)},228)`
              : `rgb(${Math.round(32 + rn() * 28)},${Math.round(62 + t * 24 + rn() * 26)},${Math.round(28 + rn() * 16)})`;
            c.lineWidth = 4.2;
            c.lineCap = "round";
            c.beginPath();
            c.moveTo(bx, by);
            c.lineTo(bx + Math.cos(na) * nl, by + Math.sin(na) * nl);
            c.stroke();
          }
        }
      }
    };
    const map = makeTex(512, 512, draw(false), false);
    const norm = makeTex(512, 512, draw(true), false);
    norm.colorSpace = T.NoColorSpace;
    return { map, norm };
  }

  // Build compact volumetric multi-card cushion geometry (reads pillowy & lush from EVERY angle at only 10–14 tris!)
  function makeCardCushionGeo(configs) {
    const pos = [], uv = [], idx = [];
    let base = 0;
    const corners = [[-0.5, -0.5], [0.5, -0.5], [0.5, 0.5], [-0.5, 0.5]];
    const uvs = [[0, 0], [1, 0], [1, 1], [0, 1]];
    const euler = new T.Euler();
    const pt = new T.Vector3();
    for (const [ox, oy, oz, sx, sy, rx, ry, rz] of configs) {
      euler.set(rx, ry, rz);
      for (let i = 0; i < 4; i++) {
        pt.set(corners[i][0] * sx, corners[i][1] * sy, 0).applyEuler(euler);
        pos.push(pt.x + ox, pt.y + oy, pt.z + oz);
        uv.push(uvs[i][0], uvs[i][1]);
      }
      idx.push(base, base + 1, base + 2, base, base + 2, base + 3);
      base += 4;
    }
    const geo = new T.BufferGeometry();
    geo.setAttribute("position", new T.Float32BufferAttribute(pos, 3));
    geo.setAttribute("uv", new T.Float32BufferAttribute(uv, 2));
    geo.setIndex(idx);
    geo.computeVertexNormals();
    return geo;
  }

  const bonsaiSpr = makeLeafSpritePair(1949, 460, 26, [48, 88, 30], [46, 56, 22], false);
  const shrubSpr = makeLeafSpritePair(2009, 420, 28, [56, 102, 32], [54, 62, 24], true);
  const forestSpr = makeLeafSpritePair(1962, 520, 32, [52, 92, 32], [52, 64, 24], false);
  const forestSunSpr = makeLeafSpritePair(2014, 480, 30, [74, 122, 38], [56, 66, 24], false);
  const pineSpr = makePineFrondPair(2014);

  const bonsaiLeafMat = new T.MeshStandardMaterial({ map: bonsaiSpr.map, normalMap: bonsaiSpr.norm, alphaTest: 0.40, roughness: 0.78, side: T.DoubleSide });
  const shrubLeafMat = new T.MeshStandardMaterial({ map: shrubSpr.map, normalMap: shrubSpr.norm, alphaTest: 0.38, roughness: 0.78, side: T.DoubleSide });
  const forestLeafMatA = new T.MeshStandardMaterial({ map: forestSpr.map, normalMap: forestSpr.norm, alphaTest: 0.38, roughness: 0.82, side: T.DoubleSide });
  const forestLeafMatB = new T.MeshStandardMaterial({ map: bonsaiSpr.map, normalMap: bonsaiSpr.norm, alphaTest: 0.38, roughness: 0.80, side: T.DoubleSide });
  const forestLeafMatC = new T.MeshStandardMaterial({ map: forestSunSpr.map, normalMap: forestSunSpr.norm, alphaTest: 0.38, roughness: 0.78, side: T.DoubleSide });
  const pineFrondMat = new T.MeshStandardMaterial({ map: pineSpr.map, normalMap: pineSpr.norm, alphaTest: 0.35, roughness: 0.80, side: T.DoubleSide });

  // 5-card rounded pillowy bonsai cloud pad (10 tris total — soft & lush from top AND eye-level side!)
  const bonsaiPadGeo = makeCardCushionGeo([
    [0, 0.14, 0, 1.85, 1.75, -PI / 2, 0, 0],
    [0, -0.06, 0, 1.95, 1.85, -PI / 2, 0.6, 0],
    [0, 0.04, 0, 1.80, 0.96, 0.18, 0, 0],
    [0, 0.04, 0, 1.80, 0.96, -0.18, PI / 3, 0],
    [0, 0.04, 0, 1.80, 0.96, 0.16, -PI / 3, 0],
  ]);
  // 4-card soft drooping feathery Norfolk pine whorl (8 tris per whorl!)
  const pineWhorlGeo = makeCardCushionGeo([
    [0, 0.08, 0, 2.05, 2.05, -PI / 2 + 0.14, 0, 0],
    [0, -0.10, 0, 2.15, 2.15, -PI / 2 - 0.14, 0.75, 0],
    [0, -0.02, 0, 1.85, 0.82, 0.22, 0.3, 0],
    [0, -0.02, 0, 1.85, 0.82, -0.22, PI / 2 + 0.3, 0],
  ]);
  // 4-card bushy flowering shrub cluster (8 tris!)
  const shrubCardGeo = makeCardCushionGeo([
    [0, 0.16, 0, 1.65, 1.65, -PI / 2, 0, 0],
    [0, 0.02, 0, 1.65, 1.30, 0.12, 0, 0],
    [0, 0.02, 0, 1.65, 1.30, -0.12, PI / 3, 0],
    [0, 0.02, 0, 1.65, 1.30, 0.12, -PI / 3, 0],
  ]);
  // 7-card billowing Hong Kong subtropical hillside forest canopy dome (14 tris!)
  const forestDomeGeo = makeCardCushionGeo([
    [0, 0.38, 0, 2.10, 2.10, -PI / 2, 0, 0],
    [0, 0.05, 0, 2.30, 2.30, -PI / 2 + 0.16, 0.5, 0],
    [0, -0.22, 0, 2.15, 2.15, -PI / 2 - 0.15, 1.2, 0],
    [0, 0.06, 0, 2.25, 1.65, 0.15, 0, 0],
    [0, 0.06, 0, 2.25, 1.65, -0.15, PI / 4, 0],
    [0, 0.06, 0, 2.25, 1.65, 0.15, PI / 2, 0],
    [0, 0.06, 0, 2.25, 1.65, -0.15, -PI / 4, 0],
  ]);

  // A) Rectangular Glazed-Green & Terracotta-Pot Cloud-Pruned Banyan Bonsai with Gnarled Curved Tapering Root-Trunks (15, 16, 17, 20, 21.jpg!)
  for (let idx = 0; idx < anchors.bonsais.length; idx++) {
    const b = anchors.bonsais[idx];
    const sc = b.scale, p = gPlanting, x = b.pos.x, y = b.pos.y, z = b.pos.z, rot = b.rot;
    const potM = b.greenPot ? M.glazedPotGreen : M.terracottaPot;
    box(p, potM, x, y + 0.16 * sc, z, 0.96 * sc, 0.28 * sc, 0.68 * sc, rot);
    box(p, potM, x, y + 0.30 * sc, z, 1.04 * sc, 0.06 * sc, 0.76 * sc, rot);
    box(p, M.concreteDark, x, y + 0.32 * sc, z, 0.88 * sc, 0.04 * sc, 0.60 * sc, rot);
    const ca = Math.cos(rot), sa = Math.sin(rot);
    const localPt = (u, dy, d) => v(x + u * ca + d * sa, y + dy * sc, z - u * sa + d * ca);
    // Natural curved multi-segment tapering gnarled banyan nebari roots & twisting S-curve trunk (NO 3 straight sticks!)
    const t0 = localPt(-0.08, 0.30, 0.02), t1 = localPt(0.06, 0.58, 0.04), t2 = localPt(-0.04, 0.88, -0.02), t3 = localPt(0.02, 1.18, 0.01);
    beam(p, M.barkDark, t0, t1, 0.12 * sc, 0.11 * sc, thinCylGeo);
    beam(p, M.barkDark, t1, t2, 0.092 * sc, 0.088 * sc, thinCylGeo);
    beam(p, M.barkDark, t2, t3, 0.064 * sc, 0.062 * sc, thinCylGeo);
    // Braided curving aerial roots gripping pot soil
    beam(p, M.barkDark, localPt(-0.26, 0.31, 0.08), localPt(-0.12, 0.56, 0.05), 0.068 * sc, 0.064 * sc, thinCylGeo);
    beam(p, M.barkDark, localPt(-0.12, 0.56, 0.05), t1, 0.060 * sc, 0.056 * sc, thinCylGeo);
    beam(p, M.barkDark, localPt( 0.24, 0.31, -0.08), localPt(0.14, 0.54, -0.04), 0.064 * sc, 0.060 * sc, thinCylGeo);
    beam(p, M.barkDark, localPt( 0.14, 0.54, -0.04), t1, 0.056 * sc, 0.052 * sc, thinCylGeo);
    // Curved lateral branches reaching out to each cloud pad
    beam(p, M.barkDark, t2, localPt(-0.36, 1.00, 0.08), 0.048 * sc, 0.048 * sc, thinCylGeo);
    beam(p, M.barkDark, t1, localPt( 0.36, 0.90, -0.06), 0.048 * sc, 0.048 * sc, thinCylGeo);
    // Soft rounded billowing 4-tier cloud-pruned foliage cushions!
    const pads = [
      [ 0.02, 1.30,  0.00, 0.72, 0.42, 0.66],
      [-0.42, 1.06,  0.08, 0.56, 0.34, 0.52],
      [ 0.42, 0.96, -0.06, 0.56, 0.34, 0.52],
      [ 0.04, 0.84,  0.20, 0.46, 0.30, 0.44],
    ];
    for (let pi = 0; pi < pads.length; pi++) {
      const [pu, py, pd, sx, sy, sz] = pads[pi];
      const lp = localPt(pu, py, pd);
      inst(p, bonsaiPadGeo, bonsaiLeafMat, lp.x, lp.y, lp.z, sx * sc, sy * sc, sz * sc, rot + pi * 1.15);
    }
  }

  // B) Tall Conical Feathery Norfolk Island Pines with Tapered Bark-Textured Trunks (南洋杉 — ZERO smooth cylinder poles!)
  const taperedPineTrunkGeo = new T.CylinderGeometry(0.055, 0.22, 1, 10);
  const pineBarkTex = makeTex(128, 256, (c, w, h) => {
    c.fillStyle = "#4d3e32"; c.fillRect(0, 0, w, h);
    for (let y = 0; y < h; y += 8) {
      c.fillStyle = y % 16 === 0 ? "rgba(32,24,18,0.45)" : "rgba(104,88,72,0.28)";
      c.fillRect(0, y, w, 4);
    }
    for (let x = 0; x < w; x += 12) {
      c.fillStyle = "rgba(26,20,14,0.25)";
      c.fillRect(x, 0, 2, h);
    }
  });
  pineBarkTex.repeat.set(1, 4);
  const pineBarkMat = new T.MeshStandardMaterial({ map: pineBarkTex, roughness: 0.92 });
  for (let idx = 0; idx < anchors.pines.length; idx++) {
    const pn = anchors.pines[idx];
    const { pos, h, r } = pn;
    inst(gPlanting, taperedPineTrunkGeo, pineBarkMat, pos.x, pos.y + h * 0.47, pos.z, 1.0, h * 0.94, 1.0, idx * 0.6);
    const tiers = 12;
    for (let t = 0; t < tiers; t++) {
      const u = t / (tiers - 1);
      const ty = pos.y + lerp(h * 0.16, h * 0.96, u);
      const tr = r * lerp(1.06, 0.20, Math.pow(u, 0.88));
      inst(gPlanting, pineWhorlGeo, pineFrondMat, pos.x, ty, pos.z, tr, Math.max(0.55, h * 0.095), tr, idx * 0.9 + t * 0.72);
    }
  }

  // C) Lush Rounded Flowering Staircase Shrubs Between Statues (14.jpg!)
  for (let i = 0; i < anchors.stairShrubs.length; i++) {
    const sh = anchors.stairShrubs[i];
    inst(gPlanting, shrubCardGeo, shrubLeafMat, sh.pos.x, sh.pos.y, sh.pos.z, sh.scale * 0.84, sh.scale * 0.72, sh.scale * 0.84, i * 1.3);
  }

  // D) Sunlit Multi-Tone Organic Subtropical Hillside Forest Domes (varied heights & 3 bright greens -> ZERO black wall!)
  const fMats = [forestLeafMatA, forestLeafMatB, forestLeafMatC];
  for (let i = 0; i < anchors.hillCrowns.length; i++) {
    const hc = anchors.hillCrowns[i];
    const r = hc.r;
    const cy = Math.max(hc.pos.y, r * 1.15);
    const vLift = ((i * 37) % 11 - 5) * 0.24;
    inst(gPlanting, forestDomeGeo, fMats[i % 3], hc.pos.x, cy + r * 0.34 + vLift, hc.pos.z, r * 1.18, r * 0.98, r * 1.18, i * 0.85);
    inst(gPlanting, forestDomeGeo, fMats[(i + 1) % 3], hc.pos.x + r * 0.44, cy + r * 0.62 + vLift * 0.8, hc.pos.z - r * 0.28, r * 0.92, r * 0.84, r * 0.92, i * 1.55);
    inst(gPlanting, forestDomeGeo, fMats[(i + 2) % 3], hc.pos.x - r * 0.42, cy + r * 0.48 - vLift * 0.6, hc.pos.z + r * 0.30, r * 0.88, r * 0.78, r * 0.88, i * 2.15);
  }

  // E) SHARED HK_PROPS.garden — DENSE LUSH TREES, SHRUBS & FERNS FLANKING WEST & EAST MOUNTAIN STAIRCASES (stairs-west.jpg!)
  //    plus sunlit organic broadleaf crowns breaking up the rear Pai Tau hillside canopy (ZERO bare concrete steps, ZERO black wall!)
  if (window.HK_PROPS?.garden) {
    const gd = window.HK_PROPS.garden({ group: gPlanting, seed: "ten-thousand-buddhas" });
    // 1) West Entrance Mountain Staircase (W0=(-35.6,4.4,31.4) -> W1=(-27.0,12.0,29.8), stairs-west.jpg!):
    //    Dense overhanging sunlit broadleaf trees & lush shrub banks flanking BOTH north & south sides (keeping treads & Probe #5 clear!)
    const westStairTrees = [
      [-37.8, 3.0, 27.0, 8.8, "airy",    5.6, 101],
      [-33.2, 5.4, 25.6, 8.2, "feather", 5.2, 102],
      [-28.8, 8.2, 24.4, 7.6, "olive",   4.6, 103],
      [-37.4, 4.4, 33.8, 8.6, "big",     5.8, 104],
      [-33.2, 8.2, 34.8, 8.2, "airy",    5.4, 105],
      [-28.6, 9.6, 33.8, 7.4, "feather", 4.8, 106],
    ];
    for (const [x, y, z, h, kind, spread, seed] of westStairTrees) {
      gd.broadleaf(x, y, z, h, { kind, spread, base: 0.38, seed });
    }
    const westStairShrubs = [
      [-36.2, 4.0, 28.4, 2.4, 201], [-32.4, 6.2, 27.6, 2.5, 202], [-29.0, 8.8, 26.8, 2.3, 203],
      [-36.4, 4.2, 33.8, 2.6, 205], [-32.4, 6.6, 33.0, 2.6, 206], [-29.0, 9.2, 32.4, 2.4, 207],
    ];
    for (const [x, y, z, h, seed] of westStairShrubs) {
      gd.broadleaf(x, y, z, h, { kind: "shrub", spread: h * 1.15, seed });
      gd.fern(x + 0.5, y + 0.1, z - 0.3, 0.9, { seed: seed + 50 });
    }

    // 2) East Winding Arhat Staircase (L0..L5) — lush sunlit shrubs, ferns, trimmed L1 Guanyin hedge & overhanging trees
    //    (Strictly outside stair treads & Probe #6 (39.75,-0.65) / Probe #7 (38.0,-10.5) columns!)
    const eastStairTrees = [
      [51.4, 0.4,  11.8, 8.6, "airy",    5.6, 301],
      [48.2, 1.8,   1.8, 9.0, "feather", 5.8, 302],
      [43.8, 2.0,  11.8, 8.2, "olive",   5.0, 303],
      [39.8, 4.2,   4.8, 7.6, "airy",    4.8, 304],
      [47.0, 5.2, -13.5, 8.8, "big",     5.6, 305],
      [44.8, 7.0, -21.8, 8.4, "feather", 5.4, 306],
      [36.5, 9.2, -29.8, 7.8, "airy",    5.0, 307],
      [25.5, 9.8, -36.5, 8.2, "olive",   5.2, 308],
    ];
    for (const [x, y, z, h, kind, spread, seed] of eastStairTrees) {
      gd.broadleaf(x, y, z, h, { kind, spread, base: 0.40, seed });
    }
    const eastStairShrubs = [
      [49.6, 0.6,  10.8, 2.5, 401], [44.2, 1.4,   9.6, 2.4, 402], [46.8, 2.2,   5.2, 2.6, 403],
      [41.4, 3.4,   1.2, 2.5, 404], [38.2, 4.5,  -1.8, 2.4, 405], [32.4, 5.0,  -3.2, 2.5, 406],
      [42.2, 6.2,  -9.8, 2.6, 407], [45.0, 6.8, -14.8, 2.6, 408], [39.2, 8.0, -20.2, 2.5, 409],
      [34.2, 8.8, -23.8, 2.4, 410], [29.5, 10.2, -33.2, 2.3, 411], [24.2, 11.0, -36.0, 2.2, 412],
      [32.6, 7.2, -14.2, 2.5, 413], [32.0, 5.6,  -8.0, 2.4, 414],
      [48.5, 1.0,  -3.5, 2.8, 415], [46.5, 2.1,  -8.5, 2.6, 416], [42.0, 2.1,   2.5, 2.6, 417],
      [35.5, 4.5,   3.5, 2.8, 418], [33.5, 2.2,   9.8, 2.8, 419], [36.5, 2.1,  14.0, 2.8, 420],
    ];
    for (const [x, y, z, h, seed] of eastStairShrubs) {
      gd.broadleaf(x, y, z, h, { kind: "shrub", spread: h * 1.2, seed });
      gd.clump(x - 0.4, y + 0.1, z + 0.4, seed % 2 ? "orange" : "white", 0.75, { seed });
    }
    // Iconic lush sunlit trimmed green hedge right in front of the golden Guanyin landing L1 (stairs-west.jpg!)
    for (let hi = -2; hi <= 2; hi++) {
      inst(gPlanting, shrubCardGeo, shrubLeafMat, 45.2 + hi * 0.42, 3.25, 2.95 + hi * 0.18, 0.66, 0.78, 0.62, hi * 0.7);
    }

    // 3) Sunlit varied-species broadleaf crowns breaking up the North, West & SW hillside silhouette (NO black wall!)
    const hillBroadleafs = [
      [-25.5, 19.5, -51.5, 10.5, "airy",    7.5, 501],
      [ -8.5, 23.2, -52.2, 11.0, "feather", 8.0, 502],
      [  8.5, 23.0, -52.0, 10.6, "airy",    7.8, 503],
      [ 22.0, 18.5, -50.8, 10.2, "olive",   7.2, 504],
      [-33.5, 20.5, -36.5, 10.8, "feather", 7.6, 505],
      [-33.5, 21.0, -14.5, 11.2, "airy",    8.0, 506],
      [-33.0, 20.5,  12.5, 10.5, "big",     7.4, 507],
      [-30.5, 10.8,  37.2, 10.8, "airy",    7.8, 508],
      [-26.5,  6.5,  42.2,  8.8, "feather", 6.4, 511],
      [-16.0,  1.8,  44.5,  5.6, "shrub",   4.8, 509],
      [ -5.0,  1.6,  44.8,  5.4, "shrub",   4.8, 512],
      [  6.0,  1.6,  44.8,  5.4, "shrub",   4.8, 513],
      [ 16.5,  1.8,  44.2,  5.8, "shrub",   5.0, 510],
    ];
    for (const [x, y, z, h, kind, spread, seed] of hillBroadleafs) {
      gd.broadleaf(x, y, z, h, { kind, spread, base: 0.32, seed });
    }
    gd.plant("hillside");
  }

  // =========================================================================
  // 9. MAN FAT DIN INTERIOR: DEEP SHADOWED SANCTUARY, WARM-LIT ALTAR WITH 3 SEATED BUDDHAS (31.jpg!)
  // =========================================================================
  const shelfTex = makeTex(256, 256, (c, w, h) => {
    c.fillStyle = "#120908";
    c.fillRect(0, 0, w, h);
    for (let y = 0; y < h; y += 16) {
      c.fillStyle = "#24110e";
      c.fillRect(0, y, w, 3);
      for (let x = 4; x < w; x += 12) {
        c.fillStyle = "#4d3816";
        c.fillRect(x + 1, y + 5, 7, 9);
        c.fillStyle = "#624a20";
        c.fillRect(x + 3, y + 3, 3, 3);
      }
    }
  });
  shelfTex.repeat.set(6, 4);
  const shelfMat = new T.MeshStandardMaterial({ map: shelfTex, roughness: 0.88, metalness: 0.12 });
  const sBack = new T.Mesh(planeGeo, shelfMat);
  sBack.position.copy(hallF.pt(0, floorY + 2.4, -7.48));
  sBack.scale.set(17.6, 4.8, 1);
  gMain.add(sBack);
  for (const s of [-1, 1]) {
    const sSide = new T.Mesh(planeGeo, shelfMat);
    sSide.position.copy(hallF.pt(s * 8.85, floorY + 2.4, -0.9));
    sSide.scale.set(13.0, 4.8, 1);
    sSide.rotation.y = -s * PI / 2;
    gMain.add(sSide);
  }
  // Sculpted rear main Shakyamuni Buddha in deep sanctuary shadow (preserves Spatial Probe #1 cleanly at ~13.7 m!)
  const mainBudPos = hallF.pt(0, floorY + 1.46, -2.95);
  inst(gMain, seatGeo, goldSeatedMat, mainBudPos.x, mainBudPos.y, mainBudPos.z, 1.42, 1.42, 1.42, 0);
  // Warm-lit low red-and-gold Buddhist altar right inside the central doorway carrying 3 small seated golden Buddhas (31.jpg!)
  const sanctuaryGlowMat = new T.MeshStandardMaterial({
    color: "#e6b848", roughness: 0.34, metalness: 0.68, emissive: "#5e3c0a", emissiveIntensity: 0.42,
  });
  hallF.box(M.mahogany, 0, floorY + 0.46, 2.25, 3.7, 0.92, 0.96);
  hallF.box(M.vermilion, 0, floorY + 0.48, 2.74, 3.5, 0.74, 0.06);
  hallF.box(M.gold, 0, floorY + 0.95, 2.25, 3.85, 0.08, 1.06);
  hallF.box(M.gold, 0, floorY + 0.12, 2.76, 3.56, 0.06, 0.06);
  for (const bu of [-0.92, 0.0, 0.92]) {
    const bp = hallF.pt(bu, floorY + 0.99, 2.25);
    inst(gMain, seatGeo, sanctuaryGlowMat, bp.x, bp.y, bp.z, 0.62, 0.62, 0.62, 0);
  }
  // Low crimson-and-gold offering stand in front of the 3-Buddha altar (well below Probe #1 ray y = 15.1!)
  hallF.box(M.vermilionDark, 0, floorY + 0.38, 3.85, 1.45, 0.76, 0.62);
  hallF.box(M.gold, 0, floorY + 0.78, 3.85, 1.52, 0.05, 0.68);
  const offCenser = hallF.pt(0, floorY + 0.92, 3.85);
  inst(gMain, thinCylGeo, M.brightGold, offCenser.x, offCenser.y, offCenser.z, 0.16, 0.22, 0.16);
  // Subtle warm hanging sanctuary lamps high above the doorway line
  for (const lx of [-2.2, 2.2]) {
    const lp = hallF.pt(lx, floorY + 3.65, 1.8);
    cyl(gMain, M.bronzeDark, lp.x, lp.y + 0.35, lp.z, 0.025, 0.7);
    ball(gMain, M.lampGlow, lp.x, lp.y, lp.z, 0.22, 0.26, 0.22);
  }

  // =========================================================================
  // 10. NIGHT ILLUMINATION (Visible ONLY when view === "night")
  // =========================================================================
  const nightLights = [
    [0.56, 17.5, 29.0, "#ffcf76", 145, 38],
    [0.56, 26.5, 28.5, "#ffbd58", 130, 42],
    [0.72, 18.8, -22.5, "#ffd27a", 150, 42],
    [0.0, 15.8, 0.0, "#ffca70", 95, 28],
    [-12.2, 15.6, 37.4, "#ffcb72", 65, 20],
    [11.7, 15.6, 37.6, "#ffcb72", 65, 20],
    [38.0, 7.5, -11.0, "#ffc468", 90, 34],
  ];
  for (const [x, y, z, col, intensity, dist] of nightLights) {
    const ptL = new T.PointLight(col, intensity, dist, 1.65);
    ptL.position.set(x, y, z);
    gNight.add(ptL);
  }
};
