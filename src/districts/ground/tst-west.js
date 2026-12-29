// 彌敦道西側：九龍酒店至海防大廈（國際廣場是地標，不在這裏）。逐幢照有日期的照片做，出處見 studio/districts/tst.md。
// s 由 (13, 200) 起沿彌敦道向北，d 向西為正。招牌只寫照片拍到的字；會更換的廣告用原創佔位圖。
(window.HK_TST_SIDES??={}).west={
cuts:[[83.36,15.68,112.71,16.9],[112.71,16.9,111.62,42.23],[82.97,24.83,83.36,15.68],[276.96,15.06,301.5,14.89],[301.5,14.89,301.75,56.87],[240.59,15.22,276.96,15.06],[276.96,15.06,277.21,57.04],[225.66,15.34,240.59,15.22],
  [63.55,17.73,82.38,19.06],[60.52,60.24,63.55,17.73],[34.87,17.58,59.3,17.22]],
make({front,letter,rand}){
  const pick=a=>a[Math.floor(rand()*a.length)],LATIN={latin:true},KAI={kai:true};
  const metal=(c,o)=>({colour:c,kind:"metal",dirt:.3,...o}),tiny=(c,o)=>({colour:c,kind:"metal",small:true,dirt:.5,skip:"b",...o});
  // Only the underside, or only the top, of a slab.
  const soffit=(F,u0,u1,v,w0,w1,o)=>F.box(u0,u1,v,v+.02,w0,w1,{...o,skip:"bftlr"});
  const rod=(F,p,r=.012,c="d9d8d2")=>F.pipe(p,r,{colour:c,sides:3,dirt:.3});
  // A window high up: the same look as F.window for a fifth of the weight. The frame is flat, just clear of the glass.
  const pane=(F,u0,u1,v0,v1,{w=0,deep=.12,panes=2,rows=1,top=0,frame="c9cbc8",glass="2b3438",curtain=null,bar=.045}={})=>{const z=w-deep,y=v1-(v1-v0)*top,f=(a,b,c,d)=>F.plane(a,b,c,d,z+.03,{kind:"metal",colour:frame,dirt:.3});
    F.plane(u0,u1,v0,v1,z,{kind:"glass",colour:glass,uv:[[0,0],[u1-u0,0],[u1-u0,v1-v0],[0,v1-v0]],dirt:curtain?.9:0});if(curtain){const p=rand()<.4;F.plane(p&&rand()<.5?u0+(u1-u0)*.5:u0+.04,p?u0+(u1-u0)*(.55+.4*rand()):u1-.04,v0+.03,v1-.03,z+.012,{kind:"curtain",colour:curtain,small:true});}
    f(u0,u1,v0,v0+bar);f(u0,u1,v1-bar,v1);f(u0,u0+bar,v0,v1);f(u1-bar,u1,v0,v1);for(let i=1;i<panes;i++){const x=u0+(u1-u0)*i/panes;f(x-bar/2,x+bar/2,v0,v1);}for(let i=1;i<rows;i++){const q=v0+(v1-v0)*i/rows;f(u0,u1,q-bar/2,q+bar/2);}if(top)f(u0,u1,y-bar/2,y+bar/2);
    return {u0,u1,v0,v1,deep};};
  const opening=(F,u0,u1,v0,v1,o)=>v0>20?pane(F,u0,u1,v0,v1,o):F.window(u0,u1,v0,v1,o);
  // The white steel rack for an air conditioner, empty: two brackets with struts and two rails.
  const rack=(F,u,v,w=0,wide=.95,c="dcdbd5")=>{for(const x of [u-wide/2,u+wide/2]){F.box(x-.02,x+.02,v-.02,v+.02,w,w+.62,tiny(c));rod(F,[[x,v-.34,w+.02],[x,v-.02,w+.5]],.014,c);}for(const z of [.18,.6])F.box(u-wide/2,u+wide/2,v-.012,v+.018,w+z-.02,w+z+.02,tiny(c));};
  // An air conditioner high up, on its two brackets: what is left of F.ac when seen from the pavement.
  const unit=(F,u,v,{wide=.82,w=0}={})=>{const c=pick(["d9d8d0","cfcdc2","e2e1da","bdb9ac"]),y=v+wide*.7,z=w+.42,r=wide*.31,x=u-wide*.12;F.box(u-wide/2,u+wide/2,v,y,w+.1,z,tiny(c,{dirt:.75,skip:"b"}));rand()<.45?F.plane(x-r,x+r,(v+y)/2-r,(v+y)/2+r,z+.006,{colour:c,kind:"fan",small:true,uv:[[-1,-1],[1,-1],[1,1],[-1,1]]}):F.plane(u-wide*.42,u+wide*.42,v+.08,y-.08,z+.006,{colour:"a8a59b",kind:"grille",small:true});F.box(u-wide/2-.04,u+wide/2+.04,v-.05,v,w,z+.03,tiny("55524c",{skip:"bt"}));};
  // A row of condensers side by side on a ledge.
  const condensers=(F,us,v,w,wide=.86)=>{for(const u of us)F.ac(u,v,{wide,w,bracket:false,drip:false,colour:pick(["d3cdbd","cbc4b2","d8d5ca"])});};

  // The window or door of a jeweller: gilt frame, a bright room, trays on a counter behind the glass.
  const jewels=(F,a,b,{top=3,frame="b08a55",room="d9a864",wood="6a3f2a",door=0,lit=1.2}={})=>{const h=F.shop(a,b,{top,panes:door?2:Math.max(1,Math.round((b-a)/1.6)),frame,room,goods:.35,sells:"jewels",inside:2.7,lit,sill:door?.05:.8,floor:"8a6a4e"});
    // A lit show table further in, and a pendant over it.
    {const u=(a+b)/2;F.box(u-.5,u+.5,.05,.9,-2.1,-1.6,{colour:wood,kind:"panel",dirt:.1,skip:""});F.box(u-.48,u+.48,.9,1.08,-2.08,-1.62,{colour:"f6e3b8",kind:"lamp",light:.8,small:true,skip:""});}
    if(!door){F.box(a+.05,b-.05,.05,.82,-.5,-.02,{colour:wood,kind:"panel",dirt:.1});for(let u=a+.3;u<b-.25;u+=.55)F.box(u-.13,u+.13,.82,.95+rand()*.22,-.46,-.3,{colour:pick(["efe9de","c43a3a","2f5a4a","e2c27a","ddd6c8"]),small:true,skip:"b"});}
    else F.box(a+.3,b-.3,.05,.95,-1.6,-1.2,{colour:wood,kind:"panel"});return h;};

  // ==== 良士大廈 Alpha House，27-33 號：2022 年 7 月和 12 月；北京道地面一段是 2024 年 4 月。 ====
  {
    const F=front(83.36,15.68,112.71,16.9),L=F.L,H=3.087,sill=k=>14.3+k*H,WALL="c9c6bf",o={colour:WALL,dirt:.16},grey={colour:"8b8a87",kind:"tile",dirt:.4},foot=12.54,back=-1.6;
    const FRAME={w:"d8dad6",g:"d3d8d4",k:"dfe0dc",o:"c9cac5",d:"4a4541",b:"3d4246"},GLASS={w:"39454a",g:"3f6a62",k:"20262a",o:"6b6a62",d:"2a2827",b:"3a5254"};
    // One storey of one bay: the window as it is, the mosaic lines over and under it, the racks and what stands on them.
    // Letters: w white frame, g greenish glass, k dark glass, o broad sashes, d brown frame, b dark sashes, x blacked out, p posters, s half walled up;
    // then L R condenser on the left or right rack, l c r unit in the window, B a tall one.
    function cell(F,a,b,k,code,racks,holes,w=0){
      const v=sill(k),t=code[0],m=(a+b)/2,top=v+1.45,at={L:a+.35,R:b-.55,B:b-.6,l:a+.4,c:m,r:b-.4},on=code.slice(1);
      F.box(a-.4,b+.02,v-.12,v,w,w+.08,grey);F.box(a-.4,b+.02,top,top+.1,w,w+.06,grey);
      if(t==="x"){holes.push(opening(F,a,b,v,top,{deep:.12,w,panes:1,frame:"5d5650",glass:"26272a",curtain:null,bar:.07}));}
      else if(t==="s"){holes.push(opening(F,m-.55,m+.55,v+.08,top,{deep:.12,w,panes:2,top:.3,frame:"4d5156",curtain:null}));}
      else{const broad=t==="o"||t==="b";holes.push(opening(F,a,b,v,top,{deep:.12,w,panes:broad?3:pick([5,6,6]),top:broad?0:.32,bar:broad?.06:.045,frame:FRAME[t]??"d8dad6",glass:GLASS[t]??"2a3230",
        curtain:t==="g"?"a9cabd":t==="d"||t==="k"||t==="p"?null:rand()<.7?pick(["c9c8bf","b7bcb8","d2cfc4","9fb0b4"]):null}));}
      for(const q of racks)if(!on.includes(q)&&!(q==="R"&&on.includes("B")))rack(F,at[q],v-.72,w);
      for(const c of on){
        if(c==="L"||c==="R")(k>2?unit(F,at[c],v-.68,{w:w+.08,wide:pick([.86,.94,1.02])}):F.ac(at[c],v-.66,{w:w+.08,wide:pick([.86,.94,1.02])}));
        else if(c==="B"){for(const y of [0,.62])F.ac(at.B,v-.9+y,{w:w+.08,wide:.95,bracket:!y,drip:!y});}
        else{F.ac(at[c],v+(on.length>2?.85:pick([.1,.8])),{type:"window",w:w+.1,wide:.66});}}
      if(rand()<.45)rod(F,[[a+.2,v-.2,w+.05],[b-.3,v-.26,w+.05]],.018,"e6e5df");
    }
    // 由下（三樓）至上，由南至北，一格一格照 2022 年 7 月的照片。
    const rows=["wR wR wLR wL wR gL xL xL","gR g wLR w w wc p p","d wRr wLR w g g wR wL","dl dr k k wl wlr wLRr wLl","o o w w dc dc dLR d","dl dlc wLR wl kc kc k w","wR wL wlc wlr o o slr d","w w wLRr wl wr wB wl wl","w w wLR wLR b b wR wL","w w b b k wc wl wl","w w dc dc bLR bLR wl b","wr wl dc dc w wL w dc","dl dl wl wr wc wr w w"];
    const bays=[[.12,2.9],[3.6,6.5],[7.25,10.45],[11.1,14.05],[14.7,17.65],[18.3,21.55],[22.25,25.4],[26,29]],racks=["R","LR","LR","L","R","LR","LR","L"],ribs=[.02,3.07,6.72,10.65,14.24,17.85,21.76,25.62,29.27],eaves=52.75,holes=[];
    rows.forEach((row,k)=>row.split(" ").forEach((code,i)=>cell(F,...bays[i],k,code,racks[i],holes)));
    F.wall(0,L,foot,eaves,holes,o);
    for(const u of ribs){F.box(u-.14,u+.14,foot-.02,eaves+.1,0,.2,grey);if(u>1&&u<28){rod(F,[[u+.2,eaves,.05],[u+.2,foot+.3,.05]],.028,"dedcd4");}}
    F.box(-.1,L+.08,eaves,eaves+.14,-.7,.3,{...o,dirt:.7});
    // The top storey stands back; every bay from the third on has a roof slab of its own, a little askew.
    {const w=-.75,wins=[];for(let i=0;i<8;i++){const [a,b]=bays[i],low=i<2;wins.push(pane(F,a+(i===6?1:.1),b,eaves+(low?.35:.7),eaves+(low?1.35:1.95),{w,deep:.1,panes:4,frame:low?"8a8580":"3a3a3a",glass:"33383a",curtain:null}));}
      F.wall(0,L,eaves,55.9,wins,{...o,w});F.box(-.45,ribs[2]-.2,54.45,54.55,w,-.05,metal("6b625b"));
      for(let i=2;i<8;i++){const a=ribs[i],b=ribs[i+1],G=front(83.36+(a/L)*29.35-.06,15.68+(a/L)*1.22-.28,83.36+(b/L)*29.35-.06,15.68+(b/L)*1.22-.02);G.box(0,G.L-.12,55.05,55.3,-1,0,{...o,dirt:.6});F.box(a-.1,a+.14,eaves,55.3,w,-.1,o);}
      condensers(F,[3.4,7.6,11.4],eaves+.15,-.55,1);condensers(F,[19.1,20.9],eaves+.15,-.55,.95);
      for(let i=0;i<=26;i++){const u=ribs[6]+.2+i*.28;F.box(u-.01,u+.01,eaves+.1,eaves+.95,-.12,-.1,tiny("e8e8e3"));}F.box(ribs[6]+.15,L,eaves+.93,eaves+.97,-.14,-.08,tiny("e8e8e3"));}
    // Lettering in the windows of the third to fifth storeys.
    const inside=(a,b,v,h,lines,c="26302c",draw)=>F.sign(a,b,v,v+h,{w:-.1,deep:.01,ground:c,lines,draw});
    F.sign(8.1,9.9,sill(1)+.12,sill(1)+.72,{w:-.09,deep:.01,ground:null,glow:.7,px:120,lines:[["CHAKRA",.38,.3,.42,"#39c3ee",{latin:true,weight:700}],["CRYSTAL",.42,.72,.42,"#39c3ee",{latin:true,weight:700}]]});
    const photos=(x,w,h)=>{x.fillStyle="#2f5b47";x.fillRect(0,0,w*.36,h);x.strokeStyle="#cfe0c8";x.lineWidth=2;for(const p of [.09,.27]){x.beginPath();x.arc(w*p,h*.34,h*.2,0,7);x.stroke();}x.fillStyle="#d8d2c4";x.fillRect(w*.40,h*.08,w*.17,h*.84);x.fillStyle="#7d6a55";x.fillRect(w*.60,h*.08,w*.18,h*.84);x.fillStyle="#b8a894";x.fillRect(w*.81,h*.08,w*.17,h*.84);};
    inside(22.3,25.35,sill(1)+.06,.92,[["4/F",.485,.76,.3,"#2f5b47",LATIN]],"3a423e",photos);inside(26.05,28.95,sill(1)+.06,.92,[["4/F",.5,.8,.28,"#e9efe6",LATIN]],"5b5e58",(x,w,h)=>{x.fillStyle="#cfd8cc";x.fillRect(w*.38,h*.05,w*.24,h*.55);x.fillStyle="#2f2f2c";x.fillRect(w*.06,h*.3,w*.26,h*.6);x.fillRect(w*.7,h*.3,w*.26,h*.6);});
    // Over the canopy: the wall that stands back, its ribbon of windows, sixteen condensers and black pipes.
    const P={...o,colour:"bdb9b0",light:.86,w:back},shell={colour:"c6c1b7",dirt:.4},lowHoles=[];
    soffit(F,0,L,foot,back,0,{...shell,light:.74});for(const u of [ribs[1],ribs[3],ribs[4],ribs[6]])F.box(u-.12,u+.12,foot-.16,foot,back,-.02,shell);
    for(const [a,b,n,c] of [[1.55,6.95,9,"4a4a48"],[7.7,13.9,10,"17181a"],[16.2,21.9,10,"4a4a48"],[23.1,25.1,4,"4a4a48"]])lowHoles.push(F.window(a,b,10.8,12,{w:back,deep:.12,panes:n,frame:c,glass:"3b443f",curtain:null}));
    for(const [a,b] of [[19.2,22.6],[23.6,28.6]])lowHoles.push(F.window(a,b,7.2,8.8,{w:back,deep:.12,panes:6,rows:2,frame:"3a3432",glass:"1d1c1b",curtain:null}));
    F.wall(0,L,5.6,foot,lowHoles,P);F.box(4.6,L-3.6,9.72,9.85,back,-.55,metal("8f8b82"));condensers(F,[...Array.from({length:14},(_,i)=>5.6+i*1.18),23.2,24.4],9.86,-1.05,.98);
    F.pipe([[7.5,9.9,back+.1],[7.5,12.15,back+.1],[14.1,12.15,back+.1],[14.1,10.4,back+.1]],.07,{colour:"1b1b1c"});F.pipe([[21.4,12.2,back+.14],[22.4,12.2,back+.14],[22.4,9.9,back+.14]],.13,{colour:"1b1b1c"});F.pipe([[25.3,12.1,back],[25.3,12.1,back+.35]],.1,{colour:"26221f",cap:true});F.box(28.1,28.4,11.75,12,back,back+.04,tiny("2a2a28"));
    F.box(0,.12,5.6,foot,back,-.05,metal("6f6b68",{skip:""}));for(const v of [7.4,9.6])F.box(0,.14,v,v+.08,back,-.03,tiny("c9c5bd"));
    // 「VISITING CHINA? VISIT CTS!」：直條砌成，2022 年已缺了好幾段，北端露出後面的窗和鋼架。
    const s0=4.2,s1=30.6,y0=6.1,y1=9.28,sw=-.42;
    const banner=(x,w,h,from)=>{const m=h/(y1-y0),g=x.createLinearGradient(0,0,0,h);x.translate(-(from-s0)*m,0);for(const [p,c] of [[0,"#2f8fc0"],[.22,"#7fbfdc"],[.42,"#e3e6e2"],[.62,"#d9e2e2"],[.85,"#5fb0d4"],[1,"#2a8cc0"]])g.addColorStop(p,c);x.fillStyle=g;x.fillRect(0,0,27*m,h);
      const W=19.1*m;letter(x,W,h,["VISITING  CHINA?  VISIT  CTS!",.5,.47,.56,"#1f5d80",{serif:true,weight:700,fit:.94}]);letter(x,W,h,["★",.445,.85,.2,"#c8342c",{}]);letter(x,W,h,["CHINA TRAVEL SERVICE (H.K.) LTD",.65,.86,.12,"#a0627c",{serif:true,weight:400,fit:.36}]);
      for(let u=0;u<27;u+=.155){x.fillStyle="rgba(18,30,40,.34)";x.fillRect(u*m,0,m*.03,h);x.fillStyle="rgba(255,255,255,.22)";x.fillRect((u+.05)*m,0,m*.03,h);}x.fillStyle="#b52c33";x.fillRect(10.1*m,0,m*.07,h);};
    const strip=(a,b,draw)=>F.sign(a,b,y0,y1,{w:sw,deep:.08,ground:"6fb0cf",draw:draw??((x,w,h)=>banner(x,w,h,a))});
    strip(4.2,19.1);strip(20.4,21.35);strip(22.15,23.25);
    const scene=(x,w,h)=>{const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,"#3f9fcf");g.addColorStop(.5,"#d9ded6");g.addColorStop(1,"#8a9a62");x.fillStyle=g;x.fillRect(0,0,w,h);};strip(24.2,24.9,scene);strip(27.1,27.5,scene);strip(26,26.18,(x,w,h)=>{x.fillStyle="#6a2438";x.fillRect(0,0,w,h);});
    strip(28.35,30.55,(x,w,h)=>{const g=x.createLinearGradient(0,0,w,h);g.addColorStop(0,"#6aa9c4");g.addColorStop(.3,"#c9b79a");g.addColorStop(.55,"#8a6446");g.addColorStop(.8,"#d6cfae");g.addColorStop(1,"#6e7f7c");x.fillStyle=g;x.fillRect(0,0,w,h);x.fillStyle="rgba(40,36,34,.55)";for(let i=0;i<5;i++)x.fillRect(w*(.55+.05*i),h*(.08+.12*i),w*.3,h*.06);x.fillStyle="#c22650";for(const p of [0,.3,.58,.84])x.fillRect(w*p,0,w*.07,h);for(let p=.07;p<1;p+=.075){x.fillStyle="rgba(20,20,20,.4)";x.fillRect(w*p,0,2,h);}});
    for(const [a,b] of [[y0-.1,y0],[y1,y1+.1]])F.box(1.5,s1,a,b,sw-.05,sw+.1,metal("8d8a86"));F.box(s1-.1,s1+.05,y0-.1,y1+.1,sw-.05,sw+.1,metal("9b8f86"));F.box(1.5,4.15,y0,y1,sw-.02,sw+.05,{colour:"9a7450",kind:"stone",dirt:.5});
    for(let u=19.4;u<30.4;u+=.74){F.box(u-.02,u+.02,y0,y1,sw-.03,sw+.01,tiny("4a4644"));}for(const v of [7.1,8.2])F.box(19.1,s1,v-.02,v+.02,sw-.05,sw-.01,tiny("4a4644"));
    for(let u=5;u<30;u+=2.6)F.box(u-.03,u+.03,8.9,8.98,back,sw,tiny("6d6963"));rod(F,[[14.6,6.0,.5],[12,9.6,-.5]],.03,"2b2b2b");
    // The canopy in three pieces, the northern one turned round the corner; floodlights on its edge.
    const black={colour:"4b4e54",kind:"metal",dirt:.35},cb=4.97,ct=5.78,cw=.8;
    for(const [a,b,w,t] of [[.6,14.9,cw,ct],[14.9,22.3,cw-.35,ct-.12],[22.3,L+1.3,cw,ct]]){F.box(a,b,cb+(t===ct?0:.2),t,w-.1,w,black);F.box(a,b,cb+.18,ct-.3,back,w-.1,{colour:"3a3d40",kind:"metal",dirt:.6,skip:"bf"});for(const u of [a,b])F.box(u-.04,u+.04,cb+.1,ct-.05,back,w,black);}
    for(const [u,w] of [[4.1,1.1],[11.1,1.1]])F.sign(u,u+w,5.1,5.66,{w:cw+.02,deep:.05,ground:null,lines:[["ISA",.5,.53,.94,"#eceae4",{latin:true,weight:700}]]});
    for(const u of [5.2,9.2,12.7,17.2,21.3,26.1])F.box(u-.28,u+.28,5.84,6.02,cw-.25,cw+.18,tiny("1d1d1e",{skip:""}));for(const u of [3,6,8.6,11.4,25,28])F.box(u-.12,u+.12,cb+.06,cb+.18,.1,.35,tiny("2a2a2a",{skip:""}));
    // Shops, from the south: ISA, a shutter, BELIEVE, BRAND OFF.
    const at=o=>({w:back,...o}),G=front(83.43,17.28,112.77,18.5),K=G.L,pit=[];
    pit.push(G.shop(.75,3.35,{top:3,type:"shutter",colour:"625c54"}),G.shop(3.65,6.25,{top:3,type:"shutter",colour:"6b665e"}),G.shop(7,13.9,{top:2.85,panes:5,frame:"17171a",room:"c9a878",goods:.75,lit:1,floor:"4b443c"}),G.shop(15.3,17.75,{top:2.7,type:"shutter",colour:"55534f"}),G.shop(18.95,22.0,{top:2.42,type:"open",room:"efe6cf",goods:.55,lit:1.25,floor:"d9d2c0"}));
    const show={u0:23.9,u1:28.7,v0:.2,v1:2.36,deep:.45};pit.push(show);
    G.wall(0,14.75,0,5.6,pit.slice(0,3),{colour:"232326",kind:"stone",dirt:.2});G.wall(14.75,22.6,0,5.6,pit.slice(3,5),{colour:"4c463f",kind:"plaster",dirt:.8});G.wall(22.6,K,0,5.6,[show],{colour:"2a2526",kind:"stone",dirt:.15});
    G.box(14.3,14.95,0,5,0,.16,{colour:"6d6a66",dirt:.9});G.box(15.2,22.5,3.75,4.9,0,.06,{colour:"5a4a3a",kind:"panel",dirt:.7});
    G.sign(6.8,14.2,2.95,3.72,{w:0,deep:.35,ground:"141416",lines:[["ISA",.5,.5,.62,"#f4f2ec",{latin:true,weight:700}]],glow:.12});
    G.sign(6.9,8.15,4.1,4.75,{deep:.05,ground:null,glow:.5,lines:[["ISA",.5,.53,.94,"#f4f4f2",{latin:true,weight:700}]]});G.box(6.35,6.6,.02,3,0,.08,metal("b9b7b0"));for(const u of [.55,3.4])G.box(u-.1,u+.12,.02,2.6,0,.03,{colour:"8a4a26",kind:"plaster",dirt:.9});G.papers([[1.5,1.85,1.2,1.5,"eceae4",4],[2.4,2.75,1.3,1.6,"eceae4",4],[6.37,6.58,.6,2.1,"e6e3da",12]],.09);
    G.sign(15.3,17.75,.3,2.6,{w:-.1,deep:.01,ground:null,px:60,draw:(x,w,h)=>{x.strokeStyle="rgba(20,20,22,.85)";x.lineWidth=5;x.beginPath();x.moveTo(w*.1,h*.8);x.bezierCurveTo(w*.05,h*.1,w*.5,h*.1,w*.42,h*.5);x.bezierCurveTo(w*.3,h*.95,w*.7,h*.9,w*.6,h*.3);x.stroke();x.beginPath();x.ellipse(w*.75,h*.5,w*.16,h*.3,.3,0,7);x.stroke();x.beginPath();x.moveTo(w*.12,h*.3);x.lineTo(w*.4,h*.85);x.stroke();}});
    G.sign(16.3,17.3,2.95,3.45,{deep:.03,ground:"c98f1e"});
    G.sign(18.85,22.15,2.45,3.72,{deep:.12,ground:"a5a5a2",lines:[["BELIEVE",.5,.55,.26,"#fbfbf8",{latin:true,weight:600}]],glow:.12});G.box(18.85,18.97,0,2.45,0,.12,metal("c9c8c4"));G.box(22.0,22.15,0,2.45,0,.12,metal("c9c8c4"));for(const u of [19.6,21.4])G.box(u-.14,u+.14,3.8,3.86,.1,.5,tiny("1f1f1f"));
    for(let i=0;i<2;i++){const z=-.9-i*1.1;rod(G,[[19.2,1.75,z],[21.7,1.75,z]],.02,"c9c6bf");for(let u=19.3;u<21.7;u+=.17)G.box(u-.05,u+.06,.75+rand()*.25,1.72,z-.2,z+.2,{colour:pick(["c9b190","e8e0d0","3a3633","b98a5c","d9d3c6","8f9aa0","a87f56"]),kind:"cloth",small:true,skip:""});}
    // The lit wall of handbags behind glass.
    G.plane(23.9,28.7,.2,2.36,-.45,{colour:"d8bd8c",kind:"room",light:1.2});for(let r=0;r<5;r++){const v=.24+r*.43;G.box(23.9,28.7,v-.03,v,-.45,-.08,{colour:"efe0bb",kind:"lamp",skip:"b",light:.8});for(let u=24.02;u<28.55;u+=.36+.1*rand()){const c=pick(["2b2320","5b3a26","1c1a1a","8c2f2a","a97b4c","d6c7ab","6e4d33","33302e"]),h=.17+.08*rand();G.box(u,u+.27,v,v+h,-.36,-.18,{colour:c,kind:"paint",small:true,dirt:.1});G.box(u+.07,u+.2,v+h,v+h+.06,-.28,-.26,{colour:c,kind:"paint",small:true});}}
    G.plane(23.9,28.7,.2,2.36,-.05,{kind:"glass",colour:"20262a",dirt:-1});for(const u of [23.9,25.45,27.05,28.66])G.box(u,u+.05,.2,2.36,-.08,0,metal("b9b6b0"));
    G.sign(24.9,27.2,2.5,3.08,{deep:.05,ground:null,glow:.35,lines:[["BRAND OFF",.5,.32,.6,"#efe0b2",{serif:true,weight:700}],["TOKYO",.5,.8,.3,"#efe0b2",{serif:true,weight:700}]]});
    G.sign(24.5,28.6,3.25,4.8,{deep:.06,ground:"3b2320",glow:.3,draw:(x,w,h)=>{for(const [a,b,c] of [[.05,.35,"#b0632d"],[.28,.5,"#7a2f3c"],[.46,.3,"#c78a3e"],[.66,.45,"#2e3a63"],[.84,.35,"#93472a"]]){x.fillStyle=c;x.fillRect(w*a,h*b,w*.16,h*(.95-b));}},lines:[["經典中古",.42,.16,.13,"#f0e6d0",{weight:600}],["Vintage",.42,.32,.13,"#f0e6d0",LATIN]]});
    G.foot();
    // The travel agent's board at the south end, on an iron frame.
    F.blade(-.2,19.2,23.4,{reach:2.2,from:.45,deep:.3,ground:"5f7f86",edge:"4a5a5c",lines:[["天星",.5,.17,.2,"#a63a30",{weight:900,gap:.42}],["旅運社",.5,.36,.11,"#a63a30",{gap:.22}],["SHOESTRING",.5,.52,.1,"#e6e8e2",LATIN],["TRAVEL",.5,.63,.1,"#e6e8e2",LATIN],["VISA TOUR",.5,.76,.1,"#e6e8e2",LATIN],["TICKET",.5,.88,.1,"#e6e8e2",LATIN]]});
    F.blade(-.2,16.9,19.15,{reach:2.2,from:.45,deep:.3,ground:"1b1a19",lines:[["世界",.5,.12,.15,"#d9b95c",{}],["詠春拳道協會",.5,.31,.16,"#d9b95c",{}],["WORLD WING CHUN",.5,.52,.13,"#d9b95c",LATIN],["KUEN DO ASSN.",.5,.67,.13,"#d9b95c",LATIN],["IP MAN WING CHUN ASSN.",.5,.86,.13,"#d9b95c",LATIN]]});
    for(const v of [17,19.2,23.3])rod(F,[[1.6,v+.4,.05],[-.2,v,2.6]],.025,"5b5a57");

    // ---- 北京道一面：前段是白牆和三行小窗，後段向路面多出約兩米。 ----
    const n=u=>[112.71-.043*u,16.9+.99907*u],step=11.4,far=12.8,out=2,N=front(...n(0),...n(25.35)),band={colour:"8f8e8b",kind:"tile",dirt:.4},winsN=[];
    for(let k=0;k<13;k++){const v=sill(k);N.box(.1,step,v-.12+H-.95,v-.12+H-.35,0,.02,band);
      for(const [a,b,h] of [[3.75,4.95,1.2],[6.2,6.85,1.1],[8.15,9.05,1.2]]){winsN.push(opening(N,a,b,v+.2,v+.2+h,{deep:.16,panes:b-a>1?3:2,top:.35,frame:"cfd1cc",curtain:null}));}
      if([1,3,4,6,8,9,11].includes(k))N.ac(4.4,v+.5,{type:"window",w:.05,wide:.7});if([0,2,3,5,7,10].includes(k))N.ac(8.5,v+.6,{type:"window",w:.05,wide:.66});}
    N.wall(0,step,foot,55.9,winsN,{...o,colour:"d0cdc6"});N.box(-.12,.14,foot,55.9,-.1,.06,grey);N.plane(step,far,foot,55.9,-.7,{colour:"8f8d88",dirt:.8});N.box(step-.01,step,foot,55.9,-.7,0,{...o,skip:"bftul"});
    for(let k=0;k<13;k++)N.box(step,far,sill(k)+2.02,sill(k)+2.62,-.7,-.45,grey);
    rod(N,[[step-.3,55,.06],[step-.3,6.4,.06]],.05,"dddbd4");rod(N,[[7.4,13.4,.05],[7.4,10.9,.05],[7.9,10.6,.05],[7.9,6,.05]],.03,"e3e1da");
    const [ps,pd]=n(far),[qs,qd]=n(25.35),E=front(ps-.7,pd-.03,ps+out,pd+.086),W=front(ps+out,pd+.086,qs+out,qd+.086),R=front(qs+out,qd+.086,qs,qd);
    for(const X of [E,R]){X.wall(0,X.L,foot,56.8,[],{...o,colour:"cbc8c1"});for(let k=0;k<14;k++)X.box(0,X.L,sill(k)-1.07,sill(k)-.47,0,.02,band);}E.box(E.L-.22,E.L+.02,foot,56.8,0,.05,grey);
    {const ribsW=[.1,3.2,6.3,9.4,12.45],bw=[[.55,3.05],[3.65,6.15],[6.75,9.25],[9.85,12.3]],hs=[];for(let k=0;k<13;k++)bw.forEach(([a,b],i)=>cell(W,a,b,k,pick(["w","wR","wL","wLR","dl","wl","g","dc","wR","k"]),"LR",hs));W.wall(0,W.L,foot,56.8,hs,o);for(const u of ribsW)W.box(u-.13,u+.13,foot,56.8,0,.2,grey);W.box(-.1,W.L+.1,56.8,56.95,-2.2,.15,{...o,dirt:.7,skip:""});}
    soffit(N,far-.02,25.35,foot,0,out,{...shell,light:.74});
    // Below: painted-over and broken windows, cables, then the shops of April 2024.
    const nh=[N.window(7.6,11.2,7.35,8.65,{deep:.1,panes:5,rows:2,frame:"6d675e",glass:"3a4144",curtain:null}),N.window(12,14.3,9.2,10.1,{deep:.1,panes:6,rows:2,frame:"77736a",glass:"8a8576",curtain:null}),N.window(12,14.2,10.7,12.1,{deep:.1,panes:5,frame:"4d4842",glass:"2c2d2c",curtain:null}),N.window(15.9,21,7.2,8.5,{deep:.12,panes:8,frame:"6b665d",glass:"343836",curtain:null}),N.window(17,20.5,9.7,10.9,{deep:.12,panes:6,frame:"6b665d",glass:"343836",curtain:null}),{u0:12,u1:14.2,v0:6.75,v1:7.1,deep:.1}];
    N.plane(12,14.2,6.75,7.1,-.1,{colour:"5a5650",kind:"grille"});N.wall(1.6,25.35,5.6,foot,nh,{...o,colour:"d3d0c9"});N.box(2.7,5.9,7.4,8.75,0,.02,{colour:"d3d6d8",dirt:.2});F.box(L-.02,L,5.6,foot,back,0,{...o,skip:"bftul"});
    for(const [y,z] of [[0,.1],[.09,.14],[.2,.08]])N.pipe([[8.5,8.7-y,z],[10.4,8.25-y,z+.1],[13.2,8.45-y,z+.12],[15.5,8.6-y,z],[15.7,6.4,z]],.035,{colour:"3a3936",sides:4});N.box(6.7,7.3,7.9,9,0,.3,metal("d9d6cc"));
    condensers(N,[16.6,17.9],7.45,.05,1);for(const y of [0,.68])N.ac(19.3,7.4+y,{w:.05,wide:1.05,bracket:!y,drip:false});N.ac(17.1,6.3,{wide:.85});
    for(let i=0;i<4;i++)N.pipe([[16.2+i*.9,7.4,.1],[16.3+i*.9,6.9,.55],[16.3+i*.9,6.5,.1]],.03,{colour:"2f2e2c",sides:4});
    // The canopy round the corner, and the side of the corner shop.
    N.box(-.8,7.2,cb,ct,1.2,1.3,black);N.box(-.7,7.2,cb+.18,ct-.3,0,1.2,{colour:"d5d3cd",dirt:.4,skip:"bf"});N.box(7.12,7.2,cb,ct,0,1.3,black);for(let u=2.2;u<7;u+=1.5)N.box(u-.1,u+.1,cb+.06,cb+.18,.5,.7,tiny("2a2a2a",{skip:""}));
    const show2={u0:2.4,u1:6.6,v0:.35,v1:2.36,deep:.4};N.plane(2.4,6.6,.35,2.36,-.4,{colour:"c9b8a0",kind:"goods",dirt:.8,light:1});N.plane(2.4,6.6,.35,2.36,-.05,{kind:"glass",colour:"20262a",dirt:-1});N.wall(1.6,7.65,0,5.6,[show2],{colour:"2a2526",kind:"stone",dirt:.15});
    N.sign(2.2,6.7,3.2,4.8,{deep:.06,ground:"4a3a66",glow:.35,draw:(x,w,h)=>{const g=x.createLinearGradient(0,0,w,0);g.addColorStop(0,"#6e4a86");g.addColorStop(.5,"#3f3b78");g.addColorStop(1,"#8a4a6e");x.fillStyle=g;x.fillRect(0,0,w,h);}});N.sign(3.4,5.6,2.5,3.05,{deep:.05,ground:null,glow:.35,lines:[["BRAND OFF",.5,.32,.6,"#efe0b2",{serif:true,weight:700}],["TOKYO",.5,.8,.3,"#efe0b2",{serif:true,weight:700}]]});
    // 良士大廈 ALPHA HOUSE 的正門在北京道：啡磚門框，上面是屏幕和兩邊的百葉。
    const brick={colour:"6b3b33",kind:"tile",dirt:.3},gates=[N.gate(9.6,10.9,{top:2.55,bars:0,colour:"3a2a24",behind:"6e5a48",deep:.9}),N.gate(12,13.1,{top:2.55,bars:0,colour:"2a2523",behind:"3a302a",deep:.9})],gd=N.gate(13.6,15.2,{top:2.6,bars:0,colour:"3b2a1c",behind:"8a5f38",deep:.7});
    N.wall(7.65,13.35,0,3.85,gates,brick);N.wall(13.35,15.5,0,3.85,[gd],{colour:"2b2320",kind:"stone",dirt:.2});N.sign(8.6,11.7,2.62,3.7,{deep:.04,ground:"5e322b",edge:"8a6a4a",lines:[["良士大廈",.5,.34,.36,"#d9bf8e",{weight:600,gap:.17}],["ALPHA HOUSE",.5,.74,.3,"#d9bf8e",{serif:true,weight:700}]]});N.sign(11.75,13.2,2.5,3.6,{w:.05,deep:.12,ground:"b3302a",edge:"d9c9a0"});N.sign(13.5,15.3,2.68,3.6,{deep:.08,ground:"241c18",lines:[["滬江",.5,.42,.5,"#d8b25a",{kai:true,gap:.4}],["飯店",.5,.84,.2,"#d8b25a",{kai:true}]]});
    N.box(7.65,15.3,3.85,5.9,0,.12,metal("6e6c68"));for(const [a,b] of [[7.75,9.1],[13.75,15.2]])N.plane(a,b,3.95,5.8,.125,{colour:"8a8883",kind:"grille"});
    N.sign(9.2,13.7,3.92,5.82,{w:.12,deep:.14,ground:"caa89a",glow:.35,draw:(x,w,h)=>{x.fillStyle="#d9a21e";x.fillRect(0,0,w*.18,h);x.fillStyle="#7a4a5a";x.fillRect(w*.18,0,w*.82,h*.42);x.fillStyle="#e8ddd0";for(const [a,b,r] of [[.35,.72,.12],[.62,.66,.16],[.85,.75,.11]]){x.beginPath();x.ellipse(w*a,h*b,w*r,h*r*.7,0,0,7);x.fill();}x.fillStyle="#2f5f9a";x.fillRect(0,h*.92,w,h*.08);}});
    N.slope(7.5,15.4,6.75,.02,5.95,1.1,{colour:"d6d4ce",dirt:.7});N.box(7.5,15.4,5.83,5.97,0,1.1,{colour:"c9c7c0",dirt:.8});
    // Two pharmacies under one white canopy.
    const drug=[N.shop(15.9,18.4,{top:2.6,type:"open",goods:1,room:"e6e2d2",lit:1.2}),N.shop(18.8,24.9,{top:2.6,type:"open",goods:1,room:"e6d9bf",lit:1.2})];N.wall(15.5,25.35,0,5.6,drug,{colour:"5a5752",dirt:.7});
    N.box(15.4,25.35,5.1,5.65,0,1.2,{colour:"dedcd6",dirt:.7});for(const [a,b] of [[15.6,18.15],[18.25,21.2],[21.3,25.2]])N.sign(a,b,3.95,5.05,{w:.9,deep:.2,ground:"f1f0ec",glow:.35,lines:a<16?[["←",.12,.5,.36,"#222",{}],["彌敦道分店",.56,.5,.32,"#222",{weight:600,fit:.7}]]:[]});
    N.sign(15.7,18.3,2.65,3.6,{w:0,deep:.4,ground:"191817",lines:[["香港大藥行",.5,.52,.62,"#e6d08a",{kai:true,fit:.92}]]});N.blade(18.55,1.9,3.7,{reach:.7,from:.3,ground:"14181a",lines:[["藥",.5,.5,.34,"#e9e6da",{}]]});N.sign(18.9,24.9,2.65,3.75,{w:0,deep:.4,ground:"a3261f",edge:"2a59a6"});N.foot();

    // ---- 南面：只有靠街的三米多露在彩星中心之外。 ----
    const S=front(82.97,24.83,83.36,15.68),Q=S.L,hs=[];for(let k=0;k<13;k++)for(const a of [Q-2.6,Q-5.6])hs.push(opening(S,a,a+.85,sill(k)+.1,sill(k)+1.2,{deep:.14,panes:2,top:.3,frame:"cfd1cc",curtain:null}));
    S.wall(0,Q,foot,55.9,hs,{...o,colour:"cfccc5"});S.wall(0,Q+back,0,foot,[],{...o,colour:"8d8983"});S.box(Q-.12,Q+.1,foot,55.9,-.1,.06,grey);
    const board=(v0,v1,tone)=>S.sign(Q-4.25,Q-1.75,v0,v1,{w:.05,deep:.12,ground:"6d6a66",edge:"8a6a3a",draw:(x,w,h)=>{const g=x.createLinearGradient(0,0,w,h);g.addColorStop(0,tone);g.addColorStop(1,"#c9c4ba");x.fillStyle=g;x.fillRect(0,0,w,h);const u=w*.27;x.translate(w*.5,h*.56);x.rotate(-.18);
      // A chronograph on a steel strap, as on the photograph of 2023-02-01; no maker's name.
      for(let k=-9;k<10;k++){const t=u*(.62-.012*Math.abs(k));x.fillStyle=k%2?"#8f9396":"#c3c6c8";x.fillRect(-t,k*u*.27,t*2,u*.24);x.fillStyle="#6c7074";x.fillRect(-t*.4,k*u*.27,u*.03,u*.24);x.fillRect(t*.4,k*u*.27,u*.03,u*.24);}
      const ring=(r,c)=>{x.fillStyle=c;x.beginPath();x.arc(0,0,u*r,0,7);x.fill();};x.fillStyle="#a9adb0";x.fillRect(u*1.05,-u*.12,u*.2,u*.24);ring(1.13,"#d3d6d7");ring(1.06,"#23262a");ring(.86,"#e9e8e3");
      for(let k=0;k<12;k++){x.save();x.rotate(k*Math.PI/6);x.fillStyle="#26292c";x.fillRect(-u*.03,-u*.8,u*.06,u*.17);x.restore();}
      x.strokeStyle="#5b6064";x.lineWidth=u*.03;for(const [a,b] of [[-.36,0],[.36,0],[0,.38]]){x.beginPath();x.arc(a*u,b*u,u*.2,0,7);x.stroke();}
      x.fillStyle="#26292c";for(const [a,l] of [[-1,.45],[1.05,.66]]){x.save();x.rotate(a);x.fillRect(-u*.035,-u*l,u*.07,u*l);x.restore();}}});board(6.2,9.1,"#4b4a4a");board(9.25,12.3,"#77716a");
  }

  // ==== 海防大廈 Hai Phong Mansion，101 號：2022 年 8 月和 12 月。圓角轉入海防道。 ====
  {
    const N=front(276.96,15.06,301.5,14.89),H=front(301.5,14.89,301.75,56.87),R=2.6,NL=N.L,HL=H.L,h=2.885,sill=k=>10.3+k*h,WALL="c9b5a6",o={colour:WALL,dirt:.3},line={colour:"6f4c40",dirt:.3},foot=9.05,top=44.75,arc=[];
    for(let i=0;i<5;i++){const p=t=>[301.5-R+R*Math.sin(t),14.89+R-R*Math.cos(t)],a=i*Math.PI/10,b=a+Math.PI/10;arc.push(front(...p(a),...p(b)));}
    const FR={R:"d6d5cd",G:"a9a69b",D:"2b2d33",N:"27304a",P:"4d4a58",S:"d2d0c8",K:"3a3532"},GL={R:"55707a",G:"6b706a",D:"23262a",N:"2f4358",P:"4b5262",S:"3f474b",K:"2a2c2c"};
    // A run of windows from a to b; `each` is about how wide one light is.
    const run=(F,a,b,k,t,hs)=>hs.push(opening(F,a,b,sill(k),sill(k)+(t==="S"?1.65:1.55),{deep:.1,panes:Math.max(2,Math.round((b-a)/(t==="G"?.62:t==="S"?.55:.85))),top:t==="N"||t==="R"&&rand()<.5?0:.28,frame:FR[t],glass:GL[t],bar:.05,curtain:t==="D"||t==="K"?null:pick([null,"c6cbc8","b9b8ac","9fb2bb","cfc9ba"])}));
    const shed=(F,a,b,v,reach=.55)=>{F.slope(a,b,v+.16,.02,v,reach,metal("6f6157",{dirt:.8}));F.box(a,b,v-.03,v,0,reach,{colour:"6a5c52",kind:"metal",dirt:.6,light:.7,skip:"bt"});};
    // 由二樓至頂，每層由南至北（彌敦道）再由東至西（海防道）：一段窗是 [起, 止, 樣式]，n 是窗下冷氣機的數目。
    const west=[
      [[[.5,2.6,"G"],[3.6,6.3,"K"],[7.6,9.8,"K"],[11.4,14.2,"K"],[15.3,17,"S"],[19.9,22,"D"]],8],[[[.3,6.4,"G"],[7.6,14.2,"D"],[14.9,16.6,"R"],[17.2,21.9,"D"]],5],
      [[[1,3.3,"G"],[4,6.5,"G"],[7.6,10,"K"],[10.8,14.2,"K"],[15.1,16.7,"G"],[17.8,19.7,"G"],[20.5,21.9,"G"]],5],[[[.8,2.6,"R"],[4,6.7,"R"],[8.3,10.2,"K"],[11.2,13.4,"K"],[14.9,21.9,"R"]],7],
      [[[.1,6.8,"R"],[7.7,10.6,"G"],[11.4,14.3,"G"],[15.3,17.2,"G"],[18.9,20.6,"G"]],5],[[[.3,6.6,"G"],[7.2,14.3,"G"],[15,21.9,"G"]],4],[[[.3,6.7,"D"],[7,14.3,"R"],[15,21.9,"R"]],7],
      [[[.2,6.6,"R"],[7.6,14.3,"D"],[15,18.6,"R"],[19.2,21.9,"R"]],10],[[[.4,6.6,"R"],[7.4,14.2,"G"],[15,18.8,"R"],[19.1,21.9,"R"]],9],[[[.3,6.7,"R"],[7.4,14.3,"R"],[14.9,21.9,"N"]],9],
      [[[1.6,6.4,"S"],[8,14,"G"],[15.1,18.6,"R"],[19.3,21.8,"R"]],7],[[[.6,6.5,"R"],[7.6,14.2,"D"],[18.4,20.8,"S"]],8],[[[.4,6.6,"R"],[7.3,14.2,"R"],[15,21.6,"D"]],8],[[[.3,6.6,"R"],[7.2,14.2,"R"],[15,22.6,"R"]],6]];
    const north=[
      [[[5.1,7.2,"D"],[10.2,12.3,"R"],[13.4,15.9,"G"],[16.6,18.9,"G"],[20,22,"D"],[23.3,25.4,"D"],[26.4,31.4,"K"],[33,38,"S"],[39,41.4,"S"]],9],[[[2.8,12.8,"D"],[13.4,16,"R"],[16.6,19.1,"R"],[19.8,25.6,"D"],[26.3,31.8,"D"],[32.5,37.9,"R"],[38.8,41.6,"R"]],14],
      [[[1.7,3,"S"],[5.1,7.1,"S"],[9.5,12.5,"S"],[13.5,15.8,"R"],[16.4,19.2,"R"],[19.8,25.5,"D"],[26.2,31.9,"D"],[32.6,37.6,"S"],[38.8,41.4,"G"]],10],[[[2,4.2,"R"],[4.5,12.9,"R"],[13.4,19.2,"R"],[20,22,"S"],[23,25.4,"S"],[26.2,31.8,"P"],[33,37.8,"R"],[39,41.4,"S"]],12],
      [[[1.6,2.9,"S"],[4.9,6.8,"S"],[10,12.4,"S"],[13.4,15.7,"R"],[16.4,19.3,"R"],[19.7,25.5,"P"],[26.4,31.8,"R"],[32.6,38,"G"],[39,41.4,"S"]],8],[[[2,12.7,"G"],[13.4,19.3,"R"],[19.8,25.5,"R"],[26.2,31.8,"R"],[32.6,38,"R"],[38.7,41.6,"R"]],15],
      [[[2,3.3,"R"],[4.6,12.6,"R"],[13.4,15.4,"R"],[16.5,19.2,"R"],[19.8,25.4,"P"],[26.4,31.8,"R"],[32.6,37.9,"R"],[38.8,41.5,"G"]],10],[[[2,12.9,"G"],[13.4,19.1,"R"],[19.8,25.5,"R"],[26.2,31.9,"R"],[32.6,38,"P"],[38.8,41.6,"R"]],15],
      [[[2,12.8,"R"],[13.4,19.1,"R"],[19.7,25.6,"R"],[26.4,31.6,"P"],[32.4,38,"R"],[38.8,41.6,"R"]],15],[[[2,12.9,"N"],[13.4,19.3,"P"],[19.8,25.6,"R"],[26.4,31.8,"R"],[32.4,37.8,"R"],[38.7,41.5,"P"]],8],
      [[[2,12.8,"R"]],7],[[[1.2,3,"S"],[4.2,6.4,"S"]],2]];
    const cool=(F,u,k,wide=.74)=>{const v=sill(k)-.14-wide*.7;if(k<4)F.ac(u,v,{wide,drip:rand()<.3});else unit(F,u,v,{wide});};
    for(const [F,rows,from] of [[N,west,0],[H,north,1.6]]){
      const hs=[];rows.forEach(([list,n],k)=>{for(const [a,b,t] of list){run(F,a,b,k,t,hs);if(rand()<.4)F.ac(a+.5+rand()*(b-a-1),sill(k)+(rand()<.5?.95:.1),{type:"window",wide:.6,w:.04,bracket:false,drip:rand()<.4});}
        // 冷氣機三三兩兩掛在窗下，不是平均分開。
        const spots=list.flatMap(([a,b])=>Array.from({length:Math.max(1,Math.floor((b-a)/.92))},(_,i)=>a+.45+i*.92));for(let i=0;i<n&&spots.length;i++)cool(F,spots.splice(Math.floor(rand()*spots.length),1)[0],k,pick([.7,.74,.8]));
        const e0=F===N?0:R,e1=F===N?NL-R:HL;F.box(e0,e1,sill(k)-.13,sill(k),0,.11,line);F.box(e0,e1,sill(k)+1.7,sill(k)+1.75,0,.06,line);});
      if(F===N){N.wall(0,NL-R,foot,top+5.6,hs,o);N.box(0,NL-R,top-.1,top+.15,0,.2,line);}
      else{H.wall(R,13.15,foot,top,hs,o);H.wall(13.15,HL,foot,sill(10),hs,o);
        // The flats behind the open balconies of the two top storeys, and the light penthouse that stands back.
        H.box(13.15,13.35,sill(10),top,-1.4,0,o);for(let k=10;k<12;k++){const v=sill(k);H.wall(13.15,HL,v,v+h,[],{...o,w:-1.4,light:.7});H.box(13.15,HL,v-.13,v,-1.4,.1,line);H.box(13.15,HL,v,v+(k===10?.95:.8),-.14,.02,o);H.box(13.15,HL,v+h-.62,v+h-.13,-1.4,0,{...o,skip:"b"});
          for(let i=0;i<9;i++)pane(H,13.8+i*3.15,16.1+i*3.15,v+.75,v+2.2,{w:-1.25,panes:4,frame:"d6d5cd",glass:"39454a"});for(const u of [19.35,25.8,32.1,38.4])H.box(u-.1,u+.1,v,v+h,-1.4,0,o);}
        H.box(R-1,HL,top-.12,top,-1.6,.12,line);H.wall(-1,HL,top,49.5,Array.from({length:10},(_,i)=>pane(H,.5+i*4.1,2.7+i*4.1,top+1.35,top+2.35,{w:-1.5,panes:4,frame:"d9d8d2",glass:"5d6a6c"})),{colour:"ddd3c2",dirt:.35,w:-1.5});
        H.box(-1,HL,48.6,48.85,-1.6,-.9,{...o,dirt:.6});H.box(13.2,HL,top+.95,top+1,-.12,-.07,tiny("d9d6cc"));for(let u=13.3;u<HL;u+=.34)H.box(u,u+.025,top,top+.95,-.11,-.08,tiny("cfccc2"));
        H.awning(7.1,12.9,sill(11)+1.9,{reach:1.1,drop:.55,colour:"d8cdbb",stripe:"8f6a55",edge:.15});for(const [a,b,v,c] of [[13.6,19,top-.2,"2c5f8d"],[13.7,19.1,sill(11)-.25,"254a72"],[19.8,25.4,sill(11)-.25,"38584a"],[26.2,31.8,top-.2,"b85a2e"],[32.4,38,top-.2,"6d2331"]])H.awning(a,b,v,{reach:1.25,drop:.65,colour:c,edge:.18,scallop:false});
        for(const [u,v] of [[4,50.4],[6.5,50.4],[9,50.4],[16,50.4]]){rod(H,[[u,v-1.2,-2],[u,v+2.6,-2]],.05,"b9b8b2");H.box(u-.16,u+.16,v+.8,v+2.7,-1.95,-1.8,tiny("d5d3cb",{skip:""}));}}
    }
    // 圓角：五段平面合成，窗和棕色橫線都跟着彎。
    const bent="DR.R.GRRRNR.".split("");
    arc.forEach((F,i)=>{const hs=[];bent.forEach((t,k)=>{const v=sill(k);if(t!==".")hs.push(pane(F,0,F.L,v,v+1.55,{deep:.1,panes:t==="G"||k===0?2:1,top:t==="G"?.3:0,frame:FR[t==="D"?"R":t],glass:GL[t],bar:.05,curtain:t==="D"||t==="N"?null:pick([null,"b5b9a4","c4c2b4"])}));F.box(0,F.L,v-.13,v,0,.12,line);F.box(0,F.L,v+1.68,v+1.76,0,.08,line);});
      F.wall(0,F.L,foot,top+(i<3?5:.2),hs,o);F.box(0,F.L,top-.12,top+.05,0,.15,line);for(const k of [3,6]){F.slope(-.02,F.L+.1,sill(k)-.72,.02,sill(k)-.88,.55,metal("6f6157",{dirt:.8}));F.box(-.02,F.L+.1,sill(k)-.91,sill(k)-.88,0,.55,{colour:"4a3f38",kind:"metal",light:.6,skip:"bt"});}});
    for(const [F,a,b,k] of [[N,6.9,14.3,2],[N,14.6,NL-R,3],[N,6.9,NL-R,6],[N,0,6.7,7],[N,7,14.4,10],[N,0,6.7,12],[N,7,21.9,13],[H,R,12.9,3],[H,R,13,6],[H,26,38,4]])shed(F,a,b,sill(k)-.86);
    // The brown and cream downpipes between the flats.
    for(const [F,us,v1] of [[N,[.12,6.85,14.6],49],[H,[13.15,19.4,25.85,32.15,38.45],42]])for(const u of us){rod(F,[[u,v1,.12],[u,foot,.12]],.055,"cbbda6");if(u>1)rod(F,[[u+.22,v1-9,.1],[u+.22,foot+3,.1]],.035,"b5a68f");}
    for(let i=0;i<9;i++){const u=1+rand()*20;N.patch(u,u+1.6,12+i*3.9,14.2+i*3.9,"8a7a69");H.patch(2+i*4.3,3.4+i*4.3,10+rand()*26,13+rand()*28,"8f7f6e");}
    // Lettering in the windows of the second and third floors.
    const led=(F,a,b,k,draw,ground="16181a",glow=.5)=>F.sign(a,b,sill(k)+.12,sill(k)+1.45,{w:-.08,deep:.01,ground,glow,draw}),chung=(x,w,H)=>{for(const [i,t,c] of [[0,"中","#2fd05a"],[1,"華","#2fd05a"]])letter(x,w,H,[t,.3+.24*i,.36,.5,c,{}]);letter(x,w,H,["2/F",.86,.4,.3,"#ef3b3b",LATIN]);for(const p of [.2,.42,.64]){x.fillStyle="#e23a3a";x.fillRect(w*p,H*.74,w*.17,H*.1);}};
    led(N,20,21.9,0,chung);led(H,5.2,7.1,0,chung);led(arc[2],.06,.36,0,(x,w,H)=>letter(x,w,H,["2F",.5,.6,.35,"#ef3b3b",LATIN]));led(arc[3],.06,.76,0,(x,w,H)=>letter(x,w,H,["中",.5,.4,.5,"#2fd05a",{}]));led(arc[4],.06,.76,0,(x,w,H)=>letter(x,w,H,["華",.5,.4,.5,"#2fd05a",{}]));
    const cat=(x,w,H)=>{letter(x,w,H,["CAT",.5,.3,.42,"#f3f1ea",{latin:true,weight:900}]);letter(x,w,H,["CAFE",.5,.72,.42,"#f3f1ea",{latin:true,weight:900}]);},three=(x,w,H)=>{x.fillStyle="#dfe6ee";x.beginPath();x.arc(w*.5,H*.3,H*.24,0,7);x.fill();x.fillStyle="#3b5fa8";x.fillRect(w*.3,H*.34,w*.4,H*.16);letter(x,w,H,["3/F",.5,.8,.3,"#f3f1ea",LATIN]);};
    led(N,19.4,21.6,1,cat,"2c2a28",.2);led(N,17.4,18.6,1,three,"2c2a28",.15);led(H,4.8,6.9,1,cat,"3c4038",.2);led(H,8.6,9.9,1,three,"3c4a50",.15);
    led(H,20.1,21.9,0,null,"3f7f35",.05);led(H,23.4,25.3,0,(x,w,H)=>{letter(x,w,H,["Indian",.5,.3,.3,"#dfeeee",LATIN]);letter(x,w,H,["Supermarket",.5,.6,.24,"#dfeeee",LATIN]);},"14616a",.05);
    // 一樓一條 3 米高的廣告帶，由彌敦道轉到海防道：南端白底，其餘棗紅。
    const y0=6.1,y1=9,silver=metal("b9b7b2"),B=NL-R,arcL=arc[0].L,total=B-6.5+5*arcL+16.3-R,pearl=(x,w,h)=>{const g=x.createLinearGradient(0,0,w,0);for(const [p,c] of [[0,"#d9d8d8"],[.55,"#e6e4e2"],[.75,"#c9c9c8"],[1,"#b9bab8"]])g.addColorStop(p,c);x.fillStyle=g;x.fillRect(0,0,w,h);x.fillStyle="#a83a3f";x.beginPath();x.ellipse(w*.02,h*.16,w*.05,h*.24,0,0,7);x.fill();
      x.fillStyle="#b8323a";x.beginPath();x.moveTo(w*.62,h);x.quadraticCurveTo(w*.66,h*.4,w*.74,h*.44);x.quadraticCurveTo(w*.84,h*.46,w*.86,h);x.fill();x.fillStyle="#8e2027";for(const p of [.68,.73,.79])x.fillRect(w*p,h*.55,w*.006,h*.45);};
    const band=(x,w,h,at)=>{const m=h/(y1-y0);x.translate(-at*m,0);const g=x.createLinearGradient(0,0,total*m,0);for(const [p,c] of [[0,"#4b1c2c"],[.42,"#5a1f33"],[.48,"#6e2a40"],[.56,"#531c2e"],[.78,"#5c1f32"],[.781,"#8a2436"],[1,"#7a1f33"]])g.addColorStop(p,c);x.fillStyle=g;x.fillRect(0,0,total*m,h);
      const W=5.2*m,o=x.getTransform();x.translate(14.4*m,0);letter(x,W,h,["Beloved",.5,.42,.44,"#eee6e4",{latin:true,weight:200}]);letter(x,W,h,["囍愛嫁囍金飾系列",.68,.76,.12,"#e6d9d6",{weight:500}]);x.setTransform(o);
      const jewel=(u,v,r,n)=>{for(let i=0;i<n;i++){const a=i*2.4,q=r*Math.sqrt(i/n);x.strokeStyle=["#e0b24a","#c48f2c","#f0d27a"][i%3];x.lineWidth=m*.05;x.beginPath();x.ellipse((u+q*Math.cos(a)*1.3)*m,(v+q*Math.sin(a))*m,m*.13,m*.09,a,0,7);x.stroke();}};jewel(B-6.5+5*arcL+2.1,1.55,.75,60);jewel(B-6.5+5*arcL+4.8,1.3,.36,26);jewel(B-6.5+5*arcL+10,1.05,1.0,110);
      x.fillStyle="#e9ece8";const c=(B-6.5+5*arcL+13.1)*m;for(let i=0;i<6;i++){x.beginPath();x.ellipse(c+Math.cos(i*1.05)*m*.45,h*.42+Math.sin(i*1.05)*m*.5,m*.5,m*.17,i*1.05,0,7);x.fill();}};
    N.sign(6.5,18.6,y0,y1,{w:.08,deep:.12,ground:"dddbd9",glow:.12,draw:pearl,lines:[["六福珠寶",.29,.42,.24,"#5a3c40",{weight:600}],["LUKFOOK JEWELLERY",.29,.62,.09,"#5a3c40",{serif:true,weight:600}]]});
    // The dark red part is one picture cut to the pieces of the curve.
    N.sign(18.6,B,y0,y1,{w:.08,deep:.12,ground:"5a1f33",glow:.12,draw:(x,w,h)=>band(x,w,h,18.6-6.5)});arc.forEach((F,i)=>F.sign(-.02,F.L+.02,y0,y1,{w:.08,deep:.12,ground:"5a1f33",glow:.12,draw:(x,w,h)=>band(x,w,h,B-6.5+i*arcL)}));H.sign(R,16.3,y0,y1,{w:.08,deep:.12,ground:"5a1f33",glow:.12,draw:(x,w,h)=>band(x,w,h,B-6.5+5*arcL)});
    for(const [F,a,b] of [[N,6.4,B],...arc.map(F=>[F,-.05,F.L+.05]),[H,R,16.4]])for(const v of [y0-.14,y1])F.box(a,b,v,v+.12,0,.26,silver);
    N.plane(.1,6.4,6.15,9,-.3,{colour:"1b1a1a",kind:"grille"});N.wall(0,6.5,5.9,foot,[{u0:.1,u1:6.4,v0:6.15,v1:9,deep:.3}],o);H.box(16.3,16.4,y0-.1,y1+.1,0,.26,silver);
    // The white soffit on its brackets, spotlights over and under it.
    const pale={colour:"cfc9be",dirt:.35};N.box(0,NL,5.7,5.9,-1.55,.12,{...pale,skip:"br"});H.box(-.12,HL,5.7,5.9,-1.55,.12,{...pale,skip:"bl"});
    for(let u=1.5;u<22;u+=3.3)N.slope(u-.14,u+.14,5.2,-1.55,5.7,.05,pale);for(let u=1.6;u<HL;u+=3.3)H.slope(u-.14,u+.14,5.2,-1.55,5.7,.05,pale);
    const spots=(F,a,b)=>{for(let u=a;u<b;u+=1.35){F.box(u-.09,u+.09,5.85,6.13,.38,.56,tiny("1f1f20",{skip:""}));F.box(u-.02,u+.02,5.89,5.93,.1,.45,tiny("55534e"));F.box(u+.5,u+.68,5.46,5.64,-.25,-.02,tiny("232323",{skip:""}));}};spots(N,6.9,22);spots(H,2.6,16.2);
    // First floor west of the band, and the projecting boxes.
    {const hs=[H.window(19.9,25.3,7.15,8.55,{panes:3,deep:.12,frame:"8f9093",glass:"8fa3a6",curtain:"aebbbb"}),H.window(26.3,31.8,7.05,8.45,{panes:5,deep:.12,frame:"26282a",curtain:null}),H.window(32.6,41.4,7.05,8.45,{panes:8,deep:.12,frame:"26282a",curtain:null})];H.wall(16.4,HL,5.9,foot,hs,o);H.box(19.5,25.8,6.8,7.1,0,.1,{colour:"8b8a90"});for(const u of [17.1,18.1,20.3,21.2,22.3,27,27.9,28.8,29.7,33,33.9,34.8,39])H.ac(u,6.05,{wide:.84,drip:false});}
    H.blade(17,6.85,8.9,{reach:2,from:.3,deep:.3,ground:"5b464c",edge:"8f8788",glow:.15,lines:[["六福",.5,.42,.32,"#f3efec",{weight:600}],["LUKFOOK",.5,.7,.15,"#f3efec",{serif:true}]]});
    // 地面：六福珠寶包住整個轉角，灰褐石牆、金色花格；兩邊是小店。
    const G=front(276.96,16.6,300,16.44),K=front(300,16.44,300.25,56.87),stone={colour:"85716f",kind:"stone",dirt:.12},lattice=(F,a,b,n)=>F.sign(a,b,3.05,5.1,{w:.02,deep:.08,ground:"4a3324",glow:.35,draw:(x,w,h)=>{const q=w/n;for(let i=0;i<n;i++){x.fillStyle="#7d5a30";x.fillRect(i*q+q*.12,0,q*.76,h);x.fillStyle="#ecd49a";for(let r=0;r<13;r++)for(let c=0;c<3;c++){x.save();x.translate(i*q+q*(.26+.24*c),h*(r+.5)/13);x.rotate((r+c)%2?.7:-.7);x.fillRect(-q*.12,-h*.013,q*.24,h*.026);x.restore();}x.fillStyle="#d79a3d";x.fillRect(i*q,0,q*.08,h);}}}),
      logo=(F,a,b,v0,v1)=>F.sign(a,b,v0,v1,{deep:.05,ground:null,glow:.35,lines:[["六福珠寶",.5,.36,.62,"#f6f3f0",{weight:600}],["LUKFOOK JEWELLERY",.5,.82,.24,"#f6f3f0",{serif:true,weight:600}]]}),name=(F,a,b)=>F.sign(a,b,2.72,3,{w:.03,deep:.04,ground:null,glow:.35,lines:[["LUKFOOK",.5,.55,.8,"#f6f3f0",{serif:true,weight:700}]]});
    const gold=(F,a,b,v0=.95)=>{F.plane(a,b,v0,2.62,-.5,{colour:"e0b98a",kind:"room",light:1.25});F.box(a,b,v0-.02,v0+.02,-.5,0,{colour:"efe3cf",kind:"lamp",light:.6});for(let u=a+.3;u<b-.2;u+=.48){F.box(u-.09,u+.09,v0,v0+.12,-.36,-.2,{colour:"efe9de",small:true,skip:"b"});F.pipe([[u,v0+.1,-.28],[u,v0+.38,-.3]],[.09,.03],{colour:pick(["f0e8d8","d9b25a","e8dccb"]),sides:6});}F.plane(a,b,v0,2.62,-.04,{kind:"glass",colour:"20262a",dirt:-1});return {u0:a,u1:b,v0,v1:2.62,deep:.5};};
    const gs=[G.shop(.5,3.1,{top:2.75,type:"open",goods:1,room:"d8c79a"}),G.shop(3.6,6.2,{top:2.65,type:"open",goods:1,room:"d9b77c"}),G.shop(6.5,9.4,{top:2.65,type:"open",goods:.9,room:"e2c48c"}),gold(G,10.6,13.2),jewels(G,13.6,16.6,{top:2.7,door:1,frame:"4a3a34",room:"e3c08f"}),gold(G,17,19.2)];
    G.wall(0,9.8,0,5.7,gs.slice(0,3),{colour:"4e443d",dirt:.8});G.wall(9.8,G.L,0,5.7,gs.slice(3),{colour:"5d4946",kind:"stone",dirt:.15});lattice(G,10.2,19.3,10);logo(G,19.7,22.8,3.75,4.95);name(G,10.4,11.6);name(G,17.2,18.6);name(G,20.5,22);G.sign(13.3,16.7,2.72,3,{w:.03,deep:.04,ground:null,glow:.35,lines:[["六福珠寶 LUKFOOK JEWELLERY",.5,.55,.8,"#f6f3f0",{weight:600}]]});
    G.sign(3.6,9.5,3.6,5.3,{w:.9,deep:.3,ground:"5c4034",edge:"a08a78",glow:.15,lines:[["六福珠寶",.5,.42,.36,"#f0e8df",{weight:600}],["LUKFOOK JEWELLERY",.5,.72,.15,"#f0e8df",{serif:true}]]});G.sign(.5,3.1,2.9,3.4,{ground:"8a3fa0",glow:.2});
    for(const [a,b,c] of [[3.6,4.9,"e8c93a"],[5,6.2,"efe9da"],[6.5,7.9,"efe9da"],[8,9.4,"e8c93a"]])G.papers([[a,b,2.75,3.35,c,2]],.03);G.notices(3.15,3.55,.6,2.6,5,.02);G.notices(6.2,6.5,.6,2.6,5,.02);G.notices(9.42,9.78,.5,2.4,6,.02);
    const kh=[gold(K,2.3,6.2),jewels(K,7.9,10.6,{top:2.7,door:1,frame:"4a3a34",room:"e3c08f"}),gold(K,11.4,13.8)];K.wall(0,14.4,0,5.7,kh,stone);K.box(2.2,6.3,.05,.93,0,.04,{colour:"4a2f27",kind:"panel",dirt:.1});G.box(10.5,19.3,.05,.6,0,.03,{colour:"4a2f27",kind:"panel",dirt:.1});
    logo(K,1.7,6.5,3.55,5.05);name(K,3.2,4.9);name(K,11.8,13.4);K.sign(8,10.5,2.72,3,{w:.03,deep:.04,ground:null,glow:.35,lines:[["六福珠寶",.5,.55,.95,"#f6f3f0",{weight:600}]]});K.sign(.7,1.3,2,2.5,{deep:.03,ground:null,glow:.2,lines:[["六福",.5,.38,.6,"#f6f3f0",{weight:600}],["LUKFOOK",.5,.84,.25,"#f6f3f0",{serif:true}]]});lattice(K,7.75,14.2,8);
    const w2=[K.shop(14.7,19.2,{top:2.75,panes:3,frame:"6a4a2a",room:"d9b070",goods:.6,lit:1.1}),K.shop(19.8,25,{top:2.65,panes:4,frame:"2a1c18",room:"d99a62",goods:.8,lit:1}),K.shop(25.9,30.2,{top:2.6,panes:3,frame:"16201d",room:"d9d6c6",goods:.8,lit:1.1}),jewels(K,30.8,33.8,{top:2.6,frame:"8f8a80",room:"e3cfa6"}),K.shop(34.4,36.6,{top:2.6,panes:2,frame:"141416",room:"9fb8c6",goods:0,inside:1.4,lit:1}),K.gate(37.2,38.6,{top:2.75}),K.shop(39,40.2,{top:2.75,type:"shutter",colour:"77736b"})];
    K.wall(14.4,K.L,0,5.7,w2,{colour:"3b3431",kind:"stone",dirt:.3});K.sign(14.7,17.1,2.95,5.4,{deep:.1,ground:"9c241c",glow:.25,draw:(x,w,h)=>{x.fillStyle="#e7d9c2";x.fillRect(w*.1,h*.28,w*.8,h*.42);x.fillStyle="#2f2a26";for(const a of [.3,.62]){x.beginPath();x.arc(w*a,h*.52,h*.11,0,7);x.fill();}},lines:[["VIP STATION",.5,.14,.11,"#f0cf86",{serif:true}]]});K.sign(17.3,19.3,3,3.45,{deep:.08,ground:"221a16",glow:.3,lines:[["VIP STATION",.5,.5,.6,"#f2ead8",{serif:true}]]});
    K.blade(18.2,3.8,5.55,{reach:2.6,from:.9,deep:.25,ground:"6e552c",edge:"b9a98a",glow:.15,lines:[["名人坊",.2,.48,.3,"#f4efe2",{kai:true,fit:.3}],["VIP STATION",.68,.5,.18,"#f4efe2",{serif:true,fit:.54}]]});
    K.sign(19.8,25,2.85,5.4,{deep:.08,ground:"3b2a1e",glow:.45,lines:[["皇玥",.62,.5,.56,"#ff4a5c",{weight:500}]]});K.blade(20.4,3.75,5.5,{reach:1.7,from:.6,deep:.2,ground:"1f1613",glow:.5,draw:(x,w,h)=>{x.strokeStyle="#ff3b4d";x.lineWidth=5;x.beginPath();x.arc(w/2,h/2,h*.44,0,7);x.stroke();letter(x,w,h,["皇玥",.5,.52,.36,"#ff3b4d",{weight:500}]);}});
    K.sign(25.8,28.3,2.95,5.4,{deep:.1,ground:"17231f",glow:.15,lines:[["THE BODY SHOP",.5,.88,.1,"#e9ece8",LATIN]]});K.sign(28.35,30.3,2.95,5.4,{deep:.1,ground:"d7dbdc",glow:.35,draw:(x,w,h)=>{x.fillStyle="#b98a4a";x.fillRect(w*.12,h*.4,w*.3,h*.5);x.fillStyle="#9fb0b6";x.fillRect(w*.55,h*.2,w*.3,h*.7);}});K.sign(30.6,34,2.95,5.4,{deep:.1,ground:"b7aa94",glow:.25,lines:[["WILSON",.5,.6,.2,"#e0a63a",{latin:true,weight:900}]]});K.sign(34.2,36.8,2.95,5.4,{deep:.1,ground:"15171c"});G.foot();K.foot();
  }

  // ==== 華源大廈 Tsim Sha Tsui Mansion，83-97 號：2022 年 7 月和 12 月（其後搭過棚）。兩翼向前，中間和兩旁是深井。 ====
  {
    const S=240.59,F=front(S,15.22,276.96,15.06),L=F.L,D=3.2,h=2.885,sill=k=>10.3+k*h,foot=9.15,PINK="cc8d84",EDGE="d9a9a1",red={colour:"a8574b",dirt:.4},tone={p:"d6b8b6",m:"bd8f90",s:"c17a6e",r:"b9634f"};
    // 每翼分兩半，每層各自髹過油：p 淡粉紅、m 灰紫、s 肉紅、r 磚紅；大寫字母是窗：W 白框、G 舊鋁框、D 深色，字尾數字是分體機的數目。
    const wings=[[1.9,13.35,"pW0 pW3 pG0 pW0 pG1 mG2 mD3 pG4 pW1 pG2 pG1 mW0 sW0","rG2 sG0 sW1 rD1 sW0 mW2 mG3 pD2 mG2 mG2 mD1 mW2 mW3",[[0,6],[0,7],[0,9],[0,12],[1,6],[1,7],[1,5]]],
      [19.1,31.2,"sD1 mD1 mG1 mG2 sW1 sW0 mW2 mW0 mD5 sW2 mG2 mW3 mW1 mW2","pG0 pG1 pG0 pD0 pG1 pW2 pW2 pW1 pW2 pD1 mD1 mW3 sW2 sW1",[[0,4],[0,7],[0,9],[1,9],[0,11],[1,11],[1,12]]]];
    const cutout=(P,holes,u0,u1,v0,v1,o,w)=>P.wall(u0,u1,v0,v1,holes,{...o,w});
    wings.forEach(([a,b,left,right,sheds],n)=>{const m=(a+b)/2,tops=n?47.35:47.2;
      [left,right].forEach((list,i)=>{const u0=i?m:a,u1=i?b:m;list.split(" ").forEach((c,k)=>{const v=sill(k),last=n&&k===13,w=last?-.25:0,o={colour:tone[c[0]],dirt:.28},t=c[1],hs=[],mid=(u0+u1)/2;
        const lo=k?v-1.05:foot,hi=last?49.75:Math.min(v+h-1.05,tops);
        for(const [x,y] of [[u0+.32,mid-.08],[mid+.08,u1-.32]])if(!(last&&!i&&x<mid))hs.push(opening(F,x,y,v,v+1.55,{w,deep:.1,panes:4,top:.3,frame:t==="W"?"dcdbd5":t==="G"?"a5a198":"3b3a38",glass:t==="W"?"4c5a60":t==="G"?"565b56":"26292b",curtain:t==="D"?null:pick(["c5c6c1","aebfc2","c9bfae","b9b4a8",null])}));
        F.wall(u0,u1,lo,hi,hs,{...o,w});F.box(u0,u1,v-.12,v,w,w+.1,{colour:"d59c93",dirt:.5,skip:"b"});if(k<12)F.box(u0,u1,v+1.6,v+1.7,0,.08,{colour:"c98d84",dirt:.4});
        for(let q=0;q<+c[2];q++){const u=u0+.8+(u1-u0-1.4)*(q+rand()*.6)/Math.max(1,+c[2]);k<4?F.ac(u,v-.8,{wide:.8,drip:rand()<.4}):unit(F,u,v-.75,{wide:.76});}
        if(rand()<.6)F.ac(u0+.7+rand()*(u1-u0-1.4),v+(rand()<.6?1.02:.1),{type:"window",wide:.6,w:.05,bracket:false,drip:rand()<.4});if(k<4&&rand()<.5)rod(F,[[u0+.4,v-.25,.05],[u1-.8,v-.31,.05]],.022,"e3bdb6");});});
      F.box(a,b,tops-.12,tops+.1,-.3,.12,red);
      for(const u of [a+.09,b-.09]){F.box(u-.1,u+.1,foot,tops,0,.1,{colour:EDGE,dirt:.4});rod(F,[[u,tops,.17],[u,foot,.17]],.06,"cf968c");}
      for(const [i,k] of sheds){const u0=i?m:a+.1,u1=i?b-.1:m,v=sill(k)-.62;F.slope(u0,u1,v,.62,v+.2,.02,metal("5b4a44",{dirt:.8}));soffit(F,u0,u1,v-.02,0,.62,{colour:"3e302c",kind:"metal"});}
      // The two flanks that look into the wells: small windows at the inner end, each with its rusted eave.
      const south=front(S+a,15.22+D,S+a,15.22),north=front(S+b,15.22,S+b,15.22+D),flank=tops+(n?2.4:0);
      for(const [W,x,far] of [[south,.5,n],[north,D-1.35,1]]){const hs=[];for(let k=0;k<(n?14:12);k++){if(!far&&k%3===1)continue;const v=sill(k)+.25,q=pane(W,x,x+.85,v,v+.95,{deep:.1,panes:2,frame:k%3?"6b5a52":"b9b4a8",glass:"2a2c2c"});hs.push(q);if(rand()<.6){W.slope(x-.35,x+1.2,v+1.15,.5,v+1.35,.02,metal("5b4842",{dirt:.8}));}if(rand()<.35)W.ac(x+.45,v-.75,{wide:.75,drip:rand()<.5});}W.wall(0,D,foot,flank,hs,{colour:PINK,dirt:.3});W.box(0,D,sill(5)-.1,sill(5),0,.05,{colour:"b9756b"});}
    });
    // The wells: brick-red back walls with a window to each floor, pipes in the corner, sheds at the foot.
    for(const [a,b,one] of [[0,1.9,0],[13.35,19.1,1],[31.2,L,1]]){const hs=[];for(let k=0;k<13;k++){const v=sill(k);if(one)hs.push(pane(F,b-(b-a)*.62,b-.5,v+.2,v+1.6,{w:-D,deep:.1,panes:3,top:.3,frame:"b9b2a6",glass:"3a3d3c",curtain:pick([null,"b9b4a8"])}));if(one&&k%2)unit(F,a+(b-a)*.62,v-.55,{w:-D,wide:.72});if(one&&k%4===2)F.slope(a+(b-a)*.35,b-.2,v+1.8,-D+.8,v+2.02,-D+.02,metal("54443d",{dirt:.8}));}
      F.wall(a,b,foot,49.6,hs,{colour:"b0624f",dirt:.4,w:-D});for(const x of [a+.25,a+.5])F.pipe([[x,49.6,-D+.15],[x,foot,-D+.15]],.07,{colour:"a85a50",sides:5});}
    F.box(0,L,foot-.1,foot,-D,0,{colour:"8d6a60",dirt:.8,skip:"b"});F.awning(14,18.6,sill(0)-.35,{w:-1.6,reach:1.5,drop:.5,colour:"d79a4a",stripe:"e6d6b8",edge:.18});
    F.box(.05,1.85,foot,foot+.35,-.12,0,{colour:"d0978d"});for(let u=.12;u<1.85;u+=.13)F.box(u,u+.018,foot+.35,foot+1.2,-.07,-.05,tiny("dcdad2"));F.box(.05,1.85,foot+1.2,foot+1.24,-.09,-.03,tiny("dcdad2"));F.plane(31.4,36.2,foot+.1,foot+1.35,-.15,{colour:"232222",kind:"grille"});
    // 天台：南翼的屋後退一級，兩翼都有磚紅色的薄頂板；53 米的部分再退後（推斷）。
    for(const [a,b,v0,v1,w,n] of [[7.1,13.35,47.2,49.75,-1.2,2],[19.1,31.2,47.35,49.75,-3,0]])F.wall(a,b,v0,v1,Array.from({length:n},(_,i)=>pane(F,a+.6+i*2.9,a+3.1+i*2.9,v0+.75,v0+2,{w,panes:3,frame:"d2d0c8",glass:"3c4a4c"})),{colour:"c98d82",dirt:.4,w});
    F.box(6.4,14.4,49.75,49.95,-3.4,-.6,red);F.box(18.8,31.7,49.75,50,-3.4,.35,red);F.box(2,7,48.75,48.9,-3.2,-.5,metal("6f5a50"));for(let u=2.1;u<7.1;u+=1.2)F.box(u,u+.06,47.2,48.75,-.6,-.54,tiny("8d8a82"));F.box(2,7.1,48.1,48.14,-.6,-.55,tiny("8d8a82"));
    F.wall(0,L,49.6,54.1,[],{colour:"c3a097",dirt:.5,w:-6});{const n=front(276.96,21.06,277.21,57.04);n.wall(0,n.L,49,54.1,[],{colour:"c3a097",dirt:.5});}
    // 基座：紅邊、白色斜樑簷底，下面是商務印書館墨綠色的摺面招牌。
    const back=-1.4,teal={colour:"1d5552",dirt:.12,kind:"panel"},cream={colour:"d9d6cc",dirt:.35};
    F.box(0,L,8.72,9.15,-.2,.42,{colour:"b9655a",dirt:.45});F.box(0,L,8.5,8.72,-.2,.34,{colour:"8d4238",dirt:.5});F.box(0,L,8.4,8.5,back,.3,{...cream,light:.9});
    for(let u=1.3;u<L;u+=2.95)F.slope(u-.16,u+.16,7.85,back,8.4,.2,cream);
    const lit=[[1.1,2.5],[3.35,5.1],[6.1,7.8]];F.box(0,8.4,6.3,6.95,back,-.72,teal);{let at=0;for(const [a,b] of [...lit,[8.4,8.4]]){F.slope(at,a,6.95,-.72,8.1,back+.12,teal);at=b;}}
    for(const [a,b] of lit){F.plane(a,b,6.95,7.95,back+.02,{kind:"room",colour:"e9d9b0",light:1.25});F.box(a,b,7.93,8,back,back+.1,metal("17191a"));for(const u of [a,(a*2+b)/3,b])F.box(u-.04,u+.04,6.95,7.95,back,back+.1,metal("17191a"));}
    F.box(8.4,L,5.95,7.75,back,-.72,teal);F.wall(0,L,7.7,8.4,[],{...cream,w:back+.01});
    const cp=(a,b,v0,v1)=>F.sign(a,b,v0,v1,{w:-.7,deep:.05,ground:null,glow:.5,lines:[["商務印書館",.5,.5,.9,"#f4f6f3",{kai:true,weight:700}]]});F.sign(.12,2.95,6.42,6.8,{w:-.7,deep:.03,ground:null,glow:.45,lines:[["THE COMMERCIAL PRESS",.5,.5,.72,"#f4f6f3",{serif:true,weight:700}]]});cp(11.2,15.7,6.3,7.25);cp(22.2,26.9,6.3,7.25);
    for(const u of [17.6,19.7,28.3,30.4,32.5])F.box(u,u+1.5,6.35,6.42,-.72,-.6,{colour:"f2f4ee",kind:"lamp",light:1.2});
    // 地面由南至北：藥房、足浴、貼滿招租紙的空舖、大廈入口、鐘錶行。
    const G=front(S,16.62,276.96,16.46),wall={colour:"b98880",dirt:.7},hs=[];
    hs.push(G.shop(.1,1.3,{top:2.3,type:"open",goods:1.1,room:"c9d2b6",lit:1.15}),G.shop(1.6,3,{top:2.05,panes:2,frame:"2a211c",room:"5a2f28",goods:0,lit:.8}),G.shop(3.2,5.5,{top:3,type:"shutter",colour:"8b8478"}));
    // The entrance of the building: an arcade behind bronze posts, dark green marble on its right.
    G.plane(5.8,8,.02,2.5,-4,{kind:"room",colour:"8d8674",light:.9});{const m=front(S+8,16.62,S+8,20.6),q=front(S+5.8,20.6,S+5.8,16.62);q.plane(0,3.98,0,2.5,0,{colour:"a08a72",kind:"stone",light:.8});const e=front(S+8,20.6,S+8,16.62);e.plane(0,3.98,0,2.5,0,{colour:"1f2b27",kind:"stone"});e.sign(.4,3.6,1.75,2.2,{deep:.05,ground:null,glow:.5,lines:[["蘇麗鐘錶有限公司",.5,.5,.8,"#f0dc3a",{kai:true,weight:700}]]});e.sign(1.2,2.9,.6,1.6,{deep:.05,ground:"15171c",glow:.2});}
    G.box(5.8,8,2.48,2.5,-4,0,{colour:"d8d4c8",kind:"lamp",light:.75});G.box(5.8,8,0,.02,-4,0,{colour:"bdb7a8",kind:"stone"});for(let i=0;i<4;i++)G.box(5.8,8,i*.15,.15+i*.15,-4,-2.6-i*.3,{colour:"2b2c2a",kind:"stone",dirt:.2});hs.push({u0:5.8,u1:8,v0:0,v1:2.5});for(const u of [5.72,8.02])G.box(u-.09,u+.09,0,2.55,-.1,.08,metal("8a6440"));
    hs.push(jewels(G,8.4,10.4,{top:2.6,frame:"0f1011",room:"4a3a36",wood:"161616",lit:.9}),jewels(G,10.6,12.4,{top:2.6,frame:"0f1011",room:"4a3a36",wood:"161616",door:1,lit:.9}),jewels(G,12.8,15.6,{top:3.3}),jewels(G,15.8,17.8,{top:3.3,door:1}),jewels(G,18,20.5,{top:3.3}),jewels(G,21.3,23.4),jewels(G,23.6,25.4,{door:1}),jewels(G,25.6,27.8),G.shop(28.3,31.6,{top:2.7,panes:2,frame:"101112",room:"b9a88c",goods:.4,lit:.9}),G.shop(32,33.6,{top:2.7,type:"shutter",colour:"6f6b64"}),G.shop(34,36.2,{top:2.6,type:"open",goods:1,room:"d3b98a"}));
    G.wall(0,8.1,0,6.1,hs,wall);G.wall(8.1,L,0,6.1,hs,{colour:"1a1a1b",dirt:.15,kind:"panel"});
    for(const [a,b,v0,v1] of [[1.4,3.1,3.35,5.1],[6.1,7.8,3.5,5.3]]){G.box(a,b,v0,v1,0,.14,metal("5a5652"));G.plane(a+.05,b-.05,v0+.05,v1-.05,.15,{colour:"67625c",kind:"shutter"});}G.box(3.3,5.2,4,5.6,0,.1,metal("1c1c1d"));for(const [u,v] of [[.4,5],[.4,4.05],[.4,3.3],[2.2,5.25]])G.ac(u,v,{wide:.9});for(const u of [1.35,3.2,5.6]){rod(G,[[u,6.1,.08],[u,3,.08]],.04,"4b4642");}
    G.sign(-.02,1.4,2.35,3.05,{w:.3,deep:.12,ground:"8fc0bd",edge:"6f8f8c",lines:[["龍城大藥坊",.5,.4,.4,"#b9584c",{weight:600}]]});G.sign(0,1.35,2.08,2.3,{w:.3,deep:.05,ground:"b5d043",lines:[["開倉清貨買一送一",.5,.52,.72,"#27402a",{weight:700}]]});
    G.sign(1.55,3.1,2.1,3.2,{w:.5,deep:.3,ground:"f3e3a8",edge:"8a7a58",glow:.35,draw:(x,w,q)=>{x.fillStyle="#c23a2c";x.beginPath();x.moveTo(w*.5,q*.78);x.arc(w*.5,q*.78,w*.27,Math.PI*1.12,Math.PI*1.88);x.closePath();x.fill();letter(x,w,q,["足底",.1,.34,.17,"#b8352a",{kai:true,up:true}]);letter(x,w,q,["按摩",.1,.7,.17,"#b8352a",{kai:true,up:true}]);letter(x,w,q,["大班",.9,.34,.17,"#2c211c",{kai:true,up:true}]);letter(x,w,q,["公館",.9,.7,.17,"#2c211c",{kai:true,up:true}]);}});
    for(const [a,b,v0,v1,c,n] of [[3.2,4,2.9,3.7,"ecc53a",2],[3.2,4.1,2.1,2.85,"e8d23c",2],[4.2,5.1,2.5,3.5,"e9e6df",3],[4.2,5.3,1.6,2.4,"e4e0d6",3],[3.3,4.1,1,1.9,"ddd8cb",3]])G.papers([[a,b,v0,v1,c,n]],.06);G.notices(5.2,5.65,.5,2.6,7,.03);
    G.sign(5.7,8.05,2.62,3.5,{w:.35,deep:.35,ground:"f1ead9",edge:"8a6440",glow:.4,lines:[["華  源  大  廈",.5,.27,.36,"#8f7a5c",{weight:600}],["Tsim Sha Tsui Mansion",.5,.58,.22,"#8f7a5c",LATIN],["彌敦道83-97號 No.83-97 Nathan Road",.5,.82,.15,"#8f7a5c",{weight:500}]]});
    G.box(8.4,10.7,2.95,5.75,0,.7,{colour:"0f1012",kind:"panel",dirt:.08});G.sign(8.5,10.6,3,5.7,{w:.7,deep:.04,ground:"0f1012",glow:.3,lines:[["TUDOR",.5,.62,.17,"#f2f2ef",{serif:true,weight:700}]]});G.sign(10.8,12.6,2.75,5.7,{w:.05,deep:.1,ground:"1b1416",glow:.4,draw:(x,w,q)=>{x.fillStyle="#b3222e";for(let i=0;i<9;i++)x.fillRect(w*(i+.3)/9,0,w*.045,q);},lines:[["TUDOR",.5,.72,.16,"#f2f2ef",{serif:true,weight:700}]]});
    F.sign(10.8,18.5,5.5,5.95,{w:-.62,deep:.4,ground:"2a6a50",edge:"1c4a38",glow:.12,lines:[["ZURICH WATCH CO LTD 蘇麗",.5,.5,.62,"#e8e2c4",{serif:true,weight:600,fit:.86}]]});for(let u=11.1;u<18.4;u+=.75)F.box(u-.13,u+.13,5.38,5.5,-1,-.7,{colour:"f6f4e8",kind:"lamp",light:1.3,small:true});
    G.sign(13.2,20.4,3.95,4.75,{w:.08,deep:.1,ground:"26221a",glow:.35,draw:(x,w,q)=>{x.strokeStyle="#d8b65c";x.lineWidth=q*.05;for(let r=0;r<3;r++)for(let i=0;i<16;i++)x.strokeRect(w*(i+(r%2)*.5)/16,q*(.08+r*.29),w/16,q*.27);}});G.sign(21.2,27.8,3.3,5.4,{w:.05,deep:.1,ground:"12160f",glow:.3,lines:[["ROLEX",.5,.62,.3,"#2f9a5c",{serif:true,weight:700}]]});
    G.box(20.6,21.2,0,5.9,0,.12,{colour:"3a3329",kind:"stone"});G.foot();
  }

  // ==== 喜利大廈 Harilela Mansion，81 號：2022 年 7 月。下面五層是棕色框和兩層摺板，上面是奶白色的住宅。 ====
  {
    const S=225.66,F=front(S,15.34,240.59,15.22),L=F.L,D=1.6,BR={colour:"8d5a4b",dirt:.5},dark={colour:"6a4034",dirt:.4},CREAM={colour:"d3ccb2",dirt:.35},P=[3.5,7.15,10.75],Q=[1.6,5.3,8.95,12.6];
    // 上部：奶白牆、橫窗、窗口冷氣；窗的左右位置只有四至七米一段看得清，其餘照樣推斷。
    const hs=[];for(let k=0;k<12;k++){const v=18.2+k*2.9;for(const [a,b] of [[.7,3.3],[4.2,7.2],[8,11],[11.9,14.3]]){hs.push(pane(F,a,b,v,v+1.45,{w:-.25,deep:.1,panes:b-a>2.7?6:4,top:.3,frame:pick(["dddcd4","cfccc0","8b8a84"]),glass:"47534f",curtain:pick(["c9cbc6","bcc4c0",null])}));
      if(rand()<.65)F.ac(a+.6+rand()*(b-a-1.2),v+.95,{type:"window",wide:.62,w:-.2,bracket:false,drip:rand()<.4});if(rand()<.6)unit(F,a+.5+rand()*(b-a-1),v-.8,{w:-.25,wide:.8});}F.box(0,L,v-.16,v-.04,-.25,-.1,{colour:"b9ae93",dirt:.6});F.box(0,L,v+1.5,v+1.58,-.25,-.15,{colour:"c9b99f",dirt:.5});}
    F.wall(0,L,17.1,55.2,hs,{...CREAM,w:-.25});for(const u of [3.75,7.6,11.45])rod(F,[[u,54,-.18],[u,17.2,-.18]],.05,"c4b79a");
    // The brown frame, its white sloping soffit and the wall that stands back inside it.
    for(const [a,b] of [[0,.16],[L-.16,L+.02]])F.box(a,b,0,9.7,-D,.02,{colour:"37322f",kind:"metal",dirt:.5,skip:""});F.box(0,.85,9.7,16.6,-D,0,{...BR,skip:""});F.box(L-.85,L,9.7,16.6,-D,0,{...BR,skip:""});F.box(-.02,L+.02,16.6,17.15,-.3,.12,{colour:"b08a78",dirt:.6});F.slope(.85,L-.85,15.5,-D,16.6,-.02,{colour:"d8d3c8",dirt:.3,light:.9});
    const inner=[],top={frame:"3a2a22",curtain:null,deep:.12,w:-D};for(const [a,b] of [[.95,3.2],[3.8,6.85],[7.45,10.45],[11.05,13.95]]){inner.push(F.window(a,b,13.4,15.1,{...top,panes:4,top:.3,glass:"a57c3c"}),F.window(a+.2,b-.2,11,12.3,{...top,panes:3,glass:"1f2523"}),F.window(a,b,7.55,9.35,{...top,panes:4,top:.28,frame:"b9b2a8",glass:"3b3b39"}));}
    F.wall(0,L,4.6,16.6,inner,{colour:"4c3730",dirt:.5,w:-D});
    const beam=(a,b,w,r=.13,c="7d4c40")=>F.pipe([[a[0],a[1],w],[b[0],b[1],w]],r,{colour:c,sides:4,dirt:.6});
    // 上層摺框在裏面：每條雙柱托住一個菱形。
    for(const [i,u] of P.entries()){for(const x of [u-.2,u+.2])F.box(x-.05,x+.05,11.9,16.15,-.75,-.55,BR);for(const [y,r] of [[13.45,.12],[11.95,.12]]){beam([Q[i],12.65],[u,y],-.62,r);beam([u,y],[Q[i+1],12.65],-.62,r);}}
    for(const u of Q)for(const x of [u-.2,u+.2])F.box(x-.05,x+.05,10.9,12.65,-.75,-.55,BR);beam([.8,12.95],[Q[0],12.65],-.62);beam([Q[3],12.65],[L-.8,12.95],-.62);
    // 下層摺板伸到面：上板的頂已褪成灰白，下板從街上望上去是一排尖拱。
    const N=front(S,15.34,S,15.34+D),Z=front(S,15.34+D,S,15.34),plate=(a,b,up,down)=>{const [lo,hi]=a[1]<b[1]?[a,b]:[b,a],rise=hi[0]>lo[0]?1:-1,n=10;for(let i=0;i<n;i++){const x=t=>lo[0]+(hi[0]-lo[0])*t,y=t=>lo[1]+(hi[1]-lo[1])*t,p=i/n,q=(i+1)/n;
      (rise>0?N:Z).slope(.02,D,y(p),x(p)*rise,y(q),x(q)*rise,down);(rise>0?Z:N).slope(.02,D,y(p)+.12,-x(p)*rise,y(q)+.12,-x(q)*rise,up);}};
    const pale={colour:"b9aea3",dirt:.8},hi=[[.85,11.35],...Q.flatMap((u,i)=>[[u,10.9],...(P[i]?[[P[i],11.7]]:[])]),[L-.85,11.35]],lo=[[.85,10.25],...Q.flatMap((u,i)=>[[u,10.75],...(P[i]?[[P[i],9.95]]:[])]),[L-.85,10.25]];
    for(const [line,up,c] of [[hi,pale,0],[lo,dark,1]])for(let i=0;i<line.length-1;i++){const mid=!c&&i>2&&i<7;plate(line[i],line[i+1],up,{...dark,light:.85});beam(line[i],line[i+1],.08,.23,mid?"c4b8ac":"80503f");}
    for(const [i,u] of P.entries())F.box(u-.32,u+.32,9.85,11.75,-.3,.18,i?{colour:"b7a397",dirt:.9,skip:""}:{...BR,skip:""});F.box(6.95,7.35,11.75,12.1,-.2,.1,{colour:"e6e4de"});
    [["會",3.5],["華",7.15],["振",10.75]].forEach(([c,u])=>F.sign(u-.42,u+.42,12.1,12.9,{w:-.4,deep:.05,ground:null,lines:[[c,.5,.5,.95,"#c8963a",{kai:true,weight:700}]]}));
    for(const [u,v] of [[1.25,12.2],[1.25,13.4],[13.7,11.6]])F.ac(u,v,{w:-.95,wide:.8});for(const u of [8.1,9.6,13.2]){for(const v of [7.5,8.2])F.ac(u,v,{w:-1.2,wide:.86,bracket:false,drip:false});}for(const u of [.95,3.3,3.9,6.9,10.5])rod(F,[[u,9.9,-.3],[u,7.6,-.1]],.03,"8b8883");
    // 紅色大廣告，頂上一排射燈；原廣告有人像，這裏只留紅簾和金圈。
    F.sign(.5,14.5,4.75,7.5,{w:.12,deep:.14,ground:"b81f27",edge:"8d8a84",glow:.25,draw:(x,w,q)=>{const g=x.createLinearGradient(0,0,w,0);for(let i=0;i<=24;i++)g.addColorStop(i/24,i%2?"#a5161f":"#cf2a30");x.fillStyle=g;x.fillRect(0,0,w,q);x.strokeStyle="#e0b24a";x.lineWidth=q*.02;for(const [a,b,r] of [[.03,.28,.2],[.1,.78,.26],[.33,.36,.22],[.36,.95,.2]]){x.beginPath();x.arc(w*a,q*b,q*r,0,7);x.stroke();}x.strokeStyle="rgba(120,10,20,.5)";for(let i=0;i<7;i++)for(let j=0;j<6;j++)x.strokeRect(w*(.72+i*.02),q*(.1+j*.13),w*.02,q*.13);},lines:[["EMPEROR",.53,.4,.2,"#f6f1ea",{serif:true,weight:600}],["英皇珠寶",.55,.6,.14,"#f6f1ea",{weight:500}],["since 1942",.575,.76,.08,"#f6f1ea",{serif:true}]]});
    F.box(.4,14.6,4.62,4.74,-.2,.5,metal("8d8a84"));for(const u of [1.2,5.2,9.2,13.4])F.box(u-.03,u+.03,4.6,7.6,-D,.02,metal("6a6762"));for(let u=1.2;u<14.4;u+=1.45){rod(F,[[u,7.5,.05],[u,7.68,.55]],.015,"8d8a84");F.box(u-.18,u+.18,7.62,7.72,.45,.68,tiny("6f6d68",{skip:""}));}
    // 地面：英皇鐘錶珠寶、HOM、大廈入口、健身室。
    const G=front(S,16.24,240.59,16.12),hall=(a,b,o)=>G.shop(a,b,{goods:.01,sells:"room",...o}),holes=[hall(.5,6.1,{top:2.6,panes:3,frame:"b8935c",room:"ecb560",floor:"cf9650",inside:5.2,sill:.06,lit:1.3}),G.shop(6.8,10.5,{top:2.5,panes:4,frame:"171514",room:"5b4433",floor:"3a2e26",goods:.5,sells:"wear",inside:3.6,sill:.06,lit:.8}),hall(12.3,14.1,{top:2.35,panes:2,frame:"14305f",room:"1f3f7c",floor:"3c4452",inside:3.8,lit:1})];
    // 英皇：全高玻璃，裏面一列燈槽、橙色背牆、白色飾櫃和櫃枱；HOM：黑框內是球形吊燈和衣架；健身室是深藍門道（2022-07-06）。
    {const f=(a,b,c,d,e,g,colour,o={})=>G.box(a,b,c,d,e,g,{colour,kind:"paint",dirt:.08,small:true,skip:"",...o}),lamp=(...a)=>f(...a,{kind:"lamp",light:1.2});
      for(const w of [-1.1,-2.3,-3.5,-4.7])lamp(.9,5.7,2.53,2.56,w-.12,w,"fff3d4");f(3.6,6.05,.05,2.5,-5.36,-5.3,"d98a35");f(1.7,3.5,.05,2.5,-5.36,-5.28,"efe5d0");f(2.1,3.1,1.2,1.85,-5.27,-5.22,"2a2622");
      for(const w of [-1.5,-2.7,-3.9]){f(.55,.95,.9,2.3,w-.9,w,"f4e6c4",{kind:"lamp",light:.85});f(.55,1,.05,.9,w-.95,w+.05,"a8743f");}
      for(const [u,w] of [[1.7,-1.1],[3.4,-1.6],[1.9,-3.1],[3.7,-3.5]]){f(u,u+1.25,.05,.82,w-.6,w,"b98650");f(u+.03,u+1.22,.82,.98,w-.57,w-.03,"f8ecd0",{kind:"lamp",light:.75});for(const x of [.2,.75])f(u+x,u+x+.36,.4,.86,w+.15,w+.5,"c9a06a");}
      for(const u of [5.55,6.05])f(u-.03,u,.06,2.55,-5.2,-.3,"e6bf80");
      for(const [u,v,w,q] of [[8.05,1.95,-1.1,.26],[8.6,2.15,-1.6,.18],[9.35,2.05,-1.3,.2]]){for(const k of [1,-1])G.pipe([[u,v,w],[u,v+k*q,w]],[q,q*.3],{colour:"ffdf98",sides:9,kind:"lamp",cap:true});G.pipe([[u,v,w],[u,2.5,w]],.012,{colour:"1c1a18",sides:4});}
      for(const [a,b,w] of [[7,7.6,-.75],[9.7,10.35,-.7],[8,9.3,-2.4]]){f(a,b,1.6,1.63,w-.02,w+.02,"b08a4c");for(let u=a+.04;u<b-.08;u+=.13)f(u,u+.08,.85,1.58,w-.18,w+.18,pick(["2b2a2c","e4ded2","6b7480","8c3b34","3c4a58"]),{kind:"cloth"});}
      f(12.4,13,.05,1.3,-2.6,-1.4,"23262c");f(13.3,13.9,.05,1.3,-3.2,-2,"23262c");lamp(12.4,14,2.28,2.3,-2.2,-2.1,"dfe9ff");}
    G.plane(10.95,12,.02,2.35,-4,{kind:"room",colour:"cfc9b8",light:1.05});{const e=front(S+12,20.2,S+12,16.24),w=front(S+10.95,16.24,S+10.95,20.2);e.plane(0,3.96,0,2.35,0,{colour:"cfc6b2",kind:"stone"});w.plane(0,3.96,0,2.35,0,{colour:"cfc6b2",kind:"stone"});e.box(1.4,2.2,1,1.8,0,.05,metal("6f6a62"));}G.box(10.95,12,0,.02,-4,0,{colour:"c9c3b4",kind:"stone"});G.box(10.95,12,2.33,2.36,-4,0,{colour:"b9b5ac"});holes.push({u0:10.95,u1:12,v0:0,v1:2.35});
    G.wall(0,6.5,0,4.65,holes,{colour:"17181a",kind:"panel",dirt:.12});G.wall(6.5,L,0,4.65,holes,{colour:"2a2725",kind:"panel",dirt:.3});for(const [a,b] of [[0,.45],[6.12,6.62]])G.box(a,b,0,2.6,0,.1,{colour:"77726c",kind:"stone",dirt:.35});
    G.sign(1,6.3,2.72,3.25,{w:.1,deep:.06,ground:null,glow:.55,lines:[["EMPEROR",.2,.35,.55,"#f6f6f2",{serif:true,weight:700,fit:.36}],["WATCH AND JEWELLERY",.2,.8,.24,"#f6f6f2",{serif:true,fit:.36}],["英皇鐘錶珠寶",.71,.5,.85,"#f6f6f2",{weight:600,fit:.56}]]});
    G.sign(6.6,11,3.15,4.6,{w:.35,deep:.3,ground:"3b3531",edge:"1d1b1a",glow:.15,draw:(x,w,q)=>{for(let i=0;i<40;i++){x.fillStyle=["#4d443d","#2d2926","#5d5349"][i%3];x.fillRect((i*37%100)/100*w,(i*53%100)/100*q,w*.09,q*.12);}},lines:[["HOM",.34,.42,.26,"#f1efea",{latin:true,weight:300}]]});G.sign(7.5,9.8,2.56,3,{w:.06,deep:.06,ground:null,glow:.4,lines:[["HOM",.5,.5,.95,"#c69a5c",{latin:true,weight:300}]]});
    G.sign(11.1,14,3.1,4.65,{w:.4,deep:.3,ground:"1f8fd6",edge:"dfe6ea",glow:.45,draw:(x,w,q)=>{x.strokeStyle="#7fc6f0";x.lineWidth=q*.03;x.beginPath();x.arc(w/2,q/2,q*.47,0,7);x.stroke();},lines:[["FIT24",.5,.45,.5,"#ffffff",{latin:true,weight:900}],["· FITNESS ·",.5,.84,.13,"#ffffff",{latin:true,weight:700}]]});
    G.sign(10.85,12.1,2.4,3.05,{w:.3,deep:.28,ground:"efdc92",edge:"6d625c",glow:.4,lines:[["喜利大廈",.5,.34,.4,"#2b2118",{kai:true,weight:700}],["HARILELA MANSION",.5,.66,.17,"#2b2118",LATIN],["81",.5,.86,.17,"#2b2118",LATIN]]});
    G.sign(12.3,14.1,2.4,2.95,{w:.05,deep:.1,ground:"173a86",glow:.3});G.sign(14.12,14.75,.4,2.3,{w:.05,deep:.04,ground:"1f3f98",glow:.15,lines:[["OPEN",.5,.18,.13,"#eef0f4",{latin:true,weight:800}],["24",.5,.48,.2,"#f2cf3a",{latin:true,weight:800}],["HRS",.5,.78,.14,"#eef0f4",{latin:true,weight:800}]]});G.foot();
  }

  // ==== 彩星中心 Prestige Tower，23-25 號：2022 年 7 月，店面參考 2023 年 1 至 2 月。白色摺板、鋸齒窗、青檸綠兩邊。 ====
  {
    const S=63.55,E=17.73,pt=(u,w)=>[S+u*.9975+w*.0705,E+u*.0705-w*.9975],F=front(S,E,82.38,19.06),L=F.L,top=43.9,low=15.9,kink=9.135,A=front(...pt(1.6,.35),...pt(kink,.85)),B=front(...pt(kink,.85),...pt(17.2,.35));
    const mid=k=>19.4+3.11*k,HI=.675,LO=.42,white={colour:"d9dade",dirt:.14,kind:"panel"},frameGrey="8e9296",period=2.53;
    // A right-angled triangle lying in the wall: the side of a slope without width.
    const side=(X,a,b)=>{const [s,d]=a,t=Math.hypot(b[0]-s,b[1]-d);return front(s,d,s+(d-b[1])/t,d+(b[0]-s)/t);},TA=side(A,pt(1.6,.35),pt(kink,.85)),TB=side(B,pt(kink,.85),pt(17.2,.35)),tri=(T,u,v,x,y,w,o)=>T.slope(-w,-w,v,u,y,x,o);
    const lime=v=>{const t=Math.min(1,Math.max(0,(v-low)/(top-low))),c=[[0x96,0xc0],[0xaa,0xcc],[0x56,0x94]].map(([p,q])=>Math.round(p+(q-p)*t).toString(16).padStart(2,"0"));return c.join("");};
    for(const [X,T,lens,hexes,from,to] of [[A,TA,[0,3.74],[1.2,3.74,6.27],3.74,A.L],[B,TB,[3.795,B.L],[1.265,3.795,6.325],0,3.795]]){
      const glassy=c=>c>from-.01&&c<to+.01;
      for(let k=0;k<=8;k++){const v0=k?mid(k-1)+HI:low,v1=k===8?top:mid(k)-HI;X.plane(from,to,v0,v1,0,white);
        for(const h of hexes)for(let j=0;j<3;j++){const x=h-1.05+j*.84;for(let q=0;q<3;q++){const e=x+(q%2?.22:0),y=v0+(v1-v0)*(q+.5)/3+(j-1)*.09;if(e>from+.1&&e<to-.1)X.box(e-.07,e+.07,y-.07,y+.07,0,.06,{colour:"5c5e62",small:true,skip:"blr",kind:"metal"});}}
        for(const h of hexes)if(h>from-.01&&h<to+.01)X.box(h-.012,h+.012,v0,v1,0,.01,{colour:"8b8d92",small:true,skip:"bt"});}
      for(let k=0;k<8;k++){const m=mid(k);X.plane(lens[0],lens[1],k?mid(k-1)+1.555:low,m+1.555>top?top:k===7?top:m+1.555,0,{colour:lime(m),dirt:.16});
        // The window ribbon: glass behind, grey tiles between two windows, the white panels cut to a zigzag over and under it.
        X.plane(from,to,m-HI,m+HI,-.16,{kind:"glass",colour:k%2?"48545c":"3d4850",uv:[[0,0],[to-from,0],[to-from,1.35],[0,1.35]]});if(rand()<.7)X.plane(from+.4+rand()*2,to-rand()*1.5,m-HI,m+HI,-.15,{kind:"curtain",colour:"aeb4b6",small:true});
        for(const h of hexes)if(glassy(h))for(const e of [-1,1]){const x=h+e*period/2;if(x<from-.01&&h<=from+.01&&e<0||x>to+.01&&h>=to-.01&&e>0)continue;const a=Math.max(from,Math.min(to,x));
          for(const z of [-1,1]){tri(T,a,m+z*LO,h,m+z*HI,.001,white);X.pipe([[a,m+z*LO,.02],[h,m+z*HI,.02]],.028,{colour:frameGrey,sides:3});}
          X.box(Math.min(a,a-e*.2),Math.max(a,a-e*.2),m-LO-.06,m+LO+.06,-.15,-.02,{colour:"b3b2b0",kind:"tile",dirt:.4,skip:"bt"});if(e>0)X.box(h-.025,h+.025,m-HI,m+HI,-.14,-.08,tiny("9a9da0"));}
        // The same six-sided shapes, only embossed, on the green.
        for(const h of hexes){const s=h<from-.01||h>to+.01,edge=Math.abs(h-(X===A?from:to))<.01;if(!s&&!edge)continue;const e=X===A?-1:1,p=s?[[h-1.05,m-LO],[h-1.05,m+LO],[h,m+HI],[h+1.05,m+LO],[h+1.05,m-LO],[h,m-HI],[h-1.05,m-LO]]:[[h,m+HI],[h+e*1.05,m+LO],[h+e*1.05,m-LO],[h,m-HI]];X.pipe(p.map(([a,b])=>[a,b,.03]),.04,{colour:"66802e",sides:3,dirt:.4});}}
      X.box(0,X.L,top-.02,top+.14,-.7,.06,metal("b9b8b4"));X.box(0,X.L,low-.12,low,-.7,.04,metal("8f918f"));soffit(X,0,X.L,low-.13,-1.6,0,{colour:"4c4945",kind:"lamp",light:.5});
    }
    const ink=(X,a,b,v0,v1,draw,lines)=>X.sign(a,b,v0,v1,{w:.015,deep:.005,ground:null,draw,lines});
    A.sign(0,1.2,top-1.5,top-.1,{w:.01,deep:.005,ground:"c3cc3c"});B.sign(3.85,5.4,top-1.5,top-.1,{w:.01,deep:.005,ground:"c3cc3c"});A.sign(0,1.3,low,low+1.7,{w:.01,deep:.005,ground:"d3cf2c"});B.sign(3.85,5.7,low,low+2,{w:.01,deep:.005,ground:"d3cf2c"});
    ink(A,.15,3.6,mid(6)+.55,mid(6)+2.5,null,[["彩星中心",.52,.27,.42,"#54785c",{weight:500}],["名店匯",.4,.74,.42,"#54785c",{weight:500}]]);ink(B,3.95,7.9,mid(6)+.5,mid(6)+2.6,null,[["Prestige",.5,.27,.42,"#54785c",LATIN],["Tower",.45,.7,.42,"#54785c",LATIN]]);
    const badge=(x,w,h)=>{x.fillStyle="#c9cf35";x.beginPath();for(let i=0;i<60;i++){const r=h*(i%2?.49:.44),a=i*Math.PI/30;x.lineTo(w/2+r*Math.cos(a),h/2+r*Math.sin(a));}x.fill();letter(x,w,h,["23-25",.5,.33,.12,"#5d7a30",LATIN]);letter(x,w,h,["NATHAN ROAD",.5,.5,.12,"#5d7a30",LATIN]);};ink(A,.7,3.5,mid(5)-1.7,mid(5)+.9,badge);ink(B,4.4,7.2,mid(5)-1.7,mid(5)+.9,badge);
    const down=(x,w,h,t)=>{x.save();x.translate(w,0);x.rotate(Math.PI/2);for(const [s,y,q,c] of t)letter(x,h,w,[s,.5,y,q,c,LATIN]);x.restore();};
    ink(A,1.3,2.35,mid(1)-.6,mid(3)+.7,null,[["時尚精品",.5,.5,.125,"#e4ecd2",{up:true,weight:700}]]);ink(A,2.55,3.6,mid(1)-.9,mid(3)+.1,null,[["名牌時裝",.5,.5,.125,"#c9cf35",{up:true,weight:700}]]);
    ink(B,4.2,7.7,mid(1)-1.2,mid(3)+1.4,(x,w,h)=>down(x,w,h,[["Premium &",.2,.24,"#c9cf35"],["LUXURY",.56,.24,"#e4ecd2"],["BRAND",.86,.16,"#c9cf35"]]));
    // The stepped fins on both sides and the back of the screen, which rises above the roof.
    for(const [a,b,w,v] of [[0,.6,0,44.3],[.6,1.1,-.25,44],[1.1,1.65,-.55,43.6],[17.2,17.75,-.55,43.6],[17.75,18.25,-.25,44],[18.25,L,0,44.3]]){F.box(a,b,low-10.7,v,-1.3,w,{colour:"b9afa8",dirt:.5,skip:"b"});if(Math.abs(w+.25)<.01)for(let k=0;k<8;k++)F.box(a+.1,b-.1,mid(k)-.6,mid(k)+.6,w,w+.02,{colour:"33383b",small:true,kind:"metal"});}
    F.box(1.6,17.3,40,top,-1.2,-.7,{colour:"9a9a98",dirt:.5});for(const u of [15.8,16.2,16.6])rod(F,[[u,top,-.6],[u,top+1.2,-.6]],.04,"6b6b68");
    // 平台三層玻璃，平面向中間凹入；裏面的貼畫照顏色重畫，不寫電話和人名。
    const C=front(...pt(.9,0),...pt(9.4,-1.2)),G=front(...pt(9.4,-1.2),...pt(18,0)),y=[5.35,9,12.75,low-.1];
    for(const [X,n,left] of [[C,3,1],[G,3,0]]){const l=X.L;for(let k=0;k<3;k++){X.plane(0,l,y[k],y[k+1],-1.1,{kind:"room",colour:["8fa39f","6f7d7c","4e4a42"][k],light:[1,.85,.8][k]});X.box(0,l,y[k+1]-.35,y[k+1],-1.1,-.12,{colour:"a5aaa6",kind:"metal",dirt:.2});X.box(0,l,y[k]-.02,y[k]+.03,-1.1,-.1,{colour:"8d8a80",kind:"stone"});}
      const pic=(a,b,v0,v1,c,o={})=>X.sign(a,b,v0,v1,{w:-.3,deep:.02,ground:c,glow:.12,...o});
      if(left){pic(.05,2.7,9.4,12.3,"a9d3c6",{draw:(x,w,h)=>{x.fillStyle="#3f9a80";x.fillRect(w*.15,h*.12,w*.28,h*.3);x.fillStyle="#32628e";x.fillRect(w*.18,h*.5,w*.2,h*.38);x.fillStyle="#c9a23a";x.fillRect(w*.62,h*.62,w*.24,h*.2);x.fillStyle="#7a4a68";x.fillRect(w*.62,h*.2,w*.2,h*.16);}});
        pic(.1,2.6,5.6,8.6,"b9c9bf",{draw:(x,w,h)=>{x.strokeStyle="#454b48";x.lineWidth=h*.03;x.beginPath();x.arc(w*.5,h*.3,h*.2,0,7);x.stroke();}});pic(2.9,l,8,8.6,"2f3434",{lines:[["歐洲名牌專門店",.4,.5,.6,"#cfd4cf",{weight:400}]]});pic(3,5.6,5.6,7.9,"c3d0c5",{draw:(x,w,h)=>{x.fillStyle="#23665a";for(let i=0;i<14;i++){x.beginPath();x.ellipse(w*(.2+.6*((i*37)%100)/100),h*(.2+.6*((i*61)%100)/100),w*.1,h*.09,i,0,7);x.fill();}}});
        X.sign(.7,4.4,14.3,15.1,{w:-.2,deep:.02,ground:null,glow:.5,lines:[["PARIS SPRING",.5,.34,.62,"#f4f6f4",{serif:true,weight:700}],["巴黎 春天",.62,.84,.26,"#f4f6f4",{}]]});X.sign(.3,1.2,13.3,13.9,{w:-.2,deep:.02,ground:null,glow:.5,lines:[["3/F",.5,.5,.9,"#f4f6f4",{serif:true,weight:700}]]});}
      else{pic(5.9,l-.1,9.4,12.3,"a9d3c6",{draw:(x,w,h)=>{x.fillStyle="#7d8b88";x.fillRect(w*.08,h*.18,w*.5,h*.42);x.fillStyle="#8a3f78";x.fillRect(w*.7,h*.12,w*.18,h*.2);x.fillStyle="#b8862f";x.fillRect(w*.12,h*.72,w*.2,h*.12);}});pic(5.9,l-.2,5.6,8.5,"8f9d9a",{lines:[["SALE",.5,.42,.2,"#c8292f",{latin:true,weight:900}]]});pic(1,3.2,5.6,8.5,"b9b6ae",{draw:(x,w,h)=>{x.fillStyle="#c23540";x.fillRect(0,h*.2,w*.35,h*.8);x.fillStyle="#2c3036";x.fillRect(w*.5,h*.25,w*.25,h*.75);}});
        X.sign(.3,l-.1,13.2,15.3,{w:-.7,deep:.02,ground:"2a2f36",glow:.15,draw:(x,w,h)=>{const c=["#c8303a","#d9b92f","#2f6fb0","#e6e6e2"];for(let i=0;i<9;i++){const a=w*i/9;x.fillStyle=c[i%4];x.beginPath();x.moveTo(a,0);x.lineTo(a+w/9,h/2);x.lineTo(a,h);x.fill();x.fillStyle=c[(i+2)%4];x.beginPath();x.moveTo(a+w/9,0);x.lineTo(a+w/18,h*.25);x.lineTo(a+w/9,h/2);x.fill();}}});}
      const x0=left?2.8:0,x1=left?l:5.8,span=x1-x0;pic(x0,x1,11.75,12.4,"2b2e33",{lines:[[left?"歐洲名牌專門店．":"零售及批發優惠發售",.5,.5,.66,"#d8dad8",{}]]});
      pic(x0,x1,9.4,11.75,"2a86c4",{draw:(x,w,h)=>{x.fillStyle="#e3b93a";x.beginPath();if(left){x.moveTo(0,0);x.lineTo(w*.42,0);x.quadraticCurveTo(w*.16,h*.1,w*.13,h*.45);x.quadraticCurveTo(w*.1,h*.7,0,h*.75);}else{x.moveTo(w,h);x.lineTo(w*.55,h);x.quadraticCurveTo(w*.85,h*.9,w*.86,h*.5);x.quadraticCurveTo(w*.9,h*.3,w,h*.25);}x.fill();},lines:left?[["全層或半層單位",.55,.28,.17,"#f4f8fa",{weight:500}],["由約4000至",.62,.62,.3,"#f4f8fa",{weight:800}]]:[["8000尺",.2,.62,.3,"#f4f8fa",{weight:800}],["適合各行各業",.6,.6,.17,"#f0d24a",{weight:600}]]});
      X.plane(0,l,y[0],y[3],0,{kind:"glass",colour:"3f5a58",dirt:-1,uv:[[0,0],[l,0],[l,10],[0,10]]});for(let i=0;i<=n;i++){const u=l*i/n;X.box(u-.03,u+.03,y[0],y[3],-.3,-.02,tiny("6d7674",{skip:"bt"}));for(let k=0;k<9&&i<n;k++)X.box(u-.09,u+.09,y[0]+1.2*k+.4,y[0]+1.2*k+.44,-.02,.05,tiny("b9bcb8"));}for(let v=y[0]+1.2;v<y[3];v+=1.2)X.box(0,l,v-.012,v+.012,-.02,.015,{colour:"4d5a58",small:true,skip:"b"});
      // Ground floor of the watch shop: bronze fascia in steps, gilt show windows.
      X.box(-.05,l+.05,4.75,5.35,-1,.55,metal("5f544d",{dirt:.15}));X.box(-.05,l+.05,4.5,4.75,-1,.3,metal("4d433d",{dirt:.15}));X.box(-.05,l+.05,3.45,4.5,-.4,.05,metal("56392c",{dirt:.12}));for(let u=.6;u<l;u+=1.4)X.box(u-.1,u+.1,4.47,4.5,.08,.24,{colour:"fff1cf",kind:"lamp",small:true,skip:"",light:1.3});
      X.sign(left?2.1:1.1,left?6.6:5.2,3.68,4.22,{w:.06,deep:.05,ground:null,glow:.55,lines:[["太子珠寶鐘錶公司",.5,.5,.85,"#f3ead6",{weight:600}]]});
      const hs=left?[jewels(X,.4,2.9),jewels(X,3.1,5.3,{door:1}),jewels(X,5.5,l-.1)]:[jewels(X,.1,2.7),jewels(X,2.9,4.9,{door:1}),jewels(X,5.1,7.1)];X.wall(0,l,0,3.45,hs,{colour:"5a3d30",kind:"panel",dirt:.12});
      if(left)X.sign(3.1,5.3,3,3.35,{deep:.04,ground:null,glow:.4,lines:[["VACHERON CONSTANTIN",.5,.5,.5,"#f0e8d8",{latin:true,weight:700}]]});else{X.sign(2.9,4.9,3,3.35,{deep:.04,ground:null,glow:.4,lines:[["OMEGA",.5,.5,.7,"#e9dcc6",{serif:true,weight:700}]]});X.box(7.2,l,0,4.5,-.2,.12,{colour:"4a3a33",kind:"panel"});X.sign(7.3,l-.1,.7,3.7,{w:.13,deep:.03,ground:"1a1c22",glow:.25,draw:(x,w,h)=>{x.strokeStyle="#b9bcc2";x.lineWidth=w*.08;x.beginPath();x.arc(w/2,h*.5,w*.24,0,7);x.stroke();x.fillStyle="#6d7078";x.fillRect(w*.36,h*.2,w*.28,h*.2);x.fillRect(w*.36,h*.6,w*.28,h*.2);}});}
      X.foot();}
    C.sign(5.6,C.L-.05,5.4,6.1,{w:.5,deep:.05,ground:null,glow:.6,lines:[["PRINCE",.5,.5,.95,"#f7ecd2",{serif:true,weight:600}]]});G.sign(.05,1.5,5.4,6.05,{w:.5,deep:.05,ground:null,glow:.6,lines:[["太子",.5,.5,.95,"#f7ecd2",{kai:true,weight:600}]]});
    F.box(0,.95,0,5.3,-1.4,.05,{colour:"5a3d30",kind:"panel",dirt:.12});F.sign(.1,.85,1.1,3.6,{w:.06,deep:.03,ground:null,glow:.2,lines:[["彩星中心",.5,.45,.125,"#b98f78",{up:true,weight:600}]]});F.box(17.95,L,0,5.3,-1.4,.02,{colour:"9a8f87",kind:"stone",dirt:.4});
    // The south wall, seen over the hotel's podium: grey panels and a dark hoarding; under it the lit lattice at the entrance of 彩星中心.
    const Y=front(60.46,60.24,63.49,17.73),yl=Y.L;Y.wall(0,yl,0,41.7,[],{colour:"808183",dirt:.85,kind:"plaster"});for(let i=0;i<34;i++){const u=rand()*(yl-1.2),v=41.6-rand()*rand()*22;Y.patch(u,u+.25+.8*rand(),Math.max(8.3,v-6-14*rand()),v,pick(["5e6062","6a6b6c","55585a","94959a"]),{w:.012});}Y.box(yl-13,yl-1.2,9.6,21,0,.35,{colour:"a8925a",kind:"metal",dirt:.3});Y.sign(yl-12.8,yl-1.4,9.8,20.8,{w:.36,deep:.02,ground:"15161a",draw:(x,w,h)=>{x.fillStyle="#b9992f";x.fillRect(w*.72,0,w*.28,h);x.strokeStyle="#c9ccd0";x.lineWidth=h*.02;x.beginPath();x.arc(w*.4,h*.55,h*.26,0,7);x.stroke();}});for(let i=0;i<5;i++)rod(Y,[[yl-12+i*2.5,21,.2],[yl-12+i*2.5,21.4,1.2]],.04,"4a4a4a");
    const Q=front(59.45,18.85,63.5,18.9);Q.wall(0,Q.L,0,8.6,[],{colour:"77706a",kind:"stone",dirt:.5});Q.box(0,Q.L,3.9,4.15,-.1,.5,{colour:"4a3a33",kind:"metal"});Q.sign(.55,3.75,.05,3.85,{w:.1,deep:.12,ground:"d5d6ee",edge:"4b4642",glow:.5,draw:(x,w,h)=>{for(let r=0;r<34;r++)for(let c=0;c<26;c++){x.fillStyle=(r+c)%2?"#aab0dc":"#f3f3fb";x.fillRect(w*c/26,h*r/34,w/28,h/36);}x.strokeStyle="#4b4642";x.lineWidth=w*.025;x.strokeRect(w*.14,h*.13,w*.72,h*.62);x.beginPath();x.moveTo(w*.3,h*.13);x.lineTo(w*.3,h*.75);x.moveTo(w*.7,h*.13);x.lineTo(w*.7,h*.75);x.stroke();},lines:[["彩星中心",.5,.42,.1,"#2f2a36",{up:true,weight:800}],["Prestige Tower",.5,.83,.055,"#4b4656",LATIN]]});Q.foot();
  }

  // ==== 九龍酒店 The Kowloon Hotel，19-21 號，彌敦道一面：塔樓和平台照 2021 年 5 月、2022 年 10 月，轉角時裝店是 2023 年 2 月。 ====
  {
    const F=front(34.87,17.58,59.3,17.22),L=F.L,H=3.2,base=8.2,roof=56.6,stone={colour:"8d7765",kind:"stone",dirt:.6},light={colour:"b3aca0",dirt:.35};
    // The tower's own walls stay behind these: only walls that start at the ground can be left out.
    const seams=(X,du,dv)=>{for(let u=du;u<X.L-.05;u+=du)X.plane(u-.007,u+.007,base,roof,.009,tiny("5f5046"));for(let v=base+dv;v<roof;v+=dv)X.plane(0,X.L,v-.008,v+.008,.009,tiny("5f5046"));};
    // The two long sides are folded mirror glass all the way (2021-05, 2022-07, 2022-10); on the north a brown stone core stands out of it (2022-07-06).
    // Outline from the official building footprint, like the walls behind; how far the glass runs beyond d 47 on the north is 推斷.
    const south=[[33.43,19.98],[34.93,21.38],[33.43,22.89],[34.93,24.29],[33.42,25.69],[34.92,27.19],[33.52,28.59],[35.01,30],[33.51,31.5],[35.01,32.9],[33.51,34.41],[35.01,35.81],[33.61,37.31],[35.11,38.71],[33.6,40.11],[35.1,41.62],[33.59,43.02],[35.09,44.42],[33.59,45.93],[35.19,47.32],[33.69,48.83],[35.19,50.23],[33.68,51.64],[35.18,53.14],[33.68,54.54],[35.27,55.94],[33.77,57.44],[35.27,58.84],[33.77,60.35],[35.27,61.75],[33.76,63.16],[35.36,64.65],[33.86,66.06],[35.36,67.46],[33.85,68.96],[35.35,70.37],[33.85,71.87],[35.45,73.27],[33.95,74.77],[35.45,76.17],[33.94,77.58],[35.44,79.08],[33.93,80.48],[35.53,81.88],[34.03,83.38],[35.53,84.79],[34.03,86.29],[35.53,87.69],[34.03,89.2],[35.62,90.59],[34.12,92],[35.62,93.5],[34.11,94.91],[35.61,96.31],[34.11,97.81]],
      north=[[50.15,19.75],[48.65,21.25],[50.15,22.65],[48.75,24.15],[50.25,25.55],[48.75,27.06],[50.25,28.46],[48.74,29.86],[50.24,31.37],[48.83,32.76],[50.33,34.17],[49.58,34.92],[49.53,35.62]];
    const fold=(p,q,tones)=>{const X=front(...p,...q,{out:.05}),l=X.L;for(let k=0;k<16;k++){const a=base+k*3.025;X.plane(0,l,a+.75,a+3.025,0,{kind:"glass",colour:pick(tones),dirt:0,mark:.3,uv:[[0,0],[l,0],[l,2.3],[0,2.3]]});X.plane(0,l,a,a+.75,0,{kind:"glass",colour:"3a4652",dirt:0,mark:.3,uv:[[0,0],[l,0],[l,.7],[0,.7]]});for(const v of [a+.75,a+1.9])X.plane(0,l,v-.025,v+.025,.012,tiny("2c333a"));}if(l>1.2)X.plane(l/2-.02,l/2+.02,base,roof,.012,tiny("2c333a"));X.box(0,l,roof-.02,roof+.5,-.3,.03,{colour:"59626b",kind:"metal",dirt:.3});};
    for(let i=south.length-1;i;i--)fold(south[i],south[i-1],["5b6a78","526170","64748a","586672"]);for(let i=0;i+1<north.length;i++)fold(north[i],north[i+1],["6f7e8b","7c8a96","647580","5a6876"]);
    for(const p of [[49.53,35.62,54.44,35.59],[54.44,35.59,54.52,47.11]]){const X=front(...p,{out:.05});X.wall(0,X.L,base,roof,[],{colour:"6a554b",kind:"stone",dirt:.6});seams(X,1.2,1.51);for(let i=0;i<10;i++){const u=Math.floor(rand()*(X.L-1.2)/1.2)*1.2,v=base+Math.floor(rand()*30)*1.51;X.plane(u,u+1.2,v,v+1.51,.006,{colour:pick(["715c51","614d43","75604f"]),kind:"stone",dirt:.5});}}
    // Two blank granite piers with a glass slit between them, folded mirror glass at both corners.
    for(const p of [[35.68,17.62,40.28,17.51],[43.29,17.51,47.8,17.5]]){const X=front(...p,{out:.25});X.wall(0,X.L,base,roof+1.1,[],stone);for(let i=0;i<26;i++){const u=Math.floor(rand()*(X.L-.6)/.6)*.6,v=base+Math.floor(rand()*46);X.plane(u,u+.6,v,v+1,.006,{colour:pick(["957f6c","84705f","9a8571","8a7462"]),kind:"stone",dirt:.5});}seams(X,.6,1.01);
      for(let i=0;i<9;i++){const u=rand()*(X.L-.5),v=roof+.9-rand()*rand()*30;X.patch(u,u+.12+.4*rand(),Math.max(base,v-4-9*rand()),v,pick(["5a4c42","4f443c","6a594c"]),{w:.012});}}
    for(const p of [[33.43,19.98,35.68,17.62],[40.28,17.51,41.79,19.01],[41.79,19.01,43.29,17.51],[47.8,17.5,50.15,19.75]]){const X=front(...p,{out:.25}),l=X.L;for(let k=0;k<16;k++){const a=base+k*3.025,b=a+3.025;X.plane(0,l,a+.75,b,0,{kind:"glass",colour:pick(["5f7ea0","4f6d8e","7390ac"]),uv:[[0,0],[l,0],[l,2.3],[0,2.3]]});X.plane(0,l,a,a+.75,-.01,{kind:"glass",colour:"2d3a48",uv:[[0,0],[l,0],[l,.7],[0,.7]]});for(const v of [a,a+.75])X.box(0,l,v-.04,v+.04,-.02,.05,tiny("4b525a",{skip:"blr"}));}X.box(0,.07,base,roof+1.1,-.05,.05,metal("56606a"));X.wall(0,l,roof+.2,roof+1.1,[],{colour:"56606a",kind:"metal",w:.02});}
    // 平台：五格燈箱、纏線紋石帶、灰白框，北段是灰綠色百葉。
    const U=13.2,panels=[["Elegance","#6f5c1c","#c9b02f"],["Modern","#3a2f18","#c7a82a"],["Stylish","#4a4226","#cfc79a"],["千両","#4c1733",""],["KPM","#bcd6e2","#6fa3bd"]];
    F.wall(0,U,3.9,base+.05,[],{...light,w:0});F.box(-.05,U,base-.15,base+.12,-.4,.12,light);F.box(-.05,U,5.42,5.6,0,.1,light);F.box(-.05,U,3.86,4.25,-1.6,.12,light);
    panels.forEach(([t,c,d],i)=>{const a=.2+i*2.6;F.sign(a,a+2.4,5.68,base-.2,{w:.02,deep:.04,ground:c.slice(1),glow:.15,draw:(x,w,h)=>{if(i<3){for(const [p,q,r] of [[.25,.3,.34],[.75,.2,.28],[.6,.85,.36]]){const g=x.createRadialGradient(w*p,h*q,0,w*p,h*q,h*r);g.addColorStop(0,d);g.addColorStop(1,c+"00");x.fillStyle=g;x.fillRect(0,0,w,h);}}if(i===4){x.fillStyle=d;x.fillRect(w*.08,h*.55,w*.45,h*.36);x.fillStyle="#eef4f6";x.fillRect(w*.6,h*.55,w*.32,h*.36);}},lines:i<3?[[t,.55,[.65,.8,.35][i],.2,"#f3efe0",{serif:true,weight:400}]]:i===3?[["千両",.5,.45,.36,"#f1ebe6",{kai:true,weight:700}],["sen-ryo",.5,.82,.09,"#f1ebe6",LATIN]]:[["KPM",.62,.26,.26,"#2a4a58",{latin:true,weight:700}]]});});
    F.sign(0,U,4.28,5.4,{w:.02,deep:.03,ground:"857464",draw:(x,w,h)=>{x.strokeStyle="#4e3c30";x.lineWidth=h*.03;for(let i=0;i<46;i++){const a=w*i/46,b=a+w*(.05+.05*((i*37)%10)/10)*(i%2?1:-1);x.beginPath();x.moveTo(a,0);x.quadraticCurveTo((a+b)/2+w*.02,h*.5,b,h);x.stroke();}for(let i=0;i<5;i++){x.beginPath();x.moveTo(0,h*(.1+i*.2));for(let q=1;q<24;q++)x.lineTo(w*q/23,h*(.1+i*.2+.16*Math.sin(q*2.1+i)));x.stroke();}}});
    F.plane(U,L,4.2,base,-.12,{colour:"6b716a",kind:"grille"});for(let u=U;u<=L;u+=1.6)F.box(u-.04,u+.04,4.2,base,-.12,.02,tiny("8f958c",{skip:"bt"}));for(const v of [4.2,5.5,6.85,base-.08])F.box(U,L,v,v+.09,-.12,.04,tiny("9aa097"));
    // Entrance of the arcade: escalators up and down behind one grey column.
    const G=front(34.87,19.28,59.3,18.92),hs=[G.shop(.3,2.4,{top:3.1,type:"shutter",colour:"8d8f8e"})];F.box(4,4.35,0,3.86,-.5,-.15,{colour:"a7a39a",dirt:.4});F.box(.02,.4,0,3.86,-1.6,-.05,{colour:"8a8378",kind:"stone"});soffit(F,0,L,3.84,-1.75,0,{colour:"b9b1a0",light:.85});
    G.plane(2.7,9,.02,3.2,-5,{kind:"room",colour:"4a443c",light:.8});G.box(2.7,9,0,.03,-5,0,{colour:"6a655d",kind:"stone"});G.box(2.7,9,3.17,3.2,-5,0,{colour:"d6d0c2",kind:"lamp",light:.6});G.box(2.62,2.7,0,3.2,-5,0,metal("8d8a84",{skip:""}));G.box(9,9.08,0,3.2,-5,0,{colour:"d9d2b8",skip:""});hs.push({u0:2.7,u1:9,v0:0,v1:3.2});
    for(const u of [5.5,6.9]){for(let i=0;i<12;i++)G.box(u,u+.9,i*.26,.26+i*.26,-1.75-i*.27,-1.45-i*.27,{colour:"3c3e41",kind:"metal",small:true,skip:"b"});for(const x of [u-.08,u+.98]){G.pipe([[x,.45,-.6],[x,.5,-1.4],[x,3.1,-4.1]],.17,{colour:"5fa9b2",sides:4});G.pipe([[x,.2,-.5],[x,.8,-.45],[x,.85,-1.4],[x,3.2,-3.85]],.045,{colour:"1b1b1b",sides:5});}}for(const u of [3.1,4.6])G.box(u,u+.07,.05,.95,-3,-.6,{colour:"5d6a68",kind:"panel",skip:"b"});G.sign(7.95,8.9,1.1,2.2,{w:-.7,deep:.08,ground:"4aa3cf",glow:.35});
    G.wall(0,L,0,3.86,(()=>{const X=[[10.4,14.2],[17.9,20.6],[20.8,24.1]];for(const [a,b] of X)hs.push(G.shop(a,b,{top:3.05,panes:Math.round((b-a)/1.4),frame:"1b1b1d",room:"d9b98a",goods:0,inside:1.45,lit:1.25,sill:.25}));hs.push(G.shop(14.4,16.2,{top:3.05,type:"open",goods:0,inside:3,room:"d9c09a",lit:1.2}));return hs;})(),{colour:"6d5647",kind:"stone",dirt:.3});
    G.sign(2.6,9.1,3.22,3.72,{w:.1,deep:.12,ground:"cfc8ba",edge:"8d8a84",glow:.12,lines:[["THE KOWLOON HOTEL",.24,.5,.5,"#23242a",{latin:true,weight:600}],["購物商場",.58,.5,.5,"#23242a",{weight:600}],["KPM",.71,.5,.5,"#b5772a",{latin:true,weight:800}],["九龍半島醫學中心",.88,.5,.4,"#5b3a22",{weight:600}]]});
    // The clothes shop: black canopy, rails of clothes, light tubes, four lit niches beside the door.
    F.box(10,L+.02,3.2,4.2,-1.7,.55,{colour:"15161a",kind:"panel",dirt:.08,skip:""});F.box(10,L+.02,4.18,4.23,-1.7,.6,metal("5a5c60"));F.sign(13.6,14.7,3.3,4.1,{w:.56,deep:.04,ground:null,glow:.7,lines:[["ST",.5,.5,.95,"#f6ecd0",{latin:true,weight:400}]]});
    for(const [a,b] of [[10.6,14],[18.1,20.4],[21,23.9]]){G.box(a,b,1.95,1.99,-1.2,-1.16,tiny("2a2a2a"));for(let u=a+.1;u<b-.2;u+=.24)G.box(u,u+.15,1,1.92,-1.32,-1.02,{colour:pick(["2f3036","7a2f3a","c9bfa8","4d5a48","d9d4c6","8a6a4a","3b4a66"]),kind:"cloth",small:true,skip:"b"});for(let u=a+.4;u<b;u+=1.1)G.box(u,u+.04,.3,2.9,-.8,-.76,{colour:"fff3d6",kind:"lamp",light:1.4,small:true,skip:"b"});}
    for(const [a,v] of [[16.35,.45],[17.1,.45],[16.35,1.75],[17.1,1.75]]){G.box(a,a+.65,v,v+1.15,0,.05,{colour:"cfd8d2",kind:"panel"});G.plane(a+.06,a+.59,v+.06,v+1.09,.055,{colour:"f3d58a",kind:"lamp",light:1.05});G.plane(a+.2,a+.45,v+.25,v+.9,.06,{colour:pick(["2f3036","e9e4d8","6d6a64"]),kind:"cloth",small:true});}G.foot();
  }
}};
