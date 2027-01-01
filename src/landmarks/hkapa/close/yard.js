// Garden side and roofs: rails and lamps of the great stairs, glass blocks, pots and seats on the terrace, the room inside the
// drum, plant and pipes on the theatre roofs. Stairs and blocks: 2022-11; terrace: 2022-11 and the school's own model of 2023-03.
(()=>{
  const S=window.HKAPA=window.HKAPA||{};
  S.yard=K=>{
    const{G:{garden:g,theatre:t},m,bar,quad,sheet,on,pipe,rail}=K,h=Math.SQRT1_2,Y=3.6;
    // Two steel handrails up the great stairs, each in two lengths (2022-11): 2.3 and 5.3 m from the left flank.
    const N=[-95.2,-33.7],at=(w,u,y)=>[N[0]-w*h+u*h,y,N[1]+w*h+u*h];
    for(const w of[2.35,5.35])for(const[u0,u1,y0,y1,n]of[[1.65,5.42,.45,2.47,13],[6.02,8.1,2.47,Y,7]])rail({path:[at(w,u0,y0),at(w,u1,y1)],risers:[n],height:.92,infill:"none",posts:1.9,fixings:"none",post:.05,postShape:"round",top:.05,topShape:"round",finish:"steel",topFinish:"steel",colour:"#b9bcbd",topColour:"#b9bcbd",ends:"post"});
    // Step lamps in the flanks, notices beside the steps left blank.
    for(const[u,y]of[[2.6,1.1],[4.4,2],[6.6,2.9]])for(const w of[.02,8.83]){const a=at(w,u,y),b=at(w,u+.1,y),s=w<1?1:-1,q=[a,b,[b[0],y+.34,b[2]],[a[0],y+.34,a[2]]].map(p=>[p[0]-.02*s*h,p[1],p[2]+.02*s*h]);quad(g,m.black,...(s>0?q:q.reverse()));}
    for(const[u,w_,y]of[[1.75,.28,1.55],[2.2,.38,1.45],[2.85,.24,1.75]]){const a=at(.025,u,y),b=at(.025,u+w_,y);quad(g,m.board,a,b,[b[0],y+.45,b[2]],[a[0],y+.45,a[2]]);}
    // Slate nosings over the cream risers.
    for(const[u0,run,y0,y1,n]of[[1.93,3.67,.45,2.47,13],[6.3,1.95,2.47,Y,7]])for(let i=0;i<n;i++){const u=u0+run*i/n-.012,y=y0+(y1-y0)*(i+1)/n-.018;bar(g,m.slate,at(0,u,y),at(8.85,u,y),.05,.028);}
    {const q=on([-92.55,-34.45],[-94.25,-32.75]);quad(g,m.block,q(.1,1.15,-.1),q(1.55,1.15,-.1),q(1.55,3.3,-.1),q(.1,3.3,-.1));}
    // White rails of the two small flights.
    for(const[a,b]of[[[-85.4,Y,-8.9],[-85.4,1.7,-3.4]],[[-83.3,Y,-6.8],[-83.3,1.7,-1.4]]])rail({path:[b,a],risers:[12],height:.95,infill:"none",posts:1.5,fixings:"plates",colour:"#d9dad8",ends:"post",rails:[.5]});
    // Terrace: dark red pots with pink shrubs along its edge (2022-11); pale curved seats and square tubs along the winding wall (official roof picture).
    for(let i=0;i<15;i++){const x=-79.5+1.0*i,z=-5.2+1.0*i;if(x>-66.5)break;K.tube(g,m.pot,x+.9,Y+.3,z+.1,.36,.6,.46,16);K.grow.shrubs([[x+.7,Y+.56,z],[x+1.1,Y+.56,z+.2]],{height:.6,width:.7,kind:i%4?"purple":"light",seed:20+i});}
    for(const[x,z]of[[-83.7,-23.4],[-81.9,-21.7],[-78.1,-16.4],[-76.5,-14.6]]){K.box(g,m.tub,x,Y+.22,z,1.25,.44,1.25,.785);K.box(g,m.soil,x,Y+.45,z,.95,.03,.95,.785);K.grow.shrubs([[x-.15,Y+.45,z],[x+.15,Y+.45,z]],{height:.9,width:.8,kind:"green",seed:(60-x)|0});}
    for(const[x0,z0,x1,z1,b]of[[-73.4,-14.2,-71.8,-12.5,-.3],[-71.5,-8.8,-70.1,-6.9,-.3],[-66.2,-6.9,-64.3,-8.5,.3],[-63.8,-12.1,-62.2,-13.9,.3],[-58,-17.8,-56.6,-19.7,.3],[-55.6,-21.1,-54.4,-23,.3]]){const l=Math.hypot(x1-x0,z1-z0),p=t=>{const k=b*4*t*(1-t);return[x0+(x1-x0)*t-(z1-z0)/l*k,Y+.24,z0+(z1-z0)*t+(x1-x0)/l*k];};for(let i=0;i<5;i++)bar(g,m.cheek,p(i/5),p((i+1)/5+.01),.6,.46);}
    // Its two doors towards the point of the roof, set back in the panels (official model).
    for(const side of[-1,1]){const l=(S.gates??[]).filter(([c])=>(c[1]+.9)*side>0);if(!l.length)continue;const a=l[0][0],b=l[l.length-1][1],f=on(a,b),L=Math.hypot(b[0]-a[0],b[1]-a[1]),s=(f(0,0,1)[0]<a[0])?1:-1,q=(u,y,d)=>f(u,y,d*s);K.nook(g,q,0,L,Y,6.5,1.25,{side:m.panel});}
    // Inside the drum: raked seats and a lit stage wall, seen through the glass.
    for(let i=0;i<7;i++){const d=6+2.3*i,y=2+.42*i;for(const s of[-1,1])K.box(g,m.seat,-30-d*.5,y,-.9+s*(3+d*.55),.9,.8,4.5,s*.5);}
    K.box(g,m.panel,-26,5,-.9,.3,6,34);
    // Theatre roofs, official roof picture: no plant on the pale ones, only hatches, two dark fans and a barred opening 5.6 m square.
    for(const[x,z,y,w,h_,k,a=0]of[[87.2,3.5,18.5,1.5,.8,m.cheek],[87.1,.4,18.5,.9,.5,m.cheek],[89.5,-28.4,18.5,0,0,m.cheek],[89.6,-26,14.5,1.4,.7,m.cheek],[89.3,-24.2,14.5,1,.5,m.cheek],[72,-13.5,22.3,1.1,.6,m.cheek],[73.4,36.5,24.9,1,.5,m.red],[74.7,39.6,24.9,1.7,.7,m.cheek],[54.6,-5.8,26.2,1,.35,m.cheek,.785],[62.6,7.2,22.3,1.5,.4,m.grey,.785],[90.6,-13.6,14.5,1.4,.8,m.cheek],[43.3,20.6,18.9,1.6,.5,m.plant,-.785]])if(w)K.box(t,k,x,y+h_/2,z,w,h_,w,a);
    for(const z of[-22.6,-17.4]){K.box(t,m.plant,84.9,14.8,z,2,.6,2);K.tube(t,m.black,84.9,15.13,z,.85,.08,.85,20);}
    {const c=[65.2,28.3],d=[h,h],e=[h,-h],q=(u,v)=>[c[0]+d[0]*u+e[0]*v,22.52,c[1]+d[1]*u+e[1]*v];sheet(t,m.dark,[[-2.7,-2.7],[2.7,-2.7],[2.7,2.7],[-2.7,2.7]].map(p=>{const o=q(...p);return[o[0],o[2]];}),22.36);for(let i=-2.7;i<=2.71;i+=.45){const w=Math.abs(i)>2.6?.24:Math.abs(i)<.1?.14:.05;bar(t,m.frame,q(i,-2.7),q(i,2.7),w,w>.1?.34:.08);bar(t,m.frame,q(-2.7,i),q(2.7,i),w,w>.1?.34:.08);}}
    const O=S.outline;for(const[poly,y]of[[O.hall,28.7],[O.side,26.6],[O.south,23.3],[O.prow,26],[O.north,24.2],[O.stage,39]]){const q=K.inset(poly,.5);for(let i=0;i<q.length;i++){const a=q[i],b=q[(i+1)%q.length],l=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.max(1,Math.round(l/2.4));for(const d of[.35,.75])K.beam(t,m.frame,[a[0],y+d,a[1]],[b[0],y+d,b[1]],.035);for(let k=0;k<n;k++)K.beam(t,m.frame,[a[0]+(b[0]-a[0])*k/n,y-.4,a[1]+(b[1]-a[1])*k/n],[a[0]+(b[0]-a[0])*k/n,y+.75,a[1]+(b[1]-a[1])*k/n],.035);}}
    pipe(t,m.frame,[[41,39.6,-27],[41,43,-27]],.04);
    // Sunk roofs of the piers (official roof picture): south-west two banks of eight fans, one of four, a white tank and ribbed hoods; north-west two
    // rounded tanks, two hooded openings and a red-brown gangway; south-east ducts and pipes round a louvred housing. Small machines are left out.
    const w=K.G.wing,fans=(x,z,y,l,d,nx,nz,a)=>{K.box(w,m.plant,x,y+.8,z,l,1.6,d,a);const c=Math.cos(a),s=Math.sin(a);for(let i=0;i<nx;i++)for(let j=0;j<nz;j++){const u=(i+.5-nx/2)*l/nx,v=(j+.5-nz/2)*d/nz;K.tube(w,m.black,x+u*c+v*s,y+1.64,z-u*s+v*c,.36,.1,.36,14);}},q=Math.PI/4;
    fans(-8.2,25,32.9,3.7,1.7,4,2,q);fans(-11.6,28.4,32.9,3.7,1.7,4,2,q);fans(-16.3,32.3,32.9,2.3,2.3,2,2,q);K.box(w,m.board,-6.3,33.7,27.6,3.3,1.6,2.2,q);K.box(w,m.plant,-9.7,33.4,29.3,1.1,1,1.1,q);K.box(w,m.plant,-7.4,33.3,31,1,.8,.9,q);K.box(w,m.sheet,-15.6,34.1,38.4,7.4,2.2,2.5,q);
    for(const[x,z]of[[-12.3,-14.2],[-7,-9]]){K.box(w,m.board,x,34.2,z,3.3,1.5,1.7,-q);for(const o of[-1.65,1.65])K.tube(w,m.board,x+o*h,34.2,z+o*h,.85,1.5,.85,16);}
    for(const[x,z]of[[-9.7,-16.5],[-6.2,-13]]){K.box(w,m.plant,x,33.8,z,1.9,.8,1.9,-q);K.tube(w,m.black,x,34.5,z,1.2,.6,.1,4);}bar(w,m.red,[-16,33.9,-13.4],[-6.9,33.9,-4.3],1.05,.12);for(const o of[0,1.6])bar(w,m.board,[-18.3+o,34.6,-19.8+o],[-15.2+o,34.6,-22.9+o],.4,.4);
    K.box(w,m.plant,36.7,33,31.4,3.2,1.9,2.6,-q);K.box(w,m.plant,40,32.8,34.6,4.8,1.3,1.1,-q);K.box(w,m.board,40.3,32.7,38.4,2.5,1.3,1.5,q);for(const o of[0,.3,.6,.9])pipe(w,m.grp,[[33.6+o,32.5,31.4-o],[39.4+o,32.5,37.2-o]],.09);K.box(w,m.plant,45.4,32.4,37.6,3.4,.7,1.9,-q);
  };
})();
