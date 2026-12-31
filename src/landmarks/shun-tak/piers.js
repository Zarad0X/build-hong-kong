// The inner pier with the terminal and the helicopter deck, the outer pier with its tower, and the bridges.
(window.SHUN_TAK=window.SHUN_TAK||{}).piers=K=>{
  const {T,hk,far,pi,m,B,post,bar,quad,tri,prism,sign,emit,body,sea,viewer,D}=K,n=far?14:28;
  const disc=new T.CylinderGeometry(1,1,1,n);disc.rotateX(pi/2);
  // A round window on a wall facing `turn` (0: +z), its frame a little proud.
  const port=(x,y,z,r,turn=0,k=m.porthole)=>{const s=Math.sin(turn),c=Math.cos(turn);emit(body,m.portRim,disc,x+s*.04,y,z+c*.04,r+.1,r+.1,.16,turn);emit(body,k,disc,x+s*.12,y,z+c*.12,r,r,.14,turn);};
  // Deck on piles: a slab with a coping, beams, piles in rows and dark timber along the edge. Nothing solid under it.
  const piled=(poly,y,rows,step,edge=1)=>{
    prism(m.coping,poly,y-1.25,y,{cap:m.deck});
    const inside=(x,z)=>{let c=false;poly.forEach(([a,b],i)=>{const[u,v]=poly[(i+1)%poly.length];if((b>z)!==(v>z)&&x<(u-a)*(z-b)/(v-b)+a)c=!c;});return c;};
    const xs=poly.map(p=>p[0]),lo=Math.min(...xs),hi=Math.max(...xs);
    for(let x=lo+2.4;x<hi-1;x+=step){const at=rows.filter(z=>inside(x,z));for(const z of at){post(m.pile,x,-7,y-.8,z,.42,.42,far?6:12);post(m.wet,x,-7,D.sea+.7,z,.46,.46,far?6:12);}if(at.length>1)B(m.wet,x-.35,x+.35,y-1.9,y-1.2,Math.min(...at),Math.max(...at));}
    // Under the coping the concrete is black with weed, and rust runs out of it.
    // Walked so that the faces look outward, whichever way the outline was drawn.
    const turn=poly.reduce((t,[a,b],i)=>{const[u,v]=poly[(i+1)%poly.length];return t+a*v-u*b;},0),ring=turn>0?[...poly].reverse():poly;
    ring.forEach(([a,b],i)=>{const[u,v]=ring[(i+1)%ring.length],l=Math.hypot(u-a,v-b),ox=-(v-b)/l*.07,oz=(u-a)/l*.07,q=(t,o)=>[a+(u-a)*t+ox*o,b+(v-b)*t+oz*o],p=q(0,1),e=q(1,1);quad(m.wet,[p[0],y-1.26,p[1]],[e[0],y-1.26,e[1]],[e[0],y-.62,e[1]],[p[0],y-.62,p[1]]);
      if(!far)for(let j=0;j<l/.8;j++){const t=((j*61+i*29)%113)/113,w=.12+((j*23)%13)/28,h=.07+((j*11)%7)/34,o=j%4?1.75:2.3,c=q(t,o),d=q(Math.min(1,t+w/l),o);if(t*l+w<l)tri(j%4?m.wet:m.rustRun,[c[0],y-.02,c[1]],[(c[0]+d[0])/2,y-.02-h,(c[1]+d[1])/2],[d[0],y-.02,d[1]]);}
      if(!far)for(let j=0;j<l/1.1;j++){const t=((j*47+i*13)%97)/97,w=(.12+((j*31)%10)/22)*(j%3?1:.4),g=.5+((j*17)%9)/12,o=j%3?1.35:2,c=q(t,o),d=q(Math.min(1,t+w/l),o);quad(j%3?m.wet:m.rustRun,[c[0]*.65+d[0]*.35,y-.1-g,c[1]*.65+d[1]*.35],[c[0]*.4+d[0]*.6,y-.1-g*.9,c[1]*.4+d[1]*.6],[d[0],y-.12,d[1]],[c[0],y-.12,c[1]]);}});
    if(edge)poly.forEach(([a,b],i)=>{const[u,v]=poly[(i+1)%poly.length],l=Math.hypot(u-a,v-b),q=Math.max(1,Math.round(l/(far?2.6:1.05))),r=Math.atan2(b-v,u-a),ox=-(v-b)/l*.22,oz=(u-a)/l*.22,s=inside((a+u)/2+ox,(b+v)/2+oz)?-1:1;
      for(let j=0;j<q;j++){if(!far&&Math.floor(j/7)%3===1&&j%3)continue;const t=(j+.5)/q,h=j%3?3.7:4.1;K.box(body,j%7<5?m.timber:m.fender,a+(u-a)*t+ox*s,y-h/2-.35+(j%5?0:.3),b+(v-b)*t+oz*s,.36,h,.34,r);}
      for(const w of[y-.45,y-2.2])bar(m.timber,[a+ox*s*1.7,w,b+oz*s*1.7],[u+ox*s*1.7,w,v+oz*s*1.7],.24);});
  };
  const railing=(pts,y,k=m.rail,h=1.1)=>{for(let i=1;i<pts.length;i++){const[a,b]=pts[i-1],[u,v]=pts[i],l=Math.hypot(u-a,v-b),q=Math.max(1,Math.round(l/(far?4.5:1.8)));bar(k,[a,y+h,b],[u,y+h,v],.07);bar(k,[a,y+h*.55,b],[u,y+h*.55,v],.045);for(let j=0;j<=q;j++){const t=j/q;B(k,a+(u-a)*t-.035,a+(u-a)*t+.035,y,y+h,b+(v-b)*t-.035,b+(v-b)*t+.035);}}};

  // ======== Inner pier ========
  const y0=.35,oct=(x0,x1,z0,z1,cx,cz)=>[[x0+cx,z0],[x1-cx,z0],[x1,z0+cz],[x1,z1-cz],[x1-cx,z1],[x0+cx,z1],[x0,z1-cz],[x0,z0+cz]];
  const inner=oct(-110,120,-112.3,-73.6,14,11);piled(inner,y0,[-110.5,-103,-94,-85,-76],7.6);
  railing([inner[7],inner[0]],y0);railing([inner[1],inner[2],inner[3],inner[4]],y0);railing([inner[5],inner[6],inner[7]],y0);
  const E=83.5,Wx=-73.3,N=-114.8,So=-70.8;
  // Hall on the deck: blue round columns, glass and brick rooms set back.
  for(let x=-66;x<=77;x+=8.4)for(const z of[-111,-99.5,-86,-74.8])post(m.blue,x,y0,5.5,z,.52);
  B(m.glassDark,-60,72,y0,5.5,-104.5,-81);B(m.pierWhite,-60.2,72.2,4.4,5.5,-104.7,-80.8);for(const[a,b]of[[-52,-40],[-12,2],[26,38],[58,66]]){B(m.brick,a,b,y0,3.2,-80.9,-78.6);B(m.brick,a,b,y0,3.2,-107.4,-104.6);}
  for(let x=-56;x<72;x+=far?16:8)for(const z of[-77.5,-108])B(m.lamp,x-.7,x+.7,5.34,5.42,z-.1,z+.1);
  B(m.concrete,Wx+4.2,E-4.2,5.45,6.7,N+3.8,So-3.8);
  // Lower brick storey, set back.
  B(m.brick,Wx+4.4,E-4.4,6.7,10.2,N+4,So-4);
  const groups=(list,r,y,gap,put)=>{const sum=list.reduce((a,b)=>a+b,0)+(list.length-1)*gap,q=[];let v=-(sum-1)/2;for(const c of list){for(let i=0;i<c;i++)q.push(v+i);v+=c+gap;}q.forEach(t=>put(t,r,y));};
  const mid=(N+So)/2;
  for(const e of[-1,1]){const x=e>0?E-4.4:Wx+4.4;groups([4,8,4],.46,8.55,1.6,(t,r,y)=>port(x,y,mid+t*1.78,r,e*pi/2));}
  for(const[z,turn]of[[So-4,0],[N+4,pi]])for(let x=-66;x<=76;x+=11.2)for(let j=0;j<4;j++)port(x+j*1.8,8.55,z,.46,turn);
  // Upper storey, wider: white bands, brick between them at both ends, big sheet-clad boxes at the four corners.
  B(m.pierWhite,Wx+.6,E-.6,10.3,12,N+.8,So-.8);B(m.pierWhite,Wx+.6,E-.6,15.9,17.28,N+.8,So-.8);B(m.brick,Wx+1.7,E-1.7,11.9,16,N+1.2,So-1.2);
  B(m.concrete,Wx+2.5,E-2.5,10,10.4,N+2.4,So-2.4);
  for(const e of[-1,1]){const x=e>0?E-1.7:Wx+1.7;groups([5,8,5],.47,14.1,1.6,(t,r,y)=>port(x,y,mid+t*1.86,r,e*pi/2));}
  const chest=(a,b,z,s)=>{const z1=z,z2=z+s*.75;prism(m.sheet,[[a,z1],[b,z1],[b,z2],[a,z2]],10.6,17.7);quad(m.sheet,[a,9.7,z1+s*.9],[b,9.7,z1+s*.9],[b,10.6,z1],[a,10.6,z1]);B(m.pierGrey,a+.02,b-.02,9.7,10.3,z1+s*.9,z1+s*2.4);};
  chest(54.6,E,So,-1);chest(Wx,-44.4,So,-1);chest(54.6,E,N,1);chest(Wx,-44.4,N,1);
  // Between the bridges: sheets with a dark strip, on the harbour side the row of large round windows.
  B(m.sheet,-24.8,35.6,10.5,17.55,So-1,So-.6);B(m.glassDark,-24.4,35.2,12.2,15.6,So-.62,So-.5);B(m.sheet,-44.4,33.2,10.5,17.5,N+.5,N+.9);
  for(const x of[13.5,8.6,3.1,-2.7,-8.4,-31.3,-36.9])port(x,14,N+.48,1.95,pi,m.dark);port(-65.5,14,N-.03,1.95,pi,m.dark);
  B(m.roof,Wx+.6,E-.6,17.35,17.45,N+.9,So-.9);
  // Terrace rail and the set-back grey storey.
  for(const e of[-1,1]){const x=e>0?E-.8:Wx+.8;railing([[x,N+1],[x,So-1]],17.45,m.pierWhite,1.15);}
  const west=[[1.1,-79.8],[-37.7,-79.8],[-37.7,-76.4],[-41.5,-72.4],[-50,-72.4],[-50.8,-73.7],[-69.8,-73.7],[-69.8,-111.8],[-50.9,-111.8],[-49.4,-113],[-41.3,-112.9],[-37.6,-109],[-37.7,-105.6],[1.1,-105.5]],east=[[47.9,-105.5],[47.9,-109.1],[51.8,-112.9],[60.3,-112.9],[61.2,-111.6],[80,-111.7],[80,-73.7],[61.2,-73.6],[60,-72.5],[51.8,-72.5],[47.9,-76.4],[47.9,-79.7],[9.6,-79.7],[9.5,-105.5]];
  const inset=(poly,cx,cz,f)=>poly.map(([x,z])=>[cx+(x-cx)*f,cz+(z-cz)*f]);
  for(const[poly,cx]of[[west,-35],[east,45]]){prism(m.pierGrey,inset(poly,cx,-92.7,.975),17.4,20.4);prism(m.pierWhite,poly,20.4,23.9,{cap:m.roof});railing([...poly,poly[0]],23.9,m.blue,1);}
  for(const[x,turn]of[[80-.9,pi/2],[-69.8+.9,-pi/2]]){groups([3,6,2,5],.36,18.6,1.6,(t,r,y)=>port(x,y,mid+t*1.7,r,turn));if(x<0)port(x-.9,22.2,mid,.95,turn,m.steel);}
  for(const e of[1,-1])for(let j=0;j<5;j++){const x=e>0?79.15:-68.95,z=-105+j*6.2;B(m.pierWhite,x-.06,x+.06,17.45,19.7,z-.9,z+.9);}
  // The dark box of the helicopter terminal, blank here: it carries an operator's sign.
  // To the south a board slung between white columns, grey plant and open air under it; to the north one black pier
  // comes down to the bridge.
  for(const[a,b,s]of[[N-.6,N+3.2,-1],[So-3.2,So+.4,1]]){B(m.black,31.6,57.8,22.8,28.4,a,b);const z=s>0?b-1.3:a+1.3;for(let x=33;x<57.5;x+=6)post(m.pierWhite,x,17.4,22.9,z,.42);for(const[x,w,h]of[[35.5,4,4.4],[45,3,3.6],[51,4.4,4.9]])B(m.pierGrey,x,x+w,17.4,17.4+h,s>0?a-.6:b-2,s>0?a+1.2:b+.6);}
  B(m.black,54.8,57.8,17.4,28.4,N-.7,N+3.3);
  // Two flagpoles at the west end of the roof.
  for(const z of[-98.5,-93]){post(m.steel,-68.4,23.9,30.4,z,.1,.07,6);quad(m.flag,[-68.3,29,z],[-68.3,29,z-1.5],[-68.3,30.1,z-1.6],[-68.3,30.2,z]);}
  // Helicopter deck on white columns and a steel truss.
  const hy=31.5,hx0=-28.5,hx1=87.3,hz0=-111,hz1=-75.4;
  for(let j=0;j<=10;j++){const x=hx0+3.4+j*10.25;for(const z of[-107,-79.2]){post(m.pierWhite,x,x>1.2&&x<9.4?17.4:23.9,29.5,z,.46);}}
  for(const z of[-97.7,-88.5])post(m.pierWhite,hx0+105.9,23.9,29.5,z,.46);
  const lat=(a,b,k=m.truss,w=.2)=>{const l=Math.hypot(b[0]-a[0],b[1]-a[1]),q=Math.round(l/(far?4.4:2.9)),P=(t,y)=>[a[0]+(b[0]-a[0])*t,y,a[1]+(b[1]-a[1])*t];bar(k,P(0,29.6),P(1,29.6),w);bar(k,P(0,31),P(1,31),w);for(let j=0;j<q;j++){bar(k,P(j/q,j%2?31:29.6),P((j+1)/q,j%2?29.6:31),w*.7);}};
  for(const z of[hz0+.4,-107,-79.2,hz1-.4])lat([hx0,z],[hx1,z]);for(let j=0;j<=10;j++){const x=hx0+3.4+j*10.25;lat([x,hz0],[x,hz1]);}lat([hx0+.2,hz0],[hx0+.2,hz1]);lat([hx1-.2,hz0],[hx1-.2,hz1]);if(!far)for(const z of[-97.6,-88.6])lat([hx0,z],[hx1,z]);
  for(const[a,b,c,d]of[[hx0,7.2,hz0,hz1],[51.6,hx1,hz0,hz1],[7.2,51.6,hz0,-98.6],[7.2,51.6,-87.6,hz1]])B(m.padGreen,a,b,31.2,hy,c,d);
  for(const[a,b,c,d]of[[hx0,7.2,hz0,hz1],[51.6,hx1,hz0,hz1],[7.2,51.6,hz0,-98.6],[7.2,51.6,-87.6,hz1]])B(m.shade,a+.05,b-.05,31.02,31.21,c+.05,d-.05);B(m.shade,7.2,51.6,29.25,29.45,-98.6,-87.6);B(m.pierGrey,13,43,29.7,30.7,-91.2,-88.6);B(m.steel,15,42,30.2,30.4,-97.6,-92);for(let j=0;j<(far?8:22);j++){const x=15.4+j*(far?3.6:1.24);B(m.shade,x,x+.5,30.4,30.52,-97.5,-92.1);}
  // Safety net round the deck, raised outward.
  {const u=2.1,c=(x,z,s)=>[x,s?hy+.35:hy-.15,z],A=[[hx0,hz0],[hx1,hz0],[hx1,hz1],[hx0,hz1]],O=[[hx0-u,hz0-u],[hx1+u,hz0-u],[hx1+u,hz1+u],[hx0-u,hz1+u]];
    A.forEach((p,i)=>{const q=A[(i+1)%4],r=O[(i+1)%4],s=O[i];quad(m.mesh,c(...p),c(...q),c(...r,1),c(...s,1));bar(m.truss,c(...s,1),c(...r,1),.1);const l=Math.hypot(q[0]-p[0],q[1]-p[1]),k=Math.round(l/(far?4.4:2.2));for(let j=0;j<=k;j++){const t=j/k,f=(a,b)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t];bar(m.truss,c(...f(p,q)),c(...f(s,r),1),.12);}});}
  for(const x of[-10.4,69.5]){
    const L=17.1,t=hk.canvas(1024,1024,(c,w)=>{
      c.fillStyle="#54755f";c.fillRect(0,0,w,w);for(let i=0;i<260;i++){c.fillStyle=`rgba(${i%2?"30,50,38":"150,170,150"},.05)`;c.fillRect((i*197)%w,(i*331)%w,60+(i*53)%240,20+(i*31)%90);}
      c.strokeStyle="#e6e9e0";c.lineWidth=w*.02;c.strokeRect(w*.02,w*.02,w*.96,w*.96);
      c.lineWidth=w*.028;c.strokeStyle="#d9cf8e";c.beginPath();c.arc(w/2,w/2,w*.135,0,2*pi);c.stroke();
      c.fillStyle="#f0f2ea";c.font=`bold ${w*.1}px Arial,sans-serif`;c.textAlign="center";c.textBaseline="middle";c.fillText("H",w/2,w/2+w*.006);
    }),o=new T.Mesh(new T.PlaneGeometry(2*L+.6,2*L+.6).rotateX(-pi/2),new T.MeshStandardMaterial({map:t,roughness:.95}));o.position.set(x,hy+.06,-93.2);body.add(o);
  }
  // Plant on the roof under the deck, and stairs of open steel on the harbour side.
  for(const[a,b,c,d,h]of[[60,68,-104,-97,4.6],[68,76.5,-88,-80.5,4.2],[57.6,62.4,-84.4,-79,5.6],[-8,-1,-101,-90,4],[-24,-15,-98,-86,3.2],[16,30,-101,-86,4.4],[44,50,-100,-84,3.8]])B(m.pierGrey,a,b,23.9,23.9+h,c,d);
  {const a=77,b=82.6,p=N+.3,q=N+2.9;for(const x of[a,b])for(const z of[p,q])B(m.frameWhite,x-.12,x+.12,17.4,32,z-.12,z+.12);
    for(let j=0;j<8;j++){const v=17.4+j*1.76,e=j%2,z=e?q-.7:p+.7;bar(m.frameWhite,[e?b-.8:a+.8,v,z],[e?a+.8:b-.8,v+1.76,z],1.1,.2);for(const h of[.5,1.05])B(m.frameWhite,a,b,v+h,v+h+.07,p-.05,p+.02);bar(m.frameWhite,[a,v,p],[b,v+1.76,p],.09);for(const x of[a,b])B(m.frameWhite,x-.04,x+.04,v+1,v+1.07,p,q);B(m.frameWhite,e?a:b-1.1,e?a+1.1:b,v+1.62,v+1.78,p,q);}}
  // Glazed lattice roofs over the west hall.
  for(const[cx,rx,rz,cz]of[[-49.5,7,11,-92],[-39,6.5,8,-93]]){const q=[[-rx+3,-rz],[rx-3,-rz],[rx,-rz+3],[rx,rz-3],[rx-3,rz],[-rx+3,rz],[-rx,rz-3],[-rx,-rz+3]].map(([x,z])=>[cx+x,cz+z]);prism(m.pierGrey,q,23.9,25.2);prism(m.glassDark,inset(q,cx,cz,.94),25.2,25.7);
    for(let v=-rz+1;v<rz;v+=far?3:1.5)B(m.truss,cx-rx+1,cx+rx-1,25.72,25.84,cz+v-.05,cz+v+.05);}
  // Both ends: wavy lattice canopy, plant, tanks, floodlight masts.
  for(const e of[-1,1]){
    // Two waves across the pier, a lattice of white tube under a clear skin.
    const X=v=>e>0?E+v:Wx-v,q=far?10:20,h=t=>5+.5*Math.sin(t*4*pi-.6),zz=t=>-104+21*t,u=[1,5,9,13];
    for(let j=0;j<q;j++){const a=j/q,b=(j+1)/q;quad(m.mesh,[X(1),h(a),zz(a)],[X(1),h(b),zz(b)],[X(13),h(b),zz(b)],[X(13),h(a),zz(a)]);
      for(const v of u){bar(m.frameWhite,[X(v),h(a),zz(a)],[X(v),h(b),zz(b)],.13);bar(m.frameWhite,[X(v),h(a)-.75,zz(a)],[X(v),h(b)-.75,zz(b)],.1);if(!far)bar(m.frameWhite,[X(v),h(a)-(j%2?.75:0),zz(a)],[X(v),h(b)-(j%2?0:.75),zz(b)],.08);}
      if(!far)for(let i=1;i<4;i++)bar(m.frameWhite,[X(u[i-1]),h(a)-(j%2?.75:0),zz(a)],[X(u[i]),h(a)-(j%2?0:.75),zz(a)],.08);}
    for(const v of[1,13])for(const t of[.02,.34,.66,.98])B(m.frameWhite,X(v)-.09,X(v)+.09,y0,h(t)-.7,zz(t)-.09,zz(t)+.09);
    const M=e>0?[[106,-77.5],[107,-109]]:[[-97,-77.5],[-98,-109]];for(const[x,z]of M){post(m.white,x,y0,12.6,z,.2,.13,far?6:12);B(m.steel,x-.9,x+.9,12.5,12.62,z-.1,z+.1);for(const[u,v]of[[-.8,-.3],[.8,-.3],[-.8,.3],[.8,.3]])B(m.lamp,x+u-.28,x+u+.28,12.2,12.5,z+v-.2,z+v+.2);}
  }
  for(const[a,b]of[[-87,-75.5],[-109.9,-98.2]]){B(m.brickDark,-92.1,-80.7,y0,3.1,a,b);B(m.unit,-92.3,-80.5,3.1,3.25,a-.2,b+.2);}
  for(const[a,b,c,d,h,k]of[[98,102,-98,-92,2,m.brickDark],[104,107,-90,-86,1.6,m.brickDark],[90,94,-81,-78,2.2,m.unit],[108,111,-101,-97,1.7,m.unit],[95,97,-108,-104,2.1,m.unit],[-104,-101,-95,-90,2,m.unit],[-99,-96,-99,-96,1.7,m.blue],[-106,-104,-100,-97,1.5,m.brickDark]]){B(k,a,b,y0,y0+h,c,d);(K.units=K.units||[]).push([a,b,y0,y0+h,c,d]);}
  for(const[x,z]of[[97,-86],[101,-104],[-95,-92.7]]){post(m.white,x,y0,1.8,z,.5);post(m.white,x,1.8,2.4,z,.9,.35);}
  // Boarding gear along the berths: open yellow frames under a shallow arch of brown translucent sheet, and hoists of
  // yellow portals with blue guides, higher than the boats' decks.
  const gangway=(x0,x1,z,y,s)=>{const w=1.4,q=Math.round((x1-x0)/(far?3:1.2)),k=far?4:8,top=y+2.75,arc=t=>[top+.55*(1-t*t),z+t*(w+.15)];B(m.deck,x0,x1,y,y+.25,z-w,z+w);
    for(const e of[-w,w]){B(m.yellow,x0,x1,top-.1,top+.06,z+e-.07,z+e+.07);B(m.yellow,x0,x1,y+.25,y+.42,z+e-.06,z+e+.06);B(m.yellow,x0,x1,y+1.2,y+1.27,z+e-.035,z+e+.035);for(let x=x0;x<x1+.1;x+=(x1-x0)/6){B(m.yellow,x-.08,x+.08,y+.2,top,z+e-.08,z+e+.08);if(!far)bar(m.yellow,[x,top-.7,z+e],[x+.6,top-.05,z+e],.07);}}
    for(let j=0;j<=q;j++){const x=x0+(x1-x0)*j/q;let p;for(let i=0;i<=(far?2:k);i++){const[h,v]=arc(2*i/(far?2:k)-1),c=[x,h-.05,v];if(p)bar(m.yellow,p,c,.07);p=c;}}
    for(let i=0;i<k;i++){const[u,v]=arc(2*i/k-1),[r,t]=arc(2*(i+1)/k-1);quad(m.gangRoof,[x0,u,v],[x1,u,v],[x1,r,t],[x0,r,t]);}};
  const portal=(x,z,y,s,h=7)=>{const back=z-s*2.4;for(const e of[-1.7,1.7]){B(m.yellow,x+e-.17,x+e+.17,y,y+h,z-.17,z+.17);bar(m.yellow,[x+e,y+h*.62,z],[x+e,y+.2,back],.18);bar(m.yellow,[x+e,y+h*.3,z],[x+e,y+h*.3,z-s*1.55],.12);}
    B(m.yellow,x-1.95,x+1.95,y+h-.35,y+h+.05,z-.2,z+.2);B(m.yellow,x-1.7,x+1.7,y+h*.42,y+h*.42+.2,z-.12,z+.12);for(const e of[-.62,.62]){post(m.blue,x+e,y+.2,y+h-.3,z+s*.05,.13,.13,far?6:10);if(!far){post(m.fender,x+e*1.45,y+.6,y+h-.4,z+s*.02,.05,.05,6);bar(m.yellow,[x+e*2.7,y+h-.4,z],[x+e*1.1,y+h*.45,z],.09);}}};
  const berth=[];
  for(const x of[-78,-46,-14,18,62]){gangway(x-9,x+9,-71.5,y0-.6,1);for(const v of[-6.5,6.5])portal(x+v,-73.3,y0,1);}
  for(const x of[86,8,-30,-78]){gangway(x-9,x+9,-114.3,y0-.6,-1);for(const v of[-6.5,6.5])portal(x+v,-112.6,y0,-1);}
  // Vessels: at the west end a red one (November 2026), a red and a blue one on the south side (June 2024), a white and
  // navy one at the outer pier (March 2025). Hull colours only; the operators' names and signs are left out.
  {const y=viewer?D.sea:-.2;for(const[x,z,hull,turn,seed]of[[-75,-63.7,"red",0,1],[4,-63.7,"red",0,2],[88,-63.7,"blue",0,3],[90,-160.8,"white",0,4]]){const b=window.HK_PROPS.ferry({model:"jet",hull,seed,dirt:.4},K.detail);b.position.set(x,y,z);b.rotation.y=turn;body.add(b);}}

  // ======== Bridges ========
  const bridge=(cx,za,zb,{half=7,wide=9.2,flare=3.4}={})=>{
    const s=Math.sign(zb-za),poly=(i,j=0)=>[[cx-wide+i,za+j],[cx+wide-i,za+j],[cx+half-i,za+s*flare],[cx+half-i,zb-s*flare],[cx+wide-i,zb-j],[cx-wide+i,zb-j],[cx-half+i,zb-s*flare],[cx-half+i,za+s*flare]];
    prism(m.fascia,poly(0),9.9,11.1);prism(m.fascia,poly(0),16.4,17.9,{cap:m.roof});prism(m.bridgeGlass||m.glassDark,poly(.35),11.1,16.4,{open:true});
    B(m.concreteDark,cx-half+.8,cx+half-.8,9.4,9.95,Math.min(za,zb),Math.max(za,zb));railing([[cx-half+.2,za],[cx-half+.2,zb]],17.9,m.steel,.9);railing([[cx+half-.2,za],[cx+half-.2,zb]],17.9,m.steel,.9);
    // Steel trusses stand behind the glass.
    const l=Math.abs(zb-za)-2*flare,q=2*Math.round(l/9);for(const e of[-1,1])for(let j=0;j<q;j++){const a=za+s*(flare+l*j/q),b=za+s*(flare+l*(j+1)/q),x=cx+e*(half-(far?.33:1.1));bar(m.truss,[x,j%2?16.2:11.3,a],[x,j%2?11.3:16.2,b],far?.16:.34);}
    if(!far)for(let j=0;j<l;j+=4)B(m.lamp,cx-.1,cx+.1,16.2,16.3,za+s*(flare+j),za+s*(flare+j+1.4));
  };
  bridge(-34.7,-14.4,So);bridge(45,-14.4,So);bridge(44.7,N,-170.6);

  // ======== Outer pier ========
  // Deck .9 m under the street. On the map everything here stands `lift` higher, clear of the water drawn there.
  const lift=viewer?0:1.35,Y=v=>v+lift,yd=Y(-.9),X=44.4;
  const outer=[[-104,-201.6],[111,-201.6],[118,-195],[118,-181],[108,-171.4],[66,-171.4],[64,-169.4],[25,-169.4],[23,-171.4],[-98,-171.4],[-109,-181],[-109,-196]];
  piled(outer,yd,[-199.5,-192,-184,-177,-173],7.4);
  // Harbour side: a concrete face with openings, blue fenders on black rubber.
  for(let j=0;j<20;j++){const x=109-11.4*j;if(x<-104)break;B(m.coping,x-1.7,x+1.7,yd-2.4,yd-.05,-203.2,-201.4);emit(body,m.fender,disc,x,yd-.9,-203.7,.75,.75,1.2);B(m.fenderBlue||m.blue,x-.85,x+.85,yd-2.3,yd+.15,-204.7,-204.3);if(x-9>-104)B(m.coping,x-9.4,x-2,yd-1.5,yd-.05,-201.9,-201.5);}
  const plan=[[X-3.2,-196.1],[-103.4,-196.2],[-103.4,-189],[-98.5,-184.3],[-98.6,-180.7],[-71,-180.6],[-65.6,-186.1],[-60.5,-186.1],[-55.4,-180.6],[-25.8,-180.6],[-20.2,-186],[-14.9,-186],[-9.4,-180.5],[24,-180.6],[26.4,-178],[62.4,-178],[64.9,-180.6],[96.6,-180.6],[96.6,-184.2],[101.4,-188.9],[101.4,-196],[X+3.1,-196.1]];
  prism(m.leaf,plan,Y(1.8),Y(2.8));prism(m.fascia,plan,Y(5.9),Y(8.3),{cap:m.roof});
  prism(m.white,inset(plan,0,-188.5,1).map(([x,z])=>[Math.abs(x)>90?x*.965+.8:x,z<-190?-192.2:Math.min(z-.7,-182)]),Y(2.8),Y(5.9),{open:true});
  // Lower storey: green columns, rooms and seats set back in shade.
  for(let j=0;j<9;j++)for(const x of j<5?[X+5.6+11.1*j,X-5.6-11.1*j]:[X-5.6-11.1*j]){if(j>0)for(const z of[-195.4,-183.4]){post(m.mint,x,yd,Y(1.8),z,.62);post(m.lime,x,Y(2.8),Y(5.9),z,.46);}}
  for(const x of[-50.1-11.1,-72.3,-83.4,-94.5])if(x>-100)post(m.mint,x,yd,Y(1.8),-195.4,.62);
  for(const[a,b,k]of[[-94,-74,m.white],[-66,-48,m.glassDark],[-40,-12,m.white],[-4,22,m.glassDark],[66,78,m.glassDark],[84,95,m.white]]){B(k,a,b,yd,Y(1.8),-191,-185);if(k===m.white){port(a+2.2,yd+1.6,-191,.6,pi);B(m.steel,a+4,a+5.8,yd+.05,yd+2.2,-191.08,-191);B(m.shade,b-6,b-3,yd+1,yd+2.2,-191.06,-190.98);}}
  for(let x=-90;x<96;x+=far?12:6)if(Math.abs(x-X)>12)B(m.lamp,x-.6,x+.6,Y(1.7),Y(1.78),-193.6,-193.4);
  // Gallery above: brown panels between posts, round windows in the wall behind.
  for(const[a,b]of[[-88,X-7],[X+7,84]]){const q=Math.round((b-a)/1.6);B(m.rail,a,b,Y(3.92),Y(4),-196,-195.9);for(let j=0;j<q;j++){const x=a+(b-a)*j/q;B(m.brown,x+.1,x+(b-a)/q-.06,Y(2.95),Y(3.85),-196,-195.92);B(m.rail,x,x+.07,Y(2.8),Y(3.95),-196.02,-195.9);}}
  for(const x of[74,69.6,-6,-10.4,-30,-34.4,-52,-56.4,-74,-78.4,14,18.4])port(x,Y(4.4),-192.24,1.12,pi,m.porthole);
  // Pyramids on the roof.
  for(const x of[-70,-65,-59.5,-54,20.5,26,66,71.5]){const a=2.4,z=-192.4,y=Y(8.3),t=[x,y+2,z],c=[[x-a,y,z+a],[x+a,y,z+a],[x+a,y,z-a],[x-a,y,z-a]];c.forEach((p,i)=>tri(m.glassDark,p,c[(i+1)%4],t));}
  // Waiting rooms at both ends: glass between green bands, and a green parapet stepped above.
  const lounge=e=>{const f=x=>e>0?x:-2-x,P=[[84,-196.3],[101.7,-196.3],[101.7,-188.8],[96.9,-184],[96.9,-180.3],[84,-180.3]].map(([x,z])=>[f(x),z]);
    const g=(d)=>inset(P,f(92),-188.3,d);prism(m.leaf,g(1.012),Y(1.6),Y(2.9));prism(m.leaf,g(1.012),Y(6.5),Y(8.35),{cap:m.roof});prism(m.glassGreen,g(.985),Y(2.9),Y(6.5),{open:true});for(const[x,z]of P)B(m.white,x-.2,x+.2,Y(2.9),Y(6.5),z-.2,z+.2);
    prism(m.lime,[[80,-192.5],[92.5,-192.5],[92.5,-187],[90,-182.6],[80,-182.6]].map(([x,z])=>[f(x),z]),Y(8.3),Y(10.6),{cap:m.roof});railing([[80,-192.4],[92.4,-192.4],[92.4,-187],[90,-182.7]].map(([x,z])=>[f(x),z]),Y(10.6),m.steel,1);railing(P.slice(0,5),Y(8.35),m.steel,1);
  };lounge(1);lounge(-1);
  // Four houses of the gangway hoists, round-ended, green with one round window.
  for(const x of[84.4,5.2,-40.3,-86.3]){const P=[[x-2.9,-187],[x+2.9,-187],[x+2.9,-176],[x+1.6,-174.2],[x-1.6,-174.2],[x-2.9,-176]];prism(m.lime,P,Y(1.8),Y(11.4),{cap:m.roof});port(x,Y(9.7),-174.2,.85);if(x<80)port(x,Y(9.7),-187,.85,pi);B(m.leaf,x-3.05,x+3.05,Y(6),Y(6.5),-180.5,-174);}
  for(const x of[84.4,5.2])for(const v of[-8.5,8.5])portal(x+v,-171.2,yd,1,7.6);gangway(-7,16,-169.2,yd-.6,1);gangway(73,95,-169.2,yd-.6,1);
  // ---- The tower: a glass prow to the harbour, white shafts with sloped green heads on both sides
  const at=(u,z)=>[X+u,z],prow=[[0,-199.2],[13,-186.2],[11.6,-184.8],[-11.6,-184.8],[-13,-186.2]];
  const side=(a,b,y0,y1,k=m.grille)=>{const l=Math.hypot(b[0]-a[0],b[1]-a[1]),c=Math.max(1,Math.round(l/1.84)),r=Math.max(1,Math.round((y1-y0)/1.75));quad(k,[X+a[0],y0,a[1]],[X+b[0],y0,b[1]],[X+b[0],y1,b[1]],[X+a[0],y1,a[1]],[[0,0],[c*1.86,0],[c*1.86,r*1.75],[0,r*1.75]]);};
  const g0=Y(8),g1=Y(25);
  side(prow[4],prow[0],g0,g1);side(prow[0],prow[1],g0,g1);side(prow[1],prow[2],g0,g1);side(prow[3],prow[4],g0,g1);
  // The prow comes down through the gallery, and once more, smaller, to the deck.
  side([-4.4,-194.8],[0,-199.2],Y(3.6),g0);side([0,-199.2],[4.4,-194.8],Y(3.6),g0);prism(m.shade,[at(0,-199.1),at(4.4,-194.7),at(-4.4,-194.7)],Y(3.5),Y(3.6));side([-3.8,-194.4],[0,-198.2],yd,Y(3.5));side([0,-198.2],[3.8,-194.4],yd,Y(3.5));
  prism(m.steel,prow.map(([u,z])=>at(u*1.012,z<-190?z-.15:z)),g1,g1+.35,{cap:m.roof});prism(m.dark,[[0,-198.7],[12.5,-186.2],[-12.5,-186.2]].map(p=>at(...p)),g1-.3,g1-.1);
  for(const e of[-1,1]){
    const u=e*5.7,z=-194.9;K.geo(m.lime,(()=>{const q=new T.CylinderGeometry(.75,.75,Y(27)-Y(1.8),far?12:24,1);const p=q.attributes.position;for(let i=0;i<p.count;i++)if(p.getY(i)>0)p.setY(i,p.getY(i)+p.getX(i)*e*.8);q.translate(X+u+e*.7,(Y(27)+Y(1.8))/2,z-.7);return q;})());post(m.mint,X+u+e*.7,yd,Y(1.8),z-.7,.85);
    for(const v of[7.6,20.6])B(m.white,X+u+e*.7-.55,X+u+e*.7+.55,Y(v),Y(v+.8),z-.5,z+1.1);
    // Shafts: the inner one next to the glass, the outer one beyond a green wall.
    const slope=(lo,hi,z0,z1)=>(x,q)=>Y(lo+(hi-lo)*(q-z0)/(z1-z0));
    const inner_=[[10.6,-186.2],[12.2,-187.4],[14.6,-185],[14.6,-182.2],[10.6,-182.2]].map(([a,b])=>at(e*a,b));prism(m.fin,inner_,Y(8),slope(31.6,34.2,-187.4,-182.2),{cap:m.lime});
    const out=[[14.6,-179],[17.2,-179],[18.4,-177.8],[18.4,-174],[16.4,-172],[13,-172],[12.4,-173]].map(([a,b])=>at(e*a,b));prism(m.fin,out,yd,slope(31.4,34.4,-179,-172),{cap:m.lime});
    B(m.lime,X+e*12.6,X+e*15.6,Y(8),Y(30.6),-182.6,-178.6);
    B(m.leaf,X+e*14,X+e*14.9,Y(12),Y(29),-182.5,-182.35);for(const[a,b]of[[18.41,-176.4]])B(m.leaf,X+e*a-.05,X+e*a+.05,Y(14),Y(29.5),b-.35,b+.35);
  }
  // Core and the storeys towards the bridge.
  B(m.fin,X-11,X+11,Y(8),Y(29.4),-184.8,-177.5);B(m.roof,X-10.8,X+10.8,Y(29.4),Y(29.6),-184.6,-177.2);
  for(const[a,b]of[[18.6,20.2],[23,24.4],[8,9.8]])B(m.pierWhite,X-12.4,X+12.4,Y(a),Y(b),-177,-173.6);B(m.glassDark,X-12,X+12,Y(20.2),Y(23),-177,-174.2);for(const u of[-8,0,8])post(m.leaf,X+u,Y(18),Y(18.7),-174.6,.4);
  B(m.pierWhite,X-12.4,X+12.4,Y(2.4),Y(3.6),-177,-171.8);B(m.glassDark,X-12,X+12,Y(3.6),Y(8),-177,-172.4);B(m.glassDark,X-11.4,X+11.4,yd,Y(2.4),-177,-173.4);B(m.pierWhite,X-12.4,X+12.4,Y(8),Y(8.6),-177.2,-171.8);for(const e of[-1,1]){post(m.leaf,X+e*11.3,yd,Y(8),-173.1,1.15,1.15,far?10:20);post(m.leaf,X+e*6,yd,Y(8),-172.6,.5);
    // Green plant rooms beside the shafts, behind the row of dishes.
    prism(m.leaf,[[6.6,-180.5],[12.4,-180.5],[12.4,-174.2],[8.6,-174.2],[6.6,-176.4]].map(([u,z])=>at(e*u,z)),Y(24.4),Y(30.6),{cap:m.roof});B(m.pierGrey,X+e*9.5-1.2,X+e*9.5+1.2,Y(30.6),Y(33),-179.5,-176.5);}
  B(m.shade,X-12,X+12,Y(9.8),Y(18.6),-177.4,-177);
  for(const u of[-5,-1.7,1.7,5]){const q=new T.SphereGeometry(1.25,far?10:20,far?5:10,0,2*pi,0,pi*.36);q.rotateX(pi*.42);q.translate(X+u,Y(26),-174.6);K.geo(m.dish,q);}
  // Radar and aerials on the glass roof.
  for(const[u,z]of[[-1,-192.4],[1,-192.4],[1,-190.4],[-1,-190.4]])bar(m.pierGrey,[X+u*1.1,Y(25.3),z],[X+u*.6,Y(31),z],.2);for(const v of[27.4,29.2,31])B(m.pierGrey,X-1.5,X+1.5,Y(v),Y(v+.15),-193,-189.9);
  post(m.dish,X,Y(31.1),Y(32.4),-191.4,.4);B(m.dish,X-3.2,X+3.2,Y(32.4),Y(32.85),-191.65,-191.2);B(m.edge,X-3.3,X-1.8,Y(32.42),Y(32.83),-191.68,-191.18);
  for(const[u,z,r]of[[-2,-190.4,.85],[1.9,-191.8,.85],[2,-189.8,.6]])emit(body,m.dish,disc,X+u,Y(28.6),z,r,r,.5,u>0?1.1:-1.1);
  for(let j=0;j<(far?6:14);j++){const e=j%2?1:-1,u=e*(7+((j*37)%38)/10),z=-184+((j*53)%62)/10;post(m.steel,X+u,Y(29.4),Y(35.4+(j*7)%3),z,.045,.03,5);}
  // East end of the deck: plant, yard rails, floodlight, and the Marine Department's board.
  for(const[a,b,c,d,h,k]of[[104,108,-192,-187,2.4,m.unitGreen],[103.4,106,-180,-177,2.2,m.unitGreen],[109,111,-197,-195,2.2,m.unit],[111.5,113.5,-192,-190,2.4,m.unit],[107,109,-184,-182,1.7,m.unit],[-106,-103,-191,-187,2,m.leaf],[-104,-102,-197,-194.6,2,m.unit]]){B(k,a,b,yd,yd+h,c,d);(K.units=K.units||[]).push([a,b,yd,yd+h,c,d]);}
  for(const[x,z]of[[108,-186],[112,-184]]){post(m.white,x,yd,yd+2.2,z,.5);post(m.white,x,yd+2.2,yd+2.9,z,1,.4);}
  railing([[102,-200.8],[111,-200.8],[117.2,-194.6],[117.2,-181.4],[107.6,-172.2],[98,-172.2]],yd,m.steel,1.1);railing([[-100,-200.8],[-103.6,-200.8],[-108.3,-195.6],[-108.3,-181.4],[-97.6,-172.2]],yd,m.steel,1.1);
  for(const z of[-196,-187,-180]){for(const v of[1.6,2.4])bar(m.steel,[102.5,yd+v,z],[115.5,yd+v,z],.07);for(const x of[102.5,109,115.5])B(m.steel,x-.04,x+.04,yd,yd+2.44,z-.04,z+.04);}
  {const x=115.4,z=-186;for(const e of[-2,2])B(m.fender,x-.1,x+.1,yd,yd+3.2,z+e-.1,z+e+.1);B(m.orange,x-.06,x+.06,yd+2.4,yd+6.2,z-3,z+3);
    sign(5.8,3.6,[x+.09,yd+4.3,z],pi/2,(c,w,h)=>{c.fillStyle="#5a2d12";c.textAlign="center";c.textBaseline="middle";const t=["Except with the permission of","the Director of Marine, no","vessel shall enter the Hong Kong","Macau Ferry Terminal","除已取得海事處處長","批准之船隻外，其他船隻","均不准駛進港澳碼頭內。"];t.forEach((s,i)=>{c.font=`${i<4?600:600} ${h*(i<4?.088:.1)}px ${i<4?"Arial":"\"PingFang TC\",\"Noto Sans TC\""},sans-serif`;const y=i<4?.09+.115*i:.62+.115*(i-4);c.fillText(s,w/2,h*y,w*.94);});c.textAlign="right";c.font=`600 ${h*.055}px Arial,sans-serif`;c.fillText("Director of Marine",w*.95,h*.525);},{px:90});}
  // Harbour, in the viewer only.
  if(viewer){const k=m.water;
    // It dissolves on its three open sides.
    k.transparent=true;k.alphaMap=hk.canvas(256,256,(c,w)=>{const g=c.createImageData(w,w);for(let y=0;y<w;y++)for(let x=0;x<w;x++){const e=Math.min(x,w-1-x,y)/w,t=Math.min(1,e/.16),a=255*t*t*(3-2*t);g.data.set([a,a,a,255],(y*w+x)*4);}c.putImageData(g,0,0);});
    K.waterSkin=k;const q=new T.PlaneGeometry(420,300).rotateX(-pi/2),o=new T.Mesh(q,k);o.position.set(-4,D.sea,-167.2);sea.add(o);}
};
