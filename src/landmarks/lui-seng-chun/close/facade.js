// Lui Seng Chun, close range: the three street fronts above the arcade, with what shows through their glass.
window.luiSengChunFacade=L=>{
  const {kit,m,Y,xz,turn,at,cut,st,piers,bays,walls,quad}=L,{T,hk,emit,box,tube,body,roof}=kit;
  const mesh=name=>window["luiSengChun"+name](T);

  // ---- Sculpted parts from the Blender scripts.
  const baluster=mesh("Baluster"),cap=mesh("PilasterCapital"),bracket=mesh("SteppedBracket"),panels=[mesh("ParapetPediment"),mesh("RoadPediment")],name=mesh("Name");
  for(const b of L.balusters)emit(body,m.baluster,baluster,b.xz[0],b.y,b.xz[1],1.12,.80,1.12,b.r);
  for(const p of piers)emit(body,m.trim,cap,p.xz[0],Y.b3-.46,p.xz[1],1,1,1,p.r);
  const prow=turn(1,0),lck=turn(0,1),mid=-4.345;
  {const[x,z]=xz(17.05,mid);emit(body,m.trim,mesh("ProwArch"),x,Y.cap,z,1,1,1,prow);}
  for(const y of[Y.b3,Y.b4])for(const[v,r]of[[-2.72-.29,prow],[-5.97+.29,prow+Math.PI]]){const[x,z]=xz(17.05,v);emit(body,m.trim,bracket,x,y,z,.86,.98,1.1,r);}
  const letters=new T.MeshStandardMaterial({color:0x454a52,roughness:.62,metalness:.1});
  L.shade(letters,"letters","outgoingLight*=.8+.5*hsValue(hkPos.xy*21.+hkPos.z*13.);");
  for(const[u,v,r,panel,up,big]of[[17.12,mid,prow,panels[0],.27,.87],[7.02,.07,lck,panels[1],.57,1]]){
    const[x,z]=xz(u,v);emit(roof,m.trim,panel,x,Y.r,z,1,1,1,r);
    emit(roof,letters,name,x,Y.r+up,z,big,big,1,r);
  }

  // ---- Piers: sunk panels, plain caps of the third floor with their small key block, paired blocks under the ledge.
  const on=(p,face,o,s,y0,y1,w,d,g=body,mt=m.cream)=>{
    // face 0 front, 1 and -1 the sides; o: distance of the plate from the pier centre.
    const r=p.r+face*Math.PI/2,x=p.xz[0]+Math.sin(r)*o+Math.cos(r)*s,z=p.xz[1]+Math.cos(r)*o-Math.sin(r)*s;
    box(g,mt,x,(y0+y1)/2,z,w,y1-y0,d,r);
  };
  for(const p of piers){
    for(const face of[0,1,-1])for(const[y0,y1,h]of[[6.12,11.55,.30],[Y.f3+.22,15.36,.28]]){
      for(const s of[-1,1])on(p,face,h+.008,s*(h-.045),y0,y1,.09,.024);
      on(p,face,h+.008,0,y1-.10,y1,h*2-.18,.024);on(p,face,h+.008,0,y0,y0+.10,h*2-.18,.024);
    }
    for(const face of[0,1,-1]){on(p,face,.32,0,15.46,15.60,.17,.07);on(p,face,.335,0,15.50,15.56,.11,.07);}
    on(p,0,.345,0,6.02,6.09,.70,.03);on(p,1,.345,0,6.02,6.09,.70,.03);on(p,-1,.345,0,6.02,6.09,.70,.03);
    if(p.id==="T1")continue;
    if(p.id==="PL"||p.id==="PR"){on(p,0,.40,0,4.80,4.90,.66,.22);on(p,0,.47,0,4.89,4.955,.76,.28);}else for(const s of[-.17,.17])on(p,0,.47,s,4.83,4.935,.20,.24);
    if(p.id==="T2")for(const s of[-.17,.17])on(p,-1,.47,s,4.83,4.935,.20,.24);
  }

  // ---- Upright flutes under the second-floor balustrade of the corner bay.
  for(let i=0;i<=34;i++){const[x,z]=xz(17.05+.15,mid-1.24+2.48*i/34);box(body,m.trim,x,Y.b2+.27,z,.042,.27,.05,prow);}
  {const[x,z]=xz(17.05+.13,mid);for(const y of[Y.b2+.10,Y.b2+.43])box(body,m.trim,x,y,z,2.62,.05,.12,prow);}
  // Raised middle of the low wall under the third-floor window of the corner bay.
  {const[x,z]=xz(17.05-.16,mid);box(body,m.cream,x,Y.f3+.22,z,1.5,.20,.34,prow);box(body,m.cream,x,Y.f3+.19,z,1.9,.10,.36,prow);}

  // ---- Black uplights on the first-floor ledge and rainwater pipes beside two piers.
  for(const p of piers){
    if(p.id==="T1")continue;
    // On the ledge in front of each pier; at the corner bay the arch is in the way and they hang on the piers above it.
    const high=p.id==="PL"||p.id==="PR",o=high?.44:.50,y=Y.f1+(high?.92:.23),x=p.xz[0]+Math.sin(p.r)*o,z=p.xz[1]+Math.cos(p.r)*o;
    tube(body,m.iron,x,y,z,.075,.27,.075,14);if(high)box(body,m.iron,x-Math.sin(p.r)*.08,y,z-Math.cos(p.r)*.08,.05,.08,.12,p.r);else tube(body,m.iron,x,Y.f1+.05,z,.03,.10,.03,8);
  }
  const pipe=(g,u,v,y0,y1,r=.055)=>{
    const[x,z]=xz(u,v);tube(g,m.iron,x,(y0+y1)/2,z,r,y1-y0,r,14);
    for(let y=y0+.5;y<y1;y+=1.75)tube(g,m.iron,x,y,z,r*1.32,.11,r*1.32,14);
  };
  L.pipe=pipe;
  pipe(kit.base,9.74,-.16,.12,4.15);pipe(kit.base,st.T0?15.98:0,-7.72,.12,4.15);
  for(const[u,v]of[[9.74,-.16],[15.98,-7.72]]){const a=xz(u,v),b=xz(u-.12,v-.25);kit.beam(kit.base,m.iron,[a[0],4.1,a[1]],[b[0],4.62,b[1]],.12);}

  // ---- Window frames: painted posts beside each pier, a hairline joint in the middle, painted head and sill.
  for(const b of bays)for(const[y0,y1]of L.floors){
    const post=(s,w,mt,o=-.33,d=.12)=>{const e=at(s),[x,z]=xz(e.u+e.n[0]*o,e.v+e.n[1]*o);box(body,mt,x,(y0+y1)/2,z,w,y1-y0,d,turn(...e.n));};
    if(b.id==="return"){post(b.s0+.42,.07,m.trim);post(b.s1-.06,.12,m.trim);post((b.s0+b.s1)/2,.012,m.iron,-.33,.02);continue;}
    post(b.s0+.36,.10,m.trim);post(b.s1-.36,.10,m.trim);post(b.s0+.47,.05,m.trim,-.38,.09);post(b.s1-.47,.05,m.trim,-.38,.09);
    const wide=b.s1-b.s0,joints=b.id==="L0PL"?[.3,.62]:b.id==="PLPR"||b.id.startsWith("T")?(b.id==="PLPR"?[]:[.55]):[.46];
    for(const t of joints)post(b.s0+wide*t,.010,m.iron,-.33,.016);
  }
  for(const[y0,y1]of L.floors){
    L.sweep(body,m.trim,[[-.29,y1-.10],[-.29,y1+.01],[-.42,y1+.01],[-.42,y1-.10],[-.29,y1-.10]],L.path,false);
    L.sweep(body,m.trim,[[-.28,y0],[-.28,y0+.07],[-.40,y0+.07],[-.40,y0]],L.path,false);
  }

  // ---- Verandah ceilings: one strip of warm light behind the window head, then a sunk tray lit along its rim.
  // uv.x: metres from the nearer end of the bay, plus 100 for each bay; uv.y: metres in from the glass.
  const two=x=>{x.side=T.DoubleSide;return x;};
  m.ceiling=two(new T.MeshStandardMaterial({color:0xb9b3aa,roughness:.9}));m.recess=two(new T.MeshStandardMaterial({color:0xddd2bd,roughness:.9}));two(m.cove);two(m.panel);
  m.ceiling.defines={...m.ceiling.defines,USE_UV:""};
  L.shade(m.ceiling,"ceiling",`float bay=floor(vUv.x/100.),e=vUv.x-bay*100.,o=vUv.y,seed=hsHash(vec2(bay,3.)),fw=fwidth(o)+fwidth(e)*step(fwidth(e),.5)+.002;
    float on=mix(.30,1.,step(.22,seed))*(.8+.4*hsHash(vec2(bay,8.)));
    vec3 c=vec3(.150,.140,.128)*(.86+.3*hsValue(lsUV(hkPos)*.8));
    #define LS_IN(x,a,b) (smoothstep((a)-fw,(a)+fw,x)*(1.-smoothstep((b)-fw,(b)+fw,x)))
    // The strip: bright along the glass side, fading inwards; its ends are soft.
    bool bent=e>40.&&e<60.;if(bent)e-=50.;
    float strip=LS_IN(o,.38,.62)*smoothstep(.35,.9,e);
    c+=vec3(1.0,.58,.22)*strip*(.45+.75*exp(-abs(o-.42)*6.))*on*1.05;
    c+=vec3(1.,.66,.36)*.05*exp(-abs(o-.55)*3.)*smoothstep(.2,.8,e)*on;
    // The tray: a dark reveal, then light washing in from its rim.
    float x=min(e-1.0,min(o-1.12,2.06-o));
    if(!bent&&e<40.&&x>-fw){float t=smoothstep(-fw,fw,x);
      float side=exp(-max(e-1.0,0.)*3.2)*.9,near=exp(-max(o-1.12,0.)*6.)*.45,back=exp(-max(2.06-o,0.)*4.6);
      vec3 tray=vec3(.22,.185,.14)+vec3(1.0,.60,.22)*(side*.7+near+back)*on*.85;
      c=mix(c,tray,t);c*=1.-.45*(1.-smoothstep(.0,.03+fw,abs(x)));}
    outgoingLight=c*mix(1.,.42,lsNight);`);
  L.shade(m.recess,"recess","outgoingLight=diffuseColor.rgb*.24*vec3(1.,.93,.80)*(1.-lsNight*.4);");
  bays.forEach((b,i)=>L.floors.forEach(([,y1],f)=>{
    const curve=b.id==="L0PL"||b.id==="PRT0",deep=curve?-2.1:-2.70,c=(b.s0+b.s1)/2,half=(b.s1-b.s0)/2-.02,id=(i*3+f+1)*100,plain=b.id==="return"?60:0;
    for(const k of[-1,1]){
      const q=k<0?cut(c-half,c):cut(c,c+half),y=y1+.005,n=[0,-1,0],w=(e,o)=>{const[x,z]=xz(e.p[0]+e.m[0]*o,e.p[1]+e.m[1]*o);return[x,y,z];},uv=(e,o)=>[id+(plain||(curve?50:0)+half-Math.abs(e.s-c)),(-.35-o)*(curve?1.12:1)];
      for(let j=1;j<q.length;j++){const a=q[j-1],z=q[j];quad(body,m.ceiling,w(a,-.35),w(z,-.35),w(z,deep),w(a,deep),[uv(a,-.35),uv(z,-.35),uv(z,deep),uv(a,deep)],[n,n,n,n]);}
    }
  }));

  // ---- Blinds as they hung in 2020 to 2022: [bay, floor, from, to, how far down].
  m.blind=new T.MeshStandardMaterial({color:0xcdc5b6,roughness:.95,side:T.DoubleSide});
  L.shade(m.blind,"blind","vec2 q=vec2(dot(hkPos.xz,vec2(.7,.7)),hkPos.y);outgoingLight=outgoingLight*(.80+.08*hsValue(q*vec2(1.3,.4)))*(1.-lsNight*.4)+diffuseColor.rgb*vec3(1.,.8,.5)*.10*lsNight;");
  for(const[id,f,a,z,drop]of[["L3L2",0,0,1,.97],["L3L2",1,0,1,.97],["L3L2",2,0,1,.55],["PLPR",0,0,.5,.96],["PRT0",0,0,1,.92],["T0T1",0,.0,.55,.55],["T0T1",0,.55,1,.52],["T1T2",0,0,.52,.97],["T1T2",0,.54,1,.97],["return",0,.1,.52,.95],["L0PL",2,.0,.3,.9],["T1T2",2,.4,1,.2]]){
    const b=bays.find(q=>q.id===id),w=b.s1-b.s0-.9,s0=b.s0+.45+w*a+.012,s1=b.s0+.45+w*z-.012,[y0,y1]=L.floors[f];
    L.sweep(body,m.blind,[[-.52,y1-(y1-y0)*drop],[-.52,y1]],cut(s0,s1),false);
    L.sweep(body,m.trim,[[-.505,y1-(y1-y0)*drop-.03],[-.505,y1-(y1-y0)*drop]],cut(s0,s1),false);
  }

  // ---- Inner wall of the verandahs: brown double doors with glazed heads, dado rail, benches along the glass.
  const door=(w,s,y0)=>{
    const W=1.62,H=2.62;w.box(body,m.timber,s-W/2-.09,s+W/2+.09,y0,y0+H+.62,.0,.05);
    w.quad(body,m.recess,s-W/2+.05,s+W/2-.05,y0+H+.10,y0+H+.50,.055);
    for(const k of[-1,1]){
      const c=s+k*W/4;w.box(body,m.timber,c-W/4+.02,c+W/4-.02,y0+.02,y0+H,.04,.085);
      w.quad(body,m.dark,c-W/4+.12,c+W/4-.12,y0+1.05,y0+H-.14,.09);
      for(const h of[1.40,1.78,2.14])w.box(body,m.timber,c-W/4+.1,c+W/4-.1,y0+h,y0+h+.035,.085,.10);
      w.box(body,m.timber,c-W/4+.14,c+W/4-.14,y0+.22,y0+.86,.085,.105);
    }
    for(let i=0;i<4;i++){const c=s-W/2+.25+i*.375;w.box(body,m.timber,c-.012+.09,c+.012+.09,y0+H+.10,y0+H+.50,.055,.07);}
  };
  for(const[y0]of L.floors){
    const f=y0;
    for(const u of[2.55,7.0,11.55])door(walls.lck,u,f);door(walls.prow,1.47,f);for(const s of[1.45,4.15])door(walls.tm,s,f);
    for(const b of bays.slice(0,3)){const s0=b.s0+.7,s1=b.s1-.7;L.sweep(body,m.timber,[[-.72,f+.42],[-.72,f+.48],[-1.12,f+.48],[-1.12,f+.42]],cut(s0,s1));L.sweep(body,m.timber,[[-.66,f+.56],[-.66,f+.84],[-.71,f+.84],[-.71,f+.56]],cut(s0,s1));
      for(let i=0;i<=3;i++){const e=at(s0+.1+(s1-s0-.2)*i/3),[x,z]=xz(e.u-e.n[0]*.9,e.v-e.n[1]*.9);box(body,m.timber,x,f+.2,z,.06,.44,.4,turn(...e.n));}}
  }
  return{};
};
