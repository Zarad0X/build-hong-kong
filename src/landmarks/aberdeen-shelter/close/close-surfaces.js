// Aberdeen Typhoon Shelter close-tier procedural shaders, weathered maritime/stone textures,
// Chess Pavilion 4-mural artwork, and strictly photo-verified Hong Kong signage.
// Loaded ONLY in mapExterior and single-model viewer.
window.buildAberdeenCloseSurfaces = k => {
  const { T, detail, connected, hk, m, clamp, rng, makeTex } = k;
  const street = window.HK_PROPS.street({ hk, detail: detail === "mapExterior" ? "mapExterior" : "viewer" });

  // Shared GLSL helpers (no bare `--` minus-negative traps!)
  const DECL = street.STREET + `
    vec3 abNormal(vec3 v){return normalize((hkLocal*vec4(v,0.)).xyz);}
    #define abN abNormal(inverseTransformDirection(normal,viewMatrix))
    vec2 abFace(vec3 p,vec3 n){return abs(n.y)>.7?p.xz:vec2(dot(p.xz,normalize(vec2(n.z,-n.x)+1e-5)),p.y);}
    float abFine(vec2 p){return max(length(fwidth(p)),1e-4);}
  `;
  const HOLD = `
    float lum0=dot(outgoingLight,vec3(.3,.55,.15))/max(dot(diffuseColor.rgb,vec3(.3,.55,.15)),.01);
    vec3 n=abN; vec2 q=abFace(hkPos,n); float fw=abFine(q), near=1.-smoothstep(.004,.028,fw);
  `;
  const shade = (mat, key, body) => hk.shader(mat, "ab-" + key, HOLD + body, street.uniforms(), DECL);
  const std = (color, roughness = 0.84, extra = {}) => new T.MeshStandardMaterial({ color, roughness, ...extra });

  // =========================================================================
  // 1) BRUSHED STAINLESS STEEL & GALVANIZED METAL (F13: real sky/horizon reflections!)
  // =========================================================================
  // Sharp brushed mirror stainless (blur < 0.04 uses hsStreet reflections for genuine sky/sea glint!)
  m.steel.color.set("#cfd6d8");
  m.steel.roughness = 0.22;
  m.steel.metalness = 0.86;
  street.steel(m.steel, { tint: [0.76, 0.78, 0.80], blur: 0.032, wave: 0.015, grain: 0.32, key: "ab-rail-v3" });

  // Satin galvanized silver-grey steel (playground pickets, pier pipe frames, structural brackets)
  m.galvSteel = std("#aeb4b8", 0.34, { metalness: 0.72 });
  street.steel(m.galvSteel, { tint: [0.64, 0.66, 0.68], blur: 0.11, wave: 0.025, grain: 0.42, key: "ab-galv-v2" });

  // Pale weathered silver-grey steel for the 3 tall slender Viewing Deck sail masts (Ref 03, F3!)
  m.sailMetal = std("#bcc0c2", 0.40, { metalness: 0.56 });
  street.steel(m.sailMetal, { tint: [0.66, 0.66, 0.64], blur: 0.14, wave: 0.03, grain: 0.36, key: "ab-sail-m" });

  // Weathered white-painted tubular railings (Viewing Deck dense horizontal rails, Ref 03)
  m.railWhite = std("#d4d3cc", 0.58, { metalness: 0.15 });
  shade(m.railWhite, "rail-white", `outgoingLight*=.92+.14*hsValue(q*2.4);`);

  hk.satin(m.ironDark, 0.34);

  // =========================================================================
  // 2) PROMENADE FLAMED GRANITE PAVING (F10, F17, F18: warm mid-grey, soft map edge fade!)
  // =========================================================================
  m.granite.map = null;
  m.granite.color.set("#96958e");
  m.granite.roughness = 0.88;
  const MAP_EDGE_FADE = connected ? `
    // Feather outer north/west/east boundary gently into dark basemap Aberdeen Praya Rd!
    float nFade=smoothstep(-25.5,-36.0,hkPos.z)*smoothstep(10.0,-22.0,hkPos.z);
    float wFade=1.-smoothstep(-135.5,-128.0,hkPos.x);
    float eFade=smoothstep(131.5,139.5,hkPos.x);
    float edgeMix=clamp(max(nFade*0.72,max(wFade*0.78,eFade*0.78)),0.,0.85);
    outgoingLight=mix(outgoingLight,vec3(.018,.034,.044),edgeMix);
  ` : "";
  shade(m.granite, "prom-granite-v3", `
    outgoingLight=mix(outgoingLight,diffuseColor.rgb*lum0,.70);
    vec2 p=hkPos.xz, S=vec2(.60,.30);
    float row=floor(p.y/S.y);
    float col=floor(p.x/S.x+mod(row,2.)*.5);
    vec2 f=vec2(fract(p.x/S.x+mod(row,2.)*.5),fract(p.y/S.y));
    vec2 cell=vec2(col,row);
    float h1=hsHash(cell), h2=hsHash(cell+17.3);
    // Warm mid-light flamed silver-grey granite variation (Ref 04, 10, 11 — zero snow-white glare!)
    vec3 slabTone=mix(vec3(.82,.825,.84),vec3(1.12,1.09,1.03),h1);
    slabTone*=mix(1.,.82,step(.82,h2));
    float patch1=hsValue(p*.14+2.1), patch2=hsValue(p*.48+7.4);
    slabTone*=.84+.22*patch1+.08*(patch2-.5);
    vec2 d=min(f,1.-f)*S;
    float joint=(1.-smoothstep(.003,.007+fw,min(d.x,d.y)))*min(1.,.016/(fw+.004));
    float crystal=near*((hsValue(p*110.)-.5)*.18+(hsHash(floor(p*240.))-.5)*.16);
    float edgeWet=smoothstep(-3.0,-0.8,p.y)*.10*(.5+patch2);
    outgoingLight*=slabTone*(1.+crystal)*(1.-.46*joint)*(1.-edgeWet);
    ${MAP_EDGE_FADE}
  `);

  // Sloped granite glacis coping & landing steps (Ref 07, 10, 12)
  m.graniteEdge.map = null;
  m.graniteEdge.color.set("#9e9d95");
  m.graniteEdge.roughness = 0.84;
  shade(m.graniteEdge, "granite-coping-v3", `
    outgoingLight=mix(outgoingLight,diffuseColor.rgb*lum0,.68);
    float bId=floor(hkPos.x/1.55);
    float tone=.86+.24*hsHash(vec2(bId,floor(hkPos.z*1.4)));
    float grain=near*((hsValue(q*95.)-.5)*.20+(hsHash(floor(q*220.))-.5)*.18);
    float stain=hsValue(vec2(q.x*1.2,hkPos.y*2.8));
    float drip=smoothstep(.58,.90,hsValue(vec2(q.x*4.5,hkPos.y*.6)))*step(abs(n.y),.82);
    float tide=(1.-smoothstep(.15,1.25,hkPos.y+.25*(stain-.5)));
    outgoingLight*=tone*(.88+.18*hsValue(q*.9)+grain)*(1.-.18*drip);
    outgoingLight=mix(outgoingLight,vec3(.07,.082,.048)*lum0*(.55+.65*hsValue(q*18.)),tide*.80);
  `);

  // Dark charcoal-brown tactile drainage strip running along promenade (Ref 10!)
  m.tactileBand.color.set("#36312d");
  shade(m.tactileBand, "tactile-band-v2", `
    outgoingLight=mix(outgoingLight,diffuseColor.rgb*lum0,.78);
    float rib=abs(fract(hkPos.z/.048)-.5);
    float tile=1.-smoothstep(.004,.010+fw,abs(fract(hkPos.x/.30)-.5)*.30);
    outgoingLight*=(.82+.24*hsValue(hkPos.xz*3.8))*(1.-.36*near*smoothstep(.22,.46,rib))*(1.-.38*tile);
  `);

  // Irregular staggered Ashlar Granite Seawall with organic intertidal moss & barnacles (F12, F19!)
  m.seawall.map = null;
  m.seawall.color.set("#848076");
  m.seawall.roughness = 0.92;
  shade(m.seawall, "seawall-tide-v3", `
    outgoingLight=mix(outgoingLight,diffuseColor.rgb*lum0,.74);
    float row=floor((hkPos.y+1.6)/.40);
    float rowSeed=hsHash(vec2(row,3.7));
    float wBlk=.82+.36*rowSeed;
    float ux=q.x/wBlk+rowSeed*5.3+mod(row,2.)*.47;
    float col=floor(ux);
    float fx=fract(ux);
    float jitter=(hsHash(vec2(col,row))-.5)*.28;
    float jx=min(abs(fx-max(0.,jitter)),abs(1.-fx+min(0.,jitter)))*wBlk;
    float jy=(.5-abs(fract((hkPos.y+1.6)/.40)-.5))*.40;
    vec2 cell=vec2(col,row);
    float blk=.72+.46*hsHash(cell);
    vec3 hue=mix(vec3(.92,.90,.86),vec3(1.08,1.03,.94),hsHash(cell+11.2));
    float j=(1.-smoothstep(.008,.024+fw,min(jx,jy)))*min(1.,.038/(fw+.006));
    float fine=hsValue(q*22.)*.55+hsValue(q*72.)*.45;
    float patch3=hsValue(q*.45+4.2);
    float drip=smoothstep(.50,.86,hsValue(vec2(q.x*3.1,hkPos.y*.26)));
    outgoingLight*=blk*hue*(.80+.28*fine)*(.88+.20*patch3)*(1.-.54*j)*(1.-.28*drip);
    float tideH=.84+.26*hsValue(vec2(q.x*.32,3.1));
    float wet=smoothstep(tideH+.38,tideH-.12,hkPos.y);
    float algae=smoothstep(.52,.04,hkPos.y+.22*(fine-.5));
    float shell=smoothstep(.54,.70,hsValue(q*48.)*.6+hsValue(q*115.)*.4)*wet*(1.-algae*.55);
    outgoingLight=mix(outgoingLight,outgoingLight*vec3(.52,.55,.42),wet*.66);
    outgoingLight=mix(outgoingLight,vec3(.038,.058,.028)*lum0*(.55+.75*fine),algae*.82);
    outgoingLight=mix(outgoingLight,vec3(.24,.23,.20)*lum0,shell*.48);
  `);

  // =========================================================================
  // 3) WEATHERED COASTAL GREY-BROWN BOARDWALK TIMBER (Ref 03, 09, 14 — F12!)
  // =========================================================================
  m.boardwalk.map = null;
  m.boardwalk.color.set("#846c57");
  m.boardwalk.roughness = 0.86;
  shade(m.boardwalk, "boardwalk-planks-v3", `
    outgoingLight=mix(outgoingLight,diffuseColor.rgb*lum0,.74);
    vec2 p=hkPos.xz;
    float pw=.16, pl=2.35;
    float row=floor(p.y/pw);
    float off=hsHash(vec2(row,4.1))*pl;
    float col=floor((p.x+off)/pl);
    float fx=fract((p.x+off)/pl), fy=fract(p.y/pw);
    float h=hsHash(vec2(col,row));
    // Desaturated weathered Hong Kong hardwood boardwalk planks (grey-brown sun-bleached teak, NOT neon orange!)
    vec3 wood=mix(vec3(.76,.74,.71),vec3(1.12,1.02,.92),h);
    float grain=hsValue(vec2(p.x*1.5,p.y*52.))*0.14+near*(hsValue(vec2(p.x*9.,p.y*170.))-.5)*.18;
    float wear=hsValue(p*.20+1.7);
    float damp=smoothstep(.60,.88,hsValue(p*.36+9.2));
    float gapY=(1.-smoothstep(.003,.007+fw,min(fy,1.-fy)*pw))*min(1.,.012/(fw+.003));
    float gapX=(1.-smoothstep(.003,.006+fw,min(fx,1.-fx)*pl))*min(1.,.010/(fw+.003));
    float ribs=near*.08*sin(fy*37.7);
    outgoingLight*=wood*(.86+.20*wear+grain+ribs)*(1.-.18*damp)*(1.-.62*max(gapY,gapX*.85));
  `);

  // =========================================================================
  // 4) ARCHITECTURAL FINISHES (Rose Granite, Cantonese Barrel Tiles, Dark Granite, Shaded Interior)
  // =========================================================================
  const archWeathered = (mat, key, stainAmt = 0.34) => shade(mat, key, `
    outgoingLight=mix(outgoingLight,diffuseColor.rgb*lum0,.68);
    float m1=hsValue(q*vec2(.42,.38)+2.3), m2=hsValue(q*2.2+7.1);
    float drip=smoothstep(.52,.88,hsValue(vec2(q.x*4.4,hkPos.y*.26)))*step(abs(n.y),.65);
    float foot=(1.-smoothstep(0.,.70,max(0.,hkPos.y-2.18)))*step(abs(n.y),.65);
    float eave=smoothstep(5.2,6.0,hkPos.y)*step(abs(n.y),.65);
    float gr=near*(hsValue(q*72.)-.5)*.12;
    outgoingLight*=(.89+.16*m1+.08*(m2-.5)+gr)*(1.-${(stainAmt * 0.65).toFixed(2)}*drip)*(1.-.20*foot)*(1.-.12*eave);
  `);
  archWeathered(m.concreteWhite, "conc-w2", 0.32);
  archWeathered(m.concreteWarm, "conc-warm2", 0.36);
  archWeathered(m.stuccoWhite, "stucco-w2", 0.38);
  archWeathered(m.fishConcrete, "fish-conc2", 0.44);
  archWeathered(m.terracotta, "terracotta2", 0.30);
  archWeathered(m.courtGreen, "court-g2", 0.24);
  archWeathered(m.tensileWhite, "tensile-w2", 0.14);

  // Apricot-beige concrete for 3-storey Wholesale Fish Market Admin Block & FMO Tower (Ref 08, F0!)
  m.fmoApricot = std("#c4ab90", 0.88);
  shade(m.fmoApricot, "fmo-apricot", `
    outgoingLight=mix(outgoingLight,diffuseColor.rgb*lum0,.70);
    float m1=hsValue(q*vec2(.35,.28)+1.5), m2=hsValue(q*1.8+6.2);
    float drip=smoothstep(.48,.86,hsValue(vec2(q.x*3.8,hkPos.y*.20)))*step(abs(n.y),.65);
    float panel=1.-smoothstep(.006,.016+fw,abs(fract(q.y/3.1)-.5)*3.1);
    outgoingLight*=(.88+.18*m1+.08*(m2-.5))*(1.-.26*drip)*(1.-.18*panel);
  `);

  // Authentic speckled rose-grey Hong Kong Pink Granite cladding (Ref 11 & 04 — NO brown wood-slat look!)
  m.pinkGranite.map = null;
  m.pinkGranite.color.set("#b6a29c");
  m.pinkGranite.roughness = 0.82;
  shade(m.pinkGranite, "pink-granite-v3", `
    outgoingLight=mix(outgoingLight,diffuseColor.rgb*lum0,.72);
    vec2 S=vec2(.58,.44);
    vec2 cell=floor(q/S), f=fract(q/S);
    float sh=.91+.16*hsHash(cell);
    vec3 tint=mix(vec3(.96,.95,.96),vec3(1.05,.99,.97),hsHash(cell+5.1));
    vec2 d=min(f,1.-f)*S;
    float seam=(1.-smoothstep(.003,.007+fw,min(d.x,d.y)))*min(1.,.014/(fw+.004));
    // Fine pink/white/black feldspar granite mineral flecks up close
    float sp1=hsHash(floor(q*190.)), sp2=hsHash(floor(q*340.));
    float spec=near*((sp1-.5)*.22-(step(.88,sp2)*.20)+(step(.90,sp1)*.16));
    float foot=(1.-smoothstep(0.,.35,max(0.,hkPos.y-2.2)));
    outgoingLight*=sh*tint*(1.+spec)*(1.-.34*seam)*(1.-.14*foot)*(.92+.12*hsValue(q*1.6));
  `);

  // Blue-black speckled granite corner piers & lintels on Chess Pavilion (Ref 14, F12!)
  m.darkGranite.color.set("#363b40");
  m.darkGranite.roughness = 0.78;
  shade(m.darkGranite, "dark-gran-v2", `
    outgoingLight=mix(outgoingLight,diffuseColor.rgb*lum0,.68);
    float course=floor((hkPos.y-2.2)/.52);
    float ch=.84+.28*hsHash(vec2(course,floor(q.x/.65)));
    float jH=(1.-smoothstep(.004,.010+fw,abs(fract((hkPos.y-2.2)/.52)-.5)*.52))*min(1.,.018/(fw+.004));
    float jV=(1.-smoothstep(.004,.010+fw,abs(fract(q.x/.65)-.5)*.65))*min(1.,.018/(fw+.004));
    float speck=near*((hsHash(floor(q*220.))-.5)*.24+step(.90,hsHash(floor(q*140.)))*.18);
    outgoingLight*=ch*(1.+speck)*(1.-.45*max(jH,jV*.6))*(.90+.18*hsValue(q*2.2));
  `);

  // Cantonese glazed dark charcoal barrel-tile roof with strong 3D cylindrical rib shading (Ref 14, F12!)
  m.darkTile.map = null;
  m.darkTile.color.set("#3e454b");
  m.darkTile.roughness = 0.48;
  m.darkTile.metalness = 0.14;
  shade(m.darkTile, "canton-tile-v3", `
    outgoingLight=mix(outgoingLight,diffuseColor.rgb*lum0,.56);
    float px=.17, pz=.24;
    float col=floor(hkPos.x/px), row=floor(hkPos.z/pz);
    float fx=fract(hkPos.x/px), fz=fract(hkPos.z/pz);
    float h=hsHash(vec2(col,row));
    // Strong rounded barrel-tile light & shadow gradient + specular ridge crown
    float arch=sin(fx*3.14159);
    float rib=.46+.74*pow(arch,0.75)+.22*pow(arch,5.0);
    float trough=1.-.48*(1.-smoothstep(.0,.14,min(fx,1.-fx)));
    float lap=1.-.44*(1.-smoothstep(.01,.05+fw,fz*pz));
    float moss=smoothstep(.65,.92,hsValue(hkPos.xz*2.4+3.1));
    outgoingLight*=rib*trough*lap*(.84+.30*h)*(.88+.18*hsValue(hkPos.xz*.65));
    outgoingLight=mix(outgoingLight,outgoingLight*vec3(.88,.92,.82),moss*.30);
  `);

  // Shaded cool dark-grey interior granite floor & dark stone furniture inside Chess Pavilion (Ref 09 & 14, F14!)
  m.chessFloor = std("#585b5e", 0.84);
  shade(m.chessFloor, "chess-floor", `
    outgoingLight=mix(outgoingLight,diffuseColor.rgb*lum0,.72);
    vec2 p=hkPos.xz, S=vec2(.52,.52);
    vec2 cell=floor(p/S), f=fract(p/S);
    float h=hsHash(cell);
    vec2 d=min(f,1.-f)*S;
    float joint=(1.-smoothstep(.003,.008+fw,min(d.x,d.y)))*min(1.,.014/(fw+.004));
    // Deep cool interior roof shadow (pavilion center 31.3, -17.8)
    float inside=1.-smoothstep(2.6,5.2,length(p-vec2(31.3,-17.8)));
    float ao=mix(0.72,0.34,inside);
    outgoingLight*=(.86+.24*h)*(1.-.45*joint)*ao;
  `);

  m.stoneDark = std("#666a6e", 0.82);
  shade(m.stoneDark, "stone-dark-ao", `
    outgoingLight=mix(outgoingLight,diffuseColor.rgb*lum0,.70);
    float inside=1.-smoothstep(2.4,5.0,length(hkPos.xz-vec2(31.3,-17.8)));
    float speck=near*(hsHash(floor(q*180.))-.5)*.16;
    outgoingLight*=(.90+.18*hsValue(q*2.6)+speck)*mix(0.86,0.44,inside);
  `);

  // Fish Market mint-green corrugated steel roof (Ref 08)
  shade(m.fishRoof, "fish-roof-v3", `
    outgoingLight=mix(outgoingLight,diffuseColor.rgb*lum0,.65);
    float sheet=floor(hkPos.x/1.8);
    float bleach=hsValue(vec2(hkPos.x*.35,hkPos.z*.25+4.1));
    float rib=.76+.38*sin(hkPos.x*34.);
    float streak=smoothstep(.58,.90,hsValue(vec2(hkPos.x*2.4,hkPos.z*.18)));
    outgoingLight*=rib*(.84+.24*hsHash(vec2(sheet,2.)))*(.88+.20*bleach);
    outgoingLight=mix(outgoingLight,outgoingLight*vec3(.74,.72,.64),streak*.48);
  `);

  // =========================================================================
  // 5) BRONZE FISHERMAN PATINA + WOVEN BAMBOO HAT & CREEL TEXTURE (Ref 11, F1 & F13!)
  // =========================================================================
  const bronzeTex = makeTex(1024, 1024, (g, w, h) => {
    const r = rng(1111);
    // Left half [0..512]: Dark oiled antique bronze with warm burnished copper highlights!
    g.fillStyle = "#3c3226";
    g.fillRect(0, 0, w * 0.5, h);
    for (let i = 0; i < 420; i++) {
      g.fillStyle = i % 3 === 0 ? "rgba(128,104,72,0.16)" : (i % 3 === 1 ? "rgba(22,18,14,0.22)" : "rgba(74,88,72,0.08)");
      g.beginPath();
      g.ellipse(r() * w * 0.5, r() * h, 10 + r() * 44, 6 + r() * 28, r() * 3, 0, Math.PI * 2);
      g.fill();
    }
    // Right half [512..1024]: Crisp crisscrossed woven bamboo/rattan strips for conical hat & fish creel!
    const x0 = w * 0.5, ww = w * 0.5;
    g.fillStyle = "#262018";
    g.fillRect(x0, 0, ww, h);
    const rows = 44, cols = 32, rh = h / rows, cw = ww / cols;
    for (let j = 0; j < rows; j++) {
      for (let i = 0; i < cols; i++) {
        const over = (i + j) % 2 === 0;
        const x = x0 + i * cw, y = j * rh;
        const vTone = Math.round((r() - 0.5) * 18);
        if (over) {
          // Horizontal bamboo strip riding OVER
          g.fillStyle = `rgb(${84 + vTone},${72 + vTone},${54 + vTone})`;
          g.fillRect(x + 1, y + 2, cw - 2, rh - 5);
          g.fillStyle = "rgba(164,142,102,0.34)";
          g.fillRect(x + 2, y + 3, cw - 4, 3);
        } else {
          // Vertical rattan weave strand riding OVER
          g.fillStyle = `rgb(${68 + vTone},${58 + vTone},${42 + vTone})`;
          g.fillRect(x + 2, y + 1, cw - 4, rh - 2);
          g.fillStyle = "rgba(148,128,90,0.26)";
          g.fillRect(x + 3, y + 2, 3, rh - 4);
        }
      }
    }
  }, false);
  m.bronze.map = bronzeTex;
  m.bronze.color.set("#ffffff");
  m.bronze.roughness = 0.36;
  m.bronze.metalness = 0.68;
  hk.shader(m.bronze, "ab-bronze-v2", `
    vec3 mn=abN, ray=hsRay();
    vec3 env=hsSoft(hkPos,reflect(ray,mn),.16);
    float fres=pow(1.-abs(dot(mn,ray)),3.2);
    float upGlow=smoothstep(.10,.88,mn.y);
    float patina=hsValue(hkPos.xy*6.+hkPos.z*5.);
    outgoingLight*=mix(vec3(.78,.72,.64),vec3(1.32,1.18,.94),upGlow*.62+.38*patina);
    outgoingLight+=env*vec3(.36,.31,.22)*(.18+.55*fres)*hkStrength;
    outgoingLight=mix(outgoingLight,vec3(.14,.22,.17)*max(.15,dot(outgoingLight,vec3(.333))),smoothstep(.76,.94,hsValue(hkPos.xz*14.+hkPos.y*9.))*.16);
  `, street.uniforms(), DECL);

  // Dual-zone cedar wood & dark structural arch frame texture for Boat Pavilions (Ref 03, F3!)
  const pavTex = makeTex(512, 512, (g, w, h) => {
    const r = rng(304);
    // Left [0..366]: weathered warm cedar slats & planks
    g.fillStyle = "#966640";
    g.fillRect(0, 0, Math.round(w * 0.72), h);
    const rows = 30, rh = h / rows;
    for (let j = 0; j < rows; j++) {
      const d = Math.round((r() - 0.5) * 24);
      g.fillStyle = `rgb(${152 + d},${102 + Math.round(d * 0.65)},${64 + Math.round(d * 0.45)})`;
      g.fillRect(0, j * rh, Math.round(w * 0.72), rh - 1.5);
      g.fillStyle = "rgba(38,22,12,0.44)";
      g.fillRect(0, j * rh + rh - 1.5, Math.round(w * 0.72), 1.5);
    }
    // Right [366..512]: dark weathered bronze-charcoal arch steel ribs
    g.fillStyle = "#332c28";
    g.fillRect(Math.round(w * 0.72), 0, w, h);
    for (let i = 0; i < 240; i++) {
      g.fillStyle = i % 2 ? "rgba(95,88,82,0.12)" : "rgba(18,16,14,0.18)";
      g.fillRect(w * 0.72 + r() * w * 0.28, r() * h, 4, 18);
    }
  }, false);
  m.pavilionWood = std("#ffffff", 0.76, { map: pavTex });
  shade(m.pavilionWood, "pav-wood", `outgoingLight*=.88+.22*hsValue(q*2.0);`);

  // Weathered cedar/teak timber for benches, sampan waistboards & boat pavilions (desaturated from orange!)
  const cedarTex = makeTex(512, 512, (g, w, h) => {
    const r = rng(303);
    g.fillStyle = "#8e6240";
    g.fillRect(0, 0, w, h);
    const rows = 28, rh = h / rows;
    for (let j = 0; j < rows; j++) {
      const d = Math.round((r() - 0.5) * 24);
      g.fillStyle = `rgb(${144 + d},${98 + Math.round(d * 0.65)},${62 + Math.round(d * 0.45)})`;
      g.fillRect(0, j * rh, w, rh - 1.5);
      g.fillStyle = "rgba(38,22,12,0.45)";
      g.fillRect(0, j * rh + rh - 1.5, w, 1.5);
      for (let k = 0; k < 4; k++) {
        g.fillStyle = k % 2 ? "rgba(210,175,135,0.09)" : "rgba(42,24,12,0.13)";
        g.fillRect(0, j * rh + r() * rh, w, 1.4);
      }
    }
  });
  m.timberWarm.map = cedarTex;
  m.timberWarm.color.set("#b88e68");
  m.timberDark.map = cedarTex;
  m.timberDark.color.set("#725038");
  m.sailWood.map = cedarTex;
  m.sailWood.color.set("#b6a892");
  shade(m.timberWarm, "cedar-warm2", `outgoingLight*=.88+.22*hsValue(q*1.8);`);

  // =========================================================================
  // 6) TRUE GLASS & OPEN WIRE / PERFORATED LATTICE MATERIALS (F2, F5, F11, F15!)
  // =========================================================================
  // 6a) Playground Whale Climber open white steel wire safety mesh (alphaTest — NO fake glass!)
  m.whaleNet = std("#eef2f4", 0.55, {
    map: makeTex(512, 512, (g, w, h) => {
      g.clearRect(0, 0, w, h);
      g.strokeStyle = "#e6eaec";
      g.lineWidth = 4;
      const step = 32;
      for (let x = 0; x <= w; x += step) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h); g.stroke(); }
      for (let y = 0; y <= h; y += step) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); }
      g.strokeStyle = "rgba(220,228,232,0.85)";
      g.lineWidth = 2;
      for (let x = step / 2; x <= w; x += step) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h); g.stroke(); }
      for (let y = step / 2; y <= h; y += step) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); }
    }, true),
    alphaTest: 0.42,
    side: T.DoubleSide,
  });
  m.whaleNet.map.repeat.set(4, 3);

  // 6b) Aberdeen Sampan Co. arched red wire-mesh cage over entrance gate (Ref 05, F5!)
  m.redWireMesh = std("#cc2c2a", 0.52, {
    map: makeTex(256, 256, (g, w, h) => {
      g.clearRect(0, 0, w, h);
      g.strokeStyle = "#c82c2a";
      g.lineWidth = 5;
      const step = 32;
      for (let i = -h; i < w + h; i += step) {
        g.beginPath(); g.moveTo(i, 0); g.lineTo(i + h, h); g.stroke();
        g.beginPath(); g.moveTo(i, h); g.lineTo(i + h, 0); g.stroke();
      }
    }, true),
    alphaTest: 0.42,
    side: T.DoubleSide,
  });
  m.redWireMesh.map.repeat.set(3, 2);

  // 6c) Chess Pavilion side perforated Chinese geometric lattice window (Ref 14 — NO glass!)
  m.chessLattice = std("#50565c", 0.78, {
    map: makeTex(512, 512, (g, w, h) => {
      g.clearRect(0, 0, w, h);
      g.fillStyle = "#484e54";
      // Outer stone window frame
      const b = 22;
      g.fillRect(0, 0, w, b); g.fillRect(0, h - b, w, b); g.fillRect(0, 0, b, h); g.fillRect(w - b, 0, b, h);
      // 4x4 interlocking Cantonese geometric fretwork (萬字格) leaving dark open perforated voids!
      const n = 4, cell = (w - b * 2) / n;
      g.strokeStyle = "#52585e";
      g.lineWidth = 14;
      for (let j = 0; j < n; j++) {
        for (let i = 0; i < n; i++) {
          const cx = b + i * cell, cy = b + j * cell, m1 = cell * 0.5, q = cell * 0.25;
          g.strokeRect(cx, cy, cell, cell);
          // Classic interlocking L-bars inside each square
          g.beginPath();
          g.moveTo(cx + m1, cy); g.lineTo(cx + m1, cy + q * 3); g.lineTo(cx + q, cy + q * 3);
          g.moveTo(cx, cy + m1); g.lineTo(cx + q * 3, cy + m1); g.lineTo(cx + q * 3, cy + q);
          g.stroke();
        }
      }
    }, false),
    alphaTest: 0.45,
    side: T.DoubleSide,
  });

  // 6d) Chess Pavilion 5-sided gable dark Chinese geometric screen (Ref 14 — matte dark charcoal, NO bright blue glass!)
  m.chessGableScreen = std("#ffffff", 0.80, {
    map: makeTex(512, 384, (g, w, h) => {
      g.fillStyle = "#262b2e";
      g.fillRect(0, 0, w, h);
      // Subtle recessed interior shadow gradient
      const gr = g.createLinearGradient(0, 0, 0, h);
      gr.addColorStop(0, "#1c2023");
      gr.addColorStop(1, "#30363a");
      g.fillStyle = gr;
      g.fillRect(0, 0, w, h);
      // Geometric dark-grey Chinese 회/回字 fretwork mullions matching Ref 14
      g.strokeStyle = "#484e52";
      g.lineWidth = 7;
      for (let y = 32; y < h; y += 48) {
        for (let x = 24; x < w; x += 64) {
          g.strokeRect(x, y, 52, 38);
          g.strokeRect(x + 12, y + 10, 28, 18);
        }
      }
      g.strokeStyle = "#6c7276";
      g.lineWidth = 10;
      g.beginPath();
      g.moveTo(w * 0.5, 0); g.lineTo(w * 0.5, h);
      g.moveTo(0, h * 0.52); g.lineTo(w, h * 0.52);
      g.stroke();
    }, false),
    side: T.DoubleSide,
  });

  // 6e) Tsui Wah Ticket Booth recessed sliding aluminum window glass (Ref 16 — NO skyscraper decal!)
  m.boothGlass = std("#263332", 0.16, {
    metalness: 0.18,
    transparent: true,
    opacity: 0.62,
  });
  hk.shader(m.boothGlass, "ab-booth-glass", `
    vec3 mn=abN, ray=hsRay();
    float fres=pow(1.-abs(dot(mn,ray)),3.2);
    vec3 sky=mix(vec3(.24,.28,.28),vec3(.65,.72,.76),smoothstep(-.1,.6,reflect(ray,mn).y));
    outgoingLight=mix(vec3(.07,.09,.08),sky,.22+.52*fres)*hkStrength;
  `, street.uniforms(), DECL);

  // 6f) Deep marine dark tinted vessel glass (Ferries, Kai-Tos, Trawlers, Yachts — subtle real sky sheen, NO skyscraper sticker!)
  m.boatGlass = std("#141e26", 0.12, { metalness: 0.22 });
  hk.shader(m.boatGlass, "ab-boat-glass", `
    vec3 mn=abN, ray=hsRay();
    float fres=pow(1.-abs(dot(mn,ray)),3.0);
    vec3 env=hsSoft(hkPos,reflect(ray,mn),.08);
    outgoingLight=mix(vec3(.03,.05,.07),env,.24+.64*fres)*hkStrength + totalEmissiveRadiance;
  `, street.uniforms(), DECL);

  // 6g) Victorian streetlamp transparent glass lantern panes (Ref 10!)
  m.lanternGlass = std("#d0dce0", 0.14, {
    transparent: true,
    opacity: 0.42,
    metalness: 0.12,
  });

  // 6h) Kai-To scalloped blue wavy awning valance (Ref 13!)
  m.kaitoValance = std("#ffffff", 0.72, {
    map: makeTex(512, 128, (g, w, h) => {
      g.clearRect(0, 0, w, h);
      g.fillStyle = "#1f68b2";
      g.fillRect(0, 0, w, h * 0.52);
      const n = 14, r = w / (n * 2);
      for (let i = 0; i < n; i++) {
        g.beginPath();
        g.arc(r + i * r * 2, h * 0.52, r * 0.96, 0, Math.PI);
        g.fill();
      }
      g.strokeStyle = "#10457c";
      g.lineWidth = 4;
      g.beginPath(); g.moveTo(0, 3); g.lineTo(w, 3); g.stroke();
    }, false),
    alphaTest: 0.45,
    side: T.DoubleSide,
  });

  // =========================================================================
  // 7) WEATHERED PONTOON DECK, OCEAN MOSAIC TOWER, BUTTERFLY COLUMNS, PLAYGROUND & TRUCKS!
  // =========================================================================
  // 7a) Weathered dark slate-green anti-slip pontoon walking deck (Ref 16 & 01 — F19 & F14!)
  m.pontoonDeck = std("#32423a", 0.88);
  shade(m.pontoonDeck, "pontoon-deck-v2", `
    outgoingLight=mix(outgoingLight,diffuseColor.rgb*lum0,.72);
    vec2 p=hkPos.xz;
    float wear=hsValue(p*.55+3.1), scuff=hsValue(p*2.6+8.4), grit=near*(hsHash(floor(p*180.))-.5)*.16;
    float seam=1.-smoothstep(.005,.014+fw,min(abs(fract(p.x/2.2)-.5)*2.2,abs(fract(p.y/2.4)-.5)*2.4));
    // Dark shaded interior under covered pontoon roofs (Tsui Wah x=113.4 z=9..27, Ap Lei Chau x=-81.4 z=9..19, Sampan x=-92.2 z=9..18)
    float underRoof=step(9.2,p.y)*step(p.y,27.0)*max(step(109.2,p.x)*step(p.x,117.6),step(-94.6,p.x)*step(p.x,-70.0));
    float shadeK=mix(0.88,0.52,underRoof);
    outgoingLight*=(.76+.30*wear+.14*(scuff-.5)+grit)*(1.-.32*seam)*shadeK;
    outgoingLight=mix(outgoingLight,vec3(.16,.17,.15)*lum0*shadeK,smoothstep(.60,.88,wear)*.35);
  `);

  // 7b) Viewing Deck Blue-and-White Ocean Mosaic Tile Lift Tower (Ref 03 upper center, F3!)
  m.mosaicTower = std("#ffffff", 0.62, {
    map: makeTex(512, 512, (g, w, h) => {
      const r = rng(314);
      const gr = g.createLinearGradient(0, 0, 0, h);
      gr.addColorStop(0.0, "#1c4d8c");
      gr.addColorStop(0.45, "#2570b0");
      gr.addColorStop(0.82, "#3898c8");
      gr.addColorStop(1.0, "#d8e6ee");
      g.fillStyle = gr;
      g.fillRect(0, 0, w, h);
      // Swirling white & sky-blue mosaic wave bands
      for (let k = 0; k < 7; k++) {
        g.strokeStyle = k % 2 ? "rgba(235,244,250,0.75)" : "rgba(130,206,238,0.65)";
        g.lineWidth = 10 + (k % 3) * 6;
        g.beginPath();
        for (let x = 0; x <= w; x += 8) g.lineTo(x, 60 + k * 66 + Math.sin(x * 0.025 + k * 1.1) * 26);
        g.stroke();
      }
      // Schooling stylized ocean fish & bubbles matching Ref 03 mural!
      for (let i = 0; i < 26; i++) {
        const fx = 28 + r() * (w - 56), fy = 36 + r() * (h - 72), sz = 10 + r() * 18;
        g.fillStyle = i % 3 === 0 ? "#f2f5f8" : (i % 3 === 1 ? "#88d2ee" : "#e8d87a");
        g.beginPath();
        g.ellipse(fx, fy, sz, sz * 0.45, (r() - 0.5) * 0.4, 0, Math.PI * 2);
        g.fill();
        g.beginPath();
        g.moveTo(fx + sz * 0.8, fy); g.lineTo(fx + sz * 1.4, fy - sz * 0.45); g.lineTo(fx + sz * 1.4, fy + sz * 0.45); g.closePath();
        g.fill();
      }
      for (let i = 0; i < 65; i++) {
        g.fillStyle = "rgba(245,250,255,0.65)";
        g.beginPath(); g.arc(r() * w, r() * h, 2 + r() * 5, 0, Math.PI * 2); g.fill();
      }
      // Crisp 16px mosaic tile grout grid
      g.strokeStyle = "rgba(255,255,255,0.18)";
      g.lineWidth = 1;
      for (let x = 0; x < w; x += 16) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h); g.stroke(); }
      for (let y = 0; y < h; y += 16) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); }
    }, false),
  });

  // 7c) Viewing Deck ground-floor colonnade column painted butterfly/floral mural (Ref 03, F6!)
  m.butterflyCol = std("#ffffff", 0.78, {
    map: makeTex(512, 512, (g, w, h) => {
      const r = rng(319);
      g.fillStyle = "#e0dfd6";
      g.fillRect(0, 0, w, h);
      // Lower painted colourful butterflies & green-blue swirling stems (lower 55% of column!)
      for (let i = 0; i < 16; i++) {
        const bx = 30 + r() * (w - 60), by = h * (0.48 + r() * 0.46), sz = 12 + r() * 14;
        g.fillStyle = ["#2c88c4", "#e0842c", "#42a46a", "#d8507a", "#e8be32"][i % 5];
        g.beginPath(); g.ellipse(bx - sz * 0.6, by - sz * 0.2, sz * 0.7, sz * 0.45, -0.4, 0, Math.PI * 2); g.fill();
        g.beginPath(); g.ellipse(bx + sz * 0.6, by - sz * 0.2, sz * 0.7, sz * 0.45, 0.4, 0, Math.PI * 2); g.fill();
        g.beginPath(); g.ellipse(bx - sz * 0.45, by + sz * 0.35, sz * 0.5, sz * 0.35, 0.3, 0, Math.PI * 2); g.fill();
        g.beginPath(); g.ellipse(bx + sz * 0.45, by + sz * 0.35, sz * 0.5, sz * 0.35, -0.3, 0, Math.PI * 2); g.fill();
        g.fillStyle = "#2b3032";
        g.fillRect(bx - 2, by - sz * 0.5, 4, sz);
      }
      // Subtle lower grime
      const gr = g.createLinearGradient(0, h * 0.85, 0, h);
      gr.addColorStop(0, "rgba(60,55,48,0)"); gr.addColorStop(1, "rgba(60,55,48,0.22)");
      g.fillStyle = gr; g.fillRect(0, h * 0.85, w, h * 0.15);
    }, false),
  });

  // 7d) Restroom white male/female/accessible pictograms on terracotta wall (Ref 03, F6 — icons only!)
  m.restroomIcons = std("#ffffff", 0.72, {
    map: makeTex(256, 128, (g, w, h) => {
      g.fillStyle = "#8c4632";
      g.fillRect(0, 0, w, h);
      g.fillStyle = "#f2f0e8";
      // Male figure (left)
      g.beginPath(); g.arc(64, 30, 11, 0, Math.PI * 2); g.fill();
      g.fillRect(52, 46, 24, 34); g.fillRect(54, 80, 8, 28); g.fillRect(66, 80, 8, 28);
      // Divider bar
      g.fillRect(126, 20, 4, 88);
      // Female figure (right)
      g.beginPath(); g.arc(192, 30, 11, 0, Math.PI * 2); g.fill();
      g.beginPath(); g.moveTo(192, 44); g.lineTo(174, 84); g.lineTo(210, 84); g.closePath(); g.fill();
      g.fillRect(183, 84, 7, 24); g.fillRect(194, 84, 7, 24);
    }, false),
  });

  // 7e) Upgraded wavy EPDM rubber playground mat matching Ref 04 (F2!)
  m.playground.map = makeTex(1024, 512, (g, w, h) => {
    const r = rng(404);
    g.fillStyle = "#2285b0";
    g.fillRect(0, 0, w, h);
    // Sweeping pale-yellow & aqua-teal wavy ocean stripes across rubber mat (Ref 04!)
    g.strokeStyle = "#e6d88a";
    g.lineWidth = 22;
    for (const y0 of [135, 345]) {
      g.beginPath();
      for (let x = 0; x <= w; x += 8) g.lineTo(x, y0 + Math.sin(x * 0.011 + y0 * 0.01) * 46);
      g.stroke();
    }
    g.strokeStyle = "#4cb096";
    g.lineWidth = 18;
    for (const y0 of [170, 380]) {
      g.beginPath();
      for (let x = 0; x <= w; x += 8) g.lineTo(x, y0 + Math.sin(x * 0.011 + y0 * 0.01 + 0.3) * 44);
      g.stroke();
    }
    // Decorative green/yellow rubber rings near whale climber & warm orange mat under swing
    for (const [cx, cy, rad] of [[240, 260, 48], [410, 210, 36], [470, 320, 28]]) {
      g.strokeStyle = "#e6d88a"; g.lineWidth = 8;
      g.beginPath(); g.arc(cx, cy, rad, 0, Math.PI * 2); g.stroke();
      g.fillStyle = "#4aa88c"; g.beginPath(); g.arc(cx, cy, rad - 10, 0, Math.PI * 2); g.fill();
    }
    g.fillStyle = "#dc8e36";
    g.fillRect(w * 0.58, h * 0.24, w * 0.28, h * 0.38);
    // Fine EPDM rubber granule speckle
    for (let i = 0; i < 4500; i++) {
      g.fillStyle = i % 2 ? "rgba(255,255,255,0.07)" : "rgba(10,25,35,0.09)";
      g.fillRect(r() * w, r() * h, 2, 2);
    }
  }, false);
  m.playground.roughness = 0.90;

  // 7f) Detailed HK Live-Fish Seafood Delivery Truck Tank/Cage Side Textures (Ref 08, F0 & F19!)
  function makeTruckTex(baseCol, accentCol, seed) {
    return makeTex(512, 256, (g, w, h) => {
      const r = rng(seed);
      g.fillStyle = baseCol;
      g.fillRect(0, 0, w, h);
      // Recessed upper open aerated fish-tank grille bays
      g.fillStyle = "#1d2226";
      g.fillRect(24, 24, w - 48, 108);
      // Horizontal & vertical steel live-fish tank cage bars
      g.strokeStyle = accentCol;
      g.lineWidth = 6;
      for (let y = 42; y <= 116; y += 24) { g.beginPath(); g.moveTo(20, y); g.lineTo(w - 20, y); g.stroke(); }
      for (let x = 24; x <= w - 24; x += 66) { g.beginPath(); g.moveTo(x, 20); g.lineTo(x, h - 18); g.stroke(); }
      // Lower ribbed metal cargo side panels + latches + yellow/red safety reflector stripes at rear
      g.fillStyle = "rgba(0,0,0,0.22)";
      g.fillRect(0, 134, w, 12);
      for (let i = 0; i < 4; i++) {
        g.fillStyle = i % 2 ? "#e2be2c" : "#c63028";
        g.fillRect(10 + i * 16, h - 38, 16, 18);
      }
      for (let i = 0; i < 650; i++) {
        g.fillStyle = i % 2 ? "rgba(255,255,255,0.06)" : "rgba(0,0,0,0.10)";
        g.fillRect(r() * w, r() * h, 3, 2);
      }
    }, false);
  }
  m.truckCageBlue = std("#ffffff", 0.72, { map: makeTruckTex("#245c92", "#7ca2c2", 801) });
  m.truckCageBrown = std("#ffffff", 0.76, { map: makeTruckTex("#524236", "#8c7c6c", 802) });

  // 7g) Recessed gravelly bark/soil tree pit surface (Ref 10, F16 — NOT a black square sticker!)
  m.treeSoil = std("#7a6954", 0.96);
  shade(m.treeSoil, "tree-soil", `
    outgoingLight=mix(outgoingLight,diffuseColor.rgb*lum0,.76);
    vec2 p=hkPos.xz;
    float a=hsValue(p*12.), b=hsHash(floor(p*68.)), c=hsHash(floor(p*150.));
    vec3 chip=mix(vec3(.74,.68,.58),vec3(1.18,1.08,.92),b);
    outgoingLight*=chip*(.82+.28*a+near*.22*(c-.5));
  `);

  // =========================================================================
  // 8) ALL 4 INDEPENDENT CHESS PAVILION XIANGQI MURALS (Ref 09 & 14, F4!)
  //    Unbordered matte pale-grey stone discs (#c9c7bf), zero black circle border!
  // =========================================================================
  function makeChessMural(variant) {
    return makeTex(512, 640, (g, w, h) => {
      const r = rng(710 + variant);
      // Warm weathered off-white lime plaster with subtle eave rain streaks & lower damp splash
      g.fillStyle = "#e6e4dc";
      g.fillRect(0, 0, w, h);
      const topG = g.createLinearGradient(0, 0, 0, h * 0.22);
      topG.addColorStop(0, "rgba(74,70,62,0.22)");
      topG.addColorStop(1, "rgba(74,70,62,0)");
      g.fillStyle = topG; g.fillRect(0, 0, w, h * 0.22);
      const botG = g.createLinearGradient(0, h * 0.78, 0, h);
      botG.addColorStop(0, "rgba(68,64,56,0)");
      botG.addColorStop(1, "rgba(68,64,56,0.20)");
      g.fillStyle = botG; g.fillRect(0, h * 0.78, w, h * 0.22);
      for (let i = 0; i < 1100; i++) {
        g.fillStyle = i % 2 ? "rgba(255,255,248,0.08)" : "rgba(48,46,42,0.06)";
        g.fillRect(r() * w, r() * h, 2, 2);
      }
      const disc = (cx, cy, rad, ch, col) => {
        // Unbordered smooth matte grey-stone disc (Ref 14!)
        g.fillStyle = "#c4c2ba";
        g.beginPath(); g.arc(cx, cy, rad, 0, Math.PI * 2); g.fill();
        g.fillStyle = col;
        g.font = `bold ${Math.round(rad * 1.48)}px "Noto Serif TC","Songti TC","PMingLiU",serif`;
        g.textAlign = "center";
        g.textBaseline = "middle";
        g.fillText(ch, cx, cy + rad * 0.06);
      };
      const drawGrid = (tx, ty, rot, riverText, rx, ry, rRot) => {
        g.save();
        g.translate(tx, ty);
        g.rotate(rot);
        g.strokeStyle = "#626563";
        g.lineWidth = 2.0;
        for (let i = -4; i <= 4; i++) {
          g.beginPath(); g.moveTo(i * 42, -168); g.lineTo(i * 42, 168); g.stroke();
          g.beginPath(); g.moveTo(-168, i * 42); g.lineTo(168, i * 42); g.stroke();
        }
        // Palace diagonal X lines
        g.beginPath();
        g.moveTo(-42, -168); g.lineTo(42, -84); g.moveTo(42, -168); g.lineTo(-42, -84);
        g.moveTo(-42, 84); g.lineTo(42, 168); g.moveTo(42, 84); g.lineTo(-42, 168);
        g.stroke();
        g.restore();
        if (riverText) {
          g.save();
          g.translate(rx, ry);
          g.rotate(rRot);
          g.fillStyle = "#343738";
          g.font = 'bold 34px "Noto Serif TC","Songti TC",serif';
          g.textAlign = "center";
          g.textBaseline = "middle";
          g.fillText(riverText, 0, 0);
          g.restore();
        }
      };

      const BLK = "#222526", RED = "#9d2b24";
      if (variant === 0) {
        // GABLE LEFT (Ref 09 & 14 left of front door): Diagonal board + 楚河 + 15 small grey-stone pieces!
        drawGrid(w * 0.44, h * 0.50, -0.58, "楚河", w * 0.42, h * 0.36, 0.92);
        const pts = [
          [145, 118, "卒", BLK], [218, 185, "卒", BLK], [335, 130, "將", BLK],
          [112, 265, "兵", RED], [150, 322, "砲", RED], [248, 295, "兵", RED],
          [322, 315, "馬", BLK], [412, 275, "車", BLK], [110, 398, "砲", RED],
          [184, 412, "仕", RED], [108, 488, "馬", RED], [176, 512, "相", RED],
          [260, 486, "帥", RED], [136, 578, "兵", RED], [230, 588, "卒", BLK],
        ];
        for (const [cx, cy, ch, col] of pts) disc(cx, cy, 22, ch, col);
      } else if (variant === 1) {
        // GABLE RIGHT (Ref 09 & 14 right of front door): NO grid! 4 GIANT unbordered grey discs: 車 車 馬 砲!
        disc(142, 248, 62, "車", BLK);
        disc(328, 308, 62, "車", RED);
        disc(192, 438, 62, "馬", RED);
        disc(358, 535, 62, "砲", BLK);
      } else if (variant === 2) {
        // SIDE LEFT (Ref 14 left of side door, around recessed lattice window): 4 GIANT grey discs: 砲 象 車 馬!
        disc(80, 336, 54, "砲", RED);
        disc(256, 488, 54, "象", BLK);
        disc(424, 174, 54, "車", BLK);
        disc(434, 412, 54, "馬", RED);
        // Punch clean cutout for the recessed open perforated Chinese lattice window (Ref 14!)
        g.clearRect(Math.round(w * 0.305), Math.round(h * 0.305), Math.round(w * 0.39), Math.round(h * 0.315));
      } else {
        // SIDE RIGHT (Ref 14 right of side door): Diagonal board + 漢界 + scattered small pieces!
        drawGrid(w * 0.56, h * 0.52, 0.56, "漢界", w * 0.72, h * 0.25, -0.92);
        const pts = [
          [148, 128, "將", BLK], [356, 142, "卒", BLK], [116, 255, "士", BLK],
          [118, 396, "車", BLK], [412, 340, "馬", RED], [194, 548, "砲", RED],
          [320, 492, "兵", RED], [424, 522, "仕", RED],
        ];
        for (const [cx, cy, ch, col] of pts) disc(cx, cy, 22, ch, col);
        g.clearRect(Math.round(w * 0.305), Math.round(h * 0.305), Math.round(w * 0.39), Math.round(h * 0.315));
      }
    }, false);
  }
  m.chessGableL = std("#ffffff", 0.86, { map: makeChessMural(0) });
  m.chessGableR = std("#ffffff", 0.86, { map: makeChessMural(1) });
  m.chessSideL  = std("#ffffff", 0.86, { map: makeChessMural(2), alphaTest: 0.45 });
  m.chessSideR  = std("#ffffff", 0.86, { map: makeChessMural(3), alphaTest: 0.45 });

  // =========================================================================
  // 9) STRICTLY PHOTO-VERIFIED CUSTOM SIGN TEXTURES (ZERO FABRICATED TEXT!)
  // =========================================================================
  const makeSignMat = (w, h, paint) => std("#ffffff", 0.62, { map: makeTex(w, h, paint, false), side: T.FrontSide });

  // 9a) Tsui Wah Ferry 2009 Gantry Banner (EXACT Ref 06 layout — F8!)
  m.signTsuiWahGantry = makeSignMat(1024, 340, (c, W, H) => {
    c.fillStyle = "#f4f5f1";
    c.fillRect(0, 0, W, H);
    c.strokeStyle = "#bcc2c6"; c.lineWidth = 6; c.strokeRect(3, 3, W - 6, H - 6);
    // Big bold red geometric TW logo (upper left)
    c.fillStyle = "#b82436";
    c.font = '900 108px "Helvetica Neue","Arial Black",sans-serif';
    c.textAlign = "left"; c.textBaseline = "middle";
    c.fillText("TW", 32, 74, 210);
    // 2-line blue company name (upper right of TW)
    c.fillStyle = "#1d3d78";
    c.font = 'bold 44px "Noto Sans TC","PingFang HK",sans-serif';
    c.fillText("翠華船務(香港)有限公司", 258, 52, 730);
    c.font = 'bold 34px "Helvetica Neue",Arial,sans-serif';
    c.fillText("Tsui Wah Ferry Service (H.K.) Ltd.", 258, 102, 730);
    // Lower LEFT blue column: 南丫島 榕樹灣 + LAMMA ISLAND YUNG SHUE WAN + HALF-WIDTH red bar!
    c.fillStyle = "#1b4486";
    c.textAlign = "center";
    c.font = 'bold 72px "Noto Sans TC","PingFang HK",sans-serif';
    c.fillText("南丫島 榕樹灣", 268, 186, 460);
    c.font = 'bold 28px "Helvetica Neue",Arial,sans-serif';
    c.fillText("LAMMA ISLAND YUNG SHUE WAN", 268, 240, 460);
    // Half-width red accent strip ONLY beneath left column!
    c.fillStyle = "#b62432";
    c.fillRect(32, 266, 472, 48);
    c.fillStyle = "#ffffff";
    c.font = 'bold 26px "Noto Sans TC","Helvetica Neue",sans-serif';
    c.fillText("經北角村 Via Pak Kok Tsuen", 268, 291, 450);
    // Lower RIGHT deep-green column: 香港仔/赤柱 ⇄ 蒲苔島 + white-bg green ABERDEEN / STANLEY & PO TOI ISLAND!
    c.fillStyle = "#15543e";
    c.font = 'bold 58px "Noto Sans TC","PingFang HK",sans-serif';
    c.fillText("香港仔/赤柱 ⇄ 蒲苔島", 760, 198, 468);
    c.font = 'bold 25px "Helvetica Neue",Arial,sans-serif';
    c.fillText("ABERDEEN / STANLEY", 660, 260, 250);
    c.fillText("PO TOI ISLAND", 890, 260, 195);
  });

  // 9b) Tsui Wah LEFT Colorful Lamma Island Timetable Board (Ref 06 left — NO phone numbers!)
  m.signTsuiWahLeft = makeSignMat(512, 384, (c, W, H) => {
    c.fillStyle = "#ecece6"; c.fillRect(0, 0, W, H);
    c.strokeStyle = "#8a9096"; c.lineWidth = 6; c.strokeRect(3, 3, W - 6, H - 6);
    c.fillStyle = "#b82436"; c.font = '900 32px Arial,sans-serif'; c.textAlign = "left"; c.textBaseline = "middle";
    c.fillText("TW", 18, 32);
    c.fillStyle = "#1e3a6e"; c.font = 'bold 20px "Noto Sans TC",sans-serif';
    c.fillText("翠華船務(香港)有限公司", 86, 30, 380);
    // Red subheader bar
    c.fillStyle = "#a62434"; c.fillRect(14, 54, W - 28, 24);
    c.fillStyle = "#1d3d78"; c.fillRect(14, 80, W - 28, 20);
    // Authentic 4-colour timetable columns (green, blue, yellow, pink from Ref 06!)
    const cols = [["#4e9852", 16, 115], ["#6ba4b8", 134, 115], ["#ccb644", 252, 115], ["#cc7a92", 370, 126]];
    for (const [col, x, cw] of cols) {
      c.fillStyle = col; c.fillRect(x, 104, cw, 182);
      c.fillStyle = "rgba(255,255,255,0.65)";
      c.fillRect(x, 104, cw, 22);
      c.fillStyle = "rgba(24,32,36,0.45)";
      for (let y = 136; y < 278; y += 14) {
        c.fillRect(x + 8, y, cw * 0.36, 4);
        c.fillRect(x + cw * 0.54, y, cw * 0.36, 4);
      }
    }
    c.fillStyle = "#182432"; c.font = 'bold 16px "Noto Sans TC",sans-serif'; c.textAlign = "center";
    c.fillText("往榕樹灣", 74, 115); c.fillText("往香港仔", 192, 115);
    c.fillText("往榕樹灣", 310, 115); c.fillText("往香港仔", 432, 115);
    // Fare rows graphic bars at bottom
    c.fillStyle = "#d4d4ce"; c.fillRect(16, 294, W - 32, 74);
    c.fillStyle = "rgba(40,48,54,0.35)";
    for (let y = 308; y <= 354; y += 16) c.fillRect(28, y, W - 56, 4);
  });

  // 9c) Tsui Wah RIGHT Po Toi Island Timetable Board (Ref 06 right — NO phone numbers!)
  m.signTsuiWahRight = makeSignMat(512, 384, (c, W, H) => {
    c.fillStyle = "#ecece6"; c.fillRect(0, 0, W, H);
    c.strokeStyle = "#8a9096"; c.lineWidth = 6; c.strokeRect(3, 3, W - 6, H - 6);
    c.fillStyle = "#b82436"; c.font = '900 32px Arial,sans-serif'; c.textAlign = "left"; c.textBaseline = "middle";
    c.fillText("TW", 18, 32);
    c.fillStyle = "#1e3a6e"; c.font = 'bold 20px "Noto Sans TC",sans-serif';
    c.fillText("翠華船務(香港)有限公司", 86, 30, 380);
    c.fillStyle = "#15543e"; c.font = 'bold 28px "Noto Sans TC",sans-serif'; c.textAlign = "center";
    c.fillText("香港仔/赤柱 ⇄ 蒲苔島", W * 0.5, 72, 460);
    // Maroon/grey schedule grid matching Ref 06 right board!
    c.fillStyle = "#982848"; c.fillRect(16, 98, W - 32, 24);
    c.fillStyle = "#d4d4cc"; c.fillRect(16, 126, W - 32, 152);
    c.fillStyle = "#982848"; c.fillRect(16, 178, 224, 20);
    c.fillStyle = "rgba(32,38,44,0.42)";
    for (let y = 138; y < 270; y += 18) {
      c.fillRect(28, y, 180, 5); c.fillRect(264, y, 210, 5);
    }
    c.fillStyle = "#982848"; c.fillRect(16, 286, W - 32, 16);
    c.fillStyle = "#d4d4cc"; c.fillRect(16, 304, W - 32, 64);
    c.fillStyle = "rgba(32,38,44,0.35)";
    for (let y = 318; y <= 354; y += 18) c.fillRect(28, y, W - 56, 4);
  });

  // 9d) Tsui Wah Pontoon 2019 Rooftop White Header WITH 2 horizontal black divider lines (Ref 16, F8!)
  m.signTsuiWahRoof = makeSignMat(1024, 440, (c, W, H) => {
    c.fillStyle = "#e6e8e3"; c.fillRect(0, 0, W, H);
    c.strokeStyle = "#8a9296"; c.lineWidth = 6; c.strokeRect(3, 3, W - 6, H - 6);
    c.textBaseline = "middle";
    // Row 1: Lamma
    c.fillStyle = "#1d4a7c"; c.textAlign = "center";
    c.font = 'bold 84px "Noto Sans TC","PingFang HK",sans-serif';
    c.fillText("南丫島－北角村、榕樹灣", W * 0.5, 76, W - 56);
    c.font = 'bold 34px "Helvetica Neue",Arial,sans-serif';
    c.fillText("LAMMA — PAK KOK & YUNG SHUE WAN", W * 0.5, 146, W - 64);
    // Horizontal divider line 1 (Ref 16!)
    c.fillStyle = "#1e2428"; c.fillRect(10, 178, W - 20, 5);
    // Row 2: Po Toi
    c.textAlign = "left";
    c.font = 'bold 82px "Noto Sans TC","PingFang HK",sans-serif';
    c.fillText("蒲台島", 42, 242);
    c.font = 'bold 74px "Helvetica Neue",Arial,sans-serif';
    c.fillText("PO TOI", 495, 244);
    // Horizontal divider line 2 (Ref 16!)
    c.fillRect(10, 302, W - 20, 5);
    // Row 3: Cheung Chau
    c.font = 'bold 82px "Noto Sans TC","PingFang HK",sans-serif';
    c.fillText("長洲", 42, 372);
    c.font = 'bold 72px "Helvetica Neue",Arial,sans-serif';
    c.fillText("CHEUNG CHAU", 408, 374, 580);
  });

  // 9e) Tsui Wah Pontoon Cabin Front Stencil "B 1 4 9 2 1" & "嚴禁垂釣 / No Fishing" (Ref 16, F19!)
  m.signBoothMark = makeSignMat(512, 160, (c, W, H) => {
    c.fillStyle = "#dcddd6"; c.fillRect(0, 0, W, H);
    // Small white plaque with red warning text on left
    c.fillStyle = "#e6e7e0"; c.fillRect(16, 26, 140, 108);
    c.strokeStyle = "#8a8e8a"; c.lineWidth = 3; c.strokeRect(16, 26, 140, 108);
    c.fillStyle = "#a82c2c"; c.textAlign = "center"; c.textBaseline = "middle";
    c.font = 'bold 28px "Noto Sans TC",sans-serif'; c.fillText("嚴禁垂釣", 86, 62);
    c.font = 'bold 20px Arial,sans-serif'; c.fillText("No Fishing", 86, 102);
    // Stenciled vessel number B 1 4 9 2 1 (Ref 16!)
    c.fillStyle = "#1d2224"; c.textAlign = "left";
    c.font = 'bold 64px "Times New Roman",serif';
    c.fillText("B 1 4 9 2 1", 184, 86, 312);
  });

  // 9f) Aberdeen Sampan Company 2009 Rooftop Billboard WITH white circular emblem (Ref 05, F5!)
  m.signSampanCo = makeSignMat(896, 300, (c, W, H) => {
    c.fillStyle = "#f0f1ec"; c.fillRect(0, 0, W, H);
    c.strokeStyle = "#aeb6bc"; c.lineWidth = 6; c.strokeRect(3, 3, W - 6, H - 6);
    c.fillStyle = "#1d427c"; c.textBaseline = "middle";
    c.textAlign = "center";
    c.font = 'bold 54px "Helvetica Neue",Arial,sans-serif';
    c.fillText("ABERDEEN SAMPAN COMPANY", W * 0.5, 86, W - 56);
    c.font = 'bold 92px "Noto Sans TC","PingFang HK",sans-serif';
    c.fillText("香港仔舢舨公司", W * 0.42, 206, W * 0.72);
    // White-bordered pale circle emblem in lower-right seen verbatim in Ref 05!
    c.fillStyle = "#ffffff";
    c.beginPath(); c.arc(W * 0.85, 204, 52, 0, Math.PI * 2); c.fill();
    c.strokeStyle = "#c8d0d6"; c.lineWidth = 4; c.stroke();
  });

  // 9g) "觀光舢舨 / Sightseeing Sampan" Heritage Totem Post & Arrow Arm (Ref 07, F10!)
  m.signSampanPost = makeSignMat(128, 512, (c, W, H) => {
    c.fillStyle = "#543826"; c.fillRect(0, 0, W, H);
    c.fillStyle = "#efe6d4"; c.textAlign = "center"; c.textBaseline = "middle";
    c.font = 'bold 74px "Noto Sans TC","PingFang HK",sans-serif';
    const chars = ["觀", "光", "舢", "舨"];
    chars.forEach((ch, i) => c.fillText(ch, W * 0.5, 92 + i * 96));
  });
  m.signSampanArm = makeSignMat(512, 140, (c, W, H) => {
    c.fillStyle = "#543826"; c.fillRect(0, 0, W, H);
    c.strokeStyle = "#a88b64"; c.lineWidth = 5; c.strokeRect(4, 4, W - 8, H - 8);
    c.fillStyle = "#f2ead8"; c.textAlign = "center"; c.textBaseline = "middle";
    c.font = 'bold 46px "Helvetica Neue",Arial,sans-serif';
    c.fillText("Sightseeing Sampan", W * 0.5, H * 0.5, W - 36);
  });
  m.signSampanOval = makeSignMat(256, 256, (c, W, H) => {
    c.clearRect(0, 0, W, H);
    c.fillStyle = "#2b5254";
    c.beginPath(); c.ellipse(W * 0.5, H * 0.5, 92, 118, 0, 0, Math.PI * 2); c.fill();
    c.strokeStyle = "#b89c70"; c.lineWidth = 8; c.stroke();
    // Stylized harbour sampan graphic emblem (graphic only, no text)
    c.fillStyle = "#d8c49a";
    c.beginPath(); c.moveTo(64, 154); c.lineTo(192, 154); c.lineTo(174, 182); c.lineTo(82, 182); c.closePath(); c.fill();
    c.strokeStyle = "#e6d8b4"; c.lineWidth = 6;
    c.beginPath(); c.arc(128, 152, 46, Math.PI, 0); c.stroke();
  });
  m.signSampanOval.alphaTest = 0.45;
  m.signSampanOval.side = T.DoubleSide;

  // 9h) Wholesale Fish Market North Facade Right-to-Left "香港仔魚類批發市場" & Vertical "FMO" (Ref 08, F0 & F10!)
  // Draws right-to-left visually on wall while keeping reading order "香港仔魚類批發市場" in canvas log!
  m.signFishMarket = makeSignMat(1024, 128, (c, W, H) => {
    c.fillStyle = "#c4ab90"; c.fillRect(0, 0, W, H);
    c.fillStyle = "#202422"; c.textAlign = "center"; c.textBaseline = "middle";
    c.font = 'bold 72px "Noto Serif TC","Songti TC","Noto Sans TC",serif';
    const text = "香港仔魚類批發市場";
    for (let i = 0; i < text.length; i++) {
      // i=0 ('香') on far RIGHT, i=8 ('場') on far LEFT -> reads right-to-left verbatim like Ref 08!
      c.fillText(text[i], W - 76 - i * 108, H * 0.52);
    }
  });
  m.signFMO = makeSignMat(128, 384, (c, W, H) => {
    c.fillStyle = "#c4ab90"; c.fillRect(0, 0, W, H);
    c.fillStyle = "#262a28"; c.textAlign = "center"; c.textBaseline = "middle";
    c.font = 'bold 84px "Helvetica Neue",Arial,sans-serif';
    ["F", "M", "O"].forEach((ch, i) => c.fillText(ch, W * 0.5, 76 + i * 116));
  });

  // 9i) Playground Whale Climber Blue Warning Plaque "請勿攀爬 / DO NOT CLIMB" (Ref 04, F2!)
  m.signWhaleWarn = makeSignMat(320, 180, (c, W, H) => {
    c.fillStyle = "#1668a4"; c.fillRect(0, 0, W, H);
    c.strokeStyle = "#d8e6f0"; c.lineWidth = 6; c.strokeRect(4, 4, W - 8, H - 8);
    c.fillStyle = "#f4f6f8"; c.textAlign = "center"; c.textBaseline = "middle";
    c.font = 'bold 54px "Noto Sans TC","PingFang HK",sans-serif';
    c.fillText("請勿攀爬", W * 0.5, 66);
    c.font = 'bold 34px "Helvetica Neue",Arial,sans-serif';
    c.fillText("DO NOT CLIMB", W * 0.5, 128);
  });
  // Graphic-only playground rules pictogram board (zero invented text!)
  m.signPlayRules = makeSignMat(256, 320, (c, W, H) => {
    c.fillStyle = "#5c666e"; c.fillRect(0, 0, W, H);
    c.fillStyle = "#e6e8ea"; c.fillRect(12, 12, W - 24, H - 24);
    c.fillStyle = "#1b78b4"; c.fillRect(12, 12, W - 24, 54);
    // Graphic circles & bars representing safety pictograms
    for (let j = 0; j < 2; j++) {
      for (let i = 0; i < 2; i++) {
        const cx = 74 + i * 108, cy = 132 + j * 104;
        c.fillStyle = (i + j) % 2 ? "#c83c34" : "#2282b8";
        c.beginPath(); c.arc(cx, cy, 32, 0, Math.PI * 2); c.fill();
        c.fillStyle = "#f4f6f8";
        c.beginPath(); c.arc(cx, cy - 8, 9, 0, Math.PI * 2); c.fill();
        c.fillRect(cx - 10, cy + 4, 20, 18);
      }
    }
  });

  // 9j) Kai-To Registration Plate "A142027" (Ref 13) & Coastal Ferry Hull Number "A4493" (Ref 16)
  m.signKaitoId = makeSignMat(256, 84, (c, W, H) => {
    c.fillStyle = "#f0f0ea"; c.fillRect(0, 0, W, H);
    c.strokeStyle = "#262a2e"; c.lineWidth = 4; c.strokeRect(2, 2, W - 4, H - 4);
    c.fillStyle = "#182028"; c.textAlign = "center"; c.textBaseline = "middle";
    c.font = 'bold 52px "Helvetica Neue",Arial,sans-serif';
    c.fillText("A142027", W * 0.5, H * 0.52, W - 20);
  });
  m.signFerryId = makeSignMat(256, 84, (c, W, H) => {
    c.fillStyle = "#e2e0d8"; c.fillRect(0, 0, W, H);
    c.fillStyle = "#1c2226"; c.textAlign = "center"; c.textBaseline = "middle";
    c.font = 'bold 54px "Helvetica Neue",Arial,sans-serif';
    c.fillText("A4493", W * 0.5, H * 0.52, W - 24);
  });

  // 9k) Sloped Waterfront Heritage Display Map Board (Ref 15 lower-left — graphic harbour map only!)
  m.infoPlaque = makeSignMat(320, 220, (c, W, H) => {
    c.fillStyle = "#c89c38"; c.fillRect(0, 0, W, H);
    c.fillStyle = "#efe6c8"; c.fillRect(10, 10, W - 20, H - 20);
    c.fillStyle = "#6c8c84"; c.fillRect(18, 22, 130, 86);
    c.fillStyle = "#8a6842"; c.fillRect(162, 22, 138, 86);
    c.fillStyle = "#485452";
    for (let y = 126; y <= 186; y += 16) c.fillRect(20, y, W - 40, 6);
  });

  // =========================================================================
  // 10) WEATHERED MARINE PONTOON, GANGWAY & HOUSEBOAT MATERIALS (Ref 01, 02, 05, 16)
  // =========================================================================
  const marinePaint = (mat, key, rustAmt = 0.28, tide = false) => shade(mat, key, `
    outgoingLight=mix(outgoingLight,diffuseColor.rgb*lum0,.72);
    float salt=hsValue(q*vec2(.9,1.2)+4.2), chip=hsValue(q*6.5+1.7);
    float drip=smoothstep(.56,.88,hsValue(vec2(q.x*4.8,hkPos.y*.38)))*step(abs(n.y),.68);
    outgoingLight*=(.86+.22*salt+.10*(chip-.5));
    outgoingLight=mix(outgoingLight,vec3(.24,.10,.05)*lum0,drip*${rustAmt.toFixed(2)});
    ${tide ? `float wet=smoothstep(.68,.02,hkPos.y+.15*(salt-.5));
    outgoingLight=mix(outgoingLight,vec3(.04,.055,.034)*lum0,wet*.74);` : ""}
  `);
  marinePaint(m.pontoonGreen, "pnt-g2", 0.28, true);
  marinePaint(m.pontoonDarkGreen, "pnt-dg2", 0.26, true);
  marinePaint(m.pontoonRed, "pnt-r2", 0.24, false);
  marinePaint(m.pontoonCrimson, "pnt-cr2", 0.24, false);
  marinePaint(m.pontoonCream, "pnt-c2", 0.30, false);
  marinePaint(m.pontoonYellow, "pnt-y2", 0.26, false);
  marinePaint(m.pontoonBlue, "pnt-b2", 0.24, false);
  marinePaint(m.pierHullDark, "pier-hull2", 0.38, true);
  marinePaint(m.trawlerRed, "tr-red2", 0.34, false);
  marinePaint(m.houseYellow, "hb-yel2", 0.34, false);
  marinePaint(m.houseCream, "hb-crm2", 0.34, false);
  marinePaint(m.hullWhite, "hull-wh2", 0.28, false);
  marinePaint(m.hullBlue, "hull-bl2", 0.30, true);
  marinePaint(m.kaitoBlueRoof, "kt-roof2", 0.16, false);
  marinePaint(m.kaitoRedTrim, "kt-red2", 0.22, false);

  shade(m.gangwayWood, "gangway-slats2", `
    outgoingLight=mix(outgoingLight,diffuseColor.rgb*lum0,.72);
    float plank=floor(hkPos.z/.20);
    float h=hsHash(vec2(plank,floor(hkPos.x*.5)));
    float gap=(1.-smoothstep(.005,.014+fw,abs(fract(hkPos.z/.20)-.5)*.20))*min(1.,.02/(fw+.004));
    outgoingLight*=(.74+.36*h)*(.86+.22*hsValue(hkPos.xz*2.2))*(1.-.58*gap);
  `);

  // =========================================================================
  // 11) 1024x512 UV-MAPPED WEATHERED VESSEL HULL TEXTURES (Trawler, Sampan, Kai-To)
  // =========================================================================
  function makeHullTex({
    waterlineV, baseRGB, lowerRGB, paintStripe = null, draftMarks = false, seed = 601, heavyRust = true,
  }) {
    return makeTex(1024, 512, (g, w, h) => {
      const r = rng(seed);
      const yOf = v => Math.round((1 - v) * h);
      const yDeckBot = yOf(0.79);
      const yWater = yOf(waterlineV);
      const yAntifoul = yOf(waterlineV - 0.035);

      g.fillStyle = "#523d2c";
      g.fillRect(0, 0, w, yDeckBot + 4);
      const deckRows = 12, drh = yDeckBot / deckRows;
      for (let j = 0; j < deckRows; j++) {
        const d = Math.round((r() - 0.5) * 24);
        g.fillStyle = `rgb(${94 + d},${70 + Math.round(d * 0.7)},${48 + Math.round(d * 0.5)})`;
        g.fillRect(0, j * drh + 1, w, drh - 1.8);
        g.fillStyle = "rgba(22,15,10,0.58)";
        g.fillRect(0, j * drh, w, 1.8);
      }
      for (let i = 0; i < 48; i++) {
        g.fillStyle = `rgba(26,22,18,${0.09 + r() * 0.14})`;
        g.beginPath(); g.ellipse(r() * w, r() * yDeckBot, 16 + r() * 48, 5 + r() * 14, 0, 0, Math.PI * 2); g.fill();
      }

      const topH = yWater - yDeckBot;
      const strakes = 11, sh = topH / strakes;
      for (let j = 0; j < strakes; j++) {
        const d = Math.round((r() - 0.5) * 24);
        const fade = (1 - j / strakes) * 10;
        g.fillStyle = `rgb(${clamp(baseRGB[0] + d + fade, 16, 235) | 0},${clamp(baseRGB[1] + d * 0.8 + fade * 0.8, 16, 235) | 0},${clamp(baseRGB[2] + d * 0.6 + fade * 0.6, 16, 235) | 0})`;
        g.fillRect(0, yDeckBot + j * sh, w, sh);
        g.fillStyle = "rgba(18,14,10,0.52)";
        g.fillRect(0, yDeckBot + j * sh + sh - 1.8, w, 1.8);
        for (let s = 0; s < 9; s++) {
          g.fillStyle = s % 2 ? "rgba(225,200,170,0.09)" : "rgba(20,14,8,0.13)";
          g.fillRect(r() * w * 0.85, yDeckBot + j * sh + r() * sh, 30 + r() * 120, 1.8);
        }
      }

      if (paintStripe) {
        const py0 = yOf(paintStripe.v1), py1 = yOf(paintStripe.v0);
        g.fillStyle = paintStripe.color;
        g.fillRect(w * (paintStripe.u0 ?? 0), py0, w * ((paintStripe.u1 ?? 1) - (paintStripe.u0 ?? 0)), py1 - py0);
        if (paintStripe.color2) {
          g.fillStyle = paintStripe.color2;
          g.fillRect(w * 0.56, py0, w * 0.34, py1 - py0);
        }
        for (let i = 0; i < 72; i++) {
          g.fillStyle = `rgba(${baseRGB[0]},${baseRGB[1]},${baseRGB[2]},${0.35 + r() * 0.45})`;
          g.fillRect(r() * w, py0 + r() * (py1 - py0), 4 + r() * 16, 2 + r() * 5);
        }
      }

      const afGrad = g.createLinearGradient(0, yAntifoul, 0, h);
      afGrad.addColorStop(0, `rgb(${lowerRGB[0]},${lowerRGB[1]},${lowerRGB[2]})`);
      afGrad.addColorStop(1, `rgb(${lowerRGB[0] * 0.56 | 0},${lowerRGB[1] * 0.56 | 0},${lowerRGB[2] * 0.56 | 0})`);
      g.fillStyle = afGrad;
      g.fillRect(0, yAntifoul, w, h - yAntifoul);

      const tideBand = g.createLinearGradient(0, yWater - 28, 0, yWater + 34);
      tideBand.addColorStop(0.0, "rgba(44,58,34,0.0)");
      tideBand.addColorStop(0.32, "rgba(38,54,30,0.72)");
      tideBand.addColorStop(0.55, "rgba(26,42,24,0.90)");
      tideBand.addColorStop(0.82, "rgba(56,64,42,0.60)");
      tideBand.addColorStop(1.0, "rgba(48,36,28,0.0)");
      g.fillStyle = tideBand;
      g.fillRect(0, yWater - 28, w, 62);
      for (let i = 0; i < 460; i++) {
        const bx = r() * w, by = yWater - 22 + r() * 44;
        g.fillStyle = i % 3 === 0 ? "rgba(210,206,192,0.38)" : "rgba(32,48,24,0.46)";
        g.fillRect(bx, by, 1.5 + r() * 3.5, 1.5 + r() * 2.5);
      }

      const streakCount = heavyRust ? 48 : 28;
      for (let i = 0; i < streakCount; i++) {
        const sx = (0.04 + r() * 0.92) * w;
        const sy0 = yDeckBot + r() * topH * 0.45;
        const slen = 30 + r() * (topH * 0.65);
        const sg = g.createLinearGradient(0, sy0, 0, sy0 + slen);
        const isRust = i % 3 !== 0;
        sg.addColorStop(0, isRust ? "rgba(138,54,22,0.56)" : "rgba(22,22,22,0.48)");
        sg.addColorStop(0.6, isRust ? "rgba(108,42,18,0.30)" : "rgba(28,28,28,0.24)");
        sg.addColorStop(1, "rgba(60,30,15,0.0)");
        g.fillStyle = sg;
        g.fillRect(sx, sy0, 3 + r() * 10, slen);
      }
      for (let i = 0; i < 8; i++) {
        const tx = (0.12 + i * 0.105) * w;
        g.fillStyle = "rgba(18,18,18,0.28)";
        g.beginPath(); g.ellipse(tx, yDeckBot + topH * 0.42, 18, 22, 0, 0, Math.PI * 2); g.fill();
      }
      if (draftMarks) {
        // White waterline draft gauge ticks seen in Ref 13 (graphic ticks only!)
        g.fillStyle = "rgba(235,235,228,0.82)";
        for (const ux of [0.22, 0.78]) {
          g.fillRect(w * ux, yWater - 62, 2.5, 60);
          for (let k = 0; k < 6; k++) g.fillRect(w * ux - 7, yWater - 58 + k * 10, 16, 2.2);
        }
      }
    }, false);
  }

  m.hullTrawlerWood.map = makeHullTex({ waterlineV: 0.2875, baseRGB: [108, 66, 40], lowerRGB: [122, 42, 32], seed: 611, heavyRust: true });
  m.hullTrawlerWood.color.set("#ffffff");
  m.hullTrawlerDark.map = makeHullTex({
    waterlineV: 0.2875, baseRGB: [34, 42, 40], lowerRGB: [122, 40, 32],
    paintStripe: { v0: 0.64, v1: 0.71, color: "#be392a" }, seed: 612, heavyRust: true,
  });
  m.hullTrawlerDark.color.set("#ffffff");
  m.hullSampanWood.map = makeHullTex({ waterlineV: 0.231, baseRGB: [118, 74, 44], lowerRGB: [128, 44, 34], seed: 613, heavyRust: false });
  m.hullSampanWood.color.set("#ffffff");
  m.hullSampanPaint.map = makeHullTex({
    waterlineV: 0.231, baseRGB: [112, 70, 42], lowerRGB: [128, 44, 34],
    paintStripe: { v0: 0.50, v1: 0.74, u0: 0.14, u1: 0.56, color: "#5e926e", color2: "#a63d32" }, seed: 614, heavyRust: false,
  });
  m.hullSampanPaint.color.set("#ffffff");
  m.hullKaitoWood.map = makeHullTex({ waterlineV: 0.231, baseRGB: [104, 62, 36], lowerRGB: [126, 42, 32], draftMarks: true, seed: 615, heavyRust: false });
  m.hullKaitoWood.color.set("#ffffff");

  // =========================================================================
  // 12) CREASED SAMPAN TARPAULINS, DECK GEAR & SOFT V-WAKE
  // =========================================================================
  function makeTarpTex(baseHex, stripeHex = null, seed = 801) {
    return makeTex(512, 512, (g, w, h) => {
      const r = rng(seed);
      g.fillStyle = baseHex; g.fillRect(0, 0, w, h);
      if (stripeHex) {
        for (let i = 0; i < 8; i++) {
          g.fillStyle = i % 2 === 0 ? baseHex : stripeHex;
          g.fillRect(i * (w / 8), 0, w / 8, h);
        }
      }
      const fade = g.createLinearGradient(0, 0, w, 0);
      fade.addColorStop(0.0, "rgba(16,22,18,0.32)");
      fade.addColorStop(0.18, "rgba(255,255,245,0.06)");
      fade.addColorStop(0.50, "rgba(255,252,240,0.16)");
      fade.addColorStop(0.82, "rgba(255,255,245,0.06)");
      fade.addColorStop(1.0, "rgba(16,22,18,0.32)");
      g.fillStyle = fade; g.fillRect(0, 0, w, h);
      for (let k = 0; k < 6; k++) {
        const y = (k + 0.5) * (h / 6);
        g.fillStyle = "rgba(16,20,18,0.26)"; g.fillRect(0, y - 3, w, 6);
        g.fillStyle = "rgba(255,255,250,0.14)"; g.fillRect(0, y + 3, w, 4);
      }
      for (let i = 0; i < 36; i++) {
        g.strokeStyle = i % 2 ? "rgba(255,255,255,0.09)" : "rgba(15,18,16,0.12)";
        g.lineWidth = 3 + r() * 6;
        const x0 = r() * w, y0 = r() * h;
        g.beginPath(); g.moveTo(x0, y0); g.lineTo(x0 + (r() - 0.5) * 140, y0 + 40 + r() * 70); g.stroke();
      }
    });
  }
  m.canopyGreen.map = makeTarpTex("#2c7c57", null, 811); m.canopyGreen.color.set("#ffffff"); m.canopyGreen.roughness = 0.68;
  m.canopyTeal.map = makeTarpTex("#3d5c5c", null, 812); m.canopyTeal.color.set("#ffffff"); m.canopyTeal.roughness = 0.64;
  m.canopyBlue.map = makeTarpTex("#2c6b9c", null, 813); m.canopyBlue.color.set("#ffffff"); m.canopyBlue.roughness = 0.66;
  m.canopyStripeG.map = makeTarpTex("#267252", "#dcd7cc", 814); m.canopyStripeG.roughness = 0.72;
  m.canopyStripeB.map = makeTarpTex("#275d90", "#dcd7cc", 815); m.canopyStripeB.roughness = 0.72;
  m.canopyStripeR.map = makeTarpTex("#9e382e", "#ddd8cd", 816); m.canopyStripeR.roughness = 0.72;

  shade(m.netDark, "fish-net2", `
    outgoingLight=mix(outgoingLight,diffuseColor.rgb*lum0,.72);
    float mesh1=sin((hkPos.x+hkPos.z)*62.)*sin((hkPos.x-hkPos.z)*62.);
    outgoingLight*=(.72+.36*hsValue(hkPos.xz*8.+hkPos.y*6.))*(.86+.20*mesh1);
  `);
  shade(m.ropeTan, "rope-twist2", `
    outgoingLight=mix(outgoingLight,diffuseColor.rgb*lum0,.74);
    float tw=.86+.24*sin((hkPos.x+hkPos.y+hkPos.z)*58.);
    outgoingLight*=tw*(.88+.20*hsValue(hkPos.xz*12.));
  `);
  shade(m.tireRubber, "tire-rub2", `
    outgoingLight*=.82+.28*hsValue(hkPos.xy*14.+hkPos.z*12.);
  `);

  m.wakeFoam.map = makeTex(256, 256, (g, w, h) => {
    g.clearRect(0, 0, w, h);
    const r = rng(955);
    const grad = g.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0.0, "rgba(235,244,246,0.72)");
    grad.addColorStop(0.35, "rgba(220,235,238,0.40)");
    grad.addColorStop(0.75, "rgba(210,228,232,0.12)");
    grad.addColorStop(1.0, "rgba(210,228,232,0.0)");
    g.fillStyle = grad;
    g.beginPath();
    g.moveTo(w * 0.34, 0); g.lineTo(w * 0.66, 0);
    g.lineTo(w * 0.96, h); g.lineTo(w * 0.04, h);
    g.closePath(); g.fill();
    for (let i = 0; i < 420; i++) {
      const t = r();
      const spread = 0.16 + t * 0.36;
      const x = w * (0.5 + (r() - 0.5) * 2 * spread);
      const y = t * h;
      g.fillStyle = `rgba(244,250,252,${(1 - t) * 0.36})`;
      g.beginPath(); g.ellipse(x, y, 2 + r() * 7, 1 + r() * 3, 0, 0, Math.PI * 2); g.fill();
    }
  }, false);
  m.wakeFoam.opacity = 0.62;
  m.wakeFoam.color.set("#ffffff");
};
