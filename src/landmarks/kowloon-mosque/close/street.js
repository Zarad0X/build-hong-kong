// Kowloon Mosque, close range: footway, bus shelters, kerb and the near carriageway of Nathan Road.
// Shelters and stops: OpenStreetMap; look of them: photographs of 2022, 2023 and 2026. Poster boxes stay blank.
window.kowloonMosqueStreet=L=>{
  const {kit,m,pi,quad,shade,std}=L,{T,hk,box,tube,beam,emit,ground}=kit,KERB=29.4,G=0;
  const EDGE=`float kmEdge(vec3 p){return smoothstep(-34.,-30.,p.x)*(1.-smoothstep(28.,32.,p.x))*(1.-smoothstep(34.6,38.6,p.z));}`;
  const fade=(x,key,body,extra="")=>{x.transparent=true;x.depthWrite=false;x.userData.quiet="studio_only_road_extension";shade(x,key,body+"diffuseColor.a=kmEdge(hkPos);",EDGE+extra);return x;};
  // ---- Footway: grey concrete blocks, older poured panels in front of the gate, a yellow tactile line at the stops.
  const walk=fade(std(0x8b8a86,.95),"walk",`
    vec2 q=hkPos.xz;float fw=kmFine(q),near=1.-smoothstep(.003,.014,fw);bool gate=q.x>-6.2&&q.x<7.&&q.y>22.&&q.y<27.;
    vec2 s=gate?vec2(1.55,1.9):vec2(.60,.30),g=q/s;if(!gate)g.x+=mod(floor(g.y),2.)*.5;vec2 id=floor(g),r=min(fract(g),1.-fract(g))*s;float h=hsHash(id);
    vec3 c=mix(vec3(.205,.200,.192),vec3(.255,.248,.236),h)*(.82+.30*hsValue(q*.5));
    if(!gate&&hsHash(floor(q/vec2(3.6,2.4)))>.86)c=mix(c,vec3(.33,.22,.15),.6);
    if(gate)c*=.90+.16*step(.5,fract(q.y*34.))*near;
    c*=1.-.5*(1.-smoothstep(.003,.007+fw,min(r.x,r.y)))*min(1.,.012/fw);
    c*=1.+near*.22*(hsHash(floor(q*190.))-.5);c*=1.-.30*smoothstep(.62,.80,hsValue(q*vec2(1.1,.8)+7.)*.6+hsValue(q*4.)*.4);
    c*=1.-.40*step(.985,hsHash(floor(q*6.)))*(1.-smoothstep(.03,.05,length(fract(q*6.)-.5)*.166))*near;
    c*=mix(.72,1.,smoothstep(23.4,24.2,q.y));
    float light=dot(outgoingLight,vec3(.333))/max(dot(diffuseColor.rgb,vec3(.333)),.01);outgoingLight=c*light*.80;if(kmNight>.5)outgoingLight+=c*kmLamps(hkPos,vec3(0.,1.,0.))*.9;`);
  const kerb=fade(std(0x8f8c85,.9),"kerb",`vec3 n=kmN;vec2 q=hkPos.xz;float fw=kmFine(q);float j=abs(fract(q.x/.92)-.5)*.92;outgoingLight*=.72+.2*hsHash(vec2(floor(q.x/.92),2.))+.14*(hsValue(q*24.)-.5);outgoingLight*=1.-.5*smoothstep(.45,.457,j)*min(1.,.012/fw);outgoingLight*=mix(.68,1.,smoothstep(-.13,.0,hkPos.y));if(kmNight>.5)outgoingLight+=diffuseColor.rgb*.10;`);
  quad(ground,walk,[-34,G,KERB-.28],[32,G,KERB-.28],[32,G,19.0],[-34,G,19.0]);quad(ground,walk,[-34,G,19.0],[-19.6,G,19.0],[-19.6,G,12.4],[-34,G,12.4]);
  quad(ground,kerb,[-34,G,KERB],[32,G,KERB],[32,G,KERB-.28],[-34,G,KERB-.28]);quad(ground,kerb,[-34,G-.16,KERB],[32,G-.16,KERB],[32,G,KERB],[-34,G,KERB]);

  // ---- Concrete carriageway in bays, words of the bus stops painted for drivers coming from the south.
  const words=hk.canvas(256,1024,(c,W,Q)=>{c.clearRect(0,0,W,Q);c.fillStyle="#fff";c.textAlign="center";c.textBaseline="middle";
    const t=(s,x,y,w,h,f)=>{c.save();c.translate(x,y);c.font=f;const k=c.measureText(s).width;c.scale(w/k,h/100);c.fillText(s,0,0);c.restore();};
    const A='700 130px "Helvetica Neue",Arial,sans-serif',B='700 104px "PingFang TC","Noto Sans CJK TC","Microsoft JhengHei",sans-serif';
    t("巴士",W/2,440,190,190,B);t("站",W/2,660,130,190,B);t("BUS",W/2,130,190,120,A);t("STOP",W/2,275,200,120,A);t("巴士站",W/2,900,.01,.01,B);});words.colorSpace=T.NoColorSpace;
  const road=fade(std(0x8b8a86,.95),"road",`
    vec2 q=hkPos.xz;float fw=kmFine(q),near=1.-smoothstep(.003,.014,fw),n1=hsValue(q*.5),n2=hsValue(q*2.2+7.);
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
    if(t.x>0.&&t.x<1.&&t.y>0.&&t.y<1.)w=max(w,texture2D(kmWords,vec2(t.x,1.-t.y)).a);
    c=mix(c,vec3(.46,.29,.04)*(.8+.3*n2),KM_BAR(q.y-29.85,.05)*mix(.4,.95,worn));c=mix(c,vec3(.46,.46,.43)*(.85+.25*n2),w*mix(.35,.92,worn));
    float light=dot(outgoingLight,vec3(.333))/max(dot(diffuseColor.rgb,vec3(.333)),.01);outgoingLight=c*light*.92;if(kmNight>.5)outgoingLight+=c*vec3(.75,.62,.45)*.45;`,"");
  {const old=road.onBeforeCompile,key=road.customProgramCacheKey?.();road.onBeforeCompile=(s,r)=>{old(s,r);s.uniforms.kmWords={value:words};s.fragmentShader="uniform sampler2D kmWords;\n"+s.fragmentShader;};if(key)road.customProgramCacheKey=()=>key+"-words";}
  quad(ground,road,[-34,-.15,39],[32,-.15,39],[32,-.15,KERB],[-34,-.15,KERB]);

  // ---- Shelters: green edged roof in shallow bays on a line of posts, poster boxes without pictures, a bench.
  const green=std(0x3a5c4b,.5,.1);shade(green,"green",L.HOLD+`outgoingLight*=.82+.26*hsValue(vec2(hkPos.x*1.3,hkPos.y*5.+hkPos.z));if(kmNight>.5)outgoingLight+=diffuseColor.rgb*.12;`);
  const roofing=std(0x6d7d74,.6,.1);shade(roofing,"roofing",L.HOLD+`vec3 n=kmN;vec2 q=hkPos.xz;outgoingLight*=n.y>.3?vec3(.62,.68,.62)*(.8+.4*hsValue(q*vec2(.8,2.))):vec3(1.05);if(kmNight>.5)outgoingLight+=n.y<0.?vec3(.34,.33,.28):diffuseColor.rgb*.08;`);
  const postgrey=std(0x4c5450,.5,.3);shade(postgrey,"postgrey",L.HOLD+`outgoingLight*=.9+.2*hsValue(hkPos.xy*vec2(9.,3.));`);
  const red=std(0xa8382a,.6);shade(red,"collar",`outgoingLight*=.9;`);
  const poster=std(0xcfd3cf,.35);shade(poster,"poster",`vec3 n=kmN,ray=hsRay();vec2 q=vec2(hkPos.x,hkPos.y);float g=smoothstep(.5,2.3,q.y);outgoingLight=mix(vec3(.085,.105,.11),vec3(.17,.20,.20),g)*(.96+.05*hsValue(q*vec2(1.,3.)))*mix(1.,3.4,kmNight)+hsSoft(hkPos,reflect(ray,n),.05)*(.05+.4*pow(1.-abs(dot(n,ray)),4.))*hkStrength*(1.-.8*kmNight);`);
  const pane=std(0x6f8784,.2,.0,{transparent:true,depthWrite:false});shade(pane,"pane",`vec3 n=kmN,ray=hsRay();float f=.05+.6*pow(1.-abs(dot(n,ray)),4.);outgoingLight=hsStreet(hkPos,reflect(ray,n))*f*(1.-.8*kmNight)+vec3(.02);diffuseColor.a=clamp(f+.10,0.,.9);outgoingLight/=diffuseColor.a;`);
  const shelter=(x0,x1)=>{
    const n=Math.max(1,Math.round((x1-x0)/2.75)),w=(x1-x0)/n,zb=26.95,z1=28.55;
    for(let i=0;i<=n;i++){const x=x0+.06+(x1-x0-.12)*i/n;box(ground,postgrey,x,1.32,zb,.11,2.64,.14);box(ground,red,x,2.54,zb,.13,.05,.16);beam(ground,postgrey,[x,2.60,zb],[x,2.78,z1-.1],.07,.09);}
    for(let i=0;i<n;i++){const a=x0+i*w,b=a+w;
      // Each bay rises a little towards the street and overlaps the next.
      quad(ground,roofing,[a,2.80,z1],[b,2.80,z1],[b,2.68,zb-.25],[a,2.68,zb-.25]);quad(ground,roofing,[a,2.72,zb-.25],[b,2.72,zb-.25],[b,2.74,z1],[a,2.74,z1].map(v=>v));
      box(ground,green,(a+b)/2,2.77,z1,w-.03,.17,.06);box(ground,green,(a+b)/2,2.70,zb-.26,w-.03,.13,.05);box(ground,postgrey,b-.05,2.86,z1-.35,.16,.07,.22);
      if(i%2===0||n<3){box(ground,m.iron,(a+b)/2,1.42,zb,w-.36,1.72,.16);for(const s of[-1,1]){const g=new T.Mesh(L.leafs,poster);g.scale.set(w-.56,1.52,1);g.position.set((a+b)/2,1.42,zb+s*.085);if(s<0)g.rotation.y=pi;ground.add(g);}}
      else{box(ground,pane,(a+b)/2,1.35,zb,w-.2,1.9,.02);box(ground,m.steel,(a+b)/2,.50,zb+.32,w-.6,.05,.26);for(const s of[-1,1])box(ground,m.steel,(a+b)/2+s*(w/2-.55),.25,zb+.32,.05,.5,.05);}
    }
    for(const x of[x0,x1])for(const s of[1]){quad(ground,green,[x,2.60,zb-.25],[x,2.66,z1],[x,2.86,z1],[x,2.74,zb-.25]);}
  };
  shelter(-29.4,-16.6);shelter(-13.4,-2.7);shelter(7.0,12.4);shelter(17.5,28.4);
  // Stop posts: plain plates, without numbers or names of companies.
  for(const x of[-15.0,-1.6,1.9,5.6,14.6]){tube(ground,postgrey,x,1.35,28.75,.035,2.7,.035,10);box(ground,red,x,1.25,28.75,.34,1.35,.20);box(ground,m.white,x,1.28,28.855,.26,1.10,.012);box(ground,m.white,x,1.28,28.645,.26,1.10,.012);tube(ground,red,x,2.62,28.75,.24,.035,.24,24);}
  // Street name plate as on the photograph of July 2026.
  {const sign=L.sheet(1200,330,(c,W,Q)=>{c.fillStyle="#1d2022";c.fillRect(0,0,W,Q);c.fillStyle="#e4e2da";c.beginPath();c.moveTo(24,Q/2);c.lineTo(110,16);c.lineTo(W-110,16);c.lineTo(W-24,Q/2);c.lineTo(W-110,Q-16);c.lineTo(110,Q-16);c.fill();c.fillStyle="#1b1d1f";c.textAlign="center";c.textBaseline="middle";
      c.font='500 106px "Helvetica Neue",Arial,sans-serif';c.fillText("Nathan Road",W/2,98);c.font='600 104px "PingFang TC","Noto Sans CJK TC","Microsoft JhengHei",sans-serif';c.fillText("彌 敦 道",W/2,232);c.font='500 70px "Helvetica Neue",Arial,sans-serif';c.fillText("101-213",W-245,238,230);c.fillText("35-101",245,238,215);
      for(const x of[230,W-245])0;});
    const x=-4.4,z=28.7;tube(ground,m.galv,x,1.3,z,.038,2.6,.038,12);box(ground,m.galv,x,2.38,z,.98,.29,.035);for(const t of[0,pi]){const p=new T.Mesh(L.leafs,sign);p.scale.set(.96,.264,1);p.rotation.y=t;p.position.set(x,2.38,z+(t?-1:1)*.045);ground.add(p);}}
  // Covers, gullies and guard rails along the kerb.
  const r=window.HK_PROPS.roadside({hk,group:ground,seed:"kowloon-mosque"});
  // Guard rails with green posts, as in 2023 and 2026.
  for(const[a,b]of[[-30,-17.2],[-13,-5.4],[-.8,1.2],[2.8,5.0],[6.4,13.6]]){r.rail([[a,29.12],[b,29.12]],{});for(const x of[a-.12,b+.12]){box(ground,green,x,.56,29.12,.11,1.12,.11);box(ground,green,x,1.15,29.12,.15,.07,.15);}}
  r.cover(-3.2,25.4,{size:.6});r.cover(9.0,24.8,{size:.7});r.cover(-11,31.6,{y:-.15,size:.7,turn:.2});r.grate(3.2,29.72,{y:-.15,turn:0});r.grate(-19,29.72,{y:-.15,turn:0});
  r.finish("street");
  // A northbound bus at the third stop, kerb on its left.
  const bus=window.HK_PROPS.bus({model:"e500mmc-12",livery:"kmb",routeNumber:"1",destination:["樂富","Lok Fu"],ad:0,seed:105,passengers:.4},L.atlas?"mapExterior":"viewer");bus.position.set(20.4,-.15,31.15);bus.name="kowloon-mosque_bus";ground.add(bus);
};
