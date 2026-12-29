// 梳士巴利道，廣東道至漆咸道南：路面標線、安全島、南面行人路、欄杆、燈柱、交通燈、路牌、樹和行車隧道的引道。
// 路緣和車道在 studio/districts/tst.views.json 的 measured.paved；位置由衛星圖和有日期的照片量度，出處和推斷見 studio/districts/tst.md「梳士巴利道」。
// Everything here is written in the area's own metres [x, z], x east and z south, and turned into street metres of Nathan Road at the last moment.
(()=>{
const TX=-.0678,TZ=-.9977,sd=([x,z])=>[(x-13)*TX+(z-200)*TZ,(x-13)*TZ-(z-200)*TX],mix=(a,b,t)=>a+(b-a)*t,between=(p,q,t)=>[mix(p[0],q[0],t),mix(p[1],q[1],t)],far=(p,q)=>Math.hypot(q[0]-p[0],q[1]-p[1]);
// The same plan metres for the garden and the terrace beside the road (tst-garden.js, tst-terrace.js).
window.HK_TST_PLAN=({front,street})=>{
  const T=window.THREE,turn=([x,z])=>Math.atan2(x*TZ-z*TX,x*TX+z*TZ),along=(pts,f)=>{for(let i=1;i<pts.length;i++)f(pts[i-1],pts[i],i);};
  const facing=(p,to,wide=1)=>{const [s,d]=sd(p),t=turn(to),c=Math.cos(t),n=Math.sin(t);return front(s+n*wide/2,d-c*wide/2,s-n*wide/2,d+c*wide/2);},wall=(p,q)=>front(...sd(p),...sd(q));
  const split=(pts,step)=>{const out=[pts[0]];along(pts,(p,q)=>{const n=Math.max(1,Math.round(far(p,q)/step));for(let k=1;k<=n;k++)out.push(between(p,q,k/n));});return out;};
  const shifted=(pts,k)=>pts.map((p,i)=>{const a=pts[Math.max(0,i-1)],b=pts[Math.min(pts.length-1,i+1)],l=far(a,b)||1;return [p[0]-(b[1]-a[1])/l*k,p[1]+(b[0]-a[0])/l*k];});
  const within=(ring,[x,z])=>{let c=false;for(let i=0,j=ring.length-1;i<ring.length;j=i++){const [a,b]=ring[i],[p,q]=ring[j];if((b>z)!==(q>z)&&x<(p-a)*(z-b)/(q-b)+a)c=!c;}return c;};
  const right=ring=>ring.reduce((n,p,i)=>{const q=ring[(i+1)%ring.length];return n+p[0]*q[1]-q[0]*p[1];},0)<0?ring.slice().reverse():ring;
  // A flat piece of ground, or with `up` -1 the underside of a slab; and a block with upright sides. `skip` leaves out a side by its number.
  const flat=(ring,y,o,up=1)=>{for(const t of T.ShapeUtils.triangulateShape(ring.map(p=>new T.Vector2(...p)),[]))street.tilt(t.map(k=>[...sd(ring[k]),y]),o,[0,up,0]);};
  const skirt=(ring,y0,y1,o,skip=[])=>right(ring).forEach((p,i,r)=>{const q=r[(i+1)%r.length];if(far(p,q)>.02&&!skip.includes(i))wall(q,p).plane(0,far(p,q),y0,y1,0,o);});
  const round=(x,z,a,b=a,n=24,turned=0)=>Array.from({length:n},(_,i)=>{const t=i/n*Math.PI*2,u=a*Math.cos(t),v=b*Math.sin(t);return [x+u*Math.cos(turned)-v*Math.sin(turned),z+u*Math.sin(turned)+v*Math.cos(turned)];});
  return {sd,mix,between,far,turn,along,facing,wall,split,shifted,within,right,flat,skirt,round};};
// The southern kerb, west to east, and behind it the edge of the land of the promenade, which lies .33 m higher.
const KERB=[[-275.5,326],[-267,322.3],[-261.5,317.6],[-254,314],[-245,311.4],[-236,309.4],[-224.5,307.6],[-211,305.9],[-196.5,304.5],[-187,303.7],[-170,302.4],[-157,301],[-138,299.6],[-127,298.4],[-116,297.5],[-98.5,296.7],[-79.5,296],[-56,295.6],[-42.5,295],[-17,293.7],[.5,293.1],[14.5,292.8],[31,292.7],[43.7,290.7],[53.5,289.9],[64,289.2],[80,288.3],[97,287.6],[112,287.5],[131.4,287.5],[142,287.3],[152.5,284.7],[165.5,282.7],[180.5,280.6],[194.5,279.2],[205,277.4],[215.5,275],[225,271.8],[237,268],[247,264],[254,259],[267,253.6],[277,249],[291,243],[300,238.6],[310.5,234.9],[323.5,229.8],[336,223.5],[350.5,216.2],[362,209.6],[371.5,204],[381,197.4],[399.5,183.4],[411.7,174.4]];
const LAND=[[-280.8,327.6],[-271.6,327.4],[-262,321.4],[-252.5,317.8],[-235.5,313.4],[-210.6,309.9],[-186.6,307.7],[-157,305],[-141.5,303.8],[-127,302.4],[-116,301.5],[-79.5,300],[-56,299.4],[-42.3,298.6],[-17,297.2],[1,296.9],[33,296.8],[51.5,296.4],[53,301],[60,309.8],[66,311],[100,311],[109.5,306],[113.6,299],[114.5,292.6],[151,292.4],[166,287.6],[181,285.4],[195,284],[206,282],[217,279.4],[227,276],[239,272],[249,267.8],[256,262.8],[269,257.5],[279,253],[293,247],[302,242.7],[312,239],[328,231.6],[338,227.4],[352.5,220],[364,213.6],[374,207.6],[384,200.6],[402,187.2],[414,178]];
const HIGH=.331,CURB=.13;
// Ramps down to the underpass; the walls along the top, and the depth. 推斷：最深 6 米（按中線長度和一般坡度）。
(window.HK_STREET_SUNK??={}).tst=[
  {rows:[[131.4,259.3,133.4,274.9,0],[140,258.1,140.4,274.5,.3],[155,255.9,155.4,272.3,1],[170,253.6,170.4,270.1,1.9],[185,250,185.9,266.8,2.9],[200,245.9,201.4,262.8,3.9],[220,239.8,222,257,5.1],[233,235.4,237,252.6,5.8],[242.4,232.2,249,249.2,6]]},
  {rows:[[436,130.3,441.5,143.2,0],[417,140.8,425.4,153.6,1.2],[400,152.6,409.2,164.4,2.7],[384.6,163.6,393.6,175,4.2],[372,172.6,381.2,184.4,5.4],[362.7,178.6,370.2,190.4,6]]}];
// The old banyan by the Space Museum corner: place on the map, crown seen from above, height in the photograph of 2022-10-26. [x, z, height, crown, trunk, lean]
const old=window.HK_STREET_OLD(97),BANYAN=[[14,302.2,16.4,9.4,.62,0]];
const {shrubs:crown}=old.grow(BANYAN,{place:(a,b)=>[a,b],foot:()=>.35,low:3,level:.5});
const rnd=(i,k)=>{const v=Math.sin(i*12.9898+k*78.233)*43758.5453;return v-Math.floor(v);};
// Shrubs along a line: [x, foot, z, width, height, 0].
const hedge=(line,y,w,h,step=.7)=>line.slice(1).flatMap((q,i)=>{const p=line[i],n=Math.max(1,Math.round(far(p,q)/step));return Array.from({length:n},(_,k)=>{const [x,z]=between(p,q,(k+.5)/n);return [x+(rnd(k+i,1)-.5)*.2,y,z+(rnd(k+i,2)-.5)*.2,w*(.8+.4*rnd(k+i,3)),h*(.8+.4*rnd(k+i,4)),0];});});
(window.HK_TST_SIDES??={}).salisbury={cuts:[],
shrubs:[...crown.filter(([x,y,z])=>((x-14)/8)**2+((z-302.2)/8)**2+((y-7.5)/7.6)**2<1).map(q=>[...q.slice(0,5),5]),// The crown is dense, wider than high and hangs to 3 m from the ground; the upper leaves are yellow-green in the sun (2022-10-26, 2023-01-11). 推斷：葉團逐個的位置
  ...Array.from({length:156},(_,i)=>{const t=(i+.5)/156,a=i*2.39996,h=.95*t**.85,k=(h>.34?Math.sqrt(1-((h-.34)/.68)**2):.84+.16*h/.34)*(i%6?.78+.14*rnd(i,1):.4)*9.3;return [+(14+Math.cos(a)*k).toFixed(2),+(2.4+h*13.9-(i%6?0:1)).toFixed(2),+(302.2+Math.sin(a)*k).toFixed(2),3.7+1.5*rnd(i,2),2.1+.9*rnd(i,3),i%6&&.2*Math.cos(a)-.62*Math.sin(a)+.75*h+.7*rnd(i,4)>1.02?4:5];}),
  // Hedges on the beds at the ramps and the triangle, cut but uneven, light green with purple flowers between, and at the back of the southern
  // pavement in the west (2020-01-15, 2022-05-04).
  ...[[[352.2,186.4],[353.6,192],[357,194.9],[360,194.8],[367.6,190.2]],[[300.9,187],[298.8,191.4],[297.1,195],[295.8,198.6]],[[301.4,189],[301.1,194],[300.6,197.6]]].flatMap((line,k)=>hedge(line,.5,1.12,.62,.55).map((q,i)=>[...q.slice(0,5),rnd(i,k+40)<.14?1:0])),
  // Between the ramp and the slip road no trees: low bushes, yellow-green with patches of purple, behind pale leaning slabs (2022-05-04).
  ...[[[250.8,246.6],[262,241.4],[271.6,237.2],[276.4,231.6]],[[247.6,233.7],[256,231.8],[263,231.2],[271,228.7],[276.2,227.8]],[[249.4,240],[262,236.4],[274,231.8]],[[290.4,228.4],[302,222]],[[288.8,219.6],[296,217.6],[301.4,218.6]],[[289.4,224],[300.6,220.6]]].flatMap((line,k)=>hedge(line,.6,3.2,.75,1.5).map((q,i)=>[...q.slice(0,5),rnd(i,k+60)<(k>2?.7:.28)?1:rnd(i,k+70)<.75?4:0])),
  ...hedge([[-258.6,322],[-247,318.4],[-231,314.8]],.3,1.3,.7,.62),
  // Before the Rosewood: flowering trees and thin palms behind the planter (2022-05-04), places solved from the photograph.
  [-83,.02,264.8,4.3,0,3],   // the tree between the YMCA and the Peninsula, crossed from two photographs of 2021-07-22
  ...[[354.8,220.6,4.1,.5],[361.6,217.4,5.6,.5],[367.4,215.6,3.7,.5],[372.8,212.4,5.3,.5],[378.4,210.8,3.5,.5],[403.5,191.5,4,.5],[343.6,226.2,1.6,104],[347.2,224.9,1.6,110],[351.2,221.6,1.6,106],[359.6,217.6,1.6,112],[366.8,213.9,1.6,104]].map(([x,z,r,p])=>[x,.33,z,r,p,3]),
  ...hedge([[353.6,222.6],[364.4,216.6],[376,210]],.88,1.5,.9,1).map((q,i)=>[...q.slice(0,5),rnd(i,44)<.45?1:0]),...hedge([[364.6,215.9],[376.2,209.2]],.88,1,.6,.9).map(q=>[...q.slice(0,5),1]),
  // Its planter: a clipped hedge before and behind the trunk, low yellow-green plants towards the road (2023-01-11).
  ...hedge([[9.4,300],[14,300.6],[21,301.6]],.7,1,.8,.6),...hedge([[4,303.6],[10,306.8],[20.4,306.8],[22.6,303.4]],.7,1.1,.7)],
make({front,street,letter,rand}){
  const PI=Math.PI,WHITE="d6d4cc",YELLOW="d8991d",AMBER="cf9a26",BLACK="1f2122",ZINC="a7aba9",GREY="8a9092",pick=a=>a[Math.floor(rand()*a.length)];
  const D=window.HK_GROUND_DATA.tst,metres=list=>{const out=[];for(let i=0;i<list.length;i+=2)out.push([list[i]/10,list[i+1]/10]);return out;};
  const line=(p,q,c=WHITE,w=.11)=>street.line(...sd(p),...sd(q),c,w),along=(pts,f)=>{for(let i=1;i<pts.length;i++)f(pts[i-1],pts[i],i);};
  const turn=([x,z])=>Math.atan2(x*TZ-z*TX,x*TX+z*TZ);                                            // the angle that looks towards [x, z]
  const facing=(p,to,wide=1)=>{const [s,d]=sd(p),t=turn(to),c=Math.cos(t),n=Math.sin(t);return front(s+n*wide/2,d-c*wide/2,s-n*wide/2,d+c*wide/2);};
  const wall=(p,q)=>front(...sd(p),...sd(q));                                                    // looks to the left of p to q as seen from above with x to the right
  // Cut a line into marks of `on` metres with `off` between them.
  const dashes=(pts,on,off,c,w,skip=()=>false)=>{let left=0,mark=true;along(pts,(p,q)=>{const L=far(p,q);let u=0;while(u<L-1e-3){const step=Math.min(L-u,left||(mark?on:off)),a=between(p,q,u/L),b=between(p,q,(u+step)/L);if(mark&&step>.25&&!skip(between(a,b,.5)))line(a,b,c,w);left=(left||(mark?on:off))-step;if(left<1e-3){left=0;mark=!mark;}u+=step;}});};
  const shifted=(pts,k)=>pts.map((p,i)=>{const a=pts[Math.max(0,i-1)],b=pts[Math.min(pts.length-1,i+1)],l=far(a,b)||1;return [p[0]-(b[1]-a[1])/l*k,p[1]+(b[0]-a[0])/l*k];});
  const within=(ring,[x,z])=>{let c=false;for(let i=0,j=ring.length-1;i<ring.length;j=i++){const [a,b]=ring[i],[p,q]=ring[j];if((b>z)!==(q>z)&&x<(p-a)*(z-b)/(q-b)+a)c=!c;}return c;};

  // ==== 南面行人路：路緣石 .13 米，向後升到海濱平台的高度；車路口降平。 ====
  const back=(p,n)=>{let best=null;along(LAND,(a,b)=>{const ex=b[0]-a[0],ez=b[1]-a[1],det=n[0]*-ez+ex*n[1];if(Math.abs(det)<1e-6)return;const dx=a[0]-p[0],dz=a[1]-p[1],t=(dx*-ez+ex*dz)/det,u=(n[0]*dz-n[1]*dx)/det;if(t>.4&&u>=-.01&&u<=1.01&&(best===null||t<best))best=t;});return best;};
  // x from, x to, paving, whether vehicles cross. Colours from 2020-01-15, 2021-07-22 and 2022-05-04.
  const PAVING=[[-275,-141,"tile",["8f8475","928778"]],[-141,-131.6,"road"],[-131.6,-65.5,"tile",["927468","8c6f64"]],[-65.5,-47.4,"road"],[-47.4,46.6,"tile",["9a7568","947064"]],[46.6,62,"road"],[62,104.4,"stone",["9a968e","96928a"]],[104.4,112.8,"road"],[112.8,131.8,"stone",["97948c"]],[131.8,151,"road"],[151,310,"stone",["97948c","9b988f"]],[310,328,"road"],[328,380,"stone",["8f8c85","95928a"]],[380,387.4,"road"],[387.4,391.6,"stone",["8f8c85","95928a"]],[391.6,398.4,"road"],[398.4,412,"stone",["8f8c85","95928a"]]];
  const paved=x=>PAVING.find(([a,b])=>x>=a&&x<b)??PAVING.at(-1);
  {
    const rows=[];along(KERB,(p,q)=>{const n=Math.max(1,Math.round(far(p,q)/2.6)),l=far(p,q),v=[-(q[1]-p[1])/l,(q[0]-p[0])/l];for(let k=0;k<n;k++)rows.push([between(p,q,k/n),v]);});rows.push([KERB.at(-1),rows.at(-1)[1]]);
    const cut=rows.map(([p,v])=>{const road=paved(p[0])[2]==="road",t=back(p,v),wide=p[0]>46.4&&p[0]<114.6;return {p,v,road,y:road?0:CURB,deep:Math.max(1.2,Math.min(wide?3.4:9,t??3)),wide};});
    for(let i=1;i<cut.length;i++){
      const a=cut[i-1],b=cut[i],[,,kind,tones]=paved((a.p[0]+b.p[0])/2),in_=(o,k)=>[o.p[0]+o.v[0]*k,o.p[1]+o.v[1]*k],far_=(o,wide)=>wide?CURB*.98:HIGH-.018;
      if(kind==="road"){const s0=o=>Math.max(.1,o.deep-2.2);street.tilt([[...sd(a.p),.006],[...sd(b.p),.006],[...sd(in_(b,s0(b))),.007],[...sd(in_(a,s0(a))),.007]],{colour:"6b6964",kind:"pebble",dirt:.05},[0,1,0]);if(!a.wide&&!b.wide)street.tilt([[...sd(in_(a,s0(a))),.006],[...sd(in_(b,s0(b))),.006],[...sd(in_(b,b.deep+.3)),HIGH-.016],[...sd(in_(a,a.deep+.3)),HIGH-.016]],{colour:"6b6964",kind:"pebble",dirt:.05});continue;}
      const F=wall(b.p,a.p);if(a.y+b.y>0)street.tilt([[...sd(a.p),0],[...sd(b.p),0],[...sd(b.p),b.y],[...sd(a.p),a.y]],{colour:"a3a097",kind:"stone",dirt:.7},[-a.v[0],0,-a.v[1]]);
      street.tilt([[...sd(a.p),a.y],[...sd(b.p),b.y],[...sd(in_(b,.3)),b.y+.008],[...sd(in_(a,.3)),a.y+.008]],{colour:"aeaba2",kind:"stone",dirt:.5});
      const w=a.wide&&b.wide,da=a.deep+(w?0:.3),db=b.deep+(w?0:.3);
      for(let k=0;k<2;k++){const e=(o,d,t)=>[...sd(in_(o,mix(.3,d,t))),mix(o.y+.008,far_(o,w),t)];street.tilt([e(a,da,k/2),e(b,db,k/2),e(b,db,(k+1)/2),e(a,da,(k+1)/2)],{colour:tones[(i>>2)%tones.length],kind,dirt:.06,mark:.37});}
      if(w)street.tilt([[...sd(in_(a,da)),0],[...sd(in_(b,db)),0],[...sd(in_(b,db)),CURB*.98],[...sd(in_(a,da)),CURB*.98]],{colour:"a3a097",kind:"stone",dirt:.7},[a.v[0],0,a.v[1]]);
    }
    // Where the land stands back from the pavement the ground rises to it in a metre and a half: the drop-off, and the road to the terminus.
    for(const [pts,c] of [[LAND.slice(17,25),"96928a"],[[[-284.2,299.4],[-280.8,327.6]],"6b6964"]]){const out=shifted(pts,pts.length>2?-1.6:-2.2),over=shifted(pts,.3);along(pts,(p,q,i)=>street.tilt([[...sd(out[i-1]),.004],[...sd(out[i]),.004],[...sd(over[i]),HIGH-.016],[...sd(over[i-1]),HIGH-.016]],{colour:c,kind:pts.length>2?"stone":"pebble",dirt:.05}));}
  }

  // ==== 安全島和花槽：高出路面的路緣。 ====
  const T=window.THREE,raised=(ring,h,c,kind,top=c)=>{const area=ring.reduce((n,p,i)=>{const q=ring[(i+1)%ring.length];return n+p[0]*q[1]-q[0]*p[1];},0),r=area<0?ring.slice().reverse():ring,inner=r.map((p,i)=>{const a=r.at(i-1),b=r[(i+1)%r.length],m=[(p[0]-a[0])/(far(a,p)||1),(p[1]-a[1])/(far(a,p)||1)],n=[(b[0]-p[0])/(far(p,b)||1),(b[1]-p[1])/(far(p,b)||1)],t=[m[0]+n[0],m[1]+n[1]],l=Math.hypot(...t)||1,u=[t[0]/l,t[1]/l],k=.24/Math.max(.55,u[0]*n[0]+u[1]*n[1]);return [p[0]-u[1]*k,p[1]+u[0]*k];});
    r.forEach((p,i)=>{const q=r[(i+1)%r.length],j=(i+1)%r.length;if(far(p,q)<.02)return;street.tilt([[...sd(p),0],[...sd(q),0],[...sd(q),h],[...sd(p),h]],{colour:pick(["85817a","7a766f","8d8981"]),kind:"stone",dirt:.95},[q[1]-p[1],0,p[0]-q[0]]);street.tilt([[...sd(p),.002],[...sd(q),.002],[...sd(q),.07],[...sd(p),.05]].map((v,k)=>{const l=far(p,q);return [v[0]-(q[0]-p[0])/l*.004,v[1]-(q[1]-p[1])/l*.004,v[2]];}),{colour:"3f3d39",kind:"pebble",dirt:.8},[q[1]-p[1],0,p[0]-q[0]]);street.tilt([[...sd(p),h],[...sd(q),h],[...sd(inner[j]),h],[...sd(inner[i]),h]],{colour:"b1aea5",kind:"stone",dirt:.5});});
    for(const t of T.ShapeUtils.triangulateShape(inner.map(p=>new T.Vector2(...p)),[]))street.tilt(t.map(k=>[...sd(inner[k]),h-.004]),{colour:top,kind,dirt:.5});};
  const isles=D.areas.filter(([k])=>k==="refuge"||k==="planter").map(([k,list])=>[k,metres(list)]);
  // The beds at the ramps and the triangle: blocks of grey stone that lean inwards, .55 m high, a clipped hedge behind them (2022-05-04).
  const bed=(ring,h=.55,pale=false)=>{const area=ring.reduce((n,p,i)=>{const q=ring[(i+1)%ring.length];return n+p[0]*q[1]-q[0]*p[1];},0),r=area<0?ring.slice().reverse():ring,inset=k=>r.map((p,i)=>{const a=r.at(i-1),b=r[(i+1)%r.length],m=[(p[0]-a[0])/(far(a,p)||1),(p[1]-a[1])/(far(a,p)||1)],n=[(b[0]-p[0])/(far(p,b)||1),(b[1]-p[1])/(far(p,b)||1)],t=[m[0]+n[0],m[1]+n[1]],l=Math.hypot(...t)||1,u=[t[0]/l,t[1]/l],w=k/Math.max(.6,u[0]*n[0]+u[1]*n[1]);return [p[0]-u[1]*w,p[1]+u[0]*w];}),low=inset(.3),top=inset(.62),back=inset(.8);
    r.forEach((p,i)=>{const j=(i+1)%r.length,q=r[j],l=far(p,q);if(l<.02)return;const out=[q[1]-p[1],.4*l,p[0]-q[0]],n=Math.max(1,Math.round(l/(pale?1.05:.62)));street.tilt([[...sd(low[i]),.09],[...sd(low[j]),.09],[...sd(top[j]),h-.02],[...sd(top[i]),h-.02]],{colour:"4b4843",kind:"pebble",dirt:.3},out);for(let k=0;k<n;k++){const cut=pale?[-.02,1.03]:[0,.38+.24*rnd(k,i),1],g=.022/Math.max(.3,l/n);for(let m=0;m<cut.length-1;m++){const e=(k+(m?.45*rnd(k,7):0)),at=(t,v)=>between(between(low[i],low[j],t),between(top[i],top[j],t),v),a=at(Math.min(1,(e+g)/n),cut[m]+.03),b=at(Math.min(1,(e+1-g)/n),cut[m]+.03),c=at(Math.min(1,(e+1-g*2*rnd(k,3))/n),cut[m+1]-.03),d=at(Math.min(1,(e+g*2*rnd(k,4))/n),cut[m+1]-.03),y=v=>.1+(h-.1)*v+.012;street.tilt([[...sd(a),y(cut[m]+.03)],[...sd(b),y(cut[m]+.03)],[...sd(c),y(cut[m+1]-.03)],[...sd(d),y(cut[m+1]-.03)]],{colour:pick(pale?["b9b3a5","aea99c","c0baad"]:["848077","77736b","8e8a81","6d6961"]),kind:"pebble",dirt:.35},out);}}
      street.tilt([[...sd(top[i]),h],[...sd(top[j]),h],[...sd(back[j]),h],[...sd(back[i]),h]],{colour:"7a766d",kind:"pebble",dirt:.3});});
    for(const t of T.ShapeUtils.triangulateShape(back.map(p=>new T.Vector2(...p)),[]))street.tilt(t.map(k=>[...sd(back[k]),h-.05]),{colour:"56643a",kind:"pebble",dirt:0});};
  const split=(pts,step)=>{const out=[pts[0]];along(pts,(p,q)=>{const n=Math.max(1,Math.round(far(p,q)/step));for(let k=1;k<=n;k++)out.push(between(p,q,k/n));});return out;};
  for(const [kind,ring] of isles){const x=ring.reduce((n,p)=>n+p[0],0)/ring.length;raised(ring,kind==="planter"?.18:x<-150?.32:CURB,...(kind==="planter"?["a29f96","stone"]:x<-150?["8d8580","plaster"]:["98948c","stone"]));if(kind==="planter"){const tunnel=x>245&&x<285&&ring.some(p=>p[1]<236);bed(ring,tunnel?.85:.55,tunnel);}}

  // ==== 欄杆。 ====
  // Galvanised rails with upright bars on the median (2020-05-09, 2021-07-22); brown rails in a pattern of squares along both pavements in the
  // west (2020-07-21, 2022-05-04); posts with a yellow rope west of Kowloon Park Drive (2020-01-15, 2020-05-09).
  const bars=(pts,y=CURB,h=1.02)=>{const list=split(pts,2.1);along(list,(p,q)=>{const F=wall(p,q),n=Math.round(F.L/.15);for(const v of [h,.13])F.pipe([[0,y+v,0],[F.L,y+v,0]],.021,{colour:ZINC,kind:"metal",sides:5});for(let k=1;k<n;k++)F.pipe([[F.L*k/n,y+.13,0],[F.L*k/n,y+h,0]],.0085,{colour:ZINC,sides:3,kind:"metal"});});for(const p of list)facing(p,[0,1]).pipe([[.5,Math.max(0,y-.02),0],[.5,y+h+.05,0]],.032,{colour:ZINC,kind:"metal",sides:7,cap:true});};
  // Panels of thin black bars in squares hang between dark red posts; under them it is open (2023-01-11).
  const squares=(pts,y)=>{const list=split(pts,2.3),o={colour:"4a2629",sides:4,kind:"paint",dirt:.2};along(list,(p,q)=>{const F=wall(p,q),L=F.L,a=.13,b=L-.13,at=t=>mix(typeof y==="function"?y(p):y,typeof y==="function"?y(q):y,t/L),bar=(u0,v0,u1,v1,r=.0085)=>F.pipe([[u0,at(u0)+v0,0],[u1,at(u1)+v1,0]],r,o),lo=.46,hi=1.02,v=k=>mix(lo,hi,k),W=b-a;
      for(const k of [0,1])bar(a,v(k),b,v(k),.015);for(const u of [a,b])bar(u,lo,u,hi,.015);for(const k of [.26,.5,.76])bar(a,v(k),b,v(k));
      [[.09,0,1],[.18,.26,1],[.27,0,1],[.36,.76,1],[.64,.76,1],[.73,.26,1],[.82,0,.76],[.91,0,1]].forEach(([u,m,n])=>bar(a+W*u,v(m),a+W*u,v(n)));for(const u of [0,b])for(const k of [.18,.86])bar(u,v(k),u+a,v(k),.012);});
    for(const p of list)facing(p,[0,1]).pipe([[.5,Math.max(0,(typeof y==="function"?y(p):y)-.02),0],[.5,(typeof y==="function"?y(p):y)+1.12,0]],.048,{colour:"54292d",sides:8,cap:true,dirt:.2,kind:"paint"});};
  // Low rails of bent tube between round grey posts, round the refuges (2022-05-04, 2022-10-26, 2025-08-01).
  const hoops=(pts,y=CURB)=>{const list=split(pts,2.2),o={colour:"a3a7a5",kind:"metal",sides:6};for(const p of list)facing(p,[0,1]).pipe([[.5,y-.02,0],[.5,y+1.1,0]],.062,{...o,colour:"989c9a",sides:10,cap:true});along(list,(p,q)=>{const F=wall(p,q),a=.13,b=F.L-.13;F.pipe([[a,y+.02,0],[a,y+.86,0],[a+.05,y+.95,0],[a+.14,y+.99,0],[b-.14,y+.99,0],[b-.05,y+.95,0],[b,y+.86,0],[b,y+.02,0]],.021,o);for(const v of [.62,.26])F.pipe([[a,y+v,0],[b,y+v,0]],.016,o);});};
  const rope=pts=>{const list=split(pts,1.9),y=.32;for(const p of list)facing(p,[0,1]).pipe([[.5,y,0],[.5,y+1.05,0]],.036,{colour:GREY,kind:"metal",sides:8,cap:true});along(list,(p,q)=>{const F=wall(p,q);for(const [top,sag] of [[.96,.6],[.7,.8]])F.pipe(Array.from({length:7},(_,k)=>{const t=k/6;return [t*F.L,y+top-sag*t*(1-t),0];}),.014,{colour:"c9a21f",sides:4});});};
  rope([[-264.4,308.4],[-258.8,306.4],[-247,303.4],[-237.5,301.1],[-226,299.2],[-212.3,296.9]]);bars([[-212.3,296.9],[-197.5,294.4],[-191.4,293.1]],.32);
  bars([[-126.6,284.7],[-117,284.1],[-99.3,283],[-84.5,281.5],[-57,280.6],[-43.5,280.2],[-18.2,279.5]]);
  for(const pts of [[[-8.2,278.45],[-1.1,277.9],[0,279.2],[-.8,281.6]],[[-15.9,283.2],[-11,283.3],[-8.2,282.6]],[[32.6,273.5],[43,272.75]],[[43,275.55],[52.4,275]]])hoops(pts);
  // Concrete barriers of 2.4 m between the carriageways east of the Sheraton: there on 2022-05-04, 2023-03-06 and 2026-05-01, so they are lasting.
  along(split([[53.4,273.4],[70.5,270.95],[91,270.1],[111,269.2],[128,268.3]],2.4),(p,q)=>{const F=wall(p,q),L=F.L-.02,Y=.12,P=[[-.3,0],[-.3,.1],[-.17,.34],[-.1,.86],[.1,.86],[.17,.34],[.3,.1],[.3,0]],o={colour:pick(["8f897d","867f74","989185"]),kind:"plaster",dirt:.35},at=(u,[w,v])=>{const [X,y,Z]=F.P(u,Y+v,w);return [...sd([X,Z]),y];};
    for(let k=0;k+1<P.length;k++)street.tilt([at(.02,P[k]),at(L,P[k]),at(L,P[k+1]),at(.02,P[k+1])],{...o,uv:[[p[0],k*.3],[p[0]+2.4,k*.3],[p[0]+2.4,k*.3+.3],[p[0],k*.3+.3]]},F.N(0,k===3?1:.2,k<3?-1:k>3?1:0));
    for(const [u,n] of [[.02,-1],[L,1]])for(const r of [[0,1,6,7],[1,2,5,6],[2,3,4,5]])street.tilt(r.map(k=>at(u,P[k])),{...o,light:.6},F.N(n,0,0));});
  const south=(a,b,k=.45)=>{const pts=KERB.filter(([x])=>x>a+.5&&x<b-.5),at=x=>{const i=KERB.findIndex(p=>p[0]>=x),p=KERB[i-1],q=KERB[i];return between(p,q,(x-p[0])/(q[0]-p[0]));};return shifted([at(a),...pts,at(b)],k);};
  for(const [a,b] of [[-205.5,-142],[-130.6,-66.6],[-21,-8.6],[1,32.6],[43.6,46]])squares(south(a,b),CURB+.02);
  const north=[[-251,290.2],[-240,287.6],[-228,285.3],[-214,283.1],[-199,280.8],[-191.6,279.4]];squares(shifted(north,-.45),0);squares([[-138,273.1],[-122.7,271.9],[-101.6,270.2]],0);
  bars([[152.4,284],[165.5,282],[180.5,279.9],[190,279]].map(([x,z])=>[x,z+1.1]),.17);

  // ==== 行車隧道引道的矮牆和分道欄。 ====
  // Pale precast blocks two metres long, as from above in 2022-06 and 2025-07; how high they stand is 推斷 from the look over them in the pictures of K11.
  const blocks=(pts,h=.95,thick=.42)=>along(split(pts,2),(p,q)=>{const F=wall(p,q),t=thick/2,o={colour:pick(["c9c5bb","c3bfb5","cdc9c0"]),kind:"stone",dirt:.65};F.box(.012,F.L-.012,0,h,-t,t,{...o,skip:""});});
  blocks([[131.2,258.7],[140,257.7],[155,255.5],[170,253.1],[185,249.5],[200,245.4],[220,239.3],[233,234.9],[241.9,231.8]]);
  blocks([[133.9,275.4],[140.4,275],[155.4,272.8],[170.4,270.6],[185.9,267.3],[201.4,263.3],[222,257.5],[237,253.1],[249.3,249.8]]);blocks([[242.2,231.7],[249.2,249.6]],1.1);
  blocks([[362.3,178.2],[372,172],[384.6,163],[400,152],[417,140.2],[430,132.4]]);blocks([[370.6,190.9],[381.6,184.9],[394,175.5],[409.6,164.9],[425.8,154.1],[436,146.4]]);blocks([[362,178.1],[370,191]],1.1);

  // A tube on short posts along the southern wall (2022-05-04).
  {const top=split([[133.9,275.4],[140.4,275],[155.4,272.8],[170.4,270.6],[185.9,267.3],[201.4,263.3],[222,257.5],[237,253.1],[249.3,249.8]],2);along(top,(p,q)=>{const F=wall(p,q);F.pipe([[0,1.24,0],[F.L,1.24,0]],.04,{colour:"b9bcba",kind:"metal"});F.pipe([[0,.93,0],[0,1.24,0]],.03,{colour:"b9bcba",kind:"metal"});});}
  bars(shifted([[243.6,223.3],[254.5,219.6],[267.3,216],[278,210.2],[285.5,204.2],[288.9,197.5],[291,190.5],[293.3,184.8]],-.45),0);bars([[310.6,172],[311.1,178],[311.6,183],[311.8,187.4]]);

  // ==== 標線。 ====
  // Yellow bars of the signal crossings: from one kerb to the other, each bar along the traffic. [ends at one kerb, ends at the other]
  const CROSS=[[[-279.4,299],[-274.4,298.2],[-275.8,312.4],[-271.2,311.2]],[[-273.4,313.4],[-268.6,311.4],[-272.2,323.6],[-266.6,321.4]],[[-273.4,288],[-273,292.4],[-264.2,287.2],[-263.2,291.6]],[[-17.3,263.4],[-8.6,262.8],[-17.3,277.7],[-8.6,277]],[[-7.7,283.6],[0,282.8],[-7.7,292.8],[0,292.5]],[[16.8,247.7],[16.8,252.6],[26,247.7],[26.2,252.6]],[[6,239.6],[6.3,244.4],[13.6,239.6],[13.6,244.4]],[[43.4,258.6],[52,258],[43.7,271.5],[52.4,270.6]],[[33.6,276.9],[42.3,276.4],[33.6,292.1],[42.3,290.5]],[[132.8,288.1],[132.9,292.4],[138.6,288.1],[138.7,292.4]],[[144.2,288],[144.4,292.2],[150,286.8],[150.4,292]]];
  for(const [a,b,c,d] of CROSS){const n=Math.max(3,Math.round(far(a,c)/1.05));for(let i=0;i<n;i++){const t=(i+.5)/n;line(between(a,c,t),between(b,d,t),YELLOW,.46);}
    // Small white squares along both sides, and yellow ribbed slabs where the crossing meets the pavement or the refuge (2023-01-11, 2025-08-01).
    const l=far(a,c),u=[(c[0]-a[0])/l,(c[1]-a[1])/l],w=far(a,b),v=[(b[0]-a[0])/w,(b[1]-a[1])/w];for(const [p,k] of [[a,-.55],[b,.55]])for(let t=.5;t<l;t+=1.05){const m=[p[0]+u[0]*t+v[0]*k,p[1]+u[1]*t+v[1]*k];line([m[0]-v[0]*.12,m[1]-v[1]*.12],[m[0]+v[0]*.12,m[1]+v[1]*.12],WHITE,.2);}
    for(const [p,q,k] of [[a,b,-1],[c,d,1]]){const on=(o,t)=>[o[0]+u[0]*k*t,o[1]+u[1]*k*t],e=on(between(p,q,.5),1),isle=isles.find(([,r])=>within(r,e)),south=KERB.some((o,i)=>i&&(()=>{const f=KERB[i-1],L2=far(f,o),t=((e[0]-f[0])*(o[0]-f[0])+(e[1]-f[1])*(o[1]-f[1]))/L2;return t>0&&t<L2&&Math.abs((e[0]-f[0])*(o[1]-f[1])-(e[1]-f[1])*(o[0]-f[0]))/L2<2;})()),y=isle?(e[0]<-150?.32:CURB)+.008:south?.158:.014,rise=south&&!isle?.045:0;
      // On a refuge the slabs end where its kerb does.
      const cut=(m,n)=>{if(!isle)return m;for(let t=0;t<.95;t+=.05){const e=between(m,n,t);if([.7,1.6].every(k2=>within(isle[1],on(e,k2))))return between(m,n,t?t+.04:0);}return null;},P=cut(p,q),Q=cut(q,p);if(!P||!Q)continue;
      street.tilt([[...sd(on(P,.75)),y],[...sd(on(Q,.75)),y],[...sd(on(Q,1.55)),y+rise],[...sd(on(P,1.55)),y+rise]],{colour:"b79a4e",kind:"pebble",dirt:0});
      // Slabs of .4 m with raised bars across the way.
      const L=far(P,Q),n=Math.round(L/.4);for(let i=0;i<=n;i++){const m=between(P,Q,i/n),s=[on(m,.77),on(m,1.53)];street.tilt([[-.012,0],[.012,0],[.012,1],[-.012,1]].map(([w,k2])=>[...sd([s[k2][0]+v[0]*w,s[k2][1]+v[1]*w]),y+.006+rise*k2]),{colour:"7d6a38",kind:"pebble",dirt:0,small:true},[0,1,0]);}
      for(let j=0;j<8;j++){const k2=(j+.5)/8,s=[on(P,.75+.8*k2),on(Q,.75+.8*k2)];street.tilt([[s[0],-.016],[s[1],-.016],[s[1],.016],[s[0],.016]].map(([e2,w])=>[...sd([e2[0]+u[0]*w,e2[1]+u[1]*w]),y+.01+rise*k2]),{colour:"d0b465",kind:"pebble",dirt:0,small:true},[0,1,0]);}}}
  // Yellow boxes: the outline and two sets of lines across it.
  const BOXES=[[[-273.5,296.5],[-263.6,296],[-263,307.5],[-267,308.7]],[[-171.4,276.8],[-138.6,273.6],[-138.2,286.4],[-169.5,290]],[[-65.2,293.6],[-47.7,292.3],[-47.5,295],[-65,295.7]],[[.9,261.8],[27.3,259.5],[30.5,273.4],[.5,277]],[[128.3,280.2],[141.3,279.4],[141.5,282.3],[151.8,281.2],[152.4,284.2],[150.2,286.9],[128.4,287]],[[323.6,182.7],[323.2,196.4],[333.2,224.5],[308.6,234.6],[304,210],[301.8,199.5]]];
  for(const ring of BOXES){
    ring.forEach((p,i)=>line(p,ring[(i+1)%ring.length],AMBER,.18));const [o,e]=ring,l=far(o,e),u=[(e[0]-o[0])/l,(e[1]-o[1])/l],small=far(ring[1],ring[2])<4;
    for(const side of [1,-1]){const a=[u[0]*.7071-side*u[1]*.7071,u[1]*.7071+side*u[0]*.7071],n=[-a[1],a[0]],h=ring.map(p=>p[0]*n[0]+p[1]*n[1]),lo=Math.min(...h),hi=Math.max(...h);
      for(let k=lo+1.2;k<hi-.5;k+=small?2:2.7){const hits=[];ring.forEach((p,i)=>{const q=ring[(i+1)%ring.length],f=h[i]-k,g=h[(i+1)%ring.length]-k;if(f*g<0){const [x,z]=between(p,q,f/(f-g));hits.push([x*a[0]+z*a[1],[x,z]]);}});hits.sort((x,y)=>x[0]-y[0]);for(let i=0;i+1<hits.length;i+=2)if(hits[i+1][0]-hits[i][0]>.5)line(hits[i][1],hits[i+1][1],AMBER,.12);}}
  }
  // Stop lines.
  for(const [p,q] of [[[-282.7,300],[-278.6,313.6]],[[-268.4,310.4],[-265,319.8]],[[-173,277.2],[-171.4,289.6]],[[-18.6,263.2],[-18.5,278.6]],[[1.5,282],[1.6,292.6]],[[43.2,276.6],[43.4,290.3]],[[42.2,258.2],[42.4,272]],[[152.7,276.6],[153.2,283.9]],[[300.2,200.6],[302,213.4]],[[-273.2,286],[-264.6,284.9]]])line(p,q,WHITE,.3);
  // West of Kowloon Park Drive the offside lane ends in a painted island, 6 m deep (satellite 2023-03-15; its southern edge lies in shade).
  const MERGE=[[-193.5,295.2],[-172,291.2],[-161,290.3],[-156.5,293.6],[-158.5,295.8],[-186,297.6]];
  // Lanes: the measured carriageway divided evenly, as many lanes as counted from above; nothing across junctions and crossings.
  const quiet=[...BOXES,[[-196,293.8],[-172,290.6],[-154,289.4],[-154,300],[-196,303]],...CROSS.map(([a,b,c,d])=>[a,b,d,c]),[[1,259],[31.5,257],[31.5,275],[1,278]],[[-190,277],[-139,272],[-128,284],[-128,287],[-139,300],[-190,291]],[[-139,286.5],[-129,285],[-129,289],[-139,300]]].map(r=>r),still=p=>quiet.some(r=>within(r,p))||[[-283,297,-266,325],[-19,261,-8,279],[-8,281,1.4,294],[33,275,43.5,293],[43,256,52.5,272],[131.5,275,153,288]].some(([a,b,c,d])=>p[0]>a&&p[0]<c&&p[1]>b&&p[1]<d);
  const ways=D.areas.flatMap(([k,list])=>{const m=/^(lanes|slabs)(\d)$/.exec(k);if(!m)return [];const r=metres(list),n=r.length/2,a=r.slice(0,n),b=r.slice(n).reverse();return [{n:+m[2],a:a[0][0]<a.at(-1)[0]?a:a.slice().reverse(),b:a[0][0]<a.at(-1)[0]?b:b.slice().reverse()}];});
  for(const {n,a,b} of ways)for(let i=1;i<n;i++){const pts=a.map((p,k)=>between(p,b[k],i/n)),long=pts[0][0]>-20&&pts.at(-1)[0]<60;dashes(pts,long?4:2,long?2:4,WHITE,.11,still);}
  // Chatham Road South (2022-05-04): the double line that opens round the nose of the bed, lanes and the stop line of the southbound side.
  for(const pts of [[[304.15,167],[303.85,175],[302.95,181],[302.7,184.2]],[[303.85,167],[303.55,175],[302.55,180.7],[301.1,183.3]]])along(pts,(p,q)=>line(p,q,WHITE,.13));line([302.6,181.9],[301.9,182.5],WHITE,.3);
  for(const l of [[[307.2,167],[306.7,175.2],[305.3,182],[305,193]],[[315.2,170],[315.2,185.4]],[[318.9,170],[318.9,182.6]],[[322.4,170],[322.4,179.8]]])dashes(l,2,4,WHITE,.11,()=>false);
  line([312.6,187.4],[323.4,179.2],WHITE,.3);
  // Yellow lines along the pavements, none along the median: one from the Space Museum eastwards (2022-05-04, 2023-01-11, 2026-05-01), two in the
  // west (2020-07-21), none where buses stop.
  const bays=[[-104,-90],[176,247]],bus=(p,s)=>s&&bays.some(([x,y])=>p[0]>x&&p[0]<y),rings=ways.map(({a,b})=>[...a,...b.slice().reverse()]);
  ways.forEach(({a,b},own)=>{for(const [edge,k,s] of [[a,1,0],[b,-1,1]])for(const off of edge[0][0]<-130||edge[0][0]>300?[.34,.56]:[.4])along(split(shifted(edge,k*off),6),(p,q)=>{const m=between(p,q,.5),l=far(p,q)||1,n=[(q[1]-p[1])/l*k,-(q[0]-p[0])/l*k],median=[2,4,6.5].some(t=>rings.some((r,i)=>i!==own&&within(r,[m[0]+n[0]*t,m[1]+n[1]*t])));if(!median&&!still(m)&&!bus(m,s)&&!(m[0]>285&&m[0]<292&&m[1]<207)&&!isles.some(([,r])=>r.some(v=>far(v,m)<1.4)))line(p,q,AMBER,.1);});});
  // Painted islands: white edge and slanting bars.
  const gore=(ring,step=2.6)=>{ring.forEach((p,i)=>line(p,ring[(i+1)%ring.length],WHITE,.14));const xs=ring.map(p=>p[0]),lo=Math.min(...xs),hi=Math.max(...xs);for(let x=lo-6;x<hi+6;x+=step){const hits=[];ring.forEach((p,i)=>{const q=ring[(i+1)%ring.length],f=p[0]-p[1]*.7-(x-ring[0][1]*.7),g=q[0]-q[1]*.7-(x-ring[0][1]*.7);if(f*g<0)hits.push(between(p,q,f/(f-g)));});if(hits.length===2&&far(...hits)>.3)line(...hits,WHITE,.4);}};
  gore(MERGE);dashes([[-190,301],[-172,299.6],[-157,298.4]],2,4,WHITE,.11);gore([[102,261.4],[128,258.9],[128,260.4]],2.2);gore([[116,276.2],[133.4,274.9],[133.4,277]],2.2);gore([[276.6,238],[287.6,232.6],[288.8,229.8]],2.2);
  line([43.6,283.5],[97.3,278.1],WHITE,.13);line([97.3,278.1],[127,276.2],WHITE,.13);
  // Arrows and words on the lanes; `to` is where the traffic goes.
  const arrow=(p,to,side=0)=>street.mark(...sd(p),turn([-to[0],-to[1]]),1.4,4.8,(c,w,h)=>{c.fillStyle=c.strokeStyle="#d9d7cf";if(side!==2){c.fillRect(w*.42,h*.3,w*.16,h*.68);c.beginPath();c.moveTo(w*.5,0);c.lineTo(w*.78,h*.32);c.lineTo(w*.22,h*.32);c.fill();}if(side){const k=side<0||side===3?-1:1,x=u=>w*(.5+k*u);c.lineWidth=w*.15;c.beginPath();c.moveTo(x(0),h*.95);c.lineTo(x(0),h*.72);c.lineTo(x(.28),h*.56);c.stroke();c.beginPath();c.moveTo(x(.5),h*.5);c.lineTo(x(.16),h*.42);c.lineTo(x(.24),h*.66);c.fill();}});
  const E=[1,-.02],W=[-1,.03];
  for(const [p,to,s] of [[[33,263.2],E,0],[[34,267.2],E,0],[[59,259.3],E,-1],[[59,262.8],E,0],[[59,266.4],E,0],[[90,256.4],E,0],[[90,260.2],E,0],[[-36,266.4],E,-1],[[-36,270],E,0],[[-36,273.4],E,0],[[-36,276.8],E,0],[[58,279.6],W,0],[[58,283.6],W,0],[[58,287.4],W,-1],[[90,276.8],W,0],[[90,281],W,0],[[90,285.4],W,0],[[-30,283.4],W,0],[[-30,287],W,0],[[280,216.6],[1,-.42],0],[[282.4,212.4],[1,-.42],-1],[[-212,287.4],[1,-.16],-1],[[-212,291],[1,-.16],0]])arrow(p,to,s);
  const words=(p,to,list,w=2.4,l=2.2)=>{const n=Math.hypot(...to);list.forEach((t,i)=>street.mark(...sd([p[0]-to[0]/n*i*(l+.5),p[1]-to[1]/n*i*(l+.5)]),turn([-to[0],-to[1]]),w,l,(c,pw,ph)=>{const k=ph/pw/.42;c.save();c.scale(1,k);letter(c,pw,pw*.42,[t,.5,.5,.9,"#d9d7cf",{latin:/[A-Z]/.test(t),weight:700}]);c.restore();}));};
  const frame=(pts,w)=>{const o=shifted(pts,w);line(pts[0],o[0]);line(pts.at(-1),o.at(-1));dashes(pts,1.1,1.1,WHITE,.13);};
  // Bus boxes with their words, as the satellite pictures of 2022-06 and 2025-07 show them.
  for(const [p,to] of [[[73,258],E],[[192.4,244],[1,-.2]],[[219.6,235],[1,-.3]],[[206.6,275],[-1,.25]],[[231,267.6],[-1,.3]]])words(p,to,["巴士站"],2.6,2.6);
  frame([[68,259.7],[79,259.2]],-3.1);frame([[187,248],[198,244.9]],-3);frame([[214,240.4],[226,236.6]],-3);frame([[200,274.8],[214,271.8]],3);frame([[221,268.9],[240,262.8]],3);
  words([281.7,235],[.86,-.5],["STOP"],2.2,2);
  // Covers and patches, where the pictures of 2020 to 2023 show some. 推斷：確實位置。
  for(const [x,z] of [[-9.7,284.5],[-13,286.4],[-52,277.5],[-60,289.4],[-205,302.6],[-209,300.4],[-222,304.4],[-216,289.2],[20,270.4],[64,284.2],[75,266],[97,282.6],[118,262.4],[160,277],[186,273.4],[243,228.2],[262,247.2],[296,226],[340,214],[-88,277.4],[-112,291]])street.cover(...sd([x,z]),.75,.6);
  for(const [x,z,w,l,c] of [[-12.6,288.4,1.1,8,"4a4946"],[-206,303.4,5,2.4,"53514d"],[24,287,3.2,5,"4d4b48"],[66,262,2.6,7,"4e4c49"],[104,281,3,9,"504e4a"],[176,275.6,3.2,8,"4c4b48"],[-58,272.6,3,7,"4f4d4a"],[-110,276,2.8,9,"4b4a47"],[330,218,3.4,9,"4c4a47"]]){const t=[1,-.12],n=Math.hypot(...t),u=[t[0]/n,t[1]/n],q=(a,b)=>sd([x+u[0]*a-u[1]*b,z+u[1]*a+u[0]*b]);street.area([q(-l/2,-w/2),q(l/2,-w/2),q(l/2,w/2),q(-l/2,w/2)],c,{kind:"pebble",y:.01,dirt:.12});}

  // ==== 燈柱。 ====
  // Black twin lamps with half-round shades on curled arms, 14 m: places solved from the photographs of 2021-07-22, 2022-05-04 and 2022-10-26
  // (the four between -48 and 82), the one at -239 from 2020-05-09. 推斷：-95 and -143 stand in the same rhythm.
  const shade=(F,u,v,w)=>{F.pipe([[u,v+.3,w],[u,v+.2,w]],[.06,.12],{colour:BLACK,sides:8});F.pipe([[u,v+.2,w],[u,v,w]],[.12,.31],{colour:"3a3d3d",sides:12});F.pipe([[u,v,w],[u,v-.13,w]],[.29,.12],{colour:"dfe0da",sides:12,cap:true,kind:"panel"});};
  const curl=(F,h,k,reach=1.05)=>{const p=Array.from({length:8},(_,i)=>{const a=PI-i/7*PI*1.02;return [.5+k*(reach/2+Math.cos(a)*reach/2),h-.55+Math.sin(a)*.62,0];});F.pipe([[.5,h-1.6,0],...p],.036,{colour:BLACK,sides:6});F.pipe([[.5,h-1.1,0],[.5+k*.28,h-1.02,0],[.5+k*.34,h-.72,0],[.5+k*.14,h-.66,0]],.018,{colour:BLACK,sides:5});shade(F,.5+k*reach,h-.86,0);};
  const lamp=([x,z],across,{h=14.2,y=CURB,two=true,flag=null}={})=>{const F=facing([x,z],[-across[1],across[0]]);
    F.pipe([[.5,y,0],[.5,y+.22,0]],.21,{colour:BLACK,sides:12,cap:true});F.pipe([[.5,y+.2,0],[.5,y+1.9,0]],[.15,.115],{colour:BLACK,sides:12});F.pipe([[.5,y+1.86,0],[.5,y+2,0]],.15,{colour:BLACK,sides:12,cap:true});F.pipe([[.5,y+1.9,0],[.5,h-.6,0]],[.095,.055],{colour:BLACK,sides:10});F.pipe([[.5,h-.6,0],[.5,h+.12,0]],[.055,.015],{colour:BLACK,sides:6});
    curl(F,h,1);if(two)curl(F,h,-1);
    if(flag){for(const v of [5.4,7.9])F.pipe([[.5,v,0],[1.3,v,0]],.016,{colour:BLACK,sides:4});for(const k of [1,-1]){const G=facing([x,z],[-across[1]*k,across[0]*k]);G.sign(k>0?.6:-.28,k>0?1.28:.4,5.42,7.88,{w:.004,deep:.004,ground:flag,lines:[...["香","港","亞","洲","國","際","都","會"]].map((t,i)=>[t,.5,.12+i*.108,.085,"#efe9f2",{weight:600}])});}}};
  const N=[.05,-1];
  for(const [p,o] of [[[-239,301.5],{y:.32,flag:"6b3f86"}],[[-203,295.3],{y:.32}],[[-95,282.6],{}],[[-48,280.4],{flag:"6b3f86"}],[[-3.2,279.2],{flag:"6b3f86"}],[[32.6,274.7],{}],[[82,270.8],{}],[[328,196.6],{}],[[336.4,224.6],{y:.16}],[[354.7,214.6],{y:.16}],[[372.6,204],{y:.16}]])lamp(p,N,o);
  lamp([-45.7,296],[.05,-1],{two:false,y:CURB+.05});                                             // one arm, at the Space Museum corner (2021-07-22)
  // Pale lamps with a single arm on the low walls of the ramps and on the northern kerb (2022-05-04 onwards). 推斷：每枝的位置。
  const pale=(p,to,h=10,reach=1.9,y=0)=>{const F=facing(p,to),o={colour:"b3b7b7",kind:"metal"};F.pipe([[.5,y,0],[.5,y+1.4,0]],.11,{...o,sides:10});F.pipe([[.5,y+1.4,0],[.5,h,0]],[.085,.055],{...o,sides:10});F.pipe([[.5,h,0],[.5,h+.2,reach]],.032,{...o,sides:6});F.box(.36,.64,h+.13,h+.25,reach-.1,reach+.62,{colour:"c3c6c4",kind:"metal",skip:""});F.plane(.4,.6,h+.128,h+.129,reach,{colour:"c3c6c4",small:true});};
  for(const [p,to] of [[[150,249.3],[.15,1]],[[182,243.6],[.2,1]],[[213,234.6],[.3,1]],[[246,222.6],[.3,1]],[[276,212.6],[.4,1]],[[163,284.4],[-.12,-1]],[[196,280.4],[-.2,-1]],[[230,271.6],[-.3,-1]],[[262,257.2],[-.4,-1]],[[294,243],[-.4,-1]],[[116,250.6],[.05,1]],[[-150,302.4],[0,-1]],])pale(p,to,10,1.9,to[1]<0?.15:0);

  // The high white pole with green forked arms in the bed between the slip lane and Chatham Road South, solved from two pictures of 2022-05-04.
  {const F=facing([299.6,199.8],[-1,0]),white={colour:"d3d6d2",kind:"metal"},green={colour:"2f8f5b",kind:"paint",sides:6};F.pipe([[.5,.1,0],[.5,13.6,0]],[.17,.1],{...white,sides:12});F.pipe([[.5,13.5,0],[.5,14.1,0]],.16,{...green,sides:10,cap:true});for(const k of [1,-1])for(const [l,v] of [[1.2,15.3],[2.2,14.8]]){F.pipe([[.5,13.9,0],[.5+k*l*.45,v-.35,0],[.5+k*l,v,0]],[.07,.035],green);if(l>2)F.box(.5+k*l-.3,.5+k*l+.3,v-.1,v+.02,-.14,.14,{colour:"3a6b52",kind:"metal",skip:""});}}

  // ==== 交通燈。 ====
  // Black heads on grey poles with a small yellow push box, black in front (2020-01-15, 2022-10-26). Beside every crossing and stop line; 推斷：燈頭數目。
  const light=(p,heads,y=CURB)=>{const F=facing(p,[0,1]);F.pipe([[.5,Math.max(0,y-.03),0],[.5,3.75,0]],.057,{colour:GREY,sides:10,cap:true,kind:"metal"});F.box(.445,.555,y+1.02,y+1.2,.05,.115,{colour:"d9a21c",kind:"paint",skip:"b",small:true});F.plane(.465,.535,y+1.05,y+1.14,.117,{colour:"1b1c1c",small:true});for(const [x,z,man] of heads)street.signal(...sd(p),turn([x,z]),{man:!!man,v:man?2.3:2.62,lit:man?(Math.abs(x)>.5?"green":"red"):Math.abs(x)>.5?"green":"red"});};   // the traffic on Salisbury Road runs, whoever crosses it waits
  const EAST=[1,0],WEST=[-1,0],NORTH=[0,-1,1],SOUTH=[0,1,1];
  for(const [p,heads,y] of [[[-264.6,320.9],[EAST,NORTH]],[[-264.4,308.4],[EAST,SOUTH,NORTH],.32],[[-280,297.6],[SOUTH,WEST],0],[[-283.6,314.6],[WEST],0],[[-262.6,293],[[0,-1],[-1,0,1]],0],[[-274.6,286.6],[[0,-1],[1,0,1]],0],[[-179.6,271.4],[WEST],.3],[[-190.8,293],[WEST],.32],[[-136.6,272.9],[WEST],0],[[-18.1,262.4],[WEST,SOUTH],0],[[-17.1,279.6],[WEST,NORTH]],[[-8,262],[SOUTH],0],[[.9,293.9],[EAST,NORTH]],[[-.25,281.3],[EAST,SOUTH]],[[.05,279.9],[NORTH]],[[-8.5,294],[NORTH]],[[15.2,246.4],[[0,-1],[1,0,1]],0],[[27.4,246.8],[[-1,0,1]],0],[[42.4,257.3],[WEST,SOUTH],0],[[43.2,272.9],[WEST,NORTH]],[[52.9,256.7],[SOUTH],0],[[32.7,293.5],[NORTH]],[[43.3,291.6],[EAST,NORTH]],[[42.9,275.6],[EAST,SOUTH]],[[153.8,285.4],[EAST]],[[131,288.4],[[1,0,1]]],[[299.9,199.4],[WEST],0],[[301.8,217.6],[WEST],.18]])light(p,heads,y);

  // ==== 路牌。 ====
  const post=(p,h,y=0,c=GREY)=>facing(p,[0,1]).pipe([[.5,Math.max(0,y-.02),0],[.5,h,0]],.038,{colour:c,sides:8,cap:true,kind:"metal"});
  const disc=(p,to,v,r,draw,back="8b8f90")=>{const F=facing(p,to);F.pipe([[.5,v,.045],[.5,v,.06]],r,{colour:back,kind:"metal",sides:22,cap:true});F.pipe([[.5,v,.05],[.5,v,.04]],r,{colour:back,kind:"metal",sides:22,cap:true});F.sign(.5-r,.5+r,v-r,v+r,{w:.05,deep:.014,ground:null,px:150,draw:(c,w,h)=>{c.beginPath();c.arc(w/2,h/2,w*.49,0,7);c.clip();draw(c,w,h);}});};
  const keep=(c,w,h)=>{c.fillStyle="#1d5fae";c.fillRect(0,0,w,h);c.translate(w/2,h/2);c.rotate(-PI*.75);c.fillStyle="#f2f2ee";c.fillRect(-w*.055,-h*.12,w*.11,h*.42);c.beginPath();c.moveTo(0,-h*.34);c.lineTo(w*.2,-h*.08);c.lineTo(-w*.2,-h*.08);c.fill();};
  const stop=(c,w,h)=>{c.fillStyle="#b8231f";c.fillRect(0,0,w,h);c.fillStyle="#f2f2ee";c.fillRect(w*.16,h*.4,w*.68,h*.2);};
  // Keep left at the ends of the islands (2020-05-09, 2022-10-26); no entry at the mouths that only let traffic out.
  for(const [p,to,y] of [[[-263.6,308],[-1,0],.32],[[-191.8,293.5],[1,0],.32],[[-126.4,284.6],[-1,0],CURB],[[-17.9,279.1],[1,0],CURB],[[.05,279.86],[1,0],CURB],[[31.9,274.9],[-1,0],CURB],[[127.2,268.3],[1,0],CURB],[[290.4,221],[-1,.2],.18],[[326.6,197.2],[-1,.2],CURB]]){post(p,2.6,y);disc(p,to,2.2,.3,keep);}
  for(const [p,to] of [[[46,290.9],[0,-1]],[[103.8,288.6],[0,-1]],[[-262.8,284.6],[0,1]],[[-142,300.4],[0,-1]]]){post(p,2.75,.1);disc(p,to,2.35,.3,stop);}
  // The name plate seen on 2020-07-21; its house numbers are worn off and left out.
  {const p=[-200,280.2],F=facing(p,[.16,-1],1.7);for(const u of [.45,1.25])F.pipe([[u,0,0],[u,2.75,0]],.045,{colour:"8fa3ad",sides:8,kind:"metal"});for(const k of [1,-1]){const G=facing(p,[.16*k,-k],1.7);G.sign(.05,1.65,2.3,2.78,{w:.05,deep:.02,ground:"15171a",px:170,draw:(c,w,h)=>{c.fillStyle="#f1f1ec";c.beginPath();for(const [x,y] of [[.02,.5],[.08,.06],[.92,.06],[.98,.5],[.92,.94],[.08,.94]])c.lineTo(w*x,h*y);c.fill();},lines:[["Salisbury Road",.5,.3,.34,"#15171a",{latin:true,weight:600}],["梳士巴利道",.5,.7,.38,"#15171a",{weight:600,gap:.12}]]});}}
  // Blue signs over the way into the underpass: the words as they can be read on 2026-05-01, the same lines of letters as on 2022-05-04 and
  // 2022-10-26. The red mark of the railway on the first is left out. 推斷：每塊牌的闊度和高度。
  {const a=[134.4,250],b=[135.7,268.2],F=wall(b,a),o={colour:"9da2a2",kind:"metal",skip:""},G=wall(a,b);F.box(0,.3,0,7.6,-.15,.15,o);F.box(F.L-.3,F.L,0,7.6,-.15,.15,o);for(const v of [6.1,7.2])F.box(0,F.L,v,v+.14,-.1,.1,o);
    const west=F.N(0,0,1)[0]<0?F:G,way=(c,x,y,h)=>{c.fillStyle="#eef0ee";c.beginPath();for(const [u,v] of [[-.13,-.5],[.13,-.5],[.13,.02],[.62,.02],[0,.5],[-.62,.02],[-.13,.02]])c.lineTo(x+u*h,y+v*h);c.fill();},ink="#eef0ee",en={latin:true,weight:500},zh={weight:500};
    for(const [u,w,h,arrows,lines] of [[1.1,3.9,2.45,[.45],[["Middle Road",.5,.2,.2,ink,en],["中間道",.36,.5,.26,ink,zh]]],[5.3,3.7,2.45,[.45],[["All Districts",.5,.2,.2,ink,en],["往各區",.5,.5,.26,ink,zh]]],[10.6,6.6,3,[.24,.72],[["Tsim Sha Tsui (E), Hong Kong",.5,.13,.145,ink,en],["Kwun Tong & Sha Tin",.5,.28,.145,ink,en],["尖沙咀(東), 香港",.5,.47,.19,ink,zh],["觀塘及沙田",.5,.67,.19,ink,zh]]]])
      west.sign(u,u+w,6.7-h/2,6.7+h/2,{w:.16,deep:.08,ground:"1c5fa8",edge:"e8eaea",px:64,lines,draw:(c,W,H)=>{for(const x of arrows)way(c,W*x,H*.87,H*.15);}});}
  // At the Space Museum corner: a blue plate that points the way to the station, on the lamp post, and a leaning sign post (2021-07-22). The mark of the railway is left out.
  {const F=facing([-45.7,295.96],[0,1]);F.pipe([[.5,4.44,0],[1.8,4.44,0]],.02,{colour:BLACK,sides:6});F.sign(.55,1.8,3.8,4.42,{w:.02,deep:.03,ground:"1d5aa6",px:110,draw:(c,W,H)=>{c.fillStyle="#eef0ee";c.beginPath();c.arc(W*.17,H*.14,H*.07,0,7);c.fill();c.fillRect(W*.15,H*.22,W*.045,H*.22);c.fillRect(W*.13,H*.42,W*.028,H*.22);c.fillRect(W*.187,H*.42,W*.028,H*.22);c.fillStyle="#b8322a";c.beginPath();c.arc(W*.45,H*.36,H*.22,0,7);c.fill();c.fillStyle="#9dbbe0";c.fillRect(0,H*.76,W,H*.24);c.fillStyle="#eef0ee";c.fillRect(W*.66,H*.32,W*.16,H*.08);c.beginPath();c.moveTo(W*.9,H*.36);c.lineTo(W*.8,H*.18);c.lineTo(W*.8,H*.54);c.fill();}});
    const L=facing([-49.7,297.1],[1,0]);L.pipe([[.5,.15,0],[.42,3,-.05]],.038,{colour:"8a9092",kind:"metal",sides:8,cap:true});L.box(.12,.72,2.5,2.95,-.06,-.04,{colour:"9a9d9b",kind:"metal",skip:""});}
  // The bank of brown square tiles at the western end of the museum's pool, between a low wall and a double handrail (2021-07-22; satellite 2022-06). 推斷：高度。
  {const B=[[-39.9,298.6],[-32.6,298],[-39.9,304.4]],y=[.44,.44,1.25],o={colour:"a27c6e",kind:"stone",dirt:.1};street.tilt(B.map((p,i)=>[...sd(p),y[i]]),{...o,uv:[[0,0],[14,0],[0,12]]});street.tilt([[...sd(B[0]),.1],[...sd(B[2]),.1],[...sd(B[2]),y[2]],[...sd(B[0]),y[0]]],{...o,colour:"7d574c"},[-1,0,0]);street.tilt([[...sd(B[0]),.1],[...sd(B[1]),.1],[...sd(B[1]),y[1]],[...sd(B[0]),y[0]]],{...o,colour:"c9c4ba"},[0,0,-1]);street.tilt([[...sd(B[1]),.3],[...sd(B[2]),.3],[...sd(B[2]),y[2]],[...sd(B[1]),y[1]]],o,[1,0,1]);
    const F=wall([-40.1,305],[-40.1,297.9]);for(const [v,w] of [[.95,.03],[.7,.02]])F.pipe([[0,.5+v,0],[F.L-.6,.42+v,0],[F.L-.15,.3+v,0],[F.L,.05+v,0]],w,{colour:"8f8f8a",kind:"metal",sides:8});for(let u=.2;u<F.L;u+=1.6)F.pipe([[u,.3,0],[u,1.4,0]],.022,{colour:"8f8f8a",kind:"metal",sides:6});}
  // Before the Rosewood: a low pale planter, red leaves and light green shrubs, and the way in and out of its forecourt (2022-05-04). 推斷：花槽和車路的邊線。
  {const R=[[352,222.6],[364,215.8],[376.4,208.6],[379.4,211],[378.4,215.8],[366,219.8],[354.4,223.4]],P=window.HK_TST_PLAN({front,street});P.skirt(R,HIGH,HIGH+.62,{colour:"cbc6ba",kind:"stone",dirt:.35});P.flat(R,HIGH+.56,{colour:"566236",kind:"pebble",dirt:0});along([...R,R[0]],(p,q)=>wall(p,q).box(-.04,far(p,q)+.04,HIGH+.55,HIGH+.64,-.3,.03,{colour:"d2cdc2",kind:"stone",skip:"",dirt:.3}));
    const round=(pts,n=3)=>{for(;n--;)pts=pts.flatMap((p,i)=>i?[...(i>1?[between(pts[i-1],p,.25)]:[pts[0]]),i<pts.length-1?between(pts[i-1],p,.75):p]:[]);return pts;};
    P.flat([...round([[382.5,201.4],[386,205.4],[388.4,210.4],[389.2,217],[389.6,225]]),...round([[397.2,225],[397,214],[397,205],[398.2,196],[401.2,187.6]]),...round([[394.2,192.9],[394.6,197.6],[393.2,202.4],[391.4,202],[390.8,198.6],[390,195.9]])],HIGH+.014,{colour:"6b6964",kind:"pebble",dirt:0});}
  {const F=facing([312,188.5],[0,1]);F.pipe([[.5,.13,0],[.5,.75,0]],.16,{colour:"dcdad2",kind:"paint",sides:14});F.pipe([[.5,.75,0],[.5,1.05,0]],.16,{colour:"e0782a",kind:"paint",sides:14,cap:true});}   // a lit bollard at the end of the median (2022-05-04)
  // Bus stops on the map: a pole and a coloured flag, no names of lines or companies (2022-05-04).
  for(const [x,z,c] of [[-97,298.4,"7b2d6b"],[194,280,"b3262b"],[207.5,277.8,"7b2d6b"],[219.5,274.8,"c9a21f"],[232.5,270.6,"b3262b"],[249.6,263.4,"7b2d6b"],[246.4,221.2,"b3262b"],[-287.9,300.7,"b3262b"]]){const n=z<230||x<-280,y=n?0:.16;post([x,z],2.9,y,"6c7173");for(const k of [1,-1]){const F=facing([x,z],[k,0]);F.sign(.12,.88,2.2,2.86,{w:.03,deep:.02,ground:"e9e9e4",draw:(q,w,h)=>{q.fillStyle="#"+c;q.fillRect(0,0,w,h*.42);q.fillStyle="#55595a";for(let i=0;i<3;i++)q.fillRect(w*.14,h*(.54+.13*i),w*(.7-.14*i),h*.05);}});}const F=facing([x,z],[0,n?1:-1]);F.papers([[.28,.72,1.0,1.75,"eceae4",9]],.05);F.box(.26,.74,.97,1.78,.02,.045,{colour:"6c7173",kind:"metal",small:true});}
  // The covered walk to the eastern door of K11 MUSEA: brown posts and beams, a flat roof, dark glass at the side of the road, the old stone wall
  // under its eastern half; and the red eight-sided sign opposite the slip road (2022-05-04). 推斷：確實位置和闊度。
  {const front=[[255.2,260.6],[269,254.9],[279,250.4],[288,246.4]],o={colour:"6e4a38",kind:"metal",skip:""};along(front,(p,q)=>{const F=wall(q,p),n=Math.max(1,Math.round(F.L/3.1)),y=.24;F.box(0,F.L,2.82,2.94,-2.5,.15,o);for(let k=0;k<=n;k++){const u=Math.min(F.L-.07,Math.max(.07,F.L*k/n));F.box(u-.07,u+.07,y,2.82,-.12,.02,o);F.box(u-.05,u+.05,y,2.82,-2.2,-2.1,o);F.box(u-.05,u+.05,2.7,2.82,-2.4,.1,o);if(k<n)for(const [a,b] of [[.1,.5],[.5,.9]])F.box(u+F.L/n*a+.03,u+F.L/n*b-.03,y+(p[0]>268?.5:.1),y+1.12,-.08,-.04,{colour:"4c5450",kind:"panel",dirt:.2,skip:""});}if(p[0]>268)F.box(0,F.L,.02,.72,-.3,.06,{colour:"8c7f6a",kind:"stone",dirt:.6,skip:""});});}
  post([265.4,253.9],2.75,.13);{const F=facing([265.4,253.9],[.36,-.93]);F.pipe([[.5,2.5,.05],[.5,2.5,.04]],.39,{colour:"8b8f90",kind:"metal",sides:8,cap:true});F.sign(.12,.88,2.12,2.88,{w:.05,deep:.014,ground:null,px:150,draw:(c,w,h)=>{c.fillStyle="#b3202a";c.beginPath();for(let k=0;k<8;k++)c.lineTo(w/2+w*.53*Math.cos((k+.5)*PI/4),h/2+h*.53*Math.sin((k+.5)*PI/4));c.fill();},lines:[["STOP",.5,.36,.24,"#f2f1ec",{latin:true,weight:700}],["停",.5,.66,.24,"#f2f1ec",{weight:700}]]});}
  // Before K11 MUSEA: two shelters with a flat brown roof and yellow panels (2022-05-04). 推斷：長 12 米、確實位置。
  for(const [a,b] of [[[186,282.4],[198,280.6]],[[214,277.6],[226,274.2]]]){const F=wall(b,a),o={colour:"6b4632",kind:"metal",skip:""};F.box(0,F.L,2.72,2.86,-.9,.9,o);for(let u=.3;u<F.L;u+=2.85)F.box(u,u+.12,.2,2.72,-.7,-.58,o);for(const u of [1.2,8.4]){F.box(u,u+1.9,.5,2.3,-.72,-.56,{colour:"54514b",kind:"metal",skip:""});F.plane(u+.08,u+1.82,.6,2.2,-.552,{colour:"d6a42c",kind:"panel",dirt:.1});}F.box(3.6,7.6,.62,.68,-.55,-.2,{colour:"7b7d7a",kind:"metal",skip:""});}
  // Litter bins and a hydrant (2020-01-15, 2022-10-26).
  const bin=(p,y)=>{const F=facing(p,[0,-1]);F.pipe([[.5,y,0],[.5,y+.78,0]],.23,{colour:"d55a22",sides:14});F.pipe([[.5,y+.78,0],[.5,y+.93,0]],[.23,.14],{colour:"d55a22",sides:14,cap:true});F.plane(.36,.64,y+.54,y+.7,.232,{colour:"121110",small:true});};
  for(const [x,z] of [[2.6,295.4],[45.4,292.6],[-120,299.8]])bin([x,z],.24);bin([-103,268.6],0);
  {const F=facing([-257.6,316.9],[0,-1]),o={colour:"b22a22",sides:10};F.pipe([[.5,.2,0],[.5,.85,0]],.1,o);F.pipe([[.5,.85,0],[.5,1,0]],[.12,.05],{...o,cap:true});F.pipe([[.3,.66,0],[.7,.66,0]],.05,{...o,cap:true});}

  // ==== 老榕樹。 ====
  // The trunk is a bundle of roots let down from the boughs and grown together; some stand free of it.
  {const C=[14,302.2],F=facing(C,[0,1]),o=F.P(0,0,0),u=F.P(1,0,0).map((v,i)=>v-o[i]),w=F.P(0,0,1).map((v,i)=>v-o[i]),at=([a,y,b])=>[(a-o[0])*u[0]+(b-o[2])*u[2],y,(a-o[0])*w[0]+(b-o[2])*w[2]];old.draw(F,at,0,"6d6154",3);
    for(let i=0;i<30;i++){const a=i*2.4,free=i>=24,q=free?1.5+1.6*rand():.42+.34*rand(),r=free?.05+.05*rand():.1+.11*rand(),turned=(rand()-.5)*.7,p=[[1.45,.3],[1.12,.75],[1,1.7],[1.08,2.8],[1.65,4.2]].map(([k,y],j)=>{const e=a+turned*j/4,m=free?q*(1-.09*j):q*k;return [C[0]+Math.cos(e)*m,y,C[1]+Math.sin(e)*m];});
      for(let j=0;j<4;j++)F.pipe([at(p[j]),at(p[j+1].map((v,n)=>v+(v-p[j][n])*.06))],[r*[1.5,1.05,.95,1][j],r*[1.05,.95,1,1.1][j]],{colour:pick(["76675a","655849","83735f","594d41"]),kind:"bark",sides:6,dirt:.5});}
    // The planter: a granite edge, soil; before it a slab of stone that leans back on its base, with a plate of metal. 推斷：尺寸由照片估計，字看不清不寫。
    const ring=[[9.3,299],[14,299.4],[21.6,300.2],[24.4,303],[22.4,308],[8,308],[2.6,304.4],[2.4,300.2]],GRANITE="98958d",y0=.32;
    window.HK_TST_PLAN({front,street}).skirt(ring,y0,y0+.45,{colour:GRANITE,kind:"stone",dirt:.5});for(const t of T.ShapeUtils.triangulateShape(ring.map(p=>new T.Vector2(...p)),[]))street.tilt(t.map(k=>[...sd(ring[k]),y0+.38]),{colour:"56592f",kind:"pebble",dirt:0});
    along([...ring,ring[0]],(p,q)=>{const E=wall(p,q);E.box(-.05,E.L+.05,y0+.42,y0+.5,-.3,.04,{colour:"a5a29a",kind:"stone",skip:"",dirt:.3});});
    const st={colour:"85827b",kind:"stone",dirt:.35};
    const N=facing([6.3,298.1],[-.27,-.96],6);N.box(0,6,y0,y0+.42,-2.7,0,{colour:"8e8b84",kind:"stone",dirt:.5,skip:"u"});
    const on=(k,t,up=0)=>{const [X,Y,Z]=N.P(k,mix(y0+.44,y0+1.28,t)+up,-.12-2.3*t);return [...sd([X,Z]),Y];},slab=(a,b,t,u,c)=>street.tilt([on(a,t,.012),on(b,t,.012),on(b,u,.012),on(a,u,.012)],{colour:c,kind:"pebble",dirt:.1},N.N(0,1,.4));
    street.tilt([on(0,0),on(6,0),on(6,1),on(0,1)],{colour:"55514b",kind:"pebble",dirt:.1},N.N(0,1,.4));for(let j=0;j<4;j++)for(let k=-1;k<4;k++){const a=Math.max(.62,.62+k*1.5+(j%2?.75:0)),b=Math.min(5.38,.6+(k+1)*1.5+(j%2?.75:0));if(b-a>.1)slab(a+.01,b-.01,j/4+.008,(j+1)/4-.008,pick(["7f7b73","77736c","88837b"]));}for(const [a,b] of [[.01,.59],[5.41,5.99]])slab(a,b,.004,.996,"8d8982");
    for(const [k,s] of [[0,-1],[6,1]])street.tilt([[y0+.42,0],[y0+.44,-.12],[y0+1.28,-2.42],[y0+1.28,-2.6],[y0+.42,-2.7]].map(([v,d])=>{const [X,Y,Z]=N.P(k,v,d);return [...sd([X,Z]),Y];}).slice(0,4),st,N.N(s,0,0));
    street.tilt([N.P(0,y0+.42,-2.6),N.P(6,y0+.42,-2.6),N.P(6,y0+1.28,-2.45),N.P(0,y0+1.28,-2.45)].map(([X,Y,Z])=>[...sd([X,Z]),Y]),st,N.N(0,0,-1));
    street.tilt([on(1.7,.3,.03),on(3.3,.3,.03),on(3.3,.72,.03),on(1.7,.72,.03)],{colour:"b9c0c2",kind:"metal",dirt:.1},N.N(0,1,.4));}
}};
})();
