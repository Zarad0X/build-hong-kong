// Local metres. Edge frames have their front along local +Z. Unlike the map's
// global batching these instances also keep draw calls low in the viewer.
window.makeLandmarkParts=(id,detail)=>{
  const T=window.THREE,root=new T.Group(),hk=window.makeHKFinishes(root,detail);
  const far=hk.far,v=(...p)=>new T.Vector3(...p),pi=Math.PI;
  function group(key){
    const g=new T.Group();g.name=id+"_"+key;root.add(g);return g;
  }
  const body=group("building"),base=group("entrance"),roof=group("crown"),ground=group("ground");
  const mat=(color,roughness=.74,metalness=.03,extra={})=>
    new T.MeshStandardMaterial({color,roughness,metalness,...extra});
  const metal=(color,weight=.32)=>{const m=mat(color,.34,.43);hk.satin(m,weight);return m};
  const glass=(name,color,amount,height,pitch)=>{
    const m=mat(color,.27,.16);hk.glass(id+name,m,amount,height,pitch);return m;
  };
  const unit=new T.BoxGeometry(),round=new Map(),batches=new Map(),sheets=new Map();
  const up=v(0,1,0),o=new T.Object3D();
  function emit(g,m,geo,x,y,z,w,h,d,r=0){
    if(!batches.has(g))batches.set(g,new Map());
    const byMat=batches.get(g);
    if(!byMat.has(m))byMat.set(m,new Map());
    const byGeo=byMat.get(m);
    if(!byGeo.has(geo))byGeo.set(geo,[]);
    o.position.set(x,y,z);o.scale.set(w,h,d);
    if(typeof r==="number")o.rotation.set(0,r,0);else o.quaternion.copy(r);
    o.updateMatrix();byGeo.get(geo).push(o.matrix.clone());
  }
  const box=(g,m,...args)=>emit(g,m,unit,...args);
  function tube(g,m,x,y,z,r,h,top=r,n=far?10:24){
    const k=n+"/"+(top/r).toFixed(4);
    if(!round.has(k))round.set(k,new T.CylinderGeometry(top/r,1,1,n));
    emit(g,m,round.get(k),x,y,z,r,h,r);
  }
  function beam(g,m,a,b,w,d=w){
    const u=v(...b).sub(v(...a)),len=u.length();
    if(len<.0001)return;
    emit(g,m,unit,...v(...a).lerp(v(...b),.5).toArray(),w,len,d,new T.Quaternion().setFromUnitVectors(up,u.normalize()));
  }
  function face(g,m,a,b,c,d){
    if(!sheets.has(g))sheets.set(g,new Map());
    const byMat=sheets.get(g);if(!byMat.has(m))byMat.set(m,[]);
    const p=byMat.get(m);p.push(...a,...b,...c);if(d)p.push(...a,...c,...d);
    m.side=T.DoubleSide;
  }
  function slab(g,m,poly,y,h){
    const pts=poly.map(([x,z])=>new T.Vector2(x,z));
    const low=poly.map(([x,z])=>[x,y,z]),high=poly.map(([x,z])=>[x,y+h,z]);
    for(const [a,b,c] of T.ShapeUtils.triangulateShape(pts,[])){
      face(g,m,high[c],high[b],high[a]);face(g,m,low[a],low[b],low[c]);
    }
    poly.forEach((_,i)=>{const j=(i+1)%poly.length;face(g,m,low[i],low[j],high[j],high[i])});
  }
  // A panel frame with a centred along-edge coordinate and an outward offset.
  function edge([a,b],[c,d]){
    const w=Math.hypot(c-a,d-b),r=Math.atan2(b-d,c-a),cos=Math.cos(r),sin=Math.sin(r);
    const pt=(u,y,t=0)=>[(a+c)/2+u*cos+t*sin,y,(b+d)/2-u*sin+t*cos];
    const panel=(g,m,u,y,t,l,h,depth)=>box(g,m,...pt(u,y,t),l,h,depth,r);
    return {w,r,pt,panel};
  }
  function ring(poly,f){
    let area=0;
    for(let i=0;i<poly.length;i++){
      const [x,z]=poly[i],[u,t]=poly[(i+1)%poly.length];area+=x*t-z*u;
    }
    poly.forEach((a,i)=>{
      const b=poly[(i+1)%poly.length];f(area<0?edge(a,b):edge(b,a),i);
    });
  }
  function walk(g,pts,y,width,deck,rail,canopy){
    for(let i=1;i<pts.length;i++){
      const {w,panel}=edge(pts[i-1],pts[i]);
      panel(g,deck,0,y-.31,0,w+.25,.62,width);
      for(const side of [-1,1]){
        const z=side*(width/2-.1);
        panel(g,rail,0,y+1.1,z,w,.1,.12);
        if(!far)for(const h of [.22,.47,.72,.96])panel(g,rail,0,y+h,z,w,.035,.035);
        const n=Math.ceil(w/(canopy?4.5:2));
        for(let j=0;j<=n;j++)panel(g,rail,w*(j/n-.5),y+(canopy?1.7:.55),z,.11,canopy?3.4:1.1,.11);
      }
      if(canopy)panel(g,canopy,0,y+3.47,0,w+.24,.22,width+.34);
    }
  }
  const bark=mat(0x79624d),greens=[0x47633a,0x678044,0x376340].map(c=>mat(c,.97));
  const random=hk.rng(19922);
  const canopy=mat(0x547b36,.91,.01,{vertexColors:true,side:T.DoubleSide});
  let tuft,leaves;
  function tree(g,x,y,z,h){
    const r=h*.21;
    tube(g,bark,x,y+h*.28,z,h*.026,h*.56,h*.014,8);
    tuft??=new T.IcosahedronGeometry(1,0);
    if(!far)leaves??=hk.spray(9981,46);
    for(let i=0;i<10;i++){
      const a=i*2.4,w=i===9?0:r*(.45+random()*.64);
      const tx=x+Math.cos(a)*w,tz=z+Math.sin(a)*w,ty=y+h*(i===9?.89:.63+random()*.18);
      beam(g,bark,[x,y+.33*h,z],[tx,ty,tz],h*.018);
      emit(g,greens[i%3],tuft,tx,ty,tz,r*.85,r*.74,r*.76,a);
      if(!far)emit(g,canopy,leaves,tx,ty,tz,r*1.09,r*1.35,r*1.07,a);
    }
    hk.contact(g,x,y+.035,z,h*.92,h*.85,.49);
  }
  let sphere;
  function oval(g,m,x,y,z,a,b,c,r=0){
    sphere??=new T.SphereGeometry(1,far?8:16,far?6:12);
    emit(g,m,sphere,x,y,z,a,b,c,r);
  }
  // Glazed pedestrian galleries. Run past both portals to meet the facade
  // behind projecting fins. All heights are relative to the site datum.
  function gallery(g,a,b,y,w,deck,trim,pane){
    const {w:l,panel:p}=edge(a,b),n=Math.ceil(l/1.58);
    p(g,deck,0,y-.37,0,l+1.4,.74,w);
    p(g,deck,0,y+3.26,0,l+1.4,.35,w+.21);
    for(const s of [-1,1]){
      const z=s*w/2;
      p(g,pane,0,y+1.52,z,l+.91,3.07,.09);
      for(const h of [-.41,.18,2.95,3.31])p(g,trim,0,y+h,z,l+.91,.17,.22);
      for(let i=0;i<=n;i++)p(g,trim,(i/n-.5)*l,y+1.5,z,.09,3,.19);
      if(!far)for(const h of [.65,1.08])p(g,trim,0,y+h,z,l,.046,.16);
    }
    if(!far)for(let i=0;i<n;i++){
      const x=((i+.5)/n-.5)*l;
      p(g,trim,x,y-.76,0,.07,.08,w);
      p(g,trim,x,y+3.45,0,.04,.03,w);
    }
  }
  function done(views){
    for(const [g,byMat] of sheets)for(const [m,p] of byMat){
      const geo=new T.BufferGeometry();
      geo.setAttribute("position",new T.Float32BufferAttribute(p,3));geo.computeVertexNormals();
      g.add(new T.Mesh(geo,m));
    }
    for(const [g,byMat] of batches)for(const [m,byGeo] of byMat)for(const [geo,items] of byGeo){
      const mesh=new T.InstancedMesh(geo,m,items.length);
      items.forEach((matrix,i)=>mesh.setMatrixAt(i,matrix));mesh.computeBoundingBox();mesh.computeBoundingSphere();g.add(mesh);
    }
    root.userData.detailViews=views;hk.finish();return root;
  }
  return {T,hk,root,far,pi,mat,metal,glass,emit,box,tube,beam,face,slab,edge,ring,walk,tree,oval,gallery,body,base,roof,ground,done};
};
