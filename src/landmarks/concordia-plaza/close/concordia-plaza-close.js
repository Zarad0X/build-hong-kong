// Concordia Plaza, near: slots and ledges of the stone, replaced and open panes, the gilt entrance hall, the bus station
// under the podium, the library's two doors, lamps, and the night. What each part follows is said where it is built;
// plans of the two halls behind their fronts are inferred from what photographs show through the openings.
window.ConcordiaPlazaClose=k=>{
  const {T,hk,root,M,std,clad,face,flat,rect,box,crate,frameOf,pierced,group,S,W,N,s,at2,plan,between,RING,skins,bays,shiny,STONE,E,ex,ROW,FOOT,TALL,U1,podium,tower,gilt,BLOCK,DOOR}=k;
  const inner=group("halls"),night=group("night"),detail="viewer",rnd=hk.rng(1994),both={side:T.DoubleSide},lights=[];
  const glow=(color,day,dark,more={})=>{const m=std(color,.6,0,{emissive:color,emissiveIntensity:day,...both,...more});lights.push([m,day,dark]);return m;};
  const C={
    seam2:std("#77746c",.8),slot:std("#777a7b",.6),frame:std("#a0a2a2",.5,.1),
    marble:clad.tile(std("#a5977c",.25,0,both),{color:"#a5977c",grout:"#7d725e",size:[900,900],joint:3,vary:.06,gloss:.5}),
    cream:glow("#cdae66",.08,.5),ceil:glow("#eadfbf",.25,.55),cove:glow("#ffe2a0",.9,1.7),mural:glow("#d2b978",.24,.5),
    skirt:glow("#c9c3ae",.15,.35),step:std("#7d8a80",.6,.1),tread:std("#4c4c4b",.5,.5),rail:std("#23211f",.5),steel:clad.metal(std("#dfe3e5",.2,.4),{sky:"#eef2f4",up:"#c8d0d5",town:"#666b6e",finish:"polished",panel:[.8,.8],tilt:.4,bow:.8,matte:.45,roofs:10}),balus:std("#b8c9c2",.1,0,{transparent:true,opacity:.28,depthWrite:false,...both}),
    vase:std("#cfc7b0",.35,.1),leaf:std("#41603a",.8),bloom:std("#b56a86",.8),
    tile:clad.tile(std("#66573b",.6,0,{...both,emissive:"#b58f50",emissiveIntensity:.02}),{color:"#66573b",grout:"#41382a",size:[45,145],joint:5,vary:.12,gloss:.3}),dado:std("#1f1e20",.3,.05,both),
    yellow:glow("#a87a2c",.1,.42),seam:glow("#74541a",.08,.12),grille:std("#b9b6ab",.6,.2),
    concrete:std("#77726a",.95,0,{...both,emissive:"#4a3c24",emissiveIntensity:.12}),lane:std("#c9c4ae",.9),kerb:std("#807b72",.95),red:std("#7c2f2a",.5,.2),lamp:glow("#fff1d0",1,1.9),shell:std("#8a8a84",.5,.3),
    granite:clad.tile(std("#b9b5aa",.8),{color:"#b9b5aa",grout:"#8d897f",size:[900,450],joint:4,vary:.1,gloss:.05}),tactile:std("#d1a83c",.85),
    paper:std("#e6e4dc",.9),board:std("#9a9a95",.4,.4),blue:std("#1f62a6",.4,.1),deep:clad.tile(std("#2b251b",.8,0,{...both,emissive:"#6a5230",emissiveIntensity:0}),{color:"#2b251b",grout:"#1e1a14",size:[45,145],joint:5,vary:.12,gloss:.06}),blue2:std("#2a5d96",.35,.15,both),sign:std("#c9cf2c",.5),pinkish:std("#dcb4c4",.8),white:std("#dedfdb",.5)};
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
    if(u<.6||(c>14&&u>52.2)||(c>14&&u<TALL+.5)||(u>s(3.1)&&u<s(4.5))||(c<11&&LAD.some(v=>Math.abs(v-u)<.55)))continue;
    rect(podium,C.slot,S,u-.05,u+.03,a+.02,b-.05,.008);rect(podium,M.dark,S,u-.05,u+.055,b-.05,b,.009);for(const e of [-.07,.035])box(podium,C.frame,S,u+e,u+e+.022,a,b,0,.03);box(podium,C.frame,S,u-.07,u+.057,a,a+.02,0,.03);}
  let run;
  // white marks left by water, here and there under joints, slots and ledges: a smear along the joint and a few runs of unequal length
  {const art=hk.canvas(1024,256,c=>{c.clearRect(0,0,1024,256);for(let n=0;n<9;n++){const x0=rnd()*960+20,y0=[4,74,150][Math.floor(rnd()*3)],w0=45+rnd()*75;let g=c.createRadialGradient(x0,y0,0,x0,y0,w0);g.addColorStop(0,`rgba(200,205,208,${.07+rnd()*.13})`);g.addColorStop(1,"rgba(200,205,208,0)");c.save();c.translate(0,y0*.86);c.scale(1,.14);c.fillStyle=g;c.fillRect(x0-w0,y0-w0,2*w0,2*w0);c.restore();
        for(let i=0,m=Math.floor(rnd()*4);i<m;i++){let x=x0+(rnd()-.5)*w0*1.3,y=y0;const h=18+rnd()*rnd()*90,w=2+rnd()*9,a=.07+rnd()*.14;for(let t=0;t<h;t+=3){x+=(rnd()-.5)*1.6;c.fillStyle=`rgba(200,205,208,${a*(1-t/h)})`;c.beginPath();c.ellipse(x,y+t,w*(1-.6*t/h)*.5,3,0,0,7);c.fill();}}}});run=new T.MeshStandardMaterial({map:art,transparent:true,opacity:.95,roughness:.8,depthWrite:false});art.wrapS=T.RepeatWrapping;
    for(const [F,u0,u1,y0,y1] of [[S,54,74,10.6,13.9],[S,30,52,11.2,14.4],[S,2,30,11.5,14.4],[S,37,74,15.3,16.9],[S,2,34,15.4,16.1],[W,1,21,11.6,14],[W,1,21,15.5,19.6],[N,1,22,11.6,14],[N,1,22,15.5,19.6],[W,8,21,1,4.9],[S,49.5,53.3,1.2,5.9],[S,66,74,11,13.6],[S,.2,3.1,1.5,3.4],[S,.2,3.1,3.2,4.72],[S,8.7,14.4,.3,2.1],[S,8.7,14.4,2.3,3.5],[W,15,21,.2,2.1]])for(let u=u0;u<u1;u+=6.4){const b=Math.min(u1,u+6.4),t=rnd(),e=rnd()<.5?-1:1;if(rnd()<.2)continue;face(podium,run,[F.at(u,y0,.018),F.at(b,y0,.018),F.at(b,y1,.018),F.at(u,y1,.018)],[[t,0],[t+e*(b-u)/6.4,0],[t+e*(b-u)/6.4,1],[t,1]],[F.n[0],0,F.n[1]]);}}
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
  M.floor.emissive.set("#8a7448");M.floor.emissiveIntensity=0;lights.push([C.tile,.03,1.25],[C.deep,0,.35],[C.concrete,.12,1.1],[M.floor,0,.55],[M.inside,.12,1.1],[M.sheetY,.08,.5]);for(const m of shiny)lights.push([m,.3,.05]);
  {const wallIn=(a,b)=>{const F=frameOf(a,b);rect(inner,C.tile,F,0,F.L,1,6.05);rect(inner,C.dado,F,0,F.L,.06,1,.01);box(inner,C.red,F,0,F.L,1,1.05,0,.05);};
    for(const [a,b] of [[[-26.05,-12],[-26.05,19]],[[-19.7,22.1],[-19.7,8]],[[-19.3,8],[-19.3,22.2]],[[-19.7,8],[-19.3,8]],[[8,-11.9],[-26,-11.9]],[[31,31.4],[31,-12]],[[-14,5],[1,5]],[[1,5],[1,-9]],[[1,-9],[-14,-9]],[[-14,-9],[-14,5]]])wallIn(a,b);
    // the rear of the hall. From the north it lies in the dark behind columns, kerbs and lamps, from the south it is the lit tiled wall
    // behind the far stops (2007-11, 2022-11); a bus stands in the gap between its two parts. Where it stands is inferred.
    for(const [u,v] of [[1,16.5],[20.1,31]]){const F=frameOf([u,5],[v,5]),B=frameOf([v,5.3],[u,5.3]);rect(inner,C.deep,F,0,F.L,.06,6.05);rect(inner,C.tile,B,0,B.L,1,6.05);rect(inner,C.dado,B,0,B.L,.06,1,.01);box(inner,C.red,B,0,B.L,1,1.05,0,.05);crate(inner,C.kerb,u,v,.06,.2,3.5,5);crate(inner,C.kerb,u,v,.06,.2,5.3,7);
      for(const y of [.72,1.15])crate(inner,C.red,u+.6,v-.4,y,y+.05,3.9,3.95);for(let x=u+.6;x<v-.4;x+=1.9)crate(inner,C.red,x,x+.05,.2,1.18,3.9,3.95);for(let x=u+1.5;x<v-1;x+=4.6){crate(inner,C.red,x-.03,x+.03,.2,2.6,6.4,6.46);crate(inner,C.red,x-.28,x+.28,2.5,3,6.38,6.48);crate(inner,C.paper,x-.2,x+.2,2.62,2.88,6.37,6.49);}}
    for(const x of [16.5,20.1]){const F=frameOf([x,5.3],[x,5],x<18?-1:1);rect(inner,M.jet,F,0,.3,.06,6.05);}crate(inner,C.concrete,16.5,20.1,4.95,6.05,4.9,5.4);
    const back=between([54.9,-20.15],[U1,-20.15]);rect(inner,C.tile,back,0,back.L,.06,6.05,-.02);const side=between([54.74,-12.2],[54.74,-20.3]);rect(inner,C.tile,side,0,side.L,.06,6.05,.02);
    for(const [x,z] of [[-19.5,7.4],[-19.5,-3],[-7,12],[7,12],[13,-3],[22,-4.4],[22,13],[9,26]])crate(podium,M.jet,x-.5,x+.5,0,6.12,z-.5,z+.5);
    const duct=(x0,x1,z0,z1,y0,y1)=>{crate(inner,C.yellow,x0,x1,y0,y1,z0,z1);const along=x1-x0>z1-z0,e=.035;for(let t=(along?x0:z0)+.6;t<(along?x1:z1)-.1;t+=1.2)along?crate(inner,C.seam,t,t+.05,y0-e,y1,z0-e,z1+e):crate(inner,C.seam,x0-e,x1+e,y0-e,y1,t,t+.05);};
    duct(-5.1,-2.9,-8,29,4.75,5.85);duct(-13.5,-5.1,22.4,24,4.75,5.85);duct(-25,-5.1,14.8,16.1,4.9,5.8);duct(-25,-5.1,6.4,7.7,5,5.8);duct(-2.9,30,8,9.6,4.9,5.8);duct(2.6,4.2,-11,8,5,5.8);duct(-2.9,13,20.5,22.3,4.8,5.8);duct(14,15.2,-11,8,5.1,5.8);duct(23,24.6,-11,8,4.95,5.8);duct(-1.6,1.2,9.7,26,5.15,5.84);duct(-8.2,-6.4,8,14.6,5.1,5.83);duct(-12.2,-10.6,8,14.6,5.25,5.83);duct(-17,-15.4,8,14.6,5.1,5.83);duct(6,8.4,9.8,20.3,5.1,5.83);
    // the boxed column stands right of the two buses at the mouth (2022-11)
    crate(inner,C.yellow,-1.2,.8,1.97,5.2,25,27);for(const y of [2.6,3.2,3.8,4.4])crate(inner,C.seam,-1.23,.83,y,y+.04,24.97,27.03);crate(inner,C.grille,-1.18,.78,.5,2.01,25.02,26.98);for(let y=.6;y<1.95;y+=.12)crate(inner,C.concrete,-1.22,.82,y,y+.035,24.98,27.02);
    for(let z=-9;z<28;z+=5.2)crate(inner,C.concrete,Math.max(-26,(z-11.2)/.6354-36.4),z>21?12:31,5.86,6.04,z,z+.5);
    // islands between the lanes, with red rails and stop posts; the plates on the posts are left blank
    for(const x of [-16.5,13,22])for(const [z0,z1] of x<0?[[-8,16]]:x>20?[[-10,3.5]]:[[-10,3.5]]){crate(inner,C.kerb,x-.9,x+.9,.06,.2,z0,z1);for(const y of [.72,1.15])crate(inner,C.red,x+.6,x+.65,y,y+.05,z0+1,z1-1);for(let z=z0+1;z<=z1-1;z+=2)crate(inner,C.red,x+.6,x+.65,.2,1.18,z,z+.05);
      for(const z of [z0+2,(z0+z1)/2]){crate(inner,C.red,x-.5,x-.44,.2,2.6,z,z+.06);const m=new T.Mesh(new T.CylinderGeometry(.27,.27,.04,20),C.red);m.rotation.z=Math.PI/2;m.position.set(x-.47,2.75,z+.03);inner.add(m);const q=new T.Mesh(new T.PlaneGeometry(.34,.24),C.paper);q.position.set(x-.445,2.76,z+.03);q.rotation.y=Math.PI/2;inner.add(q);}}
    for(const x of [-21,-10.5,9.5,17.5,26])for(let z=x>1?8:-8;z<(x>1?20:18);z+=3)crate(inner,C.lane,x,x+.1,.065,.07,z,z+1.5);
    const L=[];for(const x of [-22,-15,-9,4.9,10,17,27])for(const z of [-9.8,1.5,14.5,25])if(x>-22&&!(x>-14&&x<1&&z<6)&&z<11.2+(x+38.4)*.6354-2&&!(x>12&&z>22))L.push([x,4.55,z]);
    for(let z=-8;z<20;z+=3.5)L.push([-22.8,4.55,z]);
    // the ramp to the car park turns down through the ceiling behind the north-east block: a drum of the same small tiles (2007-11)
    {const m=new T.Mesh(new T.CylinderGeometry(4.6,4.6,3,36,1,true,Math.PI,Math.PI),C.tile);m.position.set(30.9,4.5,-7.4);m.name="ramp drum";inner.add(m);const q=new T.Mesh(new T.CircleGeometry(4.6,18,Math.PI/2,Math.PI),C.tile);q.rotation.x=Math.PI/2;q.position.set(30.9,3,-7.4);inner.add(q);}
    // each lamp throws a pool of warm light on the floor after dark
    {const art=hk.canvas(128,128,c=>{const g=c.createRadialGradient(64,64,0,64,64,64);g.addColorStop(0,"rgba(255,206,128,.95)");g.addColorStop(.35,"rgba(240,170,84,.5)");g.addColorStop(1,"rgba(200,120,40,0)");c.fillStyle=g;c.fillRect(0,0,128,128);}),geo=new T.PlaneGeometry(8.4,8.4);geo.rotateX(-Math.PI/2);
      const m=new T.MeshBasicMaterial({map:art,transparent:true,opacity:1,blending:T.AdditiveBlending,depthWrite:false}),I=own("pools",geo,m,L.map(([x,,z])=>[x,.11,z]),night);I.castShadow=false;const dimmer=m.clone();dimmer.opacity=.3;const J=own("ceiling pools",geo,dimmer,L.map(([x,,z])=>[x,5.84,z,0,.5,-1,.5]),night);J.castShadow=false;}
    {const art=hk.canvas(64,64,c=>{const g=c.createRadialGradient(32,32,0,32,32,32);g.addColorStop(0,"rgba(255,240,205,1)");g.addColorStop(.18,"rgba(255,214,140,.55)");g.addColorStop(1,"rgba(255,180,80,0)");c.fillStyle=g;c.fillRect(0,0,64,64);}),geo=new T.BufferGeometry();geo.setAttribute("position",new T.Float32BufferAttribute(L.flatMap(([x,y,z])=>[x,y-.15,z]),3));const p=new T.Points(geo,new T.PointsMaterial({map:art,size:1.5,opacity:.6,transparent:true,blending:T.AdditiveBlending,depthWrite:false}));p.name="lamp glow";night.add(p);}
    own("bells",new T.CylinderGeometry(.09,.24,.24,14,1,true),C.shell,L);own("bulbs",new T.SphereGeometry(.2,12,6,0,6.283,1.57,1.57),C.lamp,L.map(([x,y,z])=>[x,y-.1,z,0,1,.6,1]));own("stems",new T.BoxGeometry(.04,1.3,.04),C.shell,L.map(([x,y,z])=>[x,y+.77,z]));
    for(const [a,b] of [[s(-25.75),s(-19.8)],[s(-7.9),s(3.2)]])box(podium,C.kerb,S,a,b,0,.1,-1,0);}

  // buses as the photographs have them, all bound south: from the north the rears of a 41A and a 98D (2007-11; the 41A again in 2022-11),
  // at the southern mouths a 26X, a 26 to Shun Tin and a 35A to On Yam (2022-11). No operator's mark; a destination that cannot be read is blank.
  const paint=new Set();
  if(window.HK_PROPS.bus)for(const [x,z,no,to,seed,lit] of [[18.3,1.5,"41A","",3,1],[10,-3.6,"98D","",5,0],[-6.45,25.3,"26X","",8,1],[-3.2,24.6,"26","順天",11,1],[-21.4,2.2,"35A","安蔭",14,1]]){const b=window.HK_PROPS.bus({model:"e500mmc-12",livery:"kmb",routeNumber:no,destination:[to,""],plate:"",ad:0,dirt:.25,passengers:.05,lightsOn:!!lit,seed},detail);b.position.set(x,.06,z);b.rotation.y=-Math.PI/2;b.name="bus "+no;inner.add(b);
    b.traverse(o=>{for(const m of [o.material].flat())if(m?.isMeshStandardMaterial&&m.map&&!m.transparent&&(!m.emissiveMap||paint.has(m)))paint.add(m);});}
  // by day their saloons are dark behind the glass, after dark lit warm; the materials are this station's own copies, the shared bus stays as it is
  const saloon=[];for(const b of inner.children)if(/^bus /.test(b.name))b.traverse(o=>{const m=o.material;if(!m?.emissive)return;const lining=m.alphaTest>0&&m.emissiveMap,top=/ceiling/.test(o.name)&&m.emissiveIntensity>0;
    if(top)o.material=m.clone();if(top||lining)saloon.push([o.material.emissive,m.emissive.clone().multiplyScalar(.35),new T.Color(top?"#e8a04a":"#b87a34")],[o.material.color,m.color.clone().multiplyScalar(.45),new T.Color("#a88a5c")]);});

  // The polished north wall over the bays gives back the open sky, strongly at its east end and not at all towards the tower, and the
  // slanting wall beside it a little (2007-11). A reflection: it is seen from the street and goes as the eye rises.
  const sheen=new T.MeshBasicMaterial({color:"#b4babe",transparent:true,depthWrite:false,map:hk.canvas(256,128,c=>{const g=c.createLinearGradient(0,0,256,0);for(const [t,a] of [[0,.66],[.3,.6],[.52,.42],[.7,.18],[.86,.04],[1,0]])g.addColorStop(t,`rgba(255,255,255,${a})`);c.fillStyle=g;c.fillRect(0,0,256,128);
    c.globalCompositeOperation="destination-in";const v=c.createLinearGradient(0,0,0,128);v.addColorStop(0,"rgba(0,0,0,.25)");v.addColorStop(.16,"rgba(0,0,0,.9)");v.addColorStop(.7,"#000");v.addColorStop(1,"rgba(0,0,0,.1)");c.fillStyle=v;c.fillRect(0,0,256,128);})});
  for(const [a,b,y] of [[[29.8,-12.02],[5.3,-12.02],19.5],[[30.5,-12.73],[36.2,-18.43],16.5]]){const g=new T.BufferGeometry(),P=[[...a,10.6],[...b,10.6],[...b,y],[...a,y]];g.setAttribute("position",new T.Float32BufferAttribute(P.flatMap(([x,z,h])=>[x,h,z]),3));g.setAttribute("uv",new T.Float32BufferAttribute([0,0,1,0,1,1,0,1],2));g.setIndex([0,1,2,0,2,3]);g.computeVertexNormals();
    sheen.side=T.DoubleSide;const q=new T.Mesh(g,sheen);q.name="sky in the north wall";q.renderOrder=-1;q.onBeforeRender=(r,s,eye)=>{sheen.opacity=Math.min(1,Math.max(0,1.25-eye.matrixWorld.elements[13]/24));};podium.add(q);}

  // "no entry" at both sides of each southern mouth (2022-05, 2022-11)
  {const art=hk.canvas(128,128,c=>{c.fillStyle="#f2f0ec";c.fillRect(0,0,128,128);c.fillStyle="#c3222b";c.beginPath();c.arc(64,64,61,0,7);c.fill();c.fillStyle="#f7f5f2";c.fillRect(18,51,92,26);}),m=std("#fff",.5,0,{map:art,emissive:"#fff",emissiveMap:art,emissiveIntensity:.05}),r=Math.atan2(S.n[0],S.n[1]),P=[[s(-26.3),.5],[s(-19.1),1.1],[s(-9.2),1],[s(3.9),.9]];lights.push([m,.05,.45]);
    for(const [u,o] of P){const p=S.at(u,2.35,o),q=new T.Mesh(new T.CircleGeometry(.3,28),m),b=new T.Mesh(new T.CylinderGeometry(.3,.3,.025,28),C.rail),t=new T.Mesh(new T.CylinderGeometry(.035,.035,2.6,8),C.frame);q.position.set(p[0]+S.n[0]*.055,2.35,p[2]+S.n[1]*.055);q.rotation.y=r;b.rotation.set(Math.PI/2,0,-r,"YXZ");b.rotation.set(Math.PI/2,r,0,"YXZ");b.position.set(p[0]+S.n[0]*.04,2.35,p[2]+S.n[1]*.04);t.position.set(p[0],1.3,p[2]);inner.add(q,b,t);}}

  // the inner face of the wall shared with New East Ocean Centre closes the car park; no photograph shows it
  {const F=frameOf([28.6,48.5],[66,-10],1);rect(inner,C.deep,F,0,F.L,.06,15,0);}
  // the door beside the bus exit (2022-11): an opening in the black stone under a pale box with tubes; behind it a wall of cream
  // tiles over black stone, a glazed door with cold light behind it and a black leaf beside it, up three steps with rails
  {const a=s(-18.3),b=s(-13.9),d=-2.4,m=(a+b)/2-.1,y=.51,room=hk.canvas(128,256,c=>{const g=c.createLinearGradient(0,0,0,256);g.addColorStop(0,"#dfe9e6");g.addColorStop(.5,"#b9c8c4");g.addColorStop(1,"#6f7c79");c.fillStyle=g;c.fillRect(0,0,128,256);c.fillStyle="#fbfffd";c.fillRect(20,22,40,9);c.fillRect(74,34,34,8);c.fillStyle="rgba(70,82,80,.5)";c.fillRect(0,150,128,4);c.fillRect(84,70,40,120);c.fillStyle="rgba(240,246,244,.5)";c.fillRect(12,64,46,70);}),lit=std("#ffffff",.25,0,{map:room,emissive:"#fff",emissiveMap:room,emissiveIntensity:.12}),head=glow("#a9b6ba",.03,.3);lights.push([lit,.12,.85]);
    rect(inner,C.tile,S,a,b,1.95,3.4,d);rect(inner,M.jet,S,a,b,0,1.95,d);for(const [u,k] of [[a+.05,1],[b-.05,-1]]){const p=S.at(u,0,d),q=S.at(u,0,-.02),F=k>0?frameOf([p[0],p[2]],[q[0],q[2]],-1):frameOf([q[0],q[2]],[p[0],p[2]],-1);rect(inner,M.jet,F,0,2.38,0,3.4);}
    box(inner,head,S,a+.1,b-.1,2.95,3.38,-.75,-.12);box(inner,C.lamp,S,a+.5,a+1.7,2.88,2.94,-.5,-.4);box(inner,C.lamp,S,b-1.6,b-.5,2.88,2.94,-.5,-.4);
    for(let i=0;i<3;i++)box(inner,C.step,S,a,b,0,.17*(i+1),d,-.5-.32*i);
    face(inner,lit,[S.at(m-.75,y,d+.03),S.at(m+.45,y,d+.03),S.at(m+.45,2.7,d+.03),S.at(m-.75,2.7,d+.03)],[[0,0],[1,0],[1,1],[0,1]],[S.n[0],0,S.n[1]]);for(const u of [m-.8,m-.18,m+.42])box(inner,C.steel,S,u,u+.055,y,2.75,d+.02,d+.1);for(const h of [y,1.5,2.2,2.7])box(inner,C.steel,S,m-.8,m+.47,h,h+.05,d+.02,d+.09);
    box(inner,C.rail,S,m+.52,m+1.3,y,2.55,d+.02,d+.1);for(const u of [m+.62,m+.95])rect(inner,C.paper,S,u,u+.2,1.5,1.85,d+.11);rect(inner,C.paper,S,m-1.5,m-1.15,1.5,1.8,d+.02);
    for(const u of [m-1.3,m+1.45]){box(inner,C.steel,S,u,u+.045,.9,.95,-.5,.5);for(const o of [-.5,.45])box(inner,C.steel,S,u,u+.045,0,.95,o,o+.045);}}
  // at night the curtains of the first floor show greenish above a dark strip (2022-11)
  {const art=hk.canvas(256,64,c=>{for(let x=0;x<256;x+=4){const v=.75+rnd()*.25;c.fillStyle=`rgb(${166*v|0},${176*v|0},${148*v|0})`;c.fillRect(x,0,4,64);}}),m=new T.MeshBasicMaterial({map:art,color:"#8f9488"});for(const [a,b,y] of bays)if(y>=6)face(night,m,[S.at(s(a),7.4,-.37),S.at(s(b),7.4,-.37),S.at(s(b),10.4,-.37),S.at(s(a),10.4,-.37)],[[0,0],[(b-a)/4,0],[(b-a)/4,1],[0,1]]);}

  // ---- pictures for signs, all on one sheet. Words only where the photographs can be read; the rest is grey lines.
  const serif='"Times New Roman",Tinos,serif',song='"Songti TC","Noto Serif TC","Source Han Serif TC",serif',AT={mark:[0,0,200,256],chair:[208,0,200,200],door:[416,0,360,256],P:[784,0,240,240],sheet1:[0,264,150,212],sheet2:[158,264,150,212],board:[316,264,240,300],plate:[564,264,240,270],book:[0,484,240,330],lid:[248,572,300,70],totem:[816,248,90,540],price:[914,248,100,330],arrow:[560,572,200,200],gate:[248,660,200,150],limit:[460,780,150,150]};
  const art=hk.canvas(1024,1024,c=>{c.clearRect(0,0,1024,1024);const in_=(n,f)=>{const [x,y,w,h]=AT[n];c.save();c.beginPath();c.rect(x,y,w,h);c.clip();c.translate(x,y);f(w,h);c.restore();},fill=(f,...q)=>{c.fillStyle=f;c.fillRect(...q);},
      text=(t,x,y,px,f,font=serif,w=700,max)=>{c.font=`${w} ${px}px ${font}`;c.fillStyle=f;c.textAlign="center";c.textBaseline="middle";c.fillText(t,x,y,max);},
      lines=(x,y,w,n,step,f="#8b8d8f")=>{for(let i=0;i<n;i++)fill(f,x,y+i*step,w*(.55+.45*((i*37)%10)/10),step*.34);},
      // the libraries' mark: a red disc with a white running figure
      mark=(x,y,h)=>{const u=h/100;c.save();c.translate(x,y);c.scale(u,u);c.fillStyle="#cf3d38";c.beginPath();c.ellipse(0,-8,30,41,.1,0,7);c.fill();c.fillStyle=c.strokeStyle="#cfe6ea";c.lineCap=c.lineJoin="round";c.lineWidth=3.4;c.beginPath();c.arc(8,-35,7.5,0,7);c.stroke();
        c.beginPath();c.moveTo(-21,-22);c.bezierCurveTo(-14,-8,2,-8,16,-22);c.bezierCurveTo(24,-28,27,-18,24,-8);c.bezierCurveTo(20,2,4,2,-4,12);c.bezierCurveTo(-16,26,-26,38,-36,48);c.lineTo(-40,47);c.bezierCurveTo(-30,24,-20,6,0,-3);c.bezierCurveTo(12,-7,18,-10,18,-17);c.bezierCurveTo(4,-4,-16,-4,-21,-22);c.fill();
        c.beginPath();c.moveTo(-6,13);c.bezierCurveTo(2,6,12,6,16,12);c.bezierCurveTo(14,22,8,28,2,33);c.bezierCurveTo(5,24,7,18,5,15);c.fill();c.restore();};
    in_("mark",(w,h)=>mark(w/2,h/2,h*.98));
    in_("chair",(w,h)=>{fill("#1763b0",0,0,w,h);c.strokeStyle=c.fillStyle="#fff";c.lineWidth=13;c.lineCap=c.lineJoin="round";c.beginPath();c.arc(84,38,13,0,7);c.fill();c.beginPath();c.moveTo(84,58);c.lineTo(90,112);c.lineTo(132,112);c.lineTo(150,160);c.lineTo(166,154);c.moveTo(87,84);c.lineTo(122,84);c.stroke();c.beginPath();c.arc(92,128,42,-2.4,.75,true);c.stroke();});
    in_("door",(w,h)=>{mark(w/2,62,112);text("尖沙咀公共圖書館",w/2,150,40,"#26211d",song);text("TSIM SHA TSUI",w/2,196,38,"#26211d");text("PUBLIC LIBRARY",w/2,234,38,"#26211d");});
    in_("P",(w,h)=>{fill("#e9e6d8",0,0,w,h);fill("#e6d93c",14,14,w-28,h-28);c.strokeStyle=c.fillStyle="#27449f";c.lineCap=c.lineJoin="round";const pen=(a,...q)=>{c.lineWidth=a;c.beginPath();c.moveTo(q[0],q[1]);c.bezierCurveTo(...q.slice(2));c.stroke();};
      pen(30,134,62,128,110,118,150,106,192);pen(9,78,202,96,200,118,200,134,202);pen(20,112,50,170,26,212,48,198,92);pen(15,198,92,188,122,158,136,124,132);pen(8,112,50,76,62,58,94,64,118);lines(150,206,60,1,12,"#27449f");});
    for(const n of ["sheet1","sheet2"])in_(n,(w,h)=>{fill("#eceae2",0,0,w,h);lines(14,16,w-28,2,16,"#55585c");lines(14,58,w-28,n==="sheet1"?10:7,14,"#a3a5a6");});
    in_("board",(w,h)=>{fill("#dfe3e2",0,0,w,h);fill("#f2f2ec",0,0,w,40);lines(24,14,180,1,30,"#3b5a78");fill("#9fd0c6",14,56,70,84);fill("#f3efe2",94,56,62,84);fill("#a9c6e2",166,56,60,110);fill("#f0d9a2",14,152,70,110);fill("#f6f5ef",94,152,62,120);fill("#e8b9b4",166,178,60,92);for(const [x,y] of [[20,66],[100,66],[172,66],[20,162],[100,162],[172,188]])lines(x,y,48,5,11,"#8d9296");});
    in_("plate",(w,h)=>{fill("#a3a4a1",0,0,w,h);mark(w/2,30,46);text("尖沙咀公共圖書館",w/2,68,21,"#3a3a38",song);text("TSIM SHA TSUI PUBLIC LIBRARY",w/2,90,12,"#3a3a38");lines(20,112,90,9,15,"#62625f");lines(130,112,90,9,15,"#62625f");});
    in_("book",(w,h)=>{fill("#f1e2ea",0,0,w,h);fill("#e3b7cf",0,0,w,120);fill("#f2ecc6",54,14,w-108,92);mark(w/2,36,38);text("還書箱服務",w/2,84,26,"#8a2d4f",song);text("BOOK DROP SERVICE",w/2,112,15,"#8a2d4f");fill("#faf8f4",14,128,w-28,h-142);lines(26,142,w-52,12,14,"#a9a4a8");});
    in_("lid",(w,h)=>{fill("#d9a3bd",0,0,w,30);for(const x of [60,150,240])fill("#3f9a58",x-18,4,36,22);fill("#c9a24e",40,42,w-80,24);lines(60,50,180,1,20,"#6d4f1a");});
    in_("totem",(w,h)=>{fill("#d8de2b",0,0,w,h);fill("#1f9c96",0,0,w*.55,52);fill("#eef1ec",w*.55,0,w*.45,52);c.fillStyle="#fff";c.beginPath();c.moveTo(8,26);c.lineTo(26,10);c.lineTo(26,42);c.fill();for(let i=0;i<7;i++){lines(10,70+i*62,44,2,11,"#5c6a1a");fill("#3e4b12",10,96+i*62,58,20);}});
    in_("price",(w,h)=>{fill("#d8de2b",0,0,w,h);for(let i=0;i<4;i++){lines(12,16+i*80,60,2,12,"#5c6a1a");fill("#3e4b12",12,46+i*80,70,26);}});
    in_("gate",(w,h)=>{fill("#eef0ec",0,0,w,h);fill("#1d5fa8",0,0,60,h);fill("#eef0ec",5,5,50,h-10);lines(72,18,110,7,18,"#8a8d90");});
    in_("limit",(w,h)=>{c.fillStyle="#c3222b";c.beginPath();c.arc(w/2,h/2,w/2-1,0,7);c.fill();c.fillStyle="#f4f3ef";c.beginPath();c.arc(w/2,h/2,w/2-17,0,7);c.fill();c.fillStyle="#26262a";for(const k of [-1,1]){c.beginPath();c.moveTo(w/2-16,h/2+k*50);c.lineTo(w/2+16,h/2+k*50);c.lineTo(w/2,h/2+k*30);c.fill();}});
    in_("arrow",(w,h)=>{c.fillStyle="#f3f5f4";c.beginPath();c.arc(100,100,98,0,7);c.fill();c.fillStyle="#1d72b8";c.beginPath();c.arc(100,100,88,0,7);c.fill();c.fillStyle="#fff";c.beginPath();c.moveTo(30,84);c.lineTo(108,84);c.lineTo(108,50);c.lineTo(168,100);c.lineTo(108,150);c.lineTo(108,116);c.lineTo(30,116);c.fill();});});
  const print=std("#ffffff",.6,0,{map:art,transparent:true,alphaTest:.25,emissive:"#ffffff",emissiveMap:art,emissiveIntensity:.05,...both});lights.push([print,.05,.35]);
  // flip: the frame runs from right to left as one looks at the wall
  const poster=(g,name,F,u0,u1,y0,y1,o,flip=false)=>{const [x,y,w,h]=AT[name],[a,b]=flip?[(x+w)/1024,x/1024]:[x/1024,(x+w)/1024],c=1-(y+h)/1024,d=1-y/1024;face(g,print,[F.at(u0,y0,o),F.at(u1,y0,o),F.at(u1,y1,o),F.at(u0,y1,o)],[[a,c],[b,c],[b,d],[a,d]],[F.n[0],0,F.n[1]]);};

  // ---- Tsim Sha Tsui Public Library (October 2020, May 2022): on Science Museum Road the whole bay is recessed up to the sill, its
  // name stands on a stone lintel set back inside, under it a ramp leads to the door at the far left
  const letters=window.HK_PROPS.lettering({hk,seed:"concordia"},detail),face2=F=>Math.atan2(F.n[0],F.n[1]);
  for(const [F,c,e1,h1,w1,e2,h2,w2,o] of [[S,(s(-34.57)+s(-32.04))/2+.15,2.68,.148,3.4,2.96,.28,3.25,-.745],[W,18.15,4.07,.17,4.05,4.4,.34,3.87,.005]]){const q={colour:"#cf9f62",side:"#8a6034",depth:.03,off:.02,turn:face2(F)};
    letters({...q,text:"TSIM SHA TSUI PUBLIC LIBRARY",font:serif,weight:700,at:F.at(c,e1,o),height:h1,spacing:F===S?.002:.008});
    [..."尖沙咀公共圖書館"].forEach((t,i)=>letters({...q,text:t,font:song,weight:700,at:F.at(c+(i-3.5)*w2/7.3,e2,o),height:h2}));poster(podium,"mark",F,c-w1/2-h2*1.62,c-w1/2-h2*.38,e1-h1*.65,e1-h1*.65+h2*1.58,o+.03);}
  letters.finish(podium);
  box(podium,C.white,W,14.7,21.1,4.62,4.72,.02,.42);for(let u=15.3;u<21;u+=1)box(podium,C.rail,W,u,u+.08,4.5,4.64,.2,.34);
  {const a=s(-35.72),b=s(-31.2),f=S.at;rect(podium,M.low,S,a,b,.02,2.41,-2.13);box(podium,M.low,S,a-.06,b+.06,2.41,3.48,-2.14,-.75);box(podium,M.trim,S,a-.05,b+.05,3.5,3.64,-.3,.08);
    face(podium,M.slats,[f(a,2.4,-.75),f(b,2.4,-.75),f(b,2.4,-2.15),f(a,2.4,-2.15)],[[0,0],[b-a,0],[b-a,1.4],[0,1.4]],[0,-1,0]);
    face(podium,C.granite,[f(a+1.4,.42,.02),f(b,.06,.02),f(b,.06,-2.1),f(a+1.4,.42,-2.1)],null,[0,1,0]);face(podium,C.granite,[f(a,.42,.02),f(a+1.4,.42,.02),f(a+1.4,.42,-2.1),f(a,.42,-2.1)],null,[0,1,0]);face(podium,C.granite,[f(a,.02,.02),f(b,.02,.02),f(b,.06,.02),f(a+1.4,.42,.02),f(a,.42,.02)],null,[S.n[0],0,S.n[1]]);
    face(podium,C.tactile,[f(a+.5,.425,-.6),f(a+1.1,.425,-.6),f(a+1.1,.425,-1.9),f(a+.5,.425,-1.9)],null,[0,1,0]);
    {const in_=glow("#8d8268",.16,.55);rect(podium,in_,S,a+.1,a+1.2,.42,2.35,-2.085);rect(podium,M.clear,S,a+.14,a+1.16,.46,2.3,-2.05);for(const [x,X,y,Y] of [[.05,.13,.42,2.38],[1.17,1.25,.42,2.38],[.62,.68,.42,2.3],[.05,1.25,2.3,2.38],[.05,1.25,.42,.5]])box(podium,C.steel,S,a+x,a+X,y,Y,-2.12,-2.0);}
    const rail=window.HK_PROPS.railing({hk,seed:"concordia"},detail);for(const o of [-.15,-1.75])rail({path:[f(a+(o<-1?1.5:.5),.42,o),f(a+(o<-1?1.6:1.4),.42,o),f(b-1.1,.15,o)],height:.95,infill:"none",posts:1.2,fixings:"none",rails:[.5],ends:"down",finish:C.steel,colour:"#dfe3e5"});
    {const q=x=>{const p=E.at(ex(x),0,.5);return [p[0],0,p[2]];};rail({path:[q(39.6),q(43.4)],height:1.05,infill:"bars",posts:1.9,fixings:"none",colour:"#8d9192"});}rail.finish(podium);
    poster(podium,"board",S,b-1.25,b-.35,1.45,2.05,-2.12);for(const [u,y,n] of [[.1,1.6,"sheet1"],[.42,1.6,"sheet2"],[.42,1.18,"sheet1"]])poster(podium,n,S,a+1.3+u,a+1.55+u,y,y+.36,-2.12);poster(podium,"chair",S,a+2.95,a+3.25,1.45,1.75,-2.12);
    // the book drop: a blue steel chest with a sloping lid, a slot under it, its sheet on the front
    {const u=b+.1,v=b+1.05,q=[[.05,.06],[.05,1.5],[.3,1.5],[.78,1.22],[.78,.06]];box(podium,C.blue,S,u,v,.06,1.02,.05,.72);for(const x of [u-.03,v+.03])face(podium,C.blue2,[[.05,1.02],[.78,1.02],[.78,1.2],[.32,1.5],[.05,1.5]].map(([o,y])=>f(x,y,o)));
      const N3=[S.n[0],0,S.n[1]];face(podium,C.blue2,[f(u-.03,1.2,.78),f(v+.03,1.2,.78),f(v+.03,1.5,.32),f(u-.03,1.5,.32)],null,[S.n[0],1,S.n[1]]);face(podium,C.blue2,[f(u-.03,1.5,.32),f(v+.03,1.5,.32),f(v+.03,1.5,.05),f(u-.03,1.5,.05)],null,[0,1,0]);face(podium,C.blue2,[f(u-.03,1.1,.78),f(v+.03,1.1,.78),f(v+.03,1.2,.78),f(u-.03,1.2,.78)],null,N3);rect(podium,M.dark,S,u+.1,v-.1,1.03,1.1,.725);
      const [x,y,w,h]=AT.lid,U=[x/1024,(x+w)/1024],V=[1-(y+h)/1024,1-y/1024];face(podium,print,[f(u+.05,1.235,.745),f(v-.05,1.235,.745),f(v-.05,1.475,.377),f(u+.05,1.475,.377)],[[U[0],V[0]],[U[1],V[0]],[U[1],V[1]],[U[0],V[1]]],[S.n[0],1,S.n[1]]);poster(podium,"book",S,u+.14,v-.14,.16,.98,.73);}
    for(const u of [a+.9,a+2.6,a+4.3]){const m=new T.Mesh(new T.CylinderGeometry(.08,.08,.03,12),C.lamp);m.position.set(...f(u,2.385,-1.3));podium.add(m);}}

  // ---- car park on the slip road: signs of August 2026, small print left out. Round traffic signs on posts belong to the street.
  {const arm=(x,o0,o1,side)=>{const a=E.at(ex(x),0,o0),b=E.at(ex(x),0,o1);return frameOf([a[0],a[2]],[b[0],b[2]],side);};
    for(const [name,x,o0,o1,y0,y1,deep] of [["P",58.1,.3,1.55,4.35,5.6,.22],["price",61.3,.15,.75,3.6,5.5,.12],["totem",57.3,1.5,2,.35,3.35,.16]]){const F=arm(x,o0,o1,-1);box(podium,name==="P"?C.grille:C.sign,F,0,F.L,y0,y1,-deep,0);poster(podium,name,F,.02,F.L-.02,y0+.02,y1-.02,.012);poster(podium,name,arm(x,o0,o1,1),.02,F.L-.02,y0+.02,y1-.02,deep+.012,true);}
    box(podium,C.rail,E,ex(58.05),ex(58.15),5.2,5.3,0,.32);box(podium,C.seam,E,ex(55.6),ex(57.7),.06,.24,1.3,2.15);poster(podium,"arrow",arm(40.3,-1,-.35,-1),0,.65,2.5,3.15,.3);for(const o of [-.9,-.47])box(podium,C.rail,E,ex(40.3)+.24,ex(40.3)+.27,3.05,5.8,o,o+.03);
    // on the pier beside the way in: the round limit of height, whose figure cannot be read, over two plates (2026-08)
    for(const [n,y0,y1,w] of [["limit",2.75,3.3,.55],["sheet1",2.1,2.65,.42],["gate",1.5,2,.5]]){const F=arm(59.55,.06,.06+w,-1);if(n!=="limit")box(podium,C.frame,F,0,w,y0,y1,-.03,0);poster(podium,n,F,0,w,y0,y1,.012);poster(podium,n,arm(59.55,.06,.06+w,1),0,w,y0,y1,.045,true);}}
  {const A=k.A,D=k.D;box(podium,C.board,A,.38,1.35,1.42,2.51,0,.04);poster(podium,"plate",A,.39,1.34,1.43,2.5,.045);for(const [u,y,n] of [[1.42,1.75,"sheet1"],[1.42,1.3,"sheet2"],[1.62,2.1,"sheet1"]])poster(podium,n,A,u,u+.24,y,y+.34,.018);
    box(gilt,M.gold,D,.62,1.55,1.35,2.5,0,.1);poster(podium,"board",D,.68,1.49,1.41,2.44,.105);const V=[-36.5,8.9],F=frameOf([-38.4,8.4],V,-1);poster(podium,"door",F,.2,1.08,1.6,2.3,-.3);}
  // flood lamps of the north court: eleven on the stone over the bays, three on the slanting wall, four on the plank of the space frame
  {const L=[],P=[];for(const x of [26.6,24.8,22.3,20.5,18.1,16.3,13.9,12,9.6,7.8,5.9])L.push([x,11.4,-12.35]);for(const t of [1.7,3.4,5])L.push([30.5+t-.25,11.4,-12.7-t-.25]);for(const x of [7.5,8.9,10.3,11.7])P.push([x,14.68,-17.65]);
    own("flood lamps",new T.BoxGeometry(.26,.34,.3),C.grille,[...L,...P],podium);own("lamp hoods",new T.BoxGeometry(.5,.05,.55),C.rail,[...L.map(([x,y,z])=>[x,y+.24,z]),...P.map(([x,y,z])=>[x,y+.22,z])],podium);}
  // white aerials behind the parapet of the podium (2022-11)
  {const L=[[-13.2,20.1],[-9.6,20.35],[-9,20.4]];own("aerials",new T.BoxGeometry(.38,.95,.2),C.white,L.map(([x,y])=>[...S.at(s(x),y,-.6),-.57]),podium);own("aerial poles",new T.BoxGeometry(.07,1.3,.07),C.frame,L.map(([x,y])=>[...S.at(s(x),y-.35,-.78)]),podium);}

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
  // seen from below each is a ceiling with its light strips, the glass keeping its own colour round them
  const rooms=warm=>hk.canvas(512,128,c=>{for(let i=0;i<4;i++){const x=i*128,g=c.createLinearGradient(0,0,0,128);g.addColorStop(0,warm?"rgba(226,206,160,.85)":"rgba(178,188,190,.6)");g.addColorStop(.72,warm?"rgba(150,128,92,.7)":"rgba(104,116,124,.5)");g.addColorStop(1,"rgba(60,58,66,.35)");c.clearRect(x,0,128,128);c.fillStyle=g;c.fillRect(x,0,128,128);
      c.fillStyle=warm?"#fff6dc":"#eef4f2";for(let n=0;n<2+i%2;n++){const u=x+14+((n*47+i*29)%92),v=12+n*26;c.save();c.translate(u,v);c.transform(1,0,-.35,1,0,0);c.fillRect(0,0,i%2?9:26,i%2?30:7);c.restore();}if(i===2){c.fillStyle="rgba(40,36,40,.55)";c.fillRect(x+70,58,58,70);}}});
  const on=new T.MeshBasicMaterial({map:rooms(true),transparent:true,depthWrite:false}),dim=new T.MeshBasicMaterial({map:rooms(false),color:"#c8c8c4",transparent:true,opacity:.85,depthWrite:false});
  for(const q of skins.all){if(q.y1-q.y0<8)continue;const F=frameOf(q.a,q.b),n=Math.max(1,Math.round(F.L/1.21)),w=F.L/n;for(let y=Math.ceil((q.y0-FOOT)/ROW/2)*2;FOOT+(y+1)*ROW<q.y1;y+=2){let run=0,m=on;for(let i=0;i<n;i++){if(!run&&rnd()<.11){run=1+Math.floor(rnd()*5);m=rnd()<.55?on:dim;}if(run){run--;const f=F.at,a=i*w+.07,b=(i+1)*w-.07,c=FOOT+y*ROW+.1,d=FOOT+(y+1)*ROW-.1,t=Math.floor(rnd()*4)/4;face(night,m,[f(a,c,.03),f(b,c,.03),f(b,d,.03),f(a,d,.03)],[[t,0],[t+.25,0],[t+.25,1],[t,1]],[F.n[0],0,F.n[1]]);}}}}
  night.visible=false;
  // After sunset: the rose glass keeps a dark rose, the brass stays brass beside the lit name, and the stone goes nearly black with
  // joints hardly lighter than itself and no lit windows in it (2022-11). Each entry is a colour and what the night makes of it.
  const dusk=[],by=(list,f)=>{for(const m of list){const u=window.HK_LOOK.of(m)?.fixed??{};for(const k in f){const v=k==="color"?m.color:u[k]?.value;if(v)dusk.push([v,v.clone(),f[k]]);}}};
  by([M.pink,M.pinkE],{cSky:[1.12,1.5,1.4],cUp:[1.12,1.5,1.4],cTown:[1.05,1.5,1.35]});by([M.gold],{cSky:[2.6,2.65,2.9],cUp:[2.6,2.65,2.9],cTown:[2.6,2.65,2.9]});
  by([...shiny,M.jet,M.pale,M.honed,M.canopy,M.band,M.party,M.trim,M.seam,run,M.post,M.slats],{color:[.42,.42,.43],cLine:[.11,.11,.12],cSky:[.8,.82,.92],cUp:[.8,.82,.92],cSide:[1,0,1,1]});by([C.slot,C.frame],{color:[.3,.3,.31]});by([sheen],{color:[.1,.105,.12]});

  return ()=>{
    // the polished stone keeps its polish (its white runs are drawn above); belts, decks, slabs and the station age
    const aged=window.HK_PROPS.weather({hk,seed:7});for(const m of [M.chiller,M.plant,M.sheet])aged(m,"concrete",{runs:.25,broad:.25});aged(M.band,"stone",{runs:.45,foot:0,broad:.14});for(const m of [M.deck,M.slab,M.roof])aged(m,"concrete",{broad:.35,runs:.15});
    aged(C.concrete,"concrete",{broad:.3});aged(C.tile,"plaster",{broad:.15,runs:.4,foot:.5});aged(M.floor,"concrete",{broad:.4,patch:.15});aged(M.soffit,"shade");aged.finish(root);
    root.userData.setPreviewView=v=>{const dark=v==="night";night.visible=dark;for(const m of shiny)m.roughness=dark?.9:.34;for(const [m,a,b] of saloon)m.copy(dark?b:a);hk.strength.value=dark?.16:1;for(const m of paint){m.emissiveMap=dark?m.map:null;m.emissive.set(dark?"#ffcf8a":"#000000");m.emissiveIntensity=.32;m.needsUpdate=true;}for(const [v,o,f] of dusk){v.copy(o);if(dark)v.isColor?v.setRGB(o.r*f[0],o.g*f[1],o.b*f[2]):v.fromArray(o.toArray().map((n,i)=>n*(f[i]??1)));}for(const [m,a,b] of lights)m.emissiveIntensity=dark?b:a;M.letter.emissiveIntensity=dark?.9:.35;M.clear.opacity=dark?.1:.5;};root.userData.setPreviewView("orbit");
  };
};
