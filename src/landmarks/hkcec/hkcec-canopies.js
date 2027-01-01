// The canopies hung from rods over the two drives, and the slatted one round the west corner.
(window.HKCEC_WING=window.HKCEC_WING||{}).canopies=K=>{
  const{m,far,quad,tube,beam,body,box,line,wall,flat}=K;
  // A slab with a sloping surface: rows of [inner point, outer point].
  const slab=(k,rows,h,u=m.slat)=>{const d=p=>[p[0],p[1]-h,p[2]];
    for(let i=1;i<rows.length;i++){const[a,b]=rows[i-1],[q,c]=rows[i];quad(k,a,b,c,q);quad(u,d(a),d(q),d(c),d(b));quad(m.rim,d(b),d(c),c,b);quad(m.rim,d(q),d(a),a,q);}
    for(const[r,s]of[[rows[0],0],[rows.at(-1),1]]){const[a,b]=s?r:[r[1],r[0]];quad(m.rim,d(b),d(a),a,b);}};
  const sample=(n,z0,z1,inX,inY,outX,outY)=>Array.from({length:n+1},(_,i)=>{const z=z0+(z1-z0)*i/n;return[[line(inX,z,0,1),line(inY,z,0,1),z],[line(outX,z,0,1),line(outY,z,0,1),z]];});

  // East, over the entrance drive: low and flat to the north, swept up to the south end.
  // Close by the slats, ribs and rods are built one by one in close/hkcec-lattice.js from the same lines.
  const C=K.canopy={};
  C.east=sample(far?8:20,-62,-6,[[-62,-92.6],[-48,-91],[-32,-93],[-20,-94],[-6,-94.5]],[[-62,12.6],[-52,12.9],[-40,12.6],[-24,12.3],[-6,12.3]],[[-62,-96.8],[-56,-99],[-48,-100],[-40,-101],[-28,-101.6],[-16,-100.4],[-6,-98.2]],[[-62,13.9],[-56,15.3],[-48,15.8],[-40,15.4],[-28,13.7],[-16,12.8],[-6,12.3]]);slab(m.hood,C.east,.5,m.hoodUnder);
  for(const z of[-53,-40,-27,-13]){const x=line([[-62,-99],[-40,-101],[-16,-100.4],[-6,-98.2]],z,0,1)+1.6,y=line([[-62,14],[-48,15.3],[-40,14.9],[-28,13.4],[-6,12.3]],z,0,1),w=line([[-77.7,-85.1],[-50.4,-90.4],[-17.3,-94],[.7,-94.8]],z,0,1);
    for(const s of[-3.2,3.2]){beam(body,m.steel,[w,19.5,z],[x,y,z+s],.12);beam(body,m.steel,[w,8.6,z],[x,y-.5,z+s],.12);}}

  // West, along the louvred box.
  const wallX=[[3.9,79.4],[10.1,76.6],[25.7,74.4],[47.6,69.7],[80,59.3]];
  C.west=sample(far?8:36,-3,69,[[-3,80.4],[10,77.6],[25.7,75.2],[47.6,70.3],[69,63.5]],[[-3,25.6],[15,25.7],[35,25.9],[50,25.6],[69,25]],[[-3,83.6],[10,82.4],[25.7,80.2],[47.6,75],[69,68.4]],[[-3,26],[10,26.3],[25.7,27.2],[47.6,28.4],[60,28.3],[69,27.4]]);if(far)slab(m.slat,C.west,.45);
  for(const z of[64,51,37,24,10]){const w=line(wallX,z,0,1),x=w+4.2,y=line([[-3,26],[25,27],[47.6,28.2],[69,27.2]],z,0,1);
    for(const s of[-3.4,3.4]){beam(body,m.steel,[w,31.2,z],[x,y,z+s],.2);beam(body,m.steel,[w,21,z],[x,y-.5,z+s],.2);}}

  // Round the corner: two sloping strips of slats meeting at the point, held by three posts.
  const A=[[[61.8,42.8,39],[64,42.4,47]],[[88.4,30.4,-15.6],[100.5,26.9,-28.7]]],B=[[[88.4,30.4,-15.6],[100.5,26.9,-28.7]],[[85.4,30.2,-35.4],[95.6,28,-37.7]],[[78.7,31.2,-56.1],[86.6,30,-54.6]],[[75.8,32.6,-72],[78.6,32.4,-71]]];
  C.corner=[A,B];if(far){slab(m.slat,A,.9);slab(m.slat,B,.9);}
  for(const[x,z,y]of[[94.6,-29,27.9],[89.6,-43,28.6],[84.3,-57,29.6]])tube(body,m.steel,x,y/2,z,.3,y);

  // Entrance canopies at the foot of the lobby and of the louvred box.
  const low=[[88.4,-15.8],[85.4,-35.4],[78.7,-56.1]],out=[[91.6,-16.4],[88.2,-36.2],[81.3,-57.4]];
  slab(m.dark,low.map((p,i)=>[[p[0],5.7,p[1]],[out[i][0],5.7,out[i][1]]]),1.1);
  slab(m.grey,[[[61.6,6.1,78],[66.4,6.1,78]],[[69.3,6.1,50.5],[74.3,6.1,50.5]]],.4);
};
