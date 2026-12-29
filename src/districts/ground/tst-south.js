// 香港喜來登酒店 Sheraton Hong Kong Hotel, 20 Nathan Road, with the Sogo store in its podium, between Middle Road and Salisbury Road.
// 2023 年 1 月至 3 月的面貌（崇光結業減價）。
// Measured from five photographs whose cameras were fitted together on the outline and the storeys (2021-07-22, 2023-01-11 four times):
// bays of 3.77 m, storeys of 2.74 m, podium 16 m, tower 57.2 m. The building has its own square frame here: x metres east along
// Salisbury Road, z metres south along Nathan Road, from the podium's corner at Middle Road; it is turned 4.24° against the map.
(window.HK_TST_SIDES??={}).south=(()=>{
const C=.99726,N=.07399,OX=26.091,OZ=184.704;
const B=(x,z)=>{const X=OX+C*x+N*z-13,Z=OZ-N*x+C*z-200;return [-.0678*X-.9977*Z,-.9977*X+.0678*Z];};
// The walls of this building in tst-blocks.js that face a street or the court on Nathan Road are drawn here; its backs stay there.
const cuts=(window.HK_BLOCK_DATA?.tst??[]).filter(r=>r[0]===124697432&&!r[1]).flatMap(r=>{
  const q=r[8][0],p=[];for(let i=0;i<q.length;i+=2){const X=q[i]/10-OX,Z=q[i+1]/10-OZ;p.push([C*X-N*Z,N*X+C*Z,-.0678*(X+OX-13)-.9977*(Z+OZ-200),-.9977*(X+OX-13)+.0678*(Z+OZ-200)]);}
  return p.map((a,i)=>[a,p[(i+1)%p.length]]).filter(e=>[([,z])=>z<5.5,([x])=>x<17.5,([,z])=>z>69,([x])=>x>97].some(f=>e.every(f))).map(([a,b])=>[a[2],a[3],b[2],b[3]].map(v=>+v.toFixed(2)));});
const parts=(window.HK_BLOCK_DATA?.tst??[]).filter(r=>r[0]===124697432).length;
// Planting on the roof garden over Nathan Road (2023-01-11): a clipped row at the corner, clumps along the edge, five small trees. [x, y, z, width, height, bronze]
const plant=(z,x,y,wide,high)=>[+(OX+C*x+N*z).toFixed(2),y,+(OZ-N*x+C*z).toFixed(2),wide,high,0];
const shrubs=[...Array.from({length:21},(_,i)=>plant(1+i*.92,.62,15.75,1,.85)),...Array.from({length:22},(_,i)=>plant(20.6+i*1.85+.3*Math.sin(i*5),1.1,15.7,1.3+.3*Math.sin(i*3),.8+.25*Math.sin(i*7))),
  ...[[29,2.3,3.6,3.8],[37.5,2.4,2.6,2.8],[45,2.3,3.9,4],[51,2.4,4.8,4.6],[55,2.4,5.2,4.4]].map(([z,x,high,wide])=>plant(z,x,15.6,wide,high))];
return {cuts,shrubs,make({front,street,letter,pipe}){
  let seed=20;const rnd=()=>{seed=Math.imul(seed^seed>>>15,2246822519)+0x9e3779b9|0;const v=Math.imul(seed^seed>>>13,3266489917);return ((v^v>>>16)>>>0)/4294967296;},pick=a=>a[Math.floor(rnd()*a.length)];
  const range=(n,f)=>Array.from({length:n},(_,i)=>f(i)),wall=(x0,z0,x1,z1)=>front(...B(x0,z0),...B(x1,z1));
  // A body turned round an upright axis: rings [height, radius] from below, in flat strips.
  const lathe=(F,u,w,rings,n,o)=>{for(let i=0;i<n;i++){const a=i/n*2*Math.PI,H=2,c=H*Math.cos(a),s=H*Math.sin(a),G=plan(...F.at(u-c,w+s),...F.at(u+c,w-s));rings.slice(1).forEach(([v,r],k)=>{const [q,p]=rings[k],h=(r+p)/2*Math.tan(Math.PI/n);G.slope(H-h,H+h,q,p,v,r,o);});}};
  const deck=(p,y,c,o={})=>street.area(p.map(q=>B(...q)),c,{kind:"plaster",y,dirt:.5,...o});
  // A wall that knows its own plan: `side` puts an upright strip between two places [u, w] of it.
  const plan=(x0,z0,x1,z1)=>{const F=wall(x0,z0,x1,z1),l=Math.hypot(x1-x0,z1-z0),a=(x1-x0)/l,b=(z1-z0)/l;F.at=(u,w)=>[x0+a*u-b*w,z0+b*u+a*w];
    F.side=(p,q,v0,v1,o)=>{const G=wall(...F.at(...p),...F.at(...q));G.plane(0,G.L,v0,v1,0,o);};return F;};
  const flat=(F,u0,u1,v,w0,w1,o)=>F.slope(u0,u1,v,w0,v,w1,o);   // level: looks down if w1 is further out, up if further in

  const WHITE="dcd9ce",STONE="cdc7bf",COPING="d0cac1",GREY="6b6962",DARK="1f1f21";
  const white={colour:WHITE,dirt:.12},shade={...white,light:.8};
  const HS=2.74,Y0=19.95,TOP=57.2,HEAD=Y0+12*HS,D=.7,TONE=[WHITE,WHITE,WHITE,WHITE,"dfa53a","dfa53a","dca03a","cf8c40","cf8c40","ca8640","805c46","805c46",WHITE];

  // ==== The tower: an egg-crate of piers and coloured slabs with the windows .7 m behind (2023-01-11). ====
  const glass=(F,u0,u1,v0,v1,w,c=pick(["33423f","2c3837","3d4c4a","27302f"]))=>F.plane(u0,u1,v0,v1,w,{kind:"glass",colour:c,uv:[[0,0],[u1-u0,0],[u1-u0,v1-v0],[0,v1-v0]],dirt:.4});
  // One window: `side` is where its narrow sash is (-1 left, 1 right, 0 two equal ones).
  function light(F,u0,u1,v0,v1,side,w=-D,bare=false){
    const f=(a,b,c,d)=>F.plane(a,b,c,d,w+.045,{kind:"metal",colour:"8b857a",dirt:.2}),m=side?side<0?u0+(u1-u0)*.24:u1-(u1-u0)*.24:(u0+u1)/2;
    glass(F,u0,u1,v0,v1,w);const drawn=rnd(),k=pick(["b7cdbf","c1d3c6","aac4b7","c9d3c8"]);
    if(!bare&&drawn<.86)for(const [a,b] of [[u0,m],[m,u1]]){const part=drawn<.70?1:.3+.4*rnd(),l=b-a;F.plane(rnd()<.5||part===1?a:b-l*part,rnd()<.5||part===1?part===1?b:a+l*part:b,v0+.05,v1-.05,w+.02,{kind:"curtain",colour:k});}
    f(u0,u1,v0,v0+.09);f(u0,u1,v1-.09,v1);f(u0,u0+.07,v0,v1);f(u1-.07,u1,v0,v1);f(m-.05,m+.05,v0,v1);
  }
  // piers: [middle, half its width] from left to right. `skip(row, bay)` leaves a window out, `from` is the lowest row.
  function crate(F,piers,{side=1,from=0,skip,splay=.14,ends=[1,1],bare}={}){
    const low=from<0?15.6:20.05;
    piers.forEach(([m,h],i)=>{F.plane(m-h,m+h,low,HEAD+.14,0,white);if(i||ends[0])F.side([m-h-splay,-D],[m-h,0],low,HEAD,{...white,light:.93});if(i<piers.length-1||ends[1])F.side([m+h,0],[m+h+splay,-D],low,HEAD,{...white,light:.83});});
    const a=piers[0][0],b=piers.at(-1)[0];
    for(let k=from+1;k<=12;k++){const y=Y0+k*HS,o={colour:k<0?WHITE:TONE[k],dirt:.1};
      if(k<12){F.plane(a,b,y-.14,y+.14,-.03,o);flat(F,a,b,y+.14,-.03,-D,o);}flat(F,a,b,y-.14,-D,-.03,{...o,light:.82,...k===12?{colour:"9a7048"}:{}});}
    flat(F,a,b,from<0?15.6:20.1,-.03,-D,white);
    for(let k=from;k<12;k++)for(let i=0;i+1<piers.length;i++)if(!skip?.(k,i)){const l=piers[i],r=piers[i+1];light(F,l[0]+l[1]+splay,r[0]-r[1]-splay,Y0+k*HS+(k<0?.3:.14),Y0+(k+1)*HS-.14,side,-D,bare?.(k,i));}
  }
  // The solid belt under the crate, standing out a little, and the dark storey set back beneath it.
  const belt=(F,u0,u1,w=.12)=>{F.box(u0,u1,18.6,20.1,-.1,w,{...white,skip:"bu"});flat(F,u0,u1,18.6,-1.6,w,{...white,light:.55});};
  const crown=(F,u0,u1,v0=HEAD+.14,v1=TOP,w=0)=>F.box(u0,u1,v0,v1,-.35,w,{...white,skip:""});
  // One window wide, the bay in the end walls.
  const strip=(F,u0,u1,skip)=>{F.side([u0,0],[u0,-D],20.1,HEAD,{...white,light:.83});F.side([u1,-D],[u1,0],20.1,HEAD,{...white,light:.93});
    for(let k=1;k<=12;k++){const y=Y0+k*HS,o={colour:TONE[k],dirt:.1};if(k<12){F.plane(u0,u1,y-.14,y+.14,-.03,o);flat(F,u0,u1,y+.14,-.03,-D,o);}flat(F,u0,u1,y-.14,-D,-.03,{...o,light:.82,...k===12?{colour:"9a7048"}:{}});}
    flat(F,u0,u1,20.1,-.03,-D,white);for(let k=0;k<12;k++)light(F,u0+.02,u1-.02,Y0+k*HS+.14,Y0+(k+1)*HS-.14,0);};
  const solid=(F,u0,u1,v0,v1,w=0,o={})=>F.plane(u0,u1,v0,v1,w,{...white,...o});
  // A blank panel let into the wall between two fins.
  const blank=(F,u0,u1,v0,v1,d=.5)=>{solid(F,u0,u1,v0,v1,-d);F.side([u0,0],[u0,-d],v0,v1,{...white,light:.83});F.side([u1,-d],[u1,0],v0,v1,{...white,light:.93});flat(F,u0,u1,v1,-d,0,{...white,light:.7});flat(F,u0,u1,v0,0,-d,white);
    for(let y=v0+5.3;y<v1-2;y+=5.4)F.plane(u0,u1,y-.012,y+.012,-d+.008,{colour:"a9a79d",small:true});};

  // North wing, to Middle Road: twelve bays.
  const P=3.77,nx=48.4;
  {
    const F=plan(nx,2.4,2.45,2.4);
    crate(F,range(13,i=>{const x=2.93+P*(12-i);return i===0?[(nx-x)/2+.1,(nx-x)/2+.12]:i===12?[F.L-.43,.43]:[nx-x,.18];}),{side:-1,ends:[0,0]});
    belt(F,0,F.L);crown(F,4.2,F.L-4.15,HEAD+.14,55);crown(F,0,4.2);crown(F,F.L-4.15,F.L);
    const W=plan(2.45,2.4,2.45,19.6),L=W.L;
    for(const [a,b] of [[0,.7],[2.5,2.65],[14.75,15.05],[16.9,L]])solid(W,a,b,20.1,HEAD+.14);
    for(const u of [.3,.42])W.plane(u-.02,u+.02,20.2,HEAD,.006,{colour:"a5a49c",small:true});
    strip(W,.7,2.5);strip(W,15.05,16.9);blank(W,2.65,14.75,20.35,HEAD-.4);solid(W,2.65,14.75,20.1,20.35);solid(W,2.65,14.75,HEAD-.4,HEAD+.14);
    belt(W,-.12,L);crown(W,0,L);
    const S=plan(2.45,19.6,13.8,19.6);crate(S,[[.25,.25],[4.02,.18],[7.79,.18],[11.25,.1]],{side:-1,from:-1,ends:[0,0]});crown(S,0,S.L);
  }
  // The set-back front on the court over Nathan Road: nine bays, and a thirteenth storey over the middle five.
  {
    const F=plan(13.8,19.6,13.8,53.6),piers=range(10,i=>[i===0?.12:i===9?F.L-.12:.04+P*i,i%9?.18:.12]);
    crate(F,piers,{side:-1,from:-1,ends:[0,0]});const y0=HEAD+.2,y1=55.3,a=piers[2][0]+.18,b=piers[7][0]-.18;
    solid(F,0,a,HEAD+.14,y1);solid(F,b,F.L,HEAD+.14,y1);solid(F,a,b,HEAD+.14,y0);flat(F,a,b,y0,0,-D,white);flat(F,a,b,y1,-D,0,shade);F.side([a,0],[a,-D],y0,y1,shade);F.side([b,-D],[b,0],y0,y1,white);
    for(let i=2;i<7;i++){const l=piers[i][0]+.18,r=piers[i+1][0]-.18;if(i>2)F.box(l-.36,l,y0,y1,-D,0,{...white,skip:"btu"});light(F,l,r,y0,y1,-1,-D,true);}
    crown(F,0,F.L,y1);
  }
  // South wing: its return on the court, the end wall with the lifts, and the long front to the harbour.
  const ribbon=(F,u0,u1,n,v0=HEAD+.14,v1=55.15)=>{glass(F,u0,u1,v0,v1,-.35,"22282b");flat(F,u0,u1,v1,-.35,0,{...white,light:.6});flat(F,u0,u1,v0,0,-.35,white);for(let i=0;i<=n;i++){const u=u0+(u1-u0)*i/n;F.plane(u-.045,u+.045,v0,v1,-.3,{kind:"metal",colour:"77736a"});}};
  {
    const F=plan(13.8,53.6,2.7,53.6);crate(F,[[.12,.12],[3.55,.18],[7.32,.18],[F.L-.3,.3]],{side:1,from:-1,ends:[0,0]});
    ribbon(F,.2,F.L-.55,9);solid(F,0,.2,HEAD+.14,55.15);solid(F,F.L-.55,F.L,HEAD+.14,55.15);crown(F,0,F.L,55.15);
    const W=plan(2.7,53.6,2.7,70.9),L=W.L;
    solid(W,0,.4,15.6,HEAD+.14);solid(W,L-.55,L,20.1,HEAD+.14);solid(W,14.75,14.9,20.1,HEAD+.14);solid(W,9.8,14.75,HEAD-.35,HEAD+.14);solid(W,9.8,14.75,20.1,20.6);
    // The corner bays; the one on the court goes down to the roof garden.
    strip(W,.4,2.05);solid(W,.4,2.05,15.6,20.1);strip(W,14.9,L-.55);blank(W,9.9,14.75,20.6,HEAD-.35,.4);
    ribbon(W,.5,1.95,1);solid(W,0,.5,HEAD+.14,55.15);solid(W,L-.35,L,HEAD+.14,55.15);solid(W,9.8,10.2,HEAD+.14,55.15);ribbon(W,10.2,L-.35,5);crown(W,0,L,55.15,TOP,.1);
    belt(W,9.8,L+.12);
    // Two lift shafts between three piers, open to the street, brown inside, with one glass car on its way (2023-01-11).
    const o={...white,skip:"bu"},g=.55,shaft={colour:"4a3830",kind:"metal",dirt:.35};
    for(const [a,b] of [[2.0,3.3],[5.15,6.45],[8.3,9.8]])W.box(a,b,15.55,57.6,-.4,g,{...o,skip:"b"});
    for(const [a,b] of [[3.3,5.15],[6.45,8.3]]){
      W.plane(a,b,15.6,54,-.75,shaft);W.side([a,-.4],[a,-.75],15.6,54,shaft);W.side([b,-.75],[b,-.4],15.6,54,shaft);solid(W,a,b,54,57.6);
      for(const u of [a+.12,a+.42]){W.box(u-.05,u+.05,15.6,53.6,-.75,-.55,{colour:"2a211d",kind:"metal"});}
      for(let y=17;y<53;y+=2.74)W.box(a+.08,a+.46,y,y+.07,-.62,-.5,{colour:"6d5a4a",kind:"metal",small:true});}
    const bronze={colour:"6f5d4a",kind:"metal",dirt:.15};lathe(W,4.3,.35,[[44.6,.1],[44.75,.38],[45.05,.62],[45.5,.8],[46,.88],[48,.88]],14,bronze);lathe(W,4.3,.35,[[48,.87],[49.4,.87]],14,{colour:"4c6a66",kind:"glass",dirt:.2});lathe(W,4.3,.35,[[49.4,.88],[50.1,.84],[50.6,.6],[50.75,.1]],14,bronze);
    for(let i=0;i<7;i++){const t=i*Math.PI/3.5,p=y=>W.P(4.3+.88*Math.sin(t),y,.35+.88*Math.cos(t));pipe([p(46),p(49.5)],.03,{colour:"3f342a",sides:4});}
    // The hood over the shafts with rounded corners and a round wreath; the letter in it is an operator's sign and is left out.
    const q=[[2.55,.3],[2.55,1.0],[2.75,1.35],[3.2,1.55],[7.9,1.55],[8.35,1.35],[8.55,1.0],[8.55,.3]];
    q.slice(1).forEach((p,i)=>W.side(q[i],p,i===3?53.9:53.2,58.4,{...white,dirt:.1}));
    for(const [a,b,v0,v1] of [[3.2,3.7,53.2,53.7],[3.7,4.4,53.7,53.9],[7.4,7.9,53.7,53.2],[6.7,7.4,53.9,53.7]])W.slab([[a,v0],[b,v1],[b,54],[a,54]],1.5,1.55,white);
    for(const e of [[0,1,6,7],[1,2,5,6],[2,3,4,5]])deck(e.map(n=>W.at(...q[n])),58.4,WHITE);
    for(const [a,b,w] of [[2.55,8.55,1.0],[2.9,8.2,1.42]])flat(W,a,b,53.96-w*.01,w>1.2?1:-.78,w,{colour:"6a615a",kind:"metal"});
    W.sign(3.9,7.2,54.95,58.25,{w:1.56,deep:.05,ground:null,draw:(c,w,h)=>{c.translate(w/2,h/2);c.strokeStyle="#4a453d";c.lineWidth=w*.022;for(const r of [.47,.33]){c.beginPath();c.arc(0,0,w*r*(r>.4?1:.96),0,7);c.stroke();}
      c.lineWidth=w*.036;for(let i=0;i<34;i++){c.save();c.rotate(i*Math.PI/17);c.beginPath();c.moveTo(-w*.028,-w*.345);c.lineTo(w*.028,-w*.455);c.stroke();c.restore();}}});
    // The empty frame of a hanging poster, with its brackets and lamps.
    const rod={colour:"8d8c86",kind:"metal",dirt:.3},R=(a,b,c,d,s=true)=>W.box(a,b,c,d,.12,.2,{...rod,skip:"",small:s});
    for(const u of [10.2,14.5])R(u-.035,u+.035,20.7,52.4);for(const y of [52.3,44.1,35.8,27.5,20.8])for(const e of [0,.24])R(10.2,14.5,y+e-.03,y+e+.03);
    for(let y=22.1;y<52;y+=1.37)for(const [u,d] of [[10.2,1],[14.5,-1]]){W.box(Math.min(u,u+d*.55),Math.max(u,u+d*.55),y,y+.05,-.05,.02,{...rod,small:true});W.pipe([[u,y+.02,.16],[u+d*.5,y-.18,-.38]],.02,{colour:"8d8c86",sides:4});}
    for(const u of [11.1,12.2,13.3]){W.box(u-.17,u+.17,21.3,21.6,.5,.75,{...rod,colour:"2c2c2c",skip:""});W.box(u-.02,u+.02,21,21.3,.15,.6,{...rod,small:true});W.box(u-.14,u+.14,53.3,53.55,.6,.85,{...rod,colour:"3c3c3a",skip:""});W.box(u-.02,u+.02,52.5,53.3,.15,.7,{...rod,small:true});}
  }
  {
    const F=plan(2.7,70.9,98.5,70.9),L=F.L,m=i=>.95+P*i,piers=range(26,i=>i===0?[.65,.65]:i===25?[(m(25)+L)/2-.1,(L-m(25))/2+.1]:[m(i),.18]);
    // The last two bays have windows two storeys high at the top.
    crate(F,piers,{side:1,ends:[0,0],skip:(k,i)=>k===11&&i>22});
    const v1=55.15,v0=HEAD+.14;solid(F,0,1.3,v0,v1);ribbon(F,1.3,m(20),60);
    for(let i=20;i<23;i++){solid(F,m(i)-.18,m(i)+.18,v0,v1);light(F,m(i)+.18,m(i+1)-.18,v0,v1,1,-.35,true);}flat(F,m(20),m(23),v0,0,-.35,white);
    for(let i=23;i<25;i++){const a=m(i)+.3,b=i===24?piers[25][0]-piers[25][1]-.14:m(i+1)-.3;glass(F,a,b,Y0+11*HS+.14,v1,-D+.01,"3a3633");for(const t of [.33,.66])F.plane(a+(b-a)*t-.05,a+(b-a)*t+.05,Y0+11*HS+.14,v1,-D+.05,{kind:"metal",colour:"5f594f"});}
    for(const i of [23,24])F.box(m(i)-.18,m(i)+.18,v0,v1,-D,.0,{...white,skip:"btu"});solid(F,L-.6,L,v0,v1);flat(F,m(20),L,v1,-D,0,{...white,light:.6});
    crown(F,0,L,v1);belt(F,-.12,L+.12);
    F.sign(5.5,19.2,57.2,59.0,{w:-.32,deep:.1,ground:null,lines:[["SHERATON",.5,.54,.95,"#8f9194",{latin:true,weight:500,fit:1}]]});
    // Hoarding on the roof with its lattice of steel; what it advertised in January 2023 cannot be read and is left blank.
    const H=plan(7.5,68,95,68),steel={colour:"d6d8d6",sides:4,kind:"metal",dirt:.2};H.box(0,H.L,57.7,69.7,-.25,0,{colour:"41477f",kind:"metal",dirt:.15,skip:"b"});H.plane(0,H.L,57.7,69.7,-.26,{colour:"5d6068",kind:"metal"});H.plane(0,H.L,57.7,69.7,-.27,{colour:"5d6068",kind:"metal",uv:[[1,0],[0,0],[0,1],[1,1]]});
    for(let i=0;i<13;i++){const u=.3+i*(H.L-.6)/12,p=(a,b,c,d,r=.1)=>H.pipe([[u,a,b],[u,c,d]],r,steel);p(57,-.5,69.9,-.5,.13);p(56.6,-7.4,69.8,-.6,.13);p(61,-.5,57.2,-5);p(61.5,-4.9,61.5,-.5);p(61.5,-4.7,65.4,-.5);p(65.5,-2.8,65.5,-.5);
      if(i<12){const v=u+(H.L-.6)/12;H.pipe([[u,61.5,-4.8],[v,61.5,-4.8]],.07,steel);H.pipe([[u,69.7,-.6],[v,69.7,-.6]],.08,steel);H.pipe([[u,61.5,-4.8],[v,65.5,-2.8]],.06,steel);H.pipe([[u,57.2,-7],[v,61.5,-4.8]],.06,steel);}
if(i<12)H.pipe([[u,70.35,-.4],[u+(H.L-.6)/12,70.35,-.4]],.035,steel);H.pipe([[u,69.7,-.4],[u,70.35,-.4]],.03,steel);}
    // East end, as in 2021-07-22: one bay, a blank strip, three bays; the colours of the slabs are taken to go round.
    const E=plan(98.5,70.9,98.5,51.9),e=[[.55,.55],[4.6,.35],[7.45,.35],[11.2,.18],[14.95,.18],[18.7,.3]];
    crate(E,e,{side:1,ends:[0,0],skip:(k,i)=>i===1||k===11,});solid(E,4.6,7.45,20.1,HEAD-2.5,0);
    for(const [a,b] of [[1.24,4.1],[4.98,7.07],[7.95,10.85],[11.55,14.6],[15.3,18.2]]){glass(E,a,b,Y0+11*HS+.14,v1,-D+.01,"3a3633");E.plane((a+b)/2-.05,(a+b)/2+.05,Y0+11*HS+.14,v1,-D+.05,{kind:"metal",colour:"5f594f"});}
    for(const [c,h] of e)E.box(Math.max(0,c-h),Math.min(E.L,c+h),HEAD,v1,-D,0,{...white,skip:"btu"});flat(E,0,E.L,v1,-D,0,{...white,light:.6});crown(E,0,E.L,v1);belt(E,-.12,E.L);
  }

  // ==== The storey between podium and tower, set back in the dark. ====
  const brown={colour:"8d6840",dirt:.25};
  {
    const N1=plan(49.5,.65,2.55,.65),louvre={kind:"slats",colour:"3a3a3c",dirt:.3},slats=(F,u0,u1,v0,v1,w)=>F.plane(u0,u1,v0,v1,w,{...louvre,uv:[[v0,u0],[v0,u1],[v1,u1],[v1,u0]]});
    slats(N1,0,N1.L,15.6,18.9,0);const N2=plan(2.55,.65,2.55,3.2);slats(N2,0,N2.L,15.6,18.9,0);N2.side([N2.L,0],[N2.L,-1],15.6,18.9,{colour:DARK});deck([[2.55,.65],[49.5,.65],[49.5,2.6],[2.55,2.6]],18.9,"333335",{kind:"metal"});
    const back=(F,n)=>{F.plane(0,F.L,15.6,18.7,0,{kind:"glass",colour:"1c1f21",dirt:.3});for(let i=0;i<=n;i++){const u=F.L*i/n;F.box(u-.05,u+.05,15.6,18.6,0,.08,{colour:"3a3733",kind:"metal",skip:"btu"});}};
    back(plan(4,3.2,4,19.6),9);
    back(plan(4.1,63.4,4.1,69.4),6);const S1=plan(4.1,69.4,98.5,69.4),end=41.2;S1.plane(0,end,15.6,18.7,0,{kind:"glass",colour:"23282b",dirt:.3});S1.plane(end,S1.L,15.6,18.7,0,brown);
    for(let i=0;i<34;i++)S1.box(i*1.26-.04,i*1.26+.04,15.6,18.6,0,.07,{colour:"45403a",kind:"metal",skip:"btu"});
    for(const i of [1,3,5,7,9,12,14,16,18,20,22,24]){const u=3.65+P*i-4.1;S1.box(u-.55,u+.55,15.6,18.6,0,.75,{...brown,skip:"btu"});}
    const E1=plan(97.1,69.4,97.1,51.9);E1.plane(0,E1.L,15.6,18.7,0,{...brown,colour:"6b4d38"});
    const name={ground:"141414",glow:.25,lines:[["MORTON'S",.5,.34,.46,"#efece2",{serif:true,weight:700,fit:.8}],["OF CHICAGO",.5,.66,.16,"#efece2",{latin:true}],["THE STEAKHOUSE",.5,.85,.16,"#efece2",{latin:true}]]};
    plan(2.95,53.6,2.95,70.9).sign(14.6,16.7,17.75,18.55,{...name,w:0});plan(2.7,70.65,98.5,70.65).sign(.5,2.6,17.75,18.55,{...name,w:0});S1.sign(82.4,86.4,16.7,18.2,{...name,ground:"3d2a22",glow:0,w:.8});
  }

  // ==== The podium: grey slabs in a square grid, .94 by .985 m, with small lamps hung from two of the joints. ====
  const RY=15.1,JX=P/4,JY=.985,CT=16;
  const stone=(F,u0,u1,v0,v1,w=0,o={})=>{const X=u=>(u-F.zero)/JX*.56,Y=v=>(v-RY)/JY*1.93;F.plane(u0,u1,v0,v1,w,{kind:"panel",colour:STONE,dirt:.4,mark:.3,...o,uv:[[X(u0),Y(v0)],[X(u1),Y(v0)],[X(u1),Y(v1)],[X(u0),Y(v1)]]});};
  // A stone wall with openings {u0, u1, v0, v1, deep}.
  function ashlar(F,u0,u1,v0,v1,holes){
    const vs=[...new Set([v0,v1,...holes.flatMap(h=>[h.v0,h.v1])])].filter(v=>v>=v0&&v<=v1).sort((a,b)=>a-b);
    for(let i=0;i+1<vs.length;i++){let at=u0;for(const h of holes.filter(h=>h.v0<vs[i+1]-.001&&h.v1>vs[i]+.001).sort((a,b)=>a.u0-b.u0)){if(h.u0>at+.001)stone(F,at,h.u0,vs[i],vs[i+1]);at=h.u1;}if(u1>at+.001)stone(F,at,u1,vs[i],vs[i+1]);}
    for(const h of holes){const d=h.deep??.35,o={colour:h.edge??STONE,kind:"stone",dirt:.4};F.side([h.u0,0],[h.u0,-d],h.v0,h.v1,{...o,light:.7});F.side([h.u1,-d],[h.u1,0],h.v0,h.v1,{...o,light:.62});flat(F,h.u0,h.u1,h.v1,-d,0,{...o,light:.5});flat(F,h.u0,h.u1,h.v0,0,-d,o);}
  }
  const metal=(c,o={})=>({colour:c,kind:"metal",dirt:.35,...o});
  const top=(F,u0,u1,out=.1)=>{F.box(u0,u1,15.3,CT,-.4,out,{colour:COPING,kind:"stone",dirt:.35,skip:""});F.box(u0,u1,15.12,15.32,0,out+.12,{...metal("8f887b"),skip:"b"});};
  // Twin fins that lean out from the wall, a grey lamp box between their heads and a dark slot under it.
  const fins=(F,u,half=0)=>{const o=metal("e4dfd6",{dirt:.2});for(const k of half?[half]:[-.46,.46]){F.box(u+k-.09,u+k+.09,12.05,15.72,0,.28,{...o,skip:""});F.slope(u+k-.09,u+k+.09,12.05,.28,15.72,.6,o);}
    F.box(u-.36,u+.36,14.45,15.6,0,.3,{...metal("73757a"),skip:"b"});F.box(u-.36,u+.36,14.98,15.03,.3,.31,metal("4d4f52"));F.box(u-.3,u+.3,13.95,14.45,0,.12,{...metal("2b2b2c"),skip:"b"});};
  const lamps=(F,piers,u0,u1)=>{for(let i=-2;i<60;i++){const u=F.zero+i*JX*2;if(u<u0+.3||u>u1-.3||piers.some(p=>Math.abs(p-u)<1.2))continue;for(const y of [15.02,12.05])F.box(u-.09,u+.09,y-.36,y,0,.16,{...metal("8c857a"),skip:"b",small:true});}};
  // First-floor opening: a frame, a louvre over it, and below it panels [share, kind or colour, sign].
  const louvre=(F,u0,u1,v0,v1,w,c="77756c")=>{F.plane(u0,u1,v0,v1,w,{kind:"slats",colour:c,dirt:.3,uv:[[v0,u0],[v0,u1],[v1,u1],[v1,u0]]});};
  const upper=(F,u0,u1,parts)=>{const w=-.28;louvre(F,u0,u1,7.95,8.5,w);F.box(u0-.12,u1+.12,8.5,8.75,-.1,.1,{...metal("8b897f"),skip:"b"});F.box(u0,u1,7.86,7.96,w,w+.12,metal("8b897f"));let u=u0;
    for(const [k,c,sign] of parts){const e=u+(u1-u0)*k;if(c===null)louvre(F,u,e,5.4,7.86,w);else F.sign(u+.06,e-.06,5.45,7.84,{w,deep:.1,ground:c,edge:"9a988e",glow:.12,...sign});if(e<u1-.01)F.box(e-.06,e+.06,5.4,7.86,w,w+.14,metal("8b897f"));u=e;}
    return {u0,u1,v0:5.4,v1:8.5,deep:.28,edge:"8b897f"};};
  const INK="#f4f1ea",sogo={lines:[["SOGO",.5,.42,.4,INK,{serif:true,weight:700}],["HONG KONG",.5,.76,.15,INK,{latin:true}]]};
  // The red notices of the closing sale.
  const sale=(c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,"#d8432c");g.addColorStop(.35,"#cf2a3c");g.addColorStop(1,"#a5163f");c.fillStyle=g;c.fillRect(-2,-2,w+4,h+4);c.fillStyle="rgba(255,235,190,.75)";for(let i=0;i<34;i++)c.fillRect(rnd()*w,rnd()*rnd()*h*.6,2.4,2.4);
    letter(c,w,h,["SOGO TST",.5,.30,.062,INK,{latin:true,weight:500}]);letter(c,w,h,["CLOSING",.5,.43,.155,"#fff",{latin:true,weight:800,shade:"rgba(80,0,20,.5)",fit:.8}]);letter(c,w,h,["SUPER SALE",.5,.58,.12,"#fff",{latin:true,weight:800,shade:"rgba(80,0,20,.5)",fit:.76}]);
    c.fillStyle="#efb321";c.fillRect(w*.24,h*.675,w*.52,h*.062);letter(c,w,h,["EVERYTHING MUST GO!",.5,.708,.04,"#5b1a14",{latin:true,weight:800,fit:.48}]);};
  const poster=(F,u0,u1,v0,v1,draw,w=0,edge="b9b4a8")=>{F.box(u0-.12,u1+.12,v0-.12,v1+.12,w,w+.1,metal(edge));F.sign(u0,u1,v0,v1,{w:w+.02,deep:.1,ground:"8c1a30",glow:.18,draw});};
  const spot=(F,u)=>F.box(u-.4,u+.4,5.35,5.62,1.1,1.45,{...metal("c9cac4"),skip:"",small:true});
  // The glass canopy on grey arms.
  const canopy=(F,u0,u1,{y=4.95,rise=.15,reach=2.05}={})=>{
    F.slope(u0,u1,y+.42,.05,y+.42+rise,reach+.25,{kind:"glass",colour:"6c7a70",dirt:-1.6});F.slope(u0,u1,y+.40,.05,y+.40+rise,reach+.25,{kind:"glass",colour:"58655c",dirt:-1.6,uv:[[0,0],[u1-u0,0],[u1-u0,2],[0,2]]});
    F.box(u0,u1,y+.36+rise,y+.42+rise,reach+.18,reach+.25,metal("7e857d",{skip:""}));F.box(u0,u1,y-.1,y+.35,0,.12,metal(GREY));
    const n=Math.round((u1-u0)/JX);for(let i=0;i<=n;i++){const u=u0+.06+(u1-u0-.12)*i/n;F.slab([[u-.05,y+.02],[u+.05,y+.02],[u+.05,y+.36],[u-.05,y+.36]],.1,reach,metal("85847b"));flat(F,u-.05,u+.05,y+.02,.1,reach,metal("85847b",{light:.7}));}
    for(let u=u0+1.9;u<u1-1;u+=3.77)if(y<6)spot(F,u);};
  // The dark band under the canopy, the shop below it and its stone foot.
  const shop=(F,u0,u1,{fascia="151515",text,goods=.6,panes=3,sill=1.05,frame="1d1c1b",room="d8bf90",lit=1,sells="wear"}={})=>{F.box(u0,u1,4.15,4.85,-.3,-.12,metal(fascia,{skip:"bt"}));stone(F,u0,u1,.02,sill,-.02,{colour:"a39a8b"});
    if(text)F.sign(u0+.3,Math.min(u1,u0+4.2),4.25,4.7,{w:-.12,deep:.03,ground:fascia,glow:.5,lines:[[text,.5,.52,.6,"#efeade",{latin:true,weight:500}]]});
    const G=plan(...F.at(u0,-.3),...F.at(u1,-.3)),k=G.shop(0,G.L,{top:4.15,goods,panes,sill,frame,room,lit,sells,inside:1.6});F.plane(u0,u1,.02,sill-.01,-.03,{colour:"8f887c",kind:"stone"});return {u0,u1,v0:k.v0,v1:4.85,deep:.3,edge:frame};};
  // Stone set back under the band, perhaps with a framed poster.
  const niche=(F,u0,u1,pictures=[])=>{F.box(u0,u1,4.2,4.85,-.35,-.05,metal(GREY,{skip:"b"}));stone(F,u0,u1,.02,4.25,-.35,{colour:"ada28f"});for(const [a,b,draw] of pictures){F.box(a-.25,b+.25,1.2,4.2,-.35,-.28,metal("7d7b72"));F.sign(a,b,1.55,3.65,{w:-.28,deep:.04,ground:"241a16",glow:.12,draw});}return {u0,u1,v0:.02,v1:4.85,deep:.35};};
  // Pictures of our own in the colours of the photographs, without faces or brands.
  const glowing=(c,w,h)=>{const g=c.createRadialGradient(w*.4,h*.5,0,w*.4,h*.5,h*.62);g.addColorStop(0,"#ff8fb0");g.addColorStop(.4,"#c8204e");g.addColorStop(1,"#5a1016");c.fillStyle=g;c.fillRect(-2,-2,w+4,h+4);c.strokeStyle="rgba(255,190,210,.7)";c.lineWidth=w*.012;for(let i=0;i<3;i++){c.beginPath();c.moveTo(w*.4,h*(.48+.07*i));c.bezierCurveTo(w*.65,h*(.3+.12*i),w*.75,h*(.75-.1*i),w*1.05,h*(.45+.1*i));c.stroke();}
    for(const [x,y,k] of [[.24,.32,.62],[.42,.22,.72]]){const s=c.createLinearGradient(w*x,0,w*(x+.13),0);s.addColorStop(0,"#5e0a1e");s.addColorStop(.35,"#ff9db4");s.addColorStop(.6,"#8f1030");s.addColorStop(1,"#4a0716");c.fillStyle=s;c.beginPath();c.moveTo(w*x,h*(y+.1));c.quadraticCurveTo(w*(x+.065),h*(y-.05),w*(x+.13),h*(y+.1));c.lineTo(w*(x+.12),h*(y+k*.8));c.lineTo(w*(x+.01),h*(y+k*.8));c.fill();}
    c.fillStyle="rgba(255,240,245,.8)";for(let i=0;i<7;i++)c.fillRect(w*.6,h*(.07+.022*i),w*(.2+.14*((i*7)%5)/5),h*.008);};
  const dim=(a,b,k)=>(c,w,h)=>{c.fillStyle=a;c.fillRect(-2,-2,w+4,h+4);c.fillStyle=b;for(let i=0;i<k;i++){c.beginPath();c.ellipse(w*(.2+.6*((i*37)%11)/11),h*(.55+.3*((i*53)%7)/7),w*.13,h*.06,0,0,7);c.fill();}c.fillStyle="rgba(240,220,190,.8)";for(let i=0;i<4;i++)c.fillRect(w*.12,h*(.1+.08*i),w*(.62-.1*i),h*.035);};
  const block=(a,list)=>({draw:(c,w,h)=>{c.fillStyle=a;c.fillRect(-2,-2,w+4,h+4);for(const [x,y,p,q,t] of list){c.fillStyle=t;c.fillRect(w*x,h*y,w*p,h*q);}}});
  const pale="dde2e4",blue="1c3a94";

  // Mesh boxes on the two corners, bronze grey, in panels .94 m wide, with a lit edge behind.
  const mesh=(F,u0,u1,v0,v1,rows)=>{F.box(u0,u1,v0,v1,0,.28,{...metal("968f83",{dirt:.15}),skip:"b"});F.plane(u0+.02,u1-.02,v0+.02,v1-.02,.29,{kind:"grille",colour:"c8c1b4",dirt:.1});const n=Math.round((u1-u0)/1.05),o=metal("7b7469");for(let i=1;i<n;i++)F.plane(u0+(u1-u0)*i/n-.02,u0+(u1-u0)*i/n+.02,v0,v1,.30,o);for(let i=1;i<rows;i++)F.plane(u0,u1,v0+(v1-v0)*i/rows-.025,v0+(v1-v0)*i/rows+.025,.30,o);};
  const SIGN="#2d6fba",raised=(F,u0,u1,v0,v1,lines,draw)=>{for(const [w,c] of [[.36,"#5d4a3c"],[.46,SIGN]])F.sign(u0,u1,v0,v1,{w,deep:.01,ground:null,glow:.06,px:110,lines:lines.map(l=>l.map((t,i)=>i===4?c:t)),draw:draw&&(p=>draw(p,c))});};
  const NM=12.45,WM=10.05,SM=63.45,MB=11.96;

  // ---- Nathan Road, seen from the west: u is z. ----
  {
    const F=plan(0,0,0,70.9),L=F.L,piers=[17.45,28.65,36.2,43.75,51.25];F.zero=28.65;
    const holes=[upper(F,18.6,27.7,[[1,pale]]),upper(F,29.35,35.5,[[1,pale]]),upper(F,44.4,50.5,[[.64,blue,sogo],[.36,null]]),upper(F,51.95,62.3,[[.42,null],[.58,pale]]),
      shop(F,18.6,27.7,{text:"LONGCHAMP",panes:4,sells:"jewels"}),shop(F,29.35,35.5,{text:"COACH",panes:3,sells:"jewels"}),
      niche(F,11.3,17,[[13.3,15.3,sale]]),niche(F,44.4,50.5,[[46.4,48.3,dim("#2a1712","#8f3a1c",7)]]),niche(F,51.95,62.3,[[53.8,55.7,dim("#17161a","#c8b9a0",5)],[58.4,60.3,dim("#3a120f","#a3401f",6)]]),
      {u0:36.95,u1:43,v0:.02,v1:7.95,deep:2.6,edge:"2c2b2b"},{u0:63.9,u1:L,v0:.02,v1:4.5,deep:.3,edge:GREY}];
    ashlar(F,WM,L,.02,15.12,holes);top(F,-.1,L+.1);fins(F,WM+.55,.35);for(const u of piers)fins(F,u);fins(F,SM-.75,0);lamps(F,[...piers,WM+.4,SM-.7],WM+.6,SM);
    poster(F,11.35,17.05,5.75,11.05,sale);
    // The way into the hotel: dark, two storeys high, with steps (2022-10-19), under a canopy that rises to the street.
    const u0=36.95,u1=43;F.plane(u0,u1,.02,7.95,-2.6,{colour:"171514",kind:"metal",dirt:.2});for(let i=0;i<6;i++)F.plane(u0+i*.95+.1,u0+i*.95+.5,1.4,7.9,-2.55,{colour:"33322f",kind:"stone"});
    F.box(u0+1.3,u1-1.3,1.3,4.6,-2.6,-2.5,metal("8d8778"));for(let i=0;i<4;i++)F.plane(u0+1.4+i*.85,u0+2.15+i*.85,1.35,4.5,-2.49,{kind:"glass",colour:"4a4438",dirt:.3});F.plane(u0+1.1,u1-1.1,4.8,7.4,-2.52,{colour:"5a3b22",kind:"stone",dirt:.2});
    for(let i=0;i<7;i++)F.box(u0,u1,.02,.02+.19*(i+1),-.35-.32*i-.33,-.35-.32*i,{colour:i%2?"3a3b3c":"4b4c4d",kind:"stone",skip:"blr"});for(const u of [u0+1.6,u1-1.6])F.pipe([[u,.9,-.3],[u,2.3,-2.3]],.045,{colour:"1b1b1b"});
    F.sign(38.1,41.9,10.05,11.05,{w:.02,deep:.1,ground:null,lines:[["SHERATON",.5,.38,.62,"#37322c",{latin:true,weight:600,fit:1}],["Hong Kong Hotel & Towers",.5,.86,.2,"#37322c",{latin:true,weight:600}]]});
    F.sign(39.4,40.6,11.15,12.35,{w:.02,deep:.12,ground:null,draw:(c,w,h)=>{c.translate(w/2,h/2);c.strokeStyle="#37322c";c.lineWidth=w*.05;c.beginPath();c.arc(0,0,w*.26,0,7);c.stroke();c.lineWidth=w*.07;for(let i=0;i<22;i++){c.rotate(Math.PI/11);c.beginPath();c.moveTo(-w*.03,-w*.33);c.lineTo(w*.03,-w*.47);c.stroke();}}});
    canopy(F,11.3,36.6);canopy(F,43.4,L+2.1);canopy(F,36.6,43.4,{y:7.95,rise:1.05,reach:3});
    // Wall lamps on the piers.
    for(const u of [11,17.85,28.5,36.2,43.7,51.2,62.9])F.box(u-.16,u+.16,2.9,3.4,0,.25,{...metal("3b3a37"),skip:"b",small:true});
    F.foot(.9);
    mesh(F,SM,L+.28,5.46,15.2,4);

    // The ring of the store's sign; the figure in it is a trade mark and is left out.
    for(const [w,k] of [[.36,"#5d4a3c"],[.46,SIGN]])F.sign(65.65,68.95,11.65,14.95,{w,deep:.01,ground:null,draw:(c,W)=>{c.strokeStyle=k;c.lineWidth=W*.10;c.beginPath();c.arc(W/2,W/2,W*.44,0,7);c.stroke();}});
    raised(F,66.4,68.2,6.1,11.3,[["そごう",.5,.17,.30,SIGN,{up:true,weight:800}]]);
    raised(F,3.0,7.1,12.8,14.7,[["崇光",.5,.53,.86,SIGN,{gap:.53,weight:600}]]);
    mesh(F,0,WM,MB,15.2,2);
    // Planting along the edge of the roof garden, with its rail (2023-01-11).
    F.pipe([[1,16.75,-.35],[L-.4,16.75,-.35]],.025,{colour:"55524b",sides:4});F.pipe([[1,16.4,-.35],[L-.4,16.4,-.35]],.015,{colour:"55524b",sides:4});for(let u=1;u<L;u+=1.88)F.pipe([[u,16,-.35],[u,16.75,-.35]],.02,{colour:"55524b",sides:4});
  }

  // ---- Salisbury Road, seen from the south: u is x. ----
  {
    const F=plan(0,70.9,98.5,70.9),L=F.L,pier=i=>3.65+P*i,piers=[3,5,7,9,12,14,16,18,20,22,24].map(pier);F.zero=pier(1);
    const ad=[[1,"1a1722",block("#1a1722",[[.05,.1,.2,.8,"#6b5a62"],[.33,.3,.28,.12,"#e8e2da"],[.72,.12,.24,.76,"#6a4a9c"],[.78,.3,.1,.4,"#d9b56a"]])]],plain=[[.26,"e4d9d2"],[.48,null],[.26,"e4d9d2"]];
    const holes=[upper(F,15.55,21.65,[[.22,null],[.78,blue,sogo]]),upper(F,23.1,29.4,ad),upper(F,30.7,36.7,plain),upper(F,38.3,47.9,[[1,"e9ebec",block("#e9ebec",[[.03,.2,.13,.6,"#23376e"],[.33,.1,.16,.9,"#22262c"],[.60,.22,.34,.2,"#2d6fb0"],[.62,.55,.30,.2,"#2d6fb0"]])]]),
      upper(F,49.7,55.6,[[1,"e7e2dc",block("#e7e2dc",[[.1,.2,.14,.2,"#b5343a"],[.4,.25,.45,.12,"#8a8f96"],[.1,.6,.8,.1,"#c2bdb6"]])]]),upper(F,57.3,63.2,[[.22,null],[.56,"dcc3bd"],[.22,null]]),upper(F,64.8,70.7,[[1,"6e4a35",block("#6e4a35",[[.1,.15,.3,.7,"#b98a62"],[.55,.3,.35,.4,"#3f2620"]])]]),
      upper(F,72.4,78.3,[[1,"d8ddd4",block("#d8ddd4",[[.08,.2,.2,.55,"#3c6b49"],[.36,.25,.5,.2,"#44505a"],[.36,.6,.35,.12,"#8a9490"]])]]),upper(F,79.9,85.8,[[1,blue,sogo]]),upper(F,87.5,93.4,[[.55,"24252b"],[.45,"e6e6e2"]]),
      shop(F,15.55,21.65,{panes:3,goods:.4}),shop(F,23.1,29.4,{panes:3,goods:.5}),shop(F,30.7,36.7,{panes:3,goods:.4}),niche(F,38.3,47.9),niche(F,49.7,55.6),shop(F,57.3,63.2,{fascia:"2b2d2e",room:"5fa3b8",goods:.2}),shop(F,64.8,70.7,{fascia:"2b2d2e"}),shop(F,72.4,78.3,{fascia:"2b2d2e",room:"7fb0a0",goods:.2}),shop(F,79.9,85.8,{fascia:"2b2d2e"}),shop(F,87.5,93.4,{fascia:"2b2d2e"}),
      {u0:0,u1:7,v0:.02,v1:4.5,deep:.3,edge:GREY},{u0:7.9,u1:13.95,v0:.02,v1:4.5,deep:3,edge:"a59b8a"}];
    ashlar(F,0,L,.02,15.12,holes);top(F,-.1,L+.1);fins(F,pier(1),.35);for(const u of piers)fins(F,u);lamps(F,[pier(1),...piers],7.6,L);
    poster(F,8.05,13.85,5.75,11.1,glowing);
    F.sign(24.2,28.3,1.6,3.6,{w:-.29,deep:.02,ground:null,glow:.4,lines:[["agnès b.",.5,.5,.62,"#f2efe8",{weight:400,italic:true}]]});
    // A service door and a pale board in the stone; grey doors beside it.
    F.box(39.6,41.9,2.5,3.3,-.35,-.1,metal("2b2a29"));F.box(44.3,47.2,.6,3.9,-.35,-.28,metal("d6d2c8"));F.box(43.2,44.1,.02,2.4,-.35,-.3,metal("8f9088"));F.box(51.6,53.4,.02,2.6,-.35,-.3,metal("76756e"));
    // Stairs down to the subway behind the second opening (2023-01-11): dark, a stone back wall, handrails.
    {const u0=7.9,u1=13.95;stone(F,u0,u1,.02,4.5,-3,{colour:"948a79",light:.6});F.box(u0,u1,3.95,4.75,-.3,-.05,metal(GREY,{skip:"b"}));F.plane(u0,u1,.03,.6,-1.2,{colour:"3b3833",kind:"stone"});for(const u of [u0+.6,(u0+u1)/2,u1-.6])F.pipe([[u,1.05,-.5],[u,.55,-2.9]],.03,{colour:"4c4a45"});}
    canopy(F,0,86.3);canopy(F,80,87.4,{y:7.9,rise:.9,reach:2.4});canopy(F,88,L-.3,{y:4.6,reach:2.4});
    for(const u of [7.4,14.7,22.4,30,37.5,48.8,56.4,64,71.5,79.1,86.6,94])F.box(u-.16,u+.16,2.9,3.4,0,.25,{...metal("3b3a37"),skip:"b",small:true});
    F.foot(.9);mesh(F,-.28,7.0,5.46,15.2,4);
    raised(F,2.2,5.3,7.5,13.5,[["崇光",.5,.245,.44,SIGN,{up:true,weight:600}]]);
    // The corner under the mesh: a grey beam, a glass lift to the subway, stone and a street map.
    const W=plan(0,SM+.45,0,70.9);for(const [G,l] of [[W,W.L],[F,7]])G.box(0,l,4.1,4.75,-.3,.02,metal("77756b",{skip:"b"}));
    deck([[0,SM+.45],[7,SM+.45],[7,70.9],[0,70.9]],5.42,"6f6c64",{});
    const G=plan(3.4,SM+.45,3.4,70.6),Q=plan(3.4,69.9,7,69.9);const R=plan(.31,SM+.45,3.4,SM+.45);G.zero=Q.zero=R.zero=0;stone(R,0,R.L,.02,5.4,0,{light:.7});stone(G,0,7.2,.02,5.4,0,{colour:"a89d8b",light:.8});stone(Q,0,3.6,.02,5.4,-1.2,{colour:"a89d8b",light:.85});
    const A=plan(1.0,67.2,1.0,70.2),D2=plan(1.0,70.2,4.2,70.2),E2=plan(3.4,67.2,1,67.2),pane={kind:"glass",colour:"7f9a90",dirt:.5};for(const H of [A,D2,E2]){H.plane(0,H.L,1.15,4.6,0,pane);H.box(0,H.L,.02,1.15,-.1,.05,{colour:"b3a898",kind:"stone",skip:"b"});for(let i=0;i<=3;i++)H.box(H.L*i/3-.04,H.L*i/3+.04,1.15,4.6,0,.07,metal("9aa8a0"));}
    D2.box(1.3,3.2,1.15,3.3,0,.2,{colour:"c3b9a8",kind:"stone",skip:"b"});D2.sign(1.45,2.2,1.5,2.95,{w:.2,deep:.03,ground:"1b1b1c",lines:[]});D2.plane(2.45,2.95,.1,2.5,.21,metal("5d5a54"));
    Q.sign(1.3,3.2,1.2,3,{w:-1.2,deep:.05,ground:"d9d3b2",draw:(c,w,h)=>{c.strokeStyle="#c98f86";c.lineWidth=3;for(let i=1;i<6;i++){c.beginPath();c.moveTo(0,h*i/6);c.lineTo(w,h*(i/6+.05));c.moveTo(w*i/6,0);c.lineTo(w*(i/6-.03),h);c.stroke();}}});
    // Harbour end: stone with two pairs of fins (2021-07-22); its foot is not seen in the photographs.
    const E=plan(98.5,70.9,98.5,51.9);E.zero=4.6;ashlar(E,0,E.L,.02,15.12,[]);top(E,-.1,E.L);fins(E,4.6);fins(E,15.9);lamps(E,[4.6,15.9],0,E.L);E.foot(.9);
  }

  // ---- Middle Road, seen from the north; this wall runs back .75 m over its length. ----
  {
    const F=plan(52.2,.75,0,0),L=F.L,X=x=>L-x,piers=[20.6,28.2,35.7,47];F.zero=X(20.6);
    const holes=[upper(F,X(27.2),X(21.6),[[1,"d9d6cf",block("#d9d6cf",[[.08,.15,.3,.7,"#d3a834"],[.45,.2,.45,.25,"#7b8891"],[.5,.6,.3,.2,"#a3553c"]])]]),upper(F,X(34.8),X(29.1),[[1,"cfd6d6"]]),upper(F,X(45.9),X(36.8),[[.14,null],[.86,"39423f"]]),
      shop(F,X(19.8),X(13.9),{text:"MICHAEL KORS",panes:3,sells:"jewels"}),shop(F,X(27.2),X(21.6),{}),shop(F,X(34.8),X(29.1),{goods:.3}),niche(F,X(45.9),X(36.8))];
    ashlar(F,0,X(NM),.02,15.12,holes);top(F,0,L+.1);fins(F,X(NM+.65),-.35);for(const x of piers)fins(F,X(x));lamps(F,[...piers,NM+.6].map(X),0,X(NM));
    poster(F,X(19.5),X(13.95),5.75,11.05,sale);canopy(F,X(50),X(13.3));mesh(F,X(NM),L+.28,MB,15.2,2);F.foot(.9);
    raised(F,X(9.3),X(3.7),12.65,14.75,[["SOGO",.5,.53,1.0,SIGN,{serif:true,weight:700,fit:.98}]]);
    for(const x of [13.2,20.6,28.2,35.7,46.4])F.box(X(x)-.16,X(x)+.16,2.9,3.4,0,.25,{...metal("3b3a37"),skip:"b",small:true});
  }

  // ==== The open corner at Middle Road: three storeys cut away on one square column (2023-01-11, 2023-03-04). ====
  {
    const lamp=(x,z,y,r=.09)=>{const [a,b]=B(x,z),F=front(a,b,a-1,b),p=F.P(0,0,0);pipe([[p[0],y+.04,p[2]],[p[0],y,p[2]]],r,{colour:"ffe2a8",kind:"lamp",sides:8,cap:true});};
    const ceiling={colour:"c9c3b7",dirt:.2,light:.75};
    // Two steps of moulding under the mesh, then the ceiling with its lamps.
    const N1=plan(NM,.16,0,0),W1=plan(0,0,0,WM);for(const F of [N1,W1]){const e=F===N1?[0,F.L+.2]:[-.2,F.L];F.box(...e,11.62,11.96,-.3,.2,metal("7a756b",{skip:"b"}));F.box(...e,11.2,11.62,-.3,.08,{colour:"a39c8e",kind:"stone",dirt:.3,skip:"b"});}
    const under=(F,v,d,o=ceiling)=>flat(F,0,F.L,v,-d,0,o);under(plan(NM,0,0,0),11.2,WM);
    for(let x=1.2;x<12;x+=1.9)lamp(x,.8,11.18);for(let z=2.6;z<10;z+=1.9)lamp(.8,z,11.18);for(const [x,z] of [[4,3.4],[7,3.2],[10,3]])for(const k of [0])deck([[x,z],[x+1.7,z],[x+1.7,z+.8],[x,z+.8]],11.17,"8c867a",{});
    // The café floor: glass round a cut corner, a dark room behind, and its edge in two steps.
    const g=[[12.4,1.9],[5,1.9],[3.2,2.7],[3.2,WM]],rim=[[12.4,.75],[3.3,.75],[2.5,1.35],[2.5,WM]];
    for(let i=0;i<3;i++){const F=wall(...g[i],...g[i+1]);F.plane(0,F.L,7.9,11.2,-2.4,{colour:"2a2622",kind:"room",light:.7});F.plane(0,F.L,8,11.2,0,{kind:"glass",colour:"20282a",dirt:-1});const n=Math.max(1,Math.round(F.L/2));for(let k=0;k<=n;k++)F.box(F.L*k/n-.03,F.L*k/n+.03,8,11.2,-.03,.03,metal("4b4c4a"));
      const R=wall(...rim[i],...rim[i+1]);R.box(-.05,R.L+.05,7.45,8.0,-1.2,.1,{colour:"8f887b",kind:"stone",dirt:.3,skip:"b"});R.box(0,R.L,7.0,7.45,-1.2,0,{colour:"9f978a",kind:"stone",dirt:.3,skip:"b"});}
    deck([[2.4,.7],[12.4,.7],[12.4,WM],[2.4,WM]],8.0,"6a655c");under(plan(12.4,.8,2.6,.8),7.0,9.2);for(let x=4;x<12;x+=2)for(const z of [2,4.6,7.2])lamp(x,z,6.98);
    // The column.
    const c=[[5.3,1.7],[3.65,1.7],[3.65,3.35],[5.3,3.35]];c.forEach((p,i)=>{const F=wall(...p,...c[(i+1)%4]);F.plane(0,F.L,.02,7,0,{colour:"aa9f8f",kind:"plaster",dirt:.2});for(const y of [2.6,5.1])F.plane(0,F.L,y-.03,y+.03,.006,{colour:"4d473f"});});for(const [x,z] of [[4.1,1.4],[4.9,1.4]])lamp(x,z,6.98,.12);
    // Ground, the stone returns, and the shops round it: tall pictures, two storeys of show windows, a dark band between.
    deck([[-.02,-.02],[12.4,.14],[12.4,WM],[0,WM]],.03,"8d8a83",{kind:"stone"});
    const e=plan(NM,.15,NM,5);e.zero=0;stone(e,0,1.8,.02,11.2);e.plane(1.8,e.L,7.5,11.2,0,{colour:"2a2622",kind:"room",light:.7});
    const tall=(x,w,h)=>{x.fillStyle="#121214";x.fillRect(-2,-2,w+4,h+4);x.fillStyle="#8f2a26";x.beginPath();x.moveTo(w*.42,h*.2);x.quadraticCurveTo(w*.75,h*.22,w*.68,h*.36);x.quadraticCurveTo(w*.86,h*.5,w*.8,h*.62);x.quadraticCurveTo(w*.5,h*.58,w*.3,h*.63);x.quadraticCurveTo(w*.4,h*.4,w*.42,h*.2);x.fill();
      const g=x.createLinearGradient(0,h*.68,0,h);g.addColorStop(0,"#5f7f96");g.addColorStop(1,"#22303a");x.fillStyle=g;x.fillRect(0,h*.68,w,h*.32);x.fillStyle="#d9dee0";x.beginPath();x.moveTo(w*.05,h*.92);x.lineTo(w*.7,h*.78);x.lineTo(w*.98,h*.8);x.lineTo(w*.8,h*.98);x.fill();};
    // Two storeys of shop round the hall: lit windows, a grey band, then glass or pictures behind glass.
    const show=(F,u0,u1,text,o={},over)=>{F.plane(u0,u1,.02,7,0,{colour:"4a4741",kind:"metal",dirt:.2});F.box(u0,u1,3.45,4.35,0,.22,metal("6f6b62",{skip:"b"}));F.box(u0,u1,3.85,3.9,.22,.23,metal("45423c"));F.plane(u0+.05,u1-.05,.12,3.4,.02,{kind:"jewels",colour:"e0c594",dirt:.8,light:1.1,uv:[[u0,0],[u1,0],[u1,3.3],[u0,3.3]],...o});
      const n=Math.round((u1-u0)/1.3);for(let i=0;i<=n;i++){const u=u0+.05+(u1-u0-.1)*i/n;F.box(u-.035,u+.035,.02,3.45,.02,.09,metal("26231f"));F.box(u-.03,u+.03,4.35,7,.02,.09,metal("26231f"));}
      if(over)F.sign(u0+.05,u1-.05,4.45,6.85,{w:.03,deep:.01,ground:"1b2523",glow:.14,draw:over});else F.plane(u0,u1,4.35,7,.02,{kind:"room",colour:"8d7a58",light:.9});
      F.sign(u0+.3,Math.min(u1-.2,u0+2.6),3.52,3.82,{w:.23,deep:.02,ground:"5a564e",glow:.5,lines:[[text,.5,.52,.72,"#f0ece2",{latin:true,weight:600,fit:.9}]]});};
    // Pictures behind the glass: only their light and dark, no faces.
    const frieze=(x,w,h)=>{const g=x.createLinearGradient(0,0,w,0);g.addColorStop(0,"#39453f");g.addColorStop(.45,"#6d7d72");g.addColorStop(1,"#1d2725");x.fillStyle=g;x.fillRect(-2,-2,w+4,h+4);x.fillStyle="#111614";x.fillRect(w*.1,h*.04,w*.17,h*.92);for(const [a,b,c] of [[.38,.5,.09],[.70,.42,.12]]){x.beginPath();x.ellipse(w*a,h*1.05,w*c,h*b*1.3,0,0,7);x.fill();}x.fillStyle="#9aa79c";x.fillRect(w*.13,h*.45,w*.09,h*.22);for(const u of [.09,.28,.57]){x.fillStyle="#0c0f0e";x.fillRect(w*u,0,w*.008,h);}};
    const a=plan(NM,1.9,8.9,3.8);a.plane(0,a.L,.02,7,0,{colour:"24211f",kind:"metal"});a.sign(.12,1.62,1.1,6.25,{w:.05,deep:.05,ground:"121214",glow:.12,draw:tall});a.sign(.12,1.62,6.4,6.8,{w:.05,deep:.03,ground:"24211f",glow:.4,lines:[["MICHAEL KORS",.5,.5,.5,"#f0ece2",{latin:true,weight:600,fit:.9}]]});
    show(a,1.72,a.L,"MICHAEL KORS");const b=plan(8.9,3.8,7.6,WM);show(b,0,b.L*.55,"FURLA",{kind:"wear"},frieze);show(b,b.L*.55,b.L,"LONGCHAMP",{},frieze);
    // Escalators up to the store along the south side: a stone string, glass sides, dark steps.
    const S=plan(7.6,WM,0,WM);S.plane(0,S.L,.02,11.2,0,{colour:"2b2927",kind:"metal",dirt:.2});S.sign(.6,4.6,4.4,6.8,{w:.02,deep:.06,ground:"2b3a38",glow:.12,...block("#2b3a38",[[.05,.15,.2,.7,"#121414"],[.35,.1,.28,.8,"#4e6460"],[.7,.25,.22,.55,"#8b9a94"]])});
    for(const w of [.25,1.5]){S.slope(3.3,7.3,0,0,0,0,{colour:"2b2927"});const q=[[2.6,.03],[6.9,3.4],[6.9,3.75],[2.6,.38]];S.slab(q,w,w+.14,{colour:"b1a797",kind:"stone"});S.slab([[2.6,.38],[6.9,3.75],[6.9,4.6],[2.6,1.25]],w+.05,w+.08,{kind:"glass",colour:"33403e",dirt:.3});S.pipe([[2.4,1.2,w+.07],[6.9,4.65,w+.07]],.05,{colour:"161616"});}
    for(let i=0;i<14;i++)S.box(2.7+i*.3,3+i*.3,.03+i*.235,.27+i*.235,.4,1.5,{colour:"3c3c3b",kind:"metal",skip:"br"});
    // The narrow notice on the pier: its letters lie on their side and read downwards.
    const V=plan(1.15,WM,.05,WM);V.zero=0;stone(V,0,V.L,.02,11.2,.02);V.sign(.05,V.L-.05,3.7,11.05,{w:.03,deep:.08,ground:"a81c36",glow:.15,draw:(x,w,h)=>{const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,"#b01f33");g.addColorStop(1,"#c2203f");x.fillStyle=g;x.fillRect(-2,-2,w+4,h+4);letter(x,w,h,["SOGO TST",.5,.05,.02,INK,{latin:true}]);x.translate(w/2,h*.54);x.rotate(Math.PI/2);x.fillStyle="#fff";x.font=`800 ${w*.62}px "Helvetica Neue",Arial,sans-serif`;const t="CLOSING SUPER SALE",k=Math.min(1,h*.84/x.measureText(t).width);x.scale(k,1);x.fillText(t,0,0);}});
    V.sign(.15,V.L-.15,1.6,3.4,{w:.03,deep:.06,ground:"e8b820",glow:.12,lines:[["EVERYTHING",.5,.3,.09,"#8a2a18",{latin:true}],["MUST GO!",.5,.5,.16,"#8a2a18",{latin:true}]]});
  }
  if(parts<2){deck([[.3,.3],[52.2,1],[52.2,51.9],[.3,51.9]],15.55,"9a958a");deck([[.3,51.9],[98.2,51.9],[98.2,70.6],[.3,70.6]],15.55,"9a958a");}
}};})();
