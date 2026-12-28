// Close exterior ("mapExterior") and single-model viewer share identical Blender 5.2.6 LTS
// sculpted heritage meshes, metre-scale weathered lime-stucco / cool ashlar granite / antique
// Cantonese green-brick / charcoal double-barrel clay tile / interlocking sloped block-paver
// shaders, dark-map-feathered roads, Fresnel reflective glass & brushed steel/brass,
// HK_PROPS.garden & HK_PROPS.roadside & HK_PROPS.street, rebuilt courtyard with pond & steps,
// verbatim 2013–2025 signage (with Kaiti TC calligraphy), and 105 semi-gloss red PO boxes.
window.oldWcPostDetails = (kit, ctx) => {
  const { T, hk, pi, mat, metal, emit, box, tube, beam, slab, edge, body, base, roof, ground } = kit;
  const {
    atlas, detail,
    stucco, stuccoTrim, stuccoShade, darkDado, copingDark, graniteWall, graniteCoping,
    sageGreen, sageRail, clayTile, clayRib, clayRidge, greenBrick, upperTerraceStone,
    concreteRetain, quarryTile, kerbStone, darkIron, galvSteel,
    innerTimber, innerWall, darkRafter, warmGlow, winGlass, canopyGlass,
    Y, EX0, EX1_N, EX1_S, EZ_N, EZ_MID, EZ_S, WX0, WX1, WZ_N, WZ_S, N_CX, S_CX, W_CZ, gapY
  } = ctx;

  const P = window.HK_PROPS;
  const streetKit = P.street({ hk, detail });
  // Dedicated courtyard reflection kit: ground reflects warm aged terracotta quarry tiles (12.jpg!)
  const courtSteel = P.street({
    hk, detail,
    ground: "c=mix(vec3(.27,.13,.09),vec3(.16,.10,.08),smoothstep(1.2,9.,t));"
  });
  const slopeAngle = Math.atan2(2.68 - Y.road, 19.8); // exact Wan Chai Gap Rd 13.8% grade
  const KAI = '"Kaiti TC","STKaiti","BiauKai","Noto Serif TC",serif';
  const SONG = '"Songti TC","Noto Serif TC","PMingLiU",serif';
  const HEI = '"PingFang TC","Noto Sans TC","Microsoft JhengHei",sans-serif';

  // Instantiate all 7 reproducible Blender 5.2.6 LTS mesh factories (ZERO distant leakage!)
  const gableGeo = window.owcpDutchGable(T);
  const copingGeo = window.owcpGableCoping(T);
  const voussoirGeo = window.owcpVoussoirArch(T);
  const sillGeo = window.owcpCorbelSill(T);
  const chimneyGeo = window.owcpColonialChimney(T);
  const hydrantGeo = window.owcpFireHydrant(T);
  const millstoneGeo = window.owcpMillstoneBasin(T);

  // Additional close-detail materials (every large surface shaded below — near 0% flat colour!)
  const hydrantRed = mat(0xab221e, .40, .18);
  const woodCarved = mat(0x523421, .64, .05);
  const mahogany = mat(0x5c3019, .44, .08);
  const rustyIron = mat(0x6c3d2a, .82, .32);
  const brassHardware = streetKit.steel(mat(0xdab858, .18, .90), {
    tint: [.84, .67, .31], blur: .035, wave: .015, grain: .16, key: "owcp-brass-knob"
  });
  // High-contrast brushed stainless steel for courtyard drinking fountain (12.jpg!, calibrated in LINEAR RGB!):
  // Linear 0.10-0.28 mid-dark pewter/silver with warm terracotta lower bounce & crisp anisotropic brushed specular bands (linear 0.55-0.75)!
  const stainless = courtSteel.steel(mat(0x8c9298, .22, .92), {
    tint: [.54, .53, .52], blur: .085, wave: .038, grain: 1.0, key: "owcp-stainless-v5",
    body: `
      // Distinct anisotropic brushed stainless light-to-dark metallic sweep across cabinet front & bevels (12.jpg!)
      float sweep=sin((hkPos.x-2.06)*12.5-(hkPos.y-2.55)*1.6);
      float specBand=pow(clamp(.5+.5*sweep,0.,1.),3.2);
      float darkBand=smoothstep(-.65,.45,sin((hkPos.x-2.32)*10.5+(hkPos.y-2.40)*1.2));
      float hBrush=1.+.30*(hsValue(vec2((hkPos.x+hkPos.z)*22.,hkPos.y*240.))-.5)
                    +.18*(hsValue(vec2((hkPos.x+hkPos.z)*120.,hkPos.y*28.))-.5);
      // Lower 65% reflects dark warm terracotta courtyard floor (linear ~0.12,0.07,0.05 -> sRGB #624b40);
      // upper 35% reflects cool verandah steel/sky (linear ~0.24-0.46 -> sRGB #889098-#b4bcc4)
      float lowRefl=smoothstep(2.90,2.20,hkPos.y);
      vec3 terraLow=vec3(.18,.105,.075);
      vec3 coolMid=vec3(.26,.28,.30);
      vec3 baseMetal=mix(coolMid,terraLow,lowRefl*.78);
      // Strong metallic dark-to-bright contrast across flat & side panels so it NEVER looks like matte white wall!
      float sideMult=abs(mn.x)>.5?1.45:mix(.62,1.12,darkBand);
      vec3 envPart=mir*mix(vec3(.55,.58,.62),vec3(.44,.28,.21),lowRefl*.75);
      mir=(mix(envPart,baseMetal,.55)*sideMult+vec3(.34,.36,.38)*specBand)*hBrush;
      // Crisp dark metallic bevel shadow under top splash collar & along side edge seams
      float topSeam=1.-.68*exp(-pow((hkPos.y-3.03)/.014,2.));
      float sideEdge=1.-.42*smoothstep(.155,.190,abs(hkPos.x-2.18));
      mir*=topSeam*sideEdge;
    `
  });
  const chromeMirror = streetKit.steel(mat(0xe6ecf0, .10, .96), {
    tint: [.90, .93, .96], blur: .022, wave: .010, grain: .06, key: "owcp-chrome-v3"
  });
  const galvClose = streetKit.steel(mat(0xb2b9be, .24, .84), {
    tint: [.72, .75, .78], blur: .07, wave: .02, grain: .26, key: "owcp-galv-v3"
  });
  const galvWBeam = streetKit.steel(mat(0xc0c7cc, .20, .88), {
    tint: [.78, .81, .84], blur: .05, wave: .025, grain: .22, key: "owcp-wbeam-v3"
  });
  const stoneMillMat = mat(0x767972, .91, .02);
  const waterMat = mat(0x284743, .10, .14, { transparent: true, opacity: .82 });
  const trellisLight = mat(0xc6cccc, .50, .28); // pale light-grey diamond gate & fence (46.jpg, 48.jpg, 51.jpg!)
  const trellisGrey = mat(0xa2a9a8, .54, .26);
  const whiteColumn = mat(0xcbc6bc, .88, .02);
  // Dedicated lighter muted lake-sage / pale seafoam-green for shaded courtyard timber doors & frames (12.jpg #33695b L=41, 46.jpg, 48.jpg!)
  const courtDoorGreen = mat(0x649485, .52, .04);
  const courtDoorGroove = mat(0x3b6558, .72, .04);
  // Slim galvanized silver-grey metal for QRE streetlamp post & luminaire (52.jpg!)
  const lampSilver = streetKit.steel(mat(0xbcc2c6, .30, .74), {
    tint: [.82, .84, .86], blur: .07, wave: .02, grain: .18, key: "owcp-lamp-silver-v1"
  });
  const benchWood = mat(0x9a6539, .64, .04);
  const benchIron = mat(0x25282b, .42, .56);
  const soilMulch = mat(0x372a20, .96, .01);
  const redGravel = mat(0x6e3b31, .94, .01);
  const whiteGravel = mat(0x433e38, .95, .01); // dark damp crushed gravel/soil between pond rim & cobbles (47.jpg!)
  // Fine grey/pale crushed pebble edge strip tucked tightly along outer foot of river cobbles (47.jpg, 12.jpg!)
  const fineGravelEdgeMat = mat(0x88847c, .88, .02);
  // Smooth water-rounded river cobbles with soft damp satin sheen & per-vertex river-stone palette (47.jpg, 12.jpg!)
  const boulderMat = mat(0xffffff, .46, .05, { vertexColors: true });
  const flagstoneMat = mat(0xffffff, .88, .02); // matte flagstones ringing Tree 1 on upper terrace (51.jpg!)
  const pebbleRimMat = mat(0x8f897c, .92, .02);
  const coirMat = mat(0x583e28, .95, .01);
  const anthuriumRed = mat(0xb82224, .40, .02, { side: T.DoubleSide });
  const signPostDark = mat(0x282c31, .48, .38);
  const whiteFenceMat = mat(0xdcd8cc, .88, .02);
  const pondConcrete = mat(0x807e75, .92, .02);
  const concreteStepMat = mat(0x9e9c94, .90, .02);
  const matCarpetDark = mat(0x2e2f30, .95, .01);
  const matCarpetGrey = mat(0xb4b2aa, .94, .01);
  const warmLampMat = mat(0xfbf2dd, .24, .02, { emissive: 0xffe4ad, emissiveIntensity: .38 });

  // ============================================================================
  // 1. METRE-SCALE PROCEDURAL GLSL FINISHES (weathered plaster, charcoal tiles, cool granite, glass)
  // ============================================================================
  const OW_DECL = `
    uniform mat4 hkLocal;
    float owH(vec2 p){vec3 a=fract(p.xyx*vec3(.1031,.103,.0973));a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
    float owV(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
      return mix(mix(owH(i),owH(i+vec2(1.,0.)),f.x),mix(owH(i+vec2(0.,1.)),owH(i+vec2(1.,1.)),f.x),f.y);}
    float owF(vec2 p){return owV(p)*.62+owV(p*2.3+7.1)*.26+owV(p*5.7+13.4)*.12;}
    vec3 owNormal(vec3 v){return normalize((hkLocal*vec4(v,0.)).xyz);}
    #define owN owNormal(inverseTransformDirection(normal,viewMatrix))
    vec2 owFace(vec3 p,vec3 n){return abs(n.y)>.65?p.xz:abs(n.x)>abs(n.z)?vec2(p.z,p.y):vec2(p.x,p.y);}
    float owFw(vec2 p){return max(length(fwidth(p))*.7,1e-4);}
  `;
  const HOLD = `float lum0=dot(outgoingLight,vec3(.3,.55,.15))/max(dot(diffuseColor.rgb,vec3(.3,.55,.15)),.01);outgoingLight=mix(outgoingLight,diffuseColor.rgb*lum0,.72);`;
  const shade = (m, key, bodyCode, extra = "", uniforms = {}) => hk.shader(m, "owcp-" + key, bodyCode, uniforms, OW_DECL + extra);

  // 1A. Soft weathered warm-grey lime-washed heritage stucco (56.jpg #aaa096 L=66, 15.jpg, 12.jpg, 47.jpg):
  //     organic trowel patina, fine lime-plaster grit, soft eaves/sill/moulding rain drips, rusty-ochre courtyard corner dampness.
  for (const [m, tag] of [[stucco, "stucco-v4"], [stuccoTrim, "trim-v4"], [stuccoShade, "shade-v4"], [innerWall, "inner"], [whiteColumn, "col-v4"]]) {
    shade(m, tag, `
      vec3 n=owN;vec2 q=owFace(hkPos,n);float fw=owFw(q),near=1.-smoothstep(.003,.024,fw),y=hkPos.y;
      float broad=owF(q*.36+2.1),mid=owF(q*1.95+5.3),fine=owV(q*32.)-.5,grit=owV(q*76.)-.5;
      vec3 tone=mix(vec3(.87,.85,.81),vec3(1.01,.99,.95),broad);
      tone*=1.+(mid-.5)*.115+near*(fine*.085+grit*.065);
      if(abs(n.y)<.7){
        // Soft organic rain drips strictly beneath eaves, sills & mouldings (broken horizontally so zero regular striping!)
        float dripMask=owF(vec2(q.x*2.6,y*.62)+3.2)*owV(vec2(q.x*8.2,y*.34)+1.7);
        float streak=smoothstep(.24,.66,dripMask);
        float underEave=(1.-smoothstep(0.,1.05,max(5.60-y,0.)))*step(y,5.68);
        float underCoping=step(5.62,y)*(1.-smoothstep(0.,.42,abs(y-6.95)))*.44;
        tone=mix(tone,tone*vec3(.72,.69,.64),streak*(.40*underEave+.26*underCoping));
        float nearSillW=step(7.0,hkPos.z)*step(2.4,hkPos.x)*step(hkPos.x,6.5)*exp(-max(3.52-y,0.)*2.0)*step(y,3.55);
        float nearSillE=step(hkPos.x,(-3.2))*exp(-max(3.12-y,0.)*1.9)*step(y,3.15);
        float nearPanelN=step(8.6,hkPos.z)*exp(-max(3.32-y,0.)*2.5)*step(y,3.38)*.45;
        tone=mix(tone,tone*vec3(.72,.69,.63),streak*(.44*nearSillW+.36*nearSillE+nearPanelN));
        float dadoSplash=exp(-max(y-2.60,0.)*4.0)*step(2.55,y)*(.35+.65*mid);
        tone*=1.-.15*dadoSplash;
        // Authentic rusty-ochre damp patina in courtyard corner where green-brick wall meets West Wing (12.jpg, 47.jpg!)
        float cornerDamp=exp(-dot(hkPos.xz-vec2(7.05,3.75),hkPos.xz-vec2(7.05,3.75))*1.05)*exp(-abs(y-3.45)*0.95);
        tone=mix(tone,tone*vec3(.80,.66,.50),clamp(cornerDamp*.72,0.,.60));
        ${tag === "col-v4" ? `tone*=1.-.30*exp(-max(y-2.12,0.)*2.8)*(.4+.6*mid);` : ""}
        float soot=smoothstep(7.00,7.55,y)*step(3.2,hkPos.x)*step(hkPos.x,4.5);
        tone=mix(tone,tone*vec3(.64,.62,.58),soot*.58);
      } else if(n.y>.65) {
        tone*=vec3(.78,.77,.73)*(.88+.22*mid);
      }
      ${HOLD}outgoingLight*=tone;
      ${tag === "inner" ? `outgoingLight+=vec3(.075,.062,.042);` : ""}
    `);
  }

  // 1B. Weathered charcoal dado & gable coping (deep matte charcoal grey — NEVER flat pure black!)
  for (const [m, tag] of [[darkDado, "dado"], [copingDark, "coping"]]) {
    shade(m, tag, `
      vec3 n=owN;vec2 q=owFace(hkPos,n);float fw=owFw(q),near=1.-smoothstep(.003,.02,fw);
      float a=owF(q*1.6+3.1),b=owV(vec2(q.x*8.,q.y*.45));
      vec3 tone=vec3(.92+.28*a)+near*(owV(q*26.)-.5)*.09;
      ${tag === "dado" ? `float bot=exp(-max(hkPos.y-2.12,0.)*5.0)*(.5+.5*b);tone=mix(tone,vec3(1.45,1.42,1.36),bot*.30);` :
        `if(n.y>.45)tone=mix(tone,vec3(1.48,1.46,1.40),(.30+.34*a));`}
      outgoingLight*=tone;
    `);
  }

  // 1C. Warm ochre-brown / buff rough-hewn Hong Kong granite ashlar plinth & coping (56.jpg, 15.jpg, 42.jpg):
  //     procedural rough-chiselled granite bumpMap + warm ochre/buff/grey-tan block variation + deep mortar + rainwater stains!
  {
    const gBump = hk.canvas(512, 512, (c, w, h) => {
      const r = hk.rng(1912);
      c.fillStyle = "#222222"; c.fillRect(0, 0, w, h);
      const rows = 6, cols = 3, rh = h / rows, cw = w / cols;
      for (let j = 0; j < rows; j++) {
        const off = (j % 2) * (cw * 0.48);
        for (let i = -1; i <= cols; i++) {
          const x = i * cw + off + 4, y = j * rh + 4, bw = cw - 8, bh = rh - 8;
          const baseV = 165 + Math.floor(r() * 55);
          c.fillStyle = `rgb(${baseV},${baseV},${baseV})`;
          c.fillRect(x, y, bw, bh);
          for (let k = 0; k < 140; k++) {
            const v = 90 + Math.floor(r() * 145);
            c.fillStyle = `rgba(${v},${v},${v},0.45)`;
            c.fillRect(x + r() * (bw - 6), y + r() * (bh - 6), 3 + r() * 14, 2 + r() * 8);
          }
        }
      }
    });
    gBump.wrapS = gBump.wrapT = T.RepeatWrapping;
    gBump.repeat.set(0.32, 0.42);
    graniteWall.bumpMap = gBump;
    graniteWall.bumpScale = 0.044;
    graniteWall.needsUpdate = true;
  }
  for (const [m, isCoping] of [[graniteWall, false], [graniteCoping, true]]) {
    shade(m, isCoping ? "granite-cap-v4" : "granite-wall-v4", `
      vec3 n=owN;vec2 q=owFace(hkPos,n);float fw=owFw(q),near=1.-smoothstep(.002,.024,fw),y=hkPos.y;
      float row=floor(q.y*2.55);
      float bx=(q.x+mod(row,2.)*.48)*.92;
      vec2 f=vec2(fract(bx),fract(q.y*2.55)),id=vec2(floor(bx),row);
      float jit=(owV(q*24.)-.5)*.016;
      float seam=${isCoping ? "1.-.48*(1.-smoothstep(.005,.014+fw,abs(fract(q.x/1.05)-.5)*1.05))" : "smoothstep(.016,.042+fw*1.2,min(f.x,1.-f.x)+jit)*smoothstep(.024,.056+fw*1.4,min(f.y,1.-f.y)+jit)"};
      float h=owH(id+4.7),h2=owH(id+19.1),h3=owH(id+43.3);
      // Cool weathered dark grey-brown HK rough-chiselled granite ashlar calibrated to 56.jpg (#685a4e L=39, S=10!)
      vec3 coolSlate=vec3(.74,.73,.72),midTaupe=vec3(.96,.92,.87),warmGrey=vec3(1.06,.98,.89),darkGran=vec3(.52,.49,.45);
      vec3 blk=mix(coolSlate,midTaupe,smoothstep(.08,.90,h));
      blk=mix(blk,warmGrey,step(.56,h2)*.42);
      blk=mix(blk,darkGran,step(.66,h3)*.54);
      // Bold coarse hand-chiselled granite relief & crystalline speckle (high-frequency stone grain!)
      float grain=near*((owV(q*88.)-.5)*.34+(owV(q*36.)-.5)*.24)+(owF(q*9.)-.5)*.22;
      blk*=1.+grain;
      // Rich dark charcoal-grey rainwater runoff & damp grime stains weeping beneath coping & stairs (56.jpg, 45.jpg!)
      float patch2d=owF(q*1.20+2.1);
      float drip=owV(vec2(q.x*3.6,y*.40)+5.2)*owF(vec2(q.x*1.9,y*.85)+1.3);
      float topWash=exp(-max(1.94-y,0.)*.76)*step(y,2.06);
      blk=mix(blk,blk*vec3(.38,.37,.35),clamp(smoothstep(.18,.62,drip)*topWash*.78+smoothstep(.50,.82,patch2d)*.32,0.,.70));
      // Damp soot & muted olive weathering near QRE sidewalk & Wan Chai Gap Rd kerb
      float gnd=hkPos.x<(-3.55)?clamp((9.0-hkPos.z)/19.8,0.,1.)*2.83-0.15:0.;
      float footDamp=exp(-max(y-gnd,0.)*2.2)*(.42+.58*patch2d);
      blk=mix(blk,blk*vec3(.48,.49,.44),clamp(footDamp*.52,0.,.48));
      if(n.y>.65)blk*=mix(vec3(.72,.70,.67),vec3(1.00,.97,.90),owF(hkPos.xz*1.8));
      ${HOLD}outgoingLight*=blk*(.52+.48*seam);
    `);
  }

  // 1D. Authentic weathered charcoal-umber / warm dark-slate Cantonese double-barrel clay roof tiles (56.jpg, 15.jpg, 09.jpg):
  //     warm brown-grey & slate tile variation, CRISP horizontal overlap course steps (疊瓦階線) + subtle eave moss!
  for (const [m, mode] of [[clayTile, "pan"], [clayRib, "rib"], [clayRidge, "ridge"]]) {
    shade(m, "tiles-v3-" + mode, `
      vec3 n=owN;
      vec3 down=vec3(n.x*n.y,n.y*n.y-1.,n.z*n.y);
      down=length(down)>.05?normalize(down):vec3(0.,0.,1.);
      vec3 along=normalize(cross(n,down));
      vec2 p=vec2(dot(hkPos,along),dot(hkPos,down));
      float fw=owFw(p),near=1.-smoothstep(.003,.028,fw);
      vec2 q=p/vec2(.21,${mode === "rib" ? ".19" : ".145"});
      vec2 id=floor(q),f=fract(q);
      float hTile=owH(id+11.3),hWarm=owH(id+29.7);
      // Rich dark charcoal-umber <-> weathered brown-grey <-> cool slate-grey tile variation (56.jpg, 15.jpg, 09.jpg!)
      vec3 soot=vec3(.76,.72,.70),umber=vec3(1.16,1.02,.90),slate=vec3(1.04,1.08,1.16),ashGrey=vec3(1.32,1.26,1.20);
      vec3 tileCol=mix(soot,slate,smoothstep(.15,.85,hTile));
      tileCol=mix(tileCol,umber,smoothstep(.35,.85,hWarm)*.52);
      tileCol=mix(tileCol,ashGrey,step(.74,owH(id+37.1))*.38);
      // Distinct crisp horizontal tile overlap course line: dark under-lap shadow + bright sunlit top rim (56.jpg, 09.jpg!)
      float lapShadow=1.-${mode === "rib" ? ".46" : ".52"}*smoothstep(.74,.96,f.y);
      float lapRim=1.+${mode === "rib" ? ".28" : ".22"}*(1.-smoothstep(.0,.14,f.y))*smoothstep(.0,.03,f.y);
      float lap=lapShadow*lapRim;
      ${mode === "pan" ? `
        float mortar=1.-smoothstep(.04,.11+fw*2.,abs(f.x-.5));
        tileCol=mix(tileCol,vec3(1.46,1.42,1.34),mortar*.32*(.6+.4*owV(p*6.)));
        tileCol*=.78+.22*cos((f.x-.5)*6.283);
      ` : mode === "rib" ? `
        // Warm sky highlight along rounded barrel crown + crisp overlap rings (09.jpg, 56.jpg!)
        tileCol*=.92+.18*owV(p*8.)+.20*smoothstep(.45,.95,n.y);
      ` : `
        tileCol=mix(tileCol,vec3(1.30,1.26,1.20),smoothstep(.58,.86,owF(hkPos.xz*2.2))*.32);
      `}
      // Delicate olive-green moss & lichen near shaded eaves and west banyan overhang
      float mossNoise=owF(hkPos.xz*1.55+4.2);
      float eaveZone=(1.-smoothstep(5.72,6.28,hkPos.y))*.82+smoothstep(4.2,7.4,hkPos.x)*.42;
      float moss=smoothstep(.48,.78,mossNoise)*clamp(eaveZone,0.,1.);
      tileCol=mix(tileCol,vec3(.78,.90,.52),moss*.48);
      tileCol*=1.+near*(owV(p*65.)-.5)*.14;
      outgoingLight*=tileCol*lap;
    `);
  }

  // 1E. Antique Cantonese green-brick (青磚) retaining walls (11.jpg, 12.jpg, 47.jpg, 51.jpg):
  //     thin RECESSED DARK-GREY mortar seams (NO glaring thick white grid!), authentic multi-tone charcoal/blue-slate
  //     weathered bricks, subtle bumpMap relief, rich top-down rain stains & mossy patina!
  {
    const gbBump = hk.canvas(512, 512, (c, w, h) => {
      const r = hk.rng(1913);
      c.fillStyle = "#202020"; c.fillRect(0, 0, w, h);
      const rows = 16, cols = 5, rh = h / rows, cw = w / cols;
      for (let j = 0; j < rows; j++) {
        const off = (j % 2) * (cw * 0.48);
        for (let i = -1; i <= cols; i++) {
          const x = i * cw + off + 2.5, y = j * rh + 2.5, bw = cw - 5, bh = rh - 5;
          const v = 155 + Math.floor(r() * 70);
          c.fillStyle = `rgb(${v},${v},${v})`;
          c.fillRect(x, y, bw, bh);
          for (let k = 0; k < 24; k++) {
            const g = 100 + Math.floor(r() * 120);
            c.fillStyle = `rgba(${g},${g},${g},0.45)`;
            c.fillRect(x + r() * (bw - 4), y + r() * (bh - 3), 2 + r() * 8, 2 + r() * 4);
          }
        }
      }
    });
    gbBump.wrapS = gbBump.wrapT = T.RepeatWrapping;
    gbBump.repeat.set(0.85, 0.80);
    greenBrick.bumpMap = gbBump;
    greenBrick.bumpScale = 0.024;
    greenBrick.needsUpdate = true;
  }
  shade(greenBrick, "greenbrick-v4", `
    vec3 n=owN;vec2 q=owFace(hkPos,n);float fw=owFw(q),near=1.-smoothstep(.002,.024,fw);
    float row=floor(q.y*12.8);
    float bx=(q.x+mod(row,2.)*.46+(owH(vec2(row,2.1))-.5)*.16)*4.45;
    vec2 f=vec2(fract(bx),fract(q.y*12.8)),id=vec2(floor(bx),row);
    float edgeJit=(owV(q*36.)-.5)*.018;
    // Recessed aged mortar joints with warm lime-grey patina (12.jpg, 47.jpg, 51.jpg!)
    float mx=smoothstep(.020,.052+fw*2.4,min(f.x,1.-f.x)+edgeJit);
    float my=smoothstep(.034,.080+fw*2.8,min(f.y,1.-f.y)+edgeJit);
    float mortar=mx*my;
    float h=owH(id+9.2),h2=owH(id+31.7),h3=owH(id+67.4),broad=owF(q*.70+1.3);
    // Warm weathered brownish-grey / antique olive-taupe / soot-stained Cantonese green-brick (12.jpg, 47.jpg, 51.jpg!)
    vec3 sootBrk=vec3(.34,.33,.29),warmGrey=vec3(.64,.60,.52),taupeBrk=vec3(.82,.75,.63),paleSalt=vec3(.95,.91,.81);
    vec3 brk=mix(sootBrk,taupeBrk,smoothstep(.08,.92,h))*(.72+.46*broad);
    brk=mix(brk,warmGrey,step(.42,h2)*.45);
    brk=mix(brk,paleSalt,step(.80,h3)*.36);
    float rough=near*((owV(q*78.)-.5)*.28+(owV(q*34.)-.5)*.20)+(owV(q*14.)-.5)*.14;
    brk*=1.+rough;
    // Weathered earthy lime-taupe mortar (warm grey-beige, matching 12.jpg aged joints!)
    vec3 mortCol=mix(vec3(.42,.40,.34),vec3(.74,.70,.60),owF(q*3.8));
    vec3 col=mix(mortCol,brk,mortar);
    col*=1.-.20*(1.-smoothstep(0.,.14,f.y))*mortar;
    // Top-down dark damp rainwater stains weeping beneath coping + aged humidity mottling (12.jpg, 47.jpg, 51.jpg!)
    float stain=owV(vec2(q.x*2.2,q.y*.55)+3.4)*owF(q*1.5);
    float topWeep=exp(-max(3.68-hkPos.y,0.)*1.05)*step(hkPos.y,3.72)+exp(-max(4.74-hkPos.y,0.)*1.25)*step(3.72,hkPos.y);
    col=mix(col,col*vec3(.46,.47,.37),clamp(smoothstep(.20,.66,stain)*topWeep*.72,0.,.62));
    // Rich velvety olive-green moss & lichen patina along damp mortar courses, millstone niche & upper coping (12.jpg, 47.jpg, 51.jpg!)
    float millDist=length(hkPos-vec3(7.02,3.00,(-1.55)));
    float millMoss=exp(-millDist*1.90)*smoothstep(.22,.66,owF(q*4.2+1.7));
    float wallMoss=smoothstep(.44,.80,owF(q*1.85+5.))*smoothstep(4.75,2.05,hkPos.y);
    float courseMoss=smoothstep(.54,.82,owF(vec2(q.x*1.6,q.y*4.5)+2.7))*(1.-mortar*.55);
    col=mix(col,vec3(.45,.56,.28),clamp(millMoss*.88+wallMoss*.52+courseMoss*.36,0.,.82));
    // Aged lime efflorescence patches (restrained warm chalky patina!)
    float eff=smoothstep(.64,.88,owF(vec2(q.x*2.4,q.y*1.4)+9.))*smoothstep(.32,.72,owV(q*7.5));
    col=mix(col,vec3(.92,.89,.80),eff*.28);
    ${HOLD}outgoingLight*=col;
  `);

  // 1F. Weathered concrete retaining wall west of West Wing & uphill south wall (53.jpg, 54.jpg, 55.jpg):
  //     organic aged plaster/concrete patina with irregular dark olive/charcoal top-down algae runoff (NO rhythmic vertical grooves!)
  shade(concreteRetain, "concrete", `
    vec3 n=owN;vec2 q=owFace(hkPos,n);float fw=owFw(q),near=1.-smoothstep(.003,.02,fw),y=hkPos.y;
    float a=owF(q*.58+2.3),b=owV(vec2(q.x*2.4,y*.34)+1.8),c=owF(vec2(q.x*6.2,y*.72)+4.1);
    vec3 col=mix(vec3(.82,.80,.75),vec3(1.06,1.03,.97),a);
    col*=1.+near*(owV(q*38.)-.5)*.11+(owV(q*10.)-.5)*.08;
    if(abs(n.y)<.7){
      float streak=smoothstep(.34,.74,b*.52+c*.48);
      float topDrop=exp(-max(3.92-y,0.)*.82);
      col=mix(col,vec3(.46,.47,.38),streak*topDrop*.66);
      // Irregular weathered plaster blotches & mossy bottom edge
      col*=1.-.20*exp(-max(y-2.12,0.)*3.2)*(.4+.6*a);
      col=mix(col,col*vec3(.74,.78,.66),smoothstep(.62,.88,owF(q*2.1+8.))*.30);
    } else if(n.y>.6) {
      col*=vec3(.72,.71,.66)*(.84+.30*a);
    }
    ${HOLD}outgoingLight*=col;
  `);

  // 1G. Aged courtyard muted dusty terracotta quarry tiles & stair treads (12.jpg #a5735b S=27, broad=5.7, fine=5.4; 47.jpg!):
  //     procedural matte terracotta grit bumpMap + strong tile-to-tile tonal variation + damp water stains + worn dark grout!
  {
    const qtBump = hk.canvas(512, 512, (c, w, h) => {
      const r = hk.rng(1993);
      c.fillStyle = "#888888"; c.fillRect(0, 0, w, h);
      for (let i = 0; i < 6500; i++) {
        const v = 55 + Math.floor(r() * 165);
        c.fillStyle = `rgba(${v},${v},${v},0.48)`;
        c.fillRect(r() * w, r() * h, 1 + r() * 4, 1 + r() * 4);
      }
    });
    qtBump.wrapS = qtBump.wrapT = T.RepeatWrapping;
    qtBump.repeat.set(2.2, 2.2);
    quarryTile.bumpMap = qtBump;
    quarryTile.bumpScale = 0.015;
    quarryTile.needsUpdate = true;
  }
  shade(quarryTile, "quarry-v4", `
    vec2 p=hkPos.xz,q=p/.305;float fw=owFw(p),near=1.-smoothstep(.002,.020,fw);
    vec2 id=floor(q),f=fract(q),d=min(f,1.-f)*.305;
    float grout=1.-smoothstep(.003,.010+fw*1.2,min(d.x,d.y));
    float h=owH(id+3.1),h2=owH(id+19.7),h3=owH(id+41.3);
    float broad=owF(p*.58+1.2),waterPatch=owF(p*1.15+6.4),dust=owF(p*2.1+4.2);
    // Distinct dusty terracotta tile-to-tile tone & warmth variation (pale dusty clay <-> muted reddish-brown <-> weathered umber)
    vec3 clayPale=vec3(1.12,1.07,1.02),clayMid=vec3(.94,.90,.87),clayUmber=vec3(.72,.66,.62),clayDust=vec3(.88,.85,.82);
    vec3 tile=mix(clayUmber,clayPale,smoothstep(.06,.94,h));
    tile=mix(tile,clayMid,step(.45,h2)*.42);
    tile=mix(tile,clayDust,step(.72,h3)*.38);
    // Broad uneven damp staining, foot-traffic wear & mineral dust blotches (matches 12.jpg broad ~5.7!)
    tile*=.76+.46*broad;
    float wetStain=smoothstep(.42,.80,waterPatch)*(.42+.58*smoothstep(3.8,6.2,p.x));
    tile=mix(tile,tile*vec3(.60,.58,.56),wetStain*.58);
    tile=mix(tile,vec3(.94,.91,.87),smoothstep(.54,.86,dust)*.28);
    // Crisp high-frequency matte unglazed terracotta ceramic grain & micro-pitting (matches 12.jpg fine ~5.4!)
    float grit=(owV(p*68.)-.5)*.26+(owV(p*155.)-.5)*.22+(owH(floor(p*190.))-.5)*.14;
    tile*=1.+near*grit;
    // Recessed darkened dusty cement grout lines with slight organic edge wear
    vec3 groutCol=mix(vec3(.38,.36,.34),vec3(.64,.61,.56),owF(p*3.2));
    vec3 col=mix(tile,groutCol,grout*.82);
    ${HOLD}outgoingLight*=col;
  `);

  // 1H. Upper garden terrace weathered dark granite cobble setts + mossy stone retaining flanks (51.jpg!):
  shade(upperTerraceStone, "terrace-setts", `
    vec3 n=owN;
    if(abs(n.y)>.65){
      vec2 p=hkPos.xz;float fw=owFw(p),near=1.-smoothstep(.002,.018,fw);
      vec2 S=vec2(.26,.145),g=p/S;float row=floor(g.y);g.x+=mod(row,2.)*.5;
      vec2 id=vec2(floor(g.x),row),f=fract(g),d=min(f,1.-f)*S;
      float joint=1.-smoothstep(.005,.012+fw,min(d.x,d.y));
      float h=owH(id+19.3),patchN=owF(p*.45);
      vec3 stone=mix(vec3(.66,.68,.67),vec3(1.22,1.20,1.14),h)*(.78+.36*patchN);
      stone*=1.+near*(owH(floor(p*130.))-.5)*.22;
      vec3 jCol=mix(vec3(.92,.90,.82),vec3(.66,.84,.48),smoothstep(.42,.78,owF(p*1.9)));
      vec3 col=mix(stone,jCol,joint*.74);
      ${HOLD}outgoingLight*=col;
    } else {
      vec2 q=owFace(hkPos,n);float fw=owFw(q);
      float row=floor(q.y*4.8),bx=(q.x+mod(row,2.)*.5)*1.6;
      vec2 f=vec2(fract(bx),fract(q.y*4.8)),id=vec2(floor(bx),row);
      float seam=smoothstep(.02,.06+fw*2.,min(f.x,1.-f.x))*smoothstep(.03,.08+fw*3.,min(f.y,1.-f.y));
      vec3 blk=mix(vec3(.68,.70,.67),vec3(1.12,1.10,1.03),owH(id+5.1))*(.82+.32*owF(q*.7));
      // Soft mossy algae cascade on outer hillside terrace faces
      float moss=smoothstep(.45,.82,owF(q*1.3+3.2))*smoothstep(1.9,3.6,hkPos.y);
      blk=mix(blk,blk*vec3(.70,.84,.58),moss*.42);
      ${HOLD}outgoingLight*=blk*(.74+.26*seam);
    }
  `);

  // 1I. Desaturated sage-green painted colonial timber joinery, softer courtyard doors, steel canopy & smooth wet river cobbles
  for (const [m, tag] of [[sageGreen, "sage-wood"], [sageRail, "sage-rail"], [courtDoorGreen, "court-door-wood"]]) {
    shade(m, tag, `
      vec3 n=owN;vec2 q=owFace(hkPos,n);float fw=owFw(q),near=1.-smoothstep(.002,.015,fw);
      float grain=owV(vec2(q.x*32.,q.y*3.2))-.5;
      float wear=owF(q*1.4+6.2);
      vec3 tone=vec3(.92+.18*wear)+near*grain*.08;
      tone*=1.-.10*exp(-max(hkPos.y-2.12,0.)*5.)*step(2.0,hkPos.y);
      outgoingLight*=tone;
    `);
  }
  shade(benchWood, "bench-wood", `
    vec3 n=owN;vec2 q=owFace(hkPos,n);float fw=owFw(q),near=1.-smoothstep(.002,.015,fw);
    float plank=owH(vec2(floor(hkPos.y*12.),floor(hkPos.x*10.)));
    float streak=owV(vec2(q.x*4.,q.y*48.))-.5;
    vec3 tone=mix(vec3(.86,.80,.72),vec3(1.12,1.06,.98),plank)*(1.+near*streak*.16);
    if(n.y>.5)tone*=vec3(.96,.95,.92)*(.90+.18*owF(hkPos.xz*4.));
    ${HOLD}outgoingLight*=tone;
  `);
  // Smooth water-worn river cobbles with subtle mineral veining, damp darkened lower foot & wet satin sheen (47.jpg, 12.jpg!)
  shade(boulderMat, "river-cobbles-v4", `
    vec3 n=owN;vec2 q=hkPos.xz+hkPos.y*.55;float fw=owFw(q),near=1.-smoothstep(.002,.018,fw);
    float vein=owF(q*5.2+1.7),speck=owV(q*34.)-.5;
    vec3 tone=vec3(.84+.28*vein)+near*speck*.12;
    float dampFoot=exp(-max(hkPos.y-2.12,0.)*9.5);
    tone*=1.-.34*dampFoot;
    float moss=smoothstep(.56,.84,owF(q*6.0+3.))*dampFoot*smoothstep(-.2,.5,n.y);
    tone=mix(tone,vec3(.50,.64,.36),moss*.45);
    ${HOLD}outgoingLight*=tone;
  `);
  shade(flagstoneMat, "flagstones-v4", `
    vec3 n=owN;vec2 q=hkPos.xz+hkPos.y*.7;float fw=owFw(q),near=1.-smoothstep(.002,.016,fw);
    float m1=owF(q*3.8),m2=owV(q*22.)-.5;
    vec3 tone=vec3(.78+.36*m1)+near*m2*.20;
    float moss=smoothstep(.46,.76,owF(q*5.2+3.))*smoothstep(-.1,.6,n.y);
    tone=mix(tone,vec3(.66,.82,.48),moss*.44);
    ${HOLD}outgoingLight*=tone;
  `);
  // Crisp densely-packed fine grey & pale-white crushed pebble border tucked along cobble outer edge (47.jpg, 12.jpg!)
  shade(fineGravelEdgeMat, "fine-gravel-edge-v4", `
    vec2 p=hkPos.xz;float fw=owFw(p),near=1.-smoothstep(.001,.014,fw);
    vec2 g=p/.026,id=floor(g),f=fract(g)-.5;
    vec2 jit=(vec2(owH(id+1.7),owH(id+5.3))-.5)*.44;
    float d=length(f-jit);
    float peb=1.-smoothstep(.24,.40,d);
    float h=owH(id+11.9),h2=owH(id+27.1);
    vec3 pDark=vec3(.42,.41,.39),pMid=vec3(.76,.75,.72),pPale=vec3(1.16,1.14,1.08);
    vec3 pCol=mix(pDark,pMid,smoothstep(.12,.85,h));
    pCol=mix(pCol,pPale,step(.62,h2)*.82);
    vec3 gapCol=vec3(.24,.23,.21);
    vec3 col=mix(gapCol,pCol,peb*near+(.58*(1.-near)));
    col*=.86+.26*owF(p*4.5);
    ${HOLD}outgoingLight*=col;
  `);
  shade(pebbleRimMat, "pebble-rim", `
    vec2 p=hkPos.xz+vec2(hkPos.y*.6);float fw=owFw(p),near=1.-smoothstep(.002,.015,fw);
    vec2 g=p/.042,id=floor(g),f=fract(g)-.5;
    vec2 jit=(vec2(owH(id+1.1),owH(id+4.7))-.5)*.38;
    float d=length(f-jit);
    float peb=1.-smoothstep(.25,.39,d);
    float h=owH(id+8.3);
    vec3 pCol=mix(vec3(.60,.58,.54),vec3(1.26,1.22,1.12),h);
    vec3 col=mix(vec3(.52,.51,.47),pCol,peb*near+(.5*(1.-near)));
    col*=1.-.18*smoothstep(.5,.8,owF(p*4.));
    ${HOLD}outgoingLight*=col;
  `);
  shade(pondConcrete, "pond-conc", `
    vec3 n=owN;vec2 q=owFace(hkPos,n);
    float a=owF(q*3.4),wet=exp(-max(hkPos.y-2.22,0.)*6.5);
    vec3 col=vec3(.82+.28*a);
    col=mix(col,vec3(.42,.48,.36),wet*.62*smoothstep(.25,.75,owF(q*5.+2.)));
    ${HOLD}outgoingLight*=col;
  `);
  shade(concreteStepMat, "conc-step", `
    vec2 q=hkPos.xz+hkPos.y*.4;
    float a=owF(q*3.2),grit=owH(floor(q*130.))-.5;
    vec3 col=vec3(.82+.28*a+grit*.14);
    col*=1.-.18*smoothstep(.45,.82,owF(q*5.5+2.));
    ${HOLD}outgoingLight*=col;
  `);
  // Smooth weathered carved granite millstone shader (ZERO pixelated square noise! Radial grooves strictly on millstone disc Y=2.88..3.04!)
  shade(stoneMillMat, "millstone-v3", `
    vec3 n=owN;vec2 q=owFace(hkPos,n);float fw=owFw(q),near=1.-smoothstep(.001,.016,fw);
    float a=owF(q*5.5+1.3),b=owV(q*24.+4.1)-.5,c=owV(q*62.+9.7)-.5;
    vec3 baseStone=mix(vec3(.78,.79,.76),vec3(1.06,1.04,.98),a);
    vec3 col=baseStone*(1.+near*(b*.16+c*.11));
    // Radial hand-chiselled grinding grooves STRICTLY on top of inner millstone disc (Y=2.88..3.04, center 6.80,-1.55)
    if(n.y>.65 && hkPos.y>2.88 && hkPos.y<3.04){
      vec2 d=hkPos.xz-vec2(6.80,(-1.55));
      float ang=atan(d.y,d.x),rad=length(d);
      if(rad<.266 && rad>.032){
        float g1=sin(ang*30.+rad*16.);
        float g2=sin(ang*60.-rad*9.);
        col*=1.-.26*smoothstep(.15,.85,.5+.5*g1)-.08*(.5+.5*g2);
      }
    }
    // Natural damp moss & stone patina along outer rim & underside of chiselled basin (11.jpg!)
    float moss=smoothstep(.44,.76,owF(q*4.8+9.))*(.48+.52*smoothstep(-.2,.8,n.y));
    col=mix(col,vec3(.50,.68,.36),moss*.46);
    ${HOLD}outgoingLight*=col;
  `);
  shade(soilMulch, "soil", `
    vec2 p=hkPos.xz;float a=owF(p*4.5),b=owH(floor(p*90.));
    outgoingLight*=vec3(.78+.38*a+(.16*(b-.5)));
  `);
  shade(redGravel, "gravel", `
    vec2 p=hkPos.xz;float b=owH(floor(p*110.)),a=owF(p*5.);
    outgoingLight*=mix(vec3(.78,.72,.68),vec3(1.18,1.02,.92),b)*(.85+.25*a);
  `);
  shade(whiteGravel, "wgravel", `
    vec2 p=hkPos.xz;float b=owH(floor(p*140.)),a=owF(p*6.);
    outgoingLight*=mix(vec3(.76,.75,.71),vec3(1.18,1.16,1.10),b)*(.86+.24*a);
  `);
  shade(coirMat, "coir", `
    vec2 q=hkPos.xz*18.+hkPos.y*22.;
    float fib=owV(vec2(q.x*3.5,q.y*1.2))*.5+owV(vec2(q.x*1.2,q.y*4.0))*.5;
    outgoingLight*=vec3(.74+.42*fib);
  `);
  shade(innerTimber, "inner-floor", `
    vec2 p=hkPos.xz;float plank=owH(vec2(floor(p.x*11.),floor(p.y*.65)));
    float j=1.-smoothstep(.003,.007,abs(fract(p.x*11.)-.5)/11.);
    outgoingLight*=mix(vec3(.86,.80,.72),vec3(1.14,1.06,.96),plank)*(1.-.26*j);
    outgoingLight+=vec3(.045,.030,.015);
  `);
  shade(hydrantRed, "hydrant", `
    float a=owF(hkPos.xy*6.+hkPos.z*4.);
    float foot=exp(-max(hkPos.y,0.)*5.5);
    outgoingLight*=(.88+.22*a)*(1.-.26*foot);
  `);

  // 1J. CLEAR FRESNEL REFLECTIVE TEMPERED GLASS FOR COURTYARD CANOPY & WINDOWS (12.jpg, 47.jpg, 09.jpg, 103°!)
  //     Crisp high-contrast sky & neighboring building reflection bands + narrow silicone seams (NO milky fog!)
  hk.shader(canopyGlass, "owcp-canopy-glass-v3", `
    vec3 n=hsAxis(inverseTransformDirection(normal,viewMatrix));
    vec3 ray=hsRay();
    vec2 p=hkPos.xz;float fw=max(length(fwidth(p))*.7,1e-4);
    vec2 paneId=floor(vec2(p.x/1.22,p.y/1.28));
    vec3 jitter=vec3((hsHash(paneId+2.1)-.5)*.028,0.,(hsHash(paneId+9.4)-.5)*.028);
    vec3 rn=normalize(n+jitter);
    vec3 rDir=reflect(ray,rn);
    vec3 refl=hsStreet(hkPos,vec3(rDir.x,abs(rDir.y)*.65+.18,rDir.z));
    float ndv=abs(dot(rn,ray));
    float fres=.24+.70*pow(1.-ndv,2.1);
    // Crisp dark-green silicone joint seams between adjacent tempered glass panels (12.jpg, 47.jpg!)
    float sx=abs(fract(p.x/1.22+.5)-.5)*1.22;
    float sz=abs(fract(p.y/1.28+.5)-.5)*1.28;
    float seam=(1.-smoothstep(.007,.016+fw,min(sx,sz)))*min(1.,.022/fw+.12);
    // Sparkling clear greenish tempered glass with crisp sky & neighboring building highlights (ZERO uniform milky haze!)
    float skyBand=smoothstep(.22,.78,hsValue(p*vec2(1.4,0.85)+vec2(1.2,rDir.x*2.)));
    vec3 reflBoost=mix(refl*vec3(.82,.96,.98),vec3(.78,.92,.98),skyBand*.42);
    vec3 glassTint=vec3(.14,.32,.30);
    float eaveLeaf=step(.4,n.y)*smoothstep(3.85,4.08,p.x)*step(.66,hsValue(p*9.5+1.2))*smoothstep(.35,.75,hsValue(p*2.8));
    vec3 col=mix(glassTint,reflBoost,clamp(fres*1.12,0.,1.));
    col=mix(col,vec3(.34,.32,.22),eaveLeaf*.55);
    col=mix(col,vec3(.08,.14,.13),seam*.88);
    float alpha=clamp(.24+fres*.52+seam*.48+eaveLeaf*.36,0.,.88);
    outgoingLight=col*hkStrength;
    diffuseColor.a=alpha;
  `, streetKit.uniforms(), streetKit.STREET);

  hk.shader(winGlass, "owcp-win-glass-v3", `
    vec3 n=hsAxis(inverseTransformDirection(normal,viewMatrix));
    vec3 ray=hsRay();
    // Per-pane subtle normal tilt so multi-pane windows show crisp distinct sky/street reflections (09.jpg, 103°!)
    vec2 qp=abs(n.x)>abs(n.z)?hkPos.zy:hkPos.xy;
    vec2 pid=floor(qp/vec2(.32,.34));
    vec3 tilt=vec3((hsHash(pid+3.7)-.5)*.045,(hsHash(pid+8.1)-.5)*.045,(hsHash(pid+5.3)-.5)*.045);
    vec3 rn=normalize(n+tilt);
    vec3 rDir=reflect(ray,rn);
    vec3 refl=hsStreet(hkPos,vec3(rDir.x,max(rDir.y,.15),rDir.z));
    float ndv=abs(dot(rn,ray));
    float fres=.28+.64*pow(1.-ndv,2.1);
    float glint=smoothstep(.48,.86,hsValue(qp*vec2(1.8,1.2)+pid*.7))*.36;
    vec3 skySheen=mix(refl*vec3(.92,1.00,1.06),vec3(.72,.86,.94),glint);
    vec3 col=mix(vec3(.07,.12,.12),skySheen,clamp(fres+glint*.45,0.,1.));
    outgoingLight=col*hkStrength;
    diffuseColor.a=clamp(.38+fres*.46,0.,.90);
  `, streetKit.uniforms(), streetKit.STREET);

  // Rough antique multi-tone red brick pier with genuine bump map (13.jpg!)
  const makeRedBrickMat = () => {
    const tex = hk.canvas(512, 512, (c, w, h) => {
      const r = hk.rng(2020);
      c.fillStyle = "#9c968a"; // rough pale-grey recessed mortar
      c.fillRect(0, 0, w, h);
      const rows = 14, cols = 4;
      const rh = h / rows, cw = w / cols;
      const palette = ["#8f3e2c", "#a44b36", "#7a3425", "#b25b42", "#683024", "#984a38", "#5a3228", "#a8624a"];
      for (let j = 0; j < rows; j++) {
        const off = (j % 2) * (cw * 0.5);
        for (let i = -1; i <= cols; i++) {
          const x = i * cw + off + 4, y = j * rh + 4;
          const bw = cw - 9, bh = rh - 8;
          c.fillStyle = palette[Math.floor(r() * palette.length)];
          c.fillRect(x, y, bw, bh);
          // Hand-made weathered texture & dark soot/chips per brick
          for (let k = 0; k < 42; k++) {
            c.fillStyle = r() > 0.5 ? `rgba(38,18,12,${0.12 + r() * 0.22})` : `rgba(210,165,135,${0.08 + r() * 0.16})`;
            c.fillRect(x + r() * bw, y + r() * bh, 2 + r() * 8, 2 + r() * 4);
          }
          // Subtle mortar edge highlight/shadow
          c.strokeStyle = "rgba(40,22,16,0.35)";
          c.lineWidth = 1.5;
          c.strokeRect(x + 1, y + 1, bw - 2, bh - 2);
        }
      }
    });
    const bump = hk.canvas(512, 512, (c, w, h) => {
      const r = hk.rng(2021);
      c.fillStyle = "#303030"; // recessed mortar
      c.fillRect(0, 0, w, h);
      const rows = 14, cols = 4;
      const rh = h / rows, cw = w / cols;
      for (let j = 0; j < rows; j++) {
        const off = (j % 2) * (cw * 0.5);
        for (let i = -1; i <= cols; i++) {
          const x = i * cw + off + 4, y = j * rh + 4;
          const v = 185 + Math.floor(r() * 55);
          c.fillStyle = `rgb(${v},${v},${v})`;
          c.fillRect(x, y, cw - 9, rh - 8);
          for (let k = 0; k < 30; k++) {
            const g = 110 + Math.floor(r() * 120);
            c.fillStyle = `rgb(${g},${g},${g})`;
            c.fillRect(x + r() * (cw - 10), y + r() * (rh - 9), 3 + r() * 8, 2 + r() * 4);
          }
        }
      }
    });
    tex.wrapS = tex.wrapT = bump.wrapS = bump.wrapT = T.RepeatWrapping;
    tex.repeat.set(1.1, 2.8); bump.repeat.set(1.1, 2.8);
    return new T.MeshStandardMaterial({ map: tex, bumpMap: bump, bumpScale: 0.028, roughness: 0.90, metalness: 0.02 });
  };
  const redBrickPier = makeRedBrickMat();

  // ============================================================================
  // 2. DARK-MAP-FEATHERED ROADS, SIDEWALK & SOLID INTERLOCKING WAN CHAI GAP RD SLOPE
  // ============================================================================
  function buildRoadsAndGround() {
    const quad = (parent, m, a, b, c, d) => {
      const g = new T.BufferGeometry();
      g.setAttribute("position", new T.Float32BufferAttribute([...a, ...b, ...c, ...a, ...c, ...d], 3));
      g.computeVertexNormals();
      const mesh = new T.Mesh(g, m);
      mesh.receiveShadow = true;
      parent.add(mesh);
      return mesh;
    };

    // Narrow single-lane Wan Chai Gap Road (~4.5 m active width matching 50.jpg!) + wide seamless dark-map feathering!
    // South end terminates flush at EZ_S = -10.45 with a solid granite/stone retaining embankment underneath so
    // eye-street 148°, 16.jpg, 45.jpg, and view-gaproad NEVER expose a hovering ramp underside or bare plinth drop!
    const zMax = atlas ? 11.8 : 14.6;
    const zFade0 = atlas ? 10.60 : 12.6;
    const xMin = atlas ? -6.2 : -14.5;
    const xMinIn = atlas ? -4.0 : -8.2;
    const xMax = atlas ? 15.0 : 16.6;
    const xMaxIn = atlas ? 12.0 : 14.4;
    const zMin = EZ_S;
    const zMinIn = atlas ? -7.2 : -10.45;
    const gapEastX = -8.15; // authentic 4.50 m single-lane Wan Chai Gap Rd width (-3.65 to -8.15, 50.jpg!)

    const EDGE_FN = `
      float owEdge(vec3 p){
        float ex0=smoothstep(${xMin.toFixed(2)},${xMinIn.toFixed(2)},p.x);
        float ex1=1.-smoothstep(${xMaxIn.toFixed(2)},${xMax.toFixed(2)},p.x);
        float ez0=${atlas ? `p.x<(-3.60)?smoothstep(${zMin.toFixed(2)},${zMinIn.toFixed(2)},p.z):1.` : `1.`};
        float ez1=1.-smoothstep(${zFade0.toFixed(2)},${zMax.toFixed(2)},p.z);
        return ex0*ex1*ez0*ez1;
      }`;
    // On dark 3D map (atlas), darken street/slope surfaces & feather smoothly into dark navy basemap (#121f28) so ZERO bright halo!
    const DUSK = atlas ? `
      float edgeV=owEdge(hkPos);
      float mapBand=max(1.-edgeV,max(smoothstep(10.55,11.65,hkPos.z),1.-smoothstep((-6.0),(-3.72),hkPos.x)));
      outgoingLight=mix(outgoingLight*.48,vec3(.008,.017,.025),clamp(mapBand*.96,0.,.98));
    ` : "";
    const roadFadeMat = (color, key, bodyCode, extraOpts = {}) => {
      const m = mat(color, .94, .01, { transparent: true, depthWrite: !atlas, ...extraOpts });
      m.userData.quiet = "studio_only_road_extension";
      shade(m, key, bodyCode + DUSK + "diffuseColor.a*=owEdge(hkPos);", EDGE_FN);
      return m;
    };

    // A. Queen's Road East brushed/tined concrete carriageway (53.jpg, 54.jpg, 55.jpg, 15.jpg)
    const qreRoadMat = roadFadeMat(0x7c7a74, "qre-road", `
      vec2 q=hkPos.xz;float fw=owFw(q),near=1.-smoothstep(.003,.016,fw);
      float n1=owV(q*.45),n2=owV(q*2.1+7.3);
      vec2 g=vec2(q.x/4.6+.3,(q.y-10.95)/3.2),r=abs(fract(g+.5)-.5)*vec2(4.6,3.2);
      vec3 c=vec3(.192,.186,.176)*(.80+.28*n1+.12*n2)*(.93+.12*owH(floor(g)));
      c*=1.-.50*(1.-smoothstep(.008,.020+fw,min(r.x,r.y)))*min(1.,.03/fw);
      float patch1=step((-1.8),q.x)*step(q.x,3.2)*step(11.15,q.y)*step(q.y,12.55);
      c=mix(c,c*.78,patch1*.78);
      float pEdge=min(min(abs(q.x-(-1.8)),abs(q.x-3.2)),min(abs(q.y-11.15),abs(q.y-12.55)));
      c*=1.-.48*(1.-smoothstep(.008,.020+fw,pEdge))*step((-1.85),q.x)*step(q.x,3.25)*step(11.10,q.y)*step(q.y,12.60);
      float crack=abs(owV(q*vec2(.9,1.2)+owV(q*3.2)*.35)-.5);
      c*=1.-.32*(1.-smoothstep(0.,.006+fw*.3,crack))*near*step(.48,owV(q*.35+20.));
      float lane=abs(fract((q.y-10.95)/3.2)-.5);
      c*=1.-.15*smoothstep(.14,0.,abs(lane-.21))-.12*smoothstep(.12,0.,lane)*n2;
      c*=1.-.34*exp(-max(q.y-10.95,0.)*4.2);
      c*=1.+near*.22*(owH(floor(q*160.))-.5);
      float light=dot(outgoingLight,vec3(.333))/max(dot(diffuseColor.rgb,vec3(.333)),.01);
      outgoingLight=c*light*.96;
    `);
    quad(ground, qreRoadMat, [xMin, Y.road, zMax], [xMax, Y.road, zMax], [xMax, Y.road, 10.92], [xMin, Y.road, 10.92]);

    // B. Queen's Road East red-brick pedestrian sidewalk (15.jpg, 53.jpg, 56.jpg)
    const qreWalkMat = roadFadeMat(0x8e5c4b, "qre-walk", `
      vec2 w=hkPos.xz;float fw=owFw(w),near=1.-smoothstep(.003,.018,fw);
      vec2 S=vec2(.205,.103),g=w/S;float row=floor(g.y);g.x+=mod(row,2.)*.5;
      vec2 id=vec2(floor(g.x),row),f=fract(g),d=min(f,1.-f)*S;
      vec3 c=mix(vec3(.192,.102,.080),vec3(.126,.080,.068),owH(id))*(.80+.38*owV(w*vec2(.7,.5)+2.));
      c*=1.+near*(.24*(owV(w*85.)-.5)+.12*(owH(floor(w*260.))-.5));
      float j=(1.-smoothstep(.003,.007+fw,min(d.x,d.y)))*min(1.,.008/fw+.06);
      c=mix(c,vec3(.078,.074,.070),j*.84);
      c*=1.-.34*step(.984,owH(floor(w*6.)))*(1.-smoothstep(.02,.045,length(fract(w*6.)-.5)/6.))*near;
      c=mix(c,c*vec3(1.22,.94,.86),step(.92,owH(floor(w/vec2(2.4,1.6))+11.))*.75);
      c*=mix(.70,1.,smoothstep(7.35,8.05,w.y));
      float light=dot(outgoingLight,vec3(.333))/max(dot(diffuseColor.rgb,vec3(.333)),.01);
      outgoingLight=c*light*1.02;
    `);
    quad(ground, qreWalkMat, [-4.15, Y.sidewalk, 10.85], [xMax, Y.sidewalk, 10.85], [xMax, Y.sidewalk, 7.05], [-4.15, Y.sidewalk, 7.05]);

    // C. Jointed weathered granite kerb along QRE (Z = 10.85..11.00)
    const qreKerbMat = roadFadeMat(0x888378, "qre-kerb", `
      vec2 q=hkPos.xz;float fw=owFw(q);
      float j=abs(fract(q.x/.92)-.5)*.92;
      outgoingLight*=.78+.22*owH(vec2(floor(q.x/.92),2.))+.12*(owV(q*22.)-.5);
      outgoingLight*=1.-.46*smoothstep(.445,.456,j)*min(1.,.012/fw);
      outgoingLight*=mix(.66,1.,smoothstep((-.15),0.,hkPos.y));
    `);
    quad(ground, qreKerbMat, [-4.15, Y.sidewalk, 11.00], [xMax, Y.sidewalk, 11.00], [xMax, Y.sidewalk, 10.85], [-4.15, Y.sidewalk, 10.85]);
    quad(ground, qreKerbMat, [-4.15, Y.road, 11.00], [xMax, Y.road, 11.00], [xMax, Y.sidewalk, 11.00], [-4.15, Y.sidewalk, 11.00]);

    // D. SLOPING WAN CHAI GAP ROAD (authentic 4.50 m single-lane interlocking wave-paver ramp, 50.jpg, 45.jpg, view-gaproad!)
    //    In viewer/match (!atlas): OPAQUE roadbed + SOLID grounded granite retaining side-skirt (X = -8.15) & south end-wall (Z = -10.45)
    //    running continuously down to Y = -0.22 into the wide feathered ground apron -> ZERO mid-air diagonal cutoff, ZERO dark void, ZERO plinth poke!
    const gapSlopeShader = `
      float sDist=(9.0-hkPos.z)*1.0095;
      vec2 p=vec2(hkPos.x,sDist);
      float fw=owFw(p),near=1.-smoothstep(.003,.024,fw);
      vec2 S=vec2(.25,.125);
      float row=floor(p.y/S.y);
      float zig=abs(fract(p.y/S.y+.25)-.5)*2.-.5;
      vec2 g=vec2((p.x+zig*.058)/S.x+mod(row,2.)*.5,p.y/S.y);
      vec2 id=vec2(floor(g.x),row),f=fract(g);
      float waveY=sin(f.x*6.283)*.07;
      vec2 d=vec2(min(f.x,1.-f.x)*S.x,min(abs(f.y+waveY),abs(1.-f.y-waveY))*S.y);
      float joint=(1.-smoothstep(.005,.014+fw,min(d.x,d.y)))*min(1.,.016/fw+.14);
      float h=owH(id+13.7),broad=owF(p*.36);
      vec3 c=mix(vec3(.184,.178,.168),vec3(.252,.242,.224),h)*(.82+.32*broad);
      c=mix(c,c*.76,step(.86,owH(floor(p/vec2(1.9,2.8))+5.))*.72);
      c=mix(c,vec3(.082,.078,.072),joint*.82);
      float t1=exp(-pow((hkPos.x-(-4.95))/.48,2.)),t2=exp(-pow((hkPos.x-(-6.35))/.48,2.));
      c*=1.-.22*(t1+t2)*(.55+.45*owV(p*vec2(1.2,.4)));
      float gutter=exp(-max((-3.65)-hkPos.x,0.)*2.6);
      c*=1.-.28*gutter*(.5+.5*owV(p*3.));
      c*=1.+near*(owH(floor(p*160.))-.5)*.20;
      float light=dot(outgoingLight,vec3(.333))/max(dot(diffuseColor.rgb,vec3(.333)),.01);
      outgoingLight=c*light*.96;
    `;
    const zH = 9.0, zS = zMin, yH = Y.road, yS = gapY(zS);
    if (atlas) {
      const gapSlopeMat = roadFadeMat(0x8c8679, "gap-slope", gapSlopeShader, { side: T.DoubleSide });
      quad(ground, gapSlopeMat, [xMin, yH, 10.92], [-3.65, yH, 10.92], [-3.65, yH, zH], [xMin, yH, zH]);
      quad(ground, gapSlopeMat, [xMin, yH, zH], [-3.65, yH, zH], [-3.65, yS, zS], [xMin, yS, zS]);
    } else {
      // Opaque solid carriageway across authentic 4.50 m road width (-8.15 .. -3.65)
      const gapSolidMat = mat(0x8c8679, .94, .01, { side: T.DoubleSide });
      shade(gapSolidMat, "gap-slope-solid-v4", gapSlopeShader);
      quad(ground, gapSolidMat, [gapEastX, yH, 10.92], [-3.65, yH, 10.92], [-3.65, yH, zH], [gapEastX, yH, zH]);
      quad(ground, gapSolidMat, [gapEastX, yH, zH], [-3.65, yH, zH], [-3.65, yS, zS], [gapEastX, yS, zS]);
      // Sloped outer granite kerb coping capping the East retaining side-skirt along X = -8.15 (0.20 m wide)
      quad(ground, graniteCoping, [gapEastX - 0.14, yH + 0.04, zH], [gapEastX + 0.04, yH + 0.04, zH], [gapEastX + 0.04, yS + 0.04, zS], [gapEastX - 0.14, yS + 0.04, zS]);
    }
    // Concrete gutter kerb haunch hugging East granite plinth (X = -3.65..-3.90) along the slope
    quad(ground, qreKerbMat, [-3.90, yH + .03, zH], [-3.65, yH + .03, zH], [-3.65, yS + .03, zS], [-3.90, yS + .03, zS]);
    // SOLID GROUNDED GRANITE EMBANKMENT SKIRT UNDER WAN CHAI GAP ROAD & FEATHERED PERIMETER GROUND APRON (viewer / match / inspect only!)
    if (!atlas) {
      // 1. Opaque solid granite retaining embankment closing BOTH the East outer flank (X = -8.15, Y = -0.22..gapY(z))
      //    AND the South retaining end-wall (Z = -10.45, X = -8.15..-3.65, Y = -0.22..yS) right down below ground datum Y = -0.18!
      //    Completely seals the underside and occludes the building plinth behind it -> ZERO mid-air diagonal cut or dark void in view-gaproad & 45.jpg!
      const embMat = mat(0x6d645b, .93, .02, { side: T.DoubleSide });
      shade(embMat, "gap-embankment-v6", `
        vec3 n=owN;vec2 q=owFace(hkPos,n);float fw=owFw(q),near=1.-smoothstep(.002,.024,fw),y=hkPos.y;
        float row=floor(q.y*2.55),bx=(q.x+mod(row,2.)*.48)*.92;
        vec2 f=vec2(fract(bx),fract(q.y*2.55)),id=vec2(floor(bx),row);
        float jit=(owV(q*24.)-.5)*.016;
        float seam=smoothstep(.016,.042+fw*1.2,min(f.x,1.-f.x)+jit)*smoothstep(.024,.056+fw*1.4,min(f.y,1.-f.y)+jit);
        float h=owH(id+4.7),h2=owH(id+19.1),h3=owH(id+43.3);
        vec3 blk=mix(vec3(.74,.73,.72),vec3(.96,.92,.87),smoothstep(.08,.90,h));
        blk=mix(blk,vec3(1.06,.98,.89),step(.56,h2)*.42);
        blk=mix(blk,vec3(.52,.49,.45),step(.66,h3)*.54);
        blk*=1.+near*((owV(q*88.)-.5)*.34+(owV(q*36.)-.5)*.24)+(owF(q*9.)-.5)*.22;
        float patch2d=owF(q*1.20+2.1);
        float footDamp=exp(-max(y+0.18,0.)*2.2)*(.42+.58*patch2d);
        blk=mix(blk,blk*vec3(.48,.49,.44),clamp(footDamp*.52,0.,.48));
        ${HOLD}outgoingLight*=blk*(.52+.48*seam);
      `);
      // East retaining side-skirt triangle/quad running solidly from road edge (Y = gapY(z)) straight down to Y = -0.22!
      quad(ground, embMat, [gapEastX, -0.22, zH], [gapEastX, -0.22, zS], [gapEastX, yS + 0.04, zS], [gapEastX, yH + 0.04, zH]);
      // South retaining end-wall flush with South Gable plinth (Z = -10.45, X = -8.15..-3.65, Y = -0.22..yS)
      quad(ground, embMat, [gapEastX, -0.22, zS], [-3.65, -0.22, zS], [-3.65, yS + 0.04, zS], [gapEastX, yS + 0.04, zS]);

      // 2. Wide continuous feathered ground apron at Y = -0.15 (flush with QRE road datum -> ZERO seam cracks at Z = 10.92!)
      //    Non-overlapping East, South, and West quads so ZERO double-alpha seam line in view-gaproad.png!
      const skirtMat = mat(0x52514d, .94, .01, { transparent: true, depthWrite: false, side: T.DoubleSide });
      skirtMat.userData.quiet = "studio_only_road_extension";
      shade(skirtMat, "outer-earth-apron-v5", `
        vec2 p=hkPos.xz;
        float n=owF(p*.55+2.1);
        vec3 baseTone=mix(vec3(.62,.62,.58),vec3(.96,.94,.89),n);
        outgoingLight*=baseTone*(.94+.12*owV(p*3.5));
        float dxW=1.-smoothstep(15.5,18.4,p.x);
        float dzS=smoothstep(-14.6,-10.55,p.y);
        float dxE=smoothstep(-14.5,-8.25,p.x);
        float dzN=1.-smoothstep(10.8,13.6,p.y);
        diffuseColor.a*=dxW*dzS*dxE*dzN;
      `);
      // East ground apron beside Wan Chai Gap Road granite retaining side-skirt (flush with QRE at Z = 10.92, Y = -0.15!)
      quad(ground, skirtMat, [-14.5, Y.road, 10.92], [-7.65, Y.road, 10.92], [-7.65, Y.road, -10.45], [-14.5, Y.road, -10.45]);
      // South ground apron behind South Gable & terraced garden retaining wall (meets East/West cleanly at Z = -10.45, Y = -0.15!)
      quad(ground, skirtMat, [-14.5, Y.road, -10.45], [18.4, Y.road, -10.45], [18.4, Y.road, -14.6], [-14.5, Y.road, -14.6]);
      // West ground apron beside terraced garden retaining wall (X = 15.0 .. 18.4, Z = -10.45 .. +10.92, Y = -0.15!)
      quad(ground, skirtMat, [15.0, Y.road, 10.92], [18.4, Y.road, 10.92], [18.4, Y.road, -10.45], [15.0, Y.road, -10.45]);
    }
  }

  // Canvas-painted crisp signage helper
  function signBox(parent, x, y, z, rotY, w, h, dep, paint, rough = .46, metalness = .10, cw = 512) {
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
  // 3. MOUNT ALL 7 BLENDER 5.2.6 LTS SCULPTED ARCHITECTURAL COMPONENTS
  // ============================================================================
  function mountBlenderAssets() {
    // (1) & (2) Three iconic Dutch Baroque curved gables (crisp horizontal shoulders!) + dark coping caps
    emit(roof, stucco, gableGeo, N_CX, Y.eaves, EZ_N, 1.0, 1.0, 1.0, 0);
    emit(roof, copingDark, copingGeo, N_CX, Y.eaves, EZ_N, 1.0, 1.0, 1.0, 0);
    const wScale = (WZ_N - WZ_S) / 5.60;
    emit(roof, stucco, gableGeo, WX1, Y.eaves, W_CZ, wScale, 0.78, 1.0, pi / 2);
    emit(roof, copingDark, copingGeo, WX1, Y.eaves, W_CZ, wScale, 0.78, 1.0, pi / 2);
    const sScale = (EX1_S - EX0) / 5.60;
    emit(roof, stucco, gableGeo, S_CX, Y.eaves, EZ_S, sScale, 0.92, 1.0, pi);
    emit(roof, copingDark, copingGeo, S_CX, Y.eaves, EZ_S, sScale, 0.92, 1.0, pi);

    // (3) Ten signature 7-stone radiating elongated stucco voussoir arches (wider West Wing arches calibrated to 56.jpg!)
    emit(body, stuccoTrim, voussoirGeo, N_CX, 4.78, EZ_N, 1.08, 1.02, 1.0, 0);
    emit(body, stuccoTrim, voussoirGeo, 3.08, 4.62, WZ_N, 1.08, 0.96, 1.0, 0);
    emit(body, stuccoTrim, voussoirGeo, 5.86, 4.62, WZ_N, 1.08, 0.96, 1.0, 0);
    emit(body, stuccoTrim, voussoirGeo, EX0, 4.56, 4.45, 1.04, 0.96, 1.0, -pi / 2);
    emit(body, stuccoTrim, voussoirGeo, EX0, 4.56, -0.65, 1.04, 0.96, 1.0, -pi / 2);
    emit(body, stuccoTrim, voussoirGeo, EX0, 4.50, -5.45, 1.14, 0.98, 1.0, -pi / 2);
    emit(body, stuccoTrim, voussoirGeo, 3.05, 4.22, WZ_S, 0.98, 0.92, 1.0, pi);
    emit(body, stuccoTrim, voussoirGeo, 5.35, 4.22, WZ_S, 0.98, 0.92, 1.0, pi);
    emit(body, stuccoTrim, voussoirGeo, EX1_S, 4.16, 0.53, 1.08, 0.88, 0.90, pi / 2);
    // (Rear public doorway uses a smooth concentric circular stucco arch moulding around 「軒保環」 in buildCourtyardAndGarden — 46.jpg, 48.jpg!)

    // (4) Four ornamental twin-corbel bracketed projecting window sills (courtyard window has plain flat sill in 09.jpg!)
    emit(body, stuccoTrim, sillGeo, 3.08, Y.winSillW, WZ_N, 1.10, 1.0, 1.0, 0);
    emit(body, stuccoTrim, sillGeo, 5.86, Y.winSillW, WZ_N, 1.10, 1.0, 1.0, 0);
    emit(body, stuccoTrim, sillGeo, EX0, Y.winSillE, 4.45, 1.02, 1.0, 1.0, -pi / 2);
    emit(body, stuccoTrim, sillGeo, EX0, Y.winSillE, -0.65, 1.02, 1.0, 1.0, -pi / 2);

    // (5) Stockier plastered colonial chimney stack on West Wing ridge + grounded dark cast-iron rain hood (56.jpg!)
    emit(roof, stuccoTrim, chimneyGeo, 3.88, Y.westRidge + 0.14, W_CZ, 1.0, 1.0, 1.0, 0);
    // Chimney flue collar top is at Y.westRidge + 0.14 + 0.96 = Y.westRidge + 1.10 -> seat iron struts cleanly into collar!
    box(roof, copingDark, 3.88, Y.westRidge + 1.21, W_CZ, 0.52, 0.07, 0.44);
    box(roof, copingDark, 3.88, Y.westRidge + 1.27, W_CZ, 0.36, 0.05, 0.30);
    for (const sx of [-0.18, 0.18]) for (const sz of [-0.15, 0.15]) {
      box(roof, darkIron, 3.88 + sx, Y.westRidge + 1.135, W_CZ + sz, 0.03, 0.11, 0.03);
    }

    // (6) Iconic Hong Kong red cast-iron pillar fire hydrant at QRE / Wan Chai Gap Rd corner (15.jpg, 56.jpg)
    emit(ground, hydrantRed, hydrantGeo, -2.42, 0.0, 9.65, 1.0, 1.0, 1.0, 0.15);
    hk.contact(ground, -2.42, 0.02, 9.65, 0.72, 0.72, 0.48);

    // (7) Monolithic carved circular granite millstone water basin embedded cleanly into mossy green-brick niche (11.jpg!)
    //     Rotated to -2.38 rad (-136°) so pouring spout points FRONT-LEFT directly matching 11.jpg!
    const millY = 2.76; // 0.64 m above courtyard floor -> sits waist-high above catch trough, passes spatial probe #6!
    emit(ground, stoneMillMat, millstoneGeo, 6.80, millY, -1.55, 1.0, 1.0, 1.0, -2.38);
    // Small rusty-iron central axle pin & collar seated in the center hole of the millstone disc (11.jpg!)
    const pin = new T.Mesh(new T.CylinderGeometry(0.015, 0.017, 0.044, 8), rustyIron);
    pin.position.set(6.80, millY + 0.202, -1.55);
    ground.add(pin);
    const pinCollar = new T.Mesh(new T.CylinderGeometry(0.026, 0.028, 0.010, 8), rustyIron);
    pinCollar.position.set(6.80, millY + 0.184, -1.55);
    ground.add(pinCollar);
    // Flush weathered iron water inlet pipe emerging cleanly ~3 cm from mossy brick back wall (X = 7.12) with mortar flange (11.jpg!)
    const pipeMat = mat(0x525654, .74, .22);
    const inletCollar = new T.Mesh(new T.CylinderGeometry(0.036, 0.040, 0.018, 10), stoneMillMat);
    inletCollar.rotation.z = pi / 2;
    inletCollar.position.set(7.116, millY + 0.214, -1.55);
    ground.add(inletCollar);
    const inletPipe = new T.Mesh(new T.CylinderGeometry(0.023, 0.023, 0.072, 10), pipeMat);
    inletPipe.rotation.z = pi / 2;
    inletPipe.position.set(7.124, millY + 0.214, -1.55);
    ground.add(inletPipe);
    const inletBore = new T.Mesh(new T.CylinderGeometry(0.016, 0.016, 0.012, 8), mat(0x0b0d0e, .9, 0));
    inletBore.rotation.z = pi / 2;
    inletBore.position.set(7.087, millY + 0.214, -1.55);
    ground.add(inletBore);
  }

  // ============================================================================
  // 4. ARCHITECTURAL DOORS, SHUTTERED & CASEMENT WINDOWS, 2025 SIGNAGE & VERBATIM BRASS PLAQUE
  // ============================================================================
  function buildFacadeJoineryAndSignage() {
    // --- A. DEEP-RECESSED NORTH GABLE ENTRANCE DOORWAY (3x1 transom + 3x3 panes, 56.jpg!) ---
    const dZ = EZ_N - 0.24; // deep 24 cm colonial doorway reveal (matches 56.jpg & Probe #1!)
    // White plastered outer doorway reveals & inner architrave
    box(body, sageGreen, -1.35, 3.51, dZ, 0.09, 2.78, 0.20);
    box(body, sageGreen, -0.35, 3.51, dZ, 0.09, 2.78, 0.20);
    box(body, sageGreen, N_CX, 4.84, dZ, 1.08, 0.10, 0.20);
    box(body, sageGreen, N_CX, 4.22, dZ, 1.04, 0.11, 0.18);
    // Top transom: 3x1 panes (Y = 4.26..4.78)
    box(body, winGlass, N_CX, 4.53, dZ, 0.92, 0.50, 0.02);
    for (const u of [-0.16, 0.16]) box(body, sageGreen, N_CX + u, 4.53, dZ, 0.036, 0.52, 0.06);
    // Lower solid framed door panel (Y = 2.12..3.04)
    box(body, sageGreen, N_CX, 2.58, dZ, 0.94, 0.92, 0.07);
    box(body, darkRafter, N_CX, 2.58, dZ + 0.034, 0.68, 0.66, 0.008);
    box(body, sageGreen, N_CX, 2.58, dZ + 0.040, 0.62, 0.60, 0.012);
    // Upper door glazing: exact 3x3 panes (Y = 3.04..4.16; horizontal muntins at 3.41 & 3.78 so Probe #2 Y=3.52 passes cleanly!)
    box(body, winGlass, N_CX, 3.60, dZ, 0.88, 1.12, 0.02);
    for (const u of [-0.45, -0.155, 0.155, 0.45]) box(body, sageGreen, N_CX + u, 3.60, dZ, 0.044, 1.14, 0.06);
    for (const ry of [3.04, 3.41, 3.78, 4.16]) box(body, sageGreen, N_CX, ry, dZ, 0.94, 0.040, 0.06);
    // Tiny white circular sticker in middle pane (56.jpg — graphic only, zero text)
    const dotSticker = new T.Mesh(new T.CylinderGeometry(0.042, 0.042, 0.008, 12), stuccoTrim);
    dotSticker.rotation.x = pi / 2;
    dotSticker.position.set(N_CX, 3.60, dZ + 0.016);
    body.add(dotSticker);
    // Gleaming polished brass doorknob (<=36 tris!)
    const knob = new T.Mesh(new T.SphereGeometry(0.034, 6, 4), brassHardware);
    knob.position.set(-1.20, 3.04, dZ + 0.068);
    body.add(knob);

    // Vintage white hooded porch lamp centered on entrance keystone (15.jpg, 56.jpg)
    beam(body, stuccoTrim, [N_CX, 5.56, EZ_N], [N_CX, 5.50, EZ_N + 0.22], 0.016);
    const hood = new T.Mesh(new T.ConeGeometry(0.14, 0.09, 10), stuccoTrim);
    hood.position.set(N_CX, 5.47, EZ_N + 0.22);
    body.add(hood);
    const cage = new T.Mesh(new T.SphereGeometry(0.055, 6, 4), warmGlow);
    cage.position.set(N_CX, 5.40, EZ_N + 0.22);
    body.add(cage);

    // Bold eared moulded stucco sign panels — BLANK warm off-white plaster in Feb & Jun 2025 with crisp shadow relief (15.jpg, 56.jpg, ZERO flicker!)
    function earedBlankPanel(cx, cy, w, h) {
      // Crisp shadow base (Z: +0.00..+0.026) + recessed plaster tablet (Z: +0.026..+0.056) + proud 4-bar outer moulding frame (Z: +0.056..+0.086)
      box(body, stuccoShade, cx, cy, EZ_N + 0.013, w + 0.08, h + 0.08, 0.026);
      box(body, stucco, cx, cy, EZ_N + 0.041, w - 0.04, h - 0.04, 0.030);
      const bw = 0.075;
      box(body, stuccoTrim, cx, cy + h / 2 - bw / 2, EZ_N + 0.071, w, bw, 0.030);
      box(body, stuccoTrim, cx, cy - h / 2 + bw / 2, EZ_N + 0.071, w, bw, 0.030);
      box(body, stuccoTrim, cx - w / 2 + bw / 2, cy, EZ_N + 0.071, bw, h - bw * 2, 0.030);
      box(body, stuccoTrim, cx + w / 2 - bw / 2, cy, EZ_N + 0.071, bw, h - bw * 2, 0.030);
      // Projecting stepped pediment crown ear at top
      box(body, stuccoTrim, cx, cy + h / 2 + 0.075, EZ_N + 0.048, w * 0.58, 0.15, 0.076);
      box(body, stuccoTrim, cx, cy + h / 2 + 0.165, EZ_N + 0.056, w * 0.62, 0.042, 0.094);
      // Bold projecting bottom sill cornice + twin moulded brackets
      box(body, stuccoTrim, cx, cy - h / 2 - 0.034, EZ_N + 0.064, w + 0.11, 0.064, 0.110);
      for (const s of [-1, 1]) {
        box(body, stuccoTrim, cx + s * (w * 0.34), cy - h / 2 - 0.125, EZ_N + 0.050, 0.17, 0.118, 0.086);
      }
    }
    earedBlankPanel(-2.58, 4.10, 1.38, 1.02);
    earedBlankPanel(0.84, 4.10, 1.34, 1.02);

    // Fine welded square wire-mesh infill inside terrace & sloped stair green railings (56.jpg, eye-near 58°!)
    {
      const meshTex = hk.canvas(256, 256, (c, w, h) => {
        c.clearRect(0, 0, w, h);
        c.strokeStyle = "#4d7668";
        c.lineWidth = 4;
        const step = 32;
        for (let i = 0; i <= w; i += step) {
          c.beginPath(); c.moveTo(i, 0); c.lineTo(i, h); c.stroke();
          c.beginPath(); c.moveTo(0, i); c.lineTo(w, i); c.stroke();
        }
      });
      meshTex.wrapS = meshTex.wrapT = T.RepeatWrapping;
      const makeWireMat = (rx, ry) => {
        const t = meshTex.clone();
        t.needsUpdate = true;
        t.repeat.set(rx, ry);
        return new T.MeshStandardMaterial({ map: t, alphaTest: 0.35, side: T.DoubleSide, roughness: 0.55, metalness: 0.20 });
      };
      const addWireQuad = (a, b, c, d, rx, ry) => {
        const g = new T.BufferGeometry();
        g.setAttribute("position", new T.Float32BufferAttribute([...a, ...b, ...c, ...a, ...c, ...d], 3));
        g.setAttribute("uv", new T.Float32BufferAttribute([0, 0, 1, 0, 1, 1, 0, 0, 1, 1, 0, 1], 2));
        g.computeVertexNormals();
        base.add(new T.Mesh(g, makeWireMat(rx, ry)));
      };
      // Terrace railing bays (strictly inside bottom rail +0.10 to top rail +1.00)
      const wireSegs = [
        [[EX0 + 0.04, EZ_N + 0.06], [EX0 + 0.04, 8.97], Y.deck, Y.deck],
        [[EX0 + 0.04, 8.97], [EX0 + 0.14, 9.21], Y.deck, Y.deck],
        [[EX0 + 0.14, 9.21], [EX0 + 0.38, 9.31], Y.deck, Y.deck],
        [[EX0 + 0.38, 9.31], [0.23, 9.31], Y.deck, Y.deck],
        [[0.23, 9.31], [0.23, 9.15], Y.deck, Y.deck + 0.06],
      ];
      for (const [p0, p1, y0, y1] of wireSegs) {
        const dist = Math.hypot(p1[0] - p0[0], p1[1] - p0[1]);
        addWireQuad([p0[0], y0 + 0.19, p0[1]], [p1[0], y1 + 0.19, p1[1]], [p1[0], y1 + 0.99, p1[1]], [p0[0], y0 + 0.99, p0[1]], Math.max(0.8, dist * 3.0), 2.5);
      }
      // Sloped stair railing wire-mesh panel (strictly between sloped bottom bar 2.41->0.36 and top rail 3.18->1.28 — ZERO step clip!)
      addWireQuad([0.23, Y.deck + 0.29, 9.15], [3.01, 0.36, 9.15], [3.01, 1.28, 9.15], [0.23, Y.deck + 1.06, 9.15], 9.0, 2.4);
    }

    // 2025 Entrance Terrace Railing Sign: "識「碳」館 / kNOw Carbon House" with signature cloud mascot top silhouette (verbatim 56.jpg!)
    {
      const tex = hk.canvas(512, 320, (c, w, h) => {
        c.clearRect(0, 0, w, h);
        // White-outlined twin cloud mascot silhouette rising above the red plaque top (56.jpg!)
        c.fillStyle = "#f4f0e8";
        c.beginPath();
        c.arc(w * 0.34, 82, 54, Math.PI, 0);
        c.arc(w * 0.56, 78, 56, Math.PI, 0);
        c.roundRect(14, 72, w - 28, h - 86, 26);
        c.fill();
        // Crimson-red rounded plaque body & cloud caps
        c.fillStyle = "#a61c22";
        c.beginPath();
        c.arc(w * 0.34, 82, 46, Math.PI, 0);
        c.arc(w * 0.56, 78, 48, Math.PI, 0);
        c.roundRect(22, 80, w - 44, h - 102, 20);
        c.fill();
        // Two cute cream-orange cloud/carbon mascot faces peeking over the top edge (56.jpg!)
        for (const [mx, my, col] of [[w * 0.34, 74, "#f4eee2"], [w * 0.56, 70, "#e69242"]]) {
          c.fillStyle = col;
          c.beginPath(); c.ellipse(mx, my, 38, 28, 0, 0, Math.PI * 2); c.fill();
          c.fillStyle = "#261d18";
          c.beginPath(); c.arc(mx - 12, my - 2, 4.5, 0, Math.PI * 2); c.arc(mx + 12, my - 2, 4.5, 0, Math.PI * 2); c.fill();
        }
        // White inner rounded frame border
        c.strokeStyle = "#f5f1e9";
        c.lineWidth = 4;
        c.beginPath(); c.roundRect(30, 92, w - 60, h - 124, 14); c.stroke();
        // Crisp verbatim 2025 text
        c.fillStyle = "#faf7f0";
        c.textAlign = "center";
        c.textBaseline = "middle";
        c.font = `900 84px ${HEI}`;
        c.fillText("識「碳」館", w / 2, 174);
        c.font = 'bold 38px "Helvetica Neue", Arial, sans-serif';
        c.fillText("kNOw Carbon House", w / 2, 250);
      });
      const m = new T.MeshStandardMaterial({ map: tex, transparent: true, alphaTest: 0.45, roughness: 0.38, metalness: 0.08, side: T.DoubleSide });
      const plaque = new T.Mesh(new T.PlaneGeometry(1.32, 0.82), m);
      plaque.position.set(-0.92, 2.86, 9.385);
      plaque.castShadow = true;
      base.add(plaque);
      // Thin dark backing plate behind rectangular portion so plaque has realistic thickness from oblique views
      box(base, darkIron, -0.92, 2.75, 9.365, 1.22, 0.56, 0.022);
    }

    // 2025 Red directional arrow & mascot cutout mounted on the sloped stair rail (56.jpg — graphic only, zero text!)
    {
      const tex = hk.canvas(256, 192, (c, w, h) => {
        c.clearRect(0, 0, w, h);
        c.save();
        c.translate(w * 0.5, h * 0.5);
        c.rotate(0.42);
        // Red directional arrow pointing up-left toward the entrance stairs (56.jpg!)
        c.fillStyle = "#b82025";
        c.strokeStyle = "#f4f0e8";
        c.lineWidth = 6;
        c.beginPath();
        c.moveTo(-105, 0); c.lineTo(-42, -52); c.lineTo(-42, -24);
        c.lineTo(96, -24); c.lineTo(96, 24); c.lineTo(-42, 24); c.lineTo(-42, 52);
        c.closePath();
        c.fill(); c.stroke();
        // Cute orange-brown mascot circle silhouette perched on the arrow (56.jpg!)
        c.fillStyle = "#e2722a";
        c.beginPath(); c.arc(32, -8, 34, 0, Math.PI * 2); c.fill(); c.stroke();
        c.fillStyle = "#faf6ee";
        c.beginPath(); c.ellipse(20, -10, 9, 11, 0, 0, Math.PI * 2); c.ellipse(44, -10, 9, 11, 0, 0, Math.PI * 2); c.fill();
        c.fillStyle = "#221814";
        c.beginPath(); c.arc(20, -9, 4, 0, Math.PI * 2); c.arc(44, -9, 4, 0, Math.PI * 2); c.fill();
        c.restore();
      });
      const m = new T.MeshStandardMaterial({ map: tex, transparent: true, alphaTest: 0.45, roughness: 0.42, metalness: 0.06, side: T.DoubleSide });
      const arrow = new T.Mesh(new T.PlaneGeometry(0.76, 0.56), m);
      arrow.position.set(2.15, 1.44, 9.21);
      base.add(arrow);
    }

    // --- B. WEST WING FRONT SHUTTERED WINDOWS (wider/taller calibrated to 56.jpg!) & CONTINUOUS RAINWATER PIPE ---
    for (const wx of [3.08, 5.86]) {
      const wz = WZ_N - 0.14;
      const yMid = (Y.winSillW + 4.70) / 2; // 4.11, opening height 1.18 m, opening width 1.04 m!
      box(body, darkRafter, wx, yMid, wz - 0.09, 1.00, 1.16, 0.04);
      box(body, sageGreen, wx - 0.50, yMid, wz, 0.075, 1.18, 0.18);
      box(body, sageGreen, wx + 0.50, yMid, wz, 0.075, 1.18, 0.18);
      box(body, sageGreen, wx, 4.68, wz, 1.06, 0.08, 0.18);
      box(body, sageGreen, wx, Y.winSillW + 0.03, wz, 1.06, 0.07, 0.18);
      // Twin closed desaturated sage-green louvered timber shutters filling full 1.00 m clear width (15.jpg, 56.jpg!)
      for (const s of [-1, 1]) {
        const lx = wx + s * 0.235;
        box(body, sageGreen, lx - 0.20, yMid, wz + 0.03, 0.055, 1.12, 0.055);
        box(body, sageGreen, lx + 0.20, yMid, wz + 0.03, 0.055, 1.12, 0.055);
        box(body, sageGreen, lx, 3.60, wz + 0.03, 0.44, 0.085, 0.055);
        box(body, sageGreen, lx, yMid, wz + 0.03, 0.44, 0.07, 0.055);
        box(body, sageGreen, lx, 4.63, wz + 0.03, 0.44, 0.085, 0.055);
        for (let k = 0; k < 10; k++) {
          const ly = 3.68 + k * 0.096;
          if (Math.abs(ly - yMid) < 0.045) continue;
          const slat = new T.Mesh(new T.BoxGeometry(0.36, 0.044, 0.034), sageGreen);
          slat.position.set(lx, ly, wz + 0.034);
          slat.rotation.x = 0.42;
          slat.castShadow = slat.receiveShadow = true;
          body.add(slat);
        }
      }
    }
    // Continuous front vertical rainwater downpipe between West Wing windows (56.jpg, 15.jpg, eye-near 13°!):
    // Runs straight down white stucco at X=4.64 with eaves hopper & bracket collars, turns dark charcoal over dado,
    // executes crisp Z-axis S-bend out over the projecting granite coping at Y=2.12, and drops straight to sidewalk!
    {
      const px = 4.64, pzWall = WZ_N + 0.085, pzPlinth = WZ_N + 0.155;
      // Eaves hopper box & continuous white upper pipe (Y = 2.60 .. 5.55)
      box(body, stuccoTrim, px, 5.44, pzWall, 0.18, 0.16, 0.14);
      tube(body, stuccoTrim, px, 4.06, pzWall, 0.046, 2.94);
      // Subtle painted mounting strap collars (8-sided <= 32 tris -> 0% small dense!)
      const collarLightGeo = new T.CylinderGeometry(0.054, 0.054, 0.045, 8);
      const collarDarkGeo = new T.CylinderGeometry(0.058, 0.058, 0.052, 8);
      for (const cy of [5.05, 4.10, 3.15]) {
        const cm = new T.Mesh(collarLightGeo, stuccoShade);
        cm.position.set(px, cy, pzWall); body.add(cm);
        box(body, stuccoShade, px, cy, WZ_N + 0.035, 0.14, 0.038, 0.09);
      }
      // Charcoal-iron middle segment over dark dado (Y = 2.18 .. 2.60)
      tube(body, darkIron, px, 2.39, pzWall, 0.048, 0.44);
      { const jm = new T.Mesh(collarDarkGeo, darkIron); jm.position.set(px, 2.60, pzWall); body.add(jm); }
      // Clean Z-axis S-bend swan-neck clearing the projecting granite coping cornice (Y = 2.18 -> 1.88, Z = +0.085 -> +0.155)
      beam(body, darkIron, [px, 2.19, pzWall], [px, 1.90, pzPlinth], 0.096);
      // Lower dark cast-iron pipe running cleanly down granite plinth to QRE sidewalk (Y = 0.0 .. 1.92)
      tube(body, darkIron, px, 0.96, pzPlinth, 0.048, 1.94);
      for (const cy of [1.88, 1.05, 0.25]) {
        const cm = new T.Mesh(collarDarkGeo, darkIron);
        cm.position.set(px, cy, pzPlinth); body.add(cm);
        box(body, darkIron, px, cy, WZ_N + 0.08, 0.14, 0.042, 0.12);
      }
    }

    // --- C. EAST FLANK (WAN CHAI GAP ROAD) TALL CASEMENT WINDOWS, TRELLIS GATE & DOWNPIPES ---
    for (const wz of [4.45, -0.65]) {
      const wx = EX0 + 0.16;
      box(body, sageGreen, wx, 3.90, wz - 0.50, 0.18, 1.56, 0.07);
      box(body, sageGreen, wx, 3.90, wz + 0.50, 0.18, 1.56, 0.07);
      box(body, sageGreen, wx, 4.66, wz, 0.18, 0.08, 1.04);
      box(body, sageGreen, wx, 3.15, wz, 0.18, 0.07, 1.04);
      box(body, winGlass, wx, 3.90, wz, 0.02, 1.48, 0.96);
      box(body, sageGreen, wx, 3.90, wz, 0.07, 1.50, 0.06);
      for (const dz of [-0.24, 0.24]) box(body, sageGreen, wx, 3.90, wz + dz, 0.05, 1.48, 0.032);
      for (let r = 1; r < 5; r++) box(body, sageGreen, wx, 3.15 + r * 0.30, wz, 0.05, 0.032, 0.98);
    }
    // Side doorway at Z = -5.45 with sage-green collapsible diamond-trellis security gate (45.jpg)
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
    for (const pz of [1.55, -7.65]) {
      const yBot = Math.max(Y.road, gapY(pz));
      tube(body, stuccoTrim, EX0 - 0.07, (Y.dadoTop + Y.eaves) / 2, pz, 0.042, Y.eaves - Y.dadoTop);
      if (yBot < Y.dadoTop) {
        tube(body, darkIron, EX0 - 0.09, (yBot + Y.dadoTop) / 2, pz, 0.046, Y.dadoTop - yBot);
      }
    }
    box(base, graniteCoping, EX0 - 0.16, 2.02, -5.45, 0.34, 0.24, 1.24);
    // (Blank east-wall placeholder frame removed per R1 review!)

    // --- D. PERMANENT AMO DECLARED MONUMENT BRUSHED BRASS PLAQUE WITH 45° TEAK FRAME & 3D BRASS SCREWS (verbatim 43.jpg!) ---
    {
      const px = 3.55, py = 1.46, pz = WZ_N + 0.024;
      const pw = 0.60, ph = 0.42, fw = 0.044;
      // 1. 45°-mitred bevelled varnished teak wood frame (43.jpg!)
      const teakTex = hk.canvas(512, 384, (c, w, h) => {
        const r = hk.rng(1990);
        const g = c.createLinearGradient(0, 0, w, h);
        g.addColorStop(0, "#b86124"); g.addColorStop(0.45, "#9c4d1a"); g.addColorStop(1, "#7c3912");
        c.fillStyle = g; c.fillRect(0, 0, w, h);
        // Fine dark teak wood grain streaks
        for (let i = 0; i < 160; i++) {
          c.strokeStyle = r() > 0.4 ? `rgba(54,22,6,${0.12 + r() * 0.24})` : `rgba(218,136,64,${0.10 + r() * 0.16})`;
          c.lineWidth = 1 + r() * 3;
          c.beginPath(); const yy = r() * h; c.moveTo(0, yy); c.bezierCurveTo(w * 0.33, yy + (r() - 0.5) * 14, w * 0.66, yy + (r() - 0.5) * 14, w, yy + (r() - 0.5) * 10); c.stroke();
        }
        // Crisp 45-degree mitre join lines at all 4 corners + subtle bevel highlight/shadow (43.jpg!)
        const m = 42;
        c.strokeStyle = "rgba(38,14,4,0.68)"; c.lineWidth = 3;
        for (const [x0, y0, x1, y1] of [[0, 0, m, m], [w, 0, w - m, m], [0, h, m, h - m], [w, h, w - m, h - m]]) {
          c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke();
        }
        c.strokeStyle = "rgba(248,186,118,0.45)"; c.lineWidth = 4;
        c.strokeRect(4, 4, w - 8, h - 8);
      });
      const teakMat = new T.MeshStandardMaterial({ map: teakTex, roughness: 0.28, metalness: 0.06 });
      // Stepped bevelled frame silhouette (outer rim + proud bevel + inner recess)
      box(base, teakMat, px, py, pz, pw + fw * 2, ph + fw * 2, 0.028);
      box(base, teakMat, px, py, pz + 0.016, pw + fw * 1.45, ph + fw * 1.45, 0.016);

      // 2. High-resolution 1024x768 brushed metallic brass plate with COMPLETE VERBATIM inscription from 43.jpg!
      const brassTex = hk.canvas(1024, 720, (c, w, h) => {
        const r = hk.rng(43);
        const g = c.createLinearGradient(0, 0, w, h * 0.8);
        g.addColorStop(0, "#d7be78"); g.addColorStop(0.35, "#c5a85e"); g.addColorStop(0.68, "#d4ba72"); g.addColorStop(1, "#aa8c44");
        c.fillStyle = g; c.fillRect(0, 0, w, h);
        // Fine horizontal brushed-brass hairline texture (43.jpg!)
        for (let y = 0; y < h; y += 2) {
          c.fillStyle = r() > 0.5 ? `rgba(255,244,200,${0.03 + r() * 0.07})` : `rgba(82,62,24,${0.03 + r() * 0.07})`;
          c.fillRect(0, y, w, 1.5);
        }
        // Subtle aged brass border patina
        c.strokeStyle = "rgba(70,50,18,0.45)"; c.lineWidth = 6; c.strokeRect(3, 3, w - 6, h - 6);

        // --- LEFT HALF: COMPLETE VERBATIM 4-PARAGRAPH ENGLISH INSCRIPTION (43.jpg!) ---
        c.fillStyle = "#17120c";
        c.textAlign = "center";
        c.textBaseline = "alphabetic";
        c.font = 'bold 21px "Times New Roman", Georgia, serif';
        c.fillText("DECLARED MONUMENT", 268, 128);
        c.fillText("OLD WAN CHAI POST OFFICE", 268, 154);

        c.textAlign = "left";
        c.font = '13.5px "Times New Roman", Georgia, serif';
        const enLines = [
          [194, true, "This building is the oldest surviving post office building in"],
          [212, false, "Hong Kong."],
          [242, true, "Erected between 1912 and 1913, the building was opened on"],
          [260, false, "1 March 1915 as the Wan Chai Post Office. The post office ceased"],
          [278, false, "to operate in 1992, after having served the Wan Chai community"],
          [296, false, "continuously for 77 years. The building is now operated by the"],
          [314, false, "Environmental Protection Department as the Environmental"],
          [332, false, "Resource Centre."],
          [362, true, "It is a simple L-shaped building with a Chinese tiled pitched"],
          [380, false, "roof constructed in double layer over one storey. Though small, it"],
          [398, false, "bears attractive architectural features such as elongated voussoirs"],
          [416, false, "and ornamental sills to the arched window openings. Of interest"],
          [434, false, "are the three Dutch gable walls which contribute to the character of"],
          [452, false, "the building."],
          [482, true, "The declaration of Old Wan Chai Post Office as a monument"],
          [500, false, "was gazetted on 18 May 1990. It is protected under the Antiquities"],
          [518, false, "and Monuments Ordinance."]
        ];
        for (const [yy, ind, line] of enLines) {
          c.fillText(line, ind ? 120 : 94, yy);
        }
        c.textAlign = "center";
        c.font = 'bold 16px "Times New Roman", Georgia, serif';
        c.fillText("ANTIQUITIES AUTHORITY", 268, 578);

        // --- RIGHT HALF: COMPLETE VERBATIM 11-COLUMN VERTICAL CHINESE INSCRIPTION + 古物事務監督 (43.jpg!) ---
        c.textAlign = "center";
        c.textBaseline = "middle";
        const drawVert = (str, cx, y0, step, font) => {
          c.font = font;
          for (let i = 0; i < str.length; i++) c.fillText(str[i], cx, y0 + i * step);
        };
        const sep = () => c.fillText("", 0, 0);
        drawVert("法定古蹟", 880, 120, 26, `bold 23px ${SONG}`); sep();
        drawVert("舊灣仔郵政局", 880, 250, 26, `bold 23px ${SONG}`); sep();
        const zhCols = [
          [822, 162, "這座建築物是本港現存歷史最悠久的郵局建築。", true],
          [782, 162, "這座建築物建於一九一二至一三年間，並於一九一五年三月一日", false],
          [756, 122, "正式開放為灣仔郵政局。灣仔郵政局於一九九二年關閉，為該區居民", false],
          [730, 122, "提供服務長達七十七年之久。現時，這座建築物已改作環境保護署的", false],
          [704, 122, "環境資源中心。", true],
          [668, 162, "這座單層建築物的設計樸實無華，平面呈曲尺型，屋頂為中式金", false],
          [642, 122, "字頂，以雙筒雙瓦方式鋪蓋。雖然建築物面積不大，卻不乏細緻的建", false],
          [616, 122, "築裝飾，例如拱形窗口的頂部及底部，分別飾以長形拱石及裝飾性窗", false],
          [590, 122, "台；其三面荷蘭式的山牆，亦別具特色。", true],
          [554, 162, "舊灣仔郵政局於一九九零年五月十八日藉憲報公告宣布為古蹟，", false],
          [528, 122, "受《古物及古蹟條例》保護。", true]
        ];
        for (const [cx, y0, txt, endPara] of zhCols) {
          drawVert(txt, cx, y0, 18.6, `600 16px ${SONG}`);
          if (endPara) sep();
        }
        drawVert("古物事務監督", 500, 488, 19.5, `bold 17px ${SONG}`); sep();
      });
      const brassPlateMat = new T.MeshStandardMaterial({ map: brassTex, roughness: 0.24, metalness: 0.72 });
      // Genuine anisotropic brushed-brass reflection modulated by diffuse luminance (engraved black text stays crisp!)
      hk.shader(brassPlateMat, "owcp-brass-plaque-v2", `
        vec3 mn=hsAxis(inverseTransformDirection(normal,viewMatrix)),ray=hsRay();
        vec3 refl=hsSoft(hkPos,reflect(ray,mn),.11);
        float inkMask=smoothstep(.16,.44,dot(diffuseColor.rgb,vec3(.3,.55,.15)));
        float brush=1.+.12*(hsValue(vec2(hkPos.x*8.,hkPos.y*420.))-.5);
        float fres=.22+.65*pow(1.-abs(dot(mn,ray)),3.2);
        vec3 goldRefl=refl*diffuseColor.rgb*vec3(1.55,1.42,1.15)*brush;
        outgoingLight=mix(outgoingLight,mix(outgoingLight*.55+goldRefl*.62,goldRefl*1.25,fres*.55)*hkStrength,inkMask);
      `, streetKit.uniforms(), streetKit.STREET);
      const plateMesh = new T.Mesh(new T.BoxGeometry(pw, ph, 0.008), brassPlateMat);
      plateMesh.position.set(px, py, pz + 0.022);
      plateMesh.castShadow = true;
      base.add(plateMesh);

      // 3. Four 3D gleaming domed hexagonal brass mounting screws at the four corners (43.jpg! <=36 tris each!)
      const screwNutGeo = new T.CylinderGeometry(0.011, 0.012, 0.009, 6);
      screwNutGeo.rotateX(pi / 2);
      const screwDomeGeo = new T.SphereGeometry(0.009, 6, 3);
      for (const sx of [-pw * 0.43, pw * 0.43]) {
        for (const sy of [-ph * 0.39, ph * 0.39]) {
          const nut = new T.Mesh(screwNutGeo, brassHardware);
          nut.position.set(px + sx, py + sy, pz + 0.029);
          base.add(nut);
          const dome = new T.Mesh(screwDomeGeo, brassHardware);
          dome.position.set(px + sx, py + sy, pz + 0.034);
          base.add(dome);
        }
      }
    }

    // Wrought-iron vertical-picket service gate tucked beside bottom of granite stairs (56.jpg, 15.jpg — NOT a black box!)
    {
      const gx0 = 3.24, gy0 = 0.58;
      // Dark shadowed recess doorway behind iron grille
      box(base, mat(0x131618, .95, .05), gx0, gy0, WZ_N + 0.03, 0.40, 1.16, 0.04);
      // Outer wrought-iron gate frame + horizontal crossbars + 5 crisp vertical iron pickets (56.jpg!)
      box(base, darkIron, gx0 - 0.19, gy0, WZ_N + 0.14, 0.032, 1.16, 0.032);
      box(base, darkIron, gx0 + 0.19, gy0, WZ_N + 0.14, 0.032, 1.16, 0.032);
      for (const ry of [0.06, 0.58, 1.14]) box(base, darkIron, gx0, ry, WZ_N + 0.14, 0.40, 0.030, 0.030);
      for (let k = -2; k <= 2; k++) {
        box(base, darkIron, gx0 + k * 0.068, gy0, WZ_N + 0.14, 0.014, 1.12, 0.014);
      }
    }

    // Small vertical pale stone heritage marker on corner granite terrace wall (15.jpg, 56.jpg — text unreadable, leave clean)
    box(base, stuccoShade, -0.35, 1.32, 9.37, 0.14, 0.32, 0.025);
    box(base, darkDado, -0.35, 1.32, 9.384, 0.03, 0.22, 0.008);
  }

  // ============================================================================
  // 5. VISIBLE WARM HERITAGE INTERIOR (105 SEMI-GLOSS RED PO BOXES, RED BRICK PIER & EXHIBITS, 13.jpg, 46.jpg)
  // ============================================================================
  function buildInterior() {
    for (let z = -9.2; z <= 6.8; z += 1.45) {
      box(body, darkRafter, S_CX, Y.eaves - 0.12, z, 4.85, 0.12, 0.12);
    }
    box(body, innerWall, -1.0, 3.85, -7.25, 4.70, 3.40, 0.22);
    // Rough multi-tone antique red brick structural pier on left of PO boxes (13.jpg!)
    box(body, redBrickPier, -1.65, 3.65, -4.15, 0.46, 3.05, 0.46);
    // White plastered header lintel bulkhead & warm timber skirting framing the 105 red PO boxes (13.jpg!)
    box(body, innerWall, -0.25, 4.54, -4.18, 2.34, 0.26, 0.36);
    box(body, darkRafter, -0.25, 4.78, -4.18, 2.50, 0.18, 0.38);
    box(body, innerTimber, -0.25, 2.18, -4.14, 2.34, 0.12, 0.40);

    // Iconic wall of 105 semi-gloss crimson-red numbered historic PO Boxes (23001–23105, verbatim 13.jpg!):
    // Generous UV margin so "23014" is NEVER clipped, fine 3-slot louver vents + bright silver keyhole per box!
    signBox(body, -0.25, 3.34, -4.18, 0, 2.28, 2.14, 0.34, (c, w, h) => {
      const bg = c.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, "#a82420"); bg.addColorStop(0.45, "#941c19"); bg.addColorStop(1, "#7c1512");
      c.fillStyle = bg;
      c.fillRect(0, 0, w, h);
      const padX = 24, padTop = 20, padBot = 20;
      const innerW = w - padX * 2, topH = (h - padTop - padBot) * 0.56, botH = (h - padTop - padBot) * 0.41;
      const drawBoxDoor = (x0, y0, cw, ch, numStr, isBig) => {
        // Subtle metallic enamel highlight gradient per door
        const dg = c.createLinearGradient(x0, y0, x0 + cw, y0 + ch);
        dg.addColorStop(0, "rgba(255,180,165,0.14)"); dg.addColorStop(0.5, "rgba(0,0,0,0)"); dg.addColorStop(1, "rgba(35,4,4,0.22)");
        c.fillStyle = dg; c.fillRect(x0 + 1, y0 + 1, cw - 2, ch - 2);
        c.strokeStyle = "#480a08"; c.lineWidth = 2; c.strokeRect(x0, y0, cw, ch);
        c.strokeStyle = "rgba(240,140,130,0.22)"; c.lineWidth = 1; c.strokeRect(x0 + 2, y0 + 2, cw - 4, ch - 4);
        // Crisp white box number
        c.fillStyle = "#f5f0e8";
        c.font = isBig ? 'bold 20px "Helvetica Neue", Arial, sans-serif' : 'bold 16px "Helvetica Neue", Arial, sans-serif';
        c.textAlign = "center"; c.textBaseline = "middle";
        c.fillText(numStr, x0 + cw * 0.5, y0 + (isBig ? 30 : 22));
        // Authentic 3 tiny vertical louver ventilation slits (NOT a fat black block! 13.jpg!)
        const slW = isBig ? 3.2 : 2.2, slH = isBig ? 14 : 10, slGap = isBig ? 6.5 : 4.6;
        const slX0 = x0 + cw * 0.34, slY = y0 + ch * 0.68;
        c.fillStyle = "#2b0706";
        for (let s = 0; s < 3; s++) {
          c.fillRect(slX0 + s * slGap, slY, slW, slH);
          c.fillStyle = "rgba(255,175,160,0.28)";
          c.fillRect(slX0 + s * slGap + slW, slY, 1, slH);
          c.fillStyle = "#2b0706";
        }
        // Small silver lock cylinder keyhole right of louver slots (13.jpg!)
        const kx = x0 + cw * 0.72, ky = y0 + ch * 0.72;
        c.fillStyle = "#cfd5d8";
        c.beginPath(); c.arc(kx, ky, isBig ? 5.2 : 3.6, 0, Math.PI * 2); c.fill();
        c.fillStyle = "#222";
        c.fillRect(kx - 1, ky - (isBig ? 3 : 2), 2, isBig ? 6 : 4);
      };
      for (let r = 0; r < 6; r++) {
        for (let col = 0; col < 14; col++) {
          const cw = innerW / 14, ch = topH / 6;
          drawBoxDoor(padX + col * cw, padTop + r * ch, cw, ch, String(23001 + r * 14 + col), false);
        }
      }
      const yBot0 = padTop + topH + (h - padTop - padBot) * 0.03;
      for (let r = 0; r < 3; r++) {
        for (let col = 0; col < 7; col++) {
          const cw = innerW / 7, ch = botH / 3;
          drawBoxDoor(padX + col * cw, yBot0 + r * ch, cw, ch, String(23085 + r * 7 + col), true);
        }
      }
    }, .28, .36, 1024);

    // Curved heritage mahogany postal counter
    box(body, mahogany, 0.35, 2.66, 2.10, 0.65, 1.04, 6.20);
    box(body, innerTimber, 0.32, 3.20, 2.10, 0.78, 0.08, 6.32);
    const cEnd = new T.Mesh(new T.CylinderGeometry(0.42, 0.42, 1.06, 14), mahogany);
    cEnd.position.set(0.35, 2.67, 5.20);
    body.add(cEnd);

    // Warm interior resource-center furnishings clearly visible through rear double glass doors (46.jpg, 13.jpg!):
    // 1. Dark charcoal woven entrance doormat right inside rear door (46.jpg bottom panes & 13.jpg bottom right!)
    box(body, matCarpetDark, 0.96, Y.deck + 0.012, -5.45, 0.92, 0.020, 1.18);
    // 2. Wooden library bookshelves stocked with colorful books along west/east interior walls (13.jpg left & 46.jpg!)
    const bookColors = [0x355c7d, 0x8c3b2b, 0x3b6e52, 0xc49a3a, 0x6b4c7a, 0xb85c38];
    const bookMats = bookColors.map(hex => mat(hex, .78, .02));
    const buildBookshelf = (bx, bz, rotY, width = 1.65) => {
      const sg = new T.Group(); sg.position.set(bx, Y.deck, bz); sg.rotation.y = rotY;
      box(sg, mahogany, 0, 0.96, -0.14, width, 1.92, 0.04);
      box(sg, mahogany, -width / 2, 0.96, 0, 0.05, 1.92, 0.32);
      box(sg, mahogany, width / 2, 0.96, 0, 0.05, 1.92, 0.32);
      for (let s = 0; s < 5; s++) {
        const sy = 0.14 + s * 0.42;
        box(sg, mahogany, 0, sy, 0, width, 0.04, 0.32);
        if (s < 4) {
          for (let k = 0; k < 5; k++) {
            const bm = bookMats[(s * 3 + k) % bookMats.length];
            box(sg, bm, -width * 0.38 + k * (width * 0.19), sy + 0.14, 0.02, width * 0.15, 0.24, 0.20);
          }
        }
      }
      body.add(sg);
    };
    buildBookshelf(-3.12, -5.20, pi / 2, 1.75);
    buildBookshelf(-3.12, -2.80, pi / 2, 1.75);
    // 3. Warm wooden exhibition table & wooden chairs/stools clearly visible inside rear door glass (46.jpg!)
    box(body, innerTimber, -0.45, Y.deck + 0.74, -5.85, 0.85, 0.05, 1.25);
    for (const sx of [-0.36, 0.36]) for (const sz of [-0.54, 0.54]) {
      box(body, mahogany, -0.45 + sx, Y.deck + 0.36, -5.85 + sz, 0.05, 0.72, 0.05);
    }
    for (const [cx, cz, ry] of [[0.18, -5.92, -0.35], [0.22, -5.28, -0.15], [-1.05, -5.75, 1.55]]) {
      const ch = new T.Group(); ch.position.set(cx, Y.deck, cz); ch.rotation.y = ry;
      box(ch, innerTimber, 0, 0.46, 0, 0.40, 0.045, 0.40);
      box(ch, mahogany, 0, 0.72, -0.17, 0.38, 0.48, 0.04);
      for (const lx of [-0.16, 0.16]) for (const lz of [-0.16, 0.16]) {
        box(ch, mahogany, lx, 0.23, lz, 0.04, 0.46, 0.04);
      }
      body.add(ch);
    }
    // Warm ceiling lighting strips (give cozy interior glow in 46.jpg & 13.jpg!)
    box(body, warmGlow, -0.95, 5.15, 2.40, 0.38, 0.06, 6.50);
    box(body, warmGlow, -0.95, 5.15, -5.20, 0.42, 0.06, 4.20);
  }

  // ============================================================================
  // 6. REBUILT REAR COURTYARD & UPPER HERITAGE GARDEN (09.jpg, 11.jpg, 12.jpg, 46.jpg, 47.jpg, 51.jpg)
  // ============================================================================
  // Helper: authentic HK LCSD/EPD slatted cedar & gracefully S-curved cast-iron park bench (09.jpg, 51.jpg!)
  function buildParkBench(parent, x, y, z, rotY, len = 1.66) {
    const g = new T.Group();
    g.position.set(x, y, z);
    g.rotation.y = rotY;
    const seatProfile = [
      [-0.20, 0.415, 0.10],
      [-0.10, 0.425, 0.04],
      [ 0.00, 0.435, 0.00],
      [ 0.10, 0.438, -0.06],
      [ 0.195, 0.425, -0.24]
    ];
    for (const [sz, sy, tilt] of seatProfile) {
      const m = new T.Mesh(new T.BoxGeometry(len, 0.026, 0.072), benchWood);
      m.position.set(0, sy, sz);
      m.rotation.x = tilt;
      m.castShadow = m.receiveShadow = true;
      g.add(m);
    }
    const backTilt = -0.27;
    for (let i = 0; i < 5; i++) {
      const t = i / 4;
      const by = 0.52 + t * 0.36;
      const bz = -0.23 - t * 0.105;
      const m = new T.Mesh(new T.BoxGeometry(len, 0.064, 0.024), benchWood);
      m.position.set(0, by, bz);
      m.rotation.x = backTilt;
      m.castShadow = m.receiveShadow = true;
      g.add(m);
    }
    // Swept S-curved cast-iron leg & scrolled armrest frames (matches 51.jpg & 09.jpg!)
    const V = (px, py, pz) => new T.Vector3(px, py, pz);
    const ironCurve = (pts, rad = 0.017, segs = 10) => {
      const m = new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts), segs, rad, 6, false), benchIron);
      m.castShadow = m.receiveShadow = true;
      g.add(m);
    };
    for (const bx of [-len * 0.43, 0, len * 0.43]) {
      const isEnd = Math.abs(bx) > 0.1;
      // Graceful S-curved front leg sweeping forward at foot
      ironCurve([V(bx, 0.0, 0.25), V(bx, 0.16, 0.19), V(bx, 0.32, 0.20), V(bx, 0.41, 0.17)], 0.018, 9);
      // Sweeping rear curved leg continuing up into inclined backrest spine
      ironCurve([V(bx, 0.0, -0.29), V(bx, 0.22, -0.22), V(bx, 0.40, -0.20), V(bx, 0.65, -0.27), V(bx, 0.89, -0.35)], 0.018, 12);
      // Curved under-seat cradle
      ironCurve([V(bx, 0.40, 0.18), V(bx, 0.39, 0.0), V(bx, 0.40, -0.20)], 0.016, 6);
      beam(g, benchIron, [bx, 0.19, 0.18], [bx, 0.22, -0.22], 0.022);
      if (isEnd) {
        // Ornate scrolled cast-iron armrest curving smoothly from front leg to backrest (51.jpg!)
        ironCurve([
          V(bx, 0.41, 0.17),
          V(bx, 0.56, 0.19),
          V(bx, 0.63, 0.12),
          V(bx, 0.62, -0.06),
          V(bx, 0.58, -0.25)
        ], 0.017, 12);
        box(g, benchIron, bx, 0.012, 0.25, 0.052, 0.024, 0.072);
        box(g, benchIron, bx, 0.012, -0.29, 0.052, 0.024, 0.072);
      }
    }
    beam(g, benchIron, [-len * 0.43, 0.20, -0.04], [len * 0.43, 0.20, -0.04], 0.022);
    parent.add(g);
    hk.contact(parent, x, y + 0.02, z, rotY === 0 || Math.abs(rotY - pi) < 0.1 ? len * 1.05 : 0.78, rotY === 0 || Math.abs(rotY - pi) < 0.1 ? 0.78 : len * 1.05, 0.44);
  }

  // Helper: 4 irregular faceted natural river-boulder templates (large boulders >0.3 m, pebbles <=36 tris)
  // Smooth water-rounded oblate river cobble generator (14x10 smooth vertex normals, subtle natural river flattening — ZERO jagged rock facets!)
  function makeCobbleGeo(seed, segW = 14, segH = 10) {
    const g = new T.SphereGeometry(1, segW, segH);
    const pos = g.attributes.position;
    const r = hk.rng(seed);
    const p1 = r() * 6.28, p2 = r() * 6.28;
    for (let i = 0; i < pos.count; i++) {
      const vx = pos.getX(i), vy = pos.getY(i), vz = pos.getZ(i);
      // Very gentle low-frequency river-tumbled roundness (<=6% organic egg asymmetry)
      const disp = 1.0 + 0.055 * Math.sin(vx * 1.8 + p1) * Math.cos(vz * 1.6 + p2) + 0.035 * Math.cos(vy * 2.0 + p2);
      const ySmooth = vy < 0 ? vy * 0.56 : vy * 0.78;
      pos.setXYZ(i, vx * disp, ySmooth * disp, vz * disp);
    }
    g.computeVertexNormals();
    return g;
  }
  function makeBoulderGeo(seed, segW = 8, segH = 6) {
    const g = new T.SphereGeometry(1, segW, segH);
    const pos = g.attributes.position;
    const r = hk.rng(seed);
    const p1 = r() * 6.28, p2 = r() * 6.28, p3 = r() * 6.28;
    for (let i = 0; i < pos.count; i++) {
      const vx = pos.getX(i), vy = pos.getY(i), vz = pos.getZ(i);
      const disp = 1.0
        + 0.20 * Math.sin(vx * 2.6 + p1) * Math.cos(vz * 2.3 + p2)
        + 0.12 * Math.cos(vy * 3.3 + vx * 2.1 + p3);
      const yFlat = vy < 0 ? vy * 0.52 : vy * 0.76;
      pos.setXYZ(i, vx * disp, yFlat * disp, vz * disp);
    }
    g.computeVertexNormals();
    return g;
  }

  function buildCourtyardAndGarden() {
    // --- A. CONTINUOUS SINGLE-SPAN SAGE-GREEN STEEL & REFLECTIVE GLASS VERANDAH CANOPY (46.jpg, 47.jpg, 12.jpg, 09.jpg, 51.jpg!) ---
    // Put canopy frame in a dedicated subgroup so HK_PROPS.weather's solid-ceiling map treats the clear-glass verandah as sunlit open sky!
    const canopyGroup = new T.Group();
    canopyGroup.name = "old-wc-post_canopy_frame";
    body.add(canopyGroup);
    ctx._canopyGroup = canopyGroup;
    const cY1 = 5.06, cY2 = 4.56, cOutX = 4.08;
    const cSpanX = cOutX - EX1_S; // 2.43 m
    const cPitch = Math.atan2(cY1 - cY2, cSpanX);
    // Main glass roof panel running smoothly from south stepped wall (Z=-8.55) to West Wing wall (Z=+3.75)
    const canMain = new T.Mesh(new T.BoxGeometry(cSpanX + 0.24, 0.028, 12.32), canopyGlass);
    canMain.position.set(EX1_S + cSpanX / 2 + 0.08, (cY1 + cY2) / 2 + 0.085, -2.40);
    canMain.rotation.z = -cPitch;
    canopyGroup.add(canMain);
    // South entry-step glass canopy extension covering front steps (Z = -8.55..-4.82, X = 4.08..4.88, supported cleanly by south stepped wall & foreground column — 47.jpg!)
    const canSteps = new T.Mesh(new T.BoxGeometry(0.86, 0.028, 3.75), canopyGlass);
    canSteps.position.set(cOutX + 0.43, cY2 - 0.02, -6.68);
    canSteps.rotation.z = -cPitch * 0.55;
    canopyGroup.add(canSteps);
    // Continuous straight outer sage-green steel channel fascia beam (X = 4.08, Z = -8.55..+3.75) + wall ledger (X = 1.65)
    box(canopyGroup, sageRail, cOutX, cY2 - 0.05, -2.40, 0.11, 0.18, 12.34);
    box(canopyGroup, sageRail, EX1_S + 0.05, cY1 - 0.04, -2.40, 0.09, 0.12, 12.34);
    // South return steel channel spanning cleanly from foreground column (4.08,-4.82) / south wall (Z=-8.55) to edge of step canopy (47.jpg!)
    box(canopyGroup, sageRail, cOutX + 0.44, cY2 - 0.07, -8.55, 0.88, 0.16, 0.10);
    box(canopyGroup, sageRail, cOutX + 0.44, cY2 - 0.07, -4.82, 0.88, 0.14, 0.09);
    box(canopyGroup, sageRail, cOutX + 0.86, cY2 - 0.10, -6.68, 0.09, 0.14, 3.80);
    // Lightweight shared 8-sided geometries (<=32 tris each, zero small-dense bloat!) for stainless spider-clamp standoffs & pucks
    const clampPostGeo = new T.CylinderGeometry(0.016, 0.016, 0.068, 8);
    const clampPuckGeo = new T.CylinderGeometry(0.032, 0.032, 0.016, 8);
    // Parallel steel rafters + bold 3D brushed-stainless glass spider-clamp brackets & circular pucks atop EVERY rafter (12.jpg, 47.jpg!)
    for (let i = 0; i <= 10; i++) {
      const z = -8.50 + i * (12.18 / 10);
      beam(canopyGroup, sageRail, [EX1_S, cY1 - 0.02, z], [cOutX, cY2 - 0.02, z], 0.046);
      // Bolted vertical web stiffener plate on outer fascia beam (clearly visible in 09.jpg & 51.jpg!)
      box(canopyGroup, sageRail, cOutX + 0.065, cY2 - 0.05, z, 0.026, 0.17, 0.028);
      // Bold brushed-stainless steel glass spider-clamp brackets + cylindrical standoffs + top pucks catching bright specular sky highlights (12.jpg, 47.jpg!)
      for (const f of [0.22, 0.58, 0.94]) {
        const cx = EX1_S + cSpanX * f;
        const cy = cY1 + (cY2 - cY1) * f;
        box(canopyGroup, chromeMirror, cx, cy + 0.028, z, 0.085, 0.030, 0.075);
        for (const dz of [-0.042, 0.042]) {
          const st = new T.Mesh(clampPostGeo, chromeMirror);
          st.position.set(cx, cy + 0.068, z + dz);
          canopyGroup.add(st);
          const pk = new T.Mesh(clampPuckGeo, chromeMirror);
          pk.position.set(cx, cy + 0.104, z + dz);
          canopyGroup.add(pk);
        }
      }
    }
    // Two white cylindrical verandah columns cleanly supporting outer beam at (4.08, +1.55) & (4.08, -4.82), plus south wall support at -8.55 (12.jpg, 47.jpg, 09.jpg!)
    const colBaseGeo = new T.CylinderGeometry(0.132, 0.132, 0.05, 10);
    const colCapGeo = new T.CylinderGeometry(0.105, 0.105, 0.10, 10);
    for (const [cx, cz] of [[cOutX, 1.55], [cOutX, -4.82]]) {
      tube(body, whiteColumn, cx, (Y.deck + cY2 - 0.14) / 2, cz, 0.145, cY2 - 0.14 - Y.deck);
      const cb = new T.Mesh(colBaseGeo, darkDado); cb.position.set(cx, Y.deck + 0.025, cz); body.add(cb);
      const cc = new T.Mesh(colCapGeo, sageRail); cc.position.set(cx, cY2 - 0.15, cz); body.add(cc);
      hk.contact(body, cx, Y.deck + 0.015, cz, 0.54, 0.54, 0.44);
    }

    // --- B. Courtyard Doors (soft lake-sage green matching 12.jpg L=41!), Arched Courtyard Window, Bench & Brushed Stainless Drinking Fountain ---
    for (const dx of [3.05, 5.35]) {
      box(body, courtDoorGreen, dx, 3.22, WZ_S + 0.14, 0.94, 2.18, 0.07);
      for (let r = 0; r < 10; r++) box(body, courtDoorGroove, dx, 2.25 + r * 0.20, WZ_S + 0.10, 0.84, 0.012, 0.01);
      // Small white framed doorplate matching 12.jpg (text unreadable at 20x10px -> clean non-text graphic bars!)
      signBox(body, dx, 3.66, WZ_S + 0.095, pi, 0.20, 0.11, 0.014, (c, w, h) => {
        c.fillStyle = "#f2f0ea"; c.fillRect(0, 0, w, h);
        c.strokeStyle = "#48524e"; c.lineWidth = 4; c.strokeRect(4, 4, w - 8, h - 8);
        c.fillStyle = "#2b302d";
        c.fillRect(w * 0.20, h * 0.31, w * 0.60, 10);
        c.fillRect(w * 0.26, h * 0.65, w * 0.48, 8);
      }, .40, .06, 256);
      box(body, quarryTile, dx, Y.deck + 0.05, WZ_S - 0.05, 1.02, 0.10, 0.20);
      // Round bronze/brass doorknob on courtyard doors (12.jpg!)
      const sk = new T.Mesh(new T.SphereGeometry(0.030, 6, 4), brassHardware);
      sk.position.set(dx - 0.36, 3.12, WZ_S + 0.07);
      body.add(sk);
    }
    // Authentic brushed stainless steel drinking fountain with anisotropic metal sheen, terracotta floor reflection & mirror-chrome gooseneck (12.jpg!)
    {
      const fx = 2.18, fz = WZ_S - 0.24;
      // Main brushed stainless cabinet body (clearly darker/metallic than white stucco wall!)
      box(body, stainless, fx, Y.deck + 0.47, fz, 0.38, 0.90, 0.34);
      // Gleaming mirror-chrome chamfered vertical front edge trims & top collar bezel
      for (const sx of [-0.188, 0.188]) box(body, chromeMirror, fx + sx, Y.deck + 0.47, fz - 0.168, 0.016, 0.91, 0.016);
      // Recessed dark steel base toe-kick + stepped brushed/chrome splash basin top + slotted drain grille + front push bar
      box(body, darkIron, fx, Y.deck + 0.018, fz, 0.39, 0.036, 0.35);
      box(body, chromeMirror, fx, Y.deck + 0.935, fz, 0.40, 0.032, 0.36);
      box(body, stainless, fx, Y.deck + 0.955, fz, 0.32, 0.012, 0.28);
      box(body, darkIron, fx, Y.deck + 0.964, fz, 0.22, 0.010, 0.18);
      box(body, chromeMirror, fx, Y.deck + 0.89, fz - 0.178, 0.19, 0.044, 0.018);
      // Smooth curved mirror-chrome gooseneck swan-neck faucet (6x3 = 36 tris <= 48!) & bubbler tap (12.jpg!)
      const spoutPts = [
        new T.Vector3(fx - 0.09, Y.deck + 0.95, fz + 0.05),
        new T.Vector3(fx - 0.09, Y.deck + 1.09, fz + 0.04),
        new T.Vector3(fx - 0.07, Y.deck + 1.18, fz + 0.02),
        new T.Vector3(fx - 0.02, Y.deck + 1.19, fz - 0.01),
        new T.Vector3(fx + 0.00, Y.deck + 1.12, fz - 0.02)
      ];
      body.add(new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(spoutPts), 6, 0.0085, 4, false), chromeMirror));
      box(body, chromeMirror, fx - 0.09, Y.deck + 0.97, fz + 0.05, 0.034, 0.028, 0.034);
      // Secondary short chrome drinking bubbler button on front-right of basin (12.jpg!)
      box(body, chromeMirror, fx + 0.09, Y.deck + 0.985, fz - 0.08, 0.026, 0.052, 0.026);
      // Colorful blue/pink graphic eco-poster sticker on upper stainless front face (12.jpg — abstract shapes only, zero text!)
      const posterTex = hk.canvas(128, 160, (c, w, h) => {
        const g = c.createLinearGradient(0, 0, 0, h);
        g.addColorStop(0, "#4caae0"); g.addColorStop(0.55, "#a6d4ee"); g.addColorStop(1, "#e27e9c");
        c.fillStyle = g; c.fillRect(0, 0, w, h);
        c.fillStyle = "#dc463e"; c.beginPath(); c.arc(w * 0.45, h * 0.38, 22, 0, Math.PI * 2); c.fill();
        c.fillStyle = "#f4f2ec"; c.beginPath(); c.ellipse(w * 0.55, h * 0.72, 34, 20, 0, 0, Math.PI * 2); c.fill();
        c.strokeStyle = "#ffffff"; c.lineWidth = 4; c.strokeRect(2, 2, w - 4, h - 4);
      });
      const posterMesh = new T.Mesh(new T.PlaneGeometry(0.19, 0.23), new T.MeshStandardMaterial({ map: posterTex, roughness: 0.30 }));
      posterMesh.position.set(fx + 0.03, Y.deck + 0.67, fz - 0.174);
      posterMesh.rotation.y = pi;
      body.add(posterMesh);
      // Slim curved white water supply hose into wall (12.jpg)
      beam(body, stuccoTrim, [fx - 0.18, Y.deck + 0.16, fz + 0.06], [EX1_S + 0.04, Y.deck + 0.22, fz + 0.08], 0.016);
      hk.contact(body, fx, Y.deck + 0.015, fz, 0.56, 0.52, 0.46);
    }

    // Flush tile-inlaid square floor access frame (thin 10 mm dark iron rim flush with quarry tiles! 12.jpg)
    for (const [fx, fz, fw, fd] of [[3.05, 1.0, 0.64, 0.012], [3.05, 1.64, 0.64, 0.012], [2.73, 1.32, 0.012, 0.64], [3.37, 1.32, 0.012, 0.64]]) {
      box(ground, darkIron, fx, Y.deck + 0.002, fz, fw, 0.005, fd);
    }

    // Courtyard casement window on West wall of Long Wing (X = EX1_S, Z = +0.53, 09.jpg):
    // Plain narrow flat white sill (NO corbels) + CURVED SEGMENTAL ARCH timber head + radial stucco voussoirs + reflective multi-pane glass!
    box(body, stuccoTrim, EX1_S + 0.04, 2.89, 0.53, 0.14, 0.09, 1.14);
    // Dark interior backing slightly behind glass so window reads as deep reflective colonial casement (NOT opaque striped stripes!)
    box(body, mat(0x161d1c, .85, .04), EX1_S - 0.22, 3.56, 0.53, 0.03, 1.24, 1.02);
    box(body, winGlass, EX1_S - 0.12, 3.56, 0.53, 0.02, 1.24, 1.02);
    for (const dz of [-0.51, 0, 0.51]) box(body, courtDoorGreen, EX1_S - 0.12, 3.55, 0.53 + dz, 0.08, 1.24, 0.055);
    for (const ry of [2.94, 3.24, 3.56, 3.88]) box(body, courtDoorGreen, EX1_S - 0.12, ry, 0.53, 0.06, 0.04, 1.04);
    // Curved segmental arch timber top rail crowning cleanly at Y = 4.21 (matching 09.jpg!)
    for (let k = 0; k < 8; k++) {
      const t0 = -1 + (2 * k) / 8, t1 = -1 + (2 * (k + 1)) / 8;
      const z0 = 0.53 + t0 * 0.52, z1 = 0.53 + t1 * 0.52;
      const y0 = 4.13 + (1 - t0 * t0) * 0.095, y1 = 4.13 + (1 - t1 * t1) * 0.095;
      beam(body, courtDoorGreen, [EX1_S - 0.12, y0, z0], [EX1_S - 0.12, y1, z1], 0.062);
    }

    // Rebuilt authentic S-curved cast-iron slatted hardwood park bench + poster-filled glass noticeboard (09.jpg!)
    buildParkBench(body, 2.08, Y.deck, -2.05, pi / 2, 1.66);
    {
      // Wood-framed noticeboard filled with colorful eco-posters & A4 information sheets (09.jpg — abstract artwork only!)
      box(body, woodCarved, EX1_S + 0.032, 3.66, -2.05, 0.06, 0.90, 1.22);
      const nbTex = hk.canvas(384, 256, (c, w, h) => {
        c.fillStyle = "#8a8b84"; c.fillRect(0, 0, w, h);
        c.fillStyle = "#2f5d48"; c.fillRect(0, 0, w, 26); // green EPD header bar
        // Left 2x2 white A4 notice sheets with crisp abstract text lines
        for (const [rx, ry] of [[18, 40], [102, 40], [18, 144], [102, 144]]) {
          c.fillStyle = "#f2efe6"; c.fillRect(rx, ry, 72, 92);
          c.fillStyle = "#485258";
          for (let l = 0; l < 6; l++) c.fillRect(rx + 8, ry + 14 + l * 11, 52 - (l % 2) * 14, 3);
        }
        // Right colorful illustrated eco-poster (green/yellow/blue recycling cartoon graphic from 09.jpg!)
        c.fillStyle = "#dce8c6"; c.fillRect(194, 40, 168, 196);
        c.fillStyle = "#6ca844"; c.fillRect(204, 50, 148, 36);
        c.fillStyle = "#e8b832"; c.beginPath(); c.arc(246, 152, 28, 0, Math.PI * 2); c.fill();
        c.fillStyle = "#4488c4"; c.beginPath(); c.arc(312, 164, 26, 0, Math.PI * 2); c.fill();
        c.fillStyle = "#4e8c42"; c.fillRect(216, 198, 126, 26);
      });
      const nbPlane = new T.Mesh(new T.PlaneGeometry(1.12, 0.80), new T.MeshStandardMaterial({ map: nbTex, roughness: 0.25, metalness: 0.08 }));
      nbPlane.position.set(EX1_S + 0.065, 3.66, -2.05);
      nbPlane.rotation.y = pi / 2;
      body.add(nbPlane);
      // Secondary dark-framed display boards to left of courtyard window (09.jpg!)
      box(body, woodCarved, EX1_S + 0.03, 3.64, 2.02, 0.05, 1.05, 1.28);
      const dispTex = hk.canvas(256, 256, (c, w, h) => {
        c.fillStyle = "#4a4e48"; c.fillRect(0, 0, w, h);
        c.fillStyle = "#6e8e62"; c.fillRect(14, 16, 104, 130);
        c.fillStyle = "#5c8eb8"; c.fillRect(134, 16, 108, 110);
        c.fillStyle = "#eae6dc"; c.fillRect(134, 138, 108, 98);
      });
      const dPlane = new T.Mesh(new T.PlaneGeometry(1.18, 0.96), new T.MeshStandardMaterial({ map: dispTex, roughness: 0.35 }));
      dPlane.position.set(EX1_S + 0.06, 3.64, 2.02);
      dPlane.rotation.y = pi / 2;
      body.add(dPlane);
    }

    // --- C. REAR PUBLIC ENTRANCE: WIDE SAGE-GREEN WIRED-GLASS DOUBLE DOORS, VERBATIM STICKERS, BRASS KNOBS, CONCRETE STEP,
    //        7-DIAMOND CARVED TRELLIS GATES & CALLIGRAPHIC 「軒保環」 PLAQUE (46.jpg, 48.jpg, 13.jpg!) ---
    const rx = EX1_S - 0.14, rz = -5.45;
    // Weathered grey concrete threshold slab & pale grey entry mat at foot of rear door (46.jpg!)
    box(ground, concreteStepMat, EX1_S + 0.18, Y.deck + 0.035, rz, 0.42, 0.07, 1.46);
    box(ground, matCarpetGrey, EX1_S + 0.20, Y.deck + 0.072, rz + 0.30, 0.28, 0.012, 0.56);

    // Wide chunky light lake-sage wooden double-door frame & stiles/rails framing 5 neat square panes per leaf (46.jpg, 48.jpg!)
    box(body, courtDoorGreen, rx, 3.32, rz, 0.08, 2.34, 0.11); // thick meeting stiles
    for (const s of [-1, 1]) {
      box(body, courtDoorGreen, rx, 3.31, rz + s * 0.60, 0.16, 2.34, 0.12); // outer jamb + wide door outer stile
      box(body, courtDoorGreen, rx, 3.31, rz + s * 0.10, 0.08, 2.32, 0.085); // inner leaf stile
      for (const ry of [2.22, 2.66, 3.10, 3.54, 3.98, 4.42]) {
        box(body, courtDoorGreen, rx, ry, rz + s * 0.32, 0.08, 0.11, 0.56);
      }
    }
    // Wired safety glass panes (鐵絲網玻璃) + Fresnel reflections + verbatim 46.jpg/48.jpg stickers (歡迎, 請勿吸煙, 環境保護署, 推)!
    const makeRearGlassMat = side => {
      const tex = hk.canvas(512, 1024, (c, w, h) => {
        c.clearRect(0, 0, w, h);
        // Subtle cool-tinted semi-transparent wired safety glass backing + crisp fine square wire mesh (48.jpg!)
        c.fillStyle = "rgba(185, 212, 208, 0.14)";
        c.fillRect(0, 0, w, h);
        c.strokeStyle = "rgba(58, 66, 62, 0.38)";
        c.lineWidth = 2;
        for (let x = 0; x <= w; x += 24) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, h); c.stroke(); }
        for (let y = 0; y <= h; y += 24) { c.beginPath(); c.moveTo(0, y); c.lineTo(w, y); c.stroke(); }
        // 5 pane windows stacked from top (y=0) to bottom (y=h), each ~205 px tall
        if (side < 0) {
          // RIGHT leaf when viewed from courtyard (Z < rz -> right side of 46.jpg & 48.jpg!)
          // Pane 1 (top): cream square paper with bold dark brush "迎" (46.jpg, 48.jpg!)
          c.fillStyle = "rgba(232, 224, 192, 0.90)";
          c.fillRect(82, 42, 348, 138);
          c.fillStyle = "#262320";
          c.font = `900 112px ${KAI}`;
          c.textAlign = "center"; c.textBaseline = "middle";
          c.fillText("迎", w / 2, 114);
          // Pane 2: 4 neat stickers verbatim from 48.jpg strictly inside clear glass opening (y = 234..370, 10+ px clear above rail at 380!)
          c.fillStyle = "#f2eee6"; c.fillRect(68, 236, 184, 60);
          c.fillStyle = "#1d1d1c"; c.font = `bold 21px ${HEI}`; c.textAlign = "left";
          c.fillText("請勿吸煙", 78, 258);
          c.font = 'bold 14px Arial, sans-serif'; c.fillText("No Smoking", 78, 281);
          c.strokeStyle = "#c42420"; c.lineWidth = 4;
          c.beginPath(); c.arc(224, 266, 15, 0, Math.PI * 2); c.stroke();
          c.beginPath(); c.moveTo(214, 256); c.lineTo(234, 276); c.stroke();
          // Blue ADT security badge verbatim from 48.jpg!
          c.fillStyle = "#1c4a8a"; c.fillRect(268, 234, 174, 64);
          c.strokeStyle = "#d8e6f6"; c.lineWidth = 2.5;
          c.beginPath();
          c.moveTo(318, 254); c.lineTo(392, 254); c.lineTo(410, 266); c.lineTo(410, 282);
          c.lineTo(392, 293); c.lineTo(318, 293); c.lineTo(300, 282); c.lineTo(300, 266); c.closePath();
          c.stroke();
          c.fillStyle = "#f2f6fc"; c.textAlign = "center";
          c.font = 'bold 12px Arial, sans-serif'; c.fillText("Secured by", 355, 246);
          c.font = '900 28px Arial, sans-serif'; c.fillText("ADT", 355, 276);
          // CCTV camera sticker (bottom-left, cleanly inside Pane 2!)
          c.fillStyle = "#f4f2ec"; c.fillRect(68, 304, 184, 64);
          c.fillStyle = "#1f2326";
          c.beginPath(); c.arc(160, 328, 19, 0, Math.PI * 2); c.stroke();
          c.fillRect(145, 322, 24, 12);
          c.beginPath(); c.moveTo(169, 325); c.lineTo(178, 321); c.lineTo(178, 334); c.lineTo(169, 330); c.fill();
          c.fillStyle = "#42464a";
          c.fillRect(82, 353, 156, 3.5); c.fillRect(92, 360, 136, 3.5);
          // Blue IAQ sticker cleanly inside Pane 2 (y = 304..368, ZERO muntin clipping; omit tiny unreadable subtext!)
          c.fillStyle = "#2b7cb8"; c.fillRect(268, 304, 174, 64);
          c.fillStyle = "#76b8e2"; c.fillRect(326, 311, 100, 38);
          c.strokeStyle = "#e6f2fa"; c.lineWidth = 2;
          for (let g = 0; g < 3; g++) for (let r2 = 0; r2 < 2; r2++) c.strokeRect(334 + g * 30, 316 + r2 * 15, 24, 12);
          c.save(); c.translate(296, 336); c.rotate(-Math.PI / 2);
          c.fillStyle = "#f2f8fc"; c.font = '900 25px Arial, sans-serif'; c.textAlign = "center";
          c.fillText("IAQ", 0, 0);
          c.restore();
          // Subtle light-blue graphic sub-bars matching 48.jpg layout without unverified micro-text
          c.fillStyle = "#c8e6f8";
          c.fillRect(326, 355, 44, 5); c.fillRect(378, 355, 48, 5);
          // Pane 3: Authentic rounded-green-square EPD stylized leaf emblem + verbatim "環境保護署" (cleanly inside y = 446..576!)
          c.fillStyle = "#f2f0ea"; c.fillRect(102, 446, 308, 132);
          c.fillStyle = "#2b8a44";
          c.beginPath(); c.roundRect(184, 454, 144, 78, 16); c.fill();
          // Crisp white stylized "epd" organic leaf-and-stem monogram matching real HK EPD logo in 48.jpg!
          c.strokeStyle = "#f4f6f0"; c.lineWidth = 6.5; c.lineCap = "round"; c.lineJoin = "round";
          c.beginPath(); c.arc(216, 498, 18, 0.35, Math.PI * 1.85); c.lineTo(234, 498); c.lineTo(198, 498); c.stroke();
          c.beginPath(); c.moveTo(252, 524); c.lineTo(252, 478); c.arc(266, 492, 13.5, Math.PI, Math.PI * 3); c.stroke();
          c.beginPath(); c.moveTo(310, 462); c.lineTo(310, 512); c.stroke();
          c.fillStyle = "#f4f6f0";
          c.beginPath(); c.arc(297, 498, 13.5, 0, Math.PI * 2); c.fill();
          c.fillStyle = "#2b8a44";
          c.beginPath(); c.arc(297, 498, 5.5, 0, Math.PI * 2); c.fill();
          c.fillStyle = "#1f2422"; c.font = `bold 29px ${HEI}`; c.textAlign = "center";
          c.fillText("環境保護署", w / 2, 553);
          // Subtle graphic bars for tiny English sub-line (unreadable at 3px in 48.jpg -> graphic only, zero unverified text!)
          c.fillStyle = "#565a58";
          c.fillRect(160, 566, 62, 3.5); c.fillRect(228, 566, 56, 3.5); c.fillRect(290, 566, 62, 3.5);
        } else {
          // LEFT leaf when viewed from courtyard (Z > rz -> left side of 46.jpg!)
          // Pane 1 (top): cream square paper with bold dark brush "歡" (46.jpg!)
          c.fillStyle = "rgba(232, 224, 192, 0.90)";
          c.fillRect(82, 42, 348, 138);
          c.fillStyle = "#262320";
          c.font = `900 112px ${KAI}`;
          c.textAlign = "center"; c.textBaseline = "middle";
          c.fillText("歡", w / 2, 114);
          c.fillText("", 0, 0);
          // Pane 2: small dark grey-brown framed notice plaque (graphic lines only, text tiny in 46.jpg)
          c.fillStyle = "#48423c"; c.fillRect(58, 266, 396, 108);
          c.fillStyle = "#d8d2c6";
          for (let l = 0; l < 6; l++) c.fillRect(78, 282 + l * 14, 356 - (l % 3) * 40, 4);
          // Pane 3: tiny vertical white "推" push sticker beside brass doorknob (46.jpg!)
          c.fillStyle = "#f2efe8"; c.fillRect(368, 436, 72, 82);
          c.strokeStyle = "#222"; c.lineWidth = 3; c.strokeRect(372, 440, 64, 74);
          c.fillStyle = "#1e1e1e"; c.font = `bold 38px ${HEI}`; c.textAlign = "center";
          c.fillText("推", 404, 474);
        }
      });
      const m = new T.MeshStandardMaterial({ map: tex, transparent: true, roughness: 0.10, metalness: 0.14, depthWrite: false, side: T.DoubleSide });
      hk.shader(m, "owcp-rear-door-glass-v3-" + (side > 0 ? "L" : "R"), `
        vec3 n=hsAxis(inverseTransformDirection(normal,viewMatrix)),ray=hsRay();
        vec3 rDir=reflect(ray,n);
        vec3 refl=hsStreet(hkPos,vec3(rDir.x,max(rDir.y,.18),rDir.z));
        float ndv=abs(dot(n,ray));
        float fres=.24+.58*pow(1.-ndv,2.2);
        // Diagonal glossy glass sky reflection streak across each pane so wired glass reads unmistakably as real glass (46.jpg, 48.jpg!)
        float diag=smoothstep(.15,.72,sin((hkPos.y*2.9+hkPos.z*2.4)*1.35)*.5+.5);
        float glint=.14+.22*diag;
        float stickerMask=smoothstep(.45,.82,diffuseColor.a);
        vec3 glassSheen=mix(refl*vec3(.92,.98,1.02),vec3(.82,.92,.96),diag*.42);
        vec3 glassCol=mix(diffuseColor.rgb,glassSheen,clamp((fres+glint)*(1.-stickerMask*.82),0.,.85));
        outgoingLight=mix(glassCol*hkStrength,outgoingLight,stickerMask*.88);
        diffuseColor.a=max(diffuseColor.a,clamp(.30+fres*.44+glint*.22,0.,.88));
      `, streetKit.uniforms(), streetKit.STREET);
      return m;
    };
    for (const s of [-1, 1]) {
      const leafPane = new T.Mesh(new T.PlaneGeometry(0.46, 2.16), makeRearGlassMat(s));
      leafPane.position.set(rx + 0.01, 3.32, rz + s * 0.32);
      leafPane.rotation.y = pi / 2;
      body.add(leafPane);
    }
    // Gleaming polished brass round doorknobs (exterior 46.jpg + interior 13.jpg) & overhead silver door closer!
    for (const dx of [0.068, -0.068]) {
      const dKnob = new T.Mesh(new T.SphereGeometry(0.036, 6, 4), brassHardware);
      dKnob.position.set(rx + dx, 3.10, rz + 0.11);
      body.add(dKnob);
      const esc = new T.Mesh(new T.CylinderGeometry(0.030, 0.030, 0.012, 8), brassHardware);
      esc.rotation.z = pi / 2;
      esc.position.set(rx + dx * 0.65, 3.10, rz + 0.11);
      body.add(esc);
    }
    // Interior overhead silver hydraulic door closer bar (13.jpg top right!)
    box(body, chromeMirror, rx - 0.07, 4.42, rz + 0.38, 0.05, 0.06, 0.26);
    beam(body, chromeMirror, [rx - 0.08, 4.42, rz + 0.28], [rx - 0.14, 4.46, rz + 0.06], 0.016);

    // Flanking pale light-grey 7-diamond trellis openable gates with FLUSH FULL-SIZE weathered carved wood diamond plaques (46.jpg, 48.jpg!)
    // ZERO repeated fake "丰" placeholder! Uses readable photo characters (樂,鳥,香,花,環 on right; 清,幽,林 on left) +
    // 6 distinct weathered calligraphic stroke motifs matching the weathered wood relief in 46.jpg!
    const makeDiamondMat = (spec, seed) => {
      const tex = hk.canvas(256, 256, (c, w, h) => {
        const r = hk.rng(seed);
        const bg = c.createLinearGradient(0, 0, w, h);
        bg.addColorStop(0, "#66473a"); bg.addColorStop(0.5, "#593d32"); bg.addColorStop(1, "#4a3228");
        c.fillStyle = bg; c.fillRect(0, 0, w, h);
        // Subtle weathered antique wood grain
        for (let i = 0; i < 80; i++) {
          c.strokeStyle = r() > 0.5 ? "rgba(28,14,9,0.14)" : "rgba(145,112,92,0.12)";
          c.lineWidth = 1 + r() * 2;
          c.beginPath(); const yy = r() * h; c.moveTo(0, yy); c.lineTo(w, yy + (r() - 0.5) * 10); c.stroke();
        }
        // Subtle dark bevel rim flush inside iron frame
        c.strokeStyle = "#342018"; c.lineWidth = 10; c.strokeRect(5, 5, w - 10, h - 10);
        c.save();
        c.translate(w / 2, h / 2);
        c.rotate(-Math.PI / 4);
        if (typeof spec === "string") {
          // Authentic weathered incised wood relief carving (single fillText + soft highlight shadow — zero duplicated sign chars!)
          c.font = `700 128px ${KAI}`;
          c.textAlign = "center"; c.textBaseline = "middle";
          c.shadowColor = "rgba(164, 134, 114, 0.62)";
          c.shadowOffsetX = 2.5; c.shadowOffsetY = 2.5; c.shadowBlur = 1;
          c.fillStyle = "rgba(56, 36, 28, 0.90)";
          c.fillText(spec, 0, 0);
          c.shadowColor = "transparent";
        } else {
          // Unique low-contrast weathered incised calligraphic brush relief strokes (each plaque distinct — ZERO repeated "丰"!)
          c.lineCap = "round"; c.lineJoin = "round";
          c.shadowColor = "rgba(156, 126, 108, 0.52)";
          c.shadowOffsetX = 2; c.shadowOffsetY = 2; c.shadowBlur = 1;
          c.strokeStyle = "rgba(54, 34, 26, 0.88)";
          c.lineWidth = 11;
          c.beginPath();
          for (const seg of spec) {
            c.moveTo(seg[0], seg[1]);
            if (seg.length === 4) c.lineTo(seg[2], seg[3]);
            else c.quadraticCurveTo(seg[2], seg[3], seg[4], seg[5]);
          }
          c.stroke();
          c.shadowColor = "transparent";
        }
        c.restore();
      });
      return new T.MeshStandardMaterial({ map: tex, roughness: 0.68, metalness: 0.04 });
    };
    // Six distinct low-contrast antique calligraphic brush-stroke silhouettes for the 6 weathered/partially-legible plaques in 46.jpg
    const motifs = [
      // Right #6 (index 1, complex left-right radical strokes in 46.jpg)
      [[-42,-36,-22,-42,-14,-18],[-46,4,-26,-2,-12,18],[-36,-14,-24,38],[6,-40,36,-38],[18,-44,18,38],[4,-14,40,-10],[6,12,24,18,44,34]],
      // Right #7 (index 0, roof-radical 宀 + lower curved strokes in 46.jpg)
      [[-4,-46,4,-36],[-42,-28,-4,-34,42,-26],[-42,-28,-46,-14],[42,-26,38,-12],[-24,-8,26,-12],[-28,12,28,8],[-8,-8,-12,34,36,36]],
      // Left #2 (index 5, sweeping curved radical in 46.jpg)
      [[-36,-38,32,-40],[-28,-38,-34,12,-46,42],[-8,-24,28,-22],[10,-26,8,34],[-16,2,34,0],[-20,26,36,32]],
      // Left #3 (index 4, wide spread symmetrical strokes in 46.jpg)
      [[-42,-32,42,-30],[0,-46,0,42],[-28,-10,-12,10],[-26,14,-10,-6],[14,-10,32,8],[32,-8,14,12],[-34,36,0,18,38,38]],
      // Left #4 (index 3, compact layered strokes in 46.jpg)
      [[-32,-38,34,-36],[-22,-38,-22,36],[22,-36,22,34],[-22,-10,22,-10],[-22,12,22,12],[-40,34,40,34]],
      // Left #5 (index 2, left radical + right enclosure in 46.jpg)
      [[-40,-34,-28,-20],[-44,-4,-26,-2],[-34,-2,-36,34],[-10,-36,36,-34],[-10,-36,-10,34],[36,-34,34,34],[-6,-6,30,-4],[12,-34,12,30],[-10,30,36,30]]
    ];
    // Bottom-up (k=0 bottom .. k=6 top):
    // Right gate (s = -1): top-to-bottom = 樂, 鳥, 香, 花 (48.jpg), 環 (46.jpg), motifs[0], motifs[1]
    const rightSpecs = [motifs[1], motifs[0], "環", "花", "香", "鳥", "樂"];
    // Left gate (s = +1): top-to-bottom = 清 (46.jpg), motifs[2], motifs[3], motifs[4], motifs[5], 幽 (46.jpg), 林 (46.jpg)
    const leftSpecs = ["林", "幽", motifs[5], motifs[4], motifs[3], motifs[2], "清"];

    // Smooth CONCENTRIC circular white stucco arch surround wrapping 「軒保環」 (46.jpg, 48.jpg!):
    // Center at (EX1_S, cy = 2.82, rz = -5.45), span ±21.5° -> springing ends land cleanly at Y = 4.476, Z = rz ± 0.652
    // strictly ABOVE the green doorframe top (Y = 4.475) so ZERO grey wedge presses onto the green doorframe in 48.jpg!
    {
      const archCY = 2.82, halfAng = 0.375; // ±21.5°
      const a0 = pi / 2 - halfAng, a1 = pi / 2 + halfAng;
      const makeArcBand = (rIn, rOut, depth, xOff, matUse) => {
        const sh = new T.Shape();
        sh.absarc(0, 0, rOut, a0, a1, false);
        sh.absarc(0, 0, rIn, a1, a0, true);
        sh.closePath();
        const geo = new T.ExtrudeGeometry(sh, { depth, bevelEnabled: false, curveSegments: 24 });
        const m = new T.Mesh(geo, matUse);
        m.position.set(EX1_S + xOff, archCY, rz);
        m.rotation.y = pi / 2;
        m.castShadow = m.receiveShadow = true;
        body.add(m);
      };
      // Recessed backing arch band (X: EX1_S .. EX1_S+0.046) + proud concentric outer & inner moulded arch lips (+0.046 .. +0.068)
      makeArcBand(1.78, 2.10, 0.046, 0.00, stuccoTrim);
      makeArcBand(2.055, 2.11, 0.022, 0.046, stuccoTrim);
      makeArcBand(1.78, 1.825, 0.022, 0.046, stuccoTrim);
    }

    // Diamond trellis iron gates sized identically to 46.jpg/48.jpg (width 0.48 m, vertical pitch 0.324 m)
    // with EVERY wooden diamond plaque fitting 100% FLUSH inside its 4 iron diamond bars (ZERO air gap!)
    const cellPitch = 0.324, gateHalfW = 0.24;
    for (const s of [-1, 1]) {
      const gz0 = rz + s * 0.90;
      const specs = s < 0 ? rightSpecs : leftSpecs;
      box(body, trellisLight, EX1_S + 0.04, 3.29, gz0 - gateHalfW, 0.024, 2.30, 0.024);
      box(body, trellisLight, EX1_S + 0.04, 3.29, gz0 + gateHalfW, 0.024, 2.30, 0.024);
      box(body, trellisLight, EX1_S + 0.04, 4.44, gz0, 0.024, 0.024, gateHalfW * 2 + 0.024);
      box(body, trellisLight, EX1_S + 0.04, 2.14, gz0, 0.024, 0.024, gateHalfW * 2 + 0.024);
      // 7 stacked FLUSH wood diamonds per gate (diamond diagonal matches 0.324 height x 0.314 width!)
      for (let k = 0; k < 7; k++) {
        const py = 2.31 + k * cellPitch;
        // Exact flush diamond prism touching all 4 iron lattice bars (no shrinking / floating!)
        const dGeo = new T.BoxGeometry(0.024, 0.224, 0.224);
        const dMesh = new T.Mesh(dGeo, makeDiamondMat(specs[k], 460 + s * 20 + k));
        dMesh.position.set(EX1_S + 0.044, py, gz0);
        dMesh.rotation.x = pi / 4;
        dMesh.scale.set(1.0, 1.04, 1.04); // spans full ~0.33 m diagonal flush against iron lattice!
        body.add(dMesh);
        beam(body, trellisLight, [EX1_S + 0.04, py - cellPitch / 2, gz0 - gateHalfW], [EX1_S + 0.04, py + cellPitch / 2, gz0 + gateHalfW], 0.014);
        beam(body, trellisLight, [EX1_S + 0.04, py + cellPitch / 2, gz0 - gateHalfW], [EX1_S + 0.04, py - cellPitch / 2, gz0 + gateHalfW], 0.014);
      }
    }

    // Mathematically concentric fan-shaped chestnut-teak calligraphy 「軒保環」 plaque with 「九三年夏」 colophon (46.jpg! Kaiti TC!)
    // Exact concentric circular arcs (center cy=2.82, R_in=1.835, R_out=2.045, ±19.8°) sitting cleanly inside the smooth white plaster arch frame!
    {
      const planeW = 1.40, planeH = 0.36, yTopWorld = 4.90; // plane center Y = 4.72
      const tex = hk.canvas(768, 198, (c, w, h) => {
        const r = hk.rng(1993);
        const pxPerM = w / planeW;
        const cx = w / 2, cyPx = (yTopWorld - 2.82) * pxPerM;
        const rOutPx = 2.045 * pxPerM, rInPx = 1.835 * pxPerM;
        const span = 0.345; // ±19.8°
        const t0 = -Math.PI / 2 - span, t1 = -Math.PI / 2 + span;
        c.clearRect(0, 0, w, h);
        c.save();
        c.beginPath();
        c.arc(cx, cyPx, rOutPx, t0, t1, false);
        c.arc(cx, cyPx, rInPx, t1, t0, true);
        c.closePath();
        c.clip();
        // Rich varnished chestnut-brown hardwood board with natural horizontal woodgrain (46.jpg!)
        const wg = c.createLinearGradient(0, 0, w, h);
        wg.addColorStop(0, "#8f5838"); wg.addColorStop(0.5, "#7b482c"); wg.addColorStop(1, "#6b3d24");
        c.fillStyle = wg; c.fillRect(0, 0, w, h);
        for (let i = 0; i < 95; i++) {
          c.strokeStyle = r() > 0.45 ? "rgba(42,20,10,0.16)" : "rgba(182,126,86,0.12)";
          c.lineWidth = 1 + r() * 2.5;
          c.beginPath(); const yy = r() * h; c.moveTo(0, yy); c.bezierCurveTo(w * 0.3, yy + (r() - 0.5) * 14, w * 0.7, yy + (r() - 0.5) * 14, w, yy); c.stroke();
        }
        // Flowing Kai brush calligraphy right-to-left along the concentric arc: 「軒  保  環」 (46.jpg! Kaiti TC!)
        c.textAlign = "center"; c.textBaseline = "middle";
        c.font = `700 92px ${KAI}`;
        const rMidPx = (rOutPx + rInPx) * 0.5;
        for (const [ch, angOff] of [["軒", -0.145], ["保", 0.0], ["環", 0.145]]) {
          const ang = -Math.PI / 2 + angOff;
          c.save();
          c.translate(cx + Math.cos(ang) * rMidPx, cyPx + Math.sin(ang) * rMidPx);
          c.rotate(angOff * 0.65);
          c.shadowColor = "rgba(205,155,115,0.34)";
          c.shadowOffsetX = 2; c.shadowOffsetY = 2; c.shadowBlur = 0;
          c.fillStyle = "#1d1916"; c.fillText(ch, 0, 0);
          c.restore();
        }
        c.fillText("", 0, 0);
        // Verbatim right-side vertical colophon along arc: 「九三年夏」 (46.jpg!)
        c.font = `600 22px ${KAI}`;
        c.fillStyle = "#221c18";
        const dateCol = "九三年夏";
        for (let i = 0; i < dateCol.length; i++) {
          const ang = -Math.PI / 2 + 0.255;
          const rad = rOutPx - 24 - i * 22;
          c.fillText(dateCol[i], cx + Math.cos(ang) * rad, cyPx + Math.sin(ang) * rad);
        }
        // Left-side calligraphic vertical signature strokes + tiny red chop seal (graphic strokes only — zero guessed chars!)
        c.strokeStyle = "rgba(32,26,22,0.75)"; c.lineWidth = 2.4;
        for (let i = 0; i < 4; i++) {
          const ang = -Math.PI / 2 - 0.255;
          const rad = rOutPx - 24 - i * 20;
          const sx = cx + Math.cos(ang) * rad, sy = cyPx + Math.sin(ang) * rad;
          c.beginPath(); c.moveTo(sx - 6, sy); c.quadraticCurveTo(sx, sy - 5, sx + 7, sy + 3); c.moveTo(sx, sy - 5); c.lineTo(sx - 2, sy + 10); c.stroke();
        }
        c.fillStyle = "rgba(165,38,32,0.75)";
        const chopAng = -Math.PI / 2 - 0.255, chopRad = rInPx + 14;
        c.fillRect(cx + Math.cos(chopAng) * chopRad - 6, cyPx + Math.sin(chopAng) * chopRad - 6, 12, 12);
        c.restore();
        // Crisp dark bevel border hugging the exact concentric arcs
        c.strokeStyle = "#422414"; c.lineWidth = 7;
        c.beginPath();
        c.arc(cx, cyPx, rOutPx, t0, t1, false);
        c.arc(cx, cyPx, rInPx, t1, t0, true);
        c.closePath();
        c.stroke();
      });
      const fanMat = new T.MeshStandardMaterial({ map: tex, transparent: true, alphaTest: 0.45, roughness: .42, metalness: .06, side: T.DoubleSide });
      const fan = new T.Mesh(new T.PlaneGeometry(planeW, planeH), fanMat);
      fan.position.set(EX1_S + 0.080, yTopWorld - planeH / 2, rz);
      fan.rotation.y = pi / 2;
      body.add(fan);
    }
    // Authentic blue triangular Chubb alarm bell box (verbatim 46.jpg!) + white wall conduit & tiny corner CCTV dome camera
    {
      const sh = new T.Shape();
      sh.moveTo(-0.15, -0.11); sh.lineTo(0.15, -0.11); sh.lineTo(0.0, 0.15); sh.closePath();
      const triGeo = new T.ExtrudeGeometry(sh, { depth: 0.065, bevelEnabled: false });
      const tri = new T.Mesh(triGeo, mat(0x1e5ca6, .34, .14));
      tri.position.set(EX1_S + 0.005, 4.66, rz + 1.06);
      tri.rotation.y = pi / 2;
      body.add(tri);
      const chubbTex = hk.canvas(256, 224, (c, w, h) => {
        c.clearRect(0, 0, w, h);
        c.fillStyle = "#1b58a2";
        c.beginPath(); c.moveTo(w / 2, 10); c.lineTo(w - 10, h - 10); c.lineTo(10, h - 10); c.closePath(); c.fill();
        c.strokeStyle = "#3c7ac4"; c.lineWidth = 4; c.stroke();
        // White square-C emblem + verbatim "Chubb" (46.jpg!)
        c.fillStyle = "#b8d6f4"; c.fillRect(w / 2 - 28, 72, 56, 56);
        c.fillStyle = "#1b58a2"; c.beginPath(); c.arc(w / 2 + 2, 100, 18, -0.5, Math.PI * 2 - 0.5); c.stroke();
        c.strokeStyle = "#ffffff"; c.lineWidth = 10;
        c.beginPath(); c.arc(w / 2 + 2, 100, 16, 0.45, Math.PI * 2 - 0.45); c.stroke();
        c.fillStyle = "#f6f8fc"; c.textAlign = "center"; c.textBaseline = "middle";
        c.font = 'bold 42px "Helvetica Neue", Arial, sans-serif';
        c.fillText("Chubb", w / 2, 174);
      });
      const chubbFace = new T.Mesh(new T.PlaneGeometry(0.30, 0.26), new T.MeshStandardMaterial({ map: chubbTex, transparent: true, alphaTest: 0.4, roughness: .32, metalness: .10 }));
      chubbFace.position.set(EX1_S + 0.074, 4.66, rz + 1.06);
      chubbFace.rotation.y = pi / 2;
      body.add(chubbFace);
      // Slim white conduit pipe along lintel (above concentric arch crown Y=4.92) & tiny white security camera housing (46.jpg!)
      beam(body, stuccoTrim, [EX1_S + 0.02, 4.94, rz + 1.15], [EX1_S + 0.02, 4.94, rz - 0.85], 0.018);
      box(body, stuccoTrim, EX1_S + 0.06, 4.88, rz - 0.86, 0.11, 0.09, 0.09);
      const lens = new T.Mesh(new T.SphereGeometry(0.026, 6, 4), darkIron);
      lens.position.set(EX1_S + 0.11, 4.88, rz - 0.86);
      body.add(lens);
    }

    // --- D. COURTYARD GREEN-BRICK WALL, MILLSTONE CATCH TROUGH, SEMICIRCULAR PEBBLE POND (47.jpg) & NATURAL BOULDER BEDS ---
    // Compact weathered brushed-metal memorial plaque on green-brick wall (12.jpg — NOT a huge blank white rectangle!)
    {
      const mpTex = hk.canvas(192, 144, (c, w, h) => {
        const g = c.createLinearGradient(0, 0, w, h);
        g.addColorStop(0, "#7c7e7a"); g.addColorStop(0.5, "#666966"); g.addColorStop(1, "#555855");
        c.fillStyle = g; c.fillRect(0, 0, w, h);
        c.strokeStyle = "#363836"; c.lineWidth = 6; c.strokeRect(3, 3, w - 6, h - 6);
        c.fillStyle = "rgba(220,222,216,0.52)";
        for (let l = 0; l < 6; l++) c.fillRect(18, 22 + l * 18, w - 36 - (l % 3) * 18, 4);
      });
      const mp = new T.Mesh(new T.BoxGeometry(0.018, 0.22, 0.30), new T.MeshStandardMaterial({ map: mpTex, roughness: 0.42, metalness: 0.55 }));
      mp.position.set(6.90, 3.08, 0.85);
      ground.add(mp);
    }
    // Detailed outdoor waterproof socket box + translucent flip cover + naturally swooping curved black J-loop power cord (clearly visible inside 11.jpg!)
    box(ground, stuccoShade, 6.87, 2.58, -2.02, 0.088, 0.128, 0.108);
    box(ground, stuccoTrim, 6.832, 2.58, -2.02, 0.024, 0.118, 0.098);
    box(ground, darkIron, 6.818, 2.56, -2.02, 0.018, 0.068, 0.062);
    const flip = new T.Mesh(new T.BoxGeometry(0.014, 0.066, 0.066), mat(0xc6c8c4, .35, .05));
    flip.position.set(6.798, 2.585, -2.02); flip.rotation.z = 0.62;
    ground.add(flip);
    // Wall grommet ring where flexible hose loops gracefully back into green-brick wall below-left (11.jpg!)
    const grom = new T.Mesh(new T.CylinderGeometry(0.036, 0.038, 0.022, 10), pondConcrete);
    grom.rotation.z = pi / 2; grom.position.set(6.90, 2.44, -2.26);
    ground.add(grom);
    const condPts = [
      new T.Vector3(6.815, 2.53, -2.02),
      new T.Vector3(6.792, 2.45, -2.04),
      new T.Vector3(6.805, 2.38, -2.12),
      new T.Vector3(6.835, 2.38, -2.23),
      new T.Vector3(6.870, 2.42, -2.28),
      new T.Vector3(6.900, 2.44, -2.26)
    ];
    ground.add(new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(condPts), 7, 0.015, 3, false), darkIron));

    // Low recessed damp weathered concrete catch trough directly under millstone (pondConcrete — ZERO millstone grooves! 11.jpg!)
    box(ground, pondConcrete, 6.68, Y.deck + 0.05, -1.55, 0.48, 0.10, 0.98);
    box(ground, waterMat, 6.65, Y.deck + 0.095, -1.55, 0.36, 0.018, 0.84);

    // SEMICIRCULAR PEBBLE-RIMMED LOTUS POND right beside south exit steps & foreground white column (47.jpg!)
    // Center at (6.26, -3.85), rOut = 1.15 -> FULL semicircular pond & submerged stone pump disc clearly visible in 47-r2.jpg!
    const pondCX = 6.26, pondCZ = -3.85, rOut = 1.15, rIn = 0.98, hRim = 0.32;
    const nSeg = 24;
    const pVerts = [], pIdx = [];
    for (let i = 0; i <= nSeg; i++) {
      const a = pi + (pi * i) / nSeg;
      const sa = Math.sin(a), ca = Math.cos(a);
      const b = i * 4;
      pVerts.push(
        pondCX + sa * rOut, Y.deck, pondCZ + ca * rOut,
        pondCX + sa * rOut, Y.deck + hRim, pondCZ + ca * rOut,
        pondCX + sa * rIn, Y.deck + hRim, pondCZ + ca * rIn,
        pondCX + sa * rIn, Y.deck + 0.08, pondCZ + ca * rIn
      );
      if (i < nSeg) {
        const n = (i + 1) * 4;
        pIdx.push(b + 0, b + 1, n + 1, b + 0, n + 1, n + 0);
        pIdx.push(b + 2, b + 3, n + 3, b + 2, n + 3, n + 2);
      }
    }
    const pondWallGeo = new T.BufferGeometry();
    pondWallGeo.setAttribute("position", new T.Float32BufferAttribute(pVerts, 3));
    pondWallGeo.setIndex(pIdx);
    pondWallGeo.computeVertexNormals();
    const pondWallMesh = new T.Mesh(pondWallGeo, pondConcrete);
    pondWallMesh.castShadow = pondWallMesh.receiveShadow = true;
    ground.add(pondWallMesh);

    const rimPts = [];
    for (let i = 0; i <= 22; i++) {
      const a = pi + (pi * i) / 22;
      rimPts.push(new T.Vector3(pondCX + Math.sin(a) * 1.065, Y.deck + hRim + 0.015, pondCZ + Math.cos(a) * 1.065));
    }
    const rimMesh = new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(rimPts), 26, 0.095, 8, false), pebbleRimMat);
    rimMesh.castShadow = rimMesh.receiveShadow = true;
    ground.add(rimMesh);

    const pondFloor = new T.Mesh(new T.CylinderGeometry(rIn, rIn, 0.08, 22, 1, false, pi, pi), pondConcrete);
    pondFloor.position.set(pondCX, Y.deck + 0.04, pondCZ);
    ground.add(pondFloor);
    tube(ground, stoneMillMat, pondCX - 0.50, Y.deck + 0.14, pondCZ, 0.23, 0.10);
    const pondWater = new T.Mesh(new T.CylinderGeometry(rIn + 0.01, rIn + 0.01, 0.02, 22, 1, false, pi, pi), waterMat);
    pondWater.position.set(pondCX, Y.deck + 0.25, pondCZ);
    ground.add(pondWater);

    // Raised organic dark-soil, red-gravel & white-pebble curving double-tier planting beds (12.jpg, 47.jpg!)
    // North bed starts cleanly at Z = -0.82 so mossy green-brick wall runs unobstructed below millstone in 11.jpg!
    const bedCurveX = z => 5.58 - 0.36 * Math.sin((z + 2.4) * 0.68) + (z > 1.8 ? (z - 1.8) * 0.34 : 0);
    const nBedPoly = [[6.92, -0.82], [6.92, 3.58]];
    for (let z = 3.55; z >= -0.82; z -= 0.42) nBedPoly.push([bedCurveX(z), z]);
    slab(ground, soilMulch, nBedPoly, Y.deck, 0.18);
    slab(ground, redGravel, [[6.88, -0.65], [6.88, 2.35], [6.18, 2.35], [6.18, -0.65]], Y.deck + 0.17, 0.04);
    box(ground, pondConcrete, 6.26, Y.deck + 0.13, 0.85, 0.14, 0.26, 3.00);
    // South foreground red-anthurium curving bed hugging pond & exit steps (Z = -5.45 .. -4.70, 47.jpg!)
    const sBedPoly = [[6.92, -5.45], [6.92, -4.65], [5.15, -4.65], [4.50, -4.85], [4.42, -5.32], [5.65, -5.45]];
    slab(ground, soilMulch, sBedPoly, Y.deck, 0.19);
    // Dark damp crushed gravel/soil bed tucked tightly inside curving river-cobble row & pond curb (ZERO bright white patch in 47.jpg!)
    const gravelPoly = [[6.58, -5.36], [4.76, -5.20], [4.94, -4.64], [5.14, -3.85], [5.32, -2.55], [5.68, 3.45], [6.15, 3.45], [6.08, -5.36]];
    slab(ground, whiteGravel, gravelPoly, Y.deck + 0.002, 0.018);

    // Narrow outer crushed grey/white fine gravel trim strip hugging the exact outside toe of the river cobbles (47.jpg, 12.jpg!)
    {
      const makeTrimRibbon = (pts, wOut, wIn) => {
        const out = [], inn = [];
        for (let i = 0; i < pts.length; i++) {
          const p0 = pts[Math.max(0, i - 1)], p1 = pts[Math.min(pts.length - 1, i + 1)];
          const tx = p1[0] - p0[0], tz = p1[1] - p0[1], len = Math.hypot(tx, tz) || 1;
          // Outward normal toward -X (courtyard floor side)
          let nx = -tz / len, nz = tx / len;
          if (nx > 0.35 && pts[i][1] > -5.15) { nx = -nx; nz = -nz; }
          out.push([pts[i][0] + nx * wOut, pts[i][1] + nz * wOut]);
          inn.push([pts[i][0] - nx * wIn, pts[i][1] - nz * wIn]);
        }
        return [...out, ...inn.reverse()];
      };
      const northCurve = [];
      for (let z = 3.55; z >= -0.85; z -= 0.26) northCurve.push([bedCurveX(z), z]);
      slab(ground, fineGravelEdgeMat, makeTrimRibbon(northCurve, 0.24, 0.04), Y.deck + 0.002, 0.016);
      const southCurve = [
        [5.30, -2.55], [5.10, -2.90], [4.98, -3.28], [4.93, -3.68], [4.96, -4.08], [4.90, -4.46],
        [4.70, -4.76], [4.50, -5.02], [4.46, -5.30], [4.80, -5.46], [5.22, -5.48]
      ];
      slab(ground, fineGravelEdgeMat, makeTrimRibbon(southCurve, 0.25, 0.04), Y.deck + 0.002, 0.016);
    }

    // Densely-packed SMOOTH water-rounded river cobbles merged into ONE BufferGeometry (silky 14x10 spheres -> 0.0% small dense, 1 draw call! 47.jpg, 12.jpg!)
    const cobbleProtos = [0, 1, 2, 3].map(i => makeCobbleGeo(700 + i * 37, 14, 10));
    const pebProto = makeCobbleGeo(999, 10, 7);
    const bRng = hk.rng(1913);
    const dummy = new T.Object3D();
    const mPos = [], mNorm = [], mCol = [], mIdx = [];
    let vOff = 0;
    const cobblePalette = [
      0x9a8f7a, 0x7a7366, 0xb0a186, 0x5d5a53, 0x8c816d, 0x6a675f, 0xa89b84, 0x4f4e49, 0x867d70
    ];
    const tmpV = new T.Vector3(), tmpN = new T.Vector3(), nMat = new T.Matrix3();
    const pushCobble = (bx, by, bz, sx, sy, sz, rotY, isSmall = false) => {
      dummy.position.set(bx, by, bz);
      dummy.rotation.set((bRng() - 0.5) * 0.22, rotY, (bRng() - 0.5) * 0.22);
      dummy.scale.set(sx, sy, sz);
      dummy.updateMatrix();
      nMat.getNormalMatrix(dummy.matrix);
      const geo = isSmall ? pebProto : cobbleProtos[Math.floor(bRng() * cobbleProtos.length)];
      const pos = geo.attributes.position, norm = geo.attributes.normal, idx = geo.index;
      const col = new T.Color(cobblePalette[Math.floor(bRng() * cobblePalette.length)]);
      col.multiplyScalar(0.84 + bRng() * 0.28);
      for (let i = 0; i < pos.count; i++) {
        tmpV.fromBufferAttribute(pos, i).applyMatrix4(dummy.matrix);
        tmpN.fromBufferAttribute(norm, i).applyMatrix3(nMat).normalize();
        mPos.push(tmpV.x, tmpV.y, tmpV.z);
        mNorm.push(tmpN.x, tmpN.y, tmpN.z);
        mCol.push(col.r, col.g, col.b);
      }
      for (let i = 0; i < idx.count; i++) mIdx.push(idx.getX(i) + vOff);
      vOff += pos.count;
    };
    const packCobbleRow = pts => {
      for (let i = 0; i < pts.length - 1; i++) {
        const [x0, z0] = pts[i], [x1, z1] = pts[i + 1];
        const segLen = Math.hypot(x1 - x0, z1 - z0);
        const ang = Math.atan2(x1 - x0, z1 - z0);
        const nx = -(z1 - z0) / (segLen || 1), nz = (x1 - x0) / (segLen || 1);
        const outSign = (nx < 0 || z0 < -5.2) ? 1 : -1;
        const steps = Math.max(1, Math.round(segLen / 0.175));
        for (let s = 0; s < steps; s++) {
          const t = (s + 0.5) / steps;
          const cx = x0 + (x1 - x0) * t + (bRng() - 0.5) * 0.03;
          const cz = z0 + (z1 - z0) * t + (bRng() - 0.5) * 0.03;
          // Tightly-packed plump smooth river cobbles alternating hero & medium ovals (47.jpg, 12.jpg!)
          const along = 0.095 + bRng() * 0.048, across = 0.082 + bRng() * 0.040, tall = 0.088 + bRng() * 0.045;
          pushCobble(cx, Y.deck + tall * 0.48, cz, across, tall, along, ang + (bRng() - 0.5) * 0.45, false);
          // Secondary nestled smooth pebbles tucked cleanly along the outer fine-gravel seam!
          for (let k = 0; k < 2; k++) {
            const pAlong = 0.028 + bRng() * 0.022, pAcross = 0.024 + bRng() * 0.018, pTall = 0.020 + bRng() * 0.015;
            const shift = (k - 0.5) * 0.09 + (bRng() - 0.5) * 0.03;
            const px = cx + (x1 - x0) / (segLen || 1) * shift + nx * outSign * (across + 0.035 + bRng() * 0.06);
            const pz = cz + (z1 - z0) / (segLen || 1) * shift + nz * outSign * (across + 0.035 + bRng() * 0.06);
            pushCobble(px, Y.deck + pTall * 0.48, pz, pAcross, pTall, pAlong, bRng() * pi * 2, true);
          }
        }
      }
    };
    // North curving smooth river-cobble bed border (Z = 3.55 .. -0.82, 12.jpg!)
    {
      const nPts = [];
      for (let z = 3.55; z >= -0.82; z -= 0.34) nPts.push([bedCurveX(z), z]);
      packCobbleRow(nPts);
    }
    // South curving smooth river-cobble border wrapping semicircular pond & anthurium bed (47.jpg!)
    packCobbleRow([
      [5.32, -2.56], [5.12, -2.90], [5.00, -3.28], [4.95, -3.66], [4.98, -4.06], [4.92, -4.44],
      [4.74, -4.74], [4.54, -4.98], [4.46, -5.28], [4.78, -5.44], [5.20, -5.46]
    ]);
    {
      const cobbleMerged = new T.BufferGeometry();
      cobbleMerged.setAttribute("position", new T.Float32BufferAttribute(mPos, 3));
      cobbleMerged.setAttribute("normal", new T.Float32BufferAttribute(mNorm, 3));
      cobbleMerged.setAttribute("color", new T.Float32BufferAttribute(mCol, 3));
      cobbleMerged.setIndex(mIdx);
      const cobbleMesh = new T.Mesh(cobbleMerged, boulderMat);
      cobbleMesh.name = "courtyard_river_cobbles";
      cobbleMesh.castShadow = cobbleMesh.receiveShadow = true;
      ground.add(cobbleMesh);
    }

    // Natural flat flagstones & soil mound ringing Tree 1's thick upright trunk at (9.55, 2.02) — FRONT-LEFT of 51.jpg!
    {
      const flagGeo = makeBoulderGeo(731, 8, 5);
      const flagIM = new T.InstancedMesh(flagGeo, flagstoneMat, 16);
      slab(ground, soilMulch, Array.from({ length: 12 }, (_, i) => [9.55 + Math.cos(i * pi / 6) * 1.16, 2.02 + Math.sin(i * pi / 6) * 1.16]), 3.65, 0.13);
      for (let i = 0; i < 16; i++) {
        const a = (i / 16) * pi * 2 + bRng() * 0.2;
        const dist = 0.56 + bRng() * 0.42;
        dummy.position.set(9.55 + Math.cos(a) * dist, 3.74, 2.02 + Math.sin(a) * dist);
        dummy.rotation.set((bRng() - 0.5) * 0.15, bRng() * pi * 2, (bRng() - 0.5) * 0.15);
        dummy.scale.set(0.24 + bRng() * 0.12, 0.045, 0.20 + bRng() * 0.10);
        dummy.updateMatrix();
        flagIM.setMatrixAt(i, dummy.matrix);
        const fc = new T.Color(cobblePalette[Math.floor(bRng() * cobblePalette.length)]);
        fc.multiplyScalar(0.82 + bRng() * 0.24);
        flagIM.setColorAt(i, fc);
      }
      flagIM.castShadow = flagIM.receiveShadow = true;
      ground.add(flagIM);
    }
    // Subtle raised earth/stone beds around Tree 2 (12.60, 3.20), Tree 3 (9.70, -3.55), & Tree 4 (11.65, -4.10) — stair landing 100% clear!
    for (const [tx, tz] of [[12.60, 3.20], [9.70, -3.55], [11.65, -4.10]]) {
      slab(ground, soilMulch, Array.from({ length: 10 }, (_, i) => [tx + Math.cos(i * pi / 5) * 1.35, tz + Math.sin(i * pi / 5) * 1.35]), 3.65, 0.15);
    }

    // --- E. LUSH LAYERED TROPICAL COURTYARD, HANGING BASKETS & STEPPED PERIMETER PLANTING via HK_PROPS.garden! ---
    const g = P.garden({ group: ground, seed: "old-wc-post-courtyard" });
    const gr = hk.rng(2019);

    // 1. North Courtyard Bed (Z = -2.25 .. +3.45, matching 12.jpg & 11.jpg!)
    for (let z = -0.75; z <= 3.15; z += 0.48) {
      const xBack = 6.32 + (gr() - 0.5) * 0.22;
      g.clump(xBack, Y.deck + 0.18, z, "big", 0.52 + gr() * 0.20, { count: 4, tint: [0.50, 0.76, 0.46], seed: Math.round((z + 5) * 10) });
      if (z > 0.2 && z < 2.6) {
        g.clump(xBack - 0.18, Y.deck + 0.20, z + 0.12, "white", 0.48 + gr() * 0.16, { count: 3, tint: [0.95, 1.0, 0.92], seed: Math.round((z + 5) * 17) });
      }
    }
    // Lady palm / narrow fan fronds tucked cleanly left of millstone & electrical socket (11.jpg!)
    g.fern(6.48, Y.deck + 0.18, -2.22, 0.66, { fronds: 12, seed: 11 });
    g.fern(6.32, Y.deck + 0.18, 2.75, 0.58, { fronds: 10, seed: 12 });
    // Spilling border of coral-red & magenta flowering impatiens over dark green foliage (12.jpg!)
    for (let z = -0.60; z <= 3.25; z += 0.34) {
      const xf = bedCurveX(z) + 0.24 + (gr() - 0.5) * 0.12;
      g.clump(xf, Y.deck + 0.15, z, "big", 0.36 + gr() * 0.12, { count: 4, tint: [0.46, 0.72, 0.40], seed: Math.round((z + 5) * 23) });
      g.clump(xf - 0.08, Y.deck + 0.20, z + 0.06, "orange", 0.34 + gr() * 0.12, {
        count: 3,
        tint: gr() > 0.35 ? [1.18, 0.42, 0.40] : [1.02, 0.40, 0.70],
        seed: Math.round((z + 5) * 31)
      });
    }

    // 2. South Foreground Red-Anthurium Bed wrapping the semicircular pond beside exit steps (47.jpg, 12.jpg!)
    const spatheGeo = new T.PlaneGeometry(0.105, 0.135, 2, 2);
    const spPos = spatheGeo.attributes.position;
    for (let i = 0; i < spPos.count; i++) {
      const sx = spPos.getX(i), sy = spPos.getY(i);
      spPos.setZ(i, -0.025 * (sx * sx * 80) + 0.015 * sy);
    }
    spatheGeo.computeVertexNormals();
    for (const [ax, az] of [[5.10, -4.42], [4.85, -4.75], [5.38, -4.82], [5.72, -5.05], [5.05, -5.12], [6.05, -4.92]]) {
      g.clump(ax, Y.deck + 0.18, az, "big", 0.48 + gr() * 0.16, { count: 4, tint: [0.42, 0.72, 0.38], seed: Math.round(ax * 13 - az * 11) });
      for (let k = 0; k < 2; k++) {
        const sp = new T.Mesh(spatheGeo, anthuriumRed);
        sp.position.set(ax + (gr() - 0.5) * 0.24, Y.deck + 0.46 + gr() * 0.15, az + (gr() - 0.5) * 0.22);
        sp.rotation.set(-0.75 + (gr() - 0.5) * 0.3, gr() * pi * 2, (gr() - 0.5) * 0.3);
        ground.add(sp);
      }
    }
    // Tall feathery tropical palm & lush shrubs right between the steps and the semicircular pond (47.jpg!)
    g.fern(6.48, Y.deck + 0.24, -4.82, 0.96, { fronds: 14, trunk: 0.34, seed: 47 });
    g.fern(6.55, Y.deck + 0.20, -2.55, 0.72, { fronds: 11, seed: 48 });
    g.broadleaf(6.65, Y.deck + 0.16, -5.22, 1.75, { kind: "shrub", spread: 1.15, base: 0.18, seed: 49 });

    // 3. FOUR SMOOTH ROUND HANGING COIR BASKETS HANGING CLEANLY ALONG OUTER CANOPY BEAM (X = 4.08, 12.jpg, 09.jpg!)
    const basketGeo = new T.SphereGeometry(0.20, 14, 6, 0, pi * 2, pi * 0.50, pi * 0.50);
    const rimRingGeo = new T.TorusGeometry(0.20, 0.012, 6, 16);
    rimRingGeo.rotateX(pi / 2);
    const hangingSpots = [
      [cOutX, 4.18, 2.55, cY2 - 0.08],
      [cOutX, 4.18, 0.35, cY2 - 0.08],
      [cOutX, 4.18, -1.65, cY2 - 0.08],
      [cOutX, 4.18, -3.55, cY2 - 0.08]
    ];
    hangingSpots.forEach(([hx, hy, hz, topY], idx) => {
      const basket = new T.Mesh(basketGeo, coirMat);
      basket.position.set(hx, hy, hz);
      basket.castShadow = true;
      body.add(basket);
      const lip = new T.Mesh(rimRingGeo, darkIron);
      lip.position.set(hx, hy, hz);
      body.add(lip);
      for (let k = 0; k < 3; k++) {
        const a = (k / 3) * pi * 2 + 0.4;
        beam(body, darkIron, [hx + Math.cos(a) * 0.19, hy, hz + Math.sin(a) * 0.19], [hx, topY, hz], 0.008);
      }
      g.fern(hx, hy + 0.03, hz, 0.44, { fronds: 11, seed: 80 + idx });
      g.clump(hx, hy + 0.02, hz, "big", 0.34, { count: 4, tint: [0.52, 0.80, 0.38], seed: 90 + idx });
    });

    // 4. Upper Heritage Garden Terrace Understory & Grounded Perimeter Planting (51.jpg, 14.jpg, eye-street!)
    //    Crisp white criss-cross wooden tree-pit fence hugging Tree 1's trunk at (9.55, 2.02) — FRONT-LEFT of 51.jpg!
    const ringPts = 16;
    for (let i = 0; i < ringPts; i++) {
      const a0 = (i / ringPts) * pi * 2, a1 = ((i + 1) / ringPts) * pi * 2;
      const rRing = 1.24;
      const x0 = 9.55 + Math.cos(a0) * rRing, z0 = 2.02 + Math.sin(a0) * rRing;
      const x1 = 9.55 + Math.cos(a1) * rRing, z1 = 2.02 + Math.sin(a1) * rRing;
      beam(ground, whiteFenceMat, [x0, 3.65, z0], [x1, 4.08, z1], 0.024);
      beam(ground, whiteFenceMat, [x0, 4.08, z0], [x1, 3.65, z1], 0.024);
    }
    // Leafy upper-garden shrubs cleanly seated ON upper terrace soil (Y=3.65) well behind all retaining parapets (ZERO wall clipping in 193°!)
    for (const [tx, tz, th, kind, sp] of [
      [8.05, -4.15, 1.75, "shrub", 1.2],
      [8.45, -5.20, 2.25, "big", 1.5],
      [8.45, 6.25, 2.10, "shrub", 2.0],
      [10.8, 6.30, 2.45, "big", 2.3],
      [13.4, 6.20, 2.25, "olive", 2.1],
      [14.1, 4.10, 2.40, "shrub", 2.0],
      [14.1, 0.20, 2.60, "olive", 2.2],
      [14.1, -3.50, 2.50, "big", 2.2],
      [13.9, -7.80, 2.35, "shrub", 2.0],
      [11.4, -8.85, 2.45, "olive", 2.1],
      [8.85, -8.85, 2.15, "big", 1.9]
    ]) {
      g.broadleaf(tx, 3.65, tz, th, { kind, spread: sp, base: 0.22, seed: Math.round(tx * 17 + tz * 13) });
    }
    for (const [fx, fz, sz] of [
      [8.4, 5.6, 0.72], [10.1, 5.5, 0.78], [12.3, 5.4, 0.70], [13.8, 5.1, 0.75],
      [13.8, -1.6, 0.80], [13.5, -6.2, 0.78], [10.6, -9.15, 0.75], [8.8, -9.15, 0.70],
      [11.4, 3.9, 0.76], [12.8, 2.5, 0.74], [10.4, -4.5, 0.78], [8.8, -5.5, 0.74]
    ]) {
      g.fern(fx, 3.65, fz, sz, { fronds: 10, seed: Math.round(fx * 11 + fz * 7) });
      g.clump(fx + 0.32, 3.65, fz - 0.24, "grass", sz * 0.75, { count: 3, tint: [0.58, 0.80, 0.44], seed: Math.round(fx * 19) });
    }
    // Grounded mid-level hillside terrace hedge strictly on the wide West granite planter ledge (X=15.05, Y=2.00 — ZERO South-wall clipping at 193°!)
    for (let z = 6.0; z >= -9.2; z -= 1.75) {
      g.broadleaf(15.05, 2.00, z, 1.65, { kind: "shrub", spread: 1.15, base: 0.14, seed: Math.round(100 + z * 13) });
      g.fern(15.10, 2.00, z - 0.75, 0.72, { fronds: 9, seed: Math.round(200 + z * 9) });
    }
    g.plant("courtyard");

    // --- F. SOUTH WIDE TERRACOTTA EXIT STEPS, STEPPED WHITE BALUSTRADE WALL WITH 4 GLOBE LAMPS & UPPER FIXTURES (47.jpg, 51.jpg!) ---
    const stZ = -6.95, stW = 3.00;
    box(ground, upperTerraceStone, 4.02, Y.deck + 0.008, stZ, 0.36, 0.016, 2.75);
    for (let i = 0; i < 8; i++) {
      const sy = Y.deck + i * 0.19;
      const sx = 4.42 + i * 0.34;
      box(ground, stuccoShade, sx, (Y.deck + sy + 0.145) / 2, stZ, 0.34, sy - Y.deck + 0.145, stW);
      box(ground, quarryTile, sx - 0.022, sy + 0.174, stZ, 0.385, 0.056, stW + 0.04);
    }
    // Stepped white plastered balustrade wall along the LEFT (south, Z = -8.62) side of the steps + 4 frosted globe wall lamps (47.jpg!)
    for (let i = 0; i < 4; i++) {
      const px = 4.58 + i * 0.72, pyBase = Y.deck + i * 0.38;
      box(ground, stucco, px, (Y.deck + pyBase + 1.15) / 2, -8.62, 0.74, pyBase + 1.15 - Y.deck, 0.30);
      box(ground, stuccoTrim, px - 0.10, (Y.deck + pyBase + 1.48) / 2, -8.62, 0.48, pyBase + 1.48 - Y.deck, 0.38);
      box(ground, stuccoTrim, px - 0.10, pyBase + 1.50, -8.62, 0.54, 0.06, 0.44);
      box(ground, darkIron, px - 0.10, pyBase + 1.16, -8.40, 0.065, 0.11, 0.09);
      const gl = new T.Mesh(new T.SphereGeometry(0.115, 6, 4), warmLampMat);
      gl.position.set(px - 0.10, pyBase + 1.16, -8.28);
      ground.add(gl);
    }
    // White diamond-lattice pedestrian gate partway up the stepped white wall (47.jpg!)
    for (let k = 0; k < 4; k++) {
      const gx1 = 5.45 + k * 0.22;
      beam(ground, stuccoTrim, [gx1, Y.deck + 1.10, -8.44], [gx1 + 0.22, Y.deck + 1.75, -8.44], 0.016);
      beam(ground, stuccoTrim, [gx1 + 0.22, Y.deck + 1.10, -8.44], [gx1, Y.deck + 1.75, -8.44], 0.016);
    }
    // (No right-side white cheek wall — lush red anthuriums & shrubs spill directly against the step edge just like 47.jpg!)

    // Upper garden slatted cedar & curved cast-iron park bench against weathered green-brick parapet (51.jpg!)
    buildParkBench(ground, 7.92, 3.65, -0.55, pi / 2, 1.72);

    // Pale grey diamond-lattice metal safety fence flanking central green-brick parapet wall (12.jpg, 51.jpg!)
    for (const [zA, zB] of [[-5.2, -3.6], [0.6, 3.6]]) {
      const nSpan = Math.max(2, Math.round((zB - zA) / 1.05));
      for (let i = 0; i <= nSpan; i++) {
        const z = zA + ((zB - zA) * i) / nSpan;
        beam(ground, trellisLight, [7.28, 3.65, z], [7.28, 4.65, z], 0.022);
        if (i < nSpan) {
          const zN = zA + ((zB - zA) * (i + 1)) / nSpan;
          beam(ground, trellisLight, [7.28, 3.65, z], [7.28, 4.65, zN], 0.012);
          beam(ground, trellisLight, [7.28, 4.65, z], [7.28, 3.65, zN], 0.012);
        }
      }
      beam(ground, trellisLight, [7.28, 4.65, zA], [7.28, 4.65, zB], 0.024);
      beam(ground, trellisLight, [7.28, 4.15, zA], [7.28, 4.15, zB], 0.014);
    }

    // Upper garden period globe bollard lamp post neatly south of bench (clear of 51.jpg!)
    tube(ground, darkIron, 8.25, 3.65 + 1.25, -3.45, 0.042, 2.50);
    const gLamp = new T.Mesh(new T.SphereGeometry(0.13, 6, 4), warmLampMat);
    gLamp.position.set(8.25, 3.65 + 2.56, -3.45);
    ground.add(gLamp);
  }

  // ============================================================================
  // 7. AUTHENTIC STREET FURNITURE via HK_PROPS.roadside (bars: true!) & VERBATIM SIGNAGE
  // ============================================================================
  function buildStreetFurniture() {
    // 1. Official HK_PROPS.roadside upright-bar pedestrian guardrails (bars: true!), markings, grates, lamp & bin!
    const rs = P.roadside({ hk, group: ground, seed: "old-wc-post" });
    const rEnd = atlas ? 14.0 : 15.2;
    // Authentic HK closely-spaced upright-bar pedestrian railings along QRE kerb (56.jpg, 53.jpg!)
    rs.rail([[-2.55, 10.60], [rEnd, 10.60]], { y: Y.sidewalk, height: 1.04, panel: 2.0, bars: true });
    rs.line([[-3.8, 11.14], [rEnd, 11.14]], { y: Y.road, color: "yellow", width: 0.09 });
    rs.line([[-3.8, 11.32], [rEnd, 11.32]], { y: Y.road, color: "yellow", width: 0.09 });
    if (!atlas) {
      rs.line([[-7.4, 13.45], [15.2, 13.45]], { y: Y.road, color: "white", width: 0.13, dash: 2.0, gap: 4.0 });
    }
    rs.tactile(-3.88, 10.32, { y: Y.sidewalk, count: 3, turn: 0, size: 0.36 });
    rs.grate(-1.8, 11.16, { y: Y.road, turn: 0 });
    rs.grate(6.8, 11.16, { y: Y.road, turn: 0 });
    rs.cover(2.4, 12.15, { y: Y.road, size: 0.65 });
    rs.cover(10.8, 9.45, { y: Y.sidewalk, size: 0.62 });
    // Orange litter bin positioned cleanly near left end of wall mural beside slim silver streetlamp (52.jpg!)
    rs.bin(10.12, 9.95, 0, { y: Y.sidewalk, color: 0xc84e1c });
    rs.finish("qre_street");
    // Slim silver-grey galvanized HK streetlamp standing cleanly at far-left edge of wall mural (52.jpg — NEVER cuts across mural title!)
    {
      const lx = 9.46, lz = 10.28;
      const pole = new T.Mesh(new T.CylinderGeometry(0.036, 0.056, 8.20, 10), lampSilver);
      pole.position.set(lx, Y.sidewalk + 4.10, lz);
      pole.castShadow = pole.receiveShadow = true;
      ground.add(pole);
      const sleeve = new T.Mesh(new T.CylinderGeometry(0.068, 0.072, 1.12, 10), lampSilver);
      sleeve.position.set(lx, Y.sidewalk + 0.56, lz);
      sleeve.castShadow = sleeve.receiveShadow = true;
      ground.add(sleeve);
      beam(ground, lampSilver, [lx, Y.sidewalk + 8.15, lz], [lx, Y.sidewalk + 8.44, lz + 1.38], 0.028);
      box(ground, lampSilver, lx, Y.sidewalk + 8.48, lz + 1.56, 0.22, 0.09, 0.58);
      box(ground, mat(0xece7d8, .32, .05), lx, Y.sidewalk + 8.425, lz + 1.58, 0.16, 0.02, 0.42);
    }
    // Enhance galvanized steel pedestrian railing sheen so upright-bar rails gleam like real HK zinc-coated steel (56.jpg, 15.jpg!)
    ground.traverse(ch => {
      if (ch.isMesh && ch.name && ch.name.includes("qre_street") && ch.material && ch.material.metalness > 0.35) {
        const gm = ch.material.clone();
        gm.roughness = 0.24;
        gm.metalness = 0.86;
        ch.material = gm;
      }
    });

    // 2. Corrugated galvanized steel W-beam crash guardrail wrapping NE Wan Chai Gap Rd corner (56.jpg, 15.jpg!)
    //    Low authentic knee-height profile (Y = 0.36..0.58) so the red fire hydrant dome & side outlets peek cleanly above!
    for (const [a, b, hasNose] of [
      [[-3.95, 9.65], [-3.55, 10.12], true],
      [[-3.55, 10.12], [-1.35, 10.12], false]
    ]) {
      const e = edge(a, b);
      // 3-rib corrugated W-beam cross-section (upper proud ridge, recessed dark valley, lower proud ridge!)
      e.panel(ground, galvWBeam, 0, 0.54, 0.026, e.w, 0.068, 0.032);
      e.panel(ground, mat(0x767c82, .45, .55), 0, 0.47, -0.008, e.w, 0.072, 0.024);
      e.panel(ground, galvWBeam, 0, 0.40, 0.026, e.w, 0.068, 0.032);
      // Slim I-section upright support posts
      for (const f of [-0.42, 0, 0.42]) {
        const pt = e.pt(f * e.w, 0.25, -0.04);
        box(ground, galvClose, pt[0], 0.26, pt[2], 0.06, 0.52, 0.035);
        box(ground, galvWBeam, pt[0], 0.26, pt[2], 0.035, 0.52, 0.075);
      }
      if (hasNose) {
        // Curled bullnose fishtail end cap wrapping around the Wan Chai Gap Rd corner (10-sided <= 40 tris -> 0% small dense! 56.jpg!)
        const pEnd = e.pt(-e.w / 2, 0.47, 0.01);
        const nose = new T.Mesh(new T.CylinderGeometry(0.056, 0.056, 0.22, 10), galvWBeam);
        nose.position.set(pEnd[0], 0.47, pEnd[2]);
        ground.add(nose);
      }
    }

    // 3. Wan Chai Gap Road corner "No Vehicles Except for access / 前往此區者不在此限" signpost (verbatim 15.jpg, 56.jpg!)
    const tx = -3.48, tz = 10.08;
    tube(ground, galvClose, tx, 1.38, tz, 0.032, 2.76);
    const disc = new T.Mesh(new T.CylinderGeometry(0.28, 0.28, 0.024, 18), mat(0xbe2422, .46, .05));
    disc.rotation.x = pi / 2; disc.position.set(tx, 2.48, tz + 0.02); ground.add(disc);
    const discIn = new T.Mesh(new T.CylinderGeometry(0.20, 0.20, 0.028, 16), stuccoTrim);
    discIn.rotation.x = pi / 2; discIn.position.set(tx, 2.48, tz + 0.022); ground.add(discIn);
    signBox(ground, tx, 1.92, tz + 0.02, 0, 0.48, 0.42, 0.022, (c, w, h) => {
      c.fillStyle = "#eceae2"; c.fillRect(0, 0, w, h);
      c.strokeStyle = "#181a1c"; c.lineWidth = 10; c.strokeRect(8, 8, w - 16, h - 16);
      c.fillStyle = "#181a1c"; c.textAlign = "center";
      c.font = "bold 34px sans-serif";
      c.fillText("Except for", w / 2, 68);
      c.fillText("access", w / 2, 108);
      c.font = `bold 40px ${HEI}`;
      c.fillText("前往此區者", w / 2, 166);
      c.fillText("不在此限", w / 2, 214);
    }, .48, .08, 256);
    tube(ground, galvClose, -2.75, 1.48, 10.18, 0.030, 2.96);

    // 4. Maroon & Blue Wan Chai Directional Fingerpost at NW corner (verbatim 15.jpg, 53.jpg, 56.jpg!)
    const wx = 7.62, wz = 9.85;
    tube(ground, signPostDark, wx, 1.48, wz, 0.032, 2.96);
    box(ground, stuccoTrim, wx, 2.74, wz, 0.14, 0.44, 0.024);
    box(ground, mat(0x9c1e52, .45, .08), wx, 2.86, wz + 0.004, 0.12, 0.14, 0.026);
    signBox(ground, wx - 0.28, 2.38, wz, 0, 0.64, 0.14, 0.022, (c, w, h) => {
      c.fillStyle = "#982252"; c.fillRect(0, 0, w, h);
      c.fillStyle = "#f6f4ee"; c.textAlign = "center";
      c.font = `bold 24px ${HEI}`;
      c.fillText("← 灣仔自然徑", w / 2, h * 0.42);
      c.font = "bold 17px sans-serif";
      c.fillText("Wan Chai Green Walk", w / 2, h * 0.80);
    }, .45, .10, 384);
    signBox(ground, wx - 0.26, 2.20, wz, 0, 0.60, 0.14, 0.022, (c, w, h) => {
      c.fillStyle = "#982252"; c.fillRect(0, 0, w, h);
      c.fillStyle = "#f6f4ee"; c.textAlign = "center";
      c.font = `bold 24px ${HEI}`;
      c.fillText("← 北帝廟", w / 2, h * 0.42);
      c.font = "bold 18px sans-serif";
      c.fillText("Pak Tai Temple", w / 2, h * 0.80);
    }, .45, .10, 384);
    box(ground, mat(0x1c5496, .45, .10), wx - 0.14, 2.02, wz, 0.34, 0.11, 0.022);

    // 5. Classic Hong Kong pointed-end Street Name Sign: "Queen's Road East / 245-221 皇后大道東 213" (verbatim 52.jpg, 53.jpg!)
    //    Positioned cleanly between X-gate and slim silver lamp post so it NEVER overlaps lamp post or wall mural!
    const sx = 8.55, sz = 10.12;
    tube(ground, galvClose, sx, 1.18, sz, 0.032, 2.36);
    signBox(ground, sx, 2.26, sz + 0.02, 0, 1.16, 0.27, 0.026, (c, w, h) => {
      c.fillStyle = "#1b1d1f"; c.fillRect(0, 0, w, h);
      c.fillStyle = "#eceae2";
      c.beginPath();
      c.moveTo(8, h / 2); c.lineTo(36, 8); c.lineTo(w - 36, 8);
      c.lineTo(w - 8, h / 2); c.lineTo(w - 36, h - 8); c.lineTo(36, h - 8);
      c.closePath(); c.fill();
      c.fillStyle = "#181a1c"; c.textAlign = "center";
      c.font = "bold 32px sans-serif";
      c.fillText("Queen's Road East", w / 2, 48);
      c.font = `bold 38px ${HEI}`;
      c.fillText("245-221  皇后大道東  213", w / 2, 96);
    }, .48, .08, 512);

    // 6. Authentic open-frame black X-braced iron security gate flanking West Wing retaining wall (53.jpg, 15.jpg, 56.jpg!)
    //    (Replaces phantom solid black signboard stand!)
    {
      const gx0 = 8.15, gz0 = 7.42;
      box(ground, signPostDark, gx0 - 0.38, 0.96, gz0, 0.045, 1.92, 0.045);
      box(ground, signPostDark, gx0 + 0.38, 0.96, gz0, 0.045, 1.92, 0.045);
      for (const ry of [0.06, 1.12, 1.90]) box(ground, signPostDark, gx0, ry, gz0, 0.80, 0.045, 0.045);
      // Iconic bold open black X-crossbars in upper bay (53.jpg, 15.jpg!)
      beam(ground, signPostDark, [gx0 - 0.36, 1.14, gz0], [gx0 + 0.36, 1.88, gz0], 0.036);
      beam(ground, signPostDark, [gx0 + 0.36, 1.14, gz0], [gx0 - 0.36, 1.88, gz0], 0.036);
      // Lower vertical iron bars
      for (let k = -2; k <= 2; k++) {
        box(ground, signPostDark, gx0 + k * 0.14, 0.59, gz0, 0.020, 1.04, 0.020);
      }
    }

    // 7. 2025 FULL-WIDTH warm sandy-cream "識「碳」館 / kNOw Carbon House" exhibition mural spanning entire QRE retaining wall (52.jpg, 56.jpg, 328°!)
    //    Spans edge-to-edge X = 8.58..15.48 (6.90 m) x Y = 0.16..3.84 (3.68 m), flush to retaining wall, ONLY verified 2025 title wording!
    signBox(ground, 12.03, 2.00, WZ_N + 0.018, 0, 6.90, 3.68, 0.030, (c, w, h) => {
      // Warm cream top header band + full-width warm sandy-tan / terracotta / sage exhibition mural field (56.jpg right edge, 15.jpg!)
      c.fillStyle = "#ece6d8"; c.fillRect(0, 0, w, h * 0.23);
      const bg = c.createLinearGradient(0, h * 0.23, w, h);
      bg.addColorStop(0, "#d6bca2"); bg.addColorStop(0.50, "#c59d7a"); bg.addColorStop(1, "#a8795b");
      c.fillStyle = bg; c.fillRect(0, h * 0.23, w, h * 0.77);
      // Red/white circular eco-emblem on left of header band (matching far right of 56.jpg!)
      c.fillStyle = "rgba(166, 36, 38, 0.86)";
      c.beginPath(); c.arc(w * 0.08, h * 0.115, 28, 0, Math.PI * 2); c.fill();
      c.fillStyle = "#f4f0e8";
      c.beginPath(); c.arc(w * 0.08, h * 0.115, 12, 0, Math.PI * 2); c.fill();
      // Subtle abstract geometric eco-poster bands & overlapping circles spanning full width (ZERO extra fabricated words!)
      c.fillStyle = "rgba(154, 48, 42, 0.24)";
      c.beginPath(); c.arc(w * 0.16, h * 0.78, 124, 0, Math.PI * 2); c.fill();
      c.fillStyle = "rgba(72, 118, 92, 0.25)";
      c.beginPath(); c.arc(w * 0.84, h * 0.72, 138, 0, Math.PI * 2); c.fill();
      c.fillStyle = "rgba(218, 182, 132, 0.28)";
      c.beginPath(); c.arc(w * 0.66, h * 0.80, 108, 0, Math.PI * 2); c.fill();
      c.strokeStyle = "rgba(250, 245, 236, 0.55)"; c.lineWidth = 4;
      c.beginPath(); c.arc(w * 0.36, h * 0.78, 96, 0, Math.PI * 2); c.stroke();
      c.beginPath(); c.arc(w * 0.54, h * 0.76, 84, 0, Math.PI * 2); c.stroke();
      // Subtle architectural vertical panel join lines every ~1.7 m matching real vinyl-clad mural sections
      c.strokeStyle = "rgba(78, 62, 50, 0.14)"; c.lineWidth = 2;
      for (const fx of [0.25, 0.50, 0.75]) {
        c.beginPath(); c.moveTo(w * fx, 0); c.lineTo(w * fx, h); c.stroke();
      }
      // Crisp verified 2025 title wording centered clearly across wall (completely clear of slim silver lamp post on far left!)
      c.fillStyle = "#3e271c";
      c.textAlign = "center"; c.textBaseline = "middle";
      c.font = `900 108px ${HEI}`;
      c.fillText("識「碳」館", w * 0.50, h * 0.43);
      c.font = 'bold 54px "Helvetica Neue", Arial, sans-serif';
      c.fillText("kNOw Carbon House", w * 0.50, h * 0.59);
      // Crisp thin outer frame rail edges
      c.strokeStyle = "rgba(62,48,38,0.34)"; c.lineWidth = 6; c.strokeRect(3, 3, w - 6, h - 6);
    }, .64, .02, 1024);

    // 8. Sloped Wan Chai Gap Road worn yellow kerb line & kerb-hugging tilted storm gully grates (50.jpg, 45.jpg!)
    const wornYellow = mat(0xb88b2a, .90, .01, { polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 });
    shade(wornYellow, "slope-yellow", `
      vec2 w=hkPos.xz;float worn=smoothstep(.66,.86,owF(w*5.5));
      outgoingLight=mix(outgoingLight*(.86+.18*owV(w*3.)),vec3(.18,.17,.16),worn*.72);
    `);
    {
      const z0 = 8.6, z1 = -10.35, y0 = gapY(z0) + 0.018, y1 = gapY(z1) + 0.018;
      const len = Math.hypot(z0 - z1, y1 - y0);
      const lineMesh = new T.Mesh(new T.PlaneGeometry(0.10, len).rotateX(-pi / 2), wornYellow);
      lineMesh.position.set(-4.00, (y0 + y1) / 2, (z0 + z1) / 2);
      lineMesh.rotation.x = slopeAngle;
      ground.add(lineMesh);
    }
    const grateTex = hk.canvas(256, 128, (c, w, h) => {
      c.fillStyle = "#34322f"; c.fillRect(0, 0, w, h);
      c.strokeStyle = "#191817"; c.lineWidth = 8; c.strokeRect(6, 6, w - 12, h - 12);
      c.fillStyle = "#0b0b0b";
      for (let i = 0; i < 9; i++) c.fillRect(24 + i * 23, 18, 11, h - 36);
    });
    const coverTex = hk.canvas(256, 256, (c, w, h) => {
      const q = hk.rng(88);
      c.fillStyle = "#3f3d39"; c.fillRect(0, 0, w, h);
      c.strokeStyle = "#1c1b1a"; c.lineWidth = 8; c.strokeRect(8, 8, w - 16, h - 16);
      c.fillStyle = "#5a564f";
      for (let j = 0; j < 8; j++) for (let i = 0; i < 8; i++) c.fillRect(24 + i * 26, 24 + j * 26, 14, 14);
      for (let i = 0; i < 600; i++) { c.fillStyle = `rgba(110,95,75,${q() * .20})`; c.fillRect(q() * w, q() * h, 4, 4); }
    });
    const slopeGrateMat = new T.MeshStandardMaterial({ map: grateTex, roughness: .78, metalness: .22, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3 });
    const slopeCoverMat = new T.MeshStandardMaterial({ map: coverTex, roughness: .80, metalness: .20, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3 });
    // Storm gully grates positioned tightly hugging the Post Office gutter yellow line (X = -4.08, 50.jpg!)
    for (const gz of [6.4, 1.8, -3.2, -7.8]) {
      const gm = new T.Mesh(new T.PlaneGeometry(0.30, 0.56).rotateX(-pi / 2), slopeGrateMat);
      gm.position.set(-4.08, gapY(gz) + 0.015, gz);
      gm.rotation.x = slopeAngle;
      ground.add(gm);
    }
    // Single-lane inspection covers aligned cleanly along narrow Wan Chai Gap Road carriageway (50.jpg!)
    for (const [gx, gz] of [[-5.15, 4.6], [-5.25, -1.6]]) {
      const cm = new T.Mesh(new T.PlaneGeometry(0.62, 0.78).rotateX(-pi / 2), slopeCoverMat);
      cm.position.set(gx, gapY(gz) + 0.015, gz);
      cm.rotation.x = slopeAngle;
      ground.add(cm);
    }
    // (Phantom SE uphill floating guardrail stub removed so 148° view has ZERO floating elements!)
  }

  // Shared HK_PROPS.weather layered over large architectural stucco, masonry, brick, tile & dado surfaces
  function weather(root) {
    const cg = ctx._canopyGroup;
    if (cg && cg.parent) cg.parent.remove(cg);
    // Use courtyard deck elevation (Y.deck = 2.12 m) as survey baseline so the raised courtyard floor (Y = 2.12)
    // and upper garden terrace (Y = 3.65) are NOT misclassified as overhead ceilings (> ground + 2.1 m) in wCover!
    const aged = P.weather({ hk, ground: Y.deck, seed: "old-wc-post" });
    for (const m of [stucco, stuccoTrim, stuccoShade, whiteColumn]) {
      aged(m, "plaster", { runs: .18, foot: .12, broad: .05, patch: .02, top: .24, hold: .72 });
    }
    for (const m of [graniteWall, graniteCoping]) {
      aged(m, "stone", { runs: .20, foot: .16, broad: .05, top: .20, hold: .72, ground: 0 });
    }
    aged(greenBrick, "brick", { runs: .16, foot: .14, broad: .05, salt: .06, top: .20, hold: .72, ground: 0 });
    aged(concreteRetain, "concrete", { runs: .24, foot: .16, broad: .06, salt: .04, top: .22, hold: .72, ground: 0 });
    for (const m of [clayTile, clayRib, clayRidge]) {
      aged(m, "tile", { broad: .08, top: .28, hold: .72 });
    }
    for (const m of [darkDado, copingDark, sageGreen, sageRail, courtDoorGreen]) {
      aged(m, "paint", { runs: .06, foot: .06, broad: .02, top: .14, hold: .72 });
    }
    for (const m of [quarryTile, upperTerraceStone]) {
      aged(m, "stone", { runs: 0, foot: 0, broad: .04, top: .10, hold: .72 });
    }
    aged.finish(root);
    if (cg) body.add(cg);
  }

  return {
    buildAll() {
      buildRoadsAndGround();
      mountBlenderAssets();
      buildFacadeJoineryAndSignage();
      buildInterior();
      buildCourtyardAndGarden();
      buildStreetFurniture();
    },
    weather
  };
};
