// 灣仔渡輪碼頭 · Wan Chai Ferry Pier (third pier, August 2014)
//
// Metres. y 0 is the pier deck, 4.3 m above principal datum; the harbour lies 3 m lower. Before the heading, +x is east and
// +z is south, to the shore. Levels, bays, struts, stairs and planters were measured on the Lands Department's 3D model; what that
// model lacks (inner walls, shore canopies, foot of the slanting walls) was cut from pairs of photographs whose cameras were solved
// on its columns. The pier is the same on both sides of x -0.15, so most parts are written once, as distance d from that line.
window.WAN_CHAI_PIER={
  axis:-.15,sea:-3,
  floor:3.6,stage:1.1,soffit:10.1,roof:10.62,eaves:11.3,canopy:14.6,
  // Columns of the long sides, from the sea to the shore.
  columns:[-34.16,-28.15,-22.06,-15.88,-9.56,-3.2,2.96,9.27,15.46,21.81,27.78,33.75],
  moorings:[-31.7,-24.9,-10.4,12.8,24.5],
  // Struts of each bay as lines [z, y, z, y, …] in the plane of the columns; every bay is different.
  struts:[
    [[-33.9,7.6,-32.4,9,-31.75,10.4],[-31.25,10.4,-30,8.3,-28.4,7.05],[-32.4,8.9,-29.6,8.1],[-33.9,6.4,-29.4,7.75]],
    [[-22.4,6.65,-24.1,8.2,-26.35,10.4],[-27.9,7.55,-25.6,9.15],[-26.2,8.3,-24,7.85]],
    [[-16.2,6.3,-17.7,7.9,-19.05,10.4],[-17.6,8.1,-17.5,10.4],[-21.8,7.75,-20.9,8.5,-20.3,10.4],[-20.9,8.4,-17.9,7.85]],
    [[-15.6,6.5,-13.9,8.7,-13.05,10.4],[-9.9,7,-13.9,8.7],[-11.2,7.8,-10.4,10.4]],
    [[-9.3,7.6,-7.4,9,-6.5,10.4],[-3.6,8.2,-4.9,8.7,-6.1,10.4],[-7.4,8.9,-4.7,8.5]],
    [[-2.8,8.2,-1.2,9.35,-.75,10.4],[2.6,8.5,.5,9.4,-.05,10.4],[-1.2,9.4,1.5,8.8],[-2.8,7.5,2.6,7.5]],
    [[3.3,7.9,5.7,9,7.2,10.4],[9,7,5.5,8.55]],
    [[9.6,7.45,11.4,8.8,12,10.4],[15.2,6.75,11.3,8.7],[13.8,7.8,12.5,10.4]],
    [[15.8,7.4,19.9,8.9],[21.5,8.1,19.9,8.95,18.1,10.4],[17.5,8.1,17.75,10.4]],
    [[22.2,9.1,23.95,10.4],[23.3,9.75,25.6,8.6,27.5,7.6],[24.8,9.1,25.4,10.4],[22.2,7.6,25.7,8.35]],
    [[28.1,9.2,30.6,8.35,33.5,7.25],[28.1,6.75,31,8.05],[30.8,8.4,29.35,10.4]]
  ],
  // The sea end, lines [x, y, …].
  north:{columns:[-7.35,-.25,6.85],struts:[[-7.7,5.95,-11.65,10.4],[-12.4,6.85,-10,7.75],[-9.9,8.5,-9.2,10.4],[-.6,6.75,-2.35,10.4],[-7.1,6.95,-2.2,9.9],[6.5,6.4,.8,9.65],[.1,8.75,.9,9.75],[4.4,7.6,4.9,10.4],[12.1,7.25,8.9,10.4],[7.2,7.25,10.1,8.7]]},
  // Outlines of the right-hand half, from the middle of the sea end round to the middle of the shore end.
  deck:[[12.6,-37.75],[14.55,-35.9],[14.55,36.95],[19.05,40.8],[19.05,43.2]],
  level:[[10.95,-36.45],[12.2,-36],[12.95,-35.1],[13.4,-33.9],[13.5,-22.1],[13.5,36.35],[11.75,38.6],[12.2,39.3],[8.4,43.9],[7.3,43.6]],
  eave:[[10.9,-36.55],[12.1,-35.9],[12.95,-35.1],[13.45,-34],[13.6,35.6],[13.8,36.35],[15.75,38],[16.2,38.8],[16,39.9],[14.75,41.3],[11.05,38.25],[9.05,40.7],[9.6,41.3],[8.2,42.1],[6.9,42.75],[5.2,43.25],[3.15,43.75],[1,44]],
  platform:[[17.65,39.7],[18.2,40],[18.8,40.5],[19.05,41.1],[19,41.9],[18.55,42.45],[16,45.6],[15.35,46],[14.5,45.75],[13.45,44.85],[15.15,42.7],[15.75,42]],
  drum:[[13.95,36.7],[17.8,40],[17.95,40.6],[16.75,42.4],[16.45,42.65],[16.1,42.7],[15.5,42.2],[11.95,39.2]],
  // Stairs: [d, z] of both ends of the lower edge, its height, the same of the upper edge, risers.
  stairs:[[[17.6,44.3],[14.35,48],0,[14.8,42],[11.55,45.85],1.72,10],[[14.15,41.35],[10.9,45.25],1.72,[11.85,39.2],[8.3,43.85],3.6,11],
    [[13.95,36.7],[12.15,39],3.6,[15.75,38.1],[13.85,40.4],5.4,10],[[16.5,38.7],[14.6,41],5.4,[17.65,39.7],[15.75,42],6.6,7],
    [[15.15,42.7],[13.45,44.8],6.6,[13.45,41.3],[11.65,43.5],8.4,11],[[12.45,40.4],[10.65,42.6],8.4,[10.55,38.9],[8.75,41.1],10.62,13]],
  // Planters on the roof: outline [x, z] and height of the kerb; seats with glass sides.
  beds:[[[[-6.6,-28.4],[-5.5,-28.5],[-5.5,-29.5],[-3.4,-29.4],[-3.1,-25],[-4.1,-24.6],[-6.9,-22.9],[-7.1,-28.4]],11.1],[[[2.1,-29.6],[4.3,-29.6],[5.3,-29.5],[5.3,-28.4],[6.8,-28.4],[6.8,-23.7],[3.6,-24.9]],11.1],[[[-6.7,-17.8],[-2.3,-21.9],[-1.4,-21.9],[-.2,-20.2],[-.2,-13.6],[-4.4,-12.6],[-7.1,-13.9]],11.1],[[[3.9,-20.5],[6.8,-19.4],[6.8,-14.8],[4,-13.9],[2.9,-14.9],[2.9,-19.4]],11],[[[-7.4,-10.3],[-.95,-9.3],[-1,-4.1],[-7.4,-3.1]],11.9],[[[2.2,-9.8],[6.6,-12],[7.2,-11.6],[7.2,-4.4],[5.3,-3.1],[2.7,-3.4]],11.9],
    [[[-12.7,24.8],[-10.4,24.8],[-9.3,28],[-10.2,33.7],[-12.7,33.7]],10.95],[[[9.1,18.7],[12,18.7],[12,33.7],[9.6,33.7],[8.6,22]],10.95]],
  seats:[[[-6.6,-30.7],[-3.5,-30.7],[-3.7,-29.5],[-5.5,-29.5],[-5.5,-28.5],[-6.6,-28.4]],[[1.8,-30.7],[6.4,-30.7],[6.4,-28.5],[5.3,-28.5],[5.3,-29.5],[2.1,-29.6]],[[-6.7,-19.1],[-4,-21.5],[-2.5,-21.5],[-6.6,-17.8]],[[3.9,-20.4],[4.4,-21.4],[6.3,-20.8],[6.3,-19.7]]],
  benches:[[-11.2,-22.2,-4.1],[10.95,-22.1,-4.1],[-11.2,-.1,18.6],[10.95,-.3,15.5]],
  lights:[[-7.76,-28.7],[7.4,-28.7],[7.43,-23.45],[-7.77,-22.7],[7.36,-15],[-7.75,-13.8],[7.45,-12.3],[-7.87,-10.35],[7.4,-4.1],[-7.8,-2.8]],
  trees:[[-3.6,-6.5,3.6],[4.6,-8.6,3.2],[5.1,-5,3],[-2.6,-15.6,3.2],[5.2,-26.3,2.8],[-11.4,27,3.6],[-11.2,30.5,4],[-11.3,33,3.4],[10.6,22,2.6]],
  aerials:[[-7.85,41.6,14.2],[-6.9,42,14.1],[-6.05,42.3,14.1],[-4.3,42.9,13.1],[-3.1,43.1,13.2],[-1.95,43.4,13.7],[-.05,43.5,13.75],[1.7,43.25,13.2],[2.95,43,13.7],[5.05,42.7,13.6],[6.55,42.15,14],[7.7,41.5,13]],
  // Glass canopies on the shore. The large one is cut across at `cut`.
  glass:{x:[-2.3,9],z:[42.8,72.8],cut:47.5,posts:[.6,6],rows:[47.5,50.2,56.8,60.6,67.2,71],clad:56,edge:5.2,
    low:[[[17.25,42.9],[12.75,46.9],[8.4,47.2]],[[19.55,44.6],[14.45,49.4],[11.3,50.2],[8.4,50.2]]]}
};
window.buildWanChaiPier=detail=>{
  const P=window.makeLandmarkParts("wan-chai-pier",detail),{T,hk,root,far,pi,mat,box,beam,tube,face,slab,body,base,roof}=P,S=window.WAN_CHAI_PIER;
  const part=name=>{const g=new T.Group();g.name="wan-chai-pier_"+name;root.add(g);return g;};
  const shore=part("canopies"),green=part("green"),sea=part("sea");
  const clear=(color,opacity)=>mat(color,.18,.05,{transparent:true,opacity,side:T.DoubleSide,depthWrite:false});
  const m={
    white:mat("#d6d5d2",.72,.02),fascia:mat("#d2d0ca",.85,0),cream:mat("#c9bf9f",.88,0),soffit:mat("#d4d4cf",.9,0,{emissive:"#6d6e6a",emissiveIntensity:.35}),
    deck:mat("#8d8984",.95,0),concrete:mat("#9a968d",.95,0),paving:mat("#8f8680",.95,0),kerb:mat("#8b8e8e",.9,0),soil:mat("#5d5344",1,0),
    slate:mat("#3a424b",.5,.3),slateEdge:mat("#4a505a",.5,.3),pile:mat("#353b43",.8,.05),step:mat("#7f736a",.92,0),
    red:mat("#7b3540",.75,0),mural:mat("#17161a",.7,0),pink:mat("#a83a5c",.5,0),grey:mat("#8c9092",.6,.1),dark:mat("#3b3835",.9,0),warm:mat("#8a6f52",.85,0,{emissive:"#5a3b1c",emissiveIntensity:.35}),
    hall:mat("#41595b",.2,.15),tube:mat("#e6e5e0",.5,.05),panel:mat("#e9e8e4",.6,.03),skylight:mat("#3f7d74",.2,.1),
    steel:mat("#7d8a86",.55,.3),lift:mat("#1f5a3c",.55,.2),ramp:mat("#6e4038",.9,0),purple:mat("#5a2a78",.4,.15),wood:mat("#5d463c",.85,0),black:mat("#23262a",.6,.2),aerial:mat("#cfd0c6",.6,.05),
    rail:clear("#a9cfc4",.34),band:mat("#a9bfb0",.5,.02),glass:mat("#58c790",.25,0,{transparent:true,opacity:.78,side:T.DoubleSide,depthWrite:false,emissive:"#2f9a66",emissiveIntensity:.35}),seat:mat("#7fb5a8",.25,.05)
  };
  const X=(s,d)=>S.axis+s*d,both=f=>{f(-1);f(1);},mirror=half=>[...half.map(([d,z])=>[X(1,d),z]),...half.slice().reverse().map(([d,z])=>[X(-1,d),z])];
  const side=(s,poly)=>poly.map(([d,z])=>[X(s,d),z]);
  const B=(g,k,x0,x1,y0,y1,z0,z1)=>box(g,k,(x0+x1)/2,(y0+y1)/2,(z0+z1)/2,Math.abs(x1-x0),Math.abs(y1-y0),Math.abs(z1-z0));
  // An upright band along a line of [x, z] points.
  const band=(g,k,pts,y0,y1,closed=false)=>pts.forEach((a,i)=>{if(!closed&&!i)return;const b=pts.at(i-1);face(g,k,[b[0],y0,b[1]],[a[0],y0,a[1]],[a[0],y1,a[1]],[b[0],y1,b[1]]);});
  const line=(g,k,pts,w,d)=>{for(let i=1;i<pts.length;i++)beam(g,k,pts[i-1],pts[i],w,d);};

  // ======== Deck, piles and their caps ========
  slab(base,m.deck,mirror(S.deck),-.55,.55);
  const edge=[[S.axis-14.55,36.9],[S.axis-14.55,-35.9],[S.axis-12.6,-37.75],[S.axis+12.6,-37.75],[S.axis+14.55,-35.9],[S.axis+14.55,36.9]];
  for(let i=1;i<edge.length;i++){
    const [a,b]=[edge[i-1],edge[i]],l=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.max(2,Math.round(l/.85)),r=Math.atan2(a[1]-b[1],b[0]-a[0]),long=l>40;
    for(let k=0;k<n;k++){const t=(k+.5)/n,z=a[1]+(b[1]-a[1])*t;if(long&&Math.abs(z)<2.7)continue;box(base,m.pile,a[0]+(b[0]-a[0])*t,-1.75,z,.36,3.3,.34,r);}
    for(const [u,v] of long?[[0,(36.9-2.7)/l],[(36.9+2.7)/l,1]].map(p=>b[1]>a[1]?p.map(t=>1-t).reverse():p):[[0,1]])beam(base,m.pile,[a[0]+(b[0]-a[0])*u,-.15,a[1]+(b[1]-a[1])*u],[a[0]+(b[0]-a[0])*v,-.15,a[1]+(b[1]-a[1])*v],.3,.3);
  }
  // Pairs of taller mooring piles under one grey cap.
  for(const z of S.moorings)both(s=>{for(const e of [-.55,.55])B(base,m.pile,X(s,14.6),X(s,14.96),-3.4,.5,z+e-.18,z+e+.18);B(base,m.pile,X(s,14.5),X(s,15.02),.5,.95,z-.85,z+.85);});
  for(const z of S.columns)both(s=>{B(base,m.concrete,X(s,11),X(s,13.9),-1.3,-.5,z-.6,z+.6);tube(base,m.concrete,X(s,12.3),-2.6,z,.6,2.8);});

  // ======== Columns, struts and slabs ========
  S.columns.forEach((z,i)=>both(s=>{const wide=i===0||i===5||i===6,out=wide?13.15:12.9,w=wide?.38:.33;B(body,m.white,X(s,out-.7),X(s,out),0,S.soffit,z-w,z+w);}));
  both(s=>S.struts.forEach((bay,i)=>{const d=i===5?12.94:12.69,a=S.columns[i],c=S.columns[i+1],reach=z=>z-a<.7?a+.3:c-z<.7?c-.3:z;bay.forEach(q=>{for(let k=2;k<q.length;k+=2)beam(body,m.white,[X(s,d),q[k-1],reach(q[k-2])],[X(s,d),q[k+1],reach(q[k])],.42,.6);});
    if(i===5)B(body,m.grey,X(s,12.55),X(s,12.65),7.7,S.soffit,-2.8,2.6);}));
  for(const x of S.north.columns)B(body,m.white,x-.41,x+.41,0,S.soffit,-34.7,-34.05);
  for(const q of S.north.struts)for(let k=2;k<q.length;k+=2)beam(body,m.white,[q[k-2],q[k-1],-34.47],[q[k],q[k+1],-34.47],.6,.42);
  for(const x of [-7.33,6.89])tube(body,m.white,x,S.soffit/2,39.66,.4,S.soffit);
  B(body,m.white,-.59,.06,0,S.soffit,39.25,40.07);

  // Upper floor, with a notch at each landing stage.
  const level=mirror(S.level),notch=pts=>pts.flatMap((p,i)=>{const q=pts[(i+1)%pts.length],long=Math.abs(p[1]-q[1])>40;if(!long)return [p];const s=p[0]<0?-1:1,z=p[1]<q[1]?[-2.9,2.5]:[2.5,-2.9];return [p,[p[0],z[0]],[X(s,11.7),z[0]],[X(s,11.7),z[1]],[p[0],z[1]]];});
  slab(body,m.fascia,notch(level),3.2,.4);
  const sea0=mirror(S.level.slice(0,5)),tall=[...sea0.slice(5),...sea0.slice(0,5)];
  band(body,m.fascia,tall,3.18,4.22);both(s=>band(body,m.fascia,[[X(s,13.52),21.8],[X(s,13.52),36.35]],3.18,4.22));
  const inner=tall.map(([x,z])=>[S.axis+(x-S.axis)*.93,z<-36?-35.55:z]);band(body,m.fascia,inner,3.6,4.22);both(s=>band(body,m.fascia,[[X(s,12.55),21.8],[X(s,12.55),36.1]],3.6,4.22));
  for(let i=1;i<tall.length;i++)face(body,m.soil,[tall[i-1][0],4.1,tall[i-1][1]],[tall[i][0],4.1,tall[i][1]],[inner[i][0],4.1,inner[i][1]],[inner[i-1][0],4.1,inner[i-1][1]]);
  both(s=>B(body,m.soil,X(s,12.55),X(s,13.52),4,4.1,21.8,36.3));

  // Roof slab and the planting trough along its eaves.
  const eave=mirror(S.eave);slab(roof,m.paving,eave.map(([x,z])=>[S.axis+(x-S.axis)*.996,z*.997]),S.soffit+.02,S.roof-S.soffit-.02);band(roof,m.fascia,eave,S.soffit-.02,S.eaves,true);slab(roof,m.soffit,eave.map(([x,z])=>[S.axis+(x-S.axis)*.996,z*.997]),S.soffit-.01,.02);
  both(s=>{const q=side(s,[[9.9,-35.65],[11.3,-35.5],[12.1,-35],[12.5,-34.2],[12.65,-33],[12.65,36.85],[15.2,38.95],[13.85,40.6]]),o=side(s,S.eave.slice(0,10)),near=[0,1,2,3,3,4,7,9];
    band(roof,m.fascia,q,S.roof,S.roof+.22);band(roof,m.seat,q,S.roof+.22,S.eaves);line(roof,m.black,q.map(([x,z])=>[x,S.roof+1.05,z]),.06);q.forEach((a,i)=>{if(!i)return;const b=q[i-1],c=o[near[i-1]],e=o[near[i]];face(roof,m.soil,[b[0],S.eaves-.15,b[1]],[a[0],S.eaves-.15,a[1]],[e[0],S.eaves-.15,e[1]],[c[0],S.eaves-.15,c[1]]);});});
  B(roof,m.fascia,X(-1,9.9),X(1,9.9),S.roof,S.eaves,-35.7,-35.6);B(roof,m.soil,X(-1,10.5),X(1,10.5),S.eaves-.16,S.eaves-.14,-36.5,-35.65);
  // Deep curved beam under the shore end.
  const arc=S.eave.slice(12),low=arc.map(([d,z])=>[d*.94,z-1.1]);{const a=mirror(arc),b=mirror(low);for(let i=1;i<a.length;i++)if(i!==arc.length)face(roof,m.fascia,[a[i-1][0],S.soffit,a[i-1][1]],[a[i][0],S.soffit,a[i][1]],[b[i][0],S.soffit-.5,b[i][1]],[b[i-1][0],S.soffit-.5,b[i-1][1]]);}

  // ======== Behind the columns ========
  B(body,m.grey,-8.6,-4.4,0,3.2,-8,37.8);B(body,m.dark,.1,7,0,3.2,-8,37.9);B(body,m.warm,-4.4,.1,.005,.03,-8,38);B(body,m.warm,-4.4,.1,2.88,2.92,-8,38);
  B(body,m.cream,-6.9,6.6,S.floor,S.soffit,-16,37.25);
  both(s=>{const x=s<0?-6.9:6.6;B(body,m.pink,x,x+s*.06,S.floor,6.5,3,13.2);B(body,m.grey,x,x+s*.06,S.floor,6.4,13.6,37);B(body,m.hall,x,x+s*.05,S.floor,6.3,-15,-3.5);});
  B(body,m.red,-7.3,-4.3,S.floor,9.5,37.25,37.45);B(body,m.red,3.6,7.6,S.floor,9.5,37.25,37.45);B(body,m.mural,-4.3,3.6,S.floor,9.3,37.2,37.32);B(body,m.black,-7.5,7.8,9.5,9.95,36.9,38);
  {const g=[[X(-1,10.3),-16],[X(-1,10.3),-33.4],[X(1,10.3),-33.4],[X(1,10.3),-16]];band(body,m.hall,g,S.floor,S.soffit);band(body,m.hall,g,0,3.2);
    both(s=>{B(body,m.cream,X(s,6.9),X(s,10.3),S.floor,S.soffit,-16.1,-15.9);for(let z=-33.4;z<-15.9;z+=2.9)B(body,m.black,X(s,10.25),X(s,10.4),0,S.soffit,z-.05,z+.05);B(body,m.black,X(s,10.25),X(s,10.4),6.4,6.5,-33.4,-16);});
    for(let x=-10.3;x<=10.4;x+=2.06)B(body,m.black,S.axis+x-.05,S.axis+x+.05,0,S.soffit,-33.5,-33.35);B(body,m.black,X(-1,10.3),X(1,10.3),6.4,6.5,-33.5,-33.35);}

  // ======== Landing stages and gangways ========
  both(s=>{
    // The stage is hoisted with the tide; it is drawn low, as on 2023-01-02, with a gangway falling to it from the sea end
    // and a second one climbing from it to the upper floor.
    const y=S.stage;for(const z of [-2.1,1.9])for(const d of [11.9,13.75])B(base,m.lift,X(s,d-.12),X(s,d+.12),-.6,5,z-.12,z+.12);
    B(base,m.lift,X(s,11.7),X(s,13.9),4.75,5,-2.2,2);B(base,m.lift,X(s,7.9),X(s,13.9),y-.3,y,-2.2,2);
    B(base,m.concrete,X(s,11.8),X(s,13.6),-3.2,-.9,-2.2,2);
    for(const [z0,y0,z1,y1] of [[-18,.06,-2.2,y],[2,y,14.6,S.floor]]){const run=Math.hypot(z1-z0,y1-y0),n=Math.round(run/1.6);
      for(const d of [7.95,9.85]){const q=(t,h)=>[X(s,d),y0+(y1-y0)*t+h,z0+(z1-z0)*t];beam(base,m.lift,q(0,-.12),q(1,-.12),.14,.26);beam(base,m.lift,q(.02,1.15),q(1,1.15),.12,.12);
        for(let k=0;k<n;k++){beam(base,m.lift,q(k/n,0),q((k+.5)/n,1.15),.07);beam(base,m.lift,q((k+.5)/n,1.15),q((k+1)/n,0),.07);}}
      face(base,m.ramp,[X(s,7.95),y0,z0],[X(s,9.85),y0,z0],[X(s,9.85),y1,z1],[X(s,7.95),y1,z1]);}
  });

  // ======== Shore end: stairs, slanting walls, look-outs ========
  both(s=>{
    const p=([d,z],y)=>[X(s,d),y,z];
    S.stairs.forEach(([a,b,y0,c,d,y1,n],i)=>{
      const mid=(u,v,t)=>[u[0]+(v[0]-u[0])*t,u[1]+(v[1]-u[1])*t],rise=(y1-y0)/n,w=Math.hypot(a[0]-b[0],a[1]-b[1]),run=Math.hypot((a[0]+b[0]-c[0]-d[0])/2,(a[1]+b[1]-c[1]-d[1])/2)/n,A=p(a,0),E=p(b,0),r=Math.atan2(A[2]-E[2],E[0]-A[0]);
      for(let k=0;k<n;k++){const q=mid(mid(a,b,.5),mid(c,d,.5),(k+.5)/n);box(base,m.step,X(s,q[0]),y0+rise*(k+.5),q[1],w-.1,rise,run+.02,r);}
      if(i<1)slab(base,m.concrete,side(s,[c,d,S.stairs[1][1],S.stairs[1][0]]),y1-.35,.35);if(i===2||i===4)slab(base,m.concrete,side(s,[c,d,S.stairs[i+1][1],S.stairs[i+1][0]]),y1-.3,.3);
      const under=i<2?0:.45;face(base,i<2?m.concrete:m.fascia,p(a,y0-under),p(b,y0-under),p(d,y1-under-.1),p(c,y1-under-.1));
      // A pale green band and a glass screen along the open side of each flight.
      const open=i<2?[[b,d]]:i<4?[[a,c]]:[[b,d]];for(const [u,v] of open){face(base,m.band,p(u,y0-.95*(i>1)),p(v,y1-.95),p(v,y1+.05),p(u,y0+.05));face(base,m.rail,p(u,y0+.05),p(v,y1+.05),p(v,y1+1.15),p(u,y0+1.15));}
      for(const t of i<2?[0,.33,.67,1]:[0,1]){const u=mid(a,b,t),v=mid(c,d,t);beam(base,m.steel,p(u,y0+.95),p(v,y1+.95),.06);}
    });
    // Side of the great stair to the entrance.
    slab(base,m.fascia,side(s,[[8.6,42.6],[8.75,43.75],[11.3,45.5],[10.6,44.6]]),0,1.9);face(base,m.fascia,p([8.45,43.85],0),p([11.55,45.85],0),p([11.55,45.85],1.6),p([8.45,43.85],3.3));face(base,m.fascia,p([11.55,45.85],0),p([14.35,48],0),p([11.55,45.85],1.7),p([11.55,45.85],1.7));
    face(base,m.fascia,p([8.45,43.85],0),p([8.45,43.85],3.3),p([8.45,38],3.3),p([8.45,38],0));
    const wall=(a,b,c,d,e,f)=>{const A=[a,b,c,d],O=A.map(q=>p(q[0],q[1])),I=A.map(q=>p([q[0][0]-e,q[0][1]-f],q[1]));face(base,m.slate,...O);face(base,m.slate,...I);for(let i=0;i<4;i++){const j=(i+1)%4;face(base,m.slateEdge,O[i],O[j],I[j],I[i]);}};
    wall([[10.85,38.1],0],[[16.85,42.9],0],[[14.45,41],12.5],[[10.85,38.1],12.5],.38,-.5);
    slab(base,m.fascia,side(s,S.drum),0,3.4);
    // Look-out: floor, pale band, glass and rail, and the slanting bracket that carries it.
    const out=S.platform.slice(0,10),ring=side(s,out),grow=ring.map(([x,z])=>{const c=[X(s,16.4),42.7],l=Math.hypot(x-c[0],z-c[1]);return [x+(x-c[0])/l*.09,z+(z-c[1])/l*.09];});
    slab(base,m.fascia,side(s,S.platform),5.7,.9);band(base,m.band,grow,5.55,6.65);band(base,m.rail,grow,6.65,7.85);
    line(base,m.steel,ring.map(([x,z])=>[x,7.6,z]),.07);if(!far)line(base,m.steel,ring.map(([x,z])=>[x,6.75,z]),.05);
    const hi=[[18.8,41.4],[16.7,44.4],[15.3,43.2],[17.2,40.7]],lo=[[17.8,40.9],[16.9,42.2],[16.2,41.7],[17.1,40.5]];hi.forEach((a,i)=>{const j=(i+1)%4;face(base,m.fascia,p(a,5.7),p(hi[j],5.7),p(lo[j],3.3),p(lo[i],3.3));});
    // Rail of the gallery over the entrance.
  });
  band(base,m.band,[[X(-1,8.4),43.92],[X(-1,7.3),43.66],[X(1,7.3),43.66],[X(1,8.4),43.92]],2.9,3.65);band(base,m.rail,[[X(-1,8.4),43.92],[X(-1,7.3),43.66],[X(1,7.3),43.66],[X(1,8.4),43.92]],3.65,4.75);

  // ======== Roof garden ========
  for(const [poly,y] of S.beds){slab(roof,m.kerb,poly,S.roof,y-S.roof);}
  for(const q of S.seats){slab(roof,m.seat,q,S.roof+.3,.45);}
  for(const [x,z0,z1] of S.benches)B(roof,m.wood,x-.3,x+.3,S.roof,S.roof+.36,z0,z1);
  for(const [x,z] of S.lights){B(roof,m.black,x-.09,x+.09,S.roof,S.roof+1.25,z-.09,z+.09);}
  // Canopy: white rim of round tubes, panels, a long skylight, twelve posts, two dark screens, plant rooms.
  {
    const r=2.2,x0=-7.6,x1=7.35,z0=-.3,z1=40.2,y=S.canopy-.32,arcs=far?3:6,ring=[];
    for(const [cx,cz,a] of [[x1-r,z0+r,-pi/2],[x1-r,z1-r,0],[x0+r,z1-r,pi/2],[x0+r,z0+r,pi]])for(let i=0;i<=arcs;i++){const t=a+i/arcs*pi/2;ring.push([cx+r*Math.cos(t),cz+r*Math.sin(t)]);}
    const dip=z=>z<36.4?0:Math.min(1,(z-36.4)/2)*.8,cyl=new T.CylinderGeometry(1,1,1,far?7:14),up=new T.Vector3(0,1,0);
    const pts=[];ring.forEach((a,i)=>{const b=ring[(i+1)%ring.length];pts.push(a);if(Math.abs(a[1]-b[1])>20)for(const z of a[1]<b[1]?[36.4,38.4]:[38.4,36.4])if((z-a[1])*(z-b[1])<0)pts.push([a[0],z]);});
    pts.forEach((a,i)=>{const b=pts[(i+1)%pts.length],p=new T.Vector3(a[0],y-dip(a[1]),a[1]),q=new T.Vector3(b[0],y-dip(b[1]),b[1]),d=q.clone().sub(p),l=d.length();P.emit(roof,m.tube,cyl,...p.add(q).multiplyScalar(.5).toArray(),.31,l+.12,.31,new T.Quaternion().setFromUnitVectors(up,d.normalize()));});
    slab(roof,m.panel,ring.map(([x,z])=>[x,Math.min(z,36.6)]).filter((p,i,all)=>!i||p[0]!==all[i-1][0]||p[1]!==all[i-1][1]),S.canopy-.2,.14);face(roof,m.panel,[x0,S.canopy-.1,36.6],[x1,S.canopy-.1,36.6],[x1,S.canopy-.9,39.2],[x0,S.canopy-.9,39.2]);
    const sky=[];for(const [cx,cz,a] of [[2.9,5.5,-pi/2],[2.9,31.3,0],[-3.2,31.3,pi/2],[-3.2,5.5,pi]])for(let i=0;i<=3;i++)sky.push([cx+1.15*Math.cos(a+i/3*pi/2),cz+1.15*Math.sin(a+i/3*pi/2)]);slab(roof,m.skylight,sky,S.canopy-.26,.26);
    for(const z of [2.93,9.24,21.82,27.8,33.57,37.5])for(const x of [-7.2,6.95])B(roof,m.tube,x-.13,x+.13,S.roof,S.canopy-.55-dip(z),z-.18,z+.18);
    B(roof,m.slate,-7.35,-7.1,S.roof,13.96,13.1,21.55);B(roof,m.slate,6.85,7.1,S.roof,13.96,13.1,21.55);
    B(roof,m.slate,-1.61,1.48,S.roof,15.8,37.1,40.3);B(roof,m.slate,3.6,6.65,S.roof,14.8,33.85,37.2);B(roof,m.dark,-6.5,6.8,S.roof,13.2,38.6,39.6);
    for(const x of [1.72,2.26])B(roof,m.steel,x-.04,x+.04,S.roof,15.6,40.5,41);
  }
  for(const [x,z,top] of S.aerials){tube(roof,m.steel,x,(S.eaves+top)/2,z-.2,.05,top-S.eaves,.05,6);B(roof,m.aerial,x-.16,x+.16,top-1.55,top-.05,z-.1,z+.1);}

  // ======== Green glass canopies on the shore ========
  {
    const G=S.glass,[x0,x1]=G.x,[a,b]=G.posts,arch=(x,tip=0)=>x<a?G.edge+.15+(a-x)/(a-x0)*(.1+tip):x>b?G.edge+.15+(x-b)/(x1-b)*(.1+tip):G.edge+.15+.45*Math.sin((x-a)/(b-a)*pi),xs=[x0,a,a+1.35,(a+b)/2,b-1.35,b,x1];
    for(const [z0,z1,tip] of [[G.z[0],G.cut-.25,.55],[G.cut+.25,G.z[1],0]]){
      for(let i=1;i<xs.length;i++)face(shore,m.glass,[xs[i-1],arch(xs[i-1],tip),z0],[xs[i],arch(xs[i],tip),z0],[xs[i],arch(xs[i],tip),z1],[xs[i-1],arch(xs[i-1],tip),z1]);
      for(let z=z0+.1;z<z1;z+=1.25)for(let i=1;i<xs.length;i++)beam(shore,m.steel,[xs[i-1],arch(xs[i-1],tip)-.09,z],[xs[i],arch(xs[i],tip)-.09,z],.09,.13);
      for(const x of [a,b])B(shore,m.steel,x-.16,x+.16,G.edge-.32,G.edge+.1,z0,z1);
    }
    for(const x of G.posts)for(const z of G.rows){const first=z===G.cut,top=first?7.1:G.edge-.3;if(z>G.clad)B(shore,m.purple,x-.48,x+.48,0,top-.1,z-.48,z+.48);tube(shore,m.steel,x,top/2,z,.27,top);}
    beam(shore,m.steel,[a,6.55,G.cut],[b,6.55,G.cut],.3,.3);
    both(s=>{const [p,q]=G.low.map(l=>side(s,l)),y=3.2,pick=[[0,0],[1,1],[1,2],[2,3]];
      for(let i=1;i<4;i++){const [u,v]=[pick[i-1],pick[i]],w=[p[u[0]],q[u[1]],q[v[1]],p[v[0]]].map(([x,z])=>[x,y,z]);face(shore,m.glass,...w);}
      for(const l of [p,q]){line(shore,m.steel,l.map(([x,z])=>[x,y-.12,z]),.1,.16);for(let i=1;i<l.length;i++){const d=Math.hypot(l[i][0]-l[i-1][0],l[i][1]-l[i-1][1]),n=Math.max(1,Math.round(d/2.9));for(let k=i>1?1:0;k<=n;k++){const t=k/n,x=l[i-1][0]+(l[i][0]-l[i-1][0])*t,z=l[i-1][1]+(l[i][1]-l[i-1][1])*t;B(shore,m.steel,x-.1,x+.1,0,y-.1,z-.1,z+.1);}}}
    });
  }

  // ======== Planting ========
  const grow=window.HK_PROPS.grove({group:green,seed:"wan-chai-pier"},detail);
  for(const [poly,y] of S.beds)grow.cover(poly.map(([x,z])=>{const c=poly.reduce((a,p)=>[a[0]+p[0]/poly.length,a[1]+p[1]/poly.length],[0,0]);return [c[0]+(x-c[0])*.92,c[1]+(z-c[1])*.94];}),{y:y+.02,height:.45,tint:[.9,1,.8],seed:Math.round(poly[0][1]+60)});
  const hedge=(pts,o)=>grow.shrubs(pts,o);
  both(s=>{const x=X(s,13.15);hedge([[x,S.eaves-.15,-33.6],[x,S.eaves-.15,36]],{height:.65,width:1,seed:4+s});hedge([[X(s,14.3),S.eaves-.15,37.4],[X(s,15.6),S.eaves-.15,38.7],[X(s,15.2),S.eaves-.15,40.1]],{height:1.1,width:1.1,kind:"purple",seed:8+s});
    hedge([[X(s,13.05),4.1,22.3],[X(s,13.05),4.1,35.8]],{height:.7,width:1,seed:12+s});hedge([[X(s,12.95),4.1,-33.6],[X(s,12.95),4.1,-22.6]],{height:.4,width:.7,seed:16+s});});
  hedge([[X(-1,11),S.eaves-.15,-36.05],[X(1,11),S.eaves-.15,-36.05]],{height:.6,width:.9,seed:21});
  S.trees.forEach(([x,z,h],i)=>grow.tree(x,S.roof+(z<-11||z>18?.4:1.25),z,h,{kind:"terminalia",spread:h*.95,thin:.45,seed:30+i}));
  grow.plant("wan-chai-pier");

  // The viewer shows the harbour itself; the map has its own.
  {const w=mat("#2f5356",.35,.1);const q=new T.Mesh(new T.PlaneGeometry(260,200).rotateX(-pi/2),w);q.position.set(0,S.sea,-60);q.name="wan-chai-pier_water";sea.add(q);sea.visible=detail===undefined;}

  return P.done({
    west:{target:[-13,5.5,4],theta:-1.05,phi:1.5,distance:58,fieldOfView:52},
    south:{target:[-6,6,42],theta:-.55,phi:1.5,distance:26,fieldOfView:60},
    roof:{target:[0,11,0],theta:-.6,phi:.7,span:60,frameWidth:82},
    sea:{target:[0,4,-20],theta:-2.5,phi:1.52,distance:80,fieldOfView:48}
  });
};
