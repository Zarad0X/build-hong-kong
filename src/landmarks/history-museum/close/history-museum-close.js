// Hong Kong Museum of History · what only the close models carry: the lobby and its doors, rails and gratings of the drum
// tower, steel grids before the glass, lamps, boards, the plant on the roofs, the small things of the forecourt and terrace.
// Photographs: forecourt and door 2022-02 and 2026-07; terrace 2017-11, 2021-04, 2022-05, 2026-10; halls 2019-06; north
// 2022-07; roofs: the Lands Department's model. What no photograph shows (both lobbies) is marked as inferred.
window.HistoryMuseumClose=k=>{
  const {T,hk,root,M,std,clad,seam,rooms,GLOW,face,flat,wall,prism,rect,box,drum,disc,ring,rod,lerp,R,UP,DOWN,DECK,X0,X1,Z1,ZB,ROOF,ROOFS,LATTICE,group,groups}=k;
  const {front,bar,halls,north,wing,terrace,ground,plants}=groups,P=window.HK_PROPS,pi=Math.PI,rnd=hk.rng(19980830);
  const lobby=group("lobby"),fit=group("fittings"),road=group("roadside"),pictures=group("pictures");
  const roads=P.roadside({hk,group:road,seed:"history-museum"}),letters=P.lettering({hk,seed:"history-museum-close"});P.street({hk,detail:"close"});
  const glow=(color,day,night)=>{const m=std(color,.6,0,{emissive:color,emissiveIntensity:day});GLOW.push([m,day,night]);return m;};
  const lit=(color,day=.16,night=.55,rough=.8)=>{const m=std(color,rough,0,{emissive:color,emissiveIntensity:day});GLOW.push([m,day,night]);return m;};
  const warm=glow("#ffdca6",1.1,1.9),cool=glow("#eef4f5",.9,1.5),black=std("#1d1f20",.6,.2),lens=glow("#8f9698",.04,1.8),alu=std("#cfccc5",.5,.15),bright=std("#c4c8ca",.28,.75);
  const inner={wall:seam(clad.tile(lit("#b9a590",.05,.5),{color:"#b9a590",grout:"#8b7a69",size:[900,450],joint:5,bond:.5,vary:.05,uv:true}),[1e4,1e4],{}),plain:seam(lit("#d2c6b2",.05,.55),[1.2,2.4],{joint:8,dark:.3,runs:.05}),ceiling:seam(lit("#d9cbb4",.10,.6),[.6,.6],{joint:10,dark:.28}),wood:seam(lit("#8a6a48",.05,.35,.6),[.9,.6],{joint:6,dark:.5,runs:.2}),
    floor:clad.tile(lit("#8f8370",.04,.25,.5),{color:"#8f8370",grout:"#5d554a",size:[900,900],joint:6,vary:.09,tilt:.12,sky:"#8d8a82",town:"#55514a",gloss:.12}),dark:std("#3b3f42",.9)};
  const put=(geometry,m,x,y,z,g=fit)=>{const o=new T.Mesh(geometry.translate(x,y,z),m);o.castShadow=o.receiveShadow=true;g.add(o);return o;};
  const lampAt=(x,y,z,r=.09)=>disc(lobby,warm,x,z,0,r,y,DOWN,0,2*pi,10);
  // A floodlight of the kind on the terrace: a black box on a short arm, the glass towards (dx,dz).
  const flood=(x,y,z,dx,dz,s=.34)=>{const l=Math.hypot(dx,dz),c=dx/l,q=dz/l,a=[x-q*s*.6,z+c*s*.6],b=[x+q*s*.6,z-c*s*.6],w=wall(a,b),u=w.n[0]*c+w.n[1]*q>0?w:wall(b,a);u.bar(fit,black,0,u.L,y,y+s*.7,-s*.35,s*.35);u.pane(fit,lens,.04,u.L-.04,y+.04,y+s*.7-.04,s*.36);rod(fit,black,[x,y-.16,z],[x,y,z],.05);};

  // Light of the lamps over the signs, seen at night only: a soft fan on the wall, t = a..b, from y1 down to y0.
  const fan=document.createElement("canvas");{fan.width=256;fan.height=128;const c=fan.getContext("2d"),g=c.createImageData(256,128);for(let j=0;j<128;j++)for(let i=0;i<256;i++){const v=1-j/127,u=i/255,e=Math.min(1,u*5,(1-u)*5),l=255*Math.pow(1-j/127*.92,1.6)*(.72+.28*Math.cos(u*8*pi))*e*Math.min(1,(1-v)*9+.35)|0,o=(j*256+i)*4;g.data.set([l,l*.9,l*.72,255],o);}c.putImageData(g,0,0);}
  const beam=std("#000000",1,0,{emissive:"#ffffff",emissiveMap:new T.CanvasTexture(fan),emissiveIntensity:0,transparent:true,blending:T.AdditiveBlending,depthWrite:false});GLOW.push([beam,0,.55]);
  const wash=(W,a,b,y0,y1,d)=>face(pictures,beam,[W.at(a,y0,d),W.at(b,y0,d),W.at(b,y1,d),W.at(a,y1,d)],[W.n[0],0,W.n[1]],[[0,0],[1,0],[1,1],[0,1]]);
  wash(wall([X0,Z1],[X1,Z1]),6.9,13.2,4.65,7.95,.14);wash(wall([21,43.5],[21,33.7]),2.5,7.2,11.02,12.28,.20);

  // ---- the entrance at street level: two leaves, fixed lights beside and above them (2022-02), the lobby behind (inferred)
  {
    const D=wall([1.6,68.8],[5.8,68.8]),w=.075,V=[.04,.8,1.86,2.92,4.16];
    for(const t of V)D.bar(front,alu,t-w/2,t+w/2,.02,4.6,-.06,.06);
    for(const y of [.06,2.78,3.62,4.55])D.bar(front,alu,0,4.2,y-w/2,y+w/2,-.05,.05);
    for(const y of [1.3,2.5])for(const [a,b] of [[0,.8],[2.92,4.2]])D.bar(front,alu,a,b,y-w/2,y+w/2,-.05,.05);
    D.pane(front,M.clear,.04,4.16,.06,4.55,0);
    for(const [a,b,h] of [[.86,1.83,1.72],[1.89,2.88,2.0]]){for(const t of [a,b-.07])D.bar(front,alu,t,t+.07,.1,2.72,-.03,.07);for(const [y,q] of [[.1,.16],[2.6,.12]])D.bar(front,alu,a,b,y,y+q,-.03,.07);rod(front,bright,D.at(h,.25,.13),D.at(h,2.55,.13),.035);for(const y of [.5,1.4,2.3])rod(front,bright,D.at(h,y,.05),D.at(h,y,.13),.025);}
    for(const t of [1.05,2.7])disc(front,warm,1.6+t,69.55,0,.11,4.59,DOWN,0,2*pi,12);
    // hoops of bent tube that keep the swing of the doors clear
    for(const t of [.95,3.35]){const z=69.35,a=1.6+t,b=a+.36;for(const x of [a,b])rod(fit,bright,[x,.06,z],[x,.98,z],.045);for(const y of [.98,.68])rod(fit,bright,[a,y,z],[b,y,z],.045);}
    // the address on the stone, letter for letter (2022-02); the sign for wheelchairs; the museum's own board
    const S=.018;[["九龍尖沙咀漆咸道南100號",2.66,.085,1.02],["100 Chatham Road South",2.545,.075,.92],["Tsim Sha Tsui, Kowloon",2.44,.075,.86]].forEach(([text,y,height,width])=>letters({text,font:/^\d/.test(text)||/^T/.test(text)?"Arial,Helvetica,sans-serif":"'PingFang HK','Microsoft JhengHei','Noto Sans HK',sans-serif",weight:700,at:[.8,y,Z1],height,width,colour:"#2a2b2d",depth:.01}));
    sign(6.15,1.34,.24,.24,(c,w,h)=>{c.fillStyle="#2b55a5";c.fillRect(0,0,w,h);c.strokeStyle="#fff";c.fillStyle="#fff";c.lineWidth=w*.07;c.beginPath();c.arc(w*.44,h*.16,w*.06,0,7);c.fill();c.beginPath();c.moveTo(w*.44,h*.26);c.lineTo(w*.46,h*.52);c.lineTo(w*.68,h*.52);c.lineTo(w*.78,h*.78);c.stroke();c.beginPath();c.arc(w*.46,h*.64,w*.2,2.2,5.2,true);c.stroke();});
    function sign(x,y,w,h,paint){picture(wall([x-w/2,Z1],[x+w/2,Z1]),0,w,y-h/2,y+h/2,.02,128,paint);}
    const L=[-2.6,10.4,61.7,68.66],top=4.55,walls=[wall([L[0],L[2]],[L[1],L[2]]),wall([L[0],L[3]],[L[0],L[2]]),wall([L[1],L[2]],[L[1],L[3]])];
    walls[0].cut(lobby,inner.wall,0,13,.02,top,[{a:4.9,b:7.9,y0:.02,y1:2.9,d:2.4,m:inner.plain,side:inner.plain},{a:10.3,b:11.5,y0:.02,y1:2.3,d:.12,m:bright}]);walls[1].pane(lobby,inner.wall,0,7,.02,top);walls[2].pane(lobby,inner.wall,0,7,.02,top);
    wall([L[1],L[3]],[5.8,L[3]]).pane(lobby,inner.wall,0,4.6,.02,top);wall([1.6,L[3]],[L[0],L[3]]).pane(lobby,inner.wall,0,4.2,.02,top);
    flat(lobby,inner.floor,rect(...L),.05);flat(lobby,inner.floor,rect(2.3,5.3,59.3,61.7),.05);flat(lobby,inner.ceiling,rect(...L),top,DOWN);flat(lobby,inner.ceiling,rect(2.3,5.3,59.3,61.7),2.87,DOWN);
    // a raised coffer with a warm edge (seen through the upper panes, 2022-02)
    for(const r of [rect(.2,7.6,63,63.25),rect(.2,7.6,66.9,67.15),rect(.2,.45,63.25,66.9),rect(7.35,7.6,63.25,66.9)])prism(lobby,inner.ceiling,r,top-.28,top,null);for(const z of [63.3,66.8])rod(lobby,warm,[.5,top-.06,z],[7.3,top-.06,z],.07);
    for(const x of [-1.4,1.9,3.9,5.9,9])for(const z of [62.4,65.1,67.8])lampAt(x,top-.012,z);
    box(lobby,inner.wood,-1.7,1.1,.05,1.08,62.6,63.3,inner.wood);box(lobby,inner.plain,-1.75,1.15,1.08,1.13,62.55,63.35,inner.plain);   // a counter, inferred
  }
  // ---- picture on a wall: one canvas, metres in, pixels across
  function picture(w,a,b,y0,y1,d,across,paint,lit_=0){const W=across,H=Math.round(W*(y1-y0)/(b-a)),t=hk.canvas(W,H,paint),m=std("#ffffff",.7,0,{map:t});if(lit_){m.emissive=new T.Color("#ffffff");m.emissiveMap=t;m.emissiveIntensity=0;GLOW.push([m,0,lit_]);}
    const o=new T.Mesh(new T.PlaneGeometry(b-a,y1-y0),m);o.position.set(...w.at((a+b)/2,(y0+y1)/2,d));o.rotation.y=Math.atan2(w.n[0],w.n[1]);o.receiveShadow=true;pictures.add(o);return o;}
  // Exhibitions change, so the boards carry pictures of our own: layered hills, water, a junk's sails, old roofs.
  const hills=(sky,tones,sun,seed)=>(c,w,h)=>{const r=hk.rng(seed),g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,sky[0]);g.addColorStop(1,sky[1]);c.fillStyle=g;c.fillRect(0,0,w,h);const u=Math.min(w,h);
    if(sun){c.fillStyle=sun;c.beginPath();c.arc(w*.72,h*.27,u*.13,0,7);c.fill();}
    tones.forEach((t,i)=>{const y=h*(.42+i*.11);c.fillStyle=t;c.beginPath();c.moveTo(0,h);const p=r()*6,q=r()*6;for(let x=0;x<=w;x+=3)c.lineTo(x,y-u*(.10*Math.sin(x/u*2.1+p)+.05*Math.sin(x/u*5.3+q)+.012*r()));c.lineTo(w,h);c.fill();});
    const s=u*.30,x=w*.27,y=h*.80;c.fillStyle="#3a2c25";c.beginPath();c.moveTo(x-s*.7,y);c.quadraticCurveTo(x,y+s*.34,x+s*.8,y-s*.08);c.lineTo(x+s*.62,y+s*.24);c.lineTo(x-s*.52,y+s*.24);c.fill();
    for(const [dx,k] of [[-.28,.72],[.2,1]]){c.fillStyle="#b5523a";c.beginPath();c.moveTo(x+dx*s,y);c.lineTo(x+dx*s,y-s*1.15*k);c.quadraticCurveTo(x+(dx+.55)*s*k,y-s*.9*k,x+(dx+.5)*s*k,y-s*.08);c.fill();c.strokeStyle="#7d3526";c.lineWidth=u*.005;for(let i=1;i<6;i++){c.beginPath();c.moveTo(x+dx*s,y-s*1.1*k*i/6);c.lineTo(x+(dx+.46)*s*k,y-s*(.9*k*i/6+.04));c.stroke();}}
    for(let i=0;i<w*h/90;i++){c.fillStyle=r()<.5?"#ffffff0d":"#0000000d";c.fillRect(r()*w,r()*h,2,2);}};
  const roofs=(seed,ground_="#d9c7a3")=>(c,w,h)=>{const r=hk.rng(seed);c.fillStyle=ground_;c.fillRect(0,0,w,h);for(let j=0;j<7;j++){let x=-20;const y=h*(.34+.1*j);while(x<w){const a=w*(.07+.09*r()),b=h*(.07+.10*r()),l=.62+.07*j+.22*r();c.fillStyle=`rgb(${[126,98,76].map(v=>v*l|0)})`;c.fillRect(x,y-b,a,h);c.fillStyle=`rgb(${[98,62,50].map(v=>v*(l+.08)|0)})`;c.beginPath();c.moveTo(x-4,y-b);c.lineTo(x+a*.5,y-b-h*.045);c.lineTo(x+a+4,y-b);c.fill();c.fillStyle="#f3dca055";for(let i=0;i<3;i++)if(r()<.7)c.fillRect(x+a*(.16+.27*i),y-b*.55,a*.13,b*.28);x+=a;}}};
  const titled=(paint,bandOf="#f2f0ea",share=.07)=>(c,w,h)=>{paint(c,w,h);c.fillStyle=bandOf;c.fillRect(0,0,w,h*share);title(c,w*.5,h*share*.52,Math.min(h*share*.42,w*.05));};
  // Both names in one line round x, as on the heads of the exhibition boards (2021-04).
  function title(c,x,y,size){c.fillStyle="#3c4348";c.textAlign="left";c.textBaseline="middle";const A=`600 ${size}px 'Songti TC','Noto Serif HK',serif`,B=`500 ${size*.72}px Georgia,'Times New Roman',serif`;c.font=A;const a=c.measureText("香港歷史博物館")?.width??size*7;c.font=B;const b=c.measureText("HONG KONG MUSEUM OF HISTORY")?.width??size*12,l=x-(a+b+size*.5)/2;c.font=A;c.fillText("香港歷史博物館",l,y);c.font=B;c.fillText("HONG KONG MUSEUM OF HISTORY",l+a+size*.5,y);}

  // ---- behind the bowed curtain and in the drum tower: floors, lit ceilings, a core; mullions before the glass
  {
    const c=[2.6,ZB],half=[-pi/2,pi/2,24];for(const [y,m,out] of [[7.5,inner.dark,UP],[13.5,inner.ceiling,DOWN],[13.75,inner.dark,UP],[17.6,inner.ceiling,DOWN]])disc(front,m,...c,0,7.8,y,out,...half);
    wall([-5.3,ZB+.08],[10.5,ZB+.08]).pane(front,inner.plain,0,15.8,7.5,17.6);for(const y of [13.48,17.58])for(let i=-3;i<=3;i++)box(front,cool,2.6+i*1.9-.08,2.6+i*1.9+.08,y-.05,y,ZB+1,ZB+Math.sqrt(56-(i*1.9)**2)-.6,null);
    for(const [y0,y1,rows] of [[8.2,10.8,3],[13.8,15.6,2]]){for(let i=0;i<=25;i++){const a=-pi/2+i*pi/25,p=R(...c,8.0,a);rod(front,M.white,[p[0],y0,p[1]],[p[0],y1,p[1]],.07);}for(let j=1;j<rows;j++)ring(front,M.white,...c,7.97,8.05,y0+(y1-y0)*j/rows-.03,y0+(y1-y0)*j/rows+.03,-pi/2,pi/2,36);}
  }
  {
    const c=[-13.1,58.9],r=4.25,LEVEL=[6.75,12.5,18.3,24.2],all=[0,2*pi,24],at=(r,i)=>R(...c,r,i*pi/12);
    drum(front,inner.plain,...c,1.7,6.75,24.2,...all);for(const y of LEVEL.slice(0,3)){disc(front,inner.dark,...c,1.6,r-.15,y+1.0,UP,...all);disc(front,inner.ceiling,...c,1.6,r-.15,y+3.05,DOWN,...all);for(let i=0;i<6;i++){const p=R(...c,2.9,i*pi/3+.3);disc(front,cool,...p,0,.16,y+3.03,DOWN,0,2*pi,8);}}
    for(const y of LEVEL.slice(0,3))for(let i=0;i<24;i++){const p=at(r-.03,i);rod(front,M.white,[p[0],y+1.15,p[1]],[p[0],y+2.95,p[1]],.065);}
    // Balcony rails: 24 straight lengths, flat posts in pairs, one broad bar on top and two thin ones (2022-02)
    for(const y of LEVEL)for(let i=0;i<24;i++){const p=at(4.86,i),q=at(4.86,i+1);rod(front,bright,[p[0],y+1.05,p[1]],[q[0],y+1.05,q[1]],.042);for(const h of [.36,.70])rod(front,bright,[p[0],y+h,p[1]],[q[0],y+h,q[1]],.02);
      for(const s of [-.035,.035]){const u=R(...c,4.86,i*pi/12+s/4.86*1.1);rod(front,bright,[u[0],y-.02,u[1]],[u[0],y+1.04,u[1]],.022);}const b=at(4.94,i),d=at(r,i);rod(front,M.frameGrey,[d[0],y-.22,d[1]],[b[0],y-.2,b[1]],.05);}
    // Eaves: open gratings leaning out on brackets
    for(const y of [5.2,10.5,16.3,22.3]){const out=y===5.2?5.1:4.95,h=q=>y+.1-.22*(q-r)/(out-r);for(let i=0;i<24;i++){const a=at(r,i),b=at(out,i);rod(front,M.frameGrey,[a[0],h(r)-.03,a[1]],[b[0],h(out)-.03,b[1]],.05);
      for(let j=0;j<=5;j++){const q=r+.06+(out-r-.06)*j/5,u=at(q,i),v=at(q,i+1);rod(front,M.steel,[u[0],h(q),u[1]],[v[0],h(q),v[1]],j===5?.055:.022);}for(let j=1;j<6;j++){const u=R(...c,r,(i+j/6)*pi/12),v=R(...c,out-.03,(i+j/6)*pi/12);rod(front,M.steel,[u[0],h(r),u[1]],[v[0],h(out),v[1]],.016);}}}
    for(const a of [-.95,-.38,.22,.8,1.5])for(const y of [24.2]){const p=R(...c,4.6,a);flood(p[0],y+.18,p[1],p[0]-c[0],p[1]-c[1],.28);}
    // the service door at the foot
    const a=-.26,p=R(...c,r+.1,a-.13),q=R(...c,r+.1,a+.13),w=wall(p,q);w.bar(front,M.edge,.05,w.L-.05,.06,2.15,-.02,.05);w.bar(front,black,w.L-.2,w.L-.14,1.0,1.14,.05,.1);
  }

  // ---- lamps on the edge of the stone wall, shining down the name; plants on its top; the forecourt
  const housing=std("#80868a",.5,.3);for(const x of [1.15,2.6,4.05,5.5]){const S=wall([x-.24,71.05],[x+.24,71.05]);rod(fit,housing,[x,7.72,Z1],[x,7.86,71],.05);for(const s of [-.25,.25])rod(fit,housing,[x+s,7.68,71],[x+s,7.86,71],.03);
    // the housing leans back towards the letters
    const P=[[0,-.17],[0,.17],[.15,.15],[.15,-.15]].map(([h,d])=>[7.70+h+d*.35,d]);for(let i=0;i<4;i++){const [a,b]=[P[i],P[(i+1)%4]];face(fit,i===0?lens:housing,[S.at(0,a[0],a[1]),S.at(.48,a[0],a[1]),S.at(.48,b[0],b[1]),S.at(0,b[0],b[1])],[0,(a[0]+b[0])/2-7.775,(a[1]+b[1])/2]);}for(const t of [0,.48])face(fit,housing,P.map(([y,d])=>S.at(t,y,d)),[t?1:-1,0,0]);}
  const grow=P.grove({group:plants,seed:"history-museum-close"});
  grow.shrubs([[-5.6,7.32,69.2],[-5.6,7.32,63]],{height:.9,width:1.2,seed:1});grow.shrubs([[11,7.32,63],[11,7.32,69.2]],{height:.9,width:1.2,seed:2});
  const post=(x,z,y=.42,dark=false)=>{const m=dark?black:alu;put(new T.CylinderGeometry(.085,.085,.62,14),m,x,y+.31,z);put(new T.CylinderGeometry(.05,.05,.22,10),lens,x,y+.73,z);for(let i=0;i<5;i++)put(new T.CylinderGeometry(.088,.07,.016,14),m,x,y+.645+i*.043,z);put(new T.CylinderGeometry(.09,.09,.05,14),m,x,y+.865,z);};
  for(const [x,z] of [[-12.6,76.8],[-8.9,78.9],[-5.5,78.6],[-2.5,76.5],[-.1,72.2],[7.1,71.3],[6.7,73.6],[4.7,80.7],[3.7,82.6],[2.5,84.4],[1.8,86.2],[1.8,88.2]])post(x,z);
  {
    // flowers in the clipped hedge before the tower, orange-red (2026-07)
    const geo=new T.IcosahedronGeometry(.032,0),red=std("#d2421f",.8),n=320,o=new T.InstancedMesh(geo,red,n),m=new T.Matrix4(),line=[[-9.3,78.9],[-5.9,78.6],[-3.1,76.6],[-1.1,74]];
    for(let i=0;i<n;){const s=Math.floor(rnd()*3),t=rnd(),c=[line[s][0]+(line[s+1][0]-line[s][0])*t+(rnd()-.5)*1.1,line[s][1]+(line[s+1][1]-line[s][1])*t+(rnd()-.5)*1.1],y=.95+rnd()*.3;for(let j=0;j<8&&i<n;j++,i++)o.setMatrixAt(i,m.makeTranslation(c[0]+(rnd()-.5)*.15,y+(rnd()-.5)*.06,c[1]+(rnd()-.5)*.15));}o.name="history-museum_flowers";plants.add(o);
    // green props round the two young palms
    const green=std("#2f6f5c",.6,.2);for(const [x,z] of [[-5.35,75],[-1.7,72]]){const q=[0,1,2,3].map(i=>[Math.cos(i*pi/2+.5),Math.sin(i*pi/2+.5)]);q.forEach(([a,b],i)=>{const [c,d]=q[(i+1)%4];rod(fit,green,[x+a*.95,.42,z+b*.95],[x+a*.5,2.15,z+b*.5],.055);rod(fit,green,[x+a*.5,2.1,z+b*.5],[x+c*.5,2.1,z+d*.5],.05);});}
    // the notice board: name on its head, two sheets of our own
    const w=wall([5.35,77.25],[4.55,80.05]),mid=w.at(w.L/2,2.25,.08),turn=Math.atan2(w.n[0],w.n[1]),side=t=>w.at(t,2.25,.08);
    letters({text:"香港歷史博物館",font:"'Kaiti TC','BiauKai','DFKai-SB','Noto Serif HK',serif",weight:700,at:side(.75),turn,height:.13,width:.98,depth:.012,colour:"#f2f4f5"});letters({text:"Hong Kong Museum of History",font:"Arial,Helvetica,sans-serif",weight:700,at:side(2.02),turn,height:.085,width:1.3,depth:.01,colour:"#f2f4f5"});
    picture(w,.3,1.38,1.08,1.97,.12,384,hills(["#e9dcc0","#d8a877"],["#8f9b92","#5f7a78","#37545a"],"#c8553d",7),.5);picture(w,1.52,2.6,1.08,1.97,.12,384,roofs(21),.5);
    // small teal plate on a post beside it, nothing legible on it
    rod(fit,bright,[5.9,.06,76.1],[5.9,1.15,76.1],.045);{const s=wall([5.72,76.38],[5.98,75.9]);s.bar(fit,M.teal,0,s.L,1.1,1.42,-.01,.02);}
  }

  // ---- the long block towards the terrace: steel grids standing before the stair glass, rail, poles on the covered walk
  {
    const E=wall([X1,ZB],[X1,-15.8]),z=v=>ZB-v;
    for(const [a,b] of [[51.5,47.8],[28.3,23.8]]){const n=b===47.8?3:4,A=z(a),B=z(b);for(let i=0;i<=n;i++){const t=A+.12+(B-A-.24)*i/n;for(const s of [-.09,.09])E.bar(bar,M.white,t+s-.025,t+s+.025,DECK+2.5,21.95,-.12,-.05);}
      for(let y=DECK+2.7,i=0;y<21.9;y+=.76,i++){E.bar(bar,M.white,A+.02,B-.02,y-.025,y+.025,-.11,-.04);if(i%2)E.bar(bar,M.white,A+.02,B-.02,y+.15,y+.19,-.11,-.04);}for(let i=0;i<=n;i++){const t=A+.12+(B-A-.24)*i/n;for(let y=DECK+3.5;y<21.9;y+=3.04)E.bar(bar,M.white,t-.03,t+.03,y-.03,y+.03,-.5,-.05);}}
    for(const q of [[61,28.7+21],[28.5,8]]){const [a,b]=q;rod(bar,M.steel,[X1-.25,ROOF+.42,a],[X1-.25,ROOF+.42,b],.075);for(let v=a;v>=b;v-=2.9)rod(bar,M.steel,[X1-.25,ROOF,v],[X1-.25,ROOF+.42,v],.05);}
    for(const [a,b] of [[7.6,33.4],[42.4,91]]){const q=[];for(let v=a+.5;v<b;v+=(b-a-.9)/Math.round((b-a)/4.4)){q.push(v);rod(terrace,M.frameGrey,[13.1,9.8,v],[13.1,11.05,v],.06);}for(const y of [10.35,10.95])rod(terrace,M.frameGrey,[13.1,y,q[0]],[13.1,y,q.at(-1)],.012);
      for(const y of [9.26,9.55,9.66])box(terrace,M.deep,15.44,15.462,y-.012,y+.012,a,b,M.deep);for(let v=a+2.6;v<b-2;v+=4.4)box(terrace,cool,13.1,14.1,9.06,9.1,v-.1,v+.1,null);}
    // the doors on the terrace: frames and leaves in the recess, two leaves standing open, the lobby behind (inferred)
    const A=z(47.1),B=z(29.1),g=(a,b)=>E.pane(bar,M.clear,a,b,DECK+.05,10.86,-1.15);
    const open=[z(39.8),z(37.6)];g(A,open[0]);g(open[1],B);E.pane(bar,M.clear,...open,9.55,10.86,-1.15);for(const y of [DECK+.06,9.5,10.84])for(const [a,b] of y===DECK+.06?[[A,open[0]],[open[1],B]]:[[A,B]])E.bar(bar,alu,a,b,y-.05,y+.05,-1.22,-1.08);
    for(let i=0;i<=14;i++){const t=A+(B-A)*i/14;if(t>open[0]+.05&&t<open[1]-.05)continue;E.bar(bar,alu,t-.035,t+.035,DECK,10.9,-1.22,-1.08);}for(const t of open)E.bar(bar,alu,t-.05,t+.05,DECK,10.9,-1.24,-1.06);
    for(const [t,s] of [[open[0]+.06,1],[open[1]-.06,-1]]){const a=E.at(t,0,-1.2),b=E.at(t+s*.18,0,-2.25),w=wall([a[0],a[2]],[b[0],b[2]]);w.pane(bar,M.clear,.05,w.L-.05,DECK+.1,9.42);for(const u of [0,w.L-.06])w.bar(bar,alu,u,u+.06,DECK+.04,9.45,-.03,.03);for(const y of [DECK+.05,9.36])w.bar(bar,alu,0,w.L,y,y+.09,-.03,.03);rod(bar,bright,w.at(w.L-.16,DECK+.8,.09),w.at(w.L-.16,DECK+1.9,.09),.035);}
    const l=[-3.5,10.75,29.1,47.1],top=10.8,back=wall([l[0],l[3]],[l[0],l[2]]);flat(lobby,inner.floor,rect(...l),DECK+.03);flat(lobby,inner.ceiling,rect(...l),top,DOWN);back.cut(lobby,inner.wall,0,18,DECK,top,[{a:3.2,b:6.4,y0:DECK,y1:9.9,d:3,m:inner.dark,side:inner.plain},{a:11.6,b:14.8,y0:DECK,y1:9.9,d:3,m:inner.dark,side:inner.plain}]);
    wall([l[0],l[2]],[l[1],l[2]]).pane(lobby,inner.wall,0,14.25,DECK,top);wall([l[1],l[3]],[l[0],l[3]]).pane(lobby,inner.wall,0,14.25,DECK,top);
    for(const x of [1,6.2])for(const q of [32.8,38.1,43.4]){put(new T.CylinderGeometry(.32,.32,top-DECK,20),inner.plain,x,(top+DECK)/2,q,lobby);}for(const x of [-2,1.9,3.6,5.3,8.4])for(const q of [30.5,33.9,36,39.9,42,45.6])lampAt(x,top-.012,q,.1);
    box(lobby,inner.wood,-.6,.2,DECK+.03,DECK+1.1,35.6,40.6,inner.wood);box(lobby,inner.plain,-.7,.3,DECK+1.1,DECK+1.16,35.5,40.7,inner.plain);
    for(const [y,q] of [[9.2,31],[9.2,44.9]])picture(wall([l[0]+.03,q+1],[l[0]+.03,q-1]),0,2,DECK+.9,DECK+2.9,.02,256,q<40?roofs(5,"#c9b68f"):hills(["#dfe6e2","#bcd0cf"],["#9db4b0","#6d9190","#40686d"],null,31),.6);
  }

  // ---- screen, canopy and pavilions on the terrace
  {
    const Q=wall([21,43.5],[21,33.7]);picture(Q,.16,2.34,DECK+.3,12.15,.12,512,titled(roofs(53,"#d9cba6"),"#efe6d0",.06),.35);picture(Q,7.36,9.64,DECK+.3,12.15,.12,512,titled(hills(["#f0e2bf","#dca66c"],["#9fa694","#6c8479","#3d5d5c","#27413f"],"#d1603f",11),"#efe6d0",.06),.35);
    for(const [a,b] of [[0,2.5],[7.2,9.8]])for(const t of [a+.05,(a*2+b)/3,(a+2*b)/3,b-.05])Q.bar(terrace,M.steel,t-.02,t+.02,DECK+.22,14.9,-.06,-.02);for(const t of [3.67,4.85,6.03])Q.bar(terrace,M.steel,t-.02,t+.02,12.3,14.9,-.06,-.02);
    for(const [a,b] of [[0,2.5],[7.2,9.8]])for(let y=DECK+1.5;y<12.4;y+=1.3)Q.bar(terrace,M.steel,a,b,y-.02,y+.02,-.06,-.02);
    for(const t of [1.9,7.8]){const p=Q.at(t,12.35,2.3);flood(p[0],p[1]-.05,p[2],-1,0,.36);}for(const t of [4.1,5.6]){const p=Q.at(t,10.66,-.35);flood(p[0],p[1],p[2],1,0,.3);rod(fit,black,[p[0],10.9,p[2]],[p[0],11.05,p[2]],.05);}
    for(let i=1;i<6;i++){const t=2.15+5.4*i/6,u=(t-2.15)/5.4,y=12.35+.75*Math.sin(pi*u)-.012;rod(terrace,M.deep,Q.at(t,y,.15),Q.at(t,y,2.36),.02);}   // seams of the canopy's underside
    for(const [z,paint] of [[49.25,titled(roofs(77,"#e6cf9a"))],[26.65,titled(hills(["#dbe8ea","#9fc1c6"],["#8aa7a5","#557b80","#2f5258"],"#f2ead2",5))]]){picture(wall([21.33,z+1.85],[21.33,z-1.85]),0,3.7,DECK+.55,12.05,.05,640,paint,.4);for(const q of [-.95,.95])flood(21.05,12.55,z+q,1,0,.36);}
    for(const z of [72.4,49.9,27.3]){box(terrace,cool,17.9,18.9,12.0,12.045,z-.5,z+.5,null);}
    for(const [x,z] of [[16.4,46.2],[16.4,31]]){put(new T.CylinderGeometry(.19,.17,.8,18),bright,x,DECK+.43,z);put(new T.CylinderGeometry(.15,.15,.03,18),black,x,DECK+.84,z);}   // bins
  }

  // ---- the wing: lamps on arms, the long exhibition banner, plant on the roof
  {
    for(const [x,y] of [[18.2,21],[18.9,18.7]]){rod(wing,M.frameGrey,[x,y+.2,3],[x,y+.2,4.5],.06);flood(x,y-.16,4.5,.2,1,.42);}
    // nine louvred openings: slats, three leaves to each
    const S=wall([15.8,3],[57,3]);for(let i=0;i<9;i++){const a=.95+4.49*i,b=a+3.9;for(let y=18.42;y<22.1;y+=.14){const q=[S.at(a,y,-.05),S.at(b,y,-.05),S.at(b,y+.115,-.13),S.at(a,y+.115,-.13)];face(wing,M.slat,q,[0,1,1]);}for(let j=0;j<=3;j++)S.bar(wing,M.slat,Math.max(a,a+1.3*j-.04),Math.min(b,a+1.3*j+.04),18.35,22.2,-.18,-.02);}
    S.bar(wing,black,11.95,29.85,16.1,22.85,.03,.09);picture(S,12.05,29.75,16.2,22.75,.13,1024,(c,w,h)=>{hills(["#eee3c6","#d7b586"],["#aeb09c","#7f9488","#4f706c","#2f4f50"],"#cf5b3c",3)(c,w,h);c.fillStyle="#f4f1e8";c.fillRect(0,h*.9,w,h*.1);title(c,w*.80,h*.952,h*.045);});
    const fan=(g,x,y,z,r)=>{disc(g,M.deep,x,z,0,r*.92,y+.16,UP,0,2*pi,14);drum(g,M.steel,x,z,r,y,y+.22,0,2*pi,14);drum(g,M.deep,x,z,r*.92,y+.02,y+.22,0,2*pi,14,true);for(let i=0;i<4;i++){const a=i*pi/4,p=R(x,z,r*.95,a),q=R(x,z,r*.95,a+pi);rod(g,M.steel,[p[0],y+.2,p[1]],[q[0],y+.2,q[1]],.03);}disc(g,M.steel,x,z,0,r*.2,y+.215,UP,0,2*pi,8);};
    for(const [a,b,c,d,h] of [[45,48.3,-9,1,3.6],[51.5,55,-9,1,3.6],[44,47.5,-28,-17,3],[51.5,55,-28,-17,3.4]]){const n=Math.round((d-c)/2.1);for(let i=0;i<n;i++)for(const x of [a+(b-a)*.27,a+(b-a)*.73])fan(wing,x,18.1+h,c+(d-c)*(i+.5)/n,.62);for(const w of [wall([b,d],[b,c]),wall([a,c],[a,d])])for(let i=0;i<n;i++){const l=w.L/n;w.pane(wing,M.louvre,i*l+.1,(i+1)*l-.1,18.5,18.1+h-.5,.05);}}
    for(const [p,q] of [[[30,20.3,-9],[44,20.3,-9]],[[38,19.4,-2],[45,19.4,-2]],[[47.5,20.6,-22],[51.5,20.6,-22]],[[30,19.2,-10],[30,19.2,-24]]])rod(wing,M.steel,p,q,.55);
    // Science Museum Road side: a small vent in one panel, rails of the open corner
    const E=wall([57,7.5],[57,-29.3]),z=v=>7.5-v;for(const [a,b] of [[2.4,-1.8],[-2.4,-6.4],[-7,-11],[-11.6,-15.3]]){const hi=Math.min(k.vaultEdge(a),k.vaultEdge(b))-1.05;E.grid(wing,M.frameGrey,z(a),z(b),18.5,hi,2.1,1.25,-.29,.07,.055);}E.bar(wing,M.louvre,z(-17.4),z(-18.2),15.5,16.2,-.2,-.12);for(const y of [13.5,13.9])rod(wing,M.steel,[56.9,y,2.3],[56.9,y,-1.7],.04);for(const q of [2.2,.9,-.4,-1.6])rod(wing,M.steel,[56.9,12.8,q],[56.9,13.9,q],.04);
  }

  // ---- the halls: the white lattice that stands under each vault, slabs between the free stone walls and the towers
  for(const {a,b,base,top,k:[kx,,kz]} of LATTICE){let w=wall(a,b),t=top;if(w.n[0]*kx+w.n[1]*kz<0){w=wall(b,a);t=[top[1],top[0]];}
    const along=Math.abs(b[0]-a[0])>Math.abs(b[1]-a[1])?0:1,s0=w.at(0,0)[along*2],s1=w.at(w.L,0)[along*2],h=q=>t[0]+(t[1]-t[0])*q/w.L,lo=Math.min(s0,s1),P_=1.12,Q_=.76;
    for(let n=Math.ceil(lo/P_);n*P_<Math.max(s0,s1);n++){const q=Math.abs(n*P_-s0)/Math.abs(s1-s0)*w.L;if(h(q)-base>.1)w.bar(halls,M.white,Math.max(0,q-.05),Math.min(w.L,q+.05),base,h(q)+.05,.03,.36);}
    for(let y=base+.06;y<Math.max(...t);y+=Q_){let q0=0,q1=w.L;if(t[0]<y&&t[1]<y)continue;if(t[0]<y)q0=(y-t[0])/(t[1]-t[0])*w.L;if(t[1]<y)q1=(y-t[0])/(t[1]-t[0])*w.L;w.bar(halls,M.white,q0,q1,y-.05,y+.05,.03,.355);}}
  {
    for(const [x,a,b,top] of [[-60.8,-42.9,-37.6,23.3],[-52.1,-19.6,-15.1,20.2],[-42.8,2.9,7.5,17.3],[-33.7,25.5,29.9,14.9],[-25.1,48,52.4,11.6]]){const w=wall([x,a],[x,b]),p=.75,q=w.L-.75,n=3;
      w.bar(halls,M.panel,p,q,.09,2.4,-.1,.03);for(let i=0;i<=n;i++){const t=p+(q-p)*i/n;w.bar(halls,M.grille,Math.max(p,t-.04),Math.min(q,t+.04),.05,2.4,.03,.05);}for(const y of [.1,1.98,2.36])w.bar(halls,M.grille,p,q,y-.04,y+.04,.03,.048);for(const t of [p+(q-p)*.62,p+(q-p)*.70])w.bar(halls,bright,t,t+.03,1,1.2,.05,.1);
      for(const y of [top+.55,top+1.05])rod(halls,M.white,[x+.15,y,a+.15],[x+.15,y,b-.15],.045);for(let t=a+.15;t<b;t+=.52)rod(halls,M.white,[x+.15,top,t],[x+.15,top+1.05,t],.035);}
    // square vents 2.3 m up in the stone, caged ground lamps before it, a steel bin (2019-06)
    for(const [p,q,t] of [[[-55,-56.5],[-56.5,-52.9],.5],[[-56.5,-52.9],[-57.5,-49.2],.7],[[-57.5,-49.2],[-58.2,-44.2],.6],[[-58.1,-34.4],[-57.6,-30.9],.5],[[-57.6,-30.9],[-56.5,-26.8],.5]]){const w=wall(p,q);w.bar(halls,M.deep,w.L*t-.2,w.L*t+.2,2.1,2.5,0,.015);w.pane(halls,M.louvre,w.L*t-.17,w.L*t+.17,2.13,2.47,.02);}
    for(const [x,z] of [[-57.6,-55.2],[-58.6,-51],[-59.6,-46.6],[-59.4,-33]]){flood(x,.42,z,1,.25,.5);box(fit,M.frameGrey,x-.14,x+.14,.07,.3,z-.12,z+.12);for(const s of [-.42,.42])rod(fit,M.frameGrey,[x-.25,.95,z+s],[x+.25,.95,z+s],.03);for(const u of [-.25,.25]){rod(fit,M.frameGrey,[x+u,.95,z-.42],[x+u,.95,z+.42],.03);for(const s of [-.42,.42])rod(fit,M.frameGrey,[x+u,.3,z+s],[x+u,.95,z+s],.03);}}
    put(new T.CylinderGeometry(.24,.24,.95,20),bright,-59.7,.55,-43.3);put(new T.CylinderGeometry(.2,.2,.04,20),black,-59.7,1.04,-43.3);
    // plant on the strip behind the halls
    for(const [x,z] of [[-13,-12.6],[-13,-10.4],[-13,-4.6],[-13,2.2],[-13,4],[-13,10.4],[-13,12.6],[-13,18.2]]){const y=18+(z<-9?2.3:z<-2?2.6:z<5?2.2:z<14?2.6:1.9);drum(halls,M.steel,x,z,.6,y,y+.2,0,2*pi,12);disc(halls,M.deep,x,z,0,.56,y+.16,UP,0,2*pi,12);}
    for(const [x,z,w,d] of [[-22,-50,2.4,1.6],[-40,-40.6,2,1.2],[-20,5.2,1.6,1.4]])box(halls,M.white,x,x+w,x===-40?25.3:x===-22?21:16.2,(x===-40?25.3:x===-22?21:16.2)+1.3,z,z+d,M.white);
  }

  // ---- north: lamps and doors of the tiled wall, board and bed by the road, courtyard, roofs
  {
    const S=wall([21.5,-38.3],[3,-56.8]);for(const t of [1,1.9,2.8,12.6,14.9,17.4,19.4])S.bar(north,black,t,t+.16,3.15,3.38,0,.14);for(const [a,b] of [[2,3.1],[3.3,4.4],[20.2,21.4],[21.9,24.1]])for(const t of [a,b-.07])S.bar(north,M.frameGrey,t,t+.07,.06,2.72,-.14,.03);for(const t of [2.95,3.45])S.bar(north,bright,t,t+.05,1,1.2,-.14,-.05);
    // low terracotta wall of the bed, the board with the blue head (2022-07)
    const bed=[[1.6,-63.2],[-3.2,-66.4],[-9.4,-69.6],[-22,-74.4],[-23,-72.6],[-10,-67.8],[-4,-64.8],[1,-61.8]];prism(ground,M.kerb,bed,0,.55,M.kerb);grow.shrubs([[.6,.5,-62.9],[-3.6,.5,-65.6],[-9.7,.5,-68.7],[-22,.5,-73.4]],{height:.6,width:1,seed:9});
    const w=wall([-2.2,-67.4],[-4.6,-68.9]),turn=Math.atan2(w.n[0],w.n[1]);for(const t of [.1,w.L-.22])w.bar(ground,M.steel,t,t+.12,.06,2.35,-.06,.06);w.bar(ground,M.steel,-.15,w.L+.15,2.35,2.43,-.3,.3);w.bar(ground,M.navy,.08,w.L-.08,2,2.33,-.08,.08);w.bar(ground,M.steel,.08,w.L-.08,.95,2,-.07,.07);
    letters({text:"香港歷史博物館",font:"'Kaiti TC','BiauKai','DFKai-SB','Noto Serif HK',serif",weight:700,at:w.at(.72,2.165,.08),turn,height:.13,width:.95,depth:.012,colour:"#f2f4f5"});letters({text:"Hong Kong Museum of History",font:"Arial,Helvetica,sans-serif",weight:700,at:w.at(1.95,2.165,.08),turn,height:.082,width:1.24,depth:.01,colour:"#f2f4f5"});
    picture(w,.25,1.35,1.03,1.92,.12,320,roofs(44),.4);picture(w,1.47,2.57,1.03,1.92,.12,320,hills(["#e8e0cc","#c9a07a"],["#94a097","#5e7877","#35525a"],"#c8553d",17),.4);
    // tank room on the roof: a caged ladder and a rail
    for(const s of [0,.45])rod(north,M.steel,[-5.95,23.5,-58.4+s],[-5.95,27.1,-58.4+s],.04);for(let y=23.8;y<27;y+=.3)rod(north,M.steel,[-5.95,y,-58.4],[-5.95,y,-57.95],.025);for(let y=24.6;y<27.2;y+=.6)for(let i=0;i<6;i++){const a=i*pi/6,b=a+pi/6;rod(north,M.steel,[-5.95+.62*Math.sin(a),y,-58.17-.34*Math.cos(a)],[-5.95+.62*Math.sin(b),y,-58.17-.34*Math.cos(b)],.03);}
    const rail=[[-11,-60.5],[-6.2,-60.5],[-6.2,-55.7],[-11,-55.7]];rail.forEach(([x,z],i)=>{const [u,v]=rail[(i+1)%4];for(const y of [26.6,27.1])rod(north,M.steel,[x,y,z],[u,y,v],.035);for(const s of [0,.33,.66])rod(north,M.steel,[x+(u-x)*s,26.1,z+(v-z)*s],[x+(u-x)*s,27.1,z+(v-z)*s],.035);});
    // courtyard: lamps on the curved wall, a grid over the glazed bridge (2026-10)
    for(const [x,z] of [[-2.2,-44.9],[2,-39.9],[8.9,-35.4],[14.5,-33.5]]){box(north,M.white,x-.1,x+.1,3.1,3.45,z-.02,z+.2,M.white);}for(const [x,z] of [[-8,-20],[0,-19],[14,-20],[-12,-34]])post(x,z,.12,true);
    for(let z=-36.4;z<-15.9;z+=1.3)rod(north,M.white,[3.25,10.48,z],[7.15,10.48,z],.07);for(const x of [3.25,5.2,7.15])rod(north,M.white,[x,10.48,-37],[x,10.48,-15.8],.07);
    for(const [x,z,r] of [[3.9,-46.8,.7],[8.4,-42.8,.8],[10,-42.3,.8],[12.9,-38.6,.7]]){drum(north,M.steel,x,z,r,20.6,20.85,0,2*pi,14);disc(north,M.deep,x,z,0,r*.9,20.8,UP,0,2*pi,14);}rod(north,M.steel,[5,19,-47],[15,19,-36.5],.5);
  }
  for(const b of k.BEDS)grow.cover(b,{y:.15,height:.5,kind:"light",density:.55,tint:[1.15,1.15,.9],seed:b[0][0]|0});
  grow.plant("history-museum-close");

  // ---- the rim of the plot melts into the map
  roads.fade([[-.6,108.6],[-10.9,98.4],[-43.3,44.4],[-68.3,-.2],[-76,-14],[-79.8,-39.9],[-74.7,-55.1],[-62.7,-66.9],[-14.1,-88.8],[9.2,-52.6],[22.1,-41.1],[62,-41.1],[62,3]].map(([x,z])=>{const l=Math.hypot(x+5,z-10)/.35;return [x-(x+5)/l,z-(z-10)/l];}),{surface:"bricks",width:6,out:5,y:.05,side:-1,ends:5,from:[.30,.29,.27],to:[.36,.35,.33],size:[.3,.3],patch:0});
  roads.finish("history-museum_roadside");letters.finish(fit);

  // ---- old marks, and what stands behind the glass
  root.userData.afterSheets=()=>{
    const aged=P.weather({hk,seed:"history-museum"});
    for(const [m,kind,o] of [[M.concrete,"concrete",{runs:.2,foot:.22,broad:.07,patch:.02,top:.35}],[M.pale,"concrete",{runs:.18,foot:.22,broad:.06,patch:.02,top:.3}],[M.pilaster,"concrete",{runs:.3,foot:.25,broad:.09,patch:.03}],[M.tile,"stone",{runs:.30,foot:.28,broad:.07,patch:0}],[M.red,"stone",{runs:.34,foot:.3,broad:.10,patch:0}],[M.stone,"stone",{runs:.18,foot:.3,broad:.06,patch:0}],[M.shield,"stone",{runs:.10,foot:.3,broad:.06,patch:0}],[M.kerb,"stone",{runs:.1,foot:.3,broad:.12}],[M.light,"concrete",{runs:0,foot:.2,broad:.16,patch:0,top:.6}],[M.paving,"concrete",{runs:0,foot:.2,broad:.16,patch:0,top:.6}],[M.band,"concrete",{runs:0,foot:.2,broad:.12,patch:0,top:.3}],[M.walk,"concrete",{runs:0,foot:.2,broad:.14,patch:0,top:.3}],[M.brick,"stone",{runs:0,foot:.2,broad:.12,patch:0,top:.2}],[M.grey2,"stone",{runs:0,foot:.2,broad:.12,patch:0,top:.3}]])aged(m,kind,o);
    aged.finish(root);rooms.finish(root,{join:.1});
  };
};
