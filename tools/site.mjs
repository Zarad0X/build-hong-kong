// Mistakes about where things stand, that a picture shows only from the right side and that
// reviewers have passed over:
//
//   holes      an area nothing covers, seen from straight above, with the model all around it: the
//              ground was left out, or two slabs do not meet
//   floating   a part over a metre long that touches nothing, with clear air under it: a balcony
//              short of its wall, a stair without its landing
//   bare foot  walls that end in the air because no ground was modelled beside them
//   slits      a gap of up to a metre between two walls, through which one sees right through the building
//   apart      a landmark that the viewer sets beside this one ("beside") does not reach it
//   no floor   a place under a roof, open to the eye from the street, with nothing to stand on
//
//   npm run site -- <id> ...    what was found at these landmarks, with places in model metres
//   npm run site                every landmark, one line each
//   npm run site -- --baseline  record today's state (tools/site-baseline.json): the maintainer only
//
// The viewer model is put on a grid of `cell` metres (coarser for very large sites), so gaps smaller
// than a cell are not seen. Water and road that only the viewer shows (a water group switched on by
// its views, an opaque studio_only_road_extension, a street area's ground laid round it as far as it has not begun to
// fade) count as ground, but not as part of the site. Landmarks older than this check may keep what they have in the baseline,
// and may not get worse.
import {spawn} from "node:child_process";
import {readFile,writeFile} from "node:fs/promises";
import path from "node:path";
import {fileURLToPath} from "node:url";
import {loadRegistry,root} from "./registry.mjs";
import {atlasContext} from "./sandbox.mjs";

export const siteRule={cell:.3,maxCells:3e7,hole:1.5,floating:1,clear:.9,barefoot:.2,eye:1.6,slit:1,flank:.8,floor:25,beside:5};

// Leaves are cards in the air by design.
const leafy=m=>m.alphaTest>0||/leaf|leaves|foliage|葉/i.test(m.name??"");

// Surfaces only the viewer shows: the atlas has its own water and roads there.
const extension=o=>{for(let p=o;p;p=p.parent)if(p.name==="studio_only_road_extension")return true;return false;};
// One that fades out may be nearly invisible where it lies, so it is no proof of ground, unless it says within which box of
// its own metres it is whole. A landmark set beside this one (`solid` false) is never ground; both come from
// districts/ground/piece.js. Water is drawn by a shader.
const solid=o=>o.userData.solid!==undefined?Boolean(o.userData.solid):[].concat(o.material).every(m=>m&&(!m.transparent||m.isShaderMaterial));
const shown=o=>{for(let p=o;p;p=p.parent)if(!p.visible)return false;return true;};
const watery=o=>{for(let p=o;p;p=p.parent)if(/(^|[_-])(water|sea|harbour)($|[_-])/i.test(p.name))return true;return false;};

// How far a landmark set beside this one stays from it, in metres: from the corners of each to the boxes of the other's
// parts, each in the metres of the one that has the boxes, where walls run along the axes. Ground and water do not join buildings.
function gapTo(ctx,model,holder){
  const T=ctx.THREE,v=new T.Vector3(),turn=new T.Matrix4();
  const each=(root,use)=>{const low=ctx.HK_LANDMARKS.find(p=>p.id===root.name)?.scenery??[],lies=o=>{for(let q=o;q!==root;q=q.parent)if(low.includes(q.name))return true;return false;};root.traverseVisible(o=>{
    if(!o.isMesh||root===model&&extension(o)||[].concat(o.material).every(leafy)||lies(o))return;
    for(let k=0;k<(o.isInstancedMesh?o.count:1);k++){const m=o.matrixWorld.clone();if(o.isInstancedMesh){o.getMatrixAt(k,turn);m.multiply(turn);}use(o,m);}});};
  const far=(points,boxes)=>{
    const into=boxes.matrixWorld.clone().invert(),list=[],all=new T.Box3();let best=Infinity;
    each(boxes,(o,m)=>{if(!o.geometry.boundingBox)o.geometry.computeBoundingBox();const b=o.geometry.boundingBox.clone().applyMatrix4(m.premultiply(into));if(!b.isEmpty()){list.push(b);all.union(b);}});
    each(points,(o,m)=>{const p=o.geometry.attributes.position;m.premultiply(into);for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i).applyMatrix4(m);if(best===0||all.distanceToPoint(v)>=best)continue;for(const b of list)best=Math.min(best,b.distanceToPoint(v));}});
    return best;
  };
  const other=holder.children[0];return Math.min(far(other,model),far(model,other));
}

export function siteReport(ctx,model){
  const T=ctx.THREE;
  model.updateMatrixWorld(true);
  const pieces=[],box=new T.Box3(),one=new T.Box3(),turn=new T.Matrix4();
  model.traverseVisible(o=>{
    if(!(o.isMesh||o.isLine)||o.name==="studio_only_road_extension"||!o.geometry?.attributes?.position?.count)return;
    const materials=[].concat(o.material).filter(Boolean);
    if(!materials.length||materials.every(m=>m.visible===false))return;
    if(!o.geometry.boundingBox)o.geometry.computeBoundingBox();
    const label=[];for(let p=o;p&&p!==model&&label.length<3;p=p.parent)if(p.name)label.push(p.name);
    for(let k=0;k<(o.isInstancedMesh?o.count:1);k++){
      const m=o.matrixWorld.clone();
      if(o.isInstancedMesh){o.getMatrixAt(k,turn);m.multiply(turn);}
      one.copy(o.geometry.boundingBox).applyMatrix4(m);
      if(one.isEmpty()||![...one.min.toArray(),...one.max.toArray()].every(Number.isFinite))continue;
      box.union(one);
      pieces.push({geometry:o.geometry,m,line:Boolean(o.isLine),strip:!o.isLineSegments,leaf:materials.every(leafy),glass:materials.every(m=>m.transparent),label:label.reverse().join("/")||o.geometry.type});
    }
  });
  const backdrop=[];
  model.traverse(o=>{if(o.isMesh&&o.geometry?.attributes?.position?.count&&(extension(o)&&solid(o)||o.userData.solid!==false&&!shown(o)&&watery(o)))backdrop.push(o);});
  const size=box.getSize(new T.Vector3());
  let c=siteRule.cell;
  while((size.x/c+12)*(size.y/c+4)*(size.z/c+12)>siteRule.maxCells)c*=1.15;
  // Empty cells all around, so that the outside is one piece and a wall at the edge has a side.
  const nx=Math.ceil(size.x/c)+12,ny=Math.ceil(size.y/c)+4,nz=Math.ceil(size.z/c)+12,layer=nx*nz;
  const x0=box.min.x-5*c,y0=box.min.y-c,z0=box.min.z-5*c;
  // Per cell: the piece that fills it, 1-based. Leaves never overwrite something solid.
  const grid=new Uint32Array(nx*ny*nz),step=c*.5,section=[],eye=siteRule.eye;
  let current=0,leaf=false;
  const put=(x,y,z)=>{const at=Math.floor((y-y0)/c)*layer+Math.floor((z-z0)/c)*nx+Math.floor((x-x0)/c);if(!grid[at]||!leaf&&pieces[grid[at]-1].leaf)grid[at]=current;};
  const row=(ax,ay,az,bx,by,bz)=>{
    const n=Math.max(1,Math.ceil(Math.hypot(bx-ax,by-ay,bz-az)/step));
    for(let i=0;i<=n;i++)put(ax+(bx-ax)*i/n,ay+(by-ay)*i/n,az+(bz-az)*i/n);
  };
  const v=new T.Vector3();
  pieces.forEach((piece,number)=>{
    current=number+1;leaf=piece.leaf;
    const p=piece.geometry.attributes.position,index=piece.geometry.index,w=new Float64Array(p.count*3);
    for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i).applyMatrix4(piece.m);w[i*3]=v.x;w[i*3+1]=v.y;w[i*3+2]=v.z;}
    const at=n=>(index?index.getX(n):n)*3,count=index?index.count:p.count;
    if(piece.line){for(let i=0;i+1<count;i+=piece.strip?1:2){const a=at(i),b=at(i+1);row(w[a],w[a+1],w[a+2],w[b],w[b+1],w[b+2]);}return;}
    for(let t=0;t+2<count;t+=3){
      // Rows parallel to the longest side, half a cell apart.
      let a=at(t),b=at(t+1),d=at(t+2);
      const far=(i,j)=>Math.hypot(w[i]-w[j],w[i+1]-w[j+1],w[i+2]-w[j+2]);
      const ab=far(a,b),bd=far(b,d),da=far(d,a);
      if(bd>=ab&&bd>=da)[a,b,d]=[b,d,a];else if(da>=ab&&da>=bd)[a,b,d]=[d,a,b];
      if(!leaf&&!piece.glass){ // where the triangle crosses eye height
        const cut=[];
        for(const [i,j] of [[a,b],[b,d],[d,a]])if((w[i+1]>eye)!==(w[j+1]>eye)){const s=(eye-w[i+1])/(w[j+1]-w[i+1]);cut.push(w[i]+(w[j]-w[i])*s,w[i+2]+(w[j+2]-w[i+2])*s);}
        if(cut.length===4)section.push(cut);
      }
      const n=Math.max(1,Math.ceil(Math.min(far(a,d),far(b,d))/step));
      for(let k=0;k<=n;k++){
        const s=k/n,l=i=>w[a+i]+(w[d+i]-w[a+i])*s,r=i=>w[b+i]+(w[d+i]-w[b+i])*s;
        row(l(0),l(1),l(2),r(0),r(1),r(2));
      }
    }
  });
  const place=(i,k)=>[x0+(i+.5)*c,z0+(k+.5)*c].map(value=>Math.round(value*10)/10);

  // From straight above: which columns hold anything, and how high it stands.
  const top=new Int32Array(layer).fill(-1),foot=new Int32Array(layer).fill(-1);
  for(let y=0;y<ny;y++)for(let a=0;a<layer;a++)if(grid[y*layer+a]){top[a]=y;if(foot[a]<0)foot[a]=y;}
  const covered=new Uint8Array(layer),whole=new T.Matrix4();
  for(const o of backdrop){
    const within=o.userData.solid,e=within&&whole.copy(o.matrixWorld).invert().elements;
    const p=o.geometry.attributes.position,index=o.geometry.index,at=n=>index?index.getX(n):n,count=index?index.count:p.count,q=[];
    for(let t=0;t+2<count;t+=3){
      for(let n=0;n<3;n++){v.fromBufferAttribute(p,at(t+n)).applyMatrix4(o.matrixWorld);q[n*2]=(v.x-x0)/c-.5;q[n*2+1]=(v.z-z0)/c-.5;}
      const [ax,az,bx,bz,dx,dz]=q,turned=(bx-ax)*(dz-az)-(bz-az)*(dx-ax);
      if(!turned)continue;
      const i0=Math.max(0,Math.ceil(Math.min(ax,bx,dx))),i1=Math.min(nx-1,Math.floor(Math.max(ax,bx,dx))),k0=Math.max(0,Math.ceil(Math.min(az,bz,dz))),k1=Math.min(nz-1,Math.floor(Math.max(az,bz,dz)));
      for(let k=k0;k<=k1;k++)for(let i=i0;i<=i1;i++){
        const s=((bx-ax)*(k-az)-(bz-az)*(i-ax))/turned,u=((dx-bx)*(k-bz)-(dz-bz)*(i-bx))/turned;
        if(s<-1e-6||u<-1e-6||1-s-u<-1e-6)continue;
        if(within){const x=x0+(i+.5)*c,z=z0+(k+.5)*c,a=e[0]*x+e[8]*z+e[12],b=e[2]*x+e[10]*z+e[14];if(a<within[0]||b<within[1]||a>within[2]||b>within[3])continue;}
        covered[k*nx+i]=1;
      }
    }
  }
  const seen=new Uint8Array(layer),stack=new Int32Array(layer),holes=[];
  const flood=start=>{
    let n=0,used=0,sx=0,sz=0;stack[n++]=start;seen[start]=1;
    while(n){
      const a=stack[--n],i=a%nx,k=(a-i)/nx;if(!covered[a]){used++;sx+=i;sz+=k;}
      for(const [b,ok] of [[a-1,i>0],[a+1,i<nx-1],[a-nx,k>0],[a+nx,k<nz-1]])if(ok&&!seen[b]&&top[b]<0){seen[b]=1;stack[n++]=b;}
    }
    return {area:used*c*c,at:place(sx/used,sz/used)};
  };
  flood(0);
  for(let a=0;a<layer;a++)if(top[a]<0&&!seen[a]){const hole=flood(a);if(hole.area>=siteRule.hole)holes.push(hole);}
  holes.sort((a,b)=>b.area-a.area);

  // Beside every wall that comes down to the ground, about a metre out: is there anything?
  const tall=Math.ceil(2.5/c),out=Math.max(2,Math.round(1/c)),low=Math.ceil(1.5/c);
  const wall=a=>top[a]>=0&&top[a]-foot[a]>=tall&&foot[a]<=low;
  let sides=0,bare=0;
  for(let k=out;k<nz-out;k++)for(let i=out;i<nx-out;i++){
    const a=k*nx+i;if(!wall(a))continue;
    for(const d of [1,-1,nx,-nx])if(!wall(a+d)){let clear=true;for(let s=1;s<=out;s++)if(wall(a+d*s))clear=false;if(clear){sides++;if(top[a+d*out]<0&&!covered[a+d*out])bare++;}}
  }

  // Everything that hangs together, touching cells included. What does not reach the ground floats.
  const known=new Uint8Array(grid.length),floating=[];let queue=new Int32Array(1<<16),largest=0;
  const bodies=[],reachDown=Math.ceil(siteRule.clear/c)+1;
  for(let start=0;start<grid.length;start++){
    if(!grid[start]||known[start])continue;
    let n=0,count=0,solid=0,gap=Infinity;const lo=[1e9,1e9,1e9],hi=[-1,-1,-1],names=new Map();
    queue[n++]=start;known[start]=1;
    while(n){
      const a=queue[--n],y=Math.floor(a/layer),r=a-y*layer,i=r%nx,k=(r-i)/nx,piece=pieces[grid[a]-1];
      count++;if(!piece.leaf)solid++;
      // How far down to the next thing: paint and paving lie just above their slab.
      if(gap>reachDown&&!grid[a-layer]){let s=2;while(s<=reachDown&&y>=s&&!grid[a-s*layer])s++;if(s<=reachDown&&y>=s)gap=s;}
      if(names.size<40||names.has(piece.label))names.set(piece.label,(names.get(piece.label)??0)+1);
      lo[0]=Math.min(lo[0],i);lo[1]=Math.min(lo[1],y);lo[2]=Math.min(lo[2],k);hi[0]=Math.max(hi[0],i);hi[1]=Math.max(hi[1],y);hi[2]=Math.max(hi[2],k);
      for(let dy=-1;dy<=1;dy++)for(let dk=-1;dk<=1;dk++)for(let di=-1;di<=1;di++){
        const b=a+dy*layer+dk*nx+di;
        if(b<0||b>=grid.length||known[b]||!grid[b])continue;
        known[b]=1;if(n===queue.length){const more=new Int32Array(n*2);more.set(queue);queue=more;}queue[n++]=b;
      }
    }
    largest=Math.max(largest,count);
    bodies.push({gap,count,solid,lo,hi,names});
  }
  for(const b of bodies){
    const extent=Math.max(...b.hi.map((v,axis)=>v-b.lo[axis]))*c,bottom=y0+b.lo[1]*c;
    if(b.count===largest||b.solid<b.count*.5||extent<siteRule.floating||b.gap<=reachDown||bottom<Math.max(1,box.min.y+.6))continue;
    const [x,z]=place((b.lo[0]+b.hi[0])/2,(b.lo[2]+b.hi[2])/2);
    floating.push({extent,at:[x,Math.round((bottom+c)*10)/10,z],name:[...b.names].sort((p,q)=>q[1]-p[1])[0][0]});
  }
  floating.sort((a,b)=>b.extent-a.extent);
  // From the street, at eye height: what the eye reaches in a straight line.
  const level=Math.floor((eye-y0)/c),sight=new Int32Array(layer),posts=[],column=(x,z)=>{const i=Math.floor((x-x0)/c),k=Math.floor((z-z0)/c);return i>=0&&k>=0&&i<nx&&k<nz?k*nx+i:-1;};
  const roofed=(x,z)=>{const a=column(x,z);return a>=0&&top[a]*c+y0>eye+1;};
  let meshes;const opaque=()=>meshes??=(()=>{const list=[];model.traverseVisible(o=>{if(o.isMesh&&[].concat(o.material).some(m=>!m.transparent&&m.visible!==false))list.push(o);});return list;})();
  const slits=see(section,roofed,(x,z,px,pz)=>{const a=column(x,z);if(a<0||sight[a])return;const p=[px,pz].map(v=>Math.round(v*10)/10),last=posts.at(-1);if(last?.[0]!==p[0]||last[1]!==p[1])posts.push(p);sight[a]=posts.length;});
  const bottomless=a=>sight[a]&&!covered[a]&&(foot[a]<0||foot[a]>=level+1.5/c),done=new Uint8Array(layer),floorless=[];
  for(let start=0;start<layer;start++)if(!done[start]&&bottomless(start)){
    let n=0,used=0,sx=0,sz=0,outside=false;const cells=[];stack[n++]=start;done[start]=1;
    while(n){const a=stack[--n],i=a%nx,k=(a-i)/nx;if(foot[a]>=0){used++;sx+=i;sz+=k;cells.push(a);}if(!i||!k||i===nx-1||k===nz-1)outside=true;
      for(const [b,ok] of [[a-1,i>0],[a+1,i<nx-1],[a-nx,k>0],[a+nx,k<nz-1]])if(ok&&!done[b]&&bottomless(b)){done[b]=1;stack[n++]=b;}}
    if(outside||used*c*c<siteRule.floor)continue;
    // Really in view: a line from the eye down to that spot on the street's level meets nothing, for most of it.
    let clear=0,from;
    for(let q=0;q<12;q++){
      const a=cells[Math.floor((q+.5)*cells.length/12)],[x,z]=place(a%nx,Math.floor(a/nx)),[px,pz]=posts[sight[a]-1],to=new T.Vector3(x-px,-eye,z-pz),ray=new T.Raycaster(new T.Vector3(px,eye,pz),to.clone().normalize(),0,to.length());
      if(!opaque().some(o=>ray.intersectObject(o,false).length)){clear++;from??=[px,pz];}
    }
    if(clear>=4)floorless.push({area:used*c*c,at:place(sx/used,sz/used),from});
  }
  const apart=model.children.filter(o=>o.userData.beside).map(o=>({id:o.userData.beside,gap:gapTo(ctx,model,o)}));
  return {cell:c,apart,holes,floating,slits,floorless,barefoot:{share:sides?bare/sides:0,metres:Math.round(sides*c)}};
}

// Slits one sees through from the street. `section` is the walls cut at eye height, as [x,z,x,z]; `roofed` says whether
// something stands above a point. From places around the building, note the nearest wall in each direction; a gap counts
// when both its edges belong to walls, lie close together, and nothing stands in the way behind it under the roof.
export function see(section,roofed,mark=()=>{}){
  let ax=1e9,az=1e9,bx=-1e9,bz=-1e9;
  for(const [p,q,r,s] of section)if(roofed(p,q)||roofed(r,s)){ax=Math.min(ax,p,r);bx=Math.max(bx,p,r);az=Math.min(az,q,s);bz=Math.max(bz,q,s);}
  if(ax>bx)return [];
  const N=18000,unit=2*Math.PI/N,near=new Float64Array(N),found=[],away=6,spots=[];
  for(let x=ax-away;x<=bx+away;x+=2)spots.push([x,az-away],[x,bz+away]);
  for(let z=az-away;z<=bz+away;z+=2)spots.push([ax-away,z],[bx+away,z]);
  for(const [x,z] of spots){
    near.fill(Infinity);
    for(const [p,q,r,s] of section){
      let a=Math.atan2(q-z,p-x),b=Math.atan2(s-z,r-x);if(b<a)[a,b]=[b,a];
      let from=a,to=b;if(b-a>Math.PI){from=b;to=a+2*Math.PI;}
      const dx=r-p,dz=s-q,cross=(p-x)*dz-(q-z)*dx;
      for(let i=Math.ceil(from/unit);i<=to/unit;i++){
        const t=i*unit,d=Math.cos(t)*dz-Math.sin(t)*dx,at=Math.abs(d)<1e-9?Math.min(Math.hypot(p-x,q-z),Math.hypot(r-x,s-z)):cross/d,k=(i%N+N)%N;
        if(at>0&&at<near[k])near[k]=at;
      }
    }
    for(let i=0;i<N;i+=6){const cos=Math.cos(i*unit),sin=Math.sin(i*unit),end=Math.min(near[i],90);for(let d=1;d<end;d+=.3)mark(x+cos*d,z+sin*d,x,z);}
    // A wall is an unbroken run of hits at least `flank` wide.
    const wall=(i,step)=>{let w=0,last=near[(i+N)%N];for(let k=0;k<400;k++){const d=near[((i+step*k)%N+N)%N];if(!Number.isFinite(d)||Math.abs(d-last)>1.5)break;w+=d*unit;last=d;if(w>siteRule.flank)return true;}return false;};
    for(let i=0;i<N;i++){
      if(Number.isFinite(near[i])||!Number.isFinite(near[(i+N-1)%N]))continue;
      let m=0;while(m<400&&!Number.isFinite(near[(i+m)%N]))m++;
      const l=i-1,r=i+m,dl=near[(l+N)%N],dr=near[r%N];
      if(!Number.isFinite(dr))continue;
      const pl=[x+Math.cos(l*unit)*dl,z+Math.sin(l*unit)*dl],pr=[x+Math.cos(r*unit)*dr,z+Math.sin(r*unit)*dr],width=Math.hypot(pl[0]-pr[0],pl[1]-pr[1]);
      if(width>siteRule.slit||!wall(l,-1)||!wall(r,1))continue;
      const t=(i+m/2)*unit;let under=0;for(let d=0;d<Math.min(dl,dr)+60;d+=.5)if(roofed(x+Math.cos(t)*d,z+Math.sin(t)*d))under+=.5;
      if(under<4)continue;
      const at=[(pl[0]+pr[0])/2,(pl[1]+pr[1])/2],same=found.find(f=>Math.hypot(f.at[0]-at[0],f.at[1]-at[1])<1);
      if(same)same.width=Math.max(same.width,width);else found.push({at:at.map(v=>Math.round(v*10)/10),width,from:[x,z].map(v=>Math.round(v*10)/10)});
    }
  }
  return found;
}

export async function readSiteBaseline(){
  try{return JSON.parse(await readFile(path.join(root,"tools","site-baseline.json"),"utf8"));}
  catch(error){if(error.code==="ENOENT")return {};throw error;}
}
export const summary=r=>({holes:r.holes.length,floating:r.floating.length,barefoot:Math.round(r.barefoot.share*100)/100});

// Sentences for what is worse than the rule, or than the recorded state of an older landmark.
export function siteProblems(id,r,baseline={}){
  const old=baseline[id]??{},problems=[],before=n=>n?` (${n} when the rule began; tools/site-baseline.json)`:"";
  if(r.holes.length>(old.holes??0))problems.push(`${id}: ${r.holes.length} hole(s) in the ground${before(old.holes)}: `+
    r.holes.slice(0,5).map(h=>`${h.area.toFixed(1)} m² around x ${h.at[0]}, z ${h.at[1]}`).join("; ")+". Seen from above nothing is there, though the model is all around. Close the ground, or lay water, soil or a floor in it. (A studio_only_road_extension counts where it is opaque: let only its outer ends fade.)");
  if(r.floating.length>(old.floating??0))problems.push(`${id}: ${r.floating.length} part(s) touch nothing${before(old.floating)}: `+
    r.floating.slice(0,6).map(f=>`${f.name}, ${f.extent.toFixed(1)} m, at x ${f.at[0]}, y ${f.at[1]}, z ${f.at[2]}`).join("; ")+". Give them their support, or bring them to the wall or ground they stand on.");
  if(r.barefoot.share>Math.max(siteRule.barefoot,(old.barefoot??0)+.03))problems.push(`${id}: ${Math.round(r.barefoot.share*100)}% of the walls (${r.barefoot.metres} m) end in the air, with no ground beside them. Model the pavement, garden or forecourt around the building.`);
  for(const {id:other,gap} of r.apart??[])if(gap>siteRule.beside)problems.push(`${id}: "beside" names ${other}, but the two stay ${gap.toFixed(1)} m apart. It is for buildings that are joined (within ${siteRule.beside} m).`);
  return problems;
}

// What may be right in a real building, such as a passage, so a person looks at it. More than four slits are the columns of an open ground floor.
export const siteWarnings=(id,r)=>[
  ...(r.slits.length>4?[]:r.slits).map(s=>`${id}: a gap of ${Math.round(s.width*100)} cm between two walls at x ${s.at[0]}, z ${s.at[1]} shows right through the building. Look from x ${s.from[0]}, z ${s.from[1]} at eye height; if no photograph shows a passage there, make the walls meet.`),
  ...r.floorless.slice(0,4).map(h=>`${id}: ${Math.round(h.area)} m² under a roof around x ${h.at[0]}, z ${h.at[1]} have no floor. Look from x ${h.from[0]}, z ${h.from[1]} at eye height.`)];

// Every landmark takes a second or so: four processes share them.
async function everyone(record){
  const ids=(await loadRegistry()).map(p=>p.id),found={};
  await Promise.all([0,1,2,3].map(part=>new Promise((done,fail)=>{
    const child=spawn(process.execPath,[fileURLToPath(import.meta.url),record?"--part-baseline":"--part",...ids.filter((_,i)=>i%4===part)],{stdio:["ignore","pipe","inherit"]});
    let text="";child.stdout.on("data",d=>text+=d);child.on("error",fail);
    child.on("close",code=>{
      for(const line of text.split("\n").filter(Boolean)){if(line.startsWith("{"))Object.assign(found,JSON.parse(line));else console.log(line);}
      if(code&&!record)process.exitCode=1;
      if(code&&record)fail(new Error("A landmark did not build."));else done();
    });
  })));
  if(record)await writeFile(path.join(root,"tools","site-baseline.json"),JSON.stringify(Object.fromEntries(Object.entries(found).sort(([a],[b])=>a<b?-1:1)),null,1)+"\n");
}

async function main(){
  const args=process.argv.slice(2),ids=args.filter(a=>!a.startsWith("--")),part=args.some(a=>a.startsWith("--part")),record=args.includes("--part-baseline");
  if(!ids.length)return everyone(args.includes("--baseline"));
  if(args.includes("--baseline"))throw new Error("--baseline records every landmark; it takes no ids.");
  const places=(await loadRegistry()).filter(p=>!ids.length||ids.includes(p.id)),baseline=await readSiteBaseline(),next={};
  if(!places.length)throw new Error("No such landmark.");
  for(const place of places){
    const ctx=await atlasContext();await ctx.HK_LOADER.load(place.id,"viewer");
    const report=siteReport(ctx,ctx.buildHongKongLandmark(place.id)),problems=siteProblems(place.id,report,record?{}:baseline),s=summary(report);
    if(problems.length)next[place.id]=s;
    console.log(`${place.id.padEnd(22)} holes ${String(s.holes).padStart(3)}  floating ${String(s.floating).padStart(3)}  slits ${String(report.slits.length).padStart(2)}  no floor ${String(report.floorless.length).padStart(2)}  bare foot ${String(Math.round(s.barefoot*100)).padStart(3)}%${problems.length?record?"  recorded":"  FAIL":""}`);
    if(!part)for(const line of [...problems.map(l=>"FAIL  "+l),...siteWarnings(place.id,report).map(l=>"warn  "+l)])console.log(line);
    if(problems.length&&!record)process.exitCode=1;
  }
  if(record)console.log(JSON.stringify(next));
}

if(process.argv[1]===fileURLToPath(import.meta.url))await main();
