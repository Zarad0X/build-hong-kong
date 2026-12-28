// What a photograph shows of Sheung Wan's buildings that the words of blocks.js cannot say: podiums with a shape of
// their own, doorways, signs, and what stands along Des Voeux Road Central. The photographs are listed in
// studio/districts/sheung-wan.md. Lettering is only what a dated photograph shows; other boards stay blank.
// s runs east along Des Voeux Road Central from Western Market, d is positive on the harbour side ("even" is the
// hill side). Buildings are given by their corners in the area's own metres: at([x, z], [x, z]), left end first.
(window.HK_STREET_FRONTS??={})["sheung-wan"]=(()=>{
const origin=[59,-55],along=[.9645,.2641],flat=([x,z])=>[(x-origin[0])*along[0]+(z-origin[1])*along[1],(x-origin[0])*along[1]-(z-origin[1])*along[0]];
// The harbour front of Wayson Commercial Building, whose first floor the Tung Hing Lane bridge enters.
const wayson=[[-109.2,-161.4],[-131.9,-167.6],[-143.7,-171.1]];
return {origin,along,
cuts:[[...flat(wayson[0]),...flat(wayson[1]),9.6],[...flat(wayson[1]),...flat(wayson[2]),9.6]],
make({front,street,odd,even,rand,pipe}){
  const at=(a,b,o)=>front(...flat(a),...flat(b),o),pick=a=>a[Math.floor(rand()*a.length)];
  const mix=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t],size=(a,b)=>Math.hypot(b[0]-a[0],b[1]-a[1]);
  // A flat arch over u0..u1 from v0 to v1, in six pieces, standing w off the wall.
  const arch=(F,u0,u1,v0,v1,w,o)=>{const m=(u0+u1)/2,r=(u1-u0)/2,n=6,h=t=>v1+Math.min(r*.55,2.2)*Math.sqrt(Math.max(0,1-t*t));for(let i=0;i<n;i++){const a=-1+2*i/n,b=-1+2*(i+1)/n;F.slab([[m+a*r,v0],[m+b*r,v0],[m+b*r,h(b)],[m+a*r,h(a)]],w-.05,w,o);}};
  const bars=(F,u0,u1,v0,v1,step,wide,w,o)=>{for(let u=u0+wide/2;u<=u1-wide/2+1e-3;u+=step)F.box(u-wide/2,u+wide/2,v0,v1,w[0],w[1],o);};
  const lit=(F,u0,u1,v0,v1,w,colour="6a5a42",light=.35)=>F.plane(u0,u1,v0,v1,w,{kind:"room",colour,light,dirt:.1});
  const board=(F,u0,u1,v0,v1,ground,o={})=>F.sign(u0,u1,v0,v1,{ground,deep:.14,...o});

  { // ==== Wayson: brown granite at the street, pale pink above, and the doorway of the bridge (2020-02). ====
    const F=at(wayson[0],wayson[2]),L=F.L,pink={colour:"dcc3b9",dirt:.4},stone={colour:"5d4a40",kind:"stone",dirt:.4},door=size(wayson[0],[-132.15,-167.75]),holes=[];
    const way={u0:door-1.8,u1:door+1.8,v0:5.4,v1:8.35,deep:.35};
    for(let u=.9;u<L-3;u+=5.95)if(u+5<door-4.6||u>door+4.4)holes.push(F.window(u,Math.min(L-.5,u+4.9),6.3,7.9,{panes:5,frame:"8b8d8c",glass:"2b3034",deep:.16}));
    F.wall(0,L,4.4,9.6,[way,...holes],pink);
    // The passage behind the doorway: tiles on the floor, pale walls, two rows of tubes, a dark door at the far end.
    const o={kind:"room",light:.85,dirt:.1},z=-7;
    F.slab([[way.u0,5.38],[way.u1,5.38],[way.u1,5.4],[way.u0,5.4]],z,.3,{colour:"8f8a80",kind:"stone"});F.box(way.u0,way.u1,5.36,5.42,z,.25,{colour:"8f8a80",kind:"stone",skip:"bu"});
    F.box(way.u0-.05,way.u0,5.4,8.4,z,0,{...o,colour:"cbbfae",skip:"blftu"});F.box(way.u1,way.u1+.05,5.4,8.4,z,0,{...o,colour:"cbbfae",skip:"brftu"});F.box(way.u0,way.u1,8.35,8.4,z,-.35,{...o,colour:"d8d2c4",skip:"bflrt"});
    F.plane(way.u0,way.u1,5.4,8.35,z,{...o,colour:"a79a86",light:.7});F.box(door-.9,door+.9,5.42,7.7,z,z+.06,{colour:"3b322c",kind:"metal"});
    for(const u of [door-.8,door+.8])for(const w of [-1.2,-3.4,-5.6])F.box(u-.07,u+.07,8.27,8.34,w-.6,w+.6,{kind:"lamp",colour:"fff1d6",skip:"t",small:true});
    F.box(way.u0-.25,way.u1+.25,8.35,8.6,0,.3,{colour:"cdb3a8"});
    const g=[];for(const [a,b,t] of [[1,5.4,"shutter"],[6.4,10.6,"glass"],[12,16,"glass"],[18,20.6,"glass"],[26.6,30.4,"shutter"],[31.4,L-.7,"glass"]])g.push(F.shop(a,b,{type:t,top:3.1,goods:t==="glass"?.35:0,lit:.4,room:"8d8272",colour:"8d8a84",frame:"3a322d"}));
    F.wall(0,L,0,4.4,g,stone);F.box(0,L,4.2,4.55,0,.35,{...stone,colour:"6b564a"});F.foot();
    for(let i=0;i<=6;i++){const u=Math.min(L-.5,Math.max(.5,i*L/6));if(Math.abs(u-door)>2.4)F.box(u-.48,u+.48,4.55,9.7,0,.06,{colour:"6b5040",dirt:.5});}
  }

  { // ==== China Merchants Plaza (2026-03): the black wedge cut into the hanging box, a dark lobby, a pale panel. ====
    const F=at([49.5,-70.2],[81.5,-61.4]),dark={colour:"101418",kind:"metal",dirt:.1};
    F.slab([[10.5,41.4],[23.62,36.6],[23.62,41.6],[10.5,41.8]],2.6,3.07,dark);F.box(23.6,23.75,36.6,41.6,.9,3.05,{...dark,skip:"b"});
    F.box(21.6,27.4,.05,8.6,-.1,.35,{colour:"d8d6cf",kind:"stone",dirt:.2});F.box(27.4,32,.05,9.4,-.1,.12,{colour:"17191c",kind:"slats"});
    board(F,23.2,26.6,3.5,4.5,"23262a",{w:.35,deep:.05,lines:[["招商局廣場",.5,.68,.36,"#d9dad8",{weight:500}],["CHINA MERCHANTS PLAZA",.5,.28,.22,"#d9dad8",{latin:true,weight:500}]]});
    for(let u=.4;u<21;u+=3.4){F.box(u-.18,u+.18,.05,8.6,0,.16,{colour:"3a3431",kind:"metal"});if(rand()<.6)lit(F,u+.4,u+3,.4,3.4,.06,"57432f",.3);}
    F.foot();
  }
  { // ==== Guangdong Investment Tower: its name on the podium, long low windows, a shop at the street (2026-03). ====
    const F=at([80.8,-58.6],[101.5,-52.8]);
    F.sign(1.2,18.6,11.6,14.8,{ground:"b7b3b1",deep:.12,lines:[["粵海投資大廈",.56,.40,.46,"#f4f4f1",{weight:700,shade:"#77716d"}],["GUANGDONG INVESTMENT TOWER",.56,.78,.20,"#f4f4f1",{latin:true,weight:700,shade:"#77716d"}]]});
    bars(F,.9,F.L-.9,7.2,9.4,1.35,.12,[0,.08],{colour:"b9afa9",kind:"metal",small:true});F.box(.6,F.L-.6,6.95,7.2,0,.25,{colour:"c1b7b0"});F.box(.6,F.L-.6,9.4,9.6,0,.2,{colour:"c1b7b0"});
    for(let u=.3;u<F.L;u+=4.05)F.box(u-.28,u+.28,.02,3.7,0,.22,{colour:"8d7f78",kind:"stone"});F.foot();
  }

  { // ==== Chu Kong Shipping Tower (2024-04): the lobby cut in under the harbour front, louvres on the tram's side. ====
    const o=[137.2,-95.1],e=[.9640,.2658],w=[-.2646,.9643],P=(u,v)=>[o[0]+e[0]*u+w[0]*v,o[1]+e[1]*u+w[1]*v],N=at(P(16.9,0),P(0,0)),W=at(P(0,0),P(0,18));   // seen from the harbour the east end is on the left
    const back=at(P(7.5,3.6),P(0,3.6)),white={colour:"cbc5bf",kind:"stone",dirt:.25},black={colour:"17181b",kind:"stone",dirt:.2};
    for(const u of [3.4,6.2,10.4,12.9])W.plane(u,u+1.15,11.9,15.0,.03,{kind:"grille",colour:"6d5b4d",uv:[[0,0],[1.15,0],[1.15,3.1],[0,3.1]]});
    // Lobby: glass to 7.4 m with a lit room behind, a fine mesh above, the name between them.
    lit(back,.2,7.3,.3,7.3,.04,"a88a62",.55);bars(back,.1,7.4,.1,7.4,1.45,.08,[.05,.14],{colour:"4a4c4c",kind:"metal"});for(const v of [2.6,5.0,7.3])back.box(.1,7.4,v,v+.08,.05,.13,{colour:"4a4c4c",kind:"metal"});
    back.plane(.1,7.4,8.3,11.5,.05,{kind:"grille",colour:"8b7d70",uv:[[0,0],[7.3,0],[7.3,3.2],[0,3.2]]});back.box(0,7.5,7.4,8.3,0,.4,white);back.sign(1.2,6.6,7.5,8.2,{ground:null,w:.42,deep:0,lines:[["珠江船務大廈",.5,.32,.5,"#3b3a38",{weight:600}],["CHU KONG SHIPPING TOWER",.5,.80,.32,"#3b3a38",{latin:true,weight:600}]]});
    back.box(-.02,7.52,11.42,11.62,-.05,3.65,{...white,skip:"t"});   // the ceiling of the recess
    const post=P(5.4,.5);pipe([[post[0],0,post[1]],[post[0],11.6,post[1]]],.42,{colour:"2a2b2e",sides:14,kind:"metal",dirt:.1});
    const steps=at(P(7.5,.1),P(0,.1));steps.box(.05,7.4,.01,.16,-3.4,0,{colour:"8e6a5c",kind:"stone",skip:"bu"});
    N.box(.2,8.9,.02,7.2,0,.10,{colour:"b7c6c0",kind:"glass"});bars(N,.2,9,.02,7.2,1.7,.07,[.1,.18],{colour:"5a5f5e",kind:"metal"});N.box(0,9.2,7.2,7.6,0,.18,white);
    for(const F of [N,W])F.foot();
    W.box(12.2,13.6,.02,2.6,0,.05,{colour:"3a3634",kind:"metal"});
  }
  { // ==== Dawning House (2024-04): stone fascia with the name, a money changer's board under a concrete canopy. ====
    const F=at([126.8,-98.6],[115.2,-101.8]),o={colour:"a48f7a",kind:"stone",dirt:.5};
    F.box(0,F.L,3.15,4.6,0,.12,o);F.sign(5.0,9.2,3.3,4.45,{ground:null,w:.13,deep:0,lines:[["多寧大廈",.5,.30,.42,"#33291f",{weight:600,gap:.18}],["DAWNING HOUSE",.5,.76,.30,"#33291f",{latin:true}]]});
    F.box(0,F.L+1.3,4.75,5.35,0,2.1,{colour:"c9c5bc",dirt:.9});
    board(F,.2,3.0,3.0,4.6,"c2261d",{w:1.2,glow:.25,lines:[["三興行",.5,.27,.36,"#fbf6e6",{weight:800}],["外幣找換公司",.5,.68,.30,"#f7e7a0",{weight:800}]]});board(F,3.05,4.5,3.0,4.6,"101411",{w:1.2,glow:.3,lines:[["當地貨",.5,.22,.22,"#e8efe9"],["直達：",.4,.5,.22,"#e8efe9"],["星加坡",.5,.8,.24,"#4fe08a"]]});
    F.box(1.0,4.4,.02,2.85,0,.08,{colour:"9a9a96",kind:"shutter",dirt:.9});F.foot();
    // The slatted frame over the corner of the maroon restaurant next door.
    const M=at([118.7,-69.7],[113.2,-49.6]);bars(M,1,8.2,5.4,8.6,.36,.14,[.9,1.0],{colour:"c3c4bd",kind:"metal"});for(const v of [5.4,8.5])M.box(.9,8.3,v,v+.12,.85,1.05,{colour:"b3b4ad",kind:"metal"});
  }
  { // ==== Champion Building and Kam Hong Building at Cleverly Street: two money changers (2023-10). ====
    const F=at([101.5,-52.8],[113.2,-49.6]);board(F,6.0,11.5,3.2,4.6,"d9c5a0",{w:.2,glow:.1,lines:[["吉星找換",.5,.5,.62,"#f6f2ea",{weight:800,gap:.2,shade:"#8a6d4c"}]]});board(F,.3,5.6,3.3,4.5,"8d2a4e",{w:.12});F.foot();
    for(const [a,b] of [[1.2,5.2],[6.4,10.6]])for(const v of [5.7,9.5]){lit(F,a+.1,b-.1,v+1.0,v+2.4,.05,"c79a52",.5);}
    const K=at([123.7,-47.0],[127.8,-45.9]);board(K,.15,4.1,3.2,4.7,"94204f",{w:.25,lines:[["成記",.5,.38,.52,"#f7f1ee",{weight:900}],["SHING KEE MONEY EXCHANGE",.5,.82,.18,"#f7f1ee",{latin:true}]]});K.foot();
  }

  { // ==== COSCO Tower's podium on Queen's Road Central (2024-09), round the curve: arches, a carved frieze, louvres. ====
    const line=[[238.9,99.3],[264.9,113.9],[271.1,116.3],[279.0,117.7],[291.6,117.5]],wood="6e5d50",stone={colour:"b8a59b",kind:"stone",dirt:.3};let run=0;
    line.slice(1).forEach((b,i)=>{
      const F=at(line[i],b),L=F.L,n=Math.max(1,Math.round(L/6.3)),step=L/n;
      for(let k=0;k<n;k++){
        const c=(k+.5)*step,r=Math.min(2.35,step*.38);
        arch(F,c-r-.35,c+r+.35,.1,5.0,.10,{...stone,colour:"c4b2a7"});arch(F,c-r,c+r,.1,4.8,.16,{colour:"263033",kind:"glass"});
        for(const v of [3.2,4.8])F.box(c-r,c+r,v,v+.14,.12,.24,{colour:"6d5c50",kind:"metal"});for(const u of [c-r*.33,c+r*.33])F.box(u-.05,u+.05,.1,5.9,.12,.22,{colour:"6d5c50",kind:"metal",small:true});
        if(i<3||k===0){ // a pair of louvred windows between stone piers
          const h=Math.min(2.2,step*.4);F.box(c-h,c+h,13.0,19.0,0,.05,{colour:"2b2623",kind:"paint",dirt:.2});
          for(const s of [-1,1]){const a=c+(s<0?-h:.1),b=c+(s<0?-.1:h);F.plane(a+.1,b-.1,13.5,18.5,.12,{kind:"shutter",colour:wood,dirt:.3});for(const u of [a+.05,(a+b)/2,b-.05])F.box(u-.08,u+.08,12.9,19.0,.05,.34,{colour:wood,kind:"metal",dirt:.4});}
          for(const v of [14.6,17.2])F.box(c-h,c+h,v,v+.16,.05,.30,{colour:wood,kind:"metal"});
        }
      }
      if(i===3)for(const v of [13.1,15.2,17.3])F.box(L*.45,L,v,v+.75,0,.04,{colour:"3a3d42",kind:"stone",dirt:.2});
      // The frieze: a darker carved panel in the middle of the glazed storey.
      if(i===1||i===2)F.box(.1,L-.1,9.3,10.9,0,.12,{colour:"6f625c",kind:"pebble",dirt:.6});
      bars(F,.6,L-.4,9.3,10.9,1.5,.09,[0,.10],{colour:"8d8177",kind:"metal",small:true});
      F.foot();run+=L;
    });
  }
  { // ==== Kai Fung Building, the pink tenement with the round end opposite (2024-09): its restaurant, pipes and air conditioners. ====
    const S=at([262.5,143.4],[267.8,141.3]),E=at([268.8,140.7],[269.7,136.8]),T=at([269.7,136.8],[266.2,133.3]),G=at([247.6,149.2],[262.5,143.4]),pink="d9c6cf";
    for(const F of [S,E,T]){F.box(-.3,F.L+.3,3.1,4.15,0,.95,{colour:"1c6a38",kind:"cloth",dirt:.4});F.sign(.1,F.L-.1,3.2,4.05,{ground:"1c6a38",w:.95,deep:.03,lines:[["Greenfield cafe",.5,.55,.5,"#f2f1e8",{latin:true,weight:600}]]});F.foot();}
    G.foot();for(const [u,k] of [[G.L-.5,.05],[G.L-.9,.04],[G.L-3.6,.05],[2.2,.05]])G.pipe([[u,25.8,.14],[u,4.6,.14]],k,{colour:pink});
    for(let i=0;i<7;i++){const v=5.4+i*3.2;if(i%3)G.ac(G.L-2.2,v);if(i%2)G.ac(G.L-6.6,v+.5,{type:"split",wide:.7});}
  }

  { // ==== Hollywood Centre (2025-05): a red and slatted front at the café, a stair down to the name, rails outside. ====
    const F=at([-225.8,104.9],[-212.7,109.7]),G=at([-226.1,98.5],[-225.8,104.9]),W=at([-211.7,82.0],[-226.1,98.5]);
    W.box(W.L-5.2,W.L-1.0,.05,3.9,0,.9,{colour:"8a5a43",kind:"slats"});W.sign(W.L-5.2,W.L-1.0,2.2,3.95,{ground:"c23a1e",w:.9,deep:.08,lines:[["Coffee & Chill",.5,.84,.18,"#241a16",{latin:true,italic:true}]],draw:(x,w,h)=>{x.fillStyle="#e9e2d4";x.beginPath();x.ellipse(w*.5,h*.42,w*.17,h*.2,0,0,7);x.fill();x.fillStyle="#241a16";x.beginPath();x.ellipse(w*.5,h*.35,w*.13,h*.06,0,0,7);x.fill();}});
    W.box(W.L-11.4,W.L-6.6,.05,2.9,0,.5,{colour:"d7cdbf",kind:"stone"});W.sign(W.L-11,W.L-7,1.9,2.8,{ground:null,w:.52,deep:0,lines:[["HOLLYWOOD",.5,.28,.34,"#6d655c",{latin:true}],["CENTRE",.5,.7,.34,"#6d655c",{latin:true}]]});W.box(W.L-10.4,W.L-7.6,.05,1.85,.5,.56,{colour:"30343a",kind:"glass"});
    F.sign(1,8.4,13.9,14.8,{ground:"a9c9bd",w:.42,deep:.05,lines:[["BACCHUS",.5,.5,.5,"#4d6b60",{latin:true,weight:500,gap:.09}]]});for(const H of [F,G,W]){H.foot();bars(H,.4,H.L-.4,.1,3.9,1.6,.07,[0,.08],{colour:"57534e",kind:"metal",small:true});}
  }
  { // ==== Dash Living on Hollywood (2025-05): a stone gate with the name and a glass vault over the way in. ====
    const F=at([-250.3,83.5],[-238.3,93.7]),L=F.L,D=3.8,pane={kind:"glass",colour:"a9bcb8",dirt:-2},stone={colour:"8a6f62",kind:"stone",dirt:.3},steel={colour:"8b9593",kind:"metal"},n=10,R=2.2,m=L-1.9,g=k=>{const t=Math.PI*k/n;return [m-Math.cos(t)*R,4.6+Math.sin(t)*R];};
    for(let k=0;k<n;k++){const [u0,v0]=g(k),[u1,v1]=g(k+1);for(let w=0;w<=D;w+=D/3)F.pipe([[u0,v0,w],[u1,v1,w]],.05,steel);F.pipe([[u0,v0,0],[u0,v0,D]],.03,steel);}
    for(const u of [m-R,m+R]){for(const w of [0,D/2,D])F.box(u-.06,u+.06,.02,4.65,w-.06,w+.06,steel);F.box(u-.02,u+.02,.3,4.6,.1,D-.1,{...pane,skip:"bftu"});}
    // Glass between the ribs, seen through: each strip from outside and from below. The frames look away from the wall's plane, to either side.
    {const [x0,,z0]=F.P(m,0,0),[x1,,z1]=F.P(m,0,D),sides=[at([x0,z0],[x1,z1]),at([x1,z1],[x0,z0])];
      for(let k=0;k<n/2;k++){const [u0,v0]=g(k),[u1,v1]=g(k+1),a=m-u0,b=m-u1;for(const [j,G] of sides.entries()){G.slope(0,D,v0,a,v1,b,pane);G.slope(0,D,v0,-a,v1,-b,pane);}}}
    const a=m-2.3,b=m+.75;   // the gate stands to the left of the vault's middle
    F.box(a,a+.55,.02,3.6,D-.5,D+.1,stone);F.box(b-.55,b,.02,3.6,D-.5,D+.1,stone);F.box(a-.1,b+.1,3.6,4.35,D-.5,D+.15,stone);F.box(a-.25,b+.25,4.35,4.55,D-.6,D+.3,{...stone,colour:"9a7f71"});
    F.box(a+.55,b-.55,2.45,3.6,D-.3,D-.2,{colour:"2c2523",kind:"grille"});F.sign(a+.45,b-.45,1.95,2.5,{ground:"8f7466",w:D-.02,deep:.1,lines:[["DASH LIVING",.5,.32,.3,"#f0e9e2",{latin:true,weight:600}],["ON HOLLYWOOD",.5,.70,.3,"#f0e9e2",{latin:true,weight:600}]]});
    F.box(a+.55,b-.55,.05,1.95,D-.3,D-.2,{colour:"3a2624",kind:"glass"});F.box((a+b)/2-.03,(a+b)/2+.03,.05,1.95,D-.2,D-.12,{colour:"9a9a96",kind:"metal"});
    F.box(0,m-R-.6,.02,4.2,0,.12,stone);F.foot();
  }

  { // ==== Des Voeux Road West: the dried-seafood shop under Kingdom Power, and the coloured glass of the hotel (2022-10). ====
    const A=[-301,-127.5],B=[-309,-122.9],C=[-296,-126.3],D=[-288.3,-113.1];
    for(const [F,main] of [[at(A,B),true],[at(B,[-299.5,-106.6]),false]]){
      const L=main?F.L:8;F.box(0,L,2.9,4.5,0,1.0,{colour:"d9731f",kind:"paint",dirt:.3});F.sign(.1,L-.1,3.0,4.4,{ground:"dd7a22",w:1.0,deep:.05,glow:.12,lines:[["永裕海味",.42,.5,.62,"#5a2a12",{weight:700,gap:.15}]]});
      F.sign(0,L,4.75,6.5,{ground:"ece4e4",w:.35,deep:.08,lines:main?[["永裕海味",.40,.5,.58,"#b3352f",{weight:700}]]:[]});
      F.box(.3,L-.3,.1,1.0,.02,.9,{colour:"8a5a30",kind:"goods",dirt:.9});lit(F,.2,L-.2,1.0,2.9,.03,"c98a3e",.7);F.foot();for(let u=.8;u<L-.5;u+=1.3)F.box(u-.3,u+.3,2.55,2.62,.4,.7,{kind:"lamp",colour:"ffe0a8",skip:"",small:true});}
    const H=at([-272.0,-145.2],[-293.3,-128.4]),L=H.L,pane=(u0,u1,v0,v1,c,out)=>{H.box(u0,u1,v0,v1,0,out,{colour:c,kind:"room",light:.6,dirt:.1,skip:"b"});for(let u=u0;u<=u1+.01;u+=(u1-u0)/4)H.box(u-.05,u+.05,v0,v1,out,out+.06,{colour:"5e4a2c",kind:"metal"});for(let v=v0;v<=v1+.01;v+=3.4)H.box(u0,u1,v-.05,v+.05,out,out+.06,{colour:"5e4a2c",kind:"metal"});};
    pane(L-11,L-2.6,24,37.6,"d9873a",1.3);pane(L-12.5,L-1.4,47,64,"9cc83e",.15);pane(L-19,L-12.5,40,54,"cfc832",.12);
    H.sign(L-11.5,L-1.2,16.3,18.9,{ground:null,w:.05,deep:0,px:60,lines:[["HOTEL",.5,.5,.9,"#b3303a",{latin:true,weight:500}]]});
    for(let u=1;u<L;u+=3.6)H.box(u-.05,u+.05,6,15.4,0,.08,{colour:"3d0c13",kind:"metal"});for(const v of [9,12.2])H.box(0,L,v-.06,v+.06,0,.08,{colour:"3d0c13",kind:"metal"});H.foot();
  }
  { // ==== No. 9 Des Voeux Road West: a raised head at the harbour corner with two short leaning masts (2024-06). ====
    const F=at([-273.0,-196.7],[-296.8,-198.9]),o={colour:"b2968b",kind:"stone",dirt:.4};F.box(.2,4.6,119.4,123.2,-3.6,-.2,o);F.box(.9,4.0,119.6,122.2,-.2,.1,{colour:"5a6664",kind:"slats"});
    for(const [u,w] of [[.6,-3.2],[4.2,-.6]])F.pipe([[u,122.6,w],[u-.8,129.8,w]],.16,{colour:"9a9d9c",sides:6});
  }

  { // ==== Fook Shing's brick podium: glass blocks in groups over a wide doorway, small shops, a row of outdoor units (2025-08). ====
    const A=at([-134.5,38.7],[-143.0,35.0]),B=at([-143.0,35.0],[-149.8,32.6]),C=at([-149.8,32.6],[-155.4,31.2]),D=at([-155.4,31.2],[-161.2,31.0]);
    const blocks=(K,u,v,w,h)=>{K.box(u,u+w,v,v+h,0,.03,{colour:"39413f",kind:"glass",dirt:.6});const n=Math.max(1,Math.round(w/.3)),m=Math.round(h/.3);for(let k=0;k<=n;k++)K.box(u+w*k/n-.02,u+w*k/n+.02,v,v+h,.03,.05,{colour:"a9ada6",small:true});for(let k=0;k<=m;k++)K.box(u,u+w,v+h*k/m-.02,v+h*k/m+.02,.03,.05,{colour:"a9ada6",small:true});};
    blocks(A,.5,4.3,8.3,1.25);A.box(.5,8.3,.05,3.9,0,.12,{colour:"8c9391",kind:"paint",dirt:.8});
    for(let r=0;r<3;r++)for(let k=0;k<5;k++)if(r<2||k>0&&k<4)blocks(B,.55+k*1.27,4.3+r*1.28,.92,.95);
    lit(B,.7,6.0,.1,3.6,.05,"a59a86",.45);B.box(.4,6.3,3.6,3.95,0,.35,{colour:"54382f",kind:"tile"});for(const u of [.55,6.15])B.box(u-.15,u+.15,.02,3.6,0,.3,{colour:"b3a899",kind:"stone"});
    lit(C,.8,3.0,.1,2.6,.05,"7a5a34",.5);C.box(.5,5.4,2.9,3.9,0,.35,{colour:"3f433d",kind:"paint",dirt:.6});C.box(3.4,5.4,.05,2.8,0,.05,{colour:"2f2a28",kind:"metal"});for(let k=0;k<4;k++)C.ac(.9+k*1.2,4.25,{wide:.95});
    lit(D,.4,2.8,.1,2.6,.05,"c9c8bd",.6);board(D,.2,3.0,2.7,3.9,"3f78b8",{w:.35});for(let k=0;k<4;k++)D.ac(.6+k*1.15,4.35,{wide:.9});
    for(const K of [A,B,C,D])K.foot();
  }
  { // ==== Arion Commercial Centre (2024-07, 2025-08): a restaurant behind painted friezes above the canopy, yellow boards over it. ====
    const F=at([-172.0,15.4],[-200.7,-9.0]),E=at([-194.0,41.4],[-172.0,15.4]),red="7c241d",step=7.25;
    const frieze=(K,u)=>K.sign(u,u+6.2,10.75,11.6,{ground:"2f6f95",w:.12,deep:.05,px:60,draw:(x,w,h)=>{
      for(const e of [0,1]){const X=e?w*.90:0;x.fillStyle="#2b5f88";x.fillRect(X,0,w*.1,h);x.strokeStyle="#cfe0dc";x.lineWidth=h*.06;for(const q of [.34,.2]){x.beginPath();x.arc(X+w*.05,h*.5,h*q,0,7);x.stroke();}x.fillStyle="#9c4334";x.fillRect(e?w*.80:w*.1,0,w*.1,h);}
      x.fillStyle="#e6e6d8";x.beginPath();x.ellipse(w*.5,h*.5,w*.27,h*.42,0,0,7);x.fill();x.strokeStyle="#2d7a62";x.lineWidth=h*.07;for(let k=-3;k<=3;k++){x.beginPath();x.arc(w*(.5+k*.065),h*.5,h*.17,k%2?0:Math.PI,k%2?Math.PI:2*Math.PI);x.stroke();}}});
    const lattice=(K,u,at)=>{K.box(u,u+6.2,8.9,10.75,.02,.12,{colour:"5a3423",kind:"slats"});for(let k=0;k<=6;k++)K.box(u+k*1.03-.05,u+k*1.03+.05,8.9,10.75,.12,.17,{colour:"44261a",small:true});
      K.sign(u+at,u+at+.95,8.95,10.7,{ground:"a32a22",w:.14,deep:.05,lines:[["京魯風味",.5,.17,.2,"#e8c874",{up:true,weight:700}]]});};
    const store=(K,u)=>K.sign(u,u+6.2,12.35,14.1,{ground:"d1a53c",w:.14,deep:.05,lines:[["儲存易　迷你倉",.5,.34,.36,"#3d3a46",{weight:800}],["Self-Storage Space Available   Since 2005",.5,.78,.14,"#3d3a46",{latin:true,weight:600}]]});
    // The harbour side, from the corner: a picture of dishes, lattice, a grey name panel, lattice again.
    store(F,.7);F.sign(.7,6.9,8.9,11.4,{ground:red,w:.12,deep:.05,px:50,draw:(x,w,h)=>{for(const [a,b,q,c] of [[.2,.42,.15,"#b9835c"],[.55,.3,.09,"#8d5a48"],[.76,.48,.13,"#6f7f78"],[.55,.8,.12,"#a88a5e"],[.92,.35,.06,"#a9a06e"]]){x.fillStyle="#d9d2c4";x.beginPath();x.ellipse(w*a,h*b,w*q*.62,h*q*1.25,0,0,7);x.fill();x.fillStyle=c;x.beginPath();x.ellipse(w*a,h*b,w*q*.48,h*q*.95,0,0,7);x.fill();}}});
    for(const k of [1,2,3,4])frieze(F,.7+k*step);lattice(F,.7+step,2.6);F.sign(.7+step+3.7,.7+step+6.1,9.0,10.6,{ground:"c9c6c0",w:.18,deep:.05,lines:[["免加一服務／茶芥",.5,.5,.2,"#6d2a35",{weight:700}]]});F.box(.7+2*step,6.9+2*step,8.9,10.75,.02,.14,{colour:"85898b",kind:"panel"});lattice(F,.7+3*step,.4);lattice(F,.7+4*step,.4);
    F.sign(11.4,14.4,4.9,7.3,{ground:"b4502c",w:.1,deep:.04,lines:[["百匯",.33,.36,.34,"#efe6d6",{weight:600}],["BROADWAY",.33,.80,.15,"#efe6d6",{latin:true,weight:600}],["廣場",.82,.30,.16,"#e9c65a",{weight:800}],["PLAZA",.82,.80,.12,"#e9c65a",{latin:true,weight:700}]]});
    F.sign(1.2,4.8,3.2,4.0,{ground:"b02a26",w:.12,deep:.1,lines:[["CIRCLE K",.5,.52,.5,"#f2efe9",{latin:true,weight:800}]]});
    // Queen's Road, from the corner: a dark red list of dishes too small to read, lattice, a pale panel.
    const c=E.L-6.9;store(E,c);for(const k of [0,1,2])frieze(E,c-k*step);E.box(c,c+6.2,8.9,10.75,.02,.14,{colour:red,kind:"paint",dirt:.4});lattice(E,c-step,2.6);E.box(c-2*step,c-2*step+6.2,8.9,10.75,.02,.14,{colour:"8fa3a6",kind:"panel"});
    for(const K of [F,E]){for(let k=0;k*step<K.L;k++){const u=K===F?.35+k*step:K.L-.35-k*step;K.box(u-.3,u+.3,.02,14.6,0,.2,{colour:"b3b2ae",kind:"tile",dirt:.7});}K.foot();}
  }

  { // ==== The Gold and Silver Exchange (2020-03): granite, the society's name read from the right, steps behind a grille. ====
    const F=at([186.2,131.8],[204.6,129.2]),o={colour:"b4aca0",kind:"stone",dirt:.4};F.box(0,F.L,4.0,6.2,0,.16,o);
    F.sign(1.0,17.5,4.15,6.05,{ground:null,w:.17,deep:0,lines:[["場易貿業銀金",.68,.34,.5,"#6b5538",{serif:true,weight:700,gap:.085}],["THE CHINESE GOLD & SILVER EXCHANGE SOCIETY",.36,.78,.2,"#6b5538",{serif:true,weight:700}]]});
    F.plane(6.2,17,.9,4.0,.02,{kind:"room",colour:"3a322a",light:.4});F.plane(6.2,17,1.0,4.0,.1,{kind:"slats",colour:"8d8d89"});for(let k=0;k<5;k++)F.box(6.2,17,.02+k*.16,.18+k*.16,0,1.4-k*.28,{colour:"8c867b",kind:"stone"});for(const u of [1.2,3.6])F.box(u,u+1.9,.02,3.6,0,.05,{colour:"7d776d",kind:"shutter"});F.foot();
  }
  { // ==== So Hong Commercial Building: its name over the ground floor (2020-03). ====
    const F=at([145.8,133.2],[148.6,158.2]),G=at([161.4,133.4],[145.8,133.2]);for(const K of [F,G]){K.sign(1.2,Math.min(14.5,K.L-.6),4.85,5.75,{ground:null,w:.82,deep:0,lines:[["蘇杭商業大廈",.24,.5,.62,"#4a4238",{weight:600}],["SO HONG COMMERCIAL BUILDING",.70,.5,.42,"#4a4238",{serif:true,weight:700,fit:.52}]]});board(K,1.5,Math.min(13.5,K.L-1),3.1,4.4,"3f97bd",{w:.3,glow:.1});K.foot();}
  }
  { // ==== Eton Building: its name down the corner (2025-08). ====
    const F=at([108.9,-24.3],[81.3,-31.6]);[..."易通商業大廈"].forEach((t,i)=>F.sign(1.0,2.1,16.6-i*1.75,17.7-i*1.75,{ground:null,w:.03,deep:0,lines:[[t,.5,.5,.9,"#3b3230",{weight:600}]]}));board(F,3.6,10.2,2.75,3.75,"2e2119",{w:.35,glow:.1,lines:[["LIKA HAIR",.42,.52,.5,"#e7c98a",{latin:true,weight:700,italic:true}]]});lit(F,3.8,7.0,.2,2.7,.06,"a98148",.7);F.foot();
  }
  { // ==== Shum Tower (2025-08): stone canopy, three shops and the entrance with its name and number. ====
    const F=front(110,-15.7,95.4,-15.7),stone={colour:"5b5f5e",kind:"stone",dirt:.4},u0=.1;
    F.box(0,F.L,4.9,6.1,0,1.2,stone);F.slab([[10.4,6.1],[14.5,6.1],[14.5,7.0],[12.6,7.7]],.9,1.22,stone);
    F.box(0,F.L,0,4.9,0,.03,{colour:"3a3431",kind:"stone",dirt:.4});for(const u of [0,2.75,6.6,8.9,10.3,14.4])F.box(u,u+.3,.02,4.9,0,.25,{colour:"77716a",kind:"stone"});
    lit(F,.4,2.7,.15,2.4,.06,"8a5a34",.6);lit(F,3.1,6.5,.15,2.4,.06,"cfc9ba",.7);lit(F,7.0,8.8,.15,2.4,.06,"b9b2a0",.6);lit(F,10.9,14.1,.15,2.7,.06,"a5a294",.6);
    F.box(.4,2.7,2.45,3.0,0,.3,{colour:"4a2f1c",kind:"paint"});board(F,3.05,6.6,2.4,3.05,"3a221b",{w:.2,lines:[["興成兌換",.5,.36,.56,"#efe9dc",{weight:700,gap:.17}],["HING SHING MONEY EXCHANGE",.5,.82,.26,"#efe9dc",{latin:true,weight:600}]]});
    board(F,6.9,8.95,2.4,3.05,"1f7a50",{w:.2,lines:[["文具",.5,.36,.56,"#eef2ea",{weight:700,gap:.3}],["STATIONERY",.5,.82,.26,"#eef2ea",{latin:true}]]});
    F.sign(10.6,14.4,2.8,4.8,{ground:"1d1a19",w:.05,deep:.05,lines:[["岑氏商業大廈",.5,.34,.17,"#b9a27c",{weight:600}],["SHUM TOWER",.5,.55,.17,"#b9a27c",{serif:true,weight:600}],["268",.5,.86,.17,"#d8d3c8",{serif:true,weight:600}]]});
    for(const [a,b] of [[.4,2.7],[3.1,6.5],[7,8.8]])F.box(a,b,3.15,4.8,.02,.06,{colour:"252a2c",kind:"glass"});F.foot();
  }
  { // ==== Central Mansion, Queen's Road Central (2024-04): the door with its name between two shops. ====
    const F=at([38.7,233.3],[55.8,242.1]),G=at([60.1,200.7],[38.7,233.3]);for(const K of [F,G]){const m=K.L*.45;K.box(m-1.7,m+1.7,.02,4.5,0,.2,{colour:"6b3b2a",kind:"stone",dirt:.3});lit(K,m-1.0,m+1.0,.3,2.7,.22,"a88a5a",.5);K.sign(m-1.5,m+1.5,3.0,4.2,{ground:null,w:.22,deep:0,lines:[["中央大廈",.5,.35,.42,"#d9c39a",{weight:600,gap:.2}],["CENTRAL MANSION",.5,.8,.22,"#d9c39a",{latin:true}]]});K.foot();}
  }

  // ==== Along Des Voeux Road Central (2023-10 to 2026-03): teal poles with their span wires, the contact wire, stops with
  // roofs in the middle of the road, railings at the kerbs, bus-lane paint, yellow boxes at the junctions. ====
  const teal="2f7168",wire=(a,b,sag,r=.012)=>{const n=6,p=[];for(let i=0;i<=n;i++){const t=i/n;p.push([a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t-sag*4*t*(1-t),a[2]+(b[2]-a[2])*t]);}pipe(p,r,{colour:"1d1e1f",sides:3,dirt:0});};
  const place=(s,d,h)=>{const x=origin[0]+s*along[0]+d*along[1],z=origin[1]+s*along[1]-d*along[0];return [x,h,z];};
  const N=4.5,H=-11.5,tracks=[[-28,31,-.45],[31,52,-.1],[52,247,-.2],[-28,31,-3.95]];
  for(const s of [-10,14,38,72,100,128,158,190,222,246]){
    const poles=[["odd",s,.45],["even",s+3,.45]].map(([side,a])=>{const d=side==="odd"?N+.45:H-.45;street.post(side,a,.45,.4,teal);const [x,,z]=place(a,d,0);pipe([[x,0,z],[x,1.2,z]],.13,{colour:teal,sides:10});pipe([[x,1.2,z],[x,7.6,z]],[.10,.075],{colour:teal,sides:8,cap:true});return [a,d];});
    const [a,b]=poles.map(([s,d])=>place(s,d,7.0));wire(a,b,.55,.014);wire([a[0],6.7,a[2]],[b[0],6.7,b[2]],.55,.010);
  }
  for(const [a,b,d] of tracks)for(let s=a;s<b;s+=30)wire(place(s,d,5.85),place(Math.min(b,s+30),d,5.85),.05,.016);
  // Stops (2025-08, 2026-03): a platform with rails on the traffic side and a pale flat roof on posts. The one at Western
  // Market goes on past its roof to the crossing: a red hut for the queue, a green one, and rails round the end.
  const grey={colour:"6d7170",kind:"metal",small:true,skip:""},fence=(F,a,b)=>{for(let u=a;u<=b+.01;u+=1.6)F.box(u-.025,u+.025,.18,1.2,-.03,.03,grey);for(const v of [.35,1.16])F.box(a,b,v,v+.045,-.022,.022,grey);for(let u=a+.16;u<b;u+=.16)F.box(u-.007,u+.007,.39,1.16,-.007,.007,grey);};
  for(const [a,b,d,out,to] of [[-13.7,3.4,-2.2,1,3.4],[-19,9,-5.7,-1,39.4],[98,125.3,1.3,1,125.3]]){
    const edge=d+out*.5;for(let s=a+1.2;s<b-.5;s+=3.6){const [x,,z]=place(s,d,0);pipe([[x,.1,z],[x,2.75,z]],.05,{colour:"4d5a55",sides:6});}
    const F=front(to+.3,edge,a-.3,edge),e=to-b;F.box(0,F.L,0,.2,out>0?-1.05:-.12,out>0?.12:1.05,{colour:"8f8d86",kind:"stone",skip:"b",dirt:.7});
    F.box(e+.3,F.L-.3,2.75,2.88,out>0?-.95:-.1,out>0?.1:.95,{colour:"a3a8a4",kind:"metal",skip:"",dirt:.7});fence(F,.35,F.L-.3);
  }
  { // The hut of the sightseeing trams' queue, its wording without the company's mark, and the boards on the rail.
    const F=front(28.9,-6.25,30.5,-6.25),red={colour:"7d1f2b",kind:"paint",dirt:.3},say=(K,o)=>K.sign(.2,1.4,2.02,2.42,{ground:null,w:.02,deep:0,px:150,lines:[["請在此排隊",.5,.28,.34,"#f0e6dd",{weight:700}],["PLEASE LINE UP HERE",.5,.66,.2,"#f0e6dd",{latin:true,weight:700}]],...o});
    F.slab([[0,.2],[1.6,.2],[1.42,2.5],[.18,2.5]],-.98,0,red);const B=front(30.5,-5.27,28.9,-5.27);B.slab([[0,.2],[1.6,.2],[1.42,2.5],[.18,2.5]],-.98,0,red);
    F.box(-.12,1.72,2.5,2.62,-1.15,.2,{...red,colour:"a5324a",skip:""});F.box(-.02,1.62,2.62,2.72,-1.05,.1,{...red,colour:"8f2a3c",skip:""});
    for(const K of [F,B]){K.box(.45,1.2,1.05,1.95,0,.03,{colour:"3f494b",kind:"glass"});for(const v of [1.05,1.5,1.95])K.box(.42,1.23,v-.025,v+.025,.03,.05,{colour:"b9b4ab",small:true});say(K);}
    const R=front(24.6,-6.3,27.0,-6.3);for(const u of [0])R.sign(u,u+2.3,.32,1.2,{ground:"7d1f2b",w:.05,deep:.03,px:150,lines:[["上環（西港城總站）",.5,.46,.17,"#f0e6dd",{weight:600}],["Western Market Terminus",.5,.64,.12,"#f0e6dd",{latin:true}],["上車點 DEPARTURE",.5,.86,.15,"#f0e6dd",{weight:600}]]});
    const G=front(35.0,-6.2,36.3,-6.2),green={colour:"2c5f4e",kind:"paint",dirt:.5,skip:""};G.box(0,1.3,.2,2.35,-.95,0,green);G.box(-.12,1.42,2.35,2.5,-1.08,.12,{...green,colour:"3b7561"});G.box(.25,1.05,1.2,1.95,0,.03,{colour:"39444a",kind:"glass"});
    const W=front(39.55,-5.15,39.55,-6.35);fence(W,0,1.2);const N2=front(39.4,-5.12,32.5,-5.12);fence(N2,0,6.8);
  }
  // Signals: a grey post, a black head with hoods, red lit; the round plates beside them (2023-10, 2025-08).
  const heads=(s,d,turn,{v=2.35,man=false}={})=>{const c=Math.cos(turn),n=Math.sin(turn),F=front(s+.5*n,d-.5*c,s-.5*n,d+.5*c),black={colour:"17191a",kind:"paint",skip:"",dirt:.2};
    F.box(.34,.66,v,v+(man?.62:.95),.06,.24,black);(man?["ff3a24","1c2622"]:["ff3a24","2b2418","18241f"]).forEach((k,i)=>{const y=v+(man?.46:.79)-i*.3;F.pipe([[.5,y,.24],[.5,y,.255]],.095,{colour:k,sides:14,cap:true,kind:i?"paint":"lamp"});F.box(.39,.61,y+.09,y+.115,.24,.42,black);});};
  const noEntry=(x,w,h)=>{x.fillStyle="#c3241f";x.beginPath();x.arc(w/2,h/2,w*.48,0,7);x.fill();x.strokeStyle="#eeeae2";x.lineWidth=w*.03;x.stroke();x.fillStyle="#eeeae2";x.fillRect(w*.16,h*.42,w*.68,h*.16);};
  for(const [s,k] of [[52.5,.7],[65.6,.75]]){street.post("odd",s,k,3.5,"6a7072");heads(s,odd(s,k),Math.PI);heads(s,odd(s,k),-Math.PI/2,{v:2.3,man:true});}
  street.plate("odd",53.6,.8,-Math.PI/2,{v:2.1,w:.62,h:.62,round:true,draw:noEntry});street.plate("odd",66.9,.75,-Math.PI/2,{v:2.1,w:.62,h:.62,round:true,draw:noEntry});
  street.name("odd",51.2,.9,-Math.PI/2,["Des Voeux Rd C","德輔道中","",""]);
  { // The refuge between the crossing and the box: a signal and the yellow keep-left plate (2025-08).
    const s=46.4,d=-5.9,[x,,z]=place(s,d,0);pipe([[x,0,z],[x,.17,z]],.75,{colour:"77766f",sides:18,cap:true,kind:"stone"});pipe([[x,.1,z],[x,3.5,z]],.045,{colour:"33383a",sides:8,cap:true});heads(s,d,0);
    const F=front(s+.12,d-.5,s+.12,d+.5);F.box(.28,.72,.45,1.55,0,.08,{colour:"d6a417",kind:"paint",skip:""});F.sign(.3,.7,1.0,1.42,{ground:null,w:.085,deep:0,draw:(c,w,h)=>{c.fillStyle="#1f5da8";c.beginPath();c.arc(w/2,h/2,w*.46,0,7);c.fill();c.strokeStyle="#f2f1ec";c.lineWidth=w*.1;c.beginPath();c.moveTo(w*.7,h*.28);c.lineTo(w*.32,h*.68);c.moveTo(w*.32,h*.4);c.lineTo(w*.32,h*.68);c.lineTo(w*.6,h*.68);c.stroke();}});
  }
  for(let d=N-.9;d>H+.6;d-=1.28)street.line(41.0,d,43.7,d,"c9a22c",.36);
  for(const [a,b] of [[2,52],[70,84],[104,131],[147,180],[196,238]])street.rail("odd",Array.from({length:Math.ceil((b-a)/2.4)+1},(_,i)=>[Math.min(b,a+i*2.4),.32]));
  for(const [a,b] of [[-14,50],[74,128],[152,182],[200,240]])street.rail("even",Array.from({length:Math.ceil((b-a)/2.4)+1},(_,i)=>[Math.min(b,a+i*2.4),.32]));
  // Paint: double yellow lines at the kerbs, the edge of the tram's strip, crosses in the boxes.
  const yellow="c9a22c",runs=[[-12,46],[70,130],[146,180],[194,248]];
  for(const [a,b] of runs)for(let s=a;s<b;s+=24)for(const k of [.35,.6]){street.line(s,N-k,Math.min(b,s+24),N-k,yellow,.09);street.line(s,H+k,Math.min(b,s+24),H+k,yellow,.09);}
  for(const [a,b] of runs)for(let s=a;s<b;s+=6){street.line(s,1.95,Math.min(b,s+3.4),1.95,"d6d4cc",.1);street.line(s,-7.1,Math.min(b,s+3.4),-7.1,"d6d4cc",.1);}
  for(const [a,b] of [[48.5,67],[132.5,144.5],[183,192.5]]){
    const y0=H+.9,y1=N-.9;for(const [p,q] of [[[a,y0],[b,y0]],[[b,y0],[b,y1]],[[b,y1],[a,y1]],[[a,y1],[a,y0]]])street.line(...p,...q,yellow,.2);
    // Diagonals two and a half metres apart, both ways, cut off at the edge of the box.
    const w=b-a,h=y1-y0;for(const dir of [1,-1])for(let k=-h+2.5;k<w;k+=3.1){const s0=Math.max(0,k),s1=Math.min(w,k+h);if(s1-s0<.6)continue;const f=s=>dir>0?y0+(s-k):y1-(s-k);street.line(a+s0,f(s0),a+s1,f(s1),yellow,.13);}
  }
}};})();
