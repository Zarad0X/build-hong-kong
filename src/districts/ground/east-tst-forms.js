// 尖沙咀東部各座樓自己的外形：凸框、肋、捲頂、斜紋、大方洞、天台框架。牆面本身由 east-tst-blocks.js 畫，這裏只加凸出來的。
// 尺寸和數目數自有日期的照片（每段註明），出處見 studio/districts/east-tst.md；高度由地政總署記錄。推斷：各凸框的深淺（由照片透視估計）。
(window.HK_EAST_SIDES??={}).forms={make(kit){
  const E=window.HK_EAST_KIT(kit),{at,face,walls,ring,grille,along,put,rand}=E,WHITE={colour:"d6d2c8",kind:"stone",dirt:.35};
  const every=(L,pitch,pad=.3)=>{const n=Math.max(1,Math.round((L-2*pad)/pitch));return Array.from({length:n+1},(_,i)=>pad+(L-2*pad)*i/n);},rows=(F,foot,n=F.floors)=>Array.from({length:n+1},(_,i)=>foot+(F.top-foot)*i/n);

  const FRAME={colour:"b5aea2",kind:"stone",dirt:.4};
  // The Royal Garden (2020-04, 2023-03-04): a white grid, every cell a dark window in a frame that stands out .4 m; 18 cells to Mody Road, 11 floors;
  // the south-western end goes on three floors with cells twice as wide, and both roofs end in an open white frame.
  for(const F of walls(ring(236051916,12.5))){F.top=49.5;F.floors=11;grille(F,{cols:every(F.L,3.35),rows:rows(F,12.5),v0:12.5,v1:49.5,wide:.42,high:.62,deep:.42,...FRAME});
    for(const u of every(F.L,3.35))F.box(u-.16,u+.16,49.5,51.9,-.5,-.1,{...WHITE,skip:""});F.box(0,F.L,51.9,52.3,-.55,0,{...WHITE,skip:""});}
  for(const F of walls(ring(236051916,49.5))){grille(F,{cols:every(F.L,6.7),rows:[49.9,55.4,60.9,66],v0:49.5,v1:66,wide:.6,high:.7,deep:.42,...FRAME});
    for(const u of every(F.L,6.7))F.box(u-.3,u+.3,66,69,-.7,-.05,{...WHITE,skip:""});F.box(0,F.L,68.4,69.1,-.8,.05,{...WHITE,skip:""});}

  // Its foot: tall dark openings between stone piers, a dark board in every second one (2023-03-04); the words are left out.
  for(const F of walls(ring(236051916,0)))for(let k=0,n=Math.round(F.L/7);k<n;k++){const u=(k+.5)*F.L/n,w=F.L/n-1.7;F.box(u-w/2,u+w/2,.15,6.6,0,.05,{colour:"1f2124",kind:"glass",skip:"b"});for(const v of [3.4,6.6])F.box(u-w/2-.15,u+w/2+.15,v,v+.22,0,.35,{...FRAME,skip:"b"});if(k%2)F.box(u-1.6,u+1.6,3.9,6.1,.05,.2,{colour:"15161a",kind:"metal",skip:"b"});}

  // Regal Kowloon (2022-05-04, 2026-10-28): between foot and top every strip of dark glass stands in one ivory frame: two uprights that bend out once, as thick and as wide as they are, into a hood with round corners;
  // a second, lower hood of the same make closes it at the top. 14 strips on the garden side of 65 m. The ends of the narrow sides are plain wall, 9 m wide. Inferred: how far the hoods stand out.
  const IVORY={colour:"ddd2bb",kind:"plaster",dirt:.3},hood=(F,u0,u1,v0,v1,{t=.52,out=1.9,w=1,r=.85,n=3}={})=>{const c=r-t,turn=(v,k)=>{const q=Math.max(0,Math.min(1,(v-(v1-2.6))/1.9));return w+(out-w)*q*q*(3-2*q);};
    const side=s=>{const m=s<0?u0:u1,o=[[m,v0,m-s*t,v0],[m,v1-2.6,m-s*t,v1-2.6],[m,v1-1.7,m-s*t,v1-1.7]];for(let i=0;i<=n;i++){const a=Math.PI/2*i/n;o.push([m-s*(r-r*Math.cos(a)),v1-r+r*Math.sin(a),m-s*(r-c*Math.cos(a)),v1-r+c*Math.sin(a)]);}return o;};
    const all=[...side(-1),...side(1).reverse()];for(let i=0;i+1<all.length;i++){const [a,b,c0,d]=all[i],[e,f,g,h]=all[i+1],x=turn(b),y=turn(f);if(Math.hypot(e-a,f-b)<.01)continue;const k=[b-f,e-a].map(v=>v/Math.hypot(e-a,f-b));
      put(F,[[a,b,x],[e,f,y],[g,h,y],[c0,d,x]],IVORY,[0,0,1]);if(b>v1-2.7&&f>v1-2.7)put(F,[[a,b,0],[e,f,0],[e,f,y],[a,b,x]],IVORY,[k[0],k[1],0]);put(F,[[c0,d,0],[g,h,0],[g,h,y],[c0,d,x]],IVORY,[-k[0],-k[1],0]);}};
  for(const F of walls(ring(236051917,10.5),14)){const long=F.L>50,pad=long?.7:9.2;if(F.L<30)continue;const T=F.top+.3,n=Math.round((F.L-pad-.7)/4.5),p=(F.L-pad-.7)/n;
    F.box(0,pad,10.5,T,0,.5,{...IVORY,skip:"b"});F.box(F.L-.7,F.L,10.5,T,0,.5,{...IVORY,skip:"b"});
    for(let i=0;i<n;i++){const u=pad+i*p;hood(F,u+.07,u+p-.07,10.5,T-3.5);hood(F,u+.07,u+p-.07,T-3.2,T,{w:1.1});}
    if(!long){F.box(0,F.L,8.7,10.6,.1,1.1,{...IVORY,skip:""});F.box(0,F.L,4.9,6.2,.05,.7,{...IVORY,skip:""});continue;}
    // Towards the garden (2026-10-28): three bands of ivory boards, one board to each strip, long dark windows between them, brown stone below; the board of the restaurant on the middle one, near the right corner.
    for(let i=0;i<n;i++){const a=pad+i*p+.06,b=a+p-.12;for(const [v0,v1,w] of [[8.9,10.7,1.25],[4.2,6.1,1.05],[2.3,3.2,1.05]])F.box(a,b,v0,v1,0,w,{...IVORY,skip:"b"});for(const k of [a,b-.42])F.box(k,k+.42,6.1,8.9,0,.75,{...IVORY,skip:"bt"});}
    F.box(0,F.L,1.5,2.3,0,.5,{colour:"5d4c46",kind:"stone",dirt:.4,skip:"b"});for(let i=0;i<=n;i++){const u=Math.min(F.L-.5,Math.max(.5,pad+i*p));F.box(u-.5,u+.5,0,1.5,0,.45,{colour:"5d4c46",kind:"stone",dirt:.4,skip:"b"});F.box(u-.4,u+.4,3.2,4.2,0,.4,{colour:"6d5a52",kind:"stone",dirt:.4,skip:"b"});}
    F.sign(F.L-12,F.L-1.8,4.22,6.08,{w:1.1,deep:.14,ground:"b9803a",lines:[["富豪軒",.465,.52,.46,"#2b1a10",{kai:true}],["REGAL",.675,.36,.2,"#2b1a10",{latin:true,weight:600}],["COURT",.675,.64,.2,"#2b1a10",{latin:true,weight:600}]],draw:(c,w,h)=>{c.strokeStyle="rgba(240,205,140,.75)";c.lineWidth=h*.03;const e=h*.25;for(let x=0;x<w;x+=e)for(let y=0;y<h;y+=e){if(x>w*.3&&x<w*.74)continue;const k=(x/e+y/e)&1;c.beginPath();c.moveTo(x,y+(k?0:e));c.lineTo(x+e,y+(k?e:0));c.stroke();c.strokeRect(x+e*.3,y+e*.3,e*.4,e*.4);}c.strokeStyle="#2b1a10";c.strokeRect(w*.33,h*.14,w*.27,h*.74);}});}

  // Peninsula Centre (2026-10-28): level bands of white concrete, long windows between them, a heavier upright after every fourth; a leaning trough at the foot of the tower. Its foot towards the garden: east-tst-shops.js.
  {const PALE={colour:"dedbd3",kind:"plaster",dirt:.3};for(const F of walls(ring(236028376,13.5),14)){const g=Math.max(1,Math.round(F.L/12)),w=F.L/g,y=i=>13.5+(F.top-13.5)*i/10;
    for(let k=0;k<=g;k++)F.box(Math.max(0,k*w-.5),Math.min(F.L,k*w+.5),13.5,F.top,0,.72,{...PALE,skip:"b"});
    for(let k=0;k<g;k++)for(const t of [1,2,3])F.box(k*w+.5+(w-1)*t/4-.17,k*w+.5+(w-1)*t/4+.17,13.5,F.top,0,.34,{...PALE,skip:"b"});
    for(let i=0;i<=10;i++){const b=i===10?1.5:.6;along(F,0,F.L,[[0,y(i)-b],[.75,y(i)-b+.12],[.95,y(i)+.42],[0,y(i)+.42]],PALE);}
    along(F,-.4,F.L+.4,[[0,12.2],[1.1,12.4],[1.9,14.3],[1.7,14.4],[0,13.4]],PALE);}}

  // Fire Services Headquarters (2018-10 to 2026-10; every height and length on the official model, Open3Dhk): bands of 2.05 m and windows of 1.3 m every 3.37 m from 11.8 m up. Dark green panels lie flush in the bands:
  // on the east a slanting stroke, from the curved corner at its foot to the right at its top; on the yard side the right fifth of every floor and the whole of the lowest and the highest band.
  {const GREEN={colour:"1d473d",kind:"metal",dirt:.15},Y=i=>11.8+3.37*i,green=(F,a,b,v0,v1)=>{a=Math.max(0,a);b=Math.min(F.L,b);if(b-a<.1)return;F.box(a,b,v0,v1,0,.03,{...GREEN,skip:"b"});for(let u=Math.ceil((a+.01)/2.1)*2.1;u<b;u+=2.1)F.box(u-.02,u+.02,v0,v1,.03,.035,{colour:"12302a",kind:"paint",skip:"btlr"});};
    const turn=[[39.2,-150.9],[41.5,-153.3],[43.4,-155.9],[44.9,-158.8],[46,-161.8],[46.8,-165],[47.1,-168.2],[47,-171.4],[36.7,-224.4]],sides=turn.slice(1).map((q,i)=>at(turn[i],q)),C=22.7;
    const stroke=(a,b,v0,v1)=>{let s=0;for(const F of sides){green(F,a-s,b-s,v0,v1);s+=F.L;}};
    for(let i=0;i<=10;i++)stroke(.6+2.2*i,C+7.25+2.18*i,Y(i),Y(i)+2.03);stroke(0,C+5.5,7,9.4);stroke(0,C+3.2,3.3,5.2);
    {const F=face(184428264,0,[-1,.2],12);for(let i=0;i<=10;i++)green(F,i%10?30:1,38.6,Y(i),Y(i)+2.03);F.box(1,28.6,8.8,10.2,0,.5,{colour:"8f959c",kind:"panel",dirt:.3,skip:"b"});for(let k=0;k<5;k++)F.box(3.2+5.1*k,7.6+5.1*k,.1,7,0,.06,{colour:k?"30353b":"85898c",kind:"shutter",skip:"b"});}
    // The louvred storey under the top band.
    for(const F of [...sides,...walls(ring(184428264,11.8),12).filter(F=>F.out[0]<-.9)])for(let k=0;k<4;k++)F.box(.02,F.L-.02,Y(9)+2.12+.3*k,Y(9)+2.24+.3*k,0,.05,{colour:"746a63",kind:"metal",skip:"blr"});
    // South-west (2026-10-28): blank panels with one strip of long windows and a line of small windows to the left of it; the name in three lines.
    {const F=face(184428264,0,[-.5,.87],20);for(let i=-3;i<10;i++){const y=Y(i);F.box(F.L*.29,F.L*.62,y+1.98,y+3.3,0,.04,{colour:"2c3234",kind:"glass",skip:"b"});for(let k=0;k<=8;k++){const u=F.L*(.29+.33*k/8);F.box(u-.03,u+.03,y+1.98,y+3.3,.04,.07,{colour:"6c7372",kind:"metal",skip:"b"});}F.box(F.L*.16,F.L*.22,y+2.3,y+2.9,0,.04,{colour:"2c3033",kind:"glass",skip:"b"});}}
    // The yard is shut off from Science Museum Road by a wall of pale panels with one gate (2026-10-28).
    {const F=E.at([-6,-196],[15.3,-171]);for(const [a,b] of [[0,F.L-19.5],[F.L-11.5,F.L]]){F.box(a,b,0,3.3,-.3,0,{colour:"b9babb",kind:"panel",dirt:.4,skip:""});for(let u=a+2.4;u<b;u+=2.4)F.box(u-.02,u+.02,0,3.3,0,.01,{colour:"85878a",kind:"paint",skip:"b"});}}
    // East foot: pale bands that run into the fire station, dark entrance, four red doors, two pale balconies over them, the small door at the right.
    const F=face(184428264,0,[1,-.2],12),P={colour:"c9cac9",kind:"panel",dirt:.25,skip:"b"},DK={colour:"2c3133",kind:"glass",skip:"b"};F.box(20.6,F.L-.1,0,11.75,0,.1,P);F.box(14.2,20.6,0,2.9,0,.06,DK);F.box(13.9,20.7,2.9,3.3,0,1.1,P);
    F.box(26.9,46.3,8.7,10,.1,.13,DK);F.box(26.9,50.5,6.3,8.5,.1,.75,P);F.box(26.9,50.5,10,11.4,.1,.5,P);F.box(23.6,24.7,.2,11.4,.1,.13,DK);for(let i=0;i<4;i++){const u=27.2+4.65*i;F.box(u,u+3.9,.1,5.8,.1,.16,{colour:"9c2a2a",kind:"shutter",skip:"b"});}
    F.box(46.3,50.3,.1,2.7,.1,.16,DK);F.box(46,50.6,2.8,3.6,.1,.7,{...P,colour:"dcdddb"});for(const v of [5.2,8.4])F.box(51.5,52.6,v,v+.7,.1,.13,DK);}

  // Hotel ICON and the School of Hotel and Tourism Management (2023-08-03, 2026-05-05, 2026-07, 2026-10-28; plan, heights and every pale strip measured on the official model, Open3Dhk).
  // The tower stands on the northern half only; between it and the block below lies an open garden floor behind glass; the north corner of the block is a square hole four storeys high.
  // The strips of the south-west side repeat those of the north-east: not measured.
  {const PALE={colour:"b9c6cb",kind:"metal",dirt:.12,skip:"btu"},DARK={colour:"2b2f34",kind:"metal",dirt:.2},GREY={colour:"84898e",kind:"panel",dirt:.25},
      HIGH=[[18.5,20.4],[22.1,.2],[22.8,.9],[24.1,.2],[26.1,1.5],[28.1,.2],[30.1,2.1],[33.9,.3],[34.6,.8],[35.8,.3],[37.8,1.6],[39.8,.2],[41.7,2.1],[45.5,.3]],HEAD=[[22.2,.2],[22.8,.8],[24.1,.2],[25.7,1.5],[28.1,.2],[30,2.2],[33.9,.3],[34.6,.8],[35.8,.3],[37.4,1.5],[39.8,.2],[41.7,.2],[42.3,.3],[43,2.2],[45.6,.2]],
      BAND=[[1,.3],[1.8,.3],[3.5,.3],[4.3,.2],[5.2,.2],[6.5,.3],[7.7,.2],[8.5,.3],[9.4,.3],[10.2,.2],[11.3,.2],[12,.2],[13.6,.2],[14.4,.2],[15.6,.2],[16.9,.2],[17.9,.3],[19.4,.2],[21,.3],[21.7,.3],[22.8,.3],[24.5,.3],[25.3,.2],[26.4,.3],[27.6,.2],[28.5,.2],[29.6,.2],[30,1.3],[31.5,.2],[33,.3],[33.5,1.4],[35.4,.3],[36.5,.3],[37.3,.3],[39.2,.4],[40.3,.2],[41.2,.3],[41.6,.3],[43.2,1.3],[45.1,.3]],
      LOW=[[0,1.3],[1.8,.2],[2.2,.3],[4.2,2.1],[6.5,.2],[8.1,1.1],[10.2,.2],[11.8,.5],[13.7,.2],[14.1,1.2],[16,.2],[16.9,.3],[17.9,1.3],[19.3,.7],[21.7,.3],[22.9,1],[25.3,.2],[25.7,1.3]],FOOT=[[.5,.7],[1.4,.3],[2.4,.2],[3.5,.3],[5.1,.7],[6.3,.2],[7.1,.3],[8.2,.3],[9,.3],[9.7,.8],[10.6,.3],[11.8,.2],[12.1,.8],[13.7,.2],[14.2,.3],[15.5,.3],[16,.2],[16.6,.7],[17.8,.3],[19.3,.4],[19.8,.3],[20.2,.8],[21.5,.3],[22.3,.2],[23,.3],[23.8,.8],[24.9,.3],[25.8,.3],[26.9,.3]];
    const strip=(F,list,v0,v1,from=0,o=PALE)=>{for(const [u,w] of list){const a=u-from,b=Math.min(F.L-.02,a+(w>=18?w-u:w));if(a<-.05||b-a<.1)continue;F.box(Math.max(.02,a),b,v0,v1,0,b-a>.6?.07:.12,o);}},again=(list,from,step,n)=>Array.from({length:n},(_,k)=>list.map(([u,w])=>[u-from+k*step,w>=18?w-u:w])).flat();
    const N1=at([31.4,-234.8],[13.2,-255.4]),N2=at([31.4,-234.7],[-2,-272.6]),N3=at([13.2,-255.4],[-2,-272.6]),N0=at([31.4,-234.8],[1.1,-269.1]),W3=at([-24.8,-252.3],[1.4,-223]),W1=at([-9.5,-235.2],[9.1,-214.7]),W0=at([-27.6,-219],[-9.1,-198.4]),W2=at([-25.8,-245.6],[-13.4,-231.8]),S1=at([9.1,-214.7],[31.4,-234.8]),K=27.3;
    strip(N3,HIGH,66,107.3,K);strip(N3,HEAD,107.4,114.2,K);strip(N3,BAND.filter(([,w])=>w>.9),52.2,65.9,K);strip(N3,HIGH,52.2,65.9,K+.9);strip(N2,BAND,44.4,51.8);strip(N2,BAND.filter(([u])=>u>27),39.7,44.4);strip(N1,LOW,20.8,44.3);strip(N0,FOOT,5.4,20.4);
    const near8=at([19.3,-248.8],[13.2,-255.4]);strip(near8,HIGH,61.4,107.3,18.2);strip(near8,HEAD,107.4,114.2,18.2);
    const SIDE=again(HIGH,18.5,28.1,2);strip(W3,SIDE,61.4,107.3);strip(W3,again(HEAD,18.5,28.1,2),107.4,114.2);strip(W1,BAND,44.4,51.8);strip(W1,LOW,20.8,44.3);const back=at([-24.8,-252.3],[-.8,-225.6]);strip(back,BAND,44.4,51.8);
    for(const [F,a] of [[W0,0],[W2,0]])strip(F,FOOT,5.4,20.4,a,{...PALE,colour:"c6c9ca"});for(const F of [W0,W2])for(const v of F===W0?[5.1,20.4]:[20.4])F.box(-.05,F.L+.05,v,v+.3,0,.16,{...GREY,skip:"b"});
    // Floors show as thin lines over strips and glass.
    for(const [F,v0,v1] of [[N3,61.5,112],[near8,61.5,112],[W3,61.5,112],[N1,20.8,44],[W1,20.8,44]])for(let v=v0;v<v1;v+=3.27)F.box(0,F.L,v-.03,v+.03,0,.135,{colour:"6f7c82",kind:"metal",skip:"blr"});
    // Above the black bay a case of pale panels; the sides of the bay meet it at 106.5 m.
    for(const [p,q] of [[[22.5,-237.4],[25.4,-246]],[[25.4,-246],[19.3,-248.8]]]){const F=at(p,q);F.box(-.1,F.L+.1,106.5,114.4,-.1,.12,{colour:"a9b6c2",kind:"panel",dirt:.15,skip:"b"});}
    // Garden floor: dark soffit and floor edge, posts in front of the set-back glass, planting along the edge.
    const line=[[1.4,-223],[8.9,-229.7],[6.6,-232.3],[15.2,-239.9],[22.5,-237.4],[25.4,-246]];line.slice(1).forEach((q,i)=>{const F=at(line[i],q);F.box(-.1,F.L+.1,61,62,-.3,.25,{...DARK,skip:"b"});});
    for(const F of [S1,at([-.8,-225.6],[9.1,-214.7])]){F.box(-.1,F.L+.1,51.6,52.5,-.3,.2,{...DARK,skip:"b"});F.box(0,F.L,52.5,53.6,-.1,-.04,{colour:"7fa39c",kind:"glass",skip:""});for(let u=.6;u<F.L;u+=1.1)F.leaves(u,Math.min(F.L,u+1.1),52.6,-.7,{high:.9,wide:.7,n:9,size:2.6});}
    for(const [x,z] of [[22.3,-238.3],[24.6,-245.4],[8.6,-230],[2,-223.9]])E.drum([x,z],.35,52,61.2,{colour:"8b9397",kind:"metal"});
    // The square hole at the north corner: soffit and lintel, the stair of glass at the outer edge, light under the soffit.
    {const F=at([13.2,-255.4],[1.1,-269.1]);F.box(-.2,F.L+.2,34.3,39.5,-9,-.15,{...DARK,colour:"3b3c3e",skip:""});F.box(-.3,.6,20.6,39.7,-9.5,.1,{colour:"8a7864",kind:"panel",dirt:.3,skip:"b"});F.box(F.L-4,F.L,20.6,34.4,-3.4,-.1,{colour:"2c3833",kind:"glass",skip:""});F.box(F.L-.9,F.L+.26,20.7,39.45,-6.9,.09,{colour:"3f4043",kind:"panel",skip:""});for(let v=23;v<34;v+=3)F.box(F.L-4.1,F.L,v,v+.2,-3.5,0,{...DARK,skip:"b"});for(let u=1.5;u<12;u+=2.6)F.box(u,u+.9,34.2,34.28,-5,-1,{colour:"e8d8b0",kind:"lamp",skip:"t"});}
    // Foot, north-east: a clear hall of glass under the hole, the school's entrance with its canopy (2023-08-03); south-west: the wing stands on posts over the drive of the hotel.
    N0.box(27.5,45.7,.1,20.6,.05,.12,{colour:"5d7f7a",kind:"glass",skip:"b"});for(const v of [.1,5.3,10.6,15.6,20.2])N0.box(27.4,45.8,v,v+.24,.1,.3,{colour:"b3bfbd",kind:"metal",skip:"b"});for(let u=27.4;u<46;u+=3.06)N0.box(u,u+.14,.1,20.5,.1,.26,{colour:"9fb0ad",kind:"metal",skip:"b"});
    for(let u=.1;u<13;u+=1.6)N0.box(u,u+.08,.05,5,0,.1,{colour:"8f9c9b",kind:"metal",skip:"btu"});N0.box(.1,12.9,2.5,2.58,0,.1,{colour:"8f9c9b",kind:"metal",skip:"blr"});N0.box(.2,11.6,.02,.95,.9,1.3,{colour:"8b857c",kind:"stone",dirt:.4,skip:"b"});for(let u=.3;u<11.4;u+=1.1)N0.leaves(u,u+1.1,.9,.8,{high:.5,wide:.5,n:9,size:2.2});
    N0.box(-.4,17.6,5,7.5,0,2.4,{colour:"d2d6d4",kind:"panel",dirt:.2,skip:"b"});N0.sign(2,15,5.5,7,{w:2.4,deep:.06,ground:null,lines:[["SCHOOL OF HOTEL AND TOURISM MANAGEMENT",.5,.5,.42,"#4d5557",{latin:true,weight:500}]]});N0.box(12.9,17,.1,3,.02,.3,{...DARK,skip:"b"});for(let u=13.2;u<16.8;u+=.9)N0.box(u,u+.84,.15,2.5,.3,.36,{colour:"6d807f",kind:"glass",skip:"b"});
    N2.sign(7.6,31.6,48,49.2,{ground:null,w:.13,deep:.06,lines:[["SCHOOL OF HOTEL AND TOURISM MANAGEMENT",.5,.5,.9,"#eef1f1",{latin:true,fit:1}]]});
    // Right of the canopy the school's side ends in dark granite with two service doors. The street level of the hotel itself: east-tst-shops.js.
    N0.box(17.7,27.3,.02,5,0,.12,{colour:"5b5d5c",kind:"stone",dirt:.3,skip:"b"});for(const v of [1.25,2.5,3.75])N0.box(17.7,27.3,v-.02,v+.02,.12,.125,{colour:"3f4140",kind:"stone",skip:"blr"});for(const u of [23.3,25.4])N0.box(u,u+1.2,.05,2.4,.12,.16,{colour:"3a3d3e",kind:"metal",skip:"b"});
    // South-east: sheets of grey metal folded a little against each other, lighter and darker, and the hotel's name upright near the edge (the school's own side of the block).
    for(const [a,b,w0,w1,t] of [[0,9,.06,.5,"83898f"],[9,15.2,.5,.06,"6f757c"],[15.2,S1.L,.06,.5,"8b9198"]])put(S1,[[a,20.8,w0],[b,20.8,w1],[b,51.5,w1],[a,51.5,w0]],{colour:t,kind:"metal",dirt:.3},[0,0,1]);
    // The blue-green end of the tower beside the black bay: panes of 1.8 m in dull frames.
    {const F=at([1.4,-223],[8.9,-229.7]);F.box(-.05,F.L+.05,61.3,114.3,0,.1,{colour:"45606b",kind:"panel",dirt:.1,skip:"b"});for(let v=61.3;v<114;v+=3.27)F.box(0,F.L,v,v+.07,.1,.13,{colour:"2f444d",kind:"metal",skip:"blr"});for(let u=0;u<F.L;u+=1.8)F.box(u,u+.06,61.3,114.3,.1,.13,{colour:"2f444d",kind:"metal",skip:"btu"});}}

  // InterContinental Grand Stanford, the end wall towards the junction: stone with two ledges under the roof and the name low at the Mody Road corner (2022-05-04), once more high up at the harbour corner (2020-03). The emblem above the names is left out.
  {const F=at([-72.8,-55.3],[-36.5,-14.3]),LEDGE={colour:"aba297",kind:"stone",dirt:.3,skip:"b"},name=(u,v,size,ink)=>{for(const [text,a,b,low,high] of [["INTERCONTINENTAL",0,6.7,0,.85],["GRAND STANFORD",1.1,5.6,-.75,-.25]])F.sign(u+a*size,u+b*size,v+low*size,v+high*size,{ground:null,w:.04,deep:.06,lines:[[text,.5,.52,.95,ink,{latin:true,serif:true,weight:700,fit:1}]]});};
    F.box(.1,9.3,44,44.6,0,.3,LEDGE);F.box(.1,9.3,46.3,46.8,0,.3,LEDGE);name(.8,19,1,"#565b68");name(46.1,38.5,1.1,"#565b68");F.sign(1.4,6.9,16.25,17.25,{ground:null,w:.04,deep:.06,lines:[["海景嘉福酒店",.5,.5,.92,"#3f639c",{kai:true,gap:.12}]]});}
  // Harbour Plaza Metropolis (2026-07-01): over the front towards the Coliseum floats one thin pale roof: highest a little way from the round corner, falling to the north, its end turned up. Dark plant room under it.
  {const L=[[-303,63.4],[-306,64.8],[-310,65.5],[-315,65.5],[-321,64.9],[-328,63.9],[-336,63],[-344,62.5],[-351,62.4],[-357,62.7]],x0=350.2,x1=363;
    L.slice(1).forEach(([z,y],i)=>{const [z0,y0]=L[i],F=at([x0,z0],[x0,z]),q=(k)=>[[0,y0+k,-.01],[F.L,y+k,-.01],[F.L,y+k,-(x1-x0)],[0,y0+k,-(x1-x0)]],o={colour:"cfd0cc",kind:"metal",dirt:.2};const s=F.N(0,0,1)[0]<0?1:-1,t=q(0).map(([u,v,w])=>[u,v,w*s]),b=q(-.45).map(([u,v,w])=>[u,v,w*s]);put(F,t,o,[0,1,0]);put(F,b,{...o,colour:"b6b7b3"},[0,-1,0]);
      put(F,[[0,y0-.45,0],[F.L,y-.45,0],[F.L,y,0],[0,y0,0]],{...o,colour:"dcd9cf"},[0,0,s]);if(i%2)F.pipe([[0,60.5,-2*s],[0,y0-.3,-2*s]],.12,{colour:"c9ccd1",kind:"metal",sides:6});});
    const F=at([354,-308],[354,-352]),s=F.N(0,0,1)[0]<0?1:-1;F.box(0,F.L,60.6,62.3,s>0?-7:0,s>0?0:7,{colour:"7c838c",kind:"panel",dirt:.3,skip:"b"});}

  // New World Millennium (2020-03-09; 2025-02-17 from above): eleven columns of eight-sided bays round the curved front, grey-green glass between slate bands, the first five starting higher up. How deep they stand is inferred.
  {const r=ring(56754241,9.5),T=r.top,H=(T-9.5)/12,out=[[19.3,-75.2],[23.9,-81.6],[26.9,-89.3],[28.3,-97.3],[28.6,-105.8],[27.2,-113.8],[24.3,-121.3],[20.3,-128.8],[15,-134.9]],all=out.slice(1).map((q,i)=>Math.hypot(q[0]-out[i][0],q[1]-out[i][1])),sum=all.reduce((a,b)=>a+b);
    for(let i=0;i<11;i++){let s=(i+.5)*sum/11,k=0;while(s>all[k])s-=all[k++];const [x,z]=[0,1].map(c=>out[k][c]+(out[k+1][c]-out[k][c])*s/all[k]),n=[9,7,5,2,1][i]??0;
      const tube=(y0,y1,rad,o)=>E.pipe([[x,y0,z],[x,y1,z]],rad,{sides:8,...o});tube(n?9.5+H*n:.1,T-1,2.35,{colour:"5d8f8a",kind:"glass"});for(let j=n;j<=12;j++)tube(Math.max(.1,9.5+j*H-.1),Math.min(T+.1,9.5+j*H+.85),2.5,{colour:"5c6b6e",kind:"panel",cap:true});}}
  // The mall beside it (2026-07-01): panels of pale metal over a dark recess with round columns, a grid of pale green glass with three tall frames, blank here, where posters hang.
  for(const F of walls(ring(184765714,11.4,31.5),12)){if(F.out[0]>.3)continue;const Y=11.4,G=16,T=F.top,P={colour:"d3d6d8",kind:"panel",dirt:.3},W={colour:"e2e6e6",kind:"metal",skip:"b"};
    F.box(0,F.L,Y,G-1.5,0,.04,{colour:"5b6063",kind:"panel",dirt:.4,skip:"b"});for(let u=3;u<F.L-1;u+=7.2)F.pipe([[u,Y,.45],[u,G-1.4,.45]],.4,{colour:"c3c6c8",kind:"plaster",sides:12});
    F.box(-.05,F.L+.05,G-1.5,G,0,.7,{...P,skip:"b"});F.box(-.05,F.L+.05,T-1.5,T+.2,0,.7,{...P,skip:"b"});
    F.box(.6,F.L-.6,G,T-1.5,.05,.3,{colour:"b2e0da",kind:"glass",skip:"b"});for(let u=.6;u<F.L;u+=2.1)F.box(u-.05,u+.05,G,T-1.5,.3,.36,W);for(let v=G+2.3;v<T-2;v+=2.3)F.box(.6,F.L-.6,v-.05,v+.05,.3,.36,W);
    for(const [u,w] of F.out[0]<-.9?[[3,17],[25.6,6.4]]:F.out[0]<-.3?[[2.5,13]]:[])F.box(u,u+w,G+.2,G+11.8,.3,.6,{colour:"4d6a86",kind:"panel",dirt:.2,skip:"b"});}
  // Woodcliffe (2022, 2026-08-26): a foot of brown brick with gates between piers, over it a storey that hangs out with two large louvres, then pale wall with red and white pipes outside. Which pipe carries what, and the runs above 20 m, are inferred.
  // A run of pipe outside a wall: round elbows, a collar at each of them, closed ends, and a clip every 3 m. Each piece goes a little into the next, so no bend stands open.
  const run=(F,pts,r,o,{clip=3,bend=r*2.6,wall=null}={})=>{const sub=(a,b)=>a.map((v,i)=>v-b[i]),len=a=>Math.hypot(...a),to=(a,b,d)=>{const e=sub(b,a),l=len(e)||1;return a.map((v,i)=>v+e[i]*d/l);},way=[pts[0]];
    pts.slice(1,-1).forEach((q,i)=>{const a=to(q,pts[i],Math.min(bend,len(sub(pts[i],q))*.45)),b=to(q,pts[i+2],Math.min(bend,len(sub(pts[i+2],q))*.45));way.push(a);for(const t of [.33,.67])way.push(a.map((v,k)=>(1-t)*(1-t)*v+2*t*(1-t)*q[k]+t*t*b[k]));way.push(b);for(const [e,d] of [[a,to(a,pts[i],r*.7)],[b,to(b,pts[i+2],r*.7)]])F.pipe([e,d],r*1.28,{...o,cap:true});});
    way.push(pts[pts.length-1]);for(let i=0;i+1<way.length;i++){const a=way[i],b=way[i+1];F.pipe([i?to(a,b,-r*.3):a,i+2<way.length?to(b,a,-r*.3):b],r,o);}
    for(const [e,i] of [[way[0],1],[way[way.length-1],way.length-2]])F.pipe([to(e,way[i],r*.6),e],r*1.25,{...o,cap:true});
    if(clip)for(let i=0;i+1<pts.length;i++){const l=len(sub(pts[i+1],pts[i]));for(let d=1.2;d<l-.6;d+=clip*(l>12?1.8:1)){const [u,v,w]=to(pts[i],pts[i+1],d),b=wall??0;F.box(u-.03,u+.03,v-.03,v+.03,b,w,{colour:"6a5d58",kind:"metal",small:true,skip:"b"});}}};
  {const A=[-83.1,-282.4],B=[-56.6,-306.4],C=[-68.3,-319.3],D=[-94.8,-295.3],P=at(A,B),S=at(B,C),R=at(D,A),RED={colour:"96505a",kind:"metal",dirt:.4,sides:7},WHITE={colour:"d9d8d3",kind:"plaster",dirt:.5,sides:7},BRICK={colour:"8a7152",kind:"stone",dirt:.5},z=-1.1,d=-.9,GLASS={colour:"3d4a4a",kind:"glass",skip:"b"};
    // Long thin bricks of five tones, painted: the ground floor on both streets, and the piers beside the gates.
    const bricks=(F,a,b,w,v1=4.66)=>{const n=Math.ceil((b-a)/9);for(let k=0;k<n;k++){const u=a+(b-a)*k/n,l=(b-a)/n;F.sign(u,u+l,.02,v1,{ground:null,w,deep:0,px:44,draw:(c,W,H)=>{c.fillStyle="#57452f";c.fillRect(-2,-2,W+4,H+4);const h=H*.1/v1,d=W*.4/l;let i=Math.round(a*7+k*131);for(let r=0;r*h<H;r++)for(let x=-(r%2)*d/2;x<W;x+=d){i++;c.fillStyle=["#9c7d53","#876643","#6b5036","#b0946a","#7c6246"][Math.floor(Math.abs(Math.sin(i*12.9898)*43758.5453)%1*5)];c.fillRect(x+.5,r*h+.5,d-1,h-.9);}}});}};
    bricks(P,1.12,35.68,z+.065);bricks(R,.02,16.28,z+.065);for(const [a,b] of [[15.85,16.4],[19.2,21.3],[24.5,25],[28.35,28.9],[32.6,33.1]]){P.box(a,b,.02,4.69,z,-.72,{...BRICK,skip:"bt"});bricks(P,a,b,-.66);}
    for(const [a,b] of [[16.3,19.3],[21.2,24.6],[28.8,32.7]]){P.plane(a,b,.05,4.3,z+.14,{colour:"4b3439",kind:"shutter",dirt:.5});P.box(a,b,4.3,4.68,z,z+.34,BRICK);}
    for(const [a,b] of [[2,4.4],[7.6,9]])P.plane(a,b,.05,2.6,z+.14,{colour:"3a3330",kind:"metal",dirt:.4});
    for(const [a,b] of [[25.2,27.3],[27.9,30.6]])P.box(a,b,5.5,7.2,0,.05,{colour:"1f2022",kind:"shutter",skip:"b"});for(const [a,b,v0,v1] of [[31.2,33.6,8.7,9.9],[28.6,29.6,9.5,10.9],[18,19.4,10.6,11.6],[20,21.6,10.6,11.6],[18,19.4,8.4,9.2],[12,13.5,10.6,11.6],[6,7.5,10.6,11.6],[31.4,33.4,13.2,14.4],[25,27,13.2,14.4],[18,20,13.8,14.8]])P.box(a,b,v0,v1,d,d+.03,GLASS);
    run(P,[[34.2,42.6,d+.32],[34.2,8.35,d+.32],[24.4,8.1,d+.32]],.17,RED,{wall:d});run(P,[[21.9,42.6,d+.2],[21.9,7.7,d+.2]],.11,RED,{wall:d});run(P,[[10,42.6,d+.18],[10,7.7,d+.18]],.09,WHITE,{wall:d});
    // Beside the corner (2026-08-26): the thick white pipe lies on the wall, the red ones pass in front of it; a short arm ends in the wall.
    run(S,[[1.9,42.6,.22],[1.9,.05,.22]],.17,WHITE);run(S,[[3.3,42.6,.5],[3.3,6.05,.5],[.75,6.05,.5],[.75,5.65,.5],[16.6,5.65,.5]],.11,RED);run(S,[[3.1,5.65,.5],[3.1,3.45,.5],[2.5,3.3,.5],[2.5,3.3,.02]],.13,RED,{clip:0});
    run(S,[[9.5,42.6,.18],[9.5,.05,.18]],.09,WHITE);S.box(5.6,11,1,2.1,0,.04,GLASS);run(S,[[16.6,2.5,.34],[2.9,2.5,.34],[2.9,.05,.34]],.05,WHITE,{clip:0});
    for(const [u,v] of [[3.4,9],[8.6,9.2],[3.4,11.9],[8.6,12],[3.4,14.8],[13.2,10.3],[13.2,13.6]]){const w=u>8&&u<9?.9:.5;R.box(u,u+w,v,v+.8,d,d+.05,{colour:"3a3d3f",kind:"shutter",skip:"b"});}R.box(9,10.9,14.6,16.6,d,d+.06,{colour:"33363a",kind:"shutter",skip:"b"});for(const u of [2.3,6])R.pipe([[u,42,d+.1],[u,7.8,d+.1]],.05,WHITE);
    R.plane(3.4,4.5,.05,2.3,z+.14,{colour:"5b4130",kind:"metal"});R.plane(8,10.8,.05,2.9,z+.14,{colour:"33291f",kind:"grille"});R.plane(13.4,15.6,.05,2.9,z+.14,{colour:"33291f",kind:"grille"});}

  // New East Ocean Centre towards Science Museum Road (2022, 2026-08-26): dark glass and pale gold piers on the pavement, over them one thin steel canopy with the name on its edge.
  {const F=at([-115.3,-317.9],[-95,-295.5]),L=F.L;for(let u=.3;u<L;u+=1.55)F.box(u,u+.07,.05,4.1,0,.1,{colour:"8d8a78",kind:"metal",skip:"b"});for(const v of [.05,2.55])F.box(.2,L-.1,v,v+.09,0,.1,{colour:"8d8a78",kind:"metal",skip:"b"});F.box(0,L,4.1,5.1,0,.2,{colour:"23292a",kind:"panel",skip:"b"});for(let u=1.2;u<L;u+=(L-2.4)/5)F.box(u-.45,u+.45,.02,4.1,.04,.4,{colour:"b9ae90",kind:"stone",dirt:.4,skip:"b"});
    F.box(4,L-1.6,4.25,4.5,.1,2.5,{colour:"5d6465",kind:"metal",dirt:.3,skip:""});for(let u=5;u<L-2;u+=3.1)F.box(u,u+.12,4.5,4.9,.1,2.4,{colour:"6a7172",kind:"metal",skip:"b"});F.sign(17.6,26.2,4.5,5.5,{w:2.35,deep:.06,ground:"394142",lines:[["新東海商業中心",.5,.32,.4,"#e6e8e6",{gap:.2}],["NEW EAST OCEAN CENTRE",.5,.74,.3,"#e6e8e6",{latin:true}]]});}

  // Harbour Crystal Centre (2022, 2026-08-26): a white podium; a band hangs out over the pavement, above it boards and long dark windows. Boards whose posters change stay blank.
  {const S=at([-101.6,-266.2],[-121.4,-288.5]),R=at([-121.4,-288.5],[-178.7,-237.5]),WHITE={colour:"cdcdce",kind:"panel",dirt:.3},DK={colour:"33373a",kind:"glass",skip:"b"},BLANK={colour:"b9bbb9",kind:"paint",dirt:.3,skip:"b"};
    for(const F of [S,R]){along(F,F===R?-1.2:-.2,F===S?F.L+1.2:F.L+.2,[[0,4],[1.2,4.2],[1.2,6.1],[0,6.2]],WHITE);F.box(0,F.L,9.1,9.5,0,.05,{colour:"2f4a42",kind:"stone",skip:"b"});F.box(0,F.L,7.9,8.2,0,.05,{colour:"2f4a42",kind:"stone",skip:"b"});F.box(0,F.L,.02,.9,0,.06,{colour:"3a4a44",kind:"stone",skip:"b"});for(let u=F===S?2:1.2;u+4<F.L;u+=8.2)F.box(u,Math.min(F.L-1,u+(u<2?5:6.9)),9.7,11.8,0,.06,DK);}
    S.sign(13.4,22.4,7.3,9.9,{w:.05,deep:.3,ground:"4b3a2c",glow:.25,lines:[["東方水匯桑拿",.38,.38,.38,"#e3bf62",{kai:true,fit:.68}],["SAUNA & SPA",.36,.78,.24,"#e3bf62",{latin:true,serif:true}],["地庫第二層",.86,.36,.2,"#e3bf62",{fit:.22}],["B2/F",.86,.74,.24,"#e3bf62",{latin:true}]]});S.box(24.3,29.5,6.9,9.9,.05,.35,BLANK);
    S.box(20.6,28.6,.05,3,0,.1,{colour:"222527",kind:"paint",skip:"b"});S.sign(20.4,28.8,3.05,3.85,{w:.05,deep:.2,ground:"2a2826",lines:[["港晶中心　時租停車場",.5,.5,.6,"#e4e0da",{fit:.84}]]});for(let u=1;u<19;u+=4.6)S.plane(u,u+3.8,.1,3.2,.02,{kind:"shutter",colour:"8f918f",dirt:.6});
    R.box(.5,5.2,6.9,9.9,.05,.35,BLANK);R.sign(7.4,14.6,10.2,11.5,{w:.06,deep:.25,ground:"b7bcbd",lines:[["東方水匯桑拿",.5,.5,.66,"#5d666b",{gap:.12}]]});R.box(8,14,6.6,10,0,.07,DK);
    R.box(1,20,1.5,3.9,.02,.12,BLANK);for(let u=22;u<R.L-5;u+=5.4)R.plane(u,u+4.4,.1,3.3,.02,{kind:"glass",colour:"2f3537",dirt:.3});}

  // Hung Hom Station, the wall of the podium under the car park towards the forecourt (2022-10): a grey band with the name, a grey gate and panels of white tiles below it, a tower of white panels beside the hall; a white frame, blank here, covers the two top decks.
  {const F=at([235.3,-548.7],[167.4,-555.2]),Y=9.5,T=17.5;F.box(-.2,3.4,Y,24.5,0,1.1,{colour:"d3d6d8",kind:"panel",dirt:.3,skip:"b"});for(let v=Y+2;v<24;v+=2)F.box(-.2,3.4,v-.03,v+.03,1.1,1.11,{colour:"8d9193",kind:"paint",skip:"blr"});
    F.box(3.4,F.L-8,T-2.9,T+.1,0,.5,{colour:"bcc0c3",kind:"panel",dirt:.3,skip:""});F.sign(7.2,28,T-2.5,T-.4,{w:.46,deep:.06,ground:null,lines:[["紅磡站",.3,.5,.84,"#5c6064"],["Hung Hom Station",.72,.56,.5,"#5c6064",{latin:true,weight:600}]]});
    F.box(3.6,11,Y,T-2.9,0,.1,{colour:"8c8f92",kind:"shutter",dirt:.3,skip:"b"});F.box(11.2,F.L-.2,Y,T-2.9,0,.14,{colour:"d6d9d8",kind:"panel",dirt:.5,skip:"b"});for(let u=14.6;u<F.L-1;u+=3.5)F.box(u-.03,u+.03,Y,T-2.9,.14,.15,{colour:"8d9193",kind:"paint",skip:"bt"});for(const v of [11.2,12.9])F.box(11.2,F.L-.2,v-.03,v+.03,.14,.15,{colour:"8d9193",kind:"paint",skip:"blr"});F.box(15,20.6,Y+.2,Y+1.4,.15,.2,{colour:"5f6467",kind:"shutter",skip:"b"});
    const N=at([222.1,-541.2],[172.6,-545.8]);N.box(.4,N.L-.2,39.4,47.6,.35,.75,{colour:"d9dbdb",kind:"panel",dirt:.2,skip:""});for(let u=2;u<N.L;u+=5)N.box(u,u+.12,38.9,39.4,.1,1.2,{colour:"6b6f70",kind:"metal",skip:""});}

  // New East Ocean Centre (2020-07, 2023-08-03): a smaller drum on the glass cylinder of the corner; every third floor the corners are cut out and show two silver columns.
  {const o=[-35,-334];E.drum(o,8.4,61.5,64.6,{colour:"3f6f78",kind:"metal",dirt:.1});E.drum(o,8.7,64.5,65.1,{colour:"c9cdcd",kind:"metal",dirt:.2});
    const F=face(236028368,16.9,[.53,-.85],20);for(const u of [1.6,F.L-1.6])for(let y=18.5;y<58;y+=10.3){F.box(u-1.5,u+1.5,y,y+3.1,.02,.06,{colour:"1b1e20",kind:"paint",skip:"b"});for(const k of [-.55,.55])F.pipe([[u+k,y,.35],[u+k,y+3.1,.35]],.32,{colour:"c3c8ca",kind:"metal",sides:10});}}

  // Cross Harbour Tunnel building (2020-06): a foot of ribbed concrete, dark and streaked, over it smooth pale wall; on the road side the windows are three short strips near the southern end; a dark canopy of metal over the entrance.
  // Inferred: where along the wall the canopy stands.
  {const F=face(184429295,6.2,[1,.08],30),DK={colour:"3a3232",kind:"glass",skip:"b"};for(const v of [7.7,11,14.1]){F.box(.9,7.4,v,v+1.35,0,.05,DK);for(let u=.9;u<7.5;u+=1.3)F.box(u-.03,u+.03,v,v+1.35,.05,.09,{colour:"8d8f90",kind:"metal",skip:"b"});}
    F.box(14,23.5,2.75,4.25,-.7,2.5,{colour:"23262f",kind:"shutter",dirt:.3,skip:"b"});F.box(15.2,18.6,.05,2.75,-.65,-.52,{colour:"2b2f31",kind:"glass",skip:"b"});for(const u of [15.2,16.9,18.5])F.box(u,u+.08,.05,2.75,-.52,-.45,{colour:"8a8c8c",kind:"metal",skip:"b"});F.box(20.2,22.6,1.3,2.2,-.62,-.5,{colour:"a9adb0",kind:"metal",skip:"b"});}

  // Auto Plaza (2026-05-05, 2026-10-28): parapets of concrete trusses, the four lowest decks red; a white steel frame on the roof.
  for(const [foot,n,c,dark] of [[0,4,"b52a30","4a1216"],[13.4,14,"b3b1ad","3c3b39"]])for(const F of walls(ring(904960734,foot),12)){const top=F.top,H=(top-foot)/n;
    for(let i=foot?0:1;i<n;i++){const y=foot+i*H,b=(i%3!==2);F.box(.04,F.L-.04,y-.08,y+1.02,.03,.22,{colour:c,kind:"plaster",skip:"b",dirt:.4});
      if(b)for(let u=.5,k=0;u+2<F.L;u+=1.2,k++){const q=k%2?[[u,y+.14,.23],[u+2,y+.14,.23],[u+1,y+.84,.23]]:[[u,y+.84,.23],[u+2,y+.84,.23],[u+1,y+.14,.23]];put(F,q,{colour:dark,kind:"paint"});}
      else for(let u=1;u+2.2<F.L;u+=3)F.box(u,u+2,y+.3,y+.66,.22,.235,{colour:dark,kind:"paint",skip:"b"});}
    for(let u=0;u<=F.L+.1;u+=F.L/Math.max(1,Math.round(F.L/7.5)))F.box(Math.max(0,u-.4),Math.min(F.L,u+.4),foot,top,-.3,.12,{colour:c,kind:"plaster",dirt:.4});
    if(foot){for(let u=1,k=0;u+3.4<F.L;u+=3.4,k++)F.pipe([[u,k%2?top+.2:top+3.4,.1],[u+3.4,k%2?top+3.4:top+.2,.1]],.11,{colour:"d6d7d5",kind:"metal",sides:5});for(const v of [top+.2,top+3.4])F.pipe([[0,v,.1],[F.L,v,.1]],.13,{colour:"d6d7d5",kind:"metal",sides:5});}}

  // Houston Centre (2022-05-04, 2023-03-04): plain walls of grey-brown stone about 3 m wide from the podium to the roof where the glass turns; where the podium has a notch they come down to the pavement.
  {const o={colour:"8c857d",kind:"stone",dirt:.5,skip:"b"};for(const F of walls(ring(29403979,14.5),12))for(const u of [0,F.L-3])F.box(u,u+3,14.5,F.top+.4,-.2,.3,o);
    for(const [p,q] of [[[-297.5,94.6],[-294.9,92.3]],[[-262.3,63.1],[-258.7,59.9]],[[-283.6,31.8],[-286.2,34.1]],[[-319.2,64.1],[-321.9,66.3]]]){const F=at(p,q);F.box(-.7,F.L+.7,0,14.9,-3.2,.5,{...o,skip:"bu"});}}

  // Chinachem Golden Plaza (2021-06, 2026-10-28): a strip of blue-grey glass two thirds along the south-eastern side, the silver canopy leaning out over the shops.
  for(const F of walls(ring(56754249,9.5),12)){F.box(-.3,F.L+.3,8.5,9.6,-.1,.5,{colour:"cfcabd",kind:"stone",skip:"b"});if(F.out[1]>.3&&F.out[0]>.3)F.box(F.L*.64,F.L*.64+3.5,9.6,F.top-.4,0,.08,{colour:"6d8290",kind:"glass",skip:"b"});}

  // East Ocean Centre (2026-08-26, 2026-10-28): stepped ends of pale pink stone, a sloping roof of glass over the shops on the garden side.
  {const F=face(236028369,5.6,[.65,.76],40);along(F,0,F.L,[[0,7.4],[.1,7.6],[3.2,5.2],[3.1,5]],{colour:"6f93ab",kind:"glass"});for(const u of every(F.L,1.5))along(F,u-.04,u+.04,[[0,7.5],[.1,7.75],[3.3,5.3],[3.2,5]],{colour:"8d9396",kind:"metal"});}
  for(const F of walls(ring(236028369,5.6),2))if(F.L<20)F.box(-.05,F.L+.05,F.a[0]<-232&&F.out[1]>.6?.03:5.6,F.top+.3,0,.12,{colour:"b89c92",kind:"panel",dirt:.3,skip:"b"});

  // Chevalier House and Cameron Centre beside Chatham Road (2022-05-04, 2026-07-01): eight sharp ribs of dark stone; two upright white strips of light.
  {const F=face(254652825,10,[1,-.05],14);for(const u of every(F.L,F.L/8.01,.2))along(F,u-.55,u+.55,[[0,10],[.9,10],[.9,F.top],[0,F.top]],{colour:"5d616b",kind:"stone",dirt:.3});}
  {const F=face(254652833,15.4,[1,0],8);for(const t of [.3,.7])F.box(F.L*t-.2,F.L*t+.2,15.6,F.top-.5,0,.14,{colour:"e6e9ea",kind:"paint",skip:"b"});}
}};
