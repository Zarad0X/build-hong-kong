// 香港演藝學院（地標 hkapa）四周的地面：車道和前庭、兩旁行人路、泊位、大樓梯腳、花園下層、告士打道入口前。樓、梯級、花園平台和戲院一側的路緣由地標做。
// 依據：出口旁的灰褐磚行人路、黃褐路緣、泊位白線、戲院一側高起的深色行人路和淺色斜帶照 2019-03-03 的照片；大樓梯前的深灰褐磚地照 2022-11-15 的照片；
// 前庭、花園下層的三角平台、淺色 L 形地面和入口前的粉色地面由 2022-05-04、2025-04-15 的衛星圖讀出；各梯腳的高度取自地標（官方三維模型）。照片頁見 studio/districts/wan-chai.md。
// 推斷：行人路和泊位的長闊、三角平台牆身的材料、各斜面的長度。
// 地標在地圖上比街面高 .38 米，所以學院的地面鋪在 .37 米，由斜面接到街上。
(window.HK_WC_SIDES??={}).academy={cuts:[],shrubs:[],make(kit){
  const K=window.HK_WC_KIT(kit),{street}=kit,{far,wall,area}=K,UP=.38,G=UP-.01,UPWARD=[0,1,0];
  const sheet=(pts,colour,kind,o={})=>street.tilt(pts.map(([x,z,y])=>[x,-z,y]),{colour,kind,dirt:.5,...o},UPWARD);
  // A closing face under the edge p-q, turned away from the point `from`.
  const side=(p,q,from,colour="9b958a")=>{const L=far(p,q);if(L<.05)return;const w=[-(q[1]-p[1])/L,(q[0]-p[0])/L],k=w[0]*(p[0]-from[0])+w[1]*(p[1]-from[1])>0?1:-1;
    street.tilt([[p[0],-p[1],0],[q[0],-q[1],0],[q[0],-q[1],q[2]],[p[0],-p[1],p[2]]],{colour,kind:"stone",dirt:.8},[w[0]*k,0,w[1]*k]);};
  // A slope from the edge p-q, `long` metres outwards (x by the run of z), from height y down to the street, with closed sides.
  const slope=(p,q,long,y,colour,kind,o)=>{const L=far(p,q),n=[(q[1]-p[1])/L,-(q[0]-p[0])/L],a=[p[0]+n[0]*long,p[1]+n[1]*long,.04],b=[q[0]+n[0]*long,q[1]+n[1]*long,.04];
    sheet([[...p,y],[...q,y],b,a],colour,kind,o);side([...p,y],a,q);side(b,[...q,y],p);};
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
  slope([-451.9,30.75],[-458.15,37.05],-9,UP+.44,"6e655d","stone",{dirt:.8});
  slope([-389.8,99.4],[-396,105.6],5,UP+.09,"a3918a","stone");
  slope([-367.1,110.95],[-379.9,110.55],4.2,G,"a3918a","stone");slope([-357.1,101.45],[-367.1,110.95],4.2,G,"a3918a","stone");
  sheet([[-367.1,110.95,G],[-367.23,115.15,.04],[-364.2,113.99,.04]],"a3918a","stone");
  area([[-393.5,121.6],[-392.3,115],[-388.5,108],[-380.1,110.8],[-380.03,114.75],[-372,115],[-382.5,118],[-383,121.9]],"a3918a",{kind:"stone",y:.036,dirt:.5});
  // ---- Lower garden: a raised triangle of pale paviours before the two short flights, inside an L of light paving. ----
  {const c=[-447.6,54.5],d=[-447.6,79.2],e=[-423.6,79.2],top=UP+1.7;
    area([[-455.3,44.5],[-454.3,46],[-447.6,54],d,e,[-420.5,80.6],[-421,85.4],[-455.6,85.4]],"c1beb4",{kind:"stone",y:.036,dirt:.35});
    area([c,d,e,[-428.6,74.2],[-432,70.4],[-437.5,64],[-441.9,59.6]],"a89c8e",{kind:"tile",y:top,dirt:.5});
    for(const [p,q] of [[c,d],[d,e]]){const F=wall(p,q);F.box(0,far(p,q),0,top-.05,-.12,.12,{colour:"a9a297",kind:"stone",dirt:.9});F.box(0,far(p,q),top-.1,top+.3,-.17,.17,{colour:"b4ada2",kind:"stone",dirt:.5});}}
}};
