// The annex of 2018 from Harbour Road and from the street on its west: the school's name on the end wall, pipes and the open
// stair at the foot, louvres and doors of the plant rooms, screens on the roof. Photographs of 2022-11.
(()=>{
  const S=window.HKAPA=window.HKAPA||{};
  S.north=K=>{
    const{G:{annex:a},m,bar,quad,on,pipe}=K,pi4=Math.PI/4;
    // Name board on the end wall, 3.6 × 1.2 m, its right edge 1 m from the corner (2022-11, worked out from the lens and the joints).
    // The stone plaque below carries names of persons: its lines are shallow strokes that spell nothing.
    const z=-58.675,X=s=>39.35+s,q=(s0,s1,y0,y1,d)=>quad(a,m.board,[X(s1),y0,z-d],[X(s0),y0,z-d],[X(s0),y1,z-d],[X(s1),y1,z-d]);
    bar(a,m.boardEdge,[X(1.02),2.72,z-.08],[X(4.64),2.72,z-.08],.16,.1);bar(a,m.boardEdge,[X(1.02),3.3,z-.035],[X(4.64),3.3,z-.035],.07,1.18);
    K.picture(a,m.brushed,[X(4.64),z],[X(1.02),z],2.77,3.89,.112);
    bar(a,m.grey,[X(2.18),1.42,z-.02],[X(3.48),1.42,z-.02],.04,.64);K.picture(a,m.plaque,[X(3.48),z],[X(2.18),z],1.1,1.74,.045);
    S.mark(K,a,{a:[X(4.64),z],b:[X(1.02),z],top:3.89,unit:.002,off:.12,ink:m.ink,brown:m.emblem,colour:"#86594f"});
    // Two lagged pipes round the south-east corner: along the south face, round it, down and in under the floor. Bright sheet with a ring at every joint.
    const lagged=(pts,r,n=14)=>{pipe(a,m.pipe,pts,r,n);for(let i=1;i<pts.length;i++){const[p,q]=[pts[i-1],pts[i]],l=Math.hypot(q[0]-p[0],q[1]-p[1],q[2]-p[2]),c=Math.max(1,Math.round(l/.95));for(let k=0;k<=c;k++){const t=j=>p[j]+(q[j]-p[j])*(k+(k?-.02:.02))/c,e=.03/l;pipe(a,m.ring,[[t(0)-(q[0]-p[0])*e,t(1)-(q[1]-p[1])*e,t(2)-(q[2]-p[2])*e],[t(0)+(q[0]-p[0])*e,t(1)+(q[1]-p[1])*e,t(2)+(q[2]-p[2])*e]],r*1.035,n);}}};
    for(const[y,x,z_,w]of[[11.05,97.2,-36.75,6.95],[10.15,97.15,-35.95,6.95]])lagged([[92.7,y,-31.98],[x-.4,y,-31.98],[x-.1,y,-32.1],[x,y,-32.4],[x,y,z_+.35],[x,y-.1,z_+.1],[x,y-.4,z_],[x,w+.4,z_],[x-.1,w+.1,z_],[x-.4,w,z_],[94.6,w,z_]],.28);
    for(const[x,z_]of[[97.2,-33.4],[97.2,-35.2]])for(const y of[10.72,9.82])bar(a,m.frame,[96.65,y,z_],[97.55,y,z_],.07,.09);for(const y of[8.6,10.4])bar(a,m.frame,[96.7,y-.9,-36.4],[97.6,y-.9,-36.4],.09,.07);
    for(const z_ of[-36.6,-37.15])lagged([[96.95,2.9,z_],[96.95,6.5,z_],[96.5,6.9,z_],[95,6.9,z_]],.2,12);
    // Steps behind the tiled side of the stair, in three flights.
    for(const[z0,y0,z1,y1,n]of[[-17.5,.1,-22.7,3.35,20],[-23.6,3.35,-27.8,5.85,15],[-28.6,5.85,-31.6,7.75,11]]){for(let i=0;i<n;i++){const t=(i+.5)/n,y=y0+(y1-y0)*(i+1)/n;K.box(a,m.fresh,93.15,y-.14,z0+(z1-z0)*t,.9,.28,(z0-z1)/n+.02);}quad(a,m.fresh,[93.61,y0-.36,z0],[92.7,y0-.36,z0],[92.7,y1-.36,z1],[93.61,y1-.36,z1]);bar(a,m.fresh,[93.15,y1-.14,z1],[93.15,y1-.14,z1-(z1>-31?.8:.95)],.9,.28);}
    for(const[p,q]of[[[-17.5,.1],[-22.7,3.35]],[[-23.6,3.35],[-27.8,5.85]],[[-28.6,5.85],[-31.6,7.75]]])pipe(a,m.steel,[[92.85,p[1]+1,p[0]],[92.85,q[1]+1,q[0]]],.02);
    // Plant rooms under the floor. The ramp climbs to about 2.9 m here. Places from the official model (its pictures undated); louvres, bronze
    // doors, lamp and dark pipes also on the photograph of 2022-11.
    const F=on([93.4,-33.8],[83.1,-43]),G=on([83.1,-43],[80.2,-45.9]),E=(k,f,u0,u1,y0,y1,d=.04)=>quad(a,k,f(u0,y0,d),f(u1,y0,d),f(u1,y1,d),f(u0,y1,d)),frame=(f,u0,u1,y0,y1,k=m.frame)=>{for(const y of[y0,y1])bar(a,k,f(u0,y,.05),f(u1,y,.05),.1,.06);for(const u of[u0,u1])K.beam(a,k,f(u,y0,.05),f(u,y1,.05),.06,.1);};
    for(const[f,u0,u1,y0,y1,k]of[[F,.35,1.5,2.9,5.1,m.door],[F,6.5,7.2,6.5,7.6,m.louvre],[F,7.6,8.5,2.9,5.5,m.wallpaint],[F,10.6,11.9,6.6,7.75,m.louvre],[F,11.2,13.5,2.9,6.2,m.brown],[G,.15,1.2,6.2,7.75,m.louvre],[G,.15,1.3,3.2,4.5,m.louvre],[G,2,3.3,2.9,5.3,m.board]]){E(k,f,u0,u1,y0,y1);frame(f,u0,u1,y0,y1);}
    K.beam(a,m.black,F(12.35,2.9,.06),F(12.35,6.2,.06),.03,.03);for(const u of[12.2,12.5])pipe(a,m.steel,[F(u,4,.1),F(u,4.5,.1)],.02);for(const[u,y]of[[11.5,5],[12.8,5.1],[2.3,4.6]])E(m.board,u<3?G:F,u,u+.5,y,y+.3,.06);
    for(const[u,r,k]of[[2,.12,m.red],[2.5,.17,m.frame],[3.2,.1,m.red],[4.6,.24,m.pipe],[5.15,.12,m.brown],[5.5,.1,m.frame]])pipe(a,k,[F(u,2.5,.35),F(u,8.9,.35)],r,10);
    pipe(a,m.grp,[F(-.2,7.9,.8),F(4.7,7.9,.8)],.24,12);pipe(a,m.frame,[F(-.2,8.6,1.6),F(13,8.6,1.6)],.16,10);pipe(a,m.red,[F(0,5.6,.55),F(6,5.6,.55)],.06);pipe(a,m.red,[F(6,8.2,.5),F(13.5,8.2,.5)],.05);
    for(const u of[5.9,9.6])bar(a,m.warm,F(u,8.3,.25),F(u+.9,8.3,.25),.16,.1);for(const u of[.4,.75,1.1])pipe(a,m.black,[G(u+2.9,2.5,.25),G(u+2.9,5.2,.25)],.07);K.box(a,m.board,...G(1.7,3.6,.5),.9,1.5,.7,pi4);K.box(a,m.red,...G(1.75,3.2,.9),.5,.25,.06,pi4);
    // Vehicle entrance on Harbour Road (2022-11-15): grey pipes under the edge of the theatre and hung below the annex, plant box and the small
    // white board with the name. The mural, its stripes and the steel shutter are on the official model only.
    for(const[y,r,d]of[[6.28,.15,.32],[5.86,.15,.3],[6.72,.05,.14],[6.86,.05,.14]]){const q=on([31,-42.8],[19,-54.8]);pipe(a,m.grp,[q(4.3,y,d),q(16.5,y,d),q(16.75+d*.3,y-.15,d),q(16.8+d*.3,y-.4,d),q(16.8+d*.3,0,d)],r,12);if(r>.1)for(let u=5;u<16;u+=1.9)pipe(a,m.ring,[q(u-.04,y,d),q(u+.04,y,d)],r+.02,12);}
    lagged([[40,8.45,-54.4],[34.9,8.45,-56.9],[34.6,8.4,-56.9],[34.5,8.3,-56.6],[34.5,8.05,-52.6]],.15,12);pipe(a,m.grp,[[40,8.75,-53.8],[35.3,8.75,-56.1]],.05);for(const[x,z_]of[[39,-54.9],[36.6,-56.1],[34.5,-56.2],[34.5,-53.4]])for(const o of[-.22,.22])pipe(a,m.frame,[[x+o,8.1,z_],[x+o,9.2,z_]],.03);
    {const q=on([34.7,-46.4],[31,-42.8]),r=on([31,-42.8],[28.3,-45.6]);E(m.purple,q,.05,5.16,.02,6.45,.03);E(m.purple,r,.02,3.9,.02,6.45,.03);
      const band=(f,k,l,u0,u1,w)=>{const c=(u,y)=>f(Math.min(l,Math.max(.03,u)),y,.06),n=12;for(let i=0;i<n;i++){const y0=.05+6.38*i/n,y1=.05+6.38*(i+1)/n,x0=u0+(u1-u0)*i/n,x1=u0+(u1-u0)*(i+1)/n;if(Math.max(x0,x1)+w<.05||Math.min(x0,x1)>l)continue;quad(a,k,c(x0,y0),c(x0+w,y0),c(x1+w,y1),c(x1,y1));}};
      for(const[u0,u1,w]of[[3.3,.1,.62],[.9,4.2,.16],[5,2.2,.16]])band(q,w>.3?m.lime:w<.17&&u0<1?m.board:m.lime,5.12,u0,u1,w);for(const[u0,u1,w]of[[2.9,.5,.55],[.2,2.6,.14],[1.9,4.3,.14]])band(r,w>.3?m.lime:m.board,3.86,u0,u1,w);
      E(m.steel,r,.5,2.9,.05,2.65,.07);frame(r,.5,2.9,.05,2.65);}
    bar(a,m.board,[20.9,3.05,-51],[34.4,3.05,-51],.1,.1);for(const x of[24,30])pipe(a,m.frame,[[x,3.05,-51],[x,7.1,-51]],.025);
    for(const[x,r]of[[46.95,.12],[47.5,.07],[48,.16],[48.6,.06]])pipe(a,x===48?m.grp:m.frame,[[x,.1,-51.75],[x,9.1,-51.75]],r,10);
    K.block(a,m.cheek,[[23.9,-56.9],[28.1,-57.1],[28.1,-56],[23.9,-55.8]],0,.95,{deck:.82,roof:m.soil,rim:.14});K.grow.shrubs([[24.4,.82,-56.3],[27.7,.82,-56.5]],{height:.75,width:.9,kind:"purple",seed:41});
    {const p=[24.35,-55.55],q=[23.5,-53.72];for(const[x,z_]of[p,q])K.beam(a,m.frame,[x,0,z_],[x,2.32,z_],.07);for(const y of[.98,2.32])bar(a,m.frame,[p[0],y,p[1]],[q[0],y,q[1]],.06,.06);const e=[[p[0],1,p[1]],[q[0],1,q[1]],[q[0],2.3,q[1]],[p[0],2.3,p[1]]];quad(a,m.signboard,...e);quad(a,m.signboard,...[...e].reverse());
      S.mark(K,a,{a:q,b:p,top:2.27,unit:.0011,off:.015,deep:.006,ink:m.ink,brown:m.ink,colour:"#22262e"});}
    // East side: the set-back vehicle doorway round its corner and the door by the stair (official model alone).
    {const t=K.G.theatre,two=(k,...p)=>{quad(t,k,...p);quad(t,k,...[...p].reverse());},P=[[89.1,17.7],[86.6,17.7],[86.6,13.75],[90.75,13.75]];for(let i=1;i<4;i++)two(m.shade,[P[i-1][0],.05,P[i-1][1]],[P[i][0],.05,P[i][1]],[P[i][0],2.5,P[i][1]],[P[i-1][0],2.5,P[i-1][1]]);two(m.shade,...[[89.1,17.7],[86.6,17.7],[86.6,13.75],[90.75,13.75]].map(p=>[p[0],2.5,p[1]]));K.put(t,m.shade,[89.1,2.5,15.5],[89.1,2.5,17.7],[90.75,2.5,13.75]);K.put(t,m.shade,[89.1,2.5,15.5],[90.75,2.5,13.75],[89.1,2.5,17.7]);
      K.sheet(t,m.pave,[[89.1,17.7],[86.6,17.7],[86.6,13.75],[90.75,13.75],[89.1,15.5]],.06);const f=on([86.6,17.5],[86.6,14]);E(m.steel,f,.3,3.2,.05,2.3,.05);for(let y=.2;y<2.3;y+=.14)bar(t,m.grp,f(.3,y,.07),f(3.2,y,.07),.03,.03);for(const u of[.3,3.2])K.beam(t,m.frame,f(u,.05,.06),f(u,2.35,.06),.09,.1);K.tube(t,m.lamp,88,2.47,15.7,.12,.05,.12,12);
      K.nook(t,on([92.5,-11.4],[92.5,-27.9]),.95,3.25,.05,2.45,.9,{side:m.shade,leaf:m.brown});}
    // Roofs: low rail of planting along the east block, tanks and cooling units behind the screens (from the official model's roof; kinds inferred).
    K.grow.shrubs([[96.1,43.9,-39.9],[82.3,43.9,-53.7]],{height:.42,width:.5,kind:"green",seed:8});
    // Cooling plant: one bank of 28 fans in two rows north of the lift tower, its pipes and a row of small tanks; low upstands on the top roof.
    for(const x0 of[46.9,54])for(const[x,w]of[[x0+3.3,6.7]]){K.box(a,m.plant,x,49.05,-54.65,w,2.1,2.7);for(let k=0;k<7;k++)for(const z_ of[-55.2,-54.15])K.tube(a,m.black,x0+.45+.93*k,50.14,z_,.37,.1,.37,14);quad(a,m.louvre,[x0+.1,48.2,-53.27],[x0+6.5,48.2,-53.27],[x0+6.5,49.9,-53.27],[x0+.1,49.9,-53.27]);}
    for(const o of[0,.45])pipe(a,m.grp,[[54.4+o,48.6,-56],[54.4+o,49.4,-57.9+o],[63.4-o,49.4,-57.9+o],[63.4-o,49.4,-49.4-o],[66.9,49.4,-49.4-o]],.17,10);
    for(let i=0;i<8;i++)for(let j=0;j<3;j++)K.tube(a,m.plant,34.55+.62*j,46.6,-57.4+.5*i,.24,1.9,.24,10);for(let i=0;i<9;i++)K.tube(a,m.plant,47.6+.72*i,48.2,-56.9,.28,1.4,.28,10);
    for(const z_ of[-51.9,-49.9,-47.9,-45.8,-43.6,-41.5,-39.5,-37.6])K.box(a,m.tan,78.1,54.65,z_,3.9,.5,.22);for(const x of[70.1,72.1,74.1])K.box(a,m.tan,x,54.65,-54.3,.22,.5,3.6);
  };
})();
