// West of the teaching wing: the drum of the Jockey Club Amphitheatre under its three-cornered roof, the raised terrace and the
// great stairs with their lattice gates. Outlines and levels: official 3D model; stairs and gates: photograph of 2022-11.
(()=>{
  const S=window.HKAPA=window.HKAPA||{};
  // Rim of the drum: x, z, height of the eave there.
  const rim=[[-22.5,-25.9,10.7],[-29.7,-23.4,10.6],[-37.3,-21.7,10.1],[-41.7,-20.5,9.7],[-45.9,-17.3,9.1],[-48.6,-14.7,8.5],[-50.8,-11.6,8.2],[-52.4,-8.1,7.9],[-53.4,-4.3,7.7],[-53.6,-.5,7.7],[-53.2,3.5,7.8],[-52.1,7.2,8],[-50.3,10.5,8.4],[-48,13.5,8.8],[-45,16.1,9.2],[-41.4,18.2,9.7],[-37.8,19.9,10.1],[-33.9,20.5,10.4],[-26.8,22.7,10.6],[-22.5,24,10.7]];
  // The roof is curved one way only: height by x.
  const bow=[[-59.4,6.1],[-58,6.8],[-52,9.4],[-46,11.5],[-42,12.3],[-37,12.9],[-34,13.2],[-29.5,12.9],[-26,12.5],[-22.5,12],[-19.8,11.2]];
  const over=x=>{for(let i=1;i<bow.length;i++)if(x<=bow[i][0]){const[a,b]=[bow[i-1],bow[i]];return a[1]+(b[1]-a[1])*(x-a[0])/(b[0]-a[0]);}return 11.2;};
  // Its two long edges run from the point at x -59.4 to the corners at x -22.5.
  const edge=(x,s)=>x<-22.5?-.9+(s<0?-28.1:28.1)*(x+59.4)/36.9:s<0?-25.3:23.5;
  const wave=[[-89.2,-28.1],[-86.8,-26.5],[-82.1,-24.7],[-80.3,-23.2],[-78.5,-18.8],[-77,-17.5],[-73.6,-16.1],[-71.9,-14.6],[-70.6,-12],[-68.5,-7],[-65.3,-10.3],[-65,-13],[-63.8,-14.7],[-62,-15.1],[-60.2,-15.8],[-60.2,-18.4],[-59.5,-20.6],[-58,-22.8],[-55.6,-24.3],[-50.8,-24.6],[-45.2,-30.2]];
  const line=[[-85.6,-11.6],[-80.4,-5.7]],south=[[-65.7,8.8],[-63.1,11]],low=[[-60.4,13.7],[-60.8,16.6],[-60.9,18],[-44.9,33.9]];
  S.garden=K=>{S.gates=[];
    const{G:{garden:g},m,wall,sheet,bar,quad,block,box,far}=K,C=m.plain,Y=3.6;
    // Terrace and its walls.
    const deck=[[-95.7,-21.6],[-85.6,-11.6],[-85.5,-9],[-83.1,-6.9],[-80.4,-5.7],[-80.4,-1.3],[-77.7,-1.3],[-69.9,6.8],[-69.8,8.8],[-65.7,8.8],[-63.1,11],[-65.4,11.1],[-63.2,13.4],[-60.4,13.7],[-60.8,16.6],[-60.9,18],[-44.9,33.9],[-44.7,32.2],[-40.1,27.6],[-38.5,29.2],[-38.7,19.3],[-24,19.3],[-19.9,23.4],[-19.9,-25.4],[-24,-21],[-36.1,-22.5],[-38,-24.6],[-42.2,-20.7],[-45.2,-30.2],...[...wave].reverse().slice(1)];
    sheet(g,m.terrace,deck,Y);
    const p=[...deck].reverse();let s=0;deck.forEach(([x,z],i)=>{const[u,w]=deck[(i+1)%deck.length];s+=x*w-z*u;});const o=s<0?deck:p;o.forEach((a,i)=>wall(g,C,a,o[(i+1)%o.length],0,Y));
    const rail=(pts,h)=>pts.slice(1).forEach((b,i)=>{const a=pts[i];bar(g,C,[a[0],(Y+h)/2,a[1]],[b[0],(Y+h)/2,b[1]],.34,h-Y);});
    rail(wave,4.9);rail([[-95.7,-21.6],[-85.6,-11.6]],4.9);rail([[-80.4,-5.7],[-80.4,-1.3],[-77.7,-1.3],[-69.9,6.8],[-69.8,8.8]],4.5);rail([[-80.4,-5.7],[-65.7,8.8],[-63.1,11]],4.5);rail(low,4.8);

    // A flight from the foot (left end, right end, seen going up) to the top, `n` risers.
    const flight=([ax,az],[bx,bz],[dx,dz],run,y0,y1,n,tread=m.step)=>{for(let i=0;i<n;i++){const y=y0+(y1-y0)*(i+1)/n,q=i*run/n,e=run/n,P=(x,z,k)=>[x+dx*k,z+dz*k];const a=P(ax,az,q),b=P(bx,bz,q),c=P(bx,bz,q+e),d=P(ax,az,q+e),y_=y-(y1-y0)/n;
      quad(g,m.step,[a[0],y_,a[1]],[b[0],y_,b[1]],[b[0],y,b[1]],[a[0],y,a[1]]);const t=i===n-1&&y1===Y?y-.03:y;quad(g,tread,[a[0],t,a[1]],[b[0],t,b[1]],[c[0],t,c[1]],[d[0],t,d[1]]);}};
    const r2=Math.SQRT1_2;
    // North-west, 8.85 m wide between solid flanks: 13 risers, a landing, 7 more, 0.155 m each. Read off the photograph of
    // 2022-11, which puts the foot 1.4 m nearer the gate than the official model does.
    const up=([x,z],u)=>[x+u*r2,z+u*r2],N=[-95.2,-33.7],O=[-101.46,-27.44];
    flight(up(N,1.93),up(O,1.93),[r2,r2],3.67,.45,2.47,13,m.slate);sheet(g,m.slate,[up(N,5.5),up(O,5.5),up(O,6.4),up(N,6.4)],2.47);flight(up(N,6.3),up(O,6.3),[r2,r2],1.95,2.47,Y,7,m.slate);
    const cheek=(a,b,y0,y1,t=.28)=>{const l=Math.hypot(b[0]-a[0],b[1]-a[1]),n=[-(b[1]-a[1])/l*t,(b[0]-a[0])/l*t],v=(p,k,y)=>[p[0]+n[0]*k,y,p[1]+n[1]*k];
      for(const k of[1,-1]){const q=[v(a,k,0),v(b,k,0),v(b,k,y1),v(a,k,y0)];quad(g,C,...(k>0?q:q.reverse()));}quad(g,C,v(a,1,y0),v(b,1,y1),v(b,-1,y1),v(a,-1,y0));quad(g,C,v(a,-1,0),v(a,1,0),v(a,1,y0),v(a,-1,y0));quad(g,C,v(b,1,0),v(b,-1,0),v(b,-1,y1),v(b,1,y1));};
    cheek(up([-95.4,-33.9],6.3),up([-95.4,-33.9],9.4),3.5,4.75);cheek(up([-101.66,-27.24],1.6),up([-101.66,-27.24],9.5),1.43,4.75);
    block(g,C,[[-94.25,-32.75],[-92.55,-34.45],[-89.1,-31],[-90.8,-29.3]],0,3.55,{deck:3.55,roof:C,skip:[[-93.4,-33.6]]});   // north flank, with its panel of glass blocks
    wall(g,C,[-92.55,-34.45],[-94.25,-32.75],0,3.55,[[.1,1.55,1.15,3.3,"n"]]);
    // South: from the corner of Gloucester Road, 14 risers, a landing at 2.2, 9 more.
    flight([-36.1,40.6],[-30,34.5],[-r2,-r2],4.4,.1,2.2,14);sheet(g,m.pave,[[-39.2,37.4],[-33.2,31.3],[-37.8,29.9],[-42.4,34.5]],2.2);flight([-42.4,34.5],[-37.8,29.9],[-r2,-r2],3.3,2.2,Y,9);
    cheek([-36,41.85],[-44.9,32.95],1.3,4.8,.62);
    sheet(g,m.pave,[[-33.2,31.3],[-34,30.5],[-19.8,30.5],[-19.8,23.2],[-24,19.3],[-38.6,19.3],[-37.8,29.9]],2.1);block(g,C,[[-30,34.5],[-27.2,31.8],[-19.8,31.5],[-19.8,30.5],[-34,30.5]],0,3.3,{deck:3.3,roof:C});
    // Two short flights down to the lower garden.
    cheek([-82.9,-1.5],[-82.9,-8],2.9,4.9);cheek([-70.3,11.1],[-64.6,11.1],2.9,4.8);flight([-85.5,-3.5],[-83.2,-1.3],[0,-1],5.5,1.7,Y,12);flight([-70.8,11.2],[-68.6,13.5],[1,0],5.4,1.7,Y,12);
    // Gates at the head of the stairs: four leaves, slats in a V, 2 m high (photograph of 2022-11, measured).
    const gate=(a,b,y,n,h)=>{const L=Math.hypot(b[0]-a[0],b[1]-a[1]),r=[(b[0]-a[0])/L,(b[1]-a[1])/L],at=(u,v)=>[a[0]+r[0]*u,y+v,a[1]+r[1]*u],w=L/n;
      for(let i=0;i<=n;i++)bar(g,m.lattice,at(w*i,0),at(w*i,h),i%n?.08:.2,i%n?.08:.2);for(const v of[.08,h-.04])bar(g,m.lattice,at(0,v),at(L,v),.07,.08);
      for(let i=0;i<n;i++){const c=w*(i+.5),H=w/2,k=far?.42:.19;bar(g,m.lattice,at(c,0),at(c,h),.05,.05);for(let v=-H;v<h+H;v+=k)for(const s of[-1,1])for(const t of[0,1]){const lo=t*h/2,hi=lo+h/2,p=[0,v],q=[H,t?v-H:v+H];   // the slats make a diamond in every leaf
        const cut=(p,q)=>{const f=(a,b,V)=>[a[0]+(b[0]-a[0])*(V-a[1])/(b[1]-a[1]),V];let A=p,B=q;if(Math.min(A[1],B[1])>hi||Math.max(A[1],B[1])<lo)return null;if(A[1]<lo)A=f(p,q,lo);if(B[1]<lo)B=f(p,q,lo);if(A[1]>hi)A=f(p,q,hi);if(B[1]>hi)B=f(p,q,hi);return[A,B];},e=cut(p,q);if(e)bar(g,m.lattice,at(c+s*e[0][0],e[0][1]),at(c+s*e[1][0],e[1][1]),.03,.05);}}};
    gate([-89.4,-27.9],[-95.6,-21.7],Y,4,2);

    // Drum and roof.
    // Curtain wall of green-tinted glass from the terrace to a concrete band that follows the eave, drawn as one even curve through the
    // points of `rim`; behind the point of the roof pale panels with a recessed door at each end (official model, west and south elevations).
    const F=m.grid,n=far?1:4,eave=[];rim.forEach((b,i)=>{if(!i)return;const a=rim[i-1],o=rim[i-2]??a,d=rim[i+1]??b;for(let k=i>1?1:0;k<=n;k++){const t=k/n;eave.push([0,1,2].map(j=>.5*(2*a[j]+(b[j]-o[j])*t+(2*o[j]-5*a[j]+4*b[j]-d[j])*t*t+(3*a[j]-o[j]-3*b[j]+d[j])*t*t*t)));}});
    const inner=eave.map(([x,z,y])=>{const dx=x+22,dz=z+.9,l=Math.hypot(dx,dz);return[x-dx/l*.45,z-dz/l*.45,y-1.15];});
    eave.slice(1).forEach((b,i)=>{const a=eave[i],c=inner[i],d=inner[i+1],mid=Math.abs((a[1]+b[1])/2+.9),solid=mid<8;
      quad(g,F,[a[0],a[2]-1.15,a[1]],[b[0],b[2]-1.15,b[1]],[b[0],b[2]-.12,b[1]],[a[0],a[2]-.12,a[1]]);quad(g,m.grey,[a[0],c[2],a[1]],[c[0],c[2],c[1]],[d[0],d[2],d[1]],[b[0],d[2],b[1]]);
      quad(g,m.frame,[c[0],a[2]-.12,c[1]],[d[0],b[2]-.12,d[1]],[d[0],b[2],d[1]],[c[0],a[2],c[1]]);quad(g,F,[a[0],a[2]-.12,a[1]],[b[0],b[2]-.12,b[1]],[d[0],b[2]-.12,d[1]],[c[0],a[2]-.12,c[1]]);
      const open=!far&&solid&&mid>6.6,y0=open?6.5:1.9;if(open)(S.gates??=[]).push([c,d]);
      quad(g,solid?m.panel:m.curtain,[c[0],y0,c[1]],[d[0],y0,d[1]],[d[0],d[2],d[1]],[c[0],c[2],c[1]]);
      if(!far){const at=(y,o)=>[c,d].map(p=>[p[0]-(p[0]+22)/60*o*-1,y,p[1]-(p[1]+.9)/60*o*-1]),post=(k,w,t)=>{const[p]=at(0,.06);bar(g,k,[p[0],y0,p[2]],[p[0],c[2],p[2]],w,t);};
        if(solid)post(m.seam,.025,.05);else{post(m.frame,.07,.07);for(const y of[Y+.15,6.4]){const[p,q]=at(y,.05);bar(g,m.frame,p,q,.06,y<5?.3:.06);}}}
      // The white skirt between the eave and the roof's long edge: up to the nearest point of that edge.
      const top=([x,z])=>{const q=z<-.9?-1:1,k=28.1*q/36.9,t=Math.min(-22.5,Math.max(-59.4,(x+k*(z+.9-k*59.4))/(1+k*k)));return[t,over(t)-.25,-.9+k*(t+59.4)];},u=top(a),v=top(b);
      const out=q=>Math.abs(q[1])>Math.abs(edge(q[0],q[1]));if(out(a)||out(b))quad(g,m.band,[a[0],a[2],a[1]],[b[0],b[2],b[1]],v,u);});
    wall(g,C,[-19.8,-25.5],[-22.5,-25.9],1.9,10.7,[]);wall(g,C,[-22.5,24],[-19.8,23.5],1.9,10.7,[]);
    const sky=[-41.2,-26.1],half=x=>Math.min(14.9,4.6+(x+41.2)*.845);   // glazed trapezium, bars 1.5 m apart
    for(let i=1;i<bow.length;i++){const[a,b]=[bow[i-1],bow[i]],n=Math.ceil((b[0]-a[0])/1.5);for(let j=0;j<n;j++){const x0=a[0]+(b[0]-a[0])*j/n,x1=a[0]+(b[0]-a[0])*(j+1)/n,y0=over(x0),y1=over(x1),z=(x,s)=>edge(Math.min(x,x<-22.49?-22.5:x),s),c=(x0+x1)/2,lit=c>sky[0]&&c<sky[1];
      const e0=x0>=-22.5?[-25.3,23.5]:[edge(x0,-1),edge(x0,1)],e1=x1>-22.5?[-25.3,23.5]:[edge(x1,-1),edge(x1,1)],strip=(k,p0,q0,p1,q1)=>{quad(g,k,[x0,y0,q0],[x1,y1,q1],[x1,y1,p1],[x0,y0,p0]);};
      if(lit){const h0=half(x0),h1=half(x1);strip(m.sheet,e0[0],-h0-.9,e1[0],-h1-.9);strip(m.sky,-h0-.9,h0-.9,-h1-.9,h1-.9);strip(m.sheet,h0-.9,e0[1],h1-.9,e1[1]);bar(g,m.white,[x0,y0+.05,-h0-.9],[x0,y0+.05,h0-.9],.16,.16);}
      else strip(m.sheet,e0[0],e0[1],e1[0],e1[1]);
      quad(g,m.grey,[x0,y0-.25,e0[0]],[x1,y1-.25,e1[0]],[x1,y1-.25,e1[1]],[x0,y0-.25,e0[1]]);
      for(const s of[0,1])bar(g,m.white,[x0,y0-.12,e0[s]],[x1,y1-.12,e1[s]],.3,.4);}}
    for(let z=-16;z<15;z+=1.5)for(let i=0;i<10;i++){const x0=sky[0]+1.51*i,x1=x0+1.51;if(Math.abs(z+.9)<half(x0))bar(g,m.white,[x0,over(x0)+.05,z],[x1,over(x1)+.05,z],.12,.12);}
    // The point hangs free: two deep white edges run back from it to the drum, and a shallow pier stands on the drum's wall (official model; no photograph shows it).
    for(const s of[-1,1]){const P=(x,y,i)=>[x,y,-.9+s*Math.max(0,28.1*(x+59.4)/36.9-i)],k=[-59.35,-58,-56.5,-55,-53.6],low=x=>5.7+.9*(x+59.35)/5.75;for(let i=1;i<5;i++)for(const[a,b]of[[k[i-1],k[i]]])for(const q of[[P(a,over(a)-.2,-.16),P(b,over(b)-.2,-.16),P(b,low(b),-.16),P(a,low(a),-.16)],[P(a,over(a)-.26,1),P(b,over(b)-.26,1),P(b,low(b),1),P(a,low(a),1)],[P(a,low(a),-.16),P(b,low(b),-.16),P(b,low(b),1),P(a,low(a),1)]]){quad(g,m.white,...q);quad(g,m.white,...[...q].reverse());}}
    box(g,m.white,-59.33,5.92,-.9,.2,.44,.36);
    box(g,m.panel,-53.4,4.95,-.9,.6,2.7,2.6);

    // Beside it a shallow well crossed by concrete fins, and the planting inside the winding wall.
    sheet(g,m.step,[[-42.2,-20.7],[-38,-24.6],[-37.9,-22.4],[-38.7,-32.4],[-43,-28.9]].filter((_,i)=>i!==2),2.6);for(let i=0;i<5;i++)bar(g,C,[-42.3-.13*i,3.1,-23.6-1.55*i],[-38.2-.13*i,3.1,-25.4-1.55*i],.5,.9);
    sheet(g,m.soil,[[-45.3,-41],[-44.6,-41.3],[-41.5,-40.3],[-38.8,-42.3],[-38.3,-44],[-39.3,-45.6],[-41.3,-46.7],[-45.5,-47.4],[-49,-46.9],[-51,-45.4],[-51,-40.5]],.3);
    // North: a short bridge from the terrace to a round stair, and the low wall that winds from it.
    block(g,C,[[-42.2,-20.7],[-41.95,-21],[-44.45,-42.3],[-46.7,-42.3],[-45.35,-30.1]],3.1,3.63,{deck:3.63,roof:C,under:m.grey});for(const[p,q]of[[[-42.05,-21],[-44.5,-42]],[[-45.25,-30.1],[-46.55,-42]]])bar(g,C,[p[0],4.1,p[1]],[q[0],4.1,q[1]],.35,1.3);
    const ring=(x,z,r,a0,a1,y0,y1)=>{const n=far?10:18;for(let i=0;i<n;i++){const A=a0+(a1-a0)*i/n,B=a0+(a1-a0)*(i+1)/n,p=q=>[x+r*Math.cos(q),z+r*Math.sin(q)],[c,d]=[p(A),p(B)];bar(g,C,[c[0],(y0+y1)/2,c[1]],[d[0],(y0+y1)/2,d[1]],.3,y1-y0);}};
    ring(-48.1,-42.2,3.4,-.2,5.4,0,4.9);for(let i=0;i<19;i++){const a=.3+i*.27,y=3.6-i*.19;box(g,m.step,-48.1+2.2*Math.cos(a),y/2,-42.2+2.2*Math.sin(a),1.9,y,.62,-a);}
    const snake=[[-75.6,-42.9],[-71.3,-43.1],[-65,-44.8],[-63.5,-44.6],[-61,-43],[-59.6,-42.9],[-53.5,-45.2],[-49,-46.8],[-45.5,-47.3],[-41.2,-46.6],[-39.2,-45.5],[-38.2,-44],[-38.6,-42.3],[-40.5,-40.6],[-44.3,-41.5]];
    snake.slice(1).forEach((b,i)=>{const a=snake[i];bar(g,C,[a[0],1.45,a[1]],[b[0],1.45,b[1]],.4,2.9);});
  };
  S.views={
    street:{target:[12,15,30],theta:-.55,phi:1.5,distance:95,fieldOfView:52},
    entrance:{target:[-7.5,4.2,38.5],theta:-.5,phi:1.67,distance:25,fieldOfView:58},
    garden:{target:[-48,8,-4],theta:-1.9,phi:1.2,distance:80,fieldOfView:50},
    annex:{target:[72,25,-45],theta:2.55,phi:1.5,distance:95,fieldOfView:50},
    roof:{target:[10,15,0],theta:-.5,phi:.75,span:150,frameWidth:215},
    hall:{target:[8.18,4.75,-.43],theta:-.0853,phi:1.44,distance:18,fieldOfView:56},
    night:{target:[6,14,34],theta:-.6,phi:1.5,distance:88,fieldOfView:52,lightScale:[.3,.12,.12],exposure:1.15}
  };
})();
