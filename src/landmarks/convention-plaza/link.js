// The atrium link of 2009 between the old wing and the new wing, whole: a block of halls that hangs over the roads
// (underside 8.6 m), stepping back to a roof garden at 52 m under two arched trusses. Plan, steps and trusses: official
// 3D model. Boards, fins and the stone foot on the west side: photograph of January 2019. East side: March 2021.
// It closes itself on the line where the new wing (hkcec) begins; that line is in `shut`. A degree of latitude is 0.4 %
// longer on the map than on the ground, so the new wing stands 1 m further north there than in the official model: `shift`
// carries the link on to it.
window.CONVENTION_PLAZA=window.CONVENTION_PLAZA||{};
window.CONVENTION_PLAZA.link=K=>{
  const{m,wall,flat,quad,B,beam,link:g}=K,foot=8.6,top=37.3;
  const run=(pts,rows)=>{for(let i=1;i<pts.length;i++)wall(pts[i-1],pts[i],rows,{g});};
  const on=(pts,z)=>{const i=Math.max(1,pts.findIndex((p,k)=>k&&(pts[k-1][1]-z)*(p[1]-z)<=0)),[a,b]=[pts[i-1],pts[i]];return a[0]+(b[0]-a[0])*(z-a[1])/(b[1]-a[1]);};
  // Outlines, north to south on the west, south to north on the east.
  const west=[[-44.3,-162.3],[-43.7,-114],[-42.4,-95.6],[-40.5,-69.6],[-38.3,-51],[-37.6,-47.6]];
  const east=[[78.7,-47.6],[79.6,-101.5],[86.5,-114],[92,-126],[97,-137],[102,-149],[106,-162],[109.1,-174.1],[109.35,-175.1]];
  // The stone foot runs on outside the glass of the new wing and narrows to an end .8 m wide (official model; October 2020).
  const shift=1,corner=[-38.2,-160.7],base=[[-47.15,-195.1],[-46.3,-164.5],[-44.3,-114]],wing=[corner,[-38.16,-161.7],[-44.46,-189.9],[-46.48,-195.1]];
  const shut=[[109.35,-174.1],[97,-174],[91,-174],[77,-159],[54,-160],[7,-160],[4,-160],[-15,-150],[-26,-160],[-38.1,-160.65]].map(([x,z])=>[x,z-shift]);

  K.linkLines={west,east,base,wing};

  // ---- West side: glass behind white boards; north of z −114 a foot of stone and dark glass in front ----
  const upper=f=>[[f,36.7,m.green],[36.7,top,m.white]];
  const bend=west.findIndex(p=>p[1]===-114);
  run(west.slice(0,bend+1),upper(18.3));run(west.slice(bend),[[foot,10.4,m.white],...upper(10.4)]);run([corner,west[0]],upper(18.3));run([wing[1],corner],[[18.3,top,m.seam]]);
  const stoneFoot=[[foot,9.9,m.render],[9.9,16.3,m.strip],[16.3,18.3,m.render]];
  run(base,stoneFoot);run([base[2],west[bend]],stoneFoot);run(wing.slice(1),[[foot,18.3,m.render]]);run([wing[3],base[0]],stoneFoot);flat(m.render,[...base,...west.slice(0,bend+1).reverse(),...wing],18.3,{g});
  for(const y of[11.9,14.1])for(let i=1;i<base.length;i++)beam(g,m.grey,[base[i-1][0]-.05,y,base[i-1][1]],[base[i][0]-.05,y,base[i][1]],.12,.12);
  // A board along the wall between two z, standing off the glass.
  const board=(y0,y1,zs,ze,off,thick,k=m.white)=>{
    const p=[[on(west,zs),zs],...west.filter(q=>q[1]>zs&&q[1]<ze),[on(west,ze),ze]];
    for(let i=1;i<p.length;i++)beam(g,k,[p[i-1][0]-off,(y0+y1)/2,p[i-1][1]],[p[i][0]-off,(y0+y1)/2,p[i][1]],thick,y1-y0);
  };
  const round=(y0,y1,off,thick)=>beam(g,m.white,[corner[0],(y0+y1)/2,corner[1]-off],[west[0][0]-off,(y0+y1)/2,west[0][1]-off],thick,y1-y0);
  // Fifteen places 1.335 m apart, .65 m high; one is left out. The lower six stop at the stone foot, and towards the old
  // wing they end one after another.
  for(let i=0;i<15;i++){
    if(i===9)continue;
    const y=13.7+1.335*i,n=i<6?-113.9:-162.2,s=i%4===2?-88:i===0||i===4?-80:-64;
    board(y,y+.65,n,s,.32,.2);if(n<-160)round(y,y+.65,.32,.2);
  }
  for(let i=0;i<5;i++){const y=33.7+.55*i;board(y,y+.08,-162.2,-51.5,.2,.08);round(y,y+.08,.2,.08);}
  for(let i=0;i<29;i++)board(11.5+.83*i,11.65+.83*i,-64,-51.5,.28,.3);
  // Three white fins, like wings, reaching past the north corner. Outline: rays of the photograph of January 2019 cut with the
  // height of each fin; they come back to the short north wall halfway, 3 m clear of the glass of the new wing.
  for(const y of[29.6,24.5,19.3]){
    const p=[[-44.1,-148],[-44.7,-148],[-45.3,-155],[-45.6,-167.6],[-45,-169.4],[-43.7,-168.8],[-42.8,-166.8],[-41.8,-163.6],[-41,-161.43],[-44.3,-162.3]];
    K.prism(m.white,p,y,y+.5,{g,under:true});
  }

  // ---- East side: stone at the old wing, then bands of louvre, glass and white that swing out to the harbour ----
  const two=h=>[[h-1.6,h,m.seam],[h-2.6,h-1.6,m.grey],[h-3.1,h-2.6,m.white],[h-4.3,h-3.1,m.green],[h-5.7,h-4.3,m.seam],[h-6.6,h-5.7,m.grey],[h-7.6,h-6.6,m.white]];
  const bands=[[foot,9.6,m.white],[9.6,10.5,m.grey],[10.5,12,m.seam],...two(19.6),...two(27.2),...two(34.8),[34.8,top,m.render]].map(r=>[...r]).sort((p,q)=>p[0]-q[0]);
  const at=z=>[on(east,z),z],stone=[[foot,top,m.render]];
  run([east[0],at(-79.5)],stone);run([at(-79.5),at(-87)],[[foot,33.2,m.render],[33.2,34.8,m.seam],[34.8,top,m.render]]);run([at(-87),east[1]],bands.map(([a,b,k])=>[a,b,k===m.green?m.render:k]));run(east.slice(1),bands);
  const darks=[12,15.5-.2,19.6,22.9,27.2,30.5];
  for(const y of darks)beam(g,m.white,[at(-70)[0]+.12,y-.8,-70],[at(-87)[0]+.12,y-.8,-87],.24,1.6);
  // White rods in front of the dark rows.
  const sweep=[at(-87),...east.slice(1)];
  for(const y of[...darks,34.8])for(const d of[.75,1.05,1.35])for(let i=1;i<sweep.length;i++)beam(g,m.white,[sweep[i-1][0]+.14,y-d,sweep[i-1][1]],[sweep[i][0]+.14,y-d,sweep[i][1]],.09,.09);

  // ---- The line where the new wing begins ----
  run(shut.slice(0,2),bands);run(shut.slice(1,5),[[foot,40.4,m.grey]]);run(shut.slice(4,6),[[foot,47.9,m.grey]]);run(shut.slice(5,9),[[foot,40.4,m.grey]]);run(shut.slice(8),[[foot,40.4,m.grey]]);run([shut[9],[-41.6,-161.6]],[[top,40.4,m.grey]]);
  const whole=[...west,...east,...shut.slice(1,-1),wing[1],corner];
  run([west[west.length-1],east[0]],[[foot,top,m.render]]);flat(m.render,whole,top,{g});
  flat(m.under,[...west.slice(bend),...east,...shut.slice(1),...wing.slice(1),...base],foot,{g,down:true});

  // ---- Steps back ----
  const second=[[-41.6,-161.6],[-40.2,-95],[-38.8,-86],[-35.6,-84],[-33,-50]],n2=[[76,-134.5],[84,-135.5],[90.5,-148],[95.5,-160],[97,-174-shift]];
  run(second,[[top,40.4,m.render]]);run([[-33,-50],[-30.2,-50]],[[top,40.4,m.render]]);run(n2,[[top,40.4,m.groove]]);
  flat(m.render,[...second,[76,-50],...n2,...shut.slice(2)],40.4,{g});
  const t3=[[-31.5,-140.5],[-30.2,-50],[76,-50],[76,-136],[54,-136],[54,-160-shift],[7,-160-shift],[7,-140.5]],third=(f,k)=>[[f,47.9,k]];
  run([t3[0],[-31.4,-137]],third(40.4,m.groove));run([[-31.4,-137],[-30.3,-58.3]],[[40.4,41.7,m.groove],[41.7,45,m.green],[45,47.9,m.groove]]);run([[-30.3,-58.3],t3[1]],third(40.4,m.groove));
  for(const y of[42.5,43.4,44.3])beam(g,m.white,[-31.6,y,-137],[-30.5,y,-58.3],.15,.12);
  run([t3[1],t3[2]],third(top,m.grey));run([t3[2],[76,-136]],[[top,41.2,m.groove],[41.2,47.9,m.grey]]);run([t3[3],t3[4],t3[5]],third(40.4,m.groove));run([t3[6],t3[7],t3[0]],third(40.4,m.groove));flat(m.plant,t3,47.9,{g});
  const t4=[[-19.3,-136],[-20.2,-65.9],[76,-65.9],[76,-136]];
  run([...t4,t4[0]],[[47.9,52.9,m.groove]]);flat(m.terrace,t4,52,{g});
  for(const[a,b]of[[t4[0],t4[1]],[t4[1],t4[2]],[t4[3],t4[0]]])beam(g,m.grey,[a[0]*.998,52.5,a[1]],[b[0]*.998,52.5,b[1]],.3,.9);beam(g,m.grey,[75.78,52.5,-65.9],[75.78,52.5,-136],.3,.9);
  // Window strips, the pale panel and the corner window of the east side.
  B(m.dark,75.9,76.06,42.9,44.1,-126,-87,g);B(m.dark,75.9,76.06,48.3,49.4,-126,-87,g);B(m.render,75.9,76.08,39.3,45.2,-76,-65,g);B(m.dark,75.9,76.08,40,43.8,-64.6,-55.2,g);

  // ---- Roof garden: lawns in two bows round two leaves ----
  const lawns=[
    [[57.1,-67],[43.7,-67],[43.8,-70.6],[50.1,-78.7],[60.9,-75.3]],[[62.1,-77.4],[51.5,-81.1],[54.8,-87.2],[63.7,-82.5]],
    [[64.9,-84.8],[56.3,-89.1],[61.1,-98.7],[63.9,-108.4],[63.1,-116.9],[60.7,-123.2],[55,-129.3],[47.3,-134],[58,-133.9],[65.3,-126.6],[70.1,-116.2],[70.9,-105.6],[69.1,-94.9]],
    [[37,-83.6],[30,-78.4],[19.5,-76.5],[12.6,-76.7],[7.5,-81.5],[5.9,-87.2],[6.8,-94.7],[10.5,-101.9]],[[46.7,-95],[23,-115.3],[25.2,-119.4],[34.1,-122.1],[44.2,-122.3],[50.3,-117.8],[52.6,-111],[51.1,-102.4]],
    [[14.7,-73.1],[5.8,-73.2],[-2.4,-76.7],[-8.6,-83.3],[-11.4,-90.6],[-10.4,-101.3],[-5.8,-115.9],[-1,-111.6],[-5.8,-101.5],[-7.1,-91.9],[-4.8,-83.5],[1.3,-77.4],[8.9,-74.6]],
    [[.5,-113.6],[-4.6,-118.4],[-.2,-126.3],[4.9,-133.8],[11.4,-124.8]],[[13.6,-126.5],[8.1,-134.8],[25.5,-133],[19.3,-130]]];
  for(const p of lawns)flat(m.lawn,p,52.12,{g});

  // ---- Two arched trusses, 27 m apart, from the old wing to the roof of the new one ----
  const arch=[[-53,55.6],[-58,57.4],[-64,59.6],[-70.2,62.1],[-77,63.9],[-84,65.3],[-90.5,66.4],[-97.4,66.9],[-104,67.1],[-111,66.9],[-118,66.3],[-124.5,65.2],[-131,63.8],[-138,61.9],[-146,58.9],[-153,55.6]],posts=[-70.2,-84,-97.4,-111,-124.5,-138];
  const high=z=>arch.find(p=>p[0]===z)[1];
  for(const x of[16.3,43.2]){
    for(let i=1;i<arch.length;i++)beam(g,m.white,[x,arch[i-1][1],arch[i-1][0]],[x,arch[i][1],arch[i][0]],1.3,1.5);
    posts.forEach((z,i)=>{const f=z<-136?47.9:52;B(m.render,x-.6,x+.6,f,high(z)-.4,z-.9,z+.9,g);if(i<5)beam(g,m.post,[x,high(z)-.6,z-.6],[x,52.2,posts[i+1]+1.2],1,1.1);});
    beam(g,m.post,[x,55,-53],[x,52.3,-65],1,1.1);
    for(const z of[-52.2,-54.2])B(m.render,x-.5,x+.5,47.9,55.2,z-.3,z+.3,g);B(m.render,x-.9,x+.9,47.9,55.4,-154,-152.2,g);
  }
  for(const z of posts)beam(g,m.post,[16.3,high(z),z],[43.2,high(z),z],.5,.6);

  // ---- What stands on the street under it: stairs and lifts, and the great column below the east truss ----
  const G=K.ground;
  for(const[x0,x1,z0,z1]of[[-20.7,-15.6,-82.6,-66.1],[-13.7,-1.9,-68.7,-66.1],[29.4,46.9,-76.7,-66.2],[68.7,76,-71.8,-66.1],[-38.9,-36.2,-71.8,-68.9],[41.9,44.9,-157,-153.9]])B(m.render,x0,x1,0,foot,z0,z1,G);
};
