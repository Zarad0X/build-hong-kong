// The Mira, near: the swaying fins one by one, the shops with rooms behind their glass, the lobby, plants and stains.
// Goods and pictures in the windows are our own; the words are those photographed in July and August 2022.
window.TheMiraClose=k=>{
  const {T,hk,root,M,std,over,clad,rooms,face,beam,wall,K,KR,ku,front,corner,V,D,podium,shops,hall,signs,tower,FIN,UE,sway,word,line,poster,clearText,sans,sky}=k,rnd=hk.rng(118);
  // Each fin is a plate 70 mm thick, cut in waves along its outer edge.
  for(const [a,b,y0,y1,low] of FIN){const n=Math.round((b-a)/.23),ny=low?9:28,h=.036,m=low?M.finLow:M.fin;
    for(let i=0;i<=n;i++){const u=a+(b-a)*i/n;for(let j=0;j<ny;j++){const p=y0+(y1-y0)*j/ny,q=y0+(y1-y0)*(j+1)/ny,d0=sway(u,p,low),d1=sway(u,q,low);
      face(podium,m,[K.at(u+h,p,d0),K.at(u-h,p,d0),K.at(u-h,q,d1),K.at(u+h,q,d1)]);
      face(podium,m,[K.at(u-h,p,d0),K.at(u-h,p,0),K.at(u-h,q,0),K.at(u-h,q,d1)]);face(podium,m,[K.at(u+h,p,0),K.at(u+h,p,d0),K.at(u+h,q,d1),K.at(u+h,q,0)]);}}}

  // ---- materials of the rooms
  const lit=(color,glow=.4,rough=.8,more={})=>std(color,rough,0,{emissive:color,emissiveIntensity:glow,...more});
  const P={cream:lit("#cdbfa6",.22),white:lit("#dcd8cf",.30),dark:lit("#2a2522",.10),clay:lit("#8d6449",.28),orange:lit("#c65a26",.30),oak:lit("#9b7348",.22),grey:lit("#8d8984",.16),bulb:new T.MeshBasicMaterial({color:"#ffeccd"}),strip:lit("#ffe2a8",.9),
    red:lit("#a32031",.12),rose:std("#8a1a28",.6),steel:std("#c9c9c6",.3,.7),black:std("#161616",.5),body:lit("#d9d3c8",.18),yellow:lit("#e8c81c",.30),
    floor:clad.tile(lit("#8c7f70",.10,.35),{color:"#8c7f70",grout:"#6b6054",size:[900,900],joint:3,vary:.06,gloss:.12,uv:true}),wood:clad.tile(lit("#a07a52",.14,.5),{color:"#a07a52",second:"#8a6644",share:.4,grout:"#5f4630",size:[1400,140],joint:2,bond:.4,vary:.12,gloss:.05,uv:true}),
    mirror:std("#141314",.12,.2),bronze:lit("#5a4635",.38),bronze2:lit("#93734a",.45)};
  const CLOTH=["#1f2328","#e6e1d8","#8a2f34","#2f4a63","#b89a6a","#6b6e70","#d8b7a6","#4e5a42","#c9ccd0","#3c2e28"].map(c=>lit(c,.10));
  // ---- parts. w: a wall, t along it from the left, d out from it.
  const room=(w,a,b,y1,d0,deep,{wall:W_=P.cream,floor=P.wood,ceil=P.white,y0=.07}={})=>{const q=d0-deep,A=w.at;a+=.03;b-=.03;
    w.pane(shops,W_,a,b,y0,y1,q);face(shops,W_,[A(a,y0,d0),A(a,y0,q),A(a,y1,q),A(a,y1,d0)]);face(shops,W_,[A(b,y0,q),A(b,y0,d0),A(b,y1,d0),A(b,y1,q)]);
    face(shops,floor,[A(a,y0,d0),A(b,y0,d0),A(b,y0,q),A(a,y0,q)],[[a,0],[b,0],[b,deep],[a,deep]]);face(shops,ceil,[A(a,y1,q),A(b,y1,q),A(b,y1,d0),A(a,y1,d0)]);
    for(let t=a+.5;t<b-.2;t+=.9)for(let d=d0-.5;d>q+.3;d-=1.3){const c=[t,d+rnd()*.2],r=.055;face(shops,P.bulb,[A(c[0]-r,y1-.012,c[1]-r),A(c[0]+r,y1-.012,c[1]-r),A(c[0]+r,y1-.012,c[1]+r),A(c[0]-r,y1-.012,c[1]+r)]);}};
  // rings of 8 points, one above the other: bodies and lamps. ring: [y, half width, half depth, shift along, shift out]
  const lump=(g,m,w,t,d,rings,n=8)=>{for(let j=0;j<rings.length-1;j++)for(let i=0;i<n;i++){const p=(r,k)=>{const a=k/n*6.2832;return w.at(t+(r[3]??0)+r[1]*Math.cos(a),r[0],d+(r[4]??0)+r[2]*Math.sin(a));},A=rings[j],B=rings[j+1];face(g,m,[p(A,i+1),p(A,i),p(B,i),p(B,i+1)]);}};
  const figure=(w,t,d,y,top,legs,skirt=false,s=1)=>{const h=v=>y+v*s;
    if(skirt)lump(shops,legs,w,t,d,[[h(.45),.21,.17],[h(1.02),.13,.10]]);for(const e of [-.075,.075])lump(shops,skirt?P.body:legs,w,t+e,d,[[h(.02),.045,.06],[h(.5),.055,.06],[h(.95),.085,.085]],6);
    lump(shops,top,w,t,d,[[h(.88),.15,.105],[h(1.08),.125,.09],[h(1.32),.17,.11],[h(1.45),.16,.085],[h(1.49),.055,.05]]);for(const e of [-1,1])lump(shops,top,w,t+e*.2,d,[[h(.86),.035,.04,e*.03,.05],[h(1.15),.042,.045,e*.02],[h(1.43),.05,.055,-e*.03]],6);
    lump(shops,P.body,w,t,d,[[h(1.48),.045,.05],[h(1.56),.055,.065],[h(1.66),.078,.095],[h(1.75),.06,.075],[h(1.79),.01,.01]]);};
  const rail=(w,a,b,y,d,set=CLOTH,long=.85)=>{w.bar(shops,P.black,a,b,y,y+.03,d-.015,d+.015);for(let t=a+.06;t<b-.08;){const g=.035+rnd()*.05,m=set[Math.floor(rnd()*set.length)],l=long*(.8+rnd()*.35);w.bar(shops,m,t,t+g,y-.05-l,y-.05,d-.2,d+.2);t+=g+.012+rnd()*.05;}};
  const shelf=(w,a,b,y0,y1,d,n,bags=true)=>{for(let i=0;i<=n;i++){const y=y0+(y1-y0)*i/n;w.bar(shops,P.oak,a,b,y-.02,y+.015,d,d+.36);if(i<n)for(let t=a+.1;t<b-.25;t+=.3+rnd()*.22){const s=.13+rnd()*.13,h=(y1-y0)/n*(.45+rnd()*.25),m=CLOTH[Math.floor(rnd()*CLOTH.length)];w.bar(shops,m,t,t+s,y+.015,y+h,d+.06,d+.24);if(bags)for(const e of [.2,.8])beam(shops,m,w.at(t+s*e,y+h,d+.15),w.at(t+s*.5,y+h*1.35,d+.15),.018,3);}}for(const t of [a,b])w.bar(shops,P.black,t-.02,t+.02,y0,y1,d,d+.36);};
  const glazed=(w,a,b,y0,y1,d,cuts=[],m=P.black)=>{w.pane(shops,M.glass,a,b,y0,y1,d);for(const t of [a,...cuts,b])w.bar(shops,m,t-.03,t+.03,y0,y1,d-.05,d+.05);w.bar(shops,m,a,b,y0-.02,y0+.05,d-.05,d+.06);w.bar(shops,m,a,b,y1-.05,y1+.03,d-.05,d+.05);};
  const handle=(w,t,y0,y1,d)=>w.bar(shops,P.steel,t-.018,t+.018,y0,y1,d+.04,d+.08);
  const F=front,H=2.85;

  // ---- Coach on the corner: a counter with hanging lamps behind the big window, bags on shelves, a dark doorway
  const pier=(w,m,a,b,y0=0,y1=H,d=-.02)=>{w.bar(shops,m,a,b,y0,y1,-1.05,d);};
  pier(F,M.black,V(-D),V(.45));pier(F,M.black,V(6.1),V(6.7));pier(F,M.black,V(8.7),V(9.3));pier(F,M.black,V(13.35),V(14.05));
  room(F,V(.45),V(6.1),H,-.12,2.1,{wall:P.clay,ceil:P.dark});glazed(F,V(.45),V(6.1),.18,H-.05,-.1,[V(3.3)]);
  F.bar(shops,P.oak,V(1),V(5.6),.04,1.02,-1.9,-1.35);F.bar(shops,P.white,V(.95),V(5.65),1.02,1.07,-1.95,-1.3);
  for(const u of [2.6,3.3,4])for(const m of [P.white])lump(shops,m,F,V(u),-1.2,[[1.75,.24,.24],[1.95,.2,.2],[2.06,.08,.08],[2.8,.008,.008]]);
  poster(shops,F,V(.8),V(3.2),1.75,2.65,-1.95,512,192,(c,w,h)=>{c.fillStyle="#3b2a20";c.fillRect(0,0,w,h);c.fillStyle="#e9d9bd";for(let x=0;x<2;x++)for(let i=0;i<5;i++)c.fillRect(24+x*w/2,28+i*30,w*(.26+.12*((i*7+x*3)%3)/3),7);},{emissive:"#ffffff",emissiveIntensity:.35});
  for(const [u,y] of [[4.6,1.55],[5.2,1.75],[4.9,2.05]])F.bar(shops,P.strip,V(u)-.22,V(u)+.22,y,y+.03,-1.9,-1.87);
  room(F,V(6.7),V(8.7),H,-.9,5,{wall:P.cream,floor:P.floor});glazed(F,V(6.7),V(8.7),.04,H-.25,-.9,[V(7.7)]);handle(F,V(7.6),.7,1.7,-.9);handle(F,V(7.8),.7,1.7,-.9);shelf(F,V(6.9),V(8.5),.5,2.3,-5.7,4);F.bar(shops,M.black,V(6.7),V(8.7),H-.25,H,-.95,-.05);
  room(F,V(9.3),V(11.9),H,-.12,1.5,{wall:P.white,floor:P.white});glazed(F,V(9.3),V(11.9),.18,H-.05,-.1);shelf(F,V(9.6),V(11.6),.35,2.5,-1.5,4);
  room(F,V(11.95),V(13.35),H,-.25,3.4,{wall:P.oak});glazed(F,V(11.95),V(13.35),.04,H-.05,-.25);figure(F,V(12.55),-1.4,.2,CLOTH[5],CLOTH[0]);rail(F,V(12.1),V(13.2),1.7,-3);
  line(signs,F,"COACH",V(4.55),V(5.75),2.5,2.68,-.04,"#f0cf9a",k.serif,700,.5);
  // Kimberley Road side: two tall lit panels in white frames
  const CK=u=>corner.L-(u+D);
  for(const [a,b,i] of [[1.2,2.5,0],[2.65,3.95,1]]){corner.bar(shops,P.white,CK(b),CK(a),.3,2.8,0,.10);
    poster(shops,corner,CK(b)+.07,CK(a)-.07,.37,2.73,.14,300,580,(c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,i?"#b9c6c2":"#c9cdc6");g.addColorStop(1,i?"#5d6b66":"#8f8a7c");c.fillStyle=g;c.fillRect(0,0,w,h);c.fillStyle=i?"#8d9a95":"#a7a897";c.fillRect(0,h*.55,w,h*.1);
      const x=w*(i?.52:.5),skin=i?"#b98f6d":"#8a6048";c.fillStyle=skin;c.beginPath();c.ellipse(x,h*.17,w*.075,h*.052,0,0,7);c.fill();c.fillStyle=i?"#1d1a1a":"#2b2019";c.beginPath();c.ellipse(x,h*.145,w*.085,h*.04,0,Math.PI,0);c.fill();c.fillStyle=i?"#1c1b1d":"#ece8de";c.beginPath();c.moveTo(x-w*.05,h*.22);c.lineTo(x+w*.05,h*.22);c.lineTo(x+w*.24,h*.27);c.lineTo(x+w*.27,h*.42);c.lineTo(x+w*.16,h*.43);c.lineTo(x+w*.15,h*.55);c.lineTo(x-w*.15,h*.55);c.lineTo(x-w*.16,h*.43);c.lineTo(x-w*.27,h*.42);c.lineTo(x-w*.24,h*.27);c.fill();c.fillStyle=skin;c.fillRect(x-w*.25,h*.42,w*.07,h*.14);c.fillRect(x+w*.18,h*.42,w*.07,h*.14);c.fillStyle=i?"#23262b":"#d9d3c4";c.beginPath();c.moveTo(x-w*.15,h*.54);c.lineTo(x+w*.15,h*.54);c.lineTo(x+w*.17,h*.95);c.lineTo(x+w*.03,h*.95);c.lineTo(x,h*.65);c.lineTo(x-w*.05,h*.95);c.lineTo(x-w*.19,h*.95);c.fill();c.fillStyle=i?"#7c4a2c":"#9a5a34";c.fillRect(x+w*.1,h*.44,w*.2,h*.08);},{emissive:"#ffffff",emissiveIntensity:.28});}

  // ---- Descente: dark piers, two display windows and an open doorway between them
  room(F,V(15.4),V(17.7),H,-.1,1.7,{wall:P.dark,floor:P.dark,ceil:P.dark});glazed(F,V(15.4),V(17.7),.3,H-.08,-.08);figure(F,V(16),-.9,.32,CLOTH[1],CLOTH[0]);figure(F,V(16.95),-.8,.32,CLOTH[0],CLOTH[1]);for(let i=0;i<14;i++){const a=i/14*6.2832,b=(i+1)/14*6.2832;beam(shops,P.steel,F.at(V(15.95)+.5*Math.cos(a),.85+.5*Math.sin(a),-.5),F.at(V(15.95)+.5*Math.cos(b),.85+.5*Math.sin(b),-.5),.03);}
  pier(F,M.black,V(14.95),V(15.4));pier(F,M.black,V(17.7),V(18.75));pier(F,M.black,V(21.6),V(22.75));pier(F,M.black,V(24.6),V(24.8));
  room(F,V(18.75),V(21.6),H,-.5,6,{wall:P.dark,ceil:P.dark,floor:P.floor});glazed(F,V(18.75),V(21.6),2.25,H-.05,-.5,[V(19.7),V(20.65)]);F.bar(shops,P.grey,V(18.9),V(19.75),.04,1.05,-1.9,-1.4);F.bar(shops,lit("#d0288c",.3),V(18.95),V(19.7),.3,1.0,-1.4,-1.39);rail(F,V(19),V(20.4),1.65,-3.2);rail(F,V(20.2),V(21.5),1.75,-5.4,CLOTH.slice(4));figure(F,V(20.1),-2.2,.04,CLOTH[2],CLOTH[0]);figure(F,V(20.95),-2.4,.04,lit("#d6a92a",.2),CLOTH[0]);poster(shops,F,V(19.4),V(20.6),1.7,2.4,-6.4,256,150,(c,w,h)=>{const g=c.createLinearGradient(0,0,w,h);g.addColorStop(0,"#2d7fb5");g.addColorStop(1,"#b9d8e4");c.fillStyle=g;c.fillRect(0,0,w,h);},{emissive:"#ffffff",emissiveIntensity:.6});
  line(signs,F,"DESCENTE",V(21.8),V(22.55),1.62,1.72,0,"#f3f1ea",sans,800,.6);
  room(F,V(22.75),V(24.6),H,-.1,1.7,{wall:P.dark,floor:P.dark,ceil:P.dark});glazed(F,V(22.75),V(24.6),.5,H-.08,-.08);figure(F,V(24.05),-.85,.52,CLOTH[1],CLOTH[1]);
  // paper bands curling up in the window
  for(let q=0;q<7;q++){const m=q%3?P.white:P.strip,pt=s=>[V(23.2)+(.12+.06*q)*Math.sin(s*5.2+q*.5)+s*.12*(q-3)*.35,.6+s*(1.35+.1*q)-.25*s*s*q*.3,-.7+.12*Math.cos(s*6+q)];for(let i=0;i<9;i++){const a=pt(i/9),b=pt((i+1)/9),h=.045;for(const f of [0,1]){const v=[F.at(a[0]-h,a[1],a[2]),F.at(b[0]-h,b[1],b[2]),F.at(b[0]+h,b[1],b[2]),F.at(a[0]+h,a[1],a[2])];face(shops,m,f?v:v.reverse());}}}

  // ---- G2000: warm wood rooms, steps up from the pavement, an orange window, a tall poster on the stone pier
  pier(F,M.stone,V(25.75),V(25.95));pier(F,M.stone,V(29.15),V(29.4));pier(F,M.stone,V(32.15),V(35.4));pier(F,M.stone,V(38.3),V(39.8));
  for(const [a,b,deep] of [[25.95,29.15,6.5],[35.4,38.3,5.2]]){room(F,V(a),V(b),H-.1,-.45,deep,{wall:P.oak,ceil:P.white,floor:P.wood,y0:.36});for(const [d,y] of [[-.05,.16],[-.32,.32]])F.bar(shops,M.stone,V(a),V(b),0,y,-1,d,false);
    F.bar(shops,M.black,V(a),V(b),2.22,H,-.55,-.06);word(signs,M.lit,F,"G2000",V((a+b)/2)-.62,V((a+b)/2)+.62,2.40,-.05,.03,.17,.02);
    F.bar(shops,P.strip,V(a)+.1,V(b)-.1,2.16,2.2,-.45-deep+.05,-.45-deep+.4);shelf(F,V(a)+.2,V(a)+1.2,.5,1.9,-.45-deep,4,false);rail(F,V(a)+1.35,V(b)-.15,1.95,-.45-deep+.35,CLOTH,.6);rail(F,V(a)+1.35,V(b)-.15,1.1,-.45-deep+.35,CLOTH,.55);rail(F,V(b)-1.1,V(b)-.2,1.75,-3.2);rail(F,V(a)+.15,V(a)+.9,1.7,-2.6,CLOTH.slice(1,9),.95);}
  figure(F,V(26.35),-1.0,.34,CLOTH[1],CLOTH[1],true);figure(F,V(26.95),-1.5,.34,CLOTH[5],CLOTH[9]);figure(F,V(35.85),-1.0,.34,CLOTH[4],CLOTH[0],true);figure(F,V(36.4),-1.5,.34,CLOTH[0],CLOTH[0]);figure(F,V(37.9),-1.1,.34,CLOTH[3],CLOTH[3]);
  F.bar(shops,P.black,V(28.1),V(28.65),.34,1.95,-1.0,-.94);F.pane(shops,lit("#3f7fb8",.6),V(28.15),V(28.6),.5,1.85,-.93);
  room(F,V(29.4),V(32.15),H-.1,-.1,1.5,{wall:P.orange,floor:P.orange,ceil:P.dark});glazed(F,V(29.4),V(32.15),.25,H-.12,-.08);figure(F,V(30.2),-.8,.28,CLOTH[5],CLOTH[1],true);figure(F,V(31.4),-.7,.28,CLOTH[3],CLOTH[3]);
  for(let i=0;i<9;i++){const t=V(29.7)+rnd()*2.2,y=.6+rnd()*1.7,r=.12+rnd()*.14;lump(shops,i%3?CLOTH[7]:P.cream,F,t,-1.5,[[y-r,.01,.02],[y-r*.5,r*.45,.03,r*.1],[y,r*.55,.04],[y+r*.6,r*.3,.03,-r*.12],[y+r,.01,.02,-r*.3]],6);}
  poster(shops,F,V(33.35),V(34.75),.75,2.45,.03,300,364,(c,w,h)=>{c.fillStyle="#223a4a";c.fillRect(0,0,w,h);c.strokeStyle="#dfe7ea";c.lineWidth=9;for(let i=-6;i<12;i++){c.beginPath();c.moveTo(i*34,0);c.lineTo(i*34+h,h);c.moveTo(i*34+h,0);c.lineTo(i*34,h);c.stroke();}for(const [x,s,m,q] of [[.34,"#58b3c4","#c79a78",1],[.68,"#1d2a3b","#d2a784",0]]){c.fillStyle=m;c.beginPath();c.ellipse(w*x,h*(.2+.06*(1-q)),w*.08,h*.085,0,0,7);c.fill();c.fillStyle=q?"#5a3a26":"#1b1613";c.beginPath();c.ellipse(w*x,h*(.165+.06*(1-q)),w*.095,h*.07,0,Math.PI,0);c.fill();c.fillStyle=s;c.beginPath();c.moveTo(w*(x-.06),h*.3);c.lineTo(w*(x+.06),h*.3);c.lineTo(w*(x+.2),h*.42);c.lineTo(w*(x+.17),h);c.lineTo(w*(x-.17),h);c.lineTo(w*(x-.2),h*.42);c.fill();}});

  // ---- the way into Mira Place 2 from Nathan Road: a grille over a steel door, an orange and a yellow portal
  const portal=(a,b,m,deep,y1=2.52)=>{F.bar(shops,m,V(a),V(a)+.32,0,y1,-1.2,.02);F.bar(shops,m,V(b)-.32,V(b),0,y1,-1.2,.02);F.bar(shops,m,V(a),V(b),y1-.26,y1,-1.2,.02);room(F,V(a)+.28,V(b)-.28,y1-.24,-1.17,deep,{wall:P.dark,ceil:P.dark,floor:P.floor});};
  F.pane(shops,P.white,V(40.75),V(42.75),0,2.6,-.3);F.pane(shops,M.gfin,V(40.85),V(42.6),1.72,2.52,-.27);F.bar(shops,P.black,V(41.0),V(42.4),0,1.2,-.3,-.26);
  for(const [a,b,i] of [[40.9,41.75,0],[41.8,42.6,1]])poster(shops,F,V(a),V(b),1.27,1.67,-.24,220,104,(c,w,h)=>{c.fillStyle=i?"#e9e2d2":"#2fb3a6";c.fillRect(0,0,w,h);if(i){for(const [x,y,r,q] of [[60,60,30,"#c4502c"],[120,48,26,"#e0b13c"],[165,64,28,"#6a8f3c"]]){c.fillStyle=q;c.beginPath();c.arc(x,y,r,0,7);c.fill();}}else{c.strokeStyle="#fff";c.lineWidth=9;for(let y=-20;y<h+30;y+=26){c.beginPath();for(let x=0;x<=w;x+=18)c.lineTo(x,y+(x/18%2?14:0));c.stroke();}}},{emissive:"#ffffff",emissiveIntensity:.45});
  F.bar(shops,P.white,V(42.75),V(43.65),0,2.6,-.6,.0);portal(43.65,47.25,M.orange,7);F.bar(shops,P.white,V(47.25),V(48.15),0,2.6,-.6,.0);portal(48.15,51.4,M.yellow,6);F.bar(shops,P.white,V(51.4),W_end(),0,2.6,-.6,-.02);F.pane(shops,M.gfin,V(51.5),V(53.3),1.7,2.5,.0);
  function W_end(){return V(54.8);}
  F.bar(shops,P.black,V(44.2),V(45.3),1.35,2.15,-1.1,-1.0);for(const [y,m] of [[1.5,P.strip],[1.8,P.white]])F.pane(shops,m,V(44.35),V(45.1),y,y+.05,-.99);
  shelf(F,V(45.4),V(46.8),.2,2.1,-8.1,5,false);for(let i=0;i<6;i++)F.bar(shops,CLOTH[i],V(44.1),V(44.9),.25+i*.3,.45+i*.3,-6,-5.6);
  line(signs,F,"DON DON",V(49.75),V(50.85),1.98,2.13,-1.15,"#ffd21c",sans,900,.7);line(signs,F,"DONKI",V(49.75),V(50.85),1.72,1.93,-1.15,"#ffd21c",sans,900,.7);
  F.bar(shops,P.black,V(48.6),V(50.95),1.66,2.2,-1.35,-1.17);F.bar(shops,M.yellow,V(49.2),V(50.4),.05,1.35,-3.2,-3.0);shelf(F,V(48.6),V(50.9),.2,2,-7.1,5,false);
  F.bar(shops,M.yellow,V(51.6),V(52.1),1.35,2.1,.0,.45);

  // ---- Kimberley Road. t runs from left to right, u from the corner; the shop line stands 0.95 m back.
  const G=-.95,k0=(m,a,b,y0,y1,d0,d1)=>KR.bar(shops,m,ku(b),ku(a),y0,y1,d0,d1);
  // under the steel drum: a hoarding with a large picture, pictures of our own
  k0(P.black,6.5,13.95,0,3.36,-1.3,G);k0(P.steel,6.6,13.9,.25,.3,G,G+.05);
  poster(shops,KR,ku(13.85),ku(6.6),.32,3.05,G+.03,1024,386,(c,w,h)=>{const r=hk.rng(7);const g=c.createLinearGradient(0,0,w,0);g.addColorStop(0,"#5a2a2b");g.addColorStop(.35,"#7a7f8e");g.addColorStop(.62,"#8d92a0");g.addColorStop(1,"#6b3a1c");c.fillStyle=g;c.fillRect(0,0,w,h);
    for(let i=0;i<150;i++){const x=r()<.5?r()*w*.3:w*(.68+r()*.32),y=h*(.25+r()*.75),q=10+r()*26;c.fillStyle=["#c4562c","#e3a53c","#8d3a2a","#5f7a35","#d8c39a","#3c1f1a"][Math.floor(r()*6)];c.globalAlpha=.22+.3*r();c.beginPath();c.ellipse(x,y,q,q*.6,r()*3,0,7);c.fill();}c.globalAlpha=1;
    for(const [x,y,q,m] of [[.42,.38,.10,"#c98a4a"],[.56,.55,.12,"#8f3f2a"],[.45,.78,.08,"#7f8f45"]]){c.fillStyle="#e9e5dc";c.beginPath();c.ellipse(w*x,h*y,w*q*.62,h*q*1.15,0,0,7);c.fill();c.fillStyle=m;for(let i=0;i<14;i++){const a=r()*6.28,l=r()*.7;c.globalAlpha=.75;c.beginPath();c.ellipse(w*(x+q*.42*l*Math.cos(a)),h*(y+q*.8*l*Math.sin(a)),w*q*.13,h*q*.2,a,0,7);c.fill();}c.globalAlpha=1;}},{emissive:"#ffffff",emissiveIntensity:.15});
  // black tenant panel, a louvre over a dark door, a round sign seen from the side
  k0(M.black,13.95,15.2,0,3.36,-1.3,G+.04);for(let i=0;i<9;i++)KR.pane(shops,P.white,ku(14.75),ku(14.75)+.18+.12*((i*5)%3),2.85-i*.27,2.89-i*.27,G+.05);
  k0(P.dark,15.2,17.1,0,2.3,-2.2,-1.6);k0(P.red,17.13,17.2,0,3.3,-2.3,-1.25);KR.pane(shops,M.grille,ku(17.1),ku(15.2),2.3,3.36,G);k0(M.black,15.2,15.35,0,2.3,-2,G);
  // the red shop
  k0(P.red,17.1,20.3,0,3.36,-1.3,G);for(let i=0;i<24;i++){const t=ku(20.1)+(i%8)*.37+(Math.floor(i/8)%2)*.18,y=1.1+Math.floor(i/8)*.62;lump(shops,P.rose,KR,t,G,[[y-.09,.02,.004],[y,.09,.012],[y+.08,.05,.006]],7);}
  k0(P.red,20.3,20.75,0,3.36,-1.3,G);k0(P.red,22.95,23.3,0,3.36,-1.3,G);k0(P.red,20.75,22.95,2.45,3.36,-1.3,G+.02);room(KR,ku(22.95),ku(20.75),2.45,G-.15,4.5,{wall:P.white,floor:P.floor});glazed(KR,ku(22.95),ku(20.75),.06,2.43,G-.12,[ku(21.8)]);handle(KR,ku(21.7),.8,1.6,G-.12);
  KR.bar(shops,P.red,ku(22.7),ku(21),.05,1.0,-3.2,-2.6);for(const u of [21.3,21.9,22.5])lump(shops,P.oak,KR,ku(u),-2.8,[[1.75,.2,.2],[1.9,.16,.16],[2.0,.02,.02],[2.44,.006,.006]]);
  {const at0=ku(22.75);line(signs,KR,"mille mele",at0,at0+1.35,2.75,3.0,G+.05,"#fdf6f2",k.serif,700,.7);line(signs,KR,"Tokyo",at0+1.5,at0+1.85,2.78,2.9,G+.05,"#fdf6f2",sans,600,.6);}
  for(const s of [1,-1]){const c=[ku(17.25),2.95,G+.42],n=20;for(let i=0;i<n;i++){const p=(j,r)=>[K.at(17.25+s*.05,c[1]+r*Math.sin(j/n*6.2832),c[2]+r*Math.cos(j/n*6.2832))][0];for(const [r0,r1,m] of [[0,.24,P.white],[.24,.3,CLOTH[7]]]){const q=[p(i,r0),p(i,r1),p(i+1,r1),p(i+1,r0)];face(shops,m,s>0?q:q.reverse());}}}
  k0(M.steel,23.3,23.56,0,3.36,-2.9,G);
  // east of the entrance: the lift lobby's glass, a lit directory, the black fascia of miraplace 2 and the shop under it
  room(KR,ku(33),ku(31.55),3.36,G-.1,5,{wall:P.dark,ceil:P.dark,floor:P.floor});glazed(KR,ku(33),ku(31.55),.05,3.3,G-.05,[ku(32.3)],P.steel);for(const t of [32.2,32.4])handle(KR,ku(t),.8,1.7,G-.05);
  k0(M.black,33,34.5,0,3.36,-1.4,G);k0(P.white,33.15,34.3,1.0,3.05,G,G+.08);poster(shops,KR,ku(34.28),ku(33.17),1.02,3.03,G+.12,280,500,(c,w,h)=>{c.fillStyle="#f1f4f2";c.fillRect(0,0,w,h);const r=hk.rng(5);for(let y=44;y<h-20;y+=46)for(let x=40;x<w-40;x+=64){c.fillStyle=["#a9b2b0","#c98f9d","#8fa7a3","#b9b39c"][Math.floor(r()*4)];c.fillRect(x,y,14+r()*34,8);}c.fillStyle="#b45a86";c.fillRect(20,16,90,10);},{emissive:"#ffffff",emissiveIntensity:.55});
  k0(M.black,34.5,47,2.55,3.36,-1.5,G);k0(M.black,34.5,35.4,0,2.55,-1.5,G);line(signs,KR,"DON DON",ku(35.3),ku(34.7),1.78,1.92,G+.02,"#ffd21c",sans,900,.6);line(signs,KR,"DONKI",ku(35.3),ku(34.7),1.52,1.74,G+.02,"#ffd21c",sans,900,.6);
  room(KR,ku(41.6),ku(35.4),2.55,G-.1,4.2,{wall:P.oak,ceil:P.oak,floor:P.floor});glazed(KR,ku(41.6),ku(35.4),.45,2.52,G-.05,[ku(39.3),ku(37.4)]);k0(P.grey,35.4,41.6,0,.45,-1.2,G);
  KR.bar(shops,M.yellow,ku(40.9),ku(37.2),.5,1.9,-4.9,-4.7);line(signs,KR,"DON DON DONKI",ku(41.2),ku(38.5),.95,1.35,-4.66,"#ffffff",sans,900,.5);for(let i=0;i<22;i++)KR.bar(shops,i%2?P.white:CLOTH[3],ku(41.5)+i*.28,ku(41.5)+(i+1)*.28,2.0,2.35,-3.2,-3.1);
  KR.bar(shops,M.yellow,ku(41.5),ku(35.5),.78,.84,G-.02,G-.01);for(let i=0;i<4;i++)poster(shops,KR,ku(38.1)+i*.62,ku(38.1)+i*.62+.5,1.45,2.25,G-.12,120,190,(c,w,h)=>{const r=hk.rng(40+i);c.fillStyle=["#f4d94a","#e8efe9","#ef8f3a","#f2c9d4"][i];c.fillRect(0,0,w,h);for(let j=0;j<9;j++){c.fillStyle=["#c8372d","#2f6f8f","#fff","#3a3a3a"][Math.floor(r()*4)];c.fillRect(10+r()*50,12+j*19,20+r()*40,8);}});
  // the open side of the shop, then a dark way in and shutters: only partly seen in the photographs
  room(KR,ku(47),ku(41.9),2.55,G-.1,5.5,{wall:P.dark,ceil:P.oak,floor:P.floor});k0(M.black,41.6,41.9,0,2.55,-1.5,G);KR.bar(shops,M.yellow,ku(46.4),ku(43),.9,2.1,-6.5,-6.3);KR.bar(shops,P.black,ku(45.8),ku(44.4),.04,1.05,-3.4,-3.3);
  k0(M.black,47,51.5,0,3.36,-1.4,G);KR.pane(shops,M.grille,ku(56.9),ku(51.5),0,2.7,G-.1);k0(M.black,51.5,56.9,2.7,3.36,-1.4,G);k0(P.grey,56.9,UE+1,0,3.5,-1.4,-.2);

  // ---- lamps under the canopies and the band
  for(let u=11;u<UE;u+=2.1)if(u<23||u>32){const q=[[u+.06,-.35],[u-.06,-.35],[u-.06,-.23],[u+.06,-.23]].map(([a,d])=>K.at(a,3.355,d));face(shops,P.bulb,q);}

  // ---- the lobby: a black screen wall beside the doors, then the hall with its lit desk (2020-07, 2020-11)
  const A=(u,y,d)=>K.at(u,y,d),inn=(m,a,b,y0,y1,d)=>K.pane(hall,m,a,b,y0,y1,d),marble=P.floor,FAR=-17;
  face(hall,marble,[A(37,.05,-2.9),A(17,.05,-2.9),A(17,.05,FAR),A(37,.05,FAR)],[[0,0],[20,0],[20,14],[0,14]]);
  for(const [u,s] of [[23.65,1],[31.45,-1]]){const q=[A(u,0,-2.9),A(u,0,-6.4),A(u,5.96,-6.4),A(u,5.96,-2.9)];face(hall,M.dark,s>0?q.reverse():q);}
  inn(M.dark,23.65,31.45,4.1,5.96,-6.4);face(hall,P.mirror,[A(31.5,5.95,-6.4),A(23.6,5.95,-6.4),A(23.6,5.95,-.2),A(31.5,5.95,-.2)]);
  K.bar(hall,M.black,23.65,27.6,0,5.95,-4.7,-4.4);
  const mosaic=over(lit("#b58f45",.35,.5),"chequer",`vec2 q=vUv/.085,f=abs(fract(q)-.5);float c=mod(floor(q.x)+floor(q.y),2.),px=max(fwidth(q.x),fwidth(q.y));outgoingLight*=mix(mix(.10,1.35,c)*(1.-.5*step(.44,max(f.x,f.y))),.7,smoothstep(.5,1.2,px));`);
  inn(mosaic,23.9,25.7,3.75,5.35,-4.35);inn(mosaic,25.7,26.4,3.75,4.3,-4.35);inn(mosaic,24,26.4,2.7,3.4,-4.35);
  poster(hall,KR,ku(25.55),ku(24.1),1.35,2.6,-4.35,256,220,(c,w,h)=>{const g=c.createLinearGradient(0,0,w,h);g.addColorStop(0,"#2b3040");g.addColorStop(1,"#131419");c.fillStyle=g;c.fillRect(0,0,w,h);},{emissive:"#ffffff",emissiveIntensity:.5});word(signs,M.lit,KR,"the mira",ku(25.35),ku(24.5),1.95,-4.33,.01,.1);
  // the hall
  face(hall,P.mirror,[A(37,4.1,FAR),A(17,4.1,FAR),A(17,4.1,-6.4),A(37,4.1,-6.4)]);inn(P.bronze,17,37,0,4.1,FAR);
  for(let u=17.3;u<37;u+=.42)K.bar(hall,u%1.26<.42?P.steel:P.bronze2,u,u+.2,.9,3.4,FAR,FAR+.12);
  for(const [u,s] of [[17,1],[37,-1]]){const q=[A(u,0,-6.4),A(u,0,FAR),A(u,4.1,FAR),A(u,4.1,-6.4)];face(hall,P.bronze,s>0?q.reverse():q);}
  for(const [a,b] of [[17,23.65],[31.45,37]]){const q=[A(a,0,-6.41),A(b,0,-6.41),A(b,4.1,-6.41),A(a,4.1,-6.41)];face(hall,P.bronze,q);}
  K.bar(hall,lit("#fff1d8",.75),27.4,34.6,.05,1.05,-15.2,-14.6);K.bar(hall,P.steel,27.3,34.7,1.05,1.12,-15.3,-14.4);K.bar(hall,lit("#fff1d8",.55),29.4,30.5,.05,3.1,-11.6,-10.6);K.bar(hall,P.black,29.3,30.6,3.1,4.1,-11.7,-10.5);
  const lamp=lit("#f4e6c4",.9);for(const [u,d] of [[28.4,-8.6],[32,-12],[25.6,-12.6]]){lump(hall,P.black,KR,ku(u),d,[[3.3,.75,.75],[4.08,.75,.75]],14);lump(hall,lamp,KR,ku(u),d,[[3.12,.55,.55],[3.32,.68,.68]],14);}
  for(const [u,d,m] of [[27.2,-9.5,CLOTH[9]],[25.4,-9.2,CLOTH[7]],[26.4,-11,CLOTH[2]]])K.bar(hall,m,u-.55,u+.55,.05,.48,d-.35,d+.35);
  // doors: polished edges and long upright handles; the lit stand outside
  for(const u of [29.85,28.77,27.6,26.5,25.44])KR.bar(hall,P.steel,ku(u)-.02,ku(u)+.02,.05,3.42,-2.93,-2.87);for(const u of [28.9,27.72,27.46,26.35])KR.bar(hall,P.steel,ku(u)-.02,ku(u)+.02,.55,2.5,-2.84,-2.79);
  K.bar(hall,M.black,23.95,24.75,.03,1.35,-2.3,-2.2);word(signs,M.lit,KR,"the mira",ku(24.65),ku(24.05),.98,-2.2,.01,.1);
  K.bar(hall,P.black,30.1,30.65,.6,1.9,-3.5,-3.45);inn(lit("#dfeae6",.6),30.14,30.61,.9,1.86,-3.44);
  for(const u of [30.3,28.4,26.4,24.6]){const q=[[u+.07,-1.9],[u-.07,-1.9],[u-.07,-1.76],[u+.07,-1.76]].map(([a,d])=>A(a,5.94,d));face(hall,P.bulb,q);}

  // ---- climbing plants on the terrace screen (2022-08): leaves in loose clumps, thicker towards the top
  {const green=["#5d7a3a","#7c9348","#46602f"].map(c=>std(c,.9,0,{side:T.DoubleSide}));for(let i=0;i<13;i++){const u=17.5+i*3.1+rnd()*1.6,wide=.5+rnd()*.9;for(let j=0;j<70;j++){const x=u+(rnd()+rnd()-1)*wide,y=14.8+Math.pow(rnd(),.7)*1.6,d=.08+rnd()*.28,s=.05+rnd()*.07,a=rnd()*6.28;face(podium,green[j%3],[A(x,y,d),A(x+s*Math.cos(a),y+s*Math.sin(a),d+.05),A(x+s*1.3*Math.cos(a+.8),y+s*1.3*Math.sin(a+.8),d),A(x+s*Math.cos(a+1.6),y+s*Math.sin(a+1.6),d-.03)]);}}}

  // ---- stains, then rooms; at night the lamps, the signs and a warm wash on the fins
  root.userData.beforeFinish=()=>{
    const aged=window.HK_PROPS.weather({hk});
    aged(M.band,"paint",{runs:.55,foot:0,broad:.16,patch:.10});aged(M.white,"paint",{runs:.35,foot:0,broad:.10});aged(M.strip,"paint",{runs:.30,foot:0,broad:.16});aged(M.tile,"paint",{runs:.22,foot:0,broad:.22});aged(M.sign,"paint",{runs:.45,foot:0,broad:.16});aged(M.deck,"plaster",{runs:0,foot:0,broad:.04,patch:0});aged(M.plain,"plaster",{runs:.4,foot:.1,broad:.1});
    aged.finish(root);rooms.finish(root);
    const glowing=[[M.fin,"#e8c690",.20],[M.finLow,"#e8b878",.30],[M.amber,"#d59a3c",.7],[M.lit,"#fff6e6",1.4],[M.letter,"#ffffff",.9],[M.grey,"#ffe9c8",.5],[P.strip,"#ffe2a8",1.4],...["cream","white","clay","orange","oak","body","red","bronze","bronze2","floor","wood"].map(n=>[P[n],P[n].emissive.clone(),P[n].emissiveIntensity*3]),...CLOTH.map(m=>[m,m.emissive.clone(),.35])].map(([m,c,i])=>[m,new T.Color(c),i,m.emissive.clone(),m.emissiveIntensity]);
    root.userData.setPreviewView=view=>{const dark=view==="night";hk.strength.value=dark?.12:1;rooms.night.value=dark?1:0;for(const [m,c,i,c0,i0] of glowing){m.emissive.copy(dark?c:c0);m.emissiveIntensity=dark?i:i0;}};
  };
};
