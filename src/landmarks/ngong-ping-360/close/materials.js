/* Close-tier procedural GLSL materials, HK_PROPS.street metals/granite & Lingnan textures
 * for Ngong Ping 360 (昂坪 360). Round 2 photo-matched overhaul:
 * - Bold far-to-near world-space ribbed grey & glazed orange-gold Chinese barrel roof tiles
 * - Monolithic fine-speckled pale HK granite (Archway, Stupa steps, Terminal stairs, Bridge coping)
 * - Smooth continuous multi-octave Lantau hillside grass/soil/rock shader (zero mosaic pixels!)
 * - Low-saturation recessed dark-toned varied shop interiors (zero cartoon bookshelves!)
 * - Crystal-clear reflective glass (Terminal doors, LiNong Tea, Nature Centre green glass, Shops)
 * - Light silver-grey Chinese lattice fretwork, pale straw bamboo louvers, herringbone brick paving
 */
window.buildNgongPing360Materials = function buildNgongPing360Materials(ctx) {
  const { T, hk, detail, mats, PI, TAU } = ctx;
  const street = window.HK_PROPS.street({ hk, detail });
  const nightUniform = { value: 0 };

  const DECL = street.STREET + `
    uniform float npNight;
    vec3 npNormal(vec3 v){return normalize((hkLocal*vec4(v,0.)).xyz);}
    #define npN npNormal(inverseTransformDirection(normal,viewMatrix))
    vec2 npFace(vec3 p,vec3 n){return abs(n.y)>.65?p.xz:abs(n.x)>abs(n.z)?vec2(-sign(n.x)*p.z,p.y):vec2(sign(n.z)*p.x,p.y);}
    float npFine(vec2 p){return max(length(fwidth(p)),1e-4);}
  `;
  const HOLD = `float lum0=dot(outgoingLight,vec3(.30,.55,.15))/max(dot(diffuseColor.rgb,vec3(.30,.55,.15)),.01);outgoingLight=mix(outgoingLight,diffuseColor.rgb*lum0,.72);`;
  const uniforms = () => ({ ...street.uniforms(), npNight: nightUniform });
  const shade = (m, key, body, extra = "") => hk.shader(m, "np360-" + key, body, uniforms(), DECL + extra);
  const std = (color, roughness = 0.80, metalness = 0.02, extra = {}) =>
    new T.MeshStandardMaterial({ color, roughness, metalness, ...extra });

  // -------------------------------------------------------------------------
  // 1. WEATHERED LINGNAN PLASTER WALLS (white, cream, salmon-pink WwB)
  // -------------------------------------------------------------------------
  const PLASTER_BODY = (stainStr, warmShift) => `
    vec3 n=npN; vec2 q=npFace(hkPos,n); float fw=npFine(q), near=1.-smoothstep(.004,.07,fw);
    float p1=hsValue(q*.34), p2=hsValue(q*1.65+7.), p3=hsValue(q*9.5), p4=hsValue(q*22.0+3.1);
    float s1=hsValue(vec2(q.x*3.6,q.y*.18+2.)), s2=hsValue(vec2(q.x*10.,q.y*.48+5.));
    float streak=smoothstep(.44,.82,s1*.62+s2*.38);
    float patchM=smoothstep(.26,.78,hsValue(q*.72+4.3));
    vec3 tone=vec3(.88+.24*p1+.14*(p2-.5)+(.05+.07*near)*(p3-.5)+near*.06*(p4-.5));
    tone*=1.-.12*patchM;
    tone=mix(tone,tone*vec3(${warmShift}),.46*smoothstep(.35,.85,p2));
    if(abs(n.y)<.65){
      tone=mix(tone,tone*vec3(.74,.72,.69),streak*${stainStr});
      tone*=1.-.18*exp(-max(hkPos.y-3.0,0.)*2.4)*(.4+.6*s1);
    } else if(n.y>.65){
      tone*=vec3(.86,.85,.82)*(.88+.20*p2);
    } else {
      tone*=vec3(.95,.93,.90);
    }
    ${HOLD} outgoingLight*=tone;
    if(npNight>.5) outgoingLight+=diffuseColor.rgb*vec3(.12,.09,.06);
  `;
  mats.mWhitePlaster.color.set("#eceae2");
  shade(mats.mWhitePlaster, "plaster-w", PLASTER_BODY("0.34", "1.02,.99,.95"));
  shade(mats.mCreamWall, "plaster-c", PLASTER_BODY("0.36", "1.04,.98,.92"));
  mats.mWwbRose.color.set("#d99a92");
  shade(mats.mWwbRose, "plaster-wwb", PLASTER_BODY("0.30", "1.05,.92,.88"));

  // -------------------------------------------------------------------------
  // 2. RUSTIC SPLIT-FACE STONE PLINTH (matched to 24.jpg #959380) & CHARCOAL ASHLAR SLATE WALLS
  // -------------------------------------------------------------------------
  mats.mStonePlinth.color.set("#9e9a8d");
  shade(mats.mStonePlinth, "stone-plinth", `
    vec3 n=npN; vec2 q=npFace(hkPos,n); float fw=npFine(q), near=1.-smoothstep(.003,.024,fw);
    float rowH=.115, row=floor(q.y/rowH);
    float stoneW=.26+.28*hsHash(vec2(row,3.1));
    float u=q.x/stoneW+hsHash(vec2(row,9.7))*5.;
    vec2 cell=vec2(floor(u),row), f=vec2(fract(u),fract(q.y/rowH));
    vec2 d=vec2(min(f.x,1.-f.x)*stoneW,min(f.y,1.-f.y)*rowH);
    float j=(1.-smoothstep(.004,.011+fw,min(d.x,d.y)))*min(1.,.016/fw+.12);
    float h=hsHash(cell+vec2(floor(n.x*2.),floor(n.z*2.))*13.);
    float h2=hsHash(cell+19.);
    vec3 col=mix(vec3(.70,.69,.65),vec3(1.18,1.12,1.02),h);
    col=mix(col,col*vec3(.92,.86,.74),step(.72,h2)*.65);
    col*=1.+near*(.22*(hsValue(q*40.)-.5)+.10*(hsValue(q*120.)-.5));
    col*=.84+.26*hsValue(q*1.8);
    col*=1.-.65*j;
    col*=1.-.20*exp(-max(hkPos.y-3.0,0.)*4.0);
    ${HOLD} outgoingLight*=col;
    if(npNight>.5) outgoingLight+=diffuseColor.rgb*.08;
  `);

  shade(mats.mSlateWall, "slate-ashlar", `
    vec3 n=npN; vec2 q=npFace(hkPos,n); float fw=npFine(q), near=1.-smoothstep(.004,.025,fw);
    vec2 sz=vec2(.62,.31), g=q/sz; g.x+=mod(floor(g.y),2.)*.5;
    vec2 id=floor(g), f=fract(g), d=min(f,1.-f)*sz;
    float j=(1.-smoothstep(.003,.009+fw,min(d.x,d.y)))*min(1.,.014/fw+.10);
    float h=hsHash(id+7.), grit=hsValue(q*28.);
    vec3 col=mix(vec3(.78,.80,.82),vec3(1.12,1.10,1.06),h)*(.86+.22*hsValue(q*.9));
    col*=1.+near*.15*(grit-.5);
    col*=1.-.50*j;
    ${HOLD} outgoingLight*=col;
    if(npNight>.5) outgoingLight+=diffuseColor.rgb*.09;
  `);

  // -------------------------------------------------------------------------
  // 3. GRANITE: MONOLITHIC PALE CREAM-GREY GRANITE (Archway, Stupa, Stairs,
  //    Bridge Coping, Drum Balustrades — Findings #6, #7, #8, #13, #18!)
  //    + Medium & Dark Granite for kerbs and ridges
  // -------------------------------------------------------------------------
  const baseGranite = street.granite();
  mats.mGranitePale = std("#d8d5ca", 0.78, 0.02, { map: baseGranite.map });
  shade(mats.mGranitePale, "granite-pale-mono", `
    vec3 n=npN; vec2 q=npFace(hkPos,n); float fw=npFine(q), near=1.-smoothstep(.003,.028,fw);
    float sp1=hsValue(q*22.), sp2=hsValue(q*68.), macro=hsValue(q*.65+2.);
    float k=(.92+.14*macro+near*(.10*(sp1-.5)+.08*(sp2-.5)));
    // Subtle weathering only near base — ZERO dark brick joints (monolithic HK granite!)
    k*=1.-.08*exp(-max(hkPos.y-2.9,0.)*2.2);
    ${HOLD} outgoingLight*=k;
    if(npNight>.5) outgoingLight+=diffuseColor.rgb*.11;
  `);

  mats.mGranite.color.set("#c8c5ba");
  mats.mGranite.map = baseGranite.map;
  mats.mGranite.roughness = 0.80;
  shade(mats.mGranite, "granite-light", `
    vec3 n=npN; vec2 q=npFace(hkPos,n); float fw=npFine(q);
    vec2 sz=vec2(1.45,.72), g=q/sz; g.x+=mod(floor(g.y),2.)*.5;
    vec2 d=min(fract(g),1.-fract(g))*sz;
    float j=(1.-smoothstep(.002,.007+fw,min(d.x,d.y)))*min(1.,.010/fw+.08);
    float h=hsHash(floor(g)+3.);
    float k=(.92+.14*h)*(.92+.14*hsValue(q*.9))*(1.-.26*j);
    ${HOLD} outgoingLight*=k;
    if(npNight>.5) outgoingLight+=diffuseColor.rgb*.10;
  `);

  mats.mGraniteDark.map = baseGranite.map;
  mats.mGraniteDark.roughness = 0.84;
  shade(mats.mGraniteDark, "granite-dark", `
    vec3 n=npN; vec2 q=npFace(hkPos,n); float fw=npFine(q);
    vec2 sz=vec2(.95,.46), g=q/sz; g.x+=mod(floor(g.y),2.)*.5;
    vec2 d=min(fract(g),1.-fract(g))*sz;
    float j=(1.-smoothstep(.003,.008+fw,min(d.x,d.y)))*min(1.,.012/fw+.12);
    float k=(.85+.22*hsHash(floor(g)+11.))*(.86+.24*hsValue(q*1.3))*(1.-.42*j);
    ${HOLD} outgoingLight*=k;
  `);

  // -------------------------------------------------------------------------
  // 4. HIGH-CONTRAST RIBBED CHINESE BARREL ROOF TILES (GREY & GLAZED ORANGE-GOLD)
  //    Fixed distance fade (0.65..2.40) so bold barrel flutes & glazed specular
  //    ridges remain crystal clear from 1 m out to 150 m (Findings #9, #14, #15, #19!)
  // -------------------------------------------------------------------------
  const BARREL_TILE_SHADER = (wTile, courseLen, gloss, mossTint) => `
    vec3 n=npN, ray=hsRay();
    vec3 down=vec3(n.x*n.y,n.y*n.y-1.,n.z*n.y);
    float isSlope=step(.05,length(down));
    down=isSlope>.5?normalize(down):vec3(0.,0.,1.);
    vec3 along=normalize(cross(n,down));
    vec2 q=vec2(dot(hkPos,along),dot(hkPos,down))/vec2(${wTile},${courseLen});
    vec2 id=floor(q), f=fract(q);
    float fw=max(length(fwidth(q)),1e-4);
    float ribVis=1.-smoothstep(.65,2.45,fw);
    float courseVis=1.-smoothstep(.45,1.85,fw);
    // Bold semicircular Chinese barrel-tile rib profile (deep dark shadow troughs + bright round crests!)
    float sRib=sin(3.14159*f.x);
    float barrel=.28+.94*pow(max(0.,sRib),.72);
    float trough=smoothstep(.04,.18,f.x)*smoothstep(.04,.18,1.-f.x);
    float lap=1.-.46*smoothstep(.70,.97,f.y)*courseVis;
    float h=hsHash(id), patch1=hsValue(q*vec2(.10,.15)+4.);
    float k=mix(.84,barrel*(.66+.34*trough)*lap,ribVis)*(.85+.26*h)*(.88+.22*patch1);
    vec3 col=diffuseColor.rgb*k;
    col=mix(col,col*vec3(${mossTint}),.24*smoothstep(.58,.88,hsValue(q*vec2(.09,.07)+9.)));
    float light=dot(outgoingLight,vec3(.30,.55,.15))/max(dot(diffuseColor.rgb,vec3(.30,.55,.15)),.01);
    outgoingLight=col*light;
    // Glazed directional highlight riding along every cylindrical tile crest
    vec3 nTilted=normalize(n+along*cos(3.14159*f.x)*.62*ribVis);
    float fres=pow(1.-abs(dot(nTilted,ray)),2.6);
    float crestSpec=pow(max(0.,sRib),3.0)*ribVis;
    vec3 skyR=hsSoft(hkPos,reflect(ray,nTilted),.12);
    outgoingLight+=skyR*${gloss}*(.34+.66*fres+.45*crestSpec)*hkStrength*(1.-.85*npNight);
    if(npNight>.5) outgoingLight+=col*.08;
  `;
  mats.mGreyTile.color.set("#36383a");
  mats.mGreyTile.roughness = 0.68;
  shade(mats.mGreyTile, "grey-barrel-tile", BARREL_TILE_SHADER("0.22", "0.28", "0.09", ".82,.84,.80"));

  mats.mGoldTile.color.set("#e68612");
  mats.mGoldTile.roughness = 0.28;
  mats.mGoldTile.metalness = 0.10;
  shade(mats.mGoldTile, "gold-barrel-tile", BARREL_TILE_SHADER("0.20", "0.26", "0.52", "1.08,.86,.52"));

  // -------------------------------------------------------------------------
  // 5. TERMINAL STANDING-SEAM ROOF, PALE GREY-GREEN FASCIA, CORRUGATED CEILING
  //    & BRUSHED / SILVER-GREY ARCHITECTURAL METALS (Findings #4, #5, #13!)
  // -------------------------------------------------------------------------
  mats.mTermRoof.color.set("#727d71");
  mats.mTermRoof.roughness = 0.42;
  mats.mTermRoof.metalness = 0.44;
  shade(mats.mTermRoof, "term-seam-roof", `
    vec3 n=npN, ray=hsRay();
    vec2 q=hkPos.xz; float fw=npFine(q), near=1.-smoothstep(.01,.09,fw);
    float seamX=fract(q.x/.48);
    float rib=(1.-smoothstep(.04,.10,min(seamX,1.-seamX)))*near;
    float panTone=.90+.14*hsHash(vec2(floor(q.x/.48),floor(q.y/6.0)));
    vec3 c=diffuseColor.rgb*panTone*(.90+.18*hsValue(q*.18))*(1.-.42*rib);
    float light=dot(outgoingLight,vec3(.30,.55,.15))/max(dot(diffuseColor.rgb,vec3(.30,.55,.15)),.01);
    vec3 mir=hsSoft(hkPos,reflect(ray,n),.16);
    outgoingLight=c*light*.84+mir*vec3(.38,.42,.38)*(.24+.55*pow(1.-abs(dot(n,ray)),3.))*hkStrength*(1.-.85*npNight);
  `);

  // Pale grey-green profiled metal roof fascia matching 03.jpg & 05.jpg!
  mats.mTermFascia = std("#7b887e", 0.46, 0.40);
  shade(mats.mTermFascia, "term-fascia-gg", `
    vec3 n=npN, ray=hsRay(); vec2 q=npFace(hkPos,n); float fw=npFine(q);
    float rib=smoothstep(.08,.24,abs(fract(q.x/.28)-.5)*2.)*(1.-smoothstep(.015,.12,fw));
    float k=(.80+.22*rib)*(.92+.14*hsValue(q*.6));
    outgoingLight*=k;
    outgoingLight+=hsSoft(hkPos,reflect(ray,n),.20)*vec3(.22,.26,.24)*hkStrength*(1.-.85*npNight);
  `);

  // Bright light-grey corrugated steel ceiling deck inside departure hall (10.jpg!)
  mats.mTermCeiling = std("#aeb5b2", 0.56, 0.36, { side: T.DoubleSide });
  shade(mats.mTermCeiling, "term-corrugated-ceil", `
    vec3 n=npN; vec2 q=npFace(hkPos,n); float fw=npFine(q);
    float corr=.76+.28*sin(q.x*22.0)*(1.-smoothstep(.02,.15,fw));
    outgoingLight*=corr*(.92+.14*hsValue(q*.4));
  `);

  mats.mTermSoffit.color.set("#636c68");
  shade(mats.mTermSoffit, "term-soffit", `
    vec3 n=npN; vec2 q=npFace(hkPos,n); float fw=npFine(q);
    float rib=smoothstep(.08,.22,abs(fract(q.x/.30)-.5)*2.)*(1.-smoothstep(.015,.10,fw));
    outgoingLight*=(.78+.24*rib)*(.92+.16*hsValue(q*.5));
  `);

  mats.mSilverMetal = std("#9ea5ab", 0.42, 0.48);
  street.steel(mats.mSilverMetal, { tint: [0.66, 0.68, 0.70], blur: 0.14, grain: 0.25, key: "np-silv-rail" });
  street.steel(mats.mSteelGalv, { tint: [0.64, 0.66, 0.68], blur: 0.14, grain: 0.30, key: "np-galv" });
  street.steel(mats.mSteelDark, { tint: [0.24, 0.27, 0.30], blur: 0.14, grain: 0.25, key: "np-dark" });
  street.steel(mats.mCabinSilver, { tint: [0.76, 0.79, 0.82], blur: 0.09, grain: 0.30, key: "np-cab-silv" });
  street.steel(mats.mGoldMetal, { tint: [0.82, 0.64, 0.24], blur: 0.12, grain: 0.20, key: "np-gold" });
  shade(mats.mCabinBlue, "cabin-blue", `
    vec3 n=npN, ray=hsRay();
    vec3 mir=hsSoft(hkPos,reflect(ray,n),.09);
    float f=pow(1.-abs(dot(n,ray)),3.5);
    outgoingLight=outgoingLight*.86+mir*vec3(.22,.42,.72)*(.18+.58*f)*hkStrength*(1.-.85*npNight);
  `);
  shade(mats.mCabinChamp, "cabin-champ", `
    vec3 n=npN, ray=hsRay();
    vec3 mir=hsSoft(hkPos,reflect(ray,n),.11);
    float f=pow(1.-abs(dot(n,ray)),3.5);
    outgoingLight=outgoingLight*.88+mir*vec3(.78,.70,.52)*(.20+.52*f)*hkStrength*(1.-.85*npNight);
  `);
  shade(mats.mBullwheelRed, "bullwheel-red", `
    vec3 n=npN; outgoingLight*=.86+.22*hsValue(hkPos.xy*3.5+hkPos.z*2.1);
  `);
  shade(mats.mCableRope, "cable-rope", `
    outgoingLight*=.82+.32*hsValue(vec2(hkPos.z*18.,hkPos.y*9.));
  `);

  // Deep navy-blue corrugated shop awnings for Walking with Buddha (27.jpg!)
  mats.mAwningNavy = std("#223a64", 0.56, 0.12);
  shade(mats.mAwningNavy, "awning-navy", `
    vec3 n=npN; vec2 q=npFace(hkPos,n);
    float wave=.82+.24*sin(q.x*18.0);
    outgoingLight*=wave*(.92+.14*hsValue(q*2.0));
  `);

  // -------------------------------------------------------------------------
  // 6. WOOD, LIGHT-YELLOW SLATTED BAMBOO, ARCHWAY LINTEL, DRUMS & BARK
  // -------------------------------------------------------------------------
  const WOOD_BODY = (grainFreq) => `
    vec3 n=npN; vec2 q=npFace(hkPos,n); float fw=npFine(q), near=1.-smoothstep(.003,.025,fw);
    float g1=hsValue(vec2(q.x*${grainFreq},q.y*2.8)+hsValue(q*4.)*.6);
    float g2=hsValue(vec2(q.x*2.4,q.y*${grainFreq}));
    float g=mix(g1,g2,step(.5,abs(n.y)));
    float k=(.80+.28*g+near*.12*(hsValue(q*42.)-.5))*(.88+.20*hsValue(q*1.2));
    ${HOLD} outgoingLight*=k;
    if(npNight>.5) outgoingLight+=diffuseColor.rgb*.09;
  `;
  shade(mats.mTimberDark, "timber-dark", WOOD_BODY("24.0"));
  shade(mats.mTimberOchre, "timber-ochre", WOOD_BODY("18.0"));
  mats.mArchLintel.color.set("#624a3c");
  shade(mats.mArchLintel, "arch-lintel", WOOD_BODY("16.0"));
  shade(mats.mDiscoveryBlue, "disc-blue", `
    vec3 n=npN; vec2 q=npFace(hkPos,n);
    float fret=abs(sin(q.x*16.0))*abs(sin(q.y*12.0));
    outgoingLight*=.82+.24*hsValue(q*3.5)+.10*smoothstep(.4,.8,fret);
  `);
  shade(mats.mDrumCrimson, "drum-lacquer", `
    vec3 n=npN, ray=hsRay();
    vec3 mir=hsSoft(hkPos,reflect(ray,n),.14);
    float f=pow(1.-abs(dot(n,ray)),3.);
    outgoingLight*=.88+.18*hsValue(hkPos.xy*5.+hkPos.z*4.);
    outgoingLight+=mir*vec3(.55,.16,.14)*(.15+.45*f)*hkStrength*(1.-.85*npNight);
  `);
  mats.mBark.color.set("#645749");
  shade(mats.mBark, "bodhi-bark", `
    vec3 n=npN; vec2 q=npFace(hkPos,n); float fw=npFine(q), near=1.-smoothstep(.003,.025,fw);
    float furrow=hsValue(vec2(q.x*14.,q.y*2.4)+hsValue(q*4.5)*.9);
    float patch1=hsValue(q*1.8+3.), moss=smoothstep(.46,.78,hsValue(q*2.6+8.))*(.4+.6*max(0.,n.y));
    vec3 c=diffuseColor.rgb*(.66+.50*furrow+near*.14*(hsValue(q*48.)-.5))*(.84+.30*patch1);
    c=mix(c,c*vec3(.68,.92,.54),moss*.48);
    float light=dot(outgoingLight,vec3(.30,.55,.15))/max(dot(diffuseColor.rgb,vec3(.30,.55,.15)),.01);
    outgoingLight=c*light;
  `);

  // Warm bronze-sandstone Buddha material inside Bodhi tree hollow (not stark white!)
  mats.mBuddhaStone = std("#a89a82", 0.72, 0.08);
  shade(mats.mBuddhaStone, "buddha-stone", `
    vec3 n=npN; vec2 q=npFace(hkPos,n);
    outgoingLight*=.84+.26*hsValue(q*6.0)+.10*(hsValue(q*24.)-.5);
  `);

  // Pale golden-straw open-slatted vertical bamboo screen (03.jpg, 10.jpg! Finding #3!)
  const bambooTex = hk.canvas(512, 256, (c, w, h) => {
    const r = hk.rng(3602);
    c.clearRect(0, 0, w, h);
    // Airy pale daylight shadow gap behind light-yellow vertical bamboo slats
    c.fillStyle = "rgba(62,56,44,0.45)";
    c.fillRect(0, 0, w, h);
    for (let x = 0; x < w; x += 14) {
      const d = Math.round((r() - 0.5) * 20);
      const g = c.createLinearGradient(x + 2, 0, x + 11, 0);
      g.addColorStop(0.0, `rgb(${198 + d},${178 + d},${126 + d})`);
      g.addColorStop(0.42, `rgb(${242 + d},${226 + d},${174 + d})`);
      g.addColorStop(1.0, `rgb(${182 + d},${162 + d},${112 + d})`);
      c.fillStyle = g;
      c.fillRect(x + 2, 0, 9, h);
      c.fillStyle = "rgba(138,116,74,0.38)";
      const off = Math.floor(r() * 48);
      for (let y = off; y < h; y += 58) c.fillRect(x + 2, y, 9, 2);
    }
  });
  bambooTex.wrapS = bambooTex.wrapT = T.RepeatWrapping;
  bambooTex.repeat.set(4, 2);
  mats.mBamboo.color.set("#ffffff");
  mats.mBamboo.map = bambooTex;
  mats.mBamboo.roughness = 0.68;
  mats.mBamboo.transparent = true;
  mats.mBamboo.alphaTest = 0.3;
  mats.mBamboo.side = T.DoubleSide;
  mats.mBambooSlat = std("#e2d09c", 0.68, 0.02);
  shade(mats.mBambooSlat, "bamboo-slat", WOOD_BODY("20.0"));

  // -------------------------------------------------------------------------
  // 7. FIVE PHOTO-VERIFIED VILLAGE PAVING ZONES (METRIC WORLD-SPACE SHADERS)
  // -------------------------------------------------------------------------
  mats.mPaveFan = std("#c7b592", 0.88);
  shade(mats.mPaveFan, "pave-fan", `
    vec2 p=hkPos.xz; float fw=npFine(p), near=1.-smoothstep(.008,.075,fw);
    vec2 c1=p-vec2(-3.2,5.5), c2=p-vec2(18.0,-34.0);
    vec2 q=length(c1)<26.?c1:c2;
    float r=length(q), ang=atan(q.y,q.x);
    float ringW=.125, ring=floor(r/ringW), nArc=max(12.,floor(6.2832*(ring+.5)*ringW/.23));
    float u=(ang/6.2832+.5)*nArc+mod(ring,2.)*.5;
    vec2 cell=vec2(floor(u),ring), f=vec2(fract(u),fract(r/ringW));
    vec2 d=vec2(min(f.x,1.-f.x)*.23,min(f.y,1.-f.y)*ringW);
    float grout=(1.-smoothstep(.003,.010+fw,min(d.x,d.y)))*min(1.,.014/fw+.08)*near;
    float h=hsHash(cell), h2=hsHash(cell+17.);
    vec3 c=h<.35?vec3(.92,.88,.82):h<.76?vec3(1.06,.97,.78):vec3(.80,.78,.74);
    c*=.88+.22*hsValue(p*.24)+near*.14*(hsValue(p*34.)-.5);
    c*=(.94+.12*h2)*(1.-.52*grout);
    c*=1.-.10*smoothstep(.58,.86,hsValue(p*.42+5.));
    ${HOLD} outgoingLight*=c;
    if(npNight>.5) outgoingLight+=diffuseColor.rgb*.11;
  `);
  mats.mCobble = mats.mPaveFan;

  mats.mPaveBrick = std("#c4b292", 0.88);
  shade(mats.mPaveBrick, "pave-brick", `
    vec2 p=hkPos.xz; float fw=npFine(p), near=1.-smoothstep(.008,.07,fw);
    float cs=cos(.34), sn=sin(.34);
    vec2 b=vec2(p.x*cs-p.y*sn,p.x*sn+p.y*cs);
    vec2 sz=vec2(.22,.095), g=b/sz; g.x+=mod(floor(g.y),2.)*.5;
    vec2 id=floor(g), f=fract(g), d=min(f,1.-f)*sz;
    float grout=(1.-smoothstep(.003,.009+fw,min(d.x,d.y)))*min(1.,.013/fw+.08)*near;
    float h=hsHash(id), h2=hsHash(id+29.);
    vec3 c=h<.32?vec3(.82,.80,.76):h<.74?vec3(1.08,.97,.76):vec3(.96,.92,.84);
    c*=(.86+.24*hsValue(p*.35)+near*.15*(hsValue(p*38.)-.5))*(.93+.14*h2);
    c*=1.-.55*grout;
    ${HOLD} outgoingLight*=c;
    if(npNight>.5) outgoingLight+=diffuseColor.rgb*.11;
  `);

  // Diagonal herringbone warm buff-grey brick paving for East Main Street (14.jpg! Finding #17!)
  mats.mPaveHerring = std("#bfb196", 0.88);
  shade(mats.mPaveHerring, "pave-herring", `
    vec2 p=hkPos.xz; float fw=npFine(p), near=1.-smoothstep(.008,.07,fw);
    float cs=cos(.40), sn=sin(.40);
    vec2 b=vec2(p.x*cs-p.y*sn,p.x*sn+p.y*cs)/.11;
    vec2 cell=floor(b), f=fract(b);
    float diag=mod(cell.x+cell.y,2.);
    vec2 brickId=diag<.5?vec2(floor((cell.x-cell.y)*.5),cell.x+cell.y):vec2(cell.x+cell.y,floor((cell.y-cell.x)*.5));
    float eA=min(f.x,1.-f.x), eB=min(f.y,1.-f.y);
    float seam=diag<.5?min(eA,min(f.y,1.-f.y)*(.5+step(.5,mod(cell.x,2.)))):min(eB,min(f.x,1.-f.x)*(.5+step(.5,mod(cell.y,2.))));
    float grout=(1.-smoothstep(.04,.11+fw*6.,seam))*near;
    float h=hsHash(brickId+5.);
    vec3 c=h<.30?vec3(.80,.79,.76):h<.70?vec3(1.08,.98,.78):vec3(.96,.90,.78);
    c*=(.86+.22*hsValue(p*.32)+near*.14*(hsValue(p*34.)-.5));
    c*=1.-.50*grout;
    ${HOLD} outgoingLight*=c;
    if(npNight>.5) outgoingLight+=diffuseColor.rgb*.11;
  `);

  mats.mPaveGrey = std("#919089", 0.86);
  shade(mats.mPaveGrey, "pave-grey-setts", `
    vec2 p=hkPos.xz; float fw=npFine(p), near=1.-smoothstep(.008,.075,fw);
    float cs=cos(-.38), sn=sin(-.38);
    vec2 b=vec2(p.x*cs-p.y*sn,p.x*sn+p.y*cs);
    vec2 sz=vec2(.30,.24), g=b/sz; g.x+=mod(floor(g.y),2.)*.5;
    vec2 id=floor(g), f=fract(g), d=min(f,1.-f)*sz;
    float grout=(1.-smoothstep(.004,.011+fw,min(d.x,d.y)))*min(1.,.016/fw+.10)*near;
    float h=hsHash(id), h2=hsHash(id+13.);
    vec3 c=mix(vec3(.76,.77,.76),vec3(1.12,1.10,1.04),h);
    c=mix(c,c*vec3(.96,.92,.82),step(.78,h2)*.55);
    c*=.86+.24*hsValue(p*.22)+near*.15*(hsValue(p*32.)-.5);
    c=mix(c,vec3(.26,.28,.24),grout*.58);
    c*=1.-.10*smoothstep(.55,.85,hsValue(p*.48+11.));
    ${HOLD} outgoingLight*=c;
    if(npNight>.5) outgoingLight+=diffuseColor.rgb*.11;
  `);

  mats.mFlagstone = std("#bda98b", 0.86);
  shade(mats.mFlagstone, "pave-flagstone", `
    vec2 p=hkPos.xz; float fw=npFine(p), near=1.-smoothstep(.006,.065,fw);
    vec2 u=p*1.95; vec2 id=vec2(0.), best=vec2(9.);
    for(int ix=-1;ix<=1;ix++)for(int iy=-1;iy<=1;iy++){
      vec2 k=floor(u)+vec2(float(ix),float(iy));
      vec2 j=.14+.72*vec2(hsHash(k+3.),hsHash(k+17.));
      float dist=length(u-k-j);
      if(dist<best.x){best=vec2(dist,best.x);id=k;}else best.y=min(best.y,dist);
    }
    float edge=(best.y-best.x)*.26;
    float grout=(1.-smoothstep(.006,.016+fw,edge))*min(1.,.022/fw+.10)*near;
    float h=hsHash(id+7.), h2=hsHash(id+23.);
    vec3 c=h<.30?vec3(.78,.80,.78):h<.68?vec3(1.14,.98,.74):vec3(.98,.92,.80);
    c*=(.86+.24*hsValue(p*.75)+near*.16*(hsValue(p*30.)-.5))*(.92+.16*h2);
    c=mix(c,vec3(.38,.36,.32),grout*.72);
    ${HOLD} outgoingLight*=c;
    if(npNight>.5) outgoingLight+=diffuseColor.rgb*.10;
  `);

  mats.mConcreteDeck = std("#b0aea5", 0.88);
  shade(mats.mConcreteDeck, "concrete-deck", `
    vec2 p=hkPos.xz; float fw=npFine(p), near=1.-smoothstep(.005,.04,fw);
    vec2 sz=vec2(3.2,3.2), d=min(fract(p/sz),1.-fract(p/sz))*sz;
    float j=(1.-smoothstep(.004,.012+fw,min(d.x,d.y)))*min(1.,.018/fw+.08)*near;
    float k=(.86+.22*hsValue(p*.42)+.09*(hsValue(p*2.8)-.5)+near*.10*(hsValue(p*32.)-.5))*(1.-.42*j);
    k*=1.-.14*smoothstep(.58,.86,hsValue(p*1.1+6.));
    ${HOLD} outgoingLight*=k;
  `);

  // -------------------------------------------------------------------------
  // 8. CRISP SMOOTH MULTI-OCTAVE LANTAU HILLSIDE SHADER (ZERO PIXELATED BLOCKS!
  //    Matched to sunlit Lantau slopes in 18.jpg (#54603b, muted olive-moss chroma ~22)
  //    with organic scrub clump blotches & fine continuous foliage grain!)
  // -------------------------------------------------------------------------
  const HILL_SHADER = (alphaExpr, darkBias = 1.0) => `
    vec3 n=npN; vec2 p=hkPos.xz; float fw=npFine(p), near=1.-smoothstep(.008,.12,fw);
    float n1=hsValue(p*.065), n2=hsValue(p*.24+4.), n3=hsValue(p*.95+9.);
    float n4=hsValue(p*3.4+2.), n5=hsValue(p*11.5+7.), blade=hsValue(p*28.0+1.3);
    float tuft=hsValue(p*5.8+13.1), darkClump=smoothstep(.44,.82,hsValue(p*1.45+3.7)*0.6+n4*0.4);
    vec3 forest=vec3(.048,.066,.032);
    vec3 meadow=vec3(.086,.106,.048);
    vec3 olive=vec3(.126,.132,.064);
    vec3 soil=vec3(.088,.076,.056);
    vec3 rock=vec3(.155,.150,.138);
    vec3 c=mix(forest,meadow,smoothstep(.20,.80,n1*.55+n2*.45));
    c=mix(c,olive,smoothstep(.50,.88,n2*.48+n3*.52)*.60);
    c=mix(c,forest*.72,darkClump*.42);
    c=mix(c,soil,smoothstep(.58,.86,hsValue(p*.18+17.))*.38);
    float slope=1.-clamp(n.y,0.,1.);
    float rockMask=smoothstep(.20,.48,slope+.18*(n3-.45));
    c=mix(c,rock*(.76+.44*n4),rockMask*.65);
    // Rich continuous multi-scale foliage/scrub grain (zero discrete floor() grid!)
    float grain=(.34*(tuft-.5)+.28*(n5-.5)+.22*(blade-.5))*(.45+.55*near);
    c*=(.82+.36*n3+.20*(n4-.5)+grain)*${darkBias.toFixed(2)};
    float light=dot(outgoingLight,vec3(.30,.55,.15))/max(dot(diffuseColor.rgb,vec3(.30,.55,.15)),.01);
    outgoingLight=c*light;
    if(npNight>.5) outgoingLight+=c*.18;
    ${alphaExpr}
  `;
  mats.mHillGreen = std("#4a5836", 0.96, 0.0, { transparent: true, depthWrite: true, side: T.DoubleSide });
  shade(mats.mHillGreen, "hill-feather", HILL_SHADER("diffuseColor.a *= smoothstep(0.04, 1.15, hkPos.y);", 1.00));

  mats.mHillDark = std("#3d4b2d", 0.96, 0.0, { transparent: true, depthWrite: true, side: T.DoubleSide });
  shade(mats.mHillDark, "hill-dark-feather", HILL_SHADER("diffuseColor.a *= smoothstep(0.04, 1.15, hkPos.y);", 0.88));

  // Opaque along the Terminal north concrete turning-court curb (z=-15.0), feathering smoothly ONLY at outer hill edges!
  mats.mHillCourt = std("#4a5836", 0.96, 0.0, { transparent: true, depthWrite: true, side: T.DoubleSide });
  shade(mats.mHillCourt, "hill-court-bank", HILL_SHADER(
    "diffuseColor.a *= smoothstep(-26.5, -22.0, hkPos.z) * smoothstep(-66.0, -63.6, hkPos.x) * smoothstep(-29.5, -34.5, hkPos.x);",
    0.96
  ));

  mats.mBoulder = std("#7e7c74", 0.92);
  shade(mats.mBoulder, "boulder", `
    vec3 n=npN; vec2 q=npFace(hkPos,n);
    float g=hsValue(q*2.8)*.55+hsValue(q*11.)*.30+hsValue(q*36.)*.15;
    vec3 c=diffuseColor.rgb*(.72+.50*g);
    c=mix(c,c*vec3(.74,.92,.58),smoothstep(.45,.82,n.y)*smoothstep(.45,.75,hsValue(q*3.2+4.))*.50);
    float light=dot(outgoingLight,vec3(.30,.55,.15))/max(dot(diffuseColor.rgb,vec3(.30,.55,.15)),.01);
    outgoingLight=c*light;
  `);

  // -------------------------------------------------------------------------
  // 9. CRYSTAL-CLEAR REFLECTIVE ARCHITECTURAL GLASS (Findings #1, #9, #17, #21!)
  // -------------------------------------------------------------------------
  mats.mGlassShop.color.set("#1c2b34");
  mats.mGlassShop.roughness = 0.06;
  mats.mGlassShop.metalness = 0.16;
  mats.mGlassShop.opacity = 0.44;
  mats.mGlassShop.transparent = true;
  hk.glass("np360_shop_glass_r2", mats.mGlassShop, 0.44, 14, 2.4);

  // Frameless ultra-clear reflective entrance doors (Terminal 08.jpg & LiNong Tea 06.jpg!)
  mats.mGlassClear = std("#22343e", 0.04, 0.16, { transparent: true, opacity: 0.30, side: T.DoubleSide });
  hk.glass("np360_clear_glass", mats.mGlassClear, 0.50, 16, 2.2);

  // Emerald-green tinted architectural glazing for Ngong Ping Nature Centre (14.jpg!)
  mats.mGlassGreen = std("#26583e", 0.05, 0.18, { transparent: true, opacity: 0.46 });
  hk.glass("np360_green_glass", mats.mGlassGreen, 0.46, 14, 2.4);

  // -------------------------------------------------------------------------
  // 10. LINGNAN ARCHITECTURAL DETAIL TEXTURES (DRIP-EAVES, SILVER-GREY BRIDGE
  //     LATTICE, VARIED DARK-TONED SHOP INTERIORS, SHUTTERS, MURALS, POSTERS!)
  // -------------------------------------------------------------------------
  function makeDripEaveMat(baseHex, hiHex, darkHex) {
    const tex = hk.canvas(512, 128, (c, w, h) => {
      c.clearRect(0, 0, w, h);
      const step = 32;
      for (let x = 0; x < w; x += step) {
        c.fillStyle = darkHex;
        c.beginPath(); c.moveTo(x + 2, 54); c.lineTo(x + step - 2, 54); c.lineTo(x + step * 0.5, 118); c.closePath(); c.fill();
        c.fillStyle = baseHex;
        c.beginPath(); c.moveTo(x + 5, 52); c.lineTo(x + step - 5, 52); c.lineTo(x + step * 0.5, 108); c.closePath(); c.fill();
        c.fillStyle = darkHex;
        c.beginPath(); c.arc(x + step * 0.5, 42, 14, 0, TAU); c.fill();
        c.fillStyle = hiHex;
        c.beginPath(); c.arc(x + step * 0.5, 40, 10.5, 0, TAU); c.fill();
        c.strokeStyle = darkHex;
        c.lineWidth = 2;
        c.beginPath(); c.arc(x + step * 0.5, 40, 6.5, 0, TAU); c.stroke();
      }
    });
    tex.wrapS = T.RepeatWrapping;
    tex.wrapT = T.ClampToEdgeWrapping;
    return new T.MeshStandardMaterial({ map: tex, alphaTest: 0.42, roughness: 0.58, side: T.DoubleSide });
  }
  mats.mGreyDrip = makeDripEaveMat("#50565e", "#767e88", "#262a2e");
  mats.mGoldDrip = makeDripEaveMat("#e08814", "#f8bc46", "#884a0a");

  // Intricate square-aspect Chinese geometric ice-ray/key-fret lattice (Finding #13: light silver-grey!)
  function makeFretworkMat(barColor, hiColor = null, metalness = 0.42) {
    const tex = hk.canvas(256, 256, (c, w, h) => {
      c.clearRect(0, 0, w, h);
      c.strokeStyle = barColor;
      c.lineWidth = 14;
      c.strokeRect(7, 7, w - 14, h - 14);
      c.lineWidth = 8;
      c.strokeRect(24, 24, w - 48, h - 48);
      // Intricate stepped Chinese geometric fretwork (square 1:1 proportions matching 11.jpg!)
      c.lineWidth = 7;
      c.beginPath();
      // Central interlocking key-fret & stepped square web
      c.moveTo(24, 128); c.lineTo(232, 128);
      c.moveTo(128, 24); c.lineTo(128, 232);
      c.strokeRect(56, 56, 144, 144);
      c.strokeRect(86, 86, 84, 84);
      // Stepped corner elbows
      for (const [cx, sx] of [[24, 1], [232, -1]]) {
        for (const [cy, sy] of [[24, 1], [232, -1]]) {
          c.moveTo(cx + sx * 32, cy); c.lineTo(cx + sx * 32, cy + sy * 62); c.lineTo(cx + sx * 62, cy + sy * 62);
          c.moveTo(cx, cy + sy * 32); c.lineTo(cx + sx * 62, cy + sy * 32);
        }
      }
      c.stroke();
      if (hiColor) {
        c.strokeStyle = hiColor;
        c.lineWidth = 2;
        c.strokeRect(26, 26, w - 52, h - 52);
      }
    });
    tex.wrapS = tex.wrapT = T.RepeatWrapping;
    return new T.MeshStandardMaterial({
      map: tex, alphaTest: 0.45, roughness: 0.46, metalness, side: T.DoubleSide,
    });
  }
  mats.mBridgeLattice = makeFretworkMat("#a2a8ae", "#c6ccd2", 0.48); // Light silver-grey (11.jpg!)
  mats.mWoodLattice = makeFretworkMat("#3e2d23", null, 0.08);
  mats.mDiscLattice = makeFretworkMat("#58626c", "#828c96", 0.36);

  // Diamond Carved Lattice Medallion on 2F Crescent Shops white plaster piers (20.jpg!)
  const diamondTex = hk.canvas(256, 256, (c, w, h) => {
    c.clearRect(0, 0, w, h);
    c.save();
    c.translate(w / 2, h / 2);
    c.rotate(PI / 4);
    c.fillStyle = "#2b2a28";
    c.fillRect(-74, -74, 148, 148);
    c.strokeStyle = "#5a5854";
    c.lineWidth = 14;
    c.strokeRect(-72, -72, 144, 144);
    c.strokeStyle = "#d0ccc0";
    c.lineWidth = 7;
    for (let i = -48; i <= 48; i += 24) {
      c.beginPath(); c.moveTo(i, -64); c.lineTo(i, 64); c.stroke();
      c.beginPath(); c.moveTo(-64, i); c.lineTo(64, i); c.stroke();
    }
    c.restore();
  });
  mats.mDiamondMedallion = new T.MeshStandardMaterial({ map: diamondTex, alphaTest: 0.4, roughness: 0.72 });

  // Ornate Blue Carved Bracket & Key-Fret Frieze for Discovery Centre & WwB (22.jpg, 23.jpg, 27.jpg!)
  const blueFriezeTex = hk.canvas(512, 128, (c, w, h) => {
    c.fillStyle = "#243b62";
    c.fillRect(0, 0, w, h);
    c.fillStyle = "#8a2d28";
    c.fillRect(0, 0, w, 16);
    c.fillRect(0, h - 18, w, 18);
    c.fillStyle = "#d4a448";
    c.fillRect(0, 16, w, 5);
    c.fillRect(0, h - 23, w, 5);
    for (let x = 0; x < w; x += 64) {
      c.fillStyle = "#36568a";
      c.fillRect(x + 6, 28, 52, 70);
      c.strokeStyle = "#d8c494";
      c.lineWidth = 4;
      c.strokeRect(x + 12, 34, 40, 58);
      c.strokeRect(x + 22, 44, 20, 38);
      c.fillStyle = "#182844";
      c.fillRect(x + 28, 52, 8, 22);
    }
  });
  blueFriezeTex.wrapS = T.RepeatWrapping;
  blueFriezeTex.wrapT = T.ClampToEdgeWrapping;
  blueFriezeTex.repeat.set(3, 1);
  mats.mBlueFrieze = new T.MeshStandardMaterial({ map: blueFriezeTex, roughness: 0.62 });

  // REALISTIC LOW-SATURATION DARK-TONED VARIED SHOP INTERIORS (Finding #20: ZERO cartoon bookshelves!)
  function makeShopInteriorMat(seed, wallTop, wallMid, counterCol, spotTint, accentHex) {
    const tex = hk.canvas(512, 384, (c, w, h) => {
      const r = hk.rng(seed);
      // Deep realistic shaded interior room gradient
      const g = c.createLinearGradient(0, 0, 0, h);
      g.addColorStop(0.0, "#101114");
      g.addColorStop(0.24, wallTop);
      g.addColorStop(0.68, wallMid);
      g.addColorStop(1.0, "#141210");
      c.fillStyle = g;
      c.fillRect(0, 0, w, h);
      // Recessed perspective ceiling grid & subtle warm halogen spotlight cones
      c.fillStyle = "rgba(0,0,0,0.42)";
      c.fillRect(0, 0, w, 52);
      for (let lx = 86; lx < w; lx += 165) {
        const rg = c.createRadialGradient(lx, 46, 4, lx, 110, 128);
        rg.addColorStop(0.0, spotTint);
        rg.addColorStop(0.35, "rgba(210,180,130,0.16)");
        rg.addColorStop(1.0, "rgba(0,0,0,0)");
        c.fillStyle = rg;
        c.fillRect(0, 0, w, h);
        c.fillStyle = "#f4e6c4";
        c.fillRect(lx - 7, 32, 14, 5);
      }
      // Subtle architectural partition pilasters & backlit niche alcove
      c.fillStyle = "rgba(18,16,15,0.68)";
      for (let px = 0; px < w; px += 170) c.fillRect(px, 48, 22, h - 48);
      // Muted monochrome/neutral display racks & silhouette wares (zero garish neon blocks!)
      for (let bx = 34; bx < w - 34; bx += 170) {
        c.fillStyle = "rgba(28,24,22,0.75)";
        c.fillRect(bx, 108, 122, 192);
        c.fillStyle = accentHex;
        c.fillRect(bx + 12, 124, 98, 54);
        for (let sy = 198; sy <= 284; sy += 42) {
          c.fillStyle = "#221c18";
          c.fillRect(bx + 6, sy, 110, 5);
          for (let ix = bx + 14; ix < bx + 106; ix += 24) {
            const v = 46 + Math.floor(r() * 34);
            c.fillStyle = `rgb(${v + 12},${v + 6},${v})`;
            const ih = 14 + Math.floor(r() * 14);
            c.fillRect(ix, sy - ih, 14, ih);
          }
        }
      }
      // Foreground dark timber counter & shadowed tile floor strip
      c.fillStyle = counterCol;
      c.fillRect(0, h - 76, w, 76);
      c.fillStyle = "rgba(255,240,210,0.12)";
      c.fillRect(0, h - 78, w, 3);
    });
    tex.wrapS = T.RepeatWrapping;
    tex.wrapT = T.ClampToEdgeWrapping;
    return new T.MeshStandardMaterial({
      map: tex,
      roughness: 0.78,
      emissive: new T.Color("#cfa870"),
      emissiveMap: tex,
      emissiveIntensity: 0.24,
      polygonOffset: true,
      polygonOffsetFactor: -1,
      polygonOffsetUnits: -1,
    });
  }
  mats.mShopInterior = makeShopInteriorMat(20241, "#1e1b18", "#342d26", "#231c17", "rgba(255,232,188,0.52)", "rgba(82,68,54,0.45)");
  mats.mShopIntWarm = makeShopInteriorMat(20242, "#241e18", "#3c3024", "#281e16", "rgba(255,224,170,0.58)", "rgba(96,74,52,0.48)");
  mats.mShopIntCool = makeShopInteriorMat(20243, "#171d22", "#263138", "#1a2126", "rgba(220,236,245,0.48)", "rgba(54,78,88,0.48)");

  // Terminal North Lower Turning-Court Painted Retaining Wall Mural (17.jpg! Zero unverified text!)
  const muralTex = hk.canvas(1024, 256, (c, w, h) => {
    const g = c.createLinearGradient(0, 0, w, h);
    g.addColorStop(0.0, "#5ca8c8");
    g.addColorStop(0.5, "#82c2d6");
    g.addColorStop(1.0, "#4f94b6");
    c.fillStyle = g;
    c.fillRect(0, 0, w, h);
    // Stylized Lantau green mountain peaks & rolling hills
    c.fillStyle = "#5c9e50";
    c.beginPath(); c.moveTo(0, h); c.lineTo(140, 128); c.lineTo(310, 176); c.lineTo(520, 96); c.lineTo(740, 152); c.lineTo(910, 118); c.lineTo(w, 165); c.lineTo(w, h); c.closePath(); c.fill();
    c.fillStyle = "#3f7a44";
    c.beginPath(); c.moveTo(0, h); c.lineTo(200, 168); c.lineTo(430, 140); c.lineTo(660, 180); c.lineTo(w, 148); c.lineTo(w, h); c.closePath(); c.fill();
    // Golden silhouette dome & stylized colorful village/ferris/cable-car graphic motifs (17.jpg!)
    c.fillStyle = "#d4a438";
    c.beginPath(); c.arc(518, 92, 26, 0, TAU); c.fill();
    c.fillStyle = "#c85840";
    c.fillRect(88, 138, 64, 96);
    c.fillStyle = "#e0b848";
    c.fillRect(166, 156, 48, 78);
    c.fillStyle = "#28588e";
    c.fillRect(228, 128, 56, 106);
    // Cableway diagonal line & twin stylized gondola silhouettes
    c.strokeStyle = "#203448";
    c.lineWidth = 4;
    c.beginPath(); c.moveTo(320, 74); c.lineTo(860, 36); c.stroke();
    for (const [gx, gy, col] of [[420, 76, "#2c7ab8"], [660, 58, "#4ba652"], [780, 50, "#c85038"]]) {
      c.fillStyle = col;
      c.fillRect(gx - 18, gy, 36, 30);
      c.fillStyle = "#d8eef8";
      c.fillRect(gx - 14, gy + 4, 28, 14);
    }
    // Warm ochre base strip
    c.fillStyle = "#c4a878";
    c.fillRect(0, h - 26, w, 26);
  });
  mats.mTermMural = new T.MeshStandardMaterial({ map: muralTex, roughness: 0.78 });

  // Cable Car Discovery Centre Street-Facing Scenic Poster Wall (23.jpg! Zero unverified text!)
  const discPosterTex = hk.canvas(512, 320, (c, w, h) => {
    const g = c.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0.0, "#1d2c3c");
    g.addColorStop(0.45, "#467096");
    g.addColorStop(0.72, "#2f4e3c");
    g.addColorStop(1.0, "#182026");
    c.fillStyle = g;
    c.fillRect(0, 0, w, h);
    // Vertical panel divider seams matching 23.jpg multi-panel photo wall
    c.fillStyle = "#527a52";
    c.beginPath(); c.moveTo(0, 230); c.lineTo(160, 148); c.lineTo(340, 192); c.lineTo(w, 126); c.lineTo(w, h); c.lineTo(0, h); c.closePath(); c.fill();
    // Stylized cableway pylon & gondola silhouette photo panel
    c.strokeStyle = "#b8cad8";
    c.lineWidth = 5;
    c.beginPath(); c.moveTo(220, 290); c.lineTo(248, 72); c.lineTo(276, 290); c.stroke();
    c.beginPath(); c.moveTo(0, 88); c.lineTo(w, 54); c.stroke();
    c.fillStyle = "#2b6aa8";
    c.fillRect(102, 108, 56, 48);
    c.fillStyle = "#9cc6e4";
    c.fillRect(108, 114, 44, 24);
    c.fillStyle = "#c8a048";
    c.fillRect(362, 92, 56, 48);
    c.strokeStyle = "#161a1e";
    c.lineWidth = 6;
    for (let x = 170; x < w; x += 170) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, h); c.stroke(); }
  });
  mats.mDiscPoster = new T.MeshStandardMaterial({
    map: discPosterTex, roughness: 0.44, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -1,
  });

  // Recessed Chinese Window Lattice + Corner Fretwork Overlay (22.jpg, 24.jpg, 25.jpg!)
  const winGridTex = hk.canvas(512, 384, (c, w, h) => {
    c.clearRect(0, 0, w, h);
    c.fillStyle = "#2b2420";
    c.fillRect(0, 0, w, 18);
    c.fillRect(0, h - 18, w, 18);
    c.fillRect(0, 0, 18, h);
    c.fillRect(w - 18, 0, 18, h);
    c.fillRect(0, 82, w, 14);
    for (let i = 1; i < 4; i++) {
      const mx = Math.round((w * i) / 4);
      c.fillRect(mx - 7, 0, 14, h);
    }
    c.strokeStyle = "#2b2420";
    c.lineWidth = 7;
    for (let i = 0; i < 4; i++) {
      const x0 = Math.round((w * i) / 4) + 12;
      const x1 = Math.round((w * (i + 1)) / 4) - 12;
      c.strokeRect(x0 + 6, 26, x1 - x0 - 12, 48);
      c.beginPath();
      c.moveTo(x0 + 22, 26); c.lineTo(x0 + 22, 74);
      c.moveTo(x1 - 22, 26); c.lineTo(x1 - 22, 74);
      c.moveTo(x0 + 6, 50); c.lineTo(x1 - 6, 50);
      c.stroke();
      for (const [cx, s] of [[x0, 1], [x1, -1]]) {
        c.beginPath();
        c.moveTo(cx, 128); c.lineTo(cx + s * 22, 128); c.lineTo(cx + s * 22, 96);
        c.moveTo(cx, 112); c.lineTo(cx + s * 11, 112); c.lineTo(cx + s * 11, 96);
        c.stroke();
      }
    }
  });
  mats.mWinGrid = new T.MeshStandardMaterial({ map: winGridTex, alphaTest: 0.45, roughness: 0.65, side: T.DoubleSide });

  // Carved Dark-Wood Folding Shutters (23.jpg!)
  const shutterTex = hk.canvas(128, 384, (c, w, h) => {
    c.fillStyle = "#2b231e";
    c.fillRect(0, 0, w, h);
    c.strokeStyle = "#483a30";
    c.lineWidth = 8;
    c.strokeRect(10, 10, w - 20, h - 20);
    c.strokeStyle = "#1a1410";
    c.lineWidth = 5;
    c.strokeRect(20, 22, w - 40, 220);
    for (let y = 36; y < 236; y += 16) {
      c.fillStyle = "#3c3028";
      c.fillRect(24, y, w - 48, 8);
    }
    c.strokeStyle = "#4d3e34";
    c.lineWidth = 6;
    c.strokeRect(22, 262, w - 44, 98);
  });
  mats.mShutter = new T.MeshStandardMaterial({ map: shutterTex, roughness: 0.72 });

  // Mustard-Ochre Panelled Folding Doors for MOTION 360 (24.jpg! Finding #16!)
  const ochreDoorTex = hk.canvas(160, 384, (c, w, h) => {
    c.fillStyle = "#d49c24";
    c.fillRect(0, 0, w, h);
    c.strokeStyle = "#845812";
    c.lineWidth = 6;
    c.strokeRect(4, 4, w - 8, h - 8);
    for (const [py, ph] of [[24, 152], [202, 156]]) {
      c.fillStyle = "#c08a1c";
      c.fillRect(20, py, w - 40, ph);
      c.strokeStyle = "#ecc052";
      c.lineWidth = 4;
      c.strokeRect(24, py + 4, w - 48, ph - 8);
      c.strokeStyle = "#785012";
      c.lineWidth = 3;
      c.strokeRect(18, py - 2, w - 36, ph + 4);
    }
  });
  mats.mOchreDoor = new T.MeshStandardMaterial({ map: ochreDoorTex, roughness: 0.54 });

  // Standard Cabin Horizontal Metallic Louvered Lower Skirt Texture (09.jpg, 10.jpg!)
  function makeCabinSkirtMat(baseHex, ribLight, ribDark) {
    const tex = hk.canvas(256, 256, (c, w, h) => {
      c.fillStyle = baseHex;
      c.fillRect(0, 0, w, h);
      for (let y = 24; y < h - 20; y += 22) {
        c.fillStyle = ribDark;
        c.fillRect(0, y, w, 7);
        c.fillStyle = ribLight;
        c.fillRect(0, y + 7, w, 4);
      }
      c.fillStyle = "#b8bec4";
      c.fillRect(0, 0, w, 10);
      c.fillRect(0, h - 10, w, 10);
    });
    tex.wrapS = T.RepeatWrapping;
    return new T.MeshStandardMaterial({ map: tex, roughness: 0.36, metalness: 0.42 });
  }
  mats.mCabinSkirtBlue = makeCabinSkirtMat("#1a478a", "#4a7ec2", "#0f2a56");
  mats.mCabinSkirtChamp = makeCabinSkirtMat("#b4a27c", "#d6c8a6", "#6c5e44");

  // Textured patio umbrellas & crimson banners (avoid bare flat colour!)
  const fabricTex = hk.canvas(128, 128, (c, w, h) => {
    const r = hk.rng(901);
    c.fillStyle = "#ffffff";
    c.fillRect(0, 0, w, h);
    for (let i = 0; i < 600; i++) {
      const v = 228 + Math.floor(r() * 27);
      c.fillStyle = `rgb(${v},${v},${v})`;
      c.fillRect(r() * w, r() * h, 4, 2);
    }
    c.strokeStyle = "rgba(0,0,0,0.16)";
    c.lineWidth = 2;
    for (let x = 0; x < w; x += 16) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, h); c.stroke(); }
  });
  fabricTex.wrapS = fabricTex.wrapT = T.RepeatWrapping;
  mats.mUmbrellaGreen.map = fabricTex;
  mats.mUmbrellaBurg.map = fabricTex;
  mats.mBannerRed.map = fabricTex;
  mats.mLanternRed.map = fabricTex;

  return {
    street,
    setNight(on) {
      nightUniform.value = on ? 1 : 0;
      mats.mShopInterior.emissiveIntensity = on ? 0.95 : 0.24;
      mats.mShopIntWarm.emissiveIntensity = on ? 0.98 : 0.26;
      mats.mShopIntCool.emissiveIntensity = on ? 0.90 : 0.22;
    },
  };
};
