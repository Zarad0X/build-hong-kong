// The ONE, close to: the two entrances, the passage and the hall behind, the shops along Granville Road one by one, the
// garden on the sixteenth floor, roof plant, lamps and aging. Advertisements are our own; names only where a dated
// photograph shows them. What stands in a shop, and the plan of the hall, are inferred (studio/landmarks/the-one.md).
window.TheOneClose=k=>{
  const {root,T,hk,M,P,std,face,flat,block,beam,wall,run,pic,cloth,over,clad,rooms,range,STEP,S,Xl,Q,Xb,C,CS,CN,KS,N1,BAY,PB,V,D,AD,curve,rim,B,A,corner,mall,lattice,annex,garden,tower,roof,street,inside,ground,G1,shine,lines}=k;
  const rnd=hk.rng("the-one-close"),lit=(c,e=c,i=.6)=>std(c,.7,0,{emissive:e,emissiveIntensity:i}),sans='"Helvetica Neue",Arial,Helvetica,sans-serif',hei='"PingFang TC","Noto Sans TC","Microsoft JhengHei",sans-serif';
  const c={bulb:lit("#fff3dc","#ffe9c4",1.4),white:lit("#e6e1d6","#d8c6a8",.22),ceil:lit("#efe8dc","#e6d3b2",.5),cove:lit("#ffdfae","#ffcf8e",1.0),wood:std("#7b5d41",.7),dark:std("#1b1d1f",.5,.2),board:std("#4a3a2e",.6),frame:std("#2b2e2f",.4,.4),pale:lit("#dccfb9","#bd9c6c",.34),cream:lit("#dcc79f","#d9ad66",.42),
    floor:clad.tile(lit("#6d553c","#8a5a2c",.38),{color:"#6d553c",grout:"#574b3d",size:[900,900],joint:4,bond:0,vary:.06,gloss:.35}),marble:clad.tile(lit("#cfc3ae","#a98a5c",.22),{color:"#cfc8bb",grout:"#a39c8f",size:[1200,600],joint:4,bond:0,vary:.05,gloss:.3}),chequer:over(clad.tile(std("#d8d5cd",.3),{color:"#d8d5cd",grout:"#77736c",size:[600,600],joint:3,bond:0,vary:.03,gloss:.35}),"chequer","outgoingLight*=mix(1.,.10,step(.5,fract((floor(hkPos.x/.6)+floor(hkPos.z/.6))*.5)));"),
    strip:clad.tile(lit("#a68c6a","#b57a3c",.12),{color:"#a68c6a",grout:"#84694c",size:[900,420],joint:6,bond:.5,vary:.2,gloss:.12}),strip2:clad.tile(std("#3b3b3a",.7),{color:"#3b3b3a",grout:"#2a2a29",size:[900,420],joint:6,bond:.5,vary:.12,gloss:.08}),strip3:clad.tile(std("#77756f",.7),{color:"#77756f",grout:"#55534e",size:[900,420],joint:6,bond:.5,vary:.12,gloss:.08}),
    light:clad.tile(std("#d9d3c8",.7),{color:"#d9d3c8",grout:"#8f897e",size:[1500,900],joint:9,bond:0,vary:.05,gloss:.08,uv:true}),
    glass:clad.glass(std("#b9c6c1",.04,.05,{transparent:true,opacity:.08,depthWrite:false,side:T.DoubleSide}),{sky:"#d3dedd",up:"#b9c9ca",town:"#4f5e55",mirror:.26,pane:[90,90],joint:1,line:"#8aa79b",uv:true}),
    edge:std("#a9b8b0",.2,.2),chrome:clad.metal(std("#dfe2e3",.25,.5),{sky:"#f4f7f7",up:"#fbfcfc",town:"#9a9fa1",finish:"polished",matte:.35}),khaki:clad.metal(std("#cdcabd",.4,.4),{sky:"#e2e0d4",up:"#efeee6",town:"#aaa798",matte:.5}),rail:clad.metal(std("#a8a7a2",.35,.5),{sky:"#cfcdc6",up:"#e6e4de",town:"#75726b",matte:.4}),lid:lit("#a19b93","#cdc4b8",.38),soft:lit("#a3b0b8","#9fb3c0",.36),pass:lit("#a59b8c","#c9ac82",.30),navy:lit("#2a3140","#1c2536",.25),leaf:std("#2f4022",.95),plum:std("#6b3338",.8,0,{side:T.DoubleSide}),plum2:std("#4a2629",.8,0,{side:T.DoubleSide}),gold:clad.metal(lit("#8f6529","#7a4d14",.35),{sky:"#9a6e2c",up:"#c1924a",town:"#5b3b16",finish:"polished",matte:.22,panel:[1.3,2.2],joint:12,line:"#4a3214"}),bronze:clad.metal(lit("#6d5038","#5a3a1e",.25),{sky:"#8d6a4a",up:"#a07c58",town:"#3f2c1e",finish:"polished",matte:.35}),plank:clad.tile(lit("#5b4432","#5a3a20",.16),{color:"#5b4432",second:"#38271c",share:.45,grout:"#1f1610",size:[1100,95],joint:4,bond:.4,vary:.22,gloss:.15}),track:std("#e9e9e6",.5),awning:over(lit("#ded9cf","#b9a88a",.2),"awning","outgoingLight*=mix(1.,.05,step(.5,fract(vUv.x/.36)));"),red:lit("#7d1a20","#7a1218",.25),bamboo:over(lit("#a97c55","#8d5c34",.18),"strips","float s=fract(vUv.x/.09),w=fwidth(vUv.x/.09);outgoingLight*=mix(.72+.42*smoothstep(.0,.35,s)*(1.-smoothstep(.7,1.,s)),1.,smoothstep(.3,.9,w));"),blind:clad.metal(std("#eceeed",.8),{sky:"#f0f2f2",town:"#dfe2e2",panel:[1.33,9],joint:30,line:"#a3a6a6",matte:1,uv:true}),
    water:clad.glass(std("#1c2a2b",.08,.2),{sky:"#8fa3a8",up:"#6f8790",town:"#2a3434",mirror:.6,tilt:.3,bow:.4}),granite:clad.tile(std("#1f2123",.5),{color:"#1f2123",grout:"#0f1011",size:[900,850],joint:5,bond:0,vary:.08,gloss:.25}),pebble:std("#3a3937",.9),timber:clad.tile(std("#54493f",.85),{color:"#54493f",second:"#473d36",share:.4,grout:"#241f1b",size:[2400,140],joint:7,bond:.4,vary:.14,gloss:.02}),brown:clad.tile(std("#8a7a6a",.8),{color:"#8a7a6a",grout:"#5a4f45",size:[600,300],joint:6,bond:.5,vary:.1}),soil:std("#4a4036",1),fan:std("#5d6163",.7,.3)};
  for(const m of [c.bamboo,c.awning])m.defines={...m.defines,USE_UV:""};
  // a soffit washed by a hidden lamp: brightest at the slot, paler away from it (v from 0 at the slot to 1)
  {const map=hk.canvas(8,128,(x,w,h)=>{const g=x.createLinearGradient(0,h,0,0);g.addColorStop(0,"#fff1d8");g.addColorStop(.14,"#ffd6a4");g.addColorStop(.45,"#e0c6a4");g.addColorStop(1,"#c6beb2");x.fillStyle=g;x.fillRect(0,0,w,h);});c.wash=std("#6e6152",.8,0,{side:T.DoubleSide,map,emissive:"#ffffff",emissiveMap:map,emissiveIntensity:.95});}
  // lettering on a wall: one line, squeezed to its measured length
  const word=(g,w,u0,u1,y0,y1,d,text,color,{font=sans,weight=500,glow=.35,space=0}={})=>{const H=88,W=Math.min(1024,Math.round(H*(u1-u0)/(y1-y0)));return pic(g,w,u0,u1,y0,y1,d,W,H,(x,W_,H_)=>{x.font=`${weight} ${H_*.86}px ${font}`;x.textBaseline="middle";x.textAlign="center";x.fillStyle=color;if(space)x.letterSpacing=space*H_+"px";x.translate(W_/2,H_*.54);x.scale(Math.min(1.6,W_*.97/x.measureText(text).width),1);x.fillText(text,0,0);},{transparent:true,depthWrite:false,alphaTest:.05,emissive:"#ffffff",emissiveIntensity:glow});};
  // lit shop signs without a word on them: an emblem of our own between rules on a glowing ground, eight kinds on one sheet
  {const map=hk.canvas(480,640,(x,W,H)=>{const h=H/8;[["#141517","#f3efe4"],["#5c1019","#f7dcc0"],["#16233d","#dfe9f5"],["#efe6d4","#5b3b22"],["#20160f","#e9b765"],["#0f3a36","#e6f1e4"],["#e9ecec","#2b3b4a"],["#2b1a2e","#f0cfe0"]].forEach(([bg,ink],i)=>{const y=i*h,m=y+h/2,g=x.createRadialGradient(W/2,m,8,W/2,m,W*.55);x.fillStyle=bg;x.fillRect(0,y,W,h);g.addColorStop(0,ink+"55");g.addColorStop(1,ink+"00");x.fillStyle=g;x.fillRect(0,y,W,h);x.strokeStyle=x.fillStyle=ink;x.lineWidth=3;x.strokeRect(9,y+8,W-18,h-16);
      for(const s of [-1,1]){x.fillRect(W/2+s*(56+58)-58,m-1.5,116,3);for(let k=0;k<4;k++){x.beginPath();x.arc(W/2+s*(188+k*9),m,3.2-.5*k,0,7);x.fill();}}
      x.lineWidth=5;x.beginPath();const R=h*.28;if(i%4===0){x.arc(W/2-R*.5,m,R*.8,0,7);x.moveTo(W/2+R*1.3,m);x.arc(W/2+R*.5,m,R*.8,0,7);}else if(i%4===1){x.moveTo(W/2,m-R);x.lineTo(W/2+R*1.3,m);x.lineTo(W/2,m+R);x.lineTo(W/2-R*1.3,m);x.closePath();}else if(i%4===2){for(let k=0;k<6;k++){const a=k*Math.PI/3;x.moveTo(W/2,m);x.quadraticCurveTo(W/2+Math.cos(a+.5)*R*.8,m+Math.sin(a+.5)*R*.8,W/2+Math.cos(a)*R*1.1,m+Math.sin(a)*R*1.1);}}else for(const k of [-1,0,1]){x.moveTo(W/2+k*R*.9,m-R);x.lineTo(W/2+k*R*.9,m+R);}x.stroke();});});
    c.sign=std("#5a5a5a",.5,0,{map,emissive:"#ffffff",emissiveMap:map,emissiveIntensity:.95});}
  let kindOf=0;const sign=(g,w,u0,u1,y0,y1,d,i=kindOf++)=>{const v=1-(i%8)/8;w.bar(g,c.dark,u0-.03,u1+.03,y0-.03,y1+.03,0,d-.02);face(g,c.sign,[w.at(u0,y0,d),w.at(u1,y0,d),w.at(u1,y1,d),w.at(u0,y1,d)],[[0,v-.125],[1,v-.125],[1,v],[0,v]]);};
  const lamp=(g,a,y,t,r=.09)=>flat(g,c.bulb,range(8,i=>[a+r*Math.cos(i*Math.PI/4),t+r*Math.sin(i*Math.PI/4)]),y,false);
  // stainless fittings on the joints of the shop glass: four short arms, a round head on each
  const spider=(g,w,u,y,d)=>{for(const s of [-1,1]){beam(g,c.chrome,w.at(u-.075,y+s*.05,d+.035),w.at(u+.075,y-s*.05,d+.035),.016);for(const t of [-1,1])face(g,c.chrome,range(6,i=>w.at(u+t*.075+.026*Math.cos(i*1.0472),y+s*.05+.026*Math.sin(i*1.0472),d+.05)));}};

  // ---- a shop to look into: floor, back wall with shelves and goods, side walls, ceiling with lamps, a table.
  const GOODS=[["#e8e2d6","#cbbfae","#8f8272","#b7a68e"],["#2e2d2e","#6b6764","#d8d2c8","#8d3a34"],["#efe9e0","#c9a9a0","#8c5d5a","#54646c"],["#31465c","#c3cdd2","#e7e3da","#7b8a72"],["#c7b083","#ede5d2","#5a4a3a","#9c8a6a"]].map(s=>s.map(x=>std(x,.85)));
  function shop(w,u0,u1,{y=0,top=3.5,deep=4,wallM=c.pale,kind=0,front=0,ceil=c.ceil,back=wallM,sides=wallM}={}){
    const g=inside,at=(u,v,d)=>w.at(u,v,front-d),tones=GOODS[kind%GOODS.length],q=(m,...p)=>face(g,m,p),mid=(u0+u1)/2;
    q(c.marble,at(u0,y+.05,0),at(u1,y+.05,0),at(u1,y+.05,deep),at(u0,y+.05,deep));q(ceil,at(u0,y+top,deep),at(u1,y+top,deep),at(u1,y+top,0),at(u0,y+top,0));
    q(back,at(u0,y,deep),at(u1,y,deep),at(u1,y+top,deep),at(u0,y+top,deep));q(sides,at(u0,y,0),at(u0,y,deep),at(u0,y+top,deep),at(u0,y+top,0));q(sides,at(u1,y,deep),at(u1,y,0),at(u1,y+top,0),at(u1,y+top,deep));
    // the lengths and heights differ from shelf to shelf and from shop to shop
    const bay=1.5+.5*rnd(),n=Math.max(1,Math.round((u1-u0-.5)/bay));
    for(let b=0;b<n;b++){const a=u0+.25+(u1-u0-.5)*b/n,e=u0+.25+(u1-u0-.5)*(b+1)/n-.08,rail=kind<3&&(b+kind)%2===0;
      if(rail){w.bar(g,c.chrome,a,e,y+1.62,y+1.65,front-deep+.35,front-deep+.38);for(let u=a+.05;u<e-.06;u+=.055+.05*rnd())w.bar(g,tones[Math.floor(rnd()*4)],u,u+.045,y+1.6-(.6+.45*rnd()),y+1.61,front-deep+.12,front-deep+.58,true,false);w.bar(g,c.wood,a,e,y+2.05,y+2.09,front-deep,front-deep+.4);for(let u=a+.1;u<e-.4;u+=.42+.2*rnd())w.bar(g,tones[Math.floor(rnd()*4)],u,u+.3,y+2.09,y+2.22+.14*rnd(),front-deep+.04,front-deep+.34);}
      else for(let v=.42;v<2.3;v+=.42+.12*rnd()){w.bar(g,c.wood,a,e,y+v,y+v+.03,front-deep,front-deep+.36);for(let u=a+.05;u<e-.2;){const l=.10+.26*rnd(),h=.10+.24*rnd();if(rnd()<.85&&u+l<e)w.bar(g,tones[Math.floor(rnd()*4)],u,u+l,y+v+.03,y+v+.03+h,front-deep+.05,front-deep+.2+.12*rnd());u+=l+.03+.09*rnd();}}
      w.bar(g,c.cove,a,e,y+2.42,y+2.46,front-deep,front-deep+.12,false);}
    if(u1-u0>2.6){w.bar(g,c.wood,mid-.7,mid+.7,y+.68,y+.74,front-deep*.62,front-deep*.36);for(const u of [mid-.6,mid+.52])w.bar(g,c.frame,u,u+.08,y,y+.68,front-deep*.58,front-deep*.4,true,false);for(let i=0;i<4;i++)w.bar(g,tones[i%4],mid-.6+i*.31,mid-.36+i*.31,y+.74,y+.80+.12*rnd(),front-deep*.57,front-deep*.42);}
    for(let u=u0+.7;u<u1-.3;u+=1.35)for(let d=.7;d<deep-.4;d+=1.5){const p=at(u,y+top-.01,d);lamp(g,49-p[2],p[1],13-p[0],.07);}
  }
  // two or three clothed figures in a window
  const figure=(w,u,y,d,tone)=>{const g=inside,b=(m,x0,x1,y0,y1,z)=>w.bar(g,m,u+x0,u+x1,y+y0,y+y1,d-z,d+z);b(tone[0],-.10,-.02,0,.82,.06);b(tone[0],.02,.10,0,.82,.06);b(tone[1],-.19,.19,.80,1.42,.10);b(tone[1],-.27,-.20,.85,1.38,.05);b(tone[1],.20,.27,.85,1.38,.05);b(c.pale,-.04,.04,1.42,1.5,.04);b(c.pale,-.09,.09,1.5,1.74,.09);};
  // glass on stout fins with fittings, clear enough to see the room behind
  const screen=(g,w,a,b,y0,y1,step=1.62,d=0)=>{w.pane(g,c.glass,a,b,y0,y1,d,(t,y)=>[t-a,y]);w.bar(g,c.frame,a,b,y0,y0+.07,d-.06,d+.05,false);const n=Math.max(1,Math.round((b-a)/step));for(let i=0;i<=n;i++){const u=a+(b-a)*i/n;w.bar(g,c.edge,Math.max(a,u-.006),Math.min(b,u+.006),y0,y1,d-.012,d+.006,true,false);if(i&&i<n)for(const y of [y0+.45,(y0+y1)/2,y1-.35])spider(g,w,u,y,d);}};

  // ==== Nathan Road (2021-09): the shop under the box, glass boxes on both sides of the entrance, the pale stone foot.
  const L0=wall([-4.35,7.7],[-5.85,.3]);
  L0.bar(corner,c.wood,0,L0.L,3.55,4.4,-.5,-.02);for(let u=.06;u<L0.L;u+=.11)L0.bar(corner,c.dark,u,u+.035,3.58,4.38,-.02,-.012,false,false);L0.bar(corner,c.cove,0,L0.L,3.5,3.55,-.4,-.05,false);
  word(corner,L0,3.75,5.75,3.78,4.2,.02,"LACOSTE","#f5f5f0",{weight:600,glow:.7});
  screen(corner,L0,0,1.55,0,3.5);screen(corner,L0,4.15,L0.L,0,3.5);L0.pane(corner,c.white,.15,1.5,2.35,3.4,-.12);L0.pane(corner,c.white,4.3,L0.L-.15,2.35,3.4,-.12);
  L0.bar(corner,c.dark,1.6,1.8,0,3.5,-.4,.03);L0.bar(corner,c.dark,3.95,4.1,0,3.5,-.4,.03);L0.bar(corner,c.dark,1.6,4.1,2.75,3.5,-.4,.03);L0.bar(corner,c.chrome,2.0,2.05,.9,1.7,-.3,-.24);
  figure(L0,5,.12,-.7,GOODS[3]);figure(L0,5.8,.12,-.8,GOODS[1]);figure(L0,6.6,.12,-.7,GOODS[2]);L0.bar(corner,c.pale,4.4,L0.L-.2,0,.12,-1.25,-.2);
  shop(L0,.1,L0.L-.1,{deep:7.6,top:3.5,kind:3,front:-1.35});
  // Glass boxes on both sides of the way in: whole sheets on fittings, folded back at the top, a hair of steel at the joints. One
  // bent frame of thin pale metal stands inside the end towards the road, nothing else (2017-03, 2021-06, 2021-09).
  const box=(g,w,step,s,road,y0=3.72,y1=4.42)=>{w.pane(g,c.glass,0,w.L,.06,y0,0);face(g,c.glass,[w.at(0,y0),w.at(w.L,y0),w.at(w.L,y1,-s),w.at(0,y1,-s)]);w.bar(g,c.chrome,0,w.L,0,.06,-.03,.03,false);
    const n=Math.round(w.L/step);for(let i=0;i<=n;i++){const u=Math.min(w.L-.006,Math.max(.006,i*w.L/n));w.bar(g,c.edge,u-.006,u+.006,.06,y0,-.012,.004,true,false);beam(g,c.edge,w.at(u,y0),w.at(u,y1,-s),.014);if(i&&i<n)for(const y of [.6,2.1,3.3])spider(g,w,u,y,0);}
    beam(g,c.edge,w.at(0,y0),w.at(w.L,y0),.012);
    const u=road?w.L-.16:.16;w.bar(g,c.khaki,u-.045,u+.045,0,y0-.08,-.10,-.06,true,false);face(g,c.khaki,[[-.045,y0-.1,-.06],[.045,y0-.1,-.06],[.045,y1-.05,-s],[-.045,y1-.05,-s]].map(([q,y,d])=>w.at(u+q,y,d)));face(g,c.khaki,[[.045,y0-.14,-.1],[-.045,y0-.14,-.1],[-.045,y1-.09,-s],[.045,y1-.09,-s]].map(([q,y,d])=>w.at(u+q,y,d)));};
  const Ls=wall([-5.85,.3],[0,.25]),Lp=wall([5,8.35],[-4.6,8.35]);screen(corner,Ls,0,Ls.L,0,4.3);
  box(corner,Lp,1.9,.45,true);{const g=wall([-4.6,8.35],[-4.45,7.7]);face(corner,c.glass,[g.at(0,0),g.at(g.L,0),g.at(g.L,4.42),g.at(.45,4.42),g.at(0,3.72)]);}
  word(corner,Lp,6.2,8.6,2.95,3.45,.03,"LACOSTE","#f4f6f4",{weight:600,glow:.4});for(let i=0;i<4;i++)figure(Lp,1.4+i*1.9,.1,-.7,GOODS[(i*2+1)%5]);
  // The other side: in 2021-06 a watchmaker in pale stone, by 2021-09 a shop of bags in clear glass, black above with white
  // lamps on a track. Ours is the later one; its name is not legible, so there is none.
  const Of=wall([-4.35,16.45],[-4.35,13.75]),Op=wall([-4.35,13.75],[5,13.75]);box(corner,Op,1.9,.5,false);
  face(corner,c.glass,[Of.at(0,0),Of.at(Of.L,0),Of.at(Of.L,3.72),Of.at(Of.L-.5,4.42),Of.at(0,4.42)]);Of.bar(corner,c.chrome,0,Of.L,0,.06,-.03,.03,false);flat(corner,c.glass,[[-4.35,14.25],[-3.1,14.25],[-2.8,16.45],[-4.35,16.45]],4.42);
  for(const u of [0,1.35])Of.bar(corner,c.edge,u,u+.012,.06,4.42,-.012,.004,true,false);for(const y of [.6,2.1,3.5])spider(corner,Of,1.356,y,0);
  const bag=(w,u,y,d,m,q=1)=>{w.bar(inside,m,u-.17*q,u+.17*q,y,y+.24*q,d-.07*q,d+.07*q,true,true);for(const t of [-1,1])beam(inside,m,w.at(u+t*.09*q,y+.23*q,d),w.at(u+t*.06*q,y+.40*q,d),.018);beam(inside,m,w.at(u-.06*q,y+.40*q,d),w.at(u+.06*q,y+.40*q,d),.018);};
  const bags=(w,u0,u1,deep,front)=>{shop(w,u0,u1,{deep,top:4.05,kind:4,front,ceil:c.dark,back:c.white,sides:c.white});for(let d=.9;d<deep;d+=1.5){w.bar(inside,c.track,u0+.2,u1-.2,3.86,3.9,front-d-.02,front-d+.02,true,true);for(let u=u0+.5;u<u1-.3;u+=.8){w.bar(inside,c.track,u,u+.09,3.62,3.84,front-d-.05,front-d+.05);w.bar(inside,c.bulb,u+.01,u+.08,3.6,3.62,front-d-.04,front-d+.04,false);}}
    for(let u=u0+.9,i=0;u<u1-.5;u+=1.55,i++){w.bar(inside,c.white,u-.28,u+.28,.05,1.0,front-1.35,front-.75);bag(w,u,1.0,front-1.05,[GOODS[3][0],GOODS[1][3],GOODS[4][0],GOODS[2][2]][i%4],1.25);}};
  bags(Op,.15,Op.L-.1,2.55,-.08);
  // the pier of pale slabs, then lit windows as far as the boundary (2020-12)
  N1.bar(corner,c.light,8.05,N1.L,0,4.12,-.4,.10);N1.bar(corner,c.light,0,.45,0,4.12,-.4,.10);N1.bar(corner,M.steel,0,N1.L,4.12,4.2,.02,.16);N1.bar(corner,c.khaki,.45,8.05,3.85,4.12,-.2,.1);
  screen(corner,N1,.45,8.05,.0,3.85,1.9,.06);for(const u of [2.35,4.25,6.15])N1.bar(corner,c.khaki,u-.025,u+.025,0,3.85,-.12,-.06,true,false);bags(N1,.5,8.0,3.6,-.1);
  // the porch: lamps in the ceiling, shop window, glass rail and the address over the way in
  for(const a of [.7,2.3,3.9])for(const t of [8.6,10.2,11.9,13.6])lamp(corner,a,9.03,t,.12);
  for(let i=0;i<=4;i++)PB.bar(corner,M.mull,Math.min(PB.L-.05,i*PB.L/4),Math.min(PB.L,i*PB.L/4+.05),4.15,9.05,0,.1,true,false);for(const y of [5.4,6.9])PB.bar(corner,M.mull,0,PB.L,y,y+.05,0,.07,false);
  PB.pane(corner,c.dark,0,PB.L,5.4,9.05,.01);pic(corner,PB,.2,6.1,5.5,8.05,.03,512,221,(x,w,h)=>{k.cloth(x,0,0,w*.62,h,0,["#17161c","#6b4a2c"]);k.cloth(x,w*.62,0,w*.38,h,5,["#8c6a5a","#d9b7a0"]);},{emissive:"#ffffff",emissiveIntensity:.3});PB.pane(corner,c.cream,1.2,5.2,8.1,9.0,.03);
  word(corner,PB,1.9,4.5,8.45,8.72,.05,"BEAUTY BAZAAR","#4b4238",{weight:400,glow:.1,space:.18});
  // the address on the pale beam, legible in 2017-03 and 2021-06: three characters, two small words under them, the number
  word(corner,PB,3.55,3.98,3.90,4.03,.08,"彌敦道","#3a3a38",{font:hei,weight:500,glow:.05});word(corner,PB,3.55,3.98,3.83,3.885,.08,"Nathan Road","#3a3a38",{weight:500,glow:.05});word(corner,PB,4.02,4.34,3.83,4.04,.08,"100","#3a3a38",{weight:500,glow:.05});
  pic(corner,KS,.35,KS.L-.3,4.75,8.9,.08,320,475,(x,w,h)=>k.cloth(x,0,0,w,h,1,["#12525c","#1d6f74"]),{emissive:"#ffffff",emissiveIntensity:.15});
  // The middle storey of the box is a room to look into: grey ceiling, one round slab hung close under it with a dark blue rim
  // that carries the name, a dark drum below its middle; pale returns at both ends, dark blue panels behind (2021-09).
  {const at=(u,y,d)=>C.at(u*(1-.026*d),y,-d),q=(m,...p)=>face(corner,m,p),z=4.1,[a,b]=[.05,C.L-.05],plan=(u,d)=>{const p=at(u,0,d);return [49-p[2],13-p[0]];},ring=(r,d0,n=36,k0=0,k1=2*Math.PI)=>range(n+1,i=>{const h=k0+(k1-k0)*i/n;return plan(C.L/2+r*Math.cos(h),d0+r*.8*Math.sin(h));});
    q(c.marble,at(a,5.98,0),at(b,5.98,0),at(b,5.98,z),at(a,5.98,z));q(c.grey=lit("#85888a","#7c8288",.28),at(a,9.74,z),at(b,9.74,z),at(b,9.74,0),at(a,9.74,0));q(c.dark,at(a,5.98,z),at(b,5.98,z),at(b,9.74,z),at(a,9.74,z));
    for(const [u,m] of [[a,1],[b,-1]])for(const [d0,d1,t] of [[0,.5,c.white],[.5,1.7,c.navy],[1.7,2.3,c.grey],[2.3,z,c.navy]]){const f=[at(u,5.98,d0),at(u,5.98,d1),at(u,9.74,d1),at(u,9.74,d0)];q(t,...(m>0?f:f.reverse()));}
    q(c.white,at(a,9.5,.45),at(b,9.5,.45),at(b,9.74,.45),at(a,9.74,.45));q(c.white,at(a,9.5,.9),at(b,9.5,.9),at(b,9.5,.45),at(a,9.5,.45));
    const o=ring(2.15,2.25);flat(corner,c.grey,o.slice(1),9.12,false);run(o,w=>w.pane(corner,c.navy,0,w.L,9.12,9.5));run(ring(2.16,2.25),w=>w.pane(corner,c.white,0,w.L,9.12,9.15,.004));
    const e=ring(.95,2.7,24);run(e,w=>{w.pane(corner,c.dark,0,w.L,8.62,9.12);w.pane(corner,c.bulb,w.L*.2,w.L*.75,8.86,8.89,.006);});flat(corner,c.dark,e.slice(1),8.62,false);
    let i=0;run(ring(2.15,2.25,13,Math.PI*1.29,Math.PI*1.71),w=>{const l="BEAUTY BAZAAR"[i++];if(l!==" ")word(corner,w,w.L/2-.09,w.L/2+.09,9.2,9.42,.02,l,"#cfd6e2",{weight:500,glow:.5});});
    for(const [u,d] of [[.8,1.1],[2.2,.7],[3.4,.62],[4.7,.62],[5.9,.7],[7.3,1.1],[1,3.2],[7.1,3.2]]){const p=at(u,9.49,d);lamp(corner,49-p[2],d>.9?9.73:9.49,13-p[0],.06);}for(const [u,d] of [[2.6,1.7],[5.5,1.7],[4,1.0]]){const p=plan(u,d);lamp(corner,p[0],9.11,p[1],.06);}
    for(let v=6.2;v<8.4;v+=.55){C.bar(corner,c.board,.5,b-1.3,v,v+.04,-z,-z+.35);for(let u=.7;u<b-1.5;u+=.26)if(rnd()<.8)C.bar(corner,GOODS[1][Math.floor(rnd()*4)],u,u+.12,v+.04,v+.2+.18*rnd(),-z+.05,-z+.25);}}
  C.pane(corner,c.glass,0,C.L,5.95,9.75);pic(corner,C,1.5,6.9,6.0,7.45,-.35,768,206,(x,w,h)=>{k.cloth(x,0,0,w,h,5,["#dcbfa4","#b98f70"]);k.cloth(x,w*.18,0,w*.34,h,0,["#cfa98b","#e6cdb6"]);},{emissive:"#ffffff",emissiveIntensity:.35});
  C.pane(corner,c.blind,.1,C.L-.1,14.65,17.05,.05);C.pane(corner,c.blind,.1,2.6,12.9,14.6,.05);C.pane(corner,c.blind,6.6,C.L-.1,12.9,14.6,.05);BAY.pane(corner,c.blind,.1,1.55,12.2,17.1,.05);BAY.pane(corner,c.blind,1.65,3.1,12.2,17.1,.05);BAY.pane(corner,M.spandrel,0,BAY.L,11.3,12.15,.04);BAY.pane(corner,M.spandrel,0,BAY.L,17.15,17.75,.04);BAY.bar(corner,M.mull,0,BAY.L,14.6,14.66,0,.07,false);


  // ==== the passage: strips of light and dark stone, lit shops on both sides, a dark ceiling with lamps.
  const p0=-4.4,p1=24,t0=8.35,t1=13.75;let a=p0;for(let i=0;a<p1;i++){const l=i%2?(i%4===1?.13+.08*rnd():.24+.12*rnd()):.5+.4*rnd(),e=Math.min(p1,a+l);flat(inside,i%2?(i%4===1?c.strip2:c.strip3):c.strip,[[a,t0],[e,t0],[e,t1],[a,t1]],.06);a=e;}
  // its ceiling: pale gold, dark beams, two blue lines of light on the slant, rows of lamps (2017-03, 2021-06)
  flat(inside,c.pass,[[5,t0],[p1,t0],[p1,t1],[5,t1]],3.72,false);for(let x=5;x<p1;x+=3.8){block(inside,c.plank,x,x+.45,t0,t1,3.45,3.72,false,true);for(const t of [9,10.4,11.7,13.1])for(const q of [1.2,2.7])lamp(inside,x+q,3.71,t,.09);flat(inside,c.blue=c.blue??lit("#5a78e8","#3f5cff",1.1),[[x+.9,9.6],[x+1.0,9.5],[x+3.3,12.4],[x+3.2,12.5]],3.7,false);}
  const PL=wall([5,13.75],[p1,13.75]),PR=wall([p1,8.35],[5,8.35]);
  for(const [w,kinds] of [[PL,[4,2,0,3]],[PR,[1,3,4,2]]])kinds.forEach((kind,i)=>{const n=w.L/4,u=i*n,m=[c.gold,c.white,c.red,c.cream][(i+kind)%4];screen(inside,w,u+.25,u+n-.25,0,3.0,2.2);w.bar(inside,m,u,u+.25,0,3.75,-.3,.02);w.bar(inside,m,u+n-.25,u+n,0,3.75,-.3,.02);w.bar(inside,i%2?c.board:c.dark,u+.25,u+n-.25,3.0,3.75,-.3,.02);sign(inside,w,u+n*.24,u+n*.76,3.1,3.55,.07);pic(inside,w,u+n-1.5,u+n-.45,.5,2.7,-.16,128,268,(x,W,H)=>k.cloth(x,0,0,W,H),{emissive:"#ffffff",emissiveIntensity:.5});shop(w,u+.25,u+n-.25,{deep:4,top:3.0,kind,front:-.3});});

  // ==== the hall behind, as one photograph of 2020-01 shows it: one gallery round it and a high white ceiling with the name
  // of the shop above in raised letters; hidden lamps wash the white edges warm; bronze and gold sheets, dark planks over
  // the shops, moving stairs up the middle. Its plan is inferred.
  // Sight lines through that photograph from a point 25 m in give the two edges, the lettering and the case of gold.
  const H0=24,H1=51,W0=7.2,W1=20.5,LV=[0,5.2],HT=10.3,EN=17.4,ES=9.4;
  flat(inside,c.floor,[[H0,W0],[H1,W0],[H1,W1],[H0,W1]],.06);flat(inside,c.lid,[[H0,W0],[H1,W0],[H1,W1],[H0,W1]],HT,false);
  const hall=[wall([H1,W0],[H0,W0]),wall([H0,W1],[H1,W1]),wall([H1,W1],[H1,W0]),wall([H0,W0],[H0,W1])],boards=[c.dark,c.board,c.red,c.dark,c.navy,c.dark];
  hall.forEach((w,j)=>LV.forEach((y,i)=>{const top=LV[i+1]??HT,n=Math.max(2,Math.round(w.L/4.6));if(!j&&i)return;
    for(let s=0;s<n;s++){const u=s*w.L/n,e=(s+1)*w.L/n,kd=(s*2+i+j)%5;if(j===3&&i===0&&u<t1-W0&&e>t0-W0){w.pane(inside,c.cream,u,Math.max(u,t0-W0),0,top);w.pane(inside,c.cream,Math.min(e,t1-W0),e,0,top);w.pane(inside,c.plank,Math.max(u,t0-W0),Math.min(e,t1-W0),3.72,top);continue;}
      w.bar(inside,[c.cream,c.gold,c.dark,c.white][(s+j)%4],u,u+.34,y,y+3.1,-.3,.04);w.bar(inside,i?c.bronze:c.plank,u,e,y+3.75,top,-.3,.02);w.bar(inside,boards[(s+i*2+j)%6],u,e,y+3.0,y+3.75,-.3,.10);if(!(j===0&&(s===3||s===2))&&!(j===2))sign(inside,w,u+(e-u)*.2,u+(e-u)*.8,y+3.14,y+3.61,.15);
      shop(w,u+.34,e,{y,top:3.0,deep:3.2,kind:kd,front:-.3});if((s+i)%2)w.pane(inside,c.glass,u+.34,e,y,y+3.0,-.02);w.bar(inside,c.cove,u+.34,e,y+2.94,y+3.0,-.2,.04,false);
      pic(inside,w,u+.5,u+1.6,y+.5,y+2.6,-.22,128,244,(x,W,H)=>k.cloth(x,0,0,W,H),{emissive:"#ffffff",emissiveIntensity:.55});}}));
  // The gallery. South: a straight edge, washed warm below, sheets of bronze behind the glass. North: a broad pale soffit whose
  // edge sweeps from over the way in out to the far side. Both have one unbroken balustrade of glass under a steel rail.
  const way=[[24,12.05],[27.7,12.2],[29.7,13.05],[31.3,14.1],[33.2,15.6],[35.4,16.8],[38,17.3],[H1,EN]],edgeN=range(43,i=>{const x=i/42*(way.length-1),q=Math.min(way.length-2,Math.floor(x)),f=x-q,g=n=>way[Math.max(0,Math.min(way.length-1,n))],m=e=>.5*(2*g(q)[e]+(g(q+1)[e]-g(q-1)[e])*f+(2*g(q-1)[e]-5*g(q)[e]+4*g(q+1)[e]-g(q+2)[e])*f*f+(3*g(q)[e]-g(q-1)[e]-3*g(q+1)[e]+g(q+2)[e])*f**3);return [m(0),m(1)];}),edgeS=[[H1,ES],[H0,ES]];
  const brim=edge=>run(edge,(w,i,s)=>{w.pane(inside,c.glass,0,w.L,4.6,6.36,.05,(t,y)=>[t+s,y]);w.bar(inside,c.chrome,-.012,w.L+.012,6.36,6.42,.02,.08,false);w.pane(inside,c.white,0,w.L,4.44,5.24);});
  flat(inside,c.soft,[...edgeN,[H1,W1],[H0,W1]],4.44,false);flat(inside,c.floor,[...edgeN,[H1,W1],[H0,W1]],5.21);brim(edgeN);for(const [a,t] of [[25.6,14.2],[25.4,17],[28.4,15.4],[28.6,18.6],[31.8,17.4],[35,19],[39,19],[43,19],[47,19]])lamp(inside,a,4.43,t,.13);
  // a vent and a hatch in the pale soffit
  for(let i=0;i<9;i++)flat(inside,c.dark,[[27.0+i*.09,16.2],[27.045+i*.09,16.2],[27.045+i*.09,17.8],[27.0+i*.09,17.8]],4.436,false);
  flat(inside,c.floor,[[H0,W0],[H1,W0],[H1,ES],[H0,ES]],5.21);flat(inside,c.lid,[[H0,W0],[H1,W0],[H1,ES-.9],[H0,ES-.9]],4.44,false);face(inside,c.wash,[P(H1,4.62,ES),P(H0,4.62,ES),P(H0,4.44,ES-.9),P(H1,4.44,ES-.9)],[[0,.02],[1,.02],[1,1],[0,1]]);
  {const w=wall(...edgeS),b=wall([H1,8.6],[H0,8.6]);face(inside,c.wash,[w.at(0,4.62),w.at(w.L,4.62),w.at(w.L,5.24),w.at(0,5.24)],[[0,.08],[1,.08],[1,.8],[0,.8]]);w.pane(inside,c.glass,0,w.L,4.7,6.5,.05);w.bar(inside,c.chrome,0,w.L,6.5,6.56,.02,.08,false);
    b.pane(inside,c.bronze,0,b.L,5.2,HT);for(let u=1.2,q=0;u<b.L-2.4;u+=2.7,q++){beam(inside,c.dark,b.at(u,5.25,.01),b.at(u+(q%2?1.6:.5),HT,.01),.03);if(q%2)beam(inside,c.dark,b.at(u-1.8,8.0,.01),b.at(u+.9,7.2,.01),.03);}for(let u=.9;u<w.L;u+=1.6)lamp(inside,H1-u,4.435,8.0,.09);}
  flat(inside,c.lid,[[41.4,ES],[H1,ES],[H1,EN],[41.4,EN]],4.44,false);flat(inside,c.floor,[[41.4,ES],[H1,ES],[H1,EN],[41.4,EN]],5.215);{const w=wall([41.4,EN],[41.4,ES]);w.pane(inside,c.white,0,w.L,4.44,5.2);}
  // ceiling: one pale sheet, its south edge on a slow wave washed by a hidden lamp; the letters stand on it and light themselves
  {const y=9.75,wave=a=>9.0-.55*Math.sin((a-31)/13*Math.PI),q=range(28,i=>H0+(H1-H0)*i/27);flat(inside,c.lid,[...q.map(a=>[a,wave(a)+1.1]),[H1,13.4],[H0,13.4]],y,false);{const w=wall([H1,13.4],[H0,13.4]);w.pane(inside,c.dark,0,w.L,y,HT);w.pane(inside,c.cove,0,w.L,HT-.12,HT,.01);}
    for(let i=0;i<27;i++){const [a,b]=[q[i],q[i+1]];face(inside,c.wash,[P(a,y,wave(a)+1.1),P(b,y,wave(b)+1.1),P(b,y,wave(b)),P(a,y,wave(a))],[[0,1],[1,1],[1,.03],[0,.03]]);const w=wall([a,wave(a)],[b,wave(b)]);w.pane(inside,c.white,0,w.L,y,HT);}
    for(const [d,col,glow] of [[.015,"#cfcac2",.35],[.12,"#ffffff",1.25]]){const W=20,H=1.5,m=word(inside,hall[0],0,W,0,H,0,"BEAUTY BAZAAR",col,{font:'Futura,"Avenir Next","Century Gothic",sans-serif',weight:500,glow,space:.16});m.position.set(...P(39.6,y-d,10.95));m.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(new T.Vector3(0,0,1),new T.Vector3(-1,0,0),new T.Vector3(0,-1,0)));}
    for(let x=H0+1.5;x<H1;x+=1.9)for(const t of [9.95,12.6])lamp(inside,x,y-.01,t,.08);
    // the white line of light that winds round over the head of the stairs
    const l=range(15,i=>{const h=i/14;return [44.2+6*Math.sin(h*Math.PI*.55),9.6+3.4*h*h];});for(let i=0;i<14;i++)flat(inside,c.bulb,[l[i],l[i+1],[l[i+1][0]+.02,l[i+1][1]+.13],[l[i][0]+.02,l[i][1]+.13]],y-.012,false);}
  // a tall case of gold sheets in a dark frame to the left of the stairs' head
  block(inside,c.gold,41.2,46.5,14.05,17.2,3.7,HT,false,true);for(const [a,t] of [[41.2,14.05],[46.5,14.05],[41.2,17.2]])block(inside,c.dark,a-.08,a+.08,t-.08,t+.08,3.62,HT,false,true);{const w=wall([41.2,17.2],[41.2,14.05]);w.bar(inside,c.bronze,1.9,2.0,3.7,HT,0,.03,true,false);}
  // names the photograph shows: a watchmaker in white on black, a jeweller beyond it, the bakery under its striped blind, and the
  // shop above on its dark board at the far end
  hall[0].bar(inside,c.dark,H1-34,H1-29.4,2.9,4.44,0,.18);word(inside,hall[0],H1-33.3,H1-30.0,3.3,3.95,.2,"TISSOT","#f3f3f0",{weight:700,glow:.9});
  hall[0].bar(inside,c.cream,H1-42.4,H1-38.7,3.0,3.75,0,.16);word(inside,hall[0],H1-41.8,H1-39.3,3.2,3.56,.18,"CHARRIOL","#5a4fb0",{weight:500,glow:.7,space:.08});
  hall[2].pane(inside,c.awning,.6,9.4,2.55,3.35,.14);hall[2].bar(inside,c.dark,3.9,6.2,2.62,3.3,0,.22);word(inside,hall[2],4.05,6.05,2.8,3.12,.24,"À LA BAKERY","#f2efe8",{weight:500,glow:.9,font:'Georgia,"Times New Roman",serif'});
  hall[2].bar(inside,c.dark,6.2,11.4,8.2,9.1,0,.16);word(inside,hall[2],6.8,10.8,8.5,8.86,.18,"BEAUTY BAZAAR","#eceae4",{weight:400,glow:.8,space:.1});
  const lift=(o,a,y,t)=>{const e=window.HK_PROPS.escalator({hk,angle:30,...o});e.position.set(13-t,y,49-a);e.rotation.y=Math.PI/2;inside.add(e);e.traverse(q=>{const p=q.isMesh&&!q.isInstancedMesh&&q.geometry.attributes.position;if(p)for(let i=0;i<p.count;i++)if(p.getY(i)<-.03)p.setY(i,-.03);});};
  lift({rise:5.17,flights:2,gap:.25,directions:["up","down"],light:"skirt",skirt:"#c9ccce",panel:"#a3a6a6",steps:"#dde5ea",comb:"#a9a68a"},30.5,.03,12.2);

  // ==== Granville Road, west to east (2020-11, 2025-07). Under the pale frame: shop windows between dark frames.
  const row=(w,u0,u1,{top=3.6,kind=0,sill=.12,head=c.dark,deep=3.6,door=true})=>{const g=street,m=(u0+u1)/2;screen(g,w,u0,door?m-.8:u1,sill,top,1.5);if(door){screen(g,w,m+.8,u1,sill,top,1.5);w.bar(g,c.frame,m-.8,m+.8,2.45,2.55,-.08,.04);w.pane(g,c.glass,m-.8,m+.8,2.55,top);}
    w.bar(g,c.frame,u0-.09,u0,0,top,-.1,.06);w.bar(g,c.frame,u1,u1+.09,0,top,-.1,.06);w.bar(g,head,u0-.09,u1+.09,top,4.33,-.1,.12);w.bar(g,c.cove,u0,u1,top-.05,top,-.3,-.05,false);shop(w,u0,u1,{deep,top,kind,front:-.12});if(u1-u0>4){figure(w,u0+.6,.12,-.6,GOODS[(kind+1)%5]);figure(w,u1-.6,.12,-.6,GOODS[(kind+2)%5]);}};
  const SH=[[1.3,5.5,2],[6.3,10.6,4],[11.4,15.8,0],[16.6,21.2,3],[22.3,27.2,1],[28,32.6,4],[33.4,36.4,2],[37.2,42.4,0],[43.2,46.6,3]];
  let last=0;for(const [u0,u1,kind] of SH){S.bar(street,u0<G1?M.trim:c.light,last,u0-.09,0,4.4,-.2,.08);row(S,u0,u1,{kind,top:u0<G1?3.5:3.2+.3*(kind%2),head:u0<G1?M.pale:[c.dark,c.wood,M.steel][kind%3],door:kind!==2});last=u1+.09;}
  S.bar(street,c.light,last,47.6,0,4.4,-.2,.08);
  // a roller shutter and a steel door for goods, then the light grey run up to the car-park sign
  S.bar(street,c.light,47.5,47.66,0,4.4,-.4,.06);S.bar(street,M.vent,47.6,51.6,0,3.7,-.35,-.3);S.bar(street,c.light,47.6,S.L,3.7,4.4,-.35,.08);S.bar(street,c.light,51.6,52.2,0,3.7,-.35,.08);S.bar(street,M.steel,52.2,53.4,0,3.7,-.2,0);S.bar(street,c.light,53.4,S.L,0,3.7,-.3,.08);
  // the way down for cars, dark, with its lit sign (2025-07: green figures over a yellow and a red panel; the figures change and are left out)
  {const w=Xl;for(const [u0,u1,kind] of [[1,5.4,3],[6.3,10.7,1],[11.6,16.3,4]])row(w,u0,u1,{kind,top:3.4,head:[c.dark,c.wood,M.steel][kind%3]});for(const [a,b] of [[0,.91],[5.49,6.21],[10.79,11.51],[16.39,16.6]])w.bar(street,c.light,a,b,0,4.6,-.3,.08);for(const [a,b] of [[.91,5.49],[6.21,10.79],[11.51,16.39]])w.bar(street,c.light,a,b,4.33,4.6,-.2,.08);w.bar(street,c.light,16.6,17.8,0,4.6,-.3,.08);w.bar(street,c.light,23.5,25.25,0,4.6,-.3,.08);w.bar(street,c.dark,17.8,23.5,3.6,4.6,-.3,.08);const at=(u,y,d)=>w.at(u,y,-d);face(street,c.dark,[at(17.84,0,7),at(23.46,0,7),at(23.46,3.6,7),at(17.84,3.6,7)]);face(street,M.paving,[at(17.84,.06,0),at(23.46,.06,0),at(23.46,.06,7),at(17.84,.06,7)]);face(street,c.white,[at(17.84,0,0),at(17.84,0,7),at(17.84,3.6,7),at(17.84,3.6,0)]);face(street,c.white,[at(23.46,0,7),at(23.46,0,0),at(23.46,3.6,0),at(23.46,3.6,7)]);face(street,c.ceil,[at(17.84,3.6,7),at(23.46,3.6,7),at(23.46,3.6,0),at(17.84,3.6,0)]);
    pic(street,w,23.68,25.03,.5,4.4,.12,150,430,(x,W,H)=>{x.fillStyle="#f0f1ec";x.fillRect(0,0,W,H);x.fillStyle="#b8322c";x.fillRect(0,0,W,H*.1);x.fillStyle="#101411";x.fillRect(W*.05,H*.12,W*.9,H*.24);x.fillStyle="#37c26a";for(let i=0;i<3;i++)x.fillRect(W*.14,H*(.15+.07*i),W*.4,H*.035);x.fillStyle="#2c8a6a";x.fillRect(W*.05,H*.4,W*.9,H*.14);x.fillStyle="#c9432f";x.fillRect(W*.05,H*.57,W*.9,H*.24);x.fillStyle="#fff";x.font=`700 ${H*.16}px ${sans}`;x.textAlign="center";x.textBaseline="middle";x.fillText("P",W*.5,H*.7);},{emissive:"#ffffff",emissiveIntensity:.35});}
  // black studs with a door in the middle, two tall pictures on each side of it and the car-park sign close to the last one (2025-07: placed by
  // the sight lines from the corner, a metre or so uncertain; the
  // wall is the same in 2017-11). No photograph of 2021 shows this wall. The shop's name stood over its door in 2017-11; whether still in 2021 is not known.
  const poster=(w,u0,u1,y0,y1,kind,pal)=>{w.bar(street,c.frame,u0-.06,u1+.06,y0-.06,y1+.06,0,.07);pic(street,w,u0,u1,y0,y1,.12,256,Math.round(256*(y1-y0)/(u1-u0)),(x,W,H)=>k.cloth(x,0,0,W,H,kind,pal),{emissive:"#ffffff",emissiveIntensity:.25});};
  for(const [u0,u1,kd,pal] of [[14.4,17.4,0,["#c9d6de","#7d8f86"]],[10.95,13.9,7,["#7d8f9a","#c9803c"]],[2.7,4.8,5,["#cfa37c","#efdcc4"]],[.2,2.35,11,["#4d6a5a","#efe7d8"]]])poster(Q,u0,u1,.35,3.85,kd,pal);
  Q.bar(street,c.dark,5.05,10.65,0,3.6,.0,.12);for(const [a,b] of [[5.2,6.6],[9.1,10.5]]){Q.pane(street,M.lit,a,b,.35,3.1,.15);Q.bar(street,c.khaki,a-.05,b+.05,3.1,3.17,.12,.2);}
  Q.pane(street,c.cream,6.8,8.9,.05,3.05,.16);for(let i=0;i<4;i++){Q.bar(street,c.wood,7.0,7.7,.7+i*.6,.73+i*.6,.16,.3);for(let u=7.05;u<7.6;u+=.2)Q.bar(street,GOODS[(i+1)%5][Math.round(u*5)%4],u,u+.15,.73+i*.6,.9+i*.6+.15*rnd(),.15,.28);}figure(Q,8.35,.05,.28,GOODS[1]);word(street,Q,6.7,9.0,3.68,4.06,.07,"CHOCOOLATE","#dcdddb",{weight:600,glow:.35,font:'Georgia,"Times New Roman",serif'});for(const u of [6.75,7.84,8.92])Q.bar(street,c.frame,u-.04,u+.04,0,3.1,.12,.34,true,false);Q.bar(street,c.frame,6.7,8.97,3.05,3.15,.12,.34);Q.bar(street,c.bulb,7,8.7,3.32,3.38,.12,.16,false);
  {const w=wall([99.4,.1],[102.2,.1]);pic(street,w,.35,2.45,.45,3.75,.05,200,320,(x,W,H)=>{x.fillStyle="#f4eedf";x.fillRect(0,0,W,H);for(let i=0;i<4;i++){x.fillStyle=["#c9803c","#8c4f2a","#d8b98a","#a8683a"][i];x.beginPath();x.arc(W*(.35+.3*(i%2)),H*(.34+.14*i),W*.17,0,7);x.fill();}x.fillStyle="#6b4a34";x.fillRect(W*.2,H*.08,W*.6,H*.025);x.fillRect(W*.3,H*.13,W*.4,H*.02);},{emissive:"#ffffff",emissiveIntensity:.4});}
  // the storeys over the shops: name on dark glass, lit pictures, bamboo strips behind the glass, three characters (2020-11)
  // the name on dark glass runs on over the corner post at one spacing, each letter set on its own (2020-11)
  [..."BEAUTY BAZAAR"].forEach((l,i)=>{if(l===" ")return;const a=-3.3+i*.535;for(const [d,col] of [[.23,"#7f7d74"],[.27,"#ece9de"]])word(street,a<-.3?CS:S,a<-.3?a+6:a,(a<-.3?a+6:a)+.42,7.95,8.72,d,l,col,{weight:600,glow:d>.25?.4:.05});});word(street,CS,4.0,6.9,6.15,6.5,.25,"HARVEY NICHOLS","#d8d6cc",{weight:500,glow:.35,space:.12});
  for(const [u,y0,y1] of [[0,12.7,14.55],[0,14.65,17]])S.pane(street,c.bamboo,u,13,y0,y1,.045);CS.pane(street,c.bamboo,2.95,CS.L-.05,12.9,17,.05);S.pane(street,M.blade,4.1,13,17.05,18,.05);
  for(const [t,u] of [["鮨",1.9],["千",4.85],["寿",7.75]])pic(street,S,u-.6,u+.6,14.75,15.95,.36,160,160,(x,W,H)=>{x.font=`600 ${H*.92}px "Kaiti TC","BiauKai","DFKai-SB","Songti TC",serif`;x.textAlign="center";x.textBaseline="middle";x.fillStyle="#fbf3dc";x.fillText(t,W/2,H*.54);},{transparent:true,depthWrite:false,alphaTest:.05,emissive:"#ffffff",emissiveIntensity:1.1});
  for(let i=0;i<4;i++)pic(street,S,4.3+i*4.4,7.05+i*4.4,5.3,9.6,.03,180,280,(x,W,H)=>{x.fillStyle="#f1ebe2";x.fillRect(0,0,W,H);k.cloth(x,0,H*.2,W,H*.8,[5,0,1,5][i],[["#b3202c","#e9c9b4"],["#d9b59c","#8c5a48"],["#a8172a","#d8606a"],["#e8d9c6","#a9805e"]][i]);},{emissive:"#ffffff",emissiveIntensity:.45});for(let i=0;i<9;i++)S.bar(street,c.bulb,13.5+i*.92,13.62+i*.92,16.2+.5*(i%2),16.28+.5*(i%2),.01,.03);
  // floodlights standing on the ledges below the lattice (2020-11)
  for(const [w,n] of [[k.S,8],[wall([0,16.49],[0,0]),3]])for(const y of [36.05,80.6])for(let i=0;i<n;i++){const u=(i+.5)*w.L/n;w.bar(lattice,c.chrome,u-.12,u+.12,y-.2,y+.05,.3,.5);beam(lattice,M.steel,w.at(u,y-.25,.2),w.at(u,y+.1,.36),.05);}

  // ==== Carnarvon Road: a curved shop window, the pale portal, a black and white floor and the way up (2025-07, 2020-01).
  run(curve,(w,i,s)=>{if(i<4||i>9){w.pane(annex,c.glass,0,w.L,0,4.3,0,(t,y)=>[t+s,y]);w.bar(annex,c.edge,-.01,.01,0,4.3,-.1,.02,true,false);w.bar(annex,c.frame,0,w.L,0,.08,-.08,.04,false);}});
  {const e=wall([99.75,.4],[99.75,3]);screen(annex,e,1.3,e.L,0,4.3);}
  flat(inside,c.chequer,[[86,1.4],[99.7,1.4],...curve,[86,13.1]],.06);flat(inside,c.ceil,[[86,1.4],[99.7,1.4],...curve,[86,13.1]],4.28,false);
  for(let a=88;a<101;a+=1.9)for(const t of [3,5.4,8,10.6])lamp(inside,a,4.27,t,.1);
  {const n=wall([86,13],[103.4,13]),s=wall([99.7,1.4],[86,1.4]),b=wall([86,1.4],[86,13]);n.pane(inside,c.light,0,n.L,0,4.3);for(const [w,u0,u1,kd] of [[s,.4,6.6,1],[s,7,13.4,3],[n,1,5.6,2]]){shop(w,u0,u1,{deep:1.15,top:3.4,kind:kd,front:.02+(w===n?-.02:1.2)});}
    b.pane(inside,c.pale,0,b.L,0,4.3);b.bar(inside,c.dark,6,9.6,0,3.4,.0,.04);
    // the clothes shop to the left of the way in: its name behind the corner glass in 2017-11 and again in 2025-07
    const f=wall([99.75,3.75],[101.35,5.9]);f.bar(inside,c.dark,0,f.L,3.3,4.2,-.06,0);word(inside,f,.12,f.L-.12,3.5,4.0,.02,"CHOCOOLATE","#8f918f",{weight:600,glow:.25,font:'Georgia,"Times New Roman",serif'});}
  // the frame's own picture hung in its upper half as in 2017, ours; it hides the moving stairs from the road
  pic(inside,D,.8,D.L-.8,1.75,2.93,-.5,512,200,(x,w,h)=>k.cloth(x,0,0,w,h,9,["#e9a0ae","#f6d9c4"]),{emissive:"#ffffff",emissiveIntensity:.4});D.pane(inside,c.cream,.75,D.L-.75,0,2.95,-1.6);
  // the way up runs back into the building from the portal (its foot stands 7 m inside; photograph of 2020-01 gives one flight each way)
  lift({rise:4.2,flights:2,gap:.2,directions:["up","down"],light:"skirt",skirt:"#c9ccce",panel:"#a9b6b3",steps:"#dde5ea",comb:"#a9a68a"},90.6,.03,10.8);
  // the wall of cloths: lamps on arms over the head, frames between the columns; the ladder in the glass slot
  for(const u of [1.6,4.1,6.6,9.1]){beam(annex,M.steel,AD.at(u,37.5),AD.at(u,38.3,1.1),.07);AD.bar(annex,M.steel,u-.28,u+.28,38.2,38.45,1.0,1.4);AD.bar(annex,c.bulb,u-.22,u+.22,38.16,38.2,1.05,1.35,false);}
  for(const u of [.8,AD.L-.02])AD.bar(annex,M.steel,u-.05,u+.03,7.5,37.3,0,.1,true,false);AD.bar(annex,c.light,0,AD.L,0,1.5,0,.16);
  for(const a of [100.9,101.4])for(const t of [1.4,3.9])lamp(annex,a,11.29,t,.14);for(const t of [8,10.5])lamp(annex,103.6,11.29,t,.12);

  // ==== the garden on the sixteenth floor (2011-02, 2015-01): timber deck, clipped hedges, water, steel rails; lamps in the ceiling.
  {const y=109.02,green=window.HK_PROPS.grove({group:garden,seed:"the-one"}),V=(...p)=>new T.Vector3(...p);
    // Clipped planting: a closed dark body, its whole face laid with small leaves, nothing beyond the shears. Points on the
    // ground plan; a ball when both ends are one, else a low rounded hedge.
    const clipped=([a0,t0],[a1,t1],y0,h,w,tone=[.8,.8,.56])=>{const L=Math.hypot(a1-a0,t1-t0),u=L>.01?[(a1-a0)/L,(t1-t0)/L]:[1,0],R=w/2,e=L>.01?.55:1,c0=[(a0+a1)/2,(t0+t1)/2],H=Math.max(0,L/2-R),
        on=(k,f,g=1)=>{const h_=-.5+f*(Math.PI/2+.5),q=Math.cos(h_)**e*R*g,v=((Math.sign(Math.sin(h_))*Math.abs(Math.sin(h_))**e)+.68)/1.68,x=Math.cos(k)*q+(Math.cos(k)>=0?H:-H)*(L>.01?1:0),z=Math.sin(k)*q;return [c0[0]+x*u[0]-z*u[1],y0+Math.max(0,v)*h*(g<1?.97*g+.0:1),c0[1]+x*u[1]+z*u[0]];};
      const N=14,F=5;for(let i=0;i<N;i++)for(let j=0;j<F;j++)face(garden,c.leaf,[on(i/N*2*Math.PI,j/F,.93),on((i+1)/N*2*Math.PI,j/F,.93),on((i+1)/N*2*Math.PI,(j+1)/F,.93),on(i/N*2*Math.PI,(j+1)/F,.93)].map(([a,b,t])=>P(a,b,t)));
      const area=2*Math.PI*R*h*.8+Math.PI*R*R*.5+2*L*(h*.9+R*.8);for(let i=0,n=Math.round(area*44);i<n;i++){let k=rnd()*2*Math.PI,f=rnd()**.8;const p=on(k,f),h_=-.5+f*(Math.PI/2+.5),x=Math.cos(k)*Math.cos(h_),z=Math.sin(k)*Math.cos(h_),nn=V(-(x*u[1]+z*u[0]),Math.sin(h_)+.1,-(x*u[0]-z*u[1])).normalize();if(L>.01&&rnd()<.8){const s=(rnd()-.5)*2*H;const m=on(rnd()<.5?Math.PI/2:-Math.PI/2,f);p[0]=m[0]+(s-H)*u[0];p[2]=m[2]+(s-H)*u[1];const sd=(p[0]-c0[0])*-u[1]+(p[2]-c0[1])*u[0]>0?1:-1;nn.set(-sd*u[0]*Math.cos(h_),Math.sin(h_)+.1,sd*u[1]*Math.cos(h_)).normalize();}
        const l=(.5+.55*Math.max(0,nn.y))*(.8+.4*rnd());green.clip(V(...P(p[0],p[1],p[2])),nn,.27+.08*rnd(),tone.map(v=>v*l),rnd);}};
    const TONES={green:[.84,.70,.54],dark:[.60,.55,.44],light:[1.2,1.02,.70]},hedge=(a0,t0,a1,t1,h=.75,w=.9,kind="green")=>clipped([a0,t0],[a1,t1],y+.42,h,w,TONES[kind]),ball=(a,t,h,y0=y+.05,kind="green")=>clipped([a,t],[a,t],y0,h,h*1.12,TONES[kind]);
    // red dracaena: many stems from one root, each with a head of long narrow leaves (2015-01)
    const spiky=(a,t,y0,h,q=11)=>{for(let i=0;i<q;i++){const k=i*2.4,r_=h*.42*Math.sqrt((i+.5)/q),top=y0+h*(.95-.45*(i/q))*(.9+.2*rnd()),A=P(a,y0,t),B=P(a+r_*Math.cos(k),top-.18,t+r_*Math.sin(k));beam(garden,c.wood,A,B,.03);for(let j=0;j<13;j++){const m=j*2.4+rnd(),up=.95-1.35*(j/13),l=.36+.12*rnd(),d=V(Math.cos(m)*Math.cos(up),Math.sin(up),Math.sin(m)*Math.cos(up)),s=V(-Math.sin(m),0,Math.cos(m)).multiplyScalar(.024),o=V(...B),mid=o.clone().addScaledVector(d,l*.55),tip=o.clone().addScaledVector(d,l).add(V(0,-.05,0));face(garden,j%3?c.plum2:c.plum,[o,mid.clone().add(s),tip,mid.clone().sub(s)].map(v=>v.toArray()));}}};
    // pale paving along the rails, timber in the middle, planting between: laid out after the orthophoto
    flat(garden,c.light,[[54.4,3.4],[79.4,3.4],[79.4,25.6],[54.4,25.6]],y+.02);flat(garden,c.timber,[[54.6,4.4],[76.8,4.4],[76.8,20.2],[70.4,20.2],[66,14.8],[54.6,14.8]],y+.07);
    for(const [t0,t1] of [[15.4,17.6],[19.4,21.8]])for(let i=0;i<8;i++)block(garden,M.pale,60.6+i*.7,60.95+i*.7,t0,t1,y,y+.12,true,false);flat(garden,c.brown,[[1,1.6],[54.4,1.6],[54.4,13.8],[41,13.8],[41,6.4],[20,6.4],[20,8],[5.8,8],[5.8,16],[1,16]],y+.02);
    const bed=(a0,a1,t0,t1,h=.5)=>{block(garden,c.light,a0,a1,t0,t1,y,y+h,false,false);flat(garden,c.soil,[[a0+.12,t0+.12],[a1-.12,t0+.12],[a1-.12,t1-.12],[a0+.12,t1-.12]],y+h-.05);run([[a0,t1],[a0,t0],[a1,t0],[a1,t1],[a0,t1]],w=>w.bar(garden,c.light,0,w.L,y+h-.02,y+h+.04,-.14,.03));};
    for(const [a0,a1,t] of [[3,12.4],[15.6,21],[24.4,29.8],[33,38.6],[42,50.6],[55.2,62],[66,77.5]].map(q=>[...q,1.55])){bed(a0,a1,t,t+1.15);hedge(a0+.4,t+.55,a1-.4,t+.55,.55+.3*rnd(),.95);if(rnd()>.4)spiky(a1-.8,t+.6,y+.45,1.15,7);}
    bed(25,46.4,4.45,4.7,.45);hedge(25.6,4.62,45.8,4.62,.8,.7);bed(77.8,79.2,4,24);hedge(78.5,4.6,78.5,23.4,.9,1.1);for(const [a,t,h] of [[75,7.6,1.5],[73.2,6.2,1.1],[71.6,7.4,1.5],[62,24,1.5],[58,24.2,1.4],[62.4,5.4,1.2],[64.2,5.5,1.5],[66.3,5.3,1.1],[60.6,14.0,1.2],[62.2,14.2,1.45],[56.2,14.0,1.1],[74.8,18.6,1.6],[75.6,16.4,1.2]])ball(a,t,h,y+.05,h>1.3?"green":"dark");for(const [a,t] of [[55.6,5.4],[56.8,5.2],[58.6,14.2]])spiky(a,t,y+.3,1.75,14);
    for(const [a0,a1,t0,t1] of [[55,60.8,4.6,5.9],[61.6,67,4.7,6.1],[55.4,63,13.4,14.7],[74,76.4,15.6,19.4]]){block(garden,c.light,a0,a1,t0,t1,y,y+.38,false,false);flat(garden,c.soil,[[a0,t0],[a1,t0],[a1,t1],[a0,t1]],y+.36);hedge(a0+.4,(t0+t1)/2,a1-.4,(t0+t1)/2,.5,1.1);}
    bed(66.4,69.2,15.6,22.6,.5);hedge(67.8,16.2,67.8,22,.9,1.5,"light");bed(70.6,76.4,20.6,23.2,.5);hedge(71.2,21.9,75.8,21.9,1.0,1.5);green.plant("the-one_garden");
    // the pool under the deck with its bed of black pebbles, the raised tank in the open part, rails round both
    const rails=(pts,h=1.05)=>{const all=pts.length-2;run(pts,(w,i)=>{const n=Math.max(1,Math.round(w.L/1.5));w.bar(garden,c.rail,-.01,w.L+.01,y+h-.02,y+h+.02,-.02,.02);w.bar(garden,c.rail,0,w.L,y+.14,y+.16,-.01,.01,false);for(let q=0;q<=n;q++)if((q<n||i===all)&&(w.L>1||i%2===0))w.bar(garden,c.rail,Math.min(w.L-.03,q*w.L/n),Math.min(w.L,q*w.L/n+.03),y,y+h,-.015,.015,true,false);for(let u=.12;u<w.L-.05;u+=.13)w.bar(garden,c.rail,u,u+.012,y+.16,y+h-.02,-.006,.006,false,false);});};
    block(garden,c.pebble,25,46,4.75,5.95,y,y+.2);flat(garden,c.water,[[25.35,4.95],[45.65,4.95],[45.65,5.75],[25.35,5.75]],y+.215);for(const a of [30,38])block(garden,c.white,a,a+.45,5.1,5.6,y,y+1.5);
// the raised tank: a rim of dark granite a hand wide, its floor and pipe work sunk inside, rails bent round it on three sides (2015-01)
    {const [a0,a1,t0,t1]=[55.6,59.3,7.8,11.5],h=y+.85,q=.2,low=y+.45,I=[[a0+q,t0+q],[a1-q,t0+q],[a1-q,t1-q],[a0+q,t1-q]];run([[a0,t1],[a0,t0],[a1,t0],[a1,t1],[a0,t1]],w=>w.pane(garden,c.granite,0,w.L,y,h));for(const [b0,b1,u0,u1] of [[a0,a1,t0,t0+q],[a0,a1,t1-q,t1],[a0,a0+q,t0+q,t1-q],[a1-q,a1,t0+q,t1-q]])flat(garden,c.granite,[[b0,u0],[b1,u0],[b1,u1],[b0,u1]],h);
      run([...I,I[0]].reverse(),w=>w.pane(garden,c.granite,0,w.L,low,h));flat(garden,c.wet=clad.tile(std("#4a4d4c",.35),{color:"#4a4d4c",grout:"#303332",size:[2400,2400],joint:4,bond:0,vary:.1,gloss:.5}),I,low);for(const [p,n] of [[[a0+.6,t0+.6],[a1-.6,t0+.6]],[[a1-.6,t0+.6],[a1-.6,t1-.6]],[[a1-.6,t1-.6],[a0+.6,t1-.6]],[[a0+.6,t1-.6],[a0+.6,t0+.6]]])beam(garden,c.dark,P(p[0],low+.09,p[1]),P(n[0],low+.09,n[1]),.09);
      const bend=(a,t,k0)=>range(6,i=>[a+.8*Math.cos(k0+i*Math.PI/10),t+.8*Math.sin(k0+i*Math.PI/10)]);rails([[54.7,6.7],[59.4,6.7],...bend(59.5,7.5,-Math.PI/2),...bend(59.5,11.9,0),[57.6,12.7]]);}
    rails([[24.6,6],[24.6,4.5],[46.4,4.5],[46.4,6]]);
    // broad stone steps up to the north-west corner (2015-01)
    for(let i=0;i<4;i++)block(garden,c.light,54.4,60-i*.42,16+i*.42,21.4,y,y+.16*(i+1));
    for(let a=3;a<54;a+=3.1)for(const t of [1.6,3.9,6.2])if(a>25?t<9:t<8)lamp(garden,a,a>24.8?113.28:120.08,t,.13);
    // fold-away doors standing open in front of the storeys above, white slats (2020-07)
    for(const [a0,a1,t,h] of [[4.2,8.6,4.05,122],[16,20.5,4.05,122],[25.5,30,4.05,122],[34.5,39,4.05,122],[42,46,4.05,122],[16.2,22.4,10,128],[25,31.2,10,128]]){const w=wall([a0,t],[a1,t]);for(let u=.1;u<w.L-.3;u+=.62)w.bar(tower,c.white,u,u+.09,h,h+2.6,0,.1,true,false);w.bar(tower,c.white,0,w.L,h+2.55,h+2.65,0,.1);}
    for(const [a0,a1] of [[8,22],[27,33]]){const w=wall([a0,1.1],[a1,1.1]);w.bar(tower,M.deck,0,w.L,121.9,122.35,-.6,0);}
  }
  // ==== roof: a pair of fans on every cooling tower, rails, tanks, a dish; the travelling cradle's track on the billboard.
  {const fan=(a,t,r,y)=>{const n=16,ring=q=>range(n,i=>[a+q*Math.cos(i*2*Math.PI/n),t+q*Math.sin(i*2*Math.PI/n)]);const o=ring(r);run([...o,o[0]].reverse(),w=>{w.pane(roof,M.bright,0,w.L,y,y+.55);w.pane(roof,c.fan,0,w.L,y,y+.55,-.04);});flat(roof,c.dark,ring(r*.98),y+.12);for(let i=0;i<5;i++){const h=i*2*Math.PI/5;flat(roof,c.fan,[[a,t],[a+r*.93*Math.cos(h),t+r*.93*Math.sin(h)],[a+r*.93*Math.cos(h+.5),t+r*.93*Math.sin(h+.5)]],y+.3);}flat(roof,M.bright,ring(r*.18),y+.36);};
for(const [a,t] of k.COOL)for(const q of [-1,1])fan(a+q*1.47,t,1.2,151.6);
    run([[80.6,25.6],[80.6,6.8],[98,6.8]],w=>{for(const y of [42.3,42.85])w.bar(annex,c.chrome,0,w.L,y-.02,y+.02,-.02,.02,false);for(let u=0;u<w.L;u+=1.6)w.bar(annex,c.chrome,u,u+.04,41.7,42.85,-.02,.02,true,false);});
    for(let i=0;i<4;i++)beam(roof,M.steel,P(6.6+i*1.7,147.5,9.6+i*.4),P(6.6+i*1.7,151.8,11.4+i*.4),.22);block(roof,M.pale,2,10,20,25,147.4,150.2,true,false);
    beam(roof,M.steel,P(-1.6,169,20.2),P(53.6,169,20.2),.16);beam(roof,M.steel,P(-1.4,169,24.8),P(53.8,169,24.8),.16);block(roof,M.bright,6.6,9.4,20.4,23.6,168.9,170.1);}

  root.userData.lamps=[[c.ceil,"#fff0d6",1.1],[c.wash,"#ffffff",1.0],[c.gold,"#8a5a1c",.5],[c.bronze,"#5a3a1e",.35],[c.plank,"#5a3a20",.25],[c.red,"#7a1218",.4],[c.blind,"#4a4438",.06],[c.cove,"#ffdca6",1.5],[c.bulb,"#fff1d6",2.4],[c.cream,"#ffe2b0",.55],[c.pale,"#f0d9b4",.75],[c.white,"#fff4e2",.8],[c.grey,"#fff1da",1.0],[c.lid,"#d8ccb8",.7],[c.soft,"#a9bac6",.55],[c.pass,"#d9b98c",.6],[c.sign,"#ffffff",1.0],[c.light,"#d9c4a2",.10],[c.marble,"#dcc7a2",.55],[c.floor,"#7a6040",.16],[c.strip,"#c9b193",.28],[c.chequer,"#d8d5cd",.2],[c.bamboo,"#8d5c34",.40],[M.soffit,"#c9b48c",.34],[M.portal,"#ffe9c4",.30],[M.clear,"#8f9a92",.05]];

  if(k.studio){const r=window.HK_PROPS.roadside({hk,group:ground,seed:"the-one"});r.fade([[13.6,55],[13.6,-54],[-13.4,-55.2],[-13.4,52]],{surface:"bricks",width:1.2,out:6,y:.01,closed:true,side:-1});r.finish("the-one_fade");}
  root.userData.afterFinish=()=>{
    rooms.finish(root);const aged=window.HK_PROPS.weather({hk});
    aged(M.stone,"stone",{runs:.35,broad:.07,patch:.02,foot:.2});for(const m of [M.ledge,M.lattice,M.frame,M.pale])aged(m,"paint",{runs:.35,broad:.05,foot:0});for(const m of [M.white,M.grey,M.flute])aged(m,"paint",{runs:.14,broad:.04,foot:0});aged(M.mauve,"paint",{runs:.3,broad:.07});aged(M.deck,"paint",{runs:.3,broad:.07,foot:0});
    aged(M.top,"concrete",{runs:0,broad:.3,patch:.12,foot:0});aged(M.paving,"concrete",{runs:0,broad:.25,patch:.1,foot:0});aged(M.pave,"stone",{runs:0,broad:.14,patch:.03,foot:0,salt:0});aged(M.lip,"paint",{runs:.3,broad:.07,foot:0});aged(M.tile,"stone",{runs:.1,broad:.05,patch:0,foot:.2,salt:0});aged(c.light,"stone",{runs:.15,broad:.06,patch:0,foot:.25,salt:0});
    aged.finish(root);
  };
};
