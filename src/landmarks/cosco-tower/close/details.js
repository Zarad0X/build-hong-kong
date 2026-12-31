// Near view only: the lobby and its portal, the lions, escalators, lettering, lamps, flag poles.
window.buildCoscoClose=(K,M,A,P,Q)=>{
  const {T,hk,front,emit,flatTop,rect,block,bar,set,many,lathe,level}=K,{granite,bronze,soffit,fin,copper,backing}=M,{E,N,LW,LN,inE,inN,FLOOR,CEIL,NL}=P,w="entrance";
  const std=(name,...a)=>Object.assign(K.std(...a),{name}),gold=std("gold","#c79a45",.32,.75),steel=std("steel","#b4b6b4",.3,.35),dark=std("ink","#26262a",.6,.2),portal=std("portal","#b08a78",.42),rose=std("rose","#c08c79",.6),carpet=std("carpet","#7d1f1a",1),polished=std("polished","#4a443e",.12,.1),yellow=std("yellow","#c99a2a",.6),mat=std("mat","#6f6f6c",.95),
    marble=std("marble-wall","#8d8378",.35,0,{emissive:"#4a3a28",emissiveIntensity:.3}),warm=std("warm","#4a4036",.7,0,{emissive:"#3a2a18",emissiveIntensity:.35}),glow=std("glow","#ffe9bd",.6,0,{emissive:"#ffd894",emissiveIntensity:.9}),step=std("step","#343638",.6,.4);
  // The clear glass carries what stands before it: the metal ceiling above, the street and the houses across it.
  K.clad.glass(M.pure,{sky:"#8d9693",up:"#7b7b78",town:"#59605c",mirror:.2,pane:[2.4,3.9],tilt:.15,bow:.25});
  // Slabs of veined grey-brown stone, 1.2 by 1.6 m, each the mirror image of its neighbour; the joint is the edge of the picture.
  marble.map=hk.canvas(512,680,(c,W,H)=>{const r=hk.rng(5);c.fillStyle="#b3a594";c.fillRect(0,0,W,H);for(let i=0;i<90;i++){c.fillStyle=`rgba(${i%2?"205,192,172":"120,104,88"},${.05+.1*r()})`;c.beginPath();c.ellipse(r()*W,r()*H,30+110*r(),14+40*r(),.8+.5*r(),0,7);c.fill();}
    for(let i=0;i<34;i++){c.strokeStyle=i%3?`rgba(92,76,62,${.12+.3*r()})`:`rgba(226,214,196,${.15+.3*r()})`;c.lineWidth=1+3*r()*r();let x=r()*W*1.2-60,y=-20;c.beginPath();c.moveTo(x,y);while(y<H)c.lineTo(x+=(r()-.36)*46,y+=20+34*r());c.stroke();}
    c.strokeStyle="#4b4138";c.lineWidth=5;c.strokeRect(0,0,W,H);});
  marble.map.wrapS=marble.map.wrapT=T.MirroredRepeatWrapping;marble.map.repeat.set(1/1.2,1/1.6);
  const cove=std("cove","#ffd9a0",.6,0,{emissive:"#ffb45e",emissiveIntensity:1.1});K.lit(marble,"#74695c",1.2);K.lit(warm,"#54463a");K.lit(portal,"#8c776c",.85);K.lit(rose,"#a78777",.85);K.lit(mat,"#5d5c5a",.8);K.lit(carpet,"#7c2a20",.8);
  // Portal and lion blocks are granite too: its grain, and the light of the street on the sides that face it.
  for(const m of [portal,rose])hk.shader(m,"cosco-portal-v2",`{vec3 n=inverseTransformDirection(normal,viewMatrix),a=abs(n);vec2 p=a.y>.65?hkPos.xz:vec2(dot(hkPos.xz,normalize(vec2(-n.z,n.x)+1e-4)),hkPos.y);vec3 g=texture2D(coscoGrain,p*3.1).rgb*2.,g2=texture2D(coscoGrain,p.yx*1.9+.31).rgb*2.;g=mix(g,g2,.5);
    vec3 way=normalize((hkLocal*vec4(n,0.)).xyz);outgoingLight*=mix(vec3(1.),g,.5)*mix(.42,1.08,smoothstep(-.35,.9,dot(way,normalize(vec3(.62,.25,-.72)))));}`,{coscoGrain:{value:M.grain}},"uniform sampler2D coscoGrain;uniform mat4 hkLocal;");
  // The polished floor mirrors the room: the ray is followed to the dark ceiling with its spots, the brown walls or the bright street side.
  hk.shader(polished,"cosco-mirror-floor",`
    {vec3 eye=hkAtlas?hkEye:cameraPosition,ray=normalize((hkLocal*vec4(normalize(hkWorld-eye),0.)).xyz);ray.y=max(.03,abs(ray.y));vec2 p=hkPos.xz,lo=vec2(-43.6,-21.2),hi=vec2(-13.6,-.9);
    vec2 far_=mix(lo,hi,step(0.,ray.xz)),tt=(far_-p)/(ray.xz+sign(ray.xz)*1e-4+1e-6);float wall=min(tt.x,tt.y),top=3.9/ray.y,t=min(wall,top),h=ray.y*t;vec2 q=p+ray.xz*t;
    vec3 c;if(top<wall){vec2 s=vec2(q.x+42.,q.y+20.1)/vec2(1.75,2.6);s=(fract(s+.5)-.5)*vec2(1.75,2.6);c=vec3(.050,.042,.035)+vec3(.5,.38,.22)*(1.-smoothstep(.03,.34,length(s)));}
    else{bool glass=(tt.x<tt.y&&ray.x>0.)||(tt.y<=tt.x&&ray.z<0.);c=glass?mix(vec3(.10,.10,.10),vec3(.42,.45,.46),smoothstep(.2,1.,h)):vec3(.17,.145,.12)*(.8+.4*hkNoise(floor((q.x+q.y)/vec2(1.2))))*mix(.5,1.,smoothstep(0.,.5,h));}
    float f=.22+.6*pow(1.-clamp(ray.y,0.,1.),3.);vec2 g=abs(fract(p/1.2)-.5)*1.2;float w=length(fwidth(p)),line=(1.-smoothstep(.003,.006+w,.6-max(g.x,g.y)))*.006/(.006+w);
    outgoingLight=mix(outgoingLight,c,f)*(1.-.35*line);}`,{hkEye:{value:hk.view.eye},hkAtlas:hk.view.onMap},"uniform vec3 hkEye;uniform bool hkAtlas;uniform mat4 hkLocal;");

  // Lettering stands on the wall it names; every text can be read on a dated photograph.
  function text(F,u,y,d,W,H,lines,color,{font='"Noto Serif TC","Songti TC",serif',weight=700,group=w}={}){
    const map=hk.canvas(1024,Math.round(1024*H/W),(c,cw,ch)=>{c.fillStyle=color;c.textAlign="center";c.textBaseline="middle";for(const [t,at,size,wide=.96,f=font] of lines){c.font=`${weight} ${Math.round(ch*size)}px ${f}`;c.fillText(t,cw/2,ch*at,cw*wide);}});
    const p=F.p(u,y,d),q=F.p(u+.1,y,d),m=new T.Mesh(new T.PlaneGeometry(W,H),new T.MeshStandardMaterial({map,transparent:true,depthWrite:false,roughness:.5,polygonOffset:true,polygonOffsetFactor:-2}));
    m.position.set(p[0],level(...p),p[2]);m.rotation.y=Math.atan2(-(q[2]-p[2]),q[0]-p[0]);m.name="cosco-tower_lettering";K.group(group).add(m);return m;
  }
  const both=[["中遠大廈",.3,.5],["COSCO TOWER",.76,.27,.9,'Georgia,"Times New Roman",serif']];
  text(E,29.75,20.6,.04,4.6,1.25,[["中遠大廈",.52,.86]],"#2d2c2e",{font:'"Kaiti TC","KaiTi",serif'});
  text(E,20.75,2.72,.2,1.0,.42,both,"#4a4039");text(E,38.2,2.72,.2,1.0,.42,both,"#4a4039");text(N,10.0,2.72,.32,1.0,.42,both,"#4a4039");
  text(LW,8.4,2.7,.02,1.3,.5,[["新紀元廣場",.28,.46],["GRAND MILLENNIUM PLAZA",.74,.2,.98,'Georgia,serif']],"#4a4039");
  const signF=front([[19.12,-5.2],[19.12,4.4]]);text(signF,3.4,2.0,.03,4.0,.92,[["新紀元廣場",.27,.42,.6],["GRAND MILLENNIUM PLAZA",.72,.3,.98,'Optima,"Gill Sans",sans-serif']],"#5a4a3a",{weight:600});

  // ---- portal of brown granite set across the corner of the lobby, slightly hollow
  const c0=[inE,-15.2],c1=[-19.6,inN],line=[];for(let i=0;i<=12;i++){const t=i/12,b=.55*(1-(2*t-1)**2);line.push([c0[0]+(c1[0]-c0[0])*t-.707*b,c0[1]+(c1[1]-c0[1])*t+.707*b]);}
  const D=front(line,{round:true}),L=D.L,m=L/2,H0=FLOOR,HD=H0+2.42,HT=H0+3.2,a=.75,b=L-.75;
  D.box(w,portal,a,a+.95,H0,HT,-.35,.35,"");D.box(w,portal,b-.95,b,H0,HT,-.35,.35,"");D.box(w,portal,a+.95,b-.95,HD,HT,-.35,.35,"lr");D.box(w,portal,a-.05,b+.05,HT-.14,HT,-.35,.42,"");
  for(let i=0;i<5;i++)D.box(w,portal,m-.17-.05*i,m+.17+.05*i,HD-.06+i*.178,HD-.06+i*.178+.179,.3,.42+.035*i,""); // keystone in five steps
  text(D,m-1.75,HD+.37,.375,1.9,.5,[["中遠大廈",.52,.84]],"#c08a1c");text(D,m+1.75,HD+.37,.375,1.9,.42,[["COSCO TOWER",.52,.62,.96,'Georgia,"Times New Roman",serif']],"#c08a1c");
  for(const [u,v,y] of [[0,a,H0],[b,L,H0],[a,b,HT]])D.quad(w,M.pure,u,v,y,CEIL);
  // doors: a gilt lattice in the middle, one leaf fixed and one standing open on either side
  for(const u of [m-.36,m+.33])D.box(w,gold,u,u+.03,H0,HD,-.05,.02);for(let y=H0+.35;y<HD;y+=.17)if((y-H0)%.9>.32)D.box(w,gold,m-.33,m+.33,y,y+.025,-.04,.0);
  for(const y of [H0+.2,H0+1.0,H0+1.85]){D.rod(w,gold,[m-.33,y],[m+.33,y+.5],.03,-.04,0);D.rod(w,gold,[m+.33,y],[m-.33,y+.5],.03,-.04,0);}
  for(const s of [-1,1]){const u=m+s*.5,v=m+s*1.55;D.quad(w,M.pure,Math.min(u,v),Math.max(u,v),H0+.05,HD-.1,0);D.box(w,steel,v,v+.02,H0,HD,-.015,.015);D.box(w,steel,Math.min(u,v),Math.max(u,v),H0,H0+.06,-.02,.02);
    const e=m+s*2.55,p=D.p(e,H0,0),q=D.p(e,H0,-1.0);for(const [x,y] of [[p,q],[q,p]])emit(w,M.pure,[[x[0],H0+.05,x[2]],[y[0],H0+.05,y[2]],[y[0],HD-.1,y[2]],[x[0],HD-.1,x[2]]]);bar(w,steel,[q[0],H0,q[2]],[q[0],HD-.1,q[2]],.02);for(const y of [H0+.09,HD-.12])bar(w,steel,[p[0],y,p[2]],[q[0],y,q[2]],.03,.05);bar(w,steel,D.p(e-.03,H0+.8,-.85),D.p(e-.03,H0+1.6,-.85),.035);}
  D.box(w,steel,a+.95,b-.95,HD-.06,HD,-.03,.03,"lr");
  for(let u=m-2.6;u<m+2.6;u+=.12)D.box(w,mat,u,u+.05,H0+.004,H0+.012,.7,2.6,"u");D.box(w,carpet,m-3.1,m+3.1,H0+.004,H0+.012,-2.9,-1.15,"u");

  // ---- lobby: clear glass without frames, held by small steel clips; dark polished floor, brown stone, dark ceiling with rows of warm spots
  const IN=front([[-19.6,inN],[-43.6,inN]]),IE=front([[inE,-.9],[inE,-15.2]]),B1=-10.4,plan=[[inE,-.9],[inE,-15.2],[-19.6,inN],[-43.6,inN],[-43.6,-.9]];
  for(const F of [IN,IE]){F.quad(w,M.pure,0,F.L,H0,CEIL);const n=Math.round(F.L/2.4);for(let i=0;i<=n;i++){const u=F.L*i/n;F.box(w,steel,u-.006,u+.006,H0,CEIL,-.01,.01,"tu");for(const y of [H0+.5,H0+1.9,H0+3.2])F.box(w,steel,u-.05,u+.05,y,y+.07,-.03,.03,"");}F.box(w,steel,0,F.L,H0,H0+.05,-.03,.03,"lr");}
  flatTop(w,polished,plan,H0+.002);flatTop(w,warm,plan,CEIL+.4,true);
  const back=front([[-21,B1],[-43.6,B1]]),west=front([[-43.6,B1],[-43.6,inN]]),south=front([[inE,-.9],[-21,-.9]]),side=front([[-21,-.9],[-21,B1]]);
  for(const F of [back,west,south,side]){F.quad(w,marble,0,F.L,H0,CEIL+.4);F.box(w,glow,0,F.L,CEIL+.2,CEIL+.24,.0,.1,"lr");}
  for(let i=0;i<6;i++){const u=2.6+i*3.5;back.box(w,bronze,u-.75,u+.75,H0,H0+2.45,0,.05,"u");back.box(w,M.soffit,u-.6,u-.01,H0,H0+2.3,.05,.1,"u");back.box(w,M.soffit,u+.01,u+.6,H0,H0+2.3,.05,.1,"u");}
  // warm light from behind the edge of the ceiling, all along the glass (photographs of 2022 and 2026)
  for(const F of [IN,IE]){F.box(w,cove,.4,F.L-.4,CEIL+.12,CEIL+.24,-1.5,-1.35,"");F.quad(w,warm,0,F.L,CEIL+.24,CEIL+.4,-1.34);}
  // framed pictures, their subjects not legible on the photographs
  const art=std("art","#ffffff",.8);art.map=hk.canvas(256,256,(c,W)=>{const r=hk.rng(41);c.fillStyle="#6f6350";c.fillRect(0,0,W,W);for(let i=0;i<60;i++){c.fillStyle=["#8c7b5e","#4e4a40","#a08c69","#5c6458","#7c5a45"][i%5]+"99";c.beginPath();c.ellipse(r()*W,W*(.35+.6*r()),20+50*r(),6+22*r(),r()-.5,0,7);c.fill();}});
  K.lit(art,"#8a8070",1);
  for(const [F,us] of [[side,[2.2,5.2,8.0]],[south,[2.0,5.2]],[west,[3.0,7.2]]])for(const u of us){F.box(w,gold,u-.95,u+.95,H0+1.15,H0+2.45,0,.06,"");emit(w,art,[F.p(u-.85,H0+1.25,.07),F.p(u+.85,H0+1.25,.07),F.p(u+.85,H0+2.35,.07),F.p(u-.85,H0+2.35,.07)],[[0,0],[1,0],[1,1],[0,1]]);}
  {const spot=new T.CircleGeometry(.075,12).rotateX(Math.PI/2),ring=new T.RingGeometry(.075,.12,14).rotateX(Math.PI/2),inside=[],out=[];
    for(let x=-42;x<-14;x+=1.75)for(const z of [-12.2,-14.9,-17.6,-20.1])if(z>-15.5||x<-19.5+(-z-20)*.9-1)inside.push([x,CEIL+.39,z]);for(let z=-9;z<-1.5;z+=1.75)for(const x of [-19,-16])inside.push([x,CEIL+.39,z]);
    for(let i=0;i<14;i++)for(const e of [-.16,.16])out.push(N.p(8+i*2.75+e,CEIL-.008,-3.1));for(let i=0;i<9;i++)for(const e of [-.16,.16])out.push(E.p(15+i*3.1+e,CEIL-.008,-3.0));for(const [x,z] of [[-12.4,-18.6],[-14.6,-20.6],[-16.6,-22.4]])out.push([x,CEIL-.008,z]);
    many(w,spot,glow,[...inside,...out]);many(w,ring,steel,out.map(([x,y,z])=>[x,y-.001,z]));}
  // rope posts beside the way in, two consoles with plants, a desk and a flower stand
  {const post=lathe([[.16,0],[.16,.03],[.025,.05],[.025,.92],[.045,.95],[.02,1.0]],14),P=[];for(const g of [-1,1])for(const d of [-3.4,-5.0,-6.6])P.push(D.p(m+g*1.9,H0,d));many(w,post,steel,P);
    for(const i of [0,1,3,4]){const a=P[i],b=P[i+1],n=6;for(let k=0;k<n;k++){const f=t=>[a[0]+(b[0]-a[0])*t,H0+.9-.22*4*t*(1-t),a[2]+(b[2]-a[2])*t];bar(w,carpet,f(k/n),f((k+1)/n),.035);}}
    for(const [x,z] of [[-22.4,-11.0],[-20.4,-2.4]]){block(w,M.bronze,x-.9,x+.9,H0+.78,H0+.86,z-.25,z+.25,"");for(const s of [-.8,.8])block(w,M.bronze,x+s-.04,x+s+.04,H0,H0+.78,z-.2,z+.2,"");set(w,lathe([[.12,0],[.19,.22],[.13,.4],[.12,.4]],14),rose,x,H0+.86,z);const l=new T.IcosahedronGeometry(1,1);for(let i=0;i<11;i++)set(w,l,M.leaf,x+.16*Math.cos(i*2.4),H0+1.42+.06*(i%4),z+.12*Math.sin(i*2.4),{scale:.12});}}
  block(w,M.frieze,-30.5,-25.5,H0,H0+1.1,-14.6,-13.7,"u");block(w,polished,-30.6,-25.4,H0+1.1,H0+1.17,-14.7,-13.6);
  set(w,lathe([[.18,0],[.26,.35],[.3,.8],[.2,1.15],[.27,1.25],[.2,1.25]],16),marble,-17.4,H0,-14.2);

  // ---- two seated bronze lions: the left one with a cub, the right one, its mirror image, with a ball; both turned a little inwards
  const patina=std("lion","#8f8478",.42,.3),relief=std("relief","#535a55",.5,.3);
  relief.bumpMap=hk.canvas(256,256,(c,W)=>{c.fillStyle="#555";c.fillRect(0,0,W,W);c.strokeStyle="#ddd";c.lineWidth=9;c.strokeRect(9,9,W-18,W-18);c.lineWidth=7;const r=hk.rng(12);for(let i=0;i<15;i++){const x=40+r()*176,y=40+r()*176;c.beginPath();for(let k=0;k<26;k++){const a=k*.42+i,q=2+k*1.15;c.lineTo(x+q*Math.cos(a),y+q*Math.sin(a));}c.stroke();}});relief.bumpScale=6;relief.color.set("#7c7469");
  for(const m of [patina,relief])hk.shader(m,"cosco-patina",`{vec3 n=inverseTransformDirection(normal,viewMatrix);float a=hkValueC(hkPos.xy*5.+hkPos.z*4.),b=hkValueC(hkPos.zy*vec2(4.,7.)+hkPos.x*3.+9.);
    float green=smoothstep(.42,.75,a*.7+.3*(1.-abs(n.y))),rub=smoothstep(.52,.8,b)*(1.-green*.7);
    outgoingLight*=mix(vec3(1.),vec3(.84,1.12,1.0),green*.55)*mix(vec3(1.),vec3(1.5,.98,.82),rub*.95)*(.72+.5*smoothstep(.2,.7,a));}`,{},"float cbH(vec2 p){vec3 a=fract(p.xyx*vec3(.1031,.103,.0973));a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}float hkValueC(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(cbH(i),cbH(i+vec2(1.,0.)),f.x),mix(cbH(i+vec2(0.,1.)),cbH(i+vec2(1.,1.)),f.x),f.y);}");
  const lionG=window.makeCoscoLion(T),curlG=window.makeCoscoCurl(T).rotateX(Math.PI/2),petalG=window.makeCoscoPetal(T).rotateY(-Math.PI/2),toys={1:window.makeCoscoCub(T),[-1]:window.makeCoscoBall(T)};
  function lion(u,d,flip){const p=D.p(u,H0,d),q=D.p(u,H0,d+1),g=new T.Group();g.name="cosco-tower_lion";g.position.set(p[0],level(...p),p[2]);g.rotation.y=Math.atan2(q[0]-p[0],q[2]-p[2])+flip*.3;K.group(w).add(g);
    const mesh=(o,x=0,y=0,z=0)=>{o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;g.add(o);return o;},box=(m,W,h,l,y)=>mesh(new T.Mesh(new T.BoxGeometry(W,h,l),m),0,y+h/2,0);
    // rose granite block with a rounded cap, bronze foot, two rows of lotus petals, slab with a carved cloth hanging over each edge
    box(rose,1.0,.07,1.24,0);box(rose,.94,.6,1.18,.07);box(rose,1.0,.05,1.24,.66);box(rose,1.04,.06,1.28,.71);
    const Y0=.77;for(const [x,z] of [[-1,-1],[1,-1],[1,1],[-1,1],[0,1],[0,-1],[1,0],[-1,0]])mesh(new T.Mesh(new T.BoxGeometry(x&&!z?.2:.24,.05,.24),patina),x*.33,Y0+.025,z*.44);
    box(relief,.9,.07,1.12,Y0+.04);box(patina,.62,.36,.84,Y0+.1);box(relief,.84,.1,1.06,Y0+.42);
    const list=[],o=new T.Object3D(),row=(y,sy,out,tilt,off)=>{for(const [W,L,ry] of [[.66,.44,0],[.66,.44,Math.PI],[.88,.33,Math.PI/2],[.88,.33,-Math.PI/2]]){const n=Math.round(W/.2);for(let i=0;i<=n;i++){const t=((i+(off?.5:0))/n-.5)*W;if(off&&i===n)continue;const c=Math.cos(ry),s=Math.sin(ry);o.position.set(t*c+(L+out)*s,y,-t*s+(L+out)*c);o.rotation.set(tilt,ry,0,"YXZ");o.scale.set(.215,sy,.2);o.updateMatrix();list.push(o.matrix.clone());}}};
    row(Y0+.1,.24,.0,.12,false);row(Y0+.43,-.17,.01,-.12,true);
    const petals=mesh(new T.InstancedMesh(petalG,patina,list.length));list.forEach((m,i)=>petals.setMatrixAt(i,m));
    for(const [W,L,ry] of [[.84,.535,0],[.84,.535,Math.PI],[1.06,.425,Math.PI/2],[1.06,.425,-Math.PI/2]]){const c=new T.Shape([[-W*.36,0],[0,-.33],[W*.36,0]].map(v=>new T.Vector2(...v))),e=new T.ExtrudeGeometry(c,{depth:.02,bevelEnabled:false}),t=e.attributes.uv;for(let i=0;i<t.count;i++)t.setXY(i,t.getX(i)/.5+.5,t.getY(i)/.5+1);const m=mesh(new T.Mesh(e,relief),L*Math.sin(ry),Y0+.47,L*Math.cos(ry));m.rotation.set(-.03,ry,0,"YXZ");}
    const f=new T.Group();f.position.y=Y0+.52;f.scale.set(flip,1,1);g.add(f);const turn=m=>{m.rotation.y=-Math.PI/2;m.castShadow=m.receiveShadow=true;f.add(m);return m;};
    turn(new T.Mesh(lionG,patina));turn(new T.Mesh(toys[flip],patina));
    const k=window.coscoLionCurls,n=k.length/7,c=turn(new T.InstancedMesh(curlG,patina,n)),v=new T.Vector3();for(let i=0;i<n;i++){const s=k.slice(i*7,i*7+7).map(e=>e/1000);o.position.set(s[0],s[1],s[2]);o.up.set(0,1,0);v.set(s[0]+s[3],s[1]+s[4],s[2]+s[5]);o.scale.setScalar(s[6]);o.lookAt(v);o.updateMatrix();c.setMatrixAt(i,o.matrix);}}
  lion(a-.1,1.3,1);lion(b+.1,1.3,-1);

  // ---- wall lanterns, flag poles
  const lantern=(F,u,y,d)=>{K.streak(F,w,u,y-.46,.34,1.1+.5*Math.sin(u*7),d);F.box(w,M.lamp,u-.13,u+.13,y-.42,y+.42,d,d+.2,"");for(const e of [-.47,.42])F.box(w,steel,u-.16,u+.16,y+e,y+e+.05,d,d+.24,"");};
  for(const u of [20.75,38.2])lantern(E,u,4.25,.18);lantern(E,44.3,4.25,0);lantern(E,12.4,4.6,0);lantern(N,.85,4.25,0);lantern(N,9.85,4.25,.3);lantern(N,NL-.85,4.25,0);lantern(LW,8.35,4.3,0);lantern(LW,.9,4.3,0);lantern(LN,7.6,4.3,0);
  for(let i=0;i<5;i++){const u=NL/2+(i-2)*7.7+.0,p=N.p(u,8.1,.35),q=N.p(u-.2,10.4,4.1);bar(w,gold,p,q,.07);set(w,new T.SphereGeometry(.09,10,8),gold,...q);}

  // ---- escalators: inside the clock tower base, and from the square up to the pergola
  // dark steps with yellow edges between glass balustrades: steel skirt, black handrail, round ends
  function escalator(F,u0,u1,y0,y1,d0,d1){const k=Math.sign(u1-u0),n=Math.round((y1-y0)/.2),lo=(a,b)=>Math.min(a,b),hi=(a,b)=>Math.max(a,b);
    F.box(w,step,lo(u0-k*1.2,u0),hi(u0-k*1.2,u0),y0,y0+.07,d0,d1,"u");F.box(w,step,lo(u1+k*1.2,u1),hi(u1+k*1.2,u1),y1-.05,y1+.055,d0,d1,"");
    for(let i=0;i<n;i++){const a=u0+(u1-u0)*i/n,b=u0+(u1-u0)*(i+1)/n,y=y0+(y1-y0)*(i+1)/n;F.box(w,step,lo(a,b),hi(a,b),y-.28,y,d0,d1,k>0?"r":"l");F.box(w,yellow,lo(a,a+k*.035),hi(a,a+k*.035),y-.02,y+.004,d0+.03,d1-.03,"u");}
    const arc=[];for(let i=0;i<=8;i++){const t=Math.PI*(1.5-i/8);arc.push([Math.cos(t)*.38,Math.sin(t)*.38]);}
    const rail=[...arc.map(([x,y])=>[u0-k*.55+k*x,y0+.63+y]),[u0,y0+1.01],[u1,y1+1.01],...[...arc].reverse().map(([x,y])=>[u1+k*.55-k*x,y1+.63+y])];
    for(const d of [d0-.07,d1+.07]){
      const slab=(q,m,t)=>{const p=q.map(([u,y])=>[u,y]);if(k<0)p.reverse();F.poly(w,m,p,d+t);F.poly(w,m,[...p].reverse(),d-t);};
      slab([[u0,y0-.5],[u1,y1-.5],[u1,y1+.22],[u0,y0+.22]],steel,.07);emit(w,steel,(q=>k>0?q:q.reverse())([F.p(u0,y0+.22,d+.07),F.p(u1,y1+.22,d+.07),F.p(u1,y1+.22,d-.07),F.p(u0,y0+.22,d-.07)]));
      for(const [e,y,s] of [[u0,y0,-1],[u1,y1,1]])F.box(w,steel,lo(e,e+s*k*.95),hi(e,e+s*k*.95),y-.05,y+.22,d-.07,d+.07,"u");
      for(let i=0;i<3;i++)F.poly(w,M.sheet,i===0?rail.slice(0,10):i===1?[rail[9],rail[10],[u1,y1+.22],[u0,y0+.22]]:rail.slice(10),d);
      for(let i=0;i<rail.length-1;i++)bar(w,dark,F.p(...rail[i],d),F.p(...rail[i+1],d),.085,.05);}
  }
  const gilt=std("gilt","#c9973e",.35,.4,{emissive:"#d09a3c",emissiveIntensity:.7});for(const d of [-3.5,-4.68,-5.32,-6.5])LW.poly(w,gilt,[[6.3,1.24],[17.5,7.19],[17.5,7.33],[6.3,1.38]],d),LW.poly(w,gilt,[[6.3,1.38],[17.5,7.33],[17.5,7.19],[6.3,1.24]],d-.02);
  escalator(LW,6.2,17.5,1.0,6.95,-4.6,-3.6);escalator(LW,6.2,17.5,1.0,6.95,-6.4,-5.4);LW.box(w,M.floor,17.5,27.5,6.75,6.95,-7,-1,"");for(const [y,d] of [[5.6,-8.24],[10.6,-8.24]])LW.box(w,glow,10,27.2,y,y+.09,d,d+.1,"lr");for(const u of [19.2,23.6])LW.box(w,glow,u-1.2,u+1.2,6.69,6.76,-2.6,-2.45,"");
  const O=front([[22.4,-3.6],[22.4,17.5]]);escalator(O,3.2,13.2,.35,6.6,-1.0,0);escalator(O,3.2,13.2,.35,6.6,-2.7,-1.7);

  // landing at the head of the escalators, on to the gallery along the crescent
  {const y=6.72,q=[[22.3,9.55],[27.4,9.55],[26.6,12.2],[22.3,12.2]];K.prism(w,M.soffit,q,y-.35,y,M.floor);
    for(const [a,b] of [[[22.3,9.6],[22.3,12.15]],[[22.3,12.15],[25.0,12.15]]]){bar(w,steel,[a[0],y+1.02,a[1]],[b[0],y+1.02,b[1]],.06);const v=[[a[0],y,a[1]],[b[0],y,b[1]],[b[0],y+1,b[1]],[a[0],y+1,a[1]]];emit(w,M.sheet,v);emit(w,M.sheet,[...v].reverse());}}

  // ---- clock faces: a green rosette in a pale ring, bronze hands
  M.dial.color.set("#ffffff");M.dial.map=hk.canvas(512,512,(c,W)=>{const q=W/2;c.fillStyle="#d9d2c0";c.fillRect(0,0,W,W);c.translate(q,q);c.strokeStyle="#5a4c40";c.lineWidth=10;for(const r of [246,176]){c.beginPath();c.arc(0,0,r,0,7);c.stroke();}
    c.fillStyle="#3d352f";for(let i=0;i<12;i++){c.save();c.rotate(i*Math.PI/6);c.fillRect(-7,-236,14,50);c.restore();}
    c.fillStyle="#6f9a86";c.beginPath();c.arc(0,0,168,0,7);c.fill();c.strokeStyle="#e4decd";c.lineWidth=9;for(let i=0;i<12;i++){c.save();c.rotate(i*Math.PI/6);c.beginPath();c.ellipse(0,-92,30,70,0,0,7);c.stroke();c.restore();}c.fillStyle="#e4decd";c.beginPath();c.arc(0,0,34,0,7);c.fill();
    c.fillStyle="#2f2823";c.save();c.rotate(.9);c.fillRect(-9,-130,18,150);c.restore();c.save();c.rotate(4.3);c.fillRect(-6,-205,12,230);c.restore();});

  M.scales.map=hk.canvas(256,256,(c,W)=>{c.fillStyle="#d8d8d8";c.fillRect(0,0,W,W);for(let j=5;j>=-1;j--)for(let i=-1;i<5;i++){const x=(i+(j&1?.5:0))*64+32,y=j*64;const g=c.createRadialGradient(x,y,8,x,y,46);g.addColorStop(0,"#8a8a8a");g.addColorStop(.75,"#cfcfcf");g.addColorStop(1,"#ffffff");c.fillStyle=g;c.beginPath();c.arc(x,y,44,0,7);c.fill();c.strokeStyle="#5a5a5a";c.lineWidth=5;c.stroke();}});
  M.scales.map.wrapS=M.scales.map.wrapT=T.RepeatWrapping;M.scales.map.repeat.set(.7,.75);
  // Printed panel over Queen's Road, 12.3 by 3.1 m (24). It changes with the tenant, so this is a picture of our own in its manner: old vessels on a dark net, no words.
  M.carving.color.set("#ffffff");M.carving.map=hk.canvas(2048,516,(c,W,H)=>{const r=hk.rng(24),g=c.createLinearGradient(0,0,W,0);g.addColorStop(0,"#6d6361");g.addColorStop(.3,"#665f5b");g.addColorStop(.55,"#5a5f5c");g.addColorStop(1,"#535c5d");c.fillStyle=g;c.fillRect(0,0,W,H);
    const vase=(x,y,s,q,tone)=>{c.fillStyle=tone;c.beginPath();q.forEach(([u,v],k)=>k?c.lineTo(x+u*s,y-v*s):c.moveTo(x+u*s,y-v*s));for(const [u,v] of [...q].reverse())c.lineTo(x-u*s,y-v*s);c.closePath();c.fill();c.save();c.clip();for(let k=0;k<26;k++){c.strokeStyle=k%2?"rgba(60,62,70,.45)":"rgba(196,176,146,.45)";c.lineWidth=2+3*r();const a=x+(r()-.5)*s*1.3,b=y-r()*s*2;c.beginPath();c.ellipse(a,b,s*(.08+.2*r()),s*(.05+.12*r()),r()*3,0,5);c.stroke();}c.restore();};
    vase(430,440,120,[[.42,0],[.46,.12],[.36,.4],[.56,.95],[.6,1.3],[.4,1.62],[.24,1.8],[.24,2.1],[.36,2.25]],"#7d7a80");
    for(let i=0;i<4;i++)for(let k=0;k<4;k++){const x=640+i*148,y=92+k*108,q=30+7*((i+k)%3);if(k===0)vase(x,y+26,30,[[.3,0],[.5,.3],[1.05,1.0],[1.25,1.3]],"#a08c74");else{c.fillStyle=["#9a8a78","#a3937c","#8d8378"][(i*2+k)%3];c.beginPath();if((i+k)%2)c.arc(x,y,q,0,7);else c.roundRect(x-q,y-q*.7,q*2,q*1.4,9);c.fill();c.strokeStyle="rgba(70,58,50,.6)";c.lineWidth=5;c.beginPath();c.arc(x,y,q*.62,0,7);c.stroke();}}
    vase(1370,420,130,[[.46,0],[.5,.1],[.66,.5],[.86,1.1],[1.12,1.55],[1.16,1.68]],"#a88f68");
    for(let x=0;x<W;x+=7){c.fillStyle="rgba(24,26,28,.16)";c.fillRect(x,0,3,H);}for(let y=0;y<H;y+=7){c.fillStyle="rgba(24,26,28,.12)";c.fillRect(0,y,W,3);}
    const top=c.createLinearGradient(0,0,0,H);top.addColorStop(0,"rgba(20,20,22,.4)");top.addColorStop(.12,"rgba(20,20,22,0)");c.fillStyle=top;c.fillRect(0,0,W,H);});
  M.disc.color.set("#ffffff");M.disc.map=hk.canvas(1024,1024,(c,W)=>{const r=hk.rng(58),q=W/2,k=q/5.4;c.fillStyle="#a9b0a6";c.fillRect(0,0,W,W);for(let i=0;i<900;i++){c.fillStyle=r()<.5?"rgba(196,204,194,.22)":"rgba(120,130,122,.2)";c.fillRect(r()*W,r()*W,20+40*r(),14+26*r());}
    c.save();c.translate(q,q);for(let i=0;i<24;i++){c.save();c.rotate((i+.5)*Math.PI/12);c.fillStyle="#c6aa9a";c.beginPath();c.moveTo(2.5*k,-.2*k);c.lineTo((i%2?5.0:4.2)*k,0);c.lineTo(2.5*k,.2*k);c.fill();c.restore();}
    c.lineWidth=.28*k;c.strokeStyle="#c9ab9b";c.beginPath();c.arc(0,0,2.5*k,0,7);c.stroke();c.lineWidth=.3*k;c.beginPath();c.arc(0,0,5.25*k,0,7);c.stroke();c.strokeStyle="rgba(70,72,66,.5)";c.lineWidth=2;for(const a of [3.2,3.95,4.7])  {c.beginPath();c.arc(0,0,a*k,0,7);c.stroke();}for(let i=0;i<48;i++){c.save();c.rotate(i*Math.PI/24);c.beginPath();c.moveTo(2.64*k,0);c.lineTo(5.4*k,0);c.stroke();c.restore();}c.restore();
    for(let i=0;i<60;i++){const x=r()*W,y=r()*W,z=20+70*r(),g=c.createRadialGradient(x,y,2,x,y,z);g.addColorStop(0,"rgba(90,78,62,.16)");g.addColorStop(1,"rgba(90,78,62,0)");c.fillStyle=g;c.fillRect(x-z,y-z,2*z,2*z);}});
  // shops: six dim rooms with warm lamps, each different; and the two floors of the restaurant. No names or goods can be read on the photographs.
  const inside=(m,n,warmth,seed,glow)=>{m.color.set("#ffffff");m.map=hk.canvas(2048,384,(c,W,H)=>{const r=hk.rng(seed),w=W/n;for(let i=0;i<n;i++){const x=i*w,tone=[[70,52,36],[46,48,46],[62,44,40],[40,42,50],[72,58,40],[52,42,34]][(i+seed)%6].map(v=>v*warmth);c.save();c.beginPath();c.rect(x,0,w,H);c.clip();
      const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,`rgb(${tone.map(v=>v*.55)})`);g.addColorStop(.45,`rgb(${tone})`);g.addColorStop(1,`rgb(${tone.map(v=>v*.4)})`);c.fillStyle=g;c.fillRect(x,0,w,H);
      c.fillStyle=`rgba(${tone.map(v=>v*1.5)},.8)`;c.fillRect(x+w*.14,H*.24,w*.72,H*.5);
      for(let k=0;k<7;k++){const a=x+w*(.16+.1*k),b=H*(.3+.12*r());c.fillStyle=(q=>`rgba(${22+50*q},${17+37*q},${13+26*q},.8)`)(r());c.fillRect(a,b,w*(.04+.05*r()),H*(.72-b/H));}
      for(let k=0;k<(glow?5:3);k++){const a=x+w*(.12+.78*(k+.5*r())/(glow?5:3)),b=H*(.1+.16*r()),q=26+22*r(),l=c.createRadialGradient(a,b,2,a,b,q*2.2);l.addColorStop(0,"rgba(255,226,170,.98)");l.addColorStop(.16,"rgba(255,196,116,.6)");l.addColorStop(1,"rgba(255,170,80,0)");c.fillStyle=l;c.fillRect(a-q*2.2,b-q*2.2,q*4.4,q*4.4);}
      for(let k=0;k<6;k++){const a=x+w*r(),b=H*(.66+.1*r());c.fillStyle="rgba(18,14,12,.85)";c.beginPath();c.ellipse(a,b,9+8*r(),13,0,0,7);c.fill();c.fillRect(a-16,b+8,32,H);}
      const s=c.createLinearGradient(x,0,x+w,H);s.addColorStop(.2,"rgba(170,190,200,0)");s.addColorStop(.42,"rgba(170,190,200,.13)");s.addColorStop(.5,"rgba(170,190,200,0)");c.fillStyle=s;c.fillRect(x,0,w,H);c.restore();}});m.emissive.set("#ffffff");m.emissiveMap=m.map;m.emissiveIntensity=.3;};
  inside(M.store,6,1,3,false);inside(M.dine,4,1.9,8,true);
  // cast relief on the shaft of the fountain
  M.fount.bumpMap=hk.canvas(512,256,(c,W,H)=>{c.fillStyle="#777";c.fillRect(0,0,W,H);for(let i=0;i<8;i++){const x=i*64+32;c.strokeStyle="#d0d0d0";c.lineWidth=6;c.beginPath();for(let k=0;k<30;k++){const a=k*.4,q=26-k*.8;c.lineTo(x+q*Math.cos(a)*(i%2?1:-1),H*.5+q*1.9*Math.sin(a));}c.stroke();c.strokeStyle="#3a3a3a";c.lineWidth=4;c.beginPath();c.moveTo(x+31,0);c.lineTo(x+31,H);c.stroke();}});M.fount.bumpMap.repeat.set(2,1);M.fount.bumpScale=5;M.fount.needsUpdate=true;
  // floor of the pools: broken stone in olive, ochre and slate; water
  M.poolFloor.color.set("#ffffff");M.poolFloor.map=hk.canvas(1024,1024,(c,W)=>{const r=hk.rng(9);c.fillStyle="#4d4a2a";c.fillRect(0,0,W,W);const n=40,e=W/n;for(let j=0;j<n;j++)for(let i=0;i<n;i++){const t=r();c.fillStyle=t<.45?`hsl(${46+8*r()} ${26+10*r()}% ${32+12*r()}%)`:t<.75?`hsl(${50+12*r()} ${18+8*r()}% ${24+9*r()}%)`:`hsl(${110+60*r()} 9% ${24+14*r()}%)`;c.save();c.translate((i+.5)*e,(j+.5)*e);c.rotate((r()-.5)*.9);const a=e*(.36+.16*r()),b=e*(.3+.2*r());c.beginPath();c.moveTo(-a,-b);c.lineTo(a*.8,-b*1.1);c.lineTo(a,b*.8);c.lineTo(-a*.7,b);c.fill();c.restore();}});M.poolFloor.map.wrapS=M.poolFloor.map.wrapT=T.RepeatWrapping;M.poolFloor.map.repeat.set(.36,.36);
  const ripple=hk.canvas(256,256,(c,W)=>{const r=hk.rng(3);c.fillStyle="#777";c.fillRect(0,0,W,W);for(let i=0;i<70;i++){c.strokeStyle=i%2?"#aaa":"#555";c.lineWidth=2+3*r();c.beginPath();const x=r()*W,y=r()*W,q=10+34*r();c.ellipse(x,y,q,q*.4,r()*3,0,5);c.stroke();}});ripple.wrapS=ripple.wrapT=T.RepeatWrapping;for(const m of [M.pool,M.water]){m.bumpMap=ripple;m.bumpScale=2;}
  M.falls.map=hk.canvas(512,256,(c,W,H)=>{const r=hk.rng(21);for(let i=0;i<420;i++){const x=r()*W,y=r()*H*.5,g=c.createLinearGradient(0,y,0,H);g.addColorStop(0,"rgba(235,243,244,.12)");g.addColorStop(1,`rgba(255,255,255,${.35+.5*r()})`);c.fillStyle=g;c.fillRect(x,y,1+3*r(),H-y);}for(let i=0;i<500;i++){c.fillStyle=`rgba(255,255,255,${.4+.5*r()})`;c.beginPath();c.arc(r()*W,H*(1-.3*r()*r()),1+4*r(),0,7);c.fill();}});M.falls.map.wrapS=T.RepeatWrapping;
  M.foam.map=hk.canvas(256,256,(c,W,H)=>{const r=hk.rng(22);for(let i=0;i<900;i++){const t=r();c.fillStyle=`rgba(255,255,255,${.75*(1-t)*r()+.05})`;c.beginPath();c.arc(r()*W,H*t*t,1+5*r()*(1-t),0,7);c.fill();}});M.foam.map.wrapS=T.RepeatWrapping;
  // rooms behind the shop windows
  const rooms=window.HK_PROPS.rooms({hk,seed:"cosco-tower"});rooms(M.shop,"shop",{lit:.5,mirror:.14,cell:[4.6,3.4]});
  // ---- evening, after two photographs of November 2013: rows of lit panes, the fountain lit from its basin
  const dusk={value:0},glass=M.curtain,plain=glass.onBeforeCompile,key=glass.customProgramCacheKey();
  glass.customProgramCacheKey=()=>key+"|cosco-dusk";
  glass.onBeforeCompile=(s,r)=>{plain.call(glass,s,r);s.uniforms.coscoDusk=dusk;
    s.fragmentShader="uniform float coscoDusk;\n"+s.fragmentShader.replace("#include <opaque_fragment>",`if(coscoDusk>0.){vec2 b=vec2(vUv.x/1.147,(vUv.y-43.1)/3.4),c=floor(b),f=fract(b);
      float run=cHash(vec2(floor(c.x/5.+cHash(vec2(c.y,3.))*5.),c.y)),one=cHash(c+7.),on=step(.83,run)*step(.22,one)+step(.975,one);
      vec2 w=fwidth(b)+.01;float pane=smoothstep(.06-w.x,.06+w.x,f.x)*smoothstep(.06-w.x,.06+w.x,1.-f.x)*smoothstep(.05-w.y,.05+w.y,f.y)*(1.-smoothstep(.36-w.y,.36+w.y,f.y));
      outgoingLight+=vec3(.62,.60,.46)*min(on,1.)*pane*coscoDusk*(.55+.6*one);}
      #include <opaque_fragment>`);};
  M.fount.emissive.set("#8a7a1e");
  K.root.userData.setPreviewView=view=>{const n=view==="night"?1:0;dusk.value=rooms.night.value=n;hk.strength.value=n?.3:1;M.lamp.emissiveIntensity=n?1.6:.5;glow.emissiveIntensity=n?1.6:.9;cove.emissiveIntensity=n?1.6:1.1;for(const m of K.lamplit)m.emissiveIntensity=n?.55:1;M.dine.emissiveIntensity=n?.9:.42;M.store.emissiveIntensity=n?.8:.5;M.spot.emissiveIntensity=n?1.6:1.2;M.fount.emissiveIntensity=n?.09:0;M.rust.emissive.set(n?"#2a1c08":"#000000");};
  K.root.userData.setPreviewView();

  // concrete apron of the back lane along the east side of the low block, a hand's breadth high
  {const F=front([[34.75,54.7],[55.9,-7.1]]),n=16,W=1.25,at=(u,d,h)=>{const p=F.p(u,0,d);return [p[0],K.street(p[0],p[2])+h,p[2]];};
    for(let i=0;i<n;i++){const u=F.L*i/n,v=F.L*(i+1)/n;emit(w,M.deck,[at(u,W,.08),at(v,W,.08),at(v,-.05,.08),at(u,-.05,.08)],[[u,W],[v,W],[v,0],[u,0]]);emit(w,M.deck,[at(u,W,-.1),at(v,W,-.1),at(v,W,.08),at(u,W,.08)],[[u,0],[v,0],[v,.2],[u,.2]]);}}

  // ---- the streets in front, only where the model stands alone; on the map they are drawn by the area
  if(!K.flat)window.buildCoscoStreets(K,M,P,Q,{std});
  return()=>rooms.finish(K.root);
};
