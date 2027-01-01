// 會展廣場 · Convention Plaza: the old wing of the Convention and Exhibition Centre with the Grand Hyatt,
// the Renaissance Harbour View, the office tower and the apartments on one podium.
//
// Metres. +X runs along Harbour Road (bearing 85.4°), +Z to Harbour Road, −Z to the harbour, y = 0 is the street
// (3.9 mPD). Outlines, roof heights and the feet of the stone bands: official 3D model and the Lands Department
// building record. Colours, panes, what is glass and what is louvre: photographs of 2014 to 2026.
//
// convention-plaza.js (frame, materials, views), towers.js, podium.js, roof.js (the garden), link.js (the whole atrium
// link up to the wall of the new wing).
window.CONVENTION_PLAZA=window.CONVENTION_PLAZA||{};
window.buildConventionPlaza=detail=>{
  const P=window.makeLandmarkParts("convention-plaza",detail),{T,hk,root,far,pi,mat,box,beam,tube,body}=P,S=window.CONVENTION_PLAZA;
  const group=name=>{const g=new T.Group();g.name="convention-plaza_"+name;root.add(g);return g;};
  const garden=group("garden"),link=group("link"),ground=P.ground;
  const clad=window.HK_PROPS.cladding({hk,across:60,roofs:60,seed:"convention-plaza"});
  const pane=(sky,town,o)=>clad.glass(mat(town,.2,.1),{sky,town,uv:true,mirror:far?.92:.8,...o});
  // Mirror glass: open sky on the harbour side, towers across Harbour Road (Central Plaza, 374 m) and Fleming Road.
  const mirrors=o=>({n:pane("#a9b9c8","#5b6a7c",{roofs:0,...o}),s:pane("#9ab2cd","#44566a",{roofs:95,across:70,...o}),e:pane("#9ab2cd","#4c617f",{roofs:45,across:70,...o})});
  const stone=(color,size)=>clad.tile(mat(color,.82,0),{color,grout:"#8d857b",size,joint:14,vary:.05,gloss:.08,uv:true});
  const m={
    hotel:mirrors({pane:[1.14,3.029],joint:45,line:"#5d666e",tilt:.35,bow:.6}),office:mirrors({pane:[1.34,3.221],joint:45,line:"#5d666e",tilt:.35,bow:.6}),
    podium:mirrors({pane:[1.5,4.2],joint:55,line:"#4a545c",tilt:.45,bow:.8}),
    stone:stone("#a79d92",[1200,700]),frame:stone("#a0988e",[1500,1000]),soffit:mat("#a39a90",.9,0,{emissive:"#6b635a",emissiveIntensity:.3}),inlay:mat("#2a2a2c",.8,0),
    louvre:clad.metal(mat("#6b655d",.6,.1),{sky:"#8f8678",town:"#6c6459",ribs:{pitch:260,width:90,depth:120,behind:.3},matte:.8}),
    across:clad.metal(mat("#827b72",.6,.1),{sky:"#918a80",town:"#6c665e",ribs:{pitch:240,width:130,depth:80,run:"across",behind:.35},matte:.8}),
    gap:mat("#23262a",.95,0),groove:mat("#565a5e",.9,0),dark:pane("#5f6b6e","#22282a",{pane:[1.5,3],joint:50,line:"#4b5354",roofs:60,mirror:.55}),
    hall:pane("#8fa9a5","#35494a",{pane:[2.4,5.6],joint:50,line:"#5f6c6a",roofs:0,mirror:.5}),porch:pane("#9db3b6","#435a60",{pane:[1.5,5.4],joint:45,line:"#6d827e",roofs:95,mirror:.5}),
    green:pane("#93b5a8","#35504a",{pane:[3,3.32],joint:50,line:"#77857f",roofs:0,mirror:.6}),
    white:mat("#dcdcd6",.6,.1),render:mat("#bfc0bb",.85,0),grey:mat("#8c8c8a",.85,0),warm:mat("#e9c990",.7,0,{emissive:"#c8954a",emissiveIntensity:.55}),lamp:mat("#fff4dc",.5,0,{emissive:"#ffe9bd",emissiveIntensity:1}),
    concrete:mat("#9b968d",.92,0),paving:mat("#a69d92",.95,0),road:mat("#5d5b58",.97,0),court:mat("#3f3d3b",.95,0),
    rim:mat("#b7a678",.9,0),roof:mat("#a49b7c",.95,0),roofGreen:mat("#8b9474",.95,0),plant:mat("#a8a79f",.8,.05),
    terrace:mat("#b3a595",.95,0),deck:mat("#8f7a5e",.9,0),slat:mat("#9a8158",.8,0),soil:mat("#51603c",1,0),lawn:mat("#4c6626",1,0),tennis:mat("#5f7d5a",.95,0),tennisOut:mat("#7f9a6c",.95,0),line:mat("#dfe5dc",.9,0),
    lagoon:mat("#4fa6ae",.25,.05),play:mat("#58a8a4",.4,0),blue:mat("#3a72b4",.25,.05),sky:pane("#8b9aa6","#39424a",{pane:[2,2],joint:90,line:"#8a8f90",roofs:0,mirror:.7}),black:mat("#1b1c1e",.7,.1)
  };
  const K={...P,S,m,ground,garden,link,far};
  const bags=new Map(),bag=(k,g=body)=>{if(!bags.has(g))bags.set(g,new Map());const by=bags.get(g);if(!by.has(k))by.set(k,{p:[],u:[]});return by.get(k);};
  K.quad=(k,a,b,c,d,uv=[[0,0],[1,0],[1,1],[0,1]],g)=>{const o=bag(k,g);for(const i of[0,1,2,0,2,3]){o.p.push(...[a,b,c,d][i]);o.u.push(...uv[i]);}};
  // Boxes from their limits.
  K.B=(k,x0,x1,y0,y1,z0,z1,g=body)=>box(g,k,(x0+x1)/2,(y0+y1)/2,(z0+z1)/2,Math.abs(x1-x0),Math.abs(y1-y0),Math.abs(z1-z0));
  K.post=(k,x,y0,y1,z,r,g=body)=>tube(g,k,x,(y0+y1)/2,z,r,y1-y0);
  // A wall from a to b, seen from its right-hand side when walking backwards: west to east faces +z. Rows [foot, top,
  // material, where the panes start]. The rows lie side by side, nothing is laid over anything. `cuts`: openings [u0,u1,y0,y1].
  const facing=(a,b)=>{const x=b[1]-a[1],z=b[0]-a[0],l=Math.hypot(x,z);return z/l>.8?"s":z/l<-.35?"n":"e";};
  K.wall=(a,b,rows,{cuts=[],g}={})=>{
    const w=Math.hypot(b[0]-a[0],b[1]-a[1]),at=(u,y)=>[a[0]+(b[0]-a[0])*u/w,y,a[1]+(b[1]-a[1])*u/w],side=facing(a,b);
    const us=[...new Set([0,w,...cuts.flatMap(c=>[c[0],c[1]])])].filter(u=>u>=0&&u<=w).sort((p,q)=>p-q);
    for(let i=1;i<us.length;i++){
      const[u0,u1]=[us[i-1],us[i]],cut=cuts.find(c=>c[0]<=u0+.001&&c[1]>=u1-.001);
      for(const[y0,y1,k,v0=y0]of rows){
        if(y1-y0<.01)continue;
        for(const[p,q]of cut?[[y0,Math.min(y1,cut[2])],[Math.max(y0,cut[3]),y1]]:[[y0,y1]])if(q-p>.01)
          K.quad(k.n?k[side]:k,at(u0,p),at(u1,p),at(u1,q),at(u0,q),[[u0,p-v0],[u1,p-v0],[u1,q-v0],[u0,q-v0]],g);
      }
    }
  };
  // A flat polygon; seen from above, or from below.
  K.flat=(k,pts,y,{g,down=false}={})=>{
    const f=typeof y==="function"?y:()=>y,o=bag(k,g);
    for(const t of T.ShapeUtils.triangulateShape(pts.map(([x,z])=>new T.Vector2(x,-z)),[])){
      const[a,b,c]=t.map(i=>pts[i]),turn=(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0])<0;
      for(const q of turn!==down?[a,b,c]:[a,c,b]){o.p.push(q[0],f(...q),q[1]);o.u.push(q[0],-q[1]);}
    }
  };
  // Walls go round so that they face outwards.
  const area=p=>p.reduce((s,[x,z],i)=>{const[u,t]=p[(i+1)%p.length];return s+x*t-z*u;},0);
  K.round=p=>area(p)<0?p:[...p].reverse();
  K.edges=(p,f)=>{const q=K.round(p);q.forEach((a,i)=>f(a,q[(i+1)%q.length]));};
  K.prism=(k,pts,y0,y1,{g,cap=k,under=false}={})=>{K.edges(pts,(a,b)=>K.wall(a,b,[[y0,y1,k]],{g}));K.flat(cap,pts,y1,{g});if(under)K.flat(k,pts,y0,{g,down:true});};
  K.inset=(pts,d)=>{const p=K.round(pts),n=p.length;return p.map((b,i)=>{
    const a=p[(i+n-1)%n],c=p[(i+1)%n],u=[b[0]-a[0],b[1]-a[1]],v=[c[0]-b[0],c[1]-b[1]],lu=Math.hypot(...u),lv=Math.hypot(...v);
    const nu=[u[1]/lu,-u[0]/lu],nv=[v[1]/lv,-v[0]/lv],k=d/Math.max(.35,1+nu[0]*nv[0]+nu[1]*nv[1]);return[b[0]+(nu[0]+nv[0])*k,b[1]+(nu[1]+nv[1])*k];});};

  S.towers(K);S.podium(K);S.roof(K);S.link(K);
  for(const[g,by]of bags)for(const[k,{p,u}]of by){const q=new T.BufferGeometry();q.setAttribute("position",new T.Float32BufferAttribute(p,3));q.setAttribute("uv",new T.Float32BufferAttribute(u,2));q.computeVertexNormals();g.add(new T.Mesh(q,k));}
  const from=([x,y,z],[a,b,c],fieldOfView)=>{const d=[x-a,y-b,z-c],distance=Math.hypot(...d);return{target:[a,b,c],theta:Math.atan2(d[0],d[2]),phi:Math.acos(d[1]/distance),distance,fieldOfView};};
  return P.done({
    orbit:from([250,190,330],[0,62,-5],38),
    harbour:from([-190,40,-250],[-20,62,-20],46),
    entrance:from([24,1.8,92],[2,17,36],62),
    porch:from([-116,3.6,-58],[-88,15,-22],60),
    garden:from([70,150,95],[2,50,-4],42),
    roof:from([-20,330,60],[2,90,-2],40)
  });
};
