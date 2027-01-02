// Concordia Plaza, near: slots and ledges of the stone, replaced and open panes, the gilt entrance hall, the bus station
// under the podium, the library's two doors, lamps, and the night. What each part follows is said where it is built;
// plans of the two halls behind their fronts are inferred from what photographs show through the openings.
window.ConcordiaPlazaClose=k=>{
  const {T,hk,root,M,std,clad,face,flat,rect,box,crate,frameOf,pierced,group,S,W,N,s,at2,plan,between,RING,skins,bays,ROW,FOOT,TALL,U1,podium,tower,gilt,BLOCK,DOOR}=k;
  const inner=group("halls"),night=group("night"),detail="viewer",rnd=hk.rng(1994),both={side:T.DoubleSide},lights=[];
  const glow=(color,day,dark,more={})=>{const m=std(color,.6,0,{emissive:color,emissiveIntensity:day,...both,...more});lights.push([m,day,dark]);return m;};
  const C={
    seam2:std("#77746c",.8),slot:std("#8d9294",.6),frame:std("#a4a8a9",.5,.1),
    marble:clad.tile(std("#a5977c",.25,0,both),{color:"#a5977c",grout:"#7d725e",size:[900,900],joint:3,vary:.06,gloss:.5}),
    cream:glow("#d8c28e",.22,.5),ceil:glow("#eadfbf",.25,.55),cove:glow("#ffe2a0",.9,1.7),mural:glow("#d2b978",.24,.5),
    skirt:glow("#c9c3ae",.15,.35),step:std("#7d8a80",.6,.1),tread:std("#4c4c4b",.5,.5),rail:std("#23211f",.5),steel:std("#b9bbb8",.35,.25),balus:std("#b8c9c2",.1,0,{transparent:true,opacity:.28,depthWrite:false,...both}),
    vase:std("#cfc7b0",.35,.1),leaf:std("#41603a",.8),bloom:std("#b56a86",.8),
    tile:clad.tile(std("#c2a468",.5,0,{...both,emissive:"#5c4826",emissiveIntensity:.22}),{color:"#c2a468",grout:"#8f7a50",size:[45,145],joint:5,vary:.12,gloss:.3}),dado:std("#1f1e20",.3,.05,both),
    yellow:glow("#c29024",.13,.5),seam:glow("#8c6716",.1,.15),grille:std("#b9b6ab",.6,.2),
    concrete:std("#77726a",.95,0,{...both,emissive:"#2c281f",emissiveIntensity:.5}),lane:std("#c9c4ae",.9),kerb:std("#807b72",.95),red:std("#7c2f2a",.5,.2),lamp:glow("#fff1d0",1,1.9),shell:std("#8a8a84",.5,.3),
    granite:clad.tile(std("#b9b5aa",.8),{color:"#b9b5aa",grout:"#8d897f",size:[900,450],joint:4,vary:.1,gloss:.05}),tactile:std("#d1a83c",.85),
    paper:std("#e6e4dc",.9),board:std("#9a9a95",.4,.4),blue:std("#1f62a6",.5),pinkish:std("#dcb4c4",.8),white:std("#dedfdb",.5)};
  const own=(name,geo,m,list,g=inner)=>{const I=new T.InstancedMesh(geo,m,list.length),o=new T.Object3D();I.name=name;list.forEach(([x,y,z,ry=0,sx=1,sy=sx,sz=sx],i)=>{o.position.set(x,y,z);o.rotation.set(0,ry,0);o.scale.set(sx,sy,sz);o.updateMatrix();I.setMatrixAt(i,o.matrix);});I.castShadow=true;g.add(I);return I;};

  // ---- tower: panes that were replaced by plain grey glass, and top-hung windows standing open, each where the photograph of
  // May 2022 has it (x, height), found with its solved camera
  const pane=(x,y)=>{for(const q of skins.south)if(x<Math.max(q.a[0],q.b[0])&&x>Math.min(q.a[0],q.b[0])){const F=frameOf(q.a,q.b),n=Math.max(1,Math.round(F.L/1.21)),w=F.L/n,i=Math.floor(Math.abs(x-q.a[0])/w),j=Math.floor((y-FOOT)/ROW);return {F,u:i*w,w,y:FOOT+j*ROW};}};
  for(const [x,y] of [[3.35,68.9],[3.43,62],[.82,56.8],[-.6,53.4],[3.49,53.3],[3.5,51.6],[8.66,48.4],[7.41,46.6],[-11.04,60.3],[-10.83,46.6],[-6.97,44.9]]){const p=pane(x,y);if(p)rect(tower,M.grey,p.F,p.u+.04,p.u+p.w-.04,p.y+.04,p.y+ROW-.04,.05);}
  for(const [x,y] of [[-10.01,74.1],[-9.82,63.7],[.66,74.2],[2.03,74.1],[6.01,63.1],[1.04,33.6],[2.33,33.3]]){const p=pane(x,y);if(!p)continue;const f=p.F.at,a=p.u+.05,b=p.u+p.w-.05,t=p.y+ROW-.06,d=p.y+.1,N3=[p.F.n[0],.2,p.F.n[1]];
    rect(tower,M.dark,p.F,a,b,p.y+.03,t,.04);face(tower,M.pink,[f(a,d,.42),f(b,d,.42),f(b,t,.05),f(a,t,.05)],[[0,0],[1.2,0],[1.2,ROW],[0,ROW]],N3);for(const u of [a,b])face(tower,M.dark,[f(u,d,.42),f(u,t,.05),f(u,t,.03),f(u,d,.38)]);}
  {const a=[-4.3,24.9],b=[-2.8,26.3],F=frameOf(b,a);for(const j of [34,27,21,18,15,26])rect(tower,M.grey,F,.06,F.L/2-.06,FOOT+j*ROW+.04,FOOT+(j+1)*ROW-.04,.05);}

  // ---- stone: upright slots of pale metal in every second metre of the tall courses above the openings (flat picture of May 2022)
  const LAD=[-35.45,-31.95,-28.35,-21.3,-17.8,-14.2,-6.9,-2,2.65].map(s);
  for(let u=56.3-2.24*25;u<S.L-1;u+=2.24)for(const c of [10.5,12,13.5,15]){const a=c+.38,b=c+1.5;
    if(u<.6||(c>14&&u<TALL+.5)||(u>s(3.1)&&u<s(4.5))||(c<11&&LAD.some(v=>Math.abs(v-u)<.55)))continue;
    rect(podium,C.slot,S,u-.05,u+.03,a+.02,b-.05,.008);rect(podium,M.dark,S,u-.05,u+.055,b-.05,b,.009);for(const e of [-.07,.035])box(podium,C.frame,S,u+e,u+e+.022,a,b,0,.03);box(podium,C.frame,S,u-.07,u+.057,a,a+.02,0,.03);}
  // white runs down the stone: under the name, the slots, the beam and the belts (May 2022)
  {const art=hk.canvas(256,256,c=>{c.clearRect(0,0,256,256);for(let i=0;i<46;i++){const x=rnd()*256,y=rnd()*60,h=40+rnd()*150,w=1+rnd()*5,g=c.createLinearGradient(0,y,0,y+h);g.addColorStop(0,`rgba(205,210,212,${.1+rnd()*.3})`);g.addColorStop(1,"rgba(205,210,212,0)");c.fillStyle=g;c.fillRect(x,y,w,h);}}),run=new T.MeshStandardMaterial({map:art,transparent:true,opacity:.5,roughness:.7,depthWrite:false});
    for(const [F,u0,u1,y0,y1] of [[S,56,65,12.3,13.9],[S,67,74,12.2,13.9],[S,44.5,54,12.4,14.5],[S,3,30,11.6,14.4],[S,30,43,11.6,14.4],[S,37,74.5,15.6,16.9],[W,1,21,11.8,14],[W,1,21,15.5,19.6],[N,1,22,11.8,14],[N,1,22,15.5,19.6],[W,3,21,4.9,6.05],[S,44,48.6,2.3,6]])for(let u=u0;u<u1;u+=3.2){const b=Math.min(u1,u+3.2),t=rnd();face(podium,run,[F.at(u,y0,.018),F.at(b,y0,.018),F.at(b,y1,.018),F.at(u,y1,.018)],[[t,0],[t+(b-u)/3.2,0],[t+(b-u)/3.2,1],[t,1]],[F.n[0],0,F.n[1]]);}}
  // vents of the library corner: pale slats in a frame; gilt frames with flood lamps under the two hanging fins
  {const B=k.B;for(const [y0,y1] of [[16.1,17.3],[12.9,14.05]]){for(const u of [.48,2.28])box(podium,C.grille,B,u,u+.05,y0,y1,-.1,.03);for(const y of [y0,y1-.05])box(podium,C.grille,B,.48,2.33,y,y+.05,-.1,.03);for(let y=y0+.1;y<y1-.05;y+=.1)box(podium,C.grille,B,.52,2.29,y,y+.035,-.1,-.01);}
    for(const [a,t,b] of [[[-40.1,-8.5],[-41.7,-7.1],[-40.1,-5.6]],[[-17.4,-28.2],[-18.8,-29.6],[-20.3,-28.2]]]){const P=[[a,13.7],[b,13.7],[t,15.5]],L=[];for(const [p,q] of [[0,1],[1,2],[2,0]])for(const d of [0,-.5])k.beam(gilt,M.gold,[P[p][0][0],P[p][1]+d,P[p][0][1]],[P[q][0][0],P[q][1]+d,P[q][0][1]],.1,.1);
      for(const [p,y] of P)k.beam(gilt,M.gold,[p[0]-.001,y-.5,p[1]],[p[0]+.001,y,p[1]],.1,.1);for(const f of [.1,.4,.7,.95])for(const c of [a,b])L.push([c[0]+(t[0]-c[0])*f,13.55+1.8*f,c[1]+(t[1]-c[1])*f]);own("fin lamps",new T.BoxGeometry(.28,.24,.28),C.rail,L,podium);}}
  // stepped blocks low on the ladders beside the corner windows
  for(const [F,us,y] of [[S,LAD.slice(0,3),4.45],[W,[11.1,15.3,19.5],5.75],[N,[21,16.8,12.5],5.55]])for(const u of us)for(let i=0;i<4;i++)box(gilt,M.gold,F,u-.3+i*.022,u+.3-i*.022,y+.55-i*.15,y+.68-i*.15,.02,.42-i*.05);

  // ---- entrance hall (May and November 2022): pale floor, two moving stairs up to the left, a stone stair behind the doors,
  // a gilt wall, ring lights in the ceiling, tall vases by the second door
  {const E=[54.95,-20],R_=[U1,-20],UP=5.6,body=[...RING,[68.7,-4.5],[U1,-4.5],R_,E];
    const room=plan([...RING.slice(0,5),[BLOCK,-3.84],[BLOCK,DOOR],[U1,DOOR],R_,E]);flat(inner,C.marble,room,.1);flat(inner,C.ceil,plan(body),9.62,-1);
    flat(inner,C.ceil,plan([[BLOCK+.1,DOOR-.3],[U1,DOOR-.3],[U1,-4.6],[68.6,-4.6],...RING.slice(4,6).reverse(),[BLOCK+.1,-3.9]]),6.3,-1);
    for(const [p,q,y0] of [[RING[0],E,0],[E,R_,0],[R_,[U1,DOOR],0]])rect(inner,p===E?C.mural:C.cream,between(p,q),0,Math.hypot(p[0]-q[0],p[1]-q[1]),y0,9.62,-.12);
    // the gilt wall behind the doors: photographs show its colour and unrest, not its picture, so this is a plain beaten surface
    {const art=hk.canvas(512,512,c=>{c.fillStyle="#b8892c";c.fillRect(0,0,512,512);for(let i=0;i<420;i++){const x=rnd()*512,y=rnd()*512,a=18+rnd()*60,g=c.createRadialGradient(x,y,0,x,y,a),v=rnd();g.addColorStop(0,v>.5?"rgba(246,214,120,.34)":"rgba(104,68,16,.3)");g.addColorStop(1,"rgba(160,110,30,0)");c.fillStyle=g;c.fillRect(x-a,y-a,2*a,2*a);}}),m=std("#fff",.4,.15,{map:art,emissive:"#fff",emissiveMap:art,emissiveIntensity:.3,...both});lights.push([m,.3,.75]);
      const F=between([69.4,-15.6],[U1,-15.6]);face(inner,m,[F.at(0,UP+.1,-4),F.at(F.L,UP+.1,-4),F.at(F.L,9.5,-4),F.at(0,9.5,-4)],[[0,0],[1,0],[1,1],[0,1]]);const G=between([58.2,-17.5],[69.3,-17.5]);face(inner,m,[G.at(0,.1,0),G.at(G.L,.1,0),G.at(G.L,UP-.4,0),G.at(0,UP-.4,0)],[[0,0],[1,0],[1,.6],[0,.6]]);}
    // linings of the piers, seen from inside
    RING.slice(1).forEach((q,i)=>{const n=p=>{const d=[p[0]-65,p[1]+14],l=Math.hypot(...d);return [65+d[0]/l*9.82,-14+d[1]/l*9.82];},F=between(n(RING[i]),n(q)),L=F.L,low=i<4;pierced(inner,C.cream,F,0,L,low?.1:6.3,9.62,[...(low?[[.48,L-.48,.1,2.5,0,null]]:[]),[.48,L-.48,low?3.05:7.35,9.1,0,null]]);});
    for(const r of [3.1,5.4]){const g=new T.RingGeometry(r,r+.35,48);g.rotateX(Math.PI/2);const m=new T.Mesh(g,C.cove);m.position.set(...S.at(64,9.58,-13.2));inner.add(m);}
    // upper floor, its edge and glass
    flat(inner,C.marble,plan([[54.95,-12.4],[58,-12.4],[58,-15.9],[U1,-15.9],R_,E]),UP);flat(inner,C.ceil,plan([[54.95,-12.4],[58,-12.4],[58,-15.9],[U1,-15.9],R_,E]),UP-.35,-1);
    for(const [p,q] of [[[54.95,-12.4],[58,-12.4]],[[58.05,-15.9],[69.4,-15.9]]]){const F=between(p,q);rect(inner,C.skirt,F,0,F.L,UP-.35,UP,0);rect(inner,C.balus,F,0,F.L,UP,UP+1,0);box(inner,C.rail,F,0,F.L,UP+1,UP+1.06,-.04,.04);}
    for(const o of [-13.1,-14.9]){const F=between([58,o],[67.7,o]),f=F.at,L=F.L,w=.55,y=u=>UP*(1-u/L)+.1,H=[F.n[0],0,F.n[1]]; // u 0 is the top
      for(const e of [-w-.16,w+.16]){const q=[f(0,y(0)-.75,e),f(L,y(L)-.1,e),f(L+1,.1,e),f(L+1,.45,e),f(L,y(L)+.35,e),f(0,y(0)+.35,e)];face(inner,C.skirt,q,null,H.map(v=>v*Math.sign(e)));face(inner,C.balus,[f(0,y(0)+.35,e),f(L,y(L)+.35,e),f(L,y(L)+1,e),f(0,y(0)+1,e)]);face(inner,C.balus,[f(L,.45,e),f(L+1,.45,e),f(L+1,1.05,e),f(L,y(L)+1,e)]);
        face(inner,C.rail,[f(0,y(0)+1,e-.05),f(0,y(0)+1,e+.05),f(L,y(L)+1,e+.05),f(L,y(L)+1,e-.05)],null,[0,1,0]);face(inner,C.rail,[f(0,y(0)+1,e),f(L,y(L)+1,e),f(L,y(L)+1.07,e),f(0,y(0)+1.07,e)]);}
      face(inner,C.skirt,[f(0,y(0)-.75,-w-.16),f(L,y(L)-.1,-w-.16),f(L,y(L)-.1,w+.16),f(0,y(0)-.75,w+.16)],null,[0,-1,0]);
      for(let i=0;i<28;i++){const a=L*i/28,b=L*(i+1)/28,h=y(b);face(inner,C.tread,[f(a,h,-w),f(b,h,-w),f(b,h,w),f(a,h,w)],null,[0,1,0]);face(inner,C.tread,[f(a,h,-w),f(a,h,w),f(a,h+UP/28,w),f(a,h+UP/28,-w)],null,[F.d[0],0,F.d[1]]);}}
    {const F=between([69.6,-5.8],[73.6,-5.8]),f=F.at,n=34,g=.297,h=(UP-.1)/n; // the stair climbs away from the doors
      for(let i=0;i<n;i++){rect(inner,C.skirt,F,0,F.L,.1+h*i,.1+h*(i+1),-g*i);face(inner,C.step,[f(0,.1+h*(i+1),-g*i),f(F.L,.1+h*(i+1),-g*i),f(F.L,.1+h*(i+1),-g*(i+1)),f(0,.1+h*(i+1),-g*(i+1))],null,[0,1,0]);}
      for(const u of [0,F.L]){face(inner,C.skirt,[f(u,.1,0),f(u,.1,-g*n),f(u,UP,-g*n)]);}
      for(const u of [.05,F.L/2,F.L-.05]){const a=f(u,1.05,.1),b=f(u,UP+1,-g*n);face(inner,C.steel,[a,b,[b[0],b[1]+.05,b[2]],[a[0],a[1]+.05,a[2]]]);face(inner,C.steel,[f(u-.03,1.1,.1),f(u+.03,1.1,.1),f(u+.03,UP+1.05,-g*n),f(u-.03,UP+1.05,-g*n)],null,[0,1,0]);for(let i=0;i<=n;i+=6)box(inner,C.steel,F,u-.02,u+.02,.1+h*i,1.05+h*i,-g*i-.02,-g*i+.02);}}
    const profile=[[0,0],[.17,0],[.15,.1],[.3,.9],[.33,1.25],[.2,1.6],[.24,1.66]].map(p=>new T.Vector2(...p)),spots=[[57.9,-8.2],[58.9,-7.5],[61.2,-6.2]];
    own("vases",new T.LatheGeometry(profile,20),C.vase,spots.map(([u,o])=>[...S.at(u,.1,o)]));const ball=new T.IcosahedronGeometry(.12,0),lf=[],fl=[];for(const [u,o] of spots)for(let i=0;i<26;i++){const a=rnd()*6.28,r=rnd()*.4,p=S.at(u+r*Math.cos(a),1.85+rnd()*.5*(1-r),o+r*Math.sin(a));(i%3?lf:fl).push([...p,a,.6+rnd()*.6]);}own("leaves",ball,C.leaf,lf);own("flowers",ball,C.bloom,fl);
    // door pulls: gilt half hoops
    const hoop=new T.TorusGeometry(.17,.022,6,14,Math.PI),pulls=[];const pull=(F,c)=>{for(const e of [-1,1]){const p=F.at(c+e*.1,1.15,-.12);pulls.push([p,Math.atan2(F.n[0],F.n[1]),e]);}};
    RING.slice(1,5).forEach((q,i)=>{const F=between(RING[i],q);if(i)pull(F,F.L/2);});const G=between([BLOCK,DOOR],[U1,DOOR]);for(const c of [67.2,72.4])pull(G,c-BLOCK);
    // the middle pair stands open, folded back into the hall
    for(const u of [68.98,70.72]){const a=S.at(u,0,DOOR-.25),b=S.at(u,0,DOOR-1.13),F=frameOf([a[0],a[2]],[b[0],b[2]]);rect(gilt,M.clear,F,.05,F.L-.05,.1,2.44,0);for(const [x,X,y,Y] of [[0,.08,.07,2.47],[F.L-.08,F.L,.07,2.47],[0,F.L,.07,.17],[0,F.L,2.37,2.47],[0,F.L,1.1,1.2]])box(gilt,M.gold,F,x,X,y,Y,-.025,.025);}
    for(const [p,a,e] of pulls){const m=new T.Mesh(hoop,M.letter);m.position.set(...p);m.rotation.order="YXZ";m.rotation.set(0,a,-e*Math.PI/2);inner.add(m);}}
  // lights in the black ceilings of the porch and canopy, and the three flood lamps that stand on the canopy
  {const d=new T.CylinderGeometry(.11,.11,.03,14),L=[];for(const o of [-2.2,-5,-7.8])for(let u=55;u<74;u+=2.9)if(Math.hypot(u-65,o+14)>10.6)L.push([...S.at(u,9.93,o)]);for(const u of [66,68,70,72,74])L.push([...S.at(u,6.69,.3)]);own("downlights",d,C.lamp,L);
    for(const u of [67,69.6,72.2]){const F=between([u-.25,1.6],[u+.25,1.6]);box(podium,C.white,F,0,.5,7.3,7.52,-.45,.05);box(podium,C.rail,F,.2,.3,7.25,7.3,-.3,-.1);}}

  // ---- bus station (photographs of 2007, 2020 and January 2023): yellow air ducts with raised seams under a dark slab, one column boxed in
  // yellow sheet over a grille, walls of small upright yellowish tiles on a black foot, bell lamps, red rails on islands
  // at dusk the lamps fill the whole station with yellow light (2022-11)
  M.floor.emissive.set("#8a7448");M.floor.emissiveIntensity=0;lights.push([C.tile,.22,1.1],[C.concrete,.5,1.8],[M.floor,0,.8]);
  {const wallIn=(a,b)=>{const F=frameOf(a,b);rect(inner,C.tile,F,0,F.L,1,6.05);rect(inner,C.dado,F,0,F.L,.06,1,.01);box(inner,C.red,F,0,F.L,1,1.05,0,.05);};
    for(const [a,b] of [[[-26.05,-12],[-26.05,19]],[[-19.7,22.1],[-19.7,8]],[[-19.3,8],[-19.3,22.2]],[[-19.7,8],[-19.3,8]],[[8,-11.9],[-26,-11.9]],[[31,31.4],[31,-12]],[[-14,5],[1,5]],[[1,5],[1,-9]],[[1,-9],[-14,-9]],[[-14,-9],[-14,5]]])wallIn(a,b);
    const back=between([54.9,-20.15],[U1,-20.15]);rect(inner,C.tile,back,0,back.L,.06,6.05,-.02);const side=between([54.9,-12.3],[54.9,-20.15]);rect(inner,C.tile,side,0,side.L,.06,6.05,.02);
    for(const [x,z] of [[-19.5,7.4],[-19.5,-3],[-7,12],[7,12],[7,-4],[19,-4],[19,12],[7,24]])crate(podium,M.jet,x-.5,x+.5,0,6.12,z-.5,z+.5);
    const duct=(x0,x1,z0,z1,y0,y1)=>{crate(inner,C.yellow,x0,x1,y0,y1,z0,z1);const along=x1-x0>z1-z0,e=.035;for(let t=(along?x0:z0)+.6;t<(along?x1:z1)-.1;t+=1.2)along?crate(inner,C.seam,t,t+.05,y0-e,y1,z0-e,z1+e):crate(inner,C.seam,x0-e,x1+e,y0-e,y1,t,t+.05);};
    duct(-5.1,-2.9,-8,29,4.75,5.85);duct(-13.5,-5.1,22.4,24,4.75,5.85);duct(-25,-5.1,14.8,16.1,4.9,5.8);duct(-25,-5.1,6.4,7.7,5,5.8);duct(-2.9,30,8,9.6,4.9,5.8);duct(2.6,4.2,-11,8,5,5.8);duct(-2.9,13,20.5,22.3,4.8,5.8);duct(14,15.2,-11,8,5.1,5.8);duct(23,24.6,-11,8,4.95,5.8);duct(-1.6,1.2,9.7,26,5.15,5.84);duct(-8.2,-6.4,8,14.6,5.1,5.83);duct(-12.2,-10.6,8,14.6,5.25,5.83);duct(-17,-15.4,8,14.6,5.1,5.83);duct(6,8.4,9.8,20.3,5.1,5.83);
    crate(inner,C.yellow,-5,-3,1.97,4.8,25,27);for(const y of [2.6,3.2,3.8,4.4])crate(inner,C.seam,-5.03,-2.97,y,y+.04,24.97,27.03);crate(inner,C.grille,-4.98,-3.02,.5,2.01,25.02,26.98);for(let y=.6;y<1.95;y+=.12)crate(inner,C.concrete,-5.02,-2.98,y,y+.035,24.98,27.02);
    for(let z=-9;z<28;z+=5.2)crate(inner,C.concrete,Math.max(-26,(z-11.2)/.6354-36.4),z>21?12:31,5.86,6.04,z,z+.5);
    // islands between the lanes, with red rails and stop posts; the plates on the posts are left blank
    for(const x of [-16.5,13,22])for(const [z0,z1] of x<0?[[-8,16]]:x>20?[[-10,20]]:[[-10,22]]){crate(inner,C.kerb,x-.9,x+.9,.06,.2,z0,z1);for(const y of [.72,1.15])crate(inner,C.red,x+.6,x+.65,y,y+.05,z0+1,z1-1);for(let z=z0+1;z<=z1-1;z+=2)crate(inner,C.red,x+.6,x+.65,.2,1.18,z,z+.05);
      for(const z of [z0+2,(z0+z1)/2]){crate(inner,C.red,x-.5,x-.44,.2,2.6,z,z+.06);const m=new T.Mesh(new T.CylinderGeometry(.27,.27,.04,20),C.red);m.rotation.z=Math.PI/2;m.position.set(x-.47,2.75,z+.03);inner.add(m);const q=new T.Mesh(new T.PlaneGeometry(.34,.24),C.paper);q.position.set(x-.445,2.76,z+.03);q.rotation.y=Math.PI/2;inner.add(q);}}
    for(const x of [-21,-10.5,9.5,17.5,26])for(let z=-8;z<18;z+=3)crate(inner,C.lane,x,x+.1,.065,.07,z,z+1.5);
    const L=[];for(const x of [-22,-15,-9,4.9,10,17,27])for(const z of [-9.8,1.5,14.5,25])if(x>-22&&!(x>-14&&x<1&&z<6)&&z<11.2+(x+38.4)*.6354-2&&!(x>12&&z>22))L.push([x,4.55,z]);
    for(let z=-8;z<20;z+=3.5)L.push([-22.8,4.55,z]);
    own("bells",new T.CylinderGeometry(.09,.24,.24,14,1,true),C.shell,L);own("bulbs",new T.SphereGeometry(.2,12,6,0,6.283,1.57,1.57),C.lamp,L.map(([x,y,z])=>[x,y-.1,z,0,1,.6,1]));own("stems",new T.BoxGeometry(.04,1.3,.04),C.shell,L.map(([x,y,z])=>[x,y+.77,z]));
    for(const [a,b] of [[s(-25.75),s(-19.8)],[s(-7.9),s(3.2)]])box(podium,C.kerb,S,a,b,0,.1,-1,0);}

  // the door beside the bus exit (2022-11): a bright little lobby up three steps, steel frame, rails on both sides; its notices are left blank
  {const a=s(-18.3),b=s(-13.9),d=-2.4,lit=glow("#e6ece8",.3,.8);rect(inner,lit,S,a,b,.5,3.4,d);rect(inner,C.tile,frameOf([S.at(a+.06,0,d)[0],S.at(a+.06,0,d)[2]],[S.at(a+.06,0,-1)[0],S.at(a+.06,0,-1)[2]]),0,1.4,0,3.4,0);rect(inner,C.tile,frameOf([S.at(b-.06,0,-1)[0],S.at(b-.06,0,-1)[2]],[S.at(b-.06,0,d)[0],S.at(b-.06,0,d)[2]]),0,1.4,0,3.4,0);
    for(let i=0;i<3;i++)box(inner,C.step,S,a,b,0,.17*(i+1),d,-.5-.32*i);const y=.51,m=(a+b)/2;for(const u of [m-1.1,m-.03,m+1.04])box(inner,C.steel,S,u,u+.06,y,2.75,d+.01,d+.09);for(const h of [2.7,y])box(inner,C.steel,S,m-1.1,m+1.1,h,h+.06,d+.01,d+.09);rect(inner,M.clear,S,m-1.04,m+1.04,y+.06,2.7,d+.04);
    box(inner,C.lamp,S,m-.6,m+.6,3.2,3.28,-1.6,-1.45);for(const u of [m-1.75,m+1.35])rect(inner,C.paper,S,u,u+.3,1.5,1.95,d+.02);for(const u of [m-1.3,m+1.3]){box(inner,C.steel,S,u,u+.045,.9,.95,-.5,.5);for(const o of [-.5,.45])box(inner,C.steel,S,u,u+.045,0,.95,o,o+.045);}}
  // at night the curtains of the first floor show greenish above a dark strip (2022-11)
  {const art=hk.canvas(256,64,c=>{for(let x=0;x<256;x+=4){const v=.75+rnd()*.25;c.fillStyle=`rgb(${166*v|0},${176*v|0},${148*v|0})`;c.fillRect(x,0,4,64);}}),m=new T.MeshBasicMaterial({map:art,color:"#8f9488"});for(const [a,b,y] of bays)if(y>=6)face(night,m,[S.at(s(a),7.4,-.37),S.at(s(b),7.4,-.37),S.at(s(b),10.4,-.37),S.at(s(a),10.4,-.37)],[[0,0],[(b-a)/4,0],[(b-a)/4,1],[0,1]]);}

  // ---- Tsim Sha Tsui Public Library: the words on both streets, the ramp, notice boards, door (October 2020, May 2022). Its emblem is not drawn.
  const letters=window.HK_PROPS.lettering({hk,seed:"concordia"},detail),face2=F=>Math.atan2(F.n[0],F.n[1]),serif='"Times New Roman",Tinos,serif',song='"Songti TC","Noto Serif TC","Source Han Serif TC",serif';
  for(const [F,c,e1,h1,w1,e2,h2,w2] of [[S,(s(-34.57)+s(-32.04))/2,2.73,.16,2.95,3.0,.27,2.85],[W,18.15,4.05,.21,3.95,4.4,.34,3.8]]){const o={colour:"#d6b06a",side:"#8a6a34",depth:.03,off:.02,turn:face2(F)};
    letters({...o,text:"TSIM SHA TSUI PUBLIC LIBRARY",font:serif,weight:700,at:F.at(c,e1,.005),height:h1,spacing:.04});
    [..."尖沙咀公共圖書館"].forEach((t,i)=>letters({...o,text:t,font:song,weight:700,at:F.at(c+(i-3.5)*w2/7.3,e2,.005),height:h2}));}
  letters.finish(podium);
  box(podium,C.white,W,14.7,21.1,4.62,4.72,.02,.42);for(let u=15.3;u<21;u+=1)box(podium,C.rail,W,u,u+.08,4.5,4.64,.2,.34);
  {const a=s(-35.72),b=s(-31.2),f=S.at;rect(podium,M.low,S,a,b,.02,2.41,-2.15);flat(podium,M.soffit,[S.at(a,0,0),S.at(b,0,0),S.at(b,0,-2.15),S.at(a,0,-2.15)].map(p=>[p[0],p[2]]),2.4,-1);
    face(podium,C.granite,[f(a+1.4,.42,.02),f(b,.06,.02),f(b,.06,-2.1),f(a+1.4,.42,-2.1)],null,[0,1,0]);face(podium,C.granite,[f(a,.42,.02),f(a+1.4,.42,.02),f(a+1.4,.42,-2.1),f(a,.42,-2.1)],null,[0,1,0]);face(podium,C.granite,[f(a,.02,.02),f(b,.02,.02),f(b,.06,.02),f(a+1.4,.42,.02),f(a,.42,.02)],null,[S.n[0],0,S.n[1]]);
    face(podium,C.tactile,[f(a+.5,.425,-.6),f(a+1.1,.425,-.6),f(a+1.1,.425,-1.9),f(a+.5,.425,-1.9)],null,[0,1,0]);rect(podium,M.dark,S,a+.05,a+1.25,.42,2.35,-2.1);
    const rail=window.HK_PROPS.railing({hk,seed:"concordia"},detail);for(const o of [-.15,-1.75])rail({path:[f(a+.5,.42,o),f(a+1.4,.42,o),f(b-1.1,.15,o)],height:.95,infill:"none",posts:1.2,fixings:"none",rails:[.5],ends:"down",finish:"steel",colour:"#b9bbb8"});rail.finish(podium);
    rect(podium,C.paper,S,b-1.25,b-.35,1.45,2.05,-2.12);for(const [u,y] of [[.1,1.6],[.42,1.6],[.74,1.6]])rect(podium,C.paper,S,a+1.3+u,a+1.55+u,y,y+.36,-2.12);rect(podium,C.blue,S,a+3,a+3.25,1.5,1.75,-2.12);
    box(podium,C.blue,S,b+.1,b+1.05,.06,1.35,.05,.75);box(podium,C.pinkish,S,b+.28,b+.86,.3,1,.7,.765);for(const u of [a+.9,a+2.6,a+4.3]){const m=new T.Mesh(new T.CylinderGeometry(.08,.08,.03,12),C.lamp);m.position.set(...f(u,2.385,-.8));podium.add(m);}}
  {const A=k.A,D=k.D;box(podium,C.board,A,.38,1.35,1.42,2.51,0,.04);for(const [u,y] of [[1.42,1.75],[1.42,1.3],[1.62,2.1]])rect(podium,C.paper,A,u,u+.24,y,y+.34,.015);
    box(gilt,M.gold,D,.62,1.55,1.35,2.5,0,.1);rect(podium,C.paper,D,.68,1.49,1.41,2.44,.105);}

  // ---- tower roof, read from above on the official model's picture, which has no date: a red fire main round the parapet, silver
  // pipes between the coolers and the plant house, two small coolers, hatches, the crane of the window cleaners
  {const g=k.roof,red=std("#8c3d30",.6),pipe=std("#b4b8ba",.4,.4),teal=std("#5d8f86",.6),Y=k.DECK,P=k.inward(k.TOPRING.map(p=>[...p,0]),1.5);
    P.forEach((a,i)=>{const b=P[(i+1)%P.length],l=Math.hypot(b[0]-a[0],b[1]-a[1]),o=k.TOPRING[i],q=k.TOPRING[(i+1)%P.length];if(l<1.2||(b[0]-a[0])*(q[0]-o[0])+(b[1]-a[1])*(q[1]-o[1])<0)return;k.beam(g,red,[a[0],Y+.35,a[1]],[b[0],Y+.35,b[1]],.12,.12);for(let t=.5;t<l;t+=3){const x=a[0]+(b[0]-a[0])*t/l,z=a[1]+(b[1]-a[1])*t/l;crate(g,pipe,x-.06,x+.06,Y,Y+.3,z-.06,z+.06);}});
    for(const [a,b,y] of [[[-27.4,-8],[-27.4,5],.6],[[-26.8,-8],[-26.8,4.6],.6],[[-27.4,5],[-16,14.6],.6],[[-26.8,4.6],[-15.5,13.8],.6],[[-16,14.6],[4,14.6],.6],[[-15.5,13.8],[3.4,13.8],.9],[[-15,13],[3,13],.6],[[3,13],[3,2],.6],[[3.6,13.8],[3.6,1],.9],[[8.2,11.5],[8.2,-4],.6],[[3.6,11.5],[10,11.5],.6],[[-16,-20],[-4,-20],.6],[[-16,-19.3],[-4,-19.3],.9],[[-5,-12],[4,-3.4],.6],[[-5.4,-11.4],[3.5,-2.8],.9]]){k.beam(g,pipe,[a[0],Y+y,a[1]],[b[0],Y+y,b[1]],.34,.34);const l=Math.hypot(b[0]-a[0],b[1]-a[1]);for(let t=1;t<l;t+=3.5){const x=a[0]+(b[0]-a[0])*t/l,z=a[1]+(b[1]-a[1])*t/l;crate(g,C.seam2,x-.08,x+.08,Y,Y+y,z-.08,z+.08);}}
    for(const [x,z] of [[-5.6,-17.9],[-10.6,12]]){crate(g,M.chiller,x-1.2,x+1.2,Y,Y+2.2,z-1,z+1);for(const e of [-.6,.6])for(const f of [-.5,.5])crate(g,M.fan,x+e-.42,x+e+.42,Y+2.2,Y+2.26,z+f-.38,z+f+.38);}
    for(const [x,z] of [[-16,-11],[-10.5,-11],[-12.6,7.2],[-9,7.2]])crate(g,M.slab,x-1.1,x+1.1,97.2,97.9,z-1,z+1);crate(g,M.slab,-6.3,2,97.2,97.32,-2,10.6);
    crate(g,teal,-25.6,-23,Y,Y+2.4,9.6,11.6);k.beam(g,teal,[-24.3,Y+2.6,10.4],[-34.5,Y+3.1,11.6],.45,.5);crate(g,teal,-34.9,-34.1,Y+2.2,Y+3.4,11.2,12);}

  // ---- podium edge: a low rail along the parapet of the car deck towards the slip road, and lamps under the soffit of the north court
  {const L=[];for(const x of [9,12,15,18,21,24,27])L.push([x,10.15,-10.2]);for(const [x,z] of [[-1.5,-17],[2.5,-17],[-1.5,-23],[2.5,-21]])L.push([x,10.57,z]);own("court lamps",new T.CylinderGeometry(.12,.12,.04,12),C.lamp,L);}

  // ---- night: offices that are still lit, in runs along a storey as on 9 November 2022
  const on=new T.MeshBasicMaterial({color:"#f0dfb8",transparent:true,opacity:.72,depthWrite:false}),dim=new T.MeshBasicMaterial({color:"#b9b49f",transparent:true,opacity:.45,depthWrite:false});
  for(const q of skins.all){if(q.y1-q.y0<8)continue;const F=frameOf(q.a,q.b),n=Math.max(1,Math.round(F.L/1.21)),w=F.L/n;for(let y=Math.ceil((q.y0-FOOT)/ROW/2)*2;FOOT+(y+1)*ROW<q.y1;y+=2){let run=0,m=on;for(let i=0;i<n;i++){if(!run&&rnd()<.11){run=1+Math.floor(rnd()*5);m=rnd()<.55?on:dim;}if(run){run--;rect(night,m,F,i*w+.09,(i+1)*w-.09,FOOT+y*ROW+.15,FOOT+(y+1)*ROW-.12,.03);}}}}
  night.visible=false;

  return ()=>{
    // the polished stone keeps its polish (its white runs are drawn above); belts, decks, slabs and the station age
    const aged=window.HK_PROPS.weather({hk,seed:7});for(const m of [M.chiller,M.plant,M.sheet])aged(m,"concrete",{runs:.25,broad:.25});aged(M.band,"stone",{runs:.45,foot:0,broad:.14});for(const m of [M.deck,M.slab,M.roof])aged(m,"concrete",{broad:.35,runs:.15});
    aged(C.concrete,"concrete",{broad:.3});aged(M.floor,"concrete",{broad:.4,patch:.15});aged(M.soffit,"shade");aged.finish(root);
    root.userData.setPreviewView=v=>{const dark=v==="night";night.visible=dark;hk.strength.value=dark?.13:1;for(const [m,a,b] of lights)m.emissiveIntensity=dark?b:a;M.letter.emissiveIntensity=dark?.9:.35;M.clear.opacity=dark?.1:.5;};root.userData.setPreviewView("orbit");
  };
};
