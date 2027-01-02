// 高架步行層：紅磡繞道旁的行人路、掛在暢運道高架橋底的過路行人道、香港體育館平台的邊牆和北面、都會海逸酒店前的梯和天橋。
// 走線：OpenStreetMap。高度：地政總署高程點（平台 13.7、暢運道橋面 13.4 至 14.7、繞道 16 至 17 米，主水平基準上），街面取 4.2 米。
// 顏色：2022-09、2023-08、2026-07、2026-10 的照片（studio/districts/east-tst.md）。推斷：各行人道的闊度、橋底行人道的高度（讓出 5.3 米車路淨高）、酒店天橋的高度。
(window.HK_EAST_SIDES??={}).decks={make({front,street}){
  const at=(p,q)=>front(p[0],-p[1],q[0],-q[1]),mix=(a,b,t)=>a+(b-a)*t,far=(p,q)=>Math.hypot(q[0]-p[0],q[1]-p[1]);
  const solid=(F,q,w0,w1,o)=>window.HK_EAST_SOLID(street,F,q,w0,w1,o);
  const T=window.THREE,level=(ring,y,o)=>{for(const f of T.ShapeUtils.triangulateShape(ring.map(p=>new T.Vector2(...p)),[]))street.tilt(f.map(k=>[ring[k][0],-ring[k][1],y]),o,[0,1,0]);};
  // A raised walk along [x,z,y] points: slab, both edges and a rail. `half` may differ on the two sides ([left, right] of the walking direction).
  // open: stretches [from,to,side] without an edge where something joins; roof: height of a thin roof over the floor.
  const walk=(pts,half,{deep=.4,floor="aaa79b",side="c2beb2",rail="5b6560",high=1.1,wall=0,open=[],roof=0,cover="9aa0a8",posts=[],ends=[1,1]}={})=>{
    const [l,r]=Array.isArray(half)?half:[half,half];let run=0;
    pts.slice(1).forEach((q,i)=>{const p=pts[i],F=at(p,q),L=F.L,a=i?-.25:0,b=i<pts.length-2?L+.25:L,y=u=>mix(p[2],q[2],u/L),s0=run;run+=L;
      const plate=(y0,y1,w0,w1,m)=>solid(F,[[a,y(a)+y0],[b,y(b)+y0],[b,y(b)+y1],[a,y(a)+y1]],w0,w1,m);
      plate(-deep,0,-l,r,{colour:floor,kind:"stone",dirt:.5});
      for(const [k,w] of [[-1,-l],[1,r]]){if(open.some(([u,v,s])=>s===k&&u<=s0&&v>=s0+L))continue;const w0=k<0?w-.12:w,w1=k<0?w:w+.12;
        plate(-deep-.1,wall||.12,w0,w1,{colour:side,kind:"stone",dirt:.6});
        if(high>wall){plate(high-.06,high,w0+.02,w1-.02,{colour:rail,kind:"metal",small:true});for(let u=.1;u<L;u+=.75)F.box(u-.02,u+.02,y(u)+(wall||.1),y(u)+high-.05,w0+.03,w1-.03,{colour:rail,kind:"metal",skip:"b",small:true});}}
      if(roof)plate(roof,roof+.16,-l-.35,r+.35,{colour:cover,kind:"metal",dirt:.3});});
    for(const [x,z,y,top] of posts){const F=at([x-.3,z],[x+.3,z]);F.pipe([[.3,0,0],[.3,(top??y)-deep,0]],.45,{colour:"bdb9ad",kind:"stone",sides:12});}
    [0,1].forEach(e=>{if(!ends[e])return;const [p,q]=e?[pts.at(-1),pts.at(-2)]:[pts[0],pts[1]],n=far(p,q),x=-(q[1]-p[1])/n,z=(q[0]-p[0])/n,[m,o]=e?[r,l]:[l,r],F=at([p[0]-x*m,p[1]-z*m],[p[0]+x*o,p[1]+z*o]);F.box(0,F.L,p[2],p[2]+high,-.06,.06,{colour:side,kind:"stone",dirt:.5,skip:"b"});});
  };
  // Beside the bypass: from the pavement of Salisbury Road up to the level of the bypass, on its landward side, as far as Hung Hom (2022-09: pale concrete, dark green leaning bars).
  walk([[-12,30,0],[30,-6,3.7],[66,-39,7],[90,-57,8.8],[105,-61,9.8],[115,-62,10.5],[160,-67,13.2],[202,-71,13.3],[218,-73,13.2],[236,-76,13],[262,-82,12.7],[278,-87,12.6],[300,-94.3,12.5],[336.5,-111,12.2],[341,-112.6,12.2],[367,-120,12.8],[400,-135,15],[449,-160,15]],[2.4,1.7],
    {floor:"b9b09a",side:"b7b2a3",rail:"2f4a3e",open:[[300,420,-1]].map(()=>[342,352,-1]),ends:[0,0],posts:[[30,-6,3.7],[52,-26.2,5.7],[78,-48,7.9],[98,-59.1,9.3],[126,-63.2,11.2],[152,-66.1,12.9],[178,-68.8,13.2],[204,-71.2,13.3],[230,-75,13],[256,-80.6,12.8],[282,-88.3,12.6],[308,-98,12.5],[330,-108,12.3],[356,-117,12.6],[382,-127,13.8],[406,-138,15],[428,-149,15]]});
  // Under Cheong Wan Road from the university side to Hong Chong Road, hung below the viaduct, which is its roof (2023-08, 2026-05).
  const Y=5.6,UNDER={floor:"9a9b97",side:"5f93b0",rail:"c9ccca",high:1.35};
  walk([[118.6,-385.8,Y],[115.6,-386.1,Y],[113.4,-386.2,Y],[108.8,-386.6,Y],[107,-386.8,Y],[104.2,-387,Y],[32,-394,Y],[9,-396,Y],[-5,-397,Y],[-9,-415,Y],[-14,-427,Y],[-20,-439,Y]],1.8,{...UNDER,open:[[-.1,3.1,1],[5.1,9.9,1],[11.5,14.6,1]],posts:[[113,-386.2,Y],[28,-394.4,Y],[-7,-406,Y],[-16,-431,Y]]});
  walk([[9,-394.3,Y],[7.4,-383,Y]],2,{...UNDER,ends:[0,0]});
  // Its eastern end comes down on the island of the bus stops (OpenStreetMap: an incline, an escalator and a lift; the roofs from above, 2025-02-17): a deck with stairs under a roof that
  // falls with them into the long flat canopy over the queue, beside it an escalator under a curved cream canopy, and a lift. Heights of roofs and the flights are inferred.
  {const STEEL={colour:"a7acab",kind:"metal",dirt:.55},PALE={colour:"b4b9b4",kind:"metal",dirt:.85},CREAM={colour:"c9bfa9",kind:"plaster",dirt:.7},POST={colour:"9fa5a4",kind:"metal",dirt:.45,sides:8},BLUE={colour:UNDER.side,kind:"stone",dirt:.55};
    walk([[111.1,-387.9,Y],[111.8,-395,Y]],2.2,{...UNDER,ends:[0,0],posts:[[111.7,-393.6,Y]]});
    const S=at([111.8,-395],[112.9,-407.2]),L=S.L,n=16,go=(L-1.6)/2/n,h=Y/2/n;
    for(let i=0;i<2*n;i++){const u=i*go+(i>=n?1.6:0),y=Y-(i+1)*h,end=i===n-1?u+go+1.6:u+go;S.box(u,end,Math.max(0,y-.28),y,-1.6,1.6,{colour:i%2?"8f8d86":"999790",kind:"stone",dirt:.55,skip:""});S.box(u,u+.05,y,y+.006,-1.6,1.6,{colour:"c7a43a",kind:"paint",dirt:.4,skip:"b"});}
    const m=(L-1.6)/2,FALL=[[0,Y],[m,Y/2],[m+1.6,Y/2],[L,0]];
    for(const w of [-1.72,1.6])FALL.slice(1).forEach(([b,q],i)=>{const [a,p]=FALL[i];solid(S,[[a,Math.max(0,p-.45)],[b,Math.max(0,q-.45)],[b,q+.35],[a,p+.35]],w,w+.12,BLUE);});
    for(const w of [-1.66,0,1.66])for(const v of w?[.7,1.1]:[.55,.95])S.pipe(FALL.map(([u,y])=>[u,y+v,w]),.03,{colour:UNDER.rail,kind:"metal",sides:6});
    for(const w of [-1.66,1.66])for(let u=.1;u<L;u+=1.1){const k=FALL.findIndex(([b])=>b>u),[a,p]=FALL[k-1],[b,q]=FALL[k],y=mix(p,q,(u-a)/(b-a));S.box(u-.02,u+.02,y+.3,y+1.1,w-.02,w+.02,{colour:UNDER.rail,kind:"metal",small:true});}
    S.box(-.2,L+.3,0,.02,-1.72,1.72,{colour:"86847d",kind:"stone",dirt:.6,skip:"u"});
    for(const [u,y] of [[m+.8,Y/2]])for(const w of [-1.3,1.3])S.pipe([[u,0,w],[u,y-.28,w]],.14,POST);
    // Roofs: bluish and high over the deck, falling over the stairs, then flat and pale, stained, along the whole island.
    const UP=at([111.3,-389.6],[111.9,-397]);UP.box(0,UP.L,Y+2.8,Y+3,-2.9,2.9,{colour:"8fa3a9",kind:"metal",dirt:.7,skip:""});for(const u of [.5,UP.L-.3])for(const w of [-2.5,2.5])UP.pipe([[u,u<1?Y:0,w],[u,Y+2.8,w]],.1,POST);
    const DOWN=at([111.9,-397],[112.7,-409]);solid(DOWN,[[0,Y+2.8],[DOWN.L,3.5],[DOWN.L,3.72],[0,Y+3]],-3,3,PALE);
    const LINE=[[112.7,-409],[113.3,-427],[114.5,-440],[116,-460],[118.6,-480],[124.3,-497],[128,-509],[132,-520]];
    LINE.slice(1).forEach((q,i)=>{const p=LINE[i],F=at(p,q),e=i<LINE.length-2?.35:0;F.box(i?-.35:0,F.L+e,3.5+i%2*.004,3.72+i%2*.004,-3.05,3.05,{...PALE,skip:""});F.box(0,F.L,3.34,3.5,-3.05,-2.9,{...STEEL,skip:"b"});F.box(0,F.L,3.34,3.5,2.9,3.05,{...STEEL,skip:"b"});
      for(let k=0,c=Math.max(1,Math.round(F.L/7));k<c;k++){const u=(k+.5)*F.L/c;for(const w of [-2.2,2.2])F.pipe([[u,0,w],[u,3.3,w]],.09,POST);F.box(u-.08,u+.08,3.28,3.5,-2.9,2.9,{...STEEL,skip:"u"});F.box(u-1.2,u+1.2,3.42,3.5,-.09,.09,{colour:"e9ebe4",kind:"lamp",skip:"u"});}});
    // The escalator: a short deck, solid sides, black hand rails, dark steps.
    walk([[117,-387.6,Y],[118,-400,Y]],1.2,{...UNDER,ends:[0,0],posts:[[117.7,-397,Y]]});
    const E=at([118,-400],[118.5,-412]),run=E.L,slope=u=>Y*(1-u/run);solid(E,[[0,Y-.5],[run,-.02],[run,.06],[0,Y+.02]].map(([u,v])=>[u,Math.max(0,v)]),-.52,.52,{colour:"3b3d3f",kind:"grille",dirt:.4});
    for(const w of [-.86,.54]){solid(E,[[0,Y-.9],[run-1.6,0],[run+.9,0],[run+.9,.85],[run,.9],[0,Y+.95]],w,w+.32,{colour:"aeb3b3",kind:"metal",dirt:.5});E.pipe([[-.9,Y+.98,w+.16],[0,Y+1,w+.16],[run,.96,w+.16],[run+.9,.9,w+.16]],.05,{colour:"1c1d1e",kind:"rubber",sides:6});}
    for(let u=.4;u<run;u+=.8)E.box(u,u+.05,slope(u)+.01,slope(u)+.05,-.52,.52,{colour:"c7a43a",kind:"paint",skip:"u"});
    const ARCH=[[117.4,-391.4,Y+2.7],[117.9,-400,Y+2.7],[118.15,-405,Y+.9],[118.2,-411.5,4],[118,-416.5,3.95],[117.1,-420.5,3.95],[115.8,-424,3.95]],W=1.5,C=6;
    const side=i=>{const a=ARCH[Math.max(0,i-1)],b=ARCH[Math.min(ARCH.length-1,i+1)],l=far(a,b);return [-(b[1]-a[1])/l,(b[0]-a[0])/l];},arc=(i,c)=>{const [x,z,y]=ARCH[i],[nx,nz]=side(i),t=-1+2*c/C;return [x+nx*W*t,-(z+nz*W*t),y+.5*(1-t*t)];};
    for(let i=1;i<ARCH.length;i++)for(let c=0;c<C;c++){const q=[arc(i-1,c),arc(i-1,c+1),arc(i,c+1),arc(i,c)],t=-1+2*(c+.5)/C,[nx,nz]=side(i);street.tilt(q,CREAM,[nx*t*.6,1,nz*t*.6]);street.tilt(q.map(([x,y,v])=>[x,y,v-.05]),{...CREAM,colour:"b3aa97"},[-nx*t*.6,-1,-nz*t*.6]);}
    ARCH.slice(0,-1).forEach(([x,z,y],i)=>{if(!i)return;const [nx,nz]=side(i);for(const t of [-1,1]){const p=[x+nx*1.38*t,z+nz*1.38*t],F=at([p[0]-.3,p[1]],[p[0]+.3,p[1]]);F.pipe([[.3,0,0],[.3,y+.05,0]],.07,POST);}});
    // The lift: a shaft of pale panels with glass towards the deck, a flat tan roof over it and its link.
    walk([[105.6,-387.9,Y],[106.5,-395.2,Y]],1.25,{...UNDER,ends:[0,0]});
    const X=at([105,-395.2],[108.3,-395.5]),T0={colour:"b9b3a4",kind:"panel",dirt:.5};X.box(0,X.L,0,8.5,-4.2,0,{...T0,skip:"u"});X.box(.85,2.45,Y,Y+2.2,0,.03,{colour:"4e5b60",kind:"glass",skip:"b"});X.box(1.63,1.67,Y,Y+2.2,.03,.05,{...STEEL,skip:"b"});X.box(-.3,X.L+.3,8.5,8.72,-7,1,{colour:"b3a78d",kind:"metal",dirt:.7,skip:""});
    const B=at([108.3,-399.7],[105,-399.4]);B.box(.85,2.45,0,2.2,0,.03,{colour:"4e5b60",kind:"glass",skip:"bu"});B.box(1.63,1.67,0,2.2,.03,.05,{...STEEL,skip:"bu"});for(const u of [.2,B.L-.2])B.pipe([[u,0,2.5],[u,8.5,2.5]],.09,POST);}
  // The podium of the Coliseum: its walls. The floor inside this outline belongs to the landmark (coliseum), whose piazza lies on top of them at 13.7 metres.
  const POD=9.5,RING=[[136,-379],[207,-377.4],[306.5,-371.7],[318,-371],[341,-350.4],[348.8,-350],[348.8,-273],[340,-273],[344,-258],[345,-218],[264,-225.9],[153.4,-235.2],[122.2,-238.8]];
  RING.forEach((p,i)=>{const F=at(RING[(i+1)%RING.length],p);F.box(-.02,F.L+.02,0,POD-.12,-.5,-.06,{colour:"b9b3a6",kind:"stone",dirt:.3,skip:"b"});F.box(0,F.L,POD-1.1,POD-.5,-.06,.06,{colour:"a59f92",kind:"stone",dirt:.7});for(let u=6;u<F.L-2;u+=12)F.box(u-.06,u+.06,0,POD-1.1,-.06,.01,{colour:"8d877b",kind:"stone",dirt:.6});});
  // Between the podium and the deck of the station: plain floor below the roads, which lie on it.
  level([[133,-393],[349,-393],[349,-350],[341,-350.4],[318,-371],[306.5,-371.7],[207,-377.4],[136,-379]],POD-.06,{colour:"a9a59b",kind:"stone",dirt:.5});
  // In front of the Metropolis hotel: covered stairs from the podium up to a bridge into its shops (2026-10: flat metal roof stepping up with the stairs, green glass).
  {const T=14,G={floor:"9a9a94",side:"a3a8ae",rail:"8fb0ab",cover:"9aa0a8",roof:2.8},n=28,F=at([332.6,-256.5],[332.6,-271]),h=(T-POD)/n,d=F.L/n;
    for(let i=0;i<n;i++)F.box(i*d,F.L,POD+i*h,POD+(i+1)*h,-2.2,2.2,{colour:i%2?"a19e95":"aaa79d",kind:"stone",dirt:.5,skip:"bv"});
    for(const w of [-2.3,2.2])solid(F,[[0,POD-.2],[F.L,T-.2],[F.L,T+1.1],[0,POD+1.1]],w,w+.1,{colour:"8fb0ab",kind:"glass",dirt:.3});
    for(const [a,b,y] of [[-.5,5.2,POD+4],[4.9,10.2,POD+5.6],[9.9,F.L+.4,T+2.8]])F.box(a,b,y,y+.18,-2.7,2.7,{colour:"9aa0a8",kind:"metal",dirt:.3});
    for(const u of [1,5,10])for(const w of [-2.3,2.3])F.pipe([[u,POD+(T-POD)*u/F.L,w],[u,POD+(u<5?4:u<10?5.6:7.3),w]],.09,{colour:"b9bdc3",kind:"metal",sides:8});
    walk([[332.6,-271,T],[332.8,-288,T],[353.5,-309.5,T]],2.2,{...G,ends:[0,0],posts:[[332.7,-286,T]]});}
}};
