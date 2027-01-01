// 永遠盛開的紫荊花 close by: six gilt petals, hollow and folded, over a fluted stem and a ring of lotus leaves, on
// polished red granite. Shaped by hand from photographs of 2017, 2021 and 2026 (front, side and from below).
((window.HKCEC_WING=window.HKCEC_WING||{}).close=window.HKCEC_WING.close||{}).flower=K=>{
  const{T,m,mat,square:g,box,beam,tube,pi}=K,line=(C,t)=>K.line(C,t,0,1),X=-91.3,Z=90.5,turn=.14,gold=m.gold;
  const surface=(f,nu,nv,k=gold)=>{const p=[],ix=[];for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++)p.push(...f(i/nu,j/nv));for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){const a=j*(nu+1)+i,b=a+1,c=a+nu+1,d=c+1;ix.push(a,b,d,a,d,c);}
    const q=new T.BufferGeometry();q.setAttribute("position",new T.Float32BufferAttribute(p,3));q.setIndex(ix);q.computeVertexNormals();const o=new T.Mesh(q,k);o.castShadow=o.receiveShadow=true;g.add(o);return o;};
  const polar=(a,r,y,s=0)=>[X+Math.sin(a)*r+Math.cos(a)*s,y,Z+Math.cos(a)*r-Math.sin(a)*s];
  // A petal is a thick closed skin: u goes round its section (outside, edge, inside, edge), t from the stem to the tip.
  const R=[[0,.24],[.07,.27],[.16,.50],[.26,.84],[.38,1.05],[.52,1.11],[.66,1.05],[.78,.98],[.87,1.0],[.94,1.16],[1,1.36]],W=[[0,.15],[.08,.17],[.16,.27],[.28,.44],[.42,.57],[.56,.60],[.68,.53],[.78,.42],[.86,.33],[.93,.2],[1,.03]],H=[[0,0],[.1,.3],[.2,.5],[.35,.98],[.5,1.5],[.65,2.02],[.8,2.52],[.9,2.8],[1,2.98]];
    for(let k=0;k<6;k++){const a0=turn+.2+k*pi/3,lift=[.14,-.16,.06,-.22,.1,-.1][k],open=[0,.07,-.03,.09,.02,.05][k],twist=[.1,-.08,.12,-.1,.07,-.12][k];
    surface((u,v)=>{const t=v,w=line(W,t),r=line(R,t)+open*t,y=4.02+line(H,t)*(1+lift*.22),q=u*2*pi,c=Math.cos(q),s=Math.sin(q),in_=s<0;
      // Folded lengthwise: the middle stands out, both edges roll back over the gap, and the lip waves.
      const e=Math.abs(c),fold=(1-c*c)*.26*Math.min(1,t*5)*(1-.45*t),ribs=(Math.cos(c*11)*.022+Math.cos(c*23+1)*.007)*Math.min(1,t*6)*(1-e**6),roll=e**5*.16*Math.sin(Math.min(1,t*1.15)*pi)*(1+.3*Math.sin(t*21+c*2)),wave=e**4*.05*Math.sin(t*17+k*2+c);
      const thick=.045+.03*(1-e**4);return polar(a0+twist*t*t,r+fold+ribs*(in_?.6:1)-roll+(in_?-thick:thick)*.9+wave,y-.16*c*c*t*t*(t>.8?1:.6)-.02*e*Math.sin(t*9),w*c*(1+.10*Math.sin(t*14+k)*t));},34,46);}
  // Inside: stamens with round heads on curved stalks, and the pistil.
  for(let i=0;i<9;i++){const a=i*2.4,r=.16+.3*((i*37)%10)/10,h=4.95+((i*53)%10)/10*1.05,C=new T.QuadraticBezierCurve3(new T.Vector3(X,4.1,Z),new T.Vector3(...polar(a,r*1.5,4.5)),new T.Vector3(...polar(a,r,h)));const o=new T.Mesh(new T.TubeGeometry(C,10,.035,6),gold);g.add(o);const b=new T.Mesh(new T.SphereGeometry(.105,14,10),gold);b.position.set(...polar(a,r,h+.08));g.add(b);}
  // The stem: ribs that run on into the petals.
  surface((u,v)=>{const a=-u*2*pi,y=3.42+v*.8,r=line([[0,.5],[.12,.42],[.35,.33],[.65,.34],[.85,.44],[1,.5]],v)*(1+.07*Math.abs(Math.cos(a*6+.4))-.03);return polar(a,r,y);},96,14);
  // The ring: a row of beads, a round moulding and two rows of leaves with turned-up points.
  surface((u,v)=>{const r=line([[0,.84],[.12,.9],[.24,.88],[.34,.76],[.5,.78],[.62,.7],[.72,.66],[.86,.6],[1,.48]],v);return polar(-u*2*pi,r,3.04+v*.42);},64,16);
  for(let i=0;i<30;i++){const b=new T.Mesh(new T.SphereGeometry(.062,10,8),gold);b.position.set(...polar(i/30*2*pi,.655,3.40));g.add(b);}
  for(const[n,r0,y0,l,w,o]of[[14,.74,3.34,.27,.19,0],[14,.66,3.38,.17,.16,.5]])for(let i=0;i<n;i++){const a=(i+o)/n*2*pi;surface((u,v)=>{const c=u*2-1,q=w*Math.sqrt(Math.max(0,1-v**3))*(.75+.5*v*(1-v)*2);return polar(a,r0+.06+v*.13+.07*(1-c*c)*Math.sin(v*pi*.9+.2)+v**4*.06,y0-l*v+.05*v**5,-c*q);},8,10);}

  // ---- the granite: bevelled edges on every step, a collar below the bronze, joints of the facing, a worn foot.
  const pale=mat("#8a5347",.35,.03),dark=mat("#45221c",.6,.02);
  tube(g,pale,X,3.03,Z,.93,.05);tube(g,dark,X,1.42,Z,.935,.05);
  const at=(x,z)=>{const c=Math.cos(turn),s=Math.sin(turn);return[X+x*c+z*s,Z-x*s+z*c];};
  const square=(w,y,t,k)=>{for(let i=0;i<4;i++){const h=w/2,[a,b]=[[-h,h],[h,h],[h,-h],[-h,-h]].map(q=>at(...q)).flatMap((q,j,l)=>j===i?[q,l[(j+1)%4]]:[]);beam(g,k,[a[0],y,a[1]],[b[0],y,b[1]],t);}};
  square(7.02,.35,.05,pale);square(5.12,.47,.05,pale);square(2.72,1.05,.05,pale);square(2.26,1.4,.045,pale);square(7.03,.03,.06,dark);
  // Stainless posts round the base with a slack rope between them.
  const steel=mat("#b8bcbd",.3,.6),rope=mat("#5b1f1c",.85,0),S=4.35,pts=[];for(let i=0;i<4;i++)for(const u of[-S,-S/3,S/3]){const q=[[u,S],[S,-u],[-u,-S],[-S,u]][i];pts.push(at(...q));}
  pts.forEach(([x,z],i)=>{tube(g,steel,x,.5,z,.035,1);tube(g,steel,x,.02,z,.16,.04);const b=new T.Mesh(new T.SphereGeometry(.055,12,8),steel);b.position.set(x,1.02,z);g.add(b);
    const[a,c]=pts[(i+1)%pts.length];let p=[x,.92,z];for(let j=1;j<=8;j++){const f=j/8,q=[x+(a-x)*f,.92-.28*4*f*(1-f),z+(c-z)*f];beam(g,rope,p,q,.03);p=q;}});
  // The dais of the two poles: three steps with nosings, collars, ropes and gilt balls.
  for(let i=0;i<3;i++)tube(g,mat("#b9b8b2",.7,.02),-92,.19+i*.34,106,4.23-i*.45,.035);
  for(const[dx,dz,h]of[[-1,1.2,14],[1,-1.2,11.5]]){const b=new T.Mesh(new T.SphereGeometry(.13,14,10),gold);b.position.set(-92+dx,.66+h,106+dz);g.add(b);tube(g,steel,-92+dx,1,106+dz,.17,.1);tube(g,steel,-91.8+dx,h/2+.5,106+dz,.012,h-.6);box(g,steel,-91.84+dx,1.5,106+dz,.06,.22,.06);}
};
