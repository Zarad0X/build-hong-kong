// Golden Bauhinia Square: 永遠盛開的紫荊花, gilt bronze on red granite, 1997, and the two flagpoles. The paving is the area's.
(window.HKCEC_WING=window.HKCEC_WING||{}).square=K=>{
  const{T,m,far,square:g,quad,tube,box,pi}=K,X=-91.3,Z=90.5,turn=.14;
  const at=(x,y,z)=>{const c=Math.cos(turn),s=Math.sin(turn);return[X+x*c+z*s,y,Z-x*s+z*c];};
  // A square block whose top may be smaller than its foot.
  const block=(k,w0,w1,y0,y1)=>{const P=(w,y,i)=>at([-w,w,w,-w][i]/2,y,[w,w,-w,-w][i]/2);
    for(let i=0;i<4;i++){const j=(i+1)%4,h=Math.hypot(y1-y0,(w0-w1)/2);quad(k,P(w0,y0,i),P(w0,y0,j),P(w1,y1,j),P(w1,y1,i),[[-w0/2,0],[w0/2,0],[w1/2,h],[-w1/2,h]],g);}
    quad(k,P(w1,y1,0),P(w1,y1,1),P(w1,y1,2),P(w1,y1,3),[[0,0],[w1,0],[w1,w1],[0,w1]],g);};
  block(m.red,7,7,-.3,.36);block(m.red,5.1,5.1,.3,.47);block(m.red,5.1,2.7,.47,1.06);block(m.red,2.24,2.24,1,1.4);
  for(let s=0;s<4;s++)for(let i=-2;i<=2;i++){const u=i*.46,v=1.04,[x,,z]=at(...(s===0?[u,0,v]:s===1?[v,0,u]:s===2?[u,0,-v]:[-v,0,u]));box(g,m.red,x,1.47,z,.26,.16,.26,turn);}
  if(far){
  tube(g,m.red,X,2.2,Z,.9,1.7);
  // The reunification monument (close/hkcec-marks.js), as a plain shaft with its wider head.
  tube(g,m.red,41.7,10.5,131.4,.9,21);tube(g,m.red,41.7,21.9,131.4,1.35,1.8);
  // The lotus foot, the stem and six petals that open and curl at the tip.
  const ring=(pts,n)=>{for(let j=1;j<pts.length;j++)for(let i=0;i<n;i++){const a=i/n*2*pi,b=(i+1)/n*2*pi,p=(q,t)=>[X+Math.sin(t)*q[0],q[1],Z+Math.cos(t)*q[0]];quad(m.gold,p(pts[j-1],a),p(pts[j-1],b),p(pts[j],b),p(pts[j],a),undefined,g);}};
  ring([[.86,3.05],[.9,3.14],[.74,3.3],[.78,3.38],[.6,3.52],[.42,3.64],[.4,3.9],[.5,4.15],[.3,4.3]],far?14:28);
  const nu=far?6:14,nt=far?10:24;
  const mix=(C,t)=>K.line(C,t,0,1);
  for(let k=0;k<5;k++){const a0=.31+k*pi*.4,lift=k%2?-.2:.08;
    // Along a petal: how far out it stands, half its width.
    const far_=[[0,.26],[.1,.34],[.2,.72],[.32,1.02],[.5,1.16],[.68,1.12],[.82,1.08],[.92,1.18],[1,1.36]],wide=[[0,.16],[.12,.2],[.25,.38],[.45,.54],[.65,.56],[.8,.46],[.9,.36],[.97,.2],[1,.1]];
    const petal=(u,t,d=0)=>{const w=u*2-1,h=mix(wide,t),q=mix(far_,t)-d+.16*(1-w*w)*Math.min(1,t*4)*(1-t*.5)+.035*Math.cos(w*9)*Math.min(1,t*3);
      return[X+Math.sin(a0)*q+Math.cos(a0)*w*h,4.05+(3.02+lift)*t-.12*w*w*t,Z+Math.cos(a0)*q-Math.sin(a0)*w*h];};
    for(const d of[0,.07])for(let j=0;j<nt;j++)for(let i=0;i<nu;i++){const p=[petal(i/nu,j/nt,d),petal((i+1)/nu,j/nt,d),petal((i+1)/nu,(j+1)/nt,d),petal(i/nu,(j+1)/nt,d)];quad(m.gold,...(d?[p[1],p[0],p[3],p[2]]:p),undefined,g);}
  }
  K.oval(g,m.gold,X,4.8,Z,.16,1,.16);K.oval(g,m.gold,X+.1,5.7,Z,.2,.2,.2);
  }
  // Two flagpoles on a round dais of three steps.
  const x=-92,z=106;for(let i=0;i<3;i++)tube(g,m.white,x,.1+i*.17,z,4.2-i*.45,.2+i*.34-.001);
  for(const[dx,dz,h]of[[-1,1.2,14],[1,-1.2,11.5]]){tube(g,m.white,x+dx,.6+h/2,z+dz,.13,h,.07);tube(g,m.white,x+dx,.72,z+dz,.34,.4);
    const y=.6+h-.3,n=far?3:8,W=h>13?2.6:2,H=W*2/3,p=(u,v)=>[x+dx+u*W*.93,y-v*H-u*.25,z+dz+Math.sin(u*5)*.16*u+u*W*.3];if(far)for(let i=0;i<n;i++)quad(m.flag,p(i/n,1),p((i+1)/n,1),p((i+1)/n,0),p(i/n,0),undefined,g);}
};
