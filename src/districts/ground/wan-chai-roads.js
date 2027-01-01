// 灣仔北的馬路：黃色過路線、黃格、停車線、箭嘴、「巴士站」字、雙黃線、交通燈、路燈、鐵欄、巴士站、候車亭和路牌。
// 標線由 2025-04-15 的衛星圖讀出；巴士站、交通燈和候車亭的位置取自 OpenStreetMap（© OpenStreetMap contributors，ODbL）；款式照 2022-05-06（港灣道）、
// 2022-11-26、2025-11-19（菲林明道、會議道）、2026（龍景街）、2026-01-30（博覽道東）的照片（studio/districts/wan-chai.md）。推斷：雙黃線沿哪幾條路、路燈的間距、交通燈每枝的朝向。
(window.HK_WC_SIDES??={}).roads={make(kit){
  const K=window.HK_WC_KIT(kit),{WHITE,AMBER,far,mid,line,split,cross,box,arrow,words,light,lamp,railing,keep,noEntry,name,stop,shelter,bin,ROADS,near,road,kerb,clear,aside,along,facing}=K;
  // Striped crossings: [ends at one kerb, ends at the other].
  const CROSS=[[[-448.3,-188],[-439,-188],[-448.3,-180],[-439,-180]],[[-439.5,-170.3],[-429.2,-170.3],[-439.5,-161.8],[-429.2,-161.8]],[[-440.3,-154.6],[-430,-154.6],[-440.3,-146],[-430,-146]],[[-459.5,-140],[-460.5,-136],[-446.5,-137],[-447.5,-133]],
    [[115.9,-172.7],[115.9,-168.4],[122.7,-172.7],[122.7,-168.4]],[[127.4,-169.4],[127.4,-165],[141,-169.4],[141,-165]],[[100,-162.6],[106.4,-162.6],[100,-153.6],[106.4,-153.6]],[[99.4,-145.6],[105,-145.6],[99.4,-137.6],[105,-137.6]],[[119,-130],[119,-125.6],[134.4,-129.6],[134.4,-125.4]],[[138.6,-123.4],[138.6,-119],[147.4,-122.6],[147.4,-118.4]],
    [[369,-145.6],[374,-145.6],[369,-135],[374,-135]],[[375,-133.6],[380,-133.6],[375,-125],[380,-125]],[[119.6,12.4],[124,12.4],[119.6,28],[124,28]]];
  const BOXES=[[[113.6,-162.6],[145.6,-163.4],[146.6,-129.4],[113,-137]],[[172.4,-127.8],[189.4,-124.6],[188.6,-121],[171.8,-124]],[[262,-126.6],[273,-126.6],[273,-122],[262,-122]],[[382.6,-147],[404,-151],[409,-131.4],[386,-126]],[[125.4,13.8],[143.6,12],[143.8,25.5],[126.2,27.4]],[[150.6,11.6],[156,11.2],[156.4,18.4],[151,18.8]],[[350,-2.3],[371.2,-4.3],[364.7,3.9],[350.5,3.6]],
    [[-234,-3],[-222,3.5],[-215,13],[-212.4,21],[-220.6,23],[-225,14],[-235,5]],[[94,-335],[104,-343],[116,-343.8],[117,-338],[110,-336],[103,-332],[101,-326],[92,-326]]];
  CROSS.forEach(c=>cross(c));BOXES.forEach((b,i)=>box(b,i===1||i===2||i===5?1.9:2.7));
  const within=(r,[x,z])=>{let s=false;r.forEach(([a,b],i)=>{const [c,d]=r[(i+1)%r.length];if((b>z)!==(d>z)&&x<(c-a)*(z-b)/(d-b)+a)s=!s;});return s;},still=p=>BOXES.some(b=>within(b,p))||CROSS.some(([a,b,c,d])=>within([a,b,d,c],p)||far(mid(a,d,.5),p)<5);
  // Lights at both ends of every signal crossing: one head for whoever crosses, one for the traffic that waits.
  for(const [a,b,c,d] of CROSS){const l=far(a,c),u=[(c[0]-a[0])/l,(c[1]-a[1])/l],w=far(a,b),v=[(b[0]-a[0])/w,(b[1]-a[1])/w],{t,r}=road(mid(a,d,.5)),s=t[0]*v[0]+t[1]*v[1]>0?1:-1;
    for(const [p,k] of [[s>0?a:b,-1],[s>0?c:d,1]]){const q=[p[0]+u[0]*k*.7-v[0]*s*.9,p[1]+u[1]*k*.7-v[1]*s*.9];const at=aside(q,[[u[0]*k,u[1]*k],[-v[0]*s,-v[1]*s],[v[0]*s,v[1]*s],[u[0]*k-v[0]*s,u[1]*k-v[1]*s]]);if(at)light(at,[[-u[0]*k,-u[1]*k,1],[-v[0]*s,-v[1]*s]]);}
    // The stop line before it, across the lanes that run towards it.
    const o=[-v[0]*s*2.4,-v[1]*s*2.4],e=s>0?[a,c]:[b,d];line(...e.map(p=>[p[0]+o[0],p[1]+o[1]]),WHITE,.3);}
  // Double yellow lines at the kerbs north of Harbour Road and along it, where no other road joins.
  const taken=(p,own)=>ROADS.some(r=>r!==own&&(r.box??=[Math.min(...r.pts.map(q=>q[0]))-9,Math.min(...r.pts.map(q=>q[1]))-9,Math.max(...r.pts.map(q=>q[0]))+9,Math.max(...r.pts.map(q=>q[1]))+9])&&p[0]>r.box[0]&&p[0]<r.box[2]&&p[1]>r.box[1]&&p[1]<r.box[3]&&near(r.pts,p).d<r.half+1.1),lawns=window.HK_GROUND_DATA["wan-chai"].areas.filter(a=>a[0]==="grass").map(a=>a[1]),lawn=([x,z])=>lawns.some(l=>{let c=false;for(let i=0,j=l.length-2;i<l.length;j=i,i+=2)if((l[i+1]>z*10)!==(l[j+1]>z*10)&&x*10<(l[j]-l[i])*(z*10-l[i+1])/(l[j+1]-l[i+1])+l[i])c=!c;return c;}),BAYS=[[284,-150,318,-132],[300,0,360,14],[368,-20,400,-8],[30,8,52,34],[116,-54,126,-38]];
  for(const r of ROADS){if(r.half<2.4)continue;for(const k of [1,-1]){let run=[];const put=()=>{if(run.length>1)for(const off of [0,.2])along(run.map(q=>[q.p[0]-q.n[0]*off,q.p[1]-q.n[1]*off]),(F,L,p,q)=>line(p,q,AMBER,.09));run=[];};
    split(r.pts,7).forEach((p,i,l)=>{const a=l[Math.max(0,i-1)],b=l[Math.min(l.length-1,i+1)],L=far(a,b)||1,n=[-(b[1]-a[1])/L*k,(b[0]-a[0])/L*k],e=[p[0]+n[0]*(r.half-.32),p[1]+n[1]*(r.half-.32)],out=[p[0]+n[0]*(r.half+.9),p[1]+n[1]*(r.half+.9)];
      if(e[0]<-330||e[0]>438||e[1]>40||e[1]<-400||taken(out,r)||lawn(e)||still(e)||BAYS.some(([x,y,X,Y])=>e[0]>x&&e[0]<X&&e[1]>y&&e[1]<Y))put();else run.push({p:e,n});});put();}}
  // Arrows and words on the lanes (2022-05-06; 2025-04-15).
  for(const [p,to,s] of [[[155,-149.6],[1,.2],0],[[200,-138.8],[1,.13],0],[[326,-136.4],[1,-.06],0],[[326,-139.6],[1,-.06],0],[[196,-124.4],[-1,-.15],0],[[348,-132.6],[-1,.03],0],[[131.4,-186],[0,1],-1],[[135,-186],[0,1],0],[[138.4,-186],[0,1],1],[[-384,-164.8],[-1,0],-1],[[-384,-149],[1,0],0],[[-384,-145.6],[1,0],0],[[-327,-163],[-1,-.02],0],[[108,16.8],[1,-.02],0],[[108,21],[1,-.02],1],[[172,11.8],[-1,.08],0]])arrow(p,to,s);
  for(const p of [[292,-137.4],[310,-139.2]])words(p,[1,-.1],["站","士","巴"],2.6,1.9);
  for(const x of [212,228,244])words([x,159.4-.13*(x-213)],[-1,.13],["STOP","BUS","站","士","巴"],2.5,2.9);   // 2024-04-04
  for(const x of [-62,-38,-14])words([x,153-.097*(x+38)],[1,-.097],["STOP","BUS","站","士","巴"],2.5,2.9);   // 2022-12-13
  for(const p of [[334.4,4.2],[320.4,5.6],[306.4,7.1]])words(p,[-1,.09],["STOP","BUS","站","士","巴"],2.3,2.8);
  words([391.5,-14.3],[1,-.087],["STOP","BUS","站","士","巴"],2.5,3.2);for(const p of [[389.2,-.9],[388.8,-4]])words(p,[-1,.087],["SLOW","慢駛"],2.7,2.8);
  // The double white line down the middle of Harbour Road (2022-05-06).
  for(const k of [-.16,.16]){const pts=[];for(let x=182;x<402;x+=6){const {o,t}=road([x,10-.087*(x-297)]),n=[-t[1],t[0]];pts.push([o[0]+n[0]*k,o[1]+n[1]*k]);}along(pts,(F,L,p,q)=>{if(L<9)line(p,q,WHITE,.12);});}
  // ==== 路燈。 ====
  const row=(a,b,every,o)=>{const L=far(a,b),n=Math.max(1,Math.round(L/every));for(let i=0;i<=n;i++){const k=kerb(mid(a,b,i/n),.9),at=aside(k.at,[k.along,k.along.map(v=>-v)],9);if(at&&!still(at))lamp(at,k.to,{h:9.5,reach:1.8,...o});}};
  row([170,1],[400,-18],33,{colour:"cfd2cf"});row([-190,20],[88,8],34,{colour:"cfd2cf"});row([172,-162],[430,-166],34);row([160,-128],[258,-116],34);row([-300,-22],[-262,-16],30);row([-408,16],[-300,-9],32);
  row([-330,154],[90,140],36);row([180,124],[388,107],36);row([-330,196],[90,178],36);row([180,160],[388,144],36);row([146,-104],[150,-24],30);row([161,40],[166,112],30);
  // ==== 巴士站、候車亭。 ====
  for(const [x,z,c] of [[298.3,-143.8],[311.3,-144.9,"2f6fb0"],[312.7,7.2],[43.2,28.7],[48.4,12.6],[121.2,-45.3,"2f6fb0"],[-28.8,149.3],[-12.6,147.7,"2f6fb0"],[37.6,187.1],[-57.2,198.8],[127.3,-351.1,"2f6fb0"],[-227.3,190.8]]){const k=kerb([x,z],.7),at=aside(k.at,[k.along,k.along.map(v=>-v)],9);if(at)stop(at,k.to,c);}
  {const k=kerb([327,7],2.2);shelter(k.at,k.to,9,{roof:"3a3d3e",posts:"54585a"});}                      // dark, with a bench of reddish timber (2022-05-06)
  // The bus station before Harbour Centre: eleven islands of concrete, each with a long grey-green roof, a stop post and a route board at its north head, rails along the back; an ochre walk crosses the heads.
  // Ends of the roofs by the picture of 2022-05-04, lines by OpenStreetMap; posts and boards by 2022-10-13 and 2022-11-26. Inferred: height of the roofs, spacing of their posts.
  for(const [x0,z0,x1,z1,a,b] of [[219.1,-105.9,221.3,-78.5,-105,-82.5],[225.2,-105.2,227.2,-79.1,-104,-83],[231.2,-104.3,233.2,-79.6,-103.8,-83.5],[237.3,-103.8,239.2,-80,-103.2,-84],[247.2,-102.9,248.9,-80.9,-102.5,-85],[253.3,-102.9,255,-81.3,-102.3,-85.5],[259.3,-102.7,261.1,-81.9,-102,-86],[265.4,-102.3,267,-82.4,-101.8,-86.4],[271.3,-102.5,272.8,-82.8,-101.8,-86.8],[281.1,-102.3,282.5,-83.8,-101.4,-87.7],[287.1,-101.5,288.2,-88.3,-100.3,-92.7],[293.3,-99.5,294.7,-83,-99.2,-90.5]]){
    const on=z=>[x0+(x1-x0)*(z-z0)/(z1-z0),z],F=K.wall(on(a),on(b)),L=F.L,n=Math.max(2,Math.round(L/4.6)),G={colour:"80908b",kind:"metal",dirt:.4},P={colour:"8d9392",kind:"metal",dirt:.3};
    const I=K.wall(on(z0+.6),on(z1-.8));I.box(0,I.L,0,.17,-1.25,1.25,{colour:"a8a49a",kind:"stone",dirt:.5});for(const w of [-1.25,1.17])I.box(0,I.L,.17,.19,w,w+.08,{colour:"c9a23e",kind:"paint",skip:"b",small:true});
    F.box(0,L,2.72,2.84,-1.25,1.25,{...G,skip:""});F.box(0,L,2.84,2.95,-.22,.22,{colour:"6d7c77",kind:"metal",skip:"b"});for(let k=0;k<=n;k++){const u=.5+(L-1)*k/n;F.box(u-.06,u+.06,.17,2.72,-.06,.06,{...P,skip:"bu"});F.box(u-.05,u+.05,2.58,2.72,-1.15,1.15,{...P,skip:"u"});if(k<n){F.box(u+1.3,u+2.9,1.05,2.1,-.03,.03,{colour:k%2?"d8d6cc":"c6cbc8",kind:"paint",skip:"",small:true});F.box(u+.2,u+(L-1)/n-.2,1,1.05,-.12,-.07,{...P,skip:"",small:true});}}
    F.box(.6,1.9,2.2,2.66,-.05,.05,{colour:"2f5f9a",kind:"paint",skip:"",small:true});stop(on(z0+1.1),[0,-1],"c4483a");}
// Carriageway of pale concrete laid in bays five metres wide, dark joints between, oil where the buses stand (2022-10-13); the platforms have kerbs of their own above.
  K.area([[213,-118.4],[250,-115.6],[284,-112.6],[295,-106.5],[299.4,-98],[299.4,-72],[292,-64.5],[216,-59.6],[214.6,-76],[213.6,-94]],"8c8e8e",{y:.03,kind:"plaster",dirt:.25});
  {const J={colour:"55585a",kind:"paint",skip:"bufrl",small:true};for(let z=-112;z<-63;z+=5.6){const F=K.wall([214.6,z+.6],[z>-100?298.5:284,z-3.6+(z>-100?0:.6)]);F.box(0,F.L,.03,.056,-.03,.03,J);}for(let x=218.1;x<298;x+=6.05){const F=K.wall([x+1.9,-62.5],[x-.6,-97]);F.box(0,F.L,.03,.056,-.03,.03,J);}}
  for(let i=1,w=[[213,-109.4],[219,-108.8],[240,-106.8],[262,-104.7],[281,-102.9],[300,-101.1]];i<w.length;i++){const F=K.wall(w[i],w[i-1]);K.area([F.P(0,0,1),F.P(F.L,0,1),F.P(F.L,0,-1),F.P(0,0,-1)].map(q=>[q[0],q[2]]),"b39a68",{y:.06});}
  {const k=kerb([391,-15],3.4);shelter(aside([k.at[0],k.at[1]-3],[[0,-1]]),k.to,22,{roof:"34373a",posts:"3d4144",glass:true,deep:1.7});}   // a long dark one under the trees (2023-07-21)
  {const k=kerb([332,-14],2.1);shelter(k.at,k.to,26,{roof:"b7bcbd",curved:true,glass:true,deep:1.9});}   // a long one with a curved silver roof (2022-05-06)
  {const k=kerb([303,-146],2.4);shelter(k.at,k.to,12,{roof:"8a9095"});}{for(const [x,z,l] of [[-58,151.5,9],[-34,149.5,14],[-9,147,12]]){const k=kerb([x,z],3);shelter(k.at,k.to,l,{roof:"8f8c80",posts:"6f6d66",h:2.7,deep:2.1});const F=facing(k.at,k.to);for(let u=-l/2+.8;u<l/2-1.6;u+=2.1)F.box(u,u+1.7,.5,2.2,-.06,.02,{colour:"2f4a4a",kind:"glass",skip:""});}}
  // ==== 鐵欄。 ====
  const fence=(a,b,o)=>{const L=far(a,b),n=Math.max(1,Math.ceil(L/6)),pts=[];for(let i=0;i<=n;i++){const k=kerb(mid(a,b,i/n),.5).at;if(!pts.length||far(pts.at(-1),k)>.5&&far(pts.at(-1),k)<14)pts.push(k);}
    // Cut where it would cross a side road or the mouth of a bay.
    let run=[];const put=()=>{if(run.length>1&&far(run[0],run.at(-1))>1.5)railing(run,o);run=[];};K.split(pts,1).forEach((p,i,all)=>{if(!clear(p))return put();const a=all[i-1],b=all[i+1];if(run.length&&a&&b&&i%6&&Math.abs((p[0]-a[0])*(b[1]-p[1])-(p[1]-a[1])*(b[0]-p[0]))<.01&&clear(b))return;run.push(p);});put();};
  for(const [a,b] of [[[148,-118],[150,-60]],[[152,-119],[216,-112]],[[148.6,-165],[190,-154]],[[100,-120],[104,-60]],[[127,-176],[127.6,-214]],[[112,-176],[112,-214]],[[362,-150],[330,-146]],[[410,-154],[434,-162]],[[172,2],[228,-3]],[[150,2],[146,-16]],[[116,8],[84,10]],[[116,31],[86,33]],[[282,106],[196,118]],[[330,100],[388,96]],[[-120,150],[-70,146]],[[20,142],[86,134]],[[196,160],[280,150]],[[300,148],[384,138]]])fence(a,b);
  for(const [a,b] of [[[-406,-10],[-356,-15]],[[-330,-26],[-318,-46]]])fence(a,b,{bars:true,h:1.2});
  // 菲林明道南段：路旁矮欄和路燈（2026-01-30）；燈柱的確實位置是推斷。
  fence([155.5,194],[161.5,222],{});for(const p of [[153.5,196],[158.5,218]])lamp(p,[1,0],{h:9,reach:1.8});
  // ==== 路牌。 ====
  for(const [p,to] of [[[109.4,-149.6],[1,0]],[[147.6,-140.6],[-1,0]],[[366.6,-134.4],[1,0]],[[381.4,-137.6],[-1,0]],[[-428,-158],[-1,0]],[[-451,-158],[1,0]],[[124.6,-174.6],[0,1]]])keep(p,to);
  noEntry([159,-117.6],[-.2,-1]);noEntry([-214.6,26.4],[-1,.1]);
  {const k=kerb([150,-118],1.2);name(k.at,[1,0],["Fleming Road","菲林明道"]);}{const k=kerb([174,0],1.3);name(k.at,k.to,["Harbour Road","港灣道"]);}{const k=kerb([-322,-40],1.3);name(k.at,k.to,["Lung King Street","龍景街"]);}{const k=kerb([128,-182],1.2);name(k.at,[1,0],["Expo Drive East","博覽道東"]);}{const k=kerb([160,-164],1.3);name(k.at,k.to,["Convention Avenue","會議道"]);}{const k=kerb([184,119],1.3);name(k.at,k.to,["Gloucester Road","告士打道"]);}
  for(const p of [[186,1],[264,-5],[372,-15],[262,14],[340,8],[168,-162],[330,-145],[-60,146],[210,118],[60,8]]){const k=kerb(p,.9),at=aside(k.at,[k.along,k.along.map(v=>-v)],12);if(at)bin(at,k.to);}
}};
