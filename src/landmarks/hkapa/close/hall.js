// The covered drive between the two buildings and the atrium above it.
// Drive: the photograph of 2019-03 (HKAPA 05) measured against the ceiling, 4.9 m, and the line of the theatre wall.
// Atrium: one photograph of 2019-09-21, solved for its camera.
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
  // The atrium after the one photograph taken inside (2019-09-21, from the gallery opposite), solved for its camera: 3 px on
  // 26 points of the glass lobby, scaled so that the foyer rail stands at 6.9 m. All stairs, cheeks and galleries then fall on the axes
  // of the whole plan, so they are set out along `w` (east) and `s` (south) from the north-west corner of the hall, in metres.
  S.hall=K=>{
    const{G:{atrium:g},m,bar,quad,sheet,wall,on,pipe,picture,paper}=K,C=m.indoor,H=m.shade,F=.2;
    const A=[-3.4,-12.6],B=[31.4,22.4],D=[6.2,22.5],E=[-3.5,12.8],tri=[A,B,D,E],within=(x,z,e=0)=>{for(let i=0;i<4;i++){const[a,b]=[tri[i],tri[(i+1)%4]],l=Math.hypot(b[0]-a[0],b[1]-a[1]);if(((b[0]-a[0])*(z-a[1])-(b[1]-a[1])*(x-a[0]))/l<e)return false;}return true;};
    const T=on(A,B),L=Math.hypot(34.8,35),q=(w,y,s)=>T((w+s)*h,y,(s-w)*h),xz=p=>[p[0],p[2]],ws=(...l)=>l.map(([w,s])=>xz(q(w,0,s))),ud=(...l)=>l.map(([u,d])=>xz(T(u,0,d)));
    const face=(k,...p)=>{quad(g,k,...p);quad(g,k,...[...p].reverse());},rails=(a,b,...o)=>{for(const r of o)pipe(g,m.steel,[[a[0],a[1]+r,a[2]],[b[0],b[1]+r,b[2]]],.028);};
    // Floor: purple, green south of the lobby and as a way past its left cheek.
    sheet(g,m.purple,tri,F+.035);sheet(g,m.green,ws([7.6,15.9],[8.7,15.9],[8.7,19.5],[19.5,19.5],[30,30],[7.6,30]),F+.07);
    for(const[a,b,c,d]of[[5.1,6.75,15.05,15.55],[9,13.2,20.4,20.9]])sheet(g,m.step,ws([a,c],[b,c],[b,d],[a,d]),F+.1);
    // A gallery: tiled front with its rails (and planting), dark ceiling with small warm lamps, dark glass and doors along its back.
    const front=(a,b,y,low,green)=>{const l=Math.hypot(b[0]-a[0],b[2]-a[2]),t=k=>[a[0]+(b[0]-a[0])*k,0,a[2]+(b[2]-a[2])*k],top=y+.9;bar(g,low?C:H,[a[0],(top+y-1.15)/2,a[2]],[b[0],(top+y-1.15)/2,b[2]],.26,top-y+1.15);
      rails([a[0],y,a[2]],[b[0],y,b[2]],1.1,1.25);for(let u=.4;u<l;u+=2.4){const p=t(u/l);K.beam(g,m.steel,[p[0],y+.85,p[2]],[p[0],y+1.25,p[2]],.045);}
      if(green){bar(g,m.leaf,[a[0],top+.03,a[2]],[b[0],top+.03,b[2]],.3,.08);K.grow.shrubs([t(.01).map((v,i)=>i===1?top:v),t(.99).map((v,i)=>i===1?top:v)],{height:.3,width:.4,kind:"light",seed:(y*10+l)|0});}};
    const spots=(list,y)=>{for(const p of list)K.tube(g,m.spot,p[0],y-.02,p[2],.1,.03,.1,8);};
    const back=(a,b,y,Y)=>{const p=on(a,b),l=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.max(1,Math.round(l/2.9));picture(g,y>9?m.upper:m.foyer,a,b,y,Y,.03,[0,0,l/11.6,1]);for(let i=0;i<=n;i++)bar(g,i%4?m.black:H,p(l*i/n-.001,(y+Y)/2,.1),p(l*i/n+.02+(i%4?0:.5),(y+Y)/2,.1),.16,Y-y);bar(g,m.black,p(0,y+2.25,.07),p(l,y+2.25,.07),.1,.12);for(let i=1;i<n;i+=3)for(const e of[.5,1.5])pipe(g,m.steel,[p(l*(i+e/2)/n,y+.85,.12),p(l*(i+e/2)/n,y+1.5,.12)],.02);};
    // North end and over the foyer: two floors whose fronts run east to the line of the foyer columns and then along it.
    for(const[y,s]of[[9.3,6.5],[13.15,5]]){const d=-3.2,w=s-d/h,P=[q(0,0,s),q(w,0,s),T(L-1,0,d)],poly=[...P.map(xz),...ud([L-1,-12.1],[1.4,-12.1],[1.4,1.4])];
      sheet(g,m.floor,poly,y);sheet(g,m.void,poly,y-1.15,true);front(P[0],P[1],y,0,1);front(P[1],P[2],y,0,0);
      const l=[];for(let u=14;u<L-2;u+=1.5)for(const e of[-3.9,-4.95])l.push(T(u+(e<-4?.75:0),0,e));for(let w_=1;w_<w;w_+=1.8)l.push(q(w_,0,s-1.6));spots(l,y-1.15);
      back(xz(T(13.9,0,-5.5)),xz(T(34.4,0,-5.5)),y,y+2.6);}
    {const l=[];for(let u=13;u<L-2;u+=1.5)for(const e of[-3.9,-4.9])l.push(T(u+(e<-4?.75:0),0,e));spots(l,16.9);sheet(g,m.void,ud([9,-3.2],[L-1,-3.2],[L-1,-12.1],[9,-12.1]),16.9,true);}
    for(let u=4.6;u<L-1;u+=6.15)for(const[y,Y]of[[5.4,8.15],[9.3,12]])K.tube(g,H,...T(u,(y+Y)/2,-3.9),.45,Y-y,.45,18);
    // The theatre foyer over the drive, open to the hall behind a tiled parapet: dark fronts, lit cases, signs left blank.
    back(xz(T(13.9,0,-5.5)),xz(T(34.4,0,-5.5)),5.42,8.1);
    for(const[u,w]of[[13.6,1.15],[15.6,1.15],[18.3,.9]])K.box(g,m.rail,...T(u,7.75,-.9),w*.8,.55,.06,-Math.PI/4);for(const u of[17.9,21.6,27.6])K.box(g,m.sign,...T(u,7.6,-4.6),1.15,.34,.1,-Math.PI/4);
    // Their words as far as the photograph can be read; what cannot is strokes.
    {const say=(u,y,d,w,h,draw)=>picture(g,S.sign_(Math.round(300*w),Math.round(300*h),draw),xz(T(u-w/2,0,d)),xz(T(u+w/2,0,d)),y-h/2,y+h/2,.035),arrow=(c,x,y,a,l)=>{c.save();c.translate(x,y);c.rotate(a);c.lineWidth=l*.13;c.beginPath();c.moveTo(-l/2,0);c.lineTo(l/2,0);c.moveTo(l*.15,-l*.3);c.lineTo(l/2,0);c.lineTo(l*.15,l*.3);c.stroke();c.restore();},
        text=(c,t,x,y,s,f="Noto Sans TC, sans-serif")=>{c.font=`600 ${s}px ${f}`;c.textAlign="center";c.fillText(t,x,y);},strokes=(c,x,y,w,n,s)=>{for(let i=0;i<n;i++)c.fillRect(x+w*i/n,y,w/n*(.55+.3*((i*7)%3)/2),s);},plate=(c,W,H,k,ink)=>{c.fillStyle=k;c.fillRect(0,0,W,H);c.fillStyle=c.strokeStyle=ink;};
      say(13.6,7.75,-.87,.92,.55,(c,W,H)=>{plate(c,W,H,"#e4e2de","#26262a");arrow(c,W*.2,H*.22,-Math.PI*.75,36);text(c,"Doors",W*.72,H*.3,30);text(c,"入口",W*.68,H*.62,34);text(c,"J,K,L,M,N",W*.5,H*.92,36);});
      say(15.6,7.75,-.87,.92,.55,(c,W,H)=>{plate(c,W,H,"#e4e2de","#26262a");arrow(c,W*.22,H*.26,Math.PI/2,40);text(c,"Doors",W*.7,H*.34,30);text(c,"入口 A,B,C",W*.5,H*.84,38);});
      say(18.3,7.75,-.87,.72,.55,(c,W,H)=>{plate(c,W,H,"#e4e2de","#26262a");for(let i=0;i<3;i++){arrow(c,W*.17,H*(.2+.3*i),0,30);strokes(c,W*.34,H*(.13+.3*i),W*.55,5,8);strokes(c,W*.34,H*(.22+.3*i),W*.4,4,9);}});
      for(const u of[17.9,21.6])say(u,7.6,-4.55,1.1,.3,(c,W,H)=>{plate(c,W,H,"#b7a564","#4d4326");strokes(c,W*.25,H*.3,W*.5,8,7);strokes(c,W*.36,H*.58,W*.28,4,12);});
      say(27.6,7.6,-4.55,1.1,.3,(c,W,H)=>{plate(c,W,H,"#b7a564","#3f3820");text(c,"School of Chinese Opera",W*.5,H*.42,25);text(c,"戲曲學院",W*.5,H*.84,28);});}
    wall(g,C,A,B,4.9,6.3,[]);wall(g,C,B,A,5.4,6.3,[]);quad(g,C,T(0,6.3,-.28),T(0,6.3,0),T(L,6.3,0),T(L,6.3,-.28));rails(T(1,5.4,0),T(L-1,5.4,0),1.05,1.28,1.5);for(let u=1.6;u<L-1;u+=2.4)K.beam(g,m.steel,T(u,6.3,0),T(u,6.9,0),.05);
    // Under the foyer the same wall as on the drive: way through the lobby, and a wide window past the stairs (cars are seen through it).
    wall(g,C,A,B,F,4.9,[[12.1,21.7,F,2.9,"e"],[4.1,11.2,.9,2.55,"e"],...S.driveDoors.map(([p,q,y0,y1,c])=>[81.24-q,81.24-p,y0,y1,c==="d"?"d":"e"])]);
    quad(g,m.clear,T(4.1,.9,-.1),T(11.2,.9,-.1),T(11.2,2.55,-.1),T(4.1,2.55,-.1));for(let i=0;i<=4;i++)K.beam(g,m.black,T(4.1+7.1*i/4,.9,-.1),T(4.1+7.1*i/4,2.55,-.1),.07,.1);
    // Glass lobby: cheeks on the axes of the plan, so it narrows from 14.5 m at the wall to 6 m at the doors; raking glass in seven bays.
    const a=[12.3,0],b=[26.9,0],c=[16.7,4.25],d=[23.05,4.25],Y=4.17,e=3.18,cheek=(p,r,out)=>{const l=Math.hypot(r[0]-p[0],r[1]-p[1]),n=[(r[1]-p[1])/l*.24*out,-(r[0]-p[0])/l*.24*out],o=([u,v],k)=>[u+n[0]*k,v+n[1]*k],t=.74,f=[p[0]+(r[0]-p[0])*t,p[1]+(r[1]-p[1])*t],V=(k)=>[[...o(p,k),F],[...o(r,k),F],[...o(r,k),e+.12],[...o(f,k),e+.12],[...o(p,k),Y+.3]].map(([u,v,y])=>T(u,y,v));
      const[P,Q]=[V(0),V(1)];for(const q of[P,Q])for(let i=1;i<4;i++){K.put(g,m.cheek,q[0],q[i],q[i+1]);K.put(g,m.cheek,q[0],q[i+1],q[i]);}for(let i=1;i<4;i++)face(m.cheek,P[i],Q[i],Q[i+1],P[i+1]);};
    cheek(a,c,1);cheek(b,d,-1);
    const lerp=(p,r,t)=>[p[0]+(r[0]-p[0])*t,p[1]+(r[1]-p[1])*t],up=([u,v],y)=>T(u,y,v);
    {const top=i=>[12.2+1.885*i,.05],low=i=>[18.44+1.5*(i-2),4.45],cut=i=>{let k=1;for(let t=0;t<=1;t+=.02){const[u,v]=lerp(top(i),low(i),t);if(u<12.3+v*1.03||u>26.9-v*.9){k=t;break;}}return k;};
      quad(g,m.tint,up(c,e),up(d,e),up(b,Y),up(a,Y));for(let i=1;i<7;i++){const t=i===2||i===3||i===4||i===5?1:cut(i),r=lerp(top(i),low(i),t);bar(g,m.rail,up(top(i),Y),up(r,Y+(e-Y)*t),.1,.1);}bar(g,m.rail,up(a,Y),up(b,Y),.1,.1);}
    bar(g,m.fascia,up(c,2.93),up(d,2.93),.2,.46);bar(g,m.rail,up([16.7,4.35],3.18),up([23.05,4.35],3.18),.14,.07);
    // Doors under it at 3.8 m from the wall: fixed panes, one leaf standing open, a pair with posters, fixed panes (floor to 2.4 m).
    const z=3.8,X=[16.6,17.41,18.23,19.05,19.95,21.59,22.42,23],pane=(p,r)=>{face(m.clear,up(p,F+.06),up(r,F+.06),up(r,2.62),up(p,2.62));for(const y of[F+.06,2.64])bar(g,m.steel,up(p,y),up(r,y),.06,.08);};
    for(const u of X)K.beam(g,m.steel,up([u,z],F),up([u,z],2.7),.06,.1);for(const[i,k]of[[0,1],[1,2],[2,3],[4,5],[5,6],[6,7]])if(i!==2)pane([X[i],z],[X[k],z]);
    pane([19.05,z],[19.05,z+.85]);for(const u of[17.9,18.1,21.45,21.72])pipe(g,m.steel,[up([u,z+.07],1),up([u,z+.07],1.9)],.018);
    for(const[p,r]of[[[19.06,z+.78],[19.06,z+.08]],[[20.1,z+.03],[20.75,z+.03]],[[20.8,z+.03],[21.45,z+.03]]])picture(g,paper(6),xz(up(p,0)),xz(up(r,0)),.7,2.35,.02);
    for(const[u,v]of[[14,1.2],[15.6,1.2],[17.2,1.2],[18.8,1.2],[20.4,1.2],[22,1.2],[23.6,1.2]]){pipe(g,m.steel,[up([u,v],Y-.5),up([u,v],Y-.75)],.012);K.tube(g,m.lamp,...up([u,v],Y-.82),.09,.12,.04,10);}bar(g,m.steel,up([13.7,1.2],Y-.5),up([25,1.2],Y-.5),.05,.05);sheet(g,m.wallpaint,ud(a,c,d,b),F+.065);
    // Stairs, going up northwards between tiled sides: seven risers from the floor to a landing; beside it a long flight from a platform to
    // the foyer; over that a bridge hung with spotlights, and a flight on to the floor above. Purple treads, white nosings.
    const rise=(w0,w1,s0,y0,s1,y1,n,k=C)=>{for(let i=0;i<n;i++){const p=s0+(s1-s0)*i/n,r=s0+(s1-s0)*(i+1)/n,y=y0+(y1-y0)*(i+1)/n,v=y-(y1-y0)/n;face(m.purple,q(w0,y,p),q(w1,y,p),q(w1,y,r),q(w0,y,r));face(m.riser,q(w0,v,p),q(w1,v,p),q(w1,y,p),q(w0,y,p));bar(g,m.rail,q(w0,y-.02,p+.01),q(w1,y-.02,p+.01),.05,.05);}bar(g,k,q((w0+w1)/2,y0-.2,s0),q((w0+w1)/2,y1-.2,s1),w1-w0,.3);};
    const side=(k,...p)=>{for(let i=1;i<p.length;i++){const[a,b]=[p[i-1],p[i]].map(([w,s,y])=>q(w,y,s));bar(g,k,[a[0],a[1]+.28,a[2]],[b[0],b[1]+.28,b[2]],.22,1.32);rails(a,b,1.1,1.26);}},slab=(k,y,t,...l)=>{K.block(g,k,ws(...l),y-t,y,{deck:y,roof:m.purple,under:k===C?H:k});};
    const W=[5.1,6.75];rise(...W,14.95,F,12.7,1.36,7);slab(C,1.36,.35,[5.1,12.7],[6.75,12.7],[6.75,10.6],[2.2,10.6],[2.2,12.2],[5.1,12.2]);side(C,[6.87,15.1,F],[6.87,12.7,1.36],[6.87,10.6,1.36],[2.2,10.6,1.36]);side(C,[5.16,15.1,F],[5.16,12.7,1.36]);
    const[u0,u1]=[2.45,4.9];slab(C,2.47,.3,[-.1,17.9],[u1+.1,17.9],[u1+.1,13.9],[-.1,13.9]);rise(u0,u1,13.9,2.47,11.7,3.95,9);slab(C,3.95,.3,[u0,11.7],[u1,11.7],[u1,9.1],[u0,9.1]);rise(u0,u1,9.1,3.95,6.8,5.44,9);slab(C,5.44,.5,[u0,6.8],[u1+2.3,6.8],[u1+2.3,4.6],[u0,2.5]);
    for(const w of[u0-.1,u1+.1])side(C,[w,13.9,2.47],[w,11.7,3.95],[w,9.1,3.95],[w,6.8,5.44]);side(C,[0,17.9,2.47],[u1+.1,17.9,2.47],[u1+.1,13.9,2.47]);side(C,[u0-.1,13.9,2.47],[0,13.9,2.47]);
    slab(C,7.1,.35,[3.6,15],[9.15,15],[9.15,10.6],[3.6,10.6]);side(C,[u1+.3,10.6,7.1],[6.7,10.6,7.1]);side(C,[9.15,10.6,7.1],[9.15,15,7.1],[3.6,15,7.1],[3.6,10.6,7.1]);rise(6.9,9,7.4,5.44,10.6,7.1,10);for(const w of[6.8,9.1])side(C,[w,7.4,5.44],[w,10.6,7.1]);
    rise(2.7,4.7,10.6,7.1,6.6,9.3,13,H);for(const w of[2.6,4.8])side(H,[w,10.6,7.1],[w,6.6,9.3]);
    bar(g,m.ink,q(4,7.86,15.3),q(7.3,7.86,15.3),.05,.05);for(let i=0;i<6;i++){const w=4.15+.52*i,p=q(w,7.62,15.42),r=q(w+.14,7.5,15.75);pipe(g,m.ink,[q(w,7.84,15.3),p],.02);pipe(g,i%2?m.ink:m.steel,[p,r],.1,12);pipe(g,m.ink,[r,q(w+.18,7.46,15.84)],.13,12);}
    // Planter under the platform, green stage right of the lobby, sign stand.
    K.block(g,m.cheek,ws([0,13.6],[4.9,13.6],[4.9,18.3],[0,18.3]),F,.6,{deck:.52,roof:m.soil});K.grow.shrubs([q(4.3,.52,14.2),q(4.3,.52,17.7)],{height:.65,width:.8,kind:"green",seed:31});K.grow.shrubs([q(.5,.52,17.8),q(4.2,.52,17.8)],{height:.35,width:.5,kind:"purple",seed:33});
    K.block(g,m.wood,ws([14.5,19.5],[19.3,19.5],[23.8,24],[14.5,24]),F,.75,{deck:.75,roof:m.stage,rim:.05});{const p=q(13.9,0,19.9);K.tube(g,m.steel,p[0],F+.03,p[2],.24,.05,.2,18);K.beam(g,m.steel,[p[0],F,p[2]],[p[0],1.3,p[2]],.04);K.box(g,m.door,p[0],1.45,p[2],.62,.42,.04,.35);const a=[p[0]-.29*Math.cos(.35),p[2]+.29*Math.sin(.35)],b=[p[0]+.29*Math.cos(.35),p[2]-.29*Math.sin(.35)];
      picture(g,S.sign_(256,170,(c,W,H)=>{c.fillStyle="#8c95a0";c.fillRect(0,0,W,H);c.fillStyle="#22262c";c.textAlign="center";c.font="600 34px Noto Sans TC, sans-serif";c.fillText("No Admittance",W/2,66,W*.9);c.font="600 40px Noto Sans TC, sans-serif";c.fillText("不 准 內 進",W/2,128);}),a,b,1.26,1.64,.035);}
    // West side: openings into the teaching wing with olive walls, a pale parapet between them (only their edge is on the photograph).
    {const p=(s,y,o)=>q(o,y,s);for(const[y0,y1,k]of[[.25,4.2,m.olive],[5.5,8.1,m.front]])quad(g,k,p(16.5,y0,.04),p(3,y0,.04),p(3,y1,.04),p(16.5,y1,.04));bar(g,C,p(16.5,4.85,.15),p(3,4.85,.15),.4,1.3);bar(g,H,p(16.5,8.2,.2),p(6.5,8.2,.2),.5,.35);rails(p(16.5,5.5,.3),p(3,5.5,.3),.12,.28);
      for(const[y,s0]of[[9.3,6.4],[13.15,4.9]]){front(p(17,0,.45),p(s0,0,.45),y,0,1);picture(g,m.upper,xz(p(17,0,0)),xz(p(s0,0,0)),y+.2,y+2.6,.05,[0,0,(17-s0)/11.6,1]);}}
    // South and south-east: the gallery the photographer stood on and the floors above it (depth 4.2 m from his place; the rest inferred).
    for(const[y,w]of[[5.44,4.2],[9.3,4.2],[13.15,4.2]]){const P=(u,d)=>T(u,0,d),r=18-w,l=[P(r+.2,r),P(L-r-1.6,r),P(L-5.2,1.6)],poly=[xz(l[0]),xz(l[1]),xz(l[2]),...ud([L-1.7,1.6],[31.7,17.8],[18,17.8])];
      sheet(g,m.floor,poly,y);sheet(g,m.void,poly,y-1.15,true);front(l[0],l[1],y,0,y>9);front(l[1],l[2],y,0,y>9);const o=[];for(let u=18;u<33;u+=1.7)o.push(P(u,16.2));for(let i=0;i<9;i++)o.push(P(34.5+i*1.5,13.5-i*1.5));spots(o,y-1.15);back(D,E,y,y+2.6);back(B,D,y,y+2.6);}
    back(D,E,F,F+2.7);back(B,D,F,F+2.7);
    // Space frame: square grid along the 45° lines, 2.2 m, two layers 1.5 m apart, under the raking glass.
    const roof=(x,z)=>18.25+(9.2-(x-z))*8.6/25.5,at=(i,j,low)=>{const s=-12+2.2*(i+(low?.5:0)),n=-18.5+2.2*(j+(low?.5:0)),x=(s+n)*h,z=(s-n)*h;return within(x,z,.15)?[x,roof(x,z)-(low?1.55:.08),z]:null;};
    for(let i=0;i<26;i++)for(let j=0;j<12;j++)for(const low of[0,1]){const p=at(i,j,low);if(!p)continue;for(const q of[at(i+1,j,low),at(i,j+1,low)])if(q)pipe(g,m.space,[p,q],.055,6);if(!low)for(const q of[at(i,j,1),at(i-1,j,1),at(i,j-1,1),at(i-1,j-1,1)])if(q)pipe(g,m.space,[p,q],.036,6);}
  };
})();
