// 地標四周的地面，由街區鋪：香港演藝學院（hkapa）、灣仔渡輪碼頭（wan-chai-pier）、香港瑞吉酒店（st-regis）。樓、梯級、平台、碼頭甲板和戲院一側的路緣由地標做。
// 地標在地圖上比街面高 .38 米，所以貼着它們的地鋪在 .37 米，由斜面接到街上。照片頁見 studio/districts/wan-chai.md。
// 學院：出口旁的灰褐磚行人路、黃褐路緣、泊位白線、戲院一側高起的深色行人路和淺色斜帶照 2019-03-03 的照片；大樓梯前的深灰人字磚地和最低一級前的淺色路緣照 2022-11-15 的照片；
// 前庭、花園下層的三角平台、淺色 L 形地面和入口前的粉色地面由 2022-05-04、2025-04-15 的衛星圖讀出；各梯腳的高度取自地標（官方三維模型）。
// 碼頭：入口前灰帶粉褐的石板照 2022-10-13 的照片，範圍和以南褐色行人路由 2022-05-04 的衛星圖讀出，黃色引路帶照 2020-07-06 的照片。
// 瑞吉：南面紅褐磚地和車道口、東北面淺色廣場的深色橫帶由 2022-05-04 的衛星圖和 2019-10-05 的照片讀出，行人廊的淺褐石板照 2019-09-16 的照片。
// 推斷：行人路和泊位的長闊、三角平台牆身的材料、各斜面的長度、引路帶的走線、廣場橫帶的闊度。
(window.HK_WC_SIDES??={}).aprons={cuts:[],shrubs:[],make(kit){
  const K=window.HK_WC_KIT(kit),{street}=kit,{far,wall,area}=K,UP=.38,G=UP-.01,UPWARD=[0,1,0];
  const sheet=(pts,colour,kind,o={})=>street.tilt(pts.map(([x,z,y])=>[x,-z,y]),{colour,kind,dirt:.5,...o},UPWARD);
  // A closing face under the edge p-q, turned away from the point `from`.
  const side=(p,q,from,colour="9b958a")=>{const L=far(p,q);if(L<.05)return;const w=[-(q[1]-p[1])/L,(q[0]-p[0])/L],k=w[0]*(p[0]-from[0])+w[1]*(p[1]-from[1])>0?1:-1;
    street.tilt([[p[0],-p[1],0],[q[0],-q[1],0],[q[0],-q[1],q[2]],[p[0],-p[1],p[2]]],{colour,kind:"stone",dirt:.8},[w[0]*k,0,w[1]*k]);};
  // A slope from the edge p-q, `long` metres outwards (x by the run of z), from height y down to the street, with closed sides.
  const slope=(p,q,long,y,colour,kind,o)=>{const L=far(p,q),n=[(q[1]-p[1])/L,-(q[0]-p[0])/L],a=[p[0]+n[0]*long,p[1]+n[1]*long,.04],b=[q[0]+n[0]*long,q[1]+n[1]*long,.04];
    sheet([[...p,y],[...q,y],b,a],colour,kind,o);if(!o?.open){side([...p,y],a,q);side(b,[...q,y],p);}};
  // ---- The drive: s runs along the wall of the teaching block from the court to Gloucester Road, d across to the theatre. ----
  const A=[-377.8,36.7],B=[-306.1,112.5],L=far(A,B),t=[(B[0]-A[0])/L,(B[1]-A[1])/L],n=[t[1],-t[0]],END=L+8,level=s=>s<L-1?G:G-(G-.03)*(s-L+1)/9;
  const at=(s,d,lift=0)=>[A[0]+t[0]*s+n[0]*d,A[1]+t[1]*s+n[1]*d,level(s)+lift];
  const strip=(s0,s1,d0,d1,lift,colour,kind,o)=>{const cut=[s0,...(s0<L-1&&s1>L-1?[L-1]:[]),s1];for(let i=1;i<cut.length;i++)sheet([at(cut[i-1],d0,lift),at(cut[i],d0,lift),at(cut[i],d1,lift),at(cut[i-1],d1,lift)],colour,kind,o);};
  const TAR="4b4a48",WIDE=12.25,white=(s0,s1,d0,d1)=>strip(s0,s1,d0,d1,.026,K.WHITE,"paint",{dirt:.6});
  strip(0,END,0,WIDE,0,TAR,"asphalt");side(at(END,0,.13),at(L,0,.13),at(L,5));side(at(L,WIDE),at(END,WIDE),at(L,5));
  // The court by Fenwick Pier Street and its slope down to the road.
  {const ring=[at(0,0),[-381,32.5],[-389.5,26],[-389,17],[-383,12.8],[-362,13.4],[-345,10.6],[-347,21.5],[-355.2,28.4],[-356,41.7],at(0,WIDE)].map(([x,z])=>[x,z]),T=window.THREE;
    for(const k of T.ShapeUtils.triangulateShape(ring.map(p=>new T.Vector2(...p)),[]))sheet(k.map(i=>[...ring[i],G]),TAR,"asphalt");
    for(let i=1;i<6;i++){const p=ring[i+1],q=ring[i],F=wall(p,q);F.box(0,far(p,q),0,G+.1,-.08,.08,{colour:"a5a096",kind:"stone",dirt:.7});}
    sheet([[-345,10.6,G],[-347,21.5,G],[-333,14.3,.03],[-333,8,.03]],TAR,"asphalt");side([-333,8,.03],[-345,10.6,G],[-345,15]);side([-347,21.5,G],[-333,14.3,.03],[-345,15]);
    for(let x=-364;x>-382;x-=2.6)sheet([[x,14.2,G+.026],[x+.1,14.2,G+.026],[x+.1,19.2,G+.026],[x,19.2,G+.026]],K.WHITE,"paint",{dirt:.6});}
  // Under the roof a strip for walking, level with the drive; outside it the brick walk with its kerb, and parallel bays.
  strip(1,L-1,.03,2.7,.03,"77736c","stone",{dirt:.8});
  strip(L-1,END,.03,2.6,.13,"80776d","stone",{dirt:.6});for(let s=L+.6;s<END-.4;s+=2.4)strip(s,s+.4,.03,2.6,.156,"5f574f","tile",{dirt:.6});
  strip(L-1,END,2.6,2.84,.145,"a39468","stone",{dirt:.7});
  {const q=(s0,s1,d)=>{const a=at(s0,d),b=at(s1,d);street.tilt([[a[0],-a[1],a[2]-.02],[b[0],-b[1],b[2]-.02],[b[0],-b[1],b[2]+.145],[a[0],-a[1],a[2]+.145]],{colour:"a39468",kind:"stone",dirt:.8},[n[0],0,n[1]]);};q(L-1,END,2.84);
    for(const [s,k] of [[L-1,-1],[END,1]]){const a=at(s,.03),b=at(s,2.84);street.tilt([[a[0],-a[1],0],[b[0],-b[1],0],[b[0],-b[1],b[2]+.14],[a[0],-a[1],a[2]+.14]],{colour:"a39468",kind:"stone",dirt:.8},[t[0]*k,0,t[1]*k]);}}
  for(const s of [L-10.4,L-4.8,L+.8,L+6.4])white(s,s+.1,3,5.2);white(L-10.4,L+6.5,5.2,5.3);
  // The raised walk along the theatre, behind the kerb of the landmark: dark paviours with pale slanting bands.
  {const p=[-350.4,50.9],q=[-306.5,97.5],w=2.05,o=[p[0]+n[0]*w,p[1]+n[1]*w],r=[q[0]+n[0]*w,q[1]+n[1]*w],M=far(p,q),on=(s,d,y)=>[p[0]+t[0]*s+n[0]*d,p[1]+t[1]*s+n[1]*d,y];
    sheet([on(0,0,UP+.08),on(M,0,UP+.08),on(M,w,UP+.08),on(0,w,UP+.08)],"5a5650","stone",{dirt:.7});side([...o,UP+.08],[...p,UP+.08],q);side([...q,UP+.08],[...r,UP+.08],p);
    for(let s=3;s<M-3;s+=5)sheet([on(s,.12,UP+.106),on(s+.5,.12,UP+.106),on(s+2.3,w-.05,UP+.106),on(s+1.8,w-.05,UP+.106)],"98938a","stone",{dirt:.7});}
  // ---- Feet of the stairs and the main door: paving that rises to the lowest step. ----
  {const grey="5c595b",o={dirt:.6,open:true},p=[-451.9,30.75],q=[-458.15,37.05],a=[-458.29,24.41],b=[-464.54,30.71],l=[-450,28.6],r=[-463.2,37.2],e=[-459.9,38.9];slope(p,q,-9,UP+.44,grey,"pavers",o);
    for(const [t,u,v] of [[p,l,a],[q,b,r],[q,r,e]])sheet([[...t,UP+.44],[...u,.04],[...v,.04]],grey,"pavers",o);side([...q,UP+.44],[...e,.04],r,grey);   // it falls away to both sides as well
    // Round that slope the same bricks lie flat, from the pavement of Fenwick Pier Street to the wall of glass blocks: the ring of the "grey" ground in wan-chai.js, which the next area covers on the map.
    area([l,a,b,r,[-467.5,32.3],[-467.5,24],[-456.1,21.6],[-452.6,20.4],[-451.9,22.6],[-449.2,28.1]],grey,{...o,kind:"pavers",y:.04});
    // The pale kerbstones at the lowest step, .4 m wide.
    sheet([[-451.95,30.8,UP+.465],[-458.15,37.05,UP+.465],[-458.43,36.77,UP+.435],[-452.23,30.52,UP+.435]],"c4c0b6","stone",{dirt:.4});}
  slope([-389.8,99.4],[-396,105.6],5,UP+.09,"a3918a","stone");
  slope([-367.1,110.95],[-379.9,110.55],4.2,G,"a3918a","stone");slope([-357.1,101.45],[-367.1,110.95],4.2,G,"a3918a","stone");
  sheet([[-367.1,110.95,G],[-367.23,115.15,.04],[-364.2,113.99,.04]],"a3918a","stone");
  area([[-393.5,121.6],[-392.3,115],[-388.5,108],[-380.1,110.8],[-380.03,114.75],[-372,115],[-382.5,118],[-383,121.9]],"a3918a",{kind:"stone",y:.036,dirt:.5});
  // ---- Lower garden: a raised triangle of pale paviours before the two short flights, inside an L of light paving. ----
  {const c=[-447.6,54.5],d=[-447.6,79.2],e=[-423.6,79.2],top=UP+1.7;
    area([[-455.3,44.5],[-454.3,46],[-447.6,54],d,e,[-420.5,80.6],[-421,85.4],[-455.6,85.4]],"c1beb4",{kind:"stone",y:.036,dirt:.35});
    area([c,d,e,[-428.6,74.2],[-432,70.4],[-437.5,64],[-441.9,59.6]],"a89c8e",{kind:"tile",y:top,dirt:.5});
    for(const [p,q] of [[c,d],[d,e]]){const F=wall(p,q);F.box(0,far(p,q),0,top-.05,-.12,.12,{colour:"a9a297",kind:"stone",dirt:.9});F.box(0,far(p,q),top-.1,top+.3,-.17,.17,{colour:"b4ada2",kind:"stone",dirt:.5});}}

  // ==== A floor level with a landmark and the slopes round it. `ring` [x, z, width of the slope along the edge that starts here], in metres of the landmark;
  // width 0 is an upright edge. `put` turns the landmark's metres into those of the area. ====
  const apron=(ring,put,floor,ramp=floor,y=G)=>{const T=window.THREE,m=ring.length,turn=Math.sign(ring.reduce((n,p,i)=>{const q=ring[(i+1)%m];return n+p[0]*q[1]-q[0]*p[1];},0)),P=(p,h)=>[...put(p[0],p[1]),h];
    const edge=i=>{const p=ring[i],q=ring[(i+1)%m],l=far(p,q),t=[(q[0]-p[0])/l,(q[1]-p[1])/l],o=[t[1]*turn,-t[0]*turn];return {p,q,t,o,w:p[2],c:p[0]*o[0]+p[1]*o[1]+p[2]};};
    const E=ring.map((_,i)=>edge(i)),outer=E.map((e,i)=>{const b=E[(i+m-1)%m],k=b.o[0]*e.o[1]-b.o[1]*e.o[0];return Math.abs(k)<.05?[e.p[0]+e.o[0]*Math.max(b.w,e.w),e.p[1]+e.o[1]*Math.max(b.w,e.w)]:[(b.c*e.o[1]-e.c*b.o[1])/k,(b.o[0]*e.c-e.o[0]*b.c)/k];});   // where two slopes meet
    for(const k of T.ShapeUtils.triangulateShape(ring.map(p=>new T.Vector2(p[0],p[1])),[]))sheet(k.map(i=>P(ring[i],y)),floor,"stone");
    E.forEach((e,i)=>{const a=outer[i],b=outer[(i+1)%m];if(e.w){sheet([P(e.p,y),P(e.q,y),P(b,.03),P(a,.03)],typeof ramp==="string"?ramp:ramp(i),"stone");return;}
      const inside=P([(e.p[0]+e.q[0])/2-e.o[0],(e.p[1]+e.q[1])/2-e.o[1]],0);side(P(e.p,y),P(e.q,y),inside);side(P(a,.03),P(e.p,y),inside);side(P(e.q,y),P(b,.03),inside);});};
  const stand=(x,z,heading)=>{const a=heading*Math.PI/180,c=Math.cos(a),s=Math.sin(a);return (u,v)=>[c*u-s*v+x,s*u+c*v+z];};

  // ==== 灣仔渡輪碼頭：甲板南邊以外的廣場，和有蓋行人路所在的一條。 ====
  {const put=stand(331.76,-288.33,-6),dot=(a,b,w=.3)=>{const l=far(a,b),n=[-(b[1]-a[1])/l*w/2,(b[0]-a[0])/l*w/2];sheet([[a,1],[b,1],[b,-1],[a,-1]].map(([p,k])=>[...put(p[0]+n[0]*k,p[1]+n[1]*k),G+.026]),"c0963a","stone",{dirt:.4});};
    apron([[-19.35,43.1,0],[19.05,43.1,6],[19.05,63,5],[9.74,63,0],[7.2,80.9,0],[7.4,110.7,5],[2.06,109.9,0],[-9.9,108.9,0],[-6.5,59.3,0],[-6.5,53,5.5],[-19.35,53,6]],put,"8a8480");
    for(const l of [[[-1.8,43.4],[-1.8,70],[1.5,77.2],[2.4,109.4]]])for(let i=1;i<l.length;i++)dot(l[i-1],l[i]);}

  // ==== 香港瑞吉酒店：懸挑下面的行人廊和四周的斜面；門廊自己的地高 .12 米，車道在開口前升上去。 ====
  {const put=stand(190.64,74.11,-4.45),BRICK="84665c",PALE="a79a8b",at=(x,z,y)=>[...put(x,z),y];
    apron([[-17.4,-52.6,4.5],[13.7,-52.6,4.5],[13.7,-1.7,4.5],[33.7,-1.7,0],[33.7,36.4,4.2],[-17.4,36.4,3.8]],put,PALE,i=>i===4?BRICK:"8b8781");
    sheet([at(.3,30.45,UP+.12),at(12.8,30.45,UP+.12),at(12.8,32,G+.03),at(.3,32,G+.03)],PALE,"stone");
    sheet([at(.6,32.5,G+.03),at(12.5,32.5,G+.03),at(12.5,36.4,G+.03),at(.6,36.4,G+.03)],"5d5a57","stone");sheet([at(.6,36.4,G+.03),at(12.5,36.4,G+.03),at(14.2,40.6,.06),at(-.9,40.6,.06)],"5d5a57","stone");
    // The pale square north of the China Resources Building.
    area([[18.3,-44],[56,-44],[56,-9],[34.4,-9],[34.4,-6.3],[18.3,-6.3]].map(p=>put(...p)),"a89b8b",{kind:"stone",y:.036,dirt:.4});for(const z of [-40,-34.5,-29,-23.5,-18,-12.5])area([[18.3,z],[56,z],[56,z+.7],[18.3,z+.7]].map(p=>put(...p)),"5f5b58",{kind:"stone",y:.064,dirt:.4});}
}};
