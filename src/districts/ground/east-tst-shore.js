// 尖沙咀東部海濱花園：海堤邊石、鋪地、橫帶、欄杆、燈柱、海底隧道通風樓的平台，以及紅磡貨運碼頭。
// 海堤線取自 OpenStreetMap（© OpenStreetMap contributors，ODbL）；鋪地、橫帶和欄杆離水邊的距離讀自 2025-02-17 衛星圖；
// 石塊的顏色、斜柱欄杆和圓柱燈按 2020-03-09、2023-03-04、2026-07-01 的照片（studio/districts/east-tst.md）。推斷：燈柱的間距、欄杆橫線的數目。
(window.HK_STREET_FRONTS??={})["east-tst"]=(()=>{
const C=(window.HK_GROUND_DATA?.["east-tst"].coast[0]??[]).map(([x,z])=>[x/10,z/10]),from=C.findIndex(p=>p[0]>-322&&p[1]>337),to=C.findIndex(p=>p[0]>86&&p[0]<88);
const WALK=C.slice(from,to+1),PIER=C.slice(C.findIndex(p=>p[0]>295&&p[0]<298&&p[1]<-100),C.findLastIndex(p=>p[0]>343&&p[0]<346)+1),far=(p,q)=>Math.hypot(q[0]-p[0],q[1]-p[1]);
const SIDES=Object.values(window.HK_EAST_SIDES??{});
return {origin:[0,0],along:[1,0],cuts:SIDES.flatMap(s=>s.cuts??[]),shrubs:SIDES.flatMap(s=>s.shrubs??[]),make(kit){
  const {front,street}=kit;for(const s of SIDES)s.make(kit);
  // Salisbury Road from the two walls of the underpass to the coaches by the promenade is asphalt all over; the map leaves pieces open (2023-03-04, 2025-02-17).
  [[[-334.5,-285.5],[-303.8,-259.1],[-317,-251],[-334.5,-268]],[[-334.5,-285.5],[-331,-292],[-299,-264.6],[-303.8,-259.1],[-327,-278.8]],[[-303.8,-259.1],[-299,-264.6],[-250,-221],[-254,-215.7],[-270,-229.5]],[[-331,-299.3],[-321.4,-300.7],[-312.9,-293.6],[-294.3,-275],[-300,-274]],[[-300,-274],[-294.3,-275],[-264.3,-247.9],[-276.7,-255]],[[-276.7,-255],[-264.3,-247.9],[-254.3,-238.9],[-237.9,-220],[-245,-222]],[[-331,-299.3],[-322,-292],[-315,-278.7],[-328,-289.5]],[[-322,-292],[-300,-274],[-299,-264.6],[-315,-278.7]]].forEach((q,i)=>street.area(q,"54504a",{kind:"paint",dirt:.2,y:.008}));
  // Lane lines of Salisbury Road between the top of the underpass and the road beyond (2023-03-04, 2025-02-17).
  const W="d9d7cf",Y="c9a63c",lane=(pts,c,w,off=0)=>pts.slice(1).forEach((q,i)=>{const p=pts[i],l=Math.hypot(q[0]-p[0],q[1]-p[1]),n=[-(q[1]-p[1])/l*off,(q[0]-p[0])/l*off];street.line(p[0]+n[0],-(p[1]+n[1]),q[0]+n[0],-(q[1]+n[1]),c,w);}),
    two=(pts,c)=>{for(const k of [-.16,.16])lane(pts,c,.13,k);},broken=([a,b],[c,d],n)=>{for(let i=0;i<n;i++){const u=i/n,v=u+.35/n;street.line(a+(c-a)*u,-(b+(d-b)*u),a+(c-a)*v,-(b+(d-b)*v),W,.12);}};
  // Double white lines in the middle of both carriageways, a whole line along the wall, broken ones between the lanes.
  two([[-333,288.5],[-325.5,282.1],[-316.5,274.6],[-306.5,265.7],[-277,239.6]],W);two([[-331,277.2],[-323.8,271],[-312.4,261.1],[-291.9,243.4]],W);lane([[-324.4,284.9],[-310.5,273],[-290,254.5]],W,.14);
  broken([-330,281.8],[-262,222.2],15);broken([-334,272.5],[-296,239],9);broken([-322,289],[-263,238.3],12);two([[-320,294.5],[-311.7,287.6],[-263,245.8]],Y);
  // Between the two northern lanes a band of short bars (2023-03-04).
  {const a=[-331,272.9],b=[-298.3,244.5];for(const k of [-.55,.55])lane([a,b],W,.13,k);for(let i=1;i<14;i++){const t=i/14,x=a[0]+(b[0]-a[0])*t,z=a[1]+(b[1]-a[1])*t;street.line(x-.5,-(z-.1),x+.5,-(z+.1),W,.5);}}
  const at=(p,q)=>front(p[0],-p[1],q[0],-q[1]),along=(line,f)=>{let s=0;line.slice(1).forEach((q,i)=>{const p=line[i],l=far(p,q);if(l>.2)f(at(p,q),l,s,p,q);s+=l;});};
  // A line k metres inland of the sea wall (the land lies on its left).
  const inland=(line,k)=>line.map((p,i)=>{const a=line[Math.max(0,i-1)],b=line[Math.min(line.length-1,i+1)],l=far(a,b)||1;return [p[0]+(b[1]-a[1])/l*k,p[1]-(b[0]-a[0])/l*k];});
  const quad=(a,b,c,d,colour,o)=>street.area([a,b,c,d].map(([x,z])=>[x,-z]),colour,o);
  const EDGE=2.6,WIDE=9.4,GREYS=["a7a59d","9f9c93","adaba4","a19c91"];
  {const a=inland(WALK,.5),b=inland(WALK,EDGE),c=inland(WALK,WIDE);for(let i=1;i<WALK.length;i++){quad(a[i-1],a[i],b[i],b[i-1],"8f8b81",{kind:"pebble",dirt:.6,y:.02});const n=Math.max(1,Math.round(far(b[i-1],b[i])/12)),m=(p,q,t)=>[p[0]+(q[0]-p[0])*t,p[1]+(q[1]-p[1])*t];
    for(let k=0;k<n;k++)quad(m(b[i-1],b[i],k/n),m(b[i-1],b[i],(k+1)/n),m(c[i-1],c[i],(k+1)/n),m(c[i-1],c[i],k/n),GREYS[(i+k)%4],{kind:"pavers",dirt:.35,y:.02});}}
  along(WALK,(F,L)=>{F.box(0,L,0,.16,-.5,.1,{colour:"97938a",kind:"stone",skip:"u",dirt:.9});F.box(0,L,0,.14,-EDGE-.3,-EDGE,{colour:"aaa79f",kind:"stone",skip:"u",dirt:.5});});
  // Brown bands across the walk, 2.2 m wide and about 13 m apart, and a dark strip along its back.
  let next=6;along(WALK,(F,L,s)=>{F.box(0,L,.021,.034,-WIDE-.35,-WIDE,{colour:"6e6a63",kind:"stone",skip:"bulr"});for(;next<s+L;next+=13.2){const u=next-s;if(u>1.2&&u<L-1.2)F.box(u-1.1,u+1.1,.022,.036,-EDGE-5.6,-EDGE-.35,{colour:"7d6a60",kind:"pavers",skip:"bulr",dirt:.4});}});
  // The railing: flat posts that lean, a round rail and five thin lines between them (2023-03-04, 2026-07-01).
  along(inland(WALK,EDGE+.05),(F,L)=>{const o={colour:"a8a9a6",kind:"metal",dirt:.25,small:true},n=Math.max(1,Math.round(L/1.75));
    for(let k=0;k<n;k++){const u=k*L/n;if(u+.5<L)F.slab([[u+.34,.14],[u+.48,.14],[u+.14,1.12],[u,1.12]],-.02,.02,o);}
    for(const y of [.3,.46,.62,.78,.94])F.box(0,L,y-.008,y+.008,-.01,.01,{...o,skip:"lrbu"});F.box(0,L,1.1,1.17,-.045,.045,{...o,skip:"lr"});});
  // Round dark lamp columns with a lit head.
  let lamp=14;along(inland(WALK,WIDE-.9),(F,L,s)=>{for(;lamp<s+L;lamp+=26){const u=lamp-s;F.pipe([[u,0,0],[u,4.1,0]],.11,{colour:"55585a",kind:"metal",sides:10,cap:true});F.pipe([[u,4.1,0],[u,4.75,0]],.09,{colour:"d8d8d0",kind:"lamp",sides:10,cap:true});F.pipe([[u,4.75,0],[u,4.9,0]],.12,{colour:"3f4244",kind:"metal",sides:10,cap:true});}});
  // ---- The public landing beside the Avenue of Stars (2023-03-04; OpenStreetMap; 2025-02-17). In reality the water lies about 3 m below the quay;
  // It stands at the edge of the promenade as the landmark `avenue` draws it, about 5 m east of the picture from above. The water of the map lies .25 m below the quay, so the treads keep their place, width and yellow edges, but hardly fall.
  {const A=[-333.6,382.2],B=[-329.85,371.5],turned=at(A,B),L=turned.L,F={box:(a,b,...r)=>turned.box(L-b,L-a,...r),slab:(r,...o)=>turned.slab(r.map(([u,v])=>[L-u,v]).reverse(),...o),pipe:(r,...o)=>turned.pipe(r.map(([u,...v])=>[L-u,...v]),...o)},STEP={colour:"8b8a82",kind:"stone",dirt:.7},N=26;
    for(let i=0;i<N;i++){const flat=i>=17&&i<21,y=Math.max(.02,.3-.0115*(i>=21?i-3:Math.min(i,17)));if(flat&&i>17)continue;const u=i*L/N,v=(flat?21:i+1)*L/N;F.box(u,v,0,y,.15,2.55,{...STEP,skip:"u"});F.box(v-.12,v,y,y+.006,.15,2.55,{colour:i<17?"d2a02c":"c9c6ba",kind:"paint",dirt:.35,skip:"ub"});
      // The fall is too small to throw a shadow of its own: the foot of every riser is dark, as in the photograph.
      if(i<N-1)F.box(v,v+(flat?.05:.1),y-.02,y-.0035,.15,2.55,{colour:"3f3e3a",kind:"paint",dirt:.4,skip:"ub"});F.box(u,v,y,y+.05,2.5,2.55,{colour:"77756e",kind:"stone",dirt:.7,skip:"u"});}
    F.box(-.4,L+.4,0,.42,-.2,.15,{colour:"b6b2a6",kind:"stone",dirt:.9,skip:"u"});F.box(-.3,L+.3,0,.34,2.55,2.9,{colour:"2e2f2e",kind:"rubber",dirt:.4,skip:"u"});for(let u=.3;u<L;u+=1.5)F.pipe([[u,0,2.98],[u,.75,2.98]],.13,{colour:"3a3835",kind:"rubber",sides:8,cap:true});
    const o={colour:"a9aaa8",kind:"metal",dirt:.2,small:true};for(const u of [0,L-.1])F.box(u,u+.1,.4,1.47,-.09,.01,{...o,skip:"u"});   // the rails end on an upright post at both ends
    for(let k=1;k<7;k++){const u=-.3+(L-.12)*k/7;F.slab([[u+.3,.4],[u+.42,.4],[u+.12,1.42],[u,1.42]],-.05,-.01,o);}for(const y of [.58,.74,.9,1.06,1.22])F.box(.05,L-.05,y-.009,y+.009,-.04,-.022,{...o,skip:"u"});F.box(.02,L-.02,1.405,1.475,-.08,0,{...o,skip:""});
    for(const u of [1.2,L-1.4])F.pipe([[u,.3,2.72],[u,.62,2.72]],.14,{colour:"4a4b4b",kind:"metal",sides:10,cap:true});}
  // Two corners between the promenade and the paving, closed with the same pale slabs.
  for(const r of [[[-334,322],[-326,329],[-333,346],[-341,334]],[[-361,388],[-352,386],[-350,401],[-360,404]]])street.tilt(r.map(([x,z])=>[x,-z,.012]),{colour:"b4b1a8",kind:"stone",dirt:.4});
  // ---- The cafe with the long white roof on its terrace, and the low house of the lavatories behind it (2023-03-04, 2025-02-17). Heights are inferred.
  {const ring=(r,y0,y1,w,o,shut=true)=>r.forEach((p,i)=>{const F=at(r[(i+1)%r.length],p);F.box(0,F.L,y0,y1,-w,0,{...o,skip:shut?"b":""});}),flat=(r,y,o)=>{street.tilt(r.map(([x,z])=>[x,-z,y]),o,[0,1,0]);},
      T=[[-353,381],[-338.6,334.5],[-351.6,331],[-366,376.6]],H=[[-355.6,375],[-343.6,339],[-350.2,337.2],[-362.4,373]],R=[[-354.7,377.6],[-341.3,336.6],[-351,334],[-363.9,374.9]],V=[[-362.6,375.6],[-361.9,352],[-369.8,351.4],[-370.5,375]];
    ring(T,0,1.15,.3,{colour:"b9b5a9",kind:"stone",dirt:.5});flat(T,1.15,{colour:"a7a196",kind:"pavers",dirt:.4});
    for(const [i,a,b] of [[0,0,.17],[0,.25,.7],[0,.78,1],[1,0,1],[3,0,1]]){const p=T[i],q=T[(i+1)%4],m=t=>[p[0]+(q[0]-p[0])*t,p[1]+(q[1]-p[1])*t],F=at(m(b),m(a));F.box(0,F.L,1.25,2.2,-.2,-.17,{colour:"9fb9b6",kind:"glass",skip:""});F.box(0,F.L,2.2,2.25,-.22,-.15,{colour:"b5b8b7",kind:"metal",skip:""});}
    for(const t of [.21,.74]){const p=T[0],q=T[1],c=[p[0]+(q[0]-p[0])*t,p[1]+(q[1]-p[1])*t],d=[(q[0]-p[0])/48.7*1.7,(q[1]-p[1])/48.7*1.7],F=at([c[0]+d[0],c[1]+d[1]],[c[0]-d[0],c[1]-d[1]]);for(let k=0;k<7;k++)F.box(0,F.L,0,1.13-k*.165,0,.35*(k+1),{colour:k%2?"b1ada1":"a8a498",kind:"stone",dirt:.5});}
    H.forEach((p,i)=>{const F=at(H[(i+1)%4],p),n=Math.max(1,Math.round(F.L/2.4));F.box(0,F.L,1.15,4.6,-.1,0,{colour:"5f7476",kind:"glass"});for(let k=0;k<=n;k++){const u=Math.min(F.L-.05,Math.max(.05,k*F.L/n));F.box(u-.05,u+.05,1.15,4.6,0,.08,{colour:"d8d8d3",kind:"metal"});}F.box(0,F.L,4.5,5.5,-.1,.1,{colour:"d9d8d2",kind:"metal",dirt:.3});});
    ring(R,5.5,5.95,.3,{colour:"dcdbd5",kind:"metal",dirt:.35});flat(R,5.95,{colour:"cfcfc9",kind:"metal",dirt:.45});street.tilt(R.map(([x,z])=>[x,-z,5.5]),{colour:"c4c4be",kind:"metal"},[0,-1,0]);
    {const F=at(R[1],R[0]);for(let u=3;u<F.L;u+=3.6)F.box(u,u+.12,5.95,6.07,-9.2,-.2,{colour:"b9bab5",kind:"metal"});for(let u=1;u<F.L;u+=6)F.pipe([[u,1.15,-.5],[u,5.5,-.5]],.09,{colour:"d3d3ce",kind:"metal",sides:8});F.sign(F.L-14.5,F.L-6.5,5.98,6.95,{w:-.25,deep:.06,ground:null,lines:[["STARBUCKS",.5,.5,.9,"#f1f0ea",{latin:true,weight:700}]]});}
    ring(V,0,3.5,.3,{colour:"b3ada0",kind:"stone",dirt:.6});flat(V,3.3,{colour:"8f8d86",kind:"stone",dirt:.7});ring([[-363.8,372],[-363.3,358],[-368,357.6],[-368.6,371.6]],3.3,4.4,.2,{colour:"9a9b98",kind:"metal",dirt:.5});}
  // The freight pier: bare concrete with an upstand of stone along its edges.
  along(PIER,(F,L)=>F.box(0,L,0,.3,-.55,.05,{colour:"8f887c",kind:"stone",skip:"u",dirt:1}));
}};
})();
