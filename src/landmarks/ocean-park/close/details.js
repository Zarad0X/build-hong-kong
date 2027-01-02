/* Ocean Park Hong Kong · Close-Up & Viewer Architectural Details (mapExterior + viewer)
 * Mounts all 8 Blender 5.2.6 LTS sculpted geometries identically in mapExterior & viewer,
 * applies world-space metric wave-brick & radial granite plaza paving shaders,
 * translucent reflective Fresnel lagoon & fountain water shaders, stratified rockwork,
 * open-work turquoise coral promenade railings, multi-jet Symbio fountains,
 * authentic facade details, and 100% photo-verified permanent park signage.
 */
window.buildOceanParkCloseDetails = function buildOceanParkCloseDetails(ctx) {
  const { T, hk, P, detail, isViewer, rand, groups, mats, meshes, helpers, geom } = ctx;
  const { gEntrance, gArcades, gAquarium, gPavCarousel, gCableStation, gPodium, gLagoon, gHillCable, gNight } = groups;
  const { addBox, addCyl, pushInst, extrudePoly, sx, hillHeight } = helpers;
  const {
    Y_LAGOON_FLOOR, Y_PLAZA, Y_WATER, Y_WF, CANOPY_X, CANOPY_Z, PLAZA_X, PLAZA_Z,
    DOME_X, DOME_Z, LAGOON_X, LAGOON_Z, CAROUSEL_X, CAROUSEL_Z,
    CC_X, CC_Z, CC_AZ, PYLON1_CENTERS, gondolaPlacements,
  } = geom;
  const PI = Math.PI;

  const street = P.street({ hk, detail });

  // =========================================================================
  // 0. WORLD-SPACE METRIC PAVING SHADERS (ZERO FLAT SINGLE-COLOR PLAZAS!)
  // =========================================================================
  // Upper Aqua City Deck:
  //   z > 106m  -> Crisp radial rosy-buff sandstone/granite pavers + flush dark charcoal granite rings, 12 spokes & flowing dark-slate wave inlays (01.jpg, 14.jpg, 16.jpg, F20!)
  //   z <= 106m -> Sharp multi-tone Ocean Park wave-pattern interlocking brick paving: buff, terracotta-rose, dove-grey, crisp burgundy border ribbons & bright sandstone teardrops (03.jpg, 05.jpg, F20!)
  {
    const paveShaderBody = `
      float lum0=dot(outgoingLight,vec3(.30,.55,.15))/max(dot(diffuseColor.rgb,vec3(.30,.55,.15)),.01);
      vec3 wn=abs(normalize((hkLocal*vec4(inverseTransformDirection(normal,viewMatrix),0.)).xyz));
      vec2 p=hkPos.xz;
      float fw=max(length(fwidth(p))*.7,1e-4);
      float near=1.-smoothstep(.008,.055,fw);
      float farFade=smoothstep(.08,.35,fw);
      vec2 fc=p-vec2(0.,148.5);
      float r=length(fc);
      float ang=atan(fc.y,fc.x);
      float forecourt=smoothstep(103.5,107.5,p.y);

      // --- ZONE A: RADIAL FORECOURT GRANITE & FLOWING DARK WAVE INLAYS (01.jpg, 14.jpg, 16.jpg) ---
      float rowR=floor(r/.44), fR=fract(r/.44);
      float circCount=max(12.,floor(6.28318*(rowR+.5)*.44/.58+.5));
      float uAng=(ang/6.28318+.5)*circCount+mod(rowR,2.)*.5;
      float colA=floor(uAng), fA=fract(uAng);
      vec2 cellA=vec2(colA,rowR);
      float nA=hkNoise(cellA), nA2=hkNoise(cellA+31.7);
      float dJointA=min(min(fR,1.-fR)*.44,min(fA,1.-fA)*.58);
      float groutA=(1.-smoothstep(.003,.007+fw,dJointA))*min(1.,.008/fw+.14)*(1.-farFade*.62);
      vec3 cFore=mix(vec3(.24,.21,.19),vec3(.38,.35,.32),nA)*(.90+.20*nA2);
      // Two crisp flush dark-charcoal granite rings (r=15.2..17.0 & 26.6..28.5) + 12 radial spokes
      float ring1=smoothstep(15.2,15.28,r)*(1.-smoothstep(16.92,17.0,r));
      float ring2=smoothstep(26.6,26.68,r)*(1.-smoothstep(28.42,28.5,r));
      float spokeA=abs(fract(ang/(6.28318/12.)+.5)-.5)*(r*6.28318/12.);
      float spoke=(1.-smoothstep(.26,.31,spokeA))*smoothstep(10.0,10.3,r)*(1.-smoothstep(28.0,28.4,r));
      float darkBand=clamp(max(max(ring1,ring2),spoke),0.,1.);
      // Flowing streamlined dark-slate granite wave-ribbon inlays sweeping between the rings (01.jpg! F20)
      float waveR=21.2+2.6*sin(ang*6.0+0.4)+1.1*cos(ang*12.0);
      float waveRibbon=(1.-smoothstep(.58,.72,abs(r-waveR)))*smoothstep(17.2,17.6,r)*(1.-smoothstep(26.0,26.4,r));
      float waveEdge=(1.-smoothstep(.72,.82,abs(r-waveR)))*(1.-waveRibbon)*smoothstep(17.2,17.6,r)*(1.-smoothstep(26.0,26.4,r));
      vec3 cGranite=mix(vec3(.11,.12,.14),vec3(.16,.18,.20),nA2);
      cFore=mix(cFore,cGranite,clamp(max(darkBand,waveRibbon*.92),0.,1.));
      cFore=mix(cFore,vec3(.46,.39,.31),waveEdge*.70);
      // Linear stainless drainage slot seam around apron (01.jpg, 15.jpg)
      float drain=1.-smoothstep(.04,.07,abs(r-29.2));
      cFore=mix(cFore,vec3(.18,.19,.20),drain*.85);
      cFore*=1.+near*(.16*(hkNoise(floor(p*110.))-.5)+.09*(hkNoise(floor(p*36.))-.5));
      cFore*=1.-.50*groutA;

      // --- ZONE B: SHARP MULTI-TONE OCEAN PARK WAVE-BRICK PAVING & SANDSTONE TEARDROPS (05.jpg, 04.jpg, F20!) ---
      vec2 bp=p/vec2(.21,.105);
      float bRow=floor(bp.y);
      bp.x+=mod(bRow,2.)*.5;
      vec2 bId=vec2(floor(bp.x),bRow), bf=fract(bp);
      float bN=hkNoise(bId), bN2=hkNoise(bId+17.3);
      float dJointB=min(min(bf.x,1.-bf.x)*.21,min(bf.y,1.-bf.y)*.105);
      float groutB=(1.-smoothstep(.003,.006+fw,dJointB))*min(1.,.008/fw+.12)*(1.-farFade*.68);
      // Crisp, well-defined interlocking brick color zones matching 05.jpg!
      float w1=sin(p.x*.125+sin(p.y*.085)*1.40)+.52*cos(p.y*.105-p.x*.060);
      vec3 cBuff=mix(vec3(.36,.29,.20),vec3(.45,.37,.26),bN);
      vec3 cRose=mix(vec3(.31,.14,.13),vec3(.39,.19,.17),bN);
      vec3 cGrey=mix(vec3(.16,.19,.21),vec3(.23,.26,.28),bN);
      vec3 cBurg=mix(vec3(.16,.05,.07),vec3(.22,.08,.10),bN);
      vec3 cWave=mix(cBuff,cRose,smoothstep(.16,.19,w1));
      cWave=mix(cWave,cGrey,smoothstep(.80,.83,w1));
      // Crisp curving dark-burgundy double-course stone border ribbons along every wave edge (05.jpg!)
      float rib1=1.-smoothstep(.045,.075,abs(w1-.175));
      float rib2=1.-smoothstep(.045,.075,abs(w1-.815));
      cWave=mix(cWave,cBurg,clamp(max(rib1,rib2),0.,1.));
      // Sharp pale warm-sandstone teardrop mosaic inlays nestled inside the terracotta-rose bands (05.jpg! F20)
      vec2 tp=fract(p/vec2(5.2,6.4))-.5;
      float dropD=length(vec2(tp.x*1.55,tp.y+.12*tp.x*tp.x*4.));
      float dropMask=(1.-smoothstep(.14,.16,dropD))*smoothstep(.24,.28,w1)*(1.-smoothstep(.72,.76,w1));
      float dropBorder=(1.-smoothstep(.16,.19,dropD))*(1.-dropMask)*smoothstep(.24,.28,w1)*(1.-smoothstep(.72,.76,w1));
      cWave=mix(cWave,vec3(.52,.43,.29)*(.92+.14*bN),dropMask);
      cWave=mix(cWave,cBurg,dropBorder*.85);
      // Linear drainage channel grate running cleanly along promenade axis (05.jpg)
      float pDrain=1.-smoothstep(.05,.08,abs(p.y-88.5));
      cWave=mix(cWave,vec3(.14,.15,.16),pDrain*.75);
      cWave*=.92+.16*bN2;
      cWave*=1.+near*(.16*(hkNoise(floor(p*120.))-.5));
      cWave*=1.-.52*groutB;

      float patina=.94+.09*sin(p.x*.17+sin(p.y*.13))*cos(p.y*.15+sin(p.x*.11));
      vec3 cTop=mix(cWave,cFore,forecourt)*patina;
      vec3 cSide=vec3(.22,.21,.19)*(.92+.14*hkNoise(floor(vec2(p.x+p.y,hkPos.y)*4.)));
      vec3 c=mix(cSide,cTop,smoothstep(.4,.7,wn.y));
      outgoingLight=c*lum0;
    `;
    const paveMat = new T.MeshStandardMaterial({ color: 0xffffff, roughness: 0.88, metalness: 0.0 });
    hk.shader(paveMat, "op-plaza-pave-v4", paveShaderBody, {}, "uniform mat4 hkLocal;");
    meshes.upperDeckMesh.material = paveMat;
    // Pixel-exact world-space feathered perimeter skirt fading seamlessly to alpha = 0 into the basemap!
    const paveFadeMat = new T.MeshStandardMaterial({
      color: 0xffffff, roughness: 0.88, metalness: 0.0,
      vertexColors: true, transparent: true, depthWrite: false, side: T.DoubleSide,
    });
    hk.shader(paveFadeMat, "op-plaza-pave-fade-v4", paveShaderBody, {}, "uniform mat4 hkLocal;");
    meshes.upperSkirtMesh.material = paveFadeMat;
  }

  // Lower East Waterfront Plaza: calm warm mid-tone flamed granite courses + matching RGBA vertex-alpha feathered outer skirt!
  {
    const lowerMat = street.paving(0x7e7870, [0.58, 0.72], 1);
    meshes.lowerDeckMesh.material = lowerMat;
    const lowerFadeMat = lowerMat.clone();
    lowerFadeMat.vertexColors = true;
    lowerFadeMat.transparent = true;
    lowerFadeMat.depthWrite = false;
    lowerFadeMat.side = T.DoubleSide;
    meshes.lowerSkirtMesh.material = lowerFadeMat;
  }

  // Curved 3-step rose-granite Forecourt stairs with visible stone risers stepping smoothly up to the West curved planter terrace (16.jpg! F18)
  {
    const stepMat = street.setts("op-steps", 0x9b8074, [0.46, 0.34], { jitter: 0.12, vary: 0.16, circle: [PLAZA_X - 17.8, PLAZA_Z + 5.2] });
    const riserMat = new T.MeshStandardMaterial({ color: "#5e4c44", roughness: 0.88 });
    hk.weathered(riserMat, 0.9, 1.8);
    // 3 curved rose-granite terrace steps visible directly in front of the Blue-White Wave planter in 16.jpg!
    for (let s = 0; s < 3; s++) {
      const rOut = 6.95 - s * 0.62;
      const rIn = rOut - 0.68;
      const hStep = 0.14 * (s + 1);
      const tread = new T.Mesh(new T.RingGeometry(rIn, rOut, 28, 1, PI * 0.48, PI * 0.88), stepMat);
      tread.rotation.x = -PI / 2;
      tread.position.set(PLAZA_X - 17.8, Y_PLAZA + hStep, PLAZA_Z + 5.2);
      gPodium.add(tread);
      const riser = new T.Mesh(new T.CylinderGeometry(rOut, rOut, 0.14, 28, 1, true, -PI * 0.36, PI * 0.88), riserMat);
      riser.position.set(PLAZA_X - 17.8, Y_PLAZA + hStep - 0.07, PLAZA_Z + 5.2);
      gPodium.add(riser);
    }
  }

  // White pedestrian zebra crosswalk in front of Old Hong Kong Clock Tower & Cable Car Station (26.jpg)
  {
    const stripeMat = new T.MeshStandardMaterial({ color: 0xdeddd5, roughness: 0.88, polygonOffset: true, polygonOffsetFactor: -2 });
    const czx = sx(-77.5), czz = 3.2;
    for (let k = -3; k <= 3; k++) {
      const sx0 = czx + k * 0.95 * Math.cos(CC_AZ);
      const sz0 = czz - k * 0.95 * Math.sin(CC_AZ);
      addBox(gPodium, stripeMat, sx0, Y_WF + 0.015, sz0, 0.46, 0.02, 2.8, -CC_AZ);
    }
  }

  // =========================================================================
  // 1. TRANSLUCENT EMERALD-GREEN LAGOON & FOUNTAIN WATER SHADER (09.jpg 2025-06 & 28.jpg 2013-08)
  // =========================================================================
  {
    // High-contrast rich submerged jade-emerald & dark pebble basin bed clearly visible through translucent water! (09.jpg, 28.jpg)
    const floorTex = hk.canvas(512, 512, (c, w, h) => {
      c.fillStyle = "#185d4d";
      c.fillRect(0, 0, w, h);
      const r = hk.rng(202506);
      for (let i = 0; i < 4600; i++) {
        const k = r();
        c.fillStyle = k < 0.34 ? "rgba(12,56,46,0.42)" : k < 0.68 ? "rgba(44,142,112,0.34)" : k < 0.88 ? "rgba(86,164,132,0.24)" : "rgba(38,48,42,0.34)";
        const sz = 3 + r() * 16;
        c.beginPath(); c.ellipse(r() * w, r() * h, sz * 0.6, sz * (0.35 + r() * 0.4), r() * PI, 0, PI * 2); c.fill();
      }
      // Subtle underwater masonry joints & darker mossy stone pockets
      c.strokeStyle = "rgba(10,44,36,0.26)";
      c.lineWidth = 2;
      for (let g = 0; g < w; g += 64) {
        c.beginPath(); c.moveTo(g, 0); c.lineTo(g, h); c.stroke();
        c.beginPath(); c.moveTo(0, g); c.lineTo(w, g); c.stroke();
      }
    });
    floorTex.wrapS = floorTex.wrapT = T.RepeatWrapping;
    floorTex.repeat.set(0.11, 0.11);
    meshes.lagoonFloorMesh.material = new T.MeshStandardMaterial({ map: floorTex, roughness: 0.90, metalness: 0.0 });

    // Custom luminous translucent emerald-green Fresnel water shader (NOT a flat pale-blue plane! 09.jpg, 28.jpg)
    const lxStr = `(${LAGOON_X.toFixed(2)})`;
    const lzStr = `(${LAGOON_Z.toFixed(2)})`;
    const pxStr = `(${PLAZA_X.toFixed(2)})`;
    const pzStr = `(${(PLAZA_Z - 2.0).toFixed(2)})`;
    const waterMat = new T.MeshStandardMaterial({
      color: 0x1c967a, roughness: 0.10, metalness: 0.08,
      transparent: true, opacity: 0.60, depthWrite: false,
    });
    hk.shader(waterMat, "op-water-v3", `
      vec2 p=hkPos.xz;
      // Layered wind-driven water ripples & micro-wave glints
      float wA=sin(p.x*1.55+p.y*2.25+sin(p.y*.42)*1.25);
      float wB=sin(-p.x*2.05+p.y*3.55+cos(p.x*.46)*1.15);
      float wC=sin(p.x*5.6-p.y*5.1+wA*.75);
      vec3 wn=normalize(vec3(.036*(wA-.5*wB+.38*wC),1.,.042*(wB+.48*wC)));
      vec3 ray=hsRay();
      vec3 refl=reflect(ray,wn);
      vec3 skyRefl=hsSoft(hkPos,refl,.048);
      float cosT=max(0.,abs(dot(wn,ray)));
      // Keep vertical-angle Fresnel low so submerged emerald basin & rock bases shine clearly through!
      float fres=.06+.52*pow(1.-cosT,3.6);
      // Translucent emerald-jade green depth gradient & sunlit emerald-gold caustics (09.jpg 2025-06 & 28.jpg 2013-08)
      float caust=pow(max(0.,.5+.5*sin(p.x*2.6+wB*.95)*cos(p.y*2.8-wA*.95)),2.8);
      float dLag=length(p-vec2(${lxStr},${lzStr}));
      float dFtn=length(p-vec2(${pxStr},${pzStr}));
      float depth=smoothstep(3.5,24.,min(dLag,dFtn*2.4));
      vec3 body=mix(vec3(.07,.48,.35),vec3(.02,.25,.20),depth);
      body+=vec3(.14,.32,.22)*caust*.60*hkStrength;
      // Frothy white splash rings around Symbio fountain rings (r~5.2 & r~9.6) and Entrance Fish Fountain
      float foamLag=(exp(-pow((dLag-5.2)/1.1,2.))+exp(-pow((dLag-9.5)/1.3,2.))+exp(-pow(dLag/2.6,2.)))*(.45+.55*hsValue(p*3.8));
      float foamFtn=(exp(-pow((dFtn-2.4)/1.0,2.))+exp(-pow((dFtn-4.8)/0.8,2.)))*(.45+.55*hsValue(p*4.5));
      float foam=clamp(max(foamLag,foamFtn)*.72,0.,0.85);
      // Crisp sunlit specular sparkle across ripples
      vec3 sunDir=normalize(vec3(-.38,.78,.48));
      float spec=pow(max(0.,dot(reflect(-sunDir,wn),-ray)),90.);
      vec3 waterCol=mix(body,skyRefl*vec3(.78,.94,.90),clamp(fres*.78,.08,.76))*mix(.34,1.,hkStrength);
      waterCol+=vec3(.92,.98,.96)*spec*.62*hkStrength;
      // Subtle night lagoon underwater emerald-aqua glow
      float night=(1.-hkStrength);
      waterCol+=vec3(.04,.36,.32)*night*(.35+.85*exp(-pow(dLag/14.,2.)));
      waterCol=mix(waterCol,vec3(.88,.97,.95)*mix(.45,1.,hkStrength),foam);
      outgoingLight=waterCol;
      diffuseColor.a=clamp(.52+fres*.30+foam*.34,.50,.92);
    `, street.uniforms(), street.STREET);
    meshes.lagoonWaterMesh.material = waterMat;
    mats.mWaterSurface = waterMat;
  }

  function signPlane(parent, w, h, x, y, z, ry, drawFn, opts = {}) {
    const cw = opts.cw || 512, ch = opts.ch || 256;
    const tex = hk.canvas(cw, ch, drawFn);
    tex.anisotropy = 4;
    const m = new T.MeshStandardMaterial({
      map: tex,
      roughness: opts.roughness ?? 0.42,
      metalness: opts.metalness ?? 0.08,
      transparent: Boolean(opts.transparent),
      alphaTest: opts.alphaTest ?? 0,
      side: opts.doubleSide ? T.DoubleSide : T.FrontSide,
      emissive: new T.Color(opts.emissive || "#000000"),
      emissiveIntensity: opts.emissiveIntensity ?? 0,
    });
    const mesh = new T.Mesh(new T.PlaneGeometry(w, h), m);
    mesh.position.set(x, y, z);
    mesh.rotation.y = ry;
    if (opts.rx) mesh.rotation.x = opts.rx;
    if (opts.rz) mesh.rotation.z = opts.rz;
    parent.add(mesh);
    return mesh;
  }

  // =========================================================================
  // 2. MAIN ENTRANCE 6-PEAK WAVE CANOPY (BLENDER #1, CONTINUOUS SPACE-FRAME),
  //    3D EXTRUDED CROWN SIGN + BLENDER WHISKERS SEA LION (#9), TWIN SEAHORSES (#5)
  //    & MTR "海洋公園 Chill All Night" FRAME + GREEN IRON GATE (01.jpg, 15.jpg, 20.jpg, 21.jpg!)
  // =========================================================================
  if (typeof window.oceanParkEntranceCanopy === "function") {
    // Radial PTFE tensile membrane seam & translucent skylight shading texture (01.jpg, 02.jpg, 20.jpg! F1)
    const ptfeTex = hk.canvas(512, 256, (c, w, h) => {
      c.fillStyle = "#f4f2eb";
      c.fillRect(0, 0, w, h);
      const peaks = [0.12, 0.27, 0.42, 0.58, 0.73, 0.88];
      for (const px of peaks) {
        const cx = px * w, cy = h * 0.5;
        const g = c.createRadialGradient(cx, cy, 2, cx, cy, w * 0.11);
        g.addColorStop(0, "rgba(255,254,250,0.95)");
        g.addColorStop(0.65, "rgba(232,229,220,0.55)");
        g.addColorStop(1, "rgba(210,206,196,0.0)");
        c.fillStyle = g;
        c.beginPath(); c.arc(cx, cy, w * 0.11, 0, PI * 2); c.fill();
        c.strokeStyle = "rgba(170,166,156,0.45)";
        c.lineWidth = 1.6;
        for (let k = 0; k < 10; k++) {
          const a = (k / 10) * PI * 2;
          c.beginPath(); c.moveTo(cx, cy); c.lineTo(cx + Math.cos(a) * w * 0.10, cy + Math.sin(a) * h * 0.48); c.stroke();
        }
      }
    });
    const mCanopyMem = new T.MeshStandardMaterial({
      map: ptfeTex, roughness: 0.42, metalness: 0.06, side: T.DoubleSide,
    });
    const canopyMesh = new T.Mesh(window.oceanParkEntranceCanopy(T), mCanopyMem);
    canopyMesh.position.set(CANOPY_X, Y_PLAZA, CANOPY_Z);
    gEntrance.add(canopyMesh);
  }

  // Neatly mounted black stage floodlights suspended directly under the continuous Blender space-frame truss (ZERO floating white pipes! F2)
  for (let i = -4; i <= 4; i++) {
    const x0 = CANOPY_X + i * 4.2;
    const u = (i * 4.2) / 25.15;
    const zTruss = Y_PLAZA + 7.15 + 4.35 * (1 - u * u) - 1.32;
    addCyl(gEntrance, mats.mKioskDark, x0, zTruss - 0.18, CANOPY_Z + 5.1, 0.22, 0.46, 0.35, 0, false);
    addCyl(gEntrance, mats.mKioskDark, x0, zTruss - 0.18, CANOPY_Z - 4.5, 0.20, 0.42, -0.35, 0, false);
  }

  // Iconic Thick 3D Metallic Crown Sign ("Ocean Park / Hong Kong / 香港海洋公園") + BLENDER SCULPTED 3D WHISKERS SEA LION (#9) (F0!)
  {
    const xS = CANOPY_X, yS = Y_PLAZA + 15.05, zS = CANOPY_Z + 9.45;
    // White tubular steel ladder support gantry anchoring crown sign cleanly to the canopy arch (20.jpg! F0)
    for (const ox of [-7.6, -4.6, -1.8, 1.8, 4.6, 7.6]) {
      addCyl(gEntrance, mats.mSteelWhite, xS + ox, yS - 1.8, zS - 0.45, 0.14, 5.2, 0, 0, false);
    }
    for (const oy of [-2.4, -0.8, 0.8, 1.9]) {
      addBox(gEntrance, mats.mSteelWhite, xS, yS + oy, zS - 0.48, 15.6, 0.18, 0.18);
    }
    for (const ox of [-5.8, -2.6, 2.6, 5.8]) {
      addCyl(gEntrance, mats.mSteelWhite, xS + ox, yS - 1.4, zS - 1.35, 0.11, 3.8, -0.52, 0, false);
    }

    const drawCrownText = (c, w, h, isGoldBack) => {
      c.clearRect(0, 0, w, h);
      c.save();
      c.textAlign = "center";
      c.textBaseline = "middle";
      c.save();
      c.translate(w * 0.22, h * 0.50);
      c.rotate(-0.12);
      c.font = "900 144px 'Georgia', serif";
      if (isGoldBack) {
        c.lineWidth = 28; c.strokeStyle = "#b88a2e"; c.strokeText("Ocean", 0, 0);
        c.fillStyle = "#c89b3c"; c.fillText("Ocean", 0, 0);
      } else {
        c.lineWidth = 24; c.strokeStyle = "#d8ad4c"; c.strokeText("Ocean", 0, 0);
        c.lineWidth = 10; c.strokeStyle = "#0e2848"; c.strokeText("Ocean", 0, 0);
        const g = c.createLinearGradient(0, -60, 0, 60);
        g.addColorStop(0, "#2472c2"); g.addColorStop(1, "#12427a");
        c.fillStyle = g; c.fillText("Ocean", 0, 0);
      }
      c.font = "italic 900 46px 'Arial', sans-serif";
      c.lineWidth = 9; c.strokeStyle = isGoldBack ? "#8e1c16" : "#f5f4ee"; c.strokeText("Hong Kong", 24, 82);
      c.fillStyle = isGoldBack ? "#9e1c16" : "#c6221c"; c.fillText("Hong Kong", 24, 82);
      c.restore();

      c.save();
      c.translate(w * 0.78, h * 0.46);
      c.rotate(0.05);
      c.font = "900 144px 'Georgia', serif";
      if (isGoldBack) {
        c.lineWidth = 28; c.strokeStyle = "#b88a2e"; c.strokeText("Park", 0, 0);
        c.fillStyle = "#c89b3c"; c.fillText("Park", 0, 0);
      } else {
        c.lineWidth = 24; c.strokeStyle = "#d8ad4c"; c.strokeText("Park", 0, 0);
        c.lineWidth = 10; c.strokeStyle = "#0e2848"; c.strokeText("Park", 0, 0);
        const g = c.createLinearGradient(0, -60, 0, 60);
        g.addColorStop(0, "#2472c2"); g.addColorStop(1, "#12427a");
        c.fillStyle = g; c.fillText("Park", 0, 0);
      }
      c.font = "900 42px 'Noto Sans CJK TC', 'Microsoft JhengHei', sans-serif";
      c.lineWidth = 9; c.strokeStyle = isGoldBack ? "#8e1c16" : "#f5f4ee"; c.strokeText("香港海洋公園", 0, 80);
      c.fillStyle = isGoldBack ? "#9e1c16" : "#c6221c"; c.fillText("香港海洋公園", 0, 80);
      c.restore();
      c.restore();
    };
    for (let k = 0; k < 3; k++) {
      signPlane(gEntrance, 20.6, 6.8, xS, yS + 0.35, zS - 0.34 + k * 0.12, 0, (c, w, h) => drawCrownText(c, w, h, true),
        { cw: 1024, ch: 340, transparent: true, alphaTest: 0.20, doubleSide: true, metalness: 0.62, roughness: 0.28 });
    }
    signPlane(gEntrance, 20.6, 6.8, xS, yS + 0.35, zS + 0.04, 0, (c, w, h) => drawCrownText(c, w, h, false),
      { cw: 1024, ch: 340, transparent: true, alphaTest: 0.20, doubleSide: true, metalness: 0.42, roughness: 0.24 });

    // BLENDER ASSET #9: Sculpted 3D Whiskers the Sea Lion waving in champagne-gold porthole (01.jpg, 13.jpg, 20.jpg! F0)
    if (typeof window.oceanParkEntranceWhiskers === "function") {
      const wAtlas = hk.canvas(512, 512, (c, w, h) => {
        const gg = c.createLinearGradient(0, 0, 170, 256);
        gg.addColorStop(0, "#e6c368"); gg.addColorStop(0.5, "#c89c3c"); gg.addColorStop(1, "#9a7426");
        c.fillStyle = gg; c.fillRect(0, 0, 172, 256);
        c.fillStyle = "#3a2e1c"; c.fillRect(0, 185, 68, 72);
        c.fillStyle = "#f4f6f8"; c.fillRect(172, 0, 172, 256);
        c.fillStyle = "#195ca8";
        for (let y = 12; y < 256; y += 38) c.fillRect(172, y, 172, 18);
        c.fillStyle = "#d2221c"; c.fillRect(344, 0, 168, 256);
        c.fillStyle = "#a21612"; c.fillRect(344, 210, 168, 46);
        c.fillStyle = "#9ab0c4"; c.fillRect(0, 256, 172, 256);
        c.fillStyle = "#c8d6e2"; c.fillRect(0, 340, 172, 120);
        c.fillStyle = "#1c242c";
        c.beginPath(); c.arc(54, 382, 10, 0, PI * 2); c.fill();
        c.beginPath(); c.arc(118, 382, 10, 0, PI * 2); c.fill();
        c.fillStyle = "#f8f9fa"; c.fillRect(172, 256, 172, 256);
        c.fillStyle = "#184688"; c.fillRect(172, 442, 172, 34);
        const sg = c.createLinearGradient(344, 256, 512, 512);
        sg.addColorStop(0, "#f6fcff"); sg.addColorStop(1, "#a8ddf4");
        c.fillStyle = sg; c.fillRect(344, 256, 168, 256);
      });
      const mWhiskers = new T.MeshStandardMaterial({ map: wAtlas, roughness: 0.26, metalness: 0.24 });
      const wMesh = new T.Mesh(window.oceanParkEntranceWhiskers(T), mWhiskers);
      wMesh.position.set(xS + 0.25, yS + 0.55, zS + 0.20);
      gEntrance.add(wMesh);
    }
  }

  // Twin Slender Sculpted Ceramic Mosaic Seahorse Welcome Guardians + Engraved Bronze Pedestal Plaques (BLENDER #5, 20.jpg! F3)
  if (typeof window.oceanParkEntranceSeahorse === "function") {
    const seaGeo = window.oceanParkEntranceSeahorse(T);
    const mkSeahorseAtlas = (bgHex, ringHex, dotHex, accentHex) => {
      const tex = hk.canvas(512, 512, (c, w, h) => {
        c.fillStyle = bgHex; c.fillRect(0, 0, 328, h);
        for (let y = 26; y < h; y += 52) {
          for (let x = 26; x < 316; x += 52) {
            const ox = x + ((Math.floor(y / 52)) % 2) * 20;
            c.beginPath(); c.arc(ox, y, 21, 0, PI * 2); c.fillStyle = "#f5f4ee"; c.fill();
            c.lineWidth = 3; c.strokeStyle = "#1c2832"; c.stroke();
            c.beginPath(); c.arc(ox, y, 14, 0, PI * 2); c.fillStyle = (x + y) % 104 === 0 ? accentHex : ringHex; c.fill();
            c.beginPath(); c.arc(ox, y, 6, 0, PI * 2); c.fillStyle = dotHex; c.fill();
          }
        }
        c.fillStyle = "#f4f3ec"; c.fillRect(328, 0, 184, 256);
        c.strokeStyle = "#187a58"; c.lineWidth = 14;
        for (let y = 18; y < 250; y += 34) {
          c.beginPath();
          for (let x = 328; x <= 512; x += 12) c.lineTo(x, y + Math.sin(x * 0.08) * 10);
          c.stroke();
        }
        c.fillStyle = "#f5f5f0"; c.fillRect(328, 256, 184, 256);
        c.fillStyle = accentHex; c.fillRect(328, 256, 184, 48);
        c.fillStyle = ringHex; c.fillRect(328, 456, 184, 56);
      });
      return new T.MeshStandardMaterial({ map: tex, roughness: 0.24, metalness: 0.08 });
    };
    const mSeahorseLeft = mkSeahorseAtlas("#e0721e", "#1c8c64", "#f5f4ee", "#1a5ea8");
    const mSeahorseRight = mkSeahorseAtlas("#c63464", "#188898", "#f5f4ee", "#22468a");
    const plaqueTex = hk.canvas(128, 192, (c, w, h) => {
      const g = c.createLinearGradient(0, 0, w, h);
      g.addColorStop(0, "#8f6f36"); g.addColorStop(0.5, "#6e5224"); g.addColorStop(1, "#523c1a");
      c.fillStyle = g; c.fillRect(0, 0, w, h);
      c.strokeStyle = "#c8a458"; c.lineWidth = 6; c.strokeRect(8, 8, w - 16, h - 16);
      c.strokeStyle = "rgba(232,204,132,0.58)"; c.lineWidth = 3;
      c.beginPath(); c.arc(w * 0.5, 46, 18, 0, PI * 2); c.stroke();
      c.fillStyle = "rgba(232,204,132,0.45)";
      for (let y = 84; y < 164; y += 12) c.fillRect(24, y, w - 48, 3);
    });
    const mBronzePlaque = new T.MeshStandardMaterial({ map: plaqueTex, roughness: 0.36, metalness: 0.68 });

    for (const [px, pz, matSH, mirror] of [
      [CANOPY_X - 10.6, CANOPY_Z + 7.2, mSeahorseLeft, 1],
      [CANOPY_X + 10.6, CANOPY_Z + 7.2, mSeahorseRight, -1],
    ]) {
      const ped = new T.Mesh(new T.CylinderGeometry(0.92, 1.32, 2.55, 8), mats.mSandstone);
      ped.position.set(px, Y_PLAZA + 1.28, pz);
      gEntrance.add(ped);
      hk.contact(gEntrance, px, Y_PLAZA + 0.02, pz, 3.6, 3.6, 0.36);
      addBox(gEntrance, mBronzePlaque, px, Y_PLAZA + 1.38, pz + 1.12, 0.72, 1.06, 0.06);
      const fig = new T.Mesh(seaGeo, matSH);
      fig.position.set(px, Y_PLAZA + 2.52, pz);
      fig.scale.set(mirror, 1, 1);
      gEntrance.add(fig);
    }
  }

  // Low grey stone planter wall, "海洋公園 Chill All Night" neon frame (15.jpg!) & MTR Green Iron Exit Gate (21.jpg!) (F4, F18)
  {
    const nx = sx(49.5), nz = 169.2;
    // Low grey stone planter wall sits slightly BEHIND & left of the neon sign so "公園" is 100% unobstructed (15.jpg!)
    addBox(gPodium, street.granite(), nx + 3.8, Y_PLAZA + 0.40, nz - 1.2, 9.2, 0.80, 1.35, 0.35);
    addBox(gEntrance, mats.mKioskDark, nx, Y_PLAZA + 1.50, nz, 4.4, 2.75, 0.16, 0.35);
    signPlane(gEntrance, 4.15, 2.48, nx + Math.sin(0.35) * 0.14, Y_PLAZA + 1.50, nz + Math.cos(0.35) * 0.14, 0.35, (c, w, h) => {
      c.fillStyle = "#161a1e"; c.fillRect(0, 0, w, h);
      c.strokeStyle = "#e8ecef"; c.lineWidth = 6; c.strokeRect(10, 10, w - 20, h - 20);
      c.strokeStyle = "#eef4f8"; c.lineWidth = 3.5;
      c.textAlign = "left"; c.textBaseline = "middle";
      c.font = "900 88px 'Noto Sans CJK TC', sans-serif";
      c.strokeText("海洋", 26, 72);
      c.textAlign = "right";
      c.strokeText("公園", w - 26, 224);
      c.textAlign = "center";
      c.font = "italic 800 56px 'Arial', sans-serif";
      c.strokeStyle = "#b8e6f6"; c.lineWidth = 3;
      c.strokeText("Chill All Night", w * 0.5, 148);
    }, { cw: 512, ch: 300, doubleSide: true });

    const gateTex = hk.canvas(512, 512, (c, w, h) => {
      c.clearRect(0, 0, w, h);
      c.fillStyle = "#104a30";
      c.fillRect(0, 42, w, 20);
      c.fillRect(0, h * 0.52, w, 16);
      c.fillRect(0, h - 28, w, 24);
      // Crisp spearhead-topped wrought-iron vertical pickets + diamond upper lattice (21.jpg!)
      c.strokeStyle = "#145a3a"; c.lineWidth = 10;
      for (let x = 24; x < w; x += 40) {
        c.beginPath();
        c.moveTo(x, 42);
        c.lineTo(x, h - 22);
        c.stroke();
        c.fillStyle = "#145a3a";
        c.beginPath();
        c.moveTo(x, 6); c.lineTo(x + 11, 24); c.lineTo(x, 44); c.lineTo(x - 11, 24);
        c.closePath(); c.fill();
        c.lineWidth = 6;
        c.beginPath(); c.moveTo(x, 62); c.lineTo(x + 40, h * 0.52); c.stroke();
        c.beginPath(); c.moveTo(x + 40, 62); c.lineTo(x, h * 0.52); c.stroke();
        c.lineWidth = 10;
      }
    });
    const mMtrGate = new T.MeshStandardMaterial({
      map: gateTex, alphaTest: 0.45, side: T.DoubleSide, roughness: 0.42, metalness: 0.42,
    });
    const mGateSteel = new T.MeshStandardMaterial({ color: "#124c32", roughness: 0.38, metalness: 0.48 });
    // Framed 3D wrought-iron MTR exit gates with steel posts & horizontal rails grounded cleanly on Forecourt deck (21.jpg!)
    for (const [gx, gz, gw, ry] of [
      [sx(54.2), 175.0, 4.4, 0.38],
      [sx(46.2), 169.8, 4.2, -0.22],
    ]) {
      const gg = new T.Group();
      gg.position.set(gx, Y_PLAZA, gz);
      gg.rotation.y = ry;
      const gp = new T.Mesh(new T.PlaneGeometry(gw, 2.55), mMtrGate);
      gp.position.set(0, 1.28, 0);
      gg.add(gp);
      for (const sx2 of [-gw * 0.5, gw * 0.5]) {
        addBox(gg, mGateSteel, sx2, 1.32, 0, 0.14, 2.65, 0.14);
        addBox(gg, mGateSteel, sx2, 2.68, 0, 0.20, 0.08, 0.20);
      }
      addBox(gg, mGateSteel, 0, 2.34, 0, gw, 0.09, 0.10);
      addBox(gg, mGateSteel, 0, 1.24, 0, gw, 0.08, 0.09);
      addBox(gg, mGateSteel, 0, 0.10, 0, gw, 0.10, 0.10);
      gPodium.add(gg);
    }
  }

  // =========================================================================
  // 3. MAIN ENTRANCE MOSAIC FOUNTAIN, BLENDER SCULPTED LEAPING FISH (#6),
  //    YELLOW ARCH MARINE CREATURE (#7), BLUE WAVE SCULPTURE (#8) & CURVED PLANTERS!
  //    (Verified directly against 2024-04-11 photos 12.jpg, 13.jpg, 14.jpg, 16.jpg!)
  // =========================================================================
  {
    const fx = PLAZA_X, fz = PLAZA_Z - 2.0;

    // A. Shimmering emerald/turquoise/cobalt/gold glass mosaic fountain basin wall (13.jpg, 14.jpg)
    const mosaicRimTex = hk.canvas(512, 128, (c, w, h) => {
      const r = hk.rng(8811);
      c.fillStyle = "#1c4a46";
      c.fillRect(0, 0, w, h);
      const pal = ["#286846", "#3d8b5c", "#1d5878", "#58a888", "#94c4a2", "#d2d8c8", "#c8a852", "#1a3c4c", "#42789a"];
      const ts = 8;
      for (let y = 0; y < h; y += ts) {
        for (let x = 0; x < w; x += ts) {
          c.fillStyle = pal[Math.floor(r() * pal.length)];
          c.fillRect(x + 1, y + 1, ts - 1.5, ts - 1.5);
        }
      }
    });
    mosaicRimTex.wrapS = mosaicRimTex.wrapT = T.RepeatWrapping;
    mosaicRimTex.repeat.set(9, 1.2);
    const mMosaicRim = new T.MeshStandardMaterial({ map: mosaicRimTex, roughness: 0.24, metalness: 0.14 });

    // Outer recessed wet dark-granite overflow moat ring (13.jpg, 14.jpg)
    const moatGeo = new T.RingGeometry(6.8, 7.35, 48);
    moatGeo.rotateX(-PI / 2);
    const moat = new T.Mesh(moatGeo, new T.MeshStandardMaterial({
      color: 0x202628, roughness: 0.22, metalness: 0.14, polygonOffset: true, polygonOffsetFactor: -2,
    }));
    moat.scale.set(1.20, 1.0, 0.84);
    moat.position.set(fx, Y_PLAZA + 0.04, fz);
    gEntrance.add(moat);

    // Oval mosaic basin wall + rounded bullnose mosaic overflow lip
    const basinWall = new T.Mesh(new T.CylinderGeometry(6.78, 6.96, 0.48, 48, 1, true), mMosaicRim);
    basinWall.scale.set(1.20, 1.0, 0.84);
    basinWall.position.set(fx, Y_PLAZA + 0.24, fz);
    gEntrance.add(basinWall);

    const basinLip = new T.Mesh(new T.TorusGeometry(6.62, 0.22, 10, 48), mMosaicRim);
    basinLip.rotation.x = PI / 2;
    basinLip.scale.set(1.20, 0.84, 0.82);
    basinLip.position.set(fx, Y_PLAZA + 0.42, fz);
    gEntrance.add(basinLip);

    // Speckled pale-teal submerged pool floor inside basin
    const ftnFloorTex = hk.canvas(256, 256, (c, w, h) => {
      const r = hk.rng(5512);
      c.fillStyle = "#5aa8ac"; c.fillRect(0, 0, w, h);
      for (let i = 0; i < 1800; i++) {
        c.fillStyle = r() < 0.5 ? "rgba(32,88,98,0.28)" : "rgba(182,232,226,0.28)";
        c.fillRect(r() * w, r() * h, 4 + r() * 8, 4 + r() * 8);
      }
    });
    ftnFloorTex.wrapS = ftnFloorTex.wrapT = T.RepeatWrapping;
    ftnFloorTex.repeat.set(3, 3);
    const ftnFloor = new T.Mesh(new T.CircleGeometry(6.58, 40), new T.MeshStandardMaterial({ map: ftnFloorTex, roughness: 0.88 }));
    ftnFloor.rotation.x = -PI / 2;
    ftnFloor.scale.set(1.20, 0.84, 1.0);
    ftnFloor.position.set(fx, Y_PLAZA + 0.14, fz);
    gEntrance.add(ftnFloor);

    // Translucent reflective water surface inside the oval fountain (uses shared op-water-v2 Fresnel shader!)
    const ftnWater = new T.Mesh(new T.CircleGeometry(6.55, 44), mats.mWaterSurface);
    ftnWater.rotation.x = -PI / 2;
    ftnWater.scale.set(1.20, 0.84, 1.0);
    ftnWater.position.set(fx, Y_PLAZA + 0.42, fz);
    gEntrance.add(ftnWater);

    // B. BLENDER ASSET #6: SCULPTED MOSAIC SMILING LEAPING FISH FOUNTAIN CENTERPIECE (12.jpg, 13.jpg, 14.jpg! F3)
    if (typeof window.oceanParkFountainFish === "function") {
      const fishAtlas = hk.canvas(1024, 512, (c, w, h) => {
        const r = hk.rng(20240411);
        c.fillStyle = "#c4241c"; c.fillRect(0, 0, 574, h);
        for (let i = 0; i < 1200; i++) {
          c.fillStyle = r() < 0.5 ? "rgba(242,68,54,0.22)" : "rgba(130,16,12,0.22)";
          c.fillRect(r() * 570, r() * h, 7, 7);
        }
        const medSpots = [
          [78, 82, 46], [190, 96, 52], [312, 80, 48], [442, 92, 50], [520, 175, 40],
          [115, 224, 58], [252, 236, 56], [386, 222, 54], [90, 368, 52], [218, 386, 56],
          [350, 366, 50], [478, 355, 46], [156, 470, 40], [300, 468, 42], [440, 466, 38],
        ];
        for (const [mx, my, mr] of medSpots) {
          c.beginPath(); c.arc(mx, my, mr, 0, PI * 2);
          c.fillStyle = "#f4f3ee"; c.fill();
          c.lineWidth = 6; c.strokeStyle = "#162028"; c.stroke();
          c.beginPath(); c.arc(mx, my, mr * 0.65, 0, PI * 2);
          c.fillStyle = "#484034"; c.fill();
          c.lineWidth = 4; c.strokeStyle = "#1c1814"; c.stroke();
          for (let k = 0; k < 54; k++) {
            const a = r() * PI * 2, d = Math.sqrt(r()) * mr * 0.56;
            c.fillStyle = ["#26221c", "#7c6e58", "#b6a88e", "#3d362c", "#d8ceb8", "#9a8c72"][Math.floor(r() * 6)];
            c.beginPath(); c.arc(mx + Math.cos(a) * d, my + Math.sin(a) * d, 2.5 + r() * 3.8, 0, PI * 2); c.fill();
          }
        }
        c.fillStyle = "#f5f4ef"; c.fillRect(574, 0, 226, h);
        for (let x = 582; x < 796; x += 26) {
          c.fillStyle = "#184688"; c.fillRect(x, 0, 14, h);
        }
        c.fillStyle = "#187684"; c.fillRect(574, 0, 10, h); c.fillRect(790, 0, 10, h);
        c.fillStyle = "#f4f4ef"; c.fillRect(800, 0, 122, 256);
        c.fillStyle = "#146e70"; c.fillRect(922, 0, 102, 256);
        c.fillStyle = "#229692"; c.fillRect(922, 95, 102, 56);
        c.fillStyle = "#1e8c48"; c.fillRect(800, 256, 112, 256);
        c.fillStyle = "#e87814"; c.fillRect(912, 256, 112, 256);
        c.fillStyle = "#f6f6f2"; c.fillRect(912, 256, 112, 106);
        c.fillStyle = "#141a20"; c.fillRect(912, 256, 112, 52);
      });
      fishAtlas.wrapS = fishAtlas.wrapT = T.ClampToEdgeWrapping;
      const mFish = new T.MeshStandardMaterial({ map: fishAtlas, roughness: 0.18, metalness: 0.08 });
      const fishMesh = new T.Mesh(window.oceanParkFountainFish(T), mFish);
      fishMesh.position.set(fx, Y_PLAZA + 0.16, fz);
      fishMesh.rotation.y = 0.02;
      gEntrance.add(fishMesh);
    }

    // Small realistic angled brushed-metal square water-cannon boxes in planters & delicate sparkling mist water-arc streams (12.jpg, 14.jpg! F3)
    const jetTex = hk.canvas(256, 32, (c, w, h) => {
      c.clearRect(0, 0, w, h);
      const r = hk.rng(4411);
      for (let i = 0; i < 120; i++) {
        const x = r() * w, y = h * (0.2 + r() * 0.6);
        c.fillStyle = `rgba(235,250,255,${(0.32 + r() * 0.45).toFixed(2)})`;
        c.beginPath(); c.ellipse(x, y, 4 + r() * 9, 2 + r() * 3.5, 0, 0, PI * 2); c.fill();
      }
    });
    jetTex.wrapS = T.RepeatWrapping;
    const mJetArc = new T.MeshStandardMaterial({
      map: jetTex, color: "#eefaff", roughness: 0.10, transparent: true, opacity: 0.56, depthWrite: false,
    });
    const splashTex = hk.canvas(128, 128, (c, w, h) => {
      const g = c.createRadialGradient(w / 2, h / 2, 4, w / 2, h / 2, w * 0.48);
      g.addColorStop(0, "rgba(240,252,255,0.62)");
      g.addColorStop(0.55, "rgba(216,246,255,0.22)");
      g.addColorStop(1, "rgba(216,246,255,0.0)");
      c.fillStyle = g; c.fillRect(0, 0, w, h);
    });
    const mSplashDisc = new T.MeshStandardMaterial({
      map: splashTex, transparent: true, opacity: 0.72, depthWrite: false,
    });
    const splashGeo = new T.PlaneGeometry(1.15, 1.15);
    splashGeo.rotateX(-PI / 2);
    for (let j = 0; j < 8; j++) {
      const side = j < 4 ? 1 : -1;
      const idx = j % 4;
      const nx = fx + side * (7.9 + idx * 0.62);
      const nz = fz + (idx - 1.5) * 1.85;
      addBox(gEntrance, mats.mSteelWhite, nx, Y_PLAZA + 0.96, nz, 0.36, 0.34, 0.46, 0, 0, side * 0.55);
      addBox(gEntrance, mats.mKioskDark, nx - side * 0.16, Y_PLAZA + 1.06, nz, 0.14, 0.16, 0.16, 0, 0, side * 0.55);
      const tx = fx + side * (1.2 + idx * 0.62);
      const tz = fz + (idx - 1.5) * 1.25;
      const pts = [];
      for (let k = 0; k <= 14; k++) {
        const t = k / 14;
        pts.push(new T.Vector3(
          nx + (tx - nx) * t,
          Y_PLAZA + 1.14 * (1 - t) + 0.44 * t + (4.0 + (idx % 2) * 0.65) * Math.sin(t * PI),
          nz + (tz - nz) * t,
        ));
      }
      gEntrance.add(new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts), 28, 0.028, 5, false), mJetArc));
      pushInst(gEntrance, splashGeo, mSplashDisc, tx, Y_PLAZA + 0.44, tz, 1.0, 1.0, 1.0);
    }

    // C. CURVED WAVE-PAINTED TURQUOISE/BLUE/CREAM PLANTER CURBS (verified 14.jpg & 16.jpg!)
    const planterCurbTex = hk.canvas(512, 128, (c, w, h) => {
      c.fillStyle = "#5aa4b8";
      c.fillRect(0, 0, w, h);
      c.fillStyle = "#2d967e";
      c.beginPath(); c.moveTo(0, h);
      for (let x = 0; x <= w; x += 16) c.lineTo(x, h * 0.46 + Math.sin(x / w * PI * 4) * 18);
      c.lineTo(w, h); c.closePath(); c.fill();
      c.fillStyle = "#e8e4d6";
      c.beginPath(); c.moveTo(0, h * 0.26);
      for (let x = 0; x <= w; x += 16) c.lineTo(x, h * 0.24 + Math.cos(x / w * PI * 4 + 0.6) * 12);
      for (let x = w; x >= 0; x -= 16) c.lineTo(x, h * 0.42 + Math.cos(x / w * PI * 4 + 0.6) * 12);
      c.closePath(); c.fill();
    });
    planterCurbTex.wrapS = planterCurbTex.wrapT = T.RepeatWrapping;
    planterCurbTex.repeat.set(0.18, 1.0);
    const mWavePlanter = new T.MeshStandardMaterial({ map: planterCurbTex, roughness: 0.78 });
    const mSoil = new T.MeshStandardMaterial({ color: 0x2c241b, roughness: 0.96 });

    function addCurvedPlanter(cx, cz, rx, rz, ry, h = 0.72) {
      const pts = [];
      for (let i = 0; i < 20; i++) {
        const a = (i / 20) * PI * 2;
        const lx = Math.cos(a) * rx, lz = Math.sin(a) * rz * (1 + 0.14 * Math.sin(a * 2));
        pts.push([cx + lx * Math.cos(ry) - lz * Math.sin(ry), cz + lx * Math.sin(ry) + lz * Math.cos(ry)]);
      }
      const m = new T.Mesh(extrudePoly(pts, Y_PLAZA, h, 0.06), mWavePlanter);
      gPodium.add(m);
      const soil = new T.Mesh(extrudePoly(pts.map(([x, z]) => [cx + (x - cx) * 0.92, cz + (z - cz) * 0.92]), Y_PLAZA + h + 0.07, 0.05), mSoil);
      gPodium.add(soil);
      hk.contact(gPodium, cx, Y_PLAZA + 0.02, cz, rx * 2.2, rz * 2.2, 0.26);
    }

    const yx = fx - 11.4, yz = fz - 1.2;
    const ox2 = fx - 17.8, oz2 = fz + 7.2;
    const wx2 = fx + 12.2, wz2 = fz - 0.8;
    addCurvedPlanter(yx, yz, 4.8, 2.8, 0.34, 0.68);
    addCurvedPlanter(ox2, oz2, 4.4, 2.4, -0.46, 0.68);
    addCurvedPlanter(wx2, wz2, 4.6, 2.6, -0.32, 0.68);

    // D. BLENDER ASSET #7: SCULPTED YELLOW-AND-WHITE QUADRUPEDAL MARINE ARCH WITH EYES & CORAL ANTENNAE (13.jpg, 16.jpg! F3)
    if (typeof window.oceanParkPlazaArchCreature === "function") {
      const archAtlas = hk.canvas(512, 512, (c, w, h) => {
        const r = hk.rng(202405);
        c.fillStyle = "#f4f3ec"; c.fillRect(0, 0, 308, h);
        const patches = [
          [52, 78, 40, 62, "#e8b61e"], [158, 92, 50, 48, "#d49416"], [252, 118, 42, 56, "#e8bc24"],
          [76, 240, 52, 66, "#e8b61e"], [198, 260, 48, 58, "#c88816"], [110, 405, 58, 52, "#e8bc24"],
          [246, 396, 44, 60, "#1a5ca8"], [42, 370, 30, 42, "#1a5ca8"],
        ];
        for (const [px, py, rx, ry, col] of patches) {
          c.fillStyle = col;
          c.beginPath(); c.ellipse(px, py, rx, ry, 0.25, 0, PI * 2); c.fill();
          c.lineWidth = 4; c.strokeStyle = "#1c4268"; c.stroke();
          c.fillStyle = "rgba(255,250,235,0.34)";
          for (let k = 0; k < 18; k++) c.fillRect(px + (r() - 0.5) * rx, py + (r() - 0.5) * ry, 4, 4);
        }
        c.fillStyle = "#1c8a96"; c.fillRect(308, 0, 82, 256);
        c.fillStyle = "#42b6be"; c.fillRect(308, 90, 82, 64);
        c.fillStyle = "#d0241c"; c.fillRect(308, 256, 82, 256);
        c.fillStyle = "#f6f6f0"; c.fillRect(308, 256, 82, 152);
        c.fillStyle = "#16848a"; c.fillRect(308, 256, 82, 92);
        c.fillStyle = "#141a20"; c.fillRect(308, 256, 82, 42);
        c.fillStyle = "#185ca6"; c.fillRect(390, 0, 62, h);
        c.fillStyle = "#f4f3ee"; c.fillRect(451, 0, 61, h);
        c.fillStyle = "#cc221a"; c.fillRect(451, 0, 61, 320);
      });
      const mArch = new T.MeshStandardMaterial({ map: archAtlas, roughness: 0.22, metalness: 0.06 });
      const archMesh = new T.Mesh(window.oceanParkPlazaArchCreature(T), mArch);
      archMesh.position.set(yx, Y_PLAZA + 0.62, yz);
      archMesh.rotation.y = 0.14;
      gEntrance.add(archMesh);
    }

    // E. BLENDER ASSET #8: SCULPTED GLOSSY WHITE & COBALT SEA-WAVE MOSAIC SCULPTURE (16.jpg! F3)
    if (typeof window.oceanParkPlazaWaveSculpture === "function") {
      const waveAtlas = hk.canvas(512, 512, (c, w, h) => {
        const r = hk.rng(202406);
        c.fillStyle = "#f5f5f0"; c.fillRect(0, 0, 348, h);
        c.fillStyle = "#1858a4";
        c.fillRect(0, 148, 348, 86);
        c.fillRect(0, 382, 348, 48);
        c.fillStyle = "#228ca4";
        c.fillRect(0, 234, 348, 32);
        c.fillRect(0, 126, 348, 22);
        c.fillStyle = "#f4f4ef"; c.fillRect(348, 0, 164, h);
        c.fillStyle = "#1858a4"; c.fillRect(348, 0, 164, 96); c.fillRect(348, 416, 164, 96);
        c.fillStyle = "#5c6064"; c.fillRect(348, 120, 164, 272);
        for (let k = 0; k < 620; k++) {
          c.fillStyle = ["#2a2d30", "#909498", "#d2d5d8", "#464a4e", "#b0b4b8"][Math.floor(r() * 5)];
          c.beginPath(); c.arc(354 + r() * 152, 126 + r() * 260, 2 + r() * 3.5, 0, PI * 2); c.fill();
        }
      });
      waveAtlas.wrapS = waveAtlas.wrapT = T.ClampToEdgeWrapping;
      const mWaveSculp = new T.MeshStandardMaterial({ map: waveAtlas, roughness: 0.20, metalness: 0.10 });
      const waveMesh = new T.Mesh(window.oceanParkPlazaWaveSculpture(T), mWaveSculp);
      waveMesh.position.set(ox2, Y_PLAZA + 0.64, oz2);
      waveMesh.rotation.y = -0.36;
      gEntrance.add(waveMesh);
    }
  }

  // =========================================================================
  // 4. EAST TICKET BOOTHS (13-16, 18.jpg/19.jpg), NORTH MEMBERSHIP APPLICATION (1-8, 02.jpg),
  //    WHITE-FRITTED GLASS CANOPIES WITH SPIDER FITTINGS & STAINLESS TURNSTILES (03.jpg, 05.jpg! F5, F14, F15)
  // =========================================================================
  {
    const fritTex = hk.canvas(256, 256, (c, w, h) => {
      c.fillStyle = "rgba(182,212,226,0.34)"; c.fillRect(0, 0, w, h);
      c.fillStyle = "rgba(244,248,250,0.78)";
      for (let y = 0; y < h; y += 12) c.fillRect(0, y, w, 5);
    });
    fritTex.wrapS = fritTex.wrapT = T.RepeatWrapping;
    fritTex.repeat.set(1, 2);
    const mFritCanopy = new T.MeshStandardMaterial({
      map: fritTex, roughness: 0.14, metalness: 0.18, transparent: true, opacity: 0.86, side: T.DoubleSide,
    });
    // Rich, realistic shaded ticket-office interior depth behind darker reflective glazing (NO milky flat box! 02.jpg, 18.jpg, 19.jpg! F14, F15)
    const mClearGlass = new T.MeshStandardMaterial({
      color: "#1e3a46", roughness: 0.06, metalness: 0.48, transparent: true, opacity: 0.44, side: T.DoubleSide,
    });
    const officeIntTex = hk.canvas(256, 256, (c, w, h) => {
      const g = c.createLinearGradient(0, 0, 0, h);
      g.addColorStop(0, "#1c2832"); g.addColorStop(0.42, "#3a4044"); g.addColorStop(0.75, "#4c463e"); g.addColorStop(1, "#262422");
      c.fillStyle = g; c.fillRect(0, 0, w, h);
      for (const lx of [68, 188]) {
        const lg = c.createRadialGradient(lx, 24, 4, lx, 24, 72);
        lg.addColorStop(0, "rgba(255,220,152,0.75)"); lg.addColorStop(1, "rgba(255,220,152,0)");
        c.fillStyle = lg; c.fillRect(lx - 72, 0, 144, 110);
      }
      c.fillStyle = "#5c4d3e"; c.fillRect(0, h * 0.74, w, h * 0.26);
      c.fillStyle = "#8a7862"; c.fillRect(0, h * 0.72, w, 8);
      c.fillStyle = "#183e5e"; c.fillRect(18, 44, 58, 74);
      c.fillStyle = "#c85828"; c.fillRect(178, 48, 56, 68);
      c.fillStyle = "#14181e"; c.fillRect(66, h * 0.52, 42, 34); c.fillRect(148, h * 0.52, 42, 34);
      c.fillStyle = "#2c6486"; c.fillRect(70, h * 0.54, 34, 24); c.fillRect(152, h * 0.54, 34, 24);
      c.strokeStyle = "#98a4ac"; c.lineWidth = 3;
      c.beginPath(); c.arc(w * 0.5, h * 0.78, 12, 0, PI * 2); c.stroke();
      const sg = c.createLinearGradient(0, 0, w, h);
      sg.addColorStop(0, "rgba(170,210,230,0.16)"); sg.addColorStop(0.5, "rgba(170,210,230,0.03)"); sg.addColorStop(1, "rgba(120,175,205,0.12)");
      c.fillStyle = sg; c.fillRect(0, 0, w, h);
    });
    const mOfficeInt = new T.MeshStandardMaterial({
      map: officeIntTex, emissive: "#ffd292", emissiveMap: officeIntTex, emissiveIntensity: 0.26, roughness: 0.52,
    });
    const waveDadoTex = hk.canvas(256, 64, (c, w, h) => {
      c.fillStyle = "#e4c196"; c.fillRect(0, 0, w, h);
      c.fillStyle = "#1862a4";
      c.beginPath(); c.moveTo(0, h);
      for (let x = 0; x <= w; x += 8) c.lineTo(x, h * 0.42 + Math.sin(x / w * PI * 4) * 10);
      c.lineTo(w, h); c.closePath(); c.fill();
      c.strokeStyle = "#88c4e4"; c.lineWidth = 4; c.stroke();
    });
    waveDadoTex.wrapS = T.RepeatWrapping;
    const mWaveDado = new T.MeshStandardMaterial({ map: waveDadoTex, roughness: 0.72 });

    const drawOvalLedSign = (c, w2, h2, bgHex, borderHex, zhText, enText, numText) => {
      c.clearRect(0, 0, w2, h2);
      const rad = h2 * 0.44;
      c.beginPath();
      c.moveTo(rad + 8, 8); c.lineTo(w2 - rad - 8, 8);
      c.arc(w2 - rad - 8, h2 * 0.5, rad, -PI / 2, PI / 2);
      c.lineTo(rad + 8, h2 - 8);
      c.arc(rad + 8, h2 * 0.5, rad, PI / 2, -PI / 2);
      c.closePath();
      c.fillStyle = bgHex; c.fill();
      c.lineWidth = 6; c.strokeStyle = borderHex; c.stroke();
      c.fillStyle = "#181e24";
      c.fillRect(34, h2 * 0.56, w2 - 118, h2 * 0.24);
      c.fillStyle = "#ffffff"; c.textAlign = "left"; c.textBaseline = "middle";
      c.font = "800 26px 'Noto Sans CJK TC', sans-serif"; c.fillText(zhText, 36, h2 * 0.25);
      c.font = "700 17px 'Arial', sans-serif"; c.fillText(enText, 36, h2 * 0.46);
      c.beginPath(); c.arc(w2 - 44, h2 * 0.62, 26, 0, PI * 2);
      c.fillStyle = "#141a20"; c.fill();
      c.lineWidth = 4; c.strokeStyle = "#d8e0e4"; c.stroke();
      c.fillStyle = "#ffffff"; c.textAlign = "center"; c.font = "900 28px 'Arial', sans-serif";
      c.fillText(numText, w2 - 44, h2 * 0.63);
    };

    const ticketWalls = [
      { x0: sx(84.03), z0: 97.29, x1: sx(93.50), z1: 107.74, nums: ["13", "14", "15", "16"] },
      { x0: sx(63.15), z0: 108.35, x1: sx(72.39), z1: 97.71, nums: ["9", "10", "11", "12"] },
    ];
    for (const w of ticketWalls) {
      const dx = w.x1 - w.x0, dz = w.z1 - w.z0, len = Math.hypot(dx, dz);
      const nx0 = -dz / len, nz0 = dx / len;
      const flip = nx0 * (CANOPY_X - (w.x0 + w.x1) * 0.5) + nz0 * (CANOPY_Z - (w.z0 + w.z1) * 0.5) < 0 ? -1 : 1;
      const nx = nx0 * flip, nz = nz0 * flip;
      const ry = Math.atan2(nx, nz);
      addBox(gEntrance, mWaveDado, (w.x0 + w.x1) * 0.5 + nx * 0.08, Y_PLAZA + 0.36, (w.z0 + w.z1) * 0.5 + nz * 0.08, len * 0.98, 0.72, 0.08, ry);
      for (let i = 0; i < 4; i++) {
        const f = 0.14 + i * 0.24;
        const bx = w.x0 + dx * f, bz = w.z0 + dz * f;
        addBox(gEntrance, mOfficeInt, bx + nx * 0.06, Y_PLAZA + 2.22, bz + nz * 0.06, 2.38, 2.24, 0.08, ry);
        addBox(gEntrance, mClearGlass, bx + nx * 0.22, Y_PLAZA + 2.22, bz + nz * 0.22, 2.50, 2.34, 0.06, ry);
        addBox(gEntrance, mats.mClockWhite, bx + nx * 0.36, Y_PLAZA + 1.06, bz + nz * 0.36, 2.60, 0.12, 0.48, ry);
        addBox(gEntrance, mats.mKioskDark, bx + nx * 0.44, Y_PLAZA + 1.13, bz + nz * 0.44, 0.65, 0.04, 0.24, ry);
        addBox(gEntrance, mFritCanopy, bx + nx * 1.48, Y_PLAZA + 5.46, bz + nz * 1.48, 3.12, 0.07, 2.98, ry, -0.26, 0);
        signPlane(gEntrance, 2.52, 0.72, bx + nx * 0.26, Y_PLAZA + 3.92, bz + nz * 0.26, ry,
          (c, w2, h2) => drawOvalLedSign(c, w2, h2, "#174b64", "#98b8c8", "入場門票", "ADMISSION TICKET", w.nums[i]),
          { cw: 384, ch: 112, transparent: true, alphaTest: 0.15, doubleSide: true });
      }
      for (let p = 0; p <= 4; p++) {
        const f = 0.02 + p * 0.24;
        const px = w.x0 + dx * f, pz = w.z0 + dz * f;
        addBox(gEntrance, mats.mSandstone, px + nx * 0.34, Y_PLAZA + 2.55, pz + nz * 0.34, 0.62, 5.15, 0.86, ry);
        addBox(gEntrance, mats.mSteelWhite, px + nx * 1.48, Y_PLAZA + 5.26, pz + nz * 1.48, 0.14, 0.24, 2.90, ry, -0.26, 0);
        addCyl(gEntrance, mats.mSteelWhite, px + nx * 2.55, Y_PLAZA + 5.66, pz + nz * 2.55, 0.08, 0.18, 0, 0, false);
      }
      for (let q = 0; q < 6; q++) {
        const f = 0.08 + q * 0.17;
        addCyl(gEntrance, mats.mSteelWhite, w.x0 + dx * f + nx * 2.8, Y_PLAZA + 0.48, w.z0 + dz * f + nz * 2.8, 0.04, 0.96, 0, 0, false);
      }
    }

    // North-Facing Membership Application Pavilion (02.jpg, 2025-06-22! 8 Orange Oval "會籍申請" Signs + 2 Long Windows!)
    {
      const x0 = sx(50.3), x1 = sx(63.0), zWall = 108.48;
      const len = x1 - x0, mx = (x0 + x1) * 0.5;
      addBox(gEntrance, mWaveDado, mx, Y_PLAZA + 0.36, zWall + 0.08, len, 0.72, 0.08);
      for (const wx of [x0 + len * 0.25, x0 + len * 0.75]) {
        addBox(gEntrance, mOfficeInt, wx, Y_PLAZA + 2.25, zWall + 0.06, len * 0.44, 2.25, 0.08);
        addBox(gEntrance, mClearGlass, wx, Y_PLAZA + 2.25, zWall + 0.18, len * 0.45, 2.32, 0.06);
        addBox(gEntrance, mats.mClockWhite, wx, Y_PLAZA + 1.08, zWall + 0.30, len * 0.46, 0.12, 0.42);
      }
      for (let i = 0; i < 8; i++) {
        const sx2 = x0 + (i + 0.5) * (len / 8);
        signPlane(gEntrance, 1.48, 0.48, sx2, Y_PLAZA + 3.82, zWall + 0.22, 0,
          (c, w2, h2) => drawOvalLedSign(c, w2, h2, "#c8561c", "#f4b87a", "會籍申請", "MEMBERSHIP APPLICATION", String(i + 1)),
          { cw: 384, ch: 120, transparent: true, alphaTest: 0.15, doubleSide: true });
      }
      addBox(gEntrance, mFritCanopy, mx, Y_PLAZA + 5.55, zWall + 1.55, len + 0.6, 0.07, 3.0, 0, -0.18, 0);
      for (let k = 0; k <= 5; k++) {
        const bx = x0 + k * (len / 5);
        addBox(gEntrance, mats.mSteelWhite, bx, Y_PLAZA + 5.34, zWall + 1.55, 0.14, 0.24, 2.95, 0, -0.18, 0);
        addCyl(gEntrance, mats.mSteelWhite, bx, Y_PLAZA + 0.48, zWall + 2.8, 0.04, 0.96, 0, 0, false);
        addCyl(gEntrance, mats.mSteelWhite, bx, Y_PLAZA + 0.48, zWall + 4.4, 0.04, 0.96, 0, 0, false);
      }
    }

    // Central Turnstile Passage: White-Fritted Glass Sky Canopy, Soft Sky-Blue Inner Side Walls (05.jpg!) & Sleek Stainless Turnstiles (03.jpg, F5!)
    addBox(gEntrance, mFritCanopy, CANOPY_X, Y_PLAZA + 5.72, 94.8, 13.8, 0.08, 11.4);
    const mSkyBlueWall = new T.MeshStandardMaterial({ color: "#76a6c6", roughness: 0.72 });
    hk.weathered(mSkyBlueWall, 1.2, 2.2);
    // Side walls running PARALLEL to Z along left/right flanks of passage (leaving central sightline 100% OPEN to Grand Aquarium!)
    addBox(gEntrance, mSkyBlueWall, sx(83.92), Y_PLAZA + 2.45, 94.8, 0.18, 4.9, 10.6);
    addBox(gEntrance, mSkyBlueWall, sx(72.26), Y_PLAZA + 2.45, 94.8, 0.18, 4.9, 10.6);
    // Sky-blue South-facing ticket pavilion rear walls flanking the promenade exit (cleanly OUTSIDE the central passage! 05.jpg!)
    addBox(gEntrance, mSkyBlueWall, sx(96.6), Y_PLAZA + 2.45, 80.12, 13.6, 4.9, 0.18);
    addBox(gEntrance, mSkyBlueWall, sx(58.4), Y_PLAZA + 2.45, 80.72, 14.2, 4.9, 0.18);
    // Two iconic royal-blue plaza umbrellas flanking the inner turnstile promenade (05.jpg!)
    for (const ux of [sx(68.2), sx(87.6)]) {
      addCyl(gEntrance, mats.mSteelWhite, ux, Y_PLAZA + 1.55, 88.2, 0.06, 3.1, 0, 0, false);
      const uTop = new T.Mesh(new T.ConeGeometry(2.1, 0.55, 8), mats.mUmbrellaBlue);
      uTop.position.set(ux, Y_PLAZA + 3.05, 88.2);
      gEntrance.add(uTop);
    }
    const mLedGreen = new T.MeshStandardMaterial({ color: "#28d468", emissive: "#18a848", emissiveIntensity: 0.55, roughness: 0.25 });
    for (let gx = sx(73.2); gx <= sx(83.0); gx += 1.38) {
      addBox(gEntrance, mats.mSteelWhite, gx, Y_PLAZA + 0.46, 94.8, 0.16, 0.92, 1.08);
      addBox(gEntrance, mats.mKioskDark, gx, Y_PLAZA + 0.93, 95.15, 0.14, 0.04, 0.22);
      addBox(gEntrance, mLedGreen, gx, Y_PLAZA + 0.84, 95.35, 0.09, 0.09, 0.04);
      addCyl(gEntrance, mats.mSteelWhite, gx + 0.34, Y_PLAZA + 0.74, 94.8, 0.025, 0.58, 0, PI / 2, false);
      addCyl(gEntrance, mats.mSteelWhite, gx + 0.24, Y_PLAZA + 0.52, 94.8, 0.025, 0.52, 0, PI / 3, false);
    }
    for (const gz of [91.2, 94.8, 98.4]) {
      for (const gx of [-4.2, 0.0, 4.2]) {
        addCyl(gEntrance, mats.mKioskDark, CANOPY_X + gx, Y_PLAZA + 5.28, gz, 0.12, 0.20, 0, 0, false);
      }
    }
  }

  // =========================================================================
  // 5. GRAND AQUARIUM: 260-PANEL TALL POINTED-EGG REFLECTIVE SAPPHIRE DOME (BLENDER #2)
  //    + BROAD OCHRE-GOLD MOSAIC WAVE FINS (BLENDER #3) + ARCHED ROOF VENTS (08.jpg, 09.jpg, 22.jpg, 28.jpg! F7, F8)
  // =========================================================================
  if (typeof window.oceanParkAquariumDome === "function") {
    // Rich sapphire-blue to reflective sky-silver curtain-wall horizontal panel bands + crisp aluminum mullions (08.jpg, 22.jpg, 28.jpg!)
    const domeTex = hk.canvas(512, 512, (c, w, h) => {
      const tiers = 13;
      const th = h / tiers;
      for (let t = 0; t < tiers; t++) {
        const frac = t / tiers; // t=0 is top crown (v=1 -> canvas y=0), t=12 is base!
        const band = Math.floor(t / 2) % 2;
        // Rich saturated sapphire-cobalt lower belly rising to crisp reflective sky-blue upper egg bands (NOT chalky white! 08.jpg, 22.jpg, 28.jpg!)
        const r = Math.round(24 + (1 - frac) * 68 + (band ? 18 : -10));
        const g = Math.round(78 + (1 - frac) * 76 + (band ? 18 : -10));
        const b = Math.round(148 + (1 - frac) * 58 + (band ? 14 : -8));
        c.fillStyle = `rgb(${r},${g},${b})`;
        c.fillRect(0, t * th, w, th);
        // Subtle pane-to-pane glass reflection shimmer
        for (let m = 0; m < 20; m++) {
          const jitter = ((m * 17 + t * 13) % 7 - 3) * 4;
          c.fillStyle = jitter > 0 ? `rgba(210,238,255,${(jitter / 90).toFixed(3)})` : `rgba(12,34,68,${(-jitter / 90).toFixed(3)})`;
          c.fillRect(m * (w / 20), t * th, w / 20, th);
        }
        // Crisp dark-graphite structural transom line
        c.fillStyle = "rgba(20,34,52,0.72)";
        c.fillRect(0, t * th, w, 3.5);
      }
      c.fillStyle = "rgba(20,34,52,0.58)";
      for (let m = 0; m < 20; m++) c.fillRect(m * (w / 20), 0, 2.5, h);
    });
    domeTex.wrapS = T.RepeatWrapping;
    domeTex.wrapT = T.ClampToEdgeWrapping;
    const mDomeFaceted = new T.MeshStandardMaterial({
      color: 0xffffff, map: domeTex, roughness: 0.08, metalness: 0.46,
      transparent: true, opacity: 0.94, side: T.DoubleSide,
    });
    hk.glass("op_aquarium_dome_close", mDomeFaceted, 0.50, 28, 2.2);

    const domeMesh = new T.Mesh(window.oceanParkAquariumDome(T), mDomeFaceted);
    domeMesh.position.set(DOME_X, Y_PLAZA, DOME_Z);
    gAquarium.add(domeMesh);

    // Compact dark-sapphire interior backing safely INSIDE the broad round 22.8m egg dome (ZERO dark seam or poke-through!)
    const innerCore = new T.Mesh(
      new T.CylinderGeometry(3.2, 7.4, 17.6, 16),
      new T.MeshStandardMaterial({ color: "#0c3468", roughness: 0.56, metalness: 0.18 }),
    );
    innerCore.position.set(DOME_X + 0.3, Y_PLAZA + 8.8, DOME_Z - 0.3);
    gAquarium.add(innerCore);
  }

  if (typeof window.oceanParkAquariumRibs === "function") {
    // 2023-2025 Warm sunlit ochre-mustard architectural facade ribbons with sleek cerulean/turquoise mosaic wave bands (08.jpg, 09.jpg, 22.jpg!)
    const ribTex = hk.canvas(1024, 256, (c, w, h) => {
      const r = hk.rng(202508);
      const grad = c.createLinearGradient(0, 0, 0, h);
      grad.addColorStop(0, "#d2a534");
      grad.addColorStop(0.5, "#be9024");
      grad.addColorStop(1, "#9a741b");
      c.fillStyle = grad;
      c.fillRect(0, 0, w, h);
      for (let i = 0; i < 2400; i++) {
        c.fillStyle = r() < 0.5 ? "rgba(255,244,204,0.07)" : "rgba(62,44,12,0.09)";
        c.fillRect(r() * w, r() * h, 4 + r() * 14, 2 + r() * 6);
      }
      // Delicate continuous cerulean/turquoise/ivory mosaic sea-wave linework hugging the long sweeping ribbons (08.jpg, 09.jpg)
      for (const [col, lw, yOff, amp] of [
        ["#1a6d8e", 22, 0.56, 18],
        ["#4ec4cc", 12, 0.57, 15],
        ["#eef8f6", 5,  0.56, 13],
      ]) {
        c.strokeStyle = col;
        c.lineWidth = lw;
        c.lineCap = "round";
        c.beginPath();
        for (let x = 28; x <= w - 32; x += 12) {
          const t = (x - 28) / (w - 60);
          const y = h * yOff + Math.sin(t * PI * 3.0) * amp;
          if (x === 28) c.moveTo(x, y); else c.lineTo(x, y);
        }
        c.stroke();
      }
      for (const [cx, cy, cr, col] of [[240, 138, 12, "#d86438"], [520, 146, 13, "#e48648"], [760, 136, 11, "#269eb2"]]) {
        c.beginPath(); c.ellipse(cx, cy, cr * 1.4, cr * 0.78, 0.15, 0, PI * 2); c.fillStyle = col; c.fill();
      }
    });
    ribTex.wrapS = T.ClampToEdgeWrapping;
    ribTex.wrapT = T.RepeatWrapping;
    const mGoldenWave = new T.MeshStandardMaterial({ map: ribTex, roughness: 0.58, metalness: 0.08 });
    const ribsMesh = new T.Mesh(window.oceanParkAquariumRibs(T), mGoldenWave);
    ribsMesh.position.set(DOME_X, Y_PLAZA, DOME_Z);
    gAquarium.add(ribsMesh);
  }

  // Rooftop mechanical HVAC housings & raised perimeter parapet curbs on Grand Aquarium & Waterfront Arcades (zero flat single-color roofs!)
  for (const [hx, hy, hz, hw, hh, hd, ry] of [
    [sx(82.0), Y_PLAZA + 17.5, -96.0, 5.4, 1.3, 4.2, -0.58],
    [sx(64.0), Y_PLAZA + 17.5, -68.0, 4.6, 1.2, 3.8, -0.58],
    [sx(114.0), Y_PLAZA + 7.6, 22.0, 3.8, 0.9, 5.2, 0.08],
    [sx(108.0), Y_PLAZA + 7.6, 56.0, 3.6, 0.9, 4.4, 0.36],
    [sx(32.0), Y_PLAZA + 7.6, 46.0, 4.2, 0.9, 3.4, -0.52],
    [sx(14.0), Y_PLAZA + 7.6, 36.0, 4.0, 0.9, 3.2, -0.52],
  ]) {
    addBox(gAquarium, mats.mSteelWhite, hx, hy, hz, hw, hh, hd, ry);
    addBox(gAquarium, mats.mKioskDark, hx, hy + hh * 0.52, hz, hw * 0.82, 0.08, hd * 0.82, ry);
  }

  // Grand Aquarium recessed glazed entry portal & structural blue mullions beneath dome
  addBox(gAquarium, mats.mKioskDark, DOME_X - 11.1, Y_PLAZA + 2.4, DOME_Z + 9.1, 11.4, 4.4, 0.35, -0.52);
  addBox(gAquarium, mats.mGlassWindow, DOME_X - 11.5, Y_PLAZA + 2.4, DOME_Z + 9.6, 12.0, 4.6, 0.45, -0.52);
  for (let i = -2; i <= 2; i++) {
    addBox(gAquarium, mats.mOceanBlue, DOME_X - 11.5 + i * 2.2, Y_PLAZA + 2.4, DOME_Z + 9.8, 0.25, 4.6, 0.65, -0.52);
  }

  // Verified verbatim permanent facade lettering "海洋奇觀 / THE GRAND AQUARIUM" contrasting crisply against dark chocolate stucco (08.jpg, 09.jpg, 22.jpg!)
  signPlane(gAquarium, 14.2, 3.8, sx(62.2), Y_PLAZA + 14.0, -51.2, 0.12, (c, w, h) => {
    c.clearRect(0, 0, w, h);
    c.fillStyle = "#f8f9fb";
    c.textAlign = "right";
    c.textBaseline = "middle";
    c.shadowColor = "rgba(0,0,0,0.72)";
    c.shadowBlur = 10;
    c.font = "700 86px 'Noto Sans CJK TC', 'Microsoft JhengHei', sans-serif";
    c.fillText("海洋奇觀", w - 28, h * 0.36);
    c.font = "700 44px 'Georgia', serif";
    c.fillText("THE GRAND AQUARIUM", w - 28, h * 0.74);
  }, { cw: 768, ch: 220, transparent: true, alphaTest: 0.12 });

  // Nine arched brushed-metal mechanical exhaust cowl hoods atop Grand Aquarium parapet (08.jpg, 09.jpg, 22.jpg! F8)
  for (let i = 0; i < 9; i++) {
    const t = i / 8;
    const bx = sx(48.0 + t * 22.0);
    const bz = -64.0 + Math.sin(t * PI) * 8.5 + t * 8.0;
    addBox(gAquarium, mats.mSteelWhite, bx, Y_PLAZA + 17.55, bz, 0.84, 1.38, 0.76, 0.3);
    const hood = new T.Mesh(new T.CylinderGeometry(0.42, 0.42, 0.78, 10, 1, false, 0, PI), mats.mSteelWhite);
    hood.rotation.set(0, 0.3, PI / 2);
    hood.position.set(bx, Y_PLAZA + 18.24, bz);
    gAquarium.add(hood);
    addBox(gAquarium, mats.mPodiumWall, bx + Math.sin(0.3) * 0.42, Y_PLAZA + 17.55, bz + Math.cos(0.3) * 0.42, 0.58, 0.96, 0.10, 0.3);
  }

  // =========================================================================
  // 6. WATERFRONT RETAIL ARCADES: WATERFRONT GIFTS (4 BLENDER PINK OCTOPUSES #10, 3D GIFT-BOX SIGN,
  //    TRANSPARENT GLASS DOORS & ILLUMINATED CORAL INTERIOR! 04.jpg, 06.jpg, 07.jpg, 25.jpg! F6, F14, F15)
  // =========================================================================
  const mWarmShop = new T.MeshStandardMaterial({ color: "#f6dfb4", emissive: "#d8a450", emissiveIntensity: 0.24, roughness: 0.64 });
  const mWoodRib = new T.MeshStandardMaterial({ color: "#5e4634", roughness: 0.78 });
  const mScallopCanopy = new T.MeshStandardMaterial({ color: "#e8eae2", roughness: 0.34, transparent: true, opacity: 0.76, side: T.DoubleSide });
  const mClearShopGlass = new T.MeshStandardMaterial({ color: "#cde6ee", roughness: 0.08, metalness: 0.22, transparent: true, opacity: 0.26, side: T.DoubleSide });

  // 4 differentiated illuminated storefront display showcase textures (eliminating repeated skyline reflections! F14)
  const shopShowcaseMats = [
    ["#1e5678", "#f4d078", "#d85648"],
    ["#2b6456", "#f2e4c2", "#3ca2a8"],
    ["#563c6e", "#f4c868", "#e27898"],
    ["#6e4a32", "#f6e6cc", "#3e8298"],
  ].map(([bg, shelf, accent], idx) => {
    const tex = hk.canvas(256, 256, (c, w, h) => {
      const r = hk.rng(3100 + idx * 97);
      const g = c.createLinearGradient(0, 0, 0, h);
      g.addColorStop(0, bg); g.addColorStop(1, "#1e2024");
      c.fillStyle = g; c.fillRect(0, 0, w, h);
      // Warm interior recessed ceiling spotlights
      for (const lx of [64, 128, 192]) {
        const lg = c.createRadialGradient(lx, 18, 4, lx, 18, 86);
        lg.addColorStop(0, "rgba(255,244,210,0.88)"); lg.addColorStop(1, "rgba(255,244,210,0)");
        c.fillStyle = lg; c.fillRect(lx - 86, 0, 172, 110);
      }
      // Illuminated merchandise shelves & colorful goods
      for (const sy of [92, 148, 204]) {
        c.fillStyle = shelf; c.fillRect(14, sy, w - 28, 8);
        for (let gx = 24; gx < w - 34; gx += 26) {
          c.fillStyle = r() < 0.45 ? accent : r() < 0.75 ? "#f4f2ea" : "#44a2bc";
          c.fillRect(gx, sy - 18 - r() * 14, 16, 18 + r() * 14);
        }
      }
    });
    return new T.MeshStandardMaterial({ map: tex, emissive: "#ffe4b4", emissiveMap: tex, emissiveIntensity: 0.34, roughness: 0.68 });
  });

  // West Arcade storefront colonnade (skip bays i=3 & i=4 around Waterfront Gifts so zero floating grey slats intrude! F6)
  for (let i = 0; i < 7; i++) {
    if (i === 3 || i === 4) continue;
    const wz = 18.0 + i * 8.4;
    const wx = sx(110.2 - i * 2.55);
    addBox(gArcades, mats.mArcadeLavender, wx, Y_PLAZA + 2.8, wz, 0.55, 5.6, 7.8, 0.32);
    addBox(gArcades, shopShowcaseMats[i % 4], wx - 0.14, Y_PLAZA + 2.1, wz, 0.16, 3.3, 5.4, 0.32);
    addBox(gArcades, mClearShopGlass, wx - 0.38, Y_PLAZA + 2.1, wz, 0.08, 3.5, 5.6, 0.32);
    addBox(gArcades, mScallopCanopy, wx - 1.45, Y_PLAZA + 4.35, wz, 2.5, 0.14, 7.0, 0.32);
    addBox(gArcades, mWoodRib, wx - 1.45, Y_PLAZA + 4.22, wz - 2.6, 2.55, 0.18, 0.20, 0.32);
    addBox(gArcades, mWoodRib, wx - 1.45, Y_PLAZA + 4.22, wz + 2.6, 2.55, 0.18, 0.20, 0.32);
    addCyl(gArcades, mWoodRib, wx - 2.1, Y_PLAZA + 2.1, wz + 3.2, 0.22, 4.2, 0, 0, false);
  }
  // East Arcade storefront colonnade: exact outward normal toward Lagoon (+0.492, -0.870) so ALL 6 recessed lit showcases + reflective glass show clearly in view-arcades.png! (F14!)
  for (let i = 0; i < 6; i++) {
    const t = i / 5;
    const ex = sx(49.5 - t * 38.0);
    const ez = 47.0 - t * 21.5;
    const enx = 0.492, enz = -0.870;
    addBox(gArcades, mats.mSandstone, ex, Y_PLAZA + 2.8, ez, 7.2, 5.6, 0.55, -0.52);
    addBox(gArcades, mats.mKioskDark, ex + enx * 0.28, Y_PLAZA + 2.1, ez + enz * 0.28, 5.4, 3.55, 0.14, -0.52);
    addBox(gArcades, shopShowcaseMats[(i + 1) % 4], ex + enx * 0.34, Y_PLAZA + 2.1, ez + enz * 0.34, 5.05, 3.22, 0.10, -0.52);
    addBox(gArcades, mClearShopGlass, ex + enx * 0.42, Y_PLAZA + 2.1, ez + enz * 0.42, 5.20, 3.34, 0.05, -0.52);
    addBox(gArcades, mats.mKioskDark, ex + enx * 0.45, Y_PLAZA + 2.1, ez + enz * 0.45, 0.08, 3.30, 0.06, -0.52);
    addBox(gArcades, mats.mOceanBlue, ex + enx * 1.15, Y_PLAZA + 4.35, ez + enz * 1.15, 6.6, 0.22, 2.0, -0.52);
  }
  // Pearlescent White Dome rib rings
  for (const [dx, dz, dr] of [[sx(108.5), 29.0, 4.8], [sx(35.5), 43.0, 4.5]]) {
    for (let k = 0; k < 4; k++) {
      const arch = new T.Mesh(new T.TorusGeometry(dr + 0.08, 0.12, 6, 20, PI), mats.mSteelWhite);
      arch.rotation.y = k * PI / 4;
      arch.position.set(dx, Y_PLAZA + 6.8, dz);
      gArcades.add(arch);
    }
  }

  // WATERFRONT GIFTS HERO PORTAL (04.jpg, 06.jpg, 07.jpg, 25.jpg! F6, F14, F15):
  // Curved lilac stucco, left pale-blue wave-relief & brown pebble-niche walls, 4 fish-scale columns + 4 BLENDER PINK OCTOPUSES (#10),
  // radiating wood-ribbed scalloped fan canopy, 3D gift-box sign, frameless transparent double glass doors & full lit coral interior!
  {
    const x0 = sx(102.97), z0 = 40.5, x1 = sx(98.25), z1 = 49.97;
    const dx = x1 - x0, dz = z1 - z0, len = Math.hypot(dx, dz);
    const ux = dx / len, uz = dz / len;
    const nx = -dz / len, nz = dx / len; // (-0.895, -0.446) outward ESE into promenade!
    const ry = Math.atan2(nx, nz);
    const mx = (x0 + x1) * 0.5, mz = (z0 + z1) * 0.5;
    const wfGroup = new T.Group();
    wfGroup.position.set(mx, Y_PLAZA, mz);
    wfGroup.rotation.y = ry;
    gArcades.add(wfGroup);

    // Curved lilac facade wall framing an OPEN central doorway + side display windows (zero opaque wall across doorway!)
    addBox(wfGroup, mats.mArcadeLavender, -4.4, 3.1, 0.25, 2.4, 6.2, 0.55);
    addBox(wfGroup, mats.mArcadeLavender,  4.4, 3.1, 0.25, 2.4, 6.2, 0.55);
    addBox(wfGroup, mats.mArcadeLavender,  0.0, 5.15, 0.25, 11.2, 2.1, 0.55);

    // Left flanking sculpted pale-blue water-wave relief wall & warm brown pebble-mosaic niche (04.jpg! F6)
    const waveReliefTex = hk.canvas(256, 256, (c, w, h) => {
      c.fillStyle = "#98b8d0"; c.fillRect(0, 0, w, h);
      for (let y = 8; y < h; y += 16) {
        c.strokeStyle = y % 32 === 0 ? "#c8dfee" : "#6c8ea8";
        c.lineWidth = 5;
        c.beginPath();
        for (let x = 0; x <= w; x += 8) c.lineTo(x, y + Math.sin(x * 0.08 + y * 0.1) * 6);
        c.stroke();
      }
    });
    const pebbleWallTex = hk.canvas(256, 256, (c, w, h) => {
      const r = hk.rng(6041);
      c.fillStyle = "#483424"; c.fillRect(0, 0, w, h);
      for (let y = 10; y < h; y += 18) {
        for (let x = 10; x < w; x += 18) {
          c.fillStyle = ["#7c5838", "#9e744e", "#604228", "#b28860", "#4e3420"][Math.floor(r() * 5)];
          c.beginPath(); c.ellipse(x + (r() - 0.5) * 4, y + (r() - 0.5) * 4, 7.5, 6.5, r(), 0, PI * 2); c.fill();
        }
      }
    });
    addBox(wfGroup, new T.MeshStandardMaterial({ map: waveReliefTex, roughness: 0.72 }), -5.8, 3.1, 0.62, 1.3, 6.0, 0.45);
    addBox(wfGroup, new T.MeshStandardMaterial({ map: pebbleWallTex, roughness: 0.86 }), -7.0, 3.1, 0.52, 1.2, 6.0, 0.42);
    addBox(wfGroup, new T.MeshStandardMaterial({ map: waveReliefTex, roughness: 0.72 }), -8.2, 3.1, 0.66, 1.2, 6.0, 0.48);

    // Real 3D ILLUMINATED WATERFRONT GIFTS INTERIOR ROOM directly behind transparent frameless glass double doors (06.jpg, 07.jpg, 25.jpg! F15)
    // Placed strictly INSIDE the ±3.8m alcove cutout (side walls at ±3.62m!) so ocean-blue mural walls & plush shelves show 100% cleanly!
    const intFloorTex = hk.canvas(256, 256, (c, w, h) => {
      c.fillStyle = "#9e322e"; c.fillRect(0, 0, w, h);
      c.fillStyle = "#d4a836"; c.beginPath(); c.arc(w * 0.5, h * 0.5, 76, 0, PI * 2); c.fill();
      c.fillStyle = "#486878"; c.beginPath(); c.arc(w * 0.22, h * 0.25, 44, 0, PI * 2); c.fill();
      c.beginPath(); c.arc(w * 0.82, h * 0.78, 48, 0, PI * 2); c.fill();
    });
    const mIntCeil = new T.MeshStandardMaterial({ color: "#68b6d8", emissive: "#4490b6", emissiveIntensity: 0.45, roughness: 0.52 });
    const intMuralTex = hk.canvas(512, 256, (c, w, h) => {
      const r = hk.rng(6077);
      const g = c.createLinearGradient(0, 0, 0, h * 0.52);
      g.addColorStop(0, "#3886b4"); g.addColorStop(0.55, "#60a8c8"); g.addColorStop(1, "#82bcb8");
      c.fillStyle = g; c.fillRect(0, 0, w, h * 0.52);
      for (let k = 0; k < 8; k++) {
        c.fillStyle = "rgba(210,244,255,0.16)";
        c.beginPath(); c.moveTo(k * 72, 0); c.lineTo(k * 72 + 28, 0); c.lineTo(k * 72 - 18, h * 0.52); c.lineTo(k * 72 - 42, h * 0.52); c.fill();
      }
      c.fillStyle = "#3a2e26"; c.fillRect(0, h * 0.50, w, h * 0.50);
      for (const lx of [84, 212, 340, 448]) {
        const lg = c.createRadialGradient(lx, h * 0.52, 4, lx, h * 0.52, 74);
        lg.addColorStop(0, "rgba(255,236,184,0.72)"); lg.addColorStop(1, "rgba(255,236,184,0)");
        c.fillStyle = lg; c.fillRect(lx - 74, h * 0.45, 148, 95);
      }
      const plushCols = ["#f2ece2", "#f0c858", "#e87c74", "#4eb8c6", "#9e7cc8", "#e8a452", "#62b47c"];
      for (const sy of [158, 198, 238]) {
        c.fillStyle = "#e8d29c"; c.fillRect(8, sy, w - 16, 6);
        for (let x = 14; x < w - 20; x += 22) {
          c.fillStyle = plushCols[Math.floor(r() * plushCols.length)];
          c.beginPath(); c.roundRect(x, sy - 24 - r() * 8, 16, 24 + r() * 8, 6); c.fill();
        }
      }
    });
    const mIntMural = new T.MeshStandardMaterial({ map: intMuralTex, emissive: "#ffe4b4", emissiveMap: intMuralTex, emissiveIntensity: 0.38, roughness: 0.48 });
    addBox(wfGroup, new T.MeshStandardMaterial({ map: intFloorTex, roughness: 0.45 }), 0, 0.04, -3.6, 7.4, 0.08, 7.5);
    addBox(wfGroup, mIntCeil, 0, 4.42, -3.6, 7.4, 0.14, 7.5);
    const coveRing = new T.Mesh(new T.TorusGeometry(2.65, 0.24, 8, 28), new T.MeshStandardMaterial({ color: "#88c6dc", emissive: "#589ec0", emissiveIntensity: 0.32, roughness: 0.55 }));
    coveRing.rotation.x = PI / 2;
    coveRing.position.set(0, 4.25, -3.9);
    wfGroup.add(coveRing);
    addBox(wfGroup, mIntMural, 0, 2.24, -7.15, 7.36, 4.38, 0.14);
    addBox(wfGroup, mIntMural, -3.62, 2.24, -3.6, 0.14, 4.38, 7.2);
    addBox(wfGroup, mIntMural,  3.62, 2.24, -3.6, 0.14, 4.38, 7.2);
    const counterTex = hk.canvas(256, 128, (c, w, h) => {
      c.fillStyle = "#484038"; c.fillRect(0, 0, w, h);
      for (let y = 8; y < h; y += 12) { c.fillStyle = "rgba(255,240,210,0.14)"; c.fillRect(0, y, w, 3); }
      c.fillStyle = "#f2d492"; c.fillRect(w * 0.20, 22, w * 0.60, 76);
      c.fillStyle = "#b47c38"; for (let y = 46; y < 92; y += 22) c.fillRect(w * 0.22, y, w * 0.56, 6);
    });
    addCyl(wfGroup, new T.MeshStandardMaterial({ map: counterTex, roughness: 0.56 }), 0, 0.58, -4.0, 1.55, 1.16, 0, 0, false);
    addCyl(wfGroup, mWarmShop, 0, 1.18, -4.0, 1.62, 0.08, 0, 0, false);
    const mCoralTrunk = new T.MeshStandardMaterial({ color: "#c29248", roughness: 0.78 });
    for (const [cx, cz, lean] of [[-0.62, -3.55, 0.14], [0.62, -3.55, -0.14], [-0.52, -4.45, 0.12], [0.52, -4.45, -0.12]]) {
      addCyl(wfGroup, mCoralTrunk, cx, 2.38, cz, 0.13, 3.1, 0, lean, false);
      addCyl(wfGroup, mCoralTrunk, cx + lean * 1.1, 3.62, cz, 0.08, 0.75, 0, lean * 2.5, false);
    }
    const mushUnder = new T.Mesh(
      new T.ConeGeometry(2.05, 0.42, 24, 1, true),
      new T.MeshStandardMaterial({ color: "#d4c4a8", emissive: "#b89c70", emissiveIntensity: 0.44, roughness: 0.62, side: T.DoubleSide }),
    );
    mushUnder.position.set(0, 2.86, -4.0);
    wfGroup.add(mushUnder);
    const mushTop = new T.Mesh(
      new T.SphereGeometry(2.12, 24, 10, 0, PI * 2, 0, PI * 0.36),
      new T.MeshStandardMaterial({ color: "#8c7e6c", roughness: 0.74, side: T.DoubleSide }),
    );
    mushTop.scale.set(1.0, 0.46, 1.0);
    mushTop.position.set(0, 2.66, -4.0);
    wfGroup.add(mushTop);
    const mCoralGlass = new T.MeshStandardMaterial({ color: "#dc2226", emissive: "#c0181c", emissiveIntensity: 0.58, roughness: 0.22 });
    const spireGeo = new T.ConeGeometry(0.055, 0.96, 5);
    for (let b = 0; b < 28; b++) {
      const a = (b / 28) * PI * 2;
      const layer = b % 2;
      const rad = layer ? 0.56 : 0.34;
      const tilt = 0.48 + (b % 3) * 0.42;
      const sp = new T.Mesh(spireGeo, mCoralGlass);
      sp.position.set(Math.cos(a) * rad, 3.92 - layer * 0.18, -3.9 + Math.sin(a) * rad);
      sp.rotation.set(Math.sin(a) * tilt, 0, -Math.cos(a) * tilt);
      wfGroup.add(sp);
    }
    const chandCore = new T.Mesh(new T.SphereGeometry(0.38, 10, 8), mCoralGlass);
    chandCore.position.set(0, 3.98, -3.9);
    wfGroup.add(chandCore);

    // Frameless transparent glass double entrance doors with curved stainless steel pull handles (25.jpg! F6, F14)
    addBox(wfGroup, mClearShopGlass, -0.82, 1.68, 0.44, 1.54, 3.30, 0.04);
    addBox(wfGroup, mClearShopGlass,  0.82, 1.68, 0.44, 1.54, 3.30, 0.04);
    addBox(wfGroup, mClearShopGlass, -2.55, 1.68, 0.42, 1.50, 3.20, 0.04);
    addBox(wfGroup, mClearShopGlass,  2.55, 1.68, 0.42, 1.50, 3.20, 0.04);
    // Curved chrome pull handles on the double glass doors (25.jpg!)
    for (const hx of [-0.14, 0.14]) {
      addCyl(wfGroup, mats.mSteelWhite, hx, 1.38, 0.54, 0.025, 1.15, 0, 0, false);
    }

    // 4 Fish-scale textured teal-bronze entrance columns + 4 BLENDER SCULPTED PINK OCTOPUSES (#10, 04.jpg, 25.jpg! F6)
    const scaleColTex = hk.canvas(128, 256, (c, w, h) => {
      c.fillStyle = "#4e564e"; c.fillRect(0, 0, w, h);
      for (let y = 0; y < h; y += 18) {
        for (let x = 0; x < w; x += 22) {
          const ox = x + ((y / 18) % 2) * 11;
          c.fillStyle = "#6c766c"; c.beginPath(); c.arc(ox, y, 10, 0, PI); c.fill();
          c.strokeStyle = "#2c342e"; c.lineWidth = 2; c.stroke();
        }
      }
    });
    scaleColTex.wrapS = scaleColTex.wrapT = T.RepeatWrapping;
    const mScaleCol = new T.MeshStandardMaterial({ map: scaleColTex, roughness: 0.72 });
    const octAtlas = hk.canvas(256, 256, (c, w, h) => {
      const g = c.createLinearGradient(0, 0, 168, h);
      g.addColorStop(0, "#f29498"); g.addColorStop(0.6, "#de7882"); g.addColorStop(1, "#f6b8b6");
      c.fillStyle = g; c.fillRect(0, 0, 168, h);
      // Pale peach suction-cup dots along tentacles
      c.fillStyle = "#fbd4cc";
      for (let y = 14; y < h; y += 22) for (let x = 14; x < 160; x += 24) {
        c.beginPath(); c.arc(x, y, 5, 0, PI * 2); c.fill();
      }
      c.fillStyle = "#181a20"; c.fillRect(168, 0, 88, 128);
      c.fillStyle = "#5c4234"; c.fillRect(168, 128, 88, 128);
    });
    const mOctopus = new T.MeshStandardMaterial({ map: octAtlas, roughness: 0.34, metalness: 0.04 });
    const octGeo = typeof window.oceanParkWaterfrontOctopus === "function" ? window.oceanParkWaterfrontOctopus(T) : null;

    const colXs = [-4.35, -1.78, 1.78, 4.35];
    for (const cx of colXs) {
      const cz = 0.76 + (1.0 - Math.abs(cx) / 4.8) * 0.36;
      addCyl(wfGroup, mScaleCol, cx, 1.55, cz, 0.24, 3.10, 0, 0, false);
      if (octGeo) {
        const oct = new T.Mesh(octGeo, mOctopus);
        oct.position.set(cx, 3.05, cz);
        oct.scale.set(0.86, 0.86, 0.86);
        wfGroup.add(oct);
      }
    }

    // Sweeping scalloped fan-shaped translucent ribbed timber canopy radiating horizontally over the 4 octopuses + glowing white globe lamps (04.jpg! F6)
    const fanRibs = 9;
    for (let i = 0; i < fanRibs; i++) {
      const frac = -1.0 + 2.0 * i / (fanRibs - 1);
      const ang = frac * 0.56;
      const rx = Math.sin(ang) * 3.8, rz = Math.cos(ang) * 1.95 + 0.35;
      addBox(wfGroup, mWoodRib, rx, 4.55 + (1 - frac * frac) * 0.20, rz, 0.14, 0.16, 3.6, -ang, 0.08, 0);
    }
    const fanRoof = new T.Mesh(new T.CylinderGeometry(5.8, 5.8, 0.10, 20, 1, false, -PI * 0.38, PI * 0.76), mScallopCanopy);
    fanRoof.scale.set(1.0, 1.0, 0.64);
    fanRoof.position.set(0, 4.72, 0.38);
    fanRoof.rotation.x = 0.08;
    wfGroup.add(fanRoof);
    for (const lx of [-3.4, 0.0, 3.4]) {
      const globe = new T.Mesh(new T.SphereGeometry(0.18, 8, 6), new T.MeshStandardMaterial({ color: "#fff8e8", emissive: "#ffe4a0", emissiveIntensity: 0.45 }));
      globe.position.set(lx, 4.46, 2.75 - Math.abs(lx) * 0.12);
      wfGroup.add(globe);
    }

    // 3D Colourful Gift-Box "海濱禮品廊 WATERFRONT GIFTS" Sign framed cleanly proud BETWEEN the center pink octopuses (04.jpg, 25.jpg! F6)
    const drawGiftSign = (c, w, h, backDepth) => {
      c.clearRect(0, 0, w, h);
      const boxes = [
        [28, 48, 72, 86, "#e8645c", "#32b4a4"], [88, 22, 82, 108, "#f0a258", "#e85448"],
        [158, 12, 86, 118, "#4ec4ba", "#f0b848"], [238, 10, 88, 122, "#4c88d4", "#f27468"],
        [322, 16, 84, 116, "#f29478", "#3cb8aa"], [398, 28, 76, 104, "#54c29e", "#e8685c"],
        [458, 52, 66, 84, "#e67068", "#f2c44c"],
      ];
      for (const [bx, by, bw, bh, col, rib] of boxes) {
        c.fillStyle = backDepth ? "#8c4a38" : col;
        c.fillRect(bx, by, bw, bh);
        if (!backDepth) {
          c.fillStyle = rib;
          c.fillRect(bx + bw * 0.42, by, bw * 0.16, bh);
          c.fillRect(bx, by + bh * 0.42, bw, bh * 0.16);
          c.strokeStyle = "rgba(40,22,18,0.35)"; c.lineWidth = 3; c.strokeRect(bx, by, bw, bh);
        }
      }
      c.textAlign = "center"; c.textBaseline = "middle";
      c.font = "900 72px 'Noto Sans CJK TC', sans-serif";
      c.lineWidth = 10; c.strokeStyle = "#7a4424"; c.strokeText("海濱禮品廊", w * 0.5, h * 0.44);
      c.fillStyle = backDepth ? "#b88a34" : "#fff0a4"; c.fillText("海濱禮品廊", w * 0.5, h * 0.44);
      c.font = "900 40px 'Arial', sans-serif";
      c.lineWidth = 8; c.strokeStyle = "#7a4424"; c.strokeText("WATERFRONT GIFTS", w * 0.5, h * 0.78);
      c.fillStyle = backDepth ? "#b88a34" : "#ffef9e"; c.fillText("WATERFRONT GIFTS", w * 0.5, h * 0.78);
    };
    signPlane(wfGroup, 4.1, 1.48, 0.0, 3.76, 1.38, 0, (c, w, h) => drawGiftSign(c, w, h, true),
      { cw: 540, ch: 180, transparent: true, alphaTest: 0.20, doubleSide: true });
    signPlane(wfGroup, 4.1, 1.48, 0.0, 3.76, 1.52, 0, (c, w, h) => drawGiftSign(c, w, h, false),
      { cw: 540, ch: 180, transparent: true, alphaTest: 0.20, doubleSide: true });
  }

  // Ginger Grill horizontal wave-ribbed rings, dome ribs & official "Ginger Grill 爐炭燒" sign
  for (let r = 0; r < 5; r++) {
    const band = new T.Mesh(new T.TorusGeometry(9.32, 0.18, 6, 32), mats.mClockWhite);
    band.rotation.x = PI / 2;
    band.position.set(sx(-3.0), Y_PLAZA + 3.6 + r * 0.65, 16.5);
    gArcades.add(band);
  }
  for (let k = 0; k < 6; k++) {
    const rib = new T.Mesh(new T.TorusGeometry(9.06, 0.14, 6, 20, PI), mats.mGoldTrim);
    rib.scale.set(1.0, 0.72, 1.0);
    rib.rotation.y = k * PI / 6;
    rib.position.set(sx(-3.0), Y_PLAZA + 7.2, 16.5);
    gArcades.add(rib);
  }
  signPlane(gArcades, 6.4, 1.8, sx(3.8), Y_PLAZA + 4.3, 10.2, 0.72, (c, w, h) => {
    c.clearRect(0, 0, w, h);
    c.fillStyle = "#ffffff"; c.strokeStyle = "#1b242c"; c.lineWidth = 8;
    c.textAlign = "center"; c.textBaseline = "middle";
    c.font = "italic 700 68px 'Georgia', serif";
    c.strokeText("Ginger Grill", w * 0.5, h * 0.42); c.fillText("Ginger Grill", w * 0.5, h * 0.42);
    c.font = "700 32px 'Noto Sans CJK TC', sans-serif";
    c.strokeText("爐炭燒", w * 0.5, h * 0.80); c.fillText("爐炭燒", w * 0.5, h * 0.80);
  }, { cw: 512, ch: 160, transparent: true, alphaTest: 0.15 });

  // Lakeside Chill terrace kiosks articulation (timber slats, glazed serving windows & warm interior glow) + blue sun umbrellas (08.jpg, 22.jpg)
  for (const [kx, kz, kw, kd, ry] of [
    [sx(46.0), 22.0, 8.5, 6.2, -0.50],
    [sx(35.0), 17.5, 9.0, 6.5, -0.50],
    [sx(22.5), 11.0, 8.5, 6.0, -0.45],
  ]) {
    const nx = -Math.sin(ry), nz = -Math.cos(ry);
    // Serving counter windows facing lagoon (-Z local) and promenade (+Z local)
    for (const sgn of [-1, 1]) {
      const ox = nx * sgn * (kd * 0.5 + 0.04), oz = nz * sgn * (kd * 0.5 + 0.04);
      addBox(gArcades, mats.mGlassWindow, kx + ox, Y_PLAZA + 2.3, kz + oz, kw * 0.72, 1.9, 0.14, ry);
      addBox(gArcades, mWarmShop, kx + ox * 0.92, Y_PLAZA + 2.3, kz + oz * 0.92, kw * 0.66, 1.65, 0.12, ry);
      addBox(gArcades, mats.mSandstone, kx + ox * 1.04, Y_PLAZA + 1.25, kz + oz * 1.04, kw * 0.78, 0.16, 0.36, ry);
      addBox(gArcades, mWoodRib, kx + ox * 1.06, Y_PLAZA + 3.45, kz + oz * 1.06, kw * 0.88, 0.24, 0.65, ry);
    }
    // Roof trim coping over kiosk
    addBox(gArcades, mats.mKioskDark, kx, Y_PLAZA + 4.46, kz, kw * 0.82, 0.14, kd * 0.82, ry);
  }
  for (const [ux, uz] of [[sx(50), 16], [sx(42), 12], [sx(32), 8], [sx(22), 4], [sx(14), 0], [sx(56), 22]]) {
    addCyl(gArcades, mats.mSteelWhite, ux, Y_PLAZA + 1.5, uz, 0.08, 3.0, 0, 0, false);
    const umb = new T.Mesh(new T.ConeGeometry(2.15, 0.72, 8), mats.mUmbrellaBlue);
    umb.position.set(ux, Y_PLAZA + 3.05, uz);
    gArcades.add(umb);
    hk.contact(gArcades, ux, Y_PLAZA + 0.02, uz, 3.8, 3.8, 0.22);
  }

  // Applause Pavilion facade articulation: strictly aligned to polyApplause NW edge ([6.6,-60.88] -> [-28.68,-39.33])!
  {
    const x0 = sx(6.6), z0 = -60.88, x1 = sx(-28.68), z1 = -39.33;
    const dx = x1 - x0, dz = z1 - z0, len = Math.hypot(dx, dz);
    const ux = dx / len, uz = dz / len;
    // Outward normal facing NE/North toward Lagoon & Waterfront Plaza
    const nx = uz, nz = -ux;
    const ary = Math.atan2(-dz, dx);
    const ax = (x0 + x1) * 0.5, az = (z0 + z1) * 0.5;
    for (let i = -3; i <= 3; i++) {
      const px = ax + ux * (i * 5.1) + nx * 0.22;
      const pz = az + uz * (i * 5.1) + nz * 0.22;
      addBox(gPavCarousel, mats.mClockWhite, px, Y_WF + 4.75, pz, 0.62, 9.4, 0.55, ary);
    }
    // Flush recessed glazed foyer bays & overhanging steel entrance canopy on NW facade (clear of wall face -> zero z-fighting!)
    addBox(gPavCarousel, mWarmShop, ax + nx * 0.10, Y_WF + 2.4, az + nz * 0.10, 15.2, 4.0, 0.08, ary);
    addBox(gPavCarousel, mats.mGlassWindow, ax + nx * 0.22, Y_WF + 2.4, az + nz * 0.22, 15.8, 4.4, 0.12, ary);
    addBox(gPavCarousel, mats.mSteelWhite, ax + nx * 1.45, Y_WF + 4.9, az + nz * 1.45, 17.4, 0.24, 3.1, ary);
    // Roof standing-seam arch ribs on Applause Pavilion barrel roof
    for (let k = -4; k <= 4; k++) {
      const rx = sx(-18.9) + ux * (k * 4.4);
      const rz = -63.1 + uz * (k * 4.4);
      const rib = new T.Mesh(new T.TorusGeometry(12.55, 0.14, 6, 18, PI), mats.mSteelWhite);
      rib.scale.set(1.0, 0.28, 1.0);
      rib.rotation.y = ary + PI / 2;
      rib.position.set(rx, Y_WF + 10.6, rz);
      gPavCarousel.add(rib);
    }
    // Articulate remaining 3 perimeter facades of Applause Pavilion + rear/side facades of Grand Aquarium & Arcades
    // with vertical pilasters, horizontal cornice bands & dark louvered ventilation grilles so ZERO flat blank walls appear in 360° eye-street! (F19)
    const appEdges = [
      [[sx(-28.68), -39.33], [sx(-44.5), -65.23]],
      [[sx(-44.5), -65.23], [sx(-9.21), -86.79]],
      [[sx(-9.21), -86.79], [sx(6.6), -60.88]],
    ];
    for (const [[ex0, ez0], [ex1, ez1]] of appEdges) {
      const edx = ex1 - ex0, edz = ez1 - ez0, elen = Math.hypot(edx, edz);
      const eux = edx / elen, euz = edz / elen;
      const enx = euz, enz = -eux;
      const ery = Math.atan2(-edz, edx);
      const emx = (ex0 + ex1) * 0.5, emz = (ez0 + ez1) * 0.5;
      addBox(gPavCarousel, mats.mClockWhite, emx + enx * 0.14, Y_WF + 8.6, emz + enz * 0.14, elen - 0.6, 0.36, 0.30, ery);
      addBox(gPavCarousel, mats.mClockWhite, emx + enx * 0.14, Y_WF + 1.2, emz + enz * 0.14, elen - 0.6, 0.32, 0.28, ery);
      const nPil = Math.max(3, Math.floor(elen / 5.4));
      for (let i = 0; i <= nPil; i++) {
        const f = i / nPil;
        const px = ex0 + edx * f + enx * 0.16, pz = ez0 + edz * f + enz * 0.16;
        addBox(gPavCarousel, mats.mClockWhite, px, Y_WF + 4.75, pz, 0.48, 9.2, 0.38, ery);
      }
      addBox(gPavCarousel, mats.mKioskDark, emx + enx * 0.12, Y_WF + 6.4, emz + enz * 0.12, elen * 0.52, 1.85, 0.18, ery);
    }
    // Outer East & West Ticket Pavilion + Arcade service facade articulation so 0° & 315° eye-street/near never show blank cream walls!
    const backFacadeEdges = [
      [gEntrance, Y_PLAZA, 4.8, [sx(50.1), 108.48], [sx(49.83), 83.12]],
      [gEntrance, Y_PLAZA, 4.8, [sx(103.64), 80.23], [sx(103.98), 107.62]],
      [gEntrance, Y_PLAZA, 4.8, [sx(103.98), 107.62], [sx(93.5), 107.74]],
      [gArcades, Y_PLAZA, 6.4, [sx(122.83), 34.11], [sx(103.61), 73.18]],
      [gArcades, Y_PLAZA, 6.4, [sx(121.84), 10.05], [sx(122.87), 27.13]],
      [gAquarium, Y_PLAZA, 16.0, [sx(121.53), -64.1], [sx(87.67), -110.94]],
      [gAquarium, Y_PLAZA, 16.0, [sx(60.91), -111.78], [sx(35.66), -100.27]],
    ];
    for (const [grp, y0, hWall, [ex0, ez0], [ex1, ez1]] of backFacadeEdges) {
      const edx = ex1 - ex0, edz = ez1 - ez0, elen = Math.hypot(edx, edz);
      const enx = -edz / elen, enz = edx / elen;
      const ery = Math.atan2(-edz, edx);
      const emx = (ex0 + ex1) * 0.5, emz = (ez0 + ez1) * 0.5;
      // Distinct recessed/proud planes (>= 4cm separation front & back!) -> ZERO z-fighting with walls, pilasters or grilles!
      addBox(grp, mats.mSandstoneWarm, emx + enx * 0.11, y0 + hWall * 0.72, emz + enz * 0.11, elen - 1.2, 0.38, 0.30, ery);
      addBox(grp, mats.mPodiumWall, emx + enx * 0.10, y0 + 1.4, emz + enz * 0.10, elen - 1.2, 0.32, 0.28, ery);
      const nPil = Math.max(3, Math.floor(elen / 6.5));
      for (let i = 1; i < nPil; i++) {
        const f = i / nPil;
        addBox(grp, mats.mSandstoneWarm, ex0 + edx * f + enx * 0.12, y0 + hWall * 0.5, ez0 + edz * f + enz * 0.12, 0.52, hWall - 0.6, 0.42, ery);
      }
      addBox(grp, mats.mKioskDark, emx + enx * 0.09, y0 + hWall * 0.48, emz + enz * 0.09, Math.min(10.0, elen * 0.42), 2.2, 0.10, ery);
    }
  }

  // Verified 2025-06-22 Sculpted Seaweed Coral Archway with Curved Glass Canopy, Scrollwork, Orbs & 3 Banner Icons (10.jpg! F13)
  {
    const ax = sx(-58.0), az = -26.0, ary = 0.42;
    const archGrp = new T.Group();
    archGrp.position.set(ax, Y_WF, az);
    archGrp.rotation.y = ary;
    gPavCarousel.add(archGrp);
    const mSeaweed = new T.MeshStandardMaterial({ color: "#3d8676", roughness: 0.74 });
    hk.weathered(mSeaweed, 0.8, 1.4);
    const mOrb = new T.MeshStandardMaterial({ color: "#4ac8d8", roughness: 0.20, metalness: 0.16 });
    for (const sgn of [-1, 1]) {
      // Sculpted organic seaweed-textured pillar with flared base & capital
      addCyl(archGrp, mSeaweed, sgn * 3.15, 2.65, 0, 0.42, 5.3, 0, 0, false);
      addCyl(archGrp, mSeaweed, sgn * 3.15, 0.42, 0, 0.56, 0.84, 0, 0, false);
      // Flanking wrought-iron scrollwork wing brackets studded with glowing turquoise glass orbs (10.jpg!)
      const scroll = new T.Mesh(new T.TorusGeometry(1.15, 0.08, 6, 14, PI * 1.35), mats.mVintageGreen);
      scroll.position.set(sgn * 4.25, 1.85, 0);
      scroll.rotation.z = sgn > 0 ? -0.4 : PI + 0.4;
      archGrp.add(scroll);
      const orb = new T.Mesh(new T.SphereGeometry(0.18, 8, 6), mOrb);
      orb.position.set(sgn * 4.32, 2.22, 0.12);
      archGrp.add(orb);
      // Low brick planter box hugging each archway pier
      addBox(archGrp, mats.mTerracottaDome, sgn * 4.45, 0.36, 0.15, 2.2, 0.72, 1.25);
    }
    // Curved arched slatted dark-green glass & steel canopy spanning top of archway (10.jpg!)
    const topArch = new T.Mesh(new T.TorusGeometry(4.6, 0.24, 6, 18, PI * 0.52), mats.mVintageGreen);
    topArch.rotation.z = PI * 0.24;
    topArch.position.set(0, 1.95, 0);
    archGrp.add(topArch);
    const topGlass = new T.Mesh(new T.CylinderGeometry(4.7, 4.7, 1.4, 16, 1, true, -PI * 0.25, PI * 0.50), mats.mGlassCanopy);
    topGlass.rotation.set(-PI / 2, 0, 0);
    topGlass.position.set(0, 1.98, 0);
    archGrp.add(topGlass);
    // White banner with verbatim text + ALL 3 BLACK ICONS (carousel pavilion, fork/knife, Ocean Express train — 10.jpg! F13)
    signPlane(archGrp, 5.6, 2.25, 0, 4.25, 0.05, 0, (c, w, h) => {
      c.fillStyle = "#eef0ed"; c.fillRect(0, 0, w, h);
      c.fillStyle = "#18242c"; c.textAlign = "left"; c.textBaseline = "middle";
      c.font = "800 36px 'Noto Sans CJK TC', sans-serif"; c.fillText("香港老大街", 24, 40);
      c.font = "700 25px 'Arial', sans-serif"; c.fillText("Old Hong Kong", 24, 74);
      c.font = "800 36px 'Noto Sans CJK TC', sans-serif"; c.fillText("威威天地", 24, 118);
      c.font = "700 25px 'Arial', sans-serif"; c.fillText("Whiskers Harbour", 24, 152);
      c.fillRect(24, 174, w * 0.66, 3);
      c.font = "800 34px 'Noto Sans CJK TC', sans-serif"; c.fillText("海洋列車", 24, 206);
      c.font = "700 24px 'Arial', sans-serif"; c.fillText("Ocean Express", 24, 238);
      // Icon 1: Carousel / pavilion silhouette
      c.beginPath(); c.moveTo(276, 112); c.lineTo(304, 92); c.lineTo(332, 112); c.closePath(); c.fill();
      c.fillRect(284, 114, 4, 24); c.fillRect(302, 114, 4, 24); c.fillRect(320, 114, 4, 24);
      c.fillRect(280, 138, 48, 6);
      // Icon 2: Fork & knife dining symbol (10.jpg!)
      c.fillRect(348, 94, 4, 48); c.fillRect(344, 94, 3, 18); c.fillRect(352, 94, 3, 18);
      c.fillRect(366, 94, 6, 48);
      // Icon 3: Ocean Express submarine-train icon (10.jpg!)
      c.strokeStyle = "#18242c"; c.lineWidth = 5;
      c.beginPath(); c.ellipse(314, 218, 28, 20, 0, 0, PI * 2); c.stroke();
      c.fillRect(298, 210, 12, 10); c.fillRect(316, 210, 12, 10);
      c.fillRect(292, 242, 44, 4);
      // Right-pointing arrow matching 10.jpg
      c.lineWidth = 10; c.lineCap = "round"; c.lineJoin = "round";
      c.beginPath(); c.moveTo(w * 0.78, h * 0.50); c.lineTo(w * 0.93, h * 0.50);
      c.moveTo(w * 0.87, h * 0.34); c.lineTo(w * 0.93, h * 0.50); c.lineTo(w * 0.87, h * 0.66); c.stroke();
    }, { cw: 540, ch: 264, doubleSide: true });
  }

  // Sea Life Carousel underwater marine conservation mural plinth, filigree turquoise balustrade & marine animal mounts (10.jpg! F13)
  {
    const muralTex = hk.canvas(512, 128, (c, w, h) => {
      const g = c.createLinearGradient(0, 0, 0, h);
      g.addColorStop(0, "#76d2e8"); g.addColorStop(0.55, "#2490c4"); g.addColorStop(1, "#124c88");
      c.fillStyle = g; c.fillRect(0, 0, w, h);
      // Painted marine silhouette dolphins, turtles & coral reef mural around base drum (10.jpg!)
      c.fillStyle = "rgba(255,255,255,0.68)";
      for (let x = 32; x < w; x += 88) {
        c.beginPath(); c.ellipse(x, 54, 24, 11, -0.2, 0, PI * 2); c.fill();
        c.beginPath(); c.moveTo(x - 20, 56); c.lineTo(x - 34, 44); c.lineTo(x - 32, 66); c.closePath(); c.fill();
      }
      c.fillStyle = "#1c7a72";
      for (let x = 10; x < w; x += 48) {
        c.beginPath(); c.arc(x, h - 8, 22, PI, 0); c.fill();
      }
    });
    muralTex.wrapS = T.RepeatWrapping;
    const muralDrum = new T.Mesh(new T.CylinderGeometry(11.46, 11.46, 2.75, 28, 1, true),
      new T.MeshStandardMaterial({ map: muralTex, roughness: 0.62 }));
    muralDrum.position.set(CAROUSEL_X, Y_WF + 1.4, CAROUSEL_Z);
    gPavCarousel.add(muralDrum);
    const carouselRail = new T.Mesh(new T.TorusGeometry(10.8, 0.14, 6, 32), mats.mTealTrim);
    carouselRail.rotation.x = PI / 2;
    carouselRail.position.set(CAROUSEL_X, Y_WF + 3.9, CAROUSEL_Z);
    gPavCarousel.add(carouselRail);
    const mountCols = [mats.mClockWhite, mats.mTealTrim, mats.mGoldTrim, mats.mArcadeLavender];
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * PI * 2;
      const hx = CAROUSEL_X + Math.cos(a) * 7.8;
      const hz = CAROUSEL_Z + Math.sin(a) * 7.8;
      addCyl(gPavCarousel, mats.mGoldTrim, hx, Y_WF + 5.5, hz, 0.055, 4.8, 0, 0, false);
      const hy = Y_WF + 4.4 + (i % 2) * 0.55;
      const body = new T.Mesh(new T.SphereGeometry(0.55, 8, 6), mountCols[i % 4]);
      body.scale.set(0.85, 0.78, 1.55);
      body.position.set(hx, hy, hz);
      body.rotation.y = -a;
      gPavCarousel.add(body);
    }
  }

  // =========================================================================
  // 7. AQUA CITY LAGOON: STACKED LAYERED COASTAL SHORELINE ROCK LEDGES (09.jpg, 28.jpg!), MIST SYMBIO FOUNTAINS,
  //    PROPERLY SCALED MINI LIGHTHOUSE (1.7m!), SLEEK RC BOATS, REMOTE BOAT SIGN & DUAL-WHEEL CONSOLES
  // =========================================================================
  // A. Stacked multi-tiered natural coastal boulder ledges rising solidly from the emerald lagoon floor (y = 0.06..2.0 m)
  //    lining the entire rocky shoreline & forming the layered tilted rock dike beside the RC boat bay! (09.jpg 2025-06, 28.jpg 2013-08)
  {
    const boulderTex = hk.canvas(256, 256, (c, w, h) => {
      const r = hk.rng(9044);
      const grad = c.createLinearGradient(0, 0, 0, h);
      grad.addColorStop(0, "#94897a");
      grad.addColorStop(0.45, "#786e62");
      grad.addColorStop(0.74, "#544f46");
      grad.addColorStop(1, "#2a3c32"); // wet dark mossy submerged waterline base!
      c.fillStyle = grad; c.fillRect(0, 0, w, h);
      // Horizontal natural sedimentary strata fractures & mineral speckling
      for (let y = 14; y < h * 0.8; y += 22) {
        c.strokeStyle = "rgba(38,34,28,0.44)";
        c.lineWidth = 2 + r() * 3;
        c.beginPath();
        for (let x = 0; x <= w; x += 16) c.lineTo(x, y + Math.sin(x * 0.05 + y) * 4);
        c.stroke();
      }
      for (let i = 0; i < 2400; i++) {
        const g = 64 + Math.floor(r() * 94);
        c.fillStyle = `rgba(${g + 6},${Math.round(g * 0.94)},${Math.round(g * 0.82)},0.38)`;
        c.beginPath(); c.ellipse(r() * w, r() * h, 4 + r() * 14, 2.5 + r() * 7, r() * 0.4, 0, PI * 2); c.fill();
      }
    });
    // Smoothly shaded weathered sedimentary coastal rock material (no crisp low-poly paper facets up close!)
    const mCoastalRock = new T.MeshStandardMaterial({ map: boulderTex, roughness: 0.94, metalness: 0.0 });

    // 3 sculpted angular stratified boulder templates: broad flat-topped slab, chunky coastal ledge block, angular cap boulder
    const makeRockGeo = (sx0, sy0, sz0, seedOff, flatTop = false) => {
      const g = new T.DodecahedronGeometry(1.0, 1);
      const pos = g.attributes.position;
      for (let i = 0; i < pos.count; i++) {
        const vx = pos.getX(i), vy = pos.getY(i), vz = pos.getZ(i);
        const n = 0.80 + 0.24 * Math.sin(vx * 3.3 + vz * 2.7 + seedOff) + 0.16 * Math.cos(vy * 4.5 - vx * 2.2 + seedOff);
        let yOut = vy * n * sy0;
        if (flatTop && yOut > sy0 * 0.56) yOut = sy0 * 0.56 + (yOut - sy0 * 0.56) * 0.25;
        pos.setXYZ(i, vx * n * sx0, yOut, vz * n * sz0);
      }
      g.computeVertexNormals();
      return g;
    };
    const rockSlabGeo = makeRockGeo(1.42, 0.52, 1.12, 0.4, true);
    const rockBlockGeo = makeRockGeo(1.18, 0.68, 0.96, 2.1, true);
    const rockCapGeo = makeRockGeo(0.95, 0.64, 0.84, 4.7, false);

    // Continuous multi-tier rock bank polylines tracing EVERY shoreline bank + the iconic tilted layered rock dike separating RC bay & main lagoon! (09.jpg, 28.jpg)
    const rockBanks = [
      // South-West Grand Aquarium shoreline (massive 3-tier stacked boulders! 08.jpg, 09.jpg, 28.jpg)
      { pts: [[86, -18], [76, -22], [66, -26], [56, -32], [44, -38], [34, -44], [24, -52], [18, -62]], step: 3.1, tiers: 3, scale: 1.95 },
      // Layered rocky promontory / dike separating RC Boat Bay from Main Lagoon (very prominent in 09.jpg & 28.jpg!)
      { pts: [[37, -14], [34, -19], [31, -24], [28, -29], [24, -35]], step: 2.3, tiers: 3, scale: 1.75 },
      // East shore flanking RC Boat Bay & Promenade (kept clean of the 23.jpg viewing railing! 09.jpg, 23.jpg)
      { pts: [[26, -14.0], [16, -15.8], [8, -20.5], [11, -27], [17, -36], [19, -46]], step: 3.2, tiers: 2, scale: 1.50 },
      // North & West shores facing Lakeside Chill & Arcades (08.jpg, 28.jpg)
      { pts: [[34, -2], [44, 7], [58, 13], [70, 22], [84, 24], [89, 13], [91, -2], [87, -14]], step: 3.6, tiers: 2, scale: 1.65 },
    ];
    for (const bank of rockBanks) {
      for (let seg = 0; seg < bank.pts.length - 1; seg++) {
        const [x0, z0] = bank.pts[seg], [x1, z1] = bank.pts[seg + 1];
        const len = Math.hypot(x1 - x0, z1 - z0);
        const dirA = Math.atan2(x1 - x0, z1 - z0);
        const nSteps = Math.max(1, Math.round(len / bank.step));
        for (let k = 0; k < nSteps; k++) {
          const f = (k + 0.5) / nSteps;
          const bx = sx(x0 + (x1 - x0) * f);
          const bz = z0 + (z1 - z0) * f;
          const sc = bank.scale * (0.86 + rand() * 0.34);
          // Tier 1: Wide submerged foundation boulder grounded directly on Y_LAGOON_FLOOR (visible right through translucent emerald water!)
          pushInst(
            gLagoon, rockSlabGeo, mCoastalRock,
            bx + (rand() - 0.5) * 0.9, Y_LAGOON_FLOOR + 0.28, bz + (rand() - 0.5) * 0.9,
            sc * 1.32, sc * 0.62, sc * 1.15,
            (rand() - 0.5) * 0.14, dirA + (rand() - 0.5) * 0.5, (rand() - 0.5) * 0.14,
          );
          // Tier 2: Interlocking tilted stratified coastal ledge rising cleanly out of waterline (y = 0.68..1.25 m)
          pushInst(
            gLagoon, rockBlockGeo, mCoastalRock,
            bx + (rand() - 0.5) * 0.55, Y_WATER + 0.22 + rand() * 0.18, bz + (rand() - 0.5) * 0.55,
            sc * 1.02, sc * 0.78, sc * 0.94,
            0.14 + (rand() - 0.5) * 0.22, dirA + (rand() - 0.5) * 0.7, (rand() - 0.5) * 0.24,
          );
          // Tier 3: Stacked upper cap boulders cresting smoothly along the Grand Aquarium bank & RC rock dike!
          if (bank.tiers >= 3 && (k % 2 === 0 || rand() < 0.58)) {
            pushInst(
              gLagoon, rockCapGeo, mCoastalRock,
              bx + (rand() - 0.5) * 0.45, Y_WATER + 0.72 + rand() * 0.28, bz + (rand() - 0.5) * 0.45,
              sc * 0.76, sc * 0.68, sc * 0.74,
              (rand() - 0.5) * 0.26, dirA + 0.8 + rand() * 1.2, (rand() - 0.5) * 0.24,
            );
          }
        }
      }
    }
  }

  // B. Delicate Feathered Translucent Symbio Central Lagoon Fountain (replaces thick opaque plastic tubes! F9)
  {
    const mSprayArc = new T.MeshStandardMaterial({
      color: "#eafaff", roughness: 0.12, transparent: true, opacity: 0.42, depthWrite: false,
    });
    for (let i = 0; i < 24; i++) {
      const a = (i / 24) * PI * 2;
      const pts = [
        new T.Vector3(LAGOON_X + Math.cos(a) * 9.5, Y_WATER + 0.22, LAGOON_Z + Math.sin(a) * 9.5),
        new T.Vector3(LAGOON_X + Math.cos(a) * 6.8, Y_WATER + 4.8 + (i % 2) * 0.9, LAGOON_Z + Math.sin(a) * 6.8),
        new T.Vector3(LAGOON_X + Math.cos(a) * 4.2, Y_WATER + 0.12, LAGOON_Z + Math.sin(a) * 4.2),
      ];
      gLagoon.add(new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts), 18, 0.028, 5, false), mSprayArc));
    }
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * PI * 2 + 0.13;
      const pts = [
        new T.Vector3(LAGOON_X + Math.cos(a) * 5.1, Y_WATER + 0.32, LAGOON_Z + Math.sin(a) * 5.1),
        new T.Vector3(LAGOON_X + Math.cos(a) * 3.0, Y_WATER + 5.8, LAGOON_Z + Math.sin(a) * 3.0),
        new T.Vector3(LAGOON_X + Math.cos(a) * 1.4, Y_WATER + 0.18, LAGOON_Z + Math.sin(a) * 1.4),
      ];
      gLagoon.add(new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts), 18, 0.025, 5, false), mSprayArc));
    }
    const plumeTex = hk.canvas(256, 512, (c, w, h) => {
      c.clearRect(0, 0, w, h);
      const r = hk.rng(7712);
      for (let i = 0; i < 75; i++) {
        const spread = (r() - 0.5) * 0.85;
        const topY = h * (0.08 + r() * 0.28);
        const grad = c.createLinearGradient(w * 0.5, h, w * (0.5 + spread), topY);
        grad.addColorStop(0, "rgba(232,252,255,0.68)");
        grad.addColorStop(0.6, "rgba(218,248,255,0.34)");
        grad.addColorStop(1, "rgba(240,254,255,0.0)");
        c.strokeStyle = grad;
        c.lineWidth = 2 + r() * 6;
        c.beginPath();
        c.moveTo(w * 0.5 + spread * 24, h);
        c.quadraticCurveTo(w * (0.5 + spread * 0.55), h * 0.45, w * (0.5 + spread), topY);
        c.stroke();
      }
    });
    const mPlumeFan = new T.MeshStandardMaterial({
      map: plumeTex, transparent: true, opacity: 0.72, depthWrite: false, side: T.DoubleSide, roughness: 0.15,
    });
    const fanGeo = new T.PlaneGeometry(5.2, 8.6);
    for (let k = 0; k < 4; k++) {
      const blade = new T.Mesh(fanGeo, mPlumeFan);
      blade.position.set(LAGOON_X, Y_WATER + 4.4, LAGOON_Z);
      blade.rotation.y = k * PI / 4;
      gLagoon.add(blade);
    }
  }

  // C. Remote-Boat Bay: TRUE-SCALE 1.7m Miniature Red-White Lighthouse on Craggy Multi-Rock Islet, Snug Bumper Tyres,
  //    Sleek Rounded-Bow RC Speedboats, "夢幻水都 Aqua City 遙控船 Remote boat" Sign & Dual-Wheel Coin-Op Consoles
  //    STRICTLY INSIDE THE TURQUOISE RAILING ON THE BRICK PROMENADE! (08.jpg, 09.jpg, 22.jpg, 23.jpg! F9)
  {
    const lx = sx(27.5), lz = -16.4;
    const mRedStripe = new T.MeshStandardMaterial({ color: "#b62226", roughness: 0.46 });
    const mTyre = new T.MeshStandardMaterial({ color: "#222528", roughness: 0.86 });
    // Craggy multi-boulder natural rock islet with rough wet-stone texture (NOT a smooth grey hemisphere! 09.jpg, 23.jpg! F9)
    const isletTex = hk.canvas(128, 128, (c, w, h) => {
      const r = hk.rng(2309);
      c.fillStyle = "#6e6860"; c.fillRect(0, 0, w, h);
      for (let i = 0; i < 650; i++) {
        c.fillStyle = r() < 0.45 ? "rgba(42,38,34,0.34)" : r() < 0.8 ? "rgba(156,148,136,0.28)" : "rgba(52,72,50,0.25)";
        c.fillRect(r() * w, r() * h, 4 + r() * 10, 2 + r() * 6);
      }
    });
    const mCragRock = new T.MeshStandardMaterial({ map: isletTex, roughness: 0.94, flatShading: true });
    const cragGeo = new T.DodecahedronGeometry(0.48, 0);
    for (const [rx, ry, rz, sx2, sy2, sz2, rot] of [
      [0.0, 0.22, 0.0, 1.45, 0.92, 1.35, 0.4],
      [-0.52, 0.14, 0.34, 1.15, 0.66, 0.95, 1.2],
      [0.54, 0.15, 0.26, 1.05, 0.72, 1.05, 2.1],
      [-0.36, 0.16, -0.46, 1.18, 0.68, 0.92, 0.9],
      [0.44, 0.12, -0.42, 1.08, 0.62, 0.98, 1.7],
      [0.04, 0.14, 0.56, 0.92, 0.58, 0.88, 2.8],
      [-0.12, 0.32, -0.08, 0.86, 0.64, 0.82, 0.2],
    ]) {
      const chunk = new T.Mesh(cragGeo, mCragRock);
      chunk.position.set(lx + rx, Y_WATER + ry, lz + rz);
      chunk.scale.set(sx2, sy2, sz2);
      chunk.rotation.set(rot * 0.4, rot, rot * 0.25);
      gLagoon.add(chunk);
    }
    const tyreGeo = new T.TorusGeometry(0.24, 0.10, 6, 10);
    tyreGeo.rotateX(PI / 2);
    for (let i = 0; i < 10; i++) {
      const a = (i / 10) * PI * 2;
      pushInst(gLagoon, tyreGeo, mTyre, lx + Math.cos(a) * 1.28, Y_WATER + 0.08, lz + Math.sin(a) * 1.28, 1, 1, 1);
    }
    for (let s = 0; s < 5; s++) {
      addCyl(gLagoon, s % 2 ? mRedStripe : mats.mClockWhite, lx, Y_WATER + 0.54 + s * 0.26, lz, 0.24 - s * 0.025, 0.27, 0, 0, false);
    }
    addCyl(gLagoon, mats.mClockWhite, lx, Y_WATER + 1.72, lz, 0.16, 0.08, 0, 0, false);
    const lhCap = new T.Mesh(new T.ConeGeometry(0.15, 0.24, 8), mRedStripe);
    lhCap.position.set(lx, Y_WATER + 1.88, lz);
    gLagoon.add(lhCap);

    // 5 sleek streamlined miniature RC speedboats (smooth tapered ellipsoid hull + sloped tinted cockpit + deck trim — 09.jpg, 23.jpg! F9)
    const hullGeo = new T.SphereGeometry(0.42, 12, 8);
    hullGeo.scale(0.68, 0.26, 1.75);
    const cabinGeo = new T.SphereGeometry(0.24, 10, 6, 0, PI * 2, 0, PI * 0.55);
    cabinGeo.scale(0.82, 0.52, 1.45);
    const mBoatGlass = new T.MeshStandardMaterial({ color: "#1c2832", roughness: 0.14, metalness: 0.42 });
    for (const [bx, bz, ry, col] of [
      [lx + 1.85, lz + 1.45, 0.7, mRedStripe],
      [lx - 2.15, lz + 2.05, -0.4, mats.mOceanBlue],
      [lx - 1.55, lz - 2.35, 2.2, mats.mGoldTrim],
      [lx + 2.75, lz - 1.15, -1.8, mats.mVintageGreen],
      [lx + 0.65, lz - 1.65, 1.4, mRedStripe],
    ]) {
      const bg = new T.Group();
      bg.position.set(bx, Y_WATER + 0.08, bz);
      bg.rotation.y = ry;
      bg.add(new T.Mesh(hullGeo, col));
      const deck = new T.Mesh(hullGeo, mats.mClockWhite);
      deck.scale.set(0.84, 0.55, 0.84);
      deck.position.y = 0.05;
      bg.add(deck);
      const cab = new T.Mesh(cabinGeo, mBoatGlass);
      cab.position.set(0, 0.09, -0.06);
      bg.add(cab);
      gLagoon.add(bg);
    }

    // Shoreline "夢幻水都 Aqua City 遙控船 Remote boat" sign, Dual-Wheel Coin-Op Consoles & Blue Umbrellas
    // Placed STRICTLY INSIDE the turquoise railing on the brick promenade (cx0 = sx(22.5), cz0 = -9.2 -> 2.1m onto brick deck! 08.jpg, 22.jpg, 23.jpg! F9)
    const cx0 = sx(22.5), cz0 = -9.2, cRy = -0.92;
    const rcGrp = new T.Group();
    rcGrp.position.set(cx0, Y_PLAZA, cz0);
    rcGrp.rotation.y = cRy;
    gLagoon.add(rcGrp);
    signPlane(rcGrp, 1.95, 1.65, 0, 1.15, 0.12, 0, (c, w, h) => {
      c.clearRect(0, 0, w, h);
      c.fillStyle = "#1876b8";
      c.beginPath(); c.roundRect(12, 68, w - 24, h - 78, 28); c.fill();
      c.lineWidth = 8; c.strokeStyle = "#52c6e8"; c.stroke();
      c.fillStyle = "#f2f4f6"; c.fillRect(w * 0.42, 10, 44, 62);
      c.fillStyle = "#cc2426"; c.fillRect(w * 0.42, 24, 44, 18);
      c.fillStyle = "#e8e8e4"; c.beginPath(); c.ellipse(w * 0.5, 76, 86, 26, 0, PI, 0); c.fill();
      c.fillStyle = "#e6cc34"; c.beginPath(); c.roundRect(38, 92, w - 76, h - 120, 22); c.fill();
      c.textAlign = "center"; c.textBaseline = "middle";
      c.font = "900 58px 'Noto Sans CJK TC', sans-serif";
      c.lineWidth = 6; c.strokeStyle = "#142848"; c.strokeText("夢幻水都", w * 0.5, 134);
      c.fillStyle = "#d82624"; c.fillText("夢幻水都", w * 0.5, 134);
      c.font = "900 42px 'Arial', sans-serif";
      c.fillStyle = "#1258a2"; c.fillText("Aqua City", w * 0.34, 198);
      c.font = "900 40px 'Noto Sans CJK TC', sans-serif";
      c.fillStyle = "#167a64"; c.fillText("遙控船", w * 0.72, 188);
      c.font = "800 24px 'Arial', sans-serif";
      c.fillStyle = "#b82420"; c.fillText("Remote boat", w * 0.72, 224);
    }, { cw: 384, ch: 280, transparent: true, alphaTest: 0.15, doubleSide: true });

    const consoleFrontTex = hk.canvas(256, 160, (c, w, h) => {
      c.fillStyle = "#e6dfd2"; c.fillRect(0, 0, w, h);
      c.strokeStyle = "#8a7e6e"; c.lineWidth = 6; c.strokeRect(4, 4, w - 8, h - 8);
      c.fillStyle = "#5c3626"; c.fillRect(8, 8, w - 16, 62);
      for (const gx of [52, 204]) {
        c.fillStyle = "#76b8c4"; c.beginPath(); c.roundRect(gx - 34, 16, 68, 44, 10); c.fill();
        c.fillStyle = "#1a2832";
        c.beginPath(); c.arc(gx - 14, 38, 12, 0, PI * 2); c.fill();
        c.beginPath(); c.arc(gx + 14, 38, 12, 0, PI * 2); c.fill();
        c.strokeStyle = "#f2f4f0"; c.lineWidth = 2;
        c.beginPath(); c.arc(gx - 14, 38, 10, 0, PI * 2); c.stroke();
        c.beginPath(); c.arc(gx + 14, 38, 10, 0, PI * 2); c.stroke();
      }
      c.fillStyle = "#f5f4ee"; c.fillRect(w * 0.5 - 30, 18, 60, 102);
      c.strokeStyle = "#24282e"; c.lineWidth = 3; c.strokeRect(w * 0.5 - 30, 18, 60, 102);
      c.fillStyle = "#22262c"; c.fillRect(w * 0.5 - 22, 26, 44, 16);
      c.fillStyle = "#707880";
      for (let y = 52; y < 108; y += 11) c.fillRect(w * 0.5 - 20, y, 40, 4);
    });
    const mConsoleBody = new T.MeshStandardMaterial({ map: consoleFrontTex, roughness: 0.56 });
    const mConsoleBrown = new T.MeshStandardMaterial({ color: "#5c3626", roughness: 0.48 });
    const wheelGeo = new T.TorusGeometry(0.24, 0.024, 6, 16);
    for (const sxOff of [-2.2, 2.2]) {
      addBox(rcGrp, mConsoleBody, sxOff, 0.58, 0.0, 1.85, 0.96, 0.62);
      addBox(rcGrp, mConsoleBrown, sxOff, 1.08, -0.02, 1.80, 0.26, 0.58, 0, 0.34, 0);
      for (const wx of [-0.54, 0.54]) {
        const wg = new T.Group();
        wg.position.set(sxOff + wx, 1.04, 0.36);
        wg.rotation.x = -0.34;
        wg.add(new T.Mesh(wheelGeo, mats.mSteelWhite));
        for (let sp = 0; sp < 3; sp++) {
          const sa = sp * (PI * 2 / 3) + 0.52;
          const spoke = new T.Mesh(new T.CylinderGeometry(0.014, 0.014, 0.24, 6), mats.mSteelWhite);
          spoke.position.set(Math.cos(sa) * 0.11, Math.sin(sa) * 0.11, 0);
          spoke.rotation.z = sa - PI / 2;
          wg.add(spoke);
        }
        const hub = new T.Mesh(new T.CylinderGeometry(0.052, 0.052, 0.06, 8), mats.mGoldTrim);
        hub.rotation.x = PI / 2;
        wg.add(hub);
        rcGrp.add(wg);
      }
    }
    for (const ux of [-2.9, 3.0]) {
      addCyl(rcGrp, mats.mSteelWhite, ux, 1.65, 1.25, 0.07, 3.3, 0, 0, false);
      const umb = new T.Mesh(new T.ConeGeometry(2.35, 0.78, 8), mats.mUmbrellaBlue);
      umb.position.set(ux, 3.32, 1.25);
      rcGrp.add(umb);
    }
  }

  // D. 13 Refined Turquoise Jellyfish Lamp Poles with Radial Struts, Pierced Lantern Ring & Twin Black Floodlights/Speakers (08.jpg, 09.jpg, 28.jpg! F9)
  const poleSpots = [
    [76, -34], [62, -39], [46, -44], [30, -52], [18, -46],
    [12, -28], [22, -7.2], [38, 6], [58, 16], [76, 22],
    [91, 8], [92, -10], [85, -26],
  ].map(([x, z]) => [sx(x), z]);

  for (const [px, pz] of poleSpots) {
    addCyl(gLagoon, mats.mTealTrim, px, Y_PLAZA + 3.1, pz, 0.16, 6.2, 0, 0, false);
    addCyl(gLagoon, mats.mTealTrim, px, Y_PLAZA + 1.5, pz, 0.32, 1.6, 0, 0, false);
    addBox(gLagoon, mats.mTealTrim, px, Y_PLAZA + 3.6, pz, 0.85, 0.42, 0.16, 0.5);
    const cap = new T.Mesh(new T.ConeGeometry(1.52, 0.42, 12), mats.mOceanBlue);
    cap.position.set(px, Y_PLAZA + 6.42, pz);
    gLagoon.add(cap);
    const ring = new T.Mesh(new T.TorusGeometry(1.26, 0.08, 6, 16), mats.mTealTrim);
    ring.rotation.x = PI / 2; ring.position.set(px, Y_PLAZA + 5.95, pz); gLagoon.add(ring);
    for (let s = 0; s < 4; s++) {
      const a = s * PI * 0.5 + 0.4;
      addBox(gLagoon, mats.mTealTrim, px + Math.cos(a) * 0.62, Y_PLAZA + 6.08, pz + Math.sin(a) * 0.62, 1.24, 0.06, 0.06, -a, 0, 0.16);
    }
    for (const dx of [-0.55, 0.55]) {
      addBox(gLagoon, mats.mKioskDark, px + dx, Y_PLAZA + 5.55, pz, 0.36, 0.48, 0.34, 0.25);
      addCyl(gLagoon, mats.mKioskDark, px + dx * 0.85, Y_PLAZA + 5.15, pz + 0.26, 0.11, 0.28, PI / 2, 0, false);
    }
    hk.contact(gLagoon, px, Y_PLAZA + 0.02, pz, 1.5, 1.5, 0.32);
  }

  // E. OPEN-WORK FILIGREE TURQUOISE CORAL PROMENADE RAILING (replaces solid blue box wall! 08.jpg, 09.jpg, 23.jpg!)
  {
    const coralRailTex = hk.canvas(512, 128, (c, w, h) => {
      c.clearRect(0, 0, w, h);
      // Top & bottom turquoise horizontal rails
      c.fillStyle = "#168b96";
      c.fillRect(0, 8, w, 12);
      c.fillRect(0, 28, w, 7);
      c.fillRect(0, h - 16, w, 10);
      // Delicate wavy vertical coral-inspired balusters (~82% transparent open see-through!)
      c.strokeStyle = "#178e9a";
      c.lineWidth = 5;
      for (let x = 14; x < w; x += 28) {
        c.beginPath();
        for (let y = 26; y <= h - 12; y += 6) {
          const t = (y - 26) / (h - 38);
          const ox = x + Math.sin(t * PI * 2.0 + (x * 0.08)) * 5.5;
          if (y === 26) c.moveTo(ox, y); else c.lineTo(ox, y);
        }
        c.stroke();
      }
      // Subtle top highlight
      c.fillStyle = "rgba(180,242,248,0.45)";
      c.fillRect(0, 8, w, 3);
    });
    coralRailTex.wrapS = T.RepeatWrapping;
    coralRailTex.wrapT = T.ClampToEdgeWrapping;
    const mCoralRail = new T.MeshStandardMaterial({
      map: coralRailTex, alphaTest: 0.45, transparent: false, side: T.DoubleSide, roughness: 0.42, metalness: 0.16,
    });
    const mConcreteCurb = street.granite();

    // Traces the exact polyLagoon brick promenade rim around the NE Remote Boat quay so consoles sit safely INSIDE railing! (08.jpg, 22.jpg! F9)
    const railEdge = [
      [88, 25], [68, 24], [46, 8], [34.8, 0.2], [29.8, -10.5], [12.5, -11.6], [5.2, -18.5], [16, -40],
      [22, -62], [38, -44], [68, -28], [86, -20], [92, -2], [88, 25],
    ].map(([x, z]) => [sx(x), z]);

    // Low-poly 6x4 sphere for turquoise post finials (<= 36 tris so 0% small-dense!)
    const finialGeo = new T.SphereGeometry(0.11, 6, 4);
    for (let i = 0; i < railEdge.length - 1; i++) {
      const [x1, z1] = railEdge[i], [x2, z2] = railEdge[i + 1];
      const len = Math.hypot(x2 - x1, z2 - z1);
      const ang = Math.atan2(x2 - x1, z2 - z1);
      const mx = (x1 + x2) * 0.5, mz = (z1 + z2) * 0.5;
      // Crisp pale granite promenade coping curb below the open railing (09.jpg)
      addBox(gLagoon, mConcreteCurb, mx, Y_PLAZA + 0.08, mz, 0.34, 0.18, len, ang);
      // Open-work see-through wavy turquoise coral railing panel
      const panelGeo = new T.PlaneGeometry(len, 1.04);
      const uAttr = panelGeo.attributes.uv;
      for (let k = 0; k < uAttr.count; k++) uAttr.setX(k, uAttr.getX(k) * (len / 2.2));
      const panel = new T.Mesh(panelGeo, mCoralRail);
      panel.position.set(mx, Y_PLAZA + 0.68, mz);
      panel.rotation.y = ang + PI / 2;
      gLagoon.add(panel);
      // Corner & mid turquoise posts with spherical finials (09.jpg, 23.jpg)
      const nPosts = Math.max(1, Math.floor(len / 4.5));
      for (let p = 0; p < nPosts; p++) {
        const f = p / nPosts;
        const px = x1 + (x2 - x1) * f, pz = z1 + (z2 - z1) * f;
        addCyl(gLagoon, mats.mTealTrim, px, Y_PLAZA + 0.68, pz, 0.055, 1.12, 0, 0, false);
        pushInst(gLagoon, finialGeo, mats.mTealTrim, px, Y_PLAZA + 1.28, pz, 1, 1, 1);
      }
    }
  }

  // =========================================================================
  // 8. CABLE CAR WATERFRONT STATION (TALL WIDE DEEP BLUE MACHINERY HALL + ENTERING/EXITING RED & GREEN CABINS,
  //    PACKED GREEN CORRUGATED DAI PAI DONG STALLS, STRIPED CANOPIES & TENTS, "酒打跌俊財張牌日", CLOCK TOWER + OLD HK SHOPHOUSES! 24.jpg)
  // =========================================================================
  const ccClose = new T.Group();
  ccClose.position.set(CC_X, Y_WF, CC_Z);
  ccClose.rotation.y = -CC_AZ;
  gCableStation.add(ccClose);

  // Raised upper 4-bay powder-blue diagonal steel V-truss portal spanning y = 15.2..17.65 (leaves wide 6.6m clear vertical opening! 24.jpg)
  for (const bx of [-10.8, -3.6, 3.6, 10.8]) {
    addBox(ccClose, mats.mSteelTrussBlue, bx - 1.55, 16.42, -11.4, 0.20, 3.4, 0.20, 0, 0, 0.78);
    addBox(ccClose, mats.mSteelTrussBlue, bx + 1.55, 16.42, -11.4, 0.20, 3.4, 0.20, 0, 0, -0.78);
  }
  // Deeply recessed machinery hall interior (y = 8.6..17.8, z = -10.5..+11.4): prominent royal-blue steel haulage gantries,
  // guide-rail overhead cages, giant blue drive bullwheels, catwalks & warm interior work-light fixtures! (24.jpg!)
  const mHallLight = new T.MeshStandardMaterial({ color: "#f6f2df", emissive: "#ffe6b4", emissiveIntensity: 0.65, roughness: 0.4 });
  const mMachBlue = new T.MeshStandardMaterial({ color: "#1d5fa8", roughness: 0.36, metalness: 0.48 });
  const mMachCyan = new T.MeshStandardMaterial({ color: "#3d82be", roughness: 0.38, metalness: 0.44 });
  const mMachSafety = new T.MeshStandardMaterial({ color: "#d89c22", roughness: 0.46, metalness: 0.22 });
  for (const lz of [-7.5, -1.5, 4.5, 9.5]) {
    addBox(ccClose, mHallLight, 0, 17.55, lz, 25.0, 0.14, 0.56);
    addBox(ccClose, mMachBlue, 0, 16.45, lz, 28.4, 0.48, 0.44);
    addBox(ccClose, mMachCyan, 0, 14.35, lz, 28.0, 0.30, 0.30);
    for (const gx of [-10.8, -3.6, 3.6, 10.8]) {
      addBox(ccClose, mMachBlue, gx, 13.0, lz, 0.42, 8.2, 0.42);
      addBox(ccClose, mMachCyan, gx + 1.4, 15.2, lz, 0.20, 3.2, 0.20, 0, 0, 0.62);
      addBox(ccClose, mMachCyan, gx - 1.4, 15.2, lz, 0.20, 3.2, 0.20, 0, 0, -0.62);
    }
  }
  // Giant twin cobalt-blue horizontal overhead haulage drive bullwheels, cable-guide tracks & safety catwalks visible right inside the mouth!
  for (const bx of [-10.4, -3.5, 3.5, 10.4]) {
    addCyl(ccClose, mMachBlue, bx, 15.2, -3.2, 1.95, 0.62, 0, 0, false);
    addCyl(ccClose, mMachCyan, bx, 15.2, -3.2, 1.35, 0.85, 0, 0, false);
    addCyl(ccClose, mMachBlue, bx, 15.2,  4.8, 2.25, 0.70, 0, 0, false);
    // Overhead cabin guide-rail box girder running continuously out to the portal opening (z = -11.4..+9.5)
    addBox(ccClose, mMachBlue, bx, 15.7, -1.0, 0.52, 0.56, 21.0);
    // Steel catwalk + yellow safety rail along the machinery deck (24.jpg!)
    addBox(ccClose, mats.mSteelDark, bx, 11.4, 1.5, 1.85, 0.16, 14.5);
    addBox(ccClose, mMachSafety, bx, 12.25, -5.6, 1.85, 0.10, 0.10);
  }
  // Launch platform yellow safety balustrade across the entire 28.8 m opening
  addBox(ccClose, mMachSafety, 0, 9.65, -11.6, 28.6, 0.14, 0.14);
  for (let rx = -13.6; rx <= 13.7; rx += 2.2) {
    addBox(ccClose, mMachSafety, rx, 9.15, -11.6, 0.09, 0.96, 0.09);
  }

  // Pastel blush-pink Art Deco corner wings with horizontal groove reveals & fine multi-pane green windows (24.jpg!)
  const mPinkReveal = new T.MeshStandardMaterial({ color: "#bfa09a", roughness: 0.84 });
  for (const stx of [-18.1, 18.1]) {
    for (const gy of [8.8, 12.4, 16.0]) {
      addBox(ccClose, mPinkReveal, stx, gy, -12.45, 7.0, 0.18, 0.14);
    }
    for (const wy of [6.0, 10.6, 14.8]) {
      addBox(ccClose, shopShowcaseMats[1], stx, wy, -12.38, 5.2, 1.75, 0.12);
      addBox(ccClose, mClearShopGlass, stx, wy, -12.48, 5.4, 1.84, 0.08);
      addBox(ccClose, mats.mVintageGreen, stx, wy + 0.94, -12.54, 5.8, 0.18, 0.26);
      addBox(ccClose, mats.mVintageGreen, stx, wy - 0.94, -12.54, 5.8, 0.18, 0.26);
      for (const mx of [-1.8, 0.0, 1.8]) {
        addBox(ccClose, mats.mVintageGreen, stx + mx, wy, -12.54, 0.12, 1.86, 0.14);
      }
    }
  }
  // Lower olive-green arcade clerestory multi-pane windows, projecting green corrugated awning, recessed dark-green lower arcade & VERBATIM RIGHT-TO-LEFT "酒打跌俊財張牌日" plaque (24.jpg!)
  addBox(ccClose, mats.mVintageGreen, 0, 8.15, -11.65, 29.2, 0.36, 1.75);
  const clerestoryTex = hk.canvas(512, 128, (c, w, h) => {
    c.fillStyle = "#3a4e46"; c.fillRect(0, 0, w, h);
    c.fillStyle = "#88a49c";
    for (let x = 8; x < w; x += 28) for (let y = 10; y < h; y += 36) c.fillRect(x, y, 22, 28);
    c.strokeStyle = "#1a563c"; c.lineWidth = 4; c.strokeRect(2, 2, w - 4, h - 4);
  });
  addBox(ccClose, new T.MeshStandardMaterial({ map: clerestoryTex, roughness: 0.42 }), 0, 6.95, -11.24, 27.6, 1.68, 0.16);
  // Recessed dark-green vintage lower arcade fascia & shop shutters directly under the clerestory (24.jpg!)
  addBox(ccClose, mats.mVintageGreen, 0, 5.88, -11.24, 28.4, 0.24, 0.34);
  addBox(ccClose, mats.mKioskDark, 0, 4.45, -11.16, 26.8, 2.3, 0.14);
  signPlane(ccClose, 5.2, 0.78, 0.4, 5.35, -11.30, PI, (c, w, h) => {
    c.fillStyle = "#ebe5d8"; c.fillRect(0, 0, w, h);
    c.strokeStyle = "#4c221c"; c.lineWidth = 8; c.strokeRect(5, 5, w - 10, h - 10);
    c.fillStyle = "#241814"; c.textAlign = "center"; c.textBaseline = "middle";
    c.font = "900 42px 'Noto Serif CJK TC', serif";
    c.fillText("酒打跌俊財張牌日", w * 0.5, h * 0.54);
  }, { cw: 384, ch: 72 });

  // PACKED GREEN CORRUGATED DAI PAI DONG STALLS, STRIPED CANOPIES, MARKET TENTS, UMBRELLAS & FOREGROUND RAILING!
  // Eliminates the empty concrete apron in 24.jpg: 2 tight rows of 8 green tin stalls + 3 peaked market canopies + red umbrellas & Old HK side gateway!
  const corrugGreenTex = hk.canvas(256, 256, (c, w, h) => {
    c.fillStyle = "#1b6244"; c.fillRect(0, 0, w, h);
    for (let x = 0; x < w; x += 10) {
      c.fillStyle = x % 20 === 0 ? "rgba(255,255,255,0.13)" : "rgba(0,0,0,0.24)";
      c.fillRect(x, 0, 5, h);
    }
    // Weathered vintage colorful street poster collage strip along lower green iron wall (24.jpg!)
    const posterCols = ["#d8c68a", "#c84638", "#e8e4d4", "#2e6ca8", "#e4a234", "#d86452"];
    for (let i = 0; i < 6; i++) {
      c.fillStyle = posterCols[i];
      c.fillRect(14 + i * 38, h * 0.62, 28, 42);
      c.fillStyle = "rgba(30,24,18,0.45)";
      c.fillRect(18 + i * 38, h * 0.66, 20, 6);
      c.fillRect(18 + i * 38, h * 0.72, 16, 4);
    }
    c.fillStyle = "rgba(26,20,14,0.22)"; c.fillRect(0, h * 0.88, w, h * 0.12);
  });
  corrugGreenTex.wrapS = corrugGreenTex.wrapT = T.RepeatWrapping;
  const mCorrugGreen = new T.MeshStandardMaterial({ map: corrugGreenTex, roughness: 0.62, metalness: 0.24 });

  const corrugRoofTex = hk.canvas(256, 256, (c, w, h) => {
    c.fillStyle = "#226c4c"; c.fillRect(0, 0, w, h);
    for (let x = 0; x < w; x += 10) {
      c.fillStyle = x % 20 === 0 ? "rgba(220,245,232,0.18)" : "rgba(12,36,24,0.28)";
      c.fillRect(x, 0, 5, h);
    }
    for (let y = 0; y < h; y += 64) {
      c.fillStyle = "rgba(18,30,22,0.24)"; c.fillRect(0, y, w, 3);
    }
  });
  corrugRoofTex.wrapS = corrugRoofTex.wrapT = T.RepeatWrapping;
  const mCorrugRoof = new T.MeshStandardMaterial({ map: corrugRoofTex, roughness: 0.56, metalness: 0.28 });

  const awningTex = hk.canvas(256, 128, (c, w, h) => {
    c.fillStyle = "#eef0ea"; c.fillRect(0, 0, w, h);
    c.fillStyle = "#1f6c4e";
    for (let x = 0; x < w; x += 20) c.fillRect(x, 0, 10, h);
  });
  awningTex.wrapS = awningTex.wrapT = T.RepeatWrapping;
  const mStripedAwning = new T.MeshStandardMaterial({ map: awningTex, roughness: 0.56, metalness: 0.16, side: T.DoubleSide });

  const redTentTex = hk.canvas(256, 128, (c, w, h) => {
    c.fillStyle = "#b82428"; c.fillRect(0, 0, w, h);
    c.fillStyle = "#f2ece0";
    for (let x = 0; x < w; x += 32) c.fillRect(x, 0, 8, h);
  });
  redTentTex.wrapS = redTentTex.wrapT = T.RepeatWrapping;
  const mRedTent = new T.MeshStandardMaterial({ map: redTentTex, roughness: 0.62, side: T.DoubleSide });

  const stallOpenTex = hk.canvas(256, 128, (c, w, h) => {
    const g = c.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, "#382c22"); g.addColorStop(0.55, "#886c48"); g.addColorStop(1, "#c8beb0");
    c.fillStyle = g; c.fillRect(0, 0, w, h);
    c.fillStyle = "#ffe6a8"; c.fillRect(18, 12, w - 36, 12);
    c.fillStyle = "#e8d6b4"; c.fillRect(0, h * 0.68, w, h * 0.32);
    for (let x = 22; x < w - 24; x += 34) {
      c.fillStyle = x % 68 === 0 ? "#d45a38" : "#f2e4c8";
      c.fillRect(x, h * 0.48, 22, 24);
    }
  });
  const mStallOpen = new T.MeshStandardMaterial({ map: stallOpenTex, emissive: "#ffdca0", emissiveMap: stallOpenTex, emissiveIntensity: 0.36, roughness: 0.68 });

  const acGrilleTex = hk.canvas(128, 96, (c, w, h) => {
    c.fillStyle = "#d8d6ce"; c.fillRect(0, 0, w, h);
    c.strokeStyle = "#8a8880"; c.lineWidth = 4; c.strokeRect(3, 3, w - 6, h - 6);
    c.fillStyle = "#3c4246"; c.beginPath(); c.arc(w * 0.42, h * 0.50, 32, 0, PI * 2); c.fill();
    c.strokeStyle = "#b8b8b0"; c.lineWidth = 2;
    for (let r = 8; r <= 30; r += 7) { c.beginPath(); c.arc(w * 0.42, h * 0.50, r, 0, PI * 2); c.stroke(); }
    c.fillStyle = "#98968e"; for (let y = 14; y < 82; y += 7) c.fillRect(w * 0.74, y, 22, 3);
  });
  const mAcUnit = new T.MeshStandardMaterial({ map: acGrilleTex, roughness: 0.64, metalness: 0.25 });

  // Back Row (against lower station wall, z = -14.8): 4 wide packed corrugated green stalls + pitched roofs + exhaust ducts + "王茶金"
  for (const [kx, kz, plaque] of [
    [11.4, -14.8, "王茶金"], [3.8, -14.8, null], [-3.8, -14.8, null], [-11.4, -14.8, null],
  ]) {
    addBox(ccClose, mCorrugGreen, kx, 1.92, kz, 6.5, 3.84, 4.4);
    addBox(ccClose, mStallOpen, kx, 1.55, kz - 2.22, 5.1, 2.05, 0.12);
    // Sloped corrugated green tin roof + projecting striped canvas awning (24.jpg!)
    addBox(ccClose, mCorrugRoof, kx, 4.02, kz - 0.1, 6.9, 0.16, 4.9, 0, 0.14, 0);
    addBox(ccClose, mStripedAwning, kx, 3.74, kz - 2.75, 6.7, 0.10, 2.2, 0, 0.28, 0);
    // Cylindrical exhaust hood duct on stall roof
    addCyl(ccClose, mats.mSteelWhite, kx + 1.8, 4.55, kz + 0.6, 0.34, 0.95, 0, 0, false);
    if (plaque) {
      signPlane(ccClose, 3.8, 0.90, kx, 3.22, kz - 2.28, PI, (c, w, h) => {
        c.fillStyle = "#f2efe4"; c.fillRect(0, 0, w, h);
        c.strokeStyle = "#1d6d4e"; c.lineWidth = 8; c.strokeRect(6, 6, w - 12, h - 12);
        c.fillStyle = "#184634"; c.textAlign = "center"; c.textBaseline = "middle";
        c.font = "900 48px 'Noto Serif CJK TC', serif";
        c.fillText(plaque, w * 0.5, h * 0.54);
      }, { cw: 256, ch: 80 });
    } else {
      addBox(ccClose, mats.mClockWhite, kx, 3.18, kz - 2.25, 4.6, 0.64, 0.08);
      addBox(ccClose, mats.mVintageGreen, kx, 3.52, kz - 2.27, 4.7, 0.10, 0.10);
    }
  }
  // Front Row (packing mid-forecourt wall-to-wall, z = -21.2): 4 dense corrugated green stalls + pitched roofs + striped canopies + rooftop AC fans!
  for (const [kx, kz] of [[10.2, -21.2], [3.2, -21.2], [-3.6, -21.2], [-10.8, -21.2]]) {
    addBox(ccClose, mCorrugGreen, kx, 1.88, kz, 6.0, 3.76, 4.4);
    addBox(ccClose, mStallOpen, kx, 1.52, kz - 2.22, 4.6, 1.95, 0.12);
    addBox(ccClose, mCorrugRoof, kx, 3.98, kz - 0.1, 6.4, 0.16, 4.9, 0, 0.14, 0);
    addBox(ccClose, mStripedAwning, kx, 3.68, kz - 2.75, 6.2, 0.10, 2.2, 0, 0.28, 0);
    addBox(ccClose, mAcUnit, kx - 1.4, 4.42, kz - 0.5, 1.15, 0.85, 0.64);
    addBox(ccClose, mAcUnit, kx + 1.3, 4.42, kz - 0.5, 1.15, 0.85, 0.64);
  }
  // Foreground Peaked Market Canopies / Tents & Cafe Umbrellas packing the lower terrace (z = -26.2..-28.4, 24.jpg!)
  const tentRoofGeo = new T.ConeGeometry(2.85, 1.35, 4);
  tentRoofGeo.rotateY(PI / 4);
  for (const [tx, tz, matTent] of [
    [7.4, -26.4, mStripedAwning],
    [0.2, -26.8, mCorrugRoof],
    [-7.2, -26.4, mRedTent],
    [-14.2, -24.2, mStripedAwning],
  ]) {
    const tCone = new T.Mesh(tentRoofGeo, matTent);
    tCone.position.set(tx, 3.45, tz);
    ccClose.add(tCone);
    for (const dx of [-1.75, 1.75]) for (const dz of [-1.75, 1.75]) {
      addCyl(ccClose, mats.mSteelWhite, tx + dx, 1.45, tz + dz, 0.055, 2.9, 0, 0, false);
    }
    // Market counter / wooden stall table tucked under each tent
    addBox(ccClose, mats.mSandstoneWarm, tx, 0.56, tz, 2.4, 0.92, 1.15);
  }
  // Red cafe umbrellas + outdoor dining tables flanking the forecourt & classic red HK K6 telephone kiosk (24.jpg!)
  const mRedCanopy = new T.MeshStandardMaterial({ color: "#c42228", roughness: 0.58, side: T.DoubleSide });
  for (const [ux, uz] of [[-14.6, -15.4], [-13.4, -28.0], [13.2, -26.5], [3.8, -28.0]]) {
    addCyl(ccClose, mats.mSteelDark, ux, 1.45, uz, 0.045, 2.9, 0, 0, false);
    const umb = new T.Mesh(new T.ConeGeometry(1.85, 0.55, 8), mRedCanopy);
    umb.position.set(ux, 2.92, uz);
    ccClose.add(umb);
    addCyl(ccClose, mats.mClockWhite, ux, 0.72, uz, 0.58, 0.08, 0, 0, false);
  }
  addBox(ccClose, new T.MeshStandardMaterial({ color: "#b61c1c", roughness: 0.42 }), -15.0, 1.25, -17.8, 0.95, 2.45, 0.95);
  addBox(ccClose, mClearShopGlass, -15.0, 1.35, -18.28, 0.68, 1.65, 0.06);
  // Foreground turquoise wrought-iron terrace railing bounding the dai pai dong market (24.jpg!)
  addBox(ccClose, mats.mTealTrim, 0, 0.96, -29.6, 33.0, 0.10, 0.12);
  addBox(ccClose, mats.mTealTrim, 0, 0.46, -29.6, 33.0, 0.08, 0.09);
  for (let rx = -16.0; rx <= 16.1; rx += 2.0) {
    addCyl(ccClose, mats.mTealTrim, rx, 0.50, -29.6, 0.045, 1.0, 0, 0, false);
  }
  // Ornate crimson-and-gold Old Hong Kong side archway edge flanking viewer-right (-X, 24.jpg!)
  addBox(ccClose, mRedCanopy, -20.2, 3.2, -21.5, 0.75, 6.4, 0.75);
  addBox(ccClose, mRedCanopy, -20.2, 3.2, -27.5, 0.75, 6.4, 0.75);
  addBox(ccClose, mRedCanopy, -20.2, 6.1, -24.5, 1.15, 0.95, 7.6);
  addBox(ccClose, mats.mGoldTrim, -20.2, 6.72, -24.5, 1.45, 0.34, 8.2);

  // Rear (+Z) & side (+/-X) architectural articulation on Cable Car Station with plinth dado & multi-pane green windows (90° eye-street/near!)
  const mCcSideWin = new T.MeshStandardMaterial({ map: clerestoryTex, roughness: 0.40 });
  addBox(ccClose, mats.mPodiumWall, -21.64, 0.62, 1.5, 0.22, 1.24, 25.0);
  addBox(ccClose, mats.mPodiumWall,  21.64, 0.62, 1.5, 0.22, 1.24, 25.0);
  for (const gy of [1.3, 4.2, 8.8, 13.0]) {
    addBox(ccClose, mPinkReveal, 0, gy, 14.16, 42.8, 0.22, 0.16);
    addBox(ccClose, mPinkReveal, -21.64, gy, 1.5, 0.16, 0.22, 24.8);
    addBox(ccClose, mPinkReveal,  21.64, gy, 1.5, 0.16, 0.22, 24.8);
  }
  for (let rx = -16; rx <= 16; rx += 8) {
    addBox(ccClose, mCcSideWin, rx, 6.2, 14.18, 4.4, 2.2, 0.18);
    addBox(ccClose, mCcSideWin, rx, 11.2, 14.18, 4.4, 2.2, 0.18);
  }
  for (const sz of [-6.0, 2.0, 9.0]) {
    addBox(ccClose, mCcSideWin, -21.66, 2.7, sz, 0.18, 1.9, 4.2);
    addBox(ccClose, mCcSideWin, -21.66, 6.2, sz, 0.18, 2.2, 4.2);
    addBox(ccClose, mCcSideWin, -21.66, 11.2, sz, 0.18, 2.2, 4.2);
    addBox(ccClose, mCcSideWin,  21.66, 2.7, sz, 0.18, 1.9, 4.2);
    addBox(ccClose, mCcSideWin,  21.66, 11.2, sz, 0.18, 2.2, 4.2);
  }

  // OLD HONG KONG CLOCK TOWER (FRONT-FACING LOUVERED CLOCK + 5×7 GREEN-MULLION WINDOW!)
  // & FLANKING 2-STOREY OLD HONG KONG TONG LAU SHOPHOUSES ("國安印刷", "影留奇歷洲澳 OzPhotos" — 26.jpg, 27.jpg! F12, F18, F19)
  // Exact 1:1 orientation verified against 26.jpg & 27.jpg:
  //   - Local -X (Viewer LEFT from street +Z): Colonnade ("CABLE CAR STN / 站車纜") + Zebra Crosswalk + Red Umbrellas + Giant Traveller's Palms
  //   - Local  0 (Center): White Clock Tower with front-facing dark-green vertical louver clock + 5×7 green-mullion window
  //   - Local +X (Viewer RIGHT from street +Z): 2-Storey Old HK Tong Lau Shophouses ("國安印刷" & "影留奇歷洲澳 OzPhotos")!
  {
    const tx = sx(-81.5), tz = -1.0;
    const oldHkGrp = new T.Group();
    oldHkGrp.position.set(tx, Y_WF, tz);
    oldHkGrp.rotation.y = -CC_AZ;
    gCableStation.add(oldHkGrp);

    // 1. Dark-green vertical-slat belfry louver box + centered circular clock face on the STREET-FACING FRONT (+Z) & REAR (-Z)! (27.jpg! F12)
    const drawClockLouver = (c, w, h) => {
      c.fillStyle = "#163b2a"; c.fillRect(0, 0, w, h);
      c.fillStyle = "#245a40";
      for (let x = 10; x < w; x += 14) c.fillRect(x, 6, 7, h - 12);
      c.strokeStyle = "#eeede6"; c.lineWidth = 10; c.strokeRect(5, 5, w - 10, h - 10);
      c.beginPath(); c.arc(w * 0.5, h * 0.5, w * 0.28, 0, PI * 2);
      c.fillStyle = "#f5f4ee"; c.fill();
      c.lineWidth = 14; c.strokeStyle = "#1b242c"; c.stroke();
      c.strokeStyle = "#1b242c"; c.lineWidth = 4;
      for (let k = 0; k < 12; k++) {
        const a = k * PI / 6;
        c.beginPath();
        c.moveTo(w * 0.5 + Math.cos(a) * w * 0.21, h * 0.5 + Math.sin(a) * w * 0.21);
        c.lineTo(w * 0.5 + Math.cos(a) * w * 0.25, h * 0.5 + Math.sin(a) * w * 0.25);
        c.stroke();
      }
      c.lineWidth = 7; c.beginPath(); c.moveTo(w * 0.5, h * 0.5); c.lineTo(w * 0.5 - 22, h * 0.5 - 16); c.stroke();
      c.lineWidth = 5; c.beginPath(); c.moveTo(w * 0.5, h * 0.5); c.lineTo(w * 0.5 + 32, h * 0.5 - 24); c.stroke();
    };
    signPlane(oldHkGrp, 3.35, 2.65, 0, 13.0,  2.36, 0,  drawClockLouver, { cw: 256, ch: 220 });
    signPlane(oldHkGrp, 3.35, 2.65, 0, 13.0, -2.36, PI, drawClockLouver, { cw: 256, ch: 220 });

    // 2. Crisp 5×7 fine dark-green multi-pane mullion glass window directly beneath clock on FRONT (+Z) & REAR (-Z)! (26.jpg, 27.jpg! F12)
    const drawTowerWin = (c, w, h) => {
      const g = c.createLinearGradient(0, 0, 0, h);
      g.addColorStop(0, "#3a5a68"); g.addColorStop(1, "#223a46");
      c.fillStyle = g; c.fillRect(0, 0, w, h);
      c.strokeStyle = "#1b4a36"; c.lineWidth = 8;
      for (let ix = 0; ix <= 5; ix++) { c.beginPath(); c.moveTo(ix * w / 5, 0); c.lineTo(ix * w / 5, h); c.stroke(); }
      for (let iy = 0; iy <= 7; iy++) { c.beginPath(); c.moveTo(0, iy * h / 7); c.lineTo(w, iy * h / 7); c.stroke(); }
    };
    signPlane(oldHkGrp, 2.75, 5.25, 0, 8.0,  2.36, 0,  drawTowerWin, { cw: 220, ch: 360 });
    signPlane(oldHkGrp, 2.75, 5.25, 0, 8.0, -2.36, PI, drawTowerWin, { cw: 220, ch: 360 });

    // 3. Verbatim "CABLE CAR STN / 站車纜" fascia sign mounted directly on the colonnade +Z black beam (local x = -6.2! 26.jpg, 27.jpg!)
    signPlane(oldHkGrp, 3.9, 1.25, -6.2, 4.58, 4.66, 0, (c, w, h) => {
      c.fillStyle = "#1b2024"; c.fillRect(0, 0, w, h);
      c.fillStyle = "#f4f4f0";
      c.fillRect(12, 10, w - 24, h * 0.42);
      c.fillRect(104, h * 0.56, w - 208, h * 0.36);
      c.fillStyle = "#1b2024"; c.textAlign = "center"; c.textBaseline = "middle";
      c.font = "900 44px 'Arial', sans-serif"; c.fillText("CABLE CAR STN", w * 0.5, h * 0.32);
      c.font = "900 40px 'Noto Sans CJK TC', sans-serif"; c.fillText("站車纜", w * 0.5, h * 0.74);
    }, { cw: 512, ch: 160, doubleSide: true });

    // Zebra pedestrian crossing stripes & 2 bright red queue umbrellas in front of colonnade (26.jpg!)
    for (let zc = 0; zc < 5; zc++) {
      addBox(oldHkGrp, mats.mClockWhite, -6.0, 0.03, 5.6 + zc * 0.75, 3.8, 0.04, 0.36);
    }
    const mRedUmb = new T.MeshStandardMaterial({ color: "#cc222a", roughness: 0.62, side: T.DoubleSide });
    for (const [ux, uz] of [[-9.6, 5.2], [-8.2, 3.0]]) {
      addCyl(oldHkGrp, mats.mSteelDark, ux, 1.35, uz, 0.04, 2.7, 0, 0, false);
      const uTop = new T.Mesh(new T.ConeGeometry(1.75, 0.45, 8), mRedUmb);
      uTop.position.set(ux, 2.65, uz);
      oldHkGrp.add(uTop);
    }

    // 4. Flanking 2-Storey Old Hong Kong Tong Lau Heritage Shophouses immediately RIGHT (+X) of Clock Tower (27.jpg! F12, F18, F19)
    const mTongLau = new T.MeshStandardMaterial({ color: "#cbbca4", roughness: 0.84 });
    hk.weathered(mTongLau, 1.4, 2.4);
    const mTongRoof = new T.MeshStandardMaterial({ color: "#765442", roughness: 0.86 });
    hk.tiles(mTongRoof, 0.34, 0.38);
    addBox(oldHkGrp, mTongLau, 11.4, 4.8, -1.6, 18.2, 9.6, 10.4);
    addBox(oldHkGrp, mTongRoof, 11.4, 9.85, -1.6, 18.6, 0.55, 10.8);
    // Moulded heritage parapet cornice & vertical pilasters
    addBox(oldHkGrp, mats.mClockWhite, 11.4, 9.35, 3.72, 18.4, 0.52, 0.45);
    addBox(oldHkGrp, mats.mClockWhite, 11.4, 5.15, 3.72, 18.4, 0.36, 0.42);
    for (const px of [2.6, 7.0, 11.4, 15.8, 20.0]) {
      addBox(oldHkGrp, mats.mClockWhite, px, 4.8, 3.68, 0.58, 9.2, 0.38);
    }
    // 2nd-floor recessed glazed shophouse bays + diamond-lattice iron balcony railing (27.jpg!)
    const ironRailTex = hk.canvas(256, 128, (c, w, h) => {
      c.clearRect(0, 0, w, h);
      c.strokeStyle = "#1c2226"; c.lineWidth = 6;
      c.strokeRect(4, 6, w - 8, h - 12);
      for (let x = -h; x < w + h; x += 28) {
        c.beginPath(); c.moveTo(x, 6); c.lineTo(x + h, h - 6); c.stroke();
        c.beginPath(); c.moveTo(x + h, 6); c.lineTo(x, h - 6); c.stroke();
      }
    });
    const mIronRail = new T.MeshStandardMaterial({ map: ironRailTex, alphaTest: 0.4, side: T.DoubleSide, roughness: 0.52, metalness: 0.45 });
    for (const bx of [4.8, 9.2, 13.6, 18.0]) {
      // Positioned cleanly PROUD of the 10.4m Tong Lau front wall (z = 3.60) so recessed glazed shopfronts & upper balconies read clearly! (27.jpg!)
      addBox(oldHkGrp, shopShowcaseMats[3], bx, 7.2, 3.64, 3.6, 3.2, 0.10);
      addBox(oldHkGrp, mClearShopGlass, bx, 7.2, 3.72, 3.7, 3.3, 0.05);
      const rail = new T.Mesh(new T.PlaneGeometry(3.8, 1.35), mIronRail);
      rail.position.set(bx, 6.05, 3.92);
      oldHkGrp.add(rail);
      // Ground floor illuminated heritage shopfronts + dark-green canvas awnings (27.jpg!)
      addBox(oldHkGrp, shopShowcaseMats[2], bx, 2.0, 3.64, 3.6, 3.4, 0.10);
      addBox(oldHkGrp, mClearShopGlass, bx, 2.0, 3.72, 3.7, 3.5, 0.05);
      addBox(oldHkGrp, mats.mVintageGreen, bx, 3.88, 4.38, 3.9, 0.16, 1.85, 0, 0.34, 0);
    }
    // Verbatim vertical "國安印刷" sign right beside Clock Tower & horizontal "影留奇歷洲澳 OzPhotos" fascia (27.jpg! F12)
    signPlane(oldHkGrp, 1.08, 3.55, 2.55, 7.55, 4.25, 0, (c, w, h) => {
      c.fillStyle = "#dce0da"; c.fillRect(0, 0, w, h);
      c.strokeStyle = "#1a2824"; c.lineWidth = 10; c.strokeRect(6, 6, w - 12, h - 12);
      c.fillStyle = "#1a2824"; c.textAlign = "center"; c.textBaseline = "middle";
      c.font = "900 58px 'Noto Serif CJK TC', serif";
      ["國", "安", "印", "刷"].forEach((ch, idx) => c.fillText(ch, w * 0.5, 62 + idx * 78));
    }, { cw: 128, ch: 360, doubleSide: true });
    signPlane(oldHkGrp, 7.6, 1.05, 7.2, 4.78, 4.02, 0, (c, w, h) => {
      c.fillStyle = "#d8cdb8"; c.fillRect(0, 0, w, h);
      c.strokeStyle = "#3a2e22"; c.lineWidth = 8; c.strokeRect(4, 4, w - 8, h - 8);
      c.fillStyle = "#221c16"; c.textAlign = "center"; c.textBaseline = "middle";
      c.font = "900 44px 'Noto Serif CJK TC', serif";
      c.fillText("影留奇歷洲澳 OzPhotos", w * 0.5, h * 0.54);
    }, { cw: 512, ch: 84, doubleSide: true });
  }

  // Diagonal rear back-stay struts + concrete ground anchor pads on Cable Car Pylon Pair 1
  for (const [px, py, pz] of PYLON1_CENTERS) {
    const g = new T.Group();
    g.position.set(px, py, pz);
    g.rotation.y = -CC_AZ;
    for (const dx of [-1.0, 1.0]) {
      const strut = new T.Mesh(new T.CylinderGeometry(0.14, 0.16, 15.5, 6), mats.mPylonWhite);
      strut.position.set(dx, 6.2, -5.8);
      strut.rotation.x = 0.62;
      g.add(strut);
      addBox(g, mats.mPodiumWall, dx, 0.35, -10.3, 1.1, 0.7, 1.4);
    }
    gCableStation.add(g);
  }

  // BLENDER ASSET #4: 20 Sculpted Ovoid Cable Car Gondola Cabins with Clear Tinted Emerald Glass & Interior Seats (11.jpg, 30.jpg! F14, F16)
  if (typeof window.oceanParkGondolaCabin === "function") {
    const cabinGeo = window.oceanParkGondolaCabin(T);
    const roofCapGeo = new T.SphereGeometry(0.95, 16, 10, 0, PI * 2, 0, PI * 0.42);
    roofCapGeo.scale(1.0, 0.72, 1.0);
    const glassBarrelGeo = new T.SphereGeometry(0.92, 14, 10, 0, PI * 2, PI * 0.24, PI * 0.52);
    glassBarrelGeo.scale(1.0, 1.16, 1.0);
    const mGondolaGlass = new T.MeshStandardMaterial({
      color: "#44b4be", roughness: 0.08, metalness: 0.26, transparent: true, opacity: 0.34, side: T.DoubleSide,
    });

    for (const gp of gondolaPlacements) {
      pushInst(gCableStation, cabinGeo, mats.mSteelWhite, gp.pos.x, gp.pos.y, gp.pos.z, 1, 1, 1, 0, -CC_AZ, 0);
      pushInst(gCableStation, roofCapGeo, mats.mGondolaRoofs[gp.colorIdx], gp.pos.x, gp.pos.y - 1.72, gp.pos.z, 1, 1, 1, 0, -CC_AZ, 0);
      pushInst(gCableStation, glassBarrelGeo, mGondolaGlass, gp.pos.x, gp.pos.y - 2.52, gp.pos.z, 1, 1, 1, 0, -CC_AZ, 0);
    }
    // 4 sculpted Blender red & green cable-car cabins actively entering & exiting the tall Cable Car Terminus machinery hall along the 4 haulage tracks! (verified 24.jpg!)
    // Local +X = viewer LEFT (green cabin inside left bay), Local -X = viewer RIGHT (vivid crimson-red cabin prominently exiting mouth like #242!)
    for (const [lx, ly, lz, colorIdx] of [
      [ 10.2, 15.3, -6.5, 3], // emerald-green roof cabin inside left bay
      [  3.6, 15.3,  1.2, 3], // emerald-green roof cabin turning inside left-center machinery hall
      [ -3.6, 15.6, -15.6, 0], // bright crimson-red roof cabin prominently exiting right-center bay into sunlight!
      [-10.2, 15.3, -4.5, 0], // crimson-red roof cabin emerging from far-right bay
    ]) {
      pushInst(ccClose, cabinGeo, mats.mSteelWhite, lx, ly, lz, 1, 1, 1, 0, 0, 0);
      pushInst(ccClose, roofCapGeo, mats.mGondolaRoofs[colorIdx], lx, ly - 1.72, lz, 1, 1, 1, 0, 0, 0);
      pushInst(ccClose, glassBarrelGeo, mGondolaGlass, lx, ly - 2.52, lz, 1, 1, 1, 0, 0, 0);
    }
  }

  // =========================================================================
  // 10. EVENING & NIGHT ILLUMINATION LAYER (gNight)
  // =========================================================================
  const mGlowBlue = new T.MeshBasicMaterial({ color: "#4ac4ff" });
  const mGlowGold = new T.MeshBasicMaterial({ color: "#ffd266" });
  const mGlowAqua = new T.MeshBasicMaterial({ color: "#4af0e0" });

  const nightRing = new T.Mesh(new T.TorusGeometry(9.5, 0.36, 6, 36), mGlowAqua);
  nightRing.rotation.x = PI / 2;
  nightRing.position.set(LAGOON_X, Y_WATER + 0.50, LAGOON_Z);
  gNight.add(nightRing);

  const nightInnerRing = new T.Mesh(new T.TorusGeometry(5.1, 0.28, 6, 28), mGlowBlue);
  nightInnerRing.rotation.x = PI / 2;
  nightInnerRing.position.set(LAGOON_X, Y_WATER + 0.58, LAGOON_Z);
  gNight.add(nightInnerRing);

  for (const [px, pz] of poleSpots) {
    const bulb = new T.Mesh(new T.SphereGeometry(0.50, 6, 4), mGlowBlue);
    bulb.position.set(px, Y_PLAZA + 5.75, pz);
    gNight.add(bulb);
  }
  for (let i = -4; i <= 4; i++) {
    const u = (i * 4.2) / 25.15;
    const zArch = Y_PLAZA + 6.6 + 4.1 * (1 - u * u);
    const lgt = new T.Mesh(new T.SphereGeometry(0.28, 6, 4), mGlowGold);
    lgt.position.set(CANOPY_X + i * 4.2, zArch - 0.6, CANOPY_Z + 4.2);
    gNight.add(lgt);
  }
  for (const gp of gondolaPlacements) {
    const cabGlow = new T.Mesh(new T.SphereGeometry(0.42, 6, 4), mGlowGold);
    cabGlow.position.set(gp.pos.x, gp.pos.y - 2.45, gp.pos.z);
    gNight.add(cabGlow);
  }

  const ptAqua = new T.PointLight(0x46aaff, 420, 72, 1.8);
  ptAqua.position.set(DOME_X - 8.0, Y_PLAZA + 14.5, DOME_Z + 14.0);
  gNight.add(ptAqua);

  const ptGold = new T.PointLight(0xffbc54, 380, 62, 1.8);
  ptGold.position.set(DOME_X - 24.0, Y_PLAZA + 12.0, DOME_Z + 9.0);
  gNight.add(ptGold);

  const ptLagoon = new T.PointLight(0x36e6dc, 320, 64, 1.8);
  ptLagoon.position.set(LAGOON_X, Y_WATER + 7.5, LAGOON_Z);
  gNight.add(ptLagoon);

  // Subtle shared HK_PROPS.weather tropical rain-run, patina & covered-way shade on close-tier stucco, concrete, roofs & paving
  if (typeof P.weather === "function") {
    const aged = P.weather({ hk });
    for (const m of [mats.mSandstone, mats.mArcadeWall, mats.mArcadeLavender, mats.mClockWhite, mats.mApplauseWall]) {
      aged(m, "plaster", { runs: 0.14, foot: 0.22, broad: 0.08, patch: 0.03, grain: 0.05, top: 0.28 });
    }
    aged(mats.mStationPink, "plaster", { runs: 0.24, foot: 0.28, broad: 0.15, patch: 0.06, grain: 0.08, top: 0.32 });
    aged(mats.mTaupeHall, "plaster", { runs: 0.22, foot: 0.26, broad: 0.11, patch: 0.04, grain: 0.07, top: 0.28 });
    aged(mats.mPodiumWall, "concrete", { runs: 0.20, foot: 0.28, broad: 0.08, grain: 0.06 });
    for (const m of [mats.mTaupeRoof, mats.mStationRoof, mats.mApplauseRoof, mats.mTerracottaDome]) {
      aged(m, "tile", { broad: 0.09, top: 0.34 });
    }
    for (const m of [meshes.upperDeckMesh.material, meshes.lowerDeckMesh.material]) {
      aged(m, "stone", { hold: 0, runs: 0, foot: 0, broad: 0.16, patch: 0.06, grain: 0.10, top: 0.0 });
    }
    ctx.finishWeather = () => aged.finish(ctx.root);
  }
};
