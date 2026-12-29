// K11 MUSEA above the bands: garden decks, the stepped glass house at the west end, the two K11 ARTUS slabs. Plans: aerial photograph;
// levels: record heights 27.5, 33.1, 33.3 and 43.6 m, the rest from solved photographs (studio/landmarks/k11.md).
window.K11Roof=k=>{
  const {T,far,M,rnd,hk,std,clad,roof,artus,mall,face,block,flat,rect,lane,dress,along,picture,skin,ledge,bar,inset,wall,window_,bands,hedge,living,pane,metal}=k,P=window.HK_PROPS;
  const G=k.grove=P.grove({group:k.plants,seed:"k11"},far?"map":undefined);
  Object.assign(M,{hut:clad.tile(std("#d8d2c6",.85),{color:"#d8d2c6",grout:"#8d877d",size:[1500,3000],joint:far?0:14,bond:0,vary:.04,gloss:.02,uv:true}),brown:clad.tile(std("#a48b6f",.9),{color:"#a48b6f",grout:"#7d6853",size:[900,2400],joint:far?0:10,bond:.5,vary:.07,gloss:.02,uv:true}),
    louvre:clad.tile(std("#bbb2a6",.8),{color:"#bbb2a6",grout:"#6a635a",size:[2600,430],joint:far?30:40,bond:.5,vary:.05,gloss:.04,uv:true}),gap:std("#2c2a28",.9),tiles:clad.metal(std("#4c5b56",.2,.6),{sky:"#7fa39a",town:"#27332f",matte:.1,vary:.3,panel:[1.2,1.2],joint:14,line:"#1a201e"}),paving:clad.tile(std("#a89a86",.95),{color:"#a89a86",grout:"#7d705f",size:[1200,600],joint:far?0:8,bond:.5,vary:.06,gloss:.03,uv:true}),bark:std("#5d4a39",1)});
  // a flat-roofed hut: walls, a coping, a bed of stonecrop on it
  const hut=(pts,y0,y1,m=M.hut,top=M.sedum)=>{const area=pts.reduce((s,p,i)=>{const q=pts[(i+1)%pts.length];return s+p[0]*q[1]-q[0]*p[1];},0),q=area<0?pts:[...pts].reverse();q.forEach((p,i)=>{const w=wall(p,q[(i+1)%q.length]);w.pane(roof,m,0,w.L,y0,y1);w.pane(roof,m,0,w.L,y1-.3,y1,-.3);});flat(roof,m,pts,y1);
    const l=dress([...q,q[0]],true);flat(roof,top,q.map((_,i)=>l.at(i,-.45)),y1+.14);return q;};

  // ---- decks
  const garden=[[-4.4,-26.4],[8.8,-26],[13.8,-20.5],[12.6,-8.4],[8.2,.9],[-2,.9],[-2,54.4],[-52.6,54.4],[-52.6,-14],[-51,-21.6],[-46,-20.6],[-37.5,-23.6],[-33.2,-24.8],[-29.7,-24],[-20.4,-25.3],[-8,-26.7]];
  M.boards=clad.tile(std("#84766b",.9),{color:"#84766b",grout:"#4e443c",size:[2600,145],joint:far?0:7,bond:.5,vary:.1,gloss:.03,uv:true});flat(roof,M.boards,garden,38);
  k.flute([[-.8,31.4,0],[-2.4,31.6,.6],[-2.4,1,.6],[8.2,1]],32.9,38.7);
  flat(roof,M.paving,[[-2,1],[8.4,1],[13,-9],[14.6,-13.9],[27,-13.9],[19.9,25],[20,56.6],[-1,56.6],[-.5,44],[-.9,31.6],[-2.4,31.6]],33.1);
  {const w=wall([26.8,-14],[13.8,-14]);w.pane(roof,M.stone,0,w.L,27.5,33.4);w.pane(roof,M.rail,0,w.L,33.4,34.4,-.1);flat(roof,M.mech,[[26.8,-14],[13.8,-14],[14.6,-20],[10,-26.4],[23.4,-24.8],[27.4,-23.4]],27.5);for(const [x,z] of [[17,-21.5],[19.6,-22],[17.4,-18],[20.4,-18.4],[23.4,-19.4],[23,-16.2]])block(roof,M.hut,x-1,x+1,27.5,29.3,z-1.1,z+1.1,"u");}
  flat(roof,M.deck,[[28.6,-24.2],[36,-22.8],[38,-21.5],[38,-26],[77.4,-26],[81.4,-16.8],[82,24],[73,31],[53,41],[42,46.5],[25,51.5],[21.5,50],[20,25],[27,-14]],43.58);
  {const w=wall([62,-26],[38,-26]);w.pane(roof,M.stone,0,w.L,33.3,43.6);const v=wall([20.6,24.6],[20.6,47]);v.pane(roof,M.white,0,v.L,42.1,43.7);}
  flat(roof,M.deck,[[77,-27],[76.5,-53],[74.3,-54],[59.3,-56.5],[55.1,-56.9],[39,-52.3],[37.3,-50.3],[37.8,-27]],33.3);flat(roof,M.deck,[[38.2,-28],[33,-27.6],[28,-24],[29,-22],[38.2,-21]],33.28);
  // east wing: four white plant houses with stonecrop roofs, shrubs along the edges
  hut(rect(42.6,66.4,-50,-42.8),33.3,40.7);hut(rect(42.6,56.4,-37.4,-28.6),33.3,40.4);hut(rect(50.6,56.4,-33,-28.4),40.4,42.3);hut(rect(64.4,71.2,-40,-30.8),33.3,42.4);
  for(const [a,b] of [[[40,-51],[54,-55]],[[56,-55.6],[73,-53.4]],[[39.4,-48],[39.8,-30]],[[58,-41],[63,-30]]])G.shrubs([[a[0],34,a[1]],[b[0],34,b[1]]],{height:2.2,width:1.3,kind:rnd()<.5?"green":"light",seed:a[0]*7});
  // beds: low planting over most of every roof (04, 2020-07)
  const bed=(pts,y,h=.5)=>{const l=lane(pts,1.2,true);skin(roof,M.white,l,y,y+h);flat(roof,M.green,l.p.slice(1),y+h);};
  bed([[39.4,-49.8],[41.6,-51.4],[41.6,-29],[39.2,-29]],33.3);bed([[42,-51.8],[55,-55.4],[59,-55],[73.6,-52.4],[73.6,-44],[67.4,-44],[67.4,-50.8],[42,-50.8]],33.3);bed([[57.6,-41],[63.4,-41],[63.4,-28],[57.6,-28]],33.3);
  bed([[40,-24.6],[76,-24.6],[79.6,-16],[79.8,2],[76.6,2],[76,-7],[61,-12],[61,-19],[55,-19],[55,-10.4],[38,-10.4],[38,-19]],43.6);bed([[33,4],[78,4.6],[74,6.4],[44,18],[28,24],[27,16]],43.6);
  bed([[-45,-18.6],[-37.4,-22.2],[-33.2,-23.4],[-29.7,-22.6],[-20.4,-23.9],[-8,-25.3],[-8,-22],[-30,-20.4],[-42,-15.6]],38);bed([[-46,12],[-35,10],[-30,14],[-30,29],[-46,29]],38);
  bed([[-73.6,2],[-70.6,2],[-70,20],[-66,20.4],[-64.4,24],[-62.6,41],[-54,50],[-55,52.4],[-64,45],[-72.6,40.4],[-74.6,27]],48.28);
  if(far)bed([[-42.4,6],[-38,8.6],[-31,11.2],[-24,11.6],[-24,13],[-32,13],[-40,10.6],[-44,8]],38,.55);
  // eighth floor: huts of warm render beside the long white parapet, the greenhouse, the skylight, gardens towards the street
  hut([[31.8,-9.2],[43.4,-9.2],[43.4,2.4],[33,2.4]],43.6,47.2,M.brown);hut([[43.6,-8.8],[54,-8.8],[54,3.7],[43.6,3.7]],43.6,47.9,M.brown);hut(rect(30.6,36,-17.6,-12.4),43.6,46.8,M.brown);hut(rect(56,60,-18,-13),43.6,46.4);
  bar(roof,M.white,lane([[36.8,-21.6],[29.6,-22.8,4],[28,-13.5],[21.2,25]].reverse(),2),43.6,44.6,-.2,.2);
  if(far){block(roof,M.glass,57,65.8,43.6,46.5,-10.2,2.8,"u");}block(roof,M.white,69.4,75,43.6,44.2,-5.2,1.8,"u");flat(roof,M.rail,rect(69.9,74.5,-4.7,1.3),44.26);
  // the corridor: a lawn in its northern part only, dark stone from there to the harbour (09-2022, 12-2020)
  flat(roof,M.turf,lane([[14.6,-9],[23.6,-11.5],[22.4,-2],[20.4,5.6],[15.6,3]],2,true).p.slice(1),33.16);flat(roof,M.slate=clad.tile(std("#77706a",.8),{color:"#77706a",grout:"#4d4844",size:[2400,1200],joint:far?0:7,bond:0,vary:.08,gloss:.12,uv:true}),[[2,8.6],[20.6,9.4],[19.6,46],[19.8,56.6],[-1,56.6],[-.5,44],[-.9,31.6],[-2.4,31.6],[-2.3,9]],33.13);
  // seventh floor: the lawn, the playground and its glazed arcade, planted roofs of the cafés
  k.LAWN=[[-36,-.2],[-34,-3.9],[-27,-6],[-17.5,-6.5],[-10.4,-4.6],[-7.6,-1],[-9.6,4.8],[-12,8.4],[-22.9,8.9],[-31.3,7.2],[-35.2,4.1]];
  {const o=Array.from({length:far?12:26},(_,i)=>{const a=-i/(far?12:26)*6.2832;return [2.4+4.2*Math.cos(a),-7.8+3*Math.sin(a)];}),l=dress([...o,o[0]],true);bar(roof,M.white,l,38,38.6,-.3,0,false);flat(roof,M.green,o.map((_,i)=>l.at(i,-.3)),38.5);if(far)block(roof,M.glass,-19.9,-4.3,38,40.9,-11,-8.2,"u");}
  {const l=lane(k.LAWN,3,true);flat(roof,M.lawnEdge,l.p.slice(1).map((_,i)=>l.at(i,.5)),38.06);flat(roof,M.turf,l.p.slice(1),38.1);}
  M.play=std("#4f9d96",.8);M.playRed=std("#d0824a",.8);M.playBlue=std("#2f7fa6",.8);
  flat(roof,M.play,lane([[-29,-14],[-25,-19.6],[-14,-20.4],[-7,-18.6],[-7.6,-14],[-15,-12.6],[-22,-13]],2,true).p.slice(1),38.05);flat(roof,far?M.bronze:M.playRed,lane([[-20,-16.4],[-15,-18],[-11,-16.8],[-13,-14.6],[-18,-14.6]],1,true).p.slice(1),38.11);
  for(const [p,a,b] of [[[[-22.4,13.6],[-1.4,13],[-1.4,18.6],[-22.4,18.8]],38,39.9],[[[-18,18.8],[-2.6,18.6],[-2.6,23.4],[-18,23.6]],38,41.2],[[[-29,20],[-22.6,19.6],[-22.6,27],[-29,27.4]],38,42.6]])hut(p,a,b,M.brown);
  hut([[-6.4,-19.3],[-.6,-19],[-.8,-14],[-6.4,-14.2]],38,41.6,M.brown);hut([[-41,-19],[-36,-20],[-35.4,-14.6],[-40.4,-14]],38,42.4,M.brown);hut([[9,-18],[12,-17.6],[11.4,-12],[8,-12.4]],38,40.4,M.brown);
  if(far)for(const [x,z] of [[-47.2,-10],[-47.6,.4]])block(roof,M.dark,x-2.6,x+2.6,40.7,41,z-3.6,z+3.6);
  // the peacock, a slide on a caged stair with a steel tube winding down beside it; in full in close/k11-garden.js
  if(far){const O=[-23.6,-17.1],tube=(c,p,R)=>{const m=new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(p.map(([s,y,u=0])=>new T.Vector3(O[0]+s*.96-u*.29,y,O[1]+s*.29+u*.96))),p.length*3,R,5),c);m.name="k11_peacock";roof.add(m);};
    tube(M.playBlue,[[-.3,44.9],[.2,43.9],[1.2,43],[3,42.8]],.6);tube(M.plume=std("#2c7a4e",.6),[[2.8,42.9],[4.3,41.2],[5.8,39.6],[7.4,38.5]],.6);tube(M.hut,[0,1,2,3,4,5,6,7,8].map(i=>[-.55+Math.cos(2.2+i*1.5)*1.05,42.5-i*.46,.45+Math.sin(2.2+i*1.5)*1.05]),.31);block(roof,M.dark,-22.5,-21.7,38,42.4,-17.1,-16.3,"tu");}
  // ---- the west end (aerial plan, 03-2023, 09-2024): a glazed storey behind the timber terrace, a wider one on a bronze slab, a third
  // under the roof garden with the pool on its own cream block; south of them balconies between pale frames, a glass drum, a pergola
  {flat(roof,M.boards,[[-67,-11],[-81.4,-3.6],[-83.4,-1.6],[-85.2,8],[-87.8,13],[-85.3,23],[-85.3,48.8],[-79,48.8],[-64,48.4],[-52,55],[-52,20],[-56,-11]],35.6);
    const A=lane([[-67.6,-4],[-68.6,-6.9,.6],[-78,-.7],[-78,27.5,1.6],[-75.6,27.6]]),B=lane([[-50.2,6],[-50.2,-11.6,2.6],[-58.6,-13.6,1.5],[-78.2,-1.1,3],[-78.2,38.8,1.6],[-70,41.7],[-63,46.7],[-52.6,55]]),R=wall([-76.6,27.4],[-76.6,38.4]);
    skin(roof,M.glass,A,35.6,42.3);bar(roof,M.bronze,A,42.3,43.2,-3,.3);skin(roof,M.rail,A,43.2,44.3,.2);
    hedge(bands([[-52,-9],[-52.4,-12.2],[-58.6,-13.4],[-68.7,-6.8],[-68.6,-4]],35.6,3,{first:true}),42.2,-.3,.7);
    skin(roof,M.glass,lane([[-50.4,6],[-50.6,-11.2,2.6],[-58.6,-13,1.5],[-77.8,-.9,3],[-77.8,27.4,0],[-76.6,27.5]]),43.2,46.9);R.pane(roof,M.glass,.9,R.L,37.6,46.9);R.bar(roof,M.bronze,0,.9,43.2,46.9,0,1);for(let t=.9;t<=R.L;t+=1.44)R.bar(roof,M.lit,t-.07,t+.07,37.6,46.9,0,.14,!far,false);
    for(const [y0,y1] of [[35.6,37.8],[43.4,44.1]]){const l=lane([[-76.4,27.8],[-78.3,28.4,1.2],[-78.3,37.9,1.2],[-76.4,38.5]]);bar(roof,y0>40?M.bronze:M.stone,l,y0,y1,-1.9,0);skin(roof,M.rail,l,y1,y1+1.1,-.08);}
    bar(roof,M.bronze,B,46.9,47.8,-3,.35);wall([-76.6,38.4],[-70,41.3]).pane(roof,M.glass,0,7.2,35.6,46.9);
    for(const s of [0,1]){const q=[[-78.5+s*2,47.8,37.8],[-78.5+s*2,46.9,37.2],[-78.5+s*2,41.2,40.2],[-78.5+s*2,41.2,41.2]];face(roof,M.dark,s?q.reverse():q);if(!s)face(roof,M.bronze,[[-76.5,47.8,37.8],[-78.5,47.8,37.8],[-78.5,41.2,41.2],[-76.5,41.2,41.2]].reverse());}
    {const l=lane([[-76,37.6],[-80,38.2,2],[-80,47.4,2.6],[-73,47.6]]);skin(roof,M.glass,l,35.6,39.9);bar(roof,M.bronze,l,39.9,41.1,-6,.25);skin(roof,M.rail,l,41.1,42.2,.15);}flat(roof,M.boards,[[-79.8,38.4],[-79.8,47.2],[-64,47.4],[-70,41.4]],41.2);
    for(const [x,z] of [[-85,36.6],[-85,46.2],[-80.4,36.6],[-80.4,46.2]])block(roof,M.dark,x-.08,x+.08,35.6,38.9,z-.08,z+.08,"tu");for(const z of [36.6,39.8,43,46.2])block(roof,M.dark,-85.1,-80.3,38.7,38.95,z-.07,z+.07);for(const x of [-85,-80.4])block(roof,M.dark,x-.08,x+.08,38.7,38.95,36.6,46.2);for(let z=36.9;z<41;z+=far?.8:.4)block(roof,M.hut,-85,-80.4,38.6,38.7,z,z+.22);
    const C=lane([[-61.8,1.4],[-76.2,1.8,1.6],[-77.6,3.4,1],[-77.6,38.4,1.8],[-70,41.3],[-63,46.3],[-52.6,54.6]]),o=lane([[-52.6,-3.4],[-70,-3.6],[-77.6,-1.4,2.6],[-77.9,38.7,1.8],[-70,41.7],[-63,46.7],[-52.6,55]]);skin(roof,M.aquaGlass=pane("#59666a","#b2c2c4","#8c9fa3","#4c585a",.42,{pane:[1.45,3.5],joint:55}),C,47.8,52.4);bar(roof,M.dark,C,51.1,51.2,0,.1);bar(roof,M.bronze,o,52.4,52.9,-6,.1);skin(roof,M.rail,o,52.9,54,0);
    flat(roof,M.boards,[[-50.4,-11],[-58.6,-13],[-77.8,-1],[-77.6,38],[-52.6,54]],47.9);flat(roof,M.deck,o.p,53);flat(roof,M.boards,[[-76.4,-1.6],[-63,-2.8],[-63,9],[-76.6,9]],53.1);
    const pool=lane([[-52.6,19],[-62.3,19,1.5],[-62.3,-8.2,2.2],[-52.6,-8.2,2.2]].reverse(),2,true);skin(roof,M.cream??=std("#d9cdb4",.8),pool,47.8,53.8);flat(roof,M.cream,pool.p.slice(1),53.8);flat(roof,M.pool,rect(-60.9,-54.5,-6.4,15.4),53.84);
      for(const [p,q,y0,y1] of [[[-50.6,31],[-50.6,-8],38,47.8],[[-45,56],[-45,37],43.6,52.9],[[-45,37],[-52.8,30],43.6,52.9],[[-52.8,30],[-52.8,18],43.6,52.9]]){const w=wall(p,q);w.pane(roof,M.stone,0,w.L,y0,y1);}flat(roof,M.deck,[[-52.8,18],[-52.8,30],[-45,37],[-45,56],[-52.6,55]],52.98);
    const K=[[-71,21.8],[-65.6,21.8],[-65.6,38.6],[-67.4,38.6],[-71,36.3]];hut(K,52.9,58.2);bands(lane([[-55.3,33],[-55.3,25],[-61.2,25],[-61.2,33],[-55.3,33]],.4),52.9,4,{cap:false,foot:false});flat(roof,M.sedum,rect(-61,-55.5,25.2,32.8),61);hut([[-61,33],[-55.3,33],[-45.8,37.4],[-45.8,44.4],[-52,44.8],[-61,39.6]],52.9,58.6);
    for(const [x,z,h] of [[-68.6,8.4,7.8],[-66,11.6,7],[-70.4,13.2,6.6],[-64.6,16.4,8.6],[-69,20,8.2],[-58,21.5,7]])G.palm(x,52.9,z,h,{kind:"date",reach:2.7,tint:[.62,.68,.6],seed:x*3});
    for(const [x,z,h] of [[-73.6,26.4,4],[-74.2,31,3.6],[-74,35.6,4.6],[-72,38.8,4]])G.tree(x,52.9,z,h,{kind:"camphor",spread:h*1.05,tint:[.6,.66,.56],seed:z});
    G.shrubs([[-75,53,23],[-75.4,53,37]],{height:2.4,width:2.2,kind:"green",seed:31});G.shrubs([[-74.8,53,10],[-75,53,21]],{height:1.2,width:1.4,kind:"light",seed:32});G.shrubs([[-72,53,41],[-62.4,53,45.4],[-53,53,53.6]],{height:1.9,width:2,kind:"green",seed:33});
    for(const z of [12.8,15.9,18.9,22,25.2])parasol(-82.6,35.6,z);}
  function parasol(x,y,z){const o=Array.from({length:far?8:16},(_,i)=>{const a=-i/(far?8:16)*6.2832;return [x+1.45*Math.cos(a),z+1.45*Math.sin(a)];});flat(roof,M.white,o,y+2.6);flat(roof,M.dark,o,y+2.56,false);block(roof,M.dark,x-.04,x+.04,y,y+2.6,z-.04,z+.04,"tu");}
  for(const [x,z,h,y,kind] of [[-1,3.4,4.6,38.1],[-4.2,6.4,5.6,38.1],[2.4,-3.2,4.4,38],[-26.4,-10.4,4.2,38],[40.5,-17,5.4,43.6],[47,-15,6.2,43.6],[52,-20,5.2,43.6],[63,-15,6,43.6],[68,-18,5.6,43.6],[73,-14,5.2,43.6],[77.4,-8,4.6,43.6],[60,8,5,43.6],[53,10,4.4,43.6],[39.4,-12,4.4,43.6]])G.tree(x,y,z,h,{kind:h>5.4?"camphor":x<0?"slender":"acacia",spread:h*.85,seed:x*5+z});
  for(const [x,z,h] of [[31,19.6,6.6],[36,17,7.4],[41.4,15.6,6.2],[47.6,12.6,6.8]])G.palm(x,43.6,z,h,{kind:"date",reach:2.4,seed:x});
  for(const [a,b,h,kind] of [[[-46,-19.4],[-34,-23],1,"green"],[[-31,-22.6],[-8,-25],1,"light"],[[44,-22],[60,-22],2.4,"green"],[[62,-22],[78,-18],2.2,"light"],[[79.6,-14],[80,12],1.6,"green"],[[-20,15.8],[-3,15.6],.8,"light"],[[62,6],[78,3],1.8,"green"]])G.shrubs([[a[0],a[0]<0?38.1:43.7,a[1]],[b[0],b[0]<0?38.1:43.7,b[1]]],{height:h,width:1.5,kind,seed:a[0]*3});

  // ================= K11 ARTUS: two slabs of serviced flats, open between them up to 61.3 m (09-2022). Along both long sides the
  // balconies run out in a slow ramp, round off and drop back within three metres; floors go in pairs of one rhythm, the next pair
  // half a length on; the top five swing twice as often (03-2019, 09-2022)
  const tallLow=[[21,52.4],[83,27.8],[73,6.8],[19.4,28.6]],lowLow=[[-38,53.6],[-2.2,53.8],[-2.2,33],[-38,32.8]],both=[[-38,53.6],[14,53.4],[83,27.8],[73,6.8],[12.4,31.2],[-38,32.8]],tall=[[14.6,52.6],[83,27.8],[73,6.8],[12.6,31.2]];
  // how far the balcony stands out at a point of the edge: c along the side, o the rhythm of the floor
  let low=false; // the lower half of the street side is straight, with narrow balconies; above it short noses fade out to the right
  const swing=(x,z,a,b,o,P)=>{const k=Math.min(1,Math.max(0,(Math.abs(b)-.76)/.14));if(!k)return [0,0];const se=Math.abs(a)>.2,wave=s=>s<.7?(s/.7)**1.15:.5+.5*Math.cos((s-.7)/.3*3.1416);if(b<0){const s=(((se?(70-x)*.93:14-x)/12+o*.3)%1+1)%1;return [k*(low?-1.1:(s<.14?Math.sqrt(1-(1-s/.14)**2):(1-(s-.14)/.86)**1.3)*1.7-.85),s];}const s=(((se?(x-21)*.93-(z-52.4)*.37:x+2.2)/P+o)%1+1)%1;return [k*(wave(s)-.45)*(se?(P<9?1.15:2):1.4),s];};
  function tray(pts,o,P){const l=lane(pts,4.6,true,6),p=[],In=[],S=[0,.32,.62,.7,.77,.84,.91,far?.99:.97].filter((_,i)=>!far||i%2===0||i===3),V=far?[0,.05,.14,.6]:[0,.02,.05,.09,.14,.3,.5,.75];let q=-1,at=-9,turn=[9,9];for(let t=0;t<l.len;t+=.12){const [x,z,a,b]=along(l,t),[w,s]=swing(x,z,a,b,o,P),i=(b<0?V:S).filter(v=>v<=s).length;if(i!==q&&t-at>.35||a*turn[0]+b*turn[1]<(far?.86:.95)||t-at>9){p.push([x+a*w,z+b*w]);In.push([x-a*2.1,z-b*2.1]);q=i;at=t;turn=[a,b];}}p.push([...p[0]]);In.push(In[0]);return Object.assign(dress(p,true),{In});}
  // its deck and its underside, back to the glass
  const plate=(m,l,y,d,up)=>{for(let i=1;i<l.p.length;i++){const q=[l.at(i-1,d),l.at(i,d),l.In[i],l.In[i-1]].map(p=>[p[0],y,p[1]]);if(!up)q.reverse();const u=[l.s[i-1]/2.4,l.s[i]/2.4];face(artus,m,q,up?q.map(p=>[p[0],p[2]]):[[u[0],1],[u[1],1],[u[1],0],[u[0],0]]);}};
  const core=(pts,y0,y1)=>{const l=lane(inset(pts.concat([pts[0]]),0).slice(0,-1),3.4,true),q=dress(l.p.map((_,i)=>l.at(i,-1.95)),true);for(let i=1;i<q.p.length;i++){const A=q.R[i-1],B=q.L[i],[a,b]=[q.p[i-1],q.p[i]];face(artus,A[1]<-.7?M.north:M.suite,[[a[0],y0,a[1]],[b[0],y0,b[1]],[b[0],y1,b[1]],[a[0],y1,a[1]]],[[q.s[i-1],y0],[q.s[i],y0],[q.s[i],y1],[q.s[i-1],y1]]);}return q;};
  M.edge=std("#8b8177",.6,.2,{emissive:"#ffc873",emissiveIntensity:0});k.GLOW.push([M.edge,0,1.5]);M.trim=metal("#9c958c","#b0a99f","#756e66",{panel:[2.4,2]});M.balcony=clad.glass(std("#5f7283",.1,.1,{transparent:true,opacity:.55,depthWrite:false}),{sky:"#8d9fae",up:"#4c5b68",town:"#20272d",mirror:.24,pane:[1.15,2],at:[0,0],joint:16,line:"#a3adb0",tilt:.3,bow:.1,uv:true});
  // its edge: a pale strip, a dark groove, a narrower lip, a dark line; the underside is pale at the lip and dark at the glass (09-2022)
  const lines=picture(8,64,(c,w,h)=>{c.fillStyle="#fff";c.fillRect(0,0,w,h);c.fillStyle="#0c0c0c";for(const [y,t] of [[0,4],[28,6],[56,8]])c.fillRect(0,y,w,t);}),fade=picture(64,64,(c,w,h)=>{const l=c.createLinearGradient(0,0,0,h);[[0,"#2a2826"],[.45,"#847d76"],[1,"#d8d0c6"]].forEach(([t,q])=>l.addColorStop(t,q));c.fillStyle=l;c.fillRect(0,0,w,h);c.fillStyle="rgba(0,0,0,.3)";c.fillRect(0,0,1.5,h);});
  fade.wrapS=T.RepeatWrapping;M.lip=std("#cbc4ba",.55,.1,{map:lines,emissive:"#c98a3c",emissiveMap:lines,emissiveIntensity:0});k.GLOW.push([M.lip,0,.3]);M.eave=std("#8f857c",.8,0,{map:fade,emissive:"#8f857c",emissiveMap:fade,emissiveIntensity:.34});
  const edge=(l,y0,y1,d=0)=>{for(let i=1;i<l.p.length;i++){const a=l.at(i-1,d),b=l.at(i,d),A=l.R[i-1],B=l.L[i],n=[[A[0],0,A[1]],[B[0],0,B[1]]];face(artus,M.lip,[[a[0],y0,a[1]],[b[0],y0,b[1]],[b[0],y1,b[1]],[a[0],y1,a[1]]],[[0,0],[1,0],[1,1],[0,1]],[n[0],n[1],n[1],n[0]]);}};
  const SHEETS=[],storey=(pts,y,next,o=0,P=13,hall=false)=>{low=y<61;const l=tray(pts,o,P),b=lane(pts,4.6,true,6);
    edge(l,y-.5,y+.14);plate(M.eave,l,y-.5,-.03,false);plate(M.slab,l,y+.14,0,true);if(hall){skin(artus,M.link,l,y+.14,next-.5,-.12);return l;}
    skin(artus,M.balcony,l,y+.14,y+1.2,-.12);if(!far)skin(artus,M.dark,l,y+1.19,y+1.28,-.1);
    if(!far)k.near.party(artus,b,y,next,o,P,swing);
    SHEETS.push({l,y,next});return l;};
  M.link=clad.glass(std("#6d9298",.1,.1,{transparent:true,opacity:.55,depthWrite:false}),{sky:"#cfe0e3",up:"#8fb0b6",town:"#7a9298",mirror:.42,pane:[1.6,4],at:[0,0],joint:14,line:"#5b6668",tilt:.2,bow:.05,uv:true});
  core(tallLow,43.6,61.3);core(lowLow,38,61.3);core(both,61.3,75.4);core(tall,75.4,93);
  for(const [y,n,o] of [[43.9,47.4,.05],[47.4,51,.05],[51,54.4,.55],[54.4,57.8,.55],[57.8,61.3,.08]]){storey(tallLow,y,n,o);storey(lowLow,y,n,o,17,y===51);}{const l=tray(lowLow,0,17);bar(artus,M.slab,l,39.6,40.5,-2.2,0);}
  for(const [y,n,o] of [[64.8,68.4,.62],[68.4,71.9,.1],[71.9,75.4,.1]])storey(both,y,n,o);storey([[21,50.8],[83,27.8],[73,6.8],[19.4,30]],61.3,64.8,.08);storey([[-38,53.6],[-4,53.8],[-4,33],[-38,32.8]],61.3,64.8,.08,17);
  for(const [y,n,o] of [[75.6,79.4,.1],[79.4,83.3,.1],[83.3,87.7,.1],[87.7,92.4,.12]])storey(tall,y,n,o,8.4);
  for(const [pts,y,P] of [[both,75.5,13],[tall,92.9,8.4]]){const l=tray(pts,.12,P);edge(l,y-.5,y+.35,.1);plate(M.eave,l,y-.5,.1,false);flat(artus,M.deck,l.p.slice(1),y+.35);skin(artus,M.balcony,l,y+.35,y+1.5,-.3);}
  // the opening: a storey without balconies over it, a bronze rim, a ceiling of tilted mirror tiles; across it the glass-sided link
  k.VOID={x0:-1.8,x1:19.4,z0:33.4,z1:52.6,y:61.25};
  for(const p of [[[-4.4,53.5],[14,53.2,3],[23,49.8]],[[21.6,28.4],[12.4,31.6,2],[-4.4,33.2]]]){const l=lane(p);skin(artus,M.suite,l,61.7,64.4,-.25);bar(artus,M.slab,l,60.9,61.75,-2,.1);}
  flat(artus,M.under,[[-2.4,53.4],[14,53.2],[21.6,50.2],[20,28.8],[12.4,31.6],[-2.4,33.2]],61.3,false);if(far)flat(artus,M.tiles,[[.4,50.6],[12.6,50.4],[17,48.6],[16,32.4],[12,34],[.4,35.6]],61.1,false);
  {const s=lane([[-6,53.4],[-1.9,53.3,2.6],[-1.2,47.8,2.8],[13.2,47.4,3],[17,51.6,2.8],[24,50.8]],2.6,false,5),n=lane([[22,32.4],[17,36.6,2.8],[0,38,2.8],[-5,33.6]],2.6,false,5);for(const l of [s,n]){skin(artus,M.trim,l,50.72,51.05,.02);skin(artus,M.slab,l,50.2,50.72);skin(artus,M.link,l,51.05,54.6,-.12);skin(artus,M.dark,l,54.6,54.7,-.1);}const p=[...s.p.slice(1,-1),...n.p.slice(1,-1)];flat(artus,M.under,p,50.2,false);flat(artus,M.boards,p,51.02);}
  // rounded west base of the low slab, one storey wider, under a glass-sided terrace
  {const b=[[-39,55],[-47,55,3],[-47.4,36,3],[-39,33]].reverse(),l=lane(b,3);skin(artus,M.suite,l,43.6,53.2,-.6);for(const y of [47,50.2,53.2])bar(artus,M.slab,l,y-.45,y+.1,-1,.1);skin(artus,M.rail,l,53.3,54.4);flat(artus,M.deck,[[-39,55],[-46.6,54.6],[-46.8,36.4],[-39,33]],53.2);}
  // plant houses on the two roofs: three pale boxes each, louvres cut out of them like steps
  function pent(a,b,D,y0,y1,cuts){const w=wall(a,b),v=wall([a[0]-w.n[0]*D+w.u[0]*w.L,a[1]-w.n[1]*D+w.u[1]*w.L],[a[0]-w.n[0]*D,a[1]-w.n[1]*D]);
    const box=[a,b,...[w.L,0].map(t=>w.at(t,0,-D)).map(p=>[p[0],p[2]])],l=lane(box,1.6,true);skin(artus,M.louvre,l,y0,y1);flat(artus,M.sedum,l.p.slice(1).map((_,i)=>l.at(i,-.7)),y1-.35);skin(artus,M.louvre,dress([...l.p.map((_,i)=>l.at(i,-.7))].reverse(),true),y1-.4,y1);ledge(artus,M.louvre,l,y1,-.7,0);
    for(const [s,back] of [[w,false],[v,true]]){for(const c of cuts){const t=(back?1-c:c)*s.L;s.bar(artus,M.gap,t-.5,t+.5,y0,y1+.02,-.2,.03,false);}
      const e=[0,...cuts,1].map(c=>(back?1-c:c)*s.L).sort((p,q)=>p-q),rows=Math.round((y1-y0)/1.15);for(let i=1;i<e.length;i++){const L=e[i-1]+1.6,R=e[i]-1.1;for(let j=0;j<rows;j++){const y=y1-1.5-j*.62;if(y<y0+1)break;const q=L+(R-L)*(j+.4)/rows;back?s.pane(artus,M.gap,L,R-(q-L),y-.3,y,.05):s.pane(artus,M.gap,q,R,y-.3,y,.05);}}}
    return w;}
  pent([24.4,42.6],[73.4,21],11.6,93.2,103.3,[.33,.62]);pent([-25.5,48],[9,48],12.6,75.8,81,[.33,.67]);
  for(const p of [[[-36,34.5],[-28,34]],[[-34,51],[8,51]]])hedge(lane(p),75.6,.3,-.7);for(const z of [40.4,42,43.6])hedge(lane([[-18,z],[4,z]]),80.7,.3,-.8);hedge(lane([[17,34],[18.4,42]]),93,.3,-.9);
  for(const [x,y,z] of [[52,103.3,24],[-14,81,40]]){block(artus,M.hut,x-6,x+6,y+1.3,y+2,z-.5,z+.5);block(artus,M.hut,x-1.6,x+.4,y,y+3.1,z-1,z+1);}
  k.SHEETS=SHEETS;
};
