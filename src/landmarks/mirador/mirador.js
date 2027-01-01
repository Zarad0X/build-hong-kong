// 美麗都大廈 · Mirador Mansion, 54–64B Nathan Road, Tsim Sha Tsui (1959)
//
// Volumes and the order of work. Plan and heights are read off the Lands Department's 3D model
// (npm run ruler -- mirador --faces --datum 4.9). facade.js draws the upper walls from the counts in counts.js,
// podium.js the three storeys on the streets, roof.js the roof and the court, close/arcade.js the shopping lanes;
// sources and what is guessed: studio/landmarks/mirador.md.
//
// +Z is the Nathan Road front, +X Mody Road, -X Carnarvon Road, -Z the lane behind. y 0 = 4.9 mPD.
window.buildMirador=detail=>{
  const T=window.THREE,map=detail==="map",root=new T.Group(),hk=window.makeHKFinishes(root,detail);
  const group=name=>{const part=new T.Group();part.name=name;root.add(part);return part;};
  const body=group("mirador_body"),openings=group("mirador_openings"),court=group("mirador_court"),roof=group("mirador_roof"),podium=group("mirador_podium"),ground=group("mirador_ground");

  // Heights: podium of three storeys, fourteen more above it, roof slab, parapet.
  const base=10.4,storeys=14,top=51.1,rise=(top-base)/storeys,parapet=52.1,setback=42.1;
  const SILL=1,HEAD=2.4;

  const paint=(color,roughness=.9)=>new T.MeshStandardMaterial({color,roughness});
  const white=paint("#bfc0bd"),old=paint("#b1aea5"),grey=paint("#8c949a"),dark=paint("#3a3f42"),cream=paint("#b9b6ab"),slab=paint("#7d7d78"),shop=paint("#33383b"),lane=paint("#8f8d86");
  const inner=paint("#4a4c4b"),louvre=paint("#b9b8b2"),deck=paint("#8f8b82"),glass=new T.MeshStandardMaterial({color:"#262e32",roughness:.45,metalness:0});
  
  const cube=new T.BoxGeometry(1,1,1),store=new Map(),spot=new T.Object3D();
  // Every straight block goes into one InstancedMesh per material and group.
  function box(parent,material,x0,x1,y0,y1,z0,z1,color){
    const key=parent.name+material.uuid;
    if(!store.has(key))store.set(key,{parent,material,list:[]});
    store.get(key).list.push([x0,x1,y0,y1,z0,z1,color]);
  }
  // A block standing on a wall: `u` runs along the wall, `out` away from it.
  const on=face=>(parent,material,u0,u1,y0,y1,out0,out1,color)=>{
    const a=face.at+face.sign*out0,b=face.at+face.sign*out1,lo=Math.min(a,b),hi=Math.max(a,b);
    face.axis==="z"?box(parent,material,u0,u1,y0,y1,lo,hi,color):box(parent,material,lo,hi,y0,y1,u0,u1,color);
  };
  // Plan [x,z], with holes, pulled up from y0 to y1.
  function prism(parent,material,plan,y0,y1,holes=[]){
    const path=(ring,P)=>new P(ring.map(([x,z])=>new T.Vector2(x,-z))),shape=path(plan,T.Shape);
    holes.forEach(([x0,x1,z0,z1])=>shape.holes.push(path([[x0,z0],[x1,z0],[x1,z1],[x0,z1]],T.Path)));
    const geometry=new T.ExtrudeGeometry(shape,{depth:y1-y0,bevelEnabled:false,steps:1});
    geometry.rotateX(-Math.PI/2);geometry.translate(0,y0,0);
    const mesh=new T.Mesh(geometry,material);mesh.castShadow=mesh.receiveShadow=true;parent.add(mesh);return mesh;
  }

  // ---- Tower -----------------------------------------------------------------------------
  const COURT=[-12.4,5.4,-5.6,16.4],LEAN=-14.2;               // west of the court the roof is a lean-to, 1.8 m wide and half a metre lower at the edge
  const WELLS=[[-19.1,-17.2,-16.2,-13.2],[-9.3,-6.6,-14.5,-12],[-.4,2.5,-14.5,-12],[5.8,7.2,-12.6,-9.4],[13,16.1,-14.8,-13.4],[22.1,23.3,-12.7,-9.1],[-21.2,-18.7,-7.1,-4.5],[-21.2,-18.7,1.95,4.75],[-21.2,-18.7,10.7,13.6],[14.8,16.4,-2.8,.25],[19.2,20.7,-2.7,.25],[14.9,16.4,6.5,10.3],[19.2,20.7,6.5,10.3],[-22.7,-19.7,21.5,23.1],[-13.7,-10.9,22.8,25.1],[-4.9,-1.8,22.7,24.9],[4.3,5.6,22.8,25.1],[5.9,7.3,20.3,23.5],[13.3,16.3,24,25],[22.2,23.5,20.3,23.5]];
  const PLAN=[[-30.5,29.6],[28.5,29.6],[28.5,-19.6],[24,-19.6],[24,-21.8],[-12.5,-21.8],[-12.5,-28.4],[-28.2,-28.4],[-28.2,18.2],[-30.5,18.2]];
  // The solid part stands 0.3 m behind the painted walls, so that windows are really set back in them.
  const CORE=[[-30.2,29.6],[28.2,29.35],[28.2,-19.3],[23.7,-19.3],[23.7,-21.5],[-12.7,-21.5],[-12.7,-28.1],[-27.9,-28.1],[-27.9,18.5],[-30.2,18.5]];
  prism(body,inner,CORE,base,top-.02,[[COURT[0]-1.3,COURT[1]+1.3,COURT[2]-1.3,COURT[3]+1.3],...WELLS]);
  // The whole roof in one picture, 68 m across: tiles of 62 cm under old cement in patches with ragged edges, worn through and
  // spotted. Where the patches lie and their colours are read off the Lands Department's model from above. [colour, x0, x1, z0, z1]
  {
    const cv=document.createElement("canvas"),N=hk.far?1024:2048,k=N/68;cv.width=cv.height=N;const g=cv.getContext("2d"),r=(...a)=>{let h=7;for(const v of a)h=Math.imul(h^(v*374761393+0x9e3779b9),668265263);return ((h^h>>>15)>>>0)/4294967296;};
    const P=(x,z)=>[(x+34)*k,(z+34)*k],ring=(pts,c,a)=>{g.globalAlpha=a;g.fillStyle=c;g.beginPath();pts.forEach((p,i)=>i?g.lineTo(...p):g.moveTo(...p));g.closePath();g.fill();g.globalAlpha=1;};
    const ragged=(c,x0,x1,z0,z1,id,a=.85,rag=.4)=>{const pts=[],edge=(p,q,e)=>{const n=Math.max(2,Math.round(Math.hypot(q[0]-p[0],q[1]-p[1])/.45));for(let i=0;i<n;i++){const v=rag*(r(id,e,i)-.5)*(1+2*r(id,e,i>>2));pts.push(P(p[0]+(q[0]-p[0])*i/n+(e%2?v:0),p[1]+(q[1]-p[1])*i/n+(e%2?0:v)));}};edge([x0,z0],[x1,z0],0);edge([x1,z0],[x1,z1],1);edge([x1,z1],[x0,z1],2);edge([x0,z1],[x0,z0],3);ring(pts,c,a);};
    g.fillStyle="#908e88";g.fillRect(0,0,N,N);
    for(let i=0;i<110;i++)for(let j=0;j<110;j++){const v=r(i,j);g.fillStyle=v<.5?"#000":"#fff";g.globalAlpha=.09*Math.abs(v-.5)*2;g.fillRect(i*.62*k,j*.62*k,.6*k,.6*k);}
    g.globalAlpha=.24;g.fillStyle="#57524a";for(let i=0;i<110;i++){g.fillRect(i*.62*k,0,Math.max(1,.035*k),N);g.fillRect(0,i*.62*k,N,Math.max(1,.035*k));}g.globalAlpha=1;
    [["#92866f",-26,-16.2,-18.8,3.4,.55],["#a3a5a5",-26,-13,-28.1,-19,.9],["#a9b1b4",-15.5,-10.4,-14.4,-6.8,.85],["#a7aeb0",-15.4,-14.2,-18.8,-14.4,.8],["#a3a7a6",14.7,19.3,-18.9,-13.6,.8],["#a4a7a5",18,19.3,-13.6,-9.1,.75],["#a7aaa8",21,27.2,-5.2,2.8,.75],["#a2a7a9",-25.8,-16.6,12.3,17.6,.85],["#8d7c63",6.3,11.3,7.7,10.2,.8],["#b4b1a4",9,12.6,4.4,7.7,.6],["#a8afb0",12.6,16.4,4.2,12,.6],["#766a52",10,14.6,-18.8,-13.8,.6],["#a6a9a6",-15,-9,17.5,21.5,.45],["#8b8172",-6,12,19,27.5,.3],["#988d78",20,27.5,-19,-9,.3],["#8c8069",-30,-3.5,29.7,32.6,.6],["#6b624f",-3.2,23.8,29.7,32.6,.85],["#85795f",3,9,29.8,32.5,.5],["#8e8a80",15,20,29.8,32.5,.6]].forEach(([c,a,b,d,e,o],i)=>ragged(c,a,b,d,e,i+1,o,i<15?.55:.25));
    for(const [a,b,d,e] of [[21,25.1,-1.2,-.2],[6.5,7.6,4.4,7.7],[22.6,24.3,2,2.7],[26.3,26.8,-.6,1.1]])ragged("#d2d2cc",a,b,d,e,40+a,.9,.06);
    // spots: cement worn through, lichen and soot, in drifts
    for(let i=0;i<(hk.far?1400:4200);i++){const q=r(i,1),dx=r(i>>5,2)*64-32,dz=r(i>>5,3)*64-32,x=dx+(r(i,4)-.5)*9,z=dz+(r(i,5)-.5)*7,s=.06+.42*r(i,6)**3,n=9,pts=[];for(let j=0;j<n;j++){const a=j/n*6.2832,d=s*(.5+.9*r(i,j,7));pts.push(P(x+Math.cos(a)*d*1.5,z+Math.sin(a)*d));}ring(pts,q<.55?"#5f594e":q<.8?"#6f6048":"#b3b1a8",.16+.24*r(i,8));}
    const map=new T.CanvasTexture(cv);map.repeat.set(1/68,1/68);map.offset.set(.5,.5);map.anisotropy=8;map.colorSpace=T.SRGBColorSpace;deck.map=map;deck.color.set("#ffffff");
  }
  prism(roof,deck,PLAN,top-.02,top+.02,[[LEAN,...COURT.slice(1)],...WELLS]);
  box(body,inner,-30.2,23.7,10.3,top-.04,29.3,32.4);            // the front, 3 m out over the pavement
  box(body,white,-30.5,24,10.1,10.3,29.6,32.7);
  prism(roof,deck,[[-30.5,32.7],[24,32.7],[24,29.6],[-30.5,29.6]],top,top+.02);
  box(body,inner,28.2,30.9,9.9,setback-.02,-5.6,16.7);     // Mody Road bays; the top three storeys stand back
  box(body,white,28.5,31.2,9.7,9.9,-5.9,17);
  box(roof,slab,28.5,31.2,setback-.02,setback+.02,-5.9,17);

  const clad=window.HK_PROPS.cladding({hk,across:62,roofs:46,seed:"mirador"}),rooms=hk.far?null:window.HK_PROPS.rooms({hk,seed:"mirador"});
  const F=window.miradorFacade({T,root,hk,far:hk.far,rooms,clad,rise,base,storeys}),{PALE,WARM,MAUVE,WHITE,BLUE}=F.paints,N=window.HK_MIRADOR_COUNTS;
  const rows=side=>N[side].split("/").map(r=>r.split(" ")),even=(a,b,n)=>Array.from({length:n+1},(_,i)=>a+(b-a)*i/n),each=(text,n=storeys)=>Array.from({length:n},()=>text.split(" ").filter(Boolean));
  F.bays(F.wall([-30.5,32.7],[24,32.7]),even(0,54.5,12),[MAUVE,MAUVE,PALE,PALE,PALE,PALE,PALE,PALE,PALE,PALE,MAUVE,MAUVE],rows("front"),"front",{low:-.1});
  F.bays(F.wall([24,-21.8],[-12.4,-21.8]),even(0,36.4,8),[MAUVE,WARM,WARM,WARM,WARM,WARM,WARM,MAUVE],rows("back"),"back",{pier:.34});
  F.bays(F.wall([-28.2,-28.4],[-28.2,16.8]),even(0,45.2,10),[MAUVE,MAUVE,WARM,WARM,WARM,WARM,WARM,WARM,WARM,MAUVE],rows("north"),"north",{pier:.3});
  const mody=rows("mody"),five=[WARM,WARM,MAUVE,PALE,PALE],inset=11;
  F.bays(F.wall([28.5,17],[28.5,-5.9]),even(0,22.9,5),five,mody.slice(0,3),"modyhigh");
  F.bays(F.wall([31.2,17],[31.2,-5.9]),even(0,22.9,5),five,mody.slice(3),"mody",{top:base+10*rise,low:-.5});
  // The plain walls. The numbers after `drains` are the short pipes that run across them, in metres.
  F.plain(F.wall([28.5,29.65],[28.5,19.3]),BLUE,rows("south"),"south",{drains:[[.5,3.7],[5.5,10.3]]});
  F.plain(F.wall([28.5,-8.2],[28.5,-19.6]),BLUE,rows("souths"),"souths",{drains:[[2.2,5.3],[8.1,11.2]]});
  F.plain(F.wall([24,32.7],[24,29.65]),MAUVE,rows("tip"),"tip",{low:-.1});
  F.plain(F.wall([24,29.65],[28.5,29.65]),BLUE,rows("west"),"west",{drains:[[2.2,4.4]]});
  F.plain(F.wall([28.5,-19.6],[24,-19.6]),WHITE,rows("east"),"east");
  F.plain(F.wall([24,-19.6],[24,-21.8]),WHITE,each(""),"step");
  F.plain(F.wall([-12.4,-28.4],[-28.2,-28.4]),WHITE,rows("wing"),"wing",{k:"b"});
  F.plain(F.wall([-12.4,-21.8],[-12.4,-28.4]),WHITE,each("47-53"),"return");
  F.plain(F.wall([-30.5,18.2],[-30.5,32.7]),WHITE,rows("end"),"end",{low:-.1,k:"b",ledge:[2.4,11.6]});
  F.plain(F.wall([-28.2,18.2],[-30.5,18.2]),WHITE,each(""),"corner");
  F.plain(F.wall([-28.2,16.8],[-28.2,18.2]),MAUVE,each(""),"nook");
  F.plain(F.wall([28.5,17],[31.2,17]),WARM,each("5-18",inset),"bayfront",{top:base+10*rise,low:-.5});
  F.plain(F.wall([31.2,-5.9],[28.5,-5.9]),WARM,each("7-22",inset),"bayback",{top:base+10*rise,low:-.5});
  // The stair windows with horizontal louvres, either side of the Mody Road bays.
  for(const [z0,z1] of [[17,19.3],[-8.2,-5.9]]){
    box(openings,dark,28.4,28.42,base,top,z0,z1);
    for(let s=0;s<storeys;s++){const y=base+s*rise;box(openings,louvre,28.4,28.56,y+2.25,y+rise+.1,z0,z1);for(let k=0;k<5;k++)box(openings,louvre,28.4,28.72,y+.35+k*.42,y+.51+k*.42,z0+.05,z1-.05);}
  }
  // Rounded balconies beside the corner of the northern wing, one a storey.
  for(let s=0;s<storeys;s++){
    const wall=new T.Mesh(store.curve??=new T.CylinderGeometry(1,1,1.05,12,1,false,Math.PI/2,Math.PI),white);
    wall.scale.set(1,1,.8);wall.position.set(-16.1,base+s*rise+.5,-28.4);wall.castShadow=true;openings.add(wall);
    box(openings,dark,-17.05,-15.15,base+s*rise+1.05,base+s*rise+2.5,-28.46,-28.38);
  }

  // The covers of the water tanks: brown boards stained dark, on beams.
  const planks=F.std("#ffffff",.95),tank=(x0,x1,z0,z1,y)=>{const n=Math.round((z1-z0)/.62);for(let i=0;i<n;i++)box(roof,planks,x0,x1,y,y+.03+.03*(i%2),z0+(z1-z0)*i/n,z0+(z1-z0)*(i+1)/n,F.pick(["#5b5145","#665a4a","#4c463c","#6f6250"],x0,i));for(let k=1;k<4;k++)box(roof,planks,x0+(x1-x0)*k/4-.05,x0+(x1-x0)*k/4+.05,y,y+.12,z0,z1,"#77715f");};

  // ---- Central court; its galleries and all that lies on the roof are in roof.js ---------
  window.miradorRoof({T,F,far:hk.far,base,top,rise,storeys,court,roof,terrace:podium,box,white,old,COURT,LEAN,WELLS});
  // Light wells: pale walls, a small window a storey on the long sides, one drain.
  const well=F.std("#a9a79e",.95,0,{vertexColors:true}),drain=F.std("#77746c",.8);
  for(const [x0,x1,z0,z1] of WELLS)for(const [p,q] of [[[x0,z0],[x1,z0]],[[x1,z1],[x0,z1]],[[x0,z1],[x0,z0]],[[x1,z0],[x1,z1]]]){
    const w=F.wall(p,q),n=hk.far?4:storeys;for(let s=0;s<n;s++)w.pane(well,0,w.len,base+s*(top-base)/n,base+(s+1)*(top-base)/n,.012,.12+.75*((s+1)/n)**2);
    if(!hk.far)for(let s=storeys-6;s<storeys;s++){const y=base+s*rise;w.pane(dark,w.len/2-.35,w.len/2+.35,y+1.1,y+1.95,.02);if(F.dice(x0,z0,p[0],s)<.35)w.put("ac",w.len/2,y+.75,.02,"#bdb8ab",.8);}
    w.bar(drain,.18,.28,base,top,.02,.12);
  }
  {
    // Lift tower: a plain shaft under a wider head, with two open tanks on top of it.
    box(court,white,-13.2,-7.5,base,53.1,-3.1,3.5);
    box(roof,old,-15,-7,53.1,55.2,-3.5,3.9);box(roof,old,-15,-13,top,53.1,-3.1,3.5);
    for(const [xa,xb,za,zb] of [[-15,-7,-3.5,-3.1],[-15,-7,3.5,3.9],[-15,-14.6,-3.1,3.5],[-7.4,-7,-3.1,3.5],[-11.2,-10.8,-3.1,3.5]])box(roof,old,xa,xb,55.2,55.7,za,zb);
    for(const [xa,xb] of [[-14.6,-11.2],[-10.8,-7.4]])tank(xa,xb,-3.1,3.5,55.2);
    // A stair tower joins it to the storeys east of it. Only its folded white roof is seen, in 2013; the shaft is kept plain.
    box(court,white,-7.4,-3.6,base,49,-.95,1.65);
    for(let s=0;s<storeys-1;s++)for(const [z0,z1] of [[-.97,-.95],[1.65,1.67]])box(court,dark,-6.4,-4.6,base+s*rise+1.35,base+s*rise+2.15,z0,z1);
    const flights=new T.InstancedMesh(cube,white,3);let n=0;
    const board=(x,y,z,w,h,d,turn)=>{spot.position.set(x,y,z);spot.rotation.set(0,0,turn);spot.scale.set(w,h,d);spot.updateMatrix();flights.setMatrixAt(n++,spot.matrix);spot.rotation.set(0,0,0);};
    for(const x of [-6.35,-5.15,-3.95])board(x,50.1,.35,1.4,.14,3.2,x===-5.15?-.5:.5);
    flights.count=n;flights.castShadow=flights.receiveShadow=true;court.add(flights);
  }

  // ---- Roof ------------------------------------------------------------------------------
  const wallRing=(ring,y0,y1,t,material=old)=>ring.forEach((p,i)=>{const q=ring[(i+1)%ring.length],[xa,xb]=[p[0],q[0]].sort((a,b)=>a-b),[za,zb]=[p[1],q[1]].sort((a,b)=>a-b);box(roof,material,xa-(xa===xb?t/2:0),xb+(xa===xb?t/2:0),y0,y1,za-(za===zb?t/2:0),zb+(za===zb?t/2:0));});
  const rect=([x0,x1,z0,z1])=>[[x0,z0],[x1,z0],[x1,z1],[x0,z1]];
  wallRing([[-30.4,32.6],[23.9,32.6],[23.9,29.5],[28.4,29.5],[28.4,-19.5],[23.9,-19.5],[23.9,-21.7],[-12.6,-21.7],[-12.6,-28.3],[-28.1,-28.3],[-28.1,18.3],[-30.4,18.3]],top,parapet,.2);
  wallRing(rect([-15.15,COURT[1]+.25,COURT[2]-.2,COURT[3]+.1]),top,parapet,.4);
  WELLS.forEach(([x0,x1,z0,z1])=>wallRing(rect([x0-.15,x1+.15,z0-.15,z1+.15]),top,52.2,.3));
  // Lift and tank houses, open tanks on two of them; [x0,x1,z0,z1,height,open top].
  for(const [x0,x1,z0,z1,y,open] of [[11.2,18.3,-13.3,-5.1,55.8,1],[11.2,18.3,15.9,23.9,55.8,1],[-8,1.2,-10.4,-5.8,54.7],[-21.6,-17,-1.4,1.85,55.9],[10,14.7,-1.4,3.2,54.6],[-8,-3.3,16.7,21.4,54.6]]){
    box(roof,old,x0,x1,top,open?y-.35:y,z0,z1);
    if(open){wallRing(rect([x0+.15,x1-.15,z0+.15,z1-.15]),y-.35,y,.3);tank(x0+.3,x1-.3,z0+.3,z1-.3,y-.35);}
  }
  // Stair heads with a sloping top.
  const wedge=new T.Shape([new T.Vector2(-.5,0),new T.Vector2(.5,0),new T.Vector2(.5,.35),new T.Vector2(-.1,1),new T.Vector2(-.5,1)]),slope=new T.ExtrudeGeometry(wedge,{depth:1,bevelEnabled:false});slope.translate(0,0,-.5);
  for(const [x0,x1,z0,z1,turn] of [[-30.4,-25.6,18.4,21.5,0],[-15.3,-12.6,-27,-22.5,1],[24.6,28.3,-8.2,-5.7,0],[24.6,28.3,16.8,19.4,0]]){
    const m=new T.Mesh(slope,old);m.position.set((x0+x1)/2,top,(z0+z1)/2);m.rotation.y=turn?Math.PI/2:0;m.scale.set(turn?z1-z0:x1-x0,2.4,turn?x1-x0:z1-z0);m.castShadow=m.receiveShadow=true;roof.add(m);
  }

  // ---- Podium: shops on four streets, two more shopping floors, and the lanes through it -------
  // Where the four ways in come out is measured; how they meet inside is a guess.
  const southAt=z=>27.9+(z+29.8)/59.5*3,WAYS={x:[[-8.2,-4],[5.9,10.4]],z:[[-13.8,-8.7],[4.1,6.9]]},high=7.6,HOLE=[-3.4,3.6,-3.4,3.1];
  const xs=[[-30.5,-8.2],[-4,5.9],[10.4,null]],zs=[[-29.8,-13.8],[-8.7,4.1],[6.9,29.7]];
  // Shops stand in a ring 3.4 m deep behind the street walls; the blocks behind them are solid, with the lanes between.
  // Close by, the lanes have shops of their own 1.8 m deep, so the blocks stand back from them too.
  const in_=hk.far?0:1.8;
  for(const [y0,y1,d,e] of [[0,4.7,3.4,in_],[4.7,high,.35,0]])for(const [x0,x1] of xs)for(const [z0,z1] of zs){
    const mid=x0===-4&&z0===-8.7,west=x0===-30.5?d:mid&&y0?0:e,a=x0+west,c=z0===-29.8?z0+d:z0+e,f=z1===29.7?z1-d:z1-(mid&&!y0?1.8:e),r=z=>x1?x1-e:southAt(z)-d;
    prism(podium,cream,[[a,c],[r(c),c],[r(f),f],[a,f]],y0,y1,mid&&y0?[HOLE]:[]);
  }
  box(podium,slab,HOLE[0],HOLE[1],4.7,6.2,HOLE[2],HOLE[3]);
  // Each lane stops at the turn into the next one; the rest is filled up behind the shops of the street opposite.
  const stop=(x0,x1,z0,z1,y0=0)=>box(podium,cream,x0,x1,y0,high,z0,z1);
  stop(5.9,10.4,-26.4,-13.8-in_);stop(-8.2,-4,6.9+in_,26.3);stop(10.4+in_*.2,26,4.1,6.9);
  if(hk.far)stop(-27.1,-8.2,-13.8,-8.7);else{stop(-27.1,-12.7,-13.8,-8.7);stop(-12.7,-8.2,-13.8,-12.2);stop(-12.7,-8.2,-10.3,-8.7);stop(-12.7,-8.2,-12.2,-10.3,4.2);stop(5.9,10.4,-15.6,-13.85,4.7);stop(-8.2,-4,6.95,8.7,4.7);}
  // Side walls of the lanes between the street and the blocks.
  if(hk.far)for(const [x0,x1,z0,z1] of [[-8.3,-8.2,-29.5,-26],[-4,-3.9,-29.5,-26],[5.8,5.9,26,29.4],[10.4,10.5,26,29.4],[-30.2,-27,4,4.1],[-30.2,-27,6.9,7],[24,28.4,-13.9,-13.8],[24,28.5,-8.7,-8.6]])stop(x0,x1,z0,z1);
  else for(const [x0,x1,z0,z1] of [[-8.6,-8.2,-29.5,-26],[-4,-3.6,-29.5,-26],[5.5,5.9,26,29.4],[10.4,10.8,26,29.4],[-30.2,-27,3.7,4.1],[-30.2,-27,6.9,7.3],[24,28.4,-14.2,-13.8],[24,28.5,-8.7,-8.3]])stop(x0,x1,z0,z1,4.7);
  prism(podium,cream,[[-30.15,-29.45],[27.55,-29.45],[30.55,29.35],[-30.15,29.35]],high,base-.02,[HOLE]);
  prism(podium,cream,[[-30.5,-29.8],[27.9,-29.8],[30.9,29.7],[-30.5,29.7]],base-.02,base,[HOLE]);
  box(podium,slab,-12.4,27.8,base,base+.04,-29.6,-21.8);
  for(const x of [-12.32,-6.8,-1.2,4.5,10.2,15.8,21.8,27.6])box(podium,white,x-.08,x+.08,base,base+1.5,-29.7,-21.8);
  box(podium,white,-12.4,27.8,base,base+1.1,-29.8,-29.65);
  box(podium,white,-30.5,-28.2,base,base+1.1,-29.8,18.2);
  box(podium,white,15.8,27.8,base,base+2.7,-26.5,-21.8);
  const P=window.miradorPodium({T,hk,detail,F,parent:podium,box,materials:{cream,slab}});
  // close by it leaves a hole for the stairs that go down from Carnarvon Road
  if(hk.far)box(ground,lane,-30.5,27.9,-.2,.03,-29.8,29.7);else for(const v of [[-30.5,-27.1,-29.8,17.95],[-30.5,-27.1,20.45,29.7],[-27.1,27.9,-29.8,29.7]])box(ground,lane,v[0],v[1],-.2,-.02,v[2],v[3]);                  // close by, lanes and shops have floors of their own
  for(let k=0;k<3;k++)box(ground,dark,5.9,10.4,.02,.15*(k+1),26,29.4-.3*k);          // three steps up at the front entrance, 2020 photograph
  box(ground,lane,5.9,10.4,.02,.44,hk.far?6.9:7.8,28.77);

  // Under the storeys that stand out over the pavement: ribs in line with the piers above, drains, and damp stains.
  const damp=F.std("#ffffff",.95);
  for(let i=0;i<=12;i++){const x=-30.5+54.5*i/12;box(podium,white,Math.max(-30.5,x-.12),Math.min(24,x+.12),9.86,10.1,29.72,32.7);}
  for(const [z,r,c] of [[30.15,.07,"#a5a7a5"],[30.4,.04,"#a5a7a5"],[31.9,.035,"#8b8d8a"]])box(podium,damp,-30.4,23.9,9.72-r,9.72+r,z-r,z+r,c);
  for(const [z0,z1,x] of [[-5.9,17,31.2]])for(const z of [-3.6,1,5.5,10.1,14.7])box(podium,white,28.6,x,9.5,9.7,z-.1,z+.1);
  if(!hk.far)for(let i=0;i<60;i++){const x=-30+53.5*F.dice("damp",i),z=30+2.4*F.dice("damp2",i),w=.2+.9*F.dice("damp3",i);box(podium,damp,x,Math.min(23.9,x+w),10.09,10.098-.0001*i,z,z+.15+.3*F.dice("damp4",i),F.pick(["#a7a59b","#9b988d","#b0aca0"],"damp",i));}

  // Alone in the viewer the building stands on a strip of pavement that fades out; on the map the streets are the district's.
  if(!detail&&window.HK_PROPS.roadside){
    const pave=group("ground");pave.name="studio_only_road_extension";const r=window.HK_PROPS.roadside({hk,group:pave,seed:"mirador"}),J={color:[.03,.027,.024],width:.007};
    // grey bricks on Nathan Road, June 2020; small red-brown ones on the three other sides, June and November 2022
    r.fade([[41,29.6],[-40.6,29.6]],{surface:"bricks",mix:[[.25,.245,.235,.5],[.17,.166,.16,.28],[.31,.30,.285,.14],[.12,.117,.112,.08]],joint:J,size:[.2,.1],width:7,out:4,ends:7,side:-1,y:0});
    r.fade([[-30.4,29.6],[-30.4,-29.7],[27.8,-29.7],[30.84,30.3]],{surface:"bricks",mix:[[.225,.118,.094,.42],[.155,.08,.064,.26],[.28,.158,.13,.18],[.10,.062,.053,.09],[.17,.162,.152,.05]],joint:J,size:[.2,.1],patch:.12,width:9,out:3.5,ends:0,side:-1,y:-.012});r.finish("pavement");
  }

  F.done(openings);

  // ---- Everything boxed so far, one draw call per material and group -----------------------
  delete store.curve;const shade=new T.Color();
  for(const {parent,material,list} of store.values()){
    const mesh=new T.InstancedMesh(cube,material,list.length);
    list.forEach(([x0,x1,y0,y1,z0,z1,color],i)=>{
      spot.position.set((x0+x1)/2,(y0+y1)/2,(z0+z1)/2);spot.scale.set(Math.max(.01,x1-x0),Math.max(.01,y1-y0),Math.max(.01,z1-z0));spot.updateMatrix();mesh.setMatrixAt(i,spot.matrix);if(color)mesh.setColorAt(i,shade.set(color));
    });
    mesh.castShadow=material!==glass;mesh.receiveShadow=true;
    if(material===glass)mesh.name="mirador_windows_"+parent.name;
    parent.add(mesh);
  }

  root.userData.detailViews={
    nathan:{target:[0,24,30],theta:.02,phi:1.52,distance:78,fieldOfView:50},
    corner:{target:[-22,24,24],theta:-.8,phi:1.68,distance:52,fieldOfView:66},
    entrance:{target:[8.2,3.4,30],theta:-.25,phi:1.52,distance:12,fieldOfView:55},
    mody:{target:[29,24,4],theta:1.2,phi:1.4,distance:80,fieldOfView:50},
    back:{target:[2,22,-26],theta:Math.PI,phi:1.45,distance:80,fieldOfView:50},
    court:{target:[-2,38,5],theta:.5,phi:.55,distance:48,fieldOfView:50},
    roof:{target:[-1,51,2],theta:.35,phi:.75,span:62,frameWidth:86},
    arcade:{target:[8.1,2.3,16],theta:0,phi:1.54,distance:11,fieldOfView:70},
    night:{target:[-12,14,30],theta:-.62,phi:1.6,distance:62,fieldOfView:58,lightScale:[.24,.32,.20],exposure:1.2}
  };
  root.userData.setPreviewView=view=>{const on=view==="night";if(rooms)rooms.night.value=on?1:0;hk.strength.value=on?.14:1;root.traverse(o=>{const d=o.material?.userData?.dusk;if(d)o.material.emissiveIntensity=d[on?1:0];});};
  rooms?.finish(root);hk.finish();
  if(!hk.far){
    const aged=window.HK_PROPS.weather({hk});
    for(const m of [PALE,WHITE,BLUE])aged(m,"plaster",{broad:.28,patch:.24,runs:.9,foot:0,mould:.06});
    aged(WARM,"plaster",{broad:.3,patch:.2,runs:.9,foot:0,mould:.25});
    aged(MAUVE,"plaster",{broad:.75,patch:.7,runs:1.5,foot:0,mould:.22});
    aged(P.wallM,"plaster",{broad:.3,patch:.3,runs:.35,foot:.5,mould:.12});aged(P.wallG,"plaster",{broad:.45,patch:.35,runs:.4,foot:.6,mould:.3});aged(P.beam,"plaster",{patch:0,runs:1,mould:.06});aged(white,"plaster",{runs:1.2,mould:.3});aged(cream,"plaster",{runs:.7});aged(deck,"tile",{broad:.3,patch:.2});aged(old,"plaster",{broad:.4,patch:.35,runs:1.1,foot:.3,mould:.4});
    aged.finish(root);
  }
  return root;
};
