// The covered drive between the two buildings and the atrium above it.
// Drive: the photograph of 2019-03 (HKAPA 05) measured against the ceiling, 4.9 m, and the line of the theatre wall.
// Atrium: photographs taken inside in 2019-09 give its parts (blue space frame, tiled galleries with planting and
// double steel rails, purple and green floor, stairs with a landing, the sloping glass lobby); where each stands was not measured.
(()=>{
  const S=window.HKAPA=window.HKAPA||{},h=Math.SQRT1_2;
  S.drive=K=>{
    const{G:{atrium:g},m,bar,quad,sheet,wall,picture,on,paper,pipe}=K,C=m.concrete;
    const W=on([8,-18.4],[65,38.7]),xz=(u,d=0)=>{const p=W(u,0,d);return[p[0],p[2]];};                // the theatre wall
    // Lit cases beside the doors: three posters, two empty, six small ones in amber light.
    const box=(u0,u1,y0,y1,k,uv)=>{if(k)picture(g,k,xz(u0+.05),xz(u1-.05),y0+.05,y1-.05,.1,uv);else quad(g,m.grey,W(u0+.05,y0+.05,.1),W(u1-.05,y0+.05,.1),W(u1-.05,y1-.05,.1),W(u0+.05,y1-.05,.1));
      for(const y of[y0+.025,y1-.025])bar(g,m.frame,W(u0,y,.07),W(u1,y,.07),.14,.05);for(const u of[u0+.025,u1-.025])K.beam(g,m.frame,W(u,y0,.07),W(u,y1,.07),.05,.14);};
    const lit=paper(5,"box"),amber=paper(4,"amber");
    for(const[i,u]of[74.95,73.55,72.15].entries())box(u,u+1,.45,2.05,lit,[i/3,0,(i+1)/3,1]);for(const u of[70.65,69.25])box(u,u+1,.45,2.05);for(let i=0;i<6;i++)box(51.9+1.35*i,52.95+1.35*i,.35,1.9,amber,[i/6,0,(i+1)/6,1]);
    // Stage door recess at the street end, a pair of dark doors on a low step.
    for(const[a,b]of[[78.4,79.5],[79.55,80.55]]){quad(g,m.door,W(a,.14,-.44),W(b,.14,-.44),W(b,2.1,-.44),W(a,2.1,-.44));K.beam(g,m.steel,W(b-.12,.95,-.42),W(b-.12,1.2,-.42),.03);}bar(g,m.step,W(78.4,.06,-.1),W(80.6,.06,-.1),.8,.14);
    // Box office lobby: a lit room behind a wide opening, glass doors at its right, a rail for the queue.
    const q=[xz(60.75,-.02),xz(68.65,-.02),xz(68.65,-3.6),xz(60.75,-3.6)];sheet(g,m.warm,q,2.4,true);sheet(g,m.wallpaint,q,.06);for(const[a,b]of[[q[1],q[2]],[q[2],q[3]],[q[3],q[0]]])wall(g,m.warm,b,a,.06,2.4,[]);
    for(const u of[66.05,67.3,68.6]){K.beam(g,m.steel,W(u,.06,-.3),W(u,2.35,-.3),.06,.1);}for(const[a,b]of[[66.08,67.27],[67.33,68.57]]){quad(g,m.clear,W(a,.1,-.3),W(b,.1,-.3),W(b,2.3,-.3),W(a,2.3,-.3));pipe(g,m.steel,[W(a+.15,.9,-.25),W(a+.15,1.5,-.25)],.018);}
    for(const y of[.55,1.02])pipe(g,m.steel,[W(61.2,y,-1.1),W(65.4,y,-1.1)],.022);for(const u of[61.2,63.3,65.4])K.beam(g,m.steel,W(u,.06,-1.1),W(u,1.02,-1.1),.045);
    for(const u of[62.2,64.2,66.2,68])K.tube(g,m.lamp,...W(u,2.39,-1.9),.09,.02,.09,10);
    // Round lamps in the slats, on a triangular grid 2.3 m wide.
    const inside=(x,z)=>{const s=(x+z)*h,n=(x-z)*h;return n>6.9&&n<18.1&&s>-13&&s<(n<12.9?59:72.5);};
    for(let j=0;j<5;j++)for(let s=-12+(j%2)*1.35;s<73;s+=2.7){const n=8+2.35*j,x=(s+n)*h,z=(s-n)*h;if(inside(x,z))K.tube(g,m.lamp,x,4.875,z,.17,.035,.17,12);}
    // Wall of the teaching wing: doors and office windows with pale frames (2019-09, side of the drive not certain).
    const V=on([54,44.9],[-3.4,-12.6]);for(const[a,b,y0,y1]of S.driveDoors)for(const[p,r]of[[[a,y0],[a,y1]],[[b,y0],[b,y1]],[[a,y1],[b,y1]],[[a,y0],[b,y0]]])K.beam(g,m.steel,V(p[0],p[1],.02),V(r[0],r[1],.02),.07,.07);
    // Kerb of the pavement along the theatre wall.
    bar(g,m.step,W(2,.05,2.1),W(66,.05,2.1),.22,.12);
  };
  S.hall=K=>{
    const{G:{atrium:g},m,bar,quad,sheet,wall,on,pipe,far}=K,C=m.plain,F=.2;
    const A=[-3.4,-12.6],B=[31.4,22.4],D=[6.2,22.5],E=[-3.5,12.8],tri=[A,B,D,E],within=(x,z,e=0)=>{for(let i=0;i<4;i++){const[a,b]=[tri[i],tri[(i+1)%4]],l=Math.hypot(b[0]-a[0],b[1]-a[1]);if(((b[0]-a[0])*(z-a[1])-(b[1]-a[1])*(x-a[0]))/l<e)return false;}return true;};
    // Floor: purple, with a green way across it.
    sheet(g,m.purple,tri,F+.01);sheet(g,m.green,[[8,-1.1],[11.2,2.1],[1.5,17.6],[-1.6,14.6]],F+.05);
    // Galleries round three sides, each with a tiled front, planting behind it and two steel rails.
    const lane=[[B,D],[D,E],[E,A]];
    for(const y of[5.6,9.5,13.4])for(const[a,b]of lane){const q=on(a,b),l=Math.hypot(b[0]-a[0],b[1]-a[1]),w=2.5,P=(u,Y,d)=>q(Math.min(l,Math.max(0,u)),Y,d),xz=p=>[p[0],p[2]];
      const u0=a===D||a===E?1:a===B?3.2:0,u1=b===D||b===E?l-1:l;
      sheet(g,m.floor,[xz(P(0,0,0)),xz(P(l,0,0)),xz(P(u1,0,w)),xz(P(u0,0,w))],y);sheet(g,m.slats,[xz(P(0,0,0)),xz(P(l,0,0)),xz(P(u1,0,w)),xz(P(u0,0,w))],y-.5,true);
      bar(g,C,P(u0,y+.2,w),P(u1,y+.2,w),.25,1.4);bar(g,m.leaf,P(u0,y+.97,w-.1),P(u1,y+.97,w-.1),.34,.1);if(y<13)K.grow.shrubs([P(u0+.3,y+1,w-.1),P(u1-.3,y+1,w-.1)],{height:.3,width:.4,kind:"light",seed:y*10|0});for(const[r,s]of[[1.2,.12],[1.38,.02]])pipe(g,m.steel,[P(u0,y+r,w-s),P(u1,y+r,w-s)],.03);for(let u=u0+.6;u<u1;u+=2.4)K.beam(g,m.steel,P(u,y+.9,w-.06),P(u,y+1.38,w-.06),.05);
      for(let u=1.4;u<l-1;u+=2.4)K.tube(g,m.lamp,...P(u,y-.52,1.25),.09,.02,.09,10);for(let u=2;u<l-2;u+=5.4)quad(g,m.warm,P(u,y+.1,.03),P(u+3.4,y+.1,.03),P(u+3.4,y+2.5,.03),P(u,y+2.5,.03));}
    // Theatre foyer over the drive, open to the hall behind a tiled parapet.
    const T=on(A,B),L=Math.hypot(34.8,35);
    // Under the foyer the same wall as on the drive, seen from indoors.
    wall(g,m.plain,A,B,F,4.9,[[12.1,21.7,F,2.9,"e"],...S.driveDoors.map(([p,q,y0,y1,c])=>[81.24-q,81.24-p,y0,y1,c==="d"?"d":"e"])]);
    wall(g,C,A,B,4.9,6.5,[]);wall(g,C,B,A,5.4,6.5,[]);for(const[r,s]of[[6.72,0],[6.92,.1]])pipe(g,m.steel,[T(1,r,-s),T(L-1,r,-s)],.032);for(let u=1.6;u<L-1;u+=2.4)K.beam(g,m.steel,T(u,6.5,0),T(u,6.92,-.05),.05);
    for(let u=3;u<L-1;u+=6)K.tube(g,C,...T(u,7.2,-3.2),.42,3.6,.42,16);
    // Sloping glass lobby towards the drive: white cheeks, raking glass from 5.2 m down to 2.9, four glass doors.
    const a=12,b=22,k=(u,y,d)=>T(u,y,d);                                      // d counts into the hall
    for(const u of[a,b]){for(const s of[0,.22]){const q=[k(u+s,F,0),k(u+s,F,4),k(u+s,2.9,4),k(u+s,5.3,0)];quad(g,m.rail,...q);quad(g,m.rail,...[...q].reverse());}quad(g,m.rail,k(u,2.9,4),k(u+.22,2.9,4),k(u+.22,5.3,0),k(u,5.3,0));quad(g,m.rail,k(u+.22,2.9,4),k(u,2.9,4),k(u,5.3,0),k(u+.22,5.3,0));}
    for(let i=0;i<6;i++){const[p,q]=[a+.22+(b-a-.22)*i/6,a+.22+(b-a-.22)*(i+1)/6];quad(g,m.clear,k(p,2.9,4),k(q,2.9,4),k(q,5.2,.1),k(p,5.2,.1));bar(g,m.rail,k(p,2.9,4),k(p,5.2,.1),.09,.1);quad(g,m.clear,k(p,F,4),k(q,F,4),k(q,2.8,4),k(p,2.8,4));K.beam(g,m.steel,k(p,F,4),k(p,2.85,4),.06,.1);if(i>0&&i<5)for(const s of[.12,1.45])pipe(g,m.steel,[k(p+s,1,4.06),k(p+s,1.8,4.06)],.016);}
    bar(g,m.rail,k(a,2.85,4),k(b+.2,2.85,4),.2,.16);
    // Left of the lobby the stairs climb away from the hall (2019-09): a short flight to a landing, back along a long one to the foyer, and from
    // a bridge above, hung with spotlights, on to the gallery. Purple treads, white risers, tiled flanks.
    const face=(k_,...q)=>{quad(g,k_,...q);quad(g,k_,...[...q].reverse());},slab=(u0,u1,d0,d1,y,t=.3)=>{const c=[k(u0,0,d0),k(u1,0,d0),k(u1,0,d1),k(u0,0,d1)].map(p=>[p[0],p[2]]);K.block(g,C,c,y-t,y,{deck:y,roof:m.purple,under:m.slats});};
    const flight=(u0,u1,d0,y0,d1,y1,c)=>{for(let i=0;i<c;i++){const p=d0+(d1-d0)*i/c,q=d0+(d1-d0)*(i+1)/c,y=y0+(y1-y0)*(i+1)/c,z=y-(y1-y0)/c;face(m.purple,k(u0,y,p),k(u1,y,p),k(u1,y,q),k(u0,y,q));face(m.rail,k(u0,z,p),k(u1,z,p),k(u1,y,p),k(u0,y,p));}
      for(const u of[u0,u1]){bar(g,C,k(u,y0+.35,d0),k(u,y1+.35,d1),.2,1.35);for(const r of[1.14,1.3])pipe(g,m.steel,[k(u,y0+r,d0),k(u,y1+r,d1)],.028);}bar(g,C,k((u0+u1)/2,y0-.3,d0),k((u0+u1)/2,y1-.3,d1),u1-u0,.25);};
    const guard=(...pts)=>{for(let i=1;i<pts.length;i++){const[a,b]=[pts[i-1],pts[i]];bar(g,C,k(a[0],a[2]+.35,a[1]),k(b[0],b[2]+.35,b[1]),.2,1.3);for(const r of[1.14,1.3])pipe(g,m.steel,[k(a[0],a[2]+r,a[1]),k(b[0],b[2]+r,b[1])],.028);}};
    flight(7,9.3,8.4,F,4.8,2.5,14);slab(4.7,9.3,3.2,4.8,2.5);slab(4.7,6.8,4.8,10,2.5);slab(.9,4.7,8.2,10,2.5);guard([9.3,4.8,2.5],[9.3,3.2,2.5],[4.7,3.2,2.5]);guard([6.8,4.8,2.5],[6.8,10,2.5],[.9,10,2.5],[.9,8.2,2.5]);
    flight(1.9,4.5,8.2,2.5,5.6,4,9);slab(1.9,4.5,4.4,5.6,4);for(const u of[1.9,4.5])guard([u,5.6,4],[u,4.4,4]);flight(1.9,4.5,4.4,4,2,5.4,8);slab(1.9,4.5,0,2,5.45);for(const u of[1.9,4.5])guard([u,2,5.4],[u,.1,5.4]);
    slab(2.6,11,.6,4.2,7.5,.5);guard([2.6,.6,7.5],[2.6,4.2,7.5],[11,4.2,7.5],[11,.6,7.5]);flight(4.6,6.6,.6,7.5,-2.5,9.5,12);
    for(let i=0;i<6;i++){const u=3.3+.75*i;K.tube(g,m.ink,...k(u,7.25,4.55),.11,.3,.14,10);K.beam(g,m.ink,k(u,7.3,4.3),k(u,7.3,4.55),.04);}pipe(g,m.ink,[k(2.9,7.62,4.5),k(8,7.62,4.5)],.025);
    // Two galleries set back over the foyer: tiled fronts, planting at the harbour end, a dark ceiling with small lamps.
    for(const y of[9.5,13.4]){const d=-2.5,c=[k(.6,0,d),k(L-1,0,d),k(L-1,0,-9),k(.6,0,-9)].map(p=>[p[0],p[2]]);sheet(g,m.floor,c,y);sheet(g,m.slats,c,y-.5,true);bar(g,C,k(.6,y+.2,d),k(L-1,y+.2,d),.25,1.4);for(const r of[1.2,1.38])pipe(g,m.steel,[k(.6,y+r,d+.02),k(L-1,y+r,d+.02)],.028);
      K.grow.shrubs([k(7.4,y+.9,d-.2),k(17,y+.9,d-.2)],{height:.3,width:.4,kind:"light",seed:y*7|0});for(let u=2;u<L-2;u+=2)for(const e of[-4,-6.5])K.tube(g,m.lamp,...k(u,y-.52,e),.07,.02,.07,8);}
    // Green stage right of the lobby, a planted bed under the stairs.
    K.block(g,m.wood,[k(23.2,0,1.2),k(30.5,0,1.2),k(30.5,0,6.5),k(23.2,0,6.5)].map(p=>[p[0],p[2]]),F,1,{deck:1,roof:m.stage});K.block(g,C,[k(1,0,8.4),k(6.2,0,8.4),k(6.2,0,11.4),k(1,0,11.4)].map(p=>[p[0],p[2]]),F,.8,{deck:.72,roof:m.soil});K.grow.shrubs([k(1.5,.72,10.8),k(5.8,.72,10.8)],{height:.8,width:.9,kind:"light",seed:31});
    // Hanging banners between the galleries: our own plain colours, no wording.
    {const q=on(E,A);for(const[i,c]of["#7d2f3c","#31508a","#a06a2c","#2f7f78","#54418b","#36343f"].entries()){const k_=K.mat(c,.9,0);quad(g,k_,q(5+2.1*i,6.2,2.95),q(6.5+2.1*i,6.2,2.95),q(6.5+2.1*i,12.6,2.95),q(5+2.1*i,12.6,2.95));quad(g,m.grey,q(6.5+2.1*i,6.2,2.93),q(5+2.1*i,6.2,2.93),q(5+2.1*i,12.6,2.93),q(6.5+2.1*i,12.6,2.93));}}
    // Space frame: square grid along the 45° lines, 2.2 m, two layers 1.5 m apart, under the raking glass.
    const roof=(x,z)=>18.25+(9.2-(x-z))*8.6/25.5,at=(i,j,low)=>{const s=-12+2.2*(i+(low?.5:0)),n=-18.5+2.2*(j+(low?.5:0)),x=(s+n)*h,z=(s-n)*h;return within(x,z,.15)?[x,roof(x,z)-(low?1.55:.08),z]:null;};
    for(let i=0;i<26;i++)for(let j=0;j<12;j++)for(const low of[0,1]){const p=at(i,j,low);if(!p)continue;for(const q of[at(i+1,j,low),at(i,j+1,low)])if(q)pipe(g,m.space,[p,q],.055,6);if(!low)for(const q of[at(i,j,1),at(i-1,j,1),at(i,j-1,1),at(i-1,j-1,1)])if(q)pipe(g,m.space,[p,q],.036,6);}
  };
})();
