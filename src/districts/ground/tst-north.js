// 彌敦道東側北段：昌興大廈至安樂大廈。逐幢照有日期的照片做，出處見 studio/districts/tst.md。
// s 由 (13, 200) 起沿彌敦道向北，d 向西為正。招牌只寫照片拍到的字。
// The sizes were read off photographs whose cameras were fitted again for this part: a011 (2026-01), c030 (2021-08),
// c043 (2022-08), a013 (2026-01), d055 and d054 (2021-03). The outlines on record are those of the ground floors; the
// floors above stand out over the pavement by 1 to 3.5 m.
(window.HK_TST_SIDES??={}).north={
cuts:[
  [299.2,-47.8,299.8,-16.7],[299.8,-16.7,299,-15.9],[299,-15.9,298.3,-15.8],[298.3,-15.8,290.7,-15.6],
  [359.6,-46,359.8,-12.7],[359.8,-12.7,344.3,-12.7],[344.3,-12.7,344.2,-45.9],
  [344.3,-15.3,313,-15.1],[313,-15.1,312.8,-45.7],
  [388.7,-16.9,374.7,-16.7],[374.7,-16.7,374.4,-59],
  [410.1,-14.8,388.8,-14.6],[388.8,-14.6,388.7,-24.7],
  [334.9,-57.7,334.9,-47.9],[334.9,-47.9,314,-47.6],[314,-47.6,320,-73.9],[320,-73.9,337.3,-69.8],[337.3,-69.8,334.9,-57.7]],
make({front,street,odd,even,mid,letter,rand,pipe}){
  const range=(n,f)=>Array.from({length:n},(_,i)=>f(i)),pick=a=>a[Math.floor(rand()*a.length)],LATIN={latin:true};
  const dark=c=>({colour:c,kind:"metal",dirt:.3});
  // Corner from a face looking north into the one looking west: n chords of a quarter circle, left to right.
  const bend=(s,d,r,n)=>range(n,i=>{const p=k=>{const t=k/n*Math.PI/2;return [s+r*Math.cos(t),d+r*Math.sin(t)];};return front(...p(i),...p(i+1));});
  const flat=(F,u0,u1,v,w0,w1,o)=>F.slope(u0,u1,v,w0,v,w1,o);   // level: looks down if w1 is further out, up if further in
  // The quarter disc under a rounded corner, its rim on the chords.
  const disc=(s,d,r,v,c)=>{const [x,z]=street0(s,d);pipe([[x,v+.3,z],[x,v,z]],r,{colour:c,sides:40,kind:"plaster",cap:true});};
  const room=h=>({...h,deep:.002});   // a shop with a room behind it: its side walls already reach the front
  // What stands on the floor of a shop, by its trade: shelves end-on to the street with packets on them, a lit glass
  // counter of cameras, rails and a table of folded clothes. The arrangement is typical; only the trades come from photographs.
  const stock=(F,u0,u1,what,{w=-.8,far=-2.5,lit=1,y=.02}={})=>{const q=(a,b,c,d,e,g,o)=>F.box(a,b,c,d,e,g,{kind:"paint",small:true,light:lit,dirt:.1,...o}),PACK=["f0ece6","d8a7b4","c9b27a","7f9fb8","8fb39a","b23a4a","2b2a30","e6d3c6"],CLOTH=["d9d5ca","3a4656","b9843c","7d3a30","2c2d30","6f7a5c","a9adb0"];
    if(what==="beauty")for(let u=u0+.6;u<u1-.4;u+=1.55){F.box(u-.27,u+.27,y,y+1.45,far,w,{kind:"beauty",colour:"ddd3c9",dirt:.95,light:lit*1.15});for(const v of [.42,.77,1.12,1.45]){q(u-.33,u+.33,y+v-.03,y+v,far,w+.13,{colour:"f1eee8"});for(let i=0;i<5;i++){const x=u-.27+i*.11,h=v>1.4?.12+.14*rand():.12+.12*rand();q(x,x+.09,y+v,y+v+h,w+.02,w+.1,{colour:pick(PACK),skip:"bu"});}}}
    else if(what==="gadgets"){q(u0+.08,u1-.08,y,y+.42,w-.55,w,{colour:"d5d7d8"});q(u0+.08,u1-.08,y+.42,y+1.0,w-.55,w-.5,{colour:"eef1f2",kind:"lamp",light:.5});for(const v of [.42,.70,1.0])q(u0+.08,u1-.08,y+v,y+v+.025,w-.55,w,{colour:"c3c9cb",kind:"metal"});
      for(const v of [.445,.725,1.025])for(let u=u0+.2;u<u1-.2;u+=.19){if(rand()<.12)continue;const c=rand()<.75?"1c1d20":pick(["c9ccce","8d2326","dcdad2"]);q(u-.065,u+.065,y+v,y+v+.095,w-.3,w-.22,{colour:c,skip:"bu"});F.pipe([[u,y+v+.045,w-.22],[u,y+v+.045,w-.22+.05+.08*rand()]],.036,{colour:"17181a",sides:6,cap:true});}
      F.plane(u0+.08,u1-.08,y+.42,y+1.02,w+.01,{kind:"glass",colour:"20262a",dirt:-1});for(let u=u0+.35;u<u1-.3;u+=.62){q(u,u+.5,y+1.35,y+1.66,far-.02,far+.05,{colour:"14171c",skip:"b"});q(u+.03,u+.47,y+1.38,y+1.63,far+.05,far+.06,{colour:pick(["3f86c8","4aa3b8","d8dde2","7a5fb0"]),kind:"lamp",light:.5,skip:"btulr"});}}
    else{for(const [a,c,z] of [[u0+.25,(u0+u1)/2-.15,w],[(u0+u1)/2+.25,u1-.2,w-.7]]){F.pipe([[a,y+1.5,z],[c,y+1.5,z]],.018,{colour:"b9bab6",sides:4});for(const x of [a,c])F.pipe([[x,y,z],[x,y+1.5,z]],.018,{colour:"b9bab6",sides:4});for(let u=a+.05;u<c-.06;u+=.12)q(u,u+.065,y+.55+.35*rand(),y+1.48,z-.2,z+.2,{colour:pick(CLOTH),kind:"cloth",skip:"bu"});}
      const m=(u0+u1)/2;q(m-.6,m+.6,y+.68,y+.74,w-.55,w+.1,{colour:"8a6a48"});for(const x of [-.55,.5])q(m+x,m+x+.05,y,y+.68,w-.5,w+.05,{colour:"8a6a48"});for(let i=0;i<4;i++)for(let k=0,n=2+Math.floor(rand()*3);k<n;k++)q(m-.55+i*.29,m-.31+i*.29,y+.74+k*.05,y+.785+k*.05,w-.35,w-.02,{colour:pick(CLOTH),kind:"cloth",skip:"bu"});}};
  // A bank's lobby behind its glass: machines with a lit screen in a dark surround against the back, a ledge, a queue rail.
  const lobby=(F,u0,u1,{w=-1.4,tone="33445c",lit=.8}={})=>{const q=(a,b,c,d,e,g,o)=>F.box(a,b,c,d,e,g,{kind:"metal",small:true,light:lit,dirt:.1,...o});q(u0+.05,u1-.05,1.95,2.45,w,w+.12,{colour:tone,kind:"lamp",light:.35});for(let u=u0+.15;u<u1-.7;u+=.95){q(u,u+.78,.02,1.9,w,w+.35,{colour:tone});q(u+.16,u+.62,1.15,1.5,w+.35,w+.36,{colour:"9cc6e0",kind:"lamp",light:.6});q(u+.12,u+.66,.86,.94,w+.35,w+.5,{colour:"b9bdc0"});q(u+.2,u+.58,1.6,1.7,w+.35,w+.36,{colour:"e9ecee",kind:"lamp",light:.5});}};
  const street0=(s,d)=>{const f=front(s,d,s-1,d);return [f.P(0,0,0)[0],f.P(0,0,0)[2]];};
  const fan=(s,d,r,v,n,c)=>{for(let i=0;i<n;i++){const p=k=>[s+r*Math.cos(k/n*Math.PI/2),d+r*Math.sin(k/n*Math.PI/2)];street.area([[s,d],p(i),p(i+1)],c,{kind:"plaster",y:v});}};

  // ==== 昌興大廈 Cheong Hing Building, 72: eleven ribbons of windows round a corner of 2.9 m radius. ====
  {
    const white="d3d4d2",ink="24252b",W=front(297.95,-13.5,290.7,-13.25),N=front(300.2,-47.8,300.83,-16.4),C5=bend(297.95,-16.4,2.9,5),C10=bend(297.95,-16.4,2.9,10),h=2.86,v0=10.75,rib=1.86,top=42.4;
    const o={colour:white,dirt:.42},m={colour:ink,kind:"metal",dirt:.15,skip:"btu"},r={...m,skip:"blr"};
    // glass, curtain, how many are drawn: from the bottom upwards (2026-01).
    const look=[["17181b",null,0],["3a4044","8d8f8b",.35],["2a211d","5b4538",.25],["31403f","4f8a80",.7],["2b221e","4d3a30",.35],["4c5355","aeb0a8",.75],["4a5052","a7a9a2",.7],["5b656c","b9bdb8",.45],["33393f","8f9698",.35],["565d5c","b8bba5",.65],["26272b","6e6a62",.15]];
    const ribbon=(F,k,n,u1=F.L)=>{const [g,c,p]=look[k],a=v0+k*h,b=a+rib,w=u1/n;
      F.wall(0,u1,a,b,[{u0:0,u1,v0:a,v1:b,deep:.13}],o);
      for(let i=0;i<n;i++){const x=i*w,y=x+w;
        F.plane(x,y,a,b,-.13,{kind:"glass",colour:g,uv:[[0,0],[w,0],[w,rib],[0,rib]]});
        if(c&&rand()<p){const half=rand();F.plane(x+(half<.2?w*.45:.05),y-(half>.8?w*.45:.05),a+(rand()<.5?.5:.12),b-.1,-.122,{kind:"curtain",colour:c,small:true});}
        F.box(x-.055,x+.055,a,b,-.13,.05,m);if(rand()<.35)F.box(x+w*.5-.02,x+w*.5+.02,a+.48,b-.34,-.13,-.08,{...m,small:true});
        // One light in twenty stands open.
        if(k&&rand()<.05)F.slab([[x+.06,a+.5],[y-.06,a+.5],[y-.06,b-.4],[x+.06,b-.4]],.2,.24,{kind:"glass",colour:"8b979c"});}
      for(const [p,q] of [[a,a+.09],[a+.42,a+.48],[b-.34,b-.28],[b-.08,b]])F.box(0,u1,p,q,-.13,.0,r);};
    for(let k=0;k<11;k++){ribbon(N,k,35);C5.forEach(F=>ribbon(F,k,1));ribbon(W,k,9,7.02);}
    const band=(F,a,b)=>{F.plane(0,F.L,a,b,0,o);F.box(0,F.L,b-.13,b-.05,0,.05,{...o,skip:"blr"});};
    for(const F of [N,...C10,W]){band(F,9.6,v0);for(let k=0;k<11;k++)band(F,v0+k*h+rib,k<10?v0+(k+1)*h:top);F.box(0,F.L,top-.02,top+.12,-.3,.1,{...o,skip:"blr"});}
    // The south end is a plain white strip, with its rain pipe; the shaft is closed back to the wall.
    W.box(7.02,W.L,9.6,top,-.2,.06,o);W.pipe([[6.95,top,.1],[6.95,9.7,.1]],.05,{colour:"b9bbb8"});front(290.7,-13.25,290.7,-15.7).plane(0,2.45,9.6,top+.1,0,o);front(300.2,-49,300.2,-47.8);
    for(const u of [5.2,18.4,29.2])N.pipe([[u,top,.07],[u,9.7,.07]],.04,{colour:"b9bbb8"});N.box(-.12,0,9.6,top+.1,-1,.02,o);
    // Soffit and roof edge over the pavement.
    const under={colour:"b4b2b0",dirt:.4,light:.8};flat(N,0,N.L,9.6,-1.3,0,under);flat(W,0,W.L,9.6,-2.9,0,under);disc(297.95,-16.4,2.9,9.61,"b4b2b0");
    for(const p of [[[300.2,-47.8],[300.83,-16.4],[299,-16.4],[299,-47.8]],[[297.95,-13.5],[290.7,-13.25],[290.7,-16.4],[297.95,-16.4]]])street.area(p,"8d8b86",{kind:"plaster",y:top+.05});fan(297.95,-16.4,2.9,top+.05,10,"8d8b86");
    for(const F of [front(299.2,-47.8,299.8,-16.7),front(299.8,-16.7,299,-15.9),front(299,-15.9,290.7,-15.6)])F.box(0,F.L,top,43.6,-.25,0,{...o,skip:"bt"});
    // Window units on brackets: few on Nathan Road, more along Humphreys Avenue and at its far end.
    for(const [k,u] of [[9,1.9],[9,3.3],[9,6.2],[8,.6],[8,6.3],[7,2.6],[7,4.4],[1,1.6],[1,3.2]])W.ac(u,v0+k*h+.95,{type:"window",wide:.68,colour:"a8a8a2",w:.05});
    for(let k=0;k<11;k++)for(const u of [[4.2,6.1,8.6,15.5,17,19.2],[2.2,5.6,17.8,24.6],[8.5,13.2,20.5],[6.8,16.4],[12.9,27.6],[],[3.4,14.2],[26.8],[9.4,21.7,24.5],[4.1,10.3,16.5,22.8,25],[1.8,3.2,4.7]][k])N.ac(u+rand()*.5,v0+k*h+(k%3?.2:.9),{type:rand()<.8?"window":"split",wide:.68+rand()*.12,w:.05});
    // 髮治根源 hair lab, one letter to a pane, on the lowest ribbon round the corner (2021-12).
    const say=(F,u0,u1,t,x={})=>F.sign(u0,u1,v0+.1,v0+1.56,{w:-.12,deep:.04,ground:"17181b",edge:"d9dbd8",glow:.25,lines:[[t,.5,.52,.62,"#f0f1ee",{weight:600,...x}]]});
    "髮治根".split("").forEach((t,i)=>say(C5[i+2],.07,C5[0].L-.07,t));["源","h","a","i","r","","l","a","b"].forEach((t,i)=>t&&say(W,i*.78+.07,i*.78+.71,t,i?LATIN:{}));
    // The floors inside the building line: a lit screen 4.4 m high round the corner, old wall and machines beside it.
    const G=front(299.2,-47.8,299.82,-15.9),K=front(299.82,-15.9,290.7,-15.6),g={colour:"a3a19c",dirt:.8};
    const lights=[[2.2,4.4],[5.4,7.6],[8.7,10.9],[12,14.2],[15.2,17.4]].map(([a,b])=>G.window(a,b,6.9,8.7,{panes:2,frame:"3a3a3a",glass:"23282a"}));
    // 周大福 (2022-07-06): lit show windows in dark bronze, an entrance lined with wood, its name over it and on a board at the far
    // end; a white light box on the dark stone beside it whose words cannot be read. How far the windows run east is inferred.
    const bronze={colour:"231b18",kind:"metal",dirt:.2},door=G.gate(16.2,17.6,{top:2.6,behind:"191817",colour:"3b3a38"}),s1=room(G.shop(.5,8,{top:2.8,type:"glass",panes:5,sells:"jewels",frame:"2a211c",room:"d2a566",floor:"a98a62",lit:1.1})),s2=room(G.shop(8.4,10.7,{top:2.8,type:"glass",panes:2,goods:0,inside:1.4,frame:"2a211c",room:"c89a5c",floor:"a98a62",lit:1.1})),s3=room(G.shop(11.1,14.2,{top:2.8,type:"open",goods:0,inside:1.45,room:"c8975a",floor:"b39468",lit:1.15}));
    G.wall(0,18.2,0,9.6,[door,s1,s2,s3,...lights],g);
    for(const [a,b] of [[0,.5],[8,8.4],[10.7,11.1],[14.2,16.2],[17.6,18.2]])G.plane(a,b,.02,2.9,.02,{colour:a>14?"2b2725":"231b18",kind:a>14?"stone":"metal",dirt:.2});for(const u of [11.15,12.5,13.9])G.box(u,u+.25,.02,2.8,-.5,-.2,{colour:"b98a50",kind:"slats"});
    G.box(0,15.6,2.86,3.9,0,.22,{...bronze,skip:"b"});G.box(15.6,18.2,2.86,3.9,0,.1,{colour:"2b2725",kind:"stone",skip:"b"});G.box(.1,15.5,2.8,2.86,.12,.2,{colour:"ffd798",kind:"lamp",skip:"b"});
    G.sign(10.7,15.1,3.0,3.78,{w:.22,deep:.05,ground:"231b18",glow:.75,lines:[["周大福",.25,.52,.86,"#fbfaf4",{weight:700}],["CHOW TAI FOOK",.71,.52,.44,"#fbfaf4",LATIN]]});
    G.blade(.25,2.95,3.95,{from:.3,reach:1.4,ground:"3a1015",edge:"5a1c22",glow:.6,lines:[["周大福",.5,.36,.42,"#fbfaf4",{weight:700}],["CHOW TAI FOOK",.5,.76,.17,"#fbfaf4",LATIN]]});
    for(const [u,v] of [[13.95,2.0],[13.95,1.5]])G.sign(u,u+.3,v,v+.36,{w:-.18,deep:.03,ground:"7d1620",glow:.3,lines:[["周",.5,.5,.62,"#f0d9a8"]]});G.sign(8.05,8.35,.15,2.3,{w:.04,deep:.03,ground:"6fa9d6",glow:.3});
    G.blade(15.9,2.45,2.85,{from:.12,reach:.85,ground:"f1f1ee",edge:"2b2b2b",glow:.7});
    // The canopy, white with a round end, lamps on arms below it.
    const lid={colour:"dcdad4",dirt:.45};G.box(1,18.2,4.25,4.66,0,1.4,{...lid,skip:"bu"});flat(G,1,18.2,4.25,0,1.4,{colour:"f0dcb8",kind:"paint",light:1.35,dirt:.2});G.pipe([[1,4.66,.7],[1,4.25,.7]],.7,{colour:"e6d8bc",sides:14,cap:true});for(const u of [3,6.5,10,13.5,16.6])G.box(u-.14,u+.14,4.08,4.2,.8,1.1,{...dark("2f3033"),small:true,skip:""});
    for(const [u,w] of [[1.2,1],[2.5,1],[4.1,.9],[6.4,1.2],[8,1],[9.6,1],[11.6,1.2],[13.2,.9]])G.ac(u,4.75+rand()*.5,{wide:w,bracket:false,drip:false});G.box(.5,14.4,6.35,6.55,.05,.4,{colour:"9d9b94",kind:"metal",dirt:.6});for(const u of [14.9,15.4,17.8])G.pipe([[u,6.6,.12],[u,4.1,.12]],.06,{colour:"b5b3ab"});
    for(const [F,a,b] of [[G,18.2,G.L],[K,0,K.L]])F.plane(a,b,3.95,9.6,0,{colour:"2a2b30",kind:"metal"});
    const city=(x,w,h,seed)=>{const t=x.createLinearGradient(0,0,w,h);t.addColorStop(0,"#1d2150");t.addColorStop(1,"#262e63");x.fillStyle=t;x.fillRect(0,0,w,h);const a=h*.12,b=Math.min(w*.36,h*.95),s=x.createLinearGradient(0,a,0,h*.9);s.addColorStop(0,"#b9b2dc");s.addColorStop(.6,"#e3b6cf");s.addColorStop(1,"#6d86c4");x.fillStyle=s;x.fillRect(a,a,b,h*.78);x.fillStyle="#46568f";for(let i=0;i<12;i++){const k=((i*seed)%7)/7;x.fillRect(a+b*i/12,h*(.62-.2*k),b/13,h*(.2+.2*k));}x.fillStyle="#d5d3df";x.beginPath();x.moveTo(a,h*.9);x.lineTo(a+b*.75,h*.72);x.lineTo(a+b,h*.9);x.fill();x.fillStyle="rgba(240,240,250,.85)";for(let i=0;i<5;i++)x.fillRect(w*.52,h*(.22+.11*i),w*(.36-.05*((i*seed)%4)),h*.035);};
    G.sign(18.45,G.L+.24,4.65,9.1,{deep:.22,ground:"1d2150",side:"17181c",glow:.45,px:40,draw:(x,w,h)=>city(x,w,h,3)});K.sign(-.24,K.L-.1,4.65,9.1,{deep:.22,ground:"1d2150",side:"17181c",glow:.45,px:46,draw:(x,w,h)=>city(x,w,h,5)});
    // citibank 花旗銀行: blue panels, a white canopy edge with glass over it, steps to the door near the corner (2020-06, 2026-01).
    const blue="24407c",q={colour:blue,kind:"metal",dirt:.12},way=room(G.shop(26.1,28.4,{top:2.95,type:"glass",panes:2,goods:0,inside:1.4,frame:"8f9294",room:"b9b3a4",floor:"8a857c",sill:.55})),cash=room(K.shop(2.2,3.9,{top:2.5,type:"open",goods:0,inside:1.1,room:"d8dce0"})),win=room(K.shop(4.8,8.6,{top:2.8,type:"glass",panes:3,frame:"20418f",room:"c3cbd4",goods:0,inside:1.45}));
    G.wall(18.2,G.L,0,3.95,[way],q);K.wall(0,K.L,0,3.95,[cash,win],q);
    for(let i=0;i<3;i++)G.box(25.7-i*.0,28.7+i*.15,.02+0,.52-i*.17,0,.35+i*.33,{colour:"6d6b69",kind:"stone"});
    G.sign(20.2,25.3,.4,2.95,{deep:.05,ground:"eef1f3",px:50,draw:(x,w,h)=>{const t=x.createLinearGradient(0,0,w*.5,h);t.addColorStop(0,"#5bb4da");t.addColorStop(1,"#2f7fb9");x.fillStyle=t;x.fillRect(0,0,w*.52,h);x.fillStyle="#7d8ea0";x.fillRect(w*.12,h*.62,w*.3,h*.22);x.fillStyle="#2f5fa8";for(let i=0;i<7;i++)x.fillRect(w*.57,h*(.12+.1*i),w*(.36-.06*(i%3)),h*.028);}});
    G.sign(28.75,30.2,.6,2.95,{deep:.08,ground:"242a35",glow:.2,px:50,draw:(x,w,h)=>{x.fillStyle="#7f93b5";x.fillRect(w*.08,h*.06,w*.84,h*.56);x.fillStyle="#d9dee6";for(let i=0;i<4;i++)x.fillRect(w*.2,h*(.14+.1*i),w*.6,h*.03);}});
    G.sign(25.9,28.9,3.05,3.8,{ground:null,deep:.05,glow:.3,lines:[["citibank",.5,.5,.82,"#f4f6f8",{latin:true,weight:600}]]});G.sign(18.6,20.1,2.95,3.45,{ground:null,deep:.04,glow:.3,lines:[["花旗銀行",.5,.5,.75,"#f4f6f8",{weight:600}]]});
    K.sign(1.2,3.7,3.1,3.75,{ground:null,deep:.05,glow:.3,lines:[["citibank",.5,.5,.85,"#f4f6f8",{latin:true,weight:600}]]});K.sign(4,5.8,3.12,3.7,{ground:null,deep:.05,glow:.3,lines:[["花旗銀行",.5,.5,.72,"#f4f6f8",{weight:600}]]});K.sign(.9,1.95,.3,2.7,{deep:.04,ground:"9fd0e4",px:60,draw:(x,w,h)=>{x.fillStyle="#f4f8fa";x.fillRect(w*.15,h*.1,w*.7,h*.3);}});
    for(const [F,a,b] of [[G,18.2,G.L+.55],[K,-.55,K.L]]){F.box(a,b,3.95,4.5,0,.55,{colour:"dfe2e1",kind:"metal",dirt:.25});F.plane(a,b,4.35,4.75,1.25,{kind:"glass",colour:"9db3b0",dirt:-1});flat(F,a,b,4.52,1.25,.5,{kind:"glass",colour:"a9bbb8",dirt:-1});for(let u=a+.6;u<b;u+=1.7)F.box(u-.025,u+.025,4.5,4.62,.4,1.25,{...dark("b5b9ba"),small:true});}
    lobby(K,4.8,8.6);G.foot();K.foot();
  }

  // ==== 金鑾大廈 Majestic House, 80: white rails and posts over grey panels, twelve storeys round a corner of 3.3 m. ====
  {
    const rail="dcdddb",grey="7c7e86",deep="74767e",b0=9.84,h=2.95,top=48.6,W=front(356.9,-9.2,344.3,-9.2),N=front(360.2,-46,360.2,-12.5),C=bend(356.9,-12.5,3.3,5),E=W.L-.45,half=5.75;
    const p={colour:grey,dirt:.5},r={colour:rail,dirt:.45},b=k=>b0+k*h;
    // Looks of a flat's windows: frame, glass, curtain, panes to a metre, top light.
    const LOOK={white:["d3d5d2","5b6568","b9bcb6",1.1,.26],tan:["8d8577","4b453c","9b927f",1.5,.24],black:["2b2b30","2a2b33",null,.95,.0],brown:["4a4340","2d2928","6a5f55",1.6,.3],teal:["5c6467","3c5b5c","7fa19c",.8,0],big:["b9bcba","5c6668",null,.45,0],grill:["c9cbc9","495054","a8aaa4",1.3,.3]};
    const panes=(F,u0,u1,k,how,v=b(k)+1.55,t=b(k+1))=>{const [frame,glass,curtain,per,up]=LOOK[how],w={w:-.02,deep:.14,panes:Math.max(1,Math.round((u1-u0)*per*(F===N&&u1<20?.55:1))),top:up,frame,glass,curtain:curtain&&rand()<.65?curtain:null,bar:.05};
      F.window(u0,u1,v,t,w);if(how==="grill"&&F!==N)for(const y of [.3,.55,.8])F.box(u0,u1,v+(t-v)*y-.01,v+(t-v)*y+.01,-.1,-.08,{...dark("d9dad8"),small:true});};
    // One storey of a face: rails, panel, posts, and what stands above them. `flats` is a list of [from, to, look or "wall", …windows in the wall].
    const storey=(F,k,flats,u1,n,{open=[]}={})=>{const v=b(k),w=u1/n;
      F.box(0,u1,v,v+.37,-.1,.0,{...r,skip:"blr"});F.plane(0,u1,v+.37,v+1.19,-.1,{...p,colour:deep});F.box(0,u1,v+1.17,v+1.55,-.1,0,{...r,skip:"blr"});F.box(0,u1,v+1.47,v+1.55,0,.05,{...r,skip:"blr"});
      for(let i=0;i<=n;i++){const x=Math.min(u1-.05,Math.max(.05,i*w));F.box(x-.065,x+.065,v+.26,v+1.36,-.1,.09,{...r,skip:"bu"});}
      for(const [a,c] of open)F.plane(a,c,v+1.18,v+1.56,.056,p);
      for(const [a,c,how,...holes] of flats){if(how!=="wall"){panes(F,a,c,k,how);continue;}F.wall(a,c,v+1.55,v+h,holes.map(([x,y])=>({u0:x,u1:y,v0:v+1.6,v1:v+h-.12,deep:.14})),{...p,w:-.02});for(const [x,y,q="white"] of holes)panes(F,x,y,k,q,v+1.6,v+h-.12);}};
    // Tin roofs on brackets that tenants put over a row of windows.
    const shed=(F,u0,u1,v,reach=.85,c="66666a")=>{F.slope(u0,u1,v-.16,reach,v+.1,-.02,{colour:c,kind:"slats",dirt:.8});F.slope(u0,u1,v+.08,-.02,v-.18,reach,{colour:"4a4a4d",kind:"metal",light:1.2});F.box(u0,u1,v-.24,v-.15,reach-.03,reach+.01,dark("4c4c4f"));for(let u=u0+.4;u<u1;u+=1.6)F.pipe([[u,v-.6,0],[u,v-.17,reach-.1]],.015,{colour:"3a3a3c",sides:4});};
    // Nathan Road, left half and right half, from the bottom upwards (2021-03, 2026-01).
    const left=[["white"],["wall",[1,2.1]],["white"],["brown"],["wall",[.3,1.3],[3.2,4.6]],["wall",[.4,1.6],[3.1,4.8,"tan"]],["black"],["white"],["white"],["teal"],["white"],["brown"]],right=["grill","tan","tan","brown","big","brown","tan","white","white","big","white","tan"],round=["big","wall","white","white","wall","wall","black","white","white","teal","white","brown"];
    for(let k=0;k<12;k++){
      const [how,...holes]=left[k],flats=[[0,half-.12,how,...holes]];let u=half+.12;while(u<E-1){const e=E-u<4?E:u+2.2+rand()*1.2;flats.push([u,e,rand()<.75?right[k]:pick(["white","big","tan"])]);u=e;}
      storey(W,k,flats,E,11,{open:k===6?[[0,half]]:k===4||k===6?[[half,E]]:[]});
      C.forEach((F,i)=>storey(F,k,[[0,F.L,round[k]==="wall"?"wall":round[k],...(round[k]==="wall"&&(i===1||i===4)?[[.1,.95,k===4?"tan":"white"]]:[])]],F.L,1,{open:k===6?[[0,F.L]]:[]}));
      const far=[];for(let a=0;a<N.L-.5;){const e=N.L-a<4.6?N.L:a+2.6+rand()*2,q=pick(["wall","wall","white","white","tan","grill","teal","brown"]);far.push([a,e,q,...(q==="wall"?[[a+.4+rand()*.5,a+1.5+rand()*.8,pick(["white","tan","brown"])]]:[])]);a=e;}storey(N,k,far,N.L,30);
    }
    for(const [v,a,c] of [[b(4)-.02,0,E+.45],[b(5)-.02,half,E+.3],[b(8)-.02,0,half],[b(11)-.02,0,half-.1]])shed(W,a,c,v);for(const v of [b(4),b(8),b(11)])for(const F of C)shed(F,-.13,F.L+.13,v-.02);shed(N,24,N.L,b(4)-.02);shed(N,10,N.L,b(8)-.02);shed(N,16,N.L,b(11)-.02);shed(N,3,12,b(6));
    // The top: a glazed floor under a dark eave, set back over the corner and flush on the right.
    const eave=45.35;for(const [F,a,c] of [[N,0,N.L],...C.map(F=>[F,0,F.L]),[W,0,half]]){shed(F,F===W||F===N?a:-.13,F===W||F===N?c:F.L+.13,eave,.8);}
    const PN=front(360.05,-46,360.05,-9.35),PW=front(360.05,-9.35,344.3,-9.35);for(const [F,a,c] of [[PN,0,PN.L],[PW,0,8.9]]){const holes=[];for(let u=a+(F===PW?.9:.4);u<c-1.5;u+=2.55)holes.push(F.window(u,u+2.2,45.75,47.85,{panes:3,frame:"b9bcba",glass:"8f9a98",curtain:"d0d3cd",deep:.1}));F.wall(a,c,45.3,top,holes,p);F.box(a,c,top-.35,top,-.2,.3,{colour:"47474b",kind:"metal",dirt:.7});}
    {const a=half,holes=[W.window(a+.3,a+2.9,44.0,46.3,{panes:4,top:.25,frame:"cfd1ce"}),W.window(a+3.2,E-.2,44.0,46.3,{panes:4,top:.25,frame:"9a958c"})];W.wall(a,W.L,b(12)-1.0+.0,top,holes,{...p,w:-.02});W.box(a,E,47.5,47.62,0,.75,{colour:"39393c",kind:"metal"});W.box(a-.05,a,45.3,top,-.15,-.02,p);}
    // The dark fin at the south end, the drain stack between the two flats.
    W.box(E,W.L+.05,b0,top+.25,-.4,.16,{colour:"62646b",dirt:.6});for(const x of [-.1,.02,.13])W.pipe([[half+x,46,.1],[half+x,b0,.1]],.05,{colour:x?"4b4c50":"8f9092"});
    // The painted south wall with its small windows, seen above Manson House.
    {const S=front(344.3,-9.2,344.2,-45.9),q={colour:"8b8d95",dirt:.5},holes=[],cols=[[2.4,3.7],[5.6,7.2],[9.7,10.9],[12.5,13.7],[15.1,16.7],[20.2,21.4],[24,25.4],[28.6,29.8],[32.6,34]];
      for(let k=0;k<12;k++)cols.forEach(([a,c],i)=>{if(k===11&&i%3===2||rand()<.06)return;const big=k<6&&i<2,x=big?a-.8:a,v=b(k)+(k<6?1.65:1.8);if(i>4){S.plane(x-.05,c+.05,v-.05,b(k)+2.9,.01,{colour:"c3c5c2",kind:"paint"});S.plane(x,c,v,b(k)+2.85,.02,{colour:"41484b",kind:"glass"});return;}   // behind the tower of 文遜大廈, 3.6 m off: flat
        holes.push(S.window(x,c,v,b(k)+2.85,{panes:big?4:2,top:big?.25:0,frame:pick(["d5d7d4","c3c5c2","55504a"]),glass:"41484b",deep:.12}));
        if(i<5&&rand()<.45)S.ac((x+c)/2+(rand()-.5)*.8,v-(rand()<.5?.75:-.55),{type:rand()<.5?"window":"split",wide:.72});if(i<5&&rand()<.22)S.box(x-.15,c+.15,b(k)+2.95,b(k)+3.02,0,.55,{colour:"57585b",kind:"metal"});});
      S.wall(0,S.L,b0,top,holes,q);S.wall(0,3.5,b0-.02,b0,[],q);S.plane(3.5,S.L,0,b0,0,q);S.box(0,S.L,top-.02,top+.25,-.3,.05,q);shed(S,-.1,10.5,b(4)-.02,.7);for(const u of [4.4,8.3,11.7,14.6])S.pipe([[u,top-1,.08],[u,b0+.3,.08]],.05,{colour:"5b5c5f"});S.patch(3,18,30,48,"696b72");S.patch(16,30,20,44,"62646b");}
    for(const F of [front(359.6,-46,359.8,-12.7),front(359.8,-12.7,344.3,-12.7)])F.plane(0,F.L,top-.1,50.8,0,p);
    for(const q of [[[360.2,-46],[360.2,-12.5],[356,-12.5],[356,-46]],[[356.9,-9.2],[344.3,-9.2],[344.3,-13],[356.9,-13]]])street.area(q,"77766f",{kind:"plaster",y:q[0][1]<-40?45.3:45.31});fan(356.9,-12.5,3.3,45.3,8,"77766f");street.area([[360.05,-9.35],[344.3,-9.35],[344.3,-13],[360.05,-13]],"77766f",{kind:"plaster",y:top-.02});
    // Outdoor units in rows on the rails, thickest in the right half.
    [[0,[7.2,8.1,8.9,9.8,10.6]],[1,[4.9,7.6]],[2,[1.6,6.6,8.9]],[3,[2.9,6.3,7.2]],[4,[6.4,7.3,9.2]],[5,[1.9,6.6,8.8,11.2]],[6,[4.9,6.2]],[7,[3.6,4.6,6.4]],[8,[1.4,2.7,6.3,8.4,9.3,10.3,11.4]],[9,[3.1,6.5,7.5,8.5,9.6,10.6,11.6]],[10,[1.3,2.3,3.3,6.9,8.2,9.3]],[11,[2.6,4.4,7.3,8.4,9.6,10.7]]].forEach(([k,list])=>list.forEach(u=>W.ac(u,b(k)+(k?.35:.5)+rand()*.35,{type:k%5===1||u<half&&rand()<.4?"window":"split",wide:.78+rand()*.12,w:.06})));
    for(let k=0;k<12;k++)for(let i=0;i<3+k%2;i++)N.ac(4+29*((i+rand())/(3+k%2)),b(k)+(rand()<.5?.5:1.7),{type:rand()<.45?"window":"split",wide:.76,w:.06});
    // Underside with its tapered beams; the wall below stands back 3.5 m from Nathan Road, 0.9 m from Cameron Road.
    const under={colour:"c3c4c2",dirt:.5};flat(W,0,W.L,b0,-3.6,0,under);flat(N,0,N.L,b0,-1.4,0,under);disc(356.9,-12.5,3.3,b0+.01,"c3c4c2");
    const G=front(359.2,-46,359.2,-12.7),K=front(359.2,-12.7,344.3,-12.7),g={colour:"787a80",dirt:.4};
    for(const u of [1.2,4.9,8.6,12.2])K.slab([[u,b0-.62],[u+.35,b0-.62],[u+.35,b0],[u,b0]],0,.7,under),K.slab([[u,b0-.3],[u+.35,b0-.3],[u+.35,b0],[u,b0]],.7,3.4,under);for(const u of [3,8,13,18,23,28.2,32.6])G.slab([[u,b0-.35],[u+.3,b0-.35],[u+.3,b0],[u,b0]],0,.95,under);
    // Upper podium floors: dark windows, a screen, the words of a hairdresser (2022-07).
    const wins=[[27.9,30.1],[30.75,32.95]].map(([a,c])=>G.window(a,c,7.45,9.05,{panes:1,frame:"2b2b2d",glass:"1c1d1f",curtain:null,deep:.12}));for(const a of [2,6.4,10.8,15.2,19.6,24.3])wins.push(G.window(a,a+2.4,7.45,9,{panes:3,top:.3,frame:"37322f",glass:"2a2725"}));for(const a of [3,8,13,18,22.6,25.6,29.4])wins.push(G.window(a,a+2,4.95,6.1,{panes:3,top:.25,frame:"3a3431",glass:"33291f",curtain:null}));
    const west=[K.window(2.6,6.2,7.6,9.05,{panes:2,frame:"2b2b2d",glass:"1d1f21",curtain:null}),K.window(7.8,10.4,7.6,9.05,{panes:3,frame:"2b2b2d",glass:"24272a"}),K.window(11.4,14,7.6,9.05,{panes:3,frame:"34302d",glass:"24272a"}),K.window(2.8,4.4,4.95,6.1,{panes:3,top:.3,frame:"3a3431",glass:"33291f",curtain:null}),K.window(9.4,12.2,4.95,6.2,{panes:4,frame:"4b4a49",glass:"2b2d2e"})];
    const cam1=room(G.shop(28.1,30.9,{top:2.3,type:"glass",goods:1,sells:"gadgets",panes:3,frame:"c9cac7",room:"dfe3e2",lit:.8})),cam2=room(G.shop(30.95,33.2,{top:2.3,type:"open",goods:1,sells:"gadgets",room:"e3e4e0",lit:.8})),cam3=room(K.shop(.15,2.7,{top:2.3,type:"glass",goods:1,sells:"gadgets",panes:2,frame:"c9cac7",room:"dfe3e2",lit:.8})),cam4=room(K.shop(2.75,5.6,{top:2.3,type:"open",goods:.95,sells:"gadgets",room:"dedbd0",lit:.75}));
    const more=[G.shop(23.6,27.7,{top:2.7,type:"shutter",colour:"8b8b8a"}),G.shop(19,23.2,{top:2.7,type:"shutter",colour:"7d7d7c"}),room(G.shop(13.8,18.4,{top:2.6,type:"glass",goods:.4,sells:"wear",frame:"3a2a1c",room:"b08a55",lit:.7})),G.gate(12.2,13.4,{top:2.5,behind:"201e1c",colour:"8c8b87"}),room(G.shop(6.8,11.7,{top:2.7,type:"glass",frame:"2c2b2a",goods:.6,sells:"goods"})),G.shop(1,6.2,{top:2.7,type:"shutter",colour:"85847f"})],along=[room(K.shop(6.1,9.4,{top:2.6,type:"glass",goods:.7,sells:"wear",panes:3,frame:"d8d2c4",room:"d9c7a6"})),K.gate(9.75,10.9,{top:2.5,behind:"23211f",colour:"9a9993"}),room(K.shop(11.2,14.7,{top:2.6,type:"open",goods:.9,room:"d5cbb4"}))];
    // The camera shop (2022-07): lit glass counters of cameras and lenses along the pavement, red stools before them, screens behind.
    for(const [F,a,c,z] of [[G,28.15,30.85,-.32],[G,31,33.1,-.35],[K,.25,2.65,-.32],[K,2.8,5.5,-.35]])stock(F,a,c,"gadgets",{w:z,far:z-1.5,lit:1.1});for(const u of [31.6,32.5])for(const [y0,y1,rr] of [[.02,.6,.03],[.6,.68,.16]])G.pipe([[u,y0,.12],[u,y1,.12]],rr,{colour:y0>.5?"b3262c":"8f9294",sides:10,cap:true});
    stock(G,13.9,18.3,"wear");stock(K,6.2,9.3,"wear");stock(K,11.3,14.6,"beauty",{w:-.45});
    G.wall(0,G.L,0,b0,[...wins,cam1,cam2,...more],g);K.wall(0,K.L,0,b0,[...west,cam3,cam4,...along],g);
    for(const [F,a,c] of [[G,12,G.L+1.0],[K,-1,K.L]]){F.box(a,c,3.3,3.68,0,1.0,{colour:"cfcfca",dirt:.8});F.box(a,c,3.68,3.74,0,1.05,{colour:"b7b6b0",dirt:.8});}G.box(0,12,2.8,3.3,0,.4,{colour:"3a3836",kind:"metal"});
    const led=(x,w,h)=>{for(let i=0;i<w;i+=7)for(let j=0;j<h;j+=7){x.fillStyle=["#7c1420","#8e2a1c","#5a6b1e","#7a1a4a","#275a2c"][Math.floor(i/w*4.99)];x.fillRect(i,j,5,5);}};
    G.sign(28.1,33.4+.55,2.32,3.25,{deep:.5,ground:"33141a",glow:.5,px:110,draw:led,lines:[["SAMSUNG",.25,.54,.72,"#3fa6f0",{latin:true,weight:900,fit:.45}],["Canon",.73,.52,.88,"#ef2a2a",{serif:true,weight:900,fit:.44}]]});K.sign(-.5,5.7,2.32,3.25,{deep:.5,ground:"33141a",glow:.5,px:90,draw:led,lines:[["Canon",.66,.52,.9,"#ef2a2a",{serif:true,weight:900}]]});K.blade(.2,2.4,3.25,{from:1.05,reach:1.7,ground:"3a3a20",glow:.4,draw:led,lines:[["Canon",.5,.54,.72,"#ef2a2a",{serif:true,weight:900}]]});
    G.sign(25.2,32.4,3.78,4.8,{w:.35,deep:.14,ground:"5a2a7a",edge:"c8c8c4",glow:.12,lines:[["✝香港路德會頌恩堂✝",.5,.53,.68,"#f4f2f6",{weight:800,fit:.93}]]});G.sign(18.4,24.9,3.78,4.45,{w:.3,ground:"5a2a7a",edge:"c8c8c4",lines:[["HONG KONG LUTHERAN CHURCH",.5,.54,.52,"#f4f2f6",{latin:true}]]});
    G.sign(29.1,32.7,4.95,6.5,{w:.62,deep:.12,ground:"9cc8d8",edge:"d5d6d2",glow:.1,draw:(x,w,h)=>{const t=x.createLinearGradient(0,0,0,h);t.addColorStop(0,"#8cc3de");t.addColorStop(.55,"#e9e4cc");t.addColorStop(1,"#e0a45a");x.fillStyle=t;x.fillRect(w*.02,h*.05,w*.96,h*.9);x.fillStyle="#c79a35";x.fillRect(w*.83,h*.2,w*.035,h*.65);x.fillRect(w*.74,h*.36,w*.215,h*.075);x.beginPath();x.arc(w*.1,h*.42,h*.2,0,7);x.fillStyle="#1f2f55";x.fill();},lines:[["香港路德會頌恩堂",.47,.24,.2,"#1c2340",{kai:true,fit:.5}],["週六崇拜　下午5時正",.46,.49,.14,"#26304a",{weight:600}],["主日崇拜　上午11時正",.46,.69,.14,"#26304a",{weight:600}]]});
    G.sign(32.75,34.4,3.8,4.75,{w:.35,deep:.1,ground:"c9a6d8",edge:"d5d6d2",lines:[["「我就是道路、",.46,.42,.2,"#a8203a",{kai:true}],["真理、生命。」",.58,.7,.2,"#a8203a",{kai:true}]]});
    K.blade(.15,3.95,6.35,{from:1.2,reach:1.75,deep:.22,ground:"2d2a2c",edge:"4b4a4b",glow:.12,lines:[["«",.5,.46,.34,"#e8a72c",{latin:true}],["寶勒巷萬事昌廣場",.5,.76,.075,"#e9e7e2",{weight:600}],["Multifield Plaza,",.5,.84,.065,"#e9e7e2",LATIN],["3-7A Prat Avenue",.5,.91,.065,"#e9e7e2",LATIN]]});
    G.sign(28,30,7.52,8.95,{w:-.1,deep:.01,ground:"1c1d1f",lines:[["HAIR",.5,.3,.42,"#c2433a",LATIN],["PEACE.",.5,.72,.42,"#c2433a",LATIN]]});G.sign(30.95,32.85,7.6,8.85,{w:-.09,deep:.02,ground:"e8edf2",glow:.5,draw:(x,w,h)=>{x.fillStyle="#d23b4c";for(let i=0;i<9;i++){x.beginPath();x.arc(w*(.5+.18*Math.sin(i*2.3)),h*(.2+.07*i),w*.14,0,7);x.fill();}}});
    for(const [a,c] of [[23.7,25.4],[25.6,27.4],[20,21.6]])G.sign(a,c,1.9+rand()*.2,2.65,{deep:.02,ground:"e6c93a",px:40,draw:(x,w,h)=>{x.fillStyle="#b5362a";x.fillRect(0,h*.4,w,h*.25);x.fillStyle="#3a3a38";x.fillRect(w*.1,h*.12,w*.7,h*.16);}});
    for(const [u,v] of [[25.4,5.1],[26.9,6.35],[28.3,6.35],[25.4,5.95],[17.2,6.3],[21.4,6.3]])G.ac(u,v,{wide:.85});for(const [u,v] of [[5.1,5],[6.3,5],[8.2,6.3],[13.2,5]])K.ac(u,v,{wide:.85});for(const u of [28.7,26.6])G.pipe([[u,b0,.08],[u,3.7,.08]],.04,{colour:"3f4043"});
    K.awning(6,9.5,3.3,{w:.6,reach:1.25,drop:.42,colour:"c9bfa8",scallop:false});K.sign(6.1,9.4,2.62,3.2,{ground:"4d3a2c",deep:.1});K.sign(11.1,14.8,2.62,3.2,{ground:"a63a2c",deep:.12});G.foot();K.foot();
  }

  // ==== 文遜大廈 Manson House, 74–78: a white tower on a podium behind billboards (2021-08, 2022-08). ====
  {
    // blocks.js draws the tower itself, since it stands on a podium; this front stands .3 m before that wall and hides it.
    const white="eaebec",o={colour:white,dirt:.3},T=front(340.6,-19.3,317.2,-19.2,{out:.3}),U=front(317.2,-19.2,317.1,-41.5,{out:.3}),top=51.35,ink="2c2e32";
    const tower=(F,a,c,bays,piers)=>{const holes=[];
      for(let i=0;i<9;i++)for(const [x,y,n] of bays){const v=48.04-i*3.081;holes.push(F.window(x,y,v-1.47,v,{deep:.13,panes:n,frame:ink,glass:pick(["39444c","414d55","333d44"]),curtain:rand()<.75?pick(["8f979c","a5abae","7d868c","b3a98f"]):null,bar:.055}));if(rand()<.8)F.box(x+(y-x)*.36,x+(y-x)*.36+.05,v-1.42,v-.05,-.09,-.06,{...dark("c4c8c9"),small:true});}
      for(const [x,y,n] of bays){for(const [v0,v1,g] of [[18.16,20.3,"3c4a4e"],[15.74,17.09,"4c6a68"]])holes.push(F.window(x,y,v0,v1,{deep:.13,panes:Math.ceil(n/2),frame:ink,glass:g,curtain:rand()<.3?"9aa7a5":null}));}
      F.wall(a,c,8.7,top,holes,o);for(const [x,w] of piers){F.box(x,x+w,12.5,49.6,0,.32,{...o,skip:"bu"});F.box(x+w,x+w+.1,12.5,49.2,0,.12,{colour:"8f8a83",kind:"metal",dirt:.6,skip:"bu"});F.box(x+.05,x+w-.05,12.7,13,.32,.5,{...dark("5b5148"),small:true});}
      for(const v of [46.0,39.6,33.4,27.2,20.95])F.box(a,c,v,v+.025,0,.006,{colour:"9da0a1",kind:"metal",skip:"blrut"});F.box(a,c,top-.12,top+.02,-.3,.05,{...o,skip:"bu"});};
    tower(T,0,T.L+.3,[[2.15,6.6,4],[7.75,11.4,3],[12.55,16.45,3],[17.5,21.5,4]],[[6.95,.5],[11.75,.5],[16.75,.5]]);
    tower(U,-.3,U.L,[[1.1,6.8,5],[8.1,11.6,3],[12.6,16,3],[17,20.6,3]],[[7.2,.55],[11.85,.5],[16.25,.5]]);
    // The podium: 12 m of wall behind the boards, a terrace with plants and awnings above it.
    const P=front(344.3,-15.3,313,-15.1),Q=front(313,-15.1,312.8,-45.7),g={colour:"d6d6d3",dirt:.6},side=[[20.8,23],[23.6,25.8],[26.4,28.6]].flatMap(([a,c])=>[[8.4,10.6],[5.4,7.5]].map(([v0,v1])=>Q.window(a,c,v0,v1,{panes:3,top:.3,frame:"4b4c4d",glass:"30383b"})));
    P.wall(0,P.L,4.3,12,[],g);Q.wall(0,Q.L,4.3,12,side,g);for(const F of [P,Q]){F.box(0,F.L,8.7,12,-.3,-.01,{...g,skip:"fu"});F.box(-.05,F.L,11.95,12.1,-.35,.1,g);
      for(const v of [12.5,12.95])F.pipe([[0,v,-.1],[F.L,v,-.1]],.022,{colour:"9ea3a3",sides:4});for(let u=.2;u<F.L;u+=.42)F.box(u-.012,u+.012,12.1,12.95,-.112,-.088,{...dark("9ea3a3"),small:true,skip:"btu"});}
    for(let i=0;i<8;i++)P.leaves(9.6+i*2.4,11.6+i*2.4,11.9,-.75,{high:1.7,wide:.7,n:75});P.slope(1,8.6,13.2,-.9,14,-3.6,{colour:"3f5a4c",kind:"cloth"});P.slope(9.2,16,13.1,-.9,13.9,-3.6,{colour:"39443f",kind:"cloth"});
    // Boards in white frames with lamps on arms; the pictures are placeholders in the colours of 2022.
    const board=(F,a,c,v0,v1,draw,glow=.28)=>{const w=.45;F.box(a-.12,c+.12,v0-.12,v1+.12,0,w,{colour:"dfe0de",kind:"metal",dirt:.4});F.sign(a,c,v0,v1,{w,deep:.03,ground:"26262a",glow,px:40,draw});for(let u=a+.9;u<c;u+=1.75){F.pipe([[u,v1+.12,.2],[u,v1+.4,.9],[u,v1+.34,1.45]],.02,{colour:"6b6e6e",sides:4});F.box(u-.16,u+.16,v1+.24,v1+.36,1.35,1.6,{...dark("44474a"),small:true,skip:""});}};
    board(P,10.55,30.9,4.62,11.7,(x,w,h)=>{x.fillStyle="#26262b";x.fillRect(0,0,w,h);x.save();x.beginPath();x.arc(w*.21,h*.5,h*.42,0,7);x.clip();x.fillStyle="#a9b4b6";x.fillRect(0,0,w*.5,h);x.fillStyle="#d8d5cc";x.fillRect(w*.05,h*.08,w*.12,h*.3);x.fillStyle="#a8252c";x.fillRect(0,h*.42,w*.4,h*.34);x.fillStyle="#dfe5e6";x.fillRect(w*.13,h*.3,w*.1,h*.2);x.fillStyle="#f1efe9";for(const k of [.1,.15,.2]){x.beginPath();x.moveTo(w*k,h*.5);x.lineTo(w*(k+.025),h*.5);x.lineTo(w*(k-.01),h*.64);x.lineTo(w*(k+.025),h*.78);x.lineTo(w*k,h*.78);x.lineTo(w*(k-.035),h*.64);x.fill();}x.fillStyle="#2f3a33";x.fillRect(w*.26,h*.42,w*.035,h*.42);x.restore();
      const t=x.createLinearGradient(w*.36,0,w*.66,h);t.addColorStop(0,"#f0cfa2");t.addColorStop(1,"#cf7f3b");x.fillStyle=t;x.fillRect(w*.36,h*.08,w*.3,h*.85);x.fillStyle="#f3e9e0";x.fillRect(w*.53,h*.6,w*.07,h*.2);x.fillStyle="#e7b7b4";x.fillRect(w*.365,h*.7,w*.08,h*.2);for(const [k,c] of [[.41,"#4a2d22"],[.5,"#7b4a34"],[.6,"#6b5747"]]){x.fillStyle=c;x.beginPath();x.ellipse(w*k,h*.42,w*.026,h*.16,0,0,7);x.fill();}
      x.fillStyle="#f0f0ee";for(const [b,l] of [[.13,.26],[.24,.2],[.37,.24]])x.fillRect(w*.688,h*b,w*l,h*.06);x.fillRect(w*.688,h*.56,w*.24,h*.03);x.fillRect(w*.83,h*.85,w*.12,h*.045);});
    board(P,.35,4.9,4.75,11.9,(x,w,h)=>{const t=x.createLinearGradient(0,0,0,h);t.addColorStop(0,"#cfd6de");t.addColorStop(1,"#8f9aa5");x.fillStyle=t;x.fillRect(0,0,w,h);x.fillStyle="#30343c";x.fillRect(w*.2,h*.4,w*.3,h*.6);x.fillStyle="#1f2024";x.fillRect(w*.52,h*.46,w*.26,h*.54);x.fillStyle="#caa07e";for(const k of [.35,.65]){x.beginPath();x.arc(w*k,h*.35,w*.09,0,7);x.fill();}});
    board(P,5.15,9.95,4.75,11.9,(x,w,h)=>{const t=x.createLinearGradient(0,0,0,h);t.addColorStop(0,"#efe3ea");t.addColorStop(1,"#f3e4cd");x.fillStyle=t;x.fillRect(0,0,w,h);x.fillStyle="#c9b191";x.fillRect(w*.18,h*.32,w*.64,h*.17);x.fillStyle="#8d7a5e";for(let i=0;i<4;i++)x.fillRect(w*.2,h*(.56+.05*i),w*(.6-.08*(i%2)),h*.02);});
    board(Q,.3,20.2,4.62,11.7,(x,w,h)=>{const t=x.createLinearGradient(0,0,0,h);t.addColorStop(0,"#8d1f33");t.addColorStop(.6,"#7a1c52");t.addColorStop(1,"#4a1f86");x.fillStyle=t;x.fillRect(0,0,w,h);x.fillStyle="#e4d9b8";for(const [b,l] of [[.3,.5],[.44,.44],[.62,.3],[.7,.36]])x.fillRect(w*.12,h*b,w*l,h*(b<.5?.09:.045));x.fillStyle="#d9a93c";x.beginPath();x.arc(w*.8,h*.42,h*.16,0,7);x.fill();for(let i=0;i<9;i++)x.fillRect(w*(.66+.035*i),h*(.86-.08*((i*5)%4)),w*.02,h*.3);});
    P.sign(28.7,30.5,12.15,13.05,{w:.1,deep:.06,ground:"6fae2f"});
    // The canopy over the pavement goes round the corner; shama on its edge, slats and lamps below.
    const reach=2.15,strip="626b79",name={ground:null,deep:.02};
    P.box(9.9,P.L+reach,3.38,4.12,0,reach,{colour:strip,kind:"metal",dirt:.3});Q.box(-reach,13,3.38,4.12,0,reach,{colour:strip,kind:"metal",dirt:.3});P.box(0,9.9,3.45,4.2,0,1.5,{colour:"1b1b1d",kind:"metal"});
    for(const u of [12.9,18.6,24.4,30.2])P.sign(u-.2,u+2.6,3.4,4.1,{...name,w:reach,glow:.15,lines:[["shama",.5,.5,.92,"#dfe3ea",{latin:true,weight:400}]]});for(const u of [.4,6.6])Q.sign(u,u+2.8,3.4,4.1,{...name,w:reach,glow:.15,lines:[["shama",.5,.5,.92,"#dfe3ea",{latin:true,weight:400}]]});
    for(let i=1;i<7;i++){P.box(10,P.L+reach-.1,3.355,3.38,i*.31-.05,i*.31+.02,{...dark("aeb2b3"),small:true});}for(const u of [11.6,14.6,17.6,20.6,23.6,26.6,29.6])P.box(u-.5,u+.5,3.345,3.375,1,1.12,{kind:"lamp",colour:"fff0d2",small:true,skip:""});
    P.sign(1.2,6.2,3.5,4.15,{...name,w:1.5,glow:.2,lines:[["星展銀行 DBS",.5,.5,.86,"#f2f2f0",{weight:700}]]});
    // Shops: bank, entrance hall, clothes; lit columns between them.
    const s=[room(P.shop(.3,3.6,{top:2.75,type:"glass",frame:"b3202a",goods:0,inside:1.45,room:"d8cfc8",lit:.8,panes:2})),room(P.shop(4.2,9.4,{top:2.55,type:"glass",frame:"3a3a3c",goods:0,inside:1.45,room:"cfc7bb",lit:.8,panes:4})),room(P.shop(11.3,15.2,{top:2.95,type:"open",goods:0,inside:1.45,room:"b98f5c",floor:"8d7b63",lit:.85})),
      room(P.shop(16.3,20.3,{top:2.85,type:"glass",goods:0,inside:1.45,frame:"2b2a29",room:"dcc7a2",panes:3})),room(P.shop(20.5,25.4,{top:2.75,type:"open",goods:.75,sells:"wear",room:"e0cda8"})),room(P.shop(25.6,29.5,{top:2.85,type:"glass",goods:0,inside:1.45,frame:"2b2a29",room:"dcc7a2",panes:2}))];
    P.wall(0,P.L,0,4.3,s,{colour:"b9b2a6",kind:"stone",dirt:.3});P.box(0,9.9,2.75,3.45,0,.1,{colour:"a9202b",kind:"metal"});P.sign(4.1,9.6,2.6,3.2,{w:.1,deep:.08,ground:"1b1b1d",glow:.12,lines:[["星展銀行 DBS",.5,.5,.8,"#f2f2f0",{weight:700}]]});
    P.sign(10.05,11.1,.1,3.2,{deep:.1,ground:"33557a",lines:[["shama",.5,.5,.12,"#e4e9ee",LATIN]]});P.sign(11.6,14.9,3,3.3,{...name,lines:[["MANSON HOUSE 文遜大廈",.5,.5,.72,"#4b3b28",{weight:700}]]});
    P.sign(20.4,25.5,2.8,3.32,{deep:.12,ground:"141414",glow:.15,lines:[["GIORDANO",.5,.52,.66,"#f6f3ea",{serif:true,weight:700,gap:.085}]]});
    for(const u of [15.75,29.75])for(let i=0;i<4;i++)P.box(u-.3,u+.3,.35+i*.66,.97+i*.66,0,.08,{kind:"lamp",colour:"b98f45",light:.5});
    P.sign(30.2,31.2,1.3,3.05,{deep:.08,ground:"4a3428",lines:[["GIORDANO",.5,.2,.09,"#eae2d4",{serif:true}],["giordano ladies",.5,.45,.07,"#eae2d4",{serif:true}],["GIORDANO junior",.5,.7,.08,"#eae2d4",{serif:true}]]});
    const show=room(Q.shop(.8,7.4,{top:2.85,type:"glass",goods:0,inside:1.4,frame:"2b2a29",room:"e2d3b0",panes:4,sill:.45})),q=[show,Q.shop(9.2,13.4,{top:2.8,type:"shutter",colour:"84837f"}),room(Q.shop(14.4,19.6,{top:2.8,type:"glass",goods:.7,sells:"wear",frame:"2b2a29",lit:.7})),Q.gate(20.6,22,{top:2.6,behind:"232120"}),Q.shop(23,29.6,{top:2.8,type:"shutter",colour:"777672"})];
    Q.wall(0,Q.L,0,4.3,q,{colour:"b9b2a6",kind:"stone",dirt:.4});Q.box(13,Q.L,3,3.7,0,.35,{colour:"2f3032",kind:"metal"});
    const doll=(F,u,w,c,d,y=.12)=>{for(const x of [-.09,.09])F.pipe([[u+x,y,w],[u+x*.8,y+.8,w]],[.05,.085],{colour:d,sides:6});F.pipe([[u,y+.78,w],[u,y+1.42,w]],[.17,.2],{colour:c,sides:7,cap:true});F.pipe([[u,y+1.42,w],[u,y+1.5,w],[u,y+1.74,w]],.085,{colour:"d9cdb8",sides:6,cap:true});for(const x of [-.23,.23])F.pipe([[u+x*.85,y+1.38,w],[u+x*1.15,y+.8,w+.05]],.045,{colour:c,sides:5});};
    for(const [u,c,d] of [[16.9,"d8d5cb","3b4a5e"],[17.9,"c9a24a","6a5a48"],[19.6,"e6e3dc","2f3238"],[26.2,"b98a3c","4d5a45"],[27.6,"e3e0d8","6b7480"],[28.7,"8a3a2e","33363c"]])doll(P,u,-.7,c,d);for(const [u,c,d] of [[2.4,"2f2d2b","4d4a46"],[4.2,"d3a548","c79c42"],[5.8,"7a5a3c","3c3a38"]])doll(Q,u,-.75,c,d,.45);
    for(const [a,c,w] of [[16.6,20,-1.35],[21,22.6,-2.1],[23.4,25,-2.3],[25.9,29.2,-1.35]]){P.pipe([[a,1.62,w],[c,1.62,w]],.018,{colour:"b9bab6",sides:4});for(let u=a+.05;u<c;u+=.13)P.box(u,u+.07,.75+.3*rand(),1.6,w-.18,w+.18,{colour:pick(["d9d5ca","3a4656","b9843c","7d3a30","2c2d30","6f7a5c","a9adb0"]),kind:"cloth",small:true,skip:"bu"});}
    for(const u of [17.4,27.2,29])P.sign(u,u+.9,1.0,2.4,{w:-.2,deep:.02,ground:"e9c62c",glow:.15,draw:(x,w,h)=>{x.fillStyle="#cf2f2a";x.fillRect(w*.12,h*.42,w*.76,h*.22);x.fillStyle="#2c2a27";x.fillRect(w*.2,h*.12,w*.6,h*.1);}});
    lobby(P,.3,3.6,{tone:"8f1d26"});lobby(P,4.2,9.4,{tone:"2a2b2e"});stock(P,20.7,25.2,"wear",{w:-.95});stock(Q,14.5,19.5,"wear");
    P.foot();Q.foot();
  }

  // ==== 尖沙咀滙豐大廈 HSBC Building, 82–84: a castle wall on a maroon podium, a white tower with tiled eaves (2021-03, 2022-08). ====
  {
    const tile="9a857a",red="86645d",cream="e6e1d8",stone={colour:"98948d",dirt:.7},maroon="6f5755",gold="d9b24a";
    // Tiled eave over windows, narrow and grey-brown (2021-03): tiles, a lip of round ends, small brackets.
    const eave=(F,a,c,v,reach=.36,rise=.42)=>{F.slope(a,c,v,reach,v+rise,0,{colour:tile,kind:"slats",dirt:.5});F.slope(a,c,v+.02,.02,v-.04,reach,{colour:"5f4a45",light:1.2});F.box(a,c,v-.12,v+.1,reach-.04,reach+.03,{colour:"9a857a",kind:"slats",skip:"btlr"});for(let u=a+.15;u<c;u+=.55)F.box(u,u+.12,v-.14,v-.02,0,reach-.06,{colour:red,small:true,skip:"btu"});};
    // A hipped tiled roof on a rectangle, in steps so that the hips close: centre, half sizes, level of the edge, rise, how far in.
    const hip=(s,d,a,b,v,rise,deep,n=5)=>{for(const [p,q] of [[[s+a,d+b],[s-a,d+b]],[[s-a,d+b],[s-a,d-b]],[[s-a,d-b],[s+a,d-b]],[[s+a,d-b],[s+a,d+b]]]){const F=front(...p,...q);
      for(let k=0;k<n;k++){const x=k*deep/n,y=(k+1)*deep/n,m=t=>v+rise*(.75*t+.25*t*t);F.slope(x+.02,F.L-x-.02,m(k/n),-x,m((k+1)/n),-y,{colour:tile,kind:"slats",dirt:.5});}
      flat(F,0,F.L,v-.02,-Math.min(1.7,deep),0,{colour:"6d5852",light:1.1});F.box(0,F.L,v-.12,v+.06,-.06,.03,{colour:"8f7568",kind:"slats",dirt:.4,skip:"b"});
      // The corners turn up, with a figure on each hip.
      for(const u of [.0,F.L-.35])F.box(u,u+.35,v+.02,v+.3,-.35,.05,{colour:tile,dirt:.4});F.box(.28,.42,v+.3,v+.62,-.35,-.2,{colour:"8d6252",small:true});}};
    // -- The tower. Its wall is drawn by blocks.js; this one stands .3 m in front.
    const T=front(388.7,-29.9,374.6,-29.8,{out:.3}),S=front(374.6,-29.8,374.4,-57,{out:.3}),o={colour:cream,dirt:.3};
    const face=(F,a,c,groups)=>{const holes=[];
      for(let i=0;i<11;i++)for(const g of groups){const v=48.08-i*3.0375;for(const [x,y] of g)holes.push(F.window(x,y,v,v+1.55,{deep:.16,panes:2,frame:"2e2a2c",glass:pick(["2b282c","353137","302f36"]),curtain:rand()<.18?"77726c":null,bar:.05}));if(i)eave(F,g[0][0]-.28,g.at(-1)[1]+.22,v+1.78);}
      F.wall(a,c,14.4,50.6,holes,o);F.box(a,c,49.72,49.98,0,.12,{...o,skip:"b"});F.box(a,c,50.55,50.72,-.3,.16,{...o,skip:""});
      // The open top storey: balustrade, posts, a dark gallery behind, red brackets under the big roof.
      F.plane(a,c,50.7,54.1,-.28,{colour:"5e4c47"});F.box(a,c,51.4,51.52,-.1,.06,o);for(let u=a+.1;u<c;u+=.24)F.box(u,u+.09,50.72,51.4,-.06,.02,{...o,skip:"btu",small:true});
      const n=Math.round((c-a)/2.8);for(let i=0;i<=n;i++){const u=a+.05+(c-a-.45)*i/n;F.box(u,u+.35,50.7,51.75,-.14,.12,o);F.box(u+.06,u+.29,51.75,52.7,-.14,.06,{...o,skip:"bu"});F.box(u-.35,u+.7,52.95,53.3,0,.3,{colour:red,dirt:.4});F.box(u-.05,u+.4,53.3,53.65,0,.52,{colour:red,dirt:.4});}
      F.box(a,c,52.62,52.95,-.2,.2,{colour:red,dirt:.4});for(let i=0;i<n;i++){const u=a+(c-a)*(i+.5)/n;F.slab([[u-.35,52.95],[u+.35,52.95],[u+.12,53.4],[u-.12,53.4]],.0,.35,{colour:red});}};
    face(T,0,T.L+.3,[[[1,2.15],[2.55,3.7]],[[4.8,5.95],[6.35,7.5],[7.9,9.05]],[[10.1,11.3],[11.7,12.85]]]);
    face(S,-.3,S.L,[1.2,6.1,11.4,16.7,22].map((u,i)=>range(i&&i<4?3:2,k=>[u+k*1.55,u+k*1.55+1.15])));
    // The roof hardly passes the north wall, .6 m in front, 1.2 m on the south (measured in 2021-03).
    hip(381.2,-43.3,7.8,14.4,53.95,1.5,2.7);
    // -- The podium: two chamfered glass corners, a maroon wall between them, a crenellated parapet leaning out.
    const X=front(388.7,-16.9,374.7,-16.7),Y=front(374.7,-16.7,374.4,-59),glass={kind:"glass",colour:"56666a"},trim={colour:"e4e2dc",dirt:.35};
    const wallTop=[[388.9,-16.9],[388.5,-15.8],[385.9,-15.8],[385.1,-16.35],[378.1,-16.35],[377.4,-15.8],[375.1,-15.8],[373.9,-17],[373.9,-19.3],[374.3,-20.1],[374.0,-59]];
    wallTop.slice(1).forEach((q,i)=>{const F=front(...wallTop[i],...q),n=Math.max(1,Math.round(F.L/.86)),w=F.L/n;F.plane(0,F.L,13.7,15.08,0,{...stone,kind:"shutter"});F.slope(0,F.L,13.35,-.35,13.72,0,{...stone,light:.8});flat(F,0,F.L,15.08,0,-.32,stone);
      for(let k=0;k<n;k++)F.box(k*w+w*.16,(k+1)*w-w*.16,15.07,15.46,-.3,.0,{...stone,skip:"u"});F.plane(0,F.L,14.4,15.5,-.33,stone);for(let u=1.5;u<F.L;u+=4.5+rand()*3)F.patch(u,u+.35,14.1+rand()*.4,15,"2f2d2b");});
    street.area([[388.7,-17],[374.2,-17],[374.2,-29.8],[388.7,-29.8]],"8b8882",{kind:"plaster",y:14.42});
    const bay=(pts)=>pts.slice(1).forEach((q,i)=>{const F=front(...pts[i],...q);F.box(-.03,F.L+.03,0,2.4,-.2,.06,{...trim,skip:"b"});F.box(-.03,F.L+.03,2.3,2.5,-.2,.12,trim);F.plane(0,F.L,2.45,13.5,0,{...glass,uv:[[0,0],[F.L,0],[F.L,2.2],[0,2.2]]});F.box(0,F.L,8,8.3,0,.05,{...trim,skip:"b"});F.box(-.05,.05,2.4,13.5,-.05,.05,trim);F.box(F.L-.05,F.L+.05,2.4,13.5,-.05,.05,trim);for(const v of [5.2,10.9])F.box(0,F.L,v,v+.05,0,.02,dark("7f8a8b"));});
    bay([[388.65,-16.9],[388.1,-16.05],[386.2,-16.05],[385.6,-16.8]]);bay([[377.6,-16.7],[377,-16.05],[375.5,-16.05],[374.2,-17.3],[374.2,-18.9],[374.75,-19.6]]);
    for(const [a,c] of [[3.02,3.42],[10.72,11.12]])X.box(a,c,0,13.5,0,.22,trim);
    // A round-headed window: blue glass and a carved white ring; centre u, foot v.
    const arch=(F,u,v,ro=3.1,ri=2.6,tone="4b5f86")=>{const n=14;for(let i=0;i<n;i++){const p=k=>{const t=Math.PI*(1-k/n);return [Math.cos(t),Math.sin(t)];},[a,b]=[p(i),p(i+1)],q=(k,R)=>[u+k[0]*R,v+k[1]*R];
        F.slab([q(a,ri),q(b,ri),q(b,ro),q(a,ro)].sort((m,l)=>0),-.02,.17,{colour:i%2?"dcd9d2":"e9e6df",dirt:.5});F.slab([[u+a[0]*ri,v-.01],[u+b[0]*ri,v-.01],q(b,ri),q(a,ri)],.0,.05,{kind:"glass",colour:tone});}
      F.box(u-.05,u+.05,v,v+ri,.05,.09,dark("9aa0a4"));F.box(u-ri*.93,u+ri*.93,v+.85,v+.95,.05,.09,dark("9aa0a4"));for(const k of [-1,1])F.box(u+k*(ro+ri)/2-(ro-ri)/2,u+k*(ro+ri)/2+(ro-ri)/2,v-1,v,0,.17,{colour:"e4e1da",dirt:.5});F.box(u-ri,u+ri,v-1,v,0,.05,{kind:"glass",colour:tone});};
    X.plane(3.4,10.74,6.4,13.5,0,{colour:maroon,kind:"stone",dirt:.3});X.plane(3.4,10.74,5.8,6.4,0,{colour:"3a322e"});arch(X,7.1,10);
    // The white box over the pavement; the bank's name in black letters, its emblem left out.
    const word=(F,a,c,v,h,w)=>{const m=a+(c-a)*.44;F.sign(a,m,v,v+h,{ground:null,w,deep:.06,lines:[["HSBC",.5,.52,.95,"#1c1c1d",{serif:true,weight:500,fit:.98}]]});F.sign(c-(c-a)*.38,c,v,v+h,{ground:null,w,deep:.06,lines:[["滙豐",.5,.52,.86,"#1c1c1d",{weight:700,gap:.5}]]});};
    X.box(1.9,11.25,6.35,9.1,0,3.05,{colour:"f1f1ef",kind:"panel",dirt:.12});word(X,3.75,9.35,7.25,.95,3.05);const side=front(377.45,-13.75,377.45,-16.8);word(side,.15,2.1,7.45,.48,.01);
    for(const [u,w] of [[3.6,1],[6.6,1],[9.6,1],[3.6,2.2],[6.6,2.2],[9.6,2.2]])X.box(u-.1,u+.1,6.325,6.35,w-.1,w+.1,{kind:"lamp",colour:"fff3da",small:true,skip:""});
    // The hall behind seven steps (2021-03): floor at 1.15 m, a dark ceiling with rows of lamps running back and rings of
    // light behind the upper pane, dark walls; what stands at the back is only a guess: a long counter with lit panels.
    const lit={kind:"room",light:.75,dirt:.1},deep=-9;X.plane(3.4,10.74,1.15,5.8,deep,{...lit,colour:"5a5047"});flat(X,3.4,10.74,1.15,0,deep,{...lit,colour:"a39c90"});flat(X,3.4,10.74,5.8,deep,0,{...lit,colour:"2b2625"});X.box(3.3,3.42,1.15,5.8,deep,0,{...lit,colour:"51473f",skip:"bl"});X.box(10.72,10.84,1.15,5.8,deep,0,{...lit,colour:"51473f",skip:"br"});
    for(const [a,c] of [[3.8,5.9],[6.2,8.3],[8.6,10.5]]){X.box(a,c,1.15,2.15,-7.6,-7,{colour:"4a3b31",kind:"stone",small:true});X.box(a,c,2.15,2.2,-7.65,-6.92,{colour:"d8d2c6",kind:"paint",small:true});X.box(a+.1,c-.1,2.75,3.7,-8.98,-8.9,{colour:"5d5348",kind:"lamp",light:.1,small:true});for(const u of [a+.45,c-.75])X.box(u,u+.34,2.2,2.48,-7.35,-7.3,{colour:"15181c",kind:"metal",small:true,skip:""});}
    X.box(9.3,10.6,1.15,2.25,-3.6,-2.6,{colour:"3a312b",kind:"stone",small:true});X.box(4.0,4.9,1.15,3.2,-4.6,-4.5,{colour:"c9ccd0",kind:"lamp",light:.4,small:true});
    for(const [u,v,w,rr] of [[7.7,5.35,-2.9,1.15],[7.5,5.05,-3.3,.95],[7.8,4.8,-3.0,.8]])X.pipe(range(25,i=>[u+rr*Math.cos(i*Math.PI/12),v,w+rr*Math.sin(i*Math.PI/12)]),.028,{colour:"fff1d8",kind:"lamp",sides:4});
    for(let i=0;i<7;i++)X.box(4.4,9.2,.02,.165*(i+1),-2.4,.75-i*.3,{colour:"b9ad9c",kind:"stone",dirt:.4});X.box(9.2,10.74,.02,1.15,-1,.1,{colour:"1d1d1f",kind:"stone",dirt:.2});X.box(3.4,4.4,.02,1.15,-1,.1,{colour:"d3cfc6",kind:"stone",dirt:.3});for(const u of [4.6,9])X.pipe([[u,.95,.75],[u,2.05,-1.1]],.025,{colour:"b7b9b9"});
    X.plane(3.42,10.72,1.15,5.75,-1.5,{kind:"glass",colour:"20262a",dirt:-1});X.box(3.42,10.72,4.05,4.6,-1.55,-1.2,{colour:"c9c3b8",kind:"metal"});for(const u of [3.45,5.3,6.2,7.1,8,8.95,10.65])X.box(u,u+.06,1.15,4.05,-1.53,-1.44,dark("8c8d8c"));word(X,5.7,8.8,4.1,.42,-1.2);for(const [a,v] of [[6.55,2.35],[7.45,2.35],[8.3,2.3]])X.box(a,a+.24,v,v+.32,-1.49,-1.48,{colour:"e9e8e4",kind:"paint",small:true});for(const u of [6.95,7.3])X.pipe([[u,1.95,-1.38],[u,2.95,-1.38]],.025,{colour:"c9cccc",sides:6});
    X.box(3.75,5.1,1.4,3.9,-1.45,-1.35,{colour:"22262b",kind:"metal"});for(let i=0;i<4;i++)for(let j=0;j<8;j++)X.box(4.1+i*2.05,4.24+i*2.05,5.7,5.76,-1.9-j*.85,-1.76-j*.85,{kind:"lamp",colour:"ffe6b0",skip:"",small:true});X.sign(1.25,2.7,1.3,1.85,{...{ground:null,deep:.02},w:.88,lines:[["Premier",.5,.5,.8,"#26282b",{latin:true,weight:700}]]});
    // Cameron Road: pale stone, a long white balcony with a carved front, three arches on maroon (2022-07, 2022-08).
    const pale={colour:"d9d3c8",kind:"stone",dirt:.35},dim=[[7.6,14.2],[16.4,23],[25.2,31.8]].map(([a,c])=>Y.window(a,c,3.35,6.2,{panes:3,frame:"3a3a3b",glass:"262b2e",curtain:null,deep:.2})),doors=[room(Y.shop(33.6,38.6,{top:2.9,type:"glass",goods:0,inside:1.45,frame:"3a3a3b",lit:.6})),Y.gate(39.8,41.4,{top:2.7,behind:"232323"})];
    Y.wall(2.9,Y.L,0,8.9,[...dim,...doors],pale);Y.box(2.9,Y.L,0,.35,0,.05,{colour:"2a2a2b",kind:"stone"});Y.plane(2.9,Y.L,8.9,13.5,0,{colour:maroon,kind:"stone",dirt:.3});Y.box(2.9,3.3,0,13.5,0,.2,trim);for(const u of [9.3,16.1,22.9])arch(Y,u,9.35,3.1,2.6,"3f6f6c");
    Y.box(3.6,30,6.7,8.35,0,1.35,{colour:"dcdad5",kind:"stone",dirt:.35});Y.box(3.55,30.05,8.95,9.12,1.1,1.42,{...trim,skip:""});for(let u=3.65;u<29.9;u+=1.32){Y.box(u,u+1.22,8.4,8.92,1.18,1.26,{colour:"aaa497",dirt:.9,skip:"tu"});Y.patch(u+.14,u+1.08,8.45,8.88,"6f685c",{w:1.27});Y.box(u+1.22,u+1.32,8.35,8.95,1.1,1.34,{...trim,skip:"btu"});}
    Y.sign(11.3,14.1,3.5,6,{w:-.18,deep:.04,ground:"d9d7d2",lines:[["滙豐按揭中心",.46,.2,.14,"#2a2b2d",{weight:600}],["HSBC Mortgage Centre",.48,.37,.12,"#2a2b2d",LATIN]]});Y.sign(7.7,10.2,3.45,4.5,{w:-.18,deep:.04,ground:"c2212b"});
    for(const a of [16.2,21.6,27]){Y.sign(a,a+5.1,.7,2.95,{w:.05,deep:.08,ground:"a92a30",glow:.1,px:30,draw:(x,w,h)=>{x.fillStyle="#d9d3cc";x.fillRect(w*.55,0,w*.45,h);x.fillStyle="#c23a40";x.beginPath();x.moveTo(w*.6,h);x.lineTo(w*.8,h*.2);x.lineTo(w,h);x.fill();}});for(const u of [a+1,a+3.8]){Y.pipe([[u,3.5,0],[u,3.55,.9]],.02,{colour:"4a4a4a",sides:4});Y.box(u-.12,u+.12,3.4,3.55,.8,1.05,{...dark("3b3b3c"),small:true,skip:""});}}
    // Two pavilions on the corners of the parapet: gilt columns, red beams and brackets, a hipped roof.
    for(const [s,d,a,b] of [[376.25,-19.4,1.3,1.35],[387,-19.4,1.3,1.35]]){
      const sides=[front(s+a,d+b,s-a,d+b),front(s-a,d+b,s-a,d-b),front(s-a,d-b,s+a,d-b),front(s+a,d-b,s+a,d+b)];
      for(const F of sides){F.plane(.1,F.L-.1,14.4,19.2,-.12,{colour:"e2ddd2",dirt:.3});F.box(-.3,F.L+.3,19.1,19.5,-.2,.14,{colour:red});for(const u of [-.1,F.L*.5-.2,F.L-.3]){F.box(u,u+.4,19.5,19.85,-.1,.4,{colour:red});F.box(u-.18,u+.58,19.85,20.15,-.1,.5,{colour:red});}F.box(-.1,F.L+.1,19.5,20.9,-.3,-.05,{colour:"b9a78c"});F.pipe([[0,14.4,0],[0,19.15,0]],.23,{colour:gold,sides:12,kind:"metal",dirt:.15});}
      hip(s,d,a+.6,b+.6,20.95,1.25,1.8,4);const F=sides[0];F.box(F.L/2-.12,F.L/2+.12,22.2,22.45,-b-.6,-b+.6,{colour:tile});}
    X.foot();Y.foot();
  }

  // ==== 安樂大廈 Comfort Building, 88: eleven storeys of flats, six windows wide, 3.2 m out over the shops (2021-03, 2022-08). ====
  {
    const V=front(410.1,-11.6,388.8,-11.4),Z=front(388.8,-11.4,388.7,-24.7),v0=10.68,top=43.5,h=2.896,sill=i=>41.23-i*h,wall="c3bab5",low="968d8d",o={colour:wall,dirt:.6},holes=[],cols=[[.75,3.5],[4.15,6.9],[7.45,10.15],[10.85,13.65],[14.1,16.9],[17.5,20.85]];
    const LOOK=[["5b5450","2f3133","6f6a62"],["d2d3cf","59666a","b3b8b4"],["c4c5c1","4d5557","a9aca6"],["2e2d2f","2c3034",null],["8e8a82","50565a","a9a59b"],["c9cbc7","6b8280","c6cbc6"]];
    // Right-hand windows as the photograph of 2021 shows them from the top down; the others by the mixture seen there.
    const right=[1,3,0,5,0,1,3,3,4,5,2],mid2=[4,2,5,3,3,4,2,3,1,1,0];
    for(let i=0;i<11;i++){const v=sill(i),c=i>8?low:wall;
      cols.forEach(([a,b],j)=>{const k=j===5?right[i]:j>2?mid2[i]:Math.floor(rand()*6),[frame,glass,curtain]=LOOK[k],short=i===4&&j>2;
        holes.push(V.window(short?a+.35:a,short?b-.7:b,v,v+1.5,{deep:.15,panes:k===5?3:4+(j===5),top:k===3||k===5?0:.28,frame,glass,curtain:curtain&&rand()<.6?curtain:null}));
        if(k===1&&rand()<.5)for(let u=a+.25;u<b;u+=.42)V.box(u-.012,u+.012,v+.05,v+1.05,-.06,-.04,{...dark("d9dad6"),small:true});
        if(rand()<.62)V.ac(a+.35+(rand()<.3?b-a-.7:0),v+(rand()<.75?.95:.1),{type:rand()<.86?"window":"split",wide:.68+rand()*.14,colour:pick(["b9b5ab","8d8a84","c9c6bc","a19d94"]),w:.03});
        else if(rand()<.1){for(const y of [0,.12,.24,.36])V.pipe([[a+.2,v+.2,.15+y*1.6],[a+2,v+.2,.15+y*1.6]],.012,{colour:"8f8f8c",sides:4});for(const x of [a+.2,a+2])V.pipe([[x,v+.2,0],[x,v+.2,.75]],.012,{colour:"8f8f8c",sides:4});}});
      V.box(0,V.L,v-.16,v-.04,0,.13,{colour:c,dirt:.9});V.box(0,V.L,v+1.52,v+1.6,0,.06,{colour:c,dirt:.8});}
    V.wall(0,V.L,sill(9)+1.9,top,holes.filter(q=>q.v0>sill(9)+1),o);V.wall(0,V.L,v0,sill(9)+1.9,holes.filter(q=>q.v0<sill(9)+1),{...o,colour:low});V.box(0,V.L,top-.35,top+.05,-.3,.28,{...o,dirt:.9});
    // One pair of flats painted white round its windows; tin sheds of different length over some rows.
    for(const [a,b,c,d] of [[10.7,17,sill(7)-.55,sill(7)-.02],[13.66,14.08,sill(7),sill(7)+1.5]])V.box(a,b,c,d,0,.05,{colour:"d3d5d6",dirt:.4});
    for(const [a,b,i] of [[17.3,21,2],[14,17,1],[10.8,17,5],[17.3,20.9,8],[7.2,10.4,3],[10.7,16.9,7],[4,10.3,8],[.5,6,2],[2,7,6],[17.4,20.9,1]]){const v=sill(i)+1.66;V.slope(a,b,v-.12,.72,v+.12,-.02,{colour:"5b5754",kind:"slats",dirt:.8});V.slope(a,b,v+.1,-.02,v-.14,.72,{colour:"454341",kind:"metal",light:1.1});V.box(a,b,v-.17,v-.1,.69,.73,dark("4a4745"));for(let u=a+.3;u<b;u+=1.4)V.pipe([[u,v-.4,0],[u,v-.13,.62]],.013,{colour:"4a4745",sides:4});}
    for(const u of [17.18,10.5,3.85]){V.pipe([[u,top-.3,.09],[u,v0+.2,.09]],.045,{colour:"b8aea6"});V.box(u-.13,u+.13,v0,top-.3,0,.05,{...o,skip:"btu"});}V.patch(10.8,17,sill(3)-1.3,sill(3)-.2,"b98f88");for(let i=0;i<7;i++){const a=rand()*18;V.patch(a,a+1.5+rand()*2,14+rand()*26,16+rand()*26,"a59a92");}
    // The plain south wall over the bank, with its small windows.
    {const q=[],d={colour:"cdc3b9",dirt:.65};for(let i=0;i<11;i++)[[1.1,2.1],[4.1,5.1],[7.4,8.4],[9.9,11.1]].forEach(([a,b],j)=>{if(j===3&&i%2)return;const v=sill(i)+.1;q.push(Z.window(a,b,v,v+1.3,{panes:2,top:rand()<.4?.3:0,deep:.12,frame:pick(["d2d3cf","4a4744","8c8982"]),glass:"3a4143"}));if(rand()<.55)Z.ac(a+.5,v+(rand()<.6?.8:-.65),{type:rand()<.7?"window":"split",wide:.68});if(i<5&&rand()<.4){Z.slope(a-.2,b+.2,v+1.4,.7,v+1.55,0,{colour:"55524f",kind:"slats"});Z.slope(a-.2,b+.2,v+1.53,0,v+1.38,.7,{colour:"454341"});}});
      Z.wall(0,Z.L,v0,top,q,d);Z.plane(3.2,Z.L,0,v0,0,d);Z.box(0,Z.L,top-.02,top+.05,-.3,.06,d);for(const u of [3.2,6.3])Z.pipe([[u,top-.4,.08],[u,v0,.08]],.045,{colour:"beb5ab"});}
    for(const F of [front(410.1,-14.8,388.8,-14.6),front(388.8,-14.6,388.7,-24.7)])F.plane(0,F.L,top-.05,44.6,0,o);street.area([[410.1,-11.6],[388.8,-11.4],[388.8,-14.7],[410.1,-14.9]],"8b8780",{kind:"plaster",y:top+.03});front(410.1,-14.8,410.1,-11.6).plane(0,3.2,v0,top,0,o);
    // Underside, beams, and the dark wall behind with the shops.
    const under={colour:"a79f9b",dirt:.6};flat(V,0,V.L,v0,-3.25,0,under);const K=front(410.1,-14.8,388.8,-14.6),g={colour:"655c5a",dirt:.6};for(const u of [.1,3.7,10.35,17.0,20.9]){K.slab([[u,v0-.65],[u+.32,v0-.65],[u+.32,v0],[u,v0]],0,1,under);K.slab([[u,v0-.3],[u+.32,v0-.3],[u+.32,v0],[u,v0]],1,3.1,under);}
    const w2=[[17.4,20.2,9,10.45,3],[12.4,16.1,8.95,10.4,6],[9.5,11.3,8.95,10.1,2],[4.4,8,8.95,10.3,4],[.6,3.2,8.95,10.3,3],[9.7,11.2,5.4,7.25,2],[1,3.2,5.4,7.2,3]].map(([a,b,c,d,n])=>K.window(a,b,c,d,{panes:n,top:n>3?.3:0,frame:"b9bab5",glass:"33383a"}));
    const shop=[room(K.shop(11.3,19.9,{top:3.2,type:"open",goods:1,room:"86736a",lit:.8,inside:5,floor:"8d867f"})),K.gate(9.4,10.7,{top:2.8,behind:"1d1b1a",colour:"8b8a86"}),room(K.shop(5.2,9,{top:2.8,type:"glass",goods:.8,sells:"goods",panes:3,frame:"54402e",room:"cbb48d",lit:.7})),room(K.shop(.5,4.8,{top:2.8,type:"open",goods:.9,sells:"wear",room:"d8d2c2",lit:.75}))];
    // Sasa: rows of shelves end-on, lit from above, a till at the side (2021-03 shows lit shelves in depth, not the plan).
    stock(K,11.5,19.8,"beauty",{w:-.7,far:-4.2,lit:.75});for(const z of [-1.3,-2.7,-4.1])K.box(11.6,19.6,3.1,3.16,z-.05,z+.05,{kind:"lamp",colour:"fff4e6",small:true,skip:"t"});for(const u of [13.9,16.95])K.box(u,u+.55,.02,3.2,-1.3,-.35,{colour:"1d1a1c",kind:"metal",dirt:.1,skip:""});for(const u of [11.32,19.62])K.box(u,u+.26,.02,3.2,-.35,-.02,{colour:"b58f6c",kind:"slats"});stock(K,.6,4.7,"wear",{w:-.6});
    K.wall(0,K.L,0,v0,[...w2,...shop],g);K.pipe([[K.L-.2,8.3,.06],[17,7.95,.06],[17,4.9,.06]],.03,{colour:"403b39"});for(const [u,v,t] of [[14.6,9.9,"window"],[12.8,9.9,"window"],[8.7,8.1,"split"],[8.3,5.9,"split"],[4,8.2,"split"],[3.9,5.6,"split"]])K.ac(u,v,{type:t,wide:t==="split"?.95:.7});
    // Two yellow boards on the first floor carried a shop's sale in 2021; what they show now is not known, so no words.
    const plain=(x,w,h)=>{x.fillStyle="#24231d";x.fillRect(w*.2,h*.2,w*.55,h*.2);x.fillRect(w*.14,h*.56,w*.7,h*.17);};K.sign(12.4,16.1,5.4,7.3,{deep:.08,ground:"d8d21c",draw:plain});K.sign(17.45,20.1,5.4,7.3,{deep:.08,ground:"d8d21c",draw:plain});
    K.awning(9.4,20.4,4.95,{reach:1.7,drop:.55,colour:"cf93a6",scallop:false});K.box(11,20.1,3.25,4.1,0,.4,{colour:"85869c",kind:"metal",dirt:.2});for(const u of [11,20.0])K.box(u,u+.1,3.25,4.1,.38,.42,{colour:"b9b4f0",kind:"lamp",light:.6});K.sign(14,17.3,3.25,4.1,{ground:null,w:.4,deep:.05,lines:[["Sasa",.5,.5,.98,"#7e1436",{latin:true,weight:700,italic:true}]]});
    K.blade(20.55,2.55,4.0,{from:.2,reach:1.3,ground:"b01c58",glow:.15,lines:[["Sasa",.5,.4,.36,"#f6e9ee",{latin:true,weight:700,italic:true}],["莎莎",.5,.72,.15,"#f6e9ee",{weight:600}]]});K.sign(20,21.1,.2,2.5,{deep:.05,ground:"f0dfe4",px:50,draw:(x,w,h)=>{x.fillStyle="#d2719a";for(let i=0;i<5;i++){x.beginPath();x.arc(w*(.5+.25*Math.cos(i*1.26)),h*(.5+.12*Math.sin(i*1.26)),w*.2,0,7);x.fill();}}});
    const R=front(388.8,-14.6,388.75,-16.6);R.plane(0,2,0,v0,0,{colour:"655c5a",dirt:.6});R.sign(.1,1.3,5.2,7.5,{deep:.05,ground:"b01c58",lines:[["Sasa",.5,.5,.22,"#f6e9ee",{latin:true,weight:700,italic:true}]]});R.sign(.1,1.3,3.1,5.1,{deep:.05,ground:"8fc45a"});R.sign(.1,1.3,.4,3,{deep:.05,ground:"b8437c"});
    K.sign(5.1,9.1,2.9,3.6,{ground:"3a2d22",deep:.12});K.sign(.4,4.9,2.9,3.7,{ground:"37466b",deep:.12});K.box(0,9.3,3.75,3.9,0,1,{colour:"8c8884",dirt:.8});K.foot();
  }

  // ==== 堪富利士道 1–2A 號: the new tower as it was photographed on 2022-07-06, under green net and bamboo. ====
  // The outline on record is still that of the demolished houses. No dated photograph of the finished front was found
  // (the dark glass tower in the pictures of 2022-08-31 and 2026-01-20 is 宏貿發展大廈 across the road), so none is invented.
  {
    // The tower stands about 2 m back from the avenue and stops near d = -60, a low net goes on to no. 3 (2022-07-06); from Cameron
    // Road its corner stands at d = -63 (2022-06-30). Both ends are read to about 3 m.
    const P=[[334.9,-47.9],[316,-47.6],[318.6,-59.6],[335.9,-62.5]],Q=[[334.9,-47.9],[314,-47.6],[320,-73.9]],R=[[337.3,-69.8],[335.9,-62.5]],poles={colour:"a8955c",sides:3};
    const net=(a,b,v0,top,main,step=7.7)=>{const F=front(...a,...b,{out:.35}),e=.35,low=a===P[0]?42:0;   // bamboo behind 文遜大廈 is out of sight below its roof
      // Net in lifts, each a little different and slack at its foot, over a dark wall.
      for(let v=v0;v<top;v+=step){const h=Math.min(top,v+step);let u=-e;while(u<F.L+e-.01){const c=Math.min(F.L+e,u+4+rand()*3),w=.1+rand()*.12;F.slope(u,c,v,w,v+1.2,.02,{colour:pick(["2f9160","2a8757","379a68"]),kind:"cloth",dirt:.6});F.plane(u,c,v+1.2,h,.02,{colour:pick(["2f9160","2b8a59","35966a","27794f"]),kind:"cloth",dirt:.7});u=c;}
        if(v>v0)F.box(-e,F.L+e,v-.06,v+.06,0,.2,{colour:"1f6040",kind:"cloth",skip:"blr"});}
      if(!main)return;
      for(let v=Math.max(v0+2.1,low);v<top;v+=2.13)F.pipe([[-e-.3,v,.24],[F.L+e+.3,v+.05,.24]],.035,poles);for(let u=.2;u<F.L;u+=3.2)F.pipe([[u,Math.max(v0,low),.27],[u+.1,top+.9+rand(),.27]],.04,poles);
      for(const v of [25,50])if(v>v0&&v<top)F.slope(-e,F.L+e,v,1.5,v-.9,0,{colour:"2a8757",kind:"cloth",dirt:.7}),F.slope(-e,F.L+e,v-.9,0,v,1.5,{colour:"2a8757",kind:"cloth",dirt:.7});};
    P.forEach((a,i)=>net(a,P[(i+1)%4],15.6,77.2,i<2));net(Q[0],Q[1],0,15.6,false);net(Q[1],Q[2],0,15.6,true);net(...R,0,15.6,false);net(P[3],P[0],0,15.6,false);net([336.6,-66.5],[335.9,-62.5],15.6,44,false,7.1);
    street.area([[314,-47.6],[320,-73.9],[337.3,-69.8],[334.9,-47.9]],"3f7a5a",{kind:"cloth",y:16.15});
    {const F=front(...P[3],...P[0],{out:.6});for(const v of [68,71,74,77])F.pipe([[-.6,v,.2],[F.L+.6,v,.2]],.045,poles);}
    // The hoist on Humphreys Avenue: a green lattice mast with its ties.
    const H=front(...P[1],...P[2],{out:.35}),g={colour:"2c7a55",sides:3};const m=H.L-2.4;for(const [u,w] of [[m,.5],[m+1.4,.5],[m,1.7],[m+1.4,1.7]])H.pipe([[u,15.6,w],[u,72,w]],.05,g);
    for(let v=16,k=0;v<70;v+=2.7,k++){H.pipe([[m,v+(k%2?0:2.7),1.7],[m+1.4,v+(k%2?2.7:0),1.7]],.028,g);H.pipe([[m,v+(k%2?0:2.7),.5],[m,v+(k%2?2.7:0),1.7]],.028,g);}
    front(...Q[1],...Q[2],{out:.35}).foot();
  }
}};
