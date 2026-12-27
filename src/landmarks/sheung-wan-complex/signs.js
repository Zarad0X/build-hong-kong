// Every word on the building, only as dated photographs show it (2019-07 to 2026-07; see the working note).
// Raised metal letters come from one painted sheet; each line is laid twice, the lower copy being its shadow.
(window.SHEUNG_WAN_COMPLEX??={}).signs=ctx=>{
  const {T,hk,map,M,NE,SE,SW,up,quad,face,fbox,towers,id}=ctx,[,,south,west]=towers;
  const SERIF='"Songti TC","Noto Serif TC","Noto Serif CJK TC",PMingLiU,"Times New Roman",serif',LATIN='"Times New Roman",Times,"Songti TC",serif',SANS='"PingFang HK","Noto Sans TC","Microsoft JhengHei",Arial,sans-serif';
  const S=2048,ROW=100;
  // name: [text, typeface, width of the drawn line in texture pixels, spread the characters evenly]
  const lines={
    townZh:["上環市政大廈",SERIF,1500,1],townEn:["SHEUNG WAN MUNICIPAL SERVICES BUILDING",LATIN,2040],
    foodZh:["上環熟食中心",SERIF,1500,1],foodEn:["SHEUNG WAN COOKED FOOD CENTRE",LATIN,1700],
    marketZh:["上環街市",SERIF,1000,1],marketEn:["SHEUNG WAN MARKET",LATIN,1040],
    civicZh:["上環文娛中心",SERIF,1500,1],civicEn:["SHEUNG WAN CIVIC CENTRE",LATIN,1400],
    n345:["345",LATIN,150],roadZh:["皇后大道中",SERIF,1000,1],roadEn:["QUEEN'S ROAD CENTRAL",LATIN,1100],
    sportZh:["上環體育館",SERIF,1400,1],sportEn:["SHEUNG WAN SPORTS CENTRE",LATIN,1400]};
  const keys=Object.keys(lines),H=ROW*keys.length;
  // The words are written once; the sheet for the letters lays them again and again to give each its own
  // thickness: dark sides down to the right, then the face (2026-07, 2023-10).
  const flat=hk.canvas(S,H,c=>{
    c.textBaseline="middle";c.fillStyle="#fff";
    keys.forEach((k,i)=>{const [text,font,w,spread]=lines[k],y=(i+.5)*ROW+(spread?1:3);c.font=`700 ${spread?80:96}px ${font}`;
      if(spread){c.textAlign="center";const n=text.length,a=48,b=w-48;[...text].forEach((ch,j)=>c.fillText(ch,a+(b-a)*j/(n-1),y));}
      else {c.textAlign="left";const m=c.measureText(text).width;c.save();c.translate(3,y);c.scale((w-12)/m,1);c.fillText(text,0,0);c.restore();}});
  });
  const sheet=hk.canvas(S,H,c=>{const tinted=colour=>{const t=document.createElement("canvas");t.width=S;t.height=H;const p=t.getContext("2d");p.drawImage(flat.image,0,0);p.globalCompositeOperation="source-in";p.fillStyle=colour;p.fillRect(0,0,S,H);return t;};
    const edge=tinted("#33322f");for(let q=6;q>0;q--)c.drawImage(edge,q*.8,q*.75);c.drawImage(tinted("#9c9890"),0,0);});
  const letter=new T.MeshStandardMaterial({map:sheet,roughness:.45,metalness:.1,transparent:true,depthWrite:false});letter.name="letters";
  const shade=new T.MeshBasicMaterial({map:flat,color:"#2c2924",opacity:.32,transparent:true,depthWrite:false});shade.name="letter_shadows";
  const place=(f,m,key,u0,u1,y0,y1,d,du=0,dy=0)=>{const i=keys.indexOf(key),w=lines[key][2]/S,v1=1-(i+.02)/keys.length,v0=1-(i+.98)/keys.length,F=face[f],pad=(y1-y0)*.12;
    quad("letters",m,F.at(u0+du,y0-pad+dy,d),F.at(u1+du,y0-pad+dy,d),F.at(u1+du,y1+pad+dy,d),F.at(u0+du,y1+pad+dy,d),F.n,[[0,v0],[w,v0],[w,v1],[0,v1]]);};
  const line=(f,key,u0,u1,y0,y1,d)=>{place(f,shade,key,u0,u1,y0,y1,d+.055,.05,-.06);place(f,letter,key,u0,u1,y0,y1,d+.12);};
  // Characters are square and hang out half a width at each end of the measured span.
  const name=(f,zh,en,[a,b],[c,e],[z0,z1],[y0,y1],d,Y)=>{const h=(z1-z0)*.12;const lift=z0>y1?Math.max(0,(z1-z0)*.27-(z0-y1)):0;line(f,zh,a-h,b+h,Y(z0)+lift,Y(z1)+lift,d);line(f,en,c,e,Y(y0),Y(y1),d);};
  name("ne","townZh","townEn",[-6.2,6.3],[-8.65,8.9],[21.65,22.45],[20.8,21.45],28.85,up);
  name("ne","foodZh","foodEn",[-5.8,6.1],[-6,6.3],[12.62,13.24],[12.08,12.56],32.4,NE);
  name("ne","marketZh","marketEn",[-5.7,-1.9],[-1,6],[1.8,2.24],[1.8,2.24],32.55,NE);
  name("sw","townZh","townEn",[-6.4,6.2],[-8.7,8.5],[16.92,17.65],[16.2,16.85],29.6,SW);
  name("sw","foodZh","foodEn",[-5.6,5.5],[-6.4,6.3],[12.3,12.92],[11.62,12.05],27.4,SW);
  name("sw","marketZh","marketEn",[-3.6,3.4],[-4,3.8],[10.2,10.85],[9.55,10.08],26.42,SW);
  name("sw","civicZh","civicEn",[-23,-14.2],[-23.4,-13.8],[12.78,13.42],[12.08,12.68],west.D,SW);
  name("sw","sportZh","sportEn",[13.9,23.1],[13.4,23.6],[12.4,13.16],[11.95,12.36],south.D,SW);
  name("se","townZh","townEn",[-6.2,6.9],[-8.5,9.2],[17.45,18.1],[16.6,17.25],25.35,SE);
  name("se","foodZh","foodEn",[-5,5.6],[-5.5,6.1],[13.2,13.8],[12.52,13.02],25.35,SE);
  name("se","marketZh","marketEn",[-3.2,3.4],[-3.6,3.85],[8.62,9.24],[7.95,8.42],25.35,SE);

  // ---- Printed boards and shopfronts, one sheet of paint. Every picture is our own drawing of what the real
  // one stands for (a hen, a fish, a kettle); words are only those read in the photographs at full size.
  const P={},W2=2048,H2=2048,k=map?.25:1;
  const boards=hk.canvas(W2*k,H2*k,c=>{
    c.scale(k,k);c.fillStyle="#ddd";c.fillRect(0,0,W2,H2);
    const r=hk.rng(1231),put=(n,x,y,w,h,paint)=>{P[n]=[x/W2,1-(y+h)/H2,(x+w)/W2,1-y/H2];c.save();c.beginPath();c.rect(x,y,w,h);c.clip();c.translate(x,y);paint(w,h);c.restore();};
    const txt=(t,x,y,px,color,font=SANS,align="center",max)=>{c.fillStyle=color;c.font=`700 ${px}px ${font}`;c.textAlign=align;c.textBaseline="middle";c.fillText(t,x,y,max);};
    const box=(x,y,w,h,colour)=>{c.fillStyle=colour;c.fillRect(x,y,w,h);};
    const oval=(x,y,a,b,colour,t=0)=>{c.fillStyle=colour;c.beginPath();c.ellipse(x,y,a,b,t,0,7);c.fill();};
    const shape=(colour,pts)=>{c.fillStyle=colour;c.beginPath();pts.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.closePath();c.fill();};
    const stroke=(colour,w,pts)=>{c.strokeStyle=colour;c.lineWidth=w;c.lineCap="round";c.beginPath();pts.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.stroke();};
    // Lines too small to read.
    const small=(x,y,w,n,step,colour)=>{for(let i=0;i<n;i++){let q=x;while(q<x+w*(.72+.28*r())){const l=3+r()*9;box(q,y+i*step,l,step*.42,colour);q+=l+2.5;}}};
    // Food signs, drawn on a field of 100 by 100 that sits low in its panel.
    const art={
      hen(){oval(50,60,27,19,"#f4d35a");shape("#f4d35a",[[28,56],[18,30],[34,42],[42,50]]);shape("#e8b63e",[[70,50],[92,28],[88,62],[74,68]]);oval(22,30,8,8,"#f7dc72");shape("#d8452e",[[17,23],[20,15],[24,20],[28,16],[28,25]]);shape("#e58a2c",[[14,29],[5,32],[14,35]]);stroke("#d98a2a",3,[[45,78],[44,92]]);stroke("#d98a2a",3,[[56,78],[57,92]]);},
      fish(){c.strokeStyle="#e9f3f8";c.lineWidth=17;c.beginPath();c.arc(50,48,29,.5,3.3);c.stroke();oval(72,66,13,10,"#f1f7fa",.8);shape("#dbe9f0",[[14,48],[6,22],[24,32],[34,16],[31,46]]);oval(75,64,2.6,2.6,"#23425c");for(let i=0;i<4;i++)stroke("#9fc0d2",2,[[30+i*9,62+i*4],[36+i*8,70+i*2]]);},
      prawn(){c.strokeStyle="#f5b9a4";c.lineWidth=15;c.beginPath();c.arc(48,40,22,2.4,6.2);c.stroke();oval(69,48,10,14,"#f7c9b6",.3);for(let i=0;i<5;i++)stroke("#e08f78",2,[[31+i*7,42],[29+i*8,58]]);stroke("#f3b39d",2,[[72,56],[92,30]]);stroke("#f3b39d",2,[[74,58],[95,50]]);oval(38,82,18,10,"#d8483a");for(const q of [-1,1]){stroke("#d8483a",4,[[38+q*15,80],[38+q*26,70]]);oval(38+q*28,67,5,5,"#d8483a");stroke("#d8483a",2.5,[[38+q*12,88],[38+q*22,95]]);}},
      roast(){shape("#f2b63c",[[32,12],[66,10],[72,44],[62,58],[38,58],[28,42]]);stroke("#d9902c",3,[[40,58],[37,76]]);stroke("#d9902c",3,[[58,58],[61,76]]);oval(52,84,34,11,"#d8552e");oval(46,81,24,6,"#f0a13c");oval(22,82,7,7,"#f0a13c");},
      meat(){oval(32,32,18,14,"#f7e2dc");oval(68,32,17,14,"#f3cfc6");oval(32,36,8,5,"#e79a90");oval(68,36,8,5,"#d9857b");for(const x of [18,46,54,82])oval(x,20,5,7,"#f3d3ca");shape("#c93c33",[[10,82],[34,58],[88,62],[92,76],[48,92]]);stroke("#f5d8cf",4,[[24,80],[44,68],[78,70]]);},
      veg(){oval(48,50,26,20,"#f2a02c");for(const x of [34,48,62])stroke("#d67c1c",3,[[x,33],[x-2,50],[x,69]]);shape("#4f8a3a",[[46,32],[50,18],[58,20],[54,33]]);oval(74,72,22,10,"#4a2f66",-.5);oval(22,72,12,10,"#4d9447");oval(32,80,10,9,"#63aa52");},
      flower(){for(let q=0;q<3;q++)for(let i=0;i<9;i++){const a=i/9*6.283+q*.4,d=24-q*8;oval(50+Math.cos(a)*d,44+Math.sin(a)*d,11-q*2,8-q,["#d23b59","#e25d74","#f08c97"][q],a);}shape("#5f9a4b",[[42,72],[18,86],[36,92],[50,78]]);stroke("#4c7f3b",4,[[50,70],[56,96]]);},
      shirt(){shape("#f2f2ee",[[30,16],[42,22],[58,22],[70,16],[92,34],[82,46],[74,40],[74,70],[28,70],[28,40],[18,46],[8,34]]);shape("#30384e",[[56,54],[70,54],[72,76],[90,88],[84,95],[60,86]]);},
      pot(){shape("#e8ece6",[[30,34],[62,34],[72,78],[20,78]]);shape("#cdd6d0",[[34,24],[58,24],[62,34],[30,34]]);oval(46,20,6,5,"#f4f6f1");stroke("#e8ece6",6,[[68,50],[88,34]]);c.strokeStyle="#e8ece6";c.lineWidth=5;c.beginPath();c.arc(22,54,14,1.7,4.7);c.stroke();oval(70,86,20,8,"#f0c98a");},
      dimsum(){oval(50,64,38,24,"#b98a3e");oval(50,58,36,20,"#e2bd6c");for(const [x,y] of [[36,56],[52,50],[66,58],[48,66]]){oval(x,y,11,8,"#fbf7ea");stroke("#d9cfae",1.5,[[x-4,y-3],[x,y+2],[x+4,y-3]]);}},
      noodles(){shape("#c43b32",[[14,56],[86,56],[72,88],[28,88]]);oval(50,56,36,9,"#f3e2ae");for(let i=0;i<6;i++)stroke("#e2c87a",2.5,[[28+i*8,56],[32+i*7,48],[38+i*7,57]]);stroke("#e9d9c0",3,[[40,50],[90,18]]);stroke("#e9d9c0",3,[[48,50],[94,24]]);for(const x of [30,46])stroke("rgba(255,255,255,.55)",4,[[x,40],[x+5,30],[x-2,20],[x+4,10]]);},
      office(){for(let i=0;i<3;i++)oval(50,34+i*4,22-i*6,12-i*3,["#f7e3cf","#d8702c","#f7e3cf"][i]);small(14,58,72,2,14,"#3a2a1c");small(20,86,60,1,9,"#3a2a1c");}};
    // [picture, colour above, colour below, words read on the real panel]
    const food={hen:["#8a4a8c","#d9b7cf","家禽"],fish:["#1d6fb2","#a5d3ea",""],roast:["#c94a5a","#f3b9a4","燒味"],prawn:["#1b74b8","#9fd0ea","蝦蟹"],meat:["#c9414e","#f0b8ac","肉類"],veg:["#1f7f6e","#9ad0b4","蔬果"],shirt:["#155fae","#86bde4","乾貨"],flower:["#8c3f74","#e3b0c4","鮮花"],
      pot:["#14707c","#a7d2cd","西式美食"],dimsum:["#c5a22f","#f2e6a4","中式美食"],noodles:["#6d3a63","#cf9fb4","粉麵"],office:["#e8833a","#f4b27a",""]};
    const panel=(x,y,w,h,key,floor,named=true)=>{const [a,b,word]=food[key],g=c.createLinearGradient(0,y,0,y+h);g.addColorStop(0,a);g.addColorStop(1,b);c.fillStyle=g;c.fillRect(x,y,w,h);
      const s=Math.min(w,h*.72)/100;c.save();c.translate(x+(w-100*s)/2,y+h-100*s-h*.02);c.scale(s,s);art[key]();c.restore();
      const px=Math.min(w*.2,h*.15);if(floor)txt(floor,x+w*.05,y+px*.75,px,"#fff",SANS,"left");
      if(!named||!word)return;
      // Written across on a slip, then cut into characters that run down the edge of the panel.
      const slip=document.createElement("canvas"),q=Math.ceil(px*k);slip.width=q*word.length;slip.height=q;const p=slip.getContext("2d");p.fillStyle="#26323a";p.font=`700 ${q*.92}px ${SANS}`;p.textBaseline="middle";p.textAlign="left";p.fillText(word,q*.04,q*.52,q*word.length);
      for(let i=0;i<word.length;i++)c.drawImage(slip,i*q,0,q,q,x+w-px*1.2,y+px*.3+i*px*1.02,px,px);};
    const grid=(w,h,n,m,gap,keys,floors,back)=>{box(0,0,w,h,back);const a=(w-gap)/n,b=(h-gap)/m;keys.forEach((q,i)=>panel(gap+(i%n)*a,gap+(i/n|0)*b,a-gap,b-gap,q,floors[i/n|0]));};
    const noise=(w,h,n,a)=>{for(let i=0;i<n;i++){c.fillStyle=r()<.5?`rgba(30,22,14,${a})`:`rgba(255,250,235,${a*.7})`;c.fillRect(r()*w,r()*h,2+r()*16,1+r()*6);}};
    put("smoke",0,0,400,800,(w,h)=>{box(0,0,w,h,"#d9cfd0");box(0,0,w,204,"#1c6f93");box(0,h-122,w,122,"#1c6f93");
      txt("請支持",w/2,43,55,"#fff");txt("無煙街市",w/2,117,80,"#fff");txt("Please support a smoke-free market",w/2,181,23,"#fff",SANS,"center",w-18);
      box(0,204,w,54,"#b3262b");txt("違例吸煙定額罰款",130,221,28,"#fff");txt("Fixed penalty for smoking offence",130,245,14.5,"#fff",SANS,"center",236);txt("$1,500",322,231,43,"#fff");
      // A crowded hall under a pink wash, without faces.
      for(let j=0;j<13;j++)for(let i=0;i<15;i++){const y=276+j*31,x=i*28+(j%2)*14+r()*8,q=.6+j*.05;oval(x,y+12,10*q,12*q,`hsla(${330+r()*60},${22+r()*25}%,${48+r()*34}%,.7)`);oval(x,y-3,5.5*q,6.5*q,`rgba(${90+r()*60},${60+r()*40},${66+r()*40},.65)`);}
      c.strokeStyle="#c41f2b";c.lineWidth=22;c.beginPath();c.arc(w*.5,430,94,0,7);c.stroke();box(w*.5-62,420,118,20,"#eee");box(w*.5+40,420,16,20,"#c98a5a");c.beginPath();c.moveTo(w*.5-66,364);c.lineTo(w*.5+66,496);c.stroke();
      txt("室內範圍全面禁煙",w/2,h-84,38,"#fff",SANS,"center",w-20);txt("Smoking is prohibited in indoor areas",w/2,h-42,21,"#fff",SANS,"center",w-20);});
    put("floors",410,0,300,430,(w,h)=>grid(w,h,3,3,7,["office","pot","dimsum","shirt","meat","veg","hen","fish","roast"],["2/F","1/F","G/F"],"#cfd4d6"));
    put("list",720,0,420,330,(w,h)=>{box(0,0,w,h,"#7f8b92");["2/F","1/F","G/F"].forEach((q,j)=>{box(8,14+j*106,62,64,"#efe9a4");txt(q,39,46+j*106,29,"#25313a");});
      ["office","pot","dimsum","noodles","meat","veg","flower","shirt","fish","hen","prawn","roast"].forEach((q,i)=>panel(78+(i%4)*86,8+(i/4|0)*107,80,100,q,""));});
    put("rail",1150,0,890,120,(w,h)=>{box(0,0,w,h,"#c9cdcc");["dimsum","shirt","veg","meat","flower","pot"].forEach((q,i)=>panel(5+i*147.5,5,142,h-10,q,i>0&&i<5?"1/F":"",false));});
    put("pairA",1150,130,440,150,(w,h)=>{box(0,0,w,h,"#aeb7bd");panel(36,10,180,h-20,"prawn","G/F");panel(224,10,180,h-20,"roast","G/F");});
    put("pairB",1600,130,440,150,(w,h)=>{box(0,0,w,h,"#aeb7bd");panel(36,10,180,h-20,"hen","G/F");panel(224,10,180,h-20,"fish","G/F");});
    // Head of the great stair: a line of welcome over two rows of the restaurants' own posters. Their names are left as small print.
    put("welcome",0,810,1120,460,(w,h)=>{box(0,0,w,h,"#5d6468");const cell=(x,y,a,b,i)=>{const hue=[18,28,130,145,170,30,300,120,60,320,2,175,95,330,48,24,170,20][i],pale=i===8||i===11||i===12;const g=c.createLinearGradient(0,y,0,y+b);g.addColorStop(0,`hsl(${hue},${pale?16:56}%,${pale?84:47}%)`);g.addColorStop(1,`hsl(${hue+16},${pale?18:50}%,${pale?78:67}%)`);c.fillStyle=g;c.fillRect(x,y,a,b);
        const ink=pale?"#b3322c":"#fff6dc";small(x+a*.14,y+b*.1,a*.72,2,b*.11,ink);small(x+a*.2,y+b*.8,a*.6,2,b*.08,pale?"#444":"rgba(40,26,14,.7)");
        c.save();const s=Math.min(a,b*.5)/100;c.translate(x+(a-100*s)/2,y+b*.33);c.scale(s,s);art[["noodles","dimsum","pot","meat","fish","roast","veg","prawn","hen"][(i*5+2)%9]]();c.restore();};
      for(let i=0;i<18;i++)cell(12+(i%9)*122,142+(i/9|0)*158,112,148,i);for(const x of [12,988]){const g=c.createLinearGradient(x,0,x+120,130);g.addColorStop(0,"#eda23c");g.addColorStop(1,"#f7e0a4");c.fillStyle=g;c.fillRect(x,8,120,124);}
      box(142,8,836,124,"#ece6d2");txt("歡迎光臨上環熟食中心(二樓)",w/2,48,54,"#3d3a30",SERIF);txt("Welcome to Sheung Wan Cooked Food Centre(2/F)",w/2,102,34,"#3d3a30",LATIN,"center",800);});
    put("street",0,1280,1120,60,(w,h)=>{box(0,0,w,h,"#8f8f8e");for(let i=1;i<9;i++)box(i*w/9,0,1.6,h,"#666");txt("345  皇后大道中  QUEEN'S ROAD CENTRAL",w/2,h/2,37,"#1d2022");});
    put("box",0,1350,1120,142,(w,h)=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,"#c0c3c4");g.addColorStop(1,"#a2a6a8");c.fillStyle=g;c.fillRect(0,0,w,h);
      for(let i=0;i<70;i++){const x=r()*w,l=h*(.25+.75*r());c.fillStyle="rgba(60,58,54,.07)";c.fillRect(x,h-l,2+r()*5,l);}for(let i=1;i<9;i++)box(i*w/9,0,1.4,h,"rgba(70,72,74,.5)");
      txt("上環市政大廈",160,h*.54,50,"#1d2022");txt("SHEUNG WAN MUNICIPAL SERVICES BUILDING",712,h*.55,37,"#1d2022",SANS,"center",740);});
    // ---- Rooms seen from the street.
    const crate=(x,y,w,h,q)=>{box(x,y,w,h,q);box(x,y,w,h*.12,"rgba(255,255,255,.3)");for(let i=1;i<5;i++)box(x+i*w/5,y+h*.3,2,h*.5,"rgba(0,0,0,.25)");};
    const heap=(x,y,w,n,cols)=>{for(let i=0;i<n;i++)oval(x+r()*w,y-r()*14,5+r()*7,4+r()*6,cols[r()*cols.length|0]);};
    // The ground floor: tiled wall under tubes, red shelves, hanging meat under red lamps, crates and foam boxes (2021-09, 2021-11).
    put("stalls",0,1500,1120,360,(w,h)=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,"#6a4a26");g.addColorStop(.18,"#d8a558");g.addColorStop(.55,"#b98746");g.addColorStop(1,"#5c4630");c.fillStyle=g;c.fillRect(0,0,w,h);noise(w,h,900,.05);
      for(let i=0;i<5;i++)box(i*230+20,24,150,9,"#fff4d2");for(let i=0;i<4;i++){box(i*290,40,6,h,"#574431");}box(0,14,w,5,"#8c3b2a");
      const bay=(x,kind)=>{box(x,60,268,h-100,["#54403a","#38322b","#5f4b40","#4a4134"][kind]);box(x+20,62,228,30,["#85574c","#54685a","#a8946a","#7f5a50"][kind]);small(x+54,70,160,1,34,"#fff3d6");
        for(let j=0;j<3;j++){const y=150+j*52;box(x+8,y,252,6,"#3b2a1e");let q=x+12;while(q<x+246){const a=5+r()*r()*20,b=9+r()*28,l=26+r()*40,hue=r()<.75?12+r()*42:r()*360;box(q,y-b,a,b,`hsl(${hue},${10+r()*32}%,${l}%)`);box(q,y-b,a,2,"rgba(255,240,210,.35)");if(a>9)box(q+2,y-b*.6,a-4,b*.22,`hsl(${hue+20},14%,${l>46?30:74}%)`);q+=a+1;}box(x+8,y+6,252,9,"rgba(20,12,6,.4)");}
        if(kind===1||kind===2)for(let i=0;i<7;i++){stroke("#2b1a14",2,[[x+28+i*34,96],[x+28+i*34,112]]);oval(x+28+i*34,132,9,22,["#96584a","#b98d7c","#75443b"][i%3]);oval(x+28+i*34,104,10,6,"#e09a78");}};
      [0,1,2,3].forEach(i=>bay(i*290+12,(i*3+1)%4));
      for(let i=0;i<13;i++){const x=i*88+r()*14,a=64+r()*18,q=["#d9d6ca","#4c627f","#8a4a40","#55705a","#a88a62"][r()*5|0];crate(x,h-54,a,44,q);heap(x+8,h-56,a-16,16,[["#66803f","#8c9f62","#4a6638"],["#bf8544","#a9543c","#c9a856"],["#ded6c0","#b7bf90","#8fa468"]][i%3]);}
      box(0,h-10,w,10,"#4b3c2d");noise(w,h,1500,.07);
      // Warm under the tubes, dark along the foot and in the corners.
      const v=c.createLinearGradient(0,0,0,h);v.addColorStop(0,"rgba(255,196,110,.2)");v.addColorStop(.5,"rgba(255,176,90,.08)");v.addColorStop(1,"rgba(24,12,4,.5)");c.fillStyle=v;c.fillRect(0,0,w,h);for(let i=0;i<5;i++){const x=i*290,q=c.createLinearGradient(x-46,0,x+46,0);q.addColorStop(0,"rgba(20,10,4,0)");q.addColorStop(.5,"rgba(20,10,4,.5)");q.addColorStop(1,"rgba(20,10,4,0)");c.fillStyle=q;c.fillRect(x-46,40,92,h);}});
    // Fronts of the counters: foam boxes, cartons and plastic crates in uneven stacks.
    const stack=(w,h,back,row)=>{box(0,0,w,h,back);let y=h;while(y>4){let x=-r()*20;const b=row*(.8+r()*.4);while(x<w){const a=row*(1+r()*.9),q=["#d8d3c4","#c7c0ae","#a98a63","#957650","#6d7f86","#7d5147","#66775f"][r()*7|0];box(x,y-b,a,b-1.5,q);box(x,y-b,a,b*.16,"rgba(255,248,230,.4)");box(x,y-b*.2,a,b*.2,"rgba(30,20,10,.25)");if(r()<.6)small(x+a*.18,y-b*.6,a*.5,2,b*.16,"rgba(50,40,34,.6)");else for(let i=1;i<4;i++)box(x+i*a/4,y-b*.7,1.5,b*.45,"rgba(30,20,10,.3)");x+=a+1.5;}y-=b;}noise(w,h,240,.08);};
    put("front",410,440,480,160,(w,h)=>stack(w,h,"#4a3c2e",40));
    // Stall before the gate: cartons, bags and tins under a tube (2024-01), no name to be read.
    put("goods",410,610,480,180,(w,h)=>{stack(w,h,"#332c24",36);box(0,0,w,30,"#2b251f");box(70,10,190,5,"#fff6d8");for(let i=0;i<16;i++)oval(14+i*30,34+r()*12,9+r()*5,13+r()*7,`hsl(${20+r()*70},${14+r()*30}%,${34+r()*34}%)`);});
    // Head of the side stair: roller shutter, a lit stall, yellow beam and tubes (2021-09).
    put("hall",900,440,240,360,(w,h)=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,"#4d3a30");g.addColorStop(.3,"#b48f6a");g.addColorStop(1,"#6e5644");c.fillStyle=g;c.fillRect(0,0,w,h);box(132,96,108,h,"#66463c");for(let y=96;y<h;y+=7)box(132,y,108,2.4,"rgba(20,10,8,.45)");
      box(126,66,114,30,"#c9b48c");small(136,74,92,1,14,"#7d4334");box(0,44,w,16,"#c99a32");box(0,60,w,4,"#6e521c");box(18,20,96,6,"#fff3d0");box(136,28,80,5,"#fff3d0");
      box(10,120,112,130,"#3e3027");for(let j=0;j<3;j++){let q=12;while(q<112){const a=5+r()*13,b=12+r()*20;box(q,158+j*42-b,a,b,`hsl(${14+r()*50},${12+r()*30}%,${36+r()*34}%)`);q+=a+1;}box(10,158+j*42,112,4,"#241a14");}
      box(0,258,w,h,"#8d7766");for(let i=0;i<3;i++)box(18+i*64,232+r()*10,50,44,["#cfc8b6","#a08560","#6f8086"][i]);noise(w,h,300,.07);});
    // Upper floor of the gate: pale tile, long dark shopfronts, yellow and green boards under the tubes (2024-01).
    put("upper",1150,290,890,220,(w,h)=>{box(0,0,w,h,"#cdb98a");for(let j=0;j<16;j++){box(0,j*14,w,1.2,"rgba(80,60,34,.35)");for(let i=0;i<26;i++)box(i*36+(j%2)*18,j*14,1.2,14,"rgba(80,60,34,.25)");}
      for(const [x,a] of [[30,190],[250,390],[670,190]]){box(x,52,a,118,"#2a2620");box(x,44,a,9,"#6d6350");let q=x+8;while(q<x+a-14){const e=10+r()*26,b=16+r()*46;box(q,170-b,e,b,`hsl(${r()*70},${30+r()*45}%,${28+r()*36}%)`);q+=e+2;}}
      box(420,66,150,34,"#d8b23c");small(436,74,116,2,13,"#3a5a2a");box(700,66,120,26,"#c7d04a");small(712,72,94,2,10,"#2e6a3a");box(50,60,120,22,"#a83a2c");small(60,66,96,1,12,"#ffe9c4");for(let i=0;i<9;i++)box(i*104+10,8,72,7,"#fff6d8");});
    // Civic Centre foyer behind its glass: ceiling lights, a counter with a yellow line, screens (2021-09, 2022-04, 2025-08).
    put("foyer",1150,520,890,340,(w,h)=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,"#8d8568");g.addColorStop(.3,"#6d6a58");g.addColorStop(1,"#35332d");c.fillStyle=g;c.fillRect(0,0,w,h);
      for(let i=0;i<9;i++)for(let j=0;j<2;j++)oval(50+i*98+j*40,16+j*26,9,3.4,"#fff3cf");box(0,60,w,8,"#e7dcae");box(20,96,150,h,"#23231f");box(36,120,54,h,"#494a42");box(100,120,54,h,"#494a42");
      box(210,110,330,90,"#c9c4b0");for(let i=0;i<4;i++)box(222+i*80,120,66,56,["#3c5d8a","#e9e6da","#87563c","#dfe5e2"][i]);box(200,206,360,14,"#d2a02e");box(200,220,360,96,"#4d4a42");for(let i=0;i<4;i++){box(240+i*80,176,40,28,"#1c1f22");}
      for(const x of [590,690,790]){box(x,100,82,180,"#5f7a70");box(x+4,104,74,172,"#39463f");}box(0,h-24,w,24,"#2a2825");});
    put("wood",1150,870,890,130,(w,h)=>{box(0,0,w,h,"#b99b73");for(let i=0;i<260;i++){c.fillStyle=r()<.5?"rgba(92,62,34,.08)":"rgba(255,232,196,.09)";c.fillRect(r()*w,r()*h,90+r()*300,1.4);}for(let i=1;i<5;i++)box(i*w/5,0,1.5,h,"rgba(60,40,24,.3)");});
    // Shutter of the refuse point: rust-brown upper slats, below them a faded children's picture of our own (2023-05).
    put("shutter",1150,1010,640,390,(w,h)=>{box(0,0,w,h,"#b9bbc0");box(0,0,w,h*.36,"#8f5a40");
      const blot=(x,y,a,b,n,q)=>{for(let i=0;i<n;i++)oval(x+(r()-.5)*a,y+(r()-.5)*b,a*(.1+r()*.22),b*(.1+r()*.22),q,r()*3);};c.globalAlpha=.16;
      blot(150,285,210,190,40,"#2f8f45");blot(330,300,190,120,34,"#c86a98");blot(470,280,170,130,26,"#d9b23a");blot(540,340,190,70,24,"#3f74ae");blot(260,215,150,70,18,"#f3f1e6");blot(220,70,300,90,20,"#c99a40");
      c.globalAlpha=.5;stroke("#2c3b34",4,[[70,340],[60,270],[95,215],[150,200],[205,225],[228,290],[212,344]]);stroke("#2c3b34",4,[[118,262],[138,272],[165,262]]);stroke("#5a2f44",3,[[280,330],[320,262],[372,250],[420,300]]);stroke("#2f3f5c",3,[[455,320],[498,232],[560,250],[590,330]]);c.globalAlpha=1;
      for(let y=0;y<h;y+=13){box(0,y,w,3,"rgba(28,24,22,.45)");box(0,y+3,w,2,"rgba(255,255,255,.2)");}for(let i=0;i<60;i++){c.fillStyle="rgba(110,58,30,.14)";c.fillRect(r()*w,r()*h,3+r()*9,20+r()*90);}});
    put("hazard",1800,1010,60,390,(w,h)=>{box(0,0,w,h,"#d9b02c");for(let y=-60;y<h;y+=62)shape("#1f1e1c",[[0,y+44],[w,y],[w,y+31],[0,y+75]]);noise(w,h,60,.12);});
    put("stop",1870,1010,170,170,(w,h)=>{oval(85,85,84,84,"#f0eeea");oval(85,85,78,78,"#c2272d");txt("STOP",85,58,40,"#fff");txt("停",85,112,54,"#fff");});
    put("ramp",1870,1190,170,170,(w,h)=>{box(0,0,w,h,"#7b776f");for(let y=0;y<h;y+=17){box(0,y,w,5,"#4f4b45");box(0,y+5,w,2,"#97928a");}noise(w,h,70,.12);});
    // The board on the substation changes with the campaign; this is a placeholder of our own in the same tones:
    // sky, towers over the harbour, a hedge and a lawn. No people, no words.
    put("bill",1150,1410,890,410,(w,h)=>{const g=c.createLinearGradient(0,0,0,h*.6);g.addColorStop(0,"#4fb0dc");g.addColorStop(1,"#cfe8f0");c.fillStyle=g;c.fillRect(0,0,w,h);
      for(const [x,y,q] of [[90,150,1],[300,120,1.2],[560,165,.9],[800,130,1.3]])for(let i=0;i<34;i++)oval(x+(r()-.5)*190*q,y+(r()-.5)*44*q+Math.abs(r()-.5)*24,14+r()*28*q,9+r()*15*q,`rgba(255,255,255,${.1+r()*.16})`);
      shape("#7f9f9a",[[0,215],[70,178],[170,150],[270,186],[380,160],[470,205],[600,190],[740,170],[890,212],[890,260],[0,260]]);noise(w,h*.5,120,.02);
      for(let x=0;x<w;x+=12+r()*16){const a=10+r()*18,t=26+r()*r()*95,y=248-t;box(x,y,a,t,`hsl(${200+r()*16},${14+r()*22}%,${52+r()*30}%)`);for(let q=y+4;q<244;q+=5)box(x+1.5,q,a-3,1.6,"rgba(40,70,100,.25)");}
      box(0,244,w,14,"#4b8db0");
      for(let i=0;i<900;i++)oval(r()*w,258+r()*34+6*Math.sin(i),5+r()*9,4+r()*7,`hsl(${84+r()*30},${36+r()*24}%,${20+r()*24}%)`);
      const l=c.createLinearGradient(0,285,0,h);l.addColorStop(0,"#7fae35");l.addColorStop(1,"#a3cb3c");c.fillStyle=l;c.fillRect(0,292,w,h);for(let i=0;i<3200;i++){const y=290+r()*120;c.fillStyle=`hsla(${74+r()*26},${45+r()*25}%,${28+r()*30}%,.4)`;c.fillRect(r()*w,y,1.4,2+(y-285)*.05);}});
    // Newsstand: racks of papers under a tube. No title can be read, so none is written.
    put("papers",0,1870,560,170,(w,h)=>{box(0,0,w,h,"#3d3830");for(let j=0;j<4;j++){let q=4;while(q<w-18){const a=18+r()*16,y=6+j*42;box(q,y,a,34,`hsl(${r()*360},${8+r()*r()*60}%,${46+r()*36}%)`);box(q+2,y+3,a-4,6,["#c5332c","#24406e","#e9e4d8"][r()*3|0]);small(q+3,y+14,a-8,3,6,"rgba(40,36,32,.55)");q+=a+3;}}box(120,4,240,6,"#fffbe6");});
    put("notes",570,1870,550,170,(w,h)=>{box(0,0,w,h,"#8a7767");const one=(x,y,a,b,q,ink)=>{box(x,y,a,b,q);small(x+5,y+8,a-10,Math.max(2,b/11|0),9,ink);};
      one(10,10,70,72,"#2f8a4c","#e9f5e6");one(92,14,60,56,"#efeee8","#555");one(10,92,70,72,"#eef0ec","#4a5a7a");one(92,84,58,70,"#e9d3dd","#6a3a55");one(165,8,120,154,"#e7ebe9","#31414e");one(296,8,120,154,"#cfe4ea","#2e5a72");one(428,8,112,154,"#f0dfb4","#6a4a28");});
    put("menu",1150,1830,200,200,(w,h)=>{box(0,0,w,h,"#1f4a30");const g=c.createRadialGradient(100,130,10,100,120,110);g.addColorStop(0,"#5f9a4e");g.addColorStop(1,"#17351f");c.fillStyle=g;c.fillRect(0,0,w,h);small(20,16,110,3,12,"#d6e6c4");for(const [x,y,q] of [[62,140,"#e7e2cf"],[128,128,"#7b3a2c"],[100,168,"#b5452f"]]){oval(x,y,34,22,"#f2efe4");oval(x,y-2,26,15,q);}stroke("#1c2f78",10,[[176,30],[150,30],[150,54]]);});
    put("poster",1360,1830,150,200,(w,h)=>{const g=c.createLinearGradient(0,0,w,h);g.addColorStop(0,"#c8412f");g.addColorStop(1,"#e59a52");c.fillStyle=g;c.fillRect(0,0,w,h);oval(75,116,46,46,"#f2dfb8");shape("#2f4f6a",[[40,140],[75,70],[110,140]]);small(16,14,110,3,13,"#fff2d8");small(20,176,104,2,9,"#fff2d8");});
    put("dark",1520,1830,520,200,(w,h)=>{box(0,0,w,h,"#2c211f");oval(130,110,70,84,"rgba(150,66,52,.55)");oval(300,100,86,60,"rgba(190,150,84,.35)");shape("rgba(70,110,100,.5)",[[330,200],[420,40],[510,200]]);small(210,30,150,3,16,"rgba(236,214,170,.7)");});
  });
  boards.wrapS=T.ClampToEdgeWrapping;
  const print=new T.MeshStandardMaterial({map:boards,roughness:.5,emissive:"#ffffff",emissiveMap:boards,emissiveIntensity:.1});print.name="boards";
  // The same sheet where tubes light it from inside.
  const lit=new T.MeshStandardMaterial({map:boards,roughness:.8,emissive:"#ffe2b0",emissiveMap:boards,emissiveIntensity:.62});lit.name="boards_lit";
  const uvOf=n=>{const [a,b,c,d]=P[n];return [[a,b],[c,b],[c,d],[a,d]];};
  // A bare picture on a face; `part` takes a share of its width.
  const picture=(f,g,n,u0,u1,y0,y1,d,m=print,part=[0,1])=>{const F=face[f],[a,b,c,e]=P[n],s=a+(c-a)*part[0],t=a+(c-a)*part[1];quad(g,m,F.at(u0,y0,d),F.at(u1,y0,d),F.at(u1,y1,d),F.at(u0,y1,d),F.n,[[s,b],[t,b],[t,e],[s,e]]);};
  const board=(f,n,u0,u1,y0,y1,d,edge=M.steel,thick=.1,m=print)=>{if(thick)fbox(f,"boards",edge,u0-.03,u1+.03,y0-.03,y1+.03,d-thick-.055,d-.055);picture(f,"boards",n,u0,u1,y0,y1,d,m);};
  const white=new T.MeshBasicMaterial({map:flat,color:"#cfd6d8",opacity:.8,transparent:true,depthWrite:false});white.name="letters_glass";
  Object.assign(ctx,{print,lit,uvOf,picture,board,place,letter,white});
  board("ne","smoke",-7.9,-5.35,NE(4),NE(9.1),32.47,M.trim,0);
  // Three-sided directory boxes standing out from the wall; `turn` faces the pictures down the street.
  const blade=(f,u,y0,y1,d)=>{const F=face[f],o=d+1.15;fbox(f,"boards",M.steel,u-.3,u+.3,y0,y1,d,o);
    for(const s of [-1,1]){const x=u+s*.356,n=F.r.map(q=>q*s),a=s<0?d:o,b=s<0?o:d;quad("boards",print,F.at(x,y0+.05,a),F.at(x,y0+.05,b),F.at(x,y1-.05,b),F.at(x,y1-.05,a),n,uvOf("floors"));}
    quad("boards",M.steel,F.at(u-.3,y0,o+.004),F.at(u+.3,y0,o+.004),F.at(u+.3,y1,o+.004),F.at(u-.3,y1,o+.004),F.n);};
  blade("ne",6.2,NE(3.2),NE(6.5),32.4);blade("se",22.6,NE(4.6),NE(7.6),25.5);blade("sw",13.5,SW(6.2),SW(9),29.4);
  board("sw","rail",-3.7,3.5,SW(13.5),SW(14.35),27.2,M.steel,.12);
  board("sw","pairA",6.4,9,SW(8.4),SW(8.4)+.95,27.1,M.steel,.35);board("sw","pairB",-9,-6.4,SW(8.4),SW(8.4)+.95,27.1,M.steel,.35);
  board("sw","welcome",-2.86,2.76,SW(5.75),SW(5.75)+2.3,21.36,M.trim,.08,lit);
  board("sw","box",-24.28,-13.82,SW(6.97),SW(8.38),west.D+1.06,M.signbox,0);board("sw","street",-24,-14.2,SW(6.32),SW(6.88),west.D+.41,M.clad,0);
  board("sw","poster",-13.45,-12.35,1.42,3.05,west.D+.2,M.steel,.18);
  board("se","list",7,9.5,SE(4.3),SE(6.05),25.12,M.steel,.25);
};
