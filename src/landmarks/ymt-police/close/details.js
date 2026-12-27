// Close range only: arches, windows, arcades, entrance, signs and weathering of the Old Yau Ma Tei Police Station.
// Photographs are named by their number in shots/ymt-police/refs; most were taken on 20 January 2026.
window.ymtPoliceDetails=(kit,ctx)=>{
  const {T,hk,pi,mat,metal,emit,box,tube,beam,edge,body,base,roof,ground}=kit;
  const {
    stucco,stuccoShade,trim,dado,dadoLow,banded,darkMetal,tiles,acBox,blueIron,
    newWall,newTrim,paving,tarmac,winGlass,doorGlass,
    innerDark,warmGlow,Y,eWing,nWing,frontBay,CX,CZ,eavesDark,winFrame,innerWall,eArcNE,nArcNE,southEnd,L_IN,R_IN,P_L,P_R,porticoArc,flatRoof,innerDado,ceiling
  }=ctx;

  const poleBlue=mat(0x4596c8,.45,.10);
  const gateBlue=mat(0x47749f,.55,.12,{emissive:0x47749f,emissiveIntensity:.24});
  const frameBlue=mat(0x54789a,.6,.08,{emissive:0x54789a,emissiveIntensity:.28});
  const stepStone=mat(0x9a9188,.92,.01),totSide=mat(0xa97d9b,.64,.04),totFoot=mat(0x4b4a78,.6,.05);
  const recess=mat(0xb9bec2,.85,.02,{emissive:0xb9bec2,emissiveIntensity:.14});
  const woodDoor=mat(0x6b4a32,.7,.02,{emissive:0x6b4a32,emissiveIntensity:.6}),grateDark=mat(0x55575a,.8,.2),doorPanel=mat(0x4a3322,.75,.02,{emissive:0x4a3322,emissiveIntensity:.35});
  const camWhite=mat(0xd9dcde,.5,.05),curtain=mat(0x8f8d85,.9,0),blind=mat(0x7d8286,.85,0),lit=mat(0xd8d2be,.6,0,{emissive:0xe8dfc4,emissiveIntensity:.35});
  // Brushed stainless steel, warm grey with soft vertical glints (30.jpg, 46.jpg).
  const brushed=(c,W,H)=>{
    const g=c.createLinearGradient(0,0,W,0);
    for(const [k,v] of [[0,"#a69c90"],[.18,"#cfc8bd"],[.32,"#a89f94"],[.52,"#ddd8cf"],[.66,"#b0a79b"],[.84,"#d2ccc2"],[1,"#a39a8e"]]) g.addColorStop(k,v);
    c.fillStyle=g;c.fillRect(0,0,W,H);const q=hk.rng?hk.rng(7):Math.random;
    for(let y=0;y<H;y+=1){c.fillStyle=`rgba(${y%3?255:40},${y%3?250:36},${y%3?240:30},${(.02+.07*q()).toFixed(3)})`;c.fillRect(0,y,W,1);}
  };
  const stainless=new T.MeshStandardMaterial({color:0xffffff,roughness:.34,metalness:.22,map:hk.canvas(256,256,brushed)});

  // Metre-scale procedural GLSL finishes (stable in both map and viewer coordinates)
  const noise=`float hkNoise(vec2 p);
  float ymtGrain(vec2 p){
    vec2 i=floor(p),a=fract(p);a=a*a*(3.-2.*a);
    return mix(mix(hkNoise(i),hkNoise(i+vec2(1,0)),a.x),
               mix(hkNoise(i+vec2(0,1)),hkNoise(i+vec2(1,1)),a.x),a.y)-.5;
  }
  // Metres along the wall and up it, whichever way the wall faces: the two wings stand at an angle.
  vec2 ymtWall(vec3 p){
    // Rounded, because the derivative jitters from pixel to pixel and p is tens of metres long.
    vec3 n=floor(normalize(cross(dFdx(p),dFdy(p)))*250.+.5)/250.;float l=length(n.xz);
    return l<.3?p.xz:vec2(dot(p.xz,vec2(n.z,-n.x)/l),p.y);
  }`;
  const render=`
      vec2 q=ymtWall(hkPos);float close1=1.-smoothstep(.004,.03,length(fwidth(q)));
      // Hand-floated render under many coats of paint: soft hollows, brush marks, fine grit.
      outgoingLight*=1.+ymtGrain(q*3.1)*.05+ymtGrain(q*vec2(9.,13.))*.05+close1*(ymtGrain(q*70.)*.16+ymtGrain(q*vec2(150.,24.))*.07);`;
  for(const m of [stucco,stuccoShade,trim,recess,dadoLow]) hk.shader(m,"ymt-stucco",render,{},noise);
  // Granite slabs 0.9 by 0.6 m; cast-iron slots in the drains.
  hk.shader(stepStone,"ymt-slabs",render+`
      vec2 g=hkPos.xz/vec2(.9,.6);g.x+=mod(floor(g.y),2.)*.5;vec2 k=(.5-abs(fract(g)-.5))*vec2(.9,.6);float px=max(length(fwidth(hkPos.xz)),1e-4);
      outgoingLight*=(.92+.16*hkNoise(floor(g)))*(1.-.42*(1.-smoothstep(.004,.004+px,min(k.x,k.y)))*min(1.,.012/px+.25));`,{},noise);
  hk.shader(grateDark,"ymt-drain",`vec2 d=hkPos.xz-vec2(${CX.toFixed(3)},${(CZ-.91).toFixed(3)});float s=hkPos.z<${(CZ+.45).toFixed(2)}&&abs(hkPos.x-(${CX.toFixed(3)}))<1.6?hkPos.x/.045:atan(d.x,d.y)*5.1/.045,w=fwidth(s);
      outgoingLight*=mix(mix(.30,1.,smoothstep(.40,.50,abs(fract(s)-.5)*1.4)),.60,smoothstep(.3,.9,w));`,{},noise);
  // Seen from the street the arcades are dark; to somebody standing in them they are light (48.jpg against 09.jpg and
  // 12.jpg). So what is inside dims with the distance of the viewer.
  const view=kit.root.userData.facade?.view,seen={hkEye:{value:view?.eye??new T.Vector3()},hkAtlas:view?.onMap??{value:false}};
  const EYE="uniform bool hkAtlas;uniform vec3 hkEye;\n"+noise,dusk=(near,far)=>`outgoingLight=min(outgoingLight,vec3(.80));outgoingLight*=hkAtlas?.55:mix(1.14,${far.toFixed(2)},smoothstep(${near.toFixed(1)},${(near+9).toFixed(1)},length(hkWorld-cameraPosition)));`;
  // No sun reaches in, and the scene's sunlight would leak along the edges, so these take their own even light, less
  // of it towards the ceiling, and each side of a moulding its own tone.
  const facet="vec3 hkN=normalize(cross(dFdx(hkPos),dFdy(hkPos)));",even=k=>facet+`outgoingLight=totalEmissiveRadiance*${k.toFixed(2)};`;
  // Uneven repainting, large and soft (12.jpg). The shared weathering is left off here: it would darken them a second time.
  const worn="{vec2 w=ymtWall(hkPos);outgoingLight*=1.+ymtGrain(w*.7)*.09+ymtGrain(w*2.3+7.)*.06;}";
  hk.shader(innerWall,"ymt-inside",even(.52)+"outgoingLight*=1.-.16*smoothstep(2.4,3.6,hkPos.y);"+worn+render+dusk(4.5,.22),seen,EYE);
  hk.shader(innerDado,"ymt-inside-low",even(.62)+"outgoingLight*=.80+.20*smoothstep(0.,.7,hkPos.y);"+worn+render+dusk(4.5,.22),seen,EYE);
  hk.shader(ceiling,"ymt-ceiling",even(2.3)+"outgoingLight*=abs(hkN.y)>.5?1.:.80+.14*abs(hkN.x);"+render+dusk(4.,.13),seen,EYE);
  // Mouldings and pipes on an arcade wall: full tone facing out, darker on the flanks, darkest underneath.
  const onWall=new Map(),relief=(e,colour,round)=>{
    const o=e.pt(0,0,1).map((v,i)=>v-e.pt(0,0,0)[i]),key=[colour,round?1:0,...o.map(v=>v.toFixed(3))].join();
    if(!onWall.has(key)){
      const m=mat(colour,.8,.02,{emissive:colour,emissiveIntensity:.53});onWall.set(key,m);
      hk.shader(m,"ymt-relief"+key,facet+`float f=dot(hkN.xz,vec2(${o[0].toFixed(4)},${o[2].toFixed(4)}));
        outgoingLight=totalEmissiveRadiance*${round?"mix(.40,1.05,smoothstep(.15,.95,f))":"(f>.8?1.02:hkN.y<-.25?.40:hkN.y>.25?.90:.58)"};`+dusk(4.5,.22),seen,EYE);
    }
    return onWall.get(key);
  };
  // Steel windows: nearly black glass that mirrors bits of sky and the blocks across the street, each pane at its own angle.
  hk.shader(winGlass,"ymt-glass",`
      vec2 q=ymtWall(hkPos),id=floor(q/vec2(.51,.465));float a=hkNoise(id),b=hkNoise(id+31.);
      vec3 n=normalize(inverseTransformDirection(normal,viewMatrix)+vec3(a-.5,b-.5,a-b)*.07),v=normalize(hkWorld-(hkAtlas?hkEye:cameraPosition)),r=reflect(v,n);
      float az=atan(r.z,r.x)*11.,roofs=.16+.42*hkNoise(vec2(floor(az),3.)),line=.75+.5*step(.45,fract(r.y*34.));
      vec3 seenIn=mix(vec3(.13,.128,.124)*line*(.6+.8*hkNoise(vec2(floor(az),7.))),vec3(.66,.69,.72),smoothstep(roofs-.012,roofs+.012,r.y));
      seenIn*=(.35+1.1*a)*(.72+.5*fract(q.y/.465));
      float f=.13+.55*pow(1.-abs(dot(n,v)),4.);
      outgoingLight=vec3(.0105,.0108,.0112)*(.7+.7*b)+seenIn*f;
    `,seen,EYE);
  // Joints every 335 mm counted from the top of the painted pier base: a dark V with a lit lower lip. They stop on
  // level faces, so the crown of an arch stays plain.
  const PITCH=.335;
  hk.shader(banded,"ymt-banded",render+`
      float up=abs(normalize(cross(dFdx(hkPos),dFdy(hkPos))).y),py=max(fwidth(hkPos.y),1e-4),j=(fract((hkPos.y-${Y.pierDado.toFixed(3)})/${PITCH}+.5)-.5)*${PITCH};
      float cut=(1.-smoothstep(.013,.013+py,abs(j)))*min(1.,.030/py),lip=(1.-smoothstep(.010,.010+py,abs(j+.024)))*min(1.,.02/py);
      outgoingLight*=1.-step(up,.6)*step(${(Y.pierDado+.05).toFixed(2)},hkPos.y)*(.58*cut-.07*lip);
    `,{},noise);
  // Expanded steel mesh over the arcade windows (19.jpg).
  const meshBlue=mat(0x8f9290,.7,.1,{emissive:0x8f9290,emissiveIntensity:1.1});
  hk.shader(meshBlue,"ymt-mesh",`
    vec2 p=ymtWall(hkPos),q=p*vec2(52.,76.),c=abs(fract(vec2(q.x+q.y,q.x-q.y)*.5)-.5);float fw=length(fwidth(q));
    // Behind the mesh a darker window with pale bars shows through.
    float bars=max(smoothstep(.43,.46,abs(fract(p.x*2.1)-.5)),smoothstep(.44,.465,abs(fract(p.y*1.55)-.5)));
    outgoingLight*=mix(mix(.42+.42*bars,1.,smoothstep(.28,.40,max(c.x,c.y))),.70+.22*bars,smoothstep(.22,.55,fw));`+dusk(5.,.42),seen,EYE);
  // Faded blue paint, chipped down to grey along the edges (19.jpg).
  hk.shader(frameBlue,"ymt-frame",`
    vec2 q=ymtWall(hkPos);float chip=smoothstep(.40,.48,ymtGrain(q*24.)+ymtGrain(q*61.)*.5);
    outgoingLight=mix(outgoingLight*(1.+ymtGrain(q*9.)*.25),vec3(dot(outgoingLight,vec3(.33)))*1.5,chip*.75);
  `+dusk(5.,.34),seen,EYE);
  hk.shader(blind,"ymt-blind",`float s=fract(hkPos.y/.055);outgoingLight*=mix(.62+.55*smoothstep(.0,.8,s)*(1.-smoothstep(.85,1.,s)),.86,smoothstep(.2,.8,fwidth(hkPos.y)/.055));`,{},noise);
  hk.shader(curtain,"ymt-curtain",`vec2 q=ymtWall(hkPos);outgoingLight*=.86+.16*sin(q.x*62.+sin(q.x*17.)*2.)+.05*ymtGrain(q*6.);`,{},noise);
  hk.shader(dado,"ymt-dado",`
    vec2 q=ymtWall(hkPos);
    float sc=ymtGrain(q*34.)*.10+ymtGrain(q*7.)*.06;
    float baseWear=exp(-max(q.y,0.)*3.5)*.14;
    outgoingLight*=1.+sc-baseWear;
  `,{},noise);
  hk.shader(tiles,"ymt-tiles",`
    vec2 q=hkPos.xz;
    float flute=sin((q.x*1.1+q.y*1.1)*22.)*.06;
    float mott=ymtGrain(q*3.5)*.14+ymtGrain(q*14.)*.10;
    outgoingLight*=.96+flute+mott;
  `,{},noise);
  for(const m of [newWall,newTrim]){
    hk.shader(m,"ymt-1950s",`
      vec2 q=ymtWall(hkPos);
      float form=ymtGrain(q*28.)*.12+ymtGrain(q*vec2(3.5,.5))*.09;
      outgoingLight*=.98+form;
    `,{},noise);
  }
  hk.shader(tarmac,"ymt-tarmac",`
    vec2 q=hkPos.xz;
    float agg=ymtGrain(q*45.)*.18+ymtGrain(q*2.2)*.08;
    outgoingLight*=.96+agg;
  `,{},noise);

  // A sign: the picture is on the front, the edges are plain.
  const plain=new Map([[0x5fb0d8,mat(0x5fb0d8,.45,.05,{emissive:0x5fb0d8,emissiveIntensity:.38})]]);
  function signPlate(parent,e,u,y,t,w,h,paint,rough=.46,metalness=.08,dep=0.04,side=0x55595c,glow=0){
    if(!plain.has(side)) plain.set(side,mat(side,.5,.1));
    const front=new T.MeshStandardMaterial({map:hk.canvas(512,Math.max(128,Math.round(512*h/w)),paint),roughness:rough,metalness}),q=plain.get(side);
    if(glow){front.emissive.set(0xffffff);front.emissiveMap=front.map;front.emissiveIntensity=glow;}
    const mesh=new T.Mesh(new T.BoxGeometry(w,h,dep),[q,q,q,q,front,q]);
    mesh.position.set(...e.pt(u,y,t));mesh.rotation.y=e.r;mesh.castShadow=mesh.receiveShadow=true;parent.add(mesh);
    return front;
  }

  // Letters painted or fixed straight on to the wall: no plate behind them.
  const letters=(e,u,y,w,h,paint,t=0.025)=>{
    const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshStandardMaterial({map:hk.canvas(512,Math.round(512*h/w),paint),transparent:true,alphaTest:.35,roughness:.6}));
    m.position.set(...e.pt(u,y,t));m.rotation.y=e.r;m.receiveShadow=true;base.add(m);
  };

  // ---- Arches. One flat wall with the openings cut through it; the joints fan out from each opening and turn level to
  // meet those of the piers (07.jpg, 36.jpg, 51.jpg). `half` is half the panel, `arches` their centres.
  const archWall=[];
  function archPanel(half,centres,a,b,spring){
    const top=Y.gfTop,s=new T.Shape();s.moveTo(-half,0);
    for(const c of centres){s.lineTo(c-a,0);s.lineTo(c-a,spring);s.absellipse(c,spring,a,b,pi,0,true);s.lineTo(c+a,0);}
    s.lineTo(half,0);s.lineTo(half,top);s.lineTo(-half,top);
    const geo=new T.ExtrudeGeometry(s,{depth:Y.pierD,bevelEnabled:false,curveSegments:14}),px=1024/(half*2),head=Y.f1Top?3.90:0;
    const map=hk.canvas(1024,Math.round(top*px),(c,W,H)=>{
      c.fillStyle="#fff";c.fillRect(0,0,W,H);c.lineJoin="round";
      const X=x=>(x+half)*px,V=y=>H-y*px,first=Math.ceil((spring-Y.pierDado)/PITCH)*PITCH+Y.pierDado,lines=[];
      for(let y=Y.pierDado+PITCH;y<first-.01;y+=PITCH) lines.push([[-half,y],[half,y]]);
      lines.push([[-half,head],[half,head]]);
      for(const [i,m] of centres.entries()) for(const k of [-1,1]){
        const next=centres[i+k],stop=next===undefined?k*half:(m+next)/2,within=x=>k>0?Math.min(x,stop):Math.max(x,stop);
        [2,20,38,54,68,82].forEach((deg,n)=>{
          const t=deg*pi/180,p=[m+k*a*Math.cos(t),spring+b*Math.sin(t)],level=n<4?first+n*PITCH:head,y=Math.min(level,head);
          let x=p[0]+k*(y-p[1])/Math.tan(t),yy=y;if(n===0) x=p[0];
          if((x-stop)*k>0){yy=p[1]+(stop-p[0])*k*Math.tan(t);lines.push([p,[stop,yy]]);return;}
          lines.push(n<4?[p,[x,y],[within(k*99),y]]:[p,[x,y]]);
        });
      }
      for(const [style,w,dy] of [["rgba(255,255,255,1)",.03,.022],["#6f7276",.026,0]]){
        c.strokeStyle=style;c.lineWidth=w*px;
        for(const l of lines){c.beginPath();l.forEach(([x,y],i)=>c[i?"lineTo":"moveTo"](X(x),V(y-dy)));c.stroke();}
      }
    });
    map.wrapS=map.wrapT=T.ClampToEdgeWrapping;map.repeat.set(1/(half*2),1/top);map.offset.set(.5,0);map.anisotropy=8;
    const face=mat(0xb9bec2,.85,.02,{map,emissive:0xb9bec2,emissiveMap:map,emissiveIntensity:.10});hk.shader(face,"ymt-stucco",render,{},noise);archWall.push(face);
    return {geo,face};
  }
  const place=({geo,face},e,u)=>{const o=new T.Mesh(geo,[face,banded]);o.position.set(...e.pt(u,0,-Y.pierD));o.rotation.y=e.r;o.castShadow=o.receiveShadow=true;body.add(o);};
  const triple=archPanel(2.63,[-1.62,0,1.62],.53,.53,2.45),ends=new Map();
  function arcadeEndArch(e){
    const k=e.w.toFixed(2);if(!ends.has(k)) ends.set(k,archPanel(e.w/2,[0],1.08,.72,2.36));
    place(ends.get(k),e,0);
    for(const s of [-1,1]) e.panel(body,dadoLow,s*(1.08+(e.w/2-1.08)/2),Y.pierDado/2,-Y.pierD/2,e.w/2-1.05,Y.pierDado,Y.pierD+.03);
  }
  function pavilionTripleArch(e,u){
    place(triple,e,u);
    for(const s of [-1,1]){
      e.panel(body,dadoLow,u+s*.81,Y.pierDado/2,-Y.pierD/2,.59,Y.pierDado,Y.pierD+.03);
      e.panel(body,dadoLow,u+s*2.39,Y.pierDado/2,-Y.pierD/2,.49,Y.pierDado,Y.pierD+.03);
    }
  }

  // ---- Slender columns between the pavilion windows, half columns at the ends: a square plinth on the ledge, a shaft
  // up to the cornice mouldings, and a scroll on each side of the head (08.jpg, 36.jpg, 51.jpg).
  const scroll=new T.CylinderGeometry(1,1,1,12).rotateX(pi/2),hub=new T.CylinderGeometry(1,1,1,8).rotateX(pi/2);
  function pavilionColumns(e,pu){
    for(const c of [-2.43,-.81,.81,2.43]) for(const [y0,y1] of [[Y.gfTop+.10,Y.f1Top-.18],[Y.f1Top+.20,Y.f2Top-.14]]){
      const u=pu+c,t=-.05,p=(y,r,h,r2=r)=>tube(body,trim,...e.pt(u,y,t),r,h,r2,20);
      e.panel(body,trim,u,y0+.10,t,.42,.36,.38);p(y0+.31,.175,.07);p(y0+.37,.155,.06,.145);
      p((y0+.40+y1-.22)/2,.135,y1-y0-.62,.112);p(y1-.23,.135,.05);
      e.panel(body,trim,u,y1-.14,t,.24,.13,.27);e.panel(body,trim,u,y1-.04,t,.40,.07,.34);
      for(const s of [-1,1]){emit(body,trim,scroll,...e.pt(u+s*.135,y1-.150,t),.070,.070,.27,e.r);emit(body,trim,hub,...e.pt(u+s*.135,y1-.150,t),.045,.045,.290,e.r);emit(body,trim,hub,...e.pt(u+s*.135,y1-.150,t),.020,.020,.310,e.r);}
    }
  }

  // ---- Windows: what is seen through each one differs (26.jpg, 51.jpg).
  let count=0;const pick=n=>{const v=Math.sin(++count*127.1+n)*43758.5;return v-Math.floor(v);};
  const lean=new T.Quaternion(),turnY=new T.Quaternion(),X1=new T.Vector3(1,0,0),Y1=new T.Vector3(0,1,0);
  function dress(e,u,yBot,w,h,wallT,vent){
    const k=pick(1),top=h-vent-.08,t=wallT+.072;
    const hang=(m,share,part=1,side=0)=>e.panel(body,m,u+side*(w-.1)*(1-part)/2,yBot+.04+top-top*share/2,t,(w-.1)*part,top*share,.004);
    if(k<.24) hang(blind,.35+.6*pick(2));
    else if(k<.42) hang(curtain,1,.34+.3*pick(3),pick(4)<.5?-1:1);
    else if(k<.52) hang(curtain,.5+.4*pick(3));
    else if(k<.62) for(const s of [-1,1]) e.panel(body,lit,u+s*w*.21,yBot+top*.80,t,w*.26,.05,.004);
    if(!vent&&w<1.3&&pick(5)<.16){
      // A top-hung light pushed open.
      const q=new T.Quaternion().multiplyQuaternions(turnY.setFromAxisAngle(Y1,e.r),lean.setFromAxisAngle(X1,-.62)),y=yBot+h-.40,o=wallT+.22,x=u+(pick(6)<.5?-1:1)*w/4;
      emit(body,winFrame,box1,...e.pt(x,y,o),w/2-.06,.44,.035,q);emit(body,winGlass,box1,...e.pt(x,y,o),w/2-.14,.36,.045,q);
    }
  }
  const box1=new T.BoxGeometry();
  // Window air-conditioner: grille, bracket, drain hose (06.jpg, 08.jpg).
  const grille=new T.MeshStandardMaterial({roughness:.6,map:hk.canvas(256,160,(c,W,H)=>{
    c.fillStyle="#d9dadb";c.fillRect(0,0,W,H);c.fillStyle="#3b3f42";c.fillRect(14,14,W-28,H-28);
    c.strokeStyle="#c3c6c8";c.lineWidth=2.4;for(let x=-H;x<W+H;x+=11){c.beginPath();c.moveTo(x,14);c.lineTo(x+H,H-14);c.moveTo(x+H,14);c.lineTo(x,H-14);c.stroke();}
    c.strokeStyle="#d9dadb";c.lineWidth=15;c.strokeRect(7,7,W-14,H-14);
  })});
  const card=new T.PlaneGeometry(1,1);
  function acUnit(e,u,y,t){
    const w=.66,h=.42,d=.50;
    e.panel(body,acBox,u,y,t+d/2,w,h,d);emit(body,grille,card,...e.pt(u,y,t+d+.004),w-.02,h-.02,1,e.r);
    for(const s of [-1,1]){beam(body,darkMetal,e.pt(u+s*.27,y-.23,t),e.pt(u+s*.27,y-.23,t+d+.04),.03);beam(body,darkMetal,e.pt(u+s*.27,y-.60,t),e.pt(u+s*.27,y-.24,t+d-.06),.025);}
    beam(body,darkMetal,e.pt(u+.22,y-.2,t+.12),e.pt(u+.40,y-1.75,t-.02+.06),.018);
  }

  const lattice=new T.MeshStandardMaterial({color:0xffffff,roughness:.55,metalness:.1,alphaTest:.42,side:T.DoubleSide,emissive:0x4078ab,emissiveIntensity:.35,map:hk.canvas(512,896,(c,W,H)=>{
    c.strokeStyle="#4078ab";
    for(let k=0;k<=16;k++){c.lineWidth=k%2?5:9;c.beginPath();c.moveTo(k*W/16,0);c.lineTo(k*W/16,H);c.stroke();}
    c.lineWidth=6;for(let y=-1;y<9;y++) for(let k=0;k<8;k++){const x=k*W/8,h=H/8,t=y*h+20;c.beginPath();c.moveTo(x,t);c.lineTo(x+W/8,t+h);c.moveTo(x+W/8,t);c.lineTo(x,t+h);c.stroke();}
  })});

  // ---- Arcades. Mesh screens in blue frames, the head divided in three (19.jpg, 20.jpg).
  const wt=-Y.arcD+0.045;
  function arcadeScreen(e,wu){
    e.panel(body,innerDark,wu,2.46,wt-0.02,1.36,1.94,0.06);
    e.panel(body,meshBlue,wu,2.46,wt+0.012,1.32,1.90,0.02);
    for(const k of [-1,1]){
      e.panel(body,frameBlue,wu+k*0.665,2.46,wt+0.02,0.06,2.00,0.04);
      e.panel(body,frameBlue,wu,2.46+k*0.965,wt+0.02,1.38,0.06,0.04);
      e.panel(body,frameBlue,wu+k*0.42,3.17,wt+0.02,0.045,0.46,0.035);
    }
    e.panel(body,frameBlue,wu,2.93,wt+0.02,1.34,0.06,0.035);
  }
  // Wall foot in darker paint, with gaps where the doors are; pipes and cables on the wall (09.jpg, 19.jpg).
  function arcadeDado(e,a,b,doors){
    let from=a;
    for(const u of [...doors,b+.82]){const to=u-.82;if(to>from) e.panel(body,innerDado,(from+to)/2,Y.dado/2,-Y.arcD+.03,to-from,Y.dado,.05);from=u+.82;}
    for(const y of [3.44,3.50]) beam(body,ceiling,e.pt(a+.3,y,-Y.arcD+.05),e.pt(b-.3,y,-Y.arcD+.05),.022);
    for(const t of [-Y.arcD+.09,-Y.pierD-.05]) for(const [k,o] of [[0,.16],[.09,.09]]) e.panel(body,ceiling,(a+b)/2,Y.arcClear-.05-k,t,b-a-1.4,.09,o);
  }
  const dome=new T.SphereGeometry(1,14,8,0,pi*2,0,pi/2).rotateX(pi);
  const cctv=(e,u)=>{e.panel(body,camWhite,u,3.40,wt+.06,.16,.18,.12);e.panel(body,camWhite,u,3.34,wt+.22,.05,.05,.26);tube(body,camWhite,...e.pt(u,3.30,wt+.34),.10,.10,.10,16);emit(body,innerDark,dome,...e.pt(u,3.26,wt+.34),.085,.085,.085,0);};
  const conduit=(e,u,low=.05)=>{
    const up=relief(e,0xf0efea,true),down=relief(e,0xb4b4b2,true),clip=relief(e,0xe6e4de);
    tube(body,up,...e.pt(u,(3.46+Y.dado)/2,wt+.06),.030,3.46-Y.dado,.030,12);tube(body,down,...e.pt(u,(Y.dado+low)/2,wt+.06),.030,Y.dado-low,.030,12);
    for(const y of [.9,2.1,3.2]) e.panel(body,clip,u,y,wt+.045,.085,.035,.06);e.panel(body,clip,u,3.40,wt+.05,.11,.13,.08);
  };
  // Direction signs, white on navy: 09.jpg at the south end, 12.jpg beside the first gate.
  const wayTo=(e,u,y,lines,arrow)=>signPlate(base,e,u,y,wt+.05,.72,.52,(c,W,H)=>{
    c.fillStyle="#1d2740";c.fillRect(0,0,W,H);c.fillStyle="#e9eaea";c.textAlign="center";
    lines.forEach(([text,size,at])=>{c.font=`bold ${size}px ${/[a-z]/i.test(text)?"sans-serif":'"Noto Sans TC",sans-serif'}`;c.fillText(text,W/2,H*at,W*.9);});
    c.fillRect(W*.36,H*arrow-7,W*.18,14);c.beginPath();c.moveTo(W*.53,H*arrow-22);c.lineTo(W*.66,H*arrow);c.lineTo(W*.53,H*arrow+22);c.fill();
    for(const x of [.05,.95]) for(const y of [.07,.93]){c.beginPath();c.arc(W*x,H*y,5,0,7);c.fill();}
  },.5,.05,.015,0x1d2740);
  // Lit poster cases for the cinema exhibition on the Canton Road side (16.jpg, 19.jpg). The film posters are not
  // copied: each case holds a plain sheet in a different colour.
  function posterCase(e,u,k){
    const tones=["#8a4034","#39707c","#97804a","#465286","#77777a"];
    signPlate(base,e,u,2.17,wt+0.07,0.74,1.40,(c,W,H)=>{
      c.fillStyle="#17191b";c.fillRect(0,0,W,H);c.strokeStyle="#33373a";c.lineWidth=8;c.strokeRect(4,4,W-8,H-8);c.fillStyle="#2a2d30";c.fillRect(0,H*.155,W,5);
      c.textAlign="center";c.font="bold 34px sans-serif";c.fillStyle="#e0b02c";c.fillText("NOW SHOWING",W/2,H*0.10,W*.42);
      c.font="bold 27px sans-serif";c.fillStyle="#3c9a72";c.fillText("即日",W*0.225,H*0.10);c.fillText("放映",W*0.775,H*0.10);
      for(const x of [.05,.86]) for(let i=0;i<4;i++) c.fillRect(W*x,H*(.074+i*.009),W*.09,3);
      const g=c.createLinearGradient(0,H*0.19,W*0.6,H);g.addColorStop(0,"#d6d0c0");g.addColorStop(0.4,tones[k]);g.addColorStop(1,"#2b2e33");
      c.fillStyle=g;c.fillRect(W*0.09,H*0.185,W*0.82,H*0.775);
    },.35,.05,0.13,0x17191b,.35);
      }

  // Arched doorway: a moulded band in the wall's own two colours, a barred fanlight, a plain transom (12.jpg).
  const bandShape=(r,w,yc)=>{const q=new T.Shape();q.moveTo(-r-w,Y.dado);q.lineTo(-r-w,yc);q.absarc(0,yc,r+w,pi,0,true);q.lineTo(r+w,Y.dado);q.lineTo(r,Y.dado);q.lineTo(r,yc);q.absarc(0,yc,r,0,pi,false);q.lineTo(-r,Y.dado);return q;};
  const doorBand=new T.ExtrudeGeometry(bandShape(.55,.27,2.53),{depth:.10,bevelEnabled:false,curveSegments:18}),doorBead=new T.ExtrudeGeometry(bandShape(.74,.08,2.53),{depth:.15,bevelEnabled:false,curveSegments:18});
  const lip=new T.ExtrudeGeometry(bandShape(.55,.06,2.53),{depth:.135,bevelEnabled:false,curveSegments:18}),key=new T.Shape([[-.075,0],[.075,0],[.13,.40],[-.13,.40]].map(q=>new T.Vector2(...q))),keystone=new T.ExtrudeGeometry(key,{depth:.18,bevelEnabled:false});
  const fan=new T.CircleGeometry(.55,24,0,pi),hoop=new T.RingGeometry(.50,.55,24,1,0,pi);
  const DW=1.10,DH=2.24;
  function arcadeInnerBay(e,uc,bayW,idx,isNorth){
    // Cross beam on small brackets at each pier, and a tube light hung across the passage (09.jpg, 20.jpg).
    const ub=uc-bayW/2;
    e.panel(body,ceiling,ub,Y.arcClear-0.11,-Y.arcD/2-.2,0.34,0.24,Y.arcD-Y.pierD+.3);e.panel(body,ceiling,ub,Y.arcClear-0.02,-Y.arcD/2-.2,0.50,0.08,Y.arcD-Y.pierD+.3);
    e.panel(body,ceiling,ub,Y.arcClear-0.30,-Y.arcD+.10,0.26,0.20,0.16);
    e.panel(body,camWhite,uc,Y.arcClear-.07,-Y.arcD/2-.3,.17,.06,1.30);
    beam(body,lamp,e.pt(uc,Y.arcClear-.125,-Y.arcD/2-.92),e.pt(uc,Y.arcClear-.125,-Y.arcD/2+.32),.038);

    const hasDoor=(!isNorth&&(idx===2||idx===5))||(isNorth&&(idx===1||idx===3));
    if(!hasDoor){
      for(const s of [-1,1]) arcadeScreen(e,uc+s*1.22);
      conduit(e,uc+(idx%2?-.49:.49));
      if(!isNorth) posterCase(e,uc,idx*37%5);
      if(idx===0||idx===4) cctv(e,uc+2.05);
      return;
    }
    const band=relief(e,0xe3e0d9);
    for(const g of [doorBand,doorBead,lip]) emit(body,band,g,...e.pt(uc,0,wt-.045),1,1,1,e.r);emit(body,band,keystone,...e.pt(uc,3.03,wt-.045),1,1,1,e.r);
    for(const s of [-1,1]){e.panel(body,innerDado,uc+s*.685,Y.dado/2,wt+.005,.27,Y.dado,.10);e.panel(body,innerDado,uc+s*.78,Y.dado/2,wt+.03,.08,Y.dado,.15);}
    emit(body,meshBlue,fan,...e.pt(uc,2.53,wt-.01),1,1,1,e.r);emit(body,gateBlue,hoop,...e.pt(uc,2.53,wt+.02),1,1,1,e.r);
    for(let b=-4;b<=4;b++){const x=b*.105,h=Math.sqrt(.53*.53-x*x);e.panel(base,gateBlue,uc+x,2.53+h/2,wt+.012,.022,h,.022);}
    e.panel(base,gateBlue,uc,2.55,wt+.012,DW,.05,.03);
    e.panel(body,innerWall,uc,2.385,wt+.0,DW,.29,.07);
    if(isNorth&&idx===3){
      // One leaf in a steel frame under a transom light, a narrow fixed light beside it, a straight pull bar (43.jpg).
      e.panel(base,reportGlass,uc,DH/2,wt-.01,DW,DH,.03);
      for(const [u,y,w,h,t] of [[-.51,DH/2,.08,DH,.03],[.51,DH/2,.08,DH,.03],[0,DH-.03,DW,.07,.03],[0,1.80,DW,.06,.03],[.31,.88,.05,1.76,.03],
        [-.09,1.71,.72,.09,.045],[-.44,.88,.045,1.70,.045],[.255,.88,.045,1.70,.045],[-.09,.06,.72,.10,.045]]) e.panel(base,stainless,uc+u,y,wt+t,w,h,.05);
      e.panel(base,stainless,uc+.17,.98,wt+.11,.032,.82,.032);for(const y of [.66,1.30]) e.panel(base,stainless,uc+.17,y,wt+.08,.025,.025,.07);
      signPlate(base,e,uc,2.50,wt+.12,1.46,.60,brushed,.32,.2,.12,0xb3aba0);
      badge(e,uc,2.50,wt+.185,.42);
      // 43.jpg (2016)
      letters(e,uc-1.62,2.02,1.36,0.98,(c,W,H)=>{
        c.fillStyle="#2b3c55";c.textAlign="center";
        c.font="bold 74px serif";c.fillText("油麻地",W/2,H*0.20);c.fillText("報案中心",W/2,H*0.42);
        c.font="bold 47px sans-serif";c.fillText("YAU MA TEI",W/2,H*0.60);c.fillText("REPORTING CENTRE",W/2,H*0.75);
        c.font="bold 24px sans-serif";c.fillText("廣東道627號",W/2,H*0.89);c.fillText("627 Canton Road",W/2,H*0.97);
      },wt+0.04);
    }else{
      e.panel(base,woodDoor,uc,DH/2,wt-.02,DW,DH,.04);
      for(const s of [-1,1]) for(const [y,h] of [[.55,.7],[1.55,.9]]) e.panel(base,doorPanel,uc+s*.27,y,wt+.0,.36,h,.012);
      // Folding lattice gate (10.jpg, 12.jpg).
      const m=new T.Mesh(new T.PlaneGeometry(DW,DH),lattice);m.position.set(...e.pt(uc,DH/2,wt+.07));m.rotation.y=e.r;m.castShadow=true;base.add(m);
      for(const [u,w] of [[-.53,.05],[0,.05],[.53,.05]]) e.panel(base,gateBlue,uc+u,DH/2,wt+.07,w,DH,.04);
      e.panel(base,gateBlue,uc,DH-.02,wt+.07,DW,.05,.05);
      if(!isNorth){posterCase(e,uc-1.36,idx===2?3:0);if(idx===2) wayTo(e,uc-1.36,1.16,[["TO REPORT ROOM",56,.30],["往報案室",50,.55]],.78);}
    }
    conduit(e,uc+1.08);
  }
  const reportGlass=mat(0x15171a,.12,.1);
  const lamp=mat(0xf1f1ec,.4,0,{emissive:0xffffff,emissiveIntensity:.12});

  // The force's badge in dark blue relief: flower, wreath, harbour and ribbon, drawn from 46.jpg and cut out in layers
  // so that it has an edge.
  const badgeMap=hk.canvas(640,640,(c,W,H)=>{
    const ink="#333f5e",hi="#5c6a8c",lo="#1f2841",x0=W/2,path=(f,fill=ink)=>{c.beginPath();f();c.fillStyle=fill;c.fill();c.lineWidth=4;c.strokeStyle=hi;c.stroke();};
    // ribbon
    path(()=>{c.moveTo(40,420);c.lineTo(120,436);c.quadraticCurveTo(x0,640,W-120,436);c.lineTo(W-40,420);c.lineTo(W-66,476);c.lineTo(W-52,516);c.quadraticCurveTo(x0,720,52,516);c.lineTo(66,476);c.closePath();});
    c.strokeStyle=lo;c.lineWidth=6;for(const x of [206,W-206]){c.beginPath();c.moveTo(x,502);c.lineTo(x-(x<x0?8:-8),584);c.stroke();}
    c.fillStyle="#8c98b4";c.textAlign="center";c.textBaseline="middle";
    const say=(t,x,y,a,f)=>{c.save();c.translate(x,y);c.rotate(a);c.font=f;c.fillText(t,0,0);c.restore();};
    say("香港",132,512,.42,"bold 40px serif");say("警察",W-132,512,-.42,"bold 40px serif");
    say("HONG KONG",x0,556,0,"bold 27px serif");say("POLICE",x0,586,0,"bold 27px serif");
    // wreath
    for(const k of [-1,1]) for(let i=0;i<9;i++) for(const o of [-1,1]){
      const a=pi/2-k*(.22+i*.29),r=176+o*17,x=x0+Math.cos(a)*r,y=296+Math.sin(a)*r;c.save();c.translate(x,y);c.rotate(a+k*(-pi/2)+o*k*.38);path(()=>c.ellipse(0,0,37,15,0,0,7),o>0?ink:"#2c3754");c.strokeStyle=lo;c.beginPath();c.moveTo(-28,0);c.lineTo(28,0);c.stroke();c.restore();
    }
    // harbour
    path(()=>c.arc(x0,296,136,0,7),"#2b3551");c.save();c.beginPath();c.arc(x0,296,126,0,7);c.clip();
    c.strokeStyle=hi;c.lineWidth=3;for(const [x,w,y] of [[208,30,268],[240,24,222],[266,34,246],[302,28,204],[332,36,236],[370,26,214],[398,32,256]]){c.fillStyle=ink;c.fillRect(x,y,w,338-y);c.strokeRect(x,y,w,338-y);for(let v=y+12;v<336;v+=12){c.beginPath();c.moveTo(x+4,v);c.lineTo(x+w-4,v);c.stroke();}}
    for(let i=0;i<6;i++){c.beginPath();for(let x=190;x<450;x+=4)c.lineTo(x,352+i*13+Math.sin(x*.09+i)*3);c.stroke();}c.restore();
    c.lineWidth=7;c.strokeStyle=hi;c.beginPath();c.arc(x0,296,131,0,7);c.stroke();
    // bauhinia
    for(let i=0;i<5;i++){const a=-pi/2+i*pi*.4;c.save();c.translate(x0,96);c.rotate(a);path(()=>{c.moveTo(6,0);c.bezierCurveTo(26,-40,70,-34,84,4);c.bezierCurveTo(66,22,36,26,6,0);});c.beginPath();c.moveTo(16,0);c.quadraticCurveTo(44,-12,70,2);c.stroke();c.restore();}
  });
  const badgeMat=new T.MeshStandardMaterial({map:badgeMap,alphaTest:.5,roughness:.45,metalness:.15,side:T.DoubleSide}),badgeEdge=new T.MeshStandardMaterial({map:badgeMap,color:0x8890a0,alphaTest:.5,roughness:.6,side:T.DoubleSide});
  function badge(e,u,y,t,size){
    for(let i=0;i<4;i++) emit(base,i<3?badgeEdge:badgeMat,card,...e.pt(u,y,t+i*.009*Math.min(1,size)),size,size,1,e.r);
  }

  // 5. Main NE Corner Semi-Circular Portico (Blender ymtPortico + ymtCrest + Clear Doorway & Signage + Flagpole)
  function porticoAssembly(){
    // Beam, painted edge and low parapet swept round the arc (28.jpg, 51.jpg). Radii and heights in metres.
    const sweep=(m,profile)=>{
      const n=48,rings=profile.map(([q])=>porticoArc(q,n)),pos=[],idx=[];
      for(let k=0;k+1<profile.length;k++) for(let i=0;i<=n;i++) for(const q of [k,k+1]) pos.push(rings[q][i][0],profile[q][1],rings[q][i][1]);
      for(let k=0;k+1<profile.length;k++) for(let i=0;i<n;i++){const a=k*2*(n+1)+i*2;idx.push(a,a+2,a+1,a+1,a+2,a+3);}
      const g=new T.BufferGeometry();g.setAttribute("position",new T.Float32BufferAttribute(pos,3));g.setIndex(idx);g.computeVertexNormals();
      const o=new T.Mesh(g,m);o.castShadow=o.receiveShadow=true;base.add(o);
    };
    sweep(trim,[[4.28,3.90],[4.28,3.32],[4.70,3.32],[4.70,3.76],[4.75,3.80],[4.76,3.87],[4.82,3.92],[4.94,3.97],[4.94,4.03]]);
    sweep(eavesDark,[[4.90,4.02],[5.02,4.02],[5.02,4.17],[4.66,4.19]]);
    sweep(trim,[[4.72,4.16],[4.72,4.60],[4.79,4.62],[4.79,4.70],[4.50,4.71],[4.50,4.25]]);
    const under=[...porticoArc(4.40,28),P_R,P_L];
    kit.slab(base,ceiling,under,3.72,.16);kit.slab(base,flatRoof,[...porticoArc(4.62,28),P_R,P_L],4.10,.20);

    // Sky-blue steel box, the letters cut through it like a stencil (33.jpg, 49.jpg).
    signPlate(base,frontBay,-0.05,3.63,3.93,1.42,0.50,(c,W,H)=>{
      c.fillStyle="#62b4dc";c.fillRect(0,0,W,H);c.strokeStyle="#4c97c2";c.lineWidth=5;c.strokeRect(9,9,W-18,H-18);
      c.font="bold 128px sans-serif";c.textBaseline="middle";c.textAlign="center";
      [..."POLICE"].forEach((ch,i)=>{const x=W*(.13+[0,.155,.315,.425,.565,.735][i]);c.fillStyle="#17212a";c.fillText(ch,x,H*.54-2);c.fillStyle="#3b454c";c.fillText(ch,x+3,H*.54+4);
        c.fillStyle="#62b4dc";if("POC".includes(ch)) c.fillRect(x-4,H*.08,9,H*.86);else c.fillRect(x-40,H*(ch==="I"?.51:.42),80,ch==="I"?6:8);});
    },.38,.10,0.24,0x5fb0d8);

    // Doors: brushed steel head and jambs, two leaves with full-height pull bars, a fixed light on each side, set in a
    // moulded surround. Behind the glass: warm bulbs, a yellow sign and the street mirrored (30.jpg, 33.jpg, 49.jpg).
    const inside=new T.MeshStandardMaterial({roughness:.18,metalness:.05,map:hk.canvas(768,720,(c,W,H)=>{
      const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,"#241c16");g.addColorStop(.45,"#1b1d20");g.addColorStop(.72,"#3a3c3e");g.addColorStop(1,"#5b5a57");c.fillStyle=g;c.fillRect(0,0,W,H);
      const q=hk.rng(31);c.filter="blur(6px)";
      for(let i=0;i<9;i++){c.fillStyle=`rgba(${70+q()*60|0},${62+q()*50|0},${54+q()*44|0},${(.18+q()*.22).toFixed(2)})`;c.beginPath();c.ellipse(q()*W,H*(.50+q()*.12),10+q()*8,H*(.16+q()*.06),0,0,7);c.fill();}
      c.fillStyle="#0b0c0e";c.fillRect(W*.10,H*.08,W*.10,H*.86);c.fillRect(W*.80,H*.08,W*.09,H*.86);
      for(let i=0;i<30;i++){c.fillStyle=`rgba(255,${190+q()*40|0},110,.9)`;c.beginPath();c.arc(W*(i+.5)/30,H*(.045+q()*.03),4+q()*4,0,7);c.fill();}
      c.filter="none";c.fillStyle="#d9a516";c.fillRect(W*.535,H*.125,W*.185,H*.055);c.fillStyle="#3a2a08";c.font="bold 19px sans-serif";c.textAlign="center";c.textBaseline="middle";c.fillText("TICKET BOX",W*.6275,H*.154,W*.155);
    })});
    inside.emissive.set(0xffffff);inside.emissiveMap=inside.map;inside.emissiveIntensity=.30;
    const pane=new T.Mesh(new T.PlaneGeometry(2.42,2.30),inside);pane.position.set(...frontBay.pt(0,1.16,-.02));pane.rotation.y=frontBay.r;base.add(pane);
    for(const s of [-1,1]){
      for(const [u,w,d] of [[1.225,.07,.10],[.64,.035,.05],[.015,.028,.05]]) frontBay.panel(base,stainless,s*u,1.18,.02,w,2.36,d);
      tube(base,stainless,...frontBay.pt(s*.085,1.12,.09),.019,1.86,.019,12);
      for(const y of [.24,2.0]) frontBay.panel(base,stainless,s*.085,y,.05,.022,.022,.08);
      frontBay.panel(base,dado,s*1.45,Y.dado/2,.055,.38,Y.dado,.11);frontBay.panel(base,recess,s*1.45,(Y.dado+3.22)/2,.05,.38,3.22-Y.dado,.10);
      frontBay.panel(base,recess,s*1.60,(Y.dado+3.30)/2,.07,.07,3.30-Y.dado,.14);frontBay.panel(base,dado,s*1.60,Y.dado/2,.075,.07,Y.dado,.15);
    }
    frontBay.panel(base,recess,0,3.52,.03,3.3,.46,.03);frontBay.panel(base,stainless,0,.05,.02,2.44,.09,.05);
    frontBay.panel(base,recess,0,3.09,.05,2.56,.26,.10);frontBay.panel(base,recess,0,3.26,.07,3.27,.08,.14);
    signPlate(base,frontBay,0,2.65,0.05,2.52,0.58,(c,W,H)=>{
      brushed(c,W,H);c.textAlign="center";c.textBaseline="middle";c.font='700 82px "Kaiti TC","STKaiti","Noto Serif TC",serif';
      [..."油蔴地警署"].forEach((ch,i)=>{const x=W*(.16+i*.17);c.fillStyle="rgba(60,50,42,.45)";c.fillText(ch,x+4,H*.53+4);c.fillStyle="#1b1a1a";c.fillText(ch,x,H*.53);c.strokeStyle="#1b1a1a";c.lineWidth=2.5;c.strokeText(ch,x,H*.53);});
    },.30,.22,0.07,0xa69c90,.35);

    // Badge and number on the wall left of the doors; the name in raised letters on the wall right of them (01.jpg, 48.jpg).
    const wallL=edge([L_IN[0],L_IN[2]],P_L),wallR=edge(P_R,[R_IN[0],R_IN[2]]);
    // Light comes back off the forecourt on to the walls under the canopy.
    for(const [w,a,b] of [[wallL,-.45,wallL.w/2],[wallR,-wallR.w/2,.30]]) w.panel(base,recess,(a+b)/2,(Y.dado+3.74)/2,.008,b-a,3.74-Y.dado,.02);
    for(const s of [-1,1]) frontBay.panel(base,recess,s*2.15,(Y.dado+3.74)/2,.008,1.04,3.74-Y.dado,.02);
    badge(wallL,0.55,2.62,0.03,0.74);
    signPlate(base,wallL,0.55,2.02,0.03,0.62,0.30,(c,W,H)=>{
      brushed(c,W,H);c.fillStyle="#3a2f2a";c.textAlign="center";
      c.font="bold 54px serif";c.fillText("廣東道六二七號",W/2,H*0.43);
      c.font="bold 54px sans-serif";c.fillText("627 Canton Road",W/2,H*0.82,W*.86);
      for(const x of [.04,.96]) for(const y of [.09,.91]){c.beginPath();c.arc(W*x,H*y,8,0,7);c.fill();}
    },.35,.2,0.02,0xa69c90);
    // The history notice below it, brass on a brown board (30.jpg, wording 50.jpg): the two headings and the signature
    // are lettered, the text is too small to copy.
    wallL.panel(base,woodDoor,0.55,1.26,0.055,0.68,0.50,0.03);
    signPlate(base,wallL,0.55,1.26,0.075,0.60,0.42,(c,W,H)=>{
      const g=c.createLinearGradient(0,0,W,H);g.addColorStop(0,"#b8924a");g.addColorStop(.5,"#d0ab5e");g.addColorStop(1,"#a98440");c.fillStyle=g;c.fillRect(0,0,W,H);c.fillStyle="#2a2013";c.textAlign="center";
      c.font="bold 19px serif";c.fillText("The Old Yau Ma Tei Police Station",W*0.38,H*0.13);
      c.font="bold 13px serif";c.fillText("ANTIQUITIES AND MONUMENTS OFFICE,",W*0.38,H*0.88);c.fillText("DEVELOPMENT BUREAU",W*0.38,H*0.93);
      c.font="bold 26px serif";[..."舊油麻地警署"].forEach((ch,i)=>c.fillText(ch,W*0.93,H*(0.16+i*0.075)));
      const q=hk.rng(5);c.globalAlpha=.7;for(let y=.20;y<.80;y+=.028) for(let x=.08;x<(y>.74?.4:.68);){const w=.008+q()*.035;c.fillRect(W*x,H*y,W*w,5);x+=w+.009;}
      for(let i=0;i<7;i++) for(let y=.14;y<(i===1?.4:.80);y+=.034) c.fillRect(W*(.715+i*.027),H*y,8,8);c.globalAlpha=1;
    },.4,.25,0.02,0x8a6a34);
    for(const [t,tone] of [[.026,"#6a7076"],[.036,"#4a5157"],[.046,"#23292f"]]) letters(wallR,-0.76,2.46,1.36,1.88,(c,W,H)=>{
      c.fillStyle=tone;c.textAlign="center";
      c.font="900 142px serif";c.fillText("油蔴地",W/2,H*0.19,W*.84);c.fillText("警署",W/2,H*0.385,W*.6);
      c.font="bold 104px sans-serif";c.fillText("YAU MA TEI",W/2,H*0.60,W*.99);c.fillText("POLICE",W/2,H*0.76,W*.80);c.fillText("STATION",W/2,H*0.92,W*.90);
    },t);

    // Stone floor level with the paving, a curved drain round its edge and a straight one at the doors (28.jpg, 30.jpg).
    kit.slab(ground,stepStone,[...porticoArc(5.02,28),P_R,P_L],-0.02,.034);
    const ring=(q0,q1,y)=>{const n=48,a=porticoArc(q0,n),b=porticoArc(q1,n);for(let i=0;i<n;i++) kit.face(ground,grateDark,[a[i][0],y,a[i][1]],[b[i][0],y,b[i][1]],[b[i+1][0],y,b[i+1][1]],[a[i+1][0],y,a[i+1][1]]);};
    ring(5.02,5.25,.018);frontBay.panel(ground,grateDark,0,.012,.26,3.1,.012,.13);

    // Blue flagpole on a tripod, on the portico roof.
    tube(base,poleBlue,...frontBay.pt(-0.36,6.44,3.40),0.048,4.30,0.034,10);
    for(const a of [-0.6,0.6,pi]) beam(base,poleBlue,frontBay.pt(-0.36+Math.sin(a)*0.55,4.72,3.40+Math.cos(a)*0.40),frontBay.pt(-0.36,5.30,3.40),0.032);
    tube(base,trim,...frontBay.pt(-0.36,8.62,3.40),0.075,0.12,0.075,10);

    hk.contact(ground,CX,0.03,CZ+2.2,8.4,4.6,.35);
  }

  // Painted drainpipes: round, with collars, hoppers and the bundle to the right of the entrance (02.jpg, 28.jpg, 36.jpg, 51.jpg).
  const rod=new T.CylinderGeometry(1,1,1,10),up=new T.Vector3(0,1,0);
  function pipe(e,r,...pts){
    const P=pts.map(([u,y,t=e.out??0.12])=>new T.Vector3(...e.pt(u,y,t)));
    for(let i=0;i+1<P.length;i++){
      const d=P[i+1].clone().sub(P[i]),l=d.length(),q=new T.Quaternion().setFromUnitVectors(up,d.normalize()),mid=P[i].clone().lerp(P[i+1],.5);
      emit(body,trim,rod,mid.x,mid.y,mid.z,r,l+r*1.4,r,q);
      for(let k=0.5;k<l;k+=1.75){const c=P[i].clone().addScaledVector(d,k);emit(body,trim,rod,c.x,c.y,c.z,r*1.32,0.09,r*1.32,q);}
    }
  }
  const hopper=(e,u,y,t=0.14)=>{e.panel(body,trim,u,y,t,0.27,0.20,0.24);e.panel(body,trim,u,y+0.12,t,0.33,0.06,0.29);};
  function pipework(){
    const L=edge([L_IN[0],L_IN[2]],P_L),R=edge(P_R,[R_IN[0],R_IN[2]]);L.out=R.out=.18;const lw=L.w/2,rw=R.w/2;
    // Right of the entrance: two stacks come down in the corner, cross at the cornice line and go on as a bundle.
    pipe(R,.05,[-rw+.12,11.3],[-rw+.12,8.46],[.62,8.46],[.62,.15]);
    pipe(R,.065,[-rw+.28,11.3],[-rw+.28,8.20],[.78,8.20],[.78,.15]);
    hopper(R,.97,7.78);pipe(R,.075,[.97,7.7],[.97,.15]);
    for(const [y,r] of [[5.16,.05],[4.98,.065],[4.78,.05]]) pipe(R,r,[.30,y,.18],[rw+.30,y,.18]);
    // Left of it.
    pipe(L,.055,[-lw+.52,11.3],[-lw+.52,4.10]);hopper(L,-lw+.52,3.98);pipe(L,.055,[-lw+.52,3.9],[-lw+.52,.15]);
    // Beside the pavilions, on Canton Road and on Public Square Street.
    const uE=eWing.w/2-7.36,uN=-nWing.w/2+7.36,arch=eWing.w/2-3.65-.82;
    pipe(eWing,.055,[uE,11.2,.12],[uE,8.1,.12]);pipe(eWing,.065,[uE,7.3,.12],[uE,4.45,.12],[uE-1.1,4.45,.12]);
    hopper(eWing,arch,3.84,.13);pipe(eWing,.035,[arch,3.76,.12],[arch,.15,.12]);
    pipe(nWing,.055,[uN,11.2,.12],[uN,8.1,.12]);pipe(nWing,.065,[uN,7.3,.12],[uN,4.75,.12],[uN+.55,4.45,.12],[uN+.55,3.80,.12]);
    // South end wall.
    const uS=southEnd.w/2-3.92;pipe(southEnd,.06,[uS,11.2],[uS,8.1]);pipe(southEnd,.06,[uS,7.4],[uS,.2]);
  }

  // 6. Verified exterior details: street signs, AMO plaque, HKTB purple totem, guardrail, floodlights & downpipes
  function finishDetails(){
    signPlate(base,eWing,eWing.w/2-0.52,4.72,0.27,0.72,0.34,(c,W,H)=>{
      c.fillStyle="#f1f3f4";c.fillRect(0,0,W,H);
      c.strokeStyle="#20252a";c.lineWidth=14;c.strokeRect(8,8,W-16,H-16);
      c.fillStyle="#181c20";c.textAlign="center";
      c.font="bold 46px sans-serif";c.fillText("Canton Road",W/2,H*0.42);
      c.font="bold 62px serif";c.fillText("廣 東 道",W/2,H*0.80);
    },.55,.06,0.03);

    pipework();

    // White swan-neck cameras on the corner blocks, black floodlights leaning out between them, unevenly spaced (01.jpg, 51.jpg).
    const swan=(e,u,k)=>{const a=(y,t,o=0)=>e.pt(u+o,Y.pavTop+y,t);tube(roof,camWhite,...a(.55,-.1),.035,1.1,.035,8);beam(roof,camWhite,a(1.08,-.1),a(1.22,.25,k*.1),.05);beam(roof,camWhite,a(1.22,.25,k*.1),a(1.10,.62,k*.2),.05);e.panel(roof,camWhite,u+k*.22,Y.pavTop+1.0,.72,.15,.15,.34);};
    const flood=(e,u,top,k)=>{beam(roof,darkMetal,e.pt(u,top+.02,-.1),e.pt(u,top+.34,-.02),.045);beam(roof,darkMetal,e.pt(u,top+.34,-.02),e.pt(u,top+.42+k*.1,.62),.04);const q=new T.Quaternion().multiplyQuaternions(turnY.setFromAxisAngle(Y1,e.r),lean.setFromAxisAngle(X1,.9));emit(roof,darkMetal,box1,...e.pt(u,top+.34+k*.1,.70),.34,.24,.10,q);};
    const le=eWing.w/2,ln=nWing.w/2;
    for(const [u,k] of [[le-.9,-1],[le-5.2,1],[-le+1.0,1],[-le+5.6,-1]]) swan(eWing,u,k);
    for(const [u,k] of [[-ln+.9,1],[-ln+5.0,-1]]) swan(nWing,u,k);
    for(const [u,k] of [[-13.6,.6],[-7.1,0],[1.9,1],[6.4,.3],[13.8,.7]]) flood(eWing,u,Y.parapet,k);
    for(const [u,k] of [[-6.2,.2],[-1.4,.9],[7.6,.4],[13.1,0]]) flood(nWing,u,Y.parapet,k);
    for(const e of [eArcNE,nArcNE]) flood(e,0,Y.pavTop,.4);

    // Tourism Board pillar: the lettered side looks at the portico (22.jpg, 47.jpg), the road side is blank and faded (51.jpg).
    const totE=edge([-0.95,43.95],[-1.50,44.40]);
    totE.panel(ground,totSide,0,1.18,0,0.62,2.20,0.13);totE.panel(ground,totFoot,0,0.09,0,0.64,0.18,0.15);
    signPlate(ground,totE,0,1.18,0.07,0.615,2.19,(c,W,H)=>{
      c.fillStyle="#a97d9b";c.fillRect(0,0,W,H);c.fillStyle="#7583ac";c.fillRect(W*.47,0,W*.028,H*.88);c.fillStyle="#b7a3b8";c.fillRect(0,H*.072,W*.92,7);
      c.fillStyle="#e6dfe6";c.textAlign="center";c.font='700 196px "Kaiti TC","STKaiti","Noto Serif TC",serif';
      [..."油麻地警署"].forEach((ch,i)=>{const y=H*(0.205+i*0.118);c.fillText(ch,W*0.235,y);c.strokeStyle="#e6dfe6";c.lineWidth=5;c.strokeText(ch,W*0.235,y);});
      c.textAlign="left";c.font="bold 37px sans-serif";["Yau Ma Tei","Police","Station"].forEach((t,i)=>c.fillText(t,W*.05,H*(.755+i*.030)));
      c.font='bold 38px "Noto Sans TC",sans-serif';["ヤウマティ","警察署"].forEach((t,i)=>c.fillText(t,W*.05,H*(.855+i*.027)));
      c.font='bold 17px "Noto Sans TC",sans-serif';c.fillText("油麻地警署",W*.54,H*.155);c.fillText("Yau Ma Tei Police Station",W*.54,H*.31);c.fillText("ヤウマティ警察署",W*.54,H*.48);
      const q=hk.rng(9);c.globalAlpha=.6;for(const [a,b] of [[.165,.285],[.32,.455],[.49,.61]]) for(let y=a;y<b;y+=.0105) for(let x=.54;x<(y>b-.012?.7:.92);){const w=.010+q()*.04;c.fillRect(W*x,H*y,W*w,7);x+=w+.009;}c.globalAlpha=1;
    },.58,.04,0.012,0xa97d9b,.12);

    // Signs, cabinet and camera in the Canton Road arcade.
    const south=-eWing.w/2+3.65-1.3;wayTo(eWing,south,1.12,[["VISITORS TO",52,.20],["REPORT ROOM",52,.38],["訪客請往報案室",46,.60]],.82);
    cctv(eWing,eWing.w/2-3.65+2.2);conduit(eWing,south+.86);conduit(eWing,eWing.w/2-3.65-.45);
    signPlate(base,eWing,eWing.w/2-1.02,1.95,wt+.09,.62,1.02,(c,W,H)=>{
      brushed(c,W,H);c.fillStyle="#8d8f8c";c.fillRect(W*.08,H*.05,W*.84,H*.90);const q=hk.rng(12);
      for(let i=0;i<8;i++){c.fillStyle=["#d9d6cb","#cfd6da","#e0dccf"][i%3];c.fillRect(W*(.12+.27*(i%3)),H*(.09+.29*(i/3|0)),W*.24,H*.24);c.fillStyle="rgba(60,60,60,.45)";for(let k=0;k<7;k++)c.fillRect(W*(.14+.27*(i%3)),H*(.115+.29*(i/3|0)+k*.027),W*(.10+q()*.10),4);}
      const g=c.createLinearGradient(0,0,W,H);g.addColorStop(.3,"rgba(255,255,255,0)");g.addColorStop(.5,"rgba(255,255,255,.25)");g.addColorStop(.7,"rgba(255,255,255,0)");c.fillStyle=g;c.fillRect(0,0,W,H);
    },.25,.1,.12,0xaaa59c);

    tube(ground,stainless,0.95,5.95,43.35,0.095,11.9,0.058,10);
    beam(ground,stainless,[0.95,11.8,43.35],[2.45,12.25,44.35],0.06);
    beam(ground,stainless,[2.15,12.16,44.15],[2.75,12.30,44.55],0.24,0.08);

  }

  // ---- Railings and gate south of the building: spikes with round tips, a braided band, solid plates below, a small
  // door next to the wall and a chain (08.jpg).
  const ball=new T.SphereGeometry(1,6,4);
  function gate(e,i){
    const w=e.w,at=x=>-w/2+x,rail=(y,h,a=0,b=w)=>e.panel(ground,blueIron,at((a+b)/2),y,0,b-a,h,.06),door=i?0:1.05;
    const posts=[0,...(door?[door]:[]),(door+w)/2,w];
    for(const x of posts){e.panel(ground,blueIron,at(x),1.42,0,.15,2.84,.15);emit(ground,blueIron,ball,...e.pt(at(x),2.90,0),.075,.075,.075,0);}
    rail(2.42,.09);rail(2.08,.06,door);rail(.98,.05,door);rail(.10,.06);e.panel(ground,blueIron,at((door+w)/2),.55,0,w-door,.80,.03);
    const n=Math.round(w/.135);
    for(let k=1;k<n;k++){const x=k*w/n;e.panel(ground,blueIron,at(x),1.42,0,.028,2.62,.028);emit(ground,blueIron,ball,...e.pt(at(x),2.75,0),.030,.030,.030,0);
      if(x>door) for(const s of [-1,1]) beam(ground,blueIron,e.pt(at(x-s*w/n),2.10,.02*s),e.pt(at(x+s*w/n),2.39,.02*s),.018);}
    if(door){for(const x of [.13,door-.13]) e.panel(ground,blueIron,at(x),1.05,.04,.10,2.10,.12);rail(2.10,.12,0,door);rail(1.12,.12,0,door);e.panel(ground,blueIron,at(door/2),.58,.03,door-.24,.86,.04);
      e.panel(ground,stainless,at(door-.22),1.22,.10,.14,.20,.08);
      for(let k=0;k<9;k++){const a=k/9,b=(k+1)/9,sag=v=>1.62-.34*4*v*(1-v);beam(ground,camWhite,e.pt(at(door-.05+a*.34),sag(a),.10),e.pt(at(door-.05+b*.34),sag(b),.10),.045);}}
  }

  // Weathering over the finishes, once the whole building stands (HK_PROPS.weather).
  // Repainted between 2022 and 2026: only thin runs and a little dust, far less than in 2018 (36.jpg).
  function weather(root){
    const aged=window.HK_PROPS.weather({hk});
    for(const m of [stucco,banded,trim,...archWall]) aged(m,"plaster",{runs:.13,foot:.2,broad:.06,patch:.03,top:.4});
    for(const m of [recess]) aged(m,"plaster",{runs:.08,foot:.4,broad:.12,patch:.12});
    for(const m of [newWall,newTrim]) aged(m,"concrete",{runs:.7});
    for(const m of [dado,dadoLow]) aged(m,"paint",{runs:.12});aged(eavesDark,"paint",{runs:.1});
    for(const m of [paving,innerDark,ctx.lobbyFloor,stepStone,doorGlass,meshBlue,winFrame,curtain,blind]) aged(m,"shade");
    for(const m of [tiles,ctx.tileRib,ctx.flatRoof,ctx.newRoof]) aged(m,"tile");
    aged.finish(root);
  }

  return {gate,dress,acUnit,arcadeDado,arcadeScreen,posterCase,arcadeEndArch,pavilionTripleArch,pavilionColumns,arcadeInnerBay,porticoAssembly,finishDetails,weather};
};
