// Temple Street close-tier procedural finishes, HK_PROPS.cladding (Doubleset light grey-white tiles),
// HK_PROPS.weather (authentic ledge water runs, plaster peel, mould, dust & shop-recess dusk shade),
// HK_PROPS.rooms (3D parallax interiors behind upper windows), HK_PROPS.street brushed steel,
// and full-width Jordan Road concrete carriageway fading smoothly outward!
window.templeStreetMaterials=(kit,ctx)=>{
  const {T,hk,ground}=kit;
  const {
    archRed,archRedDark,roofJade,roofWhite,plinthStone,plaqueBlack,bronzeCarve,friezeIvory,
    siu1fPink,siuPink,siuGrey,siuPale,siuTrim,doublesetWall,doublesetTeal,plantGrey,
    tongWeathered,tongPink,tongMint,tong226,tongEastGreen,darkConcrete,roofDeck,roofPent,
    roofGreenPent,darkSteel,aluFrame,galvSteel,rustySteel,acWhite,shopBrightWall,shopFloor,
    winGlass,officeGlass,greenGlass,redBrick,walkBrick,jordanConc,kerbGrey,laneConc,
    stallBurgundy,stainless,lanternPurple,lanternGold,lanternRed,atlas
  }=ctx;

  const street=window.HK_PROPS.street({hk,detail:atlas?"mapExterior":"viewer"});
  const clad=window.HK_PROPS.cladding({hk,across:16,roofs:36,seed:"temple-street"});
  const aged=window.HK_PROPS.weather({hk,ground:0,seed:2025});
  const rooms=window.HK_PROPS.rooms({hk,seed:"temple-street"});
  const night={value:0};

  // Shared fast hash & smooth value noise in GLSL
  const NOISE=`
    uniform float tsNight;
    float tsH(vec2 p){vec3 a=fract(p.xyx*vec3(.1031,.103,.0973));a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
    float tsV(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
      return mix(mix(tsH(i),tsH(i+vec2(1.,0.)),f.x),mix(tsH(i+vec2(0.,1.)),tsH(i+vec2(1.,1.)),f.x),f.y);}
    float tsFw(vec2 p){return max(length(fwidth(p)),1e-4);}
    float tsLine(float d,float w,float fw){return (1.-smoothstep(w*.5,w*.5+fw,d))*min(1.,w/fw+.08);}
  `;
  const HOLD=`float lum0=dot(outgoingLight,vec3(.30,.55,.15))/max(dot(diffuseColor.rgb,vec3(.30,.55,.15)),.01);`;
  const shade=(m,key,body,extra="")=>hk.shader(m,"ts-"+key,body,{tsNight:night},NOISE+extra);

  // --------------------------------------------------------------------------
  // 1. ARCHWAY FINISHES (Muted wine-red pillars, dusty greyish-dark jade tiles, HK_PROPS.weather)
  // --------------------------------------------------------------------------
  shade(roofJade,"jade-glaze",`
    vec2 q=vec2(hkPos.x*5.2,hkPos.z*5.2+hkPos.y*3.4);
    float kiln=(tsV(q*1.8)-.5)*.22+(tsV(q*10.5)-.5)*.12;
    float course=sin(hkPos.z*20.+hkPos.y*14.)*.06;
    float rib=sin(hkPos.x*28.)*.11;
    float edgeAO=smoothstep(.10,.45,fract(hkPos.y*2.6));
    outgoingLight*=(1.04+kiln+rib+course)*(.90+.14*edgeAO);
  `);
  aged(roofJade,"tile",{broad:.18,top:.54,grain:.08});

  shade(archRed,"lacquer-aged",`
    vec2 q=vec2(hkPos.x+hkPos.z,hkPos.y);float fw=tsFw(q),near=1.-smoothstep(.003,.024,fw);
    float fade=(tsV(vec2(q.x*3.2,q.y*1.2))-.5)*.18+(tsV(q*11.)-.5)*.08*near;
    float patchS=smoothstep(.52,.82,tsV(vec2(q.x*1.6,q.y*0.8)+4.2))*.12;
    float baseDirt=exp(-max(hkPos.y-.92,0.)*2.2)*.16;
    outgoingLight*=(1.04+fade-patchS-baseDirt);
  `);
  aged(archRed,"paint",{broad:.14,patch:.10,runs:.38,foot:.40,top:.26});
  aged(archRedDark,"paint",{broad:.12,runs:.34,foot:.34,top:.25});
  aged(roofWhite,"plaster",{broad:.10,runs:.36,mould:.12,foot:.08});
  aged(plinthStone,"stone",{broad:.12,runs:.52,foot:.62,top:.38,salt:.06});

  shade(plaqueBlack,"plaque-slate",`outgoingLight*=.94+.10*tsV(hkPos.xy*12.);`);
  shade(bronzeCarve,"bronze-carve",`outgoingLight*=.90+.18*tsV(hkPos.xy*10.+hkPos.z*6.);`);
  shade(friezeIvory,"frieze-ivory",`outgoingLight*=.94+.10*tsV(hkPos.xy*8.);`);

  // Crisp 18-rib vertical silk texture & dark bronze cap rings mapped via lantern.py's seamless meridian UV!
  function makeLanternSilkTex(lightHex,midHex,ribHex){
    const c=document.createElement("canvas");
    c.width=128;c.height=128;
    const g=c.getContext("2d");
    // Horizontal X = u_rib (0 = deep recessed bamboo rib valley, 1 = convex stretched silk pleat crest!)
    const grd=g.createLinearGradient(0,0,128,0);
    grd.addColorStop(0.00,ribHex);
    grd.addColorStop(0.18,midHex);
    grd.addColorStop(0.65,lightHex);
    grd.addColorStop(1.00,lightHex);
    g.fillStyle=grd;g.fillRect(0,0,128,128);
    // Subtle silk horizontal weave threads & gentle vertical shading toward poles
    for(let y=0;y<128;y+=4){
      g.fillStyle=y%8===0?"rgba(255,255,255,0.05)":"rgba(0,0,0,0.06)";
      g.fillRect(0,y,128,2);
    }
    const vg=g.createLinearGradient(0,0,0,128);
    vg.addColorStop(0.00,"rgba(0,0,0,0.34)");
    vg.addColorStop(0.16,"rgba(0,0,0,0.04)");
    vg.addColorStop(0.50,"rgba(255,255,255,0.10)");
    vg.addColorStop(0.84,"rgba(0,0,0,0.04)");
    vg.addColorStop(1.00,"rgba(0,0,0,0.34)");
    g.fillStyle=vg;g.fillRect(0,0,128,128);
    // Dark antique bronze/black top & bottom collar caps (V < 0.08 or V > 0.86 -> matches 01.jpg & 47.jpg!)
    g.fillStyle="#241e1a";g.fillRect(0,0,128,18);g.fillRect(0,116,128,12);
    g.fillStyle="#9c7e42";g.fillRect(0,18,128,3);g.fillRect(0,113,128,3);
    const tex=new T.CanvasTexture(c);
    tex.colorSpace=T.SRGBColorSpace;
    tex.wrapS=T.ClampToEdgeWrapping;tex.wrapT=T.ClampToEdgeWrapping;
    return tex;
  }
  const lanTexSpecs=[
    [lanternPurple,"lan-pur","#9b76c2","#6e4b96","#34204c"],
    [lanternGold,  "lan-gld","#f0c868","#cca03e","#6c4e18"],
    [lanternRed,   "lan-red","#de6a60","#b83f38","#5a1c18"],
  ];
  for(const [lm,key,hi,mid,rib] of lanTexSpecs){
    const t=makeLanternSilkTex(hi,mid,rib);
    lm.color.setHex(0xffffff);
    lm.map=t;
    lm.emissiveMap=t;
    lm.needsUpdate=true;
    shade(lm,key,`
      float glowCore=smoothstep(.24,0.,abs(fract(hkPos.y*2.2)-.5));
      outgoingLight*=1.+tsNight*.42*glowCore;
    `);
  }

  // --------------------------------------------------------------------------
  // 2. UPPER BUILDING GLAZING: HK_PROPS.rooms + HK_PROPS.cladding.glass (dark slate Doubleset!)
  // --------------------------------------------------------------------------
  rooms(officeGlass,"office",{
    lit:.16,mirror:.14,depth:6.5,cell:[2.6,2.9],
    glass:[.24,.30,.34],wall:[.32,.34,.36],floor:[.16,.18,.20],power:.16
  });
  clad.glass(officeGlass,{sky:"#788d98",town:"#243038",pane:[1.65,1.65],mirror:.42,tilt:.35,bow:.55});
  rooms(winGlass,"home",{
    lit:.16,mirror:.24,depth:3.8,cell:[2.4,2.8],
    glass:[.82,.88,.88],wall:[.70,.68,.62],power:.26
  });
  rooms(greenGlass,"home",{
    lit:.14,mirror:.22,depth:3.6,cell:[2.2,2.6],
    glass:[.54,.84,.72],wall:[.66,.66,.62],power:.24
  });

  // --------------------------------------------------------------------------
  // 3. FLANKING BUILDINGS: HK_PROPS.cladding (Doubleset light grey-white tiles!)
  //    + HK_PROPS.weather (authentic ledge water streaks, patches, peel & mould!)
  // --------------------------------------------------------------------------
  // 3a. Doubleset Commercial Centre (04.jpg left!): light greyish-white small vertical tiles + heavy runs, patches & mould!
  clad.tile(doublesetWall,{
    color:"#b4b0a7",grout:"#56524a",size:[48,112],joint:5.5,
    vary:.13,patches:.34,patch:"#d0ccc2",second:"#9a968c",share:.32,gloss:.10
  });
  aged(doublesetWall,"plaster",{
    broad:.24,patch:.38,grain:.08,runs:1.0,foot:.54,top:.48,mould:.56,salt:.08
  });

  // 3b. Doubleset Twin Teal-Blue Tiled Columns (04.jpg — weathered dusty muted teal with grime runs & repaired patches!)
  clad.tile(doublesetTeal,{
    color:"#547c86",grout:"#304850",size:[92,140],joint:6,
    vary:.12,patches:.26,patch:"#6d929c",second:"#456a74",share:.26,gloss:.14
  });
  aged(doublesetTeal,"plaster",{
    broad:.20,patch:.28,runs:.88,foot:.44,mould:.36
  });

  // 3c. Siu Hing 1/F dusty-pink peeling stucco + rust drips beneath green windows (04.jpg right!)
  shade(siu1fPink,"siu1f-rust",`
    vec2 q=vec2(hkPos.x+hkPos.z,hkPos.y);
    float rx=tsV(vec2(q.x*3.4,1.4))*.58+tsV(vec2(q.x*14.,hkPos.y*.55))*.42;
    float rust=smoothstep(.46,.72,rx)*smoothstep(4.40,5.05,hkPos.y)*smoothstep(6.25,5.40,hkPos.y);
    float rustSpot=exp(-pow((hkPos.x-11.6)*.85,2.))*smoothstep(4.35,5.15,hkPos.y)*smoothstep(6.10,5.30,hkPos.y)*(.62+.38*tsV(q*11.));
    ${HOLD}
    vec3 c=mix(diffuseColor.rgb,vec3(.38,.17,.06)*(.78+.34*tsV(q*10.)),clamp(rust*.76+rustSpot*.88,0.,.92));
    outgoingLight=c*lum0;
  `);
  aged(siu1fPink,"plaster",{
    broad:.18,patch:.24,runs:.96,mould:.28,foot:.30,peel:.44,under:"#8a857c"
  });

  // 3d. Siu Hing upper alternating dusty-pink, cool grey & pale bands + eyebrow trim
  aged(siuPink,"plaster",{broad:.16,patch:.20,runs:.88,mould:.26,foot:.22});
  aged(siuGrey,"plaster",{broad:.16,patch:.18,runs:.90,mould:.28,foot:.22});
  aged(siuPale,"plaster",{broad:.16,patch:.20,runs:.92,mould:.26,foot:.36});
  aged(siuTrim,"concrete",{broad:.14,patch:.12,runs:.78,mould:.24,top:.58});

  // 3e. Varied Kowloon Tong Lau stucco & plaster weathering (227, 225, 223, 221, 228, 226)
  aged(plantGrey,"plaster",{broad:.18,patch:.22,runs:.90,mould:.30,foot:.40});
  aged(tongWeathered,"plaster",{broad:.22,patch:.26,runs:.96,mould:.40,peel:.24,under:"#68625a",foot:.45});
  aged(tongPink,"plaster",{broad:.20,patch:.24,runs:.92,mould:.34,peel:.20,under:"#887c74",foot:.42});
  aged(tongMint,"plaster",{broad:.18,patch:.22,runs:.88,mould:.30,peel:.16,under:"#7d867e",foot:.40});
  aged(tong226,"plaster",{broad:.20,patch:.24,runs:.92,mould:.34,foot:.42});
  aged(tongEastGreen,"plaster",{broad:.18,patch:.22,runs:.88,mould:.30,foot:.40});
  aged(darkConcrete,"concrete",{broad:.16,runs:.72,mould:.26,foot:.42,top:.52});
  aged(roofPent,"concrete",{broad:.16,patch:.16,runs:.78,mould:.32,top:.62});
  aged(roofGreenPent,"plaster",{broad:.16,patch:.14,runs:.74,mould:.28,top:.58});

  // 3f. Rooftop tar/concrete weathering, metallic parts & shaded shop interiors
  shade(roofDeck,"roof-deck",`
    vec2 q=hkPos.xz;float a=tsV(q*.45),b=tsV(q*2.6),puddle=smoothstep(.58,.82,tsV(q*.28+4.));
    vec2 j=abs(fract(q/2.4)-.5)*2.4;float seam=tsLine(min(j.x,j.y),.018,tsFw(q));
    outgoingLight*=(.82+.28*a+.10*(b-.5))*(1.-.22*puddle)*(1.-.28*seam);
  `);
  aged(roofDeck,"concrete",{broad:.16,top:.68,mould:.34,runs:0,foot:0});

  shade(stallBurgundy,"stall-roof",`
    vec2 q=hkPos.xz;float wear=tsV(q*3.2)*.14+tsV(q*14.)*.06;
    outgoingLight*=.90+wear;
  `);
  shade(darkSteel,"dark-steel",`outgoingLight*=.88+.18*tsV(hkPos.xy*5.+hkPos.z*3.);`);
  shade(aluFrame,"alu-frame",`outgoingLight*=.92+.14*tsV(hkPos.xy*7.+hkPos.z*4.);`);
  shade(galvSteel,"galv-steel",`outgoingLight*=.88+.22*tsV(hkPos.xy*6.+hkPos.z*6.);`);
  shade(rustySteel,"rusty-steel",`
    vec2 q=hkPos.xy+hkPos.z*.7;float r=smoothstep(.42,.78,tsV(q*3.5)*.6+tsV(q*11.)*.4);
    outgoingLight*=mix(vec3(1.),vec3(.78,.52,.36),r*.65)*(.88+.22*tsV(q*8.));
  `);
  shade(acWhite,"ac-casing",`
    vec2 q=vec2(hkPos.x+hkPos.z,hkPos.y);
    float grime=smoothstep(.45,.82,tsV(q*4.2));
    outgoingLight*=.96-.24*grime;
  `);

  // Shop interior walls & checkered floor: realistic covered-recess dusk shade via HK_PROPS.weather "shade"!
  shade(shopBrightWall,"shop-wall-b",`outgoingLight*=.92+.10*tsV(hkPos.xy*3.+hkPos.z*2.);`);
  aged(shopBrightWall,"shade");
  shade(shopFloor,"shop-floor",`
    vec2 q=hkPos.xz/0.38,f=fract(q),d=min(f,1.-f)*0.38;
    float chk=mod(floor(q.x)+floor(q.y),2.);
    outgoingLight*=(.72+.36*chk)*(1.-.30*tsLine(min(d.x,d.y),.006,tsFw(hkPos.xz)));
  `);
  aged(shopFloor,"shade");

  shade(laneConc,"lane-conc",`
    vec2 w=hkPos.xz;float fw=tsFw(w);
    vec2 j=abs(fract(w/2.2)-.5)*2.2;
    float seam=tsLine(min(j.x,j.y),.014,fw);
    outgoingLight*=(.84+.22*tsV(w*.7)+.08*tsV(w*5.))*(1.-.28*seam);
  `);
  aged(laneConc,"concrete",{broad:.12,top:.45,runs:0,foot:0});

  shade(kerbGrey,"kerb-granite",`
    vec2 q=hkPos.xz;float fw=tsFw(q),near=1.-smoothstep(.003,.02,fw);
    float j=abs(fract((q.x+q.y)/.90)-.5)*.90;
    float dirt=exp(-max(hkPos.y+.02,0.)*6.)*.26;
    outgoingLight*=(.82+.18*tsH(vec2(floor((q.x+q.y)/.90),2.))+.12*near*(tsH(floor(q*140.))-.5))*(1.-.42*tsLine(.45-j,.012,fw))-dirt*.2;
  `);
  // Darker brushed kitchen stainless steel for food stall counters & hoods via HK_PROPS.street!
  street.steel(stainless,{tint:[0.45,0.47,0.49],blur:0.12,wave:0.04,grain:0.65,key:"ts-stall-steel"});

  // --------------------------------------------------------------------------
  // 4. WEATHERED HERRINGBONE BRICK CARRIAGEWAY, TERRACOTTA SIDEWALK & FULL
  //    JORDAN ROAD CONCRETE CARRIAGEWAY WITH EXPANSION JOINTS, PATCHES & FADE!
  // --------------------------------------------------------------------------
  const HERRINGBONE_BODY=`
    vec2 w=hkPos.xz;float fw=tsFw(w),near=1.-smoothstep(.004,.032,fw);
    vec2 u=w/0.105;vec2 cell=floor(u),fl=fract(u);
    float diag=floor(cell.x+cell.y);
    float vert=mod(diag,2.);
    vec2 bid,bf;
    if(vert<.5){
      float half0=mod(cell.x-cell.y,4.)<2.?0.:1.;
      bid=vec2(cell.x-half0*.5,cell.y);
      bf=vec2((fl.x+half0)*.5,fl.y);
    }else{
      float half0=mod(cell.y-cell.x+1.,4.)<2.?0.:1.;
      bid=vec2(cell.x,cell.y-half0*.5);
      bf=vec2(fl.x,(fl.y+half0)*.5);
    }
    vec2 d=min(bf,1.-bf)*vec2(vert<.5?.21:.105,vert<.5?.105:.21);
    float h=tsH(floor(bid*2.+3.7));
    float grout=tsLine(min(d.x,d.y),.008,fw);
    vec3 b0=vec3(.135,.082,.070),b1=vec3(.195,.102,.080),b2=vec3(.112,.092,.082);
    vec3 c=mix(mix(b0,b1,h),b2,smoothstep(.35,.78,tsV(w*.35+11.)));
    c=mix(c,c*vec3(1.18,.94,.88),step(.91,tsH(floor(w/vec2(2.4,2.0))+13.))*.75);
    c*=1.+near*(.24*(tsV(w*85.)-.5)+.14*(tsH(floor(w*260.))-.5));
    c=mix(c,vec3(.048,.044,.042),grout*.82);
    float stallZone=smoothstep(-3.0,-6.0,w.y)*smoothstep(1.2,2.8,abs(w.x+0.92));
    float oil=smoothstep(.46,.82,tsV(w*vec2(.75,.55)+4.2)*.6+tsV(w*2.6+9.)*.4);
    float gutter=exp(-min(abs(w.x+5.12),abs(w.x-3.54))*4.5);
    c*=1.-(.30*oil*(.45+.55*stallZone)+.28*gutter);
    float gum=step(.984,tsH(floor(w*6.5)))*(1.-smoothstep(.018,.042,length(fract(w*6.5)-.5)/6.5))*near;
    c=mix(c,vec3(.24,.23,.22),gum*.55);
    ${HOLD}
    outgoingLight=c*lum0*1.32;
    if(tsNight>.5)outgoingLight+=c*vec3(1.15,.82,.50)*.34;
  `;

  const SIDEWALK_BODY=`
    vec2 w=hkPos.xz;float fw=tsFw(w),near=1.-smoothstep(.004,.030,fw);
    vec2 S=vec2(.21,.105),g=w/S;float row=floor(g.y);g.x+=mod(row,2.)*.5;
    vec2 id=vec2(floor(g.x),row),f=fract(g),d=min(f,1.-f)*S;
    float h=tsH(id+7.1),grout=tsLine(min(d.x,d.y),.007,fw);
    vec3 c=mix(vec3(.155,.096,.082),vec3(.215,.118,.094),h)*(.84+.30*tsV(w*.5+5.));
    c=mix(c,vec3(.125,.104,.094),smoothstep(.4,.8,tsV(w*.4+19.))*.55);
    c*=1.+near*(.22*(tsV(w*80.)-.5)+.12*(tsH(floor(w*240.))-.5));
    c=mix(c,vec3(.052,.048,.045),grout*.78);
    float stain=smoothstep(.48,.82,tsV(w*1.1+3.)*.6+tsV(w*3.4+8.)*.4);
    c*=1.-.34*stain;
    float gum=step(.982,tsH(floor(w*6.0)))*(1.-smoothstep(.018,.040,length(fract(w*6.0)-.5)/6.0))*near;
    c=mix(c,vec3(.25,.24,.22),gum*.55);
    ${HOLD}
    outgoingLight=c*lum0*1.20;
    if(tsNight>.5)outgoingLight+=c*vec3(.95,.70,.44)*.24;
  `;

  // Authentic Hong Kong Jordan Road jointed warm sandy-grey weathered concrete slabs (04.jpg #c1bcad, chroma ~8!):
  // 4.8 m x 3.5 m slabs, crisp dark bituminous expansion joints, west-lane dark asphalt repair patch,
  // tyre tracks, fine micro-aggregate & kerbside gutter darkening!
  const JORDAN_ROAD_BODY=`
    vec2 w=hkPos.xz;float fw=tsFw(w),near=1.-smoothstep(.004,.028,fw);
    vec2 S=vec2(4.8,3.5),g=vec2((w.x+1.2)/S.x,(w.y-4.36)/S.y),r=abs(fract(g+.5)-.5)*S;
    float n1=tsV(w*.38),n2=tsV(w*1.9+6.),h=tsH(floor(g));
    vec3 c=vec3(.288,.272,.232)*(.82+.26*n1+.12*n2)*(.92+.14*h);
    // Crisp dark bituminous concrete expansion joints (分縫 — 04.jpg!)
    c*=1.-.70*tsLine(min(r.x,r.y),.030,fw);
    // Authentic dark tarmac/asphalt repair patches (including prominent west-lane patch in 04.jpg foreground-left!)
    float westPatch=smoothstep(-1.5,-3.2,w.x)*smoothstep(6.2,7.4,w.y)*smoothstep(14.8,13.0,w.y)*smoothstep(.36,.62,tsV(w*.32+1.2));
    float patchA=smoothstep(.54,.78,tsV(w*vec2(.16,.34)+2.5))*step(.64,tsH(floor(w/vec2(7.8,3.5))+4.));
    c=mix(c,vec3(.096,.094,.088)*(.86+.24*n2),clamp(westPatch*.78+patchA*.64,0.,.82));
    // Wheel tracks & oil wear along eastbound/westbound Jordan Road lanes
    float lane=abs(fract((w.y-4.36)/3.5)-.5);
    c*=1.-.18*smoothstep(.16,.0,abs(lane-.21))-.16*smoothstep(.12,.0,lane)*n2;
    c*=1.-.36*exp(-max(w.y-4.36,0.)*3.4);
    float crack=abs(tsV(w*vec2(.85,1.05)+tsV(w*3.)*.32)-.5);
    c*=1.-.32*(1.-smoothstep(.0,.008+fw*.3,crack))*near*step(.44,tsV(w*.32+20.));
    c*=1.+near*.22*(tsH(floor(w*150.))-.5);
    ${HOLD}
    outgoingLight=c*lum0*1.12;
    if(tsNight>.5)outgoingLight+=c*vec3(.78,.64,.46)*.34;
  `;

  shade(redBrick,"brick-road",HERRINGBONE_BODY);
  shade(walkBrick,"brick-walk",SIDEWALK_BODY);
  // In map view (atlas), gently soften Jordan Road concrete E/W ends toward dark map asphalt so lateral wings blend seamlessly!
  const MAP_EW_BLEND=atlas?`
    float ewFade=max(smoothstep(-14.6,-17.4,hkPos.x),smoothstep(17.4,20.2,hkPos.x));
    outgoingLight=mix(outgoingLight,vec3(.026,.044,.054),ewFade*.62);
  `:"";
  shade(jordanConc,"jordan-road",JORDAN_ROAD_BODY+MAP_EW_BLEND);

  // Full Jordan Road south extension in viewer (so "對面" camera at z=27 stands on real concrete Jordan Road!),
  // then seamlessly feathered out into empty ground / dark map asphalt!
  const zSolidEnd=atlas?14.5:24.8;
  const zSouthMax=atlas?21.5:33.0;
  const zNorthMin=atlas?-32.4:-35.0;
  const xSolidW=atlas?-17.4:-20.0;
  const xSolidE=atlas?20.2:20.8;
  const xWestMin=atlas?-23.8:-28.5;
  const xEastMax=atlas?26.6:30.0;

  // Viewer-only solid opaque Jordan Road continuation (z = 14.50 .. 24.80 m, seamlessly butts against core slab at 14.50!)
  if(!atlas){
    const extLen=zSolidEnd-14.50;
    const extMesh=new T.Mesh(new T.BoxGeometry(40.80,0.14,extLen),jordanConc);
    extMesh.position.set(0.40,-0.07,14.50+extLen*0.5);
    extMesh.receiveShadow=true;
    extMesh.name="studio_only_road_extension";
    ground.add(extMesh);
  }

  const EDGE_FN=`
    float tsPerimAlpha(vec3 p){
      float aW=smoothstep((${xWestMin.toFixed(1)}),(${xSolidW.toFixed(1)}),p.x);
      float aE=1.-smoothstep(${xSolidE.toFixed(1)},${xEastMax.toFixed(1)},p.x);
      float aN=smoothstep((${zNorthMin.toFixed(1)}),(${(zNorthMin+3.4).toFixed(1)}),p.z);
      float aS=1.-smoothstep(${zSolidEnd.toFixed(1)},${zSouthMax.toFixed(1)},p.z);
      return aW*aE*aN*aS;
    }
  `;
  const DUSK_BLEND=atlas?`
    float mEdge=1.-tsPerimAlpha(hkPos);
    outgoingLight=mix(outgoingLight,vec3(.014,.032,.041),clamp(mEdge*1.45+.28*smoothstep(13.5,19.5,hkPos.z),0.,1.)*.98);
  `:"";

  function makeFadeMat(baseHex,key,body){
    const m=new T.MeshStandardMaterial({
      color:baseHex,roughness:.94,metalness:0,transparent:true,depthWrite:false,
      polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1
    });
    m.userData.quiet="studio_only_road_extension";
    shade(m,key,body+DUSK_BLEND+`diffuseColor.a*=tsPerimAlpha(hkPos);`,EDGE_FN);
    return m;
  }

  const fadeRoadMat=makeFadeMat(0x848580,"fade-jordan",JORDAN_ROAD_BODY);
  const fadeBrickMat=makeFadeMat(0x865045,"fade-brick-n",HERRINGBONE_BODY);
  const fadeWalkMat=makeFadeMat(0x8e594d,"fade-walk",SIDEWALK_BODY);

  function addApron(mat,w,l,x,y,z){
    const geo=y>0.05?new T.BoxGeometry(w,0.14,l):new T.PlaneGeometry(w,l).rotateX(-Math.PI/2);
    const mesh=new T.Mesh(geo,mat);
    mesh.position.set(x,y>0.05?y-0.07:y,z);
    mesh.receiveShadow=true;
    mesh.name="studio_only_road_extension";
    ground.add(mesh);
  }

  // South Jordan Road feathered concrete fade beyond solid carriageway (z = zSolidEnd .. zSouthMax)
  const southFadeLen=zSouthMax-zSolidEnd;
  addApron(fadeRoadMat,xEastMax-xWestMin,southFadeLen,(xWestMin+xEastMax)*0.5,0.001,zSolidEnd+southFadeLen*0.5);
  // West & East Jordan Road lateral feathered concrete wings beside solid carriageway (z = 4.36 .. zSolidEnd)
  const westWingW=xSolidW-xWestMin;
  if(westWingW>0.2) addApron(fadeRoadMat,westWingW,zSolidEnd-4.36,xWestMin+westWingW*0.5,0.001,4.36+(zSolidEnd-4.36)*0.5);
  const eastWingW=xEastMax-xSolidE;
  if(eastWingW>0.2) addApron(fadeRoadMat,eastWingW,zSolidEnd-4.36,xSolidE+eastWingW*0.5,0.001,4.36+(zSolidEnd-4.36)*0.5);

  // North Temple Street & outer perimeter feathered aprons (NO sky floor void on +X/-X/-Z!)
  const northLen=-29.20-zNorthMin;
  addApron(fadeBrickMat,8.90,northLen,-0.80,0.002,-29.20-northLen*0.5);
  addApron(fadeWalkMat,4.00,northLen,-7.25,0.141,-29.20-northLen*0.5);
  addApron(fadeWalkMat,3.00,northLen, 5.15,0.141,-29.20-northLen*0.5);
  // Outer west & east concrete boundary aprons skirting outer party walls smoothly (overlap solid core cleanly -> zero perimeter gap!)
  const sideLen=4.36-zNorthMin;
  addApron(fadeRoadMat,-19.6-xWestMin,sideLen,(xWestMin-19.6)*0.5,0.001,zNorthMin+sideLen*0.5);
  addApron(fadeRoadMat,xEastMax-22.0,sideLen,(22.0+xEastMax)*0.5,0.001,zNorthMin+sideLen*0.5);
  // North outer boundary concrete aprons behind 221 & 226 (closed edge-to-edge against side aprons!)
  const northWestW=-9.25-xWestMin;
  addApron(fadeRoadMat,northWestW,northLen,xWestMin+northWestW*0.5,0.001,-29.20-northLen*0.5);
  const northEastW=xEastMax-6.65;
  addApron(fadeRoadMat,northEastW,northLen,6.65+northEastW*0.5,0.001,-29.20-northLen*0.5);
  // West & East Jordan Road sidewalk feathered wing extensions
  const westW=-19.00-xWestMin;
  if(westW>0.2) addApron(fadeWalkMat,westW,2.86,-19.00-westW*0.5,0.141,2.92);
  const eastW=xEastMax-20.40;
  if(eastW>0.2) addApron(fadeWalkMat,eastW,2.86,20.40+eastW*0.5,0.141,2.92);

  function finish(root){
    rooms.finish(root);
    aged.finish(root);
  }

  return {street,clad,aged,rooms,finish,night,shade,NOISE,HOLD};
};
