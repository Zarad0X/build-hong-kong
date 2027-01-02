// 香港歷史博物館 · Hong Kong Museum of History, 100 Chatham Road South
//
// Metres; y = 0 is the pavement of Chatham Road South (4.2 m above datum), the terrace shared with the Science Museum lies at
// 7.1. +Z is the front with the drum tower (south-west), +X the terrace (south-east), -X the galleries along Chatham Road.
// Plan, heights, roof curves and window positions: the Lands Department's 3D model. Colours, the metal, the entrance and the
// screen on the terrace: dated photographs of 2010 to 2026, listed in studio/landmarks/history-museum.md.
window.buildHistoryMuseum=detail=>{
  const T=window.THREE,far=detail==="map",root=new T.Group(),hk=window.makeHKFinishes(root,detail);
  const group=n=>{const g=new T.Group();g.name="history-museum_"+n;root.add(g);return g;};
  const front=group("front"),bar=group("bar"),halls=group("galleries"),north=group("north"),wing=group("wing"),terrace=group("terrace"),ground=group("ground"),plants=group("plants");
  const DECK=7.1,pi=Math.PI;

  // ---- one mesh per material and group. uv: metres along the wall and up it; `out` is a direction the face looks to.
  const sheets=new Map();
  function face(g,m,pts,out,uv){
    const k=g.name+m.uuid;if(!sheets.has(k))sheets.set(k,{g,m,p:[],uv:[]});
    const s=sheets.get(k),[a,b]=pts,c=pts[pts.length-1],d=[b[0]-a[0],b[2]-a[2]],l=Math.hypot(...d)||1;
    const U=uv??pts.map(q=>[((q[0]-a[0])*d[0]+(q[2]-a[2])*d[1])/l,q[1]]);
    const u=b.map((v,i)=>v-a[i]),v=c.map((w,i)=>w-a[i]),n=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]],turn=out&&n[0]*out[0]+n[1]*out[1]+n[2]*out[2]<0;
    for(let i=1;i<pts.length-1;i++)for(const q of turn?[0,i+1,i]:[0,i,i+1]){s.p.push(...pts[q]);s.uv.push([...U[q]]);}
  }
  const UP=[0,1,0],DOWN=[0,-1,0];
  const flat=(g,m,poly,y,out=UP)=>{for(const f of T.ShapeUtils.triangulateShape(poly.map(p=>new T.Vector2(...p)),[]))face(g,m,f.map(i=>[poly[i][0],y,poly[i][1]]),out,f.map(i=>poly[i]));};
  // A wall from p to q, left to right as seen from outside: at(t,y,d) is t metres from the left and d metres out.
  function wall(p,q){
    const L=Math.hypot(q[0]-p[0],q[1]-p[1]),u=[(q[0]-p[0])/L,(q[1]-p[1])/L],n=[-u[1],u[0]],o=[n[0],0,n[1]],at=(t,y,d=0)=>[p[0]+u[0]*t+n[0]*d,y,p[1]+u[1]*t+n[1]*d];
    const W={L,n,at,
      pane(g,m,a,b,y0,y1,d=0){if(b-a>.001&&y1-y0>.001)face(g,m,[at(a,y0,d),at(b,y0,d),at(b,y1,d),at(a,y1,d)],o,[[a,y0],[b,y0],[b,y1],[a,y1]]);},
      bar(g,m,a,b,y0,y1,d0,d1){W.pane(g,m,a,b,y0,y1,d1);
        face(g,m,[at(a,y0,d0),at(a,y0,d1),at(a,y1,d1),at(a,y1,d0)],[-u[0],0,-u[1]]);face(g,m,[at(b,y0,d0),at(b,y0,d1),at(b,y1,d1),at(b,y1,d0)],[u[0],0,u[1]]);
        face(g,m,[at(a,y1,d1),at(b,y1,d1),at(b,y1,d0),at(a,y1,d0)],UP);face(g,m,[at(a,y0,d1),at(b,y0,d1),at(b,y0,d0),at(a,y0,d0)],DOWN);},
      // The wall with openings {a,b,y0,y1,d,m}: each d metres deep, its back of material m (none: really open), its sides of the wall.
      cut(g,m,a,b,y0,y1,holes){
        const X=[...new Set([a,b,...holes.flatMap(h=>[h.a,h.b])])].filter(v=>v>=a&&v<=b).sort((i,j)=>i-j),Y=[...new Set([y0,y1,...holes.flatMap(h=>[h.y0,h.y1])])].filter(v=>v>=y0&&v<=y1).sort((i,j)=>i-j);
        for(let j=1;j<Y.length;j++){let from=null;for(let i=1;i<=X.length;i++){const hole=i===X.length||holes.some(h=>(X[i-1]+X[i])/2>h.a&&(X[i-1]+X[i])/2<h.b&&(Y[j-1]+Y[j])/2>h.y0&&(Y[j-1]+Y[j])/2<h.y1);
          if(hole){if(from!==null)W.pane(g,m,from,X[i-1],Y[j-1],Y[j]);from=null;}else from??=X[i-1];}}
        for(const h of holes){const d=-(h.d??.3),r=h.side??m;if(h.m)W.pane(g,h.m,h.a,h.b,h.y0,h.y1,d);
          face(g,r,[at(h.a,h.y0,0),at(h.a,h.y0,d),at(h.a,h.y1,d),at(h.a,h.y1,0)],[u[0],0,u[1]]);face(g,r,[at(h.b,h.y0,0),at(h.b,h.y0,d),at(h.b,h.y1,d),at(h.b,h.y1,0)],[-u[0],0,-u[1]]);
          face(g,r,[at(h.a,h.y0,0),at(h.b,h.y0,0),at(h.b,h.y0,d),at(h.a,h.y0,d)],UP);face(g,r,[at(h.a,h.y1,0),at(h.b,h.y1,0),at(h.b,h.y1,d),at(h.a,h.y1,d)],DOWN);}
      }};
    return W;
  }
  const order=p=>p.reduce((s,a,i)=>{const b=p[(i+1)%p.length];return s+a[0]*b[1]-b[0]*a[1];},0)<0?p:[...p].reverse();
  function prism(g,m,poly,y0,y1,lid=m,skip=()=>false){
    const P=order(poly);let u=0;P.forEach((p,i)=>{const q=P[(i+1)%P.length],l=Math.hypot(q[0]-p[0],q[1]-p[1]);
      if(!skip(p,q)){const o=[-(q[1]-p[1]),0,q[0]-p[0]];face(g,m,[[p[0],y0,p[1]],[q[0],y0,q[1]],[q[0],y1,q[1]],[p[0],y1,p[1]]],o,[[u,y0],[u+l,y0],[u+l,y1],[u,y1]]);}u+=l;});
    if(lid)flat(g,lid,P,y1);
  }
  const rect=(x0,x1,z0,z1)=>[[x0,z1],[x1,z1],[x1,z0],[x0,z0]],box=(g,m,x0,x1,y0,y1,z0,z1,lid,under=true)=>{prism(g,m,rect(x0,x1,z0,z1),y0,y1,lid);if(under&&y0>.3)flat(g,m,rect(x0,x1,z0,z1),y0,DOWN);};
  // Round things: a = 0 looks to +Z and grows towards +X.
  const R=(cx,cz,r,a)=>[cx+r*Math.sin(a),cz+r*Math.cos(a)];
  function drum(g,m,cx,cz,r,y0,y1,a0=0,a1=2*pi,n=32,inside=false,row=0){const V=y=>row?(y-y0)/row:y;for(let i=0;i<n;i++){const a=a0+(a1-a0)*i/n,b=a0+(a1-a0)*(i+1)/n,p=R(cx,cz,r,a),q=R(cx,cz,r,b),c=(a+b)/2,k=inside?-1:1;
    face(g,m,[[p[0],y0,p[1]],[q[0],y0,q[1]],[q[0],y1,q[1]],[p[0],y1,p[1]]],[k*Math.sin(c),0,k*Math.cos(c)],[[a*r,V(y0)],[b*r,V(y0)],[b*r,V(y1)],[a*r,V(y1)]]);}}
  function disc(g,m,cx,cz,r0,r1,y,out=UP,a0=0,a1=2*pi,n=32,y0=y){for(let i=0;i<n;i++){const a=a0+(a1-a0)*i/n,b=a0+(a1-a0)*(i+1)/n,q=[[r0,a,y0],[r1,a,y],[r1,b,y],[r0,b,y0]].map(([r,t,h])=>{const p=R(cx,cz,Math.max(r,.001),t);return [p[0],h,p[1]];});
    face(g,m,q,out,q.map(p=>[p[0],p[2]]));}}
  const ring=(g,m,cx,cz,r0,r1,y0,y1,a0,a1,n)=>{drum(g,m,cx,cz,r1,y0,y1,a0,a1,n);disc(g,m,cx,cz,r0,r1,y1,UP,a0,a1,n);disc(g,m,cx,cz,r0,r1,y0,DOWN,a0,a1,n);};
  const rod=(g,m,a,b,w)=>{const P=new T.Vector3(...a),d=new T.Vector3(...b).sub(P),x=new T.Vector3().crossVectors(d,Math.abs(d.y)>.9*d.length()?new T.Vector3(1,0,0):new T.Vector3(0,1,0)).setLength(w/2),y=new T.Vector3().crossVectors(d,x).setLength(w/2),c=[[1,1],[-1,1],[-1,-1],[1,-1]].map(([i,j])=>P.clone().addScaledVector(x,i).addScaledVector(y,j));
    for(let i=0;i<4;i++){const p=c[i],q=c[(i+1)%4],mid=p.clone().add(q).multiplyScalar(.5).sub(P);face(g,m,[p,q,q.clone().add(d),p.clone().add(d)].map(v=>v.toArray()),mid.toArray());}};
  const lerp=(t,z)=>{let i=1;while(i<t.length-1&&t[i][0]<z)i++;const [a,b]=[t[i-1],t[i]];return a[1]+(b[1]-a[1])*Math.min(1,Math.max(0,(z-a[0])/(b[0]-a[0])));};

  // ---- colours, each read off a dated photograph (2022-02, 2022-05, 2022-07, 2026-07, 2026-10)
  const std=(color,roughness=.85,metalness=0,more={})=>new T.MeshStandardMaterial({color,roughness,metalness,side:T.DoubleSide,...more});
  const clad=window.HK_PROPS.cladding({hk,across:45,roofs:45,seed:"history-museum"});
  const metal=(color,sky,town,o={})=>clad.metal(std(color,.42,.5),{sky,town,up:"#7f9bc0",panel:[1,1],joint:far?0:22,line:"#4c545c",vary:.09,tilt:.7,bow:1.2,matte:.34,uv:true,...o});
  const glass=(pane,o={})=>clad.glass(std("#232c2e",.12,.1),{sky:"#8fa3b2",town:"#2b3534",up:"#5f7a96",pane,joint:far?50:60,line:"#b7b8b6",mirror:.5,tilt:.3,bow:.3,uv:true,...o});
  const tile=(color,grout,size=200)=>clad.tile(std(color,.6),{color,grout,size:[size,size],joint:far?0:9,vary:.05,uv:true});
  const M={
    concrete:std("#c3c8ca",.88),pale:std("#d3d6d6",.85),stone:std("#b2a39d",.8),slab:std("#b99c8b",.82),
    tile:tile("#efcbb5","#a98c7b",300),brown:tile("#a3918a","#7d6c66"),red:tile("#c47870","#a25f59"),
    drum:metal("#c6d3e0","#dde6ee","#8c9dae",{vary:.15,panel:[1.05,1]}),curtain:metal("#cfdcea","#dfe8f2","#a5b7ca",{vary:.15,panel:[1.005,1],at:[0,10.8]}),edge:metal("#a3aab0","#c6ccd2","#5f6a75",{panel:[2.4,9],joint:far?0:14}),
    sheet:metal("#c6c8c1","#dadcd6","#9b9f9c",{ribs:{pitch:420,width:330,depth:45,behind:.6},panel:[3,40],matte:.75,vary:.02}),
    louvre:metal("#bab6b0","#c9c6c0","#8f8c87",{ribs:{pitch:150,width:95,depth:60,run:"across",behind:.35},panel:[1.95,4],matte:.7,vary:.03}),
    dark:glass([1.2,.95]),tall:glass([1.05,4],{at:[0,0]}),round:glass([1.005,.87]),stairs:glass([.74,.74],{line:"#a9adae",joint:far?60:90}),lattice:glass([1.25,1.25],{line:"#b5b2aa",joint:far?120:170,mirror:.3}),
    strip:glass([1.32,.95],{line:"#d2cdc8",joint:70}),grey:glass([1.25,1.2],{sky:"#9ba9b4",town:"#6d7273",line:"#5c6266",joint:60,mirror:.35}),blue:glass([2.1,3.8],{sky:"#6f8bb4",town:"#27355a",line:"#39466a"}),screen:clad.glass(std("#8b9496",.1,.1,{transparent:true,opacity:.42,depthWrite:false}),{sky:"#c5cccf",town:"#7c8485",pane:[1.1,1.3],joint:25,line:"#70777a",mirror:.4,uv:true}),
    lip:std("#a6abad",.6,.25),steel:std("#c9cdd0",.45,.35),deep:std("#5f6467",.9),roof:std("#8d8375",.95),plant:std("#8c8f8e",.9),
    paving:std("#a4a8ac",.9),band:std("#62676c",.9),brick:std("#a98f80",.92),kerb:std("#b58379",.85),lawn:std("#5b6440",1),poster:std("#dcdcd6",.8)
  };
  if(!far){hk.masonry(M.stone,1.08,1.05,1);hk.masonry(M.slab,1.25,.62,1);hk.masonry(M.brick,.3,.15,1);hk.masonry(M.paving,.3,.3,1);}

  // ---- front: entrance wall, bowed metal curtain, the open frame and the drum tower
  const X0=-6.7,X1=12,Z1=70.4,ZB=61.4,ROOF=24;
  {
    const S=wall([X0,Z1],[X1,Z1]),x=v=>v-X0;
    S.cut(front,M.stone,0,S.L,0,8,[{a:x(1.6),b:x(5.8),y0:.02,y1:4.6,d:1.6,m:M.dark}]);
    wall([X0,ZB],[X0,Z1]).pane(front,M.stone,0,9,0,8);wall([X1,Z1],[X1,ZB]).pane(front,M.stone,0,9,0,8);
    flat(front,M.lawn,rect(X0,X1,ZB,Z1),7.3);for(const r of [rect(X0,X1,Z1-.6,Z1),rect(X0,X0+.5,ZB,Z1),rect(X1-.6,X1,ZB,Z1)])prism(front,M.stone,r,7.3,8,M.stone);
    const c=[2.6,ZB],r=8,half=[-pi/2,pi/2,far?18:36];
    for(const [m,y0,y1] of [[M.curtain,7.3,8.2],[M.round,8.2,10.8],[M.curtain,10.8,13.8],[M.round,13.8,15.6],[M.curtain,15.6,19.3]])drum(front,m,...c,r,y0,y1,...half);
    for(const y of [8.2,10.8,13.8,15.6])ring(front,M.edge,...c,r-.05,r+.06,y-.05,y+.05,...half);
    drum(front,M.plant,...c,r-.5,18.1,19.3,...half,true);disc(front,M.edge,...c,r-.5,r,19.3,UP,...half);disc(front,M.roof,...c,0,r-.5,18.1,UP,...half);
    // the wall of the long block behind it
    const B=wall([X0,ZB],[X1,ZB]);B.cut(front,M.concrete,0,B.L,8,ROOF,[{a:1.1,b:17.6,y0:18.4,y1:22.2,d:.7,m:M.dark}]);
    // the frame: front and two sides, two beams each, posts at the corners
    for(const [y0,y1] of [[16.5,18.3],[22.3,ROOF]]){box(front,M.concrete,X0,X1,y0,y1,Z1-.6,Z1);box(front,M.concrete,X0,X0+.55,y0,y1,ZB,Z1-.6);box(front,M.concrete,X1-.65,X1,y0,y1,ZB,Z1-.6);}
    for(const [a,b] of [[X0,X0+.55],[X1-.65,X1]])for(const [y0,y1] of [[8,16.5],[18.3,22.3]])box(front,M.concrete,a,b,y0,y1,Z1-.6,Z1);
  }
  {
    const c=[-13.1,58.9],r=4.25,n=far?20:40,all=[0,2*pi,n],LEVEL=[6.75,12.5,18.3,24.2];
    const band=(m,r,y0,y1,rows=1)=>drum(front,m,...c,r,y0,y1,...all,false,(y1-y0)/rows);
    band(M.drum,r+.1,-.3,5.2,2);band(M.drum,r,5.2,6.75);
    LEVEL.slice(0,3).forEach((y,i)=>{const top=LEVEL[i+1];band(M.drum,r,y,y+1.15);band(M.tall,r-.06,y+1.15,y+2.95,.45);band(M.drum,r,y+2.95,top,2);});
    band(M.drum,r-.12,24.2,26.9);band(M.drum,r-.12,26.9,28.2);ring(front,M.edge,...c,r-.3,r+.06,28.1,28.4,...all);band(M.drum,r-.12,28.4,29.9);
    // louvred panels, two and two, in the same four places on every floor
    if(!far)for(let k=0;k<4;k++)for(const [y0,y1,q] of [[3.95,4.95,.12],[6.9,7.8,.02],[9.75,10.4,.02],[12.65,13.55,.02],[15.5,16.2,.02],[18.45,19.35,.02],[21.3,22.2,.02],[27,28.05,-.1]])drum(front,M.louvre,...c,r+q,y0,y1,-1.13+k*pi/2,-.66+k*pi/2,3);
    disc(front,M.roof,...c,0,r-.5,29.3,UP,...all);disc(front,M.edge,...c,r-.5,r-.1,29.9,UP,...all);drum(front,M.plant,...c,r-.5,29.3,29.9,...all,true);
    for(const y of LEVEL){ring(front,M.edge,...c,r-.1,4.98,y-.16,y,...all);if(!far)disc(front,M.deep,...c,r,4.96,y-.17,DOWN,...all);}   // balconies, dark below
    for(const y of [5.2,10.5,16.3,22.3])ring(front,M.edge,...c,r,y===5.2?5.1:4.95,y-.05,y+.06,...all);                                       // thin eaves
    if(!far)for(const y of LEVEL)for(let i=0;i<36;i++){const a=i*pi/18,b=a+pi/18,p=R(...c,4.9,a),q=R(...c,4.9,b);for(const [h,w] of [[1.05,.06],[.7,.025],[.38,.025]])rod(front,M.steel,[p[0],y+h,p[1]],[q[0],y+h,q[1]],w);if(i%2===0)rod(front,M.steel,[p[0],y,p[1]],[p[0],y+1.05,p[1]],.045);}
    // the link between the tower and the long block: dark glass between metal bands
    for(const [m,y0,y1] of [[M.dark,0,4.2],[M.drum,4.2,6.6],[M.dark,6.6,9.6],[M.drum,9.6,12.4],[M.dark,12.4,15.6],[M.drum,15.6,18.4],[M.dark,18.4,21.6],[M.drum,21.6,ROOF]])wall([-9.3,57],[X0,57]).pane(front,m,0,2.6,y0,y1);
  }

  // ---- the long block: terrace side, the round bay, the glass rotunda on its roof
  const Z0=-15.8,C=[2.6,38.6],BAY=Math.acos((X1-C[0])/11);
  {
    const E=wall([X1,ZB],[X1,Z0]),z=v=>ZB-v,low=12.7,mid=16.5,glassy={d:.45,m:M.dark},band=(a,b,y0,y1)=>[{a:z(a),b:z(b),y0,y1:y0+.95,d:.4,m:M.edge},{a:z(a),b:z(b),y0:y0+.95,y1:y1-1,...glassy},{a:z(a),b:z(b),y0:y1-1,y1,d:.4,m:M.edge}];
    E.cut(bar,M.concrete,0,z(7.5),DECK,ROOF,[
      {a:z(51.5),b:z(47.8),y0:DECK,y1:22.1,d:.5,m:M.stairs},{a:z(28.3),b:z(23.8),y0:DECK,y1:22.1,d:.5,m:M.stairs},
      ...band(60.5,52.3,low,mid),...band(23.3,15.9,low,mid),...band(14.8,7.9,low,mid),...band(60.5,52.3,18.35,22.2),...band(23.3,15.9,18.35,22.2),...band(14.8,7.9,18.35,22.2),
      {a:z(47.1),b:z(38.7),y0:low,y1:mid,d:.3,m:M.tile},{a:z(38.1),b:z(29.1),y0:low,y1:mid,d:.3,m:M.tile},
      ...band(47.1,44.2,18.35,22.2),...band(32.8,29.1,18.35,22.2),
      {a:z(60.5),b:z(56.2),y0:DECK,y1:10.9,d:.2,m:M.tile},{a:z(56.2),b:z(52.3),y0:DECK,y1:10.9,d:.6,m:M.dark},{a:z(47.1),b:z(29.1),y0:DECK,y1:10.9,d:1.2,m:M.dark},{a:z(23.3),b:z(15.2),y0:DECK,y1:10.9,d:.2,m:M.tile},{a:z(14.8),b:z(7.9),y0:DECK,y1:10.9,d:.5,m:M.dark}]);
    E.pane(bar,M.tile,0,z(7.5),0,DECK);E.pane(bar,M.concrete,z(7.5),E.L,13.7,ROOF);
    const N=wall([X1,Z0],[X0,Z0]);N.pane(bar,M.pale,0,N.L,0,ROOF);
    // towards the galleries: blue glass between posts under one long beam
    const W=wall([X0,Z0],[X0,ZB]);W.pane(bar,M.blue,0,67.7,12.4,22.3);W.pane(bar,M.concrete,0,W.L,22.3,ROOF);W.pane(bar,M.concrete,67.7,W.L,0,22.3);
    box(bar,M.concrete,-11.3,-10.5,22.3,ROOF,Z0,51.9);for(const q of [Z0,2.2,6.8,24.8,29.3,47.2,51.1]){box(bar,M.concrete,-11.3,-10.5,12.4,22.3,q,q+.8);box(bar,M.concrete,-10.5,X0,22.3,ROOF,q,q+.8);}
    flat(bar,M.roof,rect(X0+.4,X1-.4,Z0+.5,ZB),23.75);for(const q of [rect(X0,X0+.4,Z0,ZB),rect(X1-.4,X1,Z0,ZB),rect(X0,X1,Z0,Z0+.5)])flat(bar,M.concrete,q,ROOF);
    flat(bar,M.pale,rect(X0+.4,X1-.4,49,ZB),23.78);
  }
  {
    const r=11,n=far?12:24,side=[[pi/2-BAY,pi/2+BAY]];side.push([-pi/2-Math.acos((C[0]-X0)/r),-pi/2+Math.acos((C[0]-X0)/r)]);
    for(const [a0,a1] of side){for(const [m,y0,y1] of [[M.curtain,17.85,19.1],[M.round,19.1,21.1],[M.curtain,21.1,22.2],[M.concrete,22.2,ROOF]])drum(bar,m,...C,r,y0,y1,a0,a1,n);
      disc(bar,M.edge,...C,8,r,17.85,DOWN,a0,a1,n);disc(bar,M.concrete,...C,8,r,ROOF,UP,a0,a1,n);}
    const m=far?28:56;drum(bar,M.deep,...C,9.6,ROOF-.3,25,0,2*pi,m);ring(bar,M.edge,...C,r-.4,r,25,26.8,0,2*pi,m);disc(bar,M.deep,...C,7,r,25,DOWN,0,2*pi,m);drum(bar,M.plant,...C,r-.4,25.8,26.8,0,2*pi,m,true);
    for(let i=0;i<10;i++){const p=R(...C,10.5,i*pi/5+.3);box(bar,M.concrete,p[0]-.35,p[0]+.35,ROOF-.3,25,p[1]-.35,p[1]+.35);}
    disc(bar,M.pale,...C,6.8,r-.4,25.8,UP,0,2*pi,m);drum(bar,M.edge,...C,6.9,25.8,27.8,0,2*pi,m);disc(bar,M.dark,...C,3.4,6.9,27.8,UP,0,2*pi,m,28.3);disc(bar,M.pale,...C,0,3.4,28.3,UP,0,2*pi,m,28.6);
  }

  // ---- the five galleries along Chatham Road: a vault each, a free curved stone wall before it, grey towers between
  const ROOFS=[
    {y:[[-61.2,24.3],[-56.5,26.9],[-53.3,28.3],[-49.6,29.6],[-46.6,30.1],[-43.3,30.4],[-41.4,30.4]],l:[[-61.2,-52.5],[-56.5,-55.2],[-50,-57.2],[-41.4,-58.5]],r:[[-61.2,-27.6],[-56.5,-25.2],[-50,-23],[-41.4,-22]],th:1},
    {y:[[-38.4,30.6],[-33,29.9],[-28.3,28.7],[-25.6,27.5],[-22.3,26],[-19,24.2]],l:[[-38.4,-58.5],[-30,-57.3],[-24,-55.3],[-19,-52.5]],r:[[-38.4,-22],[-30,-23],[-24,-25],[-19,-28]],th:1},
    {y:[[-16.2,22.8],[-13,23.7],[-10.7,24],[-6.6,24],[-2.8,23.3],[.1,22.6],[3.4,21.4]],l:[[-16.2,-49.4],[-12.4,-49.1],[-5,-47.7],[.3,-45],[3.4,-43.5]],r:[[-16.2,-14.3],[3.4,-14.2]],th:1.1},
    {y:[[6.3,20],[8.2,20.5],[10.9,21],[15.8,21.4],[19.9,20.7],[23.6,19.5],[26.1,18.5]],l:[[6.3,-40.2],[11,-40],[16,-38.8],[21,-37],[26.1,-34.5]],r:[[6.3,-14.3],[26.1,-14.5]],th:.8},
    {y:[[28.7,17.3],[30.5,17.8],[34.4,18.3],[36.6,18.5],[41.1,18.1],[45,17.2],[48.5,15.9]],l:[[28.7,-31.4],[34.4,-30.7],[43.1,-28.5],[48.5,-25]],r:[[28.7,-14.2],[48.5,-14.2]],th:.7}];
  for(const H of ROOFS){let v=0;for(let i=1;i<H.y.length;i++){const [[a,p],[b,q]]=[H.y[i-1],H.y[i]],l=[lerp(H.l,a),lerp(H.l,b)],r=[lerp(H.r,a),lerp(H.r,b)],w=v;v+=Math.hypot(b-a,q-p);
      face(halls,M.sheet,[[l[0],p,a],[l[1],q,b],[r[1],q,b],[r[0],p,a]],UP,[[l[0],w],[l[1],v],[r[1],v],[r[0],w]]);face(halls,M.edge,[[l[0],p-H.th,a],[l[1],q-H.th,b],[r[1],q-H.th,b],[r[0],p-H.th,a]],DOWN);
      for(const [e,k] of [[l,-1],[r,1]])face(halls,M.edge,[[e[0],p-H.th,a],[e[1],q-H.th,b],[e[1],q,b],[e[0],p,a]],[k,0,0]);}
    for(const [i,k] of [[0,-1],[H.y.length-1,1]]){const [z,y]=H.y[i];face(halls,M.edge,[[lerp(H.l,z),y-H.th,z],[lerp(H.r,z),y-H.th,z],[lerp(H.r,z),y,z],[lerp(H.l,z),y,z]],[0,0,k]);}}
  // The lattice under a vault, between the wall head and the curve.
  const under=(H,a,b,[xa,xb],base,k)=>{const cuts=[a,...H.y.map(p=>p[0]).filter(z=>z>a+.05&&z<b-.05),b],x=z=>xa+(xb-xa)*(z-a)/(b-a);for(let i=1;i<cuts.length;i++){const [p,q]=[cuts[i-1],cuts[i]],top=z=>lerp(H.y,z)-H.th;face(halls,M.lattice,[[x(p),base,p],[x(q),base,q],[x(q),top(q),q],[x(p),top(p),p]],[k,0,0],[[p,base],[q,base],[q,top(q)],[p,top(p)]]);}};
  {
    const [A,B,C3,D,E]=ROOFS,bands=(x,z0,z1,ys)=>{const w=wall([x,z0],[x,z1]);for(const [y0,y1] of ys)w.bar(halls,M.concrete,0,w.L,y0,y1,0,.06);},belts=[[5.1,6.9],[11.2,12.8]];
    for(const [x0,z0,z1,top,m,H,a,b] of [[-52,-60.7,-42.9,21,M.brown,A,-60.7,-42.9],[-52,-37.5,-19.5,21,M.brown,B,-37.5,-19.5]]){box(halls,m,x0,-28.6,0,top,z0,z1,M.roof);bands(x0,z0,z1,belts);under(H,a,b,[x0,x0],top,-1);under(H,a,b,[-28.6,-28.6],top,1);}
    for(const [z,k,H] of [[-60.7,-1,A],[-19.5,1,B]]){const t=lerp(H.y,z)-H.th;face(halls,M.lattice,[[-52,21,z],[-28.6,21,z],[-28.6,t,z],[-52,t,z]],[0,0,k],[[0,21],[23.4,21],[23.4,t],[0,t]]);}
    box(halls,M.concrete,-52,-28.6,0,25.3,-42.9,-37.5,M.roof);
    box(halls,M.tile,-42.7,-15,0,16.2,-15.1,7.5,M.roof);bands(-42.7,-15.1,7.5,belts);under(C3,-15.1,3,[-42.7,-42.7],16.2,-1);under(C3,-15.1,3,[-15.2,-15.2],16.2,1);
    box(halls,M.tile,-33.7,-14.8,0,15.2,7.5,25.5,M.roof);bands(-33.7,7.5,25.5,belts);under(D,7.5,25.5,[-33.7,-33.7],15.2,-1);under(D,7.5,25.5,[-15,-15],15.2,1);
    prism(halls,M.tile,[[-28.8,28.3],[-25.1,48],[-14.9,48],[-14.9,28.3]],0,14,M.roof);under(E,28.7,48,[-28.7,-25.1],14,-1);under(E,28.7,48,[-15,-15],14,1);
    for(const [z,k,H,x0,x1,base] of [[-15.1,-1,C3,-42.7,-15.2,16.2],[3,1,C3,-42.7,-15.2,16.2],[7.5,-1,D,-33.7,-15,15.2],[25.5,1,D,-33.7,-15,15.2],[28.8,-1,E,-28.7,-15,14],[48,1,E,-25.1,-15,14]]){const t=lerp(H.y,z)-H.th;face(halls,M.tile,[[x0,base,z],[x1,base,z],[x1,t,z],[x0,t,z]],[0,0,k]);}
    // free-standing stone walls
    for(const [top,p] of [[18.4,[[-52,-58.6],[-53.9,-58.6],[-55,-56.5],[-56.5,-52.9],[-57.5,-49.2],[-58.2,-44.2],[-52,-44.2]]],[18.2,[[-52.2,-36],[-58.1,-36],[-58.1,-34.4],[-57.6,-30.9],[-56.5,-26.8],[-55.6,-24.4],[-54,-21.6],[-52.1,-21.6]]],[15.5,[[-42.7,-13.5],[-49.1,-13.5],[-48.8,-9.7],[-47.8,-5.3],[-47,-2.9],[-46.1,-.7],[-44.9,1],[-42.8,1]]],[12.7,[[-33.8,8.2],[-40.1,8.9],[-40.2,10.4],[-39.3,15.7],[-38.2,18.9],[-37.4,20.7],[-35.9,23.2],[-33.6,23.2]]]])prism(halls,M.slab,p,0,top);
    // grey towers, a latticed slit in each
    for(const [x,x1,a,b,top] of [[-60.8,-52,-42.9,-37.6,23.3],[-52.1,-24,-19.6,-15.1,20.2],[-42.8,-33.7,2.9,7.5,17.3],[-33.7,-28.8,25.5,29.9,14.9],[-25.1,-15,48,52.4,11.6]]){const w=wall([x,a],[x,b]);w.cut(halls,M.concrete,0,w.L,0,top,[{a:.75,b:w.L-.75,y0:2.4,y1:top-1.8,d:.5,m:M.stairs}]);
      wall([x1,a],[x,a]).pane(halls,M.concrete,0,x1-x,0,top);wall([x,b],[x1,b]).pane(halls,M.concrete,0,x1-x,0,top);flat(halls,M.concrete,rect(x,x1,a,b),top);}
    // the lower strip between the galleries and the long block, with its plant
    box(halls,M.concrete,-15,X0,0,18,Z0,25.5,M.roof);box(halls,M.concrete,-15,X0,0,12.4,25.5,52,M.roof);box(halls,M.concrete,-11.3,X0,0,ROOF,51.9,57,M.roof);
    for(const [a,b,h] of [[-14,-9,2.3],[-6,-2,2.6],[1,5,2.2],[9,14,2.6],[17,21,1.9]])box(halls,M.plant,-14,-12,18,18+h,a,b);
  }

  // ---- north: the half-round stair, the lifts, the wall with the name on Science Museum Road, the courtyard
  {
    drum(north,M.slab,-20.1,-60.8,9.75,0,15.7,pi/2,1.5*pi,far?14:28);drum(north,M.edge,-20.1,-60.8,9.9,15.7,18.4,pi/2,1.5*pi,far?14:28);disc(north,M.roof,-20.1,-60.8,0,9.9,18.3,UP,pi/2,1.5*pi,far?14:28);
    const court=[[-5.5,-50.8],[-10.8,-50.8],[-24,-37.5]],arc=[[-5.5,-50.8],[-3.5,-46.7],[-1,-43],[.9,-40.9],[3.2,-38.8],[6.9,-36.3],[11,-34.4],[13.1,-33.7],[15.9,-33.1],[20.2,-32.7]];
    prism(north,M.pale,[[-28.6,-60.7],[-10.6,-60.7],[-10.6,-50.8],...court.slice(1),[-24,-15.1],[-28.6,-15.1]],0,21,M.roof);
    const back=wall([.7,-60.7],[-10.6,-60.7]);back.cut(north,M.concrete,0,back.L,0,23.5,[...[[.3,4.6],[13.1,17],[18.6,22.3]].flatMap(([y0,y1])=>[[1.3,7.4]].map(([a,b])=>({a,b,y0,y1,d:.3,m:M.tile}))),...[[.3,4.4],[6.8,10.8]].map(([y0,y1])=>({a:1.3,b:7.4,y0:y0===.3?4.9:y0+1,y1:y0===.3?6.6:y1+1,d:.3,m:M.tile})),...[.4,5.6,11.6,17.6].map(y=>({a:8.1,b:9.1,y0:y,y1:y+4.6,d:.4,m:M.stairs}))].filter((h,i,l)=>!l.some((o,j)=>j<i&&o.a<h.b&&h.a<o.b&&o.y0<h.y1&&h.y0<o.y1)));
    const slot=wall([.7,-55.9],[.7,-60.7]);slot.cut(north,M.concrete,0,slot.L,0,23.5,[.4,6.4,12.4,18.4].map(y=>({a:1.1,b:3.7,y0:y,y1:y+4.2,d:.4,m:M.stairs})));
    prism(north,M.pale,[[-10.6,-60.7],[.7,-60.7],[.7,-50.8],[-10.6,-50.8]],0,23.5,M.roof,(p,q)=>p[1]===-60.7&&q[1]===-60.7||p[0]===.7&&q[0]===.7);
    box(north,M.tile,-11.1,-6.1,23.5,26.1,-60.6,-55.6,M.roof);
    // the lens: straight tiled wall outside, curved wall to the courtyard, its roof sunk 6 m with plant between beams
    const S=wall([21.5,-38.3],[3,-56.8]),L=S.L,slit=(y,a,n)=>Array.from({length:n},(_,i)=>({a:a+i*1.27,b:a+i*1.27+1.27,y0:y,y1:y+.85,d:.12,m:i%2?M.louvre:M.edge}));
    S.cut(north,M.tile,0,L,0,23.8,[...slit(4,6.9,10),...slit(9.9,8.2,7),...slit(15.8,8.2,7),{a:2,b:3.1,y0:.3,y1:2.7,d:.15,m:M.edge},{a:3.3,b:4.4,y0:.3,y1:2.7,d:.15,m:M.edge},{a:20.2,b:21.4,y0:.3,y1:2.7,d:.15,m:M.edge},{a:21.9,b:24.1,y0:.3,y1:2.7,d:.15,m:M.edge}]);
    wall([3,-56.8],[2.1,-55.9]).pane(north,M.tile,0,1.28,0,23.8);wall([2.1,-55.9],[.7,-55.9]).pane(north,M.tile,0,1.4,0,23.8);
    const lens=[[.7,-55.9],[2.1,-55.9],[3,-56.8],[21.5,-38.3],[20.5,-37.3],[20.2,-32.7],...arc.slice(0,-1).reverse(),[.7,-50.8]];
    for(let i=1;i<arc.length;i++){const w=wall(arc[i-1],arc[i]);w.pane(north,M.pale,0,w.L,0,23.8);w.bar(north,M.concrete,0,w.L,22.9,23.8,-.5,.05);}S.bar(north,M.tile,0,L,17.7,23.8,-.5,-.01);
    flat(north,M.roof,lens,17.7);for(const [a,b] of [[[4.6,-53.9],[.9,-41.9]],[[9.4,-49.1],[5,-38.6]],[[14,-44.5],[10.6,-35.6]],[[17.8,-40.9],[15.6,-34.1]]])rod(north,M.concrete,[a[0],23.3,a[1]],[b[0],23.3,b[1]],.8);
    for(const [x,z,w,d] of [[2.5,-48,3,2.4],[7,-44,4,2.6],[11.5,-40,3,3],[15.5,-38,2.4,3.4]])box(north,M.plant,x,x+w,17.7,20.6,z,z+d);
    // glazed corner stair between the lens and the wing
    for(const w of [wall([25.4,-36],[20.6,-36]),wall([25.4,-29.3],[25.4,-36])]){w.cut(north,M.concrete,0,w.L,0,23.5,[{a:.6,b:w.L-.6,y0:.4,y1:22.3,d:.3,m:M.stairs}]);}
    flat(north,M.roof,rect(20.2,25.4,-36,-29.3),23.4);wall([20.6,-36],[20.5,-37.3]).pane(north,M.concrete,0,1.3,0,23.5);
    // courtyard: lawn, a glazed bridge across it
    flat(ground,M.lawn,[[-24,-15.8],[20.2,-15.8],[20.2,-32.7],...arc.slice(0,-1).reverse(),[-10.8,-50.8],[-24,-37.5]],.12);
    const w=wall([20.2,-32.7],[20.2,-15.8]);w.pane(north,M.pale,0,w.L,0,ROOF);box(north,M.stairs,3.2,7.2,6.9,10.4,-37,Z0,M.steel);
  }

  // ---- the wing between the terrace and Science Museum Road
  {
    const Xa=15.8,Xe=57,Zs=3,Zn=-29.3,S=wall([Xa,Zs],[Xe,Zs]),x=v=>v-Xa;
    S.cut(wing,M.pale,0,S.L,13.7,ROOF,[{a:x(16.6),b:x(20.4),y0:13.7,y1:16.6,d:2.6},{a:x(52.3),b:x(56.4),y0:13.7,y1:16.6,d:4.6},{a:x(20.4),b:x(52.3),y0:13.7,y1:16.6,d:.02,m:M.tile},...Array.from({length:9},(_,i)=>({a:x(16.75+4.49*i),b:x(20.65+4.49*i),y0:18.35,y1:22.2,d:.25,m:M.louvre}))]);
    flat(wing,M.deep,rect(Xa,20.4,Zs-2.6,Zs),13.72);
    // eave: a round metal lip on a thin slab
    const lip=(g,m,a,b,z,y,r,k=6)=>{for(let i=0;i<k;i++){const t=pi/2-pi*i/k,u=pi/2-pi*(i+1)/k,P=[[z+r*Math.cos(t),y+r*Math.sin(t)],[z+r*Math.cos(u),y+r*Math.sin(u)]];face(g,m,[[a,P[0][1],P[0][0]],[b,P[0][1],P[0][0]],[b,P[1][1],P[1][0]],[a,P[1][1],P[1][0]]],[0,Math.sin((t+u)/2),Math.cos((t+u)/2)]);}};
    box(wing,M.edge,15.2,57.6,23.7,24.5,1.9,3.35);lip(wing,M.edge,15.2,57.6,3.35,24.1,.4);
    // the glazed gallery in front and the open walk below it
    const G=wall([X1,7.5],[Xe,7.5]);G.pane(wing,M.pale,0,4.6,9.9,13.7);G.pane(wing,M.strip,4.6,G.L,9.9,13.7);flat(wing,M.pale,rect(X1,Xe-.3,Zs,7.2),12.5);wall([Xe,7.2],[X1,7.2]).pane(wing,M.pale,0,Xe-X1,12.5,13.7);flat(wing,M.edge,rect(X1,Xe,7.2,7.5),13.7);flat(wing,M.pale,rect(X1,Xe,Zs,7.5),9.55,DOWN);
    lip(wing,M.edge,X1,Xe,7.5,9.72,.18);wall([Xe,7.5],[Xe,Zs]).pane(wing,M.strip,0,4.5,9.9,13.7);box(wing,M.edge,X1,Xe,13.55,13.8,7.4,7.62);
    const shop=wall([X1,Zs+.2],[Xe,Zs+.2]);shop.pane(wing,M.dark,0,shop.L,DECK,9.55);flat(wing,M.brick,rect(X1,Xe,Zs,7.5),DECK);
    for(let i=0;i<8;i++){const q=18+5.35*i;box(wing,M.pale,q-.2,q+.2,DECK,9.55,6.5,6.9);}
    wall([X1,7.5],[Xe,7.5]).pane(wing,M.tile,0,52.3-X1,0,DECK);
    // Science Museum Road side: recess at the street, two rows of tiled panels, then the arched windows
    const E=wall([Xe,7.5],[Xe,Zn]),z=v=>7.5-v,bay=[[2.4,-1.8],[-2.4,-6.4],[-7,-11],[-11.6,-15.3]],top=[[-16.3,25.3],[-13.6,26],[-9,26.5],[-5,26.6],[0,25.9],[3.5,24.4]];
    E.cut(wing,M.concrete,z(3),z(Zn),5.2,18.5,[...bay.flatMap(([a,b],i)=>[[7,11],[12.8,16.6]].map(([y0,y1],k)=>i===0&&k?{a:z(a),b:z(b),y0,y1,d:4.7}:{a:z(a),b:z(b),y0,y1,d:.2,m:M.tile})),{a:z(-15.9),b:z(-19.7),y0:12.8,y1:16.6,d:.2,m:M.tile},{a:z(-20.3),b:z(-28.8),y0:12.8,y1:16.6,d:.2,m:M.tile},{a:z(-15.9),b:z(-28.8),y0:7,y1:11,d:2,m:M.tile}]);
    E.cut(wing,M.concrete,z(-15.3),z(Zn),18.5,ROOF,[[-15.9,-19.9],[-20.5,-24.4],[-25,-28.8]].map(([a,b])=>({a:z(a),b:z(b),y0:18.7,y1:22.3,d:.3,m:M.grey})));
    const zs=[3,...bay.flat()],hi=q=>lerp(top,q)-.15;for(let i=1;i<zs.length;i++){const [a,b]=[zs[i-1],zs[i]],open=i%2===0;if(open){for(let k=0;k<3;k++){const p=a+(b-a)*k/3,q=a+(b-a)*(k+1)/3;face(wing,M.grey,[[Xe-.3,18.5,p],[Xe-.3,18.5,q],[Xe-.3,hi(q)-.9,q],[Xe-.3,hi(p)-.9,p]],[1,0,0],[[-p,18.5],[-q,18.5],[-q,hi(q)-.9],[-p,hi(p)-.9]]);face(wing,M.concrete,[[Xe,hi(p)-.95,p],[Xe,hi(q)-.95,q],[Xe,hi(q),q],[Xe,hi(p),p]],[1,0,0]);}}else box(wing,M.concrete,Xe-.5,Xe,18.5,Math.min(hi(a),hi(b)),b,a);}
    flat(wing,M.pale,rect(52.3,Xe,-1.8,Zs),12.8);face(wing,M.dark,[[52.3,12.8,-1.8],[52.3,12.8,3],[52.3,16.6,3],[52.3,16.6,-1.8]],[1,0,0]);
    // the recess: back wall, columns, soffit
    const B=wall([52.3,Zs],[52.3,Zn]);B.cut(wing,M.pale,0,B.L,0,5.2,[{a:17,b:31,y0:.3,y1:4.6,d:.3,m:M.dark}]);flat(wing,M.pale,rect(52.3,Xe,Zn,Zs),5.2,DOWN);for(const q of [-16,-20.4,-29])box(wing,M.pale,Xe-.6,Xe,0,5.2,q,q+.6);box(wing,M.pale,Xe-1.7,Xe,0,3.1,-5.8,-1.8);
    wall([52.3,7.5],[Xe,7.5]).pane(wing,M.concrete,0,4.7,0,DECK);
    // back, towards the north
    const N=wall([Xe,Zn],[25.4,Zn]);N.cut(wing,M.concrete,0,N.L,.3,ROOF,[0,1,2].flatMap(i=>[[.7,5],[7,10.9],[12.8,16.6],[18.7,22.3]].map(([y0,y1],k)=>({a:4.9+i*9.1,b:12.8+i*9.1,y0,y1,d:.25,m:k===3?M.dark:M.tile}))).filter(h=>h.b<N.L-.3));
    flat(wing,M.roof,rect(20.2,Xe-.5,Zn+.8,Zs-.5),18.1);for(const q of [rect(Xe-.5,Xe,Zn,-15.5),rect(25.4,Xe,Zn,Zn+.5),rect(20.2,Xe,Zs-.5,Zs)])flat(wing,M.concrete,q,ROOF);
    wall([20.2,Zs-.5],[Xe,Zs-.5]);face(wing,M.pale,[[Xa,18.1,Zs-.5],[Xe,18.1,Zs-.5],[Xe,ROOF,Zs-.5],[Xa,ROOF,Zs-.5]],[0,0,-1]);
    for(const [a,b,c,d,h] of [[45,48.3,-9,1,3.6],[51.5,55,-9,1,3.6],[44,47.5,-28,-17,3],[51.5,55,-28,-17,3.4],[24.8,30,-12,-7,3],[35,38,-4,1,1.8]])box(wing,M.plant,a,b,18.1,18.1+h,c,d);
    // vaults over the plant: the large one is an open lattice (official model; light comes through it in 2022-02)
    const main=[[-29.7,27.6],[-25.9,28.7],[-21.1,29.2],[-16,28.6],[-12,27.4],[-9.5,26.3]],vault=(t,a,b,ribs,step,solid)=>{
      for(const q of ribs)for(let i=1;i<t.length;i++)rod(wing,M.lip,[q,t[i-1][1],t[i-1][0]],[q,t[i][1],t[i][0]],q===ribs[0]||q===ribs.at(-1)?.75:.35);
      for(let q=t[0][0];q<=t.at(-1)[0];q+=step)box(wing,M.edge,a,b,lerp(t,q)-.02,lerp(t,q)+.16,q-.09,q+.09);if(solid)for(let i=1;i<t.length;i++)face(wing,M.sheet,[[a,t[i-1][1]+.2,t[i-1][0]],[b,t[i-1][1]+.2,t[i-1][0]],[b,t[i][1]+.2,t[i][0]],[a,t[i][1]+.2,t[i][0]]],UP);};
    vault(main,24.6,48.4,[24.8,29.5,34,38.5,43,47.9],far?2:.9);for(const q of [24.8,29.5,34,38.5,43,47.9])for(const s of [-29,-20.5,-10.3])box(wing,M.concrete,q-.25,q+.25,18.1,lerp(main,s),s-.25,s+.25);
    vault(top,14.4,20.8,[14.6,20.6],far?2:.9,true);vault(top,51.9,58.4,[52.1,58.2],far?2:.9,true);box(wing,M.edge,14.9,57.8,25,25.6,-16.3,-15.5);
  }

  // ---- the terrace on the museum's own side: paving, covered walk, screen and canopy of the entrance, three pavilions
  {
    flat(terrace,M.brick,rect(X1,24,7.5,Z1),DECK+.02);flat(terrace,M.brick,rect(X1,17.2,Z1,91),DECK+.02);
    wall([24,Z1],[24,7.5]).pane(terrace,M.concrete,0,Z1-7.5,0,DECK);
    for(const q of [rect(15.3,16,7.6,Z1),rect(X1,24,31.6,32.3),rect(X1,24,44.9,45.6),rect(X1,24,55,55.7),rect(X1,24,19,19.7)])flat(terrace,M.band,q,DECK+.05);
    for(const [a,b] of [[7.6,33.4],[42.4,91]]){box(terrace,M.edge,X1,15.1,9.1,9.8,a,b);const k=5;for(let i=0;i<k;i++){const t=pi/2-pi*i/k,u=pi/2-pi*(i+1)/k;face(terrace,M.edge,[[15.1+.35*Math.cos(t),9.45+.35*Math.sin(t),a],[15.1+.35*Math.cos(t),9.45+.35*Math.sin(t),b],[15.1+.35*Math.cos(u),9.45+.35*Math.sin(u),b],[15.1+.35*Math.cos(u),9.45+.35*Math.sin(u),a]],[1,0,0]);}
      for(let q=a+.5;q<b;q+=(b-a-.9)/Math.round((b-a)/4.4))box(terrace,M.pale,14.5,14.85,DECK,9.1,q-.18,q+.18);}
    // glass screen on a steel frame, 9.8 m wide, an opening under the name
    const P=wall([21,43.5],[21,33.7]),[o0,o1]=[2.5,7.2];for(const [a,b,y0,y1] of [[0,o0,DECK,14.9],[o1,9.8,DECK,14.9],[o0,o1,12.3,14.9]])P.pane(terrace,M.screen,a,b,y0,y1);
    P.bar(terrace,M.edge,o0,o1,11,12.3,-.06,.05);for(const [a,b] of [[.1,o0-.1],[o1+.1,9.7]])P.bar(terrace,M.poster,a,b,DECK+.3,12,.03,.08);
    for(const t of [0,o0,o1,9.8]){for(const d of [-.15,-1.3])rod(terrace,M.steel,P.at(t,DECK,d),P.at(t,d<-1?13.8:14.9,d),.13);for(let y=DECK;y<13;y+=1.6)rod(terrace,M.steel,P.at(t,y,y%3.2<1?-.15:-1.3),P.at(t,y+1.6,y%3.2<1?-1.3:-.15),.08);}
    for(const y of [12.3,13.7,14.9])rod(terrace,M.steel,P.at(0,y,-.15),P.at(9.8,y,-.15),.1);
    const A=o0-.35,B=o1+.35,k=8,arch=t=>12.35+.75*Math.sin(pi*t);for(let i=0;i<k;i++){const a=i/k,b=(i+1)/k,q=(t,d,h=0)=>P.at(A+(B-A)*t,arch(t)+h,d);face(terrace,M.edge,[q(a,0,.12),q(b,0,.12),q(b,2.4,.12),q(a,2.4,.12)],UP);face(terrace,M.edge,[q(a,0),q(b,0),q(b,2.4),q(a,2.4)],DOWN);rod(terrace,M.edge,q(a,2.4,.06),q(b,2.4,.06),.28);}
    // glazed link back to the doors
    flat(terrace,M.screen,rect(X1,19.8,35.4,42),11.85);for(const q of [35.4,38.7,42]){rod(terrace,M.steel,[X1,11.7,q],[19.8,11.7,q],.16);rod(terrace,M.steel,[X1,11,q],[19.8,11,q],.1);for(let i=0;i<6;i++)rod(terrace,M.steel,[X1+i*1.3,i%2?11:11.7,q],[X1+(i+1)*1.3,i%2?11.7:11,q],.07);}
    for(const z of [72.4,49.9,27.3]){const [a,b,c,d]=[15.9,20.85,z-2.45,z+2.45];box(terrace,M.pale,a,b,12.05,12.5,c,d,M.edge);for(const x of [a,b-.3])for(const s of [c,d-.3])box(terrace,M.pale,x,x+.3,DECK,12.05,s,s+.3);
      for(const s of [c,d-.15])box(terrace,M.pale,a,b,9.1,9.7,s,s+.15);const q=[[a+1.5,c+1.5],[b-1.5,c+1.5],[b-1.5,d-1.5],[a+1.5,d-1.5]],t=[(a+b)/2,13.35,z];for(let i=0;i<4;i++){const u=q[i],v=q[(i+1)%4];face(terrace,M.screen,[[u[0],12.5,u[1]],[v[0],12.5,v[1]],t],UP);rod(terrace,M.steel,[u[0],12.5,u[1]],t,.07);}}
    for(const z of [49.9,27.3]){box(terrace,M.steel,20.9,21.3,DECK+.3,12.9,z-2.5,z+2.5);wall([21.32,z+2.3],[21.32,z-2.3]).pane(terrace,M.poster,0,4.6,DECK+.55,12.65);}
    // the red wall beside the forecourt and the covered walk on it
    const Q=wall([X1,91],[X1,Z1]);Q.pane(terrace,M.red,0,Q.L,0,7.55);box(terrace,M.red,X1,X1+.3,DECK,7.55,Z1,91);face(terrace,M.red,[[17.2,0,Z1],[17.2,0,91],[17.2,DECK,91],[17.2,DECK,Z1]],[1,0,0]);face(terrace,M.red,[[X1,0,91],[17.2,0,91],[17.2,DECK,91],[X1,DECK,91]],[0,0,1]);
    wall([X1,Z1],[24,Z1]).pane(terrace,M.red,5.2,12,0,DECK);
  }

  // ---- forecourt and planting
  {
    const plot=[[-.6,108.6],[X1,100],[X1,87],[X1,-15],[-80,-15],[-79.8,-39.9],[-74.7,-55.1],[-62.7,-66.9],[-14.1,-88.8],[9.2,-52.6],[22.1,-41.1],[62,-41.1],[62,3],[X1,3],[X1,-14],[-76,-14],[-68.3,-.2],[-43.3,44.4],[-10.9,98.4]];
    flat(ground,M.paving,[[-.6,108.6],[X1,100],[X1,57],[-35.6,57],[-10.9,98.4]],.06);
    flat(ground,M.lawn,[[-35.6,57],[-9,57],[-9,0],[-68,0],[-43.3,44.4]],.07);flat(ground,M.lawn,[[-68,0],[-9,0],[-9,-62],[-69,-61],[-74.7,-55.1],[-79.8,-39.9],[-76.8,-19.1]],.07);flat(ground,M.lawn,[[-69,-61],[3,-61],[-14.1,-88.8],[-62.7,-66.9]],.07);
    flat(ground,M.paving,[[.7,-61],[3,-61],[3,-56.8],[2.1,-55.9],[.7,-55.9]],.05);
    flat(ground,M.paving,[[3,-61],[22,-42],[62,-42],[62,3],[3,3]],.05);
    // dark arcs round the oval before the door (2022-02, 2026-07)
    const O=[3.2,76.3],side=z=>z<76.5?6.2-(z-70.4)*.18:5.1-(z-76.5)*.35;
    for(const [r,w] of [[1.9,1.9],[4,.9],[12.6,1],[18.2,1.2]])for(let i=0;i<48;i++){const q=[[r-w,i],[r,i],[r,i+1],[r-w,i+1]].map(([s,t])=>[O[0]+s*Math.sin(t*pi/24),.1,O[1]+s*Math.cos(t*pi/24)]);if(q.every(p=>p[2]>Z1+.2&&p[0]<side(p[2])))face(ground,M.band,q,UP);}
    const curve=b=>{const n=b.length-(b[0][0]<0?4:2),c=new T.SplineCurve(b.slice(0,n).map(p=>new T.Vector2(...p))).getPoints(far?10:24).map(p=>[p.x,p.y]);return [...c,...b.slice(n)];};
    // beds with a low tiled kerb
    for(const b of [[[-20,57.5],[-18.2,70],[-11.7,78.3],[-9.4,79.2],[-5.3,77],[-1.6,76.2],[.1,74],[.5,70.5],[-7,70.5],[-9.2,64.2],[-18.2,62]],[[6.2,70.5],[5.1,76.5],[4,82],[2.6,85.6],[1,88],[4,91],[11.9,91],[11.9,70.5]]]){b.splice(0,b.length,...curve(b));prism(ground,M.kerb,b,0,.38,M.kerb);const c=b.reduce((s,p)=>[s[0]+p[0]/b.length,s[1]+p[1]/b.length],[0,0]),i=b.map(p=>[p[0]+(c[0]-p[0])*.05,p[1]+(c[1]-p[1])*.05]);flat(ground,M.lawn,i,.42);}
    box(ground,M.steel,4.1,4.9,2.5,2.62,78.6,81.4);box(ground,M.blue,4.4,4.55,.9,2.45,78.8,81.2);for(const z of [78.7,81.2])box(ground,M.steel,4.4,4.5,0,2.5,z,z+.1);
    const g=window.HK_PROPS.grove({group:plants,seed:"history-museum"},detail);
    [[-7.9,73.9,11.6],[-4.9,72.6,9.4],[-1.2,72,7.8]].forEach(([x,z,h],i)=>g.palm(x,.4,z,h,{kind:"date",reach:4.4,tint:[.7,.76,.85],seed:i+1}));
    for(let i=0;i<8;i++)g.palm(9.3+(i%2?.5:-.5),.4,73+i*2.3,13+(i*37%10)/3,{kind:"royal",reach:3.4,tint:[.62,.68,.72],lean:.02,seed:10+i});
    g.shrubs([[-16,.42,71],[-11,.42,77.2],[-5.3,.42,76],[-1.9,.42,75.3],[-.5,.42,73]],{height:.75,width:1,kind:"green",seed:3});g.shrubs([[7,.42,71],[5.9,.42,76.8],[4.9,.42,82],[3.4,.42,86.4]],{height:.7,width:.9,kind:"green",seed:4});
    for(const [x,z,h] of [[-5,-24,10],[4,-22,9],[13,-25,10]])g.tree(x,.12,z,h,{kind:"slender",spread:7,seed:x+30});
    for(const [x,z] of [[-62,-50],[-64,-38],[-62,-28],[-56,-10],[-52,0],[-46,12],[-42,22],[-37,34],[-33,44],[-48,-66],[-38,-72],[-22,-78]])g.tree(x,.08,z,8.5+(Math.abs(x*7+z)%5)*.6,{kind:"camphor",spread:7,seed:Math.abs(x)});
    for(const t of [5.5,11,16.5,21.5,27,31.5,36,41])g.tree(21.5-(t-4.5)*.707,.06,-38.3-(t+4.5)*.707,10.5+t*7%5*.5,{kind:"slender",spread:6,seed:50+t});
    g.plant("history-museum");
  }

  // one normal per point, so that a vault reads as a curve
  const round=q=>{const P=q.attributes.position,N=q.attributes.normal,sum=new Map(),key=i=>[P.getX(i),P.getY(i),P.getZ(i)].map(v=>v.toFixed(2)).join();for(let i=0;i<P.count;i++){const k=key(i),v=sum.get(k)??new T.Vector3();v.x+=N.getX(i);v.y+=N.getY(i);v.z+=N.getZ(i);sum.set(k,v);}for(let i=0;i<P.count;i++){const v=sum.get(key(i)).clone().normalize();N.setXYZ(i,v.x,v.y,v.z);}};
  for(const {g,m,p,uv} of sheets.values()){if(m===M.stone)for(const q of uv)q.reverse();const q=new T.BufferGeometry();q.setAttribute("position",new T.Float32BufferAttribute(p,3));q.setAttribute("uv",new T.Float32BufferAttribute(uv.flat(),2));q.computeVertexNormals();if(m===M.sheet)round(q);const o=new T.Mesh(q,m);o.castShadow=o.receiveShadow=true;g.add(o);}
  root.userData.detailViews={
    front:{target:[0,11,66],theta:-.05,phi:1.5,distance:46,fieldOfView:50},
    tower:{target:[-11,15,60],theta:-.5,phi:1.52,distance:36,fieldOfView:50},
    terrace:{target:[20,14,30],theta:1.25,phi:1.45,distance:46,fieldOfView:52},
    hall:{target:[36,14,5],theta:.12,phi:1.5,distance:46,fieldOfView:55},
    galleries:{target:[-45,12,-12],theta:-1.45,phi:1.45,distance:85,fieldOfView:45},
    name:{target:[10,13,-48],theta:2.5,phi:1.5,distance:48,fieldOfView:50},
    road:{target:[56,14,-13],theta:1.75,phi:1.5,distance:55,fieldOfView:45},
    roof:{target:[0,15,0],theta:.5,phi:.5,span:150,frameWidth:150}};
  return root;
};
