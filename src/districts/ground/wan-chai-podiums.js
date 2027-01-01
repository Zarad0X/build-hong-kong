// 灣仔北普通樓近街那一層：大堂、騎樓、外挑花槽、玻璃屏、門和簷篷。每座照它自己的照片，年月寫在旁邊；照片頁見 studio/districts/wan-chai.md。
// 牆的位置由街區樓的輪廓求出（K.face）。推斷：門在牆中間的位置、柱距、花槽和屏風的深度；店舖和會換的廣告不寫字。
(window.HK_WC_SIDES??={}).podiums=(()=>{
// 新鴻基中心外挑花槽、瑞安中心花槽、灣景中心露台的灌木：[x, y, z, 闊, 高, 0]
const row=(a,b,y,every,w,h,kind=0)=>{const L=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.max(1,Math.round(L/every));return Array.from({length:n},(_,i)=>{const t=(i+.5)/n;return [+(a[0]+(b[0]-a[0])*t).toFixed(1),y,+(a[1]+(b[1]-a[1])*t).toFixed(1),w,h,kind];});};
// 會議道北邊行人路外的一排灌木（2025-04-15 衛星圖）。
return {cuts:[],shrubs:[...row([329,-147.3],[357,-152.3],0,1.7,1.9,.9),...row([-552,-238],[-500,-216],0,4.2,2.6,1.1),...row([-560,-214],[-472,-207],0,4.6,2.8,1.2),...row([-122,149.6],[-1,142.3],5.15,2.1,2.5,1),...row([26,180.4],[50,178],0,2.1,2.3,.8),...row([50,178],[146,167.4],0,2.1,2.3,.8),...row([388.4,5.9],[371.4,7.3],6.8,1.15,1.1,.75),...row([370.5,8.6],[376.9,90],6.8,1.15,1.1,.75),...row([396.7,13.6],[390.3,6.9],6.8,1.15,1.1,.75),...row([-172.6,50.9],[-144,48.7],1.25,1.1,1.3,.9),...row([208,126.4],[262,121.6],0,3.3,1.25,1.5),...row([190,128.6],[330,113.6],0,3.1,3.4,.75)],make(kit){
  const K=window.HK_WC_KIT(kit),{pipe,street}=kit,{far,mid,wall,along,facing,face,block}=K,METAL={kind:"metal",dirt:.3};
  // A floor of glass between piers: `every` from pier to pier, a door in the middle, a slab over it. Everything stands out from the block's own wall.
  const lobby=(p,{top=4,pier="8d8a84",wide=.7,every=4.5,glass="33403f",frame="6f7375",fascia=null,canopy=0,tone=pier,from=.6,to=.6,door=1,base=.25,deep=.28}={})=>{const F=face(p),a=from,b=F.L-to,n=Math.max(1,Math.round((b-a)/every)),s=(b-a)/n,m=n>>1;
    for(let i=0;i<=n;i++){const u=a+s*i;F.box(Math.max(0,u-wide/2),Math.min(F.L,u+wide/2),0,top,0,deep,{colour:pier,kind:"stone"});}
    for(let i=0;i<n;i++){const u0=a+s*i+wide/2,u1=a+s*(i+1)-wide/2;if(u1-u0<.5)continue;F.window(u0,u1,i===m&&door?.04:base,top-.25,{deep:0,w:.09,panes:Math.max(2,Math.round((u1-u0)/1.3)),top:.24,frame,glass,curtain:null});if(!(i===m&&door))F.box(u0,u1,0,base,0,.16,{colour:pier,kind:"stone"});else for(const k of [-.35,.35])F.pipe([[(u0+u1)/2+k,.8,.2],[(u0+u1)/2+k,1.5,.2]],.02,{colour:"c9c9c4",sides:5});}
    F.box(0,F.L,top-.25,top+(fascia?.55:.12),0,deep+.06,{colour:fascia??pier,kind:"stone"});
    if(canopy){const u=a+s*(m+.5),w=Math.min(s*1.1,7);F.box(u-w/2,u+w/2,top-.5,top-.25,.1,canopy,{colour:tone,kind:"metal",skip:"b"});F.plane(u-w/2+.3,u+w/2-.3,top-.52,top-.515,canopy*.5,{kind:"lamp",colour:"fff1d2",small:true});}return F;};
  // A covered way: square or round columns before a dark recess that the block paints.
  const arcade=(p,{top=5,every=7,wide=.9,colour="b5ab98",out=.05,round=false,from=.5,to=.5}={})=>{const F=face(p),n=Math.max(1,Math.round((F.L-from-to-wide)/every));for(let i=0;i<=n;i++){const u=from+wide/2+(F.L-from-to-wide)*i/n;if(round)F.pipe([[u,0,out],[u,top,out]],wide/2,{colour,kind:"stone",sides:14});else F.box(u-wide/2,u+wide/2,0,top,out-wide*.6,out+wide*.4,{colour,kind:"stone",skip:"btu"});}return F;};

  // Large panes of dark glass in their frames, out at `out`. What is inside is not seen in the photographs and is not drawn.
  const glazed=(F,u0,u1,v0,v1,{out=1,pane=1.6,frame="6f7375",glass="2f3735",rail=0,wide=.06,rows=[]}={})=>{const n=Math.max(1,Math.round((u1-u0)/pane)),s=(u1-u0)/n,o={colour:frame,...METAL,small:true};
    for(let i=0;i<=n;i++){const u=Math.min(u1-wide,u0+s*i);if(i<n)F.plane(u0+s*i,u0+s*(i+1),v0,v1,out-.06,{kind:"glass",colour:glass,dirt:.1});F.box(u,u+wide,v0,v1,out-.055,out,o);}for(const v of [v0,v1-.08,...(rail?[v0+rail]:[]),...rows])F.box(u0,u1,v,v+.07,out-.055,out+.005,o);};

  // ==== 港灣道。 ====
  // 新鴻基中心（2022-05-06、2023-07-21 放大看）：頂層一圈外挑的石板實牆，下面是內斜的銅灰色底；二樓後退，深色玻璃，樓邊一圈花槽；地面落地深色玻璃配幼白直框，西北角是看得穿的柱廊，方石柱。
  // 推斷：南、東兩面照北面做；玻璃後面看不清，不畫；門的位置看不到，只留分格。
  {const R=[[375.6,94.3],[446.6,73.4],[425.7,1.4],[412.8,2.5],[406.3,11.7],[397.5,12.4],[389.6,4.4],[368.5,6.1]],n=R.length,inset=d=>R.map((c,i)=>{const a=R[(i+n-1)%n],g=R[(i+1)%n],l=far(a,c),m=far(c,g),p=[(c[1]-a[1])/l,(a[0]-c[0])/l],q=[(g[1]-c[1])/m,(c[0]-g[0])/m],k=1+p[0]*q[0]+p[1]*q[1];return [c[0]+(p[0]+q[0])*d/k,c[1]+(p[1]+q[1])*d/k];});
    const S="b3a79c",stone={colour:S,kind:"stone"},low=inset(1.5),band=inset(.5),deep=inset(2.7),lip=inset(1.5),pier=inset(2),under=(ring,y,c)=>{for(const t of window.THREE.ShapeUtils.triangulateShape(ring.map(([x,z])=>new window.THREE.Vector2(x,z)),[]))street.tilt([...t,t[2]].map(i=>[ring[i][0],-ring[i][1],y]),{colour:c,kind:"stone",dirt:.4},[0,-1,0]);};
    // The open corner has a ceiling; the outline of its back wall is that of the block (facts of wan-chai-blocks.js).
    under([band[5],band[6],band[7],[371.3,22.9],[375.4,22.6],[374.6,12.5],[389.4,11.3]],4.57,"7d756b");
    R.forEach((_,i)=>{const j=(i+1)%n,F=wall(R[i],R[j]),G=wall(low[i],low[j]),D=wall(deep[i],deep[j]),B=wall(band[i],band[j]),north=i===6,west=i===7,mouth=i===2,out=[R[i][1]-R[j][1],R[j][0]-R[i][0]];
      // The sloping underside of the parapet, then level to the glass; over the mouth of the footbridge it stays up.
      {const c=far(R[2],[417,2.16])/F.L,w=2.5/F.L,down=(a,b,pts)=>street.tilt([[a,0],[b,0],[b,1],[a,1]].map(([s,k])=>{const [ring,y]=pts[k],p=mid(ring[i],ring[j],s);return [p[0],-p[1],y];}),{colour:"8f7f70",kind:"stone",dirt:.3},[out[0]*.01,-1,out[1]*.01]);
        for(const [a,b] of mouth?[[0,c-w],[c+w,1]]:[[0,1]]){down(a,b,[[R,10.7],[lip,9.3]]);down(a,b,[[lip,9.3],[deep,9.3]]);}if(mouth)down(c-w,c+w,[[R,10.69],[deep,10.69]]);}
      for(let u=1.5;u<F.L-.4;u+=1.5)F.box(u-.012,u+.012,10.75,13.85,.002,.012,{colour:"8d8378",kind:"paint",small:true});
      // Upper floor: dark glass behind, low dark panels at its foot, slender posts.
      glazed(D,.1,D.L-.1,6.75,9.35,{out:.17,pane:2.1,frame:"5b5f5e",glass:"2c3331",rail:.75});
      if(!mouth)F.box(.6,F.L-.6,6.7,6.82,-1.9,-.62,{colour:"4a4136",kind:"stone",skip:"b"});
      // Street level: glass between piers.
      const a=north?G.L:west?15.4:.1,b=G.L-.1;if(b-a>1){glazed(G,a,b,.32,4.5,{out:.14,pane:2.3,frame:"dcdad2",glass:"343b37",wide:.05});G.box(a,b,0,.32,0,.2,stone);}
      const k=Math.max(1,Math.round((F.L-5.6)/10.4)),P=wall(pier[i],pier[j]);for(let m=0;m<(north?1:k);m++){const u=m*P.L/k;if(!m&&(i===4||i===5))continue;const q=P.P(u,0,0),H=facing([q[0],q[2]],out);for(const [v0,v1] of [[0,4.62],[6.68,9.5]])H.box(.5-.8,.5+.8,v0,v1,-.8,.8,{...stone,skip:"tu"});}});
    // The inner walls of the open corner: glass towards the hall, and the red-brown canopy over an entrance on the west (its name cannot be read).
    for(const [p,q] of [[[389.4,11.3],[374.6,12.5]],[[374.6,12.5],[375.4,22.6]]]){const F=wall(p,q);glazed(F,.1,F.L-.1,.05,4.5,{out:.08,pane:2.3,frame:"8d8a84",glass:"2c3230",rail:2.5});}
    {const F=wall([374.6,12.5],[375.4,22.6]);F.box(3.2,9.4,2.75,3.55,.1,2.6,{colour:"7a2f24",kind:"paint",skip:"b"});for(const u of [4.6,6.2,7.8])F.box(u,u+.06,.05,2.6,.08,.16,{colour:"c9c6bd",...METAL});}
    // Two leaves of a door where the footbridge meets the upper glass (推斷：門的樣子).
    {const F=wall(R[2],R[3]),c=far(R[2],[417,2.16]);for(const u of [-.95,.03])F.box(c+u,c+u+.92,7.02,9.2,-2.58,-2.5,{colour:"20272a",kind:"glass",skip:"b"});for(const u of [-1.02,-.03,.95])F.box(c+u,c+u+.07,7,9.25,-2.58,-2.46,{colour:"a9adae",...METAL});}
    // Name of the building on the northern parapet (2022-05-06).
    {const F=wall(R[6],R[7]);F.sign(3,F.L-2.2,11.1,13.5,{w:.06,deep:.03,ground:null,lines:[["SUN HUNG KAI CENTRE",.5,.3,.36,"#4b443e",{weight:600}],["新鴻基中心",.5,.76,.4,"#4b443e",{weight:600}]]});}
    // The fountain in the notch (2023-07-21): a low marble kerb, dark water, three steps with brown edges.
    {const [a,b,c,d]=[[391.2,4.9],[397.7,11.4],[406,10.7],[411.6,2.9]];K.area([a,b,c,d],"2f3c3d",{y:.2,kind:"glass",dirt:.1});const F=wall(d,a);F.box(0,F.L,0,.55,-.45,.05,{colour:"cfc9bc",kind:"stone",skip:"b"});F.box(0,F.L,0,.55,-.46,-.45,{colour:"b5ada0",kind:"stone",skip:"ftblr"});
      for(let i=0;i<3;i++){const e=3.4-i*.9,y=.45+.42*i,q=wall([401.8+e,8.2+.1*i+1.2],[401.8-e,8.9+.1*i+1.2]);q.box(0,q.L,i?y-.42:.24,y,-1.1+i*.2,1.9-i*.5,{colour:i%2?"8a7a58":"9b9482",kind:"stone",skip:"b"});}}}
  {const q=[[379,10.6,16.6],[396,9,16.6],[397.6,26,16.6],[380.6,27.6,16.6]],t=[[385.4,14,34],[396.4,13,34],[397.4,26,34],[386.4,27,34]];q.forEach((a,i)=>{const j=(i+1)%4,P=[a,q[j],t[j],t[i]].map(([x,z,y])=>[x,-z,y]),n=[(a[0]+q[j][0])/2-388.4,.2,-((a[1]+q[j][1])/2-18.4)];street.tilt(P,{kind:"glass",colour:"6d5638",dirt:.1},n);
      for(let k=0;k<=7;k++){const s=k/7,c=[mid(a,q[j],s),mid(t[i],t[j],s)];pipe([[c[0][0],16.6,c[0][1]],[c[1][0],34,c[1][1]]],.07,{colour:"3b3129",sides:4});}for(let k=0;k<=8;k++){const s=k/8,l=mid(a,t[i],s),r=mid(q[j],t[j],s),y=16.6+17.4*s;pipe([[l[0],y,l[1]],[r[0],y,r[1]]],.07,{colour:"3b3129",sides:4});}});block([388.6,18.6],18.4,18.4,-5,13.4,16.6,{colour:"b3ada2",kind:"stone"});}
  // 灣景中心（2022-05-06 放大看）：成對的米灰石方柱，中間嵌兩支灰鋼；柱後三米多是有蓋通道，深藍色的店面牆和石柱；上面灰色鋼樑、綠玻璃樓邊，露台邊一排高矮不一的灰色直板夾透明玻璃，裏面是紅褐石柱和深色玻璃。
  {const F=wall([354,7.9],[304.8,11.7]),G=face([330,13.7]),pairs=Math.round(F.L/8.2),s=(F.L-2.6)/pairs;street.tilt([[354,7.9],[304.8,11.7],[305.1,15.6],[354.3,11.8]].map(([x,z])=>[x,-z,4.87]),{colour:"6a6864",kind:"panel",dirt:.4},[0,-1,0]);
    for(let i=0;i<=pairs;i++){const u=.1+s*i;for(const k of [0,1.5])F.box(u+k,u+k+.9,0,5.6,-.8,.72,{colour:"b5ab9c",kind:"stone",skip:"btu"});for(const k of [1,1.3])F.pipe([[u+k,0,.5],[u+k,10,.5]],.09,{colour:"8f9597",...METAL,sides:8});}
    const m=Math.round(G.L/4.1);for(let i=0;i<m;i++){const a=G.L*i/m,b=G.L*(i+1)/m;G.box(a,a+.8,.02,4.88,0,.35,{colour:"9a9084",kind:"stone",skip:"b"});if(i%3===1)G.box(a+.8,b,.02,4.88,.02,.08,{colour:"1e2c48",kind:"panel",skip:"b"});else{G.box(a+.8,b,3.5,4.88,.02,.1,{colour:"1e2c48",kind:"panel",skip:"b"});glazed(G,a+.8,b,.05,3.5,{out:.12,pane:1.5,frame:"4a4d4e",glass:"262d30"});}}
    F.box(0,F.L,4.84,5.5,-.2,.7,{colour:"7d8284",kind:"metal",skip:"b"});F.box(0,F.L,5.5,6.55,.3,.6,{colour:"6f9a88",kind:"panel",skip:"b"});
    // The edge of the terrace: green glass up to 7.3 m, separate uprights 1.9 m apart that one can look between, every fifth broader and taller.
    const n=Math.round(F.L/1.9);for(let i=0;i<=n;i++){const u=.15+(F.L-.3)*i/n,big=i%5===2;F.box(u-(big?.2:.11),u+(big?.2:.11),5.6,big?10.1:9.45,.62,.84,{colour:big?"8f9597":"a6acae",kind:"metal",skip:"u",dirt:.3});}F.box(0,F.L,6.55,7.3,.3,.6,{colour:"6f9a88",kind:"panel",skip:"b"});F.box(0,F.L,7.3,7.38,.2,.66,{colour:"c9cac4",kind:"stone",skip:"b"});
    for(let u=4;u<F.L;u+=8)F.box(u-.9,u+.9,6.5,11.1,-4.4,-2.9,{colour:"8a5f4e",kind:"stone",skip:"u"});}
  // The restaurants behind the terrace: dark glass and frames, the red stone piers between (2022-05-06).
  {const F=wall([348.5,14.4],[311.2,17.2]);for(let i=0;i<5;i++)glazed(F,.3+7.4*i,7.3+7.4*i,6.65,11.05,{out:.9,pane:1.75,frame:"2e2c2a",glass:"232a2a",rail:2.7});F.sign(1.2,5.4,9.5,10.5,{w:.98,deep:.03,ground:"1d1f20",lines:[["FRITES",.5,.5,.62,"#d9a441",{weight:700}]]});}
  // 平台東、南兩邊的矮牆，在告士打道天橋和港灣道天橋接上來的地方斷開。
  for(const [p,q] of [[[360.55,92.3],[354.1,8.4]],[[311.8,100.7],[356.4,97.45]]]){const F=wall(p,q);F.box(0,F.L,6.6,7.1,-.3,0,{colour:"b9ab98",kind:"stone",skip:"b"});}
  // 鷹君中心、海港中心平台南面（2022-10）：黑框大玻璃，深色石柱。
  for(const p of [[230,-4]])lobby(p,{top:5.2,pier:"3a3634",every:5.2,wide:.8,glass:"4a5557",frame:"2b2a2a",canopy:2.2,tone:"2f2e2f"});
  // 華潤大廈、瑞吉酒店平台北面（2021-04、2023-07）：黑石，兩層深色橫帶。
  lobby([262,64],{top:4.5,pier:"2f3032",every:6,wide:.9,glass:"59665f",frame:"85888a",canopy:2.6,tone:"b9bcbc"});
  // 港灣消防局（2022-11）：五道紅色摺門，灰框，二、三樓紅色橫樑，頂有紅欄。
  {const F=face([0,35]),a=Math.max(.8,F.L*.24),w=(F.L-a-.8)/5;for(let i=0;i<5;i++){const u0=a+w*i+.28,u1=a+w*(i+1)-.28;F.box(u0,u1,.02,4.3,.02,.14,{colour:"a51d22",kind:"shutter"});for(let k=1;k<4;k++)F.box(u0+(u1-u0)*k/4-.03,u0+(u1-u0)*k/4+.03,.02,4.3,.14,.19,{colour:"7d1519",kind:"paint"});F.box(u0+.3,u1-.3,2.5,2.66,.14,.16,{colour:"e6d6d2",kind:"paint",small:true});F.box(u1,u1+.56,0,4.6,0,.35,{colour:"646c70",kind:"stone"});}
    F.box(a-.3,F.L,4.5,5.7,0,.5,{colour:"646c70",kind:"stone"});for(const [t,c,l] of [["KONG WAN FIRE STATION",.36,11],["港灣消防局",.76,6]])F.sign(F.L*c-l/2,F.L*c+l/2,4.7,5.5,{w:.52,deep:.03,ground:null,lines:[[t,.5,.5,.8,"#dcdbd6",{weight:600}]]});for(const v of [7.4,10.6])F.box(a,F.L-.6,v,v+.42,0,.3,{colour:"a32a2b",kind:"paint"});for(let i=0;i<=5;i++)F.box(a+w*i-.16,a+w*i+.16,5.7,11,0,.24,{colour:"a32a2b",kind:"paint"});F.box(0,F.L,14.8,14.9,.04,.12,{colour:"a32a2b",kind:"metal",skip:""});for(let u=.2;u<F.L;u+=1.2)F.box(u-.03,u+.03,13.8,14.85,.05,.1,{colour:"a32a2b",kind:"metal",small:true});}
  for(const x of [-7,-3.6,-.2,3.2]){const k=K.kerb([x,31.6],1.1).at;pipe([[k[0],0,k[1]],[k[0],11,k[1]]],[.07,.035],{colour:"c3c7c8",sides:8,cap:true});}
  // 灣仔政府大樓（2022-06、2024-09）：大堂兩層高，黑色玻璃斜頂，兩邊白色實牆。
  {const F=face([-61,51]),a=F.L*.22,b=F.L*.8;F.slope(a,b,6.4,4.6,10.2,.1,{kind:"glass",colour:"39464c",dirt:.1});for(let i=0;i<=8;i++){const u=a+(b-a)*i/8;F.pipe([[u,6.45,4.62],[u,10.25,.12]],.06,{colour:"222628",sides:4});}F.box(a,b,6.1,6.45,.1,4.7,{colour:"2a2e30",...METAL});
    F.window(a,b,.05,6.1,{deep:0,w:.1,panes:11,rows:2,frame:"2a2e30",glass:"46565a",curtain:null});for(const u of [a,(a+b)/2,b])F.box(u-.35,u+.35,0,6.1,3.6,4.3,{colour:"2b2e30",kind:"stone",skip:"u"});}
  for(const x of [-76,-73,-70]){const k=K.kerb([x,42],1.2).at;pipe([[k[0],0,k[1]],[k[0],10,k[1]]],[.07,.035],{colour:"c3c7c8",sides:8,cap:true});}
  // 瑞安中心（2024-09）：陶土色橫條磚的矮牆和花槽，黑色百葉帶，深色外挑鋼架，斜玻璃中庭上半圓放射窗格。
  {const F=face([-155,53]),b=F.L;F.box(0,b,0,1.25,3.2,4.6,{colour:"b8906f",kind:"stone",skip:""});F.sign(b*.28,b*.28+5.4,1.02,1.62,{w:4.62,deep:.03,ground:null,lines:[["SHUI ON CENTRE 瑞安中心",.5,.5,.8,"#f4f2ec",{weight:600}]]});for(let k=0;k<14;k++)F.box(b+.6,b+3.6,k*.33,(k+1)*.33,2.6-k*.32-.32,2.6-k*.32,{colour:"a6a29a",kind:"stone",skip:"",small:true});for(const u of [b+.3,b+3.6])F.slope(u,u+.3,1,2.8,5.6,-2,{colour:"b8906f",kind:"stone"});F.box(4.9,b,7.1,7.6,0,1.9,{colour:"25282a",...METAL});F.box(0,4.9,9.1,9.5,0,1.9,{colour:"25282a",...METAL});
    for(let u=6.4;u<b;u+=5.4)F.box(u-.16,u+.16,0,7.1,1.5,1.85,{colour:"2b2e30",...METAL,skip:"u"});
    const c=b*.5,R=6.2;F.slope(c-R,c+R,7.6,4.6,15.6,.15,{kind:"glass",colour:"5b7b9b",dirt:.05});const q=(u,v)=>[u,7.7+v*(8/9.1),4.6-v*(4.45/9.1)];for(let i=0;i<=8;i++){const a=Math.PI*i/8;F.pipe([q(c+1.8*Math.cos(a),1.6*Math.sin(a)),q(c+R*.95*Math.cos(a),7.4*Math.sin(a))],.06,{colour:"2c4058",sides:4});}for(const r of [1.8,4,R*.95])F.pipe(Array.from({length:13},(_,i)=>{const a=Math.PI*i/12;return q(c+r*Math.cos(a),r*1.24*Math.sin(a));}),.06,{colour:"2c4058",sides:4});
    for(let i=0;i<5;i++)F.pipe([q(c-3+i*1.5,7.6),[c-3+i*1.5,19,1.6]],.035,{colour:"c3c7c8",sides:6});}
  // 入境事務大樓、稅務大樓南北兩面（2021-07、2022-06）：深色石柱，淺灰幼框玻璃。
  for(const p of [[-1,90],[-1,134],[-122,92],[-122,137]])lobby(p,{top:5.4,pier:"3a3d41",every:5.4,wide:.8,glass:"4b5a63",frame:"9ea4a8",canopy:p[1]>100?0:2.4,tone:"8f9699",from:3.4,to:3.4});
  lobby([-195,53],{top:4.6,pier:"d2cfc7",every:5,wide:.6,glass:"3a2f28",frame:"6a5040",canopy:2.4,tone:"5a4334"});   // 灣景國際（2022-11）
  {const F=face([-225,52]);F.box(F.L*.5,F.L*.86,.05,3.6,.02,.1,{colour:"1d2126",kind:"glass"});F.box(F.L*.45,F.L*.9,3.6,4.1,0,2.2,{colour:"1c2230",...METAL});for(const u of [.5,.68,.86])F.box(F.L*u-.07,F.L*u+.07,0,3.6,.1,.22,{colour:"2a3550",...METAL});}   // 藝術中心入口（2020-06）

  // ==== 告士打道。 ====
  lobby([-200,127],{top:5,pier:"34322f",every:5.4,wide:.9,glass:"49504e",frame:"8d8f8d",canopy:1.8,tone:"2c2b2a"});      // 電訊大廈 2020-05
  lobby([250,110],{top:4.5,pier:"2f3032",every:6,wide:.9,glass:"59665f",frame:"85888a"});                                 // 華潤大廈 2022-01
  arcade([410,93],{top:12,every:10.4,wide:1.6,colour:"b3a898",out:1.1,from:1.2,to:1.2});
  lobby([-214,194],{top:4.8,pier:"605a57",every:5,wide:1,glass:"4a3d33",frame:"8d8378",canopy:1.6,tone:"605a57"});        // 馬來西亞大廈 2026-08
  lobby([-187,197],{top:4.6,pier:"8fa09c",every:5.4,wide:.6,glass:"526a68",frame:"a9b4b2",canopy:1.8,tone:"8fa09c"});      // 東亞銀行港灣中心 2021-07
  lobby([-155,204],{top:4.6,pier:"b9bdc2",every:5,wide:.8,glass:"4f6166",frame:"9da4a6",canopy:1.6});                     // 中國華融大廈 2023-05
  lobby([-108,206],{top:3.2,pier:"c9cbcb",every:4.6,wide:.5,glass:"3c5068",frame:"c9962e",canopy:1.2,tone:"c9cbcb"});      // PICO TOWER 2021-07：白石帶，金黃框
  // 六國中心（2021-07）：灰紫花崗石，兩個半圓大拱。
  {const F=face([-72,203]);for(const c of [.24,.76].map(t=>t*F.L)){F.box(c-3,c+3,.05,4.2,.02,.08,{colour:"2c2f33",kind:"glass"});for(let i=0;i<10;i++){const a=Math.PI*i/10,b=Math.PI*(i+1)/10,P=(r,t)=>[c+r*Math.cos(t),4.2+r*Math.sin(t)];F.slab([P(3.6,a),P(3.6,b),P(3,b),P(3,a)],0,.35,{colour:"a59ba0",kind:"stone"});F.slab([P(3,a),P(3,b),[c,4.2],[c,4.2]],0,.06,{colour:"2c2f33",kind:"glass"});}for(const u of [-3.3,3.3])F.box(c+u-.3,c+u+.3,0,4.2,0,.35,{colour:"a59ba0",kind:"stone"});for(const u of [-1.5,0,1.5])F.box(c+u-.05,c+u+.05,0,6.6,.06,.14,{colour:"a59ba0",...METAL});}
    F.box(F.L*.24+3.7,F.L*.76-3.7,4.2,4.6,.36,2.4,{colour:"8b8185",...METAL});F.window(F.L*.24+3.7,F.L*.76-3.7,.05,4.1,{deep:0,w:.1,panes:3,frame:"8b8185",glass:"3b4044",curtain:null});}
  lobby([-34,199],{top:4.6,pier:"a99e90",every:6.5,wide:.8,glass:"3b2b22",frame:"8d8378",canopy:1.6,tone:"b8a9a2"});      // 富通大廈 2021-07
  lobby([-10,197],{top:5,pier:"2c343a",every:5,wide:.5,glass:"5a7f78",frame:"7f9a94"});                                    // 告士打道 80 號 2021-07
  lobby([30,191],{top:3.6,pier:"78767d",every:4.4,wide:.9,glass:"3a4854",frame:"9a9a9e",canopy:1.5,tone:"3a3836"});        // 告士打道 88 號 2021-07
  lobby([139,183],{top:4,pier:"c7c1bf",every:4.6,wide:.8,glass:"4b4f52",frame:"8d8f90",canopy:1.5,tone:"c7c1bf"});        // 東惠 2024-04
  // 教會（2024-04）：米灰石底座圓拱窗，上面見 wan-chai-fronts.js。
  {const F=face([194,174]),n=Math.max(3,Math.floor(F.L/4.4));F.box(0,F.L,0,5.6,0,.2,{colour:"b9aa96",kind:"stone"});for(let i=0;i<n;i++){const c=F.L*(i+.5)/n;F.box(c-.95,c+.95,i===n>>1?.05:.9,3.2,.2,.26,{colour:"36423f",kind:"glass"});for(let k=0;k<6;k++){const a=Math.PI*k/6,b=Math.PI*(k+1)/6;F.slab([[c+.95*Math.cos(a),3.2+.95*Math.sin(a)],[c+.95*Math.cos(b),3.2+.95*Math.sin(b)],[c,3.2],[c,3.2]],.2,.26,{colour:"36423f",kind:"glass"});}}
}
// 國際調解院 2025-11：騎樓方柱；裏面的牆和高窗是推斷。
  {const F=arcade([240,164],{top:4.3,every:4.2,wide:.9,colour:"e0d9d5",out:.3}),n=Math.round((F.L-1.9)/4.2),s=(F.L-1.9)/n;F.plane(.3,F.L-.3,.02,4.3,.03,{colour:"b9b1aa",kind:"plaster",dirt:.1,light:.62});for(let i=0;i<n;i++){const c=.95+s*(i+.5);F.window(c-.85,c+.85,i===n>>1?.05:.7,3.5,{w:.06,deep:0,panes:2,top:.22,frame:"3a302c",glass:"56605f",curtain:null});}}
  lobby([286,163],{top:4.6,pier:"b5aaa0",every:5.4,wide:.7,glass:"5b4c35",frame:"8a7150",canopy:1.8,tone:"8a7150"});      // 和安 2022-01
  {const F=arcade([335,156],{top:9.4,every:7.6,wide:1.1,colour:"8f959a",out:-.2,round:true});glazed(F,1.6,F.L-1.6,.1,4.6,{out:.5,pane:2.5,frame:"6d7377",glass:"39464c"});F.window(1.6,F.L-1.6,4.9,9.9,{deep:0,w:.06,panes:16,rows:2,frame:"59646c",glass:"5d7488",curtain:null});}   // 安鉅大廈 2021-09
  {const F=face([-308,184]),c=F.L*.5;for(let k=0;k<3;k++)F.box(c-5+k*.9,c+5-k*.9,0,7.6-k*.8,.02,.9-k*.28,{colour:k%2?"c9ccce":"dfe1e2",kind:"stone",skip:"bu"});F.window(c-2.9,c+2.9,.05,5,{deep:0,w:.95,panes:4,top:.3,frame:"5a5f63",glass:"2d3438",curtain:null});}   // 夏慤大廈 2020-09：白色梯級形外框
  lobby([-372,181],{top:4.6,pier:"c9cccb",every:5.6,wide:.8,glass:"46555c",frame:"9da3a5",canopy:1.8});                   // 萬通保險中心 2023-05
  lobby([-240,199],{top:4.8,pier:"d9dcdd",every:5,wide:.7,glass:"49706f",frame:"b9c0c1",canopy:1.6,tone:"3b3580"});       // 捷利中心 2023-05
  // 城市大廈（2022-05）：地舖上一圈白簷篷，二、三樓整圈黃色外牆。
  for(const p of [[403,142],[388,154]]){const F=face(p);F.box(0,F.L,3.9,4.25,0,1.7,{colour:"e6e5df",kind:"paint",skip:"b"});F.box(0,F.L,4.7,10.6,0,.22,{colour:"dcb530",kind:"paint"});const n=Math.round(F.L/4.4);for(let i=0;i<n;i++)F.window(.3+F.L*i/n,F.L*(i+1)/n-.3,.1,3.5,{deep:0,w:.08,panes:3,top:.25,frame:"8d8f8f",glass:"3d4446",curtain:null});}
  {const F=face([309,160]);F.box(0,F.L,3.5,3.8,0,1.3,{colour:"a9a59b",kind:"paint",skip:"b"});F.box(.4,F.L*.62,.03,3.2,.02,.08,{colour:"8c8f8f",kind:"shutter"});F.window(F.L*.68,F.L-.3,.05,3.1,{deep:0,w:.06,panes:2,frame:"6d6f6f",glass:"3a3f41",curtain:null});}   // 樂高大廈 2022-01，招牌看不清，留空

  // 入境事務大樓、稅務大樓前的高架行人平台（2022-12-13）：混凝土板邊，圓柱，南邊一條花槽。位置照 2025-04-15 衛星圖；推斷：闊度、西端。稅務大樓天橋不接這個平台：橋頭是西邊的升降機和東邊的樓梯（2022-05 衛星圖、地圖、2022-12-13）。
  {const F=wall([-123,151.7],[0,144.3]),L=F.L,o={colour:"b3aea3",kind:"stone",dirt:.5};F.box(0,L,3.95,5,-6.6,0,{...o,skip:""});F.box(0,L,5,5.4,-2.5,-2.35,o);F.box(0,L,5,5.4,-.14,0,o);F.box(0,L,5,5.2,-2.35,-.14,{colour:"54473a",kind:"stone"});
    for(let u=3;u<L;u+=8)for(const w of [-1.1,-5.5])F.pipe([[u,0,w],[u,3.95,w]],.34,{colour:"a7a296",kind:"stone",sides:12});for(const v of [5.55,6.05])F.box(0,L,v,v+.05,-6.5,-6.45,{colour:"8f9496",...METAL,skip:"",small:true});for(let u=0;u<=L;u+=2)F.box(u,u+.05,5,6.1,-6.5,-6.45,{colour:"8f9496",...METAL,small:true});}
  // 平台下面（2022-12-13 放大看）：東半邊沿路是石砌矮牆和灌木，後面一道深色牆；西半邊是深色柱廊，後面有石級上到大樓之間的淺色石地廣場，不是草地（2022-05-04 衛星圖）。推斷：石級的級數、後牆的長短。
  {const F=wall([-123,151.7],[0,144.3]),L=F.L,S={colour:"a19b90",kind:"stone",dirt:.5};F.box(66,L-1,0,1.15,.12,.42,S);F.box(66,L-1,.98,1.02,-.75,.12,{colour:"4d4234",kind:"stone",skip:"b"});F.box(66,L-1,0,1.02,-.9,-.75,{...S,skip:"u"});F.box(84,L-.5,0,3.93,-6.95,-6.7,{colour:"47484a",kind:"stone",skip:"u"});F.box(3,30,0,3.93,-6.95,-6.7,{colour:"515254",kind:"stone",skip:"u"});
    for(let k=0;k<6;k++)F.box(46,58,k*.16,(k+1)*.16,-7.6-.32*k,-6.6-.32*k,{colour:k%2?"a9a296":"b3aca0",kind:"stone",skip:"b",small:true});F.box(40,66,0,.96,-12.4,-8.5,{colour:"aaa397",kind:"stone",skip:""});for(const u of [46,52,58])F.pipe([[u,.95,-6.7],[u,1.9,-8.4],[u,1.9,-9.4]],.028,{colour:"b9bdbd",kind:"metal",sides:6});
    K.area([[-93,109],[-29,109],[-29,136.5],[-93,140.5]],"b3a794",{y:.035,kind:"stone"});}
  // 中環廣場來的白頂和菲林明道天橋的米色頂高低差四十多厘米，接口上加一道收口板（推斷）。
  {const F=block([146.35,129.65],5.9,.16,114.5,8.84,9.62,{colour:"b3afa2",kind:"metal"});}
  // 菲林明道西面那道側牆（151、182 至 153、205）：照片只見窄窄一條白邊，沒有店面可照，所以只做分縫、落水管、地腳和一道鐵門。推斷：分縫疏密、管和門的位置。
  {const F=wall([153.5,205.2],[150.8,181.7]),L=F.L,J={colour:"8f8b84",kind:"paint",skip:"b",small:true};for(const v of [3.5,7,10.5,14])F.box(0,L,v-.02,v+.02,.01,.02,J);for(let u=2.95;u<L-1;u+=2.95)F.box(u-.018,u+.018,.9,14,.01,.02,J);F.box(0,L,0,.9,.01,.06,{colour:"817c75",kind:"stone"});
    for(const u of [7.4,16.3])F.pipe([[u,.1,.14],[u,14,.14]],.07,{colour:"a9a69e",kind:"metal",sides:8});F.box(11.2,13.1,.02,2.5,.02,.1,{colour:"6d7275",kind:"shutter"});F.box(11.1,13.2,2.5,2.62,.02,.16,{colour:"5d6163",kind:"metal"});F.box(18.3,19.6,2.2,3,.02,.1,{colour:"777b7c",kind:"grille"});}
  // 入境事務大樓二樓接柯布連道天橋的入口（2020-09、2022-06、2023-03）：黑石橫額，兩個各約三米的門口，中間麻石柱；裏面是大堂。平台由大堂出入。
  {const F=face([5.8,134]),c=F.at([5.8,132.9]),y=6.9,G={colour:"8f8d88",kind:"stone"},S={colour:"a9adae",...METAL};F.box(c-4.1,c+4.1,y,y+2.65,0,.05,G);F.box(c-.95,c+.95,y,y+2.65,.05,.3,G);F.box(c-4.1,c+4.1,y+2.65,y+3.5,0,.34,{colour:"1c1e21",kind:"stone"});
    for(const k of [-1,1]){const m=c+k*2.45;F.box(m-1.5,m+1.5,y+.02,y+2.6,.05,.08,{colour:"b39f7e",kind:"paint",dirt:0});F.plane(m-1.4,m+1.4,y+.03,y+.62,.09,{colour:"8f8370",kind:"stone"});for(const d of [-.9,0,.9])F.plane(m+d-.35,m+d+.35,y+2.35,y+2.45,.09,{kind:"lamp",colour:"fff1d2",small:true});for(const u of [-1.5,1.4])F.box(m+u,m+u+.1,y,y+2.6,.05,.2,S);F.box(m-1.5,m+1.5,y+2.5,y+2.6,.05,.2,S);}
    F.sign(c-1.6,c+1.6,y+2.7,y+3.45,{w:.35,deep:.03,ground:null,lines:[["入境事務大樓",.5,.24,.4,"#d9dad6",{weight:600}],["IMMIGRATION TOWER",.5,.62,.3,"#d9dad6",{weight:700}],["7 GLOUCESTER ROAD 告士打道七號",.5,.9,.16,"#d9dad6",{weight:600}]]});
    for(const [u,t] of [[-2.9,[["← WANCHAI TOWER",.5,.2,.2],["REVENUE TOWER",.5,.42,.2],["灣仔政府大樓 稅務大樓",.5,.74,.24]]],[2.9,[["CENTRAL PLAZA →",.5,.2,.2],["H.K. CONVENTION & EXHIBITION CENTRE",.5,.42,.13],["中環廣場 香港會議展覽中心",.5,.74,.22]]]])F.sign(c+u-1.05,c+u+1.05,y+2.74,y+3.42,{w:.35,deep:.03,ground:"c6c5bf",lines:t.map(l=>[...l,"#1d1e20",{weight:600}])});
    // Doors from the lobby to the raised deck, and a sloping skylight over them.
    const q=F.at([-8,133.5]);F.window(q-7.6,q+7.6,5.02,9.6,{deep:0,w:.08,panes:9,rows:2,frame:"9ea4a8",glass:"4b5a63",curtain:null});}
  // 兩座大樓腳下的斜玻璃採光罩：兩端是白色斜牆（2022-05 衛星圖、2022-12-13）。[牆上的點, 向外, 離牆, 高低]。推斷：罩腳的高度。
  // 東面和中環廣場之間那一段玻璃頂是天橋本身（2022-05 衛星圖），兩端各有門口：黑框玻璃門，門楣到橋頂，裏面是亮着燈的大堂。推斷：門的分格。
  for(const [p,half,out] of [[[-8,133.6],7.4,4.4],[[-119,136.6],13.5,4.4]]){const F=face(p),c=F.at(p),a=Math.max(.3,c-half),b=Math.min(F.L-.3,c+half),v0=6.2,v1=9.9;F.slope(a,b,v0,out,v1,.12,{kind:"glass",colour:"5f7580",dirt:.1});const n=Math.round((b-a)/1.5);for(let i=0;i<=n;i++){const u=a+(b-a)*i/n;F.pipe([[u,v0+.04,out],[u,v1+.04,.14]],.045,{colour:"a7adb0",sides:4});}for(let k=0;k<=3;k++){const t=k/3;F.box(a,b,v0+(v1-v0)*t,v0+(v1-v0)*t+.08,out-(out-.12)*t-.06,out-(out-.12)*t+.04,{colour:"a7adb0",...METAL});}
    for(const u of [a-.25,b])street.tilt([[u+.12,5,.05],[u+.12,5,out+.3],[u+.12,v0+.1,out+.3],[u+.12,v1+.3,.05]].map(([x,y,w])=>{const o=F.P(x,y,w);return [o[0],-o[2],o[1]];}),{colour:"dcd9d0",kind:"paint",dirt:.3},(()=>{const o=F.P(0,0,0),e=F.P(u>c?1:-1,0,0);return [e[0]-o[0],0,e[2]-o[2]];})());}
  for(const [p,q,d] of [[[25.4,118.85],[25.85,124.9],.38],[[41.3,113.11],[38.39,109.16],.38]]){const F=wall(q,p),L=F.L,y=6.02,S={colour:"23272a",...METAL};
    F.box(0,L,y,9.36,-d,-d+.04,{colour:"4b4740",kind:"paint",dirt:0});for(const u of [L*.25,L*.75])F.box(u-.7,u+.7,9.2,9.3,-d+.2,-.3,{kind:"lamp",colour:"fff1d2"});for(const u of [0,L-.14])F.box(u,u+.14,y,9.36,-d,.06,S);
    F.box(0,L,y+2.5,9.36,-.06,.06,S);for(const u of [.14,L-1.04])F.window(u,u+.9,y+.04,y+2.5,{deep:0,w:.02,panes:1,frame:"23272a",glass:"46565c",curtain:null});for(const u of [1.04,L/2-.04,L-1.1])F.box(u,u+.07,y,y+2.5,-.05,.05,S);for(const u of [L/2-.16,L/2+.13])F.pipe([[u,y+.85,.1],[u,y+1.5,.1]],.022,{colour:"c9c9c4",sides:5});}
  // The deck is cut square and the tower stands at a slant to it: a wedge of floor and roof fills the corner. On the east the mouth reaches past the cut corner of the podium, so a glazed lobby closes that half.
  {const A=[25.35,121.4],B=[26.9,123.8],C=[25.42,124.96],F=wall(C,B),L=F.L;for(const [y,c] of [[6,"857872"],[9.58,"c3c8ca"]])K.area([A,B,C],c,{y,kind:"stone"});F.box(0,L,5.38,6,-.06,0,{colour:"5f504a",kind:"stone",skip:""});F.box(0,L,9.36,9.58,-.06,0,{colour:"8f999d",...METAL,skip:""});for(const v of [6.25,6.5,6.75,7])F.box(0,L,v,v+.05,-.12,-.07,{colour:"6f7c84",...METAL,skip:""});
    const G=wall([38.39,109.16],[41.3,113.11]);G.box(.05,2.5,6,9.36,-1.7,-.39,{colour:"6b5c53",kind:"stone",skip:""});G.box(0,2.5,5.38,6,-1.7,-.39,{colour:"5f504a",kind:"stone",skip:"f"});}
  {const F=face([-97,114]),c=F.at([-97,114]),n=6;for(let i=0;i<n;i++){const P=t=>[5+5*Math.sin(t*Math.PI/2),.1+4.2*Math.cos(t*Math.PI/2)],[v0,w0]=P(i/n),[v1,w1]=P((i+1)/n);F.slope(c-5,c+5,v0,w0,v1,w1,{kind:"glass",colour:"5b8796",dirt:.1});F.box(c-5,c+5,v1-.04,v1+.04,w1-.03,w1+.05,{colour:"8d979b",...METAL});}for(let k=0;k<=5;k++)F.pipe(Array.from({length:7},(_,i)=>{const t=i/6*Math.PI/2;return [c-5+2*k,5+5*Math.sin(t),.14+4.2*Math.cos(t)];}),.05,{colour:"8d979b",sides:4});}
  // 鷹君中心平台頂北面兩塊大招牌（2022-10-13、2025-11-19），各闊五、六十米：西面是大廈名，東面的廣告會更換，留空。
  {const F=wall([220,-51.9],[167,-47.8]);F.box(0,F.L,20.4,32.5,0,.5,{colour:"2b1f1e",kind:"paint",skip:"",dirt:.3});for(let v=20.9;v<32.4;v+=.55)F.box(.1,F.L-.1,v,v+.2,.5,.56,{colour:"3b2b28",kind:"paint",small:true,skip:"blr"});F.sign(1,F.L-1,21,32,{w:.62,deep:.05,ground:null,lines:[["Great Eagle 鷹君",.5,.5,.66,"#f3f1ee",{weight:600}]]});}
  {const F=wall([285.5,-57.2],[224.5,-52.4]);F.box(0,F.L,18.5,32,0,.5,{colour:"2f5068",kind:"paint",skip:"",dirt:.15});F.box(0,F.L,18.3,18.5,-.3,.7,{colour:"6d7274",...METAL});for(let u=3;u<F.L;u+=7)F.pipe([[u,18.2,-3.5],[u,30,-.1]],.12,{colour:"4b4f52",sides:5});}

  // ==== 會議道、龍和道。 ====
  for(const p of [[250,-54]])lobby(p,{top:5.2,pier:"3a3634",every:5.2,wide:.8,glass:"4a5557",frame:"2b2a2a"});
  // 通風大樓（2020-07、2025-04）：白色板牆上一大一小兩個向外飄的淺灰拱頂，屋頂有深色百葉井。推斷：拱高。
  for(const [x0,x1,zn,zs,y,h] of [[-248.4,-229,-134.6,-108,20,2.4],[-226.4,-184,-135.4,-106.4,20.4,4.2]]){const n=10;for(let i=0;i<n;i++){const q=t=>[x0+(x1-x0)*t,y+h*Math.sin(Math.PI*(.12+.76*t))-h*Math.sin(Math.PI*.12)],[a,ya]=q(i/n),[b,yb]=q((i+1)/n);street.tilt([[a,-zn,ya+.5],[b,-zn,yb+.5],[b,-zs,yb+.5],[a,-zs,ya+.5]],{colour:"bfc2c4",kind:"panel",dirt:.2});for(const z of [zn,zs])street.tilt([[a,-z,ya-.1],[b,-z,yb-.1],[b,-z,yb+.5],[a,-z,ya+.5]],{colour:"9ea3a6",kind:"metal"},[0,0,z===zn?1:-1]);}}
  for(const [x,z,w,d] of [[-243,-122,3,12],[-217,-131,3.4,4.6],[-205,-127,5,5.4],[-216,-115.6,7,3]])block([x,z],w,d,0,20.6,x<-240?23:25.2,{colour:"4b5052",kind:"grille"});
}};})();
