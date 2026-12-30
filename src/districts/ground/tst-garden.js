// 梳士巴利花園：太空館以東的廣場、落客路南面的圓圈鋪地、玻璃館、白色蜂巢牆、水景、草坪、樹和 K11 行車入口。2021 至 2023 年的面貌。
// 輪廓和高度取自地政總署的建築物記錄、高程點和 OpenStreetMap（© OpenStreetMap contributors，ODbL）；鋪地、花槽、樹冠按 2022-06 的衛星圖；
// 做法和顏色按 2021-05-19、2021-07-22、2022-07-06、2023-12-07 的照片（studio/districts/tst.md「梳士巴利道」）。
// 推斷：圓圈逐個的位置和大小、每棵樹在樹叢裏的位置、玻璃館裏面的樓板和柱、行車入口的牆高。輪換的展品和雕塑不做。
(()=>{
const G=.331,rnd=(i,k)=>{const v=Math.sin(i*12.9898+k*78.233)*43758.5453;return v-Math.floor(v);},far=(p,q)=>Math.hypot(q[0]-p[0],q[1]-p[1]);
const within=(ring,x,z)=>{let c=false;for(let i=0,j=ring.length-1;i<ring.length;j=i++){const [a,b]=ring[i],[p,q]=ring[j];if((b>z)!==(q>z)&&x<(p-a)*(z-b)/(q-b)+a)c=!c;}return c;};
const row=(pts,step,f)=>pts.slice(1).flatMap((q,i)=>{const p=pts[i],n=Math.max(1,Math.round(far(p,q)/step));return Array.from({length:n},(_,k)=>f(p[0]+(q[0]-p[0])*(k+.5)/n,p[1]+(q[1]-p[1])*(k+.5)/n,i*40+k));});
const oval=(x,z,a,b,n=20)=>Array.from({length:n},(_,i)=>[x+a*Math.cos(i/n*Math.PI*2),z+b*Math.sin(i/n*Math.PI*2)]);
// The lawn, the bed between it and the pavilion, the raised bed east of the pavilion.
const LAWN=[[69.4,344],[67.6,348.4],[66.3,354],[66.3,361.4],[67.3,367.1],[68.8,372.3],[71.5,378],[74.2,382.1],[77,385],[81,386.2],[85,385],[88.4,381.6],[91.4,376],[93.4,369],[94.3,361],[93.7,353],[91.6,347],[89.6,342.8],[86.2,343.4],[81.6,345],[76.8,345.2],[72.8,344.4]];
const BED=[[66.4,332.4],[69.4,333.6],[73.5,335.2],[78.3,335.8],[83.5,335],[87.6,333.4],[90.6,331.4],[93.6,346],[89.8,340.8],[86,342.2],[81.6,343.6],[76.8,343.8],[72.9,343],[69.6,341.8],[65.2,348.4]];
const EAST=[[99.3,332.6],[98.9,328.7],[98.2,325.4],[97,322.1],[95.5,319],[95,316.8],[95.7,314.7],[96.8,313.5],[98.4,312.9],[101.6,312.6],[103.3,313.2],[104,315.2],[104.9,332.4]];
const STRIPS=[oval(16.8,323,2.6,7.4),oval(17.7,341.4,2.7,8.2)];
// The trees of the Regent's forecourt (aerial picture). Between x 134 and 157 the landmark lays its own drive with palms, so none stand there.
const WOODS=[[[136.6,322],[135.4,326],[134.9,341.4],[117.7,341.5],[103.8,347.4],[101,347.4],[102.6,384],[117.5,384],[118,357],[136.2,352],[146.1,348.5],[146.6,337.7],[143.9,325.3]],[[163.5,328],[172.5,328],[174,355],[163.5,355]]];
// Two blocks grown over with leaves at the way in to K11 MUSEA (2023-12-07), and the leaves that stand out from their sides.
const CUBES=[[[[109.7,303.4],[113.9,303.2],[114.1,308.4],[109.9,308.6]],6.2],[[[114.1,296.4],[118.4,296.2],[118.8,303],[114.4,303.2]],3.9]];
const ivy=CUBES.flatMap(([ring,top],c)=>ring.flatMap((p,i)=>{const q=ring[(i+1)%ring.length],m=[(ring[0][0]+ring[2][0])/2,(ring[0][1]+ring[2][1])/2],n=Math.round(far(p,q)/1.5),out=[];for(let y=-.5;y<top-1.6;y+=1.25)for(let k=0;k<=n;k++){const t=(k+.5*(Math.round((y+.5)/1.25)%2))/n,j=c*400+i*90+k+y*17;if(t>1)continue;const x=p[0]+(q[0]-p[0])*t,z=p[1]+(q[1]-p[1])*t;out.push([+(x+(m[0]-x)*.42).toFixed(2),+(G+y).toFixed(2),+(z+(m[1]-z)*.42).toFixed(2),+(2.6+.4*rnd(j,1)).toFixed(2),+(1.7+.5*rnd(j,2)).toFixed(2),5]);}return out;}));
const trees=[[34.4,301.5],[35.6,307.6],[35,314.4],[36.8,321],[34.6,327.4],[16.6,319.4],[17,326.4],[17.4,337.6],[18.2,345]].map(([x,z],i)=>[x,G,z,2.4+.6*rnd(i,1),-(70+16*rnd(i,2)),3])
  .concat([[46.6,345],[52.6,345.6],[49.8,350.6],[54,351.4],[46,352.6],[50.4,356]].map(([x,z],i)=>[x,G,z,2.9,-(58+10*rnd(i,3)),3]),
    [[49.4,369],[52,374.6],[50.4,381],[53.2,387.6],[62,398]].map(([x,z],i)=>[x,G,z,2.9+.5*rnd(i,4),0,3]),
    [[98,316],[101.6,318.6],[100.4,323.6],[102.6,328.6]].map(([x,z],i)=>[x,G+.6,z,3+.5*rnd(i,5),-(66+12*rnd(i,6)),3]),
    [[123.4,297],[123.5,301],[123.7,305],[124,309],[161,294.6],[161.5,298.6],[162,302.6],[162.4,306.6]].map(([x,z],i)=>[x,G,z,1.7,92+14*rnd(i,7),3]),
    WOODS.flatMap((ring,k)=>{const out=[];for(let x=101;x<175;x+=6.1)for(let z=320;z<386;z+=6.1){const n=x*1.3+z*2.7+k,a=x+(rnd(n,1)-.5)*2.8,b=z+(rnd(n,2)-.5)*2.4;if(within(ring,a,b)&&(a<130.4||a>160)&&!(a>105&&a<117&&b>334&&b<349))out.push([+a.toFixed(1),G,+b.toFixed(1),+(3.3+.9*rnd(n,3)).toFixed(1),0,3]);}return out;}));
const low=(pts,y,w,h,step=1.45,bronze=.12)=>row(pts,step,(x,z,n)=>[+(x+(rnd(n,4)-.5)*.5).toFixed(2),y,+(z+(rnd(n,5)-.5)*.5).toFixed(2),w*(1.05+.4*rnd(n,6)),h*(.75+.5*rnd(n,7)),rnd(n,8)<bronze?1:0]);
// The beds along the promenade (districts/tsim-sha-tsui.js) say where their trees and shrubs stand; they are grown here like those of every street.
const shore=(window.tstBeds??[]).flatMap(({ring,trees})=>[...trees.map(([x,z,h])=>[+(x-203.807).toFixed(2),G+.25,+(z+384.512).toFixed(2),+(h*.36).toFixed(2),0,3]),
  ...row([...ring,ring[0]],2.4,(x,z,n)=>{const c=ring.reduce((a,p)=>[a[0]+p[0]/ring.length,a[1]+p[1]/ring.length],[0,0]);return [+(x+(c[0]-x)*.13-203.807).toFixed(2),G+.22,+(z+(c[1]-z)*.13+384.512).toFixed(2),2.4+.7*rnd(n,1),.8+.4*rnd(n,2),rnd(n,3)<.1?1:0];})]);
(window.HK_TST_SIDES??={}).garden={cuts:[],
shrubs:[...shore,...trees,...ivy,...low([[67.6,335.6],[73,338],[78.3,338.6],[84,338],[89.6,335.4]],G+.4,1.7,.9),...low([[68,340],[73,341],[78.3,341.6],[84,341],[90,338.6]],G+.4,1.7,.8),
  ...low([[97.4,315],[97.4,320],[99.8,326],[101,331.4]],G+.55,1.7,1),...low([[100.4,314.2],[102.6,317],[103.2,324],[103.8,331]],G+.55,1.6,.9),
  ...low([[16.8,317.6],[16.8,328.6]],G+.15,1.9,.6),...low([[17.7,335.2],[17.7,347.6]],G+.15,2,.6)],
make(kit){
  const {street,rand}=kit,{sd,between,along,wall,facing,right,flat,skirt,round}=window.HK_TST_PLAN(kit),PI=Math.PI,pick=a=>a[Math.floor(rand()*a.length)];
  const STONE="99958d",WHITE="d5d1c6",rim=(ring,w,y0,y1,o)=>along([...ring,ring[0]],(p,q)=>{const F=wall(p,q);F.box(-w*.3,F.L+w*.3,y0,y1,-w/2,w/2,{colour:WHITE,kind:"stone",dirt:.45,skip:"",...o});});

  // ==== Paving. ====
  flat([[34.5,296.5],[51.5,296.1],[53,301],[60,309.8],[66,311],[100,311],[109.5,306],[113.6,299],[114.5,292.6],[118,292.6],[124.3,379.5],[106,381],[106,390],[69,431],[44,433],[42,409],[56,398],[56,372],[34.5,372]],G+.012,{colour:STONE,kind:"stone",dirt:.06,mark:.4});
  flat([[9.6,311.2],[1,296.75],[34.5,296.45],[34.5,372],[22,379],[-2,365.4],[13,351.4]],G+.012,{colour:"858078",kind:"tile",dirt:.06,mark:.5});
  for(const x of [23,34.5])flat([[x-.35,297.2],[x+.35,297.2],[x+.35,371],[x-.35,371]],G+.02,{colour:"a9a498",kind:"stone",dirt:.05});
  // The drop-off at the level of the road: small grey setts for vehicles, slabs inside the loop (2021-07-22, satellite 2022-06).
  const soft=(pts,n=2)=>{for(;n--;)pts=pts.flatMap((p,i)=>i?[...(i>1?[between(pts[i-1],p,.25)]:[pts[0]]),i<pts.length-1?between(pts[i-1],p,.75):p]:[]);return pts;};
  const OUT=soft([[49.5,290.7],[52.6,296],[56,303],[60,308],[66,309.5],[85,308],[100,305],[108,301],[111,293],[112.6,288.2]]),IN=soft([[62,290.1],[63,296],[66,297.5],[78,297.7],[88,297.4],[95,296.5],[101,294.5],[104,291.5],[104.4,288.4]]);
  flat([[46.2,290.75],[49.6,290.45],[62,290.4],[62,293.4],[104.4,291.6],[104.4,288.4],[113.4,288.4],[114.4,292.8],[113.6,299],[109.5,306],[100,311],[66,311],[60,309.8],[53,301],[51.4,297],[46.2,297.3]],.142,{colour:STONE,kind:"stone",dirt:.05,mark:.4});
  // Up from the pavement to the square, about .2 m (推斷: only the two heights are known).
  {const o={colour:STONE,kind:"stone",dirt:.05,mark:.4};street.tilt([[...sd([46.2,295.1]),.146],[...sd([51,295.1]),.146],[...sd([51.5,296.7]),G+.014],[...sd([46.2,297]),G+.014]],o,[0,1,0]);street.tilt([[...sd([51,295.1]),.146],[...sd([52.2,295.9]),.146],[...sd([51.5,296.7]),G+.014]],o,[0,1,0]);}
  flat([[62,292.2],[104.4,290.4],[104,293],[101,295],[95,297],[88,298],[78,298.2],[66,298],[62.6,296.4]],.146,{colour:"9a968e",kind:"stone",dirt:.05});
  flat([...OUT,...IN.slice().reverse()],.152,{colour:"716a64",kind:"tile",dirt:.05,mark:.3});
  for(const [p,q] of [[OUT[0],IN[0]],[IN.at(-1),OUT.at(-1)]]){const v=[p[0]-q[0],p[1]-q[1]],l=Math.hypot(...v),n=[-v[1]/l,v[0]/l],k=n[1]<0?1:-1,on=a=>[a[0]+n[0]*k*1.1,a[1]+n[1]*k*1.1];street.tilt([[...sd(p),.152],[...sd(q),.152],[...sd(on(q)),.006],[...sd(on(p)),.006]],{colour:"716a64",kind:"tile",dirt:.1});}
  // The island of the drop-off, nearly flush: brown-grey slabs, a dark stone edge, dashed yellow lines on both sides, a chevron at its western end; its southern edge and eastern tip solved from 2021-07-22.
  {const I=[[66,305.7],[69.6,304.6],[75.3,304.7],[80.1,305.1],[83,305.6],[85,306.1],[85.7,306.6],[85.3,307.05],[84,307.2],[81,307.15],[76.5,306.75],[70,306.5]];skirt(I,.1,.19,{colour:"6f6b64",kind:"stone",dirt:.5});flat(I,.19,{colour:"8a857b",kind:"stone",dirt:.3});flat([[67.4,305.65],[69.8,304.9],[75.3,305],[80,305.4],[82.9,305.9],[84.6,306.3],[84.9,306.55],[84.2,306.8],[81,306.75],[76.5,306.35],[70.2,306.15]],.194,{colour:"857b6e",kind:"panel",dirt:.1});
    const dash=(p,q,c,w,step,y=.165)=>{const l=far(p,q),n=[-(q[1]-p[1])/l*w/2,(q[0]-p[0])/l*w/2];for(let k=0;k+.5*step<l;k+=step){const a=between(p,q,k/l),b=between(p,q,Math.min(1,(k+step*.72)/l));flat([[a[0]-n[0],a[1]-n[1]],[b[0]-n[0],b[1]-n[1]],[b[0]+n[0],b[1]+n[1]],[a[0]+n[0],a[1]+n[1]]],y,{colour:c,kind:"mark",dirt:.6});}};
    for(const l of [[[69.8,304.86],[75.3,304.96],[80,305.36],[84.4,306.2]],[[70.2,306.2],[76.5,306.4],[81,306.8],[84.2,306.86]]])l.slice(1).forEach((q,i)=>dash(l[i],q,"b98f2c",.08,.42,.2));flat([[79.8,301.4],[77.2,301.3],[77.2,300.7],[74.6,301.5],[77.2,302.2],[77.2,301.6],[79.8,301.7]],.165,{colour:"c9c7be",kind:"mark",dirt:.6});for(const [p,q] of [[[60,302.4],[64.6,306.2]],[[61.4,301.6],[65.6,305]],[[62.8,300.9],[67,304]],[[59.4,302.8],[65.4,307]],[[63.4,300.4],[69,304]]])dash(p,q,"c9c7be",.18,99);}
  // Round patterns of dark setts on a white ground: beside the lawn and round the pavilion (2021-05-19, satellite 2022-06).
  const BANDS=[[[59.6,326],[63.4,330],[65.2,334],[64,346],[64.8,352],[64.8,362],[66,369],[69.6,378],[74,384.6],[81,388],[87.6,385.8],[92.6,378],[95.8,366],[99,372],[103.6,381],[99,388],[90,394.4],[78,396],[69,391.6],[63,383],[59.6,372],[58.4,350]],
    [[61,311.6],[66,312.4],[99,312],[94.4,315.4],[95.4,320],[98,326],[98.6,331],[93,330.4],[92.8,322],[90.6,317.8],[85.4,314.4],[78.2,313.2],[71.6,314.6],[66.4,318],[64.2,322],[60.6,324]]];
  const spots=[];BANDS.forEach(ring=>{flat(ring,G+.022,{colour:"bdbab1",kind:"pebble",dirt:.35});
    const xs=ring.map(p=>p[0]),zs=ring.map(p=>p[1]);for(const [r,tries] of [[1.55,900],[1.1,1500],[.7,1500]])for(let i=0;i<tries;i++){const x=Math.min(...xs)+rand()*(Math.max(...xs)-Math.min(...xs)),z=Math.min(...zs)+rand()*(Math.max(...zs)-Math.min(...zs)),q=r*(.86+.28*rand());
      if([0,1,2,3,4,5,6,7].every(j=>within(ring,x+q*.92*Math.cos(j*PI/4),z+q*.92*Math.sin(j*PI/4)))&&spots.every(([a,b,c])=>Math.hypot(a-x,b-z)>q+c+.03))spots.push([x,z,q]);}});
  for(const [x,z,r] of spots){const a=rand()*7,o=r*.22;flat(round(x,z,r,r,r>1?16:12),G+.03,{colour:pick(["6e6b67","74716c","686561"]),kind:"pebble",dirt:.4});if(r>.75)flat(round(x+Math.cos(a)*o,z+Math.sin(a)*o,r*.42,r*.42,12),G+.038,{colour:"c9c6bd",kind:"pebble",dirt:.35});}

  // ==== Lawn and beds. ====
  {const c=LAWN.reduce((a,p)=>[a[0]+p[0]/LAWN.length,a[1]+p[1]/LAWN.length],[0,0]),mid=LAWN.map(p=>between(p,c,.42)),GRASS={colour:"6f7242",kind:"pebble",dirt:0};
    LAWN.forEach((p,i)=>{const j=(i+1)%LAWN.length,q=LAWN[j];street.tilt([[...sd(p),G+.3],[...sd(q),G+.3],[...sd(mid[j]),G+.62],[...sd(mid[i]),G+.62]],GRASS);street.tilt([[...sd(mid[i]),G+.62],[...sd(mid[j]),G+.62],[...sd(c),G+.78]],{...GRASS,colour:"757447"});});
    rim(LAWN,.42,G,G+.38);}
  flat(BED,G+.36,{colour:"4f5a34",kind:"pebble",dirt:0});rim(BED,.36,G,G+.46);
  flat(EAST,G+.55,{colour:"4b5131",kind:"pebble",dirt:0});rim(EAST,.34,G,G+.62);
  for(const ring of STRIPS){flat(ring,G+.14,{colour:"52603a",kind:"pebble",dirt:0});rim(ring,.26,G,G+.2,{colour:"8e8a82"});}
  for(const [x,z] of trees.slice(0,5).concat(trees.slice(9,15)).map(q=>[q[0],q[2]])){flat(round(x,z,.95,.95,14),G+.03,{colour:"8a867e",kind:"stone",dirt:.5});flat(round(x,z,.62,.62,12),G+.045,{colour:"d6d3ca",kind:"pebble",dirt:.2});}

  // ==== The pavilion: a drum of tall panes that leans outwards under a wide flat roof (records: top 9.3 m above the garden). ====
  const C=[78.3,324.1],drum=(k,n=32)=>round(C[0],C[1],11.7*k,8.3*k,n),TOP=9.2;
  {const low_=drum(.965),up=drum(1),N=low_.length,y0=G+.05,y1=G+3.35,y2=G+8.35;
    for(let i=0;i<N;i++){const j=(i+1)%N,at=(k)=>[between(low_[i],up[i],k),between(low_[j],up[j],k)],[a,b]=at(0),[c,d]=at(.4),[e,f]=at(1),out=[a[0]-C[0]+b[0]-C[0],.1,(a[1]-C[1]+b[1]-C[1])*2];
      for(const [p,q,r,s,u,v] of [[a,b,d,c,y0,y1],[c,d,f,e,y1+.12,y2]])for(const s1 of [1])street.tilt([[...sd(p),u],[...sd(q),u],[...sd(r),v],[...sd(s),v]],{colour:"5f7f76",kind:"glass",dirt:v>y1+1?-2:-1,uv:[[0,u],[2,u],[2,v],[0,v]]},out.map(w=>w*s1));
      const F=wall(c,d);F.box(-.03,F.L+.03,y1-.02,y1+.16,-.09,.09,{colour:"4b4f4d",kind:"metal",skip:""});
      if(i%2===0){const [A,,B]=[a,0,e],o=wall(A,B[0]===A[0]&&B[1]===A[1]?[A[0]+.1,A[1]]:B);o.pipe([[0,y0,0],[o.L,y2,0]],.045,{colour:"232826",kind:"metal",sides:5});}
      if(C[1]-(a[1]+b[1])/2<6.6){const K=wall(b,a);K.box(-.05,K.L+.05,G,G+.5,-.2,.3,{colour:WHITE,kind:"stone",dirt:.4,skip:""});}}
    // Inside: the floor, the round column, the well of the moving stairs and copper curtains (2021-07-22, 2022-07-06).
    flat(drum(.955),G+.05,{colour:"7a746b",kind:"stone",dirt:.2});flat([[74,322],[82.4,322],[82.4,328.6],[74,328.6]],G+.07,{colour:"2b2c2c",dirt:.1});rim([[74,322],[82.4,322],[82.4,328.6],[74,328.6]],.05,G+.05,G+1.05,{colour:"94aaa6",kind:"glass",dirt:-1});rim([[74,322],[82.4,322],[82.4,328.6],[74,328.6]],.08,G+1.05,G+1.13,{colour:"7a4a2c",kind:"paint"});
    facing([85.4,324],[0,1]).pipe([[.5,G,0],[.5,G+5.2,0],[.2,G+8.2,.4]],[.62,.62],{colour:"9a978f",kind:"plaster",sides:14});
    for(let i=1;i<N;i+=3){const p=between(low_[i],C,.05);facing(p,[p[0]-C[0],p[1]-C[1]]).pipe([[.5,G+.1,0],[.5,G+1.3,0],[.5,G+3.1,0]],[.3,.16],{colour:"7d4d2f",kind:"cloth",sides:7});}
    // The roof: pale and ribbed above, dark rim, a soffit that slopes in to the glass with the same round patterns.
    const E=round(C[0],C[1],13.9,10.4,48),I=round(C[0],C[1],11.7,8.3,48);
    for(let i=0;i<48;i++){const j=(i+1)%48,M=k=>[between(E[i],C,k),between(E[j],C,k)],[a,b]=M(0),[c,d]=M(.12),out=[(a[0]-C[0]),0,(a[1]-C[1])];
      street.tilt([[...sd(a),G+TOP-.12],[...sd(b),G+TOP-.12],[...sd(d),G+TOP+.12],[...sd(c),G+TOP+.12]],{colour:"cfd0cc",kind:"metal",dirt:.35});
      street.tilt([[...sd(c),G+TOP+.12],[...sd(d),G+TOP+.12],[...sd(C),G+TOP+.3]],{colour:i%2?"d9dad6":"c9cbc7",kind:"metal",dirt:.3});
      street.tilt([[...sd(a),G+TOP-.5],[...sd(b),G+TOP-.5],[...sd(b),G+TOP-.12],[...sd(a),G+TOP-.12]],{colour:"6d6e6c",kind:"metal",dirt:.3},out);
      street.tilt([[...sd(a),G+TOP-.5],[...sd(b),G+TOP-.5],[...sd(I[j]),G+8.3],[...sd(I[i]),G+8.3]],{colour:"b9b7b0",kind:"pebble",dirt:0},[0,-1,0]);}
    flat(drum(1,24),G+8.32,{colour:"aab1ab",kind:"metal",dirt:.2},-1);
    for(let i=0;i<44;i++){const t=(i+.5)/44*PI*2,k=i%2?.32:.68,a=(11.7+2.2*k),b=(8.3+2.1*k),x=C[0]+a*Math.cos(t),z=C[1]+b*Math.sin(t),y=G+8.3+(TOP-.5-8.3)*k-.03,r=i%2?.62:.74;for(const [q,c,s] of [[r,"efece4",0],[r*.62,"5f5d58",.012],[r*.3,"efece4",.024]])flat(round(x,z,q,q,10),y-s,{colour:c,kind:"pebble",dirt:.2},-1);}
    // The name in short round drums on the glass towards the road, and small ones under it (2021-07-22).
    const F=facing([C[0],C[1]-8.62],[0,-1],10),dot=(u,v,r,l,c)=>{F.pipe([[u,v,0],[u,v,l]],r,{colour:"33291f",kind:"metal",sides:10});F.pipe([[u,v,l],[u,v,l+.012]],r*.96,{colour:c,kind:"metal",sides:10,cap:true,dirt:.2});},P=.62,Y=G+3.95;
    const K=[...Array.from({length:7},(_,i)=>[0,i]),[1,3.3],[1.85,4.2],[2.7,5.1],[3.5,6],[1.55,2.5],[2.35,1.65],[3.2,.8],[4,0]],ONE=[...Array.from({length:7},(_,i)=>[0,i]),[-1,5.1],[-1,0],[1,0]];
    for(const [x,list] of [[1.7,K],[6,ONE],[8.5,ONE]])for(const [a,b] of list)dot(x+a*P,Y+b*P,.23,.4,"c9a468");
    const small={M:[[0,0],[0,1],[0,2],[0,3],[0,4],[1,3],[2,2],[3,3],[4,0],[4,1],[4,2],[4,3],[4,4]],U:[[0,1],[0,2],[0,3],[0,4],[1,0],[2,0],[3,1],[3,2],[3,3],[3,4]],S:[[3,4],[2,4],[1,4],[0,3],[1,2],[2,2],[3,1],[2,0],[1,0],[0,0]],E:[[0,0],[0,1],[0,2],[0,3],[0,4],[1,0],[2,0],[3,0],[1,2],[2,2],[1,4],[2,4],[3,4]],A:[[0,0],[.3,1],[.7,2],[1.1,3],[1.5,4],[1.9,3],[2.3,2],[2.7,1],[3,0],[1.5,1.6]]};
    [..."MUSEA"].forEach((l,i)=>{for(const [a,b] of small[l])dot(1.7+i*1.55+a*.17,G+2.45+b*.17,.055,.12,"c9a468");});}

  // ==== White honeycomb panels: rows of eyes that hold plants, half a cell out of step from row to row (2021-07-22). ====
  const comb=(F,v0,v1,green=false)=>{const L=F.L,n=Math.max(1,Math.round(L/1.5)),w=L/n,rows=Math.max(1,Math.round((v1-v0)/.46)),h=(v1-v0)/rows;F.plane(0,L,v0,v1,.03,{colour:"b9b3a4",kind:"paint",dirt:.4});F.box(0,L,v1-.05,v1+.06,-.1,.36,{colour:"dcd8cc",kind:"paint",skip:"b"});F.box(0,L,v0-.06,v0+.04,-.05,.34,{colour:"dcd8cc",kind:"paint",skip:"b"});
    for(let r=0;r<rows;r++)for(let i=0;i<n+(r%2);i++){const u=(i+(r%2?0:.5))*w,v=v0+(r+.5)*h,A=w/2,B=h*.98,rx=.24,ry=.21,m=8,pt=(k,f)=>{const t=k/m*PI*2,c=Math.cos(t),s=Math.sin(t);return f?[Math.min(L,Math.max(0,u+A*c)),Math.min(v1,Math.max(v0,v+B*s*(1-.62*Math.abs(c)))),.3+.05*Math.abs(c)]:[Math.min(L,Math.max(0,u+rx*c)),v+ry*s-.05,.07];};
      for(let k=0;k<m;k++){const a=pt(k,1),b=pt(k+1,1),c=pt(k+1,0),d=pt(k,0),up=Math.sin((k+.5)/m*PI*2),q=[a,b,c,d].map(p=>{const [x,y,z]=F.P(...p);return [...sd([x,z]),y];});street.tilt(q,{colour:"e2ddd0",kind:"plaster",dirt:.28,small:true,light:up>0?.74:1},F.N(-Math.cos((k+.5)/m*PI*2)*.6,-up*.6,.8));}
      const hole=Array.from({length:m},(_,k)=>pt(k,0)).map(p=>{const [x,y,z]=F.P(...p);return [...sd([x,z]),y];});for(let k=1;k<m-1;k++)street.tilt([hole[0],hole[k],hole[k+1]],{colour:"2e3a25",kind:"plaster",dirt:.6,small:true},F.N(0,0,1));
      if(green&&u>.2&&u<L-.2)F.leaves(u-.18,u+.18,v-.1,.16,{high:.24,wide:.22,n:5,size:1.5});}};
  const slats=(F,v0,v1)=>{F.plane(0,F.L,v0,v1,0,{colour:"251b16"});const n=Math.round(F.L/.34);for(let k=0;k<n;k++)F.box(F.L*(k+.2)/n,F.L*(k+.75)/n,v0,v1,0,.07,{colour:pick(["4a352b","412d25","533c30"]),kind:"paint",skip:"bud",small:true,dirt:.08});};
  const clad=(ring,base,mid,top,{north=null}={})=>{const r=right(ring);r.forEach((p,i)=>{const q=r[(i+1)%r.length],F=wall(q,p);if(F.L<.5){F.plane(0,F.L,base,top,0,{colour:"b9b3a4",kind:"paint"});return;}
      if(north&&F.N(0,0,1)[2]<-.9&&F.L>6){comb(F,north,top,true);F.plane(0,F.L,base,north,0,{colour:"26292c",kind:"stone"});}else{slats(F,base,mid);comb(F,mid,top);}});
    flat(r,top,{colour:"8e908b",kind:"pebble",dirt:.1});};
  // The block west of the drop-off, with the stepped fountain before it; the lavatories and plant east of the pavilion, one storey higher.
  const FOUNT=[45.4,309.4];
  clad([[40.3,309.6],[51.8,308.9],[52.2,314.8],[54.4,314.6],[55.1,327.4],[43,328],[42.5,318.2],[40.7,318.3]],G,2.7,4.95,{north:1.85});
  {const arc=k=>Array.from({length:15},(_,i)=>{const t=PI+i/14*PI;return [FOUNT[0]+5.1*k*Math.cos(t),FOUNT[1]+.1-(1-k)*.4+5*k*Math.sin(t)];}),dark={colour:"2a3036",kind:"stone",dirt:.25};
    const ringOf=(a,b)=>[...a,...b.slice().reverse()],o=arc(1),i1=arc(.9);skirt([...o],G,G+.55,dark);flat(ringOf(o,i1),G+.55,{colour:"343b42",kind:"stone",dirt:.15});flat(i1,G+.44,{colour:"11171a",kind:"glass",dirt:.2});
    for(let k=0;k<6;k++){const a=arc(.84-.075*k);skirt(a,G+.44,G+.62+k*.15,{colour:"1b2023",kind:"stone",dirt:.2});flat(a,G+.62+k*.15,{colour:"1f2629",kind:k%2?"stone":"glass",dirt:.2});}}
  clad([[105.7,319.2],[106.9,319.2],[106.6,313.1],[108,313],[108.4,308.9],[111.6,308.7],[111.9,314],[112.8,318.8],[113.5,318.8],[114.2,331.7],[106.4,332.2]],G,3.7,7.9);
  clad([[106.7,332.2],[114.2,331.8],[114.5,337.8],[107.1,338.2]],G,3,5.2);clad([[101.4,338.5],[115.3,337.7],[115.7,345],[101.8,345.7]],G,3,5.2);

  // ==== East: the green walls of the way in to K11 MUSEA, the steps, the low white wall and the drive (2023-12-07; heights 推斷). ====
  const leafy=(ring,top)=>{const r=right(ring);r.forEach((p,i)=>{const F=wall(r[(i+1)%r.length],p);F.plane(0,F.L,G,top,0,{colour:"33411f",kind:"pebble",dirt:.7});const n=Math.round(F.L*(top-G)*9);for(let k=0;k<n;k++){const u=rand()*F.L,v=G+rand()*(top-G),s=.1+.1*rand(),a=rand()*6.3;street.tilt([[-1,0],[0,-.6],[1,0],[0,.6]].map(([x,y])=>{const c=x*Math.cos(a)-y*Math.sin(a),e=x*Math.sin(a)+y*Math.cos(a),[X,Y,Z]=F.P(u+c*s,v+e*s,.05+.09*Math.abs(y)+.08*rand());return [...sd([X,Z]),Y];}),{colour:pick(["4c6328","5f7a30","3b5122","71883a","44602c"]),kind:"plaster",dirt:.1,small:true},F.N(0,.3,1));}});flat(r,top,{colour:"4d5f2c",kind:"pebble",dirt:.8});};
  for(const [ring,top] of CUBES)leafy(ring,top);
  {const F=wall([114.4,303.2],[114.1,296.4]);F.box(1.6,5,G,3,-.05,.14,{colour:"22282a",kind:"metal",skip:"b"});for(let u=1.7;u<5;u+=.4)F.box(u,u+.04,G+.05,2.95,.14,.17,{colour:"32393b",kind:"metal",skip:"b",small:true});}
  for(let k=0;k<5;k++){const a=G+.17*(k+1),z=310.3+k*.36;flat([[104.6,z],[108.3,z],[108.3,z+.37],[104.6,z+.37]],a,{colour:"b3aea3",kind:"stone",dirt:.5});wall([108.3,z],[104.6,z]).plane(0,3.7,a-.17,a,0,{colour:"8f8a80",kind:"stone",dirt:.6});}
  flat([[104.6,312.1],[108,312.1],[108,319],[104.6,319]],G+.85,{colour:STONE,kind:"stone",dirt:.5});skirt([[104.6,310.4],[104.7,310.4],[104.7,319],[104.6,319]],G,G+.85,{colour:WHITE,kind:"stone",dirt:.5});
  for(const x of [104.7,106.4,108.2])wall([x,310],[x,312.4]).pipe([[0,G+.1,0],[0,G+1,0],[2,G+1.85,0],[2,G+.9,0]],.022,{colour:"a7aba9",kind:"metal",sides:6});
  rim([[118.9,303.4],[120.9,303.2],[123,343.4],[121,343.6]],.3,G,G+1,{colour:"c6c2b8"});flat([[118.9,303.4],[120.9,303.2],[123,343.4],[121,343.6]],G+.3,{colour:"4f5a34",kind:"pebble",dirt:0});
  // The same slabs round the Rosewood. 推斷：the far edge lies under the hotel.
  flat([[302,242.6],[312,238.6],[328,231.2],[338,227],[352.5,219.6],[364,213.2],[374,207.2],[384,200.2],[402,186.8],[414,177.6],[440.4,173.4],[418,235.8],[413.2,237.2],[414,248.3],[404.6,276],[400.4,276],[400,246],[384,246],[345,262],[302,270]],G+.009,{colour:"928f88",kind:"stone",dirt:.05,mark:.4});
  // Between the Cultural Centre and the Space Museum: brown-grey setts behind the pavement (satellite 2022-06). 推斷：確實的邊。
  flat([[-141,303.5],[-127,302.1],[-116,301.2],[-79.5,299.7],[-56,299.1],[-47.5,299],[-48.2,300.1],[-80.4,325],[-90,331],[-101,330],[-118,317],[-129,329],[-141,322]],G+.009,{colour:"a19a8e",kind:"tile",dirt:.05,mark:.4});
  // Brown bricks from the pavement to the forecourt of the Space Museum (2021-07-22).
  flat([[-47.3,298.5],[-42.3,298.3],[-17,296.9],[1,296.6],[3,299],[.6,300.6],[-2.3,297.6],[-34.7,298.45],[-47.9,300.1]],G+.009,{colour:"947064",kind:"tile",dirt:.05,mark:.37});
  // Grey slabs from the road to the wall of K11 MUSEA (2022-05-04; extent from the satellite picture of 2022-06).
  flat([[114.5,292.5],[151,292.3],[166,287.5],[181,285.3],[195,283.9],[206,281.9],[217,279.3],[227,275.9],[239,271.9],[249,267.7],[256,262.7],[269,257.4],[279,252.9],[293,246.9],[302,242.6],[302,270],[296,281],[262,284],[215,293],[200,299],[184,312],[178,335],[178,372],[139,372],[139,353],[124,353]],G+.009,{colour:"97948c",kind:"stone",dirt:.05,mark:.4});
  flat([[127.4,292.4],[158.4,291.4],[157.6,304],[164,311],[166.6,327],[168,328],[163,328],[161,320],[151,316.4],[140,318.6],[139,328],[138.8,345],[131.6,346],[128.6,324]],G+.014,{colour:"6b6964",kind:"pebble",dirt:0});

  // The timber screen round the works of the subway (2021-07-22, satellite 2022-06), and the pale lamps with a flat round head.
  rim([[93.6,291.2],[99.2,290.8],[99.6,296.2],[94,296.6]],.09,.13,1.62,{colour:"5a4435",kind:"slats",dirt:.4});flat([[93.6,291.2],[99.2,290.8],[99.6,296.2],[94,296.6]],1.4,{colour:"4a453f",dirt:.7});
  for(const [x,z,tx,tz,y] of [[65.6,295.7,.2,1,.14],[77.8,297.1,.05,1,.14],[90.6,296.4,-.1,1,.14],[118,304.4,-1,.1,G],[126.2,293.6,1,.2,G],[33.4,318,-1,0,G],[57.6,336,1,0,G],[57.4,360,1,0,G]]){const F=facing([x,z],[tx,tz]),o={colour:"b6b9b7",kind:"metal"};F.pipe([[.5,y,0],[.5,y+8,0]],[.11,.055],{...o,sides:10});F.pipe([[.5,y+7.98,0],[.5,y+8.12,.5]],.04,{...o,sides:6});F.pipe([[.5,y+8.07,.85],[.5,y+8.17,.85]],[.44,.4],{...o,sides:16,cap:true});F.pipe([[.5,y+8.069,.85],[.5,y+8.06,.85]],.36,{colour:"efe9d8",kind:"lamp",sides:14,cap:true});}
  // Blue keep-left plates at the inner edge of the loop (2021-07-22).
  for(const [x,z] of [[67.4,296.6],[81.8,296.9]]){const F=facing([x,z],[0,1]);F.pipe([[.5,.14,0],[.5,1.15,0]],.03,{colour:"8a9092",kind:"metal",sides:7});F.pipe([[.5,.95,.03],[.5,.95,.05]],.27,{colour:"1d5fae",kind:"paint",sides:20,cap:true});F.pipe([[.5,.95,.04],[.5,.95,.025]],.27,{colour:"8a9092",kind:"metal",sides:20,cap:true});F.box(.36,.64,.93,.97,.051,.056,{colour:"efefe9",kind:"paint",skip:"b",small:true});for(const k of [1,-1])F.pipe([[.36,.95,.054],[.46,.95+k*.1,.054]],.017,{colour:"efefe9",sides:4});}
}};
})();
