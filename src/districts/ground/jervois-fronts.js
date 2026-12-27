// The fronts of Jervois Street, one by one, from the photographs listed in studio/districts/jervois.md.
// Lettering is only what a photograph shows; where a sign is hidden or unreadable the board stays blank.
// s runs from Morrison Street, d is positive on the odd side. Where two photographs differ the newer wins.
(window.HK_STREET_FRONTS??={})["jervois"]={origin:[-43,-49],along:[.6901,.7237],
// Walls that are drawn here instead of by blocks.js: left and right end as [s, d, s, d], and how far up if not all the way.
cuts:[[7.4,5.7,14.5,5.1],[14.5,5.1,23.1,7],[23.7,4.3,35.7,3],[36.3,3,40.4,3.4],[40.4,3.4,44.2,4.6],[44.5,3.7,53,2.8],[61.7,2.5,78.3,2.4],
  [18.3,-7.1,1.3,-5],[26.2,-8,18.3,-7.1],[37.4,-9.1,26.2,-8],[72.1,-10.5,68.2,-10.5],[77.4,-10.6,72.1,-10.5],[88.2,-10.7,77.4,-10.6],[-14.5,-12.4,-20.1,12],
  [-1.5,6.5,7.2,5.8,4.7],[53,4.2,60.8,5.8,4.6],[60.4,-10.5,39.5,-9.1,6.2],[68.2,-10.5,60.5,-10.5,6.6],[102.9,-6.8,97.9,-8,4.75],[97.9,-8,97.9,-23.2,4.75]],
make({front,street,odd,even,mid,letter,rand}){
  const range=(n,f)=>Array.from({length:n},(_,i)=>f(i)),pick=a=>a[Math.floor(rand()*a.length)];
  const KAI={kai:true},LATIN={latin:true};
  const parapet=(F,h,c,o)=>F.box(0,F.L,h,h+1.1,-.2,.06,{colour:c,dirt:.8,...o});

  // ==== Odd side, from Morrison Street eastwards. ====
  { // The corner tower: only its two shops are drawn here (2023-05).
    const F=front(-1.4,6.5,7.2,5.8,{out:.24}),c="6b6a66";
    const a=F.shop(.3,3.7,{top:2.7,type:"open",goods:.95,room:"b9b49a",inside:.22,floor:"5a564e"}),b=F.shop(4.1,7.9,{top:3.0,type:"shutter",c:"8f8a80",colour:"8b867c"});
    F.wall(0,F.L,0,4.7,[a,b],{colour:c,kind:"tile"});F.box(0,F.L,4.7,4.8,-.24,0,{colour:"3a3a38",kind:"metal"});
    F.sign(.3,3.8,2.85,3.75,{ground:"6c7a4e",edge:"c9b56a"});F.awning(.1,3.9,3.1,{reach:1.5,drop:.55,colour:"24573f",scallop:false});
    F.sign(4.0,8.0,3.15,4.4,{ground:"242322",draw:(x,w,h)=>{x.fillStyle="#5a211c";x.fillRect(w*.10,h*.2,w*.42,h*.6);x.strokeStyle="#b08a45";x.lineWidth=3;x.strokeRect(w*.12,h*.25,w*.38,h*.5);}});
    F.blade(4.2,3.5,4.6,{reach:1.0,ground:"f0efe9",draw:(x,w,h)=>{x.fillStyle="#333";for(let i=0;i<6;i++)x.fillRect(w*.15,h*(.14+.13*i),w*(.7-.08*(i%3)),h*.05);}});
    F.foot();for(let i=0;i<5;i++)F.box(.5+i*.62,1.0+i*.62,.02,.35+.25*rand(),.05,.5,{colour:pick(["4e7a35","b8512f","d0a53a","7b3f73"]),kind:"plaster",small:true});
  }
  { // 121–123: cream tong lau, a stair in the middle, bays from the third floor up (2023-05, 2026-12).
    const F=front(7.4,5.7,14.5,5.1),h=25.4,wall="dcc893",o={colour:wall,dirt:.62},holes=[],lv=k=>4.55+k*2.98,frame="c5c3b8",L=F.L;
    const left=F.shop(.12,2.72,{top:2.95,type:"glass",panes:2,frame:"9b7443",room:"e2c18c",goods:0,lit:1,floor:"8a7b66"}),door=F.gate(3.05,3.8,{top:2.45,colour:"232323",behind:"3a332b"}),right=F.shop(4.55,6.6,{top:2.55,type:"glass",panes:2,frame:"8a4a2c",room:"c9c6bd",goods:0,sill:.32});
    holes.push(left,door,right);
    for(let k=0;k<7;k++){
      const v=lv(k);holes.push(F.window(3.08,3.72,v-1.0+(k?0:.35),v+.15+(k?0:.35),{panes:2,frame:"d6d4c8",curtain:null}));
      if(k<2){
        holes.push(F.window(.62,2.25,v+.55,v+2.05,{panes:3,top:.3,frame,curtain:"b9b5a8"}),F.window(4.55,6.1,v+.55,v+2.05,{panes:3,top:.3,frame,curtain:"9b978c"}));
        for(const [a,b] of [[.45,2.4],[4.38,6.3]]){F.box(a,b,v+2.1,v+2.2,0,.32,o);F.box(a+.1,b-.1,v+.45,v+.55,0,.12,o);}
      }else for(const [a,b] of [[.32,2.8],[4.15,6.92]]){
        // The bay: a box .85 m deep on a sloping foot, glazed across its front.
        const g=F.window(a+.12,b-.12,v+.85,v+2.35,{w:.85,panes:4,top:.28,frame,curtain:pick([null,"c7c2b2","a7a294","8f958f"]),deep:.1});
        F.wall(a,b,v+.1,v+2.75,[g],{...o,w:.85});for(const [x,n] of [[a,"r"],[b,"l"]])F.box(Math.min(x,x),x+1e-3,v+.1,v+2.75,0,.85,{...o,skip:"bft"+n});
        F.box(a,b,v+2.72,v+2.8,0,.93,o);
        F.slope(a,b,v-.55,.05,v+.1,.85,{...o,light:.72});
      }
      if(k!==1&&k!==4)F.ac(k%2?1.0:1.9,v+(k<2?1.6:1.75),{type:"window",w:k<2?0:.85,wide:.62});
      if(k!==0)F.ac(k%3?5.2:5.9,v+(k<2?1.62:1.78),{type:"window",w:k<2?0:.85,wide:.62});
    }
    F.wall(0,L,0,h,holes,o);parapet(F,h,wall,o);
    F.ac(2.2,5.05);F.ac(6.55,5.0,{wide:.72});F.ac(6.35,8.3,{wide:.74});
    F.pipe([[2.98,h,.07],[2.98,3.2,.07]],.055,{colour:"cdb987"});F.pipe([[4.0,h-3,.06],[4.0,4.4,.06],[4.4,4.2,.06],[4.4,.1,.06]],.04,{colour:"cdb987"});F.pipe([[L-.12,h,.08],[L-.12,0,.08]],.06,{colour:"b7ae98"});
    F.pipe([[2.45,5.6,.1],[2.75,5.1,.09],[2.8,4.6,.09],[6.9,4.45,.1]],.018,{colour:"e4e0d2",sides:4});
    F.patch(L-.75,L,5,h,"a39c8e");F.patch(2.75,4.45,3.0,4.3,"8f8a7f");F.patch(0,.5,8,20,"b3a98e");
    F.sign(.05,2.82,3.1,4.85,{ground:"8a5526",side:"6f421c",deep:.34,glow:.12,lines:[["腸粉皇茶餐廳",.5,.36,.46,"#f7c51e",{weight:900,shade:"#4b2c10"}],["麵飯",.78,.75,.27,"#f7c51e",{weight:900,gap:.18}]]});
    F.box(.05,2.82,2.98,3.1,0,.42,{kind:"lamp",colour:"ffe9b8"});
    F.notices(.14,.62,.4,2.5,7,-.2);F.notices(2.1,2.72,.4,2.6,9,-.2);F.sign(3.86,4.02,.9,2.4,{ground:"b5241d",deep:.02});F.sign(3.3,3.52,1.35,1.9,{w:-.28,ground:"b5241d",deep:.01});
    F.sign(3.2,3.6,2.62,2.84,{ground:"efeee8",deep:.03,lines:[["123",.5,.55,.8,"#222",LATIN]]});
    for(const [v,c] of [[1.62,"b3231d"],[1.22,"e2b51c"],[.82,"1f3350"]])F.box(4.08,4.36,v,v+.34,0,.14,{colour:c,kind:"paint",small:true});
    F.notices(4.65,5.5,.9,2.3,7,-.2);F.notices(5.7,6.5,.8,2.0,5,-.2);F.papers([[6.72,6.98,2.0,2.35,"cf3d24",2]],.03);
    // The caged balcony over the right-hand shop, with its two condensers and the round-lettered board.
    F.box(4.1,7.05,3.02,3.12,0,.85,{colour:"cfc6b0",dirt:.8,skip:"b"});for(let i=0;i<=22;i++){const x=4.12+i*(2.9/22);F.box(x-.008,x+.008,3.12,4.35,.82,.84,{colour:"c9c2ae",kind:"metal",small:true});}
    for(const v of [3.35,3.6,3.85,4.1,4.33])F.box(4.1,7.05,v,v+.02,.815,.845,{colour:"c9c2ae",kind:"metal",small:true});F.ac(4.75,3.15,{wide:.95,w:.02,bracket:false,drip:false});F.ac(6.55,3.15,{wide:.95,w:.02,bracket:false,drip:false});
    F.sign(5.1,6.55,3.4,4.12,{w:.85,deep:.05,ground:"efe9d3",draw:(x,w,h)=>{x.fillStyle="#e4502a";x.beginPath();x.arc(w*.29,h*.44,h*.2,0,7);x.fill();},lines:[["P KING",.5,.45,.50,"#1d1c1a",{latin:true,weight:900,gap:.14}],["around the city",.66,.80,.16,"#1d1c1a",LATIN]]});
    F.foot();
  }
  { // 119: a black steel frame set at an angle over a timber ground floor (2026-12).
    const G=front(14.5,5.1,23.7,4.3),dark="2b2725",a=G.gate(1.7,2.9,{top:2.75,bars:0,colour:"1c1b1a",behind:"191716",deep:.5}),b=G.shop(3.9,6.7,{top:2.75,type:"glass",panes:3,frame:"1a1a1a",room:"8f845f",goods:.1,lit:.7});
    G.wall(0,G.L,0,3.75,[a,b],{colour:"3b322d",kind:"slats",dirt:.3});G.papers([[4.0,4.7,.15,2.6,"274a63",4],[4.85,6.55,1.3,2.55,"8d8d3a",3]],-.2);
    G.sign(1.35,2.75,2.98,3.42,{ground:null,deep:.03,lines:[["WOHO",.5,.55,.85,"#cfa25c",{latin:true,weight:700}]]});
    G.box(0,G.L,3.75,3.95,-2.6,.55,{colour:"6a4632",kind:"metal",skip:"b"});G.box(0,G.L,3.95,4.75,-2.6,.6,{colour:"37383a",kind:"metal",skip:"b"});G.box(0,G.L,4.75,4.82,-2.6,.68,{colour:"2a2b2d",kind:"metal",skip:"b"});G.foot();
    const F=front(14.5,5.1,23.1,7),h=25.2,L=F.L,each=(h-4.9)/6;F.plane(0,L,3.9,h+1.1,0,{colour:"2f3a4d",kind:"tile"});
    const u0=1.05,u1=L-.05,p=.5,m={colour:"232323",kind:"metal",dirt:.2};
    F.box(u0,u0+.16,4.9,h,0,p,m);F.box(u1-.16,u1,4.9,h,0,p,m);
    for(let k=0;k<6;k++){const v=4.9+k*each;F.box(u0,u1,v,v+.2,0,p,m);F.plane(u0+.16,u1-.16,v+.2,v+1.15,.30,{colour:"6f4032",kind:"slats"});F.box(u0,u1,v+1.15,v+1.27,0,p-.06,m);
      F.window(u0+.16,u1-.16,v+1.27,v+each,{w:.34,deep:.1,panes:8,frame:"1b1b1c",glass:"20262a",curtain:k%2?null:"6d6960"});}
    F.box(u0,u1,h-.02,h+.25,0,p,m);
  }
  { // 111–117: one storey of old shops under the garden of Man Bond Building (2026-02, 2026-12).
    const F=front(23.7,4.3,35.7,3),L=F.L,wall="8f8c84",o={colour:wall,dirt:.95};
    const s1=F.shop(.15,2.5,{top:2.65,type:"shutter",colour:"77756f"}),s2=F.shop(2.75,4.6,{top:2.65,type:"shutter",colour:"86847d"}),d=F.gate(5.55,7.0,{top:2.75,deep:1.5,colour:"8f8d88",behind:"c4b9a0",bars:9}),s3=F.shop(7.7,9.3,{top:2.7,type:"shutter",colour:"3f6b52"}),s4=F.shop(9.6,11.7,{top:2.7,type:"open",goods:.9,room:"cfc6b0"});
    F.wall(0,L,0,6.1,[s1,s2,d,s3,s4],o);F.box(0,L,6.1,6.18,-.3,.05,o);
    for(let i=0;i<24;i++)F.box(.2+i*.26,.42+i*.26,6.18,7.05,-.35,-.31,{colour:"5a3b2c",kind:"slats",small:true,skip:""});
    F.sign(.15,2.5,2.75,3.85,{ground:"3f5c33",edge:"6f7f5b"});F.sign(2.7,3.75,2.8,3.95,{deep:.3,ground:"f0ece2",draw:(x,w,h)=>{x.strokeStyle="#c9302a";x.lineWidth=4;x.beginPath();x.arc(w*.3,h*.38,h*.18,0,7);x.stroke();x.fillStyle="#c9302a";for(let i=0;i<4;i++)x.fillRect(w*.12,h*(.66+.07*i),w*.7,h*.03);}});
    F.sign(3.85,5.35,2.75,4.0,{deep:.42,ground:"f3efe6",lines:[["永合成",.5,.44,.55,"#c5221f",{gap:.3}],["115",.86,.86,.18,"#c5221f",LATIN]]});
    F.papers([[4.72,5.12,.1,2.65,"d23a22",7]],.05);
    F.box(5.35,5.5,.02,3.6,0,.1,{colour:"d8d5cb",dirt:.9});F.sign(5.6,6.95,3.05,3.75,{ground:"cfc6b3",deep:.05,lines:[["廈大邦萬",.5,.42,.46,"#3a3732",{kai:true,gap:.21}],["111-115",.5,.80,.22,"#3a3732",LATIN]]});
    F.box(7.1,7.6,0,4.0,0,.24,{colour:"d9d7d0",dirt:.8});F.sign(7.15,9.3,2.85,4.05,{deep:.4,ground:"ece7df",draw:(x,w,h)=>{x.fillStyle="#c03a34";for(let i=0;i<5;i++)x.fillRect(w*(.2+.14*i),h*.16,w*.09,h*.32);x.fillStyle="#4a4a48";for(let i=0;i<3;i++)x.fillRect(w*.15,h*(.6+.1*i),w*.7,h*.04);}});
    F.blade(7.5,4.15,4.95,{reach:1.75,ground:"f4f2ec",edge:"b93631",lines:[["新興行",.5,.40,.50,"#b3211d",{kai:true,gap:.28}],["Sun Hing Hong",.5,.80,.20,"#333",LATIN]]});
    F.sign(9.55,11.8,2.85,3.75,{ground:"1c1b19",edge:"8f6d34",deep:.2});
    F.awning(.1,3.4,5.2,{reach:1.35,drop:.5,colour:"c2341f"});F.awning(3.45,6.9,5.05,{reach:1.35,drop:.5,colour:"bd4a2b"});F.awning(8.9,11.9,4.7,{reach:1.5,drop:.55,colour:"232c42",scallop:false});
    F.ac(1.1,4.15);F.ac(4.3,4.25);F.ac(6.1,4.2,{wide:.75});F.patch(4,8.5,4.3,6.0,"6f6c64");F.pipe([[5.42,6.1,.12],[5.42,.05,.12]],.05,{colour:"c9c5b6"});F.pipe([[7.05,4.6,.12],[7.05,.05,.12]],.035,{colour:"8c2f28"});F.foot();
    // The bare west wall of 109, over the garden: soot, lost plaster with the brick showing, green paint at the top.
    const W=front(32.7,16.5,36.3,3),K=W.L;W.plane(0,K,6.1,19.5,.03,{colour:"a5a59d",dirt:1});W.plane(0,K,14.6,19.5,.04,{colour:"a9bfa4",dirt:1});
    W.patch(K-6.2,K-1.6,9.3,12.9,"3e3d3a",{w:.05});W.patch(K-7,K-.6,7.0,9.4,"a06a50",{w:.055});W.patch(1,6,8,14,"6f6e67",{w:.05});W.patch(K-9,K-2,16.8,19.4,"d9ddd4",{w:.06});W.window(K-3.4,K-2.2,15.4,16.6,{w:.09,deep:.04});W.pipe([[K-.5,19.3,.12],[K-.5,6.2,.12]],.06,{colour:"9a978d"});
  }
  // 107 and 109: two narrow houses, every window different by now (2026-12).
  for(const [q,h,c,seedling] of [[[36.3,3,40.4,3.4],18.4,"b9b2a4",0],[[40.4,3.4,44.2,4.6],22.2,"d2c4aa",1]]){
    const F=front(...q),L=F.L,o={colour:c,dirt:.95},holes=[],n=Math.round((h-4.2)/2.95),each=(h-4.2)/n;
    const shop=F.shop(.2,L-1.05,{top:2.75,type:seedling?"glass":"open",goods:.8,room:seedling?"d8b98a":"c9c2b2",frame:"2a2622"}),door=F.gate(L-.9,L-.12,{top:2.5});holes.push(shop,door);
    for(let k=0;k<n;k++){const v=4.2+k*each;const a=F.window(.3,L-.35,v+.75,v+2.2,{panes:pick([4,5,6]),top:pick([0,.3]),frame:pick(["8d8a80","5d5a54","c9cbc8"]),deep:.14});holes.push(a);
      F.box(0,L,v-.06,v+.06,0,.10,o);F.ac(.8+rand()*1.6,v+(rand()<.5?1.55:.12),{type:rand()<.5?"window":"split",wide:.7});if(rand()<.7)F.ac(L-.8,v+.1,{wide:.72});
      if((k+seedling)%2){ // an iron rack of plants and washing
        for(let i=0;i<=9;i++)F.box(.4+i*.22,.415+i*.22,v+.55,v+1.05,.58,.6,{colour:"5a5650",kind:"metal",small:true,skip:""});for(const y of [.55,1.05])F.box(.4,2.4,v+y,v+y+.025,.02,.6,{colour:"5a5650",kind:"metal",small:true,skip:""});
        for(let i=0;i<4;i++){F.box(.5+i*.46,.74+i*.46,v+.58,v+.8,.22,.46,{colour:"8a4a30",small:true,skip:""});F.leaves(.45+i*.46,.8+i*.46,v+.8,.34,{high:.4,n:16});}}
      else F.awning(.25,L-.3,v+2.45,{reach:.55,drop:.22,edge:.05,colour:"6d6a60",scallop:false,arms:false});}
    F.wall(0,L,0,h,holes,o);parapet(F,h,c);F.pipe([[L-.15,h,.1],[L-.15,.1,.1]],.06,{colour:"8f8c80"});F.pipe([[.12,h,.1],[.12,3.2,.1]],.045,{colour:"a7a396"});F.patch(0,L,h-5,h,"8c877a");
    F.sign(.15,L-.95,2.9,3.75,seedling?{ground:"d9cfb4",deep:.12}:{ground:"1d1b19",edge:"b38b3f",deep:.14});F.awning(.1,L-.9,4.05,{reach:1.2,drop:.45,colour:seedling?"d29a35":"3a3a3c"});F.foot();
  }
  { // 103–105: three storeys; behind a screen of timber laths at 105 is a sushi bar (2024-03).
    const F=front(44.5,3.7,53,2.8),L=F.L,wall="a7a298",o={colour:wall,dirt:.9},holes=[];
    holes.push(F.shop(.3,3.9,{top:2.75,type:"glass",panes:2,frame:"6b5334",room:"e3c48f",goods:0,lit:1.2}),F.gate(4.15,4.95,{top:2.5}),F.shop(5.2,L-.3,{top:2.75,type:"glass",panes:3,frame:"26282a",room:"cdbb9a",goods:.3}));
    for(let i=0;i<30;i++)if(i<17||i>20)F.box(.36+i*.118,.40+i*.118,.12,2.7,-.12,-.06,{colour:"b98c51",kind:"metal",small:true,skip:"b"});
    for(let k=0;k<2;k++){const v=4.15+k*2.8;for(let i=0;i<3;i++){const u=.45+i*2.75;holes.push(F.window(u,u+2.1,v+.7,v+2.15,{panes:4,top:.3,frame:"b9bab4"}));F.ac(u+1.6-i*.3,v+.02+(i%2)*.1,{wide:.76});}F.box(0,L,v-.08,v+.05,0,.14,o);}
    F.wall(0,L,0,9.7,holes,o);parapet(F,9.7,wall);F.sign(.3,3.9,2.9,3.6,{ground:"3a2c1f",deep:.08,lines:[["鮨政",.5,.52,.72,"#e6d9bd",{kai:true,gap:.16}]]});F.sign(5.2,L-.3,2.9,3.7,{ground:"2c3236",deep:.14});
    F.awning(5.1,L-.2,4.0,{reach:1.1,drop:.4,colour:"54585a",scallop:false});F.pipe([[4.55,9.7,.1],[4.55,3,.1]],.06,{colour:"8f8c80"});F.foot();
  }
  { // 99–101: the foot of the office tower; no dated photograph of it, so its boards stay blank.
    const F=front(53,4.2,60.8,5.8,{out:.2}),L=F.L,a=F.shop(.4,3.3,{top:3,panes:3,room:"d8cdb8",goods:.5}),b=F.gate(3.8,5.2,{top:3,bars:0,behind:"8a8170"}),c=F.shop(5.6,L-.3,{top:3,panes:2,room:"d8cdb8",goods:.4});
    F.wall(0,L,0,4.6,[a,b,c],{colour:"9c9a94",kind:"stone"});F.sign(.4,3.3,3.2,3.95,{ground:"44484c"});F.sign(5.6,L-.3,3.2,3.95,{ground:"6b5a44"});F.box(0,L,4.6,4.75,-.2,.35,{colour:"8b8982"});F.foot();
  }
  { // 91–97: pebble-dash podium, a dark recess full of condensers over two shops (2021-05).
    const F=front(61.7,2.5,78.3,2.4),L=F.L,wall="8f8b80",o={colour:wall,kind:"pebble",dirt:.6},holes=[];
    holes.push(F.gate(4.1,5.9,{top:2.7,bars:0,colour:"6f7276",behind:"4a4a48",deep:.5}),F.shop(6.4,10.6,{top:2.75,panes:4,type:"glass",frame:"141414",room:"8f6d45",goods:.2,lit:.9}),F.shop(10.9,14.4,{top:2.75,panes:3,type:"glass",frame:"5b4a35",room:"d5b98c",goods:.85,lit:1.05}),F.shop(.4,3.6,{top:2.75,type:"shutter",colour:"7f7d77"}));
    holes.push({u0:2.2,u1:14.9,v0:3.95,v1:5.55,deep:.9});F.plane(2.2,14.9,3.95,5.55,-.9,{colour:"242423"});for(const x of [4,6.4,10.75])F.box(x,x+.3,3.95,5.55,-.9,-.05,{colour:wall,kind:"pebble"});
    F.box(4.35,5.75,2.72,3.8,.0,.06,{colour:"a5a39b",kind:"stone"});F.sign(4.3,5.95,3.05,3.6,{ground:null,deep:.08,lines:[["東利商業大廈",.5,.36,.42,"#33312d",{weight:600}],["TUNG LEE COMMERCIAL BUILDING",.5,.76,.18,"#33312d",LATIN]]});
    F.sign(6.35,10.65,2.85,3.75,{ground:"121319",deep:.2,glow:.05,draw:(x,w,h)=>{x.fillStyle="#d98a3c";x.fillRect(0,0,h*.95,h);x.fillStyle="#fff";x.beginPath();x.moveTo(h*.28,h*.2);x.lineTo(h*.68,h*.2);x.lineTo(h*.28,h*.8);x.lineTo(h*.68,h*.8);x.fill();},lines:[["OnTime",.6,.38,.50,"#eef2f7",{latin:true,weight:900}],["Coffee & Kitchen",.6,.80,.24,"#eef2f7",LATIN]]});
    F.sign(10.9,14.4,2.85,3.6,{ground:"171512",edge:"b9912f",deep:.16,glow:.04,lines:[["Monsieur",.5,.22,.2,"#d8b04a",{latin:true,italic:true}],["CHATTÉ",.5,.52,.4,"#e2bb55",{latin:true,weight:700}],["FRANCE",.5,.82,.18,"#d8b04a",LATIN]]});
    for(const [u,v] of [[7.1,4.05],[8.4,4.05],[9.6,4.1],[9.75,4.85],[11.5,4.8],[11.5,4.02],[12.5,4.02],[13.5,4.02]])F.ac(u,v,{wide:.92,w:-.5,drip:false,colour:"dcdad2"});
    F.box(0,L,5.55,6.5,0,.75,{colour:"98948a",dirt:.8});
    for(let k=0;k<2;k++){const v=7.1+k*4.5;for(let i=0;i<5;i++)holes.push(F.window(.6+i*3.2,3.3+i*3.2,v+.9,v+3.2,{panes:4,frame:"4a4d4f",curtain:pick([null,"b9b5a8"])}));}
    F.wall(0,L,0,16.3,holes,o);F.box(0,L,16.3,17.4,-.2,.05,o);F.foot();
  }
  { // 89 The Jervois: white stone slabs, a louvred slot over them, a green marble edge (2024-06).
    const F=front(79.7,2.5,87.6,4,{out:.16}),L=F.L,stone={colour:"dfddd6",kind:"stone",dirt:.18};const d=F.gate(.5,1.35,{top:2.7,bars:0,behind:"cfcdc5",colour:"bdbbb4",deep:.12});
    F.wall(0,L-.65,0,3.75,[d],stone);F.box(L-.65,L,0,12,-.1,.04,{colour:"3f6a56",kind:"stone",dirt:.1});for(let i=0;i<9;i++)F.patch(L-.62,L-.04,.4+i*1.25,1.5+i*1.25,"a9c4b4",{w:.045});
    F.plane(0,L-.65,3.75,4.55,-.12,{colour:"232527",kind:"grille"});F.box(0,L-.65,4.55,5.5,-.1,.55,stone);F.wall(0,L-.65,5.5,12,[],stone);F.box(0,L-.4,0,.2,0,.05,{colour:"9a988f",kind:"stone"});
    F.sign(4.1,5.9,2.0,2.75,{ground:null,deep:.012,lines:[["THE",.5,.18,.2,"#8a8984",{latin:true,weight:400}],["JERVOIS",.5,.62,.5,"#7f7e79",{latin:true,weight:400}]]});F.sign(3.2,3.85,1.0,1.3,{ground:null,deep:.012,lines:[["F.S. INLET",.5,.5,.4,"#6b6a66",LATIN]]});F.foot(.8);
  }

  // ==== Even side; the left end of each front is its eastern one. ====
  { // 134–138: three houses under one coat of paint. Blue in 2023, taupe with pale piers by 2026-12.
    const F=front(18.3,-7.1,1.3,-5),L=F.L,h=18.4,taupe={colour:"94827b",dirt:.7},pale={colour:"b7bfcf",dirt:.75},ledge={colour:"5d5054",dirt:.6},holes=[],each=2.86,cols=[[.55,2.55],[3.3,5.0],[5.75,7.6],[8.3,10.1]];
    holes.push(F.shop(.45,5.3,{top:2.75,type:"open",goods:1,room:"b7ab93",inside:3,half:.35,colour:"7a766d"}),F.shop(6.5,10.6,{top:2.75,type:"glass",panes:3,frame:"d8d2c6",room:"a88f6e",goods:0,lit:.8}),F.shop(11.3,14.2,{top:2.7,type:"shutter",colour:"8a8883"}),F.shop(14.35,16.9,{top:2.7,type:"shutter",colour:"82807b"}));
    const lower=[{u0:.45,u1:.45,v0:0,v1:0}];
    for(let k=0;k<5;k++){
      const v=4.1+k*each;
      for(const [a,b] of cols){holes.push(F.window(a,b,v+.95,v+2.55,{panes:3,top:.32,frame:"39424f",curtain:pick([null,"b9b5a8","8f958f"])}));if(rand()<.75)F.ac(a+.45+rand()*.7,v+1.95,{type:"window",wide:.62});}
      holes.push(F.window(11.0,16.5,v+.95,v+2.55,{panes:6,top:.32,frame:"39424f",curtain:null}));if(k%2===0)F.ac(12+rand()*3,v+1.95,{type:"window",wide:.62});if(k===1)F.ac(10.55,v+.3,{wide:.75});
      // Pale piers between the windows stand on a taupe band and a dark ledge.
      for(const [a,b] of [[0,.55],[2.55,3.3],[5,5.75],[7.6,8.3],[10.1,11],[16.5,L]])F.box(a,b,v+.86,v+2.62,0,.045,pale);
      F.box(0,L,v+.78,v+.88,0,.17,ledge);F.box(0,L,v+2.6,v+2.68,0,.12,{...pale});
    }
    F.wall(0,L,0,h,holes,taupe);F.box(0,L,4.0,4.55,0,.05,pale);parapet(F,h,"94827b");F.box(0,L,h,h+.12,0,.3,ledge);
    // One window near the corner wears a sheet-metal hood.
    F.awning(8.2,10.2,9.75,{reach:.7,drop:.35,edge:.06,colour:"7d3a30",scallop:false,arms:false});
    F.pipe([[10.7,h,.12],[10.7,.1,.12]],.065,{colour:"8f8f92"});F.pipe([[5.4,4.4,.12],[5.4,.1,.12]],.05,{colour:"8f8f92"});F.pipe([[L-.2,h,.12],[L-.2,.1,.12]],.06,{colour:"8f8f92"});
    // The ironmonger, the noodle shop with its red blind, and a grey front.
    F.box(.2,5.45,2.75,2.95,0,.3,{colour:"8a7a62",dirt:1});F.sign(.25,5.4,2.95,3.95,{ground:"1f2a4f",deep:.22,lines:[["東誠",.72,.5,.44,"#e9e4d4",{gap:.12}]],draw:(x,w,h)=>{x.fillStyle="#2f4a86";x.beginPath();x.moveTo(0,h);x.quadraticCurveTo(w*.3,h*.2,w*.62,h);x.fill();}});F.awning(.2,5.5,4.35,{reach:1.5,drop:.45,colour:"2b3152",stripe:"cfc3a4"});
    F.box(6.0,6.45,0,2.9,0,.2,{colour:"e6e2da",dirt:.5});F.box(5.75,11,2.8,3.25,0,.18,{colour:"a11f26",kind:"metal",dirt:.3});
    F.sign(5.75,11,3.25,4.75,{ground:"efe6df",side:"b9b1a8",deep:.2,lines:[["八刀麵館",.5,.32,.46,"#17161a",{weight:900,gap:.2}],["Eight Cleaver Noodles",.5,.66,.2,"#17161a",{latin:true,weight:700}],["SINCE 1999　紫金八刀湯",.5,.88,.13,"#3a3436",{}]]});F.awning(5.7,11.05,5.15,{reach:1.75,drop:.8,edge:.2,colour:"b01e25",scallop:false});
    F.sign(11.2,16.95,2.85,3.8,{ground:"5a5b5c",deep:.24,lines:[["知飯",.56,.52,.56,"#e9e8e4",{kai:true,gap:.09}]]});
    // Baskets, brooms and buckets outside the ironmonger.
    for(let i=0;i<9;i++){const u=.7+i*.52;F.box(u,u+.36,.02,.35+.7*rand(),.12,.48,{colour:pick(["c2351f","2f6b8f","d98a2a","4a7a45","8a8a86"]),kind:"paint",small:true});if(i%2)F.pipe([[u,.05,.3],[u+.1,1.6,.05]],.014,{colour:pick(["c9a35a","3f7f5a","b43a2a"]),sides:4});}
    for(let i=0;i<10;i++){const u=.6+i*.48,v=1.8+.5*rand();F.box(u,u+.28,v,v+.35,.05,.3,{colour:pick(["c2351f","b9c4c9","2f6b8f","d9d4c4","e0b23a"]),kind:"paint",small:true,skip:""});}
    F.papers([[10.75,11.1,1.0,1.7,"c9c4b8",5],[5.5,5.7,.6,1.4,"d8b13a",3]],.06);F.foot();
  }
  { // 130–132 Wah Hei Building, with the chemist's supplier at 130A (2023-05, 2024-03).
    const F=front(26.2,-8,18.3,-7.1),L=F.L,h=17.5,tile={colour:"7c564c",kind:"tile",dirt:.9},holes=[],each=2.68;
    holes.push(F.gate(.25,1.2,{top:2.4,bars:7,behind:"cbbd9f",colour:"8f8d86",deep:.8}),F.shop(1.85,5.1,{top:2.95,type:"open",goods:.95,room:"dfe6e0",inside:3.4,lit:1.15,floor:"7d8a86"}),F.gate(5.75,7.0,{top:2.45,deep:1.2,behind:"24201d",colour:"6f6c66",bars:0}));
    for(let k=0;k<5;k++){const v=4.1+k*each;for(const [a,b] of [[.45,2.6],[3.0,5.0],[5.4,7.5]]){holes.push(F.window(a,b,v+.8,v+2.2,{panes:pick([3,4]),top:.3,frame:pick(["b9bab4","6b6862","8d8a80"])}));if(rand()<.85)F.ac(a+.5+rand()*.9,v+(rand()<.4?.05:1.6),{type:rand()<.4?"split":"window",wide:.66});}F.box(0,L,v-.05,v+.07,0,.16,{colour:"9a8f84",dirt:.9});}
    F.wall(0,L,0,h,holes,tile);parapet(F,h,"8a6a5e");F.plane(0,1.6,0,2.9,.015,{colour:"cdbf9f",kind:"tile",dirt:.8});F.gate(.25,1.2,{top:2.4,bars:7,behind:"cbbd9f",colour:"8f8d86",deep:-.03});
    const wares=[["化妝品原料",.13,.3,.17,"#2a6fa8",{fit:.2}],["香油色粉",.13,.62,.17,"#2a6fa8",{fit:.2}],["天然香薰油",.87,.3,.17,"#2a6fa8",{fit:.2}],["包裝防潮珠",.87,.62,.17,"#2a6fa8",{fit:.2}]];
    F.sign(1.5,5.35,3.05,4.15,{w:.12,deep:.28,ground:"f2eee8",side:"b9b4aa",glow:.05,lines:[["兆成行",.5,.38,.56,"#b81f2b",{kai:true,gap:.175}],["Shiu Shing Hong Limited",.5,.82,.24,"#b81f2b",{latin:true,italic:true,weight:600,fit:.62}],...wares]});
    F.sign(1.28,1.82,.25,2.95,{deep:.12,ground:"f2eee8",lines:[["兆成行",.5,.13,.13,"#b81f2b",{kai:true,up:true}],["化妝品原料",.24,.56,.05,"#b81f2b",{up:true}],["天然香薰油",.5,.56,.05,"#b81f2b",{up:true}],["美容護膚品",.76,.56,.05,"#b81f2b",{up:true}]]});
    F.blade(1.4,3.4,4.35,{reach:1.5,ground:"f2eee8",edge:"6d6a63",lines:[["兆成行",.5,.32,.44,"#b81f2b",{kai:true,gap:.28}],["Shiu Shing Hong Limited",.5,.66,.18,"#b81f2b",{latin:true,italic:true,weight:600}],["化妝品原料",.5,.86,.16,"#2e7d4f",{}]]});
    F.sign(5.6,7.85,2.75,3.6,{ground:"4a2f24",deep:.1,lines:[["華熙樓",.36,.5,.6,"#b98c3e",{kai:true,gap:.24}],["130-132",.88,.66,.17,"#b98c3e",LATIN]]});F.sign(6.1,6.6,2.5,2.72,{ground:"efe9df",w:.03,deep:.02,lines:[["130-132",.5,.55,.6,"#8f2a22",LATIN]]});
    F.papers([[5.2,5.55,1.5,2.5,"b9c9cc",4],[5.2,5.55,.5,1.4,"d9c9b0",4],[7.1,7.4,.9,2.1,"e3e0d8",3]],.03);
    F.awning(5.5,L-.05,4.3,{reach:1.5,drop:.55,colour:"3a2f52",scallop:false});for(let i=0;i<6;i++)F.box(2.0+i*.5,2.35+i*.5,.02,.28+.2*rand(),-.5,-.12,{colour:pick(["e6e3da","c78aa0","b98a5a"]),kind:"paint",small:true});F.box(7.35,7.7,.02,1.25,.05,.3,{colour:"b08a5c",kind:"paint",small:true,skip:""});F.foot();
  }
  { // The low front of Carbo Mansion: cream louvres over a lit shop (2023-05, 2026-12).
    const F=front(37.4,-9.1,26.2,-8),L=F.L,wall="c9b48d",o={colour:wall,dirt:.6},a=F.shop(.4,3.6,{top:2.8,panes:3,room:"e6c78f",goods:.5,frame:"5a4a36",lit:1.1}),b=F.shop(4.0,7.0,{top:2.8,type:"shutter",colour:"6f6d68"}),c=F.shop(7.4,L-.4,{top:2.8,panes:3,room:"e6c78f",goods:.6,frame:"b08d5b",lit:1.15});
    F.wall(0,L,0,7.4,[a,b,c],o);for(let i=0;i<13;i++)F.box(6.2,L,3.75+i*.27,3.88+i*.27,0,.12,{...o,light:.95});parapet(F,7.4,wall);F.sign(.4,3.6,2.95,3.65,{ground:"8a6a3c"});F.sign(4,7,2.95,3.65,{ground:"2f3133"});F.box(7.3,L-.3,2.9,3.5,0,.08,{colour:"d9c294",kind:"metal"});
    F.ac(1.2,4.2);F.ac(2.4,4.2);F.ac(4.7,4.3);F.ac(5.6,5.2);F.awning(.2,3.8,4.05,{reach:1.4,drop:.5,colour:"453a63",scallop:false});F.awning(3.9,7.2,4.1,{reach:1.4,drop:.5,colour:"d2b88a",stripe:"8a5a3a"});F.foot();
  }
  { // Lee Fung Building's shops under a planted canopy (2024-06): boards read only in part, so colour alone.
    const F=front(60.4,-10.5,39.5,-9.1,{out:.22}),L=F.L,wall="bcae90",holes=[],kinds=[["glass","e0a92a","2a211a"],["glass","efede6","efede6"],["shutter","7d2a2a","7d2a2a"],["open","3a5c4a","3a5c4a"],["shutter","c9c4b6","c9c4b6"]],w=L/5;
    kinds.forEach(([type,ground],i)=>{const a=i*w+.3,b=(i+1)*w-.35;holes.push(F.shop(a,b,{top:2.8,type,colour:"827f78",room:i?"d6ccb6":"f0cf86",goods:.8,lit:i?.95:1.2,panes:4,frame:"3a3835"}));F.sign(a,b,2.95,3.75,{ground,deep:.18,glow:i?0:.12});F.awning(a-.15,b+.15,4.1,{reach:1.3,drop:.45,colour:["7f1f24","dcd8cc","3f7a58","5d6f63","8a3a2c"][i],stripe:i===2?"e3e0d4":null});});
    F.wall(0,L,0,6.2,holes,{colour:wall,dirt:.9});for(let i=0;i<15;i++)F.ac(.9+i*1.36,4.25+(i%3===1?.75:0),{wide:.8});
    F.box(0,L,6.2,6.42,-.2,1.15,{colour:"c9bb9c",dirt:.9,skip:"b"});for(let i=0;i<=62;i++){const u=.1+i*(L-.2)/62;F.box(u-.03,u+.03,6.42,7.05,1.03,1.09,{colour:"d3c6a8",small:true,skip:"bu"});}F.box(0,L,7.05,7.15,1.0,1.13,{colour:"d3c6a8"});
    F.box(.3,L-.3,6.42,6.75,.4,.8,{colour:"8a7a64",skip:"bu"});for(let i=0;i<11;i++){const u=.6+rand()*(L-3);F.leaves(u,u+.6+rand()*1.3,6.75,.6,{high:.5+.5*rand(),wide:.6});}F.foot();
  }
  { // 114–118, the foot of Centre Mark II (2024-06).
    const F=front(68.2,-10.5,60.5,-10.5,{out:.2}),L=F.L,a=F.shop(.35,3.4,{top:2.8,type:"open",goods:.95,room:"dcd9cf",lit:1.05}),b=F.shop(3.8,L-.35,{top:2.8,type:"shutter",colour:"6f6b63"});F.wall(0,L,0,6.6,[a,b],{colour:"7d8284",dirt:.8});
    F.sign(.3,3.5,2.95,3.7,{ground:"f0ede6",deep:.16,lines:[["興膠袋",.42,.4,.5,"#b3282a",{gap:.2}],["HING PLASTIC BAGS CO.",.5,.82,.2,"#b3282a",LATIN]]});F.sign(3.8,L-.35,2.95,3.65,{ground:"8d9094"});F.awning(.1,3.8,4.2,{reach:1.6,drop:.55,colour:"3f8f63",stripe:"d8e6d8"});F.awning(3.85,L-.1,4.1,{reach:1.4,drop:.5,colour:"4f8f7a",stripe:"dfe6df"});
    F.plane(4,7,4.6,5.6,.02,{colour:"3a3d40",kind:"grille"});F.ac(1,4.5);F.ac(2.2,4.5);F.box(0,L,6.6,6.75,-.2,.4,{colour:"8a8e90"});F.foot();
  }
  { // 112 Yuen Kat Lam: gilt boards on a balcony, red doors with couplets, an orange blind (2024-06).
    const F=front(72.1,-10.5,68.2,-10.5),L=F.L,h=25.3,wall="6f777a",o={colour:wall,dirt:.85},holes=[F.shop(.35,L-.35,{top:2.85,type:"open",goods:.85,room:"5a2a22",inside:1.8,lit:1})],each=(h-4.9)/7;
    for(let k=0;k<7;k++){const v=4.9+k*each;holes.push(F.window(.5,L-.5,v+(k?.7:.1),v+2.3,{panes:4,top:.3,frame:k?"8d8f8c":"2a2523",glass:k?"2b3438":"1c1a19"}));if(k)F.ac(1+rand()*1.8,v+.05,{wide:.72});F.box(0,L,v-.08,v+.06,0,.12,o);}
    F.wall(0,L,0,h,holes,o);parapet(F,h,wall);F.box(-.05,L+.05,4.35,4.62,0,1.05,{colour:"d6cfbf",dirt:.9,skip:"b"});
    for(let i=0;i<=20;i++){const u=.05+i*(L-.1)/20;F.pipe([[u,4.62,1.0],[u,5.6,1.0]],.011,{colour:"1f1d1c",sides:4});}for(const v of [4.72,5.1,5.6])F.box(0,L,v,v+.03,.985,1.015,{colour:"1f1d1c",kind:"metal",small:true,skip:""});
    F.sign(.25,1.95,3.45,4.3,{w:.95,deep:.08,ground:"17130f",edge:"8f6d2c",lines:[["源吉林",.5,.52,.5,"#d6a83c",{kai:true,gap:.27}]]});F.sign(2.05,L-.2,3.45,4.3,{w:.95,deep:.08,ground:"17130f",edge:"8f6d2c"});
    F.awning(.05,L-.05,3.4,{reach:1.7,drop:.6,edge:.22,colour:"d98a3a"});for(const u of [.02,L-.36])F.sign(u,u+.32,.4,2.8,{ground:"9b2620",deep:.06,lines:u<1?[["源吉林",.5,.2,.13,"#d6a83c",{kai:true,up:true}]]:[]});F.box(0,L,2.85,3.35,0,.12,{colour:"8a1f1b",kind:"paint",dirt:.5});F.foot();
  }
  { // 110: grey-painted concrete with deep beams; hosiery on the pavement (2024-06).
    const F=front(77.4,-10.6,72.1,-10.5),L=F.L,h=27.9,wall="5f6365",o={colour:wall,dirt:.8},holes=[F.shop(.3,L-.3,{top:2.7,type:"open",goods:.95,room:"e6e2d8",lit:1.25,inside:2.8})],each=(h-4.6)/8;
    for(let k=0;k<8;k++){const v=4.6+k*each;holes.push(F.window(.35,L-.35,v+.85,v+2.5,{panes:5,top:.25,frame:"6d6f70",glass:"23282b",deep:.35}));F.box(0,L,v-.25,v+.3,0,.32,o);if(k%2)F.ac(1+rand()*3,v+.36,{wide:.75,w:.02});}
    F.wall(0,L,0,h,holes,o);parapet(F,h,wall);F.box(-.05,L+.05,4.3,4.75,0,1.1,{...o,skip:"b"});
    F.sign(.2,L-.2,2.8,3.65,{ground:"ebe6de",deep:.18,lines:[["陳記",.44,.5,.68,"#b8232c",{kai:true,gap:.2}],["FITLADY",.85,.72,.22,"#b8232c",LATIN],["日本絲襪總經銷",.84,.36,.18,"#b8232c",{fit:.27}],["LADY",.1,.72,.22,"#b8232c",LATIN]]});F.awning(0,L,4.05,{reach:1.55,drop:.5,colour:"5e2a30",scallop:false});
    for(let i=0;i<11;i++){const u=.4+i*.42;F.box(u,u+.3,1.15,1.95,.02+.2*(i%2),.06+.2*(i%2),{colour:pick(["e9e6e0","d98aa0","b9c9d9","d9c9b0","5a5a62"]),kind:"cloth",small:true,skip:""});}F.box(.4,L-.4,.02,.8,.05,.6,{colour:"b9a88a",kind:"goods",dirt:.9,small:true});F.foot();
  }
  { // 106–108: no photograph of its front; plain, with the storeys and height on record.
    const F=front(88.2,-10.7,77.4,-10.6),L=F.L,h=20.8,wall="c4bfb2",o={colour:wall,dirt:.9},holes=[F.shop(.4,4.9,{top:2.8,panes:4,room:"dfe3df",goods:.8,lit:1.15}),F.gate(5.15,6.0,{top:2.5}),F.shop(6.3,L-.4,{top:2.8,panes:3,room:"d9c6a2",goods:.4,frame:"2e2a26"})];
    for(let k=0;k<5;k++){const v=4.5+k*3.26;for(let i=0;i<4;i++){const u=.6+i*2.6;holes.push(F.window(u,u+1.9,v+.95,v+2.45,{panes:3,top:.3}));if(rand()<.7)F.ac(u+.5+rand(),v+(rand()<.5?.1:1.9),{type:rand()<.5?"split":"window",wide:.7});}}
    F.wall(0,L,0,h,holes,o);parapet(F,h,wall);F.sign(.4,4.9,2.95,3.7,{ground:"8f9492"});F.sign(6.3,L-.4,2.95,3.7,{ground:"3a332c"});F.box(0,L,4.1,4.3,0,.9,{colour:"a9a498",dirt:.9,skip:"b"});F.pipe([[5.55,h,.1],[5.55,4.4,.1]],.06,{colour:"a7a396"});F.foot();
  }
  { // 104 Xiu Ping: green glass over a cream marble band, and the black corner shop (2023-03).
    const F=front(102.9,-6.85,97.9,-8,{out:.2}),L=F.L,a=F.shop(.35,1.7,{top:2.75,panes:1,frame:"141414",room:"8a6a45",goods:.2,lit:.8}),b=F.shop(1.9,4.3,{top:2.75,panes:2,frame:"e9e7e0",room:"8a6a45",goods:.2,sill:.9,lit:.8});
    F.wall(0,L,0,3.75,[a,b],{colour:"181716",kind:"stone",dirt:.2});F.box(-.05,L+.1,3.75,4.75,-.2,.18,{colour:"d6cdb9",kind:"stone",skip:"b",dirt:.4});F.sign(1.2,3.9,3.9,4.55,{w:.18,ground:null,deep:.02,lines:[["秀平商業大廈",.5,.34,.46,"#5a4a33",{kai:true,fit:.7}],["XIU PING COMMERCIAL BUILDING",.5,.74,.2,"#5a4a33",LATIN]]});
    F.sign(1.2,4.2,2.95,3.6,{ground:null,deep:.03,glow:.5,lines:[["SCHRAGELS",.5,.54,.7,"#e2632b",{latin:true,weight:500}]]});for(let k=0;k<3;k++)F.box(.3,1.8,.02,.16+.15*k,0,.9-.3*k,{colour:"9d978a",kind:"stone"});F.foot();
    F.window(0,L,4.75,15.4,{w:.12,deep:.06,panes:4,rows:9,frame:"8fa3a0",glass:"47655f",curtain:null,bar:.04});
    // The side on Cleverly Street: the same glass, beige slabs and louvres at the pavement.
    const C=front(97.9,-8,97.9,-23.2,{out:.2}),K=C.L,d=C.shop(4.4,7.2,{top:2.7,type:"shutter",colour:"5d564e"}),e=C.gate(8.6,9.8,{top:2.6,bars:0,behind:"4a433b"});C.wall(0,K,0,3.75,[d,e],{colour:"b9ab93",kind:"stone",dirt:.5});C.box(-.2,5.2,3.75,4.75,-.2,.18,{colour:"d6cdb9",kind:"stone",skip:"b",dirt:.4});C.window(0,K,4.75,15.4,{w:.12,deep:.06,panes:11,rows:9,frame:"8fa3a0",glass:"47655f",curtain:null,bar:.04});C.plane(5.2,K,3.75,4.75,.02,{colour:"8f8a7e",kind:"grille"});C.foot();
  }
  { // 100–102: stained white wall, a dark red canopy, black and yellow boards (2023-03).
    const F=front(113.6,-4.4,102.9,-6.9,{out:.24}),L=F.L,holes=[["shutter",.3,2.5,"6f6e6a"],["shutter",2.8,5.0,"55534f"],["shutter",5.3,7.3,"5b5955"],["shutter",8.6,10.75,"77756f"]].map(([type,a,b,c])=>F.shop(a,b,{top:2.6,type,colour:c}));holes.push(F.gate(7.45,8.45,{top:3,behind:"3a2320",deep:.7,bars:0}));
    for(let k=0;k<3;k++){const v=5.2+k*3.05;for(let i=0;i<4;i++){const u=.45+i*2.65;holes.push(F.window(u,u+(i%2?1.1:2.1),v+.55,v+2.15,{panes:i%2?2:4,top:.3,frame:pick(["6b6862","b9bab4","8d8a80"]),deep:.17}));if(rand()<.6)F.ac(u+.6+rand()*.6,v+(rand()<.5?.05:1.45),{type:rand()<.5?"split":"window",wide:.72});}F.box(0,L,v+2.45,v+2.6,0,.12,{colour:"d8d4c8",dirt:1});}
    F.wall(0,L,0,15.4,holes,{colour:"d8d5cb",dirt:1});F.box(0,L,4.35,4.75,0,1.0,{colour:"5a2623",dirt:.7,skip:"b"});F.box(7.3,8.6,0,4.35,-.02,.1,{colour:"4c211f",kind:"tile",skip:"b"});
    F.sign(.3,2.5,2.7,3.5,{ground:"161513",edge:"8f7a45"});F.sign(2.8,5.05,2.65,3.6,{ground:"1b1b1b",lines:[["順興行",.5,.36,.42,"#55534f",{kai:true,gap:.2}],["SHUN HING HOO",.5,.78,.22,"#6b6862",LATIN]]});F.sign(5.25,7.25,2.6,3.55,{ground:"dfb51f",lines:[["TUTI CHICKEN",.5,.5,.36,"#b5921c",{latin:true}]]});F.sign(8.6,10.8,2.7,3.45,{ground:"1c1d20",lines:[["勇記海南雞",.5,.5,.6,"#eceae4",{kai:true}]]});
    for(const [u,v] of [[3.4,3.65],[4.4,3.65],[8.95,3.5],[9.75,3.5],[10.4,3.5]])F.ac(u,v,{wide:.85,drip:false});F.box(L-.7,L,4.75,15.9,0,.25,{colour:"d3cfc3",dirt:1});F.foot();
  }
  { // Sheung Wan Municipal Services Building closes the west end: three tiled bands under a white lattice (2023-05, 2024-01, 2026-07).
    const F=front(-14.5,-12.4,-20.1,12,{out:.02}),L=F.L,tile={colour:"e8dcbf",kind:"stone",dirt:.28},top=76.7;
    const shut=F.shop(1.2,5.4,{top:4.6,type:"shutter",colour:"9a5a44"}),park=F.shop(8.8,15.4,{top:5.4,type:"open",goods:0,room:"5a554c",inside:7,lit:.45,floor:"4a4843"}),kiosk=F.shop(16.6,18.6,{top:3.4,type:"glass",panes:2,room:"d9d3c4",goods:.4,sill:1}),market=F.shop(20,24.2,{top:4.6,type:"open",goods:.7,room:"b59a78",inside:5});
    F.wall(0,L,0,8.4,[shut,park,kiosk,market],{colour:"8a6f5d",kind:"stone",dirt:.7});F.awning(.9,5.7,5.5,{reach:1.6,drop:.4,colour:"2f6b4f",scallop:false});for(const u of [8.3,15.7,19.3])F.pipe([[u,0,1.6],[u,8.4,1.6]],.42,{colour:"86695a",sides:14,kind:"stone",to:undefined});
    // Three bands of tile, the slots between them dark, with the building's own letters on each.
    const band=(v0,v1,w,name,english)=>{F.box(0,L,v0,v1,-1.4,w,{...tile,skip:"b"});F.box(0,L,v1,v1+.18,-1.4,w+.1,{...tile,skip:"b"});const m=(v0+v1)/2;F.sign(5.5,19.5,m-1.95,m+.75,{w,deep:.03,ground:null,px:42,lines:[[name,.5,.3,.42,"#857b66",{weight:700,gap:.1}],[english,.5,.76,.27,"#857b66",{latin:true,weight:600}]]});};
    const slot=(v0,v1)=>{F.plane(0,L,v0,v1,-1.4,{colour:"1d1c1b"});for(let i=0;i<9;i++){F.box(1+i*2.75,1.35+i*2.75,v0,v1,-1.4,-.2,{colour:"5f584b"});if(i%2)F.ac(2.2+i*2.75,v0+.2,{w:-.9,wide:1.1,drip:false,bracket:false});}};
    F.box(0,L,8.4,8.6,-.2,1.9,{colour:"7d6d58"});band(8.6,14.4,1.9,"上環街市","SHEUNG WAN MARKET");slot(14.58,16.4);band(16.4,22.2,1.6,"上環熟食中心","SHEUNG WAN COOKED FOOD CENTRE");
    F.plane(7.2,11.8,20.5,21.8,1.63,{colour:"4a463e",kind:"grille"});F.plane(13.4,17.6,20.5,21.8,1.63,{colour:"4a463e",kind:"grille"});band(22.38,26.2,2.0,"上環市政大廈","SHEUNG WAN MUNICIPAL SERVICES BUILDING");slot(26.38,28.4);
    for(let i=0;i<8;i++){F.pipe([[2+i*3,26.4,2.0],[2+i*3,27.6,2.4],[2+i*3,27.7,3.1]],.05,{colour:"e6e4dc"});F.box(1.75+i*3,2.25+i*3,27.55,27.7,2.8,3.3,{colour:"e6e4dc",kind:"metal",small:true,skip:""});}
    // Ten storeys of windows behind slanting white members that cross at every floor.
    const v0=28.4,v1=72.6,n=10,each=(v1-v0)/n,cells=4,wide=L/cells,white={colour:"e8e5dc",dirt:.35};
    F.plane(0,L,v0,v1,-.75,{colour:"191e21",kind:"room",light:1.6,dirt:.5});
    for(let k=0;k<n;k++){const v=v0+k*each;F.box(0,L,v,v+1.15,-.75,0,{...white,skip:"b"});for(let i=1;i<20;i++)F.box(i*L/20-.05,i*L/20+.05,v+.95,v+each,-.75,-.66,{colour:"43494c",kind:"metal"});F.box(0,L,v+2.5,v+2.6,-.75,-.66,{colour:"43494c",kind:"metal"});
      for(let i=0;i<cells;i++)for(const s of [0,1]){ // each member is a leaning slab
        const a=(i+(k+s)%2*1)*wide,b=(i+(k+s+1)%2)*wide,mid=(i+.5)*wide,x0=(k%2?mid:s?(i+1)*wide:i*wide),x1=(k%2?(s?(i+1)*wide:i*wide):mid),t=.72;F.slab([[x0-t,v+.9],[x0+t,v+.9],[x1+t,v+each+.05],[x1-t,v+each+.05]],-.75,0,white);}}
    F.box(0,L,v1,top+.8,-.75,.1,{...tile,skip:"b"});F.foot(1.6);
  }

  // ==== The street itself. ====
  const S=street;
  const follow=(from,to,off,c,w,dash=0,gap=0)=>{for(let s=from;s<to-.01;){const e=Math.min(to,s+(dash||2));S.line(s,mid(s)+off,e,mid(e)+off,c,w);s=e+gap;}};
  // Double yellow lines on the odd side by Cleverly Street only, the parking bays on the other, the disabled bay near the corner (2024-06, 2026-12).
  follow(80,87,2.62,"c99a2c",.09);follow(80,87,2.42,"c99a2c",.09);follow(8,84,-1.05,"d3d1c8",.09);for(let s=8;s<=84;s+=5.4)S.line(s,mid(s)-1.05,s,mid(s)-2.85,"d3d1c8",.09);
  {const a=8.1,b=13.3,q=(s,k)=>[s,mid(s)+k];S.area([q(a+1.1,-2.85),q(b-1.1,-2.85),q(b-1.1,-1.12),q(a+1.1,-1.12)],"2a4d80",{y:.016});for(const s of [a+1.1,b-1.1])S.line(s,mid(s)-1.05,s,mid(s)-2.85);for(const s of [a,b-1.1])for(let i=0;i<4;i++)S.line(s+.05,mid(s)-1.2-i*.5,s+1.05,mid(s)-1.6-i*.5,"c99a2c",.12);
    S.mark(10.7,mid(10.7)-1.95,Math.PI,1.3,1.5,(c,w,h)=>{c.fillStyle="#2a4d80";c.fillRect(0,0,w,h);c.strokeStyle="#dfe4ea";c.lineWidth=w*.07;c.lineCap="round";c.beginPath();c.arc(w*.45,h*.62,w*.26,.2,4.4);c.stroke();c.beginPath();c.moveTo(w*.42,h*.2);c.lineTo(w*.45,h*.55);c.lineTo(w*.68,h*.55);c.lineTo(w*.8,h*.82);c.stroke();c.fillStyle="#dfe4ea";c.beginPath();c.arc(w*.41,h*.13,w*.07,0,7);c.fill();});}
  // The yellow box where the street leaves Morrison Street.
  for(let i=0;i<6;i++){S.line(-9.5+i*1.45,-3.2,-9.5+i*1.45+3.4<-.8?-9.5+i*1.45+3.4:-.8,3.2,"c99a2c",.1);S.line(-9.5+i*1.45,3.2,-9.5+i*1.45+3.4<-.8?-9.5+i*1.45+3.4:-.8,-3.2,"c99a2c",.1);}S.line(-9.5,-3.2,-.8,-3.2,"c99a2c",.12);S.line(-9.5,3.2,-.8,3.2,"c99a2c",.12);
  for(const [s,d,w,l] of [[6,4.1,.6,1.1],[17,3.2,.6,.6],[7,-1.2,.55,.55],[27,-3.0,.65,.65],[31,2.2,.5,1.0],[46,-4.7,.65,.65],[56,.4,.55,.55],[66,-.6,.5,1.1],[80,-.8,.6,.6],[81.3,-.7,.45,.45],[20.5,-6.2,.5,.9],[41,-8.5,.6,.6]])S.cover(s,d,w,l);
  // The carriageway is a patchwork: trenches filled at different times, and paler worn stretches.
  for(const [a,b,d0,d1,c] of [[-1,5.5,-2.6,.6,"5d5c59"],[3,9,.8,2.7,"4a4947"],[14,18,-1.7,.5,"5b5a57"],[18,24,-1.7,.5,"5b5a57"],[24,30,.1,2.3,"474644"],[36,48,-2.1,-.1,"605e5a"],[48,60,0,1.8,"464543"],[60,69,-1.9,-.3,"5e5c58"],[66,76,.7,2.7,"5f5d59"],[74,82,-1.8,.2,"484745"]])S.area([[a,mid(a)+d0],[b,mid(b)+d0],[b,mid(b)+d1],[a,mid(a)+d1]],c,{kind:"asphalt",y:.012});
  // Pale stone with tactile ribs along the foot of The Jervois (2024-06).
  S.area([[62,1.25],[78.3,1.15],[78.3,2.4],[62,2.5]],"cfc7b4",{kind:"stone",y:.016,dirt:.5});for(let i=0;i<5;i++)S.line(62.2,1.45+i*.11,78.1,1.35+i*.11,"a59d8b",.045);
  // Relaid bricks: brighter where the pavement was dug up.
  for(const [a,b,d0,d1,c] of [[2.4,4.4,-4.4,-3.6,"a4553f"],[12,13.6,3.3,4.2,"96604e"],[78,80,-1.6,-.6,"a4553f"],[60,63,-.8,.1,"8d5b4a"]])S.area([[a,d0],[b,d0],[b,d1],[a,d1]],c,{kind:"tile",y:.017,dirt:.5});
  S.lamp("even",6.3,.9,1.6,{h:9,tag:true});S.lamp("even",33,.5,1.6,{h:8.5});S.lamp("even",63,.5,1.6,{h:8.5});S.lamp("even",85.5,.5,1.5,{h:8.5});S.trolley("even",5.7,.8,Math.PI);
  S.parking("even",13.8,.5,Math.PI);S.parking("even",38,.5,Math.PI);S.parking("even",73,.5,Math.PI);S.parking("even",101.2,.4,1.4);S.post("even",12.4,.6,2.4);S.post("even",12,.6,3.1);
  S.name("odd",79.6,1,0,["Jervois Street","蘇杭街","61-85","87-123"]);S.plate("odd",76.4,.6,0,{v:2.0,w:.6,h:.6,draw:(c,w,h)=>{c.fillStyle="#8f9596";c.fillRect(0,0,w,h);}});S.oneway("even",97.7,.5,.7);S.oneway("odd",96,4,-2.2);
  for(const s of [66.5,71.2,75.9])S.bollard("odd",s,.5);S.rail("odd",[[62.2,.7],[63.8,.7],[64.4,.9]]);S.cone("odd",26.6,.5);
  // The bin on the corner of Cleverly Street, by the one-way post (2023-03): its direction from a camera solved from eight
  // corners of buildings, its distance from its width in the picture; good to a metre or two.
  S.bin("odd",95.3,4.7,1.25,{side:2.2});S.crate("even",2.3,.85,.2,.62,.42,.42,"e9e7e1");S.crate("even",2.4,.85,.4,.6,.38,.4,"dcd9d1");S.crate("even",1.6,1.25,.1,.5,.75,.4,"b3261f");
  S.board("odd",8.35,2.2,-1.4,(c,w,h)=>{c.fillStyle="#ece7da";c.fillRect(0,0,w,h);for(let i=0;i<12;i++){c.fillStyle=["#a8683c","#8a4a2a","#c99a55","#6f7a3a"][i%4];c.beginPath();c.ellipse(w*(.2+.3*(i%3)),h*(.13+.24*Math.floor(i/3)),w*.12,h*.08,0,0,7);c.fill();}},{w:.7,h:1.2});
  S.board("odd",9.5,2.1,-1.5,(c,w,h)=>{c.fillStyle="#3a2416";c.fillRect(0,0,w,h);c.fillStyle="#c98a4a";c.beginPath();c.ellipse(w*.5,h*.24,w*.34,h*.14,0,0,7);c.fill();c.beginPath();c.ellipse(w*.5,h*.8,w*.36,h*.13,0,0,7);c.fill();letter(c,w,h,["腸粉皇",.5,.48,.12,"#f3e2bd",KAI]);letter(c,w,h,["茶餐廳",.5,.60,.10,"#f3e2bd",KAI]);},{w:.6,h:1.25});
}};
