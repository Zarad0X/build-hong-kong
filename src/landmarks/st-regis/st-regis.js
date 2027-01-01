// 香港瑞吉酒店 · The St. Regis Hong Kong, 1 Harbour Drive, Wan Chai.
//
// Tower, low block, the black gap between them, the whole L-shaped black podium and the glass link to China Resources
// Building. Sizes come from the Lands Department's 3D model (npm run ruler -- st-regis --datum 3.9 --faces) and were
// checked against photographs of 2019 to 2024; see studio/landmarks/st-regis.md. The folded bay is in pattern.js.
// +X east, +Z south to Gloucester Road, y 0 the street at 3.9 mPD. The ground belongs to the street area.
window.buildStRegis=detail=>{
  const T=window.THREE,far=detail==="map",root=new T.Group(),hk=window.makeHKFinishes(root,detail),R=window.ST_REGIS;
  const group=name=>{const g=new T.Group();g.name="st-regis_"+name;root.add(g);return g;};
  const body=group("body"),podium=group("podium"),roof=group("roof"),garden=group("garden");
  const dice=(...k)=>{let h=2166136261;for(const c of k.join("/"))h=Math.imul(h^c.charCodeAt(0),16777619);h^=h>>>13;h=Math.imul(h,1274126177);return ((h^h>>>16)>>>0)/4294967296;};
  // Single sheets that have to keep the sun out of the walks and the forecourt.
  const solid=["stone","ashlar","slate","deck","paving","lawn","render","ceiling","beige","dark","back","inner","taupe","plain","party"];
  const std=(name,color,roughness=.8,metalness=0,more={})=>{const m=new T.MeshStandardMaterial({color,roughness,metalness,...more});m.name="st-regis_"+name;if(solid.includes(name))m.shadowSide=T.DoubleSide;return m;};

  // ---- materials: colours read off the photographs named in the note -------------------------
  const clad=window.HK_PROPS.cladding({hk,across:75,roofs:55,seed:"st-regis"});
  const shell=std("shell","#d2d4d3",.5,.1,{emissive:"#8f8a87",emissiveIntensity:0}),frame=std("frame","#2d3236",.5,.3),stone=std("stone","#4b4e50",.75),ashlar=std("ashlar","#625c53",.8),slate=std("slate","#4b4846",.7),back=std("back","#322e2b",.8),walk=std("inner","#57544e",.8),louvre=std("louvre","#2c2f31",.6,.3);
  const taupe=std("taupe","#7f756b",.85),plain=std("plain","#4b4541",.85),party=std("party","#4f4f4d",.9);
  const render=std("render","#bdb8aa",.85),deck=std("deck","#8c8b86",.9),paving=std("paving","#77766f",.9),metal=std("metal","#9ea3a5",.4,.6),dark=std("dark","#17191a",.8),white=std("white","#dcdad3",.6),lawn=std("lawn","#5d7a35",1),hedge=std("hedge","#4c6b2b",1);
  const ceiling=std("ceiling","#54514c",.8),beige=std("beige","#6f6454",.8),floor=std("floor","#5c5a57",.6),brass=std("brass","#8a6c45",.35,.7),yellow=std("units","#cdb878",.7),pool=std("pool","#1f7f7c",.12,.1);
  const room=std("room","#3f4b55",.2),hall=std("hall","#333c42",.2),foot=std("foot","#1e2725",.2),low=std("low","#3c4b4c",.2),link=std("link","#33474b",.2,0,{emissive:"#ffcf95",emissiveIntensity:0}),shade=std("blind","#66796f",.5),rail=std("rail","#1d2224",.15,.1);
  const lamp=std("lamp","#fff1d6",.5,0,{emissive:"#ffdfae",emissiveIntensity:.9});
  clad.metal(shell,{sky:"#dde0e1",town:"#858686",up:"#bcc0c1",panel:[9,9],matte:1,vary:0,tilt:.1,bow:.2});
  const near=far?null:window.stRegisClose({T,hk,root,std,materials:{shell,stone,ashlar,slate,paving,deck,floor,lawn,render,pool,taupe,plain}});
  const rooms=near&&window.HK_PROPS.rooms({hk,seed:"st-regis"});
  if(rooms){
    // What shows behind the panes by day is dim: the curtains drawn aside, a dark room (August 2021, January 2022).
    const dim={floor:"#26231f",lamp:"#ffd9a6",slats:0,glass:"#b9c7c4"},cloth=["#8f8d84","#85837b","#6b6356","#6f675b"];
    rooms(room,"hotel",{...dim,lit:.06,cell:[5.6,4.1],mirror:.01,wall:"#4d4a43",cloth,hang:[.5,.2,0,.08]});rooms(hall,"office",{...dim,lit:.05,cell:[5.6,5],mirror:.01,wall:"#3b3e3d",cloth,hang:[.2,.2,.15,0]});
    rooms(foot,"office",{...dim,lit:.16,cell:[5.6,4.9],mirror:.01,wall:"#3a3b33",floor:"#26231e",glass:"#9db5aa",cloth:["#6f7a6e","#7c8477","#656f64","#737a6c"],hang:[.35,.3,.15,0]});rooms(low,"office",{...dim,lit:.04,cell:[5.2,5.3],mirror:.01,wall:"#37403e",cloth,hang:[.2,.25,.1,0]});
  }
  // Panes show sky above and Central Plaza or Gloucester Road below (photographs of August 2021 and January 2022).
  const glass=(m,o)=>clad.glass(m,{sky:"#a6b8c6",town:"#3c4449",pane:[2.1,3],tilt:.45,bow:.8,...o,mirror:far?.85:o.mirror});
  glass(room,{mirror:.62});glass(hall,{mirror:.55,pane:[2,5]});glass(foot,{mirror:.42,pane:[2,5],sky:"#9cb0bf",town:"#27332f",roofs:40});glass(low,{mirror:.5,pane:[1.7,5.35],sky:"#bdd0da",town:"#35494a",roofs:36});
  glass(link,{mirror:.5,pane:[1.63,3.5],town:"#3e5450"});glass(rail,{mirror:.3,pane:[1.2,1.1]});

  // ---- the folded walls --------------------------------------------------------------------
  const S=window.stRegisSheets(T),mats={shell,frame,shade,room,hall,foot,low};
  for(const [kind,size] of [["tower",R.tall],["low",R.broad]]){
    const {box:[x0,x1,z0,z1],sides,levels}=R[kind],from={west:[[x0,z0],[0,1]],south:[[x0,z1],[1,0]],east:[[x1,z1],[0,-1]],north:[[x1,z0],[-1,0]]};
    for(const k of Object.keys(sides))window.stRegisSide(S,mats,{wall:k,side:sides[k],levels,size,start:from[k][0],along:from[k][1],kind,far,dice});
  }
  // A short blank wall closes the low block beside the gap.
  S.wall(shell,[-11.3,4.35],[-13.45,4.35],12.3,33.8);
  // Copings: a flat rim on top of each wall and its inner face.
  const rim=(x0,x1,z0,z1,y,w,y0,m=white)=>{for(const [a,b,c,d] of [[x0,x1,z0,z0+w],[x0,x1,z1-w,z1],[x0,x0+w,z0+w,z1-w],[x1-w,x1,z0+w,z1-w]])S.up(m,a,b,c,d,y);
    S.wall(m,[x0+w,z0+w],[x1-w,z0+w],y0,y);S.wall(m,[x1-w,z1-w],[x0+w,z1-w],y0,y);S.wall(m,[x0+w,z1-w],[x0+w,z0+w],y0,y);S.wall(m,[x1-w,z0+w],[x1-w,z1-w],y0,y);};
  rim(-12.35,8.4,-37.1,-2.95,114.2,.45,112.3);S.up(deck,-11.9,7.95,-36.65,-3.4,112.3);
  rim(-13.45,17.6,4.35,30.7,33.8,.45,31.9);
  S.into(body,{seams:shell});

  // ---- the gap: black slate, set back between the two ---------------------------------------
  const G=S,gw=-11.3,ge=7.45,gn=-3.15,gs=4.45;
  for(const [y0,y1,m,d] of [[12.3,23.95,slate,0],[23.95,25.75,dark,.35],[25.75,30.25,slate,0],[30.25,30.2,dark,.08],[30.2,33.8,slate,0]])G.wall(m,[gw+d,gn],[gw+d,gs],y0,y1);
  G.down(dark,gw,gw+.35,gn,gs,25.75);G.up(dark,gw,gw+.35,gn,gs,23.95);
  G.up(white,gw,gw+.4,gn,gs,33.8);G.wall(render,[gw+.4,gs],[gw+.4,gn],32,33.8);
  G.wall(slate,[ge,gs],[ge,gn],12.3,33.8);G.wall(render,[ge,gs+1],[ge,gn],33.8,37.1);
  // Lift and stair head between the two roofs.
  G.wall(render,[-1.3,gn],[-1.3,6.3],32,37.1);G.wall(render,[-1.3,5.5],[ge,5.5],33.4,37.1);G.up(render,-1.3,ge,gn,5.5,36.9);
  G.into(body);

  // ---- the podium: two stone bands with louvres, a covered walk between, walls far behind ------
  const P=S,X0=-17.4,X1=13.7,X2=33.7,Z0=-52.6,Z1=-1.75,Z2=36.35;
  // One band along p to q: trim, louvre and stone by height.
  const slats=(p,q,y0,y1)=>{const dx=q[0]-p[0],dz=q[1]-p[1],l=Math.hypot(dx,dz),u=[dx/l,dz/l],n=[-u[1],u[0]],in_=(a,d)=>[a[0]-n[0]*d,a[1]-n[1]*d];
    P.wall(dark,in_(p,.3),in_(q,.3),y0,y1);{const a=in_(p,.3),b=in_(q,.3);P.quad(dark,[p[0],y1,p[1]],[a[0],y1,a[1]],[b[0],y1,b[1]],[q[0],y1,q[1]]);}if(far)return;const k=Math.round((y1-y0)/.095);
    for(let i=0;i<k;i++){const y=y0+(i+.25)*(y1-y0)/k,a=in_(p,.03),b=in_(q,.03),c=in_(p,.1),d=in_(q,.1);P.wall(louvre,a,b,y,y+.045);P.quad(louvre,[a[0],y+.045,a[1]],[b[0],y+.045,b[1]],[d[0],y+.07,d[1]],[c[0],y+.07,c[1]]);}};
  const band=(p,q,y0,y1,y2,y3)=>{if(y1>y0)P.wall(metal,p,q,y0,y1);if(y2>y1)slats(p,q,y1,y2);P.wall(stone,p,q,y2,y3);};
  const W=[X0,Z0],SW=[X0,Z2],SE=[X2,Z2],NE=[X2,Z1],IN=[X1,Z1],NN=[X1,Z0];
  for(const [p,q] of [[W,SW],[SW,SE],[NE,IN],[IN,NN],[NN,W]])band(p,q,9.9,10.1,10.85,12.3);
  band(W,[X0,27.9],4.6,4.75,5.65,7.2);band([X0,27.9],SW,5.4,5.4,5.4,7.2);band(SW,[12.8,Z2],5.4,5.4,5.4,7.2);band([12.8,Z2],SE,4.3,4.5,5.6,7.2);
  band(NE,IN,4.3,4.5,5.6,7.2);band(IN,[X1,-25.5],4.1,4.3,5.3,7.2);band([X1,-25.5],NN,3.6,3.75,5.2,7.2);band(NN,[-10.1,Z0],3.6,3.75,5.65,7.2);band([-10.1,Z0],W,4.6,4.75,5.65,7.2);
  // The end against China Resources Building: the walks run through at both corners and on both floors; where the two
  // buildings touch there is only plain wall (official east elevation, photograph of September 2019).
  for(const [a,b,y0,y1,m] of [[Z2,35.6,.1,12.3,stone],[-1,Z1,.1,12.3,stone],[35.6,-1,9.9,12.3,party],[30.2,4.2,7,9.9,party],[35.6,-1,4.3,7,party],[27.4,6.9,.1,4.3,party]])P.wall(m,[X2,a],[X2,b],y0,y1);
  // Floors, ceilings and roof. The two moving stairs come up through the strip east of the wall.
  const two=(f,m,y,holes)=>{f(m,X0,X1,Z0,Z1,y);f(m,X0,X2,Z1,Z2,y);};
  P.up(deck,X0,9.2,Z0,Z1,7);P.up(deck,10.85,X1,Z0,Z1,7);for(const [a,b] of [[Z0,-47.5],[-34.4,-17.4],[-4.3,Z1]])P.up(deck,9.2,10.85,a,b,7);P.up(deck,X0,X2,Z1,Z2,7);
  two(P.down,ceiling,9.9);
  for(const [x0,x1,z0,z1,y] of [[X0,-12.95,Z0,27.9,4.6],[X0,-12.95,27.9,Z2,5.4],[-12.95,12.8,30.4,Z2,5.4],[12.8,X2,Z1,Z2,4.3],[-12.95,-10.1,Z0,-48.05,4.6],[-10.1,X1,Z0,-48.05,3.6],[10.85,X1,-48.05,-25.5,3.6],[10.85,X1,-25.5,Z1,4.1],[9.15,10.85,-48.05,-47.5,3.6],[9.15,10.85,-34.4,-25.5,3.6],[9.15,10.85,-25.5,-17.4,4.1],[9.15,10.85,-4.3,Z1,3.4]])P.down(ceiling,x0,x1,z0,z1,y);
  P.wall(beige,[12.8,Z2],[12.8,27.9],4.3,5.4);P.wall(beige,[X0,27.9],[-12.95,27.9],4.6,5.4);
  for(const [a,b] of [[-47.5,-34.4],[-17.4,-4.3]]){P.wall(beige,[10.85,a],[10.85,b],3.6,7);P.wall(beige,[9.2,a],[10.85,a],3.6,7);P.wall(beige,[10.85,b],[9.2,b],3.6,7);}
  // Street level: brown slate walls 4.5 m behind the bands. Openings: garage and two doors north, one way out west, the forecourt south.
  const wallTo=(list,y1,m=ashlar)=>{for(let i=0;i+1<list.length;i++)P.wall(m,list[i],list[i+1],.1,y1);};
  wallTo([[9.15,-48.05],[7.2,-48.05]],4.9);wallTo([[1.7,-48.05],[-2.3,-48.05]],4.9);wallTo([[-5,-48.05],[-12.95,-48.05]],4.9);P.wall(ashlar,[-2.3,-48.05],[-5,-48.05],2.8,4.9);P.wall(ashlar,[7.2,-48.05],[1.7,-48.05],3.5,4.9);
  P.wall(dark,[7.2,-42.6],[1.7,-42.6],.1,3.5);P.wall(dark,[7.2,-48.05],[7.2,-42.6],.1,3.5);P.wall(dark,[1.7,-42.6],[1.7,-48.05],.1,3.5);P.down(dark,1.7,7.2,-48.05,-42.6,3.5);P.up(floor,1.7,7.2,-48.05,-42.6,.12);
  P.wall(dark,[-2.3,-47.4],[-5,-47.4],.1,2.8);P.wall(ashlar,[-2.3,-48.05],[-2.3,-47.4],.1,2.8);P.wall(ashlar,[-5,-47.4],[-5,-48.05],.1,2.8);P.down(dark,-5,-2.3,-48.05,-47.4,2.8);P.up(floor,-5,-2.3,-48.05,-47.4,.12);
  wallTo([[-12.95,-48.05],[-12.95,-12.4]],4.9);wallTo([[-12.95,-9.7],[-12.95,4.3]],4.9);P.wall(ashlar,[-12.95,-12.4],[-12.95,-9.7],2.8,4.9);wallTo([[-12.95,7.1],[-12.95,30.4]],5.4);P.wall(ashlar,[-12.95,4.3],[-12.95,7.1],4.5,5.4);
  P.wall(brass,[-12,-12.4],[-12,-9.7],.1,2.8);P.wall(ashlar,[-12.95,-12.4],[-12,-12.4],.1,2.8);P.wall(ashlar,[-12,-9.7],[-12.95,-9.7],.1,2.8);P.down(dark,-12.95,-12,-12.4,-9.7,2.8);P.up(floor,-12.95,-12,-12.4,-9.7,.12);
  wallTo([[-12.95,30.4],[.3,30.4]],5.4);P.wall(ashlar,[.3,30.4],[12.8,30.4],4.3,5.4);wallTo([[12.8,30.4],[17.75,30.4],[17.75,19]],5.4);wallTo([[17.75,15.2],[17.75,9.4],[13.2,9.4],[13.2,2.8],[12.8,2.8]],4.4);P.wall(ashlar,[17.75,19],[17.75,15.2],3.4,4.4);
  wallTo([[9.15,4.3],[9.15,-9.8]],4.9);wallTo([[9.15,-11.7],[9.15,-48.05]],4.9);P.wall(ashlar,[9.15,-9.8],[9.15,-11.7],2.7,4.9);P.wall(brass,[8,-9.8],[8,-11.7],.1,2.7);P.wall(ashlar,[9.15,-9.8],[8,-9.8],.1,2.7);P.wall(ashlar,[8,-11.7],[9.15,-11.7],.1,2.7);P.down(dark,8,9.15,-11.7,-9.8,2.7);P.up(floor,8,9.15,-11.7,-9.8,.12);
  // The lobby side of the office tower, under the lawn.
  wallTo([[X2,6.9],[26.5,6.9],[26.5,27.4],[X2,27.4]].reverse().map(p=>p),4.9,beige);
  // The forecourt: a real room, 24 by 26 m, its ceiling well above the street opening (height worked out from the opening in the photographs of September 2019).
  const H=7,inner=(p,q,y0,y1,m=taupe)=>P.wall(m,p,q,y0,y1);
  P.up(floor,-11.2,12.8,4.3,30.4,.12);P.down(white,-11.2,12.8,4.3,30.2,H);
  inner([-11.2,4.3],[-10.3,4.3],.1,H);inner([-10.3,4.3],[-8.72,4.3],4.75,H);inner([-8.72,4.3],[-8.3,4.3],.1,H);inner([-8.3,4.3],[-5.3,4.3],3.75,H);inner([-5.3,4.3],[-4.72,4.3],.1,H);inner([-4.72,4.3],[-3.1,4.3],4.75,H);inner([-3.1,4.3],[9.3,4.3],.1,H);if(far)for(const [a,b] of [[-10.3,-8.72],[-4.72,-3.1]])inner([a,4.2],[b,4.2],.1,4.75,brass);inner([9.3,4.3],[12.8,4.3],2.75,H);if(far)inner([-8.3,4.2],[-5.3,4.2],.1,3.75,brass);inner([12.8,4.3],[12.8,15.2],.1,H);inner([12.8,15.2],[12.8,19],3.4,H);inner([12.8,19],[12.8,30.2],.1,H,ashlar);
  inner([12.8,30.2],[.3,30.2],4.3,H,plain);inner([.3,30.2],[-11.2,30.2],.1,H,ashlar);inner([-11.2,30.2],[-11.2,7.1],.1,H);inner([-11.2,7.1],[-11.2,4.3],3.4,H);
  P.down(dark,.3,12.8,30.2,30.4,4.3);P.wall(ashlar,[12.8,30.2],[12.8,30.4],.1,4.3);P.wall(ashlar,[.3,30.4],[.3,30.2],.1,4.3);
  for(const [x0,x1,z0,z1] of [[-12.95,-11.2,4.3,7.1],[12.8,17.75,15.2,19]]){P.up(floor,x0,x1,z0,z1,.12);P.down(ceiling,x0,x1,z0,z1,3.4);P.wall(ashlar,[x0,z0],[x1,z0],.1,3.4);P.wall(ashlar,[x1,z1],[x0,z1],.1,3.4);}
  P.up(floor,9.15,13.2,Z1,4.3,.12);P.down(ceiling,9.15,13.2,Z1,4.3,3.4);
  // Columns, street and walk.
  for(const [x0,x1,z0,z1,y] of [[-12.6,-11.4,35.5,36.2,5.4],[13.1,14.3,35.5,36.2,4.3],[21.3,21.8,35.5,36.2,4.3],[13.1,14.2,-1.65,-1,4.3],[21.2,21.7,-1.65,-1.1,4.3],[21.1,21.9,10.6,11.7,4.3],[21.1,21.9,22.8,23.9,4.3]]){P.box(stone,x0,x1,.1,y,z0,z1,"tb");if(y<5)P.box(stone,x0,x1,7,9.9,z0,z1,"tb");}
  // The walk on the first floor: smooth grey stone to the north-west, brown slate to the south.
  for(const [m,...l] of [[walk,[9.15,-48.05],[-12.95,-48.05],[-12.95,2.9]],[back,[-12.95,2.9],[-11.6,2.9],[-11.6,28.4]],[back,[-11.6,28.4],[-4.3,28.4],[-4.3,30.2],[-3.1,30.2],[-3.1,28.4],[13,28.4],[13,30.2],[17.9,30.2],[17.9,4.6],[13.9,4.6]],[ashlar,[13.9,4.6],[13.9,3.7],[9.15,3.7],[9.15,-48.05]]])for(let i=0;i+1<l.length;i++)P.wall(m,l[i],l[i+1],7,9.9);
  // Podium roof.
  for(const [m,x0,x1,z0,z1] of [[paving,X0,X1,Z0,-50.7],[paving,X0,-15.2,-50.7,Z2],[paving,-15.2,13.8,34.6,Z2],[paving,11.4,X1,-50.7,Z1],[lawn,-15.2,11.4,-50.7,-47.9],[lawn,-15.2,-12.3,-47.9,34.6],[lawn,8.3,11.4,-47.9,Z1],[lawn,-12.3,13.8,30.6,34.6],[lawn,13.8,X2-.5,30.6,Z2],[lawn,17.5,24.4,4.3,30.6],[lawn,26,X2-.5,Z1,30.6],[paving,24.4,26,4.3,30.6],[lawn,X1,26,Z1,4.3],[paving,7.4,X1,Z1,4.3],[paving,7.4,8.4,-3,Z1],[deck,-12.3,8.3,-47.9,-37]])P.up(m,x0,x1,z0,z1,12.3);
  // The raised edge of the garden, 1.8 m wide and 2.1 m high, round its north-east corner (official model).
  P.box(stone,-2,8.15,12.3,14.4,-47.7,-45.9,"b");P.box(stone,6.35,8.15,12.3,14.4,-45.9,-37.1,"bn");
  // Square wells in the stone edge and the lawn, each with its rim (official roof, photograph of 5 October 2019).
  for(const [x,z] of [...[-36.7,-31.3,-25.65,-20.1,-14.45,-8.85].flatMap(z=>[[-16.9,z],[-14.95,z],[13.05,z],[11.1,z]]),...[-3.3,4.2,9.55,14.95,20.25,26.3,30.95].map(z=>[-16.9,z]),...[-13.9,-8.4,-3,2.2,8.2,12.7,17.3].map(x=>[x,34.2]),[-14.85,-49.9],[11,-49.9]]){for(const [a,b,c,d] of [[-.36,.36,-.36,-.3],[-.36,.36,.3,.36],[-.36,-.3,-.3,.3],[.3,.36,-.3,.3]])P.box(metal,x+a,x+b,12.3,12.37,z+c,z+d,"b");P.up(dark,x-.3,x+.3,z-.3,z+.3,12.335);}
  P.into(podium);

  // ---- long grass on the edge of the podium ------------------------------------------------------
  const hedges=[[-14.1,-12.7,-49.3,-15,.6],[-14.3,-12.7,-14.4,-3.4,1.6],[-14.3,-13.9,-3.4,31.5,.35],[-13.6,17.4,31.1,32.7,.45],[-12.6,8.4,-49.4,-48.1,.7],[8.8,10.3,-47.5,-2.5,.6]];
  if(near)near.hedges(garden,hedges);else{for(const [x0,x1,z0,z1,h] of hedges)S.box(hedge,x0,x1,12.3,12.3+h*.8,z0,z1,"b");S.into(garden);}

  // ---- the glass link ------------------------------------------------------------------------
  {const L=S,x0=17.65,x1=33.7,z0=5.3,z1=11.4,y0=26.7,y1=33.8;
    L.box(metal,x0,x1,y1-.25,y1,z0,z1,"ew");L.box(frame,x0,x1,y0,y0+.75,z0,z1,"ew");
    for(const [p,q,n] of [[[x0,z1],[x1,z1],1],[[x1,z0],[x0,z0],-1]]){L.wall(link,[p[0],p[1]-n*.08],[q[0],q[1]-n*.08],y0+.75,y1-.25);
      for(let i=0;i<=10;i++){const x=Math.min(x1-.06,Math.max(x0+.06,x0+i*(x1-x0)/10)),z=n>0?[z1-.08,z1]:[z0,z0+.08];L.box(frame,x-.05,x+.05,y0+.75,y1-.25,...z,"tb");}
      for(const y of [28.95,32.35])L.box(frame,x0,x1,y-.04,y+.04,...(n>0?[z1-.08,z1-.02]:[z0+.02,z0+.08]),"ew");}
    L.into(body);}

  // ---- roofs: what one sees from above and from the towers around -----------------------------
  {const Q=S,b=(m,x0,x1,z0,z1,y0,y1)=>Q.box(m,x0,x1,y0,y1,z0,z1,"b");
    // Tower. Plant rooms, chillers, ducts; position and top of each from the official model.
    for(const a of [[render,-1.2,5.1,-22.9,-17.4,112.3,115.5],[render,-1.2,5.1,-17.4,-9,112.3,116.4],[render,-12,-6.4,-19.1,-15.7,112.3,114],[render,-11.9,-6.4,-25.9,-25.3,111.9,114],[yellow,-10.8,-9.3,-35.8,-28.3,112.9,114.1],[yellow,-8.2,-6.7,-35.8,-28.3,112.9,114.1],[yellow,-10.8,-7.3,-24.3,-23.2,112.6,113.5],[yellow,-10.8,-7.3,-22.7,-21.7,112.6,113.5],[yellow,-11,-9.9,-20.8,-19.8,112.3,113.5],
      [white,-6.5,-5.5,-30.4,-27.9,112.3,115],[white,-6.5,-5.5,-25.5,-22.9,112.3,115],[white,2.5,7.8,-27.6,-25.6,112.3,114.2],[white,6.1,7.9,-25.4,-22.5,112.3,113.9],[white,-1.1,4.4,-25.4,-23,112.3,114.5],[white,5.15,6.7,-19.4,-16.3,112.3,113.8],[white,5.15,7.1,-16.3,-14.5,112.3,114.2],[white,5.15,6.8,-12,-9.6,112.3,114.2],[white,5.4,6.8,-8.7,-3.7,112.3,114.2],[white,-11,-9.4,-9,-3.5,112.3,114.2],[white,-10.8,-9.1,-10.8,-9,112.3,114.1],[white,-9.1,-7.7,-10.5,-6.6,112.7,113.7],[white,-8.3,-6.8,-14.3,-12.8,112.3,114.1],
      [white,-6.5,-3.3,-8.4,-7.2,112.3,114],[white,-6.4,-3.3,-5.4,-4.2,112.3,114],[metal,-6.1,-2.8,-7.2,-6.3,112.5,114.5],[white,-2.6,5,-8.3,-4.1,112.3,113.8],[metal,-.9,.8,-8.4,-4,112.3,114.9],[frame,-5,-1.8,-25,-22.5,113.1,114],[metal,-3.7,-3.3,-33.1,-21.7,115.3,116.1],[metal,-4.3,-2.7,-21.7,-20.8,115.2,116.3],[frame,-3.9,-3.1,-24.4,-23.4,114,115.3]])b(...a);
    for(const x of [-4.7,-2.2])b(metal,x-.1,x+.1,-35.1,-8.5,112.85,113);
    if(!far)for(const x of [-4.7,-2.2])for(let z=-34.8;z<-8.4;z+=2)b(frame,x-.3,x+.3,z-.3,z+.3,112.3,112.85);
    const tank=new T.CylinderGeometry(1.42,1.42,1.5,20);for(const x of [.1,3.2]){const m=new T.Mesh(tank,white);m.position.set(x,113.2,-31.2);m.castShadow=true;roof.add(m);}
    if(!far){const pipe=new T.BoxGeometry(1,1,1),run=(x0,x1,z0,z1)=>b(metal,Math.min(x0,x1)-.05,Math.max(x0,x1)+.05,Math.min(z0,z1)-.05,Math.max(z0,z1)+.05,112.5,112.6);pipe.dispose();
      for(let i=0;i<6;i++){const d=i*.18;run(-6.6,-5.9+d,-33.4-d,-33.4-d);run(-5.9+d,-5.9+d,-33.4-d,-36.3+d);run(-5.9+d,5.8-d,-36.3+d,-36.3+d);run(5.8-d,5.8-d,-36.3+d,-28.2-d);run(.5+d,5.8-d,-28.2-d,-28.2-d);}
      for(let i=0;i<3;i++){const d=i*.22;run(-9+d,-9+d,-15.5,-3.9+d);run(-9+d,7.6-d,-3.9+d,-3.9+d);run(7.6-d,7.6-d,-3.9+d,-17);}}
    // Low block. Terrace with the pool to the west, sunken plant behind it.
    const y0=26.6,ew=-.8;
    Q.up(deck,-13,-5.9,4.8,10.2,32);Q.up(deck,-5.9,-1.3,-3.1,30.2,32);Q.up(deck,-10.9,-5.9,-3.1,4.8,32);Q.up(pool,-12.9,-5.95,10.2,29.6,31.75);Q.up(white,-13,-5.9,29.6,30.25,32.9);
    for(const [p,q] of [[[-12.9,10.2],[-5.95,10.2]],[[-5.95,10.2],[-5.95,29.6]]])Q.wall(pool,p,q,31.3,32);
    b(frame,-10.8,-7.5,-.3,2.8,34.7,35);for(const [x,z] of [[-10.7,-.2],[-7.6,-.2],[-10.7,2.7],[-7.6,2.7]])b(frame,x-.1,x+.1,z-.1,z+.1,32,34.7);b(frame,-10.7,-8.7,-.2,2.7,32,33.1);
    b(frame,-4,-1.3,6.3,24.8,34.6,34.9);for(let z=6.5;z<24.8;z+=2.28)b(frame,-3.95,-3.8,z-.08,z+.08,32,34.6);Q.wall(ashlar,[-1.35,6.3],[-1.35,24.8],32,34.6);b(render,-3.8,-1.1,25.1,28.8,32,35);
    Q.up(render,ew,13.2,4.8,9.9,33.4);Q.up(render,9.5,17.2,4.8,15.1,33.6);Q.up(render,-3.8,17.2,28.9,30.25,33.7);Q.up(render,14.2,17.2,25.1,28.9,33.7);b(render,13.3,13.9,5.8,16,33.6,34.6);
    for(const [p,q] of [[[ew,28.9],[ew,9.9]].reverse(),[[ew,9.9],[9.4,9.9]],[[9.4,9.9],[9.4,13.1]],[[9.4,13.1],[11.2,13.1]],[[11.2,13.1],[11.2,15.1]],[[11.2,15.1],[17.2,15.1]],[[17.2,15.1],[17.2,25.1]],[[14.2,25.1],[14.2,28.9]],[[17.2,25.1],[14.2,25.1]],[[14.2,28.9],[ew,28.9]]])Q.wall(render,...(p[0]===ew&&q[0]===ew?[[ew,28.9],[ew,9.9]]:[p,q]),y0,33.5);
    Q.up(deck,ew,9.4,9.9,28.9,y0);Q.up(deck,9.4,17.2,13.1,28.9,27.2);b(render,9.25,9.55,13.1,28.9,27.2,28.5);
    for(const z of [12.1,16,19.75,23.7]){b(white,2.7,8,z,z+2.75,26.6,31);const fan=new T.Mesh(new T.CylinderGeometry(1.25,1.25,.4,18,1,true),metal);fan.position.set(5.75,31.2,z+1.3);fan.material.side=T.DoubleSide;roof.add(fan);const eye=new T.Mesh(new T.CircleGeometry(1.24,18).rotateX(-Math.PI/2),dark);eye.position.set(5.75,31.06,z+1.3);roof.add(eye);
      if(!far)for(let i=0;i<3;i++){const v=new T.Mesh(new T.BoxGeometry(2.3,.04,.26),metal);v.position.set(5.75,31.2,z+1.3);v.rotation.y=i*Math.PI/3+z;roof.add(v);}}
    const discs=[];for(const [x0,x1,z0,z1,y,nx,nz] of [[13,16.7,15.5,17.9,30.3,3,2],[13,16.8,20.2,22.5,30.3,3,2],[10.6,12.8,17.8,21.3,30.3,2,3],[10.5,14,23.1,25.2,29.7,4,2]]){b(white,x0,x1,z0,z1,27.3,y);for(let i=0;i<nx;i++)for(let j=0;j<nz;j++)discs.push([x0+(i+.5)*(x1-x0)/nx,y+.06,z0+(j+.5)*(z1-z0)/nz]);}
    const disc=new T.InstancedMesh(new T.CircleGeometry(.43,12).rotateX(-Math.PI/2),dark,discs.length),mat=new T.Matrix4();discs.forEach((d,i)=>disc.setMatrixAt(i,mat.makeTranslation(...d)));roof.add(disc);
    b(frame,9.6,12.5,26.8,28.8,27.2,29.9);
    // Window-cleaning machine.
    b(metal,.1,2.6,15.6,18.9,32.6,33.4);b(metal,.9,1.7,16.4,23.4,35.9,36.7);b(metal,.8,1.8,9.7,15.2,35.85,36.55);b(metal,-.7,3.3,15.2,16.4,34.8,37);b(frame,.9,1.7,16.5,17.9,33.4,35.9);b(metal,.6,2,23.4,24.9,34.9,37);b(render,ew,3.1,9.9,28.6,32.3,32.8);
    b(frame,1.4,4.7,0,1.3,36.9,37.7);
    Q.into(roof);}

  // Three flagpoles on the lawn (photograph of January 2022).
  {const pole=new T.CylinderGeometry(.06,.1,9.9,10);for(const x of [22.2,25.7,29.2]){const m=new T.Mesh(pole,metal);m.position.set(x,17.25,34.3);m.castShadow=true;podium.add(m);}}

  // ---- close by: signs, doors, lamps, stairs, railings, furniture -----------------------------
  near?.build({S,group,clad,dice,M:{shell,frame,stone,ashlar,slate,louvre,render,deck,paving,metal,dark,white,ceiling,beige,taupe,plain,back,inner:walk,floor,brass,lamp,rail,hedge,yellow},podium,garden,roof});
  if(far){S.box(rail,-17.3,-17.2,7.2,8.3,-52.5,36.3,"b");S.box(rail,-12.2,33.6,7.2,8.3,36.15,36.25,"b");S.box(rail,13.5,13.6,7.2,8.3,-16.8,-1.7,"b");
    S.quad(metal,[9.3,.1,-31.8],[10.7,.1,-31.8],[10.7,7,-45],[9.3,7,-45]);S.quad(metal,[10.7,.1,-20],[9.3,.1,-20],[9.3,7,-6.8],[10.7,7,-6.8]);S.into(podium);}
  near?.age();rooms?.finish(root);

  root.userData.detailViews={
    orbit:{target:[3,54,-4],theta:-.62,phi:1.4,distance:212,fieldOfView:34},
    street:{target:[3,20,8],theta:-.3,phi:1.62,distance:66,fieldOfView:60},
    fold:{target:[-2,24,30],theta:-.42,phi:1.63,distance:27,fieldOfView:46},
    entrance:{target:[3,2.9,10],theta:.1,phi:1.55,distance:19,fieldOfView:66},
    sign:{target:[-1.8,2.1,30.4],theta:-.3,phi:1.53,distance:3.6,fieldOfView:42},
    link:{target:[16,27,2],theta:2.5,phi:1.6,distance:52,fieldOfView:50},
    terrace:{target:[-2,13,-43],theta:-2.5,phi:1.12,distance:27,fieldOfView:50},
    roof:{target:[0,74,-4],theta:-.5,phi:.72,distance:150,fieldOfView:48},
    back:{target:[2,54,-20],theta:2.7,phi:1.5,distance:205,fieldOfView:38},
    night:{target:[3,54,-4],theta:-.45,phi:1.5,distance:205,fieldOfView:36,exposure:1.25,lightScale:[.16,.18,.24]}
  };
  root.userData.setPreviewView=id=>{const night=id==="night";hk.strength.value=night?.1:1;if(rooms)rooms.night.value=night?1:0;lamp.emissiveIntensity=night?2.2:.9;link.emissiveIntensity=night?.55:0;shell.emissiveIntensity=night?1.5:0;near?.night?.(night);};
  hk.finish();return root;
};
