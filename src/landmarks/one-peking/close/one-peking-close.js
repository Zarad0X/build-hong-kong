// One Peking, near: mullions, roof plant, the shops on Peking Road and Canton Road, the passage under the sign tower,
// the escalator hall behind the glass box and the mouth of the car park.
// Shop fronts as on photographs of March 2020 to December 2022; goods and pictures are our own.
window.OnePekingClose=k=>{
  const {T,hk,clad,M,std,face,block,wall,flat,rod,root,groups,mirror,sheet,word,caps,upright,fonts,W,P,LOU,PARK,SX,SZ,K}=k,{tower,crown,podium,shops,roof,ground}=groups,{WL,BL,NL,tip,zf,D,ZW,XB,XE,EP,SP,NP,WP,MID}=K;
  const rnd=hk.rng(20221217),pick=a=>a[Math.floor(rnd()*a.length)];
  const lamp=new T.MeshBasicMaterial({color:"#fff0d8"}),line=new T.MeshBasicMaterial({color:"#ffdca6"}),mull=std("#59636a",.5,.35),pale=std("#aeb5b8",.45,.3),black=std("#17181a",.45,.2),wood=std("#a87d52",.6),
    see=std("#223029",.05,.1,{transparent:true,opacity:.2,depthWrite:false}),greenSee=std("#3d5b53",.05,.1,{transparent:true,opacity:.27,depthWrite:false}),
    ceil=std("#cfc8bb",.9,0,{emissive:"#fff0dc",emissiveIntensity:.2}),warm=std("#c4ae90",.8,0,{emissive:"#d9bb92",emissiveIntensity:.16}),hall=std("#b8b2a6",.9,0,{emissive:"#ffe9c8",emissiveIntensity:.05}),sand=std("#a08f7c",.85,0,{emissive:"#c9a27a",emissiveIntensity:.16}),floor=std("#b7ab9a",.55),skin=std("#d9cdb8",.6),cloth=["#23262c","#5b4b3f","#8a3a35","#cfc7b8","#3e4a5a"].map(c=>std(c,.85)),
    bronze=std("#7d5a3a",.35,.55),steel=std("#b9bcbc",.3,.6),mirrorM=clad.glass(std("#8a97a3",.05,.2),{sky:"#c4dbee",up:"#6f9fd0",town:"#b9b5ab",mirror:.92,pane:[1.2,.66],at:[0,3.95],joint:0,line:"#6b5338",tilt:.7,bow:.5,across:16,roofs:24}),mirrorB=clad.metal(std("#8f755a",.25,.6),{sky:"#c08a4a",town:"#6b4a2a",finish:"polished",matte:.2,vary:.1,across:26,roofs:30});
  const names={mull,pale,black,wood,bronze,steel,mirrorM,mirrorB};Object.assign(M,names);

  // ---- tower: a mullion between every two panes
  const post=(g,w,m,x,y0,y1,o=.085,h=.028)=>{w.pane(g,m,x-h,x+h,y0,y1,o);const q=(e,s)=>{const p=[w.at(x+e,y0,0),w.at(x+e,y0,o),w.at(x+e,y1,o),w.at(x+e,y1,0)];face(g,m,s>0?p.reverse():p);};q(-h,-1);q(h,1);};
  for(let i=0;i<BL.length-1;i++){
    const s=BL[i],n=BL[i+1],w=wall([-9.05,0],[XB,0],y=>tip(n)-D+(tip(s)-tip(n))*(y-n)/(s-n));
    for(let j=0;j<=26;j++){const x=Math.min(w.L-.03,Math.max(.03,j*SP));if(x>17.7&&x<19.4)continue;post(tower,w,M.mull,x,n+1.25,s-.3);post(tower,w,M.mull,x,n+.02,n+.38,.05);}
    for(const x of [17.6,19.5])post(tower,w,M.mull,x,n,s,.1,.05);
  }
  for(const m of [false,true]){
    mirror(m);
    const S=wall([XB,ZW],[XE,ZW]),E=wall([XE,ZW],[XE,.3]),R=wall([32.9,.1],[32.9,-3.1]);
    WL.forEach((s,i)=>{const n=WL[i+1]??17.4;
      for(let j=0;j<=9;j++)post(tower,E,M.mull,Math.max(.03,j*EP),n+1.25,s-.3);
      for(let j=1;j<=4;j++)post(tower,S,M.mull,Math.min(S.L-.03,j*WP),n+1.25,s-.3);
      if(i<12)post(tower,R,M.mull,1.6,n+1.3,s+.3,.06);
    });
    for(let j=0;j<=9;j++)post(tower,E,M.mull,Math.max(.03,j*EP),17.4,18.6,.06);
    block(tower,M.mull,XE-.05,XE+.1,17.4,109.2,ZW-.05,ZW+.1,"tu");
    // white louvres and plain metal between the glass and the podium's eaves
    for(let y=15.05;y<17.3;y+=.34){E.bar(tower,M.pale,.1,m?E.L:4.6,y,y+.13,.02,.22,false);if(!m)E.bar(tower,M.pale,6.7,E.L,y,y+.13,.02,.22,false);}
    // north: posts between the panes of each facet
    for(let c=0;c<12;c++){const a=30.66-(c-c%2)*NP,w=wall([a,zf(a)-.5],[a-2*NP,zf(a-2*NP)-.5]),x=c%2?w.L/2:.03;NL.slice(0,-1).forEach((s,i)=>post(tower,w,c%2?M.mull:M.pale,x,NL[i+1]+.12,s-1.28,.06));}
    // side glass above the wing
    for(let z=ZW-1.44;z>-3;z-=1.44)for(let i=0;i<4;i++){const y0=Math.max(109,BL[i+1]),y1=BL[i];if(tip(y1)-D>z)block(tower,M.mull,XB-.01,XB+.06,y0,y1,z-.03,z+.03,"tuw");}
    for(let i=5;i<BL.length-1;i++)for(let z=ZW+1.3;z<tip(BL[i])-D-.2;z+=1.44)block(tower,M.mull,XB,XB+.06,BL[i+1]+1.25,BL[i],z-.03,z+.03,"tuw");
    // rail, plant and a skylight on the roof of the wing
    for(const y of [109.75,110.15,110.5]){rod(roof,M.pale,[28.6,y,ZW-.35],[XE-.35,y,ZW-.35],.022,.022,4);rod(roof,M.pale,[XE-.35,y,ZW-.35],[XE-.35,y,.8],.022,.022,4);}
    for(let i=0;i<=8;i++)rod(roof,M.pale,[XE-.35,109.3,ZW-.35-i*1.5],[XE-.35,110.5,ZW-.35-i*1.5],.025,.025,4);for(let i=0;i<4;i++)rod(roof,M.pale,[28.7+i*1.7,109.3,ZW-.35],[28.7+i*1.7,110.5,ZW-.35],.025,.025,4);
    for(const [x,z] of [[30.2,10.8],[31.9,10.8]]){block(roof,M.grille,x-.65,x+.65,108.7,110.1,z-.55,z+.55,"u");block(roof,M.dark,x-.4,x+.4,110.1,110.16,z-.4,z+.4,"u");}
    block(roof,M.grey,29,31.5,108.5,109.6,5.8,8.6,"u");rod(roof,M.steel,[31.5,109,7],[33.6,109,7],.14,.14,8);rod(roof,M.steel,[33.6,109,7],[33.6,109,2],.14,.14,8);
    if(m)block(roof,M.timber,XB,XE-.3,108.52,108.6,4.2,10,"u");
  }
  mirror(false);
  {const w=wall([16.2,-4.4],[4.25,-4.4]);NL.forEach((s,i)=>{const n=NL[i+1];if(n)for(const x of [1.45,2.9,4.75,6.6,7.67,8.74,9.8,10.9])post(tower,w,M.mull,x,n+.76,s+.4,.05);});for(let x=1.49;x<11.9;x+=1.49)post(tower,w,M.mull,x,122.6,138.3,.08);
    for(const y of [125,130.2,135.6])w.bar(tower,M.mull,0,w.L,y,y+.07,0,.06,false);
    for(const [t,y,c] of [[2,129,1],[4.6,129,1],[7.6,135.6,1],[9.4,129,1],[6.2,124,1]])w.pane(tower,lamp,t,t+.5,y+2.2,y+2.26,.03);}

  // ---- crown: lamps on the first shade, seams and rungs, gear on the parked crane
  {const w=wall([-9.4,0],[28.4,0],tip),lampG=new T.CylinderGeometry(.13,.17,.26,8),dots=[];for(let i=0;i<13;i++)for(const s of [-1,1]){const x=MID+s*(2.2+i*1.28);dots.push([x,133.1,tip(132.9)-.15]);}
    const im=new T.InstancedMesh(lampG,M.edge,dots.length),o=new T.Object3D();dots.forEach((p,i)=>{o.position.set(...p);o.rotation.x=.9;o.updateMatrix();im.setMatrixAt(i,o.matrix);});im.name="one-peking_lamps";im.castShadow=true;crown.add(im);
    for(let j=1;j<13;j++)for(const [y0,y1] of [[134.7,139],[139,145],[145,150.5],[150.5,155.1]]){const x=j*SP*2+.35;if(x>17.5&&x<20.3)continue;w.bar(crown,M.pale,x-.025,x+.025,y0,y1,0,.045,true,false);}
    for(const t of [18.35,19.45])for(const [y0,y1] of [[134.7,139],[139,145],[145,150.5],[150.5,155]])w.bar(crown,M.pale,t-.07,t+.07,y0,y1,-.2,-.08,true,false);
    for(let i=0;i<14;i++)rod(crown,M.dark,[13.65+(i%2?.5:-.5),148+i*.65,-.75],[13.65+(i%2?-.5:.5),148.65+i*.65,-.75],.05);
    block(crown,M.edge,1.2,3.1,155.6,157.1,.8,2.4);rod(crown,M.dark,[-4,157.2,1.8],[-4,154.6,1.8],.03);
    rod(crown,M.pale,[29.6,117,3.2],[29.6,121,1.9],.09);rod(crown,M.pale,[31,117,1.85],[29.6,121,1.85],.09);}

  // ---- a shop: hole [a,b,y0,y1] in a wall with something behind the glass
  const front=(w,m,L0,L1,Y0,Y1,holes,d=0)=>{const xs=[...new Set([L0,L1,...holes.flatMap(h=>[h[0],h[1]])])].sort((a,b)=>a-b);
    for(let i=0;i<xs.length-1;i++){const [a,b]=[xs[i],xs[i+1]],cut=holes.filter(h=>h[0]<=a+1e-6&&h[1]>=b-1e-6).sort((p,q)=>p[2]-q[2]);let y=Y0;for(const h of cut){if(h[2]>y)w.pane(shops,m,a,b,y,h[2],d);y=Math.max(y,h[3]);}if(y<Y1)w.pane(shops,m,a,b,y,Y1,d);}};
  // Wares, drawn as outlines on lit shelves: each house its own (2021 photographs show shoes and bags, blue boxes, red cases, hats and bags).
  const shoe=(c,x,y,w,q)=>{c.fillStyle=q;c.beginPath();c.moveTo(x,y-w*.06);c.lineTo(x,y-w*.44);c.quadraticCurveTo(x+w*.2,y-w*.5,x+w*.32,y-w*.4);c.quadraticCurveTo(x+w*.62,y-w*.2,x+w*.92,y-w*.2);c.quadraticCurveTo(x+w,y-w*.16,x+w,y-w*.06);c.fill();c.fillStyle="#efe9dd";c.fillRect(x,y-w*.07,w,w*.07);c.strokeStyle="#efe9dd99";c.lineWidth=1.5;for(let i=0;i<3;i++){c.beginPath();c.moveTo(x+w*(.34+i*.09),y-w*(.4-i*.05));c.lineTo(x+w*(.42+i*.09),y-w*(.28-i*.03));c.stroke();}},
    bag=(c,x,y,w,q)=>{c.strokeStyle=q;c.lineWidth=w*.06;c.beginPath();c.ellipse(x+w/2,y-w*.62,w*.24,w*.3,0,Math.PI,0);c.stroke();c.fillStyle=q;c.beginPath();c.moveTo(x+w*.06,y-w*.66);c.lineTo(x+w*.94,y-w*.66);c.lineTo(x+w,y);c.lineTo(x,y);c.fill();c.fillStyle="#ffffff2e";c.fillRect(x+w*.08,y-w*.62,w*.84,w*.07);c.fillStyle="#d8b868";c.fillRect(x+w*.45,y-w*.46,w*.1,w*.1);},
    box=(c,x,y,w,q)=>{c.fillStyle=q;c.fillRect(x,y-w*.5,w,w*.5);c.fillStyle="#ffffff55";c.fillRect(x,y-w*.5,w,w*.1);c.fillStyle="#fbf8ee";c.fillRect(x+w*.45,y-w*.5,w*.1,w*.5);},
    bust=(c,x,y,w,q)=>{c.fillStyle="#efe6d6";c.beginPath();c.moveTo(x+w*.4,y-w);c.lineTo(x+w*.6,y-w);c.quadraticCurveTo(x+w*.62,y-w*.72,x+w*.95,y-w*.6);c.lineTo(x+w*.78,y);c.lineTo(x+w*.22,y);c.lineTo(x+w*.05,y-w*.6);c.quadraticCurveTo(x+w*.38,y-w*.72,x+w*.4,y-w);c.fill();c.strokeStyle=q;c.lineWidth=w*.05;c.beginPath();c.ellipse(x+w/2,y-w*.62,w*.2,w*.24,0,0,Math.PI);c.stroke();},
    hat=(c,x,y,w,q)=>{c.fillStyle=q;c.beginPath();c.ellipse(x+w/2,y-w*.1,w*.5,w*.1,0,0,7);c.fill();c.beginPath();c.ellipse(x+w/2,y-w*.14,w*.29,w*.32,0,Math.PI,0);c.fill();},
    folded=(c,x,y,w,q)=>{for(let i=0;i<4;i++){c.fillStyle=pick([q,"#d8cbb4","#4a4642","#7b6a57"]);c.beginPath();c.roundRect?.(x,y-w*.16*(i+1),w,w*.145,w*.05);c.fill();}},
    coat=(c,x,y,w,q,h)=>{for(let i=0;i<9;i++){c.fillStyle=pick([q,"#2b2f38","#6b5a48","#8e8577"]);c.beginPath();c.moveTo(x+i*w*.11,y-h*.9);c.lineTo(x+i*w*.11+w*.1,y-h*.86);c.lineTo(x+i*w*.11+w*.1,y-h*.12);c.lineTo(x+i*w*.11,y-h*.1);c.fill();}c.fillStyle="#2a2826";c.fillRect(x-6,y-h*.93,w*1.1,4);};
  const goods=(wall_,glow,inks,kinds,rows,wood_)=>hk.canvas(768,512,(c,w,h)=>{c.fillStyle=wall_;c.fillRect(0,0,w,h);const H=h/(rows+.25);
    for(let r=0;r<rows;r++){const y=(r+1)*H,g=c.createLinearGradient(0,y-H,0,y);g.addColorStop(0,glow);g.addColorStop(.7,"rgba(255,235,205,.05)");c.fillStyle=g;c.fillRect(0,y-H+8,w,H-8);
      for(let x=16+rnd()*20;x<w-60;){const k=pick(kinds),q=pick(inks),u=k===coat?H*1.1:k===bust?H*.62:k===folded?H*.62:H*(.42+rnd()*.24);if(x+u>w-8)break;c.fillStyle="rgba(40,26,14,.28)";c.beginPath();c.ellipse(x+u*.5,y-1,u*.55,4,0,0,7);c.fill();k(c,x,y,u,q,H);x+=u+H*(.14+rnd()*.3);}
      c.fillStyle=wood_;c.fillRect(0,y,w,8);c.fillStyle="#fff3d6";c.fillRect(0,y+8,w,3);}});
  const shelf={zegna:goods("#b98f63","rgba(255,226,180,.75)",["#3b3630","#6f5a45","#c9b494","#26282c","#a4532c"],[shoe,shoe,bag,folded,coat],4,"#7a5a3a"),
      tiffany:goods("#e2ddd2","rgba(255,250,238,.8)",["#79c9c2","#8fd2cc","#6dbdb6"],[box,box,bust],4,"#cfc8ba"),
      cartier:goods("#b99a72","rgba(255,238,206,.75)",["#8e1f2c","#7c1824","#c9a35f"],[box,bust,bust],3,"#5f4630"),
      dior:goods("#cbb594","rgba(255,244,222,.75)",["#23222a","#8a7458","#d9cdb8","#3d4a6a","#7b2f35"],[bag,bag,hat,shoe],4,"#e9e2d2")},shelfM={};
  for(const n in shelf)shelfM[n]=std("#fff",.8,0,{map:shelf[n],emissive:"#fff",emissiveMap:shelf[n],emissiveIntensity:.42});
  function room(w,[a,b,y0,y1],kind,{depth=2.6,sill=y0,glass=see,frame=M.black,cols=1,back,items=0,plate=true,f=.06}={}){
    const n=Math.max(1,Math.round((b-a)/3)),bw=(b-a)/n;
    if(back)w.pane(shops,back,a,b,sill,y1,-depth);else for(let i=0;i<n;i++)w.pane(shops,shelfM[kind],a+i*bw,a+(i+1)*bw,sill,y1,-depth,(t,y)=>[(t-a-i*bw)/bw,(y-sill)/(y1-sill)]);
    const q=(m,...p)=>face(shops,m,p.map(e=>w.at(...e)));
    q(floor,[a,sill+.02,0],[b,sill+.02,0],[b,sill+.02,-depth],[a,sill+.02,-depth]);q(ceil,[a,y1,-depth],[b,y1,-depth],[b,y1,0],[a,y1,0]);
    q(warm,[a,sill,0],[a,sill,-depth],[a,y1,-depth],[a,y1,0]);q(warm,[b,sill,-depth],[b,sill,0],[b,y1,0],[b,y1,-depth]);
    for(let i=0;i<Math.ceil((b-a)/1.1);i++)for(const d of [.6,1.6]){const x=a+.5+i*1.1;if(x<b-.2)q(lamp,[x-.06,y1-.02,-d-.12],[x+.06,y1-.02,-d-.12],[x+.06,y1-.02,-d],[x-.06,y1-.02,-d]);}
    if(plate)w.pane(shops,glass,a,b,y0,y1,-.05);
    for(let i=0;i<=cols;i++){const x=a+(b-a)*i/cols;w.bar(shops,frame,Math.max(a,x-f/2),Math.min(b,x+f/2),y0,y1,-.12,.03,true,false);}w.bar(shops,frame,a,b,y1-f,y1,-.12,.03,false);w.bar(shops,frame,a,b,y0,y0+f,-.12,.03,false);
    for(let i=0;i<items;i++){const x=a+(i+.6)*(b-a)/(items+.2),e=-.75-.5*(i%2);w.bar(shops,wood,x-.24,x+.24,sill+.02,sill+.55+.35*(i%2),e-.45,e,true);if(i%2&&(kind==="zegna"||kind==="dior"))pairs.push({p:w.at(x,sill+.9,e-.22),turn:w.turn+.35-.7*(i%4>1)});if(i%2===0&&kind!=="cartier"&&kind!=="tiffany")figure(w,x+.62,sill+.02,e-.1,kind==="zegna",kind);}
  }
  // shop dummies, 1.86 m with the head: bald and faceless as in 09.jpg; cut and cloth by house
  const pairs=[],figures=[];function figure(w,x,y,d,man=false,kind="dior"){const c=w.at(x,y,d),n=figures.length;figures.push({p:c,turn:w.turn+[-.5,.25,.6,-.2,.05][n%5],man,top:man?[0,1,2][n%3]:[3,4,5,2][n%4],low:man?[1,6][n%2]:[6,3,5][n%3],hat:kind==="dior",bag:n%2===0,pose:n%2});}
  const swing=(w,x,y0,y1,d=.06)=>{const p=w.at(x,y0,d),q=w.at(x,y1,d);rod(shops,steel,p,q,.018,.018,6);};

  // ---- Zegna: navy glass behind a tartan of thin silver bars
  // 09.jpg: bunches of bars two and four centimetres broad, closer and wider by turns, a hand in front of the glass, crossed by upright bunches
  const silver=std("#c3c5c6",.45,.15,{emissive:"#c3c5c6",emissiveIntensity:.08});
  function tartan(w,a,b,y0,y1,d=.1,cols=null){
    const L=b-a,D=d+.05,bar=(x0,x1,v0,v1,lie)=>{x0=Math.max(a,x0);x1=Math.min(b,x1);v0=Math.max(y0,v0);v1=Math.min(y1,v1);if(x1-x0>.012&&v1-v0>.012)w.bar(shops,silver,x0,x1,v0,v1,D-.04,D+(lie?0:.012),!lie,lie);};
    const run=[[0,.045],[.08,.02],[.13,.045],[.21,.02],[.26,.02],[.33,.045],[.44,.02],[.5,.045],[.58,.02],[.66,.045],[.8,.02],[.87,.045],[1.02,.02],[1.4,.045],[1.47,.02],[2.02,.02],[2.08,.045],[2.17,.02],[2.52,.045]];
    for(let y=y1-.04;y>y0;y-=2.86)for(const [o,h] of run)bar(a,b,y-o-h,y-o,true);
    for(const c of cols??(L>4?[.08,.3,.62,.86]:L>2?[.18,.7]:[.4]))for(const [o,h] of [[0,.022],[.07,.045],[.16,.022],[.29,.045],[.37,.022],[.52,.022]])if(L>.6)bar(a+L*c+o,a+L*c+o+h,y0,y1,false);
  }
  const {canton,chamfer,W1,W2,NE,TI,CA,DI,GB,GN,FA,ZT,BB,RP}=W;
  tartan(ZT[1],.06,ZT[1].L-.05,5.05,17.5);tartan(ZT[2],.05,ZT[2].L,5.05,17.5);
  for(const y of [6.4,8.8,11.2,13.6])ZT[0].bar(podium,M.pale,0,2.4,y,y+.05,0,.06,false);
  const z1=[.7,4.6,.35,2.42],z2=[7,16.6,.35,3];
  NE.pane(shops,M.zegna,0,NE.L,2.5,LOU[0]);tartan(NE,.05,NE.L-.05,3.6,LOU[0]);
  front(W2,M.zegna,0,W2.L,0,LOU[0],[z1,z2,[17,W2.L,0,LOU[0]]]);W2.bar(shops,M.grey,17,W2.L,0,LOU[0],-.3,.12);
  tartan(W2,.05,4.7,3.6,LOU[0]);tartan(W2,4.7,6.9,.1,LOU[0],.1,[.28]);tartan(W2,6.95,16.9,3.1,LOU[0],.1,[.16,.52,.9]);
  room(W2,z1,"zegna",{cols:2,items:3,depth:2.4,frame:M.steel});room(W2,z2,"zegna",{cols:4,items:6,depth:3.6,frame:M.steel});
  W2.bar(shops,M.black,.4,4.9,2.45,3.55,.02,.5);word(shops,W2,"ZEGNA",1.4,4,2.66,3.32,.56,"#fff3ea",fonts.serif,700,{emissive:"#fff1e2",emissiveIntensity:.55});
  // the corner over the pavement: a ceiling of metal sheets with lamps, the shop behind, the way in to the escalators
  face(shops,M.grey,[[31.6,2.44,-7.9],[38.2,2.44,-7.9],[38.2,2.44,-.9],[31.6,2.44,-.9]]);
  for(const x of [32.8,34.6,36.4])for(const z of [-6.8,-4.6,-2.4]){const n=10,p=Array.from({length:n},(_,i)=>[x+.13*Math.cos(i/n*6.283),2.42,z+.13*Math.sin(i/n*6.283)]);face(shops,lamp,p);}
  {const c=wall([33.4,-1.2],[33.4,-7.6]);room(c,[.3,6.1,.3,2.42],"zegna",{cols:3,items:4,depth:2,frame:M.steel});c.pane(shops,M.black,0,.3,0,2.44);c.pane(shops,M.black,6.1,6.4,0,2.44);c.pane(shops,M.grey,0,6.4,0,.3);}
  tartan(FA,.05,2,3.55,4.95,.04);tartan(FA,5.8,6.95,3.55,4.95,.04);
  // green glass beside the way in, with the building's directory as it read in April 2021 (08.jpg); it faces who comes from Kowloon Park Drive
  {const w=wall([36.5,-.62],[39.2,-.62]);w.pane(shops,greenSee,0,w.L,.08,2.42);wall([39.2,-.66],[36.5,-.66]).pane(shops,greenSee,0,w.L,.08,2.42);for(const x of [0,w.L])w.bar(shops,M.steel,x-.02,x+.02,.02,2.44,-.06,.02,true,false);
    sheet(shops,w,.25,2.45,.42,2.12,.03,1024,791,(c,W_,H)=>{
      c.fillStyle="#3f5c56";c.fillRect(0,0,W_,150);c.textBaseline="middle";c.strokeStyle="#eef3f0";c.lineWidth=13;c.beginPath();c.moveTo(92,34);c.lineTo(40,75);c.lineTo(92,116);c.stroke();c.fillStyle="#eef3f0";c.font=`500 84px ${fonts.hei}`;c.fillText("北京道一號",130,78);c.font=`300 92px ${fonts.thin}`;c.fillStyle="#6fb3e0";c.fillText("one",566,76);const l=c.measureText("one").width;c.fillStyle="#eef3f0";c.fillText("peking",566+l,76);
      const rows=[[["","大堂","Lobby"],["9/F","海港薈","Victoria Harbour Supreme"]],[["L/F","","The Tiffany Blue Box Cafe"],["10/F","御寶軒","Imperial Treasure"]],[null,["11/F","東海薈","East Ocean Seaview Restaurant"]],[["7/F","功德林上海素食館","Kung Tak Lam"],["28/F","胡同","Hutong"]],[["8/F","火間土","Kamado Japanese Dining"],["29/F","","aqua tokyo+aqua roma"]],[["","金饍韓國料理","Kimchee Korean Restaurant"],["30/F","","aqua spirit"]]];
      rows.forEach((row,i)=>{const y=160+i*104;c.fillStyle="#36504bcc";c.fillRect(0,y,W_,94);row.forEach((e,j)=>{if(!e)return;const x=j*540+14;c.fillStyle="#eef3f0";c.font=`400 34px ${fonts.thin}`;c.fillText(e[0],x,y+47);c.font=`500 32px ${fonts.hei}`;if(e[1])c.fillText(e[1],x+92,y+28);c.font=`400 ${e[1]?28:34}px ${fonts.thin}`;c.fillText(e[2],x+92,e[1]?y+67:y+47,j?362:430);});});},{emissive:"#fff",emissiveIntensity:.35});}

  // ---- the hall behind the glass box: pleated metal wall, a pair of escalators, a stone wall, a strip of light
  {
    const pane=(w,a,b,y0,y1)=>w.pane(podium,greenSee,a,b,y0,y1);
    pane(GB,.3,GB.L,3.2,12.3);pane(GN,0,GN.L,3.2,12.3);for(let i=1;i<9;i++)GB.bar(podium,M.edge,i*GB.L/9-.012,i*GB.L/9+.012,3.2,12.3,-.16,0,true,false);block(podium,greenSee,40.95,41.13,3.2,12.3,-.4,-.2,"tu");
    // ground floor: glass doors in ribbed metal, the fascia over them
    const g=[1.9,7.6,0,2.5];front(GB,M.grille,0,GB.L,0,2.55,[g,[7.9,GB.L,.3,2.5]],-.5);
    for(let i=0;i<=6;i++)GB.bar(shops,M.steel,1.9+i*.95-.03,1.9+i*.95+.03,0,2.5,-.62,-.5,true,false);GB.pane(shops,see,1.9,7.6,.05,2.48,-.55);for(const x of [3.65,3.85,5.55,5.75])swing(GB,x,.9,1.9,-.46);
    sheet(shops,GB,7.9,GB.L-.05,.35,2.46,-.44,256,180,(c,w,h)=>{const q=c.createLinearGradient(0,0,w,h);q.addColorStop(0,"#8c2f33");q.addColorStop(1,"#5c1c22");c.fillStyle=q;c.fillRect(0,0,w,h);c.strokeStyle="#d9b98a";c.lineWidth=2;for(let i=0;i<5;i++){c.beginPath();c.arc(w*.6,h*1.05,h*(.3+i*.15),3.3,5.9);c.stroke();}},{transparent:false,depthWrite:true});
    GB.bar(podium,M.white,-.1,GB.L+.2,2.48,2.58,-.4,1.15);for(let i=0;i<=10;i++)GB.bar(podium,M.edge,i*GB.L/10-.03,i*GB.L/10+.03,2.58,2.7,-.3,1.1,false);
    // The light of 13.jpg is painted in: warm from the strips at the foot of the pleats and along the stone wall, brightest upstairs.
    // The shape of the landing beyond the escalators is a guess; it is closed on every side.
    const lit=(w_,h_,paint,k="#b1a69c")=>new T.MeshBasicMaterial({color:k,map:hk.canvas(w_,h_,paint)}),GOLD=new T.MeshBasicMaterial({color:"#ffe3b4"}),dim=new T.MeshBasicMaterial({color:"#8d7862"}),bottom=38.3,TOP=7.27,rise=x=>Math.min(TOP,Math.max(0,(bottom-x)*.577)),X0=14,X1=36.4,Hh=12.28;
    const granite=(c,w,h,px,r)=>{for(let i=0;i<w*h/26;i++){c.fillStyle=r()<.5?"rgba(60,46,38,.16)":"rgba(236,220,204,.15)";c.fillRect(r()*w,r()*h,1+r()*1.6,1+r()*1.6);}};
    // the stone wall, west to east; the escalators climb to the left
    const stoneWall=lit(1792,982,(c,w,h)=>{const r=hk.rng(13),k=w/(X1-X0),X=x=>(x-X0)*k,Y=y=>h-y*k;const g=c.createLinearGradient(0,0,w,0);g.addColorStop(0,"#cdb498");g.addColorStop(.35,"#a99686");g.addColorStop(1,"#8c7f76");c.fillStyle=g;c.fillRect(0,0,w,h);
      granite(c,w,h,k,r);for(let j=0;j<8;j++)for(let i=0;i<8;i++){c.fillStyle=`rgba(${r()<.5?"40,28,20":"255,238,216"},${.02+r()*.05})`;c.fillRect(X(X0+i*2.8),Y((j+1)*1.6),2.8*k,1.6*k);}
      c.fillStyle="rgba(52,38,30,.6)";for(let y=1.6;y<Hh;y+=1.6)c.fillRect(0,Y(y),w,1.6);for(let x=2.8;x<X1-X0;x+=2.8)c.fillRect(x*k,0,1.6,h);
      const path=()=>{c.beginPath();c.moveTo(X(X0),Y(TOP+.35));c.lineTo(X(25.4),Y(TOP+.35));c.bezierCurveTo(X(28.4),Y(6.4),X(32.5),Y(3),X(35.2),Y(.1));};
      c.lineCap="round";for(const [l,a] of [[330,.05],[230,.07],[150,.1],[90,.16],[46,.28],[20,.6]]){c.strokeStyle=`rgba(255,214,150,${a})`;c.lineWidth=l;path();c.stroke();}c.strokeStyle="#fff4d8";c.lineWidth=11;path();c.stroke();
      c.fillStyle="#2b221d";c.fillRect(X(34.9),Y(3.6),7,3.6*k);c.fillStyle="rgba(0,0,0,.18)";c.fillRect(X(34.9)+7,Y(3.6),1.05*k,3.6*k);});
    const N=wall([X0,.9],[X1,.9]);N.pane(podium,stoneWall,0,N.L,0,Hh,0,(t,y)=>[t/N.L,y/Hh]);
    // blue-green granite turns the corner to the doors
    const blue=lit(256,1024,(c,w,h)=>{const r=hk.rng(5);c.fillStyle="#5f868d";c.fillRect(0,0,w,h);for(let i=0;i<9000;i++){c.fillStyle=r()<.5?"rgba(24,48,54,.3)":"rgba(190,220,222,.22)";c.fillRect(r()*w,r()*h,2,2);}c.fillStyle="#2f5058";for(let y=0;y<h;y+=134)c.fillRect(0,y,w,2);},"#8c999b");
    {const e=wall([X1,.9],[X1,-.4]);e.pane(podium,blue,0,e.L,0,Hh,0,(t,y)=>[t/e.L,y/Hh]);}
    // pleats: shallow folds standing on a sloping wall, a strip of light between
    const fold=[0,1].map(q=>lit(64,512,(c,w,h)=>{const g=c.createLinearGradient(0,h,0,0);for(const [at,k] of q?[[0,"#ffeecb"],[.05,"#dcc3a0"],[.22,"#918f8e"],[1,"#6f7377"]]:[[0,"#fff4da"],[.05,"#f7e2be"],[.22,"#c9c7c3"],[1,"#b1b4b7"]])g.addColorStop(at,k);c.fillStyle=g;c.fillRect(0,0,w,h);c.fillStyle="#6b5d5155";c.fillRect(q?0:w-3,0,3,h);},"#d0cdca")),
      low=lit(512,256,(c,w,h)=>{const g=c.createLinearGradient(0,h,0,0);g.addColorStop(0,"#716962");g.addColorStop(1,"#b8a48e");c.fillStyle=g;c.fillRect(0,0,w,h);granite(c,w,h,20,hk.rng(8));c.fillStyle="#4d413a88";for(let x=0;x<w;x+=128)c.fillRect(x,0,2,h);});
    for(const [p,q] of [[[X0,6.1],[38.2,6.1]],[[38.2,6.1],[41.7,9.9]]]){const w=wall(q,p),n=Math.round(w.L/.42);
      const foot=t=>{const x=w.at(t,0)[0];return x>38.2?.35:rise(x)+(x<25.7?.25:.75);};
      for(let i=0;i<n;i++){const a=i*w.L/n,b=(i+1)*w.L/n,c=(a+b)/2,[ya,yb,yc]=[foot(a),foot(b),foot(c)],T1=11.6,o=.24;
        face(podium,fold[0],[w.at(a,ya),w.at(c,yc,o),w.at(c,T1,o),w.at(a,T1)],[[0,0],[1,0],[1,1],[0,1]]);face(podium,fold[1],[w.at(c,yc,o),w.at(b,yb),w.at(b,T1),w.at(c,T1,o)],[[0,0],[1,0],[1,1],[0,1]]);
        face(podium,GOLD,[w.at(a,ya-.13,.03),w.at(b,yb-.13,.03),w.at(b,yb+.01,.03),w.at(a,ya+.01,.03)]);
        face(podium,low,[w.at(a,0,.02),w.at(b,0,.02),w.at(b,yb-.1,.02),w.at(a,ya-.1,.02)],[[a/3,0],[b/3,0],[b/3,(yb)/5],[a/3,(ya)/5]]);}
      w.pane(podium,dim,0,w.L,11.6,Hh+.02,.25);w.bar(podium,GOLD,0,w.L,11.5,11.62,.25,.34,false);
      const back=wall(p,q);back.pane(podium,hall,0,back.L,0,Hh,.1);}
    // ceiling: bright upstairs, brown over the glass box; rows of small lamps, closer upstairs
    const roofM=lit(512,16,(c,w,h)=>{const g=c.createLinearGradient(0,0,w,0);for(const [a,k] of [[0,"#fff3d6"],[.35,"#f6ddb2"],[.55,"#a98f72"],[.75,"#6b5d50"],[1,"#544a42"]])g.addColorStop(a,k);c.fillStyle=g;c.fillRect(0,0,w,h);},"#c6b096"),U=x=>[(x-X0)/(42.5-X0),.5];
    {const q=[[X0,Hh,.9],[X1,Hh,.9],[X1,Hh,6.1],[X0,Hh,6.1]],e=[[X1,Hh,-.42],[41.05,Hh,-.42],[42.4,Hh,10.4],[41.75,Hh,10.4],[38.2,Hh,6.1],[X1,Hh,6.1]];face(podium,roofM,q,q.map(v=>U(v[0])));face(podium,roofM,e,e.map(v=>U(v[0])));}
    for(let x=14.8,i=0;x<41;x+=x<25?1.05:2.1,i++)for(const z of x<25?[1.7,2.9,4.1,5.3]:[1.8,3.5,5.2]){const y=Hh-.02,a=.07;face(podium,lamp,[[x-a,y,z-a],[x+a,y,z-a],[x+a,y,z+a],[x-a,y,z+a]]);}
    const glowEnd=lit(256,256,(c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,"#fff8e6");g.addColorStop(1,"#f0d3a2");c.fillStyle=g;c.fillRect(0,0,w,h);c.fillStyle="#c9a87a66";for(let x=0;x<w;x+=64)c.fillRect(x,0,2,h);},"#f3dcb4");
    // the ground floor stands half a metre back: its south return, seen beside the doors from the pavement
    for(const e of [wall([42.6,10.49],[41.3,10.49]),wall([41.3,10.51],[42.6,10.51])])e.pane(podium,M.grille,0,e.L,0,3.2);
    {const e=wall([42.44,10.46],[41.7,9.9]);e.pane(podium,dim,0,e.L,3.1,Hh+.02);}
    {const e=wall([X0,6.1],[X0,.9]);e.pane(podium,glowEnd,0,e.L,0,Hh,0,(t,y)=>[t/e.L,y/Hh]);}
    // floors: metal strips below, stone upstairs
    const floorM=lit(512,512,(c,w,h)=>{c.fillStyle="#978b82";c.fillRect(0,0,w,h);for(let y=0;y<h;y+=16){c.fillStyle="#6f625a";c.fillRect(0,y,w,2);c.fillStyle="#c5ab8f55";c.fillRect(0,y+3,w,5);}});floorM.map.wrapS=floorM.map.wrapT=T.RepeatWrapping;floorM.map.repeat.set(.5,.5);
    for(const q of [[[X0,.06,.9],[X0,.06,6.1],[X1,.06,6.1],[X1,.06,.9]],[[X1,.06,-.4],[X1,.06,6.1],[38.2,.06,6.4],[41.4,.06,10.45],[42.42,.06,10.45],[41.1,.06,-.4]]])face(podium,floorM,q,q.map(v=>[v[2],v[0]]));
    face(podium,floorM,[[X0,TOP,.9],[X0,TOP,6.1],[25.2,TOP,6.1],[25.2,TOP,.9]],[[0,0],[5,0],[5,11],[0,11]]);face(podium,hall,[[25.2,0,.9],[25.2,0,6.1],[25.2,TOP,6.1],[25.2,TOP,.9]].reverse());
    const e=window.HK_PROPS.escalator({hk,rise:7.2,angle:30,step:1,flights:2,gap:.05,directions:["up","down"],balustrade:"glass",light:"handrail"});e.position.set(38.9,.07,3.55);e.rotation.y=Math.PI;e.name="one-peking_escalators";podium.add(e);
    // the pit under the lower landing would show below the pavement: end everything at street level; the glass and steel take the gold of the room
    const gilt=clad.metal(std("#94887a",.35,.4,{emissive:"#8f7048",emissiveIntensity:.07}),{sky:"#eadbc2",up:"#d8c19c",town:"#5e5146",finish:"polished",matte:.25,across:5,roofs:6});
    e.updateMatrixWorld(true);const v=new T.Vector3();e.traverse(o=>{if(!o.isMesh||o.isInstancedMesh)return;const g=o.geometry=o.geometry.clone(),a=g.attributes.position;const back=new T.Matrix4().copy(o.matrixWorld).invert();for(let i=0;i<a.count;i++){v.fromBufferAttribute(a,i).applyMatrix4(o.matrixWorld);if(v.y<.01){v.y=.01;v.applyMatrix4(back);a.setXYZ(i,v.x,v.y,v.z);}}
      const m=o.material;if(/steel/.test(o.name))o.material=gilt;else if(m.isMeshStandardMaterial&&/glass/.test(o.name+m.name)){const n=o.material=m.clone();n.defines={...m.defines};n.onBeforeCompile=m.onBeforeCompile;n.customProgramCacheKey=m.customProgramCacheKey;n.color.multiply(new T.Color("#d9b98c"));n.emissive=new T.Color("#c98f45");n.emissiveIntensity=m.transparent?.3:.12;if(m.transparent)n.opacity=Math.max(.3,m.opacity);}});
    // a white board stands behind the glass (December 2022): its words are an advertisement, ours is blank with two bands of colour
    {const c=hk.canvas(512,340,(c,w,h)=>{c.fillStyle="#e6e5e0";c.fillRect(0,0,w,h);c.fillStyle="#b9c3c4";c.fillRect(34,h*.3,w*.55,26);c.fillRect(34,h*.52,w*.55,26);c.fillStyle="#c98f7c";c.fillRect(w*.76,h*.82,w*.17,16);}),m=std("#fff",.7,0,{map:c,emissive:"#fff",emissiveMap:c,emissiveIntensity:.12});GB.pane(podium,m,2.4,8,3.45,6.95,-.45,(t,y)=>[(t-2.4)/5.6,(y-3.45)/3.5]);
      const b=wall([GB.at(8,0,-.47)[0],GB.at(8,0,-.47)[2]],[GB.at(2.4,0,-.47)[0],GB.at(2.4,0,-.47)[2]]);b.pane(podium,hall,0,b.L,3.45,6.95);}
  }

  // ---- Tiffany: grey metal with rows of small raised scales, tall windows, a bronze door
  {
    const A=7.95,Z=11.95,door=[A,Z,.12,3.4],upper=[A,Z,4.45,6.9],wins=[[1.6,3.1],[4.2,5.7],[13.4,14.9],[17.8,19.3]],holes=[door,upper,...wins.map(([a,b])=>[a,b,.5,6.9])];
    front(TI,M.tiffany,0,TI.L,.1,11.1,holes);TI.bar(shops,M.black,0,TI.L,0,.12,-.1,.04);
    for(const h of holes.slice(2))room(TI,h,"tiffany",{frame:M.bronze,cols:1,depth:1.6,f:.1});
    // 10.jpg: a grey-blue frame the height of both storeys, its fascia with raised letters, three lit panes of the house's blue above
    for(const [a,b] of [[A-.28,A],[Z,Z+.28]])TI.bar(shops,M.tif,a,b,.12,7,-.1,.16);TI.bar(shops,M.tif,A-.02,Z+.02,3.36,4.38,-.4,.1);TI.bar(shops,M.tif,A-.3,Z+.3,4.38,4.5,-.2,.24);TI.bar(shops,M.tif,A-.3,Z+.3,6.88,7.02,-.2,.24);
    const tq=std("#22b9c6",.35,0,{emissive:"#12b4c4",emissiveIntensity:.42});TI.pane(shops,tq,A,Z,4.5,6.9,-.12);for(let i=1;i<3;i++)TI.bar(shops,M.tif,A+i*(Z-A)/3-.05,A+i*(Z-A)/3+.05,4.5,6.9,-.12,.06,true,false);
    caps(shops,TI,A+.38,Z-.32,3.6,4.13,.105,"#2f3a42");caps(shops,TI,A+.35,Z-.35,3.62,4.15,.15,"#fbfaf5",{emissive:"#ffffff",emissiveIntensity:.6});
    // jambs and lintel in embossed dark metal, three leaves of glass a metre back
    const stamp=hk.canvas(128,128,(c,w,h)=>{c.fillStyle="#625f5c";c.fillRect(0,0,w,h);for(let y=0;y<8;y++)for(let x=0;x<8;x++){c.fillStyle=(x*3+y*5)%7<3?"#7b7772":"#524f4c";c.fillRect(x*16+3,y*16+(x%2)*8,5,11);}}),st=std("#b5b0aa",.28,.45,{map:stamp,bumpMap:stamp,bumpScale:.8,emissive:"#a89c8c",emissiveMap:stamp,emissiveIntensity:.3});stamp.wrapS=stamp.wrapT=T.RepeatWrapping;stamp.repeat.set(2,2);
    const Q=(m,uv,...p)=>face(shops,m,p.map(e=>TI.at(...e)),uv),H_=3.38;
    Q(st,[[0,0],[1,0],[1,3.3],[0,3.3]],[A,.12,-.1],[A,.12,-1],[A,H_,-1],[A,H_,-.1]);Q(st,[[0,0],[1,0],[1,3.3],[0,3.3]],[Z,.12,-1],[Z,.12,-.1],[Z,H_,-.1],[Z,H_,-1]);Q(st,[[0,0],[4,0],[4,1],[0,1]],[A,H_,-1],[Z,H_,-1],[Z,H_,-.4],[A,H_,-.4]);
    TI.bar(shops,M.black,A,Z,.12,.17,-1,.2);TI.bar(shops,M.black,A-.3,Z+.3,0,.13,0,.35);for(let i=0;i<4;i++){const x=A+.5+i;Q(lamp,null,[x-.05,H_-.01,-.7],[x+.05,H_-.01,-.7],[x+.05,H_-.01,-.6],[x-.05,H_-.01,-.6]);}
    const cut=[A,A+1.2,A+2.8,Z];for(let i=0;i<3;i++){TI.pane(shops,see,cut[i],cut[i+1],.17,3.2,-.97);swing(TI,i===2?cut[2]+.16:cut[i+1]-.16,1,1.9,-.86);}
    for(const x of cut)TI.pane(shops,st,Math.max(A,x-.08),Math.min(Z,x+.08),.17,3.2,-.9,(t,y)=>[t*6.2,y]);TI.pane(shops,st,A,Z,3.2,H_,-.9,(t,y)=>[t,y*6]);
    // the shop: a pale floor, a ceiling with two frames of light, cases in rows, blue boxes on the wall, a sofa
    {const D=8,F=.17,C=3.36,U=std("#c4ae8c",.18,.05,{emissive:"#e0b780",emissiveIntensity:.18}),W_=std("#c9ae88",.8,0,{emissive:"#e3b87e",emissiveIntensity:.24}),K=std("#e2cfae",.9,0,{emissive:"#efcf9c",emissiveIntensity:.32}),box=std("#6b6257",.4,.3,{emissive:"#6a5136",emissiveIntensity:.2}),blue_=std("#5fbcb6",.6,0,{emissive:"#54b7b0",emissiveIntensity:.35}),sofa=std("#7c6a55",.95,0,{emissive:"#6a563f",emissiveIntensity:.25}),a=A-1.4,b=Z+1.6;
      Q(U,null,[a,F,-1.05],[b,F,-1.05],[b,F,-D],[a,F,-D]);Q(K,null,[a,C,-D],[b,C,-D],[b,C,-1.05],[a,C,-1.05]);Q(W_,null,[a,F,-1.05],[a,F,-D],[a,C,-D],[a,C,-1.05]);Q(W_,null,[b,F,-D],[b,F,-1.05],[b,C,-1.05],[b,C,-D]);Q(W_,null,[a,F,-1.04],[a,C,-1.04],[A,C,-1.04],[A,F,-1.04]);Q(W_,null,[Z,F,-1.04],[Z,C,-1.04],[b,C,-1.04],[b,F,-1.04]);
      for(let i=0;i<2;i++)TI.pane(shops,shelfM.tiffany,a+i*(b-a)/2,a+(i+1)*(b-a)/2,F,C,-D,(t,y)=>[(t-a)/(b-a)*2-i,(y-F)/(C-F)]);
      for(const [d0,d1] of [[1.7,3.7],[4.5,6.8]]){const x0=A+.2,x1=Z-.2,y=C-.03,e=.09;for(const [p,q,m,n] of [[x0,x1,d0,d0+e],[x0,x1,d1-e,d1],[x0,x0+e,d0,d1],[x1-e,x1,d0,d1]])Q(lamp,null,[p,y,-n],[q,y,-n],[q,y,-m],[p,y,-m]);}
      for(const [x0,x1,d] of [[A+.1,A+1.5,-2.5],[A+1.95,A+3.1,-3.1],[A+.1,A+1.5,-4.2],[A+1.95,A+3.1,-5],[A+.1,A+1.5,-5.9]]){TI.bar(shops,box,x0,x1,F,.92,d-.6,d,true);TI.bar(shops,lamp,x0+.03,x1-.03,.93,.96,d-.57,d-.03,true);TI.bar(shops,see,x0,x1,.96,1.24,d-.6,d,true);for(let i=0;i<5;i++){const x=x0+.12+i*(x1-x0-.24)/5;TI.bar(shops,i%2?blue_:K,x,x+.11,.97,1.05+.04*(i%3),d-.36,d-.24,true);}}
      TI.bar(shops,sofa,Z+.2,b-.05,F,.6,-4.6,-2.6,true);TI.bar(shops,sofa,b-.35,b-.05,.6,1.05,-4.6,-2.6,true);
      for(let i=0;i<6;i++)for(let j=0;j<4;j++)if((i*5+j*3)%7>1){const d=-3.2-i*.36,y=1.35+j*.3;const e=[b-.12,b-.01];Q(blue_,null,[e[0],y,d-.3],[e[0],y,d],[e[0],y+.24,d],[e[0],y+.24,d-.3]);}
      for(const [x,d,m] of [[A+.7,-3.6,true],[A+2.6,-6.2,true]])figure(TI,x,F,d,m,"staff");}
    const inside=(x,y)=>holes.some(h=>x>h[0]-.3&&x<h[1]+.3&&y>h[2]-.4&&y<h[3]+.45)||(x>7&&x<16&&y>9.4);
    for(let r=0,y=.55;y<9.9;y+=.46,r++)for(let i=0;i<42;i++){const x=.3+i*.53+(r%2)*.265,s=1-Math.max(0,y-7)*.2;if(x>TI.L-.4||inside(x,y)||s<.45)continue;
      const e=[0,.25,.5,.75,1].map(k=>{const v=Math.sin(k*Math.PI);return[TI.at(x-.15*s*v-.04*s*k,y+.5*s*k,.012),TI.at(x+.02*s*v-.04*s*k,y+.5*s*k,.012+.045*s*v),TI.at(x+.075*s*v-.04*s*k,y+.5*s*k,.012)];});
      for(let k=0;k<4;k++){const [a,b]=[e[k],e[k+1]];face(shops,M.tiffany,k===3?[a[0],a[1],b[0]]:k?[a[0],a[1],b[1],b[0]]:[a[0],b[1],b[0]]);face(shops,M.scale,k===3?[a[1],a[2],b[0]]:k?[a[1],a[2],b[2],b[1]]:[a[0],b[2],b[1]]);}}
    // lit blade signs, in pairs
    for(const x of [3.65,12.35,16.4]){const p=TI.at(x,4.42,.55),z=p[2];block(shops,M.edge,p[0]-.05,p[0]+.05,3.14,5.7,z-.42,z+.42);for(const e of [1,-1]){const w=e>0?wall([p[0]+.06,z+.4],[p[0]+.06,z-.4]):wall([p[0]-.06,z-.4],[p[0]-.06,z+.4]);
        sheet(shops,w,0,.8,3.17,5.67,.01,160,548,(c,W_,H)=>{c.fillStyle="#2b2826";c.fillRect(0,0,W_,H);c.strokeStyle="#fff6e8";c.lineWidth=7;c.strokeRect(9,9,W_-18,H-18);c.translate(W_/2,H-34);c.rotate(-Math.PI/2);c.fillStyle="#fff6e8";c.font=`500 74px ${fonts.old}`;c.textAlign="left";c.textBaseline="middle";const l=c.measureText("TIFFANY & CO.").width;c.scale((H-68)/l,1);c.fillText("TIFFANY & CO.",0,4);},{transparent:false,depthWrite:true,emissive:"#fff",emissiveIntensity:.5});}
      block(shops,M.edge,p[0]-.04,p[0]+.04,4.36,4.46,z+.4,-7.85);}
  }

  // ---- Cartier: mirrors that lean out to the west, their edges stepping up the wall in zigzags with bronze returns (11.jpg); marble and awnings below
  {
    const H0=3.95,H1=LOU[0]-.08,cols=15,b=CA.L/cols;
    CA.pane(shops,M.mirrorB,0,CA.L,H0,H1,-.02);
    // each edge is a short flash of three steps climbing to the west, thickest in the middle; the next one starts half a sheet away
    {const tall=(H1-H0)/6,Z=[[0,0,.02],[.2,.05,.1],[.32,.34,.11],[.54,.39,.11],[.66,.68,.11],[.88,.73,.1],[1,1,.02]],lim=x=>Math.min(CA.L-.03,Math.max(.03,x));
      for(let r=0;r<6;r++)for(let i=-2;i<=cols;i++)for(let k=0;k<Z.length-1;k++){const [u0,s0,e0]=Z[k],[u1,s1,e1]=Z[k+1],o=(i+r*.3%1)*b,y0=H0+(r+u0)*tall,y1=H0+(r+u1)*tall,w0=s0*.8,w1=s1*.8,xa=lim(o+w0),xb=lim(o+b+w0),xc=lim(o+b+w1),xd=lim(o+w1);if(xb-xa<.1&&xc-xd<.1)continue;
        face(shops,M.mirrorM,[CA.at(xa,y0,.02),CA.at(xb,y0,.02+e0),CA.at(xc,y1,.02+e1),CA.at(xd,y1,.02)]);
        face(shops,M.mirrorB,[CA.at(xb,y0,.02+e0),CA.at(xb,y0,.02),CA.at(xc,y1,.02),CA.at(xc,y1,.02+e1)]);}}
    CA.bar(shops,M.black,0,CA.L,H1,H1+.08,-.1,.26);for(const x of [0,CA.L-.12])CA.bar(shops,M.black,x,x+.12,0,H1+.08,-.1,.3,true,false);
    CA.bar(shops,line,.15,CA.L-.15,H0-.07,H0-.02,.02,.1,false);CA.bar(shops,M.black,0,CA.L,H0-.02,H0+.03,0,.26,false);
    const wins=[[1.4,3.8],[5.1,7.5],[8.8,11.2],[13.8,17.3]];front(CA,M.marble,.12,CA.L-.12,.12,H0-.05,wins.map(([a,c],i)=>[a,c,i===2?.12:.45,3.05]));CA.bar(shops,M.grey,0,CA.L,0,.13,-.1,.06);
    wins.forEach(([a,c],i)=>{room(CA,[a,c,i===2?.12:.45,3.05],"cartier",{frame:M.bronze,cols:i===3?3:2,depth:i===2?4:1.7,items:i===2?0:2,f:.08});if(i===2)for(const x of [9.9,10.1])swing(CA,x,.9,2,.08);
      // awning with a straight valance
      const t0=a-.25,t1=c+.25,q=[[t0,3.86,.03],[t1,3.86,.03],[t1,3.36,1.05],[t0,3.36,1.05]].map(p=>CA.at(...p)),v=[[t0,3.16,1.05],[t1,3.16,1.05]].map(p=>CA.at(...p));
      face(shops,M.awning,[q[0],q[3],q[2],q[1]].reverse().reverse());face(shops,M.awning,[q[0],q[1],q[2],q[3]]);face(shops,M.awning,[v[0],v[1],q[2],q[3]]);face(shops,M.awning,[v[1],v[0],q[3],q[2]]);
      for(const [e,p] of [[t0,0],[t1,1]]){const s=[CA.at(e,3.4,.03),CA.at(e,3.16,1.05),CA.at(e,3.36,1.05),CA.at(e,3.86,.03)];face(shops,M.awning,p?s.slice().reverse():s);face(shops,M.awning,p?s:s.slice().reverse());}
      word(shops,CA,"Cartier",(t0+t1)/2-.32,(t0+t1)/2+.32,3.2,3.36,1.07,"#4a4a4c",'"Snell Roundhand","Apple Chancery",cursive',500);
      {const p=CA.at(t1+.015,0,1.02),q=CA.at(t1+.015,0,.12),e=wall([p[0],p[2]],[q[0],q[2]]);word(shops,e,"Cartier",.12,.72,3.26,3.5,.01,"#3c3c3e",'"Snell Roundhand","Apple Chancery",cursive',500);}});
    for(const [d,y] of [[.62,.13],[.3,.26]])CA.bar(shops,M.marble,8.6,11.4,0,y,-.1,d,true);
    for(const x of [8.75,11.25]){const p=[[.55,.13],[.55,.95],[.45,1.02],[.12,1.12],[.12,.26]].map(([d,y])=>CA.at(x,y,d));for(let i=0;i<4;i++)rod(shops,M.steel,p[i],p[i+1],.02,.02,6);}
    // the awnings read "Cartier" at full size in 11.jpg, on the end that faces Canton Road and small on the front; of the name on the mirrors only a "C" shows, so it is left out
  }

  // ---- Dior: pale glass with a fine cane pattern in sheets of 1.02 m, dark plinth; black glass beside it on Canton Road
  {
    const joints=(w,a,b,n,holes=[])=>{for(let i=0;i<=n;i++){const x=a+(b-a)*i/n;for(const [y0,y1] of [[.35,3.2],[3.2,6.78],[6.78,LOU[0]]])if(!holes.some(h=>x>h[0]+.05&&x<h[1]-.05&&y0<h[3]-.1))w.pane(shops,seam,Math.max(a,x-.009),Math.min(b,x+.009),y0,y1,.02);}
      for(const y of [3.2,6.78])w.pane(shops,seam,a,b,y-.009,y+.009,.02);for(let i=1;i<n;i++)for(const y of [3.2,6.78]){const x=a+(b-a)*i/n;rod(shops,stud,w.at(x,y,0),w.at(x,y,.03),.034,.034,8);face(shops,stud,Array.from({length:8},(_,k)=>w.at(x+.034*Math.cos(k*Math.PI/4),y+.034*Math.sin(k*Math.PI/4),.03)));}},seam=std("#96978f",.5,.3),stud=std("#8b8c84",.4,.4);
    const h1=[1.5,DI.L-.7,.37,3.2],h2=[.55,3.85,.12,3.2],h3=[4.9,7.0,.45,3.15];
    front(DI,M.dior,0,DI.L,.35,LOU[0],[h1]);front(chamfer,M.dior,0,chamfer.L,.35,LOU[0],[h2]);front(canton,M.dior,0,7.1,.35,LOU[0],[h3]);joints(DI,0,DI.L,10,[h1]);joints(chamfer,0,chamfer.L,5,[h2]);joints(canton,0,7.1,7,[h3]);
    for(const [w,a,b] of [[DI,0,DI.L],[chamfer,0,.55],[chamfer,3.85,chamfer.L],[canton,0,7.1]])w.bar(shops,M.black,a,b,0,.37,-.1,.05,true);
    room(DI,h1,"dior",{cols:1,depth:1.7,back:std("#a98f4a",.8,0,{emissive:"#b8943f",emissiveIntensity:.22}),f:.08});for(let i=0;i<5;i++)figure(DI,2.6+i*1.45,.39,-.7-.25*(i%2),false,"dior");
    room(chamfer,h2,"dior",{cols:2,depth:3,frame:M.steel,f:.12});for(const x of [2.1,2.3])swing(chamfer,x,.9,2,.08);room(canton,h3,"dior",{cols:1,depth:1.6,f:.12});
    front(canton,M.black,7.1,PARK[0],0,LOU[0],[[8.2,12.4,.4,3.2],[13,14.6,.05,3.2]]);room(canton,[8.2,12.4,.4,3.2],"dior",{cols:2,depth:1.7,items:3});room(canton,[13,14.6,.05,3.2],"dior",{cols:2,depth:2.4});for(const x of [13.7,13.9])swing(canton,x,.9,2,.08);
  }

  // ---- the mouth of the car park: white beams and pipes, a height board, the building's own board and a red one for charging
  {
    const [a,b]=PARK,H=4.2,dp=9,q=(m,...p)=>face(shops,m,p.map(e=>canton.at(...e)));
    front(canton,M.plain,a,canton.L,0,LOU[0],[[a+.4,b,0,H]]);
    q(M.stone,[a+.4,0,0],[a+.4,0,-dp],[a+.4,H,-dp],[a+.4,H,0]);q(M.white,[b,0,-dp],[b,0,0],[b,H,0],[b,H,-dp]);q(M.dark,[a+.4,0,-dp],[b,0,-dp],[b,H,-dp],[a+.4,H,-dp]);q(M.white,[a+.4,H,-dp],[b,H,-dp],[b,H,0],[a+.4,H,0]);q(M.asphalt,[a+.4,.03,0],[b,.03,0],[b,.03,-dp],[a+.4,.03,-dp]);
    for(const d of [1.5,4,6.5])canton.bar(shops,M.white,a+.4,b,H-.55,H,-d-.35,-d);for(const x of [a+1.1,a+1.4,a+4.6]){rod(shops,M.steel,canton.at(x,H-.68,-.4),canton.at(x,H-.68,-dp),.07,.07,8);}
    for(const d of [2.6,5.2])canton.bar(shops,lamp,a+2.6,a+3.9,H-.12,H-.06,-d-.12,-d);
    // the lit board hung from the beams: photographed in November 2013, not seen since (the 2021 picture looks the other way)
    canton.bar(shops,M.black,a+1.1,a+3.9,3.1,3.55,-5.7,-5.5);sheet(shops,canton,a+1.15,a+3.85,3.12,3.53,-5.48,1024,155,(c,w,h)=>{c.fillStyle="#0d0c0a";c.fillRect(0,0,w,h);c.fillStyle="#ffb84a";c.font=`600 62px ${fonts.hei}`;c.textBaseline="middle";c.textAlign="center";c.fillText("停車場入口 · Carpark Entrance",w/2,h/2,820);for(const x of [52,w-52]){c.beginPath();c.moveTo(x-22,h/2);c.lineTo(x,h/2-30);c.lineTo(x+22,h/2);c.lineTo(x+8,h/2);c.lineTo(x+8,h/2+30);c.lineTo(x-8,h/2+30);c.lineTo(x-8,h/2);c.fill();}},{transparent:false,depthWrite:true,emissive:"#fff",emissiveIntensity:.9});for(const t of [1.6,3.4])rod(shops,M.steel,canton.at(a+t,3.55,-5.6),canton.at(a+t,H,-5.6),.02);
    // the south jamb faces north
    const j=wall([canton.at(b,0,-4)[0],canton.at(b,0,-4)[2]-.05],[canton.at(b,0,0)[0]+.06,canton.at(b,0,0)[2]-.05]);
    const board=(t0,t1,paint)=>sheet(shops,Object.assign({},j),t0,t1,.35,3.35,.03,384,Math.round(384*3/(t1-t0)),paint,{transparent:false,depthWrite:true});
    
    board(2.25,3.85,(c,w,h)=>{const g=c.createLinearGradient(0,0,w,h);g.addColorStop(0,"#a3202c");g.addColorStop(1,"#6f1019");c.fillStyle=g;c.fillRect(0,0,w,h);c.fillStyle="#fff";c.textAlign="center";c.font=`600 54px ${fonts.hei}`;c.fillText("電動車充電站",w/2,96);c.font=`500 40px ${fonts.thin}`;c.fillText("EV Charging Station",w/2,150);c.fillStyle="#2f9e57";c.fillRect(w/2-60,190,120,120);c.strokeStyle="#fff";c.lineWidth=8;c.strokeRect(w/2-60,190,120,120);c.beginPath();c.moveTo(w/2+8,210);c.lineTo(w/2-20,254);c.lineTo(w/2+4,254);c.lineTo(w/2-8,292);c.stroke();});
    board(.7,2.2,(c,w,h)=>{c.fillStyle="#e9e6dc";c.fillRect(0,0,w,h);c.textAlign="center";c.fillStyle="#3b3b3a";c.font=`500 56px ${fonts.hei}`;c.fillText("北京道一號",w/2,92);c.font=`300 62px ${fonts.thin}`;c.fillText("onepeking",w/2,160);c.fillStyle="#c9c6bb";for(let i=0;i<9;i++)c.fillRect(34,230+i*54,w-68,3);});
  }

  // ---- the long eaves: paired posts on the louvre band, small lamps under the edge, a camera at the corner
  for(const w of [canton,chamfer,W1,W2])for(let t=w===canton?.45:w===chamfer?-9:3.2;t>0&&t<w.L-.3;t+=6.1)for(const e of [0,.2])w.bar(podium,M.edge,t+e,t+e+.09,LOU[0],13.5,-.12,.07,true,false);
  for(const w of [canton,W1])for(let t=2;t<w.L-1;t+=3.05){const p=w.at(t,13.86,.35);block(podium,M.steel,p[0]-.08,p[0]+.08,13.72,13.86,p[2]-.08,p[2]+.08);}
  {const p=chamfer.at(.2,13.3,1.2);rod(podium,M.edge,chamfer.at(.2,13.3,0),p,.035);block(podium,M.white,p[0]-.1,p[0]+.1,13.05,13.3,p[2]-.16,p[2]+.16);}
  // paving of the way in, inside the plot; the streets belong to the district
  flat(ground,M.asphalt,[[-34,-5],[31,-5],[39,2],[40,17],[-6,16.5],[-35,17]],-.03); // under the shops, well inside the walls
  flat(ground,M.stone,[[33.4,-7.6],[38.2,-7.9],[41.13,-.45],[33.4,-.45]],.05);
  // floodlights over the hoarding
  for(let i=0;i<5;i++){const t=.7+i*1.4,p=BB.at(t,16.9,-1),q=BB.at(t,17.6,1.1);rod(podium,M.edge,p,q,.03);block(podium,M.white,q[0]-.16,q[0]+.16,17.3,17.55,q[2]-.24,q[2]+.24);}

  // ---- the podium's roof: paving, lawn and hedges west of the tower (satellite picture; heights are our guess), plant to the south
  {
    const Y=13.9;block(roof,M.lawn,-34,-24.5,Y,Y+.35,-4,5,"u");block(roof,M.frame,-34.2,-24.3,Y,Y+.3,-4.2,5.2,"u");block(roof,M.timber,-23.4,-17,Y,Y+.08,-5,9,"u");
    for(const [x0,x1,z0,z1] of [[-36.2,-35.2,-3,16],[-34,-17,6.4,7.6],[-34,-18,15.8,17.4]])block(roof,M.hedge,x0,x1,Y,Y+1,z0,z1,"u");
    for(const [x,z] of [[-28,11],[-24.6,11],[-21.2,11]]){block(roof,M.grille,x-1.3,x+1.3,Y,Y+1.9,z-1,z+1,"u");for(const s of [-.6,.6])block(roof,M.dark,x+s-.45,x+s+.45,Y+1.9,Y+2.05,z-.45,z+.45,"u");}
    rod(roof,M.steel,[-30,Y+.5,13.2],[-17,Y+.5,13.2],.2,.2,8);
    for(const [w,L] of [[canton,canton.L],[chamfer,chamfer.L],[W1,W1.L]]){w.bar(roof,M.plain,0,L,Y,14.95,-1.6,-1.25);for(let t=.6;t<L;t+=2)rod(roof,M.steel,w.at(t,14.95,-1.42),w.at(t,15.5,-1.42),.022,.022,4);rod(roof,M.steel,w.at(.1,15.5,-1.42),w.at(L-.1,15.5,-1.42),.025,.025,4);}
  }

  // Dummies: a turned body with shoulders and waist, jointed arms and legs, shoes; each piece drawn once and placed many times.
  {
    const plaid=(base,a,b,n=6)=>hk.canvas(128,128,(c,w,h)=>{c.fillStyle=base;c.fillRect(0,0,w,h);const q=w/n;for(let i=0;i<n;i++){c.fillStyle=a;c.globalAlpha=.5;c.fillRect(i*q,0,q*.38,h);c.fillRect(0,i*q,w,q*.38);c.fillStyle=b;c.globalAlpha=.8;c.fillRect(i*q+q*.6,0,1.6,h);c.fillRect(0,i*q+q*.6,w,1.6);}c.globalAlpha=1;}),
      twill=q=>hk.canvas(64,64,(c,w,h)=>{c.fillStyle=q;c.fillRect(0,0,w,h);c.strokeStyle="rgba(255,255,255,.1)";for(let i=-8;i<16;i++){c.beginPath();c.moveTo(i*8,0);c.lineTo(i*8+64,64);c.stroke();}}),
      tex=[plaid("#cdbfa8","#8d7a62","#5b4c3e"),twill("#6f513b"),twill("#2a3040"),plaid("#7d2430","#2a2226","#d8c9a8"),twill("#23232a"),plaid("#37393f","#8b2531","#e4dccb",4),twill("#3a332e")].map(t=>{t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(3,2);return std("#fff",.88,0,{map:t,emissive:"#fff",emissiveMap:t,emissiveIntensity:.1});}),
      bald=std("#d8c19a",.45,0,{emissive:"#a5845a",emissiveIntensity:.18}),dark_=std("#25211f",.6),shoeM=std("#a8552e",.6,0,{emissive:"#a8552e",emissiveIntensity:.1}),o=new T.Object3D(),lathe=(pts,n=12)=>new T.LatheGeometry(pts.map(([r,y])=>new T.Vector2(r,y)),n),
      limb=(a,b,r0,r1)=>{const A=new T.Vector3(...a),B=new T.Vector3(...b),d=B.clone().sub(A),g=new T.CylinderGeometry(r1,r0,d.length(),7);g.applyQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),d.clone().normalize()));return g.translate(...A.add(B).multiplyScalar(.5).toArray());},
      put=(geo,mat,list)=>{if(!list.length)return;const im=new T.InstancedMesh(geo,mat,list.length);list.forEach((f,i)=>{o.position.set(...f.p);o.rotation.y=f.turn;o.updateMatrix();im.setMatrixAt(i,o.matrix);});im.name="one-peking_figures";im.castShadow=true;shops.add(im);};
    for(const e of [-1,1]){put(new T.SphereGeometry(.062,9,6).scale(.75,.8,2.3).translate(e*.075,.05,0),shoeM,pairs);put(new T.BoxGeometry(.095,.022,.285).translate(e*.075,.011,0),bald,pairs);}
    put(new T.SphereGeometry(.1,12,9).scale(.8,1.18,.98).translate(0,1.72,.015),bald,figures);put(lathe([[.045,1.5],[.04,1.6],[.048,1.64]],8),bald,figures);
    const mTop=lathe([[.16,.86],[.165,.95],[.145,1.1],[.165,1.28],[.185,1.4],[.15,1.47],[.06,1.52]]).scale(1.18,1,.66),wTop=lathe([[.13,1],[.115,1.07],[.14,1.24],[.15,1.36],[.13,1.44],[.05,1.5]]).scale(1.15,1,.7),skirtG=lathe([[.205,.52],[.195,.7],[.165,.93],[.125,1.06]],14).scale(1.05,1,.85);
    for(let k=0;k<tex.length;k++){put(mTop,tex[k],figures.filter(f=>f.man&&f.top===k));put(wTop,tex[k],figures.filter(f=>!f.man&&f.top===k));put(skirtG,tex[k],figures.filter(f=>!f.man&&f.low===k));
      for(const e of [-1,1]){put(limb([e*.09,.06,.02],[e*.095,.9,0],.062,.095),tex[k],figures.filter(f=>f.man&&f.low===k));
        for(const pose of [0,1]){const bent=pose&&e>0,L=figures.filter(f=>f.top===k&&f.pose===pose);const S=[e*.205,1.42,0],E=[e*.27,1.15,bent?-.02:0],H=bent?[e*.17,1.08,.2]:[e*.27,.88,.06];put(limb(E,S,.043,.056),tex[k],L);put(limb(H,E,.027,.041),tex[k],L);put(new T.SphereGeometry(.06,8,6).translate(S[0]*.97,S[1]-.005,0),tex[k],L);put(new T.SphereGeometry(.044,6,5).translate(...E),tex[k],L);}}}
    for(const e of [-1,1]){for(const pose of [0,1]){const bent=pose&&e>0;put(new T.SphereGeometry(.036,7,5).scale(.8,1.5,1).translate(...(bent?[e*.155,1.08,.24]:[e*.272,.83,.07])),bald,figures.filter(f=>f.pose===pose));}
      put(limb([e*.075,.07,.01],[e*.08,.6,0],.036,.055),bald,figures.filter(f=>!f.man));put(new T.SphereGeometry(.055,8,5).scale(.85,.75,2.1).translate(e*.09,.04,.05),dark_,figures);}
    put(lathe([[.112,1.76],[.115,1.8],[.085,1.87],[0,1.885]],12),dark_,figures.filter(f=>f.hat));                    // berets, July 2021
    put(new T.BoxGeometry(.24,.17,.09).translate(-.3,.72,.06),tex[4],figures.filter(f=>f.bag&&!f.man));put(new T.TorusGeometry(.085,.01,5,12,Math.PI).translate(-.3,.8,.06),tex[4],figures.filter(f=>f.bag&&!f.man));
  }
};
// Dirt comes last: it reads the ledges off the finished model. The building is washed often; only the undersides and ribs hold grime.
window.OnePekingAge=(root,hk,M)=>{
  const aged=window.HK_PROPS.weather({hk});
  const clean={broad:0,patch:0,grain:0,foot:0};
  aged(M.shade,"paint",{...clean,runs:.2,top:.35});aged(M.eave,"paint",{...clean,runs:.12,top:.2});aged(M.plain,"concrete",{runs:.45,broad:.12,foot:.35});aged(M.frame,"paint",{...clean,runs:.22,top:.3});aged(M.plinth,"paint",{...clean,runs:.1,top:.15});
  aged(M.canopy,"paint",{...clean,runs:.12,top:.4});aged(M.deck,"tile",{top:.55});aged(M.marble,"stone",{broad:0,grain:.02,runs:.05,foot:.1});aged(M.stone,"shade");
  for(const m of [M.white,M.rail,M.edge,M.pale,M.mull,M.awning,M.grey,M.fin,M.tif])aged(m,"paint",{...clean,runs:.08});
  for(const m of [M.slat,M.slat2,M.back])aged(m,"paint",{...clean,runs:.45,top:.25});
  for(const m of [M.dior,M.zegna,M.tiffany,M.scale,M.asphalt])aged(m,"shade");
  aged.finish(root);
};
