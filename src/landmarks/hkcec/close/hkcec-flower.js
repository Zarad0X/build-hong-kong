// 永遠盛開的紫荊花 close by: five gilt petals, thick and rolled at the lip, over a fluted stem and a ring of lotus leaves, on
// polished red granite. Each petal is one midline
// with a row of cross sections, read from photographs of 2017 to 2026 (front, side and from below).
((window.HKCEC_WING=window.HKCEC_WING||{}).close=window.HKCEC_WING.close||{}).flower=K=>{
  const{T,m,mat,square:g,box,beam,tube,pi}=K,line=(C,t)=>K.line(C,t,0,1),X=-91.3,Z=90.5,turn=.14,gold=new T.MeshMatcapMaterial({side:T.DoubleSide});
  // The gilding mirrors what stands round it: pale sky from above, the grey of the building and darker streaks at eye
  // level, the warm paving from below. One small picture by direction does that without a hard horizon.
  gold.matcap=K.hk.canvas(256,256,c=>{const G=(x0,y0,x1,y1,L)=>{const q=c.createLinearGradient(x0,y0,x1,y1);L.forEach(([u,v])=>q.addColorStop(u,v));return q;};
    c.fillStyle=G(0,0,0,256,[[0,"#fbe9b0"],[.12,"#e6c872"],[.28,"#b98d3a"],[.42,"#9a7029"],[.54,"#7c5419"],[.66,"#684618"],[.8,"#866024"],[1,"#b08438"]]);c.fillRect(0,0,256,256);
    c.filter="blur(7px)";for(const[x,y,w,h,v]of[[58,40,16,120,"rgba(255,240,186,.8)"],[92,66,9,110,"rgba(70,42,12,.6)"],[150,30,12,130,"rgba(255,244,200,.6)"],[186,60,14,120,"rgba(66,40,12,.6)"],[214,70,9,90,"rgba(255,240,190,.55)"],[26,90,10,90,"rgba(60,38,12,.55)"],[118,120,12,60,"rgba(226,186,98,.5)"]]){c.fillStyle=v;c.beginPath();c.ellipse(x,y+h/2,w/2,h/2,0,0,7);c.fill();}c.filter="none";});
  K.nights.push(n=>gold.color.set("#ffffff").lerp(new T.Color("#8a7350"),n));
  const surface=(f,nu,nv,k=gold,shut=0)=>{const p=[],ix=[];for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++)p.push(...f(i/nu,j/nv));for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){const a=j*(nu+1)+i,b=a+1,c=a+nu+1,d=c+1;ix.push(a,b,d,a,d,c);}
    const q=new T.BufferGeometry();q.setAttribute("position",new T.Float32BufferAttribute(p,3));q.setIndex(ix);q.computeVertexNormals();if(shut){const N=q.getAttribute("normal");for(let j=0;j<=nv;j++){const a=j*(nu+1),b=a+nu,v=new T.Vector3(N.getX(a)+N.getX(b),N.getY(a)+N.getY(b),N.getZ(a)+N.getZ(b)).normalize();N.setXYZ(a,v.x,v.y,v.z);N.setXYZ(b,v.x,v.y,v.z);}}const o=new T.Mesh(q,k);o.castShadow=true;o.receiveShadow=false;g.add(o);return o;};
  const polar=(a,r,y,s=0)=>[X+Math.sin(a)*r+Math.cos(a)*s,y,Z+Math.cos(a)*r-Math.sin(a)*s];
  // Five petals. Along each: how far out and how high the midline runs, half the width, how deep the section is cupped,
  // how far the lip rolls out, half the thickness. The tables are sampled and smoothed, so the gilding shows no rings.
  const table=(C,key=1)=>{const n=160,b=Array.from({length:n+1},(_,i)=>K.line(C,i/n,0,key));let a=[...b];for(let r=0;r<5;r++){const g=i=>i<0?2*a[0]-a[-i]:i>n?2*a[n]-a[2*n-i]:a[i];a=a.map((_,i)=>{let v=0;for(let k=-4;k<=4;k++)v+=g(i+k);return v/9;});}
    return t=>{const u=Math.min(1,Math.max(0,t))*n,i=Math.min(n-1,Math.floor(u)),f=u-i,q=k=>a[Math.min(n,Math.max(0,k))],[p0,p1,p2,p3]=[q(i-1),q(i),q(i+1),q(i+2)];return p1+.5*f*(p2-p0+f*(2*p0-5*p1+4*p2-p3+f*(3*(p1-p2)+p3-p0)));};};
  const M=[[0,.34,4.43],[.06,.52,4.50],[.13,.80,4.64],[.22,1.07,4.88],[.33,1.27,5.22],[.45,1.38,5.62],[.57,1.40,6.02],[.68,1.36,6.37],[.78,1.33,6.66],[.87,1.36,6.89],[.92,1.42,7.02],[.955,1.54,7.11],[.98,1.67,7.10],[1,1.75,6.99]],outR=table(M),outY=table(M,2),
    wide=table([[0,.17],[.1,.18],[.18,.22],[.26,.33],[.36,.52],[.45,.67],[.52,.69],[.60,.58],[.67,.42],[.73,.42],[.79,.60],[.84,.62],[.88,.46],[.93,.35],[1,.33]]),cup=table([[0,.02],[.16,.08],[.28,.20],[.4,.33],[.52,.34],[.62,.24],[.7,.12],[.78,.05],[.88,.02],[1,0]]),
    roll=table([[0,0],[.16,.02],[.28,.09],[.4,.14],[.6,.16],[.79,.18],[.86,.12],[.92,.02],[1,0]]),thick=table([[0,.10],[.25,.10],[.5,.075],[.75,.07],[1,.06]]);
  const ease=(a,b,v)=>{const u=Math.min(1,Math.max(0,(v-a)/(b-a)));return u*u*(3-2*u);};
  for(let k=0;k<5;k++){const a0=.31+k*pi*.4,lift=[.05,-.05,.03,-.04,0][k],lean=[0,.04,-.03,.03,-.02][k],sway=[.07,-.06,.06,-.07,.05][k],skew=k%2?.014:-.014;
    const mid=t=>[outR(t)+lean*t*t,outY(t)+lift*t*t],end=t=>t<.93?1:Math.sqrt(Math.max(0,1-.8*((t-.93)/.07)**3));
    // The middle of the skin at e (-1 to 1 across): sideways, and outwards from the midline. The face is cupped; the last
    // 0.17 m each side is a flat band turned outwards, parted from the face by a groove, and it runs on round the tip.
    const skin=(e,t)=>{const x=Math.abs(e),s=Math.sign(e)||1,w=wide(t+skew*s*3)*end(t),fit=Math.min(1,w/.26),x0=1-Math.min(.75,.30/Math.max(.05,w));return[w*e+sway*Math.sin(t*pi)*t+(k%2?-.13:.13)*ease(.84,1,t),-cup(t)*x**2.3+roll(t)*fit*ease(x0,x0+(1-x0)*.9,x)*(1+.15*s*Math.sin(k*2.1+1))];};
    const point=(u,t)=>{const h=thick(t)*(t<.975?1:Math.sqrt(Math.max(.0004,1-((t-.975)/.025)**2)));let e,turnBy=0,outer=1;if(u<.42)e=-1+2*u/.42;else if(u<.5){e=1;turnBy=(u-.42)/.08*pi;}else if(u<.92){e=1-2*(u-.5)/.42;outer=-1;}else{e=-1;outer=-1;turnBy=(u-.92)/.08*pi;}
      const q=skin(e,t),d=.01,a=skin(Math.max(-1,e-d),t),b=skin(Math.min(1,e+d),t),l=Math.hypot(b[0]-a[0],b[1]-a[1])||1,tx=(b[0]-a[0])/l,tn=(b[1]-a[1])/l,nx=-tn,nn=tx;
      const flute=outer>0&&!turnBy?(Math.cos(e*10.5+.5*k)*.046+Math.cos(e*19)*.010)*ease(.16,.42,t)*(1-ease(.6,.92,t))*(1-ease(.55,.8,Math.abs(e))):0,f=outer*Math.cos(turnBy),o=(e>0?1:-1)*Math.sin(turnBy),rim=1+(.2+.5*ease(.2,.45,t))*e**8;
      const x=q[0]+nx*(f*h*rim+flute)+tx*o*h*rim,n=q[1]+nn*(f*h*rim+flute)+tn*o*h*rim;
      const A=mid(Math.max(0,t-.01)),B=mid(Math.min(1,t+.01)),m2=Math.hypot(B[0]-A[0],B[1]-A[1]),[r,y]=mid(t),nr=(B[1]-A[1])/m2,ny=-(B[0]-A[0])/m2;return polar(a0,r+nr*n,y+ny*n,x);};
    // Stations across: even on the faces, close together round the lips.
    const U=[...Array.from({length:30},(_,i)=>i/30*.42),...Array.from({length:6},(_,i)=>.42+i/6*.08),...Array.from({length:18},(_,i)=>.5+i/18*.42),...Array.from({length:6},(_,i)=>.92+i/6*.08),1],nu=U.length-1;
    surface((u,v)=>point(U[Math.round(u*nu)],v<.84?v/.84*.92:.92+(v-.84)/.16*.08),nu,72,gold,1);}
  // Inside, in the gaps between the petals: five stamens with round heads on curved stalks, and the taller pistil.
  const bead=mat("#ffc648",.25,.3,{emissive:"#c8740c",emissiveIntensity:.6});
  const stalk=(a,r,y,ball,bow)=>{const C=new T.CubicBezierCurve3(new T.Vector3(X,4.05,Z),new T.Vector3(...polar(a,r*.5,4.25)),new T.Vector3(...polar(a,r+bow,(y+4.1)/2)),new T.Vector3(...polar(a,r,y)));g.add(new T.Mesh(new T.TubeGeometry(C,16,.034,8),gold));const b=new T.Mesh(new T.SphereGeometry(ball,22,16),bead);b.position.set(...polar(a,r,y+ball*.7));b.castShadow=true;g.add(b);};
  for(let i=0;i<5;i++){const a=.31+(i+.5)*pi*.4;stalk(a,.78,[5.0,5.28,4.92,5.36,5.1][i],.15,.34);stalk(a+.5,.42,[5.5,4.8,5.6,4.9,5.4][i],.12,.16);}stalk(1.1,.34,6.15,.13,.22);
  // The stem: five ribs that open into cups, whose points stand between the petals.
  for(const[lag,grow]of[[0,1],[.5,.94]])surface((u,v)=>{const a=-u*2*pi,c=1-2*Math.abs(Math.sin((a-.31+lag*pi*.4)*2.5))**1.6,top=.10*c*v**3,y=3.54+v*.84+top,r=K.line([[0,.46],[.15,.41],[.4,.40],[.62,.44],[.82,.53],[1,.70]],v,0,1)*grow*(1+.13*c*(.5+v*.8));return polar(a,r,y);},120,16);
  // The ring: a row of beads, a round moulding and two rows of leaves with turned-up points.
  surface((u,v)=>{const r=line([[0,.74],[.12,.78],[.24,.76],[.34,.67],[.5,.68],[.62,.62],[.72,.58],[.86,.55],[1,.46]],v);return polar(-u*2*pi,r,3.04+v*.54);},64,16);
  for(let i=0;i<30;i++){const b=new T.Mesh(new T.SphereGeometry(.066,10,8),gold);b.position.set(...polar(i/30*2*pi,.57,3.52));g.add(b);}
  for(const[n,r0,y0,l,w,o]of[[16,.69,3.32,.29,.155,0],[16,.62,3.47,.22,.14,.5]])for(let i=0;i<n;i++){const a=(i+o)/n*2*pi;surface((u,v)=>{const c=u*2-1,q=w*Math.sqrt(Math.max(0,1-v**3))*(.75+.5*v*(1-v)*2);return polar(a,r0+.02+v*.07+.06*(1-c*c)*Math.sin(v*pi*.9+.2)+v**4*.05,y0-l*v+.05*v**5,-c*q);},8,10);}

  // ---- the granite: bevelled edges on every step, a collar below the bronze, joints of the facing, a worn foot.
  // All of it is the same dark red stone with black specks: joints and a polished collar, no paler edges.
  {const specks=K.hk.canvas(256,256,c=>{c.fillStyle="#fff";c.fillRect(0,0,256,256);const r=K.hk.rng(97);for(let i=0;i<5200;i++){const v=r(),z=.6+r()*1.7;c.fillStyle=v<.42?"rgba(38,24,24,.55)":v<.8?"rgba(190,150,140,.5)":"rgba(255,235,228,.75)";c.fillRect(r()*256,r()*256,z,z);}});specks.wrapS=specks.wrapT=T.RepeatWrapping;specks.repeat.set(1.6,1.6);m.red.map=specks;m.red.needsUpdate=true;}
  {const o=new T.CylinderGeometry(.9,.9,1.7,56,1),q=o.getAttribute("uv");for(let i=0;i<q.count;i++)q.setXY(i,q.getX(i)*5.65,q.getY(i)*1.7);const c=new T.Mesh(o,m.red);c.position.set(X,2.2,Z);c.castShadow=c.receiveShadow=true;g.add(c);
    const l=new T.Mesh(new T.CylinderGeometry(.86,.92,.06,56,1),m.red);l.position.set(X,3.06,Z);g.add(l);const joint=mat("#38201c",.7,.02);for(let i=0;i<4;i++)box(g,joint,X+Math.sin(turn+.4+i*pi/2)*.9,2.2,Z+Math.cos(turn+.4+i*pi/2)*.9,.008,1.68,.008,turn+.4+i*pi/2);}
  const at=(x,z)=>{const c=Math.cos(turn),s=Math.sin(turn);return[X+x*c+z*s,Z-x*s+z*c];};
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
