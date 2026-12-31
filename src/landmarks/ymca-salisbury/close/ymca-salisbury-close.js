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
  const boards=pic(1024,512,(c,w,h)=>{for(let i=0;i<4;i++){const v=[0,7,-5,4][i];c.fillStyle=`rgb(${92+v},${71+v},${56+v})`;c.fillRect(i*w/4,0,w/4,h);}for(let i=0;i<1500;i++){const v=r();c.fillStyle=v>.5?"rgba(150,112,84,.10)":"rgba(40,26,18,.12)";c.fillRect(r()*w,r()*h,1+r()*2,40+r()*260);}c.fillStyle="#2f2018";for(let i=0;i<4;i++)c.fillRect(i*w/4,0,2.5,h);},.5);
  // the sheets outside: large even sheets of a dull brown with a grain so fine that it only shows close by (42.jpg)
  const sheet=(m,base,pale)=>{m.color.set("#ffffff");m.roughness=.7;m.map=hk.canvas(1024,1024,(c,w,h)=>{c.fillStyle=base;c.fillRect(0,0,w,h);
    for(let i=0;i<900;i++){c.fillStyle=`rgba(${pale},${.05+r()*.09})`;c.fillRect(r()*w,r()*h*.5-40,1,120+r()*520);}
    for(let i=0;i<5200;i++){c.fillStyle=r()>.5?`rgba(${pale},${.03+r()*.05})`:`rgba(30,18,12,${.03+r()*.05})`;c.fillRect(r()*w,r()*h-60,1,40+r()*260);}});m.map.wrapS=m.map.wrapT=T.RepeatWrapping;m.map.repeat.set(1/3.1,1/3.1);};
  sheet(M.brown,"#694e3d","164,126,96");sheet(M.band,"#7a5c51","170,132,118");
  // the name wall: silver-grey concrete, flat, with narrow deep grooves at slightly uneven steps, washed by a strip of lamps along its top; the letters stand off and throw shadows
  const write=(c,dx,dy,mark,ink)=>{c.save();c.translate(dx,dy);c.fillStyle=mark;c.beginPath();c.moveTo(60,60);c.lineTo(560,60);c.lineTo(310,560);c.closePath();c.moveTo(210,150);c.lineTo(310,350);c.lineTo(410,150);c.closePath();c.fill("evenodd");c.fillStyle=ink;c.font='italic 176px "Snell Roundhand","Brush Script MT",cursive';c.fillText("The",110,220);c.fillText("Salisbury",190,410);
    c.font='700 146px "Noto Serif TC","Songti TC",serif';c.fillText("香港基督教青年會(港青)",800,250,1190);c.fillRect(800,300,1190,7);c.font='700 132px "Times New Roman",serif';c.fillText("YMCA OF HONG KONG",800,455,1190);c.restore();};
  const zinc=pic(2048,1024,(c,w,h)=>{c.fillStyle="#aaa7a0";c.fillRect(0,0,w,h);for(let i=0;i<9000;i++){const v=r();c.fillStyle=v>.5?"rgba(222,222,214,.26)":"rgba(74,74,72,.22)";c.fillRect(r()*w,r()*h,3+r()*7,3+r()*8);}
    for(let x=30;x<w;x+=62+r()*34){c.fillStyle="rgba(24,24,24,.72)";c.fillRect(x,0,7,h);c.fillStyle="rgba(250,248,240,.30)";c.fillRect(x+7,0,3,h);}
    // the shadow under every letter, on the wall itself
    c.save();c.translate(.103*w,(1-2.9/3.05)*h);c.scale(.792*w/2048,(1.9/3.05)*h/640);c.filter="blur(5px)";write(c,18,46,"rgba(12,12,12,.66)","rgba(12,12,12,.66)");c.filter="none";c.restore();
    const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,"rgba(255,246,226,.55)");g.addColorStop(.3,"rgba(255,248,232,.16)");g.addColorStop(.75,"rgba(0,0,0,.04)");g.addColorStop(1,"rgba(0,0,0,.2)");c.fillStyle=g;c.fillRect(0,0,w,h);},1,{roughness:.55,metalness:0});
  const paving=pic(1024,512,(c,w,h)=>{for(let j=0;j<8;j++)for(let i=0;i<8;i++){const v=r()*26-13;c.fillStyle=`rgb(${128+v},${92+v},${70+v})`;c.fillRect((i+(j%2?.5:0))*w/8,j*h/8,w/8-2,h/8-2);if(j%2&&i===7)c.fillRect(-w/16,j*h/8,w/8-2,h/8-2);}},.06);
  const old=pic(256,1024,(c,w,h)=>{c.fillStyle="#5b4030";c.fillRect(0,0,w,h);for(let i=0;i<700;i++){const v=r();c.fillStyle=v>.6?"rgba(142,104,76,.20)":"rgba(28,18,12,.26)";c.fillRect(r()*w,r()*h,1+r()*3,60+r()*420);}for(let i=0;i<26;i++){c.fillStyle="#191110";c.beginPath();c.arc(r()*w,r()*h,2+r()*3,0,7);c.fill();}},.34);
  const ceiling=lit("#6a4634",.55),dark=lit("#211a16",.08),inner=lit("#6d5747",.12),screed=std("#8b8984",.9),sill=std("#c9cbca",.35,.35),pane=std("#dfe8e6",.05,.1,{transparent:true,opacity:.2,depthWrite:false});
  Object.assign(M,{boards,zinc,paving,old,ceiling,innerDark:dark,hallWall:inner,screed,sill,pane,lampDisc:lamp,goldLine:gold});

  // a room seen from inside: floor, ceiling and the walls named in `on`
  const span=(a,b)=>Math.hypot(b[0]-a[0],b[1]-a[1]);
  const panel=(m,a,b,y0,y1,u=3.6,v=3.6)=>{const l=span(a,b);face(street,m,[[a[0],y0,a[1]],[b[0],y0,b[1]],[b[0],y1,b[1]],[a[0],y1,a[1]]],[[0,y0/v],[l/u,y0/v],[l/u,y1/v],[0,y1/v]]);};
  const slab=(m,x0,x1,z0,z1,y,up=true,u=2.4,v=1.2)=>{const q=[[x0,y,z1],[x1,y,z1],[x1,y,z0],[x0,y,z0]];if(!up)q.reverse();face(street,m,q,q.map(p=>[p[0]/u,-p[2]/v]));};
  const NF=-L+.45;                                  // back of the reveals on Middle Road

  // ---- ★ the drive: in at x 11.4..5, out at x -13..-18.9. Boards and old railway-sleeper timber under the ceiling, round lamps (33.jpg)
  {const z0=NF,z1=-24.2,y=4.12,x0=-19.2,x1=11.37;
    slab(paving,x0,x1,z0,z1,.012);slab(ceiling,x0,x1,z0,z1,y,false);
    panel(boards,[x1,z0],[x1,z1],0,y);panel(boards,[x0,z1],[x0,z0],0,y);panel(boards,[x1,z1],[3,z1],0,y);panel(boards,[3,z1],[.35,z1],2.6,y);panel(boards,[.35,z1],[x0,z1],0,y);
    for(const [a,b] of [[11.37,11.37],[5,4.07],[1.09,.87],[-2.13,-2.3],[-4.35,-12.96],[-18.9,-19.2]])if(a-b>.05)panel(boards,[b,z0],[a,z0],0,y);
    panel(boards,[1.09,z0],[4.07,z0],0,y);panel(boards,[-4.35,z0],[-2.3,z0],0,y);panel(boards,[-2.13,z0],[.87,z0],2.5,y);
    // sleepers in uneven bundles, slanting across the ceiling
    for(let x=x0+.8;x<x1-1.4;){const n=1+Math.floor(r()*3);for(let i=0;i<n&&x<x1-1.2;i++){const t=.9,q=[[x,y-.13,z1+.05],[x+.24,y-.13,z1+.05],[x+.24+t,y-.13,z0-.05],[x+t,y-.13,z0-.05]];const u=r();face(street,old,[q[3],q[2],q[1],q[0]],[[u,0],[u+.2,0],[u+.2,2.4],[u,2.4]]);
        for(const [a,b] of [[0,3],[2,1]])face(street,old,[q[a],q[b],[q[b][0],y,q[b][2]],[q[a][0],y,q[a][2]]],[[0,0],[2.4,0],[2.4,.1],[0,.1]]);x+=.33;}x+=.75+r()*.9;}
    for(let x=x0+1.7;x<x1-1;x+=2.7)for(const z of [-32.4,-29.4,-26.4]){const c=Array.from({length:12},(_,i)=>[x+.11*Math.cos(i/12*6.2832),z+.11*Math.sin(i/12*6.2832)]);flat(street,lamp,c,y-.02,false);}
    // ★ the folded zinc wall with the name, across the drive facing whoever comes in: its place is an estimate
    const s=wall([10.9,-26.2],[3.2,-25.1]);panel(zinc,s.at(0,0).filter((_,i)=>i!==1),s.at(s.L,0).filter((_,i)=>i!==1),0,3.05,s.L,3.05);
    s.strip(street,gold,0,s.L,3.05,3.08,0,.05);
    M.name=pic(2048,640,(c,w,h)=>{c.clearRect(0,0,w,h);write(c,0,0,"#c4252c","#191718");},.12,{transparent:true,alphaTest:.35});
    face(signs,M.name,[s.at(.8,1,.22),s.at(6.96,1,.22),s.at(6.96,2.9,.22),s.at(.8,2.9,.22)],[[0,0],[1,0],[1,1],[0,1]]);
  }
  // ---- ★ the long hall under the glass roof, behind the drive (29.jpg, 32.jpg, 35.jpg, 38.jpg). It lies where the satellite pictures show
  // the glass; 32 m long and 6.5 m wide by the size of the people in the photographs. Heights follow 29.jpg. The rooms beyond the way
  // out at its south end, the galleries and the back of the reception are not photographed further in: they stay closed.
  {const x0=-1.6,x1=4.9,z0=-17,z1=15,top=Q.DECK,zd=-24.2,px=[.35,3],R2=(a,b)=>a+r()*(b-a);
    const stone=pic(1024,1024,(c,w,h)=>{c.fillStyle="#8d8069";c.fillRect(0,0,w,h);for(let j=0;j<8;j++)for(let i=0;i<5;i++){const v=R2(-7,7);c.fillStyle=`rgb(${176+v},${158+v},${132+v})`;c.fillRect((i+(j%2?.5:0))*w/4-w/8,j*h/8,w/4-2,h/8-2);}for(let i=0;i<3000;i++){c.fillStyle=r()>.5?"rgba(255,252,240,.10)":"rgba(120,108,88,.08)";c.fillRect(r()*w,r()*h,2+r()*22,1+r()*2);}},.12);
    const ply=pic(1024,1024,(c,w,h)=>{c.fillStyle="#3a241c";c.fillRect(0,0,w,h);for(let j=0;j<4;j++)for(let i=0;i<3;i++){const v=R2(-5,5);c.fillStyle=`rgb(${98+v},${62+v*.8},${50+v*.7})`;c.fillRect(i*w/3,j*h/4,w/3-2,h/4-2);}for(let i=0;i<1500;i++){c.fillStyle=r()>.5?"rgba(176,112,86,.07)":"rgba(48,22,16,.08)";c.fillRect(r()*w,r()*h,30+r()*200,1+r()*3);}},.26);
    const ribs=pic(256,256,(c,w,h)=>{for(let i=0;i<16;i++){const g=c.createLinearGradient(i*16,0,i*16+16,0);g.addColorStop(0,"#5f686d");g.addColorStop(.35,"#a7b0b3");g.addColorStop(.7,"#8a9398");g.addColorStop(1,"#5a6368");c.fillStyle=g;c.fillRect(i*16,0,16,h);}},.3,{roughness:.45});
    const plank=(R,G,B)=>pic(512,512,(c,w,h)=>{c.fillStyle=`rgb(${R},${G},${B})`;c.fillRect(0,0,w,h);for(let i=0;i<4200;i++){c.fillStyle=r()>.5?"rgba(190,178,160,.13)":"rgba(26,20,16,.20)";c.fillRect(r()*w,r()*h,1+r()*2,30+r()*240);}for(let i=0;i<24;i++){c.fillStyle="rgba(20,16,14,.5)";c.fillRect(r()*w,r()*h,3,3);}},.2),wood=plank(104,88,71),pale=plank(142,127,106),dusk=plank(70,56,45),rust=plank(116,84,60);
    // piers and posts of dark boards laid flat; the red band with its joints; gold light on stone, floor and wall of the reception (32.jpg)
    const stack=pic(256,512,(c,w,h)=>{for(let j=0;j<16;j++){const v=R2(-13,13);c.fillStyle=`rgb(${74+v},${52+v*.8},${37+v*.7})`;c.fillRect(0,j*h/16,w,h/16-2);}for(let i=0;i<700;i++){c.fillStyle=r()>.5?"rgba(170,126,88,.10)":"rgba(16,10,7,.16)";c.fillRect(r()*w,r()*h,20+r()*120,1+r()*2);}},.24);
    const band=pic(1024,256,(c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,"#b3242a");g.addColorStop(1,"#87191e");c.fillStyle=g;c.fillRect(0,0,w,h);for(let i=0;i<4;i++){c.fillStyle=`rgba(${i%2?"255,120,110":"30,0,0"},.06)`;c.fillRect(i*w/4,0,w/4,h);c.fillStyle="rgba(50,6,8,.8)";c.fillRect(i*w/4,0,3,h);}c.fillRect(0,h*.52,w,2);},.2);
    const amber=pic(1024,256,(c,w,h)=>{c.fillStyle="#94702a";c.fillRect(0,0,w,h);for(let i=0;i<2600;i++){c.fillStyle=r()>.5?"rgba(220,178,84,.18)":"rgba(64,42,10,.24)";c.beginPath();c.ellipse(r()*w,r()*h,3+r()*26,2+r()*9,r()*3,0,7);c.fill();}},.36);
    const glow=pic(512,512,(c,w,h)=>{c.fillStyle="#75592a";c.fillRect(0,0,w,h);for(let i=0;i<700;i++){c.fillStyle=r()>.5?"rgba(196,156,84,.12)":"rgba(48,32,12,.14)";c.fillRect(r()*w,r()*h,10+r()*60,2+r()*4);}},.26);
    const desk=pic(2048,512,(c,w,h)=>{c.fillStyle="#2a1d13";c.fillRect(0,0,w,h);for(let x=-200;x<w;x+=46){const v=R2(-22,26);c.fillStyle=`rgb(${128+v},${92+v},${52+v*.6})`;c.beginPath();c.moveTo(x,h);c.lineTo(x+34,h);c.lineTo(x+34+130,0);c.lineTo(x+130,0);c.fill();}
      const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,"rgba(255,214,96,.62)");g.addColorStop(.35,"rgba(255,190,70,.16)");g.addColorStop(1,"rgba(20,10,0,.5)");c.fillStyle=g;c.fillRect(0,0,w,h);c.fillStyle="#1d130c";c.fillRect(0,0,w*.24,h);for(let i=0;i<34;i++){c.fillStyle=`hsl(${28+r()*24},${40+r()*30}%,${30+r()*40}%)`;c.fillRect(w*.02+r()*w*.2,h*(.3+.16*Math.floor(r()*3)),10+r()*16,26+r()*20);}
      c.fillStyle="#d7a93f";c.fillRect(w*.46,h*.18,w*.2,h*.36);for(let i=0;i<60;i++){c.fillStyle=r()>.4?"#b3201f":"#5d6b2c";c.beginPath();c.arc(w*.56+(r()-.5)*110,h*.36+(r()-.5)*70,8+r()*9,0,7);c.fill();}},.72);
    const shade2=hk.canvas(4,256,(c,w,h)=>{c.clearRect(0,0,w,h);const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,"rgba(236,242,244,.34)");g.addColorStop(.3,"rgba(236,242,244,.06)");g.addColorStop(.5,"rgba(20,14,12,.03)");g.addColorStop(1,"rgba(14,9,7,.24)");c.fillStyle=g;c.fillRect(0,0,w,h);}),veil=new T.MeshBasicMaterial({map:shade2,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-5,polygonOffsetUnits:-10});
    const edge=new T.MeshBasicMaterial({map:hk.canvas(256,4,(c,w,h)=>{c.clearRect(0,0,w,h);const g=c.createLinearGradient(0,0,w,0);g.addColorStop(0,"rgba(24,17,12,.46)");g.addColorStop(.28,"rgba(24,17,12,.04)");g.addColorStop(.72,"rgba(24,17,12,.04)");g.addColorStop(1,"rgba(24,17,12,.42)");c.fillStyle=g;c.fillRect(0,0,w,h);}),transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-6,polygonOffsetUnits:-12});
    Object.assign(M,{hallStack:stack,hallBand:band,hallAmber:amber,hallGlow:glow,hallDesk:desk,hallVeil:veil,hallEdge:edge});
    // a board in front of a wall: its grain starts anywhere and runs on for 3.4 m
    const stick=(s,m,a,b,lo,hi,d)=>{const o=r()*7,q=r()*7,v=(hi-lo)/3.4,uv=l=>[[o,q],[o+l/.9,q],[o+l/.9,q+v],[o,q+v]];face(street,m,[s.at(a,lo,d),s.at(b,lo,d),s.at(b,hi,d),s.at(a,hi,d)],uv(b-a));
      for(const [t,p,e] of [[a,0,d],[b,d,0]])face(street,m,[s.at(t,lo,p),s.at(t,lo,e),s.at(t,hi,e),s.at(t,hi,p)],uv(d));face(street,m,[s.at(a,lo,0),s.at(b,lo,0),s.at(b,lo,d),s.at(a,lo,d)],uv(b-a));};
    // what one sees in the low rooms: dim timber, shelves, hanging lamps (29.jpg, 32.jpg)
    const lounge=pic(2048,256,(c,w,h)=>{c.fillStyle="#3a2c22";c.fillRect(0,0,w,h);for(let x=0;x<w;x+=64){c.fillStyle=`rgba(${r()>.5?"120,88,60":"16,11,8"},.25)`;c.fillRect(x,0,62,h);}for(let i=0;i<16;i++){const x=r()*w,y=90+r()*70;c.fillStyle="rgba(196,150,84,.55)";c.fillRect(x,y,50+r()*60,5);for(let k=0;k<9;k++){c.fillStyle=`hsl(${20+r()*60},${20+r()*40}%,${30+r()*35}%)`;c.fillRect(x+k*9,y-16-r()*14,7,16);}}
      for(let i=0;i<30;i++){const x=r()*w,y=40+r()*90,g=c.createRadialGradient(x,y,1,x,y,42);g.addColorStop(0,"rgba(255,214,140,.95)");g.addColorStop(.15,"rgba(240,170,80,.45)");g.addColorStop(1,"rgba(240,170,80,0)");c.fillStyle=g;c.fillRect(x-42,y-42,84,84);}},.6);
    const rock=pic(512,512,(c,w,h)=>{c.fillStyle="#a8967f";c.fillRect(0,0,w,h);for(let i=0;i<90;i++){c.fillStyle=r()>.5?"rgba(206,190,164,.22)":"rgba(92,74,56,.22)";c.beginPath();c.ellipse(r()*w,r()*h,20+r()*70,10+r()*34,r()*3,0,7);c.fill();}for(let i=0;i<5200;i++){const v=R2(-46,40);c.fillStyle=`rgba(${168+v},${150+v},${127+v},.4)`;c.fillRect(r()*w,r()*h,2+r()*12,2+r()*7);}},.34);
    const milk=lit("#c9cac5",.2),sail=lit("#d6d5cf",.3,.8,{side:T.DoubleSide}),bright=lit("#c3cccf",.55),warm=lit("#b98d3c",.7),shade=lit("#3a2e26",.3),gallery=lit("#a89a84",.42),day=new T.MeshBasicMaterial({color:"#e6eef1",transparent:true,opacity:.42}),honey=lit("#a58238",.5);
    Object.assign(M,{hallPale:pale,hallDusk:dusk,hallRust:rust,hallLounge:lounge,hallFloor:stone,hallPly:ply,hallRibs:ribs,hallWood:wood,hallRock:rock,hallMilk:milk,hallSail:sail,hallBright:bright,hallWarm:warm,hallShade:shade,hallGallery:gallery,hallDay:day,hallHoney:honey});
    M.hallNight=lit("#1f2a30",.3,.2,{polygonOffset:true,polygonOffsetFactor:-6,polygonOffsetUnits:-12});
    M.jar=lit("#5a5044",.16,.4);
    const box=(m,a,b,y,Y,c,d,skip)=>block(street,m,a,b,y,Y,c,d,skip),spot=(x,z,y,q=.08)=>flat(street,lamp,Array.from({length:8},(_,i)=>[x+q*Math.cos(i/8*6.2832),z+q*Math.sin(i/8*6.2832)]),y,false);
    // the way in from the drive, under the stair
    slab(paving,px[0],px[1],zd,z0,.012);slab(ceiling,px[0],px[1],zd,z0,2.6,false);panel(boards,[px[1],zd],[px[1],z0],0,2.6);panel(boards,[px[0],z0],[px[0],zd],0,2.6);for(const z of [-22.6,-20.6,-18.6])spot(1.7,z,2.58);
    for(const z of [zd,z0]){box(M.steel,px[0],px[1],2.5,2.6,z-.04,z+.04);for(const x of [px[0],px[1]-.06])box(M.steel,x,x+.06,0,2.5,z-.04,z+.04);}
    slab(stone,x0,x1+6,z0,z1,.012,true,2.4,4.8);face(street,edge,[[x0,.02,z1],[x1,.02,z1],[x1,.02,z0],[x0,.02,z0]],[[0,0],[1,0],[1,1],[0,1]]);
    for(const [a,b] of [[[x1-.015,z0],[x1-.015,z1]],[[x0+.015,z1],[x0+.015,z0]]])face(street,veil,[[a[0],2.8,a[1]],[b[0],2.8,b[1]],[b[0],top,b[1]],[a[0],top,a[1]]],[[0,0],[1,0],[1,1],[0,1]]);
    // east: a low room with the reception open to the hall; above it brown panels, a red band and corrugated grey metal
    const xe=x1+6,ye=2.8;slab(shade,x1,xe,z0,z1,ye,false);panel(lounge,[xe,z0],[xe,z1],0,ye,16,ye);panel(boards,[x1,z0],[xe,z0],0,ye);panel(boards,[xe,z1],[x1,z1],0,ye);
    panel(ply,[x1,z0],[x1,z1],ye,4.1);face(street,band,[[x1,4.1,z0],[x1,4.1,z1],[x1,5.5,z1],[x1,5.5,z0]],[[0,0],[2.6,0],[2.6,1],[0,1]]);panel(ribs,[x1,z0],[x1,z1],5.5,top,1.6,1.6);box(warm,x1+1.2,x1+1.5,ye-.12,ye-.02,z0+1,z1-1);
    // reception, from the stair to the first pier: a long counter of rough yellow stone, its north part dark and polished, leaning boards
    // behind it, a bowed band of yellow light and pairs of downlights over a floor that turns gold (32.jpg). Its depth is an estimate.
    const zr=-7.5;M.hallDusky=glow.clone();M.hallDusky.color.set("#a58f7c");M.hallDusky.emissiveIntensity=.12;slab(glow,x1+.25,xe,z0,zr,.02);slab(M.hallDusky,x1+.25,xe,zr,z1,.02);face(street,desk,[[xe-.04,0,z0],[xe-.04,0,zr],[xe-.04,ye,zr],[xe-.04,ye,z0]],[[0,0],[1,0],[1,1],[0,1]]);
    {const n=16,P=i=>{const t=i/n;return [xe-2.9-.55*Math.sin(Math.PI*t),z0+.5+(zr-z0-1)*t];},rise=i=>1.02+.09*Math.sin(i*2.3)+.05*Math.sin(i*5.1);
      for(let i=0;i<n;i++){const a=P(i),b=P(i+1),dark=i<5,m=dark?M.hallStack:amber,h0=dark?1.08:rise(i),h1=dark?1.08:rise(i+1),k=(i%2?.09:.0)*(dark?0:1),q=[(a[0]+b[0])/2-k,(a[1]+b[1])/2],hm=(h0+h1)/2;
        for(const [u,v,p,o] of [[a,q,h0,hm],[q,b,hm,h1]]){face(street,m,[[u[0],0,u[1]],[v[0],0,v[1]],[v[0],o,v[1]],[u[0],p,u[1]]]);face(street,m,[[u[0],p,u[1]],[v[0],o,v[1]],[v[0]+.7,o,v[1]],[u[0]+.7,p,u[1]]]);}
        const c=P(i),d=P(i+1);face(street,gold,[[c[0]-.9,ye-.16,c[1]],[d[0]-.9,ye-.16,d[1]],[d[0]-.9,ye-.03,d[1]],[c[0]-.9,ye-.03,c[1]]]);}
      for(const i of [6,8])box(M.shell,xe-3.0,xe-2.75,1.1,1.36,z0+.5+i*.5,z0+.8+i*.5);for(let z=z0+1.2;z<zr;z+=2.1)for(const e of [0,.28])for(const x of [6.1,8.9])spot(x,z+e,ye-.03,.08);}
    box(gold,x1+.02,x1+.06,ye-.05,ye,z0,z1);
    for(let z=-7.4;z<z1-1;z+=6.2){box(stack,x1+.05,x1+.85,0,ye,z,z+.9,"tu");for(const x of [6.4,8.6])for(const e of [1.8,3.6])spot(x,z+e,ye-.02,.07);}
    // long tables of yellow timber on dark trestles, a row of round lamps over them (29.jpg, 35.jpg)
    for(const z of [-6,-.1,6.1]){box(amber,x1+.3,x1+1.15,.7,.79,z,z+4.4);for(const e of [.35,2.1,3.85])box(M.black,x1+.45,x1+1,0,.7,z+e,z+e+.12,"tu");for(const e of [.8,2.2,3.6]){rod(street,M.black,[x1+1.5,ye,z+e],[x1+1.5,2.02,z+e],.008,.008,3);rod(street,gold,[x1+1.5,2.02,z+e],[x1+1.5,1.9,z+e],.05,.12,8);rod(street,gold,[x1+1.5,1.9,z+e],[x1+1.5,1.78,z+e],.12,.05,8);}}
    // small square windows high in the metal, in pairs, and the white sails above them
    for(let z=z0+1.6,i=0;z<z1-2;z+=4.3,i++){for(const e of [0,1.45]){box(ribs,x1-.12,x1,9.93,10.92,z+e-.07,z+e+.87);box(M.hallNight,x1-.16,x1-.1,10,10.85,z+e,z+e+.8);}
      // four-cornered cloths with hollow edges, tied to the wall below and to the roof timbers above (35.jpg)
      const q=[[x1-.06,14.9,z-.1],[x1-2.5,14.7,z+1.1],[x1-1.5,12,z+2.5],[x1-.06,13.2,z+2.9]],m=[0,1,2].map(n=>q.reduce((s,p)=>s+p[n],0)/4),e=[];q.forEach((p,i)=>{const t=q[(i+1)%4];e.push(p,[0,1,2].map(n=>((p[n]+t[n])/2)*.8+m[n]*.2));});for(let i=0;i<8;i++)face(street,sail,[e[i],e[(i+1)%8],m]);rod(street,M.steel,q[2],[x1,10.9,z+2.2],.02,.02,4);rod(street,M.steel,q[1],[x1,13.4,z+1],.02,.02,4);}
    // west: stone piers and planting under a floor edge, brown panels, and in front of them old boards, stone and white sheets
    panel(ply,[x0,z1],[x0,z0],ye,top);slab(shade,x0-1.6,x0,z0,z1,ye,false);panel(lounge,[x0-1.6,z1],[x0-1.6,z0],0,ye,22,ye);slab(shade,x0-1.6,x0-.3,-6.5,z1,.5);
    for(let z=z1-1.4;z>-6.5;z-=4.3){box(rock,x0-.5,x0,0,ye,z,z+1.3,"tu");box(rock,x0-.3,x0-.04,0,.55,z-3,z,"u");box(band,x0-1.4,x0-1.3,2,ye,z-3,z);face(street,pane,[[x0-.1,.55,z],[x0-.1,.55,z-3],[x0-.1,1.25,z-3],[x0-.1,1.25,z]]);box(M.steel,x0-.13,x0-.07,1.25,1.31,z-3,z);}
    panel(boards,[x0-.02,-6.5],[x0-.02,z0],0,ye);
    const w=wall([x0,z1],[x0,z0]);for(let t=.8;t<25.5;){const b=R2(.15,.34),k=r(),m=k<.24?wood:k<.42?pale:k<.56?dusk:k<.66?rust:k<.8?rock:milk,lo=R2(2.6,3.7),hi=R2(7.6,11.6)-(t>18?1.6:0),d=m===milk?.07:R2(.1,.3);stick(w,m,t,t+b,lo,hi,d);if(r()<.05)w.strip(street,honey,t+b,t+b+.5,R2(5,7),R2(7.4,8.2),0,.05,true);t+=b+(r()<.3?R2(.02,.14):.012);}
    {const t=z1-7;M.hallSlab=rock.clone();M.hallSlab.color.set("#b7a998");w.strip(street,M.hallSlab,t-.85,t+.85,2.7,9.4,0,.33,true);M.hallInk=new T.MeshBasicMaterial({color:"#0d0b0a",map:M.brushPale.map,transparent:true,opacity:.55,alphaTest:.2});M.hallName=std("#f1efe8",.6,0,{map:M.brushPale.map,emissive:"#f1efe8",emissiveIntensity:.35,transparent:true,alphaTest:.4});
      for(const [m,o,d] of [[M.hallInk,.09,.345],[M.hallName,0,.44]])face(signs,m,[w.at(t-.8+o,2.8-o,d),w.at(t+.8+o,2.8-o,d),w.at(t+.8+o,5.7-o,d),w.at(t-.8+o,5.7-o,d)],[[0,0],[1,0],[1,1],[0,1]]);}
    // north end: brown fronts and two open galleries with curved white balustrades; a timber stair climbs to the first of them
    for(const [a,b] of [[2.6,4.6],[7,9.2],[10.7,top]])panel(ply,[a===2.6?px[0]-.25:x0,z0],[x1,z0],a,b);panel(boards,[px[1],z0],[x1,z0],0,2.6);panel(boards,[x0,z0],[px[0],z0],0,2.6);panel(boards,[x0,z0],[.1,z0],2.6,4.6);
    for(const [a,b] of [[4.6,7],[9.2,10.7]]){slab(stone,x0,x1,z0-3.4,z0,a);slab(gallery,x0,x1,z0-3.4,z0,b,false);panel(gallery,[x0,z0-3.4],[x1,z0-3.4],a,b);panel(ply,[x0,z0],[x0,z0-3.4],a,b);panel(ply,[x1,z0-3.4],[x1,z0],a,b);for(const x of [0,1.6,3.2])for(const z of [-18,-19.4])spot(x,z,b-.02);
      const n=12,P=i=>{const q=Math.PI*(i/n);return [3-1.9*Math.cos(q),z0+1.15*Math.sin(q)];};for(let i=0;i<n;i++){const u=P(i),v=P(i+1);face(street,milk,[[u[0],a-.3,u[1]],[v[0],a-.3,v[1]],[v[0],a+.95,v[1]],[u[0],a+.95,u[1]]]);face(street,milk,[[v[0],a,v[1]],[u[0],a,u[1]],[u[0],a+.95,u[1]],[v[0],a+.95,v[1]]]);}
      const fan=Array.from({length:n+1},(_,i)=>P(i));flat(street,stone,fan,a);flat(street,milk,fan,a-.3,false);}
    {const N2=26,sx=[-1.4,-.05],zs=-7,rise=4.6/N2,run=(zs-z0)/N2;for(let i=0;i<N2;i++){const z=zs-i*run,y=i*rise;box(ply,...sx,y+rise-.05,y+rise,z-run-.03,z,"");box(shade,...sx,y,y+rise-.05,z-run,z-run+.02);}
      for(const x of sx){const f=(o,q)=>[[x+o,0,zs+.2],[x+o,4.45,z0],[x+o,4.45+q,z0],[x+o,q,zs+.2]];face(street,wood,f(.04,.35).reverse());face(street,wood,f(-.04,.35));face(street,pane,[[x,.35,zs+.2],[x,4.8,z0],[x,5.55,z0],[x,1.1,zs+.2]]);rod(street,wood,[x,1.12,zs+.2],[x,5.6,z0],.05,.05,6);}}
    // south end: old boards with two lit windows over the way out; the glass doors are shut, what lies behind them is not known
    panel(ply,[x1,z1],[x0,z1],2.8,top);{const s=wall([x1,z1],[x0,z1]);for(let t=1.5;t<4.6;t+=.31)stick(s,[wood,dusk,pale][Math.floor(r()*3)],t,t+.29,3+R2(0,.4),10.8+R2(0,.9),.12);for(const y of [5.2,8.6])s.strip(street,honey,2.1,4,y,y+.8,.12,.15,true);
      panel(boards,[x1,z1],[4.3,z1],0,2.8);panel(boards,[-1,z1],[x0,z1],0,2.8);s.strip(street,bright,.6,s.L-.6,0,2.55,-.02,.02);s.strip(street,shade,.6,s.L-.6,2.55,2.8,0,.03);for(const t of [.6,2,3.3,4.6,s.L-.66])s.strip(street,M.steel,t,t+.06,0,2.55,0,.07,true);}
    // the roof seen from below: old timbers under the glass, daylight on it
    const a0=-.8,a1=4.6,g0=-16.5,g1=14.4,m=(a0+a1)/2,yg=Q.DECK+.25,h=.9;for(const [a,b,c,d] of [[x0,a0,z0,z1],[a1,x1,z0,z1],[a0,a1,z0,g0],[a0,a1,g1,z1]])slab(wood,a,b,c,d,top-.02,false);
    for(const [p,q] of [[[a0,yg],[m,yg+h]],[[m,yg+h],[a1,yg]]])face(street,day,[[p[0],p[1]-.03,g0],[q[0],q[1]-.03,g0],[q[0],q[1]-.03,g1],[p[0],p[1]-.03,g1]]);
    box(wood,a0,a0+.08,top-.35,yg,g0,g1);box(wood,a1-.08,a1,top-.35,yg,g0,g1);box(wood,m-.07,m+.07,yg+h-.3,yg+h-.05,g0,g1);
    for(let z=g0;z<=g1+.01;z+=1.93)for(const [p,q] of [[[a0,yg],[m,yg+h]],[[a1,yg],[m,yg+h]]])rod(street,wood,[p[0],p[1]-.14,z],[q[0],q[1]-.14,z],.11,.11,4);
    // big glazed jars with bushes along both sides
    {const g=window.HK_PROPS.grove({group:street,seed:"ymca-hall"},"mapExterior");for(const [x,z,k] of [[4.35,12.6,.9],[4.3,7.6,.8],[4.3,3.4,1.1],[4.25,-.8,.8],[4.3,-4.6,1.15],[-1,-5.4,.95],[-1,2.9,.9],[4.3,-9.8,1]]){let y=.012;for(const [a,b,e] of [[.24,.42,.34],[.42,.46,.22],[.46,.3,.18],[.34,.34,.05]]){rod(street,M.jar,[x,y,z],[x,y+e*k,z],a*k,b*k,14);y+=e*k;}flat(street,shade,Array.from({length:14},(_,i)=>[x+.33*k*Math.cos(i/14*6.2832),z+.33*k*Math.sin(i/14*6.2832)]),y-.02);
      g.shrubs([[x-.12,y-.12,z-.12],[x+.12,y-.12,z+.12]],{height:1.05*k,width:.95*k,kind:k>1?"dark":"green",seed:Math.round(z*3+40)});}
      // planting behind the glass on the west side, two rows deep (29.jpg)
      for(let z=z1-1.4,i=0;z>-6.5;z-=4.3,i++)for(const [x,q,a] of [[x0-.45,.55,0],[x0-1.0,.95,.4]])g.shrubs([[x,.5,z-2.8+a],[x,.5,z-.2-a]],{height:q,width:.6,kind:(i+(a?1:0))%2?"dark":"green",seed:70+i*2+(a?1:0)});g.plant("hall");}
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
    // uneven pots and boxes along the glass, thick to the north, thin to the south (09.jpg); beds where the satellite picture shows them
    const g=window.HK_PROPS.grove({group:deck,seed:"ymca-salisbury"},"mapExterior"),h=Q.DECK+.42,beds=[[-11.2,-6.2,2.8,7.6],[-7.4,-3.4,9.4,14.2]];for(const [x0,x1,z0,z1] of beds)block(deck,M.beam,x0,x1,Q.DECK,h,z0,z1,"u");
    for(let z=-17.6,i=0;z<17.4;i++){const l=.7+r()*1.5,thick=z<4?1:.55,b=.45+r()*.3;if(r()<(z<4?.94:.6)){block(deck,i%3?M.beam:M.grey,-W+.42,-W+.42+b,Q.DECK,h+r()*.12,z,z+l,"u");g.shrubs([[-W+.42+b/2,h,z+.2],[-W+.42+b/2,h,z+l-.1]],{height:(.55+r()*1.05)*thick+.15,width:.6+r()*.5,kind:["green","light","dark"][i%3],seed:20+i});}z+=l+.1+r()*.35;}
    g.cover([[-11.1,2.9],[-6.3,2.9],[-6.3,7.5],[-11.1,7.5]],{y:h,height:.45,kind:"green",seed:4});g.cover([[-7.3,9.5],[-3.5,9.5],[-3.5,14.1],[-7.3,14.1]],{y:h,height:.45,kind:"dark",seed:5});
    for(const [a,b,e,q] of [[-9.8,3.9,4.2,1],[-7.4,6.3,3.6,2],[-6,10.8,4,3],[-4.6,13,3.2,4]])g.tree(a,h,b,e,{kind:"camphor",spread:e*.85,seed:q});
    for(const [a,b,e] of [[-18.2,8.2,2.3],[-18,12.4,2.6],[-17.9,15.6,2.1]])g.palm(a,Q.DECK,b,e,{kind:"fan",reach:1,seed:Math.round(b)});
    // the bowed pergola beside the canopy: white posts in pairs, brown slats (its place measured on the pictures of 2016 and 2021)
    {const P=(t,o)=>{const z=-10.5+12.3*t,x=-16.4-1.3*Math.sin(Math.PI*t)+o;return [x,z];};for(const o of [0,2.6]){for(let i=0;i<14;i++){const a=P(i/14,o),b=P((i+1)/14,o);rod(deck,M.white,[a[0],18.62,a[1]],[b[0],18.62,b[1]],.09,.09,4);}for(const t of [.05,.32,.62,.93])for(const e of [-.018,.018]){const a=P(t+e,o);rod(deck,M.white,[a[0],Q.DECK,a[1]],[a[0],19.05,a[1]],.07,.07,8);}}
      for(let i=0;i<=52;i++){const a=P(i/52,-.45),b=P(i/52,3.05);rod(deck,M.brown,[a[0],18.78,a[1]],[b[0],18.78,b[1]],.05,.05,4);}
      for(const [t,o] of [[.12,.5],[.5,2],[.8,.7]]){const a=P(t,o);g.shrubs([[a[0],18.8,a[1]],[a[0]+.6,18.8,a[1]+1.4]],{height:.4,width:.9,kind:"green",seed:60+Math.round(t*10)});}}
    // tables with white chairs, as in 2016 and 2021; how many and where is an estimate
    for(const [x,z] of [[-14.6,-7.5],[-14.8,-2.6],[-15.6,5.2],[-15.4,9.6],[-15.7,14],[-11.8,11.2]]){const o=Array.from({length:12},(_,i)=>[x+.45*Math.cos(i/12*6.2832),z+.45*Math.sin(i/12*6.2832)]);flat(deck,M.white,o,Q.DECK+.74);flat(deck,M.white,o,Q.DECK+.71,false);rod(deck,M.steel,[x,Q.DECK,z],[x,Q.DECK+.72,z],.035,.035,6);
      for(let i=0;i<4;i++){const a=i*Math.PI/2+.4,c=[x+.85*Math.cos(a),z+.85*Math.sin(a)],u=[Math.cos(a),Math.sin(a)],v=[-u[1],u[0]],y=Q.DECK,q=(p,s,t)=>[c[0]+u[0]*p+v[0]*s,y+t,c[1]+u[1]*p+v[1]*s];for(const [m,n] of [[-.2,-.2],[.2,-.2],[.2,.2],[-.2,.2]])rod(deck,M.white,q(m,n,0),q(m,n,m>0?.86:.44),.018,.018,4);const seat=[q(-.21,-.21,.45),q(.21,-.21,.45),q(.21,.21,.45),q(-.21,.21,.45)],back=[q(.21,-.21,.6),q(.21,.21,.6),q(.24,.21,.86),q(.24,-.21,.86)];for(const f of [seat,back]){face(deck,M.white,f);face(deck,M.white,[...f].reverse());}}}
    g.plant("garden");}
};

// Stains: the brick is new (2019 to 2021), so next to nothing on it; dust on what faces the sky.
window.YmcaSalisburyAge=(root,hk,M)=>{
  const aged=window.HK_PROPS.weather({hk}),soft={patch:0,grain:.05,salt:0};
  aged(M.light,"brick",{...soft,runs:.14,foot:0,broad:.05});for(const m of [M.dark,M.mid,M.side,M.inner])aged(m,"brick",{...soft,runs:.08,foot:m===M.dark?.18:0,broad:.05});
  for(const m of [M.white,M.lining,M.shell])aged(m,"paint",{broad:0,patch:0,grain:0,foot:0,runs:.2,top:.3});
  // metals and paint: hardly a stain, but their own colour in the shade, where the sky would turn them blue
  for(const m of [M.frame,M.thin,M.steel,M.letter,M.slat,M.grey,M.black,M.sill,M.word,M.red,M.bar,M.membrane,M.hood,M.lip,M.blade,M.grille,M.lineGrey])aged(m,"paint",{broad:0,patch:0,grain:0,foot:0,runs:0,top:0});
  aged(M.roof,"tile",{top:.5});aged(M.pale,"tile",{top:.3});aged(M.plant,"paint",{runs:.4,top:.45});aged(M.deck,"tile",{top:.3});
  for(const m of [M.brown,M.boards,M.zinc,M.paving,M.old,M.screed,M.hallWall])aged(m,"shade");
  aged.finish(root);
};
