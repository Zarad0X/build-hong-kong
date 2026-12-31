// Kowloon Mosque, close range: walls, frieze, arcades, cornices, roofs, pavilion, dome and minarets.
// All four fronts are built once in (u, y, d): u along the front, d out from its plane.
window.kowloonMosqueBuilding=L=>{
  const {kit,m,H,Y,pi}=L,{T,emit,body,roof,base}=kit;
  // Faces with their own flat normals, gathered per group and finish.
  const pots=new Map();
  const quad=L.quad=(g,mt,a,b,c,d,uv)=>{
    if(!pots.has(g))pots.set(g,new Map());const by=pots.get(g);if(!by.has(mt))by.set(mt,{p:[],t:[]});const o=by.get(mt);
    o.p.push(...a,...b,...c);if(d)o.p.push(...a,...c,...d);
    if(uv){o.uv=true;}const u=uv??[[0,0],[0,0],[0,0],[0,0]];o.t.push(...u[0],...u[1],...u[2]);if(d)o.t.push(...u[0],...u[2],...u[3]);
  };
  L.flush=()=>{for(const[g,by]of pots)for(const[mt,o]of by){const geo=new T.BufferGeometry();geo.setAttribute("position",new T.Float32BufferAttribute(o.p,3));geo.setAttribute("uv",new T.Float32BufferAttribute(o.t,2));geo.computeVertexNormals();const x=new T.Mesh(geo,mt);if(mt.userData.quiet)x.name=mt.userData.quiet;g.add(x);}pots.clear();};
  // k: 0 street (+Z), 1 north (+X), 2 park (-Z), 3 south (-X).
  const S=[0,1,0,-1],C=[1,0,-1,0];
  const at=L.at=(k,u,y,d)=>[u*C[k]+d*S[k],y,-u*S[k]+d*C[k]];
  const wall=L.wall=(g,mt,k,u0,u1,y0,y1,d)=>quad(g,mt,at(k,u0,y0,d),at(k,u1,y0,d),at(k,u1,y1,d),at(k,u0,y1,d));
  const block=L.block=(g,mt,k,u0,u1,y0,y1,d0,d1)=>{const p=at(k,(u0+u1)/2,(y0+y1)/2,(d0+d1)/2);kit.box(g,mt,...p,u1-u0,y1-y0,d1-d0,k*pi/2);};
  const place=(g,mt,geo,k,u,y,d,sx=1,sy=1,sz=1)=>emit(g,mt,geo,...at(k,u,y,d),sx,sy,sz,k*pi/2);
  // A moulding run round a square of half width h, with true mitres. Points: out from h, height; walked from below up.
  const ring=(g,mt,h,pts)=>{for(let k=0;k<4;k++)for(let i=1;i<pts.length;i++){const[a,y0]=pts[i-1],[b,y1]=pts[i];
    // Split along the length so that the vertex light stays even.
    quad(g,mt,at(k,-(h+a),y0,h+a),at(k,h+a,y0,h+a),at(k,h+b,y1,h+b),at(k,-(h+b),y1,h+b));}};
  // A flat ring, looking up or down.
  const cap=(g,mt,h0,h1,y)=>ring(g,mt,0,[[h1,y],[h0,y]]);

  // ---- Walls below the windows. The street front is open between the corner piers (entrance.js).
  const G=L.G=H+.10;for(const k of[1,2,3]){wall(body,m.marble,k,-G,G,-.05,Y.soffit,G);}
  // Return walls of the open front: the outer 2.2 m on both sides already belong to faces 1 and 3.
  for(let k=0;k<4;k++)wall(body,m.marble,k,-G,G,Y.soffit,Y.sill-.06,G);
  ring(body,m.marble,G,[[0,Y.sill-.06],[-.05,Y.sill],[-.55,Y.sill]]);

  // ---- Arcade: fifteen bays on every front, plain marble corners beside them.
  const arch=window.kowloonMosqueArch(T),sheet=new T.PlaneGeometry(1,1);
  const span=L.N*L.PITCH/2,top=Y.sill+4.42;
  for(let k=0;k<4;k++){
    for(let i=0;i<L.N;i++){
      const u=(i-(L.N-1)/2)*L.PITCH;
      place(body,m.arch,arch,k,u,Y.sill,H-.35);
      place(body,m.jali,sheet,k,u,Y.sill+2.215,H-.335,1.96,4.43);
    }
    for(const s of[-1,1]){
      const a=s<0?-H:span,b=s<0?-span:H;wall(body,m.marble,k,a,b,Y.sill,top,H);
      const e=s*span;quad(body,m.marble,...(s<0?[at(k,e,Y.sill,H),at(k,e,Y.sill,H-.36),at(k,e,top,H-.36),at(k,e,top,H)]:[at(k,e,Y.sill,H-.36),at(k,e,Y.sill,H),at(k,e,top,H),at(k,e,top,H-.36)]));
    }
  }
  // Moulding, plain band, shelf, wide slanted soffit, upright lip, sloping top.
  ring(body,m.marble,H,[[-.36,top],[.0,top],[.045,top+.03],[.045,top+.10],[.0,top+.13],[.0,top+.27],[.15,top+.28],[.17,top+.42],[.23,top+.44],[.45,top+.60],[.68,top+.84],[.88,Y.lip],[.93,Y.lip+.01],[.93,Y.ledge-.02],[.90,Y.ledge],[-.24,Y.ledge+.05]]);

  // ---- Main parapet: a wall between the curved ends of the minarets, forty-one merlons on top.
  const merlon=window.kowloonMosqueMerlon(T),PM=41,out=H-.23;
  for(let k=0;k<4;k++){
    const half=PM*.65/2;block(roof,m.parapet,k,-half,half,Y.ledge-.02,Y.gap-.05,out-.20,out);
    for(let i=0;i<PM;i++)place(roof,m.parapet,merlon,k,(i-(PM-1)/2)*.65,Y.gap,out-.10);
  }
  const minaret=window.kowloonMosqueMinaret(T),mp=16.22;
  for(const[x,z,r]of[[mp,mp,0],[mp,-mp,pi/2],[-mp,-mp,pi],[-mp,mp,-pi/2]]){emit(roof,m.parapet,minaret,x,Y.ledge,z,1,1,1,r);
    // Door at the foot, on the terrace side.
    const s=Math.SQRT1_2,dx=-Math.sign(x)*s,dz=-Math.sign(z)*s;kit.box(roof,m.iron,x+dx*.78,Y.terrace+.92,z+dz*.78,.62,1.75,.10,Math.atan2(dx,dz));kit.box(roof,m.parapet,x+dx*.76,Y.terrace+.95,z+dz*.76,.78,1.92,.09,Math.atan2(dx,dz));
    kit.tube(roof,m.lantern,x,Y.ledge+10.352,z,.22,.016,.22,18);}

  // ---- Terrace: worn red coating with pale expansion joints, patches where the dark layer shows.
  const red=L.std(0xa4604e,.9);
  L.shade(red,"terrace",`vec2 q=hkPos.xz;float fw=kmFine(q),near=1.-smoothstep(.004,.02,fw);
    vec2 g=q/vec2(3.35);vec2 r=min(fract(g+.5),1.-fract(g+.5))*3.35;float h=hsHash(floor(g+.5));
    float a=hsValue(q*.38+h*3.),b=hsValue(q*1.6+5.),c=hsValue(q*7.);
    vec3 c0=mix(vec3(.150,.055,.047),vec3(.185,.080,.069),a)*(.86+.22*h);
    c0=mix(c0,vec3(.20,.120,.102),.45*smoothstep(.50,.85,b*.7+c*.35));
    // Places where the coating is gone.
    float worn=smoothstep(.60,.68,hsValue(q*.55+20.)*.72+c*.30);c0=mix(c0,vec3(.060,.046,.044)*(.8+.5*b),worn*.72);
    vec2 t=min(fract(q/.30),1.-fract(q/.30))*.30;c0*=1.-.16*(1.-smoothstep(.003,.008+fw,min(t.x,t.y)))*min(1.,.012/fw);
    c0=mix(c0,vec3(.20,.135,.115)*(.8+.4*c),(1.-smoothstep(.012,.022+fw,min(r.x,r.y)))*min(1.,.035/fw)*.6);
    // Puddle marks along the walls and the shade of the parapet's foot.
    float edge=min(16.77-kmHalf(hkPos),max(abs(q.x),abs(q.y))-10.2);c0*=mix(.62,1.,smoothstep(.0,.55,edge+.2*(b-.5)));
    c0*=1.+near*.12*(hsHash(floor(q*150.))-.5);
    float light=dot(outgoingLight,vec3(.333))/max(dot(diffuseColor.rgb,vec3(.333)),.01);outgoingLight=c0*light*1.02;if(kmNight>.5)outgoingLight+=c0*.10;`);
  {const e=H-.42;quad(roof,red,[-e,Y.terrace,e],[e,Y.terrace,e],[e,Y.terrace,-e],[-e,Y.terrace,-e]);}

  // ---- Pavilion: three groups of three arches on each side between broad piers.
  const P=10.2,PS=1.7505/L.PITCH,PH=.785,sill=Y.pSill,ptop=sill+4.42*PH,grp=1.7505*3/2;
  for(let k=0;k<4;k++){
    wall(roof,m.marble,k,-P,P,Y.terrace,sill,P);
    for(const c of[-6.35,0,6.35])for(const i of[-1,0,1]){const u=c+i*1.7505;
      place(roof,m.arch,arch,k,u,sill,P-.35,PS,PH,1);
      // One arch of the middle group on the north side is an open doorway.
      if(k===1&&c===0&&i===0){block(roof,m.door,k,u-.76,u+.76,Y.terrace+.02,sill+2.95,P-.9,P-.88);continue;}
      place(roof,m.jali,sheet,k,u,sill+1.74,P-.335,1.74,3.48);}
    for(const[a,b]of[[-P,-6.35-grp],[-6.35+grp,-grp],[grp,6.35-grp],[6.35+grp,P]]){
      wall(roof,m.marble,k,a,b,sill,ptop,P);
      for(const[e,s]of[[a,-1],[b,1]])if(Math.abs(e)<P)quad(roof,m.marble,...(s<0?[at(k,e,sill,P-.36),at(k,e,sill,P),at(k,e,ptop,P),at(k,e,ptop,P-.36)].reverse():[at(k,e,sill,P-.36),at(k,e,sill,P),at(k,e,ptop,P),at(k,e,ptop,P-.36)].reverse()));
    }
  }
  cap(roof,m.marble,P-.42,P,sill);
  ring(roof,m.marble,P,[[-.36,ptop],[.0,ptop],[.05,ptop+.03],[.05,ptop+.10],[.0,ptop+.12],[.10,ptop+.13],[.14,ptop+.20],[.36,ptop+.33],[.72,18.93],[.80,18.95],[.80,19.18],[.77,19.20],[-.45,19.23]]);
  for(let k=0;k<4;k++){
    const n=30,p=20/n;block(roof,m.parapet,k,-10,10,19.18,20.0,9.8,10);
    for(let i=1;i<n;i++)place(roof,m.parapet,merlon,k,-10+i*p,20.05,9.9,p/.65,1,1);
  }
  for(const x of[-1,1])for(const z of[-1,1]){kit.box(roof,m.parapet,x*9.9,20.03,z*9.9,.2,.10,.2);for(const k of[0,1]){const g=L.half??=(()=>{const q=merlon.clone(),p=q.attributes.position;for(let i=0;i<p.count;i++)p.setX(i,Math.max(0,p.getX(i)));q.computeVertexNormals();return q;})();
    // Half a merlon on each front meets at the corner.
    if(k===0)emit(roof,m.parapet,g,x*10,20.05,z*9.9,x<0?1.02:1.02,1,1,x<0?0:pi);else emit(roof,m.parapet,g,x*9.9,20.05,z*10,1.02,1,1,z<0?-pi/2:pi/2);}}
  const felt=L.std(0x5b5d5d,.95);
  L.shade(felt,"felt",`vec2 q=hkPos.xz;float fw=kmFine(q),h=max(abs(q.x),abs(q.y)),b=hsValue(q*.9),c=hsValue(q*5.);
    // Sheets are laid in concentric squares and overlap.
    float strip=fract(h/.98),lap=1.-smoothstep(.0,.05+fw,strip);vec3 c0=vec3(.092,.100,.098)*(.82+.25*hsHash(vec2(floor(h/.98),step(abs(q.x),abs(q.y)))))*(.82+.36*b);
    c0*=1.-.38*lap*min(1.,.05/fw);c0=mix(c0,vec3(.15,.155,.145),.45*smoothstep(.52,.80,b*.55+c*.5));c0=mix(c0,vec3(.40,.39,.36),step(.985,hsHash(floor(q*9.)))*.5*(1.-smoothstep(.01,.05,fw)));
    c0*=mix(.6,1.,smoothstep(4.7,5.5,length(q)))*mix(1.,.68,smoothstep(9.2,9.8,h));
    float light=dot(outgoingLight,vec3(.333))/max(dot(diffuseColor.rgb,vec3(.333)),.01);outgoingLight=c0*light;`);
  quad(roof,felt,[-9.8,19.32,9.8],[9.8,19.32,9.8],[9.8,19.32,-9.8],[-9.8,19.32,-9.8]);
  const dome=new T.Mesh(window.kowloonMosqueDome(T),m.dome);dome.position.set(0,19.3,0);roof.add(dome);

  // ---- Folding awnings on the south terrace, seen above the parapet in 2023 and 2026: worn sheets, uneven, on dark iron frames.
  const canvas=L.std(0x85817a,.9,.0,{side:T.DoubleSide});L.shade(canvas,"canvas",L.HOLD+`vec2 q=hkPos.xz;float a=hsValue(q*vec2(.9,1.4)),b=hsValue(q*vec2(5.,3.));outgoingLight*=(.52+.6*a)*(.85+.3*b);outgoingLight*=1.-.35*smoothstep(.62,.72,a*.5+b*.5);if(kmNight>.5)outgoingLight+=diffuseColor.rgb*.07;`);
  for(let i=0;i<5;i++){const z=-10.6+i*4.55,x0=-16.55,x1=-14.5,y=16.95;
    {const n=5,q=[],w=(a,b)=>y-.42*(1-a)-.16*Math.sin(b*pi)*(.5+.5*Math.sin(i*2.1+a*3))+.10*Math.sin(i*5.3+b*9+a*4)-.18*(i%2)*b*(1-a);for(let j=0;j<n;j++)for(let l=0;l<3;l++){const p=(a,b)=>[x0+(x1-x0)*a+(a?0:.12*Math.sin(i*3+b*11)),w(a,b),z+2.05-4.1*b+(b===1?.25*Math.sin(i*4.7+a*8):0)];q.push([p(l/3,j/n),p((l+1)/3,j/n),p((l+1)/3,(j+1)/n),p(l/3,(j+1)/n)]);}for(const f of q)quad(roof,canvas,...f);}
    for(const s of[-2,2]){for(const[x,yy]of[[x0,y-.44],[x1,y-.02]])kit.beam(roof,m.iron,[x,Y.terrace,z+s],[x,yy,z+s],.045);kit.beam(roof,m.iron,[x0-.1,y-.46,z+s],[x1+.1,y-.01,z+s],.04);}
    for(const[x,yy]of[[x0,y-.45],[x1,y-.03]])kit.beam(roof,m.iron,[x,yy,z-2.05],[x,yy,z+2.05],.04);}

  // ---- North side: silver louvres low on the eastern end, and what hangs on the wall.
  block(body,m.iron,1,-14.7,-9.0,5.70,8.38,H,H+.18);
  for(let i=0;i<17;i++){const y=5.76+i*.16;const p=at(1,-11.85,y,H+.25);kit.emit(body,m.louvre,L.blade??=new T.BoxGeometry(1,1,1).applyMatrix4(new T.Matrix4().makeShear(0,0,0,0,0,-.55)),...p,5.7,.10,.12,pi/2);}
  for(const u of[-14.7,-12.8,-10.9,-9.0])block(body,m.louvre,1,u-.04,u+.04,5.66,8.40,H+.1,H+.33);
  // ---- South side: the slatted plant box with its air conditioners (j3 of June 2026).
  {const x0=-H-2.35,x1=-H,z0=9.6,z1=16.9,y0=4.85,y1=8.45;
    kit.box(body,m.dark,(x0+x1)/2+.10,(y0+y1)/2,(z0+z1)/2,x1-x0-.2,y1-y0-.05,z1-z0-.2);
    for(let i=0;i<20;i++){const y=y0+.09+i*.18;kit.box(body,m.louvre,(x0+x1)/2,y,z1,x1-x0,.10,.09);kit.box(body,m.louvre,x0,y,(z0+z1)/2,.09,.10,z1-z0);kit.box(body,m.louvre,(x0+x1)/2,y,z0,x1-x0,.10,.09);}
    for(const[x,z]of[[x0,z1],[x0,z0],[x0,(z0+z1)/2],[(x0+x1)/2,z1]])kit.box(body,m.louvre,x,(y0+y1)/2,z,.09,y1-y0+.06,.11);
    kit.box(body,m.louvre,(x0+x1)/2,y1+.03,(z0+z1)/2,x1-x0+.12,.06,z1-z0+.12);
    const ac=m.white;for(const[z,w,h]of[[15.6,1.0,.95],[14.2,.95,.85],[12.6,1.1,.95],[11.0,.95,.85]]){const x=x0+.85;kit.box(body,ac,x,y1+.10+h/2,z,.42,h,w);kit.tube(body,m.iron,x-.215,y1+.12+h/2,z-.1,.30,.02,.30,20);kit.emit(body,m.iron,L.disc??=new T.CylinderGeometry(1,1,1,24).rotateZ(pi/2),x-.215,y1+.12+h/2,z-.12,.02,.33,.33);for(let j=0;j<4;j++)kit.box(body,m.louvre,x-.235,y1+.12+h/2+(j-1.5)*.16,z-.12,.012,.018,.66);}
    // Below it: the glazed side door, green canopy, wall.
    kit.box(body,m.wall,(x0+x1)/2+.15,2.45,(z0+z1)/2,x1-x0-.3,4.8,z1-z0-.3);
    const pane=L.std(0x4e6f6b,.25,.1);L.shade(pane,"shopgreen",`vec3 n=kmN,ray=hsRay();// Dark room behind green glass: what stands two metres in shifts with the eye.
      vec3 in1=hkPos+ray*(1.9/max(abs(dot(ray,n)),.22));float u=in1.x+in1.z;vec3 c0=mix(vec3(.010,.016,.014),vec3(.050,.066,.056),step(.58,hsHash(vec2(floor(u*1.4),floor(in1.y*.8))))*smoothstep(2.2,3.,in1.y)*(.5+.5*hsValue(vec2(u*2.,in1.y*1.5))));
      outgoingLight=c0*vec3(.80,1.05,.95)+hsStreet(hkPos,reflect(ray,n))*vec3(.80,1.,.92)*(.10+.6*pow(1.-abs(dot(n,ray)),4.))*hkStrength*(1.-.8*kmNight)+vec3(.35,.42,.36)*kmNight;`);L.green=pane;
    kit.box(body,pane,(x0+x1)/2,3.55,z1-.12,1.5,2.3,.05);for(const s of[-.78,0,.78])kit.box(body,m.louvre,(x0+x1)/2+s,3.55,z1-.09,.06,2.36,.06);kit.box(body,m.louvre,(x0+x1)/2,4.72,z1-.09,1.62,.06,.06);
    const awn=L.std(0x2d5a4a,.85,0,{side:T.DoubleSide});L.shade(awn,"greenawn",`outgoingLight*=.8+.3*hsValue(hkPos.xz*4.);`);quad(body,awn,[x0-.1,4.55,z1+.9],[x1,4.55,z1+.9],[x1,4.85,z1],[x0-.1,4.85,z1]);
  }
  // Two service blocks to the south, in metres: outline and roof height of the Lands Department record (22.7 and 18.9 mPD over
  // a pavement at 7.75), two metres apart. Painted concrete, a band of upright fins under the roof, one tall opening.
  L.pit=L.std(0x55504a,.9);L.shade(L.pit,"pit",`vec3 n=kmN;vec2 q=kmFace(hkPos,n);float pipe=smoothstep(.40,.46,abs(fract(q.x/1.7)-.5));outgoingLight=diffuseColor.rgb*(.16+.30*hsValue(vec2(q.x*.8,q.y*.6))+.22*pipe)*(1.-.4*kmNight);`);
  const vent=(x0,x1,z0,z1,h,band,fins)=>{
    const g=L.blocks,b0=h-band-.75,b1=h-.75,i=.32,w=.42,hr=h-.40,cx=(x0+x1)/2,cz=(z0+z1)/2;
    kit.box(g,m.concrete,cx,b0/2,cz,x1-x0,b0,z1-z0);kit.box(g,m.concrete,cx,(b1+hr)/2,cz,x1-x0,hr-b1,z1-z0);
    // White kerb round a sunk dark roof.
    for(const s of[-1,1]){kit.box(g,m.concrete,cx,(hr+h)/2,cz+s*((z1-z0-w)/2),x1-x0,h-hr,w);kit.box(g,m.concrete,cx+s*((x1-x0-w)/2),(hr+h)/2,cz,w,h-hr,z1-z0-2*w);}
    quad(g,m.flat,[x0+w,hr+.03,z1-w],[x1-w,hr+.03,z1-w],[x1-w,hr+.03,z0+w],[x0+w,hr+.03,z0+w]);
    for(const x of[x0+i/2,x1-i/2])for(const z of[z0+i/2,z1-i/2])kit.box(g,m.concrete,x,(b0+b1)/2,z,i,b1-b0,i);
    kit.box(g,L.pit,(x0+x1)/2,(b0+b1)/2,(z0+z1)/2,x1-x0-1.5,b1-b0,z1-z0-1.5);
    for(const[a,b,z]of[[x0+i,x1-i,z1],[x0+i,x1-i,z0]])for(let j=0;j<=fins;j++){const x=a+(b-a)*j/fins;kit.box(g,j%fins?m.fin:m.concrete,x,(b0+b1)/2,z-(z===z1?.17:-.17),j%fins?.055:.10,b1-b0,j%fins?.20:.34);}
    for(const x of[x0,x1]){const n=Math.round((z1-z0)/.92);for(let j=0;j<=n;j++)kit.box(g,m.fin,x+(x===x0?.17:-.17),(b0+b1)/2,z0+i+(z1-z0-2*i)*j/n,.20,b1-b0,.055);}
  };
  vent(-27.75,-21.13,6.6,11.2,14.95,2.0,6);vent(-27.7,-21.1,-3.0,4.6,11.15,2.25,7);
  // The tall opening on its south side, with frame and cross-bars.
  {const g=L.blocks,x=-27.75,z=9.15;kit.box(g,m.fin,x-.01,10.5,z,.10,4.1,1.27);kit.box(g,m.dark,x-.04,10.5,z,.08,3.9,1.07);for(const y of[9.4,10.8])kit.box(g,m.fin,x-.08,y,z,.06,.08,1.13);}
};
