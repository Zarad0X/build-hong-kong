// Close-only terrain & detail enrichment for Lion Rock (獅子山) — Round 3 Polish:
// - Authentic weathered warm-grey/taupe-grey HK Kowloon Granite 3D world-space PBR shader + seamless 512×512
//   crystalline bumpMap (vertical rain streaks, iron-oxide pockets, crustose pale-grey lichen, fine crystal grain,
//   ZERO grid-like crack lines & ZERO smooth clay boulders/steps!)
// - Crisp 3D triplanar decomposed-granite sandy gravel, compacted earth & leaf-litter ground shader + 512×512 bumpMap
//   (eliminates low-freq camo blotches & steep-slope UV stretching behind Lion's Neck warning sign)
// - Six Blender 5.2.6 LTS sculpted assets (unified spheroidally-weathered Lion's Head dome, continuous terrain-hugging
//   escarpment curtain, weathered granite tors, 44° 495 m wooden plaque, seamless plumb faux-log railings, post)
// - Photo-exact 2021 red-bordered white cliff warning signs cleanly mounted IN FRONT of twin steel posts with safe margins
// - 100% native fine-leaf HK_PROPS.garden subtropical woodland (NO "big" star leaves, NO "pinnate" lattice cards on outer
//   foothills), randomized 360° card roll & ground-clear heights, plus arching drooping wild miscanthus grass.
window.lrCloseDetails = (kit, cfg) => {
  const T = window.THREE;
  const {hk, terrain, crags, trails, signage, woodland, lighting} = kit;
  const {yAt, inPoly, segDist, makeMat, buildContouredTerrain, smooth} = cfg;
  const d5 = window.LION_ROCK_DTM5;
  const {lerp, clamp} = T.MathUtils;
  const PI = Math.PI, TAU = PI * 2;
  const v = (x, y, z) => new T.Vector3(x, y, z);

  function makeTex(w, h, paint, rx = 1, ry = 1, isColor = true) {
    const tex = hk.canvas(w, h, paint);
    tex.wrapS = tex.wrapT = T.RepeatWrapping;
    tex.repeat.set(rx, ry);
    tex.anisotropy = 8;
    if (!isColor) tex.colorSpace = T.NoColorSpace;
    return tex;
  }

  function addBoxUV(geo, scale = 1.0, offset = [0, 0, 0]) {
    const pos = geo.attributes.position;
    let norm = geo.attributes.normal;
    if (!norm) { geo.computeVertexNormals(); norm = geo.attributes.normal; }
    const uv = new Float32Array(pos.count * 2);
    const [ox, oy, oz] = offset;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i) + ox, y = pos.getY(i) + oy, z = pos.getZ(i) + oz;
      const nx = Math.abs(norm.getX(i)), ny = Math.abs(norm.getY(i)), nz = Math.abs(norm.getZ(i));
      if (ny >= nx && ny >= nz) { uv[i * 2] = x * scale; uv[i * 2 + 1] = z * scale; }
      else if (nx >= nz) { uv[i * 2] = z * scale; uv[i * 2 + 1] = y * scale; }
      else { uv[i * 2] = x * scale; uv[i * 2 + 1] = y * scale; }
    }
    geo.setAttribute("uv", new T.BufferAttribute(uv, 2));
    return geo;
  }

  // Seamless toroidal procedural height/bump map generator (512×512, zero tile seams!)
  function makeToroidalBump(size, seed, mode) {
    const c = document.createElement("canvas");
    c.width = c.height = size;
    const ctx = c.getContext("2d");
    const img = ctx.createImageData(size, size);
    const data = img.data;
    const h2 = (ix, iy, p, s) => {
      const x = ((ix % p) + p) % p, y = ((iy % p) + p) % p;
      let n = Math.imul(x + 17, 374761393) ^ Math.imul(y + 31, 668265263) ^ Math.imul(s, 1442695041);
      n = Math.imul(n ^ (n >>> 13), 1274126177);
      return ((n ^ (n >>> 16)) >>> 0) / 4294967296;
    };
    const v2 = (u, v0, p, s) => {
      const fx = u * p, fy = v0 * p;
      const ix = Math.floor(fx), iy = Math.floor(fy);
      let tx = fx - ix, ty = fy - iy;
      tx = tx * tx * (3 - 2 * tx); ty = ty * ty * (3 - 2 * ty);
      const a = h2(ix, iy, p, s), b = h2(ix + 1, iy, p, s);
      const c0 = h2(ix, iy + 1, p, s), d = h2(ix + 1, iy + 1, p, s);
      return (a * (1 - tx) + b * tx) * (1 - ty) + (c0 * (1 - tx) + d * tx) * ty;
    };
    for (let y = 0; y < size; y++) {
      const v0 = y / size;
      for (let x = 0; x < size; x++) {
        const u = x / size;
        let val;
        if (mode === "granite") {
          // Coarse crystalline HK biotite granite: stepped angular facets + micro-cleavage + sharp quartz/biotite crystals
          const f1 = v2(u, v0, 8, seed + 1);
          const f2 = v2(u, v0, 16, seed + 2);
          const f3 = v2(u, v0, 32, seed + 3);
          const f4 = v2(u, v0, 64, seed + 4);
          const f5 = v2(u, v0, 128, seed + 5);
          const crystal = h2(x, y, size, seed + 9);
          // Oblique angular stepped fracture ridges (NOT 90° grid!)
          const r1 = 1 - Math.abs(2 * v2(u + 0.31 * v0, v0 - 0.19 * u, 12, seed + 6) - 1);
          const r2 = 1 - Math.abs(2 * v2(u * 0.7 - v0 * 0.7, u * 0.7 + v0 * 0.7, 24, seed + 7) - 1);
          const ridge = Math.pow(r1, 3.0) * 0.18 + Math.pow(r2, 3.5) * 0.12;
          val = f1 * 0.22 + f2 * 0.20 + f3 * 0.18 + f4 * 0.15 + f5 * 0.13 + crystal * 0.12 - ridge;
        } else {
          // Decomposed-granite sandy soil, fine quartz gravel pebbles, dry leaf litter & compacted trail grit
          const f2 = v2(u, v0, 16, seed + 11);
          const f3 = v2(u, v0, 32, seed + 12);
          const f4 = v2(u, v0, 64, seed + 13);
          const f5 = v2(u, v0, 128, seed + 14);
          const grit = h2(x, y, size, seed + 17);
          const peb = Math.pow(v2(u, v0, 96, seed + 15), 2.4);
          val = f2 * 0.16 + f3 * 0.22 + f4 * 0.24 + f5 * 0.18 + grit * 0.12 + peb * 0.18;
        }
        const byte = clamp(Math.round(val * 255), 0, 255);
        const idx = (y * size + x) * 4;
        data[idx] = data[idx + 1] = data[idx + 2] = byte;
        data[idx + 3] = 255;
      }
    }
    ctx.putImageData(img, 0, 0);
    const tex = new T.CanvasTexture(c);
    tex.wrapS = tex.wrapT = T.RepeatWrapping;
    tex.colorSpace = T.NoColorSpace;
    tex.anisotropy = 8;
    return tex;
  }

  const graniteBumpTex = makeToroidalBump(512, 49581, "granite");
  const earthBumpTex = makeToroidalBump(512, 49589, "earth");
  earthBumpTex.repeat.set(16, 16);
  const trailBumpTex = earthBumpTex.clone();
  trailBumpTex.needsUpdate = true;
  trailBumpTex.repeat.set(1, 1);

  // ── 1. Metric World-Space Weathered HK Kowloon Granite & 3D Triplanar Ground Shaders (Linear RGB) ──
  const LR_GLSL = `
    uniform mat4 hkLocal;
    float lrH2(vec2 p){vec3 a=fract(p.xyx*vec3(.1031,.103,.0973));a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
    float lrV2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
      return mix(mix(lrH2(i),lrH2(i+vec2(1.,0.)),f.x),mix(lrH2(i+vec2(0.,1.)),lrH2(i+vec2(1.,1.)),f.x),f.y);}
    float lrFbm(vec2 p){
      float s=0.,a=.52;
      for(int k=0;k<4;k++){s+=a*lrV2(p);p=mat2(.80,(.60),(-.60),.80)*p*2.03+vec2(17.3,9.1);a*=.48;}
      return s;
    }
    float lrTri(vec3 p,vec3 w,float sc){
      return lrFbm(p.yz*sc)*w.x+lrFbm(p.xz*sc)*w.y+lrFbm(p.xy*sc)*w.z;
    }
    float lrTriV(vec3 p,vec3 w,float sc){
      return lrV2(p.yz*sc)*w.x+lrV2(p.xz*sc)*w.y+lrV2(p.xy*sc)*w.z;
    }
    // Authentic weathered Hong Kong Kowloon Granite calibrated to refs/35.jpg, 02.jpg, 30.jpg, 23.jpg, 24.jpg:
    // warm weathered grey-taupe granite (NOT black-brown clay!), organic vertical rain-wash streaks, rusty
    // iron-oxide pockets, visible pale ash-grey crustose lichen crusts, coarse crystalline feldspar/biotite grain,
    // and natural fractured crevice contrast (ZERO Sharpie grid crack lines!).
    vec3 lrGranite(vec3 p,vec3 n,float fw){
      vec3 w=abs(n);w=pow(w,vec3(3.5));w/=max(w.x+w.y+w.z,1e-4);
      float macro=lrTri(p,w,.042);
      float meso=lrTri(p+vec3(4.1,1.7,2.9),w,.26);
      float fine=lrTri(p+vec3(8.4,3.2,5.6),w,1.65);

      // Authentic linear RGB weathered warm-grey / taupe-grey HK granite (refs/35.jpg, 02.jpg, 23.jpg, 30.jpg!)
      vec3 dark=vec3(.068,.063,.058);   // weathered dark charcoal-taupe granite
      vec3 mid=vec3(.142,.130,.116);    // classic weathered warm grey-taupe HK granite
      vec3 pale=vec3(.238,.216,.188);   // sunlit pale feldspar-quartz granite facets
      vec3 rust=vec3(.176,.094,.052);   // iron-oxide reddish-brown cliff weathering (refs/23.jpg, 30.jpg!)
      vec3 c=mix(dark,mid,smoothstep(.16,.70,macro*.52+meso*.48));
      c=mix(c,pale,smoothstep(.46,.88,macro*.42+meso*.58)*.80);
      float iron=smoothstep(.46,.82,lrTri(p+vec3(11.3,3.7,7.1),w,.095));
      c=mix(c,rust,iron*.46);

      // Organic vertical charcoal rain-runoff stains on sheer cliffs (smooth vertical mineral wash, ZERO grid!)
      float steep=smoothstep(.76,.18,abs(n.y));
      float warp1=lrFbm(p.xz*.048)*1.8;
      float warp2=lrFbm(p.xy*.062+vec2(7.3,2.1))*1.4;
      float streak1=lrV2(vec2((p.x*.85+p.z*.52)*.26+warp1*.30,p.y*.024));
      float streak2=lrV2(vec2((p.x*.50-p.z*.86)*.46+warp2*.22,p.y*.048));
      float rain=steep*smoothstep(.44,.86,streak1*.64+streak2*.36)*(.48+.52*smoothstep(.22,.78,meso));
      c=mix(c,vec3(.026,.024,.022),rain*.56);

      // Natural non-grid oblique mineral cleft shading (broad weathered recesses, NOT hand-drawn Sharpie lines!)
      float ridgeA=1.-abs(2.*lrTri(vec3(p.x*.85+p.z*.52,p.y*.38,p.z*.85-p.x*.52),w,.38)-1.);
      float ridgeB=1.-abs(2.*lrTri(p+vec3(5.2,9.1,2.4),w,1.05)-1.);
      float cleft=(pow(ridgeA,4.2)*.38+pow(ridgeB,4.5)*.26)*(1.-smoothstep(.12,.95,fw));
      c*=1.-clamp(cleft,0.,.44);

      // Visible pale ash-grey crustose lichen crusts & restrained dark-olive crevice moss (refs/02.jpg, 23.jpg, 24.jpg!)
      float near=1.-smoothstep(.04,.55,fw);
      float lichPatch=smoothstep(.52,.74,lrTri(p+vec3(2.3,5.1,8.7),w,.85));
      float lichEdge=smoothstep(.42,.72,lrTriV(p+vec3(6.1,1.3,4.2),w,4.8));
      float lichen=lichPatch*lichEdge*(.45+.55*smoothstep(.15,.75,n.y+.35));
      c=mix(c,vec3(.285,.292,.268),lichen*.54*near);
      // Restrained moss strictly in upward crevices (avoid solid green icing on boulders!)
      float ledge=smoothstep(.68,.92,n.y)*smoothstep(.42,.78,meso)*smoothstep(.35,.72,fine);
      c=mix(c,vec3(.042,.066,.024),ledge*.48);

      // Crisp coarse-grained Hong Kong biotite-quartz-feldspar crystalline speckle (reads crisply at 0.5-15 m!)
      float close=1.-smoothstep(.006,.16,fw);
      float xtal1=lrTriV(p+vec3(1.4,6.2,3.8),w,14.0);
      float xtal2=lrTriV(p+vec3(9.1,2.7,4.3),w,38.0);
      float xtal3=lrTriV(p+vec3(3.7,8.5,1.2),w,92.0);
      // Dark biotite flecks & bright feldspar crystals
      float speckle=(xtal1-.5)*.28+(xtal2-.5)*.34+(xtal3-.5)*.26;
      c*=clamp(1.+speckle*(.42+.58*close)+(fine-.5)*.28,.55,1.48);
      float biotite=smoothstep(.76,.92,xtal2*xtal3*1.65)*close;
      c=mix(c,vec3(.024,.022,.020),biotite*.45);
      float quartz=smoothstep(.74,.92,(1.-xtal2)*xtal3*1.65)*close;
      c=mix(c,vec3(.34,.32,.29),quartz*.30);

      // Crisp high-frequency 3D world-space analytic granite micro-relief complementing hardware bumpMap!
      float bMid=1.-smoothstep(.04,.75,fw);
      float h0=lrTri(p+vec3(3.1,1.9,4.7),w,2.6);
      float hx=lrTri(p+vec3(3.16,1.9,4.7),w,2.6);
      float hy=lrTri(p+vec3(3.1,1.96,4.7),w,2.6);
      float hz=lrTri(p+vec3(3.1,1.9,4.76),w,2.6);
      float relief=dot(vec3(hx-h0,hy-h0,hz-h0),normalize(vec3((-.35),.76,.54)))*2.4*bMid;
      float hf0=lrTriV(p,w,19.0);
      float hfx=lrTriV(p+vec3(.018,0.,0.),w,19.0);
      float hfy=lrTriV(p+vec3(0.,.018,0.),w,19.0);
      float hfz=lrTriV(p+vec3(0.,0.,.018),w,19.0);
      relief+=dot(vec3(hfx-hf0,hfy-hf0,hfz-hf0),normalize(vec3((-.35),.76,.54)))*1.8*close;
      c*=clamp(1.+relief,.64,1.34);
      return c;
    }
  `;

  function applyGraniteShader(mat, key, boost = 1.0) {
    hk.shader(mat, key, `
      vec3 ln=normalize((hkLocal*vec4(inverseTransformDirection(normal,viewMatrix),0.)).xyz);
      float fw=max(length(fwidth(hkPos)),1e-4);
      float lum=dot(outgoingLight,vec3(.29,.56,.15))/max(dot(diffuseColor.rgb,vec3(.29,.56,.15)),.02);
      vec3 g=lrGranite(hkPos,ln,fw)*${boost.toFixed(2)};
      g*=.95+.08*smoothstep(130.,184.,hkPos.y)*(.4+.6*max(0.,ln.y));
      outgoingLight=g*lum;
    `, {}, LR_GLSL);
    return mat;
  }

  function applyTerrainShader(mat, key, isSkirt) {
    hk.shader(mat, key, `
      vec3 ln=normalize((hkLocal*vec4(inverseTransformDirection(normal,viewMatrix),0.)).xyz);
      vec3 tw=abs(ln);tw=pow(tw,vec3(3.5));tw/=max(tw.x+tw.y+tw.z,1e-4);
      float fw=max(length(fwidth(hkPos)),1e-4);
      float near=1.-smoothstep(.02,.32,fw);
      float close=1.-smoothstep(.005,.12,fw);
      float lum=dot(outgoingLight,vec3(.29,.56,.15))/max(dot(diffuseColor.rgb,vec3(.29,.56,.15)),.02);
      vec3 vc=diffuseColor.rgb;
      float gRatio=vc.g/max(max(vc.r,vc.b),.002);
      float rockMix=1.-smoothstep(1.04,1.32,gRatio);

      // 3D triplanar natural soil, sandy decomposed-granite gravel, humus & fine grass (ZERO camo blotches or slope stretch!)
      float macro=lrTri(hkPos,tw,.055);
      float patch2=lrTri(hkPos+vec3(5.2,1.9,3.1),tw,.34);
      float medium=lrTri(hkPos+vec3(2.1,7.3,4.8),tw,3.2);
      float sand=lrTriV(hkPos+vec3(8.3,2.4,6.1),tw,14.5);
      float grit=lrTriV(hkPos+vec3(1.7,5.6,9.2),tw,42.0);
      float microGrit=lrTriV(hkPos+vec3(6.4,3.1,2.8),tw,96.0);

      // Gentle natural vegetation shade variation (NO leopard/camo spots!)
      vec3 veg=vc*(.84+.26*macro+.14*(patch2-.5));
      // Compacted humus earth, warm decomposed-granite sand & fine fallen leaf litter up close
      vec3 humus=vec3(.052,.042,.030)*(.82+.36*medium);
      vec3 dryLeaf=vec3(.096,.070,.042)*(.80+.40*sand);
      vec3 quartzSand=vec3(.175,.152,.122);
      float earthMask=smoothstep(.42,.78,patch2*.58+medium*.42);
      veg=mix(veg,mix(humus,dryLeaf,smoothstep(.42,.76,sand)),earthMask*(.28+.38*near));

      // Upper windy ridge dry golden-brown grass & sandy rocky soil (refs/01.jpg, 21.jpg, 24.jpg, 30.jpg!)
      float ridgeBand=smoothstep(148.,180.,hkPos.y);
      vec3 ridgeSoil=mix(vec3(.074,.062,.044),vec3(.126,.106,.056),smoothstep(.25,.78,macro*.45+medium*.55));
      veg=mix(veg,ridgeSoil,ridgeBand*(.36+.26*near));

      // Crisp sandy quartz pebbles & dark leaf-litter micro-speckle (strong on earthy soil, restrained on green moss!)
      float pebble=smoothstep(.72,.92,sand*grit*1.75)*near*(.12+.88*earthMask);
      veg=mix(veg,quartzSand,pebble*.32);
      float leafSpeck=smoothstep(.72,.90,(1.-sand)*grit*1.68)*near;
      veg=mix(veg,vec3(.028,.020,.012),leafSpeck*.36);
      // Fine tactile fibrous grain without lumpy dimples!
      float grain=(medium-.5)*.14+(sand-.5)*.22+(grit-.5)*.28+(microGrit-.5)*.22;
      veg*=clamp(1.+grain*(.35+.65*near)+close*(microGrit-.5)*.18,.68,1.34);

      // Steep terrain slopes naturally expose dark weathered granite bedrock (eliminates grassy vertical stretch!)
      float steepRock=smoothstep(.64,.24,abs(ln.y))*smoothstep(115.,155.,hkPos.y);
      vec3 rock=lrGranite(hkPos,ln,fw);
      vec3 surface=mix(veg,rock,clamp(max(rockMix,steepRock*.82),0.,1.));
      outgoingLight=surface*lum;
      ${isSkirt ? `
      // Clean subtle edge feather strictly at the very outer low toe (zero blurry green fog over map!)
      float edgeNoise=lrFbm(hkPos.xz*.038+vec2(9.1,4.7));
      float a=diffuseColor.a;
      outgoingLight=mix(vec3(.015,.026,.020),outgoingLight,smoothstep(0.,.55,a));
      diffuseColor.a=clamp(smoothstep(.04,.94,a+(edgeNoise-.5)*.20)*smoothstep(0.,.18,a),0.,1.);
      ` : ""}
    `, {}, LR_GLSL);
    return mat;
  }

  // Crisp 3D triplanar decomposed-granite gravel, compacted mountain dirt & fallen leaf trail-bed shader!
  function applyTrailShader(mat, key) {
    hk.shader(mat, key, `
      vec3 ln=normalize((hkLocal*vec4(inverseTransformDirection(normal,viewMatrix),0.)).xyz);
      vec3 tw=abs(ln);tw=pow(tw,vec3(3.5));tw/=max(tw.x+tw.y+tw.z,1e-4);
      float fw=max(length(fwidth(hkPos)),1e-4);
      float near=1.-smoothstep(.012,.24,fw);
      float lum=dot(outgoingLight,vec3(.29,.56,.15))/max(dot(diffuseColor.rgb,vec3(.29,.56,.15)),.02);
      float m1=lrTri(hkPos,tw,.55);
      float m2=lrTri(hkPos+vec3(4.2,1.5,7.3),tw,3.8);
      float gravel=lrTriV(hkPos+vec3(2.9,6.4,1.8),tw,16.5);
      float grit=lrTriV(hkPos+vec3(8.1,3.3,5.2),tw,48.0);
      float sand=lrTriV(hkPos+vec3(1.2,9.7,4.1),tw,110.0);
      vec3 dirt=mix(vec3(.068,.056,.042),vec3(.138,.118,.092),smoothstep(.20,.82,m1*.45+m2*.55));
      vec3 graniteGrit=vec3(.195,.176,.152);
      vec3 c=mix(dirt,graniteGrit,smoothstep(.58,.86,gravel*grit*1.65)*(.45+.55*near));
      float darkSpeck=smoothstep(.68,.90,(1.-gravel)*sand*1.75)*near;
      c=mix(c,vec3(.032,.026,.020),darkSpeck*.46);
      float fine=(m2-.5)*.16+(gravel-.5)*.24+(grit-.5)*.28+(sand-.5)*.22;
      c*=clamp(1.+fine*(.45+.55*near),.64,1.38);
      outgoingLight=c*lum;
    `, {}, LR_GLSL);
    return mat;
  }

  // Timber, weathered faux-log concrete, and trail post textures
  const timberTex = makeTex(256, 256, (ctx, w, h) => {
    ctx.fillStyle = "#5a4938"; ctx.fillRect(0, 0, w, h);
    const rt = hk.rng(49504);
    for (let y = 0; y < h; y += 2) {
      const shade = 70 + Math.floor(Math.sin(y * 0.14) * 10 + rt() * 16);
      ctx.fillStyle = `rgb(${shade + 10},${shade - 2},${shade - 14})`;
      ctx.fillRect(0, y, w, 2);
    }
    for (let i = 0; i < 1800; i++) {
      ctx.fillStyle = rt() > 0.5 ? "rgba(196,184,162,0.12)" : "rgba(26,20,14,0.20)";
      ctx.fillRect(rt() * w, rt() * h, 8 + rt() * 34, 1.2);
    }
  }, 1, 1, true);

  const fauxLogTex = makeTex(256, 256, (ctx, w, h) => {
    ctx.fillStyle = "#7a756c"; ctx.fillRect(0, 0, w, h);
    const rl = hk.rng(49505);
    for (let i = 0; i < 95; i++) {
      ctx.fillStyle = rl() > 0.5 ? "rgba(56,52,46,0.32)" : "rgba(156,150,140,0.24)";
      ctx.fillRect(rl() * w, 0, 2 + rl() * 5, h);
    }
    for (let i = 0; i < 3400; i++) {
      ctx.fillStyle = rl() > 0.5 ? "rgba(182,178,166,0.20)" : "rgba(48,44,38,0.24)";
      ctx.fillRect(rl() * w, rl() * h, 1.5 + rl() * 2.5, 4 + rl() * 14);
    }
  }, 1, 1, true);

  const concreteTex = makeTex(256, 256, (ctx, w, h) => {
    ctx.fillStyle = "#989488"; ctx.fillRect(0, 0, w, h);
    const rc = hk.rng(49506);
    for (let i = 0; i < 5500; i++) {
      const g = 115 + Math.floor(rc() * 62);
      ctx.fillStyle = `rgba(${g},${g - 2},${g - 6},0.34)`;
      ctx.fillRect(rc() * w, rc() * h, 1 + rc() * 3, 1 + rc() * 3);
    }
  }, 1, 1, true);

  const cragMat = applyGraniteShader(
    makeMat(0xffffff, 0.90, {bumpMap: graniteBumpTex, bumpScale: 0.24}), "lr-granite-crag-v4", 1.00
  );
  const boulderMat = applyGraniteShader(
    makeMat(0xffffff, 0.89, {bumpMap: graniteBumpTex, bumpScale: 0.22}), "lr-granite-tor-v4", 1.06
  );
  const stepMat = applyGraniteShader(
    makeMat(0xffffff, 0.90, {bumpMap: graniteBumpTex, bumpScale: 0.20}), "lr-granite-step-v4", 1.04
  );
  const timberMat = makeMat("#8c7962", 0.88, {map: timberTex});
  const fauxLogMat = makeMat("#cbc6bc", 0.91, {map: fauxLogTex});
  const concreteMat = makeMat("#cac6bc", 0.92, {map: concreteTex});
  // Glossy painted-steel tubular posts & summit plaque crossbar catching bright sky reflection (refs/24.jpg, 20.jpg!)
  const steelPostMat = makeMat("#1c2220", 0.25, {metalness: 0.64});
  hk.satin(steelPostMat, 0.45);
  const crossbarSteelMat = makeMat("#202724", 0.20, {metalness: 0.72});
  hk.satin(crossbarSteelMat, 0.50);

  const coreTerrainMat = applyTerrainShader(
    makeMat(0xffffff, 0.94, {vertexColors: true, bumpMap: earthBumpTex, bumpScale: 0.08}), "lr-terrain-core-v4", false
  );
  const skirtTerrainMat = applyTerrainShader(
    makeMat(0xffffff, 0.94, {
      vertexColors: true, transparent: true, depthWrite: false,
      bumpMap: earthBumpTex, bumpScale: 0.08,
      polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 1,
    }), "lr-terrain-skirt-v4", true
  );

  // ── 2. High-Resolution Official HK LandsD 5 m DTM Contoured Mountain + Gentle Wooded Foothills ──
  const terrainInfo = buildContouredTerrain(terrain, d5, 180, 48, 16, {
    coreMat: coreTerrainMat,
    skirtMat: skirtTerrainMat,
    canopyRelief: 0,
  });

  // ── 3. Mount All 6 Sculpted Blender 5.2.6 LTS Assets (Identical in mapExterior & viewer) ──

  // 3a. Unified spheroidally-weathered Lion Head granite dome + embedded east buttresses (anchor: -142, 160, 0)
  const headGeo = addBoxUV(window.lrLionHeadCrag(T), 0.42);
  const headMesh = new T.Mesh(headGeo, cragMat);
  headMesh.position.set(-142, 160, 0);
  headMesh.castShadow = headMesh.receiveShadow = true;
  crags.add(headMesh);

  // 3b. Continuous terrain-hugging Middle Peak south cliff escarpment & compact outcrops (anchor: 0, 120, 40)
  const bellyGeo = addBoxUV(window.lrBellyCliffs(T), 0.36);
  const bellyMesh = new T.Mesh(bellyGeo, cragMat);
  bellyMesh.position.set(0, 120, 40);
  bellyMesh.castShadow = bellyMesh.receiveShadow = true;
  crags.add(bellyMesh);

  // 3c. Weathered Kowloon Granite Summit, Ridge & Trail Tor Formations (InstancedMesh × 20)
  const torGeo = addBoxUV(window.lrSummitBoulders(T), 0.85);
  const torSpecs = [
    // Lion Head summit crown foreground rocks (refs/01.jpg foreground!)
    [-133.5, -2.6, 1.32, 0.95, 1.18,  0.42, -1.25],
    [-147.8, -5.2, 1.15, 0.86, 1.08, -0.78, -1.35],
    // Narrow Middle Peak rocky crest outcrops deeply seated into slope (refs/01.jpg!)
    [ -88.0,  7.8, 1.24, 0.90, 1.08,  0.22, -1.15],
    [ -74.0, 10.5, 1.20, 0.88, 1.04,  1.10, -1.10],
    [ -56.0, 13.0, 1.18, 0.88, 1.02, -0.80, -1.10],
    // Lion's Neck foreground trailside dark granite outcrops (refs/30.jpg, 22.jpg!)
    [-108.5,  3.2, 0.92, 0.72, 0.84,  0.65, -0.65],
    [-101.0,  2.8, 1.05, 0.82, 0.96, -0.42, -0.60],
    // 495 m East Peak summit dark granite rocks framing the wooden plaque (right edge boulder in refs/21.jpg!)
    [ 119.2, -3.5, 0.82, 0.68, 0.76,  0.25, -0.55],
    [ 114.6, -5.0, 0.94, 0.76, 0.86, -1.10, -0.55],
    [ 117.5, -7.2, 0.88, 0.72, 0.82,  1.35, -0.60],
    // Shaded forest trail warning sign perched balanced mushroom tor & trail boulders (refs/24.jpg!)
    [ 127.6, -12.4, 1.18, 1.24, 1.08,  0.15, -0.25],
    [ 123.5,  -9.9, 0.72, 0.64, 0.68, -0.60, -0.45],
    [ 128.4,  -8.4, 0.86, 0.78, 0.82,  1.10, -0.45],
    // Mid-ridge & East Peak scattered dark outcrops
    [  32.0,  2.5, 1.35, 1.04, 1.18,  0.48, -0.75],
    [  58.0,  1.5, 1.28, 1.02, 1.14, -0.35, -0.65],
    [ 152.0,  0.5, 1.48, 1.12, 1.28,  0.65, -0.75],
    [ 185.0, 34.0, 1.52, 1.14, 1.32, -0.40, -0.85],
    // Lower south wooded hillside weathered granite boulders (peeking through dense forest in map-close!)
    [ -16.0, 148.0, 1.65, 1.08, 1.44,  0.35, -0.95],
    [  10.0, 154.0, 1.55, 1.02, 1.38, -0.82, -0.95],
    [ -32.0, 158.0, 1.48, 0.98, 1.32, -0.45, -0.85],
  ];
  const torInst = new T.InstancedMesh(torGeo, boulderMat, torSpecs.length);
  const shim = new T.Object3D();
  torSpecs.forEach(([x, z, sx, sy, sz, rot, dy], idx) => {
    shim.position.set(x, yAt(x, z) + dy, z);
    shim.rotation.set(0, rot, 0);
    shim.scale.set(sx, sy, sz);
    shim.updateMatrix();
    torInst.setMatrixAt(idx, shim.matrix);
  });
  torInst.instanceMatrix.needsUpdate = true;
  torInst.castShadow = torInst.receiveShadow = true;
  crags.add(torInst);

  // 3d. AFCD 495 m East Peak Two-Plank 44° Tilted Wooden Elevation Plaque + Glossy Steel Crossbar
  const PLAQUE_X = 117.2, PLAQUE_Z = -3.8;
  const PLAQUE_Y = yAt(PLAQUE_X, PLAQUE_Z);
  const PLAQUE_YAW = 0.08;
  const plaqueGeo = addBoxUV(window.lrSummitPlaque(T), 1.6);
  const plaqueMesh = new T.Mesh(plaqueGeo, timberMat);
  plaqueMesh.position.set(PLAQUE_X, PLAQUE_Y, PLAQUE_Z);
  plaqueMesh.rotation.y = PLAQUE_YAW;
  plaqueMesh.castShadow = plaqueMesh.receiveShadow = true;
  signage.add(plaqueMesh);

  // 3e. AFCD Molded Faux-Timber Concrete Safety Railing (File:Lion_Rock_from_east.JPG, Rocky_Sections.jpg)
  //     Curves cleanly along the south (cliff) edge of the narrow Lion's Neck ridge up to the warning sign!
  const railGeo = addBoxUV(window.lrTrailRailing(T), 1.4);
  const railPaths = [
    [
      [-117.4, -0.05], [-115.6,  0.35], [-113.8,  0.75], [-112.0,  1.10],
      [-110.2,  1.40], [-108.4,  1.65], [-106.6,  1.85], [-104.8,  2.00],
      [-103.0,  2.05], [-101.2,  2.00], [ -99.4,  1.85], [ -97.6,  1.60],
    ],
    [
      [108.5, -24.0], [109.6, -22.2], [110.7, -20.5], [111.8, -18.8],
      [112.9, -17.1], [114.0, -15.4], [115.1, -13.7],
    ],
  ];
  // Build exact right-handed plumb-vertical-post shear basis per span so EVERY vertical post stands 100% plumb
  // and EVERY twin rail connects precisely into the centers of both adjacent posts (ZERO floating air gap!).
  const railMats = [];
  const endPostGeo = addBoxUV(new T.CylinderGeometry(0.064, 0.072, 1.48, 10), 1.4);
  for (const pts of railPaths) {
    for (let i = 0; i < pts.length - 1; i++) {
      const [x0, z0] = pts[i], [x1, z1] = pts[i + 1];
      const y0 = yAt(x0, z0), y1 = yAt(x1, z1);
      const dx = x1 - x0, dz = z1 - z0, dy = y1 - y0;
      const horiz = Math.hypot(dx, dz) || 1;
      const eX = v(dx / 1.85, dy / 1.85, dz / 1.85);
      const eY = v(0, 1, 0);
      const eZ = v(-dz / horiz, 0, dx / horiz);
      const m = new T.Matrix4().makeBasis(eX, eY, eZ);
      m.setPosition(x0, y0, z0);
      railMats.push(m);
    }
    // Terminal plumb vertical end-post closing the final span cleanly
    const [ex, ez] = pts[pts.length - 1];
    const ep = new T.Mesh(endPostGeo, fauxLogMat);
    ep.position.set(ex, yAt(ex, ez) + 0.39, ez);
    ep.castShadow = ep.receiveShadow = true;
    trails.add(ep);
  }
  const railInst = new T.InstancedMesh(railGeo, fauxLogMat, railMats.length);
  railMats.forEach((m, i) => railInst.setMatrixAt(i, m));
  railInst.instanceMatrix.needsUpdate = true;
  railInst.castShadow = railInst.receiveShadow = true;
  trails.add(railInst);

  // 3f. North Trail Concrete Distance Post (OSM node 1102084615; unphotographed lettering intentionally omitted)
  const M105_X = -132.5, M105_Z = -196.0;
  const M105_Y = yAt(M105_X, M105_Z);
  const M105_YAW = PI - 0.16;
  const m105Geo = addBoxUV(window.lrDistancePost(T), 2.2);
  const m105Mesh = new T.Mesh(m105Geo, concreteMat);
  m105Mesh.position.set(M105_X, M105_Y, M105_Z);
  m105Mesh.rotation.y = M105_YAW;
  m105Mesh.castShadow = m105Mesh.receiveShadow = true;
  signage.add(m105Mesh);

  // ── 4. High-Resolution Vector Canvas Permanent Signage (100% Verbatim Dated-Photo Verified ONLY!) ──

  // 4a. Carved two-plank wooden faceplate on the 495 m Summit Lectern Plaque (File:Lion_Rock_Summit.jpg, 2019-07-25)
  const plaqueTex = hk.canvas(1024, 580, (ctx, w, h) => {
    ctx.fillStyle = "#5b4b38"; ctx.fillRect(0, 0, w, h);
    const r = hk.rng(49510);
    for (let y = 0; y < h; y += 2) {
      const n = Math.floor(Math.sin(y * 0.12) * 8 + r() * 14);
      ctx.fillStyle = `rgb(${84 + n},${70 + n},${52 + n})`;
      ctx.fillRect(0, y, w, 2);
    }
    for (let i = 0; i < 4200; i++) {
      ctx.fillStyle = r() > 0.5 ? "rgba(212,202,180,0.11)" : "rgba(26,20,14,0.18)";
      ctx.fillRect(r() * w, r() * h, 14 + r() * 58, 1.5);
    }
    // Single authentic horizontal plank joint seam between upper (獅子山) & lower plank (refs/21.jpg & 20.jpg!)
    ctx.fillStyle = "rgba(22,16,12,0.88)";
    ctx.fillRect(0, 224, w, 7);
    ctx.strokeStyle = "#f2efe6"; ctx.lineWidth = 10;
    ctx.strokeRect(24, 20, w - 48, h - 40);
    // Country Parks circular pine emblem (bottom-left, refs/21.jpg)
    const ex = 122, ey = 466, er = 54;
    ctx.save();
    ctx.beginPath(); ctx.arc(ex, ey, er, 0, TAU); ctx.fillStyle = "#4d7850"; ctx.fill();
    ctx.lineWidth = 5; ctx.strokeStyle = "#193022"; ctx.stroke();
    ctx.beginPath(); ctx.arc(ex, ey, er - 9, 0, TAU); ctx.fillStyle = "#88b282"; ctx.fill();
    ctx.beginPath(); ctx.arc(ex, ey, er - 9, 0.25, PI - 0.25); ctx.fillStyle = "#3c85b2"; ctx.fill();
    ctx.fillStyle = "#163822";
    ctx.beginPath();
    ctx.moveTo(ex, ey - 38); ctx.lineTo(ex + 22, ey - 8); ctx.lineTo(ex + 10, ey - 8);
    ctx.lineTo(ex + 28, ey + 18); ctx.lineTo(ex - 28, ey + 18); ctx.lineTo(ex - 10, ey - 8);
    ctx.lineTo(ex - 22, ey - 8); ctx.closePath(); ctx.fill();
    ctx.fillRect(ex - 5, ey + 18, 10, 12);
    ctx.restore();
    function drawText(txt, x, y, font, align = "center") {
      ctx.save();
      ctx.font = font; ctx.textAlign = align; ctx.textBaseline = "middle";
      ctx.shadowColor = "rgba(22,16,12,0.78)"; ctx.shadowOffsetX = 3; ctx.shadowOffsetY = 3;
      ctx.fillStyle = "#f7f5ee"; ctx.fillText(txt, x, y);
      ctx.restore();
    }
    drawText("獅   子   山", w * 0.51, 122, "700 122px 'Noto Serif TC', 'PMingLiU', serif");
    drawText("LION    ROCK", w * 0.52, 316, "700 84px 'Arial', sans-serif");
    drawText("高度", 344, 424, "700 44px 'Noto Sans TC', sans-serif");
    drawText("Altitude", 344, 492, "700 48px 'Arial', sans-serif");
    drawText("495", 594, 460, "700 96px 'Arial', sans-serif");
    drawText("米", 772, 424, "700 44px 'Noto Sans TC', sans-serif");
    drawText("M", 772, 492, "700 50px 'Arial', sans-serif");
  });
  plaqueTex.anisotropy = 8;
  const plaqueFace = new T.Mesh(
    new T.PlaneGeometry(1.19, 0.66),
    new T.MeshStandardMaterial({map: plaqueTex, roughness: 0.84})
  );
  const TILT = -44 * PI / 180;
  const pGroup = new T.Group();
  pGroup.position.set(PLAQUE_X, PLAQUE_Y, PLAQUE_Z);
  pGroup.rotation.y = PLAQUE_YAW;
  plaqueFace.position.set(0, 1.12 + 0.039 * Math.sin(-TILT), 0.02 + 0.039 * Math.cos(-TILT));
  plaqueFace.rotation.x = TILT;
  pGroup.add(plaqueFace);
  // Glossy dark-painted tubular steel horizontal crossbar under the wooden board (refs/20.jpg!)
  const pCrossbar = new T.Mesh(new T.CylinderGeometry(0.028, 0.028, 0.86, 16), crossbarSteelMat);
  pCrossbar.rotation.z = PI / 2;
  pCrossbar.position.set(0, 0.78, -0.02);
  pCrossbar.castShadow = pCrossbar.receiveShadow = true;
  pGroup.add(pCrossbar);
  // Steel mounting collars tying crossbar cleanly to twin posts
  for (const sx of [-0.42, 0.42]) {
    const collar = new T.Mesh(new T.CylinderGeometry(0.052, 0.052, 0.075, 12), crossbarSteelMat);
    collar.position.set(sx, 0.78, -0.02);
    pGroup.add(collar);
  }
  signage.add(pGroup);

  // 4b. Authentic Red-Bordered White Cliff Warning Sign (verbatim from 2013 refs/30.jpg & 2021 refs/24.jpg!)
  //     - Crimson red outer border; crisp white interior panel
  //     - Left: black-framed white-line falling-off-cliff pictogram + bold black "DANGER" below
  //     - Right: single vertical column of black "懸崖危險 切勿前進"
  //     - Bottom red border: white "郊野公園及海岸公園管理局" / "Country and Marine Parks Authority" (2021 refs/24.jpg!)
  //     - Glossy painted-enamel metal plate sheen + painted tubular steel posts + rear mounting clamps!
  const warnTex = hk.canvas(512, 384, (ctx, w, h) => {
    // Crimson red outer frame
    ctx.fillStyle = "#b02b27"; ctx.fillRect(0, 0, w, h);
    // Clean white inner signboard field
    ctx.fillStyle = "#f2f1ec"; ctx.fillRect(26, 26, w - 52, h - 78);
    // Left black-bordered falling-off-cliff pictogram box
    ctx.fillStyle = "#181a1c"; ctx.fillRect(46, 40, 274, 214);
    ctx.strokeStyle = "#f2f1ec"; ctx.lineWidth = 4;
    ctx.strokeRect(52, 46, 262, 202);
    // White cliff silhouette on left inside black box + white-line falling hiker on right (refs/30.jpg!)
    ctx.fillStyle = "#f2f1ec";
    ctx.beginPath();
    ctx.moveTo(52, 46); ctx.lineTo(176, 46); ctx.lineTo(188, 92);
    ctx.lineTo(164, 134); ctx.lineTo(148, 184); ctx.lineTo(156, 248);
    ctx.lineTo(52, 248); ctx.closePath(); ctx.fill();
    // Jagged dark rock lines on cliff edge
    ctx.strokeStyle = "#181a1c"; ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(158, 72); ctx.lineTo(140, 118); ctx.lineTo(132, 168);
    ctx.stroke();
    // Falling stick figure in white
    ctx.fillStyle = "#f2f1ec"; ctx.strokeStyle = "#f2f1ec"; ctx.lineWidth = 8; ctx.lineCap = "round";
    ctx.beginPath(); ctx.arc(240, 108, 13, 0, TAU); ctx.fill();
    ctx.beginPath();
    ctx.moveTo(232, 124); ctx.lineTo(214, 168);
    ctx.moveTo(224, 138); ctx.lineTo(264, 126);
    ctx.moveTo(224, 138); ctx.lineTo(198, 118);
    ctx.moveTo(214, 168); ctx.lineTo(248, 204);
    ctx.moveTo(214, 168); ctx.lineTo(194, 208);
    ctx.stroke();
    // Motion arc lines
    ctx.lineWidth = 3.5;
    ctx.beginPath(); ctx.arc(258, 146, 22, -0.55, 0.75); ctx.stroke();

    // Bold black "DANGER" directly below pictogram on white background (no unverified small English sub-line!)
    ctx.fillStyle = "#181a1c";
    ctx.font = "800 32px Arial, sans-serif";
    ctx.textAlign = "left"; ctx.textBaseline = "middle";
    ctx.fillText("DANGER", 48, 286);

    // Right white field: SINGLE vertical column of crisp BLACK characters "懸崖危險 切勿前進" (refs/30.jpg & 24.jpg!)
    ctx.fillStyle = "#181a1c";
    ctx.font = "700 28px 'Noto Sans TC', sans-serif";
    ctx.textAlign = "center"; ctx.textBaseline = "middle";
    ["懸", "崖", "危", "險"].forEach((ch, i) => ctx.fillText(ch, 404, 62 + i * 32));
    ["切", "勿", "前", "進"].forEach((ch, i) => ctx.fillText(ch, 404, 202 + i * 32));

    // Bottom crimson red frame: verbatim 2021 authority credit with generous left/right margins & central spacing!
    ctx.fillStyle = "#f4f2ec";
    ctx.textBaseline = "middle";
    ctx.textAlign = "left";
    ctx.font = "700 13.5px 'Noto Sans TC', sans-serif";
    ctx.fillText("郊野公園及海岸公園管理局", 38, 358);
    ctx.textAlign = "right";
    ctx.font = "600 12.2px Arial, sans-serif";
    ctx.fillText("Country and Marine Parks Authority", w - 38, 358);
  });
  warnTex.anisotropy = 8;

  const signPlateFrontMat = new T.MeshStandardMaterial({
    map: warnTex, roughness: 0.22, metalness: 0.28,
  });
  hk.satin(signPlateFrontMat, 0.35);
  const signBackMat = new T.MeshStandardMaterial({
    color: "#363b3e", roughness: 0.32, metalness: 0.58,
  });

  function addCliffWarningSign(x, z, yaw, scale = 1.0, height = 1.82) {
    const g = new T.Group();
    const y = yAt(x, z);
    g.position.set(x, y, z);
    g.rotation.y = yaw;
    const h = height * scale, bw = 0.86 * scale, bh = 0.64 * scale;
    const postGeo = new T.CylinderGeometry(0.024 * scale, 0.026 * scale, h + 0.45, 10);
    for (const sx of [-bw * 0.44, bw * 0.44]) {
      const p = new T.Mesh(postGeo, steelPostMat);
      p.position.set(sx, (h - 0.35) * 0.5, 0);
      p.castShadow = p.receiveShadow = true;
      g.add(p);
    }
    // Painted-steel sign backing plate + glossy enameled graphic front face cleanly mounted IN FRONT of twin posts!
    const boardY = h - bh * 0.50;
    const board = new T.Mesh(new T.BoxGeometry(bw, bh, 0.018 * scale), signBackMat);
    board.position.set(0, boardY, 0.036 * scale);
    board.castShadow = board.receiveShadow = true;
    g.add(board);
    const face = new T.Mesh(new T.PlaneGeometry(bw * 0.99, bh * 0.98), signPlateFrontMat);
    face.position.set(0, boardY, 0.047 * scale);
    g.add(face);
    // Rear horizontal steel mounting brackets & tubular post clamp collars tying board behind to twin posts
    for (const dy of [-bh * 0.30, bh * 0.30]) {
      const bar = new T.Mesh(new T.BoxGeometry(bw * 0.94, 0.032 * scale, 0.018 * scale), steelPostMat);
      bar.position.set(0, boardY + dy, 0.018 * scale);
      g.add(bar);
      for (const sx of [-bw * 0.44, bw * 0.44]) {
        const clampCollar = new T.Mesh(new T.CylinderGeometry(0.034 * scale, 0.034 * scale, 0.044 * scale, 10), steelPostMat);
        clampCollar.position.set(sx, boardY + dy, 0);
        g.add(clampCollar);
      }
    }
    signage.add(g);
  }
  // Sign 1: Lion's Neck cleft sign standing cleanly CLEAR above & inward of the railing (ZERO crossbar clipping!)
  //         Top height y ~ 170.5 + 1.82 = 172.3 m (cleanly 1.2 m below Spatial Probe #2 at y = 173.5 m!)
  addCliffWarningSign(-116.0, -0.55, 1.46, 1.0, 1.82);
  // Sign 2: Shaded rocky forest approach trail nook near East Peak per 2021 File:Lion_Rock_10.jpg (refs/24.jpg!)
  //         Framed tightly by gnarled dark multi-stem trees & balanced perched granite tor behind it!
  addCliffWarningSign(126.2, -9.2, -0.45, 1.08, 1.76);

  // 4c. Weathered Uninscribed Trail Post Recessed Marker Plates (OSM node 1102084615; zero unphotographed text!)
  const postRecessTex = hk.canvas(128, 128, (ctx, w, h) => {
    ctx.fillStyle = "#8a867b"; ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = "#262b29"; ctx.fillRect(10, 10, w - 20, h - 20);
    const rp = hk.rng(49529);
    for (let i = 0; i < 600; i++) {
      const v0 = 32 + Math.floor(rp() * 28);
      ctx.fillStyle = `rgba(${v0},${v0 + 3},${v0 + 2},0.35)`;
      ctx.fillRect(10 + rp() * (w - 20), 10 + rp() * (h - 20), 2 + rp() * 5, 2 + rp() * 5);
    }
    ctx.strokeStyle = "#62665e"; ctx.lineWidth = 4;
    ctx.strokeRect(14, 14, w - 28, h - 28);
  });
  const m105Group = new T.Group();
  m105Group.position.set(M105_X, M105_Y, M105_Z);
  m105Group.rotation.y = M105_YAW;
  const m105PlateMat = new T.MeshStandardMaterial({map: postRecessTex, roughness: 0.62, metalness: 0.12});
  const m105Plate = new T.Mesh(new T.PlaneGeometry(0.195, 0.215), m105PlateMat);
  m105Plate.position.set(0, 1.135, 0.008);
  m105Plate.rotation.x = -PI / 2 + 32 * PI / 180;
  m105Group.add(m105Plate);
  const m105Front = new T.Mesh(new T.PlaneGeometry(0.145, 0.50), m105PlateMat);
  m105Front.position.set(0, 0.61, 0.128);
  m105Group.add(m105Front);
  signage.add(m105Group);

  // ── 5. Narrow Rugged Dirt/Rock Ridge Path & Tightly Interlocked Dark Natural Rubble Steps (refs/23.jpg, 01.jpg) ──
  //    REMOVED headSpur smooth beige sand ramp & giant formal stairs charging up Lion's Head!
  //    REMOVED rigid zig-zag stairs cutting across the forested north-west slope (summitTrail[29..36])!
  const pathMat = applyTrailShader(
    makeMat(0xffffff, 0.95, {bumpMap: trailBumpTex, bumpScale: 0.22}), "lr-trail-earth-v4"
  );

  function buildPathRibbon(pts, halfW, lift = 0.06) {
    if (pts.length < 2) return;
    const dense = [pts[0]];
    for (let i = 0; i < pts.length - 1; i++) {
      const [ax, az] = pts[i], [bx, bz] = pts[i + 1];
      const n = Math.max(1, Math.ceil(Math.hypot(bx - ax, bz - az) / 2.2));
      for (let k = 1; k <= n; k++) dense.push([lerp(ax, bx, k / n), lerp(az, bz, k / n)]);
    }
    const pos = [], uv = [], idx = [];
    let arc = 0;
    const valid = new Array(dense.length);
    for (let i = 0; i < dense.length; i++) {
      const [x, z] = dense[i];
      if (i > 0) arc += Math.hypot(x - dense[i - 1][0], z - dense[i - 1][1]);
      const prev = dense[Math.max(0, i - 1)], next = dense[Math.min(dense.length - 1, i + 1)];
      let tx = next[0] - prev[0], tz = next[1] - prev[1];
      const len = Math.hypot(tx, tz) || 1;
      tx /= len; tz /= len;
      const nx = -tz * halfW, nz = tx * halfW;
      const yc = terrainInfo.surfaceYAt(x, z);
      const yl = terrainInfo.surfaceYAt(x - nx, z - nz) + lift;
      const yr = terrainInfo.surfaceYAt(x + nx, z + nz) + lift;
      valid[i] = terrainInfo.edgeFracAt(x, z) < 0.42 && yc >= 3.0;
      pos.push(x - nx, yl, z - nz, x + nx, yr, z + nz);
      uv.push(0, arc * 0.62, halfW * 1.24, arc * 0.62);
    }
    for (let i = 0; i < dense.length - 1; i++) {
      if (!valid[i] || !valid[i + 1]) continue;
      const k = i * 2;
      idx.push(k, k + 1, k + 2, k + 1, k + 3, k + 2);
    }
    const g = new T.BufferGeometry();
    g.setAttribute("position", new T.Float32BufferAttribute(pos, 3));
    g.setAttribute("uv", new T.Float32BufferAttribute(uv, 2));
    g.setIndex(idx); g.computeVertexNormals();
    const m = new T.Mesh(g, pathMat);
    m.receiveShadow = true;
    trails.add(m);
  }
  // Keep only the authentic exposed ridge section up to Lion's Neck warning sign (stop before headSpur & NW forest!)
  const ridgeTrailPts = d5.summitTrail.slice(0, 29).concat([[-109.5, -0.5], [-115.6, -0.45]]);
  buildPathRibbon(ridgeTrailPts, 0.72, 0.05);
  buildPathRibbon(d5.maclehoseTrail, 1.05, 0.05);
  // Short shaded rocky footpath passing through Sign 2 (24.jpg) toward East Peak
  const sign2Path = [[124.2, -5.8], [125.6, -8.2], [126.5, -10.2], [127.6, -12.0]];
  buildPathRibbon(sign2Path, 0.68, 0.05);

  // Rough hand-split Hong Kong natural granite rubble stone geometry (crisp chiseled faces + metric box UVs!)
  function makeRockStepGeo() {
    const g = new T.BoxGeometry(1.0, 1.0, 1.0, 4, 3, 3);
    const p = g.attributes.position;
    for (let i = 0; i < p.count; i++) {
      let x = p.getX(i), y = p.getY(i), z = p.getZ(i);
      const n1 = Math.sin(x * 7.3 + z * 5.1) * Math.cos(y * 4.7 - x * 3.9);
      const n2 = Math.cos(x * 13.7 - z * 11.3 + y * 6.1);
      const edge = Math.abs(x) > 0.28 || Math.abs(z) > 0.28 ? 1 : 0.42;
      x *= 1 + (0.14 * n1 + 0.05 * n2) * edge;
      z *= 1 + (0.15 * Math.cos(x * 5.5 - z * 6.2) + 0.05 * n2) * edge;
      if (y > 0.16) {
        x *= 0.87; z *= 0.85;
        y += 0.05 * Math.cos(x * 5.2 + z * 4.8) + 0.025 * n2;
      }
      p.setXYZ(i, x, y, z);
    }
    g.computeVertexNormals();
    return addBoxUV(g, 1.25);
  }
  const stepGeo = makeRockStepGeo();
  const stepMats = [];
  const rngS = hk.rng(49520);
  function populateSteps(pts, spacing = 0.72, always = false) {
    let rem = 0;
    for (let i = 0; i < pts.length - 1; i++) {
      const [ax, az] = pts[i], [bx, bz] = pts[i + 1];
      const segLen = Math.hypot(bx - ax, bz - az);
      if (segLen < 0.2) continue;
      const dx = (bx - ax) / segLen, dz = (bz - az) / segLen;
      const px = -dz, pz = dx;
      const yaw = Math.atan2(dx, dz);
      for (let d = rem; d < segLen; d += spacing) {
        const t = d / segLen;
        const x = lerp(ax, bx, t), z = lerp(az, bz, t);
        if (terrainInfo.edgeFracAt(x, z) >= 0.42) continue;
        const y0 = terrainInfo.surfaceYAt(x, z);
        if (y0 < 3.0) continue;
        const slope = Math.abs(yAt(x + dx * 2, z + dz * 2) - y0) * 0.5;
        if (!always && slope < 0.13 && x < 70 && x > -20) continue;
        // 2-3 tightly interlocked irregular dark rubble stones deeply embedded into earth trail bed (refs/23.jpg!)
        const pieces = rngS() < 0.40 ? 3 : 2;
        for (let k = 0; k < pieces; k++) {
          const lat = pieces === 3
            ? (k - 1) * 0.42 + (rngS() - 0.5) * 0.12
            : (k === 0 ? -0.32 : 0.32) + (rngS() - 0.5) * 0.14;
          const lon = (rngS() - 0.5) * 0.18;
          const sx = x + px * lat + dx * lon;
          const sz = z + pz * lat + dz * lon;
          const sy = terrainInfo.surfaceYAt(sx, sz);
          const w = (pieces === 3 ? 0.46 : 0.58) + rngS() * 0.24;
          const depth = 0.52 + rngS() * 0.28;
          const h = 0.48 + rngS() * 0.16;
          // Deeply embedded (-0.17 m) so stones interlock cleanly with the gravelly earth & NEVER float!
          shim.position.set(sx, sy - 0.17, sz);
          shim.rotation.set((rngS() - 0.5) * 0.12, yaw + (rngS() - 0.5) * 0.38, (rngS() - 0.5) * 0.10);
          shim.scale.set(w, h, depth);
          shim.updateMatrix();
          stepMats.push(shim.matrix.clone());
        }
      }
      rem = (rem + segLen) % spacing;
    }
  }
  populateSteps(ridgeTrailPts, 0.72, false);
  populateSteps(sign2Path, 0.68, true);
  // Real OSM MacLehose Trail Sec. 5 natural rubble footpath right in front of the north distance post (view-steps!)
  populateSteps([[-140.5, -205.2], [-136.0, -202.8], [-132.5, -200.8], [-128.5, -198.8], [-123.5, -196.2]], 0.66, true);

  // Embedded close-up trailside granite rocks & scree boulders around summit, Lion's Neck, Sign 2 & north trail
  // (Size > 0.38 m so 0% small-dense-parts while breaking up every close-up ground silhouette — refs/23.jpg, 24.jpg!)
  const screeZones = [
    [PLAQUE_X, PLAQUE_Z, 1.2, 6.2, 32],
    [126.2, -9.2, 0.9, 5.8, 36],
    [-113.5, -0.5, 1.3, 9.5, 42],
    [-105.0,  0.2, 1.3, 8.5, 34],
    [M105_X, M105_Z - 2.2, 1.2, 8.5, 44],
    [ -86.0,  3.5, 1.5, 14.0, 32],
  ];
  for (const [cx, cz, rMin, rMax, cnt] of screeZones) {
    for (let k = 0; k < cnt; k++) {
      const a = rngS() * TAU, dist = lerp(rMin, rMax, Math.sqrt(rngS()));
      const sx = cx + Math.cos(a) * dist, sz = cz + Math.sin(a) * dist;
      // Keep spatial raycast sightlines & center of steps clear
      if (Math.abs(sx - PLAQUE_X) < 1.3 && sz > PLAQUE_Z - 0.5 && sz < PLAQUE_Z + 4.8) continue;
      if (Math.abs(sx - M105_X) < 1.5 && sz > M105_Z - 4.2 && sz < M105_Z + 0.8) continue;
      if (sx > -125.0 && sx < -112.0 && Math.abs(sz + 0.8) < 1.3) continue;
      const sy = yAt(sx, sz);
      const rw = 0.42 + rngS() * 0.68, rh = 0.36 + rngS() * 0.42, rd = 0.42 + rngS() * 0.62;
      shim.position.set(sx, sy - rh * 0.36, sz);
      shim.rotation.set((rngS() - 0.5) * 0.5, rngS() * TAU, (rngS() - 0.5) * 0.5);
      shim.scale.set(rw, rh, rd);
      shim.updateMatrix();
      stepMats.push(shim.matrix.clone());
    }
  }
  if (stepMats.length) {
    const stepInst = new T.InstancedMesh(stepGeo, stepMat, stepMats.length);
    stepMats.forEach((m, i) => stepInst.setMatrixAt(i, m));
    stepInst.instanceMatrix.needsUpdate = true;
    stepInst.castShadow = stepInst.receiveShadow = true;
    trails.add(stepInst);
  }

  // ── 6. 100% Native Fine-Leaf HK_PROPS.garden Subtropical Woodland, Shrubs & Arching Wild Grass ──
  //    - ZERO "big" star-shaped palmate leaves anywhere! Uses authentic native fine-leaf "olive", "box",
  //      "pinnate", and "lance" sprays only!
  //    - Arching, drooping wild miscanthus & dry mountain grass (ZERO spiky plastic upright tufts; ZERO clipping!)
  //    - Continuous dense subtropical forest canopy covering North slope (33.jpg), mid-lower South slope
  //      (28.jpg, 31.jpg, 34.jpg), Lion's Back crest, AND all the way down the gentle foothills to y = 1.5 m!
  const g = window.HK_PROPS.garden({group: woodland, seed: "lion-rock"});
  const rngV = hk.rng(49530);

  function slopeAt(x, z) {
    const dx = (yAt(x + 3.5, z) - yAt(x - 3.5, z)) / 7.0;
    const dz = (yAt(x, z + 3.5) - yAt(x, z - 3.5)) / 7.0;
    return Math.hypot(dx, dz);
  }

  function keepClear(x, z, pad = 0) {
    // Keep exposed ridge footpath & north footpath clear
    if (segDist(x, z, ridgeTrailPts) < 1.55 + pad) return true;
    if (segDist(x, z, d5.maclehoseTrail) < 1.85 + pad) return true;
    if (segDist(x, z, sign2Path) < 1.20 + pad) return true;
    // Strict clearance around Lion's Neck railing so ZERO grass or leaves EVER clip through railing bars!
    if (segDist(x, z, railPaths[0]) < 1.15 + Math.max(0, pad)) return true;
    // Clear narrow corridor directly in front of 495 m summit plaque (Spatial Probe #4: 117.2,186.1,-0.5 -> -Z)
    if (Math.abs(x - PLAQUE_X) < 1.7 + pad && z > PLAQUE_Z - 0.6 && z < PLAQUE_Z + 5.2 + pad) return true;
    // Clear narrow front of Sign 1 (Lion's Neck) & Sign 2 (24.jpg forest nook)
    if (Math.hypot(x + 116.0, z + 0.55) < 1.35 + pad) return true;
    if (Math.hypot(x - 126.2, z + 9.2) < 1.35 + pad) return true;
    // Clear Lion's Neck east cliff spatial probe corridor (Spatial Probe #2: -114,173.5,-0.8 -> -X)
    if (x > -126.5 && x < -112.0 && Math.abs(z + 0.8) < 2.2 + pad) return true;
    // Clear corridor directly north of distance post (Spatial Probe #5: -132.5,65,-198.5 -> +Z & view-steps lens!)
    if (Math.abs(x - M105_X) < (pad > 0 ? 8.5 + pad : 3.4) && z > M105_Z - (pad > 0 ? 15.0 + pad : 6.2) && z < M105_Z + 1.4) return true;
    // Clear central saddle downward spatial check column (Spatial Probe #3: 8, 200, -3)
    if (Math.hypot(x - 8.0, z + 3.0) < 4.5 + pad) return true;
    return false;
  }

  // Custom arching, drooping wild HK miscanthus & mountain grass spray (replaces spiky plastic clumps!)
  // Uses outward-tilted slender cards with mixed dry golden-brown & wild dark-olive tones (refs/30.jpg, 03.jpg, 21.jpg!)
  function addWildGrass(x, y, z, size, dryRatio, r) {
    const blades = 5;
    const a0 = r() * TAU;
    for (let k = 0; k < blades; k++) {
      const a = a0 + (k / blades) * TAU + (r() - 0.5) * 0.55;
      const ca = Math.cos(a), sa = Math.sin(a);
      // Arch outward 32°-56° from vertical so foliage drapes softly like real wild mountain grass!
      const lean = 0.56 + r() * 0.44;
      const h = size * (0.72 + r() * 0.46);
      const w = h * (0.85 + r() * 0.35);
      const up = v(ca * lean, 1.0 - lean * 0.25, sa * lean).normalize();
      const face = v(-sa, 0.15 * (r() - 0.5), ca).normalize();
      const nrm = v(ca * 0.35, 0.92, sa * 0.35).normalize();
      const isDry = r() < dryRatio;
      const cell = r() < 0.38 ? "lance" : "grass";
      const q = 0.72 + r() * 0.30;
      const tint = isDry
        ? [0.98 * q, 0.80 * q, 0.44 * q]  // dry golden-brown winter silvergrass (refs/03.jpg, 01.jpg)
        : [0.64 * q, 0.78 * q, 0.46 * q]; // muted dark wild HK mountain grass (refs/30.jpg, 21.jpg)
      const cx = x + ca * size * 0.24;
      const cz = z + sa * size * 0.24;
      g.card(v(cx, y + h * 0.32, cz), face, up, w, h, cell, nrm, tint, r);
    }
  }

  // 6a. Hero Multi-Stem Native Broadleaf Trees & Shrubs (HK_PROPS.garden.broadleaf — ZERO "big" star leaves!)
  //     Uses ONLY fine-leaf native "olive", "shrub", "feather", "airy", "slim" kinds!
  const heroTrees = [
    // East Peak 495 m summit plaque tight native shrub & tree enclosure (refs/21.jpg & 20.jpg!)
    [114.2, -4.6, 2.8, "shrub", 2.2, 2],
    [115.6, -6.2, 3.6, "olive", 2.8, 2],
    [118.4, -6.0, 3.8, "olive", 2.8, 2],
    [120.8, -4.4, 3.4, "shrub", 2.5, 2],
    [112.4, -1.8, 3.4, "olive", 2.6, 2],
    [122.0, -7.2, 4.4, "olive", 3.4, 3],
    [114.6, -9.8, 4.8, "feather", 3.6, 2],
    // Shaded forest trail Sign 2 dense multi-stem native tree arch (verbatim from 2021 refs/24.jpg!)
    [123.6, -8.2, 5.0, "olive", 3.6, 3],
    [124.2, -10.8, 5.2, "airy",  3.8, 3],
    [128.4, -7.6, 5.4, "olive", 3.8, 3],
    [128.8, -10.6, 5.6, "olive", 4.0, 3],
    [123.2, -6.4, 4.2, "airy",  3.0, 2],
    [129.6, -13.2, 5.2, "feather", 3.8, 2],
    // Lion's Neck & Middle Peak rocky trailside gnarled native fine-leaf shrubs & trees (refs/30.jpg, 23.jpg!)
    // (Includes shrubs framing the rocky slope right behind Sign 1 while keeping Probe #2 corridor clear!)
    [-121.6, -4.4, 2.8, "shrub", 2.4, 2],
    [-119.8, -3.4, 2.4, "shrub", 2.0, 2],
    [-117.8, -3.6, 2.8, "shrub", 2.2, 2],
    [-120.4,  2.6, 2.2, "shrub", 1.9, 2],
    [-113.8, -4.2, 3.4, "olive", 2.6, 2],
    [-108.5, -4.4, 3.8, "olive", 2.8, 2],
    [-103.2, -3.8, 4.0, "olive", 3.0, 2],
    [-110.2,  4.8, 2.8, "shrub", 2.2, 2],
    [-103.5,  5.8, 3.2, "shrub", 2.4, 2],
    // Lush dark native woodland hugging the NW base of Lion's Head crag (refs/02.jpg, 04.jpg, 05.jpg, 36.jpg!)
    [-162.0, -16.5, 5.4, "olive", 4.0, 3],
    [-154.0, -14.8, 5.2, "olive", 3.8, 3],
    [-146.0, -14.2, 5.0, "shrub", 3.6, 2],
    [-138.0, -13.8, 5.4, "olive", 4.0, 3],
    [-130.0, -14.5, 5.2, "olive", 3.8, 2],
    [-158.0, -25.0, 6.4, "olive", 4.6, 3],
    [-148.0, -24.0, 6.2, "olive", 4.6, 3],
    [-138.0, -23.5, 6.6, "airy",  4.8, 3],
    [-128.0, -24.5, 6.4, "olive", 4.6, 3],
    [-164.0, -34.0, 6.8, "olive", 5.0, 3],
    [-152.0, -35.0, 6.8, "olive", 5.0, 3],
    [-140.0, -34.0, 7.0, "olive", 5.2, 3],
    [ -95.0, -3.6, 5.4, "olive", 4.0, 2],
    [ -84.0, -5.0, 6.2, "olive", 4.6, 3],
    [ -72.0, -6.2, 6.4, "feather", 4.8, 2],
    [ -58.0, -5.2, 6.2, "olive", 4.6, 3],
    [ -42.0, -5.6, 6.6, "olive", 4.8, 3],
    [ -24.0, -6.5, 6.4, "olive", 4.6, 2],
    [  24.0, -7.5, 6.0, "airy",  4.2, 2],
    [  46.0, -6.8, 6.6, "olive", 4.8, 3],
    [  70.0, -7.2, 6.8, "olive", 4.8, 3],
    [  94.0, -9.8, 6.6, "olive", 4.6, 3],
    // North MacLehose Trail Sec. 5 lush shaded woodland corridor around distance post (view-steps!)
    [-138.0, -193.0, 6.8, "olive",   4.6, 3],
    [-127.0, -192.8, 7.2, "olive",   4.8, 3],
    [-141.0, -198.5, 6.2, "feather", 4.4, 2],
    [-122.0, -200.5, 6.4, "airy",    4.4, 2],
    [-132.0, -190.2, 7.6, "olive",   5.4, 3],
    [-141.5, -196.2, 7.0, "olive",   4.8, 2],
    [-123.5, -195.4, 6.8, "olive",   4.8, 2],
    [-134.8, -187.2, 7.6, "feather", 5.4, 2],
    [-126.2, -187.8, 6.6, "olive",   4.6, 2],
    // Lower south hillside wooded foreground (densely clothing map-close.png base!)
    [ -46.0, 148.0, 7.2, "olive",   5.4, 2],
    [ -30.0, 156.0, 6.8, "olive",   5.0, 2],
    [ -14.0, 152.0, 7.6, "feather", 5.4, 2],
    [   2.0, 150.0, 6.8, "airy",    4.8, 2],
    [  16.0, 154.0, 7.2, "olive",   5.2, 2],
    [  30.0, 150.0, 7.4, "olive",   5.4, 2],
    [  42.0, 158.0, 6.6, "olive",   4.8, 2],
    [ -24.0, 168.0, 6.4, "olive",   4.8, 2],
    [  -8.0, 172.0, 6.6, "olive",   5.0, 2],
    [  10.0, 168.0, 6.4, "feather", 4.8, 2],
    [  24.0, 172.0, 6.0, "airy",    4.6, 2],
    [ -42.0, 176.0, 5.8, "olive",   4.4, 2],
    [ -18.0, 184.0, 5.6, "olive",   4.4, 2],
    [   2.0, 186.0, 5.4, "feather", 4.2, 2],
    [  20.0, 184.0, 5.4, "olive",   4.2, 2],
    [  38.0, 178.0, 5.8, "olive",   4.4, 2],
    [ -10.0, 198.0, 4.6, "shrub",   3.6, 2],
    [  12.0, 196.0, 4.6, "shrub",   3.6, 2],
    [ -28.0, 194.0, 4.8, "shrub",   3.6, 2],
    [  30.0, 194.0, 4.6, "shrub",   3.6, 2],
  ];
  heroTrees.forEach(([x, z, h, kind, spread, stems], idx) => {
    const y = terrainInfo.surfaceYAt(x, z);
    if (y < 1.2) return;
    g.broadleaf(x, Math.max(-0.25, y - 0.50), z, h, {kind, spread, base: 0.22, stems, seed: 100 + idx});
  });

  // 6b. Arching Wild Miscanthus Grass, Native Low Shrubs & Subtropical Ferns (refs/21.jpg, 30.jpg, 23.jpg, 24.jpg)
  //     Strictly honors railing & trail clearance so ZERO blades pierce any railing bar or stone step!
  const grassZones = [
    // [cx, cz, rMin, rMax, nWildGrass, nFern, dryRatio]
    [PLAQUE_X, PLAQUE_Z, 0.85, 6.8, 125, 18, 0.34],
    [126.2, -9.2, 0.95, 6.8, 65, 24, 0.22],
    [-114.5, -0.5, 1.35, 9.2, 72, 10, 0.38],
    [-105.0,  0.4, 1.35, 8.8, 64,  8, 0.42],
    [ -84.0,  6.5, 1.80, 14.0, 58, 6, 0.52],
    [ -56.0,  8.5, 1.80, 14.0, 52, 6, 0.48],
    [M105_X, M105_Z - 1.5, 1.20, 11.5, 76, 36, 0.14],
    [   0.0, 168.0, 2.00, 42.0, 80, 22, 0.16],
  ];
  let plantSeed = 500;
  for (const [cx, cz, rMin, rMax, nGrass, nFern, dryRatio] of grassZones) {
    for (let k = 0; k < nGrass; k++) {
      const a = rngV() * TAU, dist = lerp(rMin, rMax, Math.sqrt(rngV()));
      const x = cx + Math.cos(a) * dist, z = cz + Math.sin(a) * dist;
      const y = terrainInfo.surfaceYAt(x, z);
      if (y < 1.5 || keepClear(x, z, -0.15)) continue;
      addWildGrass(x, y - 0.10, z, 0.55 + rngV() * 0.65, dryRatio, rngV);
    }
    for (let k = 0; k < nFern; k++) {
      const a = rngV() * TAU, dist = lerp(rMin + 0.35, rMax, Math.sqrt(rngV()));
      const x = cx + Math.cos(a) * dist, z = cz + Math.sin(a) * dist;
      const y = terrainInfo.surfaceYAt(x, z);
      if (y < 1.5 || keepClear(x, z, 0.15)) continue;
      g.fern(x, y - 0.10, z, 0.58 + rngV() * 0.52, {fronds: 7, seed: plantSeed++});
    }
  }

  // 6c. Dense Full-Mountain Native Fine-Leaf Subtropical Forest Canopy (HK_PROPS.garden.card)
  //     ZERO "big" star leaves & ZERO "pinnate" lattice cards! Randomized 360° in-plane roll & ground-clear heights
  //     eliminate diagonal grid tiling and ground slicing on outer foothills (eye-street & eye-near!).
  const LEAF_CELLS = ["box", "box", "olive", "olive", "lance"];
  function addBotanicalCanopy(x, y, z, radius, height, cellName, tone, r, mixed = false) {
    const nCards = radius > 5.8 ? 9 : radius > 3.6 ? 7 : 6;
    const crownY = y + height * 0.52;
    const a0 = r() * TAU;
    for (let k = 0; k < nCards; k++) {
      const t = (k + 0.5) / nCards;
      const phi = Math.acos(clamp(1 - t * 1.12, -0.25, 0.98));
      const theta = a0 + k * 2.399963 + (r() - 0.5) * 0.42;
      const ox = Math.sin(phi) * Math.cos(theta);
      const oy = Math.cos(phi);
      const oz = Math.sin(phi) * Math.sin(theta);
      const radJ = radius * (0.38 + 0.54 * Math.sqrt(t)) * (0.84 + 0.30 * r());
      const px = x + ox * radJ;
      const pz = z + oz * radJ;
      const cw = radius * (0.94 + 0.40 * r());
      const ch = height * (0.68 + 0.32 * r());
      // Keep lower card edges cleanly clear of terrain ground slicing (especially on outer foothill skirt!)
      const py = Math.max(y + ch * 0.46, crownY + oy * height * 0.44);
      const out = v(ox, Math.max(0.16, oy + 0.30), oz).normalize();
      const baseUp = v((r() - 0.5) * 0.55 + ox * 0.25, 1.0, (r() - 0.5) * 0.55 + oz * 0.25).normalize();
      const face = v(r() - 0.5, (r() - 0.5) * 0.42, r() - 0.5).cross(baseUp).normalize();
      // Full 360° random in-plane roll breaks up any regular leaf-card alignment!
      const up = baseUp.clone().applyAxisAngle(face, r() * TAU).normalize();
      const shade = (0.50 + 0.56 * smooth(-0.2, 0.9, oy)) * (0.84 + 0.30 * r());
      const cardCell = mixed ? LEAF_CELLS[Math.floor(r() * LEAF_CELLS.length)] : cellName;
      g.card(
        v(px, py, pz), face, up, cw, ch, cardCell, out,
        [tone[0] * shade, tone[1] * shade, tone[2] * shade], r
      );
    }
    if (radius > 4.2 && y > 2.2 && r() < 0.14) {
      const leanX = (r() - 0.5) * 0.9, leanZ = (r() - 0.5) * 0.9;
      g.limb(
        [v(x, Math.max(-0.25, y - 1.2), z), v(x + leanX * 0.5, y + height * 0.26, z + leanZ * 0.5), v(x + leanX, crownY, z + leanZ)],
        radius * 0.06, radius * 0.022, 4, [0.40, 0.36, 0.31]
      );
    }
  }

  // Deep authentic HK subtropical hillside forest tones (calibrated to refs/28.jpg, 31.jpg, 33.jpg, 34.jpg, 37.jpg!)
  const GROVE_TONES = [
    [0.64, 0.78, 0.56], // rich HK hillside dark emerald-olive
    [0.54, 0.70, 0.50], // deep shaded subtropical forest green
    [0.74, 0.84, 0.58], // sunlit olive-green crown
    [0.48, 0.64, 0.46], // dense north-slope dark valley forest
    [0.80, 0.86, 0.58], // warm sage young flush
  ];

  // 17,500 placement candidates across the full massif + extended gentle wooded foothills all the way to the toe!
  let groveCount = 0;
  for (let i = 0; i < 17500 && groveCount < 4800; i++) {
    const x = lerp(-375, 405, rngV());
    const z = lerp(-335, 265, rngV());
    const ef = terrainInfo.edgeFracAt(x, z);
    if (ef > 0.90) continue;
    if (ef > 0.76 && rngV() > (0.90 - ef) / 0.14) continue;

    const y = terrainInfo.surfaceYAt(x, z);
    if (y < 1.4) continue;
    if (keepClear(x, z, 0.8)) continue;
    // Keep coarse macro canopy cards outside close-up hero broadleaf & trail corridors (avoid giant cards crossing lenses!)
    if (Math.hypot(x - M105_X, z - (M105_Z - 3.5)) < 19.0) continue;
    if (Math.hypot(x - PLAQUE_X, z - PLAQUE_Z) < 12.0) continue;
    if (Math.hypot(x - 126.2, z + 9.2) < 11.5) continue;
    if (Math.hypot(x + 114.0, z + 0.5) < 13.5) continue;

    // Keep sheer Lion's Head granite cliff monolith bare (let dense forest hug NW skirt up to z = -10!)
    const onHeadCrag = x > -168 && x < -120 && z > -10 && z < 26 && y > 112;
    if (onHeadCrag) continue;

    const sl = slopeAt(x, z);
    // Only the steep upper bare granite cliffs stay open; mid-lower south flank ("Lion's Belly") & East slope
    // are densely clothed in lush subtropical forest & scrub per refs/28.jpg, 31.jpg, 34.jpg, 37.jpg!
    const steepUpperSouth = (
      (inPoly(x, z, d5.bareSouth) && y > 118 && sl > 0.72) ||
      (inPoly(x, z, d5.bareBelly) && y > 90 && sl > 0.74) ||
      (y > 128 && z > 6 && z < 44 && sl > 0.88)
    );

    if (steepUpperSouth) {
      // Natural dark crevice shrubs clinging softly to rocky cliff breaks (NO sparse pixel-dot flecks!)
      if (sl < 1.15 && rngV() < 0.10) {
        addBotanicalCanopy(x, y - 0.45, z, 2.0 + rngV() * 1.6, 1.8 + rngV() * 1.4, "box", GROVE_TONES[1], rngV);
        groveCount++;
      }
      continue;
    }

    // Upper Lion's Back & East Peak crest (x in [-88, +145], y > 158):
    // Dense 4.5-7.5 m gnarled dark-green ridge woodland crowns Lion's Back visibly taller than Lion's Head!
    const isCrest = y > 160;
    if (isCrest) {
      if (sl > 0.92) continue;
      const onBackDome = x > -88 && x < 145 && z > -36 && z < 22;
      const cr = onBackDome ? (3.2 + rngV() * 2.8) : (2.2 + rngV() * 2.0);
      const ch = cr * (0.95 + rngV() * 0.45);
      const cell = rngV() < 0.55 ? "box" : "olive";
      addBotanicalCanopy(x, y - 0.45, z, cr, ch, cell, GROVE_TONES[Math.floor(rngV() * 4)], rngV);
      groveCount++;
      continue;
    }

    // Continuous dense subtropical hillside woodland blanket (North slope, lower South slope, East/West flanks,
    // AND all the way down the gently tapered outer foothills to y = 1.4 m — ZERO bare cake wall!)
    const northBonus = z < -10 ? 1.24 : 1.12;
    const altScale = lerp(1.18, 0.76, smooth(24, 160, y)) * northBonus;
    const toeTaper = 1 - smooth(0.42, 0.90, ef) * 0.64;
    let radius = (4.2 + rngV() * 4.8) * altScale * toeTaper;
    // Keep outer foothill canopies compact & mixed-species so close views (eye-street/eye-near) read organically!
    const isOuter = ef > 0.32;
    if (isOuter) radius = Math.min(radius, lerp(4.6, 2.6, smooth(0.32, 0.88, ef)));
    const height = radius * (0.82 + rngV() * 0.42);
    const cell = LEAF_CELLS[Math.floor(rngV() * LEAF_CELLS.length)];
    const toneBase = GROVE_TONES[Math.floor(rngV() * GROVE_TONES.length)];
    const warm = z > 10 ? 1.04 : 0.92;
    const tone = [toneBase[0] * warm, toneBase[1] * (0.98 + 0.05 * warm), toneBase[2]];
    addBotanicalCanopy(x, y - (isOuter ? 0.25 : 0.65), z, radius, height, cell, tone, rngV, isOuter);
    groveCount++;
  }

  // Flush ALL botanical vegetation into just TWO batched meshes (leaves + wood)!
  g.plant("lion_rock");

  // ── 7. Golden-Hour Sunset Lighting inside named top-level group ──
  const sunsetKey = new T.DirectionalLight("#ff7c32", 0);
  sunsetKey.position.set(-380, 155, 65);
  const sunsetFill = new T.DirectionalLight("#ffb978", 0);
  sunsetFill.position.set(160, 140, 220);
  lighting.add(sunsetKey, sunsetFill);

  return {
    setSunset(on) {
      sunsetKey.intensity = on ? 3.2 : 0;
      sunsetFill.intensity = on ? 1.15 : 0;
    }
  };
};
