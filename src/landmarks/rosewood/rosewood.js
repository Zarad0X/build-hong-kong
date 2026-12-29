// Rosewood Hong Kong and K11 ATELIER · the tower of Victoria Dockside, 18 Salisbury Road, Tsim Sha Tsui
//
// Metres; y = 0 is the harbour promenade. +Z looks at the harbour, -Z is Salisbury Road, -X touches K11 MUSEA (x = -16.6).
// Outlines of tower and podium: Lands Department building records 16074405 and 16074404. Tops of the tiers, storeys, bays and
// plant floors were measured on four photographs whose cameras were solved together: studio/landmarks/rosewood.md.
window.buildRosewood=detail=>{
  const T=window.THREE,far=detail==="map",root=new T.Group(),hk=window.makeHKFinishes(root,detail),rnd=hk.rng(668219664);
  const group=name=>{const g=new T.Group();g.name="rosewood_"+name;root.add(g);return g;};
  const tower=group("tower"),podium=group("podium"),court=group("court");
  const std=(color,roughness=.8,metalness=0,more={})=>new T.MeshStandardMaterial({color,roughness,metalness,...more});

  // ---- one mesh per material: polygons are gathered here and built at the end
  const sheets=new Map();
  function face(parent,material,points,uv){
    const key=parent.name+material.uuid;
    if(!sheets.has(key))sheets.set(key,{parent,material,p:[],uv:[]});
    const s=sheets.get(key),[a,b]=points,d=[b[0]-a[0],b[2]-a[2]],l=Math.hypot(...d)||1;
    for(let i=1;i<points.length-1;i++)for(const n of [0,i,i+1]){const q=points[n];s.p.push(...q);s.uv.push(...(uv?uv[n]:[((q[0]-a[0])*d[0]+(q[2]-a[2])*d[1])/l,q[1]]));}
  }
  function block(parent,m,x0,x1,y0,y1,z0,z1,skip=""){
    const f=(k,...q)=>skip.includes(k)||face(parent,m,q);
    f("f",[x0,y0,z1],[x1,y0,z1],[x1,y1,z1],[x0,y1,z1]);f("b",[x1,y0,z0],[x0,y0,z0],[x0,y1,z0],[x1,y1,z0]);
    f("w",[x0,y0,z0],[x0,y0,z1],[x0,y1,z1],[x0,y1,z0]);f("e",[x1,y0,z1],[x1,y0,z0],[x1,y1,z0],[x1,y1,z1]);
    f("t",[x0,y1,z1],[x1,y1,z1],[x1,y1,z0],[x0,y1,z0]);f("u",[x0,y0,z0],[x1,y0,z0],[x1,y0,z1],[x0,y0,z1]);
  }
  // A wall from p to q, left to right as seen from outside: at(t,y,d) is t metres from the left, d metres out.
  function wall(p,q){
    const L=Math.hypot(q[0]-p[0],q[1]-p[1]),u=[(q[0]-p[0])/L,(q[1]-p[1])/L],n=[-u[1],u[0]];
    const at=(t,y,d=0)=>[p[0]+u[0]*t+n[0]*d,y,p[1]+u[1]*t+n[1]*d];
    return {L,u,n,at,turn:Math.atan2(n[0],n[1]),
      pane(g,m,a,b,y0,y1,d=0,uv){if(b>a&&y1>y0)face(g,m,[at(a,y0,d),at(b,y0,d),at(b,y1,d),at(a,y1,d)],uv);},
      side(g,m,t,y0,y1,d0,d1,right){const q=[at(t,y0,d0),at(t,y0,d1),at(t,y1,d1),at(t,y1,d0)];face(g,m,right?q.reverse():q);},
      lid(g,m,a,b,y,d0,d1,up=true){const q=[at(a,y,d1),at(b,y,d1),at(b,y,d0),at(a,y,d0)];face(g,m,up?q:q.reverse());},
      // a bar on the wall from d0 out to d1; ends: its two ends, lids: top and underside
      bar(g,m,a,b,y0,y1,d0,d1,ends=true,lids=true){
        this.pane(g,m,a,b,y0,y1,d1);
        if(ends){this.side(g,m,a,y0,y1,d0,d1);this.side(g,m,b,y0,y1,d0,d1,true);}
        if(lids){this.lid(g,m,a,b,y1,d0,d1);this.lid(g,m,a,b,y0,d0,d1,false);}
      }};
  }
  // A flat polygon of [x,z] corners, whichever way round they are given.
  const flat=(g,m,pts,y,up=true)=>{for(const t of T.ShapeUtils.triangulateShape(pts.map(p=>new T.Vector2(p[0],-p[1])),[])){
    const h=i=>Array.isArray(y)?y[i]:y,q=t.map(i=>[pts[i][0],h(i),pts[i][1]]),v=(q[1][0]-q[0][0])*(q[2][2]-q[0][2])-(q[1][2]-q[0][2])*(q[2][0]-q[0][0]);face(g,m,(v<0)===up?q:q.reverse(),((v<0)===up?t:[...t].reverse()).map(i=>pts[i]));}};
  const rect=(x0,x1,z0,z1)=>[[x0,z1],[x1,z1],[x1,z0],[x0,z0]];

  // ---- materials: colours read off the photographs named in the note
  const clad=window.HK_PROPS.cladding({hk,across:70,roofs:30,seed:"rosewood"}),E_={across:220,roofs:18},S_={across:900,roofs:12},W_={across:90,roofs:45},N_={across:120,roofs:40};
  const rooms=far?null:window.HK_PROPS.rooms({hk,seed:"rosewood"});
  const ROOM={office:{cell:[5.5,4.1],lit:.12,hang:[.1,.1,.4,.05],slats:.4,mirror:.02,glass:[.5,.52,.55],city:true,lamp:[.87,.93,1]},corner:{cell:[3.6,3.43],lit:.1,power:.1,hang:[.15,.2,.05,.1],cloth:[[.5,.48,.45],[.46,.44,.41],[.54,.51,.47],[.48,.46,.44]],mirror:.02,glass:[.62,.64,.68],city:true,lamp:[1,.8,.55]},hotel:{cell:[5.5,3.43],lit:.05,hang:[.4,.34,.04,.22],cloth:[[.56,.54,.5],[.5,.48,.46],[.6,.57,.53],[.52,.51,.49]],mirror:.02,glass:[.5,.51,.54],city:true,lamp:[1,.8,.55]}};
  const pane=(color,sky,up,town,mirror,o,kind)=>clad.glass(kind&&rooms?(m=>(rooms(m,kind==="corner"?"hotel":kind,ROOM[kind]),m))(std(color,.1,.1)):std(color,.1,.1),{sky,up,town,mirror,pane:[2.56,3.43],at:[0,.7],joint:0,tilt:.22,bow:.12,...o});
  const metal=(color,sky,town,more={})=>clad.metal(std(color,.5,.2),{sky,town,matte:.6,vary:.05,panel:[2.4,3.4],joint:8,line:"#17181a",...more});
  const stone=(color,size,joint,more={})=>clad.tile(std(color,.8),{color,grout:"#8d877d",size,joint,bond:.5,vary:.05,gloss:.03,relief:far?0:.4,...more});
  const M={
    rib:clad.tile(std("#c8bfb2",.7),{color:"#c8bfb2",grout:"#8f897f",size:[1300,1710],joint:far?0:12,bond:0,vary:.05,gloss:.05}),
    glassE:pane("#171b23","#98a2b3","#71829b","#2d313b",.5,E_,"hotel"),glassS:pane("#161b21","#7f94a8","#55708c","#23282e",.5,S_,"hotel"),
    glassW:pane("#14191d","#6f8798","#4a6a86","#24292c",.45,W_,"hotel"),glassN:pane("#181c24","#94a3b7","#738aa7","#2b303a",.52,N_,"hotel"),
    glassP:pane("#101215","#626a75","#434c57","#1b1d21",.32,E_,"hotel"),teal:pane("#40585d","#8fa6ac","#6f8d99","#46585c",.32,S_),
    spand:pane("#2b2c31","#96989f","#767c87","#3b3b42",.42,E_),
    screen:pane("#262c34","#97a2ae","#74869a","#373f49",.45,{...E_,pane:[1.3,4.4]}),
    strip:pane("#14161a","#666f7a","#465362","#1f2226",.34,{...S_,pane:[1.25,3.43],tilt:.07},"corner"),
    post:metal("#26282d","#4a4e56","#1d1e21"),slot:metal("#15161a","#2d2f34","#101113",{ribs:{pitch:120,width:60,depth:60,run:"along",behind:.3}}),
    thin:metal("#5e5f63","#77797e","#47484b"),blade:metal("#8f8e8b","#aaa9a6","#6f6e6b"),fin:metal("#cfcbc4","#e0dcd5","#a6a29a"),
    stone:stone("#c9c1b5",[1500,900],far?0:10),cream:stone("#d0c8bb",[1500,900],far?0:8),slate:clad.tile(std("#858378",.9),{color:"#858378",grout:"#3b3f44",size:[620,300],joint:far?0:12,bond:.5,vary:.16,gloss:.02,relief:far?0:1}),hedge:std("#4e5a2c",1),pave:std("#4d4c4b",.95),deck:std("#8d8b85",.95),green:std("#4c5a30",1),canopy:metal("#3a3b3e","#595b5f","#2a2b2d"),
    shop:std("#4a3b28",.4,0,{emissive:"#c98d48",emissiveIntensity:.18}),bronze:std("#8a6a35",.35,.6),lamp:std("#f3dcae",.5,0,{emissive:"#ffd08a",emissiveIntensity:.5})
  };
  if(!far)for(const [k,...a] of [["E","#171b23","#98a2b3","#71829b","#2d313b",.5,E_],["S","#161b21","#7f94a8","#55708c","#23282e",.5,S_],["W","#14191d","#6f8798","#4a6a86","#24292c",.45,W_],["N","#181c24","#8796aa","#667f9d","#2b303a",.52,N_]])M["office"+k]=pane(...a,"office");
  const TILT={S:[M.glassS,.36,M.officeS??M.glassS],W:[M.glassW,.36,M.officeW??M.glassW],E:[M.glassE,.02,M.officeE??M.glassE],N:[M.glassN,.03,M.officeN??M.glassN]};

  // ---- storeys. Every bay is a tall window two storeys high under a black louvred slot; these are the tops of the slots.
  const OFFICE=[9.2,17.37,25.56,33.75,41.94,50.13,58.32,66.51,74.7,82.89,91.08],HOTEL=[107.6,114.45,121.3,128.15,135,141.85,148.7,155.55,163.35],HIGH=[175.2,182.3,189.3,196.35,203.4,210.55,218.2];
  const CROWN=[205,207,210.55,214.05,217.6,221.1,224.7,228.3,232,235.75,239,242.6,246.3,250.1,253.9,257.9,261.9,266.4,270.8,275.1,279];
  const CELLS=[...OFFICE.slice(1).map((b,i)=>({a:OFFICE[i],b,k:"office"})),{a:91.08,b:107.6,k:"plant",p:[99.05,102,106.7]},...HOTEL.slice(1).map((b,i)=>({a:HOTEL[i],b,k:"hotel"})),
    {a:163.35,b:175.2,k:"plant",p:[167.05,169.55,174.2]},...HIGH.slice(1).map((b,i)=>({a:HIGH[i],b,k:"hotel"})),{a:218.2,b:235.75,k:"top"}];
  // the floors one by one, for the strips of plain glass in the corners
  const FLOORS=[9.2];for(const c of CELLS){if(c.k==="plant"&&c.b<110)FLOORS.push(95.1,99.1,103.3);else if(c.k==="plant")FLOORS.push(167.2,171.3);else if(c.k==="top")FLOORS.push(221.9,225.4,229.3,232.6);else FLOORS.push((c.a+c.b)/2);FLOORS.push(c.b);}FLOORS.push(...CROWN.filter(y=>y>236));

  const PITCH=5.5,HW=1.28;
  // One bay about its middle x: post, side light and shadow line on both sides of the window, from y0 to y1; crown from yc up.
  function bay(g,w,x,y0,y1,yc,S){
    const [glass,teal]=TILT[S],g1=yc??y1,pick=a=>a<107?TILT[S][2]:a<216&&rnd()<teal?M.teal:glass;
    if(g1>y0){
      for(const s of [-1,1]){
        const f=(a,b)=>s<0?[x-b,x-a]:[x+a,x+b],[a,b]=f(HW,1.7),[c,d]=f(1.7,2.08),[e,h]=f(2.08,PITCH/2-.31);
        w.pane(g,M.post,a,b,y0,g1,.14);w.side(g,M.post,s<0?b:a,y0,g1,0,.14,s<0);w.side(g,M.post,s<0?a:b,y0,g1,0,.14,s>0);w.pane(g,glass,c,d,y0,g1,.02);w.pane(g,M.post,e,h,y0,g1,.05);if(!far){w.side(g,M.post,s<0?h:e,y0,g1,-.02,.05,s<0);w.bar(g,M.blade,x+s*1.55-.03,x+s*1.55+.03,y0,g1,.1,.2,true,false);}
      }
      for(const c of CELLS){
        const a=Math.max(c.a,y0),b=Math.min(c.b,g1);if(b-a<.3)continue;const L=x-HW,R=x+HW;
        const put=(m,p,q,d=0)=>w.pane(g,m,L,R,Math.max(p,a),Math.min(q,b),d);
        const slats=(p,q)=>{put(M.slot,p,q,-.02);for(let i=0;i<4;i++){const t=x+(i-1.5)*.58;if(p>=a&&q<=b)w.bar(g,M.blade,t-.1,t+.1,p,q,0,.16,!far,false);}};
        const split=(p,q,o)=>{const lo=o?2.75:2.2,hi=o?4.15:3.25;put(pick(p),p,p+lo);put(M.spand,p+lo,p+hi,.02);put(pick(p),p+hi,q);
          // two transoms and the joints of the side lights; near by a sill and a head bar as well
          if(far)for(const y of [p+lo,p+hi])y>a&&y<b&&w.pane(g,M.post,x-2.1,x+2.1,y-.06,y+.06,.06);
          else for(const y of [p+.05,p+lo,p+hi,q-.05])if(y>a&&y<b){w.bar(g,M.post,L,R,y-.045,y+.045,0,.09,false);for(const s of [-1,1])w.pane(g,M.post,x+s*1.89-.19,x+s*1.89+.19,y-.045,y+.045,.05);}};
        if(c.k==="office"||c.k==="hotel"){split(c.a,c.b-.88,c.k==="office");put(M.slot,c.b-.88,c.b,.06);if(!far)for(let y=c.b-.77;y<c.b-.05&&y>a&&y<b;y+=.22)w.pane(g,M.thin,L,R,y-.018,y+.018,.075);}
        else if(c.k==="plant"){const [p,q,r]=c.p;if(p-c.a>5)split(c.a,p,true);else put(pick(p),c.a,p);put(M.slot,p,q,-.02);slats(q,r);put(M.slot,r,c.b,.06);}
        else if(S==="N"){slats(219,226.9);put(M.slot,c.a,219,.06);put(M.slot,226.9,227.6,.06);put(glass,227.6,234.4);put(M.slot,234.4,c.b,.06);}
        else{split(c.a,225,false);slats(225,229.4);put(glass,229.4,234.4);put(M.slot,234.4,c.b,.06);}
      }
    }
    // the crown: four lights between the ribs, two pale fins, no black frame; only the ribs are pale
    if(yc!=null&&y1>yc){
      const h=PITCH/2-.31,ys=[Math.max(yc,y0),...CROWN.filter(y=>y>Math.max(yc,y0)+1&&y<y1-1),y1];
      for(let i=1;i<ys.length;i++){const a=ys[i-1],b=ys[i],m=a>274?M.screen:glass;w.pane(g,m,x-h,x+h,a+.55,b-.45);w.pane(g,M.spand,x-h,x+h,b-.45,b,.03);w.pane(g,M.spand,x-h,x+h,a,a+.55,.03);
        if(!far)for(const y of [a+.55,b-.45])w.pane(g,M.post,x-h,x+h,y-.035,y+.035,.06);}
      for(const t of [-.68,.68])w.bar(g,M.thin,x+t-.045,x+t+.045,Math.max(yc,y0),y1,0,.22,true,false);
      for(const t of [-1.78,1.78])w.pane(g,M.thin,x+t-.04,x+t+.04,Math.max(yc,y0),y1,.1);
    }
  }
  const RIBS=[];
  const rib=(g,w,x,y0,y1,h=.31,D=.55)=>{w.bar(g,M.rib,x-h,x+h,y0,y1+.7,-.1,D,true,true);if(!far)RIBS.push({w,x,y0,y1});};
  // A front of n bays. e0, e1: what is left at its two ends, with a second rib at the very corner and a slot of glass between the two.
  function front(g,p,q,n,S,y0,y1,{yc=null,e0=null,e1=null,from=()=>y0}={}){
    const w=wall(p,q),rest=(w.L-n*PITCH)/2,a=e0??rest,b=e1??rest;
    for(let i=0;i<n;i++){const y=Math.max(y0,from(i));if(y<y1)bay(g,w,a+(i+.5)*PITCH,y,y1,yc!=null?Math.max(yc,y):null,S);}
    for(let i=0;i<=n;i++){if(i===0&&e0===0||i===n&&e1===0)continue;const y=Math.max(y0,Math.min(from(Math.max(0,i-1)),from(Math.min(n-1,i))));if(y<y1)rib(g,w,a+i*PITCH,y,y1);}
    for(const [end,e,i] of [[0,a,0],[1,b,n-1]])if(e>1){const y=Math.max(y0,from(i)),f=(s,t)=>end?[w.L-t,w.L-s]:[s,t];if(y>=y1)continue;
      const [r0,r1]=f(-.16,.46);w.bar(g,M.rib,r0,r1,y,y1+.7,-.5,.55,true,true);
      for(const [s,t,m,d] of [[.46,.74,M.post,.05],[.74,e-.55,TILT[S][0],.02],[e-.55,e-.31,M.post,.05]]){const [k,l]=f(s,t);w.pane(g,m,k,l,y,y1,d);}}
    return w;
  }
  // The recessed corners: nothing but glass, a black line at every floor.
  function strip(g,p,q,S,y0,y1){
    const w=wall(p,q),fl=[y0,...FLOORS.filter(y=>y>y0+1&&y<y1-1),y1],k=far?1:Math.max(1,Math.round(w.L/1.25));
    for(let i=1;i<fl.length;i++){const a=fl[i-1],b=fl[i];w.pane(g,S!=="E"&&S!=="N"&&a>107&&a<204&&rnd()<TILT[S][1]*.12?M.teal:M.strip,0,w.L,a,b-.2);w.bar(g,M.post,0,w.L,b-.2,b,0,.08,false,!far);w.pane(g,M.post,0,w.L,a+.86,a+.94,.05);
      if(!far)for(let j=1;j<k;j++)w.pane(g,M.post,j*w.L/k-.03,j*w.L/k+.03,a,b-.2,.05);}
    return w;
  }

  // ---- the tower. Tops of the tiers, east, north, west, south, corner by corner
  const TOP={E:181.9,N:175.9,N2:171.8,W:164.5,LOW:107.8,S:216.8,CORE:222.8,MW:228.8,SW:205.4,T:279.3};
  // main tier
  front(tower,[25.2,21.9],[25.2,-25.3],8,"E",14.7,TOP.E,{from:i=>i<3?14.7:34.6});
  front(tower,[18.3,-31.6],[-12.5,-31.6],5,"N",11.4,TOP.N,{from:i=>i<4?32:11.4});
  front(tower,[-11.7,-28.5],[-18.8,-28.5],1,"N",11.4,TOP.N2,{e0:0,e1:1.6});
  front(tower,[-24.4,-19],[-24.4,22.5],7,"W",11.4,TOP.W);
  front(tower,[-17.6,32],[13.3,32],5,"S",33.3,TOP.LOW);
  strip(tower,[25.2,-25.3],[18.3,-25.3],"N",32,TOP.E);strip(tower,[18.3,-25.3],[18.3,-31.6],"E",32,TOP.N);
  strip(tower,[-12.5,-31.6],[-12.5,-28.5],"W",11.4,TOP.N);strip(tower,[-18.8,-28.5],[-18.8,-25.6],"W",11.4,TOP.N2);
  strip(tower,[-18.8,-25.6],[-22.6,-25.6],"N",11.4,TOP.N2);strip(tower,[-22.6,-19],[-24.4,-19],"N",11.4,TOP.W);
  strip(tower,[-24.4,22.5],[-12,22.5],"S",30,TOP.W);strip(tower,[-18.8,22.5],[-18.8,29.1],"W",30,TOP.LOW);strip(tower,[-18.8,29.1],[-17.6,29.1],"S",30,TOP.LOW);strip(tower,[-17.6,29.1],[-17.6,32],"W",30,TOP.LOW);
  strip(tower,[13.3,32],[13.3,28.75],"E",14.7,TOP.LOW);strip(tower,[18.7,28.75],[18.7,21.9],"E",14.7,TOP.S);strip(tower,[18.7,21.9],[25.2,21.9],"S",14.7,TOP.E);
  // middle tier
  front(tower,[-12,28.75],[18.7,28.75],5,"S",14.7,TOP.S,{yc:210.55,from:i=>i<4?TOP.LOW:14.7});
  front(tower,[-22.6,-25.6],[-22.6,16.1],7,"W",11.4,TOP.MW,{yc:218.2,from:i=>i?163.35:11.4});
  front(tower,[-22.6,15.4],[-22.6,22.5],1,"W",163.35,TOP.SW,{e0:0,e1:1.6});
  front(tower,[-6,-27.8],[-18.1,-27.8],2,"N",171.3,TOP.MW,{yc:218.2,e0:0,e1:1.1});
  front(tower,[19.65,22.4],[19.65,5.4],3,"E",TOP.E,TOP.S,{yc:210.55,e0:.5,e1:0});
  front(tower,[-12,22.5],[18.7,22.5],5,"S",TOP.S-.3,TOP.CORE,{yc:TOP.S-.3});
  strip(tower,[-22.6,22.5],[-12,22.5],"S",TOP.W,TOP.SW);strip(tower,[-12,22.5],[-12,28.75],"W",TOP.LOW,TOP.S);strip(tower,[18.7,22.5],[18.7,5.2],"E",TOP.S,TOP.CORE);
  strip(tower,[-22.6,16.1],[-12,16.1],"S",TOP.SW,TOP.MW);strip(tower,[-12,16.1],[-12,22.5],"W",TOP.SW,TOP.CORE);
  strip(tower,[-18.1,-27.8],[-18.1,-25.6],"W",TOP.N2,TOP.MW);strip(tower,[-18.1,-25.6],[-22.6,-25.6],"N",TOP.N2,TOP.MW);
  // top tier
  front(tower,[20.5,5.2],[20.5,-25.9],5,"E",TOP.E,TOP.T,{yc:235.75});front(tower,[18.9,-29.5],[-6.8,-29.5],4,"N",TOP.N-.4,TOP.T,{yc:235.75,e0:2.1,e1:1.6});
  front(tower,[-6.8,10.5],[18.4,10.5],4,"S",221.1,TOP.T,{yc:221.1});front(tower,[-9.3,-25.9],[-9.3,5.2],5,"W",228.3,TOP.T,{yc:228.3});
  for(const [p,q,S,y] of [[[20.5,-25.9],[18.9,-25.9],"N",TOP.E],[[18.9,-25.9],[18.9,-29.5],"E",TOP.N],[[18.4,10.5],[18.4,5.2],"E",TOP.CORE],[[18.4,5.2],[20.5,5.2],"S",TOP.S],
    [[-9.3,5.2],[-6.8,5.2],"S",TOP.MW-1],[[-6.8,5.2],[-6.8,10.5],"W",221],[[-6.8,-29.5],[-6.8,-25.9],"W",TOP.N],[[-6.8,-25.9],[-9.3,-25.9],"N",TOP.MW-1]])strip(tower,p,q,S,y,TOP.T);
  // roofs behind their parapets
  for(const [pts,y] of [[rect(18,25.1,-25.2,21.8),TOP.E],[rect(-12.4,18.2,-31.5,-25),TOP.N],[rect(-18.7,-12.4,-28.4,-25.5),TOP.N2],[rect(-24.3,-22.5,-18.9,22.4),TOP.W],[rect(-18.7,13.2,28.7,31.9),TOP.LOW],[rect(-18.7,-11.9,22.4,28.7),TOP.LOW],[rect(-22.5,-12,16,22.4),TOP.SW],
    [rect(-22.5,-6.5,-27.7,16),TOP.MW],[rect(-11.9,18.6,5,22.4),TOP.CORE],[rect(-11.9,18.6,22.4,28.7),TOP.S],[rect(17,19.6,5.3,22.3),TOP.S-.3],[[[-9.2,5.1],[-6.8,5.1],[-6.8,10.4],[18.3,10.4],[18.3,5.1],[20.4,5.1],[20.4,-25.8],[18.8,-25.8],[18.8,-29.4],[-6.8,-29.4],[-6.8,-25.8],[-9.2,-25.8]],262]])flat(tower,M.deck,pts,y-.35);
  // the inner side of the glass screen round the top
  for(const [p,q] of [[[20.3,-25.9],[20.3,5.2]],[[-6.8,-29.3],[18.9,-29.3]],[[18.4,10.3],[-6.8,10.3]],[[-9.1,5.2],[-9.1,-25.9]],[[18.4,5.2],[18.4,10.5]],[[20.5,5.1],[18.4,5.1]],[[18.8,-29.5],[18.8,-25.9]],[[18.9,-25.8],[20.5,-25.8]],[[-6.7,10.5],[-6.7,5.2]],[[-6.8,5.1],[-9.3,5.1]],[[-6.7,-25.9],[-6.7,-29.5]],[[-9.3,-25.8],[-6.8,-25.8]]]){const w=wall(p,q);w.pane(tower,M.screen,0,w.L,261.6,TOP.T);}

  // ---- podium: three stone frames one behind the other towards the promenade, the north wing on Salisbury Road
  // A stone front with openings [middle, width, y0, y1]; behind them dark louvres and tall windows in turn.
  function frame(p,q,y0,y1,holes=[],{depth=.75,floors=[25.2,20.6,16,11.4],open=false,tall=3.45}={}){
    const w=wall(p,q);let x=0;
    for(const [c,b,h0,h1] of holes){const a=c-b/2,e=c+b/2;w.pane(podium,M.stone,x,a,y0,y1);w.pane(podium,M.stone,a,e,h1,y1);if(h0>y0)w.pane(podium,M.stone,a,e,y0,h0);x=e;
      w.side(podium,M.stone,a,h0,h1,-depth,0,true);w.side(podium,M.stone,e,h0,h1,-depth,0);w.lid(podium,M.stone,a,e,h1,-depth,0,false);if(h0>y0)w.lid(podium,M.stone,a,e,h0,-depth,0);
      if(open)continue;
      let t=h1;for(const f of floors.filter(f=>f<h1-1&&f>h0+1).concat(h0)){const l=Math.min(t,f+(f===h0?tall:3.45));w.pane(podium,M.slot,a,e,l,t,-depth);w.pane(podium,M.glassP,a+.32,e-.32,f,l,-depth);w.pane(podium,M.post,a,a+.32,f,l,-depth);w.pane(podium,M.post,e-.32,e,f,l,-depth);
        if(!far)for(let y=l+.12;y<t-.05;y+=.24)w.bar(podium,M.thin,a,e,y-.03,y+.03,-depth,-depth+.1,false);
        for(let i=0;i<=4;i++){const s=a+.38+(b-.76)*i/4;w.bar(podium,M.post,s-.07,s+.07,f,l,-depth,-depth+.14,!far,false);}t=f;}}
    w.pane(podium,M.stone,x,w.L,y0,y1);
    // open bays: the piers have a back as well
    if(open&&!far){const v=wall(q,p);let t=0;for(const [c,b,,h] of [...holes].reverse()){const l=w.L-c-b/2;v.pane(podium,M.stone,t,l,y0,y1,-depth);v.pane(podium,M.stone,l,l+b,h,y1,-depth);t=l+b;}v.pane(podium,M.stone,t,w.L,y0,y1,-depth);}
    return w;
  }
  const back=(w,y0,y1,D)=>{w.lid(podium,M.stone,0,w.L,y1,-D,0);};
  const L1=frame([37.15,10.3],[37.15,-13.35],0,15.9,[[3,3.8,0,14.8],[8.7,3.8,0,14.8],[14.3,3.8,0,14.8],[19.9,3.8,0,14.8]],{floors:[],open:true,depth:1.1});
  frame([33.9,10.3],[37.15,10.3],0,15.9);frame([37.15,-13.35],[35.7,-13.35],0,15.9);
  frame([35.7,-.6],[35.7,-13.35],15.9,26.6,[[3.7,3.8,15.9,25.7],[9.2,3.8,15.9,25.7]]);frame([35.7,-13.35],[35.7,-18.85],0,26.6,[[2,3.7,0,25.7]]);
  frame([34.2,-.6],[35.7,-.6],15.9,26.6);frame([35.7,-18.85],[34.2,-18.85],0,26.6);
  frame([34.2,5.3],[34.2,-18.85],15.9,31.6,[[4.3,3.8,16.4,30.2],[9.8,3.8,26.7,30.2],[15.1,3.8,26.7,30.2],[20.5,3.8,26.7,30.2]]);frame([34.2,-18.85],[34.2,-24.25],0,31.6,[[1.95,3.6,0,30.2]]);
  frame([26.4,5.3],[34.2,5.3],15.9,31.6,[[3.7,3.8,16.6,30.2]]);frame([34.2,-24.25],[32.5,-24.25],0,31.6);
  frame([32.5,-24.25],[32.5,-29.65],0,32,[[2.6,3.8,6.2,30.7]]);frame([32.5,-29.65],[29,-29.65],0,32);
  frame([29,-29.65],[29,-40.5],0,32.7,[[2.9,3.8,6.2,31.2],[8.2,3.8,6.2,31.2]]);frame([29,-40.5],[23.9,-40.5],0,32.7);
  frame([23.9,-40.5],[23.9,-46.9],0,32.3,[[2.9,3.8,6.2,30.9]]);
  const NF=[25.2,20.6,16];
  frame([23.9,-46.9],[14.5,-42.1],0,32.3,[[2.85,3.7,4.6,30.6],[7.85,3.7,4.6,30.6]],{floors:NF,tall:9.9});frame([14.5,-42.1],[14,-43],0,32.3);
  frame([14,-43],[-5.5,-33.1],0,32.3,[[2.9,3.8,4.6,30.6],[8.25,3.8,4.6,30.6],[13.6,3.8,4.6,30.6],[18.9,3.8,4.6,30.6]],{floors:NF,tall:9.9});frame([-5.5,-33.1],[-5.5,-31.6],0,32.3);
  flat(podium,M.deck,[[37.05,10.2],[37.05,-13.3],[34.1,-13.3],[34.1,10.2]],15.7);flat(podium,M.deck,rect(34,35.6,-18.8,-.65),26.4);
  flat(podium,M.deck,[[25,5.2],[34.1,5.2],[34.1,-24.2],[32.4,-24.2],[32.4,-29.6],[28.9,-29.6],[28.9,-40.4],[23.8,-40.4],[23.8,-46.8],[14.5,-42],[14,-42.9],[-5.4,-33],[-5.4,-31.6],[18.3,-31.6],[18.3,-25.3],[25,-25.3]],31.2);
  for(const [x0,x1,z0,z1] of [[27,33,-22,-8],[20,28,-39.5,-33],[4,17,-37,-32.5]])block(podium,M.green,x0,x1,31.2,32.6,z0,z1,"u");
  // the drive climbs behind the open bays of the lowest frame, from the street to the court
  {const w=wall([26.2,10.3],[26.2,-22]);w.pane(podium,M.stone,0,w.L,0,14.9);const n=wall([26.2,-22],[35.6,-13.3]);n.pane(podium,M.post,0,n.L,0,14.9);const e=wall([35.5,-13.3],[37.1,-13.3]);e.pane(podium,M.stone,0,e.L,0,14.9);flat(podium,M.canopy,[[26.2,10.3],[36.05,10.3],[36.05,-13.3],[35.6,-13.3],[26.2,-22]],14.85,false);
    if(far)flat(podium,M.pave,[[26.2,10.3],[37.1,10.3],[37.1,-13.3],[35.6,-13.3],[26.2,-22]],[6.4,6.4,3.2,3.2,2]);
    // the top of each open bay is dark: a band of louvres, and the drive's beam behind it
    for(const t of [3,8.7,14.3,19.9])L1.pane(podium,M.slot,t-1.9,t+1.9,13.72,14.8,-.4);
    if(far){const h=wall([37.3,10.3],[37.3,-13.35]);h.bar(podium,M.green,0,h.L,0,2.2,-.9,-.5);}
    if(far)for(const z of [7.3,1.6,-4,-9.6,-15.2,-20.6,-26.7,-32.4,-37.8])block(podium,M.green,37.5,38.9,0,11.2,z-1,z+1,"u");}
  // the harbour front: five bays of stone under the south tier
  frame([-16.4,32.6],[13.5,32.6],16.9,33.3,[[3.25,3.9,17,31.4],[8.75,3.9,17,31.4],[14.25,3.9,17,31.4],[19.75,3.9,17,31.4],[25.25,3.9,17,31.4]],{floors:[25.6,20.9]});
  {const w=wall([13.5,32.6],[13.5,28.75]);w.pane(podium,M.post,0,w.L,16.5,33.3);}flat(podium,M.stone,rect(-16.4,13.5,28.7,32.6),33.3);
  // under the tower's north corner: black base, projecting roof slab, stone pier and stone wall
  const CAN=[[-5.5,-35.6],[-28.6,-29.2],[-27.8,-8.5],[-22,-8.5],[-12,-25],[-5.5,-30]];
  flat(podium,M.canopy,CAN,8.6);flat(podium,M.canopy,CAN,7.8,false);for(const [i,j] of [[0,1],[1,2],[2,3]]){const w=wall(CAN[i],CAN[j]);w.pane(podium,M.canopy,0,w.L,7.8,8.6);}
  for(const [p,q] of [[[-5.5,-31.6],[-12.5,-31.6]],[[-12.5,-31.6],[-12.5,-28.5]],[[-12.5,-28.5],[-18.8,-28.5]],[[-18.8,-28.5],[-18.8,-25.6]],[[-18.8,-25.6],[-22.6,-25.6]],[[-22.6,-25.6],[-22.6,-19]],[[-22.6,-19],[-24.4,-19]],[[-24.4,-19],[-24.4,-5]]]){const w=wall(p,q);w.pane(podium,M.post,0,w.L,8.6,11.4,.4);w.lid(podium,M.post,0,w.L,11.4,-.2,.4);}
  block(podium,M.stone,-16,-12,0,7.8,-34,-30.2,"tu");
  for(const [p,q] of [[[-17.6,-22.6],[-27.9,-19.9]],...(far?[[[-27.9,-19.9],[-27.4,-14.8]]]:[]),[[-27.4,-14.8],[-23,-14.8]],[[-23,-14.8],[-23,-6]]]){const w=wall(p,q);w.pane(podium,M.stone,0,w.L,0,7.8);}
  {const w=wall([-5.5,-24],[-17.6,-22.6]);w.pane(podium,M.post,0,w.L,0,7.8);const v=wall([-5.5,-31.6],[-5.5,-24]);v.pane(podium,M.strip,0,v.L,0,8.6);for(let i=0;i<=4;i++)v.bar(podium,M.post,i*1.85,i*1.85+.12,0,7.8,0,.12,!far,false);}

  // the side towards the museum, on the line of the record: stone piers with dark glass between them under the tower, then the
  // plain stone side of the court, which the museum's building covers
  {const w=wall([-23,-6],[-18.2,28.7]),n=6,s=w.L/n;for(let i=0;i<n;i++){const a=i*s+.9,b=(i+1)*s-.9,D=-.9;w.pane(podium,M.stone,i*s,a,0,7.8);w.pane(podium,M.stone,b,(i+1)*s,0,7.8);
      w.side(podium,M.stone,a,0,7.8,D,0,true);w.side(podium,M.stone,b,0,7.8,D,0);w.pane(podium,M.strip,a,b,0,7.8,D);w.lid(podium,M.canopy,a,b,7.8,D,0,false);w.bar(podium,M.post,a,b,3.3,3.5,D,D+.12,false);
      for(let j=0;j<=3;j++){const t=a+.05+(b-a-.1)*j/3;w.bar(podium,M.post,t-.05,t+.05,0,7.8,D,D+.14,!far,false);}}
    w.pane(podium,M.canopy,0,w.L,7.8,11.43);const v=wall([-18.2,28.7],[-16.4,32.2]);v.pane(podium,M.stone,0,v.L,0,8.9);const c=wall([-16.4,32.2],[-16.4,80.4]);c.pane(podium,M.stone,0,c.L,0,8.9);}
  flat(podium,M.canopy,rect(-24.48,-5.5,-28.4,22.5),11.43,false);

  // ---- the hotel's court, nine metres over the promenade, and the shop under its curved edge
  const Y=9,EDGE=[[37.1,10.3],[36.2,13.5],[33.9,19.2],[31.1,24.7],[26.4,33.1],[21.2,41.1],[15.3,48.8],[9,56],[1.7,63.5],[-5.6,71],[-12.7,78.3],[-16.4,80.4]],rise=[6.6,6.9,7.4,7.9,8.5,Y,Y,Y,Y,Y,Y,Y];
  if(far)flat(court,M.pave,[...EDGE,[-16.4,28.7],[18.7,28.7],[18.7,21.9],[25.2,21.9],[25.2,5],[37.1,5]],[...rise,Y,Y,8.6,8.3,6.2,6.2]);
  // green wall, a band of black louvres, the eave, and set back under it dark split-faced stone; a pale post with a lantern at every joint
  EDGE.slice(1).forEach((q,i)=>{const p=EDGE[i],w=wall(q,p),h=(rise[i]+rise[i+1])/2;
    if(far)w.bar(court,M.green,0,w.L,h-1.8,h+1.15,-.35,.3,false);else w.pane(court,M.hedge,0,w.L,h-1.8,h+1.05,.05);
    w.pane(court,M.slot,0,w.L,h-3.2,h-1.8,.1);w.bar(court,M.canopy,0,w.L,h-3.5,h-3.2,-1.7,.5,false);
    w.pane(court,M.cream,0,w.L,h+.0,h+1.1,-.36);
    // under it, five bays: a stone pier, a dark opening over a sill, a length of wall set back
    if(i<6){const D=i?-2.3:-1.7,H=h-3.5;if(i){const a=.85,b=w.L-.85,t=H-.12,s=.3;for(const q of [[0,a,0,H],[b,w.L,0,H],[a,b,0,s],[a,b,t,H]])w.pane(court,M.slate,...q,D);
        w.pane(court,M.slot,a,b,s,t,D-.6);w.side(court,M.slate,a,s,t,D-.6,D,true);w.side(court,M.slate,b,s,t,D-.6,D);w.lid(court,M.slate,a,b,s,D-.6,D);w.lid(court,M.slate,a,b,t,D-.6,D,false);if(!far)for(let n=Math.max(2,Math.round((b-a)/1.6)),j=0;j<=n;j++){const x=a+.04+(b-a-.08)*j/n;w.bar(court,M.post,x-.04,x+.04,s,t,D-.6,D-.5,true,false);}
        w.lid(court,M.canopy,0,w.L,H,D,-1.7,false);}else w.pane(court,M.slate,0,w.L,0,H,D);}
    if(i>0){const a=i<6?.35:.3;w.bar(court,M.cream,-a,a,i<6?h-3.6:h+.95,h+1.5,-.4,i<6?.62:.3);const [x,,z]=w.at(0,0,.1);if(far)block(court,M.lamp,x-.35,x+.35,h+1.7,h+2.9,z-.35,z+.35,"u");
      if(i>4)w.bar(court,M.slate,-1.1,1.1,0,h-3.5,-1.9,-.1);else w.bar(court,M.slate,-.85,.85,0,h-3.5,-2.3,-.6);}
    if(i>5&&far)w.pane(court,M.shop,0,w.L,0,h-3.5,-1.7);});
  // porch: a pale slab with planting on it, a dark metal soffit, stone piers
  const PORCH=[[-16.4,42.7],[13.1,42.7],[13.9,32.6],[13.9,28.7],[-16.4,28.7]];
  flat(court,M.canopy,PORCH,14.7,false);flat(court,M.deck,PORCH,16.4);for(const i of [0,1,2]){const w=wall(PORCH[i],PORCH[i+1]);w.pane(court,M.stone,0,w.L,14.7,16.5);w.bar(court,M.green,.3,w.L-.3,16.4,17.1,-1.6,-.5,false);}
  if(far)for(let x=-14.6;x<14;x+=5.5)block(court,M.stone,x-.8,x+.8,Y,14.7,29.3,30.9,"tu");
  {const w=wall([-16.4,28.72],[25.2,28.72]);w.pane(court,M.strip,0,35,Y,14.7);}
  for(const [p,q,y0,y1] of [[[18.6,28.7],[18.6,21.8],Y,14.8],[[18.6,21.8],[25,21.8],Y,14.8],[[25,21.8],[25,5],Y,14.8],[[25,5.4],[25,-25.2],31,34.7],[[25,5],[26.2,5],6,14.8]]){const w=wall(p,q);w.pane(court,M.post,0,w.L,y0,y1);}
  for(const pts of [rect(18.6,25.4,4.5,21.9),rect(13.3,18.7,21.9,28.7)])flat(court,M.canopy,pts,14.72,false);
  // the lintel over the drive, between the court and the east frame
  {const w=wall([22.5,10.3],[33.9,10.3]);w.bar(court,M.stone,0,w.L,14,15.9,-1,0);}
  // terraces with planting on the steps of the tower
  for(const [x0,x1,y,z0,z1] of [[23.5,24.4,TOP.E,5.8,21.6],[-12,17.8,TOP.N,-30.9,-30.1],[-24,-23.2,TOP.W,-18,21],[-16.5,12.5,TOP.LOW,30.6,31.4],[-21.5,-11,TOP.MW,12,15.5],[-11,17.8,TOP.CORE,20.2,22],[-22.2,-20.5,TOP.MW,-20,12]])block(tower,M.green,x0,x1,y-.35,y+.6,z0,z1,"u");

  const GLOW=[[M.shop,.18,1.1],[M.lamp,.5,3]];
  if(!far&&window.RosewoodClose)window.RosewoodClose({studio:!detail,GLOW,T,hk,clad,M,std,face,block,wall,flat,rect,root,rnd,groups:{tower,podium,court},rooms,RIBS,EDGE,rise,PORCH,CAN,TOP,Y});

  // ---- build the gathered polygons
  for(const {parent,material,p,uv} of sheets.values()){
    const g=new T.BufferGeometry();g.setAttribute("position",new T.Float32BufferAttribute(p,3));g.setAttribute("uv",new T.Float32BufferAttribute(uv,2));g.computeVertexNormals();
    const m=new T.Mesh(g,material);m.castShadow=m.receiveShadow=true;m.name=parent.name+"_"+(Object.keys(M).find(k=>M[k]===material)??"part");parent.add(m);
  }
  root.userData.detailViews={
    tower:{target:[0,136,0],theta:.72,phi:1.42,span:330,frameWidth:170,mobile:{span:340,frameWidth:138}},
    pier:{target:[31,17,-4],theta:1.25,phi:1.62,distance:62,fieldOfView:52},
    drive:{target:[-8,11.9,36],theta:.98,phi:1.55,distance:20,fieldOfView:62},shop:{target:[6,5.2,56],theta:.35,phi:1.62,distance:24,fieldOfView:58},plaque:{target:[-28,3.4,-14],theta:-2.5,phi:1.62,distance:13,fieldOfView:56},
    doors:{target:[-15.8,11.4,40],theta:1.5,phi:1.57,distance:13,fieldOfView:52},
    fins:{target:[22,150,4],theta:1.1,phi:1.85,distance:46,fieldOfView:48},
    suite:{target:[20,178,14],theta:.95,phi:1.3,distance:42,fieldOfView:46},
    crown:{target:[2,236,-4],theta:.8,phi:1.3,span:120,frameWidth:96},
    back:{target:[0,136,0],theta:-2.45,phi:1.38,span:335,frameWidth:170},
    night:{target:[0,136,0],theta:1.95,phi:1.62,span:330,frameWidth:160,lightScale:[.2,.2,.2]}
  };
  // Night: warm lamps at the feet of the ribs, warm hotel rooms, white offices (06-2019, 08-2019, 08-2026)
  root.userData.setPreviewView=view=>{const dark=view==="night";hk.strength.value=dark?.12:1;if(rooms)rooms.night.value=dark?1:0;for(const [m,a,b] of GLOW)m.emissiveIntensity=dark?b:a;for(const o of root.userData.nightOnly??[])o.visible=dark;};
  root.userData.afterFinish?.();delete root.userData.afterFinish;
  hk.finish();
  return root;
};
