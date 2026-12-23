// Lui Seng Chun, close range: the three street fronts above the arcade, with what shows through their glass.
window.luiSengChunFacade=L=>{
  const {kit,m,Y,xz,turn,at,cut,st,piers,bays,walls,quad}=L,{T,hk,emit,box,tube,body,roof}=kit;
  const mesh=name=>window["luiSengChun"+name](T);

  // ---- Sculpted parts from the Blender scripts.
  const baluster=mesh("Baluster"),cap=mesh("PilasterCapital"),bracket=mesh("SteppedBracket"),panel=mesh("ParapetPediment"),name=mesh("Name");
  for(const b of L.balusters)emit(body,m.trim,baluster,b.xz[0],b.y,b.xz[1],1.12,.80,1.12,b.r);
  for(const p of piers)emit(body,m.trim,cap,p.xz[0],Y.b3-.46,p.xz[1],1,1,1,p.r);
  const prow=turn(1,0),lck=turn(0,1),mid=-4.345;
  {const[x,z]=xz(17.05,mid);emit(body,m.trim,mesh("ProwArch"),x,Y.cap,z,1,1,1,prow);}
  for(const y of[Y.b3,Y.b4])for(const[v,r]of[[-2.72-.29,prow],[-5.97+.29,prow+Math.PI]]){const[x,z]=xz(17.05,v);emit(body,m.trim,bracket,x,y,z,.86,.98,1.1,r);}
  const letters=new T.MeshStandardMaterial({color:0x34373a,roughness:.62,metalness:.1});
  L.shade(letters,"letters","outgoingLight*=.8+.5*hsValue(hkPos.xy*21.+hkPos.z*13.);");
  for(const[u,v,r]of[[17.12,mid,prow],[7.02,.07,lck]]){
    const[x,z]=xz(u,v);emit(roof,m.trim,panel,x,Y.r,z,1,1,1,r);
    emit(roof,letters,name,x,Y.r+.50,z,1.06,1.06,1.06,r);
  }

  // ---- Piers: sunk panels, plain caps of the third floor with their small key block, paired blocks under the ledge.
  const on=(p,face,o,s,y0,y1,w,d,g=body,mt=m.cream)=>{
    // face 0 front, 1 and -1 the sides; o: distance of the plate from the pier centre.
    const r=p.r+face*Math.PI/2,x=p.xz[0]+Math.sin(r)*o+Math.cos(r)*s,z=p.xz[1]+Math.cos(r)*o-Math.sin(r)*s;
    box(g,mt,x,(y0+y1)/2,z,w,y1-y0,d,r);
  };
  for(const p of piers){
    for(const face of[0,1,-1])for(const[y0,y1,h]of[[6.12,11.55,.30],[Y.f3+.22,15.50,.28]]){
      for(const s of[-1,1])on(p,face,h+.008,s*(h-.045),y0,y1,.09,.024);
      on(p,face,h+.008,0,y1-.10,y1,h*2-.18,.024);on(p,face,h+.008,0,y0,y0+.10,h*2-.18,.024);
    }
    for(const face of[0,1,-1]){on(p,face,.32,0,15.60,15.74,.17,.07);on(p,face,.335,0,15.64,15.70,.11,.07);}
    on(p,0,.345,0,6.02,6.09,.70,.03);on(p,1,.345,0,6.02,6.09,.70,.03);on(p,-1,.345,0,6.02,6.09,.70,.03);
    if(p.id==="T1")continue;
    for(const s of[-.17,.17])on(p,0,.47,s,4.83,4.935,.20,.24);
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
    const s=.0,c=Math.cos(p.r),k=Math.sin(p.r),x=p.xz[0]+k*.50+c*(p.id==="PL"?-.2:s),z=p.xz[1]+Math.cos(p.r)*.50-k*(p.id==="PL"?-.2:s);
    tube(body,m.iron,x,Y.f1+.23,z,.075,.27,.075,14);tube(body,m.iron,x,Y.f1+.05,z,.03,.10,.03,8);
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

  // ---- Verandah ceilings: a trough of warm light round each bay and a lit recess in its middle.
  const down=(mt,s0,s1,o0,o1,y)=>{
    const q=cut(s0,s1),w=(e,o)=>{const[x,z]=xz(e.p[0]+e.m[0]*o,e.p[1]+e.m[1]*o);return[x,y,z];},n=[0,-1,0];
    for(let i=1;i<q.length;i++)quad(body,mt,w(q[i-1],o0),w(q[i],o0),w(q[i],o1),w(q[i-1],o1),[[q[i-1].s,0],[q[i].s,0],[q[i].s,1],[q[i-1].s,1]],[n,n,n,n]);
  };
  // Light that washes in from the edge of a recess: bright at the rim, gone after `t`.
  const wash=hk.canvas(4,128,(c,w,h)=>{const g=c.createLinearGradient(0,h,0,0);g.addColorStop(0,"#fff");g.addColorStop(.25,"#c9bba6");g.addColorStop(1,"#3a3733");c.fillStyle=g;c.fillRect(0,0,w,h);});wash.wrapS=wash.wrapT=T.ClampToEdgeWrapping;m.panel.map=wash;
  const frame=(mt,s0,s1,o0,o1,t,y)=>{if(mt===m.panel){down(mt,s0,s1,o0,o0-t,y);down(mt,s0,s1,o1,o1+t,y);return;}down(mt,s0,s1,o0,o0-t,y);down(mt,s0,s1,o1+t,o1,y);down(mt,s0,s0+t,o0-t,o1+t,y);down(mt,s1-t,s1,o0-t,o1+t,y);};
  const two=x=>{x.side=T.DoubleSide;return x;};
  m.ceiling=two(new T.MeshStandardMaterial({color:0xb9b3aa,roughness:.9}));m.recess=two(new T.MeshStandardMaterial({color:0xddd2bd,roughness:.9}));two(m.cove);two(m.panel);
  L.shade(m.ceiling,"ceiling","outgoingLight=diffuseColor.rgb*(.155+.04*hsValue(lsUV(hkPos)*.8))*vec3(1.,.97,.95)*(1.+lsNight*1.2);");
  L.shade(m.recess,"recess","outgoingLight=diffuseColor.rgb*.24*vec3(1.,.93,.80)*(1.+lsNight*.9);");
  for(const b of bays)for(const[,y1]of L.floors){
    const curve=b.id==="L0PL"||b.id==="PRT0",deep=curve?-1.85:-2.45,y=y1+.005,a=b.s0+.62,z=b.s1-(b.id==="return"?.3:.62);
    down(m.ceiling,b.s0+.02,b.s1-.02,-.35,deep-.25,y);
    if(b.id==="return")continue;
    frame(m.panel,a,z,-.72,deep,curve?.16:.26,y-.012);
    if(z-a>1.9){const i=curve?.55:.42,j=curve?.26:.40;down(m.recess,a+i,z-i,-.72-j,deep+j,y-.016);frame(m.panel,a+i,z-i,-.72-j,deep+j,curve?.14:.34,y-.022);}
  }

  // ---- Blinds as they hung in 2020 to 2022: [bay, floor, from, to, how far down].
  m.blind=new T.MeshStandardMaterial({color:0xcdc5b6,roughness:.95,side:T.DoubleSide});
  L.shade(m.blind,"blind","vec2 q=vec2(dot(hkPos.xz,vec2(.7,.7)),hkPos.y);outgoingLight=outgoingLight*(.80+.08*hsValue(q*vec2(1.3,.4)))*(1.-lsNight*.4)+diffuseColor.rgb*vec3(1.,.8,.5)*.35*lsNight;");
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
