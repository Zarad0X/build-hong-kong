// Street trees between the landmarks, grown by the shared kit (HK_PROPS.grove). Positions and crown
// widths are measured; heights follow from the width, and the species is a broad-leaved street tree or
// a royal palm. A dozen trees are grown once and set out again and again, turned and sized a little
// differently. Each tree has its leaves while the eye is within `reach` metres of it, the nearest `most`.
window.buildStreetTrees=function(id,{reach=420,most=340}={}){
  const T=window.THREE,root=new T.Group(),eye=new T.Vector3(),sizes=[2,2.6,3.3,4.2];
  const models=[...sizes.flatMap(r=>[["camphor",1],["camphor",2],[r<2.3?"paperbark":"acacia",3]].map(([kind,seed])=>({r,h:3.6+r*1.6,kind,seed}))),{r:1.7,h:9.5,kind:"palm",seed:1},{r:1.7,h:10.5,kind:"palm",seed:2}];
  const trees=window.HK_STREET_TREES[id].map(([a,b,c,palm])=>{
    const x=a/10,z=b/10,r=c/10,s=Math.abs(Math.round(x*7.3+z*13.7)),v=(s*.61803)%1,w=(s*.37139)%1;
    let size=0;sizes.forEach((q,i)=>{if(Math.abs(q-r)<Math.abs(sizes[size]-r))size=i;});
    const n=palm?models.length-1-s%2:size*3+(w>.72?2:s%2),m=models[n],k=palm?.9+.25*v:r/m.r;
    return {x,z,n,d:0,matrix:new T.Matrix4().compose(new T.Vector3(x,0,z),new T.Quaternion().setFromAxisAngle(new T.Vector3(0,1,0),w*Math.PI*2),new T.Vector3(k,(palm?k:.86+.3*v),k))};
  });
  const counts=models.map((_,n)=>trees.filter(tree=>tree.n===n).length);
  const middle=new T.Vector3(),wide=new T.Sphere();for(const t of trees)middle.add(t);middle.y=0;middle.divideScalar(trees.length||1);
  wide.set(middle,Math.max(...trees.map(t=>Math.hypot(t.x-middle.x,t.z-middle.z)))+15);
  // One tier of every model: instanced copies of what the kit grows.
  function tier(detail){
    const parts=models.map((m,n)=>{
      if(!counts[n])return [];
      const group=new T.Group(),grow=window.HK_PROPS.grove({group,seed:"street"+n},detail),bright=detail==="map"?1.3:1;
      if(m.kind==="palm")grow.palm(0,0,0,m.h,{kind:"royal",seed:m.seed});
      else grow.tree(0,0,0,m.h,{kind:m.kind,spread:m.r*2.15,seed:m.seed,tint:[[1.02,1,.95],[.93,.97,.86],[1.1,1.03,.9]][n%3].map(k=>k*bright)});
      grow.plant("street");group.updateMatrixWorld(true);
      const list=[];group.traverse(o=>{if(!o.isMesh)return;const g=o.geometry.clone();g.applyMatrix4(o.matrixWorld);const copy=new T.InstancedMesh(g,o.material,counts[n]);copy.count=0;copy.boundingSphere=wide;copy.name="street-trees";root.add(copy);list.push(copy);});
      return list;
    });
    return {set(chosen){
      const n=models.map(()=>0);for(const tree of chosen){for(const mesh of parts[tree.n])mesh.setMatrixAt(n[tree.n],tree.matrix);n[tree.n]++;}
      parts.forEach((list,i)=>{for(const mesh of list){mesh.count=n[i];mesh.visible=n[i]>0;mesh.instanceMatrix.needsUpdate=true;}});
    }};
  }
  const far=tier("map");let near=null,last=null,shown=false;far.set(trees);
  root.userData.eye=eye;
  // `at`: the eye in the metres of this surface; `allowed`: the leaves are loaded and the view is close.
  root.userData.update=(at,allowed)=>{
    if(allowed===shown&&(!allowed||last&&last.distanceToSquared(at)<36))return;
    shown=allowed;last=(last??new T.Vector3()).copy(at);
    if(allowed)near??=tier("mapExterior");
    if(!near)return;
    for(const tree of trees)tree.d=Math.hypot(at.x-tree.x,at.y,at.z-tree.z);
    const close=allowed?trees.filter(tree=>tree.d<reach).sort((a,b)=>a.d-b.d).slice(0,most):[],taken=new Set(close);
    near.set(close);far.set(trees.filter(tree=>!taken.has(tree)));
  };
  return root;
};
