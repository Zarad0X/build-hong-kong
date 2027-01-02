// Hong Kong Museum of History · what only the close models carry: the lobby and its doors, rails and gratings of the drum
// tower, steel grids before the glass, lamps, boards, the plant on the roofs, the small things of the forecourt and terrace.
// Photographs: forecourt and door 2022-02 and 2026-07; terrace 2017-11, 2021-04, 2022-05, 2026-10; halls 2019-06; north
// 2022-07; roofs: the Lands Department's model. What no photograph shows (both lobbies) is marked as inferred.
window.HistoryMuseumClose=k=>{
  const {T,hk,root,M,std,clad,seam,rooms,GLOW,face,flat,wall,prism,rect,box,drum,disc,ring,rod,lerp,tube,R,UP,DOWN,DECK,X0,X1,Z1,ZB,ROOF,ROOFS,LATTICE,group,groups}=k;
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
    D.pane(front,M.dusk,.04,4.16,.06,4.55,0);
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
  // Exhibitions change, so the boards carry drawings of our own on pale paper: junks in the harbour under the ridge, and a row
  // of arcaded shophouses with a tram. The foot of each sheet stays empty, as on the sheets of 2026-10.
  const paper=(c,w,h,r)=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,"#b9d3cd");g.addColorStop(.34,"#e6dcbf");g.addColorStop(1,"#dccaa0");c.fillStyle=g;c.fillRect(0,0,w,h);for(let i=0;i<w*h/160;i++){c.fillStyle=r()<.5?"#ffffff14":"#8a744a0e";c.fillRect(r()*w,r()*h,2,2);}};
  const foot=(c,w,h)=>{c.fillStyle="#2f7d78";c.fillRect(w*.08,h*.78,w*.10,h*.012);c.fillStyle="#b4472f";c.fillRect(w*.20,h*.78,w*.05,h*.012);};
  const harbour=seed=>(c,w,h)=>{const r=hk.rng(seed),u=Math.min(w,h*1.1),sea=h*.60;paper(c,w,h,r);
    for(const [y,a,t] of [[.40,.20,"#b9c3b6"],[.47,.13,"#9fac9f"],[.53,.08,"#8b9788"]]){const p=r()*6,q=r()*6;c.fillStyle=t;c.beginPath();c.moveTo(0,sea);for(let x=0;x<=w;x+=3)c.lineTo(x,h*y-u*a*(.5+.34*Math.sin(x/u*3.1+p)+.16*Math.sin(x/u*8.3+q))+u*.006*r());c.lineTo(w,sea);c.fill();}
    c.fillStyle="#d3c7a2";c.fillRect(0,sea,w,h*.13);c.strokeStyle="#8d8a74";c.lineWidth=Math.max(1,u*.0025);for(let i=0;i<70;i++){const x=r()*w,y=sea+h*.125*r();c.globalAlpha=.25+.4*r();c.beginPath();c.moveTo(x,y);c.lineTo(x+u*(.03+.07*r()),y);c.stroke();}c.globalAlpha=1;
    const boat=(x,y,k)=>{c.fillStyle="#4b3b2e";c.beginPath();c.moveTo(x-k*.62,y-k*.10);c.quadraticCurveTo(x-k*.1,y+k*.10,x+k*.72,y-k*.17);c.lineTo(x+k*.56,y+k*.15);c.lineTo(x-k*.46,y+k*.15);c.fill();
      for(const [d,q] of [[-.34,.62],[.10,1]]){const H=k*1.25*q,W=k*.56*q,a=x+d*k;c.fillStyle="#a8714e";c.beginPath();c.moveTo(a-W*.28,y-k*.06);c.lineTo(a-W*.10,y-H);c.quadraticCurveTo(a+W*.7,y-H*.86,a+W*.78,y-k*.10);c.fill();c.strokeStyle="#5d3c2a";c.lineWidth=Math.max(1,k*.012);for(let i=1;i<7;i++){c.beginPath();c.moveTo(a-W*(.28-.026*i),y-k*.06-(H-k*.06)*i/7);c.lineTo(a+W*.76,y-k*.10-H*.74*i/7);c.stroke();}c.beginPath();c.moveTo(a-W*.10,y);c.lineTo(a-W*.10,y-H*1.06);c.stroke();}};
    for(let x=w*.34;x<w;x+=u*1.5)boat(x,sea+h*.055,u*.27);for(let x=w*.80;x<w;x+=u*1.3)boat(x,sea+h*.015,u*.11);foot(c,w,h);};
  const arcade=seed=>(c,w,h)=>{const r=hk.rng(seed),u=Math.min(w,h*.8),base=h*.68,b=u*.24,f=u*.155;paper(c,w,h,r);c.lineWidth=Math.max(1,u*.003);c.strokeStyle="#5b4c3d";
    for(let x=-b*.3*r();x<w;x+=b){const n=3+(r()<.45?1:0),t=["#e3d3b0","#d9c0a0","#cdd2c0","#e0cbb8"][r()*4|0],H=f*(n+1.05);c.fillStyle=t;c.fillRect(x,base-H,b,H);c.strokeRect(x,base-H,b,H);c.fillStyle="#c9b28d";c.fillRect(x-u*.006,base-H-u*.018,b+u*.012,u*.022);if(r()<.5){c.fillStyle=t;c.beginPath();c.moveTo(x+b*.25,base-H-u*.018);c.lineTo(x+b*.5,base-H-u*.065);c.lineTo(x+b*.75,base-H-u*.018);c.fill();c.stroke();}
      for(let i=1;i<=n;i++){const y=base-f*(i+.98);c.fillStyle="#8c8371";c.fillRect(x+b*.07,y+f*.10,b*.86,f*.84);for(const q of [.10,.39,.68]){c.fillStyle="#54695f";c.fillRect(x+b*q,y+f*.2,b*.22,f*.5);c.strokeStyle="#d8ccb0";c.strokeRect(x+b*(q+.11),y+f*.2,.5,f*.5);}c.strokeStyle="#5b4c3d";c.fillStyle="#e6dabd";c.fillRect(x+b*.05,y+f*.68,b*.9,f*.27);for(let q=.1;q<.92;q+=.075){c.beginPath();c.moveTo(x+b*q,y+f*.70);c.lineTo(x+b*q,y+f*.93);c.stroke();}}
      c.fillStyle="#6a5f50";c.fillRect(x+b*.08,base-f*.94,b*.84,f*.94);c.fillStyle=t;c.beginPath();c.moveTo(x+b*.08,base-f*.94);c.lineTo(x+b*.92,base-f*.94);c.lineTo(x+b*.92,base-f*.6);c.quadraticCurveTo(x+b*.5,base-f*1.05,x+b*.08,base-f*.6);c.fill();c.fillRect(x-b*.05,base-f,b*.12,f);c.strokeRect(x-b*.05,base-f,b*.12,f);}
    c.fillStyle="#c9bea4";c.fillRect(0,base,w,h*.045);c.strokeStyle="#8b806a";c.beginPath();c.moveTo(0,base+h*.03);c.lineTo(w,base+h*.03);c.stroke();
    for(let x=w*.30;x<w;x+=u*1.9){const k=u*.30,y=base+h*.028;c.fillStyle="#3f6e5a";c.fillRect(x,y-k*.92,k*1.25,k*.84);c.fillStyle="#efe6cc";for(const q of [.60,.18])for(let i=0;i<6;i++)c.fillRect(x+k*(.06+i*.195),y-k*(q+.24),k*.15,k*.2);c.fillStyle="#33291f";for(const q of [.3,.92]){c.beginPath();c.arc(x+k*q,y-k*.04,k*.07,0,7);c.fill();}}foot(c,w,h);};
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
  for(const [x,z] of [[-12.6,76.8],[-8.9,78.9],[-5.5,78.6],[-2.5,76.5],[-.1,72.2],[7.1,71.3],[7.3,74],[8.1,79],[9.1,82.9],[9.5,85.4],[9.7,87.8],[9.8,90]])post(x,z);
  {
    // flowers in the clipped hedge before the tower, orange-red (2026-07)
    const geo=new T.IcosahedronGeometry(.032,0),red=std("#d2421f",.8),n=320,o=new T.InstancedMesh(geo,red,n),m=new T.Matrix4(),line=[[-9.3,78.9],[-5.9,78.6],[-3.1,76.6],[-1.1,74]];
    for(let i=0;i<n;){const s=Math.floor(rnd()*3),t=rnd(),c=[line[s][0]+(line[s+1][0]-line[s][0])*t+(rnd()-.5)*1.1,line[s][1]+(line[s+1][1]-line[s][1])*t+(rnd()-.5)*1.1],y=.95+rnd()*.3;for(let j=0;j<8&&i<n;j++,i++)o.setMatrixAt(i,m.makeTranslation(c[0]+(rnd()-.5)*.15,y+(rnd()-.5)*.06,c[1]+(rnd()-.5)*.15));}o.name="history-museum_flowers";plants.add(o);
    // green props round the two young palms
    const green=std("#2f6f5c",.6,.2);for(const [x,z] of [[-5.35,75],[-1.7,72]]){const q=[0,1,2,3].map(i=>[Math.cos(i*pi/2+.5),Math.sin(i*pi/2+.5)]);q.forEach(([a,b],i)=>{const [c,d]=q[(i+1)%4];rod(fit,green,[x+a*.95,.42,z+b*.95],[x+a*.5,2.15,z+b*.5],.055);rod(fit,green,[x+a*.5,2.1,z+b*.5],[x+c*.5,2.1,z+d*.5],.05);});}
    // the notice board: name on its head, two sheets of our own
    const w=wall([7.75,79.4],[7.63,82.24]),mid=w.at(w.L/2,2.25,.08),turn=Math.atan2(w.n[0],w.n[1]),side=t=>w.at(t,2.25,.08);
    letters({text:"香港歷史博物館",font:"'Kaiti TC','BiauKai','DFKai-SB','Noto Serif HK',serif",weight:700,at:side(.75),turn,height:.13,width:.98,depth:.012,colour:"#f2f4f5"});letters({text:"Hong Kong Museum of History",font:"Arial,Helvetica,sans-serif",weight:700,at:side(2.02),turn,height:.085,width:1.3,depth:.01,colour:"#f2f4f5"});
    picture(w,.3,1.38,1.08,1.97,.12,384,harbour(7),.5);picture(w,1.52,2.6,1.08,1.97,.12,384,arcade(21),.5);
    // small teal plate on a post beside it, nothing legible on it
    rod(fit,bright,[6.6,.06,76.1],[6.6,1.15,76.1],.045);{const s=wall([6.57,75.85],[6.55,76.35]);s.bar(fit,M.teal,0,s.L,1.1,1.42,-.01,.02);}
  }

  { // blue-green board in a steel frame, left of the door (2022-02); its small lettering is left out
    const S=wall([.77,70.64],[1.28,70.64]);S.bar(fit,bright,0,S.L,.06,1.97,-.05,.05);picture(S,.025,S.L-.025,.12,1.94,.054,96,(c,w,h)=>{const g=c.createLinearGradient(0,0,w*.4,h);g.addColorStop(0,"#2b93a6");g.addColorStop(.52,"#54b3b8");g.addColorStop(.56,"#e9efec");g.addColorStop(1,"#f3f4f0");c.fillStyle=g;c.fillRect(0,0,w,h);});}
  { // Paperbarks: thick, twisted, ribbed trunks that fork at four metres; cream bark in hanging strips with dark clefts (2019-06)
    const r=hk.rng(1906),map=hk.canvas(512,1024,(c,w,h)=>{c.fillStyle="#c9bba4";c.fillRect(0,0,w,h);for(let i=0;i<1500;i++){const x=r()*w,y=r()*h,l=h*(.02+.14*r()*r()),q=2+r()*r()*16,k=r();c.fillStyle=k<.42?`rgba(236,228,212,${.25+.5*r()})`:k<.74?`rgba(168,146,116,${.2+.45*r()})`:k<.88?`rgba(196,152,104,${.2+.3*r()})`:`rgba(58,44,33,${.5+.5*r()})`;c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+q*(r()-.2),y+l*.5,x+q*.3*(r()-.5),y+l);c.lineTo(x+q*(k<.88?1:.3),y+l*(.8+.3*r()));c.quadraticCurveTo(x+q*(1.1+.3*r())*(k<.88?1:.4),y+l*.4,x+q*(k<.88?.9:.3),y);c.fill();}});
    map.wrapS=map.wrapT=T.RepeatWrapping;const bark=std("#d6cdc1",.95,0,{map,bumpMap:map,bumpScale:2.2});
    const stem=(pts,r0,r1,seed)=>{const C=new T.CatmullRomCurve3(pts.map(p=>new T.Vector3(...p))),N=12,K=18,p=[],uv=[],ix=[];for(let i=0;i<=N;i++){const t=i/N,c=C.getPoint(t),w=r0+(r1-r0)*t+(i===0?.10:i===1?.03:0);for(let j=0;j<=K;j++){const a=j/K*2*pi,f=1+.13*Math.sin(3*a+seed+t*3.2)+.07*Math.sin(7*a+seed*2-t*5)+.05*Math.sin(t*23+a*2+seed);p.push(c.x+Math.cos(a)*w*f,c.y,c.z+Math.sin(a)*w*f);uv.push(j/K*(r0>.25?2:1),c.y*.42);}}
      for(let i=0;i<N;i++)for(let j=0;j<K;j++){const a=i*(K+1)+j,b=a+K+1;ix.push(a,b,a+1,b,b+1,a+1);}const g=new T.BufferGeometry();g.setAttribute("position",new T.Float32BufferAttribute(p,3));g.setAttribute("uv",new T.Float32BufferAttribute(uv,2));g.setIndex(ix);g.computeVertexNormals();return put(g,bark,0,0,0,plants);};
    for(const [x,y,z,h] of k.BARKS){const q=r()*7,a=r()*7,f=h*.34,c=Math.cos(a),e=Math.sin(a),b=.16;stem([[x,y-.15,z],[x+b*Math.cos(q),y+f*.35,z+b*Math.sin(q)],[x-b*.6*Math.cos(q),y+f*.7,z-b*.6*Math.sin(q)],[x,y+f,z]],.40,.30,q);
      stem([[x,y+f*.82,z],[x+c*.30,y+f*1.12,z+e*.30],[x+c*.62,y+f*1.5,z+e*.62],[x+c*.8,y+f*1.95,z+e*.8]],.22,.09,q+1);stem([[x,y+f*.86,z],[x-c*.24,y+f*1.15,z-e*.24],[x-c*.42,y+f*1.6,z-e*.42],[x-c*.7,y+f*2,z-e*.7]],.20,.08,q+2);}
  }

  // ---- the long block towards the terrace: steel grids standing before the stair glass, rail, poles on the covered walk
  {
    const E=wall([X1,ZB],[X1,-15.8]),z=v=>ZB-v;
    for(const [a,b] of [[51.5,47.8],[28.3,23.8]]){const n=b===47.8?3:4,A=z(a),B=z(b);for(let i=0;i<=n;i++){const t=A+.12+(B-A-.24)*i/n;for(const s of [-.09,.09])E.bar(bar,M.white,t+s-.025,t+s+.025,DECK+2.5,21.95,-.12,-.05);}
      for(let y=DECK+2.7,i=0;y<21.9;y+=.76,i++){E.bar(bar,M.white,A+.02,B-.02,y-.025,y+.025,-.11,-.04);if(i%2)E.bar(bar,M.white,A+.02,B-.02,y+.15,y+.19,-.11,-.04);}for(let i=0;i<=n;i++){const t=A+.12+(B-A-.24)*i/n;for(let y=DECK+3.5;y<21.9;y+=3.04)E.bar(bar,M.white,t-.03,t+.03,y-.03,y+.03,-.5,-.05);}}
    for(const q of [[61,28.7+21],[28.5,8]]){const [a,b]=q;rod(bar,M.steel,[X1-.25,ROOF+.42,a],[X1-.25,ROOF+.42,b],.075);for(let v=a;v>=b;v-=2.9)rod(bar,M.steel,[X1-.25,ROOF,v],[X1-.25,ROOF+.42,v],.05);}
    for(const [a,b] of [[7.6,34.8],[42.4,91]]){const q=[];for(let v=a+.5;v<b;v+=(b-a-.9)/Math.round((b-a)/4.4)){q.push(v);rod(terrace,M.frameGrey,[13.1,9.8,v],[13.1,11.05,v],.06);}for(const y of [10.35,10.95])rod(terrace,M.frameGrey,[13.1,y,q[0]],[13.1,y,q.at(-1)],.012);
      for(const y of [9.26,9.55,9.66])box(terrace,M.deep,15.44,15.462,y-.012,y+.012,a,b,M.deep);for(let v=a+2.6;v<b-2;v+=4.4)box(terrace,cool,13.1,14.1,9.06,9.1,v-.1,v+.1,null);}
    // the doors on the terrace: frames and leaves in the recess, two leaves standing open, the lobby behind (inferred)
    const A=z(47.1),B=z(29.1),D0=-1.15,V=(q,y0=DECK,y1=10.88,w=.06,m=alu)=>E.bar(bar,m,z(q)-w/2,z(q)+w/2,y0,y1,D0-.06,D0+.06),H=(a,b,y,w=.06,m=alu)=>E.bar(bar,m,z(a),z(b),y-w/2,y+w/2,D0-.055,D0+.055);
    // nearly black glass between white mullions two metres apart, one crossbar; beside the right-hand doors three frameless sheets on small fittings
    for(const [a,b] of [[47.1,41.1],[36.34,29.1]])E.pane(bar,M.dim,z(a),z(b),DECK+.05,10.86,D0);for(const q of [47.07,45.6,43.7,42.35,41.13,36.3,34.85,33.1,31.1,29.13])V(q);V(41.75,DECK,10.88,.05);
    for(const [a,b] of [[47.1,41.1],[36.34,29.1]])for(const y of [DECK+.05,10.84])H(a,b,y);H(47.1,42.35,9.1);H(34.85,29.1,9.1);for(const y of [8.1,9,9.85])H(42.35,41.13,y,.05);
    for(const q of [35.85,35.35])for(const y of [7.9,8.8,9.7])E.bar(bar,bright,z(q)-.035,z(q)+.035,y-.035,y+.035,D0,D0+.05);
    for(const [a,b] of [[41.1,39.07],[38.35,36.34]]){const m=(a+b)/2;E.pane(bar,M.dim,z(a)+.04,z(b)-.04,DECK+.06,9.66,D0-.02);for(const q of [a-.03,b+.03])V(q,DECK,9.74,.06,bright);H(a,b,9.69,.1,bright);
      for(const [u,v] of [[z(a)+.07,z(m)-.01],[z(m)+.01,z(b)-.07]]){E.bar(bar,bright,u,v,DECK+.04,DECK+.22,D0-.04,D0+.02);E.bar(bar,bright,u,v,9.53,9.61,D0-.04,D0+.02);}for(const e of [-.09,.09])rod(bar,bright,E.at(z(m)+e,DECK+.85,D0+.09),E.at(z(m)+e,DECK+1.45,D0+.09),.035);E.bar(bar,black,z(a)+.05,z(b)-.05,DECK+.005,DECK+.02,D0+.05,D0+.95);}
    for(const y of [8.05,9.75])E.bar(bar,M.deep,z(39.07),z(38.35),y-.006,y+.006,-.95,-.946);for(const [a,b] of [[41.1,39.07],[38.35,36.34]])E.bar(bar,M.deep,z((a+b)/2)-.006,z((a+b)/2)+.006,9.74,10.88,-1.06,-1.056);E.bar(bar,bright,z(38.93),z(38.49),DECK+.06,DECK+1.72,-.95,-.90);E.bar(bar,M.panel,z(38.9),z(38.52),DECK+.5,DECK+1.68,-.90,-.895);
    const l=[-3.5,10.75,29.1,47.1],top=10.8,back=wall([l[0],l[3]],[l[0],l[2]]);flat(lobby,inner.floor,rect(...l),DECK+.03);flat(lobby,inner.ceiling,rect(...l),top,DOWN);back.cut(lobby,inner.wall,0,18,DECK,top,[{a:3.2,b:6.4,y0:DECK,y1:9.9,d:3,m:inner.dark,side:inner.plain},{a:11.6,b:14.8,y0:DECK,y1:9.9,d:3,m:inner.dark,side:inner.plain}]);
    wall([l[0],l[2]],[l[1],l[2]]).pane(lobby,inner.wall,0,14.25,DECK,top);wall([l[1],l[3]],[l[0],l[3]]).pane(lobby,inner.wall,0,14.25,DECK,top);
    for(const x of [1,6.2])for(const q of [32.8,38.1,43.4]){put(new T.CylinderGeometry(.32,.32,top-DECK,20),inner.plain,x,(top+DECK)/2,q,lobby);}for(const x of [-2,1.9,3.6,5.3,8.4])for(const q of [30.5,33.9,36,39.9,42,45.6])lampAt(x,top-.012,q,.1);
    box(lobby,inner.wood,-.6,.2,DECK+.03,DECK+1.1,35.6,40.6,inner.wood);box(lobby,inner.plain,-.7,.3,DECK+1.1,DECK+1.16,35.5,40.7,inner.plain);
    for(const [y,q] of [[9.2,31],[9.2,44.9]])picture(wall([l[0]+.03,q+1],[l[0]+.03,q-1]),0,2,DECK+.9,DECK+2.9,.02,256,q<40?arcade(5):harbour(31),.6);
  }

  // ---- screen, canopy and pavilions on the terrace
  {
    const Q=wall([21,43.5],[21,33.7]);for(const [a,b] of [[.02,2.56],[7.24,9.78]])picture(Q,a,b,DECK+.07,12.05,.105,640,harbour(53),.35);   // one and the same sheet on both sides of the door (2026-10)
    for(const t of [.97,1.94,2.53,3.5])Q.bar(terrace,M.joint,2.6+t-.005,2.6+t+.005,11.03,12.95,.05,.0515);
    { // long marks of water from the top of the glass down, thick in a few places (2026-10)
      const r=hk.rng(2026),t=hk.canvas(1960,580,(c,w,h)=>{c.clearRect(0,0,w,h);for(let i=0;i<260;i++){const near=[.36,.40,.12,.63,.80][i%5],x=w*(i%3?near+(r()-.5)*.09:r()),l=h*(.12+.85*r()*r()),q=1+r()*r()*9,a=.18+.42*r(),g=c.createLinearGradient(0,0,0,l);g.addColorStop(0,`rgba(66,62,54,${a})`);g.addColorStop(.6,`rgba(78,73,64,${a*.6})`);g.addColorStop(1,"rgba(90,84,72,0)");c.fillStyle=g;c.fillRect(x,0,q,l);}
        for(let i=0;i<60;i++){const x=w*r(),y=h*r(),l=h*(.1+.3*r());c.fillStyle=`rgba(238,232,218,${.05+.10*r()})`;c.fillRect(x,y,2+10*r(),l);}}),m=std("#ffffff",.9,0,{map:t,transparent:true,depthWrite:false}),o=new T.Mesh(new T.PlaneGeometry(9.8,2.9),m);o.position.set(...Q.at(4.9,13.42,.03));o.rotation.y=pi/2;pictures.add(o);}
    // the two floodlights hang from the front tube of the canopy, half a metre from its corners; six small lamps on the trusses behind the door
    for(const t of [3.05,6.72]){const p=Q.at(t,12.05+.3+.6*Math.sin(pi*(t-2.5)/4.8)-.1,2.12),[x,y,z]=p;rod(terrace,M.frameGrey,[x+.1,y+.1,z],[x,y-.16,z],.04);box(fit,M.edge,x-.13,x+.13,y-.34,y-.14,z-.2,z+.2,M.edge);tube(fit,black,[x,y-.5,z-.2],[x,y-.5,z+.2],.145);tube(fit,lens,[x-.06,y-.56,z-.17],[x-.06,y-.56,z+.17],.10);for(const e of [-.21,.21])rod(fit,black,[x,y-.28,z+e],[x,y-.5,z+e],.03);}
    for(const [x,y] of [[20.25,11.55],[16.4,11],[13,10.95]])for(const z of [40.6,36.6]){rod(fit,black,[x,y,z],[x,y-.12,z],.03);put(new T.CylinderGeometry(.085,.085,.3,16),black,x,y-.27,z);put(new T.CylinderGeometry(.07,.07,.01,16),lens,x,y-.425,z);}
    for(const d of [.8,1.55])for(let i=0,n=22;i<n;i++){const q=t=>Q.at(2.5+4.8*t,12.05+.13*d+.6*Math.sin(pi*t)-.006,d);rod(terrace,M.joint,q(i/n),q((i+1)/n),.012);}rod(terrace,M.joint,Q.at(4.9,12.65,.1),Q.at(4.9,12.93,2.25),.012);
    for(const [z,paint] of [[49.25,titled(arcade(77))],[26.65,titled(harbour(5))]]){picture(wall([21.33,z+1.85],[21.33,z-1.85]),0,3.7,DECK+.55,12.05,.05,640,paint,.4);for(const q of [-.95,.95])flood(21.05,12.55,z+q,1,0,.36);}
    for(const z of [72.4,49.9,27.3]){box(terrace,cool,17.9,18.9,12.0,12.045,z-.5,z+.5,null);}
    for(const [x,z] of [[16.4,46.2],[16.4,31]]){put(new T.CylinderGeometry(.19,.17,.8,18),bright,x,DECK+.43,z);put(new T.CylinderGeometry(.15,.15,.03,18),black,x,DECK+.84,z);}   // bins
  }

  // ---- the wing: lamps on arms, the long exhibition banner, plant on the roof
  {
    for(const [x,y] of [[18.2,21],[18.9,18.7]]){rod(wing,M.frameGrey,[x,y+.2,3],[x,y+.2,4.5],.06);flood(x,y-.16,4.5,.2,1,.42);}
    // nine louvred openings: slats, three leaves to each
    const S=wall([15.8,3],[57,3]);for(let i=0;i<9;i++){const a=.95+4.49*i,b=a+3.9;for(let y=18.42;y<22.1;y+=.14){const q=[S.at(a,y,-.05),S.at(b,y,-.05),S.at(b,y+.115,-.13),S.at(a,y+.115,-.13)];face(wing,M.slat,q,[0,1,1]);}for(let j=0;j<=3;j++)S.bar(wing,M.slat,Math.max(a,a+1.3*j-.04),Math.min(b,a+1.3*j+.04),18.35,22.2,-.18,-.02);}
    S.bar(wing,black,11.95,29.85,16.1,22.85,.03,.09);picture(S,12.05,29.75,16.2,22.75,.13,1024,(c,w,h)=>{harbour(3)(c,w,h);c.fillStyle="#f4f1e8";c.fillRect(0,h*.9,w,h*.1);title(c,w*.80,h*.952,h*.045);});
    const fan=(g,x,y,z,r)=>{disc(g,M.deep,x,z,0,r*.92,y+.16,UP,0,2*pi,14);drum(g,M.steel,x,z,r,y,y+.22,0,2*pi,14);drum(g,M.deep,x,z,r*.92,y+.02,y+.22,0,2*pi,14,true);for(let i=0;i<4;i++){const a=i*pi/4,p=R(x,z,r*.95,a),q=R(x,z,r*.95,a+pi);rod(g,M.steel,[p[0],y+.2,p[1]],[q[0],y+.2,q[1]],.03);}disc(g,M.steel,x,z,0,r*.2,y+.215,UP,0,2*pi,8);};
    for(const [a,b,c,d,h] of [[45,48.3,-9,1,3.6],[51.5,55,-9,1,3.6],[44,47.5,-28,-17,3],[51.5,55,-28,-17,3.4]]){const n=Math.round((d-c)/2.1);for(let i=0;i<n;i++)for(const x of [a+(b-a)*.27,a+(b-a)*.73])fan(wing,x,18.1+h,c+(d-c)*(i+.5)/n,.62);for(const w of [wall([b,d],[b,c]),wall([a,c],[a,d])])for(let i=0;i<n;i++){const l=w.L/n;w.pane(wing,M.louvre,i*l+.1,(i+1)*l-.1,18.5,18.1+h-.5,.05);}}
    for(const [p,q] of [[[30,20.3,-9],[44,20.3,-9]],[[38,19.4,-2],[45,19.4,-2]],[[47.5,20.6,-22],[51.5,20.6,-22]],[[30,19.2,-10],[30,19.2,-24]]])rod(wing,M.steel,p,q,.55);
    // Science Museum Road side: a small vent in one panel, rails of the open corner
    const E=wall([57,7.5],[57,-29.3]),z=v=>7.5-v;for(const [a,b] of [[2.4,-1.8],[-2.4,-6.4],[-7,-11],[-11.6,-15.3]]){const hi=Math.min(k.vaultEdge(a),k.vaultEdge(b))-1.05;E.grid(wing,M.frameGrey,z(a),z(b),18.5,hi,2.1,1.25,-.29,.07,.055);}E.bar(wing,M.louvre,z(-17.4),z(-18.2),15.5,16.2,-.2,-.12);for(const y of [13.5,13.9])rod(wing,M.steel,[56.9,y,2.3],[56.9,y,-1.7],.04);for(const q of [2.2,.9,-.4,-1.6])rod(wing,M.steel,[56.9,12.8,q],[56.9,13.9,q],.04);E.pane(wing,M.clear,z(2.35),z(-1.75),12.86,13.8,-.12);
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
    picture(w,.25,1.35,1.03,1.92,.12,320,arcade(44),.4);picture(w,1.47,2.57,1.03,1.92,.12,320,harbour(17),.4);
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
    for(const [m,kind,o] of [[M.concrete,"concrete",{runs:.2,foot:.22,broad:.07,patch:.02,top:.35}],[M.pale,"concrete",{runs:.18,foot:.22,broad:.06,patch:.02,top:.3}],[M.pilaster,"concrete",{runs:.3,foot:.25,broad:.09,patch:.03}],[M.canopy,"concrete",{runs:0,foot:0,broad:.06,patch:0}],[M.planter,"stone",{runs:.1,foot:.3,broad:.12}],[M.tile,"stone",{runs:.30,foot:.28,broad:.07,patch:0}],[M.red,"stone",{runs:.34,foot:.3,broad:.10,patch:0}],[M.stone,"stone",{runs:.18,foot:.3,broad:.06,patch:0}],[M.shield,"stone",{runs:.10,foot:.3,broad:.06,patch:0}],[M.kerb,"stone",{runs:.1,foot:.3,broad:.12}],[M.light,"concrete",{runs:0,foot:.2,broad:.16,patch:0,top:.6}],[M.paving,"concrete",{runs:0,foot:.2,broad:.16,patch:0,top:.6}],[M.band,"concrete",{runs:0,foot:.2,broad:.12,patch:0,top:.3}],[M.walk,"concrete",{runs:0,foot:.2,broad:.14,patch:0,top:.3}],[M.brick,"stone",{runs:0,foot:.2,broad:.12,patch:0,top:.2}],[M.grey2,"stone",{runs:0,foot:.2,broad:.12,patch:0,top:.3}]])aged(m,kind,o);
    aged.finish(root);rooms.finish(root,{join:.1});
  };
};
