// Bank of America Tower, near: window frames, podium glazing and lettering, entrances, the west walk, the bridge and the roof.
// Lettering is what photographs show: the building's name (July 2010, March 2025, entrance September 2021) and the direction
// signs on the bridge (28 March 2025). Shop boards and posters have no recent photograph and stay blank.
window.BoaTowerClose=k=>{
  const {T,hk,K,M,clad,rooms,std,face,block,wall,beam,sides,pods,S,E,N1,N2,W,B,walk,path,off,side,HW,CX,CZ,sill,refuge,louvre,IN,SPLIT,tower,podium,shops,bridge,roof}=k;
  const lit=(color,glow=.5,more={})=>std(color,.8,0,{emissive:color,emissiveIntensity:glow,...more});
  const lamp=new T.MeshBasicMaterial({color:"#fff0d2"}),black=std("#18191a",.5,.2),see=std("#1b2224",.06,.1,{transparent:true,opacity:.24,depthWrite:false}),chrome=std("#c9cacb",.3,.6),edge=std("#d9d6ce",.7);
  const picture=(w,h,paint,more={})=>std("#fff",.5,0,{map:hk.canvas(w,h,paint),...more});
  const poster=(g,w,m,s0,s1,y0,y1,d)=>{const o=new T.Mesh(new T.PlaneGeometry(s1-s0,y1-y0),m);o.position.set(...w.at((s0+s1)/2,(y0+y1)/2,d));o.rotation.y=Math.atan2(w.n[0],w.n[1]);g.add(o);return o;};
  const std_g=std("#a9adae",.4),std_y=std("#d9a820",.7),std_o=std("#a98246",.9),wheel=new T.CylinderGeometry(.32,.32,.2,14).rotateZ(Math.PI/2);
  const arial="Arial,Helvetica,sans-serif",hei='"PingFang TC","Noto Sans TC","Microsoft JhengHei",sans-serif';

  k.extra.push(edge,chrome);

  // ---- tower windows: black frame, two uprights that leave a narrow, a wide and a narrow pane
  const [w2,h2]=K.win,f=.055;
  for(const w of sides)for(let r=0;r<K.rows;r++){
    if(r===louvre||refuge.includes(r))continue;
    const y0=sill(r),y1=y0+h2,d=IN+.06;
    for(const c of w.cols){
      const a=c-w2/2,b=c+w2/2;
      w.pane(tower,M.frame,a,b,y0,y0+f,d);w.pane(tower,M.frame,a,b,y1-f,y1,d);w.pane(tower,M.frame,a,a+f,y0+f,y1-f,d);w.pane(tower,M.frame,b-f,b,y0+f,y1-f,d);
      for(const x of [a+.5,b-.5])w.bar(tower,M.frame,x-.025,x+.025,y0+f,y1-f,IN+.01,d+.01,true,false);
    }
  }
  // car deck seen between the columns at the foot
  for(const w of [sides[1],sides[2],sides[3]])for(const c of [w.L*.2,w.L*.52,w.L*.8])w.pane(tower,lamp,c-.7,c+.7,18.55,18.62,K.out-1.34);

  // ---- letters: a dark shadow, a steel body in three layers and a bright face
  const words=(text,font,weight,color,gap=0)=>hk.canvas(2048,Math.round(2048*gap),(c,Wd,Hh)=>{
    // each character or word keeps its own proportions; the room left over goes between them, as on the building
    const parts=/^[A-Za-z ]+$/.test(text)?text.split(" "):[...text];c.font=`${weight} ${Math.round(Hh*1.2)}px ${font}`;c.textBaseline="alphabetic";c.fillStyle=color;
    if(Array.isArray(color)){const g=c.createLinearGradient(0,0,Wd,0);for(let i=0;i<=24;i++)g.addColorStop(i/24,color[(i*7+(i>>2))%color.length]);c.fillStyle=g;}
    const m=c.measureText(text),up=m.actualBoundingBoxAscent,k=(Hh-4)/(up+Math.max(0,m.actualBoundingBoxDescent)),ws=parts.map(t=>c.measureText(t).width*k),sum=ws.reduce((a,b)=>a+b,0);
    const zh=text.charCodeAt(0)>255,fit=Math.min(zh?1.32:1.25,(Wd-8)*(zh?.86:.87)/sum),space=parts.length>1?(Wd-8-sum*fit)/(parts.length-1):0;let x=4;
    parts.forEach((t,i)=>{c.save();c.translate(x,up*k+2);c.scale(k*fit,k);c.fillText(t,0,0);c.strokeStyle=c.fillStyle;c.lineJoin="round";c.lineWidth=Hh*(zh?.035:.03)/k;c.strokeText(t,0,0);c.restore();x+=ws[i]*fit+space;});});
  const letters=(g,w,text,s0,s1,y0,y1,font,weight,out=.17,tones=["#0d0d0e","#5f6264","#8f9395",["#e3e5e6","#b4b8ba","#cfd2d3","#9da1a3"]],glow=0)=>{
    const ratio=(y1-y0)/(s1-s0);
    tones.forEach((t,i)=>{const map=words(text,font,weight,t,ratio),e=i?out*(.45+.275*(i-1)):.025,sh=i?0:.05;
      poster(g,w,std("#fff",i===3?.35:.6,i===3?.35:0,{map,transparent:true,alphaTest:.35,...(glow&&i?{emissive:"#ffffff",emissiveMap:map,emissiveIntensity:glow}:{})}),s0-sh,s1-sh,y0-sh,y1-sh,e);});
  };
  const NAME="Bank of America Tower",ZH="美國銀行中心";
  letters(podium,S,NAME,...S.on(-10.1,4.3),13.5,14.5,arial,700);letters(podium,S,ZH,...S.on(-8.4,2.7),12.05,13.1,hei,600);
  letters(podium,E,NAME,...E.on(2.3,-12.3),13.45,14.45,arial,700);letters(podium,E,ZH,...E.on(.5,-10.45),12.05,13.1,hei,600);
  letters(podium,W,NAME,...W.on(15.6,3.9),14.72,15.6,arial,700);letters(podium,W,ZH,...W.on(14.5,6.1),10.78,11.75,hei,600);
  // harbour side: only the west end of the name is in a photograph (9 April 2021); its length is taken from the street side
  letters(podium,N1,NAME,...N1.on(-1.8,-16.2),13.5,14.5,arial,700);letters(podium,N1,ZH,...N1.on(-4.3,-15.4),12.05,13.1,hei,600);

  // ---- podium: uprights of the window bands at uneven steps, small square openings with a lamp between the lattices
  const rnd=hk.rng(71),steps=[.72,1.02,1.02,1.36,1.02];
  for(const w of pods){
    const west=w===W,[s0,s1]=west?w.on(K.S,2.9):[0,w.L],a=s0+.5,b=s1-(west?0:.5);
    for(const [y0,y1] of west?[B.b]:[B.a,B.b]){
      for(let x=a;x<b-.3;x+=steps[Math.floor(rnd()*5)])w.bar(podium,M.bronze,x-.03,x+.03,y0,y1,-.35,-.22,true,false);
      w.bar(podium,M.bronze,a,b,y0,y0+.07,-.35,-.2,false);w.bar(podium,M.bronze,a,b,y1-.07,y1,-.35,-.2,false);
      w.bar(podium,M.ledge,s0,west?w.range[1]:s1,y0-.05,y0,0,.14,false);
    }
    const hs=w.holes.map(([p,q])=>(p+q)/2),spots=[];
    hs.forEach((c,i)=>{if(!i)return;if(c-hs[i-1]<7)spots.push((c+hs[i-1])/2);else spots.push(hs[i-1]+2.85,c-2.85);});
    if(hs.length){const p=2.85;for(const [c,e] of [[hs[0],-1],[hs[hs.length-1],1]]){const x=c+e*p;if(x>.6&&x<w.range[1]-.6)spots.push(x);}}
    for(const c of spots){w.bar(podium,black,c-.19,c+.19,13.0,13.38,0,.03);w.pane(podium,std_g,c-.07,c+.07,13.12,13.26,.085);}
    if(!west)for(const [p,q] of w.holes)w.pane(podium,lamp,p+.7,q-.7,14.18,14.24,-1.52);
    else for(const [p,q] of w.holes)w.pane(podium,lamp,p+.7,q-.7,14.18,14.24,-1.52);
  }
  {// the band of glass on the west wall: sheets of uneven width, some bright and some dark, thin bars between (28 March 2025)
    const [z0,z1,y0,y1]=K.fins,[a,b]=W.on(z0,z1),split=W.on(SPLIT,SPLIT)[0],wide=[1.1,.55,1.5,.8,.45,1.25,.7];
    for(let s=a,i=0;s<b-.05;i++){const e=Math.min(b,s+wide[i%7]);if(i%5===1||i%5===4)for(const [p,q,d] of [[s,Math.min(e,split),.075],[Math.max(s,split),e,-.09]])if(q>p+.02)W.pane(podium,M.ribbonDark,p,q,y0,y1,d);W.bar(podium,M.frame,e-.02,e+.02,y0,y1,e<split?0:-.12,e<split?.1:-.05,true,false);s=e;}
    for(const y of [y0,y1])W.bar(podium,M.slate,a,b,y-.05,y+.05,0,.1,false);
  }

  // ---- under the canopy: round lamps
  {
    const disc=new T.CylinderGeometry(.13,.13,.03,14),at=[];for(let x=-24;x<24;x+=3.6)at.push([x,K.canopy[0]-.015,25.3]);for(let z=22;z>-30;z-=3.6)at.push([26.2,K.canopy[0]-.015,z]);
    const m=new T.InstancedMesh(disc,lamp,at.length),q=new T.Matrix4();at.forEach((p,i)=>m.setMatrixAt(i,q.makeTranslation(...p)));shops.add(m);
  }

  // ---- street fronts. x is given along Lambeth Walk, z along Cotton Tree Drive.
  const PS=(m,a,b,y0,y1,d)=>S.pane(shops,m,...S.on(a,b),y0,y1,d),BS=(m,a,b,y0,y1,d0,d1,...q)=>S.bar(shops,m,...S.on(a,b),y0,y1,d0,d1,...q);
  const PE=(m,a,b,y0,y1,d)=>E.pane(shops,m,...E.on(a,b),y0,y1,d),BE=(m,a,b,y0,y1,d0,d1,...q)=>E.bar(shops,m,...E.on(a,b),y0,y1,d0,d1,...q);
  for(const [P,runs] of [[BS,k.fronts.get(S)],[BE,k.fronts.get(E)]])for(const [a,b,y0,y1,kind] of runs)if(kind==="shop"){
    const n=Math.max(1,Math.round((b-a)/1.75)),q=(b-a)/n;for(let i=0;i<=n;i++)P(chrome,a+i*q-(i?.03:0),a+i*q+(i<n?.03:0),y0,y1,-.22,-.14,true,false);P(chrome,a,b,y0,y0+.07,-.22,-.13,false);P(chrome,a,b,y1-.07,y1,-.22,-.13,false);
  }
  // corner shop: a white board round the corner, kept blank
  BS(edge,20.3,K.E+.08,2.62,3.42,0,.08);BE(edge,13.9,K.S,2.62,3.42,0,.08,true);
  BE(black,-1.3,12.8,2.62,3.3,0,.05);BE(black,-9.1,-2.6,2.7,3.35,0,.05);
  // four poster windows under one long pale board
  BS(edge,-9.1,.9,2.72,3.4,0,.1);
  for(const [i,[a,b]] of [[-9,-6.95],[-6.55,-4.35],[-3.95,-1.75],[-1.35,.75]].entries()){
    const map=picture(384,360,(c,w,h)=>{const g=c.createLinearGradient(0,0,w,h),p=[["#dfe5e4","#a9bcc2"],["#e6ddd0","#c4a78d"],["#d8dfd2","#9fb09a"],["#e4e1de","#b3acb8"]][i];g.addColorStop(0,p[0]);g.addColorStop(1,p[1]);c.fillStyle=g;c.fillRect(0,0,w,h);const r=hk.rng(40+i);c.globalAlpha=.35;for(let j=0;j<5;j++){c.fillStyle=p[j%2];c.beginPath();c.ellipse(r()*w,r()*h,40+r()*90,30+r()*70,r()*3,0,7);c.fill();}});
    const [s0,s1]=S.on(a,b);poster(shops,S,map,s0+.05,s1-.05,.6,2.4,-.04);for(const [p,q,y0,y1] of [[a-.05,b+.05,.5,.56],[a-.05,b+.05,2.44,2.5],[a-.05,a+.01,.56,2.44],[b-.01,b+.05,.56,2.44]])BS(chrome,p,q,y0,y1,-.02,.05);
  }

  const DULL=["#0f0f10","#4c4a48","#6b6866",["#d9d5ce","#8d8985","#bdb8b1","#77736f"]];
  // ---- Entrance, x -14.1 to -9.4. Its shape comes from the photographs of 17 January 2020 and 11 September 2021 (field of view
  // 63 degrees, pitch 11.5): opening .54 and head of the sign .79 of the width above the floor, doors 3 m in. Five steps: 18 June 2007.
  {
    const x0=-14.1,x1=-9.4,c=(x0+x1)/2,zf=K.S,P=.72,y1=3.35,capstone=std("#e6e2d8",.6,0,{emissive:"#e9e4d8",emissiveIntensity:.2});
    const step=clad.tile(std("#dccfb6",.6),{color:"#dccfb6",grout:"#8f8470",size:[900,144],at:[c,0],bond:0,joint:5,vary:.07,gloss:.12});step.emissive=new T.Color("#d8c4a0");step.emissiveIntensity=.14;
    const tiled=(map,x,y)=>{map.wrapS=map.wrapT=T.RepeatWrapping;map.repeat.set(1/x,1/y);return map;};
    const veins=tiled(hk.canvas(1024,1024,(q,w,h)=>{ // grey marble with fine broken white veins
      const r=hk.rng(63);q.fillStyle="#5f605f";q.fillRect(0,0,w,h);
      for(let i=0;i<230;i++){let x=r()*w,y=r()*h,t=r()<.7?-1.1+r()*.9:r()*6.28;q.strokeStyle=`rgba(236,239,240,${.2+r()*.55})`;q.lineWidth=.7+r()*r()*1.8;q.beginPath();q.moveTo(x,y);for(let n=3+r()*6;n>0;n--){t+=(r()-.5)*1.3;x+=Math.cos(t)*(6+r()*16);y+=Math.sin(t)*(6+r()*16);q.lineTo(x,y);}q.stroke();}}),1.5,1.5),marble=std("#fff",.28,.02,{map:veins,emissive:"#ffffff",emissiveMap:veins,emissiveIntensity:.2});
    const grain=tiled(hk.canvas(512,512,(q,w,h)=>{const r=hk.rng(64);q.fillStyle="#5d5a57";q.fillRect(0,0,w,h);for(let i=0;i<15000;i++){q.fillStyle=["#3b3937","#7d7873","#6a6561","#938d86","#4b4846"][Math.floor(r()*5)];q.fillRect(r()*w,r()*h,1+r()*1.8,1+r()*1.8);}}),.8,.8),grainy=std("#fff",.45,0,{map:grain,emissive:"#ffffff",emissiveMap:grain,emissiveIntensity:.18});
    const cut=std("#3f4447",.5),mat=std("#7f7063",.95,0,{emissive:"#8a7665",emissiveIntensity:.3}),dark=std("#3a3029",.35,.1,{emissive:"#4a3c30",emissiveIntensity:.35}),panel=std("#5c4231",.22,.05,{emissive:"#8a5f3c",emissiveIntensity:.35}),matIn=std("#8a7462",.9,0,{emissive:"#9a7a5a",emissiveIntensity:.4}),warm=std("#ffe2a6",.8,0,{emissive:"#ffc964",emissiveIntensity:1.15}),cream=lit("#ecd49a",.6);
    for(let i=0;i<5;i++)block(shops,step,x0+.75,x1-.75,0,P-.144*i,zf+.3*i,zf+.3*(i+1),"bu");
    for(const [a,b] of [[x0,x0+.75],[x1-.75,x1]]){ // piers with grooves cut into the marble, pale caps
      block(shops,marble,a,b,0,y1,zf-.6,zf+.3,"ub");block(shops,capstone,a-.05,b+.05,3.14,3.3,zf-.6,zf+.38);block(shops,capstone,a-.02,b+.02,3.08,3.14,zf-.6,zf+.34);
      for(let i=1;i<7;i++){const x=a+(b-a)*i/7;face(shops,cut,[[x-.009,.12,zf+.304],[x+.009,.12,zf+.304],[x+.009,3.0,zf+.304],[x-.009,3.0,zf+.304]]);}
    }
    block(shops,marble,x0-.06,x1+.06,y1,4.58,zf-.6,zf+.4,"bu");block(shops,std("#4d4e4e",.3,0,{emissive:"#4d4e4e",emissiveIntensity:.3}),x0-.06,x1+.06,y1-.002,y1+.02,zf-.6,zf+.4,"tfbwe");BS(marble,x0-.1,x1+.1,3.56,3.68,.4,.47);S.pane(shops,grainy,...S.on(x0+.06,x1-.06),3.72,4.5,.43);
    for(const [a,b,y0,y2] of [[x0-.02,x1+.02,3.69,3.75],[x0-.02,x1+.02,4.47,4.53],[x0-.02,x0+.05,3.75,4.47],[x1-.05,x1+.02,3.75,4.47]])BS(capstone,a,b,y0,y2,.4,.5);
    {const w=wall([x1,zf+.44],[x0,zf+.44]),tone=["#1c1b1a","#6b6966","#8a8784",["#eceae6","#a5a29e","#d2cfca","#8d8a86"]];letters(shops,w,NAME,.42,4.3,4.15,4.43,arial,800,.08,tone,.22);letters(shops,w,ZH,.8,3.9,3.8,4.09,hei,700,.08,tone,.22);}
    // Outer passage: side walls of dark brown glass that mirror the lamps and the street, slatted ceiling. Then a beam with
    // the name, clear doors under it, an inner hall under a lit cove, and at its end a shutter, a shop and daylight.
    const a0=x0+.75,a1=x1-.75,zd=20.2,end=14.6,W2=a1-a0,yc=2.72;
    face(shops,mat,[[a0,P+.005,zf],[a1,P+.005,zf],[a1,P+.005,zd],[a0,P+.005,zd]]);face(shops,matIn,[[a0,P+.005,zd],[a1,P+.005,zd],[a1,P+.005,end],[a0,P+.005,end]]);
    for(const flip of [0,1]){
      const L=zf-.6-zd,map=hk.canvas(768,768,(q,w,h)=>{const r=hk.rng(71);if(flip){q.translate(w,0);q.scale(-1,1);} // doors at the right
        const g=q.createLinearGradient(0,0,0,h);g.addColorStop(0,"#33291f");g.addColorStop(.3,"#241c16");g.addColorStop(.62,"#2f251e");g.addColorStop(1,"#3a2d24");q.fillStyle=g;q.fillRect(0,0,w,h);
        q.filter="blur(5px)";q.fillStyle="rgba(196,188,174,.16)";q.fillRect(0,h*.74,w*.09,h*.2);q.fillStyle="rgba(30,24,20,.5)";q.fillRect(w*.17,h*.36,w*.06,h*.6);
        for(let i=0;i<120;i++){q.fillStyle=`rgba(${50+r()*34},${62+r()*36},${30+r()*18},.28)`;q.beginPath();q.ellipse(w*.44+(r()-.5)*w*.24,h*(.42+r()*.32),10+r()*13,6+r()*8,r()*3,0,7);q.fill();}
        q.fillStyle="rgba(22,20,19,.75)";q.fillRect(w*.38,h*.74,w*.12,h*.2);
        const e=q.createLinearGradient(0,0,w,0);e.addColorStop(0,"rgba(255,190,84,.35)");e.addColorStop(1,"rgba(255,204,112,1)");q.fillStyle=e;q.beginPath();q.moveTo(0,h*.335);q.lineTo(w,h*.285);q.lineTo(w,h*.335);q.lineTo(0,h*.36);q.fill();
        q.filter="blur(2px)";for(let i=0;i<4;i++){q.fillStyle="rgba(255,232,186,.95)";q.beginPath();q.arc(w*(.12+i*.24),h*(.05+i*.012),6,0,7);q.fill();}q.filter="none";
        const X0=.66,X1=.93,Y0=.12,Y1=.92,n=4; // a framed trellis in old bronze, crossing four times
        for(const [col,wide,o] of [["#0d0a08",13,2],["#5b4433",7,0]]){q.strokeStyle=col;q.lineWidth=wide;const L=[[X0,Y0,X0,Y1],[X1,Y0,X1,Y1],[X0,Y0,X1,Y0],[X0,Y1,X1,Y1]];
          for(let i=0;i<n;i++){const p=Y0+(Y1-Y0)*i/n,e=Y0+(Y1-Y0)*(i+1)/n;L.push([X0,p,X1,e],[X1,p,X0,e]);}
          for(const [x,y,X,Y] of L){q.beginPath();q.moveTo(w*x+o,h*y);q.lineTo(w*X+o,h*Y);q.stroke();}}});
      const w=flip?wall([a1,zf-.6],[a1,zd]):wall([a0,zd],[a0,zf-.6]);poster(shops,w,std("#fff",.12,.1,{map,emissive:"#ffffff",emissiveMap:map,emissiveIntensity:.95}),0,L,P,y1,0);
      for(const s of [.02,L*.52,L-.02])w.bar(shops,chrome,Math.max(0,s-.008),Math.min(L,s+.008),P,y1,0,.012,true,false);
      const u=flip?wall([a1,zd],[a1,end]):wall([a0,end],[a0,zd]);u.pane(shops,panel,0,u.L,P,yc);for(let i=1;i<5;i++)u.bar(shops,dark,u.L*i/5-.02,u.L*i/5+.02,P,yc,0,.02,true,false);u.bar(shops,warm,0,u.L,2.4,2.44,0,.03,false);
    }
    const slat=std("#a4a6a8",.3,.45,{emissive:"#8f9193",emissiveIntensity:.36}),slot=std("#262422",.8);
    face(shops,slot,[[a0,y1,zd],[a1,y1,zd],[a1,y1,zf],[a0,y1,zf]]);for(let z=zd+.24;z<zf-.7;z+=.1)block(shops,slat,a0,a1,3.283,3.295,z,z+.045,"t");for(const x of [c-.55,c+.55])block(shops,dark,x-.012,x+.012,3.25,3.27,zd+.2,zf-.7,"t");
    for(const x of [c-1.05,c,c+1.05])for(const [y,z] of [[3.345,zf+.12],[3.262,21.4]]){const m=new T.Mesh(new T.CylinderGeometry(.055,.055,.02,14),lamp);m.position.set(x,y,z);shops.add(m);}
    for(const x of [x0+.38,x1-.38]){const m=new T.Mesh(new T.CylinderGeometry(.05,.05,.02,14),lamp);m.position.set(x,y1-.006,zf+.39);shops.add(m);}
    block(shops,dark,a0,a1,yc,y1,zd-.3,zd+.18,"");
    const inner=wall([a1,zd+.19],[a0,zd+.19]);letters(shops,inner,NAME,.48,W2-.48,3.06,3.2,"Georgia,serif",600,.05,["#171513","#5c5044","#6d5f50","#8a7863"],.25);letters(shops,inner,ZH,.85,W2-.85,2.8,2.99,hei,600,.05,["#171513","#c79a45","#e0b45c","#f6cf7c"],.8);
    // the doors: clear glass, steel shoes and handles, a white strip with the building's name across them
    const door=wall([a1,zd-.06],[a0,zd-.06]);
    for(const [p,q] of [[0,.7],[.72,W2/2-.01],[W2/2+.01,W2-.72],[W2-.7,W2]]){door.pane(shops,see,p,q,P,yc);door.bar(shops,chrome,p,q,P+.01,P+.07,-.02,.02,false);door.bar(shops,chrome,p,q,yc-.05,yc,-.02,.02,false);}
    for(const s of [W2/2-.11,W2/2+.11])door.bar(shops,M.steel,s-.012,s+.012,P+.8,P+1.25,.03,.06);
    for(const p of [.76,W2/2+.04]){door.pane(shops,lit("#d9d6ce",.45),p,p+.8,1.68,1.75,.012);poster(shops,door,std("#fff",.6,0,{map:words(NAME,arial,700,"#2a2b2c",.05/.7),transparent:true,alphaTest:.35}),p+.05,p+.75,1.692,1.737,.02);}
    // cove: a bright tray inside a cream frame
    face(shops,cream,[[a0,yc,end],[a1,yc,end],[a1,yc,zd-.3],[a0,yc,zd-.3]]);block(shops,warm,a0+.45,a1-.45,yc-.05,yc-.02,end+.9,zd-.9,"t");
    for(const [p,q,z0,z1] of [[a0+.3,a0+.45,end+.75,zd-.75],[a1-.45,a1-.3,end+.75,zd-.75],[a0+.45,a1-.45,end+.75,end+.9],[a0+.45,a1-.45,zd-.9,zd-.75]])block(shops,cream,p,q,yc-.1,yc-.01,z0,z1,"t");
    // the end of the hall as seen through the doors in 2021: a counter in warm light, a shutter marked ENTRANCE, a sunny pane beside it. No shop names.
    const far_=wall([a1,end],[a0,end]),red=std("#7d3a2c",.5,0,{emissive:"#7d3a2c",emissiveIntensity:.4});
    const view=hk.canvas(1024,600,(q,w,h)=>{const r=hk.rng(83);q.fillStyle="#6b4a35";q.fillRect(0,0,w,h);
      const g=q.createLinearGradient(0,0,0,h);g.addColorStop(0,"#f0d5a0");g.addColorStop(.5,"#d9b98c");g.addColorStop(1,"#8a6a50");q.fillStyle=g;q.fillRect(0,0,w*.33,h);
      q.filter="blur(3px)";q.fillStyle="#fff1cf";for(const x of [.08,.22]){q.beginPath();q.ellipse(w*x,h*.2,w*.035,h*.035,0,0,7);q.fill();}q.fillStyle="#8c4a36";q.fillRect(0,h*.56,w*.33,h*.44);q.fillStyle="#d8cbb8";q.fillRect(0,h*.53,w*.33,h*.04);for(let i=0;i<14;i++){q.fillStyle=["#e9e2d2","#b2553c","#6d7a4a","#caa25a"][i%4];q.fillRect(w*(.01+r()*.29),h*(.38+r()*.1),w*.02,h*(.03+r()*.05));}
      const s=q.createLinearGradient(0,0,0,h);s.addColorStop(0,"#b9cde0");s.addColorStop(.35,"#e8eef2");s.addColorStop(.7,"#fbfaf6");s.addColorStop(1,"#cfc6ba");q.fillStyle=s;q.fillRect(w*.6,0,w*.4,h);
      for(let i=0;i<16;i++){q.fillStyle=["#8fa3ad","#c9b79c","#7f8f7a","#b7584a","#d9d5cb"][i%5];q.globalAlpha=.7;q.fillRect(w*(.6+r()*.37),h*(.34+r()*.2),w*(.02+r()*.05),h*(.08+r()*.18));}q.globalAlpha=1;
      q.fillStyle="#4a4742";for(const x of [.68,.88]){q.beginPath();q.ellipse(w*x,h*.6,w*.009,h*.022,0,0,7);q.fill();q.fillRect(w*x-w*.012,h*.62,w*.024,h*.26);}q.filter="none";
      q.strokeStyle="#7d3a2c";q.lineWidth=16;q.strokeRect(w*.6+8,8,w*.4-16,h-16);});
    poster(shops,far_,std("#fff",.4,0,{map:view,emissive:"#ffffff",emissiveMap:view,emissiveIntensity:1.05}),0,W2,P,yc,.01);
    {const s0=W2*.34,s1=W2*.59,shut=std("#b9b4aa",.5,.2,{emissive:"#b9b0a0",emissiveIntensity:.45});for(const s of [s0-.09,s1])far_.bar(shops,red,s,s+.09,P,yc,.02,.1,true,false);
    far_.pane(shops,shut,s0,s1,P,2.12,.05);for(let y=P+.07;y<2.1;y+=.08)far_.bar(shops,cut,s0,s1,y,y+.014,.05,.062,false);
    const sign=hk.canvas(512,200,(q,w,h)=>{q.fillStyle="#e9e4d8";q.fillRect(0,0,w,h);q.fillStyle="#26282a";q.font=`800 84px ${arial}`;q.textAlign="center";q.save();q.translate(w/2,h*.65);q.scale(.86,1.15);q.fillText("ENTRANCE",0,0);q.restore();});poster(shops,far_,std("#fff",.5,0,{map:sign,emissive:"#ffffff",emissiveMap:sign,emissiveIntensity:.6}),s0,s1,2.12,2.42,.07);}
    const greens=["#4c6a27","#6d8c35","#38521f","#8b9f42"].map(c=>std(c,.45,0,{side:T.DoubleSide,emissive:c,emissiveIntensity:.18})),r=hk.rng(5); // two black pots with broad heart-shaped leaves
    for(const x of [c-.92,c+.92]){
      const z=zf-1.0,p=new T.Mesh(new T.CylinderGeometry(.2,.13,.68,20),std("#232426",.4,.1,{emissive:"#232426",emissiveIntensity:.5}));p.position.set(x,P+.34,z);shops.add(p);
      for(let i=0;i<420;i++){const v=r(),h=.66+v*.98,a=r()*6.283,q=(.12+.25*Math.sin((v*.8+.12)*Math.PI))*(.45+r()*.65),l=.032+r()*.034,yaw=a+(r()-.5)*2.2,dx=Math.cos(yaw),dz=Math.sin(yaw),X=x+q*Math.cos(a),Z=z+q*Math.sin(a),y=P+h,tip=r()*1.5-.35,run=.8;
        const at=(u,w,d=0)=>[X+dx*u*l*run-dz*w*l,y-u*l*tip+d*l,Z+dz*u*l*run+dx*w*l],m=greens[Math.floor(r()*r()*4)];face(shops,m,[at(-.6,0,-.1),at(-.85,.6,.25),at(.1,.95,.3),at(1.6,0,-.3)]);face(shops,m,[at(-.6,0,-.1),at(1.6,0,-.3),at(.1,-.95,.3),at(-.85,-.6,.25)]);}
    }
    k.extra.push(step);
  }

  // ---- car park entry, x 2.3 to 10.2, a dark opening by day (10 July 2010), its plan from a night picture (18 June 2007): a curve climbing to the right between striped kerbs
  {
    const x0=2.3,x1=10.2,zf=K.S,zb=12.5,H=3.6,up=1.3,white=lit("#5f615f",.10),glow=lit("#c9ccc8",.45),A=(x,z)=>up*Math.max(0,(zf-1-z)/(zf-1-zb));
    const map=hk.canvas(768,1024,(c,w,h)=>{c.fillStyle="#55585a";c.fillRect(0,0,w,h);const r=hk.rng(3);for(let i=0;i<900;i++){c.fillStyle=r()<.5?"#4b4e5055":"#63676955";c.fillRect(r()*w,r()*h,4+r()*20,2+r()*7);}
      const arc=(q,lw,col,dash=[])=>{c.beginPath();c.setLineDash(dash);c.moveTo(w*.62+q,h);c.bezierCurveTo(w*.62+q,h*.55,w*.42+q,h*.3,-40+q*.2,h*.12);c.strokeStyle=col;c.lineWidth=lw;c.stroke();};
      arc(-14,8,"#e9b52a");arc(14,8,"#e9b52a");arc(330,30,"#e9b52a");arc(330,30,"#1b1c1d",[46,46]);arc(-330,30,"#e9b52a");arc(-330,30,"#1b1c1d",[46,46]);c.setLineDash([]);
      c.fillStyle="#e9b52a";c.font=`900 120px ${arial}`;c.textAlign="center";for(const [x,y,t] of [[w*.395,h*.88,0],[w*.81,h*.90,Math.PI]]){c.save();c.translate(x,y);c.rotate(t);c.scale(.56,.7);c.fillText("SLOW",0,0);c.restore();}});
    const road=std("#fff",.9,0,{map,emissive:"#ffffff",emissiveMap:map,emissiveIntensity:.05}),g=new T.PlaneGeometry(x1-x0,zf-zb,1,8).rotateX(-Math.PI/2),p=g.attributes.position;
    for(let i=0;i<p.count;i++)p.setY(i,A(0,p.getZ(i)+(zf+zb)/2));g.computeVertexNormals();const m=new T.Mesh(g,road);m.position.set((x0+x1)/2,.012,(zf+zb)/2);m.receiveShadow=true;shops.add(m);
    face(shops,white,[[x0,0,zf],[x0,0,zb],[x0,H,zb],[x0,H,zf]]);face(shops,white,[[x1,0,zb],[x1,0,zf],[x1,H,zf],[x1,H,zb]]);face(shops,white,[[x0,0,zb],[x1,0,zb],[x1,H,zb],[x0,H,zb]]);face(shops,lit("#4b4d4c",.08),[[x0,H,zb],[x1,H,zb],[x1,H,zf],[x0,H,zf]]);
    for(let i=0;i<4;i++)block(shops,glow,x0+1.2,x1-1.2,H-.06,H-.03,zf-1.6-i*2.6,zf-1.45-i*2.6,"t");
    for(const x of [x0,x1-.12])for(let i=0;i<9;i++)block(shops,i%2?black:std_y,x,x+.12,.02,1.0,zf-.5-i*.35-.35,zf-.5-i*.35,"u");
    block(shops,lit("#6d7276",.2),x1-1.7,x1-.2,.05,1.05,zf-3.6,zf-1.7,"u");block(shops,see,x1-1.7,x1-.2,1.05,2.2,zf-3.6,zf-1.7,"u");block(shops,white,x1-1.8,x1-.1,2.2,2.4,zf-3.7,zf-1.6);     // attendant's booth
    block(shops,std("#d8a51f",.6),x0+.5,x0+.8,.02,1.05,zf-2.1,zf-1.8,"u");beam(shops,edge,[x0+.65,.95,zf-1.95],[x0+4,1.0,zf-1.95],.08);                                                      // barrier
    letters(shops,S,ZH,...S.on(3,6.4),3.84,4.42,hei,600,.09);letters(shops,S,NAME,...S.on(7,12.6),3.9,4.36,arial,700,.09);
  }
  {// lift hall, x 11.4 to 15; what stands inside is inferred
    const x0=11.4,x1=15,zf=K.S,zb=16.2,H=3.4,st=lit("#b9ab95",.2),fl=std("#8d8577",.35,.05),cl=lit("#d5cdbd",.3);
    face(shops,fl,[[x0,.03,zf],[x1,.03,zf],[x1,.03,zb],[x0,.03,zb]]);face(shops,cl,[[x0,H,zb],[x1,H,zb],[x1,H,zf],[x0,H,zf]]);face(shops,st,[[x0,0,zf],[x0,0,zb],[x0,H,zb],[x0,H,zf]]);face(shops,st,[[x1,0,zb],[x1,0,zf],[x1,H,zf],[x1,H,zb]]);face(shops,st,[[x0,0,zb],[x1,0,zb],[x1,H,zb],[x0,H,zb]]);
    for(const x of [12,13.6]){block(shops,black,x-.06,x+1.06,.03,2.36,zb,zb+.04,"b");block(shops,M.steel,x,x+.49,.03,2.3,zb+.02,zb+.07,"b");block(shops,M.steel,x+.51,x+1,.03,2.3,zb+.02,zb+.07,"b");}
    for(let i=0;i<3;i++)block(shops,lamp,x0+.8,x1-.8,H-.05,H-.02,zf-1.4-i*2,zf-1.25-i*2,"t");
    PS(see,x0,x1,0,H,-.3);for(const x of [x0,x0+1.15,x1-1.2,x1-.05])BS(chrome,x,x+.05,0,H,-.33,-.26,true,false);BS(chrome,x0,x1,2.4,2.46,-.33,-.26,false);
  }
  // west side and the recess behind it: glazing bars, blank boards, lamps in the soffit
  {
    const [R0,R1,D,H]=K.arcade,low=K.low,a=.5,b=4;for(let i=0;i<=2;i++){const s=a+(b-a)*i/2;low.bar(shops,chrome,s-(i?.03:0),s+(i<2?.03:0),.3,2.9,-.22,-.14,true,false);}low.bar(shops,black,a,b,3,3.55,0,.06);BS(black,-25.3,-20.3,3,3.55,0,.06);
    for(const [p,q] of [[.8,5.6],[6.5,11.7]]){for(let i=0;i<=3;i++){const s=p+(q-p)*i/3;K.back.bar(shops,chrome,s-(i?.03:0),s+(i<3?.03:0),.25,2.9,-.15,-.07,true,false);}K.back.bar(shops,black,p,q,3,3.55,0,.06);}
    for(const z of [14.6,10.4,6])for(const x of [-27.4,-26.1]){const m=new T.Mesh(new T.CylinderGeometry(.09,.09,.02,12),lamp);m.position.set(x,H-.015,z);shops.add(m);}
  }
  for(const [w,runs] of [[N1,k.fronts.get(N1)],[N2,k.fronts.get(N2)],[k.NE,k.fronts.get(k.NE)],[S,k.fronts.get(S)]])for(const [a,b,,y1,kind] of runs)if(kind==="door"){const [s0,s1]=w.on(a,b);w.bar(shops,chrome,(s0+s1)/2-.012,(s0+s1)/2+.012,.02,y1,-.2,-.17,true,false);w.bar(shops,chrome,(s0+s1)/2+.08,(s0+s1)/2+.11,.95,1.25,-.2,-.12);}

  // ---- the walk along the west wall: ceiling lamps, blank panels between the shop windows
  {
    const {x0,z0,z1,q,deck}=walk;
    for(let z=21;z>z0+2;z-=3.4){const y=deck(z)+2.24;block(bridge,lamp,-30.5,-29.4,y,y+.03,z-.08,z+.08,"t");}
    for(const [z,m] of [[20.6,edge],[15.6,std("#c9a86a",.6)],[10.4,edge],[5.2,std("#a9b3a8",.6)],[.3,edge]]){const [s0,s1]=W.on(z,z-1.3);W.bar(shops,black,s0-.06,s1+.06,5.5,6.96,-.05,.04);W.pane(shops,m,s0,s1,5.56,6.9,.09);}
    for(let z=21.8;z>SPLIT+1;z-=2.45){const [s0]=W.on(z,z);W.bar(shops,M.steel,s0-.03,s0+.03,5.45,7.05,-.06,.03,true,false);}
    beam(bridge,chrome,[walk.L0+.35,5.75,19],[walk.L0+.35,5.75,14.9],.05);beam(bridge,chrome,[walk.L0+.35,5.45,14.8],[walk.L0+.35,1.0,7.6],.05);
    // a thin pipe and small lamps on the roof of the walk, against the wall (September 2010)
q(bridge,M.steel,-28.9,-28.82,8.35,8.43,-8,19,"u");for(const z of [17.5,10.6,4]){const y=8.35+(23.9-z)*.018;block(bridge,black,-28.98,-28.74,y,y+.16,z-.12,z+.12,"u");} // small lamps
  }

  // ---- bridge: posts every 2.65 m, white rails of upright bars, drain pipes, the joints of the roof edge, direction signs
  {
    const len=path.slice(1).map((p,i)=>Math.hypot(p[0]-path[i][0],p[2]-path[i][2])),total=len.reduce((a,b)=>a+b,0);
    const at=(s,d,h)=>{let i=0;while(i<len.length-1&&s>len[i]){s-=len[i];i++;}const t=s/len[i],a=off(i,d,h),b=off(i+1,d,h);return a.map((v,j)=>v+(b[j]-v)*t);};
    const seam=std("#8d9193",.8),fitting=std("#3f4143",.6),posts=[];for(let s=.1;s<total-.05;s+=2.62)posts.push(s);
    const bars=[],bar=new T.BoxGeometry(.028,.9,.028);
    for(const d of [-HW-.02,HW+.02]){
      for(const s of posts){beam(bridge,M.paint,at(s,d,0),at(s,d,2.86),.15);beam(bridge,M.paint,at(s,d,2.68),at(s,-Math.sign(d)*.05,2.8),.09);}
      for(const [h,t] of [[1.08,.07],[.1,.045]])for(let i=0;i<path.length-1;i++)beam(bridge,M.paint,off(i,d,h),off(i+1,d,h),t);
      for(let s=.24;s<total;s+=.135)if(!posts.some(p=>Math.abs(p-s)<.09))bars.push(at(s,d,.59));
      for(const s of [posts[0]+.18,posts[8]+.18]){const o=Math.sign(d)*.14,p=at(s,d+o,-.3),e=at(s,d+o,2.7),b=at(s,d*.72,-.85);beam(bridge,M.paint,p,e,.11);beam(bridge,M.paint,p,at(s,d*.9,-.8),.11);beam(bridge,M.paint,at(s,d*.9,-.8),b,.13);}
    }
    const m=new T.InstancedMesh(bar,M.paint,bars.length),q=new T.Matrix4();bars.forEach((p,i)=>m.setMatrixAt(i,q.makeTranslation(...p)));m.castShadow=true;bridge.add(m);
    for(const s of [7.6,15.4,23.2])for(const e of [-1,1])beam(bridge,M.groove,at(s,e*(HW+.355),2.74),at(s,e*(HW+.355),3.04),.02);
    for(let s=.75;s<total;s+=1.31)for(const e of [-1,1])beam(bridge,seam,at(s,e*(HW+.3),2.728),at(s,-e*.02,2.853),.018);
    for(let s=2;s<total-1;s+=5.2){const a=at(s,.55,2.68),b=at(Math.min(total,s+1.25),.55,2.68);beam(bridge,fitting,a,b,.11);beam(bridge,lamp,[a[0],a[1]-.075,a[2]],[b[0],b[1]-.075,b[2]],.05);}
    for(let i=0;i<path.length-1;i++)beam(bridge,fitting,off(i,.9,2.7),off(i+1,.9,2.7),.03);
    for(const s of [total-3.4,total-1.2]){const a=at(s,-HW+.1,.012),b=at(s,HW-.1,.012),c=at(s+.42,HW-.1,.012),d=at(s+.42,-HW+.1,.012);face(bridge,std_o,[a,d,c,b]);} // orange tactile strip
    {// West side of the landing: bare stained concrete with a rusty crack, and the bracket that is left of the old stairs (28 March 2025)
      const s0=23.72,s1=total,q=(m,p)=>{const g=new T.BufferGeometry();g.setAttribute("position",new T.Float32BufferAttribute([0,1,2,0,2,3].flatMap(i=>p[i]),3));g.setAttribute("uv",new T.Float32BufferAttribute([0,1,2,0,2,3].flatMap(i=>[[0,0],[1,0],[1,1],[0,1]][i]),2));g.computeVertexNormals();const o=new T.Mesh(g,m);o.castShadow=o.receiveShadow=true;bridge.add(o);};
      const stain=(w,h,seed,crack)=>std("#fff",.95,0,{map:hk.canvas(w,h,(c)=>{const r=hk.rng(seed);c.fillStyle="#85857f";c.fillRect(0,0,w,h);
        for(let i=0;i<w*2.2;i++){c.fillStyle=["#73736d","#a2a39e","#827f77","#948e84"][i%4];c.globalAlpha=.35;c.fillRect(r()*w,r()*h,1+r()*3,2+r()*r()*h*.3);}
        for(let i=0;i<w/2;i++){const x=r()*w,l=h*(.10+r()*r()*.65);c.globalAlpha=.08+r()*.22;c.fillStyle=["#86705a","#5f5c56","#6d6860","#c3c3bf"][Math.floor(r()*4)];c.fillRect(x,h*crack*(.9+r()*.25),1+r()*7,l);}
        if(crack){let y=h*crack;c.globalAlpha=1;for(let x=0;x<w;x+=2){y+=(r()-.5)*3+(h*crack-y)*.03;const s=Math.sin(x*.021)+Math.sin(x*.0083+2),e=Math.max(1,3+s*3+r()*4);c.globalAlpha=.55;c.fillStyle="#8b755d";c.fillRect(x,y-e*.8,2,e*2.6);c.globalAlpha=1;c.fillStyle=["#4d4136","#3a322b","#64533f"][Math.floor(r()*3)];c.fillRect(x,y,2,e);}}c.globalAlpha=1;})});
      const D=-HW-.135,web=stain(1024,320,91,.3),shelf=stain(512,128,92,0),e=[s0,s1];
      q(web,[at(e[0],D,-.85),at(e[1],D,-.85),at(e[1],D,.06),at(e[0],D,.06)]);q(shelf,[at(e[0],D+.5,-.95),at(e[1],D+.5,-.95),at(e[1],D,-.85),at(e[0],D,-.85)]);q(shelf,[at(s0,D+.5,-.95),at(s0,D,-.85),at(s0,D,-.3),at(s0,D+.5,-.3)]);q(shelf,[at(e[1],D,-.85),at(e[1],D+.5,-.95),at(e[1],D+.5,-.3),at(e[1],D,-.3)]);
      const [b0,b1]=[24.9,26.75],o=D-.7,top=-.62,P=(s,d,h)=>at(s,d,h);
      q(shelf,[P(b0,o,top),P(b1,o,top),P(b1,D,top),P(b0,D,top)]);q(shelf,[P(b0+.1,o+.12,top-.42),P(b1-.1,o+.12,top-.42),P(b1,o,top),P(b0,o,top)]);q(shelf,[P(b0+.1,D+.4,top-.6),P(b1-.1,D+.4,top-.6),P(b1-.1,o+.12,top-.42),P(b0+.1,o+.12,top-.42)]);
      q(shelf,[P(b0+.1,D+.4,top-.6),P(b0+.1,o+.12,top-.42),P(b0,o,top),P(b0,D+.4,top)]);q(shelf,[P(b1-.1,o+.12,top-.42),P(b1-.1,D+.4,top-.6),P(b1,D+.4,top),P(b1,o,top)]);
      for(const s of [25.1,26.1])beam(bridge,black,P(s,D-.42,top+.04),P(s+.36,D-.42,top+.04),.09);beam(bridge,M.steel,P(25.75,D-.25,top),P(25.75,D-.25,top+.45),.025);
    }
    // the south end: open on the map, where the district's bridge goes on; closed with the same railing when the model stands alone
    if(k.studio){const e=total-.03;for(const [h,t] of [[1.08,.07],[.1,.045]])beam(bridge,M.paint,at(e,-HW,h),at(e,HW,h),t);for(let d=-HW+.12;d<HW-.05;d+=.135)beam(bridge,M.paint,at(e,d,.1),at(e,d,1.08),.028);}
    {// City Hall, on the inner side of the east railing before the landing (28 March 2025)
      const s=23.55,a=at(s-.29,HW-.09,.86),b=at(s+.29,HW-.09,.86),map=picture(512,340,(c,w,h)=>{c.fillStyle="#16388f";c.fillRect(0,0,w,h);c.strokeStyle=c.fillStyle="#f4f6f8";c.lineWidth=15;c.beginPath();c.moveTo(88,95);c.lineTo(38,170);c.lineTo(88,245);c.stroke();c.textAlign="center";c.font=`700 74px ${arial}`;c.fillText("City Hall",250,130);c.font=`600 88px ${hei}`;c.fillText("大會堂",250,252);
        c.beginPath();c.arc(446,78,19,0,7);c.fill();c.lineWidth=19;c.lineCap="round";for(const l of [[446,112,440,182],[440,182,470,262],[440,182,410,262],[446,120,474,166],[446,120,414,164]]){c.beginPath();c.moveTo(l[0],l[1]);c.lineTo(l[2],l[3]);c.stroke();}});
      const p=new T.Mesh(new T.PlaneGeometry(.58,.385),map);p.position.set((a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2);p.rotation.y=Math.atan2(-side(4)[0],-side(4)[1]);bridge.add(p);const q=new T.Mesh(new T.BoxGeometry(.6,.4,.02),chrome);q.position.copy(p.position).add(new T.Vector3(side(4)[0]*.016,0,side(4)[1]*.016));q.rotation.y=p.rotation.y;bridge.add(q);}
    const board=(s0,s1,y0,y1,lines,ground,arrow)=>{
      const map=picture(768,Math.round(768*(y1-y0)/(s1-s0)),(c,w,h)=>{c.fillStyle=ground;c.fillRect(0,0,w,h);const n=lines.length,H=h/n;c.fillStyle="#f4f6f8";c.strokeStyle="#f4f6f8";
        lines.forEach(([zh,en],i)=>{const y=i*H,right=arrow==="ne",x=right?w*.13:w*.2;if(i){c.lineWidth=5;c.beginPath();c.moveTo(0,y);c.lineTo(w,y);c.stroke();}
          const put=(t,size,yy,font,weight)=>{c.font=`${weight} ${size}px ${font}`;const q=Math.min(1,w*(right?.68:.76)/c.measureText(t).width);c.save();c.translate(x,yy);c.scale(q,1);c.fillText(t,0,0);c.restore();};put(zh,H*.38,y+H*.47,hei,600);put(en,H*.31,y+H*.84,arial,700);
          c.lineWidth=H*.075;c.lineCap="round";c.lineJoin="round";c.beginPath();if(right){const X=w*.92,Y=y+H*.24,q=H*.42;c.moveTo(X-q,Y+q);c.lineTo(X,Y);c.moveTo(X-q*.8,Y);c.lineTo(X,Y);c.lineTo(X,Y+q*.8);}else{const X=w*.045,Y=y+H*.5,q=H*.3;c.moveTo(X+q*1.6,Y);c.lineTo(X,Y);c.moveTo(X+q*.8,Y-q*.8);c.lineTo(X,Y);c.lineTo(X+q*.8,Y+q*.8);}c.stroke();});});
      const w=s1-s0,c=at((s0+s1)/2,0,0),n=[-.72,0,.69],yaw=Math.atan2(n[0],n[2]),t=[n[2],0,-n[0]],y=c[1]+(y0+y1)/2;
      const plate=new T.Mesh(new T.PlaneGeometry(w,y1-y0),map);plate.position.set(c[0]+n[0]*.05,y,c[2]+n[2]*.05);plate.rotation.y=yaw;bridge.add(plate);
      const box=new T.Mesh(new T.BoxGeometry(w+.02,y1-y0+.02,.05),chrome);box.position.set(c[0],y,c[2]);box.rotation.y=yaw;bridge.add(box);
      for(const e of [-.32,.32])beam(bridge,chrome,[c[0]+t[0]*e*w,c[1]+y1,c[2]+t[2]*e*w],[c[0]+t[0]*e*w,c[1]+2.87,c[2]+t[2]*e*w],.03);
    };
    // from left to right for someone on the long bridge, looking at the building
    board(21.6,22.24,2.3,2.47,[["中西區海濱長廊–中環段(10分鐘)","C&W District Promenade-Central(10mins)"]],"#c41c63","w");
    board(22.75,23.51,2.12,2.5,[["美國銀行中心","Bank of America Tower"],["長江集團中心二期","Cheung Kong Center II"]],"#16388f","w");
    board(23.9,24.9,2.1,2.54,[["金鐘","Admiralty"],["金鐘巴士總站","Admiralty Bus Terminus"]],"#16388f","ne");
  }

  // ---- roof of the tower: fans of the cooling towers, pipes, a ladder; car deck of the podium: seven cars
  {
    const fan=(x,z,r)=>{const ring=new T.Mesh(new T.CylinderGeometry(r,r*1.04,.55,28,1,true),M.white);ring.material.side=T.DoubleSide;ring.position.set(x,134.45,z);roof.add(ring);const disc=new T.Mesh(new T.CylinderGeometry(r*.97,r*.97,.05,28),black);disc.position.set(x,134.3,z);roof.add(disc);
      for(let i=0;i<5;i++){const a=i*1.257;beam(roof,M.grey,[x,134.42,z],[x+r*.92*Math.cos(a),134.38,z+r*.92*Math.sin(a)],.16);}const hub=new T.Mesh(new T.CylinderGeometry(.26,.26,.3,14),M.grey);hub.position.set(x,134.5,z);roof.add(hub);};
    fan(-4.9,11,1.9);fan(3.45,11,1.25);fan(6.35,11,1.25);fan(15.6,11,1.9);
    for(const x of [-4.9,4.9,15.6])for(const z of [7.86,14.24])for(let i=0;i<8;i++)block(roof,black,x-2.7,x+2.7,131.7+i*.28,131.82+i*.28,z-.03,z+.03,"tu");
    for(const [x,a,b] of [[-8.2,7.4,14],[1.2,7.4,14],[11.5,7.4,14]])for(const e of [0,.35])beam(roof,M.steel,[x+e,131.75,a],[x+e,131.75,b],.2);
    for(const [x0,x1,z0,z1,h] of [[-19.4,-15,-14.5,-10,2.2],[6,9,-14.4,-10,1.6],[14.6,19.4,-7,-1,1.4],[14.8,19.2,-1+1.2,4.6,1.4],[-19.4,-15.2,-2.6,4.4,1.2]]){block(roof,M.grey,x0,x1,K.roof,K.roof+h,z0,z1,"u");for(let i=1;i<6;i++)block(roof,black,x0+.2,x1-.2,K.roof+h*i/7,K.roof+h*i/7+.06,z1,z1+.02,"btu");}
    for(let i=0;i<10;i++)block(roof,M.steel,13.82,13.9,131.8+i*.42,131.84+i*.42,-6.2,-5.7);for(const z of [-6.22,-5.7])block(roof,M.steel,13.86,13.9,K.roof,136.6,z,z+.03);
    for(const p of [[-13,-8],[13.7,-8],[13.7,6.8],[-13,6.8]].map((c,i,l)=>[c,l[(i+1)%4]]))beam(roof,M.steel,[p[0][0],137.1,p[0][1]],[p[1][0],137.1,p[1][1]],.05);
    const paint=["#d9dadb","#1c1e21","#8d9297","#2b3340","#e6e4de","#5b1f22"].map(c=>std(c,.3,.35)),glass=std("#14181b",.1,.2),tyre=std("#151515",.9);
    [[-14.4,0],[-12.3,1],[-9.9,2],[-4.2,3],[6.9,1],[16.7,4],[20.0,5]].forEach(([x,c],i)=>{
      const m=paint[c],y=K.deck,z=19.3+(i%3)*.15,hw=.88,L=[[-2.25,.35,.72],[-2.2,.72,.86],[-1.15,.92,.92],[-.45,1.42,1.42],[.95,1.44,1.44],[1.75,.98,.98],[2.2,.92,.92],[2.27,.4,.8]];
      const P=(j,e,h)=>[x+e*(hw-(h>1.2?.16:0)),y+h,z+L[j][0]];
      for(let j=0;j<L.length-1;j++){const a=L[j][2],b=L[j+1][2],pane=(j===2||j===4)?glass:m;face(podium,pane,[P(j,-1,a),P(j+1,-1,b),P(j+1,1,b),P(j,1,a)]);}
      face(podium,m,[P(0,-1,.3),P(0,-1,.72),P(0,1,.72),P(0,1,.3)]);face(podium,m,[P(7,1,.3),P(7,1,.8),P(7,-1,.8),P(7,-1,.3)]);
      for(const e of [-1,1]){const low=[[-2.25,.3],[2.27,.3],[2.27,.8],[2.2,.92],[1.75,.98],[-1.15,.92],[-2.2,.86]].map(([dz,h])=>[x+e*hw,y+h,z+dz]),top=[[-1.15,.92,0],[1.75,.98,0],[.95,1.44,.16],[-.45,1.42,.16]].map(([dz,h,n])=>[x+e*(hw-n),y+h,z+dz]);
        face(podium,m,e>0?low.reverse():low);face(podium,glass,e>0?top.reverse():top);
        for(const dz of [-1.4,1.4]){const w=new T.Mesh(wheel,tyre);w.position.set(x+e*(hw-.08),y+.32,z+dz);podium.add(w);}}
    });
    const line=std("#d8d6cc",.9);for(let x=-16;x<23;x+=2.45)block(podium,line,x-.05,x+.05,K.deck,K.deck+.055,17.6,22.4,"u"); // bays
  }

  // ---- Forecourt: the planted bed round the bridge pier with its crash barrier. Its kerb was solved from the photograph of
  // 4 September 2010 and is the same on 28 March 2025: a small palm and tan spiky plants at the pier, two dense small trees behind.
  const BED=[[-33,24.9],[-31.3,27.6],[-29.6,29.1],[-27.7,30],[-25.6,30],[-23.7,29.4],[-20.3,27.4],[-19.4,26.2],[-22.5,25.2],[-27,24.2],[-31,23.9]];
  const poly=(g,m,pts,y,holes=[])=>{const v=l=>l.map(([x,z])=>new T.Vector2(x,-z)),all=[...pts,...holes.flat()];for(const t of T.ShapeUtils.triangulateShape(v(pts),holes.map(v))){const a=t.map(i=>[all[i][0],y,all[i][1]]),up=(a[1][2]-a[0][2])*(a[2][0]-a[0][0])-(a[1][0]-a[0][0])*(a[2][2]-a[0][2]);face(g,m,up>0?a:a.reverse());}};
  const inset=(pts,d)=>pts.map((p,i)=>{const a=pts[(i+pts.length-1)%pts.length],b=pts[(i+1)%pts.length],l=Math.hypot(b[0]-a[0],b[1]-a[1]);return [p[0]+(b[1]-a[1])/l*d,p[1]-(b[0]-a[0])/l*d];});
  {
    const stone=std("#a09d95",.9),soil=std("#4a4035",1),inner=inset(BED,.18),n=BED.length,zinc=std("#a7acaf",.45,.4);
    BED.forEach((p,i)=>{const q=BED[(i+1)%n],a=inner[i],b=inner[(i+1)%n];face(shops,stone,[[p[0],-.14,p[1]],[q[0],-.14,q[1]],[q[0],.14,q[1]],[p[0],.14,p[1]]]);face(shops,stone,[[p[0],.14,p[1]],[q[0],.14,q[1]],[b[0],.14,b[1]],[a[0],.14,a[1]]]);});
    poly(shops,soil,inner,.12);
    const run=inset(BED,.45).slice(0,7); // crash barrier: two rounded ribs on short posts
    for(let i=0;i<run.length-1;i++){const [a,b]=[run[i],run[i+1]],d=[b[1]-a[1],a[0]-b[0]].map(v=>v/Math.hypot(b[0]-a[0],b[1]-a[1]));
      for(const y of [.5,.68])beam(shops,zinc,[a[0],y,a[1]],[b[0],y,b[1]],.1);for(const s of [0,1])face(shops,zinc,[[a,.5],[b,.5],[b,.68],[a,.68]].map(([p,y])=>[p[0],y,p[1]])[s?"reverse":"slice"]());beam(shops,zinc,[a[0]+d[0]*.1,.1,a[1]+d[1]*.1],[a[0]+d[0]*.1,.66,a[1]+d[1]*.1],.1);}
    const g=window.HK_PROPS.grove({group:shops,seed:"boa-tower"},undefined),y=.12;
    g.cover(inset(BED,.6),{y,height:.32,kind:"dark",tint:[.50,.44,.43],seed:2});
    g.shrubs([[-31.6,y,25.2],[-30.4,y,27.2],[-29,y,28.2]],{height:1.3,kind:"striped",tint:[.58,.44,.60],seed:3});g.shrubs([[-28.4,y,28.8],[-26,y,29.1],[-24,y,28.6]],{height:1.45,kind:"green",tint:[.37,.35,.36],seed:4});
    g.palm(-31.7,y,24.8,1.5,{kind:"date",reach:1.2,tint:[.65,.60,.50],seed:5});
    g.tree(-24.9,y,26.9,5.0,{kind:"camphor",spread:4.6,tint:[.45,.40,.42],seed:6});g.tree(-21.9,y,26.9,4.4,{kind:"camphor",spread:3.8,tint:[.45,.40,.42],seed:7});
    // ---- The black stone planters round the foot of the landing's stair, 28 March 2025 (their front also on 4 September 2010): a low
    // seat, a trough, a taller box behind it, and a wide trough that turns under the stair. Front corners and heights were solved from
    // the photographs; how far they reach back is inferred.
    const prism=(pts,h,rim=0)=>{const n=pts.length;for(let i=0;i<n;i++){const a=pts[i],b=pts[(i+1)%n];face(shops,M.black,[[a[0],-.01,a[1]],[b[0],-.01,b[1]],[b[0],h,b[1]],[a[0],h,a[1]]]);}
      if(!rim)return poly(shops,M.black,pts,h);const q=inset(pts,rim);for(let i=0;i<n;i++){const j=(i+1)%n,a=pts[i],b=pts[j],c=q[j],d=q[i];face(shops,M.black,[[a[0],h,a[1]],[b[0],h,b[1]],[c[0],h,c[1]],[d[0],h,d[1]]]);face(shops,M.black,[[c[0],h-.1,c[1]],[d[0],h-.1,d[1]],[d[0],h,d[1]],[c[0],h,c[1]]]);}poly(shops,soil,q,h-.08);return q;};
    prism([[-37.7,11],[-35.68,12.95],[-34.9,12.17],[-36.92,10.22]],.17);
    const low=prism([[-37.28,11],[-35.68,12.55],[-34.9,11.77],[-36.5,10.22]],.52,.13);prism([[-36.97,9.74],[-35.3,11.41],[-33.95,10.06],[-35.62,8.39]],1.47);
    const wide=prism([[-35.65,12.8],[-34.13,14.2],[-32.5,14.12],[-32.5,10.9],[-34.8,10.9],[-35.3,11.41],[-34.9,11.8]],.65,.14);
    const step=prism([[-34.75,12.45],[-34.2,13.05],[-33.3,13.05],[-33.3,11.3],[-34.6,11.3]],1.06,.12);prism([[-33.3,14.1],[-32.52,14.1],[-32.52,11.2],[-33.3,11.2]],1.85);
    g.cover(low,{y:.44,height:.12,kind:"green",tint:[.52,.42,.40],seed:21});g.cover(wide,{y:.57,height:.3,kind:"dark",tint:[.42,.40,.40],seed:22});g.shrubs([[-34.4,.98,12.6],[-33.7,.98,12.6],[-34.2,.98,11.8],[-35,.57,12.5]],{height:.75,kind:"green",tint:[.36,.35,.35],seed:23});
    g.plant("planter");
  }
  if(k.studio){
    // Lambeth Walk, solved from photographs 5 (4 September 2010) and 4 (10 July 2010): kerbs, loading bays, lines. Greyish pavers: 28 March 2025.
    const g=k.group("ground"),r=window.HK_PROPS.roadside({hk,group:g,seed:"boa-tower"}),R=-.14,kerb=std("#a09d95",.9);
    const KN=[[-45,15.2],[-37.4,20.3],[-34.1,22.6],...BED.slice(0,7),[-19,26.9],[-7,27.4],[9,28.5],[19.4,29.4],[27,31.9],[33.5,34.8]],KS=[[-45,45.5],[-36,41.8],[-29,39.2],[-23.4,36.9],[-17,35.7],[-11,35.2],[-2,35.9],[8.6,37.4],[17,38.4],[20.7,39.3],[23.5,41],[25.9,43.8],[27.3,47.5]];
    const brick=window.HK_PROPS.street({hk}).paving("#726f6a",[.6,.3],0),road=r.asphalt({along:"x",wear:.25});
    const back=[[33.5,-52],[-45,-52]],e=.7,foot=[[K.W+e,K.N+e],[K.W+e,20.4],[-25.6,K.S-e],[K.E-e,K.S-e],[K.E-e,K.NZ+e],[K.NX-e,K.NZ+e],[K.NX-e,K.N+e]];
    poly(g,brick,[...KN,...back],-.004,[foot]);poly(g,road,[...KN,[33.5,47.5],...[...KS].reverse()],R);
    const edge=(pts,s)=>{for(let i=0;i<pts.length-1;i++){const [a,b]=[pts[i],pts[i+1]],l=Math.hypot(b[0]-a[0],b[1]-a[1]),n=[-(b[1]-a[1])/l*.16*s,(b[0]-a[0])/l*.16*s],q=[[a[0]-n[0],.004,a[1]-n[1]],[b[0]-n[0],.004,b[1]-n[1]],[b[0],.004,b[1]],[a[0],.004,a[1]]],f=[[a[0],R,a[1]],[b[0],R,b[1]],[b[0],.004,b[1]],[a[0],.004,a[1]]];
      face(g,kerb,s>0?q.reverse():q);face(g,kerb,s>0?f:f.reverse());}};
    edge(KN,1);edge(KS,-1);
    // the bank across the street: ground cover behind dark railings, palms by the bridge, big trees
    const soil=std("#4d4a36",1),B1=[[26.5,51],[-34,51]];poly(g,soil,[...KS.slice(1),...B1],-.01);
    r.fade([[33.5,34.8],[33.5,-52],[-45,-52],[-45,15.2]],{surface:brick,y:-.004,width:7,out:6,ends:0,side:1});
    r.fade([[-45,10],[-45,45.5],[-36,41.8]],{surface:"asphalt",wear:.25,y:R,width:7,out:6,ends:0,side:1});r.fade([[27.3,47.5],[33.5,47.5],[33.5,29]],{surface:"asphalt",wear:.25,y:R,width:7,out:6,ends:0,side:1});
    r.fade([[-36,41.8],[-34,51],[26.5,51],[27.3,47.5]],{surface:soil,y:-.01,width:6,out:5,ends:0,side:1});
    const inn=KS.slice(2).map(([x,z],i,l)=>{const a=l[Math.max(0,i-1)],b=l[Math.min(l.length-1,i+1)],q=Math.hypot(b[0]-a[0],b[1]-a[1]);return [x-(b[1]-a[1])/q*.45,z+(b[0]-a[0])/q*.45];});r.rail(inn,{y:0,bars:true,color:"#2f3532",height:1.0});
    const shift=(pts,d)=>pts.map(([x,z],i,l)=>{const a=l[Math.max(0,i-1)],b=l[Math.min(l.length-1,i+1)],q=Math.hypot(b[0]-a[0],b[1]-a[1]);return [x+(b[1]-a[1])/q*d,z-(b[0]-a[0])/q*d];});
    for(const d of [.3,.52])r.line(shift(KS.slice(1,13),d),{y:R,color:"yellow",width:.09});
    const out=[[-44,18.6],[-38.2,23.1],[-34.1,28.5],[-31,30.4],[-27.9,30.9],[-19.8,30],[-9,28.9],[.6,28.1]];r.line(out,{y:R,color:"yellow",width:.1});
    for(const [p,q] of [[[-43,18.3],[-34.7,26.2]],[[-19.4,29.4],[-1,27.95]]])r.line([p,q],{y:R,width:.12,dash:1.1,gap:.8});
    for(let i=0;i<7;i++){const t=i/6;r.line([[-41.6+t*7.6,18.2+t*5.6],[-39.8+t*5.6,20.3+t*6.0]],{y:R,color:"yellow",width:.09});} // hatched bays
    for(let x=-18.6;x<-2;x+=1.55){const z=27+(x+19)*.036,o=29.5-(x+19)*.085;r.line([[x,z+.15],[x+1.3*(o-z)/2.4,o-.1]],{y:R,color:"yellow",width:.09});}
    r.line([[-30.4,34.2],[-16.8,32.9],[-9.8,32.1],[4,32.6],[17,34]],{y:R,width:.1,dash:2,gap:4});
    r.lamp(-32.4,24.2,-Math.PI/2,{y:.0,height:9,color:"#7f8488"});for(const [x,z] of [[-20.5,24.6],[6,26.2],[-31,20]])r.cover(x,z,{y:-.004,size:.7});
    const t=window.HK_PROPS.grove({group:g,seed:"boa-street"},undefined);
    t.cover([...inn.slice(0,10),[25,49.5],[-31,49.5]],{y:0,height:.45,kind:"green",tint:[.45,.42,.37],seed:11});
    t.palm(-19.6,0,39.6,8.6,{kind:"fan",reach:2.7,tint:[.53,.47,.46],seed:12});t.palm(-17.2,0,38.4,14.2,{kind:"royal",reach:3.4,tint:[.53,.48,.50],seed:13});t.palm(-22.4,0,45,8.2,{kind:"royal",reach:3.4,tint:[.53,.52,.43],seed:14});t.palm(-15,0,41,7,{kind:"fan",reach:2.4,tint:[.50,.44,.43],seed:15});
    t.tree(-19.5,0,47,15,{kind:"camphor",spread:12,tint:[.50,.44,.45],seed:16});t.tree(-13.5,0,43.5,9.5,{kind:"camphor",spread:7.5,tint:[.46,.42,.43],seed:17});t.tree(9,0,45.5,11.5,{kind:"camphor",spread:9.5,tint:[.59,.52,.50],seed:18});t.tree(18.5,0,45,11,{kind:"camphor",spread:9,tint:[.59,.52,.50],seed:19});
    t.tree(-35.3,0,17,8.2,{kind:"flame",spread:10.5,tint:[.5,.4,.46],seed:20}); // feathery tree by the bay, photographs 3 and 5
    t.plant("street");
    g.traverse(o=>{ // its crown is kept clear of the landing and the covered walk
      if(!o.isMesh||!/grove/.test(o.name))return;const G=o.geometry,P=G.attributes.position,I=G.index,n=I?I.count:P.count,at=i=>I?I.getX(i):i,keep=[];
      for(let i=0;i<n;i+=3){const v=[at(i),at(i+1),at(i+2)],x=Math.max(...v.map(j=>P.getX(j))),z=P.getZ(v[0]);if(!(z>6&&z<23.5&&x>(/wood/.test(o.name)?-34:-33.05)&&x<-28))keep.push(...v);}
      if(keep.length<n)G.setIndex(keep);});
    {// notice board on a thin post between the column and the lamp, 28 March 2025 and 4 September 2010; its words cannot be read and stay out
      const x=-33.6,z=22.65,ux=.92,uz=.39,at=(e,y,d)=>[x+ux*e-uz*d,y,z+uz*e+ux*d],plate=(m,h,a,c,d)=>face(g,m,[at(-h,a,d),at(h,a,d),at(h,c,d),at(-h,c,d)]),back=std("#8d9092",.5,.3);
      beam(g,back,[x,0,z],[x,3,z],.06);plate(back,.31,2.1,3.05,.035);plate(std("#e3e2dd",.5),.29,2.12,3.03,.04);face(g,back,[at(.31,2.1,.034),at(-.31,2.1,.034),at(-.31,3.05,.034),at(.31,3.05,.034)]);
    }
    r.finish("street");
  }
};
