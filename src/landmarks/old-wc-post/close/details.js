// Close exterior ("mapExterior") and single-model viewer share identical Blender 5.2.6 LTS
// sculpted colonial/Edwardian heritage meshes, metre-scale GLSL lime-stucco / ashlar granite /
// Chinese green-brick / clay tile shaders, permanent AMO/EPD/street signage, rear courtyard
// verandah & millstone fountain, and interior 105 red historic post office boxes (23001–23105).
window.oldWcPostDetails = (kit, ctx) => {
  const { T, hk, pi, mat, metal, emit, box, tube, beam, slab, edge, body, base, roof, ground } = kit;
  const {
    stucco, stuccoTrim, stuccoShade, darkDado, copingDark, graniteWall, graniteCoping,
    sageGreen, sageRail, clayTile, clayRidge, greenBrick, concreteRetain, quarryTile,
    brickSidewalk, roadConcrete, gapRoadPave, kerbStone, darkIron, galvSteel,
    innerTimber, innerWall, darkRafter, warmGlow, winGlass, canopyGlass,
    Y, EX0, EX1_N, EX1_S, EZ_N, EZ_MID, EZ_S, WX0, WX1, WZ_N, WZ_S, N_CX, S_CX, W_CZ, gapY
  } = ctx;

  // Instantiate all 7 reproducible Blender 5.2.6 LTS mesh factories (ZERO distant leakage!)
  const gableGeo = window.owcpDutchGable(T);
  const copingGeo = window.owcpGableCoping(T);
  const voussoirGeo = window.owcpVoussoirArch(T);
  const sillGeo = window.owcpCorbelSill(T);
  const chimneyGeo = window.owcpColonialChimney(T);
  const hydrantGeo = window.owcpFireHydrant(T);
  const millstoneGeo = window.owcpMillstoneBasin(T);

  // Additional close-detail materials
  const hydrantRed = mat(0xb21e1b, .38, .18);
  const woodCarved = mat(0x4c2e1c, .66, .04);
  const mahogany = mat(0x5a2e18, .48, .08);
  const poBoxRed = mat(0x9b1e1c, .44, .24);
  const redBrickPier = mat(0x9c4d3a, .88, .02);
  const brassMat = metal(0xc8a95e, .44);
  const stainless = metal(0xd2d7da, .48);
  const stoneMillMat = mat(0x73766e, .90, .02);
  const waterMat = mat(0x3a645a, .16, .10);
  const trellisGrey = mat(0x9ea5a4, .56, .28);
  const whiteColumn = mat(0xeeebe4, .82, .02);
  const benchWood = mat(0x946238, .66, .04);
  const shrubDark = mat(0x284e26, .94, .01);
  const shrubBright = mat(0x487a34, .92, .01);
  const flowerRed = mat(0xc83232, .76, .02);
  const roadYellow = mat(0xd8a820, .86, .02);
  const roadWhite = mat(0xe6e4dc, .88, .01);
  const signPostDark = mat(0x2c3035, .52, .35);
  const bushGeo = new T.IcosahedronGeometry(1, 1);

  // ============================================================================
  // 1. METRE-SCALE PROCEDURAL GLSL FINISHES (identical in mapExterior & viewer)
  // ============================================================================
  const noise = `float hkNoise(vec2 p);
  float owGrain(vec2 p){
    vec2 i=floor(p),a=fract(p);a=a*a*(3.-2.*a);
    return mix(mix(hkNoise(i),hkNoise(i+vec2(1,0)),a.x),
               mix(hkNoise(i+vec2(0,1)),hkNoise(i+vec2(1,1)),a.x),a.y)-.5;
  }`;

  // Lime-washed heritage stucco with subtle plaster trowel texture & damp patina near dado
  for (const m of [stucco, stuccoTrim, stuccoShade]) {
    hk.shader(m, "owcp-stucco", `
      vec2 q=vec2(hkPos.x+hkPos.z,hkPos.y);
      float grit=owGrain(q*48.)*.085+owGrain(q*13.)*.055;
      float wash=owGrain(q*vec2(3.5,.7))*.04;
      outgoingLight*=1.+grit+wash;
    `, {}, noise);
  }
  // Coursed ashlar Hong Kong granite retaining blocks with dark mortar seams & mineral mottling
  hk.shader(graniteWall, "owcp-granite", `
    vec2 q=vec2(hkPos.x+hkPos.z,hkPos.y);
    float row=floor(q.y*3.15);
    float col=floor((q.x+mod(row,2.)*.42)*1.55);
    vec2 f=vec2(fract((q.x+mod(row,2.)*.42)*1.55),fract(q.y*3.15));
    float seam=step(.032,f.x)*step(.055,f.y);
    float blk=owGrain(vec2(col*3.7,row*5.3))*.18;
    float speck=owGrain(q*58.)*.16+owGrain(q*18.)*.09;
    float damp=exp(-max(q.y,0.)*1.2)*.14;
    outgoingLight*=(.78+.22*seam+blk+speck-damp);
  `, {}, noise);
  // Traditional Cantonese dark grey green-brick (青磚) garden retaining wall with mossy mortar
  hk.shader(greenBrick, "owcp-greenbrick", `
    vec2 q=vec2(hkPos.x+hkPos.z,hkPos.y);
    float row=floor(q.y*11.5);
    float bx=(q.x+mod(row,2.)*.12)*4.0;
    vec2 f=vec2(fract(bx),fract(q.y*11.5));
    float mortar=step(.06,f.x)*step(.11,f.y);
    float vary=owGrain(vec2(floor(bx)*2.3,row*4.1))*.22+owGrain(q*40.)*.10;
    float moss=smoothstep(.12,.38,owGrain(q*2.6))*.14;
    vec3 colTint=mix(vec3(1.),vec3(.78,.94,.70),moss);
    outgoingLight*=colTint*(.76+.24*mortar+vary);
  `, {}, noise);
  // Chinese pan-and-roll dark grey clay roof tiles with fluted rib shading & weathering
  hk.shader(clayTile, "owcp-tiles", `
    vec2 q=hkPos.xz;
    float rib=sin(q.x*29.)*.07+sin(q.y*29.)*.07;
    float mott=owGrain(q*4.5)*.16+owGrain(q*18.)*.08;
    outgoingLight*=.96+rib+mott;
  `, {}, noise);
  // Terracotta square courtyard quarry tiles
  hk.shader(quarryTile, "owcp-quarry", `
    vec2 q=hkPos.xz*3.3;
    vec2 f=fract(q);
    float j=step(.045,f.x)*step(.045,f.y);
    float tone=owGrain(floor(q)*3.1)*.12+owGrain(q*9.)*.06;
    outgoingLight*=(.82+.18*j)+tone;
  `, {}, noise);
  // Red-brick Hong Kong pedestrian sidewalk paving
  hk.shader(brickSidewalk, "owcp-sidewalk", `
    vec2 q=hkPos.xz*4.6;
    vec2 f=fract(q);
    float j=step(.05,f.x)*step(.05,f.y);
    float tone=owGrain(floor(q))*.14+owGrain(q*8.)*.05;
    outgoingLight*=(.84+.16*j)+tone;
  `, {}, noise);
  // Block-paved sloping Wan Chai Gap Road texture
  hk.shader(gapRoadPave, "owcp-gaproad", `
    vec2 q=hkPos.xz*3.8;
    vec2 f=fract(q);
    float j=step(.055,f.x)*step(.055,f.y);
    float grit=owGrain(q*12.)*.10+owGrain(q*2.2)*.07;
    outgoingLight*=(.86+.14*j)+grit;
  `, {}, noise);

  // Canvas-painted crisp bilingual signage helper
  function signBox(parent, x, y, z, rotY, w, h, dep, paint, rough = .44, metalness = .12, cw = 512) {
    const ch = Math.max(96, Math.round(cw * h / w));
    const tex = hk.canvas(cw, ch, paint);
    const m = new T.MeshStandardMaterial({ map: tex, roughness: rough, metalness });
    const mesh = new T.Mesh(new T.BoxGeometry(w, h, dep), m);
    mesh.position.set(x, y, z);
    mesh.rotation.y = rotY;
    mesh.castShadow = mesh.receiveShadow = true;
    parent.add(mesh);
    return mesh;
  }

  // ============================================================================
  // 2. MOUNT ALL 7 BLENDER 5.2.6 LTS SCULPTED ARCHITECTURAL COMPONENTS
  // ============================================================================
  function mountBlenderAssets() {
    // (1) & (2) Three iconic Dutch Baroque curved gables (owcpDutchGable + owcpGableCoping)
    //     North QRE front gable (W=5.60 m, facing +Z)
    emit(roof, stucco, gableGeo, N_CX, Y.eaves, EZ_N, 1.0, 1.0, 1.0, 0);
    emit(roof, copingDark, copingGeo, N_CX, Y.eaves, EZ_N, 1.0, 1.0, 1.0, 0);
    //     West garden gable (W=3.60 m, facing +X, slightly lower proportion matching 2022/2025 photos)
    const wScale = (WZ_N - WZ_S) / 5.60; // 0.643
    emit(roof, stucco, gableGeo, WX1, Y.eaves, W_CZ, wScale, 0.78, 1.0, pi / 2);
    emit(roof, copingDark, copingGeo, WX1, Y.eaves, W_CZ, wScale, 0.78, 1.0, pi / 2);
    //     South uphill Wan Chai Gap Rd gable (W=5.30 m, facing -Z)
    const sScale = (EX1_S - EX0) / 5.60; // 0.946
    emit(roof, stucco, gableGeo, S_CX, Y.eaves, EZ_S, sScale, 0.92, 1.0, pi);
    emit(roof, copingDark, copingGeo, S_CX, Y.eaves, EZ_S, sScale, 0.92, 1.0, pi);

    // (3) Ten signature 7-stone radiating elongated stucco voussoir arches (owcpVoussoirArch)
    //     North entrance doorway
    emit(body, stuccoTrim, voussoirGeo, N_CX, 4.78, EZ_N, 1.08, 1.02, 1.0, 0);
    //     Two West Wing QRE front shuttered windows
    emit(body, stuccoTrim, voussoirGeo, 3.08, 4.56, WZ_N, 0.94, 0.96, 1.0, 0);
    emit(body, stuccoTrim, voussoirGeo, 5.86, 4.56, WZ_N, 0.94, 0.96, 1.0, 0);
    //     Two East Flank tall casement windows + East Flank trellis side door
    emit(body, stuccoTrim, voussoirGeo, EX0, 4.56, 4.45, 1.04, 0.96, 1.0, -pi / 2);
    emit(body, stuccoTrim, voussoirGeo, EX0, 4.56, -0.65, 1.04, 0.96, 1.0, -pi / 2);
    emit(body, stuccoTrim, voussoirGeo, EX0, 4.50, -5.45, 1.14, 0.98, 1.0, -pi / 2);
    //     Two South Courtyard Staff Only doors on West Wing
    emit(body, stuccoTrim, voussoirGeo, 3.05, 4.22, WZ_S, 0.98, 0.92, 1.0, pi);
    emit(body, stuccoTrim, voussoirGeo, 5.35, 4.22, WZ_S, 0.98, 0.92, 1.0, pi);
    //     Courtyard casement window & Rear public entrance double door on Long Wing
    emit(body, stuccoTrim, voussoirGeo, EX1_S, 4.34, 0.53, 1.10, 0.92, 1.0, pi / 2);
    emit(body, stuccoTrim, voussoirGeo, EX1_S, 4.36, -5.45, 1.26, 0.98, 1.0, pi / 2);

    // (4) Five ornamental twin-corbel bracketed projecting window sills (owcpCorbelSill)
    emit(body, stuccoTrim, sillGeo, 3.08, Y.winSillW, WZ_N, 0.96, 1.0, 1.0, 0);
    emit(body, stuccoTrim, sillGeo, 5.86, Y.winSillW, WZ_N, 0.96, 1.0, 1.0, 0);
    emit(body, stuccoTrim, sillGeo, EX0, Y.winSillE, 4.45, 1.02, 1.0, 1.0, -pi / 2);
    emit(body, stuccoTrim, sillGeo, EX0, Y.winSillE, -0.65, 1.02, 1.0, 1.0, -pi / 2);
    emit(body, stuccoTrim, sillGeo, EX1_S, 3.05, 0.53, 1.06, 0.92, 0.90, pi / 2);

    // (5) White plastered colonial chimney stack on West Wing ridge (owcpColonialChimney)
    //     Elevated +0.14 m per 2025 orthographic front overlay calibration (saddle still seats cleanly inside ridge)
    emit(roof, stuccoTrim, chimneyGeo, 3.88, Y.westRidge + 0.14, W_CZ, 1.0, 1.0, 1.0, 0);
    // Dark cast-iron rain hood & 4 corner struts atop chimney flue collar
    box(roof, copingDark, 3.88, Y.westRidge + 1.30, W_CZ, 0.48, 0.08, 0.40);
    box(roof, copingDark, 3.88, Y.westRidge + 1.36, W_CZ, 0.34, 0.06, 0.28);
    for (const sx of [-0.16, 0.16]) for (const sz of [-0.13, 0.13]) {
      box(roof, darkIron, 3.88 + sx, Y.westRidge + 1.22, W_CZ + sz, 0.03, 0.12, 0.03);
    }

    // (6) Iconic Hong Kong red cast-iron pillar fire hydrant at QRE / Wan Chai Gap Rd corner (owcpFireHydrant)
    emit(ground, hydrantRed, hydrantGeo, -2.42, 0.0, 9.65, 1.0, 1.0, 1.0, 0.15);

    // (7) Carved circular granite millstone water fountain basin in courtyard green-brick wall (owcpMillstoneBasin)
    emit(ground, stoneMillMat, millstoneGeo, 6.72, 2.66, -1.55, 1.0, 1.0, 1.0, -pi / 2);
  }

  // ============================================================================
  // 3. ARCHITECTURAL DOORS, SHUTTERED & CASEMENT WINDOWS, SIGNAGE & DOWNPIPES
  // ============================================================================
  function buildFacadeJoineryAndSignage() {
    // --- A. NORTH GABLE ENTRANCE DOORWAY, COUPLET BOARDS, 「環保軒」 & EPD SIGN PANELS ---
    // Deep recessed sage-green glazed door (X=-0.85, Y=2.12..4.90, Z=EZ_N - 0.18)
    const dZ = EZ_N - 0.16;
    // Outer green doorframe jambs & transom bar
    box(body, sageGreen, -1.35, 3.51, dZ, 0.09, 2.78, 0.22);
    box(body, sageGreen, -0.35, 3.51, dZ, 0.09, 2.78, 0.22);
    box(body, sageGreen, N_CX, 4.86, dZ, 1.08, 0.10, 0.22);
    box(body, sageGreen, N_CX, 4.24, dZ, 1.04, 0.11, 0.20);
    // Upper 3-pane horizontal transom fanlight (Y=4.29..4.81)
    box(body, winGlass, N_CX, 4.55, dZ, 0.92, 0.50, 0.02);
    for (const u of [-0.16, 0.16]) box(body, sageGreen, N_CX + u, 4.55, dZ, 0.036, 0.52, 0.06);
    // Main door leaf: lower panelled timber (Y=2.14..3.12) + upper 3x4 glazed panes (Y=3.12..4.20)
    box(body, sageGreen, N_CX, 2.63, dZ, 0.94, 0.98, 0.07);
    box(body, winGlass, N_CX, 3.66, dZ, 0.88, 1.06, 0.02);
    // Horizontal & vertical muntin bars (3 cols x 4 rows)
    for (const u of [-0.45, -0.15, 0.15, 0.45]) box(body, sageGreen, N_CX + u, 3.66, dZ, 0.045, 1.12, 0.06);
    for (let r = 0; r <= 4; r++) box(body, sageGreen, N_CX, 3.12 + r * 0.27, dZ, 0.94, 0.042, 0.06);
    // Brass doorknob
    const knob = new T.Mesh(new T.SphereGeometry(0.032, 10, 8), brassMat);
    knob.position.set(-1.20, 3.12, dZ + 0.07);
    body.add(knob);

    // Vintage white hooded porch lamp centered on entrance keystone (amo_DM040_6.jpg)
    beam(body, stuccoTrim, [N_CX, 5.56, EZ_N], [N_CX, 5.50, EZ_N + 0.22], 0.016);
    const hood = new T.Mesh(new T.ConeGeometry(0.14, 0.09, 14), stuccoTrim);
    hood.position.set(N_CX, 5.47, EZ_N + 0.22);
    body.add(hood);
    const cage = new T.Mesh(new T.SphereGeometry(0.055, 10, 8), warmGlow);
    cage.position.set(N_CX, 5.40, EZ_N + 0.22);
    body.add(cage);

    // Classic Environmental Resource Centre (環保軒) curved carved wood signboard above door (amo_DM040_6, 2014 photo)
    signBox(body, N_CX, 5.11, EZ_N + 0.085, 0, 1.22, 0.36, 0.045, (c, w, h) => {
      c.fillStyle = "#efeae0";
      c.fillRect(0, 0, w, h);
      // Curved segmental fan-shaped wooden board matching real arched plaque silhouette!
      c.fillStyle = "#7a4c2d";
      c.beginPath();
      c.moveTo(14, h - 10);
      c.quadraticCurveTo(w / 2, h - 46, w - 14, h - 10);
      c.lineTo(w - 4, 34);
      c.quadraticCurveTo(w / 2, -6, 4, 34);
      c.closePath();
      c.fill();
      c.strokeStyle = "#482a16";
      c.lineWidth = 8;
      c.stroke();
      c.fillStyle = "#16100c";
      c.font = "bold 92px 'Noto Serif TC', serif";
      c.textAlign = "center"; c.textBaseline = "middle";
      c.fillText("軒  保  環", w / 2, h / 2 - 4);
    }, .58, .05, 512);

    // Flanking vertical carved dark-timber Chinese couplet boards (amo_DM040_6, 2008/2014 photos)
    const couplets = [
      [-1.56, "保命不除汙試問何人有樂居"],
      [-0.14, "環球如染穢堪驚眾口無宜食"]
    ];
    for (const [cx, chars] of couplets) {
      signBox(body, cx, 3.82, EZ_N + 0.045, 0, 0.20, 2.38, 0.038, (c, w, h) => {
        c.fillStyle = "#73462a";
        c.fillRect(0, 0, w, h);
        c.strokeStyle = "#432615";
        c.lineWidth = 4;
        c.strokeRect(3, 3, w - 6, h - 6);
        c.fillStyle = "#140e0a";
        c.font = "bold 54px 'Noto Serif TC', serif";
        c.textAlign = "center"; c.textBaseline = "middle";
        const n = chars.length;
        for (let i = 0; i < n; i++) {
          c.fillText(chars[i], w / 2, 56 + i * ((h - 112) / (n - 1)));
        }
      }, .60, .05, 96);
    }

    // Flanking eared moulded stucco sign panels (with stepped top tab & twin bottom corbel lugs!)
    function earedSignPanel(cx, cy, w, h, paintFn) {
      // Subtle recessed shadow backing so eared stucco moulding pops crisply against white wall
      box(body, stuccoShade, cx, cy, EZ_N + 0.015, w + 0.05, h + 0.05, 0.03);
      box(body, stuccoTrim, cx, cy, EZ_N + 0.032, w, h, 0.055);
      box(body, stuccoTrim, cx, cy + h / 2 + 0.07, EZ_N + 0.036, w * 0.56, 0.14, 0.065);
      box(body, stuccoTrim, cx, cy - h / 2 - 0.02, EZ_N + 0.05, w + 0.09, 0.058, 0.095);
      for (const s of [-1, 1]) {
        box(body, stuccoTrim, cx + s * (w * 0.34), cy - h / 2 - 0.09, EZ_N + 0.04, 0.16, 0.11, 0.075);
      }
      signBox(body, cx, cy, EZ_N + 0.062, 0, w - 0.08, h - 0.08, 0.014, paintFn, .76, .02, 512);
    }
    // Left panel: 環境保護署 ENVIRONMENTAL PROTECTION DEPT. + green EPD emblem
    earedSignPanel(-2.58, 4.10, 1.38, 1.02, (c, w, h) => {
      c.fillStyle = "#f2efe7";
      c.fillRect(0, 0, w, h);
      c.fillStyle = "#222628";
      c.font = "bold 46px 'Noto Sans TC', sans-serif";
      c.textAlign = "center";
      c.fillText("環 境 保 護 署", w * 0.42, h * 0.44);
      // Green EPD square logo on right
      c.fillStyle = "#287a42";
      c.fillRect(w * 0.76, h * 0.25, 76, 76);
      c.fillStyle = "#f2efe7";
      c.font = "bold 44px sans-serif";
      c.fillText("EP", w * 0.76 + 38, h * 0.25 + 52);
      c.fillStyle = "#222628";
      c.font = "bold 21px sans-serif";
      c.fillText("ENVIRONMENTAL  PROTECTION  DEPT.", w * 0.50, h * 0.67);
    });
    // Right panel: 環境資源中心 ENVIRONMENTAL RESOURCE CENTRE
    earedSignPanel(0.84, 4.10, 1.34, 1.02, (c, w, h) => {
      c.fillStyle = "#f2efe7";
      c.fillRect(0, 0, w, h);
      c.fillStyle = "#222628";
      c.font = "bold 46px 'Noto Sans TC', sans-serif";
      c.textAlign = "center";
      c.fillText("環 境 資 源 中 心", w * 0.50, h * 0.44);
      c.font = "bold 20px sans-serif";
      c.fillText("ENVIRONMENTAL  RESOURCE  CENTRE", w * 0.50, h * 0.67);
    });

    // --- B. WEST WING FRONT SHUTTERED WINDOWS & RAINWATER PIPE (Z = WZ_N = +7.35) ---
    for (const wx of [3.08, 5.86]) {
      const wz = WZ_N - 0.14;
      // Dark interior recess backing + green outer frame
      box(body, darkRafter, wx, 4.15, wz - 0.08, 0.90, 1.04, 0.04);
      box(body, sageGreen, wx - 0.44, 4.15, wz, 0.07, 1.08, 0.16);
      box(body, sageGreen, wx + 0.44, 4.15, wz, 0.07, 1.08, 0.16);
      box(body, sageGreen, wx, 4.66, wz, 0.92, 0.08, 0.16);
      // Twin closed sage-green louvered timber shutters (each leaf 0.41 m wide with 9 angled louver slats!)
      for (const s of [-1, 1]) {
        const lx = wx + s * 0.205;
        // Stiles & rails of shutter leaf
        box(body, sageGreen, lx - 0.175, 4.15, wz + 0.03, 0.055, 1.00, 0.05);
        box(body, sageGreen, lx + 0.175, 4.15, wz + 0.03, 0.055, 1.00, 0.05);
        box(body, sageGreen, lx, 3.68, wz + 0.03, 0.38, 0.08, 0.05);
        box(body, sageGreen, lx, 4.15, wz + 0.03, 0.38, 0.07, 0.05);
        box(body, sageGreen, lx, 4.62, wz + 0.03, 0.38, 0.08, 0.05);
        // Individual angled louver blades
        for (let k = 0; k < 9; k++) {
          const ly = 3.74 + k * 0.092;
          if (Math.abs(ly - 4.15) < 0.045) continue;
          const slat = new T.Mesh(new T.BoxGeometry(0.31, 0.042, 0.032), sageGreen);
          slat.position.set(lx, ly, wz + 0.032);
          slat.rotation.x = 0.42;
          slat.castShadow = slat.receiveShadow = true;
          body.add(slat);
        }
      }
    }
    // White upper / dark cast-iron lower vertical rainwater downpipe between West Wing windows (X=+4.64)
    tube(body, stuccoTrim, 4.64, 4.08, WZ_N + 0.06, 0.042, 2.98);
    beam(body, darkIron, [4.64, 2.60, WZ_N + 0.06], [4.76, 2.34, WZ_N + 0.12], 0.088);
    tube(body, darkIron, 4.76, 1.17, WZ_N + 0.12, 0.046, 2.36);

    // --- C. EAST FLANK (WAN CHAI GAP ROAD) TALL CASEMENT WINDOWS, TRELLIS GATE, STREET PLAQUE & DOWNPIPES ---
    for (const wz of [4.45, -0.65]) {
      const wx = EX0 + 0.16;
      // Outer sage-green casement frame
      box(body, sageGreen, wx, 3.90, wz - 0.50, 0.18, 1.56, 0.07);
      box(body, sageGreen, wx, 3.90, wz + 0.50, 0.18, 1.56, 0.07);
      box(body, sageGreen, wx, 4.66, wz, 0.18, 0.08, 1.04);
      box(body, sageGreen, wx, 3.15, wz, 0.18, 0.07, 1.04);
      // Glazed twin casements (2 cols x 5 rows per leaf = classic amo_DM040_5.jpg mullion grid!)
      box(body, winGlass, wx, 3.90, wz, 0.02, 1.48, 0.96);
      box(body, sageGreen, wx, 3.90, wz, 0.07, 1.50, 0.06);
      for (const dz of [-0.24, 0.24]) box(body, sageGreen, wx, 3.90, wz + dz, 0.05, 1.48, 0.032);
      for (let r = 1; r < 5; r++) box(body, sageGreen, wx, 3.15 + r * 0.30, wz, 0.05, 0.032, 0.98);
    }
    // Side doorway at Z = -5.45 with sage-green collapsible diamond-trellis security gate (amo_DM040_5.jpg)
    const gx = EX0 + 0.16, gz = -5.45;
    box(body, darkRafter, gx + 0.12, 3.36, gz, 0.05, 2.48, 1.12);
    box(body, sageGreen, gx, 3.36, gz - 0.55, 0.16, 2.50, 0.07);
    box(body, sageGreen, gx, 3.36, gz + 0.55, 0.16, 2.50, 0.07);
    box(body, sageGreen, gx, 4.58, gz, 0.16, 0.08, 1.14);
    for (let k = -2; k <= 2; k++) {
      beam(body, sageRail, [gx - 0.03, 2.15, gz + k * 0.20], [gx - 0.03, 4.55, gz + k * 0.20], 0.014);
    }
    for (let r = 0; r < 7; r++) {
      const yA = 2.25 + r * 0.32, yB = yA + 0.32;
      beam(body, sageRail, [gx - 0.04, yA, gz - 0.50], [gx - 0.04, yB, gz + 0.50], 0.012);
      beam(body, sageRail, [gx - 0.04, yB, gz - 0.50], [gx - 0.04, yA, gz + 0.50], 0.012);
    }
    // East flank rainwater downpipes (Z = +1.55 and Z = -7.65)
    for (const pz of [1.55, -7.65]) {
      const yBot = Math.max(0.0, gapY(pz));
      tube(body, stuccoTrim, EX0 - 0.06, (Y.dadoTop + Y.eaves) / 2, pz, 0.04, Y.eaves - Y.dadoTop);
      if (yBot < Y.dadoTop) {
        tube(body, darkIron, EX0 - 0.08, (yBot + Y.dadoTop) / 2, pz, 0.044, Y.dadoTop - yBot);
      }
    }
    // Concrete threshold step grounding side trellis door cleanly into sloping Wan Chai Gap Road
    box(base, graniteCoping, EX0 - 0.16, 2.02, -5.45, 0.34, 0.24, 1.24);
    // Historic bilingual street plaque "Wan Chai Gap Road / 灣仔峽道" on NE corner east wall (amo_DM040_5.jpg)
    signBox(body, EX0 - 0.03, 3.24, 6.72, -pi / 2, 0.92, 0.34, 0.035, (c, w, h) => {
      c.fillStyle = "#e8e5dc";
      c.fillRect(0, 0, w, h);
      c.strokeStyle = "#3a3d40";
      c.lineWidth = 10;
      c.strokeRect(8, 8, w - 16, h - 16);
      c.fillStyle = "#1c1f22";
      c.font = "bold 42px sans-serif";
      c.textAlign = "center";
      c.fillText("Wan Chai Gap Road", w / 2, h * 0.40);
      c.font = "bold 56px 'Noto Sans TC', sans-serif";
      c.fillText("灣 仔 峽 道", w / 2, h * 0.78);
    }, .55, .10, 512);

    // --- D. PERMANENT AMO DECLARED MONUMENT BRASS PLAQUE ON GRANITE PLINTH (2013/2025 photos) ---
    signBox(base, 3.55, 1.46, WZ_N + 0.03, 0, 0.64, 0.46, 0.038, (c, w, h) => {
      // Teak timber border frame
      c.fillStyle = "#7a3e1c";
      c.fillRect(0, 0, w, h);
      // Brushed brass plate
      const g = c.createLinearGradient(0, 0, w, h);
      g.addColorStop(0, "#d4b76b"); g.addColorStop(0.5, "#bfa052"); g.addColorStop(1, "#a68840");
      c.fillStyle = g;
      c.fillRect(22, 22, w - 44, h - 44);
      // Four corner brass rivets
      c.fillStyle = "#f2dc96";
      for (const [rx, ry] of [[42, 42], [w - 42, 42], [42, h - 42], [w - 42, h - 42]]) {
        c.beginPath(); c.arc(rx, ry, 7, 0, Math.PI * 2); c.fill();
      }
      // Bilingual title & body lines
      c.fillStyle = "#1f1810";
      c.font = "bold 19px serif";
      c.textAlign = "center";
      c.fillText("DECLARED MONUMENT", w * 0.31, 86);
      c.fillText("OLD WAN CHAI POST OFFICE", w * 0.31, 112);
      c.font = "11px serif";
      c.textAlign = "left";
      for (let i = 0; i < 8; i++) {
        c.fillRect(46, 140 + i * 22, 168 - (i % 3) * 18, 4);
      }
      // Vertical Chinese title on right
      c.font = "bold 24px 'Noto Serif TC', serif";
      c.textAlign = "center";
      const zh = "法定古蹟 舊灣仔郵政局";
      for (let i = 0; i < zh.length; i++) {
        c.fillText(zh[i], w * 0.80, 74 + i * 25);
      }
      for (let col = 0; col < 5; col++) {
        c.fillRect(w * 0.56 + col * 20, 82, 4, 220 - (col % 2) * 32);
      }
    }, .38, .45, 512);

    // Historic X-brace information frame directly below AMO brass plaque (amo_DM040_3.jpg & 2008 photo)
    box(base, darkIron, 3.55, 0.72, WZ_N + 0.08, 0.64, 0.62, 0.05);
    box(base, stuccoTrim, 3.55, 0.72, WZ_N + 0.10, 0.56, 0.54, 0.02);
    beam(base, darkIron, [3.26, 0.44, WZ_N + 0.12], [3.84, 1.00, WZ_N + 0.12], 0.026);
    beam(base, darkIron, [3.84, 0.44, WZ_N + 0.12], [3.26, 1.00, WZ_N + 0.12], 0.026);

    // Small white vertical address tablet on corner granite terrace wall ("221 / 舊灣仔郵政局")
    signBox(base, -0.35, 1.32, 9.38, 0, 0.14, 0.32, 0.025, (c, w, h) => {
      c.fillStyle = "#eae6dc"; c.fillRect(0, 0, w, h);
      c.strokeStyle = "#333"; c.lineWidth = 5; c.strokeRect(4, 4, w - 8, h - 8);
      c.fillStyle = "#1e1e1e"; c.font = "bold 30px sans-serif"; c.textAlign = "center";
      c.fillText("221", w / 2, 52);
      c.font = "bold 24px 'Noto Sans TC', sans-serif";
      const t = "灣仔郵政";
      for (let i = 0; i < t.length; i++) c.fillText(t[i], w / 2, 94 + i * 32);
    }, .6, .05, 96);
  }

  // ============================================================================
  // 4. VISIBLE HERITAGE INTERIOR (CURVED MAHOGANY COUNTER & 105 RED PO BOXES!)
  // ============================================================================
  function buildInterior() {
    // Exposed dark forest-green Chinese roof rafters & horizontal tie-beams inside Long Wing
    for (let z = -9.2; z <= 6.8; z += 1.45) {
      box(body, darkRafter, S_CX, Y.eaves - 0.08, z, 4.85, 0.12, 0.12);
    }
    // White interior dividing wall near rear entrance + exposed red-brick heritage pier (amo_DM040_2.jpg)
    box(body, innerWall, -1.0, 3.85, -7.25, 4.70, 3.40, 0.22);
    box(body, redBrickPier, -1.65, 3.65, -4.15, 0.44, 3.05, 0.44);

    // Iconic wall of 105 crimson-red numbered historic PO Boxes (23001–23105) right inside rear door!
    signBox(body, -0.25, 3.35, -4.18, 0, 2.25, 2.15, 0.34, (c, w, h) => {
      c.fillStyle = "#8c1b18";
      c.fillRect(0, 0, w, h);
      // Upper 6 rows x 14 small red postboxes (23001-23084)
      c.strokeStyle = "#520d0b";
      c.lineWidth = 2;
      for (let r = 0; r < 6; r++) {
        for (let col = 0; col < 14; col++) {
          const x0 = 6 + col * ((w - 12) / 14);
          const y0 = 6 + r * ((h * 0.56) / 6);
          const cw = (w - 12) / 14, ch = (h * 0.56) / 6;
          c.strokeRect(x0, y0, cw, ch);
          c.fillStyle = "#f2ede4";
          c.font = "bold 9px monospace";
          c.textAlign = "center";
          c.fillText(String(23001 + r * 14 + col), x0 + cw / 2, y0 + 13);
          c.fillStyle = "#2b0908";
          c.fillRect(x0 + cw * 0.35, y0 + ch * 0.58, cw * 0.30, 5);
        }
      }
      // Lower 3 rows x 7 larger red postboxes (23085-23105)
      for (let r = 0; r < 3; r++) {
        for (let col = 0; col < 7; col++) {
          const x0 = 6 + col * ((w - 12) / 7);
          const y0 = h * 0.58 + r * ((h * 0.40) / 3);
          const cw = (w - 12) / 7, ch = (h * 0.40) / 3;
          c.strokeRect(x0, y0, cw, ch);
          c.fillStyle = "#f2ede4";
          c.font = "bold 12px monospace";
          c.textAlign = "center";
          c.fillText(String(23085 + r * 7 + col), x0 + cw / 2, y0 + 20);
          c.fillStyle = "#2b0908";
          c.fillRect(x0 + cw * 0.38, y0 + ch * 0.62, cw * 0.24, 7);
        }
      }
    }, .46, .22, 512);

    // Preserved curved varnished mahogany historic postal counter (amo_DM040_4.jpg, visible from front door!)
    box(body, mahogany, 0.35, 2.66, 2.10, 0.65, 1.04, 6.20);
    box(body, innerTimber, 0.32, 3.20, 2.10, 0.78, 0.08, 6.32);
    // Curved northern end of the postal counter sweeping toward entrance hall
    const cEnd = new T.Mesh(new T.CylinderGeometry(0.42, 0.42, 1.06, 14), mahogany);
    cEnd.position.set(0.35, 2.67, 5.20);
    body.add(cEnd);
    // Warm ceiling fluorescent strip glow inside hall so glazed front/east openings have life
    box(body, warmGlow, -0.95, 5.15, 2.40, 0.35, 0.06, 6.50);
    box(body, warmGlow, -0.95, 5.15, -5.00, 0.35, 0.06, 3.50);
  }

  // ============================================================================
  // 5. REAR L-SHAPED COURTYARD VERANDAH, DOORS, GREEN-BRICK GARDEN & STEPS
  // ============================================================================
  function buildCourtyardAndGarden() {
    // --- A. L-Shaped Sage-Green Steel-Framed Glass Verandah Canopy & White Columns (2013/2019 photos) ---
    // East leg along West Wall of Long Wing (X = +1.65..+3.96, Z = -9.65..+1.70)
    const cY1 = 4.62, cY2 = 4.38;
    const canE = new T.Mesh(new T.BoxGeometry(2.34, 0.04, 11.35), canopyGlass);
    canE.position.set(2.81, (cY1 + cY2) / 2, -3.975);
    canE.rotation.z = -Math.atan2(cY1 - cY2, 2.30);
    body.add(canE);
    // North leg along South Wall of West Wing (X = +1.65..+6.88, Z = +1.68..+3.75), terminating clear of X=7.28 rail
    const canN = new T.Mesh(new T.BoxGeometry(5.23, 0.04, 2.10), canopyGlass);
    canN.position.set(4.265, (cY1 + cY2) / 2, 2.715);
    canN.rotation.x = Math.atan2(cY1 - cY2, 2.08);
    body.add(canN);
    // Sage-green outer fascia steel I-beams meeting cleanly at the L-corner (3.96, 1.68)
    box(body, sageRail, 3.96, cY2 - 0.06, -3.975, 0.10, 0.16, 11.38);
    box(body, sageRail, 5.42, cY2 - 0.06, 1.68, 2.94, 0.16, 0.10);
    // Transverse roof rafters strictly bounded within each canopy leg (zero unsupported projections!)
    for (let i = 0; i <= 8; i++) {
      const z = -9.20 + i * (10.88 / 8); // -9.20 .. +1.68
      beam(body, sageRail, [EX1_S, cY1 - 0.04, z], [3.96, cY2 - 0.04, z], 0.038);
    }
    for (let i = 0; i <= 5; i++) {
      const x = 2.15 + i * (4.65 / 5); // 2.15 .. 6.80 (meets fascia beam cleanly)
      beam(body, sageRail, [x, cY1 - 0.04, WZ_S], [x, cY2 - 0.04, 1.68], 0.038);
    }
    // Four grounded white cylindrical concrete verandah columns (including west beam support at [6.76, 1.68])
    for (const [cx, cz] of [[3.96, 1.68], [6.76, 1.68], [3.96, -2.85], [3.96, -7.45]]) {
      tube(body, whiteColumn, cx, (Y.deck + cY2 - 0.12) / 2, cz, 0.145, cY2 - 0.12 - Y.deck);
      tube(body, darkDado, cx, Y.deck + 0.04, cz, 0.155, 0.08);
    }

    // --- B. Courtyard Doors, Window, Rear 「環保軒」 Entrance, Bench & Drinking Fountain ---
    // Two Staff Only green panelled doors on South face of West Wing (Z = WZ_S = +3.75)
    for (const dx of [3.05, 5.35]) {
      box(body, sageGreen, dx, 3.22, WZ_S + 0.14, 0.94, 2.18, 0.07);
      // Small white "職員專用 Staff Only" door plaque
      box(body, stuccoTrim, dx, 3.74, WZ_S + 0.09, 0.22, 0.11, 0.02);
    }
    // Stainless steel courtyard drinking fountain (wc_Old_Wan_Chai_Post_Office_Courtyard_2019.jpg)
    box(body, stainless, 2.16, Y.deck + 0.46, WZ_S - 0.24, 0.36, 0.92, 0.32);

    // Courtyard casement window on West wall of Long Wing (X = EX1_S, Z = +0.53)
    box(body, winGlass, EX1_S - 0.14, 3.74, 0.53, 0.02, 1.36, 1.02);
    for (const dz of [-0.52, 0, 0.52]) box(body, sageGreen, EX1_S - 0.14, 3.74, 0.53 + dz, 0.08, 1.40, 0.055);
    for (let r = 0; r <= 4; r++) box(body, sageGreen, EX1_S - 0.14, 3.06 + r * 0.34, 0.53, 0.06, 0.04, 1.06);

    // Wooden park bench (grounded cast-iron end frames & full-height rear backrest stanchions) & noticeboard
    box(body, benchWood, 2.16, Y.deck + 0.44, -2.05, 0.46, 0.06, 1.56);
    box(body, benchWood, 1.94, Y.deck + 0.78, -2.05, 0.06, 0.44, 1.56);
    for (const dz of [-0.66, 0.66]) {
      box(body, darkIron, 2.16, Y.deck + 0.22, -2.05 + dz, 0.46, 0.44, 0.05);
      box(body, darkIron, 1.94, Y.deck + 0.49, -2.05 + dz, 0.06, 0.98, 0.05);
      box(body, darkIron, 2.36, Y.deck + 0.31, -2.05 + dz, 0.05, 0.62, 0.05);
      box(body, darkIron, 2.15, Y.deck + 0.61, -2.05 + dz, 0.46, 0.04, 0.045);
    }
    box(body, trellisGrey, EX1_S + 0.03, 3.66, -2.05, 0.05, 0.88, 1.16);
    box(body, stuccoTrim, EX1_S + 0.06, 3.66, -2.05, 0.02, 0.78, 1.06);

    // Rear Public Entrance Double Glazed Green Door (X = EX1_S, Z = -5.45, 2017/2020 photos)
    const rx = EX1_S - 0.14, rz = -5.45;
    box(body, winGlass, rx, 3.30, rz, 0.02, 2.28, 1.18);
    box(body, sageGreen, rx, 3.30, rz, 0.07, 2.34, 0.07);
    for (const s of [-1, 1]) {
      box(body, sageGreen, rx, 3.30, rz + s * 0.59, 0.14, 2.36, 0.08);
      for (let r = 0; r < 5; r++) box(body, sageGreen, rx, 2.18 + r * 0.46, rz + s * 0.30, 0.06, 0.09, 0.56);
    }
    // Flanking grey diamond-trellis openable gates with brown wooden lozenge plaques (2017 door_sign photo)
    for (const s of [-1, 1]) {
      const gz0 = rz + s * 0.96;
      box(body, trellisGrey, EX1_S + 0.04, 3.24, gz0, 0.03, 2.20, 0.58);
      for (let k = 0; k < 6; k++) {
        const dMesh = new T.Mesh(new T.BoxGeometry(0.032, 0.24, 0.24), woodCarved);
        dMesh.position.set(EX1_S + 0.055, 2.34 + k * 0.35, gz0);
        dMesh.rotation.x = pi / 4;
        body.add(dMesh);
      }
    }
    // Curved carved wooden 「環保軒」 signboard over rear entrance
    signBox(body, EX1_S + 0.06, 4.58, rz, pi / 2, 1.24, 0.34, 0.04, (c, w, h) => {
      c.fillStyle = "#7a4c2d"; c.fillRect(0, 0, w, h);
      c.strokeStyle = "#482a16"; c.lineWidth = 8; c.strokeRect(5, 5, w - 10, h - 10);
      c.fillStyle = "#16100c"; c.font = "bold 92px 'Noto Serif TC', serif";
      c.textAlign = "center"; c.textBaseline = "middle";
      c.fillText("軒  保  環", w / 2, h / 2 + 4);
    }, .58, .05, 512);

    // --- C. Courtyard Green-Brick Garden Wall, 1993 Opening Plaque, Semicircular Pond & Flowerbeds ---
    // Bronze 1993 Opening Plaque ("環境資源中心" + bilingual 1993 dedication by Mrs. Lavender Patten)
    signBox(ground, 6.88, 3.02, 0.85, -pi / 2, 1.05, 0.64, 0.035, (c, w, h) => {
      c.fillStyle = "#6c6254"; c.fillRect(0, 0, w, h);
      c.strokeStyle = "#484138"; c.lineWidth = 8; c.strokeRect(8, 8, w - 16, h - 16);
      c.fillStyle = "#e6dfd2"; c.font = "bold 36px 'Noto Sans TC', sans-serif";
      c.textAlign = "center"; c.fillText("環 境 資 源 中 心", w / 2, 62);
      c.font = "16px serif"; c.fillText("Environmental Resource Centre · 1993", w / 2, 108);
      for (let i = 0; i < 6; i++) {
        c.fillRect(36, 138 + i * 24, 180, 4);
        c.fillRect(280, 138 + i * 24, 180, 4);
      }
    }, .48, .35, 512);

    // Semicircular stone water pond cleanly exposed beneath millstone fountain (X = +6.85, Z = -1.55, r = 1.15)
    // Built with recessed water pool & 14-segment curved stone coping rim so dark water glints visibly below spout!
    const pondBase = new T.Mesh(new T.CylinderGeometry(1.12, 1.16, 0.26, 20, 1, false, pi, pi), concreteRetain);
    pondBase.position.set(6.85, Y.deck + 0.13, -1.55);
    ground.add(pondBase);
    const pondWater = new T.Mesh(new T.CylinderGeometry(0.98, 0.98, 0.04, 18, 1, false, pi, pi), waterMat);
    pondWater.position.set(6.85, Y.deck + 0.28, -1.55);
    ground.add(pondWater);
    for (let i = 0; i < 14; i++) {
      const a = pi + (pi * (i + 0.5)) / 14;
      const rx = 6.85 + Math.sin(a) * 1.07;
      const rz = -1.55 + Math.cos(a) * 1.07;
      box(ground, graniteCoping, rx, Y.deck + 0.31, rz, 0.16, 0.14, 0.26, a);
    }

    // Lush curved tropical courtyard planting bed with red anthuriums & foliage (skipping millstone pond z ∈ [-2.85,-0.25]!)
    const rng = hk.rng(1913);
    for (let z = -5.6; z <= 3.0; z += 0.58) {
      if (z > -2.85 && z < -0.25) continue;
      const wBed = 0.95 + 0.35 * Math.sin((z + 3.0) * 0.6);
      const px = 6.55 - wBed * 0.45;
      // Stone cobble border pebble
      emit(ground, kerbStone, bushGeo, px - wBed * 0.52, Y.deck + 0.08, z, 0.16, 0.11, 0.22, rng() * pi);
      // Foliage tufts
      for (let k = 0; k < 2; k++) {
        const m = k === 0 ? shrubDark : shrubBright;
        const sc = 0.28 + rng() * 0.22;
        emit(ground, m, bushGeo, px + (rng() - 0.5) * 0.45, Y.deck + 0.22 + rng() * 0.20, z + (rng() - 0.5) * 0.3, sc, sc * 0.85, sc, rng() * pi);
      }
      if (rng() > 0.55) {
        emit(ground, flowerRed, bushGeo, px - 0.18, Y.deck + 0.42, z, 0.07, 0.05, 0.07, rng() * pi);
      }
    }

    // Terracotta exit steps ascending SW toward upper garden / Wu Chung House (X = +4.4..+7.3, Z = -6.8..-10.2)
    for (let i = 0; i < 8; i++) {
      const sy = Y.deck + i * 0.19;
      const sx = 4.65 + i * 0.35;
      box(ground, quarryTile, sx, (Y.deck + sy + 0.19) / 2, -8.55, 0.36, sy - Y.deck + 0.19, 3.20);
      box(ground, stuccoTrim, sx, sy + 0.18, -8.55, 0.37, 0.04, 3.22);
    }
    // White stepped balustrade wall piers & frosted globe wall lamps along south exit steps (2020 garden photo)
    for (let i = 0; i < 4; i++) {
      const px = 4.85 + i * 0.78, py = Y.deck + 0.85 + i * 0.38;
      box(ground, stucco, px, py - 0.20, -10.12, 0.46, 1.35, 0.32);
      const gl = new T.Mesh(new T.SphereGeometry(0.11, 10, 8), warmGlow);
      gl.position.set(px, py + 0.18, -9.90);
      ground.add(gl);
    }
    // Upper garden wooden bench (grounded iron end frames & full-height rear backrest stanchions), planters & railing
    box(ground, benchWood, 8.65, 3.65 + 0.44, 0.45, 0.48, 0.06, 1.65);
    box(ground, benchWood, 8.85, 3.65 + 0.76, 0.45, 0.06, 0.42, 1.65);
    for (const dz of [-0.68, 0.68]) {
      box(ground, darkIron, 8.65, 3.65 + 0.22, 0.45 + dz, 0.46, 0.44, 0.05);
      box(ground, darkIron, 8.86, 3.65 + 0.48, 0.45 + dz, 0.06, 0.96, 0.05);
      box(ground, darkIron, 8.44, 3.65 + 0.30, 0.45 + dz, 0.05, 0.60, 0.05);
      box(ground, darkIron, 8.65, 3.65 + 0.60, 0.45 + dz, 0.46, 0.04, 0.045);
    }
    for (let z = -6.8; z <= 3.6; z += 1.3) {
      beam(ground, trellisGrey, [7.28, 3.65, z], [7.28, 4.65, z], 0.02);
    }
    beam(ground, trellisGrey, [7.28, 4.65, -6.8], [7.28, 4.65, 3.6], 0.024);
    beam(ground, trellisGrey, [7.28, 4.15, -6.8], [7.28, 4.15, 3.6], 0.016);
    // Lush multi-tuft organic tropical shrub beds & ferns grounding upper heritage garden deck
    const uRng = hk.rng(1993);
    const shrubMid = mat(0x36642b, .93, .01);
    for (const [gx0, gz0, gx1, gz1] of [[8.3, 6.45, 15.2, 6.45], [15.0, 5.8, 15.0, -9.6], [8.2, -9.8, 14.6, -9.8]]) {
      const len = Math.hypot(gx1 - gx0, gz1 - gz0);
      const se = edge([gx0, gz0], [gx1, gz1]);
      se.panel(ground, greenBrick, 0, 3.74, 0, len + 0.4, 0.18, 0.95);
      const steps = Math.max(6, Math.round(len / 0.85));
      for (let i = 0; i <= steps; i++) {
        const f = i / steps;
        const bx = gx0 + (gx1 - gx0) * f, bz = gz0 + (gz1 - gz0) * f;
        for (let k = 0; k < 3; k++) {
          const ox = (uRng() - 0.5) * 0.65, oz = (uRng() - 0.5) * 0.65;
          const sc = 0.24 + uRng() * 0.24;
          const m = k === 0 ? shrubDark : (k === 1 ? shrubMid : shrubBright);
          emit(ground, m, bushGeo, bx + ox, 3.78 + sc * 0.62, bz + oz, sc * (1.1 + uRng() * 0.4), sc * (0.72 + uRng() * 0.35), sc * (1.0 + uRng() * 0.4), uRng() * pi);
        }
      }
    }
    // Garden bollard lamp post beside upper terrace bench
    tube(ground, darkIron, 8.35, 3.65 + 1.25, -1.55, 0.042, 2.50);
    const gLamp = new T.Mesh(new T.SphereGeometry(0.14, 10, 8), warmGlow);
    gLamp.position.set(8.35, 3.65 + 2.56, -1.55);
    ground.add(gLamp);
  }

  // ============================================================================
  // 6. AUTHENTIC QUEEN'S ROAD EAST & WAN CHAI GAP ROAD STREET FURNITURE
  // ============================================================================
  function buildStreetFurniture() {
    // 1. Galvanized steel W-beam crash guardrail wrapping the NE Wan Chai Gap Rd corner (every 2008–2025 photo!)
    for (const [a, b] of [
      [[-3.95, 9.55], [-3.55, 10.05]],
      [[-3.55, 10.05], [-1.35, 10.05]]
    ]) {
      const e = edge(a, b);
      e.panel(ground, galvSteel, 0, 0.54, 0, e.w, 0.26, 0.08);
      for (const f of [-0.42, 0, 0.42]) {
        const pt = e.pt(f * e.w, 0.28, 0);
        box(ground, galvSteel, pt[0], 0.28, pt[2], 0.08, 0.56, 0.08);
      }
    }

    // 2. Standard Hong Kong galvanized tubular pedestrian guardrails along QRE kerb (Z = +10.62)
    //    Runs cleanly across X = -2.6..+15.6 with realistic bay posts & vertical infill bars
    const railZ = 10.62;
    for (const [x0, x1] of [[-2.6, 2.3], [3.3, 15.6]]) {
      const len = x1 - x0;
      const bays = Math.max(1, Math.round(len / 2.0));
      for (let i = 0; i <= bays; i++) {
        const px = x0 + (len * i) / bays;
        tube(ground, galvSteel, px, 0.52, railZ, 0.026, 1.04);
      }
      box(ground, galvSteel, (x0 + x1) / 2, 1.02, railZ, len, 0.042, 0.042);
      box(ground, galvSteel, (x0 + x1) / 2, 0.14, railZ, len, 0.036, 0.036);
      const nBars = Math.floor(len / 0.24);
      for (let k = 1; k < nBars; k++) {
        tube(ground, galvSteel, x0 + k * 0.24, 0.58, railZ, 0.009, 0.88);
      }
    }

    // 3. Wan Chai Gap Road corner "No Vehicles Except for Access / 前往此區者不在此限" traffic signpost
    const tx = -3.48, tz = 10.08;
    tube(ground, galvSteel, tx, 1.38, tz, 0.032, 2.76);
    const disc = new T.Mesh(new T.CylinderGeometry(0.28, 0.28, 0.024, 24), mat(0xc42422, .45, .05));
    disc.rotation.x = pi / 2; disc.position.set(tx, 2.48, tz + 0.02); ground.add(disc);
    const discIn = new T.Mesh(new T.CylinderGeometry(0.20, 0.20, 0.028, 22), stuccoTrim);
    discIn.rotation.x = pi / 2; discIn.position.set(tx, 2.48, tz + 0.022); ground.add(discIn);
    signBox(ground, tx, 1.92, tz + 0.02, 0, 0.48, 0.42, 0.022, (c, w, h) => {
      c.fillStyle = "#f2f0e8"; c.fillRect(0, 0, w, h);
      c.strokeStyle = "#181a1c"; c.lineWidth = 10; c.strokeRect(8, 8, w - 16, h - 16);
      c.fillStyle = "#181a1c"; c.textAlign = "center";
      c.font = "bold 34px sans-serif";
      c.fillText("Except for", w / 2, 68);
      c.fillText("access", w / 2, 108);
      c.font = "bold 40px 'Noto Sans TC', sans-serif";
      c.fillText("前往此區者", w / 2, 166);
      c.fillText("不在此限", w / 2, 214);
    }, .48, .08, 256);

    // 4. Maroon & Blue Wan Chai Heritage Trail / Directional Fingerpost at NW corner (X=+7.62, Z=+9.85, 2008–2025 photos!)
    const wx = 7.62, wz = 9.85;
    tube(ground, signPostDark, wx, 1.48, wz, 0.034, 2.96);
    signBox(ground, wx - 0.26, 2.38, wz, 0, 0.62, 0.14, 0.022, (c, w, h) => {
      c.fillStyle = "#982252"; c.fillRect(0, 0, w, h);
      c.fillStyle = "#ffffff"; c.font = "bold 24px 'Noto Sans TC', sans-serif"; c.textAlign = "center";
      c.fillText("← 舊灣仔郵政局 Old Post Office", w / 2, h * 0.64);
    }, .45, .10, 384);
    signBox(ground, wx - 0.24, 2.20, wz, 0, 0.58, 0.14, 0.022, (c, w, h) => {
      c.fillStyle = "#982252"; c.fillRect(0, 0, w, h);
      c.fillStyle = "#ffffff"; c.font = "bold 24px 'Noto Sans TC', sans-serif"; c.textAlign = "center";
      c.fillText("← 灣仔自然徑 Green Walk", w / 2, h * 0.64);
    }, .45, .10, 384);
    signBox(ground, wx - 0.18, 2.02, wz, 0, 0.46, 0.13, 0.022, (c, w, h) => {
      c.fillStyle = "#1c5496"; c.fillRect(0, 0, w, h);
      c.fillStyle = "#ffffff"; c.font = "bold 24px 'Noto Sans TC', sans-serif"; c.textAlign = "center";
      c.fillText("← 灣仔站 Wan Chai Stn", w / 2, h * 0.65);
    }, .45, .10, 320);

    // 5. Classic Hong Kong T-shaped Street Name Sign: "Queen's Road East / 245-221 皇后大道東 213" (X=+9.15, Z=+10.12)
    const sx = 9.15, sz = 10.12;
    tube(ground, galvSteel, sx, 1.32, sz, 0.034, 2.64);
    signBox(ground, sx, 2.48, sz + 0.02, 0, 1.18, 0.28, 0.026, (c, w, h) => {
      c.fillStyle = "#f2f0ea"; c.fillRect(0, 0, w, h);
      c.strokeStyle = "#181a1c"; c.lineWidth = 10; c.strokeRect(6, 6, w - 12, h - 12);
      c.fillStyle = "#181a1c"; c.textAlign = "center";
      c.font = "bold 34px sans-serif";
      c.fillText("Queen's Road East", w / 2, 48);
      c.font = "bold 40px 'Noto Sans TC', sans-serif";
      c.fillText("245-221  皇后大道東  213", w / 2, 96);
    }, .48, .08, 512);

    // Black heritage lectern & X-brace display stand beside NW retaining wall (amo_DM040_3.jpg far right)
    tube(ground, signPostDark, 8.28, 0.86, 8.85, 0.025, 1.72);
    tube(ground, signPostDark, 8.82, 0.86, 8.85, 0.025, 1.72);
    box(ground, signPostDark, 8.55, 1.48, 8.85, 0.58, 0.46, 0.04);
    beam(ground, signPostDark, [8.28, 1.26, 8.85], [8.82, 1.70, 8.85], 0.022);
    beam(ground, signPostDark, [8.82, 1.26, 8.85], [8.28, 1.70, 8.85], 0.022);

    // 6. Roadway markings: double yellow no-stopping kerb lines along QRE & dashed center lane line
    box(ground, roadYellow, 5.2, Y.road + 0.012, 11.16, 21.4, 0.012, 0.09);
    box(ground, roadYellow, 5.2, Y.road + 0.012, 11.34, 21.4, 0.012, 0.09);
    for (let x = -7.0; x <= 14.5; x += 4.2) {
      box(ground, roadWhite, x, Y.road + 0.012, 13.45, 2.2, 0.012, 0.14);
    }
    // Sloping yellow kerb edge stripe & weathered cast-iron inspection covers on Wan Chai Gap Road (amo_DM040_1 & 5)
    for (let i = 0; i < 10; i++) {
      const z0 = 8.4 - i * 1.9, z1 = z0 - 1.9;
      const y0 = gapY(z0) + 0.02, y1 = gapY(z1) + 0.02;
      beam(ground, roadYellow, [-4.08, y0, z0], [-4.08, y1, z1], 0.045);
    }
    const coverMat = mat(0x7c7d78, .86, .16);
    for (const [gx, gz] of [[-5.6, 4.2], [-6.1, -1.8], [-5.8, -7.2]]) {
      const gy = gapY(gz) + 0.014;
      const rim = new T.Mesh(new T.BoxGeometry(0.72, 0.024, 0.96), darkIron);
      rim.position.set(gx, gy, gz);
      rim.rotation.x = Math.atan2(2.68, 19.4);
      ground.add(rim);
      const lid = new T.Mesh(new T.BoxGeometry(0.60, 0.028, 0.84), coverMat);
      lid.position.set(gx, gy + 0.004, gz);
      lid.rotation.x = Math.atan2(2.68, 19.4);
      ground.add(lid);
    }
    // Low galvanized crash rail at uphill SE corner of Wan Chai Gap Road (amo_DM040_5.jpg far left)
    const yUp = gapY(-9.8);
    box(ground, galvSteel, -3.95, yUp + 0.42, -9.8, 0.10, 0.22, 1.35);
    box(ground, galvSteel, -3.95, yUp + 0.20, -10.35, 0.08, 0.45, 0.08);
    box(ground, galvSteel, -3.95, yUp + 0.20, -9.25, 0.08, 0.45, 0.08);
  }

  return {
    buildAll() {
      mountBlenderAssets();
      buildFacadeJoineryAndSignage();
      buildInterior();
      buildCourtyardAndGarden();
      buildStreetFurniture();
    }
  };
};
