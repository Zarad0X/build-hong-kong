// Street trees between the landmarks, grown by the shared kit (HK_PROPS.grove). Positions and crown
// widths are measured; heights follow from the width, and the species is a broad-leaved street tree or
// a royal palm. A dozen trees are grown once and set out again and again, turned and sized a little
// differently. Each tree has its leaves while the eye is within `reach` metres of it, the nearest `most` trees and `low` shrubs.
window.buildStreetTrees=function(id,{reach=420,most=240,low=400}={}){
  const T=window.THREE,root=new T.Group(),eye=new T.Vector3(),sizes=[2,2.6,3.3,4.2],{leaves=[1,1,1]}=window.HK_STREETS?.find(s=>s.id===id)??{};
  const models=[...sizes.flatMap(r=>[["camphor",1],["camphor",2],[r<2.3?"paperbark":"acacia",3]].map(([kind,seed])=>({r,h:3.6+r*1.6,kind,seed}))),...[9.2,9.8,10.3,10.8].map((h,seed)=>({r:1.7,h,kind:"palm",seed})),...[1,4,7,9].map(seed=>({r:2.1,h:7,kind:"foxtail",seed})),
    // Shrubs of a planter, where an area sets them out itself: two green ones and one with bronze leaves.
    {kind:"bush",seed:1,tint:[.98,.74,.88]},{kind:"bush",seed:2,tint:[.8,.64,.75]},{kind:"bush",seed:3,tint:[1.25,.6,.68]}],bushes=models.length-3;
  // Tufts for the crowns of old trees, which an area draws limb by limb (old.js); from afar both are one dappled lump, as dark as the leaves,
  // and the two green shrubs are one as well; the third size of tree, the largest acacia, a terminalia and a thin tree are then the second size drawn larger.
  const tufts=window.HK_STREET_OLD?models.push({kind:"tuft",seed:1},{kind:"tuft",seed:2},{kind:"tuft",seed:3,tint:[1.75,1.62,1.15]})-3:0;
  // Terminalias of gardens, in level tiers: only where an area asks for one, by a fourth value below 0, the height in decimetres.
  const tiers=(window.HK_STREET_FRONTS?.[id]?.shrubs??[]).some(q=>q[5]===3&&q[4]<0)?models.push({kind:"terminalia",r:3,h:8,seed:3,tint:[.62,.7,.95]})-1:0;
  // Thin trees with loose light crowns, likewise only where asked for: a fourth value of .25.
  const loose=(window.HK_STREET_FRONTS?.[id]?.shrubs??[]).some(q=>q[5]===3&&q[4]===.25)?[5,11].map(seed=>models.push({kind:"slender",r:2.6,h:8.8,seed,thin:.5,leaf:.72,tint:[1.7,1.35,1.6]})-1):[];
  const planted=(x,y,z,r,kind)=>{
    if(kind===.25){const s=Math.abs(Math.round(x*7.3+z*13.7)),v=(s*.61803)%1;return {x,z,n:loose[s%2],d:0,early:.75+.5*((v*7.31)%1),matrix:new T.Matrix4().compose(new T.Vector3(x,y,z),new T.Quaternion().setFromAxisAngle(new T.Vector3(0,1,0),v*Math.PI*2),new T.Vector3(r/2.6,.84+.3*v,r/2.6))};}
    if(kind===.5)return {...planted(x,y,z,r,0),pale:true,early:.4};
    const palm=kind;
    const s=Math.abs(Math.round(x*7.3+z*13.7)),v=(s*.61803)%1,w=(s*.37139)%1;
    if(palm<0)return {x,z,n:tiers,d:0,early:.75+.5*((v*7.31)%1),matrix:new T.Matrix4().compose(new T.Vector3(x,y,z),new T.Quaternion().setFromAxisAngle(new T.Vector3(0,1,0),w*Math.PI*2),new T.Vector3(r/3,-palm/80,r/3))};
    let size=0;sizes.forEach((q,i)=>{if(Math.abs(q-r)<Math.abs(sizes[size]-r))size=i;});
    const n=palm?bushes-1-(palm>1?s%4:4+s%4):size*3+(w>.72?2:s%2),m=models[n],k=palm>1?palm*(.95+.1*v)/10/m.h:palm?.9+.25*v:r/m.r;
    return {x,z,n,d:0,early:.75+.5*((v*7.31)%1),matrix:new T.Matrix4().compose(new T.Vector3(x,y,z),new T.Quaternion().setFromAxisAngle(new T.Vector3(0,1,0),w*Math.PI*2),new T.Vector3(k,(palm?k:.86+.3*v),k))};
  };
  const trees=window.HK_STREET_TREES[id].map(([x,z,r,palm])=>planted(x/10,0,z/10,r/10,palm));
  // What an area sets out itself: shrubs [x, y, z, width, height, 1 for bronze leaves 2 for a tuft, 4 for a sunlit one or 5 for one in the dark of a crown], and trees that stand on a terrace or in a garden: [x, y, z, crown radius, as the fourth value of a street tree, 3].
  // A fourth value of .25 is a thin tree with a loose light crown, one of .5 a broad-leaved tree in flower, light yellow-green.
  for(const [x,y,z,wide,high,bronze] of window.HK_STREET_FRONTS?.[id]?.shrubs??[]){if(bronze===3){trees.push(planted(x,y,z,wide,high));continue;}const v=Math.abs(x*7.3+z*13.7)%1;trees.push({x,z,low:true,dark:bronze===5,n:bronze===4?tufts+2:bronze===2||bronze===5?tufts+(v>.5?1:0):bushes+(bronze?2:v>.5?1:0),d:0,early:(bronze===2||bronze>3||wide>2.5?1:3)+(bronze===2||bronze>3?.2:1)*v,matrix:new T.Matrix4().compose(new T.Vector3(x,y,z),new T.Quaternion().setFromAxisAngle(new T.Vector3(0,1,0),v*Math.PI*2),new T.Vector3(wide,high,wide))});}
  const lump=n=>tufts&&(n===tufts+1||n===tufts+2)?tufts:n===bushes+1?bushes:tiers&&n===tiers?5:loose.includes(n)?3:n>5&&n<9?n-3:n===11?5:n===14||n===15?n-2:n,counts=models.map((_,n)=>trees.filter(tree=>tree.n===n).length),lumps=models.map((_,n)=>trees.filter(tree=>lump(tree.n)===n).length);
  const enlarged=({n,matrix})=>{const m=models[n],l=models[lump(n)];return m===l||!m.h?matrix:matrix.clone().scale(new T.Vector3(m.r/l.r,m.h/l.h,m.r/l.r));};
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
  // One tier of every model: instanced copies of what the kit grows, cut off at the ground, which hides nothing on the map.
  function tier(detail){
    const parts=models.map((m,n)=>{
      const copies=(detail==="map"?lumps:counts)[n];if(!copies)return [];
      const group=new T.Group(),grow=window.HK_PROPS.grove({group,seed:"street"+n},detail),bright=detail==="map"?1.12:1;
      if(m.kind==="palm"||m.kind==="foxtail")grow.palm(0,0,0,m.h,{kind:m.kind==="palm"?"royal":m.kind,seed:m.seed});
      else if(m.kind==="tuft"&&detail==="map")grow.shrubs([[0,0]],{height:1,width:1,kind:"dark",tint:[.98,.98,.82].map((k,i)=>k*(m.tint?.[i]??1)),seed:m.seed});
      else if(m.kind==="tuft"){const {tuft,TUFT:[w,h]}=window.HK_STREET_OLD;tuft(grow,m.seed,m.tint);group.scale.set(1/w,1/h,1/w);}
      else if(m.kind==="bush")grow.shrubs([[0,0]],{height:1,width:1,kind:"dark",tint:m.tint.map(k=>k*(detail==="map"?1.9:1)),seed:m.seed});
      else grow.tree(0,0,0,m.h,{kind:m.kind,spread:m.r*2.15,seed:m.seed,...(m.thin?{thin:m.thin,leaf:m.leaf}:{}),tint:[[1.02,1,.95],[.93,.97,.86],[1.1,1.03,.9]][n%3].map((k,i)=>k*bright*leaves[i]*(m.tint?.[i]??1))});
      grow.plant("street");group.updateMatrixWorld(true);
      const list=[];group.traverse(o=>{if(!o.isMesh)return;const g=o.geometry.clone();g.applyMatrix4(o.matrixWorld);{const p=g.attributes.position;for(let i=0;i<p.count;i++)if(p.getY(i)<0&&m.kind!=="bush")p.setY(i,0);}if(detail==="map"&&m.kind!=="palm"&&m.kind!=="foxtail"&&m.kind!=="bush")rough(g);const copy=new T.InstancedMesh(g,o.material,copies);copy.count=0;copy.boundingSphere=wide;copy.name="street-trees";root.add(copy);list.push(copy);});
      return list;
    });
    // Sending a list again stalls the drawing, so a model keeps the one it has until a tree joins or leaves it.
    const sent=models.map(()=>null),light=models.map((_,n)=>trees.some(tree=>(tree.pale||tree.dark)&&(detail==="map"?lump(tree.n):tree.n)===n)),PLAIN=new T.Color(1,1,1),PALE=new T.Color(2,1.7,1.6),DARK=new T.Color(.42,.5,.5);
    return {set(chosen){
      const lists=models.map(()=>[]);for(const tree of trees)if(chosen.has(tree))lists[detail==="map"?lump(tree.n):tree.n].push(tree);
      lists.forEach((list,i)=>{
        if(sent[i]&&sent[i].length===list.length&&list.every((tree,k)=>tree===sent[i][k]))return;
        sent[i]=list;
        for(const mesh of parts[i]){list.forEach((tree,k)=>mesh.setMatrixAt(k,detail==="map"?tree.far??=enlarged(tree):tree.matrix));if(light[i]&&(detail==="map"||mesh.material.alphaTest))list.forEach((tree,k)=>mesh.setColorAt(k,tree.pale?PALE:tree.dark?DARK:PLAIN));if(mesh.instanceColor)mesh.instanceColor.needsUpdate=true;mesh.count=list.length;mesh.visible=list.length>0;mesh.instanceMatrix.needsUpdate=true;}
      });
    }};
  }
  const far=tier("map");let near=null,last=null,shown=false;far.set(new Set(trees));
  root.userData.eye=eye;
  // `at`: the eye in the metres of this surface; `allowed`: the leaves are loaded and the view is close.
  root.userData.update=(at,allowed)=>{
    window.HK_STREET_TRAFFIC?.[id]?.root?.userData.update(at,allowed);   // the buses and taxis, which stand in the waterfront (tst-traffic.js), are built in full with the leaves
    if(allowed===shown&&(!allowed||last&&last.distanceToSquared(at)<36))return;
    shown=allowed;last=(last??new T.Vector3()).copy(at);
    if(allowed)near??=tier("mapExterior");
    if(!near)return;
    // Every tree changes at a distance of its own, so no ring moves across the streets.
    for(const tree of trees)tree.d=Math.hypot(at.x-tree.x,at.y,at.z-tree.z)*tree.early;
    // Trees and the many low shrubs are counted apart: a hedge must not take the leaves of the trees above it.
    const close=(small,n)=>trees.filter(tree=>!tree.low===!small&&tree.d<reach).sort((a,b)=>a.d-b.d).slice(0,n),taken=new Set(allowed?[...close(false,most),...close(true,low)]:[]);
    near.set(taken);far.set(new Set(trees.filter(tree=>!taken.has(tree))));
  };
  return root;
};
