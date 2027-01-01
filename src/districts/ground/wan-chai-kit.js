// 灣仔北街面共用的畫法：路面標線、圍板、白棚、貨櫃屋、堆料、亂石、石柱欄。座標用這一區的米（x 向東，z 向南）。尺寸和顏色由各檔傳入並在那裏寫出處。
window.HK_WC_KIT=({front,street,pipe,letter,rand})=>{
  const WHITE="d9d7cf",YELLOW="c9a23e",AMBER="d2a42e",sd=p=>[p[0],-p[1]],far=(p,q)=>Math.hypot(q[0]-p[0],q[1]-p[1]),mid=(p,q,t)=>[p[0]+(q[0]-p[0])*t,p[1]+(q[1]-p[1])*t],pick=a=>a[Math.floor(rand()*a.length)];
  const wall=(p,q,o)=>front(p[0],-p[1],q[0],-q[1],o),along=(pts,f)=>pts.slice(1).forEach((q,i)=>{if(far(pts[i],q)>.2)f(wall(pts[i],q),far(pts[i],q),pts[i],q);});
  // A place to stand at, looking towards `to`: its own frame of one metre, u .5 in the middle, w out to the front.
  const facing=([x,z],to)=>{const l=Math.hypot(...to),a=to[0]/l,b=to[1]/l;return wall([x-b*.5,z+a*.5],[x+b*.5,z-a*.5]);};
  const turn=to=>Math.atan2(-to[1],to[0]);
  // ---- Paint on the road. ----
  const line=(p,q,c=WHITE,w=.12)=>{if(far(p,q)>.05)street.line(...sd(p),...sd(q),c,w);};
  const split=(pts,step)=>{const out=[pts[0]];pts.slice(1).forEach((q,i)=>{const n=Math.max(1,Math.ceil(far(pts[i],q)/step));for(let k=1;k<=n;k++)out.push(mid(pts[i],q,k/n));});return out;};
  const dashes=(pts,on,off,c=WHITE,w=.12)=>{let run=0;along(pts,(F,L,p,q)=>{for(let u=-(run%(on+off));u<L;u+=on+off){const a=Math.max(0,u),b=Math.min(L,u+on);if(b-a>.1)line(mid(p,q,a/L),mid(p,q,b/L),c,w);}run+=L;});};
  const T=window.THREE,area=(ring,c,o={})=>{const r=ring.map(([x,z])=>new T.Vector2(x,z)),mark=rand();for(const t of T.ShapeUtils.triangulateShape(r,[]))street.area(t.map(i=>sd(ring[i])),c,{dirt:.35,mark,...o});};
  // A striped crossing: bars along the traffic, from kerb [a, b] to kerb [c, d]; white squares along both sides, ribbed yellow slabs at the kerbs.
  const cross=([a,b,c,d],{tone=YELLOW,tactile=true}={})=>{const l=far(a,c),n=Math.max(3,Math.round(l/1.05));for(let i=0;i<n;i++){const t=(i+.5)/n;line(mid(a,c,t),mid(b,d,t),tone,.46);}
    const u=[(c[0]-a[0])/l,(c[1]-a[1])/l],w=far(a,b),v=[(b[0]-a[0])/w,(b[1]-a[1])/w];
    for(const [p,k] of [[a,-.55],[b,.55]])for(let t=.5;t<l;t+=1.05){const m=[p[0]+u[0]*t+v[0]*k,p[1]+u[1]*t+v[1]*k];line([m[0]-v[0]*.12,m[1]-v[1]*.12],[m[0]+v[0]*.12,m[1]+v[1]*.12],WHITE,.2);}
    if(tactile)for(const [p,q,k] of [[a,b,-1],[c,d,1]]){const on=(o,t)=>[o[0]+u[0]*k*t,o[1]+u[1]*k*t];street.area([on(p,.5),on(q,.5),on(q,1.3),on(p,1.3)].map(sd),"b79a4e",{kind:"pebble",dirt:0,y:.034});}};
  // A box junction: outline and two sets of slanting lines.
  const box=(ring,step=2.7)=>{ring.forEach((p,i)=>line(p,ring[(i+1)%ring.length],AMBER,.2));const [o,e]=ring,l=far(o,e),u=[(e[0]-o[0])/l,(e[1]-o[1])/l];
    for(const side of [1,-1]){const a=[u[0]*.7071-side*u[1]*.7071,u[1]*.7071+side*u[0]*.7071],n=[-a[1],a[0]],h=ring.map(p=>p[0]*n[0]+p[1]*n[1]),lo=Math.min(...h),hi=Math.max(...h);
      for(let k=lo+step*.45;k<hi-.3;k+=step){const hits=[];ring.forEach((p,i)=>{const q=ring[(i+1)%ring.length],f=h[i]-k,g=h[(i+1)%ring.length]-k;if(f*g<0){const m=mid(p,q,f/(f-g));hits.push([m[0]*a[0]+m[1]*a[1],m]);}});hits.sort((x,y)=>x[0]-y[0]);for(let i=0;i+1<hits.length;i+=2)if(hits[i+1][0]-hits[i][0]>.5)line(hits[i][1],hits[i+1][1],AMBER,.13);}}};
  // Arrow at p for traffic that runs towards `to`; side -1 left, 1 right, 0 straight.
  const arrow=(p,to,side=0)=>street.mark(...sd(p),turn([-to[0],-to[1]]),1.4,4.6,(c,w,h)=>{c.fillStyle=c.strokeStyle="#d9d7cf";if(Math.abs(side)!==2){c.fillRect(w*.42,h*.3,w*.16,h*.68);c.beginPath();c.moveTo(w*.5,0);c.lineTo(w*.78,h*.32);c.lineTo(w*.22,h*.32);c.fill();}
    if(side){const k=Math.sign(side),x=v=>w*(.5+k*v);c.lineWidth=w*.15;c.beginPath();c.moveTo(x(0),h*.95);c.lineTo(x(0),h*.72);c.lineTo(x(.28),h*.56);c.stroke();c.beginPath();c.moveTo(x(.5),h*.5);c.lineTo(x(.16),h*.42);c.lineTo(x(.24),h*.66);c.fill();}});
  const words=(p,to,list,w=2.5,l=2.5)=>{const n=Math.hypot(...to);list.forEach((t,i)=>street.mark(...sd([p[0]-to[0]/n*i*(l+.4),p[1]-to[1]/n*i*(l+.4)]),turn([-to[0],-to[1]]),w,l,(c,pw,ph)=>{const k=ph/pw/.42;c.save();c.scale(1,k);letter(c,pw,pw*.42,[t,.5,.5,.9,"#d9d7cf",{latin:/[A-Z]/.test(t),weight:700}]);c.restore();}));};
  // ---- Things of a works site. ----
  // A box of any size standing anywhere: middle, length along `a` degrees (0 = east, positive turns to the south), depth.
  const block=([x,z],l,w,a,v0,v1,o)=>{const c=Math.cos(a*Math.PI/180)*l/2,s=Math.sin(a*Math.PI/180)*l/2,F=wall([x-c,z-s],[x+c,z+s]);F.box(0,l,v0,v1,-w/2,w/2,{skip:"u",dirt:.5,...o});return F;};
  // A shed with a low ridge along its length; ribs of the sheets on the roof, and a darker door end.
  const shed=(at,l,w,a,h,{roof="dcdcd6",side="c3c6c4",rise=.9,door="6d7375",vents=0}={})=>{const F=block(at,l,w,a,0,h,{colour:side,kind:"shutter",dirt:.45,skip:"tu"});
    for(const k of [1,-1])street.tilt([[0,k*w/2,h],[l,k*w/2,h],[l,0,h+rise],[0,0,h+rise]].map(([u,d,y])=>{const p=F.P(u,y,d);return [p[0],-p[2],y];}),{colour:roof,kind:"paint",dirt:.3});
    for(const u of [0,l])F.slab([[u,h],[u+(u?-.02:.02),h],[u+(u?-.02:.02),h+rise*.9],[u,h+rise*.9]],-w*.1,w*.1,{colour:side,kind:"paint"});
    F.box(l*.42,l*.42+Math.min(5,l*.3),.02,h*.78,w/2,w/2+.06,{colour:door,kind:"shutter"});for(let i=0;i<vents;i++){const u=l*(i+.5)/vents;F.box(u-.5,u+.5,h+rise*.5,h+rise+.5,-.5,.5,{colour:"8f9496",kind:"metal",skip:"u"});}return F;};
  // A cabin made from a container: 6.1 by 2.44 m, a door and a window on the long side.
  const cabin=(at,a,c="d8d2bf",{l=6.1,w=2.44,v=0,h=2.6}={})=>{const F=block(at,l,w,a,v,v+h,{colour:c,kind:"shutter",dirt:.6});F.box(.5,1.35,v+.1,v+2.1,w/2,w/2+.03,{colour:"6f7674",kind:"metal",small:true});F.plane(2.1,3.4,v+1,v+2,w/2+.02,{kind:"glass",colour:"2f3a3e",small:true});return F;};
  const hoarding=(pts,h=2.4,c="8f9a95",{band=null,step=2.4}={})=>along(pts,(F,L)=>{F.box(0,L,0,h,-.05,.05,{colour:c,kind:"shutter",skip:"u",dirt:.7});if(band)for(const k of [1,-1])F.plane(0,L,h*.72,h*.9,k*.056,{colour:band,kind:"paint"});
    for(let u=step/2;u<L;u+=step){F.box(u-.04,u+.04,0,h+.05,-.14,-.05,{colour:"6d7371",kind:"metal",small:true,skip:"u"});}});
  // Water barriers, red and white by turns.
  const barrier=(pts,{every=2.05,colours=["b8402f","dcd8cf"]}={})=>{let n=0;along(pts,(F,L)=>{for(let u=0;u+1<L;u+=every,n++){F.slab([[u,0],[u+every-.12,0],[u+every-.16,.5],[u+.04,.5]],-.24,.24,{colour:colours[n%2],kind:"paint",dirt:.6});F.box(u+.06,u+every-.18,.5,.95,-.1,.1,{colour:colours[n%2],kind:"paint",skip:"u",dirt:.6});}});};
  // Goods laid down in stacks: [middle, length, width, angle, height, colour].
  const stack=([at,l,w,a,h,c])=>{const n=Math.max(1,Math.round(h/.35)),F=block(at,l,w,a,0,.02,{colour:c,skip:"fblrtu"});for(let i=0;i<n;i++){const k=rand()*.3,m=rand()*.25;F.box(k,l-rand()*.4,i*h/n,(i+.8)*h/n,-w/2+m,w/2-rand()*.2,{colour:c,kind:"metal",skip:"u",dirt:.5+.4*rand()});}};
  // A heap of earth or rubble: a cone of six uneven sides.
  const heap=([x,z],r,h,c)=>{const n=7,ring=Array.from({length:n},(_,i)=>{const a=i/n*Math.PI*2,k=r*(.8+.4*rand());return [x+k*Math.cos(a),-(z+k*Math.sin(a)),0];});ring.forEach((p,i)=>{const q=ring[(i+1)%n];street.tilt([p,q,[x+(q[0]-x)*.12,-z+(q[1]+z)*.12,h],[x+(p[0]-x)*.12,-z+(p[1]+z)*.12,h]],{colour:c,kind:"pebble",dirt:.6},[(p[0]+q[0])/2-x,1,-((p[1]+q[1])/2+z)]);});};
  // A boulder: six uneven faces, half sunk.
  const rock=([x,z],r,h,c,y=0)=>{const t=rand()*6.3,low=[],top=[];for(let i=0;i<5;i++){const a=t+i*1.2566+rand()*.4,k=r*(.8+.35*rand()),m=k*(.45+.3*rand());low.push([x+k*Math.cos(a),-(z+k*Math.sin(a)),y]);top.push([x+m*Math.cos(a),-(z+m*Math.sin(a)),y+h*(.75+.4*rand())]);}
    for(let i=0;i<5;i++){const j=(i+1)%5;street.tilt([low[i],low[j],top[j],top[i]],{colour:c,kind:"stone",dirt:.4},[(low[i][0]+low[j][0])/2-x,.5,-((low[i][1]+low[j][1])/2+z)]);}street.tilt([top[0],top[1],top[2],top[3]],{colour:c,kind:"stone",dirt:.3});street.tilt([top[0],top[3],top[4],top[4]],{colour:c,kind:"stone",dirt:.3});};
  // ---- What is there already: the nearest road at a place, and the nearest wall of an ordinary building. ----
  const ROADS=(window.HK_GROUND_DATA?.["wan-chai"].roads??[]).filter(r=>r[0]&&!r[4]).map(([rank,w,lanes,oneway,,l])=>({half:w/20,lanes,oneway,pts:l.reduce((o,v,i)=>i%2?[...o,[l[i-1]/10,v/10]]:o,[])}));
  const near=(pts,[x,z])=>{let d=Infinity,o,at=0,T=0;for(let i=1;i<pts.length;i++){const [ax,az]=pts[i-1],[qx,qz]=pts[i],L=Math.hypot(qx-ax,qz-az)||1,t=Math.max(0,Math.min(1,((x-ax)*(qx-ax)+(z-az)*(qz-az))/L/L)),ox=ax+(qx-ax)*t,oz=az+(qz-az)*t,e=Math.hypot(x-ox,z-oz);if(e<d){d=e;o=[ox,oz];at=i;T=L;}}
    if(!at)return null;const a=pts[at-1],q=pts[at];return {d,o,t:[(q[0]-a[0])/T,(q[1]-a[1])/T],i:at};};
  // The road whose kerb is nearest; those whose frame lies farther off than the best so far are not looked at.
  for(const r of ROADS)r.frame=[0,1].flatMap(k=>{const v=r.pts.map(q=>q[k]);return [Math.min(...v),Math.max(...v)];});
  const road=p=>{let best=null,least=Infinity;for(const r of ROADS){const [x0,x1,z0,z1]=r.frame;if(Math.hypot(Math.max(x0-p[0],p[0]-x1,0),Math.max(z0-p[1],p[1]-z1,0))-r.half>least+.001)continue;const b=near(r.pts,p);if(b&&b.d-r.half<least){least=b.d-r.half;best={...b,r};}}return best;};
  // k metres in from the kerb that p stands at, and the way to the road from there.
  const kerb=(p,k=.6)=>{const {o,t,r}=road(p),n=[-t[1],t[0]],s=(p[0]-o[0])*n[0]+(p[1]-o[1])*n[1]>0?1:-1;return {at:[o[0]+n[0]*s*(r.half+k),o[1]+n[1]*s*(r.half+k)],to:[-n[0]*s,-n[1]*s],along:t,road:r};};
  // Free of every carriageway and bay of asphalt; and the nearest such place from p, looked for along `ways` in turn.
  const BAYS=(window.HK_GROUND_DATA?.["wan-chai"].areas??[]).filter(a=>a[0]==="asphalt").map(a=>a[1]),TAR=(window.HK_GROUND_DATA?.["wan-chai"].roads??[]).filter(r=>!r[4]&&!r[6]).map(r=>({half:r[1]/20,pts:r[5].reduce((o,v,i)=>i%2?[...o,[r[5][i-1]/10,v/10]]:o,[])})),inBay=([x,z])=>BAYS.some(l=>{let c=false;for(let i=0,j=l.length-2;i<l.length;j=i,i+=2)if((l[i+1]>z*10)!==(l[j+1]>z*10)&&x*10<(l[j]-l[i])*(z*10-l[i+1])/(l[j+1]-l[i+1])+l[i])c=!c;return c;});
  const clear=p=>!inBay(p)&&TAR.every(r=>{r.reach??=[0,1].flatMap(k=>{const v=r.pts.map(q=>q[k]);return [Math.min(...v)-r.half-1,Math.max(...v)+r.half+1];});return p[0]<r.reach[0]||p[0]>r.reach[1]||p[1]<r.reach[2]||p[1]>r.reach[3]||near(r.pts,p).d>r.half+.42;});
  const aside=(p,ways,most=6)=>{for(let d=0;d<=most;d+=.3)for(const [x,z] of ways){const l=Math.hypot(x,z),q=[p[0]+x/l*d,p[1]+z/l*d];if(clear(q))return q;}return null;};
  const WALLS=(window.HK_BLOCK_DATA?.["wan-chai"]??[]).filter(b=>b[1]===0).flatMap(b=>{const l=b[8][0],ring=l.reduce((o,v,i)=>i%2?[...o,[l[i-1]/10,v/10]]:o,[]),area2=ring.reduce((s,p,i)=>{const q=ring[(i+1)%ring.length];return s+p[0]*q[1]-q[0]*p[1];},0);return ring.map((p,i)=>{const q=ring[(i+1)%ring.length];return {a:area2>0?q:p,b:area2>0?p:q,top:b[2]};});});
  const face=p=>{const w=WALLS.map(w=>({...w,...near([w.a,w.b],p)})).sort((a,b)=>a.d-b.d)[0],F=wall(w.a,w.b);F.top=w.top;F.at=q=>far(w.a,near([w.a,w.b],q).o);return F;};
  // ---- Poles. Each says where it stands, and tools/street.mjs refuses one on a carriageway or in a bay of asphalt. ----
  const stood=(kind,p)=>street.stood(kind,...sd(p));
  const GREY={colour:"8f9594",kind:"metal",dirt:.3};
  const post=(p,h,y=0,r=.038)=>facing(p,[0,1]).pipe([[.5,y,0],[.5,h,0]],r,{...GREY,sides:8,cap:true});
  // A street lamp with one arm towards `to`, or two across.
  const lamp=(p,to,{h=10,reach=2,two=false,colour:c="9aa09f"}={})=>{const l=Math.hypot(...to),run=[-to[1]/l,to[0]/l],[x,z]=[0,1,-1,2,-2,3,-3,4,-4,5,-5].map(k=>street.mast([p[0]+run[0]*k*3,p[1]+run[1]*k*3],run,h)).find(clear)??street.mast(p,run,h);stood("lamp",[x,z]);for(const k of two?[1,-1]:[1]){const F=facing([x,z],[to[0]*k,to[1]*k]),o={colour:c,kind:"metal",dirt:.3};if(k>0){F.pipe([[.5,0,0],[.5,1.5,0]],.12,{...o,sides:8});F.pipe([[.5,1.5,0],[.5,h,0]],[.09,.055],{...o,sides:8});}F.pipe([[.5,h-.1,0],[.5,h+.3,reach]],.035,{...o,sides:5});F.box(.35,.65,h+.22,h+.34,reach-.1,reach+.6,{colour:"5b6062",kind:"metal",skip:""});}};
  // Signals: grey pole, black heads, a yellow push box. heads: [dx, dz, 1 for people].
  const light=(p,heads)=>{stood("light",p);const F=facing(p,[0,1]);F.pipe([[.5,0,0],[.5,3.7,0]],.057,{...GREY,sides:10,cap:true});F.box(.445,.555,1.02,1.2,.05,.115,{colour:"d9a21c",kind:"paint",skip:"b",small:true});for(const [x,z,man] of heads)street.signal(...sd(p),turn([x,z]),{man:!!man,v:man?2.3:2.62,lit:man?"red":"green"});};
  // Steel railing of the pavements: posts, two rails and upright bars, 1.05 m (2022-05-06, 2026-01-30).
  const railing=(pts,{h=1.05,c="a3a8a7",bars=false}={})=>along(pts,(F,L,p,q)=>{for(let u=0;u<=L;u+=1)stood("rail",mid(p,q,u/L));const o={colour:c,kind:"metal",dirt:.4,small:true},n=Math.max(1,Math.round(L/1.9));for(let k=0;k<=n;k++)F.box(k*(L-.06)/n,k*(L-.06)/n+.06,0,h,-.03,.03,{...o,skip:"u"});for(const y of bars?[.12,h-.05]:[.3,.65,h-.05])F.box(0,L,y-.022,y+.022,-.022,.022,{...o,skip:"lr"});if(bars)for(let u=.14;u<L;u+=.14)F.box(u-.008,u+.008,.14,h-.06,-.008,.008,{...o,skip:"tu"});});
  // Round plates on a post: keep left, no entry; and a board with words.
  const disc=(p,to,v,r,draw)=>{const F=facing(p,to);F.pipe([[.5,v,.04],[.5,v,.06]],r,{colour:"8b8f90",kind:"metal",sides:20,cap:true});F.sign(.5-r,.5+r,v-r,v+r,{w:.05,deep:.014,ground:null,px:110,draw:(c,w,h)=>{c.beginPath();c.arc(w/2,h/2,w*.49,0,7);c.clip();draw(c,w,h);}});};
  const keep=(p,to)=>{stood("plate",p);block(p,2.6,1.1,Math.atan2(to[1],to[0])*180/Math.PI,0,.16,{colour:"a8a49a",kind:"stone"});post(p,2.6);disc(p,to,2.2,.3,(c,w,h)=>{c.fillStyle="#1d5fae";c.fillRect(0,0,w,h);c.translate(w/2,h/2);c.rotate(-Math.PI*.75);c.fillStyle="#f2f2ee";c.fillRect(-w*.055,-h*.12,w*.11,h*.42);c.beginPath();c.moveTo(0,-h*.34);c.lineTo(w*.2,-h*.08);c.lineTo(-w*.2,-h*.08);c.fill();});};
  const noEntry=(p,to)=>{p=aside(p,[[-to[1],to[0]],[to[1],-to[0]]])??p;stood("plate",p);post(p,2.75);disc(p,to,2.35,.3,(c,w,h)=>{c.fillStyle="#b8231f";c.fillRect(0,0,w,h);c.fillStyle="#f2f2ee";c.fillRect(w*.16,h*.4,w*.68,h*.2);});};
  // The street name on its white plate between two posts, both faces.
  const name=(p,to,[english,chinese])=>{stood("name",p);for(const k of [1,-1]){const F=facing(p,[to[0]*k,to[1]*k]);if(k>0)for(const u of [0,1])F.pipe([[u,0,0],[u,2.75,0]],.04,{...GREY,sides:7});F.sign(-.25,1.25,2.28,2.76,{w:.05,deep:.02,ground:"15171a",px:140,draw:(c,w,h)=>{c.fillStyle="#f1f1ec";c.beginPath();for(const [x,y] of [[.02,.5],[.08,.06],[.92,.06],[.98,.5],[.92,.94],[.08,.94]])c.lineTo(w*x,h*y);c.fill();},lines:[[english,.5,.3,.32,"#15171a",{latin:true,weight:600}],[chinese,.5,.7,.38,"#15171a",{weight:600}]]});}};
  // A bus stop: pole with a coloured flag and a board of times, no names of lines or companies.
  const stop=(p,to,c="b3342c")=>{stood("stop",p);post(p,2.9);const F=facing(p,to);for(const k of [0,1]){const G=k?facing(p,[-to[0],-to[1]]):F;G.sign(.3,.82,2.35,2.85,{w:.04,deep:.02,ground:c,px:90,draw:(x,w,h)=>{x.fillStyle="#f0efe8";x.fillRect(w*.2,h*.25,w*.6,h*.34);x.fillRect(w*.25,h*.68,w*.5,h*.1);}});}F.box(.3,.7,1.05,1.95,.04,.1,{colour:"d8d6cc",kind:"paint",skip:"",small:true});};
  // A shelter: a flat or curved roof on posts, glass behind, a bench. L along the kerb.
  const shelter=(p,to,L,{h=2.5,deep=1.7,roof="7b8183",posts="a9adac",glass=true,curved=false}={})=>{const l=Math.hypot(...to),a=to[0]/l,b=to[1]/l,F=wall([p[0]-b*L/2,p[1]+a*L/2],[p[0]+b*L/2,p[1]-a*L/2]),n=Math.max(1,Math.round(L/3));for(const u of [0,L/2,L])for(const w of [0,deep-.5]){const q=F.P(u,0,w);stood("shelter",[q[0],q[2]]);}
    for(let k=0;k<=n;k++)F.box(k*(L-.12)/n,k*(L-.12)/n+.12,0,h,-.06,.06,{colour:posts,kind:"metal",skip:"u"});
    if(curved)for(let i=0;i<6;i++){const a=i/6*Math.PI*.62,b=(i+1)/6*Math.PI*.62,q=x=>[h-.35+.6*Math.sin(x+.35),-.25+deep*(x/(Math.PI*.62))];const [v0,w0]=q(a),[v1,w1]=q(b);const P=(u,v,w)=>{const o=F.P(u,v,w);return [o[0],-o[2],o[1]];},Q=[P(0,v0,w0),P(L,v0,w0),P(L,v1,w1),P(0,v1,w1)],N=F.P(0,0,v0-v1),O=F.P(0,0,0),n=[N[0]-O[0],Math.abs(w1-w0)+.01,N[2]-O[2]];for(const k of [1,-1])street.tilt(Q,{colour:roof,kind:"metal",dirt:.2},n.map(v=>v*k));}
    if(curved)for(let u=0;u<=L+.01;u+=L/Math.round(L/1.5)){const q=Array.from({length:7},(_,i)=>{const x=i/6*Math.PI*.62;return [u,h-.3+.6*Math.sin(x+.35),-.25+deep*(x/(Math.PI*.62))];});F.pipe(q,.035,{colour:posts,sides:4});}
    else F.box(-.1,L+.1,h,h+.16,-.3,deep,{colour:roof,kind:"metal",skip:""});
    if(glass)F.plane(.1,L-.1,.25,h-.35,0,{kind:"glass",colour:"8aa09c",dirt:-.5});F.box(.5,L-.5,.42,.5,.1,.45,{colour:"b06a3a",kind:"paint",skip:"",small:true});return F;};
  // The orange litter bin of the department: a drum with a domed top and a dark mouth.
  const bin=(p,to)=>{stood("bin",p);const F=facing(p,to),o={colour:"dc5520",kind:"paint",sides:12};F.pipe([[.5,.02,0],[.5,.2,0]],.215,o);F.pipe([[.5,.2,0],[.5,.72,0]],.24,o);F.pipe([[.5,.72,0],[.5,.95,0]],[.24,.13],{...o,cap:true});F.box(.34,.66,.5,.68,.2,.25,{colour:"131211",kind:"rubber",small:true});};
  return {WHITE,YELLOW,AMBER,sd,far,mid,pick,wall,along,facing,turn,line,split,dashes,area,cross,box,arrow,words,block,shed,cabin,hoarding,barrier,stack,heap,rock,post,lamp,light,railing,disc,keep,noEntry,name,stop,shelter,bin,ROADS,near,road,kerb,clear,aside,face};
};
