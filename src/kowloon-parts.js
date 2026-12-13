// Shared metre-scale frontage tools. +Z points out of each local elevation.
// Instances and folded sheets are pooled by finish within one landmark.
window.kowloonParts=function(detail,name){
  const T=THREE,root=new T.Group(),hk=makeHKFinishes(root,detail),far=hk.far;
  const studio=!far&&!hk.atlas&&detail!=="district";
  root.userData.toLocal=hk.toLocal;
  const pi=Math.PI,v=(x,y,z)=>new T.Vector3(x,y,z),rand=hk.rng(({hkmoa:37664699,rosewood:668219664,regent:184694956,avenue:667356811})[name]||120833435);
  const unit=new T.BoxGeometry(),column=new T.CylinderGeometry(1,1,1,far?8:14),sphere=new T.IcosahedronGeometry(1,far?0:1);
  const up=v(0,1,0),dummy=new T.Object3D(),sets=new Map(),faces=new Map();
  const material=(color,roughness=.79,extra={})=>new T.MeshStandardMaterial({color,roughness,side:T.DoubleSide,...extra});
  const m={cream:material("#eadfca"),highlight:material("#fcf1dc"),shade:material("#ad9d86"),pale:material("#d9d5c8"),
    granite:material("#b3a79b"),paver:material("#b59d88"),iron:material("#253134",.47,{metalness:.35}),
    brass:material("#b7975a",.4,{metalness:.52}),silver:material("#98a4a4",.4,{metalness:.42}),
    seal:material("#1d2428"),glass:material("#345062",.31),light:material("#62838a",.28),
    warm:material("#8a7254",.39),glow:material("#f6d8a0",.45,{emissive:0xffc777,emissiveIntensity:.28}),
    bark:material("#5d4631"),green:material("#456034"),leaf:material("#7c9841",.86,{vertexColors:true})};
  for(const [key,k] of [["glass",.31],["light",.39],["warm",.18]])hk.glass(key,m[key],k,name==="hkmoa"?43:111,1.65);
  for(const mat of [m.brass,m.silver,m.iron])hk.satin(mat,.54);
  hk.masonry(m.granite,1.24,.61,2);hk.masonry(m.paver,.47,.23,1);
  const group=(s)=>{const g=new T.Group();g.name=name+"_"+s;root.add(g);return g};
  const street=group("street"),body=group("structure");
  function put(g,mat,pos,size,rot=0,p=body){
    const key=[g.id,mat.id,p.id].join("/");
    if(!sets.has(key))sets.set(key,{g,mat,p,poses:[]});
    dummy.position.copy(pos);dummy.scale.copy(size);
    if(typeof rot==="number")dummy.rotation.set(0,rot,0);
    else dummy.quaternion.copy(rot);
    dummy.updateMatrix();sets.get(key).poses.push(dummy.matrix.clone());
  }
  function line(mat,a,b,r,d=0,p=body){
    const dir=b.clone().sub(a),len=dir.length();if(len<.00001)return;
    put(d?unit:column,mat,a.clone().lerp(b,.5),v(r,len,d||r),new T.Quaternion().setFromUnitVectors(up,dir.normalize()),p);
  }
  function frame(x=0,z=0,t=0,p=body,y=0){
    const c=Math.cos(t),s=Math.sin(t);
    const at=(u,h,d)=>v(x+u*c+d*s,y+h,z+d*c-u*s);
    return {at,t,p,
      box:(mat,u,h,d,w,H,D,a=0)=>put(unit,mat,at(u,h,d),v(w,H,D),t+a,p),
      cyl:(mat,u,h,d,r,H,r2=r)=>put(column,mat,at(u,h,d),v(r,H,r2),t,p),
      ball:(mat,u,h,d,w,H,D)=>put(sphere,mat,at(u,h,d),v(w,H,D),t,p),
      beam:(mat,a,b,r,d)=>line(mat,at(...a),at(...b),r,d,p),
      label:(text,u,h,d,w,H,tint="#ffe0ad",font="Arial")=>{if(!far){const q=at(u,h,d);return hk.lettering(p,text,w,H,q.x,q.y,q.z,t,tint,font)}},
      sub:(u,d,a=0,h=0)=>{const q=at(u,h,d);return frame(q.x,q.z,a+t,p,q.y)}
    };
  }
  const base=frame(),pavement=frame(0,0,0,street);
  function tri(mat,a,b,c){
    if(!faces.has(mat))faces.set(mat,[]);
    faces.get(mat).push(a.x,a.y,a.z,b.x,b.y,b.z,c.x,c.y,c.z);
  }
  function quad(mat,a,b,c,d){tri(mat,a,b,d);tri(mat,b,c,d)}
  function slab(mat,path,lo,hi,side=mat){
    const pts=path.map(([x,z])=>v(x,hi,z));
    for(const [a,b,c] of T.ShapeUtils.triangulateShape(path.map(q=>new T.Vector2(...q)),[])){
      tri(mat,pts[c],pts[b],pts[a]);
      if(lo<hi)tri(side,...[a,b,c].map(i=>pts[i].clone().setY(lo)));
    }
    if(lo<hi)for(let i=0;i<pts.length;i++){
      const a=pts[i],b=pts[(i+1)%pts.length];
      quad(side,a,b,b.clone().setY(lo),a.clone().setY(lo));
    }
  }
  function edges(poly,visit){
    poly.forEach(([x,z],i)=>{
      const [u,w]=poly[(i+1)%poly.length];
      visit(frame(x,z,Math.atan2(z-w,u-x)),Math.hypot(u-x,w-z),i);
    });
  }
  function rail(f,x,y,z,w,mat=m.silver){
    const n=Math.ceil(w/1.51);
    for(let j=0;j<=n;j++)f.box(mat,x+w*(j/n-.5),y+.555,z,.052,1.11,.052);
    for(const h of [.13,.58,1.09])f.box(mat,x,y+h,z,w,.046,.048);
    if(!far)for(let j=1;j<n*5;j++)if(j%5)f.box(mat,x+w*(j/(n*5)-.5),y+.52,z,.018,.857,.018);
  }
  const spray=hk.spray(471,28),greens=["#4c733d","#72823e","#456335","#364e32"].map(c=>material(c));
  function shrub(f,x,y,z,w,h,d){
    f.ball(greens[Math.floor(rand()*4)],x,y,z,w,h,d);
    if(!far)put(spray,m.leaf,f.at(x,y+h*.45,z),v(w*1.22,h*1.43,d*1.21),rand()*6,f.p);
  }
  function tree(f,x,y,z,h){
    f.cyl(m.bark,x,y+h*.31,z,.033*h,h*.62);
    for(let j=0;j<13;j++){
      const a=j*2.4,r=(.12+rand()*.23)*h,u=x+r*Math.cos(a),d=z+r*Math.sin(a),k=y+h*(.59+rand()*.31);
      f.beam(m.bark,[x,y+.36*h,z],[u,k,d],h*.012);
      shrub(f,u,k,d,.213*h,.159*h,.221*h);
    }
    hk.contact(f.p,...f.at(x,y+.02,z).toArray(),h*1.47,h*1.26,.66);
  }
  // A continuous rectangular ribbon, including the narrow edge and underside.
  function sweep(mat,at,across,n){
    let a;
    for(let i=0;i<=n;i++){
      const t=i/n,c=at(t),[u,w]=across(t);
      const b=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([l,d])=>c.clone().addScaledVector(u,l).addScaledVector(w,d));
      if(a)for(let j=0;j<4;j++)quad(mat,a[j],a[(j+1)%4],b[(j+1)%4],b[j]);
      if(i===0||i===n)quad(mat,...b);
      a=b;
    }
  }
  function ellipse(f,x,z,rx,rz,n=48){
    return Array.from({length:n},(_,i)=>{
      const a=2*pi*i/n,q=f.at(x+Math.cos(a)*rx,0,z+Math.sin(a)*rz);
      return [q.x,q.z];
    });
  }
  const tail=material("#aa2921");
  function car(x,z,a,paint,y=0){
    const dark=m.iron,red=tail;
    const f=frame(x,z,a,body,y);
    hk.contact(body,x,y+.081,z,7.23,3.09,.92);
    f.box(dark,0,.345,0,5.94,.205,1.932);
    const shape=[[-3,.72,.97],[-2.79,.956,1.04],[-2.33,1.006,1.122],[-1.23,.979,1.142],[-.56,.852,1.621],[.1,.817,1.698],[1.276,.843,1.67],[1.97,.936,1.221],[2.72,.983,1.044],[2.95,.787,.921]];
    for(let i=1;i<shape.length;i++){
      const cut=([u,w,h],s)=>[[u,.343,.93*s*w],[u,.91,s*w],[u,1.059,.985*s*w],[u,h,.869*s*w],[u,h+.049,0]].map(q=>f.at(...q));
      for(const s of [-1,1]){
        const A=cut(shape[i-1],s),B=cut(shape[i],s);
        for(let k=0;k<4;k++)quad(k===2&&i>=4&&i<=7||k===3&&(i===4||i===7)?m.glass:paint,A[k],B[k],B[k+1],A[k+1]);
        line(m.silver,A[2],B[2],.018);
        if(i===4||i===7)line(paint,A[2],B[3],.062);
        if(i===9||i===1)for(let k=0;k<2;k++){
          const a=i===1?A:B;
          quad(paint,a[k],a[k+1],f.at(shape[i===1?0:9][0],a[k+1].y-y,0),f.at(shape[i===1?0:9][0],a[k].y-y,0));
        }
      }
    }
    f.box(paint,-1.99,1.084,0,1.948,.111,1.958);

    for(const s of [-1,1]){
      for(const d of [-1.95,1.886]){
        for(const [k,r,mat] of [[.891,.407,m.seal],[1.01,.266,m.silver],[1.048,.165,dark],[1.061,.141,m.silver]]){
          f.beam(mat,[d,.49,k*s],[d,.49,(k+.109)*s],r);
        }
      }
      f.box(m.silver,0,.484,1.003*s,5.66,.048,.033);
      f.box(m.silver,.44,1.062,.935*s,3.402,.046,.049);
      f.beam(paint,[.236,1.091,s*.854],[.236,1.68,s*.724],.058);
      f.box(red,2.932,.86,.72*s,.071,.231,.17);
      f.box(m.glow,-2.98,.891,.718*s,.102,.178,.484);
      f.box(m.silver,-.881,1.161,s*1.069,.281,.143,.283);
      for(const k of [-.022,.374])f.box(m.silver,k,1.015,s*1.023,.211,.046,.041);
    }
    f.box(dark,-2.994,.824,0,.076,.656,.883);
    for(let i=-8;i<=8;i++)f.box(m.silver,-3.046,.825,i*.049,.047,.614,.024);
    f.box(m.silver,-3.023,1.167,0,.131,.087,.894);
    f.ball(m.silver,-2.864,1.312,0,.037,.093,.061);
  }
  function finish(){
    for(const {g,mat,p,poses} of sets.values()){
      const mesh=new T.InstancedMesh(g,mat,poses.length);
      poses.forEach((a,i)=>mesh.setMatrixAt(i,a));mesh.computeBoundingBox();p.add(mesh);
    }
    for(const [mat,pts] of faces){
      const g=new T.BufferGeometry();
      g.setAttribute("position",new T.Float32BufferAttribute(pts,3));g.computeVertexNormals();
      body.add(new T.Mesh(g,mat));
    }
    hk.finish();
    for(const target of [m.glass,m.light,m.warm])target.emissive.set(0);
    root.userData.setPreviewView=view=>{
      const dark=view==="night";
      hk.strength.value=dark?.17:1;
      m.glow.emissiveIntensity=dark?2.16:.28;
      m.warm.emissive.setHex(dark?0xcb712b:0);m.glass.emissive.setHex(dark?0x0c1419:0);
      m.light.emissive.setHex(dark?0x594024:0);
    };
    return root;
  }
  return {T,pi,root,body,street,frame,base,pavement,far,studio,hk,m,v,rand,material,put,line,quad,tri,slab,edges,rail,tree,shrub,sweep,ellipse,car,finish};
};
