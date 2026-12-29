// The ONE, close to: the two entrances, the passage and the hall behind, the shops along Granville Road one by one, the
// garden on the sixteenth floor, roof plant, lamps and aging. Advertisements are our own; names only where a dated
// photograph shows them. What stands in a shop, and the plan of the hall, are inferred (studio/landmarks/the-one.md).
window.TheOneClose=k=>{
  const {root,T,hk,M,P,std,face,flat,block,beam,wall,run,pic,cloth,over,clad,rooms,range,STEP,S,Xl,Q,Xb,C,CS,CN,KS,N1,BAY,PB,V,D,AD,curve,rim,B,A,corner,mall,lattice,annex,garden,tower,roof,street,inside,ground,G1}=k;
  const rnd=hk.rng("the-one-close"),lit=(c,e=c,i=.6)=>std(c,.7,0,{emissive:e,emissiveIntensity:i}),sans='"Helvetica Neue",Arial,Helvetica,sans-serif',hei='"PingFang TC","Noto Sans TC","Microsoft JhengHei",sans-serif';
  const c={bulb:lit("#fff3dc","#ffe9c4",1.3),white:std("#dedbd3",.6),ceil:lit("#d9d5cb","#c9bfae",.32),cove:lit("#ffdfae","#ffcf8e",.9),wood:std("#7b5d41",.7),dark:std("#1b1d1f",.5,.2),board:std("#4a3a2e",.6),frame:std("#2b2e2f",.4,.4),pale:std("#d5d0c4",.7),cream:lit("#d8c8aa","#c9ad7c",.25),
    floor:clad.tile(std("#83735f",.3),{color:"#83735f",grout:"#574b3d",size:[900,900],joint:4,bond:0,vary:.06,gloss:.35}),marble:clad.tile(std("#cfc8bb",.35),{color:"#cfc8bb",grout:"#a39c8f",size:[1200,600],joint:4,bond:0,vary:.05,gloss:.3}),chequer:over(clad.tile(std("#d8d5cd",.3),{color:"#d8d5cd",grout:"#77736c",size:[600,600],joint:3,bond:0,vary:.03,gloss:.35}),"chequer","outgoingLight*=mix(1.,.10,step(.5,fract((floor(hkPos.x/.6)+floor(hkPos.z/.6))*.5)));"),
    strip:clad.tile(std("#c9b193",.6),{color:"#c9b193",grout:"#7d6b56",size:[1200,420],joint:6,bond:.5,vary:.08,gloss:.12}),strip2:clad.tile(std("#4b4742",.6),{color:"#4b4742",grout:"#2a2825",size:[1200,420],joint:6,bond:.5,vary:.1,gloss:.15}),
    light:clad.tile(std("#d9d3c8",.7),{color:"#d9d3c8",grout:"#8f897e",size:[1500,900],joint:9,bond:0,vary:.05,gloss:.08,uv:true}),
    glass:clad.glass(std("#a9c8bd",.05,.05,{transparent:true,opacity:.13,depthWrite:false,side:T.DoubleSide}),{sky:"#c4d9d2",up:"#a2bdb6",town:"#6f857d",mirror:.22,pane:[1.62,9],joint:16,line:"#5d8f7b",uv:true}),
    edge:std("#8fb3a6",.25,.1),chrome:std("#c4c8ca",.3,.7),bamboo:over(lit("#a97c55","#8d5c34",.18),"strips","float s=fract(vUv.x/.09),w=fwidth(vUv.x/.09);outgoingLight*=mix(.72+.42*smoothstep(.0,.35,s)*(1.-smoothstep(.7,1.,s)),1.,smoothstep(.3,.9,w));"),blind:clad.metal(std("#d8d6c9",.8),{sky:"#d8d6c9",town:"#cbc8ba",panel:[1.33,9],joint:30,line:"#8b897e",matte:1,uv:true}),
    water:std("#1c2a2b",.08,.2),pebble:std("#3a3937",.9),timber:clad.tile(std("#6b5a4c",.85),{color:"#6b5a4c",second:"#5c4d41",share:.4,grout:"#2f2822",size:[2400,140],joint:7,bond:.4,vary:.14,gloss:.02}),brown:clad.tile(std("#8a7a6a",.8),{color:"#8a7a6a",grout:"#5a4f45",size:[600,300],joint:6,bond:.5,vary:.1}),soil:std("#4a4036",1),fan:std("#5d6163",.7,.3)};
  c.bamboo.defines={...c.bamboo.defines,USE_UV:""};
  // lettering on a wall: one line, squeezed to its measured length
  const word=(g,w,u0,u1,y0,y1,d,text,color,{font=sans,weight=500,glow=.35,space=0}={})=>{const H=128,W=Math.min(2048,Math.round(H*(u1-u0)/(y1-y0)));return pic(g,w,u0,u1,y0,y1,d,W,H,(x,W_,H_)=>{x.font=`${weight} ${H_*.86}px ${font}`;x.textBaseline="middle";x.textAlign="center";x.fillStyle=color;if(space)x.letterSpacing=space*H_+"px";x.translate(W_/2,H_*.54);x.scale(Math.min(1.6,W_*.97/x.measureText(text).width),1);x.fillText(text,0,0);},{transparent:true,depthWrite:false,alphaTest:.05,emissive:"#ffffff",emissiveIntensity:glow});};
  const lamp=(g,a,y,t,r=.09)=>flat(g,c.bulb,range(8,i=>[a+r*Math.cos(i*Math.PI/4),t+r*Math.sin(i*Math.PI/4)]),y,false);
  // the grey-green patch fittings that hold the shop glass
  const spider=(g,w,u,y,d)=>{for(const s of [-1,1])beam(g,c.chrome,w.at(u-.14,y+s*.10,d+.03),w.at(u+.14,y-s*.10,d+.03),.035);};

  // ---- a shop to look into: floor, back wall with shelves and goods, side walls, ceiling with lamps, a table.
  const GOODS=[["#e8e2d6","#cbbfae","#8f8272","#b7a68e"],["#2e2d2e","#6b6764","#d8d2c8","#8d3a34"],["#efe9e0","#c9a9a0","#8c5d5a","#54646c"],["#31465c","#c3cdd2","#e7e3da","#7b8a72"],["#c7b083","#ede5d2","#5a4a3a","#9c8a6a"]].map(s=>s.map(x=>std(x,.85)));
  function shop(w,u0,u1,{y=0,top=3.5,deep=4,wallM=c.pale,kind=0,open=false,front=0}={}){
    const g=inside,at=(u,v,d)=>w.at(u,v,front-d),tones=GOODS[kind%GOODS.length],q=(m,...p)=>face(g,m,p),mid=(u0+u1)/2;
    q(c.marble,at(u0,y+.05,0),at(u1,y+.05,0),at(u1,y+.05,deep),at(u0,y+.05,deep));q(c.ceil,at(u0,y+top,deep),at(u1,y+top,deep),at(u1,y+top,0),at(u0,y+top,0));
    q(wallM,at(u0,y,deep),at(u1,y,deep),at(u1,y+top,deep),at(u0,y+top,deep));q(wallM,at(u0,y,0),at(u0,y,deep),at(u0,y+top,deep),at(u0,y+top,0));q(wallM,at(u1,y,deep),at(u1,y,0),at(u1,y+top,0),at(u1,y+top,deep));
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
  const screen=(g,w,a,b,y0,y1,step=1.62,d=0)=>{w.pane(g,c.glass,a,b,y0,y1,d,(t,y)=>[t-a,y]);w.bar(g,c.frame,a,b,y0,y0+.07,d-.06,d+.05,false);const n=Math.max(1,Math.round((b-a)/step));for(let i=0;i<=n;i++){const u=a+(b-a)*i/n;w.bar(g,c.edge,Math.max(a,u-.012),Math.min(b,u+.012),y0,y1,d-.03,d+.012,true,false);if(i&&i<n)for(const y of [y0+.45,(y0+y1)/2,y1-.35])spider(g,w,u,y,d);}};

  // ==== Nathan Road (2021-09): the shop under the box, glass boxes on both sides of the entrance, the pale stone foot.
  const L0=wall([-4.35,7.7],[-5.85,.3]);
  L0.bar(corner,c.wood,0,L0.L,3.55,4.4,-.5,-.02);for(let u=.06;u<L0.L;u+=.11)L0.bar(corner,c.dark,u,u+.035,3.58,4.38,-.02,-.012,false,false);L0.bar(corner,c.cove,0,L0.L,3.5,3.55,-.4,-.05,false);
  word(corner,L0,3.75,5.75,3.78,4.2,.02,"LACOSTE","#f5f5f0",{weight:600,glow:.7});
  screen(corner,L0,0,1.55,0,3.5);screen(corner,L0,4.15,L0.L,0,3.5);L0.pane(corner,c.white,.15,1.5,2.35,3.4,-.12);L0.pane(corner,c.white,4.3,L0.L-.15,2.35,3.4,-.12);L0.pane(corner,c.white,4.3,L0.L-.15,.1,2.3,-1.3);
  L0.bar(corner,c.dark,1.6,1.8,0,3.5,-.4,.03);L0.bar(corner,c.dark,3.95,4.1,0,3.5,-.4,.03);L0.bar(corner,c.dark,1.6,4.1,2.75,3.5,-.4,.03);L0.bar(corner,c.chrome,2.0,2.05,.9,1.7,-.3,-.24);
  figure(L0,5,.12,-.7,GOODS[3]);figure(L0,5.8,.12,-.8,GOODS[1]);figure(L0,6.6,.12,-.7,GOODS[2]);L0.bar(corner,c.pale,4.4,L0.L-.2,0,.12,-1.25,-.2);
  shop(L0,.1,L0.L-.1,{deep:7.6,top:3.5,kind:3,front:-1.35});
  // the sides of that shop: glass along Granville Road and along the passage, its head slanting back to the wall
  const Ls=wall([-5.85,.3],[0,.25]),Lp=wall([5,8.35],[-4.6,8.35]);screen(corner,Ls,0,Ls.L,0,4.3);
  screen(corner,Lp,0,Lp.L,0,3.75,2.4);face(corner,c.glass,[Lp.at(0,3.75),Lp.at(Lp.L,3.75),Lp.at(Lp.L,4.45,-.5),Lp.at(0,4.45,-.5)]);for(let u=0;u<=Lp.L+.01;u+=Lp.L/6)beam(corner,c.chrome,Lp.at(u,3.72),Lp.at(u,4.45,-.5),.07);
  word(corner,Lp,6.2,8.6,2.95,3.45,.03,"LACOSTE","#f4f6f4",{weight:600,glow:.4});for(let i=0;i<4;i++)figure(Lp,1.4+i*1.6,.1,-.55,GOODS[(i*2+1)%5]);
  // the other side: the stone foot in pale slabs, a glass corner before it
  N1.pane(corner,c.light,0,N1.L,0,4.15,.10,(t,y)=>[t,y]);N1.bar(corner,M.steel,0,N1.L,4.12,4.2,.02,.16);
  word(corner,N1,7.2,8.55,2.35,2.75,.16,"OMEGA","#6e5a45",{font:'"Times New Roman",Georgia,serif',weight:600,glow:.05});
  for(const [a,b] of [[.7,3.1],[3.9,6.4]]){N1.bar(corner,c.frame,a-.08,b+.08,.55,3.2,.05,.14);N1.pane(corner,M.shopfront,a,b,.62,3.12,.18);}
  const Of=wall([-4.35,16.3],[-4.35,13.75]),Op=wall([-4.35,13.75],[5,13.75]);screen(corner,Of,0,Of.L,0,3.75,1.3);screen(corner,Op,0,Op.L,0,3.75,2.4);
  for(const w of [Of,Op])face(corner,c.glass,[w.at(0,3.75),w.at(w.L,3.75),w.at(w.L,4.45,-.55),w.at(0,4.45,-.55)]);for(let u=0;u<=Op.L+.01;u+=Op.L/6)beam(corner,c.chrome,Op.at(u,3.72),Op.at(u,4.45,-.55),.07);
  Of.bar(corner,c.light,.25,2.35,0,.10,-1.2,-.1);for(const u of [.45,1.35])Of.bar(corner,std("#3f625c",.4),u,u+.75,.1,1.02,-1,-.35);Of.pane(corner,c.cream,.2,2.4,.1,3.6,-1.15);for(let u=.25;u<2.35;u+=.13)Of.bar(corner,c.wood,u,u+.05,.1,3.6,-1.14,-1.08,true,false);
  for(const u of [1.2,3.9,6.6]){Op.bar(corner,c.light,u,u+.6,.05,3.5,-.6,-.2);Op.bar(corner,c.cream,u+.7,u+2.3,.05,1.0,-.75,-.3);Op.pane(corner,c.cream,u+.6,u+2.7,1.0,3.4,-.5);}word(corner,Op,3.4,4.9,3.0,3.35,.03,"OMEGA","#8d765a",{font:'"Times New Roman",Georgia,serif',weight:600,glow:.15});
  // the porch: lamps in the ceiling, shop window, glass rail and the address over the way in
  for(const a of [.7,2.3,3.9])for(const t of [8.6,10.2,11.9,13.6])lamp(corner,a,9.03,t,.12);
  for(let i=0;i<=4;i++)PB.bar(corner,M.trim,Math.min(PB.L-.04,i*PB.L/4),Math.min(PB.L,i*PB.L/4+.07),5.4,9.05,0,.1,true,false);PB.bar(corner,M.trim,0,PB.L,6.9,6.97,0,.08,false);
  for(const [a,b] of [[.35,1.5],[1.7,3.05],[3.3,4.55],[4.8,5.95]])pic(corner,PB,a,b,5.55,8.1,.03,128,280,(x,w,h)=>cloth(x,0,0,w,h),{emissive:"#ffffff",emissiveIntensity:.3});
  word(corner,PB,1.6,4.8,8.45,8.72,.05,"BEAUTY BAZAAR","#4b4238",{weight:400,glow:.1,space:.18});PB.pane(corner,M.rail,0,PB.L,4.55,5.65,.25);PB.bar(corner,c.chrome,0,PB.L,5.62,5.68,.2,.3,false);
  word(corner,PB,2.45,3.9,3.9,4.12,.06,"彌敦道100","#3a3a38",{font:hei,weight:500,glow:.05});
  pic(corner,KS,.35,KS.L-.3,4.75,8.9,.08,256,380,(x,w,h)=>cloth(x,0,0,w,h),{emissive:"#ffffff",emissiveIntensity:.15});
  // the name on the dark glass of the box, blinds over the louvres (2020-01, 2021-09)
  word(corner,C,2.0,6.6,8.05,8.6,.06,"BEAUTY BAZAAR","#cfd2d0",{weight:300,glow:.35,space:.18});word(corner,C,3.4,5.3,7.62,7.86,.06,"HARVEY NICHOLS","#cfd2d0",{weight:300,glow:.3,space:.12});pic(corner,C,1.5,6.9,6.0,7.25,.05,512,128,(x,w,h)=>cloth(x,0,0,w,h),{emissive:"#ffffff",emissiveIntensity:.3});
  C.pane(corner,c.blind,.1,C.L-.1,14.65,17.05,.05);C.pane(corner,c.blind,.1,2.6,12.9,14.6,.05);C.pane(corner,c.blind,6.6,C.L-.1,12.9,14.6,.05);BAY.pane(corner,c.blind,.1,3.3,13.4,16.4,.05);

  // ==== the passage: strips of light and dark stone, lit shops on both sides, a dark ceiling with lamps.
  const p0=-4.4,p1=24,t0=8.35,t1=13.75;let a=p0;for(let i=0;a<p1;i++){const l=i%2?.28+.22*rnd():.55+.4*rnd(),e=Math.min(p1,a+l);flat(inside,i%2?c.strip2:c.strip,[[a,t0],[e,t0],[e,t1],[a,t1]],.06);a=e;}
  flat(inside,c.dark,[[5,t0],[p1,t0],[p1,t1],[5,t1]],3.75,false);for(let x=6.2;x<p1;x+=2.1){flat(inside,c.cove,[[x,t0+.3],[x+.12,t0+.3],[x+.12,t1-.3],[x,t1-.3]],3.74,false);for(const t of [9.6,11.05,12.5])lamp(inside,x+1.05,3.74,t,.1);}
  const PL=wall([5,13.75],[p1,13.75]),PR=wall([p1,8.35],[5,8.35]);
  for(const [w,kinds] of [[PL,[4,2,0]],[PR,[1,3,4]]])kinds.forEach((kind,i)=>{const n=w.L/3,u=i*n;screen(inside,w,u+.25,u+n-.25,0,3.1);w.bar(inside,i%2?c.light:c.dark,u,u+.25,0,3.75,-.3,.02);w.bar(inside,i%2?c.light:c.dark,u+n-.25,u+n,0,3.75,-.3,.02);w.bar(inside,i%2?c.wood:c.light,u+.25,u+n-.25,3.1,3.75,-.3,.02);shop(w,u+.25,u+n-.25,{deep:4,top:3.1,kind,front:-.3});});

  // ==== the hall behind (2020-01): white ceilings in curved sheets with warm coves, a pair of escalators, shops on each level. Its plan is inferred.
  const H0=24,H1=47,W0=7.2,W1=20.5,LV=[0,5.2,10.4],HT=15.4;
  flat(inside,c.floor,[[H0,W0],[H1,W0],[H1,W1],[H0,W1]],.06);flat(inside,c.ceil,[[H0,W0],[H1,W0],[H1,W1],[H0,W1]],HT,false);
  const hall=[[wall([H1,W0],[H0,W0]),2.6],[wall([H0,W1],[H1,W1]),2.6],[wall([H1,W1],[H1,W0]),2.2],[wall([H0,W0],[H0,W1]),1.2]];
  hall.forEach(([w,out],j)=>LV.forEach((y,i)=>{const top=(LV[i+1]??HT),n=Math.max(2,Math.round(w.L/5.8));
    for(let s=0;s<n;s++){const u=s*w.L/n,e=(s+1)*w.L/n;if(j===3&&i===0&&u<t1-W0&&e>t0-W0){w.pane(inside,c.pale,u,Math.max(u,t0-W0),0,top);w.pane(inside,c.pale,Math.min(e,t1-W0),e,0,top);w.pane(inside,c.pale,Math.max(u,t0-W0),Math.min(e,t1-W0),3.75,top);continue;}
      w.bar(inside,c.pale,u,u+.3,y,top,-.3,.02);w.bar(inside,[c.wood,c.white,c.board][(s+i+j)%3],u+.3,e,y+3.2,top,-.3,.05);shop(w,u+.3,e,{y,top:3.2,deep:3.2,kind:(s*2+i+j)%5,front:-.3});if((s+i)%2)w.pane(inside,c.glass,u+.3,e,y,y+3.2,-.02);w.bar(inside,c.cove,u+.3,e,y+3.14,y+3.2,-.2,.02,false);}
    if(i){ // the gallery in front of the shops, its white edge lit from below, a glass rail
      w.bar(inside,c.white,0,w.L,y-.75,y,-.1,out);w.bar(inside,c.cove,0,w.L,y-.80,y-.75,out-.5,out-.2,false);w.pane(inside,M.rail,0,w.L,y,y+1.1,out-.06);w.bar(inside,c.chrome,0,w.L,y+1.08,y+1.14,out-.1,out-.02,false);}}));
  hall[0][0].bar(inside,c.dark,6.05,11.4,3.2,4.7,0,.08);word(inside,hall[0][0],7,10.4,3.5,4.4,.10,"TISSOT","#f3f3f0",{weight:700,glow:.8});
  // hanging sheets of the ceiling: two bows with a light line along the edge
  for(const [t,y,r] of [[9.4,13.6,2],[17.4,14.2,3]]){const q=range(17,i=>{const x=i/16;return [H0+2+x*(H1-H0-4),t+r*Math.sin(x*Math.PI)*(t<12?1:-1)*.8];}),side=t<12?W0+.2:W1-.2;for(let i=0;i<16;i++)flat(inside,c.white,[[q[i][0],side],q[i],q[i+1],[q[i+1][0],side]],y,false);
    run(t<12?q:[...q].reverse(),w=>{w.pane(inside,c.white,0,w.L,y,y+.45);w.bar(inside,c.cove,0,w.L,y+.45,y+.52,-.1,.03,false);});}
  for(let x=H0+2;x<H1;x+=2.4)for(const t of [9,12,15.6])lamp(inside,x,HT-.02,t,.12);
  const lift=(o,a,y,t)=>{const e=window.HK_PROPS.escalator({hk,angle:30,...o});e.position.set(13-t,y,49-a);e.rotation.y=Math.PI/2;inside.add(e);e.traverse(q=>{const p=q.isMesh&&!q.isInstancedMesh&&q.geometry.attributes.position;if(p)for(let i=0;i<p.count;i++)if(p.getY(i)<-.03)p.setY(i,-.03);});};
  lift({rise:5.17,flights:2,gap:.25,directions:["up","down"],light:"skirt",skirt:"#8a8c8b",panel:"#4a4846"},30.5,.03,12.2);

  // ==== Granville Road, west to east (2020-11, 2025-07). Under the pale frame: shop windows between dark frames.
  const row=(w,u0,u1,{top=3.6,kind=0,sill=.12,head=c.dark,deep=3.6,door=true})=>{const g=street,m=(u0+u1)/2;screen(g,w,u0,door?m-.8:u1,sill,top,1.5);if(door){screen(g,w,m+.8,u1,sill,top,1.5);w.bar(g,c.frame,m-.8,m+.8,2.45,2.55,-.08,.04);w.pane(g,c.glass,m-.8,m+.8,2.55,top);}
    w.bar(g,c.frame,u0-.09,u0,0,top,-.1,.06);w.bar(g,c.frame,u1,u1+.09,0,top,-.1,.06);w.bar(g,head,u0-.09,u1+.09,top,4.33,-.1,.12);w.bar(g,c.cove,u0,u1,top-.05,top,-.3,-.05,false);shop(w,u0,u1,{deep,top,kind,front:-.12});if(u1-u0>4){figure(w,u0+.6,.12,-.6,GOODS[(kind+1)%5]);figure(w,u1-.6,.12,-.6,GOODS[(kind+2)%5]);}};
  const SH=[[1.3,5.5,2],[6.3,10.6,4],[11.4,15.8,0],[16.6,21.2,3],[22.3,27.2,1],[28,32.6,4],[33.4,36.4,2],[37.2,42.4,0],[43.2,46.6,3]];
  let last=0;for(const [u0,u1,kind] of SH){S.bar(street,u0<G1?M.trim:c.light,last,u0-.09,0,4.4,-.2,.08);row(S,u0,u1,{kind,top:u0<G1?3.5:3.2+.3*(kind%2),head:u0<G1?M.pale:[c.dark,c.wood,M.steel][kind%3],door:kind!==2});last=u1+.09;}
  S.bar(street,c.light,last,47.6,0,4.4,-.2,.08);
  // a roller shutter and a steel door for goods, then the light grey run up to the car-park sign
  S.bar(street,M.vent,47.6,51.6,0,3.7,-.35,-.3);S.bar(street,c.light,47.6,S.L,3.7,4.4,-.35,.08);S.bar(street,c.light,51.6,52.2,0,3.7,-.35,.08);S.bar(street,M.steel,52.2,53.4,0,3.7,-.2,0);S.bar(street,c.light,53.4,S.L,0,3.7,-.3,.08);
  // the way down for cars, dark, with its lit sign (2025-07: green figures over a yellow and a red panel; the figures change and are left out)
  {const w=Xl;w.bar(street,c.light,0,.9,0,4.6,-.3,.08);w.bar(street,c.light,6.6,8.25,0,4.6,-.3,.08);w.bar(street,c.dark,.9,6.6,3.6,4.6,-.3,.08);const at=(u,y,d)=>w.at(u,y,-d);face(street,c.dark,[at(.94,0,7),at(6.56,0,7),at(6.56,3.6,7),at(.94,3.6,7)]);face(street,M.paving,[at(.94,.06,0),at(6.56,.06,0),at(6.56,.06,7),at(.94,.06,7)]);face(street,c.white,[at(.94,0,0),at(.94,0,7),at(.94,3.6,7),at(.94,3.6,0)]);face(street,c.white,[at(6.56,0,7),at(6.56,0,0),at(6.56,3.6,0),at(6.56,3.6,7)]);face(street,c.ceil,[at(.94,3.6,7),at(6.56,3.6,7),at(6.56,3.6,0),at(.94,3.6,0)]);
    pic(street,w,6.75,8.1,.5,4.4,.12,150,430,(x,W,H)=>{x.fillStyle="#f0f1ec";x.fillRect(0,0,W,H);x.fillStyle="#b8322c";x.fillRect(0,0,W,H*.1);x.fillStyle="#101411";x.fillRect(W*.05,H*.12,W*.9,H*.24);x.fillStyle="#37c26a";for(let i=0;i<3;i++)x.fillRect(W*.14,H*(.15+.07*i),W*.4,H*.035);x.fillStyle="#2c8a6a";x.fillRect(W*.05,H*.4,W*.9,H*.14);x.fillStyle="#c9432f";x.fillRect(W*.05,H*.57,W*.9,H*.24);x.fillStyle="#fff";x.font=`700 ${H*.16}px ${sans}`;x.textAlign="center";x.textBaseline="middle";x.fillText("P",W*.5,H*.7);},{emissive:"#ffffff",emissiveIntensity:.35});}
  // black glazed tiles with posters in their own frames and one deep window (2025-07)
  const poster=(w,u0,u1,y0,y1,i)=>{w.bar(street,c.dark,u0-.06,u1+.06,y0-.06,y1+.06,0,.07);pic(street,w,u0,u1,y0,y1,.12,128,Math.round(128*(y1-y0)/(u1-u0)),(x,W,H)=>{x.fillStyle="#efe7d8";x.fillRect(0,0,W,H);x.fillStyle=i%2?"#c9803c":"#b9683a";x.fillRect(i%2?0:W*.62,0,W*.38,H);x.fillStyle="#7d8f86";x.beginPath();x.ellipse(W*(i%2?.62:.36),H*.42,W*.2,H*.13,.4,0,7);x.fill();x.fillStyle="rgba(60,45,35,.6)";x.fillRect(W*.2,H*.78,W*.5,H*.02);x.fillRect(W*.2,H*.82,W*.34,H*.015);},{emissive:"#ffffff",emissiveIntensity:.2});};
  [[14.6,17,.5,3.9],[11.6,14,.5,3.9]].forEach(([u0,u1,a,b],i)=>poster(Q,u0,u1,a,b,i));poster(Xb,12.1,14.7,.5,3.9,2);poster(Xb,15.1,17.6,.5,3.9,3);
  Q.bar(street,c.frame,3,8.6,.1,3.6,.0,.1);for(const [a,b,m] of [[3.15,4.6,c.cream],[4.75,6.9,null],[7.05,8.45,c.cream]]){Q.pane(street,m??M.shopfront,a,b,.2,3.5,.15);if(m)for(let i=0;i<3;i++){Q.bar(street,c.wood,a,b,.85+i*.75,.88+i*.75,.15,.27);for(let u=a+.1;u<b-.2;u+=.3)Q.bar(street,GOODS[4][(i+Math.round(u*3))%4],u,u+.17,.88+i*.75,1.1+i*.75+.12*rnd(),.16,.25);}}
  // banners set square to the wall, a lamp on an arm over each
  for(const a of [58.4,67.9,77.5,87.2,96.6]){const F=wall([a,.1],[a,-1.35]),G=wall([a+.12,-1.35],[a+.12,.1]);for(const w of [F,G])pic(street,w,.2,1.35,5.2,9.95,.0,96,400,(x,W,H)=>{x.fillStyle="#1f4a3c";x.fillRect(0,0,W,H);x.fillStyle="#d8c79a";x.fillRect(W*.2,H*.06,W*.6,H*.03);for(let i=0;i<4;i++){x.fillStyle=["#e6ddc8","#7f9484","#c6a05a","#dcd8cc"][i];x.fillRect(W*.16,H*(.16+.2*i),W*.68,H*(.09+.03*(i%2)));}});
    for(const y of [5.15,10])F.bar(street,c.frame,0,1.4,y-.03,y+.03,-.14,.02);F.bar(street,c.frame,.5,1.0,10.35,10.5,-.2,.08);}
  {const w=wall([99.4,.1],[102.2,.1]);pic(street,w,.35,2.45,.45,3.75,.05,200,320,(x,W,H)=>{x.fillStyle="#f4eedf";x.fillRect(0,0,W,H);for(let i=0;i<4;i++){x.fillStyle=["#c9803c","#8c4f2a","#d8b98a","#a8683a"][i];x.beginPath();x.arc(W*(.35+.3*(i%2)),H*(.34+.14*i),W*.17,0,7);x.fill();}x.fillStyle="#6b4a34";x.fillRect(W*.2,H*.08,W*.6,H*.025);x.fillRect(W*.3,H*.13,W*.4,H*.02);},{emissive:"#ffffff",emissiveIntensity:.4});}
  // the storeys over the shops: name on dark glass, lit pictures, bamboo strips behind the glass, three characters (2020-11)
  word(street,CS,1.7,CS.L,8.0,8.75,.24,"BEAUTY BA","#d8d6cc",{weight:400,glow:.4,space:.2});word(street,S,.35,2.35,8.0,8.75,.36,"ZAAR","#d8d6cc",{weight:400,glow:.4,space:.2});word(street,CS,3.5,6,6.15,6.5,.24,"HARVEY NICHOLS","#d8d6cc",{weight:400,glow:.35,space:.12});
  for(const [u,y0,y1] of [[0,12.7,14.55],[0,14.65,17]])S.pane(street,c.bamboo,u,13,y0,y1,.045);CS.pane(street,c.bamboo,2.95,CS.L-.05,12.9,17,.05);S.pane(street,M.blade,4.1,13,17.05,18,.05);
  for(const [t,u] of [["鮨",1.9],["千",4.85],["寿",7.75]])pic(street,S,u-.6,u+.6,14.75,15.95,.36,160,160,(x,W,H)=>{x.font=`600 ${H*.92}px "Kaiti TC","BiauKai","DFKai-SB","Songti TC",serif`;x.textAlign="center";x.textBaseline="middle";x.fillStyle="#fbf3dc";x.fillText(t,W/2,H*.54);},{transparent:true,depthWrite:false,alphaTest:.05,emissive:"#ffffff",emissiveIntensity:1.1});
  for(let i=0;i<4;i++)pic(street,S,4.3+i*4.4,7.05+i*4.4,5.3,9.6,.03,180,280,(x,W,H)=>{x.fillStyle="#f1ebe2";x.fillRect(0,0,W,H);cloth(x,0,H*.2,W,H*.8);},{emissive:"#ffffff",emissiveIntensity:.45});for(let i=0;i<9;i++)S.bar(street,c.bulb,13.5+i*.92,13.62+i*.92,16.2+.5*(i%2),16.28+.5*(i%2),.01,.03);
  // floodlights standing on the ledges below the lattice (2020-11)
  for(const [w,n] of [[k.S,8],[wall([0,16.49],[0,0]),3]])for(const y of [36.05,80.6])for(let i=0;i<n;i++){const u=(i+.5)*w.L/n;w.bar(lattice,c.chrome,u-.12,u+.12,y-.2,y+.05,.3,.5);beam(lattice,M.steel,w.at(u,y-.25,.2),w.at(u,y+.1,.36),.05);}

  // ==== Carnarvon Road: a curved shop window, the pale portal, a black and white floor and the way up (2025-07, 2020-01).
  run(curve,(w,i,s)=>{if(i<4||i>9){w.pane(annex,c.glass,0,w.L,0,4.3,0,(t,y)=>[t+s,y]);w.bar(annex,c.edge,-.01,.01,0,4.3,-.1,.02,true,false);w.bar(annex,c.frame,0,w.L,0,.08,-.08,.04,false);}});
  {const e=wall([99.75,.4],[99.75,3]);screen(annex,e,1.3,e.L,0,4.3);}
  flat(inside,c.chequer,[[86,1.4],[99.7,1.4],...curve,[86,13.1]],.06);flat(inside,c.ceil,[[86,1.4],[99.7,1.4],...curve,[86,13.1]],4.28,false);
  for(let a=88;a<101;a+=1.9)for(const t of [3,5.4,8,10.6])lamp(inside,a,4.27,t,.1);
  {const n=wall([86,13],[103.4,13]),s=wall([99.7,1.4],[86,1.4]),b=wall([86,1.4],[86,13]);n.pane(inside,c.light,0,n.L,0,4.3);for(const [w,u0,u1,kd] of [[s,.4,6.6,1],[s,7,13.4,3],[n,1,5.6,2]]){shop(w,u0,u1,{deep:1.15,top:3.4,kind:kd,front:.02+(w===n?-.02:1.2)});}
    b.pane(inside,c.pale,0,b.L,0,4.3);b.bar(inside,c.dark,.3,5.2,3.1,4.05,0,.1);word(inside,b,.6,4.9,3.32,3.86,.12,"CHOCOOLATE","#f6f4ec",{weight:700,glow:.8});b.bar(inside,c.dark,6,9.6,0,3.4,.0,.04);}
  // the way up runs back into the building from the portal (its foot stands 7 m inside; photograph of 2020-01 gives one flight each way)
  lift({rise:4.2,flights:2,gap:.2,directions:["up","down"],light:"skirt",skirt:"#8a8c8b",panel:"#9fb0ae"},90.6,.03,10.8);
  // the wall of cloths: lamps on arms over the head, frames between the columns; the ladder in the glass slot
  for(const u of [1.6,4.1,6.6,9.1]){beam(annex,M.steel,AD.at(u,37.5),AD.at(u,38.3,1.1),.07);AD.bar(annex,M.steel,u-.28,u+.28,38.2,38.45,1.0,1.4);AD.bar(annex,c.bulb,u-.22,u+.22,38.16,38.2,1.05,1.35,false);}
  for(const u of [.8,AD.L-.02])AD.bar(annex,M.steel,u-.05,u+.03,7.5,37.3,0,.1,true,false);AD.bar(annex,c.light,0,AD.L,0,1.5,0,.16);
  for(const a of [100.9,101.4])for(const t of [1.4,3.9])lamp(annex,a,11.29,t,.14);for(const t of [8,10.5])lamp(annex,103.6,11.29,t,.12);

  // ==== the garden on the sixteenth floor (2011-02, 2015-01): timber deck, clipped hedges, water, steel rails; lamps in the ceiling.
  {const y=109.02,green=window.HK_PROPS.grove({group:garden,seed:"the-one"}),hedge=(a0,t0,a1,t1,h=.75,w=.9,kind="green")=>green.shrubs([P(a0,y+.45,t0),P(a1,y+.45,t1)],{height:h,width:w,kind,seed:Math.round(a0*3+t0)});
    // pale paving along the rails, timber in the middle, planting between: laid out after the orthophoto
    flat(garden,c.light,[[54.4,3.4],[79.4,3.4],[79.4,25.6],[54.4,25.6]],y+.02);flat(garden,c.timber,[[60.5,6.4],[76.4,6.4],[76.4,20],[70.4,20],[66,14.6],[60.5,14.6]],y+.07);
    for(const [t0,t1] of [[15.4,17.6],[19.4,21.8]])for(let i=0;i<8;i++)block(garden,M.pale,60.6+i*.7,60.95+i*.7,t0,t1,y,y+.12,true,false);flat(garden,c.brown,[[1,1.6],[54.4,1.6],[54.4,6],[20,6],[20,8],[5.8,8],[5.8,16],[1,16]],y+.02);
    const bed=(a0,a1,t0,t1,h=.5)=>{block(garden,c.light,a0,a1,t0,t1,y,y+h,false,false);flat(garden,c.soil,[[a0+.12,t0+.12],[a1-.12,t0+.12],[a1-.12,t1-.12],[a0+.12,t1-.12]],y+h-.05);run([[a0,t1],[a0,t0],[a1,t0],[a1,t1],[a0,t1]],w=>w.bar(garden,c.light,0,w.L,y+h-.02,y+h+.04,-.14,.03));};
    for(const [a0,a1,t] of [[3,12.4],[15.6,21],[24.4,29.8],[33,38.6],[42,50.6],[55.2,62],[66,77.5]].map(q=>[...q,1.55])){bed(a0,a1,t,t+1.15);hedge(a0+.4,t+.55,a1-.4,t+.55,.55+.3*rnd(),.95);if(rnd()>.4)hedge(a0+.8,t+.75,a0+2.4,t+.75,1.0,.7,"purple");}
    bed(25,46.4,4.45,4.7,.45);hedge(25.6,4.62,45.8,4.62,.8,.7);bed(77.8,79.2,4,24);hedge(78.5,4.6,78.5,23.4,.9,1.1);for(const [a,t] of [[75,7.6],[71.6,7.4],[62,24],[58,24.2]])green.shrubs([P(a-.35,y,t),P(a+.35,y,t)],{height:1.7,width:1.7,kind:"dark",seed:Math.round(a+t)});
    bed(66.4,69.2,15.6,22.6,.5);hedge(67.8,16.2,67.8,22,1.2,1.7,"striped");bed(70.6,76.4,20.6,23.2,.5);hedge(71.2,21.9,75.8,21.9,1.0,1.5);green.plant("the-one_garden");
    // the pool under the deck with its bed of black pebbles, the raised tank in the open part, rails round both
    const rails=(pts,h=1.05)=>run(pts,w=>{const n=Math.max(1,Math.round(w.L/1.5));w.bar(garden,c.chrome,0,w.L,y+h-.03,y+h+.03,-.03,.03);w.bar(garden,c.chrome,0,w.L,y+.14,y+.17,-.012,.012,false);for(let i=0;i<=n;i++)w.bar(garden,c.chrome,Math.min(w.L-.04,i*w.L/n),Math.min(w.L,i*w.L/n+.04),y,y+h,-.02,.02,true,false);for(let u=.12;u<w.L;u+=.13)w.bar(garden,c.chrome,u,u+.014,y+.16,y+h-.03,-.007,.007,false,false);});
    block(garden,c.pebble,25,46,4.75,5.95,y,y+.2);flat(garden,c.water,[[25.35,4.95],[45.65,4.95],[45.65,5.75],[25.35,5.75]],y+.215);for(const a of [30,38])block(garden,c.white,a,a+.45,5.1,5.6,y,y+1.5);
    block(garden,c.dark,55.6,59.3,7.8,11.5,y,y+.85);flat(garden,c.water,[[55.85,8.05],[59.05,8.05],[59.05,11.25],[55.85,11.25]],y+.92);rails([[60.2,12.4],[60.2,6.9],[55.2,6.9]]);rails([[24.6,6],[24.6,4.5],[46.4,4.5],[46.4,6]]);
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

  root.userData.lamps=[[c.ceil,"#fff0d6",1.0],[c.cove,"#ffdca6",1.5],[c.bulb,"#fff1d6",2.4],[c.cream,"#ffe2b0",.55],[c.pale,"#e8d3b0",.42],[c.white,"#fff4e2",.38],[c.light,"#d9c4a2",.10],[c.marble,"#cbb48f",.22],[c.floor,"#7a6040",.16],[c.strip,"#c9b193",.28],[c.strip2,"#4b4742",.2],[c.chequer,"#d8d5cd",.2],[c.bamboo,"#8d5c34",.40],[c.blind,"#4a4438",.06],[M.soffit,"#c9b48c",.34],[M.portal,"#ffe9c4",.30],[M.clear,"#8f9a92",.05]];

  if(k.studio){const r=window.HK_PROPS.roadside({hk,group:ground,seed:"the-one"});r.fade([[13.6,55],[13.6,-54],[-13.4,-55.2],[-13.4,52]],{surface:"bricks",width:1.2,out:6,y:.01,closed:true,side:-1});r.finish("the-one_fade");}
  root.userData.afterFinish=()=>{
    rooms.finish(root);const aged=window.HK_PROPS.weather({hk});
    aged(M.stone,"stone",{runs:.35,broad:.07,patch:.02,foot:.2});for(const m of [M.ledge,M.lattice,M.frame,M.pale])aged(m,"paint",{runs:.35,broad:.05,foot:0});for(const m of [M.white,M.grey,M.flute])aged(m,"paint",{runs:.14,broad:.04,foot:0});aged(M.mauve,"paint",{runs:.3,broad:.07});aged(M.deck,"paint",{runs:.3,broad:.07,foot:0});
    aged(M.top,"concrete",{runs:0,broad:.3,patch:.12,foot:0});aged(M.paving,"concrete",{runs:0,broad:.25,patch:.1,foot:0});aged(M.pave,"stone",{runs:0,broad:.14,patch:.03,foot:0,salt:0});aged(M.tile,"stone",{runs:.1,broad:.05,patch:0,foot:.2,salt:0});aged(c.light,"stone",{runs:.15,broad:.06,patch:0,foot:.25,salt:0});
    aged.finish(root);
  };
};
