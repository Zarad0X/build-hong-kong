// Far East Finance Centre, near: mullions, rails, shops, the entrance hall, bridges and roof plant.
// Lettering is what photographs show (Drake Street March 2025, Harcourt Road March 2022, the building's own sign 2012); every other sign stays blank.
window.FarEastFinanceClose=k=>{
  const clad=k.clad,{over,rgb,paint,NET,WORLD,ownUniforms,NORTH,T,hk,K,M,sides,walls,spansOf,bridgeWalls,tower,podium,bridges,roof,alu,low,shops,std,face,block,wall,beam,DOOR,BANK,B_,B,H,spans,BZ}=k;
  const lit=(color,glow=.5,more={})=>std(color,.8,0,{emissive:color,emissiveIntensity:glow,...more});
  const see=std("#1a2422",.06,.1,{transparent:true,opacity:.22,depthWrite:false}),smoke=std("#8b7a66",.2,.2,{transparent:true,opacity:.42,depthWrite:false,side:T.DoubleSide});
  const lamp=new T.MeshBasicMaterial({color:"#fff3dc"}),steel=std("#b5b1a9",.4,.3),black=std("#1b1a19",.5),edge_=k.clad.metal(std("#6a5b4f",.75),{sky:"#7d6f63",town:"#6b5c50",matte:.3}),kerb=std("#9d9a92",.9),groove=std("#8f7d6b",.8),shadow=std("#66543f",.9);
  const picture=(w,h,paint,more={})=>std("#fff",.45,0,{map:hk.canvas(w,h,paint),...more});
  // A picture on a wall between s0 and s1; the wall runs right to left when seen from outside.
  const poster=(g,w,m,s0,s1,y0,y1,d)=>{const o=new T.Mesh(new T.PlaneGeometry(s1-s0,y1-y0),m);o.position.set(...w.at((s0+s1)/2,(y0+y1)/2,d));o.rotation.y=Math.atan2(w.n[0],w.n[1]);g.add(o);return o;};

  // ---- Tower: mullions run from the podium to the crest; two rails and a shadow gap between storeys, one thin transom.
  const fin=(g,w,x,y0,y1,o)=>{
    const m=alu[w.side];
    for(const [a,b] of [[-.036,-.008],[.008,.036]])w.pane(g,m,x+a,x+b,y0,y1,0);
    w.pane(g,groove,x-.008,x+.008,y0,y1,-.02);
    for(const [e,f] of [[-.036,1],[.036,-1]]){const q=[w.at(x+e,y0,0),w.at(x+e,y0,o),w.at(x+e,y1,o),w.at(x+e,y1,0)];face(g,m,f>0?q:q.reverse());}
  };
  // On the podium they are deep: two narrow flats standing 8 cm off the wall, between them a groove that glows orange (03.jpg, 2025).
  const copper=std("#94745a",.4,.4),flank=k.clad.metal(std("#b3a091",.42,.35),{sky:"#d8cabd",town:"#8f7f72",matte:.4}),mull=(g,w,x,y0,y1,o)=>{
    const m=alu[w.side],out=.07;
    for(const [a,b] of [[-.05,-.019],[.019,.05]])w.pane(g,m,x+a,x+b,y0,y1,out);
    w.pane(g,copper,x-.019,x+.019,y0,y1,.045);for(const [e,f] of [[-.019,1],[.019,-1]]){const q=[w.at(x+e,y0,.045),w.at(x+e,y0,out),w.at(x+e,y1,out),w.at(x+e,y1,.045)];face(g,copper,f>0?q:q.reverse());}
    for(const [e,f] of [[-.05,1],[.05,-1]]){const q=[w.at(x+e,y0,out),w.at(x+e,y0,o),w.at(x+e,y1,o),w.at(x+e,y1,out)];face(g,flank,f>0?q:q.reverse());}
  };
  // A frame that gets finer than a pixel shows what the glass beside it shows, net and all, so that it neither glitters nor breaks up.
  for(const s of "NSEW")over(alu[s],"far-lines-"+s,`${paint(s,false)}${NET}c=mix(mix(c,frame,max(bars,rail)),dim,gap);
      bool glass_=hkPos.y>14.7&&hkPos.y<160.3&&${s==="N"||s==="S"?"abs(hkPos.x)<18.93&&abs(hkPos.z)<11.95":"abs(hkPos.z)<11.6&&abs(hkPos.x)<19.3"}&&!((k==10.||k==26.)&&f<2.3);
      outgoingLight=mix(outgoingLight,(glass_?c:${rgb("#b0966f")})*fDay,glass_?tiny:.7*smoothstep(.07,.25,min(px.x,px.y)));`,WORLD,ownUniforms);
  const o=K.out,rnd=hk.rng(311);
  for(const w of sides){
    const m=alu[w.side];
    for(let i=0;i<=w.n0;i++)fin(tower,w,w.a+i*w.bay,K.pod,K.crest,o);
    for(let n=0;n<=K.storeys;n++){
      const y=K.base+n*K.storey;
      w.bar(tower,m,w.a,w.b,y-.12,y-.085,o,o+.03,false);w.bar(tower,m,w.a,w.b,y+.085,y+.12,o,o+.03,false);w.pane(tower,shadow,w.a,w.b,y-.085,y+.085,o-.02);
      if(n<K.storeys)w.bar(tower,m,w.a,w.b,y+2.25,y+2.31,o,o+.035,false);
    }
    // A few top-hung sashes stand open. Which ones is not the same on any two photographs.
    for(let n=0;n<(w.n0>30?6:3);n++){
      const y=K.base+Math.floor(1+rnd()*39)*K.storey+2.33,x=w.a+Math.floor(rnd()*w.n0)*w.bay+.05,x1=x+w.bay-.1,y1=y+1.0,d=.26;
      w.pane(tower,groove,x,x1,y,y1,o+.006);
      face(tower,low[w.side],[w.at(x1,y+.04,o+d),w.at(x,y+.04,o+d),w.at(x,y1,o+.02),w.at(x1,y1,o+.02)]);
      for(const e of [x,x1])for(const q of [0,1]){const p=[w.at(e,y+.04,o+d),w.at(e,y1,o+.02),w.at(e,y+.04,o)];face(tower,m,q?p.reverse():p);}
    }
  }

  // ---- Podium: the same grid, the ledge of small sheet panels over the first floor, some of them louvred, and the rail round the roof
  for(const {w,a,b,n,bay,from} of spansOf){
    const m=alu[w.side],shaft=w.i===22,o=K.flush;
    for(let i=0;i<=n;i++){
      const x=a+i*bay;if(shaft)mull(podium,w,x,4.29,K.pod,o);else{if(!from&&w.i!==NORTH)mull(podium,w,x,4.29,5.9,o);mull(podium,w,x,8.97,K.pod,o);}
      if(!from&&!shaft&&i%2===0&&i&&i<n)w.bar(podium,steel,x-.012,x+.012,5.9,8.5,-.22,-.2,true,false); // butt joints of the shop windows
      if(i<n&&!shaft){
        const x0=x+.07,x1=x+bay-.07,vent=rnd()<.16;                    // framed panel, or louvres in its place
        if(vent){w.pane(podium,black,x0,x1,8.62,8.9,-.012);for(let j=0;j<4;j++){const y=8.64+j*.07;face(podium,m,[w.at(x1,y,.03),w.at(x0,y,.03),w.at(x0,y+.05,-.01),w.at(x1,y+.05,-.01)]);}}
        else{face(podium,m,[w.at(x1,8.6,.05),w.at(x0,8.6,.05),w.at(x0,8.92,-.005),w.at(x1,8.92,-.005)]);face(podium,M.recess,[w.at(x0,8.6,.05),w.at(x1,8.6,.05),w.at(x1,8.6,-.02),w.at(x0,8.6,-.02)]);}
      }
    }
    for(const [y0,y1,d] of [[4.29,4.37,.018],[5.78,5.9,.018],[8.5,8.56,.018],[10.35,10.51,.018],[10.57,10.72,.018],[13.3,13.38,.018]])if(y0>=(from||0))w.bar(podium,m,a,b,y0,y1,-.1,d,false);
    w.bar(podium,m,a-.4,b+.4,14.47,K.pod-.01,-.02,.05,true);
  }
  for(const w of walls){
    if(w.L<2.6||[1,2,20,21,22,23,24].includes(w.i))continue;
    const n=Math.max(1,Math.round(w.L/1.98)),d=-.22;
    for(let i=0;i<=n;i++){const s=Math.min(w.L-.25,Math.max(.25,i*w.L/n));w.bar(podium,steel,s-.02,s+.02,K.pod,15.42,d-.02,d+.02,true,false);}
    w.bar(podium,steel,.2,w.L-.2,15.39,15.44,d-.03,d+.03);w.pane(podium,smoke,.25,w.L-.25,K.pod+.12,15.36,d);
  }

  // ---- First-floor windows on Drake Street. The pictures of food are drawn here, not copied.
  const song='"Songti TC","Noto Serif TC",serif',hei='"PingFang TC","Noto Sans TC",sans-serif';
  const say=(c,text,x,y,size,color,font,align="center",weight=700)=>{c.font=`${weight} ${size}px ${font}`;c.fillStyle=color;c.textAlign=align;c.textBaseline="middle";c.fillText(text,x,y);};
  const arial="Arial,Helvetica,sans-serif",script="Georgia,serif";
  // Raised letters on a wall, with their shadow on it; `lit_`: they shine by themselves.
  const sign=(g,w,text,s0,s1,y0,y1,font,weight,lit_=0,d=.085)=>{
    const px=1536,ph=Math.round(px*(y1-y0)/(s1-s0));
    for(const [color,e,dx,op] of [["#1c0d06",d-.03,.03,.5],["#f4f3ef",d,0,1]]){
      const map=hk.canvas(px,ph,(c,W,Hh)=>{c.font=`${weight} ${Math.round(Hh*1.36)}px ${font}`;c.textBaseline="alphabetic";c.textAlign="center";c.fillStyle=color;const m=c.measureText(text),up=m.actualBoundingBoxAscent,low=m.actualBoundingBoxDescent;c.translate(W/2,0);c.scale(W/m.width,Hh/(up+low));c.fillText(text,0,up);});
      poster(g,w,std("#fff",.5,0,{map,transparent:true,opacity:op,depthWrite:false,alphaTest:.02,...(lit_&&dx===0?{emissive:"#ffffff",emissiveMap:map,emissiveIntensity:lit_}:{})}),s0-dx,s1-dx,y0-dx,y1-dx,e);
    }
  };
  // Food drawn for this model, dense and up to the edges as on the film of 2025.
  const pen=(c,r)=>{
    const ink=(w=3,col="#6b3a1c")=>{c.strokeStyle=col;c.lineWidth=w;c.stroke();},oval=(x,y,a,b,t,f)=>{c.beginPath();c.ellipse(x,y,a,b,t,0,7);c.fillStyle=f;c.fill();};
    const ball=(x,y,q,a,b)=>{const g=c.createRadialGradient(x-q*.3,y-q*.35,q*.1,x,y,q);g.addColorStop(0,"#fff0b4");g.addColorStop(.45,a);g.addColorStop(1,b);oval(x,y,q,q*.94,0,g);ink();c.strokeStyle="#ffffff77";c.lineWidth=q*.09;c.beginPath();c.arc(x,y,q*.66,3.6,4.7);c.stroke();};
    return {ink,oval,ball,
      sausage(x,y,q){oval(x,y,q,q*.92,.3,"#b1434c");ink(3,"#7d2630");for(let i=0;i<46;i++){const a=r()*6.3,k=Math.sqrt(r())*q*.86;oval(x+k*Math.cos(a),y+k*Math.sin(a)*.9,q*(.04+.06*r()),q*.05,r()*3,r()<.6?"#e6b0ab":"#8f2e39");}},
      tart(x,y,q,t=0){c.save();c.translate(x,y);c.rotate(t);c.beginPath();for(let i=0;i<=96;i++){const a=i/96*6.283,k=q*(1+.045*Math.abs(Math.sin(i*.75)));c.lineTo(k*Math.cos(a),k*.62*Math.sin(a));}c.fillStyle="#dda14b";c.fill();ink(4);for(let i=0;i<24;i++){const a=i/24*6.283;c.beginPath();c.moveTo(q*.82*Math.cos(a),q*.5*Math.sin(a));c.lineTo(q*1.0*Math.cos(a),q*.62*Math.sin(a));ink(3,"#a76a2499");}
        const g=c.createRadialGradient(-q*.2,-q*.1,q*.05,0,0,q*.8);g.addColorStop(0,"#fff6a8");g.addColorStop(.5,"#f8cf35");g.addColorStop(1,"#d9921c");oval(0,-q*.03,q*.78,q*.44,0,g);ink(3,"#a76a24");oval(-q*.22,-q*.17,q*.26,q*.06,-.2,"#fffbe0cc");c.restore();},
      pineapple(x,y,q){oval(x,y+q*.42,q*1.02,q*.34,0,"#e9e2c8");ink();oval(x,y+q*.34,q*.98,q*.2,0,"#8fae55");c.save();c.beginPath();c.ellipse(x,y,q,q*.66,-.12,0,7);const g=c.createLinearGradient(x,y-q*.6,x,y+q*.6);g.addColorStop(0,"#f1bf66");g.addColorStop(1,"#c0792d");c.fillStyle=g;c.fill();ink(4);c.clip();c.strokeStyle="#8d5120";c.lineWidth=5;for(let i=-5;i<6;i++){c.beginPath();c.moveTo(x+i*q*.3-q*.6,y-q*.7);c.lineTo(x+i*q*.3+q*.5,y+q*.7);c.moveTo(x+i*q*.3+q*.6,y-q*.7);c.lineTo(x+i*q*.3-q*.5,y+q*.7);c.stroke();}c.restore();},
      bowl(x,y,q){oval(x,y,q,q*.8,0,"#7f3423");ink(4);oval(x,y-q*.05,q*.86,q*.64,0,"#ead9b4");for(let i=0;i<120;i++){const a=r()*6.3,k=Math.sqrt(r())*q*.78;oval(x+k*Math.cos(a),y-q*.05+k*Math.sin(a)*.72,q*(.05+.07*r()),q*.05,r()*3,["#fff6dd","#d9b679","#c96f55","#8fae55","#f3e2b8"][i%5]);}},
      cakes(x,y,q){for(let i=0;i<4;i++){oval(x+i*q*.52,y-i*q*.06,q*.62,q*.8,.35,i%2?"#eebd62":"#f3d28b");ink(3);oval(x+i*q*.52-q*.1,y-i*q*.06-q*.1,q*.3,q*.5,.35,"#fbe7b4");}oval(x+q*2.05,y+q*.12,q*.22,q*.22,0,"#d2443c");},
      rolls(x,y,q){oval(x,y,q*1.5,q*1.1,-.5,"#d9892f");oval(x-q*.12,y-q*.12,q*1.36,q*.96,-.5,"#f7f3e8");for(let i=0;i<6;i++){c.save();c.translate(x-q*.75+i*q*.3,y+q*.35-i*q*.2);c.rotate(-.42);c.fillStyle=i%2?"#fdfaf0":"#eedfc0";c.beginPath();c.roundRect(-q*.55,-q*.13,q*1.1,q*.26,q*.1);c.fill();ink(2.5);c.strokeStyle="#5b3018";c.lineWidth=q*.05;c.beginPath();for(let j=0;j<7;j++)c.lineTo(-q*.45+j*q*.15,(j%2?-.08:.08)*q);c.stroke();c.restore();}},
      // a roast-pork bun split open on top, and a crescent roll
      charsiu(x,y,q){ball(x,y,q,"#f7efe0","#cbb48f");c.fillStyle="#8c2a22";c.beginPath();for(let i=0;i<10;i++){const a=i/10*6.283,k=q*(i%2?.16:.42);c.lineTo(x+k*Math.cos(a),y-q*.28+k*.7*Math.sin(a));}c.fill();},
      crescent(x,y,q){for(let i=0;i<7;i++){const a=-2.75+i*.4,w=q*(.2+.17*Math.sin(i/6*3.14));oval(x+q*.8*Math.cos(a),y+q*.62*Math.sin(a)+q*.5,w,q*.42*(.55+.45*Math.sin(i/6*3.14)),a+1.57,i%2?"#d98a2f":"#e9a548");ink(3);}},
      loaf(x,y,w,h){c.beginPath();c.roundRect(x-w*.62,y-h*.5,w,h,h*.24);c.fillStyle="#8a3f2a";c.fill();ink(4,"#5d2414");c.beginPath();c.roundRect(x-w*.12,y-h*.42,w*.66,h*.94,h*.22);c.fillStyle="#fbf7ea";c.fill();ink(5,"#5d2414");for(const [i,j] of [[.08,-.1],[.3,.1],[.18,.26],[.38,-.2]])oval(x+w*i,y+h*j,4,3,0,"#8a3f2a");}};
  };
  const blob=(c,x,y,q,fill,line)=>{c.beginPath();for(const i of [0,1]){c.moveTo(x+(i-.5)*q*1.1+q*.72,y);c.arc(x+(i-.5)*q*1.1,y,q*.72,0,7);}c.strokeStyle=line;c.lineWidth=10;c.stroke();c.fillStyle=fill;c.fill();};
  const bold=(c,text,x,y,size,color)=>{c.save();c.lineJoin="round";c.strokeStyle=color;c.lineWidth=size*.045;c.font=`900 ${size}px ${song}`;c.textAlign="center";c.textBaseline="middle";c.strokeText(text,x,y);c.restore();say(c,text,x,y,size,color,song,"center",900);};
  const bakery=picture(1536,556,(c,w,h)=>{
    c.fillStyle="#d3dcd7";c.fillRect(0,0,w,h);const r=hk.rng(8),p=pen(c,r);
    [..."自設工場・即場製作"].forEach((ch,i)=>bold(c,ch,122,82+i*49,43,"#7c2433"));
    p.sausage(292,150,62);p.sausage(408,96,64);p.sausage(378,182,74);for(let i=0;i<9;i++)p.oval(384+(r()-.5)*60,112+(r()-.5)*40,16,9,r()*3,"#3f8a3c");
    p.cakes(590,46,78);p.bowl(1038,20,148);p.tart(1378,84,126,.35);
    p.rolls(300,420,112);p.ball(596,430,62,"#f0b338","#b06a1b");p.ball(518,506,64,"#f3bf4b","#b06a1b");p.ball(436,560,60,"#f0b338","#b06a1b");
    p.tart(838,496,136);p.ball(1052,408,64,"#e89a2c","#a3571a");p.ball(1110,470,62,"#efad3a","#a3571a");p.ball(1172,528,62,"#e89a2c","#a3571a");p.pineapple(1382,440,132);p.charsiu(704,540,52);p.crescent(966,548,70);
    blob(c,574,268,98,"#eef6f2","#5fa79c");blob(c,972,268,98,"#eef6f2","#5fa79c");bold(c,"港囍",574,268,86,"#8a2436");bold(c,"烘焙",972,268,86,"#8a2436");
    p.loaf(778,252,166,128);for(let i=0;i<9;i++)p.oval(716+i*15,338+(i%2)*8,9,4,.6,"#c18a3a");
    say(c,"· Kong Hei Bakery ·",776,362,34,"#5d2414",script,"center",700);
    bold(c,"手工包",1300,226,62,"#7c2433");bold(c,"地道小食・特式午餐",1300,284,42,"#4e2a2c");
    c.strokeStyle="#5f736d";c.lineWidth=4;for(const x of [236,656,1072]){c.beginPath();c.moveTo(x,0);c.lineTo(x,h);c.stroke();}
  }),bank=walls[BANK];
  const at=x=>57.6-x,inB=x=>17.74-x,db=walls[B_];
  poster(podium,bank,bakery,at(33),at(26),5.93,8.47,o-.055);
  const snack=picture(768,484,(c,w,h)=>{ // the next two panes: a small sign, frosted film, the same food along the foot
    c.fillStyle="#3a332c";c.fillRect(0,0,w,h);const r=hk.rng(3),p=pen(c,r);for(let i=0;i<30;i++){c.fillStyle=i%2?"#5a4c3c":"#2a2520";c.fillRect(i*27,0,12,200);}for(const [x,y] of [[60,170],[300,180],[590,96],[690,150]])p.oval(x,y,9,7,0,"#fff3cf");
    c.fillStyle="#a6bfc4";c.fillRect(0,262,w,h);c.fillRect(384,196,w,h);
    blob(c,120,100,66,"#e9d265","#2c7a3e");blob(c,302,100,66,"#e9d265","#2c7a3e");bold(c,"港囍",112,100,56,"#b3292c");bold(c,"烘焙",310,100,56,"#2c6a35");p.loaf(212,88,104,82);say(c,"Kong Hei Bakery",212,158,20,"#e9d265",script,"center",700);
    c.fillStyle="#d3dcd7";c.fillRect(0,384,w,100);p.ball(150,470,46,"#f0b338","#b06a1b");p.ball(222,430,50,"#f3bf4b","#b06a1b");p.ball(292,404,40,"#f0b338","#b06a1b");p.rolls(520,440,72);p.rolls(690,448,72);
    c.strokeStyle="#5c7068";c.lineWidth=4;c.beginPath();c.moveTo(384,0);c.lineTo(384,h);c.stroke();
  });
  poster(podium,bank,snack,at(35.2),at(33.01),5.93,8.47,o-.055);
  const shade=std("#9fb7b5",.75),cream=std("#dfe5d8",.8);
  for(const [a,b,y] of [[40.5,43.6,6.3],[43.62,47.6,6.3],[47.62,51.6,6.3]])poster(podium,bank,shade,at(b),at(a),y,8.47,o-.055);
  const thai=picture(1024,512,(c,w,h)=>{ // the film of 2025; the drawings are ours, the green plate's text cannot be read and stays blank
    const r=hk.rng(21),path=(pts,lw,col)=>{c.beginPath();c.moveTo(...pts[0]);for(const q of pts.slice(1))q.length===2?c.lineTo(...q):q.length===4?c.quadraticCurveTo(...q):c.bezierCurveTo(...q);c.strokeStyle=col;c.lineWidth=lw;c.lineCap=c.lineJoin="round";c.stroke();};
    c.fillStyle="#d8e3a4";c.fillRect(0,0,w,h);c.fillStyle="#cfe9e0";c.fillRect(214,0,330,h);c.fillStyle="#d3ead9";c.fillRect(836,0,w,h);
    for(const [x0,x1] of [[0,214],[544,836]])for(let i=0;i<13;i++){const x=x0+20+r()*(x1-x0-40),y=80+r()*240;path([[x,y],[x+18,y-34,x+4,y-60],[x-22,y-30,x,y]],2,"#a3b06a");path([[x,y],[x+34,y-6,x+40,y-34]],2,"#a3b06a");}
    // a temple dancer's hand and headdress in one line at the left
    path([[70,120],[40,170,64,210],[92,250,60,300]],5,"#a3b06a");for(let i=0;i<9;i++)path([[52-i,130+i*18],[78,136+i*18,100-i*3,128+i*18]],2.5,"#a3b06a");
    c.fillStyle="#1f7a45";c.fillRect(0,0,w,30);for(let i=0;i<64;i++){c.beginPath();c.moveTo(i*16,30);c.lineTo(i*16+8,48);c.lineTo(i*16+16,30);c.fill();}
    c.fillStyle="#bfe3c4";c.fillRect(0,398,w,114);c.fillStyle="#2f9a58";for(let i=0;i<43;i++){const x=i*24;c.beginPath();c.moveTo(x,402);c.quadraticCurveTo(x+10,384,x+12,356);c.quadraticCurveTo(x+14,384,x+24,402);c.fill();}c.fillRect(0,402,w,5);
    c.fillStyle="#a9cf8e";for(let j=0;j<5;j++)for(let i=0;i<52;i++){const x=i*20+(j%2)*10,y=422+j*19;c.beginPath();c.moveTo(x,y-7);c.lineTo(x+7,y);c.lineTo(x,y+7);c.lineTo(x-7,y);c.fill();}
    // flame, long neck and boat, then the handwritten name
    c.fillStyle="#2e2a28";c.beginPath();c.moveTo(372,62);c.bezierCurveTo(330,112,312,140,324,176);c.bezierCurveTo(334,204,316,232,300,268);c.bezierCurveTo(320,244,356,212,360,176);c.bezierCurveTo(364,140,356,110,372,62);c.fill();
    path([[340,168],[326,160,332,146],[348,136,352,156],[352,176,334,176]],4,"#d8efe6");
    path([[300,262],[290,320,288,352],[270,392,240,372],[232,352,262,336],[288,322,292,300]],5,"#2e2a28");path([[244,366],[262,358,284,330]],3,"#2e2a28");path([[252,374],[274,360,290,336]],3,"#2e2a28");
    const I="#24443a",W=7;
    path([[322,266],[316,300,312,334],[312,344,324,336]],W,I);                                            // I
    path([[352,280],[346,312,346,330],[350,344,364,328]],W,I);path([[334,298],[350,294,370,292]],5,I);        // t
    path([[376,268],[380,276,372,284]],5,I);                                                               // '
    path([[402,302],[386,296,386,308],[390,318,400,322],[404,336,382,334]],W,I);                             // s
    path([[424,252],[450,238,474,250],[490,254,500,236]],8,"#1f6a43");path([[458,250],[446,296,444,322],[446,344,462,330]],W,I); // T
    path([[482,246],[474,292,470,334]],W,I);path([[472,318],[482,292,492,300],[494,316,490,334]],W,I);         // h
    path([[526,302],[506,294,504,318],[506,340,524,324],[526,302],[524,326,532,334]],W,I);                     // a
    path([[541,304],[538,320,540,334]],W,I);c.fillStyle=I;c.beginPath();c.arc(544,290,4.5,0,7);c.fill();       // i
    say(c,"現時泰",446,206,46,"#2e2a28",hei,"center",500);path([[330,362],[400,364]],2,I);path([[428,364],[496,360]],2,I);path([[414,354],[424,362,414,370],[404,362,414,354]],3,"#b59a45");
    c.fillStyle="#14613a";c.beginPath();c.moveTo(596,268);c.lineTo(614,248);c.lineTo(796,248);c.lineTo(812,268);c.lineTo(812,316);c.lineTo(796,336);c.lineTo(614,336);c.lineTo(596,316);c.fill();c.strokeStyle="#cfe0a0";c.lineWidth=3;c.stroke();
    c.strokeStyle="#5c7068";c.lineWidth=4;for(const x of [214,544,836]){c.beginPath();c.moveTo(x,0);c.lineTo(x,h);c.stroke();}
  }),lotus=picture(768,384,(c,w,h)=>{ // faded: pale blue film, the letters hardly there, the glass showing through
    c.fillStyle="#8fc3d0";c.fillRect(0,0,w,h);const r=hk.rng(5);for(let i=0;i<46;i++){c.fillStyle=["#7fb7c6","#a7d0d9","#93c6cf"][i%3]+"66";c.fillRect(r()*w,0,4+r()*12,h);}
    c.fillStyle="#a9d3da";c.beginPath();c.ellipse(230,210,240,120,0,0,7);c.ellipse(560,180,220,110,0,0,7);c.fill();
    say(c,"天",110,190,150,"#9a7f9c",hei,"center",200);say(c,"荷",250,240,96,"#8f8aa2",hei,"center",200);say(c,"坊",355,180,64,"#8593a6",hei,"center",200);say(c,"Lotus Lane",560,190,64,"#5c98ab",'"Trebuchet MS",sans-serif',"center",400);
    c.strokeStyle="#6d96a0";c.lineWidth=3;for(const x of [190,384,576]){c.beginPath();c.moveTo(x,0);c.lineTo(x,h);c.stroke();}
  },{transparent:true,opacity:.68,depthWrite:false});
  poster(podium,db,thai,inB(-4.55),inB(-9.6),5.93,8.47,o-.055);poster(podium,db,lotus,inB(7.3),inB(.75),5.93,8.47,o-.055);
  poster(podium,db,cream,inB(-.75),inB(-2.6),6.6,8.4,o-.055);
  poster(podium,db,cream,inB(-2.9),inB(-4.4),5.95,8.45,o-.055);

  // ---- The bank: orange band, white panels, one open front with its hall, windows with blinds
  {
    const w=bank,L=w.L,P=(m,x0,x1,y0,y1,d)=>w.pane(shops,m,at(x1),at(x0),y0,y1,d),bar=(m,x0,x1,y0,y1,d0,d1,...q)=>w.bar(shops,m,at(x1),at(x0),y0,y1,d0,d1,...q);
    bar(M.orange,25.5,57.6,3.11,4.29,-.32,.05);
    sign(shops,w,"BANK NEGARA INDONESIA",at(42.74),at(29.99),3.39,4.03,arial,700);
    for(const [a,b] of [[25.55,26.29],[27.76,29.97],[41.07,41.83],[48.6,49.5],[54.6,57.6]])bar(M.white,a,b,0,3.11,-.36,-.01,true,false);
    for(const x of [28.6,29.35])P(std("#c8c7c2",.6),x-.004,x+.004,0,3.11,-.008);
    P(black,28.65,29.77,.18,2.2,.02);for(let i=0;i<22;i++){const y=.2+i*.09;face(shops,M.white,[w.at(at(28.67),y,.06),w.at(at(29.75),y,.06),w.at(at(29.75),y+.06,.03),w.at(at(28.67),y+.06,.03)]);}
    P(M.dark,26.27,27.78,0,3.13,-.28);bar(steel,26.98,27.02,0,3.11,-.28,-.22,true,false);bar(steel,26.29,27.76,2.2,2.28,-.28,-.22,false);
    // the hall: polished brown stone at the back that gives back the street, a warm strip of light above, the counter in front
    const wall_=lit("#64503b",.4),floor_=lit("#94897a",.25),ceil=lit("#a8987e",.45),warm=new T.MeshBasicMaterial({color:"#ffcf7e"}),z=15.3,x0=29.97,x1=36.36,back=11.2;
    const rear=hk.canvas(1280,620,(c,W,Hh)=>{
      const g=c.createLinearGradient(0,0,0,Hh);[[0,"#a88a60"],[.18,"#8f7450"],[.6,"#6d583f"],[1,"#4d3e2e"]].forEach(([t,v])=>g.addColorStop(t,v));c.fillStyle=g;c.fillRect(0,0,W,Hh);const r=hk.rng(31);
      for(let i=0;i<9;i++){const x=80+i*140,q=c.createRadialGradient(x,60,6,x,140,150);q.addColorStop(0,"rgba(255,225,165,.55)");q.addColorStop(1,"rgba(255,225,165,0)");c.fillStyle=q;c.fillRect(x-150,0,300,330);}
      c.fillStyle="#3b3a2c55";for(let i=0;i<160;i++){const x=120+r()*330,y=230+r()*150;c.beginPath();c.ellipse(x,y,8+r()*22,4+r()*9,r()*3,0,7);c.fill();}        // trees and house fronts of the street in the polish
      for(let i=0;i<7;i++){c.fillStyle=r()<.5?"#d8c09a22":"#2a1f1733";c.fillRect(480+i*120,150+r()*90,70+r()*60,Hh);}
      c.strokeStyle="#3c2f22aa";c.lineWidth=2;for(let i=1;i<6;i++){c.beginPath();c.moveTo(i*W/6,0);c.lineTo(i*W/6,Hh);c.stroke();}c.beginPath();c.moveTo(0,Hh*.52);c.lineTo(W,Hh*.52);c.stroke();
      c.fillStyle="#c9b78f";c.fillRect(700,138,250,66);c.strokeStyle="#5a4630";c.lineWidth=3;c.strokeRect(700,138,250,66);                                      // the mark is not drawn: a plain plate in its place
      say(c,"Hong Kong Branch",825,236,34,"#241a12",arial,"center",700);
    }),rearM=std("#fff",.25,.1,{map:rear,emissive:"#ffffff",emissiveMap:rear,emissiveIntensity:.9});
    face(shops,floor_,[[x0,.03,z],[x1,.03,z],[x1,.03,back],[x0,.03,back]]);face(shops,ceil,[[x0,3.1,back],[x1,3.1,back],[x1,3.1,z],[x0,3.1,z]]);
    {const m=new T.Mesh(new T.PlaneGeometry(x1-x0,3.1),rearM);m.position.set((x0+x1)/2,1.55,back);shops.add(m);}
    face(shops,wall_,[[x0,0,z],[x0,0,back],[x0,3.1,back],[x0,3.1,z]]);face(shops,wall_,[[x1,0,back],[x1,0,z],[x1,3.1,z],[x1,3.1,back]]);
    block(shops,black,x0,x1,2.62,2.74,back+1.6,back+1.75,"");block(shops,warm,x0+.5,x1-.02,2.8,2.95,back+.9,back+.95,"");block(shops,ceil,x0,x1,2.95,3.1,back+.8,back+1.0,"t"); // light strip in its cove
    for(let i=0;i<4;i++)block(shops,lamp,x0+1+i*1.45,x0+1.25+i*1.45,3.08,3.09,13,13.25,"t");
    const wood=lit("#7a5a3a",.3),seam=lit("#3a2918",.1);
    block(shops,wood,x0+1.6,x1-.6,.03,1.08,back+.9,back+1.5);block(shops,lit("#d9d2c4",.3),x0+1.5,x1-.5,1.08,1.13,back+.8,back+1.6);
    for(let i=0;i<=5;i++){const x=x0+1.62+i*.826;block(shops,seam,x-.012,x+.012,.05,1.07,back+1.5,back+1.535,"b");}block(shops,seam,x0+1.6,x1-.6,.84,.87,back+1.5,back+1.535,"b");
    for(let i=0;i<3;i++){block(shops,black,x0+2.2+i*1.3,x0+2.6+i*1.3,1.13,1.45,back+1.0,back+1.05);block(shops,M.white,x0+2.72+i*1.3,x0+3.1+i*1.3,1.5,1.62,back+1.3,back+1.33);}
    block(shops,M.white,30.55,31.2,.03,2.45,14.5,14.58);block(shops,lit("#d8572a",.2),30.62,31.13,1.75,2.3,14.58,14.615,"b"); // tall white board inside the door: a plain orange field for its mark
    P(see,x0,34.1,0,3.1,-.3);P(see,35.2,x1,0,3.1,-.3);for(const x of [31.5,33.0,34.1,35.2])bar(steel,x-.02,x+.02,0,3.1,-.32,-.27,true,false);
    // windows: pale blinds and film come down to the sill; one pane has a plain blue poster
    const blind=lit("#c3d3d1",.18),blue=std("#1f3f86",.6),desk=picture(512,512,(c,W,Hh)=>{const g=c.createLinearGradient(0,0,0,Hh);g.addColorStop(0,"#57514a");g.addColorStop(1,"#241f1b");c.fillStyle=g;c.fillRect(0,0,W,Hh);c.fillStyle="#6e5a44";c.fillRect(0,360,W,70);c.fillStyle="#c9c0b0";c.fillRect(0,352,W,9);c.fillStyle="#17191b";for(const x of [70,250,420]){c.fillRect(x,300,70,50);c.fillRect(x+20,400,44,112);}},{roughness:.12});
    for(const [a,b] of [[36.36,41.07],[41.83,48.6],[49.5,54.6]]){
      const n=Math.round((b-a)/1.57),q=(b-a)/n;P(desk,a,b,.28,3.13,-.32);bar(M.white,a,b,0,.3,-.33,-.2,false);
      for(let i=0;i<n;i++){P(a>41&&a<42&&i===1?blue:blind,a+i*q+.06,a+(i+1)*q-.06,.36,3.08,-.235);if(i)bar(black,a+i*q-.02,a+i*q+.02,.3,3.11,-.3,-.25,true,false);}
    }
  }

  // ---- Main entrance, x 8.6 to 17.74: granite jambs, bronze sign, brass portal, the hall behind
  {
    const x0=8.6,x1=17.74,in0=9.2,in1=17.14,zf=15.48,zg=14.95,back=4.2,w=wall([x1,zf],[x0,zf]),P=(m,a,b,y0,y1,d)=>w.pane(shops,m,inB(b),inB(a),y0,y1,d);
    for(const [a,b] of [[x0,in0],[in1,x1]])block(shops,M.granite,a,b,0,8.55,zg-.1,zf+.22,"ub");
    block(shops,M.granite,x0,x1,8.42,8.56,zg-.1,zf+.22,"b");
    const stone=lit("#40342a",.4),floor_=std("#54301f",.12,.1,{emissive:"#2a150c",emissiveIntensity:.35}),ceil=lit("#5b4a3a",.45),dark=lit("#2a2624",.5),rear=(map=>std("#fff",.3,0,{map,emissive:"#ffffff",emissiveMap:map,emissiveIntensity:.8}))(hk.canvas(1024,576,(c,W,Hh)=>{ // dark polished stone that gives back the lamps
      c.fillStyle="#3a2c22";c.fillRect(0,0,W,Hh);const r=hk.rng(12);for(let i=0;i<16;i++){const x=i*64;c.fillStyle=["#453528","#33261d","#4e3b2b","#2d221b"][i%4];c.fillRect(x,0,62,Hh);}
      for(let i=0;i<12;i++){const x=30+i*88,y=60+r()*90,g=c.createRadialGradient(x,y,2,x,y+60,130);g.addColorStop(0,"rgba(255,214,150,.75)");g.addColorStop(1,"rgba(255,200,130,0)");c.fillStyle=g;c.fillRect(x-130,0,260,320);}
      const g=c.createLinearGradient(0,Hh*.6,0,Hh);g.addColorStop(0,"rgba(190,110,60,0)");g.addColorStop(1,"rgba(190,110,60,.35)");c.fillStyle=g;c.fillRect(0,Hh*.6,W,Hh*.4);})),
      rose=hk.canvas(768,512,(c,W,Hh)=>{ // a rose-lit display of January 2012; the picture on it is our own
      const g=c.createLinearGradient(0,0,0,Hh);g.addColorStop(0,"#fff0f8");g.addColorStop(.16,"#f0a9d4");g.addColorStop(.55,"#c46fa4");g.addColorStop(1,"#6e2c56");c.fillStyle=g;c.fillRect(0,0,W,Hh);const r=hk.rng(6);
      for(let i=0;i<5;i++){const x=80+i*150,q=c.createRadialGradient(x,10,4,x,40,130);q.addColorStop(0,"#ffffff");q.addColorStop(1,"rgba(255,220,240,0)");c.fillStyle=q;c.fillRect(x-130,0,260,180);}
      for(let i=0;i<9;i++){const x=60+r()*640,y=250+r()*170,s=40+r()*46;for(let j=0;j<5;j++){c.save();c.translate(x,y);c.rotate(j*1.257+i);c.fillStyle=i%2?"#8e3f74aa":"#f3c6dfaa";c.beginPath();c.ellipse(0,-s*.55,s*.3,s*.55,0,0,7);c.fill();c.restore();}}});
    // hall: the ground floor with its lower soffit, the gallery above seen through the upper glass
    const a0=in0-.03,a1=in1+.03,room=(y0,y1,zb,wallM)=>{face(shops,floor_,[[a0,y0,zf-.4],[a1,y0,zf-.4],[a1,y0,zb],[a0,y0,zb]]);face(shops,ceil,[[a0,y1,zb],[a1,y1,zb],[a1,y1,zf-.4],[a0,y1,zf-.4]]);
      face(shops,wallM,[[a0,y0,zb],[a1,y0,zb],[a1,y1,zb],[a0,y1,zb]]);face(shops,wallM,[[a0,y0,zf-.4],[a0,y0,zb],[a0,y1,zb],[a0,y1,zf-.4]]);face(shops,wallM,[[a1,y0,zb],[a1,y0,zf-.4],[a1,y1,zf-.4],[a1,y1,zb]]);};
    room(.02,4.5,back,stone);room(5.88,8.45,8.2,dark);
    {const m=new T.Mesh(new T.PlaneGeometry(a1-a0,4.48),rear);m.position.set((a0+a1)/2,2.26,back+.06);shops.add(m);}
    {const m=new T.Mesh(new T.PlaneGeometry(3.7,3.0),new T.MeshBasicMaterial({map:rose,color:"#d8d0d4"}));m.position.set(15.2,2.0,10.1);shops.add(m);block(shops,black,13.32,17.08,.02,.5,9.9,10.12);
      const glow=hk.canvas(128,128,(c)=>{const g=c.createRadialGradient(64,20,4,64,30,70);g.addColorStop(0,"rgba(255,170,220,.75)");g.addColorStop(1,"rgba(220,110,180,0)");c.fillStyle=g;c.fillRect(0,0,128,128);}),wash=new T.MeshBasicMaterial({map:glow,transparent:true,depthWrite:false,color:"#d79ac0"});
      const up=new T.Mesh(new T.PlaneGeometry(4.6,4.2),wash);up.rotation.x=Math.PI/2;up.position.set(15,4.485,12.1);shops.add(up);const down=new T.Mesh(new T.PlaneGeometry(4.6,4.2),wash);down.rotation.x=-Math.PI/2;down.position.set(15,.034,12.1);shops.add(down);
      for(let i=0;i<4;i++){block(shops,black,13.7+i*.95,13.95+i*.95,3.72,3.98,10.5,10.75);block(shops,lamp,13.72+i*.95,13.93+i*.95,3.70,3.715,10.52,10.73,"t");}}
    const disc=new T.CircleGeometry(.095,14).rotateX(Math.PI/2),spots=[];
    for(let i=0;i<7;i++)for(let j=0;j<5;j++)spots.push([in0+.7+i*1.09,8.44,14.4-j*1.25]);
    for(let i=0;i<5;i++)for(let j=0;j<6;j++)spots.push([in0+.9+i*1.5,4.49,14-j*1.6]);
    const lights=new T.InstancedMesh(disc,lamp,spots.length),q=new T.Matrix4();spots.forEach((s,i)=>lights.setMatrixAt(i,q.makeTranslation(...s)));shops.add(lights);
    // two escalators climbing away from the door, glass balustrades and black handrails
    for(const e of [9.75,11.2]){
      const n=20,y0=.02,z0=12.4,run=7.2,rise=4.4;
      for(let i=0;i<n;i++){const y=y0+rise*(i+1)/n,a=z0-run*i/n,b=z0-run*(i+1)/n;face(shops,steel,[[e,y-rise/n,a],[e+1,y-rise/n,a],[e+1,y,a],[e,y,a]]);face(shops,black,[[e,y,a],[e+1,y,a],[e+1,y,b],[e,y,b]]);}
      for(const x of [e-.12,e+1.0]){block(shops,steel,x,x+.12,y0,y0+.3,z0,z0+1.1);
        for(const [m,lo,hi,t] of [[steel,-.25,.18,.12],[see,.18,.9,.02],[black,.9,.97,.1]]){const c=x+.06;for(const [s,f] of [[-t/2,0],[t/2,1]]){const p=[[c+s,y0+lo,z0],[c+s,y0+hi,z0],[c+s,y0+rise+hi,z0-run],[c+s,y0+rise+lo,z0-run]];face(shops,m,f?p.reverse():p);}
          face(shops,m,[[c-t/2,y0+hi,z0],[c+t/2,y0+hi,z0],[c+t/2,y0+rise+hi,z0-run],[c-t/2,y0+rise+hi,z0-run]]);face(shops,m,[[c+t/2,y0+lo,z0],[c-t/2,y0+lo,z0],[c-t/2,y0+hi,z0],[c+t/2,y0+hi,z0]]);}}
    }
    block(shops,lit("#c9a24a",.6),11.3,12.7,3.5,3.78,12.9,13);block(shops,lit("#c9a24a",.6),14.9,16.1,3.5,3.78,12.9,13); // hanging direction boards
    for(const x of [11.5,12.5,15.1,15.9])block(shops,steel,x-.015,x+.015,3.76,4.5,12.935,12.965,"tu");
    block(shops,lit("#7a5a3a",.3),14.6,16.6,.02,1.1,7.2,8);
    for(const x of [13.2,16.1]){block(shops,M.granite,x,x+.8,.02,4.5,9.2,10,"tub");}                     // columns
    for(const z of [6,8.4,10.8])block(shops,black,in0,in1,4.47,4.5,z,z+.12,"t");
    // glass, mullions and the bronze sign
    P(M.pane_,in0,in1,0,4.62,-.53);P(M.pane_,in0,in1,5.85,8.42,-.53);
    for(let i=1;i<4;i++){const x=in0+(in1-in0)*i/4;block(shops,black,x-.025,x+.025,2.95,4.62,zg-.02,zg+.05,"ut");block(shops,black,x-.02,x+.02,5.85,8.42,zg-.02,zg+.04,"ut");}
    block(shops,M.brass,in0,in1,4.62,5.87,zg-.02,zg+.1,"b"); // a thin polished sheet right in front of the glass (2012, 2025)
    const name=hk.canvas(2048,320,(c)=>{
      const put=(text,x,y,size,font,weight,span)=>{c.font=`${weight} ${size}px ${font}`;c.textAlign="left";c.textBaseline="middle";const q=c.measureText(text).width;for(const [dx,col] of [[4,"#3a2508aa"],[0,"#f7e9c0"]]){c.save();c.translate(x+dx,y+dx);c.scale(span/q,1);c.fillStyle=col;c.fillText(text,0,0);c.restore();}};
      [..."遠東金融中心"].forEach((ch,i)=>put(ch,60+i*128,165,100,hei,400,100));
      put("FAR EAST FINANCE CENTRE",890,168,150,'"Arial Narrow","Helvetica Neue Condensed","Roboto Condensed",Arial,sans-serif',700,1090);});
    poster(shops,w,std("#fff",.45,0,{map:name,emissive:"#fff3cf",emissiveMap:name,emissiveIntensity:.35,transparent:true,alphaTest:.05,depthWrite:false}),inB(in1),inB(in0),4.62,5.87,zg+.135-zf);
    for(const y of [4.6,5.86])block(shops,black,in0,in1,y,y+.035,zg-.02,zg+.13,"b");block(shops,black,in0,in1,4.4,5.95,zg-.7,zg-.06,"");
    const px=(in0+in1)/2,pw=2.1; // portal
    for(const [a,b,y0,y1] of [[px-pw,px-pw+.2,0,2.95],[px+pw-.2,px+pw,0,2.95],[px-pw+.2,px+pw-.2,2.72,2.95]])block(shops,M.brass,a,b,y0,y1,zg-.25,zg+.3);
    for(let i=0;i<4;i++){const a=px-pw+.2+i*.95,b=a+.95;block(shops,M.brass,a+.01,a+.06,.02,2.72,zg-.03,zg+.03);block(shops,M.brass,b-.06,b-.01,.02,2.72,zg-.03,zg+.03);block(shops,M.brass,a+.06,b-.06,.02,.16,zg-.03,zg+.03);block(shops,M.brass,a+.06,b-.06,2.62,2.72,zg-.03,zg+.03);
      const hx=i%2?a+.14:b-.14;block(shops,steel,hx-.015,hx+.015,.85,1.45,zg+.05,zg+.09);}
    const glow=lit("#e8d9b0",.35);
    for(const x of [(x0+in0)/2,(in1+x1)/2]){ // old-style lanterns: black frame, four panes, a hipped roof and a finial
      const z=zf+.36,c=.1,t=.13;
      block(shops,black,x-.03,x+.03,5.62,5.68,zf+.22,z);block(shops,black,x-.05,x+.05,5.3,5.8,zf+.22,zf+.25,"b");block(shops,glow,x-c+.02,x+c-.02,5.16,5.47,z-c+.02,z+c-.02,"tu");
      for(const i of [-1,1])for(const j of [-1,1])block(shops,black,x+i*c-.014,x+i*c+.014,5.12,5.49,z+j*c-.014,z+j*c+.014,"tu");
      block(shops,black,x-c-.02,x+c+.02,5.08,5.13,z-c-.02,z+c+.02);
      const q=[[x-t,5.48,z+t],[x+t,5.48,z+t],[x+t,5.48,z-t],[x-t,5.48,z-t]];for(let i=0;i<4;i++)face(shops,black,[q[i],q[(i+1)%4],[x,5.66,z]]);face(shops,black,[...q].reverse());block(shops,black,x-.018,x+.018,5.64,5.74,z-.018,z+.018,"u");
    }
    const mat=std("#8a2c2e",.95);block(shops,mat,px-1.5,px+1.5,.004,.02,zf+.25,zf+1.35,"u");block(shops,mat,px+1.9,px+4.2,.004,.02,zf+.25,zf+1.35,"u");
    // the shop beside it: louvres, and a black fascia with small bulbs all round (2 January 2012)
    db.bar(shops,black,10.5,14.6,2.9,3.86,-.02,.07);db.bar(shops,M.dark,10.75,14.35,3.06,3.7,.07,.1,true,true);
    const bulbs=[];for(let i=0;i<=22;i++)for(const y of [2.97,3.79])bulbs.push([10.59+i*.1782,y]);for(let i=1;i<5;i++)for(const x of [10.59,14.51])bulbs.push([x,2.97+i*.164]);
    const bulb=new T.InstancedMesh(new T.SphereGeometry(.032,8,6),lamp,bulbs.length);bulbs.forEach(([x,y],i)=>bulb.setMatrixAt(i,q.makeTranslation(...db.at(x,y,.105))));shops.add(bulb);
    for(let i=0;i<4;i++)db.bar(shops,black,10.5,14.6,3.92+i*.09,3.97+i*.09,-.02,.01,false);
  }

  // ---- Other street fronts: blank fascias, door frames, the shaft's two metal doors, vents
  const doorM=std("#6f665c",.45,.4);
  {const w=walls[22];for(const [a,b] of [[20.74,22.12],[22.5,23.62]]){const s0=24.04-b,s1=24.04-a;w.pane(shops,black,s0-.05,s1+.05,0,2.78,.03);w.pane(shops,doorM,s0,(s0+s1)/2-.01,.02,2.72,.06);w.pane(shops,doorM,(s0+s1)/2+.01,s1,.02,2.72,.06);w.bar(shops,steel,(s0+s1)/2-.09,(s0+s1)/2-.06,.95,1.25,.04,.1);}}
  {const w=walls[30];w.bar(shops,black,0,w.L,3.62,4.29,-.02,.1);w.bar(shops,std("#cbbfa6",.7),.3,w.L-.3,3.1,3.62,-.02,.04);w.bar(shops,M.white,.45,.7,.4,3.1,-.25,.04);w.bar(shops,M.white,9.9,10.15,.4,3.1,-.25,.04);}
  {const w=walls[31];w.bar(shops,black,0,w.L,3.62,4.29,-.02,.1);for(const [a,b,y0,y1] of [[.8,1.2,0,3.3],[3.4,3.8,0,3.3],[1.2,3.4,2.9,3.3]])w.bar(shops,M.white,a,b,y0,y1,-.1,.08);
    for(let p=0;p<3;p++){const a=4.4+p*1.6;w.pane(shops,black,a,a+1.4,.3,3.1,.03);for(let i=0;i<24;i++){const y=.33+i*.115;face(shops,steel,[w.at(a+1.36,y,.012),w.at(a+.04,y,.012),w.at(a+.04,y+.075,-.02),w.at(a+1.36,y+.075,-.02)]);}}}
  // Harcourt Road, east part, as on 22 March 2022: lit letters on the red band and over it, cash machine, light box round the corner
  {
    const w=walls[NORTH],e=walls[15],blue=lit("#2f7fd0",.6);
    sign(shops,w,"BANK NEGARA INDONESIA",15.4,28.1,3.47,4.13,arial,700,.45);sign(shops,w,"印尼國家銀行",7.0,13.9,3.45,4.13,hei,700,.45);
    sign(podium,w,"遠東金融中心",15.1,23.7,4.66,5.52,hei,600,.5,.13);sign(podium,w,"FAR EAST FINANCE CENTRE",4.3,14.3,4.76,5.38,'"Arial Narrow","Helvetica Neue Condensed","Roboto Condensed",Arial,sans-serif',700,.5,.13);
    w.bar(shops,steel,3.15,5.15,.9,2.8,0,.06);w.pane(shops,lit("#e2561d",.55),3.22,5.08,1.64,2.74,.095);w.pane(shops,blue,3.22,5.08,.96,1.58,.095);   // its lettering cannot be read
    const glow=hk.canvas(512,860,(c,W,Hh)=>{const g=c.createLinearGradient(0,0,W*.4,Hh);g.addColorStop(0,"#3c6fd8");g.addColorStop(.5,"#1d4fae");g.addColorStop(1,"#2f79cf");c.fillStyle=g;c.fillRect(0,0,W,Hh);c.fillStyle="#9fc4f5aa";for(const [x,y,q] of [[120,150,60],[190,330,80],[330,240,46]]){c.beginPath();c.ellipse(x,y,q*.6,q,.3,0,7);c.fill();}c.fillStyle="#e8b64c";c.fillRect(60,560,390,34);c.fillStyle="#bcd4f4";for(let i=0;i<4;i++)c.fillRect(90,630+i*32,330-i*40,12);});
    e.bar(shops,steel,2.02,3.62,.5,3.14,0,.08);poster(shops,e,std("#fff",.3,0,{map:glow,emissive:"#fff",emissiveMap:glow,emissiveIntensity:.6}),2.08,3.56,.56,3.08,.115); // light box: our own picture
    w.bar(shops,M.stone,26.2,27.1,0,3.2,-.02,.05,true,false);w.bar(shops,M.stone,0,28.45,0,.3,-.02,.045);e.bar(shops,M.stone,0,1.38,0,.3,-.02,.045);
    w.pane(shops,lamp,22.6,25.5,.62,.68,-.17);w.pane(shops,M.dark,22.38,25.72,0,.96,-.2);
    for(const [a,b] of [[14.0,15.62],[7.0,8.5]])w.pane(shops,lit("#a9d3d8",.4),a,b,.5,2.08,-.21); // pale screens at both ends of the big window
    const f=walls[6];f.bar(shops,steel,5.4,5.5,2.1,4.35,0,.12);for(const [y0,y1,c] of [[3.65,4.3,"#d9481f"],[2.85,3.65,"#efeee9"],[2.2,2.85,"#3f7fc4"]])f.bar(shops,lit(c,.45),5.36,5.54,y0,y1,.12,.95); // hanging light box, its words unreadable
  }
  // What stands behind the bank's window on Harcourt Road: a real recess with a painted back wall
  const office=(map=>std("#fff",.7,0,{map,emissive:"#ffffff",emissiveMap:map,emissiveIntensity:.35}))(hk.canvas(1024,512,(c,W,Hh)=>{c.filter="blur(2.5px)";
    const g=c.createLinearGradient(0,0,0,Hh);g.addColorStop(0,"#8d978f");g.addColorStop(1,"#59615c");c.fillStyle=g;c.fillRect(0,0,W,Hh);
    c.fillStyle="#b9c2bb";for(let i=0;i<6;i++)c.fillRect(30+i*170,60,120,150);c.fillStyle="#6b5a45";c.fillRect(0,330,W,110);c.fillStyle="#d6d2c6";c.fillRect(0,320,W,12);
    for(let i=0;i<9;i++){const x=60+i*112,q=c.createRadialGradient(x,28,2,x,28,54);q.addColorStop(0,"#fff1c8");q.addColorStop(1,"rgba(255,225,160,0)");c.fillStyle=q;c.fillRect(x-54,0,108,90);}})),inner=lit("#3d3026",.15);
  for(const w of walls)for(const [a,b,y0,y1,kind] of k.bays[w.i]??[])if(kind==="bank"){
    const d=-1.5,q=(p,m=inner)=>face(shops,m,p.map(([s,y,e])=>w.at(s,y,e)));
    poster(shops,w,office,a,b,y0-.02,y1+.02,d);
    q([[b,y0-.02,d],[b,y0-.02,-.2],[a,y0-.02,-.2],[a,y0-.02,d]]);q([[b,y1+.02,-.2],[b,y1+.02,d],[a,y1+.02,d],[a,y1+.02,-.2]]);
    q([[a,y0,-.2],[a,y0,d],[a,y1,d],[a,y1,-.2]].reverse());q([[b,y0,d],[b,y0,-.2],[b,y1,-.2],[b,y1,d]].reverse());
    w.pane(shops,M.pane_,a-.03,b+.03,y0-.03,y1+.03,-.25);
  }
  for(const [i,list] of [[B_,[[17.8,35.4]]],[6,[[.4,18.9]]],[17,[[.4,29.4]]],[0,[[.4,11.6]]]])for(const [a,b] of list)walls[i].bar(shops,black,a,b,3.5,4.05,-.02,.05); // signs nobody photographed legibly: blank
  for(const w of walls)if([4,6,14,15,17,0,16,31].includes(w.i)||w.i===B_)for(const [a,b,y0,y1,kind] of k.bays[w.i]??[]){
    if(kind==="shutter"||kind==="half"){w.bar(shops,steel,a,b,kind==="half"?.93:0,kind==="half"?1.0:.07,-.14,-.09);w.bar(shops,steel,a,a+.07,0,y1,-.14,-.08,true,false);w.bar(shops,steel,b-.07,b,0,y1,-.14,-.08,true,false);continue;} // bottom rail and guides
    const n=Math.max(1,Math.round((b-a)/(kind==="bank"?2.95:1.6))),q=(b-a)/n;for(let i=0;i<=n;i++)w.bar(shops,steel,Math.max(a,a+i*q-.03),Math.min(b,a+i*q+.03),y0,y1,-.25,-.17,true,false);
    w.bar(shops,steel,a,b,y1-.06,y1,-.25,-.17,false);w.bar(shops,steel,a,b,y0,y0+.06,-.25,-.17,false);
    if(kind!=="bank"){const s=a+Math.floor(n/2)*q;w.bar(shops,steel,s+.12,s+.15,.9,1.5,-.17,-.1);}
  }

  // ---- Footbridges: frames, clear glass, floor, ceiling lights, handrails
  const deck=lit("#7a6f62",.16),inside=lit("#a08c74",.2),ceil=lit("#cfc6b6",.35);
  for(const w of bridgeWalls){
    const m=alu[w.side],[a,b]=w.view,n=Math.round(w.L/1.0),d=-.08;
    for(let i=0;i<=n;i++){const x=Math.min(w.L-.036,Math.max(.036,i*w.L/n));for(const [y0,y1] of [[5.86,7.6],[9.78,10.95]])fin(bridges,w,x,y0,y1,d);if(x<=a+.01||x>=b-.01)fin(bridges,w,x,7.66,9.72,d);}
    for(const x of [a,b])w.bar(bridges,m,x-.06,x+.06,7.6,9.78,-.12,.01,true,false);
    const c=Math.round((b-a)/2.05);for(let i=1;i<c;i++){const x=a+(b-a)*i/c;w.bar(bridges,steel,x-.02,x+.02,7.66,9.72,-.1,-.05,true,false);}
    w.pane(bridges,see,a,b,7.66,9.72,-.07);
    for(const [y0,y1] of [[6.12,7.66],[9.72,10.75]])w.pane(bridges,inside,w.L,0,y0,y1,-.125);
    w.pane(bridges,inside,w.lead<0?w.L:a,w.lead<0?b:0,7.66,9.72,-.125);
    w.bar(bridges,steel,0,w.L,8.52,8.58,-.26,-.2,false);for(let i=0;i<c;i++){const x=a+(b-a)*(i+.5)/c;w.bar(bridges,steel,x-.012,x+.012,8.54,8.56,-.21,-.13,false);}
  }
  for(const [x0,x1,z0] of spans){
    face(bridges,deck,[[x0,6.12,BZ],[x1,6.12,BZ],[x1,6.12,z0],[x0,6.12,z0]]);face(bridges,ceil,[[x0,10.75,z0],[x1,10.75,z0],[x1,10.75,BZ],[x0,10.75,BZ]]);
    for(let z=z0+1.5;z<BZ-1;z+=2.6)block(bridges,lamp,(x0+x1)/2-.6,(x0+x1)/2+.6,10.72,10.74,z,z+.16,"t");
    for(const x of [x0,x1-.14])block(bridges,alu.S,x,x+.14,5.76,11.05,BZ-.12,BZ,"b");block(bridges,alu.S,x0,x1,10.75,11.05,BZ-.12,BZ,"b");
    block(bridges,M.lid,x0+.4,x1-.4,11.12,11.2,z0+.6,BZ-.4,"u");
  }

  // ---- Podium roof: dish on its base, brown plant box, dark channel, plant on the west block
  const dy=K.deck+.03,line=(x0,x1,z0,z1)=>face(roof,black,[[x0,dy,z1],[x1,dy,z1],[x1,dy,z0],[x0,dy,z0]]);
  for(const [x0,x1,z0] of spans)for(const x of [x0,x1-.3])block(bridges,edge_,x,x+.3,5.68,5.71,z0,BZ+3.9,"t"); // metal edges of the soffit
  line(24.4,50.6,11.5,11.75);line(50.35,50.6,1,11.5);
  for(let i=0;i<20;i++){const u=i/20;for(const [a,b,c,d] of [[44.6+6.2*u,44.6+6.2*(u+.035),-7.3,.6]])block(roof,M.brown,a,b,K.deck,17.5,c-.05,d+.05,"u");for(const x of [44.55,50.75]){const z=-7.3+7.9*u;block(roof,M.brown,x,x+.1,K.deck,17.5,z,z+.28,"u");}}
  block(roof,M.brown,44.65,50.75,K.deck,17.45,-7.25,.55,"u");block(roof,M.brown,44.4,51,17.5,17.62,-7.5,.8);
  block(roof,M.plant,26.6,31.6,K.deck,15.3,-2.2,3.2,"u");block(roof,M.plant,32.2,35,K.deck,15.1,-1.2,.6,"u");
  {
    const g=new T.SphereGeometry(4.4,28,8,0,Math.PI*2,0,.62),m=std("#d6d3cb",.6,.1,{side:T.DoubleSide}),dish=new T.Mesh(g,m),grp=new T.Group();
    dish.position.y=-4.4;dish.scale.y=-1;dish.position.y=4.4;grp.add(dish);
    const ribs=[];for(let i=0;i<14;i++){const a=i/14*6.283,q=[];for(let j=0;j<=5;j++){const t=.05+j*.114;q.push(new T.Vector3(4.44*Math.sin(t)*Math.cos(a),4.4-4.44*Math.cos(t),4.44*Math.sin(t)*Math.sin(a)));}for(let j=0;j<5;j++)ribs.push([q[j],q[j+1]]);}
    grp.position.set(29.1,17.1,.6);grp.rotation.set(-.62,0,-.5);grp.updateMatrix();roof.add(grp);
    const put=v=>v.clone().applyMatrix4(grp.matrix).toArray();
    for(const [a,b] of ribs)beam(roof,M.steel,put(a),put(b),.05);
    for(let i=0;i<3;i++){const a=i*2.094;beam(roof,M.steel,put(new T.Vector3(2.45*Math.cos(a),.78,2.45*Math.sin(a))),put(new T.Vector3(.12*Math.cos(a),2.6,.12*Math.sin(a))),.06);}
    beam(roof,M.steel,put(new T.Vector3(0,2.45,0)),put(new T.Vector3(0,2.9,0)),.26);
    for(const [x,z] of [[27.8,-.8],[30.4,-.8],[29.1,1.9]])beam(roof,M.steel,[x,15.3,z],[29.1,17,.6],.14);beam(roof,M.steel,[29.1,15.3,.6],[29.1,17.1,.6],.34);
  }
  block(roof,M.panel,-27.5,-20.4,K.deck,16.9,4.2,10.4,"u");block(roof,M.panel,-26.9,-21,16.9,17.02,4.8,9.8,"u");
  const fan=(x,y,z,r)=>{const m=new T.Mesh(new T.CylinderGeometry(r,r,.12,20),black);m.position.set(x,y,z);roof.add(m);};
  const unit=(x0,x1,y0,y1,z0,z1)=>{block(roof,std_,x0,x1,y0,y1,z0,z1,"u");block(roof,grille,x0+.15,x1-.15,y0+.25,y1-.2,z0-.04,z1+.04,"uwet");block(roof,grille,x0-.04,x1+.04,y0+.25,y1-.2,z0+.15,z1-.15,"uftb");};
  const std_=std("#c9c7bf",.6,.2),grille=std("#6f6d67",.8);
  for(const x of [-30,-27.4]){unit(x,x+2,K.deck,16.3,-.8,1.4);fan(x+1,16.32,.3,.7);}
  block(roof,M.panel,-13,16,K.deck,14.75,13.1,14,"u");
  block(roof,M.deck,20.6,23.6,K.shaft,K.shaft+.06,-3.1,15,"u");

  // ---- Tower roof: cooling towers along the edges, pipework, frame of the screen
  const cans=[];for(let i=0;i<6;i++)cans.push([6.4+i*2.05,8.9]);for(let i=0;i<9;i++)cans.push([-9.5+i*2.75,-8.8]);
  const can=new T.InstancedMesh(new T.CylinderGeometry(.92,.92,2.5,18),std("#a9a8a2",.55,.3),cans.length),top=new T.InstancedMesh(new T.CylinderGeometry(.72,.72,.1,18),black,cans.length);
  cans.forEach(([x,z],i)=>{can.setMatrixAt(i,q0().makeTranslation(x,H+1.55,z));top.setMatrixAt(i,q0().makeTranslation(x,H+2.81,z));});roof.add(can,top);
  function q0(){return new T.Matrix4();}
  for(const [x,z] of [[-17,-6],[-17,-2.6],[-17,.8],[15,-5.6],[15,-2.2]]){unit(x,x+2.4,H+.3,H+2.6,z,z+2.7);fan(x+1.2,H+2.62,z+1.35,.85);}
  const pipe=std("#4f86a0",.5,.2);
  for(let i=0;i<4;i++){beam(roof,pipe,[-16.5+i*.7,H+.6,-10.2],[-10.8,H+.6+i*.25,-10.2],.16);beam(roof,pipe,[-16.5+i*.9,H+.35,-10.2],[-16.5+i*.9,H+2.6,-10.2],.16);beam(roof,pipe,[-16.5+i*.9,H+2.6,-10.2],[-16.5+i*.9,H+2.6,-6.4],.16);}
  for(const [a,b] of [[[-6.4,H+.9,8.6],[5,H+.9,8.6]],[[-6.4,H+1.2,8.6],[5,H+1.2,8.6]]])beam(roof,M.steel,a,b,.14);
  for(const [x,y] of [[-5.2,167.1],[-1.4,167.1]])block(roof,M.brown,x,x+.9,y,y+.9,6,6.06,"b");
  // table of steel beside the plant room, bracing between the raking posts
  for(const x of [-15,-11.4,-7.6])for(const z of [0,6])beam(roof,M.steel,[x,H,z],[x,169.4,z],.2);
  for(const z of [0,3,6])beam(roof,M.steel,[-15,169.4,z],[-7,169.4,z],.2);
  for(let i=0;i<=9;i++){
    const x=B.x0+.4+(B.x1-B.x0-.8)*i/9,on=x>-7&&x<5,y0=H+(on?4.4:0),z1=B.z+(on?5.4:9.4);
    for(const t of [.33,.62]){const y=y0+(B.y1-.6-y0)*t,z=z1+(B.z+.25-z1)*t;beam(roof,M.steel,[x,y,z],[x,y,B.z+.2],.11);beam(roof,M.steel,[x,y,z],[x,y-2.6,B.z+.2],.09);if(i<9)beam(roof,M.steel,[x,y,B.z+.25],[x+(B.x1-B.x0-.8)/9,y,B.z+.25],.11);}
  }
  for(let i=0;i<4;i++)beam(roof,M.steel,[B.x0+.1,B.y0+1+i*2.7,B.z+.06],[B.x1-.1,B.y0+1+i*2.7,B.z+.06],.12);
  block(roof,M.steel,B.x0,B.x1,B.y0-.12,B.y0,B.z-.5,B.z+.9);

  if(k.studio){ // the viewer has no district round it: pavements, Drake Street and short pieces of the terminus deck only
    const g=k.group("ground"),r=window.HK_PROPS.roadside({hk,group:g,seed:"far-east-finance"}),road=r.concrete({along:"x",from:[.168,.168,.167],to:[.212,.212,.209],slab:[8,3.4],patch:.10}),XW=-29,tar_=r.asphalt({wear:.3,along:"x"}),slab_=r.concrete({slab:[1.6,1.6],patch:0}),NK=17.6,SK=27.62,Z1=31.1,Z2=32.4,R=-.13;
    // Yellow-brown pavers in herringbone, a course of dark red-brown along the building and along the kerb (28 March 2025).
    const paver=(key,dark,hue=["mix(vec3(.300,.190,.140),vec3(.335,.245,.165),smoothstep(-6.,9.,hkPos.z))","mix(vec3(.205,.122,.094),vec3(.235,.165,.115),smoothstep(-6.,9.,hkPos.z))"])=>{const m=std("#fff",.92);hk.shader(m,"fareast-pavers-"+key,`float lum=dot(outgoingLight,vec3(.3,.55,.15))/max(dot(diffuseColor.rgb,vec3(.3,.55,.15)),.01);
      vec2 p=hkPos.xz/.105,c=floor(p),f=fract(p);float w=max(length(fwidth(p))*.7,1e-3),t=mod(c.x-c.y,4.);vec2 id=c,l=f,S=vec2(2.,1.);
      if(t<2.){id.x-=t;l.x+=t;}else{float u=t<2.5?1.:0.;id.y-=u;l.y+=u;S=vec2(1.,2.);}
      vec2 e=min(l,S-l);float joint=(1.-smoothstep(.05,.05+w,min(e.x,e.y)))*min(1.,.1/w+.1),one=mix(hkNoise(id+vec2(S.x*31.,7.)),.5,smoothstep(.5,2.,w));
      float broad=hkNoise(floor(hkPos.xz/vec2(2.3,1.7))),band=${dark};
      vec3 b=mix(mix(${hue},one),mix(vec3(.20,.10,.075),vec3(.135,.07,.055),one),band)*(.965+.07*broad);
      b=mix(b,vec3(.10,.09,.08),joint*.75);outgoingLight=b*lum;`);return m;};
    const band=`max(smoothstep(${(NK-.62).toFixed(2)},${(NK-.6).toFixed(2)},hkPos.z),(1.-smoothstep(16.0,16.02,hkPos.z))*step(15.4,hkPos.z))*step(-29.,hkPos.x)*step(hkPos.x,60.)`,brick=paver("n",band),far_=paver("s",`(1.-smoothstep(${(SK+.72).toFixed(2)},${(SK+.74).toFixed(2)},hkPos.z))`,["vec3(.215,.187,.168)","vec3(.072,.060,.056)"]);
    const flat=(m,x0,x1,z0,z1,y)=>face(g,m,[[x0,y,z1],[x1,y,z1],[x1,y,z0],[x0,y,z0]]);
    flat(road,XW,64,NK+.16,SK,R);flat(kerb,XW,62.76,NK,NK+.16,-.004);face(g,kerb,[[XW,R,NK+.16],[62.76,R,NK+.16],[62.76,-.004,NK+.16],[XW,-.004,NK+.16]]);flat(tar_,-48,XW,NK+.16,SK,R);flat(kerb,-48,64,SK,SK+.16,-.004);flat(far_,-48,64,SK+.16,Z2,-.004);face(g,kerb,[[-48,R,Z2],[64,R,Z2],[64,-.004,Z2],[-48,-.004,Z2]]);
    face(g,kerb,[[64,R,SK],[-48,R,SK],[-48,-.004,SK],[64,-.004,SK]]);
    // The block's own kerb, from the mouth of Drake Street round by Cotton Tree Drive, Harcourt Road and Tamar Street: half the
    // lanes' width in from the centre lines on OpenStreetMap; the bend and the pavement's width agree with 08.jpg and 22.jpg.
    const curb=[[XW,NK],[-33.7,16.4],[-38,14],[-41.8,11],[-44.2,7.5],[-45.2,4],[-42.2,-.1],[-36.2,-6.5],[-26.7,-14],[-19.6,-18.8],[-10.5,-22.2],[-5,-23.3],[15,-25.4],[35,-27.4],[46,-27.5],[50,-27.3],[53.5,-26.5],[56,-25],[58.2,-22.2],[59.5,-18],[62.5,14.6],[62.6,NK]].flatMap((p,i,l)=>{const q=l[i-1],n=l[i+1];return q&&n?[q,n].map(o=>[p[0]+(o[0]-p[0])*.25,p[1]+(o[1]-p[1])*.25]):[p];}); // corners cut once
    const rim=(P,o,shut)=>P.map((p,i)=>{const a=P[i-1]??(shut?P.at(-1):p),b=P[i+1]??(shut?P[0]:p),u=[p[0]-a[0],p[1]-a[1]],v=[b[0]-p[0],b[1]-p[1]],U=Math.hypot(...u)||1,W=Math.hypot(...v)||1,m=[u[0]/U+v[0]/W,u[1]/U+v[1]/W],L=Math.hypot(...m),q=Math.max(.5,W>1&&U>1?(m[0]*v[0]+m[1]*v[1])/L/W:1);return [p[0]+m[1]/L*o/q,p[1]-m[0]/L*o/q];}); // o metres to the left
    const up=(m,P,y)=>{const s=P.reduce((t,p,i)=>{const q=P[(i+1)%P.length];return t+p[0]*q[1]-q[0]*p[1];},0);face(g,m,(s>0?[...P].reverse():P).map(([x,z])=>[x,y,z]));};
    const stone=(P,shut)=>{const Q=rim(P,.16,shut);for(let i=0;i<P.length-(shut?0:1);i++){const j=(i+1)%P.length;up(kerb,[P[i],P[j],Q[j],Q[i]],-.004);face(g,kerb,[[Q[j][0],R,Q[j][1]],[Q[i][0],R,Q[i][1]],[Q[i][0],-.004,Q[i][1]],[Q[j][0],-.004,Q[j][1]]]);}return Q;};
    hk.shader(kerb,"fareast-kerb","outgoingLight=vec3(1.02,1.,.95)*dot(outgoingLight,vec3(.3,.55,.15));");       // no blue from the sky on old concrete
    const lip=stone(curb,false);up(brick,curb,-.004);
    up(tar_,[[-48,NK+.16],...lip.slice(0,11)],R);
    r.fade([[-48,Z2],[-48,NK+.16],...lip.slice(10,-1),[62.76,NK+.16]],{surface:"asphalt",y:R,wear:.3,width:17,out:6,ends:0,side:-1});
    // Paint: double yellow lines round the bend, lane lines and arrows of the three lanes, the line across the mouth of Drake Street.
    for(const o of [.45,.67])r.line(rim(curb.slice(0,25),o),{y:R,color:"yellow",width:.1,wear:.45});
    const along=curb.slice(15,33);r.line(rim(along,3.75),{y:R,width:.1,dash:1.1,gap:4.6,wear:.4});r.line(rim(along,7.1),{y:R,width:.1,dash:1.1,gap:4.6,wear:.4});r.line(rim(curb.slice(9,17),3.9),{y:R,width:.12,wear:.5});
    r.line([[XW,18.3],[XW,SK-.4]],{y:R,width:.2,wear:.4});
    for(const [x,z] of [[27,-28.5],[27,-31.9],[27,-35.2],[8,-26.6],[8,-30],[8,-33.3]]){r.line([[x+3.6,z-.3],[x+1,z-.05]],{y:R,width:.16,wear:.4});for(const e of [-.42,.42])r.line([[x+1.1,z+e-.05],[x,z],[x+1.1,z-.05]],{y:R,width:.16,wear:.4});}
    // The legends that can be read on 22.jpg, on the two outer lanes; that of the lane beside the pavement cannot, and is left out.
    const legend=(rows,x,z)=>{const m=picture(512,1024,(q,W,Hh)=>{q.clearRect(0,0,W,Hh);const h=Hh/rows.length;rows.forEach((t,i)=>{q.save();q.font="700 100px 'Noto Sans TC',sans-serif";const w=q.measureText(t).width;q.translate(W/2,h*(i+.5));q.scale(Math.min(W*.94/w,1.9),h*.9/100);q.fillStyle="#cfcdc4";q.textAlign="center";q.textBaseline="middle";q.fillText(t,0,4);q.restore();});},{transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-3,polygonOffsetUnits:-3,roughness:.9});
      const p=new T.Mesh(new T.PlaneGeometry(2.7,rows.length*1.55),m);p.rotation.set(-Math.PI/2,0,Math.PI/2);p.position.set(x,R+.022,z);p.receiveShadow=true;g.add(p);};
    legend(["COTTON","TREE","DRIVE","紅棉路"],41,-33);legend(["GLOUCESTER","ROAD","AND","COTTON","TREE","DRIVE","告士打道","及","紅棉路"],42.6,-36.4);
    // The island between Harcourt Road and Tamar Street with its rail, lamp and direction sign (22.jpg, 2022). Its other two signs are not legible.
    const isle=[[56.5,-30.9],[66.5,-32],[67.3,-29.4],[66.4,-26.4],[61.2,-26.8],[58.4,-29]];up(slab_,isle,-.004);stone(isle,true);
    const inner=rim(isle,-.35,true);r.rail([...inner,inner[0]].slice(0,5),{y:-.004,color:"#8b8f8c"});
    r.lamp(58.4,-30.3,Math.PI,{y:-.004,height:10.4,reach:2.4,color:"#55595a"});
    const guide=picture(1024,288,(q,W,Hh)=>{q.fillStyle="#e9ebe9";q.fillRect(0,0,W,Hh);q.fillStyle="#1d4c86";q.fillRect(10,10,W-20,Hh-20);q.strokeStyle="#eef0ee";q.lineWidth=26;q.beginPath();q.moveTo(150,62);q.lineTo(62,144);q.lineTo(150,226);q.stroke();say(q,"Admiralty (North)",590,92,96,"#eef0ee","Arial,sans-serif");say(q,"金鐘 (北)",590,206,100,"#eef0ee","'Noto Sans TC',sans-serif");});
    const plate=new T.Mesh(new T.PlaneGeometry(2.7,.76),guide);plate.position.set(65.6,2.35,-29.3);plate.rotation.y=Math.PI/2;g.add(plate);block(g,steel,65.54,65.58,1.97,2.73,-30.65,-27.95);for(const z of [-30.2,-28.4])block(g,steel,65.46,65.53,0,2.73,z-.035,z+.035);
    r.rail(rim([[-43.6,6.6],[-41.8,11],[-38,14],[-33.7,16.4],[-30.4,17.3]].reverse(),-.4),{y:-.004,color:"#5a605c"});   // round the bend (08.jpg)
    for(const [x,z] of [[-24,-14.9],[20,-25.3],[44,-26.9]])r.lamp(x,z,Math.PI,{y:-.004,height:9.6,reach:1.9,color:"#a4a8a7"});
    // One lane between two pairs of double yellow lines, parking bays outside them on both sides (03.jpg, 2025)
    for(const z of [20.2,20.42,24.22,24.44])r.line([[-47,z],[63,z]],{y:R,color:"yellow",width:.1,wear:.45});
    r.line([[-46,24.7],[62,24.7]],{y:R,width:.1,dash:.6,gap:.6,wear:.5});r.line([[-46,19.95],[62,19.95]],{y:R,width:.1,dash:.7,gap:2.1,wear:.5});
    for(let x=-34;x<62;x+=5.6)r.line([[x,24.75],[x,SK-.1]],{y:R,width:.1});
    for(const x of [-20,34]){r.line([[x-2.4,22.3],[x+.6,22.3]],{y:R,width:.16});r.line([[x+.5,21.95],[x+1.5,22.3],[x+.5,22.65]],{y:R,width:.16});}
    for(const [x,z] of [[-9,22],[17,22.9],[41,21.5]])r.cover(x,z,{y:R,size:.8});for(const x of [-26,4,33,55])r.grate(x,NK+.4,{y:R});
    for(const [a,b] of [[-47,-14],[-12.4,8],[10,27],[29,44],[45.6,63]])r.rail([[a,29.3],[b,29.3]],{y:-.004,color:"#5a605c"});                       // grey tube rail along the far pavement
    const cloth=[["#8d7f9b","#d9cfe0","#c58aa0"],["#f2f1ec","#2f7fb8","#e39a3a"]].map(([a,b,c_],i)=>{const m=picture(256,512,(c,w,h)=>{ // banners: our own patterns
      c.fillStyle=a;c.fillRect(0,0,w,h);c.fillStyle=b;c.beginPath();c.moveTo(0,h*(i?.72:.2));c.bezierCurveTo(w*.4,h*(i?.62:.1),w*.6,h*(i?.86:.5),w,h*(i?.7:.36));c.lineTo(w,h*(i?.82:.7));c.bezierCurveTo(w*.6,h*(i?.96:.9),w*.3,h*(i?.74:.6),0,h*(i?.86:.8));c.fill();c.fillStyle=c_;c.beginPath();c.ellipse(w*.5,h*(i?.32:.5),w*.28,w*.1,.5,0,7);c.fill();});m.side=T.DoubleSide;return m;});
    for(const x of [-10.1,23.5,60]){
      r.lamp(x,17.05,0,{y:-.004,height:9.6,reach:1.9,color:"#a4a8a7"});
      for(const i of [0,1]){const p=new T.Mesh(new T.PlaneGeometry(.72,1.9),cloth[i]);p.position.set(x+(i?.5:-.5),6.05,17.05);g.add(p);for(const y of [5.08,7.02])block(g,steel,x+(i?.08:-.88),x+(i?.88:-.08),y-.015,y+.015,17.035,17.065);}
    }
    // The two bridges run into the bus terminus deck. Of it stands here only a block at each bridge end, closed on every side and
    // carried by a round column; it belongs to this viewer, so the terminus itself can take its place on the map.
    const o_=k.group("opposite"),painted=picture(64,256,(c,w,h)=>{const q=c.createLinearGradient(0,0,0,h);[[0,"#8d7a4e"],[.12,"#a98c50"],[.45,"#a08550"],[.56,"#56808c"],[.88,"#456f85"],[.92,"#86908f"],[1,"#6d7270"]].forEach(([t,v])=>q.addColorStop(t,v));c.fillStyle=q;c.fillRect(0,0,w,h);}); // painted ochre over blue, the pictures on them left out
    const wallM=std("#a3968a",.92),under=clad.metal(std("#8b857a",.9),{sky:"#a39c91",town:"#8f887d",matte:.3,panel:[2.4,1.2],joint:16,line:"#5a544c",vary:.08});
    hk.shader(wallM,"fareast-deck",`float pk=dV(hkPos.xy*vec2(1.1,2.2))*.5+dV(hkPos.xy*vec2(4.7,3.1)+9.)*.3+dV(hkPos.xy*vec2(13.,8.)+4.)*.2;       // paint coming off the parapet
        outgoingLight*=mix(vec3(.90,.87,.84),vec3(1.24,1.12,1.0),smoothstep(.50,.56,pk)*smoothstep(9.7,10.4,hkPos.y))*(.84+.3*dV(vec2(hkPos.x*2.2,hkPos.y*.35)));`,{},"float hkNoise(vec2);float dV(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hkNoise(i),hkNoise(i+vec2(1.,0.)),f.x),mix(hkNoise(i+vec2(0.,1.)),hkNoise(i+1.),f.x),f.y);}");
    for(const [a,b,c] of [[-26,-19.3,-22.6],[35.1,42.3,41.4]]){ // the columns where they stand on the photograph of March 2025
      const back=38,Z=BZ;
      block(o_,under,a,b,5.8,6.4,Z,back);                               // the bridge's own soffit runs on below it, unbroken (02.jpg)
      block(o_,wallM,a,b,6.4,10.3,Z,back);block(o_,wallM,a,b,10.3,10.95,Z-.35,back);block(o_,wallM,a,b,10.95,11.1,Z,back);
      block(o_,wallM,a,b,11.1,12.9,Z,Z+.22);block(o_,wallM,a-.06,b+.06,12.9,13.05,Z-.06,Z+.28); // parapet of the roof garden
      const m=new T.Mesh(new T.CylinderGeometry(.62,.62,5.85,28),painted);m.position.set(c,2.795,36.2);o_.add(m);
    }
    // Its bed with a low stone edge (08.jpg, 2010); what grows in it now has not been seen, so it is bare soil.
    const bed=[...Array(12)].map((_,i)=>[-39.6+2.6*Math.cos(i*Math.PI/6),8.6+2.6*Math.sin(i*Math.PI/6)]),soil=std("#4a3d2e",1),out_=rim(bed,-.24,true);
    bed.forEach((p,i)=>{const n=(i+1)%12,q=bed[n],a=out_[i],b=out_[n];up(kerb,[p,q,b,a],.36);face(g,kerb,[[q[0],0,q[1]],[p[0],0,p[1]],[p[0],.36,p[1]],[q[0],.36,q[1]]]);face(g,kerb,[[a[0],.2,a[1]],[b[0],.2,b[1]],[b[0],.36,b[1]],[a[0],.36,a[1]]]);});up(soil,out_,.27);
    // The old banyan at the west end: trunk from 08.jpg (2010), crown still there on the satellite picture of 17 February 2025.
    const fig=window.HK_PROPS.tree({species:"banyan",height:15.5,spread:20,aerialRoots:.45,form:"spreading",seed:12});fig.position.set(-39.6,-.01,8.6);g.add(fig);
    const tar={surface:road,y:R};
    r.fade([[-48,Z2],[64,Z2]],{...tar,width:10,out:5,ends:4,side:1});r.fade([[64,NK-1.2],[64,Z2]],{...tar,y:R-.012,width:9,out:8,ends:1,side:-1});
    r.finish("street");
  }
};
