// The fronts of Jervois Street, one by one, from the photographs listed in studio/districts/jervois.md.
// Lettering is only what a photograph shows; where a sign is hidden or unreadable the board stays blank.
// s runs from Morrison Street, d is positive on the odd side. Where two photographs differ the newer wins.
(window.HK_STREET_FRONTS??={})["jervois"]={origin:[-43,-49],along:[.6901,.7237],
// Walls that are drawn here instead of by blocks.js: left and right end as [s, d, s, d], and how far up if not all the way.
cuts:[[7.4,5.7,14.5,5.1],[14.5,5.1,23.1,7],[23.7,4.3,35.7,3],[36.3,3,40.4,3.4],[40.4,3.4,44.2,4.6],[44.5,3.7,53,2.8],[61.7,2.5,78.3,2.4],
  [18.3,-7.1,1.3,-5],[26.2,-8,18.3,-7.1],[37.4,-9.1,26.2,-8],[72.1,-10.5,68.2,-10.5],[77.4,-10.6,72.1,-10.5],[88.2,-10.7,77.4,-10.6],
  [-1.5,6.5,7.2,5.8,4.7],[53,4.2,60.8,5.8,4.6],[60.4,-10.5,39.5,-9.1,6.2],[68.2,-10.5,60.5,-10.5],[102.9,-6.8,97.9,-8,4.75],[97.9,-8,97.9,-23.2,4.75],
  [43.09,67.65,49.84,72],[21.69,58.86,30.14,61.36]],
make({front,street,odd,even,mid,letter,rand}){
  const range=(n,f)=>Array.from({length:n},(_,i)=>f(i)),pick=a=>a[Math.floor(rand()*a.length)];
  const KAI={kai:true},LATIN={latin:true};
  const parapet=(F,h,c,o)=>F.box(0,F.L,h,h+1.1,-.2,.06,{colour:c,dirt:.8,...o});

  // ==== Odd side, from Morrison Street eastwards. ====
  { // The corner tower: only its two shops are drawn here (2023-05).
    const F=front(-1.4,6.5,7.2,5.8,{out:.24}),c="6b6a66";
    const a=F.shop(.3,3.7,{top:2.7,type:"open",goods:.95,room:"b9b49a",inside:.22,floor:"5a564e"}),b=F.shop(4.1,7.9,{top:3.0,type:"shutter",c:"8f8a80",colour:"8b867c"});
    F.wall(0,F.L,0,4.7,[a,b],{colour:c,kind:"tile"});F.box(0,F.L,4.55,5.35,-.24,.95,{colour:"26282a",kind:"metal",dirt:.4});
    F.sign(.3,3.8,2.85,3.75,{ground:"6c7a4e",edge:"c9b56a"});F.awning(.1,3.9,3.1,{reach:1.5,drop:.55,colour:"24573f",scallop:false});
    F.sign(4.0,8.0,3.15,4.4,{ground:"242322",draw:(x,w,h)=>{x.fillStyle="#5a211c";x.fillRect(w*.10,h*.2,w*.42,h*.6);x.strokeStyle="#b08a45";x.lineWidth=3;x.strokeRect(w*.12,h*.25,w*.38,h*.5);}});
    F.blade(4.2,3.5,4.6,{reach:1.0,ground:"f0efe9",draw:(x,w,h)=>{x.fillStyle="#333";for(let i=0;i<6;i++)x.fillRect(w*.15,h*(.14+.13*i),w*(.7-.08*(i%3)),h*.05);}});
    F.foot();for(let i=0;i<5;i++)F.box(.5+i*.62,1.0+i*.62,.02,.35+.25*rand(),.05,.5,{colour:pick(["4e7a35","b8512f","d0a53a","7b3f73"]),kind:"plaster",small:true});
  }
  { // 121–123: cream tong lau, a stair in the middle, bays from the third floor up (2023-05, 2026-12).
    const F=front(7.4,5.7,14.5,5.1),h=25.4,wall="e6cfab",o={colour:wall,dirt:.62},holes=[],lv=k=>4.55+k*2.98,frame="c5c3b8",L=F.L;
    const left=F.shop(.12,2.72,{top:2.95,type:"glass",panes:2,frame:"9b7443",room:"e2c18c",goods:0,lit:1,floor:"8a7b66"}),door=F.gate(3.05,3.8,{top:2.45,colour:"232323",behind:"3a332b"}),right=F.shop(4.55,6.6,{top:2.55,type:"glass",panes:2,frame:"8a4a2c",room:"c9c6bd",goods:0,sill:.32});
    holes.push(left,door,right);
    for(let k=0;k<7;k++){
      const v=lv(k);holes.push(F.window(2.98,3.80,v-.85+(k?0:.35),v+.10+(k?0:.35),{panes:2,frame:"d6d4c8",glass:"4c6462",curtain:null}));
      if(k<2){
        holes.push(F.window(.62,2.25,v+.55,v+2.05,{panes:3,top:.3,frame,curtain:"b9b5a8"}),F.window(4.55,6.1,v+.55,v+2.05,{panes:3,top:.3,frame,curtain:"9b978c"}));
        for(const [a,b] of [[.45,2.4],[4.38,6.3]]){F.box(a,b,v+2.1,v+2.2,0,.32,o);F.box(a+.1,b-.1,v+.45,v+.55,0,.12,o);}
      }else for(const [a,b] of [[.32,2.8],[4.15,6.92]]){
        // The bay: a box .85 m deep on a sloping foot, glazed across its front.
        const g=F.window(a+.12,b-.12,v+.85,v+2.35,{w:.85,panes:4,top:.28,frame,curtain:pick([null,"c7c2b2","a7a294","8f958f"]),deep:.1});
        F.wall(a,b,v+.1,v+2.75,[g],{...o,w:.85});for(const [x,n] of [[a,"r"],[b,"l"]])F.box(Math.min(x,x),x+1e-3,v+.1,v+2.75,0,.85,{...o,skip:"bft"+n});
        F.box(a,b,v+2.72,v+2.8,0,.93,o);
        F.slope(a,b,v-.55,.05,v+.1,.85,{...o,light:1.5});
      }
      if(k!==1&&k!==4)F.ac(k%2?1.0:1.9,v+(k<2?1.6:1.75),{type:"window",w:k<2?0:.85,wide:.62});
      if(k!==0)F.ac(k%3?5.2:5.9,v+(k<2?1.62:1.78),{type:"window",w:k<2?0:.85,wide:.62});
    }
    F.wall(0,L,0,h,holes,o);parapet(F,h,wall,o);
    F.ac(2.2,5.05);F.ac(6.55,5.0,{wide:.72});F.ac(6.35,8.3,{wide:.74});
    const cream={colour:"e2c9a2",dirt:.35};F.pipe([[2.88,h,.06],[2.88,12.2,.06],[2.62,11.7,.06],[2.62,9.9,.06],[2.86,9.5,.06],[2.86,4.9,.06]],.04,cream);F.pipe([[3.98,h-3,.06],[3.98,9.2,.06],[4.12,8.9,.06],[4.12,5.2,.06]],.032,cream);F.pipe([[L-.10,10.2,.07],[L-.10,7.6,.07],[L-.3,7.3,.07],[L-.3,4.5,.07]],.04,cream);
    // The old stone round the stair door, and the plaster gone on either side of it.
    for(const [a,b] of [[2.84,3.05],[3.8,4.02]])F.box(a,b,0,2.68,0,.05,{colour:"7b7a72",kind:"stone",dirt:1});F.box(2.84,4.02,2.45,2.68,0,.05,{colour:"7b7a72",kind:"stone",dirt:1});F.patch(2.72,3.1,.1,3.2,"857a69");F.patch(3.78,4.3,.1,3.2,"857a69");F.patch(L-.5,L,.2,5,"8f8878");F.pipe([[2.78,4.4,.08],[2.78,.1,.08]],.03,{colour:"cfcabb"});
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
    holes.push(F.gate(4.1,5.9,{top:2.7,bars:0,colour:"6f7276",behind:"4a4a48",deep:.5}),F.shop(6.4,10.6,{top:2.75,panes:4,type:"glass",frame:"141414",room:"8f6d45",goods:.2,lit:.9}),F.shop(10.9,14.4,{top:2.75,panes:3,type:"glass",frame:"5b4a35",room:"d5b98c",goods:.85,lit:1.05}),F.shop(.4,3.6,{top:2.75,type:"shutter",colour:"7f7d77"}),F.shop(15.0,16.45,{top:3.2,type:"open",goods:0,inside:1.4,room:"55524b",lit:.5,floor:"4a4843"}));
    holes.push({u0:2.2,u1:14.9,v0:3.95,v1:5.55,deep:.9});F.plane(2.2,14.9,3.95,5.55,-.9,{colour:"242423"});for(const x of [4,6.4,10.75])F.box(x,x+.3,3.95,5.55,-.9,-.05,{colour:wall,kind:"pebble"});
    F.box(4.35,5.75,2.72,3.8,.0,.06,{colour:"a5a39b",kind:"stone"});F.sign(4.3,5.95,3.05,3.6,{ground:null,deep:.08,lines:[["東利商業大廈",.5,.36,.42,"#33312d",{weight:600}],["TUNG LEE COMMERCIAL BUILDING",.5,.76,.18,"#33312d",LATIN]]});
    F.sign(6.35,10.65,2.85,3.75,{ground:"121319",deep:.2,glow:.05,draw:(x,w,h)=>{x.fillStyle="#d98a3c";x.fillRect(0,0,h*.95,h);x.fillStyle="#fff";x.beginPath();x.moveTo(h*.28,h*.2);x.lineTo(h*.68,h*.2);x.lineTo(h*.28,h*.8);x.lineTo(h*.68,h*.8);x.fill();},lines:[["OnTime",.6,.38,.50,"#eef2f7",{latin:true,weight:900}],["Coffee & Kitchen",.6,.80,.24,"#eef2f7",LATIN]]});
    F.sign(10.9,14.4,2.85,3.6,{ground:"171512",edge:"b9912f",deep:.16,glow:.04,lines:[["Monsieur",.5,.22,.2,"#d8b04a",{latin:true,italic:true}],["CHATTÉ",.5,.52,.4,"#e2bb55",{latin:true,weight:700}],["FRANCE",.5,.82,.18,"#d8b04a",LATIN]]});
    for(const [u,v] of [[7.1,4.05],[8.4,4.05],[9.6,4.1],[9.75,4.85],[11.5,4.8],[11.5,4.02],[12.5,4.02],[13.5,4.02]])F.ac(u,v,{wide:.92,w:-.5,drip:false,colour:"dcdad2"});
    F.box(0,L,5.55,6.5,0,.75,{colour:"98948a",dirt:.8});
    // Over the car entrance at the east end: a canopy in dark tile, lit from below, a church's cross and the height bar (2024-06).
    F.box(14.9,L+1.3,5.9,7.3,0,2.3,{colour:"3f4345",kind:"tile",dirt:.4,skip:"bu"});F.box(15,L+1.2,5.86,5.9,.1,2.2,{colour:"ffe2a0",kind:"lamp",skip:"b"});for(const w of [.75,1.55])F.box(14.9,L+1.3,5.74,5.86,w-.05,w+.05,{colour:"2b2f33",kind:"metal",skip:""});
    F.blade(15.1,4.45,5.05,{reach:1.75,from:.35,ground:"eeeaf0",edge:"9a96a0",glow:.25,lines:[["上環浸信會",.5,.36,.50,"#7a4a9c",{fit:.92}],["Sheung Wan Baptist Church",.5,.80,.24,"#4a4550",{serif:true,weight:600}]]});F.blade(15.08,3.55,5.8,{reach:.62,from:.92,deep:.12,ground:"eeeaf0",edge:"9a96a0",glow:.25,lines:[["3-4/F",.5,.16,.05,"#4a4550",LATIN],["歡迎",.5,.80,.10,"#5a4a78",{}],["赴會",.5,.92,.10,"#5a4a78",{}]]});
    F.blade(15.9,3.3,3.55,{reach:2.2,from:.1,deep:.06,ground:"e2ae1f",draw:(x,w,h)=>{x.fillStyle="#1a1a18";for(let i=0;i<9;i++){x.beginPath();x.moveTo(w*(.5+i*.06),h);x.lineTo(w*(.53+i*.06),h);x.lineTo(w*(.56+i*.06),0);x.lineTo(w*(.53+i*.06),0);x.fill();}},lines:[["高度限制3.5米",.26,.55,.7,"#1a1a18",{fit:.44}]]});
    for(let k=0;k<2;k++){const v=7.1+k*4.5;for(let i=0;i<5;i++)holes.push(F.window(.6+i*3.2,3.3+i*3.2,v+.9,v+3.2,{panes:4,frame:"4a4d4f",curtain:pick([null,"b9b5a8"])}));}
    F.wall(0,L,0,16.3,holes,o);F.box(0,L,16.3,17.4,-.2,.05,o);F.foot();
  }
  { // 89 The Jervois: white stone slabs, a louvred slot over them, a green marble edge (2024-06).
    const F=front(79.7,2.5,87.6,4,{out:.16}),L=F.L,stone={colour:"e6eaec",kind:"stone",dirt:.12};const d={u0:.45,u1:1.75,v0:.02,v1:2.9,deep:.03};F.plane(.45,1.75,.02,2.9,-.03,{...stone,colour:"b4b2ac"});
    F.wall(0,L-.65,0,3.75,[d],stone);F.box(L-.65,L,0,12,-.1,.04,{colour:"49675b",kind:"stone",dirt:.1});for(let i=0;i<9;i++)F.patch(L-.62,L-.04,.4+i*1.25,1.5+i*1.25,"a9c4b4",{w:.045});
    F.plane(0,L-.65,3.75,4.55,-.12,{colour:"232527",kind:"grille"});F.box(0,L-.65,4.55,5.5,-.1,.55,stone);F.wall(0,L-.65,5.5,12,[],stone);F.box(1.75,L-.4,0,.28,0,.05,{colour:"a59c90",kind:"pebble"});for(const u of [1.95,3.05])F.box(u-.006,u+.006,.3,3.7,0,.008,{colour:"8f8e8a",small:true});
    F.sign(4.1,5.9,2.0,2.75,{ground:null,deep:.012,draw:(x,w,h)=>{x.fillStyle="#a9a8a4";x.fillRect(w*.3,h*.36,w*.4,Math.max(1,h*.012));},lines:[["THE",.5,.20,.17,"#a3a29e",{serif:true,weight:400,gap:.075}],["JERVOIS",.5,.68,.42,"#9b9a96",{serif:true,weight:400,gap:.135}]]});F.sign(3.2,4.2,1.0,1.4,{ground:null,deep:.012,lines:[["F.S. SPRINKLER INLET",.5,.3,.28,"#5b5a57",{serif:true}],["消防花灑入水掣",.5,.72,.28,"#7b7a76",{weight:500}]]});F.sign(4.5,5.4,1.0,1.4,{ground:null,deep:.012,lines:[["F.S. INLET",.5,.3,.32,"#5b5a57",{serif:true}],["消防入水掣",.5,.72,.30,"#7b7a76",{weight:500}]]});F.foot(.8);
  }

  // ==== Even side; the left end of each front is its eastern one. ====
  { // 134–138: three houses under one coat of paint. Blue in 2023, taupe with pale piers by 2026-12.
    const F=front(18.3,-7.1,1.3,-5),L=F.L,h=18.4,taupe={colour:"94827b",dirt:.7},pale={colour:"b7bfcf",dirt:.75},ledge={colour:"5d5054",dirt:.6},holes=[],each=2.86,cols=[[.55,2.55],[3.3,5.0],[5.75,7.6],[8.3,10.1]];
    holes.push(F.shop(.45,5.3,{top:2.75,type:"open",goods:1,room:"b7ab93",inside:3,half:.35,colour:"7a766d"}),F.shop(6.5,10.6,{top:2.75,type:"glass",panes:3,frame:"d8d2c6",room:"a88f6e",goods:0,lit:.8}),F.shop(11.3,14.2,{top:2.7,type:"shutter",colour:"8a8883"}),F.shop(14.35,16.9,{top:2.7,type:"shutter",colour:"82807b"}));
    const lower=[{u0:.45,u1:.45,v0:0,v1:0}];
    for(let k=0;k<5;k++){
      const v=4.1+k*each;
      for(const [a,b] of cols){holes.push(F.window(a,b,v+.95,v+2.55,{panes:3,top:.32,frame:"39424f",curtain:pick([null,"c7c2b2","b9b5a8","8f958f","9b7443"])}));if(rand()<.62)F.ac(a+.4+rand()*(b-a-.8),v+(rand()<.75?1.92:1.0)+.1*rand(),{type:"window",wide:.56+.12*rand()});}
      holes.push(F.window(11.0,16.5,v+.95,v+2.55,{panes:6,top:.32,frame:"39424f",curtain:pick([null,"b9b5a8","c7c2b2"])}));if(k%2===0)F.ac(12+rand()*3,v+1.95,{type:"window",wide:.62});if(k===1)F.ac(10.55,v+.3,{wide:.75});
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
    for(const [u,w,n,c] of [[.75,.32,5,"b9361f"],[1.2,.35,6,"c2451f"],[1.62,.30,4,"d06a22"],[2.05,.34,2,"d9b02a"],[4.2,.34,3,"2f6b8f"],[4.62,.32,5,"b9361f"],[5.0,.30,2,"8a8a86"]])F.tubs(u,w,n,c);
    F.box(2.4,2.85,.02,.42,.15,.5,{colour:"a5794a",kind:"paint",small:true});for(let i=0;i<7;i++){const u=.7+i*.62;F.pipe([[u,.05,.2],[u+.08,1.5+.2*rand(),.03]],.012,{colour:pick(["c9a35a","3f7f5a","b43a2a"]),sides:4});}
    // Wares hung from a rail under the lintel.
    F.pipe([[.55,2.58,.12],[5.2,2.58,.12]],.012,{colour:"6b6862",sides:4});for(let i=0;i<13;i++){const u=.7+i*.35,l=.25+.4*rand(),r=.06+.07*rand();F.pipe([[u,2.58,.12],[u,2.5,.12]],.006,{colour:"4a4843",sides:4});F.pipe([[u,2.5,.12],[u,2.5-l,.12]],[r*.6,r],{colour:pick(["b9361f","c9c4b8","4a5a66","6f6a5e","8a8a86","2f3a44","c9a35a"]),sides:6,cap:true});}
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
    F.blade(2.8,7.3,8.35,{reach:2.1,from:.5,deep:.18,ground:"3d3a78",edge:"b9b4c8",glow:.12,lines:[["紫雲澗",.5,.34,.46,"#c8552f",{weight:800,gap:.28}],["MASSAGE SPA",.5,.76,.24,"#e6dcc8",LATIN]]});F.blade(5.3,8.4,9.3,{reach:1.0,from:.3,deep:.16,ground:"1d1520",edge:"6b2a24",glow:.12,lines:[["按摩",.5,.5,.42,"#c8402f",{weight:800}]]});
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
    F.plane(4,7,4.6,5.6,.02,{colour:"3a3d40",kind:"grille"});F.plane(5.9,7.1,3.95,4.5,.02,{colour:"3a3d40",kind:"grille"});F.ac(1,4.5);F.ac(2.2,4.5);
    // A deep slab on beams, and an open frame of concrete over the terrace behind it.
    const raw={colour:"858b8d",dirt:1};F.box(0,L,6.6,7.75,-.2,1.35,{...raw,skip:""});for(const u of [.15,2.6,5,7.3])F.box(u,u+.25,6.25,6.6,-.1,1.3,{...raw,light:.8});for(const u of [.1,L-.5])F.box(u,u+.4,7.75,10.9,-.2,.2,{...raw,skip:""});F.box(0,L,10.2,10.95,-.25,.25,{...raw,skip:""});
    F.plane(0,L,7.0,10.2,-3.2,{...raw,colour:"6f7577"});F.plane(.9,2.1,7.9,9.9,-3.15,{colour:"2f3336",kind:"grille"});F.box(3.2,6.6,9.2,9.28,-3.2,-1.4,{colour:"26292b",kind:"metal",skip:""});F.foot();
    // Lee Fung's tower stands about twelve metres back, over its own low front: pink, a blank cream strip down the middle.
    const B=front(55.4,-22.6,39.2,-22,{out:.35});B.plane(5.7,14.6,7.2,75,0,{colour:"ddd0ae",dirt:.8});for(const u of [8.6,13.7])B.pipe([[u,75,.08],[u,7.2,.08]],.09,{colour:"d9c08a"});for(let k=0;k<12;k++)B.plane(11.2,11.9,14+k*5.4,14.9+k*5.4,.02,{colour:"3a3f42",kind:"grille"});
    // Carbo Mansion behind it: the blank white flank.
    front(30,-32.3,30,-20.8,{out:.35}).plane(0,11.5,7.4,68.6,0,{colour:"dbd9d4",dirt:.8});
  }
  { // 112: a narrow old shophouse of three storeys, two balconies with wrought iron, gilt boards read from right to left (2024-06).
    // The survey gives 25 m with no storeys, the level of a house since pulled down; the photographs show three floors.
    const F=front(72.1,-10.5,68.2,-10.5),L=F.L,h=13.4,o={colour:"6b7072",dirt:.9},white={colour:"dcdad2",dirt:1},wood="2a1f1a";
    const shop=F.shop(.35,L-.35,{top:2.85,type:"open",goods:0,room:"6a231c",inside:1.8,lit:.95,floor:"5a4036"}),w1=F.window(.55,L-.4,4.75,7.6,{panes:6,rows:4,frame:wood,glass:"171514",curtain:null,bar:.07,deep:.3}),w2=F.window(.55,L-.4,8.5,11.2,{panes:4,top:.28,frame:"1d1c1b",glass:"2b3438",curtain:"5a6660",deep:.25});
    F.wall(0,L,0,h,[shop,w1,w2],o);F.box(0,L,h,h+.5,-.2,.12,white);F.box(-.02,.35,4.6,h,0,.10,white);
    for(let i=0;i<9;i++)F.box(.4+i*.38,.44+i*.38,.05,2.8,-.16,-.12,{colour:"8a231b",kind:"paint",small:true});for(const v of [.9,1.9])F.box(.35,L-.35,v,v+.05,-.17,-.11,{colour:"8a231b",kind:"paint",small:true});
    F.sign(.8,3.1,9.2,10.6,{w:-.23,deep:.01,ground:null,px:60,draw:(x,w,q)=>{x.fillStyle="#c9a24a";for(let i=0;i<7;i++)x.fillRect(w*(.08+.13*i),q*(.15+.3*(i%2)),w*.05,q*.35);}});
    // Each balcony: a white moulded edge in three steps, corner posts, and iron scrolls painted on nothing.
    const iron=(x,w,q)=>{x.strokeStyle="#141312";x.lineWidth=q*.045;x.strokeRect(2,q*.03,w-4,q*.94);x.lineWidth=q*.028;const n=9,c=w/n;for(let i=0;i<=n;i++){x.beginPath();x.moveTo(i*c,0);x.lineTo(i*c,q);x.stroke();}for(let i=0;i<n;i++)for(const [y,r] of [[.27,.19],[.70,.21],[.27,.09],[.70,.10]]){x.beginPath();x.arc((i+.5)*c,q*y,q*r,i%2,i%2+5.2);x.stroke();}};
    for(const [v,rail] of [[4.3,0],[7.95,1]]){for(const [a,b,w] of [[0,.14,.95],[.14,.26,1.05],[.26,.36,1.14]])F.box(-.05,L+.05,v+a,v+b,0,w,{...white,skip:"b"});
      F.sign(0,L,v+.38,v+1.35,{w:1.04,deep:.01,ground:null,px:95,draw:iron});F.sign(0,L,v+.38,v+1.35,{w:1.0,deep:.01,ground:null,px:30,draw:iron});F.pipe([[0,v+1.36,.02],[0,v+1.36,1.05],[L,v+1.36,1.05],[L,v+1.36,.02]],.025,{colour:"161514"});for(const u of [0,L])for(let i=0;i<7;i++)F.pipe([[u,v+.36,.1+i*.15],[u,v+1.36,.1+i*.15]],.01,{colour:"161514",sides:4});
      if(!rail)for(const u of [.06,L-.06])F.pipe([[u,v+.36,1.0],[u,7.95,1.0]],.05,{colour:u<1?"d9d7cf":"1d1c1b",sides:8});}
    const gilt={w:1.07,deep:.07,ground:"17130f",edge:"8f6d2c"};F.sign(.15,2.0,4.72,5.6,{...gilt,lines:[["林吉源",.5,.52,.5,"#d6a83c",{kai:true,gap:.27}]]});F.sign(2.03,L-.02,4.72,5.6,{...gilt,lines:[["和廣",.36,.52,.5,"#d6a83c",{kai:true,gap:.27}]]});
    F.awning(.2,L,12.3,{reach:1.25,drop:.75,edge:.2,colour:"8f1f2b",scallop:false});F.awning(.05,L-.05,3.75,{reach:1.7,drop:.7,edge:.22,colour:"d98a3a"});for(const u of [.02,L-.36])F.sign(u,u+.32,.4,2.8,{ground:"9b2620",deep:.06,lines:u<1?[["源吉林",.5,.2,.13,"#d6a83c",{kai:true,up:true}]]:[]});F.box(0,L,2.85,4.3,0,.12,{colour:"7c1f1a",kind:"paint",dirt:.5});F.foot();
  }
  { // 110: grey-painted concrete with deep beams; hosiery on the pavement (2024-06).
    const F=front(77.4,-10.6,72.1,-10.5),L=F.L,h=27.9,wall="5f6365",o={colour:wall,dirt:.8},holes=[F.shop(.3,L-.3,{top:2.7,type:"open",goods:.95,room:"e6e2d8",lit:1.25,inside:2.8})],each=(h-4.6)/8;
    for(let k=0;k<8;k++){const v=4.6+k*each;holes.push(F.window(.35,L-.35,v+.85,v+2.5,{panes:5,top:.25,frame:"6d6f70",glass:"23282b",deep:.35}));F.box(0,L,v-.25,v+.3,0,.32,o);if(k%2)F.ac(1+rand()*3,v+.36,{wide:.75,w:.02});}
    F.wall(0,L,0,h,holes,o);parapet(F,h,wall);F.box(-.05,L+.05,4.3,4.75,0,1.1,{...o,skip:"b"});
    F.sign(.2,L-.2,2.8,3.65,{ground:"ebe6de",deep:.18,lines:[["陳記",.44,.5,.68,"#b8232c",{kai:true,gap:.2}],["FITLADY",.85,.72,.22,"#b8232c",LATIN],["日本絲襪總經銷",.84,.36,.18,"#b8232c",{fit:.27}],["LADY",.1,.72,.22,"#b8232c",LATIN]]});F.awning(0,L,4.05,{reach:1.55,drop:.5,colour:"5e2a30",scallop:false});
    for(let i=0;i<11;i++){const u=.4+i*.42;F.box(u,u+.3,1.15,1.95,.02+.2*(i%2),.06+.2*(i%2),{colour:pick(["e9e6e0","d98aa0","b9c9d9","d9c9b0","5a5a62"]),kind:"cloth",small:true,skip:""});}for(let i=0;i<14;i++){const u=.45+i*.33,l=.5+.3*rand();F.box(u,u+.13,2.6-l,2.6,.08,.11,{colour:pick(["e9e6e0","d98aa0","2f6f78","3a3a40","b9c9d9"]),kind:"cloth",small:true,skip:""});}F.box(.4,L-.4,.02,.8,.05,.6,{colour:"d9d2c8",kind:"goods",dirt:.9,small:true});F.foot();
  }
  { // 106–108: no photograph of its front; plain, with the storeys and height on record.
    const F=front(88.2,-10.7,77.4,-10.6),L=F.L,h=20.8,wall="c4bfb2",o={colour:wall,dirt:.9},holes=[F.shop(.4,4.9,{top:2.8,panes:4,room:"dfe3df",goods:.8,lit:1.15}),F.gate(5.15,6.0,{top:2.5}),F.shop(6.3,L-.4,{top:2.8,panes:3,room:"d9c6a2",goods:.4,frame:"2e2a26"})];
    for(let k=0;k<5;k++){const v=4.5+k*3.26;for(let i=0;i<4;i++){const u=.6+i*2.6;holes.push(F.window(u,u+1.9,v+.95,v+2.45,{panes:3,top:.3}));if(rand()<.7)F.ac(u+.5+rand(),v+(rand()<.5?.1:1.9),{type:rand()<.5?"split":"window",wide:.7});}}
    F.wall(0,L,0,h,holes,o);parapet(F,h,wall);F.sign(.4,4.9,2.95,3.7,{ground:"8f9492"});F.sign(6.3,L-.4,2.95,3.7,{ground:"3a332c"});F.box(0,L,4.1,4.3,0,.9,{colour:"a9a498",dirt:.9,skip:"b"});F.pipe([[5.55,h,.1],[5.55,4.4,.1]],.06,{colour:"a7a396"});F.foot();
  }
  { // 104 Xiu Ping: green glass over a cream marble band, and the black corner shop: window, then door and steps at the corner (2023-03).
    const F=front(102.9,-6.85,97.9,-8,{out:.2}),L=F.L,pane={w:.12,deep:.06,rows:9,frame:"9fb0ad",glass:"66807c",curtain:null,bar:.04},a=F.shop(.55,2.75,{top:2.75,panes:2,frame:"e9e7e0",room:"4f4038",goods:0,sill:.95,lit:1.1}),b=F.shop(3.05,4.45,{top:2.75,panes:1,frame:"141414",room:"4f4038",goods:0,lit:1.1});
    F.wall(0,L+.2,0,3.75,[a,b],{colour:"181716",kind:"stone",dirt:.2});F.box(-.05,L+.38,3.75,4.75,-.2,.18,{colour:"d6cdb9",kind:"stone",skip:"b",dirt:.4});F.sign(1.2,3.9,3.9,4.55,{w:.18,ground:null,deep:.02,lines:[["秀平商業大廈",.5,.34,.46,"#5a4a33",{kai:true,fit:.7}],["XIU PING COMMERCIAL BUILDING",.5,.74,.2,"#5a4a33",LATIN]]});
    F.sign(1.2,4.2,2.95,3.6,{ground:null,deep:.03,glow:.5,lines:[["SCHRAGELS",.5,.54,.7,"#e2632b",{latin:true,weight:500}]]});for(let k=0;k<3;k++)F.box(3.0,4.55,.02,.16+.15*k,0,.9-.3*k,{colour:"9d978a",kind:"stone"});F.foot();
    F.window(0,L+.12,4.75,15.4,{...pane,panes:4});
    // The side on Cleverly Street: the same glass; beige slabs, a dark window, a cage of louvres, a shutter.
    const C=front(97.9,-8,97.9,-23.2,{out:.2}),K=C.L,e=C.window(1.7,3.9,1.0,2.9,{panes:2,frame:"3a342c",glass:"241f1b",curtain:null}),d=C.shop(4.6,7.4,{top:2.9,type:"shutter",colour:"4a423a"}),g=C.gate(8.8,10,{top:2.6,bars:0,behind:"4a433b"});C.wall(-.2,K,0,3.75,[e,d,g],{colour:"c6b698",kind:"stone",dirt:.45});C.box(-.38,1.6,3.75,4.75,-.2,.18,{colour:"d6cdb9",kind:"stone",skip:"b",dirt:.4});for(const [a,b,n] of [[-.12,4,3],[4,9.3,4],[9.3,K,4]])C.window(a,b,4.75,15.4,{...pane,panes:n});
    C.plane(1.6,8.2,3.05,4.75,.02,{colour:"4a463e"});for(let i=0;i<10;i++)C.box(1.6,8.2,3.05+i*.17,3.15+i*.17,.5,.56,{colour:"b5aa94",kind:"metal",skip:""});for(const u of [1.6,3.8,6,8.15])C.box(u,u+.06,3.0,4.78,.0,.56,{colour:"a39883",kind:"metal",skip:""});C.box(8.2,K,3.75,4.75,-.2,.18,{colour:"c9bda3",kind:"stone",dirt:.6});C.foot();
  }
  { // 100–102: stained white wall, on each floor a wide dark window, two slits and a wide barred one; a dark red canopy (2023-03).
    const F=front(113.6,-4.4,102.9,-6.9,{out:.24}),L=F.L,holes=[F.shop(.35,3.5,{top:2.6,type:"shutter",colour:"5b5955"}),F.gate(3.95,5.6,{top:3,behind:"3a2320",deep:.9,bars:0}),F.shop(5.95,10.6,{top:2.55,type:"shutter",colour:"5a5957"})];
    for(let k=0;k<3;k++){const v=5.2+k*3.05;holes.push(F.window(.5,3.9,v+.55,v+2.15,{panes:5,top:k?.3:0,frame:k?"4a4640":"b9bab4",glass:"241f1c",curtain:k?null:"8c5a52",deep:.2}),F.window(4.45,5.1,v+.35,v+2.2,{panes:1,frame:"3a3835",glass:"1d1b1a",curtain:null}),F.window(5.35,6.0,v+.35,v+2.2,{panes:1,frame:"8d8a80",curtain:null}),F.window(6.45,10.3,v+.5,v+2.15,{panes:6,rows:2,frame:"d3d4cf",curtain:"a9a69b",deep:.14}));F.ac(6.7,v+(k===1?-.25:.1),{wide:.8});if(k)F.ac(1.2+k*.8,v+.02,{type:"window",wide:.66});F.box(0,L,v+2.45,v+2.6,0,.10,{colour:"d8d4c8",dirt:1});}
    F.wall(0,L,0,15.4,holes,{colour:"d8d5cb",dirt:1});for(const [a,b,c,d] of [[0,4,4.8,8],[6,L,7.4,9.6],[3,L,10.6,12.4],[0,L,13.4,15.3]])F.patch(a,b,c,d,"8f8878");F.box(-.1,L,4.2,4.8,0,1.15,{colour:"5a2a25",kind:"tile",dirt:.5,skip:"b"});F.box(3.65,5.85,0,4.2,-.02,.1,{colour:"4c211f",kind:"tile",skip:"b"});F.gate(3.95,5.6,{top:3,behind:"3a2320",deep:-.12,bars:0,colour:"5a2a25"});
    F.sign(.3,3.55,2.65,3.75,{deep:.3,ground:"dfb51f",lines:[["TUTI CHICKEN",.5,.48,.34,"#b5921c",{latin:true}],["RESTAURANT",.5,.78,.14,"#b5921c",LATIN]]});F.sign(5.9,10.65,2.6,3.4,{deep:.3,ground:"2b2d30",lines:[["勇記海南雞",.5,.5,.6,"#eceae4",{kai:true,gap:.16}]]});
    for(const [u,v] of [[6.5,3.45],[7.6,3.45],[8.6,3.45]])F.ac(u,v,{wide:.95,drip:false,colour:"d9d3c4"});F.pipe([[9.3,3.75,.35],[10.5,3.75,.35]],.2,{colour:"6f7274",sides:12,kind:"metal",cap:true});F.box(L-.7,L,4.75,15.9,0,.25,{colour:"d3cfc3",dirt:1});F.foot();
  }
  { // 94–98: white fins from the canopy to the roof, straw-coloured panels under the windows, black boards (2023-03).
    const F=front(124,-2.2,113.6,-4.4,{out:.3}),L=F.L,h=20.6,n=8,b=L/n,holes=[F.shop(.4,4.4,{top:2.6,type:"shutter",colour:"77756f"}),F.shop(4.9,7.4,{top:2.6,type:"shutter",colour:"5b5955"}),F.shop(7.9,L-.3,{top:2.6,panes:2,room:"d6b98c",goods:.6,frame:"2b2a28"})];
    for(let k=0;k<5;k++){const v=4.7+k*3.15;for(let i=0;i<n;i++){holes.push(F.window(i*b+.2,(i+1)*b-.2,v+1.15,v+2.75,{panes:2,top:.3,frame:"b9bab4",deep:.12,bar:.05}));F.box(i*b+.18,(i+1)*b-.18,v+.12,v+1.05,0,.03,{colour:"d6bd86",dirt:.8});if(rand()<.32)F.ac((i+.5)*b,v+1.5+rand()*.7,{type:"window",wide:.6});}F.box(0,L,v+2.85,v+3.1,0,.10,{colour:"dedbd2",dirt:.8});}
    F.wall(0,L,0,h,holes,{colour:"d9d6cc",dirt:.8});for(let i=0;i<=n;i++)F.box(i*b-.09,i*b+.09,4.6,h,0,.42,{colour:"e4e1d8",dirt:.8});F.box(L-.45,L,4.6,h+1.2,0,.42,{colour:"dedbd2",dirt:.9});F.box(0,L,h,h+1.1,-.3,.1,{colour:"e8e6df",dirt:.6});
    F.box(0,L,4.1,4.55,-.3,1.0,{colour:"232323",kind:"metal",skip:"b"});F.sign(.4,4.4,2.7,3.6,{ground:"3a3c3e"});F.sign(4.7,7.5,2.7,3.75,{ground:"141414",lines:[["香港仔魚蛋王",.5,.62,.34,"#c98a3a",{kai:true,fit:.8}]]});F.sign(7.8,L-.1,2.7,3.75,{ground:"1b1b1b",lines:[["順興行",.5,.36,.40,"#66645e",{kai:true,gap:.2}],["SHUN HING HOO",.5,.76,.2,"#7a7770",{serif:true}]]});for(const u of [5.2,6.3,8.4,9.4])F.ac(u,3.78,{wide:.7,bracket:false,drip:false});F.foot();
  }
  { // The hotel podium on the far corner: pale panels over a brown band, a wedge of a canopy (2023-03).
    for(const [a,b,c,d,canopy] of [[91.9,28.8,96.8,4.3,0],[96.8,4.3,119.7,8.9,1]]){const F=front(a,b,c,d,{out:.12}),L=F.L;F.plane(0,L,4.6,14.05,0,{colour:"e2ded6",kind:"stone",dirt:.3});F.box(-.1,L+.1,6.1,7.3,-.1,.35,{colour:"a08a7c",kind:"stone",dirt:.4,skip:"b"});F.box(-.1,L+.1,4.55,4.75,-.1,.2,{colour:"a08a7c",kind:"metal",skip:"b"});F.box(0,L,9.6,9.7,0,.05,{colour:"a39c90"});
      if(canopy){F.box(1,13,3.95,4.3,-2.4,2.6,{colour:"a38b74",kind:"paint",dirt:.4,skip:""});}}
  }
  // ==== Bonham Strand, two fronts between the landmarks there. Both are set out from cameras solved on photographs. ====
  // What the shared surfaces have not got, both fronts want: glazed mosaic in a square grid of 24 mm, and mould or torn paper with ragged edges.
  const hash=(a,b)=>{const n=Math.sin(a*127.1+b*311.7)*43758.5453;return n-Math.floor(n);},smooth=(x,y)=>{const i=Math.floor(x),j=Math.floor(y),a=x-i,b=y-j,f=a*a*(3-2*a),g=b*b*(3-2*b);return (hash(i,j)*(1-f)+hash(i+1,j)*f)*(1-g)+(hash(i,j+1)*(1-f)+hash(i+1,j+1)*f)*g;},
    noise=(x,y)=>.5*smooth(x,y)+.3*smooth(x*2.7+9,y*2.7)+.2*smooth(x*6.1+31,y*6.1),mix=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*Math.min(1,Math.max(0,t)));
  // Painted cell by cell: `tone` gives the colour at (u, v) in metres on that front, or nothing where the wall behind shows.
  const painted=(F,u0,u1,v0,v1,w,px,step,tone)=>F.sign(u0,u1,v0,v1,{w,deep:0,ground:null,px,draw:(c,W,H)=>{for(let y=0;y<H;y+=step)for(let x=0;x<W;x+=step){const t=tone(u0+(u1-u0)*(x+step/2)/W,v1-(v1-v0)*(y+step/2)/H);if(t){c.fillStyle=`rgb(${t.map(Math.round)})`;c.fillRect(x,y,step+.3,step+.3);}}}});
  // A wall of small square mosaic: the shared panel joints drawn close, cut round its openings like F.wall, and over the
  // whole of it the marks of the rain in the colour `stain`.
  const mosaic=(F,u0,u1,v0,v1,holes,{w=0,stain,colour,light=1})=>{
    const o={colour,kind:"panel",dirt:0,mark:.3,light},vs=[...new Set([v0,v1,...holes.flatMap(h=>[h.v0,h.v1])])].filter(v=>v>=v0&&v<=v1).sort((a,b)=>a-b),put=(a,b,c,d)=>{if(b-a<1e-3)return;const q=[[a,c],[b,c],[b,d],[a,d]];F.plane(a,b,c,d,w,{...o,uv:q.map(([x,y])=>[x*23.33,y*80.4])});if(stain)F.plane(a,b,c,d,w+.008,{kind:"patch",colour:stain,mark:.3,dirt:0,uv:q.map(([x,y])=>[x*2.6,y*.9])});};
    for(let i=0;i+1<vs.length;i++){let at=u0;for(const h of holes.filter(h=>h.v0<vs[i+1]-1e-3&&h.v1>vs[i]+1e-3).sort((a,b)=>a.u0-b.u0)){put(at,h.u0,vs[i],vs[i+1]);at=h.u1;}put(at,u1,vs[i],vs[i+1]);}
    for(const h of holes){const z=w-h.deep,r={colour,dirt:.8,light:light*.7};F.box(h.u0-.002,h.u0,h.v0,h.v1,z,w,{...r,skip:"bftul"});F.box(h.u1,h.u1+.002,h.v0,h.v1,z,w,{...r,skip:"bftur"});F.box(h.u0,h.u1,h.v1,h.v1+.002,z,w,{...r,skip:"bftlr"});if(h.v0>.3)F.box(h.u0,h.u1,h.v0-.002,h.v0,z,w,{...r,skip:"bfulr"});}
  };
  // An opening cut a little wider than its window, so that the two sets of edges do not lie in one plane.
  const wide=q=>({...q,u0:q.u0-.006,u1:q.u1+.006,v0:q.v0-.006,v1:q.v1+.006});
  // Windows as the photographs have them, every sash shut.
  const shut=(F,u0,u1,v0,v1,{panes=1,...o})=>{const q=F.window(u0,u1,v0,v1,{...o,panes:1}),z=(o.w??0)-(o.deep??.18),b=(o.bar??.045)/2;for(let i=1;i<panes;i++){const x=u0+(u1-u0)*i/panes;F.box(x-b,x+b,v0+b,v1-b,z,z+.046,{kind:"metal",colour:o.frame,skip:"btu",dirt:.3});}return q;};
  // The east face of 115 lies in shade, which darkens and cools what is painted on it. Measured with a grey scale: SEEN is what
  // comes out for each step of PAINT, so a colour read off the photograph can be turned back into the paint that gives it.
  const PAINT=[0,36,72,137,180,216,252],SEEN=[[0,17,41,107,144,173,196],[0,26,55,126,163,190,209],[0,33,64,140,177,200,217]],shaded=c=>c.map((v,k)=>{const t=SEEN[k];let i=1;while(i<6&&v>t[i])i++;return Math.min(255,PAINT[i-1]+(PAINT[i]-PAINT[i-1])*(v-t[i-1])/(t[i]-t[i-1]));});
  const LI='"Libian TC","Libian SC","LiSu","STLiti","Baoli TC","Kaiti TC","KaiTi",serif',KAISHU='"Kaiti TC","STKaiti","KaiTi","Noto Serif TC",serif',XING='"Xingkai TC","STXingkai","Xingkai SC","Kaiti TC","KaiTi",serif';
  // Written by hand: a face, a stretch across, and a stroke as heavy as the brush.
  const brush=(c,text,x,y,px,ink,face,{across=1,lean=0,heavy=0}={})=>{c.save();c.translate(x,y);c.transform(across,0,lean,1,0,0);c.font=`700 ${px}px ${face}`;c.textAlign="center";c.textBaseline="middle";c.fillStyle=c.strokeStyle=ink;c.lineJoin="round";c.lineWidth=px*heavy;if(heavy)c.strokeText(text,0,0);c.fillText(text,0,0);c.restore();};
  const smudges=(c,x,y,w,h,n,ink,up=false)=>{c.fillStyle=ink;for(let i=0;i<n;i++)for(let k=0;k<3;k++){const s=up?h/n:w/n,a=up?w:h;up?c.fillRect(x+a*(.1+.5*rand()),y+i*s+s*.8*rand(),a*(.2+.4*rand()),Math.max(1,s*.16)):c.fillRect(x+i*s+s*.7*rand(),y+a*(.1+.7*rand()),s*(.15+.4*rand()),Math.max(1,a*.14));}};

  { // The bare side of 115 over no. 113, and the same wall going on up behind it: black mould running down from the top, a ragged
    // white patch where the render came away, brown-grey below (2022-11).
    const F=front(30.95,60.1,21.86,74.22,{out:.02}),L=F.L,tone=(u,v)=>{
      const n=noise(u*2.4,v*1.1),f=noise(u*9+3,v*4.5),run=noise(u*6+11,v*.5),fine=noise(u*21,v*13),high=Math.min(1,Math.max(0,(v-10.5)/6));let c=mix([156,146,126],[192,183,163],n*1.6-.35);
      // Mould: nearly all over at the top, in runs lower down, and heavy where the roof and the balcony of 113 keep the wall wet.
      const wet=.56*high+(run*.8+f*.4+fine*.25-.72)*(.7+.5*high)+(u<.25&&v>12?.18:0)+(u>1.0&&v>12.4&&v<16?.55*noise(u*3,v*1.4):0)+(u>1.0&&v>6.6&&v<8.6?.75*(noise(u*3+5,v*2)-.3):0);c=mix(c,[68,63,50],Math.min(.88,wet*1.35));
      const edge=.80+.75*(noise(v*1.1,7)-.5)+.45*(noise(v*4,2)-.5)-Math.max(0,v-11.4)*.5-Math.max(0,9.6-v)*.5;if(v>8.8&&v<12.9&&u<edge)c=mix([178,176,168],[203,201,194],f*1.8-.4);else if(v<9.8&&f+.25*fine>.66)c=mix(c,[196,190,176],.6);
      if(v<6.2)c=mix(c,[62,59,52],.5*noise(u*5,v*3)+(5.9-v)*.5);return shaded(c);};
    for(const [a,b] of [[5.6,12.9],[12.9,20.2]])painted(F,0,1.92,a,b,.03,40,1,tone);painted(F,1.92,7.2,16,20.2,.03,30,1.5,tone);painted(F,.2,7.2,20.2,25.5,.03,30,1.5,tone);F.plane(1.92,L,5.6,16,.02,{colour:"b3a386",dirt:1});F.plane(7.2,L,16,25.5,.02,{colour:"94836a",dirt:1});F.plane(1.5,L,0,5.6,.03,{colour:"8f8470",dirt:1});
    // Below it the first floor is open at the side: thin iron posts, a rail, dark behind.
    for(const u of [.45,.95,1.42])F.box(u-.018,u+.018,4.72,5.6,-.02,.02,{colour:"77756d",kind:"metal",small:true,skip:""});F.box(0,1.5,4.70,4.74,-.02,.02,{colour:"77756d",kind:"metal",small:true,skip:""});F.box(0,1.5,5.52,5.6,-.1,.05,{colour:"5a564c",skip:""});
  }
  { // Lee Man Commercial Building, 105–107: shop and first floor on the street line, a canopy with the name, then on every floor
    // a bay of its own with canted ends, set back above the fourth (2020-03; the upper floors also 2025-02 and 2025-05). The front
    // is 7.8 m, in the photographs as in the Lands Department's record; a narrow dark joint is left to no. 99.
    const A=[43.09,67.65],B=[50.62,72.5],F=front(...A,...B,{out:.02,dirt:.9}),L=F.L,l0=.21,R=8,wall={colour:"bdbab4",stain:"98938a"},iron="3f4043",old={colour:"b4b2ae",dirt:.9};
    const Z=(u,w)=>{const a=(B[0]-A[0])/L,b=(B[1]-A[1])/L;return [A[0]+a*u+b*w,A[1]+b*u-a*w];};
    // One floor's bay: glazed round three sides, a thin lip below, and concrete that slopes back to the wall behind at `low`.
    const bay=([u0,u1,u2,u3],back,face,sill,head,panes,low,{lip=.17,shade=1.5}={})=>{
      const o={colour:"a3968c",dirt:.6,light:shade},T=face-back,D=sill-lip-low;
      for(const [p,q,n] of [[Z(u1,face),Z(u2,face),panes],[Z(u0,back),Z(u1,face),1],[Z(u2,face),Z(u3,back),1]]){
        const G=front(...p,...q),l=G.L;for(let i=0,k=n>1?3:1;i<k;i++)shut(G,l*i/k,l*(i+1)/k,sill,head,{deep:0,frame:iron,bar:.05,panes:Math.ceil(n/k),glass:pick(["3b332d","332c28","453c34"]),curtain:rand()<.6?pick(["6b6058","5a5149","77706a","6d6963"]):null});
        G.box(-.03,l+.03,sill-lip,sill,-.2,.05,{colour:"b0ada6",dirt:.9,skip:"b"});G.box(-.02,l+.02,head,head+.05,-.2,.05,{colour:"45443f",kind:"metal",skip:"b"});
        // The canted ends slope on one plane down to the corner where the middle meets the wall: strips along the lip, each as long as it shows.
        if(n===1){const a=Math.sqrt(l*l-T*T),N=12,deepest=l/(a/T+T/a),left=p[0]===Z(u0,back)[0];for(let i=0;i<N;i++){const q=deepest*i/N,z=deepest*(i+1)/N,m=(q+z)/2,k0=q*a/T-.03,k1=l-m*T/a,y=sill-lip-.001;if(k1-k0>.01)G.slope(left?k0:l-k1,left?k1:l-k0,y-D*z/deepest,-z,y-D*q/deepest,-q,o);}}
      }
      F.slope(u1,u2,low,back+.004,sill-lip,face,o);for(const u of [u1,u2])F.pipe([[u,sill-lip,face-.01],[u,low,back]],.016,{colour:"948d86",sides:5,dirt:.3});
      street.area([Z(u0,back),Z(u1,face),Z(u2,face),Z(u3,back)],"6b6862",{kind:"plaster",y:head+.058});
    };
    // Ground floor and first floor: mosaic, with the wall's ends standing free of both neighbours.
    const way={u0:.56,u1:1.69,v0:0,v1:2.88,deep:.3},shop={u0:2.19,u1:5.82,v0:0,v1:2.64,deep:.1},band=F.window(.78,7.72,4.82,6.0,{deep:.4,panes:10,frame:"2f2a27",glass:"1a1614",curtain:null}),bars=F.window(6.44,7.46,1.5,2.72,{deep:.14,panes:1,frame:"4d4a45",glass:"14110f",curtain:null});
    mosaic(F,l0,R,0,5.78,[way,{...shop,u0:2.184,u1:5.826,v1:2.646},wide(band),wide({...bars,deep:.14})],wall);F.box(l0,R+.04,0,5.78,-1.24,-.005,{colour:"4a4038",dirt:1,skip:"bftu"});F.box(R+.03,R+.046,0,5.78,-.42,-.004,{colour:"8f8472",dirt:.2,skip:"bftul"});F.plane(R,R+.04,0,5.78,-.006,{colour:"77726a",dirt:1});
    F.plane(0,l0,0,6,-.06,{colour:"5b564f",kind:"paint",dirt:.5});F.pipe([[.15,5.7,.03],[.15,.05,.03]],.035,{colour:"b8b4a9",dirt:.8});F.plane(R+.04,R+.2,0,15.1,-1.6,{colour:"211f1d",kind:"paint",dirt:.2});F.plane(R,L,16.2,44.2,-4.5,{colour:"6d6b71",kind:"paint",dirt:.4});
    // The corner towards no. 99 has lost its mosaic: raw concrete with a ragged edge (2020-03).
    const raw=(u,v)=>{const from=7.86+.20*(noise(v*.8,21)-.5)+.09*(noise(v*3.1,5)-.5)+.02*(noise(v*17,2)-.5);if(u<from)return null;const n=noise(u*9,v*6),f=noise(u*38,v*31);let c=mix([104,97,87],[176,169,157],n*1.3-.2+.5*(f-.5));if(u-from<.012)c=mix(c,[222,218,208],.75);else if(u-from<.035)c=mix(c,[60,55,49],.5);return mix(c,[58,55,51],Math.max(0,(u-R+.03)*9));};for(const [a,b] of [[0,2.88],[2.88,5.76]])painted(F,7.70,R+.04,a,b,.004,90,1,raw);
    // Layer on layer of paper, torn and washed until most of it is one pale crust; dark wall in the tears, a shadow along each edge.
    painted(F,6.5,7.5,.04,1.48,.012,130,1,(u,v)=>{const f=noise(u*31,v*27),e=noise(u*5.5,v*4.2)+.22*(noise(u*17,v*15)-.5)+.10*(f-.5),g=noise(u*8+40,v*6.5)+.25*(f-.5),run=noise(u*16,v*1.1);let c=mix([176,172,163],[219,216,208],f*.9+.35*(run-.3));if(g>.60)c=mix(c,[232,230,224],.6);else if(g>.585)c=mix(c,[96,91,84],.7);if(e<.32)c=mix([108,104,97],[158,153,144],f*1.3);else if(e<.335)c=[104,99,91];else if(e<.35)c=mix(c,[238,236,230],.6);if(f>.80)c=mix(c,[104,98,90],.7);return mix(c,[88,82,73],Math.max(0,.45-v)*1.3*run+Math.max(0,v-1.38)*3);});
    // The way in: four dark steps, then a passage running back under a row of downlights until it is lost in the dark.
    for(let i=0;i<4;i++){F.box(.56,1.69,.0,.15+.19*i,-.02-.3*(i+1),-.02-.3*i,{colour:"322d2b",kind:"stone",dirt:.2,skip:"blr"});F.box(.56,1.69,.15+.19*i,.158+.19*i,-.06-.3*i,-.015-.3*i,{colour:"9a958c",kind:"metal",small:true,skip:"blru"});}
    {const y=.72,z0=-1.22,z1=-7.4,o={kind:"room",colour:"b4b296",dirt:.1},dim=(z,k=1)=>k*(z>-4?1.05:z>-5.6?.62:.26);
      for(const [a,b] of [[z0,-2.6],[-2.6,-4],[-4,-5.6],[-5.6,z1]]){F.box(.55,.56,y,2.88,b,a,{...o,light:dim(a+.1),skip:"bftul"});F.box(1.69,1.7,y,2.88,b,a,{...o,light:dim(a+.1,.9),skip:"bftur"});F.box(.56,1.69,y-.01,y,b,a,{...o,colour:"a7a287",light:dim(a+.1,.95),skip:"bfulr"});F.box(.56,1.69,2.88,2.89,b,a,{...o,colour:"a5a48c",light:dim(a+.1,.85),skip:"bftlr"});}
      F.box(.55,.56,0,2.88,z0,-.3,{...o,light:1,skip:"bftul"});F.box(1.69,1.7,0,2.88,z0,-.3,{...o,light:.9,skip:"bftur"});F.box(.56,1.69,2.88,2.89,z0,-.3,{...o,light:.85,skip:"bftlr"});F.plane(.56,1.69,y,2.88,z1,{kind:"paint",colour:"0c0b0a",dirt:0});
      for(let z=-1.5;z>-5.8;z-=.3)F.box(.56,1.69,y,y+.007,z-.006,z+.006,{colour:"7a765f",kind:"paint",small:true,skip:"bfulr"});for(const u of [.84,1.12,1.41])F.box(u-.005,u+.005,y,y+.007,-5.8,z0,{colour:"7a765f",kind:"paint",small:true,skip:"bfulr"});
      for(const z of [-.7,-1.5,-2.3,-3.1,-4.0,-5.0])for(const u of z>-3.2?[.82,1.42]:[1.12])F.box(u-.06,u+.06,2.862,2.875,z-.06,z+.06,{kind:"lamp",colour:z>-4.5?"fffdf0":"a8a690",small:true,skip:"t"});
      F.box(.56,.595,1.02,2.52,-2.05,-1.35,{colour:"a9ada6",kind:"metal",skip:"lb",light:1.3});for(const [a,b,c,d] of [[-1.67,-1.4,1.78,2.46],[-2.0,-1.73,1.78,2.46],[-1.67,-1.4,1.08,1.72],[-2.0,-1.73,1.08,1.72]])F.box(.59,.6,c,d,a,b,{kind:"room",colour:"d9dccb",light:1.1,skip:"lbftu"});
      F.box(.56,.78,y,2.6,-3.75,-3.45,{...o,colour:"c3c1ab",light:.9,skip:"lb"});F.box(.56,.8,y,1.75,-3.44,-3.2,{...o,colour:"8f8b76",light:.7,skip:"lb"});F.pipe([[.72,2.6,-1.12],[.72,2.6,-1.02]],.1,{colour:"a92a20",sides:12,cap:true});}
    for(const [a,b] of [[.21,.56],[1.69,1.86]]){F.box(a,b,0,2.88,-.05,.07,{colour:"463a39",kind:"stone",dirt:.2});for(const v of [.92,1.92])F.box(a,b,v,v+.008,.07,.073,{colour:"151212",kind:"paint",small:true,skip:"blr"});}F.box(.25,.5,.75,1.0,.07,.085,{colour:"211e1e",kind:"metal"});
    F.sign(.21,1.86,2.88,3.52,{w:.02,deep:.08,ground:"3a3132",lines:[["利文商業大廈",.5,.30,.36,"#c9c5be",{serif:true,fit:.86}],["LEE MAN COMMERCIAL BUILDING",.5,.59,.17,"#c9c5be",{serif:true,fit:.88}],["105-107",.5,.83,.20,"#c9c5be",{serif:true}]]});
    // Lam Kie Yuen: speckled brown granite with hairline joints, two show cases, a glazed door between.
    const stone={colour:"9d8979",kind:"pebble",dirt:.2,skip:"b"},joint={colour:"4d3a30",kind:"paint",small:true,skip:"b"},gold="edd3a4";
    F.box(1.87,6.5,2.64,3.72,.0,.07,stone);F.box(1.87,2.19,0,2.64,0,.07,stone);F.box(5.82,6.5,0,2.64,0,.07,stone);for(const v of [2.64])F.box(1.87,6.5,v,v+.006,.07,.072,joint);for(const u of [2.0,6.34])F.box(u,u+.006,0,3.72,.07,.072,joint);
    {const z=-2.6,o={kind:"room",dirt:0};F.plane(1.95,6.05,.02,2.64,z,{...o,colour:gold,light:1.3});for(const [a,b,s] of [[1.94,1.95,"bftul"],[6.05,6.06,"bftur"]])F.box(a,b,.02,2.64,z,-.1,{...o,colour:gold,light:1.2,skip:s});F.box(1.95,6.05,2.65,2.66,z,-.1,{...o,colour:"ffe3b0",light:2.1,skip:"bftlr"});F.box(1.95,6.05,.01,.02,z,-.1,{...o,colour:"74523a",light:.8,skip:"bfulr"});
      F.plane(3.0,4.9,2.12,2.6,z+.02,{...o,colour:"fff0cc",light:2.2});F.plane(4.0,4.75,.1,1.95,z+.02,{...o,colour:"b98a5c",light:1});for(const [a,b,c,d] of [[3.35,3.43,1.35,1.95],[4.08,4.15,1.2,1.7],[3.88,3.95,1.4,1.95]])F.plane(a,b,c,d,z+.04,{...o,colour:"c02a1c",light:1.1});
      F.plane(2.6,3.9,.9,2.06,z+.025,{...o,colour:"9a7450",light:1.1});for(let k=0;k<4;k++){F.box(2.6,3.9,.92+k*.29,.94+k*.29,z+.03,z+.2,{...o,colour:"c98a4c",light:1.3,skip:"b"});for(let u=2.64;u<3.84;u+=.115)if(rand()<.85)F.box(u,u+.085,.94+k*.29,1.05+k*.29+.08*rand(),z+.05,z+.15,{...o,colour:pick(["b3261c","d8a03a","3f5a34","e6d9bc","7a2f1a","c9b07a"]),light:1.2,small:true,skip:"b"});}F.box(3.05,4.0,.03,.92,-1.95,-1.5,{colour:"5a2a1c",kind:"room",light:1.3,skip:"b"});F.box(4.3,4.95,.03,.8,-2.1,-1.6,{colour:"6b4128",kind:"room",light:1.3,skip:"b"});F.leaves(3.15,4.7,2.12,-1.5,{high:.42,wide:.25,n:46});F.leaves(3.72,4.1,1.25,-1.35,{high:.95,wide:.3,n:64});F.pipe([[3.9,.8,-1.35],[3.9,1.3,-1.35]],.03,{colour:"6d7a3a"});F.pipe([[3.9,.62,-1.35],[3.9,.86,-1.35]],[.1,.14],{colour:"b5281e",sides:10});}
    // A teapot: belly, shoulder, lid and spout.
    const pot=(u,v,w,s,c)=>{const o={colour:c,sides:8,kind:"metal",dirt:0};F.pipe([[u,v,w],[u,v+s*.5,w]],[s*.6,s*.85],o);F.pipe([[u,v+s*.5,w],[u,v+s,w]],[s*.85,s*.4],o);F.pipe([[u,v+s,w],[u,v+s*1.25,w]],[s*.4,s*.1],o);F.pipe([[u+s*.7,v+s*.5,w],[u+s*1.35,v+s*1.0,w]],s*.13,{...o,sides:4});};
    for(const [a,b] of [[2.19,3.06],[4.76,5.82]]){
      F.box(a,b,0,.834,-.3,.05,stone);F.box(a,b,2.14,2.64,-.3,.05,stone);F.box(a+.004,b-.004,.84,1.052,-.55,.03,{colour:"a5794f",kind:"metal",dirt:0,skip:"b"});for(let i=0,n=4,d=(b-a)/n;i<n;i++){F.box(a+i*d+.03,a+(i+1)*d-.03,.875,1.03,.03,.04,{colour:"7c5636",kind:"metal",dirt:0,small:true,skip:"b"});F.box(a+i*d+.055,a+(i+1)*d-.055,.90,1.005,.04,.045,{colour:"b28659",kind:"metal",dirt:0,small:true,skip:"b"});}
      F.plane(a,b,1.06,2.14,-.56,{kind:"room",colour:"ebcd9c",light:1.35});F.box(a+.004,b-.004,2.122,2.134,-.55,-.02,{kind:"room",colour:"ffe6b8",light:1.9,skip:"bft"});for(const v of [1.42,1.78])F.box(a,b,v,v+.012,-.52,-.04,{colour:"bcd0c4",kind:"metal",light:1.4,small:true});for(const u of [a+.01,b-.03])F.box(u,u+.02,1.06,2.14,-.03,0,{colour:"cfc5b2",kind:"metal",small:true});
      for(const v of [1.062,1.434,1.794])for(let u=a+.12;u<b-.1;u+=.115+.02*rand()){const s=.045+.02*rand();if(rand()<.95)pot(u,v,-.18-.14*rand(),s,pick(["6b2f1c","7d3a22","4a2418","d8cfbc","efe9dc","8a4a2a","3a2a20","a9632f"]));}
      for(let u=a+.1;u<b;u+=.42)F.box(u-.04,u+.04,2.108,2.12,-.3,-.22,{kind:"lamp",colour:"fff3d6",small:true,skip:"t"});F.plane(a,b,1.06,2.14,.004,{kind:"glass",colour:"20262a",dirt:-1,uv:[[0,0],[1,0],[1,1],[0,1]]});}
    for(const u of [3.06,4.71])F.box(u,u+.05,.02,2.64,-.12,-.04,{colour:"b9b2a6",kind:"metal"});F.box(3.06,4.76,2.12,2.18,-.12,-.04,{colour:"b9b2a6",kind:"metal"});F.box(3.9,3.915,.02,2.12,-.1,-.07,{colour:"d8d8d0",kind:"metal",small:true});for(const u of [3.82,4.0])F.box(u-.012,u+.012,.9,1.4,-.07,-.03,{colour:"cfcabd",kind:"metal",small:true});F.plane(3.11,4.71,.02,2.6,-.08,{kind:"glass",colour:"20262a",dirt:-1,uv:[[0,0],[1.6,0],[1.6,2.6],[0,2.6]]});
    for(let i=0;i<8;i++)F.box(2.3+i*.5,2.38+i*.5,2.625,2.638,-.06,.02,{kind:"lamp",colour:"fff0cf",small:true,skip:"t"});
    // The name stands off the stone in its own colour; the awning cuts the tops of the characters.
    F.sign(2.35,6.05,3.24,3.72,{w:.07,deep:.03,ground:null,draw:(c,w,h)=>{for(const [d,ink] of [[.035,"#4f382c"],[0,"#c3946c"]])[..."林奇苑茶行"].forEach((t,i)=>brush(c,t,w*(.12+.19*i)+h*d,h*(.48+d),h*.88,ink,XING,{across:1.15}));}});F.sign(2.3,6.1,2.86,3.24,{w:.07,deep:.02,ground:null,lines:[["LAM KIE YUEN TEA CO., LTD.",.5,.34,.52,"#e6cfae",{latin:true,fit:.9,shade:"#4f382c"}],["Since 1955",.5,.82,.28,"#e6cfae",{latin:true,weight:500}]]});
    F.sign(6.02,6.42,2.74,2.92,{w:.07,deep:.015,ground:"c2a14f",px:170,lines:[["文咸東街",.5,.20,.26,"#4a3a1c",{gap:.2}],["105-107",.5,.78,.36,"#4a3a1c",{serif:true}]],draw:(c,w,h)=>smudges(c,w*.08,h*.40,w*.84,h*.14,12,"rgba(74,58,28,.55)")});F.papers([[6.02,6.4,1.42,1.66,"d3d2ca",4]],.085);F.box(5.98,6.2,2.3,2.62,.07,.12,{colour:"23262c",kind:"metal",small:true});
    F.awning(1.78,6.35,4.06,{reach:1.25,drop:.42,edge:.3,colour:"1f5f50",scallop:false});F.box(1.78,6.35,3.62,3.68,1.27,1.33,{colour:"dfe5e2",kind:"metal",skip:""});F.sign(3.95,6.1,3.34,3.59,{w:1.31,deep:.03,ground:null,lines:[["WWW.LKYTEA.COM",.5,.52,.72,"#e3c34a",{latin:true,fit:.98}]]});
    for(const u of [1.72,6.5]){F.box(u-.11,u+.11,3.22,3.44,1.0,1.14,{colour:"2b2c2e",kind:"metal",small:true,skip:""});F.pipe([[u,3.6,.05],[u,3.52,1.07],[u,3.44,1.07]],.014,{colour:"9a9890",sides:4});}
    // Two light boxes across the pavement: stacked teapots and tea things (drawn for this model), and one large brushed character.
    const small5=(c,x,y,step,px,ink)=>[..."林奇苑茶行"].forEach((t,i)=>brush(c,t,x,y+i*step,px,ink,XING));
    F.blade(1.86,2.38,3.28,{from:.32,reach:.8,deep:.24,ground:"fbf1da",edge:"2b2422",glow:.55,draw:(c,w,h)=>{
      const block=(x,y,a,b,k)=>{c.fillStyle=k;c.fillRect(w*x,h*y,w*a,h*b);},jar=(x,y,s,k)=>{c.fillStyle=k;c.beginPath();c.ellipse(w*x,h*y,w*s,w*s*.72,0,0,7);c.fill();c.fillRect(w*(x-s*.45),h*y-w*s*1.0,w*s*.9,w*s*.4);c.beginPath();c.arc(w*x,h*y-w*s*1.05,w*s*.2,0,7);c.fill();c.lineWidth=w*s*.22;c.strokeStyle=k;c.beginPath();c.moveTo(w*(x+s*.8),h*y);c.lineTo(w*(x+s*1.5),h*y-w*s*.6);c.stroke();c.beginPath();c.arc(w*(x-s*1.05),h*y,w*s*.42,1.4,4.9);c.stroke();};
      block(0,0,.68,1,"#fff3cf");for(const [x,y,a,b,k] of [[.02,.02,.16,.13,"#8d2f17"],[.20,.03,.13,.10,"#d98c2e"],[.02,.17,.10,.10,"#e3a441"],[.14,.15,.18,.13,"#7a2413"],[.0,.80,.30,.10,"#b9672f"],[.0,.91,.66,.09,"#c98046"],[.52,.60,.14,.30,"#8d4522"]])block(x,y,a,b,k);
      for(const [x,y,s,k] of [[.44,.16,.075,"#9b3b1c"],[.45,.27,.085,"#a8451f"],[.46,.385,.10,"#92361a"],[.47,.52,.115,"#b05126"],[.24,.70,.10,"#c98d4a"],[.14,.87,.06,"#e9d9b8"],[.30,.87,.06,"#e9d9b8"],[.44,.86,.07,"#a04a22"]])jar(x,y,s,k);
      small5(c,w*.84,h*.32,h*.135,h*.12,"#3a2a20");c.strokeStyle="#b9ab8c";c.lineWidth=1.5;c.beginPath();c.arc(w*.84,h*.15,w*.07,0,7);c.stroke();}});
    F.blade(6.5,2.14,2.72,{from:.3,reach:.6,deep:.1,ground:"eeefe6",edge:"8d8a80",glow:.5,draw:(c,w,h)=>{brush(c,"茶",w*.36,h*.5,h*.92,"#2f8f33",XING,{across:.8,lean:-.12});small5(c,w*.83,h*.36,h*.125,h*.115,"#2c3328");c.strokeStyle="#a9aa9c";c.lineWidth=1.2;c.beginPath();c.arc(w*.83,h*.18,w*.075,0,7);c.stroke();}});
    // Right of the shop: torn bills on a stained wall, bars over a lozenge grille, pipes, and a tall condenser on a rack.
    for(let i=0;i<=8;i++){const u=6.47+i*.12;F.box(u-.007,u+.007,2.08,2.72,.01,.025,{colour:"8f897e",kind:"metal",small:true});}for(const [v,t] of [[1.46,.05],[2.06,.045],[2.7,.03]])F.box(6.42,7.48,v,v+t,.01,.04,{colour:"c6c2b8",kind:"metal",small:true,dirt:.9});for(const u of [6.42,7.45])F.box(u,u+.03,1.46,2.73,.01,.04,{colour:"c6c2b8",kind:"metal",small:true,dirt:.9});
    F.sign(6.45,7.45,1.51,2.06,{w:.02,deep:0,ground:null,px:150,draw:(c,w,h)=>{c.strokeStyle="#aaa59a";const n=8,d=w/n;for(let i=0;i<=n;i++){c.lineWidth=4;c.beginPath();c.moveTo(i*d,0);c.lineTo(i*d,h);c.stroke();}c.lineWidth=2.6;for(let i=0;i<n;i++){const x=i*d+d/2,a=d*.27;c.beginPath();for(const s of [-1,1]){c.moveTo(x+s*a*.5,0);c.lineTo(x+s*a*.5,h*.06);c.lineTo(x-s*a,h*.24);c.moveTo(x-s*a,h*.06);c.lineTo(x+s*a,h*.24);c.lineTo(x+s*a,h*.70);c.lineTo(x-s*a,h*.88);c.lineTo(x-s*a,h);}c.stroke();}}});
    F.pipe([[7.3,2.62,.06],[7.5,2.55,.1],[7.68,2.36,.1],[7.72,2.1,.09],[7.72,.05,.09]],.05,{colour:"c9c3b4",dirt:.9});F.pipe([[7.72,1.75,.09],[7.72,2.0,.09]],.062,{colour:"dedad0"});for(const [u,t,r,c] of [[7.55,2.4,.022,"a49d90"],[7.61,2.25,.016,"8b857a"],[7.66,2.0,.018,"b0a99b"]])F.pipe([[u,t,.05],[u,.05,.05]],r,{colour:c,sides:5});
    F.pipe([[2.75,4.70,.05],[4.6,4.60,.04],[6.4,4.52,.04],[7.80,4.50,.04],[7.88,4.42,.04],[7.88,2.95,.04],[7.74,2.68,.05]],.016,{colour:"d9d3c4",sides:5});F.pipe([[2.75,4.67,.05],[4.4,4.50,.04],[6.3,4.36,.04],[6.5,4.1,.05]],.013,{colour:"3a3733",sides:4});F.pipe([[7.5,5.62,.1],[7.7,5.5,.06],[7.82,5.1,.05],[7.75,4.9,.05]],.01,{colour:"262422",sides:4});F.pipe([[7.45,2.9,.05],[7.6,2.7,.12],[7.58,2.3,.06],[7.66,1.9,.12]],.009,{colour:"262422",sides:4});F.box(7.22,7.5,5.56,5.64,.05,.4,{colour:"b9b5ab",kind:"metal",small:true,skip:""});F.box(6.6,7.5,2.86,2.93,.02,.09,{colour:"cfcabd",kind:"metal",small:true});
    F.box(6.3,7.78,2.96,3.02,.05,.75,{colour:"8b8983",kind:"metal",skip:"",dirt:.8});F.pipe([[7.72,3.0,.7],[7.85,4.0,.05]],.02,{colour:"a9a69e",sides:4});F.box(6.62,7.5,3.03,4.22,.2,.58,{colour:"d9d8d0",kind:"metal",dirt:.6});for(const v of [3.1,3.68])F.plane(6.68,7.2,v,v+.48,.59,{colour:"8d8a80",kind:"grille",small:true});F.box(7.38,7.44,3.12,3.18,.58,.6,{colour:"c2612c",kind:"paint",small:true});
    F.ac(2.3,4.2,{wide:.88,colour:"d6d4ca"});F.ac(3.06,4.64,{type:"window",w:-.12,wide:.58,colour:"8b6a55"});F.box(3.42,3.97,4.62,5.1,-.12,.0,{colour:"b3aea2",kind:"metal",small:true,skip:"f"});F.plane(3.46,3.93,4.66,5.06,-.06,{colour:"171412",kind:"paint",dirt:0});F.ac(3.78,5.16,{type:"window",w:-.05,wide:.56,colour:"a9b3a4"});
    // The canopy: mosaic with a black run under every letter; the Chinese name reads from the right.
    F.box(.17,8.05,5.78,5.79,-1.24,.89,{colour:"968e83",dirt:.8,skip:"bftlr"});for(const u of [.17,8.05]){const e=front(...Z(u,u<1?-1.24:.9),...Z(u,u<1?.9:-1.24));mosaic(e,0,e.L,5.78,6.72,[],{...wall,colour:"cbc7bf"});}F.box(.15,8.07,6.72,6.79,-1.24,.94,{colour:"6d6b66",kind:"metal",skip:"b"});for(const [a,b] of [[.21,.6],[7.55,8.0]])F.slope(a,b,5.38,.004,5.785,.86,{colour:"c8b4a6",dirt:.7,light:2.2});
    const under=[...Array.from({length:27},(_,i)=>.56+i*.166),...Array.from({length:12},(_,i)=>5.6+i*.183)];
    F.sign(.17,8.05,5.78,6.72,{w:.9,deep:0,ground:null,px:124,draw:(c,w,h)=>{const m=w/7.88;
      for(let y=0;y<h;y+=3)for(let x=0;x<w;x+=3){const u=x/m,v=y/m,n=noise(u*1.3,v*2.2),d=noise(u*7,v*2.4+5);c.fillStyle=`rgb(${mix([168,167,164],[229,230,229],n*1.5-.2+.25*(d-.5)-.35*Math.max(0,v-.72)).map(Math.round)})`;c.fillRect(x,y,3.3,3.3);}
      c.fillStyle="rgba(98,96,92,.26)";for(let x=0;x<w;x+=m*.045)c.fillRect(x,0,.8,h);for(let y=0;y<h;y+=m*.045)c.fillRect(0,y,w,.8);
      for(const u of under)for(let k=0;k<3;k++){const x=(u-.17+.12*(rand()-.5))*m,t=h*(.62+.06*rand()),l=(h-t)*(.6+.5*rand()),a=.2+.36*rand();for(let i=0;i<6;i++){c.fillStyle=`rgba(42,40,37,${(a*(1-i/7)).toFixed(3)})`;c.fillRect(x+(rand()-.5),t+l*i/6,1+2.4*rand(),l/6+.6);}}
      for(let i=0;i<60;i++){c.fillStyle=`rgba(60,54,46,${(.06+.16*rand()).toFixed(3)})`;const x=rand()*w;c.fillRect(x,rand()<.6?0:h*.8,2+9*rand(),h*(.1+.16*rand()));}}});
    F.sign(.52,4.92,6.08,6.44,{w:.92,deep:.05,ground:null,lines:[["LEE MAN COMMERCIAL BUILDING",.5,.52,.82,"#37383a",{latin:true,weight:800,fit:.99}]]});F.sign(5.45,7.7,6.04,6.5,{w:.92,deep:.05,ground:null,lines:[["厦大業商文利",.5,.52,.80,"#3f4143",{gap:.165,weight:700}]]});
    // Behind the canopy the wall stands 1.3 m back; rusty stubs over the second floor.
    const back=-1.27;mosaic(F,l0,R,6.72,16,[wide({u0:.76,u1:7.64,v0:6.79,v1:9.42,deep:.1})],{...wall,w:back});F.box(l0,R,6.8,16,-1.5,back-.13,{...old,skip:"bftu"});
    // The second floor's window is flush with that wall, straight along the head, its end panes turned in a little.
    {["6e6056","7b6b5e",null,"675a51"].forEach((c,i)=>shut(F,1.38+i*1.3925,2.7725+i*1.3925,6.79,9.42,{w:back,deep:.1,frame:iron,bar:.05,panes:2,glass:"3b322d",curtain:c}));F.box(.74,7.66,9.42,9.47,back-.02,back+.07,{colour:"34353a",kind:"metal",skip:"b"});for(const [a,b,c] of [[.76,1.38,"5d5148"],[6.95,7.64,null]])F.window(a,b,6.79,9.42,{w:back,deep:.1,frame:iron,bar:.05,panes:1,glass:c?"332c28":"1d2430",curtain:c});}
    for(const [u,k] of [[3.5,.8],[6.03,.84]])F.ac(u,6.8,{w:.25,wide:k,bracket:false,drip:false,colour:"e3e3de"});F.pipe([[4.02,7.0,back+.45],[4.12,7.5,back+.3],[4.13,8.6,back+.12],[4.05,8.95,back+.1],[3.96,8.96,back+.02]],.04,{colour:"dad8d0",sides:8});F.pipe([[7.5,9.3,back+.05],[7.68,8.9,back+.1],[7.8,8.0,back+.1],[7.84,6.8,back+.1]],.04,{colour:"cfccc2",sides:8});
    for(const u of [3.5,4.1,4.95,5.5]){F.pipe([[u,9.72,back],[u,9.72,back+.06]],.018,{colour:"4d2a1a",sides:5,cap:true});F.plane(u-.02,u+.03,9.55,9.72,back+.004,{colour:"7a4326",kind:"paint",small:true});}
    const ends=[.72,1.38,6.8,7.5];
    bay(ends,back,-.6,10.2,12.15,9,9.8);bay(ends,back,-.6,13.2,15.3,7,12.65);F.slope(.6,7.6,15.36,-.45,15.44,-1.2,{colour:"4d4f50",kind:"metal"});
    F.ac(7.05,10.3,{w:-.72,wide:.8,colour:"d8d5c8",drip:false});F.ac(.85,10.35,{w:-.8,wide:.8,colour:"d3d0c3",drip:false});
    // The terrace: a parapet, railings with spikes on it, and the tower four metres back.
    F.box(l0,R,15.45,16.0,-1.26,-.6,{...old,skip:""});
    for(let i=0,n=52;i<=n;i++){const u=.3+i*(5.9/n);F.box(u-.01,u+.01,16,17.15+(i%2)*.08,-.68,-.66,{colour:"9a8f82",kind:"metal",small:true,skip:"bu"});}for(const [a,b,v] of [[.3,6.2,16.12],[.3,6.2,16.95],[6.2,7.95,16.6]])F.box(a,b,v,v+.04,-.69,-.65,{colour:v===16.6?"2e2d2c":"9a8f82",kind:"metal",small:true,skip:""});for(let i=0;i<=20;i++){const u=6.25+i*.085;F.box(u-.01,u+.01,16,16.6,-.68,-.66,{colour:"2e2d2c",kind:"metal",small:true,skip:"bu"});}
    for(const u of [.3,2.3,4.3,6.2])F.box(u-.03,u+.03,16,17.1,-.7,-.64,{colour:"a3988b",kind:"metal",skip:"u"});
    const far=-4.17;mosaic(F,l0,R,16,44.2,[],{...wall,w:far});F.box(l0,R,16,44.2,-4.6,far-.005,{...old,skip:"bftu"});F.plane(1,7.2,16.1,18.2,far+.02,{colour:"24282a",kind:"glass",dirt:0});
    for(let k=0;k<8;k++){const v=19.55+k*3.06;bay(ends,far,-3.5,v,v+1.86,8,v-.6);if(k===4||k===2)F.ac(7.75,v+.2,{w:far,wide:.84});if(k===4)F.ac(.4,v+.3,{w:far,wide:.7});}
    F.box(l0,R,44.2,45.1,-4.5,-4.14,{...old,skip:""});F.foot();
    // Covers in the road in front, each where the photograph has it (2020-03).
    const cover=(s,d,turn,w,l,c="#4b4a47",ribs=7)=>street.mark(s,d,turn,w,l,(x,W,H)=>{x.fillStyle=c;x.fillRect(0,0,W,H);x.strokeStyle="rgba(140,138,132,.6)";x.lineWidth=1.6;x.strokeRect(2.5,2.5,W-5,H-5);for(let i=1;i<ribs;i++)for(let k=1;k<ribs;k++){x.fillStyle=(i+k)%2?"rgba(30,29,28,.35)":"rgba(140,137,131,.35)";x.fillRect(W*i/ribs-W*.05,H*k/ribs-1,W*.1,2);}});
    for(const [s,d,w,l,c] of [[43.93,64.33,.53,.5,"#565551"],[45.99,64.6,.65,.52,"#4a3f39"],[47.67,65.39,.62,.5,"#555451"],[49.67,66.77,.5,.44,"#565551"],[45.01,66.29,.61,.36,"#3a3937"]])cover(s,d,.37-Math.PI/2,w,l,c);cover(43.75,67.4,.57-Math.PI/2,.66,.66,"#8f5f56",4);
    street.mark(45.06,63.6,.44-Math.PI/2,1.3,.15,(x,W,H)=>{x.fillStyle="#d5d5d0";x.fillRect(0,0,W,H);});
    street.area([[41.6,62.2],[43.4,63.1],[43.0,63.8],[41.2,62.9]],"3c3c3b",{kind:"asphalt",y:.022});
  }
  { // 115–117 Bonham Strand: one row of long windows across two halves, rose red at 117 and grey mosaic at 115; four storeys hang
    // 1.5 m out over the pavement and the shops stand back under them. All as in 2022-11; the west half was seen nearer in 2020-03.
    const F=front(22.5,57.6,30.95,60.1),L=F.L,m=4.42,red={colour:"a4616f",kind:"paint",dirt:.2},grey={colour:"b4b6b5",stain:"7b7b77"},rosy={colour:"bba8a3",stain:"857770"},alu="c3c7c6",tops=[7.1,10.25,13.55,16.84],high=[1.55,1.68,1.72,1.88],holes=[],foot=5.2,h=20.2;
    tops.forEach((v,k)=>{const b=v+high[k],w={deep:.13,curtain:null,bar:.055};
      // 117: two casements, two fixed panes, two casements, a light over each.
      const y=v-.12,t=b-.12,s=[.37,.88,1.39,2.38,3.41,3.9,4.36];for(let i=0;i<6;i++)F.window(s[i],s[i+1],y,t-.5,{...w,panes:1,frame:"cfd6da",glass:"4a4f50",curtain:rand()<.3?"b9b5a8":null});for(const [a,c] of [[0,2],[2,3],[3,4],[4,6]])F.window(s[a],s[c],t-.5,t,{...w,panes:1,frame:"cfd6da",glass:"788285"});
      holes.push({u0:s[0],u1:s[6],v0:y,v1:t,deep:.13,red:true});F.box(s[0]-.08,s[6]+.04,y-.09,y,0,.07,{...red,colour:"8f4d56",skip:"b"});
      shut(F,m+.18,L-.3,v,b,{...w,panes:k>1?6:7,top:.3,frame:alu,glass:"5d6463",curtain:pick([null,"b9bab4","a9aba6"])});holes.push({u0:m+.18,u1:L-.3,v0:v,v1:b,deep:.13});F.box(m+.1,L-.2,v-.1,v,0,.06,{colour:"5f605c",skip:"b"});F.box(m+.1,L-.2,b,b+.06,0,.1,{colour:"73726c",skip:"b"});});
    F.wall(0,m,foot,h,holes.filter(q=>q.red).map(wide),red);
    // 115 was done again in bands, brownish pink by turns with grey, and is stained below every row of windows.
    {const g=holes.filter(q=>!q.red),ends=[foot,...g.slice(0,3).map(q=>q.v1),g[3].v1+.06];for(let k=0;k<4;k++)mosaic(F,m,L-.12,ends[k],ends[k+1],[wide(g[k])],k===3?grey:k===1?{...rosy,colour:"b5a5a0"}:k===2?grey:rosy);mosaic(F,m,L-.12,ends[4],h,[],{...rosy,colour:"c4b6b1"});
      const low=(a,b,v,l,k)=>F.plane(a,b,v-l,v,.012,{kind:"shade",dirt:0,uv:[[0,0],[1,0],[1,k],[0,k]]});for(const q of holes)low(q.u0-.05,q.u1+.05,q.v0-(q.red?.09:.1),q.red?.8:1.1,q.red?.6:.75);low(m,L-.12,h,.5,.5);for(const q of holes)if(q.red)F.plane(0,m,q.v1-3>foot?q.v1-3+1.5:foot,q.v0-.09,.008,{kind:"patch",colour:"5a4a50",mark:.6,dirt:0,uv:[[0,q.v0-1.6],[m*2.6,q.v0-1.6],[m*2.6,q.v0-.09],[0,q.v0-.09]]});}
    F.box(L-.12,L,foot,h,-.05,.03,{colour:"a5a299",dirt:.8,skip:"b"});
    F.box(0,m,foot,h,-.33,0,{...red,skip:"bfr"});F.box(m,L,h,h+.12,-.4,.08,{colour:"3a3936",skip:"b"});F.box(0,m,h,h+.1,-.4,.06,{colour:"6d4247",skip:"b"});F.box(.4,m+.6,h+.1,h+.5,-.95,-.85,{colour:"8c3a35",skip:""});F.plane(L-2.2,L-.1,h,25.5,-.24,{colour:"5a5b5e",dirt:.4});
    {const W=front(14.6,69.8,22.34,57.85,{out:.03});W.plane(W.L-3.2,W.L,foot,h,0,red);}
    F.ac(L-.45,h+.2,{w:-.1,wide:.72,colour:"d6d5cd",drip:false});for(const [u,v] of [[L-.35,12.9],[L-.3,9.6],[L-1.2,9.7],[L-.4,6.6],[m+1.0,9.3]])F.box(u,u+.06,v,v+.08,0,.1,{colour:"2f2d2b",kind:"metal",small:true});
    F.pipe([[m-.4,6.75,.05],[m-.4,6.75,1.0],[m+1.4,6.75,1.0],[m+1.4,6.75,.05]],.022,{colour:"b9b8b0"});F.pipe([[m-.4,7.2,.05],[m-.4,6.75,1.0]],.014,{colour:"b9b8b0",sides:4});F.pipe([[m+1.4,7.2,.05],[m+1.4,6.75,1.0]],.014,{colour:"b9b8b0",sides:4});
    // Under the overhang everything is the same red or grey, only in shade: brackets, the louvred mezzanine, the two shops.
    const dusk={...red,dirt:.4,light:.62};F.box(0,m,foot-.02,foot,-1.5,0,{...dusk,skip:"bft"});F.box(m,L,foot-.02,foot,-1.5,0,{colour:"6f6c65",skip:"bft"});for(const [a,b,c] of [[0,.5,dusk],[3.55,m,dusk],[m+.02,m+.35,{colour:"8b887f"}]])F.slab([[a,foot-.55],[b,foot-.55],[b,foot-.03],[a,foot-.03]],-1.5,-.25,c);
    const G=front(21.69,58.86,30.14,61.36,{out:.0}),K=G.L,shop={u0:.1,u1:3.5,v0:-.008,v1:2.42,deep:.25},timber={u0:m+.95,u1:K-.75,v0:-.008,v1:2.45,deep:.3},door=G.gate(3.62,m+.35,{top:2.5,colour:"3b3a38",behind:"1c1b1a",bars:0});
    const louvre=(a,b)=>{const q=G.window(a,b,3.75,4.9,{deep:.12,panes:3,frame:"2f3a34",glass:"24332c",curtain:null});for(let i=0;i<6;i++)G.box(a+.05,b-.05,3.85+i*.18,3.87+i*.18,-.1,-.05,{colour:"51685a",kind:"glass",small:true,skip:"b",dirt:.4});return q;},glass=G.window(m+.4,K-.08,3.75,4.95,{deep:.15,panes:4,frame:"6a6963",glass:"181a19",curtain:null});
    {const stone={colour:"6f6e69",dirt:1},b=m+.35;G.wall(0,3.62,0,foot,[shop,wide(louvre(.65,3.1))],dusk);G.wall(3.62,m,2.5,foot,[],dusk);G.wall(m,b,2.5,foot,[],stone);G.wall(b,K,0,foot,[timber,wide(glass)],stone);
      G.box(3.61,3.62,0,2.5,-.35,0,{...dusk,skip:"bftul"});G.box(b,b+.01,0,2.5,-.35,0,{...stone,skip:"bftur"});G.box(3.62,b,2.5,2.51,-.35,0,{...stone,skip:"bftlr"});}
    // 117 in 2022-11: the paper-bag dealer's board, the juice on its end towards 115, and below it an opening too dark to see
    // into, hung with clear bags of packed goods. The fruit shop of 2020 is not drawn.
    {const z=-1.6,o={kind:"paint",dirt:.2};G.plane(.1,3.5,.02,2.42,z,{...o,colour:"141210"});for(const [a,b,s] of [[.09,.1,"bftul"],[3.5,3.51,"bftur"]])G.box(a,b,.02,2.42,z,-.25,{...o,colour:"24201e",skip:s});G.box(.1,3.5,2.42,2.43,z,-.25,{...o,colour:"1b1917",skip:"bftlr"});G.box(.1,3.5,.01,.05,z,.0,{...o,kind:"room",colour:"4b4741",light:.6,skip:"bulr"});
      for(let i=0;i<9;i++){const u=.15+.36*i,t=.35+.8*rand();G.box(u,u+.33,.02,t,-1.5+.3*rand(),-.85+.25*rand(),{...o,kind:"room",light:.6,colour:pick(["2b2724","332e2b","262928","38302a"])});}
      // Clear bags, tied at the neck and full of small packets, one behind the other.
      for(let i=0;i<24;i++){const u=.22+.135*i+.04*rand(),l=.38+.5*rand(),t=2.36-.05*rand(),w=-.12+.28*rand(),r=.07+.045*rand(),c=pick(["a59a8a","8c8377","b5ab9d","7a7164","918779"]);G.pipe([[u,t,w],[u,t-.1,w]],[.012,r*.8],{kind:"cloth",colour:c,sides:7});G.pipe([[u,t-.1,w],[u+.02,t-l*.8,w]],[r*.8,r],{kind:"cloth",colour:c,sides:7});G.pipe([[u+.02,t-l*.8,w],[u+.02,t-l,w]],[r,r*.55],{kind:"cloth",colour:c,sides:7,cap:true});if(rand()<.6)G.pipe([[u-r*.4,t-.2,w+r*.86],[u-r*.3,t-l*.6,w+r*.95]],.008,{colour:"dfe3e0",sides:4});G.pipe([[u,t,w],[u,2.42,w]],.005,{colour:"8a8a84",sides:3});}G.pipe([[.12,2.4,.1],[3.48,2.4,.1]],.014,{colour:"77766f",sides:5});}
    G.sign(0,3.5,2.86,3.68,{w:0,deep:.5,ground:"cfccc8",side:"a7a49d",draw:(c,w,h)=>{c.fillStyle="#d4be5a";c.fillRect(0,h*.05,w,h*.05);c.fillRect(0,h*.88,w,h*.06);for(const x of [.035,.085])smudges(c,w*x,h*.22,w*.035,h*.55,5,"rgba(176,84,84,.45)",true);for(const x of [.84,.90,.95])smudges(c,w*x,h*.18,w*.035,h*.6,6,"rgba(110,92,104,.5)",true);},lines:[["西興行",.46,.40,.44,"#b56a70",{gap:.15}],["SAI HING HONG",.46,.74,.17,"#b98387",{latin:true}]]});
    G.sign(0,3.5,2.5,2.84,{w:0,deep:.5,ground:"c9c6c3",side:"a7a49d",draw:(c,w,h)=>{smudges(c,w*.05,h*.3,w*.16,h*.4,8,"rgba(100,86,84,.4)");smudges(c,w*.27,h*.2,w*.42,h*.6,7,"rgba(100,74,78,.6)");smudges(c,w*.76,h*.3,w*.2,h*.4,12,"rgba(100,86,84,.45)");}});
    G.blade(3.55,2.5,3.68,{from:.0,reach:.52,deep:.08,ground:"7c1019",edge:"5a0c12",draw:(c,w,h)=>{brush(c,"菓",w*.5,h*.30,h*.34,"#d9d2ca",KAISHU);brush(c,"汁",w*.5,h*.70,h*.34,"#d9d2ca",KAISHU);}});G.box(.35,.75,3.45,3.95,.42,.62,{colour:"0f0f0f",kind:"metal",skip:""});
    G.box(3.5,m+.35,.01,.045,-.35,.0,{colour:"4b4741",kind:"room",light:.6,dirt:.2,skip:"bulr"});
    // 115: the timber dealer's box over a half-raised shutter, a pale board standing behind it.
    {const a=m+.95,b=K-.75,o={kind:"room",colour:"2b2a28",dirt:.2,light:.4};G.plane(a,b,.01,2.45,-1.2,{...o,colour:"171614"});G.box(a,b,2.44,2.45,-1.2,-.21,{...o,skip:"bftlr"});for(const [p,q,n] of [[a-.01,a,"bftul"],[b,b+.01,"bftur"]])G.box(p,q,.02,2.45,-1.2,-.31,{...o,skip:n});G.box(a,b,.01,.05,-1.2,-.02,{...o,colour:"55534e",skip:"bulr"});}
    G.box(m+.95,K-.75,1.98,2.45,-.2,-.12,{colour:"5c5e5d",kind:"shutter",dirt:.8});G.plane(m+1.0,K-.79,.05,2.0,-.34,{colour:"aeb5b1",kind:"paint",dirt:.3});for(const [a,b] of [[m+.4,m+.962],[K-.762,K]])G.box(a,b,0,2.45,-.1,.1,{colour:"8b8d89",kind:"metal",dirt:.6});G.box(K-.32,K-.28,0,2.45,.1,.12,{colour:"d5d6d0",kind:"metal"});
    // Its lettering has come away in places: strokes are missing where the photograph has them missing.
    G.sign(m+.35,K-.25,2.58,4.28,{w:0,deep:.43,ground:"9a9a99",side:"8f8c86",draw:(c,w,h)=>{const g="#9b9d9d";[..."新豐木行"].forEach((t,i)=>brush(c,t,w*(.2+.19*i),h*.36,h*.33,i?"#b08f8d":"#a8636a",KAISHU,{across:.95}));c.save();c.beginPath();c.rect(w*.1,h*.40,w*.13,h*.16);c.clip();brush(c,"新",w*.2,h*.36,h*.33,"#8f1f2b",KAISHU,{across:.95});c.restore();
        c.font=`800 ${h*.155}px "Helvetica Neue",Arial,sans-serif`;c.textAlign="left";c.textBaseline="middle";c.fillStyle="#b23a40";const all="SUN FUNG TIMBER CO.",k=w*.84/c.measureText(all).width;c.save();c.translate(w*.08,h*.72);c.scale(k,1);c.fillText(all,0,0);const at=n=>c.measureText(all.slice(0,n)).width;c.fillStyle=g;c.fillRect(at(1)+3,-h*.09,at(2)-at(1)-9,h*.10);c.fillRect(at(2)+2,h*.0,at(3)-at(2)-8,h*.09);c.fillRect(at(9)-1,-h*.09,(at(10)-at(9))*.55,h*.18);c.restore();
        smudges(c,w*.76,h*.885,w*.13,h*.035,7,"rgba(170,42,46,.85)");c.fillStyle="#e4e5e2";c.fillRect(0,h*.975,w,h*.025);c.fillRect(w*.988,0,w*.012,h);}});
    // Loose cables down the end of the wall, from the beam to a small box and on in one conduit to the ground.
    [["8f8a7e",.10],["6b675f",.20],["a39d90",.05]].forEach(([c,o],i)=>{const u=K-.20+.06*i;G.pipe([[u,foot-.03,.05],[u-.02,4.55,.10],[u+.03-.05*i,3.6,.14+o],[u+.01,2.85,.13+o*.5],[K-.14,2.32,.15]],.008,{colour:c,sides:4});});G.box(K-.21,K-.07,2.1,2.34,.1,.19,{colour:"8a877d",kind:"metal",small:true,skip:"b"});G.pipe([[K-.14,2.1,.14],[K-.14,0,.14]],.016,{colour:"85827a",sides:5});
    // Over the pavement: a canvas laced into an iron frame, and under it the timber dealer's board on hooks, streaked with rust.
    const sheet=(c,w,h)=>{for(let i=0;i<9;i++){const x=w*(.04+.115*i+.04*rand()),l=w*(.05+.05*rand());const g=c.createLinearGradient(x-l,0,x+l,0);g.addColorStop(0,"rgba(90,84,72,0)");g.addColorStop(.45,"rgba(90,84,72,.20)");g.addColorStop(.55,"rgba(255,255,250,.35)");g.addColorStop(1,"rgba(255,255,250,0)");c.fillStyle=g;c.save();c.transform(1,0,-.12+.24*rand(),1,0,0);c.fillRect(x-l,0,l*2,h);c.restore();}
      [..."西興行"].forEach((t,i)=>brush(c,t,w*(.255+.245*i),h*.155,h*.22,"#b8283a",LI,{across:1.5,heavy:.05}));["膠袋膠抽","紙袋餐具","批發零售","印刷制造"].forEach((col,i)=>[...col].forEach((t,k)=>brush(c,t,w*(.16+.227*i),h*(.36+.132*k),h*.15,"#1b1c45",LI,{across:1.4,heavy:.03})));
      c.fillStyle="#3b3936";for(let i=0;i<7;i++){c.fillRect(w*(.02+.158*i),0,2,h*.035);c.fillRect(w*(.02+.158*i),h*.965,2,h*.035);}for(let i=0;i<5;i++)c.fillRect(w*.98,h*(.1+.2*i),w*.02,2);};
    F.blade(L-.1,4.74,5.90,{from:.05,reach:1.46,deep:.02,ground:"fbe8d4",draw:sheet});for(const p of [[[L-.1,5.95,0],[L-.1,5.95,1.56]],[[L-.1,5.95,1.55],[L-.1,4.68,1.55]],[[L-.1,4.69,0],[L-.1,4.69,1.55]]])F.pipe(p,.016,{colour:"2c2a28",sides:5});
    G.blade(K-.1,3.98,4.62,{from:.62,reach:2.45,deep:.06,ground:"f7e9d6",edge:null,draw:(c,w,h)=>{
      for(const [x,a,k] of [[.14,.35,"120,116,108"],[.19,.2,"150,140,120"],[.52,.75,"178,112,40"],[.62,.85,"170,98,36"],[.885,.8,"178,112,40"],[.86,.3,"190,150,90"]])for(let i=0;i<8;i++){c.fillStyle=`rgba(${k},${(a*(1-i*.07)).toFixed(3)})`;c.fillRect(w*x+(rand()-.5)*1.5,h*i/8,1+w*.006*rand()+1,h/8+.5);}c.fillStyle="rgba(120,116,108,.6)";c.fillRect(w*.53,0,1,h);
      [..."新豐木行"].forEach((t,i)=>brush(c,t,w*(.19+.215*i),h*.52,h*.74,"#c02a33",KAISHU,{heavy:.012}));}});
    G.pipe([[K-.1,4.72,-.2],[K-.1,4.72,3.1]],.022,{colour:"8f8e88",sides:6});for(const w of [.95,1.95,2.25,2.85])G.pipe([[K-.1,4.72,w],[K-.13,4.66,w],[K-.1,4.6,w]],.012,{colour:"5d5a54",sides:4});for(const w of [.9,2.8])G.pipe([[K-.1,foot,w],[K-.1,4.72,w]],.01,{colour:"6d6a63",sides:4});G.foot(1.6);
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
  S.area([[79.7,1.0],[87.7,2.3],[87.7,3.9],[79.7,2.45]],"cdc3b0",{kind:"stone",y:.016,dirt:.6});S.line(79.7,1.0,87.7,2.3,"3f3b35",.03);S.line(79.7,1.38,87.7,2.68,"3f3b35",.03);for(let k=0;k<7;k++)for(let i=0;i<9;i++){const s=83.4+k*.6,d=1.72+(s-79.7)*.1625+i*.13;if(d<2.3+(s-79.7)*.18)S.line(s,d,s+.5,d+.081,"8f8674",.035);}
  // Relaid bricks: brighter where the pavement was dug up.
  for(const [a,b,d0,d1,c] of [[2.4,4.4,-4.4,-3.6,"a4553f"],[12,13.6,3.3,4.2,"96604e"],[78,80,-1.6,-.6,"a4553f"],[60,63,-.8,.1,"8d5b4a"]])S.area([[a,d0],[b,d0],[b,d1],[a,d1]],c,{kind:"tile",y:.017,dirt:.5});
  S.lamp("even",6.3,.9,1.6,{h:9,tag:true});S.lamp("even",33,.5,1.6,{h:8.5});S.lamp("even",63,.5,1.6,{h:8.5});S.lamp("even",85.5,.5,1.5,{h:8.5});S.trolley("even",5.7,.8,Math.PI);
  S.parking("even",13.8,.5,Math.PI);S.parking("even",38,.5,Math.PI);S.parking("even",73,.5,Math.PI);S.parking("even",101.2,.4,1.4);S.post("even",12.4,.6,2.4);S.post("even",12,.6,3.1);
  S.name("odd",79.6,1,0,["Jervois Street","蘇杭街","61-85","87-123"]);S.plate("odd",76.9,1.7,0,{v:2.1,w:.6,h:.6,round:true,back:"9aa0a1"});S.oneway("even",97.7,.5,.7);S.oneway("odd",96,4,-2.2);
  for(const s of [66.5,71.2,75.9])S.bollard("odd",s,.5);S.rail("odd",[[62.2,.7],[63.8,.7],[64.4,.9]]);S.cone("odd",26.6,.5);
  // The bin on the corner of Cleverly Street, by the one-way post (2023-03): its direction from a camera solved from eight
  // corners of buildings, its distance from its width in the picture; good to a metre or two.
  S.bin("odd",95.3,4.7,1.25,{side:2.2});S.crate("even",4.6,2.2,.1,.6,.42,.42,"dcd9d1");S.crate("even",5.5,2.25,.05,.45,.75,.4,"b3261f");
  S.board("odd",8.35,2.2,-1.4,(c,w,h)=>{c.fillStyle="#ece7da";c.fillRect(0,0,w,h);for(let i=0;i<12;i++){c.fillStyle=["#a8683c","#8a4a2a","#c99a55","#6f7a3a"][i%4];c.beginPath();c.ellipse(w*(.2+.3*(i%3)),h*(.13+.24*Math.floor(i/3)),w*.12,h*.08,0,0,7);c.fill();}},{w:.7,h:1.2});
  S.board("odd",9.5,2.1,-1.5,(c,w,h)=>{c.fillStyle="#3a2416";c.fillRect(0,0,w,h);c.fillStyle="#c98a4a";c.beginPath();c.ellipse(w*.5,h*.24,w*.34,h*.14,0,0,7);c.fill();c.beginPath();c.ellipse(w*.5,h*.8,w*.36,h*.13,0,0,7);c.fill();letter(c,w,h,["腸粉皇",.5,.48,.12,"#f3e2bd",KAI]);letter(c,w,h,["茶餐廳",.5,.60,.10,"#f3e2bd",KAI]);},{w:.6,h:1.25});
}};
