// Yau Ma Tei Theatre, close finishes, worked out in metres: smooth cream render with rain runs, tone-on-tone
// bas-relief mask columns, warm sun-faded 1895 salmon-terracotta brick with crisp pale mortar & rain/moss streaks,
// aged dark clay barrel tiles, satin silver-grey metallic panels & refined architectural dark micro-perforated screens.
window.ymtMaterials=L=>{
  const {kit:{T,hk,mat},m,D,detail}=L,{A,R}=D,f=v=>v.toFixed(3);
  const street=window.HK_PROPS.street({hk,detail:detail==="mapExterior"?"mapExterior":"viewer"});
  const night={value:0};
  const DECL=street.STREET+`
    uniform float yNight;
    #define yN normalize((hkLocal*vec4(inverseTransformDirection(normal,viewMatrix),0.)).xyz)
    // Along the surface and up it.
    vec2 yFace(vec3 p,vec3 n){return abs(n.y)>.65?p.xz:vec2(abs(n.x)>abs(n.z)?p.z:p.x,p.y);}
    float yFine(vec2 p){return max(length(fwidth(p))*.7,1e-4);}
    float yLine(float d,float w,float fw){return (1.-smoothstep(w*.5,w*.5+fw,d))*min(1.,w/fw+.05);}
    float yNear(float period,float x){return abs(fract(x/period+.5)-.5)*period;}`;
  // Surfaces keep their own hue in shade; the blue sky light of the scene would tint them.
  const HOLD=`vec3 P=hkPos-vec3(0.,${f(D.LIFT)},0.),n=yN;vec2 q=yFace(P,n);float fw=yFine(q),near=1.-smoothstep(.004,.022,fw);
    float lum0=dot(outgoingLight,vec3(.3,.55,.15))/max(dot(diffuseColor.rgb,vec3(.3,.55,.15)),.01);outgoingLight=mix(outgoingLight,diffuseColor.rgb*lum0,.85);`;
  const shade=(material,key,body,extra="",more={})=>hk.shader(material,"ymt-"+key,body,{...street.uniforms(),yNight:night,...more},DECL+extra);
  Object.assign(L,{shade,HOLD,DECL,night,street});

  // ---- Cream render. Smooth Reclamation Street pilasters (01.jpg, 33.jpg — ZERO horizontal grooves!),
  // jointed Waterloo Road front & street corners (0.39 m), rain runs under ledges, deep doorway reveal AO.
  const slope=(D.RIDGE-.32-D.EAVE)/8.9;
  const RENDER=HOLD+`
    float ax=abs(P.x-${f(D.C)});
    float k=.965+.07*(hsValue(q*.45+3.)-.5)+.05*(hsValue(q*vec2(1.7,1.1)+9.)-.5);
    k*=1.+near*((hsValue(q*52.)-.5)*.09+(hsValue(q*17.)-.5)*.045);
    bool front=n.z>.6&&P.z>${f(D.ZN-.03)}&&P.y<4.69;
    bool corner=abs(n.x)>.6&&P.z>17.2&&P.y<3.94&&(P.z>22.42||P.z<18.25);
    float j=0.;
    if(front||corner)j=yLine(yNear(.39,P.y-.64),.014,fw);
    if(corner)j=max(j,yLine(min(abs(P.z-22.42),abs(P.z-18.25)),.014,fw));
    // Distinct recession shadow on bay walls (ax ~ 8.68), crisp pilaster side-return shading & deep doorway alcove falloff (01.jpg)!
    bool inHall=P.z<17.20&&P.z>-18.0&&P.y<5.42;
    if(inHall){
      if(ax>8.66&&ax<8.98&&abs(n.z)>.6)k*=.78; // pilaster side cheeks read clearly even viewed straight-on
      if(ax<8.90&&abs(n.x)>.6)k*=.92;          // recessed bay wall slightly shaded behind protruding smooth pilasters
      if(ax<8.66)k*=mix(.54,.84,smoothstep(8.05,8.66,ax)); // deep shadowed 0.92 m doorway alcove reveals & ceiling soffits
    }
    // The sunk joints of the pediment, the ground of its frieze.
    if(n.z>.6&&P.y>4.69&&P.z<${f(D.ZN-.012)}&&P.z>${f(D.ZN-.03)})k*=.60;
    if(n.z>.6&&P.y>7.55&&P.y<8.31&&abs(P.z-${f(D.ZN+.018)})<.006)k*=.80;
    k*=1.-.40*j;
    float a=hsValue(vec2(q.x*5.9,2.)),b=hsValue(vec2(q.x*1.6,9.)),c=hsValue(vec2(q.x*23.,P.y*.5));
    float reach=.10+1.7*a*a*b,wet=smoothstep(.44,.80,a*.6+c*.25+b*.2),run=0.;
    float ledge[5];ledge[0]=5.40;ledge[1]=4.02;ledge[2]=8.30;ledge[3]=${f(D.PAR-.12)};ledge[4]=P.z>17.3||P.z<-17.5?${f(D.RIDGE-.2)}-${f(slope)}*ax:99.;
    for(int i=0;i<5;i++){
      if(i==0&&(P.z>17.2||P.z<-17.95))continue;if(i==1&&(P.z<17.2||(n.z>.6&&ax<7.7)))continue;if(i==2&&(ax>4.||P.z<23.))continue;
      if(i==3&&(P.z<17.2||(ax<6.4&&n.z>.5)))continue;if(i==4&&P.y<5.6)continue;
      float d=ledge[i]-P.y;if(d>0.&&d<3.)run=max(run,wet*.75*(1.-smoothstep(0.,reach,d))+.30*exp(-d*9.));
    }
    run*=step(abs(n.y),.6);
    if(front)run=max(run,.32*exp(-max(4.45-P.y,0.)*3.)*step(P.y,4.5)*step(ax,7.));
    float foot=exp(-max(P.y-.6,0.)*4.5)*(.25+.6*hsValue(q*vec2(3.1,1.3)));
    outgoingLight*=k;
    outgoingLight=mix(outgoingLight,outgoingLight*vec3(.63,.58,.49),clamp(run*.62,0.,1.));
    outgoingLight=mix(outgoingLight,outgoingLight*vec3(.70,.67,.61),foot*.55*step(abs(n.y),.6));
    outgoingLight=mix(outgoingLight,outgoingLight*vec3(.60,.585,.53),smoothstep(.55,.95,n.y)*(.35+.55*hsValue(q*2.7)));
    vec2 cell=floor(q/vec2(1.9,1.3));outgoingLight*=1.+.028*(hsHash(cell+4.)-.5);
    outgoingLight*=mix(vec3(1.),vec3(1.06,.97,.88),smoothstep(.25,.95,-n.y));
    if(yNight>.5){
      float s=0.;for(int i=0;i<9;i++){float zc=16.75-4.2875*float(i);vec2 d=vec2(P.z-zc,3.85-P.y);if(ax>8.6&&P.z<17.3)s+=exp(-d.x*d.x*.9)*exp(-max(d.y,0.)*.55)*step(-.35,d.y)*.8;}
      float up=(P.z>22.9&&P.y>4.6)?(exp(-pow(ax-4.1,2.)*.35)*.9+.35)*exp(-(P.y-4.6)*.28):0.;
      float porch=(P.z>21.5&&P.y<4.6&&ax<7.)?.55*exp(-max(ax-3.,0.)*.8):0.;
      outgoingLight+=diffuseColor.rgb*vec3(1.,.80,.52)*(s+up+porch)*k*.8;}`;
  shade(m.cream,"render",RENDER);shade(m.trim,"render",RENDER);

  // ---- Smooth mask columns with tone-on-tone warm cream plaster bas-relief carving (43.jpg, 37.jpg).
  // Built as a 768x1536 smooth carved heightmap -> crisp Sobel tangent normal map + ultra-soft warm plaster cavity AO (NO black ink lines!).
  const makeMaskColumnMat=()=>{
    const W=768,H=1536;
    const hc=document.createElement("canvas");hc.width=W;hc.height=H;
    const c=hc.getContext("2d");
    c.fillStyle="#ffffff";c.fillRect(0,0,W,H);
    c.lineCap="round";c.lineJoin="round";
    // Smooth wide stucco V-carve bevel so sunlight & normal shading sculpt every mask cleanly in tone-on-tone plaster.
    const groove=(draw,w=1)=>{
      const passes=[[20*w,"rgba(0,0,0,0.12)"],[14*w,"rgba(0,0,0,0.24)"],[9*w,"rgba(0,0,0,0.50)"],[5*w,"rgba(0,0,0,0.85)"]];
      for(const[lw,st]of passes){c.strokeStyle=st;c.lineWidth=lw;c.beginPath();draw();c.stroke();}
    };
    const pocket=(draw,alpha=.32)=>{c.fillStyle=`rgba(0,0,0,${alpha})`;c.beginPath();draw();c.fill();};
    const drawMaskStack=cx=>{
      const sx=1.08,px=(x)=>cx+x*sx;
      // --- MASK 1 (Upper, y = 260..580)
      groove(()=>{
        c.moveTo(px(-148),298);c.bezierCurveTo(px(-145),392,px(-62),414,px(-18),368);
        c.quadraticCurveTo(px(0),336,px(18),368);
        c.bezierCurveTo(px(62),414,px(145),392,px(148),298);
      },1.05);
      groove(()=>{c.moveTo(px(-42),334);c.quadraticCurveTo(px(0),266,px(42),334);},.95);
      for(const s of[-1,1]){
        groove(()=>{c.ellipse(px(s*74),334,42*sx,30,s*.12,0,Math.PI*2);},1.0);
        groove(()=>{c.arc(px(s*74),340,19,Math.PI*1.05,Math.PI*1.95);},.9);
        pocket(()=>{c.arc(px(s*74),336,12,0,Math.PI*2);},.36);
        groove(()=>{c.arc(px(s*74),336,12,0,Math.PI*2);},.75);
      }
      groove(()=>{c.moveTo(px(-28),400);c.quadraticCurveTo(px(0),434,px(28),400);},.95);
      groove(()=>{c.moveTo(px(-46),450);c.quadraticCurveTo(px(0),490,px(46),450);},1.0);
      groove(()=>{c.moveTo(px(-58),496);c.quadraticCurveTo(px(0),540,px(58),496);},1.0);
      for(const s of[-1,1]){
        groove(()=>{
          c.moveTo(px(s*148),424);c.lineTo(px(s*88),434);c.quadraticCurveTo(px(s*72),440,px(s*76),464);
          c.lineTo(px(s*134),482);c.quadraticCurveTo(px(s*152),488,px(s*148),512);
        },.95);
      }
      // --- MASK 2 (Middle, y = 565..1025)
      groove(()=>{
        c.moveTo(px(-156),578);c.bezierCurveTo(px(-92),564,px(-28),602,px(0),646);
        c.bezierCurveTo(px(28),602,px(92),564,px(156),578);
      },1.12);
      for(const s of[-1,1]){
        groove(()=>{
          c.moveTo(px(s*140),632);c.quadraticCurveTo(px(s*84),596,px(s*26),666);
          c.quadraticCurveTo(px(s*84),710,px(s*140),632);c.closePath();
        },1.02);
        groove(()=>{c.arc(px(s*78),656,20,0,Math.PI*2);},.92);
        pocket(()=>{c.arc(px(s*78),656,13,0,Math.PI*2);},.38);
        groove(()=>{c.moveTo(px(s*154),698);c.quadraticCurveTo(px(s*82),722,px(s*24),698);},.95);
      }
      groove(()=>{c.moveTo(px(-48),734);c.quadraticCurveTo(px(0),692,px(48),734);},1.0);
      groove(()=>{
        c.moveTo(px(-56),760);c.quadraticCurveTo(px(0),744,px(56),760);
        c.bezierCurveTo(px(60),828,px(-60),828,px(-56),760);c.closePath();
      },1.08);
      pocket(()=>{
        c.moveTo(px(-44),770);c.quadraticCurveTo(px(0),758,px(44),770);
        c.bezierCurveTo(px(42),814,px(-42),814,px(-44),770);c.closePath();
      },.28);
      groove(()=>{c.moveTo(px(-28),790);c.quadraticCurveTo(px(0),810,px(28),790);},.8);
      groove(()=>{c.moveTo(px(-146),768);c.bezierCurveTo(px(-120),870,px(120),870,px(146),768);},1.05);
      groove(()=>{
        c.moveTo(px(-148),826);c.bezierCurveTo(px(-66),848,px(-18),932,px(-76),990);
        c.bezierCurveTo(px(-122),1028,px(46),1040,px(92),972);
        c.bezierCurveTo(px(122),926,px(74),872,px(148),848);
      },1.08);
      groove(()=>{c.moveTo(px(-34),908);c.bezierCurveTo(px(-22),960,px(22),960,px(34),908);},.9);
      // --- MASK 3 (Lower, y = 1055..1445)
      for(const s of[-1,1]){
        groove(()=>{
          c.moveTo(px(s*118),1068);c.quadraticCurveTo(px(s*82),1054,px(s*66),1088);
          c.quadraticCurveTo(px(s*102),1104,px(s*118),1068);c.closePath();
        },.85);
        groove(()=>{c.moveTo(px(s*152),1096);c.bezierCurveTo(px(s*96),1096,px(s*38),1126,px(s*10),1168);},1.0);
        groove(()=>{
          c.moveTo(px(s*138),1152);c.quadraticCurveTo(px(s*80),1118,px(s*32),1176);
          c.quadraticCurveTo(px(s*84),1212,px(s*138),1152);c.closePath();
        },1.0);
        groove(()=>{c.arc(px(s*82),1164,15,0,Math.PI*2);},.85);
        pocket(()=>{c.arc(px(s*82),1164,9,0,Math.PI*2);},.36);
        groove(()=>{c.moveTo(px(s*56),1154);c.lineTo(px(s*62),1180);},.7);
        groove(()=>{c.moveTo(px(s*104),1146);c.lineTo(px(s*110),1172);},.7);
      }
      groove(()=>{c.moveTo(px(-32),1220);c.quadraticCurveTo(px(0),1254,px(32),1220);},.95);
      groove(()=>{
        c.moveTo(px(-146),1228);c.bezierCurveTo(px(-84),1256,px(-50),1288,px(0),1274);
        c.bezierCurveTo(px(50),1288,px(84),1256,px(146),1228);
      },1.05);
      groove(()=>{
        c.moveTo(px(-112),1304);c.bezierCurveTo(px(-48),1274,px(48),1274,px(112),1304);
        c.bezierCurveTo(px(62),1352,px(-62),1352,px(-112),1304);c.closePath();
      },1.05);
      groove(()=>{c.moveTo(px(-64),1314);c.quadraticCurveTo(px(0),1332,px(64),1314);},.85);
      groove(()=>{c.moveTo(px(-150),1376);c.bezierCurveTo(px(-78),1356,px(78),1356,px(150),1376);},1.0);
      groove(()=>{
        c.moveTo(px(-132),1430);c.bezierCurveTo(px(-136),1392,px(-82),1390,px(-80),1422);
        c.bezierCurveTo(px(-78),1444,px(-108),1446,px(-108),1424);
      },.95);
      groove(()=>{c.moveTo(px(88),1408);c.lineTo(px(124),1408);c.lineTo(px(106),1440);c.closePath();},.9);
      groove(()=>{c.moveTo(px(-42),1416);c.quadraticCurveTo(px(0),1450,px(42),1416);},.9);
    };
    drawMaskStack(W*.5);drawMaskStack(0);drawMaskStack(W);
    for(const fx of[W*.25,W*.75]){
      for(let k=0;k<4;k++){
        const y0=295+k*300;
        groove(()=>{c.moveTo(fx-28,y0);c.bezierCurveTo(fx+30,y0+60,fx-32,y0+150,fx+26,y0+220);},.85);
      }
    }

    const src=c.getImageData(0,0,W,H).data;
    const hBuf=new Float32Array(W*H);
    for(let i=0;i<W*H;i++)hBuf[i]=src[i*4]/255;

    const colData=new Uint8Array(W*H*4),nrmData=new Uint8Array(W*H*4);
    const rng=hk.rng(413);
    const STR=9.2;
    for(let y=0;y<H;y++){
      const ym=Math.max(0,y-1),yp=Math.min(H-1,y+1);
      for(let x=0;x<W;x++){
        const xm=(x-1+W)%W,xp=(x+1)%W,idx=y*W+x,o=idx*4;
        const h=hBuf[idx];
        const gx=(hBuf[ym*W+xp]+2*hBuf[y*W+xp]+hBuf[yp*W+xp])-(hBuf[ym*W+xm]+2*hBuf[y*W+xm]+hBuf[yp*W+xm]);
        const gy=(hBuf[yp*W+xm]+2*hBuf[yp*W+x]+hBuf[yp*W+xp])-(hBuf[ym*W+xm]+2*hBuf[ym*W+x]+hBuf[ym*W+xp]);
        let nx=-gx*STR,ny=gy*STR,nz=1.0,l=Math.hypot(nx,ny,nz);
        nrmData[o]=Math.round((nx/l*.5+.5)*255);
        nrmData[o+1]=Math.round((ny/l*.5+.5)*255);
        nrmData[o+2]=Math.round((nz/l*.5+.5)*255);
        nrmData[o+3]=255;
        // Pure tone-on-tone warm cream plaster (#e2d7c3): gentle warm recessed AO (10.5% max, ZERO dark ink outline!).
        const cav=1.-.105*(1.-h),gr=.988+.024*rng(),dust=y>H*.88?1.-.06*(y-H*.88)/(H*.12):1.;
        const k=cav*gr*dust;
        // Slight warm shadow shift inside recessed carving (never grey/black).
        colData[o]=Math.min(255,Math.round(229*k));
        colData[o+1]=Math.min(255,Math.round(217*k*(1.-.012*(1.-h))));
        colData[o+2]=Math.min(255,Math.round(197*k*(1.-.028*(1.-h))));
        colData[o+3]=255;
      }
    }
    const colTex=new T.DataTexture(colData,W,H,T.RGBAFormat);
    colTex.colorSpace=T.SRGBColorSpace;colTex.wrapS=T.RepeatWrapping;colTex.wrapT=T.ClampToEdgeWrapping;
    colTex.flipY=true;colTex.generateMipmaps=true;colTex.minFilter=T.LinearMipmapLinearFilter;colTex.anisotropy=4;colTex.needsUpdate=true;
    const nrmTex=new T.DataTexture(nrmData,W,H,T.RGBAFormat);
    nrmTex.colorSpace=T.NoColorSpace;nrmTex.wrapS=T.RepeatWrapping;nrmTex.wrapT=T.ClampToEdgeWrapping;
    nrmTex.flipY=true;nrmTex.generateMipmaps=true;nrmTex.minFilter=T.LinearMipmapLinearFilter;nrmTex.anisotropy=4;nrmTex.needsUpdate=true;
    const x=new T.MeshStandardMaterial({map:colTex,normalMap:nrmTex,normalScale:new T.Vector2(1.80,1.80),roughness:.86,metalness:0});
    shade(x,"mask-col",HOLD+`
      if(yNight>.5)outgoingLight+=diffuseColor.rgb*vec3(1.,.80,.52)*.48;`);
    return x;
  };
  m.maskCol=makeMaskColumnMat();

  shade(m.plinth,"plinth",HOLD+`outgoingLight*=.84+.22*hsValue(q*1.3)+near*.16*(hsValue(q*60.)-.5)+.10*(hsValue(q*9.)-.5);
    outgoingLight=mix(outgoingLight,outgoingLight*vec3(1.22,1.19,1.14),.4*smoothstep(.55,.8,hsValue(vec2(q.x*5.,q.y*.9))));outgoingLight*=1.-.3*yLine(yNear(1.2,q.x),.006,fw)*step(abs(n.y),.6);`);
  shade(m.stone,"stone",HOLD+`outgoingLight*=.88+.20*hsValue(q*1.1)+near*.22*(hsValue(q*85.)-.5);outgoingLight*=1.+.25*smoothstep(.6,.95,n.y);`);
  shade(m.stepStone,"stepstone",HOLD+`
    outgoingLight*=.92+.12*hsValue(q*1.5)+near*.16*(hsValue(q*75.)-.5);
    outgoingLight*=1.-.22*yLine(yNear(1.1,P.x),.008,fw);
    float riser=step(abs(n.y),.5);
    outgoingLight*=mix(1.04,.84,riser);
    float nosing=step(.5,n.y)*yLine(yNear(.33,P.z-${f(D.ZN+.36)}),.032,fw)*step(${f(D.ZN+.30)},P.z)*step(P.z,${f(D.ZN+1.75)});
    outgoingLight*=1.-.28*nosing;`);
  shade(m.portalFrame,"portalframe",HOLD+`
    vec3 mir=hsStreet(hkPos,reflect(hsRay(),n));
    outgoingLight=mix(outgoingLight*(.90+.14*hsValue(q*2.2)),mir,.14*mix(1.,.15,yNight));`);
  shade(m.northDoor,"northdoor",HOLD+`
    outgoingLight*=.92+.10*hsValue(q*1.8)+near*.06*(hsValue(q*48.)-.5);
    outgoingLight*=mix(.86,1.,smoothstep(0.,.35,P.y));`);
  shade(m.p2Base,"p2base",HOLD+`
    outgoingLight*=.93+.10*hsValue(q*1.1)+near*.10*(hsValue(q*65.)-.5);
    outgoingLight*=1.-.24*yLine(min(yNear(1.45,q.x),yNear(1.8,q.y)),.012,fw);
    outgoingLight*=mix(.88,1.,smoothstep(0.,.45,P.y));`);
  shade(m.bronze,"bronze",HOLD+`
    vec3 rr=reflect(hsRay(),n);
    float grain=.92+.14*hsValue(vec2(q.x*6.,q.y*95.))+.08*(hsValue(q*3.5)-.5);
    outgoingLight=mix(outgoingLight*grain,hsStreet(hkPos,rr)*vec3(1.05,.92,.62),.28*mix(1.,.2,yNight));`);
  shade(m.door,"door",HOLD+`outgoingLight*=.93+.10*hsValue(q*vec2(.8,2.))-.16*exp(-P.y*2.4)*(.5+hsValue(q*vec2(6.,3.)));`);

  // ---- Roof of the hall: ribbed black sheets, faded grey, dust in the laps.
  shade(m.roofing,"roofing",HOLD+`
    float down=abs(P.x-${f(D.C)})*1.117,fz=fwidth(P.z)+1e-4;
    vec2 id=vec2(floor(P.z/.92),floor(down/2.35)+step(0.,P.x-${f(D.C)})*9.);
    float rib=.5+.5*cos(P.z*6.2832/.153);
    outgoingLight*=(.86+.26*hsHash(id)*.6+.22*hsValue(vec2(P.z*.5,down*.32)))*mix(1.,.72+.42*rib,1.-smoothstep(.03,.10,fz));
    outgoingLight*=1.-.35*yLine(yNear(2.35,down),.03,fw);
    outgoingLight=mix(outgoingLight,outgoingLight*vec3(1.5,1.42,1.3),.5*smoothstep(.55,.85,hsValue(vec2(P.z*3.1,down*.35)))*smoothstep(1.,9.,down));
    if(n.y<0.)outgoingLight*=.4;`);
  shade(m.flat,"flat",HOLD+`outgoingLight*=.80+.30*hsValue(q*.7)+.12*(hsValue(q*6.)-.5);outgoingLight*=1.-.25*yLine(min(yNear(1.1,q.x),yNear(1.1,q.y)),.02,fw);
    outgoingLight=mix(outgoingLight,outgoingLight*vec3(.55,.56,.5),smoothstep(.62,.8,hsValue(q*.35+7.)));`);

  // ---- 1895 Red Brick in English bond (42.jpg, 44.jpg, 46.jpg): warm sun-faded salmon-orange-red brick,
  // crisp pale grey-cream lime mortar, fine close-range brick grain, east-wall rainwater & moss streaks.
  const BRICK=HOLD+`
    float bh=.068,bl=.212;
    float row=floor(P.y/bh),odd=mod(row,2.),len=mix(bl,bl*.5,odd);
    float gx=q.x/len+(odd>.5?.25:0.);vec2 id=vec2(floor(gx),row);
    vec2 fr=vec2(fract(gx)*len,fract(P.y/bh)*bh),e=min(fr,vec2(len,bh)-fr);
    float hA=hsHash(id),hB=hsHash(id+37.);
    // Sun-faded salmon-terracotta, warm ochre-red & occasional kiln-darkened headers (42.jpg, 44.jpg).
    vec3 tone=mix(vec3(.82,.72,.64),vec3(1.16,1.02,.88),hA);
    tone=mix(tone,vec3(.58,.50,.48),step(.88,hB));tone=mix(tone,vec3(1.24,1.14,1.00),step(hB,.09));
    float patch0=hsValue(q*.55+5.),pale=smoothstep(.64,.84,hsValue(q*vec2(.8,1.1)+31.));
    tone*=.88+.22*patch0;tone=mix(tone,tone*vec3(1.12,1.14,1.14)+.02,pale*.32);
    // Fine crisp brick surface clay grain even at 1.5 m close-up (46.jpg).
    tone*=1.+near*(.18*(hsValue(q*145.)-.5)+.12*(hsValue(q*46.)-.5));
    // Crisp warm pale-grey lime mortar joints (7.5 mm), sharp close up and softly blended afar.
    float jw=mix(.0062,.0085,smoothstep(.004,.025,fw));
    float joint=1.-smoothstep(jw,jw+fw*.65,min(e.x,e.y));
    joint=max(joint*(1.-smoothstep(.014,.065,fw)),.24*smoothstep(.014,.065,fw));
    vec3 lime=vec3(1.36,1.42,1.44)*(.90+.18*hsValue(q*11.));
    outgoingLight*=mix(tone,lime,joint*.86);
    // Rainwater & moss weathering streaks below coping, eaves, rain hoppers & window sills (44.jpg east wall!).
    float a=hsValue(vec2(q.x*4.5,1.)),b=hsValue(vec2(q.x*16.,P.y*.65));
    float top=P.y>6.8?9.68-.56*abs(P.x-(${f(R.C)})):6.82,d=top-P.y;
    float drip=.76*smoothstep(.54,.84,a*.62+b*.42)*(1.-smoothstep(.15,2.4*a+.25,d))*step(0.,d)*step(3.6,P.y);
    float sillD=min(abs(P.y-4.28)<1.6&&P.y<4.30?4.30-P.y:9.,abs(P.y-1.05)<1.1&&P.y<1.08?1.08-P.y:9.);
    drip=max(drip,.42*smoothstep(.58,.86,a*.7+b*.35)*(1.-smoothstep(0.,1.1,sillD))*step(0.,sillD));
    // Strong authentic rainwater & olive-moss vertical streaks on east wall (44.jpg) & subtle streaking on gables.
    float moss=0.;
    if(n.x<-.6){
      float eStr=(exp(-pow((P.z+19.15)*3.4,2.))+.95*exp(-pow((P.z+22.45)*3.5,2.))+.70*exp(-pow((P.z+14.1)*4.2,2.)))*smoothstep(1.5,5.9,P.y)*(.55+.65*b);
      drip=max(drip,eStr);
      moss=smoothstep(.45,.85,eStr)*(hsValue(q*4.5));
    }
    if(abs(n.z)>.6)drip=max(drip,.48*smoothstep(.56,.84,hsValue(vec2(P.x*3.6,2.)))*smoothstep(6.2,9.2,P.y)*(.5+.5*b));
    outgoingLight=mix(outgoingLight,outgoingLight*vec3(.36,.38,.31),clamp(drip,0.,1.)*.60);
    outgoingLight=mix(outgoingLight,outgoingLight*vec3(.44,.52,.32),clamp(moss,0.,1.)*.45);
    // Warm sunlit weathered lime patina on NW dwarf yard wall (46.jpg) — crisp brick courses, never blurry pink.
    float some=hsHash(id+71.)*.55+hsValue(q*vec2(1.5,2.0)+3.)*.45;
    float wash=P.z>-10.65?.10+.16*smoothstep(.44,.80,some):smoothstep(1.5,.1,P.y)*smoothstep(.56,.78,some)*.38;
    outgoingLight=mix(outgoingLight,vec3(.78,.68,.58)*lum0*(.88+.20*hA),wash*.36*(1.-.65*joint));
    outgoingLight*=mix(.78,1.,smoothstep(0.,.38,P.y+.20*hsValue(q*vec2(2.,.1))));
    if(P.x>${f(R.W-R.v)}&&P.x<${f(R.W-.1)}&&P.y>3.7&&P.z<-10.9&&P.z>-22.7&&abs(n.y)<.5)outgoingLight*=.44;
    if(yNight>.5)outgoingLight+=diffuseColor.rgb*vec3(1.,.72,.42)*(P.x>${f(R.back)}&&P.x<${f(R.W-.05)}&&P.y>3.7&&P.y<6.9?.35:.05);`;
  shade(m.brick,"brick",BRICK);shade(m.brickDark,"brick",BRICK);
  m.arch=mat(0xb0684a,.93,0);shade(m.arch,"arch",HOLD+`outgoingLight*=(.82+.34*hsHash(floor(q*14.)))*(1.+near*.16*(hsValue(q*110.)-.5));`);
  // Non-stretching soldier-brick bevel cap for yard wall footing.
  m.brickCap=mat(0xb66e50,.92,0);
  shade(m.brickCap,"brickcap",HOLD+`
    float bx=floor(P.z/.106),bf=fract(P.z/.106)*.106,be=min(bf,.106-bf);
    float hA=hsHash(vec2(bx,7.));
    vec3 t0=mix(vec3(.84,.74,.65),vec3(1.16,1.04,.90),hA);
    float jt=1.-smoothstep(.005,.005+fw,be);
    outgoingLight*=mix(t0,vec3(1.34,1.40,1.42),jt*.84);`);
  // Fine crystalline pale-warm Hong Kong granite (clean fine grain up close in 46.jpg — ZERO leopard blotches!).
  shade(m.granite,"granite",HOLD+`
    float g1=hsValue(q*340.),g2=hsValue(q*135.+4.),g3=hsValue(q*28.+2.);
    outgoingLight*=.92+.11*hsValue(q*1.8)+.06*(g3-.5)+near*(.10*(g1-.5)+.09*(g2-.5));
    outgoingLight=mix(outgoingLight,outgoingLight*vec3(.68,.69,.65),.45*smoothstep(.45,.82,hsValue(vec2(q.x*2.6,q.y*.9)+13.))*(.32+.68*smoothstep(.45,.90,n.y)));`);
  // ---- Aged dark clay roll tiles (42.jpg, 44.jpg): muted weathered dark clay with subtle mossy overlaps.
  const TILE=HOLD+`
    float s0=P.x-(${f(R.C)}),down=abs(s0)*1.15,c=down/.245,row=floor(P.z/.256+.5);vec2 id=vec2(floor(c),row+step(0.,s0)*77.);
    outgoingLight*=.76+.30*hsHash(id)+.14*(hsValue(vec2(P.z*.7,down*.6))-.5);
    outgoingLight*=1.-.42*smoothstep(.80,.98,fract(c))*(1.-smoothstep(.03,.14,fw));
    outgoingLight=mix(outgoingLight,outgoingLight*vec3(.42,.44,.40),.68*smoothstep(.54,.80,hsValue(vec2(P.z*1.9,down*.5)+3.)));
    if(n.y<0.)outgoingLight*=.5;`;
  shade(m.tile,"tile",TILE);shade(m.tileRoll,"tile",TILE);
  shade(m.wood,"wood",HOLD+`if(P.x>${f(R.W-R.v-.4)}&&P.x<${f(R.W-.36)}&&P.y>3.7&&P.y<7.&&P.z<-10.9&&P.z>-22.7)outgoingLight*=.45;outgoingLight*=.8+.35*hsValue(vec2(q.x*38.,q.y*1.3))+.16*hsValue(q*3.);outgoingLight*=1.-.5*yLine(yNear(.145,q.x),.008,fw);`);
  shade(m.deck,"deck",HOLD+`outgoingLight*=.30+.16*hsValue(q*3.);`);

  // ---- Phase 2 High Block: refined brushed silver-grey anodized metallic perforated panels (NO chaotic B&W snow!).
  shade(m.screen,"screen",HOLD+`
    vec2 mod0=vec2(n.x*n.x>.5?1.45:${f((A.x1-A.x0)/6)},1.84);
    vec2 s=vec2(q.x-(n.x*n.x>.5?${f(A.z0)}:${f(A.x0)}),P.y-${f(A.g)});
    vec2 id=floor(s/mod0),r=s-id*mod0,e=min(r,mod0-r);
    float edge=min(e.x,e.y);
    // Fine regular micro-perforation dot mesh + gentle restrained architectural wave (smooth & architectural, zero camo noise).
    vec2 cellP=fract(s*24.)-.5;
    float microDot=1.-smoothstep(.22,.36,length(cellP));
    float wave=.45+.40*hsValue(s*vec2(.55,.42)+3.)+.15*hsValue(s*1.6+9.);
    float perfNear=step(.05,edge)*microDot*(.32+.58*wave);
    float perfFar=step(.05,edge)*(.22+.18*wave+.05*(hsHash(id+5.)-.5));
    float hole=mix(perfNear,perfFar,smoothstep(.008,.045,fw));
    bool strip=n.x>.6&&P.z<${f(A.z0+1.9)}&&P.y<${f(A.g+11.03)};
    if(strip){hole=.52*smoothstep(.45,.62,fract(P.y/.115))*step(.04,edge);hole=mix(hole,.24,smoothstep(.02,.07,fw));}
    // Satin brushed anodized cool silver-grey aluminum with restrained sky reflection.
    vec3 rr=reflect(hsRay(),normalize(n+vec3((hsHash(id)-.5)*.015,(hsHash(id+9.)-.5)*.015,0.)));
    vec3 skyMir=hsStreet(hkPos,rr)*vec3(.94,.98,1.04);
    vec3 metalBase=mix(outgoingLight*(.94+.07*hsHash(id)+near*.03*(hsValue(vec2(q.x*160.,q.y*6.))-.5)),skyMir,.14*mix(1.,.15,yNight));
    vec3 cavity=vec3(.34,.39,.44)*lum0*1.08;
    outgoingLight=mix(metalBase,cavity,hole*.52);
    float frame=yLine(edge,.032,fw);
    outgoingLight=mix(outgoingLight,vec3(.82,.85,.88)*lum0,frame*.55);
    outgoingLight*=1.-.28*yLine(edge,.012,fw);
    if(yNight>.5)outgoingLight+=vec3(.95,.86,.70)*hole*(.14+.18*hsHash(vec2(floor(s.y/7.35),4.)))*step(P.y,${f(A.top-1)});`);

  // ---- Phase 2 High Block South & West: satin/brushed matte silver-grey aluminum panels (08.jpg — NOT mirror-grey!).
  shade(m.panel,"panel",HOLD+`
    vec2 mod0=vec2(1.45,1.84),s=vec2(q.x-(abs(n.x)>.5?${f(A.z0)}:${f(A.x0)}),P.y-${f(A.g)}),id=floor(s/mod0),r=s-id*mod0,e=min(r,mod0-r);
    vec3 rr=reflect(hsRay(),normalize(n+vec3((hsHash(id)-.5)*.015,(hsHash(id+9.)-.5)*.015,0.)));
    vec3 skyMir=hsStreet(hkPos,rr)*vec3(.96,.98,1.02);
    outgoingLight=mix(outgoingLight*(.93+.10*smoothstep(-.1,.7,rr.y)+.04*(hsHash(id+2.)-.5)),skyMir,.10*mix(1.,.12,yNight));
    outgoingLight*=1.+near*.05*(hsValue(vec2(q.x*180.,q.y*5.))-.5);
    outgoingLight*=1.-.38*yLine(min(e.x,e.y),.014,fw);
    outgoingLight*=1.-.06*smoothstep(.6,.9,hsValue(vec2(q.x*4.,q.y*.15)));`);

  // ---- Phase 2 Low Block: refined matte charcoal micro-perforated architectural metal mesh over dark tinted glass!
  // Clean fine micro-perforation dot-mesh + subtle architectural wave (ZERO chaotic B&W TV static/snow!).
  const VEIL_EXPR=`
    vec2 sp=vec2(abs(n.x)>.5?P.z-${f(A.c1)}:P.x-${f(A.x0)},P.y-.12);
    // Fine 3.2 cm architectural circular/diamond perforation grid with subtle wave modulation.
    vec2 grid=fract(sp*31.)-.5;
    float dotOpen=1.-smoothstep(.24,.38,length(grid));
    float wave=.45+.35*hsValue(sp*vec2(.9,.65)+5.)+.20*hsValue(sp*2.2+13.);
    bool topTier=P.y>5.68;
    float openNear=dotOpen*(topTier?.28:.58)*(0.65+0.45*wave)*step(abs(n.y),.5);
    float openFar=(topTier?.14:.34)*(0.72+0.36*wave)*step(abs(n.y),.5);
    float hole=mix(openNear,openFar,smoothstep(.008,.040,fw));`;
  shade(m.veil,"veil",HOLD+VEIL_EXPR+`
    vec3 rr=reflect(hsRay(),n);
    vec3 glassy=mix(vec3(.11,.15,.19),hsStreet(hkPos,rr)*vec3(.72,.80,.88),.38);
    if(topTier)glassy*=.35;
    vec3 rib=outgoingLight*(.90+.12*hsValue(sp*8.));
    outgoingLight=mix(rib,glassy*mix(1.,.14,yNight)+vec3(1.,.82,.54)*yNight*(topTier?.04:.34)*(.5+.5*hsHash(floor(vec2(sp.x/1.45,0.))+3.)),hole);`);
  // Opaque architectural veil panel (depthWrite:true!) used on Tiers 2–3 & non-probe G/F bays so eye-near NEVER clips inside!
  m.veilSolid=mat(0x1b1e22,.46,.32);
  shade(m.veilSolid,"veil-solid",HOLD+VEIL_EXPR+`
    vec3 rr=reflect(hsRay(),n);
    vec3 skyGlass=mix(vec3(.13,.17,.22),hsStreet(hkPos,rr)*vec3(.70,.78,.86),.36);
    vec3 warmRoom=vec3(.30,.24,.17)*lum0*(.75+.35*hsHash(floor(vec2(sp.x/1.45,floor(P.y/3.45)))+7.));
    vec3 behind=topTier?vec3(.07,.08,.09)*lum0:mix(warmRoom,skyGlass,.62);
    vec3 ribCol=vec3(.085,.092,.100)*(1.+.16*smoothstep(.1,.8,rr.y))*lum0*1.25;
    float bayWarm=.35+.65*hsHash(floor(vec2(sp.x/1.45,0.))+5.);
    outgoingLight=mix(ribCol,behind*mix(1.,.16,yNight)+vec3(.96,.78,.48)*yNight*(topTier?.03:.36*bayWarm),hole);`);
  // Transparent micro-perforated screen panel (depthWrite:false) used ONLY over G/F Bay 2 (x = 3.10..4.55) so Spatial Probe #6 hits foyer wall at 9.07 m!
  m.veilScreen=mat(0x1b1e22,.46,.32,{transparent:true,depthWrite:false,side:T.DoubleSide});
  shade(m.veilScreen,"veil-screen",HOLD+VEIL_EXPR+`
    vec3 rr=reflect(hsRay(),n);
    vec3 skyGlass=mix(vec3(.13,.17,.22),hsStreet(hkPos,rr)*vec3(.70,.78,.86),.36);
    vec3 ribCol=vec3(.085,.092,.100)*(1.+.16*smoothstep(.1,.8,rr.y))*lum0*1.25;
    float bayWarm=.35+.65*hsHash(floor(vec2(sp.x/1.45,0.))+5.);
    outgoingLight=mix(ribCol,skyGlass*mix(1.,.16,yNight)+vec3(.96,.78,.48)*yNight*.32*bayWarm,hole);
    diffuseColor.a=mix(.92,.44,hole);`);

  // Translucent south glass gable material so interior steel roof trusses behind it show clearly (06.jpg).
  m.southGlass=mat(0x7c8b92,.18,.08,{transparent:true,depthWrite:false,side:T.DoubleSide});
  shade(m.southGlass,"south-glass",`vec3 n=yN,ray=hsRay();if(dot(n,ray)>0.)n=-n;vec2 q=yFace(hkPos,n);
    float fr=(.18+.65*pow(1.-abs(dot(n,ray)),3.5))*mix(1.,.22,yNight);
    vec3 mir=hsStreet(hkPos,reflect(ray,n))*vec3(.84,.90,.95);
    vec3 baseCol=mix(vec3(.30,.36,.40),mir,fr)*mix(1.,.20,yNight);
    outgoingLight=baseCol;diffuseColor.a=clamp(.38+fr*.42,.34,.76);`);

  shade(m.green,"green",HOLD+`outgoingLight*=.58+.68*hsValue(q*4.5)+.38*(hsValue(q*21.)-.5);`);
  shade(m.pv,"pv",HOLD+`vec2 e=vec2(yNear(1.02,q.x),yNear(1.7,q.y));outgoingLight+=vec3(.05,.08,.13)*smoothstep(.2,1.,n.y);
    outgoingLight=mix(outgoingLight,vec3(.5),yLine(min(e.x,e.y),.03,fw)*.6);outgoingLight*=1.-.3*yLine(min(yNear(.17,q.x),yNear(.17,q.y)),.006,fw);`);
  shade(m.cage,"cage",HOLD+`vec3 mir=hsStreet(hkPos,reflect(hsRay(),n));outgoingLight=mix(outgoingLight*(.85+.25*hsValue(q*.5)),mir,.22*mix(1.,.1,yNight));
    outgoingLight*=1.-.16*hsValue(vec2(q.x*7.,q.y*.6));if(yNight>.5)outgoingLight+=vec3(.10,.11,.12)*exp(-max(P.y-5.4,0.)*.4);`);
  shade(m.white,"white",HOLD+`outgoingLight*=.94+.07*hsValue(q*1.3);`);shade(m.steel,"galv",HOLD+`outgoingLight*=.86+.22*hsValue(q*vec2(9.,2.));`);
  shade(m.grey,"greypaint",HOLD+`outgoingLight*=.88+.18*hsValue(q*2.1);`);shade(m.greyDoor,"greypaint",HOLD+`outgoingLight*=.88+.18*hsValue(q*2.1);`);
  shade(m.pipe,"pipe",HOLD+`outgoingLight*=.80+.30*hsValue(vec2(q.x*20.,q.y*1.1));`);shade(m.louvre,"louvre",HOLD+`outgoingLight*=.8+.5*hsValue(vec2(q.x*2.,q.y*30.));`);

  // ---- Rooms seen through glass, warm and dim; stronger at night.
  shade(m.lobby,"lobby",HOLD+`outgoingLight=diffuseColor.rgb*(.12+.04*hsValue(q*.8)+.02*n.y)*(1.+5.2*yNight);`);
  // Glass one can look through: the mirror of the street over the room behind.
  m.window=mat(0x9fb0b2,.1,0,{transparent:true,depthWrite:false});
  shade(m.window,"window",`vec3 n=yN,ray=hsRay();if(dot(n,ray)>0.)n=-n;vec2 q=yFace(hkPos,n);vec2 sheet=floor(q/vec2(.62,.9));
    vec2 tilt=(vec2(hsHash(sheet),hsHash(sheet+9.))-.5)*.03+(vec2(hsValue(q*.8),hsValue(q*.7+5.))-.5)*.04;
    vec3 t=normalize(vec3(n.z,0.,-n.x)+1e-5),r=reflect(ray,normalize(n+t*tilt.x+vec3(0.,tilt.y,0.)));
    float fr=(.20+.80*pow(1.-abs(dot(n,ray)),4.))*mix(1.,.22,yNight);
    vec3 col=hsStreet(hkPos,r)*fr*mix(1.,.15,yNight)+.014*hsValue(q*vec2(9.,1.3))*hkStrength;float al=clamp(fr+.20,0.,.96);outgoingLight=col/al;diffuseColor.a=al;`);
  // Deeper, darker reflective glazing for Theatre main entrance doors & High Block south/west windows.
  m.portalGlass=mat(0x1b262c,.08,0,{transparent:true,depthWrite:false});
  shade(m.portalGlass,"portal-glass",`vec3 n=yN,ray=hsRay();if(dot(n,ray)>0.)n=-n;vec2 q=yFace(hkPos,n);vec2 sheet=floor(q/vec2(1.45,1.84));
    vec2 tilt=(vec2(hsHash(sheet),hsHash(sheet+9.))-.5)*.025;
    vec3 t=normalize(vec3(n.z,0.,-n.x)+1e-5),r=reflect(ray,normalize(n+t*tilt.x+vec3(0.,tilt.y,0.)));
    float fr=(.36+.64*pow(1.-abs(dot(n,ray)),3.2))*mix(1.,.22,yNight);
    vec3 darkTint=vec3(.035,.050,.064);
    vec3 col=mix(darkTint,hsStreet(hkPos,r)*vec3(.86,.94,1.02),fr)*mix(1.,.22,yNight);
    float al=clamp(mix(.66,.95,fr)*mix(1.,.55,yNight),.34,.96);
    outgoingLight=col;diffuseColor.a=al;`);

  const lamps=[];
  L.lamp=(day,after)=>{const x=new T.MeshBasicMaterial();x.userData.levels=[new T.Color(...day),new T.Color(...after)];x.color.copy(x.userData.levels[0]);lamps.push(x);return x;};
  m.bulb=L.lamp([.80,.74,.60],[1.7,1.35,.85]);m.down=L.lamp([1.0,.82,.56],[1.6,1.2,.7]);m.led=L.lamp([.55,.56,.55],[1.6,1.5,1.25]);
  // A painted sheet: frames and signs. The wordings are traced to photographs in the notes.
  L.sheet=(parent,e,u,y,t,w,h,paint,{px=512,rough=.6,metal:met=0,clear=false,both=false}={})=>{
    const map=hk.canvas(px,Math.max(16,Math.round(px*h/w)),paint);
    const x=new T.MeshStandardMaterial({map,roughness:rough,metalness:met,...(clear?{transparent:true,alphaTest:.3}:{}),...(both?{side:T.DoubleSide}:{})});
    shade(x,clear?"sheet-cut":"sheet",HOLD);
    const o=new T.Mesh(new T.PlaneGeometry(w,h),x);o.position.set(...e.pt(u,y,t));o.rotation.y=e.r;parent.add(o);return o;
  };
  return{setNight(on){night.value=on?1:0;for(const x of lamps)x.color.copy(x.userData.levels[on?1:0]);}};
};
