// What one meets on foot: terrace rails and doors, the louvres, entrances with rooms behind them, lamps, the name in
// stone, and the loading bays of the covered road. Lettering only where a dated photograph shows it.
((window.HKCEC_WING=window.HKCEC_WING||{}).close=window.HKCEC_WING.close||{}).fronts=K=>{
  const{T,hk,mat,m,body,box,beam,tube,wall,flat,strip,walk,out,lights,plan:p,detail}=K,rev=a=>[...a].reverse(),rng=hk.rng(1998);
  const lit=(color,day,night,warm=color)=>{const k=mat(color,.7,0,{emissive:warm,emissiveIntensity:day});lights.push([k,day,night]);return k;};
  const frame=mat("#e6e7e3",.5,.05),steel=K.clad.metal(mat("#8d9294",.35,.5),{sky:"#c3cacc",town:"#3c4144",finish:"brushed-up",matte:.35}),bronze=mat("#4b4f50",.45,.35),leaf=mat("#33525f",.2,.15),warm2=lit("#ffc27a",1.5,2.6),lamp=lit("#ffe6bd",1.7,2.8),warm=lit("#9a8260",.10,.95,"#c98f4a"),cream=lit("#c9bfab",.12,.9,"#c98f4a"),cove=lit("#ffd699",1.2,2.3),dim=mat("#26292a",.9,0),shutter=mat("#8b9091",.55,.25),duct=mat("#a9acaa",.5,.25);
  const face=(x,z)=>Math.atan2(x,z);

  // ---- terraces: panes between slim posts on the parapet, white double doors to the halls.
  const rail=window.HK_PROPS.railing({hk,seed:"hkcec"},K.detail);
  for(const{front,y}of K.terraces)rail({path:out(front,-.32).map(q=>[q[0],y,q[1]]),height:.68,infill:"glass",posts:0,top:.045,topShape:"flat",fixings:"channel",colour:"#b9bfbf",pane:2.4});
  // A pair of doors with its frame, standing in the wall at x, z, which faces a.
  const doors=(x,y,z,a,{w=2.3,h=2.45,k=frame,glass=leaf,bar=.2,pull=false}={})=>{const c=Math.cos(a),s=Math.sin(a),at=(u,v,d)=>[x+c*u+s*d,y+v,z-s*u+c*d],b=(mt,u,v,d,ww,hh,dd)=>box(body,mt,...at(u,v,d),ww,hh,dd,a);
    b(glass,0,h/2,.11,w,h,.05);for(const u of[-w/2,0,w/2])b(k,u,h/2,.09,bar*(u?1:1.3),h,.16);for(const v of[.1,h-.06])b(k,0,v,.09,w+bar,bar*1.2,.16);b(k,0,1.02,.09,w,.07,.1);
    if(pull)for(const u of[-.16,.16]){b(steel,u,1.15,.24,.035,.62,.035);b(steel,u,.86,.17,.035,.035,.15);b(steel,u,1.44,.17,.035,.035,.15);}};
  for(const y of[10.35,17.85,25.15]){doors(23.6,y,104.95,face(.28,.96));doors(-34.2,y,102.1,face(-.42,.9));}
  for(const y of[17.7,25.2,32.8]){doors(47.3,y,88.3,face(.9,.42));doors(-57.6,y,83.1,face(-.52,.85));doors(-70.2,y,75.4,face(-.52,.85));}
  // Lamps and overflow pipes under the parapets.
  for(const{front,y}of K.terraces)for(const q of walk(front,7.5,.06,3.7)){box(body,steel,q[0],y-2.35,q[1],.09,.16,.09);}

  // ---- the louvred wall of the west side: blades of two lengths by turns, a band at each floor.
  const{cut,west,BASE}=p;
  {const rail2=mat("#b9c1c2",.45,.25),rows=[];for(const[y0,y1]of[[BASE+.45,18.6],[20.1,25.9],[27.6,33]])for(let y=y0,i=0;y<y1;y+=1.22,i++)rows.push([y,i]);
    for(const[y,i]of rows){const s=i%2?70-(i%3)*.6:60.2-(i%3)*1.1;strip(m.louvre,cut(s,10),y,.82,.05,.24);strip(rail2,cut(80,s),y+.36,.12,-.02,.17);if(i%3===0)strip(m.louvre,cut(s+5.5,s+2.4),y+.02,.6,.05,.26);}
    for(const y of[19.1,26.5])strip(m.band,west,y,.85,.02,.3);
    for(const q of walk(west,2.8,.03))box(body,steel,q[0],22.4,q[1],.06,21.8,.1,face(q[2],q[3]));
    // Two ladders and a door on the flat roof of the bay.
    for(const[x,z]of[[79.9,5.8],[81.1,2.2]]){for(const s of[-.25,.25])tube(body,steel,x+.35,17,z+s,.03,16);for(let y=9.4;y<25;y+=.32)box(body,steel,x+.35,y,z,.03,.03,.5);for(let y=11.5;y<25;y+=1.6)for(const s of[-.38,.38]){box(body,steel,x+.72,y,z+s,.75,.04,.04);}for(let y=11.5;y<25;y+=1.6)box(body,steel,x+1.08,y,z,.04,.04,.76);}
    doors(72.2,18.95,41.2,face(.97,.22),{w:2.6});}
  // East: each dark slot has two thin blades, each white course stands forward.
  {const pts=[[-87.6,-64.7],[-90.4,-50.4],[-94,-17.3],[-94.8,.7],[-94.9,18.7],[-94.2,33.1],[-92.3,54.5]];for(let y=BASE;y<27.4;y+=1.875){strip(m.louvre,pts,y+.72,1.1,0,.13);for(const d of[.2,.45])strip(shutter,pts,y+d,.05,0,.1);}}

  // ---- rooms behind the shop windows, the harbour doors and the east entrance: floor, lit ceiling, back wall, counters.
  const room=(pts,y1,d,{k=warm,bay=5,counter=true}={})=>{const b=out(pts,-d);wall(k,b,.05,y1);flat(m.floor,[...pts,...rev(b)],.08);flat(cream,[...pts,...rev(b)],y1-.05,{down:true});strip(cove,b,y1-.7,.14,.03,.22);
    for(const[a,c]of[[b[0],pts[0]],[pts.at(-1),b.at(-1)]])wall(k,[c,a],.05,y1);
    for(let e=1.4;e<d;e+=2.4)for(const q of walk(pts,2.6,-e,1.3))box(body,lamp,q[0],y1-.09,q[1],.22,.05,.22);
    for(const q of walk(b,bay,.08,bay/2)){const a=face(q[2],q[3]);box(body,dim,q[0],1.3,q[1],2.3,2.5,.12,a);box(body,cream,q[0],3.1,q[1],2.6,.5,.14,a);if(counter&&rng()<.7)box(body,cream,q[0]+q[2]*2,.6,q[1]+q[3]*2,2.4,1.1,.7,a);}
    for(const q of walk(b,bay,1.4,0))tube(body,m.column,q[0],y1/2,q[1],.28,y1);};
  const{arcade,eastGlass,lobby}=p;
  room(arcade,5.6,7);wall(m.paleStone,out(arcade,.04),5.6,7.8);room(eastGlass,6.9,6);room([[-72.3,74.2],[-54.8,84.8]],7.6,6);room([[-92.3,54.5],[-91.1,59],[-89.2,62.3],[-86.3,65.3],[-80,69.5]],4.4,2.6,{bay:4,counter:false,k:mat("#5f8a95",.8,0)});
  // Steel frames in front of those panes, doors with long pulls in some of the bays.
  const mullions=(pts,y1,step,rails,ins,pane=m.clear)=>{for(const q of walk(pts,step,.03))box(body,steel,q[0],y1/2,q[1],.07,y1,.16,face(q[2],q[3]));for(const y of rails)strip(steel,pts,y,.1,-.04,.13);strip(bronze,pts,.02,.22,-.03,.1);for(const u of ins)for(const q of walk(pts,999,.06,u))doors(q[0],.06,q[1],face(q[2],q[3]),{k:steel,w:2.2,h:2.6,bar:.08,pull:true,glass:pane});};
  mullions(arcade,5.6,1.5,[2.7],[11,24.2,37.2,50.3,63]);mullions(eastGlass,7.3,1.5,[2.7,5],[8,20,32,44]);mullions([[-72.3,74.2],[-54.8,84.8]],7.7,1.75,[2.7,5.5],[3.5,9,14.5]);
  for(const q of walk([[-92.3,54.5],[-91.1,59],[-89.2,62.3],[-86.3,65.3],[-79.9,69.5]],1.5,.03))box(body,steel,q[0],2.8,q[1],.06,2.2,.12,face(q[2],q[3]));
  mullions(lobby,2.9,2.1,[2.72],[24,31,38,45,52,59,66,73],m.lobby);
  // The thick dark canopy over the lobby doors, its front half-round, warm lamps in the underside (January 2019).
  {const q=[[91.6,-16.4],[88.2,-36.2],[81.3,-57.4]],hide=mat("#55585b",.38,.3),P=[[0,1.1],[.28,1.02],[.5,.82],[.6,.55],[.5,.28],[.28,.08],[0,0]];for(let i=1;i<P.length;i++)for(let k=1;k<q.length;k++){const a=out(q,P[i-1][0]),b=out(q,P[i][0]),y=v=>2.85+v*.73,A=[a[k-1],a[k],b[k],b[k-1]],Y=[P[i-1][1],P[i-1][1],P[i][1],P[i][1]];K.quad(hide,...[3,2,1,0].map(n=>[A[n][0],y(Y[n]),A[n][1]]));}
    flat(mat("#5a524a",.42,.25,{emissive:"#4a3a2a",emissiveIntensity:.5}),[...q,...rev([[88.4,-15.8],[85.4,-35.4],[78.7,-56.1]])],2.84,{down:true});for(const a of walk(q,2.6,-1.2,1)){tube(body,warm2,a[0],2.82,a[1],.11,.05);}
    // It runs on inside, over the lobby side of the doors.
    const r=lobby.slice(1,4);flat(hide,[...r,...rev(out(r,-2.3))],3.5);flat(mat("#4b443d",.5,.2,{emissive:"#3a2c20",emissiveIntensity:.5}),[...r,...rev(out(r,-2.3))],3.02,{down:true});K.strip(hide,out(r,-2.3),3.02,.48,-.06,.05);{const q=out(r,-2.3),v=rev(q);K.wall(hide,v,3.02,3.5);}for(const a of walk(r,3.4,-1.3,2))tube(body,warm2,a[0],3,a[1],.1,.05);}
  {const q=[[66.4,78],[74.3,50.5]].map(v=>v);for(const a of walk(rev(q),4,1.4,1.5))tube(body,lamp,a[0]-0,5.67,a[1],.13,.06);}
  // Mats, queue posts and a directory in the lobby.
  for(const q of walk(lobby,7,-1.7,24))box(body,dim,q[0],.16,q[1],2.4,.04,2,face(q[2],q[3]));

  // ---- the way in for cars at the south-east corner: plain dark walls, a ceiling with strip lamps, a bollard at each side.
  {const q=[[-85.0,-77.55],[-78.1,-76.1],[-79.1,-71.65],[-86.0,-73.15]];K.wall(mat("#55524d",.88,.02),q,0,3.28);box(body,m.stone,-85.97,1.64,-72.98,.42,3.26,.24,-.21);box(body,mat("#3c3b38",.9,.02),-85.36,3.32,-75.16,4.4,.14,.8,1.347);flat(mat("#3c3b38",.9,.02),[...q,q[0]].slice(0,4),3.27,{down:true});for(const u of[1.6,4.4])box(body,lamp,-85.3+u,3.2,-75.2+u*.21,1.3,.07,.16,-.21);}

  // ---- the covered road: strip lamps, pipes and ducts under the halls, shutters and doors of the loading bays.
  const dark=mat("#50504d",.9,0),yellow=mat("#c9a63a",.7,.05);
  for(let x=-86;x<66;x+=6){const z=x<-40?28:x<20?34:32;box(body,lamp,x,7.62,z,1.5,.08,.16);box(body,lamp,x+3,7.62,z+6,1.5,.08,.16);}
  for(const[z,r]of[[25.6,.16],[26.2,.11],[26.7,.11]])beam(body,duct,[-84,7.35,z],[62,7.35,z+1.5],r*2);beam(body,duct,[-80,7.2,36.6],[30,7.2,44.4],.55);
  for(let x=-80;x<60;x+=4)box(body,dark,x,7.55,26.4,.12,.3,2);
  const bay=(x,z,a,w=4.6,h=4.3)=>{const c=Math.cos(a),s=Math.sin(a),b=(k,u,v,d,ww,hh,dd)=>box(body,k,x+c*u+s*d,v,z-s*u+c*d,ww,hh,dd,a);b(dark,0,h/2,-.02,w+.3,h+.15,.12);for(let y=.15;y<h-.2;y+=.24)b(shutter,0,y,.06,w,.2,.05);b(duct,0,h+.15,.22,w+.4,.5,.5);for(const u of[-w/2-.35,w/2+.35]){b(yellow,u,.5,.35,.16,1,.16);b(steel,u,2.4,.05,.1,.5,.1);}b(lamp,0,h+.75,.25,.9,.1,.2);};
  const S=[[-82.6,14.8],[-67.8,15.8],[-57.4,16.4],[-43.9,17.5],[-32.4,18.1],[-15.7,19.9],[21.1,22.1]];for(const q of walk(S,9.5,.08,5))bay(q[0],q[1],face(q[2],q[3]));
  const N=[[49.8,48.7],[36.8,47],[22.9,47.3]];for(const q of walk(N,9.5,.08,5))bay(q[0],q[1],face(q[2],q[3]));
  const N2=[[-27,44.1],[-40.9,42.1],[-52,41.4],[-81.2,39.7]];for(const q of walk(N2,13,.08,6)){bay(q[0],q[1],face(q[2],q[3]),3.2,3.2);}
  // Louvres and a service door in the stone foot of the west and east sides.
  const vent=(x,y,z,a,w,h)=>{const c=Math.cos(a),s=Math.sin(a);box(body,dark,x,y,z,w,h,.08,a);for(let v=-h/2+.08;v<h/2;v+=.14)box(body,shutter,x+s*.06,y+v,z+c*.06,w-.08,.035,.08,a);};
  for(const[x,y,z,a,w,h]of[[66.9,1.9,57,face(.96,.28),1.4,.8],[62.1,4,72.4,face(.96,.28),2.2,1],[-88,2.2,-62.5,face(-.98,-.2),2.4,1.1],[-95.5,2,6.3,face(-1,-.02),1.5,1.9],[-94.1,1.6,49,face(-1,-.05),1.2,2.1]])vent(x,y,z,a,w,h);

  // ---- the name in stone on the west drive, as photographed in October 2020.
  {const a=Math.atan2(.832,-.555),x=109.8,z=-45.1,c=Math.cos(a),s=Math.sin(a),at=(u,v,d)=>[x+c*u+s*d,v,z-s*u+c*d];
    const rock=mat("#dcd8d8",.7,.02);box(body,rock,...at(0,.78,0),8.85,1.6,.34,a);box(body,rock,...at(.1,.84,-.3),7.2,1.66,.26,a);box(body,mat("#4b4a48",.7,.05),...at(.1,1.7,-.3),7.2,.06,.26,a);
    const L=window.HK_PROPS.lettering({hk,seed:"hkcec"},K.detail),say=(text,font,weight,u,v,height,width,colour,depth,spacing)=>L({text,spacing,font,weight,at:[u,v,0],height,width,depth,off:.02,colour,side:"#4a2f22",turn:0});
    say("香港會議展覽中心","'PingFang HK','Noto Sans TC',sans-serif",500,.05,1.17,.47,7.3,"#6b4a3a",.05,.9);
    say("Hong Kong Convention and Exhibition Centre","'Gill Sans','Trebuchet MS',sans-serif",300,.05,.68,.27,7.3,"#3b2f2b",.04,.12);
    say("A Project by Hong Kong Trade Development Council","'Gill Sans','Trebuchet MS',sans-serif",400,1.75,.36,.13,3.6,"#3b2f2b",.02,.03);
    const g=new T.Group();g.position.set(...at(0,0,.171));g.rotation.y=a;body.add(g);L.finish(g);}
  // Boards on the square's side: a green one on the lowest terrace and a row of notices. The green one is lettered in
  // hkcec-marks.js; the print on the small ones cannot be read, so they have their place, size and colour and no words.
  {const a=face(-.53,.85);box(body,mat("#5f7332",.6,.02),-73.75,9.7,75.72,2.75,1.75,.12,a);for(const[u,w,h]of[[1.2,.7,.35],[2.9,.7,.4],[4.5,1.3,.75],[6,1.4,.75],[7.5,1.1,.75]])box(body,mat(u>7?"#5f7332":"#33465a",.6,.02),-79.7+u*.853+.03,3.75,69.7+u*.52-.1+.13,w,h,.05,a);}
  // Direction board over the west mouth of the covered road; its words cannot be read in the photographs, so it is blank.
  box(body,mat("#24508c",.5,.05),73.6,6.9,35,.14,1.1,7.2,-.16);

  rail.finish(body);
  // ---- on the flat roofs: fan units, ducts and a ladder behind the parapets.
  const unit=(x,y,z,w,h,d)=>{box(body,duct,x,y+h/2,z,w,h,d);for(let i=0;i<Math.floor(w/1.3);i++)tube(body,dark,x-w/2+.7+i*1.3,y+h+.03,z,.48,.06);for(let v=.25;v<h-.1;v+=.22)box(body,shutter,x,y+v,z,w+.05,.05,d+.05);};
  for(const[x,z]of[[-82,-30],[-82.5,-22],[-82,-6],[-80,6],[-79,-43],[-79,26]])unit(x,25.4,z,4,1.7,2.3);beam(body,duct,[-85.5,26,-50],[-86,26,24],.7);
  // Louvres in the plant rooms, and the white dish on the highest of them (June 2016).
  for(const[x,z,y,w]of[[-77.66,35,36,9],[-90.06,52,30.5,7]])vent(x,y,z,-Math.PI/2,w,2.2);
  {const o=new T.Mesh(new T.SphereGeometry(2.6,24,8,0,Math.PI*2,0,.72),mat("#e3e3de",.6,.02,{side:T.DoubleSide}));o.scale.set(1,.8,1);o.rotation.set(.15,0,-2.3);o.position.set(-74.6,42.2,34);body.add(o);tube(body,steel,-75.6,40.2,34,.12,2.4);beam(body,steel,[-75.6,41.2,34],[-78,42.6,34],.07);}
  for(const[x,z]of[[-70,71],[-64,76]])unit(x,33,z,3.2,1.4,2);
};
