// Surfaces that flicker while the map turns: two faces of different materials lying in one plane, or
// closer than the depth buffer can tell apart. Each frame the one or the other wins.
//
//   npm run flicker -- <id> ...    places in model metres, largest first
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

if(process.argv[1]===fileURLToPath(import.meta.url)){
  const ids=process.argv.slice(2);
  if(!ids.length){console.log("npm run flicker -- <id> ...");process.exit(1);}
  const places=await loadRegistry();
  for(const arg of ids){
    const ctx=await atlasContext(),T=ctx.THREE,all=new T.Group(),members=arg.split("+").map(id=>places.find(p=>p.id===id)??(()=>{throw new Error("沒有登記 "+id);})());
    // Several joined with + stand as they do on the map, in the frame of the first.
    const [home]=members,K=Math.cos(home.coordinates[1]*Math.PI/180)*111320,inner=new T.Group();all.add(inner);
    for(const place of members){
      await ctx.HK_LOADER.load(place.id,"close");
      const model=ctx.buildHongKongLandmark(place.id,"mapExterior");
      model.position.set((place.coordinates[0]-home.coordinates[0])*K,model.userData.mapDatum??place.mapDatum??0,-(place.coordinates[1]-home.coordinates[1])*110700);
      model.rotation.y=-place.heading*Math.PI/180;inner.add(model);
    }
    all.rotation.y=home.heading*Math.PI/180;
    const found=flickerReport(ctx,all);
    console.log(arg,found.length?"":"沒有疊面");
    for(const f of found.slice(0,24))console.log(`  ${f.area} m²  ${f.pair}  x ${f.from[0]}…${f.to[0]}  y ${f.from[1]}…${f.to[1]}  z ${f.from[2]}…${f.to[2]}`);
  }
}
