// 灣仔北海濱：添馬至會展的海堤，會展以東內灣的木扶手玻璃欄和木板路，海濱長椅，新渡輪臨時碼頭旁的有蓋通道，龍和道、博覽道東和鴻興道的路燈。
// 海堤線、有蓋通道輪廓和長椅位置取自 OpenStreetMap（© OpenStreetMap contributors，ODbL）；木板路闊度、燈柱按 2022-10-13、2023-01-14、2026-01-30 的照片
// （studio/districts/wan-chai.md）。推斷：添馬至會展一段欄杆的款式、燈柱的間距、有蓋通道的柱距。
(window.HK_STREET_FRONTS??={})["wan-chai"]=(()=>{
const SHORE=(window.HK_GROUND_DATA?.["wan-chai"].coast[0]??[]).map(([x,z])=>[x/10,z/10]);   // from east to west, the land on its left
// Posts and flooring take their sizes from the photographs; what is inferred is said above.
const reach=(from,to,low=-335)=>{const out=[];for(const p of SHORE){if(p[0]<=from&&p[0]>=to&&p[1]>low)out.push(p);else if(out.length)break;}return out;};
const BENCH=[212.7,-228.6,222.4,-229.3,250.3,-233.1,252.5,-233.7,254.6,-233.8,303.3,-239.8,305.4,-239.5,307.5,-240.3,364.2,-248.4,376.6,-250.2,383.6,-251,391.2,-252.1,406.5,-254,195.8,-226.7,199.8,-226.1,204.6,-225.8].reduce((o,v,i,l)=>i%2?[...o,[l[i-1],v]]:o,[]);
const COVERED=[[136.2,-292.8],[133.6,-317],[132.5,-330],[134.2,-337],[146.2,-375]];
// Lamps on the middle strips: [where, which way the road runs, arms].
const LAMPS=[[[-410,-160],[-205,-153.5]],[[-395,-139.5],[-205,-135]],[[121,-300],[122,-222]],[[160,-137],[240,-123.5]],[[262,-127],[345,-131]]];
// Trees of the podium garden west of the Convention Plaza, 3.6 m above the street (crowns in the picture of 2025-04-15).
const GARDEN=[[-156.8,-14.2,5.6],[-204.2,-37.8,5.6],[-216.2,-4.2,5.6],[-185.8,-44.2,5.6],[-173.8,-21.8,5.6],[-169.8,-56.2,5.6],[-167.8,-42.2,5.6],[-122.2,17.2,5.6],[-203.2,-3.8,5.1],[-210.8,-26.8,5.1],[-184.2,-56.8,5.1],[-195.8,-50.8,4.5],[-163.2,-25.8,4.0],[-193.8,-33.8,4.0],[-168.8,-11.2,4.0],[-126.8,-2.2,3.4],[-203.2,-13.8,3.4],[-217.8,-15.8,3.4],[-213.2,6.2,3.4],[-144.8,-14.8,2.8],[-177.2,-38.8,2.8],[-122.8,-54.8,2.8],[-129.2,6.2,2.8],[-180.2,-14.2,2.8],[-160.2,-59.8,2.8],[-185.8,-34.2,2.8],[-213.8,-35.2,2.2],[-133.8,-2.2,2.2],[-211.2,-14.2,2.2],[-179.8,-28.8,2.2],[-163.3,-45.9,2.6],[-154.3,-46.0,2.6],[-150.0,-49.0,2.6],[-159.4,-48.9,2.6]];
// The middle of Gloucester Road: a low concrete wall on both sides of a hedge, palms between (2022-12-13, 2024-04-04).
const MEDIAN=[[-120,172],[-33,169.5],[24,163.5],[100,155.5],[200,145.5],[288,137],[360,127],[400,116]];
const HEDGE=MEDIAN.slice(1).flatMap((q,i)=>{const p=MEDIAN[i],l=Math.hypot(q[0]-p[0],q[1]-p[1]),n=Math.round(l/2.3);return Array.from({length:n},(_,k)=>[p[0]+(q[0]-p[0])*k/n,.3,p[1]+(q[1]-p[1])*k/n,2.7,1.15,0]);});
// Dark cabins on the promenade of the inlet: [one end, other end, depth], outlines from the map, height from 2022-10-13.
const CABINS=[[[212.3,-222.6],[217.4,-223.2],4.8],[[221.5,-223.3],[233.8,-224.8],3.7],[[237,-226.1],[242.6,-226.8],3.1],[[211.7,-215.3],[221.5,-216.6],3.4],[[245.3,-221.2],[251.2,-221.8],3],[[289.2,-230.3],[298.8,-231.7],4.2]];
const LOW=(window.HK_STREET_SHRUBS?.["wan-chai"]??[]).map(([x,z,w,h])=>[x/10,0,z/10,w/10,h/10,0]),SIDES=Object.values(window.HK_WC_SIDES??{});
return {origin:[0,0],along:[1,0],cuts:SIDES.flatMap(s=>s.cuts??[]),shrubs:[...GARDEN.map(([x,z,r])=>[x,3.6,z,r,0,3]),...HEDGE,...LOW,...SIDES.flatMap(s=>s.shrubs??[])],make(kit){
  const {front,street,pipe}=kit;for(const side of SIDES)side.make(kit);
  const at=(p,q,o)=>front(p[0],-p[1],q[0],-q[1],o),far=(p,q)=>Math.hypot(q[0]-p[0],q[1]-p[1]),along=(line,f)=>line.slice(1).forEach((q,i)=>{if(far(line[i],q)>.3)f(at(line[i],q),far(line[i],q),line[i],q);});
  const STEEL="9a9d9c",TIMBER="b5875c",BRONZE="5d5a50";
  // The stone along the edge of the wall, and what keeps people from it.
  const coping=line=>along(line,(F,L)=>F.box(0,L,0,.12,-.5,.1,{colour:"8d8a80",kind:"stone",skip:"u",dirt:.8}));
  const steel=line=>along(line,(F,L)=>{const n=Math.max(1,Math.round(L/2)),o={colour:STEEL,kind:"metal",dirt:.3,small:true};
    for(let k=0;k<n;k++)F.box(k*L/n-.03,k*L/n+.03,.1,1.12,-.75,-.69,{...o,skip:"u"});for(const y of [.35,.6,.85,1.1])F.box(0,L,y-.02,y+.02+(y>1?.03:0),-.75,-.69,{...o,skip:"lr"});});
  const timber=line=>along(line,(F,L)=>{const n=Math.max(1,Math.round(L/2.4));
    F.box(0,L,0,.05,-1.9,-.3,{colour:"6b5646",kind:"slats",skip:"u",dirt:.5});
    for(let k=0;k<n;k++)F.box(k*L/n-.06,k*L/n+.06,.05,1.05,-.42,-.34,{colour:BRONZE,kind:"metal",skip:"u",small:true});
    F.plane(0,L,.14,.98,-.38,{kind:"glass",colour:"7f9a94",dirt:-.6});F.box(0,L,1.04,1.13,-.52,-.24,{colour:TIMBER,kind:"paint",skip:"lr",dirt:.35});});
  const west=reach(-116,-724),inlet=reach(317,143.9,-264),east=reach(490,356);
  for(const line of [west,inlet,east])coping(line);steel(west);steel(east);timber(inlet);
  // Benches of one balk of timber on two dark legs (2022-10-13).
  for(const [x,z] of BENCH){const F=at([x-.95,z+.12],[x+.95,z-.12]);F.box(0,1.9,.34,.5,-.17,.17,{colour:"c08f5b",kind:"paint",skip:"u",dirt:.3});for(const u of [.25,1.65])F.box(u-.05,u+.05,0,.36,-.1,.1,{colour:"34332f",kind:"metal",small:true,skip:"u"});}
  for(const [x,z] of [[207.8,-219.8],[228,-220.5]]){const F=at([x-.15,z+.15],[x+.15,z+.15]);F.box(0,.3,0,6.2,-.3,0,{colour:"26282a",kind:"metal",skip:"u"});F.box(.04,.26,5,6,-.02,.01,{colour:"d8d6cc",kind:"paint",small:true});}   // square dark lamp columns
  for(const [p,q,w] of CABINS){const F=at(p,q),L=far(p,q);F.box(0,L,0,2.9,-w/2,w/2,{colour:"303336",kind:"metal",dirt:.4});}
  for(const k of [-1.45,1.45])along(MEDIAN,(F,L)=>F.box(0,L,0,.75,k-.12,k+.12,{colour:"a7a49b",kind:"stone",skip:"u",dirt:.9}));
  // The covered way to the ferries: a low vault, white outside, on two rows of pale posts (2022-10-13).
  along(COVERED,(F,L)=>{const R=4.05,arc=Array.from({length:9},(_,i)=>{const a=Math.PI*(i/8);return [3.15+1.5*Math.sin(a),-R*Math.cos(a)];});
    for(let i=1;i<9;i++){const [v0,w0]=arc[i-1],[v1,w1]=arc[i];F.slope(0,L,Math.min(v0,v1),v0<v1?w0:w1,Math.max(v0,v1),v0<v1?w1:w0,{colour:"d9dad5",kind:"metal",dirt:.4});}
    const n=Math.max(1,Math.round(L/5));for(let k=0;k<=n;k++)for(const w of [-3.5,3.5])F.box(Math.min(L-.2,k*L/n),Math.min(L,k*L/n+.2),0,3.5,w-.1,w+.1,{colour:"c9ccca",kind:"paint",skip:"ut",dirt:.4});});
  // From the footbridge of Shui On Centre down into the garden.
  {const F=at([-139.6,14.1],[-135.1,14.1]);for(let k=0;k<15;k++)F.box(k*.3,k*.3+.3,3.6,6.1-(k+1)*.167,-1.6,1.6,{colour:"a8a295",kind:"stone",skip:"u",dirt:.5,small:true});for(const w of [-1.6,1.6])pipe([[-139.6,7.1,14.1+w],[-135.1,4.6,14.1+w]],.03,{colour:STEEL,kind:"metal",sides:5});}
  // The foot of the ramp from Fenwick Pier Street, solid until the footbridge takes over (the foot of the ramp: fall inferred).
  {let run=0;const line=[[-244.3,-41.2],[-244.8,-39.7],[-245.7,-38.3],[-246.6,-37.4],[-247.6,-36.6],[-249.0,-36.6],[-250.2,-36.5],[-251.7,-36.7],[-252.7,-37.2]];along(line,(F,L)=>{for(let u=0;u<L;u+=.5)F.box(u,Math.min(L,u+.5),0,.05+(run+u)*0.1055,-1.5,1.5,{colour:"a5a49d",kind:"stone",skip:"u",dirt:.5,small:true});run+=L;});}
  // The floating pier of the cross-harbour ferries and its two gangways: a pontoon under a flat white roof (2025-04-15; heights inferred).
  {const a=[152.4,-321.2],b=[161.7,-355],L=far(a,b),F=at(a,b),W=14.6;for(const k of [1,-1]){const t=[(b[0]-a[0])/L,(b[1]-a[1])/L],n=[-t[1]*k,t[0]*k];if(n[0]<0)continue;const P=(u,w)=>[a[0]+t[0]*u+n[0]*w,a[1]+t[1]*u+n[1]*w],c=(u0,u1,w0,w1,y0,y1,o)=>{const G=at(P(u0,(w0+w1)/2),P(u1,(w0+w1)/2));G.box(0,u1-u0,y0,y1,-(w1-w0)/2,(w1-w0)/2,o);};
      c(0,L,0,W,0,.9,{colour:"6d7375",kind:"metal",skip:"u",dirt:.7});c(.6,L-.6,.5,W-.5,4.3,4.6,{colour:"e2e3df",kind:"paint",dirt:.35});
      for(let u=1.2;u<L;u+=(L-2.4)/6-.001)for(const w of [1,W-1])c(u-.12,u+.12,w-.12,w+.12,.9,4.3,{colour:"c9ccca",kind:"paint",skip:"ut",small:true});}
    for(const [p,q] of [[[143,-352],[153.5,-349]],[[137.4,-335],[150,-330.5]]]){const G=at(p,q),l=far(p,q);G.box(0,l,.5,.75,-1.1,1.1,{colour:"8c9091",kind:"metal",dirt:.5});for(const w of [-1.05,1.05])G.box(0,l,1.5,1.6,w-.04,w+.04,{colour:STEEL,kind:"metal",small:true});}}
  // Lamps with two arms on the middle strips (2026-01-30).
  for(const [p,q] of LAMPS){const L=far(p,q),n=Math.round(L/30),tx=(q[0]-p[0])/L,tz=(q[1]-p[1])/L;for(let k=0;k<=n;k++){const x=p[0]+(q[0]-p[0])*k/n,z=p[1]+(q[1]-p[1])*k/n,o={colour:"8b8f90",kind:"metal",sides:6,dirt:.3};
    pipe([[x,0,z],[x,9.6,z]],.09,o);for(const s of [1,-1]){const a=[x-tz*s*2,z+tx*s*2];pipe([[x,9.4,z],[a[0],9.9,a[1]]],.045,o);const F=at([a[0]-tx*.16-tz*s*.3,a[1]-tz*.16+tx*s*.3],[a[0]+tx*.16-tz*s*.3,a[1]+tz*.16+tx*s*.3]);F.box(0,.32,9.84,9.94,-.35,.35,{colour:"4d5052",kind:"metal",small:true});}}}
}};
})();
