// 太空館四周：磚帶、車路標線、矮柱、花槽、館後斜道的欄杆、花園、有蓋走廊旁的棕櫚地。2022 至 2023 年的面貌。
// 位置取自航空照片、OpenStreetMap（© OpenStreetMap contributors，ODbL）和已求解的機位；做法和顏色按有日期的照片（studio/districts/tst.md「太空館四周」）。
// 碎石磚地、車路、地庫斜路、文化中心東翼、斜道和走廊的大件在 districts/tsim-sha-tsui.js。
// 推斷：花槽裏逐棵植物的位置、棕櫚的位置（約準至 3 米）、雕塑的尺寸、門前樓梯的級數。
(()=>{
const rnd=(i,k)=>{const v=Math.sin(i*12.9898+k*78.233)*43758.5453;return v-Math.floor(v);},far=(p,q)=>Math.hypot(q[0]-p[0],q[1]-p[1]);
const row=(pts,step,f)=>pts.slice(1).flatMap((q,i)=>{const p=pts[i],n=Math.max(1,Math.round(far(p,q)/step));return Array.from({length:n},(_,k)=>f(p[0]+(q[0]-p[0])*(k+.5)/n,p[1]+(q[1]-p[1])*(k+.5)/n,i*40+k));});
// Plants along a line: `kinds` are the tints of trees.js and how often each comes.
const plants=(pts,y,w,h,step,...kinds)=>row(pts,step,(x,z,n)=>[+(x+(rnd(n,1)-.5)*.25).toFixed(2),y,+(z+(rnd(n,2)-.5)*.25).toFixed(2),w*(.9+.25*rnd(n,3)),h*(.88+.24*rnd(n,4)),kinds.find(([,t])=>rnd(n,5)<t)?.[0]??0]);
const VARIED=[[4,.85],[0,1]];
// The beds on either side of the forecourt, inside their walls.
const EAST=[[-95.2,305.5],[-100.6,310.2],[-100,328.8],[-94.4,328.4],[-96.4,324.9],[-73.6,304.6]],WEST=[[-114.6,328.2],[-114.6,311.3],[-118.5,306.2],[-127.7,306.6],[-128.4,309],[-116.4,324.2]];
const PALMS=[[-66.8,375],[-63.1,371.2],[-56.8,374.9],[-54.2,371.5],[-50.6,374.4],[-41.2,375.6],[-24.6,375.6],[-20,377],[-15.2,374.4],[-7,374.6]];   // the first five solved, the rest from above
const rise=(x,z)=>window.tstLie.rise(x,z);
(window.HK_TST_SIDES??={}).museum={cuts:[],
shrubs:[
  // Clipped, variegated hedges and dark red grass before them; palms and round shrubs behind (2021-07-22, 2022-05-04; from above 2019-09-24).
  ...plants([[-95.6,306.6],[-99.6,310.6],[-99.1,327.8],[-95,327.8]],.45,1.45,1.4,.95,...VARIED),...plants([[-115.7,327],[-115.6,311.6],[-119,307.4],[-127.2,307.6]],.8,1.45,1.25,.95,...VARIED),...plants([[-126.6,310.4],[-116.6,323.2]],.8,1.45,1.25,1,...VARIED),
  ...[[-97,314],[-95.6,315.2],[-94.4,318.6],[-95.8,319.6],[-96.6,323.4],[-97.4,321.8],[-91.6,313.6],[-90,312.6],[-88,310.4],[-84,309.6],[-85.6,308.4],[-80,307.4],[-91,307],[-119.6,312],[-118.6,313.6],[-117.6,317],[-123.4,310.4]].map(([x,z],i)=>[x,.4,z,1.7+.4*rnd(i,3),1.3+.6*rnd(i,1),i%3?0:4]),
  ...[[-96.8,317,46],[-95.2,312.4,40],[-117.2,321,38]].map(([x,z,h])=>[x,.4,z,1.7,h,3]),
  // The garden behind the ramp: a clipped hedge along the wall, yellow and purple below the frangipani, broad leaves by the pool (2021-04-28).
  ...plants([[-70,364],[-43.4,362]],.6,1.4,.55,1.15,[4,.45],[1,.6],[0,1]),...plants([[-67.4,362.6],[-43.4,360.6]],.6,1.5,.7,1.7,[1,.3],[4,.45],[0,1]),
  ...[[-69.4,362.4,3.4,2.1],[-67.2,361.8,2.8,1.7],[-70.8,364,2.4,1.4]].map(([x,z,w,h])=>[x,.6,z,w,h,2]),...[-58.6,-52.8,-47.2].map((x,i)=>[x,.9,362+.05*(-x-50),4.6+.5*rnd(i,1),3.1+.4*rnd(i,2),5]),
  // Royal palms in the grass before the Museum of Art (2020-01-15, 2021-04-28).
  ...PALMS.map(([x,z],i)=>[x,+(rise(x,z)+.02).toFixed(2),z,1.7,98+14*rnd(i,1),3])],
make(kit){
  const {street,letter,rand}=kit,{sd,between,along,wall,facing,split,right,flat,skirt,round}=window.HK_TST_PLAN(kit),PI=Math.PI,pick=a=>a[Math.floor(rand()*a.length)],STEEL="a9adab",GRANITE="b4aea2";
  // Paving on the lie of the ground; `turn` along which the bricks run and their size in metres.
  const lay=(ring,y,o,[lx,lz]=[1,0],size=[1,1])=>{for(const poly of window.tstLie.cut(ring))for(let i=1;i+1<poly.length;i++){const t=[poly[0],poly[i],poly[i+1]];street.tilt(t.map(([x,h,z])=>[...sd([x,z]),h+y]),{dirt:.12,mark:.4,...o,uv:t.map(([x,,z])=>[(x*lx+z*lz)*size[0],(z*lx-x*lz)*size[1]])});}};
  const strip=(p,q,w0,w1,y,o,size)=>{const l=far(p,q),t=[(q[0]-p[0])/l,(q[1]-p[1])/l],at=(e,w)=>[e[0]-t[1]*w,e[1]+t[0]*w];lay([at(p,w0),at(q,w0),at(q,w1),at(p,w1)],y,o,t,size);};
  const BRICK=[.49,.48];   // the small tile of the shared surface, drawn .2 by .1 m
  const band=(p,q)=>{strip(p,q,-.52,-.17,.05,{colour:"7d6a62",kind:"tile"},BRICK);strip(p,q,-.17,.17,.05,{colour:"bda893",kind:"tile"},BRICK);strip(p,q,.17,.52,.05,{colour:"7d6a62",kind:"tile"},BRICK);};

  // ==== Bands of three rows of bricks. East of the pool solved from 2022-10-26 and 2023-01-11, the forecourt from 2021-07-22; under the walk 2021-04-28. ====
  for(const [p,q] of [[[14.2,312],[15.6,372]],[[11.9,353.4],[12.9,372.6]],[[23,297.4],[23,369.4]],[[-107.4,302.6],[-107.2,329.6]],[[-113.4,318],[-101.2,313.6]],[[-79.3,376.4],[-80.1,366.8]],[[-75.4,376],[-76.2,366.5]],[[-55.7,370.4],[-56,365.4]],[[-49.4,370],[-49.7,365]],[[-37.4,366.8],[-36.9,374.6]],[[-20.6,365.6],[-20.1,372.4]],[[-3.4,364.4],[-2.9,371]],[[-66,381.6],[-14,377.8]]])band(p,q);
  // Four thin ribs of steel that lead the blind along the walk.
  along([[-95.3,364.8],[-84,368.2],[-76,369.4],[-46.6,367.8],[-6,365.8]],(p,q)=>{for(let i=0;i<4;i++)strip(p,q,-.135+i*.08,-.105+i*.08,.057,{colour:"b5b2a8",kind:"metal"});});

  // ==== The way in: marks on the road, the pale strip along the hedge with its dark and brown inlays. ====
  const mark=(p,q,w,c="d6d4cc")=>strip(p,q,-w/2,w/2,.057,{colour:c,kind:"mark",dirt:.8}),EDGE=[[-47.4,299],[-54,302.4],[-58.7,306.6],[-62.4,310.6],[-66.7,314.5],[-79.6,322.8]];
  // 「慢 SLOW」 for who drives in, a white line across the mouth with short strokes, two yellow lines along the bricks (2017-11-25, 2022-10-19).
  const paint=(p,to,w,l,draw)=>{const n=Math.hypot(...to),f=[to[0]/n,to[1]/n],r=[-f[1],f[0]],at=(a,b)=>[p[0]+r[0]*a+f[0]*b,p[1]+r[1]*a+f[1]*b];return draw((a,b,c,d,k)=>mark(at(a*w,b*l),at(c*w,d*l),k));};
  const glyphs={S:[[.9,.85,.1,.85],[.1,.85,.1,.5],[.1,.5,.9,.5],[.9,.5,.9,.1],[.9,.1,.1,.1]],L:[[.1,.9,.1,.1],[.1,.1,.9,.1]],O:[[.1,.9,.9,.9],[.9,.9,.9,.1],[.9,.1,.1,.1],[.1,.1,.1,.9]],W:[[.05,.9,.28,.1],[.28,.1,.5,.7],[.5,.7,.72,.1],[.72,.1,.95,.9]],慢:[[.14,.98,.14,.02],[.02,.7,.04,.45],[.26,.8,.24,.55],[.4,.98,.9,.98],[.4,.98,.4,.7],[.9,.98,.9,.7],[.4,.84,.9,.84],[.4,.7,.9,.7],[.36,.62,.94,.62],[.36,.62,.36,.42],[.94,.62,.94,.42],[.36,.42,.94,.42],[.55,.62,.55,.42],[.75,.62,.75,.42],[.4,.32,.88,.32],[.88,.32,.34,.02],[.46,.26,.96,.02]]};
  {const to=[-.72,.69],r=[-to[1],to[0]],base=[-65.6,307.4];[..."SLOW"].forEach((g,i)=>paint([base[0]+r[0]*(i*.62-1.25),base[1]+r[1]*(i*.62-1.25)],to,.46,1.5,d=>glyphs[g].forEach(s=>d(...s,.1))));paint([base[0]+r[0]*-.75+to[0]*2,base[1]+r[1]*-.75+to[1]*2],to,1.5,1.9,d=>glyphs.慢.forEach(s=>d(...s,.09)));}
  mark([-65.6,302.6],[-59.4,307],.12);for(let i=0;i<6;i++){const p=between([-65.6,302.6],[-59.4,307],(i+.5)/6);mark(p,[p[0]+.36,p[1]-.5],.1);}
  for(const k of [.28,.5]){const l=[[-48.4,298.9],[-54.2,302.1],[-58.9,306.3]];along(l,(p,q)=>{const n=far(p,q),o=e=>[e[0]+(q[1]-p[1])/n*k-.1,e[1]-(q[0]-p[0])/n*k];mark(o(p),o(q),.09,"c99a25");});}
  along(EDGE,(p,q,i)=>{const n=far(p,q),t=[(q[0]-p[0])/n,(q[1]-p[1])/n],m=[t[1],-t[0]];strip(p,q,-.08,.1,.054,{colour:"8c8980",kind:"stone"},[1,1]);if(i>1)for(let s=1;s<n-.8;s+=2.9){const a=[p[0]+t[0]*s,p[1]+t[1]*s];strip(a,[a[0]-m[0]*1.75,a[1]-m[1]*1.75],-.2,.2,.057,{colour:"7d6a62",kind:"tile"},BRICK);const b=[a[0]+t[0]*1.3-m[0]*.6,a[1]+t[1]*1.3-m[1]*.6];strip(b,[b[0]-m[0]*.7,b[1]-m[1]*.7],-.35,.35,.057,{colour:"6c6a66",kind:"tile"},[.49,.24]);}});

  along([[-117.2,331],[-114.2,331.3],[-108,330.4],[-101,330],[-94,330]],(p,q)=>strip(p,q,-.08,.08,.054,{colour:"9a968c",kind:"stone"}));
  // ==== Posts with a slanting top along the drive (2022-05-04), the booth, lanterns on the walls of the beds. ====
  for(const [x,z] of [[-119.2,336.3],[-113.4,337.7],[-108.9,337.6],[-103.6,337.1],[-99.5,336.9],[-95,336.6]]){const F=facing([x,z],[-.3,-1]);F.pipe([[.5,0,0],[.5,.94,0]],.075,{colour:"4d4c4a",kind:"metal",sides:12});F.pipe([[.5,.94,-.012],[.5,1.02,-.05]],[.075,.03],{colour:"55534f",kind:"metal",sides:12,cap:true});F.box(.46,.54,.8,.84,.06,.082,{colour:"d9d6cc",kind:"paint",small:true});}
  {const F=wall([-87.4,338.6],[-85.2,338.2]),o={colour:"8b8a84",kind:"paint",dirt:.4};F.box(0,F.L,0,1.02,-1.7,0,{...o,skip:""});F.box(0,F.L,1.95,2.3,-1.8,.1,{...o,skip:""});for(const u of [0,F.L-.12])for(const w of [-1.7,-.12])F.box(u,u+.12,1.02,1.95,w,w+.12,{...o,skip:""});F.box(.12,F.L-.12,1.02,1.95,-1.58,-.12,{colour:"39444a",kind:"glass",skip:"",dirt:.2});}
  for(const [x,z,y] of [[-94.8,329,.92],[-99.4,329.2,.92]]){const F=facing([x,z],[0,1]);F.box(.36,.64,y-.42,y-.16,.02,.1,{colour:"3b342c",kind:"metal",skip:"",small:true});F.box(.39,.61,y-.4,y-.2,.1,.12,{colour:"ffc05a",kind:"lamp",skip:"",small:true});}
  // The name over the way in, black letters that stand on the tiles (2022-05-04).
  {const F=wall([-89.5,337.2],[-102,343.9]),ink="#1d1a19";F.sign(5.6,11.6,3.7,5.9,{w:.07,deep:.014,ground:null,px:150,draw:(c,w,h)=>{const k=w/6;c.save();c.translate(w*.47,h*.42);c.rotate(-.185);c.fillStyle=ink;c.font=`700 ${.62*k}px "Kaiti TC","STKaiti","KaiTi",serif`;[..."香港文化中心"].forEach((g,i)=>c.fillText(g,(i-2.5)*.66*k,0));c.restore();letter(c,w,h,["HONG KONG CULTURAL CENTRE",.5,.8,.17,ink,{serif:true,weight:700,fit:.98}]);}});}
  // The stairs from the way in up to the deck.
  for(let i=0;i<19;i++){const z=343.4+i*.3,y=.173*(i+1);flat([[-104.4,z],[-100.9,z],[-100.9,z+.31],[-104.4,z+.31]],y,{colour:"7f6156",kind:"stone",dirt:.3});wall([-100.9,z],[-104.4,z]).plane(0,3.5,y-.173,y,0,{colour:"5e473f",kind:"stone",dirt:.3});}
  skirt([[-104.5,343.4],[-104.4,343.4],[-104.4,349.2],[-104.5,349.2]],0,3.1,{colour:"a88d80",kind:"tile"});for(const x of [-104.3,-101])wall([x,343.4],[x,349.1]).pipe([[0,1.05,0],[5.7,4.3,0]],.05,{colour:STEEL,kind:"metal",sides:8});

  // ==== The beds of the forecourt: cream stone with a broad top towards the setts, earth inside (2021-07-22). ====
  const soil={colour:"4a4a2e",kind:"pebble",dirt:.2},edge=pts=>along(pts,(p,q)=>{const F=wall(p,q);F.box(0,F.L,0,.44,-.3,0,{colour:"aaa294",kind:"stone",dirt:.5,skip:"b"});F.box(-.03,F.L+.03,.42,.52,-.42,.05,{colour:"bfb7a8",kind:"stone",dirt:.35,skip:""});});
  flat(EAST,.4,soil);flat(WEST,.4,soil);edge([[-100,328.8],[-100.6,310.2],[-95.2,305.5],[-73.6,304.6]].reverse());edge([[-128.4,309],[-127.7,306.6],[-118.5,306.2],[-114.6,311.3],[-114.6,328.6]]);

  // Low rows: dark red grass before the hedges, clipped green along the wall of the garden and the edge of the deck, dark leaves between the wing and the ramp.
  const RED=["5a2f3a","6d3a44","4a2830","7a4a4e"],DARK=["2c4022","38502a","24361c","455c30"],row_=(pts,y,h,w,colour,tones,thick=16)=>along(pts,(p,q)=>{const F=wall(p,q);F.box(0,F.L,y,y+h*.75,-w/2,w/2,{colour,kind:"pebble",dirt:.35,skip:"u"});F.leaves(.05,F.L-.05,y+h*.55,0,{high:h*.6,wide:w*1.15,n:Math.round(F.L*thick),tones,size:1.2});});
  row_([[-95.4,306],[-100.1,310.4],[-99.6,328]],.4,.7,.6,"4a2c30",RED);row_([[-115.1,327.6],[-115.1,311.5],[-118.7,306.8]],.4,.7,.6,"4a2c30",RED);
  row_([[-73.6,365.2],[-43.2,363]],.55,.7,.9,"33451f",["4a6a2c","5a7a34","3a5526","6b8a3c"]);row_([[-68,358.4],[-84.6,373.8]],3.4,.6,.7,"2e401f",DARK);
  for(const [p,q] of [[[-63,353.2],[-46,351.9]],[[-63,354.6],[-46,353.2]]])row_([p,q],.02,.6,1.1,"2a3a1e",DARK);

  // ==== The ramp behind the museum: rails of four tubes, a handrail and lights along the tiled wall, a plate of studs at its foot (2022-10-26). ====
  const tubes=(a,b,y0,y1,vs,step=1.7)=>{const F=wall(a,b),n=Math.max(1,Math.round(F.L/step)),y=t=>y0+(y1-y0)*t,o={colour:STEEL,kind:"metal",dirt:.25};for(const v of vs)F.pipe([[0,y(0)+v,0],[F.L,y(1)+v,0]],v===Math.max(...vs)?.026:.017,{...o,sides:7});for(let i=0;i<=n;i++)F.pipe([[F.L*i/n,y(i/n),0],[F.L*i/n,y(i/n)+Math.max(...vs),0]],.022,{...o,sides:7});};
  tubes([-66,358.2],[-44.8,356.6],.02,1.65,[.25,.5,.75,1]);{const F=wall([-66,359.95],[-44.8,358.36]);F.pipe([[0,.9,.05],[F.L,2.5,.05]].map(([u,v])=>[u,v,-.1]),.024,{colour:STEEL,kind:"metal",sides:7});for(let i=1;i<9;i++){const u=F.L*i/9,y=1.63*i/9;F.box(u-.16,u+.16,y+.52,y+.66,-.06,-.02,{colour:"ffb84e",kind:"lamp",skip:"",small:true});}}
  lay([[-66.7,358.5],[-65.8,358.4],[-65.7,359.6],[-66.6,359.7]],.075,{colour:"5f534b",kind:"tile"},[1.2,.6]);tubes([-63.8,355.4],[-45,354],2.62+.7,1.65+.98,[.12,.3]);
  tubes([-67.2,358],[-85.6,374.9],3.76,3.76,[.35,.72]);
  // Two white marbles in the garden (2021-04-28). Who made them was not found.
  {const o={colour:"dcd8cd",kind:"plaster",dirt:.25,sides:14,cap:true},F=facing([-64.6,363.8],[.2,1]);F.pipe([[.5,.5,0],[.44,1.5,0],[.4,2.5,0]],[.42,.3],o);F.pipe([[.4,2.4,0],[.38,2.86,0]],[.3,.12],o);F.pipe([[-.1,1.15,.35],[1.5,.75,.1]],.3,o);const E=facing([-49.4,362.8],[0,1],1);E.box(.1,.9,.5,2.5,-.22,.22,{colour:"dcd8cd",kind:"plaster",dirt:.25,skip:""});E.pipe([[.9,1.9,0],[1.3,2.6,0]],[.24,.1],o);}

  // ==== Before the Museum of Art: grass in squares, boxes of concrete, arched benches, white pebbles, lamps with a slanting disc (2020-01-15, 2021-04-28). ====
  const green=ring=>lay(ring,.075,{colour:"4a512c",kind:"pebble",dirt:.35},[2.6,2.6]);
  for(const r of [[[-69.6,372.2],[-60.6,371.5],[-60.4,376.5],[-69.2,377.1]],[[-54,371.2],[-44.8,370.5],[-44.5,375.4],[-54,376.1]],[[-27,374.2],[-18,373.6],[-17.7,377.6],[-26.7,378.2]],[[-12,371.6],[-2,370.8],[-1.7,374.6],[-11.7,375.4]]])green(r);
  lay([[-60.6,371.5],[-54,371.1],[-54,376.1],[-60.4,376.5]],.054,{colour:"77766f",kind:"pebble",dirt:.3});lay([[-69.2,377.1],[-44.5,375.4],[-44.4,376.7],[-69.1,378.4]],.057,{colour:"b9b5aa",kind:"pebble",dirt:.05},[2,2]);for(const [x,z,r] of [[-50.6,374.4,.55],[-54.2,371.5,.4],[-66.8,375,.55],[-63.1,371.6,.4]]){lay(Array.from({length:12},(_,i)=>[x+r*Math.cos(i*PI/6),z+r*Math.sin(i*PI/6)]),.09,{colour:"b9b5aa",kind:"pebble",dirt:.05},[2,2]);}lay([[-57.7,374.1],[-55.9,374],[-55.8,375.7],[-57.6,375.8]],.062,{colour:"8f7a62",kind:"plaster",dirt:.3});
  const crate=(x,z,w,d,h)=>{const F=facing([x,z],[.07,1],w),y=rise(x,z);F.box(0,w,y+.08,y+h,-d/2,d/2,{colour:pick(["98968f","a09d95","8f8d87"]),kind:"plaster",dirt:.35,skip:"ut"});for(const e of [.12,w-.42])F.box(e,e+.3,y,y+.08,-d/2+.05,d/2-.05,{colour:"6d6b66",kind:"plaster",small:true,skip:"ut"});flat([[x-w/2,z-d/2],[x+w/2,z-d/2],[x+w/2,z+d/2],[x-w/2,z+d/2]],y+h-.05,{colour:"55632f",kind:"pebble",dirt:.2});F.leaves(.08,w-.08,y+h-.04,0,{high:.16,wide:d*.8,n:Math.round(w*d*16)});};
  for(const [x,z,w,d,h] of [[-59.5,375.7,1.8,1.2,.45],[-59.5,374.4,1.6,1.1,.72],[-57,373.2,1.8,1.2,.45],[-57,371.95,1.6,1.1,.72],[-37.2,375.4,2.2,1.2,.45],[-35,375.2,1.3,1.3,.72],[-30.4,375.6,1.5,1.5,.5],[-15.6,376.8,2.2,1.2,.45],[-14.4,372.4,1.3,1.3,.72]])crate(x,z,w,d,h);
  const arch=(x,z)=>{const F=facing([x,z],[.07,1],1.5),y=rise(x,z),o={colour:"9d9b94",kind:"plaster",dirt:.3,skip:""};F.box(.1,1.4,y+.4,y+.5,-.3,.3,o);F.box(.04,.14,y,y+.46,-.3,.3,o);F.box(1.36,1.46,y,y+.46,-.3,.3,o);};
  for(const [x,z] of [[-62.6,378.3],[-59.6,378.1],[-55.7,377.7],[-52.8,377.4],[-50.7,377.3],[-48.5,377.1],[-24.6,379.4],[-20.8,379.2]])arch(x,z);
  for(const [x,z] of [[-72.6,378.2],[-56.4,376.9],[-43.4,376.8],[-22.8,378.8],[-6.8,376]]){const F=facing([x,z],[.6,1]),y=rise(x,z),o={colour:STEEL,kind:"metal"};F.pipe([[.5,y,0],[.5,y+.1,0]],.32,{...o,sides:14,cap:true});F.pipe([[.5,y,0],[.5,y+4.15,0]],.09,{...o,sides:10});F.pipe([[.5,y+4.15,0],[.5,y+5.1,0]],.055,{colour:"fff1d6",kind:"lamp",sides:6});F.pipe([[.5,y+5.1,0],[.5+.02,y+5.14,.015]],[.5,.5],{colour:"dcdcd6",kind:"paint",sides:18,cap:true});F.box(.3,.7,y+3.9,y+4.3,-.16,.16,{colour:"4c4d4c",kind:"metal",small:true,skip:""});}
  {const F=facing([-55.5,376.9],[.4,1]),y=rise(-55.5,376.9),o={colour:"b3242b",kind:"paint",sides:10};F.pipe([[.5,y,0],[.5,y+.62,0]],.1,o);F.pipe([[.5,y+.6,0],[.5,y+.74,0]],[.13,.05],{...o,cap:true});F.pipe([[.3,y+.48,0],[.7,y+.48,0]],.065,{...o,cap:true});}

  // ==== East of the pool: two round screens of dark timber (2023-01-11). ====
  for(const [x,z,r] of [[17,328.8,1.35],[16.9,347.6,1.7]]){const n=Math.round(r*42),y=rise(x,z);for(let i=0;i<n;i++){const a=i/n*2*PI,F=facing([x+r*Math.cos(a),z+r*Math.sin(a)],[Math.cos(a),Math.sin(a)],.16);F.box(0,.14,y,y+2,-.05,0,{colour:pick(["4a332a","55392d","412c25"]),kind:"bark",dirt:.1,small:true,skip:"bu"});}flat(round(x,z,r,r,18),y+1.94,{colour:"3a2a23",kind:"paint"});}
}};
})();
