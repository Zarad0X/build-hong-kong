// 文咸東街 113 號 · 113 Bonham Strand
//
// Sizes come from the photograph of 2022-11-05: its camera was solved from 60 points on the four slabs, the
// posts, the pier and the pavement, for an eye 1.55 m above the ground. Lengths are good to about 6 %.
// The outline is OpenStreetMap way 1313529242; its two long sides are kept, so the walls meet the neighbours.
// +Z is the street. F is the front of the pier on the east side; w below is metres in front of it.
window.buildBonham113=function(detail){
  const T=window.THREE,root=new T.Group(),map=detail==="map";
  const hk=window.makeHKFinishes(root,detail);
  const body=new T.Group(),timber=new T.Group();
  body.name="bonham-113_building";timber.name="bonham-113_windows";root.add(body,timber);

  const F=7.8,W=3.235,BACK=-7.85;
  const S={F,W,BACK,
    soffit:[5.11,8.96,12.90,16.87],fascia:.20,   // undersides of the three balconies and the canopy
    west:-2.45,kinkW:-1.83,kinkE:1.66,east:2.30, // the slab on plan: straight front, corners cut
    out:.60,cut:.12,beam:-.56,glass:-.70,        // w of the slab's front, the ends of its cut corners, the beam, the windows
    bay:[-2.28,2.27],leaves:7,rail:[7.83,11.74,15.70],
    arch:{x:.07,y:18.35,r:.97,w:-.30},roof:17.07};
  const mat=(color,roughness=.92,extra={})=>new T.MeshStandardMaterial({color,roughness,...extra});
  const m={pier:mat(0xcfcdc9),wall:mat(0xa6a49e),beam:mat(0x8d8a81),slab:mat(0xb3b2ad),soffit:mat(0xd2c8ba,.95,{emissive:0x47433f}),dark:mat(0x1b1917),
    wood:mat(0x766e64,.9),brown:mat(0x352a27,.84),glass:mat(0x191c1e,.25,{metalness:.05}),shutter:mat(0x4d4741,.72,{metalness:.2}),
    pipe:mat(0xd8d6cf,.55),steel:mat(0xc9cac8,.28,{metalness:.15}),drip:mat(0x7b7871,.95,{emissive:0x1d1c1a}),roof:mat(0x7c7a74),side:mat(0x8b887e),party:mat(0x9b9992)};
  hk.glass("windows",m.glass,.16,30,1.3);
  hk.strength.value=.28;   // under deep balconies in an eight-metre street the panes see walls, not sky: nearly black in every photograph

  // Walls standing on a plan outline (counter-clockwise seen from above is outward). UV in metres: along, up.
  function walls(points,y0,y1,{top=true,bottom=false,close=true}={}){
    const p=[],uv=[],n=points.length;let run=0;
    for(let i=0;i<(close?n:n-1);i++){
      const [ax,az]=points[i],[bx,bz]=points[(i+1)%n],l=Math.hypot(bx-ax,bz-az);
      p.push(ax,y0,az,bx,y0,bz,bx,y1,bz,ax,y0,az,bx,y1,bz,ax,y1,az);
      uv.push(run,y0,run+l,y0,run+l,y1,run,y0,run+l,y1,run,y1);run+=l;
    }
    const flat=T.ShapeUtils.triangulateShape(points.map(([x,z])=>new T.Vector2(x,-z)),[]);
    for(const [on,y,turn] of [[top,y1,false],[bottom,y0,true]])if(on)for(const f of flat)for(const i of turn?[f[2],f[1],f[0]]:f){
      p.push(points[i][0],y,points[i][1]);uv.push(points[i][0],-points[i][1]);
    }
    const g=new T.BufferGeometry();
    g.setAttribute("position",new T.Float32BufferAttribute(p,3));g.setAttribute("uv",new T.Float32BufferAttribute(uv,2));g.computeVertexNormals();
    return g;
  }
  const add=(group,geometry,material,name)=>{const o=new T.Mesh(geometry,material);if(name)o.name="bonham-113_"+name;group.add(o);return o;};
  const rect=(x0,x1,z0,z1)=>[[x0,z1],[x1,z1],[x1,z0],[x0,z0]];
  const box=(group,material,x0,x1,y0,y1,w0,w1,name)=>add(group,walls(rect(x0,x1,F+w0,F+w1),y0,y1,{bottom:true}),material,name);

  // The slab shape shared by the balconies and the canopy; `inset` draws the soffit inside its drip edge.
  const plan=(inset=0)=>[[S.west+inset,F+S.beam],[S.west+inset,F+S.cut-inset*.4],[S.kinkW+inset*.6,F+S.out-inset],[S.kinkE-inset*.6,F+S.out-inset],[S.east-inset,F+S.cut-inset*.4],[S.east-inset,F+S.beam]];
  S.plan=plan;

  // Party walls, back and roof. The wing wall and the stepped pier beside it are one piece on the east side.
  const front=F+S.beam-.06;
  add(body,walls([[-W,front],[-2.56,front],[-2.56,F-1],[2.3,F-1]],0,S.roof,{top:false,close:false}),m.side,"west");
  // Behind that nothing shows in any photograph: plain render, no invented stains.
  add(body,walls([[2.3,BACK],[-W,BACK],[-W,front]],0,S.roof,{top:false,close:false}),m.party,"party");
  add(body,walls([[2.30,F],[2.82,F],[2.82,F-.46],[W,F-.46],[W,F-1.6],[2.30,F-1.6]],0,17.2),m.pier,"pier");
  add(body,walls([[2.30,F-1.6],[W,F-1.6],[W,BACK],[2.30,BACK]],0,17.2),m.party,"east");
  add(body,walls(rect(-W,2.31,BACK,F+S.beam-.10),S.roof-.12,S.roof,{bottom:true}),m.roof,"roof");
  // The pier's narrow face at the west end, level with the beams.
  box(body,m.wall,-2.56,-2.20,0,S.soffit[3],-1.0,S.beam,"west_pier");

  const LIP=.05;
  S.soffit.forEach((y,k)=>{
    add(body,walls(plan(),y,y+S.fascia),m.slab,"slab");
    // The edge is a thin plate that hangs 7 cm below the underside: from the street its foot and its inner face are one dark line.
    const under=walls(plan(LIP),y+.07,y+.08,{top:false,bottom:true});under.setDrawRange(36,Infinity);add(body,under,m.soffit,"soffit");
    const p=[],o=plan(),n=plan(LIP);for(let i=0;i<5;i++){const [a,b]=[o[i],o[i+1]],[c,d]=[n[i],n[i+1]];
      p.push(a[0],y,a[1],d[0],y,d[1],b[0],y,b[1],a[0],y,a[1],c[0],y,c[1],d[0],y,d[1], c[0],y,c[1],d[0],y+.07,d[1],d[0],y,d[1],c[0],y,c[1],c[0],y+.07,c[1],d[0],y+.07,d[1]);}
    const lip=new T.BufferGeometry();lip.setAttribute("position",new T.Float32BufferAttribute(p,3));lip.setAttribute("uv",new T.Float32BufferAttribute(new Float32Array(p.length/3*2),2));lip.computeVertexNormals();add(body,lip,m.drip,"drip");
    box(body,m.beam,-2.28,2.3,y-.34,y+.195,-.92,S.beam,"beam");
    // Three brackets, .20 wide, deeper at the wall than at the edge.
    for(const [x,reach] of [[-2.33,.05],[-.12,.45],[2.19,.02]]){
      const h=.11,a=y+.075,b=y-.09,c=y-.33,z0=F+S.beam-.02,z1=F+reach,q=[[x-h,b,z1],[x+h,b,z1],[x+h,a,z1],[x-h,a,z1],[x-h,c,z0],[x+h,c,z0],[x+h,a,z0],[x-h,a,z0]];
      const p=[],uv=[];for(const f of [[0,1,2,3],[1,5,6,2],[4,0,3,7],[4,5,1,0]])for(const i of [0,1,2,0,2,3]){const v=q[f[i]];p.push(...v);uv.push(v[0]+v[2],v[1]);}
      const g=new T.BufferGeometry();g.setAttribute("position",new T.Float32BufferAttribute(p,3));g.setAttribute("uv",new T.Float32BufferAttribute(uv,2));g.computeVertexNormals();add(body,g,m.beam,"bracket");
    }
  });

  // Parapet: a round-headed gable with a sunk face, plain shoulders, and the moulded cap of the east pier.
  const A=S.arch,arc=(r,n=22)=>Array.from({length:n+1},(_,i)=>{const t=Math.PI*i/n;return [A.x+r*Math.cos(t),A.y+r*Math.sin(t)];});
  const outline=r=>[[A.x+r,S.roof],...arc(r,48),[A.x-r,S.roof]];
  const up=(points,depth,w)=>{const g=new T.ExtrudeGeometry(new T.Shape(points.map(v=>new T.Vector2(...v))),{depth,bevelEnabled:false});g.translate(0,0,F+w);return g;};
  add(body,up(outline(A.r-.02),.27,A.w-.36),m.slab,"gable_face");
  // Its rim is shallow: a narrow edge, a flat hollow and one more small step, nine centimetres in all. Each band is
  // smooth along the curve and has a crisp line against the next.
  const path=outline(1).map(([x,y],i,all)=>i===0||i===all.length-1?[x-A.x,0,y]:[x-A.x,y-A.y,A.y]).reverse().slice(0,-4);   // its east foot is broken away
  const bands=[[-.03,-.36],[0,-.36],[0,0],[-.022,0],[-.034,-.022],[-.055,-.042],[-.085,-.055],[-.112,-.060],[-.116,-.076],[-.15,-.08],[-.152,-.092]];
  const p=[],uv=[],index=[];
  for(let b=0;b<bands.length-1;b++)path.forEach(([ux,uy,base],i)=>{
    for(const [d,w] of [bands[b],bands[b+1]]){p.push(A.x+ux*(A.r+d),base+uy*(A.r+d),F+A.w+w);uv.push(i*.065,w-d);}
    if(i){const e=p.length/3;index.push(e-4,e-3,e-1,e-4,e-1,e-2);}
  });
  const rim=new T.BufferGeometry();rim.setAttribute("position",new T.Float32BufferAttribute(p,3));rim.setAttribute("uv",new T.Float32BufferAttribute(uv,2));rim.setIndex(index);rim.computeVertexNormals();
  add(body,rim,m.slab,"gable_rim");
  box(body,m.wall,-2.45,A.x-A.r+.01,S.roof,18.05,A.w-.30,A.w-.06,"shoulder");
  box(body,m.side,-W,-2.45,S.roof,17.75,-.80,-.64,"shoulder");
  // East of the gable the wall runs on in the plane of its face and dips towards the pier.
  add(body,up([[A.x+A.r-.03,S.roof],[2.31,S.roof],[2.31,18.0],[1.88,18.02],[1.5,18.12],[1.18,18.24],[A.x+A.r-.03,18.29]],.27,A.w-.36),m.slab,"shoulder_east");
  box(body,m.wall,-1.13,-.92,18.05,18.45,A.w-.28,A.w-.08,"step");
  box(body,m.pier,2.30,2.82,17.2,17.51,-.46,0,"cap");
  // A crown over the pier, deep towards the street and nearly flush on the east: a hollow leaning out seven centimetres under a flat edge, its corners knocked off.
  const chip=hk.rng(31);
  const crown=(x0,x1,w0,w1,levels)=>{
    const rings=levels.map(([d,y,worn])=>{
      const e=d*.35,c=[[x0-d,w1+d],[x1+e,w1+d],[x1+e,w0],[x0-d,w0]],ring=[];
      c.forEach((a,i)=>{const b=c[(i+1)%4];for(let k=0;k<9;k++){const t=k/9,near=Math.min(t,1-t)<.13?1:0,q=worn*(.25*chip()+near*(.4+.8*chip())*(i===1&&k===0?1.5:1));
        const x=a[0]+(b[0]-a[0])*t,w=a[1]+(b[1]-a[1])*t;ring.push([x+Math.sign((x0+x1)/2-x)*q,y-q*.7,w+Math.sign((w0+w1)/2-w)*q,(i*.5+t*.5)]);}});return ring;});
    const p=[],uv=[],push=v=>{p.push(v[0],v[1],F+v[2]);uv.push(v[3],v[1]);};
    for(let l=0;l<rings.length-1;l++){const a=rings[l],b=rings[l+1];a.forEach((v,i)=>{const j=(i+1)%a.length;[v,a[j],b[j],v,b[j],b[i]].forEach(push);});}
    const last=rings.at(-1),mid=[(x0+x1)/2,levels.at(-1)[1],(w0+w1)/2,.2];last.forEach((v,i)=>[v,last[(i+1)%last.length],mid].forEach(push));
    const g=new T.BufferGeometry();g.setAttribute("position",new T.Float32BufferAttribute(p,3));g.setAttribute("uv",new T.Float32BufferAttribute(uv,2));g.computeVertexNormals();return g;
  };
  add(body,crown(2.30,2.82,-.46,0,[[0,17.49,0],[.014,17.50,.004],[.016,17.53,.003],[.022,17.57,.003],[.036,17.61,.004],[.060,17.645,.006],[.075,17.655,.012],[.075,17.72,.022]]),m.pier,"crown");
  // The narrow wall east of the pier ends in a plain block.
  box(body,m.pier,2.82,W,16.90,17.35,-.83,-.43,"stepped_cap");
  // Low walls round the rest of the roof: not seen in any photograph, kept plain.
  box(body,m.party,-W,-W+.15,S.roof,17.75,BACK-F,-.80,"parapet");
  box(body,m.party,-W+.15,W-.15,S.roof,17.75,BACK-F,BACK-F+.15,"parapet");
  box(body,m.party,W-.15,W,17.2,17.34,BACK-F,-.83,"parapet");   // the 2022 photograph shows sky straight above the block

  // Windows: seven door leaves on each floor with a fanlight above each. The openings are dark behind.
  const step=(S.bay[1]-S.bay[0])/S.leaves;S.step=step;
  const floors=[0,1,2].map(k=>({floor:S.soffit[k]+S.fascia,rail:S.rail[k],top:S.soffit[k+1]-.34}));S.floors=floors;
  const unit=new T.BoxGeometry(1,1,1),bars={wood:[],brown:[]};
  const bar=(k,x0,x1,y0,y1,w0,w1)=>bars[k].push([(x0+x1)/2,(y0+y1)/2,F+(w0+w1)/2,x1-x0,y1-y0,w1-w0]);
  S.bar=bar;
  floors.forEach((f,k)=>{
    const c=k?"wood":"brown",g=S.glass;
    box(timber,m.dark,...S.bay,f.floor,f.top,-1.0,-.97,"dark");
    box(timber,m.dark,-2.285,-2.265,f.floor,f.top,-.98,g-.06,"dark");
    if(map)box(timber,m.glass,...S.bay,f.floor,f.top,g-.10,g-.03,"glass");
    bar(c,...S.bay,f.rail-.06,f.rail+.06,g-.05,g+.03);bar(c,...S.bay,f.top-.07,f.top,g-.05,g+.03);
    for(let i=0;i<=S.leaves;i++){const x=S.bay[0]+i*step,e=.028;bar(c,Math.max(S.bay[0],x-e),Math.min(S.bay[1],x+e),f.floor,f.top,g-.05,g+.03);}
    for(let i=0;i<S.leaves;i++){
      const a=S.bay[0]+i*step+.028,b=a+step-.056,y0=f.floor+.03,y1=f.rail-.06,sill=f.floor+.86;
      bar(c,a,a+.085,y0,y1,g-.04,g+.005);bar(c,b-.085,b,y0,y1,g-.04,g+.005);
      bar(c,a,b,y1-.10,y1,g-.04,g+.005);bar(c,a,b,sill-.13,sill,g-.04,g+.005);bar(c,a,b,y0,y0+.16,g-.04,g+.005);
      bar(c,a+.08,b-.08,y0+.1,sill-.1,g-.04,g-.02);
    }
  });

  // Ground floor: the roller shutter under its dark opening and the wall with the old signboard.
  const y=S.soffit[0]-.34;
  box(body,m.dark,...S.bay,0,y,-1.02,-.98,"void");
  // The shutter hangs in front of the west pier, so it is wider than the windows above.
  const gate=S.gate=[-2.56,2.29];
  const sheet=box(timber,m.shutter,...gate,.04,3.36,-.60,-.52,"shutter");
  const drum=add(timber,new T.CylinderGeometry(.055,.055,gate[1]-gate[0],12).rotateZ(Math.PI/2),m.shutter,"drum");drum.position.set((gate[0]+gate[1])/2,3.44,F-.60);
  const lintel=box(body,m.dark,...S.bay,4.09,y,-.86,-.72,"lintel");
  box(body,m.dark,...gate,-.02,.06,-1,-.48,"sill");

  // Rainwater pipe on the pier's front with a hopper under every slab.
  // Hoppers sit lower under the upper slabs: the heights are read one by one from the photograph.
  const px=2.55,pw=.11,tops=S.hopper=[5.08,8.97,12.56,16.40];S.pipe=[px,pw];
  const pipe=add(body,new T.CylinderGeometry(.067,.067,tops[3]-.15,14,1,true),m.pipe,"pipe");pipe.position.set(px,(tops[3]-.15)/2,F+pw);
  for(const [k,t] of tops.entries()){
    for(const [a,b,h,y] of [[.25,.25,.135,t-.0675],[.25,.145,.13,t-.20]]){const o=add(body,new T.CylinderGeometry(a,b,h,4,1).rotateY(Math.PI/4),m.pipe,"hopper");o.scale.z=.68;o.position.set(px,y,F+pw+.005);}
    // The dark outlet leaves the slab's corner and drops straight into the hopper.
    const top=S.soffit[k]+.05,gap=top-t;if(gap>.13)add(body,new T.TubeGeometry(new T.CatmullRomCurve3([[2.25,top,.02],[2.36,top-.05,.05],[px-.08,top-.15,.09],[px-.04,t-.05,pw]].map(([x,y,w])=>new T.Vector3(x,y,F+w))),10,.048,8),m.brown,"outlet");
  }

  // Five steel posts on every balcony.
  const posts=[[S.kinkW+.07,S.out-.08],[S.kinkW+.07+1.12,S.out-.08],[S.kinkE-.07-1.12,S.out-.08],[S.kinkE-.07,S.out-.08],[S.east-.12,S.cut-.03]];S.posts=posts;
  const list=floors.flatMap(f=>posts.map(([x,w])=>[x,f.floor+.63,F+w]));
  const post=new T.InstancedMesh(new T.CylinderGeometry(.024,.024,1.26,8),m.steel,list.length),put=new T.Object3D();
  post.name="bonham-113_posts";list.forEach((v,i)=>{put.position.set(...v);put.updateMatrix();post.setMatrixAt(i,put.matrix);});body.add(post);

  if(!map)window.closeBonham113({T,hk,root,body,timber,m,S,add,box,walls,put,sheet,lintel,pipe,detail});

  for(const k of ["wood","brown"]){
    const o=new T.InstancedMesh(unit,m[k],bars[k].length);o.name="bonham-113_joinery_"+k;
    bars[k].forEach(([x,y,z,a,b,c],i)=>{put.position.set(x,y,z);put.rotation.set(0,0,0);put.scale.set(a,b,c);put.updateMatrix();o.setMatrixAt(i,put.matrix);});
    timber.add(o);
  }

  root.userData.detailViews={
    street:{target:[1.1,9.4,F-.3],theta:.80,phi:1.95,distance:21,fieldOfView:52,mobile:{distance:27}},
    balcony:{target:[.3,8.2,F],theta:.62,phi:2.36,distance:9.2,fieldOfView:48},
    window:{target:[-.4,11.1,F-.6],theta:.55,phi:1.62,distance:6.6,fieldOfView:46},
    shop:{target:[.2,2.5,F-.6],theta:.42,phi:1.60,distance:8.2,fieldOfView:44},
    gable:{target:[.5,17.8,F],theta:.55,phi:1.42,distance:9.5,fieldOfView:42}
  };
  hk.finish();
  if(!map)window.closeBonham113.finish();
  return root;
};
