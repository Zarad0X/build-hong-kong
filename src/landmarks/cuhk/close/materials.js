// CUHK close-tier PBR & meter-scale procedural GLSL architectural surfaces (Round 2 overhaul).
// Built on HK_PROPS.street & makeHKFinishes; ZERO urban skyscraper reflections (pure Tolo Harbour sky/hills!).
window.cuhkCloseMaterials = function (ctx) {
  const { T, hk, atlas, OX, OZ } = ctx;
  const street = window.HK_PROPS.street({ hk, detail: atlas ? "mapExterior" : "viewer" });
  const night = { value: 0 };

  const DECL = street.STREET + `
    uniform float cuNight;
    vec3 cuNormal(vec3 v){return normalize((hkLocal*vec4(v,0.)).xyz);}
    #define cuN cuNormal(inverseTransformDirection(normal,viewMatrix))
    vec2 cuFace(vec3 p,vec3 n){return abs(n.y)>.68?p.xz:abs(n.x)>abs(n.z)?vec2(-sign(n.x)*p.z,p.y):vec2(sign(n.z)*p.x,p.y);}
    float cuFine(vec2 p){return max(length(fwidth(p)),1e-4);}
    // Pure Tolo Harbour mountain-campus sky & green Pat Sin Leng hillside reflection (ZERO downtown skyscrapers!)
    vec3 cuNatureEnv(vec3 r){
      vec3 ground=mix(vec3(.075,.118,.068),vec3(.135,.205,.108),hsValue(r.xz*3.8+2.));
      float ridge=.050+.052*hsValue(vec2(r.x*3.2+1.7,r.z*1.6))+.024*hsValue(vec2(r.x*8.5,r.z*4.2+5.));
      vec3 hill=mix(vec3(.090,.165,.088),vec3(.185,.275,.185),smoothstep(-.04,.14,r.y));
      vec3 sky=mix(vec3(.68,.78,.88),vec3(.20,.48,.82),smoothstep(.04,.68,r.y));
      float cld=smoothstep(.42,.74,hsValue(r.xz*1.9/(.24+max(r.y,.08))+vec2(2.3,1.1)));
      sky=mix(sky,vec3(.96,.97,.98),cld*.64*smoothstep(.06,.48,r.y));
      vec3 env=mix(ground,hill,smoothstep(-.06,.02,r.y));
      env=mix(env,sky,smoothstep(ridge-.014,ridge+.022,r.y));
      return env;
    }
  `;
  const HOLD = `
    float lum0=dot(outgoingLight,vec3(.3,.55,.15))/max(dot(diffuseColor.rgb,vec3(.3,.55,.15)),.01);
    outgoingLight=mix(outgoingLight,diffuseColor.rgb*lum0,.78);
    vec3 n=cuN;vec2 q=cuFace(hkPos,n);float fw=cuFine(q),near=1.-smoothstep(.004,.03,fw);
  `;
  const uniforms = () => ({ ...street.uniforms(), cuNight: night });
  const shade = (mat, key, body, extra = "", more = {}) => {
    hk.shader(mat, "cu-" + key, HOLD + body, { ...uniforms(), ...more }, DECL + extra);
    return mat;
  };
  const std = (color, roughness = 0.84, metalness = 0.03, extra = {}) =>
    new T.MeshStandardMaterial({ color, roughness, metalness, ...extra });

  // 1. CUHK Brutalist Vertically-Fluted / Board-Formed Architectural Concrete
  const RIBBED_CONC = (flutePitch, darkTone) => `
    float y=hkPos.y;
    float wall=step(abs(n.y),.65);
    float flt=fract(q.x/${flutePitch});
    float rib=wall*(1.-smoothstep(.02,.12,fw))*((sin(flt*6.28318)*.5+.5)*.14-.07);
    float pour=wall*(1.-smoothstep(.005,.018+fw,abs(fract(y/3.55)-.5)*3.55))*min(1.,.020/fw+.08);
    float vJoint=wall*(1.-smoothstep(.004,.016+fw,abs(fract(q.x/4.8)-.5)*4.8))*min(1.,.018/fw+.06);
    float broad=.93+.12*hsValue(q*.22+3.)+.05*(hsValue(q*1.4)-.5);
    float grit=near*.10*(hsValue(q*55.)-.5);
    float r1=hsValue(vec2(q.x*3.7,2.)),r2=hsValue(vec2(q.x*11.,y*.18+5.));
    float streak=wall*smoothstep(.56,.88,r1*.62+r2*.42)*(.20+.18*smoothstep(3.,18.,y));
    float foot=wall*(1.-smoothstep(0.,.75,mod(max(y,0.),22.)))*(.14+.14*r1);
    float top=smoothstep(.65,.95,n.y)*(.16+.20*hsValue(q*.7+9.));
    vec3 k=vec3(broad+rib+grit)*(1.-.26*pour-.18*vJoint)*(1.-foot);
    k=mix(k,k*vec3(.80,.79,.76),clamp(streak,0.,${darkTone}));
    k*=1.-top;
    k*=mix(vec3(1.),vec3(1.05,1.02,.97),smoothstep(.25,.9,-n.y));
    outgoingLight*=k;
  `;
  const ribbedConcLight = shade(std("#c5c4bc", 0.85, 0.03), "rib-light", RIBBED_CONC("0.16", "0.45"));
  const ribbedConcWhite = shade(std("#d5d4ce", 0.84, 0.02), "rib-white", RIBBED_CONC("0.18", "0.35"));
  const ribbedConcCool = shade(std("#b6bec7", 0.85, 0.04), "rib-cool", RIBBED_CONC("0.17", "0.48"));
  const ribbedConcMid = shade(std("#94989a", 0.87, 0.04), "rib-mid", RIBBED_CONC("0.16", "0.52"));
  const ribbedConcDark = shade(std("#4a5055", 0.90, 0.05), "rib-dark", RIBBED_CONC("0.14", "0.42"));

  // 2. Cast-In-Place Smooth Brutalist Architectural Concrete with Subtle Formwork Panel Grid
  const CAST_CONC = `
    float wall=step(abs(n.y),.65);
    vec2 cell=vec2(2.4,1.25),g=q/cell,id=floor(g),r=min(fract(g),1.-fract(g))*cell;
    float h=hsHash(id+floor(n.xz*3.)*11.);
    float joint=(1.-smoothstep(.004,.013+fw,min(r.x,r.y)))*min(1.,.016/fw+.07);
    vec2 tie=(fract(g*2.)-.5)*cell*.5;
    float hole=wall*(1.-smoothstep(.010,.022+min(.035,fw),length(tie)))*min(1.,.03/(fw+.02))*.65;
    float broad=.92+.13*hsValue(q*.28+7.)+.06*(h-.5)+near*.09*(hsValue(q*62.)-.5);
    float rain=wall*smoothstep(.58,.88,hsValue(vec2(q.x*4.4,1.))*.65+hsValue(vec2(q.x*14.,hkPos.y*.22))*.40);
    float top=smoothstep(.65,.95,n.y)*(.16+.20*hsValue(q*.85+4.));
    vec3 k=vec3(broad)*(1.-.26*joint-.22*hole)*(1.-top);
    k=mix(k,k*vec3(.78,.77,.74),rain*.36);
    k*=mix(vec3(1.),vec3(.88,.87,.84),smoothstep(.25,.9,-n.y));
    outgoingLight*=k;
  `;
  const castConcWhite = shade(std("#dad9d3", 0.83, 0.02), "cast-white", CAST_CONC);
  const castConcLight = shade(std("#c4c3bb", 0.85, 0.03), "cast-light", CAST_CONC);
  const castConcCool = shade(std("#bec6d0", 0.84, 0.03), "cast-cool", CAST_CONC);
  const castConcMid = shade(std("#a0a29c", 0.87, 0.04), "cast-mid", CAST_CONC);
  const castConcDark = shade(std("#52585e", 0.88, 0.06), "cast-dark", CAST_CONC);
  // Sleek medium cool-grey concrete for Science Centre concave upswept eaves & New Asia Water Tower (04.jpg, 08.jpg, 05.jpg!)
  const scienceEave = shade(std("#9ca3aa", 0.78, 0.05), "sci-eave", CAST_CONC);
  const waterTowerConc = shade(std("#74787a", 0.88, 0.04), "water-tower", RIBBED_CONC("0.20", "0.48"));

  // Architectural white concrete with crisp vertical panel seams (Sir Run Run Shaw Hall 29.jpg!)
  // & horizontal floor seams (Chih Hsing Hall end block 33.jpg!)
  const stuccoPanelV = shade(std("#f0efeb", 0.84, 0.02), "stucco-pv", `
    float wall=step(abs(n.y),.65);
    float vj=wall*(1.-smoothstep(.008,.022+fw,abs(fract(q.x/2.05)-.5)*2.05))*min(1.,.028/fw+.14);
    float hj=wall*(1.-smoothstep(.006,.018+fw,abs(fract(hkPos.y/3.8)-.5)*3.8))*min(1.,.020/fw+.08);
    float streak=wall*smoothstep(.54,.88,hsValue(vec2(q.x*4.2,2.))*.65+hsValue(vec2(q.x*14.,hkPos.y*.22))*.35);
    float broad=.95+.10*hsValue(q*.28+4.)+near*.07*(hsValue(q*62.)-.5);
    vec3 k=vec3(broad)*(1.-.30*vj-.14*hj);
    k=mix(k,k*vec3(.84,.82,.79),streak*.26);
    outgoingLight*=k;
  `);
  const stuccoPanelH = shade(std("#e2e0da", 0.84, 0.02), "stucco-ph", `
    float wall=step(abs(n.y),.65);
    float hj=wall*(1.-smoothstep(.008,.024+fw,abs(fract(hkPos.y/3.15)-.5)*3.15))*min(1.,.030/fw+.16);
    float vj=wall*(1.-smoothstep(.006,.018+fw,abs(fract(q.x/4.2)-.5)*4.2))*min(1.,.018/fw+.08);
    float streak=wall*smoothstep(.56,.88,hsValue(vec2(q.x*3.8,5.))*.6+hsValue(vec2(q.x*12.,hkPos.y*.25))*.4);
    float broad=.92+.12*hsValue(q*.30+1.)+near*.08*(hsValue(q*65.)-.5);
    vec3 k=vec3(broad)*(1.-.36*hj-.18*vj);
    k=mix(k,k*vec3(.83,.81,.78),streak*.28);
    outgoingLight*=k;
  `);

  // 3. Weathered Painted Stucco / Render for New Asia College Halls & Modernist White Buildings
  const STUCCO = `
    float wall=step(abs(n.y),.65);
    float broad=.93+.11*hsValue(q*.32+2.)+.04*(hsValue(q*2.1)-.5)+near*.08*(hsValue(q*70.)-.5);
    float sill=wall*smoothstep(.56,.88,hsValue(vec2(q.x*5.2,3.))*.6+hsValue(vec2(q.x*16.,hkPos.y*.3))*.4);
    float top=smoothstep(.65,.95,n.y)*(.18+.18*hsValue(q*.75));
    vec3 k=vec3(broad)*(1.-top);
    k=mix(k,k*vec3(.82,.80,.76),sill*.30);
    outgoingLight*=k;
  `;
  const stuccoWhite = shade(std("#e2e0da", 0.84, 0.02), "stucco-white", STUCCO);
  const stuccoCream = shade(std("#d8d3c6", 0.85, 0.02), "stucco-cream", STUCCO);
  const stuccoOchre = shade(std("#dfce9c", 0.84, 0.02), "stucco-ochre", STUCCO);
  const stuccoSlate = shade(std("#5d7080", 0.84, 0.04), "stucco-slate", STUCCO);
  const stuccoDarkBlue = shade(std("#3b4c5e", 0.86, 0.04), "stucco-darkblue", STUCCO);
  const stuccoTerracotta = shade(std("#c28e60", 0.85, 0.02), "stucco-terra", STUCCO);

  // 4. Fine Corrugated Silver-Grey Metal Cladding (Sir Run Run Shaw Hall mid-wall — 29.jpg!)
  const corrugatedMetal = shade(std("#9ba1a6", 0.52, 0.42), "corrugated", `
    float wall=step(abs(n.y),.65);
    float flt=sin(q.x*6.28318/0.095)*.5+.5;
    float rib=wall*(1.-smoothstep(.015,.08,fw))*(flt*.22-.11);
    float sheen=smoothstep(-.2,.6,reflect(hsRay(),n).y)*.14;
    outgoingLight*=(.94+rib+sheen);
  `);

  // 5. Weathered Roof Membrane / Concrete Roofs
  const roofSlab = shade(std("#8d8f89", 0.92, 0.02), "roof-slab", `
    vec2 p=hkPos.xz;
    vec2 g=p/3.2,r=min(fract(g),1.-fract(g))*3.2;
    float joint=(1.-smoothstep(.008,.024+fw,min(r.x,r.y)))*min(1.,.03/fw+.08);
    float pond=smoothstep(.52,.86,hsValue(p*.09+4.)*.65+hsValue(p*.38)*.35);
    float tone=.86+.20*hsValue(p*.16+1.)+near*.12*(hsValue(p*35.)-.5);
    vec3 k=vec3(tone)*(1.-.26*joint);
    k=mix(k,k*vec3(.72,.73,.69),pond*.48);
    outgoingLight*=k;
  `);

  // 6. University Library 2/F RIGHT-SIDE-UP Fine Pale Concrete V-Chevron Apron (\/ pointing DOWN at center! 24.jpg, 26.jpg!)
  const texChevron = hk.canvas(1024, 256, (c, w, h) => {
    c.fillStyle = "#bcbdbc"; c.fillRect(0, 0, w, h);
    const drawSide = (x0, x1, dir) => {
      c.save(); c.beginPath(); c.rect(x0, 0, x1 - x0, h); c.clip();
      for (let x = x0 - h; x < x1 + h; x += 13) {
        // Fine crisp weathered concrete ribs slanting DOWNWARD toward center -> right-side-up V (\/)
        c.strokeStyle = "#949697"; c.lineWidth = 2.6;
        c.beginPath(); c.moveTo(x, 0); c.lineTo(x + dir * h * 0.96, h); c.stroke();
        c.strokeStyle = "#cfd0cf"; c.lineWidth = 2.0;
        c.beginPath(); c.moveTo(x + 2.4, 0); c.lineTo(x + 2.4 + dir * h * 0.96, h); c.stroke();
      }
      c.restore();
    };
    // Left half slants DOWN-RIGHT (+1); Right half slants DOWN-LEFT (-1) -> seamless right-side-up V at center!
    drawSide(0, w / 2, 1);
    drawSide(w / 2, w, -1);
    // Authentic upper overhang cast-shadow gradient & lower drip weathering (matches 24.jpg & 03.jpg — #40!)
    const grad = c.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0, "rgba(20,22,26,0.54)");
    grad.addColorStop(0.32, "rgba(28,30,34,0.20)");
    grad.addColorStop(0.66, "rgba(44,44,44,0.00)");
    grad.addColorStop(1, "rgba(32,32,32,0.26)");
    c.fillStyle = grad; c.fillRect(0, 0, w, h);
    // Subtle vertical rainwater stain streaks & panel-to-panel tonal shift
    for (let x = 0; x < w; x += 28) {
      const a = ((Math.sin(x * 0.19) * 0.5 + 0.5) * 0.14);
      c.fillStyle = `rgba(38,40,42,${a.toFixed(3)})`;
      c.fillRect(x, 0, 18, h * (0.45 + 0.45 * (Math.cos(x * 0.11) * 0.5 + 0.5)));
    }
  });
  const chevronConc = std("#ffffff", 0.86, 0.02, { map: texChevron });
  shade(chevronConc, "chevron", `
    float broad=.72+.54*hsValue(q*.28+3.)+.16*(hsValue(q*1.3)-.5);
    float rain=smoothstep(.34,.82,hsValue(vec2(q.x*1.2,2.))*.65+hsValue(vec2(q.x*5.0,hkPos.y*.26))*.35);
    vec3 k=vec3(broad);
    k=mix(k,k*vec3(.66,.67,.69),rain*.54);
    outgoingLight*=k;
  `);

  // 7. REALISTIC DARK-TINTED REFLECTIVE CAMPUS GLAZING (Fixes #21, #14, #8, #13 — ZERO opaque flat grey or blurry blobs!)
  //    7a. Multi-pane academic window glazing: per-pane reflection jitter, crisp sky/cloud highlights, subtle blinds & warm room depth!
  const campusGlass = shade(std("#16232b", 0.06, 0.28), "campus-glass", `
    vec2 cell=vec2(1.12,1.38),g=q/cell,id=floor(g),f=fract(g);
    float d=min(min(f.x,1.-f.x)*cell.x,min(f.y,1.-f.y)*cell.y);
    float frame=(1.-smoothstep(.016,.032+fw,d))*min(1.,.042/fw+.22);
    // Subtle per-pane glass normal tilt so adjacent panes catch slightly distinct sky/cloud/tree reflections!
    vec3 jitter=vec3((hsHash(id+3.1)-.5)*.055,(hsHash(id+11.7)-.5)*.040,(hsHash(id+19.3)-.5)*.055);
    vec3 pn=normalize(n+jitter);
    vec3 ray=hsRay(),r=reflect(ray,pn);
    float ndv=abs(dot(pn,ray));
    float fres=.18+.72*pow(1.-ndv,2.5);
    vec3 env=cuNatureEnv(r)*hkStrength*1.08;
    // Deep recessed dark room interior with subtle venetian blind slats, floor slab line & warm ceiling light strips!
    float roomSeed=hsHash(vec2(floor(q.x/3.2),floor(hkPos.y/3.35)+7.));
    float fy=fract(hkPos.y/3.35);
    float blind=smoothstep(.45,.92,fy)*step(.42,roomSeed)*(.65+.35*sin(q.y*52.));
    float slab=1.-smoothstep(.04,.14,min(fy,1.-fy));
    vec3 inside=mix(vec3(.014,.020,.024),vec3(.095,.092,.084),blind*.48)*(1.-.65*slab);
    float lit=step(.50,hsHash(vec2(floor(q.x/3.2)*1.7,floor(hkPos.y/3.35)*3.1+2.)))*(.36+cuNight*1.45);
    inside+=vec3(.96,.80,.48)*lit*smoothstep(.58,.94,fy)*.62;
    vec3 col=mix(inside,env,fres*(1.-cuNight*.68));
    col=mix(col,vec3(.065,.072,.078)*lum0,frame*.88);
    outgoingLight=col;
  `);

  //    7b. Deep recessed dark-tinted architectural glass (Science Centre, Library slits, Lady Shaw, Sui Loong Pao)
  const darkGlass = shade(std("#101a20", 0.06, 0.28), "dark-glass", `
    vec2 cell=vec2(1.05,1.42),g=q/cell,id=floor(g),f=fract(g);
    float d=min(min(f.x,1.-f.x)*cell.x,min(f.y,1.-f.y)*cell.y);
    float frame=(1.-smoothstep(.014,.028+fw,d))*min(1.,.038/fw+.18);
    vec3 pn=normalize(n+vec3((hsHash(id+5.3)-.5)*.05,(hsHash(id+13.1)-.5)*.035,(hsHash(id+23.7)-.5)*.05));
    vec3 ray=hsRay(),r=reflect(ray,pn);
    float fres=.16+.70*pow(1.-abs(dot(pn,ray)),2.6);
    vec3 env=cuNatureEnv(r)*hkStrength*.98;
    float fy=fract(hkPos.y/3.3);
    float lit=step(.54,hsHash(vec2(floor(q.x/2.8),floor(hkPos.y/3.3)+9.)))*(.28+cuNight*1.30);
    vec3 inside=vec3(.012,.017,.021)+vec3(.94,.78,.46)*lit*smoothstep(.56,.92,fy)*.55;
    vec3 col=mix(inside,env,fres*(1.-cuNight*.68));
    outgoingLight=mix(col,vec3(.05,.058,.064),frame*.82);
  `);

  //    7b2. Warm-lit Recessed Bookstack Glazing (University Library 5/F-6/F tower — 03.jpg, 24.jpg!)
  const bookstackGlass = shade(std("#1b252b", 0.08, 0.24), "bookstack-glass", `
    vec2 cell=vec2(1.05,1.85),g=q/cell,id=floor(g),f=fract(g);
    float d=min(min(f.x,1.-f.x)*cell.x,min(f.y,1.-f.y)*cell.y);
    float frame=(1.-smoothstep(.018,.036+fw,d))*min(1.,.045/fw+.24);
    vec3 ray=hsRay(),r=reflect(ray,n);
    float fres=.14+.62*pow(1.-abs(dot(n,ray)),2.6);
    vec3 env=cuNatureEnv(r)*hkStrength*.85;
    float fy=fract((hkPos.y-22.0)/2.85);
    float baySeed=hsHash(vec2(floor(q.x/1.6),floor(hkPos.y/2.85)+4.));
    float lit=.45+.55*step(.25,baySeed);
    vec3 inside=mix(vec3(.028,.034,.038),vec3(.48,.40,.22)*lit,smoothstep(.38,.86,fy));
    inside+=vec3(.72,.58,.30)*lit*smoothstep(.70,.92,fy)*.65;
    vec3 col=mix(inside,env,fres*(1.-cuNight*.70));
    outgoingLight=mix(col,vec3(.07,.078,.084),frame*.86);
  `);

  //    7c. TRUE SEMI-TRANSPARENT SKY-REFLECTING CURTAIN-WALL GLASS (Library lobby, Li Dak Sum, Art Museum drum, ICS, SRR, Chih Hsing!)
  //        Simultaneously reflects crisp blue sky & clouds at Fresnel angles AND lets warm illuminated interiors shine through!
  const transGlass = shade(std("#243e48", 0.04, 0.26, { transparent: true, opacity: 0.42, depthWrite: false, side: T.DoubleSide }), "trans-glass", `
    vec3 ray=hsRay(),r=reflect(ray,n);
    float fres=.24+.72*pow(1.-abs(dot(n,ray)),2.3);
    vec3 env=cuNatureEnv(r)*hkStrength*1.16;
    outgoingLight=mix(vec3(.04,.07,.09),env,fres);
    diffuseColor.a=clamp(.20+.64*fres,0.20,0.84);
  `);
  //    Ultra-clear architectural lobby entrance glass so warm illuminated Library/Science/Tin Ka Ping lobbies shine cleanly through (03/22/30.jpg! F[7])
  const lobbyGlass = shade(std("#2c4650", 0.04, 0.22, { transparent: true, opacity: 0.22, depthWrite: false, side: T.DoubleSide }), "lobby-glass", `
    vec3 ray=hsRay(),r=reflect(ray,n);
    float fres=.14+.62*pow(1.-abs(dot(n,ray)),2.6);
    vec3 env=cuNatureEnv(r)*hkStrength*1.05;
    outgoingLight=mix(vec3(.06,.09,.10),env,fres);
    diffuseColor.a=clamp(.12+.44*fres,0.12,0.58);
  `);

  //    7d. ICS Iconic Reflective Warm Bronze-Brown Mullioned Glazed Upper Hall Screen (34.jpg — NOT flat gradient!)
  const bronzeGlass = shade(std("#342419", 0.06, 0.30), "bronze-glass", `
    vec2 cell=vec2(2.42,2.10),g=q/cell,id=floor(g);
    vec3 pn=normalize(n+vec3((hsHash(id+2.1)-.5)*.04,(hsHash(id+7.9)-.5)*.03,(hsHash(id+15.3)-.5)*.04));
    vec3 ray=hsRay(),r=reflect(ray,pn);
    float fres=.22+.68*pow(1.-abs(dot(pn,ray)),2.4);
    vec3 env=cuNatureEnv(r)*vec3(.96,.84,.72)*hkStrength*1.08;
    vec3 inside=vec3(.045,.030,.020)*(1.+cuNight*2.8)+vec3(.24,.16,.08)*smoothstep(.55,.92,fract(hkPos.y/2.1))*.22;
    outgoingLight=mix(inside,env,fres);
  `);

  //    7e. Pavilion of Harmony Reflective Translucent Laminated Architectural Glass Canopy (20.jpg left!)
  const canopyGlass = shade(std("#8ec6bc", 0.04, 0.22, { transparent: true, opacity: 0.58, side: T.DoubleSide }), "canopy-glass", `
    vec3 ray=hsRay(),r=reflect(ray,n);
    float fres=.28+.68*pow(1.-abs(dot(n,ray)),2.2);
    vec3 env=cuNatureEnv(r)*hkStrength*1.18;
    outgoingLight=mix(vec3(.18,.34,.32)*lum0,env,fres*.78);
    diffuseColor.a=clamp(.38+.46*fres,0.38,0.86);
  `);

  //    7f. Crisp Milky-White Frosted Translucent Classical Lamp Globes (Forum 2-globe, Sui Loong Pao 3-globe, Mall — 12.jpg, 24.jpg!)
  const clearLampGlass = shade(std("#f5f3ec", 0.14, 0.08, { transparent: true, opacity: 0.90, emissive: "#fff4d6", emissiveIntensity: 0.22 }), "lamp-glass", `
    vec3 ray=hsRay(),r=reflect(ray,n);
    float fres=pow(1.-abs(dot(n,ray)),2.0);
    vec3 env=cuNatureEnv(r)*hkStrength*.65;
    outgoingLight=mix(vec3(.84,.83,.79)*lum0+vec3(.14,.12,.08),env+.55,fres*.48);
    diffuseColor.a=clamp(.82+.16*fres,0.82,0.98);
  `);

  // 8. Ju Ming MATTE PATINATED CAST BRONZE with Deep Recessed Oxide Contrast & Chisel Gouges (Gate of Wisdom — 25.jpg, 03.jpg! #9, #41!)
  const bronzeCast = shade(std("#4c4742", 0.72, 0.26), "bronze", `
    vec3 ray=hsRay(),r=reflect(ray,n);
    float fres=pow(1.-abs(dot(n,ray)),3.0);
    // Crisp multi-scale VERTICAL & slight diagonal Ju Ming chisel-cut woodblock gouges & deep oxidized patina contrast (25.jpg, 03.jpg!)
    float gouge1=hsValue(vec2(q.x*30.+q.y*3.2,q.y*4.5));
    float gouge2=hsValue(vec2(q.x*80.-q.y*4.2,q.y*14.));
    float gouge3=hsValue(vec2(q.x*148.+q.y*6.0,q.y*28.));
    float broadCast=hsValue(vec2(q.x*1.55+3.1,q.y*1.20-1.4))*.62+hsValue(vec2(q.x*.65-2.7,q.y*.75+4.2))*.38;
    float castBand=hsValue(vec2(q.x*2.40-1.3,q.y*.95+5.2));
    float chisel=gouge1*.46+gouge2*.34+gouge3*.20;
    float facet=smoothstep(.18,.84,chisel);
    float seam=1.-smoothstep(.03,.14,abs(fract(q.x*4.4+hsValue(q*1.6)*.38)-.5));
    // Deep recessed crevice patina & dark bronze oxide shadows vs burnished cast ridges (#41!)
    vec3 darkOxide=vec3(.014,.013,.012);
    float pat=smoothstep(.20,.82,broadCast);
    vec3 matteBronze=vec3(.248,.230,.214)*(.26+1.46*pat)*(.58+.84*castBand);
    vec3 baseC=mix(darkOxide,matteBronze,.18+.80*facet)*(1.-.42*seam);
    vec3 skySheen=cuNatureEnv(r)*vec3(.80,.77,.73);
    outgoingLight=baseC*lum0*1.20+skySheen*(.048+.18*fres)*hkStrength;
    // Subtle weathered mineral patina along upper horizontal rain edges & shadowed lower crevices
    outgoingLight=mix(outgoingLight,outgoingLight*vec3(.90,.94,.87)+vec3(.018,.021,.018),smoothstep(.45,.90,n.y)*.32);
    outgoingLight*=mix(.70,1.0,smoothstep(-.65,.20,n.y));
  `);

  // 9. Architectural Metals via official HK_PROPS.street.steel
  const steelPainted = street.steel(std("#4a545a", 0.36, 0.62), { tint: [0.30, 0.34, 0.36], blur: 0.14, wave: 0.02, grain: 0.45, key: "cuhk-pavsteel" });
  // Sleek dark metallic structural steel I-beams for Pavilion of Harmony cantilevered roof (20.jpg, 18.jpg — NOT matte grey wood!)
  const pavilionSteel = street.steel(std("#2d353c", 0.22, 0.78), { tint: [0.22, 0.27, 0.31], blur: 0.09, wave: 0.015, grain: 0.40, key: "cuhk-harmsteel" });
  const stainless = street.steel(std("#bcc2c6", 0.20, 0.86), { tint: [0.74, 0.76, 0.78], blur: 0.07, wave: 0.02, grain: 0.50, key: "cuhk-rail" });
  const darkMetal = shade(std("#24292e", 0.42, 0.48), "dark-metal", `outgoingLight*=.88+.20*hsValue(q*4.);`);
  const woodDoor = shade(std("#6b462b", 0.68, 0.04), "wood-door", `outgoingLight*=.82+.32*hsValue(vec2(q.x*18.,q.y*2.2));`);

  // 10. University Mall WARM WEATHERED MEDIUM-GREY EXPOSED-AGGREGATE GRANITE + Subtle Off-White 回字紋 + Dappled Tree Shade! (Fixes #10!)
  const MALL_SHADER = `
    vec2 p=hkPos.xz;
    float sx=p.x-(${OX.toFixed(2)}),sz=p.y-(${OZ.toFixed(2)});
    float fl=max(length(fwidth(p))*.7,1e-4),close1=1.-smoothstep(.003,.016,fl);
    // Large warm weathered washed-granite slabs (~1.42 m x 1.42 m) matching 06.jpg, 07.jpg & 11.jpg!
    vec2 s=vec2(1.42,1.42),g=vec2(sx,sz-88.4)/s,id=floor(g),f=fract(g),d=min(f,1.-f)*s;
    float h=hsHash(id),h2=hsHash(id+37.);
    float joint=(1.-smoothstep(.005,.014+fl,min(d.x,d.y)))*min(1.,.018/fl+.10);
    // Rich weathered medium-dark washed granite (linear 0.088..0.138 -> ~18% deeper contrast so white 回字紋 pops! 06.jpg, 07.jpg — F[36]!)
    vec3 stone=mix(vec3(.088,.086,.081),vec3(.138,.135,.128),h*.62+h2*.38);
    stone*=.84+.28*hsValue(p*.11+5.)+.12*(hsValue(p*.58)-.5);
    float grit=(hsHash(floor(p*240.))-.5)*.38+(hsValue(p*68.)-.5)*.24;
    stone*=1.+close1*grit;
    // Subtle warm-brown rainwater & foot-traffic weathering patches across the Mall
    stone*=mix(vec3(1.),vec3(.80,.78,.72),smoothstep(.52,.86,hsValue(p*.24+14.)*.6+hsValue(p*1.05)*.4)*.36);
    stone*=1.-.42*joint;

    // Crisp weathered warm-ivory Chinese Meander (回字紋) inlaid terrazzo border bands (clear contrast like 06.jpg & 07.jpg!)
    float az=abs(sz-88.4);
    bool inMallX=sx>-165.5&&sx<63.5;
    float inLong=step(6.2,az)*step(az,8.5)*float(inMallX);
    float crossMod=abs(fract((sx+162.5)/18.0+.5)-.5)*18.0;
    float inCross=step(crossMod,0.68)*step(az,6.3)*float(inMallX);
    float inForumBand=step(abs(sx+173.5),1.15)*step(abs(sz-89.9),20.0);
    float inBand=max(max(inLong,inCross),inForumBand);
    if(inBand>.5){
      vec2 buv=inLong>.5?vec2(sx,az-6.2):inCross>.5?vec2(sz-88.4,crossMod):vec2(sz-89.9,sx+174.65);
      vec2 tile=fract(buv/vec2(1.12,1.12));
      vec2 m=abs(tile-.5)*2.;
      float outerBox=step(.70,max(m.x,m.y))*step(max(m.x,m.y),.95);
      float innerBox=step(.24,max(m.x,m.y))*step(max(m.x,m.y),.48);
      float gap1=step(tile.x,.56)*step(.44,tile.x)*step(tile.y,.28);
      float gap2=step(tile.y,.56)*step(.44,tile.y)*step(.70,tile.x);
      float keyLine=clamp(max(outerBox,innerBox)-max(gap1,gap2),0.,1.);
      vec3 ivoryTile=vec3(.44,.435,.410)*(.90+.16*hsHash(floor(buv/1.12)));
      ivoryTile*=1.+close1*grit*.26;
      ivoryTile*=1.-.28*joint;
      stone=mix(stone*0.90,ivoryTile,keyLine*.88);
    }
    // Natural dappled tree-canopy shadows cast softly over outer flanks of University Mall (11.jpg, 07.jpg!)
    float treeZone=smoothstep(4.2,11.0,az)*float(sx>-164.&&sx<54.);
    float dapple=smoothstep(.34,.72,hsValue(p*.22+vec2(3.1,1.7))*.62+hsValue(p*.85-vec2(2.4,5.1))*.38);
    stone*=1.-treeZone*dapple*.44;
    outgoingLight=stone*lum0;
  `;
  const mallPaving = shade(std("#72716b", 0.88, 0.02), "mall-paving", MALL_SHADER);

  // 11. University Forum Flamed Granite & Coursed Ashlar Stone Masonry (惠園 & Retaining Walls)
  const forumGranite = street.paving(0xa2a098, [1.45, 1.45], 0);
  const stoneAshlar = shade(std("#c5beac", 0.88, 0.02), "ashlar", `
    vec2 s=vec2(.72,.36),g=q/s;g.x+=mod(floor(g.y),2.)*.5;
    vec2 id=floor(g),r=min(fract(g),1.-fract(g))*s;
    float h=hsHash(id),j=(1.-smoothstep(.005,.014+fw,min(r.x,r.y)))*min(1.,.018/fw+.12);
    float tone=(.82+.30*h)*(.90+.18*hsValue(q*2.2))+near*.14*(hsValue(q*45.)-.5);
    float damp=1.-.24*(1.-smoothstep(0.,.65,hkPos.y-1.1));
    outgoingLight*=tone*damp*(1.-.55*j);
  `);
  // Exposed HK hillside granite retaining rock-cut slope (05.jpg north slope!)
  const cutRock = shade(std("#7a7266", 0.94, 0.02), "cut-rock", `
    float strata=hsValue(vec2(q.x*.32,hkPos.y*1.2))*.55+hsValue(vec2(q.x*1.6,hkPos.y*4.5+3.))*.45;
    float block=1.-smoothstep(.03,.12,abs(fract(hkPos.y*.9+hsValue(q*.18)*.6)-.5));
    float moss=smoothstep(.45,.82,hsValue(q*.28+7.))*smoothstep(-.1,.7,n.y);
    vec3 k=vec3(.65+.52*strata)*(1.-.32*block);
    k=mix(k,vec3(.32,.46,.24),moss*.48);
    outgoingLight*=k;
  `);

  // 12. Pavilion of Harmony NATURAL SPLIT-FACE DARK BLUESTONE / CLEFT-SLATE FLAGSTONES (01.jpg, 13.jpg, 20.jpg! #3!)
  const harmonySlate = shade(std("#606467", 0.66, 0.05), "harm-slate", `
    vec2 p=hkPos.xz,s=vec2(.84,.58),g=p/s;g.x+=mod(floor(g.y),2.)*.42;
    vec2 id=floor(g),r=min(fract(g),1.-fract(g))*s;
    float h=hsHash(id),j=(1.-smoothstep(.003,.009+fw,min(r.x,r.y)))*min(1.,.014/fw+.14);
    // Natural split-face bluestone cleavage laminations, fine quartz veins & wet rain-darkened patches (01.jpg, 20.jpg!)
    float cleft1=hsValue(p*2.8+id*3.1),cleft2=hsValue(p*11.5-id*1.7);
    float micro=near*(hsValue(p*72.)-.5)*.22;
    float wet=smoothstep(.48,.82,hsValue(p*.38+7.2));
    float tone=(.80+.30*h+.22*(cleft1-.5)+.14*(cleft2-.5)+micro)*(1.-.15*wet);
    vec3 tint=mix(vec3(.95,.97,.99),vec3(1.03,1.02,.98),hsHash(id+19.));
    outgoingLight*=tint*tone*(1.-.54*j);
  `);
  const harmonySlateDark = shade(std("#161a1e", 0.44, 0.10), "harm-slate-dark", `
    vec2 g=q/vec2(.54,.24),id=floor(g),r=min(fract(g),1.-fract(g))*vec2(.54,.24);
    float j=(1.-smoothstep(.003,.009+fw,min(r.x,r.y)))*min(1.,.012/fw+.14);
    outgoingLight*=(.74+.36*hsHash(id)+.14*(hsValue(q*9.)-.5)+near*.14*(hsValue(q*60.)-.5))*(1.-.62*j);
  `);
  const harmonyBrick = shade(std("#533d35", 0.90, 0.02), "harm-brick", `
    vec2 p=hkPos.xz,s=vec2(.24,.12),g=p/s;g.x+=mod(floor(g.y),2.)*.5;
    vec2 id=floor(g),r=min(fract(g),1.-fract(g))*s;
    float h=hsHash(id),j=(1.-smoothstep(.004,.010+fw,min(r.x,r.y)))*min(1.,.012/fw+.10);
    vec3 c=mix(vec3(.82,.78,.75),vec3(1.10,1.02,.96),h)*(.84+.24*hsValue(p*.8));
    outgoingLight*=c*(1.-.50*j);
  `);

  // 13. Pavilion of Harmony ULTRA-CALM GLASS-MIRROR INFINITY POOL fallback (atlas / mapExterior; viewer uses live planar taiOReflectiveWater!)
  const harmonyWater = shade(std("#070c0f", 0.01, 0.24), "harm-water", `
    vec2 p=hkPos.xz;
    vec3 ray=hsRay();
    // Ultra-calm glass-still mirror surface (micro-ripple < 0.0004 — ZERO coarse wavy chunks! #36!)
    float rip1=hsValue(vec2(p.x*3.5+1.7,p.y*14.0+3.1))-.5;
    vec3 wn=normalize(vec3(rip1*.0004,1.,rip1*.0008));
    vec3 ref=reflect(ray,wn);
    float ndv=abs(dot(wn,ray));
    float fres=clamp(.14+.80*pow(1.-ndv,2.5),0.14,0.92);
    vec3 horCol=vec3(.44,.52,.58);
    vec3 zenCol=vec3(.14,.30,.48);
    vec3 mir=mix(horCol,zenCol,smoothstep(.02,.46,ref.y));
    float cld=smoothstep(.48,.80,hsValue(ref.xz*vec2(1.2,2.0)/(.24+max(ref.y,.06))+vec2(1.4,3.2)));
    mir=mix(mir,vec3(.72,.76,.80),cld*.30*smoothstep(.04,.34,ref.y));
    float bx=(p.x-(${(280.69 + OX).toFixed(2)}))*.972-(p.y-(${(-143.15 + OZ).toFixed(2)}))*.233;
    float bz=(p.x-(${(280.69 + OX).toFixed(2)}))*.233+(p.y-(${(-143.15 + OZ).toFixed(2)}))*.972;
    float distTree=length(vec2((bx-0.6)*.72,(bz-1.8)*.90));
    float canopyEdge=smoothstep(5.8,2.2,distTree);
    mir=mix(mir,vec3(.012,.022,.014),canopyEdge*.88);
    vec2 tg=p/.76,tid=floor(tg),tr=min(fract(tg),1.-fract(tg))*.76;
    float tjoint=(1.-smoothstep(.004,.012+fw,min(tr.x,tr.y)))*min(1.,.020/fw+.16);
    vec3 tile=vec3(.009,.013,.013)*(.78+.38*hsHash(tid))*(1.-.72*tjoint);
    outgoingLight=mix(tile,mir*hkStrength*.86,fres)*(1.-cuNight*.55);
  `);

  // Calm Courtyard Reflection Pool Water (惠園 & ICS ponds)
  const pondWater = shade(std("#15282e", 0.05, 0.28), "pond-water", `
    vec2 p=hkPos.xz;
    vec3 ray=hsRay(),wn=normalize(vec3((hsValue(p*5.2)-.5)*.014,1.,(hsValue(p*5.8+3.)-.5)*.014));
    vec3 ref=reflect(ray,wn);
    float fres=.12+.72*pow(1.-abs(dot(wn,ray)),2.8);
    vec3 sky=cuNatureEnv(ref);
    vec3 bed=vec3(.018,.046,.048)*(.80+.34*hsValue(p*1.6));
    outgoingLight=mix(bed,sky*hkStrength*.72,fres)*(1.-cuNight*.55);
  `);

  // 14. SCULPTED RELIEF BRONZE/GOLD-AND-PLUM CUHK SCIENCE CENTRE PHOENIX CREST (04.jpg, 27.jpg! #4!)
  //     Muted patinated antique brass-gold & architectural bronze-plum relief shading + razor-sharp Kaiti TC 「博文約禮」!
  const texCrest = hk.canvas(1024, 1024, (c, w, h) => {
    c.clearRect(0, 0, w, h);
    const shieldPath = () => {
      c.beginPath();
      c.moveTo(222, 56); c.lineTo(802, 56); c.lineTo(802, 412);
      c.quadraticCurveTo(802, 688, 512, 764);
      c.quadraticCurveTo(222, 688, 222, 412);
      c.closePath();
    };
    // Subtle cast drop-shadow behind sculpted architectural crest relief
    c.save();
    c.shadowColor = "rgba(22,18,16,0.48)"; c.shadowBlur = 18; c.shadowOffsetX = 6; c.shadowOffsetY = 10;
    c.fillStyle = "#5c4a38"; shieldPath(); c.fill();
    c.restore();

    c.save();
    shieldPath();
    c.clip();
    // Weathered architectural antique brass-gold left / muted bronze-plum right (realistic patinated relief, NOT neon cartoon!)
    const gGold = c.createLinearGradient(222, 56, 512, 764);
    gGold.addColorStop(0, "#d4b56a"); gGold.addColorStop(0.5, "#bfa055"); gGold.addColorStop(1, "#9a7e3c");
    c.fillStyle = gGold; c.fillRect(222, 56, 290, 720);
    const gPlum = c.createLinearGradient(512, 56, 802, 764);
    gPlum.addColorStop(0, "#5e3d6c"); gPlum.addColorStop(0.5, "#4b2e58"); gPlum.addColorStop(1, "#382144");
    c.fillStyle = gPlum; c.fillRect(512, 56, 290, 720);
    const drawRampantPhoenix = (fill, stroke, side) => {
      c.save();
      c.beginPath(); c.rect(side < 0 ? 222 : 512, 56, 290, 720); c.clip();
      c.shadowColor = "rgba(18,14,12,0.45)"; c.shadowBlur = 8; c.shadowOffsetX = 4; c.shadowOffsetY = 5;
      c.fillStyle = fill; c.strokeStyle = stroke; c.lineWidth = 7; c.lineCap = "round"; c.lineJoin = "round";
      c.beginPath();
      c.moveTo(512, 530);
      c.bezierCurveTo(430, 500, 410, 395, 455, 315);
      c.bezierCurveTo(485, 260, 462, 200, 430, 175);
      c.bezierCurveTo(475, 145, 530, 170, 545, 225);
      c.bezierCurveTo(568, 305, 596, 400, 578, 500);
      c.bezierCurveTo(562, 565, 535, 565, 512, 530);
      c.closePath(); c.fill(); c.stroke();
      c.beginPath(); c.moveTo(432, 175); c.lineTo(378, 192); c.lineTo(426, 212); c.closePath(); c.fill();
      for (let k = 0; k < 3; k++) {
        c.beginPath();
        c.moveTo(468 + k * 14, 162);
        c.quadraticCurveTo(525 + k * 24, 108 + k * 14, 595 + k * 18, 92 + k * 22);
        c.lineWidth = 14; c.strokeStyle = fill; c.stroke();
      }
      for (let i = 0; i < 7; i++) {
        const y0 = 265 + i * 34;
        const xTip = 772 - i * 16;
        const yTip = 104 + i * 54;
        c.beginPath();
        c.moveTo(532, y0);
        c.quadraticCurveTo(648, y0 - 70 + i * 8, xTip, yTip);
        c.quadraticCurveTo(656, y0 - 16 + i * 8, 542, y0 + 24);
        c.closePath(); c.fill(); c.stroke();
      }
      for (let i = 0; i < 5; i++) {
        const y0 = 285 + i * 32;
        const xTip = 258 + i * 18;
        const yTip = 140 + i * 58;
        c.beginPath();
        c.moveTo(452, y0);
        c.quadraticCurveTo(352, y0 - 52 + i * 10, xTip, yTip);
        c.quadraticCurveTo(348, y0 - 6 + i * 10, 444, y0 + 24);
        c.closePath(); c.fill(); c.stroke();
      }
      c.lineWidth = 14; c.strokeStyle = fill;
      c.beginPath(); c.moveTo(465, 515); c.lineTo(385, 565); c.lineTo(352, 542); c.stroke();
      c.beginPath(); c.moveTo(385, 565); c.lineTo(358, 594); c.stroke();
      c.beginPath(); c.moveTo(548, 515); c.lineTo(632, 575); c.lineTo(665, 552); c.stroke();
      for (let t = -2; t <= 2; t++) {
        c.beginPath();
        c.moveTo(512 + t * 14, 535);
        c.bezierCurveTo(512 + t * 65, 610, 512 + t * 88, 668, 512 + t * 44, 738 - Math.abs(t) * 18);
        c.lineWidth = 16; c.strokeStyle = fill; c.stroke();
      }
      c.fillStyle = stroke;
      c.beginPath(); c.arc(452, 184, 9, 0, Math.PI * 2); c.fill();
      c.restore();
    };
    drawRampantPhoenix("#4b2e58", "#c8a75a", -1);
    drawRampantPhoenix("#cfb062", "#432850", 1);
    c.restore();
    // Sculpted bronze bevel rim around shield
    c.strokeStyle = "#5c4a38"; c.lineWidth = 18;
    shieldPath(); c.stroke();
    c.strokeStyle = "#d9c286"; c.lineWidth = 5;
    shieldPath(); c.stroke();

    // Sculpted undulating folded antique-gold motto scroll (04.jpg!)
    const gScroll = c.createLinearGradient(0, 740, 0, 965);
    gScroll.addColorStop(0, "#d6ba72"); gScroll.addColorStop(0.5, "#bfa056"); gScroll.addColorStop(1, "#9a7d3d");
    c.save();
    c.shadowColor = "rgba(20,16,14,0.45)"; c.shadowBlur = 14; c.shadowOffsetX = 4; c.shadowOffsetY = 8;
    c.fillStyle = gScroll; c.strokeStyle = "#4c382e"; c.lineWidth = 12;
    c.beginPath();
    c.moveTo(62, 838);
    c.bezierCurveTo(210, 882, 330, 744, 512, 744);
    c.bezierCurveTo(694, 744, 814, 882, 962, 838);
    c.lineTo(932, 948);
    c.bezierCurveTo(800, 984, 678, 854, 512, 854);
    c.bezierCurveTo(346, 854, 224, 984, 92, 948);
    c.closePath(); c.fill(); c.stroke();
    c.restore();

    // Crisp readable calligraphic 「博文約禮」 in deep bronze-plum using bundled Kaiti TC (04.jpg!)
    c.fillStyle = "#331b46";
    c.font = '700 84px "Kaiti TC", "Noto Serif TC", serif';
    c.textAlign = "center"; c.textBaseline = "middle";
    const mottoChars = [
      ["博", 215, 892, 0.14], ["文", 412, 810, -0.10],
      ["約", 612, 810, 0.10], ["禮", 809, 892, -0.14],
    ];
    for (const [ch, gx, gy, rot] of mottoChars) {
      c.save(); c.translate(gx, gy); c.rotate(rot);
      c.fillText(ch, 0, 2);
      c.restore();
    }
  });
  const campusCrest = std("#ffffff", 0.44, 0.34, { map: texCrest, transparent: true, alphaTest: 0.15 });

  // 14b. Art Museum Exhibition Banner Artwork (3 detailed procedural museum posters replacing solid blocks — 10.jpg! #14!)
  const makeMuseumPoster = (bg, accent1, accent2, mode) => {
    const tex = hk.canvas(256, 384, (c, w, h) => {
      c.fillStyle = bg; c.fillRect(0, 0, w, h);
      // Warm museum gallery paper grain & framing border
      c.strokeStyle = "rgba(40,36,32,0.28)"; c.lineWidth = 6; c.strokeRect(10, 10, w - 20, h - 20);
      if (mode === 0) {
        // Ink landscape scroll motif (muted misty mountain peaks & river)
        c.fillStyle = accent1;
        c.beginPath(); c.moveTo(16, 260); c.quadraticCurveTo(84, 150, 148, 225); c.quadraticCurveTo(205, 130, 240, 260); c.lineTo(240, 315); c.lineTo(16, 315); c.closePath(); c.fill();
        c.fillStyle = accent2;
        c.beginPath(); c.moveTo(16, 290); c.quadraticCurveTo(110, 210, 240, 285); c.lineTo(240, 330); c.lineTo(16, 330); c.closePath(); c.fill();
        c.fillStyle = "#9c3228"; c.fillRect(194, 52, 22, 22); // red artist seal chop
      } else if (mode === 1) {
        // Ancient bronze vessel / ceramic exhibition poster
        c.fillStyle = accent1; c.beginPath(); c.ellipse(128, 200, 62, 76, 0, 0, Math.PI * 2); c.fill();
        c.fillStyle = accent2; c.fillRect(88, 108, 80, 26); c.fillRect(94, 264, 68, 22);
        c.strokeStyle = "#d9c8a4"; c.lineWidth = 4; c.beginPath(); c.moveTo(76, 195); c.lineTo(180, 195); c.moveTo(78, 215); c.lineTo(178, 215); c.stroke();
      } else {
        // Celadon jade & calligraphy banner motif
        c.fillStyle = accent1; c.beginPath(); c.arc(128, 178, 66, 0, Math.PI * 2); c.fill();
        c.fillStyle = bg; c.beginPath(); c.arc(128, 178, 24, 0, Math.PI * 2); c.fill();
        c.fillStyle = accent2; c.fillRect(40, 286, 176, 12); c.fillRect(62, 312, 132, 8);
      }
      // Subtle abstract banner header bars (no unverified text!)
      c.fillStyle = "rgba(42,36,30,0.42)"; c.fillRect(36, 40, 118, 10); c.fillRect(36, 58, 84, 7);
    });
    return std("#ffffff", 0.72, 0.04, { map: tex });
  };
  const artPosters = [
    makeMuseumPoster("#d9cdb8", "#6d6052", "#9e886c", 0),
    makeMuseumPoster("#cfc0a8", "#5b483a", "#856a4e", 1),
    makeMuseumPoster("#c6cfc5", "#5a7c70", "#7c6b54", 2),
  ];

  // 15. Ancient Deeply-Fissured Banyan Bark & Natural Subtropical Campus Lawn (#3!)
  const banyanBark = shade(std("#3b3127", 0.96, 0.0), "banyan-bark", `
    float furrow1=hsValue(vec2(q.x*26.,q.y*2.8)),furrow2=hsValue(vec2(q.x*64.,q.y*7.5+3.));
    float crack=1.-smoothstep(.08,.28,abs(fract(q.x*9.5+hsValue(q*2.2)*.6)-.5));
    float lichen=smoothstep(.60,.86,hsValue(q*2.1+11.));
    float moss=smoothstep(.28,.85,n.y)*smoothstep(.34,.74,hsValue(q*3.6+4.));
    vec3 c=mix(vec3(.42,.38,.34),vec3(1.08,1.00,.88),furrow1*.58+furrow2*.42)*(1.-.52*crack);
    c=mix(c,vec3(.78,.80,.72),lichen*.32);
    c=mix(c,vec3(.28,.44,.20),moss*.62);
    outgoingLight*=c;
  `);
  const campusLawn = shade(std("#334c26", 0.95, 0.0), "lawn", `
    vec2 p=hkPos.xz;
    float m=hsValue(p*.16)*.45+hsValue(p*.85+3.)*.35+near*hsValue(p*16.)*.20;
    float dry=smoothstep(.58,.86,hsValue(p*.24+11.));
    vec3 c=mix(vec3(.70,.74,.62),vec3(1.12,1.08,.82),m);
    c=mix(c,vec3(.84,.78,.58),dry*.28);
    outgoingLight*=c;
  `);

  // 16. Interior dark lobby walls + warm amber glowing ceiling strips (so transparent lobbies show REAL warm depth, NOT pale grey!)
  const interiorFloor = shade(std("#58524a", 0.88, 0.02), "int-floor", `outgoingLight*=.88+.20*hsValue(q*1.2);`);
  const interiorWall = shade(std("#3a3228", 0.88, 0.02, { emissive: "#7a5422", emissiveIntensity: 0.45 }), "int-wall", `outgoingLight*=.88+.18*hsValue(q*.9);`);
  // Rich warm golden-amber illuminated architectural lobby interior (Library, Science Centre — 03/22/24.jpg! F[7])
  // Uses warm ochre-amber tone with vertical architectural panelling & warm upper ceiling glow so ACES never washes it out to flat white!
  const lobbyWall = shade(std("#b6905c", 0.78, 0.02, { emissive: "#e89a34", emissiveIntensity: 0.64 }), "lobby-wall", `
    float panel=1.-.14*(1.-smoothstep(.015,.04+fw,abs(fract(q.x/1.8)-.5)*1.8));
    float grad=mix(.78,1.22,smoothstep(.15,.88,fract(hkPos.y/4.8)));
    outgoingLight*=vec3(1.04,.94,.76)*panel*grad*(.92+.14*hsValue(q*1.2));
  `);
  const interiorDark = shade(std("#181614", 0.92, 0.02), "int-dark", `outgoingLight*=.85+.20*hsValue(q*1.4);`);
  const interiorBook = shade(std("#5a422e", 0.86, 0.04), "int-book", `outgoingLight*=.80+.34*hsValue(vec2(q.x*16.,q.y*3.2));`);
  const matGlowWarm = new T.MeshBasicMaterial({ color: "#ffd884", toneMapped: false });
  const matGlowSoft = shade(std("#ffe2a0", 0.60, 0.0, { emissive: "#f2b852", emissiveIntensity: 1.05 }), "int-ceil", `outgoingLight*=.92+.14*hsValue(q*2.2);`);
  const matGlowCool = new T.MeshBasicMaterial({ color: "#d8ebff", toneMapped: false });
  const matDarkEarth = shade(std("#23221a", 0.96, 0.0), "dark-earth", `outgoingLight*=.72+.46*hsValue(hkPos.xz*8.);`);
  const waterJet = std("#dbeff2", 0.14, 0.05, { transparent: true, opacity: 0.62 });

  return {
    street, night, shade, std, DECL, HOLD,
    ribbedConcLight, ribbedConcWhite, ribbedConcCool, ribbedConcMid, ribbedConcDark,
    castConcWhite, castConcLight, castConcCool, castConcMid, castConcDark, scienceEave, waterTowerConc,
    stuccoWhite, stuccoPanelV, stuccoPanelH, stuccoCream, stuccoOchre, stuccoSlate, stuccoDarkBlue, stuccoTerracotta,
    corrugatedMetal, roofSlab, chevronConc,
    campusGlass, darkGlass, bookstackGlass, transGlass, lobbyGlass, bronzeGlass, canopyGlass, clearLampGlass,
    bronzeCast, steelPainted, pavilionSteel, stainless, darkMetal, woodDoor,
    mallPaving, forumGranite, stoneAshlar, cutRock,
    harmonySlate, harmonySlateDark, harmonyBrick,
    harmonyWater, pondWater, campusCrest, artPosters, banyanBark, campusLawn,
    interiorFloor, interiorWall, lobbyWall, interiorDark, interiorBook,
    matGlowWarm, matGlowSoft, matGlowCool, matDarkEarth, waterJet,
  };
};
