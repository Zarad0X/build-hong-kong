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
  stairs:[[[17.6,44.3],[14.35,48],0,[14.8,42],[11.55,45.85],1.71,9],[[14.15,41.35],[10.9,45.25],1.71,[11.85,39.2],[8.3,43.85],3.6,10],
    [[13.95,36.7],[12.15,39],3.6,[15.75,38.1],[13.85,40.4],5.4,10],[[16.5,38.7],[14.6,41],5.4,[17.65,39.7],[15.75,42],6.6,7],
    [[15.15,42.7],[13.45,44.8],6.6,[13.45,41.3],[11.65,43.5],8.4,11],[[12.45,40.4],[10.65,42.6],8.4,[10.55,38.9],[8.75,41.1],10.62,13]],
  // Planters on the roof: outline [x, z] and height of the kerb; seats with glass sides.
  beds:[[[[-6.6,-28.4],[-5.5,-28.5],[-5.5,-29.5],[-3.4,-29.4],[-3.1,-25],[-4.1,-24.6],[-6.9,-22.9],[-7.1,-28.4]],11.1],[[[2.1,-29.6],[4.3,-29.6],[5.3,-29.5],[5.3,-28.4],[6.8,-28.4],[6.8,-23.7],[3.6,-24.9]],11.1],[[[-6.7,-17.8],[-2.3,-21.9],[-1.4,-21.9],[-.2,-20.2],[-.2,-13.6],[-4.4,-12.6],[-7.1,-13.9]],11.1],[[[3.9,-20.5],[6.8,-19.4],[6.8,-14.8],[4,-13.9],[2.9,-14.9],[2.9,-19.4]],11],[[[-7.4,-10.3],[-.95,-9.3],[-1,-4.1],[-7.4,-3.1]],11.9],[[[2.2,-9.8],[6.6,-12],[7.2,-11.6],[7.2,-4.4],[5.3,-3.1],[2.7,-3.4]],11.9],
    [[[-12.7,24.8],[-10.4,24.8],[-9.3,28],[-10.2,33.7],[-12.7,33.7]],10.95],[[[9.1,18.7],[12,18.7],[12,33.7],[9.6,33.7],[8.6,22]],10.95]],
  seats:[[[-6.6,-30.7],[-3.5,-30.7],[-3.7,-29.5],[-5.5,-29.5],[-5.5,-28.5],[-6.6,-28.4]],[[1.8,-30.7],[6.4,-30.7],[6.4,-28.5],[5.3,-28.5],[5.3,-29.5],[2.1,-29.6]],[[-6.7,-19.1],[-4,-21.5],[-2.5,-21.5],[-6.6,-17.8]],[[3.9,-20.4],[4.4,-21.4],[6.3,-20.8],[6.3,-19.7]]],
  benches:[[-11.2,-22.2,-4.1],[10.95,-22.1,-4.1],[-11.2,-.1,18.6],[10.95,-.3,15.5]],
  lights:[[-7.76,-28.7],[7.4,-28.7],[7.43,-23.45],[-7.77,-22.7],[7.36,-15],[-7.75,-13.8],[7.45,-12.3],[-7.87,-10.35],[7.4,-4.1],[-7.8,-2.8]],
  trees:[[-4.2,-5.6,4.1],[-4.6,-9.6,3.6,1],[4.6,-8.6,3.2],[5.1,-5,3],[-5,-16.5,5.7],[5.2,-26.3,2.8],[-11.1,25.5,5.1],[-10.8,28.5,5.2],[-11.1,32.4,5.4],[10.6,22,2.6]],
  aerials:[[-7.85,41.6,14.2],[-6.9,42,14.1],[-6.05,42.3,14.1],[-4.3,42.9,13.1],[-3.1,43.1,13.2],[-1.95,43.4,13.7],[-.05,43.5,13.75],[1.7,43.25,13.2],[2.95,43,13.7],[5.05,42.7,13.6],[6.55,42.15,14],[7.7,41.5,13]],
  // Glass canopies on the shore. The large one is cut across at `cut`.
  glass:{x:[-2.3,9],z:[42.8,72.8],cut:47.5,posts:[.6,6],rows:[47.5,50.2,56.8,60.6],masts:[[.6,47.5],[6,47.5],[6,67]],clad:56,edge:5.2,
    low:[[[17.25,42.9],[12.75,46.9],[8.4,47.2]],[[19.55,44.6],[15.5,49.2],[11.3,50.2],[8.4,50.2]]],
    // The covered way on to the bus stops: its middle line as mapped, two rows of posts.
    way:[[2.5,62],[2.7,77.2],[3.6,110.1]],wayWidth:4.6,wayTop:2.85,wayPost:1.9},
  // Ground floor: inner walls, the passage gate, the line of columns in the passage, shopfronts, turnstiles.
  inside:{west:-6.9,east:6.6,gate:33.3,line:-.25,shops:-4.4,stall:3.7,turn:-15.3},
  gangs(){const [z,y,w]=this.lowGang;return [[-18,.06,-2.2,this.stage],[2,this.stage,14.6,this.floor],[w,y,z,.03]];},   // gangways: z and height of both ends
  lowGang:[18.2,-1.15,2.2],   // lower gangway: where it leaves the deck, the lower stage and where that begins
  ferry:[19.65,-2.5]};
window.buildWanChaiPier=detail=>{
  const P=window.makeLandmarkParts("wan-chai-pier",detail),{T,hk,root,far,pi,mat,box,beam,tube,face,slab,body,base,roof}=P,S=window.WAN_CHAI_PIER;
  const part=name=>{const g=new T.Group();g.name="wan-chai-pier_"+name;root.add(g);return g;};
  const shore=part("canopies"),green=part("green"),sea=part("sea");
  const clear=(color,opacity)=>mat(color,.18,.05,{transparent:true,opacity,side:T.DoubleSide,depthWrite:false});
  const m={
    white:mat("#d6d5d2",.72,.02),fascia:mat("#cfd0c5",.85,0),cream:mat("#c0bcab",.88,0),soffit:mat("#d4d4cf",.9,0,{emissive:"#6d6e6a",emissiveIntensity:.35}),
    deck:mat("#8d8984",.95,0),concrete:mat("#9a968d",.95,0),paving:mat("#8f8680",.95,0),kerb:mat("#8b8e8e",.9,0),soil:mat("#5d5344",1,0),
    slate:mat("#686866",.55,.04),slateEdge:mat("#73736f",.55,.04),pile:mat("#4b535c",.8,.05),cap:mat("#6a645b",.95,0),post2:mat("#565e5e",.6,.1),step:mat("#5d5751",.92,0),
    red:mat("#7b3540",.75,0),mural:mat("#17161a",.7,0),pink:mat("#a83a5c",.5,0),grey:mat("#8c9092",.6,.1),dark:mat("#3b3835",.9,0),warm:mat("#8a6f52",.85,0,{emissive:"#5a3b1c",emissiveIntensity:.35}),
    hall:mat("#41595b",.2,.15),tube:mat("#e6e5e0",.5,.05),panel:mat("#e9e8e4",.6,.03),skylight:mat("#3f7d74",.2,.1),
    steel:mat("#7d8783",.6,.06),post:mat("#aaa798",.7,.02),pole:mat("#98a09d",.65,.04),lift:mat("#1f5a38",.5,.08),ramp:mat("#6e4038",.9,0),purple:mat("#5a2058",.38,.04),wood:mat("#5d463c",.85,0),black:mat("#23262a",.6,.2),aerial:mat("#cfd0c6",.6,.05),
    rail:clear("#a9cfc4",.34),band:mat("#a9bfb0",.5,.02),glass:mat(far?"#63bd8c":"#79cfa0",.3,0,{transparent:true,opacity:.88,side:T.DoubleSide,depthWrite:false,emissive:"#4db384",emissiveIntensity:far||detail==="mapExterior"?.12:.5}),seat:mat("#a3beb1",.3,.03)
  };
  Object.assign(m,{panelGrey:mat("#868b8c",.55,.03,{emissive:"#6b6456",emissiveIntensity:.22}),clad:mat("#737e84",.4,.06,{emissive:"#5f5a4e",emissiveIntensity:.35}),dado:mat("#7f7f80",.85,0),shade:mat("#2b2d2c",.95,0),window:mat("#7c8a84",.25,.1),
    pane:clear("#2f4a4a",.6),timber:mat("#6f5646",.9,0),granite:mat("#a7a6a2",.95,0),deep:mat("#6f6b63",.95,0)});
  const X=(s,d)=>S.axis+s*d,both=f=>{f(-1);f(1);},mirror=half=>[...half.map(([d,z])=>[X(1,d),z]),...half.slice().reverse().map(([d,z])=>[X(-1,d),z])];
  const side=(s,poly)=>poly.map(([d,z])=>[X(s,d),z]);
  const B=(g,k,x0,x1,y0,y1,z0,z1)=>box(g,k,(x0+x1)/2,(y0+y1)/2,(z0+z1)/2,Math.abs(x1-x0),Math.abs(y1-y0),Math.abs(z1-z0));
  // An upright band along a line of [x, z] points.
  const band=(g,k,pts,y0,y1,closed=false)=>{const c=pts.reduce((a,p)=>[a[0]+p[0]/pts.length,a[1]+p[1]/pts.length],[0,0]);pts.forEach((a,i)=>{if(!closed&&!i)return;let b=pts.at(i-1);if((b[1]-a[1])*(a[0]+b[0]-2*c[0])+(a[0]-b[0])*(a[1]+b[1]-2*c[1])<0)[a,b]=[b,a];face(g,k,[b[0],y0,b[1]],[a[0],y0,a[1]],[a[0],y1,a[1]],[b[0],y1,b[1]]);});};
  // A square post that is wider at the foot: half widths at the top and at the foot.
  const shape=(g,k,x,z,t,f,y0,y1)=>{const a=[[-1,-1],[1,-1],[1,1],[-1,1]];a.forEach(([u,w],i)=>{const [p,q]=a[(i+1)%4];face(g,k,[x+u*f,y0,z+w*f],[x+p*f,y0,z+q*f],[x+p*t,y1,z+q*t],[x+u*t,y1,z+w*t]);});};
  // Near to, the corners of an outline are rounded through its points; long sides stay straight.
  const smooth=q=>far?q:q.flatMap((p,i)=>{const n=q[i+1];if(!n)return [p];const L=(a,b)=>Math.hypot(b[0]-a[0],b[1]-a[1]),l=L(p,n);if(l>4)return [p];const a=i&&L(q[i-1],p)<4?q[i-1]:[2*p[0]-n[0],2*p[1]-n[1]],b=q[i+2]&&L(n,q[i+2])<4?q[i+2]:[2*n[0]-p[0],2*n[1]-p[1]];
    return [0,1/3,2/3].map(t=>[0,1].map(k=>.5*(2*p[k]+(n[k]-a[k])*t+(2*a[k]-5*p[k]+4*n[k]-b[k])*t*t+(3*p[k]-a[k]-3*n[k]+b[k])*t*t*t)));});
  // A four-cornered face turned away from the point c, so that it is lit and shaded as an outside.
  const away=(g,k,q,c)=>{const d=(a,b)=>a.map((v,i)=>v-b[i]),u=d(q[1],q[0]),v=d(q[3],q[0]),n=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]],m=q[0].map((_,i)=>(q[0][i]+q[1][i]+q[2][i]+q[3][i])/4-c[i]);face(g,k,...(n[0]*m[0]+n[1]*m[1]+n[2]*m[2]<0?[...q].reverse():q));};
  const line=(g,k,pts,w,d)=>{for(let i=1;i<pts.length;i++)beam(g,k,pts[i-1],pts[i],w,d);};

  // ======== Deck, piles and their caps ========
  {
    slab(base,m.deck,[[X(-1,7.8),-37.75],[X(1,7.8),-37.75],[X(1,7.8),37.5],[X(1,8.6),43.2],[X(-1,8.6),43.2],[X(-1,7.8),37.5]],-.55,.55);
    both(s=>{slab(base,m.deck,side(s,[[7.8,-37.75],[12.6,-37.75],[14.55,-35.9],[14.55,-2.7],[7.8,-2.7]]),-.55,.55);
      slab(base,m.deck,side(s,[[10,2.7],[14.55,2.7],[14.55,36.95],[19.05,40.8],[19.05,43.2],[10,43.2]]),-.55,.55);slab(base,m.deck,side(s,[[7.8,S.lowGang[0]],[10,S.lowGang[0]],[10,43.2],[8.6,43.2],[7.8,37.5]]),-.55,.55);});
  }
  const edge=[[S.axis-19.05,43.1],[S.axis-19.05,40.8],[S.axis-14.55,36.9],[S.axis-14.55,-35.9],[S.axis-12.6,-37.75],[S.axis+12.6,-37.75],[S.axis+14.55,-35.9],[S.axis+14.55,36.9],[S.axis+19.05,40.8],[S.axis+19.05,43.1]];
  for(let i=1;i<edge.length;i++){
    const [a,b]=[edge[i-1],edge[i]],l=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.max(2,Math.round(l/.85)),r=Math.atan2(a[1]-b[1],b[0]-a[0]),long=l>40;
    for(let k=0;k<n;k++){const t=(k+.5)/n,z=a[1]+(b[1]-a[1])*t;if(long&&Math.abs(z)<2.7)continue;box(base,m.pile,a[0]+(b[0]-a[0])*t,-1.75+((k*37)%11-5)*.008,z,.36,3.3,.34,r);}
    for(const [u,v] of long?[[0,(36.9-2.7)/l],[(36.9+2.7)/l,1]].map(p=>b[1]>a[1]?p.map(t=>1-t).reverse():p):[[0,1]])beam(base,m.pile,[a[0]+(b[0]-a[0])*u,-.19,a[1]+(b[1]-a[1])*u],[a[0]+(b[0]-a[0])*v,-.19,a[1]+(b[1]-a[1])*v],.3,.3);
  }
  // Pairs of taller mooring piles under one grey cap.
  for(const z of S.moorings)both(s=>{for(const e of [-.55,.55])B(base,m.pile,X(s,14.6),X(s,14.96),-3.4,.5,z+e-.18,z+e+.18);B(base,m.pile,X(s,14.5),X(s,15.02),.5,.95,z-.85,z+.85);});
  for(const z of S.columns)both(s=>{B(base,m.cap,X(s,11),X(s,13.9),-1.3,-.5,z-.6,z+.6);tube(base,m.cap,X(s,12.3),-2.6,z,.6,2.8);});

  // ======== Columns, struts and slabs ========
  S.columns.forEach((z,i)=>both(s=>{const wide=i===0||i===5||i===6,out=wide?13.15:12.9,w=wide?.38:.33;B(body,m.white,X(s,out-.7),X(s,out),0,S.soffit,z-w,z+w);}));
  both(s=>S.struts.forEach((bay,i)=>{const d=i===5?12.94:12.69,a=S.columns[i],c=S.columns[i+1],reach=z=>z-a<.7?a+.3:c-z<.7?c-.3:z;bay.forEach(q=>{for(let k=2;k<q.length;k+=2)beam(body,m.white,[X(s,d),q[k-1],reach(q[k-2])],[X(s,d),q[k+1],reach(q[k])],.42,.6);});
    if(i===5)B(body,m.grey,X(s,12.55),X(s,12.65),7.7,S.soffit,-2.8,2.6);}));
  for(const x of S.north.columns)B(body,m.white,x-.41,x+.41,0,S.soffit,-34.7,-34.05);
  for(const q of S.north.struts)for(let k=2;k<q.length;k+=2)beam(body,m.white,[q[k-2],q[k-1],-34.47],[q[k],q[k+1],-34.47],.6,.42);
  for(const x of [-7.33,6.89])tube(body,m.white,x,S.soffit/2,39.66,.4,S.soffit);
  B(body,m.white,-.59,.06,0,S.soffit,39.25,40.07);

  // Upper floor, with a notch at each landing stage.
  {
    // The floor is laid in pieces: the gangways come up through it on both sides, between z 8 and 14.6.
    slab(body,m.fascia,[[X(-1,7.8),-36.45],[X(1,7.8),-36.45],[X(1,7.8),43.62],[X(-1,7.8),43.62]],3.2,.4);
    both(s=>{const q=side(s,[[7.8,-36.45],...S.level.slice(0,5),[13.5,-2.9],[11.7,-2.9],[11.7,2.5],[13.5,2.5],...S.level.slice(5,9),[7.8,43.75]]);
      slab(body,m.fascia,[...q.slice(0,8),[X(s,11.7),8],[X(s,7.8),8]],3.2,.4);slab(body,m.fascia,[[X(s,10),8],[X(s,11.7),8],[X(s,11.7),14.6],[X(s,10),14.6]],3.2,.4);
      slab(body,m.fascia,side(s,[[11.7,2.5],[13.5,2.5],[13.5,14.6],[11.7,14.6]]),3.2,.4);slab(body,m.fascia,[[X(s,7.8),14.6],...side(s,[[13.5,14.6]]),...q.slice(10)],3.2,.4);});
  }
  const sea0=mirror(S.level.slice(0,5)),tall=[...sea0.slice(5),...sea0.slice(0,5)];
  band(body,m.fascia,tall,3.18,4.22);both(s=>band(body,m.fascia,[[X(s,13.52),21.8],[X(s,13.52),36.35]],3.18,4.22));
  const inner=tall.map(([x,z])=>[S.axis+(x-S.axis)*.93,z<-36?-35.55:z]);band(body,m.fascia,inner,3.6,4.22);both(s=>band(body,m.fascia,[[X(s,12.55),21.8],[X(s,12.55),36.1]],3.6,4.22));
  for(let i=1;i<tall.length;i++)face(body,m.soil,[tall[i-1][0],4.1,tall[i-1][1]],[tall[i][0],4.1,tall[i][1]],[inner[i][0],4.1,inner[i][1]],[inner[i-1][0],4.1,inner[i-1][1]]);
  both(s=>B(body,m.soil,X(s,12.55),X(s,13.52),4,4.1,21.8,36.3));

  // Roof slab and the planting trough along its eaves.
  const eave=mirror(smooth(S.eave));slab(roof,m.paving,eave.map(([x,z])=>[S.axis+(x-S.axis)*.996,z*.997]),S.soffit+.25,S.roof-S.soffit-.25);band(roof,m.fascia,eave,S.soffit-.02,S.eaves,true);slab(roof,m.soffit,eave.map(([x,z])=>[S.axis+(x-S.axis)*.996,z*.997]),S.soffit-.01,.2);
  both(s=>{const q=side(s,[[9.9,-35.65],[11.3,-35.5],[12.1,-35],[12.5,-34.2],[12.65,-33],[12.65,36.85],[15.2,38.95],[13.85,40.6]]),o=side(s,S.eave.slice(0,10)),near=[0,1,2,3,3,4,7,9];
    band(roof,m.fascia,q,S.roof,S.roof+.22);band(roof,m.seat,q,S.roof+.22,S.eaves);line(roof,m.black,q.map(([x,z])=>[x,S.roof+1.05,z]),.06);q.forEach((a,i)=>{if(!i)return;const b=q[i-1],c=o[near[i-1]],e=o[near[i]];face(roof,m.soil,[b[0],S.eaves-.15,b[1]],[a[0],S.eaves-.15,a[1]],[e[0],S.eaves-.15,e[1]],[c[0],S.eaves-.15,c[1]]);});});
  B(roof,m.fascia,X(-1,9.9),X(1,9.9),S.roof,S.eaves,-35.7,-35.6);B(roof,m.soil,X(-1,10.5),X(1,10.5),S.eaves-.16,S.eaves-.14,-36.5,-35.65);
  // Under the rim at the shore end: straight beams from node to node set back from the curve, so that each bay shows a sloping white
  // lens between rim and beam; stout beams run back from the nodes to the columns.
  {const way=q=>{const l=[0];q.forEach((p,i)=>{if(i)l.push(l[i-1]+Math.hypot(p[0]-q[i-1][0],p[1]-q[i-1][1]));});return l.map(v=>v/l.at(-1));},at=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t];
    const lens=(rim,a,b,y)=>{const t=way(rim),c=[(a[0]+b[0])/2,S.soffit+2,(a[1]+b[1])/2-1];for(let i=1;i<rim.length;i++){const p=at(a,b,t[i-1]),q=at(a,b,t[i]);away(roof,m.fascia,[[rim[i-1][0],S.soffit-.02,rim[i-1][1]],[rim[i][0],S.soffit-.02,rim[i][1]],[q[0],y,q[1]],[p[0],y,p[1]]],c);}
      const l=Math.hypot(b[0]-a[0],b[1]-a[1]),n=[(b[1]-a[1])/l,-(b[0]-a[0])/l],k=(c[0]-a[0])*n[0]+(39-a[1])*n[1]<0?-.15:.15,h=(y+S.soffit)/2;beam(roof,m.fascia,[a[0]+n[0]*k,h,a[1]+n[1]*k],[b[0]+n[0]*k,h,b[1]+n[1]*k],.3,S.soffit-y+.02);};
    const rib=(a,b,y)=>beam(roof,m.fascia,[a[0],(y+S.soffit)/2,a[1]],[b[0],(y+S.soffit)/2,b[1]],.52,S.soffit-y+.05);
    both(s=>{const rim=smooth(S.eave.slice(12)),cut=rim.findIndex(p=>p[0]<7),o=q=>side(s,q);
      lens(o(rim.slice(0,cut+1)),...o([[9.3,40.85],[6.95,42.2]]),9.3);lens(o(rim.slice(cut)),...o([[6.95,42.2],[.05,43.3]]),9.3);
      rib(...o([[7.05,42.2],[7.1,39.7]]),9.36);rib(...o([[9.3,40.8],[7.1,39.4]]),9.5);
      // The trough at the head of the stairs: one folded soffit, sloping in from the rim to a flat plate that runs up to the slate wall.
      const all=smooth(S.eave),near=p=>all.findIndex(q=>Math.hypot(q[0]-p[0],q[1]-p[1])<1e-6),f=near(S.eave[5]),e=near(S.eave[9]),foot=[[13.72,36.6],[14.85,37.95],[15.7,38.9],[15.5,39.7],[14.5,40.95]],step=(e-f)/4,inn=q=>{const k=Math.min(3,Math.floor(q/step));return at(foot[k],foot[k+1],q/step-k);};
      for(let q=0;q<e-f;q++){const a=all[f+q],b=all[f+q+1],c=inn(q),d=inn(q+1);away(roof,m.fascia,[[X(s,a[0]),S.soffit-.02,a[1]],[X(s,b[0]),S.soffit-.02,b[1]],[X(s,d[0]),9.74,d[1]],[X(s,c[0]),9.74,c[1]]],[X(s,14),12,38.7]);}
      slab(roof,m.fascia,side(s,[...foot,[11.1,38.2],[11.6,36.6]]),9.74,S.soffit-9.74);});
    rib([S.axis,43.35],[S.axis,39.8],9.36);}

  // ======== Behind the columns ========
  const I=S.inside,wall=(k,x,y0,y1,z0,z1,t=.2)=>B(body,k,x-t/2,x+t/2,y0,y1,z0,z1);
  // Ground floor: a passage from the shore to the waiting hall, open at both ends.
  wall(m.panelGrey,I.west,0,3.2,I.turn,37.6);wall(m.panelGrey,I.east,0,3.2,I.turn,37.6);
  for(const z of S.columns)if(z>I.turn-1)B(body,m.clad,I.line-.33,I.line+.33,0,3.2,z-.33,z+.33);B(body,m.clad,-.64,.11,0,2.7,39.2,40.12);
  // Upper floor: rendered walls with a grey dado, the crimson windows on the west, a glazed front on the east.
  B(body,m.cream,I.west,I.east,6.35,S.soffit,-3.2,37.25);B(body,m.cream,I.west,I.east,6.35,S.soffit,-16,-3.2);
  wall(m.dado,I.west+.1,S.floor,6.35,13.2,37.2);wall(m.pink,I.west+.1,S.floor,6.35,3,13.2);wall(m.dado,I.east-.1,S.floor,6.35,7.1,37.2);
  both(s=>{const x=s<0?I.west+.1:I.east-.1;wall(m.shade,x-s*.5,S.floor,6.35,-3.2,s<0?3:7.1);wall(m.cream,x,S.floor,4.5,-16,-3.2);wall(far?m.hall:m.window,x,4.5,6.35,-16,-3.2);});
  if(far){B(body,m.red,-7.3,-4.3,S.floor,9.5,37.25,37.45);B(body,m.red,3.6,7.6,S.floor,9.5,37.25,37.45);B(body,m.mural,-4.3,3.6,S.floor,9.3,37.2,37.32);}
  B(body,m.red,-7.34,I.west,S.floor,9.5,34.3,37.3);B(body,m.red,I.east,7.64,S.floor,9.5,34.3,37.3);
  B(body,m.black,-7.5,7.8,9.5,9.95,36.9,38);
  // The glazed hall at the sea end, upper floor only; below it the waiting hall stands open to the harbour.
  {const g=[[X(-1,10.3),-16],[X(-1,10.3),-33.4],[X(1,10.3),-33.4],[X(1,10.3),-16]];band(body,far?m.hall:m.pane,g,S.floor,S.soffit);
    both(s=>B(body,m.cream,X(s,6.9),X(s,10.3),S.floor,S.soffit,-16.1,-15.9));
    const fin=(x,z)=>B(body,m.black,x-.05,x+.05,S.floor,S.soffit,z-.05,z+.05);
    both(s=>{for(let z=-33.4;z<-16.1;z+=2.9)fin(X(s,10.2),z);B(body,m.black,X(s,10.15),X(s,10.25),6.4,6.5,-33.4,-16);});
    for(let x=-10.3;x<=10.4;x+=2.06)fin(S.axis+x,-33.3);B(body,m.black,X(-1,10.3),X(1,10.3),6.4,6.5,-33.35,-33.25);}

  // ======== Landing stages and gangways ========
  both(s=>{
    // The stage is hoisted with the tide; it is drawn low, as on 2023-01-02, with a gangway falling to it from the sea end
    // and a second one climbing from it to the upper floor.
    const y=S.stage;for(const z of [-2.5,2.3])B(base,m.lift,X(s,11.2),X(s,11.45),-.6,7.5,z-.12,z+.12);for(const z of [-2.2,2])B(base,m.lift,X(s,13.6),X(s,13.8),-.6,1.9,z-.1,z+.1);
    B(base,m.lift,X(s,7.9),X(s,13.9),y-.3,y,-2.2,2);B(base,m.lift,X(s,7.9),X(s,13.9),S.lowGang[1]-.3,S.lowGang[1],-2.4,2.2);
    B(base,m.concrete,X(s,11.8),X(s,13.6),-3.2,-1.5,-2.2,2);
    if(far)for(const [z0,y0,z1,y1] of S.gangs()){const run=Math.hypot(z1-z0,y1-y0),n=Math.round(run/1.6);
      for(const d of [7.95,9.85]){const q=(t,h)=>[X(s,d),y0+(y1-y0)*t+h,z0+(z1-z0)*t];beam(base,m.lift,q(0,-.12),q(1,-.12),.14,.26);beam(base,m.lift,q(.02,1.15),q(1,1.15),.12,.12);
        for(let k=0;k<n;k++){beam(base,m.lift,q(k/n,0),q((k+.5)/n,1.15),.07);beam(base,m.lift,q((k+.5)/n,1.15),q((k+1)/n,0),.07);}}
      face(base,m.ramp,[X(s,7.95),y0,z0],[X(s,9.85),y0,z0],[X(s,9.85),y1,z1],[X(s,7.95),y1,z1]);}
  });

  // ======== Shore end: stairs, slanting walls, look-outs ========
  both(s=>{
    const p=([d,z],y)=>[X(s,d),y,z];
    S.stairs.forEach(([a,b,y0,c,d,y1,n],i)=>{
      const mid=(u,v,t)=>[u[0]+(v[0]-u[0])*t,u[1]+(v[1]-u[1])*t],rise=(y1-y0)/n,w=Math.hypot(a[0]-b[0],a[1]-b[1]),run=Math.hypot((a[0]+b[0]-c[0]-d[0])/2,(a[1]+b[1]-c[1]-d[1])/2)/n,A=p(a,0),E=p(b,0),r=Math.atan2(A[2]-E[2],E[0]-A[0]);
      for(let k=0;k<n;k++){const q=mid(mid(a,b,.5),mid(c,d,.5),(k+.5)/n);const cut=i===1&&k===n-1?.04:0;box(base,m.step,X(s,q[0]),y0+rise*(k+.5)-cut/2,q[1],w-.1,rise-cut,run+.02,r);}
      if(i<1)slab(base,m.concrete,side(s,[c,d,S.stairs[1][1],S.stairs[1][0]]),y1-.35,.35);if(i===2||i===4)slab(base,m.concrete,side(s,[c,d,S.stairs[i+1][1],S.stairs[i+1][0]]),y1-.3,.3);
      const under=i<2?0:.45;face(base,i<2?m.concrete:m.fascia,p(a,y0-under),p(b,y0-under),p(d,y1-under-.1),p(c,y1-under-.1));
      // A pale green band and a glass screen along the open side of each flight.
      const open=i<2?[[b,d]]:i<4?[[a,c]]:[[b,d]];for(const [u,v] of open){{const q=[p(u,y0-.95*(i>1)),p(v,y1-.95),p(v,y1+.05),p(u,y0+.05)];face(base,m.band,...(s*(open[0][0]===b?1:-1)>0?q.reverse():q));};face(base,m.rail,p(u,y0+.05),p(v,y1+.05),p(v,y1+1.15),p(u,y0+1.15));}
      if(far)for(const t of i<2?[0,.33,.67,1]:[0,1]){const u=mid(a,b,t),v=mid(c,d,t);beam(base,m.steel,p(u,y0+.95),p(v,y1+.95),.06);}
    });
    // Side of the great stair to the entrance.
    slab(base,m.fascia,side(s,[[8.6,42.6],[8.75,43.75],[11.3,45.5],[10.6,44.6]]),0,1.9);face(base,m.fascia,p([8.45,43.85],0),p([11.55,45.85],0),p([11.55,45.85],1.6),p([8.45,43.85],3.3));face(base,m.fascia,p([11.58,45.81],0),p([14.38,47.96],0),p([11.58,45.81],1.68),p([11.58,45.81],1.68));
    face(base,m.fascia,p([8.45,43.85],0),p([8.45,43.85],3.3),p([8.45,38],3.3),p([8.45,38],0));
    const wall=(a,b,c,d,e,f)=>{const A=[a,b,c,d],O=A.map(q=>p(q[0],q[1])),I=A.map(q=>p([q[0][0]-e,q[0][1]-f],q[1]));const mid=[0,1,2].map(i=>[...O,...I].reduce((t,q)=>t+q[i]/8,0));away(base,m.slate,O,mid);away(base,m.slate,I,mid);for(let i=0;i<4;i++){const j=(i+1)%4;away(base,m.slateEdge,[O[i],O[j],I[j],I[i]],mid);}};
    wall([[10.85,38.1],0],[[16.85,42.9],0],[[14.45,41],12.5],[[10.85,38.1],12.5],.38,-.5);
    slab(base,m.fascia,side(s,S.drum),0,3.4);
    // Look-out: floor, pale band, glass and rail, and the slanting bracket that carries it.
    const out=smooth(S.platform.slice(0,10)),ring=side(s,out),grow=ring.map(([x,z])=>{const c=[X(s,16.4),42.7],l=Math.hypot(x-c[0],z-c[1]);return [x+(x-c[0])/l*.09,z+(z-c[1])/l*.09];});
    slab(base,m.fascia,side(s,[...out,...S.platform.slice(10)]),5.22,1.38);band(base,m.band,grow,5.55,6.65);band(base,m.rail,grow,6.65,7.85);
    line(base,m.steel,ring.map(([x,z])=>[x,7.6,z]),.07);
    // Wedge under the look-out: from the outer edge it slopes down to a foot that lies across the slate wall at 4.35 m, above the white base.
    {const q=(d,z,y)=>p([d,z],y),A=q(18.5,40.5,5.24),C=q(15.53,43.83,5.24),F=q(17.1,38.9,4.35),G=q(15.05,41.2,4.35),F2=q(17.1,38.9,5.3),G2=q(15.05,41.2,5.3),c=q(16.8,41.2,5.1);away(base,m.fascia,[A,C,G,F],c);away(base,m.fascia,[F,G,G2,F2],c);away(base,m.fascia,[A,F,F2,A],c);away(base,m.fascia,[C,G,G2,C],c);
      const mix=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t),rib=(a,b)=>beam(base,m.fascia,a,b,.34,.3);rib(mix(A,C,.04),mix(F,G,.05));beam(base,m.fascia,q(17.2,38.79,4.33),q(14.95,41.31,4.33),.5,.16);}
    // Switch cabinet on the west side, beside the post of the low canopy.
    if(s<0){const r=-.12,w=(k,u,y,v,a,h,b)=>box(base,k,-14.13+u*Math.cos(r)+v*Math.sin(r),y,49.2-u*Math.sin(r)+v*Math.cos(r),a,h,b,r);w(m.post2,-.18,.09,-.12,1.15,.18,.6);w(m.post2,0,.565,0,1.1,.77,.76);if(!far){w(m.black,0,.56,.385,1.0,.64,.02);for(let k=-5;k<6;k++)w(m.post2,k*.09,.56,.4,.02,.62,.03);}}
  });
  band(base,m.band,[[X(-1,8.4),43.92],[X(-1,7.3),43.66],[X(1,7.3),43.66],[X(1,8.4),43.92]],2.9,3.65);band(base,m.rail,[[X(-1,8.4),43.92],[X(-1,7.3),43.66],[X(1,7.3),43.66],[X(1,8.4),43.92]],3.65,4.75);

  // ======== Roof garden ========
  for(const [poly,y] of S.beds){slab(roof,m.kerb,poly,S.roof,y-S.roof);}
  if(far)for(const q of S.seats)slab(roof,m.seat,q,S.roof+.3,.5);
  if(far)for(const [x,z0,z1] of S.benches)B(roof,m.wood,x-.3,x+.3,S.roof,S.roof+.36,z0,z1);
  if(far)for(const [x,z] of S.lights)B(roof,m.black,x-.09,x+.09,S.roof,S.roof+1.35,z-.09,z+.09);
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
  if(far)for(const [x,z,top] of S.aerials){tube(roof,m.steel,x,(S.eaves+top)/2,z-.2,.05,top-S.eaves,.05,6);B(roof,m.aerial,x-.16,x+.16,top-1.55,top-.05,z-.1,z+.1);}

  // ======== Green glass canopies on the shore ========
  {
    const G=S.glass,[x0,x1]=G.x,[a,b]=G.posts,arch=(x,tip=0)=>x<a?G.edge+.15+(a-x)/(a-x0)*(.1+tip):x>b?G.edge+.15+(x-b)/(x1-b)*(.1+tip):G.edge+.15+.45*Math.sin((x-a)/(b-a)*pi),xs=[x0,...Array.from({length:far?5:9},(_,i,n=far?4:8)=>a+(b-a)*i/n),x1];
    for(const [z0,z1,tip] of [[G.z[0],G.cut-.25,.55],[G.cut+.25,G.z[1],0]]){
      for(let i=1;i<xs.length;i++)face(shore,m.glass,[xs[i-1],arch(xs[i-1],tip),z0],[xs[i],arch(xs[i],tip),z0],[xs[i],arch(xs[i],tip),z1],[xs[i-1],arch(xs[i-1],tip),z1]);
      for(let z=z0+.1;z<z1;z+=1.25)for(let i=1;i<xs.length;i++)beam(shore,m.steel,[xs[i-1],arch(xs[i-1],tip)-.09,z],[xs[i],arch(xs[i],tip)-.09,z],.09,.13);
      for(const x of [a,b])B(shore,m.steel,x-.16,x+.16,G.edge-.32,G.edge+.1,z0,z1);
    }
    for(const x of G.posts)for(const z of G.rows){const top=G.edge-.3;if(z>G.clad)B(shore,m.purple,x-.48,x+.48,0,top-.1,z-.48,z+.48);tube(shore,m.post,x,top/2,z,.27,top);}
    for(const [x,z] of G.masts){tube(shore,m.post,x,3.55,z,.27,7.1);beam(shore,m.steel,[x,6.5,z],[x<3?x+2.4:x-2.4,5.75,z],.16,.16);}
    beam(shore,m.steel,[a,6.55,G.cut],[b,6.55,G.cut],.26,.26);
    // Covered way: flat green glass on a light frame, two rows of posts that flare at the foot, clad in purple scales.
    {const W=G.wayWidth/2,y=G.wayTop,line2=G.way,len=line2.slice(1).map((b,i)=>Math.hypot(b[0]-line2[i][0],b[1]-line2[i][1]));
      line2.slice(1).forEach((b,i)=>{const a=line2[i],[ax,az]=a,[bx,bz]=b;face(shore,m.glass,[ax-W,y,az],[ax+W,y,az],[bx+W,y,bz],[bx-W,y,bz]);
        for(const e of [-W,W])beam(shore,m.steel,[ax+e,y-.07,az],[bx+e,y-.07,bz],.08,.2);for(const e of [-G.wayPost,G.wayPost])beam(shore,m.steel,[ax+e,y-.2,az],[bx+e,y-.2,bz],.14,.2);
        const n=Math.round(len[i]/2.6);for(let k=i?1:0;k<=n;k++){const t=k/n,x=ax+(bx-ax)*t,z=az+(bz-az)*t;beam(shore,m.steel,[x-W,y-.16,z],[x+W,y-.16,z],.1,.12);
          for(const e of [-1,1]){const px=x+e*G.wayPost;B(shore,m.steel,px-.1,px+.1,0,y-.2,z-.1,z+.1);if(k||i)shape(shore,m.purple,px+e*.06,z,.16,.27,0,y-.35);}}});}
    both(s=>{const [p,q]=G.low.map(l=>side(s,l)),y=3.2,pick=[[0,0],[1,1],[1,2],[2,3]];
      for(let i=1;i<4;i++){const [u,v]=[pick[i-1],pick[i]],w=[p[u[0]],q[u[1]],q[v[1]],p[v[0]]].map(([x,z])=>[x,y,z]);face(shore,m.glass,...w);}
      for(const l of [p,q]){line(shore,m.steel,l.map(([x,z])=>[x,y-.12,z]),.1,.16);for(let i=1;i<l.length;i++){const d=Math.hypot(l[i][0]-l[i-1][0],l[i][1]-l[i-1][1]),n=i>1?Math.max(1,Math.round(d/2.9)):1;for(let k=i>1?1:0;k<=n;k++){const w=i<2&&!k?.19:.09;const t=k/n,x=l[i-1][0]+(l[i][0]-l[i-1][0])*t,z=l[i-1][1]+(l[i][1]-l[i-1][1])*t;B(shore,m.pole,x-w,x+w,0,y-.1,z-w,z+w);}}}
    });
  }

  // ======== Planting ========
  const grow=window.HK_PROPS.grove({group:green,seed:"wan-chai-pier"},detail);
  for(const [poly,y] of S.beds)grow.cover(poly.map(([x,z])=>{const c=poly.reduce((a,p)=>[a[0]+p[0]/poly.length,a[1]+p[1]/poly.length],[0,0]);return [c[0]+(x-c[0])*.8,c[1]+(z-c[1])*.84];}),{y:y+(far?.02:.095),height:.4,tint:[.9,1,.8],seed:Math.round(poly[0][1]+60)});
  const hedge=(pts,o)=>grow.shrubs(pts,o);
  if(far)both(s=>{const x=X(s,13.15);hedge([[x,S.eaves-.15,-33.6],[x,S.eaves-.15,36]],{height:.65,width:1,seed:4+s});hedge([[X(s,14.3),S.eaves-.15,37.4],[X(s,15.6),S.eaves-.15,38.7],[X(s,15.2),S.eaves-.15,40.1]],{height:1.1,width:1.1,kind:"purple",seed:8+s});
    hedge([[X(s,13.05),4.1,22.3],[X(s,13.05),4.1,35.8]],{height:.7,width:1,seed:12+s});hedge([[X(s,12.95),4.1,-33.6],[X(s,12.95),4.1,-22.6]],{height:.4,width:.7,seed:16+s});});
  if(far)hedge([[X(-1,11),S.eaves-.15,-36.05],[X(1,11),S.eaves-.15,-36.05]],{height:.6,width:.9,seed:21});
  // Few and thin, their boughs in layers with sky between; the fourth number is the share of leaves already shed (2 January 2023).
  if(far)S.trees.forEach(([x,z,h,shed],i)=>grow.tree(x,S.roof+(z<-11||z>18?.4:1.25),z,h,{kind:"slender",spread:h*(z>18?.8:.86),thin:shed??(z>18?.2:.5),tint:z>18?[.5,.5,.6]:[.52,.46,.5],seed:30+i}));
  // A Star Ferry boat lies at the west stage. On the map, whose water is at street level, she rides higher.
  const berth=part("ferry"),boat=window.HK_PROPS.starferry({hk,name:["SILVER STAR","銀星"],letters:"星 SILVER STAR 銀",closed:true},detail);
  boat.position.set(X(-1,S.ferry[0]),detail===undefined?S.sea:-.3,S.ferry[1]);berth.add(boat);

  const lamps=mat("#fff6e2",.5,0,{emissive:"#ffe2ad",emissiveIntensity:1.1}),glow=[lamps];
  if(!far){
    const K={...P,S,m,X,smooth,both,mirror,side,B,band,line,shape,part,grow,clear,shore,green,lamps,glow,I:S.inside,letters:window.HK_PROPS.lettering({hk,seed:"wan-chai-pier"},detail)};
    window.WAN_CHAI_PIER_UPPER(K,detail);window.WAN_CHAI_PIER_SOUTH(K,detail);window.WAN_CHAI_PIER_GROUND(K,detail);window.WAN_CHAI_PIER_ROOF(K,detail);window.WAN_CHAI_PIER_SHORE(K,detail);
    K.letters.finish(base);K.railing.finish(body);
    const aged=window.HK_PROPS.weather({hk,seed:"wan-chai-pier"}),finish=hk.finish;
    aged(m.fascia,"concrete",{runs:.55,broad:.08,patch:.04,foot:0,top:.3,stain:[.40,.35,.25]});aged(m.white,"paint",{runs:.3,broad:.05,foot:.2,top:.2});
    aged(m.cream,"plaster",{runs:.25,broad:.1,patch:.12,foot:.1});aged(m.band,"concrete",{runs:.6,broad:.1,top:.3,stain:[.33,.36,.26]});aged(m.concrete,"concrete",{runs:.6,broad:.12,top:.2});
    for(const k of [m.deck,m.step])aged(k,"concrete",{runs:0,broad:.14,patch:.05,top:.25});for(const k of [m.soffit,m.dado])aged(k,"shade");
    hk.finish=()=>{aged.finish(root);finish();};
  }
  grow.plant("wan-chai-pier");

  // The viewer shows the harbour itself; the map has its own.
  // At night the strip lamps light the lobby, the gallery and the long sides.
  const night=part("night");night.visible=false;if(detail===undefined)for(const [x,y,z,w] of [[-2,2.2,40,26],[3.5,2.2,40,20],[0,8.6,40.8,30],[-9.6,8.6,20,26],[-9.6,2.4,14,14],[-9.6,2.4,29,12],[3.3,4.4,55,24],[3,2.2,80,12]]){const q=new T.PointLight("#ffcf94",w,17,1.7);q.position.set(x,y,z);night.add(q);}
  const harbour=detail===undefined?window.WAN_CHAI_PIER_WATER({T,hk,S,sea}):null;
  root.userData.setPreviewView=view=>{const dark=view==="night";night.visible=dark;for(const k of glow)k.emissiveIntensity=dark?2.6:1.1;hk.strength.value=dark?.14:1;boat.userData.night(dark);if(detail===undefined)m.glass.emissiveIntensity=dark?.6:.5;if(harbour)harbour.dusk.value=dark?1:0;};

  return P.done({
    orbit:{target:[-2,3,8],theta:-.78,phi:1.12,distance:112,fieldOfView:40},
    west:{target:[-13,5,2],theta:-1.12,phi:1.5,distance:44,fieldOfView:50},
    south:{target:[-5,6.3,42],theta:-.5,phi:1.5,distance:27,fieldOfView:45},
    hall:{target:[-2.2,2.05,27],theta:0,phi:1.585,distance:10.5,fieldOfView:58},
    roof:{target:[-1,11,-8],theta:-.5,phi:.98,distance:52,fieldOfView:40},
    sea:{target:[-2,4,-22],theta:-2.5,phi:1.5,distance:46,fieldOfView:45},
    night:{target:[-1,5.5,40],theta:-.3,phi:1.48,distance:33,fieldOfView:48,lightScale:[.22,.24,.34],exposure:1.15}
  });
};
