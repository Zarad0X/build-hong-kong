// 寶恒酒店 · 99 Bonham. Antonio Citterio Patricia Viel, 2012.
//
// +Z is Bonham Strand. Widths and depths come from the Lands Department building record, heights from its
// roof level and from two photographs solved together with those widths (studio/landmarks/bonham-99.md).
// This file holds everything the distant model needs; close/bonham-99-close.js adds what is seen near by.
window.Bonham99Plan={
  // Podium: x of the panel fronts, the plane of the front, the opening and its two depths.
  podium:{left:-6.05,right:6.12,edge:6.25,front:6.72,top:13.1,open:[-3.48,1],lintel:12.85,screen:5.37,doors:3.72,
    rows:[0,2.98,4.41,8.77,13.1]},
  // Tower: the glazed south part, then the wider part in mosaic behind z = step.
  tower:{left:-5.36,right:5.55,front:6.72,step:1.33,west:-6.17,east:5.62,back:-6.71,box:-1.4},
  sill:14.1,storey:3.219,floors:28,glass:2.245,roof:104.6,shoulder:105.13,crown:113.5,
  bays:[0,1.98,3.73,5.47,7.24,8.98,10.91],   // front mullions from the west corner
  side:[0,1.97,3.69,5.39],                   // side mullions from the street corner
  wide:5,                                    // storeys at the top with three side panes, one below
  joint:6.438,firstJoint:97.7,               // mosaic: a joint every second storey
  slot:[-4.55,-3],fin:.7                   // recess in the north wall and the blade beside it
};
window.buildBonham99=detail=>{
  const T=window.THREE,far=detail==="map",K=window.Bonham99Plan,root=new T.Group(),hk=window.makeHKFinishes(root,detail);
  const group=n=>{const g=new T.Group();g.name="bonham-99_"+n;root.add(g);return g;};
  const podium=group("podium"),tower=group("tower"),roof=group("roof"),ground=group("ground");
  const std=(color,roughness,metalness=0,more={})=>new T.MeshStandardMaterial({color,roughness,metalness,...more});
  const M={
    metal:std("#a3a4a6",.5,.2),ribbed:std("#a09d9b",.5,.2),louvre:std("#a09d9b",.5,.2),screen:std("#a3a4a6",.5,.2),grille:std("#a3a4a6",.5,.2),
    reveal:std("#8b8987",.5,.1),soffit:std("#77716c",.5,.2,{emissive:"#524a3f",emissiveIntensity:.8}),gap:std("#1d1c1b",.9),
    mosaic:std("#6e7075",.3,.1),frame:std("#3a4347",.45,.4),pane:std("#3f666d",.12,.1),spandrel:std("#2f4c55",.14,.1),
    black:new T.MeshPhysicalMaterial({color:"#0b0d0f",roughness:.5,specularIntensity:0}),steel:std("#c4c6c7",.22,.5),
    deck:std("#d3d0c8",.88),coping:std("#e2e0da",.8),plant:std("#5b5f60",.7,.2),concrete:std("#a3a19c",.9),party:std("#8f8d88",.95),stone:std("#6d6c69",.8)
  };
  // Boxes are gathered by group and material and drawn as one instanced mesh each.
  const unit=new T.BoxGeometry(1,1,1),bank=new Map();
  const box=(g,m,x0,x1,y0,y1,z0,z1)=>{
    const key=g.name+m.uuid;if(!bank.has(key))bank.set(key,{g,m,list:[]});
    bank.get(key).list.push(new T.Matrix4().makeScale(x1-x0,y1-y0,z1-z0).setPosition((x0+x1)/2,(y0+y1)/2,(z0+z1)/2));
  };
  // Panes are plain rectangles in one mesh: [origin, along, up] in metres, facing along × up.
  const sheets=new Map();
  const sheet=(g,m,o,a,u)=>{
    const key=g.name+m.uuid;if(!sheets.has(key))sheets.set(key,{g,m,p:[],i:[],uv:[]});
    const s=sheets.get(key),n=s.p.length/3;
    for(const [k,l] of [[0,0],[1,0],[1,1],[0,1]]){s.p.push(o[0]+a[0]*k+u[0]*l,o[1]+a[1]*k+u[1]*l,o[2]+a[2]*k+u[2]*l);s.uv.push(k,l);}
    s.i.push(n,n+1,n+2,n,n+2,n+3);
  };
  const surfaces=window.Bonham99Surfaces({T,hk,M,K});

  // ---- Podium -------------------------------------------------------------------------------------------
  const P=K.podium,[ol,or]=P.open,F=P.front;
  // Dark carcass behind the panels, left and right of the opening, over it and behind it.
  for(const [a,b] of [[P.left+.03,ol-.06],[or+.06,P.right-.03]])box(podium,M.gap,a,b,0,P.top-.03,F-6.6,F-.05);
  for(const [a,b] of [[-P.edge,P.left+.03],[P.right-.03,P.edge]])box(podium,M.party,a,b,0,P.top-.03,F-6.6,F-.52);   // party walls
  box(podium,M.gap,ol-.06,or+.06,P.lintel+.02,P.top-.03,P.screen-.2,F-.09);
  box(podium,M.gap,ol-.06,or+.06,8.9,P.lintel+.1,F-6.6,P.screen-.12);
  // Rear part, up to the walls of the neighbours. Nobody sees it from a street: a plain rendered box.
  for(const [a,b,y] of [[-P.edge+.02,ol,0],[or,P.edge-.02,0],[ol,or,3.2]])box(podium,M.party,a,b,y,P.top-.03,K.tower.back,F-6.55);
  box(podium,M.party,ol,or,0,3.2,K.tower.back,-3);
  box(podium,M.party,-2.6,P.edge-.02,0,4.9,-9.15,K.tower.back);
  // Narrow strips set back at both ends, a hand lower than the front.
  for(const [a,b] of [[-P.edge,P.left-.03],[P.right+.03,P.edge]])for(const [y0,y1] of [[.02,2.86],[2.89,4.29],[4.32,8.6],[8.63,12.85]])
    box(podium,M.metal,a,b,y0,y1,F-.5,F-.3);
  for(const [a,b] of [[P.left+.002,P.left+.032],[P.right-.032,P.right-.002]])box(podium,M.metal,a,b,.02,P.top-.02,F-.53,F-.081);   // returns of the front panels
  // Front panels. Upright joints, tier by tier, are staggered as in the photograph of February 2025.
  const tiers=[
    {rib:1,left:[P.left,-5.41,-4.41,ol],right:[or,1.8,3.1,4.42,5.5,P.right]},
    {rib:1,left:[P.left,-5.38,-4.39,ol],right:[or,3.12,P.right]},
    {rib:0,left:[P.left,-5.505,-4.89,ol],right:[or,2.38,3.65,4.38,4.89,P.right]},
    {rib:0,left:[P.left,-4.94,-4.33,ol],right:[or,2.31,3.62,4.92,5.55,P.right]}];
  // Louvres in the ribbed panels, cut out of them: [x0, x1, y0, y1], read from the photograph of February 2025.
  const louvres=[[-4.19,-3.88,2.2,2.8],[-4.19,-3.88,.95,1.57],[1.61,2.63,3.22,4.17],[3.73,5.25,3.22,4.4]],door=[-5.41,-5.24];
  const ribs=(x0,x1,y0,y1)=>{
    const q=louvres.find(q=>q[0]>=x0&&q[1]<=x1&&q[2]>=y0&&q[2]<y1);
    if(!q){if(y1-y0>.01)box(podium,M.ribbed,x0,x1,y0,y1,F-.08,F);return;}
    const top=Math.min(q[3],y1);ribs(x0,x1,top,y1);
    box(podium,M.ribbed,x0,q[0],q[2],top,F-.08,F);box(podium,M.louvre,q[0],q[1],q[2],top,F-.08,F);box(podium,M.ribbed,q[1],x1,q[2],top,F-.08,F);
    ribs(x0,x1,y0,q[2]);
  };
  tiers.forEach((t,k)=>[t.left,t.right].forEach(xs=>{for(let i=0;i+1<xs.length;i++){
    const y0=P.rows[k]+(k?.012:.03),y1=P.rows[k+1]-.012,gap=t.rib?.005:.009,x0=xs[i]+(i||xs[i]===or?gap:0),x1=xs[i+1]-(i+2<xs.length||xs[i+1]===ol?gap:0);
    if(!t.rib)box(podium,M.metal,x0,x1,y0,y1,F-.08,F);
    // The service door: a plain strip set back between the ribs, a small dark grating over it.
    else if(x0<=door[0]+.02&&x1>door[1]&&!k){ribs(door[1],x1,y0,y1);box(podium,M.reveal,x0-.012,door[1],y0,2.79,F-.08,F-.045);}
    else ribs(x0,x1,y0,y1);
  }}));
  // Reveals of the opening: deep above the doors, shallower beside the screen.
  const cuts=[.02,1.45,...P.rows.slice(1,4),P.lintel];
  for(let k=0;k+1<cuts.length;k++){
    const back=cuts[k]<4.4?P.doors:P.screen;
    box(podium,M.reveal,ol-.06,ol,cuts[k]+.01,cuts[k+1]-.01,back-.05,F-.002);
    box(podium,M.reveal,or,or+.06,cuts[k]+.01,cuts[k+1]-.01,back-.05,F-.002);
  }
  for(const [a,b] of [[ol-.06,ol],[or,or+.06]])box(podium,M.reveal,a,b,4.42,4.56,P.doors,P.screen-.05);
  const w4=(or-ol)/4;
  for(let i=0;i<4;i++){
    const a=ol+i*w4+.006,b=ol+(i+1)*w4-.006;
    box(podium,M.soffit,a,b,P.lintel,P.lintel+.03,P.screen,F-.07);
    box(podium,M.soffit,a,b,4.545,4.555,P.doors,P.screen+.03);                  // soffit over the doors
    for(const [y0,y1] of [[4.51,5.56],[7.87,8.85],[8.87,P.lintel-.01]]){
      box(podium,M.screen,a,b,y0,y1,P.screen-.05,P.screen);
    }
  }
  for(let i=0;i<3;i++)box(podium,M.metal,ol+i*(or-ol)/3+.01,ol+(i+1)*(or-ol)/3-.01,P.lintel,P.top,F-.07,F-.005);
  box(podium,M.grille,ol,or,5.57,7.86,P.screen-.05,P.screen);box(podium,M.metal,ol,or,6.36,6.42,P.screen-.02,P.screen+.004);
  if(far){
    sheet(podium,M.black,[ol,0,P.doors],[or-ol,0,0],[0,4.55,0]);
  }
  box(podium,M.steel,-2.25,-2.13,.17,3.13,P.doors-.03,P.doors+.05);box(podium,M.steel,-.36,-.24,.17,3.13,P.doors-.03,P.doors+.05);
  // The threshold: grey stone sloping up from the pavement to the doors, no step to speak of.
  box(ground,M.stone,ol,or,0,.17,P.doors-.05,P.doors+1.1);
  sheet(ground,M.stone,[ol,.012,F-.02],[or-ol,0,0],[0,.158,P.doors+1.1-F+.02]);

  // ---- Tower --------------------------------------------------------------------------------------------
  const W=K.tower,sill=k=>K.sill+K.storey*k,top=K.floors-1;
  // Low glass screens on the podium roof, beside the tower.
  for(const [a,b] of [[-6.2,W.left-.05],[W.right+.05,6.2]])box(podium,M.pane,a,b,P.top,P.top+.92,F-.42,F-.4);
  // Glazed corner: rows of clear panes and dark spandrels. A face is given by its corner, direction and marks.
  const south={o:[W.left,W.front],a:[1,0],n:[0,1],marks:K.bays};
  const west={o:[W.left,W.front],a:[0,-1],n:[-1,0],marks:K.side},east={o:[W.right,W.front],a:[0,-1],n:[1,0],marks:K.side};
  const place=(f,u,d=0)=>[f.o[0]+f.a[0]*u+f.n[0]*d,f.o[1]+f.a[1]*u+f.n[1]*d];
  // The sheet has to face outwards: on the west face it runs from the far mark to the near one.
  const pane=(m,f,u0,u1,y0,y1)=>{const flip=f===east||f===south?1:-1,[s,e]=flip>0?[u0,u1]:[u1,u0],o=place(f,s),q=place(f,e);sheet(tower,m,[o[0],y0,o[1]],[q[0]-o[0],0,q[1]-o[1]],[0,y1-y0,0]);};
  const bar=(m,f,u0,u1,y0,y1,d0,d1)=>{const a=place(f,u0,d0),b=place(f,u1,d1);box(tower,m,Math.min(a[0],b[0]),Math.max(a[0],b[0]),y0,y1,Math.min(a[1],b[1]),Math.max(a[1],b[1]));};
  const foot=P.top+.12,rows=[south,west,east];
  for(const f of rows){
    const all=f.marks.length-1;
    for(let k=0;k<=top;k++){
      const n=f===south?all:k>top-K.wide?all:1,s=sill(k),h=s+K.glass,next=k===top?K.roof:sill(k+1);
      for(let i=0;i<n;i++){
        // The lowest storey has no window on its west side: a pale panel at the corner and a louvre behind it.
        if(f===west&&!k){
          bar(M.metal,f,.03,.85,foot,h,-.05,0);bar(M.gap,f,.85,1.94,foot,h,-.05,-.03);
          for(let y=foot+.05;y<h-.05;y+=far?.3:.1)bar(M.metal,f,.88,1.91,y,y+(far?.2:.045),-.03,0);
          pane(M.spandrel,f,0,f.marks[1],h,next);continue;
        }
        pane(M.pane,f,f.marks[i],f.marks[i+1],s,h);
        pane(M.spandrel,f,f.marks[i],f.marks[i+1],h,next);
        if(!k)pane(M.spandrel,f,f.marks[i],f.marks[i+1],foot,s);
      }
      for(const y of f===west&&!k?[h]:[s,h])bar(M.frame,f,0,f.marks[n],y-.018,y+.018,-.03,.05);
    }
    f.marks.forEach((u,i)=>{const low=f===south||i<2?foot:sill(top-K.wide+1);bar(M.frame,f,i===all&&f!==south?u-.09:Math.max(0,u-.02),i===all&&f!==south?u-.05:Math.min(f.marks[all],u+.02),low,K.roof,-.03,.054);});
    bar(M.frame,f,0,f.marks[all],K.roof-.02,K.roof+.05,-.18,.06);
    if(f===south)bar(M.metal,f,0,f.marks[all],P.top+.02,foot,-.2,-.02);
    else{
      // Mosaic flush with the glass, below the wide panes; a black trim closes it.
      const base=sill(top-K.wide+1);
      bar(M.mosaic,f,f.marks[1]+.03,f.marks[all]+.05,P.top-.05,base-.16,-.4,0);
      bar(M.coping,f,f.marks[1]+.03,f.marks[1]+.08,P.top,base-.16,-.02,.02);        // pale bead at the edge of the tiles
      bar(M.frame,f,f.marks[1],f.marks[all],base-.16,base-.03,-.03,.03);
    }
  }
  // Core of the glazed part, and the wider mosaic part behind it with its recess in the north wall.
  box(tower,M.gap,W.left+.45,W.right-.45,P.top-.1,K.roof-1.1,W.step-.1,W.front-.45);
  const wall=.22,[s0,s1]=K.slot,deck=K.roof-1.05;
  box(tower,M.mosaic,W.west,W.east,P.top-.05,deck,W.box,W.step);
  box(tower,M.mosaic,W.west,W.west+wall,deck,K.shoulder,W.box,W.step);
  box(tower,M.mosaic,W.east-wall,W.east,deck,K.shoulder,W.box,W.step);
  box(tower,M.mosaic,W.west,W.east,P.top-.05,K.crown-1,W.back+1,W.box);
  box(tower,M.mosaic,s1,W.east,P.top-.05,K.crown-1,W.back,W.back+1);
  box(tower,M.mosaic,W.west,s0,P.top-.05,K.crown-1,W.back,W.back+1);
  box(tower,M.mosaic,s0-.16,s0,P.top-.05,K.crown,W.back-K.fin,W.back);
  // Parapet of the upper box.
  for(const [a,b,c,d] of [[W.west,W.east,W.box-wall,W.box],[W.west,s0,W.back,W.back+wall],[s1,W.east,W.back,W.back+wall],[W.west,W.west+wall,W.back+wall,W.box-wall],[W.east-wall,W.east,W.back+wall,W.box-wall]])
    box(tower,M.mosaic,a,b,K.crown-1,K.crown,c,d);
  // In the recess: dark, and at five uneven levels a rack for air conditioners with a pale sill above it.
  box(tower,M.gap,s0,s1,P.top,K.crown-1.4,W.back+.9,W.back+.95);box(tower,M.gap,s1-.07,s1-.06,P.top,K.crown-1.4,W.back+.06,W.back+.9);
  for(const y of [108.6,102.4,99.2,83.1,79.9]){
    box(tower,M.concrete,s0+.05,s1-.02,y+1.2,y+1.3,W.back+.2,W.back+.9);
    for(const z of [W.back-.45,W.back+.3])box(tower,M.concrete,s0+.02,s1+.3,y,y+.08,z,z+.08);
    box(tower,M.concrete,s1+.22,s1+.3,y,y+.08,W.back-.45,W.back);
  }
  // One small window to a storey in the middle of the east wall.
  for(let k=8;k<=top;k++)box(tower,M.frame,W.east-.1,W.east+.05,sill(k)+.75,sill(k)+1.35,-3.1,-2.75);

  // ---- Roof ---------------------------------------------------------------------------------------------
  box(roof,M.deck,W.left+.05,W.right-.05,deck-.1,deck+.07,W.box+.05,W.front-.05);
  box(roof,M.coping,W.left+.04,W.right-.04,deck,K.roof-.03,W.front-.4,W.front-.04);
  for(const [a,b] of [[W.left+.04,W.left+.36],[W.right-.36,W.right-.04]])box(roof,M.coping,a,b,deck,K.roof-.03,W.step,W.front-.4);
  box(roof,M.deck,W.west+wall,W.east-wall,K.crown-1.02,K.crown-.94,W.back+.5,W.box-wall);
  for(const z of [-3.1,-5.3])box(roof,M.concrete,W.west+1.2,W.east-1,K.crown-.95,K.crown-.35,z,z+.5);
  const units=[[-3.9,3.6],[-1.9,3.6],[.5,3.6],[2.9,3.6],[-2.2,.6],[2.2,.6]];
  for(const [x,z] of units)box(roof,M.plant,x-.6,x+.6,deck+.15,deck+1.2,z-.45,z+.45);

  let panesPlaced=()=>{};
  if(!far)panesPlaced=window.Bonham99Close({T,hk,K,M,root,podium,tower,roof,ground,box,sheet,std,surfaces,door,units,deck,studio:!detail});
  for(const {g,m,list} of bank.values()){
    const mesh=new T.InstancedMesh(unit,m,list.length);list.forEach((x,i)=>mesh.setMatrixAt(i,x));
    mesh.castShadow=mesh.receiveShadow=true;g.add(mesh);
  }
  for(const {g,m,p,i,uv} of sheets.values()){
    const geo=new T.BufferGeometry();geo.setAttribute("position",new T.Float32BufferAttribute(p,3));geo.setAttribute("uv",new T.Float32BufferAttribute(uv,2));geo.setIndex(i);geo.computeVertexNormals();
    g.add(new T.Mesh(geo,m));
  }
  panesPlaced();
  root.userData.detailViews={
    orbit:{target:[0,56,0],theta:-.62,phi:1.36,span:124,frameWidth:46},
    street:{target:[-.6,7.4,F],theta:-.12,phi:1.72,distance:15.5,fieldOfView:62,mobile:{distance:18}},
    entrance:{target:[-1.24,2.3,P.doors],theta:.22,phi:1.63,distance:7.6,fieldOfView:52},
    corner:{target:[-2.2,91,1],theta:-.72,phi:1.86,distance:44,fieldOfView:38},
    roof:{target:[0,104,0],theta:-.55,phi:.72,span:32,frameWidth:26},
    rear:{target:[0,82,-6],theta:3.62,phi:1.9,distance:62,fieldOfView:50},
    night:{target:[-1.6,90,1],theta:-.66,phi:1.98,distance:48,fieldOfView:44,exposure:.8,lightScale:[.16,.14,.12]}
  };
  hk.finish();
  return root;
};
