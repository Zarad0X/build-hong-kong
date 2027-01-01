// Surfaces that flicker while the map turns: two faces of different materials lying in one plane, or
// closer than the depth buffer can tell apart. Each frame the one or the other wins.
//
//   npm run flicker -- <id> ...    places in model metres, largest first; <id> may also be a street area
//
// Every triangle of the close exterior is put on a grid in its own plane; a cell that two materials
// claim within `gap` metres, both facing the same way, is counted. Glass and other see-through sheets are left out,
// and so are patches under `least` square metres.
import {fileURLToPath} from "node:url";
import {loadRegistry} from "./registry.mjs";
import {atlasContext} from "./sandbox.mjs";

export const flickerRule={cell:.25,gap:.025,least:1.5,indoors:.004};

export function flickerReport(ctx,model,{cell,gap,least,indoors}=flickerRule){
  const T=ctx.THREE,planes=new Map(),m=new T.Matrix4(),one=new T.Matrix4(),p=[0,1,2].map(()=>new T.Vector3()),n=new T.Vector3(),e=new T.Vector3();
  model.updateMatrixWorld(true);
  model.traverseVisible(o=>{
    if(!o.isMesh||Array.isArray(o.material)||!o.material||o.material.transparent||o.material.alphaTest>0||o.material.polygonOffset)return;
    const at=o.geometry.attributes.position,ix=o.geometry.index,count=ix?ix.count:at.count;
    for(let k=0;k<(o.isInstancedMesh?o.count:1);k++){
      m.copy(o.matrixWorld);if(o.isInstancedMesh){o.getMatrixAt(k,one);m.multiply(one);}
      for(let i=0;i<count;i+=3){
        for(let j=0;j<3;j++)p[j].fromBufferAttribute(at,ix?ix.getX(i+j):i+j).applyMatrix4(m);
        n.subVectors(p[1],p[0]).cross(e.subVectors(p[2],p[0]));const area=n.length()/2;if(area<cell*cell*2)continue;n.normalize();
        // A sheet seen from both sides may be wound either way.
        if(o.material.side===T.DoubleSide&&(n.y<-.01||Math.abs(n.y)<.01&&(n.x<-.001||Math.abs(n.x)<.001&&n.z<0)))n.negate();
        if(n.y<-.5)continue;
        const d=n.dot(p[0]),key=[n.x,n.y,n.z].map(v=>Math.round(v*200)).join();
        if(!planes.has(key))planes.set(key,[]);
        planes.get(key).push({d,n:n.clone(),p:p.map(v=>v.clone()),mat:o.material,name:o.parent?.name||o.name});
      }
    }
  });
  const found=new Map();
  for(const list of planes.values()){
    list.sort((a,b)=>a.d-b.d);
    for(let s=0;s<list.length;){
      let t=s+1;while(t<list.length&&list[t].d-list[t-1].d<gap)t++;
      const group=list.slice(s,t);s=t;
      if(new Set(group.map(g=>g.mat)).size<2)continue;
      const N=group[0].n,u=new T.Vector3(),v=new T.Vector3();u.set(Math.abs(N.y)>.7?1:0,Math.abs(N.y)>.7?0:1,0).cross(N).normalize();v.crossVectors(N,u);
      const grid=new Map();
      for(const g of group){
        const q=g.p.map(w=>[w.dot(u)/cell,w.dot(v)/cell]),x0=Math.min(...q.map(a=>a[0])),x1=Math.max(...q.map(a=>a[0])),y0=Math.min(...q.map(a=>a[1])),y1=Math.max(...q.map(a=>a[1]));
        const cross=(a,b,x,y)=>(b[0]-a[0])*(y-a[1])-(b[1]-a[1])*(x-a[0]);
        for(let i=Math.floor(x0);i<=x1;i++)for(let j=Math.floor(y0);j<=y1;j++){
          const c=[cross(q[0],q[1],i+.5,j+.5),cross(q[1],q[2],i+.5,j+.5),cross(q[2],q[0],i+.5,j+.5)];
          if(!(c.every(w=>w>=0)||c.every(w=>w<=0)))continue;
          const id=i+","+j,old=grid.get(id);
          if(!old){grid.set(id,g);continue;}
          if(old.mat===g.mat||Math.abs(old.d-g.d)>=gap){if(g.d>old.d)grid.set(id,g);continue;}
          const pair=[old,g].map(w=>w.name+" #"+w.mat.color?.getHexString()).sort().join("  |  ");
          if(!found.has(pair))found.set(pair,{pair,area:0,seen:new Set(),at:[]});
          const f=found.get(pair),spot=key3(N)+id;if(f.seen.has(spot))continue;f.seen.add(spot);f.area+=cell*cell;
          if(f.at.length<400||f.seen.size%23===0){const q=new T.Vector3().addScaledVector(u,(i+.5)*cell).addScaledVector(v,(j+.5)*cell).addScaledVector(N,g.d);q.n=N;q.close=Math.abs(old.d-g.d)<indoors;f.at.push(q);}
        }
      }
    }
  }
  function key3(N){return N.x.toFixed(2)+N.y.toFixed(2)+N.z.toFixed(2)+"/";}
  // Where one solid stands on another, or a rail lies on a pane, their touching faces share a plane too, but nobody sees
  // them. A place counts only if nothing lies on it and the air before it leads to the open: out of a yard or an arcade
  // as well, but not out of the inside of a solid. What is seen only from within is never seen from afar, where the depth
  // buffer is coarse: there only faces closer than `indoors` count.
  const some=[...found.values()].filter(f=>f.area>=least);
  if(some.length){
    const air=openAir(T,model);
    for(const f of some){
      const step=Math.max(1,Math.floor(f.at.length/25)),few=f.at.filter((_,i)=>i%step===0).slice(0,25);
      f.area*=few.filter(q=>air(q,q.n,q.close)||air(q,q.n.clone().negate(),q.close)).length/few.length;
    }
  }
  return [...found.values()].filter(f=>f.area>=least).sort((a,b)=>b.area-a.area).map(({pair,area,at})=>{
    const lo=at[0].clone(),hi=at[0].clone();for(const w of at){lo.min(w);hi.max(w);}
    return {pair,area:+area.toFixed(1),from:lo.toArray().map(w=>+w.toFixed(1)),to:hi.toArray().map(w=>+w.toFixed(1))};
  });
}

// Tells whether one can come from the open air to a point of a surface, seen along `n`. Everything solid is put on a
// grid of `cell` metres and the air is filled in from outside; what the filling reaches is open.
function openAir(T,model,cell=.4){
  const tris=[],m=new T.Matrix4(),one=new T.Matrix4(),v=new T.Vector3(),box=new T.Box3().setFromObject(model).expandByScalar(1.5),size=box.getSize(new T.Vector3());
  cell=Math.max(cell,Math.cbrt(size.x*size.y*size.z/6e7));
  const [nx,ny,nz]=size.toArray().map(w=>Math.ceil(w/cell)+1),grid=new Uint8Array(nx*ny*nz),{x:bx,y:by,z:bz}=box.min,near=new Map(),wide=1;
  const at=(x,y,z)=>Math.floor((x-bx)/cell)+nx*(Math.floor((y-by)/cell)+ny*Math.floor((z-bz)/cell)),name=(x,y,z)=>Math.floor((x-bx)/wide)+4096*(Math.floor((y-by)/wide)+4096*Math.floor((z-bz)/wide));
  model.traverseVisible(o=>{
    if(!o.isMesh||Array.isArray(o.material)||!o.material||o.material.transparent||o.material.alphaTest>0)return;
    const p=o.geometry.attributes.position,ix=o.geometry.index,count=ix?ix.count:p.count;
    for(let k=0;k<(o.isInstancedMesh?o.count:1);k++){
      m.copy(o.matrixWorld);if(o.isInstancedMesh){o.getMatrixAt(k,one);m.multiply(one);}
      for(let i=0;i<count;i+=3){
        const t=new Float64Array(9);for(let j=0;j<3;j++){v.fromBufferAttribute(p,ix?ix.getX(i+j):i+j).applyMatrix4(m);t[j*3]=v.x;t[j*3+1]=v.y;t[j*3+2]=v.z;}
        const [ax,ay,az,cx,cy,cz,dx,dy,dz]=t,long=Math.max(Math.hypot(cx-ax,cy-ay,cz-az),Math.hypot(dx-ax,dy-ay,dz-az),Math.hypot(dx-cx,dy-cy,dz-cz)),n=Math.max(1,Math.ceil(long/cell*2)),id=tris.length;tris.push(t);
        let last=-1;
        for(let a=0;a<=n;a++)for(let b=0;b<=n-a;b++){
          const r=a/n,s=b/n,x=ax+(cx-ax)*r+(dx-ax)*s,y=ay+(cy-ay)*r+(dy-ay)*s,z=az+(cz-az)*r+(dz-az)*s,key=name(x,y,z);grid[at(x,y,z)]=1;
          if(key!==last){last=key;const list=near.get(key);if(!list)near.set(key,[id]);else if(list.at(-1)!==id)list.push(id);}
        }
      }
    }
  });
  let edge=[0];grid[0]=2;const steps=[1,-1,nx,-nx,nx*ny,-nx*ny];
  while(edge.length){const next=[];for(const c of edge)for(const d of steps){const e=c+d;if(e<0||e>=grid.length||grid[e])continue;if(Math.abs(d)===1&&Math.floor(e/nx)!==Math.floor(c/nx)||Math.abs(d)===nx&&Math.floor(e/nx/ny)!==Math.floor(c/nx/ny))continue;grid[e]=2;next.push(e);}edge=next;}
  const meets=(t,o,d,far)=>{
    const ex=t[3]-t[0],ey=t[4]-t[1],ez=t[5]-t[2],fx=t[6]-t[0],fy=t[7]-t[1],fz=t[8]-t[2],px=d.y*fz-d.z*fy,py=d.z*fx-d.x*fz,pz=d.x*fy-d.y*fx,det=ex*px+ey*py+ez*pz;if(Math.abs(det)<1e-9)return false;
    const sx=o.x-t[0],sy=o.y-t[1],sz=o.z-t[2],u=(sx*px+sy*py+sz*pz)/det;if(u<0||u>1)return false;
    const qx=sy*ez-sz*ey,qy=sz*ex-sx*ez,qz=sx*ey-sy*ex,w=(d.x*qx+d.y*qy+d.z*qz)/det;if(w<0||u+w>1)return false;
    const h=(fx*qx+fy*qy+fz*qz)/det;return h>5e-4&&h<far;
  };
  const side=new T.Vector3(),from=new T.Vector3(),end=new T.Vector3();
  const clear=(o,d,far)=>{
    const seen=new Set();
    for(let s=0;s<=far;s+=wide/3)for(let a=-1;a<2;a++)for(let b=-1;b<2;b++)for(let c=-1;c<2;c++)for(const id of near.get(name(o.x+d.x*s+a*.4,o.y+d.y*s+b*.4,o.z+d.z*s+c*.4))??[]){if(seen.has(id))continue;seen.add(id);if(meets(tris[id],o,d,far))return false;}
    return true;
  };
  return (q,n,indoors)=>{
    side.set(-n.z,0,n.x);if(side.lengthSq()<.01)side.set(1,0,0);side.normalize();from.copy(q).addScaledVector(n,.03);
    for(const [k,h] of [[0,0],[0,.5],[.8,.35],[-.8,.35]]){
      const way=n.clone().addScaledVector(side,k);way.y+=h;if(way.dot(n)<.1)continue;way.normalize();
      for(const far of [1.8,1,.5].map(w=>w*Math.max(1,cell/.4))){
        end.copy(from).addScaledVector(way,far);if(end.x<bx||end.y<by||end.z<bz||end.x>box.max.x||end.y>box.max.y||end.z>box.max.z)end.clamp(box.min,box.max);else if(grid[at(end.x,end.y,end.z)]!==2)continue;
        if(!clear(from,way,far))continue;
        if(indoors)return true;
        let out=far;while(box.containsPoint(end.copy(from).addScaledVector(way,out)))out+=2;
        if(clear(from,way,out))return true;
        break;
      }
    }
    return false;
  };
}

// The same for the buildings of a street area. All of them share one material, so faces are told apart by their colour,
// and each is met by points laid over it rather than by a grid: hand-drawn walls may stand a hair askew.
// Two faces of one material whose colours differ by less than `12` of 255 may share a plane: nobody can see them change places.
const alike=(f,g)=>f.kind===g.kind&&f.tone&&g.tone&&f.tone.every((v,i)=>Math.abs(v-g.tone[i])<12);
export function areaFlicker(ctx,root,{near=.004,step=.4,least=.12}={}){
  const faces=[],cells=new Map(),points=[],half=ctx.THREE.DataUtils.fromHalfFloat,cell=(x,y,z)=>(Math.floor(x/step)+4096)*67108864+(Math.floor(y/step)+64)*16384+Math.floor(z/step)+4096,sub=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
  root.traverse(o=>{const g=o.geometry;if(!g||/veil/.test(o.name))return;const {position:p,info}=g.attributes,ix=g.index,tint=g.attributes.tint??g.attributes.wall;
    for(let i=0,n=ix?ix.count:p.count;i<n;i+=3){const v=[0,1,2].map(j=>ix?ix.getX(i+j):i+j),q=v.map(k=>[p.getX(k),p.getY(k),p.getZ(k)]),c=cross(sub(q[1],q[0]),sub(q[2],q[0])),l=Math.hypot(...c);if(l<.1)continue;
      const tone=tint?[0,1,2].map(j=>tint.array[v[0]*tint.itemSize+j]*(tint.array instanceof Float32Array?255:1)):null,kind=info?Math.floor(half(info.array[v[0]*4])):-1;
      faces.push({q,n:c.map(w=>w/l),area:l/2,tone,kind,look:o.name.replace("street-","")+" "+(tint?[0,1,2].map(j=>+tint.array[v[0]*tint.itemSize+j].toFixed(3)).join():"")+(info?" "+Math.floor(half(info.array[v[0]*4])):"")});}});
  faces.forEach((f,id)=>{const L=[0,1,2].map(i=>Math.hypot(...sub(f.q[(i+1)%3],f.q[i]))),o=L.indexOf(Math.max(...L)),[a,b,c]=[0,1,2].map(i=>f.q[(o+i)%3]),rows=Math.max(1,Math.round(2*f.area/L[o]/step));let count=0;
    for(let j=0;j<rows;j++){const v=(j+.37)/rows,cols=Math.max(1,Math.round(L[o]*(1-v)/step));for(let i=0;i<cols;i++){const u=(i+.41)/cols*(1-v),x=[0,1,2].map(k=>a[k]+(b[k]-a[k])*u+(c[k]-a[k])*v),at=cell(...x);points.push([id,x]);count++;if(!cells.has(at))cells.set(at,[]);const list=cells.get(at);if(list.at(-1)!==id)list.push(id);}}
    f.share=f.area/count;});
  const found=new Map(),inside=(f,x)=>[0,1,2].every(i=>dot(cross(sub(f.q[(i+1)%3],f.q[i]),sub(x,f.q[i])),f.n)>1e-3);
  for(const [id,x] of points){const f=faces[id],met=new Set([id]);for(let a=-1;a<2;a++)for(let b=-1;b<2;b++)for(let c=-1;c<2;c++)for(const o of cells.get(cell(x[0]+a*step,x[1]+b*step,x[2]+c*step))??[]){if(met.has(o))continue;met.add(o);const g=faces[o];
    if(g.look===f.look||alike(f,g)||dot(g.n,f.n)<.998||Math.abs(dot(sub(x,g.q[0]),g.n))>near||!inside(g,x))continue;
    const pair=[f.look,g.look].sort().join("  |  "),e=found.get(pair)??{pair,area:0,from:[...x],to:[...x]};e.area+=f.share/2;for(let k=0;k<3;k++){e.from[k]=Math.min(e.from[k],x[k]);e.to[k]=Math.max(e.to[k],x[k]);}found.set(pair,e);}}
  return [...found.values()].filter(e=>e.area>=least).sort((a,b)=>b.area-a.area).map(e=>({pair:e.pair,area:+e.area.toFixed(1),from:e.from.map(v=>+v.toFixed(1)),to:e.to.map(v=>+v.toFixed(1))}));
}

if(process.argv[1]===fileURLToPath(import.meta.url)){
  const ids=process.argv.slice(2);
  if(!ids.length){console.log("npm run flicker -- <id> ...");process.exit(1);}
  const places=await loadRegistry();
  for(const arg of ids){
    const ctx=await atlasContext(),T=ctx.THREE,street=ctx.HK_STREETS.find(s=>s.id===arg);let found;
    if(street){await ctx.HK_LOADER.loadProps?.(street.props??[],"close");await ctx.HK_LOADER.files([...street.scripts,...street.planting??[]]);found=areaFlicker(ctx,ctx.buildStreetBlocks(arg));}
    else{const all=new T.Group(),members=arg.split("+").map(id=>places.find(p=>p.id===id)??(()=>{throw new Error("沒有登記 "+id);})());
    // Several joined with + stand as they do on the map, in the frame of the first.
    const [home]=members,K=Math.cos(home.coordinates[1]*Math.PI/180)*111320,inner=new T.Group();all.add(inner);
    for(const place of members){
      await ctx.HK_LOADER.load(place.id,"close");
      const model=ctx.buildHongKongLandmark(place.id,"mapExterior");
      model.position.set((place.coordinates[0]-home.coordinates[0])*K,model.userData.mapDatum??place.mapDatum??0,-(place.coordinates[1]-home.coordinates[1])*110700);
      model.rotation.y=-place.heading*Math.PI/180;inner.add(model);
    }
    all.rotation.y=home.heading*Math.PI/180;
    found=flickerReport(ctx,all);}
    console.log(arg,found.length?found.reduce((a,f)=>a+f.area,0).toFixed(0)+" m²":"沒有疊面");
    for(const f of found.slice(0,60))console.log(`  ${f.area} m²  ${f.pair}  x ${f.from[0]}…${f.to[0]}  y ${f.from[1]}…${f.to[1]}  z ${f.from[2]}…${f.to[2]}`);
  }
}
