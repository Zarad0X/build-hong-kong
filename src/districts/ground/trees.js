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
    return {x,z,n,d:0,early:.75+.5*((v*7.31)%1),matrix:new T.Matrix4().compose(new T.Vector3(x,0,z),new T.Quaternion().setFromAxisAngle(new T.Vector3(0,1,0),w*Math.PI*2),new T.Vector3(k,(palm?k:.86+.3*v),k))};
  });
  const counts=models.map((_,n)=>trees.filter(tree=>tree.n===n).length);
  const middle=new T.Vector3(),wide=new T.Sphere();for(const t of trees)middle.add(t);middle.y=0;middle.divideScalar(trees.length||1);
  wide.set(middle,Math.max(...trees.map(t=>Math.hypot(t.x-middle.x,t.z-middle.z)))+15);
  // From afar a crown is lumpy and dappled, not a smooth ball: corners move in and out and differ in tone.
  function rough(g){
    const at=g.attributes.position,to=g.attributes.normal;g.computeBoundingBox();const mid=g.boundingBox.getCenter(new T.Vector3()),tall=g.boundingBox.max.y;
    if(mid.y<tall*.35)return;
    const tone=new Float32Array(at.count*3),old=g.attributes.color,p=new T.Vector3(),hash=(a,b,c)=>{const v=Math.sin(a*12.99+b*78.23+c*37.72)*43758.5;return v-Math.floor(v);};
    for(let i=0;i<at.count;i++){
      p.fromBufferAttribute(at,i);const q=[p.x,p.y,p.z].map(v=>Math.round(v*20)/20),a=hash(...q),b=hash(q[2],q[0],q[1]),c=hash(q[1],q[2],q[0]);
      p.sub(mid).multiplyScalar(.84+.34*a).add(mid);at.setXYZ(i,p.x,p.y,p.z);
      const l=new T.Vector3(to.getX(i)+(a-.5)*1.1,to.getY(i)+(b-.5)*1.1,to.getZ(i)+(c-.5)*1.1).normalize();to.setXYZ(i,l.x,l.y,l.z);
      const k=.5+.68*b;for(let j=0;j<3;j++)tone[i*3+j]=(old?old.getComponent(i,j):1)*k;
    }
    if(old)g.setAttribute("color",new T.BufferAttribute(tone,3));
  }
  // One tier of every model: instanced copies of what the kit grows.
  function tier(detail){
    const parts=models.map((m,n)=>{
      if(!counts[n])return [];
      const group=new T.Group(),grow=window.HK_PROPS.grove({group,seed:"street"+n},detail),bright=detail==="map"?1.12:1;
      if(m.kind==="palm")grow.palm(0,0,0,m.h,{kind:"royal",seed:m.seed});
      else grow.tree(0,0,0,m.h,{kind:m.kind,spread:m.r*2.15,seed:m.seed,tint:[[1.02,1,.95],[.93,.97,.86],[1.1,1.03,.9]][n%3].map(k=>k*bright)});
      grow.plant("street");group.updateMatrixWorld(true);
      const list=[];group.traverse(o=>{if(!o.isMesh)return;const g=o.geometry.clone();g.applyMatrix4(o.matrixWorld);if(detail==="map"&&m.kind!=="palm")rough(g);const copy=new T.InstancedMesh(g,o.material,counts[n]);copy.count=0;copy.boundingSphere=wide;copy.name="street-trees";root.add(copy);list.push(copy);});
      return list;
    });
    // Sending a list again stalls the drawing, so a model keeps the one it has until a tree joins or leaves it.
    const sent=models.map(()=>null);
    return {set(chosen){
      const lists=models.map(()=>[]);for(const tree of trees)if(chosen.has(tree))lists[tree.n].push(tree);
      lists.forEach((list,i)=>{
        if(sent[i]&&sent[i].length===list.length&&list.every((tree,k)=>tree===sent[i][k]))return;
        sent[i]=list;
        for(const mesh of parts[i]){list.forEach((tree,k)=>mesh.setMatrixAt(k,tree.matrix));mesh.count=list.length;mesh.visible=list.length>0;mesh.instanceMatrix.needsUpdate=true;}
      });
    }};
  }
  const far=tier("map");let near=null,last=null,shown=false;far.set(new Set(trees));
  root.userData.eye=eye;
  // `at`: the eye in the metres of this surface; `allowed`: the leaves are loaded and the view is close.
  root.userData.update=(at,allowed)=>{
    if(allowed===shown&&(!allowed||last&&last.distanceToSquared(at)<36))return;
    shown=allowed;last=(last??new T.Vector3()).copy(at);
    if(allowed)near??=tier("mapExterior");
    if(!near)return;
    // Every tree changes at a distance of its own, so no ring moves across the streets.
    for(const tree of trees)tree.d=Math.hypot(at.x-tree.x,at.y,at.z-tree.z)*tree.early;
    const close=allowed?trees.filter(tree=>tree.d<reach).sort((a,b)=>a.d-b.d).slice(0,most):[],taken=new Set(close);
    near.set(taken);far.set(new Set(trees.filter(tree=>!taken.has(tree))));
  };
  return root;
};
