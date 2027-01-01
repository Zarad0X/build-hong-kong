// 永遠盛開的紫荊花 close by: six gilt petals, hollow and folded, over a fluted stem and a ring of lotus leaves, on
// polished red granite. Shaped by hand from photographs of 2017, 2021 and 2026 (front, side and from below).
((window.HKCEC_WING=window.HKCEC_WING||{}).close=window.HKCEC_WING.close||{}).flower=K=>{
  const{T,m,mat,square:g,box,beam,tube,pi}=K,line=(C,t)=>K.line(C,t,0,1),X=-91.3,Z=90.5,turn=.14,gold=m.gold;
  const surface=(f,nu,nv,k=gold)=>{const p=[],ix=[];for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++)p.push(...f(i/nu,j/nv));for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){const a=j*(nu+1)+i,b=a+1,c=a+nu+1,d=c+1;ix.push(a,b,d,a,d,c);}
    const q=new T.BufferGeometry();q.setAttribute("position",new T.Float32BufferAttribute(p,3));q.setIndex(ix);q.computeVertexNormals();const o=new T.Mesh(q,k);o.castShadow=true;o.receiveShadow=false;g.add(o);return o;};
  const polar=(a,r,y,s=0)=>[X+Math.sin(a)*r+Math.cos(a)*s,y,Z+Math.cos(a)*r-Math.sin(a)*s];
  // A petal is a thick closed skin: u goes round its section (outside, edge, inside, edge), t from the stem to the tip.
  // [t, radius, height] along the middle; [t, half width]; how far the edges lean in (−) or roll out (+).
  const M=[[0,.36,4.08],[.06,.52,4.22],[.13,.86,4.36],[.21,1.13,4.58],[.31,1.34,4.90],[.42,1.45,5.28],[.54,1.43,5.68],[.66,1.33,6.05],[.76,1.29,6.32],[.85,1.33,6.52],[.93,1.45,6.68],[1,1.62,6.76]],W=[[0,.17],[.07,.20],[.15,.28],[.24,.43],[.34,.59],[.44,.68],[.54,.66],[.62,.57],[.69,.54],[.76,.61],[.82,.58],[.88,.42],[.94,.27],[1,.07]],E=[[0,0],[.1,-.05],[.25,-.18],[.42,-.32],[.55,-.26],[.65,0],[.74,.19],[.82,.24],[.9,.16],[1,.06]];
  // A smooth curve through those tables.
  const soft=(C,t,k=1)=>{let i=0;while(i<C.length-2&&C[i+1][0]<t)i++;const a=C[i],b=C[i+1],h=b[0]-a[0],u=(t-a[0])/h,m=n=>{const p=C[Math.max(0,n-1)],q=C[Math.min(C.length-1,n+1)];return(q[k]-p[k])/(q[0]-p[0])*h;};
    return a[k]*(2*u**3-3*u*u+1)+m(i)*(u**3-2*u*u+u)+b[k]*(3*u*u-2*u**3)+m(i+1)*(u**3-u*u);};
  for(let k=0;k<6;k++){const a0=turn+k*pi/3,lift=[.10,-.24,.02,-.2,.06,-.16][k],lean=[.03,.06,-.04,.05,0,.04][k],sway=[.10,-.07,.09,-.10,.06,-.09][k];
    surface((u,t)=>{const q=-u*2*pi,c=Math.cos(q),s=Math.sin(q),front=s<=0?1:-1,e=Math.abs(c),w=soft(W,t),r=soft(M,t)+lean*t,y=soft(M,t,2)+lift*t*t;
      // Grooves run lengthwise and close up to the stem; the lip is thick and rolls over, more on one side by turns.
      const grow=Math.min(1,t*6),groove=(Math.cos(c*12+.4)*.06+Math.cos(c*17)*.007)*grow*(1-e**6)*(1-.4*t),edge=soft(E,t)*e**2.6*(1+.18*Math.sign(c)*Math.sin(k*2.1));
      const lip=Math.sin(Math.min(1,Math.max(0,(t-.1)/.82))*pi)**.6,roll=(Math.exp(-(((e-.94)/.10)**2))*(.13+.09*Math.min(1,Math.max(0,(t-.55)*5)))-Math.exp(-(((e-.74)/.12)**2))*.045)*lip;
      const thick=(.075+.06*e**5*lip)*Math.sqrt(Math.max(0,1-e**10))*(1-.5*Math.max(0,t-.9)*10*.8);
      return polar(a0+sway*(t-.5)*t,r+edge+(front>0?roll+groove:roll*.55+groove*.4)+front*thick,y-.16*e*e*Math.max(0,t-.72)/.28+.02*Math.sin(c*3+k)*t,w*c);},96,56);}
  // Inside: stamens with round heads on curved stalks, and the pistil.
  for(let i=0;i<9;i++){const a=i*2.4,r=.2+.45*((i*37)%10)/10,h=4.75+((i*53)%10)/10*1.25,C=new T.QuadraticBezierCurve3(new T.Vector3(X,4.1,Z),new T.Vector3(...polar(a,r*1.5,4.5)),new T.Vector3(...polar(a,r,h)));const o=new T.Mesh(new T.TubeGeometry(C,10,.035,6),gold);g.add(o);const b=new T.Mesh(new T.SphereGeometry(.125,16,12),gold);b.position.set(...polar(a,r,h+.08));g.add(b);}
  // The stem: six ribs that open into cups, whose points stand between the petals.
  for(const[lag,grow]of[[0,1],[.5,.94]])surface((u,v)=>{const a=-u*2*pi,c=Math.cos((a+lag*pi/3)*6),top=(.14*c+.02)*v**3,y=3.52+v*.80+top,r=K.line([[0,.46],[.15,.4],[.4,.385],[.65,.43],[.85,.52],[1,.66]],v,0,1)*grow*(1+.13*c*(.5+v*.8));return polar(a,r,y);},120,16);
  // The ring: a row of beads, a round moulding and two rows of leaves with turned-up points.
  surface((u,v)=>{const r=line([[0,.74],[.12,.78],[.24,.76],[.34,.67],[.5,.68],[.62,.62],[.72,.58],[.86,.55],[1,.46]],v);return polar(-u*2*pi,r,3.04+v*.54);},64,16);
  for(let i=0;i<30;i++){const b=new T.Mesh(new T.SphereGeometry(.066,10,8),gold);b.position.set(...polar(i/30*2*pi,.57,3.52));g.add(b);}
  for(const[n,r0,y0,l,w,o]of[[16,.69,3.32,.29,.155,0],[16,.62,3.47,.22,.14,.5]])for(let i=0;i<n;i++){const a=(i+o)/n*2*pi;surface((u,v)=>{const c=u*2-1,q=w*Math.sqrt(Math.max(0,1-v**3))*(.75+.5*v*(1-v)*2);return polar(a,r0+.02+v*.07+.06*(1-c*c)*Math.sin(v*pi*.9+.2)+v**4*.05,y0-l*v+.05*v**5,-c*q);},8,10);}

  // ---- the granite: bevelled edges on every step, a collar below the bronze, joints of the facing, a worn foot.
  const pale=mat("#6f4036",.35,.03),dark=mat("#45221c",.6,.02);
  tube(g,pale,X,3.03,Z,.93,.05);tube(g,dark,X,1.42,Z,.935,.05);
  const at=(x,z)=>{const c=Math.cos(turn),s=Math.sin(turn);return[X+x*c+z*s,Z-x*s+z*c];};
  const square=(w,y,t,k)=>{for(let i=0;i<4;i++){const h=w/2,[a,b]=[[-h,h],[h,h],[h,-h],[-h,-h]].map(q=>at(...q)).flatMap((q,j,l)=>j===i?[q,l[(j+1)%4]]:[]);beam(g,k,[a[0],y,a[1]],[b[0],y,b[1]],t);}};
  square(7.02,.35,.05,pale);square(5.12,.47,.05,pale);square(2.72,1.05,.05,pale);square(2.26,1.4,.045,pale);square(7.03,.03,.06,dark);
  // Stainless posts round the base with a slack rope between them.
  const steel=mat("#b8bcbd",.3,.6),rope=mat("#9ba1a3",.4,.5),S=3.86,pts=[];for(let i=0;i<4;i++)for(const u of[-S,-S/3,S/3]){const q=[[u,S],[S,-u],[-u,-S],[-S,u]][i];pts.push(at(...q));}
  pts.forEach(([x,z],i)=>{tube(g,steel,x,.5,z,.062,1);for(let i=0;i<10;i++)box(g,m.cap??=mat("#6d7273",.4,.5),x+Math.sin(i*pi/5)*.063,.48,z+Math.cos(i*pi/5)*.063,.008,.9,.008,i*pi/5);tube(g,m.cap,x,1.01,z,.064,.03);tube(g,steel,x,.91,z,.078,.03);
    const[a,c]=pts[(i+1)%pts.length];let p=[x,.92,z];for(let j=1;j<=8;j++){const f=j/8,q=[x+(a-x)*f,.92-.28*4*f*(1-f),z+(c-z)*f];beam(g,rope,p,q,.03);p=q;}});
  // The dais of the two poles: three steps with nosings, collars, ropes and gilt balls.
  for(let i=0;i<3;i++)tube(g,mat("#b9b8b2",.7,.02),-92,.13+i*.34,106,4.23-i*.45,.035);
  // The two flags, drawn as the law lays them out: five stars, and five white petals each with a red star and line.
  const star=(c,x,y,r,a)=>{c.beginPath();for(let i=0;i<10;i++){const q=a+i*pi/5,w=i%2?r*.382:r;c.lineTo(x+Math.sin(q)*w,y-Math.cos(q)*w);}c.fill();};
  const cloth=draw=>new T.MeshStandardMaterial({map:K.hk.canvas(480,320,c=>{c.fillStyle="#c81a22";c.fillRect(0,0,480,320);draw(c);}),roughness:.85,side:T.DoubleSide});
  const nation=cloth(c=>{c.fillStyle="#f6d21c";star(c,80,80,48,0);for(const[x,y]of[[160,32],[192,64],[192,112],[160,144]])star(c,x,y,16,Math.atan2(80-x,y-80));});
  const city=cloth(c=>{c.translate(240,160);for(let i=0;i<5;i++){c.save();c.rotate(i*2*pi/5+.1);c.fillStyle="#fff";c.beginPath();c.moveTo(0,-4);c.bezierCurveTo(-46,-30,-44,-92,6,-98);c.bezierCurveTo(-4,-84,40,-82,34,-50);c.bezierCurveTo(30,-26,12,-16,0,-4);c.fill();c.fillStyle="#c81a22";star(c,-4,-58,7,0);c.strokeStyle="#c81a22";c.lineWidth=2.4;c.beginPath();c.moveTo(0,-8);c.quadraticCurveTo(-14,-30,-5,-50);c.stroke();c.restore();}});
  for(const[dx,dz,h,k]of[[-1,1.2,14,nation],[1,-1.2,11.5,city]]){const W=h>13?2.6:2.1,H=W*2/3,y=.3+h,n=18,p=[],uv=[],ix=[];for(let j=0;j<=6;j++)for(let i=0;i<=n;i++){const u=i/n,v=j/6;p.push(-92+dx+u*W*.9,y-v*H-u*u*.35,106+dz+Math.sin(u*6.5+v)*.15*u+u*W*.3);uv.push(u,1-v);}for(let j=0;j<6;j++)for(let i=0;i<n;i++){const a=j*(n+1)+i;ix.push(a,a+n+1,a+n+2,a,a+n+2,a+1);}
    const q=new T.BufferGeometry();q.setAttribute("position",new T.Float32BufferAttribute(p,3));q.setAttribute("uv",new T.Float32BufferAttribute(uv,2));q.setIndex(ix);q.computeVertexNormals();const o=new T.Mesh(q,k);o.castShadow=true;g.add(o);}
  for(const[dx,dz,h]of[[-1,1.2,14],[1,-1.2,11.5]]){const b=new T.Mesh(new T.SphereGeometry(.13,14,10),gold);b.position.set(-92+dx,.66+h,106+dz);g.add(b);tube(g,steel,-92+dx,1,106+dz,.17,.1);tube(g,steel,-91.8+dx,h/2+.5,106+dz,.012,h-.6);box(g,steel,-91.84+dx,1.5,106+dz,.06,.22,.06);}
};
