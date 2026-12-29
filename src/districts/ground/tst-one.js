// 彌敦道北端：The ONE、美敦大廈、The Mira、栢麗購物大道。逐幢照有日期的照片做，出處見 studio/districts/tst.md。
// s 由 (13, 200) 起沿彌敦道向北，d 向西為正。招牌只寫照片拍到的字，廣告畫面是自畫的占位圖。
// The ONE was measured in photographs whose cameras were fitted to the recorded outlines: one from a roof in Peking Road
// (2020-07, the whole tower), one from Kowloon Park (2011-10), one from the pavement opposite (2020-12) and one from
// Granville Road (2020-11); its look of 2026-01 is compared with a view from the south. Levels are the record's: terrace
// 118.4, tower 155.14 and stone slab 163.1 m above datum, less the 9.5 m of the street in front.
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
  [495.2,-16,485.2,-16.1],[485.2,-16.1,485.7,-18.8],[485.7,-18.8,469.5,-21.9],[469.5,-21.9,479.6,-74.7],[479.6,-74.7,485.1,-100.4],[485.1,-100.4,510.4,-95.4],[510.4,-95.4,505.5,-70],[505.5,-70,498.1,-31.3],[498.1,-31.3,495.2,-16],
  [485.1,-100.4,488.7,-122.9],[488.7,-122.9,495.1,-121.7],[495.1,-121.7,495.4,-122.9],[495.4,-122.9,514.8,-119.3],[514.8,-119.3,510.4,-95.4],
  [476.5,-16,468.4,-16],[468.4,-16,469.5,-21.9],[469.5,-21.9,477.3,-20.3],[477.3,-20.3,476.5,-16],
  [485.2,-16.1,483,-16.1],[483,-16.1,483.5,-19.1],[483.5,-19.1,485.7,-18.8],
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

  // ==== The ONE, 100 ====
  {
    const W=front(485.7,-18.8,469.5,-21.9),S=front(469.5,-21.9,479.6,-74.7),X=front(479.6,-74.7,485.1,-100.4),E=front(485.1,-100.4,510.4,-95.4);
    const white={colour:"dfe3e5",kind:"metal",dirt:.12},tan={colour:"d0bda9",kind:"stone",dirt:.18},grey={colour:"8f9396",kind:"stone",dirt:.2},STEP=1.466;
    const ledge=(F,v,h=.35,out=.35)=>F.box(0,F.L,v,v+h,0,out,{...white,skip:"blr"});
    // Glass of a storey or more: dark panes, thin frames.
    const sheet=(F,v0,v1,c,rows,{step=STEP,off=0,u0=0,u1=F.L,frame="9fb0ba"}={})=>{pane(F,u0,u1,v0,v1,c);bars(F,u0,u1,v0,v1,step,range(rows-1,i=>v0+(v1-v0)*(i+1)/rows),frame,{off});};
    // The mosaic: opaque white, grey and blue panes, read off the photographs row by row from the top.
    const TONE={W:["dbe2ec","paint"],G:["7d828d","paint"],B:["1d4590","glass"]};
    const mosaic=(F,rows,edges,first,{u0=0,tone={}}={})=>{F.plane(u0,F.L,edges.at(-1),edges[0],0,{colour:"1c2631",kind:"metal"});
      rows.forEach((row,j)=>{const wide=i=>i?first+(i-1)*STEP:0;for(let i=0;wide(i)<F.L-.05;i++){const k=row[i<row.length?i:(i*7+j*3)%row.length],a=Math.max(u0,wide(i)),b=Math.min(F.L,wide(i+1));if(b-a<.08)continue;const [c,kind]=tone[k]??TONE[k],shade=k==="B"?pick(["1d4590","17397c","2650a0","122d62"]):c;
        F.plane(a+.03,b-.03,edges[j+1]+.03,edges[j]-.03,.03,{kind,colour:shade,dirt:kind==="glass"?0:.12,uv:[[0,1.5],[1,1.5],[1,1.8],[0,1.8]]});}});};
    const west="BGBWBWWWBWW WBBGGGBBBBW BWBBWGWWGGB BBBWBBBWBBB BBWWBBBBBBB GGGGBGGGWWG BBGBWWBGGWW BBWWWGGWWBW BGBGBBWWBBB BBBWWBBBBGB BBBBBBGGBBB GWWWWBGBWWW GWGGBBWWBBW GBBGGGWBBBG BBBBWGGGBWB BBWWBBBGBWB BBBWBWBBBBB WGGGBGGBWWW WBWWBBWWWGG GGBWWGBBBBB BWGBGGBWWBB BBBWBBBWBBB BBWBBWBBWBB WWWBWWWGWWW WBGGBBWGGGG BBWWWGGGWWW GBWBBBWWBBB BBBGGBBBBGB BBBBBWGGBBB WWBGWWWBGGW".split(" ");
    const south="WBBBWWBBWWBBWWBBWBBBBBWBBBGBWWBBBBBG WWBBBBWWBBWWWBBBWWBBBBWWBBBWWBBWWBBB BBBBBBBBBBBBWWWBWBBWBBBWBBBBBBBBBBBB BBWBBBBBBBBBBWBBBBBBWBBBBWWBBBBWBBBB GBBWBWBBBBBWBBBBBWWBBBBBWBBBBBBBBBBB BBBBBBWWBBBWWWBBBWBBBBBBBBWBBBBWWBBB WBBWWWBBWBBBBBBWWWBBWWBBWWWWGBBBBBBG WWWWBBBBWWWWWBWWBBBBWBBBBWBBBBWWWBBB BBWBBBWWBBBBWBBBBBWBBBWBBWBBBWBBBBBB BBBBBBBWBBBBBBBBWBBBBWWBBBBBBBBBBBBB BBWWBBBBBBBWWBBBWBBBBBWBBBBBBBBWBBBB WBBWBBBBBWWWBBWWWWWBBBWBBWBBWBWWBBBG WBBBWBBBWBBBBWWBBBBBWWBBWWWWWBBBBBBG BBBWWWBBWWBWWBBBBBBBBWBWBBBBBBBBBBBB BBBBWBBBBBBBWWWBBBBBBWBBBBBBBBBBBBBB GGWBBBBBBBBBBBWWBWWBBBBBWBBBGWBGGBBB BBBBBBBBBBBBBBBBBBBBBWWWBBWBBWWWWGWB WWWBBBWBBBBBBBBBWBBBBBWBB BBBBWWBBWWBBWWBWWBBBBBWBB BBBWWBBWWBBBWBBBWWBBBBWBB BBBBBBWBBBBWBBBBBBBWWBBBWW BBBBBBBBBBBBBWWWBBBBBBBBB BBBWWBBBBBBBBBWBBBBBBBBWB WWWWBBBBBBBBWBWWBWBBBWBBB BBWBWWWBWBBBWWBBBWWBWWBBW WWWBWBBBWWBBBWWBWBBWWBBBB BBBBWWWWBBBBBBBBBBBBWBWBB BBBBBBBBBBBBBBBBBBBBBBWBB BBBWBBBGBBBWWGBGWBWWBBBBB WWWBBBBBBBWWBBWWWBWBBBBBB".split(" ");
    const lowW="BBWBWBGBBGB GBWWGGGWWGB BBBWGWBWBBB BBBWBBGBWBB GWWGBBGWWBG BBBGBBWBWBB BBGGBWBBBBB".split(" "),lowS="BBWBWGBGWGWGGWGGWW BWWGGBBWGBWWWWWGGW BBWGBBBWGGBWGBGWGW BBBGBWBWBBBWBWGWGW GWGGWWBWBBWWWWGWWG BBGBBWBWBBBBWGGGWG BBGBWBGBBWBGGGWGWG".split(" ");
    const high=range(31,i=>79.8-i*.8865),low=[31.6,30.2,28.6,26.1,24.4,22.85,20.4,18.4];
    mosaic(W,west,high,1.44);mosaic(S,south,high,.33);mosaic(W,lowW,low,1.44);mosaic(S,lowS,low,.33,{tone:{W:["bfcadb","paint"],G:["69738a","paint"]}});
    for(const F of [W,S,X]){for(const v of [18.2,31.7,35.5,52.85,80.05,94])F!==X&&ledge(F,v);
      if(F!==X){sheet(F,32.05,35.5,"1f3f74",2);sheet(F,35.85,47.9,"2f6290",5);sheet(F,47.9,52.85,"1a3a6c",2);sheet(F,80.4,94,"2f6290",6);}}
    // East of the step in the wall: glass with grey panels, the lattice and its glass above.
    sheet(X,0,80.2,"2c4c74",34,{step:STEP});for(let i=0;i<120;i++){const a=Math.floor(rand()*17)*STEP,b=Math.floor(rand()*32)*2.359;X.plane(a+.05,a+STEP-.05,b+.05,b+2.31,.02,{colour:pick(["8f989c","7c858a","a9b0b2"]),kind:"paint",dirt:.15});}ledge(X,80.05,.3);sheet(X,80.4,94,"2f6290",6);
    for(const [a,b] of [[4.5,13]])for(const v of [28.3,22.6])S.box(a,b,v,v+.3,.03,.08,{colour:"3a4048",kind:"metal"});
    // The slanting lattice: white tubes before the glass, crossing at every angle.
    const tubes=(F,list,wide=.42,u0=0)=>{for(const [a,b,c,d] of list)strut(F,a+u0,b,c+u0,d,wide,.12,.5,{...white,colour:"e6e9ea"});};
    tubes(W,[[.87,91.1,3.2,93.6],[3.2,93.5,8.9,88],[1.6,92,16.1,88.5],[2,87.4,16.1,91.1],[.87,88.2,8.45,80.5],[9.4,87.5,15.95,80.95],[2.3,87.5,16.1,87.52],[9.08,80.5,9.09,93.8],
      [0,48.8,16.3,47.6],[2.4,48.1,5.7,35.9],[3.6,48.1,16.3,44.6],[9.7,48,6.65,35.8],[14.7,47.5,8.25,35.9],[0,45,7.4,40.6],[8.9,39.8,15.6,36]]);
    tubes(S,[[0,91.4,10.6,94.1],[0,88.9,27.4,82.4],[3.4,94.1,7.2,81],[12,94.1,8.6,81],[15.95,94.1,2.6,80.7],[10.9,94.1,31.2,82.7],[20,94.1,23.3,82.2],[36,94.1,24,82.1],[39.45,94.1,36.7,83.05],[40.3,94.1,43.35,83.5],[36.7,94.1,53.7,88.4],[53.7,91.5,45.5,83.5],[53.4,94.1,51.25,84.1],[3,87.8,53.7,87.85],
      [0,47.1,32,49.1],[1.5,46.9,3.75,36.7],[2.25,45.5,9.75,45.1],[11.25,47.25,4.5,36],[15,47.25,5,36],[0,44.25,27.75,35.75],[13,47.25,16.25,35.75],[15,47,21.5,35.5],[23.25,48,10.5,35.75],[27.25,48.25,24,35.75],[13.25,35.75,29.75,39.75],[26.25,44,30.5,44.75],[16.5,34.5,21.25,18]]);
    S.slab([[0,80.2],[53.7,80.3],[53.7,84.1],[0,80.5]],.02,.1,{kind:"glass",colour:"27466e"});strut(S,0,80.4,53.7,84.1,.6,.1,.55,{...white,colour:"e6e9ea"});
    tubes(X,[[0,84.2,24,87],[2,94,12,85.4],[9.5,94,14.5,86],[21.8,94,18.4,81],[0,90.6,20,86.6],[14,94,19.8,86.8],[0,88.6,8,94]]);
    W.plane(4.5,11.3,39.6,42,.03,{colour:"8a9399",kind:"shutter"});

    // The stone slab at the north-west corner: plain tan stone from the pavement to the billboard, louvres let into it.
    const N1=front(495.2,-16,485.2,-16.1),R=front(485.2,-16.1,485.7,-18.8),R2=front(485.35,-16.1,485.35,-24.6);
    const louvres=(F,list)=>{for(const [a,b,c,d] of list)F.plane(a,b,c,d,.02,{colour:"a08f7e",kind:"shutter",dirt:.2});};
    N1.plane(0,N1.L,18,153.6,0,tan);R.plane(0,R.L,18.2,109,0,tan);R2.plane(0,R2.L,109,153.6,0,tan);
    louvres(N1,[[.5,2.8,137.4,146.1],[.6,4.3,131.9,137.2],[.5,4.3,126.4,130.7],[.5,4.3,119.8,124.1],[.4,2.8,117.7,118.6],[4.6,7.3,117.7,118.6],[7.5,8.7,110,114.3],[7.5,9.5,102.4,106.7],[7.5,9.5,94.8,99.1],[7.5,9.5,86.5,90.8],[.5,2.6,78.5,82.8]]);
    louvres(R2,[[1.4,3.9,132.2,136.5],[1.4,3.9,126.7,131.1],[1.4,3.9,121.3,125.7],[1.4,2.7,110.3,114.8],[5.2,6.5,133.3,136.5]]);
    N1.box(0,N1.L,153.3,153.6,-.4,0,{...tan,skip:"b"});for(const v of [96,121,126.5,137.5])N1.box(-.14,.14,v,v+.5,0,.9,{colour:"2b2c2e",kind:"metal",small:true});
    // Its foot on Nathan Road: a tall column of advertisement panels, a louvre, a framed window; shops under the edge.
    N1.box(4.05,9.65,12.3,35,0,.06,{colour:"8c8f90",kind:"metal"});
    [["b0303a","2a2c30","e9e4da"],["2d4256","c9b25a","dfe6ea"],["ece9ee","b3447a","8f8a94"],["d9694e","f2e6dc","f2e6dc"],["efece6","e07a3e","4a4744"]].forEach(([g,x,y],i)=>{const a=[30.65,26.6,22.25,17.85,12.4][i],b=[34.85,30.4,26.35,22,17.6][i];N1.sign(4.15,9.55,a,b,{w:.05,deep:.05,ground:g,side:"8c8f90",px:40,draw:(c,w,h)=>{c.fillStyle="#"+x;c.beginPath();if(i%2)c.ellipse(w*.5,h*.36,w*.2,h*.2,0,0,7);else for(let k=0;k<3;k++)c.arc(w*(.28+.24*k),h*(.34+.1*(k%2)),h*.13,0,7);c.fill();c.strokeStyle="#"+y;c.lineWidth=h*.05;c.beginPath();for(let k=0;k<=20;k++)c.lineTo(w*(.18+.032*k),h*(.74+.07*Math.sin(k*.7+i)));c.stroke();}});});N1.box(4.1,9.6,9.3,11.7,.0,.05,{colour:"8d8478",kind:"shutter"});
    N1.sign(4.2,9.5,5,8.95,{w:.02,deep:.12,ground:"23262a",px:60,draw:(c,w,h)=>{const t=c.createLinearGradient(0,0,w,h);t.addColorStop(0,"#c3d0dc");t.addColorStop(1,"#8ea3b8");c.fillStyle=t;c.fillRect(w*.03,h*.04,w*.94,h*.92);c.fillStyle="rgba(52,60,74,.75)";c.beginPath();c.ellipse(w*.62,h*.5,w*.16,h*.3,.3,0,7);c.fill();}});
    {const a=N1.shop(.35,4.6,{top:3.9,type:"glass",frame:"2a2b2c",room:"d9d2c4",sells:"wear",goods:.5}),b=N1.shop(5.2,9.7,{top:3.9,type:"glass",frame:"2a2b2c",room:"e2d9c8",sells:"jewels",goods:.7});N1.wall(0,N1.L,0,18,[a,b],tan);N1.box(.2,9.85,4,4.75,0,.3,{colour:"303234",kind:"metal"});}

    // Behind the lattice: the band of upright louvres with its three white rails and its rounded corner.
    const at=(a,t)=>[469.5+.1879*a+.9822*t,-21.9-.9822*a+.1879*t],arc=(a,t,r,n)=>range(n+1,i=>{const k=i/n*Math.PI/2;return [a+r-r*Math.cos(k),t+r-r*Math.sin(k)];});
    const run=(pts,f)=>pts.slice(1).map((p,i)=>{const F=front(...at(...pts[i]),...at(...p));f(F,i);return F;});
    const rim=[[.5,16.4],...arc(.5,.5,3.2,7),[53.8,.5],[80,.9],[80,26.2]];
    run(rim,F=>{F.plane(0,F.L,94.3,109,0,{colour:"74777b",kind:"slats",dirt:.2,uv:[[0,0],[F.L*1.1,0],[F.L*1.1,14],[0,14]]});F.plane(0,F.L,94.3,109,-.06,{colour:"3d4045",kind:"metal"});for(const [v,h,w] of [[94.7,.5,.3],[100.3,.4,.16],[102.5,.4,.16],[108.4,.95,.4]])F.box(0,F.L,v,v+h,-.1,w,{...white,skip:"blr"});
      F.plane(0,F.L,109.3,110.7,.1,{kind:"glass",colour:"a9c0c4",dirt:-1});F.box(0,F.L,110.68,110.76,.06,.14,{...white,small:true,skip:"b"});if(F.L>6)for(let u=1.4;u<F.L;u+=1.46)F.plane(u-.03,u+.03,109.2,110.7,.12,{colour:"c9ced0",kind:"metal",small:true});});

    // ---- The tower on the terrace: rounded decks, glass set back in steps, three white frames. ----
    const deck=(pts,v0,v1,back,o,{top="9a9c9a",under="a9aba9"}={})=>{run(pts,(F,i)=>{F.plane(0,F.L,v0,v1,0,o);const p=pts[i],q=pts[i+1];if(Math.abs(p[0]-q[0])>.02&&p[1]<back){street.area([at(...p),at(...q),at(q[0],back),at(p[0],back)],top,{kind:"stone",y:v1});const t=(p[1]+q[1])/2,B=front(...at(p[0],0),...at(q[0],0));flat(B,0,B.L,v0+.004*(i%2),-back,-t,{colour:under,kind:"stone",light:.82});}});};
    const rail=(pts,v,c="b5c7c6")=>run(pts,F=>{F.plane(0,F.L,v,v+1.15,-.12,{kind:"glass",colour:c,dirt:-1});F.box(0,F.L,v+1.12,v+1.2,-.17,-.07,{...white,small:true,skip:"b"});});
    const storey=(pts,v0,v1,c,rows=2)=>run(pts,F=>sheet(F,v0,v1,c,rows,{step:1.3,frame:"8ea1ad",off:F.L>3?.65:0}));
    const stone={colour:"9b9fa1",kind:"stone",dirt:.2},GLASS="355a78";
    // Terrace level: a dark wall far back, planting along the rail, white columns up to the deck or the glass box over them.
    run([[5.8,14.8],[5.8,8],[20,8],[20,6],[53,6],[53,26]],F=>{F.plane(0,F.L,109,120,0,{colour:"45413d",kind:"stone"});for(let u=1;u<F.L-2;u+=4.2)F.plane(u,u+2.8,109.1,112.4,.03,{kind:"glass",colour:"27343c"});});
    const box=(a,t,w,l,v0,v1,o=white)=>{const F=front(...at(a-w/2,t),...at(a+w/2,t));F.box(0,F.L,v0,v1,-l,0,{...o,skip:""});};
    for(const [a,v] of [[7.5,120],[14,120],[22.8,113.4],[31.5,113.4],[40.3,113.4],[52.4,113.4]])box(a,2.6,1.75,1.75,109,v,{...white,dirt:.2});
    storey([[25,9],[25,3],[53.8,3],[53.8,26]],114.4,120,GLASS,3);deck([[24.6,9],[24.6,2.7],[54,2.7],[54,26]],113.3,114.4,26,{...stone});
    for(const [a,b] of [[3,24],[27,37],[41,79]])run([[a,1.5],[b,1.6]],F=>{F.box(0,F.L,109,109.7,-.8,0,{colour:"77787a",kind:"stone"});F.leaves(.2,F.L-.2,109.7,-.4,{high:.9,wide:.8,n:Math.round(F.L*9),size:3});});
    const B=[[.3,15.2],...arc(.3,.2,6,9),[54.4,.2],[54.4,26]];deck(B,120.1,121.9,26,{...white,colour:"b9bdbe",kind:"stone"},{under:"b9bcbb"});rail(B,121.9);
    storey([[2.6,15],...arc(2.6,4,4.5,5),[53.8,4],[53.8,26]],121.9,126,GLASS,2);
    for(const [a,b] of [[4,8.5],[16,20.5],[25.5,30],[34.5,39],[42,46]])run([[a,3.9],[b,3.9]],F=>{for(let u=.1;u<F.L-.3;u+=.62)F.box(u,u+.5,122,124.6,0,.1,{colour:"d6dadb",kind:"metal",skip:"bu"});});
    const A=[[2.2,15],...arc(2.2,3.4,5,7),[53.9,3.4],[53.9,26]];deck(A,126,127.9,26,stone);rail(A.slice(0,-1),127.9);
    // Balconies between slab and first frame, one above the other a little further back; east of the third frame the floors come forward.
    const east=t=>[...arc(35,t,3.4,5),[53.8,t],[53.8,26]],bay=[[127.9,132.1,133.9,8.5],[133.9,138.3,140.3,9.3],[140.3,144.4,147.4,10]];
    for(const [v0,v1,v2,t] of bay){storey([[11.5,14],[11.5,t+1.6],[35.2,t+1.6]],v0,v1,GLASS,2);deck([[11,14],...arc(11,t-.6,3.4,5),[35.4,t-.6]],v1,v2,15,stone);
      storey([[35,14],...east(3.9)],v0,v1,GLASS,3);deck([[34.8,14],...arc(34.8,3.7,3.5,5),[54,3.7],[54,26]],v1,v2,26,stone);
      run([[13,t+1.5],[17,t+1.5]],F=>{for(let u=0;u<F.L;u+=.7)F.box(u,u+.55,v0+.1,v0+2.7,0,.1,{colour:"d6dadb",kind:"metal",skip:"bu"});});}
    for(const [v,t] of [[133.9,8.7],[140.3,9.5]])rail([[11.2,14],...arc(11.2,t-.7,3.2,5),[14,t-.7]],v);
    // The glass box beside the slab, and the roof storey behind grey louvres.
    storey([[5.8,15],[5.8,8.4],[11.4,8.4],[11.4,14]],127.9,147.4,"2f5674",10);street.area([at(5.8,8.4),at(11.4,8.4),at(11.4,16),at(5.8,16)],"8f9193",{kind:"plaster",y:147.45});
    run([[12,14],[12,11.5],[35,11.5],[35,5.4],[53.4,5.4],[53.4,26]],F=>F.plane(0,F.L,147.4,152.6,0,{colour:"8d9194",kind:"shutter",dirt:.2}));street.area([at(5.8,8.4),at(53.6,4),at(53.6,26),at(5.8,26)],"9c9d9b",{kind:"plaster",y:147.425});
    // The frames: a leg down to the terrace deck, a beam from its head back to the slab.
    const post={colour:"dcdfe0",kind:"stone",dirt:.12};
    for(const a of [14.95,23.75,32.55]){box(a,4,1.7,1.8,128,153.6,post);box(a,5.8,1.7,19.5,150.3,153.6,post);}
    for(const a of [41.4,53.5])box(a,4,1.6,1.6,147.4,153.6,post);
    run([[14.95,4.4],[53.5,4.4]],F=>{for(const v of [153.2])F.box(18,F.L,v,v+.3,-.3,0,post);for(let u=19.6;u<F.L;u+=1.6)F.box(u,u+.16,147.4,153.2,-.3,-.1,{colour:"c6cacb",kind:"metal"});});
    run([[5.6,14.9],[14.2,14.9]],F=>{F.box(0,F.L,150.3,153.6,-1.7,0,post);});

    // ---- North side: mauve panels with upright stripes of blue glass (2012-10), seen over the hotel. ----
    const NA=front(498.1,-31.3,495.2,-16),NB=front(505.5,-70,498.1,-31.3),NC=front(510.4,-95.4,505.5,-70),mauve={colour:"b3aeb8",kind:"stone",dirt:.15};
    NA.plane(0,NA.L,0,153.6,0,mauve);NB.plane(0,NB.L,0,153.6,0,mauve);NC.plane(0,NC.L,0,109,0,mauve);
    const stripe=(F,a,b,v0,v1)=>pane(F,a,b,v0,v1,"5c82b0",.03);for(const u of [5.5,14.5,20,29.5,35])stripe(NB,u,u+3.1,14,u>33?122:147);for(const u of [2.5,9])stripe(NA,u,u+2.6,14,u>8?112:140);for(const u of [3,11,19])stripe(NC,u,u+3,30,100);
    const NE=front(...at(53.8,3.8),...at(53.8,26.2));NE.plane(0,NE.L,109,113.3,0,{colour:"6f7173",kind:"stone"});
    street.area([at(6,14.9),at(53.8,14.9),at(53.8,26.2),at(0,26.2)],"a2a3a1",{kind:"plaster",y:152.9});
    // East end above the annex.
    sheet(E,41.7,94.3,"3f6788",24);E.plane(17,E.L,41.7,94.3,.05,mauve);

    // ---- The billboard on the roof: a truss 7 m deep, its two long sides one picture each (what it shows changes; ours is our own). ----
    const k=[.1874,-.9823],p0=[487.9,-16.5],p1=[494.9,-16.5],L=55.7,far=p=>[p[0]+k[0]*L,p[1]+k[1]*L],BS=front(...p0,...far(p0)),BN=front(...far(p1),...p1),BW=front(...p1,...p0),BE=front(...far(p0),...far(p1)),steel={colour:"3b3e42",kind:"metal",dirt:.3};
    const picture=(c,w,h)=>{const t=c.createLinearGradient(0,0,w,h);t.addColorStop(0,"#c8553d");t.addColorStop(.25,"#b43a78");t.addColorStop(.7,"#8a3f97");t.addColorStop(1,"#6a4aa6");c.fillStyle=t;c.fillRect(0,0,w,h);c.fillStyle="rgba(255,196,120,.85)";c.beginPath();c.arc(w*.2,h*.48,h*.3,0,7);c.fill();c.lineWidth=h*.09;c.strokeStyle="rgba(250,240,248,.9)";c.beginPath();for(let i=0;i<=60;i++){const x=w*(.34+.6*i/60),y=h*(.5+.24*Math.sin(i*.42));i?c.lineTo(x,y):c.moveTo(x,y);}c.stroke();};
    for(const F of [BS,BN]){F.sign(0,F.L,155.6,168.6,{w:0,deep:.25,ground:"8a3f97",side:"2c2e31",glow:.25,px:22,draw:picture});F.plane(0,F.L,155.6,168.6,-.12,{...steel});F.box(0,F.L,155.4,155.65,-.3,.5,{...steel,skip:"b"});}
    for(const F of [BW,BE]){for(const u of [.15,F.L-.15])F.box(u-.13,u+.13,155.5,168.7,-.2,0,steel);for(let i=0;i<5;i++){const a=155.6+i*2.6;F.box(0,F.L,a,a+.18,-.2,0,steel);strut(F,i%2?0:F.L,a,i%2?F.L:0,a+2.6,.18,-.18,-.02,steel);}F.box(0,F.L,168.5,168.7,-.2,0,steel);}
    street.area([p0,far(p0),far(p1),p1],"4a4d50",{kind:"metal",y:168.65});
    for(let u=3;u<L;u+=7)for(const F of [BS,BN])F.box(u-.3,u+.3,152.9,155.5,-.7,-.1,{...steel,colour:"b7b3ac"});
    BW.pipe([[1,168.7,-.5],[1,170.6,-.5],[.2,171,2.4]],.09,{colour:"8f9294"});

    // ---- The sign box on the corner and the entrance beside it (2020-12, 2022-08). ----
    const C=front(476.5,-16,468.4,-16),CS=front(468.4,-16,469.5,-21.9),CN=front(477.3,-20.3,476.5,-16),M=front(483.5,-19.1,477.3,-20.3),K=front(485.2,-16.1,483,-16.1),KS=front(483,-16.1,483.5,-19.1);
    const pale={colour:"b9c4b6",kind:"metal",dirt:.2},gold={colour:"b7b19b",kind:"metal",dirt:.2};
    // Louvres as one band round the corner: blades from end to end before the frames (2020-11, 2022-08).
    const BAND=[9.8,12],blades=(F,u0,u1,v0,v1,w)=>{F.plane(u0,u1,v0,v1,w-.1,{colour:"33342f",kind:"metal"});const n=Math.round((v1-v0)/.18);for(let i=0;i<n;i++){const v=v0+(v1-v0)*(i+.2)/n;F.box(u0,u1,v,v+.085,w-.09,w+.05,{colour:"9a9c97",kind:"metal",dirt:.2,skip:"b"});}};
    // Curtains of bamboo strips behind the upper glass, two rows of them.
    const bamboo=(F,u0,u1)=>{for(const [a,b] of [[12.65,14.2],[14.25,16.95]])F.plane(u0,u1,a,b,.03,{colour:"cda98a",kind:"curtain",dirt:.1,light:.95});};
    for(const [F,n] of [[C,6],[CS,4],[CN,3]]){
      for(const [a,b,c] of F===CS?[[16.95,17.8,"b9bda6"],[14.2,16.95,"54493c"],[12.6,14.2,"4a4036"],[12,12.6,"a9b498"],[7.35,9.9,"10151c"],[5.95,7.35,"10151c"]]:[[17.1,17.8,0],[14.55,17.1,"d3d1c1"],[12.85,14.55,"cfcdbd"],[11.95,12.85,"c3c3b4"],[7.35,9.9,0],[5.95,7.35,0]]){pane(F,0,F.L,a,b,"33454b");if(c)F.plane(.05,F.L-.05,a+.08,b-.05,.012,{colour:c,kind:"paint",dirt:.2});F.box(0,F.L,b-.05,b+.05,0,.1,{...pale,skip:"b",small:true});}
      F.box(0,F.L,17.75,18.25,-.1,.35,white);F.plane(0,F.L,4.4,5.95,.02,{colour:"b9cbbb",kind:"paint",dirt:.15});
      for(let i=0;i<=n;i++){const u=F.L*i/n;F.box(Math.max(0,u-.05),Math.min(F.L,u+.05),4.4,17.8,0,.16,{...pale,skip:"b"});}blades(F,0,F.L,...BAND,.26);if(F===CS){bamboo(F,2.95,F.L-.05);F.box(.45,1.15,12.65,16.95,.01,.05,{colour:"d6d2c4",kind:"plaster"});}flat(F,0,F.L,4.4,-2.6,0,{colour:"c8c6bf",light:.8});}
    // The two parts of its name: a thin silver script with a wide arc over it, and red capitals.
    C.sign(.7,3.7,9.7,13.2,{w:.36,deep:.08,ground:null,glow:.12,px:120,draw:(c,w,h)=>{c.strokeStyle="#c9ced0";c.lineCap="round";c.lineWidth=h*.022;c.beginPath();c.ellipse(w*.62,h*.34,w*.42,h*.28,-.35,Math.PI*.95,Math.PI*1.98);c.stroke();letter(c,w,h,["The",.56,.70,.42,"#c9ced0",{serif:true,italic:true,weight:400}]);}});
    C.sign(3.5,7.2,9.95,11.8,{w:.36,deep:.1,ground:null,glow:.35,px:120,lines:[["ONE",.5,.54,1.02,"#d8325c",{latin:true,weight:400,fit:1}]]});
    {const o={colour:"cbbf9f",kind:"metal",dirt:.2},G=front(476.8,-18.2,468.8,-18.2),g=G.shop(.4,7.6,{top:3.5,type:"glass",panes:4,frame:"b3a273",room:"e4dcc8",sells:"wear",goods:.5,inside:3.4});G.wall(0,G.L,0,4.4,[g],o);G.box(0,G.L,3.55,4.3,0,.12,{colour:"b5a67f",kind:"slats"});for(const u of [.1,C.L-.35])C.box(u,u+.28,0,4.4,-.3,0,pale);}
    // Bay between box and stone: glass, a louvre, and over the doors a white panel with the name in it (2022-08).
    pane(M,0,M.L,9,18.2,"3c5560");M.plane(.1,M.L-.1,11.5,16.1,.012,{colour:"cfcdbd",kind:"paint",dirt:.2});bars(M,0,M.L,9,18.2,1.55,[11.4,13.8,16.2],"b9c4b6");M.plane(0,M.L,7.3,9,.02,{colour:"55585a",kind:"shutter"});M.box(0,M.L,17.75,18.25,0,.3,white);
    M.box(0,M.L,4,4.4,-.2,2.9,{colour:"c9ccc9",kind:"metal"});M.sign(.7,5.8,4.55,7.25,{w:2.2,deep:.2,ground:"f1f1ee",side:"c9ccc9",glow:.3,px:80,draw:(c,w,h)=>{for(let i=0;i<9;i++){c.fillStyle=["#d8a0a8","#a8bfa0","#c9b48c","#a9b7cc"][i%4];c.beginPath();c.arc(w*(.1+.1*i),h*(.78+.08*(i%2)),h*.05,0,7);c.fill();}letter(c,w,h,["The",.27,.36,.42,"#8a8d90",{serif:true,italic:true,weight:400}]);letter(c,w,h,["ONE",.63,.38,.40,"#d8325c",{latin:true,weight:400}]);}});
    {const g=M.shop(.3,6,{top:3.9,type:"open",room:"d8d2c6",goods:0,inside:1.4,floor:"a9a49a"});M.wall(0,M.L,0,7.3,[g],{colour:"8f9694",kind:"metal"});M.plane(0,M.L,0,3.9,-1.7,{colour:"5b5650",kind:"room",light:.8});}
    for(const F of [K,KS]){F.plane(0,F.L,0,18.2,0,tan);F.box(0,F.L,17.9,18.25,-.1,.1,white);}KS.plane(.3,KS.L-.3,9,12,.02,{colour:"8d8478",kind:"shutter"});KS.box(.3,KS.L-.3,4.8,8.6,0,.08,{colour:"5f7f8c",kind:"glass"});
    // South wall on Granville Road: the pale-framed front of the lower floors, 21.5 m long.
    {const u1=21.5,o={...gold,skip:"b"},LIT=13;pane(S,LIT,u1,12.6,18.05,"3a352c",.02);S.plane(0,4.1,4.4,9.8,.02,{colour:"10151c",kind:"paint"});pane(S,4.1,u1,4.4,9.8,"181c20",.02);
      S.plane(0,u1,12,12.6,.1,{colour:"a9b498",kind:"paint",dirt:.2});bamboo(S,0,LIT);S.plane(2.66,4.06,12.6,16.95,.05,{colour:"b5b38e",kind:"paint",dirt:.15});S.plane(0,4.1,16.95,18.05,.05,{colour:"b5b99c",kind:"paint",dirt:.15});blades(S,4.1,LIT,16.95,18.05,.16);blades(S,0,u1,...BAND,.26);
      for(let i=0;i<9;i++)S.box(LIT+.5+i*.92,LIT+.62+i*.92,16.2+.5*(i%2),16.28+.5*(i%2),.03,.05,{colour:"fff0cf",kind:"lamp",small:true});
      for(const [a,b,list] of [[4.4,9.8,[4.4,6.9]],[12,18.1,[12,12.6,14.2,16.95,18.05]]]){for(let u=1.18;u<=u1;u+=STEP)S.box(u-.05,u+.05,a,b,.05,.34,o);for(const v of list)S.box(0,u1,v-.045,v+.045,.05,.2,o);}
      // The name runs from the corner box on to this wall: both stand in one line.
      CS.sign(1.88,8,7.15,8.65,{w:.1,deep:.05,ground:null,glow:.3,lines:[["BEAUTY BAZAAR",.5,.5,.62,"#e9e6dd",LATIN]]});CS.sign(3.7,6.2,5.98,6.45,{w:.1,deep:.05,ground:null,glow:.3,lines:[["HARVEY NICHOLS",.5,.5,.86,"#e9e6dd",LATIN]]});
      for(const [c,u] of [["鮨",1.75],["千",4.7],["寿",7.4]])S.sign(u-.6,u+.6,14.1,15.6,{w:.36,deep:.08,ground:null,glow:.45,lines:[[c,.5,.5,.92,"#fbf3dc",{kai:true}]]});
      // Lit pictures behind the lower glass; they change, so these are our own.
      [["b3202c","e9dfd2"],["d8c6b2","b98b72"],["b3202c","d9b06a"],["cfc8c0","6d3b46"]].forEach(([g,c],i)=>{const u=4.2+i*4.4;S.sign(u,u+2.75,5.3,9.6,{w:.045,deep:.02,ground:g,glow:.55,px:26,draw:(x,w,h)=>{x.fillStyle="#f1ebe2";x.fillRect(0,0,w,h*.2);x.fillStyle="#"+c;x.beginPath();x.ellipse(w*.52,h*.58,w*(i%2?.3:.22),h*.24,.3,0,7);x.fill();x.fillStyle="rgba(255,255,255,.35)";x.fillRect(w*.2,h*.84,w*.6,h*.05);}});});
      // Shops with a floor to walk on: shelves standing off the back wall, goods on them, a low table in the middle. 推斷：貨品沒有照片。
      const stocked=(a,b)=>{const top=3.5,z=-.22,back=z-2.4,hole=S.shop(a,b,{top,type:"glass",frame:"2b2c2d",room:"d9cdb8",goods:0,inside:1.5}),f=(p,q,v,h,w0,w1,c,x={})=>S.box(p,q,v,v+h,w0,w1,{colour:c,kind:"paint",small:true,skip:"bu",light:.85,...x}),tones=pick([["e8e2d6","cbbfae","8f8272"],["2e2d2e","6b6764","d8d2c8"],["efe9e0","c9a9a0","8c5d5a"]]);
        const wall=z-1.5;for(let k=0;k<4;k++){const v=.55+k*.62;f(a+.15,b-.15,v,.035,wall+.02,wall+.42,"f0e8d8");for(let u=a+.25;u<b-.4;){const wide=.16+.3*rand(),h=.16+.28*rand();if(rand()<.82)f(u,u+wide,v+.035,h,wall+.06,wall+.2+.18*rand(),pick(tones));u+=wide+.04+.1*rand();}}
        const m=(a+b)/2;f(m-.75,m+.75,.02,.74,z-.95,z-.4,"8b6a4a");for(let i=0;i<5;i++)f(m-.65+i*.27,m-.45+i*.27,.76,.08+.16*rand(),z-.85,z-.55,pick(tones));return hole;};
      const shops=range(4,i=>stocked(1.4+i*5.1,5.7+i*5.1));S.wall(0,u1,0,4.4,shops,{colour:"3a3b3b",kind:"metal"});S.box(0,u1,3.7,4.35,0,.4,gold);
      sheet(S,4.4,18.2,"223a58",6,{u0:u1});S.plane(u1,S.L,9,10.6,.04,{colour:"5a5d60",kind:"shutter"});const more=range(6,i=>i===3?S.shop(u1+.6+i*5.2,u1+4.9+i*5.2,{top:3.5,type:"shutter"}):stocked(u1+.6+i*5.2,u1+4.9+i*5.2));S.wall(u1,S.L,0,4.4,more,{colour:"b9b3a6",kind:"stone"});S.box(u1,S.L,3.75,4.4,0,.3,{colour:"8f9294",kind:"metal"});}
    // The annex on Carnarvon Road (2017-11, 2025-07): mosaic over a glass bay, a tan wall with advertisement cloths.
    {const Q=front(485.1,-100.4,488.7,-122.9),V=front(488.7,-122.9,495.1,-121.7),Y=front(495.4,-122.9,514.8,-119.3),Z=front(514.8,-119.3,510.4,-95.4),steps=[41.4,39.2,37,34.8,32.6,30.4,28.2,26,23.8,21.6,19.4];
      for(const F of [Q,V]){mosaic(F,south.slice(3,13).map(r=>r.replace(/BBB/g,"BGW")),steps,1.2);F.box(0,F.L,41.2,41.75,-.2,.2,white);F.box(0,F.L,19,19.4,0,.7,white);sheet(F,13.2,19,"6d8583",3);F.box(0,F.L,12.8,13.2,0,.7,white);F.plane(0,F.L,11,12.8,.02,{colour:"4a4d4d",kind:"shutter"});sheet(F,4.4,11,"4d5e5f",4);F.box(0,F.L,3.9,4.4,0,.3,pale);}
      const q=range(4,i=>Q.shop(.6+i*5.5,5.2+i*5.5,{top:3.5,type:"glass",frame:"2b2c2d",room:"ddd2bd",sells:"wear",goods:.5}));Q.wall(0,Q.L,0,3.9,q,{colour:"3d3f3f",kind:"metal"});V.wall(0,V.L,0,3.9,[V.shop(.9,5.6,{top:3.3,type:"open",room:"e3cfae",goods:0,inside:1.2})],{colour:"4c5355",kind:"metal"});V.sign(1.2,5.3,3.35,4.35,{w:.3,deep:.08,ground:null,glow:.4,lines:[["The",.26,.5,.7,"#d9dcdd",{serif:true,italic:true,weight:400}],["ONE",.66,.54,.8,"#d8325c",{latin:true,weight:400}]]});
      Y.plane(0,Y.L,0,41.7,0,tan);Z.plane(0,Z.L,0,41.7,0,tan);Y.box(0,1.6,0,41.7,0,.1,{colour:"9fb3b0",kind:"glass"});for(const [u,cs] of [[2.2,["d9cfe0","6d4a90","2b2540","e6c7a0","cfd9d2","df6a2c"]],[8,["3d2a63","8d6ab0","d9d4e6","c9a15a","5a7f4a","eceae4"]],[13.6,["b23a4e","e9e2d4","7a2b30","dcd6c4","3c2a26","f0dca8"]]])cs.forEach((c,i)=>Y.box(u,u+5.4,8+i*5.2,13+i*5.2,0,.08,{colour:c,kind:"paint",dirt:.15,skip:"b"}));}
    for(const F of [W,S,C,N1,M])F.foot(1.2);
  }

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
