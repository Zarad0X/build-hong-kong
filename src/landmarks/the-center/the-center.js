// The Center (中環中心 · 99 Queen's Road Central, Hong Kong, 1998)
// Designed by Dennis Lau & Ng Chun Man Architects & Engineers (DLN).
// 73-storey, 346 m all-steel skyscraper (no reinforced concrete core), plan formed by two 45-deg rotated
// 42.7 m squares (OSM way/148228888, heading 33.55 deg so +Z faces Queen's Road Central plaza).
// Distant "map" stays lightweight (< 20k tris, < 35 draw calls, ZERO close/ dependencies);
// mapExterior & viewer mount all 5 Blender 5.2.6 sculpted assets, interior lobby, signage & night LEDs via close/details.js.
window.buildTheCenter = function(detail) {
  const T = window.THREE;
  const root = new T.Group();
  root.name = "the-center_root";
  const hk = window.makeHKFinishes(root, detail);
  const far = detail === "map";
  const atlas = detail === "mapExterior";

  const tower = new T.Group(); tower.name = "the-center_tower";
  const podium = new T.Group(); podium.name = "the-center_podium";
  const ground = new T.Group(); ground.name = "the-center_ground";
  const nightGroup = new T.Group(); nightGroup.name = "the-center_night_lights";
  nightGroup.visible = false;
  root.add(tower, podium, ground, nightGroup);

  // Core architectural dimensions (verified from OSM way/148228888, LandsD Z19 aerial, & Wikimedia photos)
  const HS = 21.35;       // Square B half-width (42.70 m x 42.70 m main steel tube)
  const TIP = 30.19;      // Square A 45-deg rotated diamond tip radius (21.35 * sqrt(2))
  const WING = 8.84;      // Protruding triangle half-width & outward projection (30.19 - 21.35)
  const Y_POD = 19.6;     // Top of G/F-5/F stainless mega-colonnade & X/K-brace podium
  const Y_CORB0 = 21.0;   // Apex of 45-deg inverted glass corbel pyramid (flush with lower louver belt)
  const Y_CORB1 = 30.0;   // Base of vertical protruding Square A triangular bays (flush with upper louver belt)
  const Y_B1_0 = 114.0, Y_B1_1 = 122.5;   // Mid-tower champagne-pewter mechanical/refuge louver belt (verified ref_00/02/04!)
  const Y_B2_0 = 232.0, Y_B2_1 = 239.5;   // Upper champagne-pewter mechanical louver belt (3 floors below Square A caps!)
  const Y_SQ_A_TOP = 250.0; // Top of Square A vertical shafts
  const Y_CAP_TOP = 258.6;  // Peak of Square A 45-deg sloping glass hipped roof caps
  const Y_SHAFT_TOP = 266.0;// Top main cornice of Square B vertical shaft
  const Y_ROOF_PIT = 292.0; // Base of 54.0 m steel lattice spire mast (CTBUH 292 m roof -> 346.0 m tip!)

  // =========================================================================
  // PROCEDURAL METRIC TEXTURES (close/viewer only; far uses matched base colors)
  // =========================================================================
  function makeCurtainTex() {
    if (far) return null;
    const t = hk.canvas(512, 512, (c, w, h) => {
      // 8 storeys vertically (64px/floor -> 3.70m), 8 glass bays horizontally (64px/bay -> 1.56m).
      // 2024-04, 2025-12 and 2022-08 photographs: one even silver-blue skin; the spandrel is only a
      // little paler than the vision glass, and every joint is a thin dark line.
      const rng = hk.rng(1998);
      c.fillStyle = "#84a3b1";
      c.fillRect(0, 0, w, h);
      for (let fy = 0; fy < 8; fy++) {
        const y0 = fy * 64;
        for (let bx = 0; bx < 8; bx++) {
          const v = rng(), u = rng();
          c.fillStyle = v < 0.33 ? "#7f9eac" : v < 0.66 ? "#84a3b1" : "#89a8b5";
          c.fillRect(bx * 64, y0 + 23, 64, 41);
          c.fillStyle = u < 0.5 ? "#a6bfca" : "#abc3cd";
          c.fillRect(bx * 64, y0, 64, 23);
        }
        c.fillStyle = "rgba(38, 54, 63, 0.62)";
        c.fillRect(0, y0 + 22, w, 2);
        c.fillRect(0, y0 + 62, w, 2);
        c.fillStyle = "rgba(38, 54, 63, 0.26)";
        c.fillRect(0, y0 + 11, w, 1);
      }
      c.fillStyle = "rgba(38, 54, 63, 0.5)";
      for (let bx = 0; bx < 8; bx++) c.fillRect(bx * 64, 0, 2, h);
    });
    t.wrapS = t.wrapT = T.RepeatWrapping;
    return t;
  }

  function makeLouverTex() {
    if (far) return null;
    const t = hk.canvas(256, 256, (c, w, h) => {
      // Cool grey-bronze metal intake louvres on the two podium belts (2022-08 and 2024-11 photographs:
      // dark pewter blades with a faint bronze cast, catching a pale line of sky on each lip)
      c.fillStyle = "#565a5e";
      c.fillRect(0, 0, w, h);
      for (let y = 0; y < h; y += 8) {
        c.fillStyle = "#a4a9ae";
        c.fillRect(0, y, w, 2);
        c.fillStyle = "#73787d";
        c.fillRect(0, y + 2, w, 2);
        c.fillStyle = "#404448";
        c.fillRect(0, y + 4, w, 4);
      }
      c.fillStyle = "rgba(150, 148, 146, 0.55)";
      for (let x = 0; x < w; x += 64) c.fillRect(x, 0, 3, h);
    });
    t.wrapS = t.wrapT = T.RepeatWrapping;
    return t;
  }

  function makeShaftLouverTex() {
    if (far) return null;
    const t = hk.canvas(256, 256, (c, w, h) => {
      // Grey-brown louvre blades of the shaft belts (2024-04 and 2025-12 photographs).
      c.fillStyle = "#8b847f";
      c.fillRect(0, 0, w, h);
      for (let y = 0; y < h; y += 16) {
        c.fillStyle = "#aca49e";
        c.fillRect(0, y, w, 4);
        c.fillStyle = "#5f5955";
        c.fillRect(0, y + 10, w, 6);
      }
      c.fillStyle = "rgba(60, 54, 50, 0.6)";
      for (let x = 0; x < w; x += 64) c.fillRect(x, 0, 2, h);
    });
    t.wrapS = t.wrapT = T.RepeatWrapping;
    return t;
  }

  function makeCrownSlopeTex() {
    if (far) return null;
    const t = hk.canvas(256, 256, (c, w, h) => {
      // Deep reflective blue-teal crown glazing with crisp silver horizontal light-channel ribs (crop_crown.jpg!)
      c.fillStyle = "#1b3647";
      c.fillRect(0, 0, w, h);
      const bands = 5;
      const step = h / bands;
      for (let i = 0; i < bands; i++) {
        const y = i * step;
        c.fillStyle = "#dce7ee";
        c.fillRect(0, y, w, 8);
        c.fillStyle = "#274c62";
        c.fillRect(0, y + 8, w, step - 12);
        c.fillStyle = "#122633";
        c.fillRect(0, y + step - 4, w, 4);
      }
      c.fillStyle = "rgba(190, 210, 222, 0.52)";
      for (let x = 0; x < w; x += 32) c.fillRect(x, 0, 2, h);
    });
    t.wrapS = t.wrapT = T.RepeatWrapping;
    return t;
  }

  function makePlazaTex() {
    if (far) return null;
    const t = hk.canvas(1024, 1024, (c, w, h) => {
      // Queen's Road Central plaza: warm mid-grey flamed granite in large slabs with hairline joints
      // (2022-01, 2022-08 and 2015-06 photographs). 1.2 m x 0.8 m slabs, 8 x 12 to the tile.
      c.fillStyle = "#5d5a55";
      c.fillRect(0, 0, w, h);
      const rng = hk.rng(99), sw = w / 8, sh = h / 12;
      for (let j = 0; j < 12; j++) for (let i = 0; i < 8; i++) {
        const d = (rng() - 0.5) * 17, e = (rng() - 0.5) * 4, x = i * sw + (j % 2) * sw / 2;
        c.fillStyle = `rgb(${134 + d + e},${129 + d},${121 + d - e})`;
        for (const at of [x, x - w]) c.fillRect(at + 0.8, j * sh + 0.8, sw - 1.6, sh - 1.6);
      }
      // Broad worn patches, then the fine grain of the stone.
      for (let k = 0; k < 70; k++) {
        const x = rng() * w, y = rng() * h, q = 30 + rng() * 90, dark = rng() < 0.55;
        const g = c.createRadialGradient(x, y, 0, x, y, q);
        g.addColorStop(0, dark ? "rgba(84,78,70,0.13)" : "rgba(200,194,184,0.10)");
        g.addColorStop(1, "rgba(128,122,114,0)");
        c.fillStyle = g; c.fillRect(x - q, y - q, q * 2, q * 2);
      }
      for (let i = 0; i < 26000; i++) {
        const k = rng() < 0.55 ? 88 + rng() * 30 : 154 + rng() * 24;
        c.fillStyle = `rgba(${k + 3},${k},${k - 5},0.22)`;
        c.fillRect(rng() * w, rng() * h, 1, 1);
      }
    });
    t.wrapS = t.wrapT = T.RepeatWrapping;
    t.repeat.set(1 / 9.6, 1 / 9.6); // shape UVs are in metres
    return t;
  }

  // A painted street panorama (sky, the Central skyline, a grey street) that polished stainless,
  // bronze, water and the lobby's polished stone reflect. Viewer only: the map's close exterior
  // relies on the satin shader, so zooming in on the map does not build an environment cube.
  let envTex = null;
  function env(intensity) {
    if (far || atlas) return {};
    envTex ??= hk.canvas(1024, 512, (c, w, h) => {
      const g = c.createLinearGradient(0, 0, 0, h);
      g.addColorStop(0, "#8fb2cc"); g.addColorStop(0.36, "#d8e3e8"); g.addColorStop(0.5, "#eef0ec");
      g.addColorStop(0.52, "#8c9294"); g.addColorStop(1, "#5d6062");
      c.fillStyle = g; c.fillRect(0, 0, w, h);
      const r = hk.rng(5099);
      for (let x = 0; x < w;) {
        const bw = 14 + r() * 46, top = h * (0.2 + r() * 0.26), k = 90 + r() * 90;
        c.fillStyle = `rgb(${k * 0.86},${k * 0.95},${k})`;
        c.fillRect(x, top, bw, h * 0.5 - top);
        c.fillStyle = "rgba(230,238,242,0.18)";
        for (let y = top + 3; y < h * 0.5; y += 5) c.fillRect(x + 1, y, bw - 2, 1);
        x += bw + 2;
      }
    });
    envTex.mapping = T.EquirectangularReflectionMapping;
    return { envMap: envTex, envMapIntensity: intensity };
  }

  // =========================================================================
  // MATERIALS
  // =========================================================================
  const curtainTex = makeCurtainTex();
  const louverTex = makeLouverTex();
  const shaftLouverTex = makeShaftLouverTex();
  const crownSlopeTex = makeCrownSlopeTex();
  const plazaTex = makePlazaTex();

  const curtainMat = new T.MeshStandardMaterial({
    color: far ? 0x9bb9c6 : 0xc3d6de,
    map: curtainTex,
    roughness: 0.24,
    metalness: far ? 0.08 : 0.16,
  });
  hk.glass("tc_curtain", curtainMat, 0.36, 346, 3.7);

  const bayCurtainMat = new T.MeshStandardMaterial({
    color: far ? 0xa6c3cf : 0xcbdde4,
    map: curtainTex,
    roughness: 0.22,
    metalness: far ? 0.08 : 0.16,
  });
  hk.glass("tc_bay_curtain", bayCurtainMat, 0.34, 346, 3.7);

  const crownGlassMat = new T.MeshStandardMaterial({
    color: far ? 0x7597a8 : 0xa5c3d4,
    map: crownSlopeTex,
    roughness: 0.18,
    metalness: 0.38,
  });
  hk.glass("tc_crown_glass", crownGlassMat, 0.34, 346, 2.2);

  const crownDrumGlassMat = new T.MeshStandardMaterial({
    color: far ? 0x4a6b7c : 0x254457,
    roughness: 0.16,
    metalness: 0.34,
  });
  hk.glass("tc_crown_drum", crownDrumGlassMat, 0.34, 346, 2.0);

  const louverMat = new T.MeshStandardMaterial({
    color: far ? 0x66686a : 0xbfc4c8,
    map: louverTex,
    roughness: 0.42,
    metalness: 0.3,
  });
  hk.satin(louverMat, 0.24);

  // Grey-brown louvres of the two shaft belts, darker than the glass around them.
  const shaftLouverMat = new T.MeshStandardMaterial({
    color: far ? 0x827f7c : 0xf4f0ee,
    map: shaftLouverTex,
    roughness: 0.5,
    metalness: 0.15,
  });
  hk.satin(shaftLouverMat, 0.22);

  // ---- Polished stainless ----
  // An environment map alone left the steel looking like white paint: flat panels mirror one spot of
  // an infinitely distant picture, and pale half-metal colours clip under the viewer lights. So the
  // close tiers trace the mirrored ray from each point to a street box 62 m out (paving, a row of
  // buildings of different heights and greys, the sky). Flat columns then carry building edges and a
  // skyline, and round ones the strong dark and bright streaks of the 2022 photographs.
  let STREET = `
    uniform mat4 hkLocal; uniform vec3 hkEye; uniform bool hkAtlas; uniform float hkStrength;
    float tcHash(vec2 p){vec3 a=fract(p.xyx*vec3(.1031,.103,.0973));a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
    float tcValue(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
      return mix(mix(tcHash(i),tcHash(i+vec2(1.,0.)),f.x),mix(tcHash(i+vec2(0.,1.)),tcHash(i+vec2(1.,1.)),f.x),f.y);}
    vec3 tcAxis(vec3 v){return normalize((hkLocal*vec4(v,0.)).xyz);}
    #define tcRay() tcAxis(isOrthographic?-vec3(viewMatrix[0][2],viewMatrix[1][2],viewMatrix[2][2]):normalize(hkWorld-(hkAtlas?hkEye:cameraPosition)))
    vec3 tcStreet(vec3 p,vec3 r){
      vec3 s=mix(vec3(.74,.80,.84),vec3(.25,.40,.58),smoothstep(0.,.8,r.y));
      s=mix(s,vec3(.95,.96,.97),.6*smoothstep(.45,.75,tcValue(r.xz*3./(.25+abs(r.y))+4.)));
      vec3 q=vec3(r.x==0.?1e-4:r.x,r.y,r.z==0.?1e-4:r.z);
      vec2 w=(62.*sign(q.xz)-p.xz)/q.xz;
      float t=min(w.x,w.y);
      vec3 h=p+q*t;
      if(h.y<0.){
        vec3 g=p-q*(p.y/min(q.y,-1e-4));
        return vec3(.25,.243,.232)*(.6+.7*tcValue(g.xz*.16))*TC_FLOOR;
      }
      float u=(w.x<w.y?h.z+300.:h.x+90.)*TC_SPAN;
      float id=floor(u),f=fract(u);
      float m=smoothstep(.86,1.,f);
      float a=mix(tcHash(vec2(id,3.)),tcHash(vec2(id+1.,3.)),m),b=mix(tcHash(vec2(id,11.)),tcHash(vec2(id+1.,11.)),m);
      float top=16.+58.*a*a;
      vec3 c=mix(vec3(.03,.035,.04),vec3(.42,.39,.36),b*b);
      c*=.75+.5*smoothstep(0.,top,h.y);
      // Soft edges: the cladding is rolled sheet, and hard ones would crawl on thin rods.
      c=mix(c,vec3(.055,.10,.035)*(.6+.9*tcValue(h.xz*.5+h.y)),(1.-smoothstep(4.,9.,h.y))*smoothstep(.35,.6,a));
      return mix(s,c,.92*(1.-smoothstep(top-2.,top+2.,h.y)));
    }`;
  // Rods and round columns squeeze the whole street into a few centimetres, so theirs has broader blocks.
  // Below eye height they mirror dark glass and doorways as well as paving: keep the streaks full height.
  const ROUND = STREET.replaceAll("TC_SPAN", ".03").replaceAll("TC_FLOOR", "(.45+1.25*smoothstep(.2,.8,tcValue(vec2(atan(q.x,q.z)*1.7+7.,1.))))");
  STREET = STREET.replaceAll("TC_SPAN", ".085").replaceAll("TC_FLOOR", "1.");
  // hk.satin carries the map's eye position in its uniforms; read it from there.
  const eyeUniform = (() => {
    if (far) return null;
    const probe = new T.MeshStandardMaterial();
    hk.satin(probe, 0);
    const s = { uniforms: {}, vertexShader: "", fragmentShader: "" };
    probe.onBeforeCompile(s);
    probe.dispose();
    return s.uniforms.hkEye;
  })();
  const streetUniforms = () => ({ hkEye: eyeUniform, hkAtlas: { value: atlas }, hkStrength: hk.strength });
  // Tower glass, close tiers: replaces the shared glass shader, whose painted skyline put a dark blue
  // lower half and stepped blocks on this tower. The photographs show the same pale sky from foot to
  // crown, with soft neighbours only near the street and a faint tilt from pane to pane.
  for (const m of far ? [] : [curtainMat, bayCurtainMat]) hk.shader(m, "tc-curtain-v1", `
    vec3 mn=tcAxis(inverseTransformDirection(normal,viewMatrix)),ray=tcRay();
    vec3 side=vec3(mn.z,0.,-mn.x);
    vec2 pane=floor(vec2(dot(hkPos,side)/1.56,hkPos.y/3.7));
    vec2 tilt=vec2(tcHash(pane),tcHash(pane+17.))-.5;
    vec3 r=reflect(ray,normalize(mn+(side*tilt.x+vec3(0.,tilt.y,0.))*.016));
    vec3 sky=mix(vec3(.34,.46,.51),vec3(.19,.32,.41),smoothstep(0.,.95,r.y));
    vec2 cp=r.xz*2.1/(.45+abs(r.y));
    float cloud=tcValue(cp+3.)*.62+tcValue(cp*2.7+9.)*.38;
    sky=mix(sky,vec3(.62,.69,.71),.62*smoothstep(.36,.7,cloud));
    sky=mix(vec3(.23,.345,.40),sky,smoothstep(-.5,.08,r.y));
    vec3 q=vec3(abs(r.x)<1e-4?1e-4:r.x,r.y,abs(r.z)<1e-4?1e-4:r.z);
    vec2 w=(80.*sign(q.xz)-hkPos.xz)/q.xz;
    vec3 h=hkPos+q*min(w.x,w.y);
    float u=(w.x<w.y?h.z+300.:h.x+90.)*.036,id=floor(u),k=smoothstep(.72,1.,fract(u));
    float a=mix(tcHash(vec2(id,3.)),tcHash(vec2(id+1.,3.)),k),top=14.+62.*a*a;
    vec3 town=mix(vec3(.045,.085,.115),vec3(.16,.20,.215),mix(tcHash(vec2(id,8.)),tcHash(vec2(id+1.,8.)),k))*(.93+.07*smoothstep(-.3,.3,sin(h.y*1.9)));
    sky=mix(sky,town,.46*(1.-smoothstep(top-5.,top+5.,h.y))*smoothstep(-.55,-.05,r.y)*(1.-smoothstep(45.,105.,hkPos.y)));
    float fres=pow(1.-abs(dot(mn,ray)),3.);
    // The joints and spandrels of the texture stay legible through the reflection.
    float grid=.62+.38*smoothstep(.02,.42,dot(diffuseColor.rgb,vec3(.33)));
    outgoingLight=mix(outgoingLight,sky*grid,clamp((.56+.3*fres)*hkStrength,0.,.9));
  `, streetUniforms(), STREET);
  // tint: reflectance; wobble: hand-dressed sheet that bends reflections; dots: pressed cladding,
  // "column" (thirds and 1.8 m courses) or "brace" (joints square to the K-braces).
  function mirror(material, { tint = [0.62, 0.61, 0.6], wobble = 0, dots = "", gloss = 1 } = {}) {
    if (far) return;
    const key = ["tc-mirror", dots, wobble > 0 ? 1 : 0].join("-");
    hk.shader(material, key, `
      vec3 mn=tcAxis(inverseTransformDirection(normal,viewMatrix));
      vec3 ray=tcRay();
      vec3 an=abs(mn);
      ${wobble > 0 ? `
      vec3 wp=hkPos*vec3(2.6,.9,2.6);
      mn=normalize(mn+tcWobble*(vec3(tcValue(wp.xy+wp.z),tcValue(wp.zy+7.3),tcValue(wp.xz+wp.y+3.1))-.5));` : ""}
      ${dots ? `
      float lat=an.x>an.z?hkPos.z:hkPos.x;
      vec2 fp=vec2(lat,hkPos.y);
      vec3 tx=an.x>an.z?vec3(0.,0.,1.):vec3(1.,0.,0.);
      float fw=max(length(fwidth(fp)),1e-4);
      // Raised pads 45 mm apart. Past the pixel size they only blur the reflection.
      vec2 c=fract(fp/.045)-.5;
      vec2 edge=step(.17,hkPos.y)*sign(c)*smoothstep(.12,.24,abs(c))*(1.-smoothstep(.34,.46,abs(c)));
      float near=1.-smoothstep(.007,.026,fw);
      vec3 dn=normalize(mn+(tx*edge.x+vec3(0.,1.,0.)*edge.y*.45)*.42*near);
      vec3 rr=reflect(ray,dn);
      vec3 mir=tcStreet(hkPos,rr)*.52;
      mir+=.12*(tcStreet(hkPos,reflect(ray,normalize(mn+tx*.08)))+tcStreet(hkPos,reflect(ray,normalize(mn-tx*.08)))
        +tcStreet(hkPos,reflect(ray,normalize(mn+vec3(0.,.08,0.))))+tcStreet(hkPos,reflect(ray,normalize(mn-vec3(0.,.08,0.)))));
      mir=mix(vec3(.38,.365,.35),mir,.88+near*.45);
      mir=max(mir,vec3(.05))*(1.+near*.34);
      mir*=1.-near*(.62*smoothstep(.27,.44,max(abs(c.x),abs(c.y)))*step(.17,hkPos.y));
      ${dots === "column" ? `
      float al=abs(lat);al-=al>14.5?20.25:8.7;
      vec2 jd=vec2(abs(abs(al)-.37),abs(fract(hkPos.y/1.8+.5)-.5)*1.8);
      mir*=.97+.06*tcHash(vec2(floor(hkPos.y/1.8),floor((al+.37)/.74)+floor(lat*.1)));` : `
      vec2 bq=vec2(abs(lat)-9.6,abs(hkPos.y-9.8));
      // The level sill beam under the braces is jointed straight across.
      float along=hkPos.y<1.3?abs(lat)-9.6:dot(bq,vec2(.74,.67));
      vec2 jd=vec2(abs(fract(along/2.2)-.5)*2.2,9.);
      mir*=.96+.08*tcHash(vec2(floor(along/2.2+.5),7.+floor(hkPos.y*.1)));`}
      float joint=max(1.-smoothstep(.007,.012+fw,jd.x),1.-smoothstep(.007,.012+fw,jd.y));
      mir*=1.-.7*joint*.02/(.02+fw);` : `
      vec3 mir=tcStreet(hkPos,reflect(ray,mn));`}
      // On thin rods the reflection turns inside one pixel: settle on its average.
      mir=mix(mir,vec3(.30,.31,.32)*(.7+.5*mn.y),clamp(length(fwidth(mn))*2.4-.2,0.,1.));
      float fres=pow(1.-abs(dot(mn,ray)),4.);
      outgoingLight=mir*mix(tcTint,vec3(.95),fres)*tcGloss*hkStrength+outgoingLight*.22;
    `, { ...streetUniforms(), tcTint: { value: new T.Color(...tint) }, tcWobble: { value: wobble }, tcGloss: { value: gloss } },
    (dots || wobble ? STREET : ROUND) + "uniform vec3 tcTint;uniform float tcWobble,tcGloss;");
  }
  const steelMat = new T.MeshStandardMaterial({ color: far ? 0xaeb2b4 : 0x8f9294, roughness: 0.3, metalness: far ? 0.45 : 0.9 });
  mirror(steelMat, { tint: [0.56, 0.55, 0.54] });
  // Round columns of the glass hall (2022-08-06, inside): almost a mirror. Seen on a tight curve the
  // surroundings shrink to hard upright streaks, near black and near white, with the planting as bent
  // green bands below the eaves on the garden side.
  const columnMat = new T.MeshStandardMaterial({ color: 0x8f9294, roughness: 0.2, metalness: 0.9 });
  if (!far) hk.shader(columnMat, "tc-hall-column-v6", `
    vec3 mn=tcAxis(inverseTransformDirection(normal,viewMatrix)),ray=tcRay();
    // The columns are 12-sided meshes: take the true round normal from the nearest column's axis.
    float ca=atan(hkPos.z,hkPos.x);
    if(ca<2.03)ca+=6.283185;
    float ck=floor((ca-2.1293)/.184508+.5)*.184508+2.1293;
    vec2 off=hkPos.xz-32.8*vec2(cos(ck),sin(ck));
    bool column=length(off)<.42&&hkPos.y<9.4&&abs(mn.y)<.5;
    if(column)mn=normalize(vec3(off.x,mn.y*length(off),off.y));
    // Rolled in 2.2 m courses: each is very slightly out of true, so streaks shift at the joints.
    float course=floor(hkPos.y/2.2),bend=(tcValue(vec2(hkPos.y*.55,course))-.5)*.10+(tcHash(vec2(course,floor(hkPos.x)))-.5)*.05;
    vec3 r=reflect(ray,normalize(mn+vec3(bend,0.,-bend)));
    float az=atan(r.x,r.z),e=r.y/max(length(r.xz),.05);
    // Soft broad fields of sky, pavement and dark street, and only a few narrow bright glints: the
    // widths follow the surroundings, so the stripes are uneven and fade into one another.
    float a=tcValue(vec2(az*1.0,2.)),b=tcValue(vec2(az*2.3,9.)),d=tcValue(vec2(az*5.1,5.));
    float tone=a*.55+b*.45;
    vec3 c=mix(vec3(.055,.058,.056),vec3(.21,.205,.19),smoothstep(.22,.55,tone));
    c=mix(c,vec3(.44,.45,.44),smoothstep(.48,.74,tone));
    c+=vec3(.62,.65,.66)*smoothstep(.62,.95,d)*smoothstep(.35,.7,a);
    c=mix(c,vec3(.03,.032,.03),.75*smoothstep(.62,.86,tcValue(vec2(az*1.7+3.,17.))));
    // Garden: outward rays meet leaves up to the eaves, edges bowed by the curve of the metal.
    float outw=dot(normalize(r.xz),normalize(hkPos.xz)),leaf=tcValue(vec2(az*14.,hkPos.y*5.))*tcValue(vec2(az*6.,hkPos.y*1.6));
    float bow=hkPos.y+e*7.+1.6*outw+1.2*tcValue(vec2(az*4.,hkPos.y*.4));
    c=mix(c,mix(vec3(.018,.035,.008),vec3(.24,.36,.07),smoothstep(.12,.55,leaf)),smoothstep(.05,.3,outw)*(1.-smoothstep(5.6,6.6,bow))*smoothstep(.36,.5,tcValue(vec2(az*3.+1.,hkPos.y*.25)))*step(hkPos.x,8.));
    // Floor: dark polished stone at the foot.
    c=mix(c,vec3(.03,.035,.035),(1.-smoothstep(-.9,-.35,e))*.7);
    // Level tubes and struts mirror the bright sky and floor along their whole length.
    if(!column)c=c*.55+vec3(.15,.152,.15)*(.55+.9*smoothstep(-.6,.8,mn.y));
    float j=column?abs(fract(hkPos.y/2.2+.5)-.5)*2.2:1.;
    c*=1.-.6*(1.-smoothstep(.004,.012+fwidth(hkPos.y),j));
    c=mix(c,vec3(.16,.165,.16),clamp(length(fwidth(mn))*1.4-.35,0.,1.));
    outgoingLight=c*mix(vec3(.86,.85,.82),vec3(1.),pow(1.-abs(dot(mn,ray)),4.))*mix(.25,1.,hkStrength)+outgoingLight*.04;
  `, streetUniforms(), STREET);
  // Warped polished sheet of the entrance fascias and canopy lips (2022-08 photograph).
  const sheetMat = new T.MeshStandardMaterial({ color: 0x8f9294, roughness: 0.3, metalness: 0.9 });
  mirror(sheetMat, { wobble: 0.42, tint: [0.62, 0.6, 0.58] });
  // Pressed-dot cladding of the mega-columns and the K-braces: warm mid-grey, blurred reflections.
  const dimpledSteelMat = new T.MeshStandardMaterial({ color: far ? 0xa8a5a2 : 0x96928e, roughness: 0.4, metalness: far ? 0.4 : 0.85 });
  mirror(dimpledSteelMat, { dots: "column", tint: [0.58, 0.555, 0.533] });
  const braceMat = new T.MeshStandardMaterial({ color: 0x96928e, roughness: 0.4, metalness: 0.85 });
  mirror(braceMat, { dots: "brace", tint: [0.43, 0.405, 0.385] });

  const spireMat = new T.MeshStandardMaterial({
    color: 0xe6ebef,
    roughness: 0.34,
    metalness: 0.52,
  });
  hk.satin(spireMat, 0.30);

  const darkTrimMat = new T.MeshStandardMaterial({
    color: 0x3a434a,
    roughness: 0.48,
    metalness: 0.45,
  });

  // Thin grey edge trim of the shaft and its belts (2022-08 and 2025-12 photographs).
  const edgeTrimMat = new T.MeshStandardMaterial({ color: 0x858e94, roughness: 0.42, metalness: 0.3 });
  hk.satin(edgeTrimMat, 0.2);

  // The inverted corbels are flat black mirror glass (2022-08 photograph).
  const corbelGlassMat = new T.MeshStandardMaterial({
    color: far ? 0x20282d : 0x0d1012,
    roughness: 0.18,
    metalness: 0.2,
  });
  // Registered under its facade name in every tier: the map swaps the distant corbels to this
  // material by name when the close exterior loads.
  hk.glass("tc_corbel", corbelGlassMat, 0.34, 40, 1.5);
  if (!far) {
    // Close: replaces the glass shader. Each facet mirrors the street: a dark facade on one side, a
    // pale one with rows of windows on the other, bent a little within each pane. Hairline joints run
    // level and parallel to the wall edge; two zones at the tip and mid-height are black louvres.
    hk.shader(corbelGlassMat, "tc-corbel-mirror-v2", `
      vec3 mn=tcAxis(inverseTransformDirection(normal,viewMatrix)),ray=tcRay();
      vec3 l=abs(hkPos);
      float up=hkPos.y-21.,off=max(l.x,l.z)-21.35;
      vec2 g=vec2(off/1.473,up/1.125),pane=floor(g),f=fract(g)-.5;
      vec3 side=normalize(cross(mn,vec3(0.,1.,0.)));
      vec2 warp=(vec2(tcHash(pane),tcHash(pane+5.))-.5)*.008+vec2(f.x*abs(f.x),f.y*abs(f.y))*.035;
      vec3 r=reflect(ray,normalize(mn+side*warp.x+vec3(0.,warp.y,0.)));
      vec3 q=vec3(abs(r.x)<1e-4?1e-4:r.x,r.y,abs(r.z)<1e-4?1e-4:r.z);
      vec2 w=(46.*sign(q.xz)-hkPos.xz)/q.xz;
      vec3 h=hkPos+q*min(w.x,w.y);
      float u=(w.x<w.y?h.z:h.x)+200.;
      float pale=step(.5,fract(dot(sign(q.xz),w.x<w.y?vec2(.5,0.):vec2(0.,.5))*.5+.25))*.75+.25*tcHash(vec2(floor(u/17.),2.));
      vec2 fw=max(fwidth(vec2(u,h.y)),vec2(.001));
      vec2 b=abs(fract(vec2(u/7.4,h.y/3.4))-.5);
      vec2 e=fw/vec2(7.4,3.4)+.012;
      float win=(1.-smoothstep(.42-e.x,.42+e.x,b.x))*(1.-smoothstep(.25-e.y,.25+e.y,b.y));
      vec3 wall=mix(vec3(.010,.011,.012),vec3(.125,.137,.142),pale)*(.45+1.1*tcValue(vec2(u*.13,h.y*.1)));
      vec3 see=mix(wall,vec3(.012,.013,.015),win*.9);
      // A pale edge on the ledge of every other floor, bent by the glass.
      see+=vec3(.085,.082,.07)*(1.-smoothstep(.04,.04+e.y,abs(fract(h.y/6.6)-.5)))*(1.-pale);
      see=mix(see,vec3(.05,.05,.048)*(.7+.6*tcValue(h.xz*.2)),1.-smoothstep(-2.5,-.5,h.y));
      see=mix(see,vec3(.20,.23,.25),smoothstep(44.,60.,h.y));
      float fres=pow(1.-abs(dot(mn,ray)),4.);
      vec3 c=see*(.62+.6*fres);
      float zone=max(1.-smoothstep(1.86,1.9,up),smoothstep(4.46,4.5,up)*(1.-smoothstep(6.71,6.75,up))*(1.-(1.-smoothstep(.05,.07,abs(up-5.625)))));
      float bl=fract(up/.15),bw=clamp(fwidth(up)/.15,0.,1.);
      vec3 slat=mix(mix(vec3(.012),vec3(.10,.105,.108),smoothstep(.45,.6,bl)*(1.-smoothstep(.9,1.,bl))),vec3(.045,.047,.049),smoothstep(.35,.9,bw));
      c=mix(c,slat+see*.12,zone*.85);
      vec2 jw=max(fwidth(vec2(off,up)),vec2(.0005));
      vec2 jd=vec2(abs(f.x+sign(-f.x)*.5)*1.473,abs(f.y+sign(-f.y)*.5)*1.125);
      vec2 jl=(1.-smoothstep(vec2(.008),vec2(.012)+jw,jd))*.02/(.02+jw);
      c+=vec3(.05,.052,.054)*max(jl.x,jl.y);
      // The slim steel edge frame stands proud of the facets.
      outgoingLight=mix(outgoingLight,c*mix(.3,1.,hkStrength)+outgoingLight*.5,1.);
    `, streetUniforms(), STREET);
  }

  const lobbyGlassMat = new T.MeshStandardMaterial({
    color: far ? 0x6d8590 : 0xd5dde0,
    roughness: 0.06,
    metalness: 0.1,
    transparent: !far,
    opacity: far ? 1.0 : 0.16,
    depthWrite: far,
    side: T.DoubleSide,
  });
  hk.glass("tc_lobby_glass", lobbyGlassMat, 0.18, 22, 2.4);

  // The tall window over the Queen's Road porch reads dark from the plaza and mirrors the street.
  const porchGlassMat = new T.MeshStandardMaterial({
    color: far ? 0x3b4650 : 0x171c20,
    roughness: 0.06,
    metalness: 0.2,
    transparent: !far,
    opacity: far ? 1.0 : 0.92,
    side: T.DoubleSide,
  });
  hk.glass("tc_porch_glass", porchGlassMat, 0.3, 60, 1.7);
  if (!far) {
    // Close: neutral dark glass that mirrors the same street as the steel around it.
    hk.shader(porchGlassMat, "tc-porch-glass-v1", `
      vec3 gn=tcAxis(inverseTransformDirection(normal,viewMatrix)),gray=tcRay();
      if(dot(gn,gray)>0.)gn=-gn;
      vec2 pane=floor(vec2(hkPos.x+hkPos.z,hkPos.y)/vec2(1.9,1.5));
      gn=normalize(gn+.012*vec3(tcHash(pane)-.5,tcHash(pane+7.)-.5,tcHash(pane+13.)-.5));
      vec3 seen=tcStreet(hkPos,reflect(gray,gn));
      float fz=pow(1.-abs(dot(gn,gray)),4.);
      outgoingLight=outgoingLight*.55+seen*vec3(.93,.97,1.)*(.24+.6*fz)*hkStrength;
    `, streetUniforms(), STREET);
  }

  const rotundaGlassMat = new T.MeshStandardMaterial({
    color: far ? 0x7b939c : 0xd8e0e2,
    roughness: 0.06,
    metalness: 0.1,
    transparent: !far,
    opacity: far ? 1.0 : 0.18,
    depthWrite: far,
    side: T.DoubleSide,
  });
  hk.glass("tc_rotunda_glass", rotundaGlassMat, 0.16, 12, 2.0);
  // Close: pale blue-green panes that mirror the street more as the view gets flatter, with the pane
  // joints on the cable trusses, four to a bay (2022-01 and 2022-08 photographs).
  if (!far) hk.shader(rotundaGlassMat, "tc-hall-glass-v1", `
    vec3 gn=tcAxis(inverseTransformDirection(normal,viewMatrix)),gray=tcRay();
    if(dot(gn,gray)>0.)gn=-gn;
    float ga=atan(hkPos.z,hkPos.x);
    if(ga<2.03)ga+=6.283185;
    vec2 gp=vec2((ga-2.1293)/.0369016,hkPos.y/1.8),gc=floor(gp);
    gn=normalize(gn+.014*vec3(tcHash(gc)-.5,tcHash(gc+7.)-.5,tcHash(gc+13.)-.5));
    vec3 seen=tcStreet(hkPos,reflect(gray,gn));
    float fz=pow(1.-abs(dot(gn,gray)),3.);
    bool wall=length(hkPos.xz)>33.&&hkPos.y<9.5;
    vec2 gd=(.5-abs(fract(gp)-.5))*vec2(1.226,1.8),gw=max(fwidth(gp)*vec2(1.226,1.8),vec2(1e-4));
    float seam=wall?max(1.-smoothstep(.006,.012+gw.x,gd.x),0.)*.012/(.012+gw.x*.5):0.;
    float mirrorPart=.12+.7*fz;
    diffuseColor.a=clamp((wall?.17:.34)+.55*fz+.4*seam,0.,.9);
    outgoingLight=(mix(vec3(.20,.47,.44),seen*vec3(.84,1.02,1.),mirrorPart)*(1.-.6*seam))*mix(.25,1.,hkStrength)+totalEmissiveRadiance;
  `, streetUniforms(), STREET);

  const plazaMat = new T.MeshStandardMaterial({
    color: far ? 0x78736b : 0xffffff,
    map: plazaTex,
    roughness: 0.82,
    metalness: 0.04,
  });

  const darkGraniteMat = new T.MeshStandardMaterial({
    color: 0x384042,
    roughness: 0.52,
    metalness: 0.14,
  });
  hk.masonry(darkGraniteMat, 1.2, 0.6, 1);

  const lightGraniteMat = new T.MeshStandardMaterial({
    color: 0xc9ccc8,
    roughness: 0.72,
    metalness: 0.04,
  });
  hk.masonry(lightGraniteMat, 1.4, 0.7, 1);

  const waterMat = new T.MeshStandardMaterial({
    color: 0x26595b,
    roughness: 0.08,
    metalness: 0.35,
  });

  const lawnMat = new T.MeshStandardMaterial({ color: 0x567f3a, roughness: 0.90 });
  const bushMat = new T.MeshStandardMaterial({ color: 0x3a642e, roughness: 0.86 });
  const dayGlassMats = [curtainMat, bayCurtainMat, crownGlassMat, crownDrumGlassMat, corbelGlassMat, lobbyGlassMat, porchGlassMat, rotundaGlassMat];

  // =========================================================================
  // HELPER: UV-SCALED BOX & EXTRUDED FRUSTUM / HIPPED PYRAMID GEOMETRY
  // =========================================================================
  function uvBox(w, h, d, uScale, vScale) {
    const g = new T.BoxGeometry(w, h, d);
    const uv = g.attributes.uv;
    const norm = g.attributes.normal;
    const pos = g.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const nx = Math.abs(norm.getX(i)), ny = Math.abs(norm.getY(i));
      const x = pos.getX(i), y = pos.getY(i), z = pos.getZ(i);
      if (ny > 0.5) {
        uv.setXY(i, x / uScale, z / uScale);
      } else if (nx > 0.5) {
        uv.setXY(i, z / uScale, y / vScale);
      } else {
        uv.setXY(i, x / uScale, y / vScale);
      }
    }
    uv.needsUpdate = true;
    return g;
  }

  // Create a 4-sided truncated square pyramid frustum (half-width r0 at y=0 to r1 at y=h) with metric UVs
  function makeFrustum(r0, r1, h, uRepeat = 3.0, vRepeat = 1.0) {
    const pos = [], uv = [], idx = [];
    const c0 = [[-r0, 0, r0], [r0, 0, r0], [r0, 0, -r0], [-r0, 0, -r0]];
    const c1 = [[-r1, h, r1], [r1, h, r1], [r1, h, -r1], [-r1, h, -r1]];
    for (let s = 0; s < 4; s++) {
      const sn = (s + 1) % 4;
      const base = pos.length / 3;
      pos.push(...c0[s], ...c0[sn], ...c1[sn], ...c1[s]);
      const sideW = r0 * 2;
      const ur = sideW / (uRepeat * 4);
      uv.push(0, 0, ur, 0, ur * (r1 / r0), vRepeat, 0, vRepeat);
      idx.push(base, base + 1, base + 2, base, base + 2, base + 3);
    }
    const g = new T.BufferGeometry();
    g.setAttribute("position", new T.Float32BufferAttribute(pos, 3));
    g.setAttribute("uv", new T.Float32BufferAttribute(uv, 2));
    g.setIndex(idx);
    g.computeVertexNormals();
    return g;
  }

  // Create one protruding 45-deg triangular prism segment (facing +Z, apex at z = +WING, base at z = 0, x in [-WING..+WING])
  function makeTriBayGeo(h, uTile = 12.5, vTile = 29.6) {
    const pos = [], uv = [], idx = [];
    // Left angled face: (-WING, 0, 0) -> (0, 0, WING) -> (0, h, WING) -> (-WING, h, 0)
    // Right angled face: (0, 0, WING) -> (+WING, 0, 0) -> (+WING, h, 0) -> (0, h, WING)
    const faceLen = WING * Math.SQRT2; // 12.50 m
    const uMax = faceLen / uTile;
    const vMax = h / vTile;
    const faces = [
      [[-WING, 0, 0], [0, 0, WING], [0, h, WING], [-WING, h, 0]],
      [[0, 0, WING], [WING, 0, 0], [WING, h, 0], [0, h, WING]],
    ];
    for (const f of faces) {
      const b = pos.length / 3;
      for (const p of f) pos.push(...p);
      uv.push(0, 0, uMax, 0, uMax, vMax, 0, vMax);
      idx.push(b, b + 1, b + 2, b, b + 2, b + 3);
    }
    const g = new T.BufferGeometry();
    g.setAttribute("position", new T.Float32BufferAttribute(pos, 3));
    g.setAttribute("uv", new T.Float32BufferAttribute(uv, 2));
    g.setIndex(idx);
    g.computeVertexNormals();
    return g;
  }

  // Create one 45-deg hipped triangular glass cap (base z=0..WING, x=-WING..+WING, rising to ridge apex at (0, h, 0)!)
  function makeTriCapGeo(h, inverted = false) {
    const pos = [], uv = [], idx = [];
    // Left facet: (-WING, 0, 0), (0, 0, WING), (0, h, 0)
    // Right facet: (0, 0, WING), (WING, 0, 0), (0, h, 0)
    const yBase = inverted ? h : 0;
    const yTip = inverted ? 0 : h;
    if (!inverted) {
      pos.push(-WING, yBase, 0,  0, yBase, WING,  0, yTip, 0);
      uv.push(0, 0, 1, 0, 0.5, 1);
      idx.push(0, 1, 2);
      pos.push(0, yBase, WING,  WING, yBase, 0,  0, yTip, 0);
      uv.push(0, 0, 1, 0, 0.5, 1);
      idx.push(3, 4, 5);
    } else {
      pos.push(-WING, yBase, 0,  0, yTip, 0,  0, yBase, WING);
      uv.push(0, 1, 0.5, 0, 1, 1);
      idx.push(0, 1, 2);
      pos.push(0, yBase, WING,  0, yTip, 0,  WING, yBase, 0);
      uv.push(0, 1, 0.5, 0, 1, 1);
      idx.push(3, 4, 5);
    }
    const g = new T.BufferGeometry();
    g.setAttribute("position", new T.Float32BufferAttribute(pos, 3));
    g.setAttribute("uv", new T.Float32BufferAttribute(uv, 2));
    g.setIndex(idx);
    g.computeVertexNormals();
    return g;
  }

  // =========================================================================
  // 1. MAIN TOWER SHAFT — SQUARE B (42.7 x 42.7 m, y = 19.6 .. 266.0 m)
  // Verified from ref_00_ruler.jpg, ref_02.jpg, ref_04.jpg: base double transfer louvers + 2 shaft belts!
  // =========================================================================
  // Each shaft belt is two louvre strips with a row of glass between them (2024-04, 2025-12).
  const beltSegs = (y0, y1, strip, glass) => [
    [y0, y0 + strip, shaftLouverMat, 6.0, 4.0], [y0 + strip, y1 - strip, glass, 12.5, 29.6], [y1 - strip, y1, shaftLouverMat, 6.0, 4.0]];
  const sqBSegments = [
    [Y_POD,    21.0, curtainMat,     12.5, 29.6],
    [21.0,     24.0, louverMat,       6.0,  3.2], // Lower podium mechanical louver band (corbel tip meets y=21.0!)
    [24.0,     27.5, curtainMat,     12.5, 29.6], // Transfer glazed band flanking widening corbel
    [27.5,     30.2, louverMat,       6.0,  3.2], // Upper podium mechanical louver band (corbel top meets y=30.0!)
    [30.2,   Y_B1_0, curtainMat,     12.5, 29.6], // Lower unbroken office shaft (~23 storeys)
    ...beltSegs(Y_B1_0, Y_B1_1, 2.9, curtainMat),
    [Y_B1_1, Y_B2_0, curtainMat,     12.5, 29.6], // Long unbroken upper-mid office shaft (~29 storeys!)
    ...beltSegs(Y_B2_0, Y_B2_1, 2.6, curtainMat),
    [Y_B2_1, Y_SHAFT_TOP, curtainMat, 12.5, 29.6],// Top shaft rising past Square A caps to main cornice 266 m!
  ];
  for (const [y0, y1, mat, us, vs] of sqBSegments) {
    const h = y1 - y0;
    const m = new T.Mesh(uvBox(HS * 2, h, HS * 2, us, vs), mat);
    m.position.y = y0 + h * 0.5;
    m.castShadow = m.receiveShadow = true;
    tower.add(m);
  }
  // Slim grey trims at the podium belts; the shaft belts sit flush in the glass. Top cornice of the shaft.
  const _d = new T.Object3D();
  const corniceYs = [Y_POD, 21.0, 24.0, 27.5, 30.2, Y_SHAFT_TOP];
  const sqCorniceGeo = new T.BoxGeometry(HS * 2 + 0.12, 0.14, HS * 2 + 0.12);
  const sqCorniceInst = new T.InstancedMesh(sqCorniceGeo, edgeTrimMat, corniceYs.length);
  corniceYs.forEach((cy, i) => {
    _d.position.set(0, cy, 0);
    _d.rotation.set(0, 0, 0);
    _d.scale.set(1, cy === Y_SHAFT_TOP ? 2.6 : 1, 1);
    _d.updateMatrix();
    sqCorniceInst.setMatrixAt(i, _d.matrix);
  });
  sqCorniceInst.instanceMatrix.needsUpdate = true;
  tower.add(sqCorniceInst);

  // Thin corner trims on all 4 corners of Square B (y = 19.6 .. 266.0 m)
  const sqCornerGeo = new T.BoxGeometry(0.2, Y_SHAFT_TOP - Y_POD, 0.2);
  const sqCornerInst = new T.InstancedMesh(sqCornerGeo, edgeTrimMat, 4);
  let ci = 0;
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
    _d.position.set(sx * (HS - 0.04), (Y_POD + Y_SHAFT_TOP) * 0.5, sz * (HS - 0.04));
    _d.rotation.set(0, 0, 0);
    _d.scale.set(1, 1, 1);
    _d.updateMatrix();
    sqCornerInst.setMatrixAt(ci++, _d.matrix);
  }
  sqCornerInst.instanceMatrix.needsUpdate = true;
  tower.add(sqCornerInst);

  // =========================================================================
  // 2. FOUR PROTRUDING 45-DEG DIAMOND BAYS — SQUARE A (y = 21.0 .. 258.6 m)
  // Mount symmetrically on +Z (QRC), +X (Jubilee), -Z (Des Voeux), -X (Wing On)
  // =========================================================================
  const baySegs = [
    [Y_CORB1, Y_B1_0,     bayCurtainMat,  12.5, 29.6],
    ...beltSegs(Y_B1_0, Y_B1_1, 2.9, bayCurtainMat),
    [Y_B1_1,  Y_B2_0,     bayCurtainMat,  12.5, 29.6],
    ...beltSegs(Y_B2_0, Y_B2_1, 2.6, bayCurtainMat),
    [Y_B2_1,  Y_SQ_A_TOP, bayCurtainMat,  12.5, 29.6],
  ];
  const bayAngles = [0, Math.PI * 0.5, Math.PI, -Math.PI * 0.5];

  for (const [y0, y1, mat, us, vs] of baySegs) {
    const geo = makeTriBayGeo(y1 - y0, us, vs);
    const inst = new T.InstancedMesh(geo, mat, 4);
    bayAngles.forEach((ang, k) => {
      _d.position.set(Math.sin(ang) * HS, y0, Math.cos(ang) * HS);
      _d.rotation.set(0, ang, 0);
      _d.scale.set(1, 1, 1);
      _d.updateMatrix();
      inst.setMatrixAt(k, _d.matrix);
    });
    inst.instanceMatrix.needsUpdate = true;
    inst.castShadow = inst.receiveShadow = true;
    tower.add(inst);
  }

  // 45-deg sloping glass hipped roof caps topping all 4 protruding Square A bays (y = 247.0 .. 255.8 m)
  const capGeo = makeTriCapGeo(Y_CAP_TOP - Y_SQ_A_TOP, false);
  const capInst = new T.InstancedMesh(capGeo, crownGlassMat, 4);
  bayAngles.forEach((ang, k) => {
    _d.position.set(Math.sin(ang) * HS, Y_SQ_A_TOP, Math.cos(ang) * HS);
    _d.rotation.set(0, ang, 0);
    _d.scale.set(1, 1, 1);
    _d.updateMatrix();
    capInst.setMatrixAt(k, _d.matrix);
  });
  capInst.instanceMatrix.needsUpdate = true;
  capInst.castShadow = capInst.receiveShadow = true;
  tower.add(capInst);

  // Vertical sharp nose spine & cornice ribs on the 4 protruding bays
  const noseGeo = new T.BoxGeometry(0.18, Y_SQ_A_TOP - Y_CORB1, 0.18);
  const noseInst = new T.InstancedMesh(noseGeo, edgeTrimMat, 4);
  bayAngles.forEach((ang, k) => {
    _d.position.set(Math.sin(ang) * (TIP - 0.08), (Y_CORB1 + Y_SQ_A_TOP) * 0.5, Math.cos(ang) * (TIP - 0.08));
    _d.rotation.set(0, ang + Math.PI * 0.25, 0);
    _d.scale.set(1, 1, 1);
    _d.updateMatrix();
    noseInst.setMatrixAt(k, _d.matrix);
  });
  noseInst.instanceMatrix.needsUpdate = true;
  tower.add(noseInst);

  // Far-tier ONLY simplified inverted corbels (close tiers swap in Blender sculpted theCenterCorbelPyramid x 4!)
  if (far) {
    const farCorbGeo = makeTriCapGeo(Y_CORB1 - Y_CORB0, true);
    const farCorbInst = new T.InstancedMesh(farCorbGeo, corbelGlassMat, 4);
    bayAngles.forEach((ang, k) => {
      _d.position.set(Math.sin(ang) * HS, Y_CORB0, Math.cos(ang) * HS);
      _d.rotation.set(0, ang, 0);
      _d.scale.set(1, 1, 1);
      _d.updateMatrix();
      farCorbInst.setMatrixAt(k, _d.matrix);
    });
    farCorbInst.instanceMatrix.needsUpdate = true;
    tower.add(farCorbInst);
  }

  // =========================================================================
  // 3. ICONIC 3-TIER STEPPED PYRAMIDAL CROWN (y = 266.0 .. 292.0 m, exact CTBUH 292 m roof!)
  // =========================================================================
  // Tier 1 sloping bevel (266.0 -> 272.2 m: HS 21.35 -> 16.2 m)
  const crT1 = new T.Mesh(makeFrustum(HS, 16.2, 6.2, 2.2, 1.0), crownGlassMat);
  crT1.position.y = 266.0;
  crT1.castShadow = crT1.receiveShadow = true;
  tower.add(crT1);

  // Tier 1 vertical dark glass drum + horizontal stainless lip (272.2 -> 275.8 m)
  const crD1 = new T.Mesh(uvBox(32.4, 3.6, 32.4, 8.0, 3.6), crownDrumGlassMat);
  crD1.position.y = 274.0;
  tower.add(crD1);
  const crLip1 = new T.Mesh(new T.BoxGeometry(33.2, 0.52, 33.2), steelMat);
  crLip1.position.y = 275.8;
  tower.add(crLip1);

  // Tier 2 sloping bevel (275.8 -> 280.6 m: 16.2 -> 12.8 m)
  const crT2 = new T.Mesh(makeFrustum(16.2, 12.8, 4.8, 2.0, 0.85), crownGlassMat);
  crT2.position.y = 275.8;
  tower.add(crT2);

  // Tier 3 crisp vertical mullioned penthouse glass drum (280.6 -> 285.8 m, crop_spire.jpg!)
  const crD2 = new T.Mesh(uvBox(25.6, 5.2, 25.6, 6.4, 5.2), crownDrumGlassMat);
  crD2.position.y = 283.2;
  tower.add(crD2);
  if (!far) {
    // 10 crisp silver vertical mullions around each side of the top penthouse drum (crop_spire.jpg!)
    const mullGeo = new T.BoxGeometry(0.22, 5.2, 0.28);
    const mullInst = new T.InstancedMesh(mullGeo, steelMat, 44);
    let mi = 0;
    for (let s = 0; s < 4; s++) {
      const ang = s * Math.PI * 0.5;
      for (let j = -5; j <= 5; j++) {
        const u = j * 2.52;
        _d.position.set(Math.cos(ang) * u + Math.sin(ang) * 12.85, 283.2, -Math.sin(ang) * u + Math.cos(ang) * 12.85);
        _d.rotation.set(0, ang, 0);
        _d.scale.set(1, 1, 1);
        _d.updateMatrix();
        mullInst.setMatrixAt(mi++, _d.matrix);
      }
    }
    mullInst.instanceMatrix.needsUpdate = true;
    tower.add(mullInst);
  }
  const crLip2 = new T.Mesh(new T.BoxGeometry(26.4, 0.52, 26.4), steelMat);
  crLip2.position.y = 285.8;
  tower.add(crLip2);

  // Tier 3 uppermost sloping glass cap (285.8 -> 292.2 m: 12.8 -> 7.2 m) around recessed mechanical pit
  const crT3 = new T.Mesh(makeFrustum(12.8, 7.2, 6.4, 1.8, 1.0), crownGlassMat);
  crT3.position.y = 285.8;
  tower.add(crT3);

  // Top parapet curb framing the recessed mechanical roof pit at 292.0 m (LandsD Z19 aerial!)
  const roofPitDeck = new T.Mesh(new T.BoxGeometry(14.6, 0.6, 14.6), darkTrimMat);
  roofPitDeck.position.y = 291.8;
  tower.add(roofPitDeck);
  for (const s of [-1, 1]) {
    const pA = new T.Mesh(new T.BoxGeometry(15.0, 0.8, 0.65), steelMat);
    pA.position.set(0, 292.4, s * 7.2);
    const pB = new T.Mesh(new T.BoxGeometry(0.65, 0.8, 15.0), steelMat);
    pB.position.set(s * 7.2, 292.4, 0);
    tower.add(pA, pB);
  }

  // Far-tier ONLY simplified steel spire (292.0 -> 346.0 m; close tiers swap in Blender theCenterSpireMast!)
  if (far) {
    const fBase = new T.Mesh(new T.ConeGeometry(7.2, 7.8, 4), spireMat);
    fBase.position.y = Y_ROOF_PIT + 3.9;
    const fShaft = new T.Mesh(new T.CylinderGeometry(0.6, 1.9, 26.2, 8), spireMat);
    fShaft.position.y = Y_ROOF_PIT + 20.5;
    const fHalo = new T.Mesh(new T.TorusGeometry(2.7, 0.36, 6, 14), spireMat);
    fHalo.rotation.x = Math.PI * 0.5;
    fHalo.position.y = Y_ROOF_PIT + 18.8;
    const fNeedle = new T.Mesh(new T.CylinderGeometry(0.08, 0.55, 21.0, 8), spireMat);
    fNeedle.position.y = Y_ROOF_PIT + 43.5;
    tower.add(fBase, fShaft, fHalo, fNeedle);
  }

  // =========================================================================
  // 4. MONUMENTAL 12-COLUMN STAINLESS MEGA-COLONNADE & PODIUM (y = 0 .. 19.6 m)
  // Verified from crop_podium.jpg, ref_01.jpg, ref_11.jpg:
  // 4 corner mega-columns (+-20.3, +-20.3) + 8 inner flanking columns (+-8.7, +-20.4) = 12 steel box columns!
  // =========================================================================
  const megaCols = [
    [-20.25,  20.25, 2.35, 2.35],
    [ 20.25,  20.25, 2.35, 2.35],
    [ 20.25, -20.25, 2.35, 2.35],
    [-20.25, -20.25, 2.35, 2.35],
    [ -8.70,  20.45, 2.20, 2.00],
    [  8.70,  20.45, 2.20, 2.00],
    [ -8.70, -20.45, 2.20, 2.00],
    [  8.70, -20.45, 2.20, 2.00],
    [ 20.45,  -8.70, 2.00, 2.20],
    [ 20.45,   8.70, 2.00, 2.20],
    [-20.45,  -8.70, 2.00, 2.20],
    [-20.45,   8.70, 2.00, 2.20],
  ];
  const colUnitGeo = new T.BoxGeometry(1.0, Y_POD, 1.0);
  const colInst = new T.InstancedMesh(colUnitGeo, dimpledSteelMat, megaCols.length);
  megaCols.forEach(([cx, cz, sx, sz], i) => {
    _d.position.set(cx, Y_POD * 0.5, cz);
    _d.rotation.set(0, 0, 0);
    _d.scale.set(sx, 1, sz);
    _d.updateMatrix();
    colInst.setMatrixAt(i, _d.matrix);
  });
  colInst.instanceMatrix.needsUpdate = true;
  colInst.castShadow = colInst.receiveShadow = true;
  podium.add(colInst);

  // Transfer fascia soffit beam wrapping Square B top of podium (y = 19.0 .. 19.8 m)
  const podBeam = new T.Mesh(new T.BoxGeometry(HS * 2 + 0.4, 0.9, HS * 2 + 0.4), steelMat);
  podBeam.position.y = Y_POD - 0.35;
  podium.add(podBeam);

  // Lift core. Below 4.9 m the close tiers push its front back to z = -5.2, so the lobby hall behind
  // the Queen's Road doors is as deep as in the 2022-01 photographs.
  const coreParts = far
    ? [[Y_POD - 0.5, (Y_POD - 0.5) * 0.5, 20.0, 0]]
    : [[Y_POD - 5.4, 4.9 + (Y_POD - 5.4) * 0.5, 14.0, -3.0], [4.9, 2.45, 4.8, -7.6]];
  const innerCore = coreParts.map(([h, y, d, z]) => {
    const m = new T.Mesh(new T.BoxGeometry(20.0, h, d), darkTrimMat);
    m.position.set(0, y, z);
    podium.add(m);
    return m;
  });

  // Recessed transparent point-fixed spider-glass lobby enclosure on all 4 sides of Square B (y = 0 .. 19.2 m)
  for (let s = 0; s < 4; s++) {
    const ang = s * Math.PI * 0.5;
    // Left & right corner-bay glazing set behind K-braces (z_local = 19.55)
    for (const side of [-1, 1]) {
      const u = side * 14.5;
      // Clear at the lobby, dark above it, as the 2022-08 photograph shows the bays behind the braces.
      for (const [h, y, mat] of [[4.9, 2.45, lobbyGlassMat], [Y_POD - 5.5, 4.9 + (Y_POD - 5.5) * 0.5, porchGlassMat]]) {
        const gSide = new T.Mesh(new T.PlaneGeometry(9.6, h), mat);
        gSide.position.set(Math.cos(ang) * u + Math.sin(ang) * 19.55, y, -Math.sin(ang) * u + Math.cos(ang) * 19.55);
        gSide.rotation.y = ang;
        podium.add(gSide);
      }
    }
    // Center grand spider-glass curtain wall above recessed entrance portal (y = 6.8 .. 19.2 m, crop_podium.jpg!)
    // Queen's Road (s = 0): the porch is 11.2 m high, so its window starts at 13.2 m (2022-08 photograph).
    const gMid = new T.Mesh(new T.PlaneGeometry(15.2, s === 0 ? 6.0 : 12.4), s === 0 ? porchGlassMat : lobbyGlassMat);
    gMid.position.set(Math.sin(ang) * 20.2, s === 0 ? 16.2 : 13.0, Math.cos(ang) * 20.2);
    gMid.rotation.y = ang;
    podium.add(gMid);

    if (s === 0) {
      // The close porch is built in close/ground-floor.js; the far tier keeps its dark recess and bands.
      if (far) {
        for (const [w, h, d, y, z, m] of [
          [15.2, 11.2, 0.3, 5.6, 17.0, darkTrimMat], [15.4, 2.0, 0.9, 12.2, 20.0, louverMat], [12.6, 0.45, 2.4, 8.6, 18.2, steelMat]]) {
          const part = new T.Mesh(new T.BoxGeometry(w, h, d), m);
          part.position.set(0, y, z);
          podium.add(part);
        }
      }
    } else {
      // Lower recessed glass wall and dark transom on the other three sides.
      const gLow = new T.Mesh(new T.PlaneGeometry(15.2, 5.2), lobbyGlassMat);
      gLow.position.set(Math.sin(ang) * 18.6, 2.6, Math.cos(ang) * 18.6);
      gLow.rotation.y = ang;
      const lintel = new T.Mesh(new T.BoxGeometry(15.4, 1.55, 2.2), darkTrimMat);
      lintel.position.set(Math.sin(ang) * 19.6, 6.0, Math.cos(ang) * 19.6);
      lintel.rotation.y = ang;
      podium.add(gLow, lintel);
    }

    // Far-tier ONLY simplified K-braces (close tiers mount Blender sculpted theCenterPodiumChevron x 8!)
    if (far) {
      for (const side of [-1, 1]) {
        const kb = new T.Mesh(new T.BoxGeometry(9.4, 1.2, 0.8), steelMat);
        const u = side * 14.5;
        kb.position.set(Math.cos(ang) * u + Math.sin(ang) * 20.4, 9.8, -Math.sin(ang) * u + Math.cos(ang) * 20.4);
        kb.rotation.y = ang;
        kb.rotation.z = side * 0.72;
        podium.add(kb);
      }
    }
  }

  // =========================================================================
  // 5. CIRCULAR SPIDER-GLASS ROTUNDA ATRIUM RING (R = 33.2 m, 296-deg arc around W, N, E!)
  // Leaves the Queen's Road Central front (+Z, angles 58..122 deg) cleanly open to the main plaza!
  // =========================================================================
  // Three.js CylinderGeometry theta=0 starts at +Z and sweeps counter-clockwise toward +X.
  // In rotunda_canopy.py: x = R*cos(a), z = R*sin(a), open arc is a in [58..122 deg] (+Z front!).
  // In Three.js CylinderGeometry: x = R*sin(th), z = R*cos(th) -> +Z is th=0, so open arc is th in [-32..+32 deg],
  // meaning solid arc is thStart = 32 deg, thLen = 296 deg!
  const rotStart = (32 * Math.PI) / 180;
  const rotLen = (296 * Math.PI) / 180;
  const rotWall = new T.Mesh(
    new T.CylinderGeometry(33.22, 33.22, 9.5, far ? 24 : 56, 1, true, rotStart, rotLen),
    rotundaGlassMat
  );
  rotWall.position.y = 4.75;
  podium.add(rotWall);

  // Sloped annular spider-glass roof canopy wrapping the 296-deg circular rotunda
  const rotRoofGeo = new T.CylinderGeometry(27.6, 34.4, 1.15, far ? 24 : 56, 1, true, rotStart, rotLen);
  const rotRoof = new T.Mesh(rotRoofGeo, rotundaGlassMat);
  rotRoof.position.y = 10.1;
  podium.add(rotRoof);

  if (far) {
    // Simple outer eaves ring for far map silhouette
    const farRing = new T.Mesh(new T.TorusGeometry(34.2, 0.35, 6, 32, rotLen), steelMat);
    farRing.rotation.x = Math.PI * 0.5;
    farRing.rotation.z = Math.PI * 0.5 - rotStart - rotLen;
    farRing.position.y = 9.55;
    podium.add(farRing);
  }

  // =========================================================================
  // 6. QUEEN'S ROAD CENTRAL PLAZA, CHEUNG FAT GARDEN & WATER POOL (the-center_ground -> scenery!)
  // Tightly fitted to OSM way/148461533 with ZERO overlap into Central Market or Mid-Levels Escalator!
  // =========================================================================
  // Contoured site plaza polygon hugging tower circular base + QRC front plaza (z<=60.5) + Cheung Fat Garden (x>=-41)
  const plazaPts = [
    [-39.5, -24.0], [-24.0, -37.0], [ 24.0, -37.0], [ 37.5, -22.0],
    [ 37.5,  22.0], [ 54.1,  28.4], [ 52.8,  32.4], [ 29.7,  24.7], // the Jubilee Street ramp, along the Haleson Building
    [ 23.0,  33.0], [ 23.0,  54.0], [ 14.0,  60.5],
    [-12.0,  60.5], [-16.0,  42.0], [-39.5,  31.0],
  ];
  const pShape = new T.Shape();
  pShape.moveTo(plazaPts[0][0], -plazaPts[0][1]);
  for (let i = 1; i < plazaPts.length; i++) pShape.lineTo(plazaPts[i][0], -plazaPts[i][1]);
  pShape.closePath();
  const plazaSlabGeo = new T.ExtrudeGeometry(pShape, { depth: 0.42, bevelEnabled: false });
  plazaSlabGeo.rotateX(-Math.PI * 0.5);
  const plazaMesh = new T.Mesh(plazaSlabGeo, plazaMat);
  plazaMesh.position.y = -0.42;
  plazaMesh.receiveShadow = true;
  ground.add(plazaMesh);

  // Dark granite bands laid flush in the plaza: long shards that bend a little and run out to a point,
  // alternating in direction, with slim inlaid lines between them (2015-06, 2022-01 and 2022-08).
  // Each row is [x, z, width] along its length. The sheets lie 4 mm up and win the depth test by offset.
  const bandTex = far ? null : hk.canvas(256, 256, (c, w, h) => {
    const r = hk.rng(77);
    c.fillStyle = "#5a5754"; c.fillRect(0, 0, w, h);
    for (let i = 0; i < 9000; i++) {
      const k = r() < 0.6 ? 74 + r() * 24 : 128 + r() * 30;
      c.fillStyle = `rgba(${k + 2},${k},${k - 3},0.3)`; c.fillRect(r() * w, r() * h, 1, 1);
    }
    c.fillStyle = "rgba(40,38,36,0.8)"; c.fillRect(0, 0, 2, h);
  });
  if (bandTex) bandTex.wrapT = T.RepeatWrapping;
  const flush = { roughness: 0.74, metalness: 0.03, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 };
  const bandMat = new T.MeshStandardMaterial({ color: far ? 0x5a5753 : 0xffffff, map: bandTex, ...flush });
  const inlayMat = new T.MeshStandardMaterial({ color: 0x9a9893, ...flush, roughness: 0.4 });
  function ribbons(rows, mat) {
    const pos = [], uv = [], nor = [];
    for (const row of rows) for (let i = 0; i + 1 < row.length; i++) {
      const [x0, z0, w0] = row[i], [x1, z1, w1] = row[i + 1];
      const p = [[x0, z0 - w0 / 2], [x0, z0 + w0 / 2], [x1, z1 + w1 / 2], [x1, z1 - w1 / 2]];
      if (Math.abs(z1 - z0) > Math.abs(x1 - x0)) for (const [k, x, z, w] of [[0, x0, z0, -w0], [1, x0, z0, w0], [2, x1, z1, w1], [3, x1, z1, -w1]]) p[k] = [x + w / 2, z];
      const up = (p[1][0] - p[0][0]) * (p[2][1] - p[0][1]) - (p[1][1] - p[0][1]) * (p[2][0] - p[0][0]) < 0;
      for (const k of up ? [0, 1, 2, 0, 2, 3] : [0, 2, 1, 0, 3, 2]) { pos.push(p[k][0], 0.004, p[k][1]); uv.push(p[k][0] / 1.8, p[k][1] / 1.8); nor.push(0, 1, 0); }
    }
    const g = new T.BufferGeometry();
    g.setAttribute("position", new T.Float32BufferAttribute(pos, 3));
    g.setAttribute("normal", new T.Float32BufferAttribute(nor, 3));
    g.setAttribute("uv", new T.Float32BufferAttribute(uv, 2));
    const m = new T.Mesh(g, mat);
    m.receiveShadow = true;
    ground.add(m);
  }
  ribbons([
    [[-14.8, 28.6, 0.85], [2.5, 27.7, 0.8], [16.5, 28.9, 0]],
    [[-15.0, 33.0, 0], [-1.0, 33.5, 0.75], [20.2, 32.7, 0.85]],
    [[-15.6, 37.9, 0.85], [0.5, 37.2, 0.8], [12.0, 38.4, 0]],
    [[-15.2, 40.9, 0], [-2.0, 41.6, 0.7], [12.0, 41.9, 0.85]],
    [[-14.9, 45.2, 0.8], [-1.0, 46.0, 0.8], [12.0, 45.2, 0]],
    [[-13.8, 50.0, 0], [4.0, 49.7, 0.8], [22.7, 51.1, 0.9]],
    [[-13.3, 53.2, 0.85], [2.0, 54.4, 0.8], [22.0, 53.5, 0]],
    [[-12.4, 58.7, 0], [3.0, 58.4, 0.8], [17.4, 57.7, 0.8]],
  ], bandMat);
  if (!far) ribbons([
    [[1.2, 28.4, 0.05], [-0.6, 33.0, 0.05]], [[9.6, 28.9, 0.05], [8.2, 32.6, 0.05]], [[4.6, 33.8, 0.05], [2.9, 36.8, 0.05]],
    [[-1.4, 37.8, 0.05], [-2.6, 41.2, 0.05]], [[7.4, 38.6, 0.05], [6.2, 41.4, 0.05]], [[2.2, 42.2, 0.05], [0.9, 45.4, 0.05]],
    [[8.8, 46.0, 0.05], [7.4, 49.5, 0.05]], [[-1.6, 46.6, 0.05], [-2.9, 49.4, 0.05]], [[13.2, 50.9, 0.05], [12.2, 53.6, 0.05]], [[4.6, 50.2, 0.05], [3.2, 53.9, 0.05]],
    [[9.4, 54.4, 0.05], [8.0, 57.7, 0.05]],
  ], inlayMat);

  // Pool, plinth, islands and screen for the map; close tiers build them in close/ground-floor.js.
  if (far) {
    // The bowed pool with its overflow lip: the same outline as POOL in close/ground-floor.js, with fewer
    // points. `inset` moves it in from the lip.
    const poolPlan = inset => {
      const s = new T.Shape(), at = (x, z) => s.lineTo(x, -z);
      const arc = (cx, cz, r, a0, a1, n) => { for (let i = 0; i <= n; i++) { const a = (a0 + (a1 - a0) * i / n) * Math.PI / 180; at(cx + r * Math.cos(a), cz + r * Math.sin(a)); } };
      s.moveTo(20.8, -37.8); at(17.1, 37.8);
      arc(16.65, 41.54, 5.78 - inset, 257.5, 162.2, 8);
      arc(9.46, 46.48, 3.6 + inset, -62, 30, 6);
      arc(14.4, 49.33, 2.1 - inset, 210, 90, 5);
      at(20.8, 51.43 - inset); s.closePath();
      return s;
    };
    const poolBase = new T.Mesh(new T.ExtrudeGeometry(poolPlan(-0.2), { depth: 0.42, bevelEnabled: false }).rotateX(-Math.PI * 0.5), darkGraniteMat);
    poolBase.receiveShadow = true;
    ground.add(poolBase);
    const poolWater = new T.Mesh(new T.ShapeGeometry(poolPlan(0.3)).rotateX(-Math.PI * 0.5), waterMat);
    poolWater.position.y = 0.45;
    ground.add(poolWater);
    // Semi-circular dark granite pedestal for Samues Leung's bronze oxen sculpture (ref_10.jpg!)
    const oxPlinth = new T.Mesh(new T.CylinderGeometry(2.65, 2.80, 0.72, far ? 12 : 28), darkGraniteMat);
    oxPlinth.position.set(17.6, 0.68, 41.2);
    oxPlinth.scale.set(0.85, 1.0, 1.38);
    oxPlinth.castShadow = oxPlinth.receiveShadow = true;
    ground.add(oxPlinth);
    // Three round planter islands in the pool.
    for (const [ix, iz, ir] of [[13.3, 40.9, 1.2], [14.7, 45.5, 1.2], [17.4, 48.0, 1.2]]) {
      const rim = new T.Mesh(new T.CylinderGeometry(ir, ir + 0.08, 0.48, 20), lightGraniteMat);
      rim.position.set(ix, 0.48, iz);
      ground.add(rim);
      if (far) {
        const bush = new T.Mesh(new T.DodecahedronGeometry(ir * 0.84, 0), bushMat);
        bush.position.set(ix, 0.85, iz);
        bush.scale.set(1.0, 0.55, 1.0);
        ground.add(bush);
      }
    }
    // The flat-topped blue picture screen behind the buffalo, with its white arch.
    const eastScreen = new T.Mesh(new T.BoxGeometry(0.2, 9.5, 17.1), new T.MeshStandardMaterial({ color: 0x4596b8, roughness: 0.62 }));
    eastScreen.position.set(21.5, 5.9, 42.55);
    eastScreen.castShadow = eastScreen.receiveShadow = true;
    ground.add(eastScreen);
    const arch = new T.Mesh(new T.CircleGeometry(1, 16, 0, Math.PI), new T.MeshStandardMaterial({ color: 0xe6ecea, roughness: 0.62 }));
    arch.rotation.y = -Math.PI * 0.5;
    arch.scale.set(5.6, 6.2, 1);
    arch.position.set(21.38, 1.16, 38.6);
    ground.add(arch);
  }

  // Cheung Fat Garden (長發花園): four curved granite steps and a lawn west of the round glass hall.
  // The circles stop at the glass and at the street screen, so nothing of the garden stands indoors.
  const gardenPlan = rad => {
    const s = new T.Shape(), n = far ? 24 : 96;
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2;
      let x = Math.max(-39.1, -28.5 + rad * Math.cos(a)), z = 18 + rad * Math.sin(a);
      const k = Math.max(1, 34.3 / Math.hypot(x, z));
      x *= k; z *= k;
      if (i) s.lineTo(x, -z); else s.moveTo(x, -z);
    }
    s.closePath();
    return s;
  };
  for (let st = 0; st < 4; st++) {
    const g = new T.ExtrudeGeometry(gardenPlan(11.4 - st * 0.65), { depth: 0.24, bevelEnabled: false });
    g.rotateX(-Math.PI / 2);
    const stepMesh = new T.Mesh(g, lightGraniteMat);
    stepMesh.position.y = st * 0.24;
    stepMesh.receiveShadow = true;
    ground.add(stepMesh);
  }
  if (far) {
    const g = new T.ShapeGeometry(gardenPlan(8.8));
    g.rotateX(-Math.PI / 2);
    const lawn = new T.Mesh(g, lawnMat);
    lawn.position.y = 1.02;
    ground.add(lawn);
  }

  // Five tall silver flagpoles along the west promenade of Queen's Road Central plaza (ref_01.jpg, ref_02.jpg, ref_09.jpg!)
  const fpGeo = new T.CylinderGeometry(0.06, 0.12, 16.8, far ? 6 : 10);
  const fpInst = new T.InstancedMesh(fpGeo, steelMat, 5);
  for (let i = 0; i < 5; i++) {
    _d.position.set(-5.2, 8.4, 36.2 + i * 4.1);
    _d.rotation.set(0, 0, 0);
    _d.scale.set(1, 1, 1);
    _d.updateMatrix();
    fpInst.setMatrixAt(i, _d.matrix);
  }
  fpInst.instanceMatrix.needsUpdate = true;
  ground.add(fpInst);

  // Clipped street trees (shared prop, all tiers): five at their OSM positions along the west of the
  // plaza, two by the west door and one by the pool (2022-08-06 photograph from the plaza), each in a
  // square bed of low shrubs; and the row of five clipped balls in black pots in front of the doors.
  [
    [-8.7, 35.6, 6.9, 5.4, 0.4, 0.5], [-8.7, 39.5, 6.4, 5.0, 2.6, 0.35], [-8.7, 43.5, 7.0, 5.6, 1.2, 0.6], [-8.6, 47.4, 6.3, 4.9, 4.4, 0.4], [-8.6, 55.3, 6.7, 5.3, 5.6, 0.5],
    [-6.2, 30.0, 7.3, 5.4, 0.2, 0.55], [-5.9, 26.0, 6.3, 4.8, 0.9, 0.5], [4.9, 31.1, 7.4, 6.0, 3.4, 0.12],
  ].forEach(([x, z, height, spread, leanTo, fresh], i) => {
    const t = window.HK_PROPS.topiary({ form: "tree", height, spread, leanTo, fresh, crownBase: 2.35 + (i % 3) * 0.15, bed: "square", bedSize: 2.2, seed: 2201 + i * 17 }, detail);
    t.position.set(x, 0, z);
    ground.add(t);
  });
  for (let i = 0; i < 5; i++) {
    const p = window.HK_PROPS.topiary({ form: "pot", seed: 3301 + i * 13 }, detail);
    p.position.set(3.1 + i * 1.02, 0, 24.8 - (i % 2) * 0.12);
    p.rotation.y = i * 1.3;
    ground.add(p);
  }

  // =========================================================================
  // 7. LOAD CLOSE-UP & VIEWER BLENDER ASSETS, INTERIOR LOBBY, SIGNAGE & NIGHT LEDS
  // =========================================================================
  if (!far && typeof window.buildTheCenterCloseDetails === "function") {
    window.buildTheCenterCloseDetails({
      T, root, hk, atlas,
      groups: { tower, podium, ground, nightGroup },
      mats: {
        steelMat, columnMat, dimpledSteelMat, braceMat, spireMat, corbelGlassMat,
        darkTrimMat, darkGraniteMat, lightGraniteMat, lobbyGlassMat, rotundaGlassMat,
        bushMat, lawnMat, waterMat,
      },
      dims: { HS, TIP, WING, Y_POD, Y_CORB0, Y_CORB1, Y_SQ_A_TOP, Y_CAP_TOP, Y_SHAFT_TOP, Y_ROOF_PIT },
    });
  }
  if (!far && typeof window.buildTheCenterGroundFloor === "function") {
    const gf = { T, hk, env, mirror, STREET, streetUniforms, gardenPlan, groups: { podium, ground }, mats: { steelMat, sheetMat, darkGraniteMat, lightGraniteMat, columnMat, rotundaGlassMat } };
    window.buildTheCenterGroundFloor(gf);
    for (const m of innerCore) m.material = gf.coreMat;
  }

  hk.finish();

  // =========================================================================
  // 8. VIEWER CAMERAS (8 curated architectural viewpoints; night uses 3-element lightScale array!)
  // =========================================================================
  root.userData.detailViews = {
    orbit: {
      target: [0, 166, 4],
      theta: 0.46, phi: 1.32,
      span: 378, frameWidth: 215,
      mobile: { span: 395, frameWidth: 160 },
      note: "346 米八角星形全鋼摩天大樓全景 · 雙旋轉正方形、倒錐懸挑、階梯塔冠與透空鋼構塔尖",
    },
    podium: {
      target: [0, 19, 21.35],
      theta: 0.14, phi: 1.56,
      distance: 46, fieldOfView: 48,
      note: "皇后大道中 99 號主立面 · 不鏽鋼 K 形斜撐巨柱、拉索玻璃大堂、旗桿陣與懸挑倒錐幕牆",
    },
    corbel: {
      target: [0, 29, 25.0],
      theta: -0.06, phi: 2.02,
      distance: 25, fieldOfView: 54,
      note: "標誌性 45° 懸挑倒金字塔幕牆與雙層青銅百葉機電腰帶仰視",
    },
    crown: {
      target: [0, 290, 0],
      theta: 0.56, phi: 1.24,
      span: 118, frameWidth: 120,
      note: "四角塔斜頂收口、三階退台玻璃塔冠、十字鋼構底座與 54 米透空鋼構塔尖",
    },
    plaza: {
      target: [17.4, 1.45, 41.0],
      theta: -1.53, phi: 1.46,
      distance: 7.1, fieldOfView: 52,
      mobile: { distance: 12, fieldOfView: 48 },
      note: "皇后大道中廣場水池與梁巨廷 2012 年《雙牛》鑄銅公共雕塑：左牛昂頭，右牛回望抬蹄，水面映出牛座與平頂的藍色畫屏",
    },
    garden: {
      target: [-26.5, 4.5, 16.5],
      theta: -0.92, phi: 1.38,
      distance: 28, fieldOfView: 48,
      note: "西側長發花園弧形花崗岩台階、圖案花床、卵石帶、矮石牆與密竹，背後為圓形拉索玻璃大堂",
    },
    entrance: {
      target: [0, 7.6, 17],
      theta: 0.02, phi: 1.79,
      distance: 27, fieldOfView: 50,
      note: "皇后大道中正門 · 十一米高的內凹門廊、灰綠玻璃牆與橫向燈條、兩層鏡面金屬弧形雨篷與深色門洞",
    },
    lobby: {
      target: [2.35, 0.93, 10.05],
      theta: -0.368, phi: 1.456,
      distance: 6, fieldOfView: 52,
      note: "地面大堂室內 · 灰綠雲紋石地面、藍燈速通閘、暖金燈槽橢圓天花、深色石脈牆與禮賓台（按 2022 年 1 月照片）",
    },
    night: {
      target: [0, 178, 0],
      theta: 0.44, phi: 1.30,
      span: 368, frameWidth: 210,
      mobile: { span: 385, frameWidth: 165 },
      exposure: 0.92,
      lightScale: [0.16, 0.18, 0.24],
      note: "2022 年夜間燈光 · 塔身角窗與階梯塔冠的藍色水平燈帶漸密而上，塔尖通體紫紅",
    },
  };

  root.userData.setPreviewView = function(id) {
    const isNight = id === "night";
    nightGroup.visible = isNight;
    hk.strength.value = isNight ? 0.14 : 1.0;
    for (const m of dayGlassMats) {
      if (m === curtainMat || m === bayCurtainMat) {
        m.emissive.setHex(isNight ? 0x0b1628 : 0x000000);
        m.emissiveIntensity = isNight ? 0.42 : 0.0;
      } else if (m === lobbyGlassMat || m === porchGlassMat || m === rotundaGlassMat) {
        m.emissive.setHex(isNight ? 0xffd28c : 0x000000);
        m.emissiveIntensity = isNight ? 0.34 : 0.0;
      } else if (m === crownGlassMat || m === crownDrumGlassMat) {
        m.emissive.setHex(isNight ? 0x160c2a : 0x000000);
        m.emissiveIntensity = isNight ? 0.48 : 0.0;
      }
    }
    spireMat.emissive.setHex(isNight ? 0xb03cff : 0x000000);
    spireMat.emissiveIntensity = isNight ? 0.9 : 0.0;
  };

  return root;
};
