// Star House, near model only: the street front of 2020 with its two ways in, pipes, lamps, aerials, stains.
// Positions along the front come from the solved cameras of gr20 (2020-03-02), p40 (2020-05-09) and cr20 (2020-10-28).
window.StarHouseClose=k=>{
  const {T,hk,clad,M,std,face,block,wall,flat,rod,rooms,letters,poster,picture,art,abstract,root,xs,bayX,X0,G,paint,acs,groups,fonts,rng,EE,SW,SE,PS,south,CAN}=k;
  const {shops,podium,roof,tower}=groups,S=G.S,{hei,song,serif,sans}=fonts;
  const bar=(m,a,b,y0,y1,d0,d1,...r)=>S.bar(shops,m,xs(a),xs(b),y0,y1,d0,d1,...r),pane=(m,a,b,y0,y1,d=0,uv)=>S.pane(shops,m,xs(a),xs(b),y0,y1,d,uv);
  const cheek=(mat,x,z0,z1,y0,y1,s)=>{const w=s>0?wall([x+.03,z1],[x+.03,z0]):wall([x-.03,z0],[x-.03,z1]);w.pane(shops,mat,0,w.L,y0,y1);return w;};       // a side wall that looks +x or -x
  const Y=y=>y<=.7?y:y>=4.05?y+.45:.7+(y-.7)*3.8/3.35;                    // a height read off a street photograph, before the model settles
  const lamp=(c,i=1)=>std(c,.6,0,{emissive:c,emissiveIntensity:i});
  const shopGlass=(cell,more={},look={})=>clad.glass(rooms(std("#8a9494",.12,.1),"shop",{lit:1,cell,...more}),{sky:"#aebabd",up:"#aebabd",town:"#4b5454",mirror:.16,pane:[cell[0],40],at:[0,0],joint:0,line:"#333",tilt:.08,bow:.03,...look});
  const granite=clad.tile(std("#1d1c1e",.45),{color:"#1d1c1e",grout:"#2f2e30",size:[900,600],joint:3,gloss:.12,vary:.2}),stone=clad.tile(std("#a5a6a1",.6),{color:"#a5a6a1",grout:"#878883",size:[900,450],joint:4,vary:.12}),marble=clad.tile(std("#dcd9d2",.3),{color:"#dcd9d2",grout:"#b9b6ae",size:[1100,900],joint:3,vary:.1});
  const bronze=clad.metal(std("#8a7c66",.4,.4),{sky:"#b3a58d",town:"#6f6351",panel:[1.5,1.6],joint:14,line:"#3b342b",matte:.6,vary:.12}),steel=clad.metal(std("#8d8f8f",.35,.5),{sky:"#c5c7c6",town:"#777975",finish:"brushed",matte:.4,vary:.06}),gold=clad.metal(std("#5f4d3c",.35,.5),{sky:"#9a7a52",town:"#3d3027",finish:"brushed",matte:.4,vary:.15});
  const fascia=clad.metal(std("#8f8069",.4,.4),{sky:"#b9ab92",town:"#7a6d59",panel:[.93,9],at:[.3,0],joint:12,line:"#3b342b",matte:.6,vary:.14});
  const m={magenta:std("#b3214f",.4,0,{emissive:"#b3214f",emissiveIntensity:.35}),steelFloor:std("#76777a",.4,.2),tread:std("#4a4440",.7),hallGlass:clad.glass(rooms(std("#b8b4a8",.12,.1),"hall",{lit:1,cell:[5,3],wall:[.86,.82,.74],floor:[.72,.69,.62],lamp:[1,.92,.76],power:.42,depth:12}),{sky:"#c8c8c0",up:"#c8c8c0",town:"#7a766c",mirror:.12,pane:[1.25,30],at:[0,0],joint:0,line:"#333"}),drug:shopGlass([2.1,3]),bright:shopGlass([2.6,3],{fill:.9}),jewel:shopGlass([1.7,2.6],{lamp:[1,.84,.6],shelves:0,fill:1,wall:[.72,.62,.5],floor:[.4,.33,.27]}),mezz:clad.glass(rooms(std("#6f7a7c",.15,.1),"office",{lit:.5,cell:[4.2,2.2],hang:[0,0,.12,0],mirror:.06,glass:[.5,.55,.54]}),{sky:"#5a6467",up:"#5a6467",town:"#3b4345",mirror:.25,pane:[2.1,30],at:[0,0],joint:22,line:"#37393a",tilt:.1,bow:.05}),
    slat:std("#6b4a35",.75),mcRed:std("#8d1f22",.6),floor:std("#c9c5ba",.18,.05),floorDark:std("#3a3633",.3),red:std("#6d2226",.95),soft:lamp("#fff3dc",.9),cool:lamp("#f4f7f6",.95),hot:lamp("#fff9ec",1.6),warm:lamp("#ffd694",.8),green:std("#1d6a55",.6),nose:std("#d2b43c",.7),cream:std("#d9cfbd",.85),orange:std("#c96a2c",.6,0,{emissive:"#c96a2c",emissiveIntensity:.25}),teal:paint.wat,brown:std("#4d3d33",.7),inside:std("#2a2725",.85),shutter:clad.metal(std("#a7a7a3",.6,.2),{sky:"#c2c2be",town:"#8c8c88",ribs:{pitch:90,width:60,depth:18,run:"across",behind:.6},matte:.8,vary:.03}),hoard:clad.metal(std("#b5aca1",.7,.05),{sky:"#c3bab0",town:"#a39a8f",panel:[1.22,2.44],at:[21.1,0],joint:5,line:"#7d756c",matte:.9,vary:.04})};
  const stock=(seed,cols,rows,n,back="#f3efe4",cloth)=>{const map=picture(1024,512,(c,w,h)=>{const R=hk.rng(seed);c.fillStyle=back;c.fillRect(0,0,w,h);const H=h/rows;
      for(let j=0;j<rows;j++){let g=c.createLinearGradient(0,j*H,0,(j+1)*H);g.addColorStop(0,"#ffffff");g.addColorStop(1,"#0000002e");c.fillStyle=g;c.fillRect(0,j*H,w,H);let x=2;
        while(x<w-4){const col=cols[Math.floor(R()*cols.length)],m=1+Math.floor(R()*5),W=w/n*(.55+R()*.8),t=H*(cloth?.78+R()*.1:.42+R()*.38);for(let i=0;i<m&&x<w;i++){c.fillStyle=col;if(cloth){c.beginPath();c.moveTo(x+W*.3,j*H+H*.08);c.lineTo(x+W*.7,j*H+H*.08);c.lineTo(x+W,j*H+H*.25);c.lineTo(x+W*.9,j*H+t);c.lineTo(x+W*.1,j*H+t);c.lineTo(x,j*H+H*.25);c.fill();}else{c.fillRect(x,(j+1)*H-6-t,W*.86,t);c.fillStyle="#ffffff88";c.fillRect(x+W*.12,(j+1)*H-6-t*.7,W*.6,t*.25);}
          c.fillStyle="#00000022";c.fillRect(x+W*.8,(j+1)*H-6-t,W*.08,t);x+=W*(cloth?.45:.95);}x+=R()*w/n;}
        c.fillStyle=cloth?"#55524d":"#d9d6ce";c.fillRect(0,(j+1)*H-6,w,6);}});return std("#fff",.6,0,{map,emissive:"#ffffff",emissiveMap:map,emissiveIntensity:.55});},
    fill=(w,mat,a,b,y0,y1,d,n=1)=>w.pane(shops,mat,a,b,y0,y1,d,(t,y)=>[(t-a)/(b-a)*n,(y-y0)/(y1-y0)]);
  const goods={drug:stock(5,["#e8f1f3","#d95c57","#4d8fc4","#f0c75e","#7fb58a","#f6b7a8","#8a78b8","#ffffff","#f4f1ea","#cfe0e6"],8,96),make:stock(6,["#f4d9d3","#c7888d","#e9e6df","#a7c9c5","#d8b46a","#3d3b40"],8,104),wear:stock(7,["#31353f","#47586f","#e4582e","#d8dd44","#6d4c86","#c9cbca","#23262b","#cf3f4a","#7c9aa8"],2,26,"#f4f4f0",true),cases:stock(8,["#3c4a63","#20242c","#8a99ad","#c0c4c8","#5b6d86"],7,40)};
  for(const g of Object.values(goods))for(const t of [g.map])t.wrapS=T.RepeatWrapping;
  Object.assign(M,{shopGranite:granite,shopStone:stone,shopMarble:marble,shopBronze:bronze,shopHoard:m.hoard});

  // ---- under the canopy: a black band behind everything, square lamps on arms, their conduit
  bar(M.black,X0,30.4,7.1,7.4,-.1,.05);
  for(const w of [[-45.4,42]]){for(let x=w[0]+1.6;x<w[1]-1;x+=4.62){block(shops,M.grey,x-.27,x+.27,7.02,7.2,20.15,20.55);block(shops,m.hot,x-.21,x+.21,6.99,7.02,20.2,20.5);rod(shops,M.grey,[x,7.2,20.35],[x,7.35,20.35],.025,.025,5);}block(shops,M.grey,w[0]+.8,40.6,7.27,7.33,20.8,20.86);}
  for(let x=-43;x<40;x+=9.24)block(shops,M.soffit,x-.14,x+.14,7.12,7.36,19.4,21.1);
  // silver cases with floodlights on the canopy, one to a bay (2020-10)
  for(const i of [3,8,11,12,13,14,15,16,17]){const x=bayX(i)[0]+(i===3?1.9:2.7);block(shops,M.steel,x-.42,x+.42,8.42,8.9,20.1,20.62);block(shops,M.dark,x-.36,x+.36,8.35,8.42,20.15,20.57);}
  for(let x=-41;x<37;x+=.0+7.7)block(shops,M.dark,x-.06,x+.06,8.35,8.62,20.95,21.02);

  // ---- the shops west of the way in. McDonald's: timber slats, black louvres above, a counter up four steps
  const steps=(a,b,n,h,z,mat=m.tread)=>{for(let i=0;i<n;i++)block(shops,mat,a,b,0,h*(n-i)/n,z+i*.3-.02,z+(i+1)*.3,"ub");};
  bar(M.black,X0,-38.2,3.35,4.35,-.2,.3);bar(M.black,X0,-38.2,0,.03,-.2,.2);
  for(const [a,b] of [[-42.6,-41.75],[-39.05,-38.25]]){bar(M.black,a,b,0,7.1,-.4,.02);for(let y=.05;y<7;y+=.14)if(y<3.2||y>4.4)bar(m.slat,a,b,y,y+.095,0,.08,true,false);}
  bar(M.black,-41.75,-39.05,4.35,7.1,-.4,-.06);for(let y=4.5;y<7;y+=.17)bar(M.dark,-41.75,-39.05,y,y+.07,-.06,.04,false,true);
  {const c=-40.4,line=(pts,mat)=>{for(let i=1;i<pts.length;i++)rod(shops,mat,[c+pts[i-1][0],pts[i-1][1],19.45],[c+pts[i][0],pts[i][1],19.45],.012,.012,5);},w=m.cool,y=lamp("#ffe9a8",1),arc=(f,n)=>Array.from({length:n+1},(_,i)=>f(i/n));      // thin lit outline of a bun and what is in it (2020)
    line([...arc(u=>[-.95*Math.cos(u*Math.PI),6.12+.55*Math.sin(u*Math.PI)],14),[-.95,6.12]],w);line(arc(u=>[-1.05+2.1*u,5.98+.03*Math.sin(u*25)],20),y);line([[-1,5.86],[1,5.86],[.72,5.5],[.25,5.8],[-1,5.8],[-1,5.86]],y);line([[-.95,5.68],[.4,5.68]],w);line([[-.95,5.68],[-1,5.58],[-.95,5.48],[.95,5.48],[1,5.58],[.9,5.68]],w);line([[-.95,5.4],[.95,5.4],[.92,5.18],[-.92,5.18],[-.95,5.4]],w);}
  bar(m.mcRed,-42.2,-38.7,3.2,3.35,-.1,.5);letters(shops,S,"McDonald's",xs(-40.95),xs(-38.6),3.6,4.05,.3,"#f4f2ec",sans,700,{glow:.5,side:"#8d8b86",deep:.05});
  {const f=.62;steps(-41.75,-39.05,4,f,18.75);block(shops,m.floorDark,-41.75,-39.05,0,f,14.8,18.75,"u");
    cheek(m.orange,-41.75,14.8,19.35,.05,3.2,1);cheek(m.brown,-39.05,14.8,19.35,.05,3.2,-1);
    const w=wall([-41.75,14.8],[-39.05,14.8]);w.pane(shops,m.cream,0,2.7,f,3.2);block(shops,m.brown,-41.2,-39.05,f,f+1.05,15.6,16.1);block(shops,M.steel,-41.2,-39.05,f+1.05,f+1.1,15.55,16.15);
    for(let i=0;i<3;i++)poster(shops,w,.35+i*.72,1+i*.72,2.35,3.05,.03,picture(128,128,abstract([["#3a2118","#7a3b22"],["#e7a14a","#c8472f","#f1d9a0"]],21+i)),.8,"menu");
    flat(shops,m.cream,[[-41.75,14.8],[-39.05,14.8],[-39.05,19.35],[-41.75,19.35]],3.2,false);for(const x of [-41,-39.8])for(const z of [16.4,18])block(shops,m.warm,x-.09,x+.09,3.17,3.2,z-.09,z+.09,"t");}
  // the corner strip west of it, and the round lit sign on its arm (a plain disc: no emblem)
  G.SW.bar(shops,M.black,0,G.SW.L,0,7.35,0,.03);G.SW.bar(shops,paint.cosme,.05,G.SW.L,3.05,7.1,.03,.12);G.SW.bar(shops,granite,.05,G.SW.L,.03,3.05,.03,.09);
  letters(shops,G.SW,"@cosme",.35,2.2,3.95,4.45,.12,"#a7c6bf",sans,700,{side:"#275f57",deep:.05});letters(shops,G.SW,"store",.35,1.6,3.4,3.85,.12,"#a7c6bf",sans,700,{side:"#275f57",deep:.05});
  wall([X0,18.12],[X0,19.36]).pane(shops,m.slat,0,1.24,0,7.4);
  {const c=[-42.95,4.75,20.1],n=22,ring=(x)=>Array.from({length:n},(_,i)=>[x,c[1]+.42*Math.sin(i/n*6.283),c[2]+.42*Math.cos(i/n*6.283)]),y=lamp("#f0c832",.55);face(shops,y,ring(c[0]-.1));face(shops,y,ring(c[0]+.1).reverse());rod(shops,M.black,[c[0]-.1,c[1],c[2]],[c[0]+.1,c[1],c[2]],.44,.44,n);rod(shops,M.black,[c[0],c[1],18.2],[c[0],c[1],19.7],.03);}

  // Watsons: black surround, teal border, lit sign, three steps to the open door; a white light box over it
  bar(M.black,-38.2,-29.5,0,.5,-.2,.02);bar(M.black,-38.2,-29.5,3.62,3.85,-.2,.1);bar(M.black,-38.2,-29.5,4.85,7.1,-.3,-.02);bar(M.black,-38.3,-37.85,0,7.1,-.2,.12);bar(M.black,-29.75,-29.3,0,5,-.2,.12);
  bar(m.teal,-37.85,-29.75,3.85,4.85,-.1,.16);letters(shops,S,"watsons",xs(-37.1),xs(-34.7),4.08,4.6,.16,"#ffffff",sans,700,{glow:.6,side:"#0d6a6a",deep:.05});letters(shops,S,"屈臣氏",xs(-34.4),xs(-32.7),4.05,4.62,.16,"#ffffff",hei,600,{glow:.6,side:"#0d6a6a",deep:.05});
  bar(paint.white,-31.95,-31.1,3.95,4.75,.16,.2);for(const [a,b,y0,y1] of [[-31.66,-31.39,4.02,4.68],[-31.86,-31.19,4.22,4.48]])pane(M.shopCross??=std("#c2262b",.5,0,{emissive:"#c2262b",emissiveIntensity:.3}),a,b,y0,y1,.205);
  pane(m.teal,-37.85,-37.55,.5,3.62,.03);pane(m.cool,-37.55,-29.8,3.55,3.62,.03);pane(m.cool,-29.86,-29.8,.5,3.55,.03);
  pane(m.drug,-34.1,-29.86,.5,3.55,-.05);bar(M.black,-34.35,-34.1,.5,3.55,-.1,.05);bar(M.frame,-32.05,-31.98,.5,3.55,-.05,.0,true,false);
  steps(-37.55,-34.35,3,.5,18.9);block(shops,m.floor,-37.55,-34.35,0,.5,17.7,18.9,"u");fill(wall([-37.55,17.7],[-34.35,17.7]),goods.drug,0,3.2,.5,3.1,0);wall([-37.55,17.7],[-34.35,17.7]).pane(shops,m.mcRed,0,3.2,3.1,3.55);for(const [x,s] of [[-37.55,1],[-34.35,-1]])cheek(m.cream,x,17.7,19.35,.5,3.55,s);flat(shops,m.soft,[[-37.55,17.7],[-34.35,17.7],[-34.35,19.3],[-37.55,19.3]],3.55,false);
  bar(M.black,-37.65,-33.95,5.05,7,-.02,.3);poster(shops,S,xs(-37.45),xs(-34.15),5.2,6.85,.31,picture(512,256,abstract([["#e9f6fa","#ffffff","#cfeaf0"],["#7fc6d4","#f3f7f7","#a9dbe0"]],11)),.55,"lightbox");
  // the wide green panel over both chemists (2020-03)
  bar(paint.cosme,-33.6,-19.8,5.12,7.1,.02,.16);letters(shops,S,"@cosme store",xs(-31.6),xs(-22.4),5.75,6.72,.16,"#a7c6bf",sans,700,{side:"#275f57",deep:.05});
  // Mannings: orange band, black shop front with shelves behind glass, a door, an advertising light box
  bar(M.black,-29.3,-19.7,0,.35,-.2,.02);bar(paint.man,-29.15,-19.7,4.05,5.05,-.1,.22);letters(shops,S,"萬寧",xs(-26.7),xs(-25.6),4.3,4.82,.22,"#fff6ea",hei,700,{glow:.6,side:"#7d2f13",deep:.05});letters(shops,S,"mannings",xs(-25.35),xs(-22.1),4.2,4.82,.22,"#fff6ea",sans,600,{glow:.6,side:"#7d2f13",deep:.05});
  bar(M.black,-29.3,-19.7,3.7,4.05,-.2,.08);for(const [a,b] of [[-29.3,-28.95],[-25.6,-25.3],[-24.45,-24.2],[-22.08,-21.98],[-20.8,-19.7]])bar(M.black,a,b,.35,3.7,-.2,.05);
  pane(m.drug,-28.95,-25.6,.35,3.7,-.08);pane(m.bright,-25.3,-24.45,.35,3.7,-.08);fill(S,goods.make,xs(-24.2),xs(-22.08),.35,3.7,-1.1,.7);block(shops,m.floor,-24.2,-22.08,0,.35,18.2,19.35,"ub");for(const [x,s] of [[-24.2,1],[-22.08,-1]])cheek(m.cream,x,18.2,19.35,.35,3.7,s);flat(shops,m.soft,[[-24.2,18.2],[-22.08,18.2],[-22.08,19.35],[-24.2,19.35]],3.7,false);
  pane(M.black,-21.98,-20.8,.35,3.7,-.02);poster(shops,S,xs(-21.92),xs(-20.86),1.2,3.45,.02,picture(256,512,abstract([["#ffffff","#e7edf3"],["#b9cfe6","#f3c7b5","#dfe9ef"]],12)),.55,"lightbox");
  bar(paint.man,-28.95,-27.3,4.62,5.02,.24,.3);

  // ---- ★ the way into the building, two storeys high: black granite, four green steps, a coffered light, the mall's name
  const F=.66,A0=-18.95,A1=-13.95,ZB=9.4;
  for(const [a,b] of [[-20.05,A0],[A1,-12.95]]){bar(granite,a,b,0,7.1,-.6,.55);}
  // framed show cases on both piers, one above the other
  const note=picture(128,160,(c,w,h)=>{c.fillStyle="#d8d6cd";c.fillRect(0,0,w,h);c.fillStyle="#f3f2ec";c.fillRect(w*.2,h*.12,w*.6,h*.66);c.fillStyle="#8b8a84";for(let i=0;i<6;i++)c.fillRect(w*(.3+.03*(i%3)),h*(.22+i*.08),w*(.4-.06*(i%3)),h*.018);});
  const nm=std("#fff",.4,.1,{map:note});
  for(const [a,b,n,lit] of [[-19.95,-19.3,6,5],[-13.62,-12.97,6,1]])for(let i=0;i<n;i++){const y0=.42+i*.78;bar(M.steel,a,b,y0,y0+.74,.55,.66);if(i===n-1-lit)poster(shops,S,xs(a)+.04,xs(b)-.04,y0+.05,y0+.69,.665,picture(128,160,abstract([["#fff7ee","#f4dfd0"],["#e2906a","#ffffff","#b6cadb"]],30+i)),.6,"case");else S.pane(shops,nm,xs(a)+.04,xs(b)-.04,y0+.05,y0+.69,.69,(t,y)=>[(t-xs(a)-.04)/(b-a-.08),(y-y0-.05)/.64]);}
  const riser=std("#fff",.6,0,{map:picture(1024,34,(c,w,h)=>{c.fillStyle="#176350";c.fillRect(0,0,w,h);c.fillStyle="#cfe3dc";c.font=`700 21px ${sans}`;c.textBaseline="middle";for(let i=0;i<6;i++)c.fillText("@cosme store",14+i*172,h*.58);})});
  for(let i=0;i<4;i++){const z=19.72+(3-i)*.31,y=F*(i+1)/4;face(shops,riser,[[A0-.2,y-F/4,z],[A1+.2,y-F/4,z],[A1+.2,y,z],[A0-.2,y,z]],[[0,0],[1,0],[1,1],[0,1]]);
    flat(shops,granite,[[A0-.2,z],[A1+.2,z],[A1+.2,z-.31],[A0-.2,z-.31]],y);for(let j=0;j<24;j++){const x=A0-.2+j*(A1-A0+.4)/24;block(shops,j%2?m.nose:M.black,x,x+(A1-A0+.4)/24,y,y+.006,z-.06,z,"ub");}}
  for(const x of [A0-.2,A1+.2]){const e=x<-16?-1:1;wall(e<0?[x,19.35]:[x,20.96],e<0?[x,20.96]:[x,19.35]).pane(shops,granite,0,1.61,0,.17);}
  flat(shops,m.floor,[[A0+.35,ZB],[A1-.35,ZB],[A1-.35,19.42],[A0+.35,19.42]],F);for(const [a,b] of [[A0,A0+.35],[A1-.35,A1]])flat(shops,m.floorDark,[[a,ZB],[b,ZB],[b,19.42],[a,19.42]],F);
  block(shops,m.floorDark,A0+.5,A1-.5,F,F+.03,17.9,19.3,"u");block(shops,m.red,-18,-14.9,F,F+.03,13.2,17,"u");
  // side walls: the chemist's lit shelves on the left, the money changer on the right
  const ZL=18.2,CL=Y(2.84),LW=wall([A0+.03,19.35],[A0+.03,ZB]),RW=wall([A1-.03,ZB],[A1-.03,19.35]),L=LW.L,back=z=>z-ZB;   // LW runs inwards, RW outwards
  LW.pane(shops,M.black,0,3.65,F,F+.28);fill(LW,goods.drug,.05,3.6,F+.28,Y(2.28),.02,1.3);for(let i=0;i<=4;i++)LW.bar(shops,M.steel,.05+i*.88,.09+i*.88,F+.28,Y(2.28),.02,.06,true,false);
  LW.bar(shops,paint.man,0,3.65,Y(2.28),Y(2.82),0,.12);letters(shops,LW,"萬寧 mannings",.75,2.75,Y(2.41),Y(2.68),.12,"#fff6ea",hei,700,{glow:.7,plain:true});LW.pane(shops,m.cream,0,3.65,Y(2.82),7.1);
  LW.bar(shops,M.dark,3.65,4.05,F,CL,0,.12);LW.pane(shops,m.cream,4.05,L,F,CL);fill(LW,goods.make,4.3,6.6,F+.1,Y(2.5),.01,.7);fill(LW,goods.wear,7.1,L-.3,F+.1,Y(2.5),.01,.6);
  // the money changer: a yellow frame round a lit counter, its round lamps on an arm
  RW.pane(shops,m.cream,0,back(15.9),F,CL);fill(RW,goods.cases,.3,2.9,F+.1,Y(2.5),.01,.7);fill(RW,goods.make,3.4,back(15.7),F+.1,Y(2.5),.01,.7);
  {const a=back(16),b=back(18.9),yel=paint.shopYellow=lamp("#e2ab22",.4);RW.pane(shops,M.black,a,b,F,CL);fill(RW,goods.cases,a+.25,b-.25,F+.95,Y(2.05),.03,.5);RW.bar(shops,yel,a,b,Y(2.12),Y(2.24),0,.14);for(const t of [a,b-.14])RW.bar(shops,yel,t,t+.14,F,Y(2.12),0,.14);RW.bar(shops,yel,a+.14,b-.14,F+.8,F+.92,0,.1);
    letters(shops,RW,"CHANGE",a+.4,b-.7,Y(2.36),Y(2.66),.06,"#f3c53a",sans,700,{glow:.9,plain:true});letters(shops,RW,"$",b-.5,b-.12,Y(2.3),Y(2.8),.08,"#dfe6ff",sans,700,{glow:1,plain:true});
    const x=A1-.55,z=17.7,w=wall([x-.24,z],[x+.24,z]);block(shops,M.black,x-.26,x+.26,Y(1.32),Y(2.12),z-.16,z,"tb");for(const [e,h] of [["¥",Y(1.92)],["$",Y(1.52)]]){for(let i=0;i<14;i++){const u=i*Math.PI/7;w.pane(shops,m.warm,.24+.17*Math.cos(u)-.014,.24+.17*Math.cos(u)+.014,h+.19*Math.sin(u)-.014,h+.19*Math.sin(u)+.014,.006);}letters(shops,w,e,.16,.32,h-.1,h+.1,.006,"#ff8a3c",sans,700,{glow:1,plain:true});}rod(shops,M.black,[x+.26,Y(2.05),z-.08],[A1,Y(2.05),z-.08],.02,.02,6);}
  RW.pane(shops,granite,back(18.9),L,F,CL);RW.pane(shops,m.cream,back(ZL),L,CL,7.1);
  // tall signs on both piers beside the steps: pictures of our own, no names
  for(const [a,b,k,c] of [[-19.2,-18.98,45,[["#8f1f2a","#b8323a","#5e1420"],["#f3e3d2","#d98b6a","#8f1f2a"]]],[-13.92,-13.7,14,[["#ffffff","#eef2f2","#dfe8ea"],["#ffffff","#cfdde2","#f3efe6"]]]]){bar(M.steel,a,b,Y(1.0),Y(3.25),.55,1.05);const w=a<-16?wall([b,20.4],[b,19.9]):wall([a,19.9],[a,20.4]);poster(shops,w,.04,.46,Y(1.05),Y(3.2),.01,picture(128,560,abstract(c,k)),.5,"lightbox");}
  // the lit coffers just inside the sign, the steel lintel with the building's name, the lower ceiling behind it
  const coffer=(x0,x1,z0,z1,y,nx,nz)=>{flat(shops,M.steel,[[x0,z0],[x1,z0],[x1,z1],[x0,z1]],y+.01,false);const a=(x1-x0)/nx,b=(z1-z0)/nz;for(let i=0;i<nx;i++)for(let j=0;j<nz;j++)flat(shops,m.soft,[[x0+a*i+.05,z0+b*j+.05],[x0+a*(i+1)-.05,z0+b*j+.05],[x0+a*(i+1)-.05,z0+b*(j+1)-.05],[x0+a*i+.05,z0+b*(j+1)-.05]],y,false);};
  const CH=Y(5.05);flat(shops,m.cream,[[A0,ZL],[A1,ZL],[A1,20.3],[A0,20.3]],CH,false);coffer(-18.55,-14.35,ZL+.1,20.2,CH-.05,4,4);wall([A0,20.3],[A1,20.3]).pane(shops,M.dark,0,A1-A0,CH-.05,7.1);
  const LIN=wall([A0,ZL],[A1,ZL]);LIN.pane(shops,m.cream,0,LIN.L,CL,7.1);LIN.bar(shops,steel,.02,LIN.L-.02,Y(2.81),Y(3.59),-.3,.12);
  letters(shops,LIN,"STAR HOUSE",.3,3.05,Y(2.99),Y(3.33),.12,"#7a7060",serif,700,{side:"#3b352b",deep:.06});letters(shops,LIN,"星光行",3.42,4.72,Y(2.99),Y(3.36),.12,"#7a7060",song,700,{side:"#3b352b",deep:.06});
  flat(shops,m.cream,[[A0,ZB],[A1,ZB],[A1,ZL],[A0,ZL]],CL,false);coffer(-18.3,-14.6,10.2,17.8,CL-.04,4,7);
  const DW=wall([A0,11.4],[A1,11.4]);DW.pane(shops,m.hallGlass,0,DW.L,F,CL);DW.bar(shops,M.steel,0,DW.L,Y(2.4),Y(2.47),0,.05,false);for(let i=0;i<=4;i++)DW.bar(shops,M.steel,Math.max(0,DW.L*i/4-.03),Math.min(DW.L,DW.L*i/4+.03),F,CL,0,.05,true,false);for(let i=1;i<4;i++)for(const e of [-.12,.12])rod(shops,M.steel,DW.at(DW.L*i/4+e,1.35,.12),DW.at(DW.L*i/4+e,2.15,.12),.02,.02,6);
  for(const e of [-.17,.17])rod(shops,M.steel,[-16.4+e,F,17.3],[-16.4+e,F+.72,17.3],.13,.13,16);
  // the mall's dark sign box hangs across the opening
  block(shops,M.shopSign=std("#2c2b2f",.45,.1),A0+.02,A1-.02,Y(3.29),Y(4.07),19.35,19.75);const ES=wall([A0,19.75],[A1,19.75]);
  letters(shops,ES,"誠品生活",1.05,2.2,Y(3.55),Y(3.83),.01,"#f6e6c6",song,700,{glow:1,plain:true});letters(shops,ES,"the eslite spectrum",2.28,4.45,Y(3.53),Y(3.85),.01,"#f6e6c6",serif,600,{glow:1,plain:true});for(const [x,y] of [[.75,Y(3.67)],[.63,Y(3.56)],[.87,Y(3.56)]])ES.pane(shops,m.hot,x,x+.11,y,y+.11,.012);
  ["#e2382f","#e8913a","#eec93c","#63b04b","#3d8fd0","#6a5bb5","#e2737f"].forEach((c,i)=>ES.pane(shops,lamp(c,.9),3.38+i*.155,3.43+i*.155,Y(3.89),Y(3.94),.012));

  // ---- ★ STARHOUSE PLAZA: the lit sign, steps, black ceiling full of lamps, the stair to the basement (it stops at the pavement)
  const B0=-12.95,B1=-4.05,ZP=12.6,C=3.5;
  bar(granite,B0,B0+.35,0,7.1,-.5,.1);
  const old=paint.old=std("#d3d0c8",.92),ph=[[-12.55,-11.5,5.75,6.95,m.shutter],[-11.1,-8.75,4.95,6.95,m.mezz],[-7.6,-4.5,4.95,6.95,m.mezz]];
  S.punch(shops,old,xs(B0+.35),xs(B1),4.5,7.1,ph.map(([a,b,c,d,g])=>[xs(a),xs(b),c,d,g]),.12,.02);
  block(shops,M.steel,-12.95,-5.02,3.58,4.56,19.75,20.05);block(shops,M.steel,-5,-3.95,3.58,4.56,19.75,20.05);block(shops,M.black,-12.95,-3.95,3.45,3.6,19.2,20);
  const PL=wall([-12.95,20.05],[-3.95,20.05]);PL.pane(shops,lamp("#f3f2ee",.55),.06,7.87,3.64,4.5,.03);
  letters(shops,PL,"STARHOUSE",.3,3.42,3.8,4.36,.034,"#cf2f42","\"Helvetica Neue\",Arial",400,{glow:.35,plain:true});letters(shops,PL,"PLAZA",4.55,5.75,3.8,4.34,.034,"#cf2f42","\"Helvetica Neue\",Arial",400,{glow:.35,plain:true});letters(shops,PL,"星光廣場",5.85,7.75,3.8,4.38,.034,"#cf2f42",hei,400,{glow:.35,plain:true});
  {const mk=picture(256,256,(c,w,h)=>{c.clearRect(0,0,w,h);c.strokeStyle="#cf2f42";c.lineWidth=9;c.lineCap="round";c.beginPath();c.moveTo(38,96);c.bezierCurveTo(110,120,180,96,232,82);c.bezierCurveTo(170,130,120,170,92,216);c.bezierCurveTo(70,248,40,236,52,208);c.stroke();c.beginPath();c.moveTo(132,24);c.bezierCurveTo(116,90,104,140,96,190);c.moveTo(132,24);c.bezierCurveTo(150,90,176,150,214,196);c.moveTo(214,196);c.bezierCurveTo(160,150,100,120,38,96);c.stroke();}),q=new T.Mesh(new T.PlaneGeometry(.8,.8),std("#fff",.5,0,{map:mk,transparent:true,alphaTest:.3,emissive:"#fff",emissiveMap:mk,emissiveIntensity:.35}));q.position.set(...PL.at(3.98,4.07,.036));q.name="star-house_letters";q.userData.sign=true;shops.add(q);}
  PL.pane(shops,lamp("#5569ae",.4),8,8.94,3.64,4.5,.03);letters(shops,PL,"大家樂",8.12,8.82,3.95,4.22,.034,"#ffffff",hei,700,{glow:.6,plain:true});
  // inside
  flat(shops,M.black,[[B0,ZP],[B1,ZP],[B1,19.4],[B0,19.4]],C,false);const disc=(x,z,y,r=.09)=>flat(shops,m.hot,Array.from({length:10},(_,i)=>[x+r*Math.cos(i*.6283),z+r*Math.sin(i*.6283)]),y,false);
  for(let i=0;i<9;i++)for(let j=0;j<6;j++)if(i!==5)disc(B0+.8+i*.95+(j%2)*.3,13.2+j*1.05,C-.012);for(let i=0;i<8;i++)disc(B0+.7+i*1.08,19.68,3.44,.06);
  const BK=wall([B0,ZP],[B1,ZP]),IL=wall([B0+.35,18.86],[B0+.35,ZP]),IR=wall([B1,ZP],[B1,18.86]);
  BK.pane(shops,steel,0,BK.L,0,C);IL.pane(shops,steel,0,IL.L,0,C);IR.pane(shops,gold,0,IR.L,0,C);
  poster(shops,BK,.7,2.95,1.6,2.6,.04,picture(384,170,abstract([["#d2256b","#e5488a"],["#f7b6cf","#b3164f"]],16)),.6,"panel");poster(shops,BK,3.25,5.05,1.6,2.6,.04,picture(384,212,(c,w,h)=>{c.fillStyle="#e7a63f";c.fillRect(0,0,w,h);c.strokeStyle="#f7dca0";c.lineWidth=2.5;for(let x=0;x<w;x+=26)for(let y=0;y<h;y+=26){c.beginPath();c.arc(x+13,y+13,12,0,7);c.stroke();}}),.6,"panel");
  const land=17.1;                                                      // the landing, then the stair well behind its green lit rail
  for(let i=0;i<4;i++){const y=F*(i+1)/4,z=19.55+(3-i)*.32;block(shops,granite,-11.95,-8.75,y-F/4,y,z-.36,z,"ub");}
  flat(shops,m.floorDark,[[B0+.35,land],[-8.75,land],[-8.75,19.25],[B0+.35,19.25]],F);wall([B0+.35,16.98],[-8.3,16.98]).pane(shops,M.black,0,4.3,0,F);
  {const w=wall([B0+.45,14.4],[-8.5,14.4]);w.bar(shops,lamp("#4fae3a",.55),0,w.L,.35,1.15,-.05,.05);letters(shops,w,"Basement 地庫",1.3,3,.58,.9,.06,"#ffffff",hei,600,{glow:.6,plain:true});flat(shops,m.inside,[[B0+.35,ZP],[-8.3,ZP],[-8.3,land],[B0+.35,land]],.03);
    for(const x of [-11.2,-9.4]){rod(shops,M.steel,[x,F,17.3],[x,F+.95,17.3],.03,.03,8);rod(shops,M.steel,[x,F+.95,17.3],[x,.9,15.3],.03,.03,8);rod(shops,M.steel,[x,F+.95,17.3],[x,F+.95,17.75],.03,.03,8);rod(shops,M.steel,[x,0.03,15.3],[x,.9,15.3],.025,.025,8);}
    for(let i=1;i<4;i++)block(shops,granite,-12.4,-8.4,.03,F-i*.165,land-i*.3,land-(i-1)*.3,"ub");}
  // the black plinth with a steel guard on it, the middle pier with its light boxes, a round lit sign left plain
  block(shops,granite,B0+.02,-11.95,0,.98,19.2,20.45);for(const z of [19.3,20.35])for(const x of [B0+.12,-12.05])rod(shops,M.steel,[x,.98,z],[x,1.35,z],.018,.018,6);for(const z of [19.3,20.35])rod(shops,M.steel,[B0+.12,1.35,z],[-12.05,1.35,z],.02,.02,6);
  letters(shops,wall([B0+.02,20.45],[-11.95,20.45]),"SMOKE",.34,.66,.5,.6,.003,"#4b4a4c",sans,600,{plain:true});letters(shops,wall([B0+.02,20.45],[-11.95,20.45]),"VENT",.37,.63,.36,.46,.003,"#4b4a4c",sans,600,{plain:true});
  block(shops,granite,-8.6,-7.75,0,C,18.9,19.75);block(shops,M.steel,-8.95,-8.6,.8,3.2,17.4,18.8);for(const s of [0,1]){const w=s?wall([-8.95,17.45],[-8.95,18.75]):wall([-8.6,18.75],[-8.6,17.45]);poster(shops,w,.06,1.24,.95,3.05,.01,picture(256,448,abstract([["#3f9a3d","#6fbd4c","#2f7a3a"],["#e9f2dc","#9fd07a","#c98b4d"]],17)),.6,"lightbox");}
  {const w=wall([-8.55,19.75],[-7.75,19.75]);w.bar(shops,M.steel,.02,.78,.35,2.55,0,.14);poster(shops,w,.07,.73,.42,2.48,.145,picture(256,700,abstract([["#e98ab6","#f4b6cf","#f8dce6"],["#3f8fd2","#f1c93f","#232323"]],18)),.6,"lightbox");
    const c=[-7.9,3,20.2],n=24,ring=d=>Array.from({length:n},(_,i)=>[c[0]+d,c[1]+.4*Math.sin(i/n*6.283),c[2]+.4*Math.cos(i/n*6.283)]),g=lamp("#1f7a4d",.5);face(shops,g,ring(-.09));face(shops,g,ring(.09).reverse());rod(shops,M.black,[c[0]-.09,c[1],c[2]],[c[0]+.09,c[1],c[2]],.42,.42,n);}
  flat(shops,m.floorDark,[[-8.75,ZP],[-7.75,ZP],[-7.75,19.5],[-8.75,19.5]],.05);
  // right half: the floor meets the pavement; the heads of two escalators that go down
  flat(shops,m.floorDark,[[-7.75,ZP],[B1,ZP],[B1,17],[-7.75,17]],.05);flat(shops,m.steelFloor,[[-7.75,17],[B1,17],[B1,19.5],[-7.75,19.5]],.05);for(const x of [-6.9,-5.75,-4.6]){for(const [z,y0,y1] of [[16.6,.05,1.0]]){block(shops,M.steel,x-.12,x+.12,.05,.35,13,z,"u");block(shops,m.magenta,x-.04,x+.04,.35,.93,13,z-.25);rod(shops,M.black,[x,1,13],[x,1,z-.3],.05,.05,8);for(let i=0;i<8;i++){const p=j=>[x,.7+.3*Math.cos(j*Math.PI/8),z-.3+.32*Math.sin(j*Math.PI/8)];rod(shops,M.black,p(i),p(i+1),.05,.05,8);}}}
  for(const x of [-6.32,-5.17])block(shops,m.shutter,x-.45,x+.45,.05,.075,13,17.2,"u");
  // the bronze wall: three lit posters in one frame, the mall's name rubbed by many shoulders beside it
  IR.bar(shops,M.steel,1.3,4.35,1.35,2.75,.02,.16);[[1.36,2.3,51,[["#2f3d3a","#55665f"],["#e6e1d2","#8fa39a"]]],[2.36,3.28,52,[["#c2264f","#e04a72"],["#ffffff","#f7b6c6"]]],[3.34,4.29,53,[["#eebb35","#e2902e"],["#fff3cf","#3d6a4c","#c8472f"]]]].forEach(([a,b,k,c])=>poster(shops,IR,a,b,1.42,2.68,.165,picture(256,340,abstract(c,k)),.5,"lightbox"));
  letters(shops,IR,"星光廣場",4.75,5.95,1.75,2.05,.012,"#8a3a30",hei,500,{plain:true});letters(shops,IR,"STARHOUSE PLAZA",4.6,6.1,1.48,1.66,.012,"#8a3a30",serif,500,{plain:true});
  letters(shops,BK,"STARHOUSE PLAZA 星光廣場",.7,2.95,2.85,3.05,.012,"#55534f",serif,500,{plain:true});letters(shops,BK,"STARHOUSE PLAZA 星光廣場",5.6,7.9,2.85,3.05,.012,"#55534f",serif,500,{plain:true});
  poster(shops,BK,5.5,8,1.55,2.7,.04,picture(512,236,(c,w,h)=>{c.fillStyle="#c98b45";c.fillRect(0,0,w,h);c.fillStyle="#f0d3a0";for(let x=8;x<w;x+=12)for(let y=8;y<h;y+=12){c.beginPath();c.arc(x,y,2.2,0,7);c.fill();}c.fillStyle="#f2a81d";c.beginPath();c.roundRect(w*.27,h*.24,w*.46,h*.52,h*.26);c.fill();}),.5,"panel");

  // ---- three small shops, the dark passage, the shuttered bay, the hoarding. Their signs cannot be read, so they stay blank
  bar(granite,B1,-3.6,0,7.1,-.5,.12);
  const shopBay=(i,sign,glassM,o={})=>{const [a,b]=bayX(i),c=b+.32;bar(granite,b-.12,c+.12,0,7.1,-.3,.12);S.punch(shops,granite,xs(a),xs(b),3.55,7.1,[[xs(a)+.3,xs(b)-.3,4.95,6.85,m.mezz]],.12,.02);bar(M.black,a,b,0,.12,-.2,.02);
    if(glassM){pane(glassM,a+.15,b-.15,.12,3.45,-.1);bar(M.frame,a+.15,b-.15,2.5,2.57,-.1,-.03,false);for(const t of [.33,.66])bar(M.frame,a+(b-a)*t-.03,a+(b-a)*t+.03,.12,3.45,-.1,-.03,true,false);}bar(sign,a+.05,b-.05,3.6,4.5,.02,o.d??.28);};
  shopBay(9,lamp("#efe9df",.5),m.bright);shopBay(10,lamp("#f09a3e",.45),m.drug);shopBay(11,paint.blue,null,{d:.62});
  {const [a,b]=bayX(11);pane(m.shutter,a+.15,b-.15,.12,3.45,-.06);bar(paint.red,b-1.7,b-.2,2.35,3.55,-.02,.03);for(const [p,q,u,v] of [[-1.07,-.83,2.45,3.45],[-1.45,-.45,2.83,3.07]])pane(paint.white,b+p,b+q,u,v,.035);}
  {const [a,b]=bayX(12);const w=wall([a,16.3],[b,16.3]);bar(granite,b,b+.62,0,7.1,-.3,.12);w.pane(shops,m.inside,0,w.L,0,7);for(const [x,s] of [[a,1],[b,-1]]){const q=wall(s>0?[x,19.35]:[x,16.3],s>0?[x,16.3]:[x,19.35]);q.pane(shops,granite,0,q.L,0,7);}flat(shops,m.inside,[[a,16.3],[b,16.3],[b,19.4],[a,19.4]],7,false);flat(shops,m.floorDark,[[a,16.3],[b,16.3],[b,19.5],[a,19.5]],.03);
    rod(shops,M.pipe,[b-1.1,.03,19.1],[b-1.1,7,19.1],.055,.055,10);w.bar(shops,M.steel,1.6,4,.05,2.6,0,.06);w.pane(shops,M.black,1.7,2.75,.12,2.5,.09);w.pane(shops,M.black,2.85,3.9,.12,2.5,.09);}
  {const [a,b]=bayX(13);bar(granite,b,21.1,0,7.1,-.3,.12);S.punch(shops,granite,xs(a),xs(b),3.4,7.1,[[xs(a)+.3,xs(b)-.3,4.95,6.85,m.mezz]],.12,.02);bar(M.black,a,b,0,.28,-.2,.1);pane(m.shutter,a+.05,b-.05,.28,3.4,-.06);bar(paint.white,a+.6,b-.9,.4,3.1,-.05,.01);}
  for(const i of [14,15]){const [a,b]=bayX(i);S.punch(shops,granite,xs(a)-.32,xs(b),4.6,7.1,[[xs(a)+.3,xs(b)-.3,4.95,6.85,m.mezz]],.12,.02);}
  {const z=20.0,w=wall([21.1,z],[30.36,z]);w.pane(shops,m.hoard,0,w.L,.06,4.85);w.pane(shops,M.dark,0,w.L,0,.06,-.01);wall([21.1,19.35],[21.1,z]).pane(shops,m.hoard,0,.65,0,4.85);wall([30.36,z],[30.36,19.35]).pane(shops,paint.white,0,.65,0,4.85);w.level(shops,M.dark,0,w.L,4.85,-.65,0);
    for(const [a,b,c,d] of [[5.4,5.43,.06,2.45],[6.43,6.46,.06,2.45],[5.4,6.46,2.43,2.46]])w.pane(shops,M.dark,a,b,c,d,.003);block(shops,M.steel,27.3,27.38,1.05,1.2,20,20.05);}

  // ---- the grey stone corner of October 2020: Longines on both streets
  const lon=(w,a,b)=>{w.bar(shops,stone,a,b,3.62,4.82,-.05,.16);};
  const holes=(w,m0,a,b,list)=>w.punch(shops,m0,a,b,0,7.4,list,.22,.03);
  const strips=clad.glass(rooms(std("#4a4640",.15,.1),"shop",{lit:.8,cell:[3,2],lamp:[1,.8,.45],fill:.2}),{sky:"#8d9696",up:"#8d9696",town:"#4a4c4a",mirror:.28,pane:[3,30],at:[0,0],joint:0,line:"#333",tilt:.08,bow:.03});
  holes(S,stone,xs(30.4),xs(39.39),[[xs(31.2),xs(34),4.95,6.9,strips],[xs(34.9),xs(37.95),4.95,6.9,strips],[xs(31.1),xs(34.1),.08,3.35,m.jewel],[xs(34.9),xs(37.95),.35,3.35,m.jewel]]);lon(S,xs(30.4),xs(39.39));
  for(const [a,b] of [[31.2,34],[34.9,37.95]])for(let x=a+.12;x<b;x+=.26)pane(m.inside,x,x+.12,4.95,6.72,-.17);
  bar(paint.shopWood=std("#a5794c",.55),31.1,32,.08,3.35,-.2,-.1);bar(M.frame,32.96,33.04,.08,3.35,-.2,-.1);pane(paint.white,38.3,39.1,.7,3.3,.06);
  letters(shops,S,"LONGINES",xs(33.1),xs(36.1),4.02,4.45,.16,"#eceae4",serif,600,{side:"#55565a",glow:.25,deep:.07});
  holes(G.SE,stone,0,G.SE.L,[]);wall([39.39,19.35],[39.39,18.4]).pane(shops,stone,0,.95,0,7.4);lon(G.SE,0,G.SE.L+.02);G.SE.bar(shops,M.grey,.5,2.3,.55,3.4,.03,.12);poster(shops,G.SE,.56,2.24,.62,3.33,.125,picture(256,410,abstract([["#2d3a4a","#8093a5","#dfe2df"],["#f0ede4","#516a80","#a9b6be"]],41)),.45,"lightbox");
  const E=G.E;                                                         // t = 18.1 − z
  holes(E,stone,-.3,12.3,[[2.5,6,4.95,7,strips],[1.1,5.1,.35,3.3,m.jewel],[6.3,11.4,.35,3.3,m.jewel]]);E.bar(shops,stone,-.3,12.3,3.62,4.75,-.05,.16);for(let t=2.6;t<6;t+=.26)E.pane(shops,m.inside,t,t+.12,4.95,6.8,-.17);E.pane(shops,m.shutter,6,7,4.95,7,.06);
  E.bar(shops,M.black,7.4,11.8,4.95,7.1,.03,.16);poster(shops,E,7.45,11.75,5,7.05,.17,picture(512,244,abstract([["#8fb0c6","#dfe6e6","#24324a"],["#f5f1e6","#3e5a78","#c3a474"]],42)),.5,"lightbox");letters(shops,E,"LONGINES",3.4,6.6,3.98,4.42,.16,"#eceae4",serif,600,{side:"#55565a",glow:.25,deep:.07});
  // dark sign box of the bookshop and the restaurant's dark window above the corner
  EE.bar(shops,M.shopSign,6.45,11,8.15,10.05,0,.35);letters(shops,EE,"誠品生活",7.75,9.9,8.95,9.42,.352,"#e9e6df",song,600,{plain:true});letters(shops,EE,"the eslite spectrum",8,9.65,8.62,8.8,.352,"#e9e6df",serif,500,{plain:true});for(const [x,y] of [[7.28,9.18],[7.14,9.02],[7.42,9.02]])EE.pane(shops,m.cool,x,x+.13,y,y+.13,.353);
  // Lukfook: black, white letters, lit cases
  const K=wall([43.4,5.75],[43.4,-21.2]);                               // t = 5.75 − z
  K.punch(shops,granite,0,10.4,0,6.7,[[.5,3.4,.55,3.1,m.jewel],[3.8,6.4,.08,3.1,m.jewel],[6.8,10,.55,3.1,m.jewel]],.25);K.side(shops,granite,0,0,6.7,-.4,0,-1);K.bar(shops,M.black,.1,10.3,3.3,5.5,0,.3);letters(shops,K,"六福珠寶",.7,3.7,4.35,5.2,.3,"#f7f5ef",hei,600,{glow:.7,deep:.06});letters(shops,K,"LUKFOOK JEWELLERY",.72,3.68,3.98,4.22,.3,"#f7f5ef",sans,600,{glow:.7,plain:true});
  K.bar(shops,m.warm,4.2,10,5.55,5.62,0,.12);
  // ★ the way in from Canton Road: champagne metal overhead, raised name and mark, a lit passage (2021-04)
  const a=10.4,b=19.6,q=wall([43.4,5.75-a],[43.4,5.75-b]),D=6;
  q.pane(shops,bronze,0,.35,0,6.7,.02);q.pane(shops,bronze,8.9,9.2,0,6.7,.02);q.pane(shops,bronze,.35,8.9,4.6,6.7,.02);q.bar(shops,fascia,-.05,10.09,3.05,4.65,.02,1.05);q.bar(shops,bronze,.35,8.9,2.75,3.05,-.3,.2);for(const t of [2.2,5.1])q.bar(shops,m.cool,t,t+.16,3.1,4.6,1.05,1.06,false,false);
  letters(shops,q,"STAR HOUSE",7.1,9.45,3.28,3.68,1.05,"#efece2",sans,700,{side:"#8b8574",deep:.08,slices:6});letters(shops,q,"星光行",8.05,9.45,3.84,4.32,1.05,"#efece2",hei,700,{side:"#8b8574",deep:.08,slices:6});
  {const c=7.55,y=4.08,R=.34,pts=Array.from({length:10},(_,i)=>{const e=Math.PI/2+i*Math.PI/5,r=i%2?R*.42:R;return [c+r*Math.cos(e),y+r*Math.sin(e)];}),mk=std("#efece2",.4,.2);for(let i=0;i<10;i++){const u=pts[i],v=pts[(i+1)%10];face(shops,mk,[q.at(c,y,1.13),q.at(...u,1.13),q.at(...v,1.13)]);face(shops,mk,[q.at(...u,1.05),q.at(...v,1.05),q.at(...v,1.13),q.at(...u,1.13)]);}for(const [y0,y1] of [[y+.2,y+.3],[y-.26,y-.16]])q.bar(shops,mk,c-.42,c+.02,y0,y1,1.05,1.12);}
  {const p=(t,d)=>{const v=q.at(t,0,d);return [v[0],v[2]];},fl=(m0,t0,t1,d0,d1,y,up)=>flat(shops,m0,[p(t0,d0),p(t1,d0),p(t1,d1),p(t0,d1)],y,up);
    fl(m.floor,.35,8.9,-D,.1,.04,true);fl(m.red,3.4,5.8,-D,.1,.07,true);fl(steel,.35,8.9,-D,0,2.95,false);for(let i=0;i<4;i++)for(const t of [1.5,4.2,6.6])fl(m.soft,t,t+1.6,-.9-i*1.35,-.7-i*1.35,2.94,false);
    const far_=wall([q.at(.35,0,-D)[0],q.at(.35,0,-D)[2]],[q.at(8.9,0,-D)[0],q.at(8.9,0,-D)[2]]);far_.pane(shops,m.hallGlass,0,far_.L,.04,2.95);for(let i=0;i<=5;i++)far_.bar(shops,M.steel,Math.max(0,far_.L*i/5-.03),Math.min(far_.L,far_.L*i/5+.03),.04,2.95,0,.05,true,false);
    const n=wall(p(8.9,-D),p(8.9,0)),s=wall(p(.35,0),p(.35,-D));for(const w of [n,s]){w.pane(shops,bronze,0,w.L,0,2.95);fill(w,w===n?goods.wear:goods.cases,.4,w.L-1.5,.35,2.6,.05);for(let i=0;i<=5;i++){const t=.4+(w.L-1.9)*i/5;w.bar(shops,m.cool,t-.02,t+.02,.35,2.6,.05,.08,false,false);}}
    poster(shops,n,n.L-1.3,n.L-.2,.45,2.6,.03,picture(256,500,abstract([["#b0222b","#cf3b3b","#f3f1ec"],["#f0c040","#ffffff","#2f3f86"]],43)),.55,"lightbox");}
  // white marble pier, then the medicine shop: blue fascia on two levels, shelves of goods behind glass
  K.pane(shops,marble,19.6,20.7,0,6.7,.02);const c0=20.7,c1=26.6;
  K.bar(shops,paint.blue,c0,c0+.3,0,2.95,-.3,.1);K.bar(shops,paint.blue,c1-.3,c1,0,2.95,-.3,.1);K.bar(shops,paint.blue,c0-.2,c1+.1,3,4.62,0,.95);K.bar(shops,paint.blue,c0+.1,c1-.1,2.52,3,-.1,.3);K.pane(shops,M.black,c0+.3,c1-.3,0,.18,.02);
  fill(K,goods.drug,c0+2.3,c1-.3,.18,2.52,-.05,1.3);fill(K,goods.make,c0+.3,c0+2.3,.18,2.52,-.9,.6);for(const t of [c0+2.33,c0+3.4,c0+4.5,c1-.33])K.bar(shops,m.cool,t-.025,t+.025,.18,2.52,-.05,-.01,false,false);K.side(shops,m.cream,c0+2.3,0,2.52,-.9,-.05,-1);K.side(shops,m.cream,c0+.33,0,2.52,-.9,.1,1);K.level(shops,m.floor,c0+.3,c0+2.3,.18,-.9,.02);K.level(shops,m.soft,c0+.3,c0+2.3,2.52,-.9,0,false);
  letters(shops,K,"龍華藥妝",c0+2.2,c0+5.4,3.62,4.4,.95,"#f7f7f4",song,700,{side:"#a8a8a4",deep:.07});K.bar(shops,paint.red,c0+2.2,c0+5.4,3.22,3.45,.95,.99);letters(shops,K,"LUNG WAH COSMETIC & MEDICINE SHOP",c0+2.3,c0+5.3,3.27,3.4,.992,"#ffffff",sans,700,{plain:true});
  letters(shops,K,"藥",c0+.85,c0+1.65,3.5,4.2,.95,"#c1272d",hei,700,{side:"#7d161a",deep:.06});{const n=30,R=.62,mk=paint.red;for(let i=0;i<n;i++){const f=e=>[c0+1.25+R*Math.cos(e),3.85+R*Math.sin(e)],h=e=>[c0+1.25+(R-.07)*Math.cos(e),3.85+(R-.07)*Math.sin(e)],u=i/n*6.283,v=(i+1)/n*6.283;face(shops,mk,[K.at(...h(u),1),K.at(...f(u),1),K.at(...f(v),1),K.at(...h(v),1)]);}}
  letters(shops,K,"政府註冊",c0+.4,c0+2.5,2.6,2.92,.302,"#ffffff",hei,700,{plain:true});letters(shops,K,"免稅正貨",c0+3.2,c0+5.3,2.6,2.92,.302,"#ffffff",hei,700,{plain:true});for(const [u,v,y0,y1] of [[2.78,2.92,2.58,2.94],[2.67,3.03,2.69,2.83]])K.pane(shops,paint.red,c0+u,c0+v,y0,y1,.303);
  for(let i=0;i<6;i++)disc(43.95,5.75-c0-.5-i*.95,2.99,.08);
  K.pane(shops,M.wall,26.55,26.95,0,6.75);      // the corner
  K.punch(shops,M.wall,20.7,26.95,4.6,6.7,[],.1);K.bar(shops,M.dark,20.2,26.7,4.75,6.6,.02,.3);poster(shops,K,20.3,26.6,4.82,6.53,.305,picture(700,190,abstract([["#e8c3bd","#f3e2da","#d59c98"],["#ffffff","#c9807f","#f6d9cc"]],44)),.15,"poster");

  // ---- Ocean Terminal side, below its canopy: no close photograph of 2020; grey blocks, a black band, dark windows (2013, 2022)
  const W=G.W,wh=[];for(let i=0;i<6;i++)wh.push([1.2+i*4.6,4.4+i*4.6,.9,3.5,m.mezz]);
  W.punch(shops,stone,0,28,0,4.6,wh,.15);W.bar(shops,M.black,0,28,4.6,7.3,-.1,.04);W.pane(shops,stone,28,31.2,0,8,.02);W.punch(shops,M.black,31.2,W.L,0,7.32,[[36.4,39.9,.6,3.2,m.bright],[32,34.4,.5,2.9,null]],.2,.03);W.pane(shops,paint.cosme,32,34.4,.5,2.9,-.15);W.bar(shops,paint.cosme,31.4,34.9,3.2,4.6,.03,.2);letters(shops,W,"@cosme store",31.8,34.5,3.65,4.1,.2,"#cfe0da",sans,700,{plain:true});for(let y=3.4;y<7.6;y+=.14)W.bar(shops,m.slat,35.4,W.L,y,y+.095,.03,.1,false,false);

  // ---- pipes, hoses, cameras on the plain strips and the podium
  const pipe=(x,z,y0,y1,r=.085,m0=M.pipe,s=2.86)=>{rod(tower,m0,[x,y0,z],[x,y1,z],r,r,12);for(let y=y0+.6;y<y1;y+=s)rod(tower,m0,[x,y-.07,z],[x,y+.07,z],r*1.35,r*1.35,12);};
  pipe(-43.35,18.28,19.9,56.3);pipe(40.15,18.28,19.9,56.3);pipe(-29.0,19.5,8.4,18.8,.06,M.pale,3);pipe(35.0,19.55,8.4,18.7,.08,M.pale,3);pipe(5.28,19.5,8.4,18.8,.05,M.pale,3);
  block(tower,M.pipe,-44.35,-44.05,50.6,51.9,18.2,18.45);rod(tower,M.pipe,[-44.2,51.9,18.32],[-44.2,53,18.22],.025,.025,6);rod(tower,M.pipe,[-44.2,53,18.22],[-43.4,53.1,18.25],.02,.02,6);block(tower,M.pipe,41.9,42.15,8.6,9.6,18.2,18.45);
  for(let i=0;i<acs.length;i+=1){const {w,t,W:aw,H,y,d}=acs[i];w.bar(tower,M.dark,t+.06,t+.12,y,y+.06,d-.28,d-.02,false,false);
    if(i%7===0){const r=.018;rod(tower,M.dark,w.at(t+aw+.03,y+.25,d-.2),w.at(t+aw+.16,y+.2,-.55),r,r,4);rod(tower,M.dark,w.at(t+aw+.16,y+.2,-.55),w.at(t+aw+.16,y+1.75,-.62),r,r,4);}}
  // loose cables where bays 5 and 6, 9 and 10 meet the podium (2020-03)
  for(const [x,y,k] of [[-24.37,19.6,1],[-24.2,18.9,2],[.7,20.1,3],[-13.3,20.4,4]]){let p=[x,y+1.3,19.5];for(let i=1;i<=14;i++){const u=i/14,n=[x+.16*Math.sin(u*5.2+k)*u,y+1.3-u*(2+k*.12),19.56+.14*Math.sin(u*3.1)];rod(tower,M.dark,p,n,.022,.022,5);p=n;}}

  // ---- roof edge: aerials along Canton Road, rails, small lights on the parapet (2020-05, 2020-10)
  const aerial=(x,z,h=1.9)=>{rod(roof,M.lattice,[x-.25,56.4,z],[x-.25,58.2,z],.035,.035,6);block(roof,M.lattice,x-.12,x+.06,57,57+h,z-.15,z+.15);rod(roof,M.lattice,[x-.25,57.4,z],[x,57.4,z],.025,.025,5);};
  for(const z of [2.9,1.6,-9.9,-13.2,-13.9])aerial(43.6,z,z===-9.9?1.5:1.9);
  for(const [x0,z0,x1,z1] of [[41.8,-6.5,41.8,-3.5],[41.8,-3.5,39.4,-3.5]])for(const y of [57.2,58,58.8])rod(roof,M.lattice,[x0,y,z0],[x1,y,z1],.03,.03,5);for(const [x,z] of [[41.8,-6.5],[41.8,-5],[41.8,-3.5],[39.4,-3.5]])rod(roof,M.lattice,[x,56,z],[x,59.6,z],.035,.035,6);block(roof,paint.shopTarp=std("#9fc3d3",.8),40.6,41.6,56.9,58,-6,-4.2);
  const rail=(p,q)=>{const n=Math.max(1,Math.round(Math.hypot(q[0]-p[0],q[1]-p[1])/1.6));for(let i=0;i<=n;i++){const x=p[0]+(q[0]-p[0])*i/n,z=p[1]+(q[1]-p[1])*i/n;rod(roof,M.lattice,[x,56.4,z],[x,57.6,z],.02,.02,5);}for(const y of [57,57.6])rod(roof,M.lattice,[p[0],y,p[1]],[q[0],y,q[1]],.018,.018,5);};
  rail([43,-20.8],[37.6,-20.8]);rail([43,3.4],[43,-20.8]);rail([-43.2,-22.6],[-24.4,-22.6]);rail([-45.4,17.9],[-43,17.9]);
  for(let i=1;i<17;i+=1)if(i%2){const x=(bayX(i)[1]+bayX(i+1)[0])/2;block(roof,M.pipe,x-.13,x+.13,56.95,57.3,19.55,19.85);}
  for(const [x,y,z,h] of [[41,56.5,18.3,1.3],[-44.6,56.5,18.3,1.2]]){rod(roof,M.dark,[x,y,z-.3],[x,y+h,z],.03,.03,6);block(roof,M.dark,x-.22,x+.22,y+h-.15,y+h+.15,z,z+.25);}
};
// Dirt comes last: it reads the ledges off the finished model. The plaster is streaked below every ledge and joint (2013, 2020).
window.StarHouseAge=({root,hk,M,paint})=>{
  const aged=window.HK_PROPS.weather({hk});
  aged(M.wall,"plaster",{runs:.42,foot:0,broad:.1,patch:.03,grain:.25,top:.45});aged(M.pale,"plaster",{runs:.34,foot:0,broad:.08,patch:.02,grain:.2,top:.5});aged(M.blank,"plaster",{runs:.36,foot:0,broad:.13,patch:.08,grain:.2,top:.4});aged(M.peach,"plaster",{runs:.36,foot:0,broad:.12,patch:.06,grain:.2,top:.4});
  aged(M.groove,"plaster",{runs:.3,foot:0,broad:.12,patch:0,grain:.2});aged(M.canopy,"plaster",{runs:.4,foot:0,broad:.12,patch:.03,grain:.2,top:.6});aged(M.soffit,"paint",{runs:.05});
  for(const m of [M.deck,M.deckS])aged(m,"tile",{top:.5});aged(paint.old,"paint",{runs:.35,peel:.05,under:"#a5a199"});
  for(const m of [M.ac,M.pipe,M.grey,M.lattice])aged(m,"paint",{runs:.2,foot:0,broad:0,patch:0,grain:.05});
  for(const m of [M.shopGranite,M.shopMarble,M.shopBronze])aged(m,"shade");aged(M.shopStone,"stone",{runs:.12,foot:.15,broad:.05});
  aged.finish(root);
};
