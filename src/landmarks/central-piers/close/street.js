// What a person on foot meets: the shops and passages behind each way in, the boards over them, the
// stairs, and the planters beside Pier 5. Read off photographs of 2023 (Pier 4), 2026 (Pier 5) and
// 2025 (Pier 6). Goods, posters and notices are drawn here; shop names, adverts and company marks are left out.
window.CENTRAL_PIERS_STREET=(K,kit)=>{
  const {T,hk,S,m,mat,box,emit,base,roof,green,part}=K,{fence,granite,tiles,cream,aqua,hoop}=kit,A=S.alike,pi=Math.PI;
  const signs=part("boards"),inside=part("interiors"),steelDark=mat("#4c4f4e",.6,.3),card=mat("#a77f52",.9,0),shaft=mat("#c6b697",.85,0,{emissive:"#7a5f38",emissiveIntensity:.45}),dado=mat("#c9ccca",.7,.05),counter=mat("#e4e2da",.5,.05),wood=mat("#6a4326",.6,.02),shellDark=mat("#3a3733",.9,0),ceil=mat("#6d655a",.9,0,{emissive:"#4a3a24",emissiveIntensity:.35}),black=mat("#1d1e1f",.6,.2),yellow=mat("#d9a91f",.55,.05),blue=mat("#1d5fae",.55,.05),red=mat("#b3261f",.5,.05),lime=mat("#5d9e3a",.6,.05),warm=mat("#ffffff",.5,0,{emissive:"#ffd9a0",emissiveIntensity:1.3}),ring=mat("#c9ccc8",.5,.3);
  const SANS="Arial,'Helvetica Neue',sans-serif",CJK="'PingFang HK','PingFang TC','Noto Sans CJK TC','Microsoft JhengHei',sans-serif",ROUND="'Century Gothic','Avenir Next',Futura,'Trebuchet MS',sans-serif";
  // One drawing, many pieces: cell(name) is a plane that shows its own rectangle of the sheet.
  const sheet=(W,H,cells,paint,glow,clear)=>{
    const map=hk.canvas(W,H,c=>{if(!clear){c.fillStyle="#1b1a18";c.fillRect(0,0,W,H);}for(const[name,[x,y,w,h]]of Object.entries(cells)){c.save();c.beginPath();c.rect(x,y,w,h);c.clip();c.translate(x,y);paint[name](c,w,h);c.restore();}});
    map.anisotropy=8;const k=mat("#ffffff",.6,0,{map,...(clear?{transparent:true,depthWrite:false}:{}),...(glow?{emissive:"#ffffff",emissiveMap:map,emissiveIntensity:glow}:{})}),made={};
    // The point (x, y, z) is the middle of the piece, in the frame of pier F; turn 0 faces the shore.
    return (F,name,x,y,z,w,h,turn=0,g=signs)=>{
      made[name]??=(()=>{const[a,b,cw,ch]=cells[name],q=new T.PlaneGeometry(1,1),uv=q.attributes.uv;for(let i=0;i<uv.count;i++)uv.setXY(i,(a+1+uv.getX(i)*(cw-2))/W,1-(b+1+(1-uv.getY(i))*(ch-2))/H);return q;})();
      emit(g,k,made[name],...F.p(x,y,z),w,h,1,F.r+turn);
    };
  };
  const text=(c,s,x,y,size,color,{font=SANS,weight=400,align="center",width,stroke}={})=>{c.font=`${weight} ${size}px ${font}`;c.textAlign=align;c.textBaseline="middle";if(stroke){c.strokeStyle=stroke;c.lineWidth=size*.16;c.lineJoin="round";c.strokeText(s,x,y,width);}c.fillStyle=color;c.fillText(s,x,y,width);};
  const fill=(c,k,x,y,w,h)=>{c.fillStyle=k;c.fillRect(x,y,w,h);};
  const grade=(c,x0,y0,x1,y1,stops)=>{const g=c.createLinearGradient(x0,y0,x1,y1);stops.forEach(([t,k])=>g.addColorStop(t,k));return g;};

  // ---- Goods, counters, shutters: one sheet for the three piers
  const R=hk.rng(7103),any=a=>a[Math.floor(R()*a.length)];
  const PACK=["#b8231c","#d8871b","#e2b92c","#2f7a3a","#1f5a9a","#7d2f6a","#d9d4c6","#8a4b22","#c2452f","#3a9aa8","#e6dcc0","#5a2318"],DRINK=["#c5261d","#e8e4d6","#2f8f4a","#e39a22","#5a3218","#2d6fb5","#d7d04a","#7fb8c9"];
  const lit=(c,w,h,k=.55)=>{fill(c,grade(c,0,0,0,h,[[0,`rgba(255,226,170,${k*.35})`],[.35,"rgba(255,220,160,.05)"],[1,`rgba(8,5,2,${k})`]]),0,0,w,h);};
  const item=(c,kind,x,y,w,h,k)=>{
    if(kind==="bottle"){fill(c,k,x+w*.12,y+h*.3,w*.76,h*.7);fill(c,k,x+w*.34,y+h*.06,w*.32,h*.3);fill(c,"#ece8dc",x+w*.12,y+h*.52,w*.76,h*.2);fill(c,"rgba(255,255,255,.35)",x+w*.2,y+h*.34,w*.12,h*.6);}
    else if(kind==="can"){fill(c,k,x+w*.06,y+h*.38,w*.88,h*.62);fill(c,"#c9cbca",x+w*.12,y+h*.34,w*.76,h*.06);fill(c,"rgba(255,255,255,.3)",x+w*.2,y+h*.42,w*.14,h*.54);}
    else if(kind==="bag"){c.fillStyle=k;c.beginPath();c.moveTo(x+w*.04,y+h*.1);c.lineTo(x+w*.96,y+h*.06);c.lineTo(x+w*.92,y+h);c.lineTo(x+w*.08,y+h);c.fill();c.fillStyle="rgba(255,240,200,.85)";c.beginPath();c.ellipse(x+w*.5,y+h*.46,w*.3,h*.16,0,0,7);c.fill();fill(c,"rgba(0,0,0,.25)",x+w*.14,y+h*.74,w*.72,h*.05);}
    else{fill(c,k,x+w*.03,y+h*.14,w*.94,h*.86);fill(c,"rgba(255,250,235,.82)",x+w*.14,y+h*.34,w*.72,h*.2);fill(c,"rgba(0,0,0,.28)",x+w*.14,y+h*.66,w*.5,h*.06);fill(c,"rgba(0,0,0,.35)",x+w*.95,y+h*.14,w*.05,h*.86);}
  };
  // A run of shelving: the same article stands several times side by side, some gaps, price tags on the edge.
  const shelves=(rows,hang)=>(c,w,h)=>{
    fill(c,"#2a1f16",0,0,w,h);let y=h*.05;
    if(hang){for(let x=4;x<w-10;){const k=any(PACK),pw=22+R()*16;for(let j=0,n=2+R()*3|0;j<n&&x<w-10;j++,x+=pw*.8)item(c,"bag",x,y+4+R()*8,pw,h*.13,k);x+=3;}y+=h*.16;}
    const step=(h*.95-y)/rows;
    for(let r=0;r<rows;r++,y+=step){
      fill(c,grade(c,0,y,0,y+step,[[0,"#0e0a07"],[.4,"#33261a"],[1,"#4a3825"]]),0,y,w,step);
      for(let x=5;x<w-14;){const kind=any(["box","box","bag","bottle","can","box"]),k=any(PACK),tall=step*(.45+.4*R()),pw=kind==="bottle"?tall*.34:kind==="can"?tall*.5:tall*(.4+.45*R()),n=1+R()*4|0;
        if(R()<.05){x+=14;continue;}
        for(let j=0;j<n&&x+pw<w-4;j++,x+=pw+1)item(c,kind,x,y+step*.9-tall,pw,tall,k);x+=2;}
      fill(c,"#b9b2a2",0,y+step*.9,w,step*.1);fill(c,"rgba(0,0,0,.4)",0,y+step*.98,w,step*.03);for(let x=8;x<w-20;x+=26+R()*22)fill(c,R()<.25?"#d9b52a":"#f1ede0",x,y+step*.905,15,step*.07);
    }
    for(let x=0;x<w;x+=w/3)fill(c,"rgba(20,14,8,.8)",x-2,0,4,h);lit(c,w,h);
  };
  const cabinet=(frame,head)=>(c,w,h)=>{
    fill(c,frame,0,0,w,h);fill(c,head,w*.04,h*.015,w*.92,h*.1);const y0=h*.14,step=h*.135;fill(c,"#cfe0e4",w*.08,y0,w*.84,h*.74);
    for(let r=0;r<5;r++){const y=y0+r*step+step*.14;for(let x=w*.1;x<w*.86;){const k=any(DRINK),pw=step*.3,kind=R()<.6?"bottle":"can";for(let j=0,n=1+R()*3|0;j<n&&x<w*.86;j++,x+=pw+1)item(c,kind,x,y,pw,step*.78,k);}fill(c,"#e9eeee",w*.08,y+step*.8,w*.84,step*.06);}
    fill(c,"rgba(255,255,255,.18)",w*.14,y0,w*.1,h*.74);fill(c,"#8b9192",w*.88,h*.4,w*.03,h*.2);fill(c,"#23211f",w*.08,h*.9,w*.84,h*.07);
  };
  const machine=(k1,k2,panel)=>(c,w,h)=>{
    fill(c,grade(c,0,0,w,h,[[0,k1],[1,k2]]),0,0,w,h);fill(c,"#e5ecec",w*.07,h*.05,w*.66,h*.6);
    for(let r=0;r<5;r++){const y=h*(.06+r*.118);for(let i=0;i<6;i++)item(c,r<2?"can":"bottle",w*(.09+i*.106),y,w*.09,h*.092,any(DRINK));fill(c,"#9aa3a5",w*.07,y+h*.095,w*.66,h*.012);for(let i=0;i<6;i++)fill(c,"#d8412c",w*(.115+i*.106),y+h*.098,w*.04,h*.007);}
    fill(c,"#23282b",w*.78,h*.12,w*.16,h*.3);fill(c,"#7fd0c8",w*.8,h*.14,w*.12,h*.07);fill(c,"#c9cfd0",w*.81,h*.28,w*.1,h*.1);fill(c,panel,w*.1,h*.7,w*.6,h*.08);fill(c,"#141617",w*.12,h*.83,w*.58,h*.1);
  };
  const shutter=(c,w,h)=>{for(let y=0;y<h;y+=h/27){const t=h/27;fill(c,grade(c,0,y,0,y+t,[[0,"#2e2c29"],[.3,"#6d6a63"],[.75,"#55524c"],[1,"#1d1c1a"]]),0,y,w,t);}fill(c,"rgba(10,8,6,.35)",0,0,w,h*.12);fill(c,"#3a3835",0,h*.965,w,h*.035);for(let i=0;i<40;i++)fill(c,"rgba(20,16,12,.12)",R()*w,R()*h,2+R()*3,20+R()*60);};
  // Barred gate with the closed stair climbing away behind it.
  const gate=(c,w,h)=>{
    fill(c,"#1d1916",0,0,w,h);for(let i=0;i<17;i++){const y=h*(.96-i*.052),k=1-i*.035;fill(c,`rgb(${108*k|0},${78*k|0},${52*k|0})`,w*.08,y,w*.84,h*.034);fill(c,`rgb(${54*k|0},${39*k|0},${27*k|0})`,w*.08,y+h*.034,w*.84,h*.018);}
    c.strokeStyle="#c9c6bd";c.lineWidth=5;for(const x of[.08,.92]){c.beginPath();c.moveTo(w*x,h*.7);c.lineTo(w*(x<.5?x+.12:x-.12),0);c.stroke();}
    for(let x=w*.03;x<w;x+=w*.0535){fill(c,"#b9b7ae",x,0,5,h);fill(c,"rgba(0,0,0,.4)",x+5,0,2,h);}for(const y of[.01,.46,.97])fill(c,"#9b9a93",0,h*y,w,h*.022);fill(c,"#8b8a84",w*.485,0,w*.035,h);fill(c,"#d8cf56",w*.6,h*.5,w*.12,h*.05);
  };
  const cafe=(c,w,h)=>{
    fill(c,"#1c130d",0,0,w,h);fill(c,"#4b2e1a",0,h*.06,w,h*.15);for(let i=0;i<4;i++){const x=w*(.03+i*.245);fill(c,"#ded3ba",x,h*.24,w*.21,h*.2);for(let j=0;j<7;j++)fill(c,j%3?"#6b5a45":"#a5402a",x+w*.015,h*(.258+j*.025),w*(.07+R()*.1),h*.008);}
    fill(c,"#2d1e14",0,h*.46,w,h*.17);for(let x=w*.04;x<w*.5;x+=w*.045)item(c,any(["bottle","can","box"]),x,h*.49,w*.036,h*.12,any(["#e9e2d0","#8a4b22","#3f2415","#c9a467","#7a2418"]));
    fill(c,"#a9acab",w*.56,h*.47,w*.26,h*.16);fill(c,"#5b5e5d",w*.58,h*.5,w*.22,h*.05);for(const x of[.61,.68,.75])fill(c,"#1d1e1e",w*x,h*.56,w*.03,h*.05);
    fill(c,grade(c,0,h*.63,0,h,[[0,"#8b572f"],[.06,"#6f4324"],[1,"#3c2313"]]),0,h*.63,w,h*.37);fill(c,"#c99a63",0,h*.625,w,h*.018);for(let x=0;x<w;x+=w*.11)fill(c,"rgba(20,10,4,.45)",x,h*.65,3,h*.35);
    fill(c,"rgba(205,225,228,.32)",w*.05,h*.53,w*.4,h*.1);for(let x=w*.07;x<w*.43;x+=w*.05){c.fillStyle=any(["#c98a3f","#a5622a","#e2c07a","#7a4522"]);c.beginPath();c.ellipse(x,h*.605,w*.02,h*.014,0,0,7);c.fill();}
    for(const x of[.2,.5,.8]){const g=c.createRadialGradient(w*x,h*.05,2,w*x,h*.05,w*.2);g.addColorStop(0,"rgba(255,220,150,.9)");g.addColorStop(1,"rgba(255,200,120,0)");c.fillStyle=g;c.fillRect(0,0,w,h*.6);}lit(c,w,h,.35);
  };
  const passage=(c,w,h)=>{
    fill(c,"#b7a98f",0,0,w,h);c.fillStyle="#8c7c62";c.beginPath();c.moveTo(0,0);c.lineTo(w*.3,h*.22);c.lineTo(w*.3,h*.72);c.lineTo(0,h);c.fill();c.fillStyle="#9c8c70";c.beginPath();c.moveTo(w,0);c.lineTo(w*.7,h*.22);c.lineTo(w*.7,h*.72);c.lineTo(w,h);c.fill();
    c.fillStyle="#cbb890";c.beginPath();c.moveTo(0,h);c.lineTo(w*.3,h*.72);c.lineTo(w*.7,h*.72);c.lineTo(w,h);c.fill();c.fillStyle="#6f6a60";c.beginPath();c.moveTo(0,0);c.lineTo(w*.3,h*.22);c.lineTo(w*.7,h*.22);c.lineTo(w,0);c.fill();
    fill(c,"#4a4943",w*.3,h*.22,w*.4,h*.5);fill(c,"#aebfc4",w*.36,h*.3,w*.28,h*.3);for(let i=0;i<4;i++)fill(c,"#7d8789",w*(.33+i*.095),h*.56,w*.03,h*.16);for(let i=0;i<4;i++)fill(c,"#fff3d6",w*(.47-.02*i),h*(.2-i*.05),w*(.06+.04*i),h*.012);
  };
  const lockers=(c,w,h)=>{fill(c,"#c9bfa4",0,0,w,h);for(let i=0;i<4;i++)for(let j=0;j<5;j++){fill(c,j%2?"#d8cfb6":"#d2c8ad",w*(.02+i*.245),h*(.16+j*.165),w*.23,h*.155);fill(c,"#8d8468",w*(.2+i*.245),h*(.23+j*.165),w*.02,h*.02);}fill(c,"#ece8dc",w*.1,h*.03,w*.3,h*.1);fill(c,"#e8d98a",w*.5,h*.02,w*.4,h*.11);lit(c,w,h,.4);};
  const abstractAd=(top,tone,mark)=>(c,w,h)=>{fill(c,grade(c,0,0,w,h,[[0,top],[1,"#e9e6da"]]),0,0,w,h);const g=c.createRadialGradient(w*.74,h*.5,2,w*.74,h*.5,h*.6);g.addColorStop(0,tone);g.addColorStop(1,"rgba(255,255,255,0)");c.fillStyle=g;c.fillRect(w*.45,0,w*.55,h);fill(c,mark,w*.07,h*.12,w*.42,h*.13);for(let i=0;i<5;i++)fill(c,"rgba(40,50,55,.55)",w*.07,h*(.36+i*.095),w*(.2+.22*R()),h*.032);fill(c,mark,w*.07,h*.86,w*.86,h*.045);};
  const timetable=(c,w,h)=>{fill(c,"#f0efe8",0,0,w,h);fill(c,"#3d8fae",0,0,w,h*.09);for(let y=h*.12;y<h*.93;y+=h*.021){const head=Math.round((y-h*.12)/(h*.021))%11===0;fill(c,head?"#a83a4a":"#8a9094",w*.07,y,w*(head?.6:.3+.12*R()),h*.008);if(!head)fill(c,"#8a9094",w*.52,y,w*(.22+.18*R()),h*.008);}};
  const cartons=(c,w,h)=>{fill(c,"#a87d4d",0,0,w,h);for(let r=0;r<4;r++)for(let i=0;i<3;i++){const x=w*i/3+(r%2?6:0),y=h*r/4,k=any(["#b0854f","#a27443","#bb9160","#c4c0b4"]);fill(c,k,x+2,y+2,w/3-4,h/4-4);fill(c,"rgba(225,200,150,.8)",x+w/6-5,y+2,10,h/4-4);fill(c,any(["#2f6fae","#b3342a","#3a6b3a"]),x+w*.04,y+h*.09,w*.1,h*.06);}lit(c,w,h,.5);};
  const shop=sheet(2048,2048,{shelfA:[0,0,820,500],shelfB:[824,0,820,500],fridge:[1648,0,290,500],cafe:[0,504,620,500],redfridge:[624,504,290,500],vendA:[918,504,260,500],vendB:[1182,504,260,500],shutter:[1446,504,400,500],gate:[0,1008,400,500],lightbox:[404,1008,270,400],cartons:[678,1008,380,400],passage:[1062,1008,340,500],lockers:[1406,1008,320,500],timetable:[1730,1008,240,480],adA:[0,1512,480,250],adB:[484,1512,480,250],shelfC:[968,1512,820,500],goods:[0,1766,480,240]},
    {shelfA:shelves(5,true),shelfB:shelves(6,false),shelfC:shelves(5,true),goods(c,w,h){fill(c,"#31251a",0,0,w,h);fill(c,"#c9b48a",0,0,w,7);for(const y of[8,h*.36,h*.68])for(let x=2;x<w-20;x+=34)item(c,"bag",x+R()*5,y+R()*6,32,h*.3,any(PACK));},fridge:cabinet("#d9dcda","#3a6f95"),redfridge:cabinet("#b1221b","#c93a2e"),cafe,vendA:machine("#9cc6a0","#5d9a6b","#e9e4b8"),vendB:machine("#2a63a8","#1b3f7c","#d9e4ee"),shutter,gate,lightbox:abstractAd("#4aa06a","#1f6b45","#f2e3a0"),cartons,passage,lockers,timetable,adA:abstractAd("#76b7cf","#3b7f6b","#f0c552"),adB:abstractAd("#c9b48c","#7a5a3a","#c9502f")},.42);

  // ---- Boards. Pier 4 as in January 2023, Pier 5 February 2026, Pier 6 March 2025
  const BW=3072,ink="#13242e",sea="#3f8bab",clouds=(c,w,h,k)=>{const r=hk.rng(8022);c.fillStyle=k;for(let i=0;i<26;i++){const x=r()*w,y=h*(.55+r()*.6);for(let j=0;j<5;j++){c.beginPath();c.arc(x+(j-2)*h*.26,y+Math.abs(j-2)*h*.08,h*(.16+.14*r()),0,7);c.fill();}}};
  const pair=(c,x,h,a,b,color,{s1=.44,s2=.3,w1=600,f2=SANS,w2=400,y1=.33,y2=.76}={})=>{text(c,a,x,h*y1,h*s1,color,{font:CJK,weight:w1});text(c,b,x,h*y2,h*s2,color,{font:f2,weight:w2});};
  const arrow=(c,x,y,s,k,up=true)=>{const d=up?1:-1;c.fillStyle=k;c.beginPath();c.moveTo(x,y-d*s*.5);c.lineTo(x+s*.3,y-d*s*.08);c.lineTo(x+s*.09,y-d*s*.08);c.lineTo(x+s*.09,y+d*s*.5);c.lineTo(x-s*.09,y+d*s*.5);c.lineTo(x-s*.09,y-d*s*.08);c.lineTo(x-s*.3,y-d*s*.08);c.fill();};
  const hanging=(a,b,right)=>(c,w,h)=>{fill(c,"#1c4f86",0,0,w,h);const x=right?w*.44:w*.58;text(c,a,x,h*.36,h*.46,"#f2f5f6",{font:CJK,weight:600});text(c,b,x,h*.79,h*.24,"#f2f5f6",{weight:700});arrow(c,right?w*.86:w*.13,h*.46,h*.52,"#c8322a");};
  const boards=sheet(BW,1500,{four:[0,0,BW,184],five:[0,188,BW,294],six:[0,486,BW,294],under5:[0,784,BW,136],under6:[0,924,BW,136],sok:[0,1064,480,150],yung:[484,1064,480,150],park:[968,1064,560,390]},{
    four(c,w,h){fill(c,grade(c,0,0,w,0,[[0,"#2ba3de"],[.5,"#3fb0e4"],[1,"#1f97d6"]]),0,0,w,h);clouds(c,w,h,"rgba(150,215,245,.35)");
      pair(c,w*.27,h,"索罟灣","Sok Kwu Wan",ink,{s1:.5,s2:.36,f2:ROUND,y1:.34,y2:.77});pair(c,w*.765,h,"榕樹灣","Yung Shue Wan",ink,{s1:.5,s2:.36,f2:ROUND,y1:.34,y2:.77});
      c.fillStyle="#3aa648";c.beginPath();for(const[x,y]of[[.436,.18],[.446,.1],[.452,.3],[.463,.36],[.459,.55],[.468,.66],[.462,.92],[.45,.8],[.447,.6],[.438,.5],[.441,.34]])c.lineTo(w*x,h*y);c.fill();
      text(c,"南丫島歡迎您",w*.545,h*.36,h*.44,"#c8202c",{font:CJK,weight:700,stroke:"#f4f7f8"});text(c,"Welcome to Lamma Island",w*.525,h*.79,h*.25,"#c8202c",{font:ROUND,weight:700,stroke:"#f4f7f8"});},
    five(c,w,h){fill(c,"#e9ebe9",0,0,w,h);text(c,"新渡輪",w*.3,h*.38,h*.42,"#1d4a72",{font:CJK,weight:500});text(c,"SUN FERRY",w*.3,h*.76,h*.22,sea);
      pair(c,w*.72,h,"長洲","CHEUNG CHAU",sea,{s1:.4,s2:.25,w1:400});fill(c,"#6db1cb",w*.9,0,w*.1,h);text(c,"5",w*.95,h*.53,h*.86,"#f1f5f5",{weight:700});},
    six(c,w,h){const a=w*.375;fill(c,grade(c,0,0,0,h,[[0,"#1f6a9c"],[.6,"#3f93b0"],[1,"#7db7a4"]]),0,0,a,h);c.fillStyle="#8fae3c";c.beginPath();c.moveTo(0,h*.86);c.quadraticCurveTo(a*.3,h*.6,a*.62,h*.84);c.quadraticCurveTo(a*.8,h*.7,a,h*.82);c.lineTo(a,h);c.lineTo(0,h);c.fill();c.fillStyle="#c9b93f";c.beginPath();c.moveTo(0,h*.95);c.quadraticCurveTo(a*.5,h*.78,a,h*.97);c.lineTo(a,h);c.lineTo(0,h);c.fill();
      text(c,"坪洲",a*.62,h*.36,h*.56,"#f4f6f2",{font:CJK,weight:700});text(c,"PENG CHAU",a*.62,h*.8,h*.24,"#f4f6f2",{weight:700});
      fill(c,"#c9cfce",a,0,8,h);fill(c,"#62abc7",a+8,0,w*.11,h);text(c,"6",a+w*.058,h*.53,h*.86,"#eef4f5",{weight:700});fill(c,"#dfe3e1",a+w*.112,0,w,h);pair(c,a+w*.365,h,"梅窩(大嶼山)","MUI WO (LANTAU ISLAND)","#4a93b4",{s1:.36,s2:.3,w1:400,y1:.3,y2:.72});},
    under5(c,w,h){fill(c,"#6fb3cc",0,0,w,h);const o={weight:400,align:"left"};text(c,"普通渡輪",w*.04,h*.52,h*.5,"#f3f7f7",{...o,font:CJK});text(c,"ORDINARY FERRY",w*.155,h*.53,h*.46,"#f3f7f7",o);arrow(c,w*.345,h*.5,h*.6,"#f3f7f7",false);text(c,"高速船",w*.43,h*.52,h*.5,"#f3f7f7",{...o,font:CJK});text(c,"FAST FERRY",w*.52,h*.53,h*.46,"#f3f7f7",o);arrow(c,w*.665,h*.5,h*.6,"#f3f7f7",false);text(c,"WELCOME TO SUN FERRY",w*.7,h*.53,h*.42,"#f3f7f7",o);},
    under6(c,w,h){const a=w*.46;fill(c,"#a9d2dc",0,0,a,h);text(c,"坪洲歡迎您",w*.125,h*.5,h*.62,"#16202a",{font:CJK,weight:700});text(c,"Welcome to Peng Chau",w*.325,h*.53,h*.42,"#16202a",{font:ROUND,weight:600});fill(c,"#e8ebea",a,0,w,h);const o={align:"left",weight:600};text(c,"歡迎乘搭新渡輪",a+w*.012,h*.52,h*.4,"#1d3f66",{...o,font:CJK});text(c,"新渡輪 SUN FERRY",a+w*.165,h*.52,h*.33,"#2f6f93",{...o,font:CJK,weight:500});text(c,"WELCOME TO SUN FERRY",a+w*.31,h*.53,h*.36,"#1d3f66",o);},
    sok:hanging("索罟灣","SOK KWU WAN",false),yung:hanging("榕樹灣","YUNG SHUE WAN",true),
    park(c,w,h){fill(c,grade(c,0,0,0,h,[[0,"#3f8f86"],[.7,"#5fa69a"],[1,"#d5dfd8"]]),0,0,w,h);c.fillStyle="#f1f4f1";c.beginPath();c.moveTo(w*.28,h*.2);c.lineTo(w*.72,h*.15);c.lineTo(w*.79,h*.2);c.lineTo(w*.7,h*.24);c.lineTo(w*.3,h*.24);c.fill();fill(c,"#f1f4f1",w*.42,h*.09,w*.2,h*.07);
      text(c,"往珀麗灣",w*.4,h*.42,h*.2,"#f5f7f4",{font:CJK,weight:500});text(c,"TO PARK ISLAND",w*.4,h*.62,h*.115,"#f5f7f4",{weight:600});c.fillStyle="#d9803a";c.beginPath();c.arc(w*.84,h*.46,h*.12,0,7);c.fill();text(c,"2",w*.84,h*.47,h*.18,"#fbf7ee");
      for(let i=0;i<6;i++){const x=w*(.13+i*.148),y=h*.83;c.fillStyle="#1d2524";c.beginPath();c.arc(x,y,h*.075,0,7);c.fill();c.strokeStyle="#f5f7f4";c.lineWidth=h*.022;c.beginPath();c.moveTo(x-h*.04,y);c.lineTo(x+h*.035,y);c.moveTo(x,y-h*.035);c.lineTo(x+h*.038,y);c.lineTo(x,y+h*.035);c.stroke();}}
  });

  for(const n of[4,5,6]){
    const F=K.piers[n],L=F.L,{B}=F,I=(name,x,y,z,w,h,turn=0)=>shop(F,name,x,y,z,w,h,turn,inside);
    const lamps=(x,z0,z1,k=m.lamp)=>{for(let z=z0;z<z1;z+=1.9)B(inside,k,x-.07,x+.07,2.82,2.87,z,z+1.3);};
    B(inside,ceil,-4.88,4.88,2.86,2.9,L-16,L-.5);B(inside,tiles,-4.88,4.88,.12,.15,L-18,L);B(inside,shaft,-4.9,-4.82,.1,2.9,L-16,L-.4);B(inside,shaft,4.82,4.9,.1,2.9,L-16,L-.4);B(inside,shellDark,-4.85,4.85,.12,2.9,L-15.3,L-15.2);
    const stack=(x,z,rows)=>rows.forEach((k,j)=>{for(let i=0;i<k;i++)B(inside,i%2?card:kit.pale,x+i*.46,x+i*.46+.42,.15+j*.36,.49+j*.36,z-.3,z+.1);});
    const vend=(name,k,x,z)=>{B(inside,k,x-.5,x+.5,.13,2.02,z-.8,z-.05);I(name,x,1.08,z,1,1.88);};
    if(n===4){
      // West: a passage with lockers on its left wall; a barred stair; two machines; then the snack shop.
      B(inside,cream,-4.82,-4.7,.1,2.9,L-3.4,L-.5);I("lockers",-4.8,1.5,L-4.6,2.2,2.7,pi/2);I("shelfB",-4.8,1.45,L-8,3.6,2.55,pi/2);I("passage",-3.45,1.5,L-15.1,2.7,2.7);B(inside,shaft,-2.15,-2.02,.1,2.9,L-15,L-4.6);
      I("gate",-1.2,1.5,L-4.6,1.6,2.75);B(inside,shaft,-.4,-.26,.1,2.9,L-15,L-4.5);vend("vendA",lime,-.24,L-2);B(inside,lime,.45,1.15,.13,1.9,L-2.6,L-2.03);I("lightbox",.8,1.05,L-1.985,.66,1.66);
      I("passage",1.05,1.5,L-15.1,2.3,2.7);I("shelfA",3.5,1.5,L-5.6,2.7,2.75);B(inside,shellDark,2.1,4.85,.1,2.9,L-5.8,L-5.62);I("shelfB",4.78,1.45,L-3.9,3.2,2.6,-pi/2);I("shelfA",2.06,1.3,L-4.3,2.4,2.3,-pi/2);B(inside,shellDark,2.07,2.13,.1,2.45,L-5.6,L-3.1);I("shelfC",1.95,1.4,L-9.6,5.2,2.55,-pi/2*.0+pi/2*-1);B(inside,shellDark,1.96,2.04,.1,2.9,L-12.2,L-7.02);
      I("fridge",2.95,1.2,L-5.2,1.05,2.1);B(inside,m.steel,2.43,3.47,.13,2.27,L-5.6,L-5.25);B(inside,counter,3.5,4.6,.13,1.05,L-4.6,L-4.2);I("shelfB",4.05,.62,L-4.18,1.1,.9);I("cartons",3.35,.68,L-3.1,1.3,1.05);B(inside,card,2.71,3.99,.13,1.2,L-3.8,L-3.15);stack(2.1,L-2.7,[2,1]);
      I("redfridge",4.4,1.2,L-2.2,.8,2.1);B(inside,black,4,4.8,.13,2.25,L-3,L-2.25);for(let i=0;i<9;i++)B(inside,i%2?red:yellow,2+i*.31,2.24+i*.31,2.35-.06*(i%3),2.62,L-3.2,L-3.18);
      B(inside,wood,2.5,3.7,.13,1.15,L-1.9,L-1.4);I("shelfC",3.1,.66,L-1.36,1.16,1);stack(2.55,L-2.35,[2,2,1]);stack(3.7,L-4.05,[2,2,2]);
      for(const[x,z]of[[2.5,L-1.2],[3.5,L-1.6],[4.4,L-1.1],[2.9,L-2.6]]){I("goods",x,2.42,z,.95,.62);I("goods",x,2.42,z-.03,.95,.62,pi);}
      lamps(-3.5,L-14,L-1);lamps(1.4,L-14,L-1);lamps(2.7,L-6,L-1,warm);lamps(3.7,L-6.5,L-1,warm);
    }else if(n===5){
      // A drinks machine, a lit poster over a grey dado, and the convenience store open to the front.
      vend("vendB",blue,-4.25,L-1.1);B(inside,dado,-3.6,-1.75,.1,1.05,L-.9,L-.7);B(inside,shaft,-3.6,-1.75,1.05,2.75,L-.95,L-.75);I("lightbox",-2.75,1.78,L-.72,1.2,1.62);for(const s of[-1,1])B(inside,steelDark,-2.75+s*.63-.03,-2.75+s*.63+.03,.95,2.62,L-.76,L-.68);B(inside,red,-2,-1.86,.5,.95,L-.68,L-.54);
      I("shelfA",-.2,1.5,L-7.5,3.2,2.75);I("shelfC",3.4,1.5,L-7.5,3,2.75);I("passage",-4.1,1.5,L-15.1,1.6,2.7);I("shelfB",4.79,1.45,L-4.4,4.6,2.5,-pi/2);
      B(inside,counter,-1.2,1.2,.13,1.02,L-4.7,L-4);I("shelfB",0,.6,L-3.98,2.3,.84);B(inside,black,-.4,0,1.02,1.35,L-4.5,L-4.2);I("redfridge",2.4,1.15,L-4.6,.95,2);B(inside,red,1.93,2.87,.13,2.16,L-5.3,L-4.65);I("shelfA",3.9,.72,L-3,1.5,1.15);B(inside,counter,3.15,4.65,.13,1.3,L-3.6,L-3.05);
      B(inside,yellow,-1.7,4.8,2.62,2.68,L-1.1,L-1.02);B(inside,lime,-1.7,4.8,2.52,2.62,L-1.1,L-1.02);for(const x of[-.6,1.4,3.4])lamps(x,L-7,L-1.4);lamps(-4.1,L-14,L-2);
    }else{
      // Coffee counter, snack cabinet, a tall lit panel, a closed shutter, the passage to the turnstiles, a glazed shop.
      I("cafe",-3.45,1.5,L-4.2,2.8,2.75);B(inside,wood,-4.7,-2.3,.13,1.08,L-3.4,L-2.8);B(inside,counter,-4.75,-2.25,1.08,1.13,L-3.45,L-2.75);for(const x of[-4.3,-3.5,-2.7]){F.tube(inside,black,x,.13,.75,L-2.2,.03);F.tube(inside,wood,x,.75,.8,L-2.2,.18);F.beam(inside,warm,[x,2.3,L-3],[x,2.42,L-3],.14);}
      B(inside,shaft,-2.05,-1.95,.1,2.9,L-5,L-1);I("shelfC",-1.45,1.5,L-5,1,2.7);I("redfridge",-1.5,1.12,L-3.7,.85,1.95);B(inside,red,-1.92,-1.08,.13,2.1,L-4.4,L-3.75);
      B(inside,steelDark,-.95,0,.1,2.75,L-1.5,L-1.12);I("lightbox",-.47,1.5,L-1.08,.82,2.3);I("shutter",1.2,1.45,L-4.4,2.3,2.6);B(inside,shaft,2.36,2.44,.1,2.9,L-5,L-4.2);
      I("passage",3.05,1.5,L-13,1.3,2.7);I("fridge",4.3,1.15,L-1.7,.9,2.05);B(inside,m.steel,3.85,4.78,.13,2.2,L-2.5,L-1.75);I("shelfB",3.79,1.3,L-4,3,2.3,-pi/2);
      B(inside,kit.amber,.45,2,2.36,2.6,L-1.2,L-1.16);lamps(-3.5,L-4,L-1,warm);lamps(1,L-4.2,L-1);lamps(3,L-12,L-1);
    }
    // Boards. The gallery floor lies at 3.4 m; the board of Pier 4 is a narrow strip below it.
    const plank=(name,y0,y1,z)=>{B(signs,steelDark,-4.92,4.92,y0-.02,y1+.02,z-.14,z-.01);boards(F,name,0,(y0+y1)/2,z,9.8,y1-y0);};
    if(n===4){plank("four",2.76,3.35,L+.12);for(const[name,x]of[["sok",-2.95],["yung",1.2]]){boards(F,name,x,2.52,L-1.2,1.12,.35);B(signs,steelDark,x-.57,x+.57,2.34,2.7,L-1.26,L-1.21);}}
    else{const k=n===5?["five","under5"]:["six","under6"];plank(k[0],2.92,3.86,L+.14);plank(k[1],2.44,2.88,L+.2);for(const x of[-3.6,-1.2,1.2,3.6]){F.beam(signs,black,[x,4.05,L+.1],[x,4.2,L+.75],.05);B(signs,black,x-.13,x+.13,4.02,4.18,L+.7,L+.8);}}
    // Punched sheets come in framed pieces, with notices and posters hung on them.
    const c=A[n].cut,wall=(x0,x1,z)=>{const N=Math.max(1,Math.round((x1-x0)/1.22));for(let j=0;j<=N;j++)B(signs,ring,x0+(x1-x0)*j/N-.03,x0+(x1-x0)*j/N+.03,.1,A.top+.9,z-.03,z+.05);for(const y of[.12,1.45,2.9,4.4,5.9,7.4,8.9,10.4])B(signs,ring,x0,x1,y-.03,y+.03,z-.03,z+.05);};
    const a0=-c*A.half,a1=-c*4.9;wall(Math.min(a0,a1),Math.max(a0,a1),L+.05);
    if(n===5){const x=5.62;wall(4.9,6.4,L+.05);I("adA",x,3.3,L+.13,1.35,1);I("adB",x,2.2,L+.13,1.35,1.05);B(signs,aqua,x-.62,x+.62,.78,1.5,L+.06,L+.14);I("timetable",x-.28,1.14,L+.18,.5,.6);I("timetable",x+.3,1.14,L+.18,.5,.6);}
    const px=-c*6.9;I("adA",px,3.6,L+.13,2.5,1.25);I("adB",px,2.15,L+.13,2.5,1.2);for(const d of[-.62,.62]){B(signs,aqua,px+d-.5,px+d+.5,.72,1.44,L+.06,L+.14);I("timetable",px+d,1.08,L+.18,.86,.6);}
    if(n>4)for(const x of n===5?[-1.9,1.75]:[-.05,3.35]){B(signs,aqua,x-.36,x+.36,.45,2.05,L+1.95,L+2.03);I("timetable",x,1.24,L+2.07,.58,1.36);for(const d of[-.24,.24]){F.beam(signs,aqua,[x+d,.05,L+1.99],[x+d,.45,L+1.99],.05);B(signs,aqua,x+d-.1,x+d+.1,.04,.08,L+1.88,L+2.1);}}
  }

  // ---- Stairs outside the last bay: treads, stringers, railings with upright bars and a roof on posts
  const treads=mat("#a29d92",.9,0),bars=kit.balusters;
  for(const n of[4,5,6]){
    const F=K.piers[n],o=A[n],h=A.half,g1=o.glass+o.bay*o.bays,dark=n===5,N=21,z0=g1+1.3,z1=g1+8,y0=3.5,skin=dark?steelDark:m.white;
    for(const s of[-1,1]){
      const x0=h+.12,x1=h+2.35,at=t=>[y0+(.1-y0)*t,z0+(z1-z0)*t];
      for(let i=0;i<N;i++){const[y,z]=at((i+.5)/N);F.B(base,treads,s*(x0+.08),s*(x1-.08),y-.1,y+.08,z-.17,z+.17);F.B(base,skin,s*(x0+.08),s*(x1-.08),y-.12,y+.03,z+.14,z+.17);}
      F.B(base,m.slab,s*(h-.2),s*x1,3.2,3.5,g1-.3,z0+.2);
      for(const x of[x0,x1]){F.beam(base,skin,[s*x,y0-.12,z0],[s*x,.02,z1],.07,.34);
        const up=(d,k,w)=>F.beam(base,k,[s*x,y0+d,z0],[s*x,.1+d,z1],w);up(1.02,m.steel,.06);up(.2,m.steel,.035);F.face(base,bars,[s*x,y0+.2,z0],[s*x,.3,z1],[s*x,1.1,z1],[s*x,y0+1,z0]);
        for(let j=0;j<=4;j++){const[y,z]=at(j/4);F.beam(base,m.steel,[s*x,y,z],[s*x,y+1.02,z],.05);}}
      F.beam(base,m.steel,[s*x1,3.5+1.02,g1-.3],[s*x1,3.5+1.02,z0],.06);F.face(base,bars,[s*x1,3.6,g1-.3],[s*x1,3.6,z0],[s*x1,4.5,z0],[s*x1,4.5,g1-.3]);
      // Roof: thin sheet on rafters and four pairs of posts.
      const top=t=>[6.75-3.35*t,g1-.2+9.4*t],[ya,za]=top(0),[yb,zb]=top(1);
      F.face(base,dark?steelDark:m.sheet,[s*(x0-.1),ya,za],[s*(x1+.25),ya,za],[s*(x1+.25),yb,zb],[s*(x0-.1),yb,zb]);for(const x of[x0,x1+.2])F.beam(base,skin,[s*x,ya-.1,za],[s*x,yb-.1,zb],.08,.2);
      for(let j=0;j<=8;j++){const[y,z]=top(j/8);F.beam(base,skin,[s*x0,y-.08,z],[s*(x1+.2),y-.08,z],.07,.12);}
      for(const t of[.06,.36,.66,.95]){const[y,z]=top(t);F.beam(base,skin,[s*x1,Math.max(.0,at((z-z0)/(z1-z0))[0]>3.5?3.2:Math.max(0,at((z-z0)/(z1-z0))[0])),z],[s*x1,y-.1,z],.11);}
    }
  }
  {
    // Pier 5, east corner: a round concrete landing on a column, two machines below it (February 2026).
    const F=K.piers[5],h=A.half,x=h-.9,z=F.L-1.2,r=2.35,ringOf=(q,n=40)=>Array.from({length:n},(_,i)=>[x+q*Math.cos(i/n*2*pi),z+q*Math.sin(i/n*2*pi)]);
    F.slab(base,m.concrete,ringOf(r),3.5,.42);F.slab(base,m.concrete,ringOf(r-.35),3.3,.2);F.tube(base,cream,x,.0,3.4,z,.52,.52,28);F.slab(base,m.white,ringOf(r+.05),3.86,.12);
    const p=ringOf(r-.1,36);p.forEach((a,i)=>{const b=p[(i+1)%36];if(Math.hypot(a[0],a[1])<0)return;for(const y of[4.3,4.6,4.95])F.beam(base,m.steel,[a[0],y,a[1]],[b[0],y,b[1]],y>4.9?.06:.03);if(i%3===0)F.beam(base,m.steel,[a[0],3.95,a[1]],[a[0],4.95,a[1]],.05);F.face(base,bars,[a[0],3.98,a[1]],[b[0],3.98,b[1]],[b[0],4.95,b[1]],[a[0],4.95,a[1]]);});
    for(const[name,k,dx]of[["vendA",yellow,1.25],["vendB",blue,2.4]]){F.B(base,k,x+dx-.5,x+dx+.5,.02,2,z+.5,z+1.3);shop(F,name,x+dx,1.02,z+1.34,1,1.9,0,base);shop(F,name==="vendA"?"adB":"adA",x+dx-.54,1.25,z+.9,.72,1.1,-pi/2,base);}
  }

  // ---- Painted figures on the posts of the covered way: rings and seals on the pink ones, hexagons and cogs on the green
  {
    const figs=sheet(1024,256,{ringA:[0,0,252,252],seal:[256,0,252,252],hex:[512,0,252,252],cog:[768,0,252,252]},{
      ringA(c,w){c.strokeStyle="#8fc3cc";c.lineWidth=w*.13;c.beginPath();c.arc(w/2,w/2,w*.32,0,7);c.stroke();},
      seal(c,w){c.strokeStyle="#f2e6e2";c.lineWidth=w*.05;for(const r of[.45,.36]){c.beginPath();c.arc(w/2,w/2,w*r,0,7);c.stroke();}c.fillStyle="#f2e6e2";c.beginPath();c.arc(w/2,w/2,w*.3,0,7);c.fill();c.strokeStyle="#c8574a";c.lineWidth=w*.035;for(const[a,b,d,e]of[[.34,.4,.66,.4],[.5,.27,.5,.5],[.36,.54,.64,.54],[.42,.54,.36,.7],[.58,.54,.64,.7],[.34,.32,.42,.32],[.58,.32,.66,.32]]){c.beginPath();c.moveTo(w*a,w*b);c.lineTo(w*d,w*e);c.stroke();}},
      hex(c,w){c.strokeStyle="#b08a68";c.lineWidth=w*.1;c.beginPath();for(let i=0;i<=6;i++)c.lineTo(w*(.5+.38*Math.cos(i*pi/3)),w*(.5+.38*Math.sin(i*pi/3)));c.stroke();},
      cog(c,w){c.fillStyle="#9b7355";for(let i=0;i<10;i++){c.save();c.translate(w/2,w/2);c.rotate(i*pi/5);c.fillRect(-w*.07,-w*.47,w*.14,w*.2);c.restore();}c.beginPath();c.arc(w/2,w/2,w*.34,0,7);c.fill();c.globalCompositeOperation="destination-out";c.beginPath();c.arc(w/2,w/2,w*.19,0,7);c.fill();c.globalCompositeOperation="source-over";}
    },0,true),flat={p:(x,y,z)=>[x,y,z],r:0},r3=hk.rng(8941);
    const deco=(x,z,w,rot,pink)=>{for(const[t,dx,dz]of[[0,0,1],[pi/2,1,0],[pi,0,-1],[-pi/2,-1,0]])for(let j=0;j<4;j++){if(r3()<.42)continue;const y=1.05+j*.76+r3()*.4,k=w*(.62+.36*r3()),a=rot+t,name=pink?(r3()<.5?"ringA":"seal"):(r3()<.5?"hex":"cog");figs(flat,name,x+Math.sin(a)*(w/2+.006),y,z+Math.cos(a)*(w/2+.006),k,k,a,signs);}};
    kit.posts.forEach(([x,z,w,rot,pink])=>deco(x,z,w,rot,pink));
  }

  // ---- East of Pier 5: four wide steps up to the trees, a white curved planter beside them, a stone one behind (2026)
  {
    const F=K.piers[5],L=F.L,B=F.B,white=mat("#d9d4c8",.85,.0),stone=mat("#97938a",.95,0),slat=mat("#7a5c43",.85,0),tread=mat("#a7806f",.9,0),line=mat("#c2a45a",.8,0);
    const back=[[14.5,L+9.4],[16,L+4.6],[62,L+4.6],[62,L+11.5],[14.5,L+11.5]];
    for(let i=0;i<4;i++){const d=i*.55;F.slab(base,tread,back.map(([x,z],j)=>j===0||j===4?[x-1.65+d,z]:j===1?[x-1.65+d,z-0]:[x,z]),i*.15-.02,.15);F.beam(base,m.concrete,[14.5-1.62+d,i*.15+.135,L+11.5],[14.5-1.62+d,i*.15+.135,L+9.4],.05,.07);F.beam(base,m.concrete,[14.5-1.62+d,i*.15+.135,L+9.4],[16-1.62+d,i*.15+.135,L+4.6],.05,.07);}
    // The planter: a wall that swells from half a metre to a metre and a half as it curls round.
    const arc=[...Array.from({length:41},(_,i)=>{const t=i/40,a=pi*(1.28-.78*t);return[18.2+4.3*Math.cos(a)*(1+.5*t),L+5.3-2.2*Math.sin(a),.75+.85*Math.sin(Math.min(1,t*1.4)*pi/2)];}),...Array.from({length:10},(_,i)=>[18.2+(i+1)*1.1,L+3.1+.09*(i+1)*(i+1)*.12,1.6-.05*(i+1)])],last=arc.length-1;
    arc.slice(1).forEach((b,i)=>{const a=arc[i];for(const d of[0,.28]){F.face(base,white,[a[0],0,a[1]+d],[b[0],0,b[1]+d],[b[0],b[2],b[1]+d],[a[0],a[2],a[1]+d]);}F.face(base,white,[a[0],a[2],a[1]],[b[0],b[2],b[1]],[b[0],b[2],b[1]+.28],[a[0],a[2],a[1]+.28]);for(const y of[.16,.3])F.beam(base,line,[a[0],a[2]-y,a[1]-.01],[b[0],b[2]-y,b[1]-.01],.035,.02);});
    F.slab(base,m.soil,[...arc.map(q=>[q[0],q[1]+.2]),[arc[last][0],L+6.8],[arc[0][0]+.4,L+6.8]],.0,.95);B(base,white,arc[0][0]+.3,arc[last][0],.0,1.15,L+6.7,L+6.95);
    for(const[i,j]of[[0,0],[1,1]])K.grow.shrubs([F.p(16,1.05,L+5.8),F.p(19.4,1.35,L+4.8+i*.7),F.p(27.5,1.05,L+5)],{height:.75,seed:60+j});
    B(base,stone,20,60,.5,1.42,L+9.2,L+9.6);B(base,stone,20,20.4,.5,1.42,L+9.2,L+11.5);B(base,m.soil,20.3,60,.5,1.25,L+9.5,L+11.5);for(let x=20.1;x<60;x+=.24)B(base,slat,x,x+.17,1.42,1.9,L+9.36,L+9.42);
    K.grow.shrubs([F.p(21,1.3,L+10.3),F.p(40,1.3,L+10.4),F.p(59,1.3,L+10.3)],{height:.7,seed:63});
    // Lamp standards with two arms along the water.
    for(const x of[24,44]){const z=L+8;F.tube(base,m.grey,x,.55,5.6,z,.07);for(const s of[-1,1]){F.beam(base,m.grey,[x,5.2,z],[x+s*.8,5.55,z],.05);F.B(base,m.lamp,x+s*.95-.25,x+s*.95+.25,5.5,5.6,z-.12,z+.12);}}
  }

  // ---- Name of Discovery Bay in the segmented letters of its own mark, as strokes on a clear sheet
  const deco=(()=>{
    const G={D:[[[0,0],[0,1]],[[0,0],[.42,.06],[.62,.3],[.62,.7],[.42,.94],[0,1]]],I:[[[.12,0],[.12,1]]],S:[[[.55,.14],[.4,.02],[.16,.04],[.04,.2],[.1,.38],[.46,.58],[.56,.78],[.44,.96],[.18,.99],[.02,.86]]],C:[[[.6,.16],[.4,.01],[.16,.08],[.02,.32],[.02,.68],[.16,.92],[.4,.99],[.6,.84]]],O:[[[.32,0],[.08,.12],[0,.36],[0,.64],[.08,.88],[.32,1],[.56,.88],[.64,.64],[.64,.36],[.56,.12],[.32,0]]],V:[[[0,0],[.28,1],[.56,0]]],E:[[[.5,0],[.04,0],[.04,1],[.5,1]],[[.04,.42],[.42,.42]]],R:[[[.04,1],[.04,0],[.4,.02],[.54,.2],[.4,.42],[.04,.44]],[[.26,.44],[.56,1]]],Y:[[[0,0],[.28,.44],[.56,0]],[[.28,.44],[.28,1]]],B:[[[.04,1],[.04,0],[.36,.02],[.5,.2],[.36,.42],[.04,.44]],[[.36,.42],[.58,.6],[.54,.9],[.32,1],[.04,1]]],A:[[[0,1],[.06,.24],[.28,0],[.5,.24],[.56,1]],[[.04,.6],[.52,.6]]]};
    const say=(c,s,x,y,size,front)=>{for(const q of s){for(const path of G[q]){for(const[k,w,dash]of[[front[1],.17,[]],[front[0],.12,[size*.075,size*.022]]]){c.strokeStyle=k;c.lineWidth=size*w;c.setLineDash(dash);c.lineJoin="round";c.beginPath();path.forEach(([a,b])=>c.lineTo(x+a*size*.9,y+b*size));c.stroke();}}x+=size*({I:.36,V:.62,Y:.62,E:.6}[q]??.72);}c.setLineDash([]);return x;};
    return (g,F,p,w,h,r,front)=>{
      const map=hk.canvas(1024,512,(c,W,H)=>{say(c,"D",24,34,232,front);say(c,"ISCOVERY",196,66,166,front);say(c,"B",620,262,232,front);say(c,"AY",776,296,176,front);text(c,"愉景灣",330,376,170,front[0],{font:CJK,weight:600,stroke:front[1]});}),o=new T.Mesh(new T.PlaneGeometry(w,h),mat("#ffffff",.45,.25,{map,transparent:true,depthWrite:false}));
      o.position.set(...p);o.rotation.y=r;g.add(o);
    };
  })();
  // The green board of Park Island: palm leaves, white characters and the pier's number in a red disc (2008).
  const island=(F,x,y,z,w,h)=>{
    const map=hk.canvas(1536,592,(c,W,H)=>{
      fill(c,grade(c,0,0,W,H,[[0,"#0d4a26"],[.5,"#0a3a1f"],[1,"#125c2e"]]),0,0,W,H);const r=hk.rng(9860);
      for(let i=0;i<34;i++){const x0=r()*W,y0=r()*H,a=r()*2*pi,l=240+r()*260,bend=(r()-.5)*1.5,k=`rgba(${20+r()*40|0},${96+r()*78|0},${44+r()*30|0},${.35+.4*r()})`,rib=t=>{const q=a+bend*t;return[x0+Math.cos(q)*l*t,y0+Math.sin(q)*l*t,q+bend*t*.6];};c.fillStyle=k;c.strokeStyle=k;c.lineWidth=4;c.beginPath();for(let t=0;t<=1.001;t+=.1)c.lineTo(...rib(t).slice(0,2));c.stroke();
        for(let j=1;j<16;j++){const t=j/16,[px,py,q]=rib(t);for(const s of[-1,1]){const len=l*(.42-.2*Math.abs(t-.45))*(.8+.4*r()),d=q+s*(.95-.5*t)+(r()-.5)*.16,mx=px+Math.cos(d)*len*.5,my=py+Math.sin(d)*len*.5,ex=px+Math.cos(d-s*.22)*len,ey=py+Math.sin(d-s*.22)*len,w=11*(1-.4*t),nx=-Math.sin(d)*w,ny=Math.cos(d)*w;c.beginPath();c.moveTo(px,py);c.quadraticCurveTo(mx+nx,my+ny,ex,ey);c.quadraticCurveTo(mx-nx,my-ny,px,py);c.fill();}}}
      text(c,"珀麗灣",W*.4,H*.3,H*.2,"#24343a",{font:CJK,weight:600,stroke:"#f1f4ee"});text(c,"PARK ISLAND",W*.37,H*.56,H*.11,"#24343a",{weight:500,stroke:"#f1f4ee"});
      c.fillStyle="#f3f4f0";c.beginPath();c.arc(W*.74,H*.36,H*.255,0,7);c.fill();c.fillStyle="#d5372b";c.beginPath();c.arc(W*.74,H*.36,H*.225,0,7);c.fill();text(c,"2",W*.74,H*.375,H*.42,"#f6f6f2");
    });
    const o=new T.Mesh(new T.PlaneGeometry(w,h),mat("#ffffff",.7,.02,{map}));o.position.set(...F.p(x,y,z));o.rotation.y=F.r;signs.add(o);F.B(signs,steelDark,x-w/2,x+w/2,y-h/2,y+h/2,z-.12,z-.015);
  };
  return {boards,island,deco};
};
