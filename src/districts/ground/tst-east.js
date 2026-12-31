// 彌敦道東側南段：彌敦道26號至金冠大廈（重慶大廈和美麗都大廈是地標，不在這裏）。逐幢照有日期的照片做，出處見 studio/districts/tst.md。
// s 由 (13, 200) 起沿彌敦道向北，d 向西為正。招牌只寫照片拍到的字。
(window.HK_TST_SIDES??={}).east={
cuts:[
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
