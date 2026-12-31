// Kowloon Mosque, close range: the recessed entrance, doors, foyer seen through them, lettering, steps with the
// planter in the middle, stainless gate and fence. Read off the photographs of 2017, 2019, 2022 and 2026.
window.kowloonMosqueEntrance=L=>{
  L.leafs??=new L.kit.T.PlaneGeometry(1,1);
  const {kit,m,H,Y,pi,quad,wall,block,at}=L,{T,hk,box,tube,beam,oval,emit,base,body,ground}=kit;
  const F=Y.floor,ZW=15,HEAD=4.46,DOORS=[-7.088,0,7.088],OPEN=1.62;
  // ---- Red-brown wall with three openings. Its tiles are part of the finish.
  {const xs=[-17.1,...DOORS.flatMap(c=>[c-OPEN,c+OPEN]),17.1];for(let i=0;i<xs.length;i+=2)wall(base,m.wine,0,xs[i],xs[i+1],F,HEAD,ZW);wall(base,m.wine,0,-17.1,17.1,HEAD,Y.soffit,ZW);}
  quad(base,m.marble,[-H,Y.soffit,ZW],[H,Y.soffit,ZW],[H,Y.soffit,H+.1],[-H,Y.soffit,H+.1]);
  for(const s of[-1,1])quad(base,m.wine,...(s<0?[[-17.08,F,ZW],[-17.08,F,H],[-17.08,Y.soffit,H],[-17.08,Y.soffit,ZW]].reverse():[[17.08,F,ZW],[17.08,F,H],[17.08,Y.soffit,H],[17.08,Y.soffit,ZW]]));
  quad(base,m.step,[-H,F,18.32],[H,F,18.32],[H,F,ZW],[-H,F,ZW]);
  // Corner piers, each with a small arched way through.
  {const s=new T.Shape([[-1.1,0],[1.1,0],[1.1,Y.soffit-F],[-1.1,Y.soffit-F]].map(p=>new T.Vector2(...p))),h=new T.Path(),w=.68,q=2.25,p=[[w,0],[w,q-.08],[w-.07,q],[w-.06,q+.10]];
    for(let i=1;i<=9;i++){const t=i/9;p.push([(w-.05)*Math.pow(1-t,.62)*(1+.12*Math.sin(pi*t)*(1-t)),q+.10+.72*Math.pow(Math.sin(t*pi/2),.95)]);}
    const all=[...p,...p.slice(0,-1).reverse().map(([x,y])=>[-x,y])].map(([x,y])=>[x+.18,y]);h.setFromPoints(all.map(p=>new T.Vector2(p[0],Math.max(.001,p[1]))));s.holes.push(h);
    const g=new T.ExtrudeGeometry(s,{depth:1.2,bevelEnabled:false});{const mirror=g.clone().rotateY(pi).translate(0,0,1.2);emit(base,m.marble,mirror,-16.15,F,H-1.1,1.045,1,1);emit(base,m.marble,g,16.15,F,H-1.1,1.045,1,1);}}
  // North end: louvres over a green glass door, behind the pier.
  box(base,m.iron,15.55,5.75,ZW+.05,1.8,1.75,.08);for(let i=0;i<14;i++)box(base,m.louvre,15.55,4.98+i*.12,ZW+.12,1.76,.03,.10);
  box(base,L.green,15.55,3.55,ZW+.05,1.8,2.55,.06);for(const x of[14.68,15.55,16.42])box(base,m.louvre,x,3.55,ZW+.09,.06,2.6,.06);

  // ---- Doors: dark frame, two leaves folded back on each side, a raised panel over a tall one on every leaf.
  const leaf=(x,z,w,turn)=>{const n=[Math.sin(turn),Math.cos(turn)],e=[Math.cos(turn),-Math.sin(turn)],p=(u,y,d,a,b,c)=>box(base,m.door,x+e[0]*u+n[0]*d,y,z+e[1]*u+n[1]*d,a,b,c,turn);
    p(0,(F+HEAD)/2+.01,0,w,HEAD-F-.04,.05);
    for(const[y0,y1]of[[F+.12,F+1.50],[F+1.62,F+2.16]]){const cy=(y0+y1)/2,h=y1-y0,a=w-.16;
      for(const s of[-1,1]){p(s*a/2,cy,.035,.035,h,.03);p(0,cy+s*h/2,.035,a,.035,.03);}
      p(0,cy,.032,a-.14,h-.14,.03);p(0,cy,.050,a-.26,h-.26,.02);
      const r=Math.min(a,h)*.26;emit(base,m.door,L.rosette??=new T.CylinderGeometry(1,1.12,1,8).rotateX(pi/2),x+n[0]*.066,cy,z+n[1]*.066,r,r,.03,turn);}
  };
  for(const c of DOORS){
    for(const s of[-1,1]){box(base,m.door,c+s*(OPEN+.02),(F+HEAD)/2,ZW-.04,.12,HEAD-F,.36);leaf(c+s*(OPEN+.42),ZW+.12,.66,s*.10);leaf(c+s*(OPEN+1.05),ZW+.16,.66,-s*.16);
      tube(base,m.gold,c+s*(OPEN+.18),F+1.05,ZW+.21,.018,.34,.018,10);}
    box(base,m.door,c,HEAD+.02,ZW-.02,2*OPEN+2.7,.12,.40);
  }
  // The display above the middle door is lit, as in 2026. Its words change daily: only the blue field is shown.
  box(base,m.iron,0,4.89,ZW+.10,3.46,.84,.16);{const s=L.sheet(512,112,(c,W,Q)=>{const g=c.createLinearGradient(0,0,0,Q);g.addColorStop(0,"#0f4fb4");g.addColorStop(.6,"#2c86dc");g.addColorStop(1,"#7fc0ee");c.fillStyle=g;c.fillRect(0,0,W,Q);const q=hk.rng(7);for(let i=0;i<26;i++){c.fillStyle=`rgba(235,246,255,${.05+q()*.10})`;c.beginPath();c.ellipse(q()*W,Q*(.55+.45*q()),30+q()*70,6+q()*14,0,0,7);c.fill();}},{rough:.3,glow:.85,after:1.15});const p=new T.Mesh(L.leafs,s);p.scale.set(3.36,.74,1);p.position.set(0,4.89,ZW+.186);base.add(p);}

  // ---- Foyer: patterned floor, pale walls, three crystal lamps, notice boards and a counter along the back.
  {const x=11.6,z0=8,z1=ZW-.02,y1=5.12,b=m.room;
    quad(base,b,[-x,F+.01,ZW+.06],[x,F+.01,ZW+.06],[x,F+.01,z0],[-x,F+.01,z0]);quad(base,b,[-x,y1,z0],[x,y1,z0],[x,y1,z1],[-x,y1,z1]);
    quad(base,b,[-x,F,z0],[x,F,z0],[x,y1,z0],[-x,y1,z0]);quad(base,b,[-x,F,z1],[-x,F,z0],[-x,y1,z0],[-x,y1,z1]);quad(base,b,[x,F,z0],[x,F,z1],[x,y1,z1],[x,y1,z0]);
    box(base,b,0,y1-.09,10.0,2*x,.18,1.0);
    for(const u of[-3.6,3.6])box(base,b,u,(F+y1)/2,9.6,.62,y1-F,.62);
    const wood=L.std(0x4a2a1c,.6);L.shade(wood,"counter",`outgoingLight=diffuseColor.rgb*(.55+.2*hsValue(hkPos.xy*vec2(3.,20.)))*mix(1.,1.8,kmNight)*(.7+.3*kmN.z);`);
    box(base,wood,1.4,F+.52,8.95,5.4,1.04,.7);box(base,wood,-7.6,F+.45,8.75,2.2,.9,.6);box(base,wood,8.0,F+1.05,8.2,1.3,2.1,.12);
    L.book=[0x6a2b24,0x2c4a3c,0x27405e,0xb7a681].map((h,i)=>{const x=L.std(h,.7);L.shade(x,"book"+i,"outgoingLight=diffuseColor.rgb*mix(.55,1.2,kmNight);");return x;});
    // Notice cases: sheets of close print over one another, a black tablet with gilt lines, the display with the hours. The words
    // cannot be read in the photograph (September 2024) and change; only their grey is drawn.
    const print=(key,w,h,draw)=>{const x=L.std(0xffffff,.6),q=hk.rng(key.length*31+w);x.map=hk.canvas(w,h,(c,W,Q)=>draw(c,W,Q,q));x.map.anisotropy=8;L.shade(x,"case-"+key,`vec3 n=kmN,ray=hsRay();outgoingLight=diffuseColor.rgb*mix(.62,1.35,kmNight)*(.86+.2*smoothstep(3.4,4.5,hkPos.y))+vec3(.55,.52,.45)*pow(max(0.,1.-abs(dot(n,ray))),3.)*.35;`);return x;};
    const lines=(c,q,x,y,w,h,ink,step=9)=>{c.fillStyle=ink;for(let v=y;v<y+h;v+=step)for(let u=x;u<x+w-6;){const l=5+q()*22;c.globalAlpha=.35+.5*q();c.fillRect(u,v,Math.min(l,x+w-u),step*.42);u+=l+4;}c.globalAlpha=1;};
    const papers=(c,W,Q,q)=>{c.fillStyle="#5c625c";c.fillRect(0,0,W,Q);const n=Math.round(W/150);for(let i=0;i<n*3;i++){const w=120+q()*80,h=140+q()*90,x=((i%n)+.5)/n*W-w/2+(q()-.5)*40,y=(Math.floor(i/n)+.5)/3*Q-h/2+(q()-.5)*30;c.save();c.translate(x+w/2,y+h/2);c.rotate((q()-.5)*.05);c.translate(-w/2,-h/2);c.fillStyle="rgba(0,0,0,.25)";c.fillRect(3,4,w,h);const k=q();c.fillStyle=k<.55?"#dfe0da":k<.8?"#cdd5d6":k<.92?"#e3d9c0":"#b9c9b4";c.fillRect(0,0,w,h);
        c.fillStyle="#3c4146";c.fillRect(12,10,w*(.4+.4*q()),9);if(q()<.35){c.fillStyle="#8f9aa0";c.fillRect(12,28,w*.42,h*.28);lines(c,q,w*.5+8,30,w*.5-20,h*.28,"#4a4f54",7);lines(c,q,12,h*.45,w-24,h*.5,"#4a4f54",7);}else{const m=q()<.5?2:1;for(let j=0;j<m;j++)lines(c,q,12+j*(w-18)/m,30,(w-24)/m-8,h-42,"#4a4f54",7);}c.restore();}};
    const tablet=(c,W,Q,q)=>{c.fillStyle="#16171a";c.fillRect(0,0,W,Q);c.strokeStyle="#7d6a3c";c.lineWidth=3;c.strokeRect(10,10,W-20,Q-20);c.fillStyle="#b99a55";c.fillRect(W*.3,26,W*.4,9);lines(c,q,34,56,W-68,Q-90,"#a88d50",13);};
    const hours=(c,W,Q)=>{c.fillStyle="#e8edf2";c.fillRect(0,0,W,Q);for(let i=0;i<5;i++){c.fillStyle=i===2?"#c4d3e6":"#1c2346";c.fillRect(6,34+i*46,W-12,42);c.fillStyle=i===2?"#1c2346":"#f2f4f8";c.fillRect(18,50+i*46,34,8);c.fillRect(W*.33,46+i*46,W*.24,16);c.fillRect(W*.65,44+i*46,W*.28,20);}c.fillStyle="#1c2346";c.fillRect(W*.3,300,W*.4,20);c.fillRect(W*.2,332,W*.6,7);c.fillRect(8,Q-52,W*.46,26);c.fillRect(W*.52,Q-52,W*.44,26);c.fillStyle="#c23a34";c.fillRect(0,Q-14,W*.55,14);};
    const face=(x,u,y,w,h)=>{const p=new T.Mesh(L.leafs,x);p.scale.set(w,h,1);p.position.set(u,y,8.118);base.add(p);};
    for(const[u,w,h,x]of[[-8.0,1.6,.94,print("papers1",620,364,papers)],[-2.62,1.05,.94,print("papers02",420,376,papers)],[-1.72,.46,.82,print("tablet1",180,320,tablet)],[-.68,1.36,.94,print("tablet002",520,360,tablet)],[1.6,2.6,.94,print("papers0003",1024,370,papers)],[6.2,1.12,1.42,print("hours",320,410,hours)]]){const y=h>1?4.05:3.95;box(base,wood,u,y,8.06,w+.14,h+.14,.10);face(x,u,y,w,h);}
    // Stairs up at the north end.
    for(let i=0;i<9;i++)box(base,b,10.4,F+.09+i*.17,11.6-i*.30,2.0,.17,.31);beam(base,m.iron,[9.4,F+.95,11.7],[9.4,F+2.4,9.1],.05);for(let i=0;i<8;i++)beam(base,m.iron,[9.4,F+.1+i*.18,11.6-i*.33],[9.4,F+.95+i*.18,11.6-i*.33],.02);
    // Table with a white cloth and books, benches, a glass case.
    {const cloth=m.room;box(base,cloth,5.6,F+.40,9.1,2.6,.80,.8);const q=hk.rng(17);for(let i=0;i<26;i++){const x0=4.45+(i%9)*.29,z=8.9+.2*(i/9|0),h=.04+q()*.12;box(base,L.book[i%4],x0,F+.80+h/2,z,.20,h,.15,q()*.4);}for(const x of[-10.4,-5.6])box(base,wood,x,F+.24,8.5,1.7,.46,.45);box(base,wood,3.4,F+.42,10.9,1.3,.84,.7);box(base,L.green,3.4,F+1.05,10.9,1.2,.42,.6);}
    for(const c of DOORS){tube(base,m.gold,c,y1-.05,11.6,.30,.05,.30,20);for(const[r,y]of[[.462,y1-.085],[.36,y1-.19],[.23,y1-.29]])tube(base,m.gold,c,y,11.6,r,.018,r,24);for(const[r,y,h]of[[.44,y1-.14,.10],[.34,y1-.24,.10],[.21,y1-.34,.10],[.09,y1-.43,.08]])tube(base,m.crystal,c,y,11.6,r,h,r*1.1,18);}
    for(const u of[-9.4,-5,-2.2,2.2,5,9.4])tube(base,m.spot,u,y1-.012,13.4,.10,.02,.10,14);}

  // ---- Round lamps under the soffit.
  for(const u of[-12.9,.18,12.9]){tube(base,m.steel,u,Y.soffit-.10,16.2,.24,.20,.17,24);tube(base,m.spot,u,Y.soffit-.205,16.2,.21,.012,.21,24);}

  // ---- Lettering.
  {const shapes=window.kowloonMosqueArabic.map(loops=>{const pts=a=>{const r=[];for(let i=0;i<a.length;i+=2)r.push(new T.Vector2(a[i]/1000,a[i+1]/1000));return r;};const s=new T.Shape(pts(loops[0]));for(const h of loops.slice(1))s.holes.push(new T.Path(pts(h)));return s;});
    const g=new T.ExtrudeGeometry(shapes,{depth:.12,bevelEnabled:true,bevelThickness:.022,bevelSize:.010,bevelSegments:1});emit(body,m.gold,g,0,7.6,H+.12,1,1,1);}
  const letters=(w,h,x,y,paint)=>{const s=L.sheet(1024,Math.round(1024*h/w),(c,W,Q)=>{c.clearRect(0,0,W,Q);c.fillStyle="#c9a052";c.textAlign="center";c.textBaseline="middle";paint(c,W,Q);},{clear:true,rough:.4,metal:.2});
    for(const z of[.045,.030]){const p=new T.Mesh(L.leafs??=new T.PlaneGeometry(1,1),s);p.scale.set(w,h,1);p.position.set(x,y,ZW+z);base.add(p);}};
  const LAT='"Optima","Candara","Gill Sans","Segoe UI",sans-serif',HAN='"Songti TC","Noto Serif CJK TC","PMingLiU","STSong",serif';
  letters(3.15,1.95,-13.25,4.95,(c,W,Q)=>{c.font=`600 126px ${LAT}`;[["Kowloon Mosque",.17],["and",.50],["Islamic Centre",.82]].forEach(([t,y])=>c.fillText(t,W/2,Q*y,W*.98));});
  letters(1.62,2.9,13.35,4.85,(c,W,Q)=>{c.font=`900 238px ${HAN}`;[..."九龍清真寺"].forEach((t,i)=>c.fillText(t,W*.76,Q*(.10+i*.20)));[..."暨伊斯蘭中心"].forEach((t,i)=>c.fillText(t,W*.24,Q*(.085+i*.166)));});

  // ---- Steps: fifteen risers, wide at the top, drawn in by curved walls towards the gate; the planter divides them.
  const N=15,Z0=22.72,Z1=18.32,DZ=(Z0-Z1)/(N-1),rise=F/N,ease=t=>t*t*(3-2*t);
  const drop=z=>ease(Math.min(1,Math.max(0,(z-Z1)/(Z0-Z1)))),xl=z=>-8.6+3.3*drop(z),xr=z=>8.4-2.9*drop(z);
  const bed=z=>z<20?1.5+.7*ease(Math.max(0,(z-18.3)/1.7)):2.2-1.85*Math.pow(Math.min(1,(z-20)/2.6),1.35);
  const height=z=>Math.min(F,Math.max(0,(Z0-z)/DZ+1)*rise);
  for(let i=0;i<N;i++){const y=(i+1)*rise,z=Z0-i*DZ,b=i===N-1?z:z-DZ;
    for(const s of[-1,1]){const o=q=>s<0?[xl(q)-.02,-bed(q)+.02]:[bed(q)-.02,xr(q)+.02],[a,c]=o(z),[d,e]=o(b);
      quad(base,m.step,[a,y-rise,z],[c,y-rise,z],[c,y,z],[a,y,z]);if(b<z)quad(base,m.step,[a,y,z+.03],[c,y,z+.03],[e,y,b],[d,y,b]);
      quad(base,m.step,[a,y-.045,z+.03],[c,y-.045,z+.03],[c,y,z+.03],[a,y,z+.03]);
      quad(base,s>0?m.strip:m.stripOff,[a+.05,y-.075,z+.012],[c-.05,y-.075,z+.012],[c-.05,y-.047,z+.028],[a+.05,y-.047,z+.028]);}}
  // Curved side walls and the edge of the planter with white rails that follow the slope.
  const rail=(pts,posts,lift=.92)=>{for(const h of[lift,lift*.52])for(let i=1;i<pts.length;i++)beam(base,m.tubeWhite,[pts[i-1][0],pts[i-1][1]+h,pts[i-1][2]],[pts[i][0],pts[i][1]+h,pts[i][2]],h===lift?.055:.035);
    for(let i=0;i<pts.length;i+=posts)beam(base,m.tubeWhite,[pts[i][0],pts[i][1]-.05,pts[i][2]],[pts[i][0],pts[i][1]+lift,pts[i][2]],.05);};
  const curb=(f,out,up,low,posts)=>{const n=18,pts=[];for(let i=0;i<=n;i++){const z=Z1+(Z0+.1-Z1)*i/n;pts.push([f(z),Math.max(.05,height(z))+up,z]);}
    for(let i=1;i<=n;i++){const[a,ya,za]=pts[i-1],[b,yb,zb]=pts[i],o=out*.2;
      const q=(...p)=>quad(base,m.white,...(out>0?p:p.reverse()));
      q([a,ya,za],[b,yb,zb],[b+o,yb,zb],[a+o,ya,za]);q([b,-.05,zb],[a,-.05,za],[a,ya,za],[b,yb,zb]);q([a+o,low,za],[b+o,low,zb],[b+o,yb,zb],[a+o,ya,za]);}
    const e=pts[n],o=out*.2;quad(base,m.white,...(out>0?[[e[0],-.05,e[2]],[e[0]+o,-.05,e[2]],[e[0]+o,e[1],e[2]],[e[0],e[1],e[2]]]:[[e[0]+o,-.05,e[2]],[e[0],-.05,e[2]],[e[0],e[1],e[2]],[e[0]+o,e[1],e[2]]]));
    rail(pts.map(p=>[p[0]+o/2,p[1],p[2]]),posts);return pts;};
  curb(xl,-1,.30,.6,3);curb(xr,1,.30,.6,3);
  const left=curb(z=>-bed(z),1,.20,.0,3),right=curb(bed,-1,.20,.0,3);
  {const n=left.length-1;for(let i=1;i<=n;i++)quad(base,m.soil,[left[i][0]+.18,left[i][1]-.10,left[i][2]],[right[i][0]-.18,right[i][1]-.10,right[i][2]],[right[i-1][0]-.18,right[i-1][1]-.10,right[i-1][2]],[left[i-1][0]+.18,left[i-1][1]-.10,left[i-1][2]]);
    quad(base,m.white,[left[n][0],-.05,left[n][2]],[right[n][0],-.05,right[n][2]],[right[n][0],left[n][1],right[n][2]],[left[n][0],left[n][1],left[n][2]]);}
  L.bed=(x,z)=>height(z)+.10;
  // Globe lamps on black posts: two large ones low in the planter, two behind.
  L.globe=(g,x,y,z,r,post)=>{if(post)tube(g,m.iron,x,y+post/2,z,r*.20,post,r*.16,12);tube(g,m.iron,x,y+post+.03,z,r*.36,.07,r*.62,18);oval(g,m.globe,x,y+post+r*.98,z,r,r,r);
    const band=L.band??=new T.TorusGeometry(1.012,.030,4,26).rotateX(pi/2),hoop=L.hoop??=new T.TorusGeometry(1.012,.024,4,14,pi).rotateZ(pi);emit(g,m.iron,band,x,y+post+r*.98,z,r,r,r);for(const a of[0,pi/3,2*pi/3])emit(g,m.iron,hoop,x,y+post+r*.98,z,r,r,r,a);};
  for(const s of[-1,1]){L.globe(base,s*1.05,L.bed(0,21.25)-.1,21.25,.25,1.55);L.globe(base,s*.95,F,18.55,.19,1.75);}
  // The platform of the stair lift, folded, with its white hoop, at the foot of the planter (2019).
  box(base,m.white,-.05,.58,Z0+.32,1.25,.78,.24);box(base,m.white,-.05,1.02,Z0+.30,1.32,.10,.30);for(const s of[-.6,.6])tube(base,m.tubeWhite,-.05+s,1.32,Z0+.34,.022,.60,.022,8);beam(base,m.tubeWhite,[-.65,1.61,Z0+.34],[.55,1.61,Z0+.34],.045);
  // White rail along the edge of the landing, on both sides of the steps, over a white plinth.
  for(const[a,b]of[[-H,-8.8],[8.6,H]]){box(base,m.white,(a+b)/2,F/2-.02,18.24,b-a,F+.06,.20);const n=Math.round((b-a)/1.35);rail(Array.from({length:n+1},(_,i)=>[a+.06+(b-a-.12)*i/n,F,18.24]),1,.98);}
  for(const s of[-1,1])rail([[s*(H-.05),F,18.24],[s*(H-.05),F,17.25]],1,.98);
  for(const s of[-1,1])box(base,m.white,s*(H-.05),F/2-.02,17.75,.14,F+.04,1.1);

  // ---- Gate of nine leaves (four, one, four) and the fence on its low wall.
  const net=window.kowloonMosqueGateArch(T),ZF=L.FENCE,GL=-5.0,GW=1.2;
  for(let i=0;i<9;i++)emit(ground,m.gate,net,GL+GW*(i+.5),.05,ZF,GW/1.29,1.06,1);
  for(const x of[GL+4*GW,GL+5*GW]){box(ground,m.gate,x,1.23,ZF,.13,2.46,.13);L.globe(ground,x,2.44,ZF,.155,.05);}
  for(const x of[-3.8,-2.6,-1.4,2.2,3.4,4.6])box(ground,m.gate,x,1.2,ZF+.0,.045,2.36,.055);
  const pier=x=>{box(ground,m.white,x,1.12,ZF,.56,2.26,.56);box(ground,m.white,x,2.30,ZF,.70,.12,.70);box(ground,m.white,x,.09,ZF,.64,.18,.64);L.globe(ground,x,2.35,ZF,.24,.10);};
  pier(-5.34);pier(6.14);
  const run=(a,b)=>{ // a, b: ends of the fence, seen from outside left to right
    const w=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.round(w/1.32),r=Math.atan2(a[1]-b[1],b[0]-a[0]),p=t=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t];
    const[cx,cz]=p(.5);box(ground,m.white,cx,.27,cz,w,.58,.30,r);box(ground,m.white,cx,.58,cz,w+.02,.06,.36,r);
    for(let i=0;i<n;i++){const[x,z]=p((i+.5)/n);emit(ground,m.gate,net,x,.56,z,(w/n-.11)/1.29,.80,1,r);}
    for(let i=0;i<=n;i++){const[x,z]=p(i/n);box(ground,m.gate,x,1.48,z,.10,1.78,.10,r);if(i%2===0&&i&&i<n)L.globe(ground,x,2.37,z,.13,.04);else box(ground,m.gate,x,2.39,z,.13,.04,.13,r);}
  };
  run([-19.7,ZF],[-5.62,ZF]);run([6.42,ZF],[18.75,ZF]);run([-19.7,17.6],[-19.7,ZF]);
  // House number on the south pier (photograph of 2005).
  {const s=L.sheet(320,220,(c,W,Q)=>{c.fillStyle="#e9e8e0";c.fillRect(0,0,W,Q);c.fillStyle="#1d5a3c";c.textAlign="center";c.textBaseline="middle";c.font='700 40px "Helvetica Neue",Arial,sans-serif';c.fillText("NATHAN ROAD",W/2,52,W-24);c.font='700 112px "Helvetica Neue",Arial,sans-serif';c.fillText("105",W/2,146);});
    const p=new T.Mesh(L.leafs,s);p.scale.set(.40,.275,1);p.position.set(-5.34,1.62,ZF+.285);ground.add(p);}
  // Flagpoles on the south lawn, bare as in June 2026.
  for(const x of[-15.4,-13.5,-11.6]){tube(ground,m.tubeWhite,x,5.6,19.5,.055,9.6,.038,14);tube(ground,m.white,x,.95,19.5,.17,.3,.15,14);oval(ground,m.steel,x,10.45,19.5,.07,.07,.07);beam(ground,m.steel,[x+.06,1.9,19.5],[x+.05,10.3,19.5],.008);}
};
