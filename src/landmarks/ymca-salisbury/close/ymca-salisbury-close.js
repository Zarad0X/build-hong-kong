// The Salisbury – YMCA of Hong Kong, near: the drive through Middle Road, the brown entrances on Hankow Road, the hotel door,
// signs, the garden on the podium, stains.
// Seen on 14.jpg, 33.jpg and 06.jpg (2021, 2022), on the bus pictures of August 2023 and May 2024, all named in the note. How far the
// rooms behind the entrances reach is an estimate; where a photograph shows nothing the wall is left plain.
window.YmcaSalisburyClose=k=>{
  const {T,hk,clad,M,Q,std,face,block,rod,flat,wall,groups,walls,root}=k,{street,deck,signs}=groups,{N,E}=walls,{W,L}=Q,r=hk.rng(20221217);
  const lit=(c,i,rough=.75,more={})=>std(c,rough,0,{emissive:c,emissiveIntensity:i,...more}),pic=(w,h,paint,i=0,more={})=>{const map=hk.canvas(w,h,paint);map.wrapT=T.RepeatWrapping;return std("#ffffff",.6,0,{map,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-4,...(i?{emissive:"#ffffff",emissiveMap:map,emissiveIntensity:i}:{}),...more});};
  const lamp=new T.MeshBasicMaterial({color:"#ffe9c4"}),gold=new T.MeshBasicMaterial({color:"#ffc777"});

  // ---- surfaces
  // brown laminate on the walls of the entrances: upright boards 0.9 m wide with a fine grain (14.jpg, bus picture of 2023)
  const boards=pic(1024,512,(c,w,h)=>{for(let i=0;i<4;i++){const v=[0,7,-5,4][i];c.fillStyle=`rgb(${92+v},${71+v},${56+v})`;c.fillRect(i*w/4,0,w/4,h);}for(let i=0;i<1500;i++){const v=r();c.fillStyle=v>.5?"rgba(150,112,84,.10)":"rgba(40,26,18,.12)";c.fillRect(r()*w,r()*h,1+r()*2,40+r()*260);}c.fillStyle="#2f2018";for(let i=0;i<4;i++)c.fillRect(i*w/4,0,2.5,h);},.10);
  // the sheets outside: the same brown, streaked from top to bottom
  const sheet=(m,base,pale)=>{m.color.set("#ffffff");m.map=hk.canvas(1024,1024,(c,w,h)=>{c.fillStyle=base;c.fillRect(0,0,w,h);
    for(let i=0;i<26;i++){const x=r()*w,y=r()*h*.8,a=60+r()*170,g=c.createLinearGradient(x,0,x+a,0),q=r()>.5?pale:"24,15,10";[0,.5,1].forEach(v=>g.addColorStop(v,`rgba(${q},${v===.5?.2:0})`));c.fillStyle=g;c.fillRect(x,y,a,200+r()*600);}
    for(let i=0;i<2600;i++){const v=r();c.fillStyle=v>.55?`rgba(${pale},${.05+r()*.10})`:`rgba(30,18,12,${.05+r()*.11})`;c.fillRect(r()*w,r()*h-120,1+r()*4,60+r()*r()*700);}});m.map.wrapS=m.map.wrapT=T.RepeatWrapping;m.map.repeat.set(1/3.1,1/3.1);};
  sheet(M.brown,"#654b39","150,112,84");sheet(M.band,"#7c5d53","170,132,118");
  // galvanised steel with its flowers of zinc, folded every 0.3 m (33.jpg)
  const zinc=pic(1024,1024,(c,w,h)=>{c.fillStyle="#8b8e8c";c.fillRect(0,0,w,h);for(let i=0;i<5200;i++){const v=112+r()*86,x=r()*w,y=r()*h,q=5+r()*15;c.fillStyle=`rgba(${v},${v+2},${v},.55)`;c.beginPath();for(let a=0;a<5;a++)c.lineTo(x+Math.cos(a*1.26+r())*q*(.5+r()*.6),y+Math.sin(a*1.26+r())*q*(.5+r()*.6));c.fill();}},.16,{roughness:.42,metalness:.25});
  const paving=pic(1024,512,(c,w,h)=>{for(let j=0;j<8;j++)for(let i=0;i<8;i++){const v=r()*26-13;c.fillStyle=`rgb(${128+v},${92+v},${70+v})`;c.fillRect((i+(j%2?.5:0))*w/8,j*h/8,w/8-2,h/8-2);if(j%2&&i===7)c.fillRect(-w/16,j*h/8,w/8-2,h/8-2);}},.06);
  const old=pic(256,1024,(c,w,h)=>{c.fillStyle="#5b4030";c.fillRect(0,0,w,h);for(let i=0;i<700;i++){const v=r();c.fillStyle=v>.6?"rgba(142,104,76,.20)":"rgba(28,18,12,.26)";c.fillRect(r()*w,r()*h,1+r()*3,60+r()*420);}for(let i=0;i<26;i++){c.fillStyle="#191110";c.beginPath();c.arc(r()*w,r()*h,2+r()*3,0,7);c.fill();}},.12);
  const ceiling=lit("#573a2b",.16),dark=lit("#211a16",.08),inner=lit("#6d5747",.12),screed=std("#8b8984",.9),sill=std("#c9cbca",.35,.35),pane=std("#dfe8e6",.05,.1,{transparent:true,opacity:.2,depthWrite:false});
  Object.assign(M,{boards,zinc,paving,old,ceiling,innerDark:dark,hallWall:inner,screed,sill,pane,lampDisc:lamp,goldLine:gold});

  // a room seen from inside: floor, ceiling and the walls named in `on`
  const span=(a,b)=>Math.hypot(b[0]-a[0],b[1]-a[1]);
  const panel=(m,a,b,y0,y1,u=3.6,v=3.6)=>{const l=span(a,b);face(street,m,[[a[0],y0,a[1]],[b[0],y0,b[1]],[b[0],y1,b[1]],[a[0],y1,a[1]]],[[0,y0/v],[l/u,y0/v],[l/u,y1/v],[0,y1/v]]);};
  const slab=(m,x0,x1,z0,z1,y,up=true,u=2.4,v=1.2)=>{const q=[[x0,y,z1],[x1,y,z1],[x1,y,z0],[x0,y,z0]];if(!up)q.reverse();face(street,m,q,q.map(p=>[p[0]/u,-p[2]/v]));};
  const NF=-L+.45;                                  // back of the reveals on Middle Road

  // ---- ★ the drive: in at x 11.4..5, out at x -13..-18.9. Boards and old railway-sleeper timber under the ceiling, round lamps (33.jpg)
  {const z0=NF,z1=-24.2,y=4.12,x0=-19.2,x1=11.37;
    slab(paving,x0,x1,z0,z1,.012);slab(ceiling,x0,x1,z0,z1,y,false);
    panel(boards,[x1,z0],[x1,z1],0,y);panel(boards,[x0,z1],[x0,z0],0,y);panel(boards,[x1,z1],[x0,z1],0,y);
    for(const [a,b] of [[11.37,11.37],[5,4.07],[1.09,.87],[-2.13,-2.3],[-4.35,-12.96],[-18.9,-19.2]])if(a-b>.05)panel(boards,[b,z0],[a,z0],0,y);
    panel(boards,[1.09,z0],[4.07,z0],0,y);panel(boards,[-4.35,z0],[-2.3,z0],0,y);panel(boards,[-2.13,z0],[.87,z0],2.5,y);
    // sleepers in uneven bundles, slanting across the ceiling
    for(let x=x0+.8;x<x1-1.4;){const n=1+Math.floor(r()*3);for(let i=0;i<n&&x<x1-1.2;i++){const t=.9,q=[[x,y-.13,z1+.05],[x+.24,y-.13,z1+.05],[x+.24+t,y-.13,z0-.05],[x+t,y-.13,z0-.05]];const u=r();face(street,old,[q[3],q[2],q[1],q[0]],[[u,0],[u+.2,0],[u+.2,2.4],[u,2.4]]);
        for(const [a,b] of [[0,3],[2,1]])face(street,old,[q[a],q[b],[q[b][0],y,q[b][2]],[q[a][0],y,q[a][2]]],[[0,0],[2.4,0],[2.4,.1],[0,.1]]);x+=.33;}x+=.75+r()*.9;}
    for(let x=x0+1.7;x<x1-1;x+=2.7)for(const z of [-32.4,-29.4,-26.4]){const c=Array.from({length:12},(_,i)=>[x+.11*Math.cos(i/12*6.2832),z+.11*Math.sin(i/12*6.2832)]);flat(street,lamp,c,y-.02,false);}
    // ★ the folded zinc wall with the name, across the drive facing whoever comes in: its place is an estimate
    const s=wall([10.9,-26.2],[3.2,-25.1]);panel(zinc,s.at(0,0).filter((_,i)=>i!==1),s.at(s.L,0).filter((_,i)=>i!==1),0,3.05,2.4,2.4);
    for(let t=.15;t<s.L;t+=.3)s.strip(street,M.grey,t,t+.02,0,3.05,0,.03,false);s.strip(street,gold,0,s.L,3.05,3.08,0,.05);
    M.name=pic(2048,640,(c,w,h)=>{c.clearRect(0,0,w,h);c.fillStyle="#c4252c";c.beginPath();c.moveTo(60,60);c.lineTo(560,60);c.lineTo(310,560);c.closePath();c.moveTo(210,150);c.lineTo(310,350);c.lineTo(410,150);c.closePath();c.fill("evenodd");c.fillStyle="#191718";c.font='italic 176px "Snell Roundhand","Brush Script MT",cursive';c.fillText("The",110,220);c.fillText("Salisbury",190,410);
      c.font='700 146px "Noto Serif TC","Songti TC",serif';c.fillText("香港基督教青年會(港青)",800,250,1190);c.fillRect(800,300,1190,7);c.font='700 132px "Times New Roman",serif';c.fillText("YMCA OF HONG KONG",800,455,1190);},.1,{transparent:true,alphaTest:.35});
    face(signs,M.name,[s.at(.8,1,.09),s.at(6.9,1,.09),s.at(6.9,2.9,.09),s.at(.8,2.9,.09)],[[0,0],[1,0],[1,1],[0,1]]);
  }
  // ---- Middle Road, west of the way in: louvred doors under small hoods, the white-framed opening with its railing, a grey door
  const n=x=>W-x;
  for(const [a,b] of [[4.35,.9],[-2.1,-4.6],[-5.1,-6.8]]){const y=a<-5?2.95:3.98;N.strip(street,M.dark,n(a),n(b),y,y+.1,0,.55,true);for(const t of [n(a)+.04,n(b)-.04])face(street,M.dark,[N.at(t,y-.4,0),N.at(t,y,.5),N.at(t,y,0)]);}
  for(const [a,b,y0,y1] of [[.87,-2.13,.3,2.5]]){N.strip(street,M.white,n(a),n(b),y0-.07,y0,-.1,.04,true);N.strip(street,M.white,n(a),n(b),y1,y1+.07,-.1,.04,true);for(const x of [a,b])N.strip(street,M.white,n(x)-.035,n(x)+.035,y0,y1,-.1,.04,true);
    for(const y of [y0+.06,y0+1.05])N.strip(street,M.brown,n(a),n(b),y,y+.06,-.42,-.36,true);for(let x=a-.14;x>b;x-=.14)N.strip(street,M.brown,n(x),n(x)+.025,y0+.1,y0+1.05,-.40,-.375,true);}
  N.strip(street,M.black,n(-5.55),n(-6.35),.25,.75,-.12,-.1);N.strip(street,M.slat,n(-5.55),n(-5.7),1.2,1.55,-.12,-.03,true);
  for(const x of [2.58])for(const [y0,y1] of [[.05,2.05]])N.strip(street,M.grey,n(x)-.5,n(x)+.5,y0,y1,-.2,-.1,true);
  // the door in the brown wall, silver lines set in the metal (14.jpg, 06.jpg)
  N.strip(street,M.brown,n(17.9),n(17),0,1.95,-.6,-.45);N.strip(street,sill,n(15.75),n(14.05),2.02,2.1,0,.02);N.strip(street,sill,n(13.42),n(13.36),.95,1.95,0,.02);N.strip(street,sill,n(16.97),n(16.9),0,1.95,0,.03,true);N.strip(street,sill,n(17.98),n(17.92),0,1.95,0,.03,true);
  for(const [y0,y1,x0,x1] of [[0,1.95,17.9,17]])for(const x of [x0,x1])face(street,M.brown,x===x0?[[x,y0,-L+.45],[x,y0,-L+.62],[x,y1,-L+.62],[x,y1,-L+.45]]:[[x,y0,-L+.62],[x,y0,-L+.45],[x,y1,-L+.45],[x,y1,-L+.62]]);

  // ---- ★ the corner entrance on Hankow Road: a brown hall with lamps, YMCA standing on a shelf (14.jpg, 2023)
  {const x0=11.55,x1=W-.45,z0=-33.9,z1=-26.4,y=2.95;slab(paving,x0,x1,z0,z1,.012);slab(ceiling,x0,x1,z0,z1,y,false);
    panel(boards,[x0,z1],[x0,-29.4],0,y);panel(boards,[x0,-32.6],[x0,z0],0,y);panel(boards,[x0,-29.4],[x0,-32.6],2.4,y);panel(boards,[x0,z0],[x1,z0],0,y);panel(boards,[x1,z1],[x0,z1],0,y);panel(boards,[x1,z0],[x1,-32.9],0,y);panel(boards,[x1,-27.2],[x1,z1],0,y);panel(boards,[x1,-32.9],[x1,-27.2],2.72,y);
    // through to the drive
    panel(dark,[x0-.17,-29.4],[x0-.17,-32.6],0,2.4);panel(boards,[x0,-29.4],[x0-.17,-29.4],0,2.4);panel(boards,[x0-.17,-32.6],[x0,-32.6],0,2.4);slab(dark,x0-.17,x0,-32.6,-29.4,2.4,false);for(let z=-33;z<-26.8;z+=1.55)for(const x of [13.2,15.6,18]){const c=Array.from({length:10},(_,i)=>[x+.09*Math.cos(i/10*6.2832),z+.09*Math.sin(i/10*6.2832)]);flat(street,lamp,c,y-.02,false);}
    const s=wall([W-1.1,-30.35],[W-1.1,-32.85]);s.strip(street,M.brown,0,s.L,.98,1.04,-.1,.22,true);[..."YMCA"].forEach((q,i)=>k.solid(s,M.letter,k.LETTER[q],.03+i*.62,1.04,.9,.06,.02,.68));}
  // two openings with a grey floor a step up, a brown post between them (2023)
  {const x0=15.2,x1=W-.45,z0=-22.9,z1=-19,y=2.3;slab(screed,x0,W,z0,z1,.13);slab(dark,x0,x1,z0,z1,y,false);panel(inner,[x0,z1],[x0,z0],.13,y);panel(inner,[x0,z0],[x1,z0],.13,y);panel(inner,[x1,z1],[x0,z1],.13,y);
    block(street,M.brown,W-.5,W-.02,.13,y,-20.52,-20.2,"tu");E.strip(street,sill,E.T(-19),E.T(-20.45),2.3,2.38,0,.02);E.strip(street,screed,E.T(-19),E.T(-22.9),0,.13,-.1,.01,false);
    const s=wall([x0+.02,-20.9],[x0+.02,-22]);s.strip(street,M.grey,0,s.L,.13,2.12,0,.03,true);}
  E.strip(street,M.brown,E.T(-24.9),E.T(-26),0,2.15,-.6,-.45);E.strip(street,sill,E.T(-24.85),E.T(-26.05),2.15,2.24,0,.03,true);
  for(const z of [-24.9,-26])face(street,M.brown,z>-25?[[W-.62,0,z],[W-.45,0,z],[W-.45,2.15,z],[W-.62,2.15,z]].reverse():[[W-.62,0,z],[W-.45,0,z],[W-.45,2.15,z],[W-.62,2.15,z]]);
  for(const [a,b,y0,y1] of [[-17.6,-17.67,2.35,3.05],[-16.3,-17.45,1.16,1.22],[-22.9,-22.98,1.1,2.25],[-25.8,-25.86,0,.95],[-33.05,-34.1,.98,1.04]])E.strip(street,sill,E.T(a),E.T(b),y0,y1,0,.02);
  // joints of the brown cladding: sheets some 1.5 m wide under a course 0.65 m high (2023); Middle Road at the same step
  {const top=[Q.brown.eTop,Q.brown.nTop],line=(w,a,b,y0,y1)=>w.strip(street,M.bar,a,b,y0,y1,0,.004,false);
    for(const [z,y0] of [[-17.53,0],[-19,2.38],[-22.98,0],[-24.4,0],[-25.94,2.24],[-27.15,0],[-28.7,2.72],[-30.2,2.72],[-31.7,2.72],[-32.95,0]])line(E,E.T(z),E.T(z)+.012,y0,top[0]);
    for(const [a,b] of [[-15.9,-19],[-22.9,-24.9],[-26,-27.2],[-32.9,-34.5]])line(E,E.T(a),E.T(b),2.29,2.302);
    for(const x of [19,16.4,14.9,13.5])line(N,n(x),n(x)+.012,x===14.9?.72:0,top[1]);for(const [a,b] of [[19.8,11.4]])line(N,n(a),n(b),2.29,2.302);}

  // ---- ★ the hotel door on Hankow Road: a white box with raised YMCA in white, a lit recess, the name in gold script (bus picture, May 2024)
  {const c=1.2,z0=16,z1=22.5,x1=W-.45,x0=16.6,y=3.25;                        // its north end stands behind a bus: the length is an estimate
    const w=wall([W+c,z1],[W+c,z0]);for(const [t,b,s] of [[.35,3.98,.26],[2.6,3.98,.2],[4.05,3.92,.27],[1.5,3.68,.18],[2.85,3.4,.34],[5,3.55,.22]])k.word(w,t,b,s,s*1.45,M.white,.015,.002);
    slab(paving,x0,x1,16.8,21,.02);slab(ceiling,x0,x1+.01,16.8,21,y-.004,false);
    panel(boards,[x0,21],[x0,16.8],0,y);panel(boards,[x1,21],[x0,21],0,y);
    // glass doors to the north, where the passage goes on
    const g=wall([x0,16.8],[x1,16.8]);panel(dark,[x0,16.75],[x1,16.75],0,y);for(const [a,b] of [[0,.06],[.9,.96],[1.8,1.86],[g.L-.06,g.L]])g.strip(street,M.steel,a,b,0,2.4,0,.05,true);g.strip(street,M.steel,0,g.L,2.4,2.46,0,.05,true);g.put(street,pane,.06,g.L,0,2.4,.02);
    for(const z of [17.8,19.2,20.4])for(const x of [17.4,18.7]){const q=Array.from({length:12},(_,i)=>[x+.1*Math.cos(i/12*6.2832),z+.1*Math.sin(i/12*6.2832)]);flat(street,lamp,q,y-.02,false);}
    M.script=new T.MeshBasicMaterial({color:"#ffcf86",transparent:true,alphaTest:.3,map:hk.canvas(1024,384,(c,w,h)=>{c.clearRect(0,0,w,h);c.fillStyle="#ffffff";c.strokeStyle="#ffffff";c.lineWidth=5;c.font='italic 190px "Snell Roundhand","Brush Script MT",cursive';for(const [t,x,y] of [["The",70,170],["Salisbury",250,310]]){c.fillText(t,x,y,730);c.strokeText(t,x,y,730);}})});
    const s=wall([x0,21],[x0,17]);face(signs,M.script,[s.at(1.7,2.15,.05),s.at(3.6,2.15,.05),s.at(3.6,2.95,.05),s.at(1.7,2.95,.05)],[[0,0],[1,0],[1,1],[0,1]]);}

  // ---- signs on the walls: only what the photographs show
  const plate=(w,a,b,y0,y1,cw,ch,paint,i=.04,d=.05)=>{const m=pic(cw,ch,paint,i);M["plate"+Object.keys(M).length]=m;w.strip(signs,M.bar,a,b,y0,y1,0,d,true);face(signs,m,[w.at(a,y0,d+.004),w.at(b,y0,d+.004),w.at(b,y1,d+.004),w.at(a,y1,d+.004)],[[0,0],[1,0],[1,1],[0,1]]);};
  const type=(c,t,x,y,s,color="#f0efec",font="Arial",wide)=>{c.fillStyle=color;c.font=`700 ${s}px ${font}`;c.fillText(t,x,y,wide);};
  plate(N,n(9.8),n(6.7),4,4.62,1024,205,(c,w,h)=>{c.fillStyle="#141313";c.fillRect(0,0,w,h);c.fillStyle="#d3252a";c.beginPath();c.moveTo(95,30);c.lineTo(165,105);c.lineTo(115,95);c.lineTo(115,172);c.lineTo(75,172);c.lineTo(75,95);c.lineTo(25,105);c.fill();type(c,"HEIGHT LIMIT",265,92,72,"#efeeea","Arial",460);type(c,"高 度 限 制",330,168,58,"#efeeea",'"Noto Sans TC",sans-serif',330);type(c,"4",830,168,170,"#d3252a");type(c,"M",925,170,66,"#d3252a");},.12);
  plate(N,n(-14.4),n(-17.6),4.35,4.9,1024,176,(c,w,h)=>{c.fillStyle="#141313";c.fillRect(0,0,w,h);c.fillStyle="#d3252a";c.beginPath();c.arc(110,88,62,0,7);c.fill();c.fillStyle="#f3f2ee";c.fillRect(66,76,88,24);type(c,"NO ENTRY",300,82,72,"#efeeea","Arial",420);type(c,"不 准 駛 入",330,156,58,"#efeeea",'"Noto Sans TC",sans-serif',340);},.12);
  for(const x of [11.95,4.72]){const t=n(x);plate(N,t-.3,t+.3,1.75,2.22,256,200,(c,w,h)=>{c.fillStyle="#1d4f9e";c.fillRect(0,0,w,h);type(c,"SLOW",30,95,72,"#f3f2ee","Arial",196);type(c,"慢 駛",58,170,60,"#f3f2ee",'"Noto Sans TC",sans-serif');},.03,.03);
    M["warn"+x]=pic(256,226,(c,w,h)=>{c.clearRect(0,0,w,h);c.fillStyle="#d3252a";c.beginPath();c.moveTo(128,2);c.lineTo(254,224);c.lineTo(2,224);c.fill();c.fillStyle="#f6f5f1";c.beginPath();c.moveTo(128,52);c.lineTo(210,200);c.lineTo(46,200);c.fill();c.fillStyle="#161616";for(const u of [108,146]){c.beginPath();c.arc(u,122,9,0,7);c.fill();c.fillRect(u-8,133,16,34);c.fillRect(u-8,165,6,26);c.fillRect(u+3,165,6,26);}},.03,{transparent:true,alphaTest:.4});
    face(signs,M["warn"+x],[N.at(t-.29,2.24,.04),N.at(t+.29,2.24,.04),N.at(t+.29,2.76,.04),N.at(t-.29,2.76,.04)],[[0,0],[1,0],[1,1],[0,1]]);}
  plate(E,E.T(-33.75),E.T(-34.45),3.13,3.47,512,248,(c,w,h)=>{c.fillStyle="#f1f1ee";c.fillRect(0,0,w,h);c.strokeStyle="#1c1c1c";c.lineWidth=8;c.strokeRect(8,8,w-16,h-16);type(c,"Hankow Road",50,104,74,"#1c1c1c","Arial",412);type(c,"漢  口  道",116,206,82,"#1c1c1c",'"Noto Sans TC",sans-serif',290);},0,.03);

  // ---- the podium garden: glass along Kowloon Park Drive with green behind it (09.jpg), beds where the satellite picture shows them
  {const y=Q.DECK+.2,x=-W+.13;for(let z=-18.3;z<18;z+=1.52){const b=Math.min(z+1.46,18.4);face(deck,pane,[[x,y,z],[x,y,b],[x,y+1.05,b],[x,y+1.05,z]]);face(deck,pane,[[x+.012,y,b],[x+.012,y,z],[x+.012,y+1.05,z],[x+.012,y+1.05,b]]);rod(deck,M.steel,[x,y,z-.03],[x,y+1.1,z-.03],.022,.022,5);}rod(deck,M.steel,[x,y+1.08,-18.4],[x,y+1.08,18.4],.025,.025,6);
    const beds=[[-W+.35,-W+1.15,-17.8,17.8],[-11.5,-5.5,1.6,8.6],[-8.6,-3.2,8.9,14.6]];for(const [x0,x1,z0,z1] of beds)block(deck,M.beam,x0,x1,Q.DECK,Q.DECK+.42,z0,z1,"u");
    const g=window.HK_PROPS.grove({group:deck,seed:"ymca-salisbury"},"mapExterior"),h=Q.DECK+.42;
    g.shrubs([[-W+.75,h,-17.4],[-W+.75,h,17.4]],{height:.85,width:.7,kind:"green",seed:3});
    g.cover([[-11.4,1.7],[-5.6,1.7],[-5.6,8.5],[-11.4,8.5]],{y:h,height:.4,kind:"green",seed:4});g.cover([[-8.5,9],[-3.3,9],[-3.3,14.5],[-8.5,14.5]],{y:h,height:.4,kind:"dark",seed:5});
    for(const [a,b,t,s] of [[-9.8,3.4,4.6,1],[-6.8,6.6,4.1,2],[-6.2,11.2,4.4,3],[-4.4,13.2,3.6,4]])g.tree(a,h,b,t,{kind:"camphor",spread:t*.85,seed:s});g.plant("garden");}
};

// Stains: the brick is new (2019 to 2021), so next to nothing on it; dust on what faces the sky.
window.YmcaSalisburyAge=(root,hk,M)=>{
  const aged=window.HK_PROPS.weather({hk}),soft={patch:0,grain:.05,salt:0};
  aged(M.light,"brick",{...soft,runs:.14,foot:0,broad:.05});for(const m of [M.dark,M.mid,M.side,M.inner])aged(m,"brick",{...soft,runs:.08,foot:m===M.dark?.18:0,broad:.05});
  for(const m of [M.white,M.lining,M.shell])aged(m,"paint",{broad:0,patch:0,grain:0,foot:0,runs:.2,top:.3});
  // metals and paint: hardly a stain, but their own colour in the shade, where the sky would turn them blue
  for(const m of [M.frame,M.thin,M.steel,M.letter,M.slat,M.grey,M.black,M.sill,M.word,M.red,M.bar,M.membrane])aged(m,"paint",{broad:0,patch:0,grain:0,foot:0,runs:0,top:0});
  aged(M.roof,"tile",{top:.5});aged(M.pale,"tile",{top:.3});aged(M.plant,"paint",{runs:.4,top:.45});aged(M.deck,"tile",{top:.3});
  for(const m of [M.brown,M.boards,M.zinc,M.paving,M.old,M.screed,M.hallWall])aged(m,"shade");
  aged.finish(root);
};
