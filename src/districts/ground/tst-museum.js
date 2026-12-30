// 太空館四周：磚帶、車路標線、矮柱、花槽、館後斜道的欄杆、花園、有蓋走廊旁的棕櫚地。2022 至 2023 年的面貌。
// 位置取自航空照片、OpenStreetMap（© OpenStreetMap contributors，ODbL）和已求解的機位；做法和顏色按有日期的照片（studio/districts/tst.md「太空館四周」）。
// 碎石磚地、車路、地庫斜路、文化中心東翼、斜道和走廊的大件在 districts/tsim-sha-tsui.js。
// 推斷：花槽裏逐棵植物的位置、棕櫚的位置（約準至 3 米）、雕塑的尺寸。
// 近看的植物逐枝逐葉（只在近景）；遠看只剩同樣輪廓的幹、葉脊和葉團，所以不佔整區遠景植物的份額。
(()=>{
const rnd=(i,k)=>{const v=Math.sin(i*12.9898+k*78.233)*43758.5453;return v-Math.floor(v);},far=(p,q)=>Math.hypot(q[0]-p[0],q[1]-p[1]);
const row=(pts,step,f)=>pts.slice(1).flatMap((q,i)=>{const p=pts[i],n=Math.max(1,Math.round(far(p,q)/step));return Array.from({length:n},(_,k)=>f(p[0]+(q[0]-p[0])*(k+.5)/n,p[1]+(q[1]-p[1])*(k+.5)/n,i*40+k));});
// The beds on either side of the forecourt, inside their walls.
const EAST=[[-95.2,305.5],[-100.6,310.2],[-100,328.8],[-94.4,328.4],[-96.4,324.9],[-73.6,304.6]],WEST=[[-114.6,328.2],[-114.6,311.3],[-118.5,306.2],[-127.7,306.6],[-128.4,309],[-116.4,324.2]];
const PALMS=[[-66.8,375],[-63.1,371.2],[-56.8,374.9],[-54.2,371.5],[-50.6,374.4],[-41.2,375.6],[-24.6,375.6],[-20,377],[-15.2,374.4],[-7,374.6]];   // the first five solved, the rest from above
const rise=(x,z)=>window.tstLie.rise(x,z);
(window.HK_TST_SIDES??={}).museum={cuts:[],
shrubs:[],
make(kit){
  const {street,letter,rand}=kit,{sd,between,along,wall,facing,split,within,right,flat,skirt,round}=window.HK_TST_PLAN(kit),PI=Math.PI,pick=a=>a[Math.floor(rand()*a.length)],STEEL="a9adab",GRANITE="b4aea2";
  // Paving on the lie of the ground; `turn` along which the bricks run and their size in metres.
  const lay=(ring,y,o,[lx,lz]=[1,0],size=[1,1])=>{for(const poly of window.tstLie.cut(ring))for(let i=1;i+1<poly.length;i++){const t=[poly[0],poly[i],poly[i+1]];street.tilt(t.map(([x,h,z])=>[...sd([x,z]),h+y]),{dirt:.12,mark:.4,...o,uv:t.map(([x,,z])=>[(x*lx+z*lz)*size[0],(z*lx-x*lz)*size[1]])});}};
  const strip=(p,q,w0,w1,y,o,size)=>{const l=far(p,q),t=[(q[0]-p[0])/l,(q[1]-p[1])/l],at=(e,w)=>[e[0]-t[1]*w,e[1]+t[0]*w];lay([at(p,w0),at(q,w0),at(q,w1),at(p,w1)],y,o,t,size);};
  const BRICK=[.49,.48];   // the small tile of the shared surface, drawn .2 by .1 m

  // ==== The way in: marks on the road, the pale strip along the hedge with its dark and brown inlays. ====
  const mark=(p,q,w,c="d6d4cc")=>strip(p,q,-w/2,w/2,.057,{colour:c,kind:"mark",dirt:.8}),EDGE=[[-47.4,299],[-54,302.4],[-58.7,306.6],[-62.4,310.6],[-66.7,314.5],[-79.6,322.8]];
  // 「慢 SLOW」 for who drives in, a white line across the mouth with short strokes, two yellow lines along the bricks (2017-11-25, 2022-10-19).
  const paint=(p,to,w,l,draw)=>{const n=Math.hypot(...to),f=[to[0]/n,to[1]/n],r=[-f[1],f[0]],at=(a,b)=>[p[0]+r[0]*a+f[0]*b,p[1]+r[1]*a+f[1]*b];return draw((a,b,c,d,k)=>mark(at(a*w,b*l),at(c*w,d*l),k));};
  const glyphs={S:[[.9,.85,.1,.85],[.1,.85,.1,.5],[.1,.5,.9,.5],[.9,.5,.9,.1],[.9,.1,.1,.1]],L:[[.1,.9,.1,.1],[.1,.1,.9,.1]],O:[[.1,.9,.9,.9],[.9,.9,.9,.1],[.9,.1,.1,.1],[.1,.1,.1,.9]],W:[[.05,.9,.28,.1],[.28,.1,.5,.7],[.5,.7,.72,.1],[.72,.1,.95,.9]],慢:[[.14,.98,.14,.02],[.02,.7,.04,.45],[.26,.8,.24,.55],[.4,.98,.9,.98],[.4,.98,.4,.7],[.9,.98,.9,.7],[.4,.84,.9,.84],[.4,.7,.9,.7],[.36,.62,.94,.62],[.36,.62,.36,.42],[.94,.62,.94,.42],[.36,.42,.94,.42],[.55,.62,.55,.42],[.75,.62,.75,.42],[.4,.32,.88,.32],[.88,.32,.34,.02],[.46,.26,.96,.02]]};
  {const to=[-.72,.69],r=[-to[1],to[0]],base=[-65.6,307.4];[..."SLOW"].forEach((g,i)=>paint([base[0]+r[0]*(i*.62-1.25),base[1]+r[1]*(i*.62-1.25)],to,.46,1.5,d=>glyphs[g].forEach(s=>d(...s,.1))));paint([base[0]+r[0]*-.75+to[0]*2,base[1]+r[1]*-.75+to[1]*2],to,1.5,1.9,d=>glyphs.慢.forEach(s=>d(...s,.09)));}
  mark([-65.6,302.6],[-59.4,307],.12);for(let i=0;i<6;i++){const p=between([-65.6,302.6],[-59.4,307],(i+.5)/6);mark(p,[p[0]+.36,p[1]-.5],.1);}
  for(const k of [.28,.5]){const l=[[-48.4,298.9],[-54.2,302.1],[-58.9,306.3]];along(l,(p,q)=>{const n=far(p,q),o=e=>[e[0]+(q[1]-p[1])/n*k-.1,e[1]-(q[0]-p[0])/n*k];mark(o(p),o(q),.09,"c99a25");});}
  along(EDGE,(p,q,i)=>{const n=far(p,q),t=[(q[0]-p[0])/n,(q[1]-p[1])/n],m=[t[1],-t[0]];strip(p,q,-.08,.1,.054,{colour:"8c8980",kind:"stone"},[1,1]);if(i>1)for(let s=1;s<n-.8;s+=2.9){const a=[p[0]+t[0]*s,p[1]+t[1]*s];strip(a,[a[0]-m[0]*1.75,a[1]-m[1]*1.75],-.2,.2,.057,{colour:"7d6a62",kind:"tile"},BRICK);}});

  // Joints across the concrete of the drive (2022-05-04; the others at the same distance 推斷).
  for(const [p,q] of [[[-118.1,330.3],[-122.9,334.1]],[[-113.6,331.8],[-113.9,338.1]],[[-108.6,331],[-108.8,337.9]],[[-103.4,330.4],[-103.6,337.8]],[[-98.2,330.2],[-98.6,337.6]],[[-92.6,328.9],[-93,336.7]],[[-86.8,323.2],[-81.2,324.4]],[[-83.4,320],[-76.2,320.6]],[[-80,316.8],[-71.9,317.9]],[[-76.5,313.4],[-67.6,315]],[[-73,310.1],[-63.9,312.1]],[[-69.6,306.9],[-60.6,308.8]]])strip(p,q,-.012,.012,.045,{colour:"2e2d2b",kind:"plaster",dirt:.2});
  // ==== Posts with a slanting top along the drive (2022-05-04), the booth, lanterns on the walls of the beds. ====
  for(const [x,z] of [[-119.2,336.3],[-113.4,337.7],[-108.9,337.6],[-103.6,337.1],[-99.5,336.9],[-95,336.6]]){const F=facing([x,z],[-.3,-1]);F.pipe([[.5,0,0],[.5,.94,0]],.075,{colour:"4d4c4a",kind:"metal",sides:12});F.pipe([[.5,.94,-.012],[.5,1.02,-.05]],[.075,.03],{colour:"55534f",kind:"metal",sides:12,cap:true});F.box(.46,.54,.8,.84,.06,.082,{colour:"d9d6cc",kind:"paint",small:true});}
  {const F=wall([-87.4,338.6],[-85.2,338.2]),o={colour:"8b8a84",kind:"paint",dirt:.4};F.box(0,F.L,0,1.02,-1.7,0,{...o,skip:""});F.box(0,F.L,1.95,2.3,-1.8,.1,{...o,skip:""});for(const u of [0,F.L-.12])for(const w of [-1.7,-.12])F.box(u,u+.12,1.02,1.95,w,w+.12,{...o,skip:""});F.box(.12,F.L-.12,1.02,1.95,-1.58,-.12,{colour:"39444a",kind:"glass",skip:"",dirt:.2});}
  for(const [x,z,y] of [[-94.8,329,.92],[-99.4,329.2,.92]]){const F=facing([x,z],[0,1]);F.box(.36,.64,y-.42,y-.16,.02,.1,{colour:"3b342c",kind:"metal",skip:"",small:true});F.box(.39,.61,y-.4,y-.2,.1,.12,{colour:"ffc05a",kind:"lamp",skip:"",small:true});}
  // The name over the way in, black letters that stand on the tiles (2022-05-04).
  {const F=wall([-89.5,337.2],[-102,343.9]),ink="#1d1a19";F.sign(5.6,11.6,3.7,5.9,{w:.07,deep:.014,ground:null,px:150,draw:(c,w,h)=>{const k=w/6;c.save();c.translate(w*.47,h*.42);c.rotate(-.185);c.fillStyle=ink;c.font=`700 ${.62*k}px "Kaiti TC","STKaiti","KaiTi",serif`;[..."香港文化中心"].forEach((g,i)=>c.fillText(g,(i-2.5)*.66*k,0));c.restore();letter(c,w,h,["HONG KONG CULTURAL CENTRE",.5,.8,.17,ink,{serif:true,weight:700,fit:.98}]);}});}
  // Pale steel rails up the stairs.
  for(const [p,q] of [[[-98.6,342.5],[-96.8,347.8]],[[-103.2,343.7],[-101.4,349]]])wall(p,q).pipe([[0,1,0],[.3,1.02,0],[5.4,4.2,0],[5.6,4.2,0]],.03,{colour:STEEL,kind:"metal",sides:8});

  // ==== The beds of the forecourt: cream stone with a broad top towards the setts, earth inside (2021-07-22). ====
  const soil={colour:"4a4a2e",kind:"pebble",dirt:.2},edge=pts=>along(pts,(p,q)=>{const F=wall(p,q);F.box(0,F.L,0,.44,-.3,0,{colour:"aaa294",kind:"stone",dirt:.5,skip:"b"});F.box(-.03,F.L+.03,.42,.52,-.42,.05,{colour:"bfb7a8",kind:"stone",dirt:.35,skip:""});});
  flat(EAST,.4,soil);flat(WEST,.78,soil);edge([[-100,328.8],[-100.6,310.2],[-95.2,305.5],[-73.6,304.6]].reverse());edge([[-128.4,309],[-127.7,306.6],[-118.5,306.2],[-114.6,311.3],[-114.6,328.6]]);

  // ==== Plants, leaf by leaf near by. `big` parts stay in sight from afar: trunk, ribs of the fronds, a dark core of the crown. ====
  const at=(x,y,z)=>[...sd([x,z]),y],turnBy=(a,b)=>a+(rand()-.5)*b;
  // A leaf from its foot along (a, e): azimuth and rise; it droops at the tip. Both faces, the lower darker; `one`: only the upper, where a dark core lies behind; `thin`: a sliver.
  const leaf=(x,y,z,a,e,l,w,c,{droop=.35,one=false,thin=false,near=true}={})=>{const ca=Math.cos(a),sa=Math.sin(a),h=l*Math.cos(e),v=l*Math.sin(e),mx=x+ca*h*.5,mz=z+sa*h*.5,my=y+v*.5+l*.06,q=[at(x,y,z),at(mx-sa*w/2,my,mz+ca*w/2),at(x+ca*h,y+v-l*droop*.4,z+sa*h),at(mx+sa*w/2,my,mz-ca*w/2)];
    if(thin)q.splice(0,2,at(x-sa*w*.6,y,z+ca*w*.6));for(const s of one?[1]:[1,-1])street.tilt(q,{colour:c,kind:"plaster",dirt:0,mark:.5,light:s>0?1:.6,small:near},[-.2*ca*s,s,-.2*sa*s]);};
  // A dome of n sides, seen from outside only: the dark inside of a crown or a shrub.
  const core=(x,y,z,r,h,c,{n=8,small=false,kind="pebble"}={})=>{const P=(i,k)=>{const t=i/n*2*PI+.4,f=[1,.82,0][k]*(k===2?1:.9+.2*Math.sin(i*2.3+x));return at(x+r*f*Math.cos(t),y+h*[0,.62,1][k],z+r*f*Math.sin(t));};for(let i=0;i<n;i++){const t=(i+.5)/n*2*PI+.4,o=[Math.cos(t),.4,Math.sin(t)];street.tilt([P(i,0),P(i+1,0),P(i+1,1),P(i,1)],{colour:c,kind,dirt:.2,mark:.5,small,light:.8,uv:[[i*.5,0],[i*.5+.5,0],[i*.5+.5,h*.6],[i*.5,h*.6]]},o);street.tilt([P(i,1),P(i+1,1),P(i,2)],{colour:c,kind,dirt:.2,mark:.5,small,uv:[[0,0],[.5,0],[.25,.5]]},[o[0],1.5,o[2]]);}};
  const shrub=(x,z,y,w,h,tones,inside="26331b",thick=26,size=.2)=>{core(x,y,z,w*.42,h*.86,inside);for(let i=Math.round(w*(w+2*h)*thick);i--;){const t=rand()*2*PI,u=Math.pow(rand(),.7),k=Math.sqrt(1-u*u)*.96+.06;leaf(x+w*.47*k*Math.cos(t),y+h*(.06+.9*u),z+w*.47*k*Math.sin(t),turnBy(t,1.4),-.8+1.7*u*rand(),size*(.7+.6*rand()),size*.5,pick(tones),{droop:.5,one:true});}};
  // The clipped hedges of tsim-sha-tsui.js: their stems, and leaves that stand out from top and sides.
  const TONES={pale:["a3aa6a","7d8b4c","bcbe8c","5f7038","8f995c"],green:["4a6a2c","5a7a34","3a5526","6b8a3c"],deep:["2f4522","3d5529","263a1d","4a6231"]};
  for(const {pts,y,h,w,kind,stem,thick} of window.tstHedges)along(pts,(p,q)=>{const F=wall(p,q);if(stem)for(let u=.15;u<F.L;u+=.32)F.pipe([[u,y,(rand()-.5)*.2],[turnBy(u,.2),y+stem+.1,(rand()-.5)*.3]],.016,{colour:"5d5140",sides:4});
    for(let i=Math.round(F.L*(w+2*h)*thick);i--;){const u=rand()*F.L,k=rand()*(w+2*h),side=k<h?-1:k<2*h?1:0,v=side?stem*.7+(h-stem*.7)*rand():h*(.92+.1*rand()),c=side?side*w*(.42+.06*rand()):(rand()-.5)*w,[X,Y,Z]=F.P(u,y+v,c),n=F.N(0,0,side||1);leaf(X,Y,Z,side?turnBy(Math.atan2(n[2],n[0]),2.4):rand()*6.3,side?-1.1+1.3*rand():.8*rand(),.1+.07*rand(),.065,pick(TONES[kind]),{droop:.5,one:true});}});
  // Any point of the area in the frame of a front that stands at the origin: pipes are laid in it.
  const O=facing([0,0],[0,1],1),[o0,ox,oz]=[[0,0,0],[1,0,0],[0,0,1]].map(p=>O.P(...p)),own=([x,y,z])=>{const a=x-o0[0],b=z-o0[2];return [a*(ox[0]-o0[0])+b*(ox[2]-o0[2]),y,a*(oz[0]-o0[0])+b*(oz[2]-o0[2])];};
  const stem=(pts,r,c,o={})=>{for(let i=1;i<pts.length;i++)O.pipe([own(pts[i-1]),own(pts[i])],Array.isArray(r)?[r[i-1],r[i]]:r,{colour:c,...o});};
  // Royal palm: a pale ringed trunk that swells in the middle, a smooth green shaft, fifteen long arching fronds of narrow drooping leaflets.
  const royal=(x,z,y,h)=>{const T_=h-1.35,prof=[[0,.29],[.05,.215],[.25,.18],[.45,.205],[.6,.215],[.8,.165],[1,.13]],pts=prof.map(([t])=>[x+.12*Math.sin(t*2+x),y+T_*t,z+.1*Math.sin(t*2.4)]);stem(pts,prof.map(p=>p[1]),"8f877b",{sides:10,kind:"plaster",dirt:.5,small:false});
    for(let i=1;i<34;i++){const t=i/34,k=prof.findIndex(p=>p[0]>=t),[a,ra]=prof[k-1],[b,rb]=prof[k],f=(t-a)/(b-a),e=pts[k-1].map((v,j)=>v+(pts[k][j]-v)*f);stem([e,[e[0],e[1]+.02,e[2]]],(ra+(rb-ra)*f)*1.03,"827a6e",{sides:10,kind:"plaster",dirt:.5});}
    const top=pts.at(-1),X=top[0],Z=top[2],Y=top[1];stem([[X,Y,Z],[X,Y+.25,Z],[X,Y+1,Z],[X,Y+1.45,Z]],[.135,.17,.125,.06],"6f8a45",{sides:10,kind:"paint",dirt:.1});
    const n=17;for(let i=0;i<n;i++){const a=i*2.4+rand()*.3,e=1.25-1.75*i/n,L=2.9+.5*rand(),c=pick(["45602c","527036","3b5427","5f7a3c"]),R=[[X,Y+1.35,Z]];let b=e;for(let k=1;k<=7;k++){const p=R[k-1],d=L/7;R.push([p[0]+Math.cos(a)*Math.cos(b)*d,p[1]+Math.sin(b)*d,p[2]+Math.sin(a)*Math.cos(b)*d]);b-=.2+.03*k;}
      const s=[-Math.sin(a),Math.cos(a)];for(let k=0;k<7;k++){const p=R[k],q=R[k+1],w=[.05,.16,.2,.2,.18,.13,.08,.02],f=(e,j,m)=>at(e[0]+s[0]*w[j]*m,e[1]-w[j]*.5*Math.abs(m),e[2]+s[1]*w[j]*m);for(const m of [-1,1])for(const up of [1,-1])street.tilt([f(p,k,0),f(p,k,m),f(q,k+1,m),f(q,k+1,0)],{colour:c,kind:"plaster",dirt:0,mark:.5,light:up>0?1:.62},[0,up,0]);
        for(let j=0;j<5;j++){const t=(j+rand()*.5)/5,o=p.map((v,g)=>v+(q[g]-v)*t),l=(.62-.3*Math.abs((k+t)/7-.45))*(.9+.2*rand())*(k?1:.5);for(const m of [-1,1]){const dir=Math.atan2(s[1]*m+.45*Math.sin(a),s[0]*m+.45*Math.cos(a));leaf(...o,dir,-.35-.5*rand(),l,.05,c,{droop:.7,thin:true});}}}}};
  // Frangipani: a short trunk that forks again and again, grey and thick to the ends; leaves only there, in whorls that close to a dome.
  const frangipani=(x,z,y,h,R)=>{const tips=[],grow=(p,a,e,l,r,k)=>{const q=[p[0]+Math.cos(a)*Math.cos(e)*l,p[1]+Math.sin(e)*l,p[2]+Math.sin(a)*Math.cos(e)*l];stem([p,q],[r,r*.8],"8b8377",{sides:k<2?7:5,kind:"bark",dirt:.2,small:k>1});if(k===3){tips.push([q,a]);return;}const n=k?2+(rand()<.35?1:0):3,b=rand()*6.3;for(let i=0;i<n;i++){const t=k?a+(i-(n-1)/2)*(1.5-.1*k)+(rand()-.5)*.4:b+i*2*PI/n;grow(q,t,k?Math.max(.25,e-.12+.3*rand()):.75,l*(k?.82:R*.42/.7),r*.72,k+1);}};
    grow([x,y,z],0,1.45,h*.24,.15,0);const up=Math.max(...tips.map(t=>t[0][1]));core(x,y+h*.64,z,R*.74,h*.4,"2f4424",{n:10});for(const [q] of tips)for(let i=0;i<13;i++){const a=i*2.4;leaf(...q,a,.85-.09*i,.34+.1*rand(),.12,pick(["43622f","557339","36522a","66823f"]),{droop:.4});}
    for(let i=0;i<430;i++){const t=rand()*2*PI,u=Math.pow(rand(),.8)*1.2-.2,k=Math.sqrt(1-u*u)*(.86+.16*rand());leaf(x+R*k*Math.cos(t),y+h*.62+h*.52*u,z+R*k*Math.sin(t),t+(rand()-.5)*1.6,-.45+1.3*u,.46,.16,pick(["36522a","43622f","2f4824","557339"]),{droop:.4});}};
  // Traveller's palm: long stalks spread in one plane like a fan, each with a broad torn blade.
  const traveller=(x,z,y,h,way)=>{const c=[Math.cos(way),Math.sin(way)],n=13;stem([[x,y,z],[x,y+h*.18,z]],.16,"6d6450",{sides:7,kind:"bark",small:false});for(let i=0;i<n;i++){const t=(i/(n-1)-.5)*2.5,s=Math.sin(t),k=Math.cos(t),l=h*.45,o=[x,y+h*.14,z],m=[x+c[0]*s*l,o[1]+k*l,z+c[1]*s*l],B=h*.42;stem([o,m],[.035,.022],"7c8c4c",{sides:4,kind:"paint"});
      let p=m,b=t;const col=pick(["55753a","648545","47652f"]);for(let j=0;j<5;j++){const d=B/5,q=[p[0]+c[0]*Math.sin(b)*d,p[1]+Math.cos(b)*d,p[2]+c[1]*Math.sin(b)*d],w=[.12,.27,.3,.27,.18,.02],nx=[c[0]*Math.cos(b),-Math.sin(b),c[1]*Math.cos(b)],e=(g,j,v)=>at(g[0]+nx[0]*w[j]*v-c[1]*.05*Math.abs(v),g[1]+nx[1]*w[j]*v,g[2]+nx[2]*w[j]*v+c[0]*.05*Math.abs(v));for(const v of [-1,1])for(const f of [1,-1])street.tilt([e(p,j,0),e(p,j,v),e(q,j+1,v*(.86+.14*rand())),e(q,j+1,0)],{colour:col,kind:"plaster",dirt:0,mark:.5,light:f>0?1:.7},[-c[1]*f,.2*f,c[0]*f]);p=q;b+=.07*Math.sign(t)+.04*t;}}};
  // Fan palm: stalks all round, each with a round blade of narrow folds that hang at the tips.
  const fanPalm=(x,z,y,h,n=20)=>{stem([[x,y,z],[x,y+h*.5,z]],[.13,.1],"6b604e",{sides:7,kind:"bark",small:false});core(x,y+h*.4,z,.55,h*.3,"33451f",{n:7});for(let i=0;i<n;i++){const a=i*2.4,e=1.2-1.45*i/n,l=.75+.3*rand(),o=[x,y+h*.5,z],m=[x+Math.cos(a)*Math.cos(e)*l,o[1]+Math.sin(e)*l,z+Math.sin(a)*Math.cos(e)*l],c=pick(["5b7b3c","6c8d49","4b6a32"]);stem([o,m],.014,"7d8d52",{sides:3});
      for(let k=0;k<11;k++){const f=(k/10-.5)*3.9;leaf(...m,a+f,e*Math.cos(f)*.8-.05,.68*(1-.12*Math.abs(f)/2),.13,k%2?c:"567539",{droop:.75,thin:k%2===1});}}};

  // The garden of the forecourt: behind the hedges palms and shrubs, no bare ground (2021-07-22, 2022-05-04; places 推斷, from above 2019-09-24).
  for(const [x,z,y,h,a] of [[-93.2,310.2,.4,5.2,.5],[-97.2,313.4,.4,4.6,1.4],[-87.6,308.6,.4,4.8,.2],[-120.4,309.6,.78,4.8,.6],[-117.9,313.4,.78,4.4,1.2]])traveller(x,z,y,h,a);
  for(const [x,z,y,h] of [[-97.2,317.6,.4,2.7],[-96.8,322.2,.4,2.5],[-92.4,314.6,.4,3],[-84.6,307.6,.4,2.6],[-97.4,326,.4,2.2],[-80.6,306.9,.4,2.4],[-94.8,318.6,.4,2.9],[-117.4,317.6,.78,2.5],[-117,321.4,.78,2.3],[-122.4,310.2,.78,2.6]])fanPalm(x,z,y,h);
  const inside=(ring,step,y,f)=>{const xs=ring.map(p=>p[0]),zs=ring.map(p=>p[1]);let k=0;for(let x=Math.min(...xs);x<Math.max(...xs);x+=step)for(let z=Math.min(...zs);z<Math.max(...zs);z+=step){const a=turnBy(x,.7),b=turnBy(z,.7);if(within(ring,[a,b])&&[[.5,0],[-.5,0],[0,.5],[0,-.5]].every(([c,d])=>within(ring,[a+c,b+d])))f(a,b,y,k++);}},GREENS=[["4c6a2f","5f7f3b","3d5727"],["70893e","8a9c4c","566f33"],["35502a","466234","2b421f"]];
  inside(EAST,1.6,.4,(x,z,y,k)=>shrub(x,z,y,1.8,1+.6*rand(),GREENS[k%3],"2b3a1e",8,.26));inside(WEST,1.6,.78,(x,z,y,k)=>shrub(x,z,y,1.8,.9+.5*rand(),GREENS[k%3],"2b3a1e",8,.26));
  // The garden behind the ramp: yellow and bronze below a row of frangipani, broad leaves by the pool (2021-04-28).
  for(const [i,x] of [-65.8,-61.6,-57.3,-53,-48.8,-45].entries())frangipani(x,362+.05*(-x-50),.6,3.7+.4*rand(),2.15+.2*rand());
  {const T_=[["8f9a48","a7ab58","6f8038"],["6b4a3a","7c5a44","54603a"],["4a6a2c","5a7a34","3a5526"]];let k=0;for(let x=-68;x<-43.4;x+=1.15)for(const z of [360.9,362.2]){const a=turnBy(x,.4);shrub(a,z+.05*(-a-50)-.1,.6,1.35,.55+.3*rand(),T_[(k++)%3],"2b3a1e",12,.2);}}
  for(const [x,z,w] of [[-70.6,363.4,1.5],[-68.9,362.3,1.3]])for(let i=0;i<22;i++){const a=i*2.4,l=.7+.3*rand();stem([[x,.6,z],[x+Math.cos(a)*w*.5,1.1+.9*rand(),z+Math.sin(a)*w*.5]],.02,"6b8a3c",{sides:3});leaf(x+Math.cos(a)*w*.45,1.2+.8*rand(),z+Math.sin(a)*w*.45,a,.1,l,.5,pick(["3f6a2c","2f5522","4f7a35"]),{droop:.7});}
  // In the bed behind the booth.
  for(let i=0;i<8;i++){const t=(i+.5)/8;shrub(-91+10.6*t,344.9-3.6*t,.7,1.5,1.1+.3*rand(),GREENS[2],"22301a",18,.2);}
  // Royal palms in the grass before the Museum of Art (2020-01-15, 2021-04-28).
  for(const [i,[x,z]] of PALMS.entries())royal(x,z,rise(x,z)+.02,10.2+1.2*rnd(i,1));

  // ==== The ramp behind the museum (2022-10-26): on the left four tubes that close in a round loop down to the ground, on the right a handrail on brackets
  // and long lamps in the groove under the coping. ====
  const tubes=(a,b,y0,y1,vs,step=1.7,loop=false)=>{const F=wall(a,b),n=Math.max(1,Math.round(F.L/step)),y=t=>y0+(y1-y0)*t,o={colour:STEEL,kind:"metal",dirt:.25},m=Math.max(...vs);for(const v of vs)F.pipe([[loop?v===m?.22:.03:0,y(0)+v,0],[F.L,y(1)+v,0]],v===m?.026:.017,{...o,sides:7});if(loop)F.pipe([[.22,y0+m,0],[.1,y0+m-.03,0],[.03,y0+m-.1,0],[0,y0+m-.22,0],[0,y0-.02,0]],.026,{...o,sides:7});for(let i=loop?1:0;i<=n;i++)F.pipe([[F.L*i/n,y(i/n),0],[F.L*i/n,y(i/n)+m,0]],.022,{...o,sides:7});};
  tubes([-66.4,358.2],[-44.8,356.6],.02,1.65,[.25,.5,.75,1],1.7,true);
  {const F=wall([-66,360.1],[-44.6,358.5]),y=u=>1.65*u/F.L,o={colour:STEEL,kind:"metal",sides:7};F.pipe([[.05,.8,.02],[.05,.86,-.03],[.15,.87,-.04],[F.L,.87+1.65,-.04]],.022,o);for(let u=.3;u<F.L;u+=1.5)F.pipe([[u,y(u)+.86,-.04],[u,y(u)+.78,-.02],[u,y(u)+.74,.13]],.011,{...o,sides:5});
    for(let u=.8;u<F.L-1;u+=1.9){F.pipe([[u,y(u)+.895,.07],[u+.95,y(u+.95)+.895,.07]],.028,{colour:"ffd28a",kind:"lamp",sides:6});}}
  tubes([-66.3,355.45],[-45,354],3.3+.72,1.65+.98,[.12,.3]);tubes([-66.9,358.2],[-85.4,375.1],3.9,3.9,[.3,.55,.8]);
  // Small black lamps in rows under the deck, on thin conduits; a bench of dark timber by the first column; lamps in the groove of the low wall; a bin (2022-10-26).
  {const c=[-97.5,358],u=[.78,-.62],v=[.62,.78];for(let j=-3;j<=3;j++){const P=k=>[c[0]+u[0]*k+v[0]*j*3.1,c[1]+u[1]*k+v[1]*j*3.1],ok=([x,z])=>within([[-117.5,351],[-107,352],[-100,350],[-95,349],[-90,347.5],[-81,344.5],[-80,356],[-70,357.4],[-86,373],[-98,374.6],[-117.5,371]],[x,z]);
      for(let k=-19;k<19;k+=2.05){const p=P(k),q=P(k+2.05);if(!ok(p))continue;if(ok(q))stem([[p[0],3.03,p[1]],[q[0],3.03,q[1]]],.018,"3a342e",{sides:4});const F=facing(p,[.4,1],.2),o={colour:"1c1a18",kind:"metal",small:true};F.box(.02,.18,2.88,2.98,-.05,.1,{...o,skip:""});F.pipe([[.1,2.98,0],[.1,3.08,0]],.012,{...o,sides:4});if((j*7+Math.round(k))%3)F.plane(.05,.15,2.9,2.96,.104,{colour:"ffd9a0",kind:"lamp",small:true});}}
    for(const [p,q] of [[[-79.8,343.05],[-90.6,346.7]],[[-91.6,344.35],[-80.6,340.65]]]){const F=wall(p,q);for(const t of [.2,.62])F.box(F.L*t,F.L*t+.9,.66,.71,-.02,.02,{colour:"ffc46a",kind:"lamp",skip:"",small:true});}
    {const F=facing([-85,372.6],[.6,1],3.4),o={colour:"2b221c",kind:"bark",dirt:.3};for(const w of [-.2,.02,.24])F.box(0,3.4,.4,.47,w-.09,w+.1,{...o,skip:""});for(const x of [.25,3])F.box(x,x+.12,0,.4,-.25,.3,{...o,skip:"u"});}
    facing([-99.4,344.9],[.9,.4],.4).box(0,.4,0,.95,-.2,.2,{colour:"191919",kind:"metal",dirt:.2,skip:"u"});}
  // Two white marbles in the garden (2021-04-28). Who made them was not found.
  {const o={colour:"dcd8cd",kind:"plaster",dirt:.25,sides:14,cap:true},F=facing([-64.6,363.8],[.2,1]);F.pipe([[.5,.5,0],[.44,1.5,0],[.4,2.5,0]],[.42,.3],o);F.pipe([[.4,2.4,0],[.38,2.86,0]],[.3,.12],o);F.pipe([[-.1,1.15,.35],[1.5,.75,.1]],.3,o);const E=facing([-49.4,362.8],[0,1],1);E.box(.1,.9,.5,2.5,-.22,.22,{colour:"dcd8cd",kind:"plaster",dirt:.25,skip:""});E.pipe([[.9,1.9,0],[1.3,2.6,0]],[.24,.1],o);}

  // ==== Before the Museum of Art: grass in squares, boxes of concrete, arched benches, white pebbles, lamps with a slanting disc (2020-01-15, 2021-04-28). ====
  // Ground cover of small leaves, green and dry in patches, with an edge that wanders; loose white stones round the palms and along the benches.
  // Single leaves stand up along the edge of the grass and in it; single stones lie about the gravel (the grass and the gravel themselves are in tsim-sha-tsui.js).
  const LAWN=["4c5a2a","5a672f","6b7238","435024"],green=ring=>{along([...ring,ring[0]],(p,q)=>{for(let i=Math.round(far(p,q)*26);i--;){const [x,z]=between(p,q,rand()),a=turnBy(x,.4),b=turnBy(z,.4);leaf(a,rise(a,b)+.06,b,rand()*6.3,.4+.7*rand(),.05+.05*rand(),.04,pick(LAWN),{droop:.2,one:true});}});};
  const stones=(ring,n)=>{const e=[...ring,ring[0]];for(let i=n;i--;){const k=Math.floor(rand()*ring.length),[x,z]=between(e[k],e[k+1],rand()),r=.014+.016*rand(),a=turnBy(x,.45),b=turnBy(z,.45),h=rise(a,b)+.08;street.tilt([[a-r,b],[a,b-r],[a+r,b],[a,b+r]].map(([p,q],j)=>at(p,h+(j%2)*.012,q)),{colour:pick(["d2cec4","c0bbb0","a9a59b","dedad0"]),kind:"plaster",dirt:.1,small:true});}};
  for(const r of [[[-69.6,372.2],[-60.6,371.5],[-60.4,376.5],[-69.2,377.1]],[[-54,371.2],[-44.8,370.5],[-44.5,375.4],[-54,376.1]],[[-27,374.2],[-18,373.6],[-17.7,377.6],[-26.7,378.2]],[[-12,371.6],[-2,370.8],[-1.7,374.6],[-11.7,375.4]]])green(r);
  lay([[-60.6,371.5],[-54,371.1],[-54,376.1],[-60.4,376.5]],.054,{colour:"77766f",kind:"pebble",dirt:.3});stones([[-69.2,377.1],[-56,376.2],[-44.5,375.4],[-44.4,376.7],[-56,377.6],[-69.1,378.4]],420);
  for(const [x,z] of PALMS)stones(round(x,z,.6,.6,9),60);
  // Covers in the ground: a gully by the kerb of the drive (2022-05-04), one in the gravel (2020-01-15), by the pool a red and a grey one (2023-01-11), two bands
  // framed in steel and a panel in a frame (2022-10-26).
  const cover=(ring,c,{fill=true,rim=.03}={})=>{if(fill)lay(ring,.06,{colour:c,kind:"grille",dirt:.4},[1,1]);along([...ring,ring[0]],(p,q)=>strip(p,q,-rim/2,rim/2,.066,{colour:fill?"4a4744":"b5b3ac",kind:"metal",dirt:.3}));},box_=(x,z,w,d,a=0)=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([i,j])=>[x+i*w/2*Math.cos(a)-j*d/2*Math.sin(a),z+i*w/2*Math.sin(a)+j*d/2*Math.cos(a)]);
  cover(box_(-111.6,331.95,.62,.4,-.05),"5b5a57");cover(box_(-57.4,376.9,.6,.6,-.07),"6a6862");cover(box_(11.4,318.9,.5,.42,.1),"7c4743");cover(box_(11.9,318.1,.6,.5,.1),"62605c");
  for(const ring of [[[13.7,370.73],[13.05,370.3],[13.45,369.75],[14.1,370.2]],[[12.75,368.6],[13.38,368.45],[13.73,369.19],[13.05,369.4]],box_(15,366.4,1.0,.8,.35)])cover(ring,"",{fill:false,rim:.025});
  const crate=(x,z,w,d,h)=>{const F=facing([x,z],[.07,1],w),y=rise(x,z);F.box(0,w,y+.08,y+h,-d/2,d/2,{colour:pick(["98968f","a09d95","8f8d87"]),kind:"plaster",dirt:.35,skip:"ut"});for(const e of [.12,w-.42])F.box(e,e+.3,y,y+.08,-d/2+.05,d/2-.05,{colour:"6d6b66",kind:"plaster",small:true,skip:"ut"});flat([[x-w/2,z-d/2],[x+w/2,z-d/2],[x+w/2,z+d/2],[x-w/2,z+d/2]],y+h-.05,{colour:"55632f",kind:"pebble",dirt:.2});F.leaves(.08,w-.08,y+h-.04,0,{high:.16,wide:d*.8,n:Math.round(w*d*16)});};
  for(const [x,z,w,d,h] of [[-59.5,375.7,1.8,1.2,.45],[-59.5,374.4,1.6,1.1,.72],[-57,373.2,1.8,1.2,.45],[-57,371.95,1.6,1.1,.72],[-37.2,375.4,2.2,1.2,.45],[-35,375.2,1.3,1.3,.72],[-30.4,375.6,1.5,1.5,.5],[-15.6,376.8,2.2,1.2,.45],[-14.4,372.4,1.3,1.3,.72]])crate(x,z,w,d,h);
  const arch=(x,z)=>{const F=facing([x,z],[.07,1],1.5),y=rise(x,z),o={colour:"9d9b94",kind:"plaster",dirt:.3,skip:""};F.box(.1,1.4,y+.4,y+.5,-.3,.3,o);F.box(.04,.14,y,y+.46,-.3,.3,o);F.box(1.36,1.46,y,y+.46,-.3,.3,o);};
  for(const [x,z] of [[-62.6,378.3],[-59.6,378.1],[-55.7,377.7],[-52.8,377.4],[-50.7,377.3],[-48.5,377.1],[-24.6,379.4],[-20.8,379.2]])arch(x,z);
  for(const [x,z] of [[-72.6,378.2],[-56.4,376.9],[-43.4,376.8],[-22.8,378.8],[-6.8,376]]){const F=facing([x,z],[.6,1]),y=rise(x,z),o={colour:STEEL,kind:"metal"};F.pipe([[.5,y,0],[.5,y+.1,0]],.32,{...o,sides:14,cap:true});F.pipe([[.5,y,0],[.5,y+4.15,0]],.09,{...o,sides:10});F.pipe([[.5,y+4.15,0],[.5,y+5.1,0]],.055,{colour:"fff1d6",kind:"lamp",sides:6});F.pipe([[.5,y+5.1,0],[.5+.02,y+5.14,.015]],[.5,.5],{colour:"dcdcd6",kind:"paint",sides:18,cap:true});F.box(.3,.7,y+3.9,y+4.3,-.16,.16,{colour:"4c4d4c",kind:"metal",small:true,skip:""});}
  {const F=facing([-55.5,376.9],[.4,1]),y=rise(-55.5,376.9),o={colour:"b3242b",kind:"paint",sides:10};F.pipe([[.5,y,0],[.5,y+.62,0]],.1,o);F.pipe([[.5,y+.6,0],[.5,y+.74,0]],[.13,.05],{...o,cap:true});F.pipe([[.3,y+.48,0],[.7,y+.48,0]],.065,{...o,cap:true});}

  // ==== East of the pool (2023-01-11): two boxes of dark upright boards, a planter of timber slats full of broad yellow-green leaves, a tree with a thick dark trunk. ====
  const boards=(ring,y0,y1,tones,w=.13)=>right(ring).forEach((p,i,l)=>{const q=l[(i+1)%l.length],F=wall(q,p),n=Math.round(F.L/w);F.plane(0,F.L,y0,y1,0,{colour:"241b17",dirt:.2});for(let k=0;k<n;k++)F.box(F.L*(k+.08)/n,F.L*(k+.92)/n,y0,y1,0,.03,{colour:pick(tones),kind:"bark",dirt:.1,small:true,skip:"bu"});});
  for(const ring of [box_(16.1,328.8,2.7,2.6,.05),box_(13.1,343.9,2.4,1.5,.1)]){const y=rise(...ring[0]);boards(ring,y,y+2,["4a332a","55392d","412c25"]);flat(ring,y+1.96,{colour:"3a2a23",kind:"paint"});}
  {const ring=[[14.65,331.4],[17,330.6],[17.5,333.9],[14.9,334.9]],y=rise(16,332.6);boards(ring,y,y+.52,["7d6c58","8a7963","6f5f4d"],.1);flat(ring,y+.46,{colour:"4a4234",kind:"pebble"});inside(ring,.75,y+.46,(x,z,v)=>{for(let i=0;i<22;i++)leaf(turnBy(x,.3),v+.1*rand(),turnBy(z,.3),i*2.4,1.35-.05*i,.75+.3*rand(),.16,pick(["b0b24e","8f9c3f","c4c069","6f8438"]),{droop:.6});});
    const old=window.HK_STREET_OLD(41),X=17.9,Z=335.6,{limbs}=old.grow([[0,0,9.6,4.5,.27,0]],{place:(a,b)=>[X+a,Z+b],foot:()=>y,low:2.5,level:.8}),tone=["6e7038","82803f","5b6130","8f8a4a"];old.draw(O,([a,e,b])=>own([X+a,e,Z+b]),0,"3a322b");
    for(const {p} of limbs.filter(l=>l.tree===0))for(let k=1;k<p.length;k++)if(p[k][1]>y+3)for(let i=0;i<(k===p.length-1?95:52);i++){const g=p[k-1].map((v,j)=>v+(p[k][j]-v)*rand()),t=rand()*6.3;leaf(X+g[0]+Math.cos(t)*.9*rand(),g[1]+(rand()-.35)*.7,Z+g[2]+Math.sin(t)*.9*rand(),t,-.2+.5*rand(),(i%8?.38:.75)+.18*rand(),i%8?.11:.24,pick(tone),{droop:.5,near:i%8>0});}}
}};
})();
