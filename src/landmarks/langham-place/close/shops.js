// Shopfronts at pavement level, each a real recess behind glass. Eight kinds, never two alike side by side:
// 0 convenience store, 1 clothes on rails, 2 beauty counter, 3 lit pictures without words, 4 white niches, 5 cafe counter,
// 6 roller shutter, 7 pale stone with dark doors. Fascias stay blank except LANGHAM BEAUTY (2025-11-07) and the
// convenience store on the Shanghai Street corner (same day): refs 25, 30, 47, 48, 49.
window.langhamPlaceShops=(kit,S)=>{
  const {T,hk,base,mat,metal,box,tube}=kit,{OT,ENT,shopGlass,officeColumn,darkMetal}=S,PI=Math.PI;
  const night=[],glow=(map,k)=>{const m=new T.MeshStandardMaterial({map,roughness:.6,emissive:0xffffff,emissiveMap:map,emissiveIntensity:k});m.dayGlow=k;night.push(m);return m;};
  const rnd=hk.rng(4146),tint=(r,l0,l1,s=30)=>`hsl(${r()*360|0},${r()*s+6|0}%,${l0+r()*(l1-l0)|0}%)`;
  const W=768,H=448,fit=(c,a,b,y0=0,y1=H)=>{const g=c.createLinearGradient(0,y0,0,y1);g.addColorStop(0,a);g.addColorStop(1,b);c.fillStyle=g;c.fillRect(0,y0,W,y1-y0);};
  const wall=(seed,paint,k)=>glow(hk.canvas(W,H,c=>paint(c,hk.rng(seed))),k);
  const packs=(c,r,x,y,w,h,step,l0=38,l1=82,s=60)=>{for(let q=x;q<x+w-step*.7;q+=step+1){const t=h*(.62+r()*.34),b=step*(.72+r()*.24);c.fillStyle=tint(r,l0,l1,s);c.fillRect(q,y+h-t,b,t);c.fillStyle="rgba(255,255,255,.35)";c.fillRect(q+b*.18,y+h-t*.72,b*.6,t*.2);}};
  const store=seed=>wall(seed,(c,r)=>{fit(c,"#f4f6f3","#cfd6d3");for(let u=0;u<5;u++){const x=8+u*152,cool=u%2;c.fillStyle=cool?"#20282c":"#e8e6df";c.fillRect(x,50,144,H-70);
      for(let k=0;k<6;k++){const y=58+k*60;if(cool){c.fillStyle="rgba(214,240,246,.8)";c.fillRect(x+6,y,132,54);}packs(c,r,x+8,y+4,128,48,cool?11:15);c.fillStyle="#8a8f8f";c.fillRect(x+3,y+53,138,4);}}
    c.fillStyle="#fff";for(let i=0;i<4;i++)c.fillRect(40+i*190,14,130,12);},.55);
  const clothes=(seed,bg,fl)=>wall(seed,(c,r)=>{fit(c,bg,fl);for(const y of [70,248])for(let u=0;u<3;u++){const x=26+u*250;c.fillStyle="#3b3632";c.fillRect(x,y,214,4);c.fillStyle="rgba(0,0,0,.18)";c.fillRect(x,y+4,214,150);
      const hue=r()*50+(r()<.4?190:10);for(let q=x+3;q<x+204;q+=6+r()*6){const h=100+r()*46,w=7+r()*7;c.fillStyle=`hsl(${hue+r()*24|0},${8+r()*26|0}%,${20+r()*58|0}%)`;c.beginPath();c.moveTo(q,y+16);c.lineTo(q+w/2,y+6);c.lineTo(q+w,y+16);c.lineTo(q+w+1,y+h);c.lineTo(q-1,y+h);c.fill();}}
    for(let i=0;i<6;i++){const x=60+i*130,g=c.createRadialGradient(x,0,0,x,60,120);g.addColorStop(0,"rgba(255,240,208,.7)");g.addColorStop(1,"rgba(255,236,200,0)");c.fillStyle=g;c.fillRect(x-130,0,260,190);}},.42);
  const beauty=wall(31,(c,r)=>{fit(c,"#f6e9e4","#d8b9b0");for(let u=0;u<4;u++){const x=20+u*188;c.fillStyle="#fffaf4";c.fillRect(x,60,170,250);c.fillStyle="#c58f86";c.fillRect(x,310,170,10);for(let k=0;k<4;k++){packs(c,r,x+10,70+k*58,150,46,9,52,88,34);c.fillStyle="#d9c2ba";c.fillRect(x+4,117+k*58,162,4);}}
    c.fillStyle="#b98a80";c.fillRect(0,350,W,98);},.6);
  // Large lit pictures: soft shapes of colour, no faces and no words.
  const picture=(seed,a,b,d)=>wall(seed,(c,r)=>{const g=c.createLinearGradient(0,0,W,H);g.addColorStop(0,a);g.addColorStop(1,b);c.fillStyle=g;c.fillRect(0,0,W,H);
    for(let i=0;i<7;i++){const x=r()*W,y=r()*H,R=70+r()*190,q=c.createRadialGradient(x,y,0,x,y,R);q.addColorStop(0,i%2?d:"rgba(255,250,240,.75)");q.addColorStop(1,"rgba(255,255,255,0)");c.fillStyle=q;c.fillRect(0,0,W,H);}},.75);
  const niches=wall(41,(c,r)=>{fit(c,"#ece9e2","#bdb7ac");for(let j=0;j<3;j++)for(let i=0;i<7;i++){const x=18+i*106,y=44+j*122;c.fillStyle="#fffdf6";c.fillRect(x,y,92,100);c.fillStyle="rgba(120,108,92,.35)";c.fillRect(x,y,92,6);
      const w=26+r()*36,h=30+r()*40;c.fillStyle=tint(r,24,66,34);c.beginPath();c.roundRect(x+46-w/2,y+98-h,w,h,[r()*16,r()*16,2,2]);c.fill();}},.6);
  const cafe=wall(51,(c,r)=>{fit(c,"#5a3c28","#2c1c13");for(let i=0;i<26;i++){c.fillStyle=`rgba(${20+r()*40|0},12,6,.4)`;c.fillRect(0,i*18,W,2);}for(const x of [40,290,540]){c.fillStyle="#1d1a18";c.fillRect(x,60,190,120);for(let k=0;k<6;k++){c.fillStyle="rgba(236,224,196,.5)";c.fillRect(x+12,74+k*17,60+r()*90,4);}}
    c.fillStyle="#f0c98c";c.fillRect(0,206,W,6);packs(c,r,16,222,740,60,17,30,74,44);c.fillStyle="#ad8055";c.fillRect(0,290,W,158);},.45);
  const kinds=[store(21),clothes(22,"#d9cfc0","#8e8170"),beauty,picture(23,"#f3e6d4","#d98f74","rgba(160,40,60,.55)"),niches,cafe,null,null,clothes(24,"#45484c","#25272a"),picture(25,"#cfe0ea","#4f7fa6","rgba(24,60,120,.6)"),picture(26,"#e9dccb","#8a6a9a","rgba(240,190,120,.7)")];
  // ---- Plain parts.
  const M={frame:mat(0x26292c,.5,.3),pale:mat(0xd9d4c9,.7),wood:mat(0x6d4a32,.6),oak:mat(0xa57e56,.6),white:mat(0xe9e7e1,.5),pink:mat(0xc39a92,.45,.05),dark:mat(0x25272b,.6,.1),shut:mat(0x7d8283,.5,.35),brass:metal(0xb99a6a,.3),
    floorA:mat(0x9d9385,.5),floorB:mat(0x4b433c,.5),lamp:mat(0xfff3d8,.3,0,{emissive:0xffe2ae,emissiveIntensity:.95}),skin:mat(0xd8d0c4,.6),green:mat(0x2f4a30,.8)};
  hk.shader(M.shut,"lp-shutter",`float k=fract(hkPos.y/.085);outgoingLight*=mix(.55+.6*smoothstep(0.,.5,k)*(1.-smoothstep(.6,1.,k)),.85,smoothstep(.02,.08,fwidth(hkPos.y)));`,S.eyes,S.LP);
  hk.shader(M.pink,"lp-pink",`vec3 n=lpN;vec2 q=lpFace(hkPos,n);float v=lpV(q*1.7+lpV(q*3.)*2.),e=abs(v-.5);vec2 d=min(fract(q/vec2(1.5,1.1)),1.-fract(q/vec2(1.5,1.1)))*vec2(1.5,1.1);outgoingLight*=.86+.2*lpV(q*5.)+.22*(1.-smoothstep(0.,.05,e));outgoingLight*=1.-.35*(1.-smoothstep(.003,.01,min(d.x,d.y)));`,S.eyes,S.LP);
  const cloth=[0x2f3a4a,0xb8a890,0x7c3b36,0x55604e,0x24262a,0xcabfae].map(c=>mat(c,.85));
  const figure=(g,x,z,k)=>{tube(g,M.skin,x,.95,z,.05,1.1,.05,8);const m=new T.Mesh(new T.LatheGeometry([[.05,.55],[.19,.62],[.17,.95],[.13,1.12],[.19,1.38],[.17,1.47],[.05,1.52]].map(p=>new T.Vector2(...p)),14),cloth[k%6]);m.position.set(x,.12,z);m.scale.set(1,1,.62);g.add(m);kit.oval(g,M.skin,x,1.78,z,.09,.13,.1);tube(g,M.white,x,.1,z,.24,.06,.24,16);};
  // One shop: x along the street, z towards it, the glass line at z = 0.
  const bay=(g,w,h,d,k,seed)=>{const r=hk.rng(seed),kind=k%8===k?k:k===8?1:3,back=kinds[k],sideM=[M.white,M.pale,M.pink,M.pale,M.white,M.wood,M.dark,M.dark][kind];
    if(kind===6){box(g,M.shut,0,h/2,-.12,w,h,.08);box(g,M.frame,0,h-.12,-.06,w,.3,.16);return;}
    if(kind===7){box(g,M.pink,0,h/2,-.1,w,h,.2);for(const x of [-w*.3,0,w*.3]){box(g,M.frame,x,1.25,.02,w*.17,2.5,.05);box(g,M.dark,x,1.22,.05,w*.13,2.36,.04);}return;}
    if(kind===3){box(g,M.frame,0,h/2,-.62,w,h,.06);const q=new T.Mesh(new T.PlaneGeometry(w-.5,h-.5),back);q.position.set(0,h/2,-.56);g.add(q);box(g,M.floorB,0,.05,-.3,w,.1,.6);return;}
    const q=new T.Mesh(new T.PlaneGeometry(w,h-.1),back);q.position.set(0,h/2,-d+.02);g.add(q);
    box(g,kind===5||k===8?M.floorB:M.floorA,0,.04,-d/2,w,.08,d);box(g,M.white,0,h-.05,-d/2,w,.1,d);
    for(const s of [-1,1]) box(g,sideM,s*(w/2-.05),h/2,-d/2,.1,h,d);
    for(let i=0;i<5;i++) tube(g,M.lamp,(i-2)*w/5.2,h-.11,-d*.42,.09,.03,.09,10);
    if(kind===0){for(const x of [-w*.27,w*.2]){box(g,M.white,x,.68,-d*.5,w*.3,1.15,.36);for(let j=0;j<3;j++)for(let i=0;i<9;i++)box(g,cloth[(i*j+i+seed)%6],x+(i-4)*w*.031,.42+j*.36,-d*.5+.2,w*.024,.2+r()*.08,.08);}}
    if(kind===1){for(const [x,i] of [[-w*.3,0],[-w*.17,1],[w*.28,2]])figure(g,x,-.42-r()*.2,seed+i);box(g,M.oak,w*.06,.42,-.62,w*.22,.72,.5);for(let i=0;i<4;i++)box(g,cloth[(seed+i)%6],w*.06+(i-1.5)*w*.05,.83,-.62,w*.042,.1+r()*.08,.36);}
    if(kind===2){box(g,M.pink,0,.5,-.62,w*.62,.92,.5);box(g,M.brass,0,.98,-.62,w*.64,.05,.54);for(let i=0;i<9;i++)tube(g,i%3?M.white:M.brass,(i-4)*w*.066,1.1+(i%2)*.03,-.6,.035,.2+(i%3)*.05,.03,8);for(const s of [-1,1])box(g,M.lamp,s*w*.4,1.7,-.5,.5,2.5,.08);}
    if(kind===4){for(const s of [-1,0,1]){box(g,M.white,s*w*.29,.5,-.55,.62,1,.5);box(g,shopGlass,s*w*.29,1.22,-.55,.56,.44,.44);box(g,M.brass,s*w*.29,1.06,-.55,.2,.1,.2);}}
    if(kind===5){box(g,M.oak,0,.55,-.75,w*.72,1.0,.5);box(g,M.pale,0,1.08,-.75,w*.75,.06,.6);for(const s of [-1,0,1]){tube(g,M.frame,s*w*.22,h-.55,-.7,.012,1,.012,6);kit.oval(g,M.lamp,s*w*.22,h-1.1,-.7,.13,.15,.13);}for(const s of [-1,1]){tube(g,M.wood,s*w*.36,.36,-.35,.03,.7,.03,8);tube(g,M.wood,s*w*.36,.73,-.35,.28,.04,.28,16);}}
    if(seed%3===1){for(const x of [-.72,.72])box(g,M.frame,x,1.2,.02,.07,2.4,.09);box(g,M.frame,0,2.42,.02,1.5,.08,.1);tube(g,officeColumn,.12,1.15,.09,.02,.7,.02,8);tube(g,officeColumn,-.12,1.15,.09,.02,.7,.02,8);}
  };
  const place=(x,z,ry)=>{const g=new T.Group();g.position.set(x,.02,z);g.rotation.y=ry;base.add(g);return g;};
  // ---- The two long street fronts: bays of 7 m between piers.
  const west=[4,1,6,8,5,3,2,7,9,4,1,10,0,8],east=[6,8,4,10,1,5,9,2,8,3,4,1,7,5];
  for(let b=0;b<14;b++){const z=-52.5+b*7;bay(place(-9.18,z,PI/2),6.45,4.25,1.15,west[b],100+b);bay(place(-37.32,z,-PI/2),6.45,4.25,1.15,east[b],140+b);}
  // The rows end in a stone return.
  for(const z of [-55.9,41.9]){box(base,S.graniteDark,-9.75,2.15,z,1.5,4.3,.22);box(base,S.graniteDark,-36.75,2.15,z,1.5,4.3,.22);}
  // LANGHAM BEAUTY: a rose fascia over four bays, pink marble beside the windows.
  const rose=mat(0xa9786c,.42,.35);hk.satin(rose,.2);box(base,rose,-8.72,4.74,3.5,.12,.98,28.2);
  // ---- Shops round the tower's foot.
  const round=(cx,cz,r,a,w,k,seed,d=1.3,h=4.3)=>{const g=place(cx+r*Math.cos(a),cz+r*Math.sin(a),PI/2-a);bay(g,w,h,d,k,seed);
    if(k!==6&&k!==7)box(g,shopGlass,0,h/2,.02,w,h,.05);for(const s of [-1,1])box(g,M.frame,s*w/2,h/2,.03,.1,h,.14);box(g,M.frame,0,h-.02,.03,w,.1,.16);return g;};
  const R=OT.rMain-.9,[sx,sz]=OT.s3;
  [0,1,2,3,4,5].forEach(i=>round(sx,sz,R,-.11+i*.48,4.3,[8,5,2,4,1,9][i],181+i));
  // Grey grilles between the columns over the shops (ref 49).
  for(let i=0;i<5;i++){const a=-.11+i*.48,g=place(sx+(OT.rMain-1.75)*Math.cos(a),sz+(OT.rMain-1.75)*Math.sin(a),PI/2-a);if(i%2){box(g,S.warmLouverMat,0,6.1,0,3.9,3.1,.14);for(const x of [-1.95,-.65,.65,1.95])box(g,M.frame,x,6.1,.04,.07,3.1,.14);}}
  // Portland Street side: a dark front with two lit panels (ref 25), and beside it.
  const [ex,ez]=OT.s0;[[2.55,8],[3.03,10],[3.51,4],[3.99,2]].forEach(([a,k],i)=>{const g=round(ex,ez,R,a,4.3,k,191+i);if(!i)box(g,M.dark,0,4.95,.12,4.4,1.5,.2);});
  const [wx,wz]=OT.swB,store7=[[.075,0],[-.775,0]].map(([a,k],i)=>round(wx,wz,OT.rSW-.5,a,3.5,k,201+i,.72));
  // The store's lit band over two bays: orange, green and red bars either side of a white panel (ref 49).
  const band=glow(hk.canvas(1024,200,(c,w,h)=>{c.fillStyle="#fbfbf8";c.fillRect(0,0,w,h);for(const [x0,x1] of [[14,300],[724,1010]]){c.fillStyle="#ef7d22";c.fillRect(x0,28,x1-x0,34);c.fillStyle="#1a8a4c";c.fillRect(x0,82,x1-x0,34);c.fillStyle="#d8282f";c.fillRect(x0,136,x1-x0,34);}
    c.fillStyle="#ef7d22";c.fillRect(430,16,156,34);c.beginPath();c.fillStyle="#d8282f";c.moveTo(586,16);c.lineTo(586,54);c.quadraticCurveTo(520,110,508,186);c.lineTo(462,186);c.quadraticCurveTo(470,110,536,50);c.fill();
    c.fillStyle="#fbfbf8";c.fillRect(408,88,212,50);c.fillStyle="#1a7a45";c.font="800 50px 'Helvetica Neue',Arial,sans-serif";c.textAlign="center";c.textBaseline="middle";c.fillText("ELEVEn",512,114,200);}),.7);
  for(const g of store7){const q=new T.Mesh(new T.PlaneGeometry(3.4,.72),band);q.position.set(0,3.82,.08);g.add(q);}
  for(const [a,k] of [[.075,1],[-.775,0]]){const g=place(wx+(OT.rSW-.75)*Math.cos(a),wz+(OT.rSW-.75)*Math.sin(a),PI/2-a);if(k){box(g,S.warmLouverMat,0,6.1,0,3.4,3.1,.12);for(const x of [-1.7,-.57,.57,1.7])box(g,M.frame,x,6.1,.04,.07,3.1,.14);}}
  // ---- Corner shops either side of the Argyle Street doors.
  {const f=(u,d,w,k,seed)=>{const p=ENT(u,d,0),g=place(p[0],p[2],-PI/4);bay(g,w,4.4,2.6,k,seed);box(g,shopGlass,0,2.2,.03,w,4.4,.06);for(let i=0;i<=3;i++)box(g,M.frame,(i/3-.5)*w,2.2,.05,.07,4.4,.1);box(g,M.pale,0,.12,.05,w,.24,.14);};
    f(-7.1,4.8,6.7,4,210);f(7.7,4.5,7.4,9,212);}
  // The hotel side of Shanghai Street has no shops.
  return {setNight(n){for(const m of night)m.emissiveIntensity=n?Math.max(1,m.dayGlow*1.6):m.dayGlow;M.lamp.emissiveIntensity=n?1.6:.95;}};
};
