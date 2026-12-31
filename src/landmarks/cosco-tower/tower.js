// The two towers: the high block with its stepped crown and gabled roof, the crescent of the low block.
// Heights were read off photographs whose cameras were solved from the plan; see the working note.
window.buildCoscoTowers=(K,M)=>{
  const {far,front,flatTop,block,bar,emit,rect}=K,{curtain,strip,fin,louvre,panel,deck,dark,rail,pale,vent}=M;
  const BASE=43.1,H=3.4,y=k=>BASE+k*H;
  const cx=-33.58,cz=-9.43,X0=-58.76,X1=-8.4,ZN=-25.47,ZS=6.61,BOW=1.62;
  const arcN=x=>ZN-BOW*(1-((x-cx)/25.18)**2),arcS=x=>ZS+BOW*(1-((x-cx)/25.18)**2);
  const N=[],S=[],n=far?10:20;for(let i=0;i<=n;i++){const a=X1+(X0-X1)*i/n,b=X0+(X1-X0)*i/n;N.push([a,arcN(a)]);S.push([b,arcS(b)]);}
  const bayX=15.8,bayZ=9.75;       // half the width of the smooth bays

  // Spandrel of a corner bay: two pale metal strips between three dark fins, below the floor line at `top`.
  function bands(F,w,u0,u1,top,out=.2){
    F.quad(w,strip,u0,u1,top-1.7,top,.03);
    for(const d of far?[0,.85,1.7]:[0,.85,1.7])F.box(w,fin,u0,u1,top-d-.1,top-d+.03,.0,out,far?"lru":"lr");
  }
  function plants(F,w,mid,half,row,list){ // storey of plant rooms: brown louvres here and there in the glass
    for(const [a,b,low] of list)F.box(w,vent,mid-half+a*2*half,mid-half+b*2*half,y(row)+.05,y(row+1)-(low?1.6:.12),0,.06,"");
  }
  const fronts=[
    {F:front(N,{round:true,start:.6}),half:bayX,upper:7.6},{F:front(S,{round:true,start:.6}),half:bayX,upper:7.6},
    {F:front([[X1,ZS],[X1,ZN]],{start:.55}),half:bayZ,upper:4.4},{F:front([[X0,ZN],[X0,ZS]],{start:.55}),half:bayZ,upper:4.4}];
  const TOP=y(45.5),SHOULDER=y(37);
  fronts.forEach(({F,half,upper},side)=>{
    const m=F.L/2,a=m-half,b=m+half,foot=side===0?31.5:side===1?30.4:side===2?41.6:24.8;
    F.quad("tower",curtain,a,b,foot,TOP);
    F.quad("tower",curtain,0,a,foot,SHOULDER);F.quad("tower",curtain,b,F.L,foot,SHOULDER);
    for(let k=Math.ceil((foot-BASE)/H);k<=45;k++){
      if(k<=45)F.box("tower",fin,a,b,y(k)-.07,y(k)+.05,0,.07,"lr"+(far?"u":""));
      if(k>=0&&k<=37){bands(F,"tower",0,a,y(k));bands(F,"tower",b,F.L,y(k));}
    }
    F.box("tower",fin,a,b,TOP-.12,TOP+.1,-.25,.09,"");
    for(let k=39;k<=43;k++){bands(F,"tower",a,a+upper,y(k),.14);bands(F,"tower",b-upper,b,y(k),.14);}
    for(const [p,q] of [[a,a+upper],[b-upper,b]])F.box("tower",fin,p,q,y(44)-.85,y(44)-.75,0,.08,"lr");
    plants(F,"tower",m,half,14,half>12?[[.05,.13],[.29,.375],[.42,.49,1],[.535,.61,1],[.655,.74],[.875,.96]]:[]);
    if(half<12)for(const u of [3.7,9.4,15,20.7,26.6])F.box("tower",vent,u,u+3.4,y(14)+.08,y(15)-.1,0,.06);
    for(const u of [.9,F.L-4.1])if(half>12)F.box("tower",vent,u,u+3.2,y(14)+.08,y(15)-1.75,0,.06);
    // rail of the window-cleaning cradle
    const w=.8,g=y(43.6),e=y(37);
    for(const s of [-w,w])F.box("tower",rail,m+s-.06,m+s+.06,g,TOP,.05,.2,"");
    F.box("tower",rail,m-w,m+w,g-.1,g+.1,.05,.24);F.box("tower",rail,m-.13,m+.13,e,g,.05,.26);F.box("tower",rail,m-.8,m+.8,e-1.2,e,.03,.2);
    // the screen seen from behind, and its ends above the shoulders
    F.box("tower",panel,a,b,SHOULDER,TOP-.02,-.5,-.35,"fulr");
    for(const [u,f] of [[a,0],[b,1]]){const q=(d,v)=>F.p(u,v,d),r=[q(-3.2,SHOULDER),q(0,SHOULDER),q(0,TOP),q(-3.2,TOP)],t=[[3,SHOULDER],[6.2,SHOULDER],[6.2,TOP],[3,TOP]];emit("tower",curtain,f?[r[1],r[0],r[3],r[2]]:r,f?[t[1],t[0],t[3],t[2]]:t);}
  });

  // ---- crown: terraces on the shoulders, the inner wall with banded corners, slabs of glass beside the bays
  const plan=[...N.map(p=>p),...S.map(p=>p)];flatTop("crown",deck,plan,SHOULDER);
  const r0=X0+2.6,r1=X1-2.6,q0=ZN+2.0,q1=ZS-2.0,RING=200.9;
  const inner=[front([[r1,q0],[r0,q0]],{start:.2}),front([[r0,q1],[r1,q1]],{start:.2}),front([[r1,q1],[r1,q0]],{start:.3}),front([[r0,q0],[r0,q1]],{start:.3})];
  inner.forEach((F,side)=>{
    const long=side<2,gap=long?3.4:0,m=F.L/2;
    for(const [a,b] of gap?[[0,m-gap],[m+gap,F.L]]:[[0,F.L]]){F.quad("crown",curtain,a,b,SHOULDER,RING);F.box("crown",panel,a,b,196.6,RING,-.5,0,"fu"+(a<.1?"l":"")+(b>F.L-.1?"r":""));}
    if(gap)F.quad("crown",dark,m-gap,m+gap,SHOULDER,198,-.6);
    F.box("crown",fin,0,m-gap,RING-.1,RING+.05,-.3,.1);F.box("crown",fin,m+gap,F.L,RING-.1,RING+.05,-.3,.1);
    const reach=long?bayX+3.8:bayZ+1.2;
    for(const [a,b] of [[0,m-reach],[m+reach,F.L]]){
      for(let k=38;k<=44;k++)bands(F,"crown",a,b,y(k),.12);
      F.box("crown",strip,a,b,197.2,198.6,0,.1);F.box("crown",rail,a<1?.05:b-1.25,a<1?1.25:b-.05,197.1,198.7,.1,.2);
    }
    const lip=long?1.35:1.1;                             // the glass beside the bay, a step in front
    for(const [a,b] of [[m-reach,m-(long?bayX:bayZ)+.02],[m+(long?bayX:bayZ)-.02,m+reach]]){
      F.box("crown",curtain,a,b,SHOULDER,y(43.9),0,lip,"tu");F.box("crown",deck,a,b,y(43.9)-.05,y(43.9),0,lip,"flru");
      for(let k=38;k<=43;k++)F.box("crown",fin,a,b,y(k)-.07,y(k)+.05,lip,lip+.07,"lr");
    }
  });
  flatTop("crown",deck,rect(r0,r1,q0,q1),196.6);
  for(const [F,z,s] of [[0,arcN,1],[1,arcS,-1]])for(const e of [-1,1])flatTop("crown",pale,[[cx+e*.9,z(cx)+s*.4],[cx+e*bayX,z(cx+bayX)+s*.4],[cx+e*bayX,F?q1:q0],[cx+e*.9,F?q1:q0]],196.2);

  // ---- the roof: eight-sided, four gables, four sloping quarters laid in three steps, open ribs round the edge
  const APEX=220.9,A=.545,B=.648,GX=18.3,GZ=12.3,WX=13,WZ=6,EAVE=APEX-A*GZ-B*WX,FLOOR=196.6;
  const roofY=(x,z)=>APEX-A*Math.abs(z)-B*Math.abs(x),at=(x,z,d=0)=>[cx+x,roofY(x,z)-d,cz+z];
  const {tan,tanEdge,wall}=M;
  const slab=(q,t,lift)=>{ // a sheet of the slope with its thickness; q in plan from the middle of the roof
    const up=q.map(([x,z])=>at(x,z,-lift)),lo=q.map(([x,z])=>at(x,z,t)),uv=q.map(([x,z])=>[x,z]);
    const s=q.reduce((v,a,i)=>{const b=q[(i+1)%q.length];return v+a[0]*b[1]-b[0]*a[1];},0)>0;const o=a=>s?[...a].reverse():a;
    emit("roof",tan,o(up),o(uv));emit("roof",tanEdge,o(lo).reverse(),o(uv).reverse());
    q.forEach((a,i)=>{const j=(i+1)%q.length,e=[up[i],lo[i],lo[j],up[j]];emit("roof",tanEdge,s?e:e.reverse());});
  };
  const SX=13.4,SZ=8.7;
  for(const sx of [-1,1])for(const sz of [-1,1]){
    if(sx>0)for(const [a,b] of [[0,2.8],[3.1,5.7],[6,SZ]])slab([[0,sz*a],[SX,sz*a],[SX,sz*b],[0,sz*b]],.35,a>5?0:a>2?.3:.6);
    else for(const [a,b] of [[0,4.3],[4.6,8.8],[9.1,SX]])slab([[-a,0],[-b,0],[-b,sz*SZ],[-a,sz*SZ]],.35,a>8?0:a>2?.3:.6);
    // rakes of the gables, the ring beam at the inner edge, posts and eaves of the cut corners
    const R=(a,b,t=.7,h=.7)=>bar("roof",tan,a,b,t,h);
    R(at(0,sz*GZ,.35),at(sx*WX,sz*GZ,.35));R(at(sx*GX,0,.35),at(sx*GX,sz*WZ,.35));R(at(sx*WX,sz*GZ,.35),at(sx*GX,sz*WZ,.35));
    R(at(0,sz*SZ,.3),at(sx*SX,sz*SZ,.3),.5,.5);R(at(sx*SX,0,.3),at(sx*SX,sz*SZ,.3),.5,.5);R(at(sx*SX,sz*SZ,.3),at(sx*(WX+GX)/2,sz*(WZ+GZ)/2,.3),.5,.5);
    for(let i=0;i<8;i++){const x=.8+i*1.62;R(at(sx*x,sz*(SZ+.2),.3),at(sx*Math.min(x,WX),sz*GZ,.3),.42,.5);}
    for(let i=0;i<4;i++){const z=.8+i*1.55;R(at(sx*(SX+.2),sz*z,.3),at(sx*GX,sz*Math.min(z,WZ),.3),.42,.5);}
    for(const [x,z] of [[WX,GZ],[GX,WZ],[(WX+GX)/2,(WZ+GZ)/2]])block("roof",tan,cx+sx*x-.38,cx+sx*x+.38,FLOOR,roofY(x,z)-.5,cz+sz*z-.38,cz+sz*z+.38,"tu");
    for(let v=RING-2;v<EAVE-.8;v+=1.05)for(const [p,q] of [[[WX,GZ],[(WX+GX)/2,(WZ+GZ)/2]],[[(WX+GX)/2,(WZ+GZ)/2],[GX,WZ]]])bar("roof",tan,[cx+sx*p[0],v,cz+sz*p[1]],[cx+sx*q[0],v,cz+sz*q[1]],.3,.45);
  }
  for(const [F,w,g] of [[front([[cx-WX,cz+GZ-.7],[cx+WX,cz+GZ-.7]]),WX,A*GZ],[front([[cx+WX,cz-GZ+.7],[cx-WX,cz-GZ+.7]]),WX,A*GZ]])F.poly("roof",wall,[[.4,FLOOR],[2*w-.4,FLOOR],[2*w-.4,EAVE-.7],[w,APEX-g-.75],[.4,EAVE-.7]]);
  for(const F of [front([[cx+GX-.7,cz+WZ],[cx+GX-.7,cz-WZ]]),front([[cx-GX+.7,cz-WZ],[cx-GX+.7,cz+WZ]])]){F.poly("roof",wall,[[.4,FLOOR],[2*WZ-.4,FLOOR],[2*WZ-.4,EAVE-.7],[WZ,APEX-B*GX-.75],[.4,EAVE-.7]]);}
  block("roof",dark,cx-SX+.6,cx+SX-.6,FLOOR,206.6,cz-SZ+.6,cz+SZ-.6,"u"); // the plant house under the roof
  block("roof",rail,cx-.05,cx+.05,APEX-.2,224.4,cz-.05,cz+.05,"u");

  // ---- low block: one curved sheet of glass to the square, straight at the back, banded ends
  const crescent=[[49.24,-18.26],[44.76,-15.29],[41.8,-12.83],[39.08,-10.23],[36.61,-7.5],[34.31,-4.49],[31.66,-.88],[29.61,2.26],[27.81,5.55],[26.34,8.95],[25.02,12.51],[23.93,16.12],[22.9,20.75],[22.33,25.57],[22.05,30.3],[22.22,35.13],[22.87,40.23],[24.01,45.21],[25.55,50.18]];
  const back=[[25.55,50.18],[32.85,53.8],[36.4,43.3],[38.15,43.9],[48.2,15],[55.3,-5.5],[55.9,-7.3],[54.16,-8.09],[57.26,-16.59],[49.24,-18.26]];
  const C=front(crescent,{round:true,start:.4}),D=front(back,{start:.4}),LT=y(20),LF=24.6,L=C.L,END=8.6;
  C.quad("low",curtain,0,L,12.6,LT);D.quad("low",curtain,0,D.L,LF,LT);
  for(let k=-8;k<=20;k++){
    if(k<20)C.box("low",fin,k>-6?END:0,L-(k>-6?END:0),y(k)-.07,y(k)+.05,0,.07,"lr"+(far?"u":""));
    if(k>-6){bands(C,"low",0,END,y(k));bands(C,"low",L-END,L,y(k));bands(D,"low",0,D.L,y(k));}
    if(k>13){bands(C,"low",END,END+7.4,y(k),.14);if(k>15)bands(C,"low",L-END-7.4,L-END,y(k),.14);}
  }
  C.box("low",fin,0,L,LT-.1,LT+.12,-.4,.12);D.box("low",fin,0,D.L,LT-.1,LT+.12,-.4,.12);
  C.quad("low",panel,0,L,LT-2.4,LT,-.4);
  flatTop("low",deck,[...crescent,...back.slice(1,-1)],LT-1.2);
  // two curved screens on the roof with a gap for the cradle between them
  const mid=L*.47;
  for(const [a,b] of [[7,mid-4.2],[mid+4.2,L-9]]){
    C.quad("low",strip,a,b,LT-1.2,115,-2.6);C.box("low",pale,a,b,115,116,-3.1,-2.4);C.box("low",panel,a,b,LT-1.2,115,-3.4,-3.1,"fulr");
    for(let u=a+.6;u<b-1.4;u+=2.0)C.box("low",vent,u,u+1.35,112.6,114.4,-2.6,-2.55);
    for(const u of [a,b]){const p=C.p(u,LT-1.2,-2.6),q=C.p(u,LT-1.2,-9.5),s=[p,[...q],[q[0],115,q[2]],[p[0],115,p[2]]],v=[[0,0],[7,0],[7,4],[0,4]];emit("low",strip,s,v);emit("low",strip,[...s].reverse(),[...v].reverse());}
  }
  {const p=[C.p(mid-4,LT,-6.5),C.p(mid+5,LT,-6.5)],e=[[p[0][0]+9,p[0][2]+4.5],[p[1][0]+9,p[1][2]+4.5]];K.prism("low",wall,[[p[0][0],p[0][2]],[p[1][0],p[1][2]],e[1],e[0]].map(v=>v),LT-1.2,115.6,deck);}
  const g=y(18.6),e0=y(13.6);for(const s of [-.8,.8])C.box("low",rail,mid+s-.06,mid+s+.06,g,LT+.3,.05,.2);C.box("low",rail,mid-.8,mid+.8,g-.1,g+.1,.05,.24);C.box("low",rail,mid-.13,mid+.13,e0,g,.05,.26);C.box("low",rail,mid-.8,mid+.8,e0-1.2,e0,.03,.2);
  // roof lights along the straight back
  for(let i=0;i<13;i++){const t=(i+.5)/13,x=39.6+t*(54-39.6)-3.0,z=38.5+t*(-3.5-38.5);block("low",pale,x-.7,x+.7,LT-1.2,LT-.35,z-.45,z+.45,"u");}
  return {crescent,C,front:fronts[0].F,arcN,arcS,y,X0,X1,ZN,ZS,cx,cz};
};
