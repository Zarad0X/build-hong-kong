// 尖沙咀東的馬路：紅隧廣場的魚骨紋和斜線區、梳士巴利道中間的混凝土牆和燈、門架、麼地道的花槽、黑色護柱和雙燈、過路線、交通燈、雙黃線、巴士站、欄杆、垃圾桶。
// 紅隧廣場的標線和門架位置讀自 2025-02-17 衛星圖；交通燈過路處、巴士站取自 OpenStreetMap（© OpenStreetMap contributors，ODbL）；
// 款式、顏色和字照 2022-05-04、2022-09、2023-03-04、2026-05-05、2026-08-26、2026-10-28 的照片（studio/districts/east-tst.md）。
// 推斷：燈柱的間距、過路線的闊度、交通燈每枝的朝向、雙黃線沿哪幾條路；廣告板留空。
(()=>{
const shrubs=[],S=([x,y])=>[20+x/9,-420+y/9];   // pixels of the picture from above, 9 to a metre, as the marks of the plaza were read
// Round bushes of the planter in the middle of Mody Road (2026-08-26) and the hedges of the plaza's western edge (2026-05-05).
const MEDIAN=[[-127.6,-15.5],[-88.2,-51.6]],HEDGE=[[20,-364],[22.5,-358],[28.5,-344.5],[35.5,-321],[42.5,-300.5]];
const lay=([a,b],[c,d],step,f)=>{const L=Math.hypot(c-a,d-b),n=Math.max(1,Math.round(L/step));for(let i=0;i<=n;i++)f(a+(c-a)*i/n,b+(d-b)*i/n);};
lay(...MEDIAN,3.1,(x,z)=>shrubs.push([x,.55,z,1.35,1.15,0]));
HEDGE.slice(1).forEach((q,i)=>lay(HEDGE[i],q,1.1,(x,z)=>{for(const k of [-.9,.3])shrubs.push([x+k,.1,z,1.25,.95,0]);}));

// Bed beside the footbridge of Science Museum Path (2026-08-26): hedge in a low wall of stone, open at the near end where red brick runs through.
const BED=[[-78.4,-275.3],[-55.6,-296.1]];
lay(...BED,1.2,(x,z)=>shrubs.push([x,.45,z,1,.95,0]));
(window.HK_EAST_SIDES??={}).road={shrubs,make(kit){
  const E=window.HK_EAST_KIT(kit),{WHITE,AMBER,far,mid,line,split,dashes,cross,box,arrow,words,light,lamp,railing,stop,shelter,bin,barrier,cabin,ROADS,near,road,edge,clear,aside,each:along,facing,block,wall,street,kerb,drum}=E;
  const CONCRETE={colour:"b3aea2",kind:"plaster",dirt:.65},STEEL={colour:"c9cccb",kind:"metal",dirt:.35},BLACK={colour:"1d1e20",kind:"metal",dirt:.2};
  // ==== 紅隧廣場。 ====
  // A striped area: outline, then bars inside it. `bars` gives pairs of ends for a height in the picture.
  const outline=r=>r.forEach((p,i)=>line(p,r[(i+1)%r.length],WHITE,.2));
  const cut=(r,x0,y0,dx,dy)=>{const h=[];r.forEach((p,i)=>{const q=r[(i+1)%r.length],f=(p[0]-x0)*dy-(p[1]-y0)*dx,g=(q[0]-x0)*dy-(q[1]-y0)*dx;if(f*g<0){const t=f/(f-g),m=mid(p,q,t);h.push([(m[0]-x0)*dx+(m[1]-y0)*dy,m]);}});return h.sort((a,b)=>a[0]-b[0]);};
  const hatch=(r,step,a,w)=>{const dx=Math.cos(a),dy=Math.sin(a),n=[-dy,dx],v=r.map(p=>p[0]*n[0]+p[1]*n[1]),lo=Math.min(...v),hi=Math.max(...v);outline(r);for(let k=lo+step/2;k<hi;k+=step){const h=cut(r,n[0]*k,n[1]*k,dx,dy);for(let i=0;i+1<h.length;i+=2)if(h[i+1][0]-h[i][0]>.6)line(h[i][1],h[i+1][1],WHITE,w);}};
  // Chevrons: from the middle line out to both edges; side 1 points south.
  const chevrons=(left,right,side,step=1.55,w=.62)=>{const z0=Math.max(left[0][1],right[0][1]),z1=Math.min(left.at(-1)[1],right.at(-1)[1]),x=(l,z)=>{for(let i=1;i<l.length;i++)if(z<=l[i][1]+.001){const a=l[i-1],b=l[i],t=(z-a[1])/(b[1]-a[1]||1);return a[0]+(b[0]-a[0])*t;}return l.at(-1)[0];};
    for(const l of [left,right])along(l,(F,L,p,q)=>line(p,q,WHITE,.2));
    for(let z=z0+.8;z<z1-.3;z+=step){const a=x(left,z),b=x(right,z),m=(a+b)/2,d=(b-a)/2*.8*side,y=Math.max(z0,Math.min(z1,z-d));if(b-a<.7)continue;for(const e of [x(left,y),x(right,y)])line([m,z],[e,y],WHITE,w);}};
  chevrons([S([115,290]),S([118,370]),S([150,480]),S([185,600]),S([200,660])],[S([183,290]),S([183,400]),S([186,520]),S([200,640]),S([201,660])],1,1.55,.7);
  chevrons([S([470,320]),S([472,440]),S([474,520]),S([478,600])],[S([512,320]),S([506,400]),S([497,480]),S([479,600])],-1,1.5,.55);
  chevrons([S([902,360]),S([898,480]),S([888,650])],[S([914,360]),S([913,480]),S([912,650])],-1,1.5,.5);
  hatch([S([283,303]),S([441,303]),S([441,640]),S([433,810]),S([386,950]),S([330,800]),S([300,600])],1.9,Math.PI/4,.26);
  // The northern half, up to the canopy of the bus stops (2025-02-17): N as S, 7 pixels to a metre.
  const N=([x,y])=>[20+x/7,-503+y/7];
  chevrons([N([230,160]),N([150,320]),N([95,400]),N([135,570])],[N([295,160]),N([215,350]),N([190,440]),N([135,570])],1,2.3,.9);
  chevrons([N([205,450]),N([160,570]),N([143,690])],[N([218,450]),N([180,570]),N([160,690])],-1,1.7,.6);
  hatch([N([452,60]),N([468,60]),N([420,260]),N([380,500]),N([355,715]),N([235,715]),N([300,440])],1.9,Math.PI/4,.26);
  chevrons([N([405,500]),N([392,600]),N([385,700])],[N([419,500]),N([415,600]),N([408,700])],-1,1.5,.55);
  for(const l of [[[365,60],[255,400],[200,690]],[[330,90],[228,420]],[[480,90],[430,390],[425,470]],[[520,90],[465,430],[440,690]],[[75,560],[65,690]]])dashes(l.map(N),2,4.4,WHITE,.14);
  for(const l of [[[410,60],[285,440],[225,690]],[[135,570],[105,690]],[[556,90],[500,330],[493,700]],[[300,40],[230,160]],[[340,40],[295,160]]])along(l.map(N),(F,L,p,q)=>line(p,q,WHITE,.18));
  // The road east of the canopy, its bus lane along the far kerb (2023-08-03, 2025-02-17): the concrete lies in the ground (east-tst.js, "slabs2"), from kerb to kerb; here are its lines, whole and then broken, as far as the bridge.
  {const LANE=[[134.9,-524],[133.2,-503],[132,-495],[131,-487],[129.6,-475],[128.2,-460],[126,-440],[124.1,-424],[122.9,-408],[122.9,-391]];along(LANE.slice(0,5),(F,L,p,q)=>line(p,q,WHITE,.3));dashes(LANE.slice(4),2,4.4,WHITE,.14);
    words([135.4,-497.5],[-.2,1],["BUS","LANE"],2.7,2.5);words([131.6,-474],[-.15,1],["BUS","LANE"],2.7,2.5);}
  // Long lane lines, broken and whole, as they bend towards the portal.
  for(const l of [[[75,350],[125,620],[180,800]],[[217,300],[225,500],[255,790],[300,940],[345,1090]],[[255,300],[262,420]],[[330,960],[395,1310]],[[455,900],[458,1260]],[[540,480],[530,800],[540,960]]])dashes(l.map(S),2,4.4,WHITE,.14);
  for(const l of [[[30,330],[60,600],[110,750],[190,900],[300,1200]],[[200,660],[250,940],[300,1200]],[[441,640],[437,900],[460,1240]],[[497,640],[490,985]]])along(l.map(S),(F,L,p,q)=>line(p,q,WHITE,.18));
  words(S([205,880]),[.32,1],["站","士","巴"],2.6,3);words(S([240,1080]),[.4,1],["LANE","BUS"],2.6,3.4);   // 2023-08-03, 2025-02-17
  box([[35,282],[115,282],[115,346],[35,346]].map(S),1.9);
  // Since 2026-05-05 a low wall of concrete where the plastic barriers of 2025 stood.
  along([[51.6,-384],[51.8,-366],[52.1,-356],[54.3,-336],[60,-316],[64.6,-298]],(F,L)=>{F.box(0,L,0,.9,-.13,.13,{...CONCRETE,skip:"u"});F.box(0,L,0,.3,-.27,.27,{...CONCRETE,skip:"u"});});
  // White hut with a flat top on an island of grass, a grey blank board on a dark lattice behind the hedge, a tall grey mast (2026-05-05).
  {const F=block([20,-371.5],1.7,1.6,70,0,2.3,{colour:"d2cfc4",kind:"plaster",dirt:.6});F.box(-.2,1.9,2.3,2.45,-1,1,{colour:"c3c0b5",kind:"plaster",skip:""});F.box(.3,1.4,1.1,1.9,.8,.83,{colour:"49575b",kind:"glass",skip:"b"});kerb([[17.5,-375],[22.3,-375.5],[22.6,-370],[19,-368]],.25,0,.18,{colour:"b9a04a",kind:"paint"},true);
    const B=E.at([33.2,-337],[24.4,-338.5]);B.box(0,B.L,2.2,6.6,-.25,.1,{colour:"55585b",kind:"metal",dirt:.3,skip:""});for(let i=0;i<=5;i++){const u=.1+(B.L-.2)*i/5;B.box(u-.07,u+.07,0,2.3,-.3,-.1,{...BLACK,skip:""});}for(let i=0;i<5;i++){const u=.1+(B.L-.2)*i/5,d=(B.L-.2)/5;for(const s of [0,1])B.slab([[u+(s?d:0),0],[u+(s?d+.1:.1),0],[u+(s?.1:d+.1),2.2],[u+(s?0:d),2.2]],-.25,-.2,BLACK);}
    const M=facing([15.8,-360],[1,0]);M.pipe([[.5,0,0],[.5,18,0]],[.22,.1],{colour:"a9bcc2",kind:"metal",sides:10});M.pipe([[.5,17.8,-1],[.5,17.8,1]],.08,{colour:"a9bcc2",kind:"metal"});for(const k of [-1,0,1])M.box(.3,.7,17.5,17.75,k*.9-.25,k*.9+.25,{colour:"c9d0d2",kind:"metal",skip:""});}
  // Concrete wall with a wide foot between the plaza and the hedge (2026-05-05).
  along([[22.3,-373],[25,-362],[28.6,-353],[33.2,-342],[39.5,-318],[47,-298]],(F,L)=>{F.box(0,L,0,.85,-.14,.14,{...CONCRETE,skip:"u"});F.box(0,L,0,.28,-.26,.26,{...CONCRETE,skip:"u"});});

  // ==== 梳士巴利道。 ====
  // Two walls of pale concrete on both sides of the ramp out of the underpass; the double lamps stand in the northern one (2023-03-04).
  const W1=[[-335.5,286],[-327,278.8],[-315.2,268.8],[-303.8,259.1],[-298.2,254],[-270,229.5],[-254,215.7]],W2=[[-336,295.8],[-328.5,289.4],[-324.1,285.6],[-314.9,278.6]];
  for(const w of [W1,W2])along(w,(F,L)=>{F.box(0,L,0,.95,-.15,.15,{...CONCRETE,skip:"u"});F.box(0,L,.95,1.05,-.2,.2,{colour:"c4bfb3",kind:"plaster",dirt:.4,skip:""});F.pipe([[0,1.35,0],[L,1.35,0]],.035,STEEL);for(let u=.5;u<L;u+=2)F.box(u-.025,u+.025,1.05,1.35,-.025,.025,STEEL);});
  for(const p of [[-326.6,277.4],[-277.5,234.6]]){const F=facing(p,[.69,.72]);F.pipe([[.5,0,0],[.5,11,0]],[.13,.08],STEEL);for(const k of [-1,1]){F.pipe([[.5,10.9,0],[.5,11.15,k*2.4]],.045,STEEL);F.box(.38,.62,11.1,11.24,k>0?2.2:-3.1,k>0?3.1:-2.2,{...STEEL,skip:""});}}
  {const [a,b]=BED,l=Math.hypot(b[0]-a[0],b[1]-a[1]),n=[(a[1]-b[1])/l*.7,(b[0]-a[0])/l*.7];kerb([[a[0]+n[0],a[1]+n[1]],[b[0]+n[0],b[1]+n[1]],[b[0]-n[0],b[1]-n[1]],[a[0]-n[0],a[1]-n[1]]],.28,0,.6,{colour:"a39c8c",kind:"stone",dirt:.7},true);}
  // Gantries over the eastbound lanes: white frames; from behind, panels without words. From the front the two boards on the bypass read as in the photograph of 2022-09.
  const gantry=(p,q,h,y0=0,panels=[])=>{const F=E.at(p,q),L=F.L;for(const u of [0,L])F.box(u-.14,u+.14,0,y0+h+1.5,-.14,.14,{...STEEL,colour:"dcdcd6",skip:""});for(const v of [h,h+1.4])F.box(0,L,y0+v-.09,y0+v+.09,-.12,.12,{...STEEL,colour:"dcdcd6",skip:""});for(let u=0,n=Math.round(L/1.5),i=0;i<n;i++){u=i*L/n;F.slab([[u,y0+h],[u+.1,y0+h],[u+L/n,y0+h+1.4],[u+L/n-.1,y0+h+1.4]],-.05,.05,{...STEEL,colour:"dcdcd6"});}
    for(const [u0,u1,v0,v1,o] of panels){if(!o)for(let i=0,n=Math.round((u1-u0)/.85);i<=n;i++){const u=u0+(u1-u0)*i/n;F.box(u-.03,u+.03,y0+v0,y0+v1,-.2,-.1,{...STEEL,colour:"c6c6bf",skip:""});}F.box(u0,u1,y0+v0,y0+v1,-.1,.14,{colour:"d8d8d2",kind:"metal",dirt:.3,skip:""});if(o)F.sign(u0,u1,y0+v0,y0+v1,{w:.15,deep:.04,...o});}return F;};
  gantry([-300.5,252.3],[-284.5,270.3],5.6,0,[[1.5,9.5,5.2,7.4],[11.5,18,5.2,7.4]]);gantry([-227.5,168.5],[-213.5,184.5],5.6,0,[[2,11,5.2,7.4]]);
  {const d=6.5,BLUE="1e4f9a",INK="#f4f4ef";gantry([22.5,-15.5],[34.5,-30],5.5,d,[[3.2,7.6,7,8.9,{ground:BLUE,edge:"f4f4ef",lines:[["Tsim Sha Tsui (E)",.45,.3,.24,INK,{latin:true}],["尖沙咀(東)",.45,.7,.36,INK]]}],[1,9.5,4.9,6.9,{ground:BLUE,edge:"f4f4ef",lines:[["Tsim Sha Tsui   Hong Kong (W)",.5,.28,.2,INK,{latin:true}],["尖沙咀及香港(西)",.5,.68,.36,INK]]}]]);}

  // ==== 麼地道。 ====
  // A planter of dark red stone between the road and the bays of the coaches, with black lamps of two lanterns (2026-08-26, 2023-03-04).
  {const [a,b]=MEDIAN,F=E.at(a,b),RED={colour:"6f3a2e",kind:"stone",dirt:.45};F.box(0,F.L,0,.6,-.62,.62,{...RED,skip:"u"});F.box(.12,F.L-.12,.6,.62,-.48,.48,{colour:"473a2b",kind:"pebble",skip:"u"});for(let u=1.4;u<F.L;u+=1.4)F.box(u-.01,u+.01,0,.6,-.625,.625,{colour:"4a2720",kind:"paint",skip:"bu"});}
  const lantern=(p,to,h=7.4)=>{const at0=aside(p,[to.map(v=>-v),[to[1],-to[0]],[-to[1],to[0]]])??p,free=street.mast(at0,[-to[1],to[0]],h),at=clear(free)?free:at0;street.stood("lamp",at[0],-at[1]);const F=facing(at,to);F.pipe([[.5,0,0],[.5,1.1,0]],.12,{...BLACK,sides:10,cap:true});F.pipe([[.5,1.1,0],[.5,h,0]],.06,{...BLACK,sides:8});for(const k of [-1,1]){F.pipe(Array.from({length:7},(_,i)=>{const t=i/6*Math.PI*.85;return [.5,h-.35+.55*Math.sin(t),k*(.55-.55*Math.cos(t))];}),.03,BLACK);F.pipe([[.5,h-.5,k*1.08],[.5,h-.12,k*1.08]],[.3,.1],{...BLACK,sides:12,cap:true});F.pipe([[.5,h-.58,k*1.08],[.5,h-.5,k*1.08]],.2,{colour:"fff0cf",kind:"lamp",sides:10,cap:true});}};
  const put=(a,b,every,f,k=.8)=>{const L=far(a,b),n=Math.max(1,Math.round(L/every));for(let i=0;i<=n;i++){const e=edge(mid(a,b,i/n),k),at=aside(e.at,[e.along,e.along.map(v=>-v),e.to.map(v=>-v)],6);if(at&&!still(at))f(at,e.to);}};
  // ==== 過路處、交通燈。 ====
  // Where the map has a crossing with lights: yellow bars from kerb to kerb, 3.6 m wide, a head for walkers and one for the traffic at both ends; black hoops on the kerbs beside them (2022-05-04, 2023-03-04).
  const CROSS=[];for(const p of [[-230,68],[-172,17],[-74,-255],[-234,50],[-174,39],[-168,33],[-19,-333],[-79,-278]]){const {o,t,r}=road(p),n=[-t[1],t[0]],h=r.half-.1,c=(s,k)=>[o[0]+n[0]*s*h+t[0]*k*1.8,o[1]+n[1]*s*h+t[1]*k*1.8];CROSS.push({o,t,n,r,q:[c(-1,-1),c(-1,1),c(1,-1),c(1,1)]});}
  const still=p=>CROSS.some(({o,t,n,r})=>{const d=[p[0]-o[0],p[1]-o[1]];return Math.abs(d[0]*t[0]+d[1]*t[1])<4&&Math.abs(d[0]*n[0]+d[1]*n[1])<r.half+2;});
  const hoop=(p,t)=>{if(!clear(p)||!clear([p[0]+t[0]*1.3,p[1]+t[1]*1.3]))return;const F=E.at(p,[p[0]+t[0]*1.3,p[1]+t[1]*1.3]);street.stood("rail",p[0],-p[1]);F.pipe([[0,0,0],[0,.9,0],[.12,1.02,0],[1.18,1.02,0],[1.3,.9,0],[1.3,0,0]],.035,{...BLACK,sides:6});F.pipe([[0,.55,0],[1.3,.55,0]],.025,{...BLACK,sides:5});};
  for(const {o,t,n,r,q} of CROSS){cross(q);for(const s of [-1,1]){const P=(k,d=.75)=>[o[0]+n[0]*s*(r.half+d)+t[0]*k,o[1]+n[1]*s*(r.half+d)+t[1]*k],at=aside(P(s*2.7),[n.map(v=>v*s),t,t.map(v=>-v)]);if(at)light(at,[[-n[0]*s,-n[1]*s,1],[t[0]*s,t[1]*s]]);for(const k of [-1,1])for(let i=0;i<4;i++)hoop(P(k*(3.6+i*1.75)-.65,.5),t);}
    for(const s of r.oneway?[-1]:[-1,1]){const a=[o[0]+t[0]*s*4.1,o[1]+t[1]*s*4.1],h=r.half-.2;if(r.oneway)line([a[0]-n[0]*h,a[1]-n[1]*h],[a[0]+n[0]*h,a[1]+n[1]*h],WHITE,.3);else line([a[0],a[1]],[a[0]+n[0]*h*-s,a[1]+n[1]*h*-s],WHITE,.3);}}
  // ==== 雙黃線。 ====
  const LINES=[[[-236,73],[-85,-61]],[[-120,-307],[-44,-220]],[[-44,-220],[17,-152]],[[-85,-61],[17,-152]],[[-324,-204],[-120,-307]],[[-142,-331],[-120,-307]],[[-12,-344],[-87,-270]],[[-131,92],[-185,28]],[[-255,26],[-223,62]]],lawn=window.HK_GROUND_DATA["east-tst"].areas.filter(a=>/^(grass|apron|refuge)$/.test(a[0])).map(a=>a[1]),inside=([x,z])=>lawn.some(l=>{let c=false;for(let i=0,j=l.length-2;i<l.length;j=i,i+=2)if((l[i+1]>z*10)!==(l[j+1]>z*10)&&x*10<(l[j]-l[i])*(z*10-l[i+1])/(l[j+1]-l[i+1])+l[i])c=!c;return c;});
  const taken=(p,own)=>ROADS.some(r=>r!==own&&near(r.pts,p).d<r.half+1);
  for(const r of ROADS){if(r.half<2.4||!LINES.some(([a,b])=>near([a,b],mid(r.pts[0],r.pts.at(-1),.5)).d<7))continue;for(const k of [1,-1]){let run=[];const end=()=>{if(run.length>1)for(const off of [0,.2])along(run.map(q=>[q.p[0]-q.n[0]*off,q.p[1]-q.n[1]*off]),(F,L,p,q)=>line(p,q,AMBER,.09));run=[];};
    split(r.pts,6).forEach((p,i,l)=>{const a=l[Math.max(0,i-1)],b=l[Math.min(l.length-1,i+1)],L=far(a,b)||1,n=[-(b[1]-a[1])/L*k,(b[0]-a[0])/L*k],e=[p[0]+n[0]*(r.half-.32),p[1]+n[1]*(r.half-.32)],out=[p[0]+n[0]*(r.half+.9),p[1]+n[1]*(r.half+.9)];if(taken(out,r)||inside(e)||still(e))end();else run.push({p:e,n});});end();}}
  for(const off of [.3,.5])along([[-142.2,-294.9],[-139.6,-296.4],[-136.9,-299.4],[-134.5,-302.6],[-133.2,-306],[-133.5,-309.6],[-135.6,-312.8],[-139.4,-319],[-143.2,-326.6]].map(([x,z])=>[x+off*.96,z+off*(z<-309?-.3:.3)]),(F,L,p,q)=>line(p,q,AMBER,.09));   // round the corner measured kerb by kerb
  // Science Museum Path is concrete with its bays mended one by one, covers let into it and a lane line with short gaps (2026-08-26). [metres from the lights, to the left of the middle, length, width]
  {const A=[-75.7,-281.6],B=[-36.5,-317.7],l=far(A,B),u=[(B[0]-A[0])/l,(B[1]-A[1])/l],P=(s,t)=>[A[0]+u[0]*s+u[1]*t,A[1]+u[1]*s-u[0]*t],lay=(s,t,a,b,y,o)=>E.level([P(s,t),P(s+a,t),P(s+a,t+b),P(s,t+b)],y,o);dashes([A,B],4,1.6,WHITE,.14);
    for(const [s,t,a,b,c] of [[16,.25,3.4,2.9,"8f9089"],[23.5,-3.1,2.6,2.7,"7b7c76"],[30.5,.3,4.1,2.8,"84857f"],[31.5,-3.1,3.3,2.8,"8c8d86"],[35,.25,2.2,1.5,"74756f"],[9,-3,2.9,2.7,"7f807a"]])lay(s,t,a,b,.012,{colour:c,kind:"paint",dirt:.35});
    for(const [s,t] of [[30.6,-.75],[33.2,1.1],[32,1.9],[34.2,1.3],[33.4,2.5],[27.2,1.6],[18.4,-1.7]])lay(s,t,.62,.55,.022,{colour:"5d605f",kind:"metal",dirt:.3});}
  // Arrows on Science Museum Path (2026-10-28) and at the lights of Mody Road (turning lanes of the map).
  for(const [p,to,s] of [[[-58,-297],[-.71,.7],0],[[-70,-286],[-.71,.7],1],[[-200,40],[-.78,.68],0],[[-196,36.5],[-.78,.68],0],[[-100,-44],[-.76,.66],0],[[-97,-40.5],[-.76,.66],0]])arrow(p,to,s);
  // ==== 路燈、護柱。 ====
  put([-214,62],[-142,-2],26,lantern);put([-124,-34],[-92,-64],24,lantern);put([-294,118],[-252,82],24,lantern);put([-112,-300],[-54,-236],30,lantern);put([-36,-218],[4,-172],28,lantern);put([-240,-255],[-140,-304],34,lantern);put([-178,-392],[-118,-308],24,lantern);
  put([-298,-210],[-150,-292],36,(p,to)=>lamp(p,to,{h:9.5,reach:1.9,colour:"b9bdbb"}));
  // Black posts with a pale ring along the northern kerb by the garden, 1.7 m apart (2026-08-26).
  {const a=[-128,-30],b=[-94,-61];for(let i=0;i<=27;i++){const e=edge(mid(a,b,i/27),.55).at;if(!clear(e)||still(e))continue;street.stood("bollard",e[0],-e[1]);drum(e,.1,0,.88,{...BLACK,sides:10});drum(e,.108,.66,.74,{colour:"c9c6bb",kind:"paint",sides:10});}}
  // ==== 巴士站、候車亭、垃圾桶。 ====
  for(const [x,z,c] of [[-298,233],[-238,221],[-352,-273],[-387,-158],[-386,-144,"2f6fb0"],[-327,-358],[-342,-314],[-344,-306,"2f6fb0"],[-377,215],[-369,240],[-108,-358],[-121,-361,"2f6fb0"],[-146,-376]]){const k=edge([x,z],.7),at=aside(k.at,[k.along,k.along.map(v=>-v)],9);if(at)stop(at,k.to,c);}
  for(const [x,z] of [[-329,-269],[-390,-7]]){const k=edge([x,z],2.3);shelter(k.at,k.to,9,{roof:"8a8f8e"});}
  // The long vault of milky sheets over the stop on the island of Mody Road, its frames dark red (2023-03-04).
  {const o=[-281,121],to=[.66,.75];shelter(o,to,19,{h:2.5,deep:2.2,roof:"c9cbc6",posts:"7b3a36",curved:true});}
  put([-205,54],[-150,4],36,(p,to)=>bin(p,to.map(v=>-v)),1);put([-120,-296],[-60,-226],40,(p,to)=>bin(p,to.map(v=>-v)),1);
  // ==== 鐵欄。 ==== Along the kerbs of Science Museum Road before the fire station and at the corner of Hong Chong Road (2026-10-28).
  for(const pts of [[[-32,-216],[-14,-194]],[[24,-167],[28,-158]]])railing(pts.map(p=>edge(p,.45).at),{bars:true});
}};
})();
