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

export const flickerRule={cell:.25,gap:.025,least:1.5};

export function flickerReport(ctx,model,{cell,gap,least}=flickerRule){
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
          if(f.at.length<400||f.seen.size%23===0){const q=new T.Vector3().addScaledVector(u,(i+.5)*cell).addScaledVector(v,(j+.5)*cell).addScaledVector(N,g.d);q.n=N;f.at.push(q);}
        }
      }
    }
  }
  function key3(N){return N.x.toFixed(2)+N.y.toFixed(2)+N.z.toFixed(2)+"/";}
  // Where one solid stands on another, or a rail lies on a pane, their touching faces share a plane too, but
  // nobody sees them. A place counts only if a line can leave it for the open air.
  const solids=[];model.traverseVisible(o=>{if(o.isMesh&&!Array.isArray(o.material)&&!o.material.transparent){solids.push(o);o.material.side=T.DoubleSide;}});
  const ray=new T.Raycaster(),side=new T.Vector3(),from=new T.Vector3();
  const outside=(q,n)=>{
    side.set(-n.z,0,n.x);if(side.lengthSq()<.01)side.set(1,0,0);side.normalize();from.copy(q).addScaledVector(n,.004);
    for(const [k,h] of [[0,0],[0,.5],[.8,.35],[-.8,.35]]){
      const way=n.clone().addScaledVector(side,k);way.y+=h;if(way.dot(n)<.1)continue;
      ray.set(from,way.normalize());if(!ray.intersectObjects(solids,false).some(hit=>hit.distance>.0005))return true;
    }
    return false;
  };
  for(const f of found.values()){
    if(f.area<least)continue;
    const step=Math.max(1,Math.floor(f.at.length/9)),some=f.at.filter((_,i)=>i%step===0).slice(0,9);
    f.area*=some.filter(q=>outside(q,q.n)||outside(q,q.n.clone().negate())).length/some.length;
  }
  return [...found.values()].filter(f=>f.area>=least).sort((a,b)=>b.area-a.area).map(({pair,area,at})=>{
    const lo=at[0].clone(),hi=at[0].clone();for(const w of at){lo.min(w);hi.max(w);}
    return {pair,area:+area.toFixed(1),from:lo.toArray().map(w=>+w.toFixed(1)),to:hi.toArray().map(w=>+w.toFixed(1))};
  });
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
