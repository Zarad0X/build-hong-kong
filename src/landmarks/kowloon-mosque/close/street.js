// Kowloon Mosque, close range: footway, bus shelters, kerb and the near carriageway of Nathan Road.
// Look of shelters and stops: photographs of 2022, 2023 and 2026. The pictures in the boxes are made up of shapes, without words or marks.
// Only the viewer draws them: on the map the street belongs to the district. Numbers are metres, square to the street, one metre further
// out than the origin of `plaza`: the kerb at 29.4 is d 11.2 of the measured cross-section.
window.kowloonMosqueStreet=L=>{
  const {kit,m,pi,quad,shade,std}=L,{T,hk,box,tube,beam,emit}=kit,KERB=29.4,G=0;
  L.frame=L.FRAMES.metres;
  const pane=L.pane=std(0x6f8784,.2,.0,{transparent:true,depthWrite:false});shade(pane,"pane",`vec3 n=kmN,ray=hsRay();float f=.05+.6*pow(1.-abs(dot(n,ray)),4.);outgoingLight=hsStreet(hkPos,reflect(ray,n))*f*(1.-.8*kmNight)+vec3(.02);diffuseColor.a=clamp(f+.10,0.,.9);outgoingLight/=diffuseColor.a;`);
  if(L.atlas){L.frame=L.FRAMES.drawn;return;}
  L.frame=L.FRAMES.road;const ground=L.road=new T.Group();ground.position.z=-1;L.plaza.add(ground);
  // The kerb bends out towards the road south of the stops (May 2026): `BEND` moves everything drawn along it.
  const BX=-36.6,BK=.235,bend=x=>Math.max(0,BX-x)*BK,BEND=`q.y-=max(0.,${BX.toFixed(2)}-q.x)*${BK};`;
  const EDGE=`float kmEdge(vec3 p){return smoothstep(-46.,-43.8,p.x)*(1.-smoothstep(28.,32.,p.x))*(1.-smoothstep(51.,58.,p.z));}`;
  const fade=(x,key,body,extra="")=>{x.transparent=true;x.depthWrite=false;x.userData.quiet="studio_only_road_extension";shade(x,key,body+"diffuseColor.a=kmEdge(hkPos);",EDGE+extra);return x;};
  // ---- Footway: grey concrete blocks, older poured panels in front of the gate, a yellow tactile line at the stops.
  const walk=fade(std(0x8b8a86,.95),"walk",`
    vec2 q=hkPos.xz;float fw=kmFine(q),near=1.-smoothstep(.003,.014,fw);bool gate=q.x>-6.2&&q.x<7.&&q.y>22.&&q.y<27.;
    vec2 s=gate?vec2(1.55,1.9):vec2(.60,.30),g=q/s;if(!gate)g.x+=mod(floor(g.y),2.)*.5;vec2 id=floor(g),r=min(fract(g),1.-fract(g))*s;float h=hsHash(id);
    vec3 c=(gate?mix(vec3(.205,.200,.192),vec3(.255,.248,.236),h):mix(vec3(.094,.110,.103),vec3(.152,.168,.156),h)*(.90+.24*near*hsHash(floor(q*90.))))*(.82+.30*hsValue(q*.5));
    // A few squares of orange blocks, one by one metre (May 2026).
    {vec2 k=floor(q/vec2(1.2,.9)),u=fract(q/vec2(1.2,.9))*vec2(1.2,.9);if(!gate&&hsHash(k+3.)>.925){vec2 e=min(fract(u/vec2(.4,.3)),1.-fract(u/vec2(.4,.3)))*vec2(.4,.3);c=mix(vec3(.29,.185,.115),vec3(.36,.24,.15),hsHash(floor(u/vec2(.4,.3))+k))*(.85+.3*hsValue(q*2.));r=e;}}
    if(gate)c*=.66+.12*step(.5,fract(q.y*34.))*near;
    c*=1.-.5*(1.-smoothstep(.003,.007+fw,min(r.x,r.y)))*min(1.,.012/fw);
    c*=1.+near*.22*(hsHash(floor(q*190.))-.5);c*=1.-.30*smoothstep(.62,.80,hsValue(q*vec2(1.1,.8)+7.)*.6+hsValue(q*4.)*.4);
    c*=1.-.40*step(.985,hsHash(floor(q*6.)))*(1.-smoothstep(.03,.05,length(fract(q*6.)-.5)*.166))*near;
    c*=mix(.72,1.,smoothstep(23.4,24.2,q.y));
    float light=dot(outgoingLight,vec3(.333))/max(dot(diffuseColor.rgb,vec3(.333)),.01);outgoingLight=c*light*.80;if(kmNight>.5)outgoingLight+=c*kmLamps(hkPos,vec3(0.,1.,0.))*.9;`);
  const kerb=fade(std(0x8f8c85,.9),"kerb",`vec3 n=kmN;vec2 q=hkPos.xz;float fw=kmFine(q);float j=abs(fract(q.x/.92)-.5)*.92;outgoingLight*=.72+.2*hsHash(vec2(floor(q.x/.92),2.))+.14*(hsValue(q*24.)-.5);outgoingLight*=1.-.5*smoothstep(.45,.457,j)*min(1.,.012/fw);outgoingLight*=mix(.68,1.,smoothstep(-.13,.0,hkPos.y));if(kmNight>.5)outgoingLight+=diffuseColor.rgb*.10;`);
  quad(ground,walk,[-46,G,KERB-.28+bend(-46)],[BX,G,KERB-.28],[BX,G,19.0],[-46,G,19.0]);quad(ground,walk,[BX,G,KERB-.28],[32,G,KERB-.28],[32,G,19.0],[BX,G,19.0]);quad(ground,walk,[-46,G,19.0],[-34,G,19.0],[-34,G,16.5],[-46,G,16.5]);quad(ground,walk,[-34,G,19.0],[-19.6,G,19.0],[-19.6,G,12.4],[-34,G,12.4]);
  for(const[x0,x1]of[[-46,BX],[BX,32]]){const a=KERB+bend(x0),c=KERB+bend(x1);quad(ground,kerb,[x0,G,a],[x1,G,c],[x1,G,c-.28],[x0,G,a-.28]);quad(ground,kerb,[x0,G-.16,a],[x1,G-.16,c],[x1,G,c],[x0,G,a]);}

  // ---- Concrete carriageway in bays, words of the bus stops painted for drivers coming from the south.
  const words=hk.canvas(256,1024,(c,W,Q)=>{c.clearRect(0,0,W,Q);c.fillStyle="#fff";c.textAlign="center";c.textBaseline="middle";
    const t=(s,x,y,w,h,f)=>{c.save();c.translate(x,y);c.font=f;const k=c.measureText(s).width;c.scale(w/k,h/100);c.fillText(s,0,0);c.restore();};
    const A='700 130px "Helvetica Neue",Arial,sans-serif',B='700 104px "PingFang TC","Noto Sans CJK TC","Microsoft JhengHei",sans-serif';
    t("巴士",W/2,440,190,190,B);t("站",W/2,660,130,190,B);t("BUS",W/2,130,190,120,A);t("STOP",W/2,275,200,120,A);t("巴士站",W/2,900,.01,.01,B);});words.colorSpace=T.NoColorSpace;
  const road=fade(std(0x8b8a86,.95),"road",`
    vec2 q=hkPos.xz;`+BEND+`float fw=kmFine(q),near=1.-smoothstep(.003,.014,fw),n1=hsValue(q*.5),n2=hsValue(q*2.2+7.);
    vec2 g=vec2(q.x/4.7+.2,(q.y-29.4)/3.85),r=abs(fract(g+.5)-.5)*vec2(4.7,3.85);
    vec3 c=vec3(.205,.198,.186)*(.78+.30*n1+.14*n2)*(.93+.12*hsHash(floor(g)));
    c*=1.-.48*(1.-smoothstep(.008,.02+fw,min(r.x,r.y)))*min(1.,.03/fw);
    float crack=abs(hsValue(q*vec2(.8,1.2)+hsValue(q*3.)*.35)-.5);c*=1.-.28*(1.-smoothstep(.0,.006+fw*.3,crack))*near*step(.5,hsValue(q*.4+30.));
    float lane=abs(fract(g.y)-.5);c*=1.-.15*smoothstep(.13,.0,abs(lane-.22))-.14*smoothstep(.12,.0,lane)*n2;c*=1.-.35*exp(-max(q.y-29.4,0.)*4.);
    c*=1.+near*.26*(hsHash(floor(q*170.))-.5);
    float worn=smoothstep(.20,.50,hsValue(q*vec2(6.,5.))*.6+hsValue(q*20.)*.4),w=0.;
    #define KM_BAR(v,h) (1.-smoothstep((h)-fw*.5,(h)+fw*.5,abs(v)))
    w=max(w,KM_BAR(q.y-33.25,.06)*step(fract(q.x/3.),.5));
    float a=mod(q.x+34.,17.)-3.2;vec2 t=vec2((q.y-31.35)/2.9+.5,a/8.6);
    if(t.x>0.&&t.x<1.&&t.y>0.&&t.y<1.)w=max(w,texture2D(kmWords,t).a);
    c=mix(c,vec3(.46,.29,.04)*(.8+.3*n2),KM_BAR(q.y-29.85,.05)*mix(.4,.95,worn));c=mix(c,vec3(.46,.46,.43)*(.85+.25*n2),w*mix(.35,.92,worn));
    float light=dot(outgoingLight,vec3(.333))/max(dot(diffuseColor.rgb,vec3(.333)),.01);outgoingLight=c*light*.92;if(kmNight>.5)outgoingLight+=c*vec3(.75,.62,.45)*.45;`,"");
  {const old=road.onBeforeCompile,key=road.customProgramCacheKey?.();road.onBeforeCompile=(s,r)=>{old(s,r);s.uniforms.kmWords={value:words};s.fragmentShader="uniform sampler2D kmWords;\n"+s.fragmentShader;};if(key)road.customProgramCacheKey=()=>key+"-words";}
  quad(ground,road,[-46,-.15,59],[32,-.15,59],[32,-.15,KERB],[-46,-.15,KERB]);

  // ---- Shelters: dark green roof, dull with dirt, in shallow bays with rounded lips, light underneath, on a line of posts.
  const green=std(0x48695a,.5,.1);shade(green,"green",L.HOLD+`outgoingLight*=.82+.26*hsValue(vec2(hkPos.x*1.3,hkPos.y*5.+hkPos.z));if(kmNight>.5)outgoingLight+=diffuseColor.rgb*.12;`);
  const roofing=std(0x86a896,.5,.1);shade(roofing,"roofing",L.HOLD+`vec3 n=kmN;vec2 q=hkPos.xz;float a=hsValue(q*vec2(.8,2.)),b=hsValue(q*vec2(6.,3.));outgoingLight*=n.y>.3?vec3(.205,.235,.215)*(.62+.50*a+.20*b)*(1.-.45*smoothstep(.55,.8,b*.6+a*.4)):n.y<-.5?vec3(1.):vec3(.27,.33,.29)*(.85+.25*a);if(n.y<-.5)outgoingLight=vec3(.27,.36,.30)*(.85+.2*a)*(1.-.35*(1.-smoothstep(.0,.03,abs(fract(q.x/.69)-.5)*.69)));if(kmNight>.5)outgoingLight+=n.y<0.?vec3(.34,.33,.28):diffuseColor.rgb*.08;`);
  const postgrey=std(0x4c5450,.5,.3);shade(postgrey,"postgrey",L.HOLD+`outgoingLight*=.9+.2*hsValue(hkPos.xy*vec2(9.,3.));`);
  const red=std(0xb2281f,.5);shade(red,"collar",`outgoingLight*=.9;if(kmNight>.5)outgoingLight+=diffuseColor.rgb*.12;`);
  const sky=(c,W,Q,a,b)=>{const g=c.createLinearGradient(0,0,0,Q);g.addColorStop(0,a);g.addColorStop(1,b);c.fillStyle=g;c.fillRect(0,0,W,Q);},hills=(c,W,Q,y,f,s)=>{c.fillStyle=f;c.beginPath();c.moveTo(0,Q);for(let x=0;x<=W;x+=8)c.lineTo(x,Q*(y+.055*Math.sin(x/W*5+s*2.3)+.03*Math.sin(x/W*13+s)));c.lineTo(W,Q);c.fill();};
  // Pictures in the boxes: plain landscapes and shapes made for this model. No words, no goods, no marks.
  const art=[(c,W,Q,q)=>{sky(c,W,Q,"#3f9bd0","#bfe3ea");c.fillStyle="#f2d24b";c.beginPath();c.arc(W*.7,Q*.26,W*.12,0,7);c.fill();["#4f9a63","#2f7a55","#1f5a48"].forEach((f,i)=>hills(c,W,Q,.55+i*.13,f,i+1));},
    (c,W,Q)=>{sky(c,W,Q,"#e8703a","#f6c26a");["#c2453a","#8a2f45","#4b2347"].forEach((f,i)=>hills(c,W,Q,.52+i*.15,f,i+4));},
    (c,W,Q,q)=>{sky(c,W,Q,"#17334f","#28607f");for(let i=0;i<34;i++){c.fillStyle=["#f0b93a","#ea6a48","#62b7a8","#f3efe2"][i%4];c.globalAlpha=.8;c.beginPath();c.arc(q()*W,q()*Q,W*(.03+q()*.09),0,7);c.fill();}c.globalAlpha=1;},
    (c,W,Q,q)=>{sky(c,W,Q,"#dfe9d6","#a9c98a");for(let i=0;i<46;i++){const x=q()*W,y=Q*(.25+q()*.8),l=W*(.10+q()*.16);c.save();c.translate(x,y);c.rotate(q()*6.3);c.fillStyle=["#3d7a3f","#6ea04a","#2b5d3a","#b9c95a"][i%4];c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(l*.5,-l*.35,l,0);c.quadraticCurveTo(l*.5,l*.35,0,0);c.fill();c.restore();}},
    (c,W,Q)=>{sky(c,W,Q,"#f3e6d2","#eec3b0");for(let i=0;i<7;i++){c.strokeStyle=["#d8574d","#2f7f97","#e8a63a"][i%3];c.lineWidth=W*.05;c.beginPath();for(let x=0;x<=W;x+=8)c.lineTo(x,Q*(.16+i*.115)+Math.sin(x/W*7+i*1.1)*Q*.035);c.stroke();}},
    (c,W,Q,q)=>{sky(c,W,Q,"#2a2f66","#d06a86");let x=0;while(x<W){const w=W*(.06+q()*.10),h=Q*(.18+q()*.42);c.fillStyle="#191b38";c.fillRect(x,Q-h,w,h);for(let y=Q-h+8;y<Q-6;y+=12)for(let u=x+5;u<x+w-5;u+=9)if(q()>.45){c.fillStyle="#f3cf78";c.fillRect(u,y,4,6);}x+=w+2;}}];
  const pictures=art.map((f,i)=>L.sheet(320,360,(c,W,Q)=>f(c,W,Q,hk.rng(60+i)),{rough:.3,glow:.10,after:.85}));let shown=0;
  const shelter=(x0,x1,plan)=>{
    const n=plan.length,w=(x1-x0)/n,zb=26.95,z1=28.55,LIP=[[zb-.32,2.62],[zb-.30,2.72],[zb-.18,2.79],[z1-.22,2.93],[z1-.05,2.91],[z1+.03,2.84],[z1+.03,2.74]];
    for(let i=0;i<=n;i++){const x=x0+.06+(x1-x0-.12)*i/n;box(ground,postgrey,x,1.32,zb,.11,2.64,.14);box(ground,red,x,2.54,zb,.13,.05,.16);beam(ground,postgrey,[x,2.58,zb],[x,2.72,z1-.1],.07,.09);}
    plan.split("").forEach((kind,i)=>{const a=x0+i*w,b=a+w-.03,cx=(a+b)/2;
      for(let k=1;k<LIP.length;k++){const[p,y0]=LIP[k-1],[q,y1]=LIP[k];quad(ground,roofing,[a,y1,q],[b,y1,q],[b,y0,p],[a,y0,p]);}
      quad(ground,roofing,[a,2.62,zb-.32],[b,2.62,zb-.32],[b,2.74,z1+.03],[a,2.74,z1+.03]);
      for(const x of i===0?[a]:i===n-1?[b]:[]){const s=x===a?-1:1;for(let k=1;k<LIP.length;k++){const[p,y0]=LIP[k-1],[q,y1]=LIP[k],l=(p-zb+.32)/(z1-zb+.35)*.12+2.62,m1=(q-zb+.32)/(z1-zb+.35)*.12+2.62;quad(ground,green,[x,l,p],[x,m1,q],[x,y1,q],[x,y0,p]);quad(ground,green,[x,m1,q],[x,l,p],[x,y0,p],[x,y1,q]);}}
      box(ground,green,cx,2.70,z1-.02,w-.05,.09,.05);
      // Flood lamps for the pictures, on short arms over the roof (February 2023).
      if(i%2===0){const x=cx+w*.2;beam(ground,m.iron,[x,2.84,zb+.5],[x,2.98,zb+.42],.03);box(ground,m.iron,x,3.02,zb+.38,.26,.10,.17,.12);box(ground,m.iron,x,2.86,zb+.62,.07,.02,.5);}box(ground,L.m.spot,cx,2.66,zb+.75,w*.6,.03,.10);
      // p: a pair of upright boxes, w: one wide box, b: glass and a bench, o: open.
      const picture=(x,W1,H1,y)=>{box(ground,m.iron,x,y,zb,W1+.14,H1+.18,.16);const p=pictures[shown++%pictures.length];for(const s of[-1,1]){const g=new T.Mesh(L.leafs,p);g.scale.set(W1,H1,1);g.position.set(x,y,zb+s*.085);if(s<0)g.rotation.y=pi;ground.add(g);}};
      if(kind==="w")picture(cx,w-.5,1.55,1.40);else if(kind==="p"){picture(cx-w*.23,w*.34,1.72,1.30);picture(cx+w*.23,w*.34,1.72,1.30);}
      else if(kind==="b"){box(ground,pane,cx,1.35,zb,w-.2,1.9,.02);box(ground,m.steel,cx,.50,zb+.32,w-.6,.05,.26);for(const s of[-1,1])box(ground,m.steel,cx+s*(w/2-.55),.25,zb+.32,.05,.5,.05);}});
  };
  // Roofs as on the satellite pictures: s 338.4 to 356, 357 to 369, 379 to 388.5, 390 to 402. None before the gate.
  shelter(-34.7,-17.1,"wbpwowb");shelter(-16.1,-4.1,"wwbp");shelter(5.9,15.4,"pwb");shelter(16.9,28.9,"bwpb");
  // Stop posts: red oval plate upright on top, facing the pavement and the road, a blank plate, a red frame with the timetable.
  const oval1=new T.CylinderGeometry(1,1,1,28).rotateX(pi/2),flag=x=>{const z=28.75;tube(ground,postgrey,x,1.5,z,.035,3.0,.035,10);emit(ground,red,oval1,x,2.86,z,.165,.30,.045);for(const s of[-1,1]){box(ground,m.white,x,2.34,z+s*.026,.27,.15,.008);box(ground,m.iron,x,2.49,z+s*.026,.27,.13,.008);}
    box(ground,m.white,x,2.415,z,.30,.32,.04);box(ground,red,x,1.40,z,.40,1.10,.20);box(ground,red,x,1.99,z,.30,.10,.16);for(const s of[-1,1]){box(ground,m.white,x,1.38,z+s*.104,.31,.92,.012);for(let i=0;i<5;i++)box(ground,m.galv,x,1.72-i*.17,z+s*.112,.25,.10,.004);}};
  for(const x of[-15.0,-1.9,7.5,16.0])flag(x);
  // The other kind: tall yellow plate over a blue frame.
  const yellow=std(0xe3bd1c,.5),blue=std(0x24569a,.5);for(const[a,k]of[[yellow,"yellowplate"],[blue,"blueplate"]])shade(a,k,`outgoingLight*=.9;if(kmNight>.5)outgoingLight+=diffuseColor.rgb*.12;`);
  for(const x of[-.8,15.2]){const z=28.75;tube(ground,m.galv,x,1.5,z,.032,3.0,.032,10);box(ground,yellow,x,2.60,z,.24,.72,.045);for(let i=0;i<3;i++)for(const s of[-1,1])box(ground,m.white,x,2.82-i*.22,z+s*.025,.19,.12,.005);box(ground,blue,x,1.40,z,.30,1.15,.08);for(const s of[-1,1])box(ground,m.white,x,1.40,z+s*.043,.23,1.02,.006);}
  // Street name plate as on the photograph of July 2026.
  {const sign=L.sheet(1200,330,(c,W,Q)=>{c.fillStyle="#1d2022";c.fillRect(0,0,W,Q);c.fillStyle="#e4e2da";c.beginPath();c.moveTo(24,Q/2);c.lineTo(110,16);c.lineTo(W-110,16);c.lineTo(W-24,Q/2);c.lineTo(W-110,Q-16);c.lineTo(110,Q-16);c.fill();c.fillStyle="#1b1d1f";c.textAlign="center";c.textBaseline="middle";
      c.font='500 106px "Helvetica Neue",Arial,sans-serif';c.fillText("Nathan Road",W/2,98);c.font='600 104px "PingFang TC","Noto Sans CJK TC","Microsoft JhengHei",sans-serif';c.fillText("彌 敦 道",W/2,232);c.font='500 70px "Helvetica Neue",Arial,sans-serif';c.fillText("101-213",W-245,238,230);c.fillText("35-101",245,238,215);
      for(const x of[230,W-245])0;});
    const x=-4.4,z=28.7;tube(ground,m.galv,x,1.3,z,.038,2.6,.038,12);box(ground,m.galv,x,2.38,z,.98,.29,.035);for(const t of[0,pi]){const p=new T.Mesh(L.leafs,sign);p.scale.set(.96,.264,1);p.rotation.y=t;p.position.set(x,2.38,z+(t?-1:1)*.045);ground.add(p);}}
  // Covers, gullies and guard rails along the kerb.
  const r=window.HK_PROPS.roadside({hk,group:ground,seed:"kowloon-mosque"});
  // Guard rails with green posts, as in 2023 and 2026.
  for(const[a,b]of[[-30,-17.2],[-13,-5.4],[.2,2.2],[3.6,6.6],[8.4,14.4]]){r.rail([[a,29.12],[b,29.12]],{});for(const x of[a-.12,b+.12]){box(ground,green,x,.56,29.12,.11,1.12,.11);box(ground,green,x,1.15,29.12,.15,.07,.15);}}
  // South of the shelters (May 2026): flat steel rail in short panels between square green posts, along the bend of the kerb. The kerb
  // beside the shelters is open there.
  {const steel2=m.galv,dark=std(0x1e4636,.55),P=[0,1,2,3,4].map(i=>[-39.2-1.39*i,29.39+.41*i]);shade(dark,"postgreen",`outgoingLight*=.85+.3*hsValue(hkPos.xy*vec2(9.,3.));if(kmNight>.5)outgoingLight+=diffuseColor.rgb*.12;`);
    P.forEach(([x,z],i)=>{const t=i<4?Math.atan2(z-P[i+1][1],P[i+1][0]-x):Math.atan2(P[i-1][1]-z,x-P[i-1][0]);box(ground,dark,x,.50,z,.09,1.0,.09,t);box(ground,dark,x,1.0,z,.12,.09,.12,t);
      if(i===4)return;const[u,v]=P[i+1],q=Math.atan2(z-v,u-x),l=Math.hypot(u-x,v-z),cx=(x+u)/2,cz=(z+v)/2,at=k=>[x+(u-x)*k,z+(v-z)*k];box(ground,steel2,cx,.93,cz,l-.1,.045,.06,q);box(ground,steel2,cx,.80,cz,l-.1,.03,.035,q);box(ground,steel2,cx,.14,cz,l-.1,.035,.04,q);
      for(let j=1;j<=6;j++){const[a,b]=at(j/7),h=j%2?.80:.93;box(ground,steel2,a,(h+.14)/2,b,.035,h-.14,.02,q);}});}
  // Movable stop post on a cone of sheet steel: amber oval, black and red plate. Its route and marks change: left out.
  {const x=-41.0,z=30.5,amber=std(0xd9861c,.5),plate=L.sheet(256,180,(c,W,Q)=>{c.fillStyle="#2b2c2f";c.fillRect(0,0,W,Q);c.fillStyle="#b8231f";c.beginPath();c.moveTo(0,Q*.52);c.quadraticCurveTo(W*.55,Q*.30,W,Q*.46);c.lineTo(W,Q);c.lineTo(0,Q);c.fill();c.fillStyle="#e9e9e6";c.beginPath();c.arc(W/2,Q*.34,48,0,7);c.fill();c.fillStyle="#b8231f";c.beginPath();c.arc(W/2,Q*.34,42,0,7);c.fill();c.fillStyle="#f0f0ee";c.fillRect(W/2-34,Q*.22,68,42);},{rough:.5});
    shade(amber,"amberplate",`outgoingLight*=.95;if(kmNight>.5)outgoingLight+=diffuseColor.rgb*.12;`);tube(ground,m.galv,x,.10,z,.33,.20,.33,24);tube(ground,m.galv,x,.37,z,.32,.34,.05,24);tube(ground,m.galv,x,1.4,z,.036,2.0,.036,12);const t=-1.05;emit(ground,amber,oval1,x,2.40,z,.125,.23,.02,t);
    box(ground,m.iron,x,1.605,z,.64,.44,.015,t);for(const s of[-1,1]){const p=new T.Mesh(L.leafs,plate);p.scale.set(.62,.42,1);p.rotation.y=t+(s<0?pi:0);p.position.set(x+Math.sin(t)*s*.012,1.605,z+Math.cos(t)*s*.012);ground.add(p);}}
  // Plain steel cabinet before the first shelter, a green grit bin nearer the kerb.
  box(ground,m.steel,-35.12,1.0,27.42,.72,1.88,.56,.10);box(ground,m.iron,-35.12,.04,27.42,.64,.08,.48,.10);{const g=new T.CylinderGeometry(.26,.40,.42,4,1).rotateY(pi/4),teal=std(0x2f5f58,.7);shade(teal,"bin",`outgoingLight*=.75+.45*hsValue(hkPos.xy*5.+hkPos.z*4.);`);emit(ground,teal,g,-37.75,.21,28.75,1,1,.8,.3);}
  r.cover(-3.2,25.4,{size:.6});r.cover(9.0,24.8,{size:.7});r.cover(-6.6,31.9,{y:-.15,size:.7,turn:.2});r.grate(3.2,29.72,{y:-.15,turn:0});r.grate(-19,29.72,{y:-.15,turn:0});
  r.finish("street");
  L.frame=L.FRAMES.drawn;
};
