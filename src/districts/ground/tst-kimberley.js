// 金巴利道西端：由彌敦道到加拿分道口以東約 55 米。逐幢照有日期的照片做，主要是 2022-04-09 和 2022-08-31，出處見 studio/districts/tst.md。
// 這一段用自己的座標：u 由彌敦道口沿路向東，v 橫過馬路向北，原點 (0, -358.4)；樓宇的角是地政總署建築物記錄的，路緣和招牌由平差過的照片反算。
// 招牌只寫照片拍到的店名；電話、標誌和廣告畫面不畫，廣告是自畫的占位圖。
(()=>{
const K=(u,v)=>[u*.9762-v*.2169,-358.4-u*.2169-v*.9762],sd=([x,z])=>[-.0678*(x-13)-.9977*(z-200),-.9977*(x-13)+.0678*(z-200)];
const cut=(p,q,...top)=>[...sd(p),...sd(q),...top];
// The road bends a little: its middle lies 2 m north of the line u at Nathan Road and .7 m from u 45 on; kerbs 4.25 m to both sides.
const mid=u=>.7+1.3*Math.min(1.1,Math.max(0,(45-u)/30)),NORTH=4.95,SOUTH=-3.55;
(window.HK_TST_SIDES??={}).kimberley={
cuts:[
  cut([51.2,-362.4],[93,-371.1]),cut([93,-371.1],[105.5,-327.5]),cut([105.5,-327.5],[96.7,-325.1]),cut([51.9,-359.2],[71.4,-363.3]),cut([71.4,-363.3],[93.9,-368]),cut([93.9,-368],[105.5,-327.5]),
  cut([107.9,-374.2],[122.2,-377.2]),cut([122.2,-377.2],[122.4,-376.8]),cut([122.4,-376.8],[125.2,-377.5]),cut([125.2,-377.5],[125.3,-376.9]),cut([125.3,-376.9],[132.7,-378.8]),cut([118.1,-337.7],[107.9,-374.2]),
  cut([90.3,-386.1],[8.5,-370.1]),cut([8.5,-370.1],[-.7,-369.4],14.8),cut([-.7,-369.4],[-.8,-367.4],14.8),cut([-.8,-367.4],[-6.5,-367.1],14.8),
  cut([113.7,-390.9],[102.3,-388.5]),cut([113.5,-390.8],[151.8,-399],5.6)],
make(kit){
  const {front,street,even,letter,rand,pipe}=kit,{flat,facing}=window.HK_TST_PLAN(kit),PI=Math.PI,LATIN={latin:true},pick=a=>a[Math.floor(rand()*a.length)],range=(n,f)=>Array.from({length:n},(_,i)=>f(i));
  // A frame along a wall, seen from the street, whose parts are placed by u; walls that look north have the east on their left. With `false` they are placed from its own left end.
  const on=(u0,v0,u1,v1,m=u0>u1?"turned":"plain")=>{const F=front(...sd(K(u0,v0)),...sd(K(u1,v1))),t=m==="turned"?u=>u0-u:m==="plain"?u=>u-u0:u=>u,two=(a,b)=>m==="turned"?[t(b),t(a)]:[t(a),t(b)],G={F,t,L:F.L};
    for(const k of ["plane","box","window","sign","awning","shop","gate","patch","slope","notices","wall"])G[k]=(a,b,...r)=>F[k](...two(a,b),...r);
    for(const k of ["ac","blade"])G[k]=(u,...r)=>F[k](t(u),...r);
    G.pipe=(p,...r)=>F.pipe(p.map(([u,v,w])=>[t(u),v,w]),...r);G.hole=(a,b,v0,v1,deep=.15)=>{const [u0,u1]=two(a,b);return {u0,u1,v0,v1,deep};};return G;};
  const metal=(c,o={})=>({colour:c,kind:"metal",dirt:.3,...o}),plaster=(c,o={})=>({colour:c,kind:"plaster",dirt:.6,...o}),panel=(c,o={})=>({colour:c,kind:"panel",dirt:.15,...o});
  const pane=(G,a,b,v0,v1,c,w=0,dirt=0)=>G.plane(a,b,v0,v1,w,{kind:"glass",colour:c,dirt,uv:[[0,0],[b-a,0],[b-a,v1-v0],[0,v1-v0]]});
  // Upright blades of a ribbed band; `low` and `high` give its edges, which may run in a curve.
  const ribs=(G,a,b,low,high,w,{step=.42,wide=.16,deep=.14,colour="d9d2c6",ground="9b8f83"}={})=>{const lo=typeof low==="function"?low:()=>low,hi=typeof high==="function"?high:()=>high;
    for(let u=a+step/2;u<b;u+=step)if(hi(u)-lo(u)>.12)G.box(u-wide/2,u+wide/2,lo(u),hi(u),w,w+deep,metal(colour,{skip:"b",dirt:.2}));if(ground)G.plane(a,b,Math.min(lo(a),lo(b)),Math.max(hi(a),hi(b)),w,metal(ground));};
  const ease=(u,a,b)=>{const t=Math.min(1,Math.max(0,(u-a)/(b-a)));return t*t*(3-2*t);};
  // Our own picture for a board whose advertisement changes: fields of colour and a simple shape, no words.
  const ad=(a,b,shape="ring")=>(c,w,h)=>{const g=c.createLinearGradient(0,0,w,h);g.addColorStop(0,a);g.addColorStop(1,b);c.fillStyle=g;c.fillRect(0,0,w,h);c.globalAlpha=.35;c.fillStyle="#fff";c.strokeStyle="#fff";
    if(shape==="ring"){c.lineWidth=h*.06;for(const r of [.18,.3,.42]){c.beginPath();c.arc(w*.35,h*.5,h*r,0,7);c.stroke();}}
    else if(shape==="wave"){for(let i=0;i<4;i++){c.beginPath();c.moveTo(0,h*(.35+i*.17));c.bezierCurveTo(w*.3,h*(.05+i*.2),w*.6,h*(.7+i*.1),w,h*(.2+i*.2));c.lineTo(w,h);c.lineTo(0,h);c.globalAlpha=.12;c.fill();}}
    else if(shape==="bowl"){c.beginPath();c.arc(w*.5,h*.5,Math.min(w,h)*.33,0,7);c.fill();c.globalAlpha=.5;c.fillStyle=a;c.beginPath();c.arc(w*.5,h*.5,Math.min(w,h)*.24,0,7);c.fill();}
    else for(let i=0;i<5;i++)c.fillRect(w*(.08+i*.18),h*(.25+.1*(i%3)),w*.1,h*(.6-.1*(i%3)));c.globalAlpha=1;};
  const board=(G,a,b,v0,v1,art,{w=0,deep=.14,edge="8f8f8a",glow=0}={})=>G.sign(a,b,v0,v1,{w,deep,ground:"8a8a86",edge,glow,draw:art});

  // ==== 香檳大廈 Champagne Court, 16 to 20: pink bands and cream walls over a low podium with boards and small shops (2022-08-31). ====
  const PINK="d39a82",ROSE="e0b09a",CREAM="f3e0c8",STAIN="ead9c2",WOOD=["b0835e","976b4b","bb8d66","85603f"];
  // Seven storeys of windows between two projecting ledges; the western half of the north side is boarded up behind the glass.
  const floors=(G,a,b,{y=9.9,rows=7,h=3.03,every=2.62,cap=true,boarded=()=>false,ac=.6,piers=[],plain=[]})=>{const stops=[[a,a],...piers.concat(plain).filter(([p,q])=>q>a&&p<b).sort((x,y)=>x[0]-y[0]),[b,b]],at=stops.slice(1).flatMap(([q],i)=>{const p=stops[i][1],n=Math.round((q-p)/every);return n>0&&q-p>2.2?range(n,k=>p+(k+.5)*(q-p)/n):[];});
    for(let k=0;k<rows;k++){const v=y+k*h,holes=[];
      for(const u of at){const shut=boarded(u);
        holes.push(G.window(u-.95,u+.95,v+.95,v+2.38,{deep:.16,panes:3,top:rand()<.6?.32:0,frame:shut?pick(["5a4636","6b5641","cfcabd"]):pick(["cfcabd","c3beb0","5a4636","b8b3a6"]),glass:pick(["3b4443","465150","2f3636"]),curtain:shut?null:undefined,bar:.05}));if(shut&&rand()<.88)G.plane(u-.9,u+(rand()<.75?.9:.28),v+1,v+2.33,-.14,{colour:pick(WOOD),kind:"paint",dirt:.7});
        if(rand()<ac*(shut?.25:1))G.ac(u+(rand()<.5?-.42:.42),v+.3,{type:rand()<.7?"window":"split",w:.12});}
      G.wall(a,b,v,v+h,holes,plaster(CREAM,{dirt:.7}));G.box(a,b,v,v+.95,0,.1,plaster(PINK,{skip:"blr",dirt:.8}));G.box(a,b,v+.78,v+.9,.1,.26,plaster(ROSE,{skip:"b"}));G.box(a,b,v+2.4,v+2.52,0,.42,plaster(ROSE,{skip:"b",dirt:.8}));G.plane(a,b,v+2.52,v+h,.03,plaster(PINK,{dirt:.8}));}
    const top=y+rows*h;if(!cap)return;G.box(a,b,top,top+.75,-.25,.12,plaster(PINK,{skip:""}));G.box(a,b,top+.75,top+.87,-.3,.22,plaster(ROSE,{skip:""}));
    for(const [p,q] of piers)G.box(p,q,y,top+.6,0,.5,plaster(PINK,{skip:"b"}));
    for(const [p,q] of plain){G.box(p,q,y,top+1.9,-.3,.16,plaster(CREAM,{skip:"b"}));for(let k=0;k<rows;k++)G.window((p+q)/2-.55,(p+q)/2+.55,y+k*h+1,y+k*h+2.2,{w:.16,deep:.1,panes:2,frame:"6b5641",glass:"3b4443"});G.box(p-.1,q+.1,top+1.9,top+2.05,-.35,.26,plaster(ROSE,{skip:""}));}};
  {
    const T=on(93.7,-11,50.8,-10.5),P=on(93.5,-7.8,50.8,-7.2),E=on(96.3,-53,93.7,-11,false),Q=on(96.3,-53,93.5,-7.8,false);
    const N={boarded:u=>u<78,piers:[[75.9,76.6],[92.9,93.7]],plain:[[81.9,85.2]]};floors(T,50.8,93.7,{...N,y:12.93,rows:6});floors(T,70.2,93.7,{...N,rows:1,cap:false});
    // Below them the west half has one more storey in cream, the east one more in pink (2022-08-31).
    T.plane(50.8,70.2,7.5,12.93,0,plaster(STAIN,{dirt:1}));T.plane(70.2,93.7,7.5,9.9,0,plaster(PINK,{dirt:1}));T.box(50.8,70.2,12.5,12.7,0,.75,plaster("8d7d68",{skip:"b"}));T.box(70.2,93.7,9.7,9.92,0,.5,plaster(ROSE,{skip:"b"}));
    for(const [a,b] of [[52,53.9],[55.4,56.9],[58.6,59.8],[61,63.4],[64.3,66.6]]){T.window(a,b,10,11.75,{w:.05,deep:.03,panes:3,top:.3,frame:"5a4636",glass:"4a4d49",curtain:null});if(rand()<.7)T.plane(a+.05,b-.05,10.05,11.7,.045,{colour:pick(WOOD),kind:"paint",dirt:.7});}
    // Yellow canvas on a timber frame over the boards (2022-08-31).
    for(let u=66.8,i=0;u<76;u+=1.9,i++){T.box(u-.06,u+.06,8.2,9.9,1.5,1.62,{colour:"b98a55",kind:"paint",skip:""});T.F.slab([[T.t(u+1.9),8.3],[T.t(u),8.3+.1*(i%2)],[T.t(u),9.1],[T.t(u+1.9),9.0+.12*(i%3)]],1.4,1.5,{colour:"cbb27c",kind:"cloth",dirt:.6});}T.box(66.7,76.1,9.8,9.92,1.45,1.6,{colour:"b98a55",kind:"paint",skip:""});
    // The name of the house on the parapet, written from right to left.
    T.sign(57.1,67.1,31.75,33.55,{w:.1,deep:.3,ground:"d9b3a0",edge:"c4917c",lines:[["廈大檳香",.5,.42,.5,"#a8433a",{kai:true,gap:.2}],["CHAMPAGNE COURT",.5,.84,.14,"#a8433a",LATIN]]});
    // East side, along Carnarvon Road (2020-12-29, 2022-04-09).
    const el=E.L;floors(E,0,el,{piers:[[0,.6],[13,13.6],[27.4,28],[el-.7,el]],ac:.85});E.plane(0,el,7.5,9.9,0,plaster(PINK,{dirt:1}));
    for(let u=1.5;u<el-2;u+=3.1){if(rand()<.7)E.window(u,u+1.7,8.2,9.7,{w:.05,deep:.03,panes:3,frame:"cfcabd"});if(rand()<.6)E.ac(u+2.4,8.3,{type:"split"});}

    // Podium, north: cream upstand with three great boards and a blank black one, then the awnings of the inn at the corner.
    P.plane(50.8,77,4.25,7.5,.03,plaster(STAIN,{dirt:1.2}));P.plane(77,93.5,4.6,7.5,0,plaster(PINK,{dirt:1}));P.box(50.8,77,7.3,7.62,-.3,.18,plaster(CREAM,{skip:"b",dirt:1}));P.box(50.8,71,4.15,4.42,0,.55,plaster(CREAM,{skip:"b",dirt:1}));
    board(P,50.6,56.2,4.95,7.55,ad("#6c6964","#cfccc5","ring"),{w:.05,deep:.2});board(P,57,64.8,5.05,7.9,ad("#7d7780","#b3adb0","ring"),{w:.05,deep:.25});board(P,65.6,70.3,5.05,7.65,ad("#6d5a45","#b9a58a","bars"),{w:.05,deep:.2});
    P.sign(71,76.3,4.9,7.3,{w:.05,deep:.2,ground:"1c1d1f",edge:"2b2c2e",lines:[]});board(P,76.6,82.2,4.2,7.0,ad("#0f8a4c","#7fcf6a","wave"),{w:.05,deep:.25,edge:"d0d0ca"});
    for(const u of [53.4,60,63,68,79.5]){P.pipe([[u,7.6,.1],[u,7.85,.9]],.025,metal("4a4a48"));P.box(u-.16,u+.16,7.72,7.9,.85,1.1,metal("3b3c3d",{skip:""}));}
    // WATCH BEAT: dark stone and a wide warm window.
    const ground=[],cell=(...q)=>{const s=P.shop(...q);ground.push(s);return s;};
    cell(52.7,57.1,{top:2.75,type:"glass",frame:"2a211b",panes:3,room:"e2b876",sells:"jewels",goods:.9,inside:2.2,lit:1.1,floor:"8c7a5e"});
    P.plane(51.4,52.7,0,3.05,.03,{colour:"3b2a22",kind:"stone",dirt:.1});P.plane(57.1,58.8,0,3.05,.03,{colour:"4a342a",kind:"stone",dirt:.1});P.plane(57.5,58.4,.9,2.1,.05,{colour:"cbbfae",kind:"glass"});P.plane(52.7,57.1,2.75,3.05,.03,{colour:"2a211b",kind:"stone"});
    P.box(51.3,58.6,3.05,4.0,0,.95,{colour:"17181a",kind:"metal",skip:"b",dirt:.1});P.sign(51.6,58.3,3.12,3.94,{w:.95,deep:.03,ground:"17181a",glow:.35,lines:[["WATCH BEAT",.5,.53,.46,"#f3f2ee",{latin:true,weight:700}]]});
    P.pipe([[51.1,0,.12],[51.1,4.2,.12]],.07,plaster("bdb7a8"));P.pipe([[50.95,0,.3],[50.95,3.9,.3]],.05,plaster("c9c3b4"));
    // Entrance of block B: two steps, a board under the ceiling, stalls on both sides.
    ground.push(P.hole(58.8,63.4,0,4.15,.25));
    {const I=on(63.4,-10.6,58.8,-10.6);I.plane(58.8,63.4,0,4.15,0,{colour:"6b6256",kind:"room",light:.8,dirt:.5});I.box(58.9,60.7,0,2.7,0,.05,{colour:"6d6f6f",kind:"shutter",skip:"b"});P.slope(58.8,63.4,4.12,0,4.12,-3.4,{colour:"4a4640",kind:"plaster"});
      for(const [a,b] of [[-3.4,58.8],[-3.4,63.34]])P.box(b-.02,b+.02,0,4.15,a,0,plaster("8d8478",{skip:"b"}));flat([K(58.8,-7.2),K(63.4,-7.2),K(63.4,-10.6),K(58.8,-10.6)],.17,{colour:"9a968c",kind:"tile",dirt:.4});P.box(58.8,63.4,0,.17,-.3,.02,{colour:"8f8b82",kind:"stone",skip:"b"});
      for(const u of [59.6,61,62.4])P.box(u-.5,u+.5,3.98,4.05,-1.9,-1.75,{colour:"f1efe2",kind:"lamp",skip:"u"});
      // What the stall by the door sells, in crates and on racks (2022-03-30, 2022-08-31).
      for(const [a,b,v0,v1,c] of [[59,60.4,.17,.75,"9f2f2c"],[60.5,61.2,.17,.6,"8c2a2a"],[59,60.2,.75,1.35,"c8b48c"],[62.6,63.2,.17,1.5,"5b5e60"]])P.box(a,b,v0,v1,-1.3,-.55,{colour:c,kind:v0>.5?"goods":"paint",skip:"b",dirt:.5});
      P.plane(58.95,60.6,1.4,2.6,-.9,{colour:"b9a27a",kind:"goods"});}
    P.sign(58.9,63.3,3.2,4.1,{w:-.7,deep:.1,ground:"e6e3da",edge:"b9b4a6",lines:[["香檳大廈\"B\"座",.5,.24,.36,"#b1322c",{kai:true}],["CHAMPAGNE COURT \"B\"",.5,.58,.22,"#2a2a2c",LATIN],["金巴利道16號  NO.16 KIMBERLEY ROAD",.5,.85,.17,"#2a2a2c"]]});
    // KOE, set back under the canopy: cream board with green letters, pink piers, a green-grey shutter.
    ground.push(P.hole(63.4,70.6,0,4.15,.2));
    {const I=on(70.6,-8.9,63.4,-9.7),s=I.shop(65.1,69.6,{top:3.05,type:"shutter",colour:"66736a"});I.wall(63.4,70.6,0,4.2,[s],{colour:"cf9f9c",kind:"plaster",dirt:.35});I.box(63.7,70.4,3.08,4.15,0,.14,panel("cbbf9b",{skip:"b"}));I.sign(65.8,68.2,3.2,4.05,{w:.14,deep:.04,ground:null,lines:[["KOE",.5,.56,.72,"#4f8a3c",{latin:true,weight:900}]]});I.sign(63.75,64.9,2.0,2.5,{w:.01,deep:.03,ground:null,lines:[["KOE",.5,.5,.8,"#4f8a3c",{latin:true,weight:900}]]});
      P.slope(63.4,70.6,4.12,0,4.12,-2.5,{colour:"b9b0a0",kind:"plaster"});for(const u of [63.4,70.6])P.box(u-.02,u+.02,0,4.15,-2.4,0,plaster("c79a94",{skip:"b"}));}
    // A clothes shop full to the ceiling under a purple board, then a shut one, the watch dealer and the way in to the inn.
    cell(71,75.3,{top:2.75,type:"open",frame:"6b4a94",room:"ead6a6",sells:"wear",goods:1,inside:2.4,lit:1.1});P.box(70.8,75.5,2.75,3.75,0,.2,panel("7a5aa6",{skip:"b"}));P.box(70.7,71,0,2.75,0,.08,metal("6b4a94",{skip:"b"}));P.box(75.3,75.5,0,2.75,0,.08,metal("6b4a94",{skip:"b"}));
    cell(75.9,78.3,{top:2.75,type:"shutter",colour:"57544f"});P.box(75.7,78.4,2.75,3.7,0,.3,metal("2b2a29",{skip:"b"}));
    cell(78.6,80.0,{top:2.6,type:"glass",frame:"7c3f34",panes:1,room:"d9a071",sells:"jewels",goods:.8});P.plane(78.4,80.1,2.6,4.6,.02,{colour:"7b4338",kind:"stone",dirt:.1});P.sign(78.45,80.05,2.9,3.65,{w:.05,deep:.06,ground:"7b2f2a",glow:.3,lines:[["瑞士鐘錶",.5,.36,.34,"#f1e8da"],["Swiss Watch",.5,.74,.24,"#f1e8da",{serif:true,italic:true}]]});
    ground.push(P.hole(80.2,82.2,0,3.1,.25));{const I=on(82.2,-14,80.2,-14);I.plane(80.2,82.2,0,3.1,0,{colour:"8c8272",kind:"room",light:.9});for(const u of [80.2,82.2])P.box(u-.02,u+.02,0,3.1,-6.2,0,plaster("a59a86",{skip:"b"}));flat([K(80.2,-7.6),K(82.2,-7.6),K(82.2,-14),K(80.2,-14)],.05,{colour:"a7a297",kind:"tile",dirt:.4});P.slope(80.2,82.2,3.09,0,3.09,-6.2,{colour:"8f897b",kind:"plaster"});for(const w of [-1.5,-3.5,-5.2])P.box(80.8,81.6,3.0,3.06,w-.1,w+.1,{colour:"f1efe2",kind:"lamp",skip:"u"});}
    P.sign(80.2,82.2,3.15,3.75,{w:.05,deep:.12,ground:"b9a98a",edge:"8d7d5e",lines:[["Kimberley Inn",.5,.38,.36,"#6b5a3c",{serif:true}],["18-20",.5,.76,.26,"#6b5a3c",{serif:true}]]});
    // The chemist: a wall of boxes under a blue screen with red letters and a golden board.
    cell(82.4,87.9,{top:2.36,type:"open",frame:"8a2d2a",room:"efe6cf",sells:"goods",goods:1,inside:2,lit:1.15});P.sign(82.3,88,2.36,2.68,{w:.06,deep:.06,ground:"b3261f",lines:[]});P.sign(82.1,88.2,2.72,3.72,{w:.5,deep:.16,ground:"20245c",edge:"3c3f86",glow:.5,lines:[["龍城免稅大藥行",.5,.53,.66,"#ff3a2c",{kai:true}]]});
    P.sign(83,88.6,3.85,5.0,{w:.35,deep:.2,ground:"947d38",edge:"a8924a",lines:[["香港免稅大藥坊",.5,.53,.62,"#ffcf3f",{kai:true}]]});P.sign(82.45,82.8,.7,2.5,{w:.05,deep:.05,ground:"d9a71f",lines:[]});
    // The corner shop: striped board under a pink canopy that runs round the corner in a curve.
    cell(88.4,90.6,{top:2.75,type:"glass",frame:"d9dad6",panes:1,room:"d3d6c8",sells:"goods",goods:.9,lit:1.05});cell(90.7,93.2,{top:2.75,type:"open",frame:"d9dad6",room:"d3d6c8",sells:"goods",goods:.9,lit:1.05});
    const seven=(c,w,h)=>{c.fillStyle="#f2f1ec";c.fillRect(0,0,w,h);for(const [y,t,k] of [[.12,.2,"#e07a25"],[.38,.24,"#1f7a4b"],[.68,.2,"#c23428"]]){c.fillStyle=k;c.fillRect(0,h*y,w,h*t);}c.fillStyle="#f2f1ec";c.fillRect(w*.38,0,w*.24,h);letter(c,w,h,["7-ELEVEN",.5,.52,.42,"#1f7a4b",{latin:true,weight:800,fit:.2}]);};
    P.sign(88.4,93.4,2.8,3.4,{w:.12,deep:.1,ground:"f2f1ec",glow:.4,draw:seven});Q.sign(Q.L-8,Q.L-.1,2.8,3.4,{w:.12,deep:.1,ground:"f2f1ec",glow:.4,draw:seven});
    P.wall(50.8,93.5,0,4.6,ground,plaster("8f8b84",{dirt:.8}));
    P.box(88,93.5,3.62,4.12,0,1.35,plaster("e6c3b2",{skip:"b"}));Q.box(0,Q.L,3.62,4.12,0,1.35,plaster("e6c3b2",{skip:"b"}));{const [x,z]=K(93.5,-7.8);pipe([[x,3.61,z],[x,4.12,z]],1.35,{colour:"e6c3b2",sides:28,kind:"plaster",dirt:.6,cap:true});}
    for(const [a,b] of [[86,88.2],[88.3,90.4],[90.6,92.9]])P.awning(a,b,7.0,{reach:1.15,drop:.95,edge:.34,colour:"1a5a41",scallop:true});Q.awning(Q.L-4.4,Q.L-1,7.0,{reach:1.15,drop:.95,edge:.34,colour:"1a5a41"});
    for(const u of [83.3,84.4,86])for(const v of [5.1,5.85])P.ac(u,v,{type:"split",wide:.98,drip:false});
    // Aerials on the ledge over the corner (2020-12-29, 2022-08-31).
    for(const [u,v] of [[83.4,9.6],[84.6,9.3],[86.8,9.7],[88,9.4],[91.6,9.9]]){P.pipe([[u,7.6,-.6],[u,v+1.3,-.6]],.045,metal("8b8e8e"));P.box(u-.16,u+.16,v,v+1.5,-.5,-.28,{colour:"d6d5cc",kind:"metal",skip:"",dirt:.4});if(u<87)P.pipe([[u,v+.6,-.6],[u+.5,v-.1,-.6],[u+.2,v-1.4,-.6]],.03,{colour:"26272a"});}
    // The green board of the inn on its steel frame, across the corner (2020-12-29 to 2022-08-31).
    {const F=facing(K(92.6,-4.8),[-.2169,-.9762],3.4);F.sign(0,3.4,6.05,7.85,{w:.05,deep:.2,ground:"2f9a3c",edge:"8fd06a",glow:.2,lines:[["金巴利酒店",.5,.4,.42,"#f3f2ea"],["Kimberley Inn",.6,.78,.24,"#d8efc0",{serif:true,italic:true}]]});for(const u of [.4,1.7,3])F.pipe([[u,5.9,-.1],[u,8,-.1]],.04,metal("8c8f8f"));F.pipe([[.4,7.8,-.1],[.6,7.3,-3]],.035,metal("8c8f8f"));F.pipe([[3,6.1,-.1],[2.8,6.1,-3]],.035,metal("8c8f8f"));}

    // Ground floor on Carnarvon Road: the corner shop, then small ones under a row of boards; which were open is not to be seen (推斷).
    const row=[],ql=Q.L;Q.plane(0,ql,4.3,7.5,0,plaster(PINK,{dirt:1}));row.push(Q.shop(ql-4,ql-.5,{top:2.75,type:"glass",frame:"d9dad6",panes:2,room:"d3d6c8",sells:"goods",goods:.9,lit:1.05}),Q.shop(ql-7.8,ql-4.4,{top:2.75,type:"glass",frame:"d9dad6",panes:2,room:"d3d6c8",sells:"goods",goods:.9,lit:1.05}));
    for(let u=.9,i=0;u<ql-11;u+=3.7,i++){const t=["shutter","glass","glass","shutter","open"][i%5];row.push(Q.shop(u,u+3.2,{top:2.7,type:t,colour:pick(["8a8a86","6f726f","9a958a"]),frame:pick(["5a4a3c","c9c7c0","39393a"]),room:pick(["dccfae","e6e2d6","cdb48c"]),sells:pick(["wear","goods","gadgets"]),goods:.7}));Q.box(u-.1,u+3.3,2.75,3.5,0,.14,metal(pick(["7b2b28","2a2b2d","d5d0c2","2f4f6b","8a6b3a"]),{skip:"b"}));
      if(i%2)Q.sign(u,u+3.2,4.7,5.9,{w:.05,deep:.12,ground:pick(["c9c6bc","a94a55","d8d4c8"]),lines:[]});}
    Q.wall(0,ql,0,3.62,row,plaster("9a8f86",{dirt:.9}));for(const [u,v] of [[ql-9.4,5.0],[ql-11,5.1],[ql-12.5,5]])Q.box(u,u+1.1,v,v+1.3,.05,.7,{colour:"d6d4cb",kind:"metal",skip:"b",dirt:.8});

    // ★ The south gable of block A: the advertisement wall that is seen from Granville Road past The ONE (2022-04-09).
    const S=on(87.2,-53.5,96.3,-53),sl=S.L,g=(a,b)=>[87.2+a,87.2+b];
    S.plane(87.2,96.3,0,33,-.02,plaster(PINK,{dirt:.9}));S.plane(87.2,96.3,0,13.6,.06,{colour:"a08b7a",kind:"stone",dirt:.2});S.box(87.2,96.3,13.5,13.8,0,.35,metal("4a4a4b",{skip:"b"}));S.box(87.2,96.3,32.7,33,0,.35,metal("4a4a4b",{skip:"b"}));
    const tiles=[[0,1,29.3,32.6,"#33406f","#8a93b8","bowl"],[0,1,27.4,29.2,"#d9cfb8","#efe8da","wave"],[0,.52,24.3,27.3,"#4a2a6a","#7a4b96","bars"],[.53,1,24.3,27.3,"#b9895a","#e2c7a0","bowl"],[0,.52,21.7,24.2,"#5f8fb0","#a9c7d6","wave"],[.53,1,21.2,24.2,"#e3ddd0","#c9b79c","bars"],[0,.52,18.2,21.6,"#24532f","#a4a13c","bowl"],[.53,1,18.2,21.1,"#3b211c","#8a4638","bowl"],[0,.52,14,18.1,"#5a7f35","#c9cf86","bowl"],[.53,1,14,18.1,"#e6dfd6","#b3373a","ring"]];
    for(const [a,b,v0,v1,c,d,s] of tiles)board(S,...g(a*(sl-.2)+.1,b*(sl-.2)+.1),v0,v1,ad(c,d,s),{w:.1,deep:.12,edge:"5b5b5c"});
    board(S,...g(.9,8.2),7.4,12.6,ad("#18b59b","#d9318f","wave"),{w:.08,deep:.3,edge:"1d1e20",glow:.75});for(const u of [1.4,3.5,5.6,7.7]){S.pipe([[87.2+u,33,-.1],[87.2+u,33.9,1.1]],.04,metal("4a4a4b"));S.box(87.2+u-.28,87.2+u+.28,33.7,34,1,1.5,metal("33363a",{skip:""}));}
    board(S,...g(1.6,8),2.3,5.6,ad("#d8d8d4","#a9aba8","bars"),{w:.08,deep:.08,edge:"c9c9c4"});for(const v of [2,6.4])S.plane(87.2,96.3,v,v+.03,.07,{colour:"6b5c50"});
  }

  // ==== 美麗華廣場一期 Mira Place 1, 1 to 23 (2022-04-09): pierced screen, ribbed columns, the great glass front, the brown wall with its fins, KFC. ====
  {
    const M=on(1.7,9.8,94.1,7.5),W=on(-4.5,9.6,10.9,9.1),top=14.8,BEIGE="a3978b",RIB="cdc4b8",WHITE="e2e0da",DARK="4a4039";
    M.plane(1.7,94.1,4.7,top,-.6,metal("6e665e"));M.box(1.7,94.1,top,top+.55,-.8,.05,panel("c4bdb3",{skip:"b"}));
    // The corner towards Nathan Road: a white pierced skin above lit cases (its shop's name as of 2022-04-09).
    {const v0=3.3,v1=13.1,mesh={colour:"d8d0c2",kind:"panel",dirt:.1};W.box(-3.2,10.9,v0,v1,-.3,.55,{...mesh,skip:"bl"});const [x,z]=K(-3.2,10.42);pipe([[x,v0,z],[x,v1,z]],1.45,{...mesh,sides:28,cap:true});
      // Small leaning scales in rows, so that the skin shimmers from across the road.
      for(let k=0;k<26;k++)for(let i=0;i<38;i++){const u=-3.1+i*.37+(k%2)*.18,v=v0+.2+k*.37;W.F.slab([[W.t(u),v+.05],[W.t(u+.2),v],[W.t(u+.2),v+.2],[W.t(u),v+.25]],.55,.575,{colour:k%2?"c4baa8":"e8e2d6",kind:"metal",small:true,dirt:.1});}
      W.box(-3.4,10.9,v0-.3,v0,-.3,.6,metal("b5a98c",{skip:"b"}));W.sign(-3,-.4,5,5.95,{w:.61,deep:.05,ground:"d9d4c4",lines:[["FURLA",.5,.52,.72,"#6d6248",{latin:true,weight:700}]]});
      W.wall(-4.5,10.9,0,v0-.3,[W.shop(-3.8,-.4,{top:2.7,type:"glass",frame:"4a4a4a",panes:2,room:"e8dcc4",sells:"beauty",goods:.8}),W.shop(-.2,3.4,{top:2.7,type:"glass",frame:"4a4a4a",panes:2,room:"e8dcc4",sells:"beauty",goods:.8}),W.shop(3.6,6.4,{top:2.7,type:"glass",frame:"4a4a4a",panes:2,room:"e8dcc4",sells:"beauty",goods:.6})],{colour:"b9ab90",kind:"stone",dirt:.15});
      board(W,6.8,9.8,.5,2.7,ad("#8a5a3a","#2a7f86","bars"),{w:.03,deep:.05,edge:"d0cabb",glow:.3});
      // Above it the dark band with the name of the place in pink light, and the glass corner of the wing.
      W.box(-4.3,10.9,13.1,16.2,-1.4,-.35,metal("1f2023",{skip:"b"}));for(let v=13.3;v<16.1;v+=.3)W.plane(-4.3,10.9,v,v+.04,-.34,metal("45474b"));W.box(-4.6,10.9,16.2,16.6,-1.4,.1,panel("d5d3cc",{skip:""}));W.F.pipe([[.8,13.9,.45],[W.L,13.9,.45]],.025,metal("b9bab6"));W.sign(-3.4,5.6,13.5,15.9,{w:-.3,deep:.12,ground:null,glow:.7,px:80,lines:[["miraplace",.5,.5,.86,"#efc4cd",{latin:true,weight:300}]]});
      board(W,-3.8,-.4,18,22.2,ad("#cfd6dc","#e58a94","bars"),{w:.1,deep:.4,edge:"d9dad8"});board(W,-3.8,-.4,23,27.6,ad("#1f79b5","#9fd0e6","wave"),{w:.1,deep:.4,edge:"d9dad8"});}
    const column=(a,b,v1)=>{M.box(a,b,0,v1,-.5,.35,{colour:BEIGE,kind:"metal",skip:"b",dirt:.15});for(let u=a+.1,i=0;u<b;u+=.24,i++)if(i%5<3)M.box(u,u+.1,.2,v1,.35,.47,metal(RIB,{skip:"b",dirt:.1}));for(const v of [3.6,7.2,10.8])if(v<v1)M.plane(a,b,v,v+.03,.355,{colour:"6f665d"});};
    column(10.95,14.3,13.1);column(27.5,29.4,top);
    // The way in: steps, white frames, the glass front with three floors behind it, two ribbed bands whose edges swing.
    {const a=14.3,b=27.5;for(let i=0;i<4;i++){M.box(a,b,i*.15,(i+1)*.15,-.6,1.35-i*.34,{colour:"8d8983",kind:"stone",skip:"b",dirt:.3});}
      const r=M.shop(a+.2,b-.2,{top:3.7,type:"glass",frame:"3a3835",panes:9,room:"4d3f33",sells:"room",goods:.2,inside:5,lit:.75,floor:"8f877b",sill:.6});M.wall(a,b,0,3.75,[r],{colour:"55504a",kind:"metal",w:-.25});
      for(const [p,q] of [[15.5,19.7],[23.1,27.1]]){const o=panel("eceae4",{skip:"b"});M.box(p,p+.17,.6,2.85,-.2,.45,o);M.box(q-.17,q,.6,2.85,-.2,.45,o);M.box(p+.17,q-.17,2.68,2.85,-.2,.45,o);}
      for(const [v0,v1] of [[5.35,8.3],[9.5,13.2]]){pane(M,a,b,v0,v1,"565048",-.45,.3);for(let u=a;u<=b;u+=1.78)M.box(u-.03,u+.03,v0,v1,-.45,-.36,metal("8c8f8d",{skip:"b",small:true}));M.plane(a,b,(v0+v1)/2-.03,(v0+v1)/2+.03,-.44,metal("5d6466"));}
      // Lower band: ribs on the west, a white field with the name on the east; the upper one the other way about.
      const low=u=>4.25+1.05*(1-ease(u,19.4,22.6)),up=u=>8.35+1.15*(1-ease(u,16.6,20.2));
      M.box(a,b,3.76,5.35,-.45,.32,panel(WHITE,{skip:"b"}));for(let u=a;u<22.6;u+=.3){const y=Math.min(5.3,low(u+.15));if(y>4.05){M.plane(u,u+.3,4,y,.325,metal("8e8378"));M.box(u+.07,u+.22,4,y,.33,.47,metal("d8d1c5",{skip:"b",dirt:.1}));}}
      M.box(a,b,8.3,9.5,-.45,.32,panel(WHITE,{skip:"b"}));for(let u=16.6;u<b-.1;u+=.3){const y=up(u+.15);if(9.45-y>.08){M.plane(u,Math.min(b,u+.3),y,9.45,.325,metal("8e8378"));M.box(u+.07,u+.22,y,9.45,.33,.46,metal("d8d1c5",{skip:"b",dirt:.1}));}}
      M.sign(23.1,26.7,3.95,5.15,{w:.33,deep:.06,ground:null,lines:[["miraplace1",.5,.32,.42,"#3a3835",{latin:true,weight:400}],["美麗華廣場一期",.5,.74,.3,"#3a3835"]]});
      // The slatted beam over it, its underside curved like a wave.
      const under=u=>12.75+.55*Math.cos((u-11.2)/17.4*PI*1.6);for(let u=11.1;u<28.7;u+=.3){M.box(u,u+.19,under(u),top+.5,-.2,1.05,metal("b8ac9f",{skip:"b",dirt:.1}));M.box(u+.19,u+.3,under(u)+.05,top+.45,-.2,.93,metal("6f655b",{skip:"blr"}));}
      M.box(19.8,23.8,0,.56,1.4,1.75,{colour:"4a4744",kind:"stone",skip:""});M.box(20.2,23.8,.56,.66,1.5,1.66,metal("8d8f90",{skip:"b"}));M.sign(20.4,23.6,.62,1.36,{w:1.64,deep:.1,ground:null,px:140,lines:[["miraplace",.5,.45,.95,"#f3dfe2",{latin:true,weight:500}]]});}
    // East of the bridge: a brown wall behind stepped cream fins, a ribbed canopy over the shops.
    M.plane(29.4,57.6,5.9,top,-.35,metal("3d342e"));M.plane(62,94.1,5.9,top,-.35,metal("8f8378"));
    for(let u=29.6,i=0;u<42;u+=.36,i++){const y=6+((i*.34)%7.6);M.box(u,u+.13,y,top,-.35,.0,metal("6a5a4d",{skip:"b"}));M.box(u+.01,u+.12,6,y,-.35,.1,metal("cdc1b1",{skip:"b"}));}pane(M,37.4,41.8,10.4,13.6,"5b6a62",.03,.2);for(const [a,b,v0,v1] of [[37.2,42,13.6,13.8],[37.2,42,10.2,10.4],[37.2,37.4,10.2,13.8],[39.5,39.6,10.4,13.6]])M.box(a,b,v0,v1,-.1,.14,metal("6a5a4d",{skip:"b"}));
    for(let u=62.3,i=0;u<82;u+=.42,i++){const y=9.4+4.8*Math.abs(((i*.052)%1)-.5)*2;M.box(u,u+.15,y,top,-.35,.02,metal("d6cbbb",{skip:"b"}));}
    // White piers with the frames of the mall's advertisements, two rows of three.
    M.box(42,46.8,5.9,13.9,-.35,.12,panel(WHITE,{skip:"b"}));M.box(47.3,50.4,5.9,13.9,-.35,.12,panel(WHITE,{skip:"b"}));[[6.1,8.4],[8.7,10.9],[11.2,13.7]].forEach(([v0,v1],i)=>{board(M,42.4,46.4,v0,v1,ad(["#8b5e6b","#2c2d30","#d8d6d0"][i],["#d6a9a0","#6b6c70","#3a3c40"][i],["wave","ring","bars"][i]),{w:.12,deep:.08});board(M,47.6,50.1,v0,v1,ad(["#e3cfc6","#c56a2a","#efeeea"][i],["#b98a86","#e6b04a","#b03a36"][i],["bars","bowl","ring"][i]),{w:.12,deep:.08});});
    M.F.slab([[M.t(50.6),5.9],[M.t(52),5.9],[M.t(55.4),13.9],[M.t(53.4),13.9]],-.35,.1,panel(WHITE));M.F.slab([[M.t(52.6),5.9],[M.t(56.8),5.9],[M.t(56.8),13.9],[M.t(55.4),13.9]],-.35,.02,metal("9b8f83"));
    // ★ The upright box of three pictures that stands out over the pavement (three lit faces, 2022-03-30, 2022-04-09).
    {const a=57.7,b=62;M.box(a,b,5.5,13.8,-.35,1.7,panel("dcdbd6",{skip:"b"}));[[5.8,9.4],[9.6,11],[11.2,13.6]].forEach(([v0,v1],i)=>{const art=ad(["#e9e9e6","#7a1f2b","#cfd8df"][i],["#8f98a3","#5c1620","#7fa7c4"][i],["bars","none0","wave"][i]);board(M,a+.15,b-.15,v0,v1,art,{w:1.7,deep:.05,edge:"efeeea",glow:.35});
      for(const [u,m] of [[a,0],[b,1]]){const G=m?on(b,6.65,b,8.5,false):on(a,8.5,a,6.65,false);G.F.sign(.1,G.L-.1,v0,v1,{w:.02,deep:.05,ground:"8a8a86",edge:"efeeea",glow:.35,draw:art});}});}
    // Canopy: a pale fascia with ribs, highest over the shops in the middle.
    const canopy=(a,b,v0,v1,w)=>{M.box(a,b,v0,v0+.45,-.3,w,panel("d9d5cd",{skip:"b"}));M.box(a,b,v0+.4,v1,-.3,w-.12,metal(BEIGE,{skip:"b"}));ribs(M,a,b,v0+.42,v1,w-.12,{ground:null,colour:"e9e5dc",wide:.17,step:.44});};
    canopy(29.4,57.6,4.5,5.95,1.05);canopy(62,82.6,4.05,6.2,1.15);M.box(57.6,62,4.5,4.95,-.3,1.05,panel("d9d5cd",{skip:"b"}));
    const shops=[M.shop(29.8,36.2,{top:4.1,type:"glass",frame:"2b2a29",panes:4,room:"efe0bd",sells:"beauty",goods:1,lit:1.2}),M.shop(36.6,41.2,{top:4.1,type:"glass",frame:"2b2a29",panes:3,room:"efe0bd",sells:"wear",goods:1,lit:1.2}),M.shop(46,52,{top:2.7,type:"shutter",colour:"6d655d"}),M.shop(52.6,57.2,{top:3.2,type:"glass",frame:"3a3835",panes:3,room:"d8cdb6",sells:"wear",goods:.6}),M.shop(62.4,66.4,{top:3,type:"glass",frame:"3a3835",panes:3,room:"e6ded0",sells:"wear",goods:.6}),M.shop(66.8,71.6,{top:3,type:"glass",frame:"3a3835",panes:3,room:"e6ded0",sells:"wear",goods:.7}),M.shop(73,75.2,{top:2.6,type:"shutter",colour:"7d756c"}),M.shop(77,78.2,{top:2.4,type:"shutter",colour:"3a3734"}),
      M.shop(83,86.6,{top:2.75,type:"glass",frame:"7a5638",panes:3,room:"e0bf8c",sells:"goods",goods:.35,lit:1.1,inside:4}),M.shop(87.7,88.6,{top:2.5,type:"glass",frame:"5a4030",panes:1,room:"b98c5c",sells:"goods",goods:.2,inside:3})];
    M.wall(29.4,82,0,4.6,shops.slice(0,8),{colour:"b7aa9b",kind:"stone",dirt:.2});for(const u of [44,49,72.3,76])M.plane(u,u+.7,3.1,3.7,.01,{colour:"5a534c",kind:"grille"});
    M.wall(82,94.1,0,4.3,shops.slice(8),panel("dedcd6",{dirt:.25}));
    // KFC: wood round the window, a cream board whose red line drops at its end; the portrait is left out (operator's mark).
    M.plane(82,89.2,2.55,4,.015,{colour:"8a6546",kind:"slats",dirt:.1});for(const [p,q] of [[82,83],[86.6,87.7],[88.6,89.2]])M.plane(p,q,0,2.6,.015,{colour:"8a6546",kind:"slats",dirt:.1});M.box(81.9,85.4,2.62,3.55,.02,.2,panel("ded9cb",{skip:"b"}));M.F.slab([[M.t(85.4),2.62],[M.t(86.7),2.62],[M.t(86.7),2.7],[M.t(85.4),3.55]],.02,.2,panel("ded9cb"));
    M.F.pipe([[M.t(81.9),3.58,.2],[M.t(85.4),3.58,.2],[M.t(86.7),2.7,.2],[M.t(89.2),2.7,.1]],.035,{colour:"c22a2c",kind:"paint",sides:6});for(const u of [82.3,82.65,83])M.plane(u,u+.17,2.66,3.52,.205,{colour:"c22a2c",kind:"paint",dirt:.1});M.sign(83.9,85.3,2.8,3.45,{w:.21,deep:.06,ground:null,glow:.3,lines:[["KFC",.5,.53,.95,"#c22a2c",{latin:true,weight:900,italic:true}]]});
    M.box(89.4,90.5,.12,2.5,0,.03,metal("cfcdc7",{skip:"b"}));M.plane(83,94,3.98,4.05,.03,{colour:"3a3734",kind:"grille"});
    // Its white corner: a box over the pavement whose upper edge climbs in a bend; louvres and the glass room behind (2022-04-09, 2020-07-21).
    M.box(82.6,94.1,4.05,6.35,-.3,1.15,panel("dcdad4",{skip:"b"}));for(const u of [84.9,87.2,89.5,91.8])M.plane(u,u+.02,4.05,6.35,1.155,{colour:"8f8d87"});M.F.slab([[M.t(86.4),6.35],[M.t(94),6.35],[M.t(93.2),9.9],[M.t(88.7),9.9]],-.3,.75,panel("dedcd6"));M.sign(89.8,92,4.9,5.7,{w:1.16,deep:.08,ground:null,glow:.2,lines:[["KFC",.5,.53,.95,"#c22a2c",{latin:true,weight:900,italic:true}]]});
    M.box(77,87,8.1,9.2,-.35,.05,{colour:"7d756c",kind:"slats",skip:"b"});pane(M,76,86.8,6.3,7.9,"a98f8c",-.2);M.sign(78.9,82.1,6.8,7.6,{w:-.15,deep:.05,ground:null,glow:.4,lines:[["6IXTY8IGHT",.5,.5,.8,"#f1efe9",{latin:true,weight:500}]]});pane(M,83,93.6,10.2,13.6,"5d7886",-.1);for(let u=83;u<93.7;u+=2.1)M.box(u-.04,u+.04,10.2,13.6,-.1,.02,metal("b9b6ae",{skip:"b"}));

    // ---- The bridge to Mira Place 2: white panels, a band of glass with the name on it, lamps on the edge (2022-04-09). ----
    {const a=29.3,b=34.2,v0=9.7,v1=15.1,wA=on(a,9,a,-6.8,false),wB=on(b,-6.8,b,9,false);for(const [G,k] of [[wA,0],[wB,1]]){const L=G.L,o=panel("e3e4e2",{skip:"b"});G.F.box(0,L,v0,11.4,-.2,0,{...o,skip:"bu"});G.F.box(0,L,13.3,v1,-.2,0,o);G.F.box(0,.9,11.3,13.3,-.2,0,o);G.F.box(L-1.4,L,11.3,13.3,-.2,0,o);G.F.plane(.9,L-1.4,11.3,13.3,-.1,{kind:"glass",colour:"55666a",dirt:.2,uv:[[0,0],[L,0],[L,2],[0,2]]});for(let u=.9;u<L;u+=2.2)G.F.plane(u-.012,u+.012,v0,v1,.003,{colour:"9da09f"});for(const u of [3,5.6,8.2,10.8])G.F.box(u-.05,u+.05,11.3,13.3,-.12,-.02,metal("d6d7d4",{skip:"b"}));
        if(!k)G.F.sign(4,11.4,11.45,13.15,{w:.03,deep:.1,ground:null,glow:.25,px:70,lines:[["miraplace",.5,.45,.92,"#f3f3f0",{latin:true,weight:400}]]});G.F.pipe([[.2,v1+.5,-.1],[L-.2,v1+.5,-.1]],.03,metal("b9bbb9"));for(const u of [2.5,5.5,8.5,11.5]){G.F.pipe([[u,v1,-.1],[u,v1+.9,.5]],.025,metal("55585a"));G.F.box(u-.18,u+.18,v1+.8,v1+1,.4,.75,metal("3b3d3f",{skip:""}));}}
      const deck=[K(a,9),K(b,9),K(b,-6.8),K(a,-6.8)];flat(deck,v0,panel("d5d3cc",{dirt:.25}),-1);flat(deck,v1-.05,{colour:"b9b8b2",kind:"plaster"});for(let v=-5;v<9;v+=2.2)flat([K(a,v),K(b,v),K(b,v+.05),K(a,v+.05)],v0-.012,{colour:"8a8983"},-1);}
  }

  // ==== The steps to Knutsford Terrace, the drinks kiosk and the ramp beside them (2022-04-09, 2020-12-29). ====
  {
    for(let i=0;i<22;i++){const v=9.4+i*.42;const F=on(94.3,v,99.6,v);F.box(94.3,99.6,0,(i+1)*.17,-.44,0,{colour:"8f8a82",kind:"stone",skip:"bl",dirt:.4});}
    flat([K(94.3,18.7),K(106.4,18.7),K(106.4,27),K(94.3,27)],3.74,{colour:"8f8a82",kind:"stone"});on(94.3,27,106.4,27).plane(94.3,106.4,0,9,0,plaster("8b7f72"));
    const B=on(94.2,8.2,106.4,7.6);B.box(94.2,106.4,4.6,5.6,-.4,.1,metal("8a7a66",{skip:""}));B.sign(94.7,102.4,4.72,5.5,{w:.1,deep:.06,ground:null,glow:.35,lines:[["miraplace",.27,.5,.92,"#f3efe6",{latin:true,weight:400,fit:.5}],["美麗華廣場",.76,.52,.66,"#f3efe6",{fit:.42}]]});for(const u of [94.3,99.8,106.2])B.box(u-.14,u+.14,0,4.6,-.35,0,metal("6d6153",{skip:"b"}));
    for(const u of [94.5,97,99.5])on(u,9.4,u,18.7,true).F.pipe([[0,1.0,0],[on(u,9.4,u,18.7,true).L,4.7,0]],.03,metal("b9bab6"));
    const T=on(100,8.4,104.2,8.2);T.box(100,104.2,0,3.4,-2.6,0,metal("1c1b1a",{skip:"b"}));const s=T.shop(100.4,102.8,{top:2.25,type:"open",frame:"1c1b1a",room:"c98f3e",sells:"goods",goods:.5,inside:1.6,lit:1.1});T.wall(100,104.2,0,3.4,[s],metal("1c1b1a",{w:.02}));T.box(99.8,104.4,2.45,3.35,.02,.35,metal("191817",{skip:"b"}));T.sign(100,104.2,2.5,3.3,{w:.35,deep:.05,ground:"191817",glow:.4,lines:[["TIGER SUGAR",.3,.5,.36,"#d8a13f",{latin:true,weight:800,fit:.5}],["老虎堂",.78,.5,.52,"#d8a13f",{fit:.36}]]});flat([K(99.8,8.3),K(104.4,8.1),K(104.4,10.9),K(99.8,11)],3.45,metal("3a3937"));
    flat([K(104.6,7.5),K(106.4,7.4),K(106.4,18.7),K(104.6,18.7)],.05,{colour:"4d5254",kind:"plaster"});
  }

  // ==== 長利商業大廈 Cheung Lee, 25: lilac grid and air conditioners over a tea house (2022-04-09, 2022-08-31). ====
  {
    const F=on(106.4,7.2,118,7.1),LILAC="8e87a0",n=4,h=2.9;
    for(let k=0;k<4;k++){const v=4.9+k*h,hs=range(n,i=>F.window(106.7+i*2.85,109.25+i*2.85,v+.75,v+2.3,{deep:.2,panes:3,top:.3,frame:"4a4a4e",glass:"3a4246"}));F.wall(106.4,118,v,Math.min(16.6,v+h),hs,plaster(LILAC,{dirt:.35}));for(let i=0;i<n;i++)if(k<3||i%2)F.ac(107.4+i*2.85+rand(),v+.1,{type:"split",wide:.9});for(let i=0;i<=n;i++)F.box(106.4+i*2.85,106.7+i*2.85,v,Math.min(16.6,v+h),0,.22,plaster(LILAC,{skip:"b",dirt:.35}));}
    F.box(106.4,118,16.4,16.9,-.2,.3,plaster(LILAC,{skip:""}));F.box(106.4,118,4.0,4.9,0,.8,metal("2d2b2c",{skip:"b"}));
    F.sign(106.6,110,4.08,4.8,{w:.8,deep:.05,ground:"3a3637",lines:[["長利商業大廈",.5,.36,.42,"#e6e2d8"],["CHEUNG LEE COMMERCIAL BUILDING",.5,.76,.2,"#e6e2d8",LATIN]]});F.sign(110.6,117.8,4.95,7.3,{w:.3,deep:.2,ground:"a98d55",edge:"c9ad6b",glow:.25,lines:[],draw:ad("#c9a55c","#7f3b2a","bars")});
    F.sign(110.4,117.9,2.95,3.95,{w:.5,deep:.12,ground:"a3262a",edge:"d9b45a",glow:.35,lines:[["樂天冰室",.34,.52,.62,"#f6efe0",{kai:true,fit:.56}],["LOK TIN CAFE",.8,.54,.32,"#f6efe0",{latin:true,fit:.32}]]});
    F.wall(106.4,118,0,4.1,[F.gate(106.9,109.6,{top:2.7,bars:0,behind:"6b5f52"}),F.shop(110.4,117.6,{top:2.8,type:"glass",frame:"7a2a28",panes:4,room:"e8d7b0",sells:"goods",goods:.5,lit:1.1})],{colour:"6d625c",kind:"stone",dirt:.3});F.F.foot();
  }
  // ==== 永利大廈 Wing Lee, 27 to 33: the shops only; the floors above are the plain ones (2022-08-31). ====
  {
    const F=on(117.98,7,157.1,6.6),list=[["shutter","5a5552",""],["glass","2a2b2d","LAFAYETTE WATCH"],["glass","8a2b2a","鐵牛台灣牛肉麵"],["gate","b9b3a4",""],["open","c9882c",""],["glass","2f4a5c","魚道樂"],["shutter","d3cdbe",""],["glass","3b2c22",""]],hs=[],w=4.75;
    list.forEach(([t,c,name],i)=>{const a=118.4+i*w,b=a+w-.45;if(t==="gate"){hs.push(F.gate(a+1,b-1,{top:2.7,bars:0,behind:"57504a"}));F.sign(a,b,2.95,3.9,{w:.05,deep:.12,ground:"cfc9ba",lines:[["永利大廈",.5,.3,.4,"#6b2a22",{kai:true}],["WING LEE BUILDING",.5,.62,.2,"#3a3835",LATIN],["27-33 KIMBERLEY ROAD",.5,.85,.17,"#3a3835",LATIN]]});return;}
      hs.push(F.shop(a,b,{top:2.75,type:t,colour:c,frame:pick(["3a3835","8c8f8d","5a4030"]),room:pick(["e6d3a8","dcd6c8"]),sells:i===1?"jewels":"goods",goods:.7}));F.sign(a-.1,b+.1,2.9,3.95,{w:.05,deep:.2,ground:c,glow:.25,lines:name?[[name,.5,.52,/[A-Z]/.test(name)?.36:.56,"#f3eee2",/[A-Z]/.test(name)?LATIN:{kai:true}]]:[]});});
    F.wall(117.98,157.1,0,5.6,hs,plaster("b7ab9a",{dirt:.8}));F.box(117.98,157.1,4.2,4.5,0,.9,plaster("c9bfae",{skip:"b",dirt:.9}));F.F.foot();
  }

  // The roofs of Champagne Court: red waterproof paint in patches and the sheds, read off two satellite dates; their height is an estimate.
  {
    const quad=(u0,u1,v0,v1)=>[K(u0,v0),K(u1,v0),K(u1,v1),K(u0,v1)],plan=window.HK_TST_PLAN(kit);
    for(const q of [[51.6,60,-20,-11.4],[53.6,70.4,-40.4,-34],[84.6,89.6,-23,-15]])flat(quad(...q),32.03,{colour:"b98468",kind:"paint",dirt:.25});
    for(const [u0,u1,v0,v1,h,c] of [[61.6,69.6,-22,-16,2.5,"85857b"],[66.6,70.3,-31,-24,2.3,"a7a99f"],[56.6,60.4,-24,-20.2,2.6,"c2beb2"],[72.4,79.6,-20.6,-15,2.4,"9a9c96"]]){const q=quad(u0,u1,v0,v1);plan.skirt(q,32,32+h,plaster("bfae9c",{dirt:1}));flat(q,32+h,{colour:c,kind:"metal",dirt:1});}
  }

  // ==== 金巴利道 26 號 Kimberley 26, the podium: green glass between black stone, boards that fold round two corners (2022-04-09, 2022-08-31). ====
  {
    const N=on(133.9,-8.8,108.7,-8),W=on(108.7,-8,112.4,-47.2,false),wl=W.L;
    const skin=(F,a,b)=>{F.plane(a,b,4.6,12.8,0,{colour:"33363a",kind:"stone",dirt:.12});
      const n=Math.max(1,Math.round((b-a-1)/1.5)),e=(b-a-1)/n;for(let i=0;i<n;i++)for(const [v0,v1] of [[5.3,7],[7.1,8.9],[9,10.8],[10.9,12.4]])F.plane(a+.5+i*e+.05,a+.5+(i+1)*e-.05,v0,v1,.05,{kind:"glass",colour:rand()<.12?"2b3f42":pick(["4f7d74","588880","4a746d"]),dirt:.15,uv:[[0,0],[e,0],[e,v1-v0],[0,v1-v0]]});
      for(let i=0;i<=n;i++)F.box(a+.5+i*e-.05,a+.5+i*e+.05,5.2,12.5,.04,.2,metal("5e6466",{skip:"b"}));F.box(a,b,12.6,12.95,-.3,.25,metal("3a3d40",{skip:"b"}));F.box(a,b,4.2,4.65,-.1,1.25,metal("2a2b2d",{skip:"b"}));};
    const nl=N.L,NF=N.F;skin(NF,0,nl);skin(W.F,0,wl);
    // Three pictures one over the other on each side of a corner.
    const stack=(F,a,b)=>{F.box(a-.12,b+.12,5.45,13.6,0,.5,metal("2a2b2d",{skip:"b"}));[[5.6,8.15,"#e9e8e2","#8a8d8c","bowl"],[8.25,10.8,"#c7a43c","#5c3d1e","bars"],[10.9,13.45,"#c5282c","#a01c22","ring"]].forEach(([v0,v1,c,d,s])=>F.sign(a,b,v0,v1,{w:.5,deep:.08,ground:"8a8a86",draw:ad(c,d,s),glow:.15}));for(const u of [a+.8,b-.8])F.pipe([[u,13.6,.3],[u,14.1,1.4]],.03,metal("4a4c4e")),F.box(u-.2,u+.2,13.9,14.2,1.3,1.75,metal("2f3133",{skip:""}));};
    stack(NF,nl-4.6,nl-.15);stack(W.F,wl-6.4,wl-.15);stack(W.F,.15,6.4);
    for(const [F,a] of [[NF,nl-5],[W.F,.6]])F.sign(a,a+4.4,4.68,5.35,{w:1.26,deep:.05,ground:null,glow:.2,lines:[["KIMBERLEY 26",.5,.5,.9,"#c9a24a",{latin:true,weight:800}]]});
    // Ground floor: boarded up, painted yellow with flowers, two shutters (2022-08-31).
    const face=(F,L,doors)=>{const hs=doors.map(([a,b])=>F.shop(a,b,{top:2.9,type:"shutter",colour:"5a5a58"}));F.wall(0,L,0,4.25,hs,{colour:"3b3a39",kind:"stone",dirt:.15});let u=.4;for(const [a,b] of [...doors,[L,L]]){for(;u<a-.5;u+=2.5){const e=Math.min(a-.2,u+2.4);if(e-u>.6)F.sign(u,e,.15,3.5,{w:.02,deep:.06,ground:"d5bf5f",lines:[],draw:(c,w,h)=>{c.fillStyle="#d8c468";c.fillRect(0,0,w,h);for(let i=0;i<14;i++){c.globalAlpha=.55;c.fillStyle=["#e9e2b8","#b98a3a","#c96a6a","#7c8d4a"][i%4];const x=w*((i*.37)%1),y=h*(.25+((i*.61)%1)*.7),r=w*(.03+.03*(i%3));for(let k=0;k<5;k++){c.beginPath();c.arc(x+r*Math.cos(k*1.26),y+r*Math.sin(k*1.26),r*.62,0,7);c.fill();}}c.globalAlpha=1;}});}u=b+.3;}};
    face(NF,nl,[[6,10],[19.2,22.4]]);face(W.F,wl,[[9,13],[24,27.4]]);N.F.foot();W.F.foot();
  }

  // ==== The road (2022-04-09, 2022-08-31). ====
  const WHITE="d6d4cc",YELLOW="c79a2b",line=(u0,v0,u1,v1,c=WHITE,w=.1)=>street.line(...sd(K(u0,v0+mid(u0)-.7)),...sd(K(u1,v1+mid(u1)-.7)),c,w),area=(ring,c,o)=>street.area(ring.map(q=>sd(K(...q))),c,o);
  const toS=[.2169,.9762],toN=[-.2169,-.9762],face=([x,z])=>Math.atan2(-.9977*x+.0678*z,-.0678*x-.9977*z),NOR=face(toN),SOU=face(toS);
  const long=(u0,u1,v,c,w,step=9)=>{for(let u=u0;u<u1;u+=step)line(u,v,Math.min(u1,u+step),v,c,w);};
  for(const v of [1.35,1.65])long(4,79,v);for(const v of [1.35,1.65])long(93,97,v);
  for(const v of [NORTH-.32,NORTH-.52]){long(4,84.2,v,YELLOW);long(87.9,157,v,YELLOW);}long(4,50,SOUTH+.4,YELLOW,.12);for(const v of [SOUTH+.32,SOUTH+.52]){long(50,84.2,v,YELLOW);long(87.9,95,v,YELLOW);long(111,157,v,YELLOW);}
  // Two islands with a dropped way between them; hatching before their noses.
  const isle=(a,b,nose)=>{const r=nose>0?[[a,.2],[b-1.2,.2],[b,.8],[b-1.2,1.4],[a,1.4]]:[[a+1.2,.2],[b,.2],[b,1.4],[a+1.2,1.4],[a,.8]],p=r.map(q=>K(...q));window.HK_TST_PLAN(kit).skirt(p,0,.15,{colour:"a9a69c",kind:"stone",dirt:.4});flat(p,.15,{colour:"8f8c84",kind:"pebble",dirt:.4});};
  isle(80.4,84.1,-1);isle(88,91.8,1);area([[84.3,.25],[87.8,.25],[87.8,1.35],[84.3,1.35]],"b39a55",{kind:"pebble",y:.03});for(const [a,b] of [[76.4,80.2],[92,95.6]])for(let i=0;i<3;i++)line(a+i*1.2,.9+(a<80?.25+i*.1:.5-i*.1),a+i*1.2+1,.75,WHITE,.12);
  for(const [v0,v1] of [[NORTH+.1,NORTH+1],[SOUTH-1,SOUTH-.1]])flat([K(84.4,v0),K(87.6,v0),K(87.6,v1),K(84.4,v1)],.158,{colour:"b9a05a",kind:"pebble",dirt:.25});
  // Words for those who cross, each way on each half.
  {const say=(v,en,zh,to)=>street.mark(...sd(K(86.1,v)),to,3.2,1.05,(x,w,h)=>{const left=en.endsWith("LEFT");x.globalAlpha=.8;letter(x,w,h,[en,.56,.3,.42,"#d6d4cc",{latin:true,weight:700,fit:.7}]);letter(x,w,h,[zh,.56,.74,.42,"#d6d4cc"]);x.lineWidth=h*.07;x.strokeStyle="#d6d4cc";const [a,b]=left?[.18,.03]:[.93,.99],k=left?.05:-.05;x.beginPath();x.moveTo(w*(a),h*.3);x.lineTo(w*b,h*.3);x.moveTo(w*(b+k),h*.18);x.lineTo(w*b,h*.3);x.lineTo(w*(b+k),h*.42);x.stroke();x.globalAlpha=1;});
    say(-2.35,"LOOK RIGHT","望右",SOU);say(2.35,"LOOK LEFT","望左",SOU);say(-.75,"LOOK LEFT","望左",NOR);say(3.9,"LOOK RIGHT","望右",NOR);}
  for(const [u,v] of [[20,3.6],[41,-2.2],[58,3.4],[72,-1.9],[96,2.8],[101,-.8],[118,3.2],[131,-1.4],[63.5,-2.4]])street.cover(...sd(K(u,v)),.75,.6);

  // ==== What stands on the pavements. ====
  const TUBE="a7aaa8",fence=pts=>pts.slice(1).forEach((q,i)=>{const F=on(...pts[i],...q,false).F,n=Math.max(1,Math.round(F.L/2));F.pipe([[0,1.05,0],[F.L,1.05,0]],.026,metal(TUBE,{sides:6}));F.pipe([[0,.16,0],[F.L,.16,0]],.018,metal(TUBE,{sides:5}));for(let k=0;k<=n;k++)F.pipe([[F.L*k/n,0,0],[F.L*k/n,1.05,0]],.028,metal(TUBE,{sides:6}));for(let u=.13;u<F.L;u+=.15)F.box(u-.009,u+.009,.16,1.05,-.009,.009,metal(TUBE,{skip:"ut",small:true}));});
  const n=NORTH+.35,s=SOUTH-.35;fence([[72,n],[84.1,n]]);fence([[88,n],[104,n]]);fence([[74.6,s],[84.1,s]]);fence([[88,s],[92.6,s],[94.6,s-.9],[95.3,s-2.6]]);fence([[110.2,s-2.4],[112,s]]);
  // Lamp posts with a purple foot and two banners (2022-04-09); the wide spacing is measured on the north side only.
  const lamp=(u,v,to,h=8.6,bare)=>{const F=facing(K(u,v),to,1),o=metal("8f9598",{sides:10});F.pipe([[.5,0,0],[.5,2.3,0]],.085,{colour:"6b4f94",kind:"paint",sides:12,dirt:.4});F.pipe([[.5,2.3,0],[.5,h,0],[.5,h+.35,.7],[.5,h+.45,1.9]],.055,o);F.box(.36,.64,h+.38,h+.52,1.7,2.4,metal("b9bdbd",{skip:""}));if(!bare)for(const k of [-1,1]){const D=facing(K(u,v),[.9762,-.2169],1);D.box(.5+(k<0?-.75:.1),.5+(k<0?-.1:.75),4.1,5.6,-.012,.012,{colour:u<70?"5d3f8a":"2f5fa0",kind:"cloth",skip:""});}};
  lamp(14.1,7.4,toS);lamp(79.2,n,toS);lamp(109.7,s-.1,[-.9762,.2169],8.6,true);lamp(147,n,toS,8.6,true);
  // Bollards on the islands: a black one with yellow faces, a yellow one with a white lamp box.
  {const F=facing(K(83.2,.8),[-.9762,.2169],1);F.box(.4,.6,.15,1.35,-.08,.08,{colour:"1d1e20",kind:"paint",skip:""});for(const w of [.082])F.plane(.42,.58,.45,1.3,w,{colour:"e0a21c",kind:"paint"});const B=facing(K(83.2,.8),[.9762,-.2169],1);B.plane(.42,.58,.45,1.3,.082,{colour:"e0a21c",kind:"paint"});
    const E=facing(K(89.4,.8),[.9762,-.2169],1);E.box(.32,.68,.15,.98,-.18,.18,{colour:"d98a1c",kind:"paint",skip:"",dirt:.3});E.box(.27,.73,.98,1.42,-.23,.23,{colour:"e9e7de",kind:"lamp",skip:"",light:.95});}
  // Plates: no stopping all day, no entry at Carnarvon Road, names of the two roads.
  const put=(u,v)=>{const [s,d]=sd(K(u,v));return ["even",s,even(s)-d];};   // the shared furniture counts from the kerb of Nathan Road
  const stop=(u,v,t)=>street.plate(...put(u,v),t,{v:2.15,w:.42,h:.62,draw:(c,w,h)=>{c.fillStyle="#e3a81d";c.fillRect(0,0,w,h*.5);c.fillStyle="#eceae4";c.fillRect(0,h*.5,w,h*.5);c.fillStyle="#1f4f9c";c.beginPath();c.arc(w/2,h*.25,w*.24,0,7);c.fill();c.strokeStyle="#c5282c";c.lineWidth=w*.06;c.stroke();for(const k of [1,-1]){c.beginPath();c.moveTo(w*.34,h*.25-k*w*.16);c.lineTo(w*.66,h*.25+k*w*.16);c.stroke();}letter(c,w,h,["24 hrs",.5,.64,.16,"#1d1f22",LATIN]);letter(c,w,h,["全日",.5,.84,.18,"#1d1f22"]);}});
  stop(24.1,7,face([-.9762,.2169]));
  // The yellow post by the clothes shop (2022-03-30, 2022-08-31); what its plate says is not to be read, so it is left out.
  street.post(...put(71.1,s),3.1,"d59a1c");
  for(const [u,v] of [[95.2,s-1.6],[110.6,s-1.6]])street.plate(...put(u,v),NOR,{v:2.2,w:.62,h:.62,round:true,draw:(c,w,h)=>{c.clearRect(0,0,w,h);c.fillStyle="#c5282c";c.beginPath();c.arc(w/2,h/2,w*.49,0,7);c.fill();c.fillStyle="#f1f1ec";c.fillRect(w*.16,h*.42,w*.68,h*.16);}});
  street.name(...put(92.4,s-.5),NOR,["Kimberley Road","金巴利道","62-28","20-16"]);
  // ---- The corner of Nathan Road (2022-08-31): places cast back from one photograph, checked on the hotel's corner. ----
  {
    const GREEN="2c4238",W=(u,v)=>[u*.9762-v*.2169,-u*.2169-v*.9762],toNW=W(-.68,.73),name=(u,v,a,b)=>street.name(...put(u,v),SOU,["Kimberley Road","金巴利道",a,b]);
    // Galvanised rails between dark green posts, on the island and along the kerb of Nathan Road.
    const rail=pts=>{pts.slice(1).forEach((q,i)=>{const F=on(...pts[i],...q,false).F;for(const v of [1.05,.62,.2])F.pipe([[0,v,0],[F.L,v,0]],.02,metal(TUBE,{sides:5}));});for(const q of pts){const [x,z]=K(...q);pipe([[x,0,z],[x,1.17,z]],.05,{colour:GREEN,kind:"paint",sides:8,cap:true});}};
    const along=(s0,s1,d,n)=>range(n+1,i=>{const s=s0+(s1-s0)*i/n,x=13-.0678*s-.9977*d,z=200-.9977*s+.0678*d;return [x*.9762-(z+358.4)*.2169,-(x*.2169+(z+358.4)*.9762)];});
    rail([[-13.5,11.3],[-12.6,9.9],[-11.7,8.9]]);rail([[-15.7,3.5],[-16.1,2.3],[-16.4,1.1],[-16.6,-.1]]);rail(along(551.4,542.4,-9.6,5));rail(along(515.8,498,-9.6,9));
    fence([[3.8,-5.7],[-1,-4.8]]);fence([[-8.6,-2.9],[-11.4,-2.6]]);
    for(const q of [[-13.1,-2.8],[-14.7,-3.3]]){const [x,z]=K(...q);pipe([[x,0,z],[x,1.05,z]],.075,{colour:GREEN,kind:"paint",sides:10,cap:true});}
    // Faceted grey troughs with a small conifer in each, one after the other along the kerb.
    for(const [i,q] of along(541,517,-10.05,13).entries()){const g={colour:pick(["8d9091","858889"]),kind:"stone",dirt:.6},dark={...g,colour:"6b6e70"},light={...g,colour:"a9acac"},ways=[[-.9977,-.0678],[.9977,.0678]].map(to=>facing(K(...q),to,1.62));
      for(const F of ways){F.slab([[.12,0],[1.5,0],[1.62,.42],[0,.42]],0,.27,g);F.slab([[0,.42],[1.62,.42],[1.5,.8],[.12,.8]],0,.27,g);F.slab([[.12,0],[.8,.42],[.8,.42],[0,.42]],.27,.285,dark);F.slab([[.8,.42],[1.62,.42],[1.5,.8],[1.5,.8]],.27,.285,light);F.slope(.12,1.5,.8,0,.8,.27,{colour:"5b4c3c",kind:"stone"});}
      const [x,z]=K(...q);for(const [v0,v1,r] of [[.8,1.15,.24],[1.05,1.42,.18],[1.32,1.75,.11]])pipe([[x,v0,z],[x,v1,z]],[r,.02],{colour:i%3?"2f4a30":"3a5534",kind:"cloth",sides:7,dirt:.8});}
    // Signs: danger ahead with the plate for a car and a walker under it, keep left on the island's nose, restricted hours, the road's name twice.
    const D=facing(K(-12.8,10.9),toNW),post=metal("7f8486",{sides:8,cap:true});D.pipe([[.5,0,0],[.5,3.25,0]],.045,post);{const B=facing(K(-12.8,10.9),toNW.map(v=>-v));B.slab([[.15,2.59],[.85,2.59],[.5,3.2],[.5,3.2]],-.05,-.045,metal("8b8f90"));B.plane(.27,.73,2.2,2.52,-.045,metal("8b8f90"));}
    D.sign(.14,.86,2.58,3.22,{w:.05,deep:.01,ground:null,draw:(c,w,h)=>{c.clearRect(0,0,w,h);const tri=(k,f)=>{c.fillStyle=f;c.beginPath();c.moveTo(w*.5,h*(.02+k*1.1));c.lineTo(w*(.99-k),h*(.98-k*.55));c.lineTo(w*(.01+k),h*(.98-k*.55));c.fill();};tri(0,"#c2272c");tri(.13,"#f1f0ea");c.fillStyle="#17181a";c.beginPath();c.arc(w*.5,h*.66,h*.15,0,7);c.fill();}});
    D.sign(.27,.73,2.2,2.52,{w:.05,deep:.01,ground:null,draw:(c,w,h)=>{c.fillStyle="#f1f0ea";c.fillRect(0,0,w,h);c.fillStyle="#17181a";c.beginPath();c.arc(w*.26,h*.22,h*.09,0,7);c.fill();c.fillRect(w*.21,h*.32,w*.1,h*.5);c.fillRect(w*.5,h*.45,w*.38,h*.27);c.fillRect(w*.56,h*.27,w*.26,h*.2);for(const x of [.58,.8]){c.beginPath();c.arc(w*x,h*.74,h*.09,0,7);c.fill();}}});
    {const disc=(F,v,ru,rv,w,o)=>{const at=k=>[.5+ru*Math.cos(k*PI/6),v+rv*Math.sin(k*PI/6)];for(const k of [0,1,2,3,4,5]){const a=k-3;F.slab([at(6-a),at(a),at(a+1),at(5-a)],w-.004,w,o);}};
      const [x,z]=K(-15.7,4.3);pipe([[x,0,z],[x,.16,z]],[.26,.2],{colour:"222426",kind:"rubber",sides:14,cap:true});pipe([[x,.1,z],[x,.3,z]],.06,{colour:"222426",kind:"rubber",sides:8});
      for(const [F,k] of [[facing(K(-15.7,4.3),toNW),1],[facing(K(-15.7,4.3),toNW.map(v=>-v)),0]]){disc(F,.78,.21,.6,.04,{colour:"d99a1e",kind:"paint",dirt:.2});if(k){disc(F,1.12,.17,.17,.05,{colour:"2467ad",kind:"paint"});F.slab([[.44,1.04],[.47,1.01],[.6,1.17],[.57,1.2]],.05,.056,{colour:"f1f0ea",kind:"paint"});F.slab([[.41,.99],[.52,1],[.52,1.03],[.41,1.1]],.05,.056,{colour:"f1f0ea",kind:"paint"});}}}
    street.post(...put(-8.8,9.9),3.4,"d59a1c");street.plate(...put(-8.8,9.9),face(toNW),{v:2.35,w:.5,h:.95,post:false,draw:(c,w,h)=>{c.fillStyle="#e39a1d";c.fillRect(0,0,w,h*.46);c.fillStyle="#eceae4";c.fillRect(0,h*.46,w,h*.54);c.fillStyle="#1f4f9c";c.beginPath();c.arc(w/2,h*.23,w*.3,0,7);c.fill();c.strokeStyle="#c5282c";c.lineWidth=w*.07;c.stroke();c.beginPath();c.moveTo(w*.3,h*.12);c.lineTo(w*.7,h*.34);c.stroke();letter(c,w,h,["上午 7",.5,.6,.15,"#1d1f22"]);letter(c,w,h,["下午 7",.5,.84,.15,"#1d1f22"]);}});
    name(-7,7.6,"","");name(-8.3,-3.2,"","");street.post(...put(-10.9,-3.4),3.1,"d59a1c");
    // Yellow line round the north corner, words for those who cross both branches, giving way to Nathan Road.
    const bend=[[-13.8,10.3],[-12.8,8.9],[-11.4,7.9],[-9,7],[-4,6.3],[4,6.1]];bend.slice(1).forEach((q,i)=>street.line(...sd(K(...bend[i])),...sd(K(...q)),YELLOW,.12));
    const say=(u,v,en,zh,to)=>street.mark(...sd(K(u,v)),to,2.6,.95,(x,w,h)=>{x.globalAlpha=.75;letter(x,w,h,[en,.5,.3,.42,"#d6d4cc",{latin:true,weight:700,fit:.9}]);letter(x,w,h,[zh,.5,.74,.42,"#d6d4cc"]);x.globalAlpha=1;});
    say(-10.6,6.4,"LOOK RIGHT","望右",NOR);say(-11,3.6,"LOOK LEFT","望左",SOU);
    for(let i=0;i<5;i++)for(const k of [0,.35]){const v=-.9-i*.62;street.line(...sd(K(-17.3+k,v)),...sd(K(-17.3+k,v-.36)),WHITE,.2);}
  }
  // The fire hydrant by Nathan Road (2022-04-09).
  {const [x,z]=K(5.5,6.9);pipe([[x,0,z],[x,.75,z]],.11,{colour:"b3261f",kind:"paint",sides:12,cap:true});pipe([[x-.2,.5,z],[x+.2,.5,z]],.07,{colour:"b3261f",kind:"paint",sides:10,cap:true});}
}};
})();
