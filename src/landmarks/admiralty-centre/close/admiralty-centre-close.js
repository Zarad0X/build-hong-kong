// Admiralty Centre, near: mullions, raised names, stair slots, the arcade on Drake Street, shops, bridges and roof plant.
// Lettering is what dated photographs show (January 2020, May 2023, May 2025, station hall May 2022); every other sign stays blank.
window.AdmiraltyCentreClose=k=>{
  const {T,hk,K,M,clad,rooms,over,grit,polish,E,rise,std,face,block,wall,beam,flat,walls,TOWERS,DOORS,LINKS,RUNS,ARCADE,A,G,aging,SLOT_W,SLOT_E,SLOT_S,NORTH,EAST,SOUTH,BOARD,tower,podium,shops,bridges,roof,group}=k;
  const lit=(color,glow=.5,more={})=>std(color,.8,0,{emissive:color,emissiveIntensity:glow,...more}),rnd=hk.rng(418);
  const see=std("#1c2426",.06,.1,{transparent:true,opacity:.2,depthWrite:false}),pale=std("#c3d2cf",.12,.1,{transparent:true,opacity:.3,depthWrite:false,side:T.DoubleSide});
  clad.glass(see,{sky:"#a9b7ba",up:"#82959c",town:"#2f3737",mirror:.24,pane:[1.3,3.2],at:[0,0],joint:0,tilt:.12,bow:.15,across:34,roofs:30});
  const lamp=new T.MeshBasicMaterial({color:"#fff1d6"}),bar_=std("#24292a",.5,.35),grid=std("#1b1f1f",.6,.3),dark=std("#121414",.9),kerb=std("#77746d",.92),white=std("#dcdcd6",.55),shade=std("#4b433c",.9);
  const inner=lit("#cfc4ae",.16),floor_=lit("#c9b995",.1),ceil=lit("#d8cfbd",.3),stair=lit("#c9c7bd",.12),dim=std("#6b665d",.85),dimmer=std("#4b4741",.9),stone_=clad.tile(std("#4d3c33",.3),{color:"#4d3c33",grout:"#2f2520",size:[900,900],joint:4,vary:.12,gloss:.5});
  const picture=(w,h,paint,more={})=>std("#fff",.5,0,{map:hk.canvas(w,h,paint),...more});
  const poster=(g,w,m,s0,s1,y0,y1,d)=>{const o=new T.Mesh(new T.PlaneGeometry(s1-s0,y1-y0),m);o.position.set(...w.at((s0+s1)/2,(y0+y1)/2,d));o.rotation.y=Math.atan2(w.n[0],w.n[1]);g.add(o);return o;};
  const serif='"Times New Roman","Noto Serif TC",Georgia,serif',song='"Songti TC","Noto Serif TC",serif',hei='"PingFang TC","Noto Sans TC",sans-serif',ariel="Arial,Helvetica,sans-serif";
  // A room seen from inside: floor, ceiling and whichever walls are not left out.
  function room(g,x0,x1,y0,y1,z0,z1,m,skip=""){
    const f=(c,mat,...q)=>skip.includes(c)||!mat||face(g,mat,z0>z1?q.reverse():q);     // z0 is the far end, whichever way that lies
    f("u",m.floor,[x0,y0,z1],[x1,y0,z1],[x1,y0,z0],[x0,y0,z0]);f("t",m.ceil,[x0,y1,z0],[x1,y1,z0],[x1,y1,z1],[x0,y1,z1]);
    f("b",m.back??m.wall,[x0,y0,z0],[x1,y0,z0],[x1,y1,z0],[x0,y1,z0]);f("f",m.front??m.wall,[x1,y0,z1],[x0,y0,z1],[x0,y1,z1],[x1,y1,z1]);
    f("w",m.wall,[x0,y0,z1],[x0,y0,z0],[x0,y1,z0],[x0,y1,z1]);f("e",m.wall,[x1,y0,z0],[x1,y0,z1],[x1,y1,z1],[x1,y1,z0]);
  }

  // ---- Towers: dark mullions from the glass foot to the crest; two rails and a gap at each storey, one thin transom.
  const o=K.out;
  const fin=(g,w,s,y0,y1)=>{const e=.034,out=.045;w.pane(g,bar_,s-e,s+e,y0,y1,out);for(const f of [1,-1]){const q=[w.at(s-e*f,y0,o-.01),w.at(s-e*f,y0,out),w.at(s-e*f,y1,out),w.at(s-e*f,y1,o-.01)];face(g,grid,f>0?q.reverse():q);}};
  for(const t of TOWERS)for(const w of t.walls){
    for(let i=0;i<=w.bays;i++)fin(tower,w,i*w.bay,K.glass,t.crest+.07);
    w.bar(tower,bar_,0,w.L,K.glass-.06,K.glass+.06,o,.05,false);
    for(let j=0;j<=t.storeys;j++){
      const y=t.band(j);
      w.pane(tower,dark,0,w.L,y-.1,y+.1,o-.025);
      w.bar(tower,bar_,0,w.L,y-.14,y-.075,o,.035,false);w.bar(tower,bar_,0,w.L,y+.075,y+.14,o,.035,false);
      if(j<t.storeys)w.bar(tower,bar_,0,w.L,y+.63*K.S-.025,y+.63*K.S+.025,o,.02,false);
    }
    w.bar(tower,bar_,0,w.L,K.glass+.63*0+.0,K.glass+.01,o,.03,false);
    for(const f of [1/3,2/3,1])w.bar(tower,bar_,0,w.L,t.head+(t.crest-t.head)*f-.05,t.head+(t.crest-t.head)*f+(f===1?.055:0),o,.025,false);
  }

  // ---- The name in raised metal letters: a dark side a little behind and below, the face picks up streaks of light.
  const name_=(w,s0,s1,y0,y1)=>{
    const px=2048,ph=Math.round(px*(y1-y0)/(s1-s0));
    const draw=tone=>hk.canvas(px,ph,(c,W,H)=>{
      const g=c.createLinearGradient(0,0,W,H*1.4);if(tone){for(let i=0;i<=24;i++)g.addColorStop(i/24,["#7d8286","#c9cccb","#5d6266","#f4f5f1","#969b9e","#e2e4e1"][(i*5+Math.floor(i/6))%6]);}
      c.fillStyle=tone?g:"#191b1e";c.textBaseline="alphabetic";
      const put=(text,x,width,font)=>{c.font=font;const m=c.measureText(text),up=m.actualBoundingBoxAscent,low=m.actualBoundingBoxDescent;c.save();c.translate(x,H*.04);c.scale(width/m.width,H*.92/(up+low));c.fillText(text,0,up);c.restore();};
      put("海富中心",0,W*.255,`700 ${ph}px ${song}`);put("ADMIRALTY",W*.31,W*.385,`700 ${ph}px ${serif}`);put("CENTRE",W*.735,W*.262,`700 ${ph}px ${serif}`);
    });
    const face_=std("#fff",.32,.12,{map:draw(true),transparent:true,alphaTest:.4}),back=std("#fff",.6,.2,{map:draw(false),transparent:true,alphaTest:.4});
    for(let i=0;i<4;i++)poster(podium,w,back,s0-.012*(4-i),s1-.012*(4-i),y0-.014*(4-i),y1-.014*(4-i),.03+i*.022);
    poster(podium,w,face_,s0,s1,y0,y1,.125);
  };
  {const n=walls[NORTH],e=walls[EAST],s=walls[SOUTH];name_(n,n.L/2-7.0,n.L/2+7.0,13.66,14.62);for(const w of [e,s])name_(w,w.L/2-6.55,w.L/2+6.55,5.26,6.24);}

  // ---- The picture board: a drawing made for this model (what hangs there changes).
  {const w=walls[BOARD],art=picture(1024,440,(c,W,H)=>{
      const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,"#6fa9d2");g.addColorStop(.62,"#d5e7ea");g.addColorStop(.63,"#5f8f9b");g.addColorStop(1,"#28596a");c.fillStyle=g;c.fillRect(0,0,W,H);
      const r=hk.rng(5);for(const [y,col,a] of [[272,"#8fb0ae",70],[276,"#5f8a83",44]]){c.fillStyle=col;c.beginPath();c.moveTo(0,H*.63);for(let x=0;x<=W;x+=16)c.lineTo(x,y-a*(.5+.5*Math.sin(x*.009+a))-14*r());c.lineTo(W,H*.63);c.fill();}
      c.strokeStyle="#ffffff55";c.lineWidth=2;for(let i=0;i<60;i++){const x=r()*W,y=H*(.66+.32*r());c.beginPath();c.moveTo(x,y);c.lineTo(x+20+60*r(),y);c.stroke();}
      c.fillStyle="#7d2f38";c.beginPath();c.moveTo(690,150);c.quadraticCurveTo(806,190,800,306);c.lineTo(690,306);c.fill();c.beginPath();c.moveTo(678,176);c.quadraticCurveTo(600,226,604,306);c.lineTo(678,306);c.fill();c.fillStyle="#3b2a22";c.beginPath();c.moveTo(580,316);c.lineTo(826,316);c.lineTo(796,344);c.lineTo(612,344);c.fill();c.fillRect(681,136,5,182);
    },{emissive:"#ffffff",emissiveIntensity:.06});
    poster(podium,w,art,.62,15.48,6.17,12.43,.235);
    for(const s of [.5,15.6-.09])w.bar(podium,std("#b9bcbb",.5,.4),s,s+.09,6.05,12.55,.2,.27);for(const y of [6.05,12.46])w.bar(podium,M.black,.5,15.6,y,y+.09,.2,.27);
    for(let s=1.6;s<15.5;s+=2.6){w.bar(podium,grid,s,s+.05,5.2,5.26,0,1.0);w.bar(podium,grid,s-.2,s+.25,5.16,5.36,.85,1.1);}
  }

  // ---- Podium roof edge: white frames with glass between them, set back from the cap; floodlights on the canopy.
  const parapet=(w,s0,s1)=>{const n=Math.max(1,Math.round((s1-s0)/1.55)),d=-.2;for(let i=0;i<=n;i++){const s=s0+(s1-s0)*i/n;w.bar(podium,white,s-.03,s+.03,K.cap,16.75,d-.03,d+.03,true,false);}
    w.bar(podium,white,s0,s1,16.7,16.77,d-.035,d+.035);w.bar(podium,white,s0,s1,15.82,15.87,d-.02,d+.02);w.pane(podium,pale,s0,s1,15.87,16.7,d);};
  for(const [i,a,b] of [[NORTH,.3,17.4],[8,.3,9.4],[BOARD,.6,16.4],[14,.3,6.1],[EAST,.4,17.1],[19,.3,6.1],[22,.3,8.1],[24,.3,7.6],[26,.3,7.9],[28,.3,7.8],[30,.3,8.3],[SOUTH,.3,16.8],[2,.2,6.7],[SLOT_E,.2,5.5]])parapet(walls[i],a,b);
  {const spots=[];for(const [i,step] of [[NORTH,3.4],[7,2.4],[8,2.3],[10,2.3],[BOARD,3],[EAST,3.4],[SOUTH,3.4]])for(let s=1.2;s<walls[i].L-.6;s+=step)spots.push(walls[i].at(s,K.canopy[1],.55));
    for(const [x,y,z] of spots){block(podium,grid,x-.03,x+.03,y,y+.42,z-.03,z+.03);block(podium,grid,x-.17,x+.17,y+.34,y+.56,z-.12,z+.12);}
    const post=new T.InstancedMesh(new T.BoxGeometry(.05,.55,.05),white,spots.length);spots.forEach(([x,y,z],i)=>post.setMatrixAt(i,new T.Matrix4().makeTranslation(x+.9,y+.27,z)));podium.add(post);}
  // a drip along the canopy's lower edge
  for(const w of k.lipWalls)w.bar(podium,shade,.0,w.L,K.canopy[0]-.05,K.canopy[0],-.12,.012,false);
  // the big galvanised duct on the east roof edge (2006 and 2025)
  {const zinc=clad.metal(std("#b4b7b5",.45,.5),{sky:"#d3d7d6",town:"#7f8482",across:60,roofs:30,matte:.5,panel:[1.1,2],joint:10,line:"#6d7170",vary:.08});
    block(roof,zinc,63.0,64.3,16.9,18.05,-8.6,-6.2);const pipe=(len,...at)=>{const m=new T.Mesh(new T.CylinderGeometry(.4,.4,len,16,1),zinc);m.position.set(...at);roof.add(m);return m;};pipe(5,63.65,17.55,-11.1).rotation.x=Math.PI/2;pipe(2.1,63.65,16.1,-13.6);const bend=new T.Mesh(new T.SphereGeometry(.42,14,10),zinc);bend.position.set(63.65,17.35,-13.55);roof.add(bend);for(const z of [-12.6,-10.6,-8.3,-6.5])for(const x of [63.3,64])block(roof,M.steel,x-.04,x+.04,K.roof,17.1,z-.04,z+.04);
    block(roof,M.grille,62.2,63.6,K.roof,16.5,-3.9,-1.6,"u");}

  // ---- Glass slots. Black frames; behind them floors, white zigzag stairs and lamps.
  const frame=(w,s0,s1,y0,y1,cols,rows,d=-.04)=>{
    w.pane(podium,see,s0,s1,y0,y1,d-.05);
    for(let i=0;i<=cols;i++){const s=s0+(s1-s0)*i/cols;w.bar(podium,M.black,Math.max(s0,s-.045),Math.min(s1,s+.045),y0,y1,d-.1,d+.03,true,false);}
    for(const y of rows)w.bar(podium,M.black,s0,s1,y-.05,y+.05,d-.1,d+.02,false);
  };
  const glow=(g,x0,x1,y,z,n)=>{for(let i=0;i<n;i++){const x=x0+(x1-x0)*(i+.5)/n;face(g,lamp,[[x-.14,y,z-.14],[x+.14,y,z-.14],[x+.14,y,z+.14],[x-.14,y,z+.14]]);}};
  {const w=walls[SLOT_E],x0=18.35,x1=23.75,z1=-15.3,z0=-11.2,m={floor:dim,ceil:dimmer,wall:dim};             // north-east: the zigzag stair
    frame(w,0,w.L,K.canopy[1],15.05,4,[4.6,7,9.2,11,13.2,15]);
    room(podium,x0,x1,4.3,15,z0,z1,m,"f");
    for(const [y,a,b] of [[4.3,x1-1,x0+1],[7,x0+1,x1-1],[9.7,x1-1,x0+1],[12.4,x0+1,x1-1]]){
      const z=-14.6,q=a<b?1:-1,n=15;
      for(let i=0;i<n;i++){const u0=a+(b-a)*i/n,u1=a+(b-a)*(i+1)/n,h=y+2.7*(i+1)/n;block(podium,stair,Math.min(u0,u1),Math.max(u0,u1),h-.17,h,z,z+1.5);}
      face(podium,stair,q>0?[[a,y-.2,z],[b,y+2.5,z],[b,y+2.7,z],[a,y+.12,z]].reverse():[[a,y-.2,z],[b,y+2.5,z],[b,y+2.7,z],[a,y+.12,z]]);
      face(podium,stair,[[a,y-.2,z],[a,y-.2,z+1.5],[b,y+2.5,z+1.5],[b,y+2.5,z]]);face(podium,stair,[[b,y-.2+2.7,z],[b,y+2.5,z+1.5],[a,y-.2,z+1.5],[a,y-.2,z]]);
      beam(podium,M.steel,[a,y+1,z],[b,y+3.7,z],.06);for(let i=0;i<=5;i++){const x=a+(b-a)*i/5,h=y+2.7*i/5;beam(podium,M.steel,[x,h,z],[x,h+1,z],.035);}
      const e0=q>0?x0:x1-1,e1=e0+1;block(podium,stair,e0,e1,y-.18,y,z,z0-.05);
    }
    for(const y of [7,9.7,12.4,14.95])glow(podium,x0+.6,x1-.6,y-.21,-12.2,3);
  }
  {const w=walls[SLOT_S],x0=-6.2,x1=-1.2,z1=22.7,z0=16.5,m={floor:floor_,ceil:dim,wall:dim,back:M.hallglass};        // south: lit floors behind glass
    frame(w,0,w.L,K.canopy[1],15.05,4,[4.6,7,9.6,11,13.4,15]);
    for(const [a,b] of [[4.6,6.75],[7,10.75],[11,15]]){room(podium,x0,x1,a,b,z0,z1,m,"f");glow(podium,x0+.4,x1-.4,b-.01,z1-1.6,3);glow(podium,x0+.4,x1-.4,b-.01,z1-4,3);block(podium,M.black,x0,x1,b,b+.25,z1-.5,z1);
      if(a>5){face(podium,pale,[[x0,a,z1-.45],[x1,a,z1-.45],[x1,a+1.05,z1-.45],[x0,a+1.05,z1-.45]]);beam(podium,M.steel,[x0,a+1.07,z1-.45],[x1,a+1.07,z1-.45],.06);}}
  }
  const chrome=std("#d9d3c5",.25,.2,{emissive:"#d9d3c5",emissiveIntensity:.14}),greenish=std("#9fd2b4",.3,0,{emissive:"#7fd6a4",emissiveIntensity:.35});
  const tube=(p,q,r)=>{const a=new T.Vector3(...p),d=new T.Vector3(...q).sub(a),o=new T.Mesh(new T.CylinderGeometry(r,r,d.length(),10,1),chrome);o.position.copy(a).addScaledVector(d,.5);o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),d.normalize());shops.add(o);};
  // Doors: a black frame, two glass leaves with long steel pulls, a push plate; the leaves shut within the wall.
  function doors(g,w,s0,s1,y0,y1,d,leaves=2,head=2.25){
    const n=leaves,b=(s1-s0)/n;
    w.pane(g,see,s0,s1,y0+.02,y1,d);
    for(let i=0;i<=n;i++){const s=s0+b*i;w.bar(g,M.black,Math.max(s0,s-.05),Math.min(s1,s+.05),y0,y1,d-.05,d+.05,true,false);}
    w.bar(g,M.black,s0,s1,y0+head,y0+head+.1,d-.05,d+.05,false);w.bar(g,M.steel,s0,s1,y0+.0,y0+.16,d-.04,d+.04,false);
    for(let i=0;i<n;i++){const s=i%2?s0+b*i+.12:s0+b*(i+1)-.12;w.bar(g,M.steel,s-.018,s+.018,y0+.75,y0+1.65,d+.07,d+.105);for(const y of [.8,1.6])w.bar(g,M.steel,s-.012,s+.012,y0+y-.02,y0+y+.02,d,d+.08);}
  }
  // North-west slot: the public way from the Tamar bridge into the mall (open since September 2024).
  {const w=walls[SLOT_W],z1=-15.3,z0=-5;
    frame(w,0,1.4,7,15.05,1,[7.05,9.7,11,13.2,15]);frame(w,5.5,w.L,7,15.05,1,[7.05,9.7,11,13.2,15]);frame(w,1.4,5.5,9.75,15.05,3,[9.8,11,13.2,15]);frame(w,0,w.L,K.canopy[1],7,4,[4.6]);
    block(podium,floor_,-5.1,-.8,6.85,7,-16,-15.2);doors(podium,w,1.4,5.5,7,9.75,-.08,4,2.3);
    room(podium,-6.3,.4,7,10.4,z0,z1,{floor:floor_,ceil,wall:inner,back:M.hallglass},"f");room(podium,-6.3,.4,10.8,15,-11,z1,{floor:floor_,ceil,wall:inner},"f");
    for(const z of [-13.6,-11,-8.4])glow(podium,-5.6,-.3,10.38,z,4);for(const z of [-13.4])glow(podium,-5.6,-.3,14.98,z,3);
    block(podium,M.black,-6.35,.45,10.4,10.8,z1-.0,z1+.3);
    for(const x of [-6.28,.32])poster(podium,wall(x<-1?[x,z1+1.2]:[x,z0+.4],x<-1?[x,z0+.4]:[x,z1+1.2]),shopfront(x<-1?1:2),.3,8.2,7.1,9.9,.02);
  }
  room(podium,-6.3,.4,4.3,6.85,-11,-15.3,{floor:floor_,ceil,wall:inner},"f");glow(podium,-5.6,-.3,6.83,-13.4,3);
  function shopfront(seed){return picture(768,272,(c,w,h)=>{const r=hk.rng(seed*77);for(let i=0;i<3;i++){const x=i*w/3;c.fillStyle=["#e8dcc0","#cfd8d2","#e4cfc0"][(i+seed)%3];c.fillRect(x,0,w/3,h);c.fillStyle=["#7d3a34","#35565b","#6b5a34"][(i+seed)%3];c.fillRect(x+6,8,w/3-12,40);
      c.fillStyle="#fff4d8";c.fillRect(x+16,62,w/3-32,170);for(let j=0;j<26;j++){c.fillStyle=["#9b5b44","#c99a4e","#5f7a6d","#d9c9a6","#6e7f94"][Math.floor(r()*5)];const y=84+Math.floor(r()*4)*38;c.fillRect(x+22+r()*(w/3-64),y+30-24*r(),14+12*r(),24);}for(let j=0;j<4;j++){c.fillStyle="#8a7a62";c.fillRect(x+18,114+j*38,w/3-36,4);}c.fillStyle="#3c3a38";c.fillRect(x,0,5,h);c.fillRect(x,h-26,w/3,26);}
    },{emissive:"#ffffff",emissiveIntensity:.18});}
  // South doors at the footbridges, each with a lit lobby and shops behind.
  for(const d of DOORS){
    const w=walls[d.i],x=w.at(d.s,0)[0],z=w.at(d.s,0)[2],h=d.w/2;
    w.jamb(podium,M.black,d.s0,d.s1,d.y0,d.y1,-.35);doors(podium,w,d.s0,d.s1,d.y0,d.y1,-.3,d.w>3.3?4:3);
    room(podium,x-h-.6,x+h+.6,7,9.9,z-7,z-.36,{floor:floor_,ceil,wall:inner,back:M.hallglass},"f");for(const e of [1.2,3.2,5.2])glow(podium,x-h,x+h,9.88,z-e,3);
    w.bar(podium,M.black,d.s0-.1,d.s1+.1,d.y1,d.y1+.12,-.1,.05);
  }

  // ---- The three short bridges: slab, side girders, white railings, posts and a flat roof with lamps under it.
  const tread=std("#8d8a83",.95);
  // The footbridges are laid with small, nearly square blocks in two greys (March 2013, January 2020).
  let blocks_;const PAVING=()=>blocks_??=clad.tile(std("#8a7b68",.92),{color:"#8a7b68",second:"#72675a",share:.42,grout:"#4a443c",size:[205,200],joint:6,vary:.13,gloss:.02});
  for(const l of LINKS){
    const a=l.x-l.w/2,b=l.x+l.w/2,z0=l.z0+.02,z1=l.z1,n=Math.max(2,Math.round((z1-z0)/3.2));
    face(bridges,tread,[[a,K.deck+.025,z1],[b,K.deck+.025,z1],[b,K.deck+.025,z0],[a,K.deck+.025,z0]]);
    for(const x of [a+.08,b-.08]){
      for(const y of [7.12,8.08,8.2])beam(bridges,M.rail,[x,y,z0],[x,y,z1],y>8.1?.07:.045);
      for(let z=z0+.12;z<z1;z+=.13)beam(bridges,M.rail,[x,7.12,z],[x,8.08,z],.022);
      for(let i=0;i<=n;i++){const z=z0+.1+(z1-z0-.2)*i/n;block(bridges,l.solid?white:M.steelblue,x-.07,x+.07,K.deck,10.05,z-.07,z+.07,"tu");}
      block(bridges,l.solid?white:M.steelblue,x-.09,x+.09,9.88,10.05,z0,z1);
    }
    for(let i=0;i<=n;i++){const z=z0+.1+(z1-z0-.2)*i/n;block(bridges,M.black,a,b,9.92,10.05,z-.06,z+.06);if(i<n)glow(bridges,l.x-.4,l.x+.4,10.0,z+(z1-z0)/n/2,1);}
  }

  // ---- Harcourt Road escalators, near: steps, glass sides, handrails, comb plates; arms with claws under the striped glass.
  {const R=rise,run=E.foot-E.top,n=30,tilt=[],claws=[],q=(m,...p)=>face(R,m,p),plate_=clad.metal(std("#9a9c9a",.4,.4),{sky:"#b9bdbc",town:"#6d7070",across:30,roofs:20,matte:.6,ribs:{pitch:40,width:26,depth:8,run:"across",behind:.4}}),paving=PAVING();
    const top=(m,s0,s1,d0,d1,y)=>q(m,E.at(s0,y,d0),E.at(s1,y,d0),E.at(s1,y,d1),E.at(s0,y,d1));
    top(paving,.76,1.5,-1.7,1.7,K.deck+.03);
    for(const c of [-.86,.86]){
      top(plate_,1.5,E.top+.02,c-.52,c+.52,K.deck+.03);top(plate_,E.foot-.05,E.foot+1.2,c-.52,c+.52,.03);
      for(let i=0;i<n;i++){const s0=E.top+run*i/n,s1=E.top+run*(i+1)/n,y0=K.deck*(1-i/n),y1=K.deck*(1-(i+1)/n);top(dark,s0,s1,c-.5,c+.5,y1+.02);q(plate_,E.at(s0,y1+.02,c+.5),E.at(s0,y1+.02,c-.5),E.at(s0,y0+.02,c-.5),E.at(s0,y0+.02,c+.5));
        q(plate_,E.at(s0,y0+.02,c-.5),E.at(s0,y0+.02,c+.5),E.at(s0,y1+.02,c+.5),E.at(s0,y1+.02,c-.5));top(tread,s0+.02,s1,c-.48,c+.48,y1+.06);}
      for(const d of [c-.62,c+.62]){
        E.slab(M.steel,1.5,E.top,E.step,d-.1,d+.1,-.05,.16);E.slab(M.steel,E.top,E.foot,E.step,d-.1,d+.1,-.05,.2);E.slab(M.steel,E.foot,E.foot+1.2,()=>0,d-.1,d+.1,0,.16);
        const path=[[1.35,K.deck+.55],[1.35,K.deck+.95],[E.top,K.deck+1.0],[E.foot,1.0],[E.foot+1.35,.95],[E.foot+1.35,.5]];
        for(let i=0;i<path.length-1;i++)beam(R,M.black,E.at(...path[i],d),E.at(...path[i+1],d),.075);
        for(const [s0,s1] of [[1.4,E.top],[E.top,E.foot],[E.foot,E.foot+1.3]])q(pale,E.at(s0,E.step(s0)+.16,d),E.at(s1,E.step(s1)+.16,d),E.at(s1,E.step(s1)+.96,d),E.at(s0,E.step(s0)+.96,d));
      }
    }
    // glass rails of the landing, bollards at the foot
    for(const d of [-1.72,1.72]){q(pale,E.at(.8,K.deck,d),E.at(1.5,K.deck,d),E.at(1.5,K.deck+1.1,d),E.at(.8,K.deck+1.1,d));beam(R,M.steel,E.at(.8,K.deck+1.12,d),E.at(1.5,K.deck+1.12,d),.06);}
    for(const d of [-1.3,0,1.3]){const p=E.at(E.foot+2.6,0,d);block(R,M.steel,p[0]-.06,p[0]+.06,0,.95,p[2]-.06,p[2]+.06,"u");}
    // arms that taper outwards, lamps under every other one, four claws to an arm
    for(let s=1.1,i=0;s<E.end-.2;s+=1.42,i++){const y=E.roof(s);
      beam(R,E.M.girder,E.at(s,y-.12,-1.9),E.at(s,y+.02,-.1),.2);beam(R,E.M.girder,E.at(s,y+.06,-.1),E.at(s,y+.24,1.55),.12);
      if(i%2)beam(R,lamp,E.at(s,y-.09,.2),E.at(s,y+.02,1.2),.07);
      for(const d of [-1.7,-.6,.5,1.45])for(const e of [-.14,.14])claws.push(E.at(s+e,E.roof(s+e)+.12+.3*(d+2.25)/3.95-.06,d));}
    const claw=new T.InstancedMesh(new T.CylinderGeometry(.055,.03,.12,10),M.steel,claws.length);claws.forEach((p,i)=>claw.setMatrixAt(i,new T.Matrix4().makeTranslation(...p)));R.add(claw);
    for(const [a,b] of E.runs)for(const [d,o] of [[-2.25,.10],[1.7,.40]])beam(R,E.M.girder,E.at(a,E.roof(a)+o,d),E.at(b,E.roof(b)+o,d),.06);
  }

  // ---- Street walls: every opening has a frame and something behind it.
  const shutter=clad.metal(std("#8f8b82",.55,.3),{sky:"#aaa69c",town:"#6f6b63",across:26,roofs:26,matte:.55,ribs:{pitch:84,width:64,depth:14,run:"across",behind:.45},vary:.04});
  const steelDoor=std("#3b322d",.5,.25),blank=std("#5c1f22",.5),notice=picture(128,160,(c,w,h)=>{c.fillStyle="#ecebe4";c.fillRect(0,0,w,h);c.fillStyle="#8b2b2b";c.fillRect(8,8,w-16,20);c.fillStyle="#666";for(let y=40;y<h-12;y+=13)c.fillRect(14,y,w-28-((y*7)%31),4);});
  const plate=(text,fg,bg,font,w=512,h=128,oval)=>picture(w,h,(c,W,H)=>{c.clearRect(0,0,W,H);c.fillStyle=bg;if(oval){c.beginPath();c.roundRect(4,4,W-8,H-8,H*.42);c.fill();c.strokeStyle=fg;c.lineWidth=H*.05;c.stroke();}else c.fillRect(0,0,W,H);if(!text)return;c.fillStyle=fg;c.textAlign="center";c.textBaseline="middle";c.font=font;c.fillText(text,W/2,H*.53,W*.86);},{transparent:Boolean(oval),emissive:"#ffffff",emissiveIntensity:.12});
  const floorCave=clad.tile(std("#6d655b",.4),{color:"#6d655b",grout:"#443f39",size:[600,600],joint:4,vary:.05,gloss:.3});
  let turn=0,caves=0;const olive=std("#4d4a35",.6),navy=std("#2c3a44",.55);
  for(const [key,runs] of Object.entries(RUNS)){
    const w=walls[key];
    for(const [a,b,y0,y1,kind] of runs){
      const d=-G-.16;
      if(kind!=="bay")w.jamb(shops,stone_,a,b,y0,y1,d-.1,y0>0,-G);
      if(kind==="shop"){
        const which=turn++%5,film=which===2;                              // shelves, film on the glass, tables: no two neighbours alike
        w.pane(shops,[M.hallglass,M.office_,M.film,M.warm_,M.dim_][which],a,b,y0,y1,d);const n=Math.max(2,Math.round((b-a)/1.5));
        for(let i=0;i<=n;i++){const s=a+(b-a)*i/n;w.bar(shops,M.steel,Math.max(a,s-.03),Math.min(b,s+.03),y0,y1,d,d+.06,true,false);}
        for(const y of [y0,Math.min(2.45,y1-.4),y1-.06])w.bar(shops,M.steel,a,b,y,y+.06,d,d+.055,false);
        w.bar(shops,[blank,shade,shade,olive,navy][which],a-.15,b+.15,y1+.06,y1+.58,-G,-G+.12);                             // fascia; names are not known, so blank
        if(y0<.2)for(const e of [-.12,.12]){const s=a+(b-a)*(.5+(which%3-1)*.5/n*(n%2?1:2)*(n>3?1:0))+e;w.bar(shops,M.steel,s-.015,s+.015,.85,1.7,d+.06,d+.1);}
      }else if(kind==="grille"){w.pane(shops,turn++%2?M.grille:shutter,a,b,y0,y1,d);w.bar(shops,M.black,a,b,y1-.07,y1,d,d+.06,false);}
      else if(kind==="door"){w.pane(shops,steelDoor,a,b,0,y1,d);const m=(a+b)/2;w.pane(shops,dark,m-.012,m+.012,.02,y1-.04,d+.004);for(const e of [-.1,.1]){w.bar(shops,M.steel,m+e-.02,m+e+.02,.95,1.2,d,d+.05);}
        poster(shops,w,notice,a+.18,a+.46,1.45,1.8,d+.006);if(b-a>1.4)poster(shops,w,notice,b-.42,b-.2,1.5,1.78,d+.006);}
      else if(kind==="plate"){w.pane(shops,shutter,a,b,y0,y1,d);}
      else if(kind==="cave"){ // most shop fronts stand back in the dark under the canopy (January 2020, May 2018)
        const D=1.25,n_=caves++,e=w.at(a,0,-G),f=w.at(b,0,-G),i=w.at(a,0,-G-D),j=w.at(b,0,-G-D),up=(p,y)=>[p[0],y,p[2]],q=(m,...p)=>face(shops,m,p),v=wall([i[0],i[2]],[j[0],j[2]]);
        q(floorCave,up(e,.03),up(f,.03),up(j,.03),up(i,.03));q(floorCave,up(i,.03),up(j,.03),up(f,.03),up(e,.03));q(shade,up(e,y1),up(i,y1),up(j,y1),up(f,y1));q(shade,up(f,y1),up(j,y1),up(i,y1),up(e,y1));
        for(const [m,n] of [[e,i],[f,j]]){q(stone_,m,n,up(n,y1),up(m,y1));q(stone_,n,m,up(m,y1),up(n,y1));}   // solid cheeks: nothing shows past the door
        const g=[M.cafe,M.dim_,M.office_,M.warm_,M.cool][n_%5],door=n_%2?.9:v.L-2.7;v.pane(shops,shade,0,v.L,2.75,y1);v.pane(shops,g,0,v.L,.3,2.75,-.02);v.pane(shops,stone_,0,v.L,0,.3);
        for(let s=0;s<=v.L+.01;s+=v.L/Math.round(v.L/1.7))v.bar(shops,M.black,Math.max(0,s-.03),Math.min(v.L,s+.03),.3,2.75,-.02,.05,true,false);
        v.pane(shops,g,door,door+1.8,.02,2.4,.06);for(const s of [door,door+.9,door+1.8])v.bar(shops,M.steel,s-.03,s+.03,0,2.45,.06,.11,true,false);v.bar(shops,M.steel,door,door+1.8,2.38,2.45,.06,.11,false);for(const s of [.8,1])v.bar(shops,M.steel,door+s-.015,door+s+.015,.85,1.6,.12,.16);
        for(let s=.7;s<v.L;s+=1.5){const p=v.at(s,y1-.012,.65);face(shops,lamp,[[p[0]-.08,p[1],p[2]-.08],[p[0]+.08,p[1],p[2]-.08],[p[0]+.08,p[1],p[2]+.08],[p[0]-.08,p[1],p[2]+.08]]);}
      }else{ // a covered bay: vehicles stop in it, with a tiled back wall, doors and a few lamps
        const D=7.5,e=w.at(a,0,-G),f=w.at(b,0,-G),i=w.at(a,0,-G-D),j=w.at(b,0,-G-D),q=(m,...p)=>face(shops,m,p),up=(p,y)=>[p[0],y,p[2]];
        const back=M.bay_??=clad.tile(std("#8d8478",.5),{color:"#8d8478",grout:"#5b544b",size:[300,300],joint:6,vary:.07,gloss:.3}),soot=lit("#544d46",.05);
        q(tarmac(),up(e,.014),up(f,.014),up(j,.014),up(i,.014));q(tarmac(),up(i,.014),up(j,.014),up(f,.014),up(e,.014));q(soot,up(e,y1),up(i,y1),up(j,y1),up(f,y1));q(soot,up(f,y1),up(j,y1),up(i,y1),up(e,y1));
        q(back,j,i,up(i,y1),up(j,y1));q(back,i,e,up(e,y1),up(i,y1));q(back,f,j,up(j,y1),up(f,y1));
        const v=wall([i[0],i[2]],[j[0],j[2]]);v.bar(shops,steelDoor,1,2.6,0,2.2,0,.05);v.pane(shops,M.hallglass,3.2,v.L-.4,.4,2.7,.03);for(const y of [.4,2.66])v.bar(shops,M.steel,3.2,v.L-.4,y,y+.05,0,.07,false);
        for(const t of [.3,.7]){const s=a+(b-a)*t;for(const u of [2,5]){const p=w.at(s,y1-.01,-G-u);face(shops,lamp,[[p[0]-.6,p[1],p[2]-.07],[p[0]+.6,p[1],p[2]-.07],[p[0]+.6,p[1],p[2]+.07],[p[0]-.6,p[1],p[2]+.07]]);}}
      }
    }
  }
  function tarmac(){return M.tar??=std("#55534f",.95);}
  // names that dated photographs show on Harcourt Road (January 2020)
  {const w=walls[12],m=picture(384,240,(c,W,H)=>{c.clearRect(0,0,W,H);const o=(d,r,f)=>{c.fillStyle=f;c.beginPath();c.roundRect(d,d,W-2*d,H-2*d,r);c.fill();};o(4,86,"#dd7a2a");o(24,70,"#3a2a22");o(31,64,"#dd7a2a");c.fillStyle="#3a2a22";c.beginPath();c.roundRect(54,56,W-108,H-104,36);c.fill();c.fillStyle="#e8873a";c.textAlign="center";c.textBaseline="middle";c.font=`900 84px ${hei}`;c.fillText("大家樂",W/2,H*.52,W*.62);},{transparent:true,alphaTest:.3,emissive:"#ffffff",emissiveIntensity:.3});
    m.emissiveMap=m.map;poster(shops,w,m,3.45,5.6,1.1,2.45,-G+.02);
    // beside it a dark opening with a few steps up and two handrails
    const v=walls[10];for(let i=0;i<6;i++){const p=v.at(1.2,0,-G-2-i*.3),q_=v.at(5.6,0,-G-2-i*.3);block(shops,dark,Math.min(p[0],q_[0]),Math.max(p[0],q_[0]),0,.16*(i+1),p[2],p[2]+.3,"u");block(shops,M.steel,Math.min(p[0],q_[0]),Math.max(p[0],q_[0]),.16*(i+1)-.03,.16*(i+1)+.012,p[2]-.012,p[2]+.03,"us");}
    for(const x of [1.6,3.6]){const p=[v.at(x,.92,-G-1.6),v.at(x,1.9,-G-3.8)];tube(...p,.028);for(const e of p)tube(e,[e[0],Math.max(0,e[1]-.92),e[2]],.024);}}
  {const m=picture(384,112,(c,W,H)=>{c.clearRect(0,0,W,H);c.fillStyle="#f0261a";c.textAlign="center";c.textBaseline="middle";c.font=`900 118px ${ariel}`;c.fillText("KFC",W/2,H*.55);},{transparent:true,alphaTest:.3,emissive:"#ff2a1c",emissiveIntensity:.55});m.emissiveMap=m.map;const w=walls[8];w.bar(shops,M.black,4.7,9.3,3.42,3.98,-G,-G+.08);poster(shops,w,m,5.2,7.0,3.45,3.95,-G+.1);}
  for(const [i,s] of [[EAST,11.55],[EAST,5.7],[12,10.05],[12,13.0],[12,7.2],[14,.4]])poster(shops,walls[i],notice,s-.16,s+.16,1.4,1.8,-G+.008);

  // ---- The arcade on Drake Street: open between white columns, eight dark steps up to a lit hall.
  {const S=4.02,steps=8,rise=A.floor/steps,go=.32,black_=clad.tile(std("#26221f",.3),{color:"#26221f",grout:"#110f0e",size:[900,1500],joint:4,vary:.2,gloss:.12}),nose=std("#b4b3ad",.35,.3,{emissive:"#b4b3ad",emissiveIntensity:.10});
    const warm=(c,e)=>std(c,.95,0,{emissive:c,emissiveIntensity:e}),granite=clad.tile(warm("#86694c",.32),{color:"#86694c",grout:"#62523c",size:[2400,2400],joint:8,vary:.05,gloss:.02}),marble=clad.tile(warm("#9c7640",.22),{color:"#9c7640",grout:"#74582f",size:[800,800],joint:3,vary:.05,gloss:.06});
    const panel=clad.tile(warm("#bd9c78",.32),{color:"#bd9c78",grout:"#8b6f4b",size:[2400,866.667],joint:5,at:[-3.4,-3.1],vary:.05,gloss:.05}),mat=clad.tile(std("#57493a",.97,0,{emissive:"#57493a",emissiveIntensity:.45}),{color:"#57493a",grout:"#4f4335",size:[1800,1800],joint:3,vary:.03,gloss:0}),trim=std("#cfc6b4",.3,.2,{emissive:"#cfc6b4",emissiveIntensity:.3}),seam=std("#8f8674",.4,.2,{emissive:"#8f8674",emissiveIntensity:.2});
    // it mirrors softly: the lit floor within, daylight beyond the edge on the street, a pool round each lamp
    over(panel,"sheen",`vec3 r=reflect(ov,normalize(on+vec3(cHash(floor((op-vec2(-3.4,-3.1))/vec2(2.4,.8667)))-.5,0.,cHash(floor((op-vec2(-3.4,-3.1))/vec2(2.4,.8667))+5.)-.5)*.03));vec2 g=abs(fract((op+vec2(4.6,4.4))/vec2(2.4,2.6)+.5)-.5)*vec2(2.4,2.6);outgoingLight*=(.84+.30*exp(-dot(g,g)*1.3))*mix(1.18,.70,smoothstep(6.,20.,hkPos.z));
      float t=hkPos.y/max(-r.y,.03);vec2 q=hkPos.xz+r.xz*t;float out_=smoothstep(-2.,7.,q.y-(27.-.46*max(0.,q.x-16.))),fr=.16+.60*pow(1.-min(1.,abs(dot(on,ov))),2.4);outgoingLight=mix(outgoingLight,mix(vec3(.36,.235,.115)*(.80+.35*cWave(q*vec2(.30,.12))),vec3(.60,.62,.62),out_*.4)*cDay,fr);`);
    over(granite,"pebbles",`vec2 P=hkPos.xz;float chip=0.,px=max(ow.x,ow.y)*.8;for(int i=0;i<2;i++){float z=i==0?.010:.024;vec2 q=P/z,c=floor(q),id=c;float best=9.;for(int k=0;k<9;k++){vec2 o=c+vec2(float(k%3)-1.,float(k/3)-1.),p=o+vec2(cHash(o),cHash(o+17.))-q;float d=dot(p,p);if(d<best){best=d;id=o;}}
      float h=cHash(id+31.);chip+=(1.-smoothstep(.35,1.1,px/z))*(h<.16?-.42:h>.84?.40:(h-.5)*.35)*(i==0?.8:1.);}outgoingLight*=1.+.8*chip;`);
    // looped pile of the entrance mats
    over(mat,"pile",`vec2 P=hkPos.xz;float px=max(ow.x,ow.y),a=1.-smoothstep(.25,.8,px/.014),b=1.-smoothstep(.25,.8,px/.05);vec2 c=floor(P/.014);outgoingLight*=1.+a*(.30*sin(P.x*448.8)*sin(P.y*448.8)+.38*(cHash(c)-.5))+b*.24*(cHash(floor(P/vec2(.05,.10)))-.5);`);over(marble,"polish",polish(.85));over(black_,"polish-dark",polish(.10));
    const cream=clad.tile(warm("#c9b48c",.28),{color:"#c9b48c",grout:"#9c8d72",size:[1100,1300],joint:5,vary:.03,gloss:.12});over(cream,"polish-wall",polish(.12));
        const ground=[[-6.3,22.8],[-1.1,22.8],[-1.1,27.8],[16.05,27.8],[16.05,23.85],[24.7,23.85],[24.7,20.2],[32.8,20.2],[32.8,16.3],[40.97,16.3],[40.97,12.4],[48.9,12.4],[48.9,8.95],[57.35,8.95],[57.35,A.east],[40.97,A.east],[40.97,8.6],[24.7,8.6],[24.7,13.4],[-6.3,13.4]];
    for(const p of [[...ground.slice(0,10),[40.97,15.1],[24.7,15.1],...ground.slice(18)],ground.slice(10,16)]){flat(shops,granite,[...p].reverse(),.012);flat(shops,granite,p,.012);}   // brick between
    // a course of dark red brick between the granite and the pavers outside (June 2021)
    {const band=std("#7c4336",.92);for(let i=1;i<14;i++){const p=ground[i],q=ground[i+1],w=p[0]<q[0]?wall(p,q):wall(q,p);for(const f of [1,-1]){const a=[w.at(0,.04,0),w.at(w.L,.04,0),w.at(w.L,.04,-.42),w.at(0,.04,-.42)];face(shops,band,f>0?a:a.reverse());}}}
    const whole=[...ground.slice(0,14),[57.35,A.back],[-6.3,A.back]];flat(shops,panel,whole,S-.004,false);flat(shops,panel,[...whole].reverse(),S-.004,false);
    // floors of the hall and the two flights
    const up=(x0,x1,z0,z1,m,y)=>face(shops,m,[[x0,y,z1],[x1,y,z1],[x1,y,z0],[x0,y,z0]]);
    for(const [x0,x1,z] of A.step){
      for(let i=0;i<steps;i++){const y=rise*(i+1),zz=z-go*i;face(shops,black_,[[x0,y-rise,zz],[x1,y-rise,zz],[x1,y,zz],[x0,y,zz]]);up(x0,x1,zz-go,zz,black_,y);block(shops,nose,x0,x1,y-.024,y+.022,zz-.03,zz+.022,"b");}
      if(x0>0)up(x0,x1,A.back,z-go*steps,marble,A.floor);else for(const [a,b,c,d] of [[x0,3.6,A.back,z-go*steps],[11.6,x1,A.back,z-go*steps],[3.6,11.6,A.back,-1.6],[3.6,11.6,5.6,z-go*steps]])up(a,b,c,d,marble,A.floor);
      for(let x=x0+3.2;x<x1-2;x+=7.4)for(const e of [0]){const p=t=>[x+e,rise+t*(A.floor-rise)+.92,z-.1-t*go*(steps-1)];beam(shops,M.steel,p(-.14),p(1.12),.05);for(const t of [0,.5,1]){const q=p(t);beam(shops,M.steel,q,[q[0],q[1]-.92,q[2]],.045);}beam(shops,M.steel,p(1.12),[x,A.floor,p(1.12)[2]],.045);const f=p(-.14);beam(shops,M.steel,f,[f[0],0,f[2]],.045);}
    }
    // walls: west side and back with shops, a pale tiled wall between them
    let lot=0;const side=(p,q,parts)=>{const w=wall(p,q);let s=0;for(const [a,b,kind] of [...parts,[w.L,w.L]]){if(a>s)w.pane(shops,cream,s,a,0,S);if(b>a){
          w.pane(shops,cream,a,b,3.35,S);const y=kind==="low"?0:A.floor;if(kind!=="low")w.pane(shops,cream,a,b,0,y+.1);
          w.pane(shops,kind==="low"?M.hallglass:[M.office_,M.warm_,M.cafe,M.office_,M.warm_][lot++%5],a,b,y+(y?.1:0),3.35,-.08);const n=Math.max(2,Math.round((b-a)/1.7));for(let i=0;i<=n;i++){const t=a+(b-a)*i/n;w.bar(shops,M.steel,Math.max(a,t-.025),Math.min(b,t+.025),y,3.35,-.08,-.02,true,false);}w.bar(shops,M.steel,a,b,3.28,3.35,-.08,-.01,false);}s=b;}return w;};
    side([-6.3,A.back],[-6.3,22.8],[[1.2,7.3,"hall"],[8.8,16.2,"hall"],[20.2,28,"low"]]);
    const rear=side([40.97,A.back],[-6.3,A.back],[[1.6,14.2,"hall"],[17.6,24.8,"hall"],[38.8,45.8,"hall"]]);
    side([40.97,8.6],[40.97,A.back],[[6.6,12.6,"hall"]]);
    block(shops,cream,40.99,41.17,0,S,A.east,8.6,"tu");   // the end of that wall, seen from the east
    // the lit advertising screen on the east wall (January 2023); what it shows changes, so only colour
    {const m=picture(512,192,(c,W,H)=>{const g=c.createLinearGradient(0,0,W,H);g.addColorStop(0,"#1c4fb0");g.addColorStop(.5,"#58a8e6");g.addColorStop(1,"#1a2f7c");c.fillStyle=g;c.fillRect(0,0,W,H);c.strokeStyle="rgba(240,160,150,.7)";c.lineWidth=9;for(let i=0;i<4;i++){c.beginPath();c.ellipse(W*.6,H*1.1,60+i*46,50+i*34,0,0,7);c.stroke();}},{emissive:"#ffffff",emissiveIntensity:.75});m.emissiveMap=m.map;
      const w=wall([40.97,8.6],[40.97,A.back]);w.pane(shops,m,6.6,12.6,A.floor+.1,3.3,.03,[[1,0],[0,0],[0,1],[1,1]]);}
    block(shops,cream,24.55,24.7,0,A.floor+.02,5.9,13.4);
    beam(shops,M.steel,[24.72,2.22,13.3],[24.72,2.22,8.7],.05);for(const z of [13.3,11,8.7])beam(shops,M.steel,[24.72,A.floor,z],[24.72,2.22,z],.045);
    const front=side([57.35,8.95],[57.35,A.east],[]),eastern=side([57.35,A.east],[40.97,A.east],[[.7,7.6,"low"],[8.6,15.7,"low"]]);
    // solid backs to those walls: nothing behind them is ever seen through
    block(shops,shade,-6.74,-6.62,-.012,S,-6.3,22.6,"tu");block(shops,shade,-6.7,57.2,-.012,S,-6.42,-6.3,"tu");
    // the ceiling steps up in long trays edged with metal (January 2023, May 2022)
    for(const [x0,x1,z0,z1] of [[-3.4,1.4,-3.1,12.5],[3.8,11,7.3,12.5],[13.4,23,-3.1,12.5],[25.4,39.8,-3.1,7.3],[1.4,13.4,17.7,22.9],[18.2,30.2,15.1,17.7]])for(const [d,h] of [[0,.012],[.045,.009]]){const a=x0+d,b=x1-d,c=z0+d,e=z1-d;
      for(const [p,q,r,s] of [[a,b,c,c+.045],[a,b,e-.045,e],[a,a+.045,c+.045,e-.045],[b-.045,b,c+.045,e-.045]])block(shops,d?seam:trim,p,q,S-h,S-.006,r,s,"t");}
    // downlights in rows, as in 2021 and 2023
    {const spots=[];const inside=(x,z)=>{let on=false;for(let i=0,j=whole.length-1;i<whole.length;j=i++){const [a,b]=whole[i],[c,d]=whole[j];if((b>z)!==(d>z)&&x<(c-a)*(z-b)/(d-b)+a)on=!on;}return on;};
      for(let x=-4.6;x<57;x+=2.4)for(let z=-4.4;z<27;z+=2.6)if(inside(x,z)&&inside(x+.5,z)&&inside(x,z+.6))spots.push([x,z]);
      const disc=new T.InstancedMesh(new T.CircleGeometry(.13,14).rotateX(Math.PI/2),new T.MeshBasicMaterial({color:new T.Color(1.7,1.2,.62)}),spots.length),rim=new T.InstancedMesh(new T.RingGeometry(.13,.165,14).rotateX(Math.PI/2),trim,spots.length);
      spots.forEach(([x,z],i)=>{const m=new T.Matrix4().makeTranslation(x,S-.012,z);disc.setMatrixAt(i,m);rim.setMatrixAt(i,m);});shops.add(disc,rim);
      const halo=new T.InstancedMesh(new T.CircleGeometry(.85,18).rotateX(Math.PI/2),new T.MeshBasicMaterial({map:hk.canvas(64,64,(c,W)=>{const g=c.createRadialGradient(W/2,W/2,0,W/2,W/2,W/2);g.addColorStop(0,"rgba(255,222,160,.40)");g.addColorStop(.35,"rgba(255,200,130,.15)");g.addColorStop(1,"rgba(255,200,130,0)");c.fillStyle=g;c.fillRect(0,0,W,W);}),transparent:true,depthWrite:false}),spots.length);
      spots.forEach(([x,z],i)=>halo.setMatrixAt(i,new T.Matrix4().makeTranslation(x,S-.009,z)));shops.add(halo);}
    // the way down to the station: a dark granite well with its name; the operator's mark is left out
    {const x0=3.6,x1=11.6,z0=-1.6,z1=5.6,y=A.floor,g=1.0,stone_=clad.tile(std("#5a4636",.2,0,{emissive:"#5a4636",emissiveIntensity:.14}),{color:"#5a4636",grout:"#2c211a",size:[1000,1100],joint:4,vary:.05,gloss:.1});
      over(stone_,"coarse",grit(1.0,.6,2.2)+polish(.6));
      for(const [a,b,c,d] of [[x0-.18,x0,z0-.18,z1],[x1,x1+.18,z0-.18,z1],[x0,x1,z0-.18,z0]])block(shops,stone_,a,b,y,y+g,c,d,"u");
      
      const text=picture(256,512,(c,W,H)=>{c.clearRect(0,0,W,H);c.fillStyle="#dfe0dc";c.shadowColor="rgba(0,0,0,.8)";c.shadowOffsetX=4;c.shadowOffsetY=5;c.shadowBlur=3;c.textBaseline="middle";c.textAlign="center";c.font=`600 84px ${hei}`;[..."金鐘站"].forEach((t,i)=>c.fillText(t,W/2,70+i*100));c.font=`600 40px ${ariel}`;c.fillText("Admiralty",W/2,380);c.fillText("Station",W/2,430);},{transparent:true,emissive:"#ffffff",emissiveIntensity:.1});text.emissiveMap=text.map;
      block(shops,stone_,7.1,8.1,y-2.4,S,1.4,2.4,"tu");const m=new T.Mesh(new T.PlaneGeometry(.94,1.88),text);m.position.set(7.6,2.75,2.412);shops.add(m);up(3.2,12,z1+.06,z1+2.3,mat,y+.012);
      // steps going down from the front, with an escalator on either side
      const n=12;for(let i=0;i<n;i++){const z=z1-.3-i*.42,h=y-(i+1)*.17;block(shops,mat,6.2,9,h-.2,h,z-.42,z,"u");block(shops,nose,6.2,9,h-.03,h+.015,z-.05,z+.02,"ub");
        for(const x of [4.1,9.6]){block(shops,mat,x,x+1.4,h-.25,h,z-.42,z,"u");}}
      for(const x of [3.95,5.6,9.45,11.1]){const s=[[x,y+.95,z1-.2],[x,y+.95-2.1,z0+.4]];tube(s[0],s[1],.032);for(const t of [.02,.33,.66,.98]){const p=s[0].map((v,i)=>v+(s[1][i]-v)*t);tube(p,[p[0],p[1]-.95,p[2]],.02);}for(const e of [.32,.62])tube([x,s[0][1]-e,s[0][2]],[x,s[1][1]-e,s[1][2]],.014);}
      room(shops,x0,x1,y-2.4,y,z0,z1,{wall:stone_,floor:marble},"tfb");
      // the lit passage behind it (its length is estimated): pale walls, lamps, a row of shop windows at the end
      room(shops,x0,x1,y-2.4,y-.2,z0-9,z0,{wall:stone_,floor:marble,ceil:panel,back:M.hallglass},"f");
      for(const z of [z0-1.5,z0-4,z0-6.5])glow(shops,x0+.6,x1-.6,y-.215,z,4);
      for(const x of [x0+.1,x0+2.7,x1-2.7,x1-.1])block(shops,M.steel,x-.04,x+.04,y-2.4,y-.2,z0-8.98,z0-8.92,"b");block(shops,stone_,x0,x1,y-.2,y,z0-.18,z0,"b");}
    // the escalators to the shops above, in a dark recess at the back
    {const w=rear,s0=26.8,s1=33;w.bar(shops,stone_,s0-.3,s1+.3,A.floor,3.75,0,.12);w.pane(shops,shade,s0,s1,A.floor,3.1,.155);for(const s of [s0+.12,29.88,s1-.12])w.bar(shops,greenish,s-.05,s+.05,A.floor+.2,3.0,.155,.2);
      for(const s of [28,30.6]){const a=w.at(s,A.floor+.1,1.9),b=w.at(s,2.6,.16),a2=w.at(s+1.1,A.floor+.1,1.9),b2=w.at(s+1.1,2.6,.16);face(shops,M.steel,[a,a2,b2,b]);face(shops,M.steel,[b,b2,a2,a]);for(let i=0;i<9;i++){const t=i/9,p=w.at(s,A.floor+.1+t*1.3,1.9-t*1.74),r=w.at(s+1.1,A.floor+.1+t*1.3,1.9-t*1.74);beam(shops,M.black,[p[0],p[1]+.012,p[2]],[r[0],r[1]+.012,r[2]],.03);}
        for(const [p,q] of [[a,b],[a2,b2]]){beam(shops,chrome,[p[0],p[1]+.9,p[2]],[q[0],Math.min(3.0,q[1]+.5),q[2]],.1);face(shops,greenish,[p,q,[q[0],q[1]+.38,q[2]],[p[0],p[1]+.9,p[2]]]);face(shops,greenish,[q,p,[p[0],p[1]+.9,p[2]],[q[0],q[1]+.38,q[2]]]);}}
      const m=picture(1200,130,(c,W,H)=>{c.fillStyle="#2a211d";c.fillRect(0,0,W,H);c.fillStyle="#f3e3bd";c.textBaseline="middle";c.textAlign="center";[["商場","SHOPPING ARCADE",.25],["海富中心","ADMIRALTY CENTRE",.75]].forEach(([a,b,x])=>{c.font=`600 58px ${song}`;c.fillText(a,W*x,H*.32);c.font=`600 38px ${serif}`;c.fillText(b,W*x,H*.76,W*.36);});},{emissive:"#ffffff",emissiveIntensity:.5});m.emissiveMap=m.map;
      const o_=new T.Mesh(new T.PlaneGeometry(6,.5),m);o_.position.set(w.at((s0+s1)/2,3.42,0)[0],3.42,A.back+.17);shops.add(o_);}
    for(const [x0,x1,z0,z1] of [[1,9,18.6,22.4],[26,31.5,10,14.8],[0.5,2.8,-3,9]]){const y=z1<10?A.floor:.012;up(x0,x1,z0,z1,warm("#4d4032",.3),y+.03);}
    up(-6.3,24.7,13.4,17.9,marble,.02);up(5.6,13.2,14.6,16.9,mat,.04);   // polished tiles before the steps, with a mat (June 2021)      // entrance mats
    for(const [x,z] of [[12.8,8.4],[14.2,8.4],[13.5,-2.6],[22,-4.6]]){const g=new T.Mesh(M.pot_??=new T.CylinderGeometry(.3,.22,.55,14),kerb);g.position.set(x,A.floor+.275,z);shops.add(g);}
  }

  // ---- Podium roof: a low ochre wall and three flagpoles behind the northern name, lamps on arms along the glass.
  {const ochre=std("#a8703d",.85);block(roof,ochre,1,17.6,K.roof,17.2,-13.2,-12.9,"u");
    const silk=(paint)=>std("#fff",.75,0,{map:hk.canvas(384,256,paint),side:T.DoubleSide}),star=(c,x,y,r,t=0)=>{c.beginPath();for(let i=0;i<10;i++){const a=t-Math.PI/2+i*Math.PI/5,q=i%2?r*.382:r;c.lineTo(x+q*Math.cos(a),y+q*Math.sin(a));}c.fill();};
    const flags=[c=>{c.fillStyle="#d02a20";c.fillRect(0,0,384,256);c.fillStyle="#fff";for(let i=0;i<5;i++){c.save();c.translate(192,128);c.rotate(i*1.2566);c.beginPath();c.moveTo(0,-6);c.bezierCurveTo(-34,-24,-26,-74,10,-78);c.bezierCurveTo(-2,-60,30,-40,0,-6);c.fill();c.restore();}},
      c=>{c.fillStyle="#cf2318";c.fillRect(0,0,384,256);c.fillStyle="#f8d53a";star(c,64,64,38);for(const [x,y,t] of [[128,26,.4],[154,52,.8],[154,90,0],[128,116,.4]])star(c,x,y,13,t);},c=>{c.fillStyle="#c3271f";c.fillRect(0,0,384,256);c.strokeStyle="#f3efec";c.lineWidth=13;c.beginPath();c.arc(192,128,74,0,7);c.stroke();}]   // the operator's mark is left out of its white ring
     ;
    [13.7,10.6,7.5].forEach((x,n)=>{const top=22.4+(n===1?.5:0),z=-12.4;beam(roof,white,[x,K.roof,z],[x,top,z],.1);
      const g=new T.PlaneGeometry(2.3,1.5,16,4),p=g.attributes.position;for(let i=0;i<p.count;i++){const u=(p.getX(i)+1.15)/2.3;p.setXYZ(i,u*2.1,p.getY(i)-u*u*.75,.24*u*Math.sin(u*7+n*2));}g.computeVertexNormals();const m=new T.Mesh(g,silk(flags[n]));m.position.set(x+.05,top-.85,z);m.rotation.y=.55;roof.add(m);});
    for(let x=1.8;x<17;x+=2.5){beam(roof,grid,[x,16.2,-15.5],[x,17.5,-15.2],.05);beam(roof,grid,[x,17.5,-15.2],[x,17.6,-16.2],.05);block(roof,grid,x-.2,x+.2,17.45,17.68,-16.5,-16.15);}
    for(const [x,z] of [[26,-8],[-54,-8],[-54,-5]]){block(roof,M.plant,x,x+1.9,K.roof,16.5,z,z+1.3,"u");block(roof,M.grille,x+.15,x+1.75,15.3,16.3,z-.03,z+1.33,"uwet");}}
  // ---- Tower roofs: the round fans where the aerial photograph shows them, big ones 3.4 m across; pipes; a mast.
  {const list=[[-38,-11,1.3],[-31.3,-11.3,1.75],[-25,-11.3,1.75],[-18,-11,1.3],[-11.2,2.5,1.7],[-11.2,9,1.7],[-44.8,2.5,1.7],[-44.8,9,1.7],[-38,22.8,1.25],[-18,22.8,1.25]].map(([x,z,q])=>[x,120,z,q]);
    for(const [x,z] of [[38.4,-19.4],[58.6,-19.4],[38.4,-6],[58.8,-6],[38.4,2],[58.6,2]])list.push([x,99.4,z,1.1]);
    const drum=new T.InstancedMesh(new T.CylinderGeometry(1,1,1.5,20,1,true),M.concrete,list.length),rim=new T.InstancedMesh(new T.RingGeometry(.74,1,20).rotateX(-Math.PI/2),M.concrete,list.length),fan=new T.InstancedMesh(new T.CircleGeometry(.76,20).rotateX(-Math.PI/2),dark,list.length);
    list.forEach(([x,y,z,q],i)=>{const m=h=>new T.Matrix4().makeScale(q,1,q).setPosition(x,y+h,z);drum.setMatrixAt(i,m(.75));rim.setMatrixAt(i,m(1.5));fan.setMatrixAt(i,m(1.36));for(const a of [0,1.05,2.1])beam(roof,M.steel,[x-q*.75*Math.cos(a),y+1.44,z-q*.75*Math.sin(a)],[x+q*.75*Math.cos(a),y+1.44,z+q*.75*Math.sin(a)],.07);});roof.add(drum,rim,fan);
    for(const [x0,x1,z,y] of [[-37,-19,17.2,120],[-37,-19,18,120],[43.4,54,2.6,99.4]])beam(roof,M.steel,[x0,y+.9,z],[x1,y+.9,z],.2);
    for(const [x,z,y] of [[-33,2,125.7],[47,-9,101.4]]){beam(roof,M.steel,[x,y,z],[x,y+3.6,z],.12);block(roof,M.plant,x+3,x+5.4,y,y+1.5,z+2,z+4,"u");}
    for(const [x,z] of [[-14.6,-6],[-41.5,-6],[-14,18],[-41.6,18]])block(roof,M.plant,x-1.1,x+1.1,120,121.6,z-1.4,z+1.4,"u");}

  ground();
  function ground(){
    const g=group("ground"),r=window.HK_PROPS.roadside({hk,group:g,seed:"admiralty-centre"}),y=.0;
    const up=(m,x0,x1,z0,z1,h=y)=>face(g,m,[[x0,h,z1],[x1,h,z1],[x1,h,z0],[x0,h,z0]]);
    // Red-brown pavers in herringbone, now and then a grey one (June 2021, January 2023).
    const paver=std("#fff",.92);hk.shader(paver,"admiralty-centre-pavers",`float lum=dot(outgoingLight,vec3(.3,.55,.15))/max(dot(diffuseColor.rgb,vec3(.3,.55,.15)),.01);
      vec2 p=vec2(hkPos.x+hkPos.z,hkPos.x-hkPos.z)*.7071/.105,c=floor(p),f=fract(p);float w=max(length(fwidth(p))*.7,1e-3),t=mod(c.x-c.y,4.);vec2 id=c,l=f,S=vec2(2.,1.);
      if(t<2.){id.x-=t;l.x+=t;}else{float u=t<2.5?1.:0.;id.y-=u;l.y+=u;S=vec2(1.,2.);}
      vec2 e=min(l,S-l);float joint=(1.-smoothstep(.04,.04+w,min(e.x,e.y)))*min(1.,.1/w+.1),one=mix(hkNoise(id+vec2(S.x*31.,7.)),.5,smoothstep(.5,2.,w)),grey=step(.91,hkNoise(id*1.7+3.))*(1.-smoothstep(.5,2.,w));
      vec3 b=mix(mix(vec3(.262,.138,.098),vec3(.186,.092,.067),one),vec3(.165,.155,.148),grey)*(.9+.2*hkNoise(floor(hkPos.xz/vec2(2.3,1.7))));
      b=mix(b,vec3(.12,.09,.075),joint*.7);outgoingLight=b*lum;`);
    // Pavement along Harcourt Road, Rodney Street's bay and Drake Street; the island with its planters and booth (May 2025).
    // Edges solved from two photographs with known cameras (May 2006, May 2025) and, along Harcourt Road, May 2023; good to about 2 m.
    const ROAD={tone:1.25,wear:.2},NORTH_=[[-62,-20.6],[24,-24.6],[40,-29.8],[57.5,-31],[63.6,-27.6],[69.2,-23.6],[72.8,-19.2]],DRAKE=[[66,6.2],[60.2,9.8],[57.5,12],[44,19],[33,24.6],[27,28],[22,30.2]];
    flat(g,paver,[...NORTH_,[73.4,-16.4],[64,-15.9],[-62,-10]],y);
    if(!k.studio)flat(g,tarmac(),[[57,-25],[66.4,-27],[75,-14.4],[80.6,-12],[82.6,-5],[82,.4],[80,5],[76.6,8.4],[66.4,13],[57,13]],y-.03);if(!k.studio)r.fade(DRAKE,{surface:"asphalt",...ROAD,y:y-.03,width:6,out:5.5,ends:3,side:-1});flat(g,paver,[[57.35,5.2],[65.6,5.2],[66,6.2],[60.2,9.8],[57.5,12],[57.35,12]],y);
    flat(g,paver,[[-62,26],[-50,26],[-6.3,21],[16,21],[24.7,19],[33,15],[41,11.5],[49,8],[57.36,8],...DRAKE.slice(2),[21.1,30.6],[-62,30.6]],y);
    // The street walls stand back under the stone: the pavers run in to their foot on every side.
    for(const w of walls)if(!ARCADE.has(w.i)){const a=w.at(-.6,y-.018,.7),b=w.at(w.L+.6,y-.018,.7),c=w.at(w.L+.6,y-.018,-1),d=w.at(-.6,y-.018,-1);face(g,paver,[b,a,d,c]);}
    up(paver,24.7,40.97,8.6,15.1,.012);                     // brick up to the foot of the eastern flight (January 2023)
    flat(g,paver,[[-62,-20.6],[-56,-20.4],[-56,13],[-50,13],[-50,27],[-62,27]],y-.004);
    const island=[[71.6,6.1],[68.7,4.7],[67.7,1.6],[67.7,-2.1],[70.6,-3.2],[72.2,-9.4],[74,-11],[77.4,-10.8],[79.2,-8.8],[80.4,-4.6],[80.2,-.8],[78.4,3.2],[75.4,5.6]];
    const worn=std("#5a5752",.95);aging.push([worn,"concrete",{runs:0,broad:.42,patch:.3,foot:0}]);flat(g,worn,[...island].reverse(),.13);flat(g,worn,island,.13);island.forEach((p,i)=>{const q=island[(i+1)%island.length];face(g,kerb,[[p[0],-.02,p[1]],[q[0],-.02,q[1]],[q[0],.13,q[1]],[p[0],.13,p[1]]]);face(g,kerb,[[q[0],-.02,q[1]],[p[0],-.02,p[1]],[p[0],.13,p[1]],[q[0],.13,q[1]]]);});
    const beds=group("planting"),grove=window.HK_PROPS.grove({group:beds,seed:"admiralty-centre"}),trough=std("#82837b",.95);aging.push([trough,"concrete",{runs:1,foot:1,broad:.25}]);const box_=0;const box=(x,z,a,b,m)=>{block(beds,m,x-a,x+a,.13,.72,z-b,z+b,"tu");block(beds,m,x-a-.05,x+a+.05,.6,.74,z-b-.05,z-b+.1);block(beds,m,x-a-.05,x+a+.05,.6,.74,z+b-.1,z+b+.05);block(beds,m,x-a-.05,x-a+.1,.6,.74,z-b,z+b);block(beds,m,x+a-.1,x+a+.05,.6,.74,z-b,z+b);face(beds,shade,[[x-a,.68,z+b],[x+a,.68,z+b],[x+a,.68,z-b],[x-a,.68,z-b]]);};
    [[73.6,2,"dark"],[73.6,-.9,"light"],[76.9,.2,"green"],[73.6,-3.9,"purple"],[74,-6.3,"green"],[77.7,-3.6,"dark"],[74,-8.9,"purple"],[76.9,-7.6,"green"],[76.4,3.4,"light"]].forEach(([x,z,kind],i)=>{
      box(x,z,1.0,.62,i%3===2?M.concrete:trough);grove.shrubs([[x-.7,.7,z],[x+.7,.7,z]],{height:.5+.55*rnd(),width:.85+.35*rnd(),kind:kind==="purple"?"dark":kind,tint:kind==="purple"?[.50,.22,.24]:kind==="dark"?[.26,.27,.22]:kind==="light"?[.44,.40,.26]:[.30,.34,.24],seed:20+i});});
    grove.plant("forecourt");
    // the white booth
    const cab=std("#d9d8d0",.7),[bx,bz]=[68.95,-.4];block(beds,cab,bx-.8,bx+.8,.12,1.0,bz-.75,bz+.75,"tu");for(const [a,b] of [[-.8,-.8],[.7,-.8],[-.8,.65],[.7,.65]])block(beds,cab,bx+a,bx+a+.1,1,2.25,bz+b+.05,bz+b+.15);block(beds,cab,bx-1,bx+1,2.25,2.42,bz-.95,bz+.95);
    for(const s of [-1,1]){face(beds,pale,[[bx-.7,1,bz+s*.72],[bx+.7,1,bz+s*.72],[bx+.7,2.25,bz+s*.72],[bx-.7,2.25,bz+s*.72]]);face(beds,pale,[[bx+s*.77,1,bz-.65],[bx+s*.77,1,bz+.65],[bx+s*.77,2.25,bz+.65],[bx+s*.77,2.25,bz-.65]]);}block(beds,M.steel,bx+.8,bx+1.15,1.15,1.65,bz-.45,bz+.25);
    if(!k.studio){ // on the map the pavement dissolves into the drawn streets
      const soft={surface:paver,y:-.01,width:5,out:4.5,ends:3};
      r.fade(NORTH_.slice(0,4),{...soft,side:-1});r.fade([[-62,30.6],[-62,-20.6]],{...soft,side:-1});r.fade([[-62,30.6],[24,30.6]],{...soft,side:1});
      r.fade([[66.4,-26],[75,-13.8],[80.6,-11.4],[82.4,-5],[81.8,.4],[79.8,5],[76.4,8.4],[66.4,13]],{surface:"asphalt",...ROAD,y:-.04,width:6,out:5.5,ends:3,side:-1});
      r.finish("street");return;}

    // ---- Only in the single-model viewer: a strip of each road, and stand-ins for what the footbridges lead to.
    const o_=group("opposite"),tar=r.asphalt({along:"x",...ROAD}),R=-.13,side=(m,x0,x1,z0,z1,h)=>face(o_,m,[[x0,h,z1],[x1,h,z1],[x1,h,z0],[x0,h,z0]]);
    side(tar,-62,66.4,30.76,38,R);side(kerb,-62,66.4,30.6,30.76,0);face(o_,kerb,[[-62,R,30.76],[64,R,30.76],[64,0,30.76],[-62,0,30.76]]);
    roads();r.fade([[66.4,30.9],[66.4,38]],{surface:"asphalt",...ROAD,y:R,width:8,out:7,ends:2,side:-1});r.fade([[-62,30.76],[-62,38]],{surface:"asphalt",...ROAD,y:R,width:8,out:7,ends:2,side:1});r.fade([[-62,38],[66.4,38]],{surface:"asphalt",...ROAD,y:R,width:7,out:5,ends:5,side:1});
    for(const z of [31.1,31.32])r.line([[-60,z],[21,z]],{y:R,color:"yellow",width:.09});
    for(const [a,b] of [[-46,-30],[-24,-14]])r.rail([[a,30.2],[b,30.2]],{y:0});
    // the blue steel walkway over Drake Street
    const line=[[14.1,41.2],[26.7,35.1],[37.1,30.1],[53.2,22.4],[62,18.3]];
    for(let i=0;i<line.length-1;i++){
      const w=wall(line[i],line[i+1]),H=2.2,q=(m,s0,s1,y0,y1,d0,d1)=>{w.bar(o_,m,s0,s1,y0,y1,d0,d1);const v=wall(line[i+1],line[i]);v.bar(o_,m,w.L-s1,w.L-s0,y0,y1,-d1,-d0);};
      q(M.steelblue,0,w.L,K.deck-.75,K.deck-.02,-H,H);q(M.roofing,0,w.L,10.05,10.17,-H-.25,H+.25);face(o_,tread,[w.at(w.L,K.deck,-H),w.at(w.L,K.deck,H),w.at(0,K.deck,H),w.at(0,K.deck,-H)]);face(o_,tread,[w.at(0,K.deck,-H),w.at(0,K.deck,H),w.at(w.L,K.deck,H),w.at(w.L,K.deck,-H)]);
      const gap=LINKS.filter(l=>l.x>Math.min(line[i][0],line[i+1][0])&&l.x<=Math.max(line[i][0],line[i+1][0]));
      for(const d of [-H+.08,H-.08])for(let s=0;s<w.L;s+=1.6){const m=w.at(s+.8,0,d);if(gap.some(l=>Math.abs(m[0]-l.x)<l.w/2+.7&&m[2]<w.at(s+.8,0,0)[2]))continue;const e=Math.min(w.L,s+1.6);for(const y of [7.12,8.08,8.2])beam(o_,M.rail,w.at(s,y,d),w.at(e,y,d),.05);for(let u=s;u<e;u+=.16)beam(o_,M.rail,w.at(u,7.12,d),w.at(u,8.08,d),.022);}
      for(let s=.4;s<w.L;s+=3.6)for(const d of [-H+.08,H-.08])beam(o_,M.steelblue,w.at(s,K.deck,d),w.at(s,10.05,d),.13);
      const p=w.at(w.L*.5,0,0),c=new T.Mesh(new T.CylinderGeometry(.5,.5,6.3,22),M.steelblue);c.position.set(p[0],3.1,p[2]);o_.add(c);
    }
    // a piece of the terminus deck where the western bridge lands, and of the Tamar bridge at the north door
    block(o_,M.concrete,-14,-4,6.1,6.98,36.4,43);block(o_,M.concrete,-14,-4,9.9,10.4,36.4,43);for(const x of [-13,-5])for(const z of [37.4,42])block(o_,M.concrete,x-.4,x+.4,-.1,9.9,z-.4,z+.4);for(const [a,b] of [[-14,-11.1],[-6.9,-4]])block(o_,M.concrete,a,b,6.98,8.1,36.4,36.6);
    for(const x of [-14,-4.2])block(o_,M.concrete,x,x+.2,6.98,8.1,36.4,43);block(o_,M.concrete,-14,-4,6.98,8.1,42.8,43);
    // The Tamar bridge's last stretch as photographed in January 2020: striped glass on arms from one big girder, a square concrete
    // column, grey paving, a planter behind a glass rail on the east side, a hedge and the lift on the west.
    // Its deck is nearly level: the solved camera of 16.jpg then stands 1.6 m above it.
    {const a=-8.4,b=.75,Z=-60,Y=6.98,paving=PAVING();
      const up=z=>Math.max(0,-24-z)*.015,sk=z=>-Math.max(0,-24-z)*.102,q=(m,...p)=>face(o_,m,p.map(([x,y,z])=>[x+sk(z),y+up(z),z]));   // and it veers west (OpenStreetMap way 242113699)
      const bar=(m,x0,x1,y0,y1,z0,z1)=>{for(const [c,d] of z0<-24&&z1>-24?[[z0,-24],[-24,z1]]:[[z0,z1]]){q(m,[x0,y1,d],[x1,y1,d],[x1,y1,c],[x0,y1,c]);q(m,[x0,y0,c],[x1,y0,c],[x1,y0,d],[x0,y0,d]);q(m,[x0,y0,c],[x0,y0,d],[x0,y1,d],[x0,y1,c]);q(m,[x1,y0,d],[x1,y0,c],[x1,y1,c],[x1,y1,d]);if(d===z1)q(m,[x0,y0,d],[x1,y0,d],[x1,y1,d],[x0,y1,d]);if(c===z0)q(m,[x1,y0,c],[x0,y0,c],[x0,y1,c],[x1,y1,c]);}};
      bar(M.concrete,a,b+1.3,6.1,Y-.02,Z,-16.02);for(const [c,d] of [[-24,-16.02],[Z,-24]])q(paving,[a,Y,d],[b,Y,d],[b,Y,c],[a,Y,c]);
      bar(E.M.girder,-6.35,-5.75,11.35,12.1,Z,-16.6);const pier=std("#77746a",.92);aging.push([pier,"concrete",{runs:.7}]);block(o_,pier,-6.75+sk(-41),-5.35+sk(-41),Y,11.35+up(-40.3),-41.7,-40.3,"tu");for(const z of [-56,-41,-24.8])block(o_,M.concrete,-5.2+sk(z),-3.4+sk(z),-.1,6.1+up(z+.6),z-.6,z+.6,"tu");
      const arm=std("#a8a8a2",.65,.05),bolts=[];for(let z=Z+.6,i=0;z<-18.2;z+=1.75,i++){for(const [p,r,h] of [[-5.75,-2.4,.34],[-2.4,b+.15,.2],[-8.1,-6.35,.26]])bar(arm,p,r,12.12-h,12.12,z-.06,z+.06);for(const x of [-7.4,-4.6,-2.6,-.7])bolts.push([x+sk(z),12.22+up(z),z]);if(i%2)bar(lamp,-3.6,-2.5,11.74,11.77,z-.05,z+.05);}
      const bolt=new T.InstancedMesh(new T.CylinderGeometry(.07,.04,.2,10),M.steel,bolts.length);bolts.forEach((p,i)=>bolt.setMatrixAt(i,new T.Matrix4().makeTranslation(...p)));o_.add(bolt);
      for(const [c,d] of [[-24,-17.8],[Z,-24]]){const l=(d-c)/.12;face(o_,E.M.glass,[[-8.2+sk(d),12.33+up(d),d],[b+.25+sk(d),12.33+up(d),d],[b+.25+sk(c),12.33+up(c),c],[-8.2+sk(c),12.33+up(c),c]],[[0,0],[18,0],[18,l],[0,l]]);}
      for(const x of [b+.2,-8.2])bar(E.M.girder,x-.05,x+.05,12.0,12.3,Z,-17.9);
      // east side: glass rail on a pale curb, then the planter; it ends where the escalators come up
      const z1=-24.2;bar(white,b-.02,b+.1,Y,Y+.35,Z,z1);q(pale,[b,Y+.35,z1],[b,Y+.35,Z],[b,Y+1.04,Z],[b,Y+1.04,z1]);bar(M.steel,b-.03,b+.03,Y+1.04,Y+1.09,Z,z1);for(let z=Z+.1;z<=z1;z+=1.78)bar(M.steel,b-.02,b+.02,Y+.35,Y+1.04,z-.02,z+.02);
      bar(M.concrete,b+1.2,b+1.32,Y-.6,Y+.62,Z,z1);bar(M.concrete,b+.1,b+1.3,Y-.6,Y+.62,z1-.12,z1);q(shade,[b+.1,Y+.5,z1],[b+1.2,Y+.5,z1],[b+1.2,Y+.5,Z],[b+.1,Y+.5,Z]);
      grove.shrubs([[b+.62,Y+.5,z1-.6],[b+.62+sk(-42),Y+.5+up(-42),-42],[b+.62+sk(Z+.6),Y+.5+up(Z+.6),Z+.6]],{height:.6,width:1.0,kind:"dark",tint:[.66,.60,.42],seed:71});
      // west side: rail, a low hedge, the way along the front and the lift
      bar(M.concrete,a-.02,a+.1,Y,Y+.4,Z,-23.4);bar(M.concrete,a+1.1,a+1.2,Y,Y+.4,Z,-26);grove.shrubs([[a+.6,Y+.3,-26.6],[a+.6+sk(-42),Y+.3+up(-42),-42],[a+.6+sk(Z+.6),Y+.3+up(Z+.6),Z+.6]],{height:.7,width:.95,kind:"dark",tint:[.52,.56,.42],seed:72});
      block(o_,M.concrete,-22.4,a,6.1,Y-.01,-23.2,-19.2,"t");face(o_,paving,[[-22.4,Y,-19.2],[a,Y,-19.2],[a,Y,-23.2],[-22.4,Y,-23.2]]);block(o_,white,-22.4,a+.2,10.7,10.95,-23.5,-18.9);
      for(const x of [-20.6,-14.6,-9.4])block(o_,E.M.girder,x-.2,x+.2,Y,10.7,-22.9,-22.5,"tu");for(const x of [-20,-12])block(o_,M.concrete,x-.4,x+.4,-.1,6.1,-21.8,-21,"tu");
      for(const z of [-23.15,-19.25]){for(const y of [Y+.1,Y+1.08])beam(o_,white,[-22.4,y,z],[a+(z<-20?0:0),y,z],.05);for(let x=-22.4;x<a;x+=.14)beam(o_,white,[x,Y+.1,z],[x,Y+1.08,z],.026);}
      const L0=-25.2,L1=-22.6;block(o_,M.grille,L1,L1+.9,Y+.2,14.2,-21.4,-19.5);for(const x of [L0,L1])for(const z of [-22.2,-19.3])block(o_,M.steel,x-.08,x+.08,0,14.4,z-.08,z+.08);for(const y of [3.4,Y,10.7,12.6,14.4])for(const [p,q,u,v] of [[L0,L1,-22.24,-22.12],[L0,L1,-19.38,-19.26],[L0-.06,L0+.06,-22.2,-19.3],[L1-.06,L1+.06,-22.2,-19.3]])block(o_,M.steel,p,q,y-.07,y+.07,u,v);
      for(const z of [-22.2,-19.3])face(o_,pale,[[L0,0,z],[L1,0,z],[L1,14.4,z],[L0,14.4,z]]);for(const x of [L0,L1])face(o_,pale,[[x,0,-22.2],[x,0,-19.3],[x,14.4,-19.3],[x,14.4,-22.2]]);block(o_,M.steel,L0+.4,L1-.4,Y,Y+2.4,-21.7,-19.8);
      grove.plant("bridge");}
    r.fade([[-62,30.6],[-62,-20.6]],{surface:paver,y:-.01,width:6,out:5,ends:3,side:-1});r.finish("street");

    // Rodney Street's bend, the inner lane round the island, the mouth of Drake Street and the slip road beside Harcourt Road:
    // photographs of May 2006, May 2018, May 2023 and May 2025. No vehicles.
    function roads(){
      const Y=-.03,old=std("#8b8780",.95),paint=std("#c4c1b8",.9),yellow={y:Y,color:"yellow",width:.1,wear:.6},white_={y:Y,width:.12,wear:.7};aging.push([old,"concrete",{runs:0,broad:.18,patch:.15,foot:0}]);
      const shift=(pts,d)=>pts.map((p,i)=>{const a=pts[Math.max(0,i-1)],b=pts[Math.min(pts.length-1,i+1)],l=Math.hypot(b[0]-a[0],b[1]-a[1]);return [p[0]-(b[1]-a[1])/l*d,p[1]+(b[0]-a[0])/l*d];});
      const edge=[[86.6,-22.7],[92.2,-14],[96.4,-5],[99.3,2.4],[101,7]],fence=[[-62,-27.2],[5.9,-30.4],[44.3,-35.4],[66.6,-42.2],[81,-48.3],[87.5,-51.4]],outer=shift(fence,-11.5);
      flat(o_,r.asphalt({along:"z",...ROAD}),[[57,-24],[57.5,-31.3],[84.2,-41.9],[87.5,-51.4],[94,-46],[88,-32],...edge,[101,15],[80,22.5],[66.4,28],[66.4,31],[22,31],[22,29],[57,4]],Y);
      {const m=r.asphalt({path:true,...ROAD}),inner=[[-62,-20.4],[5.9,-21],[44.3,-27],[64,-33.3],[76,-38.5],[84.2,-41.9]],far=shift(fence,-11.5);let run=0;   // the wear follows the road's own bend
        for(let i=0;i<5;i++){const L=Math.hypot(fence[i+1][0]-fence[i][0],fence[i+1][1]-fence[i][1]),d=[i,i+1].map(j=>Math.hypot(inner[j][0]-fence[j][0],inner[j][1]-fence[j][1])),q=(p,u,v)=>[[p[0],Y,p[1]],[u,v]];
          for(const [a,b,c,e] of [[q(fence[i],run,0),q(fence[i+1],run+L,0),q(inner[i+1],run+L,-d[1]),q(inner[i],run,-d[0])],[q(far[i],run,11.5),q(far[i+1],run+L,11.5),q(fence[i+1],run+L,0),q(fence[i],run,0)]]){const f=[b,a,e,c];face(o_,m,f.map(t=>t[0]),f.map(t=>t[1]));}run+=L;}}
      face(o_,kerb,[[66.4,R,31],[66.4,R,28],[66.4,Y,28],[66.4,Y,31]]);
      const soft={surface:"asphalt",...ROAD,y:Y-.01,width:8,out:7,side:-1};r.fade(shift(fence,-11.35),{...soft,ends:4});r.fade([outer[5],[87.5,-51.4],[94,-46],[88,-32],[86.6,-22.7]],{...soft,ends:2});r.fade([[101,7],[101,15],[80,22.5],[66.4,28]],{...soft,ends:2});r.fade([[-62,-20.4],[-62,-38.7]],{...soft,side:1,ends:2});
      // the far pavement: buff, red and grey blocks with a row of concrete bollards (May 2025)
      r.fade(edge,{surface:r.bricks({mix:[[.40,.31,.24,5],[.30,.19,.15,3],[.24,.22,.21,2]],size:[.2,.1]}),y:.0,width:7.5,out:4,ends:2,side:-1});
      const posts=[[92.8,-25.8],[94,-23.8],[95.2,-21.5],[96.3,-18.6],[97.1,-16.1],[97.8,-13.6],[98.3,-11.2],[98.8,-8.7],[98.9,-6]],b=new T.InstancedMesh(new T.CylinderGeometry(.17,.25,.95,14),old,posts.length);posts.forEach(([x,z],i)=>b.setMatrixAt(i,new T.Matrix4().makeTranslation(x,.47,z)));o_.add(b);
      // kerbs: a pale strip along every edge
      const curb=(pts,m=kerb,top=.012,wide=.16)=>{for(let i=0;i<pts.length-1;i++){const w=wall(pts[i],pts[i+1]);w.bar(o_,m,0,w.L,Y-.06,top,-wide,0);}};
      curb([...NORTH_,[73.4,-16.4]]);curb([...DRAKE].reverse().map(p=>p).reverse(),kerb);
      for(let i=0;i<edge.length-1;i++){const w=wall(edge[i+1],edge[i]);w.bar(o_,kerb,0,w.L,Y-.06,.03,-.16,0);}
      // the strip between the two carriageways: a railing on the low side, a concrete wall on the other
      const near_=[[82.6,8],[83.8,3],[83.8,-4],[82.2,-11.3],[78.8,-20.5],[74.8,-28],[70.5,-33.8],[66,-35.8]],far_=[[85.3,8.6],[86.8,4.3],[87.2,-1],[86,-9.2],[81.8,-19.3],[78.8,-29],[78.6,-35],[76.8,-40]],lo=.13,hi=.46,v=(p,h)=>[p[0],h,p[1]];
      for(let i=0;i<7;i++)face(o_,old,[v(near_[i],lo),v(far_[i],hi),v(far_[i+1],hi),v(near_[i+1],lo)]);
      curb(near_,kerb,lo+.01);const grimy=std("#6b645a",.95);aging.push([grimy,"concrete",{runs:.8,foot:.6,broad:.2}]);curb([...far_].reverse(),grimy,hi+.05,.28);face(o_,old,[v(near_[0],Y),v(far_[0],Y),v(far_[0],hi),v(near_[0],lo)]);face(o_,old,[v(far_[7],Y),v(near_[7],Y),v(near_[7],lo),v(far_[7],hi)]);
      const galv=std("#a9aca9",.55,.15),track=shift(near_,.35);
      r.rail(track,{y:lo+.03,bars:true,color:"#a9aca9"});
      const mast=(x,z,y,h,arms)=>{const c=new T.Mesh(new T.CylinderGeometry(.06,.10,h-y,12),galv);c.position.set(x,(h+y)/2,z);o_.add(c);for(const a of arms){const e=[x+1.9*Math.sin(a),h+.3,z+1.9*Math.cos(a)],f=[x+2.7*Math.sin(a),h+.36,z+2.7*Math.cos(a)];beam(o_,galv,[x,h-.06,z],e,.055);const g=new T.CylinderGeometry(.045,.125,.86,14).rotateX(Math.PI/2).scale(1,.42,1).rotateY(a),l=new T.Mesh(g,galv);l.position.set((e[0]+f[0])/2,h+.33,(e[2]+f[2])/2);o_.add(l);}};
      const spot=[[94.1,4.6],[92.5,6.6],[92.9,11],[95.4,11],[95.1,6.4]];flat(o_,old,spot,.11);spot.forEach((p,i)=>{const w=wall(spot[(i+1)%5],p);w.bar(o_,kerb,0,w.L,Y-.06,.12,-.14,0);});
      mast(93.4,7.2,.1,8.5,[-1.4,1.75]);mast(85.5,1.6,.3,9.1,[-1.6]);
      // paint
      const round=[[75.4,6.1],[78.7,3.6],[80.6,-.7],[80.85,-4.7],[79.5,-9.1],[77.6,-11.3]];for(const d of [.12,.36])r.line(shift(round,-d),yellow);
      for(const d of [.3,.54]){r.line(shift([...NORTH_.slice(3),[73.4,-16.4]],-d),yellow);r.line(shift(far_,d),yellow);r.line(shift(DRAKE.slice(0,6),-d),yellow);}
      r.line([[93.3,4.2],[93.8,1.6],[93.9,-.8],[93.7,-4],[92.3,-9.5],[89.3,-16.5]].flatMap(p=>[p]),{...white_,dash:1.1,gap:.9});r.line([[97.2,2.6],[98.2,5.4]],{...white_,dash:.9,gap:.8});
      r.line([[62.6,14.2],[34,27.6]],{...white_,dash:1,gap:2});
      for(const q of [[[91.5,2.6],[91.36,2.55],[90.55,4.75],[90.7,4.8]],[[91.15,4.95],[90.1,4.55],[90.2,6.1]]])flat(o_,paint,q,Y+.02);
      // the yellow box where Drake Street meets the bend (May 2006)
      const box_=[[77.5,16.4],[76.3,11.2],[80.6,8.4],[84.6,9.8],[84,14.6]],inside=(o,d)=>{let a=-1e9,b=1e9,n=box_.length;for(let i=0;i<n;i++){const p=box_[i],q=box_[(i+1)%n],e=[q[0]-p[0],q[1]-p[1]],den=e[0]*d[1]-e[1]*d[0],num=e[0]*(p[1]-o[1])-e[1]*(p[0]-o[0]);if(Math.abs(den)<1e-6)continue;const t=num/den;if(den>0)a=Math.max(a,t);else b=Math.min(b,t);}return b>a?[[o[0]+d[0]*a,o[1]+d[1]*a],[o[0]+d[0]*b,o[1]+d[1]*b]]:null;};
      r.line([...box_,box_[0]],{...yellow,width:.14});for(const d of [[.7071,.7071],[.7071,-.7071]])for(let s=-9;s<=9;s+=1.3){const l=inside([80.6-d[1]*s,12.2+d[0]*s],d);if(l)r.line(l,yellow);}
      // Harcourt Road: slip road, concrete barrier, two lanes and the double white line
      r.line(shift(fence,-.75),white_);for(const d of [8.8,9.1])r.line(shift(fence,-d),white_);r.line(shift(fence,-4.9),{...white_,dash:1,gap:5});
      const nose=[[66.3,-36.4],[81,-44.2],[77.4,-40.7]];r.line(nose,white_);for(let t=.25;t<.9;t+=.16)r.line([[66.3+14.7*t,-36.4-7.8*t],[67.4+10*t,-36.4-4.3*t]],white_);
      const jersey=std("#a3a097",.93);aging.push([jersey,"concrete",{runs:.6,broad:.3}]);
      for(let i=0;i<fence.length-1;i++){const w=wall(fence[i],fence[i+1]),n=Math.round(w.L/3);for(let j=0;j<n;j++){const a=w.L*j/n+.02,b=w.L*(j+1)/n-.02,q=(...p)=>face(o_,jersey,p),A=w.at;
        for(const [y0,d0,y1,d1] of [[Y,.3,.3,.2],[.3,.2,.85,.1]]){q(A(b,y0,d0),A(a,y0,d0),A(a,y1,d1),A(b,y1,d1));q(A(a,y0,-d0),A(b,y0,-d0),A(b,y1,-d1),A(a,y1,-d1));for(const [s,f] of [[a,1],[b,-1]])q(...(f>0?[A(s,y0,d0),A(s,y0,-d0),A(s,y1,-d1),A(s,y1,d1)]:[A(s,y0,-d0),A(s,y0,d0),A(s,y1,d1),A(s,y1,-d1)]));}
        q(A(b,.85,.1),A(a,.85,.1),A(a,.85,-.1),A(b,.85,-.1));}}
      for(const [x,z] of [[88.8,6.1],[89.5,3.5],[91.7,6.3],[95.6,1.4]])r.cover(x,z,{y:Y,size:.8});
    }
  }
  for(const m of [M.bay_,M.tar])aging.push([m,"concrete",{runs:0,broad:.2,patch:.12,foot:.2}]);
};
