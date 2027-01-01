// Garden side and roofs: rails and lamps of the great stairs, glass blocks, pots and seats on the terrace, the room inside the
// drum, plant and pipes on the theatre roofs. Stairs and blocks: 2022-11; terrace: 2022-11 and the school's own model of 2023-03.
(()=>{
  const S=window.HKAPA=window.HKAPA||{};
  S.yard=K=>{
    const{G:{garden:g,theatre:t,atrium:r},m,bar,quad,sheet,on,pipe,rail}=K,h=Math.SQRT1_2,Y=3.6;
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
    // Terrace: dark red pots with pink shrubs along its edge (2022-11), long seats, round planters (positions inferred).
    for(let i=0;i<15;i++){const x=-79.5+1.0*i,z=-5.2+1.0*i;if(x>-66.5)break;K.tube(g,m.pot,x+.9,Y+.3,z+.1,.36,.6,.46,16);K.grow.shrubs([[x+.7,Y+.56,z],[x+1.1,Y+.56,z+.2]],{height:.6,width:.7,kind:i%4?"purple":"light",seed:20+i});}
    for(const[x,z,a]of[[-70,-2,.78],[-63,6,.78],[-88,-19,-.78],[-82,-16,-.78]])K.box(g,m.step,x,Y+.24,z,2.6,.44,.55,a);
    // Inside the drum: raked seats and a lit stage wall, seen through the glass.
    for(let i=0;i<7;i++){const d=6+2.3*i,y=2+.42*i;for(const s of[-1,1])K.box(g,m.seat,-30-d*.5,y,-.9+s*(3+d*.55),.9,.8,4.5,s*.5);}
    // Theatre roofs: cooling units, ducts, low pipes, hatches, and the handrails that follow the edges (school's model, official roof picture).
    const unit=(x,z,y,w,h_,d,a=0)=>{K.box(t,m.plant,x,y+h_/2+.15,z,w,h_,d,a);for(let k=0;k<Math.max(1,Math.floor(w/1.6));k++){const o=-w/2+.9+1.6*k;K.tube(t,m.black,x+o*Math.cos(a),y+h_+.2,z-o*Math.sin(a),.55,.1,.55,16);}};
    for(const q of[[30,-12,28.3,4,1.8,2.2,-.785],[34,-7.5,28.3,4,1.8,2.2,-.785],[22,-14,28.3,2.6,1.3,2,-.785],[57,-10,26.2,3.4,1.7,2.2,.785],[62,-4,26.2,3.4,1.7,2.2,.785],[78,16,24.9,3,1.5,2],[61,20,22.3,4.2,1.9,2.4,.785],[72,-31,22.1,3.6,1.8,2.2]])unit(...q);
    for(const p of[[[27,28.55,-4],[33,28.55,-10],[33,28.55,-16]],[[52,26.5,-3],[61,26.5,-12]],[[60,22.6,10],[66,22.6,16],[66,22.6,30]],[[71,22.4,-24],[71,22.4,-34]]])pipe(t,m.pipe,p,.16,10);
    const O=S.outline;for(const[poly,y]of[[O.hall,28.7],[O.side,26.6],[O.south,23.3],[O.prow,26],[O.north,24.2],[O.stage,39]]){const q=K.inset(poly,.5);for(let i=0;i<q.length;i++){const a=q[i],b=q[(i+1)%q.length],l=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.max(1,Math.round(l/2.4));for(const d of[.35,.75])K.beam(t,m.frame,[a[0],y+d,a[1]],[b[0],y+d,b[1]],.035);for(let k=0;k<n;k++)K.beam(t,m.frame,[a[0]+(b[0]-a[0])*k/n,y-.4,a[1]+(b[1]-a[1])*k/n],[a[0]+(b[0]-a[0])*k/n,y+.75,a[1]+(b[1]-a[1])*k/n],.035);}}
    for(const[x,z]of[[44,-25],[50,-18]])K.box(t,m.plant,x,38.5,z,1.6,.8,1.6,.785);pipe(t,m.frame,[[41,39.6,-27],[41,43,-27]],.04);
  };
})();
