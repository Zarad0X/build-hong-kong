// 灣仔北海濱：添馬至會展的海堤，會展以東內灣的木扶手玻璃欄和木板路，海濱長椅，新渡輪臨時碼頭旁的有蓋通道，龍和道、博覽道東和鴻興道的路燈。
// 海堤線、有蓋通道輪廓和長椅位置取自 OpenStreetMap（© OpenStreetMap contributors，ODbL）；木板路闊度、燈柱按 2022-10-13、2023-01-14、2026-01-30 的照片
// （studio/districts/wan-chai.md）。推斷：添馬至會展一段欄杆的款式、燈柱的間距、有蓋通道的柱距。
(window.HK_STREET_FRONTS??={})["wan-chai"]=(()=>{
const SHORE=(window.HK_GROUND_DATA?.["wan-chai"].coast[0]??[]).map(([x,z])=>[x/10,z/10]);   // from east to west, the land on its left
// Posts and flooring take their sizes from the photographs; what is inferred is said above.
const reach=(from,to,low=-335)=>{const out=[];for(const p of SHORE){if(p[0]<=from&&p[0]>=to&&p[1]>low)out.push(p);else if(out.length)break;}return out;};
const BENCH=[175.9,-229.5,180.3,-228.7,185.3,-228.1,189.6,-228.6,212.7,-228.6,222.4,-229.3,250.3,-233.1,252.5,-233.7,254.6,-233.8,303.3,-239.8,305.4,-239.5,307.5,-240.3,364.2,-248.4,376.6,-250.2,383.6,-251,391.2,-252.1,406.5,-254].reduce((o,v,i,l)=>i%2?[...o,[l[i-1],v]]:o,[]);
const COVERED=[[136.2,-292.8],[133.6,-317],[132.5,-330],[134.2,-337],[146.2,-375]];
// Lamps on the middle strips: [where, which way the road runs, arms].
const LAMPS=[[[-410,-160],[-205,-153.5]],[[-395,-139.5],[-205,-135]],[[121,-300],[122,-222]],[[160,-137],[240,-123.5]],[[262,-127],[345,-131]]];
// Trees of the podium garden west of the Convention Plaza, 3.6 m above the street (crowns in the picture of 2025-04-15).
const GARDEN=[[-156.8,-14.2,5.6],[-204.2,-37.8,5.6],[-216.2,-4.2,5.6],[-185.8,-44.2,5.6],[-173.8,-21.8,5.6],[-169.8,-56.2,5.6],[-167.8,-42.2,5.6],[-122.2,17.2,5.6],[-203.2,-3.8,5.1],[-210.8,-26.8,5.1],[-184.2,-56.8,5.1],[-195.8,-50.8,4.5],[-163.2,-25.8,4.0],[-193.8,-33.8,4.0],[-168.8,-11.2,4.0],[-126.8,-2.2,3.4],[-203.2,-13.8,3.4],[-217.8,-15.8,3.4],[-213.2,6.2,3.4],[-144.8,-14.8,2.8],[-177.2,-38.8,2.8],[-122.8,-54.8,2.8],[-129.2,6.2,2.8],[-180.2,-14.2,2.8],[-160.2,-59.8,2.8],[-185.8,-34.2,2.8],[-213.8,-35.2,2.2],[-133.8,-2.2,2.2],[-211.2,-14.2,2.2],[-179.8,-28.8,2.2],[-163.3,-45.9,2.6],[-154.3,-46.0,2.6],[-150.0,-49.0,2.6],[-159.4,-48.9,2.6]];
// The middle of Gloucester Road: a low concrete wall on both sides of a hedge, palms between (2022-12-13, 2024-04-04).
const MEDIAN=[[-120,172],[-33,169.5],[24,163.5],[100,155.5],[200,145.5],[288,137],[360,127],[400,116]];
const HEDGE=MEDIAN.slice(1).flatMap((q,i)=>{const p=MEDIAN[i],l=Math.hypot(q[0]-p[0],q[1]-p[1]),n=Math.round(l/2.3);return Array.from({length:n},(_,k)=>[p[0]+(q[0]-p[0])*k/n,.3,p[1]+(q[1]-p[1])*k/n,2.7,1.15,0]);});
// Dark cabins on the promenade of the inlet: [west end, east end of the middle line, depth, height, openings towards the sea], outlines from the map and the picture of 2022-05-04, heights from 2022-10-13.
const CABINS=[[[212.3,-222.6],[217.4,-223.2],5.4,3.7,[[3.3,4.8]]],[[221.5,-223.3],[233.8,-224.8],3.7,4.6,[[.5,3.3],[4.4,7.2],[8.5,11.6]]],[[237,-226.1],[242.6,-226.8],3.4,4.6,[[.5,2.8],[3.3,5.2]]],[[211.7,-215.3],[221.5,-216.6],3.4,4.2,[[.6,4],[5.6,9]]],[[245.3,-221.2],[251.2,-221.8],3,3.6,[[1,4.6]]],[[289.2,-230.3],[298.8,-231.7],4.2,3.6,[[1,4.2],[5.2,8.6]]]];
// A bed: middle, direction, half length, half width, height of the hedge (wan-chai-shrubs.js). The hedge fills it from edge to edge.
const BEDS=(window.HK_STREET_SHRUBS?.["wan-chai"]??[]).map(([x,z,a,b,l,w,h])=>({x:x/10,z:z/10,a:a/1000,b:b/1000,l:l/10,w:w/10,h:h/10}));
// The long planter between Gloucester Road and its service road: stone edge, low hedge, clipped round bushes along the north side, trees behind them (2024-04-04).
const LONG=[[189,127.3],[197,127.2],[250,121.2],[332,112.3]];
const ROUND=Array.from({length:30},(_,i)=>207+i*4.1).filter(x=>x<330).map(x=>[x,.35,124-.0985*(x-207),1.75,1.75,0]);
const HIGHHEDGE=Array.from({length:22},(_,i)=>[180+i*1.7,0,-214.6+.06*i*1.7,2.2,1.75,0]);   // behind the lawn of the promenade (2022-10-13)
const LOW=[...BEDS.flatMap(({x,z,a,b,l,w,h})=>{const n=Math.max(1,Math.round(l*2/1.9)),m=Math.max(1,Math.round(w*2/1.9)),o=[];for(let i=0;i<n;i++)for(let j=0;j<m;j++){const u=-l+(i+.5)*2*l/n,t=-w+(j+.5)*2*w/m;o.push([x+a*u-b*t,.12,z+b*u+a*t,Math.min(2.7,Math.max(2*l/n,2*w/m)*1.3),h,0]);}return o;}),
  ...LONG.slice(1).flatMap((q,i)=>{const p=LONG[i],l=Math.hypot(q[0]-p[0],q[1]-p[1]),n=Math.round(l/2);return Array.from({length:n},(_,k)=>[.9,-1.1].filter(d=>i||d<0).map(d=>[p[0]+(q[0]-p[0])*(k+.5)/n,.2,p[1]+(q[1]-p[1])*(k+.5)/n+d*(i?1:.5),2.6,.75,0])).flat();}),...ROUND,...HIGHHEDGE],SIDES=Object.values(window.HK_WC_SIDES??{});
return {origin:[0,0],along:[1,0],cuts:SIDES.flatMap(s=>s.cuts??[]),shrubs:[...GARDEN.map(([x,z,r])=>[x,3.6,z,r,0,3]),...HEDGE,...LOW,...SIDES.flatMap(s=>s.shrubs??[])],make(kit){
  const {front,street,pipe}=kit;for(const side of SIDES)side.make(kit);
  const at=(p,q,o)=>front(p[0],-p[1],q[0],-q[1],o),far=(p,q)=>Math.hypot(q[0]-p[0],q[1]-p[1]),along=(line,f)=>line.slice(1).forEach((q,i)=>{if(far(line[i],q)>.3)f(at(line[i],q),far(line[i],q),line[i],q);});
  const STEEL="9a9d9c",TIMBER="b5875c",BRONZE="5d5a50";
  // The stone along the edge of the wall, and what keeps people from it.
  const coping=line=>along(line,(F,L)=>F.box(0,L,0,.12,-.5,.1,{colour:"8d8a80",kind:"stone",skip:"u",dirt:.8}));
  const steel=line=>along(line,(F,L)=>{const n=Math.max(1,Math.round(L/2)),o={colour:STEEL,kind:"metal",dirt:.3,small:true};
    for(let k=0;k<n;k++)F.box(k*L/n-.03,k*L/n+.03,.1,1.12,-.75,-.69,{...o,skip:"u"});for(const y of [.35,.6,.85,1.1])F.box(0,L,y-.02,y+.02+(y>1?.03:0),-.75,-.69,{...o,skip:"lr"});});
  // A wall of sheets of clear glass between flat posts 3.6 m apart, with a seam halfway, and a broad rail of pale timber; before it boards laid across, a gap of some millimetres between them (2022-10-13).
  const WOOD=["6a5444","6f5949","655041","725c4b","6c5646"];
  const timber=line=>{let walked=0;along(line,(F,L,p,q)=>{const n=Math.max(1,Math.round(L/3.6)),x=(p[0]+q[0])/2,deep=x>209&&x<246?4.3:1.5;
    F.box(-.3,L+.3,0,.045,-deep,.02,{colour:"2b221d",kind:"paint",skip:"u",dirt:.3});F.box(0,L,.045,.06,-deep,-deep+.14,{colour:"5a463b",kind:"paint",skip:"uf",small:true});
    for(let u=.004;u<L-.02;u+=.145)F.box(u,Math.min(L,u+.139),.045,.055,-deep+.145,.02,{colour:WOOD[Math.floor(Math.abs(Math.sin((walked+u)*91.7))*5)],kind:"paint",skip:"bufrl",small:true,dirt:.35});
    for(let k=0;k<=n;k++){const u=Math.min(L-.05,Math.max(.05,k*L/n));for(const d of [-.06,.03])F.box(u+d-.012,u+d+.018,.05,1.05,-.08,.06,{colour:"3d3b35",kind:"metal",skip:"u",small:true});}
    const pane=(a,b)=>{const c=[F.P(a,.12,0),F.P(b,.12,0),F.P(b,1.02,0),F.P(a,1.02,0)],o=F.P(0,0,0),t=F.P(0,0,1);for(const k of [1,-1])street.tilt((k>0?v=>v:v=>[...v].reverse())(c.map(v=>[v[0],-v[2],v[1]])),{kind:"glass",colour:"9fb9b3",dirt:-.8},[(t[0]-o[0])*k,(t[1]-o[1])*k,(t[2]-o[2])*k]);};
    for(let k=0;k<n;k++){const a=k*L/n+.06,b=(k+1)*L/n-.06,m=(a+b)/2;if(b-a<.2)continue;pane(a,m-.008);pane(m+.008,b);}
    F.box(0,L,1.05,1.13,-.15,.15,{colour:"ab8263",kind:"paint",skip:"lr",dirt:.25});walked+=L;});};
  const west=reach(-116,-724),inlet=reach(317,143.9,-264),east=reach(490,356);
  for(const line of [west,east])coping(line);steel(west);steel(east);timber(inlet);
  // Benches: one balk of pale timber hollowed like a dish, both long edges turned up, on two flat dark legs; they stand on the line between the boards and the stone (2022-10-13).
  for(const [x,z] of BENCH){const t=[.985,x<184?.17:-.13],F=at([x-t[0],z-t[1]],[x+t[0],z+t[1]]),L=F.L??far([x-t[0],z-t[1]],[x+t[0],z+t[1]]),N=6,top=w=>.47+.1*(w/.25)**2,low=w=>.42+.1*(w/.25)**2,o={colour:"a87f55",kind:"paint",dirt:.25,small:true};
    const put=(a,v)=>street.tilt(a.map(p=>{const q=F.P(...p);return [q[0],-q[2],q[1]];}),o,v);
    for(let i=0;i<N;i++){const a=-.25+.5*i/N,b=-.25+.5*(i+1)/N;put([[0,top(a),a],[L,top(a),a],[L,top(b),b],[0,top(b),b]],[0,1,0]);put([[0,low(a),a],[L,low(a),a],[L,low(b),b],[0,low(b),b]],[0,-1,0]);
      for(const [u,k] of [[0,-1],[L,1]]){const c=F.P(u,0,0),d=F.P(u+k,0,0);put([[u,low(a),a],[u,low(b),b],[u,top(b),b],[u,top(a),a]],[d[0]-c[0],0,d[2]-c[2]]);}}
    for(const w of [-.25,.25]){const c=F.P(0,0,0),d=F.P(0,0,w*4);put([[0,low(w),w],[L,low(w),w],[L,top(w),w],[0,top(w),w]],[d[0]-c[0],0,d[2]-c[2]]);}
    for(const u of [.42,L-.42])F.box(u-.035,u+.035,0,.42,-.11,.11,{colour:"26282c",kind:"metal",small:true,skip:"u"});}
  // Long grey slabs laid across the walk, one row broken against the next, no two alike (2022-10-13). Near the inlet's west end slab by slab.
  {const F=at([172,-223.2],[210,-224.6]),L=far([172,-223.2],[210,-224.6]),GREY=["757c82","787f85","727980","7b8287","767c81","797f84"];const E=[[0,6.6],[11,4.7],[18,4.6],[38,5.2]],edge=u=>{const k=Math.max(1,E.findIndex(e=>e[0]>=u)),[a,b]=[E[k-1],E[k]];return a[1]+(b[1]-a[1])*Math.min(1,(u-a[0])/(b[0]-a[0]));};
    for(let u=0,r=0;u<L-.3;u+=.3,r++){const end=edge(u);let w=-.9-.6*((r*.37)%1);while(w<end){const l=.75+.45*Math.abs(Math.sin(r*12.9+w*78.2)),w0=Math.max(-.9,w),w1=Math.min(end,w+l);if(w1-w0>.05)F.box(u+.004,u+.296,.008,.014,-w1+.004,-w0-.004,{colour:GREY[Math.floor(Math.abs(Math.sin(r*3.1+w*17.7))*6)],kind:"paint",skip:"bufrl",dirt:.4,small:true});w+=l;}}}
  // Square dark lamp columns: a plain foot, above it four rods that stand free with the light between them, a cap (2022-10-13).
  for(const [x,z] of [[187.9,-221.6],[202.4,-223.2],[213,-226.6]]){const F=at([x-.16,z+.16],[x+.16,z+.16]),o={colour:"17181b",kind:"metal",dirt:.1};F.box(-.06,.38,0,.05,-.38,.06,{...o,skip:"u"});F.box(0,.32,.05,1.8,-.32,0,{...o,skip:"u"});F.box(0,.32,4.75,4.95,-.32,0,o);F.box(.13,.19,1.8,4.75,-.19,-.13,{colour:"bdb9ab",kind:"paint",skip:"ut",small:true});for(const u of [0,.23])for(const w of [-.32,-.09])F.box(u,u+.09,1.8,4.75,w,w+.09,{...o,skip:"ut"});}
  // The lit sign: a dark case lined with timber, open towards the walk (2022-10-13). Only the characters that can be read are written.
  {const F=at([195.3,-222.9],[193.3,-221.4]),L=far([193.3,-221.4],[195.3,-222.9]),o={colour:"50545d",kind:"paint",dirt:.2};for(const u of [.3,L-.7])F.box(u,u+.4,0,.4,-.75,-.25,{colour:"1e2023",kind:"metal",skip:"u"});F.box(0,L,.4,.5,-1,0,{...o,skip:""});F.box(0,L,2.3,2.42,-1,0,{...o,skip:""});F.box(0,.1,.5,2.3,-1,0,{...o,skip:"ut"});F.box(L-.1,L,.5,2.3,-1,0,{...o,skip:"ut"});F.box(.1,L-.1,.5,2.3,-1,-.6,{colour:"8a5f34",kind:"paint",skip:"blrut"});
    F.sign(.75,L-.3,.62,2.18,{w:-.58,deep:.05,ground:"#15191a",lines:[["石",.5,.3,.3,"#fff3c4",{weight:700}],["水",.5,.64,.3,"#fff3c4",{weight:700}]]});}
  // The cabins: dark grey boards outside, a flat roof that reaches out, deep openings lined with brown timber, benches in them (2022-10-13). The sides not seen in a picture are inferred.
  for(const [p,q,d,h,holes] of CABINS){const L=far(p,q),n=[(q[1]-p[1])/L,-(q[0]-p[0])/L],P=([x,z])=>[x+n[0]*d/2,z+n[1]*d/2],F=at(P(q),P(p)),o={colour:"5b5f69",kind:"paint",dirt:.15},w={colour:"8a6a50",kind:"paint",dirt:.2},deep=Math.min(2.5,d-.7);
    F.box(-.1,L+.1,0,.22,-d-.1,.35,{colour:"4a4b4e",kind:"paint",skip:"u",dirt:.4});F.box(0,L,.22,h-.28,-d,-deep,{...o,skip:"ut"});F.box(-.25,L+.25,h-.28,h,-d-.2,.5,{colour:"4a4d55",kind:"paint",skip:"",dirt:.3});
    const cuts=holes.map(([a,b])=>[L-b,L-a]).sort((a,b)=>a[0]-b[0]),top=h-.75;let u=0;F.box(0,L,top,h-.28,-deep,0,{...o,skip:"btu"});
    for(const [a,b] of [...cuts,[L,L]]){if(a-u>.05)F.box(u,a,.22,top,-deep,0,{...o,skip:"but"});u=b;}
    for(const [a,b] of cuts){F.plane(a,b,.22,top,-deep+.03,{...w,light:.45});F.box(a,a+.07,.22,top,-deep+.03,.03,{...w,light:.7,skip:"but"});F.box(b-.07,b,.22,top,-deep+.03,.03,{...w,light:.7,skip:"but"});F.box(a,b,top-.06,top,-deep+.03,.03,{...w,skip:"bt"});
      if(b-a>2){F.box(a+.3,b-.3,.6,.68,-deep+.1,-deep+.6,{colour:"a87c50",kind:"paint",skip:"b",small:true});for(const v of [a+.5,b-.6])F.box(v,v+.1,.22,.6,-deep+.15,-deep+.55,{colour:"26282c",kind:"metal",skip:"ut",small:true});}}}
  // ==== 添馬至會展的花園：燈柱、白色矮牆、木條棚、三角白地台和小屋的位置由 2025-04-15 的衛星圖讀出；燈、棚和樹撐的款式照 2021-04-01 的照片。推斷：矮牆、燈柱和小屋的高度。圖上看不到長椅，所以沒有放。 ====
  {const K=window.HK_WC_KIT(kit),PALE={colour:"d5d3ca",kind:"plaster",dirt:.35};
    // Lamps with a round white post and a lantern like a wide cone, a flat cap over it.
    for(const [x,z] of [[-461.8,-216.8],[-457.5,-218.0],[-447.9,-215.2],[-435.5,-214.4],[-447.5,-204.3],[-451.5,-202.7],[-413.8,-202.5],[-435.8,-193.4],[-426.0,-193.4],[-399.2,-209.2],[-384.5,-210.0],[-430.2,-199.2],[-374.8,-208.5],[-353.6,-205.5],[-344.8,-204.6],[-335.6,-203.6],[-326.5,-200.6],[-318.1,-197.8],[-311.1,-195.3],[-292.6,-192.2],[-299.6,-188.2],[-296.4,-179.8],[-360.8,-198.8]]){pipe([[x,0,z],[x,.5,z],[x,4.1,z]],[.13,.1,.085],{colour:"dcd9d0",kind:"metal",sides:8,dirt:.2});pipe([[x,4.1,z],[x,4.25,z],[x,4.75,z]],[.1,.14,.42],{colour:"f3e7cd",kind:"lamp",sides:10});pipe([[x,4.75,z],[x,4.84,z]],.5,{colour:"c9c6bd",kind:"metal",sides:10,cap:true});street.stood?.("lamp",x,-z);}
    // Winding low walls one can sit on.
    for(const l of [[[-459.8,-215.8],[-458.8,-213.5],[-456.5,-211.0],[-455.8,-208.8]],[[-456.2,-214.0],[-455.0,-211.5],[-454.0,-208.5],[-451.8,-205.8],[-448.5,-205.5],[-445.0,-205.8],[-442.8,-205.4]],[[-455.0,-205.8],[-452.2,-204.8],[-449.5,-204.0],[-447.5,-202.2],[-445.5,-201.0],[-442.0,-201.8],[-438.8,-201.3],[-435.5,-200.8],[-432.0,-200.4],[-428.5,-201.1],[-425.0,-203.0],[-423.0,-204.2],[-421.0,-204.8],[-419.0,-204.6],[-417.0,-204.2],[-414.5,-204.0],[-412.0,-204.0],[-409.8,-204.2],[-408.2,-205.1],[-407.2,-207.0],[-406.5,-208.8]],[[-438.0,-205.2],[-435.5,-204.6],[-432.0,-204.0],[-429.5,-205.0],[-427.5,-206.2],[-425.0,-208.5],[-423.0,-209.3],[-420.8,-209.8],[-419.2,-209.1],[-418.0,-208.0],[-414.5,-208.0],[-411.0,-208.2],[-409.0,-209.1],[-407.0,-210.0],[-405.0,-211.1],[-402.8,-211.6],[-400.8,-211.4],[-399.0,-210.8],[-397.0,-209.8],[-395.0,-209.0],[-392.5,-208.8],[-390.0,-209.2],[-387.5,-209.9],[-385.0,-210.4]],[[-448.0,-208.8],[-445.5,-208.4],[-442.2,-208.4]],[[-433.0,-201.2],[-430.0,-202.4],[-427.0,-204.5],[-425.2,-206.1],[-423.5,-207.0],[-421.0,-207.1],[-418.5,-206.8]],[[-416.5,-207.2],[-415.0,-206.8],[-413.5,-205.8],[-413.0,-204.5]],[[-412.5,-205.4],[-409.8,-205.8]],[[-459.5,-215.8],[-452.8,-215.5]]])along(l,(F,L)=>F.box(-.12,L+.12,0,.46,-.2,.2,{...PALE,skip:"u"}));along([[-336.0,-202.8],[-333.0,-201.8],[-330.0,-200.2],[-327.0,-198.0],[-324.5,-196.0],[-323.0,-194.8]],(F,L)=>F.box(-.15,L+.15,0,.5,-.45,.45,{...PALE,skip:"u"}));along([[-354.5,-200.2],[-352.5,-201.8],[-350.0,-202.5],[-346.5,-203.1],[-343.0,-203.2],[-339.5,-203.1],[-336.0,-202.8]],(F,L)=>F.box(-.1,L+.1,0,.18,-.12,.12,{colour:"6f5b50",kind:"stone",skip:"u",dirt:.5}));
    K.area([[-459.5,-216],[-424,-214.6],[-402,-212],[-412,-208],[-421,-205],[-428,-201.4],[-436,-200.8],[-445,-201],[-449.6,-204.4],[-454,-206.4],[-457,-211]],"8a6254",{y:.03,kind:"tile",dirt:.4});
    K.area([[-365.6,-207],[-359.6,-206.3],[-361.6,-200.2],[-363,-201.6]],"c9c8c1",{y:.05});K.area([[-435.4,-213.2],[-427.4,-213.8],[-427.2,-211.4],[-433.6,-210],[-435.6,-210.6]],"c4bfae",{y:.05});
    for(let i=0,c=[-305.2,-185.6];i<28;i++)for(const r of [3.9,2.2]){const a=i*Math.PI/14,b=(i+1)*Math.PI/14,P=t=>[c[0]+r*Math.cos(t),c[1]+r*Math.sin(t)],F=at(P(b),P(a));F.box(0,far(P(a),P(b)),0,.2,-.13,.13,{colour:"a9a594",kind:"stone",skip:"u",small:true});}
    // The pergola: posts and beams of dark steel, slats of brown timber close together.
    {const F=at([-442,-214.6],[-440.4,-202]),L=far([-442,-214.6],[-440.4,-202]),D={colour:"35363a",kind:"metal",dirt:.2},W=3.5;for(let k=0;k<=3;k++)for(const w of [-.1,-W])F.box(k*(L-.2)/3,k*(L-.2)/3+.2,0,2.9,w-.1,w+.1,{...D,skip:"u"});for(const w of [-.1,-W])F.box(-.3,L+.3,2.9,3.14,w-.1,w+.1,{...D,skip:""});for(let u=0;u<L;u+=.24)F.box(u,u+.09,3.14,3.3,-W-.4,.4,{colour:"7a5843",kind:"paint",skip:"",dirt:.3});for(let u=L*.68;u<L-.3;u+=.2)F.box(u,u+.1,.1,2.85,-W-.04,-W+.04,{colour:"7a5843",kind:"paint",skip:"u",small:true});}
    // Small flat houses by the footway.
    for(const [x,z,w,d] of [[-458.8,-196.7,2.2,2.4],[-461,-196,2,1.6],[-396.4,-192.5,2.2,3.4],[-398.9,-191.8,2,1.8],[-315.6,-183.9,2.1,3.2],[-318.4,-183.1,1.5,1.6],[-313.9,-182.9,1.5,2]]){const F=at([x-w/2,z+d/2],[x+w/2,z+d/2]);F.box(0,w,0,2.5,-d,0,{colour:"8b8b85",kind:"tile",skip:"u",dirt:.3});F.box(-.15,w+.15,2.5,2.68,-d-.15,.15,{colour:"d3d4cf",kind:"paint",skip:"",dirt:.3});F.box(w*.3,w*.3+.85,.03,2.1,0,.05,{colour:"5b6468",kind:"metal"});}
  }
  // Blades of grass along the walk of the inlet, olive and straw (2022-10-13).
  {const {rand}=kit,G=["565c33","636638","6f6c40","4a532e"];for(let i=0;i<1500;i++){const t=rand(),x=184+t*46,z=-220.6-.045*(x-184)+rand()*3.4,a=rand()*6.3,h=.07+.12*rand(),w=.05+.07*rand(),c=Math.cos(a)*w,e=Math.sin(a)*w,o={colour:G[i%4],kind:"cloth",small:true,dirt:.2},P=[[x-c,-(z-e),.005],[x+c,-(z+e),.005],[x+c*.5+e,-(z+e*.5-c),h],[x-c*.5+e,-(z-e*.5-c),h]];street.tilt(P,o,[-e,.4,c]);}}
  // The edges of the beds.
  for(const {x,z,a,b,l,w} of BEDS)for(const [u,t,v,c] of [[-1,-1,1,-1],[1,-1,1,1],[1,1,-1,1],[-1,1,-1,-1]]){const g=(i,j)=>[x+a*(l+.15)*i-b*(w+.15)*j,z+b*(l+.15)*i+a*(w+.15)*j],F=at(g(v,c),g(u,t));F.box(0,far(g(v,c),g(u,t)),0,.38,-.1,.1,{colour:"9b988d",kind:"stone",skip:"u",dirt:.7});}
  {const g=[[186.6,126.2],[189.5,124.4],[198,122.4],[250,118.3],[332,109.6],[333.4,111.6],[332,114.9],[250,123.8],[197,130.1],[190,129.4]];g.forEach((p,i)=>{const q=g[(i+1)%g.length],F=at(q,p),L=far(p,q);F.box(0,L,0,.5,-.22,.22,{colour:"8f8678",kind:"stone",skip:"u",dirt:.9});});}
  // By the north point: two white folded screens with three flagpoles between them, and a long low house of red brick before the trees (2026-12-08 from the ferry, 2022-05-04 from above). The plain flags stand for those in the picture, whose emblems it does not show.
  for(const [x,z] of [[-34,-443.7],[-16,-446.2]]){const t=[.99,-.137],b=[[-2.3,1.1],[2.3,1.1],[1.3,-1.4],[-1.3,-1.4]].map(([u,w])=>[x+t[0]*u-t[1]*w*-1,z+t[1]*u-t[0]*w]),c=b.map(([a,d],i)=>[a+(i===1||i===2?-.7:-.1),d]),o={colour:"dcdcd6",kind:"panel",dirt:.35};
    b.forEach((p,i)=>{const k=(i+1)%4,q=b[k],m=[(p[0]+q[0])/2-x,(p[1]+q[1])/2-z];street.tilt([[p[0],-p[1],0],[q[0],-q[1],0],[c[k][0],-c[k][1],5.8],[c[i][0],-c[i][1],5.8]],o,[m[0],0,m[1]]);});street.tilt(c.map(p=>[p[0],-p[1],5.8]),o,[0,1,0]);}
  for(const [x,z,h,c] of [[-29.5,-444.3,10,"d9d9d5"],[-27.2,-444.6,11.6,"b3262b"],[-24.8,-445,10,"b3262b"]]){pipe([[x,0,z],[x,h,z]],.055,{colour:"d5d6d3",kind:"metal",sides:7,dirt:.1});const F=at([x+1.9,z+.5],[x+.06,z]);for(const k of [0])F.plane(0,1.9,h-1.5,h-.2,k,{colour:c,kind:"cloth"});const G=at([x+.06,z],[x+1.9,z+.5]);G.plane(0,1.9,h-1.5,h-.2,.01,{colour:c,kind:"cloth"});}
  {const F=at([-79.4,-420.2],[-94.3,-405.3]),L=far([-79.4,-420.2],[-94.3,-405.3]);F.box(0,L,0,3.1,-3,0,{colour:"9c6a58",kind:"tile",skip:"u",dirt:.5});F.box(-.15,L+.15,3.1,3.45,-3.15,.15,{colour:"8a5a4b",kind:"tile",skip:"",dirt:.5});for(const u of [L*.34,L*.72])F.box(u,u+1.1,.05,2.2,0,.03,{colour:"7b5a50",kind:"paint",skip:"u"});}
  for(const k of [-1.45,1.45])along(MEDIAN,(F,L)=>F.box(0,L,0,.75,k-.12,k+.12,{colour:"a7a49b",kind:"stone",skip:"u",dirt:.9}));
  // The covered way to the ferries: a low vault, white outside, on two rows of pale posts (2022-10-13).
  along(COVERED,(F,L)=>{const R=4.05,arc=Array.from({length:9},(_,i)=>{const a=Math.PI*(i/8);return [3.15+1.5*Math.sin(a),-R*Math.cos(a)];});
    for(let i=1;i<9;i++){const [v0,w0]=arc[i-1],[v1,w1]=arc[i];F.slope(0,L,Math.min(v0,v1),v0<v1?w0:w1,Math.max(v0,v1),v0<v1?w1:w0,{colour:"d9dad5",kind:"metal",dirt:.4});}
    const n=Math.max(1,Math.round(L/5));for(let k=0;k<=n;k++)for(const w of [-3.5,3.5])F.box(Math.min(L-.2,k*L/n),Math.min(L,k*L/n+.2),0,3.5,w-.1,w+.1,{colour:"c9ccca",kind:"paint",skip:"ut",dirt:.4});});
  // From the footbridge of Shui On Centre down into the garden.
  {const F=at([-139.9,14.1],[-135.1,14.1]);for(let k=0;k<15;k++)F.box(k*.3,k*.3+.3,3.6,6.1-(k+1)*.167,-1.75,1.75,{colour:"a8a295",kind:"stone",skip:"u",dirt:.5,small:true});for(const w of [-1.6,1.6])pipe([[-139.9,7.1,14.1+w],[-135.4,4.6,14.1+w]],.03,{colour:STEEL,kind:"metal",sides:5});}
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
