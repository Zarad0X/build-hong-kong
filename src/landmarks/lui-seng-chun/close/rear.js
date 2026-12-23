// Lui Seng Chun, close range: rear galleries, the steel stair of 2012, the lettered wall and the yard with its gate.
// Seen from Tong Mi Road in SS2_07, SS2_20, SS2_24, SS2_33 and Px3_20/21.
window.luiSengChunRear=L=>{
  const {kit,m,Y,xz,turn,IN,REAR,wall,flat,quad}=L,{T,hk,box,tube,beam,slab,body,base,ground}=kit,P=q=>q.map(p=>xz(...p));
  const G=.12,H=[G,Y.f1-.02,Y.f2-.02,Y.f3-.18,Y.r-.16],HEI='"PingFang TC","Noto Sans CJK TC","Microsoft JhengHei",sans-serif';
  const inner=wall(...REAR.inner),end=wall(IN[3],REAR.inner[0]),side=wall(REAR.inner[1],REAR.wing),back=wall(REAR.wing,[0,REAR.wing[1]]);

  // ---- Walls: the gallery's back wall and the kitchen wing.
  for(const w of[inner,end,side,back]){w.box(body,m.cream,-.02,w.w+.02,.05,Y.r-.1,-.22,0);w.box(body,m.trim,-.02,w.w+.02,G,G+.22,0,.03);}
  // The party wall towards 117A comes down to the ground behind the front pier; the shop's own lining stays inside it.
  {const w=wall([-.02,-10.1],[-.02,-3.0]);w.box(base,m.cream,0,w.w,.05,Y.ceil+.02,-.26,0);w.box(base,m.trim,0,w.w,G,G+.22,0,.03);}
  // Brown doors: glazed heads with a lozenge light, panels below, a pair of shutters laid back on the wall.
  function door(w,s,y,W=1.12,Hh=2.62,g=body){
    w.box(g,m.timber,s-W/2-.08,s+W/2+.08,y,y+Hh+.08,0,.06);
    for(const k of[-1,1]){const c=s+k*W/4,q=W/4-.03;
      w.box(g,m.timber,c-q,c+q,y+.03,y+Hh,.05,.085);
      w.quad(g,m.pane,c-q+.07,c+q-.07,y+1.16,y+Hh-.42,.088);w.quad(g,m.recess,c-q+.07,c+q-.07,y+1.16,y+Hh-.42,.0865);
      for(let i=1;i<5;i++)w.box(g,m.timber,c-q+.05,c+q-.05,y+1.16+i*.21,y+1.185+i*.21,.085,.10);w.box(g,m.timber,c-.01,c+.01,y+1.16,y+Hh-.42,.085,.10);
      w.box(g,m.timber,c-q+.07,c+q-.07,y+.18,y+.98,.085,.105);
      const a=w.pt(c-q+.06,y+Hh-.2,.095),b=w.pt(c,y+Hh-.07,.095),d=w.pt(c+q-.06,y+Hh-.2,.095),e=w.pt(c,y+Hh-.34,.095);for(const[p,r]of[[a,b],[b,d],[d,e],[e,a]])beam(g,m.timber,p,r,.022);
    }
  }
  for(let f=0;f<4;f++){
    const y=H[f];
    for(const s of[1.35,4.25])door(inner,s,y);door(end,2.1,y,1.0,2.5);door(back,.95,y,.92,2.35);
    if(!f)continue;
    // Slender posts, spreading at the head; they stand on every floor and carry the slab above.
  }
  const edge=REAR.gallery.slice(0,-1).concat([[1.95+.06,-7.35]]);
  const posts=[[6.15,-7.27],[4.02,-7.27],[2.10,-7.27]];
  for(let f=0;f<4;f++)for(const[u,v]of posts){
    const[x,z]=xz(u,v),r=turn(0,-1),top=H[f+1]-.24;box(body,m.trim,x,(H[f]+top)/2,z,.17,top-H[f],.17,r);
    box(body,m.trim,x,top-.03,z,.52,.07,.20,r);box(body,m.trim,x,top-.09,z,.34,.07,.19,r);
  }
  // Slab edges, handrail and thin iron balusters with their scrolls, drawn on one sheet per 1.2 m.
  const iron=L.sheet(512,384,(c,W,Hh)=>{
    c.clearRect(0,0,W,Hh);c.strokeStyle="#2b2523";c.lineCap="round";
    for(let i=0;i<8;i++){const x=32+i*64;c.lineWidth=9;c.beginPath();c.moveTo(x,0);c.lineTo(x,Hh);c.stroke();c.lineWidth=7;c.beginPath();c.arc(x+13,92,13,Math.PI*.9,Math.PI*2.35);c.stroke();c.beginPath();c.arc(x+13,60,13,-Math.PI*.35,Math.PI*1.1);c.stroke();}
    c.lineWidth=13;for(const y of[8,132,Hh-10]){c.beginPath();c.moveTo(0,y);c.lineTo(W,y);c.stroke();}
  },{clear:true,rough:.6});iron.map.wrapS=T.RepeatWrapping;iron.side=T.DoubleSide;
  for(let f=1;f<5;f++){
    let run=0;
    for(let i=1;i<edge.length;i++){
      const w=wall(edge[i-1],edge[i]),y=H[f];
      w.box(body,m.trim,-.02,w.w+.02,y-.26,y+.02,-.16,.05);w.box(body,m.trim,-.02,w.w+.02,y-.06,y+.03,-.1,.10);
      if(f<4){
        w.box(body,m.timber,-.01,w.w+.01,y+.92,y+1.02,-.075,.035);w.box(body,m.timber,-.01,w.w+.01,y+.88,y+.92,-.05,.01);
        w.quad(body,iron,0,w.w,y+.05,y+.89,-.02,[[run/1.2,0],[(run+w.w)/1.2,0],[(run+w.w)/1.2,1],[run/1.2,1]]);run+=w.w;
      }else{w.box(kit.roof,m.cream,-.02,w.w+.02,y,y+.72,-.18,-.02);w.box(kit.roof,m.trim,-.02,w.w+.02,y+.70,y+.78,-.22,.03);}
    }
  }
  flat(body,m.white,[...REAR.gallery,...REAR.inner.slice().reverse()],H[1]-.262,false);
  for(let f=1;f<4;f++)flat(body,m.deck,[...REAR.gallery,...REAR.inner.slice().reverse()],H[f]+.012);
  for(const a of[side,back]){a.box(kit.roof,m.cream,0,a.w,Y.r-.2,Y.r+.72,-.18,-.02);a.box(kit.roof,m.trim,-.02,a.w+.02,Y.r+.70,Y.r+.78,-.22,.03);}
  for(let f=1;f<5;f++)for(const u of[7.3,5.1,3.0]){const[x,z]=xz(u,-6.6);box(body,m.iron,x,H[f]-.31,z,.27,.10,.27,turn(0,1));box(body,m.recess,x,H[f]-.363,z,.21,.012,.21,turn(0,1));}
  // Pipes: black at the corner of the front block, painted ones on the kitchen wing.
  L.pipe(body,9.16,-9.50,.12,Y.r-.4,.06);
  for(const[u,v,r]of[[2.12,-9.6,.055],[2.12,-9.35,.035],[1.7,-10.22,.055]]){const[x,z]=xz(u,v);tube(body,m.trim,x,8.2,z,r,15.6,r,14);for(let y=2;y<16;y+=1.9)tube(body,m.trim,x,y,z,r*1.35,.10,r*1.35,14);}

  // ---- Steel stair: faceted landings with leaning glass, two flights to each storey beside the party wall.
  const glass=new T.MeshStandardMaterial({color:0x8fa3ab,roughness:.2,transparent:true,depthWrite:false,side:T.DoubleSide});
  L.shade(glass,"stairglass",`vec3 n=lsN,ray=hsRay();if(dot(n,ray)>0.)n=-n;vec2 q=lsFace(hkPos,n);
    // Clear sheets, a little grey-green, with a light bloom of dust low down.
    float fr=.07+.80*pow(1.-abs(dot(n,ray)),3.);vec3 mir=hsSoft(hkPos,reflect(ray,n),.03);
    float dust=.10*hsValue(q*vec2(1.3,.6))*smoothstep(1.5,.0,fract(hkPos.y/3.9)*3.9);
    float a=clamp(.36+dust+fr*.62,0.,.93);outgoingLight=(vec3(.092,.118,.112)*.55*mix(1.,.25,lsNight)+vec3(.30,.32,.31)*dust*.6+mir*fr*hkStrength*(1.-.8*lsNight))/a*(.95+.08*hsValue(q*.9));diffuseColor.a=a;`);
  const soffit=new T.MeshStandardMaterial({color:0x5c5a58,roughness:.5,metalness:.2,side:T.DoubleSide});
  L.shade(soffit,"ribbed",`vec2 w=lsUV(hkPos);float g=fract(w.x/.125);outgoingLight*=(.42+.34*smoothstep(.0,.25,g)*(1.-smoothstep(.7,.95,g)))*(1.+lsNight*.6);`);
  const OUT=[[4.2,-7.40],[4.35,-11.6],[2.75,-11.1],[2.45,-14.0],[.28,-14.75]],IN_=[[.28,-13.75],[2.05,-13.75],[2.05,-10.2],[1.98,-7.45]];
  // Landings lie about 1.5 m below the floors (SS2_20, SS2_24); a short flight leads up to each floor's platform.
  const lift=[3.55,7.45,11.35,15.35],plat=[H[1],H[2],H[3],Y.r-.16];
  lift.forEach((y,k)=>{
    const out=OUT.map(([u,v],i)=>i===1||i===2?[u+[.25,-.15,.05,-.35][k],v+[.0,-.25,.2,-.5][k]]:[u,v]),poly=[...out,...IN_];slab(body,m.steel,P(poly),y-.30,.28);flat(body,soffit,poly,y-.312,false);flat(body,m.court,poly,y-.012);
    for(let i=1;i<out.length;i++){
      const w=wall(out[i-1],out[i]),n=Math.max(1,Math.round(w.w/1.25));
      w.box(body,m.steel,-.02,w.w+.02,y-.36,y+.05,-.03,.06);
      for(let j=0;j<=n;j++){const s=w.w*j/n,a=w.pt(s,y-.42,.10),b=w.pt(s,y+1.54,.21);beam(body,m.steel,a,b,.055,.09);}
      for(let j=0;j<n;j++){const s0=w.w*j/n+.05,s1=w.w*(j+1)/n-.05;quad(body,glass,w.pt(s0,y+.02,.12),w.pt(s1,y+.02,.12),w.pt(s1,y+1.46,.20),w.pt(s0,y+1.46,.20));}
      const a=w.pt(-.02,y+1.52,.21),b=w.pt(w.w+.02,y+1.52,.21);beam(body,m.steel,a,b,.06);
      const c=w.pt(0,y+.92,-.06),d=w.pt(w.w,y+.92,-.06);beam(body,m.grey,c,d,.035);
    }
    for(const[u,v]of[[3.3,-9.6],[2.45,-11.9],[1.2,-14.05]]){const[x,z]=xz(u,v);box(body,m.steel,x,y-.33,z,.34,.05,.24,turn(1,0));box(body,m.spot,x,y-.362,z,.28,.015,.18,turn(1,0));}
    // Flights: from the landing below, half-way back towards the wing, and up again.
    const y0=k?plat[k-1]:G,yh=plat[k];
    for(const[u,v0,v1,a,b,N]of[[.72,k?-11.3:-10.4,-13.75,y0,y,k?14:18],[1.58,-13.75,-11.3,y,yh,9]]){
      for(let i=0;i<N;i++){const t=(i+.5)/N,[x,z]=xz(u,v0+(v1-v0)*t);box(body,m.steel,x,a+(b-a)*(i+1)/N-.02,z,.80,.045,.27,turn(0,1));}
      for(const s of[-.42,.42]){const p=xz(u+s,v0),q=xz(u+s,v1);beam(body,m.steel,[p[0],a+.02,p[1]],[q[0],b-.02,q[1]],.04,.24);beam(body,m.grey,[p[0],a+1.0,p[1]],[q[0],b+.96,q[1]],.035);}
    }
    slab(body,m.steel,P([[.28,-11.35],[2.05,-11.35],[2.05,-10.35],[.28,-10.35]]),yh-.16,.14);
  });
  for(const[u,v,top]of[[4.12,-7.52,lift[3]+1.1],[4.16,-9.1,lift[3]+1.1],[4.0,-11.0,lift[3]],[2.75,-13.2,lift[3]],[4.0,-9.0,lift[2]],[2.12,-10.9,lift[3]],[2.12,-13.7,lift[3]]]){const[x,z]=xz(u,v);box(body,m.steel,x,(top+.1)/2,z,.13,top-.1,.13,turn(1,0));}
  // Dark screen with upright slots between stair and wing.
  const slots=L.sheet(512,1024,(c,W,Hh)=>{c.fillStyle="#1f1e1f";c.fillRect(0,0,W,Hh);const r=hk.rng(88);for(let i=0;i<16;i++)for(let y=r()*70;y<Hh;){const l=40+r()*90;if(r()<.62){c.fillStyle="#b9bec2";c.fillRect(10+i*32,y,7,l);}y+=l+26+r()*60;}},{rough:.6});
  back.quad(body,slots,.05,1.62,H[1]+.05,Y.r-.3,.30);back.box(body,m.steel,.02,1.65,H[1]-.05,Y.r-.25,.22,.29);

  // ---- Grey end wall with the emblem and the upright name in blue metal letters.
  slab(body,m.fin,P([[0,-12.9],[.27,-12.9],[.27,-16.15],[0,-16.15]]),.05,17.7);
  const fin=wall([.27,-12.9],[.27,-16.15]);fin.box(body,m.trim,3.13,3.32,.05,17.8,-.3,.10);
  const word=(w,h,paint)=>[["#17253f",0],["#20365c",1],["#30507f",2]].map(([col,i])=>[L.sheet(w,h,(c,W,Hh)=>{c.clearRect(0,0,W,Hh);c.fillStyle=c.strokeStyle=col;c.textBaseline="middle";c.textAlign="center";paint(c,W,Hh);},{clear:true,rough:.5}),i]);
  const letters=(g,w,s0,s1,y0,y1,t,set,step=.022)=>{for(const[mt,i]of set)w.quad(g,mt,s0,s1,y0,y1,t+i*step);};
  letters(body,fin,2.02,2.62,7.40,17.36,.03,word(128,2048,(c,W)=>{c.font=`900 116px ${HEI}`;[..."香港浸會大學中醫藥學院雷生春堂"].forEach((k,i)=>c.fillText(k,W/2,70+i*136.4));}));
  letters(body,fin,1.05,2.02,16.20,17.25,.03,word(512,560,(c)=>{c.lineWidth=34;c.lineJoin="miter";
    // An open book, solid metal: the folded page behind with a cut between it and the upright page, whose centre is open.
    c.beginPath();c.moveTo(40,128);c.lineTo(180,128);c.lineTo(180,404);c.lineTo(342,404);c.lineTo(462,470);c.lineTo(462,548);c.lineTo(330,488);c.lineTo(40,488);c.fill();
    c.fillRect(200,24,262,360);c.globalCompositeOperation="destination-out";c.fillRect(246,72,170,34);c.fillRect(246,138,40,186);c.fillRect(246,290,170,34);c.fillRect(376,138,40,152);c.fillRect(310,150,42,112);c.globalCompositeOperation="source-over";}));

  // ---- Yard: paving, sliding gates, lettered portal, trees in their beds.
  const yard=wall(IN[3],[0,-17.1]);
  flat(ground,m.court,[...REAR.inner,[1.95,-10.1],[0,-10.1],[0,-17.0],[9.3,-9.55]],G+.012);
  // The gates have a paint of their own: grey with some blue in it (SS2_09, SS2_10), unlike the brown steel of the stair.
  const paint=new T.MeshStandardMaterial({color:0x7c7e87,roughness:.55,metalness:.1});
  L.shade(paint,"gatepaint",L.HOLD+`vec3 n=lsN;vec2 q=lsFace(hkPos,n);outgoingLight*=(.93+.10*hsValue(q*vec2(2.,.7))+.05*(hsValue(q*31.)-.5))*mix(1.,.62,smoothstep(.6,.95,-n.y))*mix(.80,1.,lsDay(hkPos,n));`);
  const gate=(s0,s1,y1,n)=>{for(const[a,b]of[[G+.05,G+.13],[y1-.10,y1],[y1-.42,y1-.37]])yard.box(base,paint,s0,s1,a,b,-.03,.03);for(let i=0;i<=n;i++){const s=s0+(s1-s0)*i/n;yard.box(base,paint,s-.014,s+.014,G+.1,y1-.05,-.028,.014);}for(const s of[s0,s1])yard.box(base,paint,s-.035,s+.035,G,y1,-.04,.04);};
  gate(.14,3.22,2.42,27);gate(3.30,6.36,2.42,27);yard.box(base,paint,.05,6.4,2.46,2.74,-.09,.09);yard.box(base,paint,.02,.14,G,2.74,-.09,.09);yard.box(base,m.iron,0,6.4,G-.02,G+.02,-.05,.05);
  const S0=6.40,S1=yard.w-.02;
  yard.box(base,m.fin,S0,6.86,.05,3.18,-.15,.15);yard.box(base,m.fin,6.86,8.16,2.52,3.18,-.15,.15);yard.box(base,m.fin,8.16,S1,.05,3.18,-.15,.15);
  gate(6.90,8.12,2.18,11);yard.box(base,paint,6.86,8.16,2.22,2.52,-.08,.05);
  letters(base,yard,6.90,9.78,2.84,3.06,.155,word(2048,156,(c,W)=>{c.font=`900 128px ${HEI}`;c.fillText("香港浸會大學中醫藥學院-雷生春堂",W/2,82,W-8);}),.009);
  letters(base,yard,6.90,9.78,2.71,2.82,.155,word(2048,78,(c,W)=>{c.font=`700 62px ${HEI}`;c.fillText("Hong Kong Baptist University School of Chinese Medicine - Lui Seng Chun",W/2,40,W-8);}),.006);
  // Service doors as fine joints, bell, lamp and a box on the plain part of the wall.
  for(const[a,b]of[[8.75,9.75],[9.95,11.35]]){for(const[x0,x1,y0,y1]of[[a,a+.012,.16,2.1],[b-.012,b,.16,2.1],[a,b,2.09,2.10]])yard.box(base,paint,x0,x1,y0,y1,.146,.153);yard.box(base,m.grey,b-.14,b-.10,1.0,1.14,.15,.175);}
  yard.box(base,m.grey,9.1,9.45,1.55,1.85,.15,.158);
  const red=new T.MeshStandardMaterial({color:0xa32a22,roughness:.4});L.shade(red,"red","outgoingLight*=.94+.1*hsValue(hkPos.xy*20.);");
  const disc=(s,y,r,mt)=>{const g=new T.Mesh(new T.CylinderGeometry(r,r,.07,28),mt);g.position.set(...yard.pt(s,y,.18));g.rotation.set(Math.PI/2,0,0);g.rotation.order="YXZ";g.rotation.set(Math.PI/2,yard.r,0,"YXZ");base.add(g);};
  disc(10.15,2.46,.12,red);disc(10.62,2.46,.085,m.recess);
  // Flower bed with leaf litter round the first tree.
  const bed=[[6.9,-8.95],[7.6,-10.4],[6.2,-11.6],[4.27,-11.25],[4.31,-10.42],[4.47,-9.68],[4.66,-8.95]],soil=new T.MeshStandardMaterial({color:0x4a3727,roughness:1});
  L.shade(soil,"litter","vec2 w=lsUV(hkPos);float a=hsHash(floor(mat2(.8,.6,-.6,.8)*w*vec2(37.,61.)+hsValue(w*21.)*1.5)),b=hsValue(w*41.);outgoingLight*=(.55+.9*a*b)*mix(vec3(1.),vec3(1.32,1.05,.78),step(.78,a))*lsDay(hkPos,vec3(0.,1.,0.));");
  // Its rim is one low wall of washed granite chips, wide enough on the yard side to sit on (SS2_06).
  const RIM=.43,chips=new T.MeshStandardMaterial({color:0xa19d94,roughness:.92});
  L.shade(chips,"chips",L.HOLD+`vec3 n=lsN;vec2 q=lsFace(hkPos,n);float fw=lsFine(q),near=1.-smoothstep(.002,.009,fw);
    float a=hsValue(q*310.)*.6+hsHash(floor(q*170.))*.4,b=hsValue(q*140.+7.),c=hsValue(q*vec2(2.1,1.3)),y=hkPos.y;
    float k=.80+.16*c+near*(.46*(smoothstep(.40,.72,a)-.45)+.22*(b-.5));
    k*=1.-.30*exp(-max(y-.12,0.)*9.)*(.5+hsValue(q*vec2(7.,2.)))*step(abs(n.y),.5);k*=1.-.20*smoothstep(.55,.85,hsValue(vec2(q.x*5.,q.y*.7)+4.));
    outgoingLight*=k*mix(vec3(1.),vec3(.94,.98,.93),c)*mix(.72,1.,lsDay(hkPos,n));`);
  const pit=[[6.78,-9.12],[7.42,-10.38],[6.16,-11.44],[4.72,-11.13],[4.76,-10.36],[4.90,-9.62],[5.02,-9.12]],lip=P(bed),hole=P(pit);
  lip.forEach((p,i)=>{const j=(i+1)%lip.length,q=lip[j],a=hole[i],b=hole[j],y=G+RIM,Q=(A,B,y0,y1)=>quad(ground,chips,[A[0],y0,A[1]],[B[0],y0,B[1]],[B[0],y1,B[1]],[A[0],y1,A[1]]);
    Q(p,q,G,y);Q(b,a,y-.12,y);quad(ground,chips,[p[0],y,p[1]],[q[0],y,q[1]],[b[0],y,b[1]],[a[0],y,a[1]]);});
  flat(ground,soil,pit,G+RIM-.08);
  const leafy=(name,colour)=>{const g=window.HK_PROPS.garden({group:ground,seed:"lui-seng-chun-"+name});return{...g,done(){g.plant(name);ground.traverse(o=>{if(o.name==="garden_"+name+"_leaves")o.material.color.setRGB(...colour);});}};};
  const V=(a,b,c)=>new T.Vector3(a,b,c),dark=leafy("fig",[1.0,.92,.78]),long=leafy("longleaf",[1.55,1.22,.80]);
  // Left tree: several stems and an uneven crown of small dark leaves with holes in it; it leans out over the gate.
  {const g=dark,[x,z]=xz(6.3,-10.3),[ox,oz]=[xz(7,-11.2)[0]-xz(6.3,-10.3)[0],xz(7,-11.2)[1]-xz(6.3,-10.3)[1]],r=hk.rng(1190),R=2.15,H=2.75,cy=4.75;
    for(let k=0;k<7;k++){const a=k*.9+r(),q=.5+r()*.7,lean=.55*r();g.limb([V(x+(r()-.5)*.4,G+.2,z+(r()-.5)*.4),V(x+Math.cos(a)*q*.5+ox*lean*.4,2.2+r()*.6,z+Math.sin(a)*q*.5+oz*lean*.4),V(x+Math.cos(a)*q*1.5+ox*lean,4.3+r(),z+Math.sin(a)*q*1.5+oz*lean),V(x+Math.cos(a+.5)*q*2.1+ox*lean,5.4+r()*1.2,z+Math.sin(a+.5)*q*2.1+oz*lean)],.075,.014,6,[.50,.45,.40]);}
    for(let i=0;i<2300;i++){const yy=1-2*(i+.5)/2300,a=i*2.399963,s=Math.sqrt(1-yy*yy),d=V(Math.cos(a)*s,yy,Math.sin(a)*s);
      const lump=g.noise3(d.x*2.4+4,d.y*2.4,d.z*2.4,17),hole=g.noise3(d.x*4.2+1,d.y*4.2,d.z*4.2,23);if(hole<.40&&r()<.92)continue;
      const k=(.42+.92*lump)*(r()<.35?.50+.45*r():.90+.26*r());
      g.clip(V(x+d.x*R*k+ox*.55,cy+d.y*H*k,z+d.z*R*k+oz*.55),d,.26+.24*r(),(.80+.42*Math.max(0,d.y+.3))*(.45+.62*k)*(.8+.4*r()),r,r()<.15?.9:0);}}
  // Right tree: one bent stem that forks low, few branches, long smooth leaves standing in rosettes at the tips.
  {const g=long,[x,z]=xz(3.95,-13.55),r=hk.rng(232),tips=[],bark=[.56,.45,.35],leaf=(()=>{const n=5,p=[],uv=[],ix=[];for(let i=0;i<=n;i++){const t=i/n,w=.42*Math.pow(Math.sin(Math.PI*Math.min(1,.04+t*.94)),.8)*(1-.25*t);for(const s of[-1,0,1]){p.push(s*w*.27,t,-.16*t*t+(s?.035:0));uv.push(.5+s*.5,t);}if(i<n)for(const k of[0,1]){const a=i*3+k;ix.push(a,a+1,a+4,a,a+4,a+3);}}const q=new T.BufferGeometry();q.setAttribute("position",new T.Float32BufferAttribute(p,3));q.setAttribute("uv",new T.Float32BufferAttribute(uv,2));q.setIndex(ix);q.computeVertexNormals();return q;})();
    const leafMat=[[0x7c9a3c,"a"],[0xa3b750,"b"],[0x5f8034,"c"]].map(([hex,key])=>{const mt=new T.MeshStandardMaterial({color:hex,roughness:.45,side:T.DoubleSide});mt.defines={...mt.defines,USE_UV:""};L.shade(mt,"longleaf-"+key,`outgoingLight*=.80+.34*vUv.y;outgoingLight=mix(outgoingLight,outgoingLight*vec3(1.35,1.32,1.0),(1.-smoothstep(.02,.07,abs(vUv.x-.5)))*.6);outgoingLight+=diffuseColor.rgb*.14*hkStrength;`);return mt;});
    const branch=(p,d,l,w,depth)=>{const q=[p.clone()];let v=d.clone().normalize();for(let i=0;i<4;i++){v.add(V((r()-.5)*.42,(r()-.32)*.34,(r()-.5)*.42)).normalize();q.push(q.at(-1).clone().addScaledVector(v,l/4));}
      g.limb(q,w,w*(depth?.55:.4),depth>1?9:6,bark);if(!depth){tips.push([q.at(-1),v.clone()],[q[3].clone().addScaledVector(V(r()-.5,.3,r()-.5),.35),v.clone()],[q[1].clone().addScaledVector(V(r()-.5,.4,r()-.5),.4),v.clone()],[q[2].clone().addScaledVector(V(r()-.5,.4,r()-.5),.3),v.clone()]);return;}
      const n=depth>1?3:3;for(let i=0;i<n;i++){const a=i*2.1+r()*1.4;branch(q[i?q.length-1-(i%2):q.length-1],v.clone().multiplyScalar(.75).add(V(Math.cos(a)*.8,.28+.3*r(),Math.sin(a)*.8)),l*(.70+.2*r()),w*.58,depth-1);}};
    g.limb([V(x,G,z),V(x+.16,1.2,z-.10),V(x-.05,2.3,z+.06),V(x+.14,3.1,z+.16)],.105,.085,10,bark);
    for(let i=0;i<5;i++){const a=i*1.26+.4;branch(V(x+.14,3.05,z+.16),V(Math.cos(a)*.62,1,Math.sin(a)*.62),1.55+.4*r(),.066,2);}
    const up=V(0,1,0);for(const[p,d]of tips){const n=7+Math.floor(r()*4),c=r()*7,axis=d.clone().add(V(0,.7,0)).normalize();for(let i=0;i<n;i++){const a=c+i*2.39996,side=V(Math.cos(a),0,Math.sin(a)),dir=axis.clone().multiplyScalar(.50+.25*r()).addScaledVector(side,.85).normalize(),l=.25+.15*r();
      const zz=axis.clone().addScaledVector(dir,-axis.dot(dir)).normalize(),xx=dir.clone().cross(zz).normalize(),qn=new T.Quaternion().setFromRotationMatrix(new T.Matrix4().makeBasis(xx,dir,zz));kit.emit(ground,leafMat[(i+n)%3],leaf,p.x,p.y,p.z,l*1.05,l,l,qn);}}
  }
  for(const[u,v,h]of[[7.0,-10.0,.7],[5.6,-11.0,.6],[5.4,-9.7,.8]]){const[x,z]=xz(u,v);long.clump(x,G+RIM-.08,z,"big",h,{count:4,seed:u*7});}
  dark.done();long.done();
  // Two bronze figures side by side on the rim of the bed: the patient on the left holds out his arm, the physician feels the pulse.
  {const[x,z]=xz(4.45,-10.05);for(const who of["Patient","Physician"])kit.emit(ground,L.figureMetal,window["luiSengChunBronze"+who](T),x,G+.012,z,1,1,1,turn(-1,-.25));}
  // The plain wall by the yard: grey concrete with render seams, lift joints, rain marks and a few pipes; the inside is paler.
  for(const[s,y0,y1,q]of[[S1-.22,.12,3.1,.022],[S1-.36,.12,2.7,.03]]){const p=yard.pt(s,0,.18);tube(base,m.grey,p[0],(y0+y1)/2,p[2],q,y1-y0,q,10);}
  return{};
};
