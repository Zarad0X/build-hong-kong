// 彌敦道東側南段：彌敦道26號至金冠大廈（重慶大廈是地標，不在這裏）。逐幢照有日期的照片做，出處見 studio/districts/tst.md。
// s 由 (13, 200) 起沿彌敦道向北，d 向西為正。招牌只寫照片拍到的字。
(window.HK_TST_SIDES??={}).east={
cuts:[
  [244.1,-15.1,182.8,-16.2],[182.8,-16.2,184.4,-77.3],[245.2,-75.9,244.9,-45.3],[244.9,-45.3,244.1,-15.1],
  [167.1,-17.2,135.9,-17.0],[170.3,-80.7,167.1,-17.2],
  [97.2,-14.2,72.2,-14.2],[72.2,-14.2,72.1,-35.7],[96.4,-35.6,97.2,-14.2],
  [290.4,-15.5,260.8,-15.2],[260.8,-15.2,259.8,-15.4],[259.8,-15.4,259.1,-16.0],[259.1,-16.0,258.8,-16.9],[258.8,-16.9,258.4,-48.2],
],
make({front,rand}){
  const pick=a=>a[Math.floor(rand()*a.length)],LATIN={latin:true},range=(n,f)=>Array.from({length:n},(_,i)=>f(i));
  // ---- Parts for the many windows high up: flat bars on the glass in a real recess, a fraction of the weight of F.window. ----
  const win=(F,u0,u1,v0,v1,{w=0,deep=.2,panes=3,cut=null,top=0,frame="c9cbc8",glass="2b3438",curtain=null,drawn=null,bar=.06,open=0}={})=>{
    const z=w-deep,W=u1-u0,H=v1-v0,b=(a,c,p,q)=>F.plane(a,c,p,q,z+.04,{kind:"metal",colour:frame,dirt:.3,small:true});
    F.plane(u0,u1,v0,v1,z,{kind:"glass",colour:glass,uv:[[0,0],[W,0],[W,H],[0,H]],dirt:curtain?.9:0});
    if(curtain){const [p,q]=drawn??(rand()<.5?[0,.3+.6*rand()]:[.1+.5*rand(),1]);F.plane(u0+W*p,u0+W*q,v0,v1,z+.015,{kind:"curtain",colour:curtain});}
    b(u0,u1,v0,v0+bar);b(u0,u1,v1-bar,v1);b(u0,u0+bar,v0,v1);b(u1-bar,u1,v0,v1);
    for(const t of cut??range(panes-1,i=>(i+1)/panes))b(u0+W*t-bar/2,u0+W*t+bar/2,v0,v1);
    if(top)b(u0,u1,v1-H*top-bar/2,v1-H*top+bar/2);
    if(open){const x=u0+W*pick(cut??[.34,.67]),r=.42;F.box(x-.012,x+.012,v0+.08,v1-H*top-.04,z,z+r,{kind:"metal",colour:frame,small:true,skip:"bt"});}
    return {u0,u1,v0,v1,deep};
  };
  // A window air conditioner that hangs out on its shelf, and the outdoor half of a split one: a box with a grille or a fan.
  const TINS=["d9d8d0","cfcdc2","c4c0b4","b5b0a3"];
  const unit=(F,u,v,w=0,{wide=.64,reach=.46,c=pick(TINS)}={})=>{const h=wide*.64,o={colour:c,kind:"metal",dirt:.8,small:true};F.box(u-wide/2,u+wide/2,v,v+h,w-.1,w+reach,o);F.plane(u-wide*.42,u+wide*.42,v+h*.12,v+h*.88,w+reach+.01,{...o,colour:"77756e",kind:"grille",uv:[[0,0],[wide,0],[wide,h],[0,h]]});};
  const split=(F,u,v,w=0,{wide=.8,c=pick(TINS)}={})=>{const h=wide*.72,z=w+.44,r=h*.42,x=u-wide*.1,o={colour:c,kind:"metal",dirt:.8,small:true};F.box(u-wide/2,u+wide/2,v,v+h,w+.1,z,o);F.plane(x-r,x+r,v+h/2-r,v+h/2+r,z+.01,{...o,kind:"fan",uv:[[-1,-1],[1,-1],[1,1],[-1,1]]});F.box(u-wide/2-.03,u+wide/2+.03,v-.05,v,w,z+.04,{colour:"5b5850",kind:"metal",small:true});};
  const shed=(F,u0,u1,v,reach=.95,c="4a4b50")=>{F.box(u0,u1,v,v+.07,0,reach,{colour:c,kind:"metal",dirt:.6});for(let u=u0+.2;u<u1;u+=1.5)F.pipe([[u,v-.55,.02],[u,v,reach-.1]],.02,{colour:"4a4843",sides:3});};

  // A lit room behind an opening u0..u1, v0..v1, `far` deep: floor, ceiling, sides, back and lamps, nothing in it. Returns the opening.
  const hall=(F,u0,u1,v0,v1,far,{floor="b8a98c",wall="d9d5cb",ceiling=wall,end=wall,lit=1.2,lamps=2,w=0,side=wall,open=false}={})=>{
    const o={kind:"room",dirt:.1,light:lit};F.box(u0,u1,v0-.04,v0,w-far,w,{...o,colour:floor,skip:"bfulr"});F.box(u0,u1,v1,v1+.04,w-far,w,{...o,colour:ceiling,skip:"bftlr"});
    F.box(u0-.04,u0,v0,v1,w-far,w,{...o,colour:side,skip:"bftul"});F.box(u1,u1+.04,v0,v1,w-far,w,{...o,colour:side,skip:"bftur"});if(!open)F.plane(u0,u1,v0,v1,w-far,{...o,colour:end});
    for(let i=0;i<lamps;i++){const z=w-far*(i+.5)/lamps;F.box(u0+.3,u1-.3,v1-.05,v1-.01,z-.05,z+.05,{kind:"lamp",colour:"fff1d6",small:true,skip:"tb"});}
    return {u0,u1,v0,v1,deep:.02};};
  // A jeweller's window u0..u1 above v0: a pale back, a lit tray, necks of white and black velvet with gold, boxes.
  const jewels=(F,u0,u1,v0,v1,{w=0,back="d8b98a",far=.95,glass=true,gold="d8a531"}={})=>{const h=hall(F,u0,u1,v0,v1,far,{w,wall:back,floor:"f0e8d8",lit:1.7,lamps:1});
    for(let u=u0+.28,i=0;u<u1-.2;u+=.42,i++){const y=.22+.16*rand(),c=i%3===1?"26221f":"efe9dc",z=w-far*(.4+.3*rand());F.box(u-.09,u+.09,v0,v0+y,z,z+.08,{colour:c,kind:"paint",small:true,skip:"bu"});F.box(u-.055,u+.055,v0+y*.35,v0+y*.8,z+.082,z+.09,{colour:gold,kind:"lamp",light:.5,small:true,skip:"blrtu"});F.box(u-.15,u+.12,v0,v0+.05,w-.32,w-.14,{colour:pick(["8d1f22","efe9dc","2a2522",gold]),kind:"paint",small:true,skip:"bu"});}
    if(glass)F.plane(u0,u1,v0,v1,w-.03,{kind:"glass",colour:"20262a",dirt:-1,uv:[[0,0],[u1-u0,0],[u1-u0,v1-v0],[0,v1-v0]]});return h;};
  // Rust that has run down a wall from its top: a dirty patch with thin streaks of different length and brown in it.
  const rust=(F,a,b,v0,v1,{w=.014,wash="58514d"}={})=>{F.patch(a-.1,b+.1,v0,v1,wash,{w});if(b-a>.2){F.plane(a+.04,b-.1,v0+(v1-v0)*.12,v1,w+.002,{kind:"asphalt",colour:"74543f"});F.plane(b-.1,b-.02,v0+(v1-v0)*.45,v1-.2,w+.002,{kind:"asphalt",colour:"74543f"});}for(let u=a;u<b;){const t=.02+.07*rand(),l=(v1-v0)*(.35+.65*rand()),top=v1-(rand()<.6?0:(v1-v0)*.25*rand());F.plane(u,u+t,Math.max(v0,top-l),top,w+.004,{kind:"asphalt",colour:pick(["7a4a2a","5a3825","a8632e","4d3322","8a4f28"])});u+=t+.05*rand();}};
  // Rain has drawn black marks down from a ledge at v1.
  const runs=(F,a,b,v0,v1,n)=>{for(let i=0;i<n;i++){const t=.12+.3*rand(),u=a+(b-a-t)*rand();F.patch(u,u+t,v1-(v1-v0)*(.3+.7*rand()),v1,pick(["a5a29b","94918a","827f79"]),{w:.017});}};

  { // ==== 美麗都大廈 54–64（正面 2014-12、2017-06；南端 2023-02；店面 2020-06、2022-06）。十四層住宅，每層高 2.885 米，懸出平台 1.4 米。 ====
    const DARK="6c6d74",PALE="cfcfcc",T=front(244.06,-14.4,187.7,-14.4),P=front(244.1,-15.8,182.8,-15.8),each=2.885,sill=k=>11.8+k*each,top=51.4,low=9.8,bay=T.L/12,rows=14;
    const CLOTH=["b9b5a8","c7c2b2","8f958f","a9b7b5","6f8f8a","d8d4c8"],FRAMES=["dfe0dc","dfe0dc","d2d4d0","8e9b94","4a4f52","b6b2a4"];
    // One flat's front: a wide window, a raised rail below it, and what the tenants have hung on it.
    const flat=(F,u0,u1,k,c,{ac=1,rail=true}={})=>{
      const v=sill(k),H=1.36,style=rand(),a=u0+.24,b=u1-.2,W=b-a,cut=pick([[.25,.5,.75],[.2,.4,.6,.8],[.3,.4,.6,.7],[.17,.33,.5,.67,.83],[.34,.67],[.12,.25,.5,.75,.88]]);
      const h=win(F,a,b,v,v+H,{cut,top:rand()<.45?.28:0,frame:pick(FRAMES),glass:style<.06?"2c5f8f":style<.14?"2f5a55":pick(["2b3438","262d31","343b3c"]),curtain:rand()<.55?pick(CLOTH):null,open:rand()<.25});
      if(rail)F.box(u0+.35,u1-.4,v-.42,v-.36,0,.05,{colour:c,dirt:.9,skip:"blr"});
      const n=ac*(rand()<.14?0:rand()<.5?1:rand()<.8?2:3),x0=a+.5+rand()*(W*.3);for(let i=0;i<n;i++)unit(F,Math.min(b-.35,x0+i*(rand()<.5?.72:1.35)),v+H-.46-(rand()<.2?.5:0),0,{reach:.4+.25*rand()});
      if(ac&&rand()<.12)for(let i=0,m=2+Math.floor(rand()*3);i<m;i++)split(F,a+.5+i*.88,v-.75);
      return h;
    };
    // The front: two bays blue-grey, eight near white, two blue-grey; a rib and rain pipes between them.
    for(let i=0;i<12;i++){const c=i<2||i>9?DARK:PALE,u0=i*bay,u1=u0+bay,hole=range(rows,k=>flat(T,u0,u1,k,c));T.wall(u0,u1,low,top,hole,{colour:c,dirt:.75});
      const x=u0+(i?0:.12);T.box(x-.12,x+.12,low,top+.05,0,.13,{colour:c===DARK?"8f919b":"c3c4c4",dirt:.7});T.pipe([[x+.2,top-.4,.1],[x+.2,low+.1,.1]],.055,{colour:"d4d5d3"});if(i%3)T.pipe([[x-.22,top-2,.09],[x-.22,low+.6,.09]],.04,{colour:"bfc0bd",sides:5});}
    T.box(T.L-.12,T.L,low,50.6,0,.1,{colour:"8f919b"});
    for(const [k,a,b] of [[13,0,2],[13,9,11],[12,5,6],[12,7,8],[10,4,6],[9,4,5],[7,7,8],[7,9,12],[5,0,2],[6,2.95,4],[5,3,4],[2,6.9,8.4],[4,3.9,5]])shed(T,a*bay+.1,b*bay-.1,sill(k)+1.42,.8+.3*rand());
    // Rows of outdoor units on racks (2014, 2017).
    for(const [k,i,n] of [[7,3,4],[4,2,5],[3,3,4],[5,5,3],[9,7,4],[2,9,3],[10,8,3]])for(let j=0;j<n;j++)split(T,i*bay+.7+j*.9,sill(k)-.82);
    T.box(0,T.L,low-.02,low+.25,-.1,.06,{colour:"b9babb",skip:"bu"});T.box(0,T.L,low-.02,low,-1.45,.06,{colour:"dcdcd8",skip:"tbf",light:1.2});
    for(let i=0;i<=12;i++)T.box(Math.min(T.L-.3,Math.max(0,i*bay-.15)),Math.min(T.L,Math.max(.3,i*bay+.15)),low-.5,low,-1.4,-.05,{colour:"d5d5d0",light:1.1});
    T.box(0,T.L,top-1,top+.02,-.25,.02,{colour:PALE,skip:"fu",dirt:.8});T.box(0,T.L,50.3,50.42,-2.4,-.2,{colour:"a5a39c",skip:"lrubf"});
    for(let u=9.6;u<T.L-10;u+=1.6)T.pipe([[u,top,-.1],[u,top+1,-.1]],.025,{colour:"6d6c68",sides:4});T.pipe([[9.6,top+1,-.1],[T.L-10,top+1,-.1]],.025,{colour:"6d6c68",sides:4});
    for(const [a,b,v0,v1] of [[9.5,14,30,37],[24,28,20,24],[33,37,38,46],[47,52,13,20]])T.patch(a,b,v0,v1,"8f8d86");

    // The white end towards Carnarvon Road: 12 m wide, four columns of small windows with a bundle of pipes.
    const N=front(244.47,-26.4,244.06,-14.4),nw="dcdad4",nh=[];
    for(let k=2;k<rows;k++){const v=sill(k)-.05,o=()=>({panes:2,frame:pick(["6a6a66","8b8a84","c9c9c4","4a4b4a"]),curtain:rand()<.4?pick(CLOTH):null,deep:.16,open:rand()<.2});
      for(const [a,b,h] of [[3.4,4.3,1.15],[4.95,5.45,1.1],[6.4,7.25,1.15],[8.1,9.0,1.15]]){if(k===13&&a<4)continue;nh.push(win(N,a,b,v,v+h,o()));}
      if(k>=11||k===9)nh.push(win(N,9.9,10.4,v+.1,v+1.1,{...o(),panes:1}));if(k===9)nh.push(win(N,11.1,11.75,v,v+1.15,o()));if(k===7)nh.push(win(N,9.8,11.1,v,v+1.2,{...o(),panes:3}));
      N.box(3.1,5.7,v-.08,v,0,.07,{colour:nw});N.box(6.2,9.3,v-.08,v,0,.07,{colour:nw});
      for(const u of [3.7,5.2,6.7,8.5])if(rand()<.72)unit(N,u,v+.62,0,{reach:.7+.4*rand(),c:pick(["8f8d86","a9a69b","c4c0b4"])});}
    const L2={frame:"6f716d",curtain:"8f958f",glass:"2f4a46"};for(const [a,b,k,p] of [[3,5.2,1,4],[6.6,9,1,3],[3.2,5.15,0,3],[5.63,6.3,0,1],[7.2,9.45,0,3]])nh.push(win(N,a,b,sill(k)-.1,sill(k)+1.25,{...L2,panes:p}));
    N.wall(0,N.L,low,top,nh,{colour:nw,dirt:.8});N.box(N.L-.2,N.L,low-.05,top+.02,-.2,.03,{colour:"dcdcd8",dirt:.5});
    for(const [u,r] of [[5.75,.07],[5.95,.06],[6.1,.04]])N.pipe([[u,top-.6,.09],[u,13.3,.09]],r,{colour:"d2d1cb"});
    shed(N,1.4,N.L-1.6,sill(2)-.75,1.0,"4a4842");rust(N,5.55,6.25,low,11.55);rust(N,8.22,8.28,low,11.3,{wash:"a19d95"});N.patch(2.6,4.6,9.9,14.5,"a8a59c");runs(N,.3,N.L-.3,low,11.5,16);N.patch(9.2,11.6,16,30,"a3a29c");N.patch(.3,3,30,50,"b3b1ab");
    for(const [u,v] of [[3.6,12.5],[3.2,14.6],[7,13.0],[7.3,15.3]])unit(N,u,v,0,{wide:.74,reach:.55});
    N.box(0,N.L,top-1,top+.02,-.25,.02,{colour:nw,skip:"fu"});N.pipe([[.2,top+.75,-.1],[N.L-.2,top+.75,-.1]],.03,{colour:"6d6c68",sides:4});for(let u=.3;u<N.L;u+=1.6)N.pipe([[u,top,-.1],[u,top+.75,-.1]],.025,{colour:"6d6c68",sides:4});
    const NE=front(241.2,-26.4,244.47,-26.4);NE.plane(0,NE.L,low,top,0,{colour:"b3b3b2",dirt:.9});

    // Carnarvon Road behind it: the flats stand back 3.2 m over the old podium (2017-06, 2020-06).
    const R=front(242.0,-75.9,241.4,-26.4),rb=R.L/11;
    for(let i=0;i<11;i++){const c=i>8||i%5===3?DARK:"b9bcc2",u0=i*rb,hole=range(rows,k=>flat(R,u0,u0+rb,k,c,{ac:i>4?1:.7,rail:false}));R.wall(u0,u0+rb,low,top,hole,{colour:c,dirt:.85});R.box(u0-.12,u0+.12,low,top,0,.14,{colour:"9a9da8"});R.pipe([[u0+.2,top-1,.1],[u0+.2,low,.1]],.05,{colour:"cfcfcc",sides:5});}
    for(const [k,a,b] of [[13,9,11],[11,7,9],[8,9,10],[6,9.5,11],[5,6,8],[3,8,9]])shed(R,a*rb+.1,b*rb-.2,sill(k)+1.42,1);

    // The south end: a blue-grey end wall 2.7 m deep, then the white block standing back behind the front (2010-01, 2023-02).
    const E=front(187.7,-14.4,187.7,-17.1),eh=range(rows,k=>{const v=sill(k);if(rand()<.75){unit(E,1.0,v-.55,0,{wide:.72});if(rand()<.6)unit(E,1.9,v-.55,0,{wide:.72});}return win(E,.55,2.2,v,v+1.3,{panes:rand()<.5?2:4,top:rand()<.4?.3:0,frame:pick(["dfe0dc","5f6266"]),glass:pick(["2f5a55","2b3438"]),curtain:rand()<.5?pick(CLOTH):null});});
    E.wall(0,E.L,low,50.6,eh,{colour:"7b7881",dirt:.6});for(let k=0;k<rows;k++)E.box(0,E.L,sill(k)-1.02,sill(k)-.96,0,.03,{colour:"6a657a",skip:"blr"});E.pipe([[2.5,50,.08],[2.5,low,.08]],.05,{colour:"a9a7b0",sides:5});E.box(0,E.L,low-.02,low,-.1,.03,{colour:"dcdcd8",skip:"tbf"});
    const WW="c9cccf",foot=12.2,ws=k=>sill(k)+.28,D=front(187.7,-17.1,182.83,-17.1),S=front(182.83,-17.1,183.09,-27.1),dh=[],sh=[];
    for(let k=1;k<rows;k++){const v=ws(k),f=pick(["5f6266","dfe0dc","5f6266"]),dark=rand()<.6,g={frame:f,glass:dark?"1f282c":"2f3f42",curtain:dark?null:pick(CLOTH)};
      dh.push(win(D,.5,.95,v+.15,v+1.05,{...g,panes:1}),win(D,2.2,4.3,v,v+1.25,{...g,panes:4}));if(rand()<.7)unit(D,1.5,v+.1);
      sh.push(win(S,.55,2.2,v,v+1.25,{...g,panes:3}),win(S,2.75,3.85,v,v+1.25,{...g,panes:2}),win(S,5.3,6.9,v,v+1.25,{...g,panes:3,curtain:pick([null,"c7c2b2"])}),win(S,7.8,8.9,v,v+1.25,{...g,panes:2}));
      if(!dark||rand()<.4){unit(S,1.4,v-.5);if(rand()<.7)unit(S,3.3,v-.5);if(rand()<.7)unit(S,6.1,v-.5);}
      for(const [F,l] of [[D,D.L],[S,S.L]])F.box(0,l,v-.09,v-.03,0,.04,{colour:WW,skip:"blr"});}
    D.wall(0,D.L,foot,top+.2,dh,{colour:WW,dirt:.5});S.wall(0,S.L,foot,top+.2,sh,{colour:WW,dirt:.5});shed(S,.3,4.4,ws(9)+1.4,.5);shed(S,1,4,ws(8)+1.35,.6);
    for(const [F,l] of [[D,D.L],[S,S.L]]){F.box(0,l,top-.8,top+.22,-.25,.02,{colour:WW,skip:"fu"});F.pipe([[0,top+1.1,-.1],[l,top+1.1,-.1]],.025,{colour:"8d8d8a",sides:4});for(let u=.1;u<l;u+=1.5)F.pipe([[u,top+.2,-.1],[u,top+1.1,-.1]],.022,{colour:"8d8d8a",sides:4});}
    const Q=front(184.2,-27.1,185.6,-77.3),qb=Q.L/10;
    for(let i=0;i<10;i++){const c=i===2||i===3||i===7?DARK:"c3c5c8",u0=i*qb,hole=range(rows,k=>flat(Q,u0,u0+qb,k,c,{ac:i<6?1:.6,rail:false}));Q.wall(u0,u0+qb,low,top,hole,{colour:c,dirt:.8});Q.box(u0-.12,u0+.12,low,top,0,.14,{colour:"a3a6b0"});}
    // The return of the white block faces east; its frame is turned round.
    front(183.09,-27.1,184.25,-27.1).plane(0,1.16,foot,top,0,{colour:"b5b7ba"});

    // ---- The podium: three levels under white beams. ----
    const wall={colour:"d2cfc8",dirt:.8},holes=[],up=(F,list,a,b,v0,v1,o)=>list.push(win(F,a,b,v0,v1,{frame:"8b8d8a",glass:"1f2629",panes:3,deep:.25,...o})),louvre=(F,list,a,b,v0,v1,c="8f8f8b")=>{list.push({u0:a,u1:b,v0,v1,deep:.12});F.plane(a,b,v0,v1,-.12,{kind:"grille",colour:c});for(let u=a;u<=b+.01;u+=(b-a)/3)F.box(u-.03,u+.03,v0,v1,-.12,-.04,{kind:"metal",colour:"b9b9b4"});};
    louvre(P,holes,.55,4.3,7.4,9.25,"6f6f6b");up(P,holes,5.3,8.6,7.5,9.1);louvre(P,holes,9.9,13.3,7.4,9.1,"4b4b49");
    for(let i=3;i<13;i++){const u=i*bay+.5;if(i===3){up(P,holes,u,u+3.6,7.3,9.2,{glass:"17191a",frame:"5b5b58"});continue;}up(P,holes,u,Math.min(u+3.6,P.L-.6),7.4,9.1,{panes:4,glass:i%3?"222a2c":"3a4a4a",curtain:i%4===1?"8f958f":null});}
    for(let i=1;i<13;i++)P.box(i*bay-.2,i*bay+.2,0,low,0,.1,wall);
    // Ground floor, from the Carnarvon Road corner: read off 2020-06 photographs; the fronts south of 六福 are not on any and stay without names.
    const wood={colour:"9a6238",kind:"slats"},lit=(a,b,v0,v1,c="a4683a")=>{holes.push({u0:a,u1:b,v0,v1,deep:.55});P.plane(a,b,v0,v1,-.55,{kind:"room",colour:c,light:2.3,dirt:.1});P.box(a+.05,b-.05,v1-.12,v1-.05,-.5,-.38,{kind:"lamp",colour:"ffe3ad",skip:"b"});};
    const TSL=(F,a,b,v0,v1,w,ink="#f7f6f0")=>F.sign(a,b,v0,v1,{ground:null,w,deep:.05,glow:.7,px:110,lines:[["T S L",.2,.53,.66,ink,{latin:true,weight:900,fit:.4}],["謝瑞麟",.73,.5,.62,ink,{kai:true,gap:.185}]],draw:(x,w,h)=>{x.fillStyle=ink;x.fillRect(w*.435,h*.2,Math.max(2,w*.008),h*.62);}});
    const lattice=(F,a,b,v0,v1,w,c="24262a")=>{F.box(a,b,v0,v1,0,w,{colour:c,kind:"metal",dirt:.2});for(let u=a+.12,i=0;u<b-.1;u+=.33,i++){F.box(u,u+.05,v0,v1,w,w+.07,{colour:"34373c",kind:"metal",small:true});for(let y=v0+.1+(i*.29)%.55;y<v1;y+=.62)F.box(u,u+.33,y,y+.05,w,w+.06,{colour:"34373c",kind:"metal",small:true,skip:"blr"});}};
    lit(.5,4.0,4.75,6.45);lit(5.0,8.3,4.75,6.5);lit(9.3,13.2,4.8,6.4,"b0702f");TSL(P,.8,3.8,5.2,6.05,-.5);TSL(P,5.2,8.1,5.2,6.05,-.5);
    P.sign(9.5,13,5.0,5.75,{ground:null,w:-.5,deep:.05,glow:.5,px:110,lines:[["粵港澳湛周生生",.5,.5,.58,"#fff6e2",{gap:.135,weight:700}]]});
    holes.push(hall(P,.75,2.15,.3,2.95,4,{floor:"a8794e",wall:"d9b080",end:"a9553a",lit:1.4}),jewels(P,2.36,4.5,1.0,2.9));
    P.box(2.15,2.32,0,3,-.3,.03,wood);P.box(2.32,4.55,.02,.95,-.2,.02,{colour:"2a2623",kind:"metal"});P.box(.05,.72,0,3,-.1,.05,{colour:"b9b5aa",kind:"stone"});
    lattice(P,-.35,4.75,3.0,4.6,.38);TSL(P,.2,4.4,3.35,4.25,.42);P.box(.6,4.6,.02,.16,0,.62,{colour:"6d675f",kind:"stone"});P.box(.6,4.6,.16,.3,0,.32,{colour:"6d675f",kind:"stone"});
    for(const u of [1.15,2.6,4.0])P.box(u-.12,u+.12,4.62,4.8,.1,.75,{colour:"2a2a2a",kind:"metal",small:true});
    // 港信大藥粧: a white honeycomb board, goods out to the pavement.
    holes.push(P.shop(5.0,9.05,{top:2.9,type:"open",goods:1,room:"dcc7a0",lit:1.4,floor:"a49a88",inside:5}));for(let u=6.75;u<8;u+=1.05){P.box(u-.24,u+.24,.02,1.5,-4.2,-.9,{kind:"beauty",colour:"dccfb8",dirt:.95,light:1.3});for(const v of [.45,.8,1.15,1.5])P.box(u-.3,u+.3,v-.03,v,-4.2,-.78,{colour:"efeadd",kind:"paint",small:true,light:1.2});}P.box(4.75,9.2,2.95,4.7,0,.45,{colour:"a4a29c",kind:"metal"});
    for(let i=0;i<22;i++)for(let j=0;j<8;j++)P.plane(4.86+i*.196,4.97+i*.196,3.05+j*.2,3.15+j*.2,.46,{colour:(i+j)%2?"efeeea":"33322f",kind:"paint",dirt:0,small:true});P.box(4.75,9.2,2.9,3.0,0,.5,{colour:"d9d8d2",kind:"metal"});P.box(4.75,9.2,4.63,4.75,0,.5,{colour:"d9d8d2",kind:"metal"});
    P.sign(6.3,8.4,3.02,4.12,{w:.47,deep:.12,ground:"17191c",glow:.35,lines:[["港信大藥粧",.5,.38,.33,"#ffffff",{gap:.18}],["環球中西藥 美妝 母嬰產品",.5,.76,.17,"#ffffff"]]});P.sign(5.02,5.95,2.3,2.7,{w:-.1,deep:.04,ground:"17191c",glow:.3,lines:[["免稅藥粧",.5,.5,.55,"#fff"]]});
    for(const [a,b,c] of [[5.05,6.4,"b9b19c"],[8.1,9.0,"a88f60"]]){P.box(a,b,.02,.95,.05,.5,{colour:c,kind:"goods",dirt:1});P.box(a,b,.95,1.35,.05,.35,{colour:"c9c2ae",kind:"goods",dirt:1});}
    // 周生生: brown metal and a roller shutter.
    holes.push(P.shop(9.55,13.0,{top:2.85,type:"shutter",colour:"5d5852"}));P.box(9.3,13.3,2.9,4.6,0,.42,{colour:"4d4230",kind:"metal",dirt:.2});for(let u=9.3;u<13.4;u+=.57)P.box(u-.02,u+.02,2.9,4.6,.42,.46,{colour:"6c5a35",kind:"metal",small:true});
    P.sign(9.5,13.1,3.3,4.15,{w:.47,deep:.04,ground:null,glow:.5,px:110,lines:[["粵港澳湛周生生",.5,.5,.56,"#ffffff",{gap:.137,weight:700}]]});P.box(9.3,13.3,.02,.3,0,.3,{colour:"8f8d88",kind:"stone"});P.blade(13.55,3.1,4.2,{reach:1.2,from:.1,ground:"7a6c52",lines:[["粵港澳湛周生生",.5,.3,.16,"#efe6cf"],["CSS",.5,.62,.34,"#efe6cf",LATIN]]});
    // 六福珠寶 south of the entrance, and the entrance itself: polished black stone with silver letters.
    const e0=14.6,e1=18.4;holes.push(hall(P,e0,e1,.02,3.05,1.2,{wall:"b9b5aa",floor:"232427",open:true,lamps:1}));hall(P,e0,e1,.51,3.05,12.8,{w:-1.2,floor:"c9b79a",wall:"d5d1c6",end:"6d675c",lamps:5,lit:1.05});
    for(let i=0;i<3;i++)P.box(e0,e1,.02,.17*(i+1),-1.2,-.3-.3*i,{colour:"232427",kind:"stone",dirt:.2});
    for(const [a,b] of [[e0-.55,e0],[e1,e1+.6]]){P.box(a,b,0,1.25,0,.16,{colour:"26282b",kind:"stone",dirt:.2});P.box(a,b,1.25,3.0,0,.16,{colour:"5a3a30",kind:"stone",dirt:.1});}P.sign(e1+.08,e1+.52,.45,.95,{w:.16,deep:.02,ground:"d9d8d4",edge:"9a9a98",lines:[["F.S. INLET",.5,.35,.2,"#b3261e",LATIN],["消防入水掣",.5,.66,.2,"#b3261e"]]});
    P.box(e0-.6,e1+.65,3.0,4.45,0,.5,{colour:"b9bbbd",kind:"metal",dirt:.2});P.sign(e0-.5,e1+.55,3.12,4.33,{w:.5,deep:.04,ground:"15171a",px:120,lines:[["美麗都大廈",.44,.33,.46,"#c4c9cc",{kai:true,gap:.17,shade:"#555"}],["MIRADOR MANSION",.44,.74,.25,"#d3d7d9",{latin:true,weight:700}],["彌敦道62號",.89,.82,.12,"#c4c9cc",{weight:500}]]});
    for(const u of [e0+.12,e1-.12])P.pipe([[u,.1,.25],[u,1.0,.25],[u,1.45,-1.0],[u,.55,-1.0]],.022,{colour:"c9ccce"});
    P.box(e0,e0+.05,.51,3.0,-3.2,-.9,{kind:"room",colour:"e9e6dc",light:1.6,skip:"b"});P.box(e1-.06,e1,.9,2.6,-2.6,-1.3,{kind:"lamp",colour:"2f7a4c",light:.35,skip:"b"});P.box(e1-.06,e1,.9,2.6,-4.4,-3.2,{kind:"lamp",colour:"b3262c",light:.45,skip:"b"});
    for(let i=0;i<9;i++){const z=-3-1.1*i,u=e0+.5+(i*1.7)%2.7,b=.55+.3*(i%3);P.sign(u,Math.min(e1-.1,u+b),2.45-.05*(i%3),2.85,{w:z,deep:.05,ground:["e9e6da","b3262c","22304a","e4d9a8","f0efe9"][i%5],glow:.35});}
    P.notices(e1+.05,e1+.55,1.5,2.9,4,.18);P.sign(e0+1.1,e0+2.9,2.62,2.86,{w:-1.6,deep:.04,ground:"3b3a37",lines:[["58 NATHAN ROAD  彌敦道58號",.5,.5,.6,"#4fae5b"]]});
    holes.push(jewels(P,19.5,22.6,.85,2.9,{back:"d3a066",far:1.3}),hall(P,22.8,24.6,.05,2.95,4,{wall:"d8a869",floor:"b59a74",end:"6a3b28",lit:1.4}));P.box(22.6,22.8,0,3,-.1,.05,{colour:"4a4a48",kind:"metal"});P.box(19.5,22.6,.02,.85,-.2,.03,{colour:"4a3a2c",kind:"slats"});P.box(19.05,25,3.0,4.5,0,.55,{colour:"4d5152",kind:"metal",dirt:.2});
    P.sign(19.5,24.8,3.35,4.15,{w:.55,deep:.05,ground:"53585a",glow:.35,lines:[["六福珠寶",.27,.5,.62,"#ffffff",{gap:.12}],["LUKFOOK JEWELLERY",.76,.52,.4,"#ffffff",{latin:true,fit:.46,weight:600}]]});
    P.blade(19.0,3.1,4.75,{reach:1.35,from:.55,deep:.3,ground:"3c2f29",glow:.2,lines:[["六福",.5,.38,.34,"#fff"],["LUKFOOK",.5,.72,.2,"#fff",{latin:true}]]});for(const u of [20.5,22,23.5])P.box(u-.14,u+.14,4.55,4.72,.3,1.1,{colour:"8f9294",kind:"metal",small:true});
    P.sign(19.6,24.6,4.85,6.7,{w:.05,deep:.5,ground:"e4e3dc",side:"4d5152",glow:.25});
    let at=25.4,n60=0;for(const [w,type,c,board] of [[4.3,"glass","d8c7a8","2b2d30"],[4.4,"open","cfc6b0","7b2f2b"],[4.6,"glass","e0d6c2","3b4a4a"],[4.4,"shutter","","6d6a62"],[4.5,"glass","d9cdb6","1f2023"],[4.4,"open","d5c9ae","c2b48f"],[6.6,"glass","c9c6bd","2a3442"]]){
      const b=Math.min(at+w,P.L-.25);holes.push(P.shop(at,b-.35,{top:2.85+.1*rand(),type,frame:pick(["26282a","6d6a63","9a7c4c"]),room:c||"888",goods:.7,sells:n60++%2?"goods":"wear",lit:1.1,inside:3}));P.sign(at-.12,b-.18,3.02,3.95+.4*rand(),{ground:board,deep:.22+.2*rand()});at=b;}
    for(const [i,b] of [[5,1],[7,0],[8,1],[10,0]])if(b)louvre(P,holes,i*bay+1.4,i*bay+4.1,4.9,6.4);else up(P,holes,i*bay+1.0,i*bay+4.2,4.85,6.5,{panes:4,curtain:"8f958f"});
    up(P,holes,43.4,46.4,4.8,6.5);up(P,holes,52.3,55.8,4.8,6.5,{panes:4});up(P,holes,57.2,60.6,4.85,6.5,{panes:4,frame:"c9cbc8"});
    P.wall(0,56.4,0,low,holes.filter(h=>h.u1<56.4),wall);P.wall(56.4,P.L,0,foot,holes.filter(h=>h.u1>56.4),{colour:"c9c9c6",dirt:.8});
    for(const [u,v] of [[26,6.8],[27,6.8],[34,6.7],[35.1,6.7],[43,6.9],[48,6.7],[51,4.6],[33.6,4.6]])split(P,u,v,0,{wide:.9});
    // The south corner rises one storey higher, with two white bands; round it, Mody Road.
    P.box(56.4,P.L,10.3,10.6,0,.18,{colour:"d6d6d2"});P.box(56.4,P.L,11.95,12.25,-1.35,.18,{colour:"d6d6d2"});P.box(56.38,56.42,low,12.2,-1.4,0,{colour:"c9c9c6",skip:"rb"});
    P.sign(57.5,60.9,12.35,13.6,{w:-.5,deep:.14,ground:"1d1b1c",edge:"3a3630"});P.foot();

    // Carnarvon Road side of the podium: the corner jeweller, then old service windows and rust.
    // Read off 2020-06, in metres from the corner: off-white render, a band of rust 4.4–5 m in, two rows of small windows.
    const C=front(244.9,-45.3,244.1,-15.8),B=front(245.2,-75.9,244.9,-45.3),c0=C.L-10.6,ch=[],at20=D=>C.L-D,box20=(D1,D0,v0,v1,o)=>ch.push(win(C,at20(D1),at20(D0),v0,v1,{panes:1,frame:"8d8d88",deep:.16,...o}));
    louvre(C,ch,at20(3.8),at20(.55),7.95,9.65,"55554f");for(let i=0;i<20;i++)for(let k=0;k<3;k++)if(!(k&&i<6&&i%2))C.slope(at20(3.8)+.05+k*1.083,at20(3.8)+1.03+k*1.083,7.99+i*.083,-.02,8.045+i*.083,-.08,{colour:"c4c3bd",kind:"metal",dirt:.7});
    ch.push({u0:at20(3.8),u1:at20(.6),v0:4.55,v1:6.25,deep:.55});C.plane(at20(3.8),at20(.6),4.55,6.25,-.55,{kind:"room",colour:"a4683a",light:2.3});C.box(at20(3.7),at20(.7),6.13,6.2,-.5,-.38,{kind:"lamp",colour:"ffe3ad"});TSL(C,at20(3.65),at20(.75),4.95,5.85,-.5);
    box20(7.42,6.73,8.95,9.7,{curtain:"b9c0b8"});box20(6.38,5.63,8.95,9.7,{curtain:"b9c0b8"});box20(5.26,4.57,8.95,9.7,{glass:"17191a"});ch.push({u0:at20(9.3),u1:at20(8.75),v0:7.4,v1:8.1,deep:.4});C.plane(at20(9.3),at20(8.75),7.4,8.1,-.4,{kind:"paint",colour:"17181a"});
    box20(7.5,6.8,5.3,6.2,{frame:"6f6f69"});box20(6.45,5.75,5.3,6.2,{frame:"6f6f69"});box20(5.3,4.6,5.3,6.2,{frame:"6f6f69"});unit(C,at20(4.9),9.0,0,{wide:.6,c:"b5b0a3"});
    ch.push(C.shop(C.L-5.3,C.L-.9,{top:2.7,panes:1,type:"glass",frame:"17181a",room:"e4dcc8",goods:0,sill:.75,inside:.25,lit:1.6}));C.sign(C.L-5.1,C.L-1.1,.95,2.6,{w:-.16,deep:.03,ground:"e9e0cd",glow:.35,draw:(x,w,h)=>{const g=x.createLinearGradient(0,0,w,0);g.addColorStop(0,"#b9ad92");g.addColorStop(1,"#f0e8d6");x.fillStyle=g;x.fillRect(0,0,w,h*.88);x.fillStyle="#cdbd9d";x.beginPath();x.ellipse(w*.4,h*.5,w*.12,h*.34,0,0,7);x.fill();x.fillStyle="#8b6a45";x.fillRect(w*.68,h*.2,w*.2,h*.03);x.fillRect(w*.68,h*.27,w*.14,h*.025);}});
    C.box(C.L-8.4,C.L-5.4,.02,2.8,-.02,.06,{colour:"c9c4b8",kind:"stone"});C.sign(C.L-7.9,C.L-6.1,.9,2.6,{w:.06,deep:.05,ground:"e3cfb0",edge:"2a2320",glow:.3});lattice(C,C.L-8.6,C.L+.35,3.0,4.6,.38);TSL(C,C.L-6.6,C.L-1.2,3.35,4.25,.42);
    C.wall(c0,at20(4.4),0,low,ch.filter(h=>h.u1<at20(4.4)),{colour:"c3c1ba",dirt:1});C.wall(at20(4.4),C.L,0,low,ch.filter(h=>h.u1>=at20(4.4)),{colour:"e2e0d9",dirt:.6});
    rust(C,at20(5.05),at20(4.4),4.65,low);C.patch(at20(10.4),at20(5.2),4.7,8.6,"a5a39c");C.patch(at20(9.6),at20(6),6.3,8.2,"8b8983",{w:.013});runs(C,c0+.2,at20(5.2),4.8,low,12);runs(C,at20(4.3),at20(.1),6.3,7.9,7);
    for(const [D,v,a,h] of [[.35,9.45,.4,.7],[.0,8.7,.35,.9],[.3,5.1,.35,.8],[5.4,7.2,.7,.9],[8,8.6,.9,.6]])C.patch(Math.max(c0,at20(D)-a),Math.min(C.L,at20(D)+a),v-h,Math.min(low,v+h),"c2b2a9",{w:.016});
    C.pipe([[at20(4.05),9.05,.07],[at20(4.05),6.6,.07]],.05,{colour:"cfcdc6"});C.pipe([[at20(4.05),6.6,.07],[at20(4.2),6.45,.07],[at20(4.2),4.65,.07]],.05,{colour:"b9b6ad"});C.pipe([[at20(9.9),9.7,.05],[at20(8),7.9,.09],[at20(6),6.95,.1],[at20(4.1),6.8,.05]],.01,{colour:"3f3d3a",sides:4});C.pipe([[c0,8.75,.05],[at20(5.3),8.75,.05]],.022,{colour:"9a988f",sides:5});
    N.pipe([[.1,11.15,.05],[3.5,10.95,.09],[6.8,10.9,.05]],.018,{colour:"3f3d3a",sides:4});C.box(c0-.06,c0+.06,0,low,0,.05,{colour:"d8d6cf",dirt:.8});
    // Further in: a lower strip of steel windows full of condensers, shops below it.
    for(const [F,a0,a1] of [[C,0,c0],[B,0,B.L]]){const list=[];let n=0;for(let u=a0+.4;u<a1-2.8;u+=4.4,n++){const b=Math.min(u+3.6,a1-.4);list.push(win(F,u,b,8.1,9.55,{panes:6,frame:pick(["6d6f6c","4f5254"]),glass:"252b2d",curtain:pick([null,"8f958f"]),deep:.25}));if(F===C&&u>a1-9.5&&b>a1-8){list.push(hall(F,u+.1,b,4.9,6.65,1.6,{wall:"cdb58c",end:"a98c62",lamps:2}));F.plane(u+.1,b,4.9,6.65,-.08,{kind:"glass",colour:"20262a",dirt:-1});}else list.push(win(F,u+.2,b-.3,4.9,6.4,{panes:4,frame:"5b5e5d",glass:"1e2426",deep:.25}));
        list.push(F.shop(u,b,{top:2.8,type:n%3===1?"shutter":n%3?"open":"glass",goods:.8,sells:n%2?"goods":"wear",room:pick(["cfc6b0","d9cdb6","c9b48f"]),frame:"4a4a48",inside:2.6}));F.sign(u-.1,b+.1,2.95,3.9+.4*rand(),{ground:pick(["7a2a22","2b3a52","d0b23a","2d2b28","41604a"]),deep:.25});
        for(const x of [.6,1.6,2.6])if(rand()<.75)split(F,u+x,rand()<.5?6.9:4.3,0,{wide:.9});F.box(u-.3,b+.3,7.86,7.98,0,.45,{colour:"a19e96",dirt:1});if(rand()<.5)F.slope(u-.1,b+.1,6.55,.8,6.85,.02,{colour:pick(["5f625f","77756c"]),kind:"cloth",dirt:.9});}
      F.wall(a0,a1,0,low,list,{colour:"bfbcb4",dirt:1});F.box(a0,a1,low-.1,low+.55,-3.2,.15,{colour:"bab7ae",dirt:1});for(let u=a0;u<a1-3;u+=6)F.patch(u,Math.min(a1,u+6.5),6.4,8.0,"807e77",{w:.012+.001*(u%5)});runs(F,a0+.3,a1-.3,6.6,8.0,Math.round((a1-a0)*2.2));for(let u=a0+3+rand()*4;u<a1-2;u+=8+5*rand())rust(F,u,u+.3,6.6,8.0);F.foot();
      for(let u=a0+1;u<a1-1;u+=2.2)split(F,u+rand(),low+.6,-1.2-rand(),{wide:.95});}

    // Mody Road, from the corner (2022-06): a dark glazed corner shop, a stair down in yellow, a steel door, a long shop with three stripes.
    const Y=front(182.8,-15.8,184.4,-77.3),yh=[];
    yh.push(Y.shop(.4,5.6,{top:3.0,panes:2,frame:"232629",room:"9aa0a2",goods:.5,sells:"goods",sill:.5,inside:3}));Y.box(-.2,5.9,3.05,4.55,0,.5,{colour:"2b2f38",kind:"metal",dirt:.2});
    yh.push(hall(Y,6.6,8.5,.05,2.75,1.7,{wall:"e8bf2c",floor:"8a7350",lit:1.7,lamps:1}));Y.sign(6.9,8.2,.3,2.3,{w:-1.69,deep:.02,ground:"f2c81a",glow:.2,lines:[["日本城",.5,.24,.13,"#1f6fb5",{}],["JHC",.5,.37,.12,"#1f6fb5",LATIN]]});for(const u of [6.35,8.5])Y.box(u,u+.25,0,2.8,0,.14,{colour:"e8c22a",kind:"metal",dirt:.2});
    Y.sign(6.3,10.3,3.45,5.0,{deep:.4,ground:"f3d012",glow:.3,lines:[["日本城",.34,.5,.44,"#1f6fb5",{fit:.5}],["JHC",.77,.52,.4,"#1f6fb5",{latin:true,weight:600,fit:.34}]]});Y.sign(6.3,8.85,2.8,3.43,{deep:.3,ground:"f3d012",glow:.3,lines:[["jhceshop.com",.5,.5,.42,"#1f6fb5",LATIN]]});
    yh.push({u0:9.0,u1:10.1,v0:.3,v1:2.6,deep:.12});Y.plane(9,10.1,.3,2.6,-.12,{kind:"metal",colour:"6b6258",dirt:.8});Y.notices(9.15,9.95,1.3,2.2,3,-.1);Y.box(8.9,10.2,.02,.3,0,.35,{colour:"2f2f2f",kind:"stone"});Y.pipe([[10.4,9,.12],[10.4,.05,.12]],.09,{colour:"8a6f62"});
    yh.push(Y.shop(11.2,16.0,{top:3.0,panes:2,frame:"9fa3a5",room:"e6ebe6",goods:.8,sells:"goods",sill:1.0,lit:1.6,inside:4}),Y.shop(17.2,19.0,{top:2.9,type:"open",goods:.7,sells:"goods",room:"e6ebe6",lit:1.6}));Y.box(10.9,19.4,0,.95,0,.06,{colour:"33373a",kind:"tile"});Y.box(16.0,17.2,1.0,3.05,-.05,.05,{colour:"b3401f",kind:"metal"});
    Y.sign(10.8,19.4,3.15,4.05,{deep:.4,ground:"e6e7e4",glow:.25,draw:(x,w,h)=>{for(const [y,c] of [[.14,"#e2702c"],[.40,"#1f7a45"],[.68,"#c5272c"]]){x.fillStyle=c;x.fillRect(0,h*y,w*.42,h*.16);x.fillRect(w*.58,h*y,w*.42,h*.16);}},lines:[["7-ELEVEN",.5,.5,.3,"#1f7a45",{latin:true,fit:.13}]]});
    for(const u of [11.6,13.1,14.6])split(Y,u,4.35,.1,{wide:1.25,c:"cfcdc2"});for(const [a,b] of [[11,12.6],[13,16.4],[16.8,18.6]]){Y.pipe([[a,.02,.45],[a,.75,.45],[b,.75,.45],[b,.02,.45]],.03,{colour:"c0c3c5"});Y.pipe([[a,.4,.45],[b,.4,.45]],.02,{colour:"c0c3c5"});}
    let n=0;for(let u=20;u<Y.L-3.4;u+=4.6,n++){yh.push(Y.shop(u,u+3.9,{top:2.8,type:n%3===2?"shutter":n%2?"open":"glass",goods:.8,sells:n%4?"goods":"wear",room:pick(["cfc6b0","d9cdb6"]),frame:"4a4a48",inside:2.6}));Y.sign(u-.1,u+4,2.95,3.9+.4*rand(),{ground:pick(["2b3a52","7a2a22","2d2b28","b9a46a"]),deep:.25});}
    for(let u=.8;u<Y.L-3;u+=4.6){yh.push(win(Y,u,u+3.2,7.4,8.9,{panes:5,frame:"5b5e5d",glass:"252b2d",curtain:pick([null,"8f958f"]),deep:.25}));if(u>10.2||u<5)yh.push(win(Y,u+.3,u+2.8,5.15,6.4,{panes:4,frame:"5b5e5d",glass:"1e2426",deep:.25}));split(Y,u+1,6.5,0,{wide:.95});if(rand()<.6)split(Y,u+2.2,6.5,0,{wide:.95});}
    runs(Y,.5,Y.L-1,6.5,low-.2,60);for(const u of [14.6,28.4,41.9,51])rust(Y,u,u+.35,6.5,low-.2);Y.wall(0,Y.L,0,low,yh,{colour:"c4c1b9",dirt:1});Y.wall(0,10.8,low,foot,[win(Y,.6,3.4,10.7,11.85,{panes:4,frame:"dfe0dc",deep:.2}),win(Y,5,8.4,10.7,11.85,{panes:4,frame:"6b6e6c",deep:.2})],{colour:"c9c9c6",dirt:.8});Y.box(0,10.9,10.3,10.6,0,.18,{colour:"d6d6d2"});Y.box(0,10.9,11.95,12.25,-1.3,.18,{colour:"d6d6d2"});Y.box(10.8,Y.L,low-.1,low+.5,-1.6,.12,{colour:"bab7ae",dirt:1});Y.patch(9.5,12,4.4,10,"7d7a73");Y.foot();
  }

  { // ==== 香港金域假日酒店 50（2022-04、2022-12、2023-02；麼地道口和正門 2020-06）。塔樓十四層、每層 2.6 米；兩個長邊是蛋格形的斜窗台和直身板。 ====
    const T=front(164.4,-14.9,143.4,-14.9),P=front(167.1,-14.9,135.9,-14.9),K=front(170.3,-80.7,167.1,-14.9),TILE="a6aeb8",PALE2="a9aeb5",INK="33363a",roof=52.6,led=k=>16.2+2.6*k;
    // The end wall: grey tiles between dark joints, a black slot a little left of the middle, a set-back strip at the right.
    T.wall(.55,T.L-1.9,11.4,roof,[],{colour:TILE,dirt:.35});T.plane(T.L-1.9,T.L-.5,11.4,roof,-.25,{colour:"949ca5",dirt:.5});T.box(T.L-1.98,T.L-1.9,11.4,roof,-.25,0,{colour:"8d9194",skip:"bfl"});
    const joints=[13.6,...range(14,led)];for(const h of joints){T.box(.55,T.L-.4,h-.05,h+.05,-.1,.05,{colour:INK,skip:"b"});for(const [a,b] of [[-.5,1.9],[T.L-2.3,T.L+.5]])T.box(a,b,h-.09,h+.07,-.25,.55,{colour:"4a4e53",kind:"metal",dirt:.3});}
    for(const h of joints)T.plane(.55,T.L-1.9,h+1.3,h+1.325,.006,{colour:"868a8e",small:true});for(let u=2.35;u<T.L-2;u+=1.85)if(Math.abs(u-10)>.5)T.plane(u,u+.02,11.4,roof,.006,{colour:"8b8f93",small:true});
    for(const h of range(14,led))T.box(9.55,9.95,h+.1,h+2.5-(h>49?.9:0),-.05,.02,{colour:"101214"});
    T.box(0,T.L,roof-.45,roof+.35,-2.3,.06,{colour:"b9bcbe",dirt:.4});
    for(let i=0;i<8;i++){const u=1.6+i*2.45;T.pipe([[u,roof+.3,-.3],[u,roof+1.9,1.1]],.035,{colour:"3c3f43",sides:4});T.box(u-.24,u+.24,roof+1.75,roof+2.1,.95,1.4,{colour:"25282c",kind:"metal"});}
    // The hoarding: its pictures change, so an original drawing in the colours of December 2022: navy, white line, a little gold.
    T.sign(.7,T.L-2.1,15.5,led(5)-.05,{w:.06,deep:.08,ground:"1d2250",side:"1d2250",px:34,draw:(c,W,H)=>{
      const card=(x,y,w,h,a,edge,f)=>{c.save();c.translate(W*x,H*y);c.rotate(a);c.fillStyle=edge;c.fillRect(-w/2*W,-h/2*H,w*W,h*H);c.fillStyle="#1d2250";c.fillRect(-w*.43*W,-h*.43*H,w*.86*W,h*.68*H);c.strokeStyle="#eceae2";c.lineWidth=2;f(w*W,h*H);c.restore();};
      const roofs=(w,h)=>{c.beginPath();for(let i=0;i<7;i++){const x=-w*.38+i*w*.11,y=h*(-.3+.09*((i*5)%4));c.rect(x,y,w*.09,h*.2-y);}c.stroke();},boat=(w,h)=>{c.beginPath();c.moveTo(-w*.3,h*.08);c.lineTo(w*.3,h*.08);c.lineTo(w*.2,h*.2);c.lineTo(-w*.22,h*.2);c.closePath();c.moveTo(0,h*.06);c.lineTo(0,-h*.32);c.lineTo(w*.22,0);c.stroke();},cup=(w,h)=>{c.beginPath();c.arc(0,-h*.05,w*.2,0,Math.PI);c.closePath();c.moveTo(0,h*.09);c.lineTo(0,h*.2);c.stroke();};
      card(.27,.15,.25,.22,.42,"#c9a045",roofs);card(.6,.23,.2,.2,-.18,"#eceae2",cup);card(.84,.12,.2,.2,.22,"#eceae2",boat);card(.3,.66,.24,.22,.4,"#eceae2",roofs);card(.12,.82,.21,.22,-.18,"#eceae2",cup);
      // a man in a straw hat and a jacket, in white line; no face
      c.strokeStyle="#f1f0ea";c.fillStyle="#f1f0ea";c.lineWidth=3;const X=W*.77,q=H/100;c.fillRect(X-11*q,77*q,22*q,23*q);c.fillStyle="#1d2250";c.fillRect(X-.4*q,82*q,.8*q,18*q);
      c.beginPath();c.moveTo(X-9*q,49*q);c.lineTo(X-20*q,62*q);c.lineTo(X-5*q,59*q);c.moveTo(X+9*q,49*q);c.lineTo(X+19*q,66*q);c.lineTo(X+3*q,69*q);c.moveTo(X-9*q,49*q);c.lineTo(X-12*q,78*q);c.lineTo(X+12*q,78*q);c.lineTo(X+9*q,49*q);c.closePath();c.moveTo(X-4*q,47*q);c.lineTo(X,58*q);c.lineTo(X+4*q,47*q);c.stroke();
      c.beginPath();c.ellipse(X,38*q,6*q,8*q,0,0,7);c.stroke();c.fillStyle="#c9a045";c.beginPath();c.ellipse(X,32*q,10*q,1.8*q,0,0,7);c.fill();c.fillRect(X-5.5*q,26*q,11*q,6*q);c.strokeRect(X-3*q,60*q,6*q,9*q);
    }});
    // The white fascia with green letters, lamps on it, white struts down to the canopy.
    T.box(-1.2,T.L-3.4,13.85,15.2,.05,.95,{colour:"e9ebea",kind:"metal",dirt:.35,skip:"b"});T.sign(5.4,12.4,14.0,15.1,{w:.95,deep:.03,ground:null,px:60,glow:.35,lines:[["Holiday Inn",.5,.5,.86,"#1f9a3c",{latin:true,weight:800,fit:.96}]]});
    T.box(T.L-3.3,T.L-1.6,13.95,15.1,.05,.7,{colour:"58ae35",kind:"metal",dirt:.2});
    for(let i=0;i<6;i++){const u=.8+i*3;T.pipe([[u,15.2,.5],[u,15.5,.75]],.03,{colour:"44474b",sides:4});T.box(u-.3,u+.3,15.45,15.8,.6,.95,{colour:"3a3d41",kind:"metal"});}
    for(let i=0;i<7;i++){const u=-1.6+i*3.05;T.pipe([[u,13.8,.5],[u,11.0,2.35]],.075,{colour:"eceeee",sides:6});}
    // The long sides: at every storey a ledge, a sloping pale panel, a dark band of glass, and fins 3.4 m apart.
    const crate=(F,first)=>{F.plane(0,F.L,11.4,roof,.02,{kind:"glass",colour:"14181b",uv:[[0,0],[F.L,0],[F.L,41],[0,41]]});for(const h of joints){F.box(0,F.L,h-.09,h+.07,0,.6,{colour:"5a5e63",dirt:.4,skip:"blr"});F.slope(0,F.L,h+.07,.55,h+.95,.08,{colour:"8b9097",dirt:.5});}
      for(let u=first;u<F.L;u+=3.4){F.box(u-.17,u+.17,11.4,roof,0,.42,{colour:PALE2,dirt:.4,skip:"bu"});F.plane(u+1.67,u+1.73,11.4,roof,.05,{colour:"3a3d40",small:true});}
      F.box(0,F.L,roof-.7,roof+.32,-.3,.6,{colour:"c4c6c7",dirt:.4});};
    crate(front(143.95,-14.95,143.6,-80.7),.2);crate(front(163.95,-80.7,163.8,-14.95),.6);

    // ---- The podium towards Nathan Road. South of the entrance it is all glass, with two rooms one above the other behind it. ----
    const TOP=11.6,FR="25282a",ph=[],bar=(F,u,v0,v1,t=.07)=>F.box(u-t/2,u+t/2,v0,v1,-.02,.09,{colour:FR,kind:"metal"}),rail=(F,a,b,v,t=.1)=>F.box(a,b,v-t/2,v+t/2,-.02,.1,{colour:FR,kind:"metal"});
    const pane=(F,a,b,p,q,c="2f4a45",clear=p<4)=>F.plane(a,b,p,q,-.03,{kind:"glass",colour:c,dirt:clear?-1:-1.7,uv:[[0,0],[b-a,0],[b-a,q-p],[0,q-p]]});
    const bays=(F,us,vs)=>{for(const u of us)bar(F,u,vs[0],vs.at(-1));for(const v of vs)rail(F,us[0],us.at(-1),v);};
    ph.push(hall(P,22.8,29,4.45,7.2,5,{wall:"8d8a80",floor:"4b4339",end:"3a3733",lamps:3,lit:.9}),hall(P,25.5,29,7.35,10.5,5,{wall:"cfcbbf",floor:"6f6a60",end:"9c978a",lamps:3,lit:.9}),hall(P,22.8,25.5,7.35,9.4,5,{wall:"b9b7ad",end:"77746b",lit:.8}));
    P.plane(28.95,31.1,4.45,10.5,-.02,{kind:"glass",colour:"2c3f3c",uv:[[0,0],[2,0],[2,6],[0,6]]});pane(P,22.8,29,4.45,7.2);pane(P,25.5,29,7.35,10.5);pane(P,22.8,25.5,7.35,9.4);bays(P,[22.85,25.5,28.3,31.1],[4.45,7.28,9.4]);bays(P,[25.5,28.3,31.1],[9.4,10.5]);
    for(let i=0;i<3;i++){P.box(24+i*1.9,25+i*1.9,4.5,5.35,-3.2,-2.7,{colour:"6a4c33",kind:"paint",small:true});P.box(24.3+i*1.9,24.7+i*1.9,5.35,5.8,-3,-2.9,{colour:"e9d9ac",kind:"lamp",light:.5,small:true});}
    ph.push(hall(P,16.4,20.9,7.4,9.35,3.5,{wall:"cbb48f",end:"8a6b4a",floor:"6b5a48",lit:1}));pane(P,16.4,20.9,7.4,9.35);bays(P,[16.4,18.6,20.9],[7.4,9.35]);P.box(16.4,20.9,7.42,7.62,-.5,-.1,{colour:"e6e4dd",small:true});
    ph.push(win(P,5.8,16.4,7.6,9.35,{panes:5,cut:null,frame:"2d3133",glass:"1b2324",deep:.08}));P.plane(5.8,15.4,6.65,7.55,.03,{kind:"panel",colour:"c6d0cd"});for(let u=5.8;u<15.6;u+=2.1)bar(P,u,4.45,9.4,.06);
    for(const [u,c] of [[15.7,"dfe9ee"],[17.95,"dde5e8"],[20.2,"d9dfe0"]])P.sign(u,u+1.95,4.75,7.1,{w:.04,deep:.1,ground:c,side:"2b2d2f",glow:.8,px:50,draw:(x,W,H)=>{if(u<16)return;x.fillStyle=u<19?"#59636b":"#6d2027";x.beginPath();x.arc(W*.5,H*.42,W*.17,0,7);x.fill();x.fillRect(W*.42,H*.2,W*.16,H*.44);x.fillStyle="#f4f4f0";x.beginPath();x.arc(W*.5,H*.42,W*.12,0,7);x.fill();x.fillStyle="#8a8f92";x.fillRect(W*.3,H*.8,W*.4,H*.015);}});
    P.wall(5.8,22.8,4.4,9.4,[{u0:16.4,u1:20.9,v0:7.4,v1:9.35},{u0:5.8,u1:16.4,v0:7.6,v1:9.35}],{colour:"3a3936",kind:"metal",dirt:0});
    P.slope(5.8,25.5,9.4,.05,10.6,.6,{colour:"6a6f6e",dirt:.35});P.plane(0,P.L,10.5,TOP,.02,{kind:"panel",colour:"84898a"});P.box(0,P.L,TOP-.06,TOP+.02,-2.4,.04,{colour:"8f918f"});
    // The canopy (2020-06; the same in 2022-04 and 2023-02): greenish sheets of clear glass on pale steel beams 3 m apart that
    // are fixed to the wall by plates and held from above by struts, a dark edge beam and a middle rail with round lamps.
    const canopy=(F,us,a,b)=>{const steel={colour:"d3d0c7",kind:"metal",dirt:.4,skip:""},dark={colour:"45484a",kind:"metal",dirt:.3,skip:""},G={kind:"glass",colour:"8fb0a4",dirt:-1.7},ends=[a,...us.slice(1).map((u,i)=>(u+us[i])/2),b];
      for(const u of us){F.slab([[u-.07,10.72],[u+.07,10.72],[u+.07,10.92],[u-.07,10.92]],0,2.5,steel);F.box(u-.07,u+.07,10.72,10.725,0,2.5,{...steel,skip:"btlrf"});F.box(u-.07,u+.07,10.915,10.92,0,2.5,{...steel,skip:"bulrf"});F.box(u-.16,u+.16,10.52,11.12,0,.05,dark);for(const w of [.5,1.5,2.4])F.box(u-.05,u+.05,10.92,10.99,w-.05,w+.05,{...dark,small:true});}
      for(let i=0;i+1<ends.length;i++){const p=ends[i]+.012,q=ends[i+1]-.012;F.slope(p,q,11.0,2.68,11.06,.02,G);F.slope(p,q,11.05,.02,10.99,2.68,G);F.box(p,q,10.985,11.015,2.66,2.69,{colour:"7fa695",kind:"paint",dirt:0,skip:"b"});}
      F.box(a,b,10.60,10.73,2.34,2.44,dark);F.box(a,b,10.62,10.72,1.28,1.36,dark);F.box(a,b,11.04,11.1,0,.06,dark);
      for(let i=0;i+1<us.length;i++)for(const t of [.25,.75]){const u=us[i]+(us[i+1]-us[i])*t;F.pipe([[u,10.62,1.32],[u,10.5,1.32],[u,10.38,1.38]],.07,{colour:"3a3c3e",sides:8,small:true});F.box(u-.06,u+.06,10.37,10.38,1.32,1.44,{kind:"lamp",colour:"fff0d0",small:true,skip:"b"});}};
    const pu=range(10,i=>1.1+i*3.05),ku=range(11,i=>K.L-33.2+i*3.2);canopy(P,[...pu,P.L-.12],0,P.L);canopy(K,[...ku,K.L-.12],K.L-34,K.L);
    for(const u of pu.slice(7))P.pipe([[u,TOP-.02,.02],[u,10.95,1.9]],.04,{colour:"d3d0c7",sides:6});for(const u of ku)K.pipe([[u,TOP-.02,.02],[u,10.95,1.9]],.04,{colour:"d3d0c7",sides:6});
    // Ground floor: THE HOUR GLASS shop with its band, LONGINES at the south end, the hotel door set back, ROLEX at the corner.
    P.sign(14.6,22.8,3.7,4.4,{w:0,deep:.55,ground:"3b3733",glow:.12,lines:[["PATEK PHILIPPE",.36,.5,.5,"#f4f3ee",{latin:true,fit:.36}],["THE HOUR GLASS",.76,.5,.5,"#f4f3ee",{latin:true,fit:.36}]]});
    P.sign(22.8,31.2,3.55,4.4,{w:0,deep:.4,ground:"141516",glow:.15,lines:[["LONGINES",.44,.5,.46,"#f6f6f3",{latin:true,serif:true}]]});
    ph.push(hall(P,16.1,22.2,.55,3.3,3.2,{wall:"8a5a34",floor:"4a3a2e",end:"5d3b24",ceiling:"d9d4c6",lit:1.2}));pane(P,16.1,22.2,.55,3.3);bays(P,[16.1,19.1,22.2],[.55,3.3]);for(const u of [17.4,20.6]){P.box(u-.8,u+.8,1.2,1.26,-1.1,-.4,{colour:"b98a57",kind:"paint",small:true});for(const x of [-.72,.72])P.box(u+x-.04,u+x+.04,.55,1.2,-1,-.5,{colour:"b98a57",kind:"paint",small:true});P.box(u-.3,u+.3,1.26,1.95,-1,-.85,{colour:"4b2c1c",kind:"paint",small:true});P.box(u-.12,u+.12,1.45,1.65,-.84,-.8,{colour:"e6c98c",kind:"lamp",light:.6,small:true});}
    ph.push(hall(P,24,27,.02,3.1,4,{wall:"6b5138",floor:"3c342d",end:"8d6a44",lit:1.1}),jewels(P,27.8,30.7,.9,3.0,{back:"cfc6b4"}));bays(P,[24,25.5,27],[.06,3.1]);pane(P,25.5,27,.06,3.1);P.sign(23.1,23.8,.5,2.9,{w:.02,deep:.05,ground:"e9ecec",side:"222324",glow:.6,px:40});
    ph.push(hall(P,9.2,14.6,.02,3.5,1.4,{wall:"b9ab93",floor:"57534d",ceiling:"e6e3da",open:true}));hall(P,12,14.4,.02,2.6,6,{w:-1.4,wall:"cdb58f",floor:"8b7a66",end:"a98a60",lit:1.2,lamps:3});P.plane(9.2,12,.02,3.5,-1.4,{kind:"stone",colour:"c9bba2"});P.plane(12,14.6,2.6,3.5,-1.4,{kind:"stone",colour:"c9bba2"});P.plane(14.4,14.6,.02,2.6,-1.4,{kind:"stone",colour:"c9bba2"});
    P.plane(12,14.4,.02,2.6,-1.43,{kind:"glass",colour:"20262a",dirt:-1});for(const u of [12.04,13.2,14.36])P.box(u-.035,u+.035,.02,2.6,-1.45,-1.36,{colour:"b9bbb8",kind:"metal"});
    P.sign(9.5,11.8,1.5,2.5,{w:-1.4,deep:.05,ground:"b9bcbb",lines:[["Holiday Inn",.5,.5,.42,"#1f7d38",{latin:true,weight:700,fit:.8}]]});P.sign(12,14.4,2.75,3.15,{w:-1.4,deep:.04,ground:null,px:110,lines:[["50 Nathan Road",.5,.5,.8,"#4a4238",{latin:true,fit:.95}]]});
    P.sign(5.8,14.6,3.5,4.4,{w:0,deep:.3,ground:"5a5650"});
    ph.push(hall(P,2.4,5.2,.02,3.0,5,{wall:"b28a5c",floor:"5d4a39",end:"6d4c31",lit:1.2,lamps:3}));
    P.wall(0,P.L,.02,3.75,[...ph.filter(h=>h.v0<3),{u0:5.8,u1:9.2,v0:.3,v1:3.2}],{colour:"c2b49b",kind:"stone",dirt:.35});P.box(22.8,31.2,.02,.5,.0,.05,{colour:"17181a",kind:"stone",skip:"b"});for(const [a,b,p,q] of [[22.8,24,.02,3.6],[27,27.8,.02,3.6],[27.8,30.7,.02,.9],[27.8,30.7,3,3.6],[30.7,31.2,.02,3.6],[24,27,3.1,3.6]])P.plane(a,b,p,q,.03,{kind:"stone",colour:"1d1f21",dirt:.1});
    jewels(P,5.8,9.2,.3,3.2,{back:"9b7650",far:1.2});bays(P,[5.8,7.5,9.2],[.3,3.2]);

    // ROLEX: two storeys of glass round the corner, brown curtains of folded slats behind it, pale stone below.
    const fins=(F,a,b)=>{for(const [p,q] of [[4.45,7.2],[7.35,10.5]]){F.box(a,b,p-.04,p,-3,0,{colour:"4a3626",kind:"room",skip:"bfulr"});F.box(a,b,q,q+.04,-3,0,{colour:"6a5842",kind:"room",light:.8,skip:"bftlr"});F.box(a-.04,a,p,q,-3,-.05,{colour:"4d3826",kind:"room",light:.8,skip:"bftul"});F.plane(a,b,p,q,-3,{kind:"room",colour:"4d3826",light:.7});for(let u=a+.25,i=0;u<b-.1;u+=.42,i++)F.box(u-.19,u+.19,p,q-(p>7?.55:.1)-.35*(i%3===1),-1.3-.25*(i%2),-1.15-.25*(i%2),{colour:i%2?"8a5f3a":"a87a4b",kind:"paint",small:true});}pane(F,a,b,4.45,7.2,"20262a",true);pane(F,a,b,7.35,10.5,"20262a",true);};
    const kx=K.L-6.1;fins(K,kx,K.L-.1);fins(P,.1,5.8);bays(K,[kx,kx+3,K.L-.06],[4.45,7.28,10.5]);bays(P,[.06,3,5.8],[4.45,7.28,10.5]);
    K.sign(kx+.9,K.L-1.1,7.5,8.6,{w:.06,deep:.05,ground:null,px:80,glow:.9,lines:[["ROLEX",.5,.5,.86,"#19c04a",{latin:true,serif:true,weight:700,fit:.95}]]});
    K.sign(kx,K.L+.3,3.65,4.4,{w:0,deep:.55,ground:"45403b"});P.sign(-.3,5.8,3.65,4.4,{w:0,deep:.55,ground:"45403b",glow:.2,lines:[["ROLEX",.12,.5,.42,"#35c25f",{latin:true,serif:true,weight:700}]]});
    bays(P,[2.4,3.8,5.2],[.05,3.0]);P.box(2.4,5.2,3.0,3.65,.0,.04,{colour:"3a3530",kind:"metal",skip:"b"});
    K.sign(K.L-2.6,K.L-1.3,2.1,2.5,{w:.02,deep:.03,ground:null,px:110,glow:.7,lines:[["ROLEX",.5,.5,.8,"#19c04a",{latin:true,serif:true,weight:700,fit:.95}]]});
    // Mody Road: stone and grilles on the pavement, a pale band, two storeys of glass with a few pink panes.
    const kh=[jewels(K,K.L-5.9,K.L-3.2,.7,3.2,{back:"b98a55",far:.8})];for(let u=kx-4.6;u>1;u-=4.6)kh.push(u>34?hall(K,u,u+4,.9,3.3,3,{wall:"a9937a",floor:"6b6258",end:"8b775f",lit:.8}):win(K,u,u+4,.9,3.3,{panes:4,frame:"4a4744",glass:"23292a",deep:.12}));
    for(const h of kh.slice(1))if(h.deep===.02){pane(K,h.u0,h.u1,.9,3.3);bays(K,[h.u0,h.u0+2,h.u1],[.9,3.3]);}
    K.wall(0,K.L,.02,3.7,kh,{colour:"b9a48f",kind:"stone",dirt:.4});K.box(0,kx,3.6,4.4,0,.22,{colour:"c9c5ba",dirt:.4,skip:"b"});
    for(let u=kx-3,i=0;u>-2;u-=3,i++)for(const [p,q] of [[4.4,7.2],[7.35,10.5]]){const a=Math.max(0,u);K.plane(a,u+3,p,q,0,{kind:"glass",colour:i>8&&i<14?"b08f8d":pick(["2d4342","34504e","273a3b"]),uv:[[a,p],[u+3,p],[u+3,q],[a,q]]});K.box(u+2.96,u+3.04,p,q,0,.08,{colour:FR,kind:"metal",skip:"btu"});}
    for(const v of [7.28,10.5])rail(K,0,kx,v,.16);K.plane(0,K.L,10.5,TOP,.02,{kind:"panel",colour:"84898a"});K.box(0,K.L,TOP-.06,TOP+.02,-.3,.04,{colour:"8f918f"});
    front(135.9,-14.9,135.9,-17.1).plane(0,2.2,0,TOP,0,{colour:"2a2c2e"});P.foot();K.foot();
  }

  { // ==== 帝國酒店 30–34（2022-04、2023-01、2023-03；正門 2021-05）。五列斜出的窗，每列南端挑出 1.3 米，成鋸齒；十五層，每層 2.77 米。各列同高，並無錯開半層。 ====
    const D0=-15.55,F=front(97.2,D0,72.2,D0),each=2.765,sill=k=>12.35+k*each,HW=1.635,WHITE="d6cfc2",GREY="5b5d66",STONE="a89c88",GREENS=["7fae9f","6c9d8d","94bfb1","5b8c7c","86b3a6"],W="dcdcd4";
    const green=(X,a,b,v0,v1,o)=>win(X,a,b,v0,v1,{deep:.04,frame:W,glass:pick(["245e50","1f5548","2d6a5c"]),curtain:pick(GREENS),drawn:rand()<.72?[0,1]:rand()<.5?[0,.45+.3*rand()]:[.35+.3*rand(),1],bar:.07,...o});
    for(let i=0;i<5;i++){const u0=1.25+i*4.72,s=u=>97.2-u,C=front(s(u0),D0+.12,s(u0+3.7),D0+1.3),R=front(s(u0+3.7),D0+1.3,s(u0+3.7),D0),L=C.L;
      for(let k=0;k<15;k++){const v=sill(k);
        green(C,0,L,v,v+HW,{cut:[.17,.82]});for(const [a,b] of [[0,.17],[.82,1]])C.plane(L*a,L*b,v+HW*.7,v+HW*.7+.06,.02,{kind:"metal",colour:W,small:true});if(rand()<.1)C.box(.08,L*.16,v+HW*.72,v+HW*.75,0,.4,{kind:"metal",colour:W,small:true});
        green(R,0,R.L-.05,v,v+HW,{cut:[.64],drawn:[0,rand()<.7?.64:.3]});
        C.box(-.1,L,v-1.13,v,-1.2,.02,{colour:GREY,kind:"tile",dirt:.45,skip:"btu"});C.box(-.16,L+.05,v-.06,v+.03,-.4,.1,{colour:"45474f",dirt:.3});C.box(0,L,v-1.13,v-1.07,-1.2,.02,{colour:"4d4f57",skip:"bftlr"});
        R.plane(0,R.L,v-1.13,v-.02,.01,{colour:"cdc6b8",kind:"tile",dirt:.4});R.box(-.05,R.L,v-.05,v+.02,0,.08,{colour:"45474f",skip:"b"});
        // the white ledge from this window's outer end across the gap to the next, and the slot for the machine behind it
        if(i<4){F.box(u0+3.66,u0+5.55,v-.78,v-.3,-.05,.98,{colour:WHITE,kind:"tile",dirt:.3,skip:"b"});F.box(u0+4.0,u0+4.3,v+.1,v+1.25,-.02,.03,{colour:"2d2c2a",kind:"grille",skip:"b"});}
      }
      C.box(-.1,L,sill(15)-1.13,sill(15)-.72,-1.2,.03,{colour:WHITE,skip:"bu",dirt:.4});}
    // White mosaic behind, the straight row of five windows, the low band under it.
    F.wall(0,F.L,11,56.1,[],{colour:WHITE,kind:"tile",dirt:.45});F.box(0,F.L,11.05,11.3,0,1.2,{colour:WHITE,kind:"tile",dirt:.4,skip:"b"});
    const Q=front(97.2,-14.35,72.2,-14.35);
    { const rr=range(5,i=>green(Q,.4+i*4.92,4.98+i*4.92,9.3,11.0,{cut:[.13,.5,.87],bar:.09,deep:.14}));for(let i=0;i<5;i++){const a=.4+i*4.92;Q.plane(a,a+.6,10.5,10.56,-.08,{kind:"metal",colour:W,small:true});Q.plane(a+3.98,a+4.58,10.5,10.56,-.08,{kind:"metal",colour:W,small:true});Q.box(a+4.65,a+4.85,10.6,10.85,-.02,.03,{kind:"grille",colour:"7a5a45",small:true,skip:"b"});}
      Q.wall(0,Q.L,8.3,11.3,rr,{colour:WHITE,kind:"tile",dirt:.4}); }
    // The ribbed canopy, weathered white, right across the front.
    Q.box(0,Q.L,7.35,8.4,-.2,1.0,{colour:"a9aba8",dirt:1,skip:"b"});for(let u=.2;u<Q.L;u+=.36)Q.plane(u,u+.13,7.38,8.38,1.008,{colour:"8d908e",dirt:1,small:true});Q.box(-.02,Q.L+.02,8.34,8.42,-.2,1.05,{colour:"8f918d",dirt:1});
    // The top: a white eave that follows the teeth, small windows set back above it, a flat roof edge.
    F.box(0,F.L,sill(15)-1.13,sill(15)-.8,-.05,1.36,{colour:"e0dccf",dirt:.4,skip:"b"});const top=range(8,i=>{const u=5.7+i*2.35;if(i%3!==1)unit(F,u+1.35,54.0,-.3,{wide:.6,reach:.6});return win(F,u,u+1.7,53.25,54.65,{cut:[.35],frame:W,glass:"25504e",deep:.12,top:.3});});
    F.box(0,F.L,55.35,56.15,-1.2,1.1,{colour:"e0dccf",dirt:.4});F.wall(5,F.L,52.6,55.4,top,{colour:"ddd8cb",w:.02,dirt:.35});F.plane(.4,5,53,55.4,.02,{colour:"57534b"});
    // The two long sides: beige render in tiles; towards Middle Road one column of slits, 3 m from the front.
    const E=front(72.2,-14.3,72.13,-35.7),N=front(96.4,-35.6,97.15,-14.3),slit=range(16,k=>win(E,3.1,3.55,sill(k)-5,sill(k)-3.8,{panes:1,frame:"8d8674",glass:"1c1f20",deep:.25}));
    E.wall(0,E.L,0,56.1,slit,{colour:"bdaf98",dirt:.55});for(let k=0;k<16;k++)E.plane(0,14,sill(k)-3.9,sill(k)-3.87,.006,{colour:"948872",small:true});for(const u of [1.0,6.5])E.plane(u,u+.03,0,56,.006,{colour:"948872",small:true});
// Towards Chungking Mansions the wall is black with age but for a beige strip at the street corner (2023-03).
    N.wall(0,N.L-1.15,0,56.1,[],{colour:"57534f",dirt:1});N.wall(N.L-1.15,N.L,0,56.1,[],{colour:"b3a796",dirt:.6});for(let k=0;k<12;k++){const u=1+rand()*15,v=4+k*4.2;N.patch(u,u+3+rand()*2,v,v+6,k%2?"3b3836":"6d6760");}runs(N,.5,N.L-1.3,20,56,26);for(let k=0;k<16;k++)N.plane(N.L-1.15,N.L,sill(k)-3.9,sill(k)-3.87,.006,{colour:"8d816c",small:true});for(const u of [6,9.6,17.4])N.pipe([[u,54,.1],[u,1,.1]],.06,{colour:"4f4b47"});
    for(const [u,v] of [[13.2,4.2],[14.4,4.2],[11.6,7.1],[15.6,7.4],[8.4,5.2]])split(N,u,v,.05,{wide:.9,c:"8f8c85"});N.pipe([[2,3.4,.18],[N.L-1.6,3.4,.18]],.09,{colour:"77756f",sides:6});N.pipe([[2,3.75,.14],[N.L-1.6,3.75,.14]],.045,{colour:"8d6a50",sides:5});
    { // The steel frame at the mouth of the lane, 5 to 10 m up, and the stall under it (2023-03, by day 2022-04): grey-green canvas on a white bar.
      const X=front(100.45,-16.3,99.15,-16.3),st={colour:"8b8f92",sides:4,to:undefined},A=front(100.45,-15.3,98.35,-15.3),q=(a,b,c,d,e,g,o)=>A.box(a,b,c,d,e,g,{kind:"paint",small:true,...o});
      for(const u of [.05,X.L-.05])for(const w of [0,-1.5,-3])X.pipe([[u,5.2,w],[u,10.1,w]],.045,st);for(let v=5.2,k=0;v<10.2;v+=1.22,k++){for(const w of [0,-1.5,-3])X.pipe([[.05,v,w],[X.L-.05,v,w]],.035,st);for(const u of [.05,X.L-.05]){X.pipe([[u,v,0],[u,v,-3]],.035,st);if(v<9.5)X.pipe([[u,v+(k%2?1.22:0),0],[u,v+(k%2?0:1.22),-1.5]],.028,st);}if(v<9.5)X.pipe([[k%2?.05:X.L-.05,v,0],[k%2?X.L-.05:.05,v+1.22,0]],.03,st);}
      X.pipe([[X.L-.05,5.2,0],[.02,4.3,0]],.045,st);X.box(.1,X.L-.1,6.45,6.5,-3,0,{colour:"5d5e5c",kind:"grille",skip:"",small:true});for(const [u,v] of [[.65,6.5],[.65,7.75]])split(X,u,v,-1.2,{wide:.85,c:"a5a29a"});for(const u of [.2,.32,.5])X.pipe([[u,14,-3.3],[u,3,-3.3]],.04,{colour:"6d6a66",sides:5});
      A.awning(0,A.L,2.95,{reach:1.55,drop:.5,edge:.2,colour:"7d9488",scallop:true,arms:false,w:.02});A.pipe([[-.05,2.45,1.57],[A.L+.12,2.40,1.57]],.05,{colour:"e4e3dc",sides:7});for(const u of [.04,A.L-.04])A.pipe([[u,.02,.1],[u,2.9,.1]],.03,{colour:"6f716f",sides:5});
      A.plane(0,A.L,.02,2.9,-1.3,{kind:"goods",colour:"b7a78c",dirt:.95,light:.9});q(0,.06,.02,2.7,-1.3,.9,{colour:"3f7a5c",skip:""});q(.1,A.L-.15,.02,.8,-.1,.75,{colour:"7a6a55"});q(.1,A.L-.15,.8,.84,-.15,.8,{colour:"c9c2b0"});for(let i=0;i<13;i++){const u=.16+i*.14;q(u,u+.11,.84,.92+.16*rand(),.2+.25*rand(),.7,{colour:pick(["b3262c","d9b23c","2f5f8a","e6e0d2","3a7a52","2a2830"]),skip:"bu"});}
      A.pipe([[.05,2.28,.55],[A.L-.05,2.28,.55]],.018,{colour:"b9bab6",sides:4});for(let u=.14;u<A.L-.1;u+=.17){const h=.3+.35*rand();q(u,u+.13,2.26-h,2.26,.5,.6,{colour:pick(["b3262c","c94a3a","2c3e63","d8d2c2","7a3a5a","c9a33c","2a2a2e"]),kind:"cloth",skip:"bu"});}
      q(.75,1.15,2.5,2.58,-.3,.1,{kind:"lamp",colour:"fdfdf4",skip:""});A.papers([[.12,.42,1.2,1.6,"e8cf3a",5],[.5,.72,1.5,1.85,"efe9da",5]],-1.28);
      const E1=front(100.5,-15.0,100.5,-14.72);E1.papers([[.02,.27,1.55,2.05,"e8cf3a",5]],-.0);}

    // ---- Two storeys of brown stone piers: dark glass above, four openings below (to let in March 2023), the hotel door. ----
    const G=front(97.2,-14.75,72.2,-14.75),gaps=[[2.3,7.0],[8.9,12.7],[14.2,18.0],[19.7,23.5]],gh=[];
    gaps.forEach(([a,b],i)=>{gh.push(i===2?{u0:a,u1:b,v0:4.45,v1:6.8}:win(G,a,b,4.2,7.1,{panes:i?2:3,frame:"2a2826",glass:"15191a",deep:.6}));});
    G.sign(14.2,18,4.45,6.8,{w:-.05,deep:.15,ground:"e8eaec",side:"232323",glow:.8,px:40,draw:(c,w,h)=>{c.fillStyle="#f3c948";c.fillRect(0,0,w,h*.3);c.fillStyle="#3f8fc4";c.fillRect(w*.08,h*.42,w*.5,h*.1);c.fillStyle="#c84f43";c.fillRect(w*.08,h*.6,w*.36,h*.1);c.beginPath();c.arc(w*.8,h*.62,h*.18,0,7);c.fill();}});
    G.sign(1.9,7.2,2.75,4.05,{deep:.12,ground:"4a423a"});gh.push(G.shop(2.4,6.9,{top:2.7,type:"glass",room:"8b8478",goods:0,inside:1.4,lit:.35,frame:"3a3632",panes:4,deep:.7}));G.sign(3.6,5.6,1.0,1.8,{w:-.66,deep:.02,ground:"e6e6e2",px:40});
    const lease=(a,b)=>{G.sign(a,b,2.75,4.05,{w:.02,deep:.12,ground:"a4532c",draw:(c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,"#96472a");g.addColorStop(1,"#c98236");c.fillStyle=g;c.fillRect(0,0,w,h);c.fillStyle="rgba(230,180,90,.35)";for(let i=0;i<14;i++)for(let j=0;j<3;j++)if((i+j)%2)c.fillRect(i*w/14,h*(.7+j*.1),w/15,h*.08);},lines:[["旺舖招租",.36,.27,.27,"#f0dcae",{gap:.13,weight:700}],["SHOP FOR LEASE",.4,.6,.24,"#f0dcae",{latin:true,weight:700,fit:.7}]]});};
    lease(8.8,12.8);gh.push(G.shop(9.0,12.6,{top:2.65,type:"shutter",deep:.7,colour:"a79c8b"}));lease(19.6,23.6);gh.push(G.shop(19.8,23.4,{top:2.65,type:"shutter",deep:.7,colour:"8f7a66"}));
    // The door: a stone lintel with white letters, glass doors, a red carpet, a lion on each side, plaques on the piers.
    const e0=14.35,e1=17.85;gh.push(hall(G,e0,e1,.02,2.95,1.3,{wall:"8d8272",floor:"4d4540",ceiling:"3a3633",open:true,lamps:0}));hall(G,e0,e1,.02,2.95,6,{w:-1.3,wall:"a98f6a",floor:"6d5b4a",ceiling:"d8c9a4",end:"7a5b3b",lit:.9,lamps:4});
    G.plane(e0,e1,.02,2.95,-1.32,{kind:"glass",colour:"20262a",dirt:-1});for(const u of [e0+.04,e0+.85,(e0+e1)/2,e1-.85,e1-.04])G.box(u-.03,u+.03,.02,2.95,-1.35,-1.26,{kind:"metal",colour:"b9b4a8"});for(const d of [-.12,.12])G.pipe([[(e0+e1)/2+d,.7,-1.22],[(e0+e1)/2+d,1.9,-1.22]],.022,{colour:"d0d0cc",sides:6});
    G.sign(14.05,18.1,3.05,4.4,{w:0,deep:.06,ground:"8b7f6e",lines:[["帝國酒店",.6,.34,.32,"#f7f5ef",{gap:.14,serif:true,weight:700}],["IMPERIAL HOTEL",.57,.72,.27,"#f7f5ef",{latin:true,weight:700,fit:.62}]]});
    G.box(e0+.5,e1-.5,.02,.035,-1.2,1.1,{colour:"7e2230",kind:"cloth",skip:"b"});for(const u of [e0+.35,e1-.35]){G.box(u-.25,u+.25,.02,.5,-1.0,-.35,{colour:"9d978b",kind:"stone",small:true});G.box(u-.19,u+.19,.5,.95,-.95,-.45,{colour:"aaa498",kind:"stone",small:true});G.box(u-.16,u+.16,.95,1.3,-.8,-.36,{colour:"aaa498",kind:"stone",small:true});G.box(u-.1,u+.1,.5,.8,-.45,-.3,{colour:"aaa498",kind:"stone",small:true});}
    for(const u of [13.45,18.85])G.box(u-.33,u+.33,1.75,2.4,.45,.48,{colour:"9fb0a4",kind:"metal",dirt:.2,skip:"b"});
    G.wall(0,G.L,.02,7.35,gh,{colour:"978b78",kind:"stone",dirt:.5});for(const [a,b] of [[0,1.88],[7.22,8.78],[12.82,14.03],[18.12,19.58],[23.62,G.L]]){G.box(a,b,.02,7.35,0,.45,{colour:STONE,kind:"stone",dirt:.45,skip:"bu"});G.box(a,b,.02,.35,.45,.48,{colour:"5c544a",kind:"stone",skip:"b"});}G.box(0,G.L,.02,.35,0,.03,{colour:"5c544a",kind:"stone",skip:"b"});for(let i=0;i<9;i++)G.box(1+i*2.8,1.2+i*2.8,7.3,7.35,.2,.4,{kind:"lamp",colour:"fff0cf",small:true});G.foot();
  }

  { // ==== 金冠大廈 66–70（2022-08、2017-06；店面 2020-06、2022-07）。十二層粉紅色住宅挑出平台 1.4 米，每層 2.99 米，加拿分道轉角是圓的。 ====
    const PINK="c8b0ad",JOINT="a68a86",low=15.6,top=51.5,each=2.99,sill=k=>low+.98+k*each,H=1.42,X=-14.1,Y=258.2,r=4;
    const A=front(290.35,X,Y+r,X),B=front(Y,X-r,258.0,-48.2),arc=range(5,i=>{const p=a=>[Y+r-r*Math.sin(a),X-r+r*Math.cos(a)],q=Math.PI/2/5;return front(...p(i*q),...p((i+1)*q));});
    const FR=["d6d5ce","c9c6bc","4a4644","3b3937","a9b0a8","dedcd4"],CL=["b8c4bd","9fb0a6","d0c8b6","8a9a94","c9b9ae"];
    const row=(F,k,parts)=>{const v=sill(k),holes=[];for(const [a,b,n] of parts){const f=pick(FR),dark=f<"5";holes.push(win(F,a,b,v,v+H,{cut:range(n-1,i=>(i+1)/n),frame:f,top:rand()<.5?.3:0,glass:dark?"17191a":pick(["2c3a39","343c3c","26302f"]),curtain:!dark&&rand()<.65?pick(CL):null,deep:.16,open:rand()<.4}));}return holes;};
    // A strip between two rust-coloured joints: its windows run almost from side to side, each strip divided its own way.
    const strip=(F,u0,u1)=>{const all=[];for(let k=0;k<12;k++){const v=sill(k),q=rand(),a=u0+.3,b=u1-.25,W=b-a,m=a+W*(.35+.3*rand());all.push(...row(F,k,q<.45?[[a,b,Math.round(W/.62)]]:[[a,m-.2,Math.max(2,Math.round((m-a)/.65))],[m+.25,b,Math.max(2,Math.round((b-m)/.65))]]));
        if(rand()<.62)F.box(u0+.12,u1-.1,v+H+.04,v+H+.12,0,.3+.25*rand(),{colour:pick(["6a4a42","54433e","8b685e"]),kind:"metal",dirt:.7});F.box(u0+.15,u1-.15,v-.38,v-.33,0,.06,{colour:"ab918d",small:true,skip:"blr"});
        const racks=rand();if(racks<.22)for(let i=0,n=3+Math.floor(rand()*4);i<n;i++)split(F,a+.5+i*.92,v-.72);else for(let i=0,n=1+Math.floor(rand()*3);i<n;i++)(rand()<.35?split:unit)(F,a+.5+(W-1)*(i+rand()*.6)/n,rand()<.5?v-.66:v+.55);
        if(rand()<.08){const p=a+rand()*(W-2.2);for(const h of [0,.45,.9,1.35])F.pipe([[p,v+h,.05],[p,v+h,.85],[p+1.8,v+h,.85],[p+1.8,v+h,.05]],.018,{colour:"8e9a92",sides:3});F.box(p,p+1.8,v-.05,v,0,.85,{colour:"77756d",kind:"metal",small:true});}}
      F.wall(u0,u1,low,top,all,{colour:PINK,dirt:.85});F.box(u0-.09,u0+.09,low,top,0,.12,{colour:JOINT,dirt:.8});F.pipe([[u0+.2,top-.3,.09],[u0+.2,low+.1,.09]],.05,{colour:"bfa5a1",sides:5});if(rand()<.6)F.patch(u0+.4,u0+2.4,low+8*rand(),low+20,"a98d88");};
    for(let i=0;i<4;i++)strip(A,i*A.L/4,(i+1)*A.L/4);for(let i=0;i<5;i++)strip(B,i*B.L/5,(i+1)*B.L/5);
    for(const [i,F] of arc.entries()){F.wall(0,F.L,low,top,range(12,k=>win(F,.02,F.L-.02,sill(k),sill(k)+H,{panes:2,frame:"d6d5ce",glass:pick(["2c3a39","343c3c"]),curtain:(k*7)%5<3?CL[k%5]:null,drawn:[0,1],deep:.16,top:k%3?0:.3})),{colour:PINK,dirt:.8});for(let k=0;k<12;k++){F.box(-.02,F.L+.02,sill(k)-.4,sill(k)-.34,0,.07,{colour:"ab918d",small:true,skip:"blr"});if(k%4!==1)F.box(-.03,F.L+.03,sill(k)+H+.04,sill(k)+H+.12,0,.3,{colour:"6a4a42",kind:"metal"});}if(i===2)for(const k of [1,4,6,9])unit(F,.6,sill(k)+.5);}
    // Under the overhang: a pale soffit on beams; on the roof a tin edge, a parapet, plants.
    A.box(0,A.L,low-.02,low,-1.45,0,{colour:"c9bdb2",skip:"tbflr",light:1.1});B.box(0,B.L,low-.02,low,-1.3,0,{colour:"c9bdb2",skip:"tbflr",light:1.1});for(const F of arc)F.box(-.4,F.L+.4,low-.02,low,-3,0,{colour:"c9bdb2",skip:"tbflr",light:1.1});
    for(let u=.4;u<A.L;u+=3.4)A.slab([[u,low-.75],[u+.35,low-.75],[u+.35,low],[u,low]],-1.4,-.7,{colour:"bfae9f"});for(let u=.4;u<A.L;u+=3.4)A.box(u,u+.35,low-.35,low,-1.4,-.08,{colour:"bfae9f"});
    for(const F of [A,B,...arc]){F.box(-.02,F.L+.02,top-.02,top+.05,-1.6,.3,{colour:"4d4643",kind:"metal",dirt:.8});F.box(-.02,F.L+.02,top,top+.95,-1.5,-1.3,{colour:"b89f9b",dirt:.8,skip:""});}for(let u=2;u<A.L-2;u+=2.7)A.leaves(u,u+1.4,top+.9,-1.3,{high:.7,wide:.5,n:16});
    front(290.35,-15.5,290.35,X).plane(0,1.4,low,top,0,{colour:PINK});front(290.4,-48,290.4,-15.5,{out:.06}).wall(0,32.5,40,top,[],{colour:PINK,dirt:.6});   // the plain north end above its neighbour

    // ---- Three storeys of podium. A gradient board in the bank's green and blue round the corner, panels and a screen at the north end. ----
    const P=front(290.35,-15.45,260.8,-15.25),K=front(260.8,-15.25,258.8,-16.95),R=front(258.8,-16.95,258.4,-48.2),GREY="86837d",ph=[],rh=[];
    const wash=(dx,words,fit)=>({draw:(c,w,h)=>{const g=c.createLinearGradient(0,0,w,dx?0:h);g.addColorStop(dx?1:0,"#155f8c");g.addColorStop(.55,"#1f7f86");g.addColorStop(dx?0:1,"#3f9b45");c.fillStyle=g;c.fillRect(0,0,w,h);},lines:words?[["Standard",.5,.4,.2,"#e8f1ee",{latin:true,fit}],["Chartered",.5,.63,.2,"#e8f1ee",{latin:true,fit}]]:[]});
    P.sign(.25,6.5,5.1,14.6,{w:.02,deep:.12,ground:"1f7f86",side:"17496a",px:26,draw:(c,w,h)=>{const g=c.createLinearGradient(0,h,w*.7,0);g.addColorStop(0,"#4fae3a");g.addColorStop(.35,"#2b8f63");g.addColorStop(.7,"#12557f");g.addColorStop(1,"#143f63");c.fillStyle=g;c.fillRect(0,0,w,h);c.fillStyle="rgba(10,30,40,.5)";for(let i=1;i<4;i++)c.fillRect(w*i/4,0,1.5,h);for(let i=1;i<7;i++)c.fillRect(0,h*i/7,w,1.5);}});
    // the screen: what it shows changes, so only rows of short bars in its colours
    P.sign(.35,6.2,8.0,13.1,{w:.16,deep:.12,ground:"0c0f12",px:32,glow:.7,draw:(c,w,h)=>{for(let j=0;j<9;j++){let x=w*.05;while(x<w*.86){const l=w*(.07+.1*((j*37+x*13)%7)/7);c.fillStyle=(j*5+Math.round(x))%7===0?"#58b947":(j*3+Math.round(x))%9===1?"#2f86c5":"#eef2f2";c.fillRect(x,h*(.07+j*.1),l,h*.045);x+=l+w*.03;}}}});
    P.sign(10.2,P.L+.1,5.2,11.7,{w:.05,deep:.45,side:"17496a",px:24,...wash(0,true,.4)});K.sign(-.25,K.L+.25,5.2,11.7,{w:.2,deep:.42,side:"17496a",px:24,...wash(1)});R.sign(-.1,7.4,5.2,11.7,{w:.05,deep:.45,side:"17496a",px:30,...wash(0,true,.5)});
    for(let i=0;i<6;i++){const u=9.3+i*3.4;ph.push(win(P,u,Math.min(P.L-.3,u+2.7),12.5,14.3,{panes:3,frame:"55534e",glass:"1d2224",deep:.35}));if(i%2===0)P.box(u+.6,u+.9,13.9,13.95,-.3,-.1,{kind:"lamp",colour:"fff3d6",small:true});}
    P.wall(0,P.L,4.9,low,ph,{colour:GREY,kind:"stone",dirt:.6});K.wall(0,K.L,4.9,low,[win(K,.4,K.L-.4,12.5,14.3,{panes:2,frame:"55534e",glass:"1d2224"})],{colour:GREY,kind:"stone",dirt:.6});ph.length=0;
    // Ground floor from the north: a dark shop (its name is not legible), the bank, the stair to the flats, the jeweller.
    ph.push(P.shop(.6,6.3,{top:2.95,type:"glass",frame:"1c1b1a",room:"8a6038",goods:.55,sells:"goods",inside:2.2,lit:1.1,panes:4}));P.sign(.2,6.9,3.1,4.75,{w:.02,deep:.3,ground:"1e1d1c"});P.slope(.2,6.9,4.75,.95,5.0,.05,{colour:"2f2f30",kind:"metal"});
    ph.push(P.shop(8.0,16.6,{top:3.0,type:"glass",frame:"9fa5a6",room:"b9c8cc",goods:0,inside:1.4,lit:.8,panes:5}));P.sign(7.4,17.2,3.2,4.5,{w:.02,deep:.35,side:"2c9152",glow:.4,draw:(c,w,h)=>{const g=c.createLinearGradient(0,0,w,0);g.addColorStop(0,"#48a83e");g.addColorStop(.5,"#1c7c86");g.addColorStop(1,"#17669c");c.fillStyle=g;c.fillRect(0,0,w,h);},lines:[["Standard Chartered",.36,.5,.52,"#f3f7f6",{latin:true,fit:.62}]]});P.sign(9.9,11.3,1.0,2.5,{w:-.2,deep:.03,ground:"2a7fa6",glow:.4,px:40});
    ph.push(hall(P,18.3,20.8,.02,2.75,7,{wall:"cfc6b6",floor:"8a7d6c",end:"8d8272",lit:.95,lamps:3}));P.sign(17.5,21.5,3.0,4.0,{w:.02,deep:.1,ground:"b9ab98",lines:[["金冠大廈",.5,.34,.42,"#6b4b1f",{gap:.13,serif:true,weight:700}],["GOLDEN CROWN COURT",.5,.76,.24,"#6b4b1f",{latin:true,fit:.8}]]});for(const u of [18.5,19.65,20.6])P.pipe([[u,.02,-.4],[u,2.7,-.4]],.02,{colour:"b7b2a4",sides:5});
    const gold="#e9b51e",crown=(F,a,b,o)=>{F.box(a,b,3.35,4.95,0,.42,{colour:"9b978e",kind:"pebble",dirt:.15,skip:"b"});F.box(a,b,2.95,3.35,0,.5,{colour:"5b3a33",kind:"metal",dirt:.2,skip:"b"});F.box(a,b,4.95,5.1,0,.85,{colour:"4a3029",kind:"metal"});for(let u=a+.4;u<b-.2;u+=.8){F.box(u-.07,u+.07,4.92,4.95,.6,.75,{kind:"lamp",colour:"ffe7b4",small:true});F.box(u-.07,u+.07,2.93,2.95,.2,.34,{kind:"lamp",colour:"fff1d0",small:true});}
      F.sign(a+o.at,a+o.at+4.6,3.75,4.9,{w:.42,deep:.05,ground:null,px:90,glow:.45,lines:[["老鳳祥銀樓",.5,.5,.84,gold,{kai:true,gap:.2,weight:700,shade:"#7a5410"}]]});F.sign(a+o.at+.6,a+o.at+4,3.42,3.74,{w:.42,deep:.03,ground:null,px:110,lines:[["创始于清道光廿八年(1848)",.5,.5,.72,"#8a6a2a",{fit:.8}]]});F.sign(a+.8,b-.8,2.98,3.32,{w:.5,deep:.03,ground:null,px:100,glow:.3,lines:[["LAO   FENG   XIANG   JEWELLERY",.5,.5,.72,"#e8e8e6",{latin:true,serif:true,fit:.7}]]});};
    crown(P,21.7,P.L+.1,{at:2.3});crown(R,-.05,7.2,{at:.6});K.box(-.2,K.L+.2,3.35,4.95,.05,.42,{colour:"9b978e",kind:"pebble",dirt:.15,skip:"b"});K.box(-.25,K.L+.25,2.95,3.35,.05,.5,{colour:"5b3a33",kind:"metal",skip:"b"});K.box(-.35,K.L+.35,4.95,5.1,.05,.85,{colour:"4a3029",kind:"metal"});
    const j0=22.3;ph.push(jewels(P,j0,j0+2.1,.95,2.9,{back:"e2d8c2"}),hall(P,j0+2.3,j0+4.4,.3,2.9,6,{wall:"e6dcc6",floor:"cfc4b0",end:"b99a5e",lit:1.4,lamps:4}),jewels(P,j0+4.6,j0+6.2,.95,2.9,{back:"e2d8c2"}));
    P.box(j0+3.2,j0+4.2,.3,1.1,-3.6,-3,{colour:"5a4028",kind:"paint",small:true});P.sign(j0+6.45,P.L-.05,.5,2.85,{w:.02,deep:.08,ground:"f1efe8",side:"3a2a24",glow:.6,px:60,draw:(c,w,h)=>{c.lineWidth=w*.07;c.strokeStyle="#b9bcbc";c.beginPath();c.arc(w*.5,h*.42,w*.24,0,7);c.stroke();for(const [x,y,k] of [[.4,.3,"#1f8a55"],[.62,.33,"#2f55a5"],[.45,.42,"#c22f4f"]]){c.fillStyle=k;c.beginPath();c.arc(w*x,h*y,w*.11,0,7);c.fill();}}});
    for(const [a,b] of [[j0,j0+2.1],[j0+4.6,j0+6.2]]){P.box(a,b,.02,.95,.0,.06,{colour:"17171a",kind:"stone",skip:"b"});for(const u of [a,b])P.box(u-.05,u+.05,.3,2.92,-.02,.08,{colour:"b08a45",kind:"metal"});}P.box(j0+2.2,j0+4.5,.02,.16,-.2,.45,{colour:"1b1b1d",kind:"stone"});P.box(j0+2.2,j0+4.5,.02,.3,-.2,.12,{colour:"1b1b1d",kind:"stone"});
    P.wall(0,P.L,.02,4.95,ph,{colour:"6e6a63",kind:"stone",dirt:.5});P.plane(21.7,j0,.02,2.95,.02,{kind:"slats",colour:"6a453a"});K.wall(0,K.L,.02,4.95,[],{colour:"4f342c",kind:"metal",dirt:.2});for(let u=.15;u<K.L-.1;u+=.16)K.box(u,u+.08,.1,2.95,0,.07,{colour:"6a453a",kind:"metal",small:true,skip:"btu"});
    // Carnarvon Road: the jeweller's shutter with its words, louvres and hooded openings above, plain fronts further in.
    rh.push(R.shop(.5,6.9,{top:2.9,type:"shutter",colour:"26262b"}));R.sign(1.0,4.2,1.0,2.6,{w:-.1,deep:.02,ground:null,px:60,lines:[["百年老鳳祥",.45,.28,.34,"#b9a05c",{gap:.17}],["經典新時尚",.55,.74,.34,"#b9a05c",{gap:.17}]]});
    for(let u=9.2;u<R.L-3;u+=4.4){rh.push(R.shop(u,u+3.6,{top:2.8,type:rand()<.5?"shutter":"open",colour:"8f8d86",goods:.7,sells:"goods",inside:2.2}));R.sign(u-.1,u+3.7,2.95,3.8,{ground:pick(["3a3f46","6b2b26","2f4438","b8a987"]),deep:.2});}
    for(let i=0;i<5;i++){const u=7.9+i*4.4;rh.push(win(R,u,u+1.5,5.6,7.0,{panes:2,frame:"6d6f6e",glass:"3f4a4a"}),win(R,u+1.9,u+3.4,5.6,7.0,{panes:2,frame:"6d6f6e",glass:"3f4a4a"}));for(const v of [7.9,10.1])for(const a of [u,u+1.9]){rh.push({u0:a,u1:a+1.5,v0:v,v1:v+1.4,deep:.12});R.plane(a,a+1.5,v,v+1.4,-.12,{kind:"grille",colour:"5d5f5e",uv:[[0,0],[1.5,0],[1.5,1.4],[0,1.4]]});}}
    for(let u=.8;u<R.L-3;u+=2.6){rh.push(win(R,u,u+1.7,12.6,14.1,{panes:2,frame:"3b3b3a",glass:"16191a"}));if(u<13)R.slope(u-.1,u+1.8,13.0,.75,14.25,.05,{colour:"2b2b2a",kind:"cloth"});}
    R.wall(0,R.L,.02,low,rh,{colour:"77756f",dirt:.8});P.foot();K.foot();R.foot();
  }

  { // ==== 彌敦道26號（2023-01 日夜；2022-04 北牆）。弧形玻璃塔樓：13–33 米是密的深色百葉，33–56 米是藍玻璃，再上面又是密的橫條；平台被圍板包着。 ====
    const top=109,ring=[[65.5,-14.4],[62.9,-14.5],[59.6,-15.0],[56.5,-16.0],[53.7,-17.4],[51.1,-19.2],[48.8,-21.5],[46.8,-24.0],[45.2,-26.8],[44.0,-29.8],[43.3,-32.9],[43.1,-36.1],[43.3,-39.3]];
    const unitv=(a,b)=>{const x=b[0]-a[0],y=b[1]-a[1],l=Math.hypot(x,y);return [y/l,-x/l];},out=ring.map((p,i)=>{const a=unitv(ring[Math.max(0,i-1)],ring[Math.max(1,i)]),b=unitv(ring[Math.min(i,11)],ring[Math.min(i+1,12)]),n=[a[0]+b[0],a[1]+b[1]],l=Math.hypot(...n);return [p[0]+n[0]/l*.75,p[1]+n[1]/l*.75];});
    const skin=ring.slice(1).map((_,i)=>front(...out[i],...out[i+1]));
    const bands=[...range(24,i=>[13.6+i*.82,.2,.38,"b3aca2"]),...range(17,i=>[34.1+i*1.3,.26,.5,"9ba0a2"]),...range(3,i=>[56.1+i*.75,.3,.55,"b79a68"]),...range(46,i=>[58.6+i*1.1,.32,.52,"9c9a94"])];
    skin.forEach((F,n)=>{const L=F.L;
      F.plane(0,L,13.2,33.4,0,{kind:"grille",colour:"5f5248",uv:[[0,0],[L*.3,0],[L*.3,6],[0,6]]});for(let v=33.4;v<56;v+=3.77)for(let i=0;i<2;i++)F.plane(L*i/2,L*(i+1)/2,v,Math.min(56,v+3.77),0,{kind:"glass",colour:pick(["5f7f93","557487","6a8a9c"]),uv:[[0,0],[1.6,0],[1.6,3.8],[0,3.8]]});
      F.plane(0,L,56,58.2,0,{colour:"6b5a40",kind:"metal"});for(let v=58.2;v<top;v+=8.47)F.plane(0,L,v,Math.min(top,v+8.47),0,{kind:"glass",colour:"47565f",uv:[[0,0],[L,0],[L,8.5],[0,8.5]]});
      for(const [v,h,w,c] of bands)F.box(-w*.12,L+w*.12,v,v+h,0,w,{colour:c,kind:"metal",dirt:.25,skip:"blr"});F.plane(L*.5-.03,L*.5+.03,33.4,56,.03,{kind:"metal",colour:"39434a",small:true});F.plane(-.03,.05,33.4,56,.03,{kind:"metal",colour:"39434a",small:true});
      F.box(0,L,top-.05,top+.6,-1.2,.5,{colour:"8f908c",kind:"metal"});F.box(0,L,13.05,13.12,-1.6,0,{colour:"6d6a64",skip:"tblr"});if(n>7)for(let k=0;k<9;k++)F.box(0,L,61+k*4.1,61.35+k*4.1,0,2.3,{colour:"a7a9a7",dirt:.4,skip:"b"});});
    // Where the curve ends, its bands turn back to a flat strip of glass; then a strip of pale tiles and the tiled north wall.
    const [a0,b0]=out[0];{const Z=front(a0,-14.4,a0,b0);Z.plane(0,Z.L,13.2,33.4,.0,{colour:"4b423b",kind:"metal"});Z.plane(0,Z.L,33.4,top,0,{kind:"glass",colour:"4d6470",uv:[[0,0],[.8,0],[.8,70],[0,70]]});for(const [v,h,w,c] of bands)Z.box(0,Z.L+w*.9,v,v+h,0,.3,{colour:c,kind:"metal",dirt:.3,skip:"b"});}
    const T=front(68.9,-14.2,a0,-14.2),N=front(68.95,-43.9,68.9,-14.2);
    T.plane(1.3,T.L,33.4,top,0,{kind:"glass",colour:"5f7f8c",uv:[[0,0],[1.6,0],[1.6,75],[0,75]]});T.plane(1.3,T.L,13.2,33.4,0,{kind:"grille",colour:"5a4e45"});for(let v=34.1;v<top;v+=1.3)T.box(1.3,T.L,v,v+.06,0,.08,{colour:"dfe2e2",kind:"metal",small:true,skip:"blr"});
    T.box(-.03,1.32,0,111,-.4,.22,{colour:"d0cec6",dirt:.35,skip:"b"});for(let v=3;v<111;v+=1.8)T.plane(0,1.32,v,v+.03,.226,{colour:"8f8d86",small:true});
    N.wall(N.L-10.5,N.L,0,111,[],{colour:"c3c5c4",kind:"panel",dirt:.35});for(let v=1.8;v<111;v+=1.8)N.plane(N.L-10.5,N.L,v,v+.035,.006,{colour:"8b8e8f",small:true});for(let u=N.L-9;u<N.L;u+=1.5)N.plane(u,u+.03,0,111,.006,{colour:"8b8e8f",small:true});
    N.plane(N.L-11.3,N.L-10.5,0,111,-.02,{colour:"24282d",kind:"metal"});N.wall(0,N.L-11.3,0,111,[],{colour:"8d9092",dirt:.8});for(let v=16;v<104;v+=3.9)for(const u of [6.2,11.4])N.plane(u+(Math.round(v)%2)*.8,u+.35+(Math.round(v)%2)*.8,v,v+1.7,.01,{colour:"4b5054",kind:"metal",small:true});
    // The sign at the top of the back edge changes: plain blue with an orange foot. A steel frame stands on the roof.
    N.box(-.6,.5,62,113,-.3,.9,{colour:"1f55a8",kind:"metal",skip:"b"});N.box(-.61,.51,62,78,-.31,.91,{colour:"c8682c",kind:"metal",skip:"b"});N.box(0,N.L,110.95,111.1,-1.2,.05,{colour:"9b9c99"});
    const fr={colour:"2e3033",sides:4},cx=[[3.2,-1.5],[3.2,-6],[.5,-1.5],[.5,-6]];for(const [u,w] of cx)T.pipe([[u,109,w],[u,117,w]],.13,fr);for(const v of [111.6,114.3,117])T.pipe([[.5,v,-1.5],[3.2,v,-1.5],[3.2,v,-6],[.5,v,-6],[.5,v,-1.5]],.1,fr);for(const v of [109,111.7,114.3])for(const w of [-1.5,-6]){T.pipe([[.5,v,w],[3.2,v+2.7,w]],.08,fr);}for(const v of [109,111.7,114.3])for(const u of [.5,3.2])T.pipe([[u,v,-1.5],[u,v+2.7,-6]],.08,fr);

    // ---- The hoarding round the podium (January 2023): off-white with a line drawing, a yellow band, corrugated sheets at the foot. ----
    const H=front(68.55,-13.72,31.7,-13.62),K=front(31.7,-13.62,32.05,-44.3),hi=13.2;
    const branch=(c,w,h,flip)=>{const g=v=>flip?w-v:v;c.strokeStyle="#a9aba6";c.lineWidth=2.2;c.lineCap="round";c.beginPath();c.moveTo(g(w*.02),h*.72);c.bezierCurveTo(g(w*.12),h*.5,g(w*.2),h*.62,g(w*.3),h*.34);c.bezierCurveTo(g(w*.4),h*.1,g(w*.52),h*.3,g(w*.6),h*.42);c.moveTo(g(w*.3),h*.34);c.bezierCurveTo(g(w*.36),h*.5,g(w*.42),h*.42,g(w*.46),h*.6);c.moveTo(g(w*.16),h*.56);c.lineTo(g(w*.21),h*.86);c.moveTo(g(w*.52),h*.24);c.bezierCurveTo(g(w*.62),h*.02,g(w*.72),h*.2,g(w*.8),h*.1);c.stroke();
      c.lineWidth=1.4;for(const [x,y] of [[.21,.86],[.46,.62],[.68,.12]]){c.strokeRect(g(w*x)-h*.07,h*y,h*.14,h*.17);c.beginPath();c.arc(g(w*x),h*y,h*.07,Math.PI,0);c.stroke();}
      for(const [x,y] of [[.35,.28],[.56,.3]]){c.fillStyle="#7fb1b8";c.beginPath();c.moveTo(g(w*x),h*y);c.quadraticCurveTo(g(w*(x+.01)),h*(y-.1),g(w*(x+.022)),h*(y-.03));c.quadraticCurveTo(g(w*(x+.012)),h*(y+.03),g(w*x),h*y);c.fill();}};
    for(const [F,at] of [[H,26.2],[K,.9]]){F.sign(0,F.L,6.4,hi,{w:0,deep:.05,ground:"e3e3de",px:15,draw:(c,w,h)=>branch(c,w,h,F===K)});F.box(0,F.L,2.8,6.4,-.1,.05,{colour:"e6cd78",kind:"paint",dirt:.1,skip:"b"});F.box(0,F.L,.02,2.8,-.1,.03,{colour:"dcdcd8",kind:"metal",dirt:.4,skip:"b"});for(let u=.15;u<F.L;u+=.3)F.box(u,u+.13,.04,2.8,.03,.07,{colour:"d2d3d0",kind:"metal",small:true,skip:"btu"});
      F.box(0,F.L,hi,hi+.06,-.35,.07,{colour:"b9bab6",kind:"metal"});F.sign(at,at+2,6.3,8.6,{w:.05,deep:.02,ground:null,px:60,lines:[["26",.5,.5,.95,"#3f4240",{latin:true,weight:300,fit:.9}]]});F.sign(at+2.1,at+8,6.7,7.7,{w:.05,deep:.02,ground:null,px:60,lines:[["NATHAN ROAD",.5,.5,.72,"#3f4240",{latin:true,weight:400,fit:.95}]]});
      F.pipe([[0,hi+1,-.3],[F.L,hi+1,-.3]],.03,{colour:"8f918e",sides:4});for(let u=.1;u<F.L;u+=2.4)F.pipe([[u,hi,-.3],[u,hi+1,-.3]],.025,{colour:"8f918e",sides:4});for(let u=2;u<F.L;u+=5){F.pipe([[u,hi,-.1],[u,hi+.5,.9]],.025,{colour:"77797a",sides:4});F.box(u-.2,u+.2,hi+.42,hi+.62,.8,1.05,{colour:"3f4244",kind:"metal",small:true});}F.foot();}
    front(68.55,-14.6,68.55,-13.72).box(0,.88,.02,hi,-.1,0,{colour:"dcdcd8",kind:"metal",skip:"b"});H.box(0,20.6,hi-.25,hi-.1,-4.7,-.05,{colour:"8a8a86",skip:"b"});
  }
}};
