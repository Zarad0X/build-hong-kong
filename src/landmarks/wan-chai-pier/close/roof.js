// The roof garden near to: paving, skylight seats, slatted benches, lights, kerbs, the glass edge and the aerials at the shore end.
// From the roof photographs of June and October 2016 and October 2024 and those of the shore end of 13 October 2022.
window.WAN_CHAI_PIER_ROOF=(K,detail)=>{
  const {T,hk,S,m,mat,X,both,B,band,line,beam,box,tube,face,slab,emit,roof,body,rod,rods,button,lamps,glow}=K,R=S.roof;
  const brass=mat("#c9a766",.6,.3),stud=mat("#cfcdc6",.45,.4),chrome=mat("#b6bcbd",.3,.7),timber=mat("#6a5448",.9,0),pale=mat("#a5a59d",.9,0),teal=K.clear("#6fa196",.84),tealTop=K.clear("#8fbfb4",.62),well=mat("#1f3b39",.6,.1),post=mat("#1d1f22",.5,.3),glowStrip=mat("#f1f5f2",.5,0,{emissive:"#eef6ff",emissiveIntensity:.5}),aerial=mat("#b9bfb0",.55,.05),back=mat("#8d9390",.6,.2),cable=mat("#1f2123",.8,0),rru=mat("#c9cbc4",.6,.05),seam=mat("#b8b6ad",.8,0),dirt=mat("#6d8c83",.5,.1);
  glow.push(glowStrip);

  // Grey washed aggregate in sheets about three metres square. Black growth lies in blotches, thickest along parapets, beds and joints;
  // lime has left pale streaks. The degree lies between the clean floor of 2016 and the dark one of October 2024.
  hk.shader(m.paving,"wan-chai-roof-paving",`vec2 rp=hkPos.xz;float rt=1.-smoothstep(.01,.03,max(fwidth(rp.x),fwidth(rp.y)));outgoingLight*=vec3(1.17,1.13,1.10)*(.9+.2*wpNoise(rp*.35)+.36*rt*(wpHash(floor(rp*80.))-.5));
    vec2 rc=vec2((rp.x+1.)/3.1,rp.y/3.05),rw=fwidth(rc),re=min(fract(rc),1.-fract(rc));float side=smoothstep(3.2,.2,12.5-abs(rp.x+.15)),near=max(smoothstep(.16,.0,min(re.x,re.y))*.55,side);
    float rb=wpNoise(rp*.9)*.5+wpNoise(rp*2.7+7.)*.32+wpNoise(rp*8.+3.)*.18;outgoingLight*=1.-.5*smoothstep(.60-.2*near,.84-.16*near,rb);
    float rs=wpNoise(vec2(rp.x*1.1+2.*wpNoise(rp*.7),rp.y*5.+2.*wpNoise(rp*.9+4.)));outgoingLight=mix(outgoingLight,outgoingLight*1.3+.03,.4*smoothstep(.84,.93,rs));
    float rj=max(1.-smoothstep(.004,.004+rw.x,re.x),1.-smoothstep(.004,.004+rw.y,re.y));outgoingLight*=1.-.6*rj*(1.-smoothstep(.05,.18,max(rw.x,rw.y)));`,{},K.noise);
  // Boards of the seats: each has faded by its own amount, some to grey.
  hk.shader(timber,"wan-chai-boards",`float tb=floor(hkPos.z/.155),th=wpHash(vec2(tb,floor(hkPos.x))),tf=1.-smoothstep(.3,.8,fwidth(hkPos.z/.155));outgoingLight*=mix(1.,.66+.62*th,tf);outgoingLight=mix(outgoingLight,vec3(dot(outgoingLight,vec3(.33)))*1.15,.55*wpHash(vec2(tb,9.))*tf);outgoingLight*=.9+.2*wpNoise(vec2(hkPos.x*14.,hkPos.z*60.));`,{},K.noise);
  // Kerbs and raised beds: grey granite blocks in courses.
  hk.shader(m.kerb,"wan-chai-kerb",`vec3 kn=abs(normalize(cross(dFdx(hkPos),dFdy(hkPos))));if(kn.y<.6){vec2 kc=vec2((kn.x>kn.z?hkPos.z:hkPos.x)/.62,(hkPos.y-10.62)/.2);kc.x+=.5*mod(floor(kc.y),2.);vec2 kw=fwidth(kc),ke=min(fract(kc),1.-fract(kc));outgoingLight*=.84+.3*wpHash(floor(kc));outgoingLight*=1.-.45*max(1.-smoothstep(.012,.012+kw.x,ke.x),1.-smoothstep(.03,.03+kw.y,ke.y))*(1.-smoothstep(.3,.8,kw.y));}`,{},K.noise);
  for(const [poly,y] of S.beds){const c=poly.reduce((a,p)=>[a[0]+p[0]/poly.length,a[1]+p[1]/poly.length],[0,0]),inn=poly.map(([x,z])=>[c[0]+(x-c[0])*.88,c[1]+(z-c[1])*.9]);slab(roof,m.soil,inn,y+.03,.035);}

  // Seats that are also skylights: pale base set back, a shelf of slats all round, a box of green glass with its lid.
  for(const q of S.seats){
    const c=q.reduce((a,p)=>[a[0]+p[0]/q.length,a[1]+p[1]/q.length],[0,0]),ins=k=>q.map(([x,z],i)=>{const a=q[(i+q.length-1)%q.length],b=q[(i+1)%q.length],n=(p,r)=>{const l=Math.hypot(r[0]-p[0],r[1]-p[1]);return [(r[1]-p[1])/l,-(r[0]-p[0])/l];},u=n(a,[x,z]),v=n([x,z],b),d=1+u[0]*v[0]+u[1]*v[1];return [x-K.turn*k*(u[0]+v[0])/Math.max(.4,d),z-K.turn*k*(u[1]+v[1])/Math.max(.4,d)];});
    let area=0;q.forEach(([x,z],i)=>{const [u,w]=q[(i+1)%q.length];area+=x*w-z*u;});K.turn=area>0?1:-1;
    const base=ins(.12),box1=ins(.36);slab(roof,pale,base,R,.34);band(roof,teal,box1,R+.42,R+.84,true);slab(roof,tealTop,box1,R+.84,.02);slab(roof,well,ins(.42),R+.36,.05);
    q.forEach((a,i)=>{const b=q[(i+1)%q.length],c0=box1[i],c1=box1[(i+1)%q.length];for(let k=0;k<4;k++){const f=(k+.06)/4,g=(k+.94)/4,mx=(u,v,t)=>[u[0]+(v[0]-u[0])*t,u[1]+(v[1]-u[1])*t],p=[mx(a,c0,f),mx(b,c1,f),mx(b,c1,g),mx(a,c0,g)];if(Math.hypot(a[0]-b[0],a[1]-b[1])>.5)slab(roof,timber,p,R+.37,.05);}
      const l=Math.hypot(c1[0]-c0[0],c1[1]-c0[1]),n=Math.max(1,Math.round(l/1.1));for(let j=0;j<n;j++){const x=c0[0]+(c1[0]-c0[0])*j/n,z=c0[1]+(c1[1]-c0[1])*j/n;beam(roof,dirt,[x,R+.42,z],[x,R+.86,z],.014,.014);}line(roof,dirt,[[c0[0],R+.86,c0[1]],[c1[0],R+.86,c1[1]]],.02,.02);});
  }
  // Long low benches of hardwood boards on a dark frame.
  for(const [x,z0,z1] of S.benches){B(roof,post,x-.24,x+.24,R,R+.28,z0+.1,z1-.1);for(let z=z0;z<z1-.05;z+=.155)B(roof,timber,x-.33,x+.33,R+.3,R+.36,z,z+.135);for(const e of [-.33,.31])B(roof,timber,x+e,x+e+.02,R+.14,R+.3,z0,z1);}
  // Square black lights with a white strip, each on a granite block.
  for(const [x,z] of S.lights){B(roof,m.granite,x-.2,x+.2,R,R+.17,z-.2,z+.2);B(roof,post,x-.075,x+.075,R+.17,R+1.4,z-.075,z+.075);const e=x<0?1:-1;B(roof,glowStrip,x+e*.076,x+e*.082,R+.36,R+1.28,z-.025,z+.025);}
  // Guiding strips down either side of the garden and across it.
  for(const [a,b] of [[[-8.75,-30.9],[-8.75,2.2]],[[8.45,-30.9],[8.45,2.2]],[[-8.75,-31.6],[8.45,-31.6]],[[-8.75,2.6],[8.45,2.6]]]){const l=Math.hypot(b[0]-a[0],b[1]-a[1]),u=[(b[0]-a[0])/l,(b[1]-a[1])/l],n=Math.floor((l-.6)/.34);for(let k=0;k<n;k++)for(const e of [-.1,-.033,.033,.1]){const t=.4+k*.34;beam(roof,brass,[a[0]+u[0]*t-u[1]*e,R+.006,a[1]+u[1]*t+u[0]*e],[a[0]+u[0]*(t+.28)-u[1]*e,R+.006,a[1]+u[1]*(t+.28)+u[0]*e],.022,.008);}
    for(let k=0;k<5;k++)for(let j=0;j<5;j++)B(roof,stud,b[0]-.24+k*.12-.017,b[0]-.24+k*.12+.017,R,R+.008,b[1]-.24+j*.12-.017,b[1]-.24+j*.12+.017);}

  // Glass edge: joints every 1.5 m, two bolts beside each, chrome brackets up to the grey rail.
  both(s=>{const q=K.side(s,[[12.1,-35],[12.5,-34.2],[12.65,-33],[12.65,36.85]]),x=q[3][0],n=-s;for(let z=-32.6;z<36.6;z+=1.5){B(roof,dirt,x+n*.005-.006,x+n*.005+.006,R+.22,S.eaves,z-.007,z+.007);for(const e of [-.18,.18])button(roof,chrome,x,R+.45,z+e,[n,0],.05,.04);rod(roof,chrome,[x+n*.03,R+.5,z],[x+n*.03,R+1.03,z],.014);}});

  // Canopy: aluminium bars across the skylight and the lines of the panels; joints of the round rim.
  {const y=S.canopy;for(let z=5.4;z<31.5;z+=1.3)B(roof,chrome,-4.3,4,y+.0,y+.05,z-.035,z+.035);for(const x of [-4.33,-1.5,1.3,4.03])B(roof,chrome,x-.035,x+.035,y,y+.06,5.4,31.5);for(let z=5.4;z<31.5;z+=1.3)B(roof,m.tube,-4.3,4,y-.34,y-.26,z-.04,z+.04);
    for(let z=1;z<36;z+=1.55)for(const [a,b] of [[-7.5,-4.5],[4.2,7.3]])B(roof,seam,a,b,y-.062,y-.052,z-.01,z+.01);
    const ring=new T.TorusGeometry(1,.06,5,14);for(let z=3.4;z<36;z+=2.9)for(const x of [-7.6,7.35])emit(roof,seam,ring,x,y-.32,z,.315,.315,.315);for(let x=-4.6;x<5.2;x+=2.3)for(const [z,h] of [[-.3,0],[40.2,.8]])emit(roof,seam,ring,x,y-.32-h,z,.315,.315,.315,Math.PI/2);
    for(const z of [2.93,9.24,21.82,27.8,33.57]){B(roof,m.tube,-7.2,6.95,y-.62,y-.36,z-.12,z+.12);for(const x of [-3.6,3.4]){B(roof,m.panel,x-.72,x+.72,y-.7,y-.63,z-.07,z+.07);B(roof,lamps,x-.66,x+.66,y-.73,y-.7,z-.05,z+.05);}}
    for(const x of [-7.35,6.85])for(let z=13.9;z<21.5;z+=1.2)B(roof,m.slateEdge,x-.01,x+.26,R,13.97,z-.012,z+.012);
    for(let h=R+.6;h<14.4;h+=.22)B(roof,m.slateEdge,3.56,3.6,h,h+.05,34.2,36.9);for(let h=12.6;h<15.4;h+=.24)B(roof,m.slateEdge,-1.3,1.2,h,h+.05,40.3,40.34);
    // Ladder with hoops up the plant room.
    const hoop=new T.TorusGeometry(1,.05,4,12,Math.PI);for(const x of [1.72,2.26])rod(roof,chrome,[x,R,40.75],[x,16.6,40.75],.025);for(let h=R+.3;h<16.5;h+=.3)rod(roof,chrome,[1.72,h,40.75],[2.26,h,40.75],.012);for(let h=12.8;h<16.7;h+=.75){const a=[];for(let i=0;i<=8;i++){const t=Math.PI*i/8;a.push([1.99+Math.cos(t)*.36,h,40.78+Math.sin(t)*.62]);}rods(roof,chrome,a,.014);}for(const t of [.25,.5,.75])rod(roof,chrome,[1.99+Math.cos(Math.PI*t)*.36,12.8,40.78+Math.sin(Math.PI*t)*.62],[1.99+Math.cos(Math.PI*t)*.36,16.6,40.78+Math.sin(Math.PI*t)*.62],.012);}

  // Sector aerials of the phone networks: each on its pole, tilted a little, with brackets, cables and a radio unit below.
  {const r=hk.rng(41),up=new T.Vector3(0,1,0);S.aerials.forEach(([x,z,top],i)=>{const tall=1.35+(i%3)*.2,a=(x+.15)*.09+(r()-.5)*.7,lean=.07+r()*.08,q=new T.Quaternion().setFromAxisAngle(up,a).multiply(new T.Quaternion().setFromAxisAngle(new T.Vector3(1,0,0),lean)),unit=emit.cube??=new T.BoxGeometry(1,1,1),fx=Math.sin(a),fz=Math.cos(a),zz=z-.25;
      rod(roof,back,[x,S.eaves-.5,zz],[x,top+.25*(i%2),zz],.045);emit(roof,aerial,unit,x+fx*.24,top-tall/2-.05,zz+fz*.24,.33,tall,.15,q);for(const h of [.3,tall-.2])rod(roof,back,[x,top-h,zz],[x+fx*.2,top-h,zz+fz*.2],.025);
      B(roof,rru,x-.17,x+.17,S.eaves+.25,S.eaves+.75,zz-.3,zz-.08);for(const e of [-.06,0,.06])rods(roof,cable,[[x+fx*.24+e,top-tall-.1,zz+fz*.2],[x+e*.6,S.eaves+.9,zz+.08],[x+e*.6,S.eaves-.1,zz+.06]],.014);
      if(i%4===1)emit(roof,aerial,unit,x-.5,S.eaves+1.1,zz+.1,.24,.8,.12,q);});
    const dish=new T.SphereGeometry(1,14,5,0,Math.PI*2,0,.9);emit(roof,rru,dish,-5.5,12.1,42.3,.4,.4,.4,new T.Quaternion().setFromAxisAngle(new T.Vector3(1,0,0),1.45));rod(roof,back,[-5.5,S.eaves-.3,42],[-5.5,12.4,42],.04);
    for(let i=1;i<S.aerials.length;i++){const [a,c]=S.aerials[i-1],[b,d]=S.aerials[i];rods(roof,cable,[[a,S.eaves-.1,c-.2],[b,S.eaves-.1,d-.2]],.05);}}
  // Bougainvillea: bare arching shoots with small leaves, thin in one place and thick in the next, hanging over the edge.
  {
    const r=hk.rng(907),kinds=[0,1,2,3].map(k=>{const P=[],C=[],tri=(a,b,c,q)=>{P.push(...a,...b,...c);for(let i=0;i<3;i++)C.push(...q);},bark=[.10,.07,.05];
      for(let s=0;s<5;s++){const a=s*2.4+k+r(),lean=.25+r()*.55,h=.65+r()*.45,at=t=>[Math.cos(a)*lean*t*t*.9,h*(t-.32*t*t*lean*1.6),Math.sin(a)*lean*t*t*.9];
        for(let i=0;i<3;i++){const u=at(i/3),v=at((i+1)/3),w=.007;tri([u[0]-w,u[1],u[2]],[u[0]+w,u[1],u[2]],v,bark);tri([u[0],u[1],u[2]-w],[u[0],u[1],u[2]+w],v,bark);}
        for(let i=0;i<7;i++){const t=.25+r()*.75,c=at(t).map(q=>q+(r()-.5)*.14),z=.035+r()*.035,d=new T.Vector3(r()-.5,r()-.5,r()-.5).normalize(),e=new T.Vector3(r()-.5,r()-.5,r()-.5).cross(d).normalize(),f=(x,y)=>c.map((q,j)=>q+(d.getComponent(j)*x+e.getComponent(j)*y)*z),g=r(),col=g>.92-k*.03?[.40,.04,.15]:g>.68?[.15,.085,.045]:[.055+r()*.04,.105+r()*.05,.03];tri(f(-1,0),f(0,-.6),f(1,0),col);tri(f(-1,0),f(1,0),f(0,.6),col);}}
      const g=new T.BufferGeometry();g.setAttribute("position",new T.Float32BufferAttribute(P,3));g.setAttribute("color",new T.Float32BufferAttribute(C,3));g.computeVertexNormals();return g;}),leaf=mat("#ffffff",.85,0,{vertexColors:true,side:T.DoubleSide}),turn=new T.Quaternion(),tip=new T.Quaternion(),UP=new T.Vector3(0,1,0);
    const row=(a,b,each,size,over,w=.5,g=roof)=>{const l=Math.hypot(b[0]-a[0],b[2]-a[2]),n=Math.round(l*each);for(let i=0;i<n;i++){const t=(i+r())/n,q=Math.sin(t*l*.9+a[0])*.5+Math.sin(t*l*.31+2)*.5;if(r()>.62+.38*q)continue;const z=size*(.65+.55*r()+.25*q),x=a[0]+(b[0]-a[0])*t,y=a[1],c=a[2]+(b[2]-a[2])*t,out=r()<.34;
        turn.setFromAxisAngle(UP,r()*6.3);tip.setFromAxisAngle(new T.Vector3(over[1],0,-over[0]).normalize(),out?1.1+r()*.9:(r()-.3)*.7);emit(g,leaf,kinds[Math.floor(r()*4)],x+over[0]*(out?.3:(r()-.5)*w),y,c+over[1]*(out?.3:(r()-.5)*w),z,z,z,tip.clone().multiply(turn));}};
    both(s=>{const x=X(s,13.2),y=S.eaves-.14;row([x,y,-34],[x,y,36],11,.9,[s,0],.7);row([X(s,12.9),y,36.5],[X(s,15.4),y,39.6],62,1.4,[s,0],1.5);row([X(s,13.05),4.08,22],[X(s,13.05),4.08,36.1],20,1.05,[s,0],.5,body);row([X(s,12.95),4.08,-33.6],[X(s,12.95),4.08,-22.4],11,.7,[s,0],.5,body);});
    row([X(-1,11.5),S.eaves-.14,-36.1],[X(1,11.5),S.eaves-.14,-36.1],10,.8,[0,-1],.5);row([X(-1,10.5),4.08,-36],[X(1,10.5),4.08,-36],10,.7,[0,-1],.4,body);
  }
};
