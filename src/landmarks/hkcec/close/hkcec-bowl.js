// What stands round the petals of the gilt flower: the neck with its five calyx leaves, the ring of twenty beads, the two rows of ten
// lotus leaves, and inside the cup five stamens with round heads and five curls. Out from the axis and up, metres; solved or
// read at the cameras found for photographs of 2013 to 2026.
((window.HKCEC_WING=window.HKCEC_WING||{}).close=window.HKCEC_WING.close||{}).bowl=()=>{
  const pos=[],col=[],ix=[],pi=Math.PI,pale=[1,1,1],deep=[.98,.66,.34],mix=u=>pale.map((v,i)=>v+(deep[i]-v)*u),sm=(a,b,v)=>{const u=Math.min(1,Math.max(0,(v-a)/(b-a)));return u*u*(3-2*u);};
  const line=(C,t)=>{let i=0;while(i<C.length-2&&t>C[i+1][0])i++;const q=k=>C[Math.min(C.length-1,Math.max(0,k))],[a,b,c,d]=[q(i-1)[1],q(i)[1],q(i+1)[1],q(i+2)[1]],f=(t-q(i)[0])/(q(i+1)[0]-q(i)[0]);return b+.5*f*(c-a+f*(2*a-5*b+4*c-d+f*(3*(b-c)+d-a)));};
  const polar=(a,r,y,s=0)=>[Math.sin(a)*r+Math.cos(a)*s,y,Math.cos(a)*r-Math.sin(a)*s];
  const grid=(nu,nv,f,flip=0)=>{const o=pos.length/3;for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++){const[p,c]=f(i/nu,j/nv);pos.push(...p);col.push(...mix(c));}for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){const a=o+j*(nu+1)+i,b=a+1,c=a+nu+1,d=c+1;flip?ix.push(a,c,b,b,c,d):ix.push(a,b,c,b,d,c);}};
  const ball=(a,r,y,R,c,s=0,n=18)=>grid(n,n*.6|0,(u,v)=>{const[x,z,t]=polar(a,r,y,s),q=u*2*pi,w=v*pi;return[[x+R*Math.sin(w)*Math.sin(q),z-R*Math.cos(w),t+R*Math.sin(w)*Math.cos(q)],c];});
  // A tube along a curve, with ribs along it if wanted.
  const tube=(P,n,m,rad,c,rib=0)=>{const F=[];for(let j=0;j<=n;j++){const t=j/n,h=.004,A=P(Math.max(0,t-h)),B=P(Math.min(1,t+h)),d=B.map((v,i)=>v-A[i]),l=Math.hypot(...d);F.push([P(t),d.map(v=>v/l)]);}let e=[.3,0,1];const N=F.map(([,d])=>{const k=e[0]*d[0]+e[1]*d[1]+e[2]*d[2];e=e.map((v,i)=>v-k*d[i]);const l=Math.hypot(...e);return e=e.map(v=>v/l);});
    grid(m,n,(u,v)=>{const j=Math.round(v*n),[p,d]=F[j],a=N[j],b=[d[1]*a[2]-d[2]*a[1],d[2]*a[0]-d[0]*a[2],d[0]*a[1]-d[1]*a[0]],q=u*2*pi,r=rad(v)*(1-rib*Math.abs(Math.sin(q*2))**6);return[p.map((w,i)=>w+r*(Math.cos(q)*a[i]+Math.sin(q)*b[i])),c];});};
  // The neck: a plain core with a thin raised seam under each petal, and five broad leaves between the seams. A leaf has a faint
  // ridge, spreads at the top to a blunt point, and its thick end is a slanting facet that the petals rest on.
  const core=y=>line([[3.6,.355],[3.9,.36],[4.15,.375],[4.3,.39]],y);
  grid(80,8,(u,v)=>{const y=3.6+v*.68;return[polar(u*2*pi,core(y),y),.75];});
  for(let k=0;k<5;k++)grid(6,10,(u,v)=>{const y=3.6+v*.64,q=(u-.5)*2;return[polar(k*pi*.4,core(y)+.022*Math.sqrt(1-q*q*.99),y,q*.016),.55];});
  for(let k=0;k<5;k++){const a0=(k+.5)*pi*.4,W=33.2*pi/180,top=q=>{const a=Math.abs(q);return{y:4.24-.13*a**4.5-.012*a,r:.67-.235*a**1.7};},leaf=(q,v)=>{const a=Math.abs(q),T=top(q),y=3.64+(T.y-3.64)*v,c=line([[0,.375],[.2,.383],[.45,.412],[.65,.455],[.82,.53],[1,.67]],v),s=line([[0,.375],[.5,.39],[.8,.41],[1,.435]],v),e=a**1.7;return polar(a0+q*W,c+(s-c)*e-.02*v*(1-v)*a*(1-a),y);};
    const q=u=>{const t=u*2-1;return Math.sign(t)*(1-(1-Math.abs(t))**1.5);};
    grid(32,24,(u,v)=>[leaf(q(u),v),.1+.35*sm(.8,1,v)*(1-.4*Math.abs(q(u)))]);
    grid(32,1,(u,v)=>{const a=Math.abs(q(u)),T=top(q(u));return[polar(a0+q(u)*W,T.r-.055*v,T.y+.1*v*(1-.55*a**3)),.12];});
    grid(32,3,(u,v)=>{const a=Math.abs(q(u)),T=top(q(u));return[polar(a0+q(u)*W,(T.r-.055)*(1-v)+.3*v,T.y+.1*(1-.55*a**3)),.6];});
    for(const s of[-1,1])grid(1,16,(u,v)=>{const p=leaf(s,v),f=1-.14*u;return[[p[0]*f,p[1],p[2]*f],.6];},s>0);}
  // The floor of the cup, and the wall where neighbouring petals meet.
  grid(40,1,(u,v)=>[polar(u*2*pi,.42*(1-v)+.01,4.625+.012*v),.85]);
  grid(60,4,(u,v)=>{const c=Math.abs(Math.sin((u*2*pi-pi*.2)*2.5));return[polar(u*2*pi,.37+.05*c+.03*v,4.22+v*.42),.7];});
  // The ring of beads on its band.
  grid(64,6,(u,v)=>[polar(u*2*pi,line([[0,.5],[.2,.43],[.35,.39],[.85,.39],[1,.355]],v),3.515+v*.165),.35]);
  for(let i=0;i<20;i++)ball((i+.5)*pi*.1,.43,3.592,.061,.05,0,14);
  // Lotus leaves: each upper leaf is a pad with two round lobes and a cusp between, over a riser that follows it; below it one broad
  // scoop over the foot. Joints stand under every petal and half-way between.
  const ring=(n,nv,f)=>grid(n*10,nv,(u,v)=>{const t=u*10,i=Math.min(9,Math.floor(t)),q=(t-i)*2-1;const[r,y,c]=f(Math.abs(q),v);return[polar(u*2*pi,r,y),c];});
  const pad=a=>3.315+(a<.5?.05:.105)*(Math.abs(a-.5)*2)**2.4,joint=a=>Math.exp(-(((1-a)/.08)**2)),cusp=a=>Math.exp(-((a/.12)**2));
  ring(28,12,(a,v)=>{const y0=3.535,y1=pad(a),y=y0+(y1-y0)*v,f=(y0-y)/.22,r=.475+.195*Math.sin(Math.min(1,f)*pi*.5)**.85,inside=sm(1,.84,v)*sm(1,.88,a)*sm(0,.07,a+Math.max(0,.75-v)*.3);return[r*(1-.085*joint(a))-.012*inside,y,.3*joint(a)+.05];});
  ring(28,3,(a,v)=>{const y=pad(a)-.068*v,f=(3.535-pad(a))/.22,r=.475+.195*Math.sin(Math.min(1,f)*pi*.5)**.85;return[r*(1-.085*joint(a))+.012*v-.01*cusp(a)*v,y,.35+.2*v];});
  const scoop=a=>3.165+.055*a**3;
  ring(20,6,(a,v)=>{const y0=pad(a)-.06,y=y0+(scoop(a)-y0)*v;return[.655+(.085)*v**1.3-.02*joint(a),y,.1+.3*(1-v)];});
  ring(20,2,(a,v)=>{const y1=3.07;return[.74+.006*v-.02*joint(a),scoop(a)+(y1-scoop(a))*v,.3];});
  // Five stamens, one in each gap: a ribbed stalk bends out from the floor to the inner side of its round head. Above each, a curl.
  for(let k=0;k<5;k++){const a=(k+.5)*pi*.4,A=[[.1,4.6],[.17,5.02],[.38,5.27],[.72,5.24]],P=t=>{const u=1-t,w=[u*u*u,3*u*u*t,3*u*t*t,t*t*t];return polar(a+(1-t)*.5,A.reduce((s,p,i)=>s+p[0]*w[i],0),A.reduce((s,p,i)=>s+p[1]*w[i],0));};
    tube(P,20,16,t=>.052-.026*t,.55,.28);ball(a,.822,5.211,.13,.45,0,26);
    // The curl faces outwards; its end runs in behind the petal beside it (which one is read from four of the five gaps).
    const side=k===0?-1:1,S=t=>{const w=Math.max(0,t-.22)/.78,q=.9-w*9.6,R=.1-.072*w,e=Math.max(0,.22-t)/.22,x=Math.cos(q)*R+e*.14,y=Math.sin(q)*R+e*.02;return polar(a,.64-.1*e-.03*w,6.2+y,side*x);};
    tube(S,64,12,t=>.05-.016*Math.max(0,t-.3),.35);const e=S(1),r=Math.hypot(e[0],e[2]);ball(Math.atan2(e[0],e[2]),r,e[1],.036,.3,0,10);}
  return{pos,col,ix};
};
