// The Mira, near: the swaying fins one by one, the shops with rooms behind their glass, the lobby, plants and stains.
// Goods and pictures in the windows are our own; the words are those photographed in July and August 2022.
window.TheMiraClose=k=>{
  const {T,hk,root,W,M,std,over,clad,rooms,face,beam,wall,K,KR,ku,front,corner,V,D,podium,shops,hall,signs,tower,FIN,UE,sway,word,line,poster,clearText,sans,sky}=k,rnd=hk.rng(118);
  // Each fin is a plate 34 mm thick, cut in waves along its outer edge; the sawn edge is lighter than the painted sides.
  for(const [a,b,y0,y1,low] of FIN){const n=Math.round((b-a)/.2),ny=low?12:40,h=.017,m=low?(a<20?M.finMid:M.finLow):M.fin,E=low?(a<20?M.edge:M.edgeLow):M.edge;
    for(let i=0;i<=n;i++){const u=a+(b-a)*i/n;for(let j=0;j<ny;j++){const p=y0+(y1-y0)*j/ny,q=y0+(y1-y0)*(j+1)/ny,d0=sway(u,p,low),d1=sway(u,q,low);
      face(podium,E,[K.at(u+h,p,d0),K.at(u-h,p,d0),K.at(u-h,q,d1),K.at(u+h,q,d1)]);
      face(podium,m,[K.at(u-h,p,d0),K.at(u-h,p,0),K.at(u-h,q,0),K.at(u-h,q,d1)],[[d0,p],[0,p],[0,q],[d1,q]]);face(podium,m,[K.at(u+h,p,0),K.at(u+h,p,d0),K.at(u+h,q,d1),K.at(u+h,q,0)],[[0,p],[d0,p],[d1,q],[0,q]]);}}}

  // ---- materials of the rooms
  const lit=(color,glow=.4,rough=.8,more={})=>std(color,rough,0,{emissive:color,emissiveIntensity:glow,...more});
  const P={cream:lit("#d3c19f",.42),white:lit("#dfd8c9",.46),dark:lit("#2a2522",.10),clay:lit("#94694b",.42),orange:lit("#c65a26",.30),oak:lit("#a67a4b",.40),grey:lit("#8d8984",.16),bulb:new T.MeshBasicMaterial({color:"#ffeccd"}),strip:lit("#ffe2a8",.9),
    red:lit("#a32031",.12),rose:std("#8a1a28",.6),steel:std("#c9c9c6",.3,.7),black:std("#161616",.5),body:lit("#d9d3c8",.18),yellow:lit("#f0cf1c",.55),
    floor:clad.tile(lit("#8c7f70",.10,.35),{color:"#8c7f70",grout:"#6b6054",size:[900,900],joint:3,vary:.06,gloss:.12,uv:true}),wood:clad.tile(lit("#a07a52",.14,.5),{color:"#a07a52",second:"#8a6644",share:.4,grout:"#5f4630",size:[1400,140],joint:2,bond:.4,vary:.12,gloss:.05,uv:true}),
    mirror:std("#141314",.12,.2),bronze:lit("#5a4635",.38),bronze2:lit("#93734a",.45)};
  const CLOTH=["#1f2328","#e6e1d8","#8a2f34","#2f4a63","#b89a6a","#6b6e70","#d8b7a6","#4e5a42","#c9ccd0","#3c2e28"].map(c=>lit(c,.18));
  // ---- parts. w: a wall, t along it from the left, d out from it.
  const room=(w,a,b,y1,d0,deep,{wall:W_=P.cream,floor=P.wood,ceil=P.white,y0=.07}={})=>{const q=d0-deep,A=w.at;a+=.03;b-=.03;
    w.pane(shops,W_,a,b,y0,y1,q);face(shops,W_,[A(a,y0,d0),A(a,y0,q),A(a,y1,q),A(a,y1,d0)]);face(shops,W_,[A(b,y0,q),A(b,y0,d0),A(b,y1,d0),A(b,y1,q)]);
    face(shops,floor,[A(a,y0,d0),A(b,y0,d0),A(b,y0,q),A(a,y0,q)],[[a,0],[b,0],[b,deep],[a,deep]]);face(shops,ceil,[A(a,y1,q),A(b,y1,q),A(b,y1,d0),A(a,y1,d0)]);
    for(let t=a+.5;t<b-.2;t+=.9)for(let d=d0-.5;d>q+.3;d-=1.3){const c=[t,d+rnd()*.2],r=.055;face(shops,P.bulb,[A(c[0]-r,y1-.012,c[1]-r),A(c[0]+r,y1-.012,c[1]-r),A(c[0]+r,y1-.012,c[1]+r),A(c[0]-r,y1-.012,c[1]+r)]);}};
  // rings of 8 points, one above the other: bodies and lamps. ring: [y, half width, half depth, shift along, shift out]
  const lump=(g,m,w,t,d,rings,n=8)=>{for(let j=0;j<rings.length-1;j++)for(let i=0;i<n;i++){const p=(r,k)=>{const a=k/n*6.2832;return w.at(t+(r[3]??0)+r[1]*Math.cos(a),r[0],d+(r[4]??0)+r[2]*Math.sin(a));},A=rings[j],B=rings[j+1];face(g,m,[p(A,i+1),p(A,i),p(B,i),p(B,i+1)]);}};
  const figure=(w,t,d,y,top,legs,skirt=false,s=1)=>{const h=v=>y+v*s;
    if(skirt)lump(shops,legs,w,t,d,[[h(.45),.21,.17],[h(1.02),.13,.10]]);for(const e of [-.075,.075])lump(shops,skirt?P.body:legs,w,t+e,d,[[h(.02),.045,.06,Math.round(t*7)%3?e*.7:0,e>0&&Math.round(t*7)%3===1?.12:0],[h(.5),.055,.06],[h(.95),.085,.085]],6);
    lump(shops,top,w,t,d,[[h(.88),.15,.105],[h(1.08),.125,.09],[h(1.32),.17,.11],[h(1.45),.16,.085],[h(1.49),.055,.05]]);const pose=Math.round(t*7)%3;for(const e of [-1,1]){const bent=pose===1&&e>0,wide=pose===2?.09:.03;lump(shops,top,w,t+e*.2,d,bent?[[h(1.13),.042,.045,e*.07],[h(1.43),.05,.055,-e*.03]]:[[h(.86),.035,.04,e*wide,.05],[h(1.15),.042,.045,e*(wide*.6)],[h(1.43),.05,.055,-e*.03]],6);if(bent)beam(shops,top,w.at(t+e*.27,h(1.13),d),w.at(t+e*.12,h(1.06),d+.22),.075,6);} // arms hang, stand off, or one hand on the hip
    lump(shops,P.body,w,t,d,[[h(1.48),.045,.05],[h(1.56),.055,.065],[h(1.66),.078,.095],[h(1.75),.06,.075],[h(1.79),.01,.01]]);};
  const rail=(w,a,b,y,d,set=CLOTH,long=.85)=>{w.bar(shops,P.black,a,b,y,y+.03,d-.015,d+.015);for(let t=a+.06;t<b-.08;){const g=.035+rnd()*.05,m=set[Math.floor(rnd()*set.length)],l=long*(.8+rnd()*.35);w.bar(shops,m,t,t+g,y-.05-l,y-.05,d-.2,d+.2);t+=g+.012+rnd()*.05;}};
  const shelf=(w,a,b,y0,y1,d,n,bags=true)=>{for(let i=0;i<=n;i++){const y=y0+(y1-y0)*i/n;w.bar(shops,P.oak,a,b,y-.02,y+.015,d,d+.36);if(i<n)for(let t=a+.1;t<b-.25;t+=.3+rnd()*.22){const s=.13+rnd()*.13,h=(y1-y0)/n*(.45+rnd()*.25),m=CLOTH[Math.floor(rnd()*CLOTH.length)];w.bar(shops,m,t,t+s,y+.015,y+h,d+.06,d+.24);if(bags)for(const e of [.2,.8])beam(shops,m,w.at(t+s*e,y+h,d+.15),w.at(t+s*.5,y+h*1.35,d+.15),.018,3);}}for(const t of [a,b])w.bar(shops,P.black,t-.02,t+.02,y0,y1,d,d+.36);};
  const glazed=(w,a,b,y0,y1,d,cuts=[],m=P.black)=>{w.pane(shops,M.glass,a,b,y0,y1,d);for(const t of [a,...cuts,b])w.bar(shops,m,t-.03,t+.03,y0,y1,d-.05,d+.05);w.bar(shops,m,a,b,y0-.02,y0+.05,d-.05,d+.06);w.bar(shops,m,a,b,y1-.05,y1+.03,d-.05,d+.05);};
  const handle=(w,t,y0,y1,d)=>w.bar(shops,P.steel,t-.018,t+.018,y0,y1,d+.04,d+.08);
  const slatted=(w,a,b,y,d0,d1)=>{for(let t=a+.08;t<b;t+=.17)w.bar(shops,P.oak,t-.035,t+.035,y-.11,y,d0,d1);};
  const awning=(w,a,b,y0,y1,d,c1,c2)=>{const n=Math.round((b-a)/.13);for(let i=0;i<n;i++){const p=a+(b-a)*i/n,q=a+(b-a)*(i+1)/n;face(shops,i%2?c1:c2,[w.at(p,y0,d+.35),w.at(q,y0,d+.35),w.at(q,y1,d),w.at(p,y1,d)]);}};
  const sheetOf=(seed,ground,inks)=>(c,w,h)=>{const r=hk.rng(seed);c.fillStyle=ground;c.fillRect(0,0,w,h);c.fillStyle=inks[0];c.fillRect(w*.06,h*.04,w*.88,h*.14);for(let j=0;j<6;j++){const x=w*(.08+.44*(j%2)),y=h*(.24+.24*Math.floor(j/2));c.fillStyle=inks[1+j%(inks.length-1)];c.beginPath();c.ellipse(x+w*.2,y+h*.08,w*(.10+.06*r()),h*(.05+.03*r()),0,0,7);c.fill();c.fillStyle="#3b3634";c.fillRect(x+w*.04,y+h*.17,w*(.2+.12*r()),h*.018);}};
  const F=front,H=2.85;

  // ---- Coach on the corner: a counter with hanging lamps behind the big window, bags on shelves, a dark doorway
  const pier=(w,m,a,b,y0=0,y1=H,d=-.02)=>{w.bar(shops,m,a,b,y0,y1,-1.05,d);};
  pier(F,M.black,V(-D),V(.45));pier(F,M.black,V(6.1),V(6.7));pier(F,M.black,V(8.7),V(9.3));pier(F,M.black,V(13.35),V(14.05));
  room(F,V(.45),V(6.1),H,-.12,2.1,{wall:P.clay,ceil:P.dark});glazed(F,V(.45),V(6.1),.18,H-.05,-.1,[V(3.3)]);
  shelf(F,V(3.5),V(5.6),1.1,2.5,-2.15,3);for(const [u,a,b] of [[1.3,1,0],[2.3,4,1],[5.0,2,3]])figure(F,V(u),-.75,.22,CLOTH[a],CLOTH[b],u===2.3,.92);F.bar(shops,P.oak,V(1),V(5.6),.04,1.02,-1.9,-1.35);F.bar(shops,P.white,V(.95),V(5.65),1.02,1.07,-1.95,-1.3);
  for(const u of [2.6,3.3,4])for(const m of [P.white])lump(shops,m,F,V(u),-1.2,[[1.75,.24,.24],[1.95,.2,.2],[2.06,.08,.08],[2.8,.008,.008]]);
  poster(shops,F,V(.8),V(3.2),1.75,2.65,-1.95,512,192,(c,w,h)=>{c.fillStyle="#3b2a20";c.fillRect(0,0,w,h);c.fillStyle="#e9d9bd";for(let x=0;x<2;x++)for(let i=0;i<5;i++)c.fillRect(24+x*w/2,28+i*30,w*(.26+.12*((i*7+x*3)%3)/3),7);},{emissive:"#ffffff",emissiveIntensity:.35});
  for(const [u,y] of [[4.6,1.55],[5.2,1.75],[4.9,2.05]])F.bar(shops,P.strip,V(u)-.22,V(u)+.22,y,y+.03,-1.9,-1.87);
  room(F,V(6.7),V(8.7),H,-.9,5,{wall:P.cream,floor:P.floor});glazed(F,V(6.7),V(8.7),.04,H-.25,-.9,[V(7.7)]);handle(F,V(7.6),.7,1.7,-.9);handle(F,V(7.8),.7,1.7,-.9);shelf(F,V(6.9),V(8.5),.5,2.3,-5.7,4);F.bar(shops,M.black,V(6.7),V(8.7),H-.25,H,-.95,-.05);
  room(F,V(9.3),V(11.9),H,-.12,1.5,{wall:P.white,floor:P.white});glazed(F,V(9.3),V(11.9),.18,H-.05,-.1);shelf(F,V(9.6),V(11.6),.35,2.5,-1.5,4);
  room(F,V(11.95),V(13.35),H,-.25,3.4,{wall:P.oak});glazed(F,V(11.95),V(13.35),.04,H-.05,-.25);figure(F,V(12.55),-1.4,.2,CLOTH[5],CLOTH[0]);rail(F,V(12.1),V(13.2),1.7,-3);
  line(signs,F,"COACH",V(4.55),V(5.75),2.5,2.68,-.04,"#f0cf9a",k.serif,700,.5);
  // Kimberley Road side: two tall lit panels in white frames
  const CK=u=>corner.L-(u+D);
  for(const [a,b,i] of [[1.2,2.5,0],[2.65,3.95,1]]){corner.bar(shops,P.white,CK(b),CK(a),.12,2.95,0,.10);
    poster(shops,corner,CK(b)+.07,CK(a)-.07,.19,2.88,.14,300,580,(c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,i?"#b9c6c2":"#c9cdc6");g.addColorStop(1,i?"#5d6b66":"#8f8a7c");c.fillStyle=g;c.fillRect(0,0,w,h);c.fillStyle=i?"#8d9a95":"#a7a897";c.fillRect(0,h*.55,w,h*.1);
      const x=w*(i?.52:.5),skin=i?"#b98f6d":"#8a6048";c.fillStyle=skin;c.beginPath();c.ellipse(x,h*.17,w*.075,h*.052,0,0,7);c.fill();c.fillStyle=i?"#1d1a1a":"#2b2019";c.beginPath();c.ellipse(x,h*.145,w*.085,h*.04,0,Math.PI,0);c.fill();c.fillStyle=i?"#1c1b1d":"#ece8de";c.beginPath();c.moveTo(x-w*.05,h*.22);c.lineTo(x+w*.05,h*.22);c.lineTo(x+w*.24,h*.27);c.lineTo(x+w*.27,h*.42);c.lineTo(x+w*.16,h*.43);c.lineTo(x+w*.15,h*.55);c.lineTo(x-w*.15,h*.55);c.lineTo(x-w*.16,h*.43);c.lineTo(x-w*.27,h*.42);c.lineTo(x-w*.24,h*.27);c.fill();c.fillStyle=skin;c.fillRect(x-w*.25,h*.42,w*.07,h*.14);c.fillRect(x+w*.18,h*.42,w*.07,h*.14);c.fillStyle=i?"#23262b":"#d9d3c4";c.beginPath();c.moveTo(x-w*.15,h*.54);c.lineTo(x+w*.15,h*.54);c.lineTo(x+w*.17,h*.95);c.lineTo(x+w*.03,h*.95);c.lineTo(x,h*.65);c.lineTo(x-w*.05,h*.95);c.lineTo(x-w*.19,h*.95);c.fill();c.fillStyle=i?"#7c4a2c":"#9a5a34";c.fillRect(x+w*.1,h*.44,w*.2,h*.08);},{emissive:"#ffffff",emissiveIntensity:.28});}

  // ---- Descente: dark piers, two display windows and an open doorway between them
  room(F,V(15.4),V(17.7),H,-.1,1.7,{wall:P.dark,floor:P.dark,ceil:P.dark});glazed(F,V(15.4),V(17.7),.3,H-.08,-.08);figure(F,V(16),-.9,.32,CLOTH[1],CLOTH[0]);figure(F,V(16.95),-.8,.32,CLOTH[0],CLOTH[1]);for(let i=0;i<14;i++){const a=i/14*6.2832,b=(i+1)/14*6.2832;beam(shops,P.steel,F.at(V(15.95)+.5*Math.cos(a),.85+.5*Math.sin(a),-.5),F.at(V(15.95)+.5*Math.cos(b),.85+.5*Math.sin(b),-.5),.03);}
  pier(F,M.black,V(14.95),V(15.4));pier(F,M.black,V(17.7),V(18.75));pier(F,M.black,V(21.6),V(22.75));pier(F,M.black,V(24.6),V(24.8));
  room(F,V(18.75),V(21.6),H,-.5,6,{wall:P.dark,ceil:P.dark,floor:P.floor});glazed(F,V(18.75),V(21.6),2.25,H-.05,-.5,[V(19.7),V(20.65)]);F.bar(shops,P.grey,V(18.9),V(19.75),.04,1.05,-1.9,-1.4);F.bar(shops,lit("#d0288c",.3),V(18.95),V(19.7),.3,1.0,-1.4,-1.39);rail(F,V(19),V(20.4),1.65,-3.2);rail(F,V(20.2),V(21.5),1.75,-5.4,CLOTH.slice(4));figure(F,V(20.1),-2.2,.04,CLOTH[2],CLOTH[0]);figure(F,V(20.95),-2.4,.04,lit("#d6a92a",.2),CLOTH[0]);poster(shops,F,V(19.4),V(20.6),1.7,2.4,-6.4,256,150,(c,w,h)=>{const g=c.createLinearGradient(0,0,w,h);g.addColorStop(0,"#2d7fb5");g.addColorStop(1,"#b9d8e4");c.fillStyle=g;c.fillRect(0,0,w,h);},{emissive:"#ffffff",emissiveIntensity:.6});
  line(signs,F,"DESCENTE",V(21.8),V(22.55),1.62,1.72,.005,"#f3f1ea",sans,800,.6);k.arrows(V(21.83),1.58,.0061,.005);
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
  const portal=(a,b,m,deep,wide=.32,wall_=P.cream,y1=2.52)=>{F.bar(shops,m,V(a),V(a)+wide,0,y1,-1.2,.02);F.bar(shops,m,V(b)-wide,V(b),0,y1,-1.2,.02);F.bar(shops,m,V(a),V(b),y1-wide*.8,y1,-1.2,.02);room(F,V(a)+wide-.04,V(b)-wide+.04,y1-wide*.8+.02,-1.17,deep,{wall:wall_,ceil:P.white,floor:P.floor});};
  F.pane(shops,P.white,V(40.75),V(42.75),0,2.6,-.3);F.pane(shops,M.gfin,V(40.85),V(42.6),1.72,2.52,-.27);F.bar(shops,P.black,V(41.0),V(42.4),0,1.2,-.3,-.26);
  for(const [a,b,i] of [[40.9,41.75,0],[41.8,42.6,1]])poster(shops,F,V(a),V(b),1.27,1.67,-.24,220,104,(c,w,h)=>{c.fillStyle=i?"#e9e2d2":"#2fb3a6";c.fillRect(0,0,w,h);if(i){for(const [x,y,r,q] of [[60,60,30,"#c4502c"],[120,48,26,"#e0b13c"],[165,64,28,"#6a8f3c"]]){c.fillStyle=q;c.beginPath();c.arc(x,y,r,0,7);c.fill();}}else{c.strokeStyle="#fff";c.lineWidth=9;for(let y=-20;y<h+30;y+=26){c.beginPath();for(let x=0;x<=w;x+=18)c.lineTo(x,y+(x/18%2?14:0));c.stroke();}}},{emissive:"#ffffff",emissiveIntensity:.45});
  F.bar(shops,P.white,V(42.75),V(43.65),0,2.6,-.6,.0);portal(43.65,47.25,M.orange,7);F.bar(shops,P.white,V(47.25),V(48.15),0,2.6,-.6,.0);portal(48.15,51.4,M.yellow,6,.2);F.bar(shops,P.white,V(51.4),W_end(),0,2.6,-.6,-.02);F.pane(shops,M.gfin,V(51.5),V(53.3),1.7,2.5,.0);
  function W_end(){return V(54.8);}
  F.bar(shops,P.black,V(44.2),V(45.3),1.35,2.15,-1.1,-1.0);for(const [y,m] of [[1.5,P.strip],[1.8,P.white]])F.pane(shops,m,V(44.35),V(45.1),y,y+.05,-.99);
  shelf(F,V(45.4),V(46.8),.2,2.1,-8.1,5,false);for(let i=0;i<6;i++)F.bar(shops,CLOTH[i],V(44.1),V(44.9),.25+i*.3,.45+i*.3,-6,-5.6);
  line(signs,F,"DON DON",V(49.75),V(50.85),1.98,2.13,-1.15,"#ffd21c",sans,900,.7);line(signs,F,"DONKI",V(49.75),V(50.85),1.72,1.93,-1.15,"#ffd21c",sans,900,.7);
  F.bar(shops,P.black,V(48.6),V(50.95),1.66,2.2,-1.35,-1.17);F.bar(shops,M.yellow,V(49.2),V(50.4),.05,1.35,-3.2,-3.0);shelf(F,V(48.6),V(50.9),.2,2,-7.1,5,false);
  F.bar(shops,M.yellow,V(51.6),V(52.1),1.35,2.1,.0,.45);
  for(const [t0,t1] of [[48.36,49.3],[49.3,50.25],[50.25,51.2]])line(signs,F,"DON DON DONKI",V(t0)+.04,V(t1)-.04,2.395,2.485,.045,"#1b1a18",sans,900);
  shelf(F,V(44.0),V(45.3),.15,2.1,-4.6,5,false);for(let i=0;i<8;i++)lump(shops,CLOTH[(i*3)%10],F,V(45.75)+(i%4)*.27,-3.2,[[.05+.5*Math.floor(i/4),.11,.11],[.32+.5*Math.floor(i/4),.10,.10],[.44+.5*Math.floor(i/4),.04,.04]],7);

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
  {const at0=ku(22.75);line(signs,KR,"mille mele",at0-.1,at0+1.55,2.68,3.03,G+.05,"#fffaf5",k.serif,700,1.1);line(signs,KR,"Tokyo",at0+1.68,at0+2.06,2.72,2.86,G+.05,"#fdf6f2",sans,600,.9);}
  for(const s of [1,-1]){const c=[ku(17.25),2.95,G+.42],n=20;for(let i=0;i<n;i++){const p=(j,r)=>[K.at(17.25+s*.05,c[1]+r*Math.sin(j/n*6.2832),c[2]+r*Math.cos(j/n*6.2832))][0];for(const [r0,r1,m] of [[0,.24,P.white],[.24,.3,CLOTH[7]]]){const q=[p(i,r0),p(i,r1),p(i+1,r1),p(i+1,r0)];face(shops,m,s>0?q:q.reverse());}}}
  k0(M.steel,23.3,23.56,0,3.36,-2.9,G);
  // east of the entrance: the lift lobby's glass, a lit directory, the black fascia of miraplace 2 and the shop under it
  room(KR,ku(33),ku(31.55),3.36,G-.1,5,{wall:P.dark,ceil:P.dark,floor:P.floor});glazed(KR,ku(33),ku(31.55),.05,3.3,G-.05,[ku(32.3)],P.steel);for(const t of [32.2,32.4])handle(KR,ku(t),.8,1.7,G-.05);
  k0(M.black,33,34.5,0,3.36,-1.4,G);k0(P.white,33.15,34.3,1.0,3.05,G,G+.08);poster(shops,KR,ku(34.28),ku(33.17),1.02,3.03,G+.12,280,500,(c,w,h)=>{c.fillStyle="#f1f4f2";c.fillRect(0,0,w,h);const r=hk.rng(5);for(let y=44;y<h-20;y+=46)for(let x=40;x<w-40;x+=64){c.fillStyle=["#a9b2b0","#c98f9d","#8fa7a3","#b9b39c"][Math.floor(r()*4)];c.fillRect(x,y,14+r()*34,8);}c.fillStyle="#b45a86";c.fillRect(20,16,90,10);},{emissive:"#ffffff",emissiveIntensity:.55});
  k0(M.black,34.5,47,2.55,3.36,-1.5,G);k0(M.black,34.5,35.4,0,2.55,-1.5,G);line(signs,KR,"DON DON",ku(35.3),ku(34.7),1.78,1.92,G+.02,"#ffd21c",sans,900,.6);line(signs,KR,"DONKI",ku(35.3),ku(34.7),1.52,1.74,G+.02,"#ffd21c",sans,900,.6);
  room(KR,ku(41.6),ku(35.4),2.55,G-.1,4.2,{wall:P.oak,ceil:P.dark,floor:P.floor});slatted(KR,ku(41.55),ku(35.45),2.54,G-4.1,G-.25);glazed(KR,ku(41.6),ku(35.4),.45,2.52,G-.05,[ku(39.7),ku(38.3)]);k0(P.grey,35.4,41.6,0,.45,-1.2,G);
  KR.bar(shops,P.yellow,ku(41.3),ku(35.6),.5,2.0,-4.9,-4.75);const big=(w,a,b,y,d)=>{for(const [m,q] of [["#8f7a08",0],["#ffe11f",.05]]){line(signs,w,"DON DON",a+q,b+q,y+.56,y+1.0,d+q,m,sans,900,q?.75:.1);line(signs,w,"DONKI",a+q,b+q,y,y+.50,d+q,m,sans,900,q?.75:.1);}};
  KR.bar(shops,P.black,ku(38.2),ku(35.7),.92,2.04,-3.3,-3.22);big(KR,ku(38.05),ku(35.85),.98,-3.2);awning(KR,ku(41.5),ku(35.5),2.08,2.4,-3.1,P.white,P.clay);
  shelf(KR,ku(41.3),ku(39.9),.3,1.95,-4.6,5,false);shelf(KR,ku(39.5),ku(38.5),.3,1.95,-4.6,5,false);
  KR.pane(shops,P.black,ku(41.5),ku(35.5),1.03,1.15,G-.015);for(const [y0,y1] of [[1.0,1.02],[1.16,1.18],[2.0,2.02],[2.06,2.08]])KR.pane(shops,M.orange,ku(41.5),ku(35.5),y0,y1,G-.012);
  for(const u of [40.9,38.9,37.6,36.2])line(signs,KR,"DON DON DONKI",ku(u),ku(u)+.72,1.055,1.125,G+.012,"#f0912c",sans,900,.4);
  for(const [u,g,ink,i] of [[37.9,"#c8352b",["#fff4e0","#f0c23a","#f7ead2"],0],[37.42,"#f3e2c0",["#cf4436","#e88f3a","#6f9a52"],1],[36.94,"#f1c648",["#fff","#c8372d","#8a5a36"],2],[38.95,"#dfeee9",["#2f8f78","#3a3a3a","#8fb9ab"],3]])poster(shops,KR,ku(u),ku(u)+.43,1.62-(i===3?.35:0),2.24-(i===3?.35:0),G-.016,110,160,sheetOf(40+i,g,ink),{emissive:"#ffffff",emissiveIntensity:.3});
  // the open side of the shop, then a dark way in and shutters: only partly seen in the photographs
  room(KR,ku(47),ku(41.9),2.55,G-.1,5.5,{wall:P.oak,ceil:P.dark,floor:P.floor});slatted(KR,ku(46.95),ku(41.95),2.54,G-5.4,G-.15);k0(M.black,41.6,41.9,0,2.55,-1.5,G);
  KR.bar(shops,P.yellow,ku(46.9),ku(42),1.75,2.4,-6.5,-6.3);awning(KR,ku(46.8),ku(42.1),1.72,1.98,-6.2,P.white,CLOTH[3]);big(KR,ku(44.6),ku(42.4),.68,-6.1);for(let i=0;i<4;i++){const d=-1.6-i*1.05,w=wall([K.at(41.98,0,d-.9)[0],K.at(41.98,0,d-.9)[2]],[K.at(41.98,0,d)[0],K.at(41.98,0,d)[2]]),v=w.n[0]*(K.at(43,0,0)[0]-K.at(42,0,0)[0])+w.n[1]*(K.at(43,0,0)[2]-K.at(42,0,0)[2])>0?w:wall([K.at(41.98,0,d)[0],K.at(41.98,0,d)[2]],[K.at(41.98,0,d-.9)[0],K.at(41.98,0,d-.9)[2]]);poster(shops,v,.08,v.L-.08,.9,2.05,.03,128,180,sheetOf(80+i,["#f1c22e","#e9b9c2","#dfeee9","#f3e2c0"][i],["#c8372d","#2f7a68","#e8763c","#36506f"]),{emissive:"#ffffff",emissiveIntensity:.3});}shelf(KR,ku(46.8),ku(45),.2,1.6,-6.4,4,false);
  // the head of the stairs down to the shop: a dark balustrade hung with notices, and two boards standing outside (2022-04-09)
  KR.bar(shops,P.black,ku(45.8),ku(42.6),.04,.98,-3.4,-3.34);KR.bar(shops,P.steel,ku(45.8),ku(42.6),.98,1.03,-3.42,-3.32);
  for(const [u,wide,y0,y1,d,g,ink,i] of [[45.6,.46,.12,.95,-3.32,"#e9b9c2",["#c23f55","#d8604f","#f6e3e2"],0],[45.05,.42,.14,.93,-3.32,"#29231c",["#e9b13a","#c23f35","#e9e0cc"],1],[44.4,.36,.3,.85,-3.32,"#2f7f6c",["#fff","#dfeee9","#9fd0c1"],2],[46.75,.55,.25,1.35,-1.55,"#2f7a68",["#fff","#e8f3ee","#7fc0ac"],3],[42.75,.62,.12,1.5,-1.5,"#8fd0dc",["#c94f94","#e8763c","#f6d75a"],4],[46.1,.5,1.5,2.2,-2.6,"#f4efe4",["#d84a3a","#4a9a7c","#e9b13a"],5],[45.45,.5,1.5,2.2,-2.6,"#f1c22e",["#fff","#c8372d","#36506f"],6]]){KR.bar(shops,P.black,ku(u)-.02,ku(u)+wide+.02,y0-.02,y1+.02,d-.05,d-.02);poster(shops,KR,ku(u),ku(u)+wide,y0,y1,d+.012,128,180,sheetOf(60+i,g,ink),{emissive:"#ffffff",emissiveIntensity:.2});}
  k0(M.black,47,51.5,0,3.36,-1.4,G);KR.pane(shops,M.grille,ku(56.9),ku(51.5),0,2.7,G-.1);k0(M.black,51.5,56.9,2.7,3.36,-1.4,G);k0(P.grey,56.9,UE+1,0,3.5,-1.4,-.2);

  // ---- lamps under the canopies and the band
  for(let u=11;u<UE;u+=2.1)if(u<23||u>32){const q=[[u+.06,-.35],[u-.06,-.35],[u-.06,-.23],[u+.06,-.23]].map(([a,d])=>K.at(a,3.355,d));face(shops,P.bulb,q);}

  // ---- the lobby: a black screen wall beside the doors, then the hall with its lit desk (2020-07, 2020-11)
  const A=(u,y,d)=>K.at(u,y,d),inn=(m,a,b,y0,y1,d)=>K.pane(hall,m,a,b,y0,y1,d),FAR=-17;
  for(const [u,s] of [[23.65,1],[31.45,-1]]){const q=[A(u,0,-2.9),A(u,0,-6.4),A(u,5.96,-6.4),A(u,5.96,-2.9)];face(hall,M.dark,s>0?q.reverse():q);}
  inn(M.dark,23.65,31.45,4.1,5.96,-6.4);face(hall,P.mirror,[A(31.5,5.95,-6.4),A(23.6,5.95,-6.4),A(23.6,5.95,-.2),A(31.5,5.95,-.2)]);
  K.bar(hall,M.black,23.65,27.6,0,5.95,-4.7,-4.4);
  const mosaic=over(lit("#b58f45",.35,.5),"chequer",`vec2 q=vUv/.085,f=abs(fract(q)-.5);float c=mod(floor(q.x)+floor(q.y),2.),px=max(fwidth(q.x),fwidth(q.y));outgoingLight*=mix(mix(.10,1.35,c)*(1.-.5*step(.44,max(f.x,f.y))),.7,smoothstep(.5,1.2,px));`);
  inn(mosaic,23.9,25.7,3.75,5.35,-4.35);inn(mosaic,25.7,26.4,3.75,4.3,-4.35);inn(mosaic,24,26.4,2.7,3.4,-4.35);
  poster(hall,KR,ku(25.55),ku(24.1),1.35,2.6,-4.35,256,220,(c,w,h)=>{const g=c.createLinearGradient(0,0,w,h);g.addColorStop(0,"#2b3040");g.addColorStop(1,"#131419");c.fillStyle=g;c.fillRect(0,0,w,h);},{emissive:"#ffffff",emissiveIntensity:.5});word(signs,M.lit,KR,"the mira",ku(25.35),ku(24.5),1.95,-4.33,.01,.1);
  // The hall, after two photographs of 2020-11: polished brown marble, a black mirror overhead, the long lit desk before
  // upright bronze slats, a glowing pillar, drums of crystal and low black tables. What the floor and the ceiling mirror is
  // worked out in their shader from these same few shapes (u, y, d), so nothing is drawn twice.
  const O=A(0,0,0),U=A(1,0,0).map((v,i)=>v-O[i]),N=A(0,0,1).map((v,i)=>v-O[i]),g3=a=>`vec2(${a[0].toFixed(5)},${a[2].toFixed(5)})`,lampsAt=[[28.4,-8.6],[32,-12],[25.6,-12.6],[21.4,-9]];
  const HALL=`uniform mat4 hkLocal;uniform vec3 mEye;uniform bool mAtlas;
    float mN(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);vec4 h=fract(sin(vec4(dot(i,vec2(12.99,78.23)),dot(i+vec2(1.,0.),vec2(12.99,78.23)),dot(i+vec2(0.,1.),vec2(12.99,78.23)),dot(i+1.,vec2(12.99,78.23))))*43758.545);return mix(mix(h.x,h.y,f.x),mix(h.z,h.w,f.x),f.y);}
    vec3 mHall(vec3 p,vec3 v){float t=v.y>0.?(4.1-p.y)/max(v.y,1e-3):(.05-p.y)/min(v.y,-1e-3);vec3 h=p+v*t,c=v.y>0.?vec3(.012):vec3(.045,.033,.024)*(.7+.6*mN(h.xz*2.));float s;
      ${lampsAt.map(([u,d])=>`s=((v.y>0.?3.2:3.3)-p.y)/v.y;if(s>0.&&s<t&&distance((p+v*s).xz,vec2(${u.toFixed(2)},${d.toFixed(2)}))<.68)c=v.y>0.?vec3(.75,.8,.9)*(.35+.9*mN((p+v*s).xz*26.)):vec3(.02);`).join("")}
      s=(-17.-p.z)/min(v.z,-1e-4);if(v.z<0.&&s<t){t=s;h=p+v*s;c=h.y>3.3?vec3(.16,.12,.085):mix(vec3(.022,.015,.011),vec3(.26,.18,.10),smoothstep(.34,.38,abs(fract(h.x/.6)-.5)));}
      s=(-14.6-p.z)/min(v.z,-1e-4);h=p+v*s;if(v.z<0.&&s<t&&h.y>.05&&h.y<1.08&&h.x>27.4&&h.x<34.6){t=s;c=vec3(.80,.56,.33)*(1.15-.75*h.y);}
      s=((v.x>0.?37.:17.)-p.x)/(abs(v.x)<1e-4?1e-4:v.x);if(s>0.&&s<t){t=s;c=vec3(.06,.04,.026);}
      vec3 a=(vec3(29.4,.05,-11.6)-p)/v,b=(vec3(30.5,3.1,-10.6)-p)/v,lo=min(a,b),hi=max(a,b);s=max(lo.x,max(lo.y,lo.z));if(s>0.&&s<min(hi.x,min(hi.y,hi.z))&&s<t){t=s;h=p+v*s;c=vec3(.86,.65,.43)*mix(1.2,.45,smoothstep(.3,3.6,h.y));}
      return c;}`;
  const mirrored=(key,body)=>{const m=std("#000000",1);m.defines={...m.defines,USE_UV:""};hk.shader(m,"the-mira-"+key,`{vec3 w=isOrthographic?-vec3(viewMatrix[0][2],viewMatrix[1][2],viewMatrix[2][2]):normalize(hkWorld-(mAtlas?mEye:cameraPosition));w=(hkLocal*vec4(w,0.)).xyz;w.y=-w.y;vec2 q=hkPos.xz-${g3(O)};vec3 p=vec3(dot(q,${g3(U)}),hkPos.y,dot(q,${g3(N)}));${body}}`,{mEye:{value:hk.view.eye},mAtlas:hk.view.onMap},HALL);return m;};
  const ray=`vec3 v=vec3(dot(w.xz,${g3(U)}),w.y,dot(w.xz,${g3(N)}));`;
  const marble=mirrored("marble",`${ray}vec2 g=p.xz;float a=mN(g*1.3+mN(g*3.)*2.),b=mN(g*4.7+a*3.),vein=1.-smoothstep(.0,.07,abs(mN(g*1.9+b*.8)-.5));vec2 j=abs(fract(g/1.2)-.5);vec3 c=mix(vec3(.075,.060,.049),vec3(.185,.150,.122),a*.6+b*.4)+vein*vec3(.022,.018,.014);c*=.72+.35*fract(sin(dot(floor(g/1.2),vec2(12.9,78.2)))*43758.5);c*=1.-.35*step(.496,max(j.x,j.y));
    v.xz+=(vec2(b,mN(g*5.+7.))-.5)*.007;float k=.20+.55*pow(1.-clamp(v.y,0.,1.),2.);outgoingLight=c*(1.-.5*k)+mHall(p,normalize(v))*k;`);
  const black=mirrored("black",`${ray}vec2 j=abs(fract(p.xz/1.5)-.5);v.xz+=(vec2(mN(p.xz*1.1),mN(p.xz*1.1+9.))-.5)*.012;outgoingLight=vec3(.008,.007,.007)+mHall(p,normalize(v))*.74*(1.-.6*step(.494,max(j.x,j.y)));`);
  black.side=T.DoubleSide;face(hall,marble,[A(37,.05,-2.9),A(17,.05,-2.9),A(17,.05,FAR),A(37,.05,FAR)],[[0,0],[20,0],[20,14],[0,14]]);
  face(hall,black,[A(37,4.1,FAR),A(17,4.1,FAR),A(17,4.1,-6.4),A(37,4.1,-6.4)]);inn(P.bronze,17,37,0,4.1,FAR);
  const gold=lit("#8f6d43",.50),gloom=lit("#2a1e15",.35),lamplight=(c,e,key,y0,y1)=>over(std("#2a211a",.7,0,{emissive:c,emissiveIntensity:e}),"lamp-"+key,`outgoingLight*=mix(1.25,.42,smoothstep(${y0},${y1},vUv.y));`),glow=lamplight("#ffdcae",.92,"desk","0.1","1.0"),pillar=lamplight("#ffe3bd",.95,"pillar","0.3","3.6"),soft=lit("#8f7a60",.26),brass=clad.metal(std("#5d5145",.25,.6),{sky:"#c2a987",town:"#2b241d",finish:"polished",panel:[4,4],joint:0,matte:.3,vary:.02,uv:true}),wall_=lit("#593e2c",.30),lacquer=std("#0d0c0c",.3,.1,{side:T.DoubleSide}),seat=lit("#241d1e",.22),plum=lit("#4c2430",.4),lime=lit("#6a6420",.25),pink=lit("#a8447f",.45);
  inn(gloom,17,37,.05,3.3,FAR+.02);for(let u=17.2,i=0;u<36.9;u+=.3,i++)K.bar(hall,[gold,gloom,lacquer,gloom,P.bronze2,gloom,lacquer][i%7],u,u+[.10,.18,.07,.16][i%4],.05,3.3,FAR+.02,FAR+.12+.10*(i%3));
  K.bar(hall,soft,25.5,36.9,3.3,3.62,FAR,-13.2);for(let u=26.3;u<36.5;u+=1.5)for(const d of [-13.8,-15.7]){face(hall,P.bulb,[A(u+.07,3.285,d-.07),A(u-.07,3.285,d-.07),A(u-.07,3.285,d+.07),A(u+.07,3.285,d+.07)]);}
  for(const [u,s] of [[17,1],[37,-1]]){const q=[A(u,0,-6.4),A(u,0,FAR),A(u,4.1,FAR),A(u,4.1,-6.4)];face(hall,wall_,s>0?q.reverse():q);}
  for(const [a,b] of [[17,23.65],[31.45,37]]){const q=[A(a,0,-6.41),A(b,0,-6.41),A(b,4.1,-6.41),A(a,4.1,-6.41)];face(hall,wall_,q);}
  // the desk in two lengths, its front lit from the foot; screens on it; the pillar, a black collar above it
  for(const [a,b] of [[27.4,30.75],[31.15,34.6]]){K.bar(hall,glow,a,b,.12,1.02,-15.2,-14.6);K.bar(hall,lacquer,a-.05,b+.05,1.02,1.08,-15.3,-14.4);for(let u=a+.7;u<b-.4;u+=1.3){K.bar(hall,P.black,u,u+.42,1.16,1.44,-15.0,-14.96);K.bar(hall,P.steel,u+.18,u+.24,1.08,1.18,-15.02,-14.98);}}
  K.bar(hall,pillar,29.4,30.5,.12,3.1,-11.6,-10.6);K.bar(hall,P.black,29.35,30.55,.05,.12,-11.65,-10.55);K.bar(hall,P.black,29.35,30.55,3.1,3.2,-11.65,-10.55);K.bar(hall,lacquer,29.4,30.5,3.2,4.1,-11.6,-10.6);
  for(const [t,y,h] of [["EXPRESS",2.28,.10],["CHECK-OUT",2.13,.10],["DROP & GO",1.96,.12]])line(hall,KR,t,ku(30.32),ku(30.32)+(t==="EXPRESS"?.52:.78),y,y+h,-10.585,t[0]==="D"?"#1d1a18":"#6b635b",sans,t[0]==="D"?800:400);
  // crystal drums: a black shade with many small bright drops hanging in and just under it
  const drop=[lit("#cfd8ea",.8),lit("#77829a",.4),lit("#fff2d8",1.1)];for(const [u,d] of lampsAt){lump(hall,lacquer,KR,ku(u),d,[[3.3,.75,.75],[4.0,.75,.75]],24);for(let i=0;i<230;i++){const a=i*2.399,q=.70*Math.sqrt((i+.5)/230),x=u+q*Math.cos(a),z=d+q*Math.sin(a),h=.04+.07*rnd(),w=.009+.008*rnd(),y=3.33-.10*(1-q)-.05*rnd(),c=Math.cos(a),e=Math.sin(a);for(const s of [1,-1])face(hall,drop[i%3],[A(x-s*w*c,y-h,z-s*w*e),A(x+s*w*c,y-h,z+s*w*e),A(x+s*w*c,y,z+s*w*e),A(x-s*w*c,y,z-s*w*e)]);}}
  // low black tables, wider at the top, between dark stools; the carpet of rings; the long plum sofa under a pierced screen
  const table=(u,d,a=.62,h=.44)=>{const q=(k,y)=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([x,z])=>A(u-x*k,y,d+z*k)),lo=q(a*.72,.07),hi=q(a,h);for(let i=0;i<4;i++)face(hall,lacquer,[lo[(i+1)%4],lo[i],hi[i],hi[(i+1)%4]].reverse());face(hall,black,[...hi].reverse());};
  for(const [u,d] of [[19.7,-8.6],[20.0,-10.9],[22.4,-8.2],[22.2,-10.6]])table(u,d);
  for(const [u,d,m] of [[18.6,-9.8,seat],[21.1,-9.7,seat],[23.3,-9.4,seat],[21.2,-12.2,lime],[19.4,-12.6,seat],[23.4,-11.9,lime],[25.2,-9.6,seat],[26.2,-10.9,seat]])lump(hall,m,KR,ku(u),d,[[.08,.44,.26],[.2,.52,.32],[.38,.52,.32],[.46,.44,.26],[.47,.01,.01]],12);
  {const c=hk.canvas(512,512,(c,w,h)=>{const r=hk.rng(21);c.fillStyle="#3a2e26";c.fillRect(0,0,w,h);for(let i=0;i<170;i++){const x=r()*w,y=r()*h,q=9+r()*34;c.strokeStyle=r()<.5?"#6b5836":"#7a6644";c.lineWidth=4;for(const ox of [-w,0,w])for(const oy of [-h,0,h]){c.beginPath();c.ellipse(x+ox,y+oy,q*1.25,q,r()*.2,0,7);c.stroke();}}});c.wrapS=c.wrapT=T.RepeatWrapping;
    face(hall,std("#fff",.95,0,{map:c,emissive:"#ffffff",emissiveMap:c,emissiveIntensity:.22}),[A(24,.062,-7.2),A(17.1,.062,-7.2),A(17.1,.062,-13.4),A(24,.062,-13.4)],[[0,0],[2.6,0],[2.6,2.4],[0,2.4]]);}
  K.bar(hall,plum,17.05,17.95,.08,.44,-13,-7.4);K.bar(hall,plum,17.05,17.3,.44,.86,-13,-7.4);for(const [d,m] of [[-8.2,pink],[-8.8,pink],[-10.4,soft],[-11.6,pink]])K.bar(hall,m,17.3,17.5,.46,.86,d-.21,d+.21);
  {const side=wall([A(17.08,0,-7.2)[0],A(17.08,0,-7.2)[2]],[A(17.08,0,-13)[0],A(17.08,0,-13)[2]].map(v=>v)),flip=(side.n[0]*U[0]+side.n[1]*U[2])<0,w=flip?wall([A(17.08,0,-13)[0],A(17.08,0,-13)[2]],[A(17.08,0,-7.2)[0],A(17.08,0,-7.2)[2]]):side;
    poster(hall,w,.3,w.L-.3,1.15,3.6,.02,512,220,(c,W_,H_)=>{const r=hk.rng(9);c.fillStyle="#5a4326";c.fillRect(0,0,W_,H_);c.strokeStyle="#c2a970";for(let i=0;i<46;i++){c.lineWidth=7;c.beginPath();c.roundRect(r()*W_-30,r()*H_-30,34+r()*60,30+r()*46,16);c.stroke();}},{emissive:"#ffffff",emissiveIntensity:.5});}
  // rope posts before the desk
  for(const at of [[[28.2,-12.9],[29.4,-12.9],[30.9,-12.9],[32.2,-12.9],[33.5,-12.9]],[[31.3,-11.4],[32.4,-10.9],[33.5,-10.4],[33.9,-11.8]],[[31.9,-9.7],[33.0,-9.2],[34.1,-8.8]]])at.forEach(([u,d],i)=>{lump(hall,brass,KR,ku(u),d,[[.05,.16,.16],[.075,.155,.155],[.095,.11,.11],[.105,.03,.03],[.95,.03,.03],[1.0,.012,.012]],20);const n=at[i+1];if(n)for(let j=0;j<6;j++){const p=q=>A(u+(n[0]-u)*q,.9-.9*q*(1-q),d+(n[1]-d)*q);beam(hall,P.black,p(j/6),p((j+1)/6),.03,5);}});
  // doors: polished edges and long upright handles; the lit stand outside
  for(const u of [29.85,28.77,27.6,26.5,25.44])KR.bar(hall,P.steel,ku(u)-.02,ku(u)+.02,.05,3.42,-2.93,-2.87);for(const u of [28.9,27.72,27.46,26.35])KR.bar(hall,P.steel,ku(u)-.02,ku(u)+.02,.55,2.5,-2.84,-2.79);
  K.bar(hall,M.black,23.95,24.75,.03,1.35,-2.3,-2.2);K.pane(hall,lit("#f1ead9",.8),24.03,24.67,.75,1.28,-2.19);word(signs,M.slot,KR,"the mira",ku(24.6),ku(24.1),.98,-2.18,.01,.1);
  K.bar(hall,P.black,30.1,30.65,.6,1.9,-3.5,-3.45);inn(lit("#dfeae6",.6),30.14,30.61,.9,1.86,-3.44);
  for(const u of [30.3,28.4,26.4,24.6]){const q=[[u+.07,-1.9],[u-.07,-1.9],[u-.07,-1.76],[u+.07,-1.76]].map(([a,d])=>A(a,5.94,d));face(hall,P.bulb,q);}

  // ---- climbing plants on the terrace screen (2022-08): leaves in loose clumps, thicker towards the top
  {const green=["#5d7a3a","#7c9348","#46602f"].map(c=>std(c,.9,0,{side:T.DoubleSide}));for(let i=0;i<13;i++){const u=17.5+i*3.1+rnd()*1.6,wide=.5+rnd()*.9;for(let j=0;j<70;j++){const x=u+(rnd()+rnd()-1)*wide,y=14.8+Math.pow(rnd(),.6)*1.9,d=(j%4?-.42:.08)+rnd()*.28,s=.05+rnd()*.07,a=rnd()*6.28;face(podium,green[j%3],[A(x,y,d),A(x+s*Math.cos(a),y+s*Math.sin(a),d+.05),A(x+s*1.3*Math.cos(a+.8),y+s*1.3*Math.sin(a+.8),d),A(x+s*Math.cos(a+1.6),y+s*Math.sin(a+1.6),d-.03)]);}}}

  // Clipped cones in pots before the shop piers, one to a pier on Nathan Road (2022-08-31); 1.5 m by the same photograph.
  {const green=["#3f5a2b","#54733a","#2e4522"].map(c=>std(c,.9,0,{side:T.DoubleSide})),core=std("#24331b",.95);
    for(const t of [14.4,21.2,27.95,34.9,41.7]){const d=.55;lump(shops,M.slot,W,t,d,[[0,.15,.15],[.34,.2,.2],[.35,.01,.01]],12);lump(shops,core,W,t,d,[[.33,.05,.05],[.42,.23,.23],[.9,.16,.16],[1.4,.05,.05],[1.5,.005,.005]],9);
      for(let j=0;j<260;j++){const q=Math.pow(rnd(),1.5),a=rnd()*6.28,R=.27*(1-q)+.02,s=.035+.03*rnd(),y=.4+1.14*q,x=t+R*Math.cos(a),z=d+R*Math.sin(a),c=Math.cos(a+1.57),e=Math.sin(a+1.57),o=.03*rnd();face(shops,green[j%3],[W.at(x-s*c,y-s,z-s*e),W.at(x+s*c,y-s*.6,z+s*e),W.at(x+s*c+o*Math.cos(a),y+s*1.4,z+s*e+o*Math.sin(a)),W.at(x-s*c+o*Math.cos(a),y+s,z-s*e+o*Math.sin(a))]);}}}

  // The band's own marks: two filled patches with hairline cracks, seen on 2022-08-31 right of the wave and left of the sign.
  for(const [u,y,wide,h,seed] of [[14.9,6.35,1.5,.75,3],[33.4,6.75,1.2,.6,8]])poster(podium,KR,ku(u),ku(u)+wide,y-h/2,y+h/2,1.875,384,192,(c,W_,H_)=>{const r=hk.rng(seed);for(let i=0;i<5;i++){let x=W_*(.2+.6*r()),y=H_*(.2+.6*r());c.fillStyle=r()<.5?"rgba(255,253,246,.10)":"rgba(120,112,98,.13)";c.beginPath();c.ellipse(x,y,14+r()*34,8+r()*18,r()*3,0,7);c.fill();c.strokeStyle="rgba(88,80,70,.62)";c.lineWidth=1.4;c.beginPath();c.moveTo(x,y);for(let j=0;j<9;j++)c.lineTo(x+=(r()-.35)*26,y+=(r()-.5)*16);c.stroke();}},clearText);

  // ---- stains, then rooms; at night the lamps, the signs and a warm wash on the fins
  root.userData.beforeFinish=()=>{
    const aged=window.HK_PROPS.weather({hk});
    aged(M.band,"paint",{runs:.62,foot:0,broad:.05,patch:0});aged(M.white,"paint",{runs:.35,foot:0,broad:.10});aged(M.strip,"paint",{runs:.22,foot:0,broad:.03,patch:0});aged(M.panel,"paint",{runs:.35,foot:0,broad:.06});aged(M.tile,"paint",{runs:.30,foot:0,broad:.07});aged(M.sign,"paint",{runs:.45,foot:0,broad:.16});aged(M.deck,"plaster",{runs:0,foot:0,broad:.04,patch:0});aged(M.plain,"plaster",{runs:.4,foot:.1,broad:.1});
    aged.finish(root);rooms.finish(root);
    const glowing=[[M.fin,"#e8c690",.20],[M.finLow,"#e8b878",.30],[M.edge,"#e8c690",.28],[M.edgeLow,"#e8b878",.34],[M.amber,"#d59a3c",.7],[M.lit,"#fff6e6",1.4],[M.letter,"#ffffff",.9],[M.grey,"#ffe9c8",.5],[P.strip,"#ffe2a8",1.4],...["cream","white","clay","orange","oak","body","red","bronze","bronze2","floor","wood","yellow"].map(n=>[P[n],P[n].emissive.clone(),P[n].emissiveIntensity*3]),...CLOTH.map(m=>[m,m.emissive.clone(),.35])].map(([m,c,i])=>[m,new T.Color(c),i,m.emissive.clone(),m.emissiveIntensity]);
    root.userData.setPreviewView=view=>{const dark=view==="night";hk.strength.value=dark?.12:1;rooms.night.value=dark?1:0;for(const [m,c,i,c0,i0] of glowing){m.emissive.copy(dark?c:c0);m.emissiveIntensity=dark?i:i0;}};
  };
};
