// The annex of 2018 from Harbour Road and from the street on its west: the school's name on the end wall, pipes and the open
// stair at the foot, louvres and doors of the plant rooms, screens on the roof. Photographs of 2022-11.
(()=>{
  const S=window.HKAPA=window.HKAPA||{};
  S.north=K=>{
    const{G:{annex:a},m,bar,quad,on,pipe,letters}=K,R=m.annex;
    // Name board on the end wall, 3.6 × 1.2 m, its right edge 1 m from the corner (2022-11, worked out from the lens and the joints).
    // The school's emblem is left off; the stone plaque below carries names of persons and stays blank.
    const z=-58.675,X=s=>39.35+s,q=(s0,s1,y0,y1,d)=>quad(a,m.board,[X(s1),y0,z-d],[X(s0),y0,z-d],[X(s0),y1,z-d],[X(s1),y1,z-d]);
    bar(a,m.boardEdge,[X(1.02),2.72,z-.08],[X(4.64),2.72,z-.08],.16,.1);bar(a,m.boardEdge,[X(1.02),3.3,z-.05],[X(4.64),3.3,z-.05],.1,1.18);q(1.02,4.64,2.77,3.89,.105);
    for(const s of[2.2,3.4])K.beam(a,m.boardEdge,[X(s),2.78,z-.106],[X(s),3.88,z-.106],.008,.004);
    bar(a,m.grey,[X(2.18),1.42,z-.03],[X(3.48),1.42,z-.03],.06,.64);
    const say=(text,s,y,h,w,font,colour)=>letters({text,font,weight:500,at:[X(s),y,z-.11],height:h,width:w,depth:.025,off:.015,colour,turn:Math.PI}),EN="'Gill Sans','Gill Sans MT',Calibri,'Trebuchet MS',sans-serif",ZH="'Songti TC','PMingLiU','Noto Serif TC',serif",BR="'Kaiti TC',STKaiti,'BiauKai','DFKai-SB',KaiTi,serif";
    say("演",4.05,3.48,.44,.42,BR,"#23282f");say("藝",3.68,3.14,.46,.44,BR,"#23282f");
    say("The Hong Kong Academy",2.72,3.58,.17,1.68,EN,"#8a5348");say("for",2.72,3.39,.12,null,EN,"#8a5348");say("Performing Arts",2.72,3.22,.17,1.08,EN,"#8a5348");say("香港演藝學院",2.74,2.99,.17,1.36,ZH,"#8a5348");
    // Two lagged pipes: out from the roof beside the annex, down its east end, in under the floor.
    for(const[x,u,y,w]of[[97.45,-36.05,11.15,7.05],[97.45,-35.15,10.35,7.05]])pipe(a,m.pipe,[[x,-29.5,y],[x,u+.25,y],[x,u,y-.25],[x,u,w+.3],[x,u-.3,w],[x,-38.6,w],[x-.7,-39.1,w]].map(([x,z,y])=>[x,y,z]),.27,14);
    for(const z_ of[-31.5,-33.8])for(const y of[10.9,10.1])bar(a,m.frame,[96.7,y-.08,z_],[97.6,y-.08,z_],.08,.1);
    for(const x of[96.9,97.5]){pipe(a,m.pipe,[[x,3,-38.9],[x,6.6,-38.9]],.24,12);}
    // Stair to the plant deck: one straight flight of concrete with a beam below it.
    {const n=22,A=[94.6,1.1,-31.2],B=[94.6,5.3,-37];bar(a,R,A,B,1.5,.3);for(let i=0;i<n;i++){const t=(i+.5)/n;bar(a,R,[93.9,A[1]+.2+(B[1]-A[1])*t,A[2]+(B[2]-A[2])*t],[95.3,A[1]+.2+(B[1]-A[1])*t,A[2]+(B[2]-A[2])*t],.27,.19);}for(const x of[93.85,95.35])pipe(a,m.steel,[[x,2.3,-31.2],[x,6.5,-37]],.025);}
    // Doors, louvres, downpipes and lamps of the plant rooms under the floor.
    const F=on([93.4,-33.8],[83.1,-43]),G=on([83.1,-43],[80.2,-45.9]);
    for(const[u0,u1,y0,y1,k]of[[1.2,2.1,.1,2.4,m.door],[3.4,4.2,3.9,4.7,m.louvre],[5,5.9,.1,2.3,m.door],[8,10.6,.1,3.2,m.brown],[11.2,12.6,3.4,4.8,m.louvre]])quad(a,k,F(u0,y0,.03),F(u1,y0,.03),F(u1,y1,.03),F(u0,y1,.03));
    for(const u of[2.7,7.2]){pipe(a,m.frame,[F(u,0,.2),F(u,8.9,.2)],.1);pipe(a,m.red,[F(u+.45,0,.2),F(u+.45,6,.2)],.06);}pipe(a,m.pipe,[F(.5,6.4,.6),F(8,6.4,.6)],.28,12);pipe(a,m.red,[F(.3,4.9,.5),F(12,4.9,.5)],.05);
    for(const u of[4.6,9.3])bar(a,m.warm,F(u,5.2,.1),F(u+.5,5.2,.1),.14,.12);for(const u of[.6,1.1,1.6])pipe(a,m.black,[G(u,2,.2),G(u,5,.2)],.07);
    // Roofs: low rail of planting along the east block, tanks and cooling units behind the screens (from the official model's roof; kinds inferred).
    K.grow.shrubs([[96.1,43.9,-39.9],[82.3,43.9,-53.7]],{height:.95,width:.5,kind:"green",seed:8});
    for(const[x,z_,w,h,d]of[[72,-42,4,2.2,2.6],[76.5,-42,3,2.2,2.6],[72,-48,5,1.8,3],[56,-54.5,4.5,2,2.4],[61.5,-54.5,3.6,2,2.4],[41,-54.5,4,1.6,2.4]]){const y=x>68?54.4:x<45?52:47.5;K.box(a,m.plant,x,y+h/2+.2,z_,w,h,d);for(let k=0;k<Math.floor(w/1.3);k++)K.tube(a,m.black,x-w/2+.8+1.3*k,y+h+.24,z_,.5,.1,.5,16);quad(a,m.louvre,[x-w/2+.1,y+.5,z_+d/2+.02],[x+w/2-.1,y+.5,z_+d/2+.02],[x+w/2-.1,y+h-.1,z_+d/2+.02],[x-w/2+.1,y+h-.1,z_+d/2+.02]);}
  };
})();
