// 平台花園：會展廣場西面高出街面 3.3 至 3.6 米的花園，下面是停車場。
// 範圍取自 OpenStreetMap 754002042（© OpenStreetMap contributors，ODbL），高度取自地政總署三維地形模型（圖幅 11-SW-9D，兩者的邊線吻合）；小路、草地和樹冠由 2022-05-04、2025-04-15 的衛星圖讀出，
// 東半在樓影裏，小路按 OpenStreetMap 558229536、364059621、558229540 畫；南、北兩道落街的梯級見 563873355、558229539，南面的在 2022-05-04 的衛星圖上也看得到。
// 推斷：全部做成一樣高（西面實際低約 0.2 米）、擋土牆的材料和欄牆的高度、影內小路的闊度、兩個停車場口的大小（位置見 754002046、754002045）。水池只見於官方模型，衛星圖上是樹，所以沒有做。
(window.HK_WC_SIDES??={}).garden=(()=>{
const Y=3.55,TREES=[[-156.8,-14.2,5.6],[-204.2,-37.8,5.6],[-216.2,-4.2,5.6],[-185.8,-44.2,5.6],[-173.8,-21.8,5.6],[-169.8,-56.2,5.6],[-167.8,-42.2,5.6],[-122.2,17.2,5.6],[-203.2,-3.8,5.1],[-210.8,-26.8,5.1],[-184.2,-56.8,5.1],[-195.8,-50.8,4.5],[-163.2,-25.8,4.0],[-193.8,-33.8,4.0],[-168.8,-11.2,4.0],[-126.8,-2.2,3.4],[-203.2,-13.8,3.4],[-217.8,-15.8,3.4],[-213.2,6.2,3.4],[-144.8,-14.8,2.8],[-177.2,-38.8,2.8],[-122.8,-54.8,2.8],[-129.2,6.2,2.8],[-180.2,-14.2,2.8],[-160.2,-59.8,2.8],[-185.8,-34.2,2.8],[-213.8,-35.2,2.2],[-133.8,-2.2,2.2],[-211.2,-14.2,2.2],[-179.8,-28.8,2.2],[-163.3,-45.9,2.6],[-154.3,-46.0,2.6],[-150.0,-49.0,2.6],[-159.4,-48.9,2.6]];
const RING=[[-116.9,-71.1],[-122.6,-71.1],[-122.6,-68.6],[-134.9,-68.6],[-134.9,-71.1],[-142.2,-71.1],[-146.4,-70.9],[-187.3,-57],[-199.6,-50.4],[-215.8,-36],[-217.4,-34.7],[-222.3,-19.9],[-222.1,-17],[-221.1,-4.6],[-219.5,-1.7],[-214.3,7.7],[-213.4,8.1],[-198.4,14.9],[-194.7,16.5],[-173.9,22.4],[-168.8,22.5],[-138.9,21.5],[-118.3,20.75],[-118.3,12.9],[-115.3,12.9],[-115.3,20.6],[-109.6,20.4]];
const PATH=[[-113.1,-23],[-124.6,-23.2],[-123.6,-1],[-123.2,8],[-115.3,9.2],[-115.3,12.9],[-118.3,12.9],[-118.3,11.3],[-130.8,11.3],[-131.5,16],[-135.3,16],[-135.3,12.3],[-133.5,8.2],[-142,2.2],[-150,2.6],[-160,4.6],[-170,5.6],[-176,7.4],[-183,7.2],[-183,0],[-187,-7],[-191,-10.5],[-200,-11],[-203,-14],[-207,-18],[-209.5,-21],[-211,-27],[-203,-36],[-199,-33],[-190,-34],[-184,-42],[-175,-40.5],[-165,-43],[-160,-46],[-157,-56],[-153.5,-57],[-151,-47],[-146.6,-45.6],[-141.3,-59],[-139.3,-70.9],[-134.9,-70.9],[-134.9,-68.7],[-135.6,-67],[-137.3,-57.7],[-142.4,-43.7],[-130.5,-35.8],[-124.6,-27],[-113.3,-27]];
const LAWN=[[-184,-27],[-180,-30.5],[-168,-36],[-157,-42],[-145.4,-42],[-133.7,-33],[-128.5,-24.5],[-127.6,-1.2],[-143,-1.2],[-160,-3],[-174,-4],[-181,-6.5],[-185,-12],[-185.5,-20]];
return {cuts:[],shrubs:TREES.map(([x,z,r])=>[x,Y,z,r,0,3]),make(kit){
  const K=window.HK_WC_KIT(kit),{pipe,street}=kit,{far,mid,wall}=K,at=wall,STEEL="9aa09f",V=p=>new window.THREE.Vector2(...p);
  const floor=(ring,holes,y,o)=>{const all=[...ring,...holes.flat()];for(const t of window.THREE.ShapeUtils.triangulateShape(ring.map(V),holes.map(h=>h.map(V))))street.tilt([...t,t[2]].map(i=>[all[i][0],-all[i][1],y]),o,[0,1,0]);};
  floor(RING,[],Y,{colour:"566a42",kind:"pebble",dirt:.9});
  floor(PATH,[LAWN],Y+.03,{colour:"9d8c7f",kind:"stone",dirt:.5});
  // The wall all round, from the street to its coping; open where the path to the hotel leaves and at the head of the two flights of steps; low under the ramp from Fenwick Pier Street.
  const stone={colour:"a39a8c",kind:"stone",dirt:.8},cap={colour:"b4ac9e",kind:"stone",dirt:.5},run=(p,q,top)=>{const F=at(p,q),L=far(p,q);if(L<.05)return;F.box(0,L,0,top,-.15,.15,top>Y?{...stone,skip:"u"}:stone);if(top>Y)F.box(0,L,top-.14,top,-.2,.2,cap);};
  const OPEN=[[-220.4,-25.6,2.3],[-113.3,-25,2.05]];
  RING.forEach((p,i)=>{const q=RING[(i+1)%RING.length],L=far(p,q);if([[-118.3,12.9],[-134.9,-68.6]].some(c=>far(c,p)<.01))return;
    const o=OPEN.map(([x,z,h])=>{const u=((x-p[0])*(q[0]-p[0])+(z-p[1])*(q[1]-p[1]))/L,m=mid(p,q,u/L);return u>0&&u<L&&far(m,[x,z])<1?[u-h,u+h]:null;}).find(Boolean);
    if(!o)return run(p,q,Y+.95);run(p,mid(p,q,o[0]/L),Y+.95);run(mid(p,q,o[0]/L),mid(p,q,o[1]/L),Y-.01);run(mid(p,q,o[1]/L),q,Y+.95);});
  // Down to Harbour Road between two walls.
  {const n=24,z0=12.9,z1=20.68;for(let k=0;k<n-1;k++){const a=z0+(z1-z0)*k/n,F=at([-118.15,(a+(z1-z0)/n/2)],[-115.45,(a+(z1-z0)/n/2)]);F.box(0,2.7,0,(Y+.03)*(1-(k+1)/n),-(z1-z0)/n/2,(z1-z0)/n/2,{colour:"a8a295",kind:"stone",skip:"u",dirt:.5,small:true});}
    for(const x of [-117.95,-115.65])pipe([[x,Y+.93,z0],[x,.95,z1-.3],[x,0,z1-.3]],.03,{colour:STEEL,kind:"metal",sides:6});}
  // Along the north wall down to Convention Avenue, with a landing half way (558229539; the terrain model shows the same slope).
  run([-124.8,-71.1],[-134.9,-71.1],Y+.95);
  {let x=-134.9,y=Y+.03;const rise=y/24,step=(w,h)=>{const F=at([x,-69.85],[x+w,-69.85]);F.box(0,w,0,h,-1.1,1.1,{colour:"a8a295",kind:"stone",skip:"u",dirt:.5,small:true});x+=w;};
    for(const n of [12,11]){for(let k=0;k<n;k++){y-=rise;step(.37,y);}if(n===12)step(1.2,y);}
    for(const z of [-70.85,-68.85])pipe([[-134.9,Y+.93,z],[-130.4,Y*.5+.95,z],[-129.2,Y*.5+.95,z],[-125,.95,z]],.03,{colour:STEEL,kind:"metal",sides:6});}
  // The two ways into the car park.
  for(const [p,q] of [[[-141.9,21.75],[-136.1,21.56]],[[-139.3,-71.25],[-145.1,-71.1]]]){const F=at(p,q);F.box(-.3,6.1,2.75,3.05,0,.14,cap);F.plane(0,5.8,0,2.75,.03,{colour:"26272a",kind:"paint",dirt:.2});}
  // From the footbridge of Shui On Centre down into the garden.
  {const F=at([-139.9,14.1],[-135.1,14.1]);for(let k=0;k<15;k++)F.box(k*.3,k*.3+.3,Y,6.1-(k+1)*.167,-1.75,1.75,{colour:"a8a295",kind:"stone",skip:"u",dirt:.5,small:true});for(const w of [-1.6,1.6])pipe([[-139.9,7.1,14.1+w],[-135.4,4.6,14.1+w]],.03,{colour:STEEL,kind:"metal",sides:5});}
}};
})();
