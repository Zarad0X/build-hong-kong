// Temple Street close-tier procedural GLSL finishes, HK_PROPS.street integration,
// per-pane realistic upper window glass shaders, aged archway finishes, and smooth
// perimeter road/sidewalk alpha-feathering & map-dusk blending.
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
  const night={value:0};

  // Shared fast hash & smooth value noise in GLSL (carefully parenthesized, zero -- hazards!)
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
  // 1. ARCHWAY FINISHES (Aged crimson lacquer, jade kiln glaze, weathered granite plinth)
  // --------------------------------------------------------------------------
  shade(roofJade,"jade-glaze",`
    vec2 q=vec2(hkPos.x*4.4,hkPos.z*4.4+hkPos.y*2.8);
    float kiln=(tsV(q*1.8)-.5)*.20+(tsV(q*9.5)-.5)*.08;
    float course=sin(hkPos.z*18.+hkPos.y*12.)*.05;
    float rib=sin(hkPos.x*26.)*.08;
    float edgeAO=smoothstep(.12,.45,fract(hkPos.y*2.4));
    outgoingLight*=(1.02+kiln+rib+course)*(.92+.12*edgeAO);
  `);
  shade(archRed,"lacquer-aged",`
    vec2 q=vec2(hkPos.x+hkPos.z,hkPos.y);float fw=tsFw(q),near=1.-smoothstep(.003,.024,fw);
    float fade=(tsV(vec2(q.x*3.5,q.y*1.4))-.5)*.12+(tsV(q*12.)-.5)*.06*near;
    // Fine vertical weather checking / rain wear + dusty splash near plinth base (01.jpg, 46.jpg, 64.jpg!)
    float crack=1.-smoothstep(0.,.012,abs(tsV(vec2(q.x*22.,q.y*2.4))-.5));
    float baseDirt=exp(-max(hkPos.y-.92,0.)*2.4)*.14;
    float topShadow=exp(-max(7.2-hkPos.y,0.)*1.8)*.08;
    outgoingLight*=(1.02+fade-baseDirt-topShadow-crack*.06*near);
  `);
  shade(archRedDark,"lacquer-dark",`outgoingLight*=.92+.12*tsV(hkPos.xy*4.+hkPos.z*2.);`);
  shade(roofWhite,"soffit-plaster",`
    vec2 q=hkPos.xz+hkPos.y*.3;
    float grime=smoothstep(.45,.82,tsV(q*3.8));
    outgoingLight*=.90+.10*tsV(q*2.2)-.12*grime;
  `);
  shade(plinthStone,"plinth-stone",`
    vec2 q=vec2(hkPos.x+hkPos.z,hkPos.y);float near=1.-smoothstep(.004,.025,tsFw(q));
    float spk=(tsH(floor(q*150.))-.5)*.14*near+(tsV(q*6.5)-.5)*.14;
    float foot=exp(-max(hkPos.y,0.)*3.8)*.34;
    outgoingLight*=.92+spk-foot;
  `);
  shade(plaqueBlack,"plaque-slate",`outgoingLight*=.94+.10*tsV(hkPos.xy*12.);`);
  shade(bronzeCarve,"bronze-carve",`outgoingLight*=.90+.18*tsV(hkPos.xy*10.+hkPos.z*6.);`);
  shade(friezeIvory,"frieze-ivory",`outgoingLight*=.94+.10*tsV(hkPos.xy*8.);`);

  // Subtle ribbed silk-lantern weave shader + warm glowing silk falloff at night
  for(const [lm,key] of [[lanternPurple,"lan-pur"],[lanternGold,"lan-gld"],[lanternRed,"lan-red"]]){
    shade(lm,key,`
      float silk=sin((hkPos.x+hkPos.z)*60.)*.06+sin(hkPos.y*48.)*.05;
      float glowCore=smoothstep(.16,0.,abs(fract(hkPos.y*2.5)-.5));
      outgoingLight*=1.+silk+tsNight*.35*glowCore;
    `);
  }

  // --------------------------------------------------------------------------
  // 2. REALISTIC PER-PANE UPPER WINDOW GLASS SHADERS (Finding [10] — NO flat sky stickers!)
  // --------------------------------------------------------------------------
  // Doubleset blue-grey office glazing: per-pane reflection jitter + recessed floor slabs + blinds
  shade(officeGlass,"office-panes",`
    vec2 q=vec2(hkPos.x+hkPos.z,hkPos.y);
    float flY=fract((hkPos.y-4.35)/2.92);
    vec2 cell=vec2(floor(q.x/1.55),floor((hkPos.y-4.35)/2.92));
    float paneH=tsH(cell+3.7);
    // Visible dark ceiling plenum & floor slab inside top/bottom of each office ribbon window (04.jpg, 39.jpg!)
    float slabBand=smoothstep(.44,.38,flY)+smoothstep(.88,.94,flY);
    // Horizontal venetian blind slats in ~45% of office bays
    float hasBlind=step(.48,tsH(cell+11.2));
    float blindDrop=step(flY,.45+.40*tsH(cell+19.4));
    float slats=(.78+.22*sin(hkPos.y*52.))*hasBlind*blindDrop;
    // Per-pane reflectance variation (prevents uniform flat reflection band across whole facade!)
    float reflVar=.68+.54*paneH;
    vec3 intTint=mix(vec3(.07,.10,.13),vec3(.24,.28,.30),slats*.65);
    outgoingLight=mix(outgoingLight*reflVar,intTint,clamp(.38+.42*slabBand+.24*hasBlind*(1.-blindDrop),0.,.82));
  `);

  // Siu Hing & Tong Lau residential casement windows: varied room darkness, drawn curtains & ajar tilt!
  for(const [gm,key,baseTint] of [
    [winGlass,"res-panes","vec3(.08,.11,.13)"],
    [greenGlass,"green-panes","vec3(.08,.22,.17)"]
  ]){
    shade(gm,key,`
      vec2 q=vec2(hkPos.x+hkPos.z,hkPos.y);
      vec2 cell=vec2(floor(q.x/0.72),floor(hkPos.y/2.76));
      float h1=tsH(cell+2.1),h2=tsH(cell+17.3);
      float openSash=step(.82,h1); // ~18% casement sashes slightly open -> darker reflection break!
      float curt=step(.42,h2)*(1.-openSash);
      float fold=.86+.14*sin(q.x*34.+h2*6.);
      vec3 room=mix(${baseTint},vec3(.30,.29,.26)*fold,curt*.62);
      float refl=(.62+.65*h1)*(1.-.55*openSash);
      outgoingLight=mix(outgoingLight*refl,room,clamp(.44+.36*openSash+.18*curt,0.,.88));
    `);
  }

  // --------------------------------------------------------------------------
  // 3. FLANKING BUILDING WEATHERING SHADERS (Matched to 04.jpg, 10.jpg, 30.jpg, 39.jpg, 41.jpg)
  // --------------------------------------------------------------------------
  // 3a. Siu Hing 1/F dusty-pink peeling plaster exposing rough grey concrete + rust streaks (04.jpg! Finding [15])
  shade(siu1fPink,"siu1f-peel",`
    vec2 q=vec2(hkPos.x+hkPos.z,hkPos.y);float fw=tsFw(q),near=1.-smoothstep(.004,.025,fw);
    float grit=(tsV(q*28.)-.5)*.16*near+(tsV(q*5.)-.5)*.12;
    // Prominent large irregular peeling pink-paint patches exposing raw grey substrate (04.jpg SW curve!)
    float patchN=tsV(q*vec2(.65,.80)+3.1)*.58+tsV(q*2.6+7.)*.42;
    float peeled=smoothstep(.54,.61,patchN)*smoothstep(5.30,5.85,hkPos.y)*smoothstep(7.80,7.05,hkPos.y);
    float peelEdge=smoothstep(.51,.55,patchN)*(1.-smoothstep(.55,.61,patchN))*smoothstep(5.30,5.85,hkPos.y);
    // Bold vertical rust-orange water streaks pouring beneath 1/F green windows (04.jpg!)
    float rx=tsV(vec2(q.x*3.4,1.4))*.58+tsV(vec2(q.x*14.,hkPos.y*.55))*.42;
    float rust=smoothstep(.44,.70,rx)*smoothstep(4.40,5.05,hkPos.y)*smoothstep(6.25,5.40,hkPos.y);
    float rustSpot=exp(-pow((hkPos.x-11.6)*.85,2.))*smoothstep(4.35,5.15,hkPos.y)*smoothstep(6.10,5.30,hkPos.y)*(.62+.38*tsV(q*11.));
    float rain=smoothstep(.45,.78,tsV(vec2(q.x*6.0,2.1))*.55+tsV(vec2(q.x*18.,hkPos.y*.45))*.45);
    float drip=exp(-max(7.85-hkPos.y,0.)*2.2)*rain;
    ${HOLD}
    vec3 c=diffuseColor.rgb*(1.+grit);
    c=mix(c,vec3(.30,.29,.27)*(.82+.28*tsV(q*12.)),peeled*.90);
    c*=1.-.22*peelEdge;
    c=mix(c,vec3(.34,.15,.05)*(.78+.34*tsV(q*10.)),clamp(rust*.82+rustSpot*.90,0.,.94));
    c*=1.-.30*drip-.18*rain*smoothstep(5.8,4.6,hkPos.y);
    outgoingLight=c*lum0;
  `);

  // 3b. Siu Hing upper alternating dusty-pink, cool grey & pale off-white concrete with heavy rain runs
  for(const [m,key,runStr] of [[siuPink,"siu-pink",.42],[siuGrey,"siu-grey",.46],[siuPale,"siu-pale",.44],[siuTrim,"siu-trim",.38]]){
    shade(m,key,`
      vec2 q=vec2(hkPos.x+hkPos.z,hkPos.y);float fw=tsFw(q),near=1.-smoothstep(.005,.03,fw);
      float g1=tsV(q*2.2),g2=tsV(q*9.),g3=tsV(q*34.)*near;
      float c1=tsV(vec2(q.x*5.2,2.3)),c2=tsV(vec2(q.x*16.,hkPos.y*.42));
      float streak=smoothstep(.44,.80,c1*.58+c2*.42);
      float fl=fract((hkPos.y-7.85)/2.76);
      float underSlab=exp(-max(1.-fl,0.)*6.5);
      float sillRun=exp(-max(fl-.38,0.)*9.)*step(.38,fl);
      float rustTop=smoothstep(22.,38.,hkPos.y)*smoothstep(-5.,-17.,hkPos.z)*smoothstep(.50,.82,tsV(q*1.1+4.));
      // Subtle plaster horizontal expansion score lines on lower party wall (y < 4.35)
      float joint=step(hkPos.y,4.35)*tsLine(abs(fract(hkPos.y/1.10)-.5)*1.10,.015,fw)*.25;
      ${HOLD}
      vec3 c=diffuseColor.rgb*(.90+.16*g1+.08*(g2-.5)+.09*(g3-.5));
      c*=1.-${runStr.toFixed(2)}*streak*(.45+.55*max(underSlab,sillRun))-joint;
      c=mix(c,c*vec3(.78,.56,.36),rustTop*.52);
      outgoingLight=c*lum0;
    `);
  }

  // 3c. Doubleset small vertical beige-grey ceramic mosaic tiles (~55x115 mm) + soot runs (04.jpg, 39.jpg!)
  shade(doublesetWall,"doubleset-tiles",`
    vec2 q=vec2(hkPos.x+hkPos.z,hkPos.y);float fw=tsFw(q),near=1.-smoothstep(.003,.022,fw);
    vec2 S=vec2(.055,.115),g=q/S,id=floor(g),f=fract(g),d=min(f,1.-f)*S;
    float h=tsH(id);
    float grout=tsLine(min(d.x,d.y),.006,fw)*near;
    float seam=tsLine(abs(fract((hkPos.y-4.35)/2.92)-.5)*2.92,.024,fw);
    float r1=tsV(vec2(q.x*3.4,1.7)),r2=tsV(vec2(q.x*13.,hkPos.y*.38));
    float grime=smoothstep(.38,.80,r1*.55+r2*.45);
    float underSill=exp(-max(fract((hkPos.y-4.35)/2.92)-.36,0.)*7.)*step(.36,fract((hkPos.y-4.35)/2.92));
    ${HOLD}
    vec3 c=diffuseColor.rgb*(.86+.20*h*near+.14*(tsV(q*.9)-.5));
    c*=1.-.38*grout-.35*seam;
    c*=1.-.34*grime*(.42+.58*underSill);
    outgoingLight=c*lum0;
  `);

  // 3d. Doubleset Twin Teal-Blue Ceramic Tiled Columns with weathered patched tiles (04.jpg!)
  shade(doublesetTeal,"doubleset-teal",`
    vec2 q=vec2(hkPos.x+hkPos.z,hkPos.y);float fw=tsFw(q),near=1.-smoothstep(.003,.022,fw);
    vec2 S=vec2(.095,.145),g=q/S,id=floor(g),f=fract(g),d=min(f,1.-f)*S;
    float h=tsH(id),grout=tsLine(min(d.x,d.y),.007,fw)*near;
    float patch1=step(.88,tsH(floor(q/vec2(.48,.62))+9.));
    float rain=smoothstep(.45,.82,tsV(vec2(q.x*4.5,hkPos.y*.4)));
    ${HOLD}
    vec3 c=diffuseColor.rgb*(.88+.22*h*near);
    c=mix(c,vec3(.24,.44,.58),patch1*.55);
    c*=1.-.32*grout-.24*rain;
    outgoingLight=c*lum0;
  `);

  // 3e. Varied Kowloon Tong Lau stucco & plaster weathering (227, 225, 223, 221, 228, 226)
  for(const [m,key,grimeStr,peelStr] of [
    [plantGrey,"plant-stucco",.46,.18],
    [tongWeathered,"tong225-stucco",.56,.34],
    [tongPink,"tong223-stucco",.48,.28],
    [tongMint,"tong221-stucco",.44,.24],
    [tong226,"tong228-stucco",.48,.26],
    [tongEastGreen,"tong226-stucco",.46,.24],
    [darkConcrete,"dark-conc",.34,.10],
    [roofPent,"roof-pent",.36,.12],
    [roofGreenPent,"roof-green",.32,.10],
  ]){
    shade(m,key,`
      vec2 q=vec2(hkPos.x+hkPos.z,hkPos.y);float fw=tsFw(q),near=1.-smoothstep(.005,.03,fw);
      float g1=tsV(q*1.6),g2=tsV(q*7.5),g3=tsV(q*32.)*near;
      float r1=tsV(vec2(q.x*4.4,3.1)),r2=tsV(vec2(q.x*15.,hkPos.y*.36));
      float streak=smoothstep(.40,.78,r1*.55+r2*.45);
      float fl=fract((hkPos.y-4.2)/3.15);
      float ledge=exp(-max(1.-fl,0.)*5.5);
      float peel=smoothstep(.64,.72,tsV(q*1.3+5.)*.6+tsV(q*4.5)*.4)*${peelStr.toFixed(2)};
      float joint=step(hkPos.y,4.3)*tsLine(abs(fract(hkPos.y/1.1)-.5)*1.1,.014,fw)*.22;
      ${HOLD}
      vec3 c=diffuseColor.rgb*(.86+.20*g1+.10*(g2-.5)+.08*(g3-.5));
      c=mix(c,c*.74,peel);
      c*=1.-${grimeStr.toFixed(2)}*streak*(.45+.55*ledge)-joint;
      outgoingLight=c*lum0;
    `);
  }

  // Rooftop tar/concrete weathering, metallic parts & stall canopies
  shade(roofDeck,"roof-deck",`
    vec2 q=hkPos.xz;float a=tsV(q*.45),b=tsV(q*2.6),puddle=smoothstep(.58,.82,tsV(q*.28+4.));
    vec2 j=abs(fract(q/2.4)-.5)*2.4;float seam=tsLine(min(j.x,j.y),.018,tsFw(q));
    outgoingLight*=(.82+.28*a+.10*(b-.5))*(1.-.22*puddle)*(1.-.28*seam);
  `);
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
  shade(shopBrightWall,"shop-wall-b",`outgoingLight*=.94+.10*tsV(hkPos.xy*3.+hkPos.z*2.);`);
  shade(shopFloor,"shop-floor",`
    vec2 q=hkPos.xz/0.38,f=fract(q),d=min(f,1.-f)*0.38;
    float chk=mod(floor(q.x)+floor(q.y),2.);
    outgoingLight*=(.84+.24*chk)*(1.-.28*tsLine(min(d.x,d.y),.006,tsFw(hkPos.xz)));
  `);
  shade(laneConc,"lane-conc",`
    vec2 w=hkPos.xz;float fw=tsFw(w);
    vec2 j=abs(fract(w/2.2)-.5)*2.2;
    float seam=tsLine(min(j.x,j.y),.014,fw);
    outgoingLight*=(.84+.22*tsV(w*.7)+.08*tsV(w*5.))*(1.-.28*seam);
  `);
  shade(kerbGrey,"kerb-granite",`
    vec2 q=hkPos.xz;float fw=tsFw(q),near=1.-smoothstep(.003,.02,fw);
    float j=abs(fract((q.x+q.y)/.90)-.5)*.90;
    float dirt=exp(-max(hkPos.y+.02,0.)*6.)*.26;
    outgoingLight*=(.82+.18*tsH(vec2(floor((q.x+q.y)/.90),2.))+.12*near*(tsH(floor(q*140.))-.5))*(1.-.42*tsLine(.45-j,.012,fw))-dirt*.2;
  `);
  // Brushed stainless steel for food stall counters & hoods via HK_PROPS.street!
  street.steel(stainless,{tint:[0.62,0.63,0.64],blur:0.10,wave:0.03,grain:0.50,key:"ts-stall-steel"});

  // --------------------------------------------------------------------------
  // 4. WEATHERED HERRINGBONE BRICK CARRIAGEWAY, TERRACOTTA SIDEWALK & JORDAN RD
  //    PLUS SMOOTH PERIMETER ALPHA-FEATHERED & MAP-BLENDED STREET APRONS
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
    outgoingLight=c*lum0*1.16;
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
    outgoingLight=c*lum0*1.12;
    if(tsNight>.5)outgoingLight+=c*vec3(.95,.70,.44)*.24;
  `;

  const JORDAN_ROAD_BODY=`
    vec2 w=hkPos.xz;float fw=tsFw(w),near=1.-smoothstep(.004,.028,fw);
    vec2 S=vec2(4.6,3.4),g=vec2(w.x/S.x+.25,(w.y-4.36)/S.y),r=abs(fract(g+.5)-.5)*S;
    float n1=tsV(w*.45),n2=tsV(w*2.1+6.),h=tsH(floor(g));
    vec3 c=vec3(.195,.192,.184)*(.80+.28*n1+.12*n2)*(.92+.14*h);
    c*=1.-.54*tsLine(min(r.x,r.y),.024,fw);
    float patchA=smoothstep(.52,.80,tsV(w*vec2(.16,.38)+2.5))*step(.62,tsH(floor(w/vec2(7.5,3.2))+4.));
    c=mix(c,vec3(.095,.094,.092)*(.88+.22*n2),patchA*.68);
    float lane=abs(fract((w.y-4.36)/3.4)-.5);
    c*=1.-.18*smoothstep(.15,.0,abs(lane-.20))-.16*smoothstep(.12,.0,lane)*n2;
    c*=1.-.38*exp(-max(w.y-4.36,0.)*3.6);
    float crack=abs(tsV(w*vec2(.9,1.1)+tsV(w*3.)*.32)-.5);
    c*=1.-.30*(1.-smoothstep(.0,.007+fw*.3,crack))*near*step(.45,tsV(w*.35+20.));
    c*=1.+near*.22*(tsH(floor(w*160.))-.5);
    ${HOLD}
    outgoingLight=c*lum0*1.02;
    if(tsNight>.5)outgoingLight+=c*vec3(.78,.64,.46)*.36;
  `;

  shade(redBrick,"brick-road",HERRINGBONE_BODY);
  shade(walkBrick,"brick-walk",SIDEWALK_BODY);
  shade(jordanConc,"jordan-road",JORDAN_ROAD_BODY);

  // Smooth perimeter feathered boundary paving (eliminates blue sky floor voids & feathers cleanly into map!)
  const zSouthMax=atlas?7.8:10.4;
  const zNorthMin=atlas?-32.4:-35.0;
  const xWestMin=atlas?-20.2:-24.0;
  const xEastMax=atlas?23.2:26.0;

  const EDGE_FN=`
    float tsPerimAlpha(vec3 p){
      float aW=smoothstep((${xWestMin.toFixed(1)}),(${(xWestMin+3.2).toFixed(1)}),p.x);
      float aE=1.-smoothstep(${(xEastMax-3.2).toFixed(1)},${xEastMax.toFixed(1)},p.x);
      float aN=smoothstep((${zNorthMin.toFixed(1)}),(${(zNorthMin+3.4).toFixed(1)}),p.z);
      float aS=1.-smoothstep(${(zSouthMax-(atlas?2.8:3.2)).toFixed(1)},${zSouthMax.toFixed(1)},p.z);
      return aW*aE*aN*aS;
    }
  `;
  const DUSK_BLEND=atlas?`
    float mEdge=1.-tsPerimAlpha(hkPos);
    outgoingLight=mix(outgoingLight,vec3(.014,.032,.041),clamp(mEdge*1.55+.34*smoothstep(4.4,6.5,hkPos.z),0.,1.)*.98);
  `:"";

  function makeFadeMat(baseHex,key,body){
    const m=new T.MeshStandardMaterial({
      color:baseHex,roughness:.94,metalness:0,transparent:true,depthWrite:false
    });
    m.userData.quiet="studio_only_road_extension";
    shade(m,key,body+DUSK_BLEND+`diffuseColor.a*=tsPerimAlpha(hkPos);`,EDGE_FN);
    return m;
  }

  const fadeRoadMat=makeFadeMat(0x6e706e,"fade-jordan",JORDAN_ROAD_BODY);
  const fadeBrickMat=makeFadeMat(0x865045,"fade-brick-n",HERRINGBONE_BODY);
  const fadeWalkMat=makeFadeMat(0x8e594d,"fade-walk",SIDEWALK_BODY);

  function addApron(mat,w,l,x,y,z){
    const mesh=new T.Mesh(new T.PlaneGeometry(w,l).rotateX(-Math.PI/2),mat);
    mesh.position.set(x,y,z);
    mesh.receiveShadow=true;
    mesh.name="studio_only_road_extension";
    ground.add(mesh);
  }

  // South Jordan Road feathered concrete apron
  const roadLen=zSouthMax-4.36;
  addApron(fadeRoadMat,xEastMax-xWestMin,roadLen,(xWestMin+xEastMax)*0.5,0.002,4.36+roadLen*0.5);
  // North Temple Street & outer perimeter feathered aprons (NO sky floor void at 61°/331°/106°/286°!)
  const northLen=-29.20-zNorthMin;
  addApron(fadeBrickMat,8.90,northLen,-0.80,0.002,-29.20-northLen*0.5);
  addApron(fadeWalkMat,4.00,northLen,-7.25,0.141,-29.20-northLen*0.5);
  addApron(fadeWalkMat,3.00,northLen, 5.15,0.141,-29.20-northLen*0.5);
  // Outer west & east concrete boundary aprons skirting outer party walls smoothly
  addApron(fadeRoadMat,-17.1-xWestMin,34.0-zNorthMin-29.2+34.0,(xWestMin-17.1)*0.5,0.001,-13.5);
  addApron(fadeRoadMat,xEastMax-20.1,34.0-zNorthMin-29.2+34.0,(20.1+xEastMax)*0.5,0.001,-13.5);
  // North outer boundary concrete aprons behind 221 & 226
  addApron(fadeRoadMat,12.0,northLen,-14.0,0.001,-29.20-northLen*0.5);
  addApron(fadeRoadMat,15.0,northLen, 14.0,0.001,-29.20-northLen*0.5);
  // West & East Jordan Road sidewalk feathered wing extensions
  const westW=-19.00-xWestMin;
  if(westW>0.2) addApron(fadeWalkMat,westW,2.86,-19.00-westW*0.5,0.141,2.92);
  const eastW=xEastMax-20.40;
  if(eastW>0.2) addApron(fadeWalkMat,eastW,2.86,20.40+eastW*0.5,0.141,2.92);

  return {street,night,shade,NOISE,HOLD};
};
