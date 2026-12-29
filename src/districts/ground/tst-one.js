// 彌敦道北端：美敦大廈、The Mira、栢麗購物大道。逐幢照有日期的照片做，出處見 studio/districts/tst.md。
// s 由 (13, 200) 起沿彌敦道向北，d 向西為正。招牌只寫照片拍到的字，廣告畫面是自畫的占位圖。
(window.HK_TST_SIDES??={}).one=(()=>{
const old=window.HK_STREET_OLD(41),spot=(s,d)=>[13-.0678*s-.9977*d,200-.9977*s+.0678*d];
// The banyans of the Government's register of old trees, YTM/26 to YTM/16: place, height and girth on record (OpenStreetMap © contributors, ODbL);
// crowns by their height, low forks and hanging roots as in 2022-08 and 2026-07. [s, d, height, crown radius, trunk radius, lean to the road]
// YTM/22 at the crossing stands where the photograph of 2022-08-31 has it, 3 m from the record; its trunk and its four boughs are measured there;
// YTM/21 and 23 are moved the same way, into the planters measured in that picture (推斷).
const CROSSING={thick:.17,trunk:[[471.75,.7,8.7],[471.5,2.1,8.8],[471.1,3.3,8.9],[471.2,4.4,8.9],[471.6,5.1,8.9]],boughs:[
  [[471.1,4.6,8.9],[470.5,5.2,8.9],[469.8,5.5,8.8],[468.2,5.8,8.5],[466.7,5.9,8.1],[466.1,6.8,7.9],[465.5,7.4,7.8]],
  [[468.6,5.8,8.6],[468.3,6.5,8.4],[467.4,6.9,8.2],[466.2,7.1,8],[465.2,7.4,7.8]],[[471.6,5.1,8.9],[472.3,6.1,9],[472.6,6.5,9.1],[474,7,9.5]],[[471.7,5.2,8.9],[471.6,6.3,9],[470.3,6.2,9.1],[469.9,6,9.3]]]};
const BANYANS=[[410.6,10.9,13,.51],[423,10.9,12,.41],[434.8,10.6,11,.35],[457.2,8.4,12,.47],[471.75,8.7,8,.36,CROSSING],[482.6,8.5,13,.68],[523.5,8.8,17,.72],[542.5,8.5,17,.74],[564.3,9.1,16,.62],[576.1,9.6,10,.45],[585.2,9.3,13,.58]].map(([s,d,h,r,seen])=>[s,d,seen?h:h*.8,Math.max(4.6,h*.5),r*.8,.9,seen]);
// Stone planters, from the kerb side to the back. The two at the crossing were measured in the photograph of 2022-08-31: 2.2 m deep, the southern
// one cut off slantwise. 推斷：另外三個的深度。
const BEDS=[{a:405,b:440,back:11.9},{a:446,b:467.45,back:9.6,ring:[[446,7.3],[467.45,7.3],[467.45,8.45],[466.05,9.6],[446,9.6]]},{a:470.7,b:491,back:9.5},{a:512,b:529,back:11.9},{a:537,b:548,back:11.9}];
const crowns=old.grow(BANYANS,{place:spot,foot:s=>s<562?.7:.12,low:1.7,level:.45}).shrubs.filter(([x,y,z,w])=>{
  // The photograph of 2020-12-29 (views.json) sees the tower free of leaves beyond the left third of the picture.
  const v=[x+25.54,y-1.39,z+266.6],f=[.7506,.5376,-.3845],r=[.4559,0,.89],to=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],far=to(v,f);return far<.5||far>9||(to(v,r)+w*.6)/far<-.17;});
return {
cuts:[
  [452.4,-14.9,442,-14.8],[458.2,-44.9,452.4,-14.9],[550.2,-16.3,495.2,-16],[558.5,-76.3,550.2,-16.3],
  [404.6,18.2,539.4,16.7],[404.5,34.2,404.6,18.2],[539.4,16.7,539.5,33.4]],
// Hedges in the stone planters under the banyans (2022-07, 2022-08, 2026-07).
shrubs:BEDS.flatMap(({a,b,back})=>{const mid=7.3+back>18?[8.1,9.6,11]:[7.95,8.8];const out=[];for(let s=a+.6,i=0;s<b-.4;i++){const r=k=>{const v=Math.sin(s*12.9898+k*78.233)*43758.5453;return v-Math.floor(v);};for(const d of mid)if(r(d)<(mid[2]?.86:.97))out.push([13+s*-.0678+(d+r(1)*.5)*-.9977,.8,200+s*-.9977+(d+r(1)*.5)*.0678,.85+.4*r(d+2),.5+.4*r(d+3),0]);s+=mid[2]?.8+.5*r(5):.7+.3*r(5);}return out;}).concat(crowns),
make({front,street,odd,even,mid,letter,rand,pipe}){
  const range=(n,f)=>Array.from({length:n},(_,i)=>f(i)),pick=a=>a[Math.floor(rand()*a.length)],LATIN={latin:true};
  const flat=(F,u0,u1,v,w0,w1,o)=>F.slope(u0,u1,v,w0,v,w1,o);   // level: looks down if w1 is further out
  // Upright lines `step` apart and level lines at `rows`, laid on a sheet of glass.
  const bars=(F,u0,u1,v0,v1,step,rows,c,{w=.03,wide=.07,off=0,...o}={})=>{const q={colour:c,kind:"metal",dirt:.1,...o};if(step)for(let u=u0+off;u<=u1+.01;u+=step)F.plane(Math.max(u0,u-wide/2),Math.min(u1,u+wide/2),v0,v1,w,q);for(const v of rows)F.plane(u0,u1,v-wide/2,v+wide/2,w+.004,q);};
  const pane=(F,u0,u1,v0,v1,c,w=0,dirt=0)=>F.plane(u0,u1,v0,v1,w,{kind:"glass",colour:c,dirt,uv:[[0,1.5],[1,1.5],[1,1.8],[0,1.8]]});
  // A straight round-edged bar between two places of a wall, from w0 out to w1; its long edges are closed.
  const strut=(F,u0,v0,u1,v1,wide,w0,w1,o)=>{const l=Math.hypot(u1-u0,v1-v0),x=-(v1-v0)/l*wide/2,y=(u1-u0)/l*wide/2,p=[u0-x,v0-y],q=[u1-x,v1-y],r=[u1+x,v1+y],s=[u0+x,v0+y];F.slab((v1-v0)*(u1-u0)>0?[s,p,q,r]:[p,s,r,q],w0,w1,o);};

  // ==== 美敦大廈 Milton Mansion, 96: ribbons of dark windows between pale walls, a screen of pierced blocks over the door (2020-03, 2022-08). ====
  // Measured in the photograph of 2022-08-31: canopy 5.4 to 6.1 m, storeys of 3.5 m, the floors above 5 m back from Nathan Road.
  {
    const N=front(458.2,-44.9,452.4,-14.9),W=front(452.4,-14.9,442,-14.8),U=front(453.4,-20.1,442,-20.1),o={colour:"bcc5ce",kind:"plaster",dirt:.25},pier={colour:"a0adb9",kind:"plaster",dirt:.25},cream={colour:"cdc4b6",kind:"plaster",dirt:.5},line={colour:"e8eaea",kind:"paint",dirt:.15},v0=6.1,h=3.5,n=11,top=44.9,g=.1,e=25.35;
    const ribbon=(a,b,v,seg)=>{const y=v+1.4,z=y+1.65,w=g+.28;N.wall(a,b,v,v+h,[{u0:a+.25,u1:b-.3,v0:y,v1:z,deep:.18}],{...o,w});pane(N,a+.25,b-.3,y,z,"2a201c",w-.18);bars(N,a+.25,b-.3,y,z,(b-a-.55)/seg,[y+.03,z-.03],"46332b",{w:w-.15,wide:.07});N.plane(a+.25,b-.3,y+1.08,y+1.14,w-.14,{colour:"46332b",kind:"metal"});
      for(const q of [y-.11,z])N.box(a,b,q,q+.11,w,w+.06,{...line,skip:"b"});for(const u of [a+.02,b-.14])N.plane(u,u+.12,v,v+h,w+.02,line);for(const u of [a,b])N.plane(u-.01,u+.01,v,v+h,w,line);N.box(a,b,v,v+h,g,w-.01,{...o,skip:"bftu"});};
    N.plane(0,e,v0,top,g,pier);U.plane(0,U.L,v0,top,g,o);
    for(let k=0;k<n;k++){const v=v0+k*h;ribbon(.05,4.95,v,5);ribbon(15.6,e,v,11);if(k<4||rand()<.5)N.ac(4.3,v+.75,{type:"window",wide:.85,w:g+.3});
      N.plane(8.5,14.6,v,v+h,g+.02,{colour:"b9c1c7",kind:"plaster",dirt:.2});for(let i=0;i<5;i++){const u=8.62+i*1.2;if(k||i!==3)N.plane(u,u+1.02,v+.32,v+h-.02,g+.04,{colour:"aeb9c2",kind:"grille",dirt:.2,uv:[[0,0],[.3,0],[.3,.5],[0,.5]]});else N.box(u+.1,u+.95,v,v+2.3,g,g+.1,line);}
      const w=U.window(1.6,2.55,v+1.45,v+2.95,{panes:2,top:.35,frame:"4a3329",glass:"2b2b2c"});U.box(1.6,2.55,v+1.45,v+2.95,-.05,g+.02,{colour:"2b2b2c",kind:"glass",skip:"blrtu"});bars(U,w.u0,w.u1,w.v0,w.v1,.475,[w.v0+1],"4a3329",{w:g+.03});for(const [a,b,c,d] of [[1.45,1.6,1.3,3.1],[2.55,2.7,1.3,3.1],[1.45,2.7,2.95,3.1],[1.45,2.7,1.3,1.45]])U.box(a,b,v+c,v+d,g,g+.07,line);}
    for(const F of [N,U]){F.box(0,F===N?e+.1:F.L,top,top+.9,-.25,g+.32,{...o,skip:"b"});}
    street.area([[442,-14.9],[452.4,-14.9],[453.4,-20.1],[442,-20.1]],"9c9a94",{kind:"plaster",y:6.12});
    // The canopy runs round the corner in a curve.
    const rim={colour:"9da7ae",kind:"plaster",dirt:.5};for(const F of [N,W]){F.box(0,F.L,5.4,6.14,-.1,1.2,{...rim,skip:"b"});}{const [x,,z]=W.P(0,0,0);pipe([[x,5.39,z],[x,6.14,z]],1.2,{colour:"9da7ae",sides:32,kind:"plaster",dirt:.5,cap:true});}
    // Lower floors: bare walls, the corner shop closed and to let; its notices are left without words.
    const portal=[11.9,16.2],hole=(u0,u1)=>({u0,u1,v0:3,v1:5.05,deep:.14}),d=N.gate(13.1,15.1,{top:2.15,bars:0,behind:"3a2f28",colour:"5a4a3e"}),s=[N.shop(21.6,25.2,{top:2.5,type:"shutter",colour:"8f9496"}),N.shop(25.6,29.2,{top:2.5,type:"glass",frame:"7d8284",room:"8c8d88",goods:0,inside:1.2,lit:.35})],up=[hole(21.4,23.3),hole(24,29.05)],f=N.shop(.7,4.6,{top:2.9,type:"glass",frame:"1c1d1e",room:"e6dfd2",sells:"wear",goods:.5});
    N.wall(0,portal[0],0,5.4,[f],cream);N.wall(portal[1],N.L,0,5.4,[...s,...up],cream);N.plane(...portal,2.9,5.4,0,cream);for(const q of up){pane(N,q.u0,q.u1,3,5.05,"5e7376",-.14);bars(N,q.u0,q.u1,3,5.05,q.u1-q.u0>3?1.7:1,[],"5c5f5e",{w:-.12});}N.papers([[25.6,27.9,3.4,4.85,"d3e4de",6]],-.12);
    N.box(21.4,29.3,2.5,2.78,0,.32,{colour:"85898a",kind:"metal",dirt:.8});N.box(.4,4.9,2.95,3.6,0,.12,{colour:"1b1c1e",kind:"metal"});N.plane(17.4,19.4,0,2.3,.01,{colour:"8b8780",kind:"metal"});
    for(const u of [2.6,7.4,10.6,18.2,20.4])N.plane(u-.012,u+.012,.1,5.3,.006,{colour:"8c8478",kind:"paint"});
    {const q={colour:"8d7664",kind:"stone",w:.12};N.wall(...portal,0,2.9,[d],q);N.box(...portal,0,2.9,0,.12,{...q,w:undefined,skip:"bf"});N.sign(12.3,15.8,2.2,2.85,{w:.12,deep:.02,ground:null,lines:[["美敦大廈",.5,.3,.46,"#4e3a2c",{kai:true}],["MILTON MANSION",.5,.76,.3,"#4e3a2c",{serif:true}]]});}
    const c=[W.shop(.6,4.9,{top:2.5,type:"shutter",colour:"8f9496"}),W.shop(5.5,9.8,{top:2.5,type:"shutter",colour:"85898b"}),hole(.6,4.9),hole(5.5,9.8)];W.wall(0,W.L,0,5.4,c,cream);for(const u of [.6,5.5])pane(W,u,u+4.3,3,5.05,"5e7376",-.14);W.box(.4,10,2.5,2.78,0,.32,{colour:"85898a",kind:"metal",dirt:.8});N.foot();W.foot();
  }

  // ==== The Mira, 118: dark tiled frame, six white strips between pairs of windows, a white row under the roof (2011-10, 2012-10). ====
  {
    const W=front(550.2,-16.3,495.2,-16),N=front(552.2,-30.9,550.2,-16.3),K=front(558.5,-76.3,550.2,-16.3),tile={colour:"505458",kind:"stone",dirt:.12},top=50.1,rows=9,base=14,v1=43.6,h=(v1-base)/rows,w=.1;
    W.plane(0,W.L,base,top+.7,w-.02,{...tile});W.box(0,W.L,top+.4,top+.7,-.3,w,tile);
    // A bay is 7.45 m: a white strip and two windows with blue-grey glass between and below them.
    const at=[4.3,...range(6,i=>7.05+i*7.45)];
    at.forEach((u,i)=>{const pair=i?5.1:2.6,a=i?u+2.25:u;if(i){W.box(u,u+2.2,base,v1,w,w+.35,{colour:"e4e6e6",kind:"panel",dirt:.12});}
      W.plane(a,a+pair,base,v1,w+.02,{colour:"8797a6",kind:"glass",dirt:0,uv:[[0,1.5],[1,1.5],[1,1.8],[0,1.8]]});
      for(let k=0;k<rows;k++)for(const x of i?[a+.25,a+2.95]:[a+.5]){W.plane(x,x+1.9,base+k*h+1.05,base+k*h+2.75,w+.05,{kind:"glass",colour:"2a333c"});W.box(x-.05,x+1.95,base+k*h+2.75,base+k*h+2.85,w,w+.14,{colour:"3d4246",kind:"metal",skip:"bl",small:true});if(rand()<.45)W.plane(x+.05,x+.7+rand(),base+k*h+1.1,base+k*h+2.7,w+.055,{kind:"curtain",colour:"b7b6ae",small:true});}
      if(i){W.plane(u-.6,u+5.6,44.4,46.5,w+.02,{colour:"dfe1df",kind:"panel",dirt:.1});for(let x=u-.6;x<u+5.7;x+=1.55)W.plane(x-.05,x+.05,44.4,46.5,w+.03,{colour:"50565a",kind:"metal"});}});
    W.plane(51.3,53.2,44.4,46.5,w+.02,{colour:"34424f",kind:"glass"});
    // Its name on a dark board that leans on the roof, and again on the north side.
    const name=[["the mira",.5,.36,.62,"#e9ecee",{latin:true,weight:400}],["HONG KONG",.5,.86,.17,"#dfe3e5",{latin:true,weight:600}]];
    W.box(24,51.5,top+.2,top+6.4,-1.2,-1,{colour:"6c7073",kind:"metal",skip:""});W.sign(31,46,top+.9,top+5.9,{w:-1,deep:.12,ground:null,glow:.25,px:60,lines:name});for(let u=25;u<51;u+=4.3)strut(W,u,top,u+.01,top+5.8,.14,-3.6,-1.2,{colour:"5b5e61",kind:"metal"});
    N.plane(0,N.L,base,top+.7,w,tile);N.sign(2,12.6,top-5,top-.7,{w,deep:.12,ground:null,glow:.25,px:60,lines:name});N.plane(5.2,8.4,36,42.5,w+.03,{colour:"7d8d98",kind:"glass"});bars(N,5.2,8.4,36,42.5,1.05,[38,40],"9aa2a6",{w:w+.05});N.plane(8.6,14.4,base,30,w+.03,{colour:"3e5060",kind:"glass"});bars(N,8.6,14.4,base,30,1.45,range(7,i=>base+2.2*i),"59646b",{w:w+.05});
    // Podium on Nathan Road (2020-03, 2022-07): dark fins over a clothes shop with steps, and the entrance of the mall under a white board.
    const dark={colour:"3f4347",kind:"metal",dirt:.2},spots=[[.7,6.2],[6.9,12.4],[13.2,19.6],[21,28.4],[38.4,43.6],[44.4,49.4],[50.1,54.6]];
    W.plane(0,W.L,5.6,base,0,{colour:"54595e",kind:"slats",dirt:.2,uv:[[0,0],[W.L*.6,0],[W.L*.6,8],[0,8]]});W.box(0,W.L,5.2,5.6,0,.3,dark);W.box(0,W.L,13.5,14.1,-.2,.25,dark);
    const cells=spots.map(([a,b],i)=>W.shop(a,b,{top:i===3?3.7:3.4,type:i===1||i===5?"shutter":"glass",frame:"26282a",room:i===3?"d3ae7c":"ded6c8",sells:i>4?"jewels":"wear",goods:.55,inside:3}));
    const way=W.shop(30.2,36.6,{top:3.5,type:"glass",panes:4,frame:"c9c8c2",sells:"beauty",goods:.6,inside:4,room:"e3ddd0",floor:"8a8782"});W.wall(0,W.L,0,5.2,[...cells,way],{colour:"4d5155",kind:"stone",dirt:.2});
    for(const [i,[a,b]] of spots.entries())if(i!==3)W.box(a-.1,b+.1,3.5,4.6,0,.14,{colour:pick(["1f2123","2b2d30","d9d9d4"]),kind:"metal",dirt:.2});
    W.sign(20.9,28.5,3.75,4.75,{w:0,deep:.16,ground:"191a1c",glow:.35,lines:[["G2000",.5,.54,.62,"#f2f0ea",LATIN]]});W.sign(23.2,28.4,5.0,6.1,{w:.34,deep:.12,ground:null,glow:.4,lines:[["by G2000",.5,.5,.78,"#f4f1e8",LATIN]]});for(let i=0;i<3;i++)W.box(20.8,28.6,.02,.42-i*.14,0,.32+i*.32,{colour:"5d5f61",kind:"stone"});
    W.box(29.6,37.4,3.9,6.6,0,1.1,{colour:"e6e7e5",kind:"metal",dirt:.1});W.sign(30.2,36.9,4.35,6.2,{w:1.1,deep:.06,ground:null,glow:.1,px:80,lines:[["miraplace 2",.5,.52,.72,"#26272b",{latin:true,weight:400}]]});W.plane(30.2,33,2.7,3.5,-.15,{colour:"9c978c",kind:"slats"});
    // Kimberley Road (2011-01, 2020-07): a plain white band between two fields of wavy cream blades, a dark doorway under a rippled canopy.
    const blade={colour:"dcd6c8",kind:"slats",dirt:.15};K.plane(0,K.L,0,14,-.05,{colour:"8f8a80",kind:"metal"});K.box(0,K.L,6.3,7.9,0,.7,{colour:"eceae4",kind:"panel",dirt:.12});K.box(0,K.L,13.6,14.1,-.1,.3,{colour:"a9a69d",kind:"metal"});
    for(const [a,b,v0,v] of [[0,52,7.9,13.6],[0,30,3.9,6.3],[40,K.L,3.9,6.3]])for(let u=a+.2;u<b-.3;u+=.62){const m=6,y=i=>v0+(v-v0)*i/m,x=i=>.14+.13*Math.sin(i*1.5+u*.35);for(let i=0;i<m;i++)strut(K,u+.12*Math.sin(i*1.1),y(i),u+.12*Math.sin((i+1)*1.1),y(i+1),.2,0,.2+x(i),blade.colour?{colour:"dcd6c8",kind:"paint",dirt:.12}:blade);}
    K.sign(31.5,38.5,6.55,7.7,{w:.7,deep:.06,ground:null,lines:[["the mira",.5,.5,.86,"#a8874e",{latin:true,weight:400}]]});const door=K.shop(30.5,39.5,{top:5.4,type:"glass",panes:5,frame:"1b1a19",room:"3a332c",goods:0,inside:1.4,lit:.6}),s=[2,8.5,15,21.5,42,48.5].map((u,i)=>K.shop(u,u+5.6,{top:3.3,type:"glass",frame:"1d1e1f",room:i%2?"e5d9b8":"d9d4ca",sells:i%2?"gadgets":"wear",goods:.5}));K.wall(0,K.L,0,3.9,[...s],{colour:"55514b",kind:"stone",w:.02});K.plane(30,40,3.9,6.3,.02,{colour:"1f1c1a",kind:"metal"});
    K.wall(30,40,0,3.9,[{...door,v1:3.9}],{colour:"2a2622",kind:"metal",w:.03});K.sign(32,38,3.4,4.3,{w:.6,deep:.05,ground:null,glow:.5,lines:[["the mira",.5,.5,.86,"#eef1f2",{latin:true,weight:400}]]});W.foot();K.foot();
  }

  // ==== 栢麗購物大道 Park Lane Shopper's Boulevard: a white hood bent under like a barrel over two rows of glass (2020-12 to 2026-07). ====
  // The ground rises 2 m along it while the roof stays level (17.4 m above datum); here the street is flat and the heights are those of its middle.
  {
    const s0=404.6,s1=539.4,d=s=>18.2-(s-s0)*1.5/134.8,back=2.7,top=8.7,F=front(s0,d(s0),s1,d(s1)),G=front(s0,d(s0)+back,s1,d(s1)+back),L=F.L,shell={colour:"dcdedd",kind:"panel",dirt:.22},wall={colour:"d9dbda",kind:"metal",dirt:.25};
    // The hood in profile: how far from its outer face, how high.
    const bent=range(7,i=>{const a=i/6*Math.PI/2;return [-1.75+1.75*Math.cos(a),7.35-1.75*Math.sin(a)];}),edge=[[0,top],...bent,[-back-.02,5.55]],n=31,bay=L/n;
    F.box(0,L,top-.02,top+.02,-.5,0,{...shell,skip:"bflr"});F.plane(0,L,7.35,top,0,shell);for(let i=0;i<bent.length-1;i++){const [w0,v0]=bent[i],[w1,v1]=bent[i+1];F.slope(0,L,v1,w1,v0,w0,{...shell,light:1-.05*i});}flat(F,0,L,5.6,-back,-1.75,{colour:"cfd1cf",kind:"panel",light:.8});
    for(let i=1;i<n;i++){const u=i*bay;for(let k=0;k<edge.length-2;k++){const [w0,v0]=edge[k],[w1,v1]=edge[k+1];F.pipe([[u,v0,w0+.004],[u,v1,w1+.004]],.018,{colour:"4a4d4f",sides:3});}if(i%3===1)F.box(u-1.3,u-1.02,6.95,7.23,-.1,.05,{colour:"6b6f70",kind:"metal",small:true});}
    for(const v of [7.35,8.05])F.plane(0,L,v-.015,v+.015,.006,{colour:"4a4d4f",kind:"metal"});
    F.box(0,L,top,top+.75,-.9,-.84,{colour:"9aa09f",kind:"grille",skip:"b"});
    // Shops: slanting white piers with a lamp each, dark boards, a white band, the upper glass in bays twice as wide.
    const boards=["24423a","2a4a40","1d1e20","3a2320","26282a","e4e3dd","213c4c"],kinds=["shutter","shutter","wear","beauty","jewels","gadgets","wear"];
    const cells=range(n,i=>{const a=i*bay+.45,b=(i+1)*bay-.45,k=i>=n-2?"gadgets":i===n-6?"shutter":kinds[Math.floor(rand()*7)],shut=k==="shutter";const g=G.shop(a,b,{top:3.05,type:shut?"shutter":"glass",colour:"a9aaa6",frame:"4a4d4c",room:"e6e1d4",sells:shut?"wear":k,goods:.65,inside:3});
      const board=i>=n-2?"5b241c":i===n-6?"e9e6e0":pick(boards);G.box(a,b,3.05,3.65,0,.12,{colour:"24423a",kind:"metal"});
      if(i>=n-2)G.sign(a+.06,b-.06,3.1,3.6,{w:.1,deep:.05,ground:board,glow:.3,lines:[["豐澤",.3,.54,.6,"#f4efe4"],["FORTRESS",.68,.54,.5,"#f4efe4",LATIN]]});else if(i===n-6)G.sign(a+.06,b-.06,3.1,3.6,{w:.1,deep:.05,ground:board,lines:[["裕華禮品",.36,.54,.5,"#3b3a3a"],["Gifts",.74,.54,.5,"#7a4a80",LATIN]]});else G.box(a+.05,b-.05,3.1,3.6,.1,.15,{colour:board,kind:"metal",dirt:.2});
      G.box(i*bay-.12,i*bay+.12,3,3.32,0,.2,{colour:"1c1d1e",kind:"metal",small:true});return g;});
    const upper=range(Math.floor(n/2),i=>({u0:i*2*bay+.4,u1:(i+1)*2*bay-.4,v0:4.25,v1:5.6,deep:.1}));G.wall(0,L,0,5.62,[...cells,...upper],wall);
    for(let i=0;i<=n;i++){const u=i*bay;G.slab([[u-.62,.02],[u+.62,.02],[u+.42,3.7],[u-.42,3.7]],0,.05,wall);G.plane(u-.01,u+.01,0,4.2,.056,{colour:"55585a",kind:"metal",small:true});G.box(Math.max(0,u-.6),Math.min(L,u+.6),0,.3,0,.09,{colour:"6d6f6e",kind:"stone"});}
    G.plane(0,L,4.05,4.07,.01,{colour:"55585a",kind:"metal"});
    upper.forEach((q,i)=>{const lit=i>=12;G.plane(q.u0,q.u1,q.v0,q.v1,-1.2,{colour:pick(["ccc6b8","8f9392","55595c","b7ab98"]),kind:lit?"gadgets":"room",dirt:.6,light:lit?1:.7});G.plane(q.u0,q.u1,q.v0,q.v1,-.09,{kind:"glass",colour:"28343a",dirt:lit?-1:-2});bars(G,q.u0,q.u1,q.v0,q.v1,(q.u1-q.u0)/3,[q.v0+.03],"6b7072",{w:-.06,wide:.05});});
    {const q=upper.at(-2);G.sign(q.u0+.4,q.u1-.4,4.35,5.45,{w:-.05,deep:.05,ground:null,glow:.6,lines:[["豐澤",.2,.52,.8,"#f39a2b"],["FORTRESS",.65,.54,.72,"#f39a2b",LATIN]]});}
    // The two ends: a flat white wall cut to the profile of the hood, with the name on it; louvres beside it.
    for(const [E,flip] of [[front(404.5,34.2,404.6,18.2),1],[front(539.4,16.7,539.5,33.4),0]]){const l=E.L,x=w=>flip?l+w:-w;E.plane(flip?0:back,flip?l-back:l,0,top,0,wall);
      E.slab(flip?[[l-back,5.55],[l-1.75,5.6],[l-1.75,top],[l-back,top]]:[[1.75,5.6],[back,5.55],[back,top],[1.75,top]],-.1,0,wall);for(let i=0;i<bent.length-1;i++){const a=x(bent[i][0]),b=x(bent[i+1][0]);E.slab(flip?[[b,bent[i+1][1]],[a,bent[i][1]],[a,top],[b,top]]:[[a,bent[i][1]],[b,bent[i+1][1]],[b,top],[a,top]],-.1,0,wall);}
      bars(E,0,l,0,5.5,3.1,[2.1,4.1],"55585a",{w:.006,wide:.025});bars(E,0,flip?l:l,5.6,top,3.1,[7.1],"55585a",{w:.006,wide:.025});for(const u of flip?[3,6.5]:[8,11.5])E.plane(u,u+2.4,6.1,6.8,.02,{colour:"8d8f8d",kind:"shutter"});
      E.sign(flip?l-5.6:1.2,flip?l-1.6:5.2,6.05,8.35,{w:.02,deep:.03,ground:null,px:110,draw:(c,w,h)=>{letter(c,w,h,["Park Lane",.5,.2,.34,"#5b5f60",{serif:true,weight:400}]);letter(c,w,h,["Shopper's Boulevard",.5,.4,.09,"#5b5f60",{serif:true,weight:400}]);if(flip)letter(c,w,h,["COURTESY DRIVE",.5,.53,.11,"#5b5f60",LATIN]);letter(c,w,h,["栢麗購物大道",.5,.70,.2,"#5b5f60",{weight:500}]);if(flip)letter(c,w,h,["禮貌徑",.5,.9,.17,"#5b5f60",{weight:500}]);}});}
    G.foot(1.6);
    // The stair up to the park at the north end: brick-brown steps between white walls, two steel handrails (2022-11).
    const Q=front(543.4,17.6,556.4,17.4);for(let i=0;i<26;i++)Q.box(0,Q.L,i?i*.165:0,(i+1)*.165,-.34*(i+1),-.34*i,{colour:i%2?"8b7466":"7d695d",kind:"stone",skip:"blr"});for(const u of [-.35,Q.L])Q.box(u,u+.35,0,5.2,-8.9,.2,wall);for(const u of [.4,4.6,8.6,Q.L-.4])Q.pipe([[u,.95,0],[u,5.15,-8.6],[u,5.15,-9.4]],.035,{colour:"b5b9ba"});for(const u of [.4,4.6,8.6,Q.L-.4])for(const k of [0,.5,1])Q.pipe([[u,4.2*k,-8.6*k],[u,.95+4.2*k,-8.6*k]],.03,{colour:"b5b9ba"});Q.box(0,Q.L,4.25,4.29,-16,-8.8,{colour:"8f8a84",kind:"stone",skip:"ublr"});
  }

  // ==== The street from Cameron Road's crossing to Kimberley Road. ====
  {
    // The paved strip between kerb and shops, which the map has as part of the park: grey stone flags (2026-07), a band of ridged ones along the shops.
    for(let s=403.6;s<562;s+=20){const e=Math.min(562,s+20);for(const [a,b] of [[s<415?6.75:6.1,13.5],[13.5,21]])if(b>14||s<443||s>483)street.area([[s,a],[e,a],[e,b],[s,b]],"85837f",{kind:"stone",y:.012,dirt:.6});street.area([[s,18.1],[e,18.1],[e,18.5],[s,18.5]],"6b6864",{kind:"pebble",y:.018});}
    street.area([[540,20.9],[562,20.9],[562,36],[540,36]],"85837f",{kind:"stone",y:.012,dirt:.6});
    // Between the planters by the crossing the ground is concrete with its pebbles laid bare, cracked, a ridged band along the kerb (2022-08).
    for(const [a,b] of [[443.6,465],[465,473],[473,503.6]]){street.area([[a,6.1],[b,6.1],[b,13.5],[a,13.5]],b-a<9?"64635f":"605f5b",{kind:"pebble",y:.017,dirt:.5});}
    for(let d=6.2;d<6.75;d+=.1)street.line(467.4,d,471.4,d,"8f8263",.045);
    for(const [a,q] of [[468.4,.34],[468.95,.27]])for(let i=0;i<11;i++){const x=k=>a+q*Math.sin(k*1.9+a)*.5+.09*Math.sin(k*4.7);street.line(x(i),6.9+i*.55,x(i+1),6.9+(i+1)*.55,"2b2723",.014);}
    // Rough granite planters round the banyans, green posts where the pavement is open, a hedge behind (2022-08, 2022-11, 2026-07).
    const TONES=[["5f534d","6b5d56","564b47","75665d"],["74675f","807168","675b55","8a7b70"]];
    for(const {a,b,back,ring=[[a,7.3],[b,7.3],[b,back],[a,back]]} of BEDS){
      for(const F of ring.map((p,i)=>front(...p,...ring[(i+1)%ring.length]))){old.rubble(F,0,F.L,.86,TONES,"7f7a74");F.box(-.3,F.L+.3,0,.17,0,.42,{colour:"4d453f",kind:"stone",dirt:.8,skip:"b"});F.slope(0,F.L,.86,-.38,.86,.02,{colour:"8a7c72",kind:"stone",dirt:.7});F.plane(0,F.L,.7,.86,-.38,{colour:"6f635c",kind:"stone"});}
      street.area(ring,"4a4334",{kind:"pebble",y:.74});}
    {const F=front(400,7.3,590,7.3),at=([s,y,d])=>[s-400,y,7.3-d];BANYANS.forEach((_,tree)=>old.draw(F,at,tree,old.pick(["4c433b","453d36","544a40"]),2));}
    for(const s of [467.85,469.25])street.bollard("odd",s,3.3,1,"1f5240");
    for(const s of [441.4,442.9,444.4,493,495,497,499,501,503,505,507,509,530.5,532.5,534.5])street.bollard("odd",s,.6,1,"1f5240");
    {const [s,d]=[526,12.8],P=front(s-.5,d,s+.5,d),g={colour:"1f5240",sides:8};P.pipe([[.5,0,0],[.5,5.6,0]],.07,g);P.pipe([[.5,5.6,0],[.5,6,.25],[.5,6,.9]],.05,g);P.box(.34,.66,5.86,6,.6,1.2,{colour:"2b5a49",kind:"metal",skip:""});}
    // The middle of the road north of Granville Road: a low dark kerb with a galvanised rail on it (2022-08).
    for(const [a,b] of [[477.5,546]]){const F=front(b,-1.35,a,-1.35);F.box(0,F.L,0,.3,-.6,0,{colour:"5d5f5e",kind:"stone",dirt:.6});F.plane(0,F.L,0,.3,-.6,{colour:"5d5f5e",kind:"stone"});for(const v of [.55,.8,1.15])F.pipe([[.1,v,-.3],[F.L-.1,v,-.3]],v>1?.03:.02,{colour:"a4a8a7",sides:4});for(let u=.1;u<F.L;u+=1.98)F.pipe([[u,.28,-.3],[u,1.15,-.3]],.028,{colour:"a4a8a7",sides:4});const back=front(a,-1.95,b,-1.95);back.plane(0,back.L,0,.3,0,{colour:"5d5f5e",kind:"stone"});}
    // Paint: lanes, the yellow bars of the crossing at Granville Road, the hatched mouth of that road (2020-03, 2022-08).
    const white="d9d7cf",amber="c9a035";
    for(const d of [2.6,-5.2])for(const [a,b] of [[406,446],[478,560]])for(let s=a;s<b;s+=6)street.line(s,d,Math.min(b,s+2),d,white,.1);
    for(let d=-8;d<6;d+=1.3)if(Math.abs(d+1.6)>.7)street.line(469.4,d,474.8,d,amber,.42);for(const [s,a,b] of [[448,-.6,6.1],[476.7,-8.3,-2.4]])street.line(s,a,s,b,white,.3);
    for(let i=0;i<9;i++)street.line(455.2+i*.75,-12.5-i*1.6,460.8+i*.35,-10.6-i*1.6,white,.14);street.line(454.6,-11.2,461.8,-27,white,.14);street.line(460.9,-9.6,464.6,-26.4,amber,.12);
    
  }
}};})();
